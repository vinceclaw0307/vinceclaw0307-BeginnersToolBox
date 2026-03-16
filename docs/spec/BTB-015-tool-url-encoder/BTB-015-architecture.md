---
specId: BTB-015
title: tool-url-encoder — Architecture
owner: Vincent
status: implemented
---

# BTB-015-architecture.md

## 1) Architecture design

- `src/tools/url-encoder/UrlEncoderTool.tsx`
  - UI + localStorage.
  - Reads short URL params via `src/lib/urlParams.ts`.

- `src/lib/urlParams.ts`
  - `getShortSearchParam`, `getEnumSearchParam`.
