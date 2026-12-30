/**
 * DENETİM ÖRNEĞİ ÜRETECİ — 2026/214 E. kira ve depozito uyuşmazlığı.
 *
 * Amaç: uygulamanın uçtan uca (delil paketi → edinim → inceleme → rapor)
 * ürettiği çıktıları bağımsız denetçilerin inceleyebileceği TEK bir kurgusal
 * dosya hâline getirmek. Ses dosyaları gerçek WAV'dır; USB/CD fizikî ortamı
 * simüle edilir (paket + fizikî dosya kaydı). Kişi, mahkeme ve olay kurgusaldır.
 *
 * Çalıştırma:
 *   node tools/denetim-ornek-uret.mjs
 *
 * Üretir:
 *   sample_data/denetim/2026-214/
 *     dava.akis
 *     case.json
 *     ses/*.wav
 *     belgeler/dizi_pusulasi.pdf
 *     delil_usb.zip · delil_cd.zip
 *     delil_paketi_acik/...
 *     hash_manifest.json
 */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as schema from '../assets/schema.js';
import * as temelRapor from '../assets/temel-rapor.js';
import * as reportModel from '../assets/report-model.js';
import * as helpContent from '../assets/help-content.js';
import * as icons from '../assets/icons.js';
import * as privacy from '../assets/privacy.js';
import * as views from '../assets/views.js';
import * as commands from '../assets/commands.js';
import * as storageMod from '../assets/storage/index.js';
import * as platformMod from '../assets/platform/index.js';
import * as udfEditor from '../assets/udf-editor.js';
import * as localAssistant from '../assets/local-assistant.js';
import * as assistantTasks from '../assets/assistant-tasks.js';
import * as contextMenu from '../assets/context-menu.js';
import * as tabGuard from '../assets/tab-guard.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'sample_data/denetim/2026-214');
const SES = path.join(OUT, 'ses');
const BELGELER = path.join(OUT, 'belgeler');
const DEMO = path.join(ROOT, 'sample_data/demo/AKIS_Demo_Kurgusal.akis');
const JSZip = (await import(path.join(ROOT, 'assets/vendor/jszip.min.js'))).default;

const AT = {
  acquireUsb: '2026-11-10T09:30:00+03:00',
  acquireCd: '2026-11-10T10:10:00+03:00',
  read: '2026-11-10T09:35:00+03:00',
  transcribe: '2026-11-12T11:00:00+03:00',
  review: '2026-11-15T09:00:00+03:00',
  pitch: '2026-11-15T10:05:00+03:00',
  levels: '2026-11-15T10:10:00+03:00',
  voice: '2026-11-15T10:15:00+03:00',
  verify: '2026-11-15T11:00:00+03:00'
};

// --- app.js'i sahte DOM ile yükle (ölçümler uygulamanın KENDİ fonksiyonlarıyla) ---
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
    getContext: () => ({ clearRect: noop, fillRect: noop, fillStyle: '', strokeStyle: '', lineWidth: 0, beginPath: noop, moveTo: noop, lineTo: noop, stroke: noop, font: '' })
  };
}
const documentStub = {
  querySelector: (s) => { if (!els.has(s)) els.set(s, makeEl(s)); return els.get(s); },
  querySelectorAll: () => [], createElement: () => makeEl('new'), addEventListener: noop,
  body: { classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, appendChild: noop }
};
const localStorageStub = { _d: {}, getItem(k) { return this._d[k] ?? null; }, setItem(k, v) { this._d[k] = v; }, removeItem(k) { delete this._d[k]; } };

const __importTargets = { 'schema.js': '__schema', 'report-model.js': '__reportModel', 'help-content.js': '__helpContent', 'views.js': '__views', 'commands.js': '__commands', 'storage/index.js': '__storage', 'platform/index.js': '__platform', 'icons.js': '__icons', 'udf-editor.js': '__udfEditor', 'local-assistant.js': '__localAssistant', 'assistant-tasks.js': '__assistantTasks', 'context-menu.js': '__contextMenu', 'privacy.js': '__privacy', 'tab-guard.js': '__tabGuard', 'temel-rapor.js': '__temelRapor' };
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
if (/^\s*import\s/m.test(code)) throw new Error('app.js içinde sıyırılamayan import var.');
code += `\n;globalThis.__api={
  setCase(c){appState.cases=[c];appState.activeCaseId=c.id;},
  renderReport, makeDocx, makeUdf, letterPaperHtml, letterModel, physicalTutanakCase,
  buildDocumentsZip, buildProjectPack,
  computeLevelsFromChannels, analyzeSilenceChannelAware, computePitchForSpeaker, detectPitchHz, secondsFromTimecode,
  LEVELS_SCHEMA, SILENCE_SCHEMA, REPORT_TEXT, APP_VERSION
};\n`;

const sandbox = {
  __schema: schema, __reportModel: reportModel, __helpContent: helpContent, __views: views, __commands: commands, __storage: storageMod, __platform: platformMod, __icons: icons, __udfEditor: udfEditor, __localAssistant: localAssistant, __assistantTasks: assistantTasks, __contextMenu: contextMenu, __privacy: privacy, __tabGuard: tabGuard, __temelRapor: temelRapor,
  console, document: documentStub, localStorage: localStorageStub,
  window: {}, navigator: {},
  getComputedStyle: () => ({ display: 'block', height: '0px', marginLeft: '0px', overflowX: 'visible' }),
  crypto: { subtle: { digest: async (alg, data) => crypto.webcrypto.subtle.digest(alg, data) } },
  URL: { createObjectURL: () => 'blob:x', revokeObjectURL: noop },
  Blob, TextEncoder, TextDecoder, setTimeout, clearTimeout,
  indexedDB: { open: () => ({}) }, JSZip,
  DOMParser: class { parseFromString() { return { querySelector: () => null }; } },
  fetch: async (url) => {
    if (String(url).includes('BOS.udf')) {
      return { ok: true, blob: async () => fs.readFileSync(path.join(ROOT, 'templates/BOS.udf')) };
    }
    return { ok: false };
  }
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: 'app.js' });
const api = sandbox.__api;
const downloads = [];
sandbox.downloadBlob = (blob, name) => downloads.push({ blob, name });
sandbox.showToast = noop;

