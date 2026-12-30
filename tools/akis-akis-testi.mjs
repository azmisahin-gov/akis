/**
 * AKİS uçtan uca akış testi.
 *
 * NEDEN: Durum modeli (`caseState` → `caseGate` / `nextStep`) görünür akışta
 * çalışıyor mu? Bu test TEMİZ profilde gerçek Chromium'da kullanıcı yolunu
 * yürür:
 *
 *   S0 (dosya yok) → künye → delil → inceleme → rapor → teslim
 *
 * Ölçülenler: her adımın açılması, tek birincil eylem (boş durumlarda),
 * tıklama yolu bütçesi (dosya ≤3, delil ≤2, inceleme ≤3), rapor kapısı,
 * dar ekranda taşma ve süreç haritasının "ŞİMDİ" kartı.
 *
 * Not (v2.521): Sayfa başlıklarındaki "SIRADAKİ ADIM" kartı kaldırıldı;
 * test artık kart beklemez ve kaldırıldığını doğrular.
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
    // v2.876 — Sahte yerel model: deneysel özet taslağı akışını gerçek
    // Chromium'da sınamak için. Dış ağ yok; yalnız test sunucusu.
    if (p === '/fake-llm/v1/chat/completions' && req.method === 'POST') {
      let raw = '';
      req.on('data', (d) => { raw += d; });
      req.on('end', () => {
        let body = {};
        try { body = JSON.parse(raw); } catch (e) {}
        const sys = String((body.messages && body.messages[0] && body.messages[0].content) || '');
        const content = /dosya özeti/i.test(sys)
          ? '1. Dosyada kira uyuşmazlığı öne çıkıyor. [K1]'
          : '1. Merhaba dünya deniyor.\n2. Kiracı 9.999 TL tazminat ödemelidir.';
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ choices: [{ message: { content }, finish_reason: 'stop' }], usage: { prompt_tokens: 1234, completion_tokens: 56, total_tokens: 1290 } }));
      });
      return;
    }
    if (p === '/fake-llm/v1/models') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ data: [{ id: 'fake-summary' }] }));
      return;
    }
    // v2.891 — Bağlam penceresi algılama (llama.cpp /props).
    if (p === '/fake-llm/props') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ default_generation_settings: { n_ctx: 67330 } }));
      return;
    }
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
    '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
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
        // Sayfa yeniden yüklenirken CDP "target navigated" dönebilir; bu
        // geçici hatadır, bekleme sürer (testi kırmızıya çevirmez).
        try {
          if (await ev(expr)) return true;
        } catch (e) {
          if (!/navigated or closed|Cannot find context|Execution context/.test(String(e && e.message))) throw e;
        }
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
    // Sürüm şeridi her yeni sürümde BİR KEZ açılır ve ekranın üstüne biner.
    // Kullanıcı × ile kapatır; test de aynısını yapar — aksi hâlde üstteki
    // öğelerin tıklanabilirlik ölçümü şeridin altında kalır (v2.901'de görüldü:
    // Inspector'ın üst noktası #versionNotice'a düşüyordu).
    if (
      await ev(
        "(()=>{const n=document.querySelector('#versionNotice');if(!n||n.hidden)return false;n.querySelector('#versionNoticeClose')?.click();return true})()"
      )
    ) {
      await sleep(200);
    }

    // ---- S0: dosya yok -----------------------------------------------------
    check('S0 dosya seçici pasif', await ev("!!document.querySelector('#caseSelect')?.disabled"));
    check('S0 seçici "Dosya seçilmedi"', (await txt('#caseSelect')).includes('Dosya seçilmedi'));
    check('S0 karşılama görünür', await isVisible('#landingPanel'));
    check('S0 tek birincil eylem', (await countPrimary('#view-overview')) === 1, `ölçülen: ${await countPrimary('#view-overview')}`);
    check('sayfa başlığı kartı yok (v2.521)', (await ev("document.querySelectorAll('.next-step, .next-step-host').length")) === 0);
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

    await click('[data-view="overview"]');
    await waitFor("document.body.dataset.view==='overview'", 5000, 'Özet');
    check('taslak Özet: tek birincil eylem', (await countPrimary('#draftPanel')) === 1);
    check('taslak Özet: "Künyeyi tamamla"', (await txt('#draftPanel')).includes('Künyeyi tamamla'));
    check('taslak Özet: kart yok', (await ev("document.querySelectorAll('#view-overview .next-step').length")) === 0);
    await shot('02-taslak-ozet');
    await click('#draftPanel [data-landing-action="case"]');
    await waitFor("document.body.dataset.view==='case'", 5000, 'Dosya’ya dönüş');

    await fill('#court', 'Antalya 4. Asliye Hukuk Mahkemesi');
    await fill('#fileNo', '2026/123 E.');
    await fill('#expertName', 'Uzman Bilirkişi');
    await fill('#subject', 'Ses kaydı incelemesi');
    clicksToCreate += 1; // "Kaydet ve devam et"
    await click('#caseSaveNextBtn');
    await waitFor("document.body.dataset.view==='evidence'", 6000, 'kaydettikten sonra Deliller');
    check('dosya oluşturma ≤ 3 tıklama', clicksToCreate <= 3, `ölçülen: ${clicksToCreate}`);
    check('Deliller kapısı açık', !(await isVisible('#evidenceGate')));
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

    // v2.531 — aynı dosya ikinci kez yüklenince İKİNCİ KAYIT AÇILMAZ.
    const docDup = await send('DOM.getDocument', { depth: 0 });
    const qDup = await send('DOM.querySelector', { nodeId: docDup.root.nodeId, selector: '#audioInput' });
    await send('DOM.setFileInputFiles', { nodeId: qDup.nodeId, files: [AUDIO] });
    await waitFor("!!document.querySelector('#intakeDialog[open]')", 10000, 'ikinci teslim bilgisi penceresi');
    await click('#intakeSkip');
    await waitFor("document.body.dataset.view==='review'", 30000, 'ikinci yükleme İnceleme');
    await waitFor("/Aynı SHA-256/.test(document.querySelector('#audioList')?.innerText||'')", 10000, 'mükerrer bilgi kutusu');
    check('aynı dosya ikinci kayıt açmaz', (await ev("document.querySelectorAll('#audioList .material-chip').length")) === 1);
    check('mükerrer bilgisi görünür', /Aynı SHA-256/.test(await txt('#audioList')));
    // v2.697 — Paket içinde ATLANAN dosya ayrı kayıt değildir. Bu yüzden
    // "Mükerrer kayıtları göster" ve "Mükerrerleri birleştir" düğmeleri
    // boşuna çıkmaz; kısa not raporun mükerrer bölümüne yönlendirir.
    check('atlanan mükerrer için göster anahtarı yok', await ev("!document.querySelector('#showDuplicatesToggle')"));
    check('atlanan mükerrer için birleştir yok', await ev("!document.querySelector('[data-dup-merge]')"));
    check('mükerrer notu rapora yönlendirir', /Rapor.*Mükerrer dosya tespiti/.test(await txt('#audioList')));
    await shot('04b-mukerrer');

    // ---- 3. İnceleme -------------------------------------------------------
    let clicksToReview = 0;
    await waitFor("!!document.querySelector('#audioDetail [data-manual]')", 15000, '＋ Bölüm düğmesi');
    await click('#audioDetail [data-manual]');
    clicksToReview += 1;
    await waitFor("!!document.querySelector('#segmentPanelBody select[data-key=\"review\"]')", 10000, 'kontrol seçicisi');
    const listWidths = await ev("(()=>{const w=document.querySelector('#audioDetail .seg-workspace')?.getBoundingClientRect();const l=document.querySelector('#audioDetail .seg-list')?.getBoundingClientRect();return {w:w&&Math.round(w.width),l:l&&Math.round(l.width)}})()");
    check('bölüm listesi çalışma alanını kaplar', Math.abs(listWidths.w - listWidths.l) <= 2, JSON.stringify(listWidths));

    // v2.815 — Sınır önerisi paneli açılır; hiçbir bölümü kendiliğinden
    // bölmez/birleştirmez. Öneri olsa da olmasa da panel açılır.
    const segCountBeforeBoundary = await ev("document.querySelectorAll('#audioDetail .seg-item').length");
    // Giriş noktası "Sıradaki iş" listesidir; burada panelin kendisi sınanır.
    // Görünmez bir tetikleyici eklenip kaldırılır; kullanıcı arayüzü değişmez.
    await ev("(()=>{const card=document.querySelector('#audioDetail .audio-card');if(!card)return false;const b=document.createElement('button');b.setAttribute('data-boundary-open','1');b.style.display='none';card.appendChild(b);b.click();b.remove();return true;})()");
    // v2.904 — Öneriler artık ortada diyalogda; eski panel yedek yol olarak kalır.
    const boundaryOpen = "!!document.querySelector('#boundaryDialog[open]') || !!document.querySelector('#audioDetail [id^=\"boundary-panel-\"]:not([hidden])')";
    await waitFor(boundaryOpen, 4000, 'sınır önerisi penceresi');
    check('sınır önerisi penceresi açılır', await ev(boundaryOpen));
    check('sınır önerisi veriyi değiştirmez', (await ev("document.querySelectorAll('#audioDetail .seg-item').length")) === segCountBeforeBoundary);
    if (await ev("!!document.querySelector('#boundaryDialog[open]')")) await click('#closeBoundary');
    else await click('#audioDetail [data-bnd-close]');
    await sleep(150);

    // v2.731 — Liste kelime vurgusu: metin kelimelere ayrılır, tıklama konum
    // değiştirir, canlı vurgu listede kalır; sağ panelde ikinci vurgu olmaz.
    await fill('#segmentPanelBody textarea[data-key="text"]', 'Merhaba dünya nasılsın');
    await sleep(250);
    // v2.829 — Alt+Ç aktif bölümü yeniden çözümlemeye götürür; metin varsa
    // önce onay ister. Onay iptal edilince metin/veri değişmez.
    // Onaylı metin korunacak metindir; Alt+Ç onay ister.
    await fill('#segmentPanelBody select[data-key="review"]', 'approved');
    await sleep(150);
    await ev("document.querySelector('#audioDetail .seg-item.is-active')?.focus()");
    await send('Input.dispatchKeyEvent', {
      type: 'keyDown', key: 'ç', code: 'Comma', text: 'ç',
      modifiers: 1, windowsVirtualKeyCode: 188, nativeVirtualKeyCode: 188
    });
    await send('Input.dispatchKeyEvent', {
      type: 'keyUp', key: 'ç', code: 'Comma',
      modifiers: 1, windowsVirtualKeyCode: 188, nativeVirtualKeyCode: 188
    });
    await waitFor("!!document.querySelector('#confirmDialog[open]')", 5000, 'Alt+Ç onay penceresi');
    check('Alt+Ç yeniden çözümleme onayı açar', /yeniden çözümlenecek/.test(await txt('#confirmDialog')));
    await click('#confirmCancel');
    await waitFor("!document.querySelector('#confirmDialog').open", 3000, 'Alt+Ç onayı iptal');
    check(
      'Alt+Ç iptal edilince metin korunur',
      (await ev("document.querySelector('#segmentPanelBody textarea[data-key=\"text\"]')?.value")) === 'Merhaba dünya nasılsın'
    );
    // v2.830 — Ctrl+Enter metin alanındayken onaylar ve sonrakine geçer.
    await fill('#segmentPanelBody select[data-key="review"]', 'pending');
    await sleep(150);
    await ev("document.querySelector('#segmentPanelBody textarea[data-key=\"text\"]')?.focus()");
    await send('Input.dispatchKeyEvent', {
      type: 'keyDown', key: 'Enter', code: 'Enter',
      modifiers: 2, windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13
    });
    await send('Input.dispatchKeyEvent', {
      type: 'keyUp', key: 'Enter', code: 'Enter',
      modifiers: 2, windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13
    });
    await waitFor(
      "document.querySelector('#segmentPanelBody select[data-key=\"review\"]')?.value === 'approved'",
      3000,
      'Ctrl+Enter onayı'
    );
    check('Ctrl+Enter metin alanından onaylar', true);
    check('Ctrl+Enter onay bildirimi görünür', /onaylandı/.test(await ev("document.querySelector('#toast')?.textContent||''")));
    await fill('#segmentPanelBody select[data-key="review"]', 'pending');
    await sleep(150);
    // v2.831 — Ctrl+Alt+1 metin alanındayken konuşmacı atar; odak metinde kalır.
    await ev("document.querySelector('#segmentPanelBody textarea[data-key=\"text\"]')?.focus()");
    await send('Input.dispatchKeyEvent', {
      type: 'keyDown', key: '1', code: 'Digit1', text: '1',
      modifiers: 3, windowsVirtualKeyCode: 49, nativeVirtualKeyCode: 49
    });
    await send('Input.dispatchKeyEvent', {
      type: 'keyUp', key: '1', code: 'Digit1',
      modifiers: 3, windowsVirtualKeyCode: 49, nativeVirtualKeyCode: 49
    });
    await waitFor(
      "/S1|zaten|konuşmacı/.test(document.querySelector('#toast')?.textContent||'')",
      3000,
      'Ctrl+Alt+1 ataması'
    );
    check(
      'Ctrl+Alt+1 metinden konuşmacı atar',
      /S1|zaten/.test(await ev("document.querySelector('#toast')?.textContent||''"))
    );
    check(
      'atama sonrası odak metin alanında',
      await ev("document.activeElement?.tagName === 'TEXTAREA' && document.activeElement?.dataset?.key === 'text'")
    );
    // v2.787 — Ses profili karşılaştırma diyaloğu.
    await click('#segmentPanelBody [data-voice-compare]');
    await waitFor("!!document.querySelector('#voiceCompareDialog[open]')", 5000, 'ses profili diyaloğu');
    await waitFor("document.querySelectorAll('#voiceCompareBody .vc-card').length===2", 15000, 'A/B profilleri');
    check('ses profili A/B kartları', (await ev("document.querySelectorAll('#voiceCompareBody .vc-card').length")) === 2);
    check('ortalama spektrum canvas', await ev("!!document.querySelector('#voiceCompareBody #vcSpec')"));
    check('spektral benzerlik yazılır', /Spektral benzerlik/.test(await txt('#voiceCompareBody')));
    await shot('04f-ses-profili');
    await click('#closeVoiceCompare');
    await sleep(150);
    check('ses profili diyaloğu kapanır', await ev("!document.querySelector('#voiceCompareDialog').open"));
    // v2.778 — Konuşmacı etiketi değiştirince bölüm kaybolmamalı ve
    // kendiliğinden konuşmacı eklenmemeli. "＋ Bölüm" zaten "Konuşmacı 1"
    // kaydını ve atamayı oluşturur; ikinci konuşmacı eklenmez.
    await waitFor("!!document.querySelector('#audioDetail .audio-inspector [data-spk-key=\"name\"]')", 5000, 'konuşmacı kartı');
    await ev("document.querySelector('#audioDetail .seg-item [data-spk-pick]')?.click()");
    await sleep(250);
    check('konuşmacı süzgeci açık', await ev("!!document.querySelector('#audioDetail .spk-filter-chip')"));
    check('konuşmacı rengi satırda', await ev("!!document.querySelector('#audioDetail .seg-item.has-spk')"));
    check(
      'konuşmacı rozeti renkli',
      await ev("(()=>{const b=document.querySelector('#audioDetail .seg-item .badge.spk.spk-pick');return !!b && getComputedStyle(b).borderLeftWidth==='3px'})()")
    );
    await click('#audioDetail [data-inspector-toggle]');
    await waitFor("!!document.querySelector('#audioDetail .audio-inspector:not([hidden])')", 4000, 'Inspector açılsın');
    await click('#audioDetail .audio-inspector [data-card-tab$="|speakers"]');
    await waitFor("!!document.querySelector('#audioDetail .audio-inspector .card-pane[data-pane=\"speakers\"].on')", 3000, 'konuşmacı paneli');
    await fill('#audioDetail .audio-inspector [data-spk-key="name"]', 'Yeni Etiket');
    await sleep(450);
    check('etiket değişince bölüm kaybolmaz', (await ev("document.querySelectorAll('#audioDetail .seg-item').length")) === 1);
    const spkNamesAfter = await ev("[...document.querySelectorAll('#audioDetail .audio-inspector .spk-card[data-spk-card] [data-spk-key=\"name\"]')].map(x=>x.value)");
    check('etiket değişince konuşmacı çoğalmaz', (await ev("document.querySelectorAll('#audioDetail .audio-inspector .spk-card[data-spk-card]').length")) === 1, JSON.stringify(spkNamesAfter));
    const chipText = await txt('#audioDetail .spk-filter-chip');
    check('konuşmacı süzgeci yeni ada taşınır', /Yeni Etiket/.test(chipText), chipText);
    // v2.818 — Detay odak modunda Inspector, sabit bölüm panelinin ÜSTÜNDE
    // kalmalı; aksi hâlde Konuşmacılar sekmesi panelin altında kalıyordu.
    await ev("document.querySelector('#segmentPanelBody [data-detail-focus]')?.click()");
    await waitFor("document.body.classList.contains('detail-focus')", 3000, 'detay odak');
    const focusLayout = await ev("(()=>{const d=document.querySelector('#reviewDetailPanel');const s=document.querySelector('#reviewSegmentPanel');if(!d||!s)return null;const dr=d.getBoundingClientRect();const sr=s.getBoundingClientRect();const cs=getComputedStyle(s);return {pos:cs.position,overlap:sr.left<dr.right-1,dr:Math.round(dr.right),sl:Math.round(sr.left),sw:Math.round(sr.width)};})()");
    check('bölüm paneli listenin yanında', focusLayout && focusLayout.pos !== 'fixed' && !focusLayout.overlap, JSON.stringify(focusLayout));
    const zOrder = await ev("(()=>{const i=document.querySelector('#audioDetail .audio-inspector');const s=document.querySelector('#reviewSegmentPanel');if(!i||!s)return null;const zi=Number(getComputedStyle(i).zIndex)||0;const zs=Number(getComputedStyle(s).zIndex)||0;const r=i.getBoundingClientRect();const y=Math.round(r.top+Math.min(160,r.height/2));const hit=document.elementFromPoint(Math.round(r.left+20),y);return {zi,zs,hit:i.contains(hit),hitTag:hit&&(hit.id||hit.className||hit.tagName)};})()");
    check('inspector bölüm panelinin üstünde', zOrder && zOrder.zi > zOrder.zs, JSON.stringify(zOrder));
    check('inspector tıklanabilir', zOrder && zOrder.hit === true, JSON.stringify(zOrder));
    await ev("document.querySelector('#segmentPanelBody [data-detail-focus]')?.click()");
    await waitFor("!document.body.classList.contains('detail-focus')", 3000, 'detay odaktan çık');
    // v2.791 — Hazır etiket sözlüğü + etiket dayanağı (rapor cümlesi).
    check(
      'hazır etiket listesi dolu',
      (await ev("document.querySelectorAll('datalist#spkLabelList option').length")) >= 20,
      String(await ev("document.querySelectorAll('datalist#spkLabelList option').length"))
    );
    check('etiket dayanağı seçici var', await ev("!!document.querySelector('#audioDetail [data-spk-key=\"basis\"]')"));
    await fill('#audioDetail .audio-inspector [data-spk-key="basis"]', 'expert');
    await sleep(300);
    check('dayanak seçimi yazıldı', await ev("document.querySelector('#audioDetail [data-spk-key=\"basis\"]')?.value === 'expert'"));
    // Gerçek yazma gibi YALNIZ `input` gönderilir (change/blur değil).
    await ev("(()=>{const e=document.querySelector('#audioDetail .audio-inspector [data-spk-key=\"name\"]');e.focus();e.value='';e.dispatchEvent(new Event('input',{bubbles:true}));return true})()");
    await sleep(150);
    check('etiket yazarken tamamen silinebilir', (await ev("document.querySelector('#audioDetail .audio-inspector [data-spk-key=\"name\"]')?.value")) === '');
    await ev("(()=>{const e=document.querySelector('#audioDetail .audio-inspector [data-spk-key=\"name\"]');if(!e)return false;e.dispatchEvent(new FocusEvent('focusout',{bubbles:true}));return true})()");
    await sleep(200);
    check(
      'boş etiket odak çıkışında geri döner',
      (await ev("document.querySelector('#audioDetail .audio-inspector [data-spk-key=\"name\"]')?.value")) === 'Yeni Etiket'
    );
    check(
      'rapor cümlesi önizlemesi güncellenir',
      /uzman değerlendirmesine dayanmaktadır/.test(await txt('#audioDetail .spk-card [data-basis-preview]')),
      await txt('#audioDetail .spk-card [data-basis-preview]')
    );
    await ev("document.querySelector('#audioDetail [data-spk-clear]')?.click()");
    await click('#audioDetail [data-inspector-toggle]');
    await sleep(200);
    await waitFor("document.querySelectorAll('#audioDetail .seg-item .seg-word').length >= 3", 5000, 'kelime spanları');
    const wordCount = await ev("document.querySelectorAll('#audioDetail .seg-item .seg-word').length");
    check('liste kelimeleri tıklanabilir', wordCount === 3, String(wordCount));
    check('kelime zamanı yaklaşık işaretli', await ev("document.querySelector('#audioDetail .seg-word')?.dataset.wordExact === '0'"));
    const beforeWordT = await ev("document.querySelector('#audioDetail .audio-card audio')?.currentTime || 0");
    await ev("(()=>{const w=document.querySelectorAll('#audioDetail .seg-item .seg-word');w[w.length-1].click();})()");
    await sleep(350);
    const afterWordT = await ev("document.querySelector('#audioDetail .audio-card audio')?.currentTime || 0");
    check('kelimeye tıklama konumu değiştirir', afterWordT > beforeWordT + 0.2, `${beforeWordT} → ${afterWordT}`);
    check('canlı kelime vurgusu listede', await ev("!!document.querySelector('#audioDetail .seg-item .seg-word.is-word')"));
    check('sağ panelde ikinci vurgu yok', await ev("(document.querySelector('#segmentPanelBody .sd-hl')?.innerHTML || '') === ''"));

    // v2.739 — Kelime eylemleri: sağ tık / uzun bas menüsü, etiket, not,
    // düzenleme odağı. Menü tek kaynaktan (WORD_ACTIONS) üretilir.
    const firstWord = '#audioDetail .seg-item .seg-word';
    const openWordMenu = async () => {
      await ev(`(()=>{const w=document.querySelector(${JSON.stringify(firstWord)});w.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2}));})()`);
      await waitFor("!!document.querySelector('#wordMenu')", 3000, 'kelime menüsü');
    };
    await openWordMenu();
    check('kelime menüsü açılır', await ev("!!document.querySelector('#wordMenu')"));
    check('kelime menüsü altı eylem', await ev("document.querySelectorAll('#wordMenu [data-word-action]').length === 6"));
    check('kelime menüsünde yerel yardımcı', await ev("!!document.querySelector('#wordMenu [data-word-action=\"word.assist\"]')"));
    check('kelime menüsü zamanı gösterir', /00:00:0/.test(await txt('#wordMenu')));
    await click('#wordMenu [data-word-action="word.tag"]');
    await waitFor("!!document.querySelector('#segmentPanelBody .sd-quick-menu:not([hidden])')", 3000, 'etiket menüsü');
    check('etiket menüsü kelimeden açılır', true);
    await click('#segmentPanelBody .sd-quick-menu:not([hidden]) [data-quick-tag]');
    await sleep(250);
    const tagged = await ev("document.querySelector('#segmentPanelBody textarea[data-key=\"text\"]').value");
    check('etiket kelime sonuna eklenir', /Merhaba \[duyulmuyor\]/.test(tagged), tagged);
    await click('#segmentPanelBody .sd-quick-menu [data-quick-close]');
    await sleep(150);
    // v2.740 — Yazım işaretleri: durak (…) ve yarım kelime (-) imlece eklenir.
    await click('#segmentPanelBody [data-quick-menu]');
    await waitFor("!!document.querySelector('#segmentPanelBody .sd-quick-menu:not([hidden])')", 3000, 'etiket menüsü 2');
    await click('#segmentPanelBody [data-notation-insert="pause"]');
    await sleep(250);
    const pauseText = await ev(`document.querySelector('#segmentPanelBody textarea[data-key="text"]').value`);
    check('durak işareti eklenir', pauseText.includes('…'), pauseText);
    await click('#segmentPanelBody [data-quick-menu]');
    await waitFor("!!document.querySelector('#segmentPanelBody .sd-quick-menu:not([hidden])')", 3000, 'etiket menüsü 3');
    await click('#segmentPanelBody [data-notation-insert="wordBreak"]');
    await sleep(250);
    const breakText = await ev(`document.querySelector('#segmentPanelBody textarea[data-key="text"]').value`);
    check('yarım kelime tire eklenir', breakText.includes('-'), breakText);
    await openWordMenu();
    await click('#wordMenu [data-word-action="word.note"]');
    await waitFor("document.querySelector('#notebookDrawer')?.classList.contains('open')", 3000, 'not defteri');
    check('not defteri açılır', true);
    check('not bölüm bağlantılı', await ev("!document.querySelector('#notebookAnchorRow')?.hidden"));
    check('not bağlantısı bölümü yazar', /Bölüm 1/.test(await txt('#notebookAnchorLabel')));
    await click('#closeNotebook');
    await sleep(200);
    const wb = await ev(`(()=>{const w=document.querySelector(${JSON.stringify(firstWord)});const r=w.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
    await ev("document.querySelector('#segmentPanelBody textarea[data-key=\"text\"]').focus()");
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: wb.x, y: wb.y, button: 'left', buttons: 1, clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: wb.x, y: wb.y, button: 'left', buttons: 0, clickCount: 1 });
    await sleep(250);
    check('kelime tıklaması metin odağını korur', await ev("document.activeElement?.tagName === 'TEXTAREA'"));
    await ev(`(()=>{const w=document.querySelector(${JSON.stringify(firstWord)});w.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'touch',pointerId:7,clientX:20,clientY:20}));})()`);
    await sleep(650);
    check('uzun basma kelime menüsünü açar', await ev("!!document.querySelector('#wordMenu')"));
    await ev(`(()=>{const w=document.querySelector(${JSON.stringify(firstWord)});w.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerType:'touch',pointerId:7,clientX:20,clientY:20}));})()`);
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
    await sleep(150);
    check('Esc kelime menüsünü kapatır', await ev("!document.querySelector('#wordMenu')"));
    check('bölüm durumu etiketi', await ev("document.querySelector('#segmentPanelBody .sd-status-label')?.textContent === 'Bölüm durumu'"));
    // v2.773 — Sıradaki iş diyaloğu gerçek Chromium'da açılır ve kapanır.
    check('sıradaki iş düğmesi var', await ev("!!document.querySelector('[data-next-work-open]')"));
    await ev("document.querySelector('[data-next-work-open]').click()");
    await waitFor("!!document.querySelector('#nextWorkDialog[open]')", 3000, 'sıradaki iş diyaloğu');
    check(
      'sıradaki iş diyaloğu açılır',
      await ev("!!document.querySelector('#nextWorkDialog[open] #nextWorkBody .nw-list, #nextWorkDialog[open] #nextWorkBody .nw-clear')")
    );
    await ev("document.querySelector('#closeNextWork').click()");
    await sleep(120);
    check('sıradaki iş diyaloğu kapanır', await ev("!document.querySelector('#nextWorkDialog').open"));
    // v2.776 — "Git" diyaloğu kapatır ve işe gider (diyalog #view-audio dışında).
    await ev("document.querySelector('[data-next-work-open]').click()");
    await waitFor("!!document.querySelector('#nextWorkDialog[open]')", 3000, 'sıradaki iş diyaloğu 2');
    await ev("document.querySelector('#nextWorkDialog [data-nw-go]').click()");
    await waitFor("!document.querySelector('#nextWorkDialog').open", 3000, 'git diyaloğu kapatır');
    check('git diyaloğu kapatır', await ev("!document.querySelector('#nextWorkDialog').open"));
    check(
      'ses hazırsa çip gizli',
      await ev("(()=>{const c=document.querySelector('#segmentPanelBody [data-status-audio]');return !c || getComputedStyle(c).display==='none';})()")
    );
    check(
      'metin alanı dikey boyutlandırılabilir',
      await ev("getComputedStyle(document.querySelector('#segmentPanelBody textarea[data-key=\"text\"]')).resize === 'vertical'")
    );
    const taSel = '#segmentPanelBody textarea[data-key="text"]';
    const taVal0 = await ev(`document.querySelector(${JSON.stringify(taSel)}).value`);
    await ev(`document.querySelector(${JSON.stringify(taSel)}).focus()`);
    await click('#audioDetail [data-main-play]');
    await sleep(400);
    check('play metin odağından çıkar', await ev("document.activeElement?.tagName !== 'TEXTAREA'"));
    check('play metni değiştirmez', await ev(`document.querySelector(${JSON.stringify(taSel)}).value === ${JSON.stringify(taVal0)}`));
    await ev("document.querySelector('#audioDetail .audio-card audio')?.pause()");
    await waitFor("document.querySelector('#audioDetail .audio-card audio')?.paused", 5000, 'oynatma sonrası duraklasın');
    await sleep(150);
    await ev(`document.querySelector(${JSON.stringify(taSel)}).focus()`);
    await send('Input.dispatchKeyEvent', { type: 'keyDown', windowsVirtualKeyCode: 119, nativeVirtualKeyCode: 119, key: 'F8', code: 'F8' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 119, nativeVirtualKeyCode: 119, key: 'F8', code: 'F8' });
    await sleep(400);
    check('F8 metinden oynatır', await ev("!document.querySelector('#audioDetail .audio-card audio')?.paused"));
    check('F8 metni değiştirmez', await ev(`document.querySelector(${JSON.stringify(taSel)}).value === ${JSON.stringify(taVal0)}`));
    await ev("document.querySelector('#audioDetail .audio-card audio')?.pause()");
    await waitFor("document.querySelector('#audioDetail .audio-card audio')?.paused", 5000, 'F8 sonrası duraklasın');
    await sleep(150);
    await click('#audioDetail [data-follow-mode="liveHighlight"]');
    await sleep(150);
    check('G kapatınca kelime vurgusu temizlenir', await ev("!document.querySelector('#audioDetail .seg-item .seg-word.is-word')"));
    await click('#audioDetail [data-follow-mode="liveHighlight"]');
    await sleep(150);

    // v2.732 — Liste yoğunluğu: Dizin tek satır, Akış tam metin; seçim kalıcı.
    check('liste yoğunluğu düğmesi var', await ev("!!document.querySelector('#audioDetail [data-seg-density-toggle]')"));
    await click('#audioDetail [data-seg-density-toggle]');
    await sleep(250);
    check('dizin yoğunluğu uygulanır', await ev("document.querySelector('#audioDetail .seg-list')?.classList.contains('is-index') === true"));
    check(
      'dizin önizlemesi tek satır',
      await ev("getComputedStyle(document.querySelector('#audioDetail .seg-list .seg-text-preview')).whiteSpace === 'nowrap'")
    );
    await click('#audioDetail [data-seg-density-toggle]');
    await sleep(250);
    check('akış yoğunluğu geri döner', await ev("document.querySelector('#audioDetail .seg-list')?.classList.contains('is-index') === false"));

    // v2.733 — Dinleme modu: sağdaki düzenleme paneli katlanır, orta sütun genişler.
    check('dinleme modu düğmesi var', await ev("!!document.querySelector('#reviewListenBtn')"));
    const detailW0 = await ev("document.querySelector('#reviewDetailPanel').getBoundingClientRect().width");
    await click('#reviewListenBtn');
    await sleep(250);
    check('dinleme modu açılır', await ev("document.body.classList.contains('listen-mode')"));
    check('düzenleme paneli gizlenir', await ev("getComputedStyle(document.querySelector('#reviewSegmentPanel')).display === 'none'"));
    const detailW1 = await ev("document.querySelector('#reviewDetailPanel').getBoundingClientRect().width");
    check('dinleme modunda liste genişler', detailW1 > detailW0 + 40, `${detailW0} → ${detailW1}`);
    await click('#reviewListenBtn');
    await sleep(250);
    check('düzenleme paneli geri gelir', await ev("getComputedStyle(document.querySelector('#reviewSegmentPanel')).display !== 'none'"));

    // v2.526 — kapsam paneli listeyi/detayı itmemeli (açılır katman).
    const wsBefore = await ev("document.querySelector('.seg-workspace').getBoundingClientRect().height");
    await click('#audioDetail [data-coverage]');
    await waitFor("!!document.querySelector('#audioDetail .coverage-panel:not([hidden])')", 5000, 'kapsam paneli');
    const wsAfter = await ev("document.querySelector('.seg-workspace').getBoundingClientRect().height");
    check('kapsam paneli listeyi itmez', Math.abs(wsAfter - wsBefore) <= 1, `${wsBefore} → ${wsAfter}`);
    check(
      'kapsam paneli açılır katman',
      await ev("getComputedStyle(document.querySelector('#audioDetail .coverage-panel:not([hidden])')).position === 'absolute'")
    );
    await click('#audioDetail [data-coverage-close]');
    await waitFor("!document.querySelector('#audioDetail .coverage-panel:not([hidden])')", 5000, 'kapsam paneli kapanır');
    const approved = await ev(`(()=>{const e=document.querySelector('#segmentPanelBody select[data-key="review"]');if(!e)return false;e.value='approved';e.dispatchEvent(new Event('change',{bubbles:true}));return true;})()`);
    check('bölüm onaylandı', approved);
    clicksToReview += 1;
    await waitFor("/Kontrol tamam/.test(document.querySelector('#audioList .mc-state')?.textContent||'')", 10000, 'kayıt rozeti kontrol tamam');
    check('kayıt rozeti %100 ile tutarlı', /Kontrol tamam/.test(await txt('#audioList .mc-state')));
    await waitFor("!document.querySelector('[data-view=\"report\"]')?.disabled", 10000, 'Rapor rayı açılsın');
    check('incelemeye başlama ≤ 3 tıklama', clicksToReview <= 3, `ölçülen: ${clicksToReview}`);

    // v2.728 — Araç çubuğu: ikon filtreler, tek ilerleme, açık araçlar.
    check('filtre çipleri etiketli', await ev("(()=>{const c=document.querySelector('#audioDetail .filter-chip.icon-chip .lbl');return !!c && getComputedStyle(c).display!=='none';})()"));
    check(
      'süzgeç şeridi süzgeçle görünür',
      await ev("(()=>{const c=document.querySelector('#audioDetail .spk-filter-chip');const b=document.querySelector('#audioDetail .seg-filter-banner');return !c || (!!b && !b.hidden);})()")
    );
    check('aktif filtre çipi dolu renk', await ev("(()=>{const c=document.querySelector('#audioDetail .filter-chip.icon-chip.on');return !!c && getComputedStyle(c).backgroundColor !== 'rgba(0, 0, 0, 0)';})()"));
    check('ilerleme yüzdesi tekrar etmez', await ev("/^%\\d+$/.test((document.querySelector('#audioDetail .tb-progress small')?.textContent||'').trim())"));
    check('kapsam düğmesi belirgin', await ev("!!document.querySelector('#audioDetail .coverage-tool')"));
    check('üç nokta menüsü kaldırıldı', await ev("!document.querySelector('#audioDetail .tb-tools')"));
    check('öncelik/paragraf/terim görünür', await ev("!!document.querySelector('#audioDetail [data-jump-prio]') && !!document.querySelector('#audioDetail [data-paragraph]') && !!document.querySelector('#audioDetail [data-terms]')"));
    const reviewLabelText = await ev("document.querySelector('#segmentPanelBody .sd-field-review span')?.textContent || ''");
    check('bölüm kararı etiketi', reviewLabelText === 'Bölüm kararı', reviewLabelText);
    check('oynatma imleci takibi düğmesi', await ev("!!document.querySelector('#audioDetail [data-follow-mode=\"playhead\"]')"));
    check('imleç takibi varsayılan açık', await ev("document.querySelector('#audioDetail [data-follow-mode=\"playhead\"]')?.classList.contains('on') === true"));

    // v2.728 — Sol/sağ panel genişliği sürüklenebilir (klavye ile sınanır).
    const leftW0 = await ev("document.querySelector('#reviewRecordsPanel').getBoundingClientRect().width");
    await ev("(()=>{const h=document.querySelector('[data-panel-resizer=\"left\"]');h.focus();h.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true}));})()");
    await sleep(250);
    const leftW1 = await ev("document.querySelector('#reviewRecordsPanel').getBoundingClientRect().width");
    check('sol panel genişletilir', leftW1 > leftW0 + 20, `${leftW0} → ${leftW1}`);
    await ev("document.querySelector('[data-panel-resizer=\"left\"]').dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))");
    await sleep(250);
    const leftW2 = await ev("document.querySelector('#reviewRecordsPanel').getBoundingClientRect().width");
    check('sol panel varsayılana döner', Math.abs(leftW2 - leftW0) <= 2, `${leftW1} → ${leftW2}`);
    const rightW0 = await ev("document.querySelector('#reviewSegmentPanel').getBoundingClientRect().width");
    await ev("(()=>{const h=document.querySelector('[data-panel-resizer=\"right\"]');h.focus();h.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true}));})()");
    await sleep(250);
    const rightW1 = await ev("document.querySelector('#reviewSegmentPanel').getBoundingClientRect().width");
    check('sağ panel genişletilir', rightW1 > rightW0 + 20, `${rightW0} → ${rightW1}`);
    await ev("document.querySelector('[data-panel-resizer=\"right\"]').dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))");
    await sleep(250);
    const rightW2 = await ev("document.querySelector('#reviewSegmentPanel').getBoundingClientRect().width");
    check('sağ panel varsayılana döner', Math.abs(rightW2 - rightW0) <= 2, `${rightW1} → ${rightW2}`);

    // v2.724 — Yavaş dinleme + iki konuşmacı arasında dönme.
    check('hız seçicisi 0,1× sunar', await ev("Array.from(document.querySelectorAll('#audioDetail [data-listen-speed] option')).some(o=>o.value==='0.1')"));
    check('hız seçicisi 0,15× sunar', await ev("Array.from(document.querySelectorAll('#audioDetail [data-listen-speed] option')).some(o=>o.value==='0.15')"));
    check('hız seçicisi 0,2× sunar', await ev("Array.from(document.querySelectorAll('#audioDetail [data-listen-speed] option')).some(o=>o.value==='0.2')"));
    check('son 2 sn tekrar düğmesi var', await ev("!!document.querySelector('#audioDetail [data-replay-last]')"));
    check('öteki konuşmacı düğmeleri var', await ev("document.querySelectorAll('#audioDetail [data-other-speaker]').length === 2"));
    await ev("(() => { const s=document.querySelector('#audioDetail [data-listen-speed]'); s.value='0.1'; s.dispatchEvent(new Event('change',{bubbles:true})); })()");
    await sleep(80);
    check('0,1× oynatıcıya uygulanır', await ev("Math.abs((document.querySelector('#audioDetail .audio-card audio')?.playbackRate||1)-0.1)<1e-9"));
    await ev("(() => { const s=document.querySelector('#audioDetail [data-listen-speed]'); s.value='1'; s.dispatchEvent(new Event('change',{bubbles:true})); })()");
    await sleep(80);
    check('hız 1× geri alınır', await ev("Math.abs((document.querySelector('#audioDetail .audio-card audio')?.playbackRate||1)-1)<1e-9"));

    // v2.698 — Satır içi editör: kalıcı sağ panel yok; detay aktif satırda.
    check('kalıcı sağ detay yok', await ev("document.querySelectorAll('.seg-workspace > .seg-detail').length === 0"));
    check('aktif bölüm sağ panelde', await ev("!!document.querySelector('#segmentPanelBody .seg-detail')"));
    check('canlı vurgu varsayılan açık', await ev("document.querySelector('[data-follow-mode=\"liveHighlight\"]')?.classList.contains('on') === true"));

    // v2.725 — Bölüm içi ayrı “Zaman / dalga” paneli kaldırıldı. Hassas sınır
    // ve A–B döngüsü ana zaman eksenindeki “Sınır” panelinde.
    check('bölüm içi teknik panel kaldırıldı', await ev("!document.querySelector('#segmentPanelBody [data-tech-toggle]') && !document.querySelector('#segmentPanelBody .sd-left')"));
    check('bölüm içi zaman girişleri kaldırıldı', await ev("!document.querySelector('#segmentPanelBody .sd-times-compact')"));
    check('sınır paneli varsayılan kapalı', await ev("document.querySelector('#audioDetail [data-boundary-panel]')?.hidden === true"));
    await click('#audioDetail [data-open-boundary]');
    await sleep(200);
    check('sınır paneli açılır', await ev("document.querySelector('#audioDetail [data-boundary-panel]')?.hidden === false"));
    check('sınır panelinde zamanlar görünür', await ev("/Başlangıç/.test(document.querySelector('#audioDetail [data-boundary-times]')?.textContent||'')"));
    check('hassas adım varsayılanı 0,01 sn', await ev("document.querySelector('#audioDetail [data-boundary-panel] [data-nudge-step]')?.value === '0.01'"));
    check('A–B döngü düğmeleri var', await ev("!!document.querySelector('#audioDetail [data-boundary-panel] [data-loop-a]') && !!document.querySelector('#audioDetail [data-boundary-panel] [data-loop-toggle]')"));
    check('sınır modu başlığı sabit der', /\(sabit\)/.test(await ev("document.querySelector('#audioDetail .tl-boundary-title')?.textContent||''")));
    check('sınıra git ve sınır çevresi düğmeleri var', await ev("!!document.querySelector('#audioDetail [data-bnd-show]') && !!document.querySelector('#audioDetail [data-loop-boundary]')"));
    // v2.874 — Yakınlaştırma odak sınıra çapalanır; "Sınıra git" zoom'u bozmaz.
    await ev("document.querySelector('#audioDetail [data-tl-zoom=\"0\"]')?.click()");
    await sleep(120);
    const tlSpan = () => ev("(()=>{const c=document.querySelector('#audioDetail canvas.wave-canvas');return Number(c.dataset.tlB)-Number(c.dataset.tlA)})()");
    const tlSpan0 = await tlSpan();
    await ev("document.querySelector('#audioDetail [data-tl-zoom=\"1\"]').click();document.querySelector('#audioDetail [data-tl-zoom=\"1\"]').click();");
    await sleep(250);
    const tlSpan1 = await tlSpan();
    check('sınır modunda yakınlaştırma daraltır', tlSpan1 < tlSpan0, `${tlSpan0} → ${tlSpan1}`);
    await click('#audioDetail [data-bnd-show]');
    await sleep(200);
    const tlSpan2 = await tlSpan();
    check('Sınıra git yakınlaştırmayı bozmaz', Math.abs(tlSpan2 - tlSpan1) < 0.002, `${tlSpan1} → ${tlSpan2}`);
    const bndVisible = await ev("(()=>{const c=document.querySelector('#audioDetail canvas.wave-canvas');const v=[Number(c.dataset.tlA),Number(c.dataset.tlB)];const t=document.querySelector('#audioDetail [data-boundary-times]')?.textContent||'';const m=t.match(/Bitiş\\s+(\\d+):(\\d+):(\\d+)\\.(\\d+)/);if(!m)return null;const sec=Number(m[1])*3600+Number(m[2])*60+Number(m[3])+Number('0.'+m[4]);return {t:sec,v,ok:sec>=v[0]-0.01&&sec<=v[1]+0.01};})()");
    check('odak sınır görünümde', !!(bndVisible && bndVisible.ok), JSON.stringify(bndVisible));
    // v2.875 — Sessizliğe oturt: ölçüm önerir, onaysız uygulamaz.
    check('sessizliğe oturt düğmesi var', await ev("!!document.querySelector('#audioDetail [data-bnd-snap]')"));
    const snapTimes0 = await ev("document.querySelector('#audioDetail [data-boundary-times]')?.textContent||''");
    await ev("(()=>{const t=document.querySelector('#toast');if(t){t.textContent='';t.hidden=true;}})()");
    await click('#audioDetail [data-bnd-snap]');
    await waitFor("!!document.querySelector('#confirmDialog')?.open", 15000, 'sessizliğe oturt onay penceresi');
    check('sessizliğe oturt ölçümü gösterir', /Ses ölçümü yalnız öneridir/.test(await txt('#confirmDialog')));
    check(
      'sessizliğe oturt onaydan önce sınırı değiştirmez',
      (await ev("document.querySelector('#audioDetail [data-boundary-times]')?.textContent||''")) === snapTimes0
    );
    await click('#confirmOk');
    await waitFor(
      `(document.querySelector('#audioDetail [data-boundary-times]')?.textContent||'') !== ${JSON.stringify(snapTimes0)}`,
      6000,
      'sınır sessizliğe otursun'
    );
    check(
      'sessizliğe oturt onayla sınırı değiştirir',
      (await ev("document.querySelector('#audioDetail [data-boundary-times]')?.textContent||''")) !== snapTimes0
    );
    await ev("document.activeElement?.blur?.();document.body.tabIndex=-1;document.body.focus();");
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'z', code: 'KeyZ', modifiers: 2, windowsVirtualKeyCode: 90, nativeVirtualKeyCode: 90 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'z', code: 'KeyZ', modifiers: 2, windowsVirtualKeyCode: 90, nativeVirtualKeyCode: 90 });
    await waitFor("!!document.querySelector('#audioDetail [data-boundary-panel]')", 8000, 'geri alma sonrası sınır paneli');
    if (await ev("document.querySelector('#audioDetail [data-boundary-panel]')?.hidden === true")) {
      await click('#audioDetail [data-open-boundary]');
      await sleep(200);
    }
    await waitFor(
      `(document.querySelector('#audioDetail [data-boundary-times]')?.textContent||'') === ${JSON.stringify(snapTimes0)}`,
      6000,
      'sessizliğe oturt geri alınsın'
    );
    check(
      'sessizliğe oturt Ctrl+Z ile geri alınır',
      (await ev("document.querySelector('#audioDetail [data-boundary-times]')?.textContent||''")) === snapTimes0
    );
    await ev("document.querySelector('#audioDetail [data-tl-zoom=\"0\"]')?.click()");
    await sleep(150);
    const nudgeBefore = await ev("document.querySelector('#audioDetail [data-boundary-times]')?.textContent || ''");
    await click('#audioDetail [data-boundary-panel] [data-nudge="end|-"]');
    await sleep(80);
    const nudgeAfter = await ev("document.querySelector('#audioDetail [data-boundary-times]')?.textContent || ''");
    check('hassas − bitişi geri alır', nudgeAfter !== nudgeBefore, `${nudgeBefore} → ${nudgeAfter}`);
    await click('#audioDetail [data-boundary-panel] [data-nudge="end|+"]');
    await sleep(80);
    const nudgeBack = await ev("document.querySelector('#audioDetail [data-boundary-times]')?.textContent || ''");
    check('hassas + eski değere döndürür', nudgeBack === nudgeBefore, `${nudgeAfter} → ${nudgeBack}`);
    await shot('04e-sinir-paneli');

    // v2.874 — SINIR MODU: oynatma/konum başka bölüme geçse de düzenlenen
    // bölüm sabit kalır; panel kapanınca normal takip döner.
    await ev("(()=>{const p=document.querySelector('#audioDetail .audio-card audio');if(!p)return false;p.currentTime=2.5;return true})()");
    await sleep(150);
    await click('#audioDetail [data-split-now]');
    await waitFor("document.querySelectorAll('#audioDetail .seg-item').length===2", 6000, 'sınır modu bölümü ikiye ayırsın');
    const pinIdx0 = await ev("document.querySelector('#audioDetail .seg-item.is-active')?.dataset.segItem");
    const clickWaveAt = (t) =>
      ev(`(()=>{const el=document.querySelector('#audioDetail .wave-layers');const p=document.querySelector('#audioDetail .audio-card audio');if(!el||!p)return null;const dur=Number(p.duration)||0;if(!(dur>0))return null;const tt=Math.max(0,Math.min(dur-0.05,${t}));const r=el.getBoundingClientRect();const x=r.left+r.width*(tt/dur);const y=r.top+r.height/2;const o={bubbles:true,clientX:x,clientY:y,pointerId:1,button:0,pointerType:'mouse'};el.dispatchEvent(new PointerEvent('pointerdown',o));el.dispatchEvent(new PointerEvent('pointerup',o));return {t:tt,dur};})()`);
    await clickWaveAt(4.9);
    await sleep(250);
    const pinIdx1 = await ev("document.querySelector('#audioDetail .seg-item.is-active')?.dataset.segItem");
    check('sınır modunda dalga tıklaması seçimi değiştirmez', pinIdx1 === pinIdx0, `önce ${pinIdx0} · sonra ${pinIdx1}`);
    check(
      'oynatma imleci tıklanan ana gider',
      Math.abs(Number(await ev("document.querySelector('#audioDetail .audio-card audio')?.currentTime")) - 4.9) < 0.5
    );
    await click('#audioDetail [data-open-boundary]');
    await sleep(120);
    await clickWaveAt(4.9);
    await sleep(250);
    const pinIdx2 = await ev("document.querySelector('#audioDetail .seg-item.is-active')?.dataset.segItem");
    check('panel kapalıyken dalga tıklaması seçimi izler', pinIdx2 === '1', `sonra ${pinIdx2}`);
    // Bölmeyi geri al: aşağıdaki kontroller tek bölüm varsayar.
    await ev("document.activeElement?.blur?.();document.body.tabIndex=-1;document.body.focus();");
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'z', code: 'KeyZ', modifiers: 2, windowsVirtualKeyCode: 90, nativeVirtualKeyCode: 90 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'z', code: 'KeyZ', modifiers: 2, windowsVirtualKeyCode: 90, nativeVirtualKeyCode: 90 });
    await waitFor("document.querySelectorAll('#audioDetail .seg-item').length===1", 6000, 'bölme geri alınsın');
    if (await ev("document.querySelector('#audioDetail [data-boundary-panel]')?.hidden === true")) {
      await click('#audioDetail [data-open-boundary]');
      await sleep(120);
    }

    // v2.699 — Inspector çekmecesi: varsayılan kapalı, transkript daralmaz,
    // dört panel sağdan biner; I açar, Esc kapatır, Tab çekmecede kalır.
    const transcriptWidth = () =>
      ev("document.querySelector('#audioDetail .card-pane[data-pane=\"transcript\"]').getBoundingClientRect().width");
    check('Inspector varsayılan kapalı', await ev("!document.querySelector('#audioDetail .audio-inspector:not([hidden])')"));
    const twBefore = await transcriptWidth();
    await click('#audioDetail [data-inspector-toggle]');
    await waitFor("!!document.querySelector('#audioDetail .audio-inspector:not([hidden])')", 4000, 'Inspector açılsın');
    check('Inspector açılır', true);
    const twAfter = await transcriptWidth();
    check('transkript genişliği korunur', Math.abs(twAfter - twBefore) <= 1, `${twBefore} → ${twAfter}`);
    await shot('04c-inspector');
    check(
      'Inspector dört panel taşır',
      (await ev("document.querySelectorAll('#audioDetail .audio-inspector [data-card-tab]').length")) === 4
    );
    check('açılınca odak çekmecede', await ev("!!document.activeElement.closest('.audio-inspector')"));
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: 'Tab', code: 'Tab' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: 'Tab', code: 'Tab' });
    await sleep(120);
    check('Tab çekmecede kalır', await ev("!!document.activeElement.closest('.audio-inspector')"));
    await click('#audioDetail .audio-inspector [data-card-tab$="|visual"]');
    check(
      'Görsel bağlam paneli çekmecede açılır',
      await ev("!!document.querySelector('#audioDetail .audio-inspector .card-pane[data-pane=\"visual\"].on')")
    );
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await sleep(250);
    check('Esc çekmeceyi kapatır', await ev("!document.querySelector('#audioDetail .audio-inspector:not([hidden])')"));
    check('odak Inspector düğmesine döner', await ev("document.activeElement?.dataset?.inspectorToggle !== undefined"));
    await send('Input.dispatchKeyEvent', { type: 'keyDown', windowsVirtualKeyCode: 73, nativeVirtualKeyCode: 73, key: 'i', code: 'KeyI', text: 'i' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 73, nativeVirtualKeyCode: 73, key: 'i', code: 'KeyI' });
    await sleep(250);
    check('I kısayolu Inspector açar', await ev("!!document.querySelector('#audioDetail .audio-inspector:not([hidden])')"));
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await sleep(200);
    check('Inspector sonra kapalı', await ev("!document.querySelector('#audioDetail .audio-inspector:not([hidden])')"));

    // v2.700 — Tek zaman ekseni: Dalga/Spek/Konuşmacı katmanları aynı eksende.
    check('Dalga katmanı varsayılan açık', await ev("(()=>{const b=document.querySelector('#audioDetail [data-time-layer=\"wave\"]');return !!b&&b.getAttribute('aria-pressed')==='true'&&!document.querySelector('#audioDetail canvas.wave-canvas').hidden})()"));
    check('Spek katmanı varsayılan kapalı', await ev("(()=>{const c=document.querySelector('#audioDetail canvas.strip-spec-canvas');return !!c&&c.hidden})()"));
    check('Konuşmacı katmanı varsayılan açık', await ev("(()=>{const b=document.querySelector('#audioDetail [data-time-layer=\"speakers\"]');return !!b&&b.getAttribute('aria-pressed')==='true'})()"));
    await click('#audioDetail [data-time-layer="spec"]');
    await waitFor("(()=>{const c=document.querySelector('#audioDetail canvas.strip-spec-canvas');return !!c&&!c.hidden&&c.width>0})()", 15000, 'şerit spektrogram çizilsin');
    const layerBox = await ev("(()=>{const w=document.querySelector('#audioDetail canvas.wave-canvas').getBoundingClientRect();const s=document.querySelector('#audioDetail canvas.strip-spec-canvas').getBoundingClientRect();return {wl:Math.round(w.left),ww:Math.round(w.width),sl:Math.round(s.left),sw:Math.round(s.width),sh:Math.round(s.height)};})()");
    check('spek dalga ile aynı zaman ekseninde', Math.abs(layerBox.wl - layerBox.sl) <= 1 && Math.abs(layerBox.ww - layerBox.sw) <= 1, JSON.stringify(layerBox));
    await shot('04d-katmanlar');
    check('spek katmanı görünür', await ev("document.querySelector('#audioDetail [data-time-layer=\"spec\"]').getAttribute('aria-pressed')==='true'"));
    check('spek renk ölçeği görünür', await ev("(()=>{const e=document.querySelector('#audioDetail .spec-legend');return !!e && e.getBoundingClientRect().width>0;})()"));
    check('spek renk ölçeği göreli dB der', await ev("/göreli/.test(document.querySelector('#audioDetail [data-spec-db]')?.textContent||'')"));
    check('spektrogram worker kullanır', await ev("document.body.dataset.specWorker === '1'"));
    const specGlFlag = await ev("document.body.dataset.specGL || ''");
    check('spektrogram WebGL/2D yolu bildirilir', specGlFlag === '1' || specGlFlag === '0', specGlFlag);
    await click('#audioDetail [data-pitch-track]');
    await waitFor("document.body.dataset.pitchTrack === '1'", 15000, 'perde izi hesaplansın');
    check('perde izi hesaplanır', await ev("document.querySelector('#audioDetail [data-pitch-track]')?.getAttribute('aria-pressed')==='true'"));
    const pitchPoints = Number(await ev("document.body.dataset.pitchPoints || '0'"));
    check('perde izi noktaları', pitchPoints > 0, String(pitchPoints));
    await shot('04e-f0');
    check(
      'spektrogramda benzerlik ölç düğmesi görünür',
      await ev("(()=>{const b=document.querySelector('#audioDetail [data-voice-embed-strip]');return !!b && b.getBoundingClientRect().width>0})()")
    );
    check(
      'spektrogramda konuşmacı önerisi düğmesi görünür',
      await ev("(()=>{const b=document.querySelector('#audioDetail [data-suggest-speakers-strip]');return !!b && b.getBoundingClientRect().width>0})()")
    );
    check(
      'spektrogram kalite seçici var',
      await ev("(()=>{const s=document.querySelector('#audioDetail [data-spec-quality]');return !!s && s.options.length===3})()")
    );
    check('spek ısı haritası önbellekli', await ev("!!document.querySelector('#audioDetail canvas.strip-spec-canvas')?.__specBase"));
    // v2.727 — Spek açıkken konuşmacı şeridi kapat/aç: tuval genişliği ortak
    // kalmalı; gizli tuval 200 px'e düşüp sonra yatayda şişmemeli.
    await click('#audioDetail [data-time-layer="speakers"]');
    await sleep(120);
    await click('#audioDetail [data-time-layer="speakers"]');
    await sleep(250);
    const layerWidths = await ev("(()=>{const c=document.querySelector('#audioDetail');const w=c.querySelector('canvas.wave-canvas');const t=c.querySelector('canvas.spk-timeline');const l=c.querySelector('.wave-layers').getBoundingClientRect().width;return {ww:w.width,tw:t.width,lw:Math.round(l)};})()");
    check('spek açıkken konuşmacı şeridi yatayda şişmez', Math.abs(layerWidths.tw - layerWidths.ww) <= 1 && Math.abs(layerWidths.tw - layerWidths.lw) <= 1, JSON.stringify(layerWidths));
    await click('#audioDetail [data-time-layer="spec"]');
    await sleep(200);
    check('Spek kapatılır', await ev("document.querySelector('#audioDetail canvas.strip-spec-canvas').hidden"));
    check('Ölçümlerde spektrogram tekrarı yok', await ev("!document.querySelector('#audioDetail [data-spec]') && !document.querySelector('#audioDetail .spec-wrap')"));

    // v2.727 — Sürüklenebilir zaman ekseni: klavyeden End/Home + çift tık.
    const layersH0 = await ev("document.querySelector('#audioDetail .wave-layers').getBoundingClientRect().height");
    await ev("(()=>{const r=document.querySelector('#audioDetail [data-timeline-resizer]');r.focus();r.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true}));})()");
    await sleep(350);
    const layersH1 = await ev("document.querySelector('#audioDetail .wave-layers').getBoundingClientRect().height");
    check('zaman ekseni büyütülür', layersH1 > layersH0 + 20, `${layersH0} → ${layersH1}`);
    check('tutamaç değeri güncellenir', (await ev("Number(document.querySelector('#audioDetail [data-timeline-resizer]').getAttribute('aria-valuenow'))")) >= 300);
    await ev("document.querySelector('#audioDetail [data-timeline-resizer]').dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))");
    await sleep(350);
    const layersH2 = await ev("document.querySelector('#audioDetail .wave-layers').getBoundingClientRect().height");
    check('zaman ekseni geri küçülür', Math.abs(layersH2 - layersH0) <= 2, `${layersH1} → ${layersH2}`);

    // v2.874 — Sınır modu görünümü sabitler. İmleç takibi panel KAPALI iken
    // ölçülür; panel aşağıda yeniden açılır.
    await click('#audioDetail [data-open-boundary]');
    await sleep(150);
    check('sınır modu kapanınca takip serbest', await ev("document.querySelector('#audioDetail [data-boundary-panel]')?.hidden === true"));

    // v2.729 — Zoom + çal: yumuşak imleç takibi görünümü kaydırır.
    // Önce sıfırla: önceki testlerden kalan zoom, iki tıklamanın spanını
    // belirsiz yapıyor ve takip eşiği bazen aşılmıyordu.
    await ev("document.querySelector('#audioDetail [data-tl-zoom=\"0\"]')?.click()");
    await sleep(150);
    await ev("document.querySelector('#audioDetail [data-tl-zoom=\"1\"]').click()");
    await sleep(120);
    await ev("document.querySelector('#audioDetail [data-tl-zoom=\"1\"]').click()");
    await sleep(200);
    const tlA0 = await ev("Number(document.querySelector('#audioDetail canvas.wave-canvas').dataset.tlA)");
    const tlB0 = await ev("Number(document.querySelector('#audioDetail canvas.wave-canvas').dataset.tlB)");
    // Span kısa olabilir; sabit 0,4 sn bazen görünümün başına düşürüp takip
    // eşiğinin (%65) altında kalıyordu. Spanın %10'u kadar geriden başlat.
    const tlMargin = Math.max(0.05, (tlB0 - tlA0) * 0.1);
    await ev(`(()=>{const p=document.querySelector('#audioDetail .audio-card audio');if(p.__segStop)p.__segStop.stopAt=null;p.currentTime=Math.max(0, ${tlB0}-${tlMargin});p.play();})()`);
    await waitFor("!document.querySelector('#audioDetail .audio-card audio')?.paused", 5000, 'imleç takibi çalsın');
    await sleep(1200);
    const tlA1 = await ev("Number(document.querySelector('#audioDetail canvas.wave-canvas').dataset.tlA)");
    check('imleç takibi görünümü kaydırır', tlA1 > tlA0 + 0.1, `${tlA0} → ${tlA1}`);
    await ev("document.querySelector('#audioDetail .audio-card audio').pause()");
    await ev("document.querySelector('#audioDetail [data-tl-zoom=\"0\"]').click()");
    await sleep(150);

    // v2.874 — Sınır paneli yeniden açılır (kapanma ve takip kontrolleri).
    await click('#audioDetail [data-open-boundary]');
    await sleep(150);
    check('sınır paneli yeniden açılır', await ev("document.querySelector('#audioDetail [data-boundary-panel]')?.hidden === false"));

    // v2.725 — Sınır paneli açıkken hassas ayar görünür; kapanınca gizlenir.
    // `auto-follow` yalnız otomatik bölüm geçişinde eklenir.
    check('sınır paneli açık', await ev("document.querySelector('#audioDetail [data-boundary-panel]')?.hidden === false"));
    await click('#audioDetail [data-open-boundary]');
    await sleep(150);
    check('sınır paneli kapanır', await ev("document.querySelector('#audioDetail [data-boundary-panel]')?.hidden === true"));
    check(
      'canlı vurgu araç çubuğunu soluklaştırmaz',
      await ev("document.body.classList.contains('follow-on') && !document.body.classList.contains('auto-follow')")
    );
    await click('#audioDetail [data-follow-mode="autoAdvance"]');
    check('otomatik geçiş auto-follow ekler', await ev("document.body.classList.contains('auto-follow')"));
    await click('#audioDetail [data-follow-mode="autoAdvance"]');
    check('otomatik geçiş kapanınca auto-follow kalkar', await ev("!document.body.classList.contains('auto-follow')"));

    // v2.702 — Klavye modları: Oku mutasyon tuşlarını kapatır; İncele karar
    // tuşlarını açar; Düzenle metne odaklanır.
    check('klavye modu varsayılan Serbest', await ev("document.querySelector('#audioDetail [data-kb-mode]')?.value === 'free'"));
    await fill('#audioDetail [data-kb-mode]', 'read');
    await ev("document.querySelector('.seg-item.is-active').focus()");
    const revBeforeKey = await ev("document.querySelector('#segmentPanelBody select[data-key=\"review\"]')?.value");
    await send('Input.dispatchKeyEvent', { type: 'keyDown', windowsVirtualKeyCode: 49, nativeVirtualKeyCode: 49, key: '1', code: 'Digit1', text: '1' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 49, nativeVirtualKeyCode: 49, key: '1', code: 'Digit1' });
    await sleep(250);
    check('Oku modunda karar tuşu çalışmaz', (await ev("document.querySelector('#segmentPanelBody select[data-key=\"review\"]')?.value")) === revBeforeKey);
    await fill('#audioDetail [data-kb-mode]', 'review');
    await ev("document.querySelector('.seg-item.is-active').focus()");
    await send('Input.dispatchKeyEvent', { type: 'keyDown', windowsVirtualKeyCode: 50, nativeVirtualKeyCode: 50, key: '2', code: 'Digit2', text: '2' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 50, nativeVirtualKeyCode: 50, key: '2', code: 'Digit2' });
    await sleep(300);
    check('İncele modunda karar tuşu çalışır', (await ev("document.querySelector('#segmentPanelBody select[data-key=\"review\"]')?.value")) === 'inaudible');
    await fill('#segmentPanelBody select[data-key="review"]', 'approved');
    await sleep(200);
    await fill('#audioDetail [data-kb-mode]', 'edit');
    check('Düzenle modu metne odaklanır', await ev("document.activeElement?.tagName === 'TEXTAREA'"));
    await fill('#audioDetail [data-kb-mode]', 'free');

    // v2.615 — Bölüm sonunda hassas durdurma: `timeupdate` ~4 Hz iken son
    // 100–250 ms geçilebiliyordu. rAF denetimi hedefte durdurmalı.
    const origTimes = await ev(`(()=>{const a=document.querySelector('#audioDetail [data-key="start"]');const b=document.querySelector('#segmentPanelBody [data-key="end"]');return {start:a?.value||'',end:b?.value||''};})()`);
    if (origTimes.start && origTimes.end) {
      const setTime = async (key, val) =>
        ev(`(()=>{const e=document.querySelector('#audioDetail [data-key="${key}"]');if(!e)return false;e.value='${val}';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('focusout',{bubbles:true}));return true;})()`);
      await setTime('start', '00:00:00.000');
      await setTime('end', '00:00:01.000');
      await click('#audioDetail [data-play-active]');
      await waitFor("!document.querySelector('#view-audio .audio-card audio')?.paused", 5000, 'bölüm çalsın');
      await sleep(1600);
      const stopped = await ev("(()=>{const a=document.querySelector('#view-audio .audio-card audio');return {paused:a?.paused, t:a?.currentTime};})()");
      check('bölüm sonunda hassas durur', stopped.paused === true, JSON.stringify(stopped));
      check('bitiş noktası aşılmaz (≤1,05 sn)', Number(stopped.t) <= 1.05, String(stopped.t));
      await setTime('end', origTimes.end);
      await setTime('start', origTimes.start);
    }

    // v2.611 — Detay odağı: panel tam ekran; Esc/düğme ile çıkar.
    check('detay odak düğmesi var', await ev("!!document.querySelector('[data-detail-focus]')"));
    await click('[data-detail-focus]');
    await sleep(350);
    check('detay odağı açılır', await ev("document.body.classList.contains('detail-focus')"));
    check(
      'detay paneli tam yükseklik',
      await ev("(()=>{const d=document.querySelector('#view-audio > .detail-panel');return !!d && Math.abs(d.getBoundingClientRect().height-innerHeight)<=2})()")
    );
    check('detay odağında sol liste gizli', await ev("(()=>{const p=document.querySelector('#reviewRecordsPanel');return !p || p.getBoundingClientRect().height===0})()"));

    // v2.616 — Detay odağında etiket/gözlem menüleri tıklanabilir olmalı.
    // Backdrop `#view-audio` dışında kalınca odak modunda (z-index 30) menüyü
    // örtüyordu; elementFromPoint backdrop döndürüyordu.
    await click('#segmentPanelBody [data-quick-menu]');
    await waitFor("!!document.querySelector('#segmentPanelBody .sd-quick-menu:not([hidden])')", 4000, 'etiket menüsü açılsın');
    const quickHit = await ev("(()=>{const m=document.querySelector('#segmentPanelBody .sd-quick-menu:not([hidden])');if(!m)return 'yok';const r=m.getBoundingClientRect();const el=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(28,r.height/2));return el&&el.closest('.sd-quick-menu')?'menü':(el?el.tagName+'.'+(el.className||''):'yok');})()");
    check('odakta etiket menüsü tıklanabilir', quickHit === 'menü', quickHit);
    await click('#segmentPanelBody [data-quick-menu]');
    await sleep(120);
    check('etiket menüsü kapanır', await ev("!document.querySelector('#segmentPanelBody .sd-quick-menu:not([hidden])')"));

    const obsSummary = await ev("!!document.querySelector('#segmentPanelBody .sd-obs-menu > summary')");
    if (obsSummary) {
      await click('#segmentPanelBody .sd-obs-menu > summary');
      await waitFor("!!document.querySelector('#segmentPanelBody .sd-obs-menu[open] .sd-obs')", 4000, 'gözlem paneli açılsın');
      const obsHit = await ev("(()=>{const m=document.querySelector('#segmentPanelBody .sd-obs-menu[open] .sd-obs');if(!m)return 'yok';const r=m.getBoundingClientRect();const el=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(28,r.height/2));return el?(el.closest('.sd-obs')?'gözlem':'backdrop/başka'):'yok';})()");
      check('odakta gözlem paneli tıklanabilir', obsHit === 'gözlem', obsHit);
      const obsBefore = await ev("(()=>{const b=document.querySelector('#segmentPanelBody .sd-obs-menu[open] .obs-btn');return b?b.classList.contains('on'):null;})()");
      if (obsBefore !== null) {
        await click('#segmentPanelBody .sd-obs-menu[open] .obs-btn');
        const obsAfter = await ev("(()=>{const b=document.querySelector('#segmentPanelBody .sd-obs-menu[open] .obs-btn');return b?b.classList.contains('on'):null;})()");
        check('odakta gözlem işaretlenir', obsAfter !== obsBefore, `${obsBefore} → ${obsAfter}`);
        await click('#segmentPanelBody .sd-obs-menu[open] .obs-btn');
      }
      await click('#segmentPanelBody .sd-obs-menu > summary');
      await sleep(120);
      check('gözlem paneli kapanır', await ev("!document.querySelector('#segmentPanelBody .sd-obs-menu[open]')"));
    }
    await click('[data-detail-focus]');
    await sleep(250);
    check('detay odağı kapanır', !(await ev("document.body.classList.contains('detail-focus')")));

    // v2.612 — Konuşmacı zaman çizelgesi: tıkla → konum.
    const tlBox = await ev("(()=>{const t=document.querySelector('#view-audio canvas.spk-timeline');if(!t)return null;const r=t.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}})()");
    if (tlBox && tlBox.w > 0) {
      const mx = tlBox.x + tlBox.w * 0.5;
      const my = tlBox.y + tlBox.h / 2;
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: mx, y: my, button: 'left', buttons: 1, clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: mx, y: my, button: 'left', buttons: 0, clickCount: 1 });
      await sleep(700);
      check('zaman çizelgesi tıklaması konum değiştirir', await ev("document.querySelector('#view-audio .audio-card audio').currentTime>0"));
      await ev("document.querySelector('#view-audio .audio-card audio').pause()");
    }
    // Varsayılan görünüm (sınır paneli kapalı) ekran görüntüsüne girsin.
    if (await ev("document.querySelector('#audioDetail [data-boundary-panel]')?.hidden === false")) {
      await click('#audioDetail [data-open-boundary]');
      await sleep(150);
    }
    await shot('05-inceleme-onay');

    // ---- 4. Rapor ----------------------------------------------------------
    await click('[data-view="report"]');
    await waitFor("document.body.dataset.view==='report'", 6000, 'Rapor görünümü');
    check('Rapor kapısı açık (gerekçe paneli yok)', (await ev("document.querySelectorAll('#reportPreview .view-gate-panel').length")) === 0);
    check('Rapor önizlemesi dolu', (await txt('#reportPreview')).length > 200);
    // v2.763 — Rapor gövdesinde "bekliyor/yeniden dinlenecek" YER ALMAZ.
    check(
      'raporda ara durum dili yok',
      await ev("!/(yeniden dinlenmesi gerekmektedir|inceleme beklemektedir|otomatik çözümleme taslağı)/.test(document.querySelector('#reportPreview').textContent)")
    );

    // v2.629 — Mükerrer tablosu: GRUP sütunu, birincil + kopya satırı, özet.
    const dupTbl = await ev(`(() => {
      const t=[...document.querySelectorAll('#reportPreview table')].find(x=>x.querySelector('th')?.textContent.trim()==='GRUP');
      if(!t) return null;
      const trs=[...t.querySelectorAll('tr')];
      return { headers:[...trs[0].querySelectorAll('th')].map(x=>x.textContent.trim()), rows:trs.slice(1).map(r=>[...r.querySelectorAll('td')].map(c=>c.textContent.trim())) };
    })()`);
    // v2.673 — Aynı ad + SHA-256 paket girdisi materyal olarak zaten varsa
    // raporda ikinci satır/grup açmaz. Aynı dosyanın iki kez yüklenmesi artık
    // "mükerrer grup" üretmez; liste bilgi kutusu yine görünür.
    check('mükerrer tablosu varsa GRUP sütunu', !dupTbl || dupTbl.headers.join('|') === 'GRUP|DOSYA|SHA-256|DAYANAK', JSON.stringify(dupTbl && dupTbl.headers));
    check('aynı adlı kopya grup açmaz', !dupTbl || dupTbl.rows.every((r) => r[3] === 'Birincil kayıt'), JSON.stringify(dupTbl && dupTbl.rows));
    check('mükerrer grup özeti yok', !/mükerrer grup ·/.test(await txt('#reportPreview')), '');
    await ev("(() => { const t=[...document.querySelectorAll('#reportPreview table')].find(x=>x.querySelector('th')?.textContent.trim()==='GRUP'); if (t) t.scrollIntoView({ block: 'center' }); return true; })()");
    await sleep(400);
    await shot('06d-mukerrer-tablo');
    // v2.618 — Tek durum rozeti + güvenli toplu aç/kapat.
    check('rapor durum sayacı açık/kapalı', /açık · \d+ kapalı/.test(await txt('#reportSkeletonCount')));
    check('hazır düzen listesi var', await ev("document.querySelectorAll('[data-report-preset-select] option').length === 3"));
    check('hazır düzen durum etiketi var', /Geçerli:/.test(await ev("document.querySelector('[data-report-preset-status]')?.textContent || ''")));
    check('Kontrol düğmesi var', /Kontrol/.test(await txt('#reportModeBtn')));
    check('bölüm durum rozeti var', await ev("document.querySelectorAll('#reportSections .rsec-status').length > 0"));
    // v2.681 — Bölüm listesi ÇEKMECE olarak açılır; liste kendi içinde kayar.
    await click('#reportOutlineBtn');
    check('bölüm çekmecesi açılır', await ev("document.querySelector('#reportSectionsBox')?.classList.contains('open')"));
    const sk = await ev(`(() => {
      const b=document.querySelector('#reportSectionsBox');
      const list=document.querySelector('#reportSections');
      const rows=document.querySelectorAll('#reportSections .rsec-row');
      const last=rows[rows.length-1];
      const cs=getComputedStyle(b);
      const bottom=list.getBoundingClientRect().bottom;
      const before=last?last.getBoundingClientRect().bottom:0;
      list.scrollTop = list.scrollHeight;
      const after=last?last.getBoundingClientRect().bottom:0;
      list.scrollTop = 0;
      return { pos:cs.position, ch:list.clientHeight, sh:list.scrollHeight, rows:rows.length, before:Math.round(before), after:Math.round(after), bottom:Math.round(bottom), vh:innerHeight };
    })()`);
    check('bölüm listesi çekmece (fixed)', sk.pos === 'fixed', sk.pos);
    check('bölüm listesi görünür alana sığar', sk.ch > 200 && sk.ch <= sk.vh, `${sk.ch} / ${sk.vh}`);
    check('bölüm listesi kendi içinde kayar', sk.sh > sk.ch + 2, `${sk.sh} > ${sk.ch}`);
    check('kaydırmadan son bölüm ekran dışında', sk.before > sk.bottom, `${sk.before} > ${sk.bottom}`);
    check('son bölüm kaydırınca görünür', sk.rows >= 20 && sk.after <= sk.bottom, `${sk.rows} satır · ${sk.after} ≤ ${sk.bottom}`);
    const beforeOpen = await ev("document.querySelectorAll('#reportSections input[data-report-section]:checked').length");
    await click('[data-report-sections-all="off"]');
    const sigChecked = await ev("document.querySelector('#reportSections input[data-report-section=\"signature\"]')?.checked === true");
    check('tümünü kapat: imza açık kalır', sigChecked);
    const afterOpen = await ev("document.querySelectorAll('#reportSections input[data-report-section]:checked').length");
    check('tümünü kapat: yalnız imza açık', afterOpen === 1, `${beforeOpen} → ${afterOpen}`);
    await click('[data-report-sections-all="on"]');
    await click('#reportSkeletonToggle');
    check('bölüm çekmecesi kapanır', await ev("!document.querySelector('#reportSectionsBox')?.classList.contains('open')"));
    // v2.682 — Tek çıktı: "Belgeler ve Teslim" penceresi; tek ZIP.
    check('tek teslim düğmesi var', await ev("!!document.querySelector('#deliveryOpenBtn')"));
    await click('#deliveryOpenBtn');
    check('teslim penceresi açılır', await ev("!!document.querySelector('#deliveryDialog')?.open"));
    check('teslim özeti kontrol sayısı taşır', /kontrol/.test(await ev("document.querySelector('#deliverySummary')?.textContent || ''")));
    check(
      'teslim kontrolü ekranda görünür',
      await ev("(() => { const r=document.querySelector('.delivery-check')?.getBoundingClientRect(); return !!r && r.top>=0 && r.bottom<=innerHeight; })()")
    );
    check(
      'teslim penceresi tek ZIP açıklaması taşır',
      /UDF \(UYAP\) ve DOCX \(Word kopyası\)/.test(await ev("document.querySelector('#deliveryDialog')?.textContent || ''"))
    );
    check(
      'teslim penceresi belge seti + alındı + kontrol taşır',
      await ev(
        "!!document.querySelector('#deliveryDialog #deliveryDocs') && !!document.querySelector('#deliveryDialog #deliveryZipBtn') && !!document.querySelector('#deliveryDialog #uyapAt') && !!document.querySelector('#deliveryDialog #deliveryChecklist')"
      )
    );
    await click('#closeDelivery');
    check('teslim penceresi kapanır', await ev("!document.querySelector('#deliveryDialog')?.open"));
    // v2.620/v2.626 — Görünür önizleme çubuğu: Sürekli/Sayfalı + zoom + sayfa gezinme.
    check('önizleme çubuğu var', await ev("!!document.querySelector('.report-preview-bar')"));
    check('sığdır anahtarı kaldırıldı (v2.626)', await ev("!document.querySelector('#reportFitToggle2') && !document.querySelector('#reportFitToggle')"));
    check('yaklaşık sayfa sayısı görünür', /≈\d+ sayfa/.test(await txt('#reportPageCount2')));
    await click('[data-report-view="single"]');
    check('sayfalı görünüm', await ev("document.querySelector('#reportWorkspace')?.dataset.page === 'single'"));
    check('görünür sayfa gezinme', await ev("document.querySelector('#reportPreviewNav')?.hidden === false"));
    await click('#reportPageNext2');
    check('sayfa etiketi var', /^Sayfa \d+ \/ \d+$/.test(await txt('#reportPageLabel2')));
    await click('[data-report-view="continuous"]');
    check('sürekli görünüm', await ev("document.querySelector('#reportWorkspace')?.dataset.page === 'continuous'"));
    check('sürekli modda gezinme gizli', await ev("document.querySelector('#reportPreviewNav')?.hidden === true"));
    // v2.624 — Önizleme yakınlaştırma (%75–%200): düğme + klavye.
    check(
      'yakınlaştırma düğmeleri var',
      await ev("!!document.querySelector('#reportZoomIn') && !!document.querySelector('#reportZoomOut') && !!document.querySelector('#reportZoomReset')")
    );
    check('yakınlaştırma başlangıcı %100', (await txt('#reportZoomLabel')).trim() === '100%');
    const paperW100 = await ev("Math.round(document.querySelector('#reportPreview').getBoundingClientRect().width)");
    const paperH100 = await ev("Math.round(document.querySelector('#reportPreview').getBoundingClientRect().height)");
    const pages100 = Number((await txt('#reportPageCount2')).replace(/\D+/g, ''));
    check('yüzde 100: kâğıt pencereye sığar', await ev("(() => { const w=document.querySelector('#reportPageWindow'); const p=document.querySelector('#reportPreview'); return p.getBoundingClientRect().width <= w.clientWidth + 2 && w.scrollWidth <= w.clientWidth + 2; })()"));
    await click('#reportZoomIn');
    check('yakınlaştır: etiket %125', (await txt('#reportZoomLabel')).trim() === '125%');
    const paperW125 = await ev("Math.round(document.querySelector('#reportPreview').getBoundingClientRect().width)");
    check('yakınlaştır: kâğıt BÜYÜR (düzen sabit)', paperW125 > paperW100 + 8, `${paperW100} → ${paperW125}`);
    check('yakınlaştır: oran korunur (~1,25)', Math.abs(paperW125 - paperW100 * 1.25) <= 4, `${paperW100} → ${paperW125}`);
    const paperH125 = await ev("Math.round(document.querySelector('#reportPreview').getBoundingClientRect().height)");
    check('yakınlaştır: yükseklik de büyür', paperH125 > paperH100 + 8, `${paperH100} → ${paperH125}`);
    check('yakınlaştır: CSS zoom uygulanır', (await ev("getComputedStyle(document.querySelector('#reportPreview')).zoom")) === '1.25');
    // Tam genişlikte 125% sığabilir; yatay kaydırma 200%'de kanıtlanır.
    await click('#reportZoomIn');
    await click('#reportZoomIn');
    await click('#reportZoomIn');
    check(
      'yakınlaştır: yatay kaydırılır (kırpma yok)',
      await ev("(() => { const w=document.querySelector('#reportPageWindow'); return w.scrollWidth > w.clientWidth + 2; })()")
    );
    check('yakınlaştır: sayfa sayısı DEĞİŞMEZ (yeniden sarılmaz)', Number((await txt('#reportPageCount2')).replace(/\D+/g, '')) === pages100, await txt('#reportPageCount2'));
    check('yakınlaştır: yatay kaydırma ipucu görünür', await ev("document.querySelector('#reportZoomHint')?.hidden === false"));
    await click('#reportZoomOut');
    await click('#reportZoomOut');
    await click('#reportZoomOut');
    // Yazdırma ortamı ekran zoom'undan bağımsızdır (üç çıktı/print değişmez).
    await send('Emulation.setEmulatedMedia', { media: 'print' });
    const printZoom = await ev("getComputedStyle(document.querySelector('#reportPreview')).zoom");
    const printOverflow = await ev("getComputedStyle(document.querySelector('#reportPageWindow')).overflowX");
    await send('Emulation.setEmulatedMedia', { media: '' });
    check('yazdırmada zoom sıfır', printZoom === '1', printZoom);
    check('yazdırmada pencere kaydırmaz', printOverflow === 'visible', printOverflow);
    await shot('06a-rapor-zoom-125');
    await click('#reportZoomOut');
    await click('#reportZoomOut');
    check('uzaklaştır: etiket %75', (await txt('#reportZoomLabel')).trim() === '75%');
    check('uzaklaştır: kâğıt küçülür', (await ev("Math.round(document.querySelector('#reportPreview').getBoundingClientRect().width)")) < paperW100);
    check('en düşük adımda − pasif', await ev("document.querySelector('#reportZoomOut')?.disabled === true"));
    await click('#reportZoomReset');
    check('sıfırla: etiket %100', (await txt('#reportZoomLabel')).trim() === '100%');
    check(
      'sıfırla: kâğıt genişliği geri gelir',
      Math.abs((await ev("Math.round(document.querySelector('#reportPreview').getBoundingClientRect().width)")) - paperW100) <= 2
    );
    check('sıfırla: düğme pasif', await ev("document.querySelector('#reportZoomReset')?.disabled === true"));
    check('sıfırla: yatay kaydırma ipucu gizlenir', await ev("document.querySelector('#reportZoomHint')?.hidden === true"));
    // Sayfalı modda zoom: sayfa yüksekliği ve gezinme tutarlı kalmalı.
    await click('[data-report-view="single"]');
    await click('#reportZoomIn');
    check('sayfalı + zoom: sayfa etiketi', /^Sayfa 1 \/ \d+$/.test((await txt('#reportPageLabel2')).trim()), await txt('#reportPageLabel2'));
    check(
      'sayfalı + zoom: pencere yüksekliği A4 oranı',
      await ev("(() => { const w=document.querySelector('#reportPageWindow'); const p=document.querySelector('#reportPreview'); const r=p.getBoundingClientRect(); const ph=Math.round(r.width*(297/210)); return Math.abs(w.getBoundingClientRect().height-ph) <= 24; })()")
    );
    await click('[data-report-view="continuous"]');
    await click('#reportZoomReset');
    // Klavye: + / 0 (giriş alanı dışında).
    await ev("document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'+',bubbles:true})); true");
    await sleep(150);
    check('klavye + yakınlaştırır', (await txt('#reportZoomLabel')).trim() === '125%');
    await ev("document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'0',bubbles:true})); true");
    await sleep(150);
    check('klavye 0 sıfırlar', (await txt('#reportZoomLabel')).trim() === '100%');
    // Zoom görünüm değişiminde korunur (aygıt tercihi).
    await click('#reportZoomIn');
    await click('[data-view="process"]');
    await waitFor("document.body.dataset.view==='process'", 5000, 'Süreç görünümü (zoom)');
    await click('[data-view="report"]');
    await waitFor("document.body.dataset.view==='report'", 5000, 'Rapor görünümü (zoom)');
    check('zoom görünüm değişiminde korunur', (await txt('#reportZoomLabel')).trim() === '125%');
    await click('#reportZoomReset');
    check('zoom sıfırlandı (temiz başlangıç)', (await txt('#reportZoomLabel')).trim() === '100%');
    // v2.625 — Üst yazı AYNI zoom'u paylaşır; çubuk ETKİN belgeye bağlıdır.
    await click('#reportDocs [data-report-doc="letter"]');
    await sleep(700);
    // v2.942 — Üst yazı tarihi rapor tarihini izler (paket ertesi gün açılsa da).
    const letterDateVal = await ev("document.querySelector('#letterFields input[data-letter-field=\"date\"]')?.value || ''");
    const reportDateVal = await ev("document.querySelector('#reportDate')?.value || ''");
    check(
      'üst yazı tarihi rapor tarihini izler',
      !!reportDateVal && letterDateVal === reportDateVal,
      `rapor=${reportDateVal} üst=${letterDateVal}`
    );
    check('üst yazı: önizleme çubuğu görünür', await ev("(() => { const b=document.querySelector('.report-preview-bar'); return !!b && b.getBoundingClientRect().height>0; })()"));
    check('üst yazı: rapor görünüm anahtarı gizli', await ev("document.querySelector('.report-view-toggle')?.hidden === true"));
    check('üst yazı: sayfa sayısı üst yazıya ait', /≈\d+ sayfa/.test(await txt('#reportPageCount2')), await txt('#reportPageCount2'));
    // v2.680 — Üst yazıda tek çıktı düğmesi; çıktılar raporla aynı pencerede.
    check('üst yazı: teslim düğmesi aynı yerde', await ev("!!document.querySelector('#deliveryOpenBtn')?.offsetParent && !document.querySelector('#letterOutputBtn')"));
    await click('#deliveryOpenBtn');
    check('üst yazı: tek teslim penceresi', await ev("!!document.querySelector('#deliveryDialog')?.open"));
    await click('#closeDelivery');
    const letterW0 = await ev("Math.round(document.querySelector('#letterPreview').getBoundingClientRect().width)");
    const letterPages0 = Number((await txt('#reportPageCount2')).replace(/\D+/g, ''));
    const letterWinSpan = await ev("(() => { const w=document.querySelector('#letterWindow'); const s=document.querySelector('.report-stage'); return { ww:w.clientWidth, sw:s.clientWidth }; })()");
    check('üst yazı: pencere sahaya yayılır (dar kutu yok)', letterWinSpan.ww >= letterWinSpan.sw - 2, JSON.stringify(letterWinSpan));
    await click('#reportZoomIn');
    check('üst yazı: yakınlaştırma %125', (await txt('#reportZoomLabel')).trim() === '125%');
    check('üst yazı: CSS zoom uygulanır', (await ev("getComputedStyle(document.querySelector('#letterPreview')).zoom")) === '1.25');
    const letterW1 = await ev("Math.round(document.querySelector('#letterPreview').getBoundingClientRect().width)");
    check('üst yazı: kâğıt BÜYÜR (düzen sabit)', letterW1 > letterW0 + 8, `${letterW0} → ${letterW1}`);
    check('üst yazı: oran korunur (~1,25)', Math.abs(letterW1 - letterW0 * 1.25) <= 4, `${letterW0} → ${letterW1}`);
    check('üst yazı: sayfa sayısı DEĞİŞMEZ', Number((await txt('#reportPageCount2')).replace(/\D+/g, '')) === letterPages0, await txt('#reportPageCount2'));
    check('üst yazı: sayfa yatay taşmaz', await ev("document.documentElement.scrollWidth <= innerWidth + 1"));
    await shot('06c-ustyazi-zoom-125');
    // Daralan sahada üst yazı taban genişliği yeniden hesaplanır.
    await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 768, deviceScaleFactor: 1, mobile: false });
    await sleep(500);
    const letterW1024 = await ev("Math.round(document.querySelector('#letterPreview').getBoundingClientRect().width)");
    check('üst yazı: yeniden boyutlanınca yeniden ölçülür', letterW1024 <= 1200 && letterW1024 > 320, String(letterW1024));
    check('üst yazı: yeniden boyutlanınca taşmaz', await ev("document.documentElement.scrollWidth <= innerWidth + 1"));
    check('üst yazı: gezinme gizli kalır', await ev("document.querySelector('#reportPreviewNav')?.hidden === true"));
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(500);
    // %200'de kâğıt sahaya sığmaz: kendi penceresinde yatay kaydırılır.
    await click('#reportZoomIn');
    await click('#reportZoomIn');
    await click('#reportZoomIn');
    check('üst yazı: %200', (await txt('#reportZoomLabel')).trim() === '200%');
    check(
      'üst yazı: %200 yatay kaydırılır (kırpma yok)',
      await ev("(() => { const w=document.querySelector('#letterWindow'); return w.scrollWidth > w.clientWidth + 2; })()")
    );
    await click('#reportDocs [data-report-doc="report"]');
    await sleep(700);
    check('rapor: zoom üst yazıdan devralınır', (await txt('#reportZoomLabel')).trim() === '200%');
    check('rapor: görünüm anahtarı geri gelir', await ev("document.querySelector('.report-view-toggle')?.hidden === false"));
    await click('#reportZoomReset');
    check('zoom sıfırlandı (ortak tercih)', (await txt('#reportZoomLabel')).trim() === '100%');
    // v2.679 — Satır başına tek "⋯" menüsü; eski ↑/↓/Düzenle düğmeleri yok.
    check('bölüm satırı ⋯ menüsü taşır', await ev("document.querySelectorAll('#reportSections .rsec-more').length >= 20 && !document.querySelector('#reportSections .rsec-mv')"));
    check('tek kontrol düğmesi', await ev("!!document.querySelector('#reportModeBtn') && !document.querySelector('#reportModes') && !document.querySelector('#reportCheckChip')"));
    // v2.621 — Bölüm düzenleyici: Durum / İçerik / Tablolar.
    await click('#reportOutlineBtn');
    await click('#reportSections [data-report-edit]');
    await waitFor("document.querySelector('#reportSectionEditor')?.classList.contains('open')", 4000, 'bölüm düzenleyici açılsın');
    // v2.679 — Düzenleyici MODAL DEĞİL: rapor kaydırılabilir kalır.
    check(
      'bölüm düzenleyici modal değil',
      await ev("document.querySelector('#reportDrawerBackdrop')?.hidden === true && getComputedStyle(document.querySelector('#view-report')).overflowY === 'auto'")
    );
    const rseSections = await ev("Array.from(document.querySelectorAll('#reportSectionEditorFields .rse-section > summary')).map(e=>e.textContent.trim()).join('|')");
    check('bölüm düzenleyici bölümleri', /Durum/.test(rseSections) && /İçerik/.test(rseSections), rseSections);
    check('bölüm durum satırı', await ev("!!document.querySelector('#reportSectionEditorFields .rse-status-line')"));
    await click('#reportSectionEditorFields [data-rse-close]');
    await sleep(120);
    check('bölüm düzenleyici kapanır', await ev("!document.querySelector('#reportSectionEditor')?.classList.contains('open')"));
    // v2.622 — Belge araçları menüsü + kontrol modu kilidi.
    await click('#reportOutlineBtn');
    check('belge araçları menüsü var', await ev("!!document.querySelector('#reportTools')"));
    await click('#reportTools > summary');
    check('belge araçları üç eylem', await ev("!!document.querySelector('#reportTools [data-report-drafts]') && !!document.querySelector('#reportTools [data-report-sade-inv]') && !!document.querySelector('#reportTools [data-report-review-copy]')"));
    check('hazır düzen uygula/varsayılan var', await ev("!!document.querySelector('#reportTools [data-report-preset-apply]') && !!document.querySelector('#reportTools [data-report-preset-reset]')"));
    await ev("document.querySelector('#reportTools').open = false; true");
    await click('#reportModeBtn');
    check('kontrol modu açılır', await ev("document.querySelector('#reportWorkspace')?.dataset.mode === 'check'"));
    check('kontrol modu notu görünür', await ev("document.querySelector('#reportModeNote')?.hidden === false"));
    const cbBefore = await ev("document.querySelector('#reportSections input[data-report-section]')?.checked");
    await click('#reportSections input[data-report-section]');
    const cbAfter = await ev("document.querySelector('#reportSections input[data-report-section]')?.checked");
    check('kontrol modunda yapı kilitli', cbBefore === cbAfter, `${cbBefore} → ${cbAfter}`);
    await click('#reportModeBtn');
    check('düzenleme moduna dönülür', await ev("document.querySelector('#reportWorkspace')?.dataset.mode === 'edit'"));
    check('kontrol modu notu gizlenir', await ev("document.querySelector('#reportModeNote')?.hidden === true"));
    // v2.623 — Belge yapısı: Üst yazı → EK-1 → EK-2…
    await click('#reportStructureBtn');
    await waitFor("document.querySelector('#reportStructureDialog')?.open === true", 4000, 'belge yapısı açılsın');
    check('belge yapısı EK-1 gösterir', /EK-1/.test(await txt('#reportStructureDialog')));
    check('belge yapısı üst yazı gösterir', /ÜST YAZI/.test(await txt('#reportStructureDialog')));
    await click('#reportStructureDialog [data-structure-close]');
    await sleep(120);
    check('belge yapısı kapanır', await ev("document.querySelector('#reportStructureDialog')?.open !== true"));
    await shot('06-rapor');

    // Dar ekranda sayfa taşmaz (kırpma yasak; sığmayan öğe sarar).
    await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 1, mobile: false });
    await sleep(350);
    const narrow = await ev("(()=>({belge:document.documentElement.scrollWidth, ekran:innerWidth}))()");
    check('360 px: rapor taşmaz', narrow.belge <= narrow.ekran + 1, JSON.stringify(narrow));
    const fitNarrow = await ev("(()=>{const p=document.querySelector('#reportPreview');const s=document.querySelector('.report-stage');const cs=getComputedStyle(p);let widest=null;p.querySelectorAll('*').forEach(el=>{const r=el.getBoundingClientRect();if(!widest||r.width>widest.w)widest={tag:el.tagName,cls:String(el.className||'').slice(0,40),w:Math.round(r.width)};});return {pw:Math.round(p.getBoundingClientRect().width),sw:Math.round(s.getBoundingClientRect().width),ps:p.scrollWidth,pc:p.clientWidth,mw:cs.maxWidth,cw:cs.width,disp:cs.display,minw:cs.minWidth,widest};})()");
    check('360 px: kâğıt sahaya sığar', fitNarrow.pw <= fitNarrow.sw + 1, JSON.stringify(fitNarrow));
    check('360 px: kâğıt içi yatay taşma yok', fitNarrow.ps <= fitNarrow.pc + 2, JSON.stringify(fitNarrow));
    await shot('06b-rapor-360');
    // v2.699 — Dar ekranda Inspector alt sayfa olur; yatay taşma olmaz.
    await click('[data-view="review"]');
    await waitFor("document.body.dataset.view==='review'", 6000, 'İnceleme görünümü');
    await click('#audioDetail [data-inspector-toggle]');
    await waitFor("!!document.querySelector('#audioDetail .audio-inspector:not([hidden])')", 4000, 'mobil Inspector');
    const mobInsp = await ev("(()=>{const d=document.querySelector('#audioDetail .audio-inspector');const r=d.getBoundingClientRect();return {left:Math.round(r.left),right:Math.round(r.right),bottom:Math.round(r.bottom),w:Math.round(r.width),h:Math.round(r.height),iw:innerWidth,ih:innerHeight,sw:d.scrollWidth,cw:d.clientWidth};})()");
    check(
      '360 px: Inspector alt sayfa',
      Math.abs(mobInsp.left) <= 1 && Math.abs(mobInsp.right - mobInsp.iw) <= 1 && Math.abs(mobInsp.bottom - mobInsp.ih) <= 1,
      JSON.stringify(mobInsp)
    );
    check('360 px: Inspector yatay taşmaz', mobInsp.sw <= mobInsp.cw + 2, JSON.stringify(mobInsp));
    await shot('06c-inspector-360');
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await sleep(200);
    check('360 px: Inspector kapanır', await ev("!document.querySelector('#audioDetail .audio-inspector:not([hidden])')"));
    // v2.703 — Mobil mini oynatıcı: zaman ve ilerleme görünür.
    const mini = await ev("(()=>{const b=document.querySelector('#audioDetail [data-narrow-bar]');const t=b?.querySelector('[data-narrow-time]');const p=b?.querySelector('[data-narrow-progress]');const r=b?.getBoundingClientRect();return {shown:!!b&&r.height>0,time:t?.textContent||'',pw:p?p.style.width:''};})()");
    check('360 px: mini oynatıcı görünür', mini.shown, JSON.stringify(mini));
    check('360 px: mini oynatıcı zamanı', /^\d+:\d\d \/ \d+:\d\d$/.test(mini.time), mini.time);
    await ev("(()=>{const a=document.querySelector('#view-audio .audio-card audio');if(!a)return false;a.currentTime=Math.min(1,(a.duration||2)/2);a.dispatchEvent(new Event('timeupdate'));return true;})()");
    await sleep(200);
    check('360 px: mini ilerleme dolar', parseFloat((await ev("document.querySelector('#audioDetail [data-narrow-progress]')?.style.width")) || '0') > 0);
    await shot('06d-mini-360');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(250);

    // ---- 5. Teslim hazırlığı ----------------------------------------------
    const due = await txt('#reportDueChip');
    check('Teslim çipi görünür', due.length > 0);
    await click('#deliveryOpenBtn');
    const zipDisabled = await ev("!!document.querySelector('#deliveryZipBtn')?.disabled");
    const zipTitle = await ev("document.querySelector('#deliveryZipBtn')?.title || ''");
    check('Çıktı kapalıysa nedeni yazılı', !zipDisabled || String(zipTitle).length > 0, `kapalı: ${zipDisabled}`);
    const dlScope = await ev(`(() => {
      const h = document.querySelector('#deliveryChecklist');
      return {
        scope: !!h.querySelector('.dl-scope-note'),
        content: !!h.querySelector('details.dl-content-summary'),
        contentOpen: h.querySelector('details.dl-content-summary')?.open === true,
        packageTitle: h.querySelector('.dl-group-title')?.textContent || '',
        reportBtn: !!h.querySelector('[data-delivery-check]')
      };
    })()`);
    check('teslim listesi paket/içerik ayrımını gösterir', dlScope.scope && dlScope.content && !dlScope.contentOpen && /Teslim paketi/.test(dlScope.packageTitle) && dlScope.reportBtn, JSON.stringify(dlScope));
    await click('#closeDelivery');
    await shot('07-teslim');

    // ---- Süreç haritası: "ŞİMDİ" kartı -------------------------------------
    await click('[data-view="process"]');
    await waitFor("document.body.dataset.view==='process'", 6000, 'Süreç görünümü');
    const heroTitle = await txt('#processHero .pm-hero-title');
    check('süreç "ŞİMDİ" kartı başlıklı', heroTitle.length > 0);
    check('süreç kartı yalnız bağlantı verir', (await ev("document.querySelectorAll('#processHero [data-flow-target]').length")) === 0);
    check('süreç kartı hedef görünüm taşır', await ev("!!document.querySelector('#processHero [data-next-view]')"));
    check('sayfa başlığı kartı hiçbir görünümde yok', (await ev("document.querySelectorAll('.next-step, .next-step-host').length")) === 0);
    await shot('08-surec');
    // v2.704 — Yardım güncel kısayolları ve modları anlatır.
    await click('#helpBtn');
    await waitFor("document.querySelector('#helpDialog')?.open === true", 4000, 'yardım penceresi');
    const helpText = await txt('#helpDialog');
    check('yardımda Inspector kısayolu', /Inspector/.test(helpText) && /<b>I<\/b>/.test(await ev("document.querySelector('#helpDialog').innerHTML")));
    check('yardımda klavye modları', /Klavye modu/.test(helpText) && /Oku/.test(helpText) && /İncele/.test(helpText));
    check('yardımda zaman katmanları', /Spek/.test(helpText) && /Konuşmacı/.test(helpText));
    await ev("document.querySelector('#helpDialog')?.close()");
    await sleep(150);

    // v2.528 — Bakanlık yazıları diyaloğu açılır ve dört sekmeyi taşır.
    await click('[data-view="case"]');
    await waitFor("document.body.dataset.view==='case'", 5000, 'Dosya');
    await click('#lettersBtn');
    await waitFor("!!document.querySelector('#lettersDialog[open]')", 5000, 'Yazılar merkezi');
    check('yazılar merkezi 10 satır', (await ev("document.querySelectorAll('#lettersDialog .letter-row').length")) === 10);
    check('yazılar merkezi Bakanlık yazıları', (await ev("document.querySelectorAll('#lettersDialog [data-compliance-open]').length")) === 7);
    await click('#lettersDialog [data-compliance-open="extension"]');
    await waitFor("!!document.querySelector('#complianceDialog[open]')", 5000, 'Bakanlık yazıları');
    check('bakanlık yazıları yedi sekme', (await ev("document.querySelectorAll('#complianceDialog [data-compliance-tab]').length")) === 7);
    check('bakanlık yazısı alanı var', await ev("!!document.querySelector('#complianceDialog [data-compliance-field]')"));
    await click('#compliancePreviewBtn');
    await waitFor("!document.querySelector('#complianceMissing').hidden", 5000, 'eksik alan kutusu');
    const missText = await txt('#complianceMissing');
    check('eksik yazı alanı ayrı bildirilir', /Gerekçe/.test(missText), missText);
    check('dolu künye eksik sayılmaz', !/Mahkeme|Dosya numarası|Bilirkişi adı/.test(missText), missText);
    await click('#closeCompliance');
    await waitFor("!document.querySelector('#complianceDialog[open]')", 5000, 'Bakanlık yazıları kapansın');
    await click('#closeLetters');
    await waitFor("!document.querySelector('#lettersDialog[open]')", 5000, 'Yazılar merkezi kapansın');

    // ---- v2.538 — İkon seti ve dokunma ipucu ----------------------------
    await click('[data-view="case"]');
    await waitFor("document.body.dataset.view==='case'", 5000, 'ikon: Dosya');
    await click('[data-case-section="case-sec-7"]');
    await waitFor("!document.querySelector('[data-case-sec=\"case-sec-7\"]')?.hidden", 5000, 'ikon: Kapsam');
    check(
      'ray ikonları SVG',
      await ev(
        "document.querySelectorAll('#railNav .nav-item .nav-icon svg').length === document.querySelectorAll('#railNav .nav-item').length"
      )
    );
    check('ray ikonlarında metin glif yok', await ev("[...document.querySelectorAll('#railNav .nav-icon')].every((e) => !e.textContent.trim())"));
    check('ray araç ikonları SVG', await ev("document.querySelectorAll('.rail-bottom .rail-btn svg').length === 6"));
    // v2.853 — İş yükü sayfası kendi içinde KAYAR (alt kısmı erişilebilir).
    await click('[data-view="workload"]');
    await waitFor("document.body.dataset.view==='workload'", 5000, 'iş yükü görünümü');
    check(
      'iş yükü sayfası kaydırılabilir',
      await ev("getComputedStyle(document.querySelector('#view-workload')).overflowY === 'auto'")
    );
    await click('[data-view="case"]');
    await waitFor("document.body.dataset.view==='case'", 5000, 'dosya görünümüne dön');
    const infoSel = '#view-case .info-i[data-tip]';
    check('bilgi ipucu görünür', await ev(`(() => { const e = [...document.querySelectorAll('${infoSel}')].find((x) => x.getBoundingClientRect().width > 0); return !!e; })()`));
    await ev(`[...document.querySelectorAll('${infoSel}')].find((x) => x.getBoundingClientRect().width > 0)?.click()`);
    check('bilgi ipucu tıklamayla açılır', await ev(`!!document.querySelector('#view-case .info-i.is-open')`));
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await sleep(200);
    check('bilgi ipucu Esc ile kapanır', await ev(`!document.querySelector('#view-case .info-i.is-open')`));

    // ---- v2.546 — Bakanlık usul kontrolü --------------------------------
    await click('[data-view="report"]');
    await waitFor("document.body.dataset.view==='report'", 5000, 'Bakanlık kontrolü');
    await sleep(600);
    check('Bakanlık kontrolü 7 madde', await ev("document.querySelectorAll('#ministryChecklist [data-ministry-check]').length === 7"));
    check('Bakanlık kontrolü rapora girmez der', await ev("/rapora girmez/.test(document.querySelector('#ministryChecklist')?.textContent || '')"));
    check('Bakanlık listesi varsayılan kapalı', await ev("!!document.querySelector('#ministryChecklist details.mc-box') && !document.querySelector('#ministryChecklist details.mc-box').open"));
    await ev("document.querySelector('#ministryChecklist details.mc-box > summary').click()");
    await sleep(150);
    check('Bakanlık listesi başlıktan açılır', await ev("document.querySelector('#ministryChecklist details.mc-box').open === true"));
    await ev("document.querySelector('#ministryChecklist [data-ministry-check]')?.click()");
    await sleep(350);
    check('Bakanlık kontrolü işaretlenir', await ev("document.querySelector('#ministryChecklist [data-ministry-check]')?.checked === true"));
    check(
      'Bakanlık listesi işaretleyince AÇIK kalır',
      await ev("document.querySelector('#ministryChecklist details.mc-box')?.open === true")
    );
    const mcCount = await ev("document.querySelector('#ministryChecklist .mc-head .subtle-pill')?.textContent || ''");
    check('Bakanlık sayacı 1/7', mcCount === '1/7', mcCount);

    // ---- v2.542 — Oynatma durumu tek kaynak ------------------------------
    await click('[data-view="review"]');
    await waitFor("document.body.dataset.view==='review'", 5000, 'oynatma: İnceleme');
    const playId = await ev("document.querySelector('[data-main-play]')?.dataset.mainPlay || ''");
    check('ana oynat düğmesi var', !!playId, playId);
    await click(`[data-main-play="${playId}"]`);
    await waitFor("!document.querySelector('audio')?.paused", 5000, 'ses çalsın');
    await sleep(350);
    // v2.707 — Ana oynat düğmesi ikon olarak kalır; metin yazmak düğmeyi
    // 104 px'e şişirip elips yapıyordu. Durum aria-label + ikonla sınanır.
    const mainPlayState = () =>
      ev(`(() => { const b = document.querySelector('[data-main-play="${playId}"]'); return { label: b?.getAttribute('aria-label') || '', pressed: b?.getAttribute('aria-pressed') || '', icon: b?.querySelector('svg path')?.getAttribute('d') || '', w: Math.round(b?.getBoundingClientRect().width || 0), h: Math.round(b?.getBoundingClientRect().height || 0) }; })()`);
    const playOn = await mainPlayState();
    check('ana oynat: düğme Duraklat', playOn.label.includes('duraklat') && playOn.pressed === 'true', playOn.label);
    check('ana oynat: düğme yuvarlak ve ikon', playOn.w === playOn.h && playOn.w <= 52, `${playOn.w}×${playOn.h}`);
    check('ana oynat: çubuk ikonu ⏸', (await ev("document.querySelector('.narrow-play')?.textContent.trim()")) === '⏸');
    await click(`[data-main-play="${playId}"]`);
    await sleep(450);
    const playOff = await mainPlayState();
    check('ana duraklat: düğme Kaydı çal', playOff.label.includes('Kaydı çal') && playOff.pressed === 'false', playOff.label);
    check('ana duraklat: çubuk ikonu ▶', (await ev("document.querySelector('.narrow-play')?.textContent.trim()")) === '▶');

    // ---- v2.537 — Gezinme kabuğu: hash, geri/ileri, yenileme -------------
    const routeState = () => ev(`(() => ({
      view: document.body.dataset.view,
      hash: location.hash,
      reviewTab: document.querySelector('#view-audio')?.dataset.reviewTab || '',
      reportDoc: document.querySelector('#view-report')?.dataset.doc || '',
      caseSec: [...document.querySelectorAll('.case-sec-group')].find((g) => !g.hidden)?.dataset.caseSec || ''
    }))()`);
    await ev("location.hash = '#/inceleme/sorular'");
    await waitFor(
      "document.body.dataset.view==='case' && [...document.querySelectorAll('.case-sec-group')].some((g) => !g.hidden && g.dataset.caseSec==='case-sec-10')",
      6000,
      'rota: inceleme/sorular → dosya/sorular'
    );
    let rs = await routeState();
    check('rota: #/inceleme/sorular Dosya/Sorular bölümüne gider', rs.view === 'case' && rs.caseSec === 'case-sec-10', JSON.stringify(rs));
    check('rota: hash dosya/sorulara çevrilir', rs.hash === '#/dosya/sorular', rs.hash);

    await ev("location.hash = '#/dosya/gorev'");
    await waitFor("document.body.dataset.view==='case'", 6000, 'rota: dosya/gorev');
    rs = await routeState();
    check('rota: #/dosya/gorev bölümü açar', rs.view === 'case' && rs.caseSec === 'case-sec-2', JSON.stringify(rs));
    check('rota: dosya hash korunur', rs.hash === '#/dosya/gorev', rs.hash);

    await ev("location.hash = '#/rapor/ustyazi'");
    await waitFor("document.body.dataset.view==='report' && document.querySelector('#view-report')?.dataset.doc==='letter'", 6000, 'rota: rapor/ustyazi');
    rs = await routeState();
    check('rota: #/rapor/ustyazi üst yazıyı açar', rs.view === 'report' && rs.reportDoc === 'letter', JSON.stringify(rs));

    await ev("location.hash = '#/bilinmeyen'");
    await waitFor("document.body.dataset.view==='overview'", 6000, 'rota: bilinmeyen yol');
    rs = await routeState();
    check('rota: bilinmeyen yol Özet’e düşer', rs.view === 'overview', JSON.stringify(rs));
    check('rota: bilinmeyen yol hash düzeltilir', rs.hash === '#/ozet', rs.hash);
    check('rota: bilinmeyen yol sessiz kalmaz', await ev("(document.querySelector('.toast.show')?.innerText||'').trim().length > 0"));

    await ev("history.back()");
    await waitFor("document.body.dataset.view==='report'", 6000, 'rota: geri');
    rs = await routeState();
    check('rota: geri tuşu önceki görünüme döner', rs.view === 'report' && rs.reportDoc === 'letter', JSON.stringify(rs));

    await ev("location.hash = '#/dosya/kapsam'");
    await waitFor("document.body.dataset.view==='case' && !document.querySelector('[data-case-sec=\"case-sec-7\"]')?.hidden", 6000, 'rota: dosya/kapsam');
    await ev("window.__testReload = '1'");
    await send('Page.reload');
    await waitFor("document.readyState==='complete' && !!document.querySelector('#railNav .nav-item') && window.__testReload !== '1'", 20000, 'rota: yeniden yükleme');
    await sleep(900);
    rs = await routeState();
    check('rota: yenileme yeri korur', rs.view === 'case' && rs.caseSec === 'case-sec-7' && rs.hash === '#/dosya/kapsam', JSON.stringify(rs));

    // ---- v2.539 — Mobil rapor: A4 sıkışmaz, yatay kaydırılır --------------
    await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 1, mobile: true });
    await ev("location.hash = '#/rapor/rapor'");
    await waitFor("document.body.dataset.view==='report'", 6000, 'mobil rapor');
    await sleep(700);
    check(
      'mobil rapor: kâğıt görünür genişliğe sığar',
      await ev("(() => { const w=document.querySelector('#reportPageWindow'); const p=document.querySelector('#reportPreview'); return !!w && !!p && p.getBoundingClientRect().width <= w.getBoundingClientRect().width + 1 && w.scrollWidth <= w.clientWidth + 2; })()")
    );
    check('mobil rapor: önizleme ipucu görünür', await ev("(() => { const e=document.querySelector('.report-mobile-note'); if(!e) return false; const r=e.getBoundingClientRect(); return r.width>0 && r.height>0; })()"));
    // v2.624 — Mobilde yakınlaştırma sayfayı taşırmaz; yazı büyür, kâğıt sığar.
    const mobH0 = await ev("Math.round(document.querySelector('#reportPreview').getBoundingClientRect().height)");
    await click('#reportZoomIn');
    check('mobil: yakınlaştırma %125', (await txt('#reportZoomLabel')).trim() === '125%');
    check('mobil: sayfa yatay taşmaz', await ev("document.documentElement.scrollWidth <= innerWidth + 1"));
    const mobH1 = await ev("Math.round(document.querySelector('#reportPreview').getBoundingClientRect().height)");
    check('mobil: kâğıt büyür', mobH1 > mobH0 + 8, `${mobH0} → ${mobH1}`);
    check(
      'mobil: kâğıt kendi kabında kaydırılır',
      await ev("(() => { const w=document.querySelector('#reportPageWindow'); return w.scrollWidth > w.clientWidth + 2; })()")
    );
    await click('#reportZoomReset');
    check('mobil: yakınlaştırma sıfırlanır', (await txt('#reportZoomLabel')).trim() === '100%');
    // v2.625 — Mobilde üst yazı 680 px tabanını korur; zoom metni büyütür.
    await ev("location.hash = '#/rapor/ustyazi'");
    await waitFor("document.body.dataset.view==='report' && document.querySelector('#view-report')?.dataset.doc==='letter'", 6000, 'mobil üst yazı');
    await sleep(700);
    const mobLetterW0 = await ev("Math.round(document.querySelector('#letterPreview').getBoundingClientRect().width)");
    check('mobil üst yazı: 680 px tabanı korunur', Math.abs(mobLetterW0 - 680) <= 2, String(mobLetterW0));
    await click('#reportZoomIn');
    check('mobil üst yazı: %125', (await txt('#reportZoomLabel')).trim() === '125%');
    check('mobil üst yazı: sayfa yatay taşmaz', await ev("document.documentElement.scrollWidth <= innerWidth + 1"));
    const mobLetterW1 = await ev("Math.round(document.querySelector('#letterPreview').getBoundingClientRect().width)");
    check('mobil üst yazı: kâğıt büyür', mobLetterW1 > mobLetterW0 + 8, `${mobLetterW0} → ${mobLetterW1}`);
    check('mobil üst yazı: kendi kabında kaydırılır', await ev("(() => { const w=document.querySelector('#letterWindow'); return w.scrollWidth > w.clientWidth + 2; })()"));
    await click('#reportZoomReset');
    await ev("location.hash = '#/rapor/rapor'");
    await sleep(400);

    // ---- v2.542 — Dar ekran eylem çubuğu tek satır -----------------------
    await ev("location.hash = '#/inceleme'");
    await waitFor("document.body.dataset.view==='review'", 6000, 'mobil inceleme');
    await sleep(700);
    const barBox = await ev("(()=>{const b=document.querySelector('.narrow-bar');const s=b?.querySelector('.narrow-review select');const r=b?.getBoundingClientRect();const sr=s?.getBoundingClientRect();return {h:Math.round(r?.height||0),sw:Math.round(sr?.width||0),sh:Math.round(sr?.height||0)};})()");
    check('mobil inceleme: eylem çubuğu kırpılmaz', barBox.h > 0 && barBox.h <= 110, JSON.stringify(barBox));
    check('mobil inceleme: kontrol seçici kullanılabilir', barBox.sw >= 120 && barBox.sh >= 24, JSON.stringify(barBox));
    check('mobil inceleme: ayrıntı oynat gizli', await ev("(() => { const b=document.querySelector('#view-audio .sd-head [data-play-active]'); return !b || b.getBoundingClientRect().height === 0; })()"));
    check('mobil inceleme: odak düğmesi görünür', await ev("(() => { const b=document.querySelector('#reviewFocusBtn'); return !!b && b.getBoundingClientRect().width > 0; })()"));
    await click('#reviewFocusBtn');
    await sleep(450);
    check('odak: kayıt listesi gizli', await ev("document.querySelector('#reviewRecordsPanel')?.getBoundingClientRect().height === 0"));
    check('odak: deşifre alanı görünür', await ev("(() => { const e=document.querySelector('#view-audio .seg-detail'); return !!e && e.getBoundingClientRect().height > 0; })()"));
    check('odak: çıkış etiketi', (await txt('#reviewFocusBtn')).includes('Çık'));
    await shot('09-odak');
    await click('#reviewFocusBtn');
    await sleep(350);
    check('odak kapanır: liste görünür', await ev("document.querySelector('#reviewRecordsPanel')?.getBoundingClientRect().height > 0"));

    // ---- v2.741 — Yerel metin yardımcısı: ayar + bağlantı testi ----------
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await click('#settingsBtn');
    await sleep(300);
    await click('#settingsTabs [data-settings-tab="assistant"]');
    await sleep(200);
    check('yardımcı sekmesi açılır', await ev("document.querySelector('#settingsTabs [data-settings-tab=\"assistant\"]')?.getAttribute('aria-selected') === 'true'"));
    check('yardımcı varsayılan kapalı', await ev("document.querySelector('#laProvider')?.value === 'off'"));
    check('kapalı sağlayıcıda test pasif', await ev("document.querySelector('#laTestBtn')?.disabled === true"));
    await ev("window.__laCalls=[]; window.__laOrigFetch=window.fetch; window.fetch=async (url,opts)=>{window.__laCalls.push({url,opts}); return {ok:true,json:async()=>({models:[{name:'llama3.2:3b'},{name:'qwen2.5:1.5b'}]})};};");
    await fill('#laProvider', 'ollama');
    check('Ollama adresi dolar', await ev("document.querySelector('#laBaseUrl')?.value === 'http://localhost:11434'"));
    await fill('#laApiKey', 'gizli-anahtar');
    await click('#laTestBtn');
    await waitFor("/Bağlantı kuruldu/.test(document.querySelector('#laStatus')?.textContent||'')", 5000, 'yardımcı bağlantı testi');
    check('bağlantı model listesi gösterir', /llama3.2:3b/.test(await txt('#laStatus')));
    check('model alanı otomatik dolar', await ev("document.querySelector('#laModel')?.value === 'llama3.2:3b'"));
    check('model listesi datalist dolar', await ev("document.querySelectorAll('#laModelList option').length === 2"));
    check('bağlantı yalnız GET yapar', await ev("window.__laCalls.length === 1 && window.__laCalls[0].opts.method === 'GET'"));
    check('bağlantı metin göndermez', await ev("window.__laCalls[0].opts.body === undefined"));
    check('API anahtarı kaydedilmez', await ev("!String(localStorage.getItem('akis.localAssistant')||'').includes('gizli-anahtar')"));
    check('anahtar varsayılan olarak saklanmaz', await ev("!localStorage.getItem('akis.localAssistantKey')"));
    check(
      'anahtar saklama kutusu var',
      await ev("!!document.querySelector('#laRememberKey') && document.querySelector('#laRememberKey').checked === false")
    );
    await ev(
      "(()=>{const cb=document.querySelector('#laRememberKey');cb.checked=true;cb.dispatchEvent(new Event('change',{bubbles:true}));return true})()"
    );
    check('anahtar isteğe bağlı saklanır', await ev("localStorage.getItem('akis.localAssistantKey') === 'gizli-anahtar'"));
    check('anahtar saklama tercihi yazılır', await ev("localStorage.getItem('akis.localAssistantRememberKey') === '1'"));
    await click('#laPresets [data-la-preset="lmstudio"]');
    await sleep(150);
    check('hazır adres llama.cpp/LM Studio', await ev("document.querySelector('#laProvider')?.value === 'openai' && document.querySelector('#laBaseUrl')?.value === 'http://localhost:1234'"));
    await fill('#laBaseUrl', 'https://example.com');
    await click('#laTestBtn');
    await sleep(300);
    check('genel adres reddedilir', /Genel internet adresi/.test(await txt('#laStatus')));
    check('genel adres istek yapmaz', await ev("window.__laCalls.length === 1"));
    await ev("window.fetch=window.__laOrigFetch; delete window.__laOrigFetch;");
    await click('#laResetBtn');
    await sleep(200);
    check('yardımcı varsayılana döner', await ev("document.querySelector('#laProvider')?.value === 'off'"));
    check(
      'sıfırlama anahtarı siler',
      await ev("!localStorage.getItem('akis.localAssistantKey') && !localStorage.getItem('akis.localAssistantRememberKey')")
    );
    await click('#closeSettings');
    await sleep(200);

    // ---- v2.743 — Yerel yardımcı: seçili metin önerisi + diff + kabul/ret --
    await click('#settingsBtn');
    await sleep(250);
    await click('#settingsTabs [data-settings-tab="assistant"]');
    await fill('#laProvider', 'openai');
    await fill('#laBaseUrl', 'http://localhost:9932');
    await fill('#laModel', 'test-model');
    await click('#closeSettings');
    await sleep(200);
    const taSel2 = '#segmentPanelBody textarea[data-key="text"]';
    await fill(taSel2, 'Merhaba dünya nasılsın');
    await ev(`(()=>{const t=document.querySelector(${JSON.stringify(taSel2)});t.focus();t.setSelectionRange(8,22);})()`);
    await click('#segmentPanelBody [data-assistant-ask]');
    await waitFor("!!document.querySelector('#assistantDialog[open] [data-assistant-band]')", 3000, 'öneri önizlemesi');
    check('öneri ortak pencerede açılır', await ev("!!document.querySelector('#assistantDialog')?.open"));
    await sleep(200);
    check('yardımcı penceresinde Gönder odakta', await ev("!!document.activeElement?.matches('#assistantDialog [data-assistant-send]')"));
    check('öneri önizlemesi kaynağı gösterir', /dünya nasılsın/.test(await txt('#assistantDialog [data-assistant-band]')));
    check('göndermeden ağ isteği yok', await ev("!window.__laChatCalls || window.__laChatCalls.length === 0"));
    await ev("window.__laChatCalls=[]; window.__laOrigFetch=window.fetch; window.fetch=async (url,opts)=>{window.__laChatCalls.push({url,opts}); const n=window.__laChatCalls.length; if(n===1) return {ok:true,json:async()=>({choices:[{finish_reason:'length',message:{content:'',reasoning_content:'düşünme'}}]})}; return {ok:true,json:async()=>({choices:[{finish_reason:'stop',message:{content:'dünya, nasılsın?'}}]})};};");
    await click('#assistantDialog [data-assistant-send]');
    await waitFor("!!document.querySelector('#assistantDialog [data-assistant-accept]')", 5000, 'öneri farkı');
    check('token sınırında otomatik yeniden dener', await ev("window.__laChatCalls.length === 2"));
    check('yeniden deneme 2048 token kullanır', await ev("JSON.parse(window.__laChatCalls[1].opts.body).max_tokens === 2048"));
    check('yeniden deneme alanı güncellenir', await ev("document.querySelector('#laMaxTokens')?.value === '2048'"));
    check('öneri isteği OpenAI sohbet uç noktasına gider', await ev("window.__laChatCalls[0]?.url === 'http://localhost:9932/v1/chat/completions'"));
    check('öneri isteği POST ve model taşır', await ev("window.__laChatCalls[0]?.opts.method === 'POST' && JSON.parse(window.__laChatCalls[0].opts.body).model === 'test-model'"));
    check('öneri isteği yalnız seçimi taşır', await ev("(()=>{const b=JSON.parse(window.__laChatCalls[0].opts.body);return b.messages.some(m=>m.content.includes('dünya nasılsın')) && !b.messages.some(m=>m.content.includes('Merhaba'));})()"));
    check('öneri farkı ekleme/silme gösterir', await ev("!!document.querySelector('#assistantDialog .sa-add') && !!document.querySelector('#assistantDialog .sa-del')"));
    await click('#assistantDialog [data-assistant-accept]');
    await sleep(300);
    check('öneri kabul edilince metne yazılır', await ev(`document.querySelector(${JSON.stringify(taSel2)})?.value === 'Merhaba dünya, nasılsın?'`));
    await fill(taSel2, 'Merhaba dünya nasılsın');
    await ev(`(()=>{const t=document.querySelector(${JSON.stringify(taSel2)});t.focus();t.setSelectionRange(8,22);})()`);
    await click('#segmentPanelBody [data-assistant-ask]');
    await waitFor("!!document.querySelector('#assistantDialog[open] [data-assistant-band]')", 3000, 'öneri önizlemesi 2');
    await click('#assistantDialog [data-assistant-send]');
    await waitFor("!!document.querySelector('#assistantDialog [data-assistant-reject]')", 5000, 'öneri farkı 2');
    await click('#assistantDialog [data-assistant-reject]');
    await sleep(300);
    check('öneri reddedilince metin değişmez', await ev(`document.querySelector(${JSON.stringify(taSel2)})?.value === 'Merhaba dünya nasılsın'`));
    check('öneri penceresi kapanır', await ev("!document.querySelector('#assistantDialog')?.open && !document.querySelector('#assistantDialog [data-assistant-band]')"));
    // v2.751 — Seçmeli özet: model yok, yalnız metindeki cümleler.
    await click('#segmentPanelBody [data-segment-summary]');
    await waitFor("!!document.querySelector('#summaryDialog[open]')", 3000, 'özet penceresi');
    check('özet penceresi açılır', await ev("!!document.querySelector('#summaryDialog[open] #summaryBody p')"));
    check('özet cümleleri metinden', await ev(`(()=>{const src=document.querySelector(${JSON.stringify(taSel2)})?.value||'';const ps=[...document.querySelectorAll('#summaryBody p')].map(p=>p.textContent);return ps.length>0 && ps.every(p=>src.includes(p));})()`));
    await click('#summaryClose');
    await sleep(200);
    // v2.746 — Bölüm ⋮ menüsü, kelime menüsü ve Ctrl+Shift+Y aynı pencereyi açar.
    await ev(`(()=>{const t=document.querySelector(${JSON.stringify(taSel2)});t.focus();t.setSelectionRange(0,0);})()`);
    check('bölüm satırı bulundu', await ev("(()=>{const row=[...document.querySelectorAll('#audioDetail .seg-item')].find(el=>/Merhaba dünya nasılsın/.test(el.textContent));if(!row)return false;const r=row.getBoundingClientRect();row.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:r.left+10,clientY:r.top+10}));return true;})()"));
    await waitFor("!!document.querySelector('#segMenu [data-assistant-seg]')", 3000, 'bölüm menüsünde yardımcı');
    await click('#segMenu [data-assistant-seg]');
    await waitFor("!!document.querySelector('#assistantDialog[open] .sa-source')", 3000, 'bölüm yardımcısı önizlemesi');
    check('bölüm menüsü bölümün tamamını gönderir', /Merhaba dünya nasılsın/.test(await txt('#assistantDialog .sa-source')));
    await click('#assistantDialog [data-assistant-cancel]');
    await sleep(200);
    await ev(`(()=>{const t=document.querySelector(${JSON.stringify(taSel2)});t.focus();t.setSelectionRange(8,22);})()`);
    await send('Input.dispatchKeyEvent', { type: 'keyDown', modifiers: 10, windowsVirtualKeyCode: 89, nativeVirtualKeyCode: 89, key: 'Y', code: 'KeyY' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', modifiers: 10, windowsVirtualKeyCode: 89, nativeVirtualKeyCode: 89, key: 'Y', code: 'KeyY' });
    await waitFor("!!document.querySelector('#assistantDialog[open] .sa-source')", 3000, 'kısayol yardımcısı önizlemesi');
    const keySrc = await txt('#assistantDialog .sa-source');
    check('Ctrl+Shift+Y seçili metni gönderir', /dünya nasılsın/.test(keySrc) && !/Merhaba/.test(keySrc));
    await click('#assistantDialog [data-assistant-cancel]');
    await sleep(200);
    await ev(`(()=>{const t=document.querySelector(${JSON.stringify(taSel2)});t.focus();t.setSelectionRange(0,0);})()`);
    check('kelime bulundu', await ev("(()=>{const row=[...document.querySelectorAll('#audioDetail .seg-item')].find(el=>/Merhaba dünya nasılsın/.test(el.textContent));const w=row&&[...row.querySelectorAll('.seg-word')].find(x=>x.textContent==='Merhaba');if(!w)return false;const r=w.getBoundingClientRect();w.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:r.left+2,clientY:r.top+2}));return true;})()"));
    await waitFor("!!document.querySelector('#wordMenu [data-word-action=\"word.assist\"]')", 3000, 'kelime menüsünde yardımcı');
    await click('#wordMenu [data-word-action="word.assist"]');
    await waitFor("!!document.querySelector('#assistantDialog[open] .sa-source')", 3000, 'kelime yardımcısı önizlemesi');
    check('kelime menüsü tek kelimeyi gönderir', (await txt('#assistantDialog .sa-source')).trim() === 'Merhaba');
    await click('#assistantDialog [data-assistant-cancel]');
    await sleep(200);
    // v2.749 — Uyarı incelemesi: her uyarı tek tek işaretlenir; yeni sayı/ad
    // farkın içinde ayrıca işaretlenir.
    await fill(taSel2, 'dün Ahmet 5 kişi geldi');
    await ev(`(()=>{const t=document.querySelector(${JSON.stringify(taSel2)});t.focus();t.setSelectionRange(0,t.value.length);})()`);
    await click('#segmentPanelBody [data-assistant-ask]');
    await waitFor("!!document.querySelector('#assistantDialog[open] [data-assistant-band]')", 3000, 'uyarı önizlemesi');
    await ev("window.__laChatCalls=[]; window.fetch=async (url,opts)=>{window.__laChatCalls.push({url,opts}); return {ok:true,json:async()=>({choices:[{finish_reason:'stop',message:{content:'dün Mehmet 6 kişi geldi'}}]})};};");
    await click('#assistantDialog [data-assistant-send]');
    await waitFor("!!document.querySelector('#assistantDialog .sa-guard-box')", 5000, 'uyarı kutusu');
    check('uyarı kutusu görünür', await ev("!!document.querySelector('#assistantDialog .sa-guard-box')"));
    check('her uyarı için ayrı kutu', await ev("document.querySelectorAll('#assistantDialog [data-assistant-ack]').length === 2"));
    check('uyarılı kabul başlangıçta kapalı', await ev("document.querySelector('#assistantDialog [data-assistant-accept]')?.disabled === true"));
    check('yeni sayı/ad farkta işaretli', await ev("!!document.querySelector('#assistantDialog .sa-diff mark.sa-guard')"));
    await ev("document.querySelectorAll('#assistantDialog [data-assistant-ack]')[0].click()");
    check('tek uyarı işaretlenince kabul açılmaz', await ev("document.querySelector('#assistantDialog [data-assistant-accept]')?.disabled === true"));
    await ev("document.querySelectorAll('#assistantDialog [data-assistant-ack]')[1].click()");
    check('tüm uyarılar işaretlenince kabul açılır', await ev("document.querySelector('#assistantDialog [data-assistant-accept]')?.disabled === false"));
    check('uyarılı kabul düğmesi riskli', await ev("document.querySelector('#assistantDialog [data-assistant-accept]')?.textContent.trim() === 'Uyarılı öneriyi uygula'"));
    await click('#assistantDialog [data-assistant-reject]');
    await sleep(200);
    check('uyarılı öneri reddedilince metin değişmez', await ev(`document.querySelector(${JSON.stringify(taSel2)})?.value === 'dün Ahmet 5 kişi geldi'`));
    await fill(taSel2, 'Merhaba dünya nasılsın');
    await sleep(300);
    // v2.748 — Rapor alanı (yöntem) yardımcısı. Metin düzenlemesi onayı
    // düşürdüğü için rapor kapısı açılmadan önce bölüm yeniden onaylanır.
    await ev("(()=>{const e=document.querySelector('#segmentPanelBody select[data-key=\"review\"]');if(!e)return false;e.value='approved';e.dispatchEvent(new Event('change',{bubbles:true}));return true;})()");
    await sleep(500);
    await ev("location.hash = '#/rapor/rapor'");
    await waitFor("document.body.dataset.view==='report'", 6000, 'rapor görünümü');
    await sleep(500);
    check('rapor özeti görünür', /RAPOR ÖZETİ/.test(await txt('#reportPreview')));
    check(
      'rapor özeti sayı ve yönlendirme taşır',
      /ses\/video kaydı/.test(await txt('#reportPreview')) &&
        /bölüme ayrılmıştır/.test(await txt('#reportPreview')) &&
        /onaylamıştır/.test(await txt('#reportPreview'))
    );
    await click('#reportOutlineBtn');
    await sleep(200);
    // v2.754 — Bulgular: kayıt kayıt parça ayarı.
    await click('#reportSections [data-report-edit="findings"]');
    await waitFor("document.querySelector('#reportSectionEditor')?.classList.contains('open')", 4000, 'bulgular düzenleyici');
    await waitFor("!!document.querySelector('#reportSectionEditorFields [data-record-part-src]')", 3000, 'kayıt kayıt ayarı');
    check('kayıt kayıt ayarı görünür', await ev("!!document.querySelector('#reportSectionEditorFields [data-record-part-src]') && /Kayıt alt parçaları/.test(document.querySelector('#reportSectionEditorFields').textContent)"));
    check('grafik etiketleri ayarı var', await ev("document.querySelectorAll('#reportSectionEditorFields [data-graph-label]').length === 4"));
    check('zaman çizelgesi metin anahtarları var', await ev("document.querySelectorAll('#reportSectionEditorFields [data-graph-lead], #reportSectionEditorFields [data-graph-note], #reportSectionEditorFields [data-graph-scope], #reportSectionEditorFields [data-graph-legend]').length === 4"));
    check('okuma açıklaması düzenlenebilir', await ev("!!document.querySelector('#reportSectionEditorFields [data-graph-note-text]') && !!document.querySelector('#reportSectionEditorFields [data-graph-note-reset]')"));
    check('zaman çizelgesi adı yeni', /Konuşmacı zaman çizelgesi/.test(await txt('#reportSectionEditorFields')));
    check('bulgular yeni parçaları görünür', await ev("/Dosya geneli kişi anahtarı/.test(document.querySelector('#reportSectionEditorFields').textContent) && /Kayıt inceleme özeti/.test(document.querySelector('#reportSectionEditorFields').textContent)"));
    check('bulgular yoğunluk ayarı görünür', await ev("!!document.querySelector('#reportSectionEditorFields [data-findings-density]')"));
    check('bulgular zaman ayarı görünür', await ev("!!document.querySelector('#reportSectionEditorFields [data-findings-time]')"));
    check('bulgular kısa zaman varsayılan', await ev("(()=>{const s=document.querySelector('#reportSectionEditorFields [data-findings-time]');return !!s && s.value==='short';})()"));
    check('bulgular kısa zaman hücresi', await ev("(()=>{const td=[...document.querySelectorAll('#reportPreview td')].map(x=>x.textContent.trim());return td.some(x=>/^\\d{2}:\\d{2}\\.\\d{3} – \\d{2}:\\d{2}\\.\\d{3}$/.test(x));})()"));
    await ev("(()=>{const s=document.querySelector('#reportSectionEditorFields [data-findings-density]');if(!s)return false;s.value='compact';s.dispatchEvent(new Event('change',{bubbles:true}));return true;})()");
    await sleep(400);
    check('bulgular tablosu sıkılaşır', await ev("!!document.querySelector('#reportPreview .paper-table.is-compact')"));
    await ev("(()=>{const s=document.querySelector('#reportSectionEditorFields [data-findings-density]');if(!s)return false;s.value='';s.dispatchEvent(new Event('change',{bubbles:true}));return true;})()");
    await sleep(400);
    check('bulgular yoğunluğu varsayılana döner', await ev("!document.querySelector('#reportPreview .paper-table.is-compact')"));
    await click('#reportSectionEditorFields [data-col-table="segments"][data-col-key="segmentNo"]');
    await sleep(400);
    check('bölüm no sütunu açılır', await ev("(()=>{const th=[...document.querySelectorAll('#reportPreview th')].map(x=>x.textContent.trim());const td=[...document.querySelectorAll('#reportPreview td')].map(x=>x.textContent.trim());return th.includes('NO')&&td.some(x=>/^B\\d{3}$/.test(x));})()"));
    check('NO sütunu dar kalır', await ev("(()=>{const th=[...document.querySelectorAll('#reportPreview th')];const i=th.findIndex(x=>x.textContent.trim()==='NO');if(i<0)return false;const table=th[0].closest('table');const w=th.map(x=>x.getBoundingClientRect().width);const total=table.getBoundingClientRect().width;return total>0 && w[i]/total < 0.12;})()"));
    await click('#reportSectionEditorFields [data-col-table="segments"][data-col-key="segmentNo"]');
    await sleep(400);
    check('bölüm no sütunu kapanır', await ev("!([...document.querySelectorAll('#reportPreview th')].some(x=>x.textContent.trim()==='NO'))"));
    const recId = await ev("(()=>{const s=document.querySelector('#reportSectionEditorFields [data-record-part-src]');if(!s||s.options.length<2)return '';s.selectedIndex=1;s.dispatchEvent(new Event('change',{bubbles:true}));return s.value;})()");
    check('kayıt seçilir', !!recId, String(recId));
    await sleep(300);
    // v2.821 — Konuşmacı zaman çizelgesi: yeni ad, renk adı yok, kapsam notu var.
    await ev("(()=>{const cb=document.querySelector('#reportSectionEditorFields [data-record-part-on$=\"|timeline\"]');if(!cb)return false;if(!cb.checked)cb.click();return true;})()");
    await sleep(500);
    const timelineText = await txt('#reportPreview');
    check('zaman çizelgesi raporda açılır', /Konuşmacı zaman çizelgesi/.test(timelineText));
    check('zaman çizelgesi giriş cümlesi var', /Kim, ne zaman ve ne kadar konuştu\?/.test(timelineText));
    check('zaman çizelgesi kapsam notu var', /yeni bir bulgu üretmez/.test(timelineText));
    check('zaman çizelgesi renk adı taşımaz', !/Renkli blok|Kırmızı çerçeve/.test(timelineText));
    await ev("(()=>{const e=[...document.querySelectorAll('#reportPreview p, #reportPreview h3, #reportPreview h4')].find(x=>x.textContent.includes('Konuşmacı zaman çizelgesi'));if(e)e.scrollIntoView({block:'center'});return !!e;})()");
    await sleep(300);
    await shot('zaman-cizelgesi');
    const prevText = await ev("document.querySelector('#reportPreview').textContent");
    const dIdx = prevText.indexOf('Deşifre');
    check('kayıt deşifresi başlangıçta görünür', /Deşifre (tablosu|\(zaman damgalı\))/.test(prevText), dIdx >= 0 ? prevText.slice(dIdx, dIdx + 80) : 'Deşifre yok');
    await ev("(()=>{const t=document.querySelector('#reportSectionEditorFields [data-record-part-title$=\"|transcript\"]');if(!t)return false;t.value='İkinci kayıt deşifresi';t.dispatchEvent(new Event('change',{bubbles:true}));return true;})()");
    await sleep(400);
    check('kayıt özel başlığı üç çıktıya girer', /İkinci kayıt deşifresi/.test(await ev("document.querySelector('#reportPreview').textContent")));
    await click('#reportSectionEditorFields [data-record-part-on$="|transcript"]');
    await sleep(400);
    check('kayıt deşifresi kapatılır', await ev("!/İkinci kayıt deşifresi/.test(document.querySelector('#reportPreview').textContent)"));
    await click('#reportSectionEditorFields [data-record-parts-reset]');
    await sleep(600);
    check('reset sonrası kutu açık', await ev("document.querySelector('#reportSectionEditorFields [data-record-part-on$=\"|transcript\"]')?.checked === true"));
    const resetText = await ev("document.querySelector('#reportPreview').textContent");
    check('kayıt ayarı varsayılana döner', /Deşifre (tablosu|\(zaman damgalı\))/.test(resetText) && !/İkinci kayıt deşifresi/.test(resetText));
    // v2.760 — Sütun paneli kısayolu: çekmece + Alanlar sekmesi + panel açılır.
    check('sütun paneli düğmesi var', await ev("!!document.querySelector('#reportSectionEditorFields [data-open-report-columns]')"));
    await ev("(()=>{const b=document.querySelector('#reportSectionEditorFields [data-open-report-columns]');if(!b)return false;b.click();return true;})()");
    await sleep(500);
    check('sütun paneli açılır', await ev("document.querySelector('#reportSide').classList.contains('open') && !document.querySelector('#reportSide [data-rside-section=\"fields\"]').hidden && document.querySelector('#reportColumnsBox').open"));
    check('bulgular ayarı kısayolu var', await ev("!!document.querySelector('#reportSide [data-open-findings-settings]')"));
    await click('#reportSide [data-open-findings-settings]');
    await waitFor("document.querySelector('#reportSectionEditor')?.classList.contains('open')", 4000, 'bulgular düzenleyici');
    check('bulgular ayarları açılır', await ev("/Kayıt alt parçaları/.test(document.querySelector('#reportSectionEditorFields').textContent)"));
    await click('#reportSectionEditorFields [data-rse-close]');
    await sleep(200);
    // v2.822 — OKUMA METNİ: deneysel "Sahne" düzeni (yeni bölüm değil).
    await click('#reportSections [data-report-edit="readingText"]');
    await waitFor("!!document.querySelector('#reportSectionEditorFields [data-reading-style]')", 3000, 'okuma metni düzeni');
    check('okuma metni sahne seçeneği var', await ev("[...document.querySelectorAll('#reportSectionEditorFields [data-reading-style] option')].some(o=>o.value==='scene')"));
    await ev("(()=>{const s=document.querySelector('#reportSectionEditorFields [data-reading-style]');s.value='scene';s.dispatchEvent(new Event('change',{bubbles:true}));return true;})()");
    await sleep(500);
    check('sahne düzeni raporda açılır', /Sahne düzeni/.test(await txt('#reportPreview')));
    check('sahne bloğu çizilir', await ev("!!document.querySelector('#reportPreview .reading-scene-block')"));
    await shot('okuma-metni-sahne');
    await ev("(()=>{const s=document.querySelector('#reportSectionEditorFields [data-reading-style]');s.value='inline';s.dispatchEvent(new Event('change',{bubbles:true}));return true;})()");
    await sleep(400);
    await click('#reportSectionEditorFields [data-rse-close]');
    await sleep(200);
    await click('#reportSections [data-report-edit="method"]');
    await waitFor("document.querySelector('#reportSectionEditor')?.classList.contains('open')", 4000, 'yöntem düzenleyici');
    const methodSel = '#reportSectionEditorFields [data-rse-field="methodText"]';
    await fill(methodSel, 'Bu inceleme yontemi test metnidir.');
    await waitFor("!!document.querySelector('#reportSectionEditorFields [data-rse-assist=\"methodText\"]')", 3000, 'yöntem yardımcı düğmesi');
    await click('#reportSectionEditorFields [data-rse-assist="methodText"]');
    await waitFor("!!document.querySelector('#assistantDialog[open] .sa-source')", 3000, 'yöntem yardımcısı önizlemesi');
    check('rapor alanı yardımcısı alan metnini gönderir', /Bu inceleme yontemi test metnidir/.test(await txt('#assistantDialog .sa-source')));
    await ev("window.__laChatCalls=[]; window.fetch=async (url,opts)=>{window.__laChatCalls.push({url,opts}); return {ok:true,json:async()=>({choices:[{finish_reason:'stop',message:{content:'Bu inceleme yöntemi test metnidir.'}}]})};};");
    await click('#assistantDialog [data-assistant-send]');
    await waitFor("!!document.querySelector('#assistantDialog [data-assistant-accept]')", 5000, 'yöntem farkı');
    await click('#assistantDialog [data-assistant-accept]');
    await sleep(300);
    check('rapor alanı önerisi alana yazılır', await ev(`document.querySelector(${JSON.stringify(methodSel)})?.value === 'Bu inceleme yöntemi test metnidir.'`));
    // v2.750 — Uzun metin sessizce reddedilmez; parçalara bölünür.
    const longMethod = ('Cümle bir. '.repeat(600)).trim();
    await fill(methodSel, longMethod);
    await click('#reportSectionEditorFields [data-rse-assist="methodText"]');
    await waitFor("!!document.querySelector('#assistantDialog[open] .sa-source')", 3000, 'uzun metin önizlemesi');
    check('uzun metin parçalara bölünür', await ev("Array.from(document.querySelectorAll('#assistantDialog .sa-note')).some(e=>/parçaya/.test(e.textContent))"));
    await ev("window.__laChunkCalls=0; window.fetch=async (url,opts)=>{window.__laChunkCalls++; const body=JSON.parse(opts.body); const user=body.messages[1].content; const i=user.indexOf(String.fromCharCode(10,10)); const chunk=i>=0?user.slice(i+2):user; return {ok:true,json:async()=>({choices:[{finish_reason:'stop',message:{content:chunk.replace('Cümle bir.','Cümle iki.')}}]})};};");
    await click('#assistantDialog [data-assistant-send]');
    await waitFor("!!document.querySelector('#assistantDialog [data-assistant-accept]')", 8000, 'uzun metin farkı');
    check('uzun metin iki parça gönderilir', await ev("window.__laChunkCalls >= 2"));
    check('parçalar birleştirildi bilgisi', await ev("Array.from(document.querySelectorAll('#assistantDialog .sa-note')).some(e=>/parça birleştirildi/.test(e.textContent))"));
    // v2.813 — "bir" → "iki" sözcük değişimidir; kabulden önce uyarı onayı ister.
    check('uzun metinde sözcük değişimi uyarılır', await ev("document.querySelectorAll('#assistantDialog [data-assistant-ack]').length >= 2"));
    await ev("document.querySelectorAll('#assistantDialog [data-assistant-ack]').forEach((a) => a.click())");
    await click('#assistantDialog [data-assistant-accept]');
    await sleep(400);
    check('uzun metin kabul edilir', await ev(`(()=>{const v=document.querySelector(${JSON.stringify(methodSel)})?.value||'';return v.length===${longMethod.length} && v.includes('Cümle iki.');})()`));
    await click('#reportSectionEditorFields [data-rse-close]');
    await sleep(200);
    // v2.749 — Soru cevabı: soru + bağlı dayanaklar gönderilir.
    await ev("location.hash = '#/dosya/sorular'");
    await waitFor("document.body.dataset.view==='case' && !!document.querySelector('#questionsList')", 6000, 'sorular bölümü');
    await sleep(300);
    await click('#addQuestionBtn');
    await sleep(300);
    const qi = await ev("document.querySelectorAll('#questionsList .question-card').length - 1");
    const qSel = `#questionsList textarea[data-q="${qi}"][data-k="question"]`;
    const aSel = `#questionsList textarea[data-q="${qi}"][data-k="answer"]`;
    await fill(qSel, 'Kayıtta kaç kişi konuşuyor?');
    check('soru dayanağı eklendi', await ev(`(()=>{const s=document.querySelector('#questionsList select[data-q-ev-src="${qi}"]');const b=document.querySelector('#questionsList [data-q-ev-add="${qi}"]');if(!s||!b||s.options.length<2)return false;s.selectedIndex=1;b.click();return true;})()`));
    await sleep(400);
    await click(`#questionsList [data-q-assist="${qi}"]`);
    await waitFor("!!document.querySelector('#assistantDialog[open] .sa-source')", 3000, 'soru yardımcısı önizlemesi');
    const qSrc = await txt('#assistantDialog .sa-source');
    check('soru yardımcısı dayanakları gönderir', /SORU:/.test(qSrc) && /DAYANAK BÖLÜMLER:/.test(qSrc));
    await ev("window.fetch=async (url,opts)=>({ok:true,json:async()=>({choices:[{finish_reason:'stop',message:{content:'Kayıtta iki kişi konuşmaktadır.'}}]})});");
    await click('#assistantDialog [data-assistant-send]');
    await waitFor("!!document.querySelector('#assistantDialog [data-assistant-accept]')", 5000, 'soru cevabı farkı');
    await click('#assistantDialog [data-assistant-accept]');
    await sleep(400);
    check('soru cevabı alana yazılır', await ev(`document.querySelector(${JSON.stringify(aSel)})?.value === 'Kayıtta iki kişi konuşmaktadır.'`));
    await ev("location.hash = '#/inceleme'");
    await waitFor("document.body.dataset.view==='review'", 6000, 'inceleme görünümü');
    await sleep(400);
    // v2.752 — Komut paleti ve oturum sayacı.
    await send('Input.dispatchKeyEvent', { type: 'keyDown', modifiers: 2, windowsVirtualKeyCode: 75, nativeVirtualKeyCode: 75, key: 'k', code: 'KeyK' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', modifiers: 2, windowsVirtualKeyCode: 75, nativeVirtualKeyCode: 75, key: 'k', code: 'KeyK' });
    await waitFor("!!document.querySelector('#commandPalette[open]')", 3000, 'komut paleti');
    check('komut paleti açılır', await ev("!!document.querySelector('#commandPalette[open]')"));
    await fill('#commandSearch', 'Özet');
    await sleep(200);
    check('komut paleti süzer', await ev("document.querySelectorAll('#commandList [data-command-pick]').length >= 1 && /Özet/.test(document.querySelector('#commandList').textContent)"));
    await send('Input.dispatchKeyEvent', { type: 'keyDown', windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13, key: 'Enter', code: 'Enter' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13, key: 'Enter', code: 'Enter' });
    await waitFor("document.body.dataset.view==='overview'", 6000, 'komut paleti özet');
    check('komut paleti komutu çalıştırır', await ev("document.body.dataset.view==='overview' && !document.querySelector('#commandPalette')?.open"));
    await click('#settingsBtn');
    await sleep(250);
    await click('#settingsTabs [data-settings-tab="assistant"]');
    await sleep(200);
    const metricsText = await txt('#laMetrics');
    check('oturum sayacı istek/kabul gösterir', /istek/.test(metricsText) && /kabul/.test(metricsText), metricsText);
    await click('#laMetricsReset');
    await sleep(150);
    check('oturum sayacı sıfırlanır', /henüz istek yok/.test(await txt('#laMetrics')));
    await click('#closeSettings');
    await sleep(200);
    await ev("location.hash = '#/inceleme'");
    await waitFor("document.body.dataset.view==='review'", 6000, 'inceleme görünümü');
    await sleep(300);
    // v2.745 — Ortak pencere dar ekranda da kırpılmaz.
    await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 1, mobile: true });
    await ev(`(()=>{const t=document.querySelector(${JSON.stringify(taSel2)});t.focus();t.setSelectionRange(8,22);})()`);
    await click('#segmentPanelBody [data-assistant-ask]');
    await waitFor("!!document.querySelector('#assistantDialog[open] [data-assistant-band]')", 3000, 'mobil öneri önizlemesi');
    check('mobil yardımcı penceresi ekrana sığar', await ev("(() => { const r=document.querySelector('#assistantDialog').getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth + 1; })()"));
    check('mobil yardımcı penceresi yatayda kırpılmaz', await ev("(() => { const d=document.querySelector('#assistantDialog'); return d.scrollWidth <= d.clientWidth + 1; })()"));
    check('mobil yardımcı alt sayfa', await ev("(() => { const r=document.querySelector('#assistantDialog').getBoundingClientRect(); return Math.abs(r.bottom - innerHeight) <= 2 && r.width >= innerWidth - 2; })()"));
    await click('#assistantDialog [data-assistant-cancel]');
    await sleep(200);
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await ev("window.fetch=window.__laOrigFetch; delete window.__laOrigFetch;");

    // v2.768 — Hazır düzen: uygula + varsayılana dön (sona yakın; diğer rapor
    // kontrollerini etkilemesin).
    await ev("location.hash = '#/rapor/rapor'");
    await waitFor("document.body.dataset.view==='report'", 6000, 'rapor görünümü');
    await sleep(300);
    await click('#reportOutlineBtn');
    await click('#reportTools > summary');
    await fill('#reportTools [data-report-preset-select]', 'sade');
    await click('#reportTools [data-report-preset-apply]');
    await click('#confirmOk');
    await sleep(250);
    check('hazır düzen sade uygulanır', /Sade/.test(await ev("document.querySelector('[data-report-preset-status]')?.textContent || ''")));
    await click('#reportTools [data-report-preset-reset]');
    await click('#confirmOk');
    await sleep(250);
    check('hazır düzen varsayılana döner', /Varsayılan/.test(await ev("document.querySelector('[data-report-preset-status]')?.textContent || ''")));
    await ev("location.hash = '#/inceleme'");
    await sleep(300);

    // ---- v2.790 — Sağ tık: okuma yüzeyinde AKİS, yazı alanında tarayıcı ----
    const ctxReading = await ev(`(()=>{
      const el = document.querySelector('#view-audio') || document.body;
      const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 160, clientY: 200, button: 2 });
      el.dispatchEvent(e);
      const menu = document.getElementById('akisMenu');
      const out = {
        prevented: e.defaultPrevented,
        menu: !!menu,
        items: menu ? [...menu.querySelectorAll('[data-ctx-action]')].map((b) => b.dataset.ctxAction) : [],
        foot: !!(menu && /Tarayıcı menüsü/.test(menu.textContent || ''))
      };
      return out;
    })()`);
    check('sağ tık AKİS menüsünü açar', ctxReading.menu && ctxReading.prevented, JSON.stringify(ctxReading));
    check(
      'menüde buluta gönderen öğe yok',
      ctxReading.items.length > 0 && !ctxReading.items.some((i) => /gemini|copilot|translate|search|explain/i.test(i)),
      ctxReading.items.join(',')
    );
    check('menü tarayıcı menüsü kaçışını yazar', ctxReading.foot);
    await sleep(120);
    await ev("document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))");
    await sleep(80);
    const ctxField = await ev(`(()=>{
      const el = document.querySelector('#reportSectionSearch') || document.querySelector('input[type=search]') || document.querySelector('input');
      if (!el) return { prevented: null, menu: false };
      const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 20, clientY: 20, button: 2 });
      el.dispatchEvent(e);
      return { prevented: e.defaultPrevented, menu: !!document.getElementById('akisMenu') };
    })()`);
    check('yazı alanında tarayıcı menüsü korunur', ctxField.prevented === false && !ctxField.menu, JSON.stringify(ctxField));
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await click('#settingsBtn');
    await sleep(250);
    await click('#settingsTabs [data-settings-tab="appearance"]');
    await sleep(200);
    check('ayarlarda menü anahtarı açık gelir', await ev("document.querySelector('#contextMenuToggle')?.getAttribute('aria-pressed') === 'true'"));
    await click('#contextMenuToggle');
    await sleep(150);
    check(
      'menü anahtarı kapanır ve saklanır',
      await ev("document.querySelector('#contextMenuToggle')?.getAttribute('aria-pressed') === 'false' && localStorage.getItem('akis.contextMenu') === '0'")
    );
    await click('#contextMenuToggle');
    await sleep(150);
    await click('#settingsBtn');
    await sleep(200);

    // ---- v2.876 — Deneysel özet taslağı (sahte yerel model) ---------------
    await ev(
      `localStorage.setItem('akis.localAssistant', JSON.stringify({provider:'openai',baseUrl:'http://127.0.0.1:${port}/fake-llm',model:'fake-summary',timeoutSec:30,maxTokens:1024,temperature:0.2,localOnly:true,confirmEach:true}))`
    );
    await click('[data-view="atolye"]');
    await waitFor("document.body.dataset.view==='atolye'", 6000, 'atölye görünümü');
    check('özet atölyesi ayrı sayfa açılır', await ev("document.querySelector('#view-atolye')?.classList.contains('active')"));
    check('özet atölyesi popup değil', await ev("document.querySelector('#summaryWorkspace')?.tagName === 'DIV'"));
    check('özet rapora girmez etiketi', /Rapora girmez/.test(await txt('#view-atolye')));
    check(
      'atölye deneysel rapor varsayılan',
      await ev("document.querySelector('#temelRaporPanel')?.hidden === false && document.querySelector('#summaryWorkspace')?.hidden === true")
    );
    check('temel rapor içeriği üretilir', /TEMEL BİLİRKİŞİ RAPORU/.test(await txt('#temelRaporBody')));
    check('temel rapor deşifreyi taşır', /Merhaba dünya nasılsın/.test(await txt('#temelRaporBody')));
    check('temel rapor eksikleri gösterir', /EKSİK/.test(await txt('#temelRaporBody')));
    check('temel rapor yazdır düğmesi', await ev("!!document.querySelector('#temelRaporPrintBtn')"));
    await shot('atolye-temel-rapor');
    await click('#atolyeModeSummaryBtn');
    await waitFor("document.querySelector('#summaryWorkspace')?.hidden === false", 4000, 'özet atölyesine dönüş');
    check(
      'özet atölyesine dönülür',
      await ev("document.querySelector('#atolyeModeSummaryBtn')?.getAttribute('aria-selected') === 'true'")
    );
    check(
      'atölye mod seçici var',
      await ev("!!document.querySelector('#summaryMode [data-sum-mode=\"record\"]') && !!document.querySelector('#summaryMode [data-sum-mode=\"case\"]')")
    );
    check(
      'dosya özeti kayıt altında değil',
      await ev("!document.querySelector('#summaryRecordPanel #summaryCaseDraft') && !!document.querySelector('#summaryCasePanel #summaryCaseDraft')")
    );
    await click('#summaryModeCaseBtn');
    await waitFor(
      "document.querySelector('#summaryCasePanel')?.hidden === false && document.querySelector('#summaryRecordPanel')?.hidden === true",
      4000,
      'dosya modu'
    );
    check('dosya modu açılır', await ev("document.querySelector('#summaryModeCaseBtn')?.getAttribute('aria-selected') === 'true'"));
    await click('#summaryModeRecordBtn');
    await waitFor("document.querySelector('#summaryRecordPanel')?.hidden === false", 4000, 'kayıt modu');
    check('kayıt moduna dönülür', await ev("document.querySelector('#summaryModeRecordBtn')?.getAttribute('aria-selected') === 'true'"));
    await click('#summaryScopeBtn');
    await waitFor("document.querySelector('#summaryScopeDrawer')?.classList.contains('open')", 4000, 'kapsam çekmecesi');
    check(
      'kapsam sağ çekmecede açılır',
      await ev("document.querySelector('#summaryScopeDrawer')?.classList.contains('open') && document.querySelector('#summaryScopeBackdrop')?.hidden === false")
    );
    check(
      'kapsam çekmecesi sayfayı itmez',
      await ev("getComputedStyle(document.querySelector('#summaryScopeDrawer')).position === 'fixed'")
    );
    await click('#closeSummaryScope');
    await waitFor("document.querySelector('#summaryScopeDrawer')?.classList.contains('open') === false", 4000, 'kapsam çekmecesi kapanır');
    check('kapsam çekmecesi kapanır', true);
    check('özet atölyesi kayıt listesi taşır', await ev("document.querySelectorAll('#summaryRecordList .sum-record').length >= 1"));
    check('özet kapsam paneli var', await ev("!!document.querySelector('#summaryScopePanel')"));
    check('özet kapsamı isteğe bağlı', await ev("document.querySelectorAll('#summaryScopePanel [data-sum-scope]').length >= 10"));
    check('özet etiketleri ayrı', await ev("!!document.querySelector('#summaryScopePanel [data-sum-scope=\"speakerLabel\"]') && !!document.querySelector('#summaryScopePanel [data-sum-scope=\"personLabel\"]')"));
    check('özet tüm alanları aç düğmesi', await ev("!!document.querySelector('#summaryScopePanel [data-sum-scope-all]')"));
    check(
      'özet boyutu seçici var',
      await ev("!!document.querySelector('#summaryBulletMode') && document.querySelectorAll('#summaryBulletMode option').length >= 3")
    );
    await ev("(()=>{const s=document.querySelector('#summaryBulletMode');s.value='full';s.dispatchEvent(new Event('change',{bubbles:true}));return true})()");
    check('özet boyutu saklanır', await ev("localStorage.getItem('akis.summaryBulletMode')==='full'"));
    check('özet istemi seçilen sayıyı taşır', await ev("/8–30/.test(document.querySelector('#summaryPayload')?.textContent||'')"));
    check('bağlamı algıla düğmesi var', await ev("!!document.querySelector('#summaryDetectContextBtn')"));
    await click('#summaryDetectContextBtn');
    await waitFor("/Bağlam penceresi algılandı/.test(document.querySelector('#summaryStatus')?.textContent||'')", 5000, 'bağlam algıla');
    check('bağlam penceresi algılanır', await ev("localStorage.getItem('akis.summaryContextTokens')==='67330'"));
    check('bağlam türü çalışma', await ev("localStorage.getItem('akis.summaryContextKind')==='runtime'"));
    check(
      'bağlam türü çekmecede görünür',
      await ev("/güvenli pay/i.test(document.querySelector('#summaryContextKind')?.textContent||'')")
    );
    await click('#summaryScopePanel [data-sum-scope-all]');
    check(
      'tüm alanlar açılınca kimlik uyarısı',
      await ev("/Kimlik çıkarımı riski/.test(document.querySelector('#summaryPayload')?.textContent||'')")
    );
    await click('#summaryScopePanel [data-sum-scope-reset]');
    check('özet gönderim önizlemesi var', await ev("!!document.querySelector('#summaryPayload .sum-payload')"));
    await ev("(()=>{const d=document.querySelector('#summaryPayload details');if(d)d.open=true;return !!d})()");
    check('özet istemi görünür', /\[SİSTEM\]/.test(await txt('#summaryPayload')));
    check('özet istemi bölüm notlarını taşır', /B001/.test(await txt('#summaryPayload')));
    check('model adı görünmez', await ev("!document.querySelector('#summaryWorkspace')?.textContent.includes('fake-summary')"));
    await ev(
      "(()=>{const cb=document.querySelector('#summaryScopePanel [data-sum-scope=\"singleRequest\"]');if(!cb)return false;cb.checked=true;cb.dispatchEvent(new Event('change',{bubbles:true}));return true})()"
    );
    check('özet tek istek sınırı alanı', await ev("!!document.querySelector('#summarySingleMaxChars')"));
    await ev(
      "(()=>{const el=document.querySelector('#summarySingleMaxChars');if(!el)return false;el.value='50000';el.dispatchEvent(new Event('change',{bubbles:true}));return true})()"
    );
    check('tek istek sınırı saklanır', await ev("localStorage.getItem('akis.summarySingleMaxChars')==='50000'"));
    check('özet zaman aşımı alanı', await ev("!!document.querySelector('#summaryTimeoutSec')"));
    await ev(
      "(()=>{const el=document.querySelector('#summaryTimeoutSec');if(!el)return false;el.value='180';el.dispatchEvent(new Event('change',{bubbles:true}));return true})()"
    );
    check('zaman aşımı saklanır', await ev("localStorage.getItem('akis.summaryTimeoutSec')==='180'"));
    check('özet canlı ölçüm alanı', await ev("!!document.querySelector('#summaryMetrics')"));
    await ev(
      "(()=>{const el=document.querySelector('#summaryContextTokens');if(!el)return false;el.value='1000';el.dispatchEvent(new Event('change',{bubbles:true}));return true})()"
    );
    check('bağlam taşması uyarısı', await ev("/SIĞMIYOR/.test(document.querySelector('#summaryPayload')?.textContent||'')"));
    await ev(
      "(()=>{const el=document.querySelector('#summaryContextTokens');if(!el)return false;el.value='67330';el.dispatchEvent(new Event('change',{bubbles:true}));return true})()"
    );
    check('bağlam penceresi saklanır', await ev("localStorage.getItem('akis.summaryContextTokens')==='67330'"));
    check('özet tek istek seçilir', await ev("/Tek istek/.test(document.querySelector('#summaryPayload')?.textContent||'')"));
    await click('#summaryStartBtn');
    await waitFor("!!document.querySelector('#confirmDialog')?.open", 5000, 'özet onayı');
    check('özet kapsamı gösterir', /tek istek|parça/.test(await txt('#confirmDialog')));
    await click('#confirmOk');
    await waitFor("!!document.querySelector('#summaryDraft .sum-bullets li')", 15000, 'özet taslağı');
    await shot('atolye-kayit-taslagi');
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await sleep(300);
    check(
      'atölye mobil yatay taşmaz',
      await ev("(()=>{const w=document.querySelector('#summaryWorkspace');return !!w && w.scrollWidth <= w.clientWidth + 1;})()")
    );
    check(
      'atölye mobil doğrulama görünür',
      await ev("(()=>{const e=document.querySelector('#summaryDraft [data-sum-verify]');if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0;})()")
    );
    check(
      'atölye mobil kabul düğmesi görünür',
      await ev("(()=>{const e=document.querySelector('#summaryDraft [data-sum-action=\"accept\"]');if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0;})()")
    );
    await shot('atolye-mobil');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(300);
    await click('#summaryDraft [data-sum-bulk="verify"]');
    check('toplu doğrula tümünü işaretler', await ev("[...document.querySelectorAll('#summaryDraft [data-sum-verify]')].every(cb=>cb.checked)"));
    await click('#summaryDraft [data-sum-bulk="unverify"]');
    check('toplu geri al temizler', await ev("[...document.querySelectorAll('#summaryDraft [data-sum-verify]')].every(cb=>!cb.checked)"));
    await click('#summaryDraft [data-sum-bulk="ack"]');
    check('toplu uyarı işaretler', await ev("[...document.querySelectorAll('#summaryDraft [data-sum-ack]')].every(cb=>cb.checked)"));
    await click('#summaryDraft [data-sum-bulk="unack"]');
    check('toplu uyarı geri alır', await ev("[...document.querySelectorAll('#summaryDraft [data-sum-ack]')].every(cb=>!cb.checked)"));
    check('özet taslağı atıf taşır', await ev("!!document.querySelector('#summaryDraft .sum-cite')"));
    check('özet kullanım ölçümü görünür', /Son yanıt|Bağlam/.test(await txt('#summaryMetrics')));
    await click('#summaryDraft .sum-cite');
    await waitFor("/B\\d{3}/.test(document.querySelector('#summarySource')?.textContent||'')", 4000, 'kaynak paneli');
    check('özet atfı kaynağı gösterir', /İncelemeye git/.test(await txt('#summarySource')));
    check(
      'özet taslağı raporda görünmez',
      await ev("!document.querySelector('#reportPreview .sum-bullets') && !document.querySelector('#reportPaper .sum-bullets')")
    );
    // Toplu özet (tek kayıt; sahte model)
    await click('#summaryBatchBtn');
    await waitFor("!!document.querySelector('#confirmDialog')?.open", 5000, 'toplu özet onayı');
    check('toplu özet kapsamı gösterir', /kayıt sırayla/.test(await txt('#confirmDialog')));
    await click('#confirmOk');
    await waitFor("/Toplu özet bitti/.test(document.querySelector('#summaryStatus')?.textContent||'')", 20000, 'toplu özet');
    check('toplu özet tamamlanır', /Toplu özet bitti/.test(await txt('#summaryStatus')));
    await waitFor("!!document.querySelector('#summaryDraft .sum-bullets li')", 15000, 'toplu sonrası taslak');
    // Doğrulama kapısı
    check(
      'doğrulanmamışken kabul kapalı',
      await ev("document.querySelector('#summaryDraft [data-sum-action=\"accept\"]')?.disabled === true")
    );
    await ev(
      "document.querySelectorAll('#summaryDraft [data-sum-verify]').forEach(cb=>{cb.checked=true;cb.dispatchEvent(new Event('change',{bubbles:true}))})"
    );
    check('özet uyarı gösterir', await ev("!!document.querySelector('#summaryDraft .sum-warn')"));
    check(
      'uyarı işaretlenmeden kabul kapalı',
      await ev("document.querySelector('#summaryDraft [data-sum-action=\"accept\"]')?.disabled === true")
    );
    await ev(
      "document.querySelectorAll('#summaryDraft [data-sum-ack]').forEach(cb=>{cb.checked=true;cb.dispatchEvent(new Event('change',{bubbles:true}))})"
    );
    await waitFor(
      "document.querySelector('#summaryDraft [data-sum-action=\"accept\"]')?.disabled === false",
      4000,
      'doğrulama kapısı açılsın'
    );
    check('doğrulanınca kabul açılır', true);
    // Madde düzenleme
    await click('#summaryDraft [data-sum-edit]');
    await waitFor("!!document.querySelector('#summaryDraft textarea[data-sum-edit-input]')", 4000, 'madde düzenleme');
    await ev(
      "(()=>{const ta=document.querySelector('#summaryDraft textarea[data-sum-edit-input]');if(!ta)return false;ta.value='Düzenlenmiş özet maddesi.';return true})()"
    );
    await click('#summaryDraft [data-sum-save-edit]');
    await waitFor("/Düzenlenmiş özet maddesi/.test(document.querySelector('#summaryDraft')?.textContent||'')", 4000, 'düzenleme kaydı');
    check('madde düzenlenir', true);
    check(
      'düzenleme doğrulamayı sıfırlar',
      await ev("document.querySelector('#summaryDraft [data-sum-action=\"accept\"]')?.disabled === true")
    );
    await ev(
      "document.querySelectorAll('#summaryDraft [data-sum-verify]').forEach(cb=>{cb.checked=true;cb.dispatchEvent(new Event('change',{bubbles:true}))});" +
        "document.querySelectorAll('#summaryDraft [data-sum-ack]').forEach(cb=>{cb.checked=true;cb.dispatchEvent(new Event('change',{bubbles:true}))})"
    );
    await waitFor(
      "document.querySelector('#summaryDraft [data-sum-action=\"accept\"]')?.disabled === false",
      4000,
      'yeniden doğrulama'
    );
    // Panoya kopyalama
    await ev(
      "(()=>{try{navigator.clipboard.writeText=async(t)=>{window.__copied=t;};}catch(e){}document.execCommand=(c)=>{const el=document.activeElement;if(el&&el.value)window.__copied=el.value;return true;};})()"
    );
    await click('#summaryDraft [data-sum-copy="record"]');
    await waitFor("typeof window.__copied==='string' && window.__copied.length>0", 3000, 'pano kopyası');
    check('özet panoya kopyalanır', /Kayıt özeti/.test(await ev("window.__copied||''")));
    await click('#summaryDraft [data-sum-accept-read="record"]');
    await waitFor("!!document.querySelector('#summaryReadingDialog[open]')", 4000, 'kayıt okuma notu');
    await shot('atolye-okuma-notu');
    check('kayıt özeti kabul edilir', /Kabul edildi/.test(await txt('#summaryDraft')));
    check('dosyayı oku düğmesi açılır', await ev("document.querySelector('#summaryReadingBtn')?.disabled === false"));
    check('okuma notu damgası', /RAPORA GİRMEZ/.test(await txt('#summaryReadingDialog')));
    check('okuma notu atıf taşır', /\[B\d{3}\]/.test(await txt('#summaryReadingDialog')));
    await click('#summaryReadingClose');
    await waitFor("!document.querySelector('#summaryReadingDialog')?.open", 3000, 'okuma notu kapanır');
    await click('#summaryModeCaseBtn');
    await waitFor("document.querySelector('#summaryCasePanel')?.hidden === false", 4000, 'dosya özeti modu');
    await click('#summaryCaseBtn');
    await waitFor("!!document.querySelector('#confirmDialog')?.open", 5000, 'dosya özeti onayı');
    await click('#confirmOk');
    await waitFor("!!document.querySelector('#summaryCaseDraft .sum-bullets li')", 15000, 'dosya özeti');
    await shot('atolye-dosya-ozeti');
    await click('#summaryCaseDraft [data-sum-case-bulk="verify"]');
    check(
      'dosya özeti toplu doğrulanır',
      await ev("[...document.querySelectorAll('#summaryCaseDraft [data-sum-case-verify]')].every(cb=>cb.checked)")
    );
    await click('#summaryCaseDraft [data-sum-case-bulk="unverify"]');
    check(
      'dosya özeti toplu geri alınır',
      await ev("[...document.querySelectorAll('#summaryCaseDraft [data-sum-case-verify]')].every(cb=>!cb.checked)")
    );
    check('dosya özeti kayıt atfı taşır', /K1/.test(await txt('#summaryCaseDraft')));
    check('dosya özeti istemi görünür', await ev("!!document.querySelector('#summaryCasePayload .sum-payload')"));
    check('dosya özeti istemi sistem taşır', await ev("/\\[SİSTEM\\]/.test(document.querySelector('#summaryCasePayload')?.textContent||'')"));
    check('dosya özeti istemi kayıt atfı taşır', await ev("/K1 =/.test(document.querySelector('#summaryCasePayload')?.textContent||'')"));
    check(
      'dosya özeti doğrulanmadan kabul kapalı',
      await ev("document.querySelector('#summaryCaseDraft [data-sum-case-action=\"accept\"]')?.disabled === true")
    );
    await ev(
      "document.querySelectorAll('#summaryCaseDraft [data-sum-case-verify]').forEach(cb=>{cb.checked=true;cb.dispatchEvent(new Event('change',{bubbles:true}))});" +
        "document.querySelectorAll('#summaryCaseDraft [data-sum-case-ack]').forEach(cb=>{cb.checked=true;cb.dispatchEvent(new Event('change',{bubbles:true}))})"
    );
    await waitFor(
      "document.querySelector('#summaryCaseDraft [data-sum-case-action=\"accept\"]')?.disabled === false",
      4000,
      'dosya özeti doğrulama kapısı'
    );
    await click('#summaryAcceptReadBtn');
    await waitFor("!!document.querySelector('#confirmDialog')?.open", 5000, 'hazırları kabul et onayı');
    check('hazırları kabul et kapsamı', /dosya özeti/.test(await txt('#confirmDialog')));
    await click('#confirmOk');
    await waitFor("!!document.querySelector('#summaryReadingDialog[open]')", 5000, 'dosya okuma notu');
    await shot('atolye-dosya-okuma-notu');
    check('dosya özeti kabul edilir', /Kabul edildi/.test(await txt('#summaryCaseDraft')));
    check('dosya okuma notu K1 taşır', /K1/.test(await txt('#summaryReadingDialog')));
    check('dosya okuma notu dosya özetini taşır', /Dosya geneli değerlendirme/.test(await txt('#summaryReadingDialog')));
    await click('#summaryReadingClose');
    await waitFor("!document.querySelector('#summaryReadingDialog')?.open", 3000, 'dosya okuma notu kapanır');
    check('özet rapor çıktısını değiştirmez', await ev("!document.querySelector('#reportPreview .sum-bullets')"));
    await click('[data-view="review"]');
    await waitFor("document.body.dataset.view==='review'", 6000, 'incelemeye dönüş');

    // ---- v2.540 — Çevrimdışı, kalıcı depolama, dinleme oturumu -----------
    check('PWA manifest bağlı', await ev("!!document.querySelector('link[rel=manifest]')"));
    check('kalıcı depolama API var', await ev("!!(navigator.storage && navigator.storage.persist)"));
    check('medya oturumu API var', await ev("'mediaSession' in navigator"));
    await ev('navigator.serviceWorker.ready.then(() => true)');
    if (!(await ev('!!navigator.serviceWorker.controller'))) {
      await ev("window.__testReload = '1'");
      await send('Page.reload');
      await waitFor("document.readyState==='complete' && !!document.querySelector('#railNav .nav-item') && window.__testReload !== '1'", 15000, 'SW denetimi için yeniden yükleme');
      await sleep(600);
    }
    check('service worker sayfayı denetliyor', await ev('!!navigator.serviceWorker.controller'));
    // Model önbelleği ayrı bir cache olabilir; uygulama kabuğunu taşıyan
    // cache'i ada göre değil, içeriğine göre bul.
    await waitFor("(async () => { const ks = await caches.keys(); for (const k of ks) { const c = await caches.open(k); if ((await c.keys()).length > 10) return true; } return false; })()", 10000, 'SW önbelleği');
    await send('Network.enable');
    await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    await ev("window.__testReload = '1'");
    await send('Page.reload');
    await waitFor("document.readyState==='complete' && !!document.querySelector('#railNav .nav-item') && window.__testReload !== '1'", 15000, 'çevrimdışı açılış');
    check('çevrimdışı: uygulama açılır', await ev("!!document.querySelector('#railNav .nav-item')"));
    check('çevrimdışı: rota korunur', (await ev('location.hash')).startsWith('#/inceleme'), await ev('location.hash'));
    await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

    // ---- v2.926 — Dalgada TEK TIK bölümü seçer ---------------------------
    // Kullanıcı: "dalga üzerinde iken seçemiyorum, yanlış yere alıyorum."
    // Tıklama yalnız konuma gidiyordu. Artık tıklanan andaki bölüm seçilir;
    // sınıra 14 px yakınken davranış değişmez (sınır sürüklenir).
    await waitFor("!!document.querySelector('#audioDetail [data-manual]')", 15000, 'inceleme ekranı');
    await click('#audioDetail [data-manual]');
    const waveSegCount = await ev("document.querySelectorAll('#audioDetail .seg-item').length");
    const activeBeforeClick = await ev("document.querySelector('#audioDetail .seg-item.is-active')?.dataset.segItem");
    const waveRect = await ev("(()=>{const c=document.querySelector('#audioDetail canvas.wave-canvas');if(!c)return null;const b=c.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height};})()");
    if (!waveRect) throw new Error('dalga tuvali yok');
    const wx = Math.round(waveRect.x + waveRect.w * 0.04);
    const wy = Math.round(waveRect.y + waveRect.h / 2);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: wx, y: wy, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: wx, y: wy, button: 'left', clickCount: 1 });
    await sleep(400);
    const activeAfterClick = await ev("document.querySelector('#audioDetail .seg-item.is-active')?.dataset.segItem");
    check(
      'dalga tek tık bölümü seçer',
      waveSegCount >= 2 && activeBeforeClick === String(waveSegCount - 1) && activeAfterClick === '0',
      `${waveSegCount} bölüm · önce ${activeBeforeClick} → sonra ${activeAfterClick}`
    );

    // ---- v2.927 — Kapsam boşluğu: "Dinle" YALNIZ boşluğu çalar -----------
    // 2. bölümün başlangıcı dalgada 8 sn'ye sürüklenir → 5–8 sn boşluk doğar.
    // Eski kod boşluk kısa diye en az 4 sn çalıyor, sonraki bölüme taşıyordu.
    await ev("document.querySelector('#audioDetail .seg-item[data-seg-item=\"1\"]').click()");
    await sleep(300);
    const dragInfo = await ev("(()=>{const c=document.querySelector('#audioDetail canvas.wave-canvas');const p=document.querySelector('#audioDetail audio');if(!c||!p)return null;const b=c.getBoundingClientRect();const d=Number(p.duration)||47;return {x:b.x,y:b.y,w:b.width,h:b.height,d};})()");
    if (!dragInfo) throw new Error('dalga/oynatıcı yok');
    const dx5 = Math.round(dragInfo.x + dragInfo.w * (5 / dragInfo.d));
    const dx8 = Math.round(dragInfo.x + dragInfo.w * (8 / dragInfo.d));
    const dy = Math.round(dragInfo.y + dragInfo.h / 2);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: dx5, y: dy, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: dx8, y: dy, button: 'left' });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: dx8, y: dy, button: 'left', clickCount: 1 });
    await sleep(500);
    await ev("document.querySelector('#audioDetail [data-coverage]').click()");
    await waitFor("!!document.querySelector('#audioDetail .coverage-panel:not([hidden]) [data-cov-play]')", 5000, 'kapsam boşluğu');
    await shot('92-kapsam-boslugu');
    const gapRangeText = await ev("document.querySelector('#audioDetail .coverage-panel .cov-range')?.textContent||''");
    const gapEnd = (() => {
      const m2 = String(gapRangeText).match(/(\d+):(\d+)\.(\d+)\s*$/);
      return m2 ? Number(m2[1]) * 60 + Number(m2[2]) + Number('0.' + m2[3]) : NaN;
    })();
    await ev("document.querySelector('#audioDetail .coverage-panel [data-cov-play]').click()");
    await sleep(400);
    const gapActive = await ev("document.querySelector('#audioDetail .seg-item.is-active')?.dataset.segItem");
    await sleep(4100);
    const gapPos = await ev("(()=>{const p=document.querySelector('#audioDetail audio');return p?Number(p.currentTime):-1})()");
    check(
      'boşluk dinlemesi boşluğun TAM sonunda durur',
      /00:00:05\.000/.test(gapRangeText) && Number.isFinite(gapEnd) && Math.abs(gapPos - gapEnd) <= 0.04,
      `${gapRangeText.trim()} · durdu ${gapPos.toFixed(3)} (uç ${gapEnd}) · seçili ${gapActive}`
    );
    check('boşluk Dinle komşu bölümü seçer (ayrı Git yok)', gapActive === '1', `seçili ${gapActive}`);

    // Bağlam: 1,2 sn önce başlar, 1,2 sn sonra TAM durur (duvar saati yok).
    await ev("document.querySelector('#audioDetail .coverage-panel [data-cov-context]').click()");
    await sleep(500);
    const ctxStart = await ev("(()=>{const p=document.querySelector('#audioDetail audio');return p?Number(p.currentTime):-1})()");
    await sleep(5700);
    const ctxEnd = await ev("(()=>{const p=document.querySelector('#audioDetail audio');return p?Number(p.currentTime):-1})()");
    // Ölçüm tıklamadan ~0,5 sn sonra: 3,8 sn'den başlayıp ilerlemiş olmalı.
    check('bağlam 1,2 sn önce başlar', ctxStart >= 3.75 && ctxStart <= 4.7, `başladı ${ctxStart.toFixed(3)}`);
    check(
      'bağlam +1,2 sn’de tam durur',
      Number.isFinite(gapEnd) && Math.abs(ctxEnd - (gapEnd + 1.2)) <= 0.06,
      `durdu ${ctxEnd.toFixed(3)} (uç ${(gapEnd + 1.2).toFixed(3)})`
    );

    // ---- v2.929 — Seçim kutusu TAM etiketi gösterir (kırpma yok) ----------
    // Atanmamış bölümün yer tutucusu uzundur ("— Konuşmacı seçilmedi —").
    // Panel daraltılınca <select> metni kırpardı; görünür yüzey artık SARAR.
    await ev(`(()=>{const p=document.querySelector('#segmentPanelBody');const s=[...p.querySelectorAll('select[data-key="speaker"]')].find(x=>x.getBoundingClientRect().height>0);if(!s)return false;s.value='';s.dispatchEvent(new Event('change',{bubbles:true}));return true})()`);
    await sleep(350);
    await ev("document.querySelector('#view-audio').style.setProperty('--rv-right','180px')");
    await sleep(350);
    const selView = await ev(`(() => {
      const p = document.querySelector('#segmentPanelBody');
      const s = [...p.querySelectorAll('select[data-key="speaker"]')].find((x) => x.getBoundingClientRect().height > 0);
      const w = s && s.closest('.sel-view-wrap');
      const v = w && w.querySelector('.sel-view');
      if (!s || !v) return null;
      const r = s.getBoundingClientRect();
      const opt = s.options[s.selectedIndex];
      return {
        view: v.textContent,
        opt: opt ? opt.textContent : '',
        viewH: Math.round(v.getBoundingClientRect().height),
        clipped: v.scrollHeight > v.clientHeight + 1,
        top: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.tagName || ''
      };
    })()`);
    await shot('93-secim-kutusu');
    await ev("document.querySelector('#view-audio').style.removeProperty('--rv-right')");
    check('seçim kutusu seçili etiketi gösterir', !!selView && selView.view === selView.opt && selView.view.includes('Konuşmacı seçilmedi'), selView ? selView.view : 'yok');
    check('dar panelde metin kırpılmaz (sarar)', !!selView && selView.viewH > 32 && !selView.clipped, selView ? `h=${selView.viewH} kırpıldı=${selView.clipped}` : '');
    check('asıl select tıklama hedefi kalır', !!selView && selView.top === 'SELECT', selView ? selView.top : '');

    // ---- v2.930 — Deşifre alanındaki "Kare al" DOĞRU andan kare alır -------
    // İki <video> vardır (Inspector görsel bağlam + deşifre monitörü). Eski kod
    // Inspector videosunu önce seçtiği için kare 0. saniyeden/siyah alınıyordu.
    // Burada 4 sn'lik renkli bir WebM üretilir: 0–1 kırmızı, 1–2 yeşil,
    // 2–3 mavi, 3–4 sarı. Ses oynatıcısı 2,5. saniyeye alınır; alınan karenin
    // MAVİ ve zaman etiketinin 00:00:02.5 olduğu doğrulanır.
    const videoB64 = await ev(`(async () => {
      const c = document.createElement('canvas'); c.width = 320; c.height = 180;
      const ctx = c.getContext('2d');
      const stream = c.captureStream(30);
      const rec = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp8' });
      const chunks = [];
      rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      const stopped = new Promise((r) => { rec.onstop = r; });
      rec.start(200);
      const t0 = performance.now();
      const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00'];
      await new Promise((resolve) => {
        const tick = () => {
          const t = (performance.now() - t0) / 1000;
          if (t >= 4) { resolve(); return; }
          ctx.fillStyle = colors[Math.min(3, Math.floor(t))];
          ctx.fillRect(0, 0, c.width, c.height);
          requestAnimationFrame(tick);
        };
        tick();
      });
      rec.stop();
      await stopped;
      const blob = new Blob(chunks, { type: 'video/webm' });
      const buf = await blob.arrayBuffer();
      let s = '';
      const bytes = new Uint8Array(buf);
      for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      return btoa(s);
    })()`);
    await ev(`(() => {
      const bin = atob(${JSON.stringify(videoB64)});
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const file = new File([bytes], 'kare_test.webm', { type: 'video/webm' });
      const dt = new DataTransfer();
      dt.items.add(file);
      const input = document.querySelector('#audioInput');
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    })()`);
    await waitFor("!!document.querySelector('#intakeDialog[open]')", 10000, 'video teslim bilgisi');
    await click('#intakeSkip');
    await waitFor("document.querySelectorAll('#audioList .material-chip').length >= 2", 15000, 'video kaydı listeye girdi');
    await ev("document.querySelectorAll('#audioList .material-chip')[1].click()");
    await waitFor("!!document.querySelector('#audioDetail video.review-video-monitor')", 15000, 'video monitörü');
    await waitFor("document.querySelector('#audioDetail video.review-video-monitor')?.readyState >= 1", 15000, 'video metadata');
    await ev(`(async () => {
      const p = document.querySelector('#audioDetail audio');
      p.currentTime = 2.5;
      await new Promise((r) => { p.addEventListener('seeked', r, { once: true }); setTimeout(r, 800); });
      return true;
    })()`);
    await sleep(600);
    const videoReady = await ev(`(() => {
      const rv = document.querySelector('#audioDetail video.review-video-monitor');
      const p = document.querySelector('#audioDetail audio');
      return { rv: rv ? { w: rv.videoWidth, t: rv.currentTime, rs: rv.readyState } : null, p: p ? p.currentTime : -1 };
    })()`);
    check('deşifre video monitörü hazır', !!videoReady.rv && videoReady.rv.w > 0, JSON.stringify(videoReady));
    await ev("document.querySelector('#audioDetail .review-video-monitor-wrap [data-capture-frame]').click()");
    await waitFor("/Kare alındı/.test(document.querySelector('#toast')?.textContent||'')", 8000, 'kare alma bildirimi');
    await waitFor("!!document.querySelector('#audioDetail .visual-current img.visual-thumb')", 8000, 'görsel bağlam küçük resmi');
    const frame = await ev(`(async () => {
      const img = document.querySelector('#audioDetail .visual-current img.visual-thumb');
      const meta = img && img.closest('.visual-item')?.querySelector('.visual-meta')?.textContent || '';
      if (!img) return null;
      const im = new Image();
      im.src = img.src;
      await im.decode();
      const c = document.createElement('canvas');
      c.width = im.naturalWidth; c.height = im.naturalHeight;
      c.getContext('2d').drawImage(im, 0, 0);
      const d = c.getContext('2d').getImageData(Math.floor(c.width / 2), Math.floor(c.height / 2), 1, 1).data;
      return { r: d[0], g: d[1], b: d[2], w: c.width, h: c.height, meta: meta.replace(/\\s+/g, ' ').trim() };
    })()`);
    check(
      'kare al deşifredeki andan alınır (mavi kare, 2,5. saniye)',
      !!frame && frame.b > 150 && frame.r < 110 && frame.g < 110 && /00:00:02\.[45]/.test(frame.meta),
      frame ? `RGB ${frame.r},${frame.g},${frame.b} · ${frame.meta}` : 'kare yok'
    );
    await shot('94-kare-al');

    // ---- v2.930 — Monitör: Büyüt / çift tık / Ctrl+tekerlek ----------------
    const bigBtn = "document.querySelector('#audioDetail [data-video-large]')";
    await ev(`${bigBtn}.click()`);
    await sleep(300);
    const largeState = await ev(`(() => { const w = document.querySelector('#audioDetail .review-video-monitor-wrap'); const b = ${bigBtn}; const r = w.getBoundingClientRect(); return { floating: w.classList.contains('is-floating'), large: w.classList.contains('is-large'), w: Math.round(r.width), label: b.textContent }; })()`);
    check('Büyüt monitörü serbest ve geniş yapar', largeState.floating && largeState.large && largeState.w > 400 && largeState.label === 'Normal', JSON.stringify(largeState));
    await ev(`${bigBtn}.click()`);
    await sleep(250);
    const normalState = await ev(`(() => { const w = document.querySelector('#audioDetail .review-video-monitor-wrap'); return { floating: w.classList.contains('is-floating'), label: ${bigBtn}.textContent }; })()`);
    check('Normal monitörü satırına döndürür', !normalState.floating && normalState.label === 'Büyüt', JSON.stringify(normalState));
    await ev("(() => { const w = document.querySelector('#audioDetail .review-video-monitor-wrap'); w.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })); return true; })()");
    await sleep(300);
    const dblState = await ev("(() => { const w = document.querySelector('#audioDetail .review-video-monitor-wrap'); return { floating: w.classList.contains('is-floating'), large: w.classList.contains('is-large') }; })()");
    check('monitöre çift tık büyütür', dblState.floating && dblState.large, JSON.stringify(dblState));
    const beforeWheel = await ev("Math.round(document.querySelector('#audioDetail .review-video-monitor-wrap').getBoundingClientRect().width)");
    await ev("(() => { const w = document.querySelector('#audioDetail .review-video-monitor-wrap'); w.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, ctrlKey: true, deltaY: 120 })); return true; })()");
    await sleep(250);
    const afterWheel = await ev("Math.round(document.querySelector('#audioDetail .review-video-monitor-wrap').getBoundingClientRect().width)");
    check('Ctrl+tekerlek monitörü küçültür', afterWheel < beforeWheel && afterWheel >= 240, `${beforeWheel} → ${afterWheel}`);
    await ev(`${bigBtn}.click()`);
    await sleep(200);

    // ---- v2.932 — Sıradaki iş ↔ rapor kapısı + kontrol paneli yerleşimi ---
    // Kullanıcı: rapor ekranındaki hata/kontrol grubu iş akışında da görünmeli.
    await ev("document.querySelector('#sbNextWork')?.click()");
    await waitFor("!!document.querySelector('#nextWorkDialog[open]')", 6000, 'sıradaki iş diyaloğu');
    const nwGate = await ev(`(() => {
      const d = document.querySelector('#nextWorkDialog');
      const line = d.querySelector('.nw-file-line');
      return {
        line: !!line,
        rows: d.querySelectorAll('[data-nw-ready]').length,
        reportBtn: !!d.querySelector('[data-nw-report]'),
        statusGate: !!document.querySelector('#sbFileGateWrap') && !document.querySelector('#sbFileGateWrap').hidden,
        text: line ? line.innerText.replace(/\s+/g, ' ').trim().slice(0, 160) : ''
      };
    })()`);
    check(
      'sıradaki iş yalnız kayıt işlerini listeler; dosya kapısı tek satır',
      nwGate.line && nwGate.rows === 0 && nwGate.reportBtn && nwGate.statusGate,
      JSON.stringify(nwGate)
    );
    await ev("document.querySelector('#nextWorkDialog [data-nw-report]').click()");
    await waitFor("document.body.dataset.view==='report' && document.querySelector('#reportSide')?.classList.contains('open')", 8000, 'rapor kontrol paneli');
    const reportLayout = async () =>
      ev(`(() => {
        const body = document.querySelector('#reportSide .drawer-body');
        const warn = document.querySelector('#reportWarning');
        const list = warn ? warn.querySelector('.rw-list') : null;
        const side = document.querySelector('#reportSide');
        return {
          bodyOverflow: body ? body.scrollWidth - body.clientWidth : -1,
          warnOverflow: warn ? warn.scrollWidth - warn.clientWidth : -1,
          warningItems: list ? list.children.length : 0,
          sideW: side ? Math.round(side.getBoundingClientRect().width) : 0,
          pageOverflow: document.documentElement.scrollWidth - innerWidth
        };
      })()`);
    const scopeNote = await ev("!!document.querySelector('#reportReadiness [data-report-to-record-work]')");
    check('rapor kontrolü kayıt işlerine bağlantı verir', scopeNote);
    const layout1440 = await reportLayout();
    check('rapor öncesi kontrol madde listesi', layout1440.warningItems >= 1, JSON.stringify(layout1440));
    check('kontrol paneli 1440 px yatay taşmaz', layout1440.bodyOverflow <= 1 && layout1440.warnOverflow <= 1 && layout1440.pageOverflow <= 0, JSON.stringify(layout1440));
    await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 768, deviceScaleFactor: 1, mobile: false });
    await sleep(500);
    const layout1024 = await reportLayout();
    check('kontrol paneli 1024 px yatay taşmaz', layout1024.bodyOverflow <= 1 && layout1024.warnOverflow <= 1 && layout1024.pageOverflow <= 0, JSON.stringify(layout1024));
    await shot('95-rapor-kontrol-1024');
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await sleep(500);
    const layout390 = await reportLayout();
    check('kontrol paneli 390 px yatay taşmaz', layout390.bodyOverflow <= 1 && layout390.warnOverflow <= 1 && layout390.pageOverflow <= 0, JSON.stringify(layout390));
    await shot('96-rapor-kontrol-390');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(300);

    // ---- v2.934 — “Anlaşılmadı (durum)” ≠ “Anlaşılmıyor (metin)” -----------
    await click('[data-view="review"]');
    await sleep(700);
    await ev("document.querySelectorAll('#audioList .material-chip')[0]?.click()");
    await waitFor("!!document.querySelector('#segmentPanelBody textarea[data-key=\"text\"]')", 10000, 'bölüm metni');
    await ev("document.querySelector('#audioDetail .seg-item')?.click()");
    await sleep(300);
    await fill('#segmentPanelBody textarea[data-key="text"]', 'bir [anlaşılmıyor] söz');
    await sleep(500);
    const filterLabels = await ev(`(() => {
      const d = document.querySelector('#audioDetail');
      const t = d.querySelector('[data-seg-filter="inaudibleText"]');
      const s = d.querySelector('[data-seg-filter="inaudible"]');
      return { textChip: !!t, textLabel: t ? t.innerText.replace(/\s+/g, ' ').trim() : '', statusLabel: s ? s.innerText.replace(/\s+/g, ' ').trim() : '' };
    })()`);
    check('“Anlaşılmıyor (metin)” süzgeci görünür', filterLabels.textChip && /Metin/.test(filterLabels.textLabel), JSON.stringify(filterLabels));
    check('“Anlaşılmadı (durum)” süzgeci ayrı', /Anlaşılmadı/.test(filterLabels.statusLabel) && !/Metin/.test(filterLabels.statusLabel), filterLabels.statusLabel);
    await ev("document.querySelector('#audioDetail [data-seg-filter=\"inaudibleText\"]').click()");
    await sleep(500);
    const textFiltered = await ev("document.querySelectorAll('#audioDetail .seg-item').length");
    check('metin etiketi süzgeci bölümü gösterir', textFiltered >= 1, String(textFiltered));
    // Boş süzgeç uygulanmaz; neden söylenir.
    await ev("document.querySelector('#audioDetail [data-seg-filter=\"inaudible\"]').click()");
    await sleep(400);
    const zeroFilter = await ev(`(() => ({
      on: !!document.querySelector('#audioDetail [data-seg-filter="inaudible"].on'),
      toast: document.querySelector('#toast')?.textContent || ''
    }))()`);
    check('boş durum süzgeci uygulanmaz', !zeroFilter.on && /Anlaşılmadı/.test(zeroFilter.toast), JSON.stringify(zeroFilter));
    // Süzgeç kayıt değişince taşınmaz.
    await ev("document.querySelectorAll('#audioList .material-chip')[1]?.click()");
    await sleep(700);
    const carried = await ev("document.querySelector('#audioDetail .seg-filter-banner')?.hidden !== false");
    check('süzgeç kayıt değişince taşınmaz', carried === true);

    // ---- v2.936 — Tanımsız etiket “git” gerçek bölümü gösterir -------------
    await ev("document.querySelectorAll('#audioList .material-chip')[0]?.click()");
    await sleep(700);
    await ev("document.querySelector('#audioDetail .seg-item')?.click()");
    await sleep(300);
    await fill('#segmentPanelBody textarea[data-key="text"]', 'bir [bilinmeyen] söz');
    await sleep(500);
    await ev("document.querySelector('#sbNextWork')?.click()");
    await waitFor("!!document.querySelector('#nextWorkDialog[open]')", 6000, 'sıradaki iş diyalogu (tanımsız)');
    const hasUnknownGate = await ev(
      "!!document.querySelector('#sbFileGateWrap') && !document.querySelector('#sbFileGateWrap').hidden"
    );
    check('tanımsız etiket durum çubuğu dosya kontrolünde görünür', hasUnknownGate);
    await ev("document.querySelector('#closeNextWork')?.click()");
    await sleep(300);
    await ev("document.querySelector('#sbFileGate')?.click()");
    await waitFor(
      "document.body.dataset.view==='report' && document.querySelector('#reportSide')?.classList.contains('open')",
      8000,
      'dosya kontrolü paneli'
    );
    const unknownReadyRow = await ev("!!document.querySelector('#reportReadiness [data-ready-key=\"unknownTags\"]')");
    check('tanımsız etiket rapor kontrolünde görünür', unknownReadyRow);
    await ev("document.querySelector('#reportReadiness [data-ready-key=\"unknownTags\"]')?.click()");
    await waitFor(
      "document.body.dataset.view==='review' && !!document.querySelector('#audioDetail .seg-filter-banner') && !document.querySelector('#audioDetail .seg-filter-banner').hidden",
      8000,
      'tanımsız etiket süzgeci'
    );
    const unknownView = await ev(`(() => ({
      rows: document.querySelectorAll('#audioDetail .seg-item').length,
      chipOn: !!document.querySelector('#audioDetail [data-seg-filter="unknownTag"].on'),
      banner: document.querySelector('#audioDetail .seg-filter-banner')?.innerText.replace(/\s+/g, ' ').trim() || '',
      toast: document.querySelector('#toast')?.textContent || ''
    }))()`);
    check(
      'tanımsız etiket git bölümü gösterir',
      unknownView.rows >= 1 && unknownView.chipOn,
      JSON.stringify(unknownView)
    );

    // ---- v2.941 — Dosya sayfasındaki şablon düğmeleri ----------------------
    // Form #caseFormTemplate'ten SONRADAN klonlanır; doğrudan dinleyici ölü
    // kalıyordu. Ekip, süre hesabı ve arşiv delegasyonla çalışmalı.
    await click('[data-view="case"]');
    await waitFor("document.body.dataset.view==='case'", 6000, 'Dosya görünümü');
    await ev("document.querySelector('.case-section-btn[data-case-section=\"case-sec-5\"]')?.click()");
    await sleep(200);
    const teamBefore = await ev("document.querySelectorAll('#teamList .team-card').length");
    await click('#addTeamBtn');
    await sleep(300);
    const teamAfter = await ev("document.querySelectorAll('#teamList .team-card').length");
    check('şablon düğmesi: ekip üyesi eklenir', teamAfter === teamBefore + 1, `önce=${teamBefore} sonra=${teamAfter}`);

    await ev("document.querySelector('.case-section-btn[data-case-section=\"case-sec-2\"]')?.click()");
    await sleep(200);
    // Değerler DOĞRUDAN yazılır (input olayı yok): böylece son teslim yalnız
    // “Süreye göre hesapla” düğmesiyle hesaplanır; alan girişi testi kirletmez.
    await ev(
      "(()=>{const d=document.querySelector('#assignmentDate');if(d)d.value='2026-12-01';const n=document.querySelector('#assignmentDurationDays');if(n)n.value='30';return true})()"
    );
    await click('#dueDateAutoBtn');
    await sleep(300);
    const dueValue = await ev("document.querySelector('#dueDate')?.value || ''");
    check('şablon düğmesi: süreden son teslim hesaplanır', dueValue === '2026-12-31', `due=${dueValue}`);

    // ---- v2.965 — Denetim ve tanı raporu --------------------------------
    await click('[data-view="diagnostics"]');
    await waitFor("document.body.dataset.view==='diagnostics'", 6000, 'Denetim görünümü');
    check('denetim sayfası açılır', await ev("document.querySelector('#view-diagnostics')?.classList.contains('active')"));
    const diagText = await txt('#diagnosticsPageBody');
    check('denetim raporu üretilir', /Bulgular/.test(diagText) && /Rapor yapısı/.test(diagText));
    check('denetim eylemleri var', await ev("!!document.querySelector('[data-diag-copy]') && !!document.querySelector('[data-diag-md]') && !!document.querySelector('[data-diag-json]')"));
    check('denetim git düğmesi var', await ev("!!document.querySelector('[data-diag-goto]')"));
    check('denetim kişisel veri uyarısı', /kişisel veri/i.test(await txt('#view-diagnostics')));
    check(
      'denetim mahkeme/dosya no sızdırmaz',
      !diagText.includes('Antalya') && !diagText.includes('2026/123')
    );
    check('denetim deşifre metni sızdırmaz', !diagText.includes('Merhaba dünya nasılsın'));
    await click('[data-diag-refresh]');
    await sleep(150);
    check('denetim yenilenir', /Bulgular/.test(await txt('#diagnosticsPageBody')));
    await shot('denetim');
    await click('[data-view="case"]');
    await waitFor("document.body.dataset.view==='case'", 6000, 'Dosya görünümüne dönüş');

    await ev("document.querySelector('.case-section-btn[data-case-section=\"case-sec-9\"]')?.click()");
    await sleep(200);
    const beforeArchive = await ev("document.querySelector('#archiveBtn')?.textContent || ''");
    await click('#archiveCaseBtn');
    if (await ev("!!document.querySelector('#confirmDialog')?.open")) {
      await ev("document.querySelector('#confirmOk')?.click()");
    }
    await sleep(900);
    const archiveToast = await ev("document.querySelector('#toast')?.textContent || ''");
    const afterArchive = await ev("document.querySelector('#archiveBtn')?.textContent || ''");
    check(
      'şablon düğmesi: dosya arşivlenir',
      /arşivlendi/.test(archiveToast) && /Arşiv \(1\)/.test(afterArchive),
      `önce=${beforeArchive} sonra=${afterArchive} toast=${archiveToast}`
    );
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