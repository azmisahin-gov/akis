/**
 * Temel Bilirkişi Raporu (Deneysel) — saf model testleri.
 *
 * Amaç: ana raporun görünürlük ayarlarından bağımsızlık, 55/1 asgari
 * unsurlarının kapsanması, eksiklerin uydurulmadan işaretlenmesi, deşifre ve
 * zaman bilgisinin aynen korunması, yazdırma belgesinin güvenli üretilmesi.
 *
 * Çalıştırma: node tools/temel-rapor-testi.mjs
 */
import assert from 'node:assert/strict';
import { buildTemelRapor, temelRaporHtml, temelRaporPrintHtml } from '../assets/temel-rapor.js';

let pass = 0;
let fail = 0;
function check(name, fn) {
  try {
    fn();
    pass++;
    console.log(`GEÇTİ  ${name}`);
  } catch (e) {
    fail++;
    console.log(`KALDI  ${name} — ${e.message}`);
  }
}

function richCase() {
  return {
    court: 'Antalya 4. Asliye Hukuk Mahkemesi',
    fileNo: '2026/123 E.',
    subject: 'Ses kaydı incelemesi',
    examinationSubject: 'Ses kaydının metne dönüştürülmesi',
    parties: {
      plaintiff: 'Ali Veli',
      plaintiffCounsel: 'Av. Ayşe Yılmaz',
      defendant: 'Mehmet Demir',
      defendantCounsel: ''
    },
    assignment: {
      date: '2026-12-01',
      durationDays: '30',
      dueDate: '2026-12-31',
      scope: 'Kayıt üzerinde deşifre yapılması.'
    },
    report: {
      date: '2026-12-30',
      methodText: 'Kayıt dinlendi ve bölümlere ayrıldı.',
      limitationsText: 'Arka plan gürültüsü vardır.',
      conclusionText: 'Deşifre tamamlanmıştır.',
      anonRecords: true,
      signatureMethod: 'wet'
    },
    expert: {
      name: 'Uzman Bilirkişi',
      title: 'Bilirkişi',
      registryNo: '12345',
      field: '56.12'
    },
    materials: [
      {
        id: 'm1',
        aliasSeq: 1,
        fileName: 'ses.wav',
        durationSec: 65,
        sizeBytes: 1048576,
        mimeType: 'audio/wav',
        tech: { codec: 'PCM' },
        status: 'ready',
        sha256: 'abc123',
        speakers: [{ id: 's1', code: 'S1', label: 'Kiracı' }],
        segments: [
          {
            id: 'g1',
            start: '00:00:01.000',
            end: '00:00:04.000',
            speakerId: 's1',
            speaker: 'S1',
            text: 'Merhaba dünya',
            review: 'approved'
          }
        ]
      }
    ],
    questions: [
      {
        no: '1',
        question: 'Kayıt kimin?',
        answer: 'Kiracı ve ev sahibi.',
        basisNote: 'B001',
        evidence: [{ materialId: 'm1', segmentId: 'g1', note: '' }]
      }
    ],
    physicalFile: {
      items: [
        { type: 'usb', label: 'SanDisk', code: 'USB-01', serial: 'X1', seal: 'M1', condition: 'Sağlam' }
      ]
    }
  };
}

check('boş dosyada zorunlu eksikler işaretlenir', () => {
  const m = buildTemelRapor({});
  assert.equal(m.missing.length, 12, `eksik=${m.missing.length}`);
  assert.ok(m.missing.some((x) => x.key === 'court'));
  assert.ok(m.missing.some((x) => x.key === 'registryNo'));
  assert.equal(m.records.length, 0);
});

check('dolu dosyada zorunlu eksik kalmaz', () => {
  const m = buildTemelRapor(richCase());
  assert.deepEqual(m.missing, []);
  assert.equal(m.counts.records, 1);
  assert.equal(m.counts.segments, 1);
  assert.equal(m.counts.questions, 1);
});

check('tarih ve süre biçimi', () => {
  const m = buildTemelRapor(richCase());
  assert.equal(m.assignmentDate, '01.12.2026');
  assert.equal(m.reportDate, '30.12.2026');
  assert.equal(m.records[0].duration, '00:01:05');
  assert.equal(m.records[0].size, '1 MB');
});

