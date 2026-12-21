---
type: decision
project: kodo
updated: 2026-12-21
tags: [context, decisions, security, packs]
---

# Remove the community pack registry

**Decision:** The Firebase-backed community registry (GitHub sign-in, publishing, ratings, remote install) is removed. KODO works only on local data: built-in packs and packs imported from a `.json` file. Do not reintroduce an online registry or account system without a new decision.
**Why:** The owner judged it insecure. The trace found that the Firestore rules let a pack's author rewrite its manifest after approval (so an approved pack could be swapped for other code), let unauthenticated clients change download counts, and the host installed remote manifests without running `PackService.validatePack`.
**Reversibility:** easy in code (history holds it before commit `fab8b8f`); the security problems would need a redesign first.

## Related

- [[decisions]] — index
- [[firebase-backend-still-live]] — the deployed backend outlives this change
- [[flows]] — the traced (now removed) registry flow
