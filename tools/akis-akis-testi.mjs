/**
 * AKİS uçtan uca akış testi (v2.520).
 *
 * NEDEN: Durum modeli (`caseState` → `caseGate` / `nextStep`) vardı ama
 * "sıradaki adım" hiçbir ekranda çizilmiyordu; süreç haritasındaki "ŞİMDİ"
 * kartı ayrı bir kaynaktan besleniyordu. Bu test TEMİZ profilde gerçek
 * Chromium'da kullanıcı yolunu yürür:
 *
 *   S0 (dosya yok) → künye → delil → inceleme → rapor → teslim
 *
 * Her adımda ölçülenler:
 *   - tek birincil eylem (boş durumlarda),
 *   - "sıradaki adım" kartı ve etiketi,
 *   - kartın yalnız ilgili ekrana BAĞLANTI vermesi (form açmaması),
 *   - tıklama yolu bütçesi (dosya ≤3, delil ≤2, inceleme ≤3).
 *
 * Kullanım:
 *   node tools/akis-akis-testi.mjs            # ölç ve raporla
 *   node tools/akis-akis-testi.mjs --ekran    # adım ekran görüntüleri
 *   node tools/akis-akis-testi.mjs --yardim
 *
 * Ortam: CHROMIUM_PATH ile tarayıcı yolu verilebilir.
 * Çıkış: 0 = tüm adımlar geçti; 1 = en az bir adım kaldı.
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
  console.log(`Kullanım: node tools/akis-akis-testi.mjs [seçenekler]

  --ekran    Adım ekran görüntülerini .agent_tmp/akis-akis altına yaz
  --yardim   Bu metin`);
  process.exit(0);
}
const withShots = args.includes('--ekran');
const AUDIO = path.join(ROOT, 'sample_data/audio/ses_01_kira_gorusmesi.wav');

const checks = [];
function check(name, ok, detail = '') {
  checks.push({ name, ok: !!ok, detail });
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${name}${ok || !detail ? '' : ` — ${detail}`}`);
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
  if (!fs.existsSync(AUDIO)) throw new Error(`Örnek ses bulunamadı: ${AUDIO}`);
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
    await send('DOM.enable');
    const ev = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + (r.exceptionDetails.exception?.description || ''));
      return r.result.value;
    };
    const waitFor = async (expr, timeout = 15000, label = '') => {
      const t0 = Date.now();
      while (Date.now() - t0 < timeout) {
        if (await ev(expr)) return true;
        await sleep(120);
      }
      throw new Error(`zaman aşımı: ${label || expr}`);
    };
    const txt = async (sel) => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});return e?(e.innerText||'').replace(/\\s+/g,' ').trim():''})()`);
    const isVisible = async (sel) => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0;})()`);
    const click = async (sel) => {
      const ok = await ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return false;e.click();return true;})()`);
      if (!ok) throw new Error(`tıklanacak öğe yok: ${sel}`);
      await sleep(300);
    };
    const fill = async (sel, value) => {
      const ok = await ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return false;e.focus();e.value=${JSON.stringify(value)};e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return true;})()`);
      if (!ok) throw new Error(`doldurulacak alan yok: ${sel}`);
      await sleep(80);
    };
    const countPrimary = (sel) => ev(`(()=>{const root=document.querySelector(${JSON.stringify(sel)});if(!root)return 0;return [...root.querySelectorAll('.button-primary')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;}).length;})()`);
    const activeView = () => ev("document.body.dataset.view || ''");
    const shot = async (name) => {
      if (!withShots) return;
      const r = await send('Page.captureScreenshot', { format: 'png' });
      const dir = path.join(ROOT, '.agent_tmp/akis-akis');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, `${name}.png`), Buffer.from(r.data, 'base64'));
    };

    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
    await waitFor("document.readyState==='complete' && !!document.querySelector('#railNav .nav-item')", 20000, 'sayfa yüklensin');
    await sleep(1600);
    if (await ev("!!document.querySelector('dialog[open]')")) {
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await sleep(300);
    }

    // ---- S0: dosya yok -----------------------------------------------------
    check('S0 dosya seçici pasif', await ev("!!document.querySelector('#caseSelect')?.disabled"));
    check('S0 seçici "Dosya seçilmedi"', (await txt('#caseSelect')).includes('Dosya seçilmedi'));
    check('S0 karşılama görünür', await isVisible('#landingPanel'));
    check('S0 tek birincil eylem', (await countPrimary('#view-overview')) === 1, `ölçülen: ${await countPrimary('#view-overview')}`);
    check('S0 sıradaki adım kartı çizilmez (karşılama yeterli)', !(await isVisible('#nextStep-overview')));
    await shot('00-s0');

    // ---- 1. Dosya oluşturma ------------------------------------------------
    let clicksToCreate = 1; // "Yeni dosya oluştur"
    await click('#landingPanel [data-landing-action="new"]');
    await waitFor("document.body.dataset.view==='case'", 5000, 'Dosya görünümü açılsın');
    check('yeni dosya başlığı', (await txt('#casePageTitle')) === 'Yeni dosya');
    check('tek künye formu', (await ev("document.querySelectorAll('#casePageBody #caseForm').length")) === 1);
    check('"Kaydet ve devam et" görünür', await isVisible('#caseSaveNextBtn'));
    check('kaydet düğmesi birincil', await ev("document.querySelector('#caseSaveNextBtn').classList.contains('button-primary')"));
    await shot('01-yeni-dosya');

    // Kart yalnız ilgili ekrana BAĞLANTI verir (form açmaz).
    await click('[data-view="overview"]');
    await waitFor("document.body.dataset.view==='overview'", 5000, 'Özet');
    check('taslak Özet: tek birincil eylem', (await countPrimary('#draftPanel')) === 1);
    check('taslak Özet: kart "Künyeyi tamamla"', (await txt('#nextStep-overview b')).includes('Künyeyi tamamla'));
    check('taslak Özet: kart Dosya’ya bağlantı verir', await ev("!!document.querySelector('#nextStep-overview [data-next-view=\"case\"]')"));
    check('taslak Özet: kart form açmaz', (await ev("document.querySelectorAll('#nextStep-overview form').length")) === 0);
    await shot('02-taslak-ozet');
    await click('#nextStep-overview [data-next-view="case"]');
    await waitFor("document.body.dataset.view==='case'", 5000, 'kart Dosya’ya götürsün');

    await fill('#court', 'Antalya 4. Asliye Hukuk Mahkemesi');
    await fill('#fileNo', '2026/123 E.');
    await fill('#expertName', 'Uzman Bilirkişi');
    await fill('#subject', 'Ses kaydı incelemesi');
    clicksToCreate += 1; // "Kaydet ve devam et"
    await click('#caseSaveNextBtn');
    await waitFor("document.body.dataset.view==='evidence'", 6000, 'kaydettikten sonra Deliller');
    check('dosya oluşturma ≤ 3 tıklama', clicksToCreate <= 3, `ölçülen: ${clicksToCreate}`);
    check('Deliller kapısı açık', !(await isVisible('#evidenceGate')));
    check('Deliller: kart "Delil ekle"', (await txt('#nextStep-evidence b')).includes('Delil ekle'));
    check('Deliller: kart bu ekranı işaretler', await ev("!!document.querySelector('#nextStep-evidence .ns-here')"));
    await shot('03-deliller');

    // ---- 2. Delil ekleme ---------------------------------------------------
    let clicksToEvidence = 1; // "Dosya seç" (dosya seçimi ile birlikte 2)
    const doc = await send('DOM.getDocument', { depth: 0 });
    const q = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: '#audioInput' });
    if (!q.nodeId) throw new Error('#audioInput bulunamadı');
    await send('DOM.setFileInputFiles', { nodeId: q.nodeId, files: [AUDIO] });
    clicksToEvidence += 1;
    await waitFor("!!document.querySelector('#intakeDialog[open]')", 10000, 'teslim bilgisi penceresi');
    await click('#intakeSkip');
    await waitFor("document.body.dataset.view==='review'", 40000, 'kayıt eklenince İnceleme');
    check('delil ekleme ≤ 2 tıklama', clicksToEvidence <= 2, `ölçülen: ${clicksToEvidence}`);
    await waitFor("document.querySelectorAll('#audioList .material-chip').length>=1", 15000, 'kayıt satırı');
    check('kayıt listeye girdi', (await ev("document.querySelectorAll('#audioList .material-chip').length")) >= 1);
    check('İnceleme kapısı açık', !(await isVisible('#reviewGate')));
    await waitFor("/Kaydı çözümle/.test(document.querySelector('#nextStep-audio b')?.textContent||'')", 10000, 'kart delil/inceleme adımı');
    check('İnceleme: kart "Kaydı çözümle ve incele"', (await txt('#nextStep-audio b')).includes('Kaydı çözümle ve incele'));
    await shot('04-inceleme');

    // ---- 3. İnceleme -------------------------------------------------------
    let clicksToReview = 0;
    await waitFor("!!document.querySelector('#audioDetail [data-manual]')", 15000, '＋ Bölüm düğmesi');
    await click('#audioDetail [data-manual]');
    clicksToReview += 1;
    await waitFor("!!document.querySelector('#audioDetail select[data-key=\"review\"]')", 10000, 'kontrol seçicisi');
    const approved = await ev(`(()=>{const e=document.querySelector('#audioDetail select[data-key="review"]');if(!e)return false;e.value='approved';e.dispatchEvent(new Event('change',{bubbles:true}));return true;})()`);
    check('bölüm onaylandı', approved);
    clicksToReview += 1;
    await waitFor("/(Rapor|Teslim)/.test(document.querySelector('#nextStep-audio b')?.textContent||'')", 10000, 'kart rapor adımına geçsin');
    check('incelemeye başlama ≤ 3 tıklama', clicksToReview <= 3, `ölçülen: ${clicksToReview}`);
    check('İnceleme: kart Rapor’a bağlantı verir', await ev("!!document.querySelector('#nextStep-audio [data-next-view=\"report\"]')"));
    await shot('05-inceleme-onay');

    // ---- 4. Rapor ----------------------------------------------------------
    await click('#nextStep-audio [data-next-view="report"]');
    await waitFor("document.body.dataset.view==='report'", 6000, 'Rapor görünümü');
    check('Rapor kapısı açık (gerekçe paneli yok)', (await ev("document.querySelectorAll('#reportPreview .view-gate-panel').length")) === 0);
    check('Rapor önizlemesi dolu', (await txt('#reportPreview')).length > 200);
    check('Rapor: sıradaki adım kartı var', (await txt('#nextStep-report b')).length > 0);
    check('Rapor: kart bu ekranı işaretler', await ev("!!document.querySelector('#nextStep-report .ns-here')"));
    await shot('06-rapor');

    // Dar ekranda kart taşmaz (kırpma yasak; sığmayan öğe sarar).
    await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 1, mobile: false });
    await sleep(350);
    const narrow = await ev("(()=>{const e=document.querySelector('#nextStep-report');return {kart:e.scrollWidth, kap:e.clientWidth, belge:document.documentElement.scrollWidth, ekran:innerWidth};})()");
    check('360 px: kart taşmaz', narrow.kart <= narrow.kap + 1 && narrow.belge <= narrow.ekran + 1, JSON.stringify(narrow));
    await shot('06b-rapor-360');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(250);

    // ---- 5. Teslim hazırlığı ----------------------------------------------
    const due = await txt('#reportDueChip');
    check('Teslim çipi görünür', due.length > 0);
    const udfDisabled = await ev("!!document.querySelector('#downloadUdfBtn')?.disabled");
    const udfTitle = await txt('#downloadUdfBtn') || await ev("document.querySelector('#downloadUdfBtn')?.title || ''");
    check('Çıktı kapalıysa nedeni yazılı', !udfDisabled || String(udfTitle).length > 0, `kapalı: ${udfDisabled}`);
    check('Teslim: kart nedeni yazılı', (await txt('#nextStep-report p')).length > 0);
    await shot('07-teslim');

    // ---- Süreç haritası: "ŞİMDİ" kartı AYNI kaynaktan ----------------------
    const cardLabel = await txt('#nextStep-report b');
    await click('[data-view="process"]');
    await waitFor("document.body.dataset.view==='process'", 6000, 'Süreç görünümü');
    const heroTitle = await txt('#processHero .pm-hero-title');
    check('süreç "ŞİMDİ" kartı nextStep ile aynı', heroTitle === cardLabel, `kart: ${cardLabel} · harita: ${heroTitle}`);
    check('süreç kartı yalnız bağlantı verir', (await ev("document.querySelectorAll('#processHero [data-flow-target]').length")) === 0);
    check('süreç kartı hedef görünüm taşır', await ev("!!document.querySelector('#processHero [data-next-view]')"));
    await shot('08-surec');
  } finally {
    cleanup();
  }

  const failed = checks.filter((c) => !c.ok);
  console.log(`\n== Sonuç: ${checks.length - failed.length} geçti, ${failed.length} kaldı ==`);
  if (failed.length) {
    for (const f of failed) console.log(`KALDI  ${f.name}${f.detail ? ` — ${f.detail}` : ''}`);
    process.exitCode = 1;
  }
}

run().catch((e) => {
  console.error('AKIŞ TESTİ ÇALIŞMADI:', e.message);
  process.exitCode = 1;
});
