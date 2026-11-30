import { chromium } from 'playwright';
import assert from 'node:assert/strict';

// Delayed work is released explicitly: no sleeps or production test hooks.
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge', headless: true });
const base = process.env.TEST_URL || 'http://127.0.0.1:4318';
const csv = 'order_id,amount\nREAL-001,10.00';
const file = name => ({ name, mimeType: 'text/csv', buffer: Buffer.from(csv) });
const errors = [];
async function open() {
  const page = await browser.newPage();
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    const files = new Map(), demos = [];
    const originalRead = File.prototype.arrayBuffer;
    File.prototype.arrayBuffer = async function () {
      const bytes = await originalRead.call(this);
      if (!this.name.startsWith('slow-')) return bytes;
      return new Promise((resolve, reject) => files.set(this.name, { resolve: () => resolve(bytes), reject }));
    };
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (input, ...args) => String(input).startsWith('./examples/')
      ? new Promise((resolve, reject) => demos.push({ resolve, reject }))
      : originalFetch(input, ...args);
    globalThis.probe = {
      files,
      demos,
      finishFile(name, fail = false) {
        const pending = files.get(name); files.delete(name);
        if (fail) pending.reject(new Error('obsolete file failure')); else pending.resolve();
      },
      finishDemo(fail = false) {
        for (const pending of demos.splice(0)) {
          if (fail) pending.reject(new Error('controlled demo failure'));
          else pending.resolve(new Response('order_id,amount\nDEMO-001,20.00'));
        }
      }
    };
  });
  await page.goto(base);
  return page;
}
const flush = page => page.evaluate(() => new Promise(requestAnimationFrame));
try {
  for (const fail of [false, true]) {
    const page = await open();
    await page.locator('#business-file').setInputFiles(file('slow-old.csv'));
    await page.waitForFunction(() => probe.files.has('slow-old.csv'));
    await page.locator('#business-file').setInputFiles(file('new.csv'));
    await page.locator('#business-info').filter({ hasText: 'new.csv' }).waitFor();
    const message = await page.locator('#message').textContent();
    await page.evaluate(fail => probe.finishFile('slow-old.csv', fail), fail); await flush(page);
    assert.match(await page.locator('#business-info').innerText(), /new.csv/);
    assert.equal(await page.locator('#message').textContent(), message);
    await page.close();
  }
  {
    const page = await open();
    await page.locator('#business-file').setInputFiles(file('slow-encoding.csv'));
    await page.waitForFunction(() => probe.files.has('slow-encoding.csv'));
    await page.locator('#encoding').selectOption('gb18030');
    const message = await page.locator('#message').textContent();
    await page.evaluate(() => probe.finishFile('slow-encoding.csv')); await flush(page);
    assert.equal(await page.locator('#business-info').textContent(), '尚未导入');
    assert.equal(await page.locator('#run').isDisabled(), true);
    assert.equal(await page.locator('#message').textContent(), message);
    await page.close();
  }
  {
    const page = await open();
    await page.locator('#business-file').setInputFiles(file('slow-before-demo.csv'));
    await page.waitForFunction(() => probe.files.has('slow-before-demo.csv'));
    await page.locator('#demo').click(); await page.waitForFunction(() => probe.demos.length === 2);
    await page.evaluate(() => probe.finishDemo());
    await page.getByRole('status').filter({ hasText: '核对完成' }).waitFor();
    await page.evaluate(() => probe.finishFile('slow-before-demo.csv')); await flush(page);
    assert.match(await page.locator('#business-info').textContent(), /虚构演示账单/);
    assert.match(await page.locator('#message').textContent(), /核对完成/);
    await page.close();
  }
  for (const fail of [false, true]) {
    const page = await open();
    await page.locator('#demo').click(); await page.waitForFunction(() => probe.demos.length === 2);
    await page.locator('#business-file').setInputFiles(file('real-business.csv'));
    await page.locator('#payment-file').setInputFiles(file('real-payment.csv'));
    await page.locator('#run').click(); await page.getByRole('status').filter({ hasText: '核对完成' }).waitFor();
    const message = await page.locator('#message').textContent();
    await page.evaluate(fail => probe.finishDemo(fail), fail);
    await page.waitForFunction(() => !document.getElementById('demo').disabled);
    assert.match(await page.locator('#business-info').textContent(), /real-business.csv/);
    assert.match(await page.locator('#payment-info').textContent(), /real-payment.csv/);
    assert.equal(await page.locator('#export').isDisabled(), false);
    assert.equal(await page.locator('#message').textContent(), message, 'obsolete demo completion must not overwrite the current result or message');
    await page.close();
  }
  {
    const page = await open();
    await page.locator('#demo').click(); await page.waitForFunction(() => probe.demos.length === 2);
    await page.evaluate(() => probe.finishDemo(true));
    await page.getByRole('status').filter({ hasText: 'controlled demo failure' }).waitFor();
    assert.equal(await page.locator('#run').isDisabled(), true);
    assert.equal(await page.locator('#demo').isDisabled(), false);
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log('State checks passed: obsolete file success/failure, encoding reset, file-to-demo replacement, obsolete demo success/failure after real reconciliation, and active demo error recovery.');
} finally { await browser.close(); }
