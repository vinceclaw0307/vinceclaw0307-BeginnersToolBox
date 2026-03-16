---
specId: BTB-004
title: ui-settings-storage-reset — Architecture
owner: Vincent
status: implemented
---

# BTB-004-architecture.md

## 1) Architecture design

- `src/lib/localStorageAdmin.ts`
  - Central mapping: toolId → key prefixes/keys.
  - Implements `clearTool(toolId)` and `clearAll()`.

- `src/tools/settings/SettingsPage.tsx`
  - Renders clear-all and per-tool clear UI with confirm.

- `src/components/ToolPage.tsx`
  - Conditionally shows "Reset this tool" button for tools with storage mapping.
