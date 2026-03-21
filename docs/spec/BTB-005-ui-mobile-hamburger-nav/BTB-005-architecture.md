---
specId: BTB-005
title: ui-mobile-hamburger-nav — Architecture
owner: Vincent
status: implemented
---

# BTB-005-architecture.md

## 1) Architecture design

- `src/App.tsx` Header
  - `menuOpen` state
  - event listeners for Esc and pointerdown outside

- `src/App.css`
  - media query <=640px to toggle visibility of desktop nav vs hamburger.
