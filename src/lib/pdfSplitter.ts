import { PDFDocument } from 'pdf-lib';

export { PDFDocument };

export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

export interface ValidationResult {
  valid: boolean;
  error?: string;
  warning?: string;
}

export interface PdfSource {
  doc: PDFDocument;
  pageCount: number;
}

export function validatePdfFile(file: File): ValidationResult {
  const isPdf =
    file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf';
  if (!isPdf) {
    return { valid: false, error: 'File does not appear to be a PDF.' };
  }
  if (file.size === 0) {
    return { valid: false, error: 'File is empty.' };
  }
  if (file.size > MAX_FILE_SIZE) {
    const mb = (file.size / 1024 / 1024).toFixed(1);
    return {
      valid: true,
      warning: `File is ${mb} MB. Large files may be slow to process.`,
    };
  }
  return { valid: true };
}

/** Load a PDF and return the source document + page count without splitting. */
export async function loadPdfSource(
  arrayBuffer: ArrayBuffer,
): Promise<PdfSource> {
  const doc = await PDFDocument.load(arrayBuffer);
  const pageCount = doc.getPageCount();
  if (pageCount === 0) {
    throw new Error('PDF has no pages.');
  }
  return { doc, pageCount };
}

/** Extract a single page from an already-loaded source document. */
export async function splitPage(
  srcDoc: PDFDocument,
  pageIndex: number,
): Promise<Uint8Array> {
  const newDoc = await PDFDocument.create();
  const [copied] = await newDoc.copyPages(srcDoc, [pageIndex]);
  newDoc.addPage(copied);
  return newDoc.save();
}

/**
 * Render the first page of a single-page PDF to a canvas and return a JPEG
 * data URL. Requires pdfjs-dist to be available in the browser.
 */
export async function renderThumbnail(
  pdfBytes: Uint8Array,
  scale = 0.3,
): Promise<string> {
  // Lazy-import so unit tests (jsdom) don't blow up on the canvas rendering path.
  const pdfjsLib = await import('pdfjs-dist');
  if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
    // Vite resolves `?url` imports at build time; fall back to CDN for tests.
    try {
      const workerUrl = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url,
      ).href;
      pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;
    } catch {
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdn.jsdelivr.net/npm/pdfjs-dist/build/pdf.worker.min.mjs';
    }
  }

  const loadingTask = pdfjsLib.getDocument({ data: pdfBytes });
  const pdf = await loadingTask.promise;
  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  const ctx = canvas.getContext('2d')!;
  await page.render({ canvasContext: ctx as unknown as CanvasRenderingContext2D, canvas, viewport }).promise;
  pdf.destroy();
  return canvas.toDataURL('image/jpeg', 0.7);
}

export function downloadPdf(bytes: Uint8Array, filename: string): void {
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadZip(
  pages: Array<{ bytes: Uint8Array; filename: string }>,
  zipName = 'split-pages.zip',
): Promise<void> {
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  for (const { bytes, filename } of pages) {
    zip.file(filename, bytes);
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = zipName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** Return only the selected page entries, sorted by index. */
export function filterSelectedPages(
  pages: Uint8Array[],
  selected: Set<number>,
): Array<{ bytes: Uint8Array; index: number }> {
  return [...selected]
    .sort((a, b) => a - b)
    .filter((i) => i >= 0 && i < pages.length)
    .map((i) => ({ bytes: pages[i], index: i }));
}

export function getBaseName(filename: string): string {
  return filename.replace(/\.pdf$/i, '');
}
