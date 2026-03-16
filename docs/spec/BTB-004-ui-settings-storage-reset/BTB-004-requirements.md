---
specId: BTB-004
title: ui-settings-storage-reset — Clear per-tool and all-app saved data
owner: Vincent
status: implemented
---

# BTB-004-requirements.md

## 0) Context

- Problem: Tool inputs/options are stored locally; user needs a safe way to clear them.
- Constraints: Must not delete unrelated site/app keys.

## 1) Requirements

### 1.1 Functional (expected)

- [ ] BTB-004-REQ-001: Provide Settings page for clearing data.
- [ ] BTB-004-REQ-002: Provide "Clear all saved data" for this app only.
- [ ] BTB-004-REQ-003: Provide per-tool clear buttons.
- [ ] BTB-004-REQ-004: Provide per-tool "Reset this tool" on tool pages (where applicable).
- [ ] BTB-004-REQ-005: Confirm before destructive clear.

### 1.2 Functional (forbidden)

- [ ] BTB-004-REQ-006: Must not wipe unrelated localStorage keys.

## 2) Acceptance criteria

- [ ] BTB-004-AC-001: Settings clear-all removes only mapped keys.
- [ ] BTB-004-AC-002: Per-tool clear removes only that tool’s keys.

## 3) Test plan

- E2E: confirm dialogs + key removal checks.
