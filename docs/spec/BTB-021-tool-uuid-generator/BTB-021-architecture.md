---
specId: BTB-021
title: tool-uuid-generator — Architecture
owner: Vincent
status: implemented
---

# BTB-021-architecture.md

## 1) Architecture design

- `src/tools/uuid-generator/UuidGeneratorTool.tsx`
  - Generates values (uuid/ulid).
  - Reads URL params; clamps count.