// --- yardımcılar ----------------------------------------------------------
function sha256File(p) { return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'); }
function sha256Text(t) { return crypto.createHash('sha256').update(t, 'utf8').digest('hex'); }
function readWav(p) {
  const b = fs.readFileSync(p);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WAVE') throw new Error('WAV değil: ' + p);
  let o = 12, fmt = null, data = null;
  while (o + 8 <= b.length) {
    const id = b.toString('ascii', o, o + 4);
    const size = b.readUInt32LE(o + 4);
    const body = o + 8;
    if (id === 'fmt ') fmt = { format: b.readUInt16LE(body), channels: b.readUInt16LE(body + 2), rate: b.readUInt32LE(body + 4), bits: b.readUInt16LE(body + 14) };
    if (id === 'data') data = b.subarray(body, Math.min(b.length, body + size));
    o = body + size + (size % 2);
  }
  if (!fmt || !data) throw new Error('WAV fmt/data yok: ' + p);
  if (fmt.format !== 1 || fmt.bits !== 16) throw new Error('Yalnız PCM16 desteklenir: ' + p);
  const n = Math.floor(data.length / 2);
  const samples = new Float32Array(n);
  for (let i = 0; i < n; i++) samples[i] = data.readInt16LE(i * 2) / 32768;
  return { samples, rate: fmt.rate, channels: fmt.channels, bits: fmt.bits };
}
function iso(s) { return new Date(s).toISOString(); }
function logChain(m, events) {
  m.log = [];
  for (const e of events) m.log.push(schema.logEntry(m.log, { at: e.at, actor: e.actor || 'Örnek Bilirkişi', event: e.event, detail: e.detail || '' }));
}
function measure(m, wav) {
  const res = api.computeLevelsFromChannels([wav.samples], wav.rate);
  m.levels = {
    ...res.lv, schema: api.LEVELS_SCHEMA, channels: 1, analysisRate: wav.rate,
    stereo: res.stereo, rolloff: res.rolloff, at: AT.levels
  };
  for (const s of m.segments) {
    const st = api.secondsFromTimecode(s.start);
    const en = api.secondsFromTimecode(s.end);
    const sil = api.analyzeSilenceChannelAware([wav.samples], wav.rate, st, en);
    if (sil && sil.ok) s.silence = { ...sil, schema: api.SILENCE_SCHEMA };
  }
  for (const sp of m.speakers) {
    const r = api.computePitchForSpeaker(m, sp, [wav.samples], wav.rate);
    sp.pitch = r.pitch;
    sp.pitchSamples = r.samples;
    sp.pitchAmbiguous = r.ambiguous;
    sp.pitchOctaveHz = r.octaveHz;
    sp.pitchAt = AT.pitch;
  }
  const points = [];
  m.segments.forEach((s, i) => {
    const sp = m.speakers.find((x) => x.name === s.speaker);
    if (!sp) return;
    const st = api.secondsFromTimecode(s.start);
    const en = api.secondsFromTimecode(s.end);
    const mid = en > st ? Math.floor(((st + en) / 2) * wav.rate) : Math.floor(st * wav.rate) + Math.floor(wav.rate * 0.2);
    const a = Math.max(0, mid - Math.floor(wav.rate * 0.2));
    const b = Math.min(wav.samples.length, mid + Math.floor(wav.rate * 0.2));
    const f = api.detectPitchHz(wav.samples.subarray(a, b), wav.rate);
    if (f) points.push({ index: i, speakerId: sp.id, hz: f, ambiguous: false });
  });
  const profiles = schema.speakerVoiceProfiles(points);
  m.voiceCheck = {
    ok: true, schema: schema.VOICE_SCHEMA, at: AT.voice, points, profiles,
    outliers: schema.voiceOutliers(points, profiles),
    changes: schema.voiceChangeSuspects(points)
  };
}
function makePdf(lines) {
  const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  const content = 'BT /F1 11 Tf 50 790 Td 14 TL ' + lines.map((l) => `(${esc(l)}) Tj T*`).join(' ') + ' ET';
  const objs = {
    1: '<< /Type /Catalog /Pages 2 0 R >>',
    2: '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    3: '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    4: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    5: `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`
  };
  let pdf = '%PDF-1.4\n';
  const offsets = { 0: 0 };
  for (let i = 1; i <= 5; i++) { offsets[i] = Buffer.byteLength(pdf); pdf += `${i} 0 obj\n${objs[i]}\nendobj\n`; }
  const xref = Buffer.byteLength(pdf);
  pdf += 'xref\n0 6\n0000000000 65535 f \n';
  for (let i = 1; i <= 5; i++) pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf);
}

// --- ses dosyaları --------------------------------------------------------
const audioFiles = {
  m1: { file: 'ses_01_kira_gorusmesi.wav', name: 'ses_01_kira_gorusmesi.wav' },
  m2: { file: 'ses_02_teslim_kaydi.wav', name: 'ses_02_teslim_kaydi.wav' },
  m3: { file: 'ses_03_depozito_mesaji.wav', name: 'ses_03_depozito_mesaji.wav' }
};
const wavs = {};
const metas = {};
for (const [id, a] of Object.entries(audioFiles)) {
  const p = path.join(SES, a.file);
  wavs[id] = readWav(p);
  metas[id] = {
    size: fs.statSync(p).size,
    sizeBytes: fs.statSync(p).size,
    duration: Number((wavs[id].samples.length / wavs[id].rate).toFixed(3)),
    durationSec: Number((wavs[id].samples.length / wavs[id].rate).toFixed(3)),
    sha256: sha256File(p),
    tech: { codec: 'PCM (WAV)', channels: wavs[id].channels, sampleRate: wavs[id].rate, bitDepth: wavs[id].bits }
  };
}

// --- dava iskeleti (demo'dan) --------------------------------------------
const demoZip = await JSZip.loadAsync(fs.readFileSync(DEMO));
const c = JSON.parse(await demoZip.file('case.json').async('string')).case;

Object.assign(c, {
  id: 'case-denetim-2026-214',
  name: '2026/214 E. · Kira ve depozito uyuşmazlığı',
  reportType: 'hukuk',
  court: 'Antalya 4. Asliye Hukuk Mahkemesi',
  fileNo: '2026/214 E.',
  subject: 'Depozito iadesi talebi (kira ilişkisi)',
  examinationSubject: 'Üç ses kaydındaki konuşmaların metne aktarılması ve depozito iadesine ilişkin beyanların tespiti',
  assignmentScope: 'Mahkemenin 2026/214 E. sayılı dosyasında, kiracı ile ev sahibi arasındaki depozito iadesi uyuşmazlığında, teslim edilen ses kayıtlarının çözümlenmesi ve beyanların tespiti ile sınırlıdır.',
  caseDate: '2025-12-01',
  assignmentDate: '2026-10-20',
  inspectionDate: '2026-11-10',
  reportDate: '2026-11-26',
  dueDate: '2026-12-19',
  assignmentDurationDays: '60',
  status: 'completed',
  shared: false,
  createdAt: '2026-11-10T08:50:00.000Z',
  updatedAt: '2026-11-26T11:00:00.000Z',
  lastEditedBy: 'tm1',
  parties: { plaintiff: 'Deniz Aras', plaintiffCounsel: 'Av. Ece Yıldız', defendant: 'Mert Yalçın', defendantCounsel: '' },
  expert: { name: 'Örnek Bilirkişi', registryNo: 'B-1234', field: '56.12 Ses Kayıtlarının Metin Haline Dönüştürülmesi (Yargı Mercilerince Ses ve Görüntü Bilişim Sisteminin Kullanılması Hariç)' },
  expertName: 'Örnek Bilirkişi',
  expertTitle: 'Ses ve Görüntü Bilirkişisi',
  registryNo: 'B-1234',
  expertField: '56.12 Ses Kayıtlarının Metin Haline Dönüştürülmesi (Yargı Mercilerince Ses ve Görüntü Bilişim Sisteminin Kullanılması Hariç)',
  team: [{ id: 'tm1', name: 'Örnek Bilirkişi', role: 'expert', registryNo: 'B-1234', institution: '', email: '', phone: '', organization: 'Antalya Bilirkişilik Bölge Kurulu' }],
  speakers: [
    { id: 'p1', code: 'K1', label: 'Deniz Aras', name: 'Deniz Aras', role: 'complainant', gender: 'female', ageRange: '30-40', notes: 'Her iki kayıtta da konuşan kişi (tarafımca yapılan eşleştirme).', verifiedAt: '2026-11-15T09:30:00+03:00', verifiedBy: 'Örnek Bilirkişi' },
    { id: 'p2', code: 'K2', label: 'Mert Yalçın', name: 'Mert Yalçın', role: 'defendant', gender: 'male', ageRange: '40-50', notes: 'Kayıt 1, 2 ve 3’teki ev sahibi; eşleştirme konuşma bağlamı ve beyanlara dayanır, perde tek başına kullanılmadı.', verifiedAt: '', verifiedBy: '' }
  ],
  mergeLog: []
});

c.assignment = { ...(c.assignment || {}), date: c.assignmentDate, dueDate: c.dueDate, durationDays: c.assignmentDurationDays, scope: c.assignmentScope };

