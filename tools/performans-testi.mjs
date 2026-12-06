/**
 * Performans ölçümü: büyük dosyada gerçek Chromium.
 *
 * NEDEN: "UI hızlandı" iddiası ölçülmeden yazılamaz. Bu araç, 500+ bölümlü
 * bir dosyayı uygulama açılmadan IndexedDB'ye tohumlar ve kullanıcının
 * gerçekten hissettiği işleri ölçer:
 *
 *   - İnceleme listesinin açılışı (500 bölüm)
 *   - Deşifre alanında tuş başına eşzamanlı iş
 *   - Dosya formunda tuş başına eşzamanlı iş + özetin tazelenme gecikmesi
 *   - Bölüm listesinde kaydırma olayı başına iş
 *   - Rapor görünümünün çizimi (ilk ve ikinci)
 *
 * Kullanım:
 *   node tools/performans-testi.mjs
 *   node tools/performans-testi.mjs --json .agent_tmp/perf.json
 *   node tools/performans-testi.mjs --karsilastir .agent_tmp/perf-once.json
 *   node tools/performans-testi.mjs --bolum 1000
 *
 * Çıkış kodu 0 = ölçüm tamam; 1 = Chromium/ölçüm hatası.
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const args = process.argv.slice(2);
if (args.includes('--yardim') || args.includes('-h')) {
  console.log(`Kullanım: node tools/performans-testi.mjs [seçenekler]

  --json DOSYA        Ölçümü JSON olarak yaz
  --karsilastir DOSYA Önceki ölçümle karşılaştır
  --bolum N           Bölüm sayısı (varsayılan 500)
  --profil            Rapor çiziminin CPU profilini yaz (ilk 30 fonksiyon)
  --yardim            Bu metin

Ortam: CHROMIUM_PATH ile tarayıcı yolu verilebilir.`);
  process.exit(0);
}
const jsonArg = args.indexOf('--json');
const jsonOut = jsonArg >= 0 ? args[jsonArg + 1] : '';
const cmpArg = args.indexOf('--karsilastir');
const cmpFile = cmpArg >= 0 ? args[cmpArg + 1] : '';
const bolumArg = args.indexOf('--bolum');
const SEGMENTS = Math.max(50, Number(bolumArg >= 0 ? args[bolumArg + 1] : 500) || 500);
const PROFIL = args.includes('--profil');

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
      try {
        ws.close();
      } catch {}
    }
  };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- Büyük dosya üretimi -------------------------------------------------
function tc(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = Math.floor(s % 60);
  const ms = Math.round((s - Math.floor(s)) * 1000);
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${p(h)}:${p(m)}:${p(ss)}.${p(ms, 3)}`;
}

function largeCase() {
  const base = JSON.parse(read('sample_data/denetim/2026-214/case.json'));
  const c = structuredClone(base);
  c.id = 'perf-buyuk';
  c.name = 'Başarım Ölçüm Dosyası';
  c.court = 'Ölçüm Mahkemesi';
  c.fileNo = '2026/999 E.';
  c.subject = 'Büyük liste başarım ölçümü';
  c.expertName = 'Ölçüm Bilirkişisi';
  c.assignmentScope = 'Büyük listelerde arayüzün akıcılığını ölçmek için kurgusal kapsam.';
  c.updatedAt = new Date().toISOString();

  const proto = (c.materials && c.materials[0]) || {};
  const spk = (proto.speakers && proto.speakers[0]) || { id: 'perf-sp1', name: 'Konuşmacı 1', code: 'S1' };
  const obs = {
    noise: false, overlap: false, inaudible: false, music: false, phone: false, phoneRing: false,
    noSpeech: false, echo: false, dropout: false, notAudible: false, distance: false,
    distortion: false, foreignLanguage: false
  };
  const sentence = 'Kurgusal ölçüm metni; arayüzün uzun deşifre listesinde akıcı kalıp kalmadığını ölçmek için yazılmıştır. ';
  const mkSeg = (mi, i) => ({
    id: `perf-m${mi}-s${i + 1}`,
    start: tc(i * 6),
    end: tc((i + 1) * 6),
    speakerId: spk.id,
    speaker: spk.name,
    speakerAuto: false,
    text: (sentence.repeat(2) + `Bölüm ${i + 1}.`).slice(0, 180),
    asrText: '',
    asrModel: '',
    asrAt: '',
    textRev: 0,
    proposal: null,
    lastEditBy: '',
    reviewedBy: i % 3 === 0 ? 'tm1' : '',
    reviewedAt: i % 3 === 0 ? '2026-11-20T10:00:00.000Z' : '',
    review: i % 3 === 0 ? 'approved' : 'pending',
    obs: { ...obs },
    history: [],
    silence: null,
    words: []
  });
  const mkMat = (mi, n) => {
    const m = structuredClone(proto);
    m.id = `perf-m${mi + 1}`;
    m.name = mi === 0 ? 'buyuk_kayit.wav' : `kayit_${String(mi + 1).padStart(2, '0')}.wav`;
    m.duration = n * 6;
    m.size = n * 1024;
    m.speakers = [{ ...spk, id: `perf-m${mi + 1}-sp1` }];
    m.segments = Array.from({ length: n }, (_, i) => {
      const s = mkSeg(mi, i);
      s.speakerId = `perf-m${mi + 1}-sp1`;
      return s;
    });
    return m;
  };
  c.materials = [mkMat(0, SEGMENTS), ...Array.from({ length: 9 }, (_, k) => mkMat(k + 1, 20))];
  c.activeSeg = 0;
  c.questions = Array.from({ length: 6 }, (_, i) => ({
    id: `perf-q${i + 1}`,
    question: `Ölçüm sorusu ${i + 1}: kayıtta ne duyuldu?`,
    answer: '',
    evidence: []
  }));
  return c;
}

async function run() {
  const chromium = findChromium();
  if (!chromium) throw new Error('Chromium bulunamadı; CHROMIUM_PATH ayarlayın.');
  const server = await serve();
  const port = server.address().port;
  const dbg = await freePort();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'akis-perf-'));
  const chrome = spawn(
    chromium,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--mute-audio',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      `--remote-debugging-port=${dbg}`,
      `--user-data-dir=${profile}`,
      'about:blank'
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  );
  let chromeErr = '';
  chrome.stderr.on('data', (d) => {
    chromeErr += String(d);
  });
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
    const evaluate = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + (r.exceptionDetails.exception?.description || ''));
      return r.result.value;
    };
    const goto = async (url, requireApp = true) => {
      await send('Page.navigate', { url });
      for (let i = 0; i < 150; i++) {
        const ready = await evaluate(
          `document.readyState === 'complete' && ${requireApp ? "!!document.querySelector('#railNav .nav-item')" : 'true'}`
        );
        if (ready) return;
        await sleep(100);
      }
      throw new Error('Sayfa yüklenmedi: ' + url);
    };
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    const big = largeCase();
    await goto(`http://127.0.0.1:${port}/version.json`, false);
    await evaluate(`(async () => {
      const value = { cases: [${JSON.stringify(big)}], activeCaseId: ${JSON.stringify(big.id)} };
      return await new Promise((resolve, reject) => {
        const req = indexedDB.open('mihenk-pro-assets', 2);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('audio')) db.createObjectStore('audio', { keyPath: 'key' });
          if (!db.objectStoreNames.contains('state')) db.createObjectStore('state', { keyPath: 'key' });
        };
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const db = req.result;
          const tx = db.transaction('state', 'readwrite');
          tx.objectStore('state').put({ key: 'mihenk.pro.cases.v1', value });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => reject(tx.error);
        };
      });
    })()`);
    await goto(`http://127.0.0.1:${port}/index.html`);
    await sleep(1500);

    if (PROFIL) {
      await send('Profiler.enable');
      await send('Profiler.setSamplingInterval', { interval: 100 });
      await send('Profiler.start');
      await evaluate(`document.querySelector('[data-view="report"]').click()`);
      const { profile } = await send('Profiler.stop');
      const nodes = new Map((profile.nodes || []).map((n) => [n.id, n]));
      const self = new Map();
      const samples = profile.samples || [];
      const deltas = profile.timeDeltas || [];
      for (let i = 0; i < samples.length; i++) self.set(samples[i], (self.get(samples[i]) || 0) + (deltas[i] || 0));
      const rows = [...self.entries()]
        .map(([id, us]) => {
          const n = nodes.get(id) || {};
          const cf = n.callFrame || {};
          return {
            fn: cf.functionName || '(anonim)',
            yer: (cf.url || '').split('/').pop() + ':' + ((cf.lineNumber || 0) + 1),
            ms: +(us / 1000).toFixed(1)
          };
        })
        .sort((a, b) => b.ms - a.ms)
        .slice(0, 30);
      return { profil: rows };
    }

    const result = await evaluate(`(async () => {
      const N = ${SEGMENTS};
      const now = () => performance.now();
      const raf = () => new Promise((r) => requestAnimationFrame(() => r(now())));
      const waitFor = async (fn, timeout = 10000) => {
        const t0 = now();
        while (now() - t0 < timeout) {
          if (fn()) return +(now() - t0).toFixed(2);
          await raf();
        }
        return -1;
      };
      const stat = (arr) => {
        const s = [...arr].sort((a, b) => a - b);
        const q = (p) => s[Math.min(s.length - 1, Math.floor(p * s.length))];
        return {
          n: s.length,
          median: +q(0.5).toFixed(2),
          p95: +q(0.95).toFixed(2),
          max: +s[s.length - 1].toFixed(2),
          total: +s.reduce((a, b) => a + b, 0).toFixed(2)
        };
      };
      const out = { segments: N, viewport: window.innerWidth + 'x' + window.innerHeight };

      // 1) İnceleme: kayıt listesi + bölüm listesi.
      let t0 = now();
      document.querySelector('[data-view="review"]').click();
      const waited = await waitFor(() => document.querySelectorAll('#view-audio .seg-item').length >= N);
      await raf(); await raf();
      out.list = {
        ms: +(now() - t0).toFixed(2),
        waited,
        items: document.querySelectorAll('#view-audio .seg-item').length
      };

      // 2) Deşifre alanı: tuş başına eşzamanlı iş.
      const ta = document.querySelector('#view-audio textarea[data-key="text"]');
      if (ta) {
        ta.focus();
        const times = [];
        for (let i = 0; i < 25; i++) {
          ta.value = 'ölçüm ' + i + ' ' + ta.value.slice(0, 120);
          const a = now();
          ta.dispatchEvent(new Event('input', { bubbles: true }));
          times.push(now() - a);
        }
        out.transcript = stat(times);
        await new Promise((r) => setTimeout(r, 400));
        const row = document.querySelector('#view-audio .seg-item.is-active');
        out.transcriptUpdated = {
          preview: ((row && row.querySelector('.seg-text-preview')) || {}).textContent || '',
          badges: row ? [...row.querySelectorAll('.badge')].map((b) => b.textContent.trim()).join(' | ') : ''
        };
      }

      // 3) Dosya formu: tuş başına iş + özetin tazelenme gecikmesi.
      document.querySelector('[data-view="case"]').click();
      await raf();
      const court = document.querySelector('#court');
      if (court) {
        court.focus();
        let overviewMs = -1;
        let tStart = 0;
        const obs = new MutationObserver(() => {
          if (overviewMs < 0) overviewMs = now() - tStart;
        });
        const ov = document.querySelector('#overviewCase');
        if (ov) obs.observe(ov, { childList: true, subtree: true });
        const times = [];
        tStart = now();
        for (let i = 0; i < 25; i++) {
          court.value = 'Ölçüm Mahkemesi ' + i;
          const a = now();
          court.dispatchEvent(new Event('input', { bubbles: true }));
          times.push(now() - a);
        }
        await new Promise((r) => setTimeout(r, 700));
        if (obs) obs.disconnect();
        out.caseForm = stat(times);
        out.overviewUpdateMs = +overviewMs.toFixed(2);
        out.caseFormUpdated = ((document.querySelector('#overviewCase') || {}).textContent || '').includes('Ölçüm Mahkemesi 24');
      }

      // 4) Bölüm listesinde kaydırma: olay başına iş.
      document.querySelector('[data-view="review"]').click();
      await waitFor(() => document.querySelectorAll('#view-audio .seg-item').length >= N);
      await raf();
      const list = document.querySelector('#view-audio .seg-list');
      if (list) {
        const ev = new Event('scroll');
        const times = [];
        const tAll = now();
        for (let i = 0; i < 200; i++) {
          const a = now();
          list.dispatchEvent(ev);
          times.push(now() - a);
        }
        await raf();
        out.scroll = { ...stat(times), totalWithFrame: +(now() - tAll).toFixed(2) };
      }

      // 5) Rapor: ilk ve ikinci çizim.
      document.querySelector('[data-view="overview"]').click();
      await raf();
      const a1 = now();
      document.querySelector('[data-view="report"]').click();
      const b1 = now();
      await raf(); await raf();
      out.reportFirstMs = +(b1 - a1).toFixed(2);
      document.querySelector('[data-view="overview"]').click();
      await raf();
      const a2 = now();
      document.querySelector('[data-view="report"]').click();
      const b2 = now();
      await raf(); await raf();
      out.reportSecondMs = +(b2 - a2).toFixed(2);

      out.domNodes = document.querySelectorAll('*').length;
      return JSON.stringify(out);
    })()`);

    return JSON.parse(result);
  } finally {
    cleanup();
  }
}

function fmt(v) {
  return typeof v === 'number' ? (Math.abs(v) >= 100 ? v.toFixed(0) : v.toFixed(2)) : String(v);
}

function print(m, before) {
  console.log(`\n== Performans ölçümü (${m.segments} bölüm, ${m.viewport}) ==`);
  const rows = [
    ['İnceleme listesi açılışı (ms)', m.list?.ms],
    ['  listeye eklenen bölüm', m.list?.items],
    ['Deşifre tuş başına medyan (ms)', m.transcript?.median],
    ['Deşifre tuş başına p95 (ms)', m.transcript?.p95],
    ['Dosya formu tuş başına medyan (ms)', m.caseForm?.median],
    ['Dosya formu tuş başına p95 (ms)', m.caseForm?.p95],
    ['Özet tazelenme gecikmesi (ms)', m.overviewUpdateMs],
    ['Kaydırma olayı medyan (ms)', m.scroll?.median],
    ['Kaydırma 200 olay toplam (ms)', m.scroll?.total],
    ['Kaydırma toplam + kare (ms)', m.scroll?.totalWithFrame],
    ['Rapor ilk çizim (ms)', m.reportFirstMs],
    ['Rapor ikinci çizim (ms)', m.reportSecondMs],
    ['DOM düğümü', m.domNodes],
    ['Deşifre satırı tazelendi mi', m.transcriptUpdated ? (m.transcriptUpdated.preview.includes('ölçüm 24') ? 'evet' : 'HAYIR') : '-'],
    ['Dosya özeti tazelendi mi', m.caseFormUpdated === undefined ? '-' : m.caseFormUpdated ? 'evet' : 'HAYIR']
  ];
  const get = (obj, pathStr) => pathStr.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
  for (const [label, value] of rows) {
    let line = `${label.padEnd(38)} ${String(fmt(value)).padStart(10)}`;
    if (before) {
      const keyMap = {
        'İnceleme listesi açılışı (ms)': 'list.ms',
        '  listeye eklenen bölüm': 'list.items',
        'Deşifre tuş başına medyan (ms)': 'transcript.median',
        'Deşifre tuş başına p95 (ms)': 'transcript.p95',
        'Dosya formu tuş başına medyan (ms)': 'caseForm.median',
        'Dosya formu tuş başına p95 (ms)': 'caseForm.p95',
        'Özet tazelenme gecikmesi (ms)': 'overviewUpdateMs',
        'Kaydırma olayı medyan (ms)': 'scroll.median',
        'Kaydırma 200 olay toplam (ms)': 'scroll.total',
        'Kaydırma toplam + kare (ms)': 'scroll.totalWithFrame',
        'Rapor ilk çizim (ms)': 'reportFirstMs',
        'Rapor ikinci çizim (ms)': 'reportSecondMs',
        'DOM düğümü': 'domNodes'
      };
      const key = keyMap[label];
      const b = key ? get(before, key) : undefined;
      if (typeof b === 'number' && typeof value === 'number' && b !== 0) {
        const d = ((value - b) / b) * 100;
        line += `   önce ${fmt(b)} · ${d >= 0 ? '+' : ''}${d.toFixed(0)}%`;
      }
    }
    console.log(line);
  }
}

try {
  const m = await run();
  if (m.profil) {
    console.log('\n== Rapor çizimi CPU profili (kendine ait süre) ==');
    for (const r of m.profil) console.log(`${String(r.ms).padStart(9)} ms  ${r.fn}  ${r.yer}`);
  } else {
    print(m, cmpFile ? JSON.parse(read(cmpFile)) : null);
  }
  if (jsonOut) {
    const out = path.resolve(ROOT, jsonOut);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify(m, null, 2));
    console.log(`\nJSON yazıldı: ${jsonOut}`);
  }
} catch (e) {
  console.error('Ölçüm başarısız:', e.message);
  process.exitCode = 1;
}
