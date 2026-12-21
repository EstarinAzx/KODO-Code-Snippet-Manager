---
type: active-work
project: kodo
updated: 2026-12-21
tags: [context, active-work]
---

# Active Work

_Last updated: 2026-12-21 by Claude Code (Opus 5.5)_
_At commit: 0f41775 (plus the 0.4.0 release commit)_

## Current focus
The community pack registry is removed (merged via PR #1) and v0.4.0 is packaged and tagged. Still open: locking down the live Firebase backend, getting the new `.vsix` to users, and a manual smoke test.

## Work contract
- **Authority:** the owner's requests on 2026-12-21: remove the registry and keep KODO local, open a PR and merge it into `master`, then release prep as 0.4.0, add the `packs` check and distribution steps to this baton, and have the agent do the Firebase lockdown.
- **Execution:** inline sessions, no relay run.
- **Storage/integration:** versioned vault. Release commits go straight to `master` (owner-approved); `v0.4.0` is tagged.
- **Evidence:** `kodo-0.4.0.vsix` built from a clean `dist/` with `npx @vscode/vsce package`: 29 files, about 431 KB, no source, `docs/`, `.env` or Firebase code inside. `npm run build` and `npx tsc --noEmit -p .` pass. No automated tests exist.
- **Pending:** none.
- **Checkpoint:** complete for this session. The Firebase lockdown was deferred by the owner, so don't prompt for it unless asked.

## State
- **In flight:** nothing. Deferred: the Firebase lockdown. Deny-all Firestore rules (`allow read, write: if false` on `/{document=**}`) are ready to deploy with `firebase deploy --only firestore:rules --project kodo-245b7`.
- **Done:** registry removed (`fab8b8f`, PR #1). On activation KODO deletes the leftover `kodo.githubToken` secret and `kodo.registryCache`. Version is `0.4.0`, the CHANGELOG entry is dated, the `.vsix` is packaged (gitignored, so it exists only where it was built) and `v0.4.0` is tagged.
- **Usage check (2026-12-21, before lockdown):** an anonymous query of the live `packs` collection found 1 approved pack with 0 downloads. Pending packs are not readable without admin access.
- **Deferred (owner's choice, 2026-12-21):** the Firebase lockdown. The owner judged the risk low (1 approved pack, 0 downloads, new uploads stay pending without admin approval). The remaining risk is billing abuse on a pay-as-you-go plan. The local Firebase CLI login is for a different Google account, see [[firebase-backend-still-live]].

## Pick up here
1. Deferred, only if the owner asks: log the Firebase CLI in with the account that owns `kodo-245b7` (`firebase login:add`, then check that `firebase projects:list` shows it). Then deploy the deny-all rules. Verify: an anonymous `runQuery` on `packs` for `status == "approved"` must return `PERMISSION_DENIED`.
2. Distribute the new `.vsix` to users. How it is distributed (Marketplace with `vsce publish` and a publisher token, a GitHub release, or by hand) is the owner's call. Until users update, 0.3.x installs keep calling the backend.
3. Smoke-test by hand with F5: Template Packs shows only the pack list and "Import from file", and install/uninstall still work.

## Skills for next session
- superpowers:verification-before-completion — the manual F5 smoke test is still unverified

## Open questions
- How should the `.vsix` be distributed to users?

## Recent context
- The registry vulnerabilities that drove the removal are listed in [[2026-12-21-remove-community-registry]].
- Existing issues not touched by this change: `npm audit` reports 16 dev-dependency vulnerabilities. The `kodo.importPack` command is contributed in `package.json` but never registered, so running it from the palette fails (the panel button works). `npm run lint` needs eslint, which is not installed.

## Related
- [[overview]]
- [[2026-12-21-remove-community-registry]]
- [[firebase-backend-still-live]]
- [[flows]]
