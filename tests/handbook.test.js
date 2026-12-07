const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const exists = (file) => fs.existsSync(path.join(root, file));

const getAttribute = (tag, name) => {
  const match = tag.match(new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, "i"));
  return match ? match[1] : null;
};

const getIds = (html) =>
  Array.from(html.matchAll(/\sid\s*=\s*["']([^"']+)["']/gi), (match) => match[1]);

const getHrefs = (html) =>
  Array.from(html.matchAll(/href\s*=\s*["']([^"']+)["']/gi), (match) => match[1]);

const pages = ["index.html", "sample-handbook.html"];
const requiredSections = [
  "contacts",
  "wifi",
  "alarms",
  "pets",
  "plants",
  "trash",
  "emergencies",
  "quirks",
];

test("the idea gate is specific and approved for building", () => {
  assert.ok(exists("idea.md"), "idea.md must exist");
  const lines = read("idea.md").trim().split("\n");

  assert.equal(lines.length, 6, "idea.md must contain exactly six labeled lines");
  assert.match(lines[0], /^Problem: .{40,}/);
  assert.match(lines[1], /^Who: .{10,}/);
  assert.match(lines[2], /^Today: .{30,}/);
  assert.match(lines[3], /^Alternatives: .{40,}/);
  assert.match(lines[4], /^Why this wins: .{30,}/);
  assert.equal(lines[5], "VERDICT: BUILD");
});

test("all required project files exist", () => {
  for (const file of [
    "index.html",
    "sample-handbook.html",
    "assets/styles.css",
    "assets/print.css",
    "assets/handbook.js",
    "tests/handbook.test.js",
    "README.md",
    "LICENSE",
    "package.json",
  ]) {
    assert.ok(exists(file), `${file} is missing`);
  }
});

test("both pages have the full handbook structure", () => {
  for (const page of pages) {
    const html = read(page);

    assert.match(html, /<html lang="en">/, `${page} needs a language`);
    assert.match(html, /<meta name="viewport"/, `${page} needs a viewport`);
    assert.match(html, /class="skip-link" href="#main"/, `${page} needs a skip link`);
    assert.match(html, /<main id="main"/, `${page} needs a main landmark`);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${page} needs one h1`);
    assert.match(html, /assets\/styles\.css/, `${page} needs the screen stylesheet`);
    assert.match(html, /assets\/print\.css/, `${page} needs the print stylesheet`);
    assert.match(html, /media="print"/, `${page} must load print.css for print`);

    for (const section of requiredSections) {
      assert.match(
        html,
        new RegExp(`id="${section}"`),
        `${page} is missing the ${section} section`,
      );
      assert.match(
        html,
        new RegExp(`id="${section}-heading"`),
        `${page} is missing the ${section} heading`,
      );
      assert.match(
        html,
        new RegExp(`aria-labelledby="${section}-heading"`),
        `${page} must label the ${section} section`,
      );
    }

    assert.match(html, /house-sitting handbook/i);
    assert.match(html, /Asdale Dynamics, LLC/);
  }
});

test("every page has unique ids and working local links", () => {
  const normalizedRoot = root.replace(/\\/g, "/");

  for (const page of pages) {
    const html = read(page);
    const ids = getIds(html);
    const uniqueIds = new Set(ids);
    assert.equal(ids.length, uniqueIds.size, `${page} has duplicate ids`);

    for (const href of getHrefs(html)) {
      if (href.startsWith("#")) {
        assert.ok(
          uniqueIds.has(href.slice(1)),
          `${page} links to missing fragment ${href}`,
        );
        continue;
      }

      if (/^(https?:|mailto:|tel:)/i.test(href)) {
        continue;
      }

      assert.ok(href.length > 0, `${page} has an empty href`);
      const localPath = href.split("#")[0];
      const target = path.resolve(root, localPath).replace(/\\/g, "/");
      assert.ok(
        target.startsWith(normalizedRoot),
        `${page} links outside the project: ${href}`,
      );
      assert.ok(fs.existsSync(target), `${page} links to missing file ${href}`);

      if (href.includes("#") && localPath.endsWith(".html")) {
        const targetHtml = fs.readFileSync(target, "utf8");
        const targetIds = new Set(getIds(targetHtml));
        assert.ok(
          targetIds.has(href.split("#")[1]),
          `${page} links to missing fragment ${href}`,
        );
      }
    }
  }
});

test("the editable handbook covers every required topic", () => {
  const html = read("index.html");
  const fields = Array.from(
    html.matchAll(/data-field="([^"]+)"/g),
    (match) => match[1],
  );

  assert.ok(fields.length >= 40, "the handbook should be fully editable");

  for (const prefix of [
    "cover",
    "start",
    "contact",
    "wifi",
    "alarm",
    "pets",
    "plants",
    "trash",
    "emergency",
    "quirks",
    "closing",
  ]) {
    assert.ok(
      fields.some((field) => field.startsWith(prefix)),
      `no editable field covers ${prefix}`,
    );
  }

  const sectionPrefixes = {
    contacts: "contact",
    wifi: "wifi",
    alarms: "alarm",
    pets: "pets",
    plants: "plants",
    trash: "trash",
    emergencies: "emergency",
    quirks: "quirks",
  };

  for (const [section, prefix] of Object.entries(sectionPrefixes)) {
    const sectionMarkup = html.match(
      new RegExp(`<section id="${section}"[\\s\\S]*?</section>`),
    );
    assert.ok(sectionMarkup, `${section} section markup is missing`);
    assert.ok(
      sectionMarkup[0].includes(`data-field="${prefix}`),
      `${section} has no editable field`,
    );
  }

  const editableTags = html.match(/<[^>]*contenteditable="true"[^>]*>/g) || [];
  assert.equal(editableTags.length, fields.length);

  for (const tag of editableTags) {
    assert.match(
      tag,
      /aria-label="[^"]+"/,
      `editable element is missing an aria-label: ${tag}`,
    );
  }
});