// --- materyaller ----------------------------------------------------------
function baseMaterial(id, origin, segments, speakers) {
  return {
    id,
    name: audioFiles[id].name,
    fileName: audioFiles[id].name,
    type: 'audio/wav',
    mimeType: 'audio/wav',
    size: metas[id].size,
    sizeBytes: metas[id].sizeBytes,
    duration: metas[id].duration,
    durationSec: metas[id].durationSec,
    sha256: metas[id].sha256,
    tech: metas[id].tech,
    status: 'review',
    synthetic: false,
    addedAt: AT.acquireUsb,
    transcribedAt: AT.transcribe,
    transcribedWithModel: 'İnsan denetimli deşifre',
    asrAt: AT.transcribe,
    spectrogramReviewed: false,
    spectrogramReviewedAt: '',
    origin,
    segments,
    speakers,
    log: [],
    lastVerify: { state: 'verified', at: AT.verify, by: 'Örnek Bilirkişi', note: 'SHA-256 yeniden hesaplandı; özet tuttu.' },
    levels: null,
    voiceCheck: null
  };
}

const obs0 = { noise: false, overlap: false, inaudible: false, music: false, phone: false, phoneRing: false, noSpeech: false, echo: false, dropout: false, notAudible: false, distance: false, distortion: false, foreignLanguage: false };
const seg = (id, start, end, speaker, review, text, obs = {}) => ({
  id, start, end, speaker, review, text, obs: { ...obs0, ...obs },
  reviewedBy: review === 'approved' || review === 'ambiguous' ? 'Örnek Bilirkişi' : '',
  reviewedAt: review === 'approved' || review === 'ambiguous' ? AT.review : ''
});

const m1seg = [
  seg('m1-s1', '00:00:00.000', '00:00:06.000', 'Kiracı', 'approved', 'Merhaba, depozitoyu geri almak için aradım. Daireyi teslim edeli iki ay oldu.'),
  seg('m1-s2', '00:00:06.000', '00:00:13.000', 'Ev sahibi', 'approved', 'Ben de onu söyleyecektim; duvarlarda boya vardı, onun masrafı var.'),
  seg('m1-s3', '00:00:13.000', '00:00:20.000', 'Kiracı', 'approved', 'Boya sözleşmede normal kullanım aşınması olarak geçiyor. Sizden yazılı bir hesap istedim.'),
  Object.assign(seg('m1-s4', '00:00:20.000', '00:00:27.000', 'Ev sahibi', 'ambiguous', 'Hesabı çıkardım ama elimde değil, yarın göndereceğim.'), {
    reading1: 'Hesabı çıkardım ama elimde değil, yarın göndereceğim.',
    reading2: 'Hesabı çıkardım ama elimde değil, yarın göndermeyeceğim.',
    chosen: 'Hesabı çıkardım ama elimde değil, yarın göndereceğim.'
  }),
  seg('m1-s5', '00:00:29.000', '00:00:34.000', 'Kiracı', 'approved', 'Yarın göndermezseniz noter kanalıyla ihtar çekeceğim.'),
  seg('m1-s6', '00:00:34.000', '00:00:40.000', 'Ev sahibi', 'inaudible', '[gürültü] İhtar çekmeyin, cuma gününe kadar göndereceğim.', { noise: true }),
  seg('m1-s7', '00:00:40.000', '00:00:47.705', 'Kiracı', 'approved', 'Tamam, cuma gününü bekliyorum. Teşekkür ederim.')
];
const m2seg = [
  seg('m2-s1', '00:00:00.000', '00:00:07.000', 'Kiracı', 'approved', 'Daireyi teslim ederken sayaçları ve anahtarları teslim ettim.'),
  seg('m2-s2', '00:00:07.000', '00:00:14.000', 'Ev sahibi', 'approved', 'Anahtarları aldım, iki tane. Sayaç fotoğraflarını da istiyorum.', { phone: true }),
  seg('m2-s3', '00:00:14.000', '00:00:21.000', 'Kiracı', 'approved', 'Fotoğraflar elimde, mesajla gönderebilirim.', { overlap: true }),
  seg('m2-s4', '00:00:21.000', '00:00:28.000', 'Ev sahibi', 'approved', 'Gönderin, kontrol edip depozito hesabını kapatayım.'),
  seg('m2-s5', '00:00:28.000', '00:00:38.887', 'Kiracı', 'approved', 'Bugün gönderiyorum. Hesabı kapatınca yazılı bilgi verirseniz sevinirim.')
];
const m3seg = [
  seg('m3-s1', '00:00:00.100', '00:00:03.137', 'Ev sahibi', 'approved', 'Merhaba, ben Mert Yalçın.', { phone: true }),
  seg('m3-s2', '00:00:03.137', '00:00:06.262', 'Ev sahibi', 'approved', 'Depozito hesabı için aradım.'),
  seg('m3-s3', '00:00:06.262', '00:00:11.787', 'Ev sahibi', 'approved', 'Daireyi teslim aldıktan sonra boya ve temizlik masrafını hesapladım.'),
  seg('m3-s4', '00:00:11.787', '00:00:14.725', 'Ev sahibi', 'approved', 'Üç bin lira kesinti yaptım.'),
  seg('m3-s5', '00:00:14.725', '00:00:19.175', 'Ev sahibi', 'approved', 'Kalan tutarı cuma gününe kadar hesabınıza göndereceğim.'),
  seg('m3-s6', '00:00:19.175', '00:00:22.487', 'Ev sahibi', 'approved', 'Hesap dökümünü de elden vereceğim.'),
  seg('m3-s7', '00:00:22.487', '00:00:24.700', 'Ev sahibi', 'approved', 'Görüşmek üzere.')
];

const sp = (id, code, name, role, gender, ageRange, personId, notes = '') => ({
  id, code, name, label: name, role, gender, ageRange, personId, notes,
  pitch: null, pitchSamples: 0, pitchAmbiguous: false, pitchOctaveHz: null, pitchAt: null,
  verifiedAt: personId === 'p1' ? '2026-11-15T09:30:00+03:00' : '',
  verifiedBy: personId === 'p1' ? 'Örnek Bilirkişi' : ''
});
const m1sp = [
  sp('m1-sp1', 'S1', 'Kiracı', 'complainant', 'female', '30-40', 'p1'),
  sp('m1-sp2', 'S2', 'Ev sahibi', 'defendant', 'male', '40-50', 'p2')
];
const m2sp = [
  sp('m2-sp1', 'S1', 'Kiracı', 'complainant', 'female', '30-40', 'p1'),
  sp('m2-sp2', 'S2', 'Ev sahibi', 'defendant', 'male', '40-50', 'p2')
];
const m3sp = [sp('m3-sp1', 'S1', 'Ev sahibi', 'defendant', 'male', '40-50', 'p2')];

const usbDevice = { busType: 'USB', model: 'Kingston DataTraveler 3.0', serial: 'SN-001', label: 'KINGSTON-DT1', sizeBytes: 32000000000, volumes: ['E:'] };
const cdDevice = { busType: 'CD', model: 'HL-DT-ST DVDRAM GH24NSD1', serial: 'CD-1', label: 'CD-1', sizeBytes: 734003200, volumes: ['F:'] };
const usbMethod = { readOnly: 'diskpart attributes disk set readonly', hardwareWriteBlocker: true, copyType: 'logical-file-copy', image: null, tool: { name: 'Edinim', version: '1.3', engine: 'PowerShell' } };
const cdMethod = { readOnly: 'CD-ROM salt-okunur', hardwareWriteBlocker: false, copyType: 'logical-file-copy', image: null, tool: { name: 'Edinim', version: '1.3', engine: 'PowerShell' } };
const delivery = { deliveredBy: 'Zabıt Kâtibi Ayşe Yılmaz', registry: '', deliveredAt: '2026-11-10', place: 'Antalya 4. Asliye Hukuk Mahkemesi' };
const operator = { name: 'Örnek Bilirkişi', registry: 'B-1234', organization: 'Antalya Bilirkişilik Bölge Kurulu' };

