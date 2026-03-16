---
specId: BTB-011
title: tool-metronome — WebAudio metronome with countdown and URL params
owner: Vincent
status: implemented
---

# BTB-011-requirements.md

## 0) Context

- Problem: Provide a simple metronome in-browser.
- Constraints: Background playback across iOS is not guaranteed.

## 1) Requirements

- [ ] BTB-011-REQ-001: BPM control (bounded).
- [ ] BTB-011-REQ-002: Start/Stop.
- [ ] BTB-011-REQ-003: Beat count + accent option.
- [ ] BTB-011-REQ-004: Volume control.
- [ ] BTB-011-REQ-005: Countdown before start (0/3/5/10).
- [ ] BTB-011-REQ-006: iOS lifecycle handling: on return from background attempt resume; prompt "Tap to resume audio" if needed.
- [ ] BTB-011-REQ-007: Short URL params for bpm/beats/accent/vol/countdown with clamping.

## 2) Acceptance criteria

- [ ] BTB-011-AC-001: `/tools/metronome?bpm=140` pre-fills BPM.
- [ ] BTB-011-AC-002: Visibility change triggers resume hint UI.

## 3) Test plan

- E2E: smoke tests for URL params + resume hint.
