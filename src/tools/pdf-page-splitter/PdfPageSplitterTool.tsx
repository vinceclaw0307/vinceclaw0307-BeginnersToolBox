import { useRef, useState } from 'react';
import '../tools.css';
import './PdfPageSplitterTool.css';
import { PdfProcessor } from '../../lib/pdfProcessor';

type Status = 'idle' | 'processing' | 'done' | 'error';

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function PdfPageSplitterTool() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ originalPages: number; splitPages: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function selectFile(f: File | null) {
    setFile(f);
    setStatus('idle');
    setError('');
    setResult(null);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    selectFile(e.target.files?.[0] ?? null);
  }

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(true);
  }

  function handleDragLeave() {
    setDragging(false);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0] ?? null;
    selectFile(f);
  }

  async function handleSplit() {
    if (!file) return;
    setStatus('processing');
    setError('');
    setResult(null);

    try {
      const processor = new PdfProcessor();
      const splitResult = await processor.splitPdf(file);

      const blob = new Blob([splitResult.splitPdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name.replace(/\.pdf$/i, '-split.pdf');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setResult({ originalPages: splitResult.originalPages, splitPages: splitResult.splitPages });
      setStatus('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      setStatus('error');
    }
  }

  return (
    <div className="tool-layout">
      <div className="tool-panel">
        <label className="tool-label">PDF File</label>
        <div
          className={`pdf-upload-area${dragging ? ' pdf-upload-area--dragging' : ''}`}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
          aria-label="Upload PDF file"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="pdf-upload-input"
            aria-label="Upload PDF"
          />
          {file ? (
            <span className="pdf-upload-filename">
              {file.name} <span className="pdf-upload-filesize">({formatFileSize(file.size)})</span>
            </span>
          ) : (
            <span className="pdf-upload-placeholder">Click or drag a PDF file here</span>
          )}
        </div>
      </div>

      <div className="tool-controls">
        <button
          className="tool-btn tool-btn--primary"
          onClick={handleSplit}
          disabled={!file || status === 'processing'}
          data-testid="split-btn"
        >
          {status === 'processing' ? 'Splitting…' : 'Split Pages'}
        </button>
      </div>

      {status === 'error' && (
        <p className="tool-message tool-message--error" role="alert">
          {error}
        </p>
      )}

      {status === 'done' && result && (
        <p className="tool-message tool-message--success" role="status">
          Done! {result.originalPages} page{result.originalPages !== 1 ? 's' : ''} →{' '}
          {result.splitPages} pages. Download started.
        </p>
      )}
    </div>
  );
}
