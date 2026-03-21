import { describe, it, expect } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { PdfProcessor } from '../pdfProcessor';

async function makePdf(pages: Array<{ width: number; height: number }>): Promise<Uint8Array<ArrayBuffer>> {
  const doc = await PDFDocument.create();
  for (const { width, height } of pages) {
    // Draw a 1x1 transparent rectangle to ensure each page has a Contents stream,
    // which pdf-lib requires when embedding pages into another document.
    const page = doc.addPage([width, height]);
    page.drawRectangle({ x: 0, y: 0, width: 1, height: 1, opacity: 0 });
  }
  const saved = await doc.save();
  // pdf-lib returns Uint8Array<ArrayBufferLike>; narrow to ArrayBuffer for File/Blob compatibility.
  return new Uint8Array(saved.buffer, saved.byteOffset, saved.byteLength) as unknown as Uint8Array<ArrayBuffer>;
}

describe('PdfProcessor.splitPdf', () => {
  it('rejects files larger than 100 MB', async () => {
    const bigFile = {
      size: 101 * 1024 * 1024,
      arrayBuffer: async () => new ArrayBuffer(0),
    } as File;
    const processor = new PdfProcessor();
    await expect(processor.splitPdf(bigFile)).rejects.toThrow('too large');
  });

  it('rejects an empty PDF (no pages)', async () => {
    const bytes = await makePdf([]);
    const file = new File([bytes], 'empty.pdf', { type: 'application/pdf' });
    const processor = new PdfProcessor();
    // An empty PDF should always reject — the exact message depends on whether
    // pdf-lib loads 0 pages or a phantom page with no Contents stream.
    await expect(processor.splitPdf(file)).rejects.toThrow();
  });

  it('doubles the page count for a single-page PDF', async () => {
    const bytes = await makePdf([{ width: 600, height: 800 }]);
    const file = new File([bytes], 'single.pdf', { type: 'application/pdf' });
    const processor = new PdfProcessor();
    const result = await processor.splitPdf(file);
    expect(result.originalPages).toBe(1);
    expect(result.splitPages).toBe(2);
  });

  it('doubles the page count for a multi-page PDF', async () => {
    const bytes = await makePdf([
      { width: 600, height: 800 },
      { width: 400, height: 600 },
    ]);
    const file = new File([bytes], 'multi.pdf', { type: 'application/pdf' });
    const processor = new PdfProcessor();
    const result = await processor.splitPdf(file);
    expect(result.originalPages).toBe(2);
    expect(result.splitPages).toBe(4);
  });

  it('produces pages with half the original width', async () => {
    const bytes = await makePdf([{ width: 600, height: 800 }]);
    const file = new File([bytes], 'test.pdf', { type: 'application/pdf' });
    const processor = new PdfProcessor();
    const result = await processor.splitPdf(file);

    const outDoc = await PDFDocument.load(result.splitPdfBytes);
    expect(outDoc.getPageCount()).toBe(2);
    const pages = outDoc.getPages();
    expect(pages[0].getWidth()).toBeCloseTo(300);
    expect(pages[0].getHeight()).toBeCloseTo(800);
    expect(pages[1].getWidth()).toBeCloseTo(300);
    expect(pages[1].getHeight()).toBeCloseTo(800);
  });

  it('preserves original height on all split pages', async () => {
    const bytes = await makePdf([
      { width: 500, height: 700 },
      { width: 400, height: 600 },
    ]);
    const file = new File([bytes], 'two-pages.pdf', { type: 'application/pdf' });
    const processor = new PdfProcessor();
    const result = await processor.splitPdf(file);

    const outDoc = await PDFDocument.load(result.splitPdfBytes);
    const pages = outDoc.getPages();
    // Pages 0 & 1 from original page 1 (500x700)
    expect(pages[0].getWidth()).toBeCloseTo(250);
    expect(pages[0].getHeight()).toBeCloseTo(700);
    expect(pages[1].getWidth()).toBeCloseTo(250);
    expect(pages[1].getHeight()).toBeCloseTo(700);
    // Pages 2 & 3 from original page 2 (400x600)
    expect(pages[2].getWidth()).toBeCloseTo(200);
    expect(pages[2].getHeight()).toBeCloseTo(600);
    expect(pages[3].getWidth()).toBeCloseTo(200);
    expect(pages[3].getHeight()).toBeCloseTo(600);
  });

  it('returns a valid PDF byte array', async () => {
    const bytes = await makePdf([{ width: 595, height: 842 }]);
    const file = new File([bytes], 'a4.pdf', { type: 'application/pdf' });
    const processor = new PdfProcessor();
    const result = await processor.splitPdf(file);
    expect(result.splitPdfBytes).toBeInstanceOf(Uint8Array);
    expect(result.splitPdfBytes.length).toBeGreaterThan(0);
    // Check PDF magic bytes
    const header = new TextDecoder().decode(result.splitPdfBytes.slice(0, 4));
    expect(header).toBe('%PDF');
  });
});
