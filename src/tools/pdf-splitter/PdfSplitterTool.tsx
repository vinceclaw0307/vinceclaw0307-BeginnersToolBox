import { useCallback, useEffect, useRef, useState } from 'react';
import '../tools.css';
import './PdfSplitterTool.css';
import type { PDFDocument } from '../../lib/pdfSplitter';
import {
  validatePdfFile,
  loadPdfSource,
  splitPage,
  renderThumbnail,
  downloadPdf,
  downloadZip,
  getBaseName,
} from '../../lib/pdfSplitter';

const INITIAL_EAGER = 5;

export function PdfSplitterTool() {
  const [fileName, setFileName] = useState('');
  const [pageCount, setPageCount] = useState(0);
  const [thumbnails, setThumbnails] = useState<(string | null)[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');
  const [dragging, setDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const srcDocRef = useRef<PDFDocument | null>(null);
  const splitCacheRef = useRef<Map<number, Uint8Array>>(new Map());
  const processingRef = useRef<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  /** Split and render thumbnail for one page, skipping if already in progress. */
  const processPage = useCallback(async (idx: number) => {
    if (processingRef.current.has(idx)) return;
    if (splitCacheRef.current.has(idx)) return;
    if (!srcDocRef.current) return;

    processingRef.current.add(idx);
    try {
      const bytes = await splitPage(srcDocRef.current, idx);
      splitCacheRef.current.set(idx, bytes);
      try {
        const thumb = await renderThumbnail(bytes);
        setThumbnails((prev) => {
          if (idx >= prev.length) return prev;
          const next = [...prev];
          next[idx] = thumb;
          return next;
        });
      } catch {
        // keep null placeholder on render failure
      }
    } catch {
      // keep null placeholder on split failure
    } finally {
      processingRef.current.delete(idx);
    }
  }, []);

  /** Eagerly process first INITIAL_EAGER pages once grid is ready. */
  useEffect(() => {
    if (pageCount === 0) return;
    const eager = Math.min(INITIAL_EAGER, pageCount);
    for (let i = 0; i < eager; i++) {
      processPage(i);
    }
  }, [pageCount, processPage]);

  /** Set up IntersectionObserver to lazily render off-screen pages. */
  useEffect(() => {
    if (pageCount === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxStr = (entry.target as HTMLElement).dataset.pageIndex;
            if (idxStr !== undefined) processPage(parseInt(idxStr, 10));
          }
        }
      },
      { rootMargin: '300px 0px' },
    );
    observerRef.current = observer;

    document
      .querySelectorAll<HTMLElement>('[data-page-index]')
      .forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      observerRef.current = null;
    };
  }, [pageCount, processPage]);

  async function handleFile(file: File) {
    setError('');
    setWarning('');
    setPageCount(0);
    setThumbnails([]);
    setSelected(new Set());
    setFileName('');
    srcDocRef.current = null;
    splitCacheRef.current.clear();
    processingRef.current.clear();
    observerRef.current?.disconnect();

    const validation = validatePdfFile(file);
    if (!validation.valid) {
      setError(validation.error!);
      return;
    }
    if (validation.warning) setWarning(validation.warning);

    setFileName(file.name);
    setLoading(true);
    setProgress('Reading file…');

    try {
      const arrayBuffer = await file.arrayBuffer();
      setProgress('Loading PDF…');
      const { doc, pageCount: count } = await loadPdfSource(arrayBuffer);
      srcDocRef.current = doc;
      setPageCount(count);
      setThumbnails(new Array(count).fill(null));
      setSelected(new Set(Array.from({ length: count }, (_, i) => i)));
      setProgress('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process PDF.');
    } finally {
      setLoading(false);
    }
  }

  function togglePage(i: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  async function handleDownloadSingle(i: number) {
    const base = getBaseName(fileName || 'document');
    let bytes = splitCacheRef.current.get(i);
    if (!bytes) {
      if (!srcDocRef.current) return;
      bytes = await splitPage(srcDocRef.current, i);
      splitCacheRef.current.set(i, bytes);
    }
    downloadPdf(bytes, `${base}-page-${i + 1}.pdf`);
  }

  async function handleDownloadZip() {
    if (!srcDocRef.current) return;
    const base = getBaseName(fileName || 'document');
    const indices = [...selected]
      .sort((a, b) => a - b)
      .filter((i) => i >= 0 && i < pageCount);

    setProgress(`Preparing ${indices.length} page${indices.length !== 1 ? 's' : ''}…`);
    const entries: Array<{ bytes: Uint8Array; filename: string }> = [];
    for (const i of indices) {
      let bytes = splitCacheRef.current.get(i);
      if (!bytes) {
        bytes = await splitPage(srcDocRef.current, i);
        splitCacheRef.current.set(i, bytes);
      }
      entries.push({ bytes, filename: `${base}-page-${i + 1}.pdf` });
    }
    setProgress('');
    await downloadZip(entries, `${base}-split.zip`);
  }

  function reset() {
    setFileName('');
    setPageCount(0);
    setThumbnails([]);
    setSelected(new Set());
    setError('');
    setWarning('');
    setProgress('');
    setLoading(false);
    srcDocRef.current = null;
    splitCacheRef.current.clear();
    processingRef.current.clear();
    observerRef.current?.disconnect();
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  const hasPages = pageCount > 0;

  return (
    <div className="tool-layout">
      {/* Upload zone */}
      {!hasPages && !loading && (
        <div
          className={`pdf-drop-zone${dragging ? ' pdf-drop-zone--active' : ''}`}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
          aria-label="Upload PDF"
        >
          <span className="pdf-drop-zone__icon">📄</span>
          <p className="pdf-drop-zone__text">
            Drop a PDF here or <strong>click to browse</strong>
          </p>
          <p className="pdf-drop-zone__hint">Max 50 MB recommended · 100% in-browser</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
        </div>
      )}

      {/* Loading indicator */}
      {loading && (
        <div className="tool-message">{progress || 'Processing…'}</div>
      )}

      {/* Errors / warnings */}
      {error && <div className="tool-message tool-message--error">{error}</div>}
      {warning && !loading && <div className="tool-message">{warning}</div>}

      {/* Page grid */}
      {hasPages && (
        <>
          <div className="pdf-page-header">
            <span className="tool-label">
              {pageCount} page{pageCount !== 1 ? 's' : ''} — {selected.size} selected
            </span>
            <div className="pdf-page-header__actions">
              <button
                className="tool-btn"
                onClick={() =>
                  setSelected(new Set(Array.from({ length: pageCount }, (_, i) => i)))
                }
              >
                Select All
              </button>
              <button className="tool-btn" onClick={() => setSelected(new Set())}>
                Select None
              </button>
              <button className="tool-btn" onClick={reset}>
                Clear
              </button>
            </div>
          </div>

          {progress && <div className="tool-message">{progress}</div>}

          <div className="pdf-page-grid">
            {thumbnails.map((thumb, i) => (
              <div
                key={i}
                data-page-index={i}
                className={`pdf-page-card${selected.has(i) ? ' pdf-page-card--selected' : ''}`}
                onClick={() => togglePage(i)}
              >
                <div className="pdf-page-card__thumb">
                  {thumb ? (
                    <img src={thumb} alt={`Page ${i + 1} preview`} />
                  ) : (
                    <div className="pdf-page-card__placeholder">p.{i + 1}</div>
                  )}
                </div>
                <div className="pdf-page-card__footer">
                  <input
                    type="checkbox"
                    checked={selected.has(i)}
                    onChange={() => togglePage(i)}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Select page ${i + 1}`}
                  />
                  <span className="pdf-page-card__label">Page {i + 1}</span>
                  <button
                    className="tool-btn pdf-page-card__dl"
                    title={`Download page ${i + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownloadSingle(i);
                    }}
                  >
                    ↓
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="tool-controls">
            <button
              className="tool-btn tool-btn--primary"
              onClick={handleDownloadZip}
              disabled={selected.size === 0}
            >
              Download {selected.size} page{selected.size !== 1 ? 's' : ''} as ZIP
            </button>
          </div>
        </>
      )}
    </div>
  );
}