function acq(m, device, method, diskId, relPath, packagePath, acquiredAt, contentRoot, fileCount, notes) {
  return {
    schema: 'akis.delil.v1', acquiredAt, operator, delivery, device, method,
    content: { root: contentRoot, fileCount },
    notes, hashState: 'verified', manifestSha256: m.sha256,
    fileRelPath: relPath, packagePath, diskId
  };
}

const m1 = baseMaterial('m1', {
  mediumType: 'usb', mediumLabel: 'KINGSTON-DT1', deliveredBy: 'Zabıt Kâtibi Ayşe Yılmaz', deliveredByRegistry: '',
  deliveredAt: '2026-11-10', deliveryPlace: 'Antalya 4. Asliye Hukuk Mahkemesi',
  recordingDevice: 'Cep telefonu (bilirkişi beyanı)', recordingAt: '2025-12-01',
  fileTimes: { createdAt: '2025-12-01T14:20:00+03:00', modifiedAt: '2025-12-01T14:20:00+03:00', accessedAt: '2026-11-10T09:30:00+03:00' },
  embedded: { source: 'WAV INFO', recordingAt: '2025-12-01 14:20:00', encodingAt: '', releaseAt: '', software: 'VoiceRecorder 3.2', readAt: AT.read, reader: 2 },
  deviceInfo: ''
}, m1seg, m1sp);
m1.origin.acquisition = acq(m1, usbDevice, usbMethod, 'dk-usb', `DCIM/Voice/${m1.name}`, `icerik/SN-001/DCIM/Voice/${m1.name}`, AT.acquireUsb, 'icerik/SN-001', 3, 'Donanım write-blocker kullanıldı; disk salt-okunur bağlandı.');

const m2 = baseMaterial('m2', {
  mediumType: 'usb', mediumLabel: 'KINGSTON-DT1', deliveredBy: 'Zabıt Kâtibi Ayşe Yılmaz', deliveredByRegistry: '',
  deliveredAt: '2026-11-10', deliveryPlace: 'Antalya 4. Asliye Hukuk Mahkemesi',
  recordingDevice: 'Cep telefonu (bilirkişi beyanı)', recordingAt: '2025-12-05',
  fileTimes: { createdAt: '2025-12-05T16:10:00+03:00', modifiedAt: '2025-12-05T16:10:00+03:00', accessedAt: '2026-11-10T09:30:00+03:00' },
  embedded: { source: 'WAV INFO', recordingAt: '2025-12-05 16:10:00', encodingAt: '', releaseAt: '', software: 'VoiceRecorder 3.2', readAt: AT.read, reader: 2 },
  deviceInfo: ''
}, m2seg, m2sp);
m2.origin.acquisition = acq(m2, usbDevice, usbMethod, 'dk-usb', `DCIM/Voice/${m2.name}`, `icerik/SN-001/DCIM/Voice/${m2.name}`, AT.acquireUsb, 'icerik/SN-001', 3, 'Donanım write-blocker kullanıldı; disk salt-okunur bağlandı.');

const m3 = baseMaterial('m3', {
  mediumType: 'cd', mediumLabel: 'CD-1', deliveredBy: 'Zabıt Kâtibi Ayşe Yılmaz', deliveredByRegistry: '',
  deliveredAt: '2026-11-10', deliveryPlace: 'Antalya 4. Asliye Hukuk Mahkemesi',
  recordingDevice: 'Cep telefonu (bilirkişi beyanı)', recordingAt: '2025-12-08',
  fileTimes: { createdAt: '2025-12-08T18:40:00+03:00', modifiedAt: '2025-12-08T18:40:00+03:00', accessedAt: '2026-11-10T10:00:00+03:00' },
  embedded: { source: '', recordingAt: '', encodingAt: '', releaseAt: '', software: '', readAt: AT.read, reader: 2 },
  deviceInfo: ''
}, m3seg, m3sp);
m3.origin.acquisition = acq(m3, cdDevice, cdMethod, 'dk-cd', `SES/${m3.name}`, `icerik/CD-1/SES/${m3.name}`, AT.acquireCd, 'icerik/CD-1', 1, 'CD-ROM salt-okunur sürücüde okundu; ayrı write-blocker kullanılmadı.');
// v2 — CD edinimi 10:10; dosya ekleme ve metadata okuma bu andan SONRA olmalı.
m3.addedAt = AT.acquireCd;
m3.origin.embedded.readAt = '2026-11-10T10:11:00+03:00';
m3.origin.fileTimes.accessedAt = AT.acquireCd;

measure(m1, wavs.m1);
measure(m2, wavs.m2);
measure(m3, wavs.m3);

logChain(m1, [
  { at: AT.acquireUsb, event: 'Delil paketinden alındı', detail: 'USB · KINGSTON-DT1 · SN-001 · mantıksal kopya' },
  { at: AT.acquireUsb, event: 'SHA-256 doğrulandı', detail: `Özet: ${m1.sha256}` },
  { at: AT.read, event: 'Gömülü etiket okundu', detail: 'WAV INFO · kayıt 2025-12-01 14:20:00 · VoiceRecorder 3.2' },
  { at: AT.transcribe, event: 'Çözümleme tamamlandı', detail: `${m1.segments.length} bölüm` },
  { at: AT.review, event: 'Bölümler kontrol edildi', detail: '1 belirsiz okuma, 1 anlaşılmadı' },
  { at: AT.pitch, event: 'Konuşmacı perde ölçümü', detail: '2 konuşmacı' },
  { at: AT.levels, event: 'Seviye ve sessizlik ölçüldü', detail: 'Tepe/RMS/kırpılma ve bölüm sessizliği' }
]);
logChain(m2, [
  { at: AT.acquireUsb, event: 'Delil paketinden alındı', detail: 'USB · KINGSTON-DT1 · SN-001 · mantıksal kopya' },
  { at: AT.acquireUsb, event: 'SHA-256 doğrulandı', detail: `Özet: ${m2.sha256}` },
  { at: AT.read, event: 'Gömülü etiket okundu', detail: 'WAV INFO · kayıt 2025-12-05 16:10:00 · VoiceRecorder 3.2' },
  { at: AT.transcribe, event: 'Çözümleme tamamlandı', detail: `${m2.segments.length} bölüm` },
  { at: AT.review, event: 'Bölümler kontrol edildi', detail: 'Konuşma çakışması işaretlendi' },
  { at: AT.pitch, event: 'Konuşmacı perde ölçümü', detail: '2 konuşmacı' },
  { at: AT.levels, event: 'Seviye ve sessizlik ölçüldü', detail: 'Tepe/RMS/kırpılma ve bölüm sessizliği' }
]);
logChain(m3, [
  { at: AT.acquireCd, event: 'Delil paketinden alındı', detail: 'CD · CD-1 · mantıksal kopya' },
  { at: AT.acquireCd, event: 'SHA-256 doğrulandı', detail: `Özet: ${m3.sha256}` },
  { at: '2026-11-10T10:11:00+03:00', event: 'Gömülü etiket okundu', detail: 'Dosyada gömülü metadata bulunamadı' },
  { at: AT.transcribe, event: 'Çözümleme tamamlandı', detail: `${m3.segments.length} bölüm` },
  { at: AT.review, event: 'Bölümler kontrol edildi', detail: 'Tüm bölümler onaylandı' },
  { at: AT.pitch, event: 'Konuşmacı perde ölçümü', detail: '1 konuşmacı' },
  { at: AT.levels, event: 'Seviye ve sessizlik ölçüldü', detail: 'Tepe/RMS/kırpılma ve bölüm sessizliği' }
]);

