# The Welcome Handbook

A single-file house-sitting handbook for homeowners who leave a friend, relative, or paid sitter in charge. It replaces the scattered texts, fridge notes, and rushed walkthrough with one calm, printable page for contacts, Wi-Fi, alarms, pets, plants, trash day, and emergencies.

No account. No build step. No CDN. No tracking. Open it, click any note, and make it yours.

## What is inside

- `index.html` — the editable handbook. Every note is click-to-edit and saves automatically in this browser.
- `sample-handbook.html` — a readable, print-ready sample using fictional people, pets, and contact details.
- `assets/styles.css` — the warm, responsive screen design.
- `assets/print.css` — the dedicated print layout. Screenshot-free, black-on-white, with the cover on its own page.
- `assets/handbook.js` — small localStorage editor. No framework, no network requests.
- `tests/handbook.test.js` — offline structure, link, accessibility, print, and content checks.

## Usage

Open the folder in a terminal and start a local static server:

```bash
cd house-sitter-handbook-template
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

You can also open the file directly without a server:

```bash
xdg-open index.html
```

On macOS, use `open index.html`. On Windows, use `start index.html`.

## Make it your own

1. Open `index.html`.
2. Click any highlighted note and type. The handbook saves as you go; press `Ctrl+S` or `Cmd+S` to save immediately.
3. Use **Print handbook** for a clean paper copy, or press `Ctrl+P` / `Cmd+P`.
4. Use **Restore sample** to return every field to the original fictional sample. This clears the saved copy in the current browser.

Edits live in this browser's `localStorage` under `asdale-welcome-handbook-v1`. Nothing is uploaded. If you want a permanent copy that travels with the file, print it or edit the HTML directly.

The sample details are fictional. Replace the names, phone numbers, addresses, pet notes, Wi-Fi details, and alarm-code location before using the handbook for a real stay. Never write an alarm code or account password in a document you might share. The sample uses a fictional guest password and points to a physical code card instead of including a real code.

## Printing

The print stylesheet hides the toolbar, navigation, and editing controls, converts the handbook to black on white, and keeps cards from splitting across pages. The cover prints on its own page, followed by the numbered sections.

Print from the browser with **Print handbook** or `Ctrl+P` / `Cmd+P`. Letter paper is the default. For a copy you can leave on the kitchen counter, print `sample-handbook.html` first to see the intended result, then print your edited `index.html`.

## Tests

The project uses Node's built-in test runner, so there are no packages to install:

```bash
npm test
```

Or run the test files directly:

```bash
node --test
```

The tests check the required sections, local links, print stylesheet wiring, editable field labels, absence of external assets, the MIT copyright line, and the README usage commands. They run offline.

## Accessibility

- Semantic landmarks, one `h1`, and a skip link.
- Visible keyboard focus for links, buttons, and every editable note.
- Editable regions have individual accessible labels.
- Contrast-checked text and large touch targets.
- Print styles remove editing affordances and decoration.
- Reduced-motion support through `prefers-reduced-motion`.
- Responsive layout down to small phone widths.

## Local-first by design

The handbook is three local files plus HTML. There is no analytics, no remote font, no CDN script, and no server-side code. The only storage is the browser's local storage for your edits. If local storage is unavailable, the handbook still opens and prints; you will see a status message instead of a saved copy.

## Files

```text
.
├── index.html
├── sample-handbook.html
├── assets/
│   ├── handbook.js
│   ├── print.css
│   └── styles.css
├── tests/
│   └── handbook.test.js
├── idea.md
├── LICENSE
├── package.json
├── README.md
└── STATUS.md
```

## License and credit

MIT License. See `LICENSE`.

Built by [Asdale Dynamics, LLC](https://dylanasdale.github.io), the Indiana company behind plain-English AI education, practical templates, and small tools. Copyright (c) 2026 Asdale Dynamics, LLC.
