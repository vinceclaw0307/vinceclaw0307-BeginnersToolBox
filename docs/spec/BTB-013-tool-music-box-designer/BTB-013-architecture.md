---
specId: BTB-013
title: tool-music-box-designer — Architecture
owner: Vincent
status: implemented
---

# BTB-013-architecture.md

## 1) Architecture design

- `src/tools/music-box-designer/MusicBoxDesignerTool.tsx`
  - UI grid and playback.

- `src/lib/musicBox.ts`
  - Pattern data model + serialize/deserialize.

- Uses WebAudio for sound generation.
