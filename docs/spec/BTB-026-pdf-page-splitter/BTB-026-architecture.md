---
specId: BTB-026
title: PDF Page Splitter
owner: Vincent
status: draft
---

# BTB-026-architecture.md

## 1) Architecture design (OOP / module-level)

### 1.1 Components and responsibilities

#### PdfPageSplitterTool (main React component)
- UI: file input, split button, progress indicator, auto-download
- State: file, processing status, result bytes
- Orchestration: file load → PdfProcessor → auto-download

#### PdfProcessor (pdf-lib wrapper class)
- loadPdf(file): Load PDF into pdf-lib Document
- splitPages(document): Extract each page → cut vertically in half → reassemble as new pages
- generateSplitPdf(): Create Document with split pages
- savePdf(document): Convert to Uint8Array for download

### 1.2 Data model / types

```ts
interface SplitResult {
  originalPages: number;
  splitPages: number;  // should be originalPages * 2
  splitPdfBytes: Uint8Array;
}
```

### 1.3 Key flows

#### Happy path
```
FileInput → PdfProcessor.loadPdf → PdfProcessor.splitPages → PdfProcessor.savePdf → FileSaver.download
```

#### Edge cases
```
Invalid PDF → PdfProcessor.loadPdf throws → user-friendly error
Empty PDF → splitPages returns empty → reject download
>100MB → early reject → no processing
```

### 1.4 Dependencies / constraints

#### Dependencies
- pdf-lib (PDF manipulation)
- FileSaver.js (download)

#### Constraints
- Browser memory limits → reject >100MB
- pdf-lib: no OCR/layout detection

### 1.5 Compatibility notes

N/A (new tool)
