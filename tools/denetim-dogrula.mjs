/**
 * DENETİM ÖRNEĞİ DOĞRULAYICI — 2026/214 E.
 *
 * `node tools/denetim-dogrula.mjs`
 *
 * Denetler:
 *  - hash_manifest.json ile tüm dosyaların SHA-256/boyut eşitliği,
 *  - case.json iç tutarlılığı (materyal/segment/soru/disk/fizikî kayıt),
 *  - işlem günlüğü zinciri,
 *  - .akis paketi (case.json + audio/<id>_<ad>),
 *  - delil_usb.zip / delil_cd.zip (delil.json + disk.json + ses hash'leri),
 *  - üç çıktıda (HTML/DOCX/UDF) beklenen ana metinler,
 *  - rapor gövdesinde örnek/sentetik ibaresi bulunmaması,
 *  - README ve denetim bilgi formunda kurgu bildirimi,
 *  - varyant .akis paketlerinin açılabilmesi.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { verifyLogChain } from '../assets/schema.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'sample_data/denetim/2026-214');
const JSZip = (await import(path.join(ROOT, 'assets/vendor/jszip.min.js'))).default;

let failures = 0;
function check(label, ok, detail = '') {
  if (!ok) failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${detail ? '  → ' + detail : ''}`);
}
function sha256(buf) { return crypto.createHash('sha256').update(buf).digest('hex'); }
function readJson(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }
function decode(s) {
  return String(s)
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'").replace(/&nbsp;/g, ' ');
}
function htmlText(p) {
  return decode(fs.readFileSync(p, 'utf8').replace(/<[^>]+>/g, '\n'));
}
async function zipText(p, entry, cdata = false) {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  const f = zip.file(entry);
  if (!f) return '';
  const x = await f.async('string');
  if (cdata) {
    const m = x.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
    return m ? decode(m[1]) : '';
  }
  return decode(x.replace(/<[^>]+>/g, '\n'));
}
function wavDuration(p) {
  const b = fs.readFileSync(p);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WAVE') return null;
  let o = 12, fmt = null, dataSize = 0;
  while (o + 8 <= b.length) {
    const id = b.toString('ascii', o, o + 4);
    const size = b.readUInt32LE(o + 4);
    const body = o + 8;
    if (id === 'fmt ') fmt = { channels: b.readUInt16LE(body + 2), rate: b.readUInt32LE(body + 4), bits: b.readUInt16LE(body + 14) };
    if (id === 'data') dataSize = size;
    o = body + size + (size % 2);
  }
  if (!fmt) return null;
  return dataSize / (fmt.rate * fmt.channels * (fmt.bits / 8));
}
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

console.log('== Denetim örneği doğrulaması — 2026/214 E. ==\n');

// 1) Hash manifest
const manifestPath = path.join(OUT, 'hash_manifest.json');
check('hash_manifest.json var', fs.existsSync(manifestPath));
if (fs.existsSync(manifestPath)) {
  const manifest = readJson(manifestPath).files || {};
  const actual = walk(OUT).filter((r) => r !== 'hash_manifest.json');
  const missing = actual.filter((r) => !manifest[r]);
  const extra = Object.keys(manifest).filter((r) => !actual.includes(r));
  check('manifest tüm dosyaları kapsıyor', missing.length === 0, missing.slice(0, 5).join(', '));
  check('manifest dışı dosya yok', extra.length === 0, extra.slice(0, 5).join(', '));
  let bad = 0;
  for (const rel of actual) {
    if (!manifest[rel]) continue;
    const p = path.join(OUT, rel);
    const h = sha256(fs.readFileSync(p));
    if (h !== manifest[rel].sha256 || fs.statSync(p).size !== manifest[rel].size) bad++;
  }
  check('tüm dosya özetleri manifestle aynı', bad === 0, `${bad} dosya farklı`);
}

// 2) case.json
const c = readJson(path.join(OUT, 'case.json'));
check('case.json şema adı', c.schemaName === 'akis.case');
check('materyal sayısı 3', (c.materials || []).length === 3, String((c.materials || []).length));
const totalSeg = (c.materials || []).reduce((n, m) => n + (m.segments || []).length, 0);
check('segment sayısı 19', totalSeg === 19, String(totalSeg));
check('soru sayısı 5', (c.questions || []).length === 5, String((c.questions || []).length));
check('disk sayısı 2', (c.disks || []).length === 2, String((c.disks || []).length));
check('fizikî materyal sayısı 4', (c.physicalFile?.items || []).length === 4, String((c.physicalFile?.items || []).length));
check('tüm bölümler açık (27)', Object.values(c.report?.sections || {}).filter(Boolean).length === 27, String(Object.values(c.report?.sections || {}).filter(Boolean).length));
check('gömülü bilgiler açık', c.report?.includeEmbedded === true);
check('serbest bloklar var', (c.report?.blocks || []).some((b) => b.title === 'TEKNİK NOT') && (c.report?.blocks || []).some((b) => b.title === 'ZAMAN VE KAPSAM NOTU'));

for (const m of c.materials || []) {
  const p = path.join(OUT, 'ses', m.name);
  check(`${m.id} ses dosyası var`, fs.existsSync(p), m.name);
  if (fs.existsSync(p)) {
    check(`${m.id} SHA-256 eşleşiyor`, sha256(fs.readFileSync(p)) === m.sha256);
    check(`${m.id} boyut eşleşiyor`, fs.statSync(p).size === m.size, `${fs.statSync(p).size}/${m.size}`);
    const dur = wavDuration(p);
    check(`${m.id} süre eşleşiyor`, Math.abs((dur || 0) - m.duration) < 0.01, `${dur?.toFixed(3)}/${m.duration}`);
  }
  check(`${m.id} edinim doğrulandı`, m.origin?.acquisition?.hashState === 'verified');
  check(`${m.id} manifest özeti eşleşiyor`, m.origin?.acquisition?.manifestSha256 === m.sha256);
  check(`${m.id} günlük 7 girdi`, (m.log || []).length === 7, String((m.log || []).length));
  check(`${m.id} günlük zinciri sağlam`, verifyLogChain(m.log || []).ok === true);
  check(`${m.id} seviye ölçümü var`, m.levels?.ok === true && m.levels?.schema === 3);
  check(`${m.id} ses tutarlılığı var`, m.voiceCheck?.ok === true);
  check(`${m.id} gömülü okuyucu güncel`, m.origin?.embedded?.reader === 2);
}
// v3 denetim düzeltmeleri: görevlendirme kapsamı ve son tarih tek kaynak
{
  check('görevlendirme tarihi tek kaynak', c.assignment?.date === c.assignmentDate, `${c.assignment?.date}/${c.assignmentDate}`);
  check('görevlendirme kapsamı tek kaynak', c.assignment?.scope === c.assignmentScope, '');
  check('görev süresi tek kaynak', String(c.assignment?.durationDays) === String(c.assignmentDurationDays), `${c.assignment?.durationDays}/${c.assignmentDurationDays}`);
  check('son tarih tek kaynak', c.assignment?.dueDate === c.dueDate, `${c.assignment?.dueDate}/${c.dueDate}`);
  check('rapor tarihi son teslimden önce', String(c.report?.date || c.reportDate) <= String(c.dueDate), `${c.report?.date}/${c.dueDate}`);
  check('kapsam metni kayıt sayısı uydurmuyor', !/iki ses kayd/i.test(String(c.assignmentScope || '')), '');
}
// v2 denetim düzeltmeleri
{
  const m3 = (c.materials || []).find((m) => m.id === 'm3');
  check('m3 dosyaya ekleme = CD edinimi', !!m3 && m3.addedAt === m3.origin?.acquisition?.acquiredAt, `${m3?.addedAt}/${m3?.origin?.acquisition?.acquiredAt}`);
  check('m3 metadata okuma edinimden sonra', !!m3 && String(m3.origin?.embedded?.readAt || '') >= String(m3.origin?.acquisition?.acquiredAt || ''), `${m3?.origin?.embedded?.readAt}`);
  const s1 = (m3?.segments || []).find((x) => x.id === 'm3-s1');
  const s2 = (m3?.segments || []).find((x) => x.id === 'm3-s2');
  check('m3 zaman çakışması yok', !!s1 && !!s2 && s2.start >= s1.end, `${s1?.end}/${s2?.start}`);
  const m2 = (c.materials || []).find((m) => m.id === 'm2');
  const sp2 = (m2?.speakers || []).find((x) => x.id === 'm2-sp2');
  check('m2 S2 kişiye bağlı', sp2?.personId === 'p2', sp2?.personId);
  check('tüm fizikî materyaller iade edildi', (c.physicalFile?.items || []).every((i) => i.returned === true));
  check('yöntem 56.11 ayrımını yazıyor', /56\.11/.test(String(c.report?.methodText || '')));
  check('yöntem perde penceresini yazıyor', /200 ms/.test(String(c.report?.methodText || '')));
}
const answered = (c.questions || []).filter((q) => String(q.answer || '').trim()).length;
check('tüm sorular cevaplı', answered === (c.questions || []).length, `${answered}/${(c.questions || []).length}`);
const q5 = (c.questions || []).find((q) => q.id === 'q5');
check('5. soru dosya taramasına dayanıyor', !!q5 && /214 sayfası/.test(String(q5.answer || '')));
check('dizi pusulası kaydı var', (c.physicalFile?.documents || []).some((d) => d.name === 'dizi_pusulasi.pdf'));
const pdfPath = path.join(OUT, 'belgeler/dizi_pusulasi.pdf');
check('dizi pusulası dosyası var', fs.existsSync(pdfPath));
if (fs.existsSync(pdfPath)) {
  const doc = (c.physicalFile?.documents || []).find((d) => d.name === 'dizi_pusulasi.pdf');
  check('dizi pusulası SHA-256 eşleşiyor', sha256(fs.readFileSync(pdfPath)) === doc.sha256);
}

// 3) .akis paketi
const akisPath = path.join(OUT, 'dava.akis');
check('dava.akis var', fs.existsSync(akisPath));
if (fs.existsSync(akisPath)) {
  const zip = await JSZip.loadAsync(fs.readFileSync(akisPath));
  const meta = zip.file('case.json');
  check('.akis case.json taşıyor', !!meta);
  if (meta) {
    const pack = JSON.parse(await meta.async('string'));
    check('.akis şeması mihenk.project.v1', pack.schema === 'mihenk.project.v1');
    check('.akis dosya kimliği', pack.case?.id === c.id);
    for (const m of c.materials || []) {
      check(`.akis ${m.id} sesi taşıyor`, !!zip.file(`audio/${m.id}_${m.name}`));
    }
  }
}

// 4) Delil paketleri
for (const [name, serial] of [['delil_usb.zip', 'SN-001'], ['delil_cd.zip', 'CD-1']]) {
  const p = path.join(OUT, name);
  check(`${name} var`, fs.existsSync(p));
  if (!fs.existsSync(p)) continue;
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  const dj = zip.file('delil.json'), dk = zip.file('disk.json');
  check(`${name} delil.json taşıyor`, !!dj);
  check(`${name} disk.json taşıyor`, !!dk);
  if (!dj || !dk) continue;
  const delil = JSON.parse(await dj.async('string'));
  const disk = JSON.parse(await dk.async('string'));
  check(`${name} delil şeması`, delil.schema === 'akis.delil.v1');
  check(`${name} disk şeması`, disk.schema === 'akis.disk.v1');
  check(`${name} cihaz seri no`, delil.device?.serial === serial, delil.device?.serial);
  check(`${name} disk kökü`, disk.content?.root === delil.content?.root, `${disk.content?.root}/${delil.content?.root}`);
  for (const f of delil.files || []) {
    if (f.role !== 'audio') continue;
    const entry = zip.file(f.packagePath);
    check(`${name} ${f.name} pakette`, !!entry);
    if (entry) {
      const buf = await entry.async('nodebuffer');
      check(`${name} ${f.name} hash eşleşiyor`, sha256(buf) === f.sha256);
      const mat = (c.materials || []).find((m) => m.sha256 === f.sha256);
      check(`${name} ${f.name} materyalle eşleşiyor`, !!mat);
      if (mat) {
        const a = mat.origin?.acquisition || {};
        check(`${name} ${f.name} edinim yolu`, a.fileRelPath === f.relPath && a.packagePath === f.packagePath);
        check(`${name} ${f.name} disk bağı`, a.diskId === (name.includes('usb') ? 'dk-usb' : 'dk-cd'), a.diskId);
        check(`${name} ${f.name} cihaz bilgisi`, a.device?.serial === delil.device?.serial && a.method?.copyType === delil.method?.copyType);
        check(`${name} ${f.name} operatör`, a.operator?.name === delil.operator?.name);
      }
    }
  }
}

// 5) Üç çıktı
const CIKTI = path.join(OUT, 'beklenen_ciktilar');
const H = htmlText(path.join(CIKTI, 'rapor.html'));
const D = await zipText(path.join(CIKTI, 'rapor.docx'), 'word/document.xml');
const U = await zipText(path.join(CIKTI, 'rapor.udf'), 'content.xml', true);
const expected = readJson(path.join(OUT, 'denetim/BEKLENEN_SONUCLAR.json'));
for (const s of expected.checks || []) {
  const h = H.includes(s), d = D.includes(s), u = U.includes(s);
  check(`üç çıktıda: ${s}`, h && d && u, `H:${h} D:${d} U:${u}`);
}
for (const [name, text] of [['HTML', H], ['DOCX', D], ['UDF', U]]) {
  check(`${name} rapor gövdesinde “sentetik” yok`, !/sentetik/i.test(text));
  check(`${name} rapor gövdesinde “gerçek dava değildir” yok`, !/gerçek dava değildir/i.test(text));
  check(`${name} rapor gövdesinde “bu bir örnek” yok`, !/bu bir örnek/i.test(text));
}
check('HTML bölüm başlığı sayısı ≥ 25', (H.match(/^\d+\. [A-ZÇĞİÖŞÜ]/gm) || []).length >= 25);
for (const f of ['rapor.docx', 'rapor.udf', 'ust_yazi.udf', 'tutanak_teslim.udf', 'tutanak_iade.udf', 'tutanak_zarf_acma.udf', 'belge_paketi.zip']) {
  check(`çıktı var: ${f}`, fs.existsSync(path.join(CIKTI, f)) && fs.statSync(path.join(CIKTI, f)).size > 0);
}

// 6) Kurgu bildirimi (paket düzeyinde)
const readme = fs.readFileSync(path.join(OUT, 'OKUBENI.md'), 'utf8');
const form = fs.readFileSync(path.join(OUT, 'denetim/00_DENETIM_BILGI_FORMU.md'), 'utf8');
check('README kurgu bildirimi', /kurgusaldır/i.test(readme) && /gerçek değildir/i.test(readme));
check('README fiziksel medya bildirimi', /takılmamıştır/i.test(readme));
check('bilgi formu gerçek dava değildir der', /gerçek dava dosyası değildir/i.test(form));

// 7) Varyantlar
const varDir = path.join(OUT, 'varyantlar');
if (fs.existsSync(varDir)) {
  for (const d of fs.readdirSync(varDir)) {
    const p = path.join(varDir, d, 'dava.akis');
    if (!fs.existsSync(p)) continue;
    const zip = await JSZip.loadAsync(fs.readFileSync(p));
    check(`varyant açılır: ${d}`, !!zip.file('case.json'));
  }
}

console.log(`\n== Sonuç: ${failures === 0 ? 'TÜM KONTROLLER GEÇTİ' : failures + ' KONTROL KALDI'} ==`);
process.exit(failures === 0 ? 0 : 1);
