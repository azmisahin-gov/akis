/**
 * UI denetim aracı (v2.507).
 *
 * NEDEN: Web arayüzünün düzeni bugüne kadar tek tek gözle denetlendi. Ölçüm
 * tekrarlanabilir değildi; "kırpma yok" iddiası ekran görüntüsüne bakmaya
 * bağlıydı. Bu araç iki katmanı birlikte ölçer:
 *
 *   1. STATİK  — index.html / app.js / CSS üzerinde erişilebilirlik ve
 *                düzen kuralları (yinelenen id, etiketsiz alan, çift komut,
 *                kırpma üreten `overflow:hidden`, `scrollIntoView`, bütçeler).
 *   2. TARAYICI — gerçek Chromium'da 1440/1024/720/414/390/360 genişliklerinde her
 *                görünüm: yatay taşma, sessiz kırpma, ekran dışına taşan
 *                düğme, küçük dokunma hedefi; klavye sırası ve odak; diyalog
 *                odak tuzağı; erişilebilir adlar.
 *
 * Çalıştırma:
 *   node tools/ui-denetim.mjs                 # statik + tarayıcı, özet
 *   node tools/ui-denetim.mjs --statik        # yalnız statik (tarayıcı yok)
 *   node tools/ui-denetim.mjs --json rapor.json
 *   node tools/ui-denetim.mjs --ekran         # ekran görüntüleri (.agent_tmp)
 *   node tools/ui-denetim.mjs --kati          # tabandaki bilinen bulgular dışında
 *                                             # yeni bulgu varsa çıkış kodu 1
 *
 * Çıkış kodu: araç çalıştıysa 0 (bulgu sayısından bağımsız); `--kati` ile yeni
 * bulgu varsa 1. Tarayıcı bulunamazsa statik denetim yine çalışır.
 *
 * Ölçüm, statik aracın yerine geçmez; ikisi birbirini tamamlar.
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const WIDTHS = [
  { w: 1440, h: 900 },
  { w: 1024, h: 768 },
  { w: 720, h: 900 },
  { w: 414, h: 896 },
  { w: 390, h: 844 },
  { w: 360, h: 800 }
];
const SEVERITY = { E: 'Engelleyen', U: 'Uzman', İ: 'İyileştirme' };
const SEVERITY_ORDER = ['E', 'U', 'İ'];

const args = process.argv.slice(2);
if (args.includes('--yardim') || args.includes('-h')) {
  console.log(`Kullanım: node tools/ui-denetim.mjs [seçenekler]

  (seçenek yok)   Statik denetim + gerçek Chromium ölçümü
  --statik        Yalnız statik denetim (tarayıcı açılmaz)
  --ekran         Her görünüm/genişlik için ekran görüntüsü (.agent_tmp/ui-denetim)
  --json DOSYA    Ölçüm raporunu JSON olarak yaz
  --kati          tools/ui-denetim-taban.json dışında yeni bulgu varsa çıkış 1
  --yardim        Bu metin

Genişlikler: 1440x900, 1024x768, 720x900, 414x896, 390x844, 360x800.
Ortam: CHROMIUM_PATH ile tarayıcı yolu verilebilir.`);
  process.exit(0);
}
const onlyStatic = args.includes('--statik');
const withShots = args.includes('--ekran');
const strict = args.includes('--kati');
const jsonArg = args.indexOf('--json');
const jsonOut = jsonArg >= 0 ? args[jsonArg + 1] : '';

const findings = [];
function add(id, sev, area, title, evidence = '', topic = '') {
  findings.push({ id, sev, area, title, evidence, topic: topic || title });
}
function has(id) {
  return findings.some((f) => f.id === id);
}

// ---------------------------------------------------------------------------
// 1. STATİK DENETİM
// ---------------------------------------------------------------------------
const html = read('index.html');
const app = read('assets/app.js');
const cssFiles = ['assets/tokens.css', 'assets/app.css', 'assets/shell.css', 'assets/reading-layer.css'];
const css = Object.fromEntries(cssFiles.map((f) => [f, read(f)]));

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr', 'path', 'circle', 'rect', 'line', 'polygon', 'polyline', 'stop', 'use']);
function parseAttrs(src) {
  const attrs = {};
  for (const m of String(src).matchAll(/([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return attrs;
}
// Küçük ve hoşgörülü HTML ayrıştırıcı: düğme metni, <label> kapsamı ve başlık
// gibi "öğenin tamamı" gerektiren denetimler için. DOM yok; yalnız bu dosya.
function parseHtml(src) {
  const root = { tag: '#root', attrs: {}, children: [], text: '', parent: null };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
  let last = 0;
  let m;
  while ((m = re.exec(src))) {
    const text = src.slice(last, m.index);
    if (text) stack[stack.length - 1].text += text;
    last = re.lastIndex;
    if (m[0].startsWith('<!--') || m[0].startsWith('<!')) continue;
    if (m[1]) {
      const tag = m[1].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) {
          stack.length = i;
          break;
        }
      }
      continue;
    }
    const el = { tag: m[2].toLowerCase(), attrs: parseAttrs(m[3] || ''), children: [], text: '', parent: stack[stack.length - 1] };
    stack[stack.length - 1].children.push(el);
    if (!m[4] && !VOID.has(el.tag)) stack.push(el);
  }
  return root;
}
function textOf(el) {
  let out = el.text || '';
  for (const c of el.children) out += ' ' + textOf(c);
  return out;
}
function* walk(el) {
  yield el;
  for (const c of el.children) yield* walk(c);
}
const dom = parseHtml(html);
const elements = [...walk(dom)].filter((e) => e !== dom);
const byTag = (tag) => elements.filter((e) => e.tag === tag);
const idCount = new Map();
for (const el of elements) {
  if (!el.attrs.id) continue;
  idCount.set(el.attrs.id, (idCount.get(el.attrs.id) || 0) + 1);
}
for (const [id, n] of idCount) {
  if (n > 1) add(`statik:yinelenen-id:${id}`, 'E', 'Kabuk', 'HTML içinde yinelenen id', `#${id} ${n} kez`);
}
const insideHidden = (el) => {
  for (let p = el; p; p = p.parent) if ('hidden' in p.attrs) return true;
  return false;
};
const labelFor = new Set(byTag('label').map((l) => l.attrs.for).filter(Boolean));
const ariaRefText = (el) => {
  const ref = el.attrs['aria-labelledby'];
  if (!ref) return '';
  return ref
    .split(/\s+/)
    .map((id) => {
      const target = elements.find((e) => e.attrs.id === id);
      return target ? textOf(target).replace(/\s+/g, ' ').trim() : '';
    })
    .join(' ')
    .trim();
};
const labelAncestor = (el) => {
  for (let p = el.parent; p; p = p.parent) if (p.tag === 'label') return textOf(p).replace(/\s+/g, ' ').trim();
  return '';
};

// Düğme: metin veya erişilebilir ad yoksa. Aynı kusur onlarca düğmede
// tekrarlandığı için TEK bulgu + sayı + örnek yazılır (tablo okunur kalsın).
const btnNoType = [];
const btnNoName = [];
byTag('button').forEach((el, i) => {
  const a = el.attrs;
  if (insideHidden(el)) return;
  if (!('type' in a)) btnNoType.push(a.id || `dugme-${i}`);
  const text = textOf(el).replace(/\s+/g, ' ').trim();
  const name = a['aria-label'] || ariaRefText(el) || text;
  if (!name && !a.title) btnNoName.push(a.id || `dugme-${i}`);
});
if (btnNoType.length) add('statik:button-type', 'İ', 'Formlar', '`<button>` öğesinde `type` yok', `${btnNoType.length} düğme: ${btnNoType.slice(0, 6).join(', ')}`);
if (btnNoName.length) add('statik:ikon-dugme', 'U', 'Erişilebilirlik', 'Yalnız ikon içeren düğmede erişilebilir ad yok', `${btnNoName.length} düğme: ${btnNoName.slice(0, 6).join(', ')}`);

// Form alanı: görünür etiket, aria etiketi veya yalnız `title`.
const fieldNoName = [];
const fieldTitleOnly = [];
for (const el of elements.filter((e) => ['input', 'select', 'textarea'].includes(e.tag))) {
  const a = el.attrs;
  if (a.type === 'hidden' || a.type === 'file' || insideHidden(el)) continue;
  const named = a['aria-label'] || ariaRefText(el) || (a.id && labelFor.has(a.id)) || labelAncestor(el);
  if (named) continue;
  const key = a.id || a.name || el.tag + '-' + elements.indexOf(el);
  (a.title ? fieldTitleOnly : fieldNoName).push(key);
}
if (fieldNoName.length) add('statik:etiketsiz-alan', 'U', 'Erişilebilirlik', 'Form alanının görünür etiketi veya aria etiketi yok', `${fieldNoName.length} alan: ${fieldNoName.slice(0, 8).join(', ')}`);
if (fieldTitleOnly.length) add('statik:alan-yalniz-title', 'İ', 'Erişilebilirlik', 'Alanın görünür etiketi yok; yalnız `title` var', `${fieldTitleOnly.length} alan: ${fieldTitleOnly.slice(0, 8).join(', ')}`);

// Diyalog: ad (aria-label / aria-labelledby / başlık). Boş gövde JS ile
// dolduruluyorsa çalışma zamanı denetimine bırakılır.
for (const el of byTag('dialog')) {
  const a = el.attrs;
  const heading = el.children.find((c) => /^h[1-6]$/.test(c.tag) && textOf(c).trim()) || [...walk(el)].find((c) => /^h[1-6]$/.test(c.tag) && textOf(c).trim());
  const name = a['aria-label'] || ariaRefText(el) || (heading ? textOf(heading).trim() : '');
  const bodyText = textOf(el).replace(/\s+/g, ' ').trim();
  if (!name && bodyText) add(`statik:dialog-adsiz:${a.id || 'adsiz'}`, 'U', 'Katmanlar', 'Diyaloğun erişilebilir adı yok', `#${a.id || '?'}`);
}

// Tablo başlığı: <th> scope taşımalı.
const ths = byTag('th').filter((t) => !('scope' in t.attrs));
if (ths.length) add('statik:th-scope', 'İ', 'Tablolar', '`<th>` öğesinde `scope` yok', `${ths.length} başlık`);

// Pozitif tabindex (DOM sırasını bozar).
const positiveTab = elements.filter((el) => Number(el.attrs.tabindex) > 0);
if (positiveTab.length) add('statik:tabindex-pozitif', 'U', 'Klavye', 'Pozitif tabindex DOM odak sırasını bozar', `${positiveTab.length} öğe`);

// Aynı komut iki yerde: aynı eylemin iki kapısı (v2.508 hedefi).
const cmdCount = new Map();
for (const el of elements) {
  const cmd = el.attrs['data-command'];
  if (cmd) cmdCount.set(cmd, (cmdCount.get(cmd) || 0) + 1);
}
for (const [cmd, n] of cmdCount) {
  if (n > 1) add(`statik:cift-komut:${cmd}`, 'U', 'Kabuk', 'Aynı komut birden çok düğmeye bağlı', `${cmd} ${n} kez`);
}

// aria referansları var olan kimliğe gitmeli.
const brokenAria = [];
for (const el of elements) {
  for (const key of ['aria-labelledby', 'aria-controls', 'aria-describedby', 'aria-owns']) {
    for (const ref of String(el.attrs[key] || '').split(/\s+/).filter(Boolean)) {
      if (!idCount.has(ref)) brokenAria.push(`${key}="#${ref}"`);
    }
  }
}
if (brokenAria.length) add('statik:aria-kirik', 'U', 'Erişilebilirlik', 'aria referansı olmayan kimliğe gidiyor', `${brokenAria.length} referans: ${brokenAria.slice(0, 5).join(', ')}`);

// Görsel: alt metni olmayan <img>.
for (const el of byTag('img')) {
  if (!('alt' in el.attrs)) add('statik:img-alt', 'U', 'Erişilebilirlik', '`<img>` öğesinde `alt` yok', el.attrs.src || '');
}

// scrollIntoView: yalnız iki bilinçli istisna türü (AGENTS.md).
const scrollCalls = [...app.matchAll(/\.scrollIntoView\(\s*(\{[^}]*\})?/g)];
const allowedScroll = (call) => /block:\s*'nearest'/.test(call[1] || '') || /revealSegDetail/.test(app.slice(Math.max(0, call.index - 600), call.index));
const badScroll = scrollCalls.filter((c) => !allowedScroll(c));
if (badScroll.length) add('statik:scrollintoview', 'U', 'Kaydırma', '`scrollIntoView` bilinçli istisna dışında kullanılıyor', `${badScroll.length} kullanım`);

// CSS bütçeleri (bilgi): kırpma üreten gizleme, sabit yükseklik, !important.
const metrics = {
  overflowHidden: cssFiles.reduce((n, f) => n + (css[f].match(/overflow(?:-[xy])?\s*:\s*(?:hidden|clip)/g) || []).length, 0),
  fixedHeights: cssFiles.reduce((n, f) => n + (css[f].match(/(?<!max-|min-)height\s*:\s*\d+(?:\.\d+)?px/g) || []).length, 0),
  important: cssFiles.reduce((n, f) => n + (css[f].match(/!important/g) || []).length, 0),
  dialogs: byTag('dialog').length,
  buttons: byTag('button').length,
  controls: elements.filter((e) => ['input', 'select', 'textarea'].includes(e.tag)).length,
  cssRules: cssFiles.reduce((n, f) => n + (css[f].match(/\{/g) || []).length, 0)
};

// ---------------------------------------------------------------------------
// 2. TARAYICI ÖLÇÜMÜ
// ---------------------------------------------------------------------------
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

// ZIP okuyucu: demo paketindeki `case.json` için (bağımlılık yok).
function readZipEntry(buf, name) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65558); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('ZIP son kaydı bulunamadı');
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  for (let i = 0; i < count; i++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) throw new Error('ZIP merkez dizini bozuk');
    const method = buf.readUInt16LE(off + 10);
    const compSize = buf.readUInt32LE(off + 20);
    const nameLen = buf.readUInt16LE(off + 28);
    const extraLen = buf.readUInt16LE(off + 30);
    const commentLen = buf.readUInt16LE(off + 32);
    const localOff = buf.readUInt32LE(off + 42);
    const fname = buf.toString('utf8', off + 46, off + 46 + nameLen);
    if (fname === name) {
      const lnameLen = buf.readUInt16LE(localOff + 26);
      const lextraLen = buf.readUInt16LE(localOff + 28);
      const start = localOff + 30 + lnameLen + lextraLen;
      const data = buf.subarray(start, start + compSize);
      return method === 0 ? data : zlib.inflateRawSync(data);
    }
    off += 46 + nameLen + extraLen + commentLen;
  }
  throw new Error(`ZIP kaydı yok: ${name}`);
}

function loadDemoCase() {
  try {
    const buf = fs.readFileSync(path.join(ROOT, 'sample_data/demo/AKIS_Demo_Kurgusal.akis'));
    const json = JSON.parse(readZipEntry(buf, 'case.json').toString('utf8'));
    return json.case || null;
  } catch (e) {
    console.warn('Demo dosyası okunamadı:', e.message);
    return null;
  }
}

async function freePort() {
  const s = http.createServer();
  await new Promise((r) => s.listen(0, '127.0.0.1', r));
  const p = s.address().port;
  await new Promise((r) => s.close(r));
  return p;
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

// Sayfa içinde çalışan ölçüm betiği. Tek yerde tutulur ki görünüm/ölçüt
// değişince rapor aynı yerden güncellensin.
const MEASURE_JS = `(() => {
  const vw = window.innerWidth, vh = window.innerHeight;
  const pathOf = (el) => {
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && parts.length < 5; n = n.parentElement) {
      let s = n.tagName.toLowerCase();
      if (n.id) { parts.unshift(s + '#' + n.id); break; }
      const cls = typeof n.className === 'string' ? n.className.trim().split(/\\s+/).slice(0, 2).join('.') : '';
      if (cls) s += '.' + cls;
      parts.unshift(s);
    }
    return parts.join('>');
  };
  const visible = (el) => {
    for (let p = el; p && p.nodeType === 1; p = p.parentElement) {
      if (p.getAttribute('aria-hidden') === 'true') return false;
      if (p.tagName === 'DIALOG' && !p.hasAttribute('open')) return false;
      if (p.tagName === 'DETAILS' && !p.hasAttribute('open') && !el.matches('summary')) return false;
      if (p.hasAttribute('hidden')) return false;
    }
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const active = document.querySelector('.view.active');
  // Ölçüm TÜM görünür sayfayı kapsar: yalnız aktif görünüm değil, kabuk
  // (üst şerit, ray, durum çubuğu) de kırpma/taşma açısından denetlenir.
  const scope = document.body;
  const out = {
    view: active ? active.id : null,
    vw, vh,
    docOverflowX: Math.max(0, document.documentElement.scrollWidth - vw),
    bodyOverflowX: Math.max(0, document.body.scrollWidth - vw),
    clipped: [], truncated: [], offscreen: [], smallTargets: [], narrowText: [],
    innerOffscreen: [], smallTouch44: [], smallFonts: [], navBlank: [],
    tinyText: 0, controls: 0, thNoScope: 0, compactTargets: 0,
    viewScroll: active ? { sh: active.scrollHeight, ch: active.clientHeight, oy: getComputedStyle(active).overflowY } : null,
    mainScroll: (() => { const ma = document.querySelector('.main-area'); return ma ? { sh: ma.scrollHeight, ch: ma.clientHeight, oy: getComputedStyle(ma).overflowY } : null; })(),
    shell: (() => {
      const box = (e) => e ? { h: Math.round(e.getBoundingClientRect().height), w: Math.round(e.getBoundingClientRect().width), sh: e.scrollWidth, ch: e.clientWidth } : null;
      return { top: box(document.querySelector('.topbar')), status: box(document.querySelector('.statusbar')) };
    })()
  };
  const seen = new Set();
  for (const el of [scope, ...scope.querySelectorAll('*')]) {
    if (!visible(el)) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    let inScroller = false;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      if (/(auto|scroll)/.test(getComputedStyle(p).overflowX)) { inScroller = true; break; }
    }
    // İç yatay kaydırıcı: dış taşma görünmese de içerik kesik olabilir.
    // Yalnız tasarlanmış şeritler (Dosya sekmeleri, dar ekran rayı) muaftır.
    let scrollAncestor = null;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      if (/(auto|scroll)/.test(getComputedStyle(p).overflowX)) { scrollAncestor = p; break; }
    }
    const skip = ['SELECT', 'INPUT', 'TEXTAREA', 'OPTION'].includes(el.tagName);
    // Kabuk kaplari (.main-area > .view) kendi icinde kaydirilan bir alt kap
    // tasir; bu, kirpma degil yerlesim duzenidir. Alt kaydirici kabin alanini
    // kapliyorsa kabi kirpilmis sayma.
    let hasScroller = false;
    for (const d of el.querySelectorAll('*')) {
      const dcs = getComputedStyle(d);
      if (!/(auto|scroll)/.test(dcs.overflowY) && !/(auto|scroll)/.test(dcs.overflowX)) continue;
      const dr = d.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      if (dr.height >= er.height * 0.8 && dr.width >= er.width * 0.8) { hasScroller = true; break; }
    }
    const clipX = !skip && !hasScroller && /(hidden|clip)/.test(cs.overflowX) && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2;
    // Dikeyde 8px'e kadar fark kabuk dolgusu/kenarlığıdır; sessiz içerik
    // kaybı sayılmaz. Yatayda tolerans yok: her piksel kırpılan içeriktir.
    const clipY = !skip && !hasScroller && /(hidden|clip)/.test(cs.overflowY) && el.clientHeight > 0 && el.scrollHeight > el.clientHeight + 8;
    const ell = cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1;
    const key = pathOf(el);
    if ((clipX || clipY) && !seen.has('c:' + key)) {
      seen.add('c:' + key);
      out.clipped.push({ p: key, x: clipX, y: clipY, sw: el.scrollWidth, cw: el.clientWidth, sh: el.scrollHeight, ch: el.clientHeight, ox: cs.overflowX, oy: cs.overflowY });
    }
    if (ell && !seen.has('t:' + key)) {
      seen.add('t:' + key);
      out.truncated.push({ p: key, text: (el.textContent || '').trim().slice(0, 50) });
    }
    // v2.525 — Dikey kırılan metin: çok dar ve uzun kutuya sıkışmış yazı.
    if (!skip && r.width > 0 && r.width < 60 && r.height > 80 && (el.innerText || '').trim().length > 8 && !seen.has('n:' + key)) {
      seen.add('n:' + key);
      out.narrowText.push({ p: key, w: Math.round(r.width), h: Math.round(r.height), text: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 40) });
    }
    if (!inScroller && (r.right > vw + 1 || r.left < -1)) {
      const interactive = el.matches('button,a,input,select,textarea,label,h1,h2,h3,h4,th,td,summary');
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if ((interactive || hasText) && !seen.has('o:' + key)) {
        seen.add('o:' + key);
        out.offscreen.push({ p: key, left: Math.round(r.left), right: Math.round(r.right) });
      }
    }
    // İç yatay kaydırıcı içinde kalan taşma: dış kap temiz görünür, içerik
    // yine de kesiktir. Bilinçli şeritler muaf; gerisi bulgudur.
    if (scrollAncestor && !scrollAncestor.matches('.case-section-nav, .rail-nav, .di-tree, .report-page-window, .letter-window') && (r.right > vw + 1 || r.left < -1)) {
      const interactive = el.matches('button,a,input,select,textarea,label,h1,h2,h3,h4,th,td,summary');
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if ((interactive || hasText) && !seen.has('i:' + key)) {
        seen.add('i:' + key);
        out.innerOffscreen.push({
          p: key,
          left: Math.round(r.left),
          right: Math.round(r.right),
          scroller: (typeof scrollAncestor.className === 'string' && scrollAncestor.className.trim()) || scrollAncestor.tagName
        });
      }
    }
    if (el.matches('button,a[href],input:not([type=hidden]),select,textarea,summary')) {
      out.controls++;
      // WCAG 2.5.8 asgari 24×24; 24–32 arası "sıkışık" sayılır, ihlal değil.
      if (r.width < 24 || r.height < 24) out.smallTargets.push({ p: key, w: Math.round(r.width), h: Math.round(r.height) });
      else if (r.width < 32 || r.height < 32) out.compactTargets++;
      const fs = parseFloat(cs.fontSize);
      if (fs && fs < 12) out.tinyText++;
    }
  }
  out.thNoScope = scope.querySelectorAll('th:not([scope])').length;
  // Erişilebilir ad denetimi (görünür alan içinde).
  const nameOf = (el) => {
    const al = el.getAttribute('aria-label');
    if (al && al.trim()) return al.trim();
    const lb = el.getAttribute('aria-labelledby');
    if (lb) {
      const t = lb.split(/\\s+/).map((id) => (document.getElementById(id) || {}).textContent || '').join(' ').trim();
      if (t) return t;
    }
    if (el.tagName === 'INPUT' && (el.type === 'submit' || el.type === 'button')) return el.value || '';
    if (el.tagName === 'INPUT' && el.type === 'image') return el.alt || '';
    if (el.id) {
      const lab = document.querySelector('label[for="' + CSS.escape(el.id) + '"]');
      if (lab && lab.textContent.trim()) return lab.textContent.trim();
    }
    const wrap = el.closest('label');
    if (wrap && wrap.textContent.trim()) return wrap.textContent.trim();
    if (el.tagName === 'IMG') return el.alt || '';
    return (el.textContent || '').trim() || el.title || '';
  };
  out.unnamed = [];
  for (const el of scope.querySelectorAll('button,a[href],select,textarea,input:not([type=hidden])')) {
    if (!visible(el)) continue;
    if (!nameOf(el)) out.unnamed.push(pathOf(el));
  }
  // v2.536 — Telefon ölçütleri: birincil denetimler 44 px, giriş yazısı 16 px.
  // Yoğun satır içi araçlar (bölüm listesi) 24 px tabanında kalır; onlar
  // WCAG 2.5.8'i karşılar ve 44 px satır yüksekliğini ikiye katlardı.
  out.mobile = vw <= 640;
  if (out.mobile) {
    const touchSel = [
      '.rail .nav-item', '.rail-btn', '.button', '.icon-button', '.card-tab',
      '.review-tab', '.case-section-btn', '.rside-tab', '.report-mode-btn',
      '.report-outline-btn', '.report-doc-btn', '.narrow-btn', '.sd-mini',
      '.dialog-actions button', '.field input', '.field select', '.field textarea',
      '.case-switcher select'
    ].join(',');
    for (const el of scope.querySelectorAll(touchSel)) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.height < 44) out.smallTouch44.push({ p: pathOf(el), w: Math.round(r.width), h: Math.round(r.height) });
    }
    for (const el of scope.querySelectorAll('input:not([type=hidden]), select, textarea')) {
      if (!visible(el)) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs && fs < 16) out.smallFonts.push({ p: pathOf(el), fs });
    }
  }
  // Alt menüde görünür ikon veya etiket yoksa düğme boş görünür.
  // 900 px altında etiketler gizli; 720 px altında ikonlar da gizlenmişti.
  if (vw <= 900) {
    const shown = (e) => {
      if (!e) return false;
      const s = getComputedStyle(e);
      const r = e.getBoundingClientRect();
      return s.display !== 'none' && s.visibility !== 'hidden' && Number(s.opacity) > 0 && r.width > 0 && r.height > 0;
    };
    for (const b of scope.querySelectorAll('.rail .nav-item')) {
      if (!visible(b)) continue;
      if (!shown(b.querySelector('.nav-icon')) && !shown(b.querySelector('.rail-label'))) {
        out.navBlank.push({ p: pathOf(b), v: b.dataset.view || '' });
      }
    }
  }
  return JSON.stringify(out);
})()`;

const BOTTOM_JS = `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const pathOf = (el) => {
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && parts.length < 4; n = n.parentElement) {
      let s = n.tagName.toLowerCase();
      if (n.id) { parts.unshift(s + '#' + n.id); break; }
      const cls = typeof n.className === 'string' ? n.className.trim().split(/\\s+/).slice(0, 2).join('.') : '';
      if (cls) s += '.' + cls;
      parts.unshift(s);
    }
    return parts.join('>');
  };
  const main = document.querySelector('.main-area');
  const view = document.querySelector('.view.active');
  const prevMain = main ? main.scrollTop : 0;
  const prevView = view ? view.scrollTop : 0;
  const prevWin = window.scrollY;
  if (main) main.scrollTop = main.scrollHeight;
  if (view && view.scrollHeight > view.clientHeight + 2) view.scrollTop = view.scrollHeight;
  window.scrollTo(0, document.documentElement.scrollHeight);
  await sleep(180);
  const rail = document.querySelector('.rail');
  const rr = rail ? rail.getBoundingClientRect() : null;
  const fixed = !!(rail && getComputedStyle(rail).position === 'fixed' && rr.width >= innerWidth - 2);
  const items = [];
  if (fixed) {
    const sel = '.view.active button, .view.active a[href], .view.active input:not([type=hidden]), .view.active select, .view.active textarea, .view.active summary';
    for (const el of document.querySelectorAll(sel)) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      if (el.closest('.rail')) continue;
      if (r.bottom > rr.top + 1 && r.top < rr.bottom - 1 && r.right > 0 && r.left < innerWidth) {
        items.push({ p: pathOf(el), top: Math.round(r.top), bottom: Math.round(r.bottom) });
      }
    }
  }
  if (main) main.scrollTop = prevMain;
  if (view) view.scrollTop = prevView;
  window.scrollTo(0, prevWin);
  await sleep(120);
  return JSON.stringify({ fixed, railTop: rr ? Math.round(rr.top) : 0, items });
})()`;

const FOCUS_JS = `(() => {
  const pathOf = (el) => {
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && parts.length < 4; n = n.parentElement) {
      let s = n.tagName.toLowerCase();
      if (n.id) { parts.unshift(s + '#' + n.id); break; }
      const cls = typeof n.className === 'string' ? n.className.trim().split(/\\s+/).slice(0, 1).join('.') : '';
      if (cls) s += '.' + cls;
      parts.unshift(s);
    }
    return parts.join('>');
  };
  const el = document.activeElement;
  if (!el || el === document.body) return JSON.stringify({ p: null });
  const cs = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  const focusVisible = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0;
  const ring = cs.boxShadow && cs.boxShadow !== 'none';
  return JSON.stringify({
    p: pathOf(el),
    tag: el.tagName,
    id: el.id || '',
    cls: typeof el.className === 'string' ? el.className : '',
    focusVisible: focusVisible || ring,
    inViewport: r.width > 0 && r.height > 0 && r.top >= -1 && r.bottom <= window.innerHeight + 1,
    inDialog: !!el.closest('dialog[open]'),
    rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]
  });
})()`;

async function runBrowser(report) {
  const chromium = findChromium();
  if (!chromium) {
    console.warn('UYARI: Chromium bulunamadı; tarayıcı ölçümü atlandı.');
    report.browser = { skipped: true };
    add('tarayici:yok', 'U', 'Araç', 'Chromium bulunamadı; gerçek ölçüm yapılmadı', 'CHROMIUM_PATH ayarlayın');
    return;
  }
  const server = await serve();
  const port = server.address().port;
  const dbg = await freePort();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'akis-ui-'));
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
    try {
      if (conn) conn.close();
    } catch {}
    try {
      chrome.kill('SIGKILL');
    } catch {}
    try {
      server.close();
    } catch {}
    try {
      fs.rmSync(profile, { recursive: true, force: true });
    } catch {}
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
  if (!browserWs) {
    chrome.kill('SIGKILL');
    server.close();
    throw new Error('Chromium hata ayıklama kapısı açılmadı: ' + chromeErr.slice(-400));
  }

  const target = await (await fetch(`http://127.0.0.1:${dbg}/json/new?about:blank`, { method: 'PUT' })).json();
  const conn = cdp(target.webSocketDebuggerUrl);
  await conn.ready;
  const send = conn.send.bind(conn);
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + (r.exceptionDetails.exception?.description || ''));
    return r.result.value;
  };
  const goto = async (url, requireApp = true) => {
    await send('Page.navigate', { url });
    for (let i = 0; i < 150; i++) {
      const ready = await evaluate(`document.readyState === 'complete' && ${requireApp ? "!!document.querySelector('#railNav .nav-item')" : 'true'}`);
      if (ready) return;
      await sleep(100);
    }
    throw new Error('Sayfa yüklenmedi: ' + url);
  };
  const setSize = async (w, h) => {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w <= 720 });
  };
  const shot = async (name) => {
    const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    const dir = path.join(ROOT, '.agent_tmp/ui-denetim');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `${name}.png`), Buffer.from(r.data, 'base64'));
  };

  const base = `http://127.0.0.1:${port}/index.html`;
  await setSize(1440, 900);

  // Açılış sürüm penceresi ölçümü ve ekran görüntüsünü kapatmasın (v2.524).
  const closeStartupDialog = async () => {
    // Sürüm bildirimi bir dialog değil, üstte sabit şerittir.
    if (await evaluate("!!document.querySelector('#versionNoticeClose') && !document.querySelector('#versionNotice').hidden")) {
      await evaluate("document.querySelector('#versionNoticeClose').click()");
      await sleep(200);
    }
    if (!(await evaluate("!!document.querySelector('dialog[open]')"))) return;
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await sleep(250);
  };

  // Durum tohumlama: uygulama AÇILMADAN depoya yaz (ilk açılış tohumu ezmesin).
  const seedCase = async (value) => {
    await goto(`http://127.0.0.1:${port}/version.json`, false);
    return await evaluate(`(async () => {
      const value = ${JSON.stringify(value)};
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
  };

  // Demo dosyasını UYGULAMA AÇILMADAN tohumla. Uygulama ilk açılışta boş
  // taslak yazıp tohumu eziyordu (yarış); bu yüzden önce aynı kaynakta boş
  // bir sayfa açılır, depo yazılır, sonra uygulama yüklenir.
  const demo = loadDemoCase();
  if (demo) {
    const seeded = await seedCase({ cases: [demo], activeCaseId: demo.id });
    if (!seeded) console.warn('UYARI: demo dosyası depoya yazılamadı.');
  }
  await goto(base);
  await sleep(1200);
  await closeStartupDialog();
  const loaded = await evaluate(`(() => ({ count: (document.getElementById('audioCount') || {}).textContent || '', name: (document.getElementById('caseSelect') && document.getElementById('caseSelect').selectedOptions[0] ? document.getElementById('caseSelect').selectedOptions[0].textContent : '') }))()`);
  report.seed = { demo: !!demo, audioCount: loaded.count, caseName: loaded.name };
  if (demo && !Number(loaded.count)) console.warn('UYARI: demo dosyası yüklenmedi; ölçüm BOŞ durumda yapılıyor. Sebep: ' + loaded.name);

  const viewIds = JSON.parse(await evaluate(`JSON.stringify([...document.querySelectorAll('#railNav .nav-item')].map(b => b.dataset.view))`));
  const names = JSON.parse(await evaluate(`JSON.stringify(Object.fromEntries([...document.querySelectorAll('#railNav .nav-item')].map(b => [b.dataset.view, b.getAttribute('aria-label') || b.textContent.trim()])))`));

  // Tek hücre ölçümü: ışık ve koyu temada aynı ölçütler.
  const measureCell = async (v, w, h, cell, theme, shotName = '') => {
    await setSize(w, h);
    await sleep(120);
    await evaluate(`document.querySelector('[data-view="${v}"]').click()`);
    await sleep(350);
    const m = JSON.parse(await evaluate(MEASURE_JS));

    // v2.536 — Alt menü örtüşmesi: sayfa sonuna kaydırıldıktan sonra sabit
    // rayın dikdörtgeniyle kesişen etkileşimli öğe kalmamalı.
    if (w <= 640) {
      try {
        const bottom = JSON.parse(await evaluate(BOTTOM_JS));
        m.bottomOverlap = bottom.items || [];
        m.railFixed = !!bottom.fixed;
        m.railTop = bottom.railTop;
      } catch (e) {
        m.bottomOverlap = [];
        m.railFixed = false;
      }
    } else {
      m.bottomOverlap = [];
      m.railFixed = false;
    }

    // Kırpılan kap GERÇEKTEN erişilemiyor mu? Yalnız `overflow:hidden` +
    // içerik taşması yetmez; tekerlek/kaydırma ile içeriğe ulaşılabiliyorsa
    // kırpma değildir. Bu ayrım v2.507'nin ana bulgusudur.
    const tallView = m.clipped.find((c) => /^section#view-/.test(c.p) && c.y);
    const vs = m.viewScroll;
    const ms = m.mainScroll;
    // İçerik kabından uzunsa kaydırma YOLU olmalı: ya kabın kendisi
    // (`overflow:auto`) ya da ana alan kaydırır. Stil kaydırmayı zaten
    // söylüyorsa tekerlek denemesi gerekmez (imleç iç kaydırıcıya denk
    // gelebilir); yalnız `hidden/clip` şüphesinde tekerlek denenir.
    const styleScroll = (vs && /(auto|scroll)/.test(vs.oy)) || (ms && /(auto|scroll)/.test(ms.oy));
    const needsScroll = !!vs && vs.sh > vs.ch + 8;
    if (styleScroll && needsScroll) m.scrollReachable = true;
    if (!styleScroll && (tallView || needsScroll)) {
      const before = JSON.parse(await evaluate(`(() => { const v = document.querySelector('.view.active'); const ma = document.querySelector('.main-area'); return JSON.stringify({ v: v ? v.scrollTop : 0, ma: ma ? ma.scrollTop : 0, doc: document.scrollingElement ? document.scrollingElement.scrollTop : 0 }); })()`));
      await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: Math.round(w / 2), y: Math.round(h / 2), deltaX: 0, deltaY: 600 });
      await sleep(250);
      const after = JSON.parse(await evaluate(`(() => { const v = document.querySelector('.view.active'); const ma = document.querySelector('.main-area'); return JSON.stringify({ v: v ? v.scrollTop : 0, ma: ma ? ma.scrollTop : 0, doc: document.scrollingElement ? document.scrollingElement.scrollTop : 0 }); })()`));
      const moved = after.v > before.v || after.ma > before.ma || after.doc > before.doc;
      m.scrollReachable = moved;
      if (!moved) {
        const detail = tallView
          ? `${tallView.p}: içerik ${tallView.sh}px, kap ${tallView.ch}px, tekerlek kaydırmıyor`
          : `#${m.view}: içerik ${vs.sh}px, kap ${vs.ch}px, overflow-y ${vs.oy}, tekerlek kaydırmıyor`;
        add(`olcum:${cell}:erisilemez`, 'E', 'Yerleşim', 'Uzun sayfa içeriği kaydırılamıyor; alt bölümler erişilemez', detail);
      }
    }

    if (m.docOverflowX > 1) add(`olcum:${cell}:yatay-tasma`, 'E', 'Yerleşim', 'Sayfada yatay taşma var', `${m.docOverflowX}px (${w}px)`);
    // v2.523 — Kabuk tek satır hedefi: üst şerit ≤70 px, durum çubuğu ≤40 px.
    if (m.shell && m.shell.top && m.shell.top.h > 70)
      add(`olcum:${cell}:ust-serif-satir`, 'U', 'Yerleşim', 'Üst şerit tek satıra sığmıyor', `${m.shell.top.h}px (${w}px)`);
    if (m.shell && m.shell.status && m.shell.status.h > 40)
      add(`olcum:${cell}:durum-cubugu-satir`, 'U', 'Yerleşim', 'Durum çubuğu tek satıra sığmıyor', `${m.shell.status.h}px (${w}px)`);
    if (m.offscreen.length) {
      const sample = m.offscreen.slice(0, 3).map((o) => o.p).join(' · ');
      add(`olcum:${cell}:ekran-disi`, 'E', 'Yerleşim', 'Öğe görünür alanın dışına taşıyor', `${m.offscreen.length} öğe: ${sample}`, `ekran-disi:${m.offscreen[0].p}`);
    }
    if (m.innerOffscreen.length) {
      const sample = m.innerOffscreen.slice(0, 3).map((o) => o.p).join(' · ');
      add(`olcum:${cell}:ic-tasma`, 'E', 'Yerleşim', 'İç kaydırıcıda içerik görünür alanın dışına taşıyor', `${m.innerOffscreen.length} öğe: ${sample}`, `ic-tasma:${m.innerOffscreen[0].p}`);
    }
    if (m.bottomOverlap && m.bottomOverlap.length) {
      const sample = m.bottomOverlap.slice(0, 3).map((o) => o.p).join(' · ');
      add(`olcum:${cell}:alt-menu-ortusme`, 'E', 'Yerleşim', 'Sabit alt menü eylemi örtüyor', `${m.bottomOverlap.length} öğe: ${sample}`, `alt-menu:${m.bottomOverlap[0].p}`);
    }
    if (m.smallTouch44 && m.smallTouch44.length) {
      const sample = m.smallTouch44.slice(0, 3).map((o) => o.p).join(' · ');
      add(`olcum:${cell}:kucuk-hedef-44`, 'U', 'Dokunma', 'Birincil denetim 44px altında', `${m.smallTouch44.length} öğe: ${sample}`, `hedef44:${m.smallTouch44[0].p}`);
    }
    if (m.smallFonts && m.smallFonts.length) {
      const sample = m.smallFonts.slice(0, 3).map((o) => o.p).join(' · ');
      add(`olcum:${cell}:giris-yazisi`, 'U', 'Tipografi', 'Giriş yazısı 16px altında (iOS yakınlaştırır)', `${m.smallFonts.length} öğe: ${sample}`, `giris:${m.smallFonts[0].p}`);
    }
    if (m.navBlank && m.navBlank.length) {
      const sample = m.navBlank.slice(0, 3).map((o) => o.v || o.p).join(' · ');
      add(`olcum:${cell}:bos-menu`, 'U', 'Gezinme', 'Alt menüde görünür ikon veya etiket yok', `${m.navBlank.length} öğe: ${sample}`, `bos-menu:${m.navBlank[0].v || m.navBlank[0].p}`);
    }
    if (m.clipped.length) {
      const sample = m.clipped.slice(0, 3).map((o) => o.p).join(' · ');
      add(`olcum:${cell}:kirpma`, 'U', 'Yerleşim', 'Kap içeriği sessizce kırpılıyor', `${m.clipped.length} öğe: ${sample}`, `kirpma:${m.clipped[0].p}`);
    }
    if (m.truncated.length) {
      add(`olcum:${cell}:kesik-metin`, 'U', 'Yerleşim', 'Metin üç nokta ile kesiliyor', `${m.truncated.length} öğe: ${m.truncated[0].text}`, `kesik:${m.truncated[0].p}`);
    }
    if (w === 360 && m.smallTargets.length) {
      add(`olcum:${cell}:kucuk-hedef`, 'İ', 'Dokunma', 'Dokunma hedefi 24px altında', `${m.smallTargets.length} öğe: ${m.smallTargets.slice(0, 3).map((o) => o.p).join(' · ')}`);
    }
    if ((w === 360 || w === 1440) && m.tinyText > 0) {
      add(`olcum:${cell}:kucuk-yazi`, 'İ', 'Tipografi', 'Yazı 12px altında', `${m.tinyText} öğe`);
    }
    if (m.thNoScope) {
      add(`olcum:${cell}:th-scope`, 'İ', 'Tablolar', 'Tablo başlığında `scope` yok', `${m.thNoScope} başlık (${w}px)`);
    }
    // v2.525 — Dikey kırılan metin (ray bilinçli olarak dar; hariç).
    const vertical = (m.narrowText || []).filter((x) => !/aside\.rail|railNav|\.rail-group/.test(x.p));
    if (vertical.length) {
      add(`olcum:${cell}:dikey-metin`, 'U', 'Yerleşim', 'Metin çok dar kutuya sıkışıp dikey kırılıyor', `${vertical.length} öğe: ${vertical.slice(0, 2).map((x) => `${x.p} (${x.w}px)`).join(' · ')}`, `dikey:${vertical[0].p}`);
    }
    if (m.unnamed.length) {
      add(`olcum:${cell}:adsiz-kontrol`, 'U', 'Erişilebilirlik', 'Görünür kontrolün erişilebilir adı yok', `${m.unnamed.length} öğe: ${m.unnamed.slice(0, 4).join(' · ')}`, `adsiz:${m.unnamed[0]}`);
    }
    if (withShots) await shot(shotName || (theme === 'dark' ? `${v}-${w}-koyu` : `${v}-${w}`));
    return m;
  };

  report.views = [];
  report.darkViews = [];
  for (const theme of ['light', 'dark']) {
    await evaluate(`document.documentElement.dataset.theme = '${theme}'`);
    for (const v of viewIds) {
      const row = { view: v, name: names[v] || v, theme, widths: {} };
      for (const { w, h } of WIDTHS) {
        const cell = theme === 'dark' ? `koyu-${v}@${w}` : `${v}@${w}`;
        row.widths[w] = await measureCell(v, w, h, cell, theme);
      }
      (theme === 'dark' ? report.darkViews : report.views).push(row);
    }
  }
  await evaluate(`document.documentElement.dataset.theme = 'light'`);

  // v2.544 — Uzun etiket taşması: bölüm rozeti ve durum çipi kartın dışına
  // çıkmamalı. Demo metinleri kısa olduğu için etiketler BURADA uzatılır.
  await setSize(360, 800);
  await evaluate(`document.querySelector('[data-view="review"]').click()`);
  await sleep(800);
  const stress = JSON.parse(await evaluate(`(() => {
    const item = document.querySelector('#view-audio .seg-item');
    const card = document.querySelector('#view-audio .detail-panel') || document.querySelector('#view-audio .audio-card');
    const badges = item && item.querySelector('.seg-badges');
    const status = document.querySelector('#view-audio .sd-status');
    if (!item || !card || !badges) return JSON.stringify({ skip: true });
    const b = document.createElement('span');
    b.className = 'badge';
    b.textContent = 'Çok uzun konuşmacı etiketi: S1 · Birinci tanık · ikinci satır';
    badges.appendChild(b);
    const chip = document.createElement('span');
    chip.className = 'st-chip warn';
    chip.textContent = 'Çok uzun durum çipi: model çıktısı farklı, karşılaştırma gerekli';
    if (status) status.appendChild(chip);
    const ir = item.getBoundingClientRect();
    const cr = card.getBoundingClientRect();
    const br = b.getBoundingClientRect();
    const chr = chip.getBoundingClientRect();
    b.remove();
    chip.remove();
    return JSON.stringify({
      itemRight: Math.round(ir.right),
      cardRight: Math.round(cr.right),
      badgeRight: Math.round(br.right),
      chipRight: Math.round(chr.right)
    });
  })()`));
  if (!stress.skip) {
    const over = Math.max(stress.badgeRight - stress.itemRight, stress.chipRight - stress.cardRight, stress.itemRight - stress.cardRight);
    if (over > 1) {
      add('statik:uzun-etiket-tasma', 'U', 'Yerleşim', 'Uzun etiket karttan taşıyor', `${over}px · rozet ${stress.badgeRight}/${stress.itemRight} · çip ${stress.chipRight}/${stress.cardRight}`, 'uzun-etiket');
    }
  }
  await setSize(1440, 900);

  // Aktif görünüm yalnız sınıfla değil `aria-current` ile de bildirilmeli.
  await setSize(1440, 900);
  await evaluate(`document.querySelector('[data-view="case"]').click()`);
  await sleep(300);
  const currentOk = await evaluate(`(() => { const b = document.querySelector('.nav-item.active'); return !!(b && (b.getAttribute('aria-current') === 'page' || b.getAttribute('aria-current') === 'true')); })()`);
  if (!currentOk) add('klavye:aria-current', 'U', 'Erişilebilirlik', 'Aktif görünüm `aria-current` ile bildirilmiyor', '.nav-item.active üzerinde aria-current yok');

  // Klavye: 1440'ta Tab sırası ve odak görünürlüğü.
  await setSize(1440, 900);
  await evaluate(`document.querySelector('[data-view="overview"]').click()`);
  await sleep(300);
  await evaluate(`document.activeElement && document.activeElement.blur(); document.body.focus()`);
  const tabOrder = [];
  for (let i = 0; i < 40; i++) {
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: 'Tab', code: 'Tab' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: 'Tab', code: 'Tab' });
    await sleep(30);
    const f = JSON.parse(await evaluate(FOCUS_JS));
    if (!f.p) continue;
    tabOrder.push(f);
  }
  const noRing = tabOrder.filter((f) => !f.focusVisible);
  const outOfView = tabOrder.filter((f) => !f.inViewport);
  if (!tabOrder.length) add('klavye:tab-yok', 'E', 'Klavye', 'Tab tuşu odak taşımıyor', '40 denemede odak yok');
  if (noRing.length) add('klavye:odak-gorunmez', 'U', 'Klavye', 'Odaklanan öğede görünür odak göstergesi yok', `${noRing.length} öğe: ${[...new Set(noRing.map((f) => f.p))].slice(0, 4).join(' · ')}`);
  if (outOfView.length) add('klavye:ekran-disi-odak', 'U', 'Klavye', 'Odak görünür alan dışında bir öğeye gidiyor', `${outOfView.length} öğe: ${[...new Set(outOfView.map((f) => f.p))].slice(0, 4).join(' · ')}`);
  report.keyboard = { tabStops: tabOrder.length, unique: new Set(tabOrder.map((f) => f.p)).size, noRing: noRing.length, outOfView: outOfView.length, order: tabOrder.map((f) => f.p).slice(0, 30), noRingDetail: noRing.map((f) => f.p + (f.id ? '#' + f.id : '')) };

  // Diyalog: ad, odak tuzağı, Esc ve geri odak.
  await evaluate(`(() => { const b = document.querySelector('#helpBtn'); b.focus(); b.click(); })()`);
  await sleep(400);
  const dlg = JSON.parse(await evaluate(`(() => { const d = document.querySelector('dialog[open]'); return JSON.stringify(d ? { id: d.id, name: d.getAttribute('aria-label') || (d.querySelector('h1,h2,h3') ? d.querySelector('h1,h2,h3').textContent.trim() : ''), activeInside: !!document.activeElement.closest('dialog[open]') } : null); })()`));
  if (!dlg) add('katman:help-acilmadi', 'E', 'Katmanlar', 'Yardım diyaloğu açılmadı', '#helpBtn');
  else {
    if (!dlg.name) add('katman:dialog-adsiz', 'U', 'Katmanlar', 'Açılan diyaloğun erişilebilir adı yok', dlg.id);
    let escaped = 0;
    const escapeSeq = [];
    for (let i = 0; i < 25; i++) {
      await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: 'Tab', code: 'Tab' });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: 'Tab', code: 'Tab' });
      await sleep(20);
      const where = JSON.parse(await evaluate(`(() => { const a = document.activeElement; const d = document.querySelector('dialog[open]'); return JSON.stringify({ inside: !!a.closest('dialog[open]') || a === d || a === document.body, tag: a.tagName, id: a.id || '', cls: typeof a.className === 'string' ? a.className : '' }); })()`));
      if (!where.inside) {
        escaped++;
        escapeSeq.push(`${i + 1}:${where.tag}${where.id ? '#' + where.id : ''}`);
      }
    }
    report.dialogEscapeSeq = escapeSeq;
    if (escaped) add('katman:odak-kacagi', 'E', 'Katmanlar', 'Diyalogda odak tuzağı yok; Tab odak dışına kaçıyor', `${escaped}/25 adım`);
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await sleep(300);
    const after = JSON.parse(await evaluate(`JSON.stringify({ open: !!document.querySelector('dialog[open]'), focus: document.activeElement ? (document.activeElement.id || document.activeElement.tagName) : null })`));
    if (after.open) add('katman:esc-kapatmiyor', 'E', 'Katmanlar', 'Esc diyaloğu kapatmıyor', dlg.id);
    if (after.focus !== 'helpBtn') add('katman:geri-odak', 'U', 'Katmanlar', 'Diyalog kapanınca odak açan düğmeye dönmüyor', `odak: ${after.focus}`);
    report.dialog = { id: dlg.id, name: dlg.name, escaped, after };
  }

  // --- v2.512 — Katman denetimi: tüm diyaloglar + çekmeceler ---------------
  const pressTab = async () => {
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: 'Tab', code: 'Tab' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: 'Tab', code: 'Tab' });
    await sleep(18);
  };
  const pressEsc = async () => {
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27, key: 'Escape', code: 'Escape' });
    await sleep(90);
  };
  const focusAndClick = async (sel) => {
    const found = await evaluate(`(() => { const b = document.querySelector(${JSON.stringify(sel)}); if (!b) return null; b.focus(); const id = b.id || b.dataset.reportEdit || b.tagName; b.click(); return id; })()`);
    await sleep(260);
    return found;
  };
  const layerReport = { dialogs: [], drawers: [] };
  const dialogIds = JSON.parse(await evaluate(`JSON.stringify([...document.querySelectorAll('dialog[id]')].map((d) => d.id))`));
  for (const id of dialogIds) {
    await evaluate(`document.querySelector('#helpBtn').focus()`);
    const opened = await evaluate(`(() => { const d = document.getElementById(${JSON.stringify(id)}); if (!d) return false; try { if (!d.open) d.showModal(); } catch (e) { return false; } return !!d.open; })()`);
    if (!opened) {
      layerReport.dialogs.push({ id, skipped: true });
      continue;
    }
    await sleep(80);
    const info = JSON.parse(await evaluate(`(() => { const d = document.getElementById(${JSON.stringify(id)}); const lb = d.getAttribute('aria-labelledby'); const h = d.querySelector('h1,h2,h3'); return JSON.stringify({ name: (d.getAttribute('aria-label') || '').trim() || (lb && document.getElementById(lb) ? document.getElementById(lb).textContent.trim() : '') || (h ? h.textContent.trim() : ''), activeInside: !!(document.activeElement && document.activeElement.closest('dialog[open]')) }); })()`));
    if (!info.name) add(`katman:dialog:${id}:adsiz`, 'U', 'Katmanlar', 'Diyaloğun erişilebilir adı yok', '#' + id);
    if (!info.activeInside) add(`katman:dialog:${id}:odak`, 'U', 'Katmanlar', 'Diyalog açılınca odak içine girmiyor', '#' + id);
    let escapes = 0;
    for (let i = 0; i < 12; i++) {
      await pressTab();
      const inside = await evaluate(`(() => { const a = document.activeElement; const d = document.querySelector('dialog[open]'); return !!(a && (a.closest('dialog[open]') || a === d || a === document.body)); })()`);
      if (!inside) escapes++;
    }
    if (escapes) add(`katman:dialog:${id}:kacak`, 'E', 'Katmanlar', 'Diyalogda odak tuzağı yok', `#${id}: ${escapes}/12`);
    const scrollBefore = JSON.parse(await evaluate(`JSON.stringify({ m: (document.querySelector('.main-area') || {}).scrollTop || 0, d: document.scrollingElement ? document.scrollingElement.scrollTop : 0 })`));
    await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 360, y: 450, deltaX: 0, deltaY: 400 });
    await sleep(160);
    const scrollAfter = JSON.parse(await evaluate(`JSON.stringify({ m: (document.querySelector('.main-area') || {}).scrollTop || 0, d: document.scrollingElement ? document.scrollingElement.scrollTop : 0 })`));
    const bgMoved = scrollAfter.m > scrollBefore.m || scrollAfter.d > scrollBefore.d;
    if (bgMoved) add(`katman:dialog:${id}:arka-plan`, 'U', 'Katmanlar', 'Diyalog açıkken arka plan kayıyor', '#' + id);
    await pressEsc();
    const closed = await evaluate(`!document.getElementById(${JSON.stringify(id)}).open`);
    if (!closed) {
      add(`katman:dialog:${id}:esc`, 'E', 'Katmanlar', 'Esc diyaloğu kapatmıyor', '#' + id);
      await evaluate(`document.getElementById(${JSON.stringify(id)}).close()`);
    }
    const focusAfter = await evaluate(`document.activeElement ? (document.activeElement.id || document.activeElement.tagName) : null`);
    if (focusAfter !== 'helpBtn') add(`katman:dialog:${id}:geri-odak`, 'U', 'Katmanlar', 'Diyalog kapanınca odak açan düğmeye dönmüyor', `#${id}: ${focusAfter}`);
    layerReport.dialogs.push({ id, ...info, escapes, bgMoved, closed, focusAfter });
  }

  const drawerSpecs = [
    { id: 'settingsDrawer', steps: ['#settingsBtn'] },
    { id: 'notebookDrawer', steps: ['[data-view="case"]', '#notebookBtn'] },
    { id: 'reportSide', steps: ['[data-view="report"]', '#reportSettingsBtn'] },
    { id: 'letterSide', steps: ['[data-view="report"]', '[data-report-doc="letter"]', '#letterSettingsBtn'] },
    { id: 'reportSectionEditor', steps: ['[data-view="report"]', '[data-report-doc="report"]', '[data-report-edit]'] }
  ];
  for (const spec of drawerSpecs) {
    // Önce açık katmanları kapat (Esc desteklenmese bile sınıfı temizle).
    await evaluate(`(() => { document.querySelectorAll('.drawer.open').forEach((d) => { d.classList.remove('open'); d.setAttribute('aria-hidden','true'); }); document.querySelectorAll('.drawer-backdrop').forEach((b) => { b.hidden = true; }); })()`);
    let opener = '';
    let ok = true;
    for (const sel of spec.steps) {
      opener = await focusAndClick(sel);
      if (!opener) { ok = false; break; }
    }
    if (!ok) {
      layerReport.drawers.push({ id: spec.id, skipped: true });
      continue;
    }
    const info = JSON.parse(await evaluate(`(() => { const d = document.getElementById(${JSON.stringify(spec.id)}); return JSON.stringify({ open: !!d && d.classList.contains('open'), hidden: d ? d.getAttribute('aria-hidden') : null, name: d ? (d.getAttribute('aria-label') || '').trim() : '', role: d ? (d.getAttribute('role') || '') : '', modal: d ? (d.getAttribute('aria-modal') || '') : '', activeInside: !!(d && d.contains(document.activeElement)) }); })()`));
    if (!info.open) {
      layerReport.drawers.push({ id: spec.id, skipped: true, reason: 'açılmadı' });
      continue;
    }
    if (!info.name) add(`katman:cekmece:${spec.id}:adsiz`, 'U', 'Katmanlar', 'Çekmecenin erişilebilir adı yok', '#' + spec.id);
    if (info.role !== 'dialog') add(`katman:cekmece:${spec.id}:rol`, 'U', 'Katmanlar', 'Çekmecede role="dialog" yok', '#' + spec.id);
    if (!info.activeInside) add(`katman:cekmece:${spec.id}:odak`, 'U', 'Katmanlar', 'Çekmece açılınca odak içine girmiyor', '#' + spec.id);
    let escapes = 0;
    for (let i = 0; i < 12; i++) {
      await pressTab();
      const inside = await evaluate(`(() => { const d = document.getElementById(${JSON.stringify(spec.id)}); return !!(d && d.contains(document.activeElement)); })()`);
      if (!inside) escapes++;
    }
    if (escapes) add(`katman:cekmece:${spec.id}:kacak`, 'E', 'Katmanlar', 'Çekmecede odak tuzağı yok', `#${spec.id}: ${escapes}/12`);
    const scrollBefore = JSON.parse(await evaluate(`JSON.stringify({ m: (document.querySelector('.main-area') || {}).scrollTop || 0, d: document.scrollingElement ? document.scrollingElement.scrollTop : 0 })`));
    await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 360, y: 450, deltaX: 0, deltaY: 400 });
    await sleep(160);
    const scrollAfter = JSON.parse(await evaluate(`JSON.stringify({ m: (document.querySelector('.main-area') || {}).scrollTop || 0, d: document.scrollingElement ? document.scrollingElement.scrollTop : 0 })`));
    const bgMoved = scrollAfter.m > scrollBefore.m || scrollAfter.d > scrollBefore.d;
    if (bgMoved) add(`katman:cekmece:${spec.id}:arka-plan`, 'U', 'Katmanlar', 'Çekmece açıkken arka plan kayıyor', '#' + spec.id);
    await pressEsc();
    const closed = await evaluate(`!document.getElementById(${JSON.stringify(spec.id)}).classList.contains('open')`);
    if (!closed) {
      add(`katman:cekmece:${spec.id}:esc`, 'E', 'Katmanlar', 'Esc çekmeceyi kapatmıyor', '#' + spec.id);
      await evaluate(`(() => { const d = document.getElementById(${JSON.stringify(spec.id)}); if (d) { d.classList.remove('open'); d.setAttribute('aria-hidden','true'); } })()`);
    }
    const focusAfter = await evaluate(`(() => { const a = document.activeElement; return a ? (a.id || a.dataset.reportEdit || a.dataset.reportGoto || a.tagName) : null; })()`);
    if (focusAfter !== opener) add(`katman:cekmece:${spec.id}:geri-odak`, 'U', 'Katmanlar', 'Çekmece kapanınca odak açan düğmeye dönmüyor', `#${spec.id}: ${focusAfter} ≠ ${opener}`);
    layerReport.drawers.push({ id: spec.id, ...info, opener, escapes, bgMoved, closed, focusAfter });
  }
  report.layers = layerReport;

  // Yinelenen kimlikler (çalışma zamanı, çizilmiş DOM dâhil).
  const dupIds = JSON.parse(await evaluate(`(() => { const m = new Map(); for (const el of document.querySelectorAll('[id]')) m.set(el.id, (m.get(el.id) || 0) + 1); return JSON.stringify([...m].filter(([, n]) => n > 1)); })()`));
  for (const [id, n] of dupIds) add(`calisma:yinelenen-id:${id}`, 'E', 'Kabuk', 'Çalışma zamanında yinelenen id', `#${id} ${n} kez`);

  // --- v2.513 — Geri bildirim ve dayanıklılık -------------------------------
  const feedback = { storage: null, import: null, empty: [] };
  // 1) Depolama yazma hatası: kullanıcı görür mu, yeniden deneme var mı?
  await evaluate(`document.querySelector('[data-view="case"]').click()`);
  await sleep(350);
  await evaluate(`(() => { window.__origPut = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = function () { const e = new Error('deneme: kota dolu'); e.name = 'QuotaExceededError'; throw e; }; })()`);
  const edited = await evaluate(`(() => { const el = document.querySelector('#fileNo'); if (!el) return false; el.value = '2026/999 E.'; el.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
  await sleep(1100);
  const storageInfo = JSON.parse(await evaluate(`(() => { const b = document.getElementById('storageBanner') || document.getElementById('saveFailureBanner'); return JSON.stringify({ visible: !!b && !b.hidden, id: b ? b.id : null, role: b ? b.getAttribute('role') : null, retry: !!(document.getElementById('storageRetry') || document.getElementById('saveFailureRetry')), exportBtn: !!(document.getElementById('storageBannerExport') || document.getElementById('saveFailureExport')), text: b ? b.textContent.replace(/\\s+/g, ' ').trim().slice(0, 140) : '', saveState: (document.getElementById('saveState') || {}).textContent || '' }); })()`));
  feedback.storage = storageInfo;
  if (!edited) add('geri:depolama:alan', 'U', 'Geri bildirim', 'Depolama hatası denemesi yapılamadı', '#fileNo yok');
  if (!storageInfo.visible) add('geri:depolama:gorunmez', 'E', 'Geri bildirim', 'Depolama yazma hatası kullanıcıya görünmüyor', 'şerit yok');
  if (storageInfo.visible && storageInfo.role !== 'alert') add('geri:depolama:rol', 'U', 'Geri bildirim', 'Depolama hatası şeridi role=alert taşımıyor', storageInfo.id || '');
  if (storageInfo.visible && !storageInfo.retry) add('geri:depolama:tekrar', 'U', 'Geri bildirim', 'Depolama hatasında yeniden deneme yolu yok', storageInfo.id || '');
  if (storageInfo.visible && storageInfo.retry) {
    await evaluate(`(document.getElementById('storageRetry') || document.getElementById('saveFailureRetry')).click()`);
    await sleep(700);
    const still = await evaluate(`(() => { const b = document.getElementById('storageBanner') || document.getElementById('saveFailureBanner'); return !!b && !b.hidden; })()`);
    if (!still) add('geri:depolama:yanlis-basari', 'E', 'Geri bildirim', 'Hata sürerken kayıt başarılı gibi görünüyor', 'yeniden deneme hatayı gizledi');
    await evaluate(`IDBObjectStore.prototype.put = window.__origPut; delete window.__origPut;`);
    await evaluate(`(document.getElementById('storageRetry') || document.getElementById('saveFailureRetry')).click()`);
    await sleep(900);
    const fixed = await evaluate(`(() => { const b = document.getElementById('storageBanner') || document.getElementById('saveFailureBanner'); return JSON.stringify({ hidden: !b || b.hidden, save: (document.getElementById('saveState') || {}).textContent || '' }); })()`);
    feedback.storageRetry = JSON.parse(fixed);
    if (!JSON.parse(fixed).hidden) add('geri:depolama:tekrar-basarisiz', 'E', 'Geri bildirim', 'Yeniden deneme başarılı kaydı tamamlamıyor', fixed);
  } else {
    await evaluate(`if (window.__origPut) { IDBObjectStore.prototype.put = window.__origPut; delete window.__origPut; }`);
  }

  // 2) Geçersiz paket: hata görünür ve dosya girişi yeniden denenebilir olmalı.
  const badPath = path.join(os.tmpdir(), `akis-bozuk-${process.pid}.akis`);
  try {
    fs.writeFileSync(badPath, 'bu bir AKIS paketi degil');
    await send('DOM.enable');
    const doc = await send('DOM.getDocument', { depth: -1 });
    const q = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: '#importProjectInput' });
    if (q && q.nodeId) {
      await send('DOM.setFileInputFiles', { files: [badPath], nodeId: q.nodeId });
      await evaluate(`document.getElementById('importProjectInput').dispatchEvent(new Event('change', { bubbles: true }))`);
      await sleep(1400);
      const imp = JSON.parse(await evaluate(`(() => { const t = document.getElementById('toast'); return JSON.stringify({ show: !!t && t.classList.contains('show'), role: t ? t.getAttribute('role') : null, text: t ? t.textContent.trim().slice(0, 160) : '', cleared: (document.getElementById('importProjectInput') || {}).value === '' }); })()`));
      feedback.import = imp;
      if (!imp.show || imp.role !== 'alert') add('geri:ice-aktarma:gorunmez', 'E', 'Geri bildirim', 'Geçersiz paket hatası görünür uyarı üretmiyor', imp.text || 'toast yok');
      if (!imp.cleared) add('geri:ice-aktarma:temizlenmedi', 'U', 'Geri bildirim', 'Hatalı dosya girişi temizlenmiyor; yeniden deneme zor', '');
    } else {
      add('geri:ice-aktarma:girdi', 'U', 'Geri bildirim', 'Paket dosya girişi bulunamadı', '#importProjectInput');
    }
  } catch (e) {
    add('geri:ice-aktarma:arac', 'U', 'Geri bildirim', 'Paket hatası denemesi yapılamadı', e.message.slice(0, 120));
  } finally {
    try {
      fs.rmSync(badPath, { force: true });
    } catch {}
  }

  // 3) Boş durum: her görünüm neden ve sonraki adımı yazıyor mu?
  await evaluate(`(async () => { await new Promise((resolve) => { const q = indexedDB.open('mihenk-pro-assets', 2); q.onsuccess = () => { const db = q.result; const tx = db.transaction('state', 'readwrite'); tx.objectStore('state').delete('mihenk.pro.cases.v1'); tx.oncomplete = () => resolve(true); tx.onerror = () => resolve(false); }; q.onerror = () => resolve(false); }); })()`);
  await goto(base);
  await sleep(1200);
  await closeStartupDialog();
  for (const v of viewIds) {
    // v2.856 — Yalnız ERİŞİLEBİLİR görünümü tara. Dosya yokken ray düğmeleri
    // `renderRailGates` ile pasifleşir/gizlenir. Pasif düğmeye `.click()`
    // görünümü değiştirmez; ardından önceki görünüm yanlış adla ölçülür
    // (ör. "rapor" diye iş yükü). Bu yüzden erişilemeyen görünüm taramaya girmez.
    const reachable = await evaluate(
      `(() => { const b = document.querySelector('#railNav [data-view="${v}"]'); if (!b || b.disabled || b.hidden) return false; const cs = getComputedStyle(b); const r = b.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; })()`
    );
    if (!reachable) continue;
    await evaluate(`document.querySelector('#railNav [data-view="${v}"]').click()`);
    await sleep(320);
    // Tıklama görünümü gerçekten değiştirmediyse ölçüm yanıltıcıdır: atla.
    const switched = await evaluate(
      `(() => { const b = document.querySelector('#railNav [data-view="${v}"]'); return !!(b && b.classList.contains('active')); })()`
    );
    if (!switched) continue;
    const info = JSON.parse(await evaluate(`(() => { const a = document.querySelector('.view.active'); const vis = (el) => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; }; const controls = [...a.querySelectorAll('button,a[href],input,select,textarea')].filter(vis).length; const text = (a.innerText || '').replace(/\\s+/g, ' ').trim(); return JSON.stringify({ id: a.id, len: text.length, text: text.slice(0, 160), controls }); })()`));
    feedback.empty.push(info);
    if (info.len < 20) add(`geri:bos:${v}:bos`, 'E', 'Geri bildirim', 'Boş durumda sayfa sessiz/boş', `${v}: ${info.len} karakter`);
    else if (info.controls === 0) add(`geri:bos:${v}:eylem`, 'U', 'Geri bildirim', 'Boş durumda sonraki adım düğmesi yok', `${v}: ${info.text.slice(0, 60)}`);
  }
  report.feedback = feedback;

  // v2.522 — DURUM TARAMASI: dosya yok (S0), dört genişlik.
  report.states = { s0: [], draft: [] };
  await evaluate(`document.documentElement.dataset.theme = 'light'`);
  for (const { w, h } of WIDTHS) {
    for (const v of ['overview', 'process']) {
      const m = await measureCell(v, w, h, `s0-${v}@${w}`, 'light', `s0-${v}-${w}`);
      report.states.s0.push({ view: v, w, m });
    }
  }

  // Tema: koyu temada da yatay taşma olmamalı (1440).
  await evaluate(`document.documentElement.dataset.theme = 'dark'`);
  await sleep(300);
  const dark = JSON.parse(await evaluate(MEASURE_JS));
  if (dark.docOverflowX > 1) add('tema:koyu-yatay-tasma', 'U', 'Tema', 'Koyu temada yatay taşma', `${dark.docOverflowX}px`);
  await evaluate(`document.documentElement.dataset.theme = 'light'`);

  // v2.522 — DURUM TARAMASI: taslak (künye eksik), dört genişlik.
  if (demo) {
    const draft = JSON.parse(JSON.stringify(demo));
    draft.court = '';
    draft.fileNo = '';
    draft.subject = '';
    if (draft.expert) draft.expert.name = '';
    draft.status = 'draft';
    const seededDraft = await seedCase({ cases: [draft], activeCaseId: draft.id });
    if (!seededDraft) add('durum:taslak:tohum', 'U', 'Durum', 'Taslak durum tohumlanamadı', 'IndexedDB yazımı başarısız');
    await goto(base);
    await sleep(1200);
    await closeStartupDialog();
    await evaluate(`document.documentElement.dataset.theme = 'light'`);
    for (const { w, h } of WIDTHS) {
      for (const v of ['overview', 'case']) {
        const m = await measureCell(v, w, h, `taslak-${v}@${w}`, 'light', `taslak-${v}-${w}`);
        report.states.draft.push({ view: v, w, m });
      }
    }
  }

  } finally {
    cleanup();
  }
}

// ---------------------------------------------------------------------------
// 3. RAPOR
// ---------------------------------------------------------------------------
function printReport(report) {
  console.log('== UI denetimi (statik) ==\n');
  const staticFindings = findings.filter((f) => f.id.startsWith('statik:'));
  const bySev = { E: [], U: [], İ: [] };
  for (const f of staticFindings) bySev[f.sev].push(f);
  for (const sev of SEVERITY_ORDER) {
    for (const f of bySev[sev]) {
      console.log(`BULGU [${sev}] ${f.area} · ${f.title}${f.evidence ? '  → ' + f.evidence : ''}`);
    }
  }
  console.log(
    `\nBütçe: overflow:hidden ${metrics.overflowHidden} · sabit height ${metrics.fixedHeights} · !important ${metrics.important} · ` +
      `dialog ${metrics.dialogs} · düğme ${metrics.buttons} · form alanı ${metrics.controls} · CSS kuralı ${metrics.cssRules}`
  );

  if (report.views) {
    console.log('\n== Tarayıcı ölçümü (dolu dosya) ==\n');
    const header = ['Görünüm'.padEnd(22), ...WIDTHS.map((x) => String(x.w).padStart(12))].join(' ');
    console.log(header);
    for (const row of report.views) {
      const cells = WIDTHS.map(({ w }) => {
        const m = row.widths[w];
        const bad = m.docOverflowX > 1 || m.offscreen.length || m.innerOffscreen.length || m.bottomOverlap.length || m.smallTouch44.length || m.smallFonts.length || m.navBlank.length || m.clipped.length || m.truncated.length;
        return `${bad ? '✗' : '✓'} ${m.docOverflowX}px/${m.clipped.length}k`.padStart(12);
      });
      console.log(row.name.padEnd(22) + ' ' + cells.join(' '));
    }
    console.log('\n(✓ temiz · ✗ sorun · değerler: yatay taşma px / kırpılan kap sayısı)');
  }
  if (report.darkViews) {
    console.log('\n== Tarayıcı ölçümü — koyu tema (dolu dosya) ==\n');
    const header = ['Görünüm'.padEnd(22), ...WIDTHS.map((x) => String(x.w).padStart(12))].join(' ');
    console.log(header);
    for (const row of report.darkViews) {
      const cells = WIDTHS.map(({ w }) => {
        const m = row.widths[w];
        const bad = m.docOverflowX > 1 || m.offscreen.length || m.innerOffscreen.length || m.bottomOverlap.length || m.smallTouch44.length || m.smallFonts.length || m.navBlank.length || m.clipped.length || m.truncated.length;
        return `${bad ? '✗' : '✓'} ${m.docOverflowX}px/${m.clipped.length}k`.padStart(12);
      });
      console.log(row.name.padEnd(22) + ' ' + cells.join(' '));
    }
    console.log('\n(✓ temiz · ✗ sorun · değerler: yatay taşma px / kırpılan kap sayısı)');
  }
  if (report.states) {
    console.log(`\nDurum taraması: S0 ${report.states.s0.length} hücre · taslak ${report.states.draft.length} hücre`);
  }
  {

    // Aynı konu her genişlikte tekrar ölçülür; raporda TEK satır + etkilenen
    // hücreler yazılır. Ayrıntı JSON'dadır.
    const runtime = findings.filter((f) => !f.id.startsWith('statik:'));
    const groups = new Map();
    for (const f of runtime) {
      const key = `${f.sev}|${f.area}|${f.topic}`;
      if (!groups.has(key)) groups.set(key, { sev: f.sev, area: f.area, title: f.title, evidence: f.evidence, cells: [], max: 0, maxCell: '', sample: '', hasCount: false });
      const g = groups.get(key);
      const cellMatch = /^olcum:([^:]+):/.exec(f.id);
      const cell = cellMatch ? cellMatch[1] : '';
      if (cell) g.cells.push(cell);
      const countMatch = /^(\d+) öğe(?::\s*(.*))?$/.exec(f.evidence);
      if (countMatch) {
        g.hasCount = true;
        const n = Number(countMatch[1]);
        if (n > g.max) {
          g.max = n;
          g.maxCell = cell;
          g.sample = countMatch[2] || '';
        }
      }
    }
    const ordered = [...groups.values()].sort((a, b) => SEVERITY_ORDER.indexOf(a.sev) - SEVERITY_ORDER.indexOf(b.sev));
    if (ordered.length) {
      console.log('\n-- Tarayıcı bulguları (ayrı konu) --');
      for (const g of ordered) {
        const where = g.cells.length ? ` [${g.cells.join(', ')}]` : '';
        const evidence = g.hasCount ? `${g.max} öğe${g.maxCell ? ` (en çok ${g.maxCell})` : ''}${g.sample ? ' · ' + g.sample : ''}` : g.evidence;
        console.log(`[${g.sev}] ${g.area} · ${g.title}${where}  → ${evidence}`);
      }
    }
    if (report.keyboard) {
      console.log('\n== Klavye ==\n');
      console.log(`Tab durak: ${report.keyboard.tabStops} · benzersiz: ${report.keyboard.unique} · odak göstergesiz: ${report.keyboard.noRing} · ekran dışı odak: ${report.keyboard.outOfView}`);
      console.log('Sıra: ' + report.keyboard.order.slice(0, 15).join(' → '));
    }
    if (report.dialog) {
      console.log('\n== Katman (diyalog) ==');
      console.log(`#${report.dialog.id} · ad: ${report.dialog.name || '(yok)'} · odak kaçağı: ${report.dialog.escaped}/25 · Esc sonrası: ${JSON.stringify(report.dialog.after)}`);
    }
    if (report.feedback) {
      console.log('\n== Geri bildirim (v2.513) ==');
      const st = report.feedback.storage;
      console.log(`Depolama hatası: ${st && st.visible ? 'görünür' : 'GÖRÜNMEZ'} · rol: ${st ? st.role : '-'} · yeniden dene: ${st && st.retry ? 'var' : 'YOK'} · tekrar sonrası: ${report.feedback.storageRetry ? JSON.stringify(report.feedback.storageRetry) : '-'}`);
      const im = report.feedback.import;
      console.log(`Geçersiz paket: ${im && im.show ? 'uyarı görünür' : 'UYARI YOK'} · rol: ${im ? im.role : '-'} · giriş temiz: ${im && im.cleared ? 'evet' : 'hayır'}`);
      console.log('Boş durum: ' + report.feedback.empty.map((e) => `${e.id}:${e.len}k/${e.controls}d`).join(' · '));
    }
    if (report.layers) {
      console.log('\n== Katmanlar (v2.512) ==');
      const bad = (r) => r.skipped || r.escapes || r.bgMoved || !r.closed || (r.focusAfter && r.focusAfter !== 'helpBtn' && r.focusAfter !== r.opener);
      const dlgBad = report.layers.dialogs.filter((r) => !r.skipped && (r.escapes || r.bgMoved || !r.closed || r.focusAfter !== 'helpBtn'));
      const drwBad = report.layers.drawers.filter((r) => !r.skipped && (r.escapes || r.bgMoved || !r.closed || r.focusAfter !== r.opener));
      console.log(`Diyalog: ${report.layers.dialogs.length} (sorunlu ${dlgBad.length}) · Çekmece: ${report.layers.drawers.length} (sorunlu ${drwBad.length})`);
    }
  }

  const counts = { E: 0, U: 0, İ: 0 };
  for (const f of findings) counts[f.sev]++;
  console.log('\n== ÖZET ==');
  const distinct = new Map();
  for (const f of findings) distinct.set(`${f.area}|${f.title}`, f);
  console.log(`Engelleyen (E): ${counts.E} · Uzman (U): ${counts.U} · İyileştirme (İ): ${counts.İ} · toplam ${findings.length} ölçüm bulgusu`);
  console.log(`Ayrı konu: ${distinct.size} (aynı konu farklı genişliklerde tekrar sayılır)`);
  const uniq = new Set(findings.map((f) => f.id)).size;
  if (uniq !== findings.length) console.log(`Not: ${findings.length - uniq} yinelenen bulgu kimliği.`);
  console.log(`Ayrıntılı tablo: docs/UI_DENETIMI.md · JSON: ${jsonOut || '(kapalı)'}`);
}

async function main() {
  const report = { version: read('version.json'), at: new Date().toISOString(), widths: WIDTHS.map((x) => x.w) };
  if (!onlyStatic) {
    try {
      await runBrowser(report);
    } catch (e) {
      console.error('Tarayıcı ölçümü başarısız:', e.message);
      add('tarayici:hata', 'U', 'Araç', 'Tarayıcı ölçümü tamamlanamadı', e.message.slice(0, 160));
    }
  }
  report.findings = findings;
  printReport(report);
  if (jsonOut) {
    const out = path.resolve(ROOT, jsonOut);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify(report, null, 2));
    console.log(`JSON yazıldı: ${jsonOut}`);
  }
  if (strict) {
    let baseline = [];
    try {
      baseline = JSON.parse(read('tools/ui-denetim-taban.json')).ids || [];
    } catch {}
    const known = new Set(baseline);
    const fresh = findings.filter((f) => !known.has(f.id));
    if (fresh.length) {
      console.log(`\n-- TABAN DIŞI YENİ BULGU (${fresh.length}) --`);
      for (const f of fresh) console.log(`[${f.sev}] ${f.id} · ${f.title}`);
      process.exitCode = 1;
    } else {
      console.log('\n-- Taban dışı yeni bulgu yok --');
    }
  }
}

await main();
