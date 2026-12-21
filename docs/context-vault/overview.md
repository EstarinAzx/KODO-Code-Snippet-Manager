---
type: overview
project: kodo
updated: 2026-12-21
tags: [context, overview]
---

# Overview

**Project:** KODO
**One-liner:** VS Code (also Cursor / Antigravity) sidebar extension for saving, organizing and inserting code snippets. Fully local since the community registry was removed.

## Layout
- `src/extension.ts` — `activate`: wires storage, sidebar provider and commands
- `src/providers/` — `KodoSidebarProvider`, the webview host and message router
- `src/services/` — `StorageService` (all data in `globalState` key `kodo.data`), `PackService` (built-in packs), `SnippetService` (import validation)
- `src/commands/` — save-selection and insert-snippet commands
- `src/models/types.ts` — data model and the webview ↔ host message contract
- `src/webview/` — Preact + Tailwind UI bundled to `dist/webview/main.js`
- `packs/` — built-in template packs (JSON), copied into `dist/packs`

## How to run
- Build: `npm run build` (Tailwind CSS, then webpack for host and webview)
- Watch: `npm run watch`
- Debug: F5 with the "Run KODO Extension" launch config
- Tests: none exist. Verify with a build plus `npx tsc --noEmit -p .`
- Package: `rm -rf dist && npx @vscode/vsce package` (runs `vscode:prepublish`, so it builds too). Writes `kodo-<version>.vsix` to the repo root, which is gitignored.
- Release: tag `vX.Y.Z`, then a GitHub release titled `KODO vX.Y.Z`, marked pre-release, with the `.vsix` attached

## Where to look first
- Message contract: `src/models/types.ts` (`MessageToWebview`, `MessageFromWebview`)
- Message handling: `KodoSidebarProvider.resolveWebviewView`
- Pack install and uninstall: `StorageService.installPack` / `uninstallPack`

## Conventions
- Webpack has no `clean` step: delete `dist/` before a release build so removed code does not ship in the `.vsix`.
- The webview CSP is `default-src 'none'`, so the UI cannot make network requests.

## Map

- [[pick-up]] — handoff entry point
- [[active-work]] — current state
- [[flows]] — traced flows
- [[decisions]] — settled questions
- [[gotchas]] — non-obvious traps
