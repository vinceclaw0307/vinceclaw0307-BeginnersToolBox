---
specId: BTB-003
title: ui-theme-system — Architecture
owner: Vincent
status: implemented
---

# BTB-003-architecture.md

## 1) Architecture design (module-level)

### 1.1 Components and responsibilities

- `src/lib/theme.ts`
  - Reads/writes `btb:theme`.
  - Computes effective theme (`system` → light/dark).
  - Applies `.dark` class on `<html>` and sets `color-scheme`.
  - Sync: listens to media query changes when pref is `system`.

- `src/styles/design-system.css` + `src/styles/theme.css`
  - CSS variables for colors.
  - `.dark { ... }` overrides.

- `src/tools/settings/SettingsPage.tsx`
  - Radio toggle for theme preference.

- `src/App.tsx`
  - Calls `initThemeSync()` on mount.
