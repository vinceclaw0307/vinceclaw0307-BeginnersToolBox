---
specId: BTB-002
title: ui-global-search — Header search across all tools
owner: Vincent
status: implemented
---

# BTB-002-requirements.md

## 0) Context

- Problem:
  - As tool count grows, users need fast discovery without scrolling.
- Users/persona:
  - Users who remember partial tool names (e.g., “json”, “diff”).
- Non-goals:
  - No backend search.
  - No fuzzy ranking beyond simple contains match in v1.
- Constraints:
  - Must work from any page.
  - Search query should be bounded if stored in URL.

---

## 1) Requirements

### 1.1 Functional (expected)

- [ ] BTB-002-REQ-001 (Functional / Expected): Provide a search input in the header (desktop) and accessible on mobile.
- [ ] BTB-002-REQ-002 (Functional / Expected): Search is global across all tools (name + description + id).
- [ ] BTB-002-REQ-003 (Functional / Expected): Typing from any page navigates to Home and filters tool cards.
- [ ] BTB-002-REQ-004 (Functional / Expected): Escape clears query.
- [ ] BTB-002-REQ-005 (Functional / Expected): Enter with exactly one result navigates directly to that tool.
- [ ] BTB-002-REQ-006 (Functional / Expected): Show result count when filtering.
- [ ] BTB-002-REQ-007 (Functional / Expected): Support shareable short URL param `q` (bounded length).

### 1.2 Functional (forbidden)

- [ ] BTB-002-REQ-008 (Functional / Forbidden): Must not store unbounded queries in URL.
- [ ] BTB-002-REQ-009 (Functional / Forbidden): Must not require backend.

### 1.3 Non-functional

- [ ] BTB-002-REQ-010 (Non-functional): Does not significantly degrade performance on Home.

---

## 2) Acceptance criteria

- [ ] BTB-002-AC-001 (maps to BTB-002-REQ-003): From `/music`, typing in search returns to Home and filters results.
- [ ] BTB-002-AC-002 (maps to BTB-002-REQ-005): With one match, Enter navigates to tool page.
- [ ] BTB-002-AC-003 (maps to BTB-002-REQ-007): Loading `/#/?q=json` filters the Home tool list.

---

## 3) Test plan

- E2E: `e2e/search.spec.ts` covers navigation, Enter, Esc, URL param.

---

## 4) Rollout / rollback

- Rollout: static.
- Rollback: revert UI/search commit.

---

## 5) Open questions

- Q1: Add fuzzy matching / ranking?