c.materials = [m1, m2, m3];

// --- diskler --------------------------------------------------------------
const bilgiTxt = 'Bu ortam, Antalya 4. Asliye Hukuk Mahkemesi 2026/214 E. sayılı dosyasında teslim edilen USB belleğin içerik dizinidir.\n';
const bilgiTxtBuf = Buffer.from(bilgiTxt, 'utf8');
const usbFiles = [
  { name: m1.name, relPath: `DCIM/Voice/${m1.name}`, packagePath: `icerik/SN-001/DCIM/Voice/${m1.name}`, sizeBytes: m1.size, sha256: m1.sha256, role: 'audio', materialId: 'm1' },
  { name: m2.name, relPath: `DCIM/Voice/${m2.name}`, packagePath: `icerik/SN-001/DCIM/Voice/${m2.name}`, sizeBytes: m2.size, sha256: m2.sha256, role: 'audio', materialId: 'm2' },
  { name: 'bilgi.txt', relPath: 'Notes/bilgi.txt', packagePath: 'icerik/SN-001/Notes/bilgi.txt', sizeBytes: bilgiTxtBuf.length, sha256: sha256Text(bilgiTxt), role: 'other' }
];
const cdFiles = [
  { name: m3.name, relPath: `SES/${m3.name}`, packagePath: `icerik/CD-1/SES/${m3.name}`, sizeBytes: m3.size, sha256: m3.sha256, role: 'audio', materialId: 'm3' }
];
const usbDisk = {
  id: 'dk-usb', packName: 'delil_usb.zip', capturedAt: AT.acquireUsb,
  source: { type: 'physical', note: 'USB bellek · KINGSTON-DT1' },
  device: usbDevice,
  partitions: [{ number: 1, offsetBytes: 1048576, sizeBytes: 31998918656, type: 'FAT32' }],
  volumes: [{ label: 'KINGSTON-DT1', fs: 'FAT32', serial: '1A2B-3C4D', sizeBytes: 31998918656 }],
  content: { root: 'icerik/SN-001', directories: ['DCIM', 'DCIM/Voice', 'Notes'], fileCount: 3 },
  files: usbFiles
};
const cdDisk = {
  id: 'dk-cd', packName: 'delil_cd.zip', capturedAt: AT.acquireCd,
  source: { type: 'physical', note: 'Mühürlü zarf içinde CD · CD-1' },
  device: cdDevice,
  partitions: [{ number: 1, offsetBytes: 0, sizeBytes: 734003200, type: 'ISO9660' }],
  volumes: [{ label: 'CD-1', fs: 'ISO9660', serial: '2026-11-10-01', sizeBytes: 734003200 }],
  content: { root: 'icerik/CD-1', directories: ['SES'], fileCount: 1 },
  files: cdFiles
};
c.disks = [usbDisk, cdDisk];

// --- fizikî dosya ---------------------------------------------------------
const pdf = makePdf([
  'DIZI PUSULASI',
  'Antalya 4. Asliye Hukuk Mahkemesi',
  'Dosya No: 2026/214 E.',
  'Teslim edilen: 1 fizikî dosya (214 sayfa), 1 USB bellek, 1 mühürlü zarf içinde 1 CD',
  'Teslim eden: Zabıt Kâtibi Ayşe Yılmaz',
  'Teslim alan: Örnek Bilirkişi',
  'Tarih: 10.11.2026'
]);
fs.mkdirSync(BELGELER, { recursive: true });
fs.writeFileSync(path.join(BELGELER, 'dizi_pusulasi.pdf'), pdf);
const pdfSha = crypto.createHash('sha256').update(pdf).digest('hex');
const physicalFile = {
  openedAt: '2026-11-10T09:00:00+03:00', openedBy: 'Örnek Bilirkişi', witness: 'Zabıt Kâtibi Ayşe Yılmaz',
  openingNote: 'Zarf ve mühürler sağlamdı; sayım tutanağa işlendi.',
  closedAt: '2026-11-24T16:00:00+03:00', closedBy: 'Örnek Bilirkişi', closedWitness: 'Zabıt Kâtibi Ayşe Yılmaz',
  newSeal: 'M-4', closingNote: 'Materyaller iade edildi; zarf yeniden mühürlendi.',
  handover: { delivered: true, at: '2026-11-10T09:00:00+03:00', deliveredBy: 'Zabıt Kâtibi Ayşe Yılmaz', receivedBy: 'Örnek Bilirkişi', folders: '1', pages: '214', condition: 'sağlam', indexDelivered: 'yes', indexNote: '', note: '' },
  items: [
    { id: 'pf1', type: 'usb', label: 'KINGSTON-DT1', serial: 'SN-001', capacity: '32 GB', seal: 'M-1', condition: 'sağlam', related: true, materialId: 'm1', diskId: 'dk-usb', opened: true, closedAt: '2026-11-24T16:00:00+03:00', closedBy: 'Örnek Bilirkişi', newSeal: '', closingNote: 'Kayıt 1 ve 2 bu ortamdan alınmıştır.', returned: true, returnSeal: 'M-1', returnCondition: 'sağlam', note: 'Kayıt 1 ve 2 bu ortamdan alınmıştır.' },
    { id: 'pf2', type: 'sealed_envelope', label: 'ZARF-1', serial: 'Z-1', capacity: '', seal: 'M-2', condition: 'sağlam', related: true, materialId: 'm3', diskId: 'dk-cd', opened: true, closedAt: '2026-11-24T16:00:00+03:00', closedBy: 'Örnek Bilirkişi', newSeal: '', closingNote: 'CD iade edildi.', returned: true, returnSeal: 'M-2', returnCondition: 'sağlam', note: 'İçinde CD-1 bulunmaktadır.' },
    { id: 'pf3', type: 'cd', label: 'CD-1', serial: 'CD-1', capacity: '700 MB', seal: 'M-2', condition: 'sağlam', related: true, materialId: 'm3', diskId: 'dk-cd', opened: true, closedAt: '2026-11-24T16:00:00+03:00', closedBy: 'Örnek Bilirkişi', newSeal: '', closingNote: 'Kayıt 3 bu ortamdan alınmıştır.', returned: true, returnSeal: 'M-2', returnCondition: 'sağlam', note: 'Kayıt 3 bu ortamdan alınmıştır.' },
    { id: 'pf4', type: 'document', label: 'Dizi pusulası', serial: '', capacity: '', seal: '', condition: 'sağlam', related: false, materialId: '', opened: false, returned: true, returnSeal: '', returnCondition: 'sağlam', note: '' }
  ],
  returned: true,
  return: { at: '2026-11-24T16:00:00+03:00', returnedBy: 'Örnek Bilirkişi', receivedBy: 'Zabıt Kâtibi Ayşe Yılmaz', folders: '1', condition: 'sağlam', indexCompared: 'yes', differences: '', note: '' },
  documents: [{ id: 'd1', name: 'dizi_pusulasi.pdf', kind: 'index', at: '2026-11-10T09:05:00+03:00', size: pdf.length, sha256: pdfSha, note: 'Mahkemece düzenlenen dizi pusulası.' }]
};
c.physicalFile = physicalFile;

