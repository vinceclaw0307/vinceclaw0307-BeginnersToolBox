---
specId: BTB-005
title: ui-mobile-hamburger-nav — Mobile dropdown navigation
owner: Vincent
status: implemented
---

# BTB-005-requirements.md

## 0) Context

- Problem: Top nav has many links; mobile needs a compact navigation.
- Constraints: Must be accessible and work with touch.

## 1) Requirements

- [ ] BTB-005-REQ-001: At <=640px, hide horizontal nav links.
- [ ] BTB-005-REQ-002: Show hamburger button.
- [ ] BTB-005-REQ-003: Clicking hamburger opens a top dropdown listing all nav destinations.
- [ ] BTB-005-REQ-004: Menu closes on outside click, Esc, or selecting an item.
- [ ] BTB-005-REQ-005: Provide basic aria attributes (`aria-label`, `aria-expanded`).

## 2) Acceptance criteria

- [ ] BTB-005-AC-001: Mobile e2e opens hamburger, navigates, and menu closes.

## 3) Test plan

- E2E: `e2e/mobile.spec.ts` hamburger test.
