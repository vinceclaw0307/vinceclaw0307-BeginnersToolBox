---
specId: BTB-014
title: tool-base64 — Encode/decode Base64
owner: Vincent
status: implemented
---

# BTB-014-requirements.md

## 0) Context

- Problem: Quick Base64 encode/decode in-browser.
- Constraints: No backend.

## 1) Requirements

### 1.1 Functional (expected)

- [ ] BTB-014-REQ-001: Encode input text to Base64.
- [ ] BTB-014-REQ-002: Decode Base64 to text.
- [ ] BTB-014-REQ-003: Show clear error for invalid Base64.

### 1.2 Functional (forbidden)

- [ ] BTB-014-REQ-004: Must not send user input to server.

## 2) Acceptance criteria

- [ ] BTB-014-AC-001: Invalid Base64 shows an error and does not crash.

## 3) Test plan

- Unit: `src/lib/__tests__/base64.test.ts`.
- E2E: smoke route load.
