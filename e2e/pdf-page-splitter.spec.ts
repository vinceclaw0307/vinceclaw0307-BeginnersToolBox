import { test, expect } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';
import { writeFileSync, mkdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const FIXTURE_DIR = join(__dirname, 'fixtures');
const FIXTURE_PATH = join(FIXTURE_DIR, 'test-double-page.pdf');

test.beforeAll(async () => {
  mkdirSync(FIXTURE_DIR, { recursive: true });
  const doc = await PDFDocument.create();
  // Draw a minimal rectangle on each page so the pages have a Contents stream.
  // pdf-lib requires a Contents entry to embed pages into another document.
  for (let i = 0; i < 2; i++) {
    const p = doc.addPage([595, 842]);
    p.drawRectangle({ x: 10, y: 10, width: 100, height: 50 });
  }
  const bytes = await doc.save();
  writeFileSync(FIXTURE_PATH, bytes);
});

test('pdf-page-splitter tool page loads', async ({ page }) => {
  await page.goto('/#/tools/pdf-page-splitter');
  await expect(page.getByRole('button', { name: 'Split Pages' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Split Pages' })).toBeDisabled();
  await expect(page.getByText('Click or drag a PDF file here')).toBeVisible();
});

test('split button becomes enabled after file selection', async ({ page }) => {
  await page.goto('/#/tools/pdf-page-splitter');
  await page.locator('input[type="file"]').setInputFiles(FIXTURE_PATH);
  await expect(page.getByRole('button', { name: 'Split Pages' })).toBeEnabled();
  await expect(page.getByText('test-double-page.pdf')).toBeVisible();
});

test('full split flow: upload → split → success message shown', async ({ page }) => {
  await page.goto('/#/tools/pdf-page-splitter');
  await page.locator('input[type="file"]').setInputFiles(FIXTURE_PATH);
  await page.getByRole('button', { name: 'Split Pages' }).click();

  // Wait for processing to complete — success message confirms download was triggered
  await expect(page.getByRole('status')).toContainText('Done!', { timeout: 15_000 });
  await expect(page.getByRole('status')).toContainText('2 pages → 4 pages');
});

test('drop zone accepts dragged PDF file', async ({ page }) => {
  await page.goto('/#/tools/pdf-page-splitter');

  const fileBuffer = readFileSync(FIXTURE_PATH);
  const dataTransfer = await page.evaluateHandle(
    ({ buffer, name }: { buffer: number[]; name: string }) => {
      const bytes = new Uint8Array(buffer);
      const file = new File([bytes], name, { type: 'application/pdf' });
      const dt = new DataTransfer();
      dt.items.add(file);
      return dt;
    },
    { buffer: Array.from(fileBuffer), name: 'test-double-page.pdf' }
  );

  await page.locator('.pdf-upload-area').dispatchEvent('drop', { dataTransfer });

  await expect(page.getByRole('button', { name: 'Split Pages' })).toBeEnabled();
  await expect(page.getByText('test-double-page.pdf')).toBeVisible();
});

test('shows error for oversized file', async ({ page }) => {
  await page.goto('/#/tools/pdf-page-splitter');

  // Wait for the file input to be present in the DOM
  await page.waitForSelector('input[type="file"]', { state: 'attached' });

  // Inject a File object with inflated size to trigger the >100 MB validation
  await page.evaluate(() => {
    const input = document.querySelector('.pdf-upload-input') as HTMLInputElement;
    if (!input) throw new Error('file input not found');
    const bigBytes = new Uint8Array(10);
    const blob = new Blob([bigBytes], { type: 'application/pdf' });
    const oversizedFile = new File([blob], 'huge.pdf', { type: 'application/pdf' });
    Object.defineProperty(oversizedFile, 'size', { value: 101 * 1024 * 1024 });
    const dt = new DataTransfer();
    dt.items.add(oversizedFile);
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  await expect(page.getByRole('button', { name: 'Split Pages' })).toBeEnabled();
  await page.getByRole('button', { name: 'Split Pages' }).click();
  await expect(page.getByRole('alert')).toContainText('too large');
});
