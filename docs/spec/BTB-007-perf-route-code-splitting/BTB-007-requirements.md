---
specId: BTB-007
title: perf-route-code-splitting — Lazy-load tool routes
owner: Vincent
status: implemented
---

# BTB-007-requirements.md

## 0) Context

- Problem: Loading every tool upfront increases initial bundle size.

## 1) Requirements

- [ ] BTB-007-REQ-001: Tool components should be lazy-loaded per route.
- [ ] BTB-007-REQ-002: Tool page shell should render with a loading fallback.
- [ ] BTB-007-REQ-003: Production build emits multiple JS chunks.

## 2) Acceptance criteria

- [ ] BTB-007-AC-001: `dist/assets` contains >1 JS chunk.

## 3) Test plan

- Build inspection.
