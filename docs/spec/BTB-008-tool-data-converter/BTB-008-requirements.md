---
specId: BTB-008
title: tool-data-converter — Convert JSON↔YAML/CSV/TOML
owner: Vincent
status: implemented
---

# BTB-008-requirements.md

## 0) Context

- Problem: Users need quick conversions between common data formats.
- Constraints: In-browser only; conversion is not lossless for all formats.

## 1) Requirements

- [ ] BTB-008-REQ-001: Support JSON↔YAML.
- [ ] BTB-008-REQ-002: Support JSON↔CSV.
- [ ] BTB-008-REQ-003: Support JSON↔TOML.
- [ ] BTB-008-REQ-004: Provide minimal options (indent, delimiter).
- [ ] BTB-008-REQ-005: Show clear errors on invalid input.
- [ ] BTB-008-REQ-006: JSON→CSV rejects nested structures in v1 (clear message).

## 2) Acceptance criteria

- [ ] BTB-008-AC-001: Tool loads at `/tools/data-converter` and converts at least one example per format.

## 3) Test plan

- Unit: conversion helpers.
- E2E: smoke route load.
