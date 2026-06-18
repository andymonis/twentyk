import assert from 'node:assert/strict';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { chromium, devices } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..', '..');
const distDir = path.join(root, 'dist', 'spreadsheet');

function createServer() {
  return http.createServer(async (req, res) => {
    const requestPath = req.url === '/' ? '/index.html' : req.url;
    const filePath = path.join(distDir, requestPath.replace(/^\//, ''));

    try {
      const data = await readFile(filePath);
      const contentType = filePath.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8';
      res.writeHead(200, { 'content-type': contentType });
      res.end(data);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  });
}

async function withAppPage(useMobile, testFn) {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  const browser = await chromium.launch();
  const context = await browser.newContext(useMobile ? devices['iPhone 13'] : { viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  try {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await testFn(page);
  } finally {
    await context.close();
    await browser.close();
    await new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
  }
}

async function fillCell(page, row, col, value) {
  await page.click(`td[data-row="${row}"][data-col="${col}"]`);
  const input = page.locator('input.cell-input');
  await input.fill(value);
  await input.press('Enter');
}

async function expectCellText(page, row, col, value) {
  await page.waitForFunction(
    ({ rowIndex, colIndex, expected }) => {
      const cell = document.querySelector(`td[data-row="${rowIndex}"][data-col="${colIndex}"]`);
      return cell && cell.textContent === expected;
    },
    { rowIndex: row, colIndex: col, expected: String(value) }
  );
}

async function runDesktopSmoke() {
  await withAppPage(false, async (page) => {
    console.log('Desktop smoke: toolbar, formulas, sheet switching');

    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });

    await expectCellText(page, 0, 0, '');
    await page.locator('#toolbar').scrollIntoViewIfNeeded();
    await assertToolbarSticky(page);

    await fillCell(page, 0, 0, '5');
    await fillCell(page, 0, 1, '=A1+3');
    await expectCellText(page, 0, 1, '8');

    await page.click('td[data-row="0"][data-col="1"]');
    await assert.equal(await page.locator('#formula-bar').inputValue(), '=A1+3');

    await page.click('td[data-row="0"][data-col="0"]');
    await page.locator('#formula-bar').fill('7');
    await page.locator('#formula-bar').press('Enter');
    await expectCellText(page, 0, 0, '7');
    await expectCellText(page, 0, 1, '10');

    page.once('dialog', (dialog) => dialog.accept('Budget'));
    await page.click('#sheet-manager-btn');
    await page.click('#sheet-create-btn');
    await page.waitForFunction(() => document.querySelector('#sheet-name')?.textContent === 'Budget');
    await expectCellText(page, 0, 0, '');

    await fillCell(page, 0, 0, '99');
    await expectCellText(page, 0, 0, '99');

    await page.click('#sheet-manager-btn');
    await page.getByRole('button', { name: 'Sheet1' }).click();
    await page.waitForFunction(() => document.querySelector('#sheet-name')?.textContent === 'Sheet1');
    await expectCellText(page, 0, 0, '7');
    await expectCellText(page, 0, 1, '10');

    await page.click('#sheet-manager-btn');
    page.once('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'Budget' }).click();
    await page.click('#sheet-manager-btn');
    await page.click('#sheet-delete-btn');
    await page.waitForFunction(() => document.querySelector('#sheet-name')?.textContent !== 'Budget');
  });
}

async function runMobileSmoke() {
  await withAppPage(true, async (page) => {
    console.log('Mobile smoke: toolbar visibility, formula bar, sheet menu');

    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });

    await assertToolbarSticky(page);
    await fillCell(page, 1, 0, '12');
    await page.click('td[data-row="1"][data-col="0"]');
    await assert.equal(await page.locator('#formula-bar').inputValue(), '12');

    await page.locator('#formula-bar').fill('15');
    await page.locator('#formula-bar').press('Enter');
    await expectCellText(page, 1, 0, '15');

    await page.click('#sheet-manager-btn');
    await assert.equal(await page.locator('#sheet-menu').getAttribute('aria-hidden'), 'false');
    await page.click('body', { position: { x: 5, y: 5 } });
    await assert.equal(await page.locator('#sheet-menu').getAttribute('aria-hidden'), 'true');
  });
}

async function assertToolbarSticky(page) {
  const before = await page.locator('#toolbar').boundingBox();
  await page.locator('#grid-container').evaluate((element) => {
    element.scrollTop = 600;
  });
  const after = await page.locator('#toolbar').boundingBox();
  assert(before && after, 'Toolbar should be measurable');
  assert(Math.abs(before.y - after.y) < 1, `Expected sticky toolbar, got ${before.y} -> ${after.y}`);
}

await runDesktopSmoke();
await runMobileSmoke();
console.log('Spreadsheet smoke tests passed for desktop and mobile.');