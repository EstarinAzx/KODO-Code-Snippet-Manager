---
type: active-work
project: kodo
updated: 2026-12-21
tags: [context, active-work]
---

# Active Work

_Last updated: 2026-12-21 by Claude Code (Opus 5.5)_
_At commit: fab8b8f_

## Current focus
The community pack registry was removed so KODO is fully local. The code change is done and pushed on branch `remove-community-registry`. What is left is outside the repo (shutting down the Firebase backend) plus merge and release decisions.

## Work contract
- **Authority:** the owner's request on 2026-12-21: trace the community upload feature, remove it, keep the extension local, write this baton, commit and push.
- **Execution:** single session; the owner reviews and merges.
- **Storage/integration:** versioned vault. Work is on branch `remove-community-registry`, pushed to `origin`. No PR has been opened and nothing was merged into `master`.
- **Evidence:** at `fab8b8f`, a clean `npm run build` (after deleting `dist/`) and `npx tsc --noEmit -p .` both pass. `dist/` contains no Firebase code and no network calls. There are no automated tests, and the UI was not clicked through by hand.
- **Pending:** none.
- **Checkpoint:** complete. Next authorized action: the owner reviews and merges the branch, and owns the Firebase shutdown.

## State
- **In flight:** nothing.
- **Done this session:** deleted `FirebaseService`, the registry hook/components, the `firebase/` backend and its config. Removed the `registry*` message types and handlers, the publish/sign-in commands, the `firebase` and `dotenv` deps and the webpack Firebase defines. On activation KODO now deletes the leftover `kodo.githubToken` secret and `kodo.registryCache`. The Template Packs panel lists installed non-built-in packs so they stay uninstallable. README and CHANGELOG (`[Unreleased]`) are updated.
- **Blocked:** the Firebase shutdown needs the owner's console access, see [[firebase-backend-still-live]].

## Pick up here
1. The owner locks down or deletes the Firebase project (deny-all rules or project delete). Until then, 0.3.x installs still talk to it.
2. Review and merge `remove-community-registry` (open a PR if wanted).
3. To release: bump `package.json` from `0.3.5` (this is a breaking change), date the `[Unreleased]` CHANGELOG heading, `rm -rf dist`, then build and package.
4. Smoke-test by hand with F5: Template Packs shows only the pack list and "Import from file", and install/uninstall still work.

## Skills for next session
- superpowers:verification-before-completion — the manual F5 smoke test is still unverified

## Open questions
- Version number for the release that drops the registry (0.4.0 or 1.0.0)?

## Recent context
- The registry vulnerabilities that drove the removal are listed in [[2026-12-21-remove-community-registry]].
- Existing issues not touched by this change: `npm audit` reports 16 dev-dependency vulnerabilities. The `kodo.importPack` command is contributed in `package.json` but never registered, so running it from the palette fails (the panel button works). `npm run lint` needs eslint, which is not installed.

## Related
- [[overview]]
- [[2026-12-21-remove-community-registry]]
- [[firebase-backend-still-live]]
- [[flows]]
