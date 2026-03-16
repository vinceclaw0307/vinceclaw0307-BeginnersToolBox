---
specId: BTB-015
title: tool-url-encoder — Encode/decode URL strings
owner: Vincent
status: implemented
---

# BTB-015-requirements.md

## 0) Context

- Problem: Encode/decode URL components and full URLs.

## 1) Requirements

- [ ] BTB-015-REQ-001: Encode/decode using component mode (encodeURIComponent/decodeURIComponent).
- [ ] BTB-015-REQ-002: Encode/decode using full URL mode (encodeURI/decodeURI).
- [ ] BTB-015-REQ-003: URL params support short input `text` and options `op`/`scope` (bounded).
- [ ] BTB-015-REQ-004: Show clear error on invalid decode.

## 2) Acceptance criteria

- [ ] BTB-015-AC-001: `/#/tools/url-encoder?text=hello%20world&op=encode&scope=component` pre-fills and outputs encoded value.

## 3) Test plan

- E2E: smoke + URL param test.
