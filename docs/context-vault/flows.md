---
type: flows
project: kodo
updated: 2026-12-21
tags: [flows]
---
# Flows

## Community pack registry (removed)
- **Question:** How does the community upload/publish flow work, and what must go to keep KODO local?  **Lens:** change (security)
- **Summary:** The webview posted `registry*` messages to `KodoSidebarProvider`, which called `FirebaseService` to exchange a GitHub token for a Firebase session, write pack manifests to the Firestore `packs` collection as `pending`, and install approved manifests straight into local storage. Removed in `fab8b8f`.
- **Entry (before removal):** `src/webview/components/PackBrowser.tsx` Community tab → `src/providers/KodoSidebarProvider.ts` `registryPublishPack` / `registryInstallPack`
- **Key files (deleted):** `src/services/FirebaseService.ts`, `src/webview/hooks/useRegistry.ts`, `src/webview/components/PublishPackModal.tsx`, `firebase/firestore.rules`, `firebase/functions/src/index.ts`
- **Now:** packs come only from `packs/*.json` (`installPack`) or a local file (`importPack`, checked by `PackService.validatePack`).
- **Updated:** 2026-12-21

## Related

- [[overview]]
- [[2026-12-21-remove-community-registry]]
