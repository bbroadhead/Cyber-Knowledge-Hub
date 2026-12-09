# Changelog

## 2026-12-02 — Header alignment
- 72ef37e: centered logo and title horizontally, with local progress notice below; retained logo sizing and themes.

## 2026-12-02 — Navigation order
- 8fcdc39: moved Knowledge Base to the first tab and made it the default landing section; Security+ and CNAB follow in their original relative order.

## 2026-12-02 — Branding refinement
- 9f95904: enlarged header logos by 20% using centered CSS transforms without changing layout dimensions; swapped CNAB to emerald and Knowledge Base to amethyst. Security+ unchanged. Live visual testing pending.

## 2026-12-02 — Project continuity documentation
- Added AGENTS.md, PROJECT_CONTEXT.md and PROJECT_STATUS.md.
- Updated README to reflect browser-side Drive extraction and reviewed local import.
- Documentation-only change; application behavior unchanged.

## Recent application history (through 2026-12-02)
- 14d584b: applied new Security+ and CNAB section logos.
- bd833ce: renamed hub logo and switched branding by active section.
- 4e406e5: added browser-side Drive document text extraction and explicit review before local import.
- c010950: improved Drive API errors and reused prior OAuth consent without storing tokens.
- 9c4161a: documented Cyber Knowledge Hub rename and expanded sections.
- c6bfd7f / 3a69e26: added source folder discovery, read-only OAuth and recursive inventory.
- ac960fa: connected section tabs and distinct amber, amethyst and emerald themes.
- 8ed22ae / bcadcd3: local source settings and expansion into CNAB and Knowledge Base.
- fe3e56e / a96918a / 9c4ab29: sourced quiz feedback links to indexed textbook lessons and topic-link fixes/verification.

Historical entries summarize commit messages; they do not establish current deployment or fresh test results.

## 2026-12-07 — Professor Messer notes
- 064c9c2: added Security+ PDF resource and browser-side keyword search with page links. Live verification pending.

- 9839323: added objective reference checklist and cross-source candidate discovery in Security+ Study.

- Added 11 scenario questions with objective tags, difficulty and individual answer explanations; displayed in quiz feedback and results.

- Temporarily hidden and disabled Knowledge Base navigation at owner request; Security+ is default, CNAB remains visible. Knowledge Base implementation and local data retained. Live verification pending.

- Added Professor Messer SY0-701 Practice Exams (2024) PDF to Security+ course materials and practice quiz screen. Original PDF opens separately; questions and answer keys have not been extracted or imported into interactive quizzes. Live verification pending.

- Messer-only quiz section supports independent JSON bank, single/multiple answers, source answer page links, exam selection and original/random ordering. PDF binary accessible through GitHub as base64 but not transferred to local PDF extraction runtime; actual bank not populated or verified. Browser tests pending.

## 2026-12-08 — Security+ exam prep
- Added dashboard shortcuts for a 10-question drill, missed questions, study resources and Messer practice.
- Finished local-only Messer bank import, separate resume and result history, missed-question retries, and mobile answer feedback with links back to the source PDF.
- Fixed smoke-test selection of the application script and made browser testing accept a valid textbook lesson fallback.
- Restored the textbook's 60 verified heading links and kept them from being erased by slide regeneration.
- Published the owner-authorized Messer bank and made the Messer tab load all 255 questions automatically.

## 2026-12-08 — Objective review, PBQ practice and progress backup
- Added Study Next with objective coverage, readings for all 28 objectives and follow-up drills.
- Added five self-paced PBQ scenarios, with per-part feedback. Mock exam scenarios are unchanged.
- Added downloadable, mergeable Security+ progress backups, including separate Messer history.

## 2026-12-09 — Acronym reference
- Added searchable Security+ Acronyms tab with 212 entries, expansions, definitions and context.

- 2026-12-09: Expanded glossary to 320 entries after comparison with indexed lesson slides and published Messer question bank (3fbfade3). Full original PDF coverage and browser/deployment verification remain pending.

- 2026-12-09: Added automatic Expand All / Collapse All controls for sibling native details groups in Security+ and hub content (34139d4). Controls follow manual disclosure changes and dynamic rendering; live browser testing pending.

- 2026-12-09: Navigation/control visual refresh (fa38f70): four-column Security+ icon grid, segmented hub tabs, active indicators, hover/press transitions, bulk disclosure chevrons and reduced-motion support. Existing navigation and study logic retained; live browser testing pending.
