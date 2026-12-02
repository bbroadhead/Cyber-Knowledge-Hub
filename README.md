# Cyber Knowledge Hub

Browser-based cybersecurity study and reference application.

**Live app:** https://bbroadhead.github.io/Cyber-Knowledge-Hub/

## Sections

- **Security+ (SY0-701):** domain-based study, completion and review flags, randomized practice quizzes, exam simulation, performance analysis, history and CSV export.
- **CNAB Exam Prep:** imported study topics, completion tracking, randomized multiple-choice quizzes and results history.
- **Knowledge Base:** searchable imported reference articles and bookmarks.

## Google Drive integration

Connect Google Drive from CNAB or Knowledge Base using Google Identity Services. The app requests read-only Drive access, discovers the unlocked CWO source folder and its nested CNAB/CNOQC folder, and remembers source assignments locally. Manual folder overrides are supported. Sync now recursively inventories files and detects changes within the current session. Document extraction and automatic content ingestion are not yet implemented.

OAuth authorized JavaScript origin: `https://bbroadhead.github.io`. Repository path changes do not require changing this origin. Never commit access tokens, client secrets, private folder URLs or restricted course materials.

## Run and deploy

Serve the repository using a static HTTP server. For Google authentication use an authorized origin. GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root).

## Privacy and content

Study progress, imported content and folder settings are stored locally in the browser. OAuth access tokens and Drive inventories are held in memory. Clearing site data removes saved progress. Only import material authorized for personal retention and use. Do not publish restricted course material. The app is an independent study tool, not affiliated with CompTIA. CNAB and Knowledge Base content require reviewed imports; the Drive connection does not yet generate articles or questions.

