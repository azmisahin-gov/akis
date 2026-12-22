/** Varyant davranış doğrulaması — 2026/214 E. */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as schema from '../assets/schema.js';
import * as reportModel from '../assets/report-model.js';
import * as helpContent from '../assets/help-content.js';
import * as icons from '../assets/icons.js';
import * as privacy from '../assets/privacy.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VAR = path.join(ROOT, 'sample_data/denetim/2026-214/varyantlar');
const JSZip = (await import(path.join(ROOT, 'assets/vendor/jszip.min.js'))).default;

const noop = () => {};
const els = new Map();
function makeEl(sel) {
  return {
    sel, value: '', textContent: '', innerHTML: '', hidden: false, disabled: false, dataset: {}, style: {},
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    setAttribute: noop, getAttribute: () => null, removeAttribute: noop,
    addEventListener: noop, removeEventListener: noop, querySelector: () => null, querySelectorAll: () => [],
    closest: () => null, appendChild: noop, remove: noop, showModal: noop, close: noop,
    getBoundingClientRect: () => ({ top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }),
    getContext: () => ({ clearRect: noop, fillRect: noop, fillStyle: '', strokeStyle: '', lineWidth: 0, beginPath: noop, moveTo: noop, lineTo: noop, stroke: noop, font: '' })
  };
}
const documentStub = {
  querySelector: (s) => { if (!els.has(s)) els.set(s, makeEl(s)); return els.get(s); },
  querySelectorAll: () => [], createElement: () => makeEl('new'), addEventListener: noop,
  body: { classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, appendChild: noop }
};
const localStorageStub = { _d: {}, getItem(k) { return this._d[k] ?? null; }, setItem(k, v) { this._d[k] = v; }, removeItem(k) { delete this._d[k]; } };
const __importTargets = { 'schema.js': '__schema', 'report-model.js': '__reportModel', 'help-content.js': '__helpContent', 'icons.js': '__icons', 'assistant-tasks.js': '__assistantTasks', 'privacy.js': '__privacy' };
const __inlineImports = (src) =>
  src.replace(/^import\s+\{([\s\S]*?)\}\s+from\s+'([^']+)';\s*$/gm, function (_m, names, spec) {
    const file = (spec.match(/([^/]+\.js)/) || [])[1];
    const target = __importTargets[file];
    if (!target) return _m;
    const list = names.split(',').map((n) => n.trim()).filter(Boolean);
    return 'const { ' + list.join(', ') + ' } = globalThis.' + target + ';';
  });
let code = __inlineImports(fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8'))
  .replace(/^init\(\)\.catch\([\s\S]*?\);\s*$/m, '')
  .replace(/^init\(\);\s*$/m, '');
if (/^\s*import\s/m.test(code)) throw new Error('app.js import sıyırma hatası');
code += '\n;globalThis.__api={setCase(c){appState.cases=[c];appState.activeCaseId=c.id;},renderReport};\n';
const sandbox = {
  __schema: schema, __reportModel: reportModel, __helpContent: helpContent, __icons: icons, __privacy: privacy,
  console, document: documentStub, localStorage: localStorageStub, window: {}, navigator: {},
  getComputedStyle: () => ({ display: 'block', height: '0px', marginLeft: '0px', overflowX: 'visible' }),
  crypto: { subtle: { digest: async () => new ArrayBuffer(32) } },
  URL: { createObjectURL: () => 'blob:x', revokeObjectURL: noop },
  Blob, TextEncoder, TextDecoder, setTimeout, clearTimeout,
  indexedDB: { open: () => ({}) }, JSZip,
  DOMParser: class { parseFromString() { return { querySelector: () => null }; } },
  fetch: async () => ({ ok: false })
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: 'app.js' });
const api = sandbox.__api;

function decode(s) {
  return String(s).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}
async function renderVariant(dir) {
  const zip = await JSZip.loadAsync(fs.readFileSync(path.join(VAR, dir, 'dava.akis')));
  const pack = JSON.parse(await zip.file('case.json').async('string'));
  api.setCase(pack.case);
  api.renderReport();
  const html = els.get('#reportPreview').innerHTML;
  return decode(html.replace(/<[^>]+>/g, '\n'));
}
function section(text, start, end) {
  const i = text.indexOf(start);
  const j = end ? text.indexOf(end, i + 1) : -1;
  return i < 0 ? '' : text.slice(i, j > i ? j : i + 4000);
}

let failures = 0;
function check(label, ok, detail = '') {
  if (!ok) failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${detail ? '  → ' + detail : ''}`);
}

const dirs = fs.readdirSync(VAR).filter((d) => fs.existsSync(path.join(VAR, d, 'dava.akis')));
for (const dir of dirs) {
  const t = await renderVariant(dir);
  console.log('\n[' + dir + ']');
  if (dir === 'eksik_veri') {
    check('boş kayıt cümlesi', t.includes('İncelemeye sunulan ses kaydı bulunmamaktadır.'));
    check('cevaplar bölümü yok', !t.includes('GÖREVLENDİRME SORULARINA CEVAPLAR'));
    check('envanter bölümü yok', !t.includes('DOSYA TEKNİK ENVANTERİ'));
    check('muhafaza bölümü yok', !t.includes('ZİNCİRLEME MUHAFAZA'));
  } else if (dir === 'eski_sema') {
    check('eski günlük durumu', t.includes('Eski kayıt (hash yok)'));
    const iLv = t.lastIndexOf('SES SEVİYESİ VE KIRPILMA ÖLÇÜMÜ');
    const jLv = t.indexOf('GÖREVLENDİRME SORULARINA CEVAPLAR', iLv + 1);
    const lv = iLv < 0 ? '' : t.slice(iLv, jLv > iLv ? jLv : iLv + 4000);
    check('eski şemalı kayıt seviye tablosunda yok', lv.includes('KAYIT-02') && lv.includes('KAYIT-03') && !lv.includes('KAYIT-01'), lv.slice(0, 120).replace(/\s+/g, ' '));
  } else if (dir === 'bozuk_zincir') {
    check('zincir kırık', t.includes('ZİNCİR KIRIK'));
  } else if (dir === 'kurum') {
    check('kurum belge adı', t.includes('TEKNİK İNCELEME RAPORU'));
    check('kurum referans no', t.includes('REFERANS NO'));
    check('kurum talep eden', t.includes('TALEP EDEN'));
    check('kurum ilgili', t.includes('İLGİLİ'));
    check('kurum görevlendirme başlığı', t.includes('TALEP, İNCELEMENİN KONUSU VE SINIRLARI'));
    check('kurumda T.C. yok', !t.includes('T.C.'));
    check('kurumda davacı/davalı yok', !t.includes('DAVACI') && !t.includes('DAVALI'));
  } else if (dir === 'baglanmamis_etiket') {
    check('bağlanmamış etiket uyarısı', t.includes('kişi kaydına bağlanmamış'));
    check('cevapsız soru gerekçesi', t.includes('cevap girilmemiştir') && t.includes('fatura veya hesap dökümü bulunmamaktadır'));
  } else if (dir === 'zaman_sorunu') {
    check('zaman sorunu bildirilir', /zaman sorunu/i.test(t));
    check('çakışan zaman kodu', t.includes('00:00:03.087'));
  }
}

console.log(`\n== Sonuç: ${failures === 0 ? 'TÜM VARYANTLAR GEÇTİ' : failures + ' KONTROL KALDI'} ==`);
process.exit(failures === 0 ? 0 : 1);
