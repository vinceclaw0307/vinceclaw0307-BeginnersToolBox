---
specId: BTB-012
title: tool-tuner — Architecture
owner: Vincent
status: implemented
---

# BTB-012-architecture.md

## 1) Architecture design

- `src/lib/pitch.ts`
  - YIN pitch detection + smoothing helpers.

- `src/tools/tuner/TunerTool.tsx`
  - WebAudio capture via getUserMedia + AudioContext + Analyser.
  - Uses pitch detector to compute frequency.
  - Maps frequency → note + cents.

- Tool settings persisted via localStorage (e.g. A4).
