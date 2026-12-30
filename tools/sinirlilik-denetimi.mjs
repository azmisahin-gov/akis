#!/usr/bin/env node
/**
 * Sınırlılık tutarlılık denetimi — SALT OKUNUR.
 *
 * Bir .akis paketini veya case.json dosyasını okur; rapordaki sınırlılık
 * sayılarının aynı kümeleri mi, ayrı kümeleri mi saydığını gösterir:
 *   • anlaşılmadı (review=inaudible)  ↔  metinsiz final bölüm
 *   • zaman çakışması (benzersiz bölüm) ↔ eşzamanlı gözlem işareti
 *   • kapsam yüzdesi / bölümlenmemiş aralık
 *   • sınırlılık ve sonuç metinlerinde ortak ölçüm sayıları
 *
 * Kullanım:
 *   node tools/sinirlilik-denetimi.mjs "dosya.akis"
 *   node tools/sinirlilik-denetimi.mjs case.json --json
 *
 * Veri yazmaz; dosyayı değiştirmez; ağa çıkmaz.
 */
import fs from 'node:fs';
import path from 'node:path';
import JSZip from '../assets/vendor/jszip.min.js';
import { normalizeCase, REVIEW_STATE, REVIEW_LEGACY } from '../assets/schema.js';

const args = process.argv.slice(2);
const jsonOut = args.includes('--json');
const file = args.find((a) => !a.startsWith('--'));
if (!file) {
  console.error('Kullanım: node tools/sinirlilik-denetimi.mjs "dosya.akis|case.json" [--json]');
  process.exit(2);
}

const REVIEW_STATES = new Set(REVIEW_STATE);
const segReview = (s) => {
  const raw = s && (s.review || (s.checked ? 'approved' : 'pending'));
  return REVIEW_STATES.has(raw) ? raw : REVIEW_LEGACY[raw] || 'pending';
};
const ambiguousReadings = (s) =>
  [s && s.reading1, s && s.reading2].map((v) => String(v == null ? '' : v).trim()).filter(Boolean);
const isFinalSegmentReview = (s) => {
  const r = segReview(s);
  if (r === 'approved' || r === 'inaudible') return true;
  if (r === 'ambiguous') return ambiguousReadings(s).length > 0 || !!String(s.chosen || '').trim();
  return false;
};
const hasMeaningfulTranscript = (text) =>
  String(text == null ? '' : text)
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim().length > 0;

