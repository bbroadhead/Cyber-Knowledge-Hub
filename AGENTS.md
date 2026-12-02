# Agent instructions

## Start every session
1. Read README.md, PROJECT_CONTEXT.md and PROJECT_STATUS.md; consult CHANGELOG.md and recent git commits.
2. Check branch, working tree and latest code before editing. Reconcile documentation with actual implementation; preserve user changes.
3. Resume the next approved unfinished task. Ask before changing scope, architecture or approved behavior.

## Development rules
- Keep this a static, browser-only GitHub Pages application unless the owner explicitly approves a backend.
- Preserve Security+ functionality, section-specific themes and logos, responsive layouts, existing local data and storage compatibility.
- Keep Google Drive access read-only; never persist OAuth access tokens or introduce client secrets into frontend code.
- Never commit credentials, private folder identifiers, imported personal content, or restricted course materials. Public repository and Pages content must be authorized for publication. Do not assume an unlocked folder is approved for public release.
- Require explicit review before saving extracted Drive content. Do not invent source-based questions or claim source verification without evidence.
- Prefer focused changes; check mobile and desktop behavior, console errors, local persistence and affected flows. Do not claim tests or deployment succeeded without evidence.

## End every meaningful change
Update PROJECT_STATUS.md with completed work, evidence, remaining tasks, blockers and exact next step. Update PROJECT_CONTEXT.md for durable decisions, CHANGELOG.md for user-visible changes and README.md for setup or feature changes. Keep documentation concise. Record commit references and distinguish committed, tested and deployed. Before ending a session, leave a checkpoint that another agent can use without chat history.
