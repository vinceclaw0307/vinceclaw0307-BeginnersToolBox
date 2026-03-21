---
specId: BTB-003
title: ui-theme-system — Light/Dark/System theme with Settings toggle
owner: Vincent
status: implemented
---

# BTB-003-requirements.md

## 0) Context

- Problem: Users need light/dark modes, ideally following system, with manual override.
- Non-goals: No theming per-tool; no design overhaul.
- Constraints: In-browser only; no backend.

## 1) Requirements

### 1.1 Functional (expected)

- [ ] BTB-003-REQ-001: Provide theme preference values: `system | light | dark`.
- [ ] BTB-003-REQ-002: Persist preference locally (localStorage key `btb:theme`).
- [ ] BTB-003-REQ-003: Apply effective theme without full page reload.
- [ ] BTB-003-REQ-004: `system` follows `prefers-color-scheme` changes.

### 1.2 Functional (forbidden)

- [ ] BTB-003-REQ-005: Must not store theme preference on a server.

### 1.3 Non-functional

- [ ] BTB-003-REQ-006: Theme must keep text/background contrast readable.

## 2) Acceptance criteria

- [ ] BTB-003-AC-001: Settings offers System/Light/Dark and switching updates UI immediately.
- [ ] BTB-003-AC-002: With System selected, OS theme change updates the app.

## 3) Test plan

- Integration/manual: verify theme switch + system follow.
- Optional e2e: could be added later.

## 4) Rollout / rollback

- Rollout: static.
- Rollback: revert theme commits.
