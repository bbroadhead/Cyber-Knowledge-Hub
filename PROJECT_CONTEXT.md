# Project context

Cyber Knowledge Hub is a personal browser-based cybersecurity study and reference app, evolved from Security+ study tooling. Repository: bbroadhead/Cyber-Knowledge-Hub. Default branch: main. Live URL: https://bbroadhead.github.io/Cyber-Knowledge-Hub/.

## Architecture and approved decisions
- Static GitHub Pages deployment; no backend by owner preference. Main application HTML, CSS and JavaScript are in index.html.
- Security+ SY0-701: study topics, completion/review flags, indexed lesson slides and textbook, randomized quizzes, exam simulation, performance/history and export.
- CNAB Exam Prep: reviewed imported topics, completion tracking, imported multiple-choice questions and quiz history.
- Knowledge Base: searchable imported articles and bookmarks.
- Section navigation ordered Security+, CNAB, Knowledge Base. Security+ opens by default. Knowledge Base is visible, locked, and disabled; Security+ amber/warm palette, CNAB emerald, Knowledge Base amethyst. Active section branding uses dedicated logos; preserve hub branding and mobile usability. Header logos use 1.2x centered CSS scaling within their original 48px layout footprint.
- Security+ source index is loaded from data/lessons.json; source resources are under materials/. Preserve existing source links and verify authorization before publishing any materials.
- Google Identity Services browser OAuth, Drive read-only scope, folder discovery and manual overrides, recursive inventory and in-session change detection. OAuth origin is https://bbroadhead.github.io (not the repository path).
- Browser extraction supports text-based PDF, DOCX, PPTX, Google Docs, Google Slides and selected plain text formats. PDF.js and fflate are loaded from version-pinned CDN URLs. Extracted text must be explicitly reviewed before local article import. Extraction does not generate quiz questions.
- Study progress, imported content and folder settings are browser-local; tokens and inventories are memory-only. Prior consent can be reused, but reload may require authorization again. No persistent refresh-token backend.
- CNAB/KB JSON import and export are available; inspect actual schema in index.html before changing it.

## Security and privacy
Repository is public. Do not publish restricted course content, private folder links, credentials or personal imported data. Verify existing materials' publication authorization with owner; no audit is implied by this document. Preserve explicit review and least-privilege access.

- Header logo and title are centered horizontally as a group across screen sizes; local progress notice is centered below.

- Owner confirmed permission to redistribute the added Professor Messer course notes on 2026-12-07. Security+ Resources links the PDF and searches its text on demand using PDF.js; extracted text stays in session memory.

- The owner explicitly confirmed redistribution permission for the Professor Messer practice exam question bank and asked to publish it on December 8, 2026. The app loads the approved question bank from the repository by default. An optional locally imported bank takes precedence. Active sessions and scores remain private to the browser and separate from the regular quiz.

- Objective review uses the latest scored answer per known question, with less than 75% marked for review and no scored answers marked as untested. Current question keys also resolve old regular history without rewriting it. Related textbook links are reading suggestions, not a complete objectives-to-course mapping. Review-only questions and standalone PBQs do not change the timed mock bank.
- Security+ progress backups are versioned, local-only JSON and merge validated history and study marks. Regular and Messer histories stay separate. Backup does not carry active sessions, courses, private imports, credentials, or Drive data.

- Security+ Acronyms is a static original glossary in scripts/acronyms.js; search covers all four fields and ambiguous terms have separate entries. No progress storage changes.

- 2026-12-09: Added automatic Expand All / Collapse All controls for sibling native details groups in Security+ and hub content (34139d4). Controls follow manual disclosure changes and dynamic rendering; live browser testing pending.

- 2026-12-09: Navigation/control visual refresh (fa38f70): four-column Security+ icon grid, segmented hub tabs, active indicators, hover/press transitions, bulk disclosure chevrons and reduced-motion support. Existing navigation and study logic retained; live browser testing pending.