test("the sample handbook is read-only and complete", () => {
  const html = read("sample-handbook.html");
  assert.doesNotMatch(html, /contenteditable=/);
  assert.doesNotMatch(html, /data-field=/);
  assert.doesNotMatch(html, /handbook\.js/);
  assert.match(html, /sample uses fictional people, pets, and contact details/i);
  assert.match(html, /Sample details are fictional/);
});

test("the editable copy does not keep sample-only warnings", () => {
  const html = read("index.html");
  assert.doesNotMatch(html, /Sample details are fictional/);
  assert.match(html, /A free template by Asdale Dynamics, LLC\./);
});

test("the editable page degrades gracefully without JavaScript", () => {
  const html = read("index.html");
  const styles = read("assets/styles.css");

  assert.match(html, /<noscript>/);
  assert.match(html, /\.js-only \{ display: none !important; \}/);
  assert.match(html, /class="header-actions js-only"/);
  assert.match(html, /class="editing-bar js-only no-print"/);
  assert.match(html, /Editing needs JavaScript/);
  assert.match(html, /meta name="author" content="Asdale Dynamics, LLC"/);
  assert.match(styles, /:focus-visible/);
  assert.match(styles, /prefers-reduced-motion/);
});

test("the print stylesheet exists and hides screen-only controls", () => {
  const printCss = read("assets/print.css");
  assert.match(printCss, /@page\s*\{/);
  assert.match(printCss, /size:\s*letter/);
  assert.match(printCss, /@media print\s*\{/);

  const printBlock = printCss.slice(printCss.indexOf("@media print"));
  assert.match(printBlock, /\.no-print/);
  assert.match(printBlock, /\.screen-header/);
  assert.match(printBlock, /\.section-nav/);
  assert.match(printBlock, /display:\s*none\s*!important/);
  assert.match(printBlock, /break-after:\s*page/);
  assert.match(printBlock, /background:\s*#fff/);

  for (const page of pages) {
    const html = read(page);
    const printLink = (html.match(/<link[^>]*print\.css[^>]*>/g) || []).join(" ");
    assert.match(printLink, /media="print"/, `${page} print link is not print-only`);
  }
});

test("the project is self-contained and offline-first", () => {
  for (const page of pages) {
    const html = read(page);
    const resourceTags = html.match(/<(?:link|script|img|source|iframe)\b[^>]*>/gi) || [];

    for (const tag of resourceTags) {
      const url = getAttribute(tag, "href") || getAttribute(tag, "src");
      if (url) {
        assert.doesNotMatch(
          url,
          /^(https?:)?\/\//i,
          `${page} loads a remote asset: ${url}`,
        );
        assert.doesNotMatch(url, /^data:/i, `${page} embeds a data asset`);
      }
    }
  }

  const css = read("assets/styles.css") + read("assets/print.css");
  assert.doesNotMatch(css, /@import/i);
  assert.doesNotMatch(css, /url\(\s*["']?https?:/i);
});

test("the code contains no stubs or unfinished markers", () => {
  const contentFiles = [
    "index.html",
    "sample-handbook.html",
    "assets/styles.css",
    "assets/print.css",
    "assets/handbook.js",
    "README.md",
    "idea.md",
    "LICENSE",
  ];

  for (const file of contentFiles) {
    const content = read(file);
    assert.doesNotMatch(content, /\b(TODO|FIXME|TBD|Lorem ipsum)\b/i, `${file} has a stub`);
    assert.doesNotMatch(content, /href="#"/, `${file} has an empty link`);
    assert.doesNotMatch(content, /src=""/, `${file} has an empty source`);
  }

  assert.doesNotThrow(
    () => new Function(read("assets/handbook.js")),
    "handbook.js has a syntax error",
  );
});

test("the license and README carry the required credit", () => {
  const license = read("LICENSE");
  assert.match(license, /^MIT License\n\nCopyright \(c\) 2026 Asdale Dynamics, LLC\n\n/);
  assert.match(license, /Permission is hereby granted, free of charge/);

  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m);
  assert.match(readme, /python3 -m http\.server 8000/);
  assert.match(readme, /npm test/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);

  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.scripts.test, "node --test tests/");
  assert.equal(pkg.license, "MIT");
  assert.equal(pkg.author, "Asdale Dynamics, LLC");
  assert.deepEqual(pkg.dependencies || {}, {});
  assert.deepEqual(pkg.devDependencies || {}, {});
});
