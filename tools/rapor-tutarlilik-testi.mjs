/**
 * Rapor tutarlılık kontrolü.
 *
 * Üç rapor oluşturucu (HTML önizleme, DOCX, UDF) aynı dosya verisiyle
 * çalıştırılır ve metinleri karşılaştırılır. Amaç, aynı içeriğin önizlemede
 * başka, belgede başka çıkmasını (sapmayı) yapısal olarak yakalamaktır.
 *
 * Çalıştırma:  node tools/rapor-tutarlilik-testi.mjs
 * Gereksinim:  Node.js (harici paket gerekmez)
 *
 * Çıkış kodu 0 = tüm kontroller geçti, 1 = en az bir sapma var.
 */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// --- app.js'i sahte bir DOM ile yükle -------------------------------------
const noop = () => {};
const els = new Map();
function makeEl(sel) {
  return {
    sel, value: '', textContent: '', innerHTML: '', hidden: false, disabled: false,
    dataset: {}, style: {}, attrs: {},
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    removeAttribute(k) { delete this.attrs[k]; },
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    addEventListener: noop, removeEventListener: noop,
    querySelector: () => null, querySelectorAll: () => [], closest: () => null,
    appendChild: noop, remove: noop, showModal: noop, close: noop,
    getBoundingClientRect: () => ({ top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }),
    getContext: () => ({ clearRect: noop, fillRect: noop, fillStyle: '' }),
  };
}
const documentStub = {
  querySelector: (s) => { if (!els.has(s)) els.set(s, makeEl(s)); return els.get(s); },
  querySelectorAll: () => [], createElement: () => makeEl('new'), addEventListener: noop,
};
const localStorageStub = {
  _d: {}, getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = v; }, removeItem(k) { delete this._d[k]; },
};

const JSZip = (await import(path.join(ROOT, 'assets/vendor/jszip.min.js'))).default;

// app.js artık ES modülü: `import ... from './schema.js'`. Bu betik onu vm
// içinde çalıştırdığı için import bloğu, aynı adları sandbox global'inden alan
// bir atama bloğuna çevrilir. Böylece testler GERÇEK şemayı kullanır (kopya
// değil); şema ayrıca tools/sema-testi.mjs ile ayrıntılı sınanır.
const __importTargets = { 'schema.js': '__schema', 'report-model.js': '__reportModel', 'help-content.js': '__helpContent', 'views.js': '__views', 'commands.js': '__commands', 'storage/index.js': '__storage', 'platform/index.js': '__platform', 'icons.js': '__icons' , 'udf-editor.js': '__udfEditor', 'local-assistant.js': '__localAssistant', 'assistant-tasks.js': '__assistantTasks', 'context-menu.js': '__contextMenu', 'privacy.js': '__privacy', 'tab-guard.js': '__tabGuard', 'temel-rapor.js': '__temelRapor' };
const __inlineImports = (src) =>
  src.replace(/^import\s+\{([\s\S]*?)\}\s+from\s+'([^']+)';\s*$/gm, function (_m, names, spec) {
    const file = spec.includes('storage/index.js')
      ? 'storage/index.js'
      : spec.includes('platform/index.js')
        ? 'platform/index.js'
        : (spec.match(/([^/]+\.js)/) || [])[1];
    const target = __importTargets[file];
    if (!target) return _m;
    const list = names.split(',').map(function (n) { return n.trim(); }).filter(Boolean);
    return 'const { ' + list.join(', ') + ' } = globalThis.' + target + ';';
  });
let code = __inlineImports(fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8'))
  .replace(/^init\(\)\.catch\([\s\S]*?\);\s*$/m, '')
  .replace(/^init\(\);\s*$/m, '');
if (/^\s*import\s/m.test(code)) {
  console.error('KALDI  app.js içinde sıyırılamayan import satırı var; test koşumu güncel değil.');
  process.exit(1);
}
code += `\n;globalThis.__api={ setCase(c){appState.cases=[c];appState.activeCaseId=c.id;},`
  + ` makeUdf, makeDocx, renderReport, letterPaperHtml, letterModel, annexDocumentCase, REPORT_TEXT, REPORT_TYPES, LEVELS_SCHEMA, physicalTutanakCase, buildDocumentsZip, udfCombinedBlob, APP_VERSION };\n`;

const downloads = [];
// Gerçek şema modülünü sandbox'a ver: app.js içindeki import bloğu buradan
// okur. Kopya tanım yok — test edilen şema ile üretimdeki şema aynı dosya.
import * as __schemaMod from '../assets/schema.js';
import * as __reportModelMod from '../assets/report-model.js';
import * as __helpContentMod from '../assets/help-content.js';
import * as __viewsMod from '../assets/views.js';
import * as __commandsMod from '../assets/commands.js';
import * as __storageMod from '../assets/storage/index.js';
import * as __platformMod from '../assets/platform/index.js';
import * as __iconsMod from '../assets/icons.js';
import * as __udfEditorMod from '../assets/udf-editor.js';
import * as __localAssistantMod from '../assets/local-assistant.js';
import * as __assistantTasksMod from '../assets/assistant-tasks.js';
import * as __contextMenuMod from '../assets/context-menu.js';
import * as __privacyMod from '../assets/privacy.js';
import * as __tabGuardMod from '../assets/tab-guard.js';
import * as __temelRaporMod from '../assets/temel-rapor.js';
const sandbox = {
  __schema: __schemaMod,
  __reportModel: __reportModelMod,
  __helpContent: __helpContentMod,
  __views: __viewsMod,
  __commands: __commandsMod,
  __storage: __storageMod,
  __platform: __platformMod,
  __icons: __iconsMod,
  __udfEditor: __udfEditorMod,
  __localAssistant: __localAssistantMod,
  __assistantTasks: __assistantTasksMod,
  __contextMenu: __contextMenuMod,
  __privacy: __privacyMod,
  __tabGuard: __tabGuardMod,
  __temelRapor: __temelRaporMod,
  console, document: documentStub, localStorage: localStorageStub,
  window: {}, navigator: {},
  getComputedStyle: () => ({ display: 'block', height: '0px', marginLeft: '0px', overflowX: 'visible' }),
  crypto: { subtle: { digest: async () => new ArrayBuffer(32) } },
  URL: { createObjectURL: () => 'blob:x', revokeObjectURL: noop },
  Blob, TextEncoder, TextDecoder, setTimeout, clearTimeout,
  indexedDB: { open: () => ({}) }, JSZip,
  DOMParser: class { parseFromString() { return { querySelector: () => null }; } },
  fetch: async (url) => {
    if (url.includes('BOS.udf')) {
      return { ok: true, blob: async () => fs.readFileSync(path.join(ROOT, 'templates/BOS.udf')) };
    }
    return { ok: false };
  },
};
sandbox.window = sandbox;
sandbox.__schema = __schemaMod;
sandbox.__views = __viewsMod;
sandbox.__commands = __commandsMod;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: 'app.js' });
sandbox.downloadBlob = (blob, name) => downloads.push({ blob, name });
sandbox.showToast = noop;

const { setCase, makeUdf, makeDocx, renderReport, letterPaperHtml, letterModel, annexDocumentCase, REPORT_TEXT, REPORT_TYPES, LEVELS_SCHEMA, physicalTutanakCase: T_physicalTutanakCase, buildDocumentsZip, udfCombinedBlob, APP_VERSION } = sandbox.__api;
// Bölüm başlıkları TEK KAYNAK: şema. Testte sabit başlık kopyası tutulmaz.
const SEC_TITLE = Object.fromEntries(__schemaMod.REPORT_SECTION_DEFS.map((d) => [d.key, d.title]));

// --- Çıktı metinlerini çıkar ----------------------------------------------
function htmlText(c) {
  setCase(c); renderReport();
  // v2.685 — Ekran-only uyarılar (zaman çakışması balonu) HTML çıktısına
  // GİRMEZ; yazdırmada gizlenir. Metin karşılaştırmasından da çıkarılır.
  const html = els.get('#reportPreview').innerHTML.replace(/<p[^>]*screen-only[^>]*>[\s\S]*?<\/p>/g, '');
  return html.replace(/<[^>]+>/g, '\n')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}
async function udfText(c) {
  downloads.length = 0; setCase(c); await makeUdf();
  const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const zip = await JSZip.loadAsync(buf);
  const xml = await zip.file('content.xml').async('string');
  return xml.match(/<!\[CDATA\[([\s\S]*?)\]\]>/)[1].replace(/\u200b/g, '');
}
async function udfTextLetter(c) {
  downloads.length = 0; setCase(c); await makeUdf({ letter: true });
  const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const zip = await JSZip.loadAsync(buf);
  const xml = await zip.file('content.xml').async('string');
  return xml.match(/<!\[CDATA\[([\s\S]*?)\]\]>/)[1].replace(/\u200b/g, '');
}
async function docxRawLetter(c) {
  downloads.length = 0; setCase(c); await makeDocx({ letter: true });
  const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const zip = await JSZip.loadAsync(buf);
  return zip.file('word/document.xml').async('string');
}
async function docxTextLetter(c) {
  downloads.length = 0; setCase(c); await makeDocx({ letter: true });
  const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const zip = await JSZip.loadAsync(buf);
  const xml = await zip.file('word/document.xml').async('string');
  return [...xml.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((m) => m[1]).join('\n')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}
// DOCX üst bilgisi (header1.xml) AYRI parçadır; belge başlığı orada yazar.
async function docxHeaderText(c) {
  downloads.length = 0; setCase(c); await makeDocx();
  const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const zip = await JSZip.loadAsync(buf);
  const xml = (await zip.file('word/header1.xml').async('string')) || '';
  return [...xml.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((m) => m[1]).join('\n')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}
// HAM çıktılar: sayfa kırılımı gibi YAPI ölçümleri metinden sayılamaz.
function htmlRaw(c) {
  setCase(c); renderReport();
  return els.get('#reportPreview').innerHTML;
}
async function docxRaw(c) {
  downloads.length = 0; setCase(c); await makeDocx();
  const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const zip = await JSZip.loadAsync(buf);
  return (await zip.file('word/document.xml').async('string')) || '';
}
async function udfRaw(c) {
  downloads.length = 0; setCase(c); await makeUdf();
  const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const zip = await JSZip.loadAsync(buf);
  return (await zip.file('content.xml').async('string')) || '';
}
async function docxEntries(c) {
  downloads.length = 0; setCase(c); await makeDocx();
  const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const zip = await JSZip.loadAsync(buf);
  return Object.keys(zip.files);
}
async function docxRawXml(c) {
  downloads.length = 0; setCase(c); await makeDocx();
  const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const zip = await JSZip.loadAsync(buf);
  return await zip.file('word/document.xml').async('string');
}
async function docxText(c) {
  const xml = await docxRawXml(c);
  // XML varlıkları çözülür: metin karşılaştırması ham kaçışla değil, okunan
  // metinle yapılır (HTML çıktısıyla aynı ölçüt).
  // `<w:t` önekı `<w:tblPr>`/`<w:tblW>`/`<w:tc>` gibi etiketleri de yakalıyordu
  // ve XML gövdesi metne sızıyordu (v2.281'de ölçüldü). Yalnız gerçek `w:t`.
  return [...xml.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)]
    .map((m) => m[1])
    .join('\n')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

// --- Test verisi -----------------------------------------------------------
const FRONT_PARTS_ALL_ON = {
  cover: {
    court: true, heading: true, fileNo: true, reportNo: true, subject: true, date: true,
    plaintiff: true, plaintiffCounsel: true, defendant: true, defendantCounsel: true,
    assignment: true, assignmentDate: true, assignmentDuration: true, inspectionDate: true,
    reportDate: true, expertName: true, expertTitle: true, registryNo: true, expertField: true
  },
  identity: {
    merci: true, fileNo: true, reportNo: true, subject: true, date: true, plaintiff: true,
    plaintiffCounsel: true, defendant: true, defendantCounsel: true, assignmentDate: true,
    assignmentDuration: true, earlyDelivery: true, inspectionDate: true, reportDate: true,
    expertName: true, expertTitle: true, registryNo: true, expertField: true, notes: true
  }
};
function baseCase(overrides = {}) {
  return {
    id: 'c1', name: 'test', reportType: 'hukuk',
    court: 'Antalya 4. Asliye Hukuk Mahkemesi', fileNo: '2026/214 E.',
    assignmentDate: '2026-01-01', dueDate: '2026-02-01', assignmentDurationDays: '30',
    plaintiff: 'Deniz Aras', plaintiffCounsel: 'Av. Ece', defendant: 'Mert Yalçın',
    defendantCounsel: '', subject: 'Depozito uyuşmazlığı', caseDate: '2025-12-01',
    inspectionDate: '2026-01-05', expertName: 'Örnek Bilirkişi', registryNo: 'R-1',
    expertField: '56.12', reportDate: '2026-02-10', assignmentScope: 'Kapsam',
    // İçerik testleri varsayılan kapak/künye seçimine bağlı kalmasın: fixture
    // tüm ön alanları AÇIK tutar. Varsayılanlar ayrı testte sınanır.
    report: { parts: { cover: { ...FRONT_PARTS_ALL_ON.cover }, identity: { ...FRONT_PARTS_ALL_ON.identity } } },
    questions: [], methodText: '', limitationsText: '', conclusionText: '',
    materials: [], synthetic: false, ...overrides,
  };
}
// v2.809/v2.810 — Konuşmacı hücresi birleştirme ve tur arka planı için ortak
// veri: 3 satırlık S1 turu (ortada belirsiz okuma), tek satır S2, atanmamış satır.
function speakerSpanCase(report = {}) {
  return __schemaMod.normalizeCase({
    ...baseCase(),
    report: { ...baseCase().report, ...report },
    materials: [{
      id: 'mspan', name: 'span.wav', type: 'audio/wav', size: 1000, duration: 10,
      sha256: 'e'.repeat(64), tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000 },
      speakers: [
        { id: 'sp1', code: 'S1', name: 'Ağabey' },
        { id: 'sp2', code: 'S2', name: 'Sena' }
      ],
      segments: [
        { id: 'sg1', start: '00:00:00.000', end: '00:00:02.000', speakerId: 'sp1', speaker: 'Ağabey', text: 'Birinci cümle.', review: 'approved' },
        { id: 'sg2', start: '00:00:02.000', end: '00:00:04.000', speakerId: 'sp1', speaker: 'Ağabey', text: 'İkinci cümle.', review: 'ambiguous', reading1: 'günümüz', reading2: 'gündüz' },
        { id: 'sg3', start: '00:00:04.000', end: '00:00:06.000', speakerId: 'sp1', speaker: 'Ağabey', text: 'Üçüncü cümle.', review: 'approved' },
        { id: 'sg4', start: '00:00:06.000', end: '00:00:08.000', speakerId: 'sp2', speaker: 'Sena', text: 'Dördüncü cümle.', review: 'approved' },
        { id: 'sg5', start: '00:00:08.000', end: '00:00:10.000', text: 'Beşinci cümle.', review: 'approved' }
      ],
      log: []
    }]
  });
}
const RECORD_SECTIONS = { handoverRecord: true, fileInventory: true, custodyLog: true, notationKey: true, legalBasis: true };
const withMaterial = (extra = {}) => baseCase({
  materials: [{
    id: 'm1', name: 'a.wav', type: 'audio/wav', size: 1000, duration: 12.5,
    sha256: 'abc123', tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000, bitDepth: 16 },
    segments: [{ start: '00:00:00', end: '00:00:05', speaker: 'K', text: 'merhaba', review: 'onaylandi' }],
    log: [], ...extra,
  }],
});

// --- Kontroller ------------------------------------------------------------
// Her kontrol: aynı metin üç çıktıda da bulunmalı.
let failures = 0;
function check(label, ok, detail = '') {
  if (!ok) failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${detail ? '  → ' + detail : ''}`);
}
function checkShared(label, text, H, U, D) {
  // v2.947 — HTML metni etiket sınırlarında satır sonu üretir (<b>etiket:</b> metin).
  // Karşılaştırma boşluk duyarsızdır; üç çıktı aynı OKUNAN metni vermelidir.
  const flat = (t) => t.replace(/\s+/g, ' ');
  const needle = flat(text);
  const h = flat(H).includes(needle), u = flat(U).includes(needle), d = flat(D).includes(needle);
  check(`${label} (H:${h} U:${u} D:${d})`, h && u && d,
    h && u && d ? '' : 'üç çıktıda da bulunmalı');
}

console.log('== Rapor tutarlılık kontrolü ==\n');

// Senaryo 1: kayıt var (segmentli), iki uyarı da var
{
  const c = withMaterial({ hallucinationWarning: 'Dolgu ifadesi üretildi.', languageWarning: 'Dil tutarsızlığı.' });
  c.report = c.report || {};
  c.report.sections = { ...(c.report.sections || {}), summary: true };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('[Senaryo 1] kayıt var, uyarılar var');
  // v2.411: ayrı kapak başlık bloğu YOK; künye ilk bölüm. T.C./aile/uzmanlık
  // satırı basılmaz, künye bilgileri korunur.
  check('kapak başlık bloğu yok (H)', !H.includes('T.C.'), true);
  check('kapak başlık bloğu yok (U)', !U.includes('T.C.'), true);
  check('kapak başlık bloğu yok (D)', !D.includes('T.C.'), true);
  checkShared('5.1 bölüm etiketi', REPORT_TEXT.segmentCountLabel, H, U, D);
  checkShared('envanter notu', REPORT_TEXT.inventoryNote, H, U, D);
  checkShared('envanter başlığı', REPORT_TEXT.inventoryHeaders[0], H, U, D);
  checkShared('segment başlığı', REPORT_TEXT.segmentHeadersObs[0], H, U, D);
  checkShared('çözümleme uyarısı etiketi', REPORT_TEXT.evidenceWarningPrefix, H, U, D);
  checkShared('kontrol uyarısı etiketi', REPORT_TEXT.languageWarningPrefix, H, U, D);
  checkShared('gözlem sütunu başlığı', REPORT_TEXT.segmentHeadersObs[4], H, U, D);
  // v2.422 — rapor künyesi ve onay özeti üç çıktıda aynı.
  checkShared('rapor künyesi dosya no', '2026/214 E.', H, U, D);
  checkShared('rapor künyesi taraf', 'Deniz Aras', H, U, D);
  checkShared('onay özeti', 'İnceleme durumu (', H, U, D);
  // v2.753 — Rapor özeti üç çıktıda aynı; yöntem/sınırlılık/sonuç metni değil.
  checkShared('rapor özeti başlığı', 'RAPOR ÖZETİ', H, U, D);
  checkShared('rapor özeti kanaat notu', REPORT_TEXT.summaryNote, H, U, D);
  // v2.945 — Özet düz Türkçe: bölüm açıklaması ve onay cümlesi üç çıktıda aynı.
  checkShared('rapor özeti bölüm açıklaması', 'Bölüm, kaydın bir zaman aralığıdır', H, U, D);
  checkShared('rapor özeti onay cümlesi', 'ses kaydıyla karşılaştırarak onaylamıştır', H, U, D);
  // v2.947 — Görevlendirme etiketi cümleye gömülü değil; üç çıktıda aynı metin.
  checkShared('görevlendirme etiketli cümle', 'Görevlendirme: 01.01.2026 tarihli yazı ile yapılmıştır.', H, U, D);
  // v2.948 — Soru yoksa incelemenin dayanağı da yazılır (üç çıktıda aynı).
  checkShared(
    'soru yok: kapsam cümlesi',
    'İnceleme, görevlendirme yazısında belirtilen konu ve kapsam esas alınarak yapılmıştır.',
    H,
    U,
    D
  );
  check('görevlendirme etiketi HTML\u2019de kalın', /<b>Görevlendirme:<\/b>/.test(htmlRaw(c)), '');
}

// Senaryo 1a (v2.946): VARSAYILAN parça ayarında UDF de tarihlidir.
// Ölçüldü: rapor tarihi künyede kapalıyken UDF'te tarih hiç geçmiyordu
// (content.xml'de 0 kez); DOCX/HTML alt bilgide yazıyordu. UDF alt bilgi
// taşımadığı için tarih künyeden gelmek zorundadır.
{
  const c = baseCase({
    report: { parts: {} },
    assignment: { date: '2026-01-01', durationDays: 30, dueDate: '2026-02-01' }
  });
  c.report.sections = { ...(c.report.sections || {}), identity: true };
  const U = await udfText(c);
  const H = htmlText(c);
  check('varsayılan UDF: rapor tarihi yazılır', U.includes('RAPOR TARİHİ') && U.includes('10.02.2026'), '');
  check('varsayılan UDF: son teslim tarihi yazılır', U.includes('SON TESLİM TARİHİ') && U.includes('01.02.2026'), '');
  check('varsayılan UDF: teslim durumu sade', U.includes('TESLİM DURUMU') && U.includes('Süresinden 9 gün sonra'), '');
  check('varsayılan HTML: rapor tarihi künyede', H.includes('RAPOR TARİHİ'), '');
}

// Senaryo 1b: okunamayan (boş olmayan) dosya — rapor dili resmî, "henüz" yok.
{
  const c = withMaterial({
    segments: [],
    status: 'error',
    statusNote: 'cozumleme-hatasi',
    warningKind: 'decode',
    hallucinationWarning: 'Çözümleme sırasında hata oluştu: ses verisi çözümlenemedi.'
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('\n[Senaryo 1b] okunamayan dosya');
  checkShared('okunamayan dosya notu', REPORT_TEXT.decodeFailedNote, H, U, D);
  check('okunamayan dosyada "henüz" yok', !/henüz deşifre metni/.test(H + U + D), true);
  check('okunamayan dosyada teknik hata cümlesi yok', !/Çözümleme sırasında hata oluştu|Unable to decode/.test(H + U + D), true);
  checkShared('değerlendirme notu etiketi', REPORT_TEXT.evidenceWarningPrefix, H, U, D);
}

// Senaryo 1c: kayıt kayıt bulgu parçası (v2.754)
{
  const c = withMaterial();
  c.materials[0].segments[0].text = 'BİRİNCİ KAYIT METNİ';
  const m2 = JSON.parse(JSON.stringify(c.materials[0]));
  m2.id = 'm2';
  m2.name = 'b.wav';
  m2.segments = [{ ...c.materials[0].segments[0], id: 'sg2', text: 'İKİNCİ KAYIT METNİ' }];
  c.materials.push(m2);
  c.report.sections = { ...(c.report.sections || {}), readingText: false };
  c.report.recordParts = { m2: { transcript: false } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('\n[Senaryo 1c] kayıt kayıt bulgu parçası');
  checkShared('kayıt 1 deşifresi görünür', 'BİRİNCİ KAYIT METNİ', H, U, D);
  check('kayıt 2 deşifresi gizli (H)', !H.includes('İKİNCİ KAYIT METNİ'), true);
  check('kayıt 2 deşifresi gizli (U)', !U.includes('İKİNCİ KAYIT METNİ'), true);
  check('kayıt 2 deşifresi gizli (D)', !D.includes('İKİNCİ KAYIT METNİ'), true);
}

// Senaryo 1d: kayıt özel parça başlığı (v2.755)
{
  const c = withMaterial();
  c.materials[0].segments[0].text = 'BİRİNCİ KAYIT METNİ';
  const m2 = JSON.parse(JSON.stringify(c.materials[0]));
  m2.id = 'm2';
  m2.name = 'b.wav';
  m2.segments = [{ ...c.materials[0].segments[0], id: 'sg2', text: 'İKİNCİ KAYIT METNİ' }];
  c.materials.push(m2);
  c.report.sections = { ...(c.report.sections || {}), readingText: false };
  c.report.recordPartTitles = { m2: { transcript: 'İKİNCİ KAYIT DEŞİFRESİ' } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('\n[Senaryo 1d] kayıt özel parça başlığı');
  checkShared('kayıt özel başlığı üç çıktıda', 'İKİNCİ KAYIT DEŞİFRESİ', H, U, D);
}

// Senaryo 1d2: Bulgular kişi anahtarı + kayıt kontrol özeti (v2.756)
{
  const c = withMaterial();
  c.speakers = [{ id: 'p1', code: 'K1', label: 'Kiracı', courtCode: 'A' }];
  c.materials[0].speakers = [{ id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', personId: 'p1' }];
  c.materials[0].segments[0].speaker = 'Kiracı';
  c.report.parts = { ...(c.report.parts || {}), findings: { speakerKey: true, recordStatus: true } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('\n[Senaryo 1d2] Bulgular kişi anahtarı + kayıt özeti');
  checkShared('bulgular kişi anahtarı', 'Dosya geneli kişi anahtarı', H, U, D);
  checkShared('bulgular kayıt özeti', 'Bu kayıtta 1 bölüm bulunmaktadır.', H, U, D);
  // v2.763 — Rapor metni uygulama/ayar dili taşımaz.
  check(
    'rapor metni uygulama dili taşımaz',
    !/(bölüm ayarlarından|sekmesinden|düğmesine|panelinden)/.test(H + U + D)
  );

  // v2.765 — Kişi anahtarı BAĞIMSIZ ana parça: giriş kapalıyken de çizilir,
  // sırası üst düzey parça sırasından gelir.
  const c2 = withMaterial();
  c2.speakers = [{ id: 'p1', code: 'K1', label: 'Kiracı', courtCode: 'A' }];
  c2.materials[0].speakers = [{ id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', personId: 'p1' }];
  c2.materials[0].segments[0].speaker = 'Kiracı';
  c2.report.parts = { ...(c2.report.parts || {}), findings: { intro: false, speakerKey: true, records: true } };
  const H2 = htmlText(c2), U2 = await udfText(c2), D2 = await docxText(c2);
  checkShared('giriş kapalı kişi anahtarı görünür', 'Dosya geneli kişi anahtarı', H2, U2, D2);

  const c3 = withMaterial();
  c3.speakers = [{ id: 'p1', code: 'K1', label: 'Kiracı', courtCode: 'A' }];
  c3.materials[0].speakers = [{ id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', personId: 'p1' }];
  c3.materials[0].segments[0].speaker = 'Kiracı';
  c3.report.parts = { ...(c3.report.parts || {}), findings: { intro: true, speakerKey: true, records: true } };
  c3.report.partOrder = { ...(c3.report.partOrder || {}), findings: ['speakerKey', 'intro', 'records', 'unanalyzed'] };
  const H3 = htmlText(c3);
  check(
    'kişi anahtarı girişten önce sıralanır',
    H3.indexOf('Dosya geneli kişi anahtarı') >= 0 &&
      H3.indexOf('Dosya geneli kişi anahtarı') < H3.indexOf('Ses kayıtlarının çözümlenmesi')
  );
}

// Senaryo 1d3: Bulgular kayıt numarası + kayıt düzeyi görünürlük (v2.759)
{
  const c = withMaterial();
  c.materials = [
    { ...c.materials[0], id: 'm0', name: 'bos.wav', size: 0, sizeBytes: 0, segments: [] },
    { ...c.materials[0], id: 'm1', name: 'dolu.wav' }
  ];
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('\n[Senaryo 1d3] Bulgular kayıt numarası + gizli kayıt');
  checkShared('0 bayt kayıt numara boşluğu bırakmaz', '.1.1. KAYIT-02', H, U, D);
  check('boş kayıt başlığı yok (H)', !H.includes('.1.1. KAYIT-01') && !H.includes('.1.2. KAYIT-01'), true);

  const c2 = withMaterial();
  c2.materials = [
    { ...c2.materials[0], id: 'm1', name: 'a.wav' },
    { ...c2.materials[0], id: 'm2', name: 'b.wav' }
  ];
  c2.report.recordHidden = { m1: true };
  const H2 = htmlText(c2), U2 = await udfText(c2), D2 = await docxText(c2);
  checkShared('gizli kayıt çizilmez', '.1.1. KAYIT-02', H2, U2, D2);
  check('gizli kayıt başlığı yok (H)', !H2.includes('.1.1. KAYIT-01') && !H2.includes('.1.2. KAYIT-01'), true);

  const c3 = withMaterial();
  c3.report.parts = {
    ...(c3.report.parts || {}),
    findings: { intro: true, records: true, unanalyzed: true, recordStatus: false, recordMeta: false, recordSpeakers: false, timeline: false, warnings: false, transcript: false }
  };
  const H3 = htmlText(c3);
  check('parçalar kapalıyken boş kayıt başlığı yok', !H3.includes('.1.1. KAYIT-01'), true);

  const c4 = withMaterial();
  c4.report.columns = { segments: { segmentNo: true } };
  const H4 = htmlText(c4), U4 = await udfText(c4), D4 = await docxText(c4);
  checkShared('bölüm no biçimi B001', 'B001', H4, U4, D4);
  checkShared('bulgular kısa zaman', '00:00.000 – 00:05.000', H4, U4, D4);

  const cp = withMaterial();
  cp.materials[0].segments[0].review = 'pending';
  const Hp = htmlText(cp), Up = await udfText(cp), Dp = await docxText(cp);
  check(
    'bekleyen bölüm rapora ara durum yazmaz',
    !/(inceleme beklemektedir|yeniden dinlenmesi gerekmektedir|otomatik çözümleme taslağı)/.test(Hp + Up + Dp)
  );
}

// Senaryo 1e: UDF aralık/punto resmî şablonla ve DOCX ile hizalı.
{
  const c = withMaterial();
  const U = await udfRaw(c);
  const D = await docxRaw(c);
  console.log('\n[Senaryo 1e] UDF tipografi hizası');
  check('UDF resmî satır aralığı 0.08', /LineSpacing="0\.08"/.test(U) && !/LineSpacing="1\.(15|05)"/.test(U));
  check('UDF resmî aralık özniteliği', /SpaceAbove=/.test(U) && /SpaceBelow=/.test(U) && !/SpaceBefore=/.test(U) && !/SpaceAfter=/.test(U));
  const h = U.match(/<paragraph[^>]*LineSpacing="0\.08"[^>]*><content[^>]*size="([^"]+)"/);
  check('UDF bölüm başlığı 12 pt', h && Number(h[1]) === 12, h ? h[1] : 'bulunamadı');
  check('DOCX bölüm başlığı 12 pt', /w:sz w:val="24"/.test(D));
  check('UDF tablo hücresi 9 pt', /size="9"/.test(U));
}

// Senaryo 1d: aynı SHA-256 taşıyan iki dosya — mükerrer tablosu üç çıktıda.
{
  const c = withMaterial();
  c.materials[0].sha256 = 'a'.repeat(64);
  const dup = {
    ...c.materials[0],
    id: 'm2',
    name: 'b.wav',
    duplicateOf: 'm1',
    duplicateNote: 'Aynı SHA-256'
  };
  c.materials.push(dup);
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('\n[Senaryo 1d] mükerrer kayıt');
  checkShared('mükerrer başlığı', REPORT_TEXT.duplicatesHeading, H, U, D);
  checkShared('mükerrer grup başlığı', 'G1 – Mükerrer Grup 1', H, U, D);
  checkShared('mükerrer dayanağı', 'Birebir aynı · kendi bölümleri var (rapora tekrarlanmaz)', H, U, D);
  checkShared('mükerrer birincil kaydı', 'KAYIT-01', H, U, D);
  checkShared('mükerrer rol sütunu', 'ROL', H, U, D);
  checkShared('mükerrer birincil rolü', 'Birincil kayıt', H, U, D);
  checkShared('mükerrer ek kopya rolü', 'Ek kopya 1', H, U, D);
  checkShared('mükerrer özeti', '1 mükerrer grup · 1 ek kopya dosya · 1 tekil içerik', H, U, D);
  checkShared('mükerrer teknik başlık', 'Teknik açıklama', H, U, D);
  checkShared('mükerrer teknik açıklama', REPORT_TEXT.duplicatesTechnical[0], H, U, D);
  checkShared('mükerrer notu', REPORT_TEXT.duplicatesNote, H, U, D);
}

// Senaryo 1e (v2.635): 56.12 TAM ADI raporda TEK kez — künye alanı dışında
// yalnız hukuki dayanakta. Görevlendirme notu kodu tekrarlamaz.
{
  console.log('\n[Senaryo 1e] 56.12 tam adı tek kez');
  const c = withMaterial();
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  const re = /56\.12 \(Ses Kayıtlarının Metin Haline Dönüştürülmesi\) uzmanlık alanı kapsamında/g;
  const n = (t) => (t.match(re) || []).length;
  check('56.12 tam adı raporda tek kez', n(H) === 1 && n(U) === 1 && n(D) === 1, `${n(H)}/${n(U)}/${n(D)}`);
}

// Senaryo 1c: 0 bayt dosya — tek resmî cümle; decode uyarısı tekrarlanmaz.
{
  const c = withMaterial({
    size: 0,
    duration: 0,
    segments: [],
    status: 'error',
    statusNote: 'cozumleme-hatasi',
    warningKind: 'decode',
    hallucinationWarning: 'Çözümleme sırasında hata oluştu: ses verisi çözümlenemedi.'
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('\n[Senaryo 1c] 0 bayt dosya');
  checkShared('0 bayt dosya notu', REPORT_TEXT.emptyRecordNote, H, U, D);
  check(
    '0 bayt dosyada decode notu tekrarlanmaz',
    !H.includes(REPORT_TEXT.decodeFailedNote) && !U.includes(REPORT_TEXT.decodeFailedNote) && !D.includes(REPORT_TEXT.decodeFailedNote),
    true
  );
  checkShared('0 bayt biçim belirlenemedi', REPORT_TEXT.formatUnread, H, U, D);
}

// Senaryo 1d: dijital ortam özeti Dosya teknik envanteri bölümünde (v2.478).
{
  const c = withMaterial();
  c.disks = [{
    id: 'dk1',
    device: { model: 'Kingston DataTraveler' },
    files: [
      { name: 'a.wav', role: 'audio', sizeBytes: 1000, materialId: 'm1' },
      { name: 'bilgi.txt', role: 'other', sizeBytes: 10 }
    ]
  }];
  c.physicalFile = { handover: { delivered: true }, items: [{ id: 'pf1', type: 'usb', label: 'DT-1', diskId: 'dk1' }] };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('\n[Senaryo 1d] dijital ortam özeti');
  checkShared('dijital ortam başlığı', REPORT_TEXT.diskSummaryHeading, H, U, D);
  checkShared('dijital ortam sütunu', REPORT_TEXT.diskSummaryHeaders[0], H, U, D);
  checkShared('dijital ortam tür sütunu', 'TÜR', H, U, D);
  checkShared('dijital ortam model sütunu', 'ÜRETİCİ / MODEL', H, U, D);
  checkShared('dijital ortam seri sütunu', 'SERİ NO', H, U, D);
  checkShared('dijital ortam fizikî kalem bağı', 'fizikî kalem 1', H, U, D);
  checkShared('dijital ortam notu', REPORT_TEXT.diskSummaryNote, H, U, D);
  checkShared('envanter özeti başlığı', 'Envanter özeti', H, U, D);
  checkShared('envanter özeti toplam dosya', 'Toplam dosya', H, U, D);
  checkShared('envanter özeti mükerrer atfı', 'Mükerrer dosya değerlendirmesi ayrı bölümde yapılır', H, U, D);
  checkShared('ağaç envanter numarası', '#001', H, U, D);
  checkShared('ağaç notu', REPORT_TEXT.inventoryTreeNote, H, U, D);
  check('maddi unsurlarda edinim tekrarı yok', !H.includes('→ edinim') && !U.includes('→ edinim') && !D.includes('→ edinim'), true);

  const noSum = __schemaMod.normalizeCase({
    ...c,
    report: {
      ...c.report,
      parts: {
        ...((c.report && c.report.parts) || {}),
        fileInventory: {
          ...(((c.report && c.report.parts) || {}).fileInventory || {}),
          summary: false
        }
      }
    }
  });
  const HS = htmlText(noSum), US = await udfText(noSum), DS = await docxText(noSum);
  check('envanter özeti kapatılınca başlık yok', !(HS + US + DS).includes('Envanter özeti'), '');
}

// Senaryo 2: malzeme yok, soru yok, mahkeme adı boş
{
  const c = baseCase({ court: '' });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  console.log('\n[Senaryo 2] malzeme yok, soru yok, mahkeme boş');
  checkShared('malzeme yok metni', REPORT_TEXT.noMaterials, H, U, D);
  // v2.261: soru yoksa "Cevaplar" bölümü HİÇ çizilmez (boş başlık/fallback yok).
  check(
    'soru yokken cevaplar bölümü çizilmez',
    !H.includes(SEC_TITLE.answers) && !U.includes(SEC_TITLE.answers) && !D.includes(SEC_TITLE.answers)
  );
  // Soru fallback metni artık mercie göre üretilir (mahkeme/savcılık/icra).
  // hukuk türünde "Mahkemece bilirkişiye yöneltilen sorular…" beklenir.
  checkShared('bölüm 2 soru fallback', REPORT_TEXT.noQuestionsText, H, U, D);
}

// Senaryo 4: üretilen belgelerin yapısal geçerliliği
console.log('\n[Senaryo 4] belge yapısı');
{
  const c = withMaterial();
  downloads.length = 0; setCase(c); await makeUdf();
  const ub = Buffer.from(await downloads[0].blob.arrayBuffer());
  const uz = await JSZip.loadAsync(ub);
  const ux = await uz.file('content.xml').async('string');
  check('UDF content.xml üretildi', !!ux);
  const refs = [...ux.matchAll(/<content startOffset="(\d+)" length="(\d+)"/g)];
  const cdata = ux.match(/<!\[CDATA\[([\s\S]*?)\]\]>/)[1];
  const overflow = refs.filter(([, so, ln]) => Number(so) + Number(ln) > cdata.length + 1);
  check(`UDF referans taşması yok (${refs.length} referans)`, overflow.length === 0,
    overflow.length ? `${overflow.length} taşma` : '');
  // Kaba XML denetimi: etiketler dengeli mi
  const opens = (ux.match(/<paragraph/g) || []).length;
  const closes = (ux.match(/<\/paragraph>/g) || []).length;
  check('UDF paragraph etiketleri dengeli', opens === closes, `${opens}/${closes}`);

  downloads.length = 0; setCase(c); await makeDocx();
  const db = Buffer.from(await downloads[0].blob.arrayBuffer());
  const dz = await JSZip.loadAsync(db);
  check('DOCX document.xml üretildi', !!dz.file('word/document.xml'));
  check('DOCX styles.xml üretildi', !!dz.file('word/styles.xml'));
}

// Senaryo 5: kaynak düzeyinde sapma denetimi.
// Oluşturucu fonksiyonlarının gövdelerinde, REPORT_TEXT'te tanımlı bir metnin
// sabit kopyası bulunmamalıdır. Bu, ileride birinin metni tekrar sabit
// yazmasını yakalar.
console.log('\n[Senaryo 5] kaynakta sabit kopya denetimi');
{
  const src = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  // Biçimlendirmeye dayanıklı marker arama: sabit marker'lar boşluk farkına
  // duyarsızdır. Böylece kaynak yeniden biçimlendirilse bile (ör. "(){ " →
  // "() {") bu denetim sessizce boşa düşmez.
  function findMarker(marker, from = 0) {
    // Boşluklara ve süslü parantez öncesi boşluğa toleranslı desen: kaynak
    // yeniden biçimlendirilse bile ("(){ " → "() {") marker bulunur.
    const pattern = marker
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/\\\{/g, '\\s*\\{')
      .replace(/ /g, '\\s+');
    const m = new RegExp(pattern).exec(src.slice(from));
    return m ? from + m.index : -1;
  }
  function body(startMarker, endMarker) {
    const i = findMarker(startMarker);
    const j = i >= 0 ? findMarker(endMarker, i + startMarker.length) : -1;
    return i >= 0 && j > i ? src.slice(i, j) : '';
  }
  const renderers = {
    'HTML önizleme': body('function renderReport(){', 'function xesc'),
    DOCX: body('function docxXml', 'async function makeDocx'),
    UDF: body('async function makeUdf', 'async function exportProject'),
  };
  // Uzun ve ayırt edici metinler: sabit geçmesi kesin bir sapma işaretidir.
  const distinctive = [
    'inventoryNote',
    'defaultScope', 'attachmentsText', 'defaultLimitations', 'defaultConclusion',
    'warnMissingFields', 'warnHallucination', 'segmentCountLabel', 'noMaterials',
    'readingIntro',
  ];
  let leaks = 0;
  for (const [name, text] of Object.entries(renderers)) {
    for (const key of distinctive) {
      const value = REPORT_TEXT[key];
      if (typeof value !== 'string' || value.length < 12) continue;
      if (text.includes(value)) {
        leaks++;
        check(`${name} içinde '${key}' sabit yazılmış`, false, value.slice(0, 45));
      }
    }
  }
  check(`oluşturucularda sabit kopya yok (${leaks} sızıntı)`, leaks === 0);
}

// Senaryo 6: gözlem işaretleri ve kanal bilgisi rapora yansıyor mu
console.log('\n[Senaryo 6] gözlem ve kanal bilgisi');
{
  const c = withMaterial({ channelMode: 'left' });
  c.materials[0].tech.channels = 2;
  // v2.203: yeni telefon/sessizlik işaretleri + bilinmeyen (ileri sürüm) anahtar.
  c.materials[0].segments[0].obs = {
    noise: true,
    overlap: true,
    phone: true,
    noSpeech: true,
    futureFlag: true
  };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('gürültü etiketi', REPORT_TEXT.obsLabels.noise, H, U, D);
  checkShared('üst üste konuşma etiketi', REPORT_TEXT.obsLabels.overlap, H, U, D);
  checkShared('telefon etiketi', REPORT_TEXT.obsLabels.phone, H, U, D);
  checkShared('sessizlik etiketi', REPORT_TEXT.obsLabels.noSpeech, H, U, D);
  // Bilinmeyen ileri anahtar kayıtta korunur ama rapora BASILMAZ (v2.203).
  check('bilinmeyen gözlem anahtarı rapora basılmaz', ![H, U, D].some((t) => String(t).includes('futureFlag')));
}

// Senaryo 8: kayıt kökeni tablosu rapora yansıyor mu
console.log('\n[Senaryo 8] kayıt kökeni');
{
  const c = withMaterial();
  c.materials[0].origin = { mediumType: 'USB flaş bellek', mediumLabel: 'FLASH-1', deliveredBy: 'Ahmet Yılmaz', deliveredAt: '2026-03-12', deviceInfo: 'cep telefonu' };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('köken başlığı', SEC_TITLE.origin, H, U, D);
  checkShared('ortam etiketi değeri', 'FLASH-1', H, U, D);
}

// Senaryo 9: seviye ölçümü — yalnızca ölçülmüş kayıt rapora girer.
console.log('\n[Senaryo 9] seviye ölçümü');
{
  // Ölçüm yapılmamışsa bölüm hiç görünmemeli (yapılmayan ölçüm yazılmaz).
  const c0 = withMaterial();
  const H0 = htmlText(c0), U0 = await udfText(c0), D0 = await docxText(c0);
  check(
    'ölçüm yokken seviye bölümü yok',
    !H0.includes(SEC_TITLE.levels) && !U0.includes(SEC_TITLE.levels) && !D0.includes(SEC_TITLE.levels)
  );

  const c = withMaterial();
  c.materials[0].levels = {
    ok: true, schema: LEVELS_SCHEMA, peakDb: -3.2, rmsDb: -18.4, clippedRatio: 0.0004,
    clippedSamples: 4, noiseFloorDb: -61.5, noiseFloor: 0.00084, snrDb: 43.1,
    at: '2026-02-01T10:00:00.000Z'
  };
  // v2.769 — seviye bölümü varsayılan kapalı; bu senaryo tabloyu sınar.
  c.report = { ...(c.report || {}), sections: { ...((c.report && c.report.sections) || {}), levels: true } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('seviye başlığı', SEC_TITLE.levels, H, U, D);
  checkShared('tepe düzeyi değeri', '-3,2', H, U, D);
  checkShared('RMS düzeyi değeri', '-18,4', H, U, D);
  checkShared('SNR değeri', '43,1 dB', H, U, D);
}

// Senaryo 10: rapor bilirkişi adına yazılır; uygulamanın adı geçmez.
console.log('\n[Senaryo 10] çıktıda uygulama kimliği yok');
{
  const c = withMaterial({ levels: undefined });
  c.materials[0].levels = { ok: true, schema: LEVELS_SCHEMA, peakDb: -3, rmsDb: -18, clippedRatio: 0, clippedSamples: 0, noiseFloorDb: -60, noiseFloor: 0.001, snrDb: 40 };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  for (const [name, text] of [['HTML', H], ['UDF', U], ['DOCX', D]]) {
    check(`${name} çıktısında "AKİS" geçmez`, !/AKİS/i.test(text));
    check(`${name} çıktısında "uygulama" geçmez`, !/uygulama/i.test(text));
    check(`${name} çıktısında "tarayıcı" geçmez`, !/tarayıcı/i.test(text));
  }
  // UDF iç XML'inde de araç markası kalmamalı (tablo adları dahil).
  downloads.length = 0; setCase(c); await makeUdf();
  const uz = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const ux = await uz.file('content.xml').async('string');
  check('UDF XML içinde "Akis" geçmez', !/Akis/i.test(ux));
}

// Senaryo 11: dosya YAPISI geçerli mi (v2.85).
// v2.85 öncesinde testler yalnız METNE bakıyordu; bozuk ZIP, eksik parça,
// dengelenmemiş XML etiketi ve kaçırılmamış karakter görülmüyordu.
// Kullanıcı bu belgeyi mahkemeye gönderiyor: dosya AÇILMALI.
console.log('\n[Senaryo 11] dosya yapısı ve kaçış denetimi');
{
  const c = withMaterial({});
  // Özel karakterli metin: kaçış hatalarını yakalar.
  const OZEL = 'Açılı <parantez> & "tırnak" %12,5 — şğüıöçİĞÜŞÖÇ';
  c.materials[0].segments[0].text = OZEL;
  c.subject = 'Konu <>&" testi';
  c.methodText = 'Yöntem <>&" metni';

  // --- UDF yapısı
  downloads.length = 0; setCase(c); await makeUdf();
  const uBuf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const uZip = await JSZip.loadAsync(uBuf);
  const uNames = Object.keys(uZip.files);
  check('UDF ZIP açılıyor', uNames.length > 0, `${uNames.length} dosya`);
  check('UDF content.xml içeriyor', uNames.includes('content.xml'));
  const ux = await uZip.file('content.xml').async('string');
  check('UDF <template> korunmuş', /<template\s/.test(ux));
  check('UDF <styles> korunmuş', /<styles>/.test(ux));
  check('UDF <properties> korunmuş', /<properties>/.test(ux));
  check('UDF format_id korunmuş', /format_id="/.test(ux));
  // UDF mimarisi: metin <content> CDATA içinde, <elements> yalnız offset taşır.
  const uContent = (ux.match(/<content><!\[CDATA\[([\s\S]*?)\]\]><\/content>/) || [])[1] || '';
  check('UDF metin CDATA içinde', uContent.length > 100, `${uContent.length} karakter`);
  // UDF tablosu uzun kelimeleri \u200B (görünmez kırma) ile böler; bu
  // taşmayı önleyen KASITLI bir davranış. Karşılaştırma öncesi temizlenir.
  const uClean = uContent.replace(/\u200B/g, '');
  check('UDF bölüm metnini içeriyor', uClean.includes('parantez'), uContent.slice(0, 80).replace(/\n/g, ' '));
  check('UDF Türkçe karakterler korunmuş', uClean.includes('şğüıöçİĞÜŞÖÇ'));
  check('UDF özel karakterler kaçırılmamış (CDATA)', uClean.includes('<parantez>') && uClean.includes('&'));
  // CDATA dışındaki XML kaçışlı olmalı.
  const uOutside = ux.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');
  const uBad = uOutside.replace(/&amp;|&lt;|&gt;|&quot;|&apos;|&#\d+;/g, '');
  check('UDF CDATA dışı kaçış doğru', !/&/.test(uBad), '');

  // --- DOCX yapısı
  downloads.length = 0; setCase(c); await makeDocx();
  const dBuf = Buffer.from(await downloads[0].blob.arrayBuffer());
  const dZip = await JSZip.loadAsync(dBuf);
  const dNames = Object.keys(dZip.files);
  check('DOCX ZIP açılıyor', dNames.length > 0, `${dNames.length} dosya`);
  check('DOCX [Content_Types].xml var', dNames.includes('[Content_Types].xml'));
  check('DOCX word/document.xml var', dNames.includes('word/document.xml'));
  const dx = await dZip.file('word/document.xml').async('string');
  check('DOCX Türkçe karakterler korunmuş', dx.includes('şğüıöçİĞÜŞÖÇ'));
  const dOpen = (dx.match(/<w:p[ >]/g) || []).length;
  const dClose = (dx.match(/<\/w:p>/g) || []).length;
  check('DOCX paragraf etiketleri dengeli', dOpen === dClose, `aç ${dOpen} / kapa ${dClose}`);
  const dUnescaped = dx.replace(/&amp;|&lt;|&gt;|&quot;|&apos;|&#\d+;/g, '');
  check('DOCX kaçırılmamış & yok', !/&/.test(dUnescaped));

  // --- Konuşmacı kodu üç çıktıda da görünmeli (v2.85 name/label hatası).
  const c2 = withMaterial({});
  c2.materials[0].speakers = [{ id: 'sp1', code: 'S1', label: 'Kiracı', name: 'Kiracı', role: 'complainant' }];
  c2.materials[0].segments[0].speaker = 'Kiracı';
  const H2 = htmlText(c2), U2 = await udfText(c2), D2 = await docxText(c2);
  check('HTML çıktısında konuşmacı kodu S1 var', H2.includes('S1'), '');
  check('UDF çıktısında konuşmacı kodu S1 var', U2.includes('S1'), '');
  check('DOCX çıktısında konuşmacı kodu S1 var', D2.includes('S1'), '');
}

// Senaryo 12: okuma metni (v2.202) — üç çıktı AYNI metni üretmeli, kanıt
// tablosu DEĞİŞMEMELİ.
console.log('\n[Senaryo 12] okuma metni (v2.202)');
{
  const c = withMaterial();
  c.materials[0].segments = [
    { start: '00:00:00', end: '00:00:05', speaker: 'K', text: 'merhaba', review: 'onaylandi' },
    { start: '00:00:05', end: '00:00:10', speaker: 'K', text: 'dünya', review: 'onaylandi' },
    { start: '00:00:10', end: '00:00:15', speaker: 'E', text: 'evet', review: 'onaylandi' }
  ];
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('okuma metni başlığı', SEC_TITLE.readingText, H, U, D);
  checkShared('okuma metni açıklaması', REPORT_TEXT.readingIntro, H, U, D);
  checkShared('okuma metni grup metni', 'merhaba dünya', H, U, D);
  checkShared('okuma metni bölüm sayısı', '2 bölüm', H, U, D);
  // Kanıt tablosu DEĞİŞMEDİ: ayrıntılı tablo başlığı duruyor.
  checkShared('kanıt tablosu başlığı korunur', REPORT_TEXT.segmentHeadersObs[0], H, U, D);

  // v2.234: `reading` BAĞIMSIZ. s5 KAPALI olsa da okuma metni görünmeli.
  const onlyReading = withMaterial();
  onlyReading.materials[0].segments = [
    { start: '00:00:00', end: '00:00:05', speaker: 'K', text: 'merhaba', review: 'onaylandi' },
    { start: '00:00:05', end: '00:00:10', speaker: 'K', text: 'dünya', review: 'onaylandi' },
    { start: '00:00:10', end: '00:00:15', speaker: 'E', text: 'evet', review: 'onaylandi' }
  ];
  onlyReading.report = { sections: { findings: false, readingText: true } };
  const HR = htmlText(onlyReading), UR = await udfText(onlyReading), DR = await docxText(onlyReading);
  checkShared('s5 kapalı + okuma açık: başlık görünür', SEC_TITLE.readingText, HR, UR, DR);
  checkShared('s5 kapalı + okuma açık: grup metni', 'merhaba dünya', HR, UR, DR);
  check('s5 kapalı: bölüm başlığı yok (H)', !HR.includes(SEC_TITLE.findings));
  check('s5 kapalı: bölüm başlığı yok (U)', !UR.includes(SEC_TITLE.findings));
  check('s5 kapalı: bölüm başlığı yok (D)', !DR.includes(SEC_TITLE.findings));
}

// Senaryo 13: dosyalar arası kişi (v2.205) — üç çıktı aynı satırı üretmeli.
console.log('\n[Senaryo 13] dosyalar arası kişi (v2.205)');
{
  const c = withMaterial();
  c.speakers = [
    { id: 'ps1', code: 'K1', label: 'Kiracı', role: 'complainant', gender: 'female', ageRange: '30-40', notes: '' }
  ];
  c.materials[0].speakers = [
    { id: 'spA', code: 'S1', name: 'Kiracı', label: 'Kiracı', personId: 'ps1', role: 'complainant', gender: 'female' }
  ];
  c.materials[0].segments[0].speaker = 'Kiracı';
  const m2 = JSON.parse(JSON.stringify(c.materials[0]));
  m2.id = 'm2';
  m2.name = 'b.wav';
  m2.fileName = 'b.wav';
  m2.segments = [{ ...c.materials[0].segments[0], id: 'sg2', text: 'dünya' }];
  m2.speakers = [{ ...c.materials[0].speakers[0], id: 'spB' }];
  c.materials.push(m2);

  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  // v2.281: ana/süre tablolarında kod ve etiket AYRI hücre; kayıt tablosunda
  // "DOSYALAR ARASI KİŞİ" tek sütun ("K1 · Kiracı").
  checkShared('kayıt tablosunda kişi kodu', 'KİŞİ KODU', H, U, D);
  checkShared('kayıt tablosunda kişi etiketi', 'KİŞİ ETİKETİ', H, U, D);
  checkShared('iki kayıt tek satırda (A)', 'KAYIT-01: S1 · 1 bölüm', H, U, D);
  checkShared('iki kayıt tek satırda (B)', 'KAYIT-02: S1 · 1 bölüm', H, U, D);
  checkShared('eşleştirme notu', 'tarafımca yapılan eşleştirme', H, U, D);
  checkShared('konuşmacı açıklaması', REPORT_TEXT.speakerIntro, H, U, D);
  // Kişi etiketi TABLO BAŞINA bir kez görünür: künye (1) + süre (1) +
  // kayıt bazında konuşmacı tablosu (v2.273; her kayıt için 1 → 2 kayıt = 2).
  // Toplam 4. Kural: aynı kişi tek bir tabloda KAYIT SAYISI kadar çoğalmaz.
  // KOD sütunu (ana + süre tablosu): K1 kendi HÜCRESİNDE, 2 kez.
  const countCode = (t) => (String(t).match(/^K1$/gm) || []).length;
  // v2.793 — KAYIT KONUŞMACILARI tablosu her kayıt için KİŞİ KODU hücresi
  // yazar (2 kayıt → 2 hücre). Önceki 5 + 2 = 7.
  check('kişi kodu sütununda 7 kez (HTML)', countCode(H) === 7, String(countCode(H)));
  check('kişi kodu sütununda 7 kez (UDF)', countCode(U) === 7, String(countCode(U)));
  check('kişi kodu sütununda 7 kez (DOCX)', countCode(D) === 7, String(countCode(D)));
  // Kişi kodu ve etiketi ayrı sütunlarda.
  check('kişi kodu ve etiketi ayrı sütunlarda', H.includes('KİŞİ KODU') && H.includes('KİŞİ ETİKETİ'));
}

// Senaryo 14: delil paketi edinme bilgisi (v2.208) — üç çıktı aynı satırı
// üretmeli; paket yoksa bölüm hiç çizilmemeli.
console.log('\n[Senaryo 14] delil edinme bilgisi (v2.208, v2.212)');
{
  const c = withMaterial();
  c.materials[0].origin = {
    ...(c.materials[0].origin || {}),
    deliveredBy: 'Mehmet Kaya',
    deliveredByRegistry: 'K-77',
    deliveredAt: '2026-11-21',
    deliveryPlace: 'Ankara 3. Sulh Ceza Mahkemesi',
    fileTimes: { createdAt: '2023-11-02T14:33:12', modifiedAt: '2023-11-03T09:05:00', accessedAt: '' },
    acquisition: {
      schema: 'akis.delil.v1',
      acquiredAt: '2026-11-22T10:15:00+03:00',
      operator: { name: 'Ahmet Yılmaz', registry: '1234', organization: 'Kurum' },
      device: { busType: 'USB', model: 'SanDisk', serial: 'SN123', label: 'DELIL-7', sizeBytes: 16000000000, volumes: ['E:'], vid: '0781', pid: '5567' },
      method: {
        readOnly: 'diskpart',
        hardwareWriteBlocker: false,
        copyType: 'logical-file-copy',
        image: null,
        tool: { name: 'Edinim', version: '1.1', engine: 'PowerShell' }
      },
      hashState: 'verified'
    }
  };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('delil başlığı', SEC_TITLE.acquisition, H, U, D);
  checkShared('cihaz modeli', 'SanDisk', H, U, D);
  // v2.495 — USB VID/PID (okunabildiyse) üç çıktıda aynı.
  checkShared('USB kimliği', 'VID 0781 · PID 5567', H, U, D);
  checkShared('seri no', 'SN123', H, U, D);
  checkShared('yöntem', 'Mantıksal kopya', H, U, D);
  checkShared('doğrulama durumu', 'Doğrulandı', H, U, D);
  // v2.212/v2.213 — alet adı (ürün markası değil) üç çıktıda aynı.
  checkShared('alet adı', 'Edinim v1.1', H, U, D);
  // v2.212 — operatör sicili üç çıktıda aynı.
  checkShared('operatör sicili', 'Ahmet Yılmaz · 1234', H, U, D);
  // v2.212 — teslim zinciri: eden + sicil, yer, tarih.
  checkShared('teslim eden + sicil', 'Mehmet Kaya · K-77', H, U, D);
  checkShared('teslim yeri', 'Ankara 3. Sulh Ceza Mahkemesi', H, U, D);
  // v2.419 — gözlenen dosya zamanları ayrı tabloda, üç çıktıda aynı.
  checkShared('dosya zamanı başlığı', REPORT_TEXT.fileTimeHeading, H, U, D);
  checkShared('gözlenen dosya zamanı', '02.11.2023 14:33', H, U, D);
  // v2.422 — write-blocker ve delil zinciri kronolojisi.
  checkShared('write-blocker bilgisi', 'write-blocker: hayır', H, U, D);
  checkShared('delil zinciri başlığı', REPORT_TEXT.chronologyHeading, H, U, D);
  checkShared('kronoloji edinim satırı', 'Delil edinildi', H, U, D);
  // v2.213 — CİHAZ ve ETİKET ayrı sütun.
  checkShared('cihaz etiketi ayrı sütun', 'DELIL-7', H, U, D);
  // v2.213 — kayıt cihazı/tarihi bilinmiyorsa "bilinmiyor" yazılır.
  checkShared('kayıt cihazı bilinmiyor', 'bilinmiyor', H, U, D);
  // v2.213 — envanter tablosu 7 ayrı sütun.
  checkShared('envanter biçim sütunu', 'DOSYA BİÇİMİ', H, U, D);
  checkShared('envanter örnekleme sütunu', 'ÖRNEKLEME HIZI', H, U, D);
  checkShared('envanterde biçim WAV', 'WAV', H, U, D);
  checkShared('envanterde örnekleme', '16.000 Hz', H, U, D);
  // v2.216 — gözlenen dosya zamanı notu üç çıktıda aynı.
  checkShared('dosya zamanı notu', REPORT_TEXT.originFileTimeNote, H, U, D);
  // v2.212 — sürücü harfi kanıt kimliği değildir; üç çıktıda da YOK.
  check('sürücü harfi raporda yok (HTML)', !/\bE:/.test(H), 'E: bulundu');
  check('sürücü harfi raporda yok (UDF)', !/\bE:/.test(U), 'E: bulundu');
  check('sürücü harfi raporda yok (DOCX)', !/\bE:/.test(D), 'E: bulundu');

  const c0 = withMaterial();
  const H0 = htmlText(c0), U0 = await udfText(c0), D0 = await docxText(c0);
  check(
    'paket yokken delil bölümü yok',
    !H0.includes(SEC_TITLE.acquisition) && !U0.includes(SEC_TITLE.acquisition) && !D0.includes(SEC_TITLE.acquisition)
  );
}

// Senaryo 14b (v2.423): açma/kapatma tutanağı ve materyal → çoklu kayıt bağı.
console.log('\n[Senaryo 14b] açma/kapatma ve materyal bağı (v2.423)');
{
  const c = withMaterial();
  c.physicalFile = {
    openedAt: '2026-11-30T14:10',
    openedBy: 'Örnek Bilirkişi',
    witness: 'Tanık',
    closedAt: '2026-11-30T17:00',
    closedBy: 'Örnek Bilirkişi',
    newSeal: 'YENI-01',
    items: [
      {
        id: 'pf1',
        type: 'usb',
        label: 'USB-01',
        opened: true,
        diskId: 'd1',
        closedAt: '2026-11-30T17:00',
        closedBy: 'Örnek Bilirkişi',
        newSeal: 'YENI-01'
      }
    ]
  };
  c.disks = [
    {
      id: 'd1',
      device: { model: 'Kingston' },
      files: [{ name: 'a.wav', relPath: 'ses/a.wav', role: 'audio', materialId: 'm1', sizeBytes: 1000 }]
    }
  ];
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('açma/kapatma başlığı', SEC_TITLE.packagingRecord, H, U, D);
  checkShared('açan bilirkişi', 'Örnek Bilirkişi', H, U, D);
  checkShared('yeni mühür', 'YENI-01', H, U, D);
  checkShared('materyal bağlı kayıt', 'KAYIT-01', H, U, D);
}

// Senaryo 15 (v2.212): delil bölümü de "rapor bilirkişi adına yazılır"
// kuralına uyar. v2.208'de acqIntro "Uygulama cihazı görmez" diyordu; Senaryo
// 10 delil verisi olmadan çalıştığı için bunu yakalayamıyordu.
console.log('\n[Senaryo 15] delil verisiyle de ürün kimliği yok (v2.212)');
{
  const c = withMaterial();
  c.materials[0].origin = {
    ...(c.materials[0].origin || {}),
    acquisition: {
      schema: 'akis.delil.v1',
      acquiredAt: '2026-11-22T10:15:00+03:00',
      operator: { name: 'Ahmet Yılmaz', registry: '1234' },
      device: { busType: 'USB', model: 'SanDisk', serial: 'SN123', volumes: ['E:'] },
      method: { copyType: 'logical-file-copy', tool: { name: 'Edinim', version: '1.1', engine: 'PowerShell' } },
      hashState: 'verified'
    }
  };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  for (const [name, text] of [['HTML', H], ['UDF', U], ['DOCX', D]]) {
    check(`${name} çıktısında "AKİS" geçmez (delil verili)`, !/ak[iİ]s/i.test(text));
    check(`${name} çıktısında "uygulama" geçmez (delil verili)`, !/uygulama/i.test(text));
    check(`${name} çıktısında "tarayıcı" geçmez (delil verili)`, !/tarayıcı/i.test(text));
  }
  downloads.length = 0; setCase(c); await makeUdf();
  const uz = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const ux = await uz.file('content.xml').async('string');
  check('UDF XML içinde "Akis" geçmez (delil verili)', !/Akis/i.test(ux));
}


// Senaryo 16 (v2.217): gömülü metadata bölümü YALNIZ kullanıcı açarsa girer.
console.log('\n[Senaryo 16] gömülü metadata (cihaz beyanı) aç/kapa');
{
  const c = withMaterial();
  c.report = { ...(c.report || {}), includeEmbedded: true };
  c.materials[0].origin = {
    ...(c.materials[0].origin || {}),
    embedded: {
      source: 'MP4/M4A',
      recordingAt: '2026-03-12T14:20:00.000Z',
      software: 'PhoneRecorder 2.0',
      encodingAt: '',
      releaseAt: '',
      readAt: '2026-11-22T10:00:00+03:00'
    }
  };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('gömülü başlık', SEC_TITLE.embeddedInfo, H, U, D);
  checkShared('gömülü açıklama', REPORT_TEXT.embeddedIntro, H, U, D);
  checkShared('gömülü kayıt zamanı', '12.03.2026 14:20', H, U, D);
  checkShared('gömülü yazılım', 'PhoneRecorder 2.0', H, U, D);
  checkShared('gömülü kaynak', 'MP4/M4A', H, U, D);

  const off = withMaterial();
  off.report = { ...(off.report || {}), includeEmbedded: false, embeddedExplicit: true };
  off.materials[0].origin = { ...(off.materials[0].origin || {}), embedded: c.materials[0].origin.embedded };
  const H2 = htmlText(off), U2 = await udfText(off), D2 = await docxText(off);
  check(
    'kapalıyken bölüm yok',
    !H2.includes(SEC_TITLE.embeddedInfo) && !U2.includes(SEC_TITLE.embeddedInfo) && !D2.includes(SEC_TITLE.embeddedInfo)
  );
}

// Senaryo 17: rapor bölüm görünürlüğü (v2.219) — üç çıktı AYNI anahtarı
// onurlandırmalı. Kapalı bölüm hiçbir çıktıda olmamalı; açık bölüm kalmalı.
console.log('\n[Senaryo 17] rapor bölüm görünürlüğü (v2.219)');
{
  const mk = (report) =>
    baseCase({
      questions: [{ id: 'q1', question: 'Soru 1', answer: 'Cevap 1', basis: 'Dayanak' }],
      materials: [
        {
          id: 'm1',
          name: 'a.wav',
          type: 'audio/wav',
          size: 1000,
          duration: 12.5,
          sha256: 'abc',
          tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000, bitDepth: 16 },
          segments: [{ id: 'sg1', start: '00:00:00', end: '00:00:05', speaker: 'S1', text: 'merhaba', review: 'onaylandi' }],
          origin: { mediumType: 'usb', mediumLabel: 'FLASH-1' },
          log: []
        }
      ],
      ...(report ? { report } : {})
    });
  const on = mk();
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  checkShared('varsayılan: köken başlığı', SEC_TITLE.origin, H, U, D);
  checkShared('varsayılan: sonuç gövdesi', REPORT_TEXT.defaultConclusion, H, U, D);
  checkShared('varsayılan: okuma metni', SEC_TITLE.readingText, H, U, D);

  const off = mk({ sections: { origin: false, conclusion: false, readingText: false } });
  const H2 = htmlText(off), U2 = await udfText(off), D2 = await docxText(off);
  check(
    'kapalı köken üç çıktıda da yok',
    !H2.includes(SEC_TITLE.origin) && !U2.includes(SEC_TITLE.origin) && !D2.includes(SEC_TITLE.origin)
  );
  check(
    'kapalı sonuç üç çıktıda da yok',
    !H2.includes(REPORT_TEXT.defaultConclusion) &&
      !U2.includes(REPORT_TEXT.defaultConclusion) &&
      !D2.includes(REPORT_TEXT.defaultConclusion)
  );
  check(
    'kapalı ekler başlığı üç çıktıda da yok',
    !H2.includes(REPORT_TEXT.attachmentsText) && !U2.includes(REPORT_TEXT.attachmentsText) && !D2.includes(REPORT_TEXT.attachmentsText)
  );
  check(
    'kapalı okuma metni üç çıktıda da yok',
    !H2.includes(SEC_TITLE.readingText) && !U2.includes(SEC_TITLE.readingText) && !D2.includes(SEC_TITLE.readingText)
  );
  checkShared('açık kalan sorular bölümü', SEC_TITLE.questions, H2, U2, D2);
}

// Senaryo 19: teknik ortam alanları (v2.222). Bölüm varsayılan kapalı;
// açılınca elle girilen değerler üç çıktıda AYNI görünmeli.
console.log('\n[Senaryo 19] teknik ortam alanları (v2.222)');
{
  const mk = (sections, tech) => baseCase({ report: { sections: sections || {}, tech: tech || {} } });
  const off = mk({}, { os: 'Windows 11' });
  const Ho = htmlText(off), Uo = await udfText(off), Do = await docxText(off);
  check(
    'varsayılan: teknik bölüm KAPALI (üç çıktıda yok)',
    !Ho.includes(SEC_TITLE.tech) && !Uo.includes(SEC_TITLE.tech) && !Do.includes(SEC_TITLE.tech)
  );

  const on = mk({ tech: true }, { workstation: 'PC-1', os: 'Windows 11', software: 'Araç 1.0' });
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  checkShared('teknik bölüm başlığı', SEC_TITLE.tech, H, U, D);
  checkShared('iş istasyonu değeri', 'PC-1', H, U, D);
  checkShared('işletim sistemi değeri', 'Windows 11', H, U, D);
  checkShared('yazılım değeri', 'Araç 1.0', H, U, D);
  checkShared('boş alan "—" ile yazılır', 'Meta veri okuma aracı ve sürümü', H, U, D);
}

// Senaryo 20: birleşik RAPOR KÜNYESİ + alan görünürlüğü (v2.336)
console.log('\n[Senaryo 20] birleşik künye ve alan görünürlüğü (v2.336)');
{
  // RAPOR İÇİ EKLER elle yazılmaz: EKLER bölümündeki gerçek eklerden türetilir.
  const withAnnex = baseCase({
    report: { annexList: 'ELLE YAZILMIŞ EK' },
    physicalFile: { handover: { delivered: true, at: '2026-01-01T10:00', deliveredBy: 'Görevli' } }
  });
  const Ha = htmlText(withAnnex), Ua = await udfText(withAnnex), Da = await docxText(withAnnex);
  checkShared('ek otomatik listelenir', 'MATERYAL TESLİM VE İADE TUTANAĞI', Ha, Ua, Da);
  check(
    'elle yazılan ek listesi kullanılmaz',
    !Ha.includes('ELLE YAZILMIŞ EK') && !Ua.includes('ELLE YAZILMIŞ EK') && !Da.includes('ELLE YAZILMIŞ EK')
  );
}

// Senaryo 20b: eski rapor içi ek göçü (v2.409). Katman kaldırıldı; eski
// dosyada eke taşınmış bölüm gövdeye döner, özel ek metni serbest bloğa taşınır.
console.log('\n[Senaryo 20b] eski rapor içi ek göçü (v2.409)');
{
  const old = withMaterial();
  old.report = {
    annexPlacement: { findings: true, origin: 'ek7' },
    layout: { annexMeta: { x1: { title: 'UZMAN NOTU', content: 'Göç eden özel ek metni.', note: 'Not' } } },
    sections: { findings: false, origin: false, ...RECORD_SECTIONS }
  };
  const migrated = __schemaMod.normalizeCase(old);
  const H = htmlText(migrated), U = await udfText(migrated), D = await docxText(migrated);
  checkShared('göç: eke taşınan bölüm gövdede', SEC_TITLE.findings, H, U, D);
  checkShared('göç: özel ek metni korunur', 'Göç eden özel ek metni.', H, U, D);
  check(
    'göç: "Rapor eki" çıktıda yok',
    !H.includes('Rapor eki') && !U.includes('Rapor eki') && !D.includes('Rapor eki')
  );
}

// Senaryo 22: rapor sırası, türetilmiş numara ve ekler (v2.227).
// KURAL: bölüm kapatılınca numara boşluğu OLMAZ; sıra değişince üç çıktı da
// aynı sırayı ve aynı numarayı verir; EK numarası bitişiktir.
console.log('\n[Senaryo 22] rapor sırası, türetilmiş numara, ekler (v2.227)');
{
  const noS3 = baseCase({ report: { sections: { examinedItems: false } } });
  const H = htmlText(noS3),
    U = await udfText(noS3),
    D = await docxText(noS3);
  // v2.431: KÜNYE ilk bölüm olduğu için numaralar bir kaydı (4 → 5).
  checkShared('s3 kapalı: bölüm yeniden numaralandı', '4. İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR', H, U, D);
  const stale = '5. İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR';
  check('s3 kapalı: eski 4 numarası kalmadı (H)', !H.includes(stale));
  check('s3 kapalı: eski 4 numarası kalmadı (U)', !U.includes(stale));
  check('s3 kapalı: eski 4 numarası kalmadı (D)', !D.includes(stale));

  // Kullanıcı TAM sıra üzerinde s1/s2 yerini değiştirir (UI de bunu üretir).
  const swapOrder = __schemaMod.REPORT_BODY_ORDER.slice();
  const iS1 = swapOrder.indexOf('assignment');
  const iS2 = swapOrder.indexOf('questions');
  swapOrder[iS1] = 'questions';
  swapOrder[iS2] = 'assignment';
  const reordered = baseCase({ report: { layout: { order: swapOrder } } });
  const H2 = htmlText(reordered),
    U2 = await udfText(reordered),
    D2 = await docxText(reordered);
  const first = '2. BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR';
  const second = '3. GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI';
  for (const [n, txt] of [['H', H2], ['U', U2], ['D', D2]]) {
    check(`sıra değişti: s2 önce (${n})`, txt.indexOf(first) >= 0 && txt.indexOf(first) < txt.indexOf(second));
  }

  // v2.380 — Kayıt bölümleri DÜZ bölümdür; "EKLER" sarmalayıcısı YOK.
  const recOff = baseCase({ report: { sections: Object.fromEntries(Object.keys(RECORD_SECTIONS).map((k) => [k, false])) } });
  const HN = htmlText(recOff), UN = await udfText(recOff), DN = await docxText(recOff);
  check('kayıt kapalı: teslim tutanağı yok (H)', !HN.includes('MATERYAL TESLİM VE İADE TUTANAĞI'));
  check('kayıt kapalı: teslim tutanağı yok (U)', !UN.includes('MATERYAL TESLİM VE İADE TUTANAĞI'));
  check('kayıt kapalı: teslim tutanağı yok (D)', !DN.includes('MATERYAL TESLİM VE İADE TUTANAĞI'));

  // v2.426 — Kayıt bölümü AÇIK olsa da veri yoksa çizilmez. "Açık → görünür"
  // ölçütü için kayıt verisi verilir; aksi hâlde bölüm (doğru olarak) düşer.
  const rec = baseCase({
    ...withMaterial(),
    report: { sections: { ...RECORD_SECTIONS } },
    physicalFile: {
      handover: { delivered: true, at: '2026-01-02T09:00', deliveredBy: 'Görevli A' },
      items: [{ id: 'p1', type: 'usb', label: 'USB-1' }]
    }
  });
  const HA = htmlText(rec), UA = await udfText(rec), DA = await docxText(rec);
  checkShared('kayıt: teslim tutanağı', 'MATERYAL TESLİM VE İADE TUTANAĞI', HA, UA, DA);
  checkShared('kayıt: teknik envanter', 'DOSYA TEKNİK ENVANTERİ', HA, UA, DA);
  checkShared('kayıt: işlem günlüğü', 'ZİNCİRLEME MUHAFAZA / İŞLEM GÜNLÜĞÜ', HA, UA, DA);
  checkShared('kayıt: gösterim anahtarı', 'DEŞİFRE GÖSTERİM ANAHTARI', HA, UA, DA);
  checkShared('kayıt: hukuki dayanak', 'HUKUKİ VE YÖNTEMSEL DAYANAKLAR', HA, UA, DA);
}

// Senaryo 24: rapor alanları — tablo sütunu aç/kapa (v2.235).
console.log('\n[Senaryo 24] rapor alanları: tablo sütunu aç/kapa (v2.235)');
{
  const c = withMaterial();
  c.report = { sections: { examinedItems: true }, columns: { inventory: { sha256: false } } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  check('SHA-256 sütunu kapalı (H): değer yok', !H.includes('abc123'));
  check('SHA-256 sütunu kapalı (U): değer yok', !U.includes('abc123'));
  check('SHA-256 sütunu kapalı (D): değer yok', !D.includes('abc123'));
  checkShared('diğer envanter sütunu korunur', 'DOSYA BİÇİMİ', H, U, D);

  const off = withMaterial();
  off.report = {
    sections: { examinedItems: true },
    columns: { inventory: { name: false, format: false, size: false, duration: false, channels: false, sampleRate: false, sha256: false } }
  };
  const H2 = htmlText(off), U2 = await udfText(off), D2 = await docxText(off);
  checkShared('tüm sütunlar kapalı → uyarı', REPORT_TEXT.noColumns, H2, U2, D2);
}

// Senaryo 25: kanıt tablosu sütunları — zaman+metin zorunlu (v2.236).
console.log('\n[Senaryo 25] kanıt tablosu sütunları (v2.236)');
{
  const c = withMaterial();
  c.materials[0].segments = [
    { id: 's1', start: '00:00:00', end: '00:00:05', speaker: 'K', text: 'merhaba', review: 'onaylandi' },
    { id: 's2', start: '00:00:05', end: '00:00:10', speaker: 'K', text: 'dünya', review: 'onaylandi' }
  ];
  c.report = { sections: { findings: true, speakers: false }, columns: { segments: { speaker: false, review: false, obs: false } } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('kanıt: zaman korunur', 'ZAMAN', H, U, D);
  checkShared('kanıt: metin korunur', 'ÇÖZÜMLENEN KONUŞMA', H, U, D);
  // v2.640 — Kısa başlıklar: KOD / ETİKET / DURUM. Yalnız KANIT TABLOSU
  // başlıkları aranır; başka bölümlerdeki aynı sözcük yanlış sonuç vermesin.
  const rawH = els.get('#reportPreview').innerHTML;
  const segH =
    (rawH.match(/<table class="paper-table[^"]*"[^>]*>[\s\S]*?<\/table>/g) || []).find((t) => t.includes('ÇÖZÜMLENEN KONUŞMA')) || '';
  check('kanıt: konuşmacı kodu kapalı (H)', !segH.includes('>KOD<'));
  check('kanıt: konuşmacı etiketi kapalı (H)', !segH.includes('>ETİKET<'));
  check('kanıt: kontrol sütunu kapalı (H)', !segH.includes('>DURUM<'));
  // 'GÖZLEM' başka bir başlıkta (…GÖZLEMLENMESİ…) geçebilir; tam satır aranır.
  check('kanıt: gözlem sütunu kapalı (H)', !/^\s*GÖZLEM\s*$/m.test(H));

  const c2 = withMaterial();
  c2.materials[0].segments = c.materials[0].segments;
  c2.report = { sections: { findings: true, speakers: false }, columns: { segments: { time: false, text: false } } };
  const H2 = htmlText(c2);
  check('kilit: zaman yine basılır', H2.includes('ZAMAN'));
  check('kilit: metin yine basılır', H2.includes('ÇÖZÜMLENEN KONUŞMA'));
}

// Senaryo 26: rapor biçimi (v2.238) — font · punto · marj · yön üç çıktıya.
{
  console.log('[Senaryo 26] rapor biçimi: font · punto · marj · yön');
  const c = withMaterial();
  c.report = {
    format: {
      fontFamily: 'times',
      fontSizePt: 13,
      orientation: 'landscape',
      marginsMm: { top: 30, right: 25, bottom: 30, left: 25 }
    }
  };
  downloads.length = 0; setCase(c); await makeDocx();
  const dZ = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const dx = await dZ.file('word/document.xml').async('string');
  check('DOCX yatay yön', /w:orient="landscape"/.test(dx) && /w:pgSz w:w="16838" w:h="11906"/.test(dx));
  check('DOCX Times New Roman', /w:rFonts w:ascii="Times New Roman"/.test(dx));
  check('DOCX marj (30/25 mm → 1701/1417)', /w:pgMar w:top="1701" w:right="1417" w:bottom="1701" w:left="1417"/.test(dx));

  downloads.length = 0; setCase(c); await makeUdf();
  const uZ = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const ux = await uZ.file('content.xml').async('string');
  // UDF marjları PUNTO: 25 mm → 70.87 pt, 30 mm → 85.04 pt (mm değil!).
  check('UDF sol marj 25 mm → 70.87 pt', /leftMargin="70\.87"/.test(ux));
  check('UDF üst marj 30 mm → 85.04 pt', /topMargin="85\.04"/.test(ux));
  check('UDF punto ölçekli (13 pt gövde)', /family="Times New Roman" size="13"/.test(ux));
  check('UDF yatay yön (paperOrientation=0)', /paperOrientation="0"/.test(ux));

  // Dikey: paperOrientation="1" (v2.245 — yatay.udf ile doğrulandı).
  const cp = withMaterial();
  cp.report = { format: { orientation: 'portrait' } };
  downloads.length = 0; setCase(cp); await makeUdf();
  const uZ2 = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const ux2 = await uZ2.file('content.xml').async('string');
  check('UDF dikey yön (paperOrientation=1)', /paperOrientation="1"/.test(ux2));
  // Varsayılan 15 mm = 42.52 pt ≈ UYAP boş şablonu (42.525 pt) → boş dokümanla aynı.
  check('UDF varsayılan marj 15 mm → 42.52 pt (boş şablon)', /leftMargin="42\.5/.test(ux2));

  // Font ayarı UDF'e de uygulanır (v2.254): Arial seçilirse UDF Arial üretir.
  const ca = withMaterial();
  ca.report = { format: { fontFamily: 'arial' } };
  downloads.length = 0; setCase(ca); await makeUdf();
  const uZa = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const uxa = await uZa.file('content.xml').async('string');
  check('UDF Arial (font ayarı izlenir)', /family="Arial"/.test(uxa));
}

// Senaryo 27: video materyal → envanter notuna "yalnız ses" eklenir (üç çıktı).
{
  console.log('[Senaryo 27] video "yalnız ses" notu (üç çıktı)');
  const c = withMaterial();
  c.materials[0].name = 'kamera.mp4';
  c.materials[0].type = 'video/mp4';
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('video yalnız ses notu', REPORT_TEXT.videoAudioNote, H, U, D);

  // Video yoksa not GİRMEZ.
  const c2 = withMaterial();
  const H2 = htmlText(c2);
  check('video yoksa not yok (H)', !H2.includes(REPORT_TEXT.videoAudioNote));
}

// Senaryo 28: UDF'te deşifre metnine görünmez karakter (ZWSP) enjekte edilmez;
// yalnız çok uzun kesintisiz token (SHA-256) satır kırılsın diye sarılır (v2.251).
{
  console.log('[Senaryo 28] UDF görünmez karakter enjeksiyonu (v2.251)');
  const c = withMaterial();
  c.materials[0].sha256 = 'a'.repeat(64);
  c.materials[0].segments = [
    { start: '00:00:00.000', end: '00:00:05.000', speaker: 'Belirtilmemiş', text: 'Oturmak.', review: 'pending' }
  ];
  downloads.length = 0; setCase(c); await makeUdf();
  const uz = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const ux = await uz.file('content.xml').async('string');
  check('deşifre metninde ZWSP yok (Belirtil…)', !/Belirtil\u200B/.test(ux));
  check('zaman kodunda ZWSP yok (00:00:00…)', !/00:00:00\u200B/.test(ux));
  check('uzun SHA-256 ZWSP ile sarılır (32)', /a{32}\u200B/.test(ux));
}

// Senaryo 29: sayfa ayırımı — DOCX tablo satırı bölünmez, ekler yeni sayfadan (v2.258).
{
  console.log('[Senaryo 29] sayfa ayırımı (v2.258)');
  const c = withMaterial();
  c.report = { sections: { ...RECORD_SECTIONS } };

  downloads.length = 0; setCase(c); await makeDocx();
  const dZ = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const dx = await dZ.file('word/document.xml').async('string');
  check('DOCX tablo satırı bölünmez (cantSplit)', /<w:cantSplit\/>/.test(dx));
  // Tablo metin genişliğine oturur: 15 mm marjda A4 içerik = 10206 twip.
  check('DOCX tablo metin genişliğine oturur (10206)', /w:tblW w:w="10206"/.test(dx));
  check('DOCX tablo sol girinti 0', /w:tblInd w:w="0"/.test(dx));
  // LibreOffice/Word "tablo sola çıkıntı" olmasın: hücre yatay dolgusu 0,
  // dolgu paragraf girintisiyle (v2.260).
  check('DOCX hücre sol dolgusu 0', /<w:tblCellMar><w:top w:w="95" w:type="dxa"\/><w:left w:w="0"/.test(dx));
  check('DOCX hücre paragraf girintisi (kenarlık hizalı)', /<w:ind w:left="90"/.test(dx));
  // v2.384 — Zorunlu sayfa sonu yalnız s5 (bulgular) ve s6 (sonuç). Kısa
  // bölümler ve tutanak AKAR; böylece "tek paragraf kalan sayfa" oluşmaz.
  // Bu senaryoda ön bölüm sonları + s5/s6 (varsayılan açık) = 4.
  check('DOCX sayfa sonu akışa uygun (<=4)', (dx.match(/w:type="page"/g) || []).length <= 4, String((dx.match(/w:type="page"/g) || []).length));

  downloads.length = 0; setCase(c); await makeUdf();
  const uZ = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const ux = await uZ.file('content.xml').async('string');
  check('UDF sayfa sonu akışa uygun (<=4)', (ux.match(/<page-break\b/g) || []).length <= 4, String((ux.match(/<page-break\b/g) || []).length));
}

// Senaryo 30: parçalar ayrı — cevaplar · sınırlılıklar · bütünlük (v2.261).
// KURAL: her parça TEK BAŞINA açılıp kapanabilir; üç çıktı aynı metni verir;
// sıra numarası açık bölümlere göre türetilir.
{
  console.log('\n[Senaryo 30] parçalar ayrı: cevaplar · sınırlılıklar · bütünlük (v2.261)');
  const sha = 'b'.repeat(64);
  const mk = (report, extra = {}) =>
    baseCase({
      questions: [{ id: 'q1', question: 'Kayıtta ne konuşuldu?', answer: 'Depozito tartışıldı.', basis: '00:00:00-00:00:05' }],
      limitationsText: 'Arka plan gürültüsü yer yer anlaşılabilirliği düşürmüştür.',
      materials: [
        {
          id: 'm1',
          name: 'a.wav',
          type: 'audio/wav',
          size: 1000,
          duration: 12.5,
          sha256: sha,
          tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000, bitDepth: 16 },
          segments: [
            { id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'S1', text: 'merhaba', review: 'approved' },
            { id: 'sg2', start: '00:00:05.000', end: '00:00:09.000', speaker: 'S1', text: '[anlaşılmıyor]', review: 'inaudible' }
          ],
          log: [],
          ...extra
        }
      ],
      ...(report ? { report } : {})
    });

  // (a) Üç parça da açık: cevap, sınırlılık, bütünlük üç çıktıda aynı.
  const on = mk({ sections: { integrity: true } });
  const H = htmlText(on),
    U = await udfText(on),
    D = await docxText(on);
  checkShared('cevaplar başlığı', SEC_TITLE.answers, H, U, D);
  checkShared('soru metni (aynen)', 'Kayıtta ne konuşuldu?', H, U, D);
  checkShared('cevap metni', 'Depozito tartışıldı.', H, U, D);
  checkShared('sınırlılıklar başlığı', SEC_TITLE.limits, H, U, D);
  checkShared('sınırlılık metni', 'Arka plan gürültüsü yer yer anlaşılabilirliği düşürmüştür.', H, U, D);
  checkShared('ölçülen sınırlılık özeti', REPORT_TEXT.limitsMeasuredPrefix, H, U, D);
  checkShared('bütünlük başlığı', SEC_TITLE.integrity, H, U, D);
  checkShared('bütünlük SHA-256 değeri', sha, H, U, D);
  checkShared('bütünlük notu', REPORT_TEXT.integrityNote, H, U, D);
  // Sıra: bulgular → cevaplar → sınırlılıklar (üç çıktıda aynı).
  for (const [n, txt] of [['H', H], ['U', U], ['D', D]]) {
    const iF = txt.indexOf(SEC_TITLE.findings),
      iA = txt.indexOf(SEC_TITLE.answers),
      iL = txt.indexOf(SEC_TITLE.limits);
    check(`sıra: bulgular → cevaplar → sınırlılıklar (${n})`, iF >= 0 && iF < iA && iA < iL);
  }

  // (b) Cevaplar kapatılır: sınırlılıklar KALIR (parçalar bağımsız).
  const noAns = mk({ sections: { answers: false, integrity: true } });
  const H2 = htmlText(noAns),
    U2 = await udfText(noAns),
    D2 = await docxText(noAns);
  check(
    'cevaplar kapalı: cevap metni yok',
    !H2.includes('Depozito tartışıldı.') && !U2.includes('Depozito tartışıldı.') && !D2.includes('Depozito tartışıldı.')
  );
  checkShared('cevaplar kapalı: sınırlılıklar duruyor', 'Arka plan gürültüsü yer yer anlaşılabilirliği düşürmüştür.', H2, U2, D2);

  // (c) Sınırlılıklar kapatılır: cevaplar KALIR.
  const noLim = mk({ sections: { limits: false, integrity: true } });
  const H3 = htmlText(noLim),
    U3 = await udfText(noLim),
    D3 = await docxText(noLim);
  check(
    'sınırlılıklar kapalı: metin yok',
    !H3.includes('Arka plan gürültüsü yer yer anlaşılabilirliği düşürmüştür.') && !U3.includes('Arka plan gürültüsü yer yer anlaşılabilirliği düşürmüştür.') && !D3.includes('Arka plan gürültüsü yer yer anlaşılabilirliği düşürmüştür.')
  );
  checkShared('sınırlılıklar kapalı: cevaplar duruyor', 'Depozito tartışıldı.', H3, U3, D3);

  // (d) Bütünlük kapatılır: SHA-256 satırı yok.
  const noInt = mk({ sections: { integrity: false } });
  const H4 = htmlText(noInt),
    U4 = await udfText(noInt),
    D4 = await docxText(noInt);
  check('bütünlük kapalı: başlık yok', !H4.includes(SEC_TITLE.integrity) && !U4.includes(SEC_TITLE.integrity) && !D4.includes(SEC_TITLE.integrity));
  check(
    'bütünlük kapalı: not yok',
    !H4.includes(REPORT_TEXT.integrityNote) && !U4.includes(REPORT_TEXT.integrityNote) && !D4.includes(REPORT_TEXT.integrityNote)
  );
  checkShared('bütünlük kapalı: sınırlılıklar duruyor', 'Arka plan gürültüsü yer yer anlaşılabilirliği düşürmüştür.', H4, U4, D4);
}


// Senaryo 31: konuşmacı kodu çakışması (v2.262). Çakışma varsa üç çıktı da
// UYARIR; yoksa uyarı çıkmaz. Kod sessizce yeniden numaralanmaz.
{
  console.log('\n[Senaryo 31] konuşmacı kodu çakışması (v2.262)');
  const mk = (codes) => {
    const c = withMaterial();
    c.materials[0].speakers = codes.map((code, i) => ({
      id: 'sp' + i,
      code,
      name: i === 0 ? 'A' : 'B',
      label: i === 0 ? 'A' : 'B',
      role: 'unspecified',
      gender: 'unspecified'
    }));
    c.materials[0].segments = [
      { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'A', text: 'merhaba', review: 'approved' }
    ];
    return c;
  };
  const dup = mk(['S1', 'S1']);
  const H = htmlText(dup), U = await udfText(dup), D = await docxText(dup);
  checkShared('çakışma uyarısı', REPORT_TEXT.speakerCodeConflict, H, U, D);

  const ok = mk(['S1', 'S2']);
  const H2 = htmlText(ok), U2 = await udfText(ok), D2 = await docxText(ok);
  check(
    'çakışma yoksa uyarı yok',
    !H2.includes(REPORT_TEXT.speakerCodeConflict) &&
      !U2.includes(REPORT_TEXT.speakerCodeConflict) &&
      !D2.includes(REPORT_TEXT.speakerCodeConflict)
  );
}


// Senaryo 32: konuşmacı "doğrulandı" kilidi (v2.264). Doğrulanmış kişinin
// künyesi raporda işaretlenir; doğrulanmamışta not ÇIKMAZ.
{
  console.log('\n[Senaryo 32] konuşmacı doğrulandı kilidi (v2.264)');
  const mk = (verifiedAt) => {
    const c = withMaterial();
    c.materials[0].speakers = [
      {
        id: 'sp1',
        code: 'S1',
        name: 'Kiracı',
        label: 'Kiracı',
        role: 'complainant',
        gender: 'unspecified',
        verifiedAt: verifiedAt || '',
        verifiedBy: verifiedAt ? 'Uzman' : ''
      }
    ];
    c.materials[0].segments = [
      { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'merhaba', review: 'approved' }
    ];
    return c;
  };
  const on = mk('2026-01-01T10:00:00Z');
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  checkShared('doğrulanmış künye notu', REPORT_TEXT.speakerVerifiedSuffix, H, U, D);
  const off = mk('');
  const H2 = htmlText(off), U2 = await udfText(off), D2 = await docxText(off);
  check(
    'doğrulanmamışta not yok',
    !H2.includes(REPORT_TEXT.speakerVerifiedSuffix) && !U2.includes(REPORT_TEXT.speakerVerifiedSuffix) && !D2.includes(REPORT_TEXT.speakerVerifiedSuffix)
  );
}


// Senaryo 33: konuşmacı tablosunda süre + ilk/son duyulma (v2.266).
{
  console.log('\n[Senaryo 33] konuşmacı tablosu: süre + ilk/son (v2.266)');
  const c = withMaterial();
  // v2.793 — "bölüm sayısı" artık KİŞİLER tablosunun EŞLEŞTİRME hücresindedir;
  // bu yüzden fixture'da dosya geneli kişi tanımlanır.
  c.speakers = [{ id: 'p1', courtCode: 'A', label: 'Kiracı', role: 'complainant' }];
  c.materials[0].speakers = [{ id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', personId: 'p1', role: 'complainant', gender: 'unspecified' }];
  c.materials[0].segments = [
    { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'bir', review: 'approved' },
    { id: 'g2', start: '00:00:05.000', end: '00:00:10.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'iki', review: 'approved' }
  ];
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  // v2.268: süre/aralık AYRI tabloda; ana tablonun NOT hücresi sıkışmaz.
  checkShared('süre tablosu başlığı', SEC_TITLE.speakerDurations, H, U, D);
  checkShared('süre tablosu sütunları', REPORT_TEXT.speakerDurationHeaders[2], H, U, D);
  checkShared('süre değeri', '00:10', H, U, D);
  checkShared('ilk/son duyulma', '00:00:10.000', H, U, D);
  checkShared('ana tabloda bölüm sayısı', 'KAYIT-01: 2 bölüm', H, U, D);
  checkShared('süre tablosu dipnotu', REPORT_TEXT.speakerFootnote, H, U, D);
}


// Senaryo 34: S/K ayrımı (v2.267). S kodları kayıt başınadır; rapor bunu
// AÇIKÇA yazar ve her kaydın başında o kaydın konuşmacılarını listeler.
{
  console.log('\n[Senaryo 34] S/K ayrımı ve kayıt konuşmacıları (v2.267)');
  const c = withMaterial();
  c.materials[0].speakers = [
    { id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant', gender: 'unspecified' }
  ];
  c.materials[0].segments = [
    { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'bir', review: 'approved' }
  ];
  c.report = { sections: { ...RECORD_SECTIONS } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('S/K açıklaması', 'kayıt içi', H, U, D);
  checkShared('kişi kodu', 'Kişi Kodu', H, U, D);
  checkShared('kayıt başına konuşmacı satırı', 'Bu kaydın konuşmacıları: S1 · Kiracı (1 bölüm)', H, U, D);
  checkShared('EK-5 S tanımı', 'Kayıt içi konuşmacı kodu', H, U, D);
  checkShared('EK-5 kişi kodu (dosya geneli)', 'Kişi kodu (dosya geneli)', H, U, D);
}


// Senaryo 35: rapor netliği (v2.268) — süre tablosu, EK-5 üç tablo,
// okuma metninde kayıt konuşmacıları. Üç çıktı AYNI metni vermeli.
{
  console.log('\n[Senaryo 35] süre tablosu + gösterim anahtarı + okuma metni (v2.268)');
  const c = withMaterial();
  c.materials[0].speakers = [{ id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant', gender: 'unspecified' }];
  c.materials[0].segments = [
    { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'bir', review: 'approved' },
    { id: 'g2', start: '00:00:05.000', end: '00:00:10.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'iki', review: 'approved' }
  ];
  c.report = { sections: { ...RECORD_SECTIONS, readingText: true } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('süre tablosu', SEC_TITLE.speakerDurations, H, U, D);
  checkShared('süre/tarih dipnotu', REPORT_TEXT.speakerFootnote, H, U, D);
  // EK-5 üç alt tablo
  checkShared('anahtar: konuşmacı ve kişi kodları', 'Konuşmacı ve kişi kodları', H, U, D);
  checkShared('anahtar: metin işaretleri', 'Metin işaretleri', H, U, D);
  checkShared('anahtar: gözlem işaretleri', 'Gözlem işaretleri', H, U, D);
  // Gözlem etiketlerinin HEPSİ anahtarda (OBS_DEFS tek kaynak)
  for (const d of __schemaMod.OBS_DEFS) checkShared(`gözlem: ${d.key}`, d.label, H, U, D);
  // Okuma metninde kayıt konuşmacı satırı
  checkShared('okuma metni kayıt satırı', 'Bu kaydın konuşmacıları: S1 · Kiracı (2 bölüm)', H, U, D);
}


// Senaryo 36: kayıt bazında KONUŞMACI TABLOSU (v2.273). Düz metin yerine tablo;
// "kim konuştu" tek bakışta görünür. Kişi sütunu yalnız bağ varsa eklenir.
{
  console.log('\n[Senaryo 36] kayıt bazında konuşmacı tablosu (v2.273)');
  const c = withMaterial();
  c.materials[0].speakers = [
    { id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant', gender: 'unspecified' },
    { id: 'sp2', code: 'S2', name: 'Ev sahibi', label: 'Ev sahibi', role: 'defendant', gender: 'unspecified' }
  ];
  c.materials[0].segments = [
    { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'bir', review: 'approved' },
    { id: 'g2', start: '00:00:05.000', end: '00:00:10.000', speaker: 'Ev sahibi', speakerId: 'sp2', text: 'iki', review: 'approved' }
  ];
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  for (const h of ['KOD', 'ETİKET', 'BÖLÜM', 'SÜRE (dk:sn)', 'İLK DUYULMA – SON DUYULMA']) checkShared(`kayıt tablosu sütunu ${h}`, h, H, U, D);
  checkShared('kayıt tablosu S1 satırı', 'S1', H, U, D);
  checkShared('kayıt tablosu etiket', 'Ev sahibi', H, U, D);

  // Bağ VARSA sütun eklenir ve kişi kodu yazılır.
  const c2 = withMaterial();
  c2.speakers = [{ id: 'p1', code: 'K1', label: 'Kiracı', role: 'complainant', gender: 'unspecified' }];
  c2.materials[0].speakers = [
    { id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant', gender: 'unspecified', personId: 'p1' }
  ];
  c2.materials[0].segments = [
    { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'bir', review: 'approved' }
  ];
  const H2 = htmlText(c2), U2 = await udfText(c2), D2 = await docxText(c2);
  checkShared('bağ varsa kişi kodu sütunu', 'KİŞİ KODU', H2, U2, D2);
  checkShared('bağ varsa kişi etiketi sütunu', 'KİŞİ ETİKETİ', H2, U2, D2);

  // S/K açıklaması TEK paragraf: eşleştirme cümlesi bir kez.
  const one = (t) => (String(t).match(/Eşleşme belirsizse/g) || []).length;
  check('S/K açıklaması tekrar etmez (H)', one(H) === 1, String(one(H)));
  check('S/K açıklaması tekrar etmez (U)', one(U) === 1, String(one(U)));
  check('S/K açıklaması tekrar etmez (D)', one(D) === 1, String(one(D)));
}

// Senaryo 37: başlık düzenleme + numara biçimi (v2.285). Üç çıktı aynı
// kullanıcı başlığını ve aynı numara biçimini üretmeli. Ayrıca numarasız
// kipte ALT BAŞLIK da numarasız olmalı (eski kod h4'te "5.1." bırakıyordu).
{
  console.log('\n[Senaryo 37] başlık düzenleme + harf numarası (v2.285)');
  const c = withMaterial();
  c.report = { numbering: 'letters', titles: { assignment: 'ÖZEL KONU BAŞLIĞI' } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('özel başlık üç çıktıda', 'ÖZEL KONU BAŞLIĞI', H, U, D);
  // v2.431: KÜNYE 'A.' oldu; kullanıcı başlığı 'B.' alır.
  checkShared('harf numarası (B.)', 'B. ÖZEL KONU BAŞLIĞI', H, U, D);
  check('harf alt başlık biçimi (H)', /[A-Z]\.1\. Ses kayıtlarının çözümlenmesi/.test(H), 'yok');
  check('harf alt başlık biçimi (U)', /[A-Z]\.1\. Ses kayıtlarının çözümlenmesi/.test(U), 'yok');
  check('harf alt başlık biçimi (D)', /[A-Z]\.1\. Ses kayıtlarının çözümlenmesi/.test(D), 'yok');

  const c2 = withMaterial();
  c2.report = { numbering: 'none' };
  const H2 = htmlText(c2), U2 = await udfText(c2), D2 = await docxText(c2);
  checkShared('numarasız alt başlık', 'Ses kayıtlarının çözümlenmesi', H2, U2, D2);
  check('numarasız kipte "5.1." yok (H)', !/5\.1\./.test(H2), 'hâlâ numaralı');
  check('numarasız kipte "5.1." yok (U)', !/5\.1\./.test(U2), 'hâlâ numaralı');
  check('numarasız kipte "5.1." yok (D)', !/5\.1\./.test(D2), 'hâlâ numaralı');
}

// Senaryo 38: serbest rapor bloğu (v2.287). Üç çıktı aynı başlığı/metni
// basmalı; başlık veya metin boşsa blok HİÇ çizilmemeli (uydurma "—" yok).
{
  console.log('\n[Senaryo 38] serbest rapor bloğu (v2.287)');
  const c = withMaterial();
  const order = [...__schemaMod.REPORT_BODY_ORDER];
  order.splice(order.indexOf('conclusion'), 0, 'free:b1');
  c.report = {
    blocks: [{ id: 'b1', title: 'UZMAN NOTU', text: 'gözlem metni' }],
    layout: { order }
  };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('serbest blok başlığı', 'UZMAN NOTU', H, U, D);
  checkShared('serbest blok metni', 'gözlem metni', H, U, D);
  check('serbest blok TOC numaralı (H)', /\d+\. UZMAN NOTU/.test(H), 'numara yok');
  check('serbest blok TOC numaralı (U)', /\d+\. UZMAN NOTU/.test(U), 'numara yok');
  check('serbest blok TOC numaralı (D)', /\d+\. UZMAN NOTU/.test(D), 'numara yok');

  const c2 = withMaterial();
  const order2 = [...__schemaMod.REPORT_BODY_ORDER];
  order2.splice(order2.indexOf('conclusion'), 0, 'free:b1');
  c2.report = {
    blocks: [{ id: 'b1', title: 'BOŞ BLOK', text: '' }],
    layout: { order: order2 }
  };
  const H2 = htmlText(c2), U2 = await udfText(c2), D2 = await docxText(c2);
  check('boş blok H çizilmez', !H2.includes('BOŞ BLOK'), 'başlık sızdı');
  check('boş blok U çizilmez', !U2.includes('BOŞ BLOK'), 'başlık sızdı');
  check('boş blok D çizilmez', !D2.includes('BOŞ BLOK'), 'başlık sızdı');
}


// Senaryo 41: soru dayanağı (v2.300). Bir soruya bölüm bağlanınca rapor
// "Dayanak" satırı serbest notu + KAYIT · ZAMAN · alıntıyı taşır ve
// üç çıktı (HTML/DOCX/UDF) aynı metni üretir (tek kaynak: questionBasisText).
{
  console.log('\n[Senaryo 41] soru dayanağı: bölüm bağlama (v2.300)');
  const c = baseCase({
    questions: [
      {
        id: 'q1',
        question: 'Ne konuşuldu?',
        answer: 'Depozito tartışıldı.',
        basisNote: 'Serbest dayanak notu',
        evidence: [{ materialId: 'm1', segmentId: 'sg1', note: '' }]
      }
    ],
    materials: [
      {
        id: 'm1',
        name: 'a.wav',
        type: 'audio/wav',
        size: 1000,
        duration: 12.5,
        sha256: 'abc123',
        tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000, bitDepth: 16 },
        segments: [
          { id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'S1', text: 'merhaba dünya', review: 'approved' }
        ],
        log: []
      }
    ]
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('dayanak serbest not', 'Serbest dayanak notu', H, U, D);
  checkShared('dayanak takma ad+zaman aralığı', 'KAYIT-01 · 00:00:00.000 – 00:00:05.000', H, U, D);
  checkShared('dayanak alıntı', '“merhaba dünya”', H, U, D);
  // Bağ çözülemezse uydurma dayanak yazılmaz (yalnız serbest not kalır).
  const bad = baseCase({
    questions: [{ id: 'q2', question: 'Soru', answer: 'Cevap', basisNote: 'Not', evidence: [{ materialId: 'm1', segmentId: 'yok', note: '' }] }],
    materials: [{ id: 'm1', name: 'a.wav', type: 'audio/wav', size: 1000, duration: 5, sha256: 'abc', tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000, bitDepth: 16 }, segments: [{ id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'S1', text: 'x', review: 'approved' }], log: [] }]
  });
  const Hb = htmlText(bad);
  check('çözülemeyen bağ yazılmaz', !/yok · /.test(Hb) && Hb.includes('Not'), '');
}

// Senaryo 42: konuşmacı yöntem notu (v2.303). Yalnız (a) kullanıcı açtıysa ve
// (b) gerçekten otomatik ön-atama kullanıldıysa rapora girer; üç çıktı aynı.
{
  console.log('\n[Senaryo 42] konuşmacı yöntem notu (v2.303)');
  const mk = (report, auto) =>
    baseCase({
      report,
      materials: [
        {
          id: 'm1',
          name: 'a.wav',
          type: 'audio/wav',
          size: 1000,
          duration: 10,
          sha256: 'abc123',
          tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000, bitDepth: 16 },
          speakerAutoAt: auto ? '2026-01-01T00:00:00.000Z' : '',
          segments: [
            { id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Konuşmacı 1', review: 'approved' }
          ],
          log: []
        }
      ]
    });
  const on = mk({ speakerMethod: true }, true);
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  checkShared('yöntem notu (üç çıktı)', 'ön gruplama', H, U, D);
  checkShared('yöntem notu kimlik değil der', 'kimlik tespiti değildir', H, U, D);
  // Kapalı → not yok.
  const off = mk({ speakerMethod: false }, true);
  const Ho = htmlText(off);
  check('kapalı → not yok', !Ho.includes('ön gruplama'), '');
  // Açık ama ön-atama kullanılmamış → not yok (uydurma yöntem beyanı yok).
  const noAuto = mk({ speakerMethod: true }, false);
  const Hn = htmlText(noAuto);
  check('ön-atama yok → not yok', !Hn.includes('ön gruplama'), '');
}

// Senaryo 44: üst yazı AYRI belge; HTML/DOCX/UDF aynı metni verir (v2.323).
{
  console.log('\n[Senaryo 44] üst yazı üç çıktıda aynı metin (v2.323)');
  const c = baseCase({
    court: 'Antalya 4. Asliye Hukuk Mahkemesi',
    fileNo: '2026/214 E.',
    expert: { name: 'Örnek Bilirkişi', registryNo: '1234' },
    assignment: { date: '2026-10-12', durationDays: '34' },
    report: { date: '2026-11-15' },
    letter: { place: 'Antalya', bodyText: 'Birinci paragraf metni.\n\nİkinci paragraf metni.' }
  });
  setCase(c);
  const H = letterPaperHtml(c).replace(/<[^>]+>/g, '\n');
  const U = await udfTextLetter(c);
  const D = await docxTextLetter(c);
  checkShared('T.C. (üst yazı)', 'T.C.', H, U, D);
  checkShared('mahkeme satırı (kesme işaretsiz)', 'ANTALYA 4. ASLİYE HUKUK MAHKEMESİNE', H, U, D);
  checkShared('dosya no', 'Dosya No: 2026/214 E.', H, U, D);
  checkShared('konu (baş harfleri büyük)', 'Konu: Bilirkişi Raporunun Sunulması', H, U, D);
  checkShared('birinci paragraf', 'Birinci paragraf metni.', H, U, D);
  checkShared('ikinci paragraf', 'İkinci paragraf metni.', H, U, D);
  checkShared('ilgi (görevlendirmeden)', 'İlgi: Mahkemenizin 12.10.2026 tarihli görevlendirme yazısı.', H, U, D);
  checkShared('kapanış', 'Bilgilerinize arz ederim.', H, U, D);
  checkShared('yer ve tarih', 'Antalya, 15.11.2026', H, U, D);
  checkShared('imza unvanı', 'Bilirkişi', H, U, D);
  checkShared('bilirkişi adı (soyadı büyük)', 'Örnek BİLİRKİŞİ', H, U, D);
  checkShared('ek başlığı', 'Ek:', H, U, D);
  checkShared('EK-1 satırı', 'EK-1', H, U, D);
  checkShared('EK-1 etiketi', 'Bilirkişi Raporu', H, U, D);
  // Uygulama adı hiçbir çıktıda geçmez (v2.83 kuralı).
  for (const [name, text] of [['HTML', H], ['UDF', U], ['DOCX', D]]) {
    check(`${name}: uygulama adı yok`, !/AKİS|uygulama adı/i.test(text));
  }
  // DOCX GEÇERLİLİĞİ (v2.328): kök `<w:document>` ve `<w:body>` olmadan Word
  // belgeyi BOŞ gösteriyordu (kullanıcı bildirdi; ölçüldü).
  const raw = await docxRawLetter(c);
  check('DOCX: XML bildirimi', raw.startsWith('<?xml'));
  check('DOCX: kök <w:document>', /<w:document[\s>]/.test(raw));
  check('DOCX: <w:body> var', /<w:body>/.test(raw));
  check('DOCX: sayfa geometrisi (<w:sectPr>)', /<w:sectPr>/.test(raw));
  check('DOCX: gövde dolu (>=10 metin düğümü)', (raw.match(/<w:t(?:\s[^>]*)?>/g) || []).length >= 10);
  // Eksik zorunlu alan: üst yazı üretilmez (uydurma yok).
  const empty = baseCase({ court: '', fileNo: '', expert: { name: '' } });
  const me = letterModel(empty);
  check('eksikte hazır değil', me.ready === false);
  check('eksikte mahkeme satırı boş', me.courtLine === '');
}


// Senaryo 45: belge eki AYRI belge, raporda TEKRAR ETMEZ (v2.324).
{
  console.log('\n[Senaryo 45] belge eki tek kopya + ek belgesi (v2.324)');
  const c = withMaterial({
    origin: { deliveredBy: 'Deniz Aras', deliveredAt: '2026-01-10', deliveryPlace: 'Antalya' },
    materials: [
      {
        id: 'm1',
        name: 'a.wav',
        type: 'audio/wav',
        size: 1000,
        duration: 12.5,
        sha256: 'abc123',
        tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000, bitDepth: 16 },
        segments: [{ id: 'sg1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'S1', text: 'merhaba', review: 'approved' }],
        origin: { deliveredBy: 'Deniz Aras', deliveredAt: '2026-01-10', deliveryPlace: 'Antalya', mediumType: 'usb' },
        log: []
      }
    ]
  });
  const originTitle = SEC_TITLE.origin;
  const s5Title = SEC_TITLE.findings;
  // 1) Bölüm belge ekine TAŞINMIŞ: raporda çizilmez.
  c.report = { ...(c.report || {}), sections: { ...((c.report || {}).sections || {}), origin: false } };
  const H = htmlText(c);
  check('rapor: taşınan bölüm YOK', !H.includes(originTitle));
  check('rapor: diğer bölüm var', H.includes(s5Title));
  // 2) Ek belgesi: yalnız taşınan bölüm; kapak/içindekiler/imza yok.
  const annex = { id: 'la2', kind: 'sections', sections: ['origin'], label: 'TEKNİK BİLGİLER' };
  const doc = annexDocumentCase(c, annex);
  const HA = htmlText(doc);
  const UA = await udfText(doc);
  const DA = await docxText(doc);
  checkShared('ek belgesi: bölüm başlığı', originTitle, HA, UA, DA);
  check('ek belgesi: kapak yok', !HA.includes(REPORT_TYPES.hukuk.heading));
  check('ek belgesi: içindekiler yok', !HA.includes(SEC_TITLE.contents));
  check('ek belgesi: içindekiler kapalı (model)', doc.report.sections.contents === false);
  check('ek belgesi: imza yok', !HA.includes('Bilirkişi imza'));
  check('ek belgesi: uygulama adı yok', !/AKİS/.test(UA) && !/AKİS/.test(DA));
  // 3) Rapor içi ek belgesi: yalnız o ek.
  const c2 = withMaterial();
  const doc2 = annexDocumentCase(c2, { id: 'la3', kind: 'sections', sections: ['fileInventory'] });
  const H2 = htmlText(doc2);
  check('ek belgesi: yalnız DOSYA TEKNİK ENVANTERİ', H2.includes('DOSYA TEKNİK ENVANTERİ') && !H2.includes('ZİNCİRLEME MUHAFAZA'));
  // 4) Serbest ek belgesi.
  const doc3 = annexDocumentCase(c2, { id: 'la4', kind: 'custom', title: 'TAPU KAYDI', content: 'Tapu kaydı incelenmiştir.' });
  const H3 = htmlText(doc3);
  checkShared('serbest ek: başlık', 'TAPU KAYDI', H3, await udfText(doc3), await docxText(doc3));
  check('serbest ek: içerik', H3.includes('Tapu kaydı incelenmiştir.'));
}


// Senaryo 46: fizikî dosya teslim/iade (v2.330). EK-1 bu kayıttan üretilir;
// ayrı teslim ve iade tutanakları KENDİ belgesidir ("Rapor eki N." öneki yok).
{
  console.log('\n[Senaryo 46] fizikî dosya teslim ve iade (v2.330)');
  const S = __schemaMod;
  const base = withMaterial();
  const c = S.normalizeCase({
    ...base,
    physicalFile: {
      handover: {
        delivered: true,
        at: '2026-11-20T09:30',
        deliveredBy: 'Zabıt Kâtibi Ayşe Yılmaz',
        receivedBy: 'Örnek Bilirkişi',
        folders: '2',
        pages: '',
        condition: 'sağlam',
        indexDelivered: 'no',
        indexNote: 'Mahkeme içeriği tek tek saymadı.',
        note: ''
      },
      items: [
        { id: 'pf1', type: 'usb', label: 'Kingston DT-1', serial: 'SN-111', seal: 'M-1', condition: 'sağlam', related: true, materialId: 'm1', opened: true, returned: true, returnSeal: 'M-1', returnCondition: 'sağlam' },
        { id: 'pf2', type: 'cd', label: 'CD-A', seal: 'M-2', condition: 'çizik', related: false, opened: false, returned: false },
        { id: 'pf3', type: 'dvd', label: 'DVD-B', seal: 'M-3', condition: 'sağlam', related: false, opened: false, returned: true, returnSeal: 'M-3', returnCondition: 'hasarlı' }
      ],
      returned: true,
      return: {
        at: '2026-11-25T16:00',
        returnedBy: 'Örnek Bilirkişi',
        receivedBy: 'Zabıt Kâtibi Ayşe Yılmaz',
        folders: '2',
        condition: 'sağlam',
        indexCompared: 'no',
        differences: 'CD-A bulunamadı; DVD-B kutusu hasarlı.',
        note: ''
      },
      documents: [{ id: 'd1', name: 'dizi-pusulasi.pdf', kind: 'index', at: '2026-11-20T09:35', size: 1200, note: '' }]
    }
  });
  const H = htmlText(c);
  const U = await udfText(c);
  const D = await docxText(c);

  // --- EK-1 üç çıktıda AYNI metni taşır
  checkShared('EK-1 başlığı', 'MATERYAL TESLİM VE İADE TUTANAĞI', H, U, D);
  checkShared('teslim tablosu başlığı', REPORT_TEXT.physicalHandoverHeading, H, U, D);
  checkShared('teslim eden görevli', 'Zabıt Kâtibi Ayşe Yılmaz', H, U, D);
  checkShared('materyal tablosu başlığı', REPORT_TEXT.physicalItemsHeading, H, U, D);
  checkShared('materyal etiketi', 'Kingston DT-1', H, U, D);
  checkShared('iade edilmeyen materyal METNİ', REPORT_TEXT.physicalNotReturned, H, U, D);
  checkShared('mühür değişti METNİ', REPORT_TEXT.physicalChanged, H, U, D);
  checkShared('iade tablosu başlığı', REPORT_TEXT.physicalReturnHeading, H, U, D);
  checkShared('eksik materyal uyarısı', REPORT_TEXT.physicalMissingWarning, H, U, D);
  checkShared('dizi pusulası verilmedi uyarısı', REPORT_TEXT.physicalNoIndexWarning, H, U, D);
  checkShared('ilişkili kayıt takma adı', 'KAYIT-01', H, U, D);
  check('EK-1 uydurma sayfa sayısı yazmaz', !/Sayfa sayısı[\s\S]{0,40}\d+/.test(H));
  check('fizikî blokta uygulama adı yok', !/AKİS/.test(U) && !/AKİS/.test(D));

  // --- Kayıt YOKSA: bölüm ÇİZİLMEZ (v2.426). Neden, rapor iskeletindeki
  // "veri yok" rozetinde yazar; mahkemeye boş başlık/boş cümle gitmez.
  const cEmpty = S.normalizeCase({ ...withMaterial() });
  const HE = htmlText(cEmpty);
  const UE = await udfText(cEmpty);
  const DE = await docxText(cEmpty);
  check('kayıt yoksa teslim bölümü çizilmez (H)', !HE.includes(SEC_TITLE.handoverRecord));
  check('kayıt yoksa teslim bölümü çizilmez (U)', !UE.includes(SEC_TITLE.handoverRecord));
  check('kayıt yoksa teslim bölümü çizilmez (D)', !DE.includes(SEC_TITLE.handoverRecord));
  check(
    'kayıt yoksa "kayıt girilmemiştir" cümlesi basılmaz',
    ![HE, UE, DE].some((t) => t.includes(REPORT_TEXT.physicalAnnexEmpty))
  );
  check('kayıt yoksa "Teslim alındı" yazmaz', !HE.includes('Teslim alındı'));

  // --- AYRI TUTANAK BELGELERİ: kendi başlığı, imza alanı, "Rapor eki" YOK
  const docH = T_physicalTutanakCase(c, 'handover');
  const HH = htmlText(docH);
  const UH = await udfText(docH);
  const DH = await docxText(docH);
  checkShared('teslim tutanağı başlığı', 'FİZİKÎ DOSYA TESLİM TUTANAĞI', HH, UH, DH);
  checkShared('teslim tutanağı imza alanı', 'İmza:', HH, UH, DH);
  checkShared('teslim tutanağı teslim eden sütunu', 'TESLİM EDEN (Görevli)', HH, UH, DH);
  check('teslim tutanağında "Rapor eki" YOK', !HH.includes('Rapor eki') && !UH.includes('Rapor eki') && !DH.includes('Rapor eki'));
  // Kendi belgesidir: tek bölüm; başka bölüm basılmaz.
  check('teslim tutanağında yalnız tutanak başlığı', HH.includes('FİZİKÎ DOSYA TESLİM TUTANAĞI'));
  check('teslim tutanağında iade tablosu YOK', !HH.includes(REPORT_TEXT.physicalReturnHeading));
  check('teslim tutanağında kapak YOK', !HH.includes(REPORT_TYPES.hukuk.heading));
  check('teslim tutanağında içindekiler YOK', !HH.includes(SEC_TITLE.contents));
  // v2.434: `toc` anahtarı artık TANIMLI; kontrol boş yere geçmiyor.
  check('teslim tutanağında içindekiler kapalı (model)', docH.report.sections.contents === false);
  check('teslim tutanağında uygulama adı YOK', !/AKİS/.test(UH) && !/AKİS/.test(DH));

  const docR = T_physicalTutanakCase(c, 'return');
  const HR = htmlText(docR);
  const UR = await udfText(docR);
  const DR = await docxText(docR);
  checkShared('iade tutanağı başlığı', 'FİZİKÎ DOSYA İADE TUTANAĞI', HR, UR, DR);
  checkShared('iade tutanağı iade alan görevli', 'TESLİM ALAN (Görevli)', HR, UR, DR);
  checkShared('iade tutanağı fark açıklaması', 'CD-A bulunamadı; DVD-B kutusu hasarlı.', HR, UR, DR);
  checkShared('iade tutanağı eksik uyarısı', REPORT_TEXT.physicalMissingWarning, HR, UR, DR);
  check('iade tutanağında "Rapor eki" YOK', !HR.includes('Rapor eki'));
}

// Senaryo 46b (v2.426): İADE TUTARLILIĞI. Vaka düzeyinde "iade edildi"
// seçilip materyaller tek tek işaretlenmediyse rapor ÇELİŞKİ yazmaz:
// özet "kısmen kayıtlı" der, eksik uyarısı BİR KEZ basılır.
{
  console.log('\n[Senaryo 46b] iade tutarlılığı (v2.426)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    physicalFile: {
      handover: { delivered: true, at: '2026-11-20T09:30', deliveredBy: 'Görevli A', receivedBy: 'Örnek Bilirkişi' },
      items: [
        { id: 'i1', type: 'usb', label: 'USB-1', returned: true },
        { id: 'i2', type: 'usb', label: 'USB-2' }
      ],
      returned: true,
      return: { at: '2026-11-25T16:00', returnedBy: 'Örnek Bilirkişi', receivedBy: 'Görevli A' }
    }
  });
  const H = htmlText(c);
  const U = await udfText(c);
  const D = await docxText(c);
  checkShared('iade kısmi özeti', REPORT_TEXT.physicalReturnPartial, H, U, D);
  const countOf = (t, s) => t.split(s).length - 1;
  check('iade özeti "İade edildi" demez (H)', countOf(H, REPORT_TEXT.physicalReturned) === 1, String(countOf(H, REPORT_TEXT.physicalReturned)));
  check('iade özeti "İade edildi" demez (U)', countOf(U, REPORT_TEXT.physicalReturned) === 1, String(countOf(U, REPORT_TEXT.physicalReturned)));
  check('iade özeti "İade edildi" demez (D)', countOf(D, REPORT_TEXT.physicalReturned) === 1, String(countOf(D, REPORT_TEXT.physicalReturned)));
  check('eksik uyarısı BİR kez (H)', countOf(H, REPORT_TEXT.physicalMissingWarning) === 1, String(countOf(H, REPORT_TEXT.physicalMissingWarning)));
  check('eksik uyarısı BİR kez (U)', countOf(U, REPORT_TEXT.physicalMissingWarning) === 1, String(countOf(U, REPORT_TEXT.physicalMissingWarning)));
  check('eksik uyarısı BİR kez (D)', countOf(D, REPORT_TEXT.physicalMissingWarning) === 1, String(countOf(D, REPORT_TEXT.physicalMissingWarning)));
}

// Senaryo 47: belge paketi (ZIP) HER BELGEYİ İKİ BİÇİMDE taşır (v2.331).
// NEDEN: v2.325–v2.330 ZIP yalnız UDF içeriyordu; kullanıcı "Word kopyaları da
// gelsin" dedi. Ölçüt: her belge için .udf VE .docx; manifest v2 ayrı satır +
// ayrı SHA-256; SHA256SUMS.txt her dosya için bir satır.
{
  console.log('\n[Senaryo 47] belge paketi: UDF + DOCX (v2.331)');
  const c = __schemaMod.normalizeCase(
    baseCase({
      letter: { place: 'Antalya' },
      // v2.685 — Rapor çıktısı kapısı en az bir onaylı bölüm ister; ZIP
      // yapısını sınamak için geçerli bir kayıt verilir.
      materials: withMaterial().materials,
      letterAnnexes: [
        { id: 'la1', kind: 'report' },
        { id: 'la2', kind: 'sections', sections: ['levels'], label: 'TEKNİK BİLGİLER' }
      ]
    })
  );
  downloads.length = 0;
  setCase(c);
  await buildDocumentsZip();
  check('ZIP indirildi', downloads.length === 1, `${downloads.length} indirme`);
  const zipName = downloads[0].name;
  check('ZIP adı .zip', /\.zip$/.test(zipName), zipName);
  const zip = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir);
  const udfs = names.filter((n) => n.endsWith('.udf'));
  const docxs = names.filter((n) => n.endsWith('.docx'));
  check('ZIP en az iki UDF içerir', udfs.length >= 2, udfs.join(', '));
  check('ZIP her belge için DOCX içerir', docxs.length === udfs.length, `udf=${udfs.length} docx=${docxs.length}`);
  check('UDF ve DOCX adları eşleşir', udfs.every((u) => docxs.includes(u.replace(/\.udf$/, '.docx'))), docxs.join(', '));
  // v2.394 — EK-1 rapor adı tek indirme ve ZIP'te aynı: EK-01 + tarih.
  check('rapor UDF adı EK-01', udfs.some((n) => /^EK-01_Bilirkisi_Raporu_/.test(n)), udfs.join(', '));
  check('belgeler.json var', names.includes('belgeler.json'));
  check('SHA256SUMS.txt var', names.includes('SHA256SUMS.txt'));
  const man = JSON.parse(await zip.file('belgeler.json').async('string'));
  check('manifest şeması v2', man.schema === 'akis.documents.v2', man.schema);
  check('hash algoritması yazılı', man.hashAlgorithm === 'SHA-256', man.hashAlgorithm);
  check('manifest ürün sürümü taşımaz', !('appVersion' in man) && man.manifestVersion === 2, JSON.stringify({ appVersion: man.appVersion, manifestVersion: man.manifestVersion }));
  check('manifest her dosya için satır', man.documents.length === udfs.length + docxs.length, `${man.documents.length}`);
  check('her satırda biçim var', man.documents.every((d) => d.format === 'udf' || d.format === 'docx'));
  check('her satırda 64 hex sha256', man.documents.every((d) => /^[0-9a-f]{64}$/.test(d.sha256)));
  check('her satırda bayt ve dosya adı', man.documents.every((d) => d.bytes > 0 && names.includes(d.file)));
  check('üst yazı satırı annexNo null', man.documents.filter((d) => d.kind === 'letter').every((d) => d.annexNo === null));
  check('rapor satırı EK-1', man.documents.filter((d) => d.kind === 'report').every((d) => d.annexNo === 'EK-1'));
  const sums = (await zip.file('SHA256SUMS.txt').async('string')).trim().split('\n');
  check('SHA256SUMS satır sayısı', sums.length === man.documents.length, `${sums.length}`);
  check('SHA256SUMS biçimi', sums.every((l) => /^[0-9a-f]{64} {2}.+\.(udf|docx)$/.test(l)), sums[0]);
  check('SHA256SUMS dosya adları manifestle aynı',
    sums.map((l) => l.slice(66)).sort().join('|') === man.documents.map((d) => d.file).sort().join('|'));
  // DOCX gerçekten Word paketi mi (zip yapısı)?
  const oneDocx = await JSZip.loadAsync(Buffer.from(await zip.file(docxs[0]).async('arraybuffer')));
  check('DOCX word/document.xml taşır', !!oneDocx.file('word/document.xml'));
  // UDF gerçekten UYAP paketi mi?
  const oneUdf = await JSZip.loadAsync(Buffer.from(await zip.file(udfs[0]).async('arraybuffer')));
  check('UDF content.xml taşır', !!oneUdf.file('content.xml'));
}

// Senaryo 50: tarafsızlık beyanı — 56.12 anlamı, üç çıktı (v2.341).
// KURAL: alan "hâl beyanı"dır (engel bulunmadığı / açıklama + merci);
// taahhüt metni değildir. Boşsa satır basılmaz; uydurma yok.
{
  console.log('\n[Senaryo 50] tarafsızlık beyanı (v2.341)');
  const c = __schemaMod.normalizeCase(withMaterial());
  c.report.impartiality = 'Tarafsızlığı ve bağımsızlığı etkileyebilecek bir hâl bulunmamaktadır.';
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('beyan etiketi 56.12', 'TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI', H, U, D);
  checkShared('beyan metni', 'etkileyebilecek bir hâl bulunmamaktadır', H, U, D);
  check('eski taahhüt etiketi kalktı', !H.includes('TARAFSIZLIK / BAĞIMSIZLIK BEYANI'));
  const c2 = __schemaMod.normalizeCase(withMaterial());
  const H2 = htmlText(c2);
  check('boş beyan satır basmaz', !H2.includes('TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI'));
}


// Senaryo 51: kullanıcı varsayılan metni üç çıktıda (v2.342). Alan boşsa
// ETKİN varsayılan basılır; metin dosyaya yazılmaz (model boş kalır).
{
  console.log('\n[Senaryo 51] kullanıcı varsayılan metni (v2.342)');
  localStorageStub.setItem('akis.defaults', JSON.stringify({ methodText: 'KULLANICI YÖNTEM METNİ' }));
  const c = __schemaMod.normalizeCase(withMaterial());
  c.report.methodText = '';
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('kullanıcı varsayılanı (yöntem)', 'KULLANICI YÖNTEM METNİ', H, U, D);
  check('model alanı BOŞ kaldı', c.report.methodText === '');
  localStorageStub.removeItem('akis.defaults');
  const c2 = __schemaMod.normalizeCase(withMaterial());
  c2.report.methodText = '';
  const H2 = htmlText(c2);
  check('varsayılan silinince kod metni döner', H2.includes('SHA-256') && !H2.includes('KULLANICI YÖNTEM METNİ'));
}


// Senaryo 52: bilirkişi anlatımı ve dürüst sınırlar üç çıktıda (v2.347).
{
  console.log('\n[Senaryo 52] bilirkişi anlatımı (v2.347)');
  // ASR satırı OLAN kayıt: doğrulama cümlesi görünmeli.
  const m1 = { transcribedWithModel: 'Xenova/whisper-small', asrAt: '2026-02-01T10:00:00Z' };
  const c = __schemaMod.normalizeCase({ ...withMaterial(m1), report: { sections: { integrity: true } } });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('yöntem birinci kişi', 'İnceleme yöntemi: İnceleme kapsamında', H, U, D);
  checkShared('SHA-256 ilgili bölüme atıf', 'SHA-256 doğrulaması ilgili bölümlerde gösterilmiştir', H, U, D);
  checkShared('bütünlük notu sınırı', 'kanıtlamaz', H, U, D);
  check('elle doldurulmalıdır kalktı (üç çıktı)', !(H + U + D).includes('elle doldurulmalıdır'));
  check('ASR/yapay zekâ jargonu yok', !/(\bASR\b|yapay zekâ|model çıktısı)/i.test(H + U + D));
}


// Senaryo 54: veri yokken boş tablo basılmaz (v2.350). Üç çıktı aynı cümleleri
// verir; "—" satırları ve görünmez karakter (ZWSP) olmaz.
{
  console.log('\n[Senaryo 54] boş tablo yerine tek cümle (v2.350)');
  const c = __schemaMod.normalizeCase({ id: 'c0', fileNo: '2026/TEST', materials: [], questions: [] });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('envanter boş cümlesi', 'İncelemeye sunulan ses kaydı bulunmamaktadır.', H, U, D);
  checkShared('konuşmacı boş cümlesi', 'Konuşmacı etiketi girilmemiştir.', H, U, D);
  check('boş envanter bölümü çizilmez', !H.includes('DOSYA TEKNİK ENVANTERİ') && !U.includes('DOSYA TEKNİK ENVANTERİ') && !D.includes('DOSYA TEKNİK ENVANTERİ'));
  check('boş muhafaza bölümü çizilmez', !H.includes('ZİNCİRLEME MUHAFAZA') && !U.includes('ZİNCİRLEME MUHAFAZA') && !D.includes('ZİNCİRLEME MUHAFAZA'));
  check('görünmez karakter (ZWSP) yok', !(H + U + D).includes('\u200b'));
  check('boş envanterde sütun başlığı basılmaz', !H.includes('DOSYA BİÇİMİ') && !U.includes('DOSYA BİÇİMİ') && !D.includes('DOSYA BİÇİMİ'));
  check('boş konuşmacıda sütun başlığı basılmaz', !H.includes('YAŞ ARALIĞI') && !U.includes('YAŞ ARALIĞI') && !D.includes('YAŞ ARALIĞI'));
}

// Senaryo 55: dava konusu ≠ inceleme konusu (v2.354). Künyede dava konusu,
// §1'de YALNIZ inceleme konusu yazılır; aynı metni iki kez basmak yanıltıcıydı
// (Hukuk türünde "DAVA KONUSU" ile "İnceleme konusu" aynı cümleyi gösteriyordu).
// İnceleme konusu boşsa satır HİÇ yazılmaz (uydurma "—" yok).
// Not: dava konusu EK-5 teslim kontrolünde de görünür (listenin doğası); bu
// yüzden "tekrar yok" ölçütü §1 bloğu içinde aranır.
{
  console.log('\n[Senaryo 55] dava konusu ve inceleme konusu ayrı (v2.354)');
  const EXAM = 'Ses kayıtlarının çözümlenmesi ve beyanların tespiti';
  const SUBJ = 'Depozito iadesi talebi';
  const c = __schemaMod.normalizeCase({
    ...withMaterial(),
    reportType: 'hukuk',
    subject: SUBJ,
    examinationSubject: EXAM,
    assignmentScope: 'KAPSAM İŞARETİ'
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  // §1 bloğu: görevlendirme başlığından sorular başlığına kadar.
  const sec = (s) => {
    const i = s.indexOf('GÖREVLENDİRME, İNCELEMENİN KONUSU');
    const j = s.indexOf('BİLİRKİŞİNİN CEVAPLAMASI', i);
    return i < 0 ? '' : s.slice(i, j > i ? j : i + 600);
  };
  for (const [name, out] of [['HTML', H], ['UDF', U], ['DOCX', D]]) {
    check(`§1 inceleme konusu satırı (${name})`, sec(out).includes('Teknik inceleme konusu:') && sec(out).includes(EXAM), sec(out).replace(/\s+/g, ' ').slice(0, 90));
    check(`§1 dava konusunu TEKRARLAMAZ (${name})`, !sec(out).includes(SUBJ), sec(out).replace(/\s+/g, ' ').slice(0, 90));
  }

  const c2 = __schemaMod.normalizeCase({ ...withMaterial(), reportType: 'hukuk', subject: SUBJ, assignmentScope: 'KAPSAM İŞARETİ' });
  const H2 = htmlText(c2), U2 = await udfText(c2), D2 = await docxText(c2);
  for (const [name, out] of [['HTML', H2], ['UDF', U2], ['DOCX', D2]]) {
    check(`inceleme konusu boşsa satır yok (${name})`, !sec(out).includes('Teknik inceleme konusu:'), sec(out).replace(/\s+/g, ' ').slice(0, 90));
  }
}

// Senaryo 56: çalışma notları rapora SIZMAZ (v2.356). Not kişisel defterdir;
// üç çıktıda da (HTML/DOCX/UDF) görünmemelidir. Görünürse "bulgu" sanılır.
{
  console.log('\n[Senaryo 56] çalışma notları rapora sızmaz (v2.356)');
  const NOTE = 'NOT-SIZMA-TESTI: dizi pusulasında 2. sayfa eksik';
  const c = __schemaMod.normalizeCase({
    ...withMaterial(),
    subject: 'Depozito iadesi talebi',
    notebook: [
      { id: 'n1', at: '2026-11-10T09:00:00.000Z', text: NOTE, materialId: 'm1', segmentId: 'sg1', timecode: '00:00:00' },
      { id: 'n2', at: '2026-11-10T09:05:00.000Z', text: 'davacı vekili 14:20 itiraz etti', pinned: true }
    ],
    report: { sections: { ...RECORD_SECTIONS, qualityControl: true, scopeNote: true, privacy: true } }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  check('not defteri kayıtta duruyor', c.notebook.length === 2);
  for (const [name, out] of [['HTML', H], ['UDF', U], ['DOCX', D]]) {
    check(`not metni raporda YOK (${name})`, !out.includes('NOT-SIZMA-TESTI'), out.slice(0, 0));
    check(`ikinci not raporda YOK (${name})`, !out.includes('davacı vekili 14:20 itiraz etti'));
  }
  // Paket çıktısında (dışa aktarım) istenirse çıkarılabilir; kopya üretir.
  const stripped = __schemaMod.caseWithoutNotebook(c);
  check('paket kopyası notsuz', stripped.notebook.length === 0 && c.notebook.length === 2);
}

// Senaryo 59: tablo stili (v2.372). DOCX tablo kenarlığı stile göre değişir;
// metin AYNI kalır. grid=çift yön, lines=yalnız yatay, plain=tümü nil.
// UDF değişmez (UYAP şablonu) — ayrıntı dürüst sınır olarak belgelenir.
{
  console.log('\n[Senaryo 59] tablo stili (v2.372)');
  async function docxRaw(c) {
    downloads.length = 0; setCase(c); await makeDocx();
    const buf = Buffer.from(await downloads[0].blob.arrayBuffer());
    const zip = await JSZip.loadAsync(buf);
    return zip.file('word/document.xml').async('string');
  }
  const mk = (style, density) => {
    const c = withMaterial();
    c.report = { format: { tableStyle: style, density: density || 'comfortable' } };
    return c;
  };
  const gRaw = await docxRaw(mk('grid'));
  const lRaw = await docxRaw(mk('lines'));
  const pRaw = await docxRaw(mk('plain'));
  check('grid: sol/sağ kenar single', /<w:left w:val="single"/.test(gRaw) && /<w:right w:val="single"/.test(gRaw));
  check('lines: sol/sağ nil, alt single', /<w:left w:val="nil"/.test(lRaw) && /<w:right w:val="nil"/.test(lRaw) && /<w:bottom w:val="single"/.test(lRaw));
  check('plain: tümü nil', /<w:top w:val="nil"\/>/.test(pRaw) && /<w:insideH w:val="nil"/.test(pRaw));
  // v2.568 — UDF de aynı stili uygular: grid=15, lines=5, plain=0.
  const gU = await udfRaw(mk('grid'));
  const lU = await udfRaw(mk('lines'));
  const pU = await udfRaw(mk('plain'));
  check('UDF grid: tam çerçeve (borderSpec 15)', /borderSpec="15"/.test(gU), '');
  check('UDF lines: yalnız yatay (borderSpec 5)', /borderSpec="5"/.test(lU), '');
  check('UDF plain: kenarlık yok (borderSpec 0)', /borderSpec="0"/.test(pU) || /border="borderNone"/.test(pU), '');
  check('UDF hücre kenar rengi taşır', /<cell[^>]*borderColor="-\d+"/.test(gU), '');
  // Metin stil değişince AYNI.
  const gT = await docxText(mk('grid'));
  const pT = await docxText(mk('plain'));
  check('metin stil değişince aynı', gT === pT);
  // Yoğunluk: sıkı rejimde hücre üst/alt dolgusu küçülür (95 → 40).
  const cRaw = await docxRaw(mk('lines', 'compact'));
  check('sıkı yoğunluk hücre dolgusu 40', /<w:top w:w="40"/.test(cRaw));
}


// Senaryo 60: v2.382 — DOCX tablo genişlikleri, sayfa kırılımı, roller, kanıt durumu.
console.log('\n[Senaryo 60] içerik denetimi düzeltmeleri (v2.382)');
{
  const c = withMaterial();
  c.reportType = 'hukuk';
  c.speakers = [{ id: 'ps1', code: 'K1', label: 'Kiracı', role: 'complainant', notes: 'Her iki kayıtta da konuşan kişi (uzman eşleştirmesi).' }];
  c.materials[0].speakers = [{ id: 'spA', code: 'S1', name: 'Kiracı', label: 'Kiracı', personId: 'ps1', role: 'complainant' }];
  c.materials[0].segments[0].speaker = 'Kiracı';
  const m2 = JSON.parse(JSON.stringify(c.materials[0]));
  m2.id = 'm2'; m2.name = 'b.wav'; m2.fileName = 'b.wav';
  m2.segments = [{ ...c.materials[0].segments[0], id: 'sg2', text: 'dünya', review: 'inaudible' }];
  m2.speakers = [{ ...c.materials[0].speakers[0], id: 'spB' }];
  c.materials.push(m2);
  c.questions = [{ id: 'q1', question: 'Soru?', answer: 'Cevap.', evidence: [{ materialId: 'm2', segmentId: 'sg2' }] }];
  c.report = { sections: { summary: true, speakers: true, speakerDurations: true, fileInventory: true, answers: true } };
  downloads.length = 0; setCase(c); await makeDocx();
  const zip = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const raw = await zip.file('word/document.xml').async('string');
  const tables = [...raw.matchAll(/<w:tbl>[\s\S]*?<\/w:tbl>/g)].map((m) => m[0]);
  // v2.793 — kişi tablosunun son sütunu EŞLEŞTİRME (eski BÖLÜM / NOT).
  const speakerTable = tables.find((t) => t.includes('EŞLEŞTİRME'));
  const durTable = tables.find((t) => t.includes('İLK DUYULMA – SON DUYULMA') && !t.includes('KİŞİ KODU'));
  const invTable = tables.find((t) => t.includes('SHA-256') && t.includes('DOSYA ADI'));
  const cols = (t) => [...(t || '').matchAll(/<w:gridCol w:w="(\d+)"/g)].map((m) => Number(m[1]));
  const sc = cols(speakerTable), dc = cols(durTable), ic = cols(invTable);
  check('konuşmacı tablosu toplam 10206', sc.reduce((a, b) => a + b, 0) === 10206, String(sc));
  check('konuşmacı son sütun geniş (300 değil)', sc[sc.length - 1] > 1500, String(sc[sc.length - 1]));
  check('süre tablosu toplam 10206', dc.reduce((a, b) => a + b, 0) === 10206, String(dc));
  check('süre son sütun geniş (300 değil)', dc[dc.length - 1] > 2000, String(dc[dc.length - 1]));
  check('envanter SHA sütunu geniş', ic[ic.length - 1] > 3000, String(ic[ic.length - 1]));
  check('sayfa sonu sayısı <= 10', (raw.match(/w:type="page"/g) || []).length <= 10, String((raw.match(/w:type="page"/g) || []).length));
  check('özet tablosu keepNext taşır', /<w:keepNext\/>/.test(raw));
  const txt = await docxText(c);
  check('hukuk rolü DAVACI', txt.includes('DAVACI'));
  check('ceza rolü yok', !txt.includes('Müşteki') && !txt.includes('Şüpheli'));
  check('anlaşılmadı dayanağı işaretli', txt.includes('Anlaşılmadı — kanıt olarak kullanılamaz'));
}


// Senaryo 61 (v2.383): okuma metninde kontrol durumu + kısa kayıt adı.
// KULLANICI BULGUSU: anlaşılmadı bölümünün metni okuma metninde duruyor ama
// kontrol durumu görünmüyordu; okuma metni tek başına doğrulanmış izlenimi
// veriyordu. Ayrıca uzun WAV adları konuşmacı tablosunda bölünüyordu.
console.log('\n[Senaryo 61] okuma metni durumu + kısa kayıt adı (v2.383)');
{
  const c = withMaterial();
  c.report = { anonRecords: false }; // v2.383 davranışı: kısa ad + eşleme
  c.materials[0].name = 'ses_01_uzun_dosya_adi.wav';
  c.materials[0].speakers = [{ id: 'sp1', code: 'S1', name: 'Kiracı', label: 'Kiracı', role: 'complainant', gender: 'unspecified' }];
  c.materials[0].segments = [
    { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'merhaba', review: 'approved' },
    { id: 'g2', start: '00:00:05.000', end: '00:00:10.000', speaker: 'Kiracı', speakerId: 'sp1', text: 'ikinci kısım', review: 'inaudible' }
  ];
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('okuma metni onay durumu', 'S1 · Kiracı', H, U, D);
  check('onaylı durum etiketi tekrarlanmaz', !H.includes('· Onaylandı'), true);
  checkShared('okuma metni anlaşılmadı durumu', 'S1 · Kiracı · Anlaşılmadı', H, U, D);
  checkShared('okuma metni anlaşılmadı metni KORUNUR', 'ikinci kısım', H, U, D);
  checkShared('kısa kayıt adı', 'Kayıt 1', H, U, D);
  checkShared('kayıt eşlemesi tam adı taşır', 'Kayıt 1 = ses_01_uzun_dosya_adi.wav', H, U, D);
}


// Senaryo 62 (v2.384 → v2.841): kanıt tablosunda KISA durum; iki okuma tablo
// altındaki HİZALI MİNİ TABLODA (bölüm no, zaman, 1. okuma, 2. okuma, seçilen).
// Belirsizlik raporda GİZLENMEZ, yalnız yer değiştirir.
console.log('\n[Senaryo 62] belirsiz okuma: kısa hücre + hizalı mini tablo (v2.841)');
{
  const c = withMaterial();
  c.materials[0].segments = [
    { id: 'g1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'K', text: 'merhaba', review: 'approved' },
    { id: 'g2', start: '00:00:05.000', end: '00:00:10.000', speaker: 'K', text: 'hesabı göndereceğim', review: 'ambiguous', reading1: 'göndereceğim', reading2: 'göndermeyeceğim', chosen: 'göndereceğim' },
    { id: 'g3', start: '00:00:10.000', end: '00:00:15.000', speaker: 'K', text: 'babamda', review: 'ambiguous', reading1: 'babamda', reading2: 'babanda' }
  ];
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('belirsiz okuma tablosu var', REPORT_TEXT.ambiguousNotePrefix, H, U, D);
  checkShared('tablo başlığı SEÇİLEN', 'SEÇİLEN', H, U, D);
  checkShared('tablo iki okumayı ayrı sütunda taşır', 'göndermeyeceğim', H, U, D);
  checkShared('tablo seçimsizde "seçilmedi" yazar', 'seçilmedi', H, U, D);
  checkShared('tablo bölüm no taşır', 'B002', H, U, D);
  checkShared('tablo zaman aralığı taşır', '00:05.000 – 00:10.000', H, U, D);
}


// Senaryo 63 (v2.385): her kayıt YENİ SAYFADAN başlar; ikinci kaydın deşifre
// tablosu 5 satırın tamamını taşır ve başlık satırı tekrar eder.
console.log('\n[Senaryo 63] her kayıt yeni sayfa + ikinci tablo 5 satır (v2.385)');
{
  const mk = (n) => {
    const c = withMaterial();
    const seg = (i, t) => ({ id: 'g' + i, start: '00:00:0' + i + '.000', end: '00:00:0' + (i + 1) + '.000', speaker: 'K', text: t, review: 'approved' });
    c.materials[0].segments = [seg(1, 'bir'), seg(2, 'iki')];
    if (n > 1) {
      const m2 = JSON.parse(JSON.stringify(c.materials[0]));
      m2.id = 'm2';
      m2.name = 'b.wav';
      m2.segments = [seg(1, 'bir'), seg(2, 'iki'), seg(3, 'üç'), seg(4, 'dört'), seg(5, 'beş')];
      c.materials.push(m2);
    }
    return c;
  };
  const readDoc = async (c) => {
    downloads.length = 0;
    setCase(c);
    await makeDocx();
    const zip = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
    return zip.file('word/document.xml').async('string');
  };
  const one = await readDoc(mk(1));
  const two = await readDoc(mk(2));
  const pages = (x) => (x.match(/w:type="page"/g) || []).length;
  check('ikinci kayıt bir sayfa sonu ekler', pages(two) === pages(one) + 1, `${pages(one)} -> ${pages(two)}`);
  const th = REPORT_TEXT.recordTranscriptHeading;
  const i1 = two.indexOf(th);
  const i2 = two.indexOf(th, i1 + 1);
  check('iki deşifre tablosu var', i1 > 0 && i2 > i1);
  const t0 = two.indexOf('<w:tbl>', i2);
  const t1 = two.indexOf('</w:tbl>', t0);
  const table = two.slice(t0, t1);
  const rows = (table.match(/<w:tr>/g) || []).length;
  check('ikinci tablo 6 satır (başlık + 5 veri)', rows === 6, String(rows));
  check('başlık satırı sonraki sayfada tekrar eder', /<w:tblHeader w:val="true"\/>/.test(table));
  check('satırlar bölünmez (cantSplit)', (table.match(/<w:cantSplit\/>/g) || []).length === 6, String((table.match(/<w:cantSplit\/>/g) || []).length));
}


// Senaryo 64 (v2.386): kurumsal belge tasarımı — üst/alt bilgi, künye, tablo
// teması, kapak eki. Yalnız GÖRSEL; içerik değişmez.
console.log('\n[Senaryo 64] kurumsal tasarım: üst/alt bilgi + künye + tema (v2.386)');
{
  const mk = (fmt) => {
    const c = withMaterial();
    c.fileNo = '2026/214 E.';
    c.court = 'Antalya 4. Asliye Hukuk Mahkemesi';
    c.plaintiff = 'Deniz Aras';
    c.defendant = 'Mert Yalçın';
    c.expertName = 'Örnek Bilirkişi';
    c.registryNo = 'B-1234';
    c.report = { format: fmt || {}, impartiality: 'Engel bulunmamaktadır.' };
    return c;
  };
  const doc = async (c) => {
    downloads.length = 0;
    setCase(c);
    await makeDocx();
    const zip = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
    return {
      doc: await zip.file('word/document.xml').async('string'),
      hdr: await zip.file('word/header1.xml').async('string'),
      ftr: await zip.file('word/footer1.xml').async('string')
    };
  };
  const d1 = await doc(mk());
  check('üst bilgi: sol rapor başlığı', /BİLİRKİŞİ RAPORU/.test(d1.hdr));
  check('üst bilgi: sağ rapor no', /RAPOR NO: R-2026-C1/.test(d1.hdr));
  check('üst bilgi: ince gri çizgi', /w:bottom w:val="single" w:sz="4" w:color="BFC7CF"/.test(d1.hdr));
  check('alt bilgi: sol rapor tarihi', /RAPOR TARİHİ: 10\.02\.2026/.test(d1.ftr));
  check('alt bilgi: gerçek PAGE / NUMPAGES', /w:instr="PAGE"/.test(d1.ftr) && /w:instr="NUMPAGES"/.test(d1.ftr));
  check('üst bilgide Dosya No yok', !/Dosya No/.test(d1.hdr));
  check('alt bilgide uzmanlık alanı yok', !/56\.12/.test(d1.ftr));
  check('sayfa numarası 1den başlar', /<w:pgNumType w:start="1"\/>/.test(d1.doc));
  check('nötr tablo: açık gri başlık', /w:shd w:fill="EDF1F5"/.test(d1.doc));
  check('nötr tablo: koyu mavi dolgu YOK', !/w:shd w:fill="1C426B"/.test(d1.doc));
  const d2 = await doc(mk({ tableTheme: 'classic' }));
  check('klasik tema: koyu mavi başlık dolgusu', /w:shd w:fill="1C426B"/.test(d2.doc));

  // UDF: aynı tercihler metin/XML düzeyinde.
  const udf = async (c) => {
    downloads.length = 0;
    setCase(c);
    await makeUdf();
    const zip = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
    return zip.file('content.xml').async('string');
  };
  const u1 = await udf(mk());
  check('UDF nötr tablo: açık başlık dolgusu', /fillColor="-1380106"/.test(u1));
  check('UDF nötr: koyu mavi başlık dolgusu YOK', !/fillColor="-14925205"/.test(u1));
  const u2 = await udf(mk({ tableTheme: 'classic' }));
  check('UDF klasik: koyu mavi başlık dolgusu', /fillColor="-14925205"/.test(u2));
}

// Senaryo 65: BÖLÜM ARŞİVİ (v2.389). Arşivli bölüm ÜÇ çıktıda da yoktur;
// kilit kaldırılınca bölüm geri gelir. Veri silinmez (kanıt yerinde).
{
  console.log('\n[Senaryo 65] bölüm arşivi (v2.389)');
  const s5Title = __schemaMod.REPORT_SECTION_DEFS.find((d) => d.key === 'findings').title;
  const c = __schemaMod.normalizeCase({
    ...withMaterial(),
    report: { sections: { findings: true, origin: true }, archived: { findings: true } }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  for (const [name, text] of [['HTML', H], ['UDF', U], ['DOCX', D]]) {
    check(`${name}: arşivli bölüm yok`, !text.includes(s5Title));
  }
  check('arşiv normalize ile kapalı', c.report.sections.findings === false);
  check('kanıt yerinde (segment duruyor)', (c.materials[0].segments || []).length > 0);
  // Kilit kaldırılınca bölüm geri gelir (kullanıcı kararı).
  const c2 = __schemaMod.normalizeCase({
    ...c,
    report: { ...c.report, archived: {}, sections: { ...c.report.sections, findings: true } }
  });
  const H2 = htmlText(c2);
  check('arşivden çıkınca bölüm gelir', H2.includes(s5Title));
}

// Senaryo 66: bilirkişi UNVANI ayrı alan (v2.391). Rapor imza bloğunda ve
// üst yazı imza bloğunda unvan yazılır; uzmanlık alanı künyede kalır.
{
  console.log('\n[Senaryo 66] bilirkişi unvanı (v2.391)');
  const c = __schemaMod.normalizeCase({
    ...withMaterial(),
    expert: { name: 'Ayşe Yılmaz', title: 'Doç. Dr.', registryNo: 'R-9', field: '56.12' }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('raporda imza unvanı', 'Doç. Dr.', H, U, D);
  checkShared('raporda uzmanlık alanı künyede', 'UZMANLIK ALANI', H, U, D);
  const HL = letterPaperHtml(c).replace(/<[^>]+>/g, '\n');
  const UL = await udfTextLetter(c), DL = await docxTextLetter(c);
  checkShared('üst yazıda imza unvanı', 'Doç. Dr.', HL, UL, DL);
}

// Senaryo 67: "Rapor alanları" — eksik 7 tablonun sütunları üç çıktıda süzülür
// (v2.392). Kullanıcı: "teslim/iade materyalleri, işlem günlüğü, gösterim
// anahtarı, son kontrol, gömülü bilgi, bütünlük, ASR tablolarının sütunlarını
// da rapor alanlarına ekle."
{
  console.log('\n[Senaryo 67] eksik 7 tablonun sütunları (v2.392)');
  const S = __schemaMod;
  const mk = (columns) =>
    S.normalizeCase({
      ...withMaterial({
        sha256: 'deadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeef',
        log: [{ at: '2026-02-01T10:00:00Z', event: 'teslim', detail: 'kayıt alındı' }],
        transcribedWithModel: 'Xenova/whisper-small',
        asrAt: '2026-02-01T10:05:00Z',
        origin: {
          embedded: { source: 'MP4/M4A', recordingAt: '2026-03-12T14:20:00.000Z', software: 'PhoneRecorder 2.0' }
        }
      }),
      physicalFile: {
        handover: { delivered: true, at: '2026-11-20T09:30', deliveredBy: 'Zabıt Kâtibi' },
        items: [{ id: 'pf1', type: 'usb', label: 'Kingston DT-1', serial: 'SN-111', seal: 'M-1', condition: 'sağlam', related: true, materialId: 'm1', returned: true }],
        returned: true,
        return: { at: '2026-11-25T16:00', returnedBy: 'Örnek Bilirkişi', receivedBy: 'Zabıt Kâtibi' }
      },
      report: {
        includeEmbedded: true,
        sections: {
          handoverRecord: true, custodyLog: true, notationKey: true, finalChecklist: true,
          embeddedInfo: true, integrity: true, transcriptionMethod: true
        },
        columns
      }
    });

  // Her tablodan BİR sütun kapatılır; o sütunun AYIRT EDİCİ değeri/başlığı
  // üç çıktıda da görünmemeli, kalan sütun korunmalı.
  const off = mk({
    // Envanter (s3 varsayılan açık) da SHA-256 basar; yalnız bütünlük sütununu
    // sınamak için envanterdeki özeti de kapatıyoruz.
    inventory: { sha256: false },
    physicalItems: { serial: false },
    custodyLog: { detail: false },
    notationKey: { meaning: false },
    finalChecklist: { detail: false },
    embedded: { software: false },
    integrity: { sha256: false },
    transcription: { tool: false }
  });
  const H = htmlText(off), U = await udfText(off), D = await docxText(off);
  // Kapatılan değerler (üç çıktıda da YOK).
  for (const [label, val] of [
    ['teslim materyali seri no kapalı', 'SN-111'],
    ['işlem günlüğü ayrıntı kapalı', 'kayıt alındı'],
    ['gösterim anahtarı anlam kapalı', 'Kayıt içi konuşmacı kodu'],
    ['son kontrol açıklama kapalı', 'Her kayıtta en az bir bölüm var.'],
    ['gömülü yazılım kapalı', 'PhoneRecorder 2.0'],
    ['bütünlük SHA-256 kapalı', 'deadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeef'],
    ['ASR yazılım kapalı', 'Xenova/whisper-small']
  ]) {
    check(`${label} (üç çıktı)`, !H.includes(val) && !U.includes(val) && !D.includes(val));
  }
  // Kalan sütunlar korunur (üç çıktıda da VAR).
  checkShared('teslim materyali etiketi korunur', 'Kingston DT-1', H, U, D);
  checkShared('işlem günlüğü olay korunur', 'teslim', H, U, D);
  checkShared('gösterim anahtarı işaret korunur', 'S1, S2…', H, U, D);
  checkShared('gömülü kaynak korunur', 'MP4/M4A', H, U, D);
  checkShared('bütünlük kaydı takma ad', 'KAYIT-01', H, U, D);
  checkShared('ASR kaydı takma ad', 'KAYIT-01', H, U, D);
}

// Senaryo 68: v2.393 — sütun genişliği TEK model (ağırlık), üç çıktıya eşlenir.
// HTML yüzde (colgroup), DOCX twip (10206), UDF columnSpans (510).
{
  console.log('\n[Senaryo 68] sütun genişliği tek model (v2.393)');
  const c = withMaterial();
  c.materials[0].segments = [
    { id: 's1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'S1', text: 'merhaba', review: 'approved' },
    { id: 's2', start: '00:00:05.000', end: '00:00:10.000', speaker: 'S1', text: 'dünya', review: 'approved' }
  ];
  c.report = { sections: { examinedItems: true, findings: true, speakers: false, fileInventory: true } };

  // HTML: kanıt tablosunda <colgroup> yüzdeleri olmalı.
  setCase(c); renderReport();
  const rawHtml = els.get('#reportPreview').innerHTML;
  const segTable = (rawHtml.match(/<table class="paper-table[^"]*"[^>]*>[\s\S]*?<\/table>/g) || []).find((t) => t.includes('ÇÖZÜMLENEN KONUŞMA'));
  check('HTML tabloda colgroup var', !!segTable && /<colgroup>/.test(segTable));
  // v2.640 — zaman sütunu `<col class="time-col">` (auto); diğer beş sütun yüzde taşır.
  const cols = [...(segTable || '').matchAll(/<col style="width:([0-9.]+)%">/g)].map((m) => Number(m[1]));
  const timePct = Number(((segTable || '').match(/--time-col-w:([0-9.]+)%/) || [])[1] || 0);
  // v2.805 — DURUM ve GÖZLEM sütunları içerik yoksa çizilmez (Onaylandı tekrarı
  // yok). Bu fixture'da hepsi onaylı ve gözlem yok → 5 yüzdeli sütun + zaman.
  check('HTML 5 sütun + zaman sütunu', cols.length === 5 && /<col class="time-col">/.test(segTable || ''), String(cols.length));
  check('HTML yüzdeler + zaman ~100', Math.abs(cols.reduce((a, b) => a + b, 0) + timePct - 100) < 1.5, String(cols.reduce((a, b) => a + b, 0) + timePct));
  check('HTML metin sütunu en geniş', cols.indexOf(Math.max(...cols)) === 4, String(cols));

  // DOCX: kanıt tablosu genişlikleri 10206'ya oturur; metin sütunu en geniş.
  downloads.length = 0; setCase(c); await makeDocx();
  const dz = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const dx = await dz.file('word/document.xml').async('string');
  const tables = [...dx.matchAll(/<w:tbl>[\s\S]*?<\/w:tbl>/g)].map((m) => m[0]);
  const dSeg = tables.find((t) => t.includes('ÇÖZÜMLENEN KONUŞMA'));
  const dw = [...(dSeg || '').matchAll(/<w:gridCol w:w="(\d+)"/g)].map((m) => Number(m[1]));
  check('DOCX kanıt tablosu 10206', dw.reduce((a, b) => a + b, 0) === 10206, String(dw));
  check('DOCX metin sütunu en geniş', dw.indexOf(Math.max(...dw)) === 5, String(dw));

  // UDF: columnSpans toplamı ~510; metin sütunu en geniş.
  downloads.length = 0; setCase(c); await makeUdf();
  const uz = await JSZip.loadAsync(Buffer.from(await downloads[0].blob.arrayBuffer()));
  const ux = await uz.file('content.xml').async('string');
  const uTables = [...ux.matchAll(/columnSpans="([^"]+)"/g)].map((m) => m[1].split(',').map(Number));
  // v2.805 — DURUM/GÖZLEM içerik yoksa yok: 6 sütun (zaman + kod + etiket +
  // kişi kodu + kişi etiketi + metin), metin son sütun.
  const uSeg = uTables.find((w) => w.length === 6 && w.indexOf(Math.max(...w)) === 5);
  check('UDF kanıt tablosu 6 sütun', !!uSeg, JSON.stringify(uTables));
  check('UDF columnSpans toplamı ~510', !!uSeg && Math.abs(uSeg.reduce((a, b) => a + b, 0) - 510) <= 3, uSeg ? String(uSeg.reduce((a, b) => a + b, 0)) : '');
  check('UDF metin sütunu en geniş', !!uSeg && uSeg.indexOf(Math.max(...uSeg)) === 5, uSeg ? String(uSeg) : '');
}

// Senaryo 69 (v2.401): BELGE KİMLİĞİ — rapor no kapak/künyede; DOSYA NUMARASI
// ayrı kalır; sicil etiketi tek kaynak. Üç çıktı aynı metni üretir.
{
  console.log('\n[Senaryo 69] belge kimliği: rapor no + sicil etiketi (v2.401)');
  // İmza bloğu varsayılan KAPALI (def:false); sicil etiketini sınamak için
  // bu senaryoda açılır. Künye satırı her durumda yazılır.
  const c = { ...withMaterial(), report: { no: 'R-2026-TEST01', sections: { signature: true } } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('sicil etiketi birleşik', 'Bilirkişilik Sicil No: R-1', H, U, D);
}
// Senaryo 70 (v2.402): MADDİ UNSURLAR ağacı üç çıktıda aynı; zarf açma
// tutanağı ayrı belge. Teknik envanter TABLOSU ile karışmaz.
{
  console.log('\n[Senaryo 70] maddi unsurlar ağacı + zarf açma tutanağı (v2.402)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    physicalFile: {
      openedAt: '2026-11-20T09:30',
      openedBy: 'Örnek Bilirkişi',
      witness: 'Zabıt Kâtibi Ayşe Yılmaz',
      openingNote: 'Mühür sağlamdı.',
      handover: { delivered: true, at: '2026-11-20T09:30', deliveredBy: 'Zabıt Kâtibi', folders: '2', pages: '340', condition: 'sağlam' },
      items: [{ id: 'pf1', type: 'usb', label: 'Kingston DT-1', serial: 'SN-111', capacity: '32 GB', seal: 'M-1', related: true, materialId: 'm1' }],
      returned: false,
      return: {},
      documents: []
    },
    disks: [{
      id: 'dk1', capturedAt: '2026-11-20T10:00:00Z',
      device: { model: 'Kingston DataTraveler', serial: 'DKSERI-9', sizeBytes: 32000000000 },
      files: [{ name: 'k1.wav', relPath: 'ses/k1.wav', role: 'audio', sizeBytes: 1024 }]
    }]
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('ağaç resmî giriş cümlesi', REPORT_TEXT.defaultInventoryIntro, H, U, D);
  check('ağaçta zarf açma verisi TEKRAR ETMEZ', !H.includes('Zarf açma/sayım ·') && !U.includes('Zarf açma/sayım ·') && !D.includes('Zarf açma/sayım ·'), '');
  checkShared('zarf açma bilgisi paketleme bölümünde', 'Zarf/ambalajın açıldığı tarih ve saat', H, U, D);
  checkShared('zarf açma atfı', REPORT_TEXT.packagingPointer, H, U, D);
  checkShared('ağaç cihaz türü', 'USB flaş bellek', H, U, D);
  // v2.956 — maddi unsurlar artık TABLO: seri no ve kapasite kendi sütununda.
  checkShared('maddi unsurlar seri no', 'SN-111', H, U, D);
  checkShared('maddi unsurlar kapasite', '32 GB', H, U, D);
  checkShared('maddi unsurlar etiket sütunu', 'ETİKET', H, U, D);
  checkShared('maddi unsurlar kapasite sütunu', 'KAPASİTE', H, U, D);
  checkShared('fizikî dosya satırı', 'Fizikî dosya: 2 klasör/cilt', H, U, D);
  checkShared('ağaç klasör', 'ses/', H, U, D);
  checkShared('ağaç dosya', 'k1.wav', H, U, D);
  checkShared('ağaç dijital ortam', 'Dijital ortam', H, U, D);
  // Teknik envanter tablosu ayrı bölümde; ağaçta dosya biçimi/SHA yok.
  check('ağaçta 64 karakterlik SHA-256 yok', !/[0-9a-f]{64}/.test(H));
  checkShared('teknik envanter ayrı bölüm', REPORT_TEXT.fileInventoryIntro, H, U, D);

  // Kayıt yoksa dürüst cümle (uydurma cihaz yok).
  const cEmpty = S.normalizeCase({ ...withMaterial() });
  checkShared('kayıt yoksa ağaç dürüst cümle', REPORT_TEXT.materialTreeEmpty, htmlText(cEmpty), await udfText(cEmpty), await docxText(cEmpty));

  // Zarf açma tutanağı: kendi belgesi; alanlar, imza; iade tablosu yok.
  const docO = T_physicalTutanakCase(c, 'opening');
  const HO = htmlText(docO), UO = await udfText(docO), DO = await docxText(docO);
  checkShared('zarf tutanağı başlığı', REPORT_TEXT.physicalOpeningTitle, HO, UO, DO);
  checkShared('zarf tutanağı açan', 'Örnek Bilirkişi', HO, UO, DO);
  checkShared('zarf tutanağı tanık', 'Zabıt Kâtibi Ayşe Yılmaz', HO, UO, DO);
  checkShared('zarf tutanağı imza alanı', 'İmza:', HO, UO, DO);
  checkShared('zarf tutanağı imza sütunu', 'AÇAN (Bilirkişi)', HO, UO, DO);
  check('zarf tutanağında iade tablosu YOK', !HO.includes(REPORT_TEXT.physicalReturnHeading));
  check('zarf tutanağında "Rapor eki" YOK', !HO.includes('Rapor eki') && !UO.includes('Rapor eki') && !DO.includes('Rapor eki'));
  check('zarf tutanağında uygulama adı YOK', !/AKİS/.test(UO) && !/AKİS/.test(DO));
  check('zarf tutanağında kapak YOK', !HO.includes(REPORT_TYPES.hukuk.heading));
}
// Senaryo 71 (v2.403): TERİM VE DİL BİRLİĞİ üç çıktıda aynı.
{
  console.log('\n[Senaryo 71] terminoloji, başlık ve dil birliği (v2.403)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    court: 'Antalya 4. Asliye Hukuk Mahkemesi',
    assignmentDate: '2026-01-01',
    assignmentScope: 'Görevlendirme yazısında belirtilen kapsam ve sınırlar.',
    examinationSubject: 'Ses kayıtlarının çözümlenmesi ve beyanların tespiti',
    report: { sections: { privacy: true } }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  // 1) Tek terim DEŞİFRE; eski "TRANSKRİPT" hiçbir çıktıda yok.
  check('üç çıktıda TRANSKRİPT yok', !/TRANSKRİPT/i.test(H) && !/TRANSKRİPT/i.test(U) && !/TRANSKRİPT/i.test(D));
  checkShared('bulgular bölümü DEŞİFRE', 'KAYIT BAZINDA BULGULAR VE DEŞİFRE', H, U, D);
  checkShared('gösterim anahtarı DEŞİFRE', 'DEŞİFRE GÖSTERİM ANAHTARI', H, U, D);
  // 2) Süre dk:sn + aralık başlığı.
  checkShared('süre başlığı dk:sn', 'SÜRE (dk:sn)', H, U, D);
  checkShared('ilk duyulma–son duyulma', 'İLK DUYULMA – SON DUYULMA', H, U, D);
  check('eski İLK – SON yok', !H.includes('İLK – SON') && !U.includes('İLK – SON') && !D.includes('İLK – SON'));
  // 3) Görevlendirme üç parça.
  // v2.431: merci adı KÜNYEDE; görevlendirme cümlesi tekrar etmez.
  checkShared('görevlendirme bilgisi', 'Görevlendirme: 01.01.2026 tarihli yazı ile yapılmıştır.', H, U, D);
  checkShared('kapsam ve sınırlar', 'Kapsam ve sınırlar:', H, U, D);
  checkShared('inceleme konusu', 'Teknik inceleme konusu:', H, U, D);
  // 4) Soru yoksa açık cümle.
  checkShared('soru yok cümlesi', REPORT_TEXT.noQuestionsText, H, U, D);
  // 5) Dil: tarafımca; "bilirkişi tarafından" yok; eşleştirme yeni terim.
  check('sonuçta tarafımca', H.includes('tarafımca yazılır'));
  check('hukuki dayanak hukuki görüş içermez', H.includes('hukuki görüş veya hukuki nitelendirme değildir'));
  check('raporda üçüncü kişi bilirkişi tarafından yok', !/bilirkişi tarafından/i.test(H) && !/bilirkişi tarafından/i.test(U) && !/bilirkişi tarafından/i.test(D));
  check('uzman eşleştirmesi kalktı', !/uzman eşleştirmesi/i.test(H) && !/uzman eşleştirmesi/i.test(U) && !/uzman eşleştirmesi/i.test(D));
  // 6) Ses düzeyi: ölçülen; tahmin denmez.
  // Düzey bölümü yalnız ÖLÇÜM varsa çizilir; metin tek kaynaktan sınanır.
  check('düzey ölçüldü', /ölçülen düzey/.test(REPORT_TEXT.levelIntro));
  check('düzeyde tahmin denmez', !/tahmini düzey/.test(REPORT_TEXT.levelIntro));
  check('kalibre SPL sınırı', REPORT_TEXT.levelIntro.includes('kalibre edilmiş ses basınç düzeyi (dB SPL) ölçümü değildir'));
}
// Senaryo 72 (v2.404): OTOMATİK ANLATIM — ölçülen sınırlılıklar, üç paragraflı
// yöntem, çok paragraflı özet üç çıktıda aynı; sonuç taslağı KENDİLİĞİNDEN girmez.
{
  console.log('\n[Senaryo 72] otomatik anlatım: sınırlılık + yöntem + özet (v2.404)');
  const S = __schemaMod;
  const base = withMaterial();
  const m = base.materials[0];
  m.levels = { ok: true, schema: LEVELS_SCHEMA, clippedSamples: 3 };
  m.voiceCheck = { ok: true, outliers: [{ index: 0 }] };
  m.origin = { embedded: { software: 'PhoneRecorder' } };
  // v2.910 — “konuşma tespit edilemedi” yalnız metinsiz bölüm için; fixture'ı
  // konuşmasız yap (etiket metni anlamlı söz sayılmaz).
  m.segments[0].text = '[sessizlik]';
  m.segments[0].silence = { ok: true, schema: 2, ratio: 0.3 };
  base.report = { parts: { limits: { voiceNote: true } } };
  const c = S.normalizeCase(base);
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  // 1) Ölçülen sınırlılıklar otomatik basılır (ölçüm varsa).
  checkShared('sınırlılık: kırpılma', 'kayıt sırasında olması gerekenden yüksek olduğu için bozulmuştur (kırpılma)', H, U, D);
  checkShared('sınırlılık: sessizlik', 'anlaşılabilir bir konuşma tespit edilememiştir', H, U, D);
  checkShared('sınırlılık: konuşmacı farkı', 'Teknik ölçüm notu: Otomatik perde ölçümü 1 bölümde atanan konuşmacı profilinden sapma göstermiştir', H, U, D);
  checkShared('sınırlılık: gömülü metadata etiket', 'gömülü bilgi var; bu bilgi dosya etiketidir', H, U, D);
  checkShared('sınırlılık başlığı', REPORT_TEXT.limitsMeasuredPrefix, H, U, D);
  // 2) Yöntem ÜÇ paragraf (varsayılan); üç çıktıda aynı.
  checkShared('yöntem 1. paragraf', 'İnceleme süreci: İnceleme, görevin ve materyallerin teslim alınmasıyla başlamıştır.', H, U, D);
  checkShared('yöntem 2. paragraf', 'Bilimsel dayanak:', H, U, D);
  checkShared('yöntem 3. paragraf', 'Dosyaların teknik özellikleri, orijinalin korunması', H, U, D);
  // 4) Sonuç TASLAĞI kendiliğinden GİRMEZ: varsayılan çerçeve basılır.
  checkShared('sonuç varsayılanı', 'tarafımca yazılır', H, U, D);
  check('sonuç taslağı otomatik girmez', !H.includes('Bu bulgular, yukarıdaki ölçüm') && !U.includes('Bu bulgular, yukarıdaki ölçüm') && !D.includes('Bu bulgular, yukarıdaki ölçüm'));
  // 5) Ölçüm yoksa sınırlılık satırı YOK (uydurma yok).
  const cEmpty = S.normalizeCase({ ...withMaterial() });
  const HE = htmlText(cEmpty);
  check('ölçümsüz sessizlik satırı yok', !HE.includes('konuşma yok veya duyulamayacak kadar az'));
  check('ölçümsüz kırpılma satırı yok', !HE.includes('ses çok yüksek olduğu için bozulma'));
}
// Senaryo 74 (v2.406): GİZLİLİK — raporda KAYIT-01; özgün dosya adı yok.
// Kullanıcı Biçim panelinden kapatırsa özgün ad geri gelir (bilinçli seçim).
{
  console.log('\n[Senaryo 74] raporda kayıt takma adı (v2.406)');
  const S = __schemaMod;
  const ORIG = 'Ahmet_Yilmaz_ses_kaydi.wav';
  const base = withMaterial();
  base.materials[0].name = ORIG;
  const c = S.normalizeCase(base);
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  check('HTML özgün ad yok', !H.includes(ORIG));
  check('UDF özgün ad yok', !U.includes(ORIG));
  check('DOCX özgün ad yok', !D.includes(ORIG));
  checkShared('raporda KAYIT-01', 'KAYIT-01', H, U, D);
  // Opt-out: kullanıcı açıkça isterse özgün ad görünür (gizlilik varsayılanı).
  const c2 = S.normalizeCase({ ...base, report: { anonRecords: false } });
  const H2 = htmlText(c2), U2 = await udfText(c2), D2 = await docxText(c2);
  checkShared('kapatınca özgün ad', ORIG, H2, U2, D2);
  check('kapatınca KAYIT-01 yok', !H2.includes('KAYIT-01'));
}
// Senaryo 75 (v2.427): s5 kayıt başlık satırı ÜÇ ÇIKTIDA BİREBİR aynı olmalı
// (eskiden HTML "·", DOCX/UDF dikey çizgi kullanıyordu). 0 bayt kayıt ise
// "henüz deşifre edilmedi" değil "ses çözümlenemedi" der.
{
  console.log('\n[Senaryo 75] kayıt başlığı eşitliği ve 0 bayt (v2.427)');
  const S = __schemaMod;
  const c1 = S.normalizeCase(withMaterial());
  const H1 = htmlText(c1), U1 = await udfText(c1), D1 = await docxText(c1);
  // v2.957 - birim ipucu ve Desifre bolumu tekrari kaldirildi.
  const meta1 = 'Süre: 00:00:12 · Biçim: WAV · Bölüm: 1';
  checkShared('kayıt başlık satırı birebir', meta1, H1, U1, D1);

  const c2 = S.normalizeCase({
    ...withMaterial(),
    materials: [{ id: 'm0', name: 'bozuk.wav', size: 0, duration: 0, segments: [], log: [] }]
  });
  const H2 = htmlText(c2), U2 = await udfText(c2), D2 = await docxText(c2);
  checkShared('0 bayt açıklaması', REPORT_TEXT.emptyRecordNote, H2, U2, D2);
  check('0 bayt: "henüz deşifre" YOK (H)', !H2.includes(REPORT_TEXT.noTranscript));
  check('0 bayt: "henüz deşifre" YOK (U)', !U2.includes(REPORT_TEXT.noTranscript));
  check('0 bayt: "henüz deşifre" YOK (D)', !D2.includes(REPORT_TEXT.noTranscript));
  checkShared('0 bayt incelenemeyen başlığı', REPORT_TEXT.unanalyzedHeading, H2, U2, D2);
  check(
    '0 bayt kayıt meta satırı yok',
    !H2.includes('Süre: Bilinmiyor') && !U2.includes('Süre: Bilinmiyor') && !D2.includes('Süre: Bilinmiyor'),
    true
  );
}
// Senaryo 76 (v2.428): cevapsız soru "henüz girilmemiştir" demez; gerekçe yazar.
{
  console.log('\n[Senaryo 76] cevapsız soru ve gerekçe (v2.428)');
  const S = __schemaMod;
  const base = withMaterial();
  const c = S.normalizeCase({
    ...base,
    questions: [
      { id: 'q1', question: 'Kayıtta kimler konuşuyor?', answer: '', noAnswerReason: 'Kayıt anlaşılamadığı için cevaplanamadı.' },
      { id: 'q2', question: 'Kaç kişi konuşuyor?', answer: 'İki kişi.', noAnswerReason: '' },
      { id: 'q3', question: 'Süre nedir?', answer: '' }
    ]
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('cevapsız soru metni', REPORT_TEXT.noAnswerText, H, U, D);
  checkShared('gerekçe etiketi', REPORT_TEXT.noAnswerReasonLabel, H, U, D);
  checkShared('girilen gerekçe', 'Kayıt anlaşılamadığı için cevaplanamadı.', H, U, D);
  checkShared('gerekçe yoksa dürüst metin', REPORT_TEXT.noAnswerReasonMissing, H, U, D);
  checkShared('cevaplı soru metni', 'İki kişi.', H, U, D);
  check('eski "henüz girilmemiştir" cümlesi YOK (H)', !H.includes('teknik cevap henüz girilmemiştir'));
  check('eski "henüz girilmemiştir" cümlesi YOK (U)', !U.includes('teknik cevap henüz girilmemiştir'));
  check('eski "henüz girilmemiştir" cümlesi YOK (D)', !D.includes('teknik cevap henüz girilmemiştir'));
  // Rapor öncesi kontrol: cevapsız soru sayısı görünür.
  const warn = els.get('#reportWarning').innerHTML;
  check('rapor uyarısı: cevapsız soru sayısı', /2 sorunun cevabı girilmedi/.test(warn), warn.slice(0, 80));
  // Model alanı korunur (kullanıcı verisi).
  const q1 = c.questions.find((x) => x.id === 'q1');
  check('gerekçe alanı normalize edilir', q1.noAnswerReason === 'Kayıt anlaşılamadığı için cevaplanamadı.', String(q1.noAnswerReason));
}
// Senaryo 77 (v2.429): deşifrede etiket var ama kişi kaydı yok. Rapor
// "Konuşmacı etiketi girilmemiştir" DEMEZ; etiketleri yazar.
{
  console.log('\n[Senaryo 77] bağlanmamış konuşmacı etiketi (v2.429)');
  const S = __schemaMod;
  const base = withMaterial();
  base.materials[0].speakers = [];
  base.speakers = [];
  base.materials[0].segments[0].speaker = 'S1';
  base.materials[0].segments[0].speakerId = '';
  const c = S.normalizeCase(base);
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('bağlanmamış etiket notu', REPORT_TEXT.unlinkedSpeakerNote, H, U, D);
  checkShared('etiket adı listede', 'S1', H, U, D);
  check('"etiket girilmemiştir" YOK (H)', !H.includes(REPORT_TEXT.noSpeakerText));
  check('"etiket girilmemiştir" YOK (U)', !U.includes(REPORT_TEXT.noSpeakerText));
  check('"etiket girilmemiştir" YOK (D)', !D.includes(REPORT_TEXT.noSpeakerText));
  check('"Konuşmacı belirtilmedi" YOK (H)', !H.includes(REPORT_TEXT.unassignedSpeaker));
  check('"Konuşmacı belirtilmedi" YOK (U)', !U.includes(REPORT_TEXT.unassignedSpeaker));
  check('"Konuşmacı belirtilmedi" YOK (D)', !D.includes(REPORT_TEXT.unassignedSpeaker));
}
// Senaryo 78 (v2.430): künyede zorunlu alan eksikse bölüm İÇİNDE tek satır
// uyarı yazar (araç çubuğundaki uyarı bölüme taşınmaz); rol adları tür-farkında.
{
  console.log('\n[Senaryo 78] künye eksik alan uyarısı (v2.430)');
  const S = __schemaMod;
  const eksik = S.normalizeCase({ ...baseCase(), court: '', fileNo: '' });
  const H = htmlText(eksik), U = await udfText(eksik), D = await docxText(eksik);
  checkShared('künye eksik uyarısı', REPORT_TEXT.identityMissingNote, H, U, D);
  checkShared('eksik alan adı (mahkeme)', 'Mahkeme', H, U, D);
  checkShared('eksik alan adı (dosya no)', 'DOSYA NO', H, U, D);

  const tam = S.normalizeCase({ ...baseCase() });
  const H2 = htmlText(tam), U2 = await udfText(tam), D2 = await docxText(tam);
  check('tam künyede uyarı yok (H)', !H2.includes(REPORT_TEXT.identityMissingNote));
  check('tam künyede uyarı yok (U)', !U2.includes(REPORT_TEXT.identityMissingNote));
  check('tam künyede uyarı yok (D)', !D2.includes(REPORT_TEXT.identityMissingNote));

  const sv = S.normalizeCase({ ...baseCase({ reportType: 'savcilik' }) });
  const HS = htmlText(sv), US = await udfText(sv), DS = await docxText(sv);
  checkShared('savcılık rolü şüpheli', 'ŞÜPHELİ', HS, US, DS);
  checkShared('savcılık merci etiketi', 'Cumhuriyet Başsavcılığı', HS, US, DS);
}
// Senaryo 79 (v2.431): KÜNYE ayrı ilk bölüm. Kimlik kapatılabilir bölümün
// içinde kalmaz; merci adı görevlendirme cümlesinde tekrar etmez.
{
  console.log('\n[Senaryo 79] künye ayrı bölüm (v2.431)');
  const S = __schemaMod;
  const c = S.normalizeCase(baseCase());
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('künye başlığı numaralı', '1. KÜNYE', H, U, D);
  checkShared('görevlendirme ikinci', '2. GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI', H, U, D);
  checkShared('künye mahkeme', 'Antalya 4. Asliye Hukuk Mahkemesi', H, U, D);
  checkShared('künye dosya no', '2026/214 E.', H, U, D);
  checkShared('künye rapor no', 'RAPOR NO', H, U, D);
  checkShared('künye konu etiketi', 'DAVA KONUSU', H, U, D);
  checkShared('künye konu değeri', 'Depozito uyuşmazlığı', H, U, D);
  checkShared('künye dava tarihi', '01.12.2025', H, U, D);
  checkShared('künye davacı', 'Deniz Aras', H, U, D);
  checkShared('künye davalı', 'Mert Yalçın', H, U, D);
  checkShared('künye inceleme tarihi', '05.01.2026', H, U, D);
  checkShared('görevlendirme cümlesi', 'Görevlendirme: 01.01.2026 tarihli yazı ile yapılmıştır.', H, U, D);
  const countOf = (t, s) => t.split(s).length - 1;
  check('merci adı raporda TEK kez (H)', countOf(H, 'Antalya 4. Asliye Hukuk Mahkemesi') === 1, String(countOf(H, 'Antalya 4. Asliye Hukuk Mahkemesi')));
  check('merci adı raporda TEK kez (U)', countOf(U, 'Antalya 4. Asliye Hukuk Mahkemesi') === 1, String(countOf(U, 'Antalya 4. Asliye Hukuk Mahkemesi')));
  check('merci adı raporda TEK kez (D)', countOf(D, 'Antalya 4. Asliye Hukuk Mahkemesi') === 1, String(countOf(D, 'Antalya 4. Asliye Hukuk Mahkemesi')));
  check('eski tekrar cümlesi YOK', !(H + U + D).includes('tarafından 01.01.2026 tarihli yazı'));

  // Boş konu/tarih satırı basılmaz (uydurma yok).
  const c2 = S.normalizeCase({ ...baseCase(), subject: '', caseDate: '' });
  const H2 = htmlText(c2);
  check('konu boşsa satır yok', !H2.includes('DAVA KONUSU'));
  check('tarih boşsa satır yok', !H2.includes('DAVA TARİHİ'));

  // Zorunlu alan eksikse uyarı KÜNYEDE (görevlendirmede değil).
  const c3 = S.normalizeCase({ ...baseCase(), court: '', fileNo: '' });
  const H3 = htmlText(c3), U3 = await udfText(c3), D3 = await docxText(c3);
  checkShared('eksik künye uyarısı', REPORT_TEXT.identityMissingNote, H3, U3, D3);
  check(
    'uyarı künyede (görevlendirmeden önce)',
    H3.indexOf(REPORT_TEXT.identityMissingNote) < H3.indexOf('2. GÖREVLENDİRME')
  );

  // Künye kapatılırsa: uyarı + görevlendirme 1 olur.
  const c4 = S.normalizeCase({ ...baseCase(), report: { sections: { identity: false } } });
  const H4 = htmlText(c4), U4 = await udfText(c4), D4 = await docxText(c4);
  check('künye kapalı: bölüm yok (H)', !H4.includes('1. KÜNYE'));
  check('künye kapalı: görevlendirme 1 (H)', H4.includes('1. GÖREVLENDİRME'), '');
  check('künye kapalı: görevlendirme 1 (U)', U4.includes('1. GÖREVLENDİRME'), '');
  check('künye kapalı: görevlendirme 1 (D)', D4.includes('1. GÖREVLENDİRME'), '');
  const warn = els.get('#reportWarning').innerHTML;
  check('künye kapalı uyarısı', warn.includes(REPORT_TEXT.kunyeClosedWarning), warn.slice(0, 90));
}
// Senaryo 80 (v2.432): KURUM profili — mahkeme dışı kurumlara rapor.
// Etiketler türden gelir; üst yazıda 'T.C.' basılmaz.
{
  console.log('\n[Senaryo 80] kurum profili (v2.432)');
  const S = __schemaMod;
  const k = S.normalizeCase(
    baseCase({ reportType: 'kurum', court: 'Örnek Kurum', fileNo: 'KRM-2026/019', subject: 'Sözleşme uyuşmazlığı' })
  );
  const H = htmlText(k), U = await udfText(k), D = await docxText(k);
  // Belge adı ÜST BİLGİDE yazar (UDF'te üst bilgi yoktur; gövde metni değildir).
  check('kurum belge adı (H üst şerit)', H.includes('TEKNİK İNCELEME RAPORU'), '');
  check('kurum belge adı (D üst bilgi)', (await docxHeaderText(k)).includes('TEKNİK İNCELEME RAPORU'), '');
  checkShared('kurum merci etiketi', 'KURUM / KURULUŞ', H, U, D);
  checkShared('kurum numara etiketi', 'REFERANS NO', H, U, D);
  checkShared('kurum konu etiketi', 'İNCELEME KONUSU', H, U, D);
  checkShared('kurum talep eden rolü', 'TALEP EDEN', H, U, D);
  checkShared('kurum ilgili rolü', 'İLGİLİ', H, U, D);
  checkShared('kurum bölüm başlığı', '2. TALEP, İNCELEMENİN KONUSU VE SINIRLARI', H, U, D);
  checkShared('kurum görevlendirme cümlesi', 'Talep: 01.01.2026 tarihli yazı ile yapılmıştır.', H, U, D);
  check('kurumda "Görevlendirme:" cümlesi yok', !(H + U + D).includes('Görevlendirme: 01.01.2026'));

  const lc = baseCase({
    reportType: 'kurum',
    court: 'Örnek Kurum',
    fileNo: 'KRM-2026/019',
    expert: { name: 'Örnek Bilirkişi', registryNo: 'R-1' },
    assignment: { date: '2026-10-12' },
    report: { date: '2026-11-15' },
    letter: { place: 'Antalya' }
  });
  setCase(lc);
  const LH = letterPaperHtml(lc).replace(/<[^>]+>/g, '\n');
  const LU = await udfTextLetter(lc);
  const LD = await docxTextLetter(lc);
  check('kurum üst yazısında T.C. yok (H)', !LH.includes('T.C.'));
  check('kurum üst yazısında T.C. yok (U)', !LU.includes('T.C.'));
  check('kurum üst yazısında T.C. yok (D)', !LD.includes('T.C.'));
  checkShared('kurum muhatabı', 'ÖRNEK KURUMA', LH, LU, LD);

  const lh = baseCase({
    expert: { name: 'Örnek Bilirkişi', registryNo: 'R-1' },
    assignment: { date: '2026-10-12' },
    report: { date: '2026-11-15' }
  });
  setCase(lh);
  check('hukuk üst yazısında T.C. var (H)', letterPaperHtml(lh).includes('T.C.'));
  check('hukuk üst yazısında T.C. var (U)', (await udfTextLetter(lh)).includes('T.C.'));
  check('hukuk üst yazısında T.C. var (D)', (await docxTextLetter(lh)).includes('T.C.'));
}
// Senaryo 81 (v2.433): KAPAK isteğe bağlı, NUMARASIZ, kendi sayfası.
// Varsayılan kapalı; açılınca gövde numaraları kaymaz.
{
  console.log('\n[Senaryo 81] kapak (v2.433)');
  const S = __schemaMod;
  const off = S.normalizeCase(baseCase());
  const H0 = htmlText(off), U0 = await udfText(off), D0 = await docxText(off);
  check('kapak varsayılan KAPALI (H)', !H0.includes('İLGİ:'), '');
  check('kapak varsayılan KAPALI (U)', !U0.includes('İLGİ:'), '');
  check('kapak varsayılan KAPALI (D)', !D0.includes('İLGİ:'), '');

  const b = baseCase();
  const on = S.normalizeCase({ ...b, report: { ...b.report, sections: { ...b.report.sections, cover: true } } });
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  checkShared('kapak ilgi satırı', 'İLGİ: 01.01.2026 tarihli görevlendirme yazısı', H, U, D);
  checkShared('kapak merci (büyük harf)', 'ANTALYA 4. ASLİYE HUKUK MAHKEMESİ', H, U, D);
  checkShared('kapak rapor tarihi', 'RAPOR TARİHİ: 10.02.2026', H, U, D);
  checkShared('kapak bilirkişi', 'Örnek Bilirkişi', H, U, D);
  // Numarasız: künye 1, görevlendirme 2 kalır.
  checkShared('kapak numarayı kaydırmaz (künye)', '1. KÜNYE', H, U, D);
  checkShared('kapak numarayı kaydırmaz (görevlendirme)', '2. GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI', H, U, D);
  check('kapak başlığı gövdeye yazılmaz', !(H + U + D).includes('KAPAK'), '');
  // Sayfa kırılımı YAPI ölçümüdür: ham çıktıdan sayılır (metinden değil).
  const breaksD = (t) => (t.match(/<w:br w:type="page"\/>/g) || []).length;
  const D0r = await docxRaw(off), Dr = await docxRaw(on);
  check('kapak kendi sayfası (DOCX +1 kırı)', breaksD(Dr) === breaksD(D0r) + 1, `${breaksD(D0r)}→${breaksD(Dr)}`);
  const breaksH = (t) => (t.match(/paper-page-break/g) || []).length;
  const H0r = htmlRaw(off), Hr = htmlRaw(on);
  check('kapak kendi sayfası (HTML +1 kırı)', breaksH(Hr) === breaksH(H0r) + 1, `${breaksH(H0r)}→${breaksH(Hr)}`);
  const breaksU = (t) => (t.match(/<page-break\b/g) || []).length;
  const U0r = await udfRaw(off), Ur = await udfRaw(on);
  check('kapak kendi sayfası (UDF +1 kırı)', breaksU(Ur) === breaksU(U0r) + 1, `${breaksU(U0r)}→${breaksU(Ur)}`);
  // v2.568 — kapak bilgi satırları ekranda da ortalı (DOCX/UDF ile aynı).
  const coverCss = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
  const coverMeta = (coverCss.match(/\.report-paper \.paper-cover-meta\s*\{([^}]*)\}/) || [])[1] || '';
  check('kapak meta satırları ortalı (CSS)', /text-align:\s*center/.test(coverMeta), coverMeta.trim());

  // Kurum profilinde "talep yazısı" (küçük harf) yazar.
  const onK = S.normalizeCase({
    ...baseCase(),
    reportType: 'kurum',
    court: 'Örnek Kurum',
    report: { sections: { cover: true } }
  });
  checkShared('kurum kapak ilgi', 'tarihli talep yazısı', htmlText(onK), await udfText(onK), await docxText(onK));
}
// Senaryo 82 (v2.434): İÇİNDEKİLER isteğe bağlı, numarasız, kendi sayfası.
// Yalnız numaralı bölümler listelenir; sayfa numarası YAZILMAZ.
{
  console.log('\n[Senaryo 82] içindekiler (v2.434)');
  const S = __schemaMod;
  const off = S.normalizeCase(baseCase());
  const H0 = htmlText(off), U0 = await udfText(off), D0 = await docxText(off);
  check('içindekiler varsayılan KAPALI (H)', !H0.includes('İÇİNDEKİLER'), '');
  check('içindekiler varsayılan KAPALI (U)', !U0.includes('İÇİNDEKİLER'), '');
  check('içindekiler varsayılan KAPALI (D)', !D0.includes('İÇİNDEKİLER'), '');

  const on = S.normalizeCase({ ...baseCase(), report: { sections: { contents: true } } });
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  checkShared('içindekiler başlığı', 'İÇİNDEKİLER', H, U, D);
  checkShared('içindekiler 1. satır', '1. KÜNYE', H, U, D);
  checkShared('içindekiler 2. satır', '2. GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI', H, U, D);
  checkShared('içindekiler 3. satır', '3. BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR', H, U, D);
  // Sıra gövdeyle aynı: künye → görevlendirme → sorular.
  check(
    'içindekiler gövde sırasını izler',
    H.indexOf('1. KÜNYE') < H.indexOf('2. GÖREVLENDİRME') &&
      H.indexOf('2. GÖREVLENDİRME') < H.indexOf('3. BİLİRKİŞİNİN')
  );
  // Kendini listelemez: başlık bir kez.
  const countOf = (t, s) => t.split(s).length - 1;
  check('içindekiler kendini listelemez (H)', countOf(H, 'İÇİNDEKİLER') === 1, String(countOf(H, 'İÇİNDEKİLER')));
  check('içindekiler kendini listelemez (U)', countOf(U, 'İÇİNDEKİLER') === 1, String(countOf(U, 'İÇİNDEKİLER')));
  check('içindekiler kendini listelemez (D)', countOf(D, 'İÇİNDEKİLER') === 1, String(countOf(D, 'İÇİNDEKİLER')));
  // Sayfa numarası yazılmaz (uydurma olmaz): "… 12" gibi satır sonu yok.
  check('içindekilerde sayfa numarası yok (H)', !/KÜNYE\s*\.{2,}\s*\d+/.test(H) && !/KÜNYE\s+\d+$/.test(H), '');
  // Numarayı kaydırmaz.
  checkShared('içindekiler numarayı kaydırmaz', '1. KÜNYE', H, U, D);
  const breaksD = (t) => (t.match(/<w:br w:type="page"\/>/g) || []).length;
  const breaksH = (t) => (t.match(/paper-page-break/g) || []).length;
  const breaksU = (t) => (t.match(/<page-break\b/g) || []).length;
  check('içindekiler kendi sayfası (DOCX +1)', breaksD(await docxRaw(on)) === breaksD(await docxRaw(off)) + 1);
  check('içindekiler kendi sayfası (HTML +1)', breaksH(htmlRaw(on)) === breaksH(htmlRaw(off)) + 1);
  check('içindekiler kendi sayfası (UDF +1)', breaksU(await udfRaw(on)) === breaksU(await udfRaw(off)) + 1);

  // Kapak açıkken de listeye girmez (numarasız).
  const both = S.normalizeCase({ ...baseCase(), report: { sections: { cover: true, contents: true } } });
  const HB = htmlText(both);
  check('kapak içindekilere girmez', !HB.includes('KAPAK'), '');
  // Kurum profilinde bölüm adı tür-farkında.
  const onK = S.normalizeCase({
    ...baseCase(),
    reportType: 'kurum',
    court: 'Örnek Kurum',
    report: { sections: { contents: true } }
  });
  checkShared('kurum içindekiler başlığı', '2. TALEP, İNCELEMENİN KONUSU VE SINIRLARI', htmlText(onK), await udfText(onK), await docxText(onK));
}
// Senaryo 83 (v2.438): GÖREVLENDİRME bölümü — başlık sırası, tür-farkında
// etiket, kapalı hâl ve veri yok hâli üç çıktıda aynı olmalı.
{
  console.log('\n[Senaryo 83] görevlendirme: sıra, ad, kapalı, veri yok (v2.438)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    assignmentDate: '2026-01-01',
    assignmentScope: 'KAPSAM İŞARETİ',
    examinationSubject: 'TEKNİK KONU İŞARETİ'
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  for (const [name, out] of [['HTML', H], ['UDF', U], ['DOCX', D]]) {
    const iExam = out.indexOf('Teknik inceleme konusu:');
    const iScope = out.indexOf('Kapsam ve sınırlar:');
    check(`görevlendirme: teknik konu etiketi (${name})`, iExam >= 0, '');
    check(`görevlendirme: kapsam etiketi (${name})`, iScope >= 0, '');
    check(`görevlendirme: başlık sırası konu → sınırlar (${name})`, iExam >= 0 && iScope > iExam, `${iExam}/${iScope}`);
    check(`görevlendirme: eski "İnceleme konusu:" etiketi yok (${name})`, !out.includes('İnceleme konusu:'), '');
  }
  // Bölüm kapatılınca üç çıktıda da yok; numara boşluğu kalmaz.
  const off = S.normalizeCase({ ...c, report: { sections: { assignment: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`görevlendirme kapalı: başlık yok (${name})`, !out.includes('GÖREVLENDİRME, İNCELEMENİN KONUSU'), '');
    check(`görevlendirme kapalı: içerik yok (${name})`, !out.includes('KAPSAM İŞARETİ') && !out.includes('TEKNİK KONU İŞARETİ'), '');
    check(`görevlendirme kapalı: sorular 2 (${name})`, out.includes('2. BİLİRKİŞİNİN CEVAPLAMASI'), '');
  }
  // Veri yok: uydurma değer yok; tek açık cümle üç çıktıda aynı.
  const empty = S.normalizeCase({ ...baseCase(), assignmentDate: '', assignmentScope: '', examinationSubject: '' });
  const HE = htmlText(empty), UE = await udfText(empty), DE = await docxText(empty);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`görevlendirme veri yok: açık cümle (${name})`, out.includes(REPORT_TEXT.defaultScope), '');
    check(
      `görevlendirme veri yok: sahte etiket yok (${name})`,
      !out.includes('Görevlendirme:') && !out.includes('Kapsam ve sınırlar:') && !out.includes('Teknik inceleme konusu:'),
      ''
    );
  }
}
// Senaryo 84 (v2.439): SORULAR bölümü — merci türüne göre soru yok cümlesi,
// soru listesi, kapalı hâl ve üç çıktı eşitliği.
{
  console.log('\n[Senaryo 84] sorular: merci türü, liste, kapalı hâl (v2.439)');
  const S = __schemaMod;
  const kurum = S.normalizeCase({ ...baseCase({ reportType: 'kurum', court: 'Örnek Kurum' }), questions: [] });
  const HK = htmlText(kurum), UK = await udfText(kurum), DK = await docxText(kurum);
  checkShared('kurum soru yok cümlesi', 'Kurumca tarafıma soru yöneltilmemiştir.', HK, UK, DK);
  check('kurumda görevlendirme yazısı yok', !(HK + UK + DK).includes('Görevlendirme yazısında bilirkişiye soru'), '');

  const sav = S.normalizeCase({ ...baseCase({ reportType: 'savcilik', court: 'Ankara Cumhuriyet Başsavcılığı' }), questions: [] });
  checkShared('savcılık soru yok cümlesi', 'Cumhuriyet Başsavcılığınca tarafıma soru yöneltilmemiştir.', htmlText(sav), await udfText(sav), await docxText(sav));

  const withQ = S.normalizeCase({
    ...baseCase(),
    questions: [
      { id: 'q1', question: 'BİRİNCİ SORU İŞARETİ', answer: 'Cevap 1' },
      { id: 'q2', question: 'İKİNCİ SORU İŞARETİ', answer: '' }
    ]
  });
  const H = htmlText(withQ), U = await udfText(withQ), D = await docxText(withQ);
  checkShared('soru 1 üç çıktıda', 'BİRİNCİ SORU İŞARETİ', H, U, D);
  checkShared('soru 2 üç çıktıda', 'İKİNCİ SORU İŞARETİ', H, U, D);
  check('sorular varken fallback yok', !(H + U + D).includes(REPORT_TEXT.noQuestionsText), '');

  const off = S.normalizeCase({ ...withQ, report: { sections: { questions: false, answers: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`sorular kapalı: başlık yok (${name})`, !out.includes('BİLİRKİŞİNİN CEVAPLAMASI'), '');
    check(`sorular kapalı: soru yok (${name})`, !out.includes('BİRİNCİ SORU İŞARETİ'), '');
    check(`sorular kapalı: maddi unsurlar 3 (${name})`, out.includes('3. BİLİRKİŞİDEN GÖZLEMLENMESİ'), '');
  }
}
// Senaryo 85 (v2.440): MADDİ UNSURLAR — açma verisi tekrarı, dosya envanteri
// kapalıyken atıf, ağaç yokken "aşağıdadır" çelişkisi.
{
  console.log('\n[Senaryo 85] maddi unsurlar: tekrar, atıf, boş ağaç (v2.440)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    physicalFile: {
      openedAt: '2026-11-20T09:30',
      openedBy: 'Örnek Bilirkişi',
      witness: 'Zabıt Kâtibi Ayşe Yılmaz',
      items: [{ id: 'pf1', type: 'usb', label: 'Kingston DT-1', serial: 'SN-111', capacity: '32 GB', seal: 'M-1' }],
      handover: { delivered: true, folders: '2', pages: '340', condition: 'sağlam' },
      return: {}
    }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('maddi unsurlar: paketleme atfı', REPORT_TEXT.packagingPointer, H, U, D);
  check('maddi unsurlar: açan adı ağaçta yok', !/Zarf açma\/sayım[^\n]*Örnek Bilirkişi/.test(H), '');

  const offInv = S.normalizeCase({ ...c, report: { sections: { fileInventory: false } } });
  const HI = htmlText(offInv), UI = await udfText(offInv), DI = await docxText(offInv);
  for (const [name, out] of [['HTML', HI], ['UDF', UI], ['DOCX', DI]]) {
    check(`envanter kapalı: dosya envanteri atfı yok (${name})`, !out.includes('Dosya teknik envanteri'), '');
    check(`envanter kapalı: maddi unsurlar yine var (${name})`, out.includes('BİLİRKİŞİDEN GÖZLEMLENMESİ'), '');
  }

  const empty = S.normalizeCase({ ...baseCase(), materials: [], physicalFile: {}, disks: [] });
  const HE = htmlText(empty), UE = await udfText(empty), DE = await docxText(empty);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`ağaç yok: "aşağıdadır" yok (${name})`, !out.includes('materyaller aşağıdadır'), '');
    check(`ağaç yok: dürüst cümle (${name})`, out.includes(REPORT_TEXT.materialTreeEmpty), '');
  }
}
// Senaryo 86 (v2.441): YÖNTEM bölümü — paragraf yapısı üç çıktıda aynı,
// kapalı hâl, varsayılan metin.
{
  console.log('\n[Senaryo 86] yöntem: paragraf yapısı, kapalı hâl (v2.441)');
  const S = __schemaMod;
  const mk = (t) => S.normalizeCase({ ...baseCase(), methodText: t });
  const c1 = mk('A1\n\nA2\nA3');
  const c2 = mk('B1\n\nB2\n\nB3');
  const count = (t, re) => (t.match(re) || []).length;
  const h1 = count(htmlRaw(c1), /<p[ >]/g), h2 = count(htmlRaw(c2), /<p[ >]/g);
  const d1 = count(await docxRaw(c1), /<w:p[ >]/g), d2 = count(await docxRaw(c2), /<w:p[ >]/g);
  const u1 = count(await udfRaw(c1), /<paragraph[ >]/g), u2 = count(await udfRaw(c2), /<paragraph[ >]/g);
  check('yöntem paragraf sayısı: HTML boş satırı izler', h2 === h1 + 1, `${h1}/${h2}`);
  check('yöntem paragraf sayısı: DOCX boş satırı izler', d2 === d1 + 1, `${d1}/${d2}`);
  check('yöntem paragraf sayısı: UDF boş satırı izler', u2 === u1 + 1, `${u1}/${u2}`);
  check('yöntem paragraf yapısı üç çıktıda aynı', h2 - h1 === d2 - d1 && d2 - d1 === u2 - u1, `${h2 - h1}/${d2 - d1}/${u2 - u1}`);

  const off = S.normalizeCase({ ...baseCase(), methodText: 'YÖNTEM İŞARETİ', report: { sections: { method: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`yöntem kapalı: başlık yok (${name})`, !out.includes('İNCELEME YÖNTEMİ, BİLİMSEL'), '');
    check(`yöntem kapalı: metin yok (${name})`, !out.includes('YÖNTEM İŞARETİ'), '');
    check(`yöntem kapalı: maddi unsurlar 4 (${name})`, out.includes('4. BİLİRKİŞİDEN GÖZLEMLENMESİ'), '');
  }
  const def = S.normalizeCase({ ...baseCase(), methodText: '' });
  const HD = htmlText(def), UD = await udfText(def), DD = await docxText(def);
  checkShared('yöntem varsayılan metni', 'İnceleme kapsamında tarafıma sunulan ses kayıtları ayrı ayrı dinlenmiştir.', HD, UD, DD);
}
// Senaryo 87 (v2.442): KAYIT KÖKENİ — başlık çakışması, tablo, kapalı hâl,
// veri yok hâli.
{
  console.log('\n[Senaryo 87] kayıt kökeni: başlık, tablo, kapalı, veri yok (v2.442)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    materials: [{
      ...withMaterial().materials[0],
      origin: {
        mediumType: 'optical', mediumLabel: 'FLASH-1', deliveredBy: 'Ahmet Yılmaz',
        deliveredByRegistry: 'S-9', deliveredAt: '2026-03-12', deliveryPlace: 'Ankara 3. Sulh Ceza Mahkemesi',
        recordingDevice: 'cep telefonu', recordingAt: '2026-03-11',
        fileTimes: { createdAt: '2026-03-10T10:00', modifiedAt: '2026-03-10T11:00', accessedAt: '' }
      }
    }]
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('köken yeni başlık', 'KAYIT KÖKENİ VE TESLİM BİLGİLERİ', H, U, D);
  check('köken başlığı tutanakla çakışmaz', 'KAYIT KÖKENİ VE TESLİM BİLGİLERİ' !== SEC_TITLE.handoverRecord, SEC_TITLE.handoverRecord);
  checkShared('köken ortam etiketi', 'FLASH-1', H, U, D);
  checkShared('köken teslim eden + sicil', 'Ahmet Yılmaz · S-9', H, U, D);
  checkShared('köken teslim yeri', 'Ankara 3. Sulh Ceza Mahkemesi', H, U, D);
  checkShared('köken cihaz beyanı', 'cep telefonu', H, U, D);
  checkShared('köken dosya zamanı başlığı', REPORT_TEXT.fileTimeHeading, H, U, D);
  checkShared('köken dosya zamanı', '10.03.2026', H, U, D);

  const off = S.normalizeCase({ ...c, report: { sections: { origin: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`köken kapalı: başlık yok (${name})`, !out.includes('KAYIT KÖKENİ VE TESLİM'), '');
    check(`köken kapalı: bulgular var (${name})`, /\d+\. KAYIT BAZINDA BULGULAR/.test(out), '');
  }
  const empty = S.normalizeCase({ ...baseCase(), materials: [] });
  const HE = htmlText(empty), UE = await udfText(empty), DE = await docxText(empty);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`köken veri yok: dürüst cümle (${name})`, out.includes(REPORT_TEXT.noMaterials), '');
    check(`köken veri yok: "aşağıda gösterilmiştir" yok (${name})`, !out.includes('teslim edildiği aşağıda gösterilmiştir'), '');
  }
}
// Senaryo 88 (v2.443): ZARF/AMBALAJ — açma/kapatma kaydı, materyal tablosu,
// kapalı hâl, veri yok hâli.
{
  console.log('\n[Senaryo 88] zarf/ambalaj: kayıt, tablo, kapalı, veri yok (v2.443)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    physicalFile: {
      openedAt: '2026-11-20T09:30', openedBy: 'Örnek Bilirkişi', witness: 'Zabıt Kâtibi Ayşe Yılmaz',
      openingNote: 'Mühür sağlamdı.', closedAt: '2026-11-21T16:00', closedBy: 'Örnek Bilirkişi',
      closedWitness: 'Zabıt Kâtibi Ayşe Yılmaz', newSeal: 'M-2', closingNote: 'Yeniden mühürlendi.',
      items: [{ id: 'pf1', type: 'usb', label: 'Kingston DT-1', seal: 'M-1', opened: true, closedAt: '2026-11-21T16:00', closedBy: 'Örnek Bilirkişi', newSeal: 'M-2', closingNote: 'Yeni mühür.' }],
      handover: {}, return: {}
    }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('zarf başlığı', 'ZARF/AMBALAJ AÇMA, KAPATMA VE MÜHÜRLEME TUTANAĞI', H, U, D);
  checkShared('zarf giriş cümlesi', REPORT_TEXT.packagingIntro, H, U, D);
  checkShared('zarf açma etiketi', 'Zarf/ambalajın açıldığı tarih ve saat', H, U, D);
  checkShared('zarf açan', 'Açan (bilirkişi)', H, U, D);
  checkShared('zarf açma notu', 'Mühür sağlamdı.', H, U, D);
  checkShared('zarf kapatma etiketi', 'Kapatıldığı tarih ve saat', H, U, D);
  checkShared('zarf yeni mühür', 'M-2', H, U, D);
  checkShared('zarf materyal başlığı', REPORT_TEXT.packagingItemHeading, H, U, D);
  checkShared('zarf materyal türü', 'USB flaş bellek', H, U, D);
  checkShared('zarf notu', REPORT_TEXT.packagingNote, H, U, D);

  const off = S.normalizeCase({ ...c, report: { sections: { packagingRecord: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`zarf kapalı: başlık yok (${name})`, !out.includes('ZARF/AMBALAJ AÇMA'), '');
    check(`zarf kapalı: paketleme girişi yok (${name})`, !out.includes(REPORT_TEXT.packagingIntro), '');
    check(`zarf kapalı: bulgular 7 (${name})`, out.includes('7. KAYIT BAZINDA BULGULAR'), '');
  }
  const empty = S.normalizeCase({ ...baseCase(), physicalFile: {} });
  const HE = htmlText(empty), UE = await udfText(empty), DE = await docxText(empty);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`zarf veri yok: bölüm yok (${name})`, !out.includes('ZARF/AMBALAJ AÇMA'), '');
    check(`zarf veri yok: bulgular 7 (${name})`, out.includes('7. KAYIT BAZINDA BULGULAR'), '');
  }
}
// Senaryo 89 (v2.443): ZARF/AMBALAJ giriş cümlesi GERÇEK kayda uyar.
// Yalnız açma varsa "kapatılmıştır" DENMEZ; yalnız kapatma varsa "açılmış" DENMEZ.
{
  console.log('\n[Senaryo 89] zarf/ambalaj giriş cümlesi duruma uyar (v2.443)');
  const S = __schemaMod;
  const openOnly = S.normalizeCase({
    ...withMaterial(),
    physicalFile: { openedAt: '2026-11-20T09:30', openedBy: 'Örnek Bilirkişi', items: [], handover: {}, return: {} }
  });
  const HO = htmlText(openOnly), UO = await udfText(openOnly), DO = await docxText(openOnly);
  checkShared('zarf yalnız açma: giriş', REPORT_TEXT.packagingIntroOpen, HO, UO, DO);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`zarf yalnız açma: "kapatılmıştır" yok (${name})`, !out.includes('kapatılmıştır'), '');
  }
  const closeOnly = S.normalizeCase({
    ...withMaterial(),
    physicalFile: { closedAt: '2026-11-21T16:00', closedBy: 'Örnek Bilirkişi', newSeal: 'M-2', items: [], handover: {}, return: {} }
  });
  const HC = htmlText(closeOnly), UC = await udfText(closeOnly), DC = await docxText(closeOnly);
  checkShared('zarf yalnız kapatma: giriş', REPORT_TEXT.packagingIntroClose, HC, UC, DC);
  for (const [name, out] of [['HTML', HC], ['UDF', UC], ['DOCX', DC]]) {
    check(`zarf yalnız kapatma: "açılmış" yok (${name})`, !out.includes('zarfı/ambalajı aşağıdaki bilgilerle açılmış'), '');
  }
}
// Senaryo 90 (v2.444): GÖMÜLÜ BİLGİLER — başlık dosya etiketi, aç/kapa,
// veri yok hâli, üç çıktı.
{
  console.log('\n[Senaryo 90] gömülü bilgiler: başlık, aç/kapa, veri yok (v2.444)');
  const S = __schemaMod;
  const withEmb = (extra = {}) => S.normalizeCase({
    ...withMaterial(),
    materials: [{
      ...withMaterial().materials[0],
      origin: { embedded: { recordingAt: '2026-03-10T10:00:00', encodingAt: '2026-03-10T11:00:00', releaseAt: '2026-03-10T12:00:00', software: 'Örnek Yazılım 1.0', source: 'ID3v2.3', container: 'MP3' } }
    }],
    ...extra
  });
  const on = withEmb({ report: { includeEmbedded: true } });
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  checkShared('gömülü başlık dosya etiketi', 'DOSYAYA GÖMÜLÜ BİLGİLER (DOSYA ETİKETİ)', H, U, D);
  check('gömülü başlıkta cihaz beyanı yok', !(H + U + D).includes('CİHAZ BEYANI'), '');
  checkShared('gömülü giriş cümlesi', REPORT_TEXT.embeddedIntro, H, U, D);
  checkShared('gömülü tablo başlığı', 'KAYIT ZAMANI (beyan)', H, U, D);
  checkShared('gömülü yazılım', 'Örnek Yazılım 1.0', H, U, D);
  checkShared('gömülü kaynak', 'ID3v2.3', H, U, D);
  checkShared('gömülü tarih biçimi', '10.03.2026', H, U, D);

  const off = withEmb({ report: { includeEmbedded: false, embeddedExplicit: true } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`gömülü kapalı: başlık yok (${name})`, !out.includes('DOSYAYA GÖMÜLÜ BİLGİLER'), '');
    check(`gömülü kapalı: etiket yok (${name})`, !out.includes('Örnek Yazılım 1.0'), '');
  }
  const many = S.normalizeCase({ ...baseCase(), report: { includeEmbedded: true } });
  const HE = htmlText(many), UE = await udfText(many), DE = await docxText(many);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`gömülü veri yok: bölüm yok (${name})`, !out.includes('DOSYAYA GÖMÜLÜ BİLGİLER'), '');
  }
}
// Senaryo 91 (v2.445): DELİL EDİNME — write-blocker yalnız BİLİNİYORSA
// yazılır; boş edinme kaydı bölüm üretmez; üç çıktı aynı.
{
  console.log('\n[Senaryo 91] delil edinme: write-blocker, boş kayıt, üç çıktı (v2.445)');
  const S = __schemaMod;
  const mk = (method) => S.normalizeCase({
    ...withMaterial(),
    materials: [{
      ...withMaterial().materials[0],
      origin: { acquisition: { acquiredAt: '2026-03-10', operator: { name: 'Operatör A', registry: 'S-7' }, device: { model: 'Disk 1', label: 'D-1', serial: 'SN-9' }, method, hashState: 'verified' } }
    }]
  });
  const rowText = (out) => out;
  const yes = mk({ copyType: 'full-device-image', hardwareWriteBlocker: true });
  const no = mk({ copyType: 'logical-file-copy', hardwareWriteBlocker: false });
  const unknown = mk({ copyType: 'logical-file-copy' });
  const HY = htmlText(yes), UY = await udfText(yes), DY = await docxText(yes);
  checkShared('edinme write-blocker evet', 'write-blocker: evet', HY, UY, DY);
  const HN = htmlText(no), UN = await udfText(no), DN = await docxText(no);
  checkShared('edinme write-blocker hayır', 'write-blocker: hayır', HN, UN, DN);
  const HU = htmlText(unknown), UU = await udfText(unknown), DU = await docxText(unknown);
  for (const [name, out] of [['HTML', HU], ['UDF', UU], ['DOCX', DU]]) {
    check(`edinme bilinmeyen write-blocker iddia etmez (${name})`, !out.includes('write-blocker:'), '');
    check(`edinme yöntem yine yazılır (${name})`, out.includes('Mantıksal kopya'), '');
  }
  checkShared('edinme operatör', 'Operatör A · S-7', HY, UY, DY);
  checkShared('edinme seri no', 'SN-9', HY, UY, DY);
  checkShared('edinme doğrulama', 'Doğrulandı', HY, UY, DY);

  const emptyAcq = S.normalizeCase({
    ...withMaterial(),
    materials: [{ ...withMaterial().materials[0], origin: { acquisition: {} } }]
  });
  const HE = htmlText(emptyAcq), UE = await udfText(emptyAcq), DE = await docxText(emptyAcq);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`edinme boş kayıt: bölüm yok (${name})`, !out.includes('DELİL EDİNME VE DOĞRULAMA'), '');
  }

  const off = S.normalizeCase({ ...yes, report: { sections: { acquisition: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`edinme kapalı: başlık yok (${name})`, !out.includes('DELİL EDİNME VE DOĞRULAMA'), '');
    check(`edinme kapalı: değer yok (${name})`, !out.includes('SN-9'), '');
  }
  const none = S.normalizeCase({ ...baseCase(), materials: [] });
  const HN0 = htmlText(none), UN0 = await udfText(none), DN0 = await docxText(none);
  for (const [name, out] of [['HTML', HN0], ['UDF', UN0], ['DOCX', DN0]]) {
    check(`edinme veri yok: bölüm yok (${name})`, !out.includes('DELİL EDİNME VE DOĞRULAMA'), '');
  }
}
// Senaryo 92 (v2.446): BÜTÜNLÜK — varsayılan kapalı, açıkken üç çıktı aynı,
// veri yok hâli, numara.
{
  console.log('\n[Senaryo 92] bütünlük: kapalı, açık, veri yok, numara (v2.446)');
  const S = __schemaMod;
  const base = withMaterial();
  const H0 = htmlText(S.normalizeCase(base)), U0 = await udfText(S.normalizeCase(base)), D0 = await docxText(S.normalizeCase(base));
  for (const [name, out] of [['HTML', H0], ['UDF', U0], ['DOCX', D0]]) {
    check(`bütünlük varsayılan KAPALI (${name})`, !out.includes('ORİJİNALİN KORUNMASI'), '');
    check(`bütünlük kapalı: bulgular 7 (${name})`, out.includes('7. KAYIT BAZINDA BULGULAR'), '');
  }
  const HASH = 'a'.repeat(64);
  const on = S.normalizeCase({
    ...base,
    materials: [{ ...base.materials[0], sha256: HASH, lastVerify: { state: 'verified' }, log: [{ at: '2026-03-10T10:00', event: 'Edinildi', detail: '' }] }],
    report: { sections: { integrity: true } }
  });
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  checkShared('bütünlük başlığı', 'ORİJİNALİN KORUNMASI VE BÜTÜNLÜK KAYDI', H, U, D);
  checkShared('bütünlük giriş cümlesi', REPORT_TEXT.integrityIntro, H, U, D);
  checkShared('bütünlük SHA-256 başlığı', 'SHA-256', H, U, D);
  checkShared('bütünlük hash tam', HASH, H, U, D);
  checkShared('bütünlük doğrulandı', 'Doğrulandı', H, U, D);
  checkShared('bütünlük günlük durumu', 'Eski kayıt (hash yok)', H, U, D);
  checkShared('bütünlük notu', 'Hesaplanan dosya özetleri ve doğrulama durumları ayrıca gösterilir.', H, U, D);
  checkShared('bütünlük numarası 7', '7. ORİJİNALİN KORUNMASI', H, U, D);

  const noHash = S.normalizeCase({ ...base, report: { sections: { integrity: true } } });
  const HH = htmlText(noHash), UH = await udfText(noHash), DH = await docxText(noHash);
  checkShared('bütünlük hash yok', REPORT_TEXT.integrityNoHash, HH, UH, DH);
  checkShared('bütünlük doğrulanmadı', REPORT_TEXT.integrityNotVerified, HH, UH, DH);
  checkShared('bütünlük günlük boş', 'Günlük boş', HH, UH, DH);

  const noMat = S.normalizeCase({ ...baseCase(), materials: [], report: { sections: { integrity: true } } });
  const HM = htmlText(noMat), UM = await udfText(noMat), DM = await docxText(noMat);
  for (const [name, out] of [['HTML', HM], ['UDF', UM], ['DOCX', DM]]) {
    check(`bütünlük malzeme yok: bölüm yok (${name})`, !out.includes('ORİJİNALİN KORUNMASI'), '');
  }
}
// Senaryo 93 (v2.447): BULGULAR — kapalı hâl, veri yok, tüm deşifre
// sütunları kapalı, uyarılar; üç çıktı aynı.
{
  console.log('\n[Senaryo 93] bulgular: kapalı, veri yok, sütun kapalı (v2.447)');
  const S = __schemaMod;
  const base = withMaterial({ hallucinationWarning: 'Dolgu uyarısı.', languageWarning: 'Dil uyarısı.' });
  const H = htmlText(S.normalizeCase(base)), U = await udfText(S.normalizeCase(base)), D = await docxText(S.normalizeCase(base));
  checkShared('bulgular uyarı 1', REPORT_TEXT.genericAnalysisNote, H, U, D);
  checkShared('bulgular uyarı 2', 'Dil uyarısı.', H, U, D);
  checkShared('bulgular kayıt başlığı', 'KAYIT-01', H, U, D);
  checkShared('bulgular konuşmacı başlığı', REPORT_TEXT.recordSpeakersHeading, H, U, D);
  checkShared('bulgular deşifre başlığı', REPORT_TEXT.recordTranscriptHeading, H, U, D);

  const off = S.normalizeCase({ ...base, report: { sections: { findings: false, readingText: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`bulgular kapalı: başlık yok (${name})`, !out.includes('KAYIT BAZINDA BULGULAR'), '');
    check(`bulgular kapalı: deşifre tablosu yok (${name})`, !out.includes('merhaba'), '');
    check(`bulgular kapalı: okuma metni de kapalı (${name})`, !out.includes('OKUMA METNİ'), '');
  }

  const onlyReading = S.normalizeCase({ ...base, report: { sections: { findings: false } } });
  checkShared('bulgular kapalı: okuma metni bağımsız', 'OKUMA METNİ', htmlText(onlyReading), await udfText(onlyReading), await docxText(onlyReading));
  const noMat = S.normalizeCase({ ...baseCase(), materials: [] });
  const HM = htmlText(noMat), UM = await udfText(noMat), DM = await docxText(noMat);
  checkShared('bulgular veri yok', REPORT_TEXT.noMaterials, HM, UM, DM);

}
// Senaryo 94 (v2.448): OKUMA METNİ — paragraf yapısı üç çıktıda aynı,
// kapalı hâl, veri yok hâli, tekrar açıklaması.
{
  console.log('\n[Senaryo 94] okuma metni: paragraf, kapalı, veri yok (v2.448)');
  const S = __schemaMod;
  const mk = (text) => S.normalizeCase({
    ...withMaterial(),
    materials: [{ ...withMaterial().materials[0], segments: [{ start: '00:00:00', end: '00:00:05', speaker: 'K', text, review: 'onaylandi' }] }]
  });
  const c1 = mk('A1\n\nA2\nA3'), c2 = mk('B1\n\nB2\n\nB3');
  const count = (t, re) => (t.match(re) || []).length;
  const h1 = count(htmlRaw(c1), /<p[ >]/g), h2 = count(htmlRaw(c2), /<p[ >]/g);
  const d1 = count(await docxRaw(c1), /<w:p[ >]/g), d2 = count(await docxRaw(c2), /<w:p[ >]/g);
  const u1 = count(await udfRaw(c1), /<paragraph[ >]/g), u2 = count(await udfRaw(c2), /<paragraph[ >]/g);
  check('okuma metni paragraf: HTML satır kırmaz', h2 === h1, `${h1}/${h2}`);
  check('okuma metni paragraf: DOCX satır kırmaz', d2 === d1, `${d1}/${d2}`);
  check('okuma metni paragraf: UDF satır kırmaz', u2 === u1, `${u1}/${u2}`);

  const H = htmlText(mk('OKUMA İŞARETİ')), U = await udfText(mk('OKUMA İŞARETİ')), D = await docxText(mk('OKUMA İŞARETİ'));
  checkShared('okuma metni giriş', REPORT_TEXT.readingIntro, H, U, D);
  checkShared('okuma metni metin', 'OKUMA İŞARETİ', H, U, D);
  checkShared('okuma metni paragraf başlığı', '1 bölüm', H, U, D);
  checkShared('okuma metni zaman aralığı', '00:00:00', H, U, D);
  check('okuma metni başlık ve metin aynı satır (HTML)', /<p class="paper-reading-line"><b>[^<]*<\/b>  <span class="paper-reading-text">OKUMA İŞARETİ<\/span><\/p>/.test(htmlRaw(mk('OKUMA İŞARETİ'))), '');
  const rbase = mk('OKUMA İŞARETİ');
  const rstack = S.normalizeCase({ ...rbase, report: { ...rbase.report, readingStyle: 'stacked' } });
  check('okuma metni alt alta (seçenek)', /<p class="paper-reading-head"><b>[^<]*<\/b><\/p><p class="paper-reading-text">OKUMA İŞARETİ<\/p>/.test(htmlRaw(rstack)), '');

  // v2.822 — DENEYSEL SAHNE DÜZENİ: yeni bölüm değil, üçüncü düzen.
  const sceneBase = S.normalizeCase({
    ...withMaterial(),
    materials: [
      {
        ...withMaterial().materials[0],
        segments: [
          { id: 'sc1', start: '00:00:00', end: '00:00:05', speaker: 'K', text: 'BİRİNCİ', review: 'onaylandi' },
          { id: 'sc2', start: '00:00:08', end: '00:00:10', speaker: 'K', text: 'İKİNCİ', review: 'onaylandi', obs: { overlap: true } }
        ]
      }
    ],
    report: { readingStyle: 'scene' }
  });
  const HS = htmlText(sceneBase), US = await udfText(sceneBase), DS = await docxText(sceneBase);
  checkShared('sahne girişi', REPORT_TEXT.readingSceneIntro, HS, US, DS);
  checkShared('sahne birinci metin', 'BİRİNCİ', HS, US, DS);
  checkShared('sahne ikinci metin', 'İKİNCİ', HS, US, DS);
  checkShared('sahne ara metni', '3 sn ara', HS, US, DS);
  checkShared('sahne süre metni', '5 sn', HS, US, DS);
  checkShared('sahne gözlem etiketi', '[eşzamanlı]', HS, US, DS);
  check('sahne HTML blokları', /class="reading-scene-block"/.test(htmlRaw(sceneBase)), '');
  check('varsayılan düzende sahne bloğu yok', !/class="reading-scene-block"/.test(htmlRaw(mk('OKUMA İŞARETİ'))), '');

  const off = S.normalizeCase({ ...mk('OKUMA İŞARETİ'), report: { sections: { readingText: false, findings: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`okuma metni kapalı: başlık yok (${name})`, !out.includes('OKUMA METNİ'), '');
    check(`okuma metni kapalı: metin yok (${name})`, !out.includes('OKUMA İŞARETİ'), '');
    check(`okuma metni kapalı: konuşmacılar 7 (${name})`, out.includes('7. KONUŞMACILAR'), '');
  }
  const empty = S.normalizeCase({ ...baseCase(), materials: [] });
  const HE = htmlText(empty), UE = await udfText(empty), DE = await docxText(empty);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`okuma metni veri yok: bölüm yok (${name})`, !out.includes('OKUMA METNİ'), '');
  }
}
// Senaryo 95 (v2.449): KONUŞMACILAR — bağlı kişi, bağlanmamış etiket,
// notlar, yöntem notu, kapalı/veri yok, üç çıktı.
{
  console.log('\n[Senaryo 95] konuşmacılar: kişi, bağsız etiket, notlar (v2.449)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    speakers: [{ id: 'p1', code: 'K1', label: 'Ahmet Yılmaz', role: 'plaintiff', gender: 'male', ageRange: '40-50', notes: 'Kişi notu', basis: 'expert' }],
    materials: [{
      ...withMaterial().materials[0],
      speakerAutoAt: '2026-03-10T10:00',
      speakers: [{ id: 'sp1', name: 'S1', personId: 'p1', role: 'plaintiff', gender: 'male', ageRange: '40-50', pitch: 120 }],
      segments: [
        { start: '00:00:00', end: '00:00:05', speaker: 'S1', speakerId: 'sp1', text: 'merhaba', review: 'onaylandi' },
        { start: '00:00:05', end: '00:00:09', speaker: 'S2', speakerId: '', text: 'ikinci', review: 'onaylandi' }
      ]
    }],
    report: { speakerMethod: true }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('konuşmacı başlığı', 'KONUŞMACILAR', H, U, D);
  checkShared('konuşmacı giriş', REPORT_TEXT.speakerIntro, H, U, D);
  checkShared('konuşmacı kod notu', REPORT_TEXT.speakerCodeNote, H, U, D);
  // v2.791 — etiketin dayanağı: sütun, açıklama ve mahkeme anahtarı üç çıktıda.
  checkShared('konuşmacı dayanak notu', REPORT_TEXT.speakerBasisNote, H, U, D);
  checkShared('konuşmacı dayanak sütunu', 'DAYANAK', H, U, D);
  checkShared('konuşmacı dayanağı (uzman)', 'Uzman değerlendirmesi', H, U, D);
  checkShared('konuşmacı anahtarı', REPORT_TEXT.speakerKeyPrefix, H, U, D);
  checkShared('konuşmacı anahtarı cümlesi', 'Ahmet Yılmaz — uzman değerlendirmesi', H, U, D);
  // v2.793 — iki tablo: kişiler (A/B/C) ve kayıt konuşmacıları (S1/S2).
  checkShared('kişiler tablosu başlığı', REPORT_TEXT.speakerPersonsHeading, H, U, D);
  checkShared('kayıt konuşmacıları başlığı', REPORT_TEXT.speakerRecordsHeading, H, U, D);
  checkShared('kişi kodu sütunu', 'KİŞİ KODU', H, U, D);
  checkShared('konuşmacı kodu sütunu', 'KONUŞMACI KODU', H, U, D);
  checkShared('kişi satırı', 'Ahmet Yılmaz', H, U, D);
  // v2.794 — İKİ TABLO AYRI PARÇA: biri kapatılınca diğeri kalır.
  check('notlar madde imli değil (HTML)', !/Notlar:<\/b><\/p><ul/.test(H), '');
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const noRec = clone(c);
  noRec.report = noRec.report || {};
  noRec.report.parts = { ...(noRec.report.parts || {}), speakers: { ...((noRec.report.parts || {}).speakers || {}), recordTable: false } };
  const HNR = htmlText(noRec), UNR = await udfText(noRec), DNR = await docxText(noRec);
  for (const [name, out] of [['HTML', HNR], ['UDF', UNR], ['DOCX', DNR]]) {
    check(`kayıt tablosu kapatılınca başlık yok (${name})`, !out.includes(REPORT_TEXT.speakerRecordsHeading), '');
    check(`kişiler tablosu kalır (${name})`, out.includes(REPORT_TEXT.speakerPersonsHeading), '');
  }
  const noPers = clone(c);
  noPers.report = noPers.report || {};
  noPers.report.parts = { ...(noPers.report.parts || {}), speakers: { ...((noPers.report.parts || {}).speakers || {}), table: false } };
  const HNP = htmlText(noPers), UNP = await udfText(noPers), DNP = await docxText(noPers);
  for (const [name, out] of [['HTML', HNP], ['UDF', UNP], ['DOCX', DNP]]) {
    check(`kişiler tablosu kapatılınca başlık yok (${name})`, !out.includes(REPORT_TEXT.speakerPersonsHeading), '');
    check(`kayıt tablosu kalır (${name})`, out.includes(REPORT_TEXT.speakerRecordsHeading), '');
  }
  checkShared('konuşmacı adı', 'Ahmet Yılmaz', H, U, D);
  checkShared('konuşmacı rolü', 'DAVACI', H, U, D);
  checkShared('konuşmacı notu', 'Kişi notu', H, U, D);
  checkShared('konuşmacı bağsız not', REPORT_TEXT.unlinkedSpeakerNote, H, U, D);
  checkShared('konuşmacı eşleme', 'KAYIT-01', H, U, D);
  checkShared('konuşmacı dipnot', REPORT_TEXT.speakerFootnote, H, U, D);
  checkShared('konuşmacı yöntem notu', REPORT_TEXT.speakerMethodNote, H, U, D);

  const off = S.normalizeCase({ ...c, report: { sections: { speakers: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`konuşmacı kapalı: başlık yok (${name})`, !out.includes('KONUŞMACILAR'), '');
    check(`konuşmacı kapalı: giriş yok (${name})`, !out.includes(REPORT_TEXT.speakerIntro), '');
    check(`konuşmacı kapalı: bulgular 7 (${name})`, out.includes('7. KAYIT BAZINDA BULGULAR'), '');
  }
  const none = S.normalizeCase({ ...withMaterial(), speakers: [], materials: [{ ...withMaterial().materials[0], speakers: [], segments: [] }] });
  const HN = htmlText(none), UN = await udfText(none), DN = await docxText(none);
  checkShared('konuşmacı yok cümlesi', REPORT_TEXT.noSpeakerText, HN, UN, DN);
}
// Senaryo 96 (v2.450): KONUŞMACI SÜRELERİ — tablo, kapalı hâl, veri yok,
// sıfır süre kuralı, üç çıktı.
{
  console.log('\n[Senaryo 96] konuşmacı süreleri: tablo, kapalı, veri yok (v2.450)');
  const S = __schemaMod;
  const mk = (segments) => S.normalizeCase({
    ...withMaterial(),
    speakers: [{ id: 'p1', code: 'K1', label: 'Ahmet Yılmaz', role: 'plaintiff', gender: 'male', ageRange: '40-50' }],
    materials: [{
      ...withMaterial().materials[0],
      speakers: [{ id: 'sp1', name: 'S1', personId: 'p1', role: 'plaintiff', gender: 'male', ageRange: '40-50' }],
      segments
    }]
  });
  const c = mk([
    { start: '00:00:00', end: '00:00:05', speaker: 'S1', speakerId: 'sp1', text: 'a', review: 'onaylandi' },
    { start: '00:00:05', end: '00:00:09', speaker: 'S1', speakerId: 'sp1', text: 'b', review: 'onaylandi' }
  ]);
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('süre başlığı', 'KONUŞMACI SÜRELERİ', H, U, D);
  checkShared('süre kod sütunu', 'KOD', H, U, D);
  checkShared('süre sütunu', 'SÜRE (dk:sn)', H, U, D);
  checkShared('süre aralığı sütunu', 'İLK DUYULMA – SON DUYULMA', H, U, D);
  checkShared('süre adı', 'Ahmet Yılmaz', H, U, D);
  checkShared('süre bölüm sayısı', '2 bölüm', H, U, D);
  checkShared('süre değeri', '00:09', H, U, D);
  checkShared('süre aralığı', '00:00:00.000 – 00:00:09.000', H, U, D);
  checkShared('süre eşleme', 'KAYIT-01', H, U, D);
  checkShared('süre dipnotu', REPORT_TEXT.speakerFootnote, H, U, D);

  const zero = mk([{ start: '00:00:05', end: '00:00:05', speaker: 'S1', speakerId: 'sp1', text: 'a', review: 'onaylandi' }]);
  const HZ = htmlText(zero), UZ = await udfText(zero), DZ = await docxText(zero);
  checkShared('süre sıfır: tire', '—', HZ, UZ, DZ);

  const off = S.normalizeCase({ ...c, report: { sections: { speakerDurations: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`süre kapalı: başlık yok (${name})`, !out.includes('KONUŞMACI SÜRELERİ'), '');
  }
  const none = S.normalizeCase({ ...baseCase(), materials: [] });
  const HN = htmlText(none), UN = await udfText(none), DN = await docxText(none);
  for (const [name, out] of [['HTML', HN], ['UDF', UN], ['DOCX', DN]]) {
    check(`süre veri yok: bölüm yok (${name})`, !out.includes('KONUŞMACI SÜRELERİ'), '');
  }
}
// Senaryo 97 (v2.451): SES SEVİYESİ — ölçüm tablosu, eski şema, kapalı,
// veri yok, Türkçe sayı biçimi, üç çıktı.
{
  console.log('\n[Senaryo 97] ses seviyesi: tablo, şema, kapalı, veri yok (v2.451)');
  const S = __schemaMod;
  const lv = {
    ok: true, schema: LEVELS_SCHEMA, peakDb: -3.2, rmsDb: -18.4, clippedRatio: 0.0004,
    clippedSamples: 4, noiseFloorDb: -61.5, noiseFloor: 0.00084, snrDb: 43.1,
    channels: 2, peakChannel: 1, clipChannel: 2,
    rolloff: { rolloffHz: 8000 }, stereo: { balanceDb: -0.5, correlation: 0.75 },
    at: '2026-02-01T10:00:00.000Z'
  };
  const c = S.normalizeCase({ ...withMaterial(), materials: [{ ...withMaterial().materials[0], levels: lv }] });
  // v2.769 — seviye bölümü varsayılan kapalı; bu senaryo tabloyu sınar.
  c.report = { ...(c.report || {}), sections: { ...((c.report && c.report.sections) || {}), levels: true } };
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('seviye başlığı', 'SES SEVİYESİ VE KIRPILMA ÖLÇÜMÜ', H, U, D);
  checkShared('seviye giriş', REPORT_TEXT.levelIntro, H, U, D);
  checkShared('seviye tepe sütunu', 'TEPE (dBFS)', H, U, D);
  checkShared('seviye RMS sütunu', 'RMS (dBFS)', H, U, D);
  checkShared('seviye tepe değeri', '-3,2', H, U, D);
  checkShared('seviye RMS değeri', '-18,4', H, U, D);
  checkShared('seviye kırpılma oranı', '%0,040', H, U, D);
  checkShared('seviye gürültü tabanı', '-61,5 dBFS', H, U, D);
  checkShared('seviye SNR', '43,1 dB', H, U, D);
  checkShared('seviye tepe kanal', 'tepe kanal 1', H, U, D);
  checkShared('seviye kırpılma kanal', 'kırpılma kanal 2', H, U, D);
  checkShared('seviye bant P95', 'bant P95', H, U, D);
  checkShared('seviye denge', 'denge: -0,5 dB', H, U, D);

  const old = S.normalizeCase({ ...withMaterial(), materials: [{ ...withMaterial().materials[0], levels: { ...lv, schema: LEVELS_SCHEMA - 1 } }] });
  const HOld = htmlText(old), UOld = await udfText(old), DOld = await docxText(old);
  for (const [name, out] of [['HTML', HOld], ['UDF', UOld], ['DOCX', DOld]]) {
    check(`seviye eski şema: bölüm yok (${name})`, !out.includes('SES SEVİYESİ VE KIRPILMA'), '');
  }
  const off = S.normalizeCase({ ...c, report: { sections: { levels: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`seviye kapalı: başlık yok (${name})`, !out.includes('SES SEVİYESİ VE KIRPILMA'), '');
  }
  const none = S.normalizeCase({ ...baseCase(), materials: [] });
  const HN = htmlText(none), UN = await udfText(none), DN = await docxText(none);
  for (const [name, out] of [['HTML', HN], ['UDF', UN], ['DOCX', DN]]) {
    check(`seviye veri yok: bölüm yok (${name})`, !out.includes('SES SEVİYESİ VE KIRPILMA'), '');
  }
}
// Senaryo 98 (v2.452): CEVAPLAR — cevap paragrafı, cevapsız gerekçesi,
// dayanak, kapalı/veri yok, üç çıktı.
{
  console.log('\n[Senaryo 98] cevaplar: paragraf, gerekçe, kapalı, veri yok (v2.452)');
  const S = __schemaMod;
  const mk = (answer) => S.normalizeCase({
    ...baseCase(),
    questions: [
      { id: 'q1', question: 'BİRİNCİ SORU', answer },
      { id: 'q2', question: 'İKİNCİ SORU', answer: '', noAnswerReason: 'GEREKÇE İŞARETİ' }
    ]
  });
  const c = mk('CEVAP METNİ');
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('cevap başlığı', 'GÖREVLENDİRME SORULARINA CEVAPLAR', H, U, D);
  checkShared('cevap giriş', REPORT_TEXT.answersIntro, H, U, D);
  checkShared('cevap soru 1', 'BİRİNCİ SORU', H, U, D);
  checkShared('cevap soru 2', 'İKİNCİ SORU', H, U, D);
  checkShared('cevap metni', 'CEVAP METNİ', H, U, D);
  checkShared('cevapsız cümlesi', REPORT_TEXT.noAnswerText, H, U, D);
  checkShared('cevapsız gerekçe', 'GEREKÇE İŞARETİ', H, U, D);
  checkShared('cevap dayanağı', 'Dayanak:', H, U, D);
  checkShared('cevap numarası', '.1. BİRİNCİ SORU', H, U, D);

  const c1 = mk('A1\n\nA2'), c2 = mk('B1 B2');
  const count = (t, re) => (t.match(re) || []).length;
  const h1 = count(htmlRaw(c1), /<p[ >]/g), h2 = count(htmlRaw(c2), /<p[ >]/g);
  const d1 = count(await docxRaw(c1), /<w:p[ >]/g), d2 = count(await docxRaw(c2), /<w:p[ >]/g);
  const u1 = count(await udfRaw(c1), /<paragraph[ >]/g), u2 = count(await udfRaw(c2), /<paragraph[ >]/g);
  check('cevap paragraf: HTML satır kırmaz', h2 === h1, `${h1}/${h2}`);
  check('cevap paragraf: DOCX satır kırmaz', d2 === d1, `${d1}/${d2}`);
  check('cevap paragraf: UDF satır kırmaz', u2 === u1, `${u1}/${u2}`);

  const off = S.normalizeCase({ ...c, report: { sections: { answers: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`cevap kapalı: başlık yok (${name})`, !out.includes('GÖREVLENDİRME SORULARINA CEVAPLAR'), '');
    check(`cevap kapalı: cevap yok (${name})`, !out.includes('CEVAP METNİ'), '');
  }
  const none = S.normalizeCase({ ...baseCase(), questions: [] });
  const HN = htmlText(none), UN = await udfText(none), DN = await docxText(none);
  for (const [name, out] of [['HTML', HN], ['UDF', UN], ['DOCX', DN]]) {
    check(`cevap soru yok: bölüm yok (${name})`, !out.includes('GÖREVLENDİRME SORULARINA CEVAPLAR'), '');
  }
}
// Senaryo 99 (v2.453): SINIRLILIKLAR — paragraf yapısı, ölçülen satırlar,
// açık "yok" cümlesi, gömülü etiket dili, kapalı hâl.
{
  console.log('\n[Senaryo 99] sınırlılıklar: paragraf, ölçüm, yok cümlesi (v2.453)');
  const S = __schemaMod;
  const mk = (limitationsText, extra = {}) => S.normalizeCase({ ...baseCase(), limitationsText, ...extra });
  const c1 = mk('A1\n\nA2\nA3'), c2 = mk('B1\n\nB2\n\nB3');
  const count = (t, re) => (t.match(re) || []).length;
  const h1 = count(htmlRaw(c1), /<p[ >]/g), h2 = count(htmlRaw(c2), /<p[ >]/g);
  const d1 = count(await docxRaw(c1), /<w:p[ >]/g), d2 = count(await docxRaw(c2), /<w:p[ >]/g);
  const u1 = count(await udfRaw(c1), /<paragraph[ >]/g), u2 = count(await udfRaw(c2), /<paragraph[ >]/g);
  check('sınırlılık paragraf: HTML boş satırı izler', h2 === h1 + 1, `${h1}/${h2}`);
  check('sınırlılık paragraf: DOCX boş satırı izler', d2 === d1 + 1, `${d1}/${d2}`);
  check('sınırlılık paragraf: UDF boş satırı izler', u2 === u1 + 1, `${u1}/${u2}`);

  const none = mk('');
  const HN = htmlText(none), UN = await udfText(none), DN = await docxText(none);
  checkShared('sınırlılık yok cümlesi', REPORT_TEXT.noLimitations, HN, UN, DN);
  checkShared('usul notu (ek rapor/itiraz)', REPORT_TEXT.procedureNote, HN, UN, DN);

  const meas = S.normalizeCase({
    ...withMaterial({ hallucinationWarning: '' }),
    materials: [{ ...withMaterial().materials[0], segments: [{ start: '00:00:00', end: '00:00:05', speaker: 'K', text: 'a', review: 'inaudible' }] }]
  });
  const HM = htmlText(meas), UM = await udfText(meas), DM = await docxText(meas);
  checkShared('sınırlılık ölçülen satır', '1 bölümde konuşma duyulmuş, ancak söylenenler anlaşılamamıştır. Bu bölümlerde duyulmayan sözler tahminle tamamlanmamış', HM, UM, DM);

  const emb = S.normalizeCase({
    ...withMaterial(),
    materials: [{ ...withMaterial().materials[0], origin: { embedded: { recordingAt: '2026-03-10T10:00:00' } } }]
  });
  const HE = htmlText(emb), UE = await udfText(emb), DE = await docxText(emb);
  checkShared('sınırlılık gömülü etiket', 'bu bilgi dosya etiketidir', HE, UE, DE);
  check('sınırlılıkta "bu beyandır" yok', !(HE + UE + DE).includes('bu beyandır'), '');

  const off = S.normalizeCase({ ...meas, report: { sections: { limits: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`sınırlılık kapalı: başlık yok (${name})`, !out.includes('ANLAŞILABİLİRLİK VE TEKNİK SINIRLILIKLAR'), '');
  }
}
// Senaryo 100 (v2.454): GEREKÇELİ SONUÇ — paragraf yapısı, varsayılan
// metin, kapalı hâl, üç çıktı.
{
  console.log('\n[Senaryo 100] sonuç: paragraf, varsayılan, kapalı (v2.454)');
  const S = __schemaMod;
  const mk = (conclusionText) => S.normalizeCase({ ...baseCase(), conclusionText });
  const c1 = mk('A1\n\nA2\nA3'), c2 = mk('B1\n\nB2\n\nB3');
  const count = (t, re) => (t.match(re) || []).length;
  const h1 = count(htmlRaw(c1), /<p[ >]/g), h2 = count(htmlRaw(c2), /<p[ >]/g);
  const d1 = count(await docxRaw(c1), /<w:p[ >]/g), d2 = count(await docxRaw(c2), /<w:p[ >]/g);
  const u1 = count(await udfRaw(c1), /<paragraph[ >]/g), u2 = count(await udfRaw(c2), /<paragraph[ >]/g);
  check('sonuç paragraf: HTML boş satırı izler', h2 === h1 + 1, `${h1}/${h2}`);
  check('sonuç paragraf: DOCX boş satırı izler', d2 === d1 + 1, `${d1}/${d2}`);
  check('sonuç paragraf: UDF boş satırı izler', u2 === u1 + 1, `${u1}/${u2}`);

  const def = mk('');
  const HD = htmlText(def), UD = await udfText(def), DD = await docxText(def);
  checkShared('sonuç varsayılan metni', REPORT_TEXT.defaultConclusion, HD, UD, DD);
  checkShared('sonuç başlığı', 'GEREKÇELİ SONUÇ', HD, UD, DD);

  const off = S.normalizeCase({ ...mk('SONUÇ İŞARETİ'), report: { sections: { conclusion: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`sonuç kapalı: başlık yok (${name})`, !out.includes('GEREKÇELİ SONUÇ'), '');
    check(`sonuç kapalı: metin yok (${name})`, !out.includes('SONUÇ İŞARETİ'), '');
  }
}
// Senaryo 101 (v2.455): TEKNİK ÖZELLİKLER — satırlar, boş hâl, kapalı,
// numara, üç çıktı.
{
  console.log('\n[Senaryo 101] teknik özellikler: satırlar, boş, kapalı (v2.455)');
  const S = __schemaMod;
  const on = S.normalizeCase({
    ...baseCase(),
    report: { sections: { tech: true }, tech: { workstation: 'WS-1', os: 'Windows 11', software: 'Araç 1.0', listening: 'Kulaklık', environment: 'Sessiz oda' } }
  });
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  checkShared('teknik başlık numaralı', 'TEKNİK ÖZELLİKLER VE İNCELEME ORTAMI', H, U, D);
  check('teknik numara var (H)', /\d+\. TEKNİK ÖZELLİKLER VE İNCELEME ORTAMI/.test(H), '');
  check('teknik numara var (U)', /\d+\. TEKNİK ÖZELLİKLER VE İNCELEME ORTAMI/.test(U), '');
  check('teknik numara var (D)', /\d+\. TEKNİK ÖZELLİKLER VE İNCELEME ORTAMI/.test(D), '');
  checkShared('teknik giriş', REPORT_TEXT.techIntro, H, U, D);
  checkShared('teknik iş istasyonu', 'İş istasyonu / bilgisayar', H, U, D);
  checkShared('teknik iş istasyonu değeri', 'WS-1', H, U, D);
  checkShared('teknik işletim sistemi', 'Windows 11', H, U, D);
  checkShared('teknik yazılım', 'Araç 1.0', H, U, D);
  checkShared('teknik not', REPORT_TEXT.techNote, H, U, D);

  const empty = S.normalizeCase({ ...baseCase(), report: { sections: { tech: true } } });
  const HE = htmlText(empty), UE = await udfText(empty), DE = await docxText(empty);
  checkShared('teknik boş cümlesi', REPORT_TEXT.techEmpty, HE, UE, DE);
  check('teknik boş: tablo başlığı yok (H)', !HE.includes('İş istasyonu / bilgisayar'), '');

  const off = S.normalizeCase({ ...on, report: { sections: { tech: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`teknik kapalı: başlık yok (${name})`, !out.includes('TEKNİK ÖZELLİKLER VE İNCELEME ORTAMI'), '');
    check(`teknik kapalı: değer yok (${name})`, !out.includes('WS-1'), '');
  }
}
// Senaryo 102 (v2.456): TESLİM/İADE TUTANAĞI — başlık, tablolar, kapalı,
// veri yok, üç çıktı.
{
  console.log('\n[Senaryo 102] teslim/iade tutanağı: tablolar, kapalı, veri yok (v2.456)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    physicalFile: {
      openedAt: '2026-11-20T09:30', openedBy: 'Örnek Bilirkişi', witness: 'Zabıt Kâtibi Ayşe Yılmaz',
      handover: { delivered: true, at: '2026-11-20T09:30', deliveredBy: 'Zabıt Kâtibi', folders: '2', pages: '340', condition: 'sağlam', indexDelivered: 'yes' },
      items: [{ id: 'pf1', type: 'usb', label: 'Kingston DT-1', serial: 'SN-111', capacity: '32 GB', seal: 'M-1', condition: 'sağlam', related: true, materialId: 'm1', opened: true, closedAt: '2026-11-21T16:00', closedBy: 'Örnek Bilirkişi', newSeal: 'M-2' }],
      returned: true,
      return: { at: '2026-11-22T10:00', returnedBy: 'Örnek Bilirkişi', receivedBy: 'Zabıt Kâtibi', place: 'Mahkeme' },
      documents: []
    }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('tutanak başlığı', 'MATERYAL TESLİM VE İADE TUTANAĞI', H, U, D);
  check('tutanak başlığı kökenle çakışmaz', 'MATERYAL TESLİM VE İADE TUTANAĞI' !== SEC_TITLE.origin, SEC_TITLE.origin);
  checkShared('tutanak giriş', REPORT_TEXT.physicalIntro, H, U, D);
  checkShared('tutanak teslim başlığı', REPORT_TEXT.physicalHandoverHeading, H, U, D);
  checkShared('tutanak teslim klasör', '2 klasör/cilt', H, U, D);
  checkShared('tutanak teslim sayfa', '340 sayfa', H, U, D);
  checkShared('tutanak materyal başlığı', REPORT_TEXT.physicalItemsHeading, H, U, D);
  checkShared('tutanak materyal seri', 'SN-111', H, U, D);
  checkShared('tutanak iade başlığı', REPORT_TEXT.physicalReturnHeading, H, U, D);
  checkShared('tutanak iade yeri', 'Mahkeme', H, U, D);

  const empty = S.normalizeCase({ ...baseCase(), physicalFile: {} });
  const HE = htmlText(empty), UE = await udfText(empty), DE = await docxText(empty);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`tutanak veri yok: bölüm yok (${name})`, !out.includes('MATERYAL TESLİM VE İADE TUTANAĞI'), '');
  }
  const off = S.normalizeCase({ ...c, report: { sections: { handoverRecord: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`tutanak kapalı: başlık yok (${name})`, !out.includes('MATERYAL TESLİM VE İADE TUTANAĞI'), '');
    check(`tutanak kapalı: teslim başlığı yok (${name})`, !out.includes(REPORT_TEXT.physicalHandoverHeading), '');
  }
  // v2.571 — üç tablo ayrı parça: iade kapatılınca teslim/materyal kalır.
  const noReturn = S.normalizeCase({ ...c, report: { parts: { handoverRecord: { return: false } } } });
  const HNR = htmlText(noReturn), UNR = await udfText(noReturn), DNR = await docxText(noReturn);
  for (const [name, out] of [['HTML', HNR], ['UDF', UNR], ['DOCX', DNR]]) {
    check(`teslim parçası: iade kapalı (${name})`, !out.includes(REPORT_TEXT.physicalReturnHeading), '');
    check(`teslim parçası: teslim açık (${name})`, out.includes(REPORT_TEXT.physicalHandoverHeading), '');
    check(`teslim parçası: materyal açık (${name})`, out.includes('SN-111'), '');
  }
  const noItems = S.normalizeCase({ ...c, report: { parts: { handoverRecord: { items: false } } } });
  const HNI = htmlText(noItems), UNI = await udfText(noItems), DNI = await docxText(noItems);
  for (const [name, out] of [['HTML', HNI], ['UDF', UNI], ['DOCX', DNI]]) {
    check(`teslim parçası: materyal kapalı (${name})`, !out.includes(REPORT_TEXT.physicalItemsHeading), '');
    check(`teslim parçası: teslim açık (${name})`, out.includes(REPORT_TEXT.physicalHandoverHeading), '');
  }
}
// Senaryo 103 (v2.457): DOSYA TEKNİK ENVANTERİ — boş bölüm çizilmez,
// tablo/ağaç, kapalı hâl, üç çıktı.
{
  console.log('\n[Senaryo 103] dosya envanteri: boş, tablo, kapalı (v2.457)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    disks: [{ id: 'dk1', capturedAt: '2026-11-20T10:00:00Z', device: { model: 'Kingston', serial: 'DKS-9', sizeBytes: 32000000000 }, files: [{ name: 'k1.wav', relPath: 'ses/k1.wav', role: 'audio', sizeBytes: 1024 }] }]
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('envanter başlığı', 'DOSYA TEKNİK ENVANTERİ', H, U, D);
  checkShared('envanter giriş', REPORT_TEXT.fileInventoryIntro, H, U, D);
  checkShared('envanter tablo biçimi', 'WAV', H, U, D);
  checkShared('envanter tablo boyutu', '1000 B', H, U, D);
  checkShared('envanter tablo örnekleme', '16.000 Hz', H, U, D);
  checkShared('envanter ağaç başlığı', REPORT_TEXT.inventoryTreeHeading, H, U, D);
  checkShared('envanter ağaç dosyası', 'ses/', H, U, D);
  checkShared('envanter notu', REPORT_TEXT.inventoryNote, H, U, D);

  const empty = S.normalizeCase({ ...baseCase(), materials: [], disks: [] });
  const HE = htmlText(empty), UE = await udfText(empty), DE = await docxText(empty);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`envanter boş: bölüm yok (${name})`, !out.includes('DOSYA TEKNİK ENVANTERİ'), '');
  }

  const off = S.normalizeCase({ ...c, report: { sections: { fileInventory: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`envanter kapalı: başlık yok (${name})`, !out.includes('DOSYA TEKNİK ENVANTERİ'), '');
  }
}
// Senaryo 104 (v2.458): ZİNCİRLEME MUHAFAZA — boş bölüm çizilmez, kronoloji
// ve materyal günlüğü, kapalı hâl, üç çıktı.
{
  console.log('\n[Senaryo 104] muhafaza günlüğü: boş, kronoloji, kapalı (v2.458)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    physicalFile: { handover: { delivered: true, at: '2026-03-01T10:00', deliveredBy: 'Görevli A' }, items: [], return: {} },
    materials: [{ ...withMaterial().materials[0], log: [{ at: '2026-03-10T10:00', event: 'Edinildi', detail: 'Ayrıntı işareti' }] }]
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('muhafaza başlığı', 'ZİNCİRLEME MUHAFAZA / İŞLEM GÜNLÜĞÜ', H, U, D);
  checkShared('muhafaza giriş', REPORT_TEXT.custodyLogIntro, H, U, D);
  checkShared('muhafaza kronoloji başlığı', REPORT_TEXT.chronologyHeading, H, U, D);
  checkShared('muhafaza materyal günlüğü', REPORT_TEXT.materialLogHeading, H, U, D);
  checkShared('muhafaza olay', 'Edinildi', H, U, D);
  checkShared('muhafaza ayrıntı', 'Ayrıntı işareti', H, U, D);

  const empty = S.normalizeCase({ ...baseCase(), materials: [], physicalFile: {} });
  const HE = htmlText(empty), UE = await udfText(empty), DE = await docxText(empty);
  for (const [name, out] of [['HTML', HE], ['UDF', UE], ['DOCX', DE]]) {
    check(`muhafaza boş: bölüm yok (${name})`, !out.includes('ZİNCİRLEME MUHAFAZA'), '');
  }
  const off = S.normalizeCase({ ...c, report: { sections: { custodyLog: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`muhafaza kapalı: başlık yok (${name})`, !out.includes('ZİNCİRLEME MUHAFAZA'), '');
  }
}
// Senaryo 105 (v2.459 → v2.740): DEŞİFRE GÖSTERİM ANAHTARI — beş tablo,
// kapalı hâl, üç çıktı.
{
  console.log('\n[Senaryo 105] gösterim anahtarı: beş tablo, kapalı (v2.740)');
  const S = __schemaMod;
  const c = S.normalizeCase({ ...baseCase(), materials: [] });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('anahtar başlığı', 'DEŞİFRE GÖSTERİM ANAHTARI', H, U, D);
  checkShared('anahtar giriş', REPORT_TEXT.notationKeyIntro, H, U, D);
  checkShared('anahtar konuşmacı ve kişi tablosu', 'Konuşmacı ve kişi kodları', H, U, D);
  checkShared('anahtar metin tablosu', 'Metin işaretleri', H, U, D);
  checkShared('anahtar yazım tablosu', 'Yazım kuralları', H, U, D);
  checkShared('anahtar gözlem tablosu', 'Gözlem işaretleri', H, U, D);
  checkShared('anahtar S kodu', 'S1, S2…', H, U, D);
  checkShared('anahtar A kodu', 'A, B, C…', H, U, D);
  checkShared('anahtar metin işareti', '[duyulmuyor]', H, U, D);
  checkShared('anahtar yarım kelime', 'çıka-', H, U, D);
  checkShared('anahtar durak', '…', H, U, D);
  checkShared('anahtar tekrar', 'ben, ben', H, U, D);
  checkShared('anahtar kendini düzeltme', 'şey, kıyafeti', H, U, D);
  checkShared('anahtar aktarılan söz', '“ ”', H, U, D);
  checkShared('anahtar aktarılan söz kuralı', 'şu anda söylediği sözden önce', H, U, D);
  const obs = (__schemaMod.OBS_DEFS && __schemaMod.OBS_DEFS[0] && __schemaMod.OBS_DEFS[0].label) || '';
  if (obs) checkShared('anahtar gözlem işareti', obs, H, U, D);

  const off = S.normalizeCase({ ...c, report: { sections: { notationKey: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`anahtar kapalı: başlık yok (${name})`, !out.includes('DEŞİFRE GÖSTERİM ANAHTARI'), '');
    check(`anahtar kapalı: satır yok (${name})`, !out.includes('[duyulmuyor]'), '');
    check(`anahtar kapalı: yazım satırı yok (${name})`, !out.includes('Yazım işaretleri'), '');
  }
}
// Senaryo 106 (v2.460): HUKUKİ VE YÖNTEMSEL DAYANAKLAR — metin, kapalı hâl,
// mevzuat künyesi, üç çıktı.
{
  console.log('\n[Senaryo 106] hukuki dayanak: metin, kapalı, künye (v2.460)');
  const S = __schemaMod;
  const c = S.normalizeCase({ ...baseCase(), materials: [] });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('dayanak başlığı', 'HUKUKİ VE YÖNTEMSEL DAYANAKLAR', H, U, D);
  checkShared('dayanak metni', 'Bu bölüm, raporun hangi genel çerçeve içinde hazırlandığını göstermek amacıyla verilmiştir.', H, U, D);
  checkShared('dayanak hukuki görüş yok', 'hukuki görüş veya hukuki nitelendirme değildir', H, U, D);
  checkShared('dayanak 56.12 kapsamı', '56.12', H, U, D);
  const off = S.normalizeCase({ ...c, report: { sections: { legalBasis: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    check(`dayanak kapalı: başlık yok (${name})`, !out.includes('HUKUKİ VE YÖNTEMSEL DAYANAKLAR'), '');
    check(`dayanak kapalı: metin yok (${name})`, !out.includes('Bu bölüm hukuki görüş içermez'), '');
  }
}
// Senaryo 107 (v2.461): İMZA VE ALT BİLGİ — alanlar, varsayılanlar,
// kapalı hâl, DOCX literal düzeltmesi, üç çıktı.
{
  console.log('\n[Senaryo 107] imza: alanlar, varsayılan, kapalı (v2.461)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...baseCase(),
    expertName: 'Ayşe Yılmaz', expertTitle: 'Ses ve Görüntü Bilirkişisi', registryNo: 'R-42',
    expertField: '56.12', report: { impartiality: 'Tarafsızlık beyanı metni.' }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('imza ad', 'Ayşe Yılmaz', H, U, D);
  checkShared('imza unvan', 'Ses ve Görüntü Bilirkişisi', H, U, D);
  checkShared('imza sicil etiketi', REPORT_TEXT.registryNoLabel, H, U, D);
  checkShared('imza sicil', 'R-42', H, U, D);
  checkShared('imza uzmanlık etiketi', REPORT_TEXT.expertFieldHeading, H, U, D);
  checkShared('imza uzmanlık', '56.12', H, U, D);
  checkShared('imza tarafsızlık', 'Tarafsızlık beyanı metni.', H, U, D);
  checkShared('imza etiketi', REPORT_TEXT.signatureLabel, H, U, D);

  const def = S.normalizeCase({ ...baseCase(), expertName: '', expertTitle: '', registryNo: '', expertField: '' });
  const HD = htmlText(def), UD = await udfText(def), DD = await docxText(def);
  checkShared('imza varsayılan ad', REPORT_TEXT.defaultExpert, HD, UD, DD);
  checkShared('imza varsayılan unvan', REPORT_TEXT.defaultTitle, HD, UD, DD);
  checkShared('imza sicil yok', REPORT_TEXT.emptyFileNo, HD, UD, DD);

  const js = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
  check('DOCX imza varsayılanı tek kaynak', /signature: \(\) => \{[\s\S]{0,700}wRun\(c\.expertName \|\| REPORT_TEXT\.defaultExpert/.test(js), '');

  const off = S.normalizeCase({ ...c, report: { sections: { signature: false } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  for (const [name, out] of [['HTML', HO], ['UDF', UO], ['DOCX', DO]]) {
    // v2.673 — ad/sicil artık künyede de var; imza bölümünün kendi satırları yok.
    check(`imza kapalı: imza etiketi yok (${name})`, !out.includes(REPORT_TEXT.signatureLabel), '');
    check(`imza kapalı: tarafsızlık yok (${name})`, !out.includes('Tarafsızlık beyanı metni.'), '');
  }

  // v2.641 — İmza alanları tek tek açılıp kapatılabilir; üç çıktı aynı.
  const partOff = S.normalizeCase({
    ...c,
    report: {
      ...c.report,
      sections: { ...c.report.sections, signature: true },
      parts: { signature: { expertField: false, impartiality: false } }
    }
  });
  const HP = htmlText(partOff), UP = await udfText(partOff), DP = await docxText(partOff);
  for (const [name, out] of [['HTML', HP], ['UDF', UP], ['DOCX', DP]]) {
    // v2.673 — uzmanlık alanı künyede de görünür; imza bloğunda tarafsızlık kapanır.
    check(`imza parça: tarafsızlık yok (${name})`, !out.includes('Tarafsızlık beyanı metni.'), '');
    check(`imza parça: ad kalır (${name})`, out.includes('Ayşe Yılmaz'), '');
  }

  const allOff = S.normalizeCase({
    ...c,
    report: {
      ...c.report,
      sections: { ...c.report.sections, signature: true },
      parts: {
        signature: {
          expertName: false,
          expertTitle: false,
          registryNo: false,
          expertField: false,
          impartiality: false,
          signatureLabel: false
        }
      }
    }
  });
  const HZ = htmlText(allOff), UZ = await udfText(allOff), DZ = await docxText(allOff);
  for (const [name, out] of [['HTML', HZ], ['UDF', UZ], ['DOCX', DZ]]) {
    // v2.673 — ad künyede kalır; imza bloğunun kendi satırı kapanır.
    check(`imza parça: tümü kapalı imza yok (${name})`, !out.includes(REPORT_TEXT.signatureLabel), '');
  }

  // v2.643 — İmza yöntemi: ıslak / e-imza; seçim yoksa satır basılmaz.
  const sigBase = (m) =>
    S.normalizeCase({
      ...c,
      report: { ...c.report, sections: { ...c.report.sections, signature: true }, signatureMethod: m }
    });
  const eSig = sigBase('electronic');
  const HES = htmlText(eSig), UES = await udfText(eSig), DES = await docxText(eSig);
  for (const [name, out] of [['HTML', HES], ['UDF', UES], ['DOCX', DES]]) {
    check(
      `e-imza satırı (${name})`,
      out.includes(REPORT_TEXT.signatureMethodHeading) && out.includes('e-imza ile imzalanmıştır'),
      ''
    );
  }
  const wSig = sigBase('wet');
  const HWS = htmlText(wSig), UWS = await udfText(wSig), DWS = await docxText(wSig);
  for (const [name, out] of [['HTML', HWS], ['UDF', UWS], ['DOCX', DWS]]) {
    check(`ıslak imza satırı (${name})`, out.includes('Islak imza') && !out.includes('e-imza ile imzalanmıştır'), '');
  }
  const nSig = sigBase('');
  const HNS = htmlText(nSig), UNS = await udfText(nSig), DNS = await docxText(nSig);
  for (const [name, out] of [['HTML', HNS], ['UDF', UNS], ['DOCX', DNS]]) {
    check(`imza yöntemi yok (${name})`, !out.includes(REPORT_TEXT.signatureMethodHeading), '');
  }
}
// Senaryo 108 (v2.569): GÖREVLENDİRME — alt başlıklı gösterimde tekrar yok;
// çok paragraflı kapsam metni üç çıktıda paragraf olarak korunur.
{
  console.log('\n[Senaryo 108] görevlendirme alt başlık + çok paragraf (v2.569)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...withMaterial(),
    assignmentDate: '2026-01-01',
    assignmentScope: 'Birinci kapsam paragrafı.\n\nİkinci kapsam paragrafı.',
    examinationSubject: 'İnceleme konusu',
    report: { partMode: { assignment: 'headed' } }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  const Hr = htmlRaw(c), Ur = await udfRaw(c), Dr = await docxRaw(c);
  check('alt başlıklı: Görevlendirme başlığı var', H.includes('Görevlendirme') && U.includes('Görevlendirme') && D.includes('Görevlendirme'), '');
  check('alt başlıklı: cümle başında tekrar yok', !(H + U + D).includes('Görevlendirme: 01.01.2026'), '');
  checkShared('alt başlıklı: görev cümlesi', '01.01.2026 tarihli yazı ile yapılmıştır.', H, U, D);
  check('çok paragraf: HTML ayrı <p>', Hr.includes('<p>Birinci kapsam paragrafı.</p>') && Hr.includes('<p>İkinci kapsam paragrafı.</p>'), '');
  check('çok paragraf: DOCX satır kırması değil', !Dr.includes('Birinci kapsam paragrafı.<w:br/>İkinci kapsam paragrafı.'), '');
  check('çok paragraf: UDF düzleşmiyor', !Ur.includes('Birinci kapsam paragrafı. İkinci kapsam paragrafı.'), '');
}

// Senaryo 109 (v2.570): ENVANTER TAKMA AD TUTARLILIĞI + MÜKERRER PARÇASI.
// Aynı raporda ses/video KAYIT-xx, ses dışı özgün ad; mükerrer ve incelenmeyen
// tabloları da aynı kuralı kullanır. Mükerrer tablosu ayrı parça ve sütunlu.
{
  console.log('\n[Senaryo 109] envanter takma ad + mükerrer parçası (v2.570)');
  const S = __schemaMod;
  const sha = 'a'.repeat(64);
  const c = S.normalizeCase({
    ...withMaterial(),
    materials: [
      { id: 'm1', name: 'gercek-ses.wav', type: 'audio/wav', size: 1000, duration: 12.5, sha256: sha, tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000 }, segments: [], log: [] },
      { id: 'm2', name: 'kopya-ses.wav', type: 'audio/wav', size: 1000, duration: 12.5, sha256: sha, tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000 }, segments: [], log: [] },
      { id: 'm3', name: 'video.mp4', type: 'video/mp4', size: 1000, duration: 10, sha256: 'b'.repeat(64), tech: { codec: 'AAC', channels: 1, sampleRate: 16000 }, segments: [], log: [] }
    ],
    disks: [{
      id: 'd1',
      device: { model: 'USB Test' },
      files: [
        { name: 'video.mp4', relPath: 'video.mp4', role: 'video', sizeBytes: 1000, materialId: 'm3' },
        { name: 'resim.jpg', relPath: 'resim.jpg', role: 'other', sizeBytes: 200 }
      ]
    }]
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('mükerrer tablosu başlığı', REPORT_TEXT.duplicatesHeading, H, U, D);
  checkShared('mükerrer kopya takma adı', 'KAYIT-02', H, U, D);
  checkShared('incelenmeyen video takma adı', 'KAYIT-03', H, U, D);
  check('özgün kopya adı raporda yok', !(H + U + D).includes('kopya-ses.wav'), '');
  check('özgün video adı raporda yok', !(H + U + D).includes('video.mp4'), '');
  check('ses dışı dosya özgün adıyla', H.includes('resim.jpg') && U.includes('resim.jpg') && D.includes('resim.jpg'), '');

  const off = S.normalizeCase({ ...c, report: { parts: { fileInventory: { duplicates: false } } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  check('mükerrer parçası kapatılınca başlık yok', !(HO + UO + DO).includes(REPORT_TEXT.duplicatesHeading), '');

  const noSha = S.normalizeCase({
    ...c,
    report: {
      parts: { fileInventory: { records: false } },
      columns: { duplicates: { sha256: false } }
    }
  });
  const HS = htmlText(noSha), US = await udfText(noSha), DS = await docxText(noSha);
  // v2.629 — Mükerrer tablosunda SHA-256 sütunu KİLİTLİDİR: kapatılamaz,
  // çünkü eşleşmenin dayanağı odur. Kapalı tercih yazılsa da hash basılır.
  check('mükerrer SHA sütunu kilitli (kapatılamaz)', (HS + US + DS).includes(sha), '');
}

// Senaryo 110 (v2.579): ÜST YAZI + TAM RAPOR tek UDF.
{
  console.log('\n[Senaryo 110] birleşik UDF (v2.579)');
  const S = __schemaMod;
  const c = S.normalizeCase({ ...baseCase(), materials: [] });
  const out = await udfCombinedBlob(c);
  const zip = await JSZip.loadAsync(Buffer.from(await out.blob.arrayBuffer()));
  const xml = await zip.file('content.xml').async('string');
  check('birleşik UDF üst yazı', out.text.includes('ANTALYA 4. ASLİYE HUKUK MAHKEMESİ'), true);
  check('birleşik UDF rapor', out.text.includes('KÜNYE'), true);
  check('birleşik UDF sayfa kırı', /<page-break\b/.test(xml), true);
  check('birleşik UDF rapor offset', /startOffset="\d+"/.test(xml), true);
}


// Senaryo 111 (v2.602): KONUŞMACI–METİN ZAMAN GRAFIĞİ — yalnız PNG görsel.
{
  console.log('\n[Senaryo 111] konuşmacı–metin grafiği PNG (v2.602)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...baseCase(),
    materials: [
      {
        id: 'gm1', name: 'grafik.wav', type: 'audio/wav', size: 1000, duration: 20,
        speakers: [
          { id: 'gp1', name: 'Ali', code: 'S1' },
          { id: 'gp2', name: 'Veli', code: 'S2' }
        ],
        segments: [
          { id: 'gs1', start: '00:00:00.000', end: '00:00:10.000', speaker: 'Ali', speakerId: 'gp1', text: 'bir' },
          { id: 'gs2', start: '00:00:10.000', end: '00:00:20.000', speaker: 'Veli', speakerId: 'gp2', text: 'iki' }
        ],
        log: []
      }
    ]
  });
  const H0 = htmlText(c), U0 = await udfText(c), D0 = await docxText(c);
  check('grafik varsayılan kapalı (H)', !H0.includes(REPORT_TEXT.speakerGraphHeading), '');
  check('grafik varsayılan kapalı (U)', !U0.includes(REPORT_TEXT.speakerGraphHeading), '');
  check('grafik varsayılan kapalı (D)', !D0.includes(REPORT_TEXT.speakerGraphHeading), '');

  const on = S.normalizeCase({ ...c, report: { ...(c.report || {}), parts: { findings: { timeline: true } } } });
  const H = htmlText(on), U = await udfText(on), D = await docxText(on);
  const HR = htmlRaw(on), UR = await udfRaw(on), DR = await docxRaw(on);
  checkShared('grafik başlığı', REPORT_TEXT.speakerGraphHeading, H, U, D);
  checkShared('grafik girişi', REPORT_TEXT.speakerGraphLead, H, U, D);
  checkShared('grafik notu', REPORT_TEXT.speakerGraphNote, H, U, D);
  checkShared('grafik kapsamı', REPORT_TEXT.speakerGraphScope, H, U, D);
  const customNote = S.normalizeCase({ ...on, report: { ...(on.report || {}), timelineNote: 'Özel çizelge açıklaması' } });
  checkShared('grafik özel açıklaması', 'Özel çizelge açıklaması', htmlText(customNote), await udfText(customNote), await docxText(customNote));
  // v2.803 — açıklama kapatılabilir (üç çıktıda da).
  const noNote = S.normalizeCase({ ...on, report: { ...(on.report || {}), graphNote: false } });
  const HN = htmlText(noNote), UN = await udfText(noNote), DN = await docxText(noNote);
  for (const [name, out] of [['HTML', HN], ['UDF', UN], ['DOCX', DN]]) {
    check(`grafik açıklaması kapatılınca yok (${name})`, !out.includes(REPORT_TEXT.speakerGraphNote), '');
  }
  check('grafik ek metin yazmıyor', !/Satırlar \(üstten alta\)|Konuşmacı blokları|Üst üste aralıkları/.test(H + U + D), '');
  // v2.797 — GÖRSEL YOK: zaman matrisi METİN tablo (üç çıktı aynı).
  checkShared('grafik tablosu konuşmacı sütunu', 'KONUŞMACI', H, U, D);
  checkShared('grafik satırı', 'S1 · Ali', H, U, D);
  const off = S.normalizeCase({ ...c, report: { ...(c.report || {}), parts: { findings: { timeline: false } } } });
  const HO = htmlText(off), UO = await udfText(off), DO = await docxText(off);
  check('grafik kapatılınca yok', !(HO + UO + DO).includes(REPORT_TEXT.speakerGraphHeading), '');
}

// Senaryo 111b (v2.806): sütun kapalıyken gözlem/durum not olarak yazılır.
{
  console.log('\n[Senaryo 111b] kapalı sütunun notu (v2.806)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...baseCase(),
    report: { columns: { segments: { obs: false, review: false } }, parts: { findings: { columnNotes: true } } },
    materials: [
      {
        id: 'n1', name: 'not.wav', type: 'audio/wav', size: 1, duration: 20,
        speakers: [{ id: 'nsp1', code: 'S1', name: 'Ali', label: 'Ali' }],
        segments: [
          { id: 'ns1', start: '00:00:00.000', end: '00:00:05.000', speaker: 'Ali', speakerId: 'nsp1', text: 'bir', review: 'approved', obs: { overlap: true } },
          { id: 'ns2', start: '00:00:05.000', end: '00:00:10.000', speaker: 'Ali', speakerId: 'nsp1', text: 'iki', review: 'inaudible' }
        ],
        log: []
      }
    ]
  });
  // v2.808 — not varsayılan KAPALI: parça açılmadan yazılmaz.
  const offPart = S.normalizeCase({
    ...c,
    report: { ...(c.report || {}), parts: { ...((c.report || {}).parts || {}), findings: { ...(((c.report || {}).parts || {}).findings || {}), columnNotes: false } } }
  });
  const HOFF = htmlText(offPart);
  check('kapalı sütun notu varsayılan kapalı', !HOFF.includes('Gözlemler:'), '');
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('gözlem notu başlığı', 'Gözlemler:', H, U, D);
  checkShared('gözlem notu içeriği', 'eşzamanlı konuşma', H, U, D);
  checkShared('durum notu başlığı', 'Durum notları:', H, U, D);
  checkShared('durum notu içeriği', 'Anlaşılmadı', H, U, D);
}

// Senaryo 112 (v2.602): ÜST ÜSTE — görselde renklerle görünür, ek yazı yok.
{
  console.log('\n[Senaryo 112] grafikte üst üste (v2.602)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...baseCase(),
    materials: [
      {
        id: 'om1', name: 'ustuste.wav', type: 'audio/wav', size: 1, duration: 15,
        speakers: [
          { id: 'op1', name: 'Ali', code: 'S1' },
          { id: 'op2', name: 'Veli', code: 'S2' }
        ],
        segments: [
          { id: 'os1', start: '00:00:00.000', end: '00:00:10.000', speaker: 'Ali', speakerId: 'op1', text: 'bir' },
          { id: 'os2', start: '00:00:05.000', end: '00:00:15.000', speaker: 'Veli', speakerId: 'op2', text: 'iki' }
        ],
        log: []
      }
    ],
    report: { parts: { findings: { timeline: true } } }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('grafik başlığı', REPORT_TEXT.speakerGraphHeading, H, U, D);
  check('üst üste ek yazı yok', !/Üst üste aralıkları|X \(üst üste\)/.test(H + U + D), '');
  // v2.797 — üst üste, aynı satırda iki ■ ile görünür; görsel yok.
  checkShared('üst üste iki ayrı sıra', 'S2 · Veli', H, U, D);
  const HRo = htmlRaw(c), DRo = await docxRaw(c);
  check('üst üste görsel yok', !/data:image\/png;base64,/.test(HRo) && !/<w:drawing>/.test(DRo), '');
}


// Senaryo 113 (v2.608): BULGULAR BLOK ALT PARÇALARI — deşifre/konuşmacı ayrı.
{
  console.log('\n[Senaryo 113] bulgular blok alt parçaları (v2.608)');
  const S = __schemaMod;
  const base = S.normalizeCase({
    ...baseCase(),
    materials: [
      {
        id: 'bp1', name: 'blok.wav', type: 'audio/wav', size: 1, duration: 10,
        speakers: [{ id: 'bpp1', name: 'Ali', code: 'S1' }],
        segments: [{ id: 'bps1', start: '00:00:00.000', end: '00:00:10.000', speaker: 'Ali', speakerId: 'bpp1', text: 'bir' }],
        log: []
      }
    ]
  });
  const offT = S.normalizeCase({ ...base, report: { parts: { findings: { transcript: false } } } });
  const HT = htmlText(offT), UT = await udfText(offT), DT = await docxText(offT);
  check('deşifre parçası kapatılınca başlık yok', !(HT + UT + DT).includes(REPORT_TEXT.recordTranscriptHeading), '');
  check('konuşmacı tablosu kalır', (HT + UT + DT).includes(REPORT_TEXT.recordSpeakersHeading), '');

  const offS = S.normalizeCase({ ...base, report: { parts: { findings: { recordSpeakers: false } } } });
  const HS = htmlText(offS), US = await udfText(offS), DS = await docxText(offS);
  check('konuşmacı tablosu kapatılınca başlık yok', !(HS + US + DS).includes(REPORT_TEXT.recordSpeakersHeading), '');
  check('deşifre tablosu kalır', (HS + US + DS).includes(REPORT_TEXT.recordTranscriptHeading), '');

  const offM = S.normalizeCase({ ...base, report: { parts: { findings: { recordMeta: false } } } });
  const HM = htmlText(offM), UM = await udfText(offM), DM = await docxText(offM);
  check('kayıt bilgisi kapatılınca kayıt başlığı kalır', (HM + UM + DM).includes('KAYIT-01'), '');
}

// Senaryo 114: GÖZLEM sütunu kapalıyken "kapalıdır" NOTU YAZILMAZ (v2.632).
// Kullanıcı: kayıt bazında bulgularda GÖZLEM kapatılınca altına "kapalıdır"
// yazılmasın. Gözlem işaretleri zaten tabloda yok; ek açıklama istenmiyor.
{
  console.log('\n[Senaryo 114] GÖZLEM sütunu kapalı — not yazılmaz (v2.632)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...baseCase(),
    report: { columns: { segments: { obs: false } } },
    materials: [{
      id: 'om1', name: 'zil.wav', type: 'audio/wav', size: 1, duration: 10,
      segments: [{ id: 'os1', start: '00:00:00.000', end: '00:00:10.000', text: 'bir', review: 'approved', obs: { phoneRing: true } }],
      log: []
    }]
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  check('GÖZLEM kapalı notu yazılmaz', !/GÖZLEM sütunu bu raporda kapalıdır/.test(H + U + D), '');
  checkShared('telefon zili gözlem etiketi anahtarda', 'telefon zili / çalma sesi', H, U, D);
}

// --- Senaryo 115: v2.660 veriye dayalı metinler ve parça sırası -----------
{
  console.log('\n[Senaryo 115] Veriye dayalı yöntem, ayrı zaman satırları, parça sırası (v2.660)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...baseCase(),
    materials: [
      {
        id: 'v1', name: 'a.wav', type: 'audio/wav', size: 2048, duration: 10,
        sha256: 'a'.repeat(64), tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000 },
        segments: [
          { id: 'v1s1', start: '00:00:00.000', end: '00:00:05.000', text: 'birinci kayıt metni', review: 'approved', speaker: 'S1' },
          { id: 'v1s2', start: '00:00:04.000', end: '00:00:09.000', text: 'ikinci bölüm', review: 'approved', speaker: 'S2' }
        ],
        log: []
      },
      { id: 'v2', name: 'bos.wav', type: 'audio/wav', size: 0, duration: 0, segments: [], log: [] }
    ],
    report: { partOrder: { findings: ['intro', 'unanalyzed', 'records', 'recordMeta', 'recordSpeakers', 'timeline', 'warnings', 'transcript'] } }
  });
  const H = htmlText(c);
  check('yöntem iş akışı yazar', /İnceleme süreci:/.test(H));
  check('yöntem toplam süre/boyut yazar', /Toplam dosya boyutu 2,0 KB/.test(H));
  check('bilinçli üst üste konuşma sınır hatası sayılmaz', /bilerek çakışır ve bu bir sınır hatası değildir/.test(H));
  check('bilinçli çakışmada "sınırları kontrol et" denmez', !/aynı konuşmacının bölümleri zaman bakımından çakışmaktadır/.test(H));
  check('eski birleşik zaman ifadesi yok', !/zaman çakışması veya tekrarı/.test(H));
  check('sonuç değerlendirilmeyeni söyler', /hukuki nitelendirme değerlendirilmemiştir/.test(H));
  check(
    'bulgular parça sırası uygulanır (önce incelenemeyen)',
    H.indexOf('Çözümlenemeyen kayıtlar') >= 0 &&
      H.indexOf('Çözümlenemeyen kayıtlar') < H.indexOf('birinci kayıt metni')
  );

  const legalOff = S.normalizeCase({
    ...baseCase(),
    report: { parts: { legalBasis: { standards: false } } }
  });
  const HL = htmlText(legalOff);
  check('hukuki standart parçası kapatılınca çıkmaz', !/Teknik standartlar:/.test(HL));
  check('hukuki genel çerçeve kalır', /Genel çerçeve:/.test(HL));

  const legalNone = S.normalizeCase({
    ...baseCase(),
    report: { parts: { legalBasis: { scope: false, framework: false, standards: false, limit: false } } }
  });
  const HN = htmlText(legalNone);
  check('tüm hukuki parçalar kapalıysa başlık çizilmez', !/HUKUKİ VE YÖNTEMSEL DAYANAKLAR/.test(HN));
}
// --- Senaryo 116: konuşmacı zaman matrisi DOCX yerleşimi -------------------
{
  console.log('\n[Senaryo 116] Konuşmacı zaman matrisi DOCX yerleşimi (v2.797)');
  const S = __schemaMod;
  const speakers = Array.from({ length: 6 }, (_, i) => ({
    id: 'p' + (i + 1),
    code: 'S' + (i + 1),
    name: 'KONUŞMACI ' + (i + 1)
  }));
  const segments = speakers.map((sp, i) => ({
    id: 'gs' + (i + 1),
    start: `00:00:${String(i * 8).padStart(2, '0')}.000`,
    end: `00:00:${String(i * 8 + 10).padStart(2, '0')}.000`,
    text: 'konuşma ' + (i + 1),
    speaker: sp.name,
    review: 'approved'
  }));
  const c = S.normalizeCase({
    ...baseCase(),
    report: { parts: { findings: { timeline: true } } },
    materials: [{
      id: 'g1', name: 'g.wav', type: 'audio/wav', size: 1000, duration: 60,
      sha256: 'a'.repeat(64), tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000 },
      speakers, segments, log: []
    }]
  });
  const xml = await docxRawXml(c);
  const pgW = Number((xml.match(/<w:pgSz[^>]*w:w="(\d+)"/) || [])[1]);
  const left = Number((xml.match(/<w:pgMar[^>]*w:left="(\d+)"/) || [])[1]);
  const right = Number((xml.match(/<w:pgMar[^>]*w:right="(\d+)"/) || [])[1]);
  const contentTw = pgW - left - right;
  // Kulvar tablosunun KENDİSİ: 'KONUŞMACI' tam hücresi (konuşmacı tablosu
  // başlığı 'KONUŞMACI KODU' olduğu için karışmaz).
  const ti = xml.indexOf('>KONUŞMACI<');
  check('konuşmacı kulvarı DOCX gövdesinde var', ti >= 0);
  const tblStart = ti >= 0 ? xml.lastIndexOf('<w:tbl>', ti) : -1;
  const tblEnd = ti >= 0 ? xml.indexOf('</w:tbl>', ti) : -1;
  const table = tblStart >= 0 && tblEnd > ti ? xml.slice(tblStart, tblEnd) : '';
  const grid = [...table.matchAll(/<w:gridCol w:w="(\d+)"/g)].map((m) => Number(m[1]));
  check('kulvar sütunları var', grid.length >= 2, String(grid.length));
  check('kulvar metin alanına sığar', grid.reduce((a, b) => a + b, 0) <= contentTw + 5, `${grid.reduce((a, b) => a + b, 0)} <= ${contentTw}`);
  check('kulvar tablosu çerçeveli', /<w:tblBorders>[\s\S]{0,600}<w:top w:val="single"/.test(table));
  check('kulvar satırı sayfada bölünmez', /<w:cantSplit\/>/.test(table));
  check('kulvar başlığından önce boşluk var', /w:before="160"/.test(xml));
}

// --- Senaryo 117: v2.668 görsel bağlam bölümü -----------------------------
{
  console.log('\n[Senaryo 117] Görsel bağlam bölümü (v2.668)');
  const S = __schemaMod;
  const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl2nWQAAAAASUVORK5CYII=';
  const img = { dataUrl: 'data:image/png;base64,' + png, base64: png, width: 1, height: 1 };
  const visual = (over = {}) => ({
    id: 'vs1', materialId: 'v1', sourceMaterialId: 'v1', kind: 'video-frame',
    sourceFileName: 'kayit.mp4', sourceSha256: 'a'.repeat(64), atSec: 12.5,
    mimeType: 'image/png', width: 1, height: 1, sizeBytes: 68, sha256: 'b'.repeat(64),
    method: 'Video oynatıcıda zaman koduna gidilerek kare alma',
    capturedAt: '2026-12-07T10:00:00.000Z', capturedBy: 'test', caption: 'Kare 00:00:12.500',
    includeInReport: true, order: 1, __img: img, ...over
  });
  const mk = (visualOver = {}, sectionOn = true) => S.normalizeCase({
    ...baseCase(),
    report: { sections: { visualContext: sectionOn } },
    materials: [{ id: 'v1', name: 'kayit.mp4', type: 'video/mp4', size: 1000, duration: 30, sha256: 'a'.repeat(64), tech: { codec: 'MP4', channels: 2, sampleRate: 48000 }, segments: [], log: [] }],
    visuals: [visual(visualOver)]
  });
  const c = mk();
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('görsel bağlam başlığı', SEC_TITLE.visualContext, H, U, D);
  checkShared('görsel açıklaması', 'Kare 00:00:12.500', H, U, D);
  checkShared('kaynak dosya', 'kayit.mp4', H, U, D);
  checkShared('görsel bağlam uyarısı', REPORT_TEXT.visualContextIntro, H, U, D);
  checkShared('görsel bağlam notu', REPORT_TEXT.visualContextNote, H, U, D);
  const cg = mk({ id: 'vsg', materialId: '', caption: 'Genel kare' });
  checkShared('genel görsel açıklaması', REPORT_TEXT.visualContextGeneralNote, htmlText(cg), await udfText(cg), await docxText(cg));
  checkShared('kaynak SHA-256', 'a'.repeat(64), H, U, D);
  checkShared('görsel SHA-256', 'b'.repeat(64), H, U, D);
  check('HTML görseli taşır', /<img class="paper-visual-img"[^>]+src="data:image\/png/.test(htmlRaw(c)));
  const ux = await udfRaw(c);
  check('UDF görsel düğümü taşır', /<image imageData="[^"]+"/.test(ux));
  const dx = await docxRaw(c);
  check('DOCX görsel ilişkisi taşır', /graph\d+\.png/.test(dx));
  // v2.684 — Belge kopyası JPEG ise DOCX medya uzantısı .jpg olur.
  const jpgCase = mk({ __img: { dataUrl: 'data:image/jpeg;base64,' + png, base64: png, width: 100, height: 50, mimeType: 'image/jpeg' } });
  check('DOCX JPEG görseli .jpg taşır', /graph\d+\.jpg/.test(await docxRaw(jpgCase)));
  check('bölüm kapalıyken görsel bağlam yok', !htmlText(mk({}, false)).includes(SEC_TITLE.visualContext));
  check('hash yoksa bölüm çizilmez', !htmlText(mk({ sha256: '', sourceSha256: '' })).includes(SEC_TITLE.visualContext));
  const annex = annexDocumentCase(c, { kind: 'sections', sections: ['visualContext'] });
  check('EK-N görsel bağlamı taşır', htmlText(annex).includes(SEC_TITLE.visualContext));
  for (const [size, cols] of [['tiny', 4], ['small', 3], ['medium', 2], ['large', 1]]) {
    const cs = mk();
    cs.report.visualSize = size;
    const hr = htmlRaw(cs);
    check(`HTML görsel boyutu ${size}`, new RegExp(`paper-visual-grid is-${size}`).test(hr) && hr.includes(`repeat(${cols},minmax(0,1fr))`));
    const ur = await udfRaw(cs);
    check(`UDF görsel boyutu ${size}`, ur.includes(`columnCount="${cols}"`));
    // v2.684 — Görsel, UDF hücresini aşmaz (genişlik ≤ sütun - pay).
    const big = mk({ __img: { dataUrl: 'data:image/png;base64,' + png, base64: png, width: 1600, height: 900 } });
    big.report.visualSize = size;
    const bur = await udfRaw(big);
    const iw = Number((bur.match(/<image [^>]*width="(\d+)"/) || [])[1] || 0);
    check(`UDF görsel genişliği sütuna sığar ${size}`, iw > 0 && iw <= Math.floor(510 / cols) - 8, `${iw} ≤ ${Math.floor(510 / cols) - 8}`);
    const dr = await docxRaw(cs);
    check(`DOCX görsel boyutu ${size}`, (dr.match(/<w:gridCol /g) || []).length >= cols);
  }
  const cf = mk();
  cf.report.visualSize = 'full';
  check('HTML tam sayfa görsel', htmlRaw(cf).includes('paper-visual-full'));
  check('UDF tam sayfa sayfa kırı', (await udfRaw(cf)).includes('<page-break/>'));
  const cfBig = mk({ __img: { dataUrl: 'data:image/png;base64,' + png, base64: png, width: 1600, height: 900 } });
  cfBig.report.visualSize = 'full';
  const cfBigUdf = await udfRaw(cfBig);
  const fullW = Number((cfBigUdf.match(/<image [^>]*width="(\d+)"/) || [])[1] || 0);
  check('UDF tam sayfa görsel genişliği sayfaya sığar', fullW > 0 && fullW <= 500, String(fullW));
  check('DOCX tam sayfa sayfa kırı', (await docxRaw(cf)).includes('w:type="page"'));
  const cOff = mk();
  cOff.report.visualFields = { caption: false, source: false, time: false, method: false, hashes: false, redaction: false };
  const hOff = htmlText(cOff), uOff = await udfText(cOff), dOff = await docxText(cOff);
  check('alanlar kapalı: açıklama yok (H/U/D)', !hOff.includes('Kare 00:00:12.500') && !uOff.includes('Kare 00:00:12.500') && !dOff.includes('Kare 00:00:12.500'));
  check('alanlar kapalı: kaynak yok (H/U/D)', !hOff.includes('kayit.mp4') && !uOff.includes('kayit.mp4') && !dOff.includes('kayit.mp4'));
  check('alanlar kapalı: hash yok (H/U/D)', !hOff.includes('b'.repeat(64)) && !uOff.includes('b'.repeat(64)) && !dOff.includes('b'.repeat(64)));
}


// --- Senaryo 118: v2.673 kapak/künye ortak alanlar + hizalama -------------
{
  console.log('\n[Senaryo 118] Kapak/künye ortak alanlar + hizalama (v2.673)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...baseCase(),
    report: {
      parts: baseCase().report.parts,
      sections: { cover: true, identity: true },
      coverAlign: { heading: 'right', body: 'left' },
      identityAlign: { heading: 'center', body: 'right' }
    }
  });
  const hr = htmlRaw(c);
  check('kapak başlığı sağa yaslı', /paper-cover-court" style="text-align:right"/.test(hr));
  check('kapak içeriği sola yaslı', /paper-cover-line" style="text-align:left"/.test(hr));
  check('künye başlığı ortalı', /<h3 style="text-align:center">[^<]*KÜNYE/.test(hr));
  check('künye içeriği sağa yaslı', /cover-fields" style="text-align:right"/.test(hr));
  check('kapakta taraf bilgisi var', /Deniz Aras/.test(hr));
  check('künyede bilirkişi alanı var', /Örnek Bilirkişi/.test(hr));
  const ur = await udfRaw(c);
  check('UDF hizalama kodları', /Alignment="1"/.test(ur) && /Alignment="2"/.test(ur));
  const dr = await docxRaw(c);
  check('DOCX hizalama kodları', /w:jc w:val="center"/.test(dr) && /w:jc w:val="right"/.test(dr));
}

// --- Senaryo 118b: v2.944 kapak dikey hizası -------------------------------
{
  console.log('\n[Senaryo 118b] Kapak dikey hizası (v2.944)');
  const S = __schemaMod;
  const mk = (va) =>
    S.normalizeCase({
      ...baseCase(),
      report: { parts: baseCase().report.parts, sections: { cover: true }, coverVAlign: va }
    });
  const hTop = htmlRaw(mk('top'));
  const uTop = await udfRaw(mk('top'));
  const dTop = await docxRaw(mk('top'));
  check('üst: HTML kapakta üst boşluk yok', !/paper-cover"[^>]*padding-top/.test(hTop));
  check('üst: UDF üst boşluk paragrafı yok', !/SpaceAbove="[1-9][0-9]{2,}" SpaceBelow="0"/.test(uTop));
  check('üst: DOCX üst boşluk paragrafı yok', !/w:line="20" w:lineRule="exact"/.test(dTop));

  const hMid = htmlRaw(mk('middle'));
  const uMid = await udfRaw(mk('middle'));
  const dMid = await docxRaw(mk('middle'));
  check('orta: HTML kapakta üst boşluk var', /paper-cover"[^>]*padding-top:[0-9.]+pt/.test(hMid));
  check('orta: UDF üst boşluk paragrafı var', /SpaceAbove="[1-9][0-9]{2,}" SpaceBelow="0"/.test(uMid));
  check('orta: DOCX üst boşluk paragrafı var', /w:line="20" w:lineRule="exact"/.test(dMid));

  const hBot = htmlRaw(mk('bottom'));
  const gapOf = (s) => Number((s.match(/paper-cover"[^>]*padding-top:([0-9.]+)pt/) || [])[1] || 0);
  check('alt boşluğu ortadan büyük (HTML)', gapOf(hBot) > gapOf(hMid));

  // Boşluk metin üretmez: üç çıktının metni üst ile aynı kalır.
  check('orta metni üstle aynı (HTML)', htmlText(mk('middle')) === htmlText(mk('top')));
  check('orta metni üstle aynı (UDF)', (await udfText(mk('middle'))) === (await udfText(mk('top'))));
  check('orta metni üstle aynı (DOCX)', (await docxText(mk('middle'))) === (await docxText(mk('top'))));
}

// --- Senaryo 119: UDF zaman matrisi (görsel değil) ------------------------
{
  console.log('\n[Senaryo 119] UDF zaman matrisi ve gövde yerleşimi (v2.797)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...baseCase(),
    report: { parts: { findings: { timeline: true } } },
    materials: [
      {
        id: 'g1', name: 'grafik.wav', type: 'audio/wav', size: 2048, duration: 10,
        sha256: 'b'.repeat(64), tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000 },
        speakers: [{ id: 'g1sp1', code: 'S1', name: 'Tanık', label: 'Tanık' }],
        segments: [
          { id: 'g1s1', start: '00:00:00.000', end: '00:00:05.000', text: 'birinci kayıt metni', review: 'approved', speaker: 'Tanık', speakerId: 'g1sp1' },
          { id: 'g1s2', start: '00:00:05.000', end: '00:00:10.000', text: 'ikinci kayıt metni', review: 'approved', speaker: 'Tanık', speakerId: 'g1sp1' }
        ],
        log: []
      }
    ]
  });
  const ux = await udfRaw(c);
  check('UDF kulvar tablosu', /<table [^>]*columnSpans=/.test(ux) && ux.includes('KONUŞMACI'));
  check('UDF konuşma sırası', ux.includes('S1 · Tanık'));
  check('UDF grafik görseli yok', !/<image imageData="/.test(ux));
  check('UDF kulvar işareti', ux.includes('■'));
}

// --- Senaryo 120: v2.676 kapak sırası ------------------------------------
{
  console.log('\n[Senaryo 120] Kapak sırası ekrana ve üç çıktıya yansır (v2.676)');
  const S = __schemaMod;
  const base = S.normalizeCase({
    ...baseCase(),
    court: 'Antalya 4. Asliye Hukuk Mahkemesi', fileNo: '2026/1', subject: 'Konu',
    caseDate: '2026-01-05', expertName: 'A. Bilirkişi', expertTitle: 'Bilirkişi',
    registryNo: '123', expertField: '56.12', reportDate: '2026-02-01'
  });
  const defC = S.normalizeCase({ ...base, report: { ...base.report, sections: { ...base.report.sections, cover: true } } });
  const Hd = htmlText(defC);
  check('varsayılan kapakta merci önce', Hd.indexOf('ANTALYA 4. ASLİYE HUKUK MAHKEMESİ') >= 0 &&
    Hd.indexOf('ANTALYA 4. ASLİYE HUKUK MAHKEMESİ') < Hd.indexOf('DOSYA NO'));
  check('varsayılan kapakta bilirkişi sonda', Hd.indexOf('DOSYA NO') < Hd.indexOf('A. Bilirkişi'));

  const rev = [
    'expertField', 'registryNo', 'expertTitle', 'expertName', 'reportDate', 'inspectionDate',
    'assignmentDuration', 'assignmentDate', 'assignment', 'defendantCounsel', 'defendant',
    'plaintiffCounsel', 'plaintiff', 'date', 'subject', 'reportNo', 'fileNo', 'heading', 'court'
  ];
  const revC = S.normalizeCase({
    ...base,
    report: { ...base.report, sections: { ...base.report.sections, cover: true }, partOrder: { ...base.report.partOrder, cover: rev } }
  });
  const H = htmlText(revC), U = await udfText(revC), D = await docxText(revC);
  check('HTML kapak sırası panelden', H.indexOf('A. Bilirkişi') >= 0 && H.indexOf('A. Bilirkişi') < H.indexOf('DOSYA NO'));
  check('UDF kapak sırası panelden', U.indexOf('A. Bilirkişi') >= 0 && U.indexOf('A. Bilirkişi') < U.indexOf('DOSYA NO'));
  check('DOCX kapak sırası panelden', D.indexOf('A. Bilirkişi') >= 0 && D.indexOf('A. Bilirkişi') < D.indexOf('DOSYA NO'));

  const idC = S.normalizeCase({
    ...base,
    report: { ...base.report, sections: { ...base.report.sections, cover: true }, coverStyle: 'identity', partOrder: { ...base.report.partOrder, cover: rev } }
  });
  const HI = htmlRaw(idC);
  const firstRow = (HI.match(/<table class="paper-table cover-fields"[^>]*><tbody><tr><td>([^<]+)<\/td>/) || [])[1] || '';
  check('künye görünümlü kapakta tablo sırası panelden', firstRow === 'RAPOR TARİHİ', firstRow);
}

// --- Senaryo 121: v2.685 zaman çakışması ekran uyarısı --------------------
{
  console.log('\n[Senaryo 121] Zaman çakışması ekran uyarısı çıktıya girmez (v2.685)');
  const S = __schemaMod;
  const c = S.normalizeCase({
    ...baseCase(),
    materials: [{
      id: 't685', name: 'zaman.wav', type: 'audio/wav', size: 1000, duration: 12.5,
      sha256: 'd'.repeat(64), tech: { codec: 'PCM (WAV)', channels: 1, sampleRate: 16000 },
      segments: [
        { id: 't685a', start: '00:00:00.000', end: '00:00:06.000', text: 'birinci', review: 'approved', speaker: 'S1' },
        { id: 't685b', start: '00:00:05.000', end: '00:00:11.000', text: 'ikinci', review: 'approved', speaker: 'S1' }
      ],
      log: []
    }]
  });
  const raw = htmlRaw(c);
  check('önizlemede ekran-only zaman uyarısı var', /paper-time-alert screen-only/.test(raw));
  check('önizlemede çakışan bölüme git düğmesi var', /data-time-goto="t685\|0"/.test(raw));
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  check('zaman uyarısı HTML metnine girmez', !/Rapor çıktısı bu çakışmalar/.test(H));
  check('zaman uyarısı UDF metnine girmez', !/Rapor çıktısı bu çakışmalar/.test(U));
  check('zaman uyarısı DOCX metnine girmez', !/Rapor çıktısı bu çakışmalar/.test(D));
  // v2.763 — Çakışma raporu kilitler; raporda işlem/aksiyon cümlesi YER ALMAZ.
  check('çakışma işlem cümlesi rapora girmez (H)', !H.includes('aynı konuşmacının bölümleri zaman bakımından çakışmaktadır'));
  check('çakışma işlem cümlesi rapora girmez (U)', !U.includes('aynı konuşmacının bölümleri zaman bakımından çakışmaktadır'));
  check('çakışma işlem cümlesi rapora girmez (D)', !D.includes('aynı konuşmacının bölümleri zaman bakımından çakışmaktadır'));
}

// --- Senaryo 122: v2.809 konuşmacı hücresi birleştirme --------------------
// Veri cümle düzeyinde kalır; yalnız KOD/ETİKET/KİŞİ KODU/KİŞİ ETİKETİ
// hücreleri tur boyunca birleşir. Üç çıktı aynı davranışı göstermelidir.
{
  console.log('\n[Senaryo 122] Konuşmacı hücresi tur bazında birleşir (v2.809)');
  const spanCase = speakerSpanCase;
  const c = spanCase();
  const raw = htmlRaw(c);
  const spans = raw.match(/rowspan="(\d+)"/g) || [];
  check('HTML: 3 satırlık tur dört sütunda birleşir', spans.length === 4 && spans.every((x) => x === 'rowspan="3"'), spans.join(','));
  const tbl = (() => {
    const i = raw.indexOf('Birinci cümle.');
    return raw.slice(raw.lastIndexOf('<table', i), raw.indexOf('</table>', i));
  })();
  const rowCells = tbl.split('<tr>').slice(2).map((r) => (r.match(/<td/g) || []).length);
  check('HTML: 1. satır 7 hücre, 2–3. satır 3 hücre', rowCells[0] === 7 && rowCells[1] === 3 && rowCells[2] === 3, rowCells.join(','));
  check('HTML: belirsiz satır birleşmeyi bozmaz, DURUM korunur', htmlText(c).includes('Belirsiz okuma'));

  const dx = await docxRaw(c);
  const restart = (dx.match(/<w:vMerge w:val="restart"\/>/g) || []).length;
  const cont = (dx.match(/<w:vMerge\/>/g) || []).length;
  check('DOCX: 4 sütun birleşik başlar, 8 devam hücresi', restart === 4 && cont === 8, `restart=${restart} continue=${cont}`);

  const ux = await udfRaw(c);
  check('UDF: rowspan="3" dört sütunda', (ux.match(/rowspan="3"/g) || []).length === 4);
  // UDF metni CDATA havuzunda durur; tablo `rowspan` ile bulunur.
  const utbl = (() => {
    const i = ux.indexOf('rowspan="3"');
    return ux.slice(ux.lastIndexOf('<table', i), ux.indexOf('</table>', i));
  })();
  const uCells = utbl.split('<row ').slice(1).map((r) => (r.match(/<cell/g) || []).length);
  check('UDF: kapsanan hücreler satırdan çıkarılır', uCells[0] === 7 && uCells[1] === 7 && uCells[2] === 3 && uCells[3] === 3, uCells.join(','));

  const off = spanCase({ speakerSpan: false });
  check('anahtar kapalı: HTML rowspan yok', !/rowspan="/.test(htmlRaw(off)));
  check('anahtar kapalı: DOCX vMerge yok', !/w:vMerge/.test(await docxRaw(off)));
  check('anahtar kapalı: UDF rowspan yok', !/rowspan="/.test(await udfRaw(off)));
}

// --- Senaryo 123: v2.810 tur arka planı ------------------------------------
// Birleşik konuşmacı hücresi satır bazlı şeritle kesilmemeli: aynı turun
// satırları AYNI arka planı paylaşır. Şerit satır başına değil TUR başına döner.
{
  console.log('\n[Senaryo 123] Tur satırları aynı arka planı paylaşır (v2.810)');
  const c = speakerSpanCase();
  const raw = htmlRaw(c);
  const tbl = (() => {
    const i = raw.indexOf('Birinci cümle.');
    return raw.slice(raw.lastIndexOf('<table', i), raw.indexOf('</table>', i));
  })();
  const rowBg = tbl.split('<tr>').slice(2).map((r) => {
    const found = [...r.matchAll(/background:([^";]+)/g)].map((m) => m[1]);
    return [...new Set(found)];
  });
  check('HTML: tur içinde tek arka plan', rowBg[0].length === 1 && rowBg[1].length === 1 && rowBg[2].length === 1 && rowBg[0][0] === rowBg[1][0] && rowBg[0][0] === rowBg[2][0], JSON.stringify(rowBg.slice(0, 3)));
  check('HTML: sonraki tur farklı arka plan', rowBg[3].length === 1 && rowBg[3][0] !== rowBg[0][0], `${rowBg[0][0]} → ${rowBg[3][0]}`);
  check('HTML: tur bandı tek renk (#eef3f8)', rowBg[3][0] === '#eef3f8' && (raw.match(/background:#eef3f8/g) || []).length === 7, `${rowBg[3][0]} · ${(raw.match(/background:#eef3f8/g) || []).length}`);
  check('HTML: atanmamış satır kendi turunda', rowBg[4].length === 1 && rowBg[4][0] === rowBg[0][0], rowBg[4][0]);

  const dx = await docxRaw(c);
  const dtbl = (() => {
    const i = dx.indexOf('Birinci cümle.');
    return dx.slice(dx.lastIndexOf('<w:tbl>', i), dx.indexOf('</w:tbl>', i));
  })();
  check('DOCX: şerit tur başına (tek tur bantlı)', (dtbl.match(/w:fill="EEF3F8"/g) || []).length === 7, String((dtbl.match(/w:fill="EEF3F8"/g) || []).length));
  check('DOCX: tur bandı tek renk', !/w:fill="FBFCFD"/.test(dtbl));

  const ux = await udfRaw(c);
  const utbl = (() => {
    const i = ux.indexOf('rowspan="3"');
    return ux.slice(ux.lastIndexOf('<table', i), ux.indexOf('</table>', i));
  })();
  const uRows = utbl.split('<row ').slice(1).map((r) => [...new Set([...r.matchAll(/fillColor="([^"]+)"/g)].map((m) => m[1]))]);
  check('UDF: tur içinde tek dolgu', uRows[1].length === 1 && uRows[2].length === 1 && uRows[3].length === 1 && uRows[1][0] === uRows[2][0] && uRows[1][0] === uRows[3][0], JSON.stringify(uRows.slice(1, 4)));
  const turnBandSigned = String((0xff000000 | 0xeef3f8) | 0);
  check('UDF: sonraki tur farklı dolgu', uRows[4].length === 1 && uRows[4][0] !== uRows[1][0], `${uRows[1][0]} → ${uRows[4][0]}`);
  check('UDF: tur bandı tek renk (EEF3F8)', uRows[4][0] === turnBandSigned && uRows[1][0] === '16777215', `${uRows[1][0]} / ${uRows[4][0]} · beklenen ${turnBandSigned}`);

  // v2.811 — Birleşik konuşmacı hücresi DİKEY ORTALANIR (DOCX zaten ortada;
  // HTML ve UDF üstteydi). Sıradan hücreler üstte kalır: uzun metin ortada
  // yüzmez.
  const anchorCells = [...raw.matchAll(/<td[^>]*rowspan="3"[^>]*>/g)].map((m) => m[0]);
  check('HTML: birleşik hücre dikey ortalı', anchorCells.length === 4 && anchorCells.every((c) => /vertical-align:middle/.test(c)), String(anchorCells.length));
  check('HTML: yalnız birleşik hücreler ortalanır', !/<td[^>]*vertical-align:middle[^>]*>(?![^<]*)/.test('') && (raw.match(/vertical-align:middle/g) || []).length === 4, String((raw.match(/vertical-align:middle/g) || []).length));
  check('UDF: birleşik hücre align="vcenter"', (ux.match(/<cell rowspan="3"[^>]*align="vcenter"/g) || []).length === 4);
  check('UDF: sıradan hücre align="top"', /<cell colspan="1" align="top"/.test(ux));

  const off = speakerSpanCase({ speakerSpan: false });
  check('anahtar kapalı: satır bazlı şerit korunur', !/background:transparent/.test(htmlRaw(off)));
}

// Senaryo 130 (v2.952): köken tablosu aynı bilgiyi 7 kez yazmaz.
{
  console.log('\n[Senaryo 130] köken tablosu tekrarı kaldırır (v2.952)');
  const mats = ['a.wav', 'b.wav', 'c.wav'].map((n, i) => ({
    id: 'm' + i,
    name: n,
    type: 'audio/wav',
    size: 1000,
    duration: 10,
    origin: {
      mediumType: 'usb',
      mediumLabel: i === 2 ? 'FLASH-02' : 'FLASH-01',
      deliveredBy: 'K2',
      deliveredAt: '2026-05-04',
      deliveryPlace: 'ANTALYA HUKUK MAHKEMELERİ ÖN BÜROSU',
      recordingDevice: '',
      recordingAt: ''
    },
    segments: [],
    log: []
  }));
  const c = baseCase({ materials: mats, report: { parts: {} } });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('köken ortak bilgi satırı', REPORT_TEXT.originCommonPrefix, H, U, D);
  checkShared('köken ortak teslim eden', 'TESLİM EDEN: K2', H, U, D);
  check('köken ortak sütun tabloda YOK (H)', !/TESLİM EDEN[\s\S]{0,80}K2[\s\S]{0,80}K2/.test(H), '');
  check('köken değişen sütun tabloda (H)', /ORTAM ETİKETİ/.test(H), '');
  check('köken ortak değer TEK kez (H)', (H.match(/K2/g) || []).length <= 2, String((H.match(/K2/g) || []).length));
}

// Senaryo 131 (v2.958): yöntem bölümü gösterim şeklini izler.
{
  console.log('\n[Senaryo 131] yöntem: birleşik/alt başlıklı + kalın etiket (v2.958)');
  const combined = baseCase({ report: { parts: {}, partMode: { method: 'combined' } } });
  const H = htmlText(combined), U = await udfText(combined), D = await docxText(combined);
  checkShared('yöntem lead metni', 'İnceleme yöntemi:', H, U, D);
  check('yöntem lead KALIN (H)', /<b>İnceleme yöntemi:<\/b>/.test(htmlRaw(combined)), '');
  check('yöntem lead KALIN (D)', /<w:b\/>[\s\S]{0,200}İnceleme yöntemi:/.test(await docxRaw(combined)), '');
  // UDF metni etiketleri sıyırdığı için kalınlık burada ölçülmez; UDF'te
  // lead ayrı run olarak yazılır (bold) ve metin üç çıktıda aynıdır.
  check('yöntem lead UDF metninde var', /İnceleme yöntemi:/.test(U), '');

  const headed = baseCase({ report: { parts: {}, partMode: { method: 'headed' } } });
  const rawH = htmlRaw(headed);
  const HH = htmlText(headed);
  check('alt başlıklı yöntem h4 taşır', /<h4>[\s\S]{0,40}İnceleme yöntemi<\/h4>/.test(rawH), '');
  check('alt başlıkta sözcük iki kez yazılmaz', !/İnceleme yöntemi:\s*İnceleme yöntemi/.test(HH), '');
  checkShared('alt başlıklı yöntem üç çıktıda', 'Bilimsel dayanak', HH, await udfText(headed), await docxText(headed));

  const off = baseCase({ report: { parts: { method: { scientific: false } } } });
  const HO = htmlText(off);
  check('bilimsel dayanak kapatılınca çizilmez', !HO.includes('Bilimsel dayanak'), '');
  check('teknik dayanak açık kalır', HO.includes('Teknik dayanak'), '');
}

// Senaryo 132 (v2.960): kayıt konuşmacı tablosunda ROL · DAYANAK · NOT.
{
  console.log('\n[Senaryo 132] kayıt konuşmacı tablosu rol/dayanak/not (v2.960)');
  const c = baseCase({
    materials: [
      {
        id: 'm1', name: 'a.wav', type: 'audio/wav', size: 1000, duration: 10,
        speakers: [{ id: 'sp1', code: 'S1', label: 'Ali', role: 'witness', basis: 'expert', notes: 'Telefonla bağlanıyor.' }],
        segments: [{ id: 's1', start: '00:00:00', end: '00:00:05', text: 'Merhaba', speakerId: 'sp1', speaker: 'Ali', review: 'approved' }],
        log: []
      }
    ]
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  checkShared('kayıt konuşmacı rol sütunu', 'ROL', H, U, D);
  checkShared('kayıt konuşmacı dayanak sütunu', 'DAYANAK', H, U, D);
  checkShared('kayıt konuşmacı not sütunu', 'NOT', H, U, D);
  checkShared('rol değeri', 'Tanık', H, U, D);
  checkShared('dayanak değeri', 'Uzman değerlendirmesi', H, U, D);
  checkShared('not değeri', 'Telefonla bağlanıyor.', H, U, D);
}

// Senaryo 133 (v2.961): sınırlılıklar gösterim şeklini izler.
{
  console.log('\n[Senaryo 133] sınırlılıklar: birleşik/alt başlıklı (v2.961)');
  const c = baseCase({
    limitationsText: 'Kayıt 2 cep telefonuyla alınmıştır; arka plan gürültüsü vardır.',
    report: { parts: {}, partMode: { limits: 'combined' } }
  });
  const H = htmlText(c), U = await udfText(c), D = await docxText(c);
  check('sınırlılık açıklaması etiketi kalın (H)', /<b>Sınırlılık açıklaması:<\/b>/.test(htmlRaw(c)), '');
  checkShared('sınırlılık açıklaması üç çıktıda', 'Sınırlılık açıklaması:', H, U, D);
  checkShared('ek rapor ve itiraz etiketi', 'Ek rapor ve itiraz:', H, U, D);
  check('ek rapor ve itiraz kalın (H)', /<b>Ek rapor ve itiraz:<\/b>/.test(htmlRaw(c)), '');

  const headed = baseCase({
    limitationsText: 'Kayıt 2 cep telefonuyla alınmıştır.',
    report: { parts: {}, partMode: { limits: 'headed' } }
  });
  const rawH = htmlRaw(headed);
  check('alt başlıklı sınırlılık h4 taşır', /<h4>[\s\S]{0,40}Sınırlılık açıklaması<\/h4>/.test(rawH), '');
  check('alt başlıkta etiket iki kez yazılmaz', !/Sınırlılık açıklaması:\s*Sınırlılık açıklaması/.test(htmlText(headed)), '');

  const off = baseCase({
    materials: [{ id: 'm1', name: 'a.wav', size: 0, duration: 0, segments: [], log: [] }],
    report: { parts: { limits: { measured: false } } }
  });
  check('ölçülen sınırlılık kapatılınca çizilmez', !htmlText(off).includes('Ölçülen sınırlılıklar'), '');
  const off2 = baseCase({ report: { parts: { limits: { procedureNote: false } } } });
  check('kullanım notu kapatılınca çizilmez', !htmlText(off2).includes('Ek rapor ve itiraz'), '');
}

console.log(`\n== Sonuç: ${failures === 0 ? 'TÜM KONTROLLER GEÇTİ' : failures + ' KONTROL KALDI'} ==`);
process.exit(failures === 0 ? 0 : 1);