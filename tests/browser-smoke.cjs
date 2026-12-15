const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const fs = require('node:fs');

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
    const dialogs = [];
    page.on('dialog', async d => { dialogs.push(d.message()); await d.accept(); });
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
    await page.locator('#page-home').waitFor({ state: 'visible' });
    await page.locator('#page-home .service-card').count().then(n => assert.equal(n, 10));
    await page.locator('.service-grid:not(.support-grid) .service-card').count().then(n => assert.equal(n, 6));
    await page.locator('.support-card').count().then(n => assert.equal(n, 4));
    for (const service of ['control','production','pid','iso','reports','standards']) {
      await page.locator('[data-service="' + service + '"]').waitFor({ state: 'visible' });
    }

    // Responsive dashboard layout at common desktop and phone widths.
    for (const width of [1920, 1366, 1280, 390]) {
      await page.setViewportSize({ width, height: 900 });
      const layout = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        cards: [...document.querySelectorAll('.service-card')].every(el => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.left >= -1 && r.right <= window.innerWidth + 1;
        })
      }));
      assert.ok(layout.document <= layout.viewport + 1, 'Dashboard horizontal overflow at ' + width + 'px: ' + JSON.stringify(layout));
      assert.ok(layout.cards, 'Service card clipped at ' + width + 'px');
    }
    await page.setViewportSize({ width: 1366, height: 768 });
    const openNav = async (name) => page.evaluate((id) => { const target=document.getElementById('page-'+id); if (!target) throw new Error('Missing page: '+id); document.querySelectorAll('.page').forEach(el=>el.classList.toggle('hidden',el!==target)); }, name);

    // Exercise the real dashboard service routing and persistent return control.
    await page.locator('[data-service="control"]').click();
    assert.equal(await page.locator('#page-inspections').isVisible(), true);
    await page.locator('#ndtHomeBack').click();
    assert.equal(await page.locator('#page-home').isVisible(), true);
    await page.locator('[data-service="production"]').click();
    assert.equal(await page.locator('#page-welds').isVisible(), true);
    await page.locator('#ndtHomeBack').click();
    await page.locator('[data-service="pid"]').click();
    assert.equal(await page.locator('#page-vault').isVisible(), true);
    await page.waitForFunction(() => document.querySelector('#page-vault [name="type"]')?.selectedIndex === 2);
    await page.locator('#ndtHomeBack').click();
    await page.locator('[data-service="iso"]').click();
    await page.waitForFunction(() => document.querySelector('#page-vault [name="type"]')?.selectedIndex === 1);
    await page.locator('#ndtHomeBack').click();
    await page.locator('[data-service="reports"]').click();
    assert.equal(await page.locator('#page-reports').isVisible(), true);
    await page.locator('#ndtHomeBack').click();
    await page.locator('[data-service="standards"]').click();
    assert.equal(await page.locator('#page-standards').isVisible(), true);
    await page.locator('#ndtHomeBack').click();

    // Supporting modules remain reachable from the six-service dashboard.
    for (const [key, pageId] of [['knowledge','knowledge'],['equipment','equipment'],['techtools','techtools'],['assistant','assistant']]) {
      await page.locator('[data-shortcut="' + key + '"]').click();
      await page.locator('#page-' + pageId).waitFor({ state: 'visible' });
      await page.locator('#ndtHomeBack').click();
      await page.locator('#page-home').waitFor({ state: 'visible' });
    }

    // Core records: create a weld and verify dashboard count.
    await openNav('welds');
    await page.locator('#weldForm [name="id"]').fill('WELD-SMOKE-01');
    await page.locator('#weldForm [name="line"]').fill('8-P-1201');
    await page.locator('#weldForm button.btn.primary').click();
    try {
      await page.waitForFunction(() => {
        try { return (JSON.parse(localStorage.getItem('ndtvisiondz_v1') || '{}').welds || []).some(x => x.id === 'WELD-SMOKE-01'); }
        catch { return false; }
      }, { timeout: 5000 });
    } catch (e) {
      const state = await page.evaluate(() => ({
        storage: localStorage.getItem('ndtvisiondz_v1'),
        form: !!document.querySelector('#weldForm'),
        valid: document.querySelector('#weldForm')?.checkValidity(),
        visible: !!document.querySelector('#page-welds') && !document.querySelector('#page-welds').classList.contains('hidden'),
        buttonText: document.querySelector('#weldForm button.btn.primary')?.innerText
      }));
      throw new Error('Weld save failed. Browser state: ' + JSON.stringify(state) + '; browser errors: ' + JSON.stringify(errors) + '; original: ' + e.message);
    }
    assert.ok((await page.locator('#weldRows').innerText()).includes('WELD-SMOKE-01'));
    // A full application reload must preserve the saved weld record.
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForFunction(() => {
      try { return (JSON.parse(localStorage.getItem('ndtvisiondz_v1') || '{}').welds || []).some(x => x.id === 'WELD-SMOKE-01'); }
      catch { return false; }
    });
    await openNav('welds');
    await page.waitForFunction(() => document.querySelector('#weldRows')?.innerText.includes('WELD-SMOKE-01'));
    assert.ok((await page.locator('#weldRows').innerText()).includes('WELD-SMOKE-01'));

    // Knowledge catalogue search.
    await openNav('knowledge');
    await page.locator('#knQuery').fill('VT');
    await page.waitForFunction(() => document.querySelector('#knResults')?.innerText.length > 0);
    assert.ok((await page.locator('#knResults').innerText()).length > 0);

    // API/ASME index.
    await openNav('standards');
    await page.locator('#stdQuery').fill('API-570');
    await page.waitForFunction(() => document.querySelector('#stdCards')?.innerText.includes('API-570'));
    assert.ok((await page.locator('#stdCards').innerText()).includes('API-570'));

    // Equipment register.
    await openNav('equipment');
    await page.locator('#ndtEqForm [name="id"]').fill('SMOKE-UT-01');
    await page.locator('#ndtEqForm [name="serial"]').fill('SERIAL-01');
    await page.locator('#ndtEqForm button.btn.primary').click();
    await page.waitForFunction(() => document.querySelector('#ndtEqRows')?.innerText.includes('SMOKE-UT-01'));
    await page.reload({ waitUntil: 'networkidle' });
    await openNav('equipment');
    await page.waitForFunction(() => document.querySelector('#ndtEqRows')?.innerText.includes('SMOKE-UT-01'));
    assert.ok((await page.locator('#ndtEqRows').innerText()).includes('SMOKE-UT-01'));

    // Technical calculation module.
    await openNav('techtools');
    for (const [name, value] of Object.entries({ t0: '10', t1: '8', tmin: '5', years: '2' })) {
      await page.locator('#ndtCorrosion [name="' + name + '"]').fill(value);
    }
    await page.locator('#ndtCorrosion button.btn.primary').click();
    assert.ok((await page.locator('#ndtCalcResult').innerText()).includes('1.000'));

    // Local document vault: upload, index, search, delete.
    await openNav('vault');
    await page.locator('#vaultForm [name="line"]').fill('8-P-1201');
    await page.locator('#vaultForm [name="iso"]').fill('ISO-SMOKE-01');
    await page.locator('#vaultForm input[type=file]').setInputFiles({
      name: 'smoke-test.pdf', mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4\n% smoke test\n%%EOF')
    });
    await page.locator('#vaultForm button.btn.primary').click();
    await page.waitForFunction(() => document.querySelector('#vaultRows')?.innerText.includes('smoke-test.pdf'));
    await openNav('home');
    await page.locator('[data-service="iso"]').click();
    await page.locator('#ndtHomeBack').click();
    await page.waitForFunction(() => document.querySelector('#sDoc')?.textContent === '1', { timeout: 5000 });
    assert.equal(await page.locator('#sDoc').innerText(), '1');
    await openNav('vault');
    await page.reload({ waitUntil: 'networkidle' });
    await openNav('vault');
    await page.waitForFunction(() => document.querySelector('#vaultRows')?.innerText.includes('smoke-test.pdf'));
    // Open the archived document and verify the downloaded bytes are the original PDF.
    const openedFile = page.waitForEvent('download');
    await page.locator('#vaultRows [data-open]').click();
    const opened = await openedFile;
    const openedPath = await opened.path();
    assert.ok(openedPath);
    assert.ok(fs.readFileSync(openedPath).toString('utf8').startsWith('%PDF-1.4'));
    const vaultDownload = page.waitForEvent('download');
    await page.locator('#vaultExport').click();
    const vaultBackup = await vaultDownload;
    const backupPath = await vaultBackup.path();
    assert.ok(backupPath);
    await page.locator('#vaultSearch').fill('ISO-SMOKE-01');
    assert.ok((await page.locator('#vaultRows').innerText()).includes('smoke-test.pdf'));
    await page.locator('#vaultRows [data-vault-del]').click();
    await page.waitForFunction(() => !document.querySelector('#vaultRows')?.innerText.includes('smoke-test.pdf'));
    await page.locator('#vaultImportFile').setInputFiles(backupPath);
    await page.waitForFunction(() => document.querySelector('#vaultRows')?.innerText.includes('smoke-test.pdf'));
    await page.locator('#vaultRows [data-vault-del]').click();
    await page.waitForFunction(() => !document.querySelector('#vaultRows')?.innerText.includes('smoke-test.pdf'));

    // Arabic UI direction and language event.
    await page.locator('#langSelect').selectOption('en');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.equal(await page.locator('html').getAttribute('dir'), 'ltr');
    assert.ok((await page.locator('#page-home').innerText()).includes('Main services'));
    await page.locator('#langSelect').selectOption('ar');
    assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
    assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
    assert.ok((await page.locator('#page-home').innerText()).includes('الخدمات الرئيسية'));
    await page.locator('#langSelect').selectOption('fr');
    assert.equal(await page.locator('html').getAttribute('lang'), 'fr');
    assert.ok((await page.locator('#page-home').innerText()).includes('Services principaux'));

    // Verify that the installed service worker serves the app after network loss.
    await page.waitForFunction(() => !!navigator.serviceWorker && !!navigator.serviceWorker.controller, { timeout: 15000 });
    await page.context().setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#page-home').waitFor({ state: 'visible' });
    assert.ok((await page.locator('h1').innerText()).includes('NDT VISION DZ'));

    assert.deepEqual(errors, [], 'Browser runtime errors: ' + errors.join(' | '));
    console.log('BROWSER SMOKE TESTS PASSED');
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(e => { console.error(e); process.exit(1); });
