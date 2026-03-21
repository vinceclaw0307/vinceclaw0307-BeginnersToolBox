---
specId: BTB-010
title: tool-jsonpath-query — Architecture
owner: Vincent
status: implemented
---

# BTB-010-architecture.md

## 1) Architecture design

- `src/tools/jsonpath/JsonPathTool.tsx` — UI.
- `src/lib/jsonpath.ts` — wrapper around JSONPath evaluation.
- Dependency: `jsonpath-plus`.

Constraints: do not put JSON input in URL.
