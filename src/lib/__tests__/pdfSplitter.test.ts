import { describe, it, expect } from 'vitest';
import {
  validatePdfFile,
  filterSelectedPages,
  getBaseName,
  MAX_FILE_SIZE,
} from '../pdfSplitter';

// ---------------------------------------------------------------------------
// validatePdfFile
// ---------------------------------------------------------------------------
describe('validatePdfFile', () => {
  it('accepts a valid PDF by extension', () => {
    const file = new File(['%PDF-1.4 content'], 'test.pdf', { type: 'application/pdf' });
    const result = validatePdfFile(file);
    expect(result.valid).toBe(true);
    expect(result.error).toBeUndefined();
  });

  it('accepts a file whose MIME type is application/pdf even with wrong extension', () => {
    const file = new File(['%PDF-1.4'], 'renamed.bin', { type: 'application/pdf' });
    const result = validatePdfFile(file);
    expect(result.valid).toBe(true);
  });

  it('rejects a non-PDF file (wrong extension and MIME)', () => {
    const file = new File(['hello'], 'notes.txt', { type: 'text/plain' });
    const result = validatePdfFile(file);
    expect(result.valid).toBe(false);
    expect(result.error).toMatch(/pdf/i);
  });

  it('rejects an empty file', () => {
    const file = new File([], 'empty.pdf', { type: 'application/pdf' });
    const result = validatePdfFile(file);
    expect(result.valid).toBe(false);
    expect(result.error).toMatch(/empty/i);
  });

  it('accepts a file under 50 MB with no warning', () => {
    const file = new File(['%PDF-1.4'], 'small.pdf', { type: 'application/pdf' });
    const result = validatePdfFile(file);
    expect(result.valid).toBe(true);
    expect(result.warning).toBeUndefined();
  });

  it('warns but still accepts a file over 50 MB', () => {
    const bigContent = new Uint8Array(MAX_FILE_SIZE + 1);
    const file = new File([bigContent], 'large.pdf', { type: 'application/pdf' });
    const result = validatePdfFile(file);
    expect(result.valid).toBe(true);
    expect(result.warning).toBeDefined();
    expect(result.warning).toMatch(/MB/);
  });
});

// ---------------------------------------------------------------------------
// filterSelectedPages
// ---------------------------------------------------------------------------
describe('filterSelectedPages', () => {
  const pages = [
    new Uint8Array([1]),
    new Uint8Array([2]),
    new Uint8Array([3]),
    new Uint8Array([4]),
  ];

  it('returns all pages when all are selected', () => {
    const selected = new Set([0, 1, 2, 3]);
    const result = filterSelectedPages(pages, selected);
    expect(result.map((p) => p.index)).toEqual([0, 1, 2, 3]);
  });

  it('returns only selected pages', () => {
    const selected = new Set([0, 2]);
    const result = filterSelectedPages(pages, selected);
    expect(result.map((p) => p.index)).toEqual([0, 2]);
    expect(result[0].bytes).toBe(pages[0]);
    expect(result[1].bytes).toBe(pages[2]);
  });

  it('returns pages sorted by index regardless of Set insertion order', () => {
    const selected = new Set([3, 0, 2]);
    const result = filterSelectedPages(pages, selected);
    expect(result.map((p) => p.index)).toEqual([0, 2, 3]);
  });

  it('returns empty array when nothing is selected', () => {
    const result = filterSelectedPages(pages, new Set());
    expect(result).toHaveLength(0);
  });

  it('ignores out-of-range indices', () => {
    const selected = new Set([0, 99, -1]);
    const result = filterSelectedPages(pages, selected);
    expect(result.map((p) => p.index)).toEqual([0]);
  });
});

// ---------------------------------------------------------------------------
// getBaseName
// ---------------------------------------------------------------------------
describe('getBaseName', () => {
  it('strips .pdf extension', () => {
    expect(getBaseName('report.pdf')).toBe('report');
  });

  it('strips .PDF extension case-insensitively', () => {
    expect(getBaseName('Report.PDF')).toBe('Report');
  });

  it('does not strip non-.pdf extensions', () => {
    expect(getBaseName('report.docx')).toBe('report.docx');
  });

  it('handles filenames with dots in the name', () => {
    expect(getBaseName('my.report.v2.pdf')).toBe('my.report.v2');
  });

  it('handles empty string', () => {
    expect(getBaseName('')).toBe('');
  });
});
