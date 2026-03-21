import { PDFDocument } from 'pdf-lib';

export interface SplitResult {
  originalPages: number;
  splitPages: number;
  splitPdfBytes: Uint8Array<ArrayBuffer>;
}

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

export class PdfProcessor {
  async splitPdf(file: File): Promise<SplitResult> {
    if (file.size > MAX_FILE_SIZE) {
      throw new Error('File is too large. Please upload a PDF under 100 MB.');
    }

    const arrayBuffer = await file.arrayBuffer();
    const srcDoc = await PDFDocument.load(arrayBuffer);
    const originalPages = srcDoc.getPageCount();

    if (originalPages === 0) {
      throw new Error('The uploaded PDF has no pages.');
    }

    const outDoc = await PDFDocument.create();
    const pages = srcDoc.getPages();

    for (const page of pages) {
      const { width, height } = page.getSize();
      const halfW = width / 2;

      // Left half
      const [leftEmbed] = await outDoc.embedPages([page], [
        { left: 0, bottom: 0, right: halfW, top: height },
      ]);
      const leftPage = outDoc.addPage([halfW, height]);
      leftPage.drawPage(leftEmbed, { x: 0, y: 0, width: halfW, height });

      // Right half
      const [rightEmbed] = await outDoc.embedPages([page], [
        { left: halfW, bottom: 0, right: width, top: height },
      ]);
      const rightPage = outDoc.addPage([halfW, height]);
      rightPage.drawPage(rightEmbed, { x: 0, y: 0, width: halfW, height });
    }

    // pdf-lib returns Uint8Array<ArrayBufferLike>; narrow to ArrayBuffer for Blob/File compatibility.
    const saved = await outDoc.save();
    const splitPdfBytes = new Uint8Array(saved.buffer, saved.byteOffset, saved.byteLength) as unknown as Uint8Array<ArrayBuffer>;
    return {
      originalPages,
      splitPages: originalPages * 2,
      splitPdfBytes,
    };
  }
}
