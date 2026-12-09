# Cyber Knowledge Hub

Browser-based cybersecurity study and reference application.

**Live app:** https://bbroadhead.github.io/Cyber-Knowledge-Hub/

## Sections

- **Security+ (SY0-701):** domain-based study, completion and review flags, randomized practice quizzes, exam simulation, performance analysis, history and CSV export.
- **CNAB Exam Prep:** imported study topics, completion tracking, randomized multiple-choice quizzes and results history.
- **Knowledge Base:** searchable imported reference articles and bookmarks.

## Google Drive integration

Connect Google Drive from CNAB or Knowledge Base using Google Identity Services. The app requests read-only Drive access, discovers the unlocked CWO source folder and its nested CNAB/CNOQC folder, and remembers source assignments locally. Manual folder overrides are supported. Sync now recursively inventories files and detects changes within the current session. Browser-side text extraction supports text-based PDF, DOCX, PPTX, Google Docs, Google Slides and selected plain text formats. Extracted content must be reviewed and explicitly approved before saving locally as an article. Scanned-image OCR, automatic quiz generation and unattended ingestion are not implemented. Reload may require renewed OAuth authorization.

OAuth authorized JavaScript origin: `https://bbroadhead.github.io`. Repository path changes do not require changing this origin. Never commit access tokens, client secrets, private folder URLs or restricted course materials.

## Run and deploy

Serve the repository using a static HTTP server. For Google authentication use an authorized origin. GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root).

## Privacy and content

Study progress, imported content and folder settings are stored locally in the browser. OAuth access tokens and Drive inventories are held in memory. Clearing site data removes saved progress. Only import material authorized for personal retention and use. Do not publish restricted course material. The app is an independent study tool, not affiliated with CompTIA. CNAB and Knowledge Base content require reviewed imports; the Drive connection can import reviewed articles but does not automatically generate questions.


## Development continuity

Start each ChatGPT or Codex session with [AGENTS.md](AGENTS.md), [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md), [PROJECT_STATUS.md](PROJECT_STATUS.md) and [CHANGELOG.md](CHANGELOG.md). Compare them with recent commits and update them after meaningful changes. See PROJECT_STATUS.md for the next recommended task and verification limits.

Security+ Resources includes the Professor Messer SY0-701 course notes PDF and on-demand browser-side keyword search with page links. The PDF text is not persisted or used to generate questions automatically.

The Security+ Study objective checklist includes 28 summarized objective headings and candidate source searches; verify matches before treating them as authoritative mappings.

### Security+ exam practice

Start a short drill from the Security+ dashboard, or use Practice Quiz for pool selection, missed questions and the timed mock exam.

**Messer Practice Quiz** automatically loads the published 255-question bank from `data/messer-questions.json`. You can optionally import a personal question-bank JSON instead. The bank schema is `{source, questions}`; each question has `exam` (A, B or C), `number`, `prompt`, `options`, `answers` (zero-based indexes), `explanation`, and `answerPage` (one-based PDF page); `questionPage` is optional. The `source` must match the practice PDF path in the app. The imported bank, active session and history stay on the browser. The app does not merge those questions into the regular quiz. Use the original PDF for performance-based questions.

- **Study Next** groups the 28 objectives by recent performance, links related textbook sections, and starts a short follow-up that avoids questions from the most recent regular quiz. The screen uses only regular Security+ results; it does not combine Messer scores or predict the certification result.
- **PBQ Practice** has five standalone scenarios, including incident-response ordering and access-control matching. It does not affect the timed mock or your quiz history.
- **History & Export → Progress backup** downloads a JSON file. On another device, select the file, preview the counts, and tap **Merge backup**. This combines saved regular and Messer results and study marks without duplicating or overwriting existing sessions. Active quizzes, private question imports, CNAB, and Drive data are not included.

- **Acronyms** provides a searchable reference of 212 original definitions and exam contexts. Source coverage is not yet exhaustive.

- 2026-12-09: Expanded glossary to 320 entries after comparison with indexed lesson slides and published Messer question bank (3fbfade3). Full original PDF coverage and browser/deployment verification remain pending.

- 2026-12-09: Added automatic Expand All / Collapse All controls for sibling native details groups in Security+ and hub content (34139d4). Controls follow manual disclosure changes and dynamic rendering; live browser testing pending.
