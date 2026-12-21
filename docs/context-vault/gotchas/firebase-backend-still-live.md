---
type: gotcha
project: kodo
updated: 2026-12-21
tags: [context, gotchas, security, firebase]
---

# The Firebase backend is still live

**The trap:** The registry code is gone from the repo, so it looks finished. The Firebase project the 0.3.x builds talk to (`kodo-245b7`, from the removed `.firebaserc`) still runs its Firestore rules and Cloud Functions, and already-installed 0.3.x copies keep reading from and writing to it.
**Why:** Deleting source never touches deployed infrastructure. Old `.vsix` builds have the Firebase config baked in.
**Rule:** Only the project owner can close it, in the Firebase console: deploy deny-all Firestore rules or delete the project. Until that is done, treat it as open. The local `.env` still holds the old config and is no longer read by the build.

## Related

- [[gotchas]] — index
- [[2026-12-21-remove-community-registry]] — why the registry was removed
