---
specId: BTB-012
title: tool-tuner — Guitar-style tuner using microphone pitch detection
owner: Vincent
status: implemented
---

# BTB-012-requirements.md

## 0) Context

- Problem: Tune instruments by detecting pitch from microphone.
- Constraints: Requires mic permission; works best for monophonic signals.

## 1) Requirements

- [ ] BTB-012-REQ-001: Start/Stop microphone capture.
- [ ] BTB-012-REQ-002: Display note name + octave.
- [ ] BTB-012-REQ-003: Display frequency in Hz.
- [ ] BTB-012-REQ-004: Display cents deviation indicator (-50..+50).
- [ ] BTB-012-REQ-005: A4 calibration control (e.g., 430–450, default 440).
- [ ] BTB-012-REQ-006: Handle error states (permission denied, insecure context).

## 2) Acceptance criteria

- [ ] BTB-012-AC-001: Tool loads at `/tools/tuner` and shows controls.

## 3) Test plan

- Unit: `src/lib/pitch.ts` tests on generated sine waves.
- E2E: smoke loads tuner page.
