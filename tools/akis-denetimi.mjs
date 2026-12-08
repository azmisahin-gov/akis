/**
 * AKİS ilk açılış / kullanıcı akışı denetimi.
 *
 * NEDEN: Uygulama sıfır veriyle açıldığında “dosya yok” durumunu göstermiyor;
 * boş bir dosya açıp onu dolu gibi çiziyor. Bu, “Dava: 2 KB”, “Rapor tarihi”,
 * “Engelleyen 5”, “— Yeni dosya —” gibi çelişkili bilgiler üretiyor.
 *
 * Bu araç TEMİZ profilde (IndexedDB + localStorage boş) gerçek Chromium açar
 * ve “dosya yokken görünmemesi gereken” öğeleri ölçer. v2.517 sonrası
 * `--kati` ile 0 bulgu beklenir; bugünkü durum teşhis kaydıdır.
 *
 * Kullanım:
 *   node tools/akis-denetimi.mjs              # rapor (bulgu varsa da çıkış 0)
 *   node tools/akis-denetimi.mjs --kati       # bulgu varsa çıkış 1
 *   node tools/akis-denetimi.mjs --json dosya # JSON rapor
 *   node tools/akis-denetimi.mjs --ekran      # ekran görüntüleri (.agent_tmp)
 *
 * Çıkış: 0 = araç çalıştı; `--kati` ile bulgu varsa 1.
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
if (args.includes('--yardim') || args.includes('-h')) {
  console.log(`Kullanım: node tools/akis-denetimi.mjs [seçenekler]

  --kati          Bulgu varsa çıkış 1 (v2.517 sonrası beklenen: 0)
  --json DOSYA    Ölçümü JSON yaz
  --ekran         İlk açılış ve görünüm ekran görüntüleri
  --yardim        Bu metin

Ortam: CHROMIUM_PATH ile tarayıcı yolu verilebilir.`);
  process.exit(0);
}
const strict = args.includes('--kati');
const withShots = args.includes('--ekran');
const jsonArg = args.indexOf('--json');
const jsonOut = jsonArg >= 0 ? args[jsonArg + 1] : '';

const findings = [];
function add(id, sev, area, title, evidence, target) {
  findings.push({ id, sev, area, title, evidence, target });
}

function findChromium() {
  const candidates = [
    process.env.CHROMIUM_PATH,
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  ].filter(Boolean);
  return candidates.find((p) => {
    try {
      fs.accessSync(p, fs.constants.X_OK);
      return true;
    } catch {
      return false;
    }
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.udf': 'application/octet-stream',
  '.wav': 'audio/wav'
};

function serve() {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/') p = '/index.html';
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404);
      res.end('bulunamadı');
      return;
    }
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

function freePort() {
  const s = http.createServer();
  return new Promise((r) => s.listen(0, '127.0.0.1', () => {
    const p = s.address().port;
    s.close(() => r(p));
  }));
}

function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let seq = 0;
  const pending = new Map();
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(JSON.stringify(msg.error)));
      else resolve(msg.result);
    }
  });
  const ready = new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve);
    ws.addEventListener('error', reject);
  });
  return {
    ready,
    send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = ++seq;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    },
    close() {
      try { ws.close(); } catch {}
    }
  };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  const chromium = findChromium();
  if (!chromium) throw new Error('Chromium bulunamadı; CHROMIUM_PATH ayarlayın.');
  const server = await serve();
  const port = server.address().port;
  const dbg = await freePort();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'akis-akis-'));
  const chrome = spawn(chromium, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--mute-audio', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    `--remote-debugging-port=${dbg}`, `--user-data-dir=${profile}`, 'about:blank'
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  let chromeErr = '';
  chrome.stderr.on('data', (d) => { chromeErr += String(d); });
  let conn = null;
  const cleanup = () => {
    try { if (conn) conn.close(); } catch {}
    try { chrome.kill('SIGKILL'); } catch {}
    try { server.close(); } catch {}
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  };
  try {
    let browserWs = '';
    for (let i = 0; i < 100 && !browserWs; i++) {
      try {
        const r = await fetch(`http://127.0.0.1:${dbg}/json/version`);
        if (r.ok) browserWs = (await r.json()).webSocketDebuggerUrl;
      } catch {}
      if (!browserWs) await sleep(100);
    }
    if (!browserWs) throw new Error('Chromium hata ayıklama kapısı açılmadı: ' + chromeErr.slice(-400));
    const target = await (await fetch(`http://127.0.0.1:${dbg}/json/new?about:blank`, { method: 'PUT' })).json();
    conn = cdp(target.webSocketDebuggerUrl);
    await conn.ready;
    const send = conn.send.bind(conn);
    await send('Page.enable');
    await send('Runtime.enable');
    const ev = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + (r.exceptionDetails.exception?.description || ''));
      return r.result.value;
    };
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
    for (let i = 0; i < 120; i++) {
      if (await ev("document.readyState==='complete' && !!document.querySelector('#railNav .nav-item')")) break;
      await sleep(100);
    }
    await sleep(1800);
    // İlk açılış sürüm notu penceresini kapat (altındaki ekranı ölçmek için).
    if (await ev("!!document.querySelector('dialog[open]')")) {
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await sleep(300);
    }
    const shot = async (name) => {
      if (!withShots) return;
      const r = await send('Page.captureScreenshot', { format: 'png' });
      const dir = path.join(ROOT, '.agent_tmp/akis-denetimi');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, `${name}.png`), Buffer.from(r.data, 'base64'));
    };
    const txt = async (sel) => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});return e?(e.innerText||'').replace(/\\s+/g,' ').trim():''})()`);
    const clickView = async (v) => {
      await ev(`document.querySelector('[data-view="${v}"]').click()`);
      await sleep(450);
    };

    const first = {
      caseOptions: JSON.parse(await ev("JSON.stringify([...document.querySelectorAll('#caseSelect option')].map(o=>o.textContent.trim()))")),
      topbar: await txt('.topbar'),
      statusbar: await txt('#statusBar'),
      rail: await txt('#railNav'),
      overview: await txt('#view-overview'),
      pageTitle: await txt('#pageTitle')
    };
    await shot('00-ilk-acilis');

    const views = {};
    for (const v of ['case', 'evidence', 'review', 'report', 'process']) {
      await clickView(v);
      views[v] = await txt('.view.active');
      await shot('01-' + v);
    }

    await clickView('report');
    await ev("document.querySelector('#deliveryOpenBtn')?.click()");
    await sleep(300);
    const report = {
      zipDisabled: await ev("!!document.querySelector('#deliveryZipBtn')?.disabled"),
      zipTitle: await ev("document.querySelector('#deliveryZipBtn')?.title || ''"),
      preview: await txt('#reportPreview')
    };
    await ev("document.querySelector('#closeDelivery')?.click()");

    await ev("document.querySelector('#settingsBtn').click()");
    await sleep(400);
    const settingsTabs = JSON.parse(await ev("JSON.stringify([...document.querySelectorAll('#settingsTabs [data-settings-tab]')].map(b=>b.textContent.trim()))"));
    const appearanceText = await txt('#settingsDrawer');
    await ev("document.querySelector('#settingsTabs [data-settings-tab=\"model\"]').click()");
    await sleep(300);
    const modelText = await txt('#settingsDrawer');
    const settings = {
      tabs: settingsTabs,
      text: appearanceText,
      modelText,
      queueVisible: await ev("!!document.querySelector('#view-audio #startQueueBtn')"),
      textsLink: await ev("!!document.querySelector('#view-report #openTextsBtn')")
    };
    await shot('02-ayarlar');
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await sleep(250);

    await ev("document.querySelector('#fileMenuBtn').click()");
    await sleep(250);
    const fileMenu = {
      text: await txt('#fileMenu'),
      exportDisabled: await ev("!!document.querySelector('#exportProjectBtn')?.disabled"),
      mergeDisabled: await ev("!!document.querySelector('#mergeProjectBtn')?.disabled"),
      archiveDisabled: await ev("!!document.querySelector('#archiveBtn')?.disabled")
    };
    await shot('03-dosya-menusu');

    const shell = {
      notebookTitle: await ev("document.querySelector('#notebookBtn')?.getAttribute('title') || ''"),
      undoTitle: await ev("document.querySelector('#undoBtn')?.getAttribute('title') || ''"),
      undoDisabled: await ev("!!document.querySelector('#undoBtn')?.disabled"),
      topActions: await ev("document.querySelectorAll('.top-actions > *').length"),
      railItems: await ev("document.querySelectorAll('#railNav .nav-item').length")
    };

    return { first, views, report, settings, fileMenu, shell };
  } finally {
    cleanup();
  }
}

function analyze(data) {
  const options = data.first.caseOptions || [];
  const emptyShown = options.length === 1 && /Yeni dosya/i.test(options[0] || '');
  // "Dosya yok" durumu: seçici ya boş ya da "Dosya seçilmedi" der. Uygulama
  // hiç çizilmediyse (seçenek yok) bu da bir S0 hatasıdır.
  const noRealCase =
    options.length === 0 ||
    (options.length === 1 && /^(—\s*Yeni dosya\s*—|Dosya seçilmedi)$/i.test(options[0] || ''));
  if (!options.length) {
    add(
      's0-boot',
      'E',
      'Durum',
      'İlk açılışta dosya seçici çizilmedi (uygulama başlamadı)',
      'caseSelect seçeneği yok',
      'init/loadState hatasını giderin; karşılama ekranı çizilmeli'
    );
  }
  if (emptyShown) {
    add('s0-case-select', 'E', 'Durum', 'Boş dosya seçicide “— Yeni dosya —” olarak görünüyor',
      options.join(' | '), 'S0: “Dosya seçilmedi” + ayrı “Yeni dosya oluştur”');
  }
  if (noRealCase) {
    if (/Dava:\s*\d/i.test(data.first.topbar)) {
      add('s0-dava-kb', 'E', 'Etiket', 'Üst şeritte dosya yokken “Dava: … KB” yazıyor',
        (data.first.topbar.match(/Dava:[^·]+/) || [''])[0], '“Depolama: …” veya dosya yokken gizle');
    }
    for (const [id, label, text, where] of [
      ['s0-report-date', 'Rapor tarihi', data.first.overview, 'Özet'],
      ['s0-open-date', 'Dosya açılışı', data.first.overview, 'Özet'],
      ['s0-blocking', 'Engelleyen', data.first.overview, 'Özet'],
      ['s0-expert', 'Uzman', data.first.overview, 'Özet'],
      ['s0-advisory', 'Öneri', data.first.overview, 'Özet'],
      ['s0-missing', 'Eksik:', data.views.process || '', 'Süreç'],
      ['s0-block', 'Engel:', data.views.process || '', 'Süreç'],
      ['s0-missing2', 'Gerekli:', data.views.process || '', 'Süreç'],
      ['s0-block2', 'Hazırlık:', data.views.process || '', 'Süreç']
    ]) {
      if (text.includes(label))
        add(id, 'U', 'Durum', `Dosya yokken “${label}” görünüyor`, where,
          'S0’da gizle; S1+’da “gerekli bilgi” dilinde göster');
    }
    if (/Yeni inceleme dosyası\s*#/i.test(data.views.case || '')) {
      add('s0-case-id', 'U', 'Etiket', 'Boş dosyada ham kısa kimlik görünüyor',
        (data.views.case.match(/Yeni inceleme dosyası\s*#[a-z0-9]+/i) || [''])[0],
        '“Taslak dosya”; kimlik yalnız destek/teşhis');
    }
    if (/RAPOR NO|R-20\d\d-/i.test(data.report.preview || '')) {
      add('s0-report-no', 'E', 'Çıktı', 'Sıfır veriyle rapor numarası üretilmiş',
        (data.report.preview.match(/RAPOR NO:[^\n]{0,40}/i) || [''])[0],
        'Rapor no yalnız dosya/rapor verisi varken');
    }
    if (!data.report.zipDisabled) {
      add('s0-export', 'E', 'Çıktı', 'Sıfır veriyle tek ZIP indirilebiliyor',
        `ZIP disabled=${data.report.zipDisabled} · ${data.report.zipTitle}`,
        'Hazırlık engeli > 0 ise çıktı kapalı veya “Taslak” onaylı');
    }
    // NOT: Ayarlar'ın genel/dosya ayrımı (toplu çözümleme, rapor metinleri)
    // v2.518 bilgi mimarisi kapsamıdır; bu kapıda ölçülmez.
    if (!data.fileMenu.exportDisabled || !data.fileMenu.mergeDisabled) {
      add('s0-filemenu', 'E', 'Kabuk', 'Dosya menüsünde dosya yokken paket/birleştirme açık',
        data.fileMenu.text, 'S0: yalnız “Yeni dosya” + “Paketten yükle”');
    }
    if (/Çalışma notları/.test(data.shell.notebookTitle)) {
      add('s0-notebook', 'U', 'Kapsam', '“Çalışma notları” dosya kapsamlı ama genel duruyor',
        data.shell.notebookTitle, 'Dosya → Notlar (“Dosya notları”)');
    }
    if (/Geri al/.test(data.shell.undoTitle)) {
      add('s0-undo', 'U', 'Kapsam', '“Geri al” genel yığın; kapsamı belirsiz',
        data.shell.undoTitle + (data.shell.undoDisabled ? ' (şu an pasif)' : ''),
        '“İşlem geçmişi (son 20 yıkıcı işlem)”');
    }
  }
  return { noCase: noRealCase, findings };
}

function print(data) {
  console.log('== AKİS ilk açılış / akış denetimi ==\n');
  console.log('Dosya seçenekleri: ' + data.first.caseOptions.join(' | '));
  console.log('Durum çubuğu: ' + data.first.statusbar.slice(0, 180));
  console.log('Üst şerit: ' + data.first.topbar.slice(0, 220));
  console.log('Rapor çıktısı: UDF kapalı=' + data.report.udfDisabled + ' · DOCX kapalı=' + data.report.docxDisabled);
  console.log('Ayarlar sekmeleri: ' + data.settings.tabs.join(' · '));
  console.log('Dosya menüsü: ' + data.fileMenu.text);
  console.log('Kabuk: notlar="' + data.shell.notebookTitle + '" · geri al="' + data.shell.undoTitle + '"');
  const counts = { E: 0, U: 0, İ: 0 };
  for (const f of findings) counts[f.sev]++;
  console.log(`\nBulgu: E:${counts.E} · U:${counts.U} · İ:${counts.İ} · toplam ${findings.length}`);
  for (const f of findings) console.log(`[${f.sev}] ${f.id} · ${f.title} → ${f.target}`);
  if (!findings.length) console.log('S0 temiz: dosya yokken dosya kapsamlı öğe görünmüyor.');
  else console.log('\nNot: Bu bulgular v2.517 durum modeli turunun gerekçesidir.');
}

try {
  const data = await run();
  const report = analyze(data);
  print(data);
  if (jsonOut) {
    const out = path.resolve(ROOT, jsonOut);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify({ at: new Date().toISOString(), ...report, data }, null, 2));
    console.log(`\nJSON yazıldı: ${jsonOut}`);
  }
  if (strict && findings.length) process.exitCode = 1;
} catch (e) {
  console.error('Denetim başarısız:', e.message);
  process.exitCode = 1;
}
