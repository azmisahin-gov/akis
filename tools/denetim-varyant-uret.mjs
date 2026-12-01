/**
 * DENETİM ÖRNEĞİ VARYANTLARI — 2026/214 E.
 *
 * Ana `case.json` dosyasından beş kenar durum varyantı üretir. Her varyant
 * `varyantlar/<ad>/dava.akis` olarak yazılır; sesler ana klasörden eklenir.
 *
 * Çalıştırma: node tools/denetim-varyant-uret.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeCase } from '../assets/schema.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'sample_data/denetim/2026-214');
const SES = path.join(OUT, 'ses');
const VAR = path.join(OUT, 'varyantlar');
const JSZip = (await import(path.join(ROOT, 'assets/vendor/jszip.min.js'))).default;
const base = JSON.parse(fs.readFileSync(path.join(OUT, 'case.json'), 'utf8'));

const clone = () => JSON.parse(JSON.stringify(base));

async function writeVariant(name, c, readme) {
  const dir = path.join(VAR, name);
  fs.mkdirSync(dir, { recursive: true });
  const norm = normalizeCase(c);
  const zip = new JSZip();
  zip.file('case.json', JSON.stringify({ schema: 'mihenk.project.v1', exportedAt: new Date().toISOString(), case: norm }, null, 2));
  for (const m of norm.materials || []) {
    const p = path.join(SES, m.name);
    if (fs.existsSync(p)) zip.file(`audio/${m.id}_${m.name}`, fs.readFileSync(p));
  }
  fs.writeFileSync(path.join(dir, 'dava.akis'), await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  fs.writeFileSync(path.join(dir, 'README.md'), readme);
  console.log('varyant:', name);
}

// 1) Eksik veri: kayıt/soru/fizikî dosya yok.
{
  const c = clone();
  c.id = 'case-denetim-2026-214-eksik';
  c.name = '2026/214 E. · Eksik veri varyantı';
  c.materials = [];
  c.questions = [];
  c.disks = [];
  c.physicalFile = {};
  c.report.includeEmbedded = false;
  c.report.blocks = [];
  c.report.titles = {};
  await writeVariant('eksik_veri', c, `# Eksik veri varyantı

Amaç: kayıt, soru, disk ve fizikî dosya yokken raporun **boş bölüm çizmediğini**
ve numarada boşluk bırakmadığını görmek.

Beklenen:
- Bulgular “İncelemeye sunulan ses kaydı bulunmamaktadır.” der.
- Cevaplar bölümü hiç çizilmez.
- Dosya envanteri ve muhafaza günlüğü çizilmez.
- Numaralar 1’den başlar, boşluk kalmaz.
- İskelette ilgili satırlarda “veri yok” rozeti görünür.
`);
}

// 2) Eski şema: seviye şeması eski, günlük hash'siz, okuyucu eski.
{
  const c = clone();
  c.id = 'case-denetim-2026-214-eski';
  c.name = '2026/214 E. · Eski şema varyantı';
  c.materials[0].levels = { ...(c.materials[0].levels || {}), schema: 2 };
  c.materials[0].log = (c.materials[0].log || []).map((e) => ({ at: e.at, actor: e.actor, event: e.event, detail: e.detail }));
  c.materials[1].origin.embedded = { ...(c.materials[1].origin.embedded || {}), reader: 0 };
  await writeVariant('eski_sema', c, `# Eski şema varyantı

Amaç: eski seviye şeması, hash’siz günlük ve eski gömülü okuyucu karşısında
raporun **uydurmadığını** göstermek.

Beklenen:
- Eski şemalı seviye ölçümü seviye tablosuna girmez (yeniden ölçüm gerekir).
- Günlük “Eski kayıt (hash yok)” olarak görünür; “doğrulandı” denmez.
- Gömülü bilgi satırı korunur; okuyucu sürümü nedeniyle yeniden okunabilir.
- Üç çıktı aynı metni verir.
`);
}

// 3) Bozuk zincir: bir günlük girdisi kurcalanmış.
{
  const c = clone();
  c.id = 'case-denetim-2026-214-bozuk';
  c.name = '2026/214 E. · Bozuk zincir varyantı';
  if (c.materials[0].log && c.materials[0].log[2]) c.materials[0].log[2].detail = 'KURCALANMIŞ KAYIT';
  await writeVariant('bozuk_zincir', c, `# Bozuk zincir varyantı

Amaç: işlem günlüğü zinciri kurcalandığında raporun bunu **gizlemediğini**
göstermek.

Beklenen:
- Bütünlük tablosunda “ZİNCİR KIRIK” yazar.
- “Doğrulandı” ifadesi bu kayıt için kullanılmaz.
- Diğer kayıtlar etkilenmez; üç çıktı aynı metni verir.
`);
}

// 4) Kurum profili: aynı çekirdek veri, kurum etiketleri.
{
  const c = clone();
  c.id = 'case-denetim-2026-214-kurum';
  c.name = 'KRM-2026/019 · Kurum teknik inceleme örneği';
  c.reportType = 'kurum';
  c.court = 'Örnek Kurum';
  c.fileNo = 'KRM-2026/019';
  c.subject = 'Sözleşme uyuşmazlığı';
  c.examinationSubject = 'Ses kayıtlarının çözümlenmesi ve sözleşme beyanlarının tespiti';
  c.assignmentScope = 'Örnek Kurum’un KRM-2026/019 sayılı talebi kapsamında, teslim edilen ses kayıtlarının çözümlenmesi ve beyanların tespiti ile sınırlıdır.';
  c.letter = { ...(c.letter || {}), addressee: 'ÖRNEK KURUMA', subject: 'Teknik inceleme raporu hk.' };
  await writeVariant('kurum', c, `# Kurum profili varyantı

Amaç: aynı çekirdek verinin mahkeme dışı kurum profilinde doğru etiketlerle
üretildiğini görmek.

Beklenen:
- Belge adı **TEKNİK İNCELEME RAPORU**.
- Merci **KURUM / KURULUŞ**; dosya etiketi **REFERANS NO**.
- Taraflar **TALEP EDEN / İLGİLİ**; görevlendirme **TALEP, İNCELEMENİN KONUSU VE SINIRLARI**.
- Rapor ve üst yazıda **T.C. yok**.
- Aynı 3 kayıt, 19 segment, 5 soru, 2 disk, 4 fizikî materyal korunur.
`);
}

// 5) Bağlanmamış konuşmacı etiketi: S3 kişi kaydına bağlı değil.
{
  const c = clone();
  c.id = 'case-denetim-2026-214-baglanmamis';
  c.name = '2026/214 E. · Bağlanmamış etiket varyantı';
  const seg = (c.materials[1].segments || []).find((s) => s.id === 'm2-s3');
  if (seg) { seg.speaker = 'S3'; seg.speakerId = ''; }
  const sp2 = (c.materials[1].speakers || []).find((x) => x.id === 'm2-sp2');
  if (sp2) sp2.personId = '';
  const q5 = (c.questions || []).find((q) => q.id === 'q5');
  if (q5) { q5.answer = ''; q5.noAnswerReason = 'Dosyada fatura veya hesap dökümü bulunmamaktadır; taraflar yalnız sözlü beyanda bulunmuştur.'; }
  await writeVariant('baglanmamis_etiket', c, `# Bağlanmamış konuşmacı etiketi varyantı

Amaç: deşifrede kullanılan bir konuşmacı etiketinin kişi kaydına bağlanmadığı
durumda raporun **uyardığını** göstermek.

Beklenen:
- Konuşmacılar bölümünde “Deşifrede kullanılan konuşmacı etiketleri kişi
  kaydına bağlanmamış…” uyarısı görünür.
- Bağlı konuşmacılar (K1/K2) tabloda kalır; S3 uydurma kişi olarak eklenmez.
- Üç çıktı aynı metni verir.

Not: Bu varyant kasıtlı bir **etiketleme** senaryosudur; sesin kendisi
değişmemiştir.
`);
}

// 6) Zaman sorunu: m3'te 50 ms çakışma.
{
  const c = clone();
  c.id = 'case-denetim-2026-214-zaman';
  c.name = '2026/214 E. · Zaman sorunu varyantı';
  const s2 = (c.materials[2].segments || []).find((s) => s.id === 'm3-s2');
  if (s2) s2.start = '00:00:03.087';
  await writeVariant('zaman_sorunu', c, `# Zaman sorunu varyantı

Amaç: bölüm sınırları çakıştığında raporun zaman sorununu **gizlemediğini**
göstermek.

Beklenen:
- Sınırlılıklar bölümünde zaman sorunu bildirilir.
- Çakışan zaman kodu (00:00:03.087) raporda görünür.
- Üç çıktı aynı metni verir.
`);
}

fs.writeFileSync(
  path.join(VAR, 'OKUBENI.md'),
  `# VARYANTLAR

| Klasör | Ne sınar |
|---|---|
| \`eksik_veri\` | Boş kayıt/soru/fizikî dosya: boş bölüm çizilmez |
| \`eski_sema\` | Eski seviye şeması, hash'siz günlük, eski okuyucu |
| \`bozuk_zincir\` | Kurcalanmış günlük: “ZİNCİR KIRIK” |
| \`kurum\` | Kurum profili: REFERANS NO, TALEP EDEN/İLGİLİ, T.C. yok |
| \`baglanmamis_etiket\` | Kişi kaydına bağlanmamış konuşmacı etiketi |

Her klasörde \`dava.akis\` ve kısa \`README.md\` vardır. Uygulamada
**Paketten yükle** ile açılır. Bu varyantlar ana örneğin kopyasıdır; yalnız
ilgili kenar durum değiştirilmiştir.
`
);
console.log('varyantlar yazıldı:', VAR);
