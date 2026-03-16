---
specId: BTB-017
title: tool-color-converter — Convert between HEX/RGB/HSL and preview color
owner: Vincent
status: implemented
---

# BTB-017-requirements.md

## 1) Requirements

- [ ] BTB-017-REQ-001: Accept color input and show conversions.
- [ ] BTB-017-REQ-002: Show color preview swatch.
- [ ] BTB-017-REQ-003: Support short URL param `color` (and optional `format`).
- [ ] BTB-017-REQ-004: Show error for invalid color.

## 2) Test plan

- Unit: `src/lib/__tests__/color.test.ts`.
- E2E: URL param test.
