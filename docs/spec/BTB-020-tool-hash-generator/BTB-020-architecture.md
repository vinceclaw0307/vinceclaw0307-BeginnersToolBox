---
specId: BTB-020
title: tool-hash-generator — Architecture
owner: Vincent
status: implemented
---

# BTB-020-architecture.md

## 1) Architecture design

- `src/tools/hash-generator/HashGeneratorTool.tsx`
  - Uses Web Crypto.
  - Reads `alg` URL param (bounded enum).
