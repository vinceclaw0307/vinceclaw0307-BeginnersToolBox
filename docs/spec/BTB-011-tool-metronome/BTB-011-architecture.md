---
specId: BTB-011
title: tool-metronome — Architecture
owner: Vincent
status: implemented
---

# BTB-011-architecture.md

## 1) Architecture design

- `src/tools/metronome/MetronomeTool.tsx`
  - Uses Web Audio API scheduling.
  - Handles lifecycle (visibility/page show).
  - Parses/clamps URL params.

- No backend.
