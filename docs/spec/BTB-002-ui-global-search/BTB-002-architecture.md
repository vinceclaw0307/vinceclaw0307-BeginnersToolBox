---
specId: BTB-002
title: ui-global-search — Architecture
owner: Vincent
status: implemented
---

# BTB-002-architecture.md

## 1) Architecture design (OOP / module-level)

### 1.1 Components and responsibilities

- `src/App.tsx` (Header + pages)
  - Holds search query state.
  - Syncs with short URL param `q`.
  - When query changes off Home, navigates to Home.

- Home page
  - Filters `TOOLS` by query.
  - Renders result count.

### 1.2 Data model / types

- Query: string (bounded for URL)

### 1.3 Key flows

- User types in header search:
  - update state
  - if not on Home, navigate to Home
  - filter tool list

- Enter key:
  - if exactly one match → navigate `/tools/<id>`

### 1.4 Dependencies / constraints

- No dependencies.
- Constraint: keep URL param short.

### 1.5 Compatibility notes

- Routes unchanged.