const strictCache = new Map();
function parseTimecodeStrict(t) {
  const key = String(t == null ? '' : t);
  if (strictCache.has(key)) return strictCache.get(key);
  const s = key.trim();
  let v = null;
  if (s) {
    const norm = s.replace(/,(\d{1,3})$/, '.$1');
    const m = norm.match(/^(\d{1,3}):([0-5]\d):([0-5]\d)(?:\.(\d{1,3}))?$/);
    if (m) v = Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + (m[4] ? Number(`0.${m[4]}`) : 0);
    else {
      const m2 = norm.match(/^([0-5]?\d):([0-5]\d)(?:\.(\d{1,3}))?$/);
      if (m2) v = Number(m2[1]) * 60 + Number(m2[2]) + (m2[3] ? Number(`0.${m2[3]}`) : 0);
    }
  }
  strictCache.set(key, v);
  return v;
}
const segSpeakerKey = (s) => String((s && (s.speakerId || s.speaker)) || '').trim();
const segmentsSimultaneous = (a, b) => {
  const ka = segSpeakerKey(a);
  const kb = segSpeakerKey(b);
  return !!ka && !!kb && ka !== kb;
};
function segmentTimeIssues(segments) {
  const segs = Array.isArray(segments) ? segments : [];
  const issues = [];
  const seen = new Map();
  let prevEnd = -Infinity;
  let prevIdx = -1;
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i] || {};
    const a = parseTimecodeStrict(s.start);
    const b = parseTimecodeStrict(s.end);
    if (a == null || b == null) {
      issues.push({ kind: 'invalid', i, j: i, cls: 'conflict' });
      continue;
    }
    if (b < a) issues.push({ kind: 'inverted', i, j: i, cls: 'conflict' });
    else if (b === a) issues.push({ kind: 'zero', i, j: i, cls: 'conflict' });
    const key = a + '|' + b;
    if (seen.has(key)) {
      const j = seen.get(key);
      issues.push({ kind: 'duplicate', i, j, cls: segmentsSimultaneous(segs[i], segs[j]) ? 'simultaneous' : 'conflict' });
    } else seen.set(key, i);
    if (a < prevEnd - 1e-9) {
      issues.push({ kind: 'overlap', i, j: prevIdx, cls: segmentsSimultaneous(segs[i], segs[prevIdx]) ? 'simultaneous' : 'conflict' });
    }
    if (b > prevEnd) {
      prevEnd = b;
      prevIdx = i;
    }
  }
  return issues;
}
const COVERAGE_TOL = 0.001;
function segmentCoverage(segments, duration) {
  const segs = Array.isArray(segments) ? segments : [];
  const total = Number(duration);
  const known = Number.isFinite(total) && total > 0;
  const intervals = [];
  for (const s of segs) {
    const a = parseTimecodeStrict(s && s.start);
    const b = parseTimecodeStrict(s && s.end);
    if (a == null || b == null || b - a <= COVERAGE_TOL) continue;
    const lo = Math.max(0, a);
    const hi = known ? Math.min(total, b) : b;
    if (hi - lo > COVERAGE_TOL) intervals.push([lo, hi]);
  }
  intervals.sort((x, y) => x[0] - y[0]);
  const merged = [];
  for (const [a, b] of intervals) {
    const last = merged[merged.length - 1];
    if (last && a <= last[1] + COVERAGE_TOL) last[1] = Math.max(last[1], b);
    else merged.push([a, b]);
  }
  let coveredSec = 0;
  for (const [a, b] of merged) coveredSec += b - a;
  const gaps = [];
  if (known) {
    let cur = 0;
    for (const [a, b] of merged) {
      if (a > cur + COVERAGE_TOL) gaps.push({ a: cur, b: a });
      cur = Math.max(cur, b);
    }
    if (total > cur + COVERAGE_TOL) gaps.push({ a: cur, b: total });
  }
  return { ok: known, totalSec: known ? total : 0, coveredSec, pct: known ? (coveredSec / total) * 100 : null, gaps };
}

function fmtSec(n) {
  const t = Math.round(Number(n) || 0);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return [h, m, s].map((x) => String(x).padStart(2, '0')).join(':');
}
const numSet = (t) => new Set([...String(t || '').matchAll(/\b\d{2,4}\b/g)].map((m) => m[0]));
const intersect = (a, b) => {
  const out = [];
  for (const x of a) if (b.has(x)) out.push(x);
  return out;
};

async function readCase(p) {
  const buf = fs.readFileSync(p);
  const isZip = buf.length > 4 && buf[0] === 0x50 && buf[1] === 0x4b;
  if (isZip || /\.akis$/i.test(p)) {
    const zip = await JSZip.loadAsync(buf);
    const entry = zip.file('case.json') || zip.file(/case\.json$/i)[0];
    if (!entry) throw new Error('.akis içinde case.json bulunamadı.');
    const parsed = JSON.parse(await entry.async('string'));
    return parsed && parsed.case && typeof parsed.case === 'object' ? parsed.case : parsed;
  }
  const obj = JSON.parse(buf.toString('utf8'));
  // .akis paketi `{ schema, exportedAt, case }` sarmalayıcısı taşır.
  if (obj && obj.case && typeof obj.case === 'object') return obj.case;
  if (obj && Array.isArray(obj.cases)) {
    if (!obj.cases.length) throw new Error('cases.json boş.');
    return obj.cases[0];
  }
  return obj;
}

const raw = await readCase(file);
const c = normalizeCase(raw);
const materials = (c.materials || []).filter((m) => m && !m.duplicateOf);
const segs = materials.flatMap((m) => m.segments || []);

const review = { approved: 0, inaudible: 0, relisten: 0, ambiguous: 0, machine: 0, pending: 0 };
const inaudibleSet = new Set();
for (const s of segs) {
  const k = segReview(s);
  review[k] = (review[k] || 0) + 1;
  if (k === 'inaudible') inaudibleSet.add(s);
}
const noTextSegs = segs.filter((s) => isFinalSegmentReview(s) && !hasMeaningfulTranscript(s.text));
const silenceSet = new Set(noTextSegs);

