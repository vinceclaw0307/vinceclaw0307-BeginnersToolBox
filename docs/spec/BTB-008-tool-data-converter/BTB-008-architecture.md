---
specId: BTB-008
title: tool-data-converter — Architecture
owner: Vincent
status: implemented
---

# BTB-008-architecture.md

## 1) Architecture design

- `src/tools/data-converter/DataConverterTool.tsx`
  - UI: input/output + format selectors + options.

- `src/lib/dataConverter.ts`
  - Pure conversion functions.

- Dependencies:
  - `yaml`
  - `papaparse`
  - `@iarna/toml`
