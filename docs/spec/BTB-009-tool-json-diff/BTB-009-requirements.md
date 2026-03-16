---
specId: BTB-009
title: tool-json-diff — Compare two JSON inputs and show changed paths
owner: Vincent
status: implemented
---

# BTB-009-requirements.md

## 0) Context

- Problem: Users need quick JSON comparison.

## 1) Requirements

- [ ] BTB-009-REQ-001: Two JSON inputs (left/right).
- [ ] BTB-009-REQ-002: Show added/removed/changed paths.
- [ ] BTB-009-REQ-003: Option to sort keys before diff.
- [ ] BTB-009-REQ-004: Clear errors on invalid JSON.

## 2) Acceptance criteria

- [ ] BTB-009-AC-001: Diff shows changed path for simple change.

## 3) Test plan

- Unit: diff logic.
- E2E: smoke assertions.
