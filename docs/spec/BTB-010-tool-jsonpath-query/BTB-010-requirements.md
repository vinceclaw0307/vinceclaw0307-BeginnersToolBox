---
specId: BTB-010
title: tool-jsonpath-query — Query JSON with JSONPath expressions
owner: Vincent
status: implemented
---

# BTB-010-requirements.md

## 0) Context

- Problem: Extract values from JSON quickly using JSONPath.

## 1) Requirements

- [ ] BTB-010-REQ-001: JSON input textarea.
- [ ] BTB-010-REQ-002: Expression input.
- [ ] BTB-010-REQ-003: Output list of matches.
- [ ] BTB-010-REQ-004: Clear errors for invalid JSON/expression.
- [ ] BTB-010-REQ-005: Optional short URL param for expr only.

## 2) Acceptance criteria

- [ ] BTB-010-AC-001: Query `$.a.b` returns `42` for input `{ "a": {"b":42}}`.

## 3) Test plan

- Unit: jsonpath wrapper.
- E2E: tool smoke + run query.
