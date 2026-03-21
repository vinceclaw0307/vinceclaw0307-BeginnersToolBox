---
specId: BTB-026
title: PDF Page Splitter
owner: Vincent
status: draft
---

# BTB-026-requirements.md

## 0) Context

### Problem
Users have double-page PDFs (two pages side-by-side per page) that need to be cut in half vertically and reassembled as single-page PDFs.

### Users/persona
Document processors (books/reports/scanned documents) needing single-page extraction for sharing/printing/processing.

### Non-goals
Complex editing (rotate/reorder/delete pages), OCR, batch processing.

### Constraints
Pure browser using pdf-lib, <100MB file size, Chrome/Safari/Firefox latest versions.

---

## 1) Requirements

### 1.1 Functional (expected)

- [ ] BTB-026-REQ-001 (Functional / Expected): User uploads double-page PDF → tool cuts each page vertically in half → generates single-page PDF → direct download
- [ ] BTB-026-REQ-002 (Functional / Expected): Support preview of original PDF and split result

### 1.2 Functional (forbidden)

- [ ] BTB-026-REQ-003 (Functional / Forbidden): Split PDF must not lose any original content (no cropping overflow)
- [ ] BTB-026-REQ-004 (Functional / Forbidden): Must not automatically add page numbers/watermarks/other content

### 1.3 Non-functional

- [ ] BTB-026-REQ-005 (Non-functional): Split 100-page PDF < 10s (Chrome)
- [ ] BTB-026-REQ-006 (Non-functional): Reject >100MB PDFs with user-friendly message (browser memory limit)

### 1.4 Out of scope (optional)

- [ ] BTB-026-REQ-007 (Out of scope): Complex layout detection (title/cover pages)
- [ ] BTB-026-REQ-008 (Out of scope): Batch processing multiple PDFs

---

## 2) Acceptance criteria

- [ ] BTB-026-AC-001 (maps to BTB-026-REQ-001): Upload sample double-page PDF → click Split → download single-page PDF → verify page count doubles, content intact
- [ ] BTB-026-AC-002 (maps to BTB-026-REQ-002): Preview shows original PDF and split result
- [ ] BTB-026-AC-003 (maps to BTB-026-REQ-005): Performance test: 100-page PDF splits < 10s

---

## 3) Test plan

- Unit: pdf-lib operations (split logic, page extraction)
- E2E: Upload sample PDF → click Split → download verification (page count/content)

---

## 4) Rollout / rollback

- Rollout: Direct deploy (pure new tool)
- Rollback: Delete tool route/component

---

## 5) Open questions

- Q1: Does user need custom split point (default middle)?
  Answer: No custom split point needed now. Can extend later.
