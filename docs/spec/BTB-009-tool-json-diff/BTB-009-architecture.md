---
specId: BTB-009
title: tool-json-diff — Architecture
owner: Vincent
status: implemented
---

# BTB-009-architecture.md

## 1) Architecture design

- `src/tools/json-diff/JsonDiffTool.tsx`
  - UI and calling diff.

- `src/lib/jsonDiff.ts`
  - Computes path-based diffs.

- Uses JSON.parse and optional key-sort.
