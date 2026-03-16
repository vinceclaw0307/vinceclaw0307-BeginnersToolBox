---
specId: BTB-001
title: tool-json-formatter — JSON prettify/minify/sort/validate with CodeMirror editor
owner: Vincent
status: implemented
---

# BTB-001-requirements.md

## 0) Context

- Problem:
  - Users need to format/validate JSON quickly, with helpful inline error location.
- Users/persona:
  - Beginners + developers pasting JSON from APIs/logs.
- Non-goals:
  - No backend.
  - No guarantee of accepting non-JSON variants (JSON5, comments) in v1.
- Constraints:
  - Runs 100% in-browser.
  - Must handle large inputs reasonably without freezing.

---

## 1) Requirements

### 1.1 Functional (expected)

- [ ] BTB-001-REQ-001 (Functional / Expected): Provide an editor input for JSON with **line numbers**.
- [ ] BTB-001-REQ-002 (Functional / Expected): Provide **Prettify** (indent) operation.
- [ ] BTB-001-REQ-003 (Functional / Expected): Provide **Minify** operation.
- [ ] BTB-001-REQ-004 (Functional / Expected): Provide **Sort keys (recursive)** option.
- [ ] BTB-001-REQ-005 (Functional / Expected): Provide **Validate** operation.
- [ ] BTB-001-REQ-006 (Functional / Expected): On invalid JSON, show an error message including **line/column**.
- [ ] BTB-001-REQ-007 (Functional / Expected): On invalid JSON, show **inline error highlighting** in the editor.
- [ ] BTB-001-REQ-008 (Functional / Expected): Editor should provide JSON syntax highlighting.
- [ ] BTB-001-REQ-009 (Functional / Expected): Output panel supports copy and does not lose last successful output unnecessarily.

### 1.2 Functional (forbidden)

- [ ] BTB-001-REQ-010 (Functional / Forbidden): Must not send JSON content to any server.
- [ ] BTB-001-REQ-011 (Functional / Forbidden): Must not embed unbounded JSON input into URL.

### 1.3 Non-functional

- [ ] BTB-001-REQ-012 (Non-functional): Must be usable on mobile widths (~420px).
- [ ] BTB-001-REQ-013 (Non-functional): All repo quality gates must pass (test/lint/build/e2e).

---

## 2) Acceptance criteria

- [ ] BTB-001-AC-001 (maps to BTB-001-REQ-001): Editor shows line numbers and accepts multi-line input.
- [ ] BTB-001-AC-002 (maps to BTB-001-REQ-002): Prettify formats compact JSON into indented output.
- [ ] BTB-001-AC-003 (maps to BTB-001-REQ-005/006/007): Validate on invalid JSON shows error message with line/col and an inline error marker.
- [ ] BTB-001-AC-004 (maps to BTB-001-REQ-004): When sort keys is enabled, output JSON has recursively sorted object keys.

---

## 3) Test plan

- Unit:
  - `sortJsonKeysDeep` behavior.
- E2E:
  - `e2e/json-formatter.spec.ts` covers prettify + validate success/failure + inline marker.

---

## 4) Rollout / rollback

- Rollout: Static deploy.
- Rollback: revert commits affecting editor integration.
- Risks:
  - CodeMirror chunk size increase.

---

## 5) Open questions

- Q1: Should we support JSON5 (comments/trailing commas) later?
