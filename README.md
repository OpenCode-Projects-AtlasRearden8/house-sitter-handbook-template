# The Welcome Handbook

A calm, print-friendly house-sitting handbook for the handoff between a homeowner and a friend, relative, or paid sitter. It replaces scattered texts, fridge notes, and a rushed walkthrough with one page that covers contacts, Wi-Fi, alarms, pets, plants, trash day, and emergencies.

Open it, click or tap any note, and make it yours. There is no account, no build step, no CDN, no tracking, and no network request.

## Who it is for

- Homeowners and renters leaving for a weekend, a work trip, or a family emergency.
- Pet owners who need feeding, medication, and vet details to survive the handoff.
- Sitters who would rather not text "where is the water shutoff?" from the basement.
- Anyone who wants a paper copy on the kitchen counter and a digital copy on the same device.

The sample uses fictional people, pets, phone numbers, and a fictional guest password so you can see the finished shape before adding real details.

## What is inside

- `index.html` — the editable handbook. Every note is click-to-edit and saves automatically in this browser.
- `sample-handbook.html` — a read-only, print-ready example using fictional details.
- `assets/styles.css` — the responsive screen design.
- `assets/print.css` — the dedicated letter-size print layout.
- `assets/handbook.js` — a small localStorage editor with no framework and no network calls.
- `tests/handbook.test.js` — offline checks for structure, links, accessibility hooks, print wiring, and project metadata.

## Usage

From the project folder, start a local static server:

```bash
cd house-sitter-handbook-template
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

If `python3` is not available, try:

```bash
python -m http.server 8000
```

You can also open the file directly:

```bash
xdg-open index.html
```

On macOS, use `open index.html`. On Windows, use `start index.html`. The local server is recommended because some browsers limit local storage for `file://` pages. Editing itself still works without a server; only autosave may be unavailable in those browsers.

## Make it your own

1. Open `index.html`.
2. Click or tap any highlighted note and type. Use `Ctrl+S` or `Cmd+S` to save immediately.
3. Replace the fictional details in every section, including phone numbers, the alarm-code location, pet instructions, and the guest Wi-Fi password.
4. Use **Print handbook** for a clean paper copy, or press `Ctrl+P` / `Cmd+P`.
5. Use **Restore sample** to return every field to the original sample. This clears the saved copy in the current browser.

Edits live in this browser's `localStorage` under `asdale-welcome-handbook-v1`. Nothing is uploaded. If you need the handbook on another device, print it or open the HTML directly in a text editor and replace the sample text.

## A safe handoff

- Walk the sitter through the alarm, water shutoff, breaker panel, pet medication, and trash schedule before you leave.
- Keep the alarm code and primary account passwords out of the file. The sample points to a physical code card instead.
- Use a temporary guest Wi-Fi network for the sitter and rotate the password when you return.
- Print one copy for the kitchen counter. A completed handbook contains personal contact details, so share the digital file only with the person covering the house.
- Confirm the vet knows the sitter can authorize care, and leave the signed authorization where the sample says it is.
- Put the bins out on the right night, then text the sitter a reminder. A handbook cannot replace a five-second check-in.

## Printing

The print stylesheet hides the toolbar, navigation, and editing controls, converts the handbook to black on white, and keeps cards from splitting across pages. The cover prints on its own page, followed by the numbered sections.

Print from the browser with **Print handbook** or `Ctrl+P` / `Cmd+P`. Letter paper is the default. Print `sample-handbook.html` first if you want to see the intended layout before adding your own details.

## No JavaScript? No problem

The handbook content is plain HTML. With JavaScript turned off, the page still opens and prints normally. The editing toolbar is hidden and a short notice explains that editing requires JavaScript. Use your browser's Print command for a paper copy.

## Accessibility

- Semantic landmarks, one `h1`, and a skip link.
- Visible keyboard focus for links, buttons, and every editable note.
- Individual accessible labels on every editable region.
- Contrast-checked text and large touch targets.
- Print styles remove editing affordances and decoration.
- Reduced-motion support through `prefers-reduced-motion`.
- Responsive layout down to small phone widths.
- A no-JavaScript fallback for reading and printing.

## Tests

The project uses Node's built-in test runner, so there are no packages to install:

```bash
npm test
```

Or run the test files directly:

```bash
node --test tests/
```

The suite checks the required sections, unique IDs, local links, editable field labels, sample isolation, print stylesheet wiring, absence of remote assets, the no-JavaScript fallback, the MIT copyright line, and the README usage commands. It runs offline.

## Customizing the design

The palette lives at the top of `assets/styles.css` in custom properties such as `--green`, `--amber`, and `--paper`. Change those values to match a household.

To add another contact, pet, plant, or note, copy an existing card or list item in `index.html` and give any new editable field a unique `data-field` name. Keep the matching `aria-label`. The save system picks up new fields automatically.

Section headings and the cover label are regular HTML, so rename them directly if you want different language or a different tone.

## Privacy and local-first design

The project is two HTML pages and three local assets. There is no analytics, no remote font, no CDN script, no server-side code, and no network request. The only storage is the browser's local storage for your edits.

If local storage is blocked or unavailable, the handbook still opens, edits, and prints. The status bar explains that the copy could not be saved. Treat a printed copy or a direct HTML edit as the durable copy.

A completed handbook is personal. Do not commit a filled-in copy to a public repository, email it to a group, or leave a printed copy where visitors can see it.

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
├── .gitignore
├── idea.md
├── LICENSE
├── package.json
├── README.md
└── STATUS.md
```

## Known limits

- Saved edits stay in one browser on one device. There is no sync, account, export file, or multi-device handoff.
- The print layout depends on the browser print dialog and paper settings. The sample prints as 8 letter pages; longer notes may add pages.
- The design was checked in headless Chrome at desktop and mobile widths, not in every browser and printer combination.
- The sample is not a substitute for a walkthrough. It is a memory aid for details you have already shown the sitter.

## License and credit

MIT License. See `LICENSE`.

Built by [Asdale Dynamics, LLC](https://dylanasdale.github.io), the Indiana company behind plain-English AI education, practical templates, and small tools. Copyright (c) 2026 Asdale Dynamics, LLC.
