# STATUS — Free Baby Prep Kit

## What was built

A free, fillable, printable kit for expecting parents, created for Asdale Dynamics, LLC (Dylan Asdale, registered nurse turned AI author, Indiana LLC formed October 2026). Local-first: no account, no subscription, no internet needed after download, no personal data collected.

Files:

| File | Purpose |
|------|---------|
| `idea.md` | Quality-gate idea record (Problem / Who / Today / Alternatives / Why this wins / VERDICT: BUILD) |
| `README.md` | Project overview, what's inside, Usage section with copy-paste commands, Asdale Dynamics, LLC credit, MIT license pointer |
| `LICENSE` | MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC` |
| `package.json` | Node project with `"test": "node --test"` |
| `test/kit.test.mjs` | Offline test suite (Node built-ins only, no dependencies) |
| `hospital-bag.md` / `hospital-bag.html` | Hospital bag checklist for mom, baby, partner; fillable checkboxes, print styles |
| `newborn-care.md` / `newborn-care.html` | Newborn care log: daily feeding/diaper/sleep tracker, pediatrician visit table |
| `parental-leave.md` / `parental-leave.html` | Parental-leave paperwork tracker: FMLA, disability, birth certificate, Social Security, insurance, deadlines |
| `baby-budget.md` / `baby-budget.html` | Baby budget worksheet: one-time costs, monthly costs, first-year estimate, savings goals |

Each Markdown guide links to the other three kits with local relative links. Each HTML page is fillable (checkboxes, text inputs), has `@media print` styles, a "Print this page" button, and credits Asdale Dynamics, LLC.

## How to run it

No install required.

1. Copy this folder to your computer.
2. Open any `.html` file in a web browser:
   - macOS: `open hospital-bag.html`
   - Linux: `xdg-open hospital-bag.html`
   - Windows: `start hospital-bag.html`
3. Fill in checkboxes and fields in the browser, then press `Ctrl+P` (Windows/Linux) or `Cmd+P` (Mac) to print, or click **Print this page**. Enable "Background graphics" in the print dialog so checkboxes print.
4. Read the `.md` files in any text editor or Markdown viewer.

To run the automated tests (Node.js, offline, no dependencies):

```bash
npm test
# or directly:
node --test
```

## Verification results

`npm test` (Node v24.22.3): **39/39 tests passing, 0 failing**.

Checks performed:
- All 8 kit files exist (4 Markdown + 4 HTML)
- Every HTML file has DOCTYPE, `<html>`, `<head>`, `<body>`, fillable controls, `@media print` styles, Asdale Dynamics, LLC credit, and no placeholder/stub content (TODO, lorem, stub, etc.)
- Every Markdown guide has 600+ words and links locally to the other kits
- Combined Markdown word count is 3000+ (4 kit guides = 3006 words)
- README has a Usage section with copy-paste commands and Asdale Dynamics, LLC credit
- LICENSE is MIT with the exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC`
- No secrets, API keys, or personal data in any file
- No `.github/workflows` directory present

## Known gaps

- Budget totals in the worksheets are filled in manually by the user (no auto-calculation); this keeps the kit dependency-free and printable.
- No CI workflows were added (`.github/workflows` is intentionally absent per project rules).
- Parental-leave content is education only, not legal or benefits advice; users should confirm deadlines with their employer and state agency.
- Newborn care content is education only, not medical advice; users should follow their pediatrician's guidance.

Created by Asdale Dynamics, LLC — Copyright (c) 2026 Asdale Dynamics, LLC.
