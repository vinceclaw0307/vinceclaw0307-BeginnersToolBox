---
specId: BTB-007
title: perf-route-code-splitting — Architecture
owner: Vincent
status: implemented
---

# BTB-007-architecture.md

## 1) Architecture design

- `src/App.tsx`
  - Uses `React.lazy(() => import(...))` for each tool.
  - Wraps tool rendering in `Suspense` fallback.
