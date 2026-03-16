---
specId: BTB-013
title: tool-music-box-designer — Step-grid sequencer with export/import
owner: Vincent
status: implemented
---

# BTB-013-requirements.md

## 0) Context

- Problem: Simple grid-based pattern editor with playback.
- Constraints: In-browser only.

## 1) Requirements

- [ ] BTB-013-REQ-001: Step grid (time × pitch) with toggle notes.
- [ ] BTB-013-REQ-002: Playback using WebAudio.
- [ ] BTB-013-REQ-003: Export/import pattern as JSON (local).
- [ ] BTB-013-REQ-004: Mobile-friendly UI.

## 2) Acceptance criteria

- [ ] BTB-013-AC-001: Tool renders grid and can toggle steps.

## 3) Test plan

- Unit: pattern serialization helpers.
- E2E: smoke grid visible.
