---
specId: BTB-006
title: ui-category-landing-pages — Architecture
owner: Vincent
status: implemented
---

# BTB-006-architecture.md

## 1) Architecture design

- `src/App.tsx`
  - Adds routes for category pages.
  - Uses simple hardcoded toolId lists per category.

- `src/components/ToolCard.tsx`
  - Shared rendering of cards.
