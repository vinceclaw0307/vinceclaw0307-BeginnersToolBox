---
specId: BTB-025
title: ui-url-input-policy — Only short bounded inputs/options in URL
owner: Vincent
status: implemented
---

# BTB-025-requirements.md

## 0) Context

- Problem: Large inputs in URL are unreliable and can leak sensitive data.

## 1) Requirements

- [ ] BTB-025-REQ-001: Only allow short bounded URL params.
- [ ] BTB-025-REQ-002: Enforce hard length limit for any text param (default 500 chars).
- [ ] BTB-025-REQ-003: Prefer URL for options; store large inputs locally.

## 2) Acceptance criteria

- [ ] BTB-025-AC-001: Long `text` params are ignored.

## 3) Test plan

- E2E: URL param tests cover behavior.
