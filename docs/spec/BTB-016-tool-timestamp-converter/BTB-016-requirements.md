---
specId: BTB-016
title: tool-timestamp-converter — Convert UNIX timestamps and dates
owner: Vincent
status: implemented
---

# BTB-016-requirements.md

## 0) Context

- Problem: Convert between timestamp seconds/ms and human-readable date.

## 1) Requirements

- [ ] BTB-016-REQ-001: Convert timestamp → UTC/local date strings.
- [ ] BTB-016-REQ-002: Convert date → timestamp.
- [ ] BTB-016-REQ-003: URL params support short `ts` plus `unit` (s/ms).
- [ ] BTB-016-REQ-004: Clear error messages for invalid input.

## 2) Acceptance criteria

- [ ] BTB-016-AC-001: `/#/tools/timestamp-converter?ts=1700000000&unit=s` pre-fills input.

## 3) Test plan

- E2E: URL param smoke.
