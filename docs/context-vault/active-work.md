---
type: active-work
project: kodo
updated: 2026-12-21
tags: [context, active-work]
---

# Active Work

_Last updated: 2026-12-21 by Claude Code (Opus 5.5)_
_At commit: 40c8a27 (release `v0.4.0` is tag `fd0a8c0`)_

## Current focus
Nothing active. v0.4.0 shipped: the community pack registry is removed, KODO is fully local, and the `.vsix` is published as a GitHub release. Left over: a manual smoke test, plus the Firebase lockdown, which the owner chose to defer.

## Work contract
- **Authority:** the owner's requests on 2026-12-21: remove the registry and keep KODO local; open a PR and merge it into `master`; prep the release as 0.4.0; publish it as a GitHub release with the `.vsix`; hand off.
- **Execution:** inline sessions, no relay run.
- **Storage/integration:** versioned vault. Small release and baton commits go straight to `master` (owner-approved). Releases follow the existing convention: tag `vX.Y.Z`, a GitHub release titled `KODO vX.Y.Z` marked pre-release, with the `.vsix` attached.
- **Evidence:** release https://github.com/EstarinAzx/KODO-Code-Snippet-Manager/releases/tag/v0.4.0 has `kodo-0.4.0.vsix` (441,698 bytes, the same file that was built locally). It was built from a clean `dist/` with `npx @vscode/vsce package` and holds 29 files: no source, `docs/`, `.env` or Firebase code. `npm run build` and `npx tsc --noEmit -p .` pass. No automated tests exist.
- **Pending:** none.
- **Checkpoint:** complete.

## State
- **In flight:** nothing.
- **Done:** registry removed (`fab8b8f`, PR #1). On activation KODO deletes the leftover `kodo.githubToken` secret and `kodo.registryCache`. 0.4.0 bumped, CHANGELOG dated, tagged and released on GitHub.
- **Usage check (2026-12-21):** an anonymous query of the live `packs` collection found 1 approved pack with 0 downloads. Pending packs are not readable without admin access.
- **Deferred (owner's choice, 2026-12-21):** the Firebase lockdown. The owner judged the risk low: 1 approved pack, 0 downloads, and new uploads stay pending without admin approval. The remaining risk is billing abuse on a pay-as-you-go plan. See [[firebase-backend-still-live]] for the steps and the account trap. Don't prompt for it unless asked.

## Pick up here
No active work. Pick a new task. Loose ends, in priority order:
1. Smoke-test v0.4.0 by hand: install the released `.vsix` (or F5), then open Template Packs. Only the pack list and "Import from file" should show, and install/uninstall should work.
2. Only if the owner asks: deploy deny-all Firestore rules (`allow read, write: if false` on `/{document=**}`) with `firebase deploy --only firestore:rules --project kodo-245b7`, using the Google account that owns the project. Verify that an anonymous `runQuery` on `packs` for `status == "approved"` returns `PERMISSION_DENIED`.

## Skills for next session
- superpowers:verification-before-completion — the manual smoke test is still unverified

## Open questions
None.

## Recent context
- The registry vulnerabilities that drove the removal are listed in [[2026-12-21-remove-community-registry]].
- The release is a GitHub pre-release only. Nothing was published to the VS Code Marketplace.
- Existing issues not touched by this work: `npm audit` reports 16 dev-dependency vulnerabilities. The `kodo.importPack` command is contributed in `package.json` but never registered, so running it from the palette fails (the panel button works). `npm run lint` needs eslint, which is not installed.

## Related
- [[overview]]
- [[2026-12-21-remove-community-registry]]
- [[firebase-backend-still-live]]
- [[flows]]