const simultaneousSet = new Set();
const overlapObsSet = new Set();
let issueRows = 0;
for (const m of materials) {
  const sm = m.segments || [];
  for (const it of segmentTimeIssues(sm)) {
    if (it.cls === 'simultaneous') {
      issueRows++;
      if (sm[it.i]) simultaneousSet.add(sm[it.i]);
      if (it.j != null && it.j !== it.i && sm[it.j]) simultaneousSet.add(sm[it.j]);
    }
  }
  for (const s of sm) if (s && s.obs && s.obs.overlap) overlapObsSet.add(s);
}

let totalSec = 0;
let coveredSec = 0;
let gapCount = 0;
let gapSec = 0;
for (const m of materials) {
  const dur = Number(m.durationSec || m.duration) || 0;
  const cov = segmentCoverage(m.segments || [], dur);
  if (!cov.ok) continue;
  totalSec += cov.totalSec;
  coveredSec += cov.coveredSec;
  gapCount += cov.gaps.length;
  gapSec += cov.gaps.reduce((n, g) => n + (g.b - g.a), 0);
}
const coveragePct = totalSec > 0 ? Math.round((coveredSec / totalSec) * 100) : null;
const limText = String(c.limitationsText || '');
const conText = String((c.report && c.report.conclusionText) || c.conclusionText || '');
const shared = intersect(numSet(limText), numSet(conText));

const result = {
  file: path.resolve(file),
  caseId: c.id || '',
  court: c.court || '',
  fileNo: c.fileNo || '',
  records: materials.length,
  segments: segs.length,
  durationSec: totalSec,
  review,
  inaudible: review.inaudible,
  noTextFinal: noTextSegs.length,
  inaudibleNoTextBoth: intersect(inaudibleSet, silenceSet).length,
  simultaneousSegments: simultaneousSet.size,
  simultaneousIssueRows: issueRows,
  overlapObsSegments: overlapObsSet.size,
  simultaneousOverlapBoth: intersect(simultaneousSet, overlapObsSet).length,
  coveragePct,
  gapCount,
  gapSec,
  limitationsNumbers: [...numSet(limText)],
  conclusionNumbers: [...numSet(conText)],
  sharedNumbers: shared
};

if (jsonOut) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

console.log('== Sınırlılık tutarlılık denetimi (salt okunur) ==');
console.log(`Dosya: ${result.file}`);
console.log(`Künye: ${result.court || '—'} · ${result.fileNo || '—'}`);
console.log(`Kayıt: ${result.records} · Bölüm: ${result.segments} · Süre: ${fmtSec(result.durationSec)}`);
console.log('');
console.log(`Anlaşılmadı (review=inaudible): ${result.inaudible}`);
console.log(`Metinsiz final bölüm: ${result.noTextFinal}`);
console.log(`Kesişim: ${result.inaudibleNoTextBoth}${result.inaudibleNoTextBoth === result.inaudible && result.inaudible > 0 ? ' (tamamı ikinci kümenin içinde)' : ''}`);
console.log('');
console.log(`Zaman çakışması (benzersiz bölüm): ${result.simultaneousSegments}`);
console.log(`Zaman çakışması (olay satırı): ${result.simultaneousIssueRows}`);
console.log(`Eşzamanlı gözlem işareti (bölüm): ${result.overlapObsSegments}`);
console.log(`Kesişim: ${result.simultaneousOverlapBoth}`);
console.log(`Yalnız zaman çakışması: ${result.simultaneousSegments - result.simultaneousOverlapBoth}`);
console.log(`Yalnız gözlem işareti: ${result.overlapObsSegments - result.simultaneousOverlapBoth}`);
console.log('');
console.log(`Kapsam: ${result.coveragePct == null ? 'hesaplanamadı' : `%${result.coveragePct}`} · Bölümlenmemiş ${result.gapCount} aralık · ${fmtSec(result.gapSec)}`);
console.log('');
console.log(`Sınırlılık metnindeki sayılar: ${result.limitationsNumbers.join(', ') || '—'}`);
console.log(`Sonuç metnindeki sayılar: ${result.conclusionNumbers.join(', ') || '—'}`);
console.log(`Ortak sayılar: ${result.sharedNumbers.join(', ') || '—'}`);
if (result.sharedNumbers.length >= 2) {
  console.log('');
  console.log('UYARI: Sınırlılık ve sonuç metinleri aynı ölçüm sayılarını içeriyor; tekrar olabilir.');
}
