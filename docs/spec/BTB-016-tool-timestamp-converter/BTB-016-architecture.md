---
specId: BTB-016
title: tool-timestamp-converter — Architecture
owner: Vincent
status: implemented
---

# BTB-016-architecture.md

## 1) Architecture design

- `src/tools/timestamp-converter/TimestampConverterTool.tsx`
  - Two conversion paths.
  - URL param parsing via `urlParams`.
