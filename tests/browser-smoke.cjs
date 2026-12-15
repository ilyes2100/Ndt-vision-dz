const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');

(async () => {
  const server = spawn('python3', ['-m', 'http.server', '4173', '--bind', '127.0.0.1'], { stdio: 'ignore' });
  let browser;
  try {
    await new Promise((resolve, reject) => {
      const started = Date.now();
      const poll = async () => {
        try { await fetch('http://127.0.0.1:4173'); resolve(); }
        catch (e) { if (Date.now() - started > 10000) reject(e); else setTimeout(poll, 200); }
      };
      poll();
    });
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
    await page.locator('#page-home').waitFor({ state: 'visible' });

    // Core records: create a weld and verify dashboard count.
    await page.locator('#weldForm input').first().fill('WELD-SMOKE-01');
    const weldInputs = page.locator('#weldForm input');
    const weldCount = await weldInputs.count();
    for (let i = 1; i < weldCount; i++) {
      const el = weldInputs.nth(i);
      if (await el.isVisible() && await el.inputValue() === '') await el.fill('SMOKE');
    }
    await page.locator('#weldForm button[type=submit], #weldForm button').last().click();
    await page.waitForTimeout(100);
    assert.equal(await page.locator('#sWeld').innerText(), '1');

    // Knowledge catalogue search.
    await page.locator('button[data-page="knowledge"]').click();
    await page.locator('#knQuery').fill('VT');
    await page.waitForFunction(() => document.querySelector('#knResults')?.innerText.length > 0);
    assert.ok((await page.locator('#knResults').innerText()).length > 0);

    // API/ASME index.
    await page.locator('button[data-page="standards"]').click();
    await page.locator('#stdQuery').fill('API 570');
    await page.waitForFunction(() => document.querySelector('#stdCards')?.innerText.includes('API-570'));
    assert.ok((await page.locator('#stdCards').innerText()).includes('API-570'));

    // Equipment register.
    await page.locator('button[data-page="equipment"]').click();
    await page.locator('#ndtEqForm [name="id"]').fill('SMOKE-UT-01');
    await page.locator('#ndtEqForm [name="serial"]').fill('SERIAL-01');
    await page.locator('#ndtEqForm button[type=submit]').click();
    await page.waitForFunction(() => document.querySelector('#ndtEqRows')?.innerText.includes('SMOKE-UT-01'));

    // Technical calculation module.
    await page.locator('button[data-page="techtools"]').click();
    for (const [name, value] of Object.entries({ t0: '10', t1: '8', tmin: '5', years: '2' })) {
      await page.locator('#ndtCorrosion [name="' + name + '"]').fill(value);
    }
    await page.locator('#ndtCorrosion button[type=submit]').click();
    assert.ok((await page.locator('#ndtCalcResult').innerText()).includes('1.000'));

    // Local document vault: upload, index, search, delete.
    await page.locator('button[data-page="vault"]').click();
    await page.locator('#vaultForm [name="line"]').fill('8-P-1201');
    await page.locator('#vaultForm [name="iso"]').fill('ISO-SMOKE-01');
    await page.locator('#vaultForm input[type=file]').setInputFiles({
      name: 'smoke-test.pdf', mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4\n% smoke test\n%%EOF')
    });
    await page.locator('#vaultForm button[type=submit]').click();
    await page.waitForFunction(() => document.querySelector('#vaultRows')?.innerText.includes('smoke-test.pdf'));
    await page.locator('#vaultSearch').fill('ISO-SMOKE-01');
    assert.ok((await page.locator('#vaultRows').innerText()).includes('smoke-test.pdf'));
    page.once('dialog', d => d.accept());
    await page.locator('#vaultRows [data-del]').click();
    await page.waitForFunction(() => !document.querySelector('#vaultRows')?.innerText.includes('smoke-test.pdf'));

    // Arabic UI direction and language event.
    await page.locator('#langBtn').click();
    await page.locator('#langBtn').click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
    assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');

    assert.deepEqual(errors, [], 'Browser runtime errors: ' + errors.join(' | '));
    console.log('BROWSER SMOKE TESTS PASSED');
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(e => { console.error(e); process.exit(1); });
