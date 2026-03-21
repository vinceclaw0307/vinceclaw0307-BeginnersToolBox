---
specId: BTB-001
title: tool-json-formatter — Architecture
owner: Vincent
status: implemented
---

# BTB-001-architecture.md

## 1) Architecture design (OOP / module-level)

### 1.1 Components and responsibilities

- `src/tools/json-formatter/JsonFormatterTool.tsx`
  - Tool page orchestration: buttons (Prettify/Minify/Validate), options (indent, sort keys), output + error/status.

- `src/tools/json-formatter/JsonCodeEditor.tsx`
  - CodeMirror 6 wrapper
  - Provides:
    - JSON syntax highlighting (`@codemirror/lang-json`)
    - line numbers / basic setup
    - lint diagnostics (inline range underline) based on JSON.parse

- `src/lib/json.ts`
  - `sortJsonKeysDeep` for recursive key sorting.

### 1.2 Data model / types

- Editor value: string
- Validation status: { ok: boolean, message?: string, line?: number, column?: number }

### 1.3 Key flows

- Prettify/Minify:
  1) read editor value
  2) `JSON.parse`
  3) optional `sortJsonKeysDeep`
  4) `JSON.stringify` with indent (prettify) or none (minify)
  5) set output

- Validate:
  1) run JSON.parse
  2) if error has position, compute line/column
  3) set CodeMirror diagnostic at that position

### 1.4 Dependencies / constraints

- CodeMirror 6 packages:
  - `@codemirror/view`, `@codemirror/state`, `@codemirror/language`, `@codemirror/lang-json`, `@codemirror/lint`
- Constraint: no server.

### 1.5 Compatibility notes

- Keep route `/tools/json-formatter` stable.
- Existing output semantics preserved.
