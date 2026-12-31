// TEMEL BİLİRKİŞİ RAPORU (DENEYSEL) — saf model + HTML üretici.
//
// Ana raporun bölüm/parça/sütun görünürlüğünden BAĞIMSIZDIR. Yalnız dosya
// verisini okur; `report.sections`, `report.parts`, `report.columns` ve
// `report.archived` alanlarına BAKMAZ. Veri yazmaz, silmez.
//
// Dayanak: Bilirkişilik Yönetmeliği'ndeki asgari rapor unsurları (merci, dosya
// no, taraflar, görevlendirme tarihi/süresi, inceleme konusu, maddi unsurlar,
// yöntem/dayanak, gerekçeli sonuç, rapor tarihi, bilirkişi kimliği ve imza).
// Eksik alan UYDURULMAZ; "EKSİK" olarak işaretlenir ve bilirkişiye bırakılır.

import { REVIEW_LABEL, PHYSICAL_ITEM_LABEL, STATUS_LABEL, dateOnlyFromAny } from './schema.js?v=2.979';

const DEFAULT_ROLES = {
  plaintiff: 'DAVACI',
  plaintiffCounsel: 'DAVACI VEKİLİ',
  defendant: 'DAVALI',
  defendantCounsel: 'DAVALI VEKİLİ'
};

