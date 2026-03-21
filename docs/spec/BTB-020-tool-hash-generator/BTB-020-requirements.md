---
specId: BTB-020
title: tool-hash-generator — Hash text with selectable algorithm
owner: Vincent
status: implemented
---

# BTB-020-requirements.md

## 1) Requirements

- [ ] BTB-020-REQ-001: Hash input text with SHA-* algorithms.
- [ ] BTB-020-REQ-002: URL param can set `alg` (enum); must not set input via URL.
- [ ] BTB-020-REQ-003: No backend.

## 3) Test plan

- E2E: URL param sets active algorithm.