check('ana rapor görünürlüğünden bağımsız', () => {
  const a = richCase();
  const b = richCase();
  b.report.sections = { identity: false, assignment: false, findings: false, conclusion: false, signature: false };
  b.report.parts = { findings: { transcript: false }, assignment: { subject: false } };
  b.report.archived = { findings: true, conclusion: true, signature: true };
  b.report.columns = { segments: { text: false, time: false } };
  const ma = buildTemelRapor(a);
  const mb = buildTemelRapor(b);
  delete ma.generatedAt;
  delete mb.generatedAt;
  assert.deepEqual(ma, mb);
});

check('deşifre metni ve zamanı aynen korunur', () => {
  const m = buildTemelRapor(richCase());
  const s = m.records[0].segments[0];
  assert.equal(s.text, 'Merhaba dünya');
  assert.equal(s.time, '00:00:01.000 – 00:00:04.000');
  assert.equal(s.review, 'Onaylandı');
  const html = temelRaporHtml(m);
  assert.ok(html.includes('Merhaba dünya'));
  assert.ok(html.includes('00:00:01.000 – 00:00:04.000'));
});

check('eksik yöntem ve sonuç uydurulmaz', () => {
  const c = richCase();
  c.report.methodText = '';
  c.report.conclusionText = '';
  const m = buildTemelRapor(c);
  const html = temelRaporHtml(m);
  assert.equal(m.method, '');
  assert.equal(m.conclusion, '');
  assert.ok(html.includes('yöntem alanı boş'));
  assert.ok(html.includes('sonuç alanı boş'));
  assert.ok(html.includes('EKSİK'));
});

check('cevapsız soru gerekçesiyle görünür', () => {
  const c = richCase();
  c.questions[0].answer = '';
  c.questions[0].noAnswerReason = 'Kayıt çözümlenemedi.';
  const m = buildTemelRapor(c);
  const html = temelRaporHtml(m);
  assert.ok(m.missing.some((x) => x.key === 'q:1'));
  assert.ok(html.includes('cevap girilmedi'));
  assert.ok(html.includes('Kayıt çözümlenemedi.'));
  assert.ok(!html.includes('henüz girilmemiştir'));
});

check('HTML kaçışı: metin etiketi çalıştırmaz', () => {
  const c = richCase();
  c.materials[0].segments[0].text = '<script>alert(1)</script>';
  const html = temelRaporHtml(buildTemelRapor(c));
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!html.includes('<script>alert(1)</script>'));
});

check('kayıt takma adı ve özgün ad', () => {
  const a = buildTemelRapor(richCase());
  assert.equal(a.records[0].name, 'KAYIT-01');
  const c = richCase();
  c.report.anonRecords = false;
  const b = buildTemelRapor(c);
  assert.equal(b.records[0].name, 'ses.wav');
});

check('fizikî materyaller ve SHA-256 görünür', () => {
  const html = temelRaporHtml(buildTemelRapor(richCase()));
  assert.ok(html.includes('USB-01'));
  assert.ok(html.includes('SanDisk'));
  assert.ok(html.includes('SHA-256'));
  assert.ok(html.includes('abc123'));
});

check('sınırlılık ve sonuç aynı sayıları uyarır', () => {
  const c = richCase();
  c.report.limitationsText = '20 bölümde söylenenler anlaşılamamıştır; 24 bölümde konuşma yoktur.';
  c.report.conclusionText = '20 bölümde anlaşılamayan bölüm vardır; 24 bölümde konuşma yoktur.';
  const m = buildTemelRapor(c);
  assert.ok(m.warnings.some((w) => /20/.test(w) && /24/.test(w)));
});

check('yazdırma belgesi A4 ve güvenli', () => {
  const doc = temelRaporPrintHtml(buildTemelRapor(richCase()));
  assert.ok(doc.startsWith('<!doctype html>'));
  assert.ok(doc.includes('@page'));
  assert.ok(doc.includes('<title>Temel Bilirkişi Raporu</title>'));
  assert.ok(doc.includes('KÜNYE'));
  assert.ok(!doc.includes('<script'));
});

check('boş dosyada bölüm başlıkları yine çizilir', () => {
  const html = temelRaporHtml(buildTemelRapor({}));
  for (const h of [
    'KÜNYE',
    'İNCELEMENİN KONUSU',
    'MADDİ UNSURLAR',
    'İNCELEME YÖNTEMİ',
    'SORULAR VE CEVAPLAR',
    'ANALİZ, TESPİT VE DEĞERLENDİRME',
    'GEREKÇELİ SONUÇ',
    'RAPOR TARİHİ VE İMZA'
  ]) {
    assert.ok(html.includes(h), h);
  }
});

console.log(`\n== Sonuç: ${pass} geçti, ${fail} kaldı ==`);
process.exit(fail ? 1 : 0);