const S = (v) => String(v == null ? '' : v).trim();
const esc = (v) =>
  String(v == null ? '' : v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
const textHtml = (v) => esc(v).replace(/\r?\n/g, '<br>');

function fmtDate(v) {
  const raw = dateOnlyFromAny(v) || S(v);
  const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : raw;
}

function fmtDuration(sec) {
  const n = Number(sec);
  if (!Number.isFinite(n) || n <= 0) return '';
  const t = Math.round(n);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return [h, m, s].map((x) => String(x).padStart(2, '0')).join(':');
}

function fmtBytes(n) {
  const v = Number(n);
  if (!Number.isFinite(v) || v <= 0) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let x = v;
  let i = 0;
  while (x >= 1024 && i < units.length - 1) {
    x /= 1024;
    i += 1;
  }
  return `${x.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} ${units[i]}`;
}

function aliasMap(c) {
  const mats = ((c && c.materials) || []).filter(Boolean);
  const useSeq = mats.length > 0 && mats.every((m) => Number(m && m.aliasSeq) > 0);
  const map = new Map();
  mats.forEach((m, i) => {
    const seq = useSeq ? Number(m.aliasSeq) : i + 1;
    map.set(m.id, `KAYIT-${String(seq).padStart(2, '0')}`);
  });
  return map;
}

function recordName(c, m, map) {
  const original = S(m && (m.fileName || m.name)) || 'KAYIT';
  if (!c || !c.report || c.report.anonRecords === false) return original;
  return (map && map.get(m.id)) || original;
}

function speakerText(m, s) {
  const sp = ((m && m.speakers) || []).find((x) => x && x.id === s.speakerId);
  const code = S(s.speaker) || S(sp && sp.code);
  const label = S(sp && sp.label);
  if (code && label) return `${code} · ${label}`;
  return code || label || 'Belirtilmemiş';
}

function reviewText(s) {
  return REVIEW_LABEL[s && s.review] || S(s && s.review) || 'Belirtilmemiş';
}

function recordFormat(m) {
  if (!m) return 'Bilinmiyor';
  return S(m.tech && m.tech.codec) || S(m.mimeType) || 'Bilinmiyor';
}

function table(headers, rows) {
  if (!rows.length) return '';
  return (
    `<div class="temel-table-wrap"><table class="temel-table"><thead><tr>` +
    headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('') +
    `</tr></thead><tbody>` +
    rows.map((r) => `<tr>${r.map((c, i) => `<td data-label="${esc(headers[i] || '')}">${c}</td>`).join('')}</tr>`).join('') +
    `</tbody></table></div>`
  );
}

function eksik(label) {
  const note = label ? ` <span class="temel-eksik-not">${esc(label)}</span>` : '';
  return `<span class="temel-eksik">EKSİK</span>${note}`;
}

function valueCell(value, label) {
  return S(value) ? textHtml(value) : eksik(label);
}

/**
 * Dosya verisinden temel rapor modelini üretir. Saf; DOM'a dokunmaz.
 * @param {object} c AKİS dosyası
 * @param {{roles?: object}} [opts] rapor türüne göre taraf etiketleri
 */
export function buildTemelRapor(c, opts = {}) {
  const k = c && typeof c === 'object' ? c : {};
  const report = k.report && typeof k.report === 'object' ? k.report : {};
  const roles = { ...DEFAULT_ROLES, ...(opts.roles || {}) };
  const map = aliasMap(k);

  const court = S(k.court);
  const fileNo = S(k.fileNo);
  const caseSubject = S(k.subject);
  const examinationSubject = S(k.examinationSubject);
  const subject = examinationSubject || caseSubject;
  const scope = S(k.assignment && k.assignment.scope);
  const assignmentDate = fmtDate(k.assignment && k.assignment.date);
  const durationDays = S(k.assignment && k.assignment.durationDays);
  const dueDate = fmtDate(k.assignment && k.assignment.dueDate);
  const reportDate = fmtDate(report.date);

  const parties = [
    { key: 'plaintiff', label: roles.plaintiff, value: S(k.parties && k.parties.plaintiff) },
    { key: 'plaintiffCounsel', label: roles.plaintiffCounsel, value: S(k.parties && k.parties.plaintiffCounsel) },
    { key: 'defendant', label: roles.defendant, value: S(k.parties && k.parties.defendant) },
    { key: 'defendantCounsel', label: roles.defendantCounsel, value: S(k.parties && k.parties.defendantCounsel) }
  ].filter((p) => p.value);

  const physicalItems = (((k.physicalFile && k.physicalFile.items) || [])).filter(Boolean).map((it) => ({
    type: PHYSICAL_ITEM_LABEL[it.type] || S(it.type) || 'Diğer',
    label: S(it.label),
    code: S(it.code),
    serial: S(it.serial),
    capacity: S(it.capacity),
    seal: S(it.seal),
    condition: S(it.condition),
    related: it.related === true
  }));

  const materials = ((k.materials || [])).filter((m) => m && !m.duplicateOf);
  const records = materials.map((m) => {
    const segments = ((m.segments || [])).filter(Boolean).map((s) => {
      const start = S(s.start);
      const end = S(s.end);
      return {
        id: S(s.id),
        time: start && end ? `${start} – ${end}` : start || end || '',
        speaker: speakerText(m, s),
        text: S(s.text),
        review: reviewText(s)
      };
    });
    return {
      id: S(m.id),
      name: recordName(k, m, map),
      duration: fmtDuration(m.durationSec),
      format: recordFormat(m),
      size: fmtBytes(m.sizeBytes),
      sha256: S(m.sha256),
      status: STATUS_LABEL[m.status] || S(m.status) || '',
      segments
    };
  });

  const questions = ((k.questions || [])).filter(Boolean).map((q, i) => {
    const evidence = [];
    for (const e of (q.evidence || [])) {
      if (!e) continue;
      const m = (k.materials || []).find((x) => x && x.id === e.materialId);
      const s = m && (m.segments || []).find((x) => x && x.id === e.segmentId);
      if (!m || !s) continue;
      const start = S(s.start);
      const end = S(s.end);
      evidence.push({
        record: recordName(k, m, map),
        range: start && end ? `${start} – ${end}` : start || end || '',
        text: S(s.text),
        note: S(e.note)
      });
    }
    return {
      no: S(q.no) || String(i + 1),
      index: i + 1,
      question: S(q.question),
      answer: S(q.answer),
      reason: S(q.noAnswerReason),
      basisNote: S(q.basisNote),
      evidence
    };
  });

  const method = S(report.methodText);
  const limitations = S(report.limitationsText);
  const conclusion = S(report.conclusionText);
  const expert = {
    name: S(k.expert && k.expert.name),
    title: S(k.expert && k.expert.title) || 'Bilirkişi',
    registryNo: S(k.expert && k.expert.registryNo),
    field: S(k.expert && k.expert.field),
    signatureMethod: S(report.signatureMethod)
  };

  const missing = [];
  const addMissing = (key, label) => missing.push({ key, label });
  if (!court) addMissing('court', 'Görevlendiren merci');
  if (!fileNo) addMissing('fileNo', 'Dosya numarası');
  if (!parties.length) addMissing('parties', 'Yargılamanın tarafları');
  if (!assignmentDate) addMissing('assignmentDate', 'Görevlendirme tarihi');
  if (!durationDays) addMissing('durationDays', 'Görevlendirme süresi');
  if (!subject) addMissing('subject', 'İnceleme konusu');
  if (!physicalItems.length && !records.length) addMissing('materials', 'İncelenecek maddi unsur veya ses kaydı');
  if (!method) addMissing('method', 'İnceleme yöntemi ve bilimsel/teknik dayanak');
  if (!conclusion) addMissing('conclusion', 'Gerekçeli sonuç');
  if (!reportDate) addMissing('reportDate', 'Raporun düzenlenme tarihi');
  if (!expert.name) addMissing('expertName', 'Bilirkişinin adı soyadı');
  if (!expert.registryNo) addMissing('registryNo', 'Bilirkişilik sicil numarası');
  for (const q of questions) {
    if (!q.answer) addMissing(`q:${q.index}`, `Soru ${q.index} cevabı`);
  }

  const warnings = [];
  // v2.964 — Aynı ölçüm sayıları hem sınırlılık hem sonuç metninde varsa
  // görünür uyarı. Metin değiştirilmez; karar bilirkişinindir.
  const numSet = (t) => new Set([...String(t || '').matchAll(/\b\d{2,4}\b/g)].map((m) => m[0]));
  const lNums = numSet(limitations);
  const cNums = numSet(conclusion);
  const sharedNums = [...lNums].filter((n) => cNums.has(n));
  if (sharedNums.length >= 2)
    warnings.push(
      `Sınırlılık ve sonuç metinleri aynı ölçüm sayılarını içeriyor (${sharedNums.join(', ')}); tekrarı kaldırın.`
    );
  if (!questions.length) warnings.push('Dosyada görevlendirme sorusu kaydı yok.');
  if (!scope) warnings.push('Kapsam ve sınırlar alanı boş; bilirkişi değerlendirmeli.');
  if (!limitations) warnings.push('Sınırlılık açıklaması boş; varsa incelemenin sınırları yazılmalı.');
  if (records.length === 0) warnings.push('Hiç ses kaydı yok; maddi unsurlar yalnız fizikî kayıtla sınırlı.');
  for (const r of records) {
    if (!r.segments.length) warnings.push(`${r.name}: deşifre bölümü yok.`);
    else {
      const empty = r.segments.filter((s) => !s.text).length;
      if (empty) warnings.push(`${r.name}: ${empty} bölümde deşifre metni boş.`);
      const noTime = r.segments.filter((s) => !s.time).length;
      if (noTime) warnings.push(`${r.name}: ${noTime} bölümde zaman bilgisi yok.`);
    }
    if (r.status === STATUS_LABEL.error) warnings.push(`${r.name}: kayıt çözümlenemedi (${r.status}).`);
  }

  const segmentCount = records.reduce((n, r) => n + r.segments.length, 0);
  return {
    title: 'TEMEL BİLİRKİŞİ RAPORU',
    subtitle: 'Deneysel çalışma · Ana rapora girmez',
    generatedAt: new Date().toISOString(),
    court,
    fileNo,
    caseSubject,
    examinationSubject,
    subject,
    scope,
    assignmentDate,
    durationDays,
    dueDate,
    reportDate,
    aliasMode: !(k.report && k.report.anonRecords === false),
    parties,
    physicalItems,
    records,
    questions,
    method,
    limitations,
    conclusion,
    expert,
    missing,
    warnings,
    counts: {
      records: records.length,
      segments: segmentCount,
      questions: questions.length,
      unanswered: questions.filter((q) => !q.answer).length,
      missing: missing.length,
      warnings: warnings.length
    }
  };
}

function headHtml(model) {
  return (
    `<header class="temel-head">` +
    `<div class="temel-kicker">BİLİRKİŞİ RAPORU</div>` +
    `<h1>${esc(model.title)}</h1>` +
    `<p class="temel-sub">${esc(model.subtitle)}</p>` +
    `<p class="temel-sub2">Bilirkişilik Yönetmeliği'ndeki asgari rapor unsurları esas alınmıştır.</p>` +
    `</header>`
  );
}

function checksHtml(model) {
  const missing = model.missing || [];
  const warnings = model.warnings || [];
  let out = `<section class="temel-check">`;
  if (missing.length) {
    out +=
      `<h2>BİLİRKİŞİ KONTROLÜ GEREKEN EKSİKLER</h2>` +
      `<p>Bu alanlar dosyada boş. Rapor bunları <b>uydurmaz</b>; bilirkişi tamamlamalıdır.</p>` +
      `<ul class="temel-check-list">` +
      missing.map((m) => `<li>${esc(m.label)}</li>`).join('') +
      `</ul>`;
  } else {
    out += `<h2>BİLİRKİŞİ KONTROLÜ</h2><p class="temel-ok">Zorunlu alanlar dolu. Yine de raporu teslimden önce gözden geçirin.</p>`;
  }
  if (warnings.length) {
    out +=
      `<h3 class="temel-warn-title">İncelenecek veri eksikleri</h3>` +
      `<ul class="temel-warn-list">` +
      warnings.map((w) => `<li>${esc(w)}</li>`).join('') +
      `</ul>`;
  }
  out += `</section>`;
  return out;
}

function identityHtml(model) {
  const rows = [];
  rows.push([`<b>Görevlendiren merci</b>`, valueCell(model.court, 'merci alanı boş')]);
  rows.push([`<b>Dosya numarası</b>`, valueCell(model.fileNo, 'dosya no alanı boş')]);
  if (model.parties.length) {
    for (const p of model.parties) rows.push([`<b>${esc(p.label)}</b>`, textHtml(p.value)]);
  } else {
    rows.push([`<b>Yargılamanın tarafları</b>`, eksik('taraf alanları boş')]);
  }
  rows.push([`<b>Görevlendirme tarihi</b>`, valueCell(model.assignmentDate, 'görevlendirme tarihi boş')]);
  rows.push([
    `<b>Görevlendirme süresi</b>`,
    model.durationDays
      ? `${esc(model.durationDays)} gün${model.dueDate ? ` · Son teslim: ${esc(model.dueDate)}` : ''}`
      : eksik('süre alanı boş')
  ]);
  return (
    `<section class="temel-section">` +
    `<h2><span class="temel-no">1.</span> KÜNYE</h2>` +
    `<table class="temel-kv"><tbody>` +
    rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('') +
    `</tbody></table>` +
    `</section>`
  );
}

function subjectHtml(model) {
  let out = `<section class="temel-section"><h2><span class="temel-no">2.</span> İNCELEMENİN KONUSU</h2>`;
  out += `<p><b>İnceleme konusu:</b> ${valueCell(model.subject, 'konu alanı boş')}</p>`;
  if (model.caseSubject && model.examinationSubject && model.caseSubject !== model.examinationSubject) {
    out += `<p><b>Dosya konusu:</b> ${textHtml(model.caseSubject)}</p>`;
  }
  if (model.scope) out += `<p><b>Kapsam ve sınırlar:</b> ${textHtml(model.scope)}</p>`;
  out += `</section>`;
  return out;
}

function materialsHtml(model) {
  let out = `<section class="temel-section"><h2><span class="temel-no">3.</span> İNCELENMESİ VE GÖZLEMLENMESİ İSTENEN MADDİ UNSURLAR</h2>`;
  if (model.physicalItems.length) {
    const rows = model.physicalItems.map((it) => [
      esc(it.type),
      esc(it.label || '—'),
      esc(it.code || '—'),
      esc(it.serial || '—'),
      esc(it.seal || '—'),
      esc(it.condition || '—')
    ]);
    out += `<h3>Fizikî materyaller</h3>` + table(['TÜR', 'MARKA / MODEL', 'ETİKET / KOD', 'SERİ NO', 'MÜHÜR', 'DURUM'], rows);
  } else {
    out += `<p class="temel-muted">Fizikî materyal kaydı yok.</p>`;
  }
  if (model.records.length) {
    const anyHash = model.records.some((r) => r.sha256);
    const headers = ['KAYIT', 'SÜRE', 'BİÇİM', 'BOYUT', 'BÖLÜM'];
    if (anyHash) headers.push('SHA-256');
    const rows = model.records.map((r) => {
      const row = [esc(r.name), esc(r.duration || '—'), esc(r.format), esc(r.size || '—'), String(r.segments.length)];
      if (anyHash) row.push(esc(r.sha256 || '—'));
      return row;
    });
    out += `<h3>İncelenen ses kayıtları</h3>` + table(headers, rows);
    if (model.aliasMode) out += `<p class="temel-muted">Kayıt adları KAYIT-01… takma adıyla yazılmıştır; özgün dosya adları delil paketinde ve dosya envanterinde korunur.</p>`;
  } else {
    out += `<p>${eksik('dosyada ses kaydı yok')}</p>`;
  }
  out += `</section>`;
  return out;
}

function methodHtml(model) {
  let out = `<section class="temel-section"><h2><span class="temel-no">4.</span> İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR</h2>`;
  out += model.method
    ? `<p class="temel-text">${textHtml(model.method)}</p>`
    : `<p>${eksik('yöntem alanı boş')}</p>`;
  if (model.limitations) {
    out += `<h3>İncelemenin sınırları</h3><p class="temel-text">${textHtml(model.limitations)}</p>`;
  }
  out += `</section>`;
  return out;
}

function questionsHtml(model) {
  let out = `<section class="temel-section"><h2><span class="temel-no">5.</span> BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR VE CEVAPLAR</h2>`;
  if (!model.questions.length) {
    out += `<p class="temel-muted">Dosyada görevlendirme sorusu kaydı yok.</p></section>`;
    return out;
  }
  for (const q of model.questions) {
    out += `<div class="temel-question"><h3><span class="temel-no">5.${q.index}.</span> ${q.question ? textHtml(q.question) : eksik('soru metni boş')}</h3>`;
    if (q.answer) {
      out += `<p class="temel-text">${textHtml(q.answer)}</p>`;
    } else {
      out += `<p>${eksik(`cevap girilmedi${q.reason ? ` · gerekçe: ${esc(q.reason)}` : ' · gerekçe belirtilmedi'}`)}</p>`;
    }
    if (q.basisNote) out += `<p class="temel-basis"><b>Dayanak:</b> ${textHtml(q.basisNote)}</p>`;
    if (q.evidence.length) {
      out +=
        `<ul class="temel-evidence">` +
        q.evidence
          .map((e) => {
            const bits = [esc(e.record)];
            if (e.range) bits.push(esc(e.range));
            let line = `<li>${bits.join(' · ')}`;
            if (e.text) line += ` — “${textHtml(e.text)}”`;
            if (e.note) line += ` <span class="temel-muted">(${esc(e.note)})</span>`;
            return line + `</li>`;
          })
          .join('') +
        `</ul>`;
    }
    out += `</div>`;
  }
  out += `</section>`;
  return out;
}

function findingsHtml(model) {
  let out = `<section class="temel-section"><h2><span class="temel-no">6.</span> ANALİZ, TESPİT VE DEĞERLENDİRME</h2>`;
  if (!model.records.length) {
    out += `<p>${eksik('deşifre edilecek ses kaydı yok')}</p></section>`;
    return out;
  }
  model.records.forEach((r, i) => {
    out += `<div class="temel-record"><h3><span class="temel-no">6.${i + 1}.</span> ${esc(r.name)} · ${esc(r.duration || 'Süre bilinmiyor')} · ${esc(r.format)} · ${r.segments.length} bölüm</h3>`;
    if (r.sha256) out += `<p class="temel-hash"><b>SHA-256:</b> ${esc(r.sha256)}</p>`;
    if (!r.segments.length) {
      out += `<p>${eksik('bu kayıtta deşifre bölümü yok')}</p>`;
    } else {
      const rows = r.segments.map((s) => [
        s.time ? esc(s.time) : eksik('zaman yok'),
        esc(s.speaker),
        s.text ? textHtml(s.text) : eksik('deşifre metni yok'),
        esc(s.review)
      ]);
      out += table(['ZAMAN', 'KONUŞMACI', 'DEŞİFRE', 'KONTROL'], rows);
    }
    out += `</div>`;
  });
  out += `</section>`;
  return out;
}

function conclusionHtml(model) {
  return (
    `<section class="temel-section"><h2><span class="temel-no">7.</span> GEREKÇELİ SONUÇ</h2>` +
    (model.conclusion ? `<p class="temel-text">${textHtml(model.conclusion)}</p>` : `<p>${eksik('sonuç alanı boş')}</p>`) +
    `</section>`
  );
}

function signatureHtml(model) {
  const rows = [];
  rows.push([`<b>Raporun düzenlenme tarihi</b>`, valueCell(model.reportDate, 'rapor tarihi boş')]);
  rows.push([`<b>Bilirkişinin adı soyadı</b>`, valueCell(model.expert.name, 'ad alanı boş')]);
  rows.push([`<b>Unvanı</b>`, esc(model.expert.title)]);
  rows.push([`<b>Sicil numarası</b>`, valueCell(model.expert.registryNo, 'sicil no alanı boş')]);
  if (model.expert.field) rows.push([`<b>Uzmanlık alanı</b>`, esc(model.expert.field)]);
  if (model.expert.signatureMethod) {
    rows.push([`<b>İmza yöntemi</b>`, model.expert.signatureMethod === 'electronic' ? 'Elektronik imza' : 'Islak imza']);
  }
  rows.push([`<b>İmza</b>`, `<span class="temel-sign-line">................................</span>`]);
  return (
    `<section class="temel-section temel-signature"><h2><span class="temel-no">8.</span> RAPOR TARİHİ VE İMZA</h2>` +
    `<table class="temel-kv"><tbody>` +
    rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('') +
    `</tbody></table>` +
    `<p class="temel-print-note">Bu belge bilirkişi tarafından imzalanmalıdır. Uygulama e-imza üretmez; imza işlemi bilirkişinindir.</p>` +
    `</section>`
  );
}

/** Rapor gövdesi (ekran ve yazdırma aynı HTML'i kullanır). */
export function temelRaporHtml(model) {
  return (
    `<article class="temel-doc" id="temelRaporDoc">` +
    headHtml(model) +
    checksHtml(model) +
    identityHtml(model) +
    subjectHtml(model) +
    materialsHtml(model) +
    methodHtml(model) +
    questionsHtml(model) +
    findingsHtml(model) +
    conclusionHtml(model) +
    signatureHtml(model) +
    `</article>`
  );
}

const PRINT_CSS = `
@page {
  size: A4;
  margin: 18mm 16mm 20mm;
  @bottom-right { content: "Sayfa " counter(page) " / " counter(pages); font: 9pt 'Times New Roman', serif; color: #000; }
}
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #fff; color: #000; }
body { font: 11pt/1.45 'Times New Roman', Times, serif; }
.temel-doc { max-width: none; }
.temel-head { text-align: center; margin: 0 0 12pt; }
.temel-kicker { font-size: 10pt; letter-spacing: 1pt; margin: 0 0 2pt; }
.temel-head h1 { font-size: 15pt; margin: 0 0 3pt; letter-spacing: .5pt; }
.temel-sub { font-size: 9.5pt; margin: 0 0 2pt; }
.temel-sub2 { font-size: 9pt; margin: 0 0 4pt; }
.temel-head-meta { font-size: 9pt; margin: 0; }
.temel-check { border: 1pt solid #000; padding: 7pt 9pt; margin: 0 0 12pt; }
.temel-check h2 { font-size: 11pt; margin: 0 0 4pt; border: 0; padding: 0; }
.temel-check p { margin: 0 0 4pt; font-size: 9.5pt; }
.temel-check-list, .temel-warn-list { margin: 0; padding-left: 16pt; font-size: 9.5pt; }
.temel-warn-title { font-size: 10pt; margin: 7pt 0 3pt; }
.temel-ok { font-weight: bold; }
.temel-section { margin: 0 0 12pt; }
.temel-section h2 { font-size: 12pt; margin: 0 0 6pt; padding-bottom: 2pt; border-bottom: .75pt solid #000; }
.temel-section h3 { font-size: 11pt; margin: 8pt 0 4pt; }
.temel-no { font-weight: bold; }
.temel-text { margin: 0 0 6pt; text-align: justify; white-space: pre-wrap; overflow-wrap: anywhere; }
.temel-muted { font-style: italic; }
.temel-table-wrap { width: 100%; }
.temel-table { width: 100%; border-collapse: collapse; table-layout: fixed; margin: 3pt 0 7pt; font-size: 9.5pt; }
.temel-table th, .temel-table td { border: .5pt solid #000; padding: 3pt 4pt; vertical-align: top; overflow-wrap: anywhere; word-break: break-word; }
.temel-table th { text-align: left; font-weight: bold; background: #f0f0f0; }
.temel-table thead { display: table-header-group; }
.temel-table tr { break-inside: avoid; page-break-inside: avoid; }
.temel-kv { width: 100%; border-collapse: collapse; table-layout: fixed; margin: 0 0 6pt; }
.temel-kv th, .temel-kv td { border: .5pt solid #000; padding: 3pt 4pt; vertical-align: top; text-align: left; overflow-wrap: anywhere; }
.temel-kv th { width: 34%; background: #f0f0f0; font-weight: bold; }
.temel-eksik { border: .75pt solid #000; padding: 0 3pt; font-weight: bold; font-size: 8.5pt; white-space: nowrap; }
.temel-eksik-not { font-size: 8.5pt; font-style: italic; }
.temel-question { margin: 0 0 8pt; break-inside: avoid; }
.temel-question h3 { font-size: 10.5pt; margin: 0 0 3pt; }
.temel-basis { font-size: 9.5pt; margin: 3pt 0; }
.temel-evidence { margin: 3pt 0 0; padding-left: 16pt; font-size: 9pt; }
.temel-record { margin: 0 0 10pt; }
.temel-hash { font-size: 8.5pt; margin: 0 0 3pt; overflow-wrap: anywhere; }
.temel-signature { break-inside: avoid; }
.temel-sign-line { letter-spacing: 1pt; }
.temel-print-note { font-size: 8.5pt; margin: 4pt 0 0; }
`;

/** Yazdırma/PDF için tam HTML belgesi. */
export function temelRaporPrintHtml(model) {
  return (
    `<!doctype html><html lang="tr"><head><meta charset="utf-8">` +
    `<title>Temel Bilirkişi Raporu</title><style>${PRINT_CSS}</style></head>` +
    `<body>${temelRaporHtml(model)}</body></html>`
  );
}
