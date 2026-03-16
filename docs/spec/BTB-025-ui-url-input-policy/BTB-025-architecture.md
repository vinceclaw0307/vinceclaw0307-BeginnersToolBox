---
specId: BTB-025
title: ui-url-input-policy — Architecture
owner: Vincent
status: implemented
---

# BTB-025-architecture.md

## 1) Architecture design

- `src/lib/urlParams.ts` implements bounded param parsing.
- Individual tools opt into URL param support.
