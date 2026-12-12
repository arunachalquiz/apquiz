# APQuiz

APQuiz is a static, browser-based study site for APPSC and APSSB aspirants. It has no build step, backend, package install or account requirement.

Timed mocks support question navigation, answer changes and mark-for-review flags; flagged items are collected in the result review.

## Run locally

From this directory, run `python -m http.server 8000` and open `http://localhost:8000`. You can also open `index.html` directly, but a local web server is the more reliable way to load all data files.

## Content and accuracy

- `questions.js` holds original practice questions and explanations. These are not past-year questions unless an item is explicitly tagged with an exam and year.
- `apppsc2024.js` contains the APPSCCE Prelims 2024 Paper I, Set A transcription. The official PDF link and final answer key are included; detailed supplementary explanations are incomplete.
- The APSSB paper library links to official-source PDFs. The topic map is only a partial index, not a transcription or answer key. Paper analyses without a source URL are intentionally hidden.
- One APSSB 2026 current-affairs summary that conflicts with the paper's stated date is withheld from the public map; verify the original PDF before relying on the remaining summaries.
- The APPSC syllabus shown is a starter outline. The APSSB roadmap is a topic index for material on this site; neither replaces the latest official, post-specific notification.
- Progress, saved questions and topic checkboxes are stored in this browser's local storage. They do not sync across devices.

Official notifications and source links are provided in the Study Materials section. Check the original notice or paper before relying on changing exam schemes, current affairs or incomplete topic summaries.

## Checks

Run the built-in checks with Node.js:

```text
node check.js
node check-apppsc2024.js
node --check script.js
```

## Static deployment

The site can be hosted as static files. For GitHub Pages, publish the repository root from the intended branch in the repository's **Settings → Pages**. No deployment workflow or build command is required. Review the official exam links and content limitations above before publishing.