// --- sorular --------------------------------------------------------------
c.questions = [
  { id: 'q1', question: 'Dairenin teslim tarihi ve depozito tutarı nedir?', answer: 'Kiracı, daireyi iki ay önce teslim ettiğini belirtmiştir. Depozito tutarı kayıtlarda açıkça zikredilmemiştir; dosya kapsamında ayrıca teyit edilmelidir.', basisNote: 'Kayıt 1, ilk bölüm.', evidence: [{ materialId: 'm1', segmentId: 'm1-s1', note: 'Teslim tarihi beyanı' }] },
  { id: 'q2', question: 'Boya ve temizlik masrafına ilişkin tarafların beyanları nelerdir?', answer: 'Kiracı, boyanın sözleşmede normal kullanım aşınması olarak geçtiğini ve yazılı hesap istediğini söylemiştir. Ev sahibi, boya ve temizlik için üç bin lira kesinti yaptığını belirtmiştir.', basisNote: 'Kayıt 1 ve kayıt 3.', evidence: [{ materialId: 'm1', segmentId: 'm1-s3', note: 'Kiracı beyanı' }, { materialId: 'm1', segmentId: 'm1-s4', note: 'Belirsiz okuma; seçim raporlanmıştır' }, { materialId: 'm3', segmentId: 'm3-s4', note: 'Kesinti beyanı' }] },
  { id: 'q3', question: 'Depozito hesabının kapatılması için hangi tarih belirtilmiştir?', answer: 'Kayıt 3’te “cuma gününe kadar” ifadesi açıkça yer almaktadır. Kayıt 1’deki aynı ifade anlaşılmadı olarak işaretlenmiştir. Takvimde hangi tarihe karşılık geldiği kayıtlarda belirtilmemiştir; kesin tarih yazılmamıştır.', basisNote: 'Kayıt 1 ve kayıt 3.', evidence: [{ materialId: 'm1', segmentId: 'm1-s6', note: 'Anlaşılmadı' }, { materialId: 'm3', segmentId: 'm3-s5', note: 'Cuma günü beyanı' }] },
  { id: 'q4', question: 'Anahtar ve sayaçların teslimine ilişkin beyanlar nelerdir?', answer: 'Kiracı, daireyi teslim ederken sayaçları ve anahtarları teslim ettiğini söylemiştir. Ev sahibi iki anahtar aldığını ve sayaç fotoğraflarını istediğini belirtmiştir.', basisNote: 'Kayıt 2.', evidence: [{ materialId: 'm2', segmentId: 'm2-s1' }, { materialId: 'm2', segmentId: 'm2-s2' }] },
  { id: 'q5', question: 'Boya ve temizlik masrafına ilişkin fatura veya hesap dökümü dosyada var mı?', answer: 'İncelemeye sunulan fizikî dosyanın 214 sayfası 11.11.2026 tarihinde gözden geçirilmiş; fatura veya hesap dökümüne rastlanmamıştır. Taraflar yalnız sözlü beyanda bulunmuştur.', noAnswerReason: '', basisNote: 'Fizikî dosya taraması ve kayıt 3.', evidence: [{ materialId: 'm3', segmentId: 'm3-s6', note: 'Hesap dökümünün elden verileceği beyanı' }] }
];

// --- rapor ayarları -------------------------------------------------------
const sections = Object.fromEntries(schema.REPORT_SECTION_DEFS.map((d) => [d.key, true]));
const order = [...schema.REPORT_BODY_ORDER];
const freeAt = order.indexOf('conclusion');
order.splice(freeAt >= 0 ? freeAt : order.length, 0, 'free:b1', 'free:b2');
c.report = {
  ...(c.report || {}),
  date: '2026-11-26',
  no: 'R-2026-214',
  numbering: 'auto',
  sections,
  layout: { order, parent: {} },
  titles: { speakerDurations: 'KONUŞMACI SÜRELERİ (KAYIT BAZINDA)' },
  blocks: [
    { id: 'b1', title: 'TEKNİK NOT', text: 'CD ortamındaki ses dosyası, mühürlü zarf açıldıktan sonra salt-okunur bağlantıyla kopyalanmıştır. Zarf mührü M-2 olarak kayıtlıdır; iade sırasında 24.11.2026 16:00’da dış zarf M-4 mührüyle yeniden kapatılmıştır. Bu not, rapor gövdesindeki ölçümleri değiştirmez.', on: true },
    { id: 'b2', title: 'ZAMAN VE KAPSAM NOTU', text: 'Kayıt 1: 00:00:27.000–00:00:29.000 arasında konuşma yoktur. Kayıt 2: 00:00:14.000–00:00:18.000 arasında konuşmalar üst üste biner; bu aralıkta yalnız baskın konuşmacının sözleri yazıya geçirilmiştir. Kayıt 3: bölüm sınırları 00:00:03.137’de bitişik olacak şekilde düzeltilmiş; çakışma yoktur. Kapsam boşlukları ve zaman sorunları bu notta ve sınırlılıklar bölümünde gösterilmiştir.', on: true }
  ],
  includeEmbedded: true,
  embeddedExplicit: true,
  speakerMethod: true,
  impartiality: 'Bu raporda yer alan görüşler, tarafıma teslim edilen kayıtlar ve teknik ölçümlerle sınırlıdır; taraflardan hiçbirinin menfaatine göre düzenlenmemiştir.',
  methodText: 'İnceleme kapsamında tarafıma teslim edilen fizikî dosya ve dijital ortamlar ayrı ayrı kayıt altına alındı. USB ve CD ortamlarındaki ses dosyaları, teslim tutanağındaki seri ve mühür bilgileriyle eşleştirildi. USB ortamı donanım write-blocker ile salt-okunur bağlandı; CD-ROM salt-okunur sürücüde okundu. Orijinal ortamlar korunarak çalışma kopyaları üzerinde inceleme yürütüldü.\n\nKayıtların dosya bütünlüğü SHA-256 özetiyle doğrulandı; özetler delil paketindeki manifestle karşılaştırıldı. Deşifre sırasında konuşmalar 10 ms çözünürlüklü zaman aralıklarına ayrıldı; konuşmacılar kayıt içi S1/S2 kodlarıyla gösterildi. Duyulmayan veya belirsiz bölümler tahminle tamamlanmadı; her biri kontrol durumuyla işaretlendi. Üst üste binen konuşmalarda yalnız baskın konuşmacının sözleri yazıya geçirildi; diğer konuşmacının sözleri çözümlenemedi.\n\nSes düzeyi, tepe kırpılma, gürültü tabanı ve sessizlik oranı kayıt örneklerinden ölçüldü; tepe/RMS dBFS, kırpılma örnek oranı ve sessizlik 20 ms RMS pencereleriyle hesaplandı. Perde ölçümü 200 ms pencerelerde otokorelasyonla yapıldı. Konuşmacı eşleştirmesi yalnız perde ölçümüne dayanmaz; kayıt bağlamı, konuşma sırası ve taraf beyanları birlikte değerlendirildi. Bu bir adli ses kimliklendirmesi (56.11) değildir; kimlik tespiti yapılmamıştır. Ölçümler kalibre edilmiş ses basınç düzeyi (dB SPL) değildir; dosya içi dBFS değerleridir. Teknik sınırlılıklar, ilgili kayıt ve zaman aralıklarıyla birlikte ayrı bölümde açıklandı.',
  limitationsText: 'İkinci kayıt cep telefonuyla alınmıştır; üçüncü kayıt sesli mesaj olarak dar bantta (P95 773 Hz) alınmıştır. İkinci kayıtta 14–18. saniyeler arasında konuşmalar üst üste biner; bu aralıkta yalnız baskın konuşmacının sözleri yazıya geçirilmiş, diğer konuşmacının sözleri çözümlenememiştir. Birinci kayıtta 27–29. saniyeler arasındaki iki saniyelik bölümde konuşma bulunmamaktadır.\n\nOrijinal kayıt cihazı incelemeye sunulmamıştır; bu nedenle kayıt zincirinin cihaz tarafındaki doğruluğu bu raporun kapsamı dışındadır. Dosyaya gömülü etiketler yalnız dosya etiketi olarak değerlendirilmiş, kayıt zamanı kanıtı sayılmamıştır. Konuşmacı eşleştirmesi kayıt içi etiketlerin tutarlılığıyla sınırlıdır; adli ses kimliklendirmesi (56.11) kapsamında kimlik tespiti yapılmamıştır. Kayıt 3’ün ilk bölümü (00:00:00.100–00:00:03.137) perde ölçümünde şüpheli olarak işaretlenmiştir; kısa bölüm ve sesli mesaj koşulları nedeniyle bu ölçüm kimlik değerlendirmesinde kullanılmamıştır.\n\nKayıtlarda 20 ms pencerelerin yaklaşık altıda biri tam dijital sıfırdır; bu nedenle gürültü tabanı 0 ve SNR “sonsuz” görünmektedir. Bu, akustik gürültünün yokluğu değil, dijital sessizliktir. Perde ölçümü kimlik/eşleştirme kanıtı değildir; kayıt 1’de iki konuşmacının perde farkı 1,7 Hz olup ayrıştırıcı değildir.',
  conclusionText: 'İncelenen üç kayıtta kiracı Deniz Aras ile ev sahibi Mert Yalçın arasındaki depozito hesabı, boya ve temizlik masrafı, anahtar teslimi ve ödeme takvimi konuşulmaktadır. Kiracı, daireyi iki ay önce teslim ettiğini ve yazılı hesap istediğini belirtmiştir. Ev sahibi, boya ve temizlik için üç bin lira kesinti yaptığını ve kalan tutarı cuma gününe kadar göndereceğini söylemiştir.\n\nBirinci kayıtta hesabın gönderilmesine ilişkin ifade belirsiz okuma olarak işaretlenmiştir; üçüncü kayıtta ise “cuma gününe kadar” ifadesi açıkça yer almaktadır. Ancak takvimde hangi tarihe karşılık geldiği kayıtlarda belirtilmemiştir. Bu nedenle kesin bir ödeme tarihi yazılmamıştır.\n\nBu raporda hukuki değerlendirme yapılmamış; yalnız kayıtlarda yer alan beyanlar ve teknik ölçümler aktarılmıştır.',
  tech: {
    workstation: 'Dell OptiPlex 7010 · Intel Core i7 · 32 GB RAM',
    os: 'Windows 11 Pro 24H2',
    software: 'Ses çözümleme ve deşifre yazılımı (sürüm 2.4)',
    metaTool: 'RIFF/ID3 metadata okuyucu (sürüm 1.2)',
    listening: 'Sennheiser HD 280 Pro kapalı kulaklık',
    environment: 'Sessiz inceleme odası · 22 °C',
    other: 'Harici USB 3.0 bağlantı · salt-okunur disk politikası'
  }
};

// Anlatı metinleri TEK KAYNAK: rapor gövdesi `c.methodText` vb. okur.
c.methodText = c.report.methodText;
c.limitationsText = c.report.limitationsText;
c.conclusionText = c.report.conclusionText;

// --- üst yazı -------------------------------------------------------------
c.letter = {
  enabled: true, place: 'Antalya', date: '2026-11-26',
  addressee: 'ANTALYA 4. ASLİYE HUKUK MAHKEMESİNE',
  subject: 'Bilirkişi raporu hk.',
  bodyText: 'Mahkemenizin yukarıda esas numarası yazılı dosyasında bilirkişi olarak görevlendirilmiş bulunmaktayım. İnceleme sonucunu gösteren rapor ekte sunulmuştur. Gereğini saygılarımla arz ederim.',
  referenceText: '', showReference: true, signatureMode: 'electronic', showRegistry: true,
  showPageCounts: false, signerTitle: 'Ses ve Görüntü Bilirkişisi'
};
c.letterAnnexes = [
  { id: 'la1', kind: 'report' },
  { id: 'la2', kind: 'custom', title: 'DİZİ PUSULASI ÖZETİ', content: 'Dizi pusulası 10.11.2026 tarihinde teslim alınmıştır. Fizikî dosya 214 sayfa, USB bellek KINGSTON-DT1 (SN-001) ve mühürlü zarf içinde CD-1 olarak kayıtlıdır. Ayrıntı, teslim ve iade tutanağında yer alır.' }
];

// --- normalize + yaz ------------------------------------------------------
const norm = schema.normalizeCase(c);
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'case.json'), JSON.stringify(norm, null, 2));

// .akis paketi
const akis = new JSZip();
akis.file('case.json', JSON.stringify({ schema: 'mihenk.project.v1', exportedAt: new Date().toISOString(), case: norm }, null, 2));
for (const m of norm.materials) akis.file(`audio/${m.id}_${m.name}`, fs.readFileSync(path.join(SES, m.name)));
fs.writeFileSync(path.join(OUT, 'dava.akis'), await akis.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));

// --- delil paketleri ------------------------------------------------------
function delilDoc(packName, device, method, files, contentRoot, acquiredAt, notes) {
  return {
    schema: 'akis.delil.v1', acquiredAt, operator, delivery, device, method,
    content: { root: contentRoot, fileCount: files.length },
    files: files.map((f) => ({
      name: f.name, relPath: f.relPath, packagePath: f.packagePath,
      sizeBytes: f.sizeBytes, sha256: f.sha256,
      createdAt: '2026-11-10T09:00:00+03:00', modifiedAt: '2026-11-10T09:00:00+03:00', accessedAt: '2026-11-10T09:00:00+03:00',
      role: f.role
    })),
    notes
  };
}
function diskDoc(d, packName) {
  return {
    schema: 'akis.disk.v1', capturedAt: d.capturedAt, source: d.source, device: d.device,
    partitions: d.partitions, volumes: d.volumes, content: d.content
  };
}
async function writePack(packName, delil, disk, files) {
  const z = new JSZip();
  z.file('delil.json', JSON.stringify(delil, null, 2));
  z.file('disk.json', JSON.stringify(disk, null, 2));
  for (const f of files) {
    const src = f.materialId ? path.join(SES, f.name) : null;
    if (src) z.file(f.packagePath, fs.readFileSync(src));
    else z.file(f.packagePath, bilgiTxtBuf);
  }
  fs.writeFileSync(path.join(OUT, packName), await z.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  const dir = path.join(OUT, 'delil_paketi_acik', packName.replace('.zip', ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'delil.json'), JSON.stringify(delil, null, 2));
  fs.writeFileSync(path.join(dir, 'disk.json'), JSON.stringify(disk, null, 2));
  for (const f of files) {
    const dst = path.join(dir, f.packagePath);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    const src = f.materialId ? path.join(SES, f.name) : null;
    if (src) fs.copyFileSync(src, dst);
    else fs.writeFileSync(dst, bilgiTxtBuf);
  }
}
await writePack('delil_usb.zip', delilDoc('delil_usb.zip', usbDevice, usbMethod, usbFiles, 'icerik/SN-001', AT.acquireUsb, 'USB bellek · donanım write-blocker kullanıldı.'), diskDoc(usbDisk, 'delil_usb.zip'), usbFiles);
await writePack('delil_cd.zip', delilDoc('delil_cd.zip', cdDevice, cdMethod, cdFiles, 'icerik/CD-1', AT.acquireCd, 'Mühürlü zarf içinde CD · CD-ROM salt-okunur okundu.'), diskDoc(cdDisk, 'delil_cd.zip'), cdFiles);

// --- hash manifest --------------------------------------------------------
function walk(dir, base = dir) {
  const out = [];
  for (const n of fs.readdirSync(dir)) {
    const p = path.join(dir, n);
    const st = fs.statSync(p);
    if (st.isDirectory()) out.push(...walk(p, base));
    else out.push(path.relative(base, p).replace(/\\/g, '/'));
  }
  return out;
}
const manifest = {};
for (const rel of walk(OUT)) {
  if (rel === 'hash_manifest.json') continue;
  manifest[rel] = { size: fs.statSync(path.join(OUT, rel)).size, sha256: sha256File(path.join(OUT, rel)) };
}
fs.writeFileSync(path.join(OUT, 'hash_manifest.json'), JSON.stringify({ generatedAt: new Date().toISOString(), files: manifest }, null, 2));

// --- beklenen çıktılar ----------------------------------------------------
const CIKTI = path.join(OUT, 'beklenen_ciktilar');
fs.mkdirSync(CIKTI, { recursive: true });
const CSS = ['tokens.css', 'app.css', 'reading-layer.css']
  .map((f) => fs.readFileSync(path.join(ROOT, 'assets', f), 'utf8'))
  .join('\n');
function saveHtml(name, title, fragment) {
  const linked = String(fragment).replace(/<div class="paper-block([^"]*)" data-report-key="([^"]+)"/g, (_m, cls, key) => `<div id="bolum-${key}" class="paper-block${cls}" data-report-key="${key}"`);
  const doc = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${title}</title><style>${CSS}</style></head><body><div id="reportPreview" class="report-paper">${linked}</div></body></html>`;
  fs.writeFileSync(path.join(CIKTI, name), doc);
}
async function saveDocx(name, opts = {}) {
  downloads.length = 0;
  await api.makeDocx(opts);
  const d = downloads[downloads.length - 1];
  if (!d) throw new Error('DOCX üretilemedi: ' + name);
  fs.writeFileSync(path.join(CIKTI, name), Buffer.from(await d.blob.arrayBuffer()));
}
async function saveUdf(name, opts = {}) {
  downloads.length = 0;
  await api.makeUdf(opts);
  const d = downloads[downloads.length - 1];
  if (!d) throw new Error('UDF üretilemedi: ' + name);
  fs.writeFileSync(path.join(CIKTI, name), Buffer.from(await d.blob.arrayBuffer()));
}

api.setCase(norm);
api.renderReport();
const reportHtml = els.get('#reportPreview').innerHTML;
saveHtml('rapor.html', 'Bilirkişi Raporu — 2026/214 E.', reportHtml);
await saveDocx('rapor.docx');
await saveUdf('rapor.udf');

const letterHtml = api.letterPaperHtml(norm);
saveHtml('ust_yazi.html', 'Üst Yazı — 2026/214 E.', letterHtml);
await saveDocx('ust_yazi.docx', { letter: true });
await saveUdf('ust_yazi.udf', { letter: true });

for (const [kind, file] of [['handover', 'tutanak_teslim'], ['return', 'tutanak_iade'], ['opening', 'tutanak_zarf_acma']]) {
  const tc = api.physicalTutanakCase(norm, kind);
  api.setCase(tc);
  api.renderReport();
  saveHtml(`${file}.html`, `${file} — 2026/214 E.`, els.get('#reportPreview').innerHTML);
  await saveDocx(`${file}.docx`);
  await saveUdf(`${file}.udf`);
}

api.setCase(norm);
downloads.length = 0;
await api.buildDocumentsZip();
const zipDl = downloads[downloads.length - 1];
if (zipDl) fs.writeFileSync(path.join(CIKTI, 'belge_paketi.zip'), Buffer.from(await zipDl.blob.arrayBuffer()));

// --- beklenen sonuçlar (tek kaynak: üretici) ------------------------------
const reviews = {};
for (const m of norm.materials) for (const sg of m.segments || []) reviews[sg.review] = (reviews[sg.review] || 0) + 1;
const outNames = ['rapor.html','rapor.docx','rapor.udf','ust_yazi.udf','tutanak_teslim.udf','tutanak_iade.udf','tutanak_zarf_acma.udf','belge_paketi.zip'];
const outputs = {};
for (const n of outNames) {
  const p = path.join(CIKTI, n);
  if (fs.existsSync(p)) outputs[n] = { size: fs.statSync(p).size, sha256: sha256File(p) };
}
const expected = {
  version: api.APP_VERSION,
  case: Object.fromEntries(['id','court','fileNo','reportType','subject','examinationSubject','assignmentDate','inspectionDate','reportDate','expertName','registryNo'].map((k) => [k, norm[k]])),
  materials: norm.materials.map((m) => ({
    id: m.id, name: m.name, sha256: m.sha256, size: m.size, duration: m.duration,
    segments: (m.segments || []).length, speakers: (m.speakers || []).length,
    levels: !!m.levels, voiceCheck: !!m.voiceCheck
  })),
  reviews,
  questions: {
    total: (norm.questions || []).length,
    answered: (norm.questions || []).filter((q) => String(q.answer || '').trim()).length,
    unanswered: (norm.questions || []).filter((q) => !String(q.answer || '').trim()).length
  },
  disks: (norm.disks || []).map((d) => ({ id: d.id, serial: d.device?.serial, files: (d.files || []).length })),
  physicalItems: (norm.physicalFile?.items || []).map((i) => ({ id: i.id, type: i.type, materialId: i.materialId || '', returned: !!i.returned })),
  sections: schema.REPORT_SECTION_DEFS.map((d) => ({ key: d.key, title: d.title, def: d.def, unnumbered: !!d.unnumbered })),
  canonicalOrder: schema.REPORT_BODY_ORDER,
  outputs,
  checks: [
    'Antalya 4. Asliye Hukuk Mahkemesi','2026/214 E.','R-2026-214',
    'GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI','BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR',
    'Üç bin lira','cuma gününe kadar','KINGSTON-DT1','SN-001','CD-1',
    'write-blocker: evet','write-blocker: hayır','Doğrulandı','Zincir doğrulandı',
    'fatura veya hesap dökümüne rastlanmamıştır','Belirsiz okuma','seçilen:',
    'TEKNİK NOT','ZAMAN VE KAPSAM NOTU','İade edildi','56.11','214 sayfası','200 ms','10 ms','şüpheli olarak işaretlenmiştir','Örnek Bilirkişi','B-1234','TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI',
    'MATERYAL TESLİM VE İADE TUTANAĞI','DOSYA TEKNİK ENVANTERİ','ZİNCİRLEME MUHAFAZA / İŞLEM GÜNLÜĞÜ',
    'DEŞİFRE GÖSTERİM ANAHTARI','HUKUKİ VE YÖNTEMSEL DAYANAKLAR','İmza','RAPOR TARİHİ: 26.11.2026'
  ]
};
fs.writeFileSync(path.join(OUT, 'denetim/BEKLENEN_SONUCLAR.json'), JSON.stringify(expected, null, 2));
console.log('Çıktılar:', fs.readdirSync(CIKTI).sort().join(', '));
console.log('Üretildi:', path.relative(ROOT, OUT));
console.log('Materyal:', norm.materials.length, '· Segment:', norm.materials.reduce((n, m) => n + m.segments.length, 0), '· Soru:', norm.questions.length);
console.log('Disk:', norm.disks.length, '· Fizikî materyal:', norm.physicalFile.items.length, '· Dosya:', Object.keys(manifest).length);
for (const m of norm.materials) console.log(' -', m.id, m.name, m.duration + 's', m.levels ? 'levels ok' : 'levels YOK', m.voiceCheck ? 'voice ok' : 'voice YOK');
