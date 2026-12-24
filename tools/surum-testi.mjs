/**
 * Sürüm tutarlılık kontrolü.
 *
 * Depo kuralı (AGENTS.md): sürüm numarası tek kaynaktan gelir
 * (`assets/app.js` → `APP_VERSION`) ve her güncellemede şu üç yer birlikte
 * artırılır:
 *   1. `assets/app.js` → APP_VERSION
 *   2. `CHANGELOG.md` → yeni "## vX.Y" başlığı
 *   3. `docs/YOL_HARITASI.md` → ilgili sürüm başlığı
 * Ayrıca `index.html` içindeki `?v=` önbellek parametreleri güncellenir.
 *
 * Bu betik, sürüm numarası bir yerde artırılıp başka yerde unutulduğunda
 * (v2.32–v2.48 arasında olduğu gibi) sessiz kaymayı yakalar.
 *
 * Çalıştırma:  node tools/surum-testi.mjs
 * Çıkış kodu 0 = tutarlı, 1 = sapma var.
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REPORT_SECTION_DEFS } from '../assets/schema.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

let failures = 0;
function check(label, ok, detail = '') {
  if (!ok) failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${detail ? '  → ' + detail : ''}`);
}

console.log('== Sürüm tutarlılık kontrolü ==\n');

// 1) Tek kaynak: APP_VERSION
const appJs = read('assets/app.js');
const versionMatch = appJs.match(/const APP_VERSION = '([^']+)'/);
check('APP_VERSION bulundu', !!versionMatch);
const version = versionMatch ? versionMatch[1] : '';
console.log(`Sürüm: v${version}\n`);

// 2) Arayüz etiketi APP_VERSION'dan yazılmalı; index.html yalnız başlangıç
//    metni taşır ve orada güncel sürüm yazılı olmamalı (yoksa etiket eskir).
const indexHtml = read('index.html');
const staticLabel = indexHtml.match(/id="appVersion"[^>]*>([^<]*)</);
check(
  'index.html sürüm etiketi sabit güncel değer taşımıyor',
  !staticLabel || !new RegExp(`v${version.replace(/\./g, '\\.')}(?!\\d)`).test(staticLabel[1] || ''),
  staticLabel ? `başlangıç metni: "${staticLabel[1].trim()}"` : ''
);

// 2b) KRİTİK (v2.117): app.js içindeki `import './schema.js'` SÜRÜMSÜZ olamaz.
// NEDEN: v2.116'da canlı site AÇILMADI —
//   Uncaught SyntaxError: The requested module './schema.js' does not provide
//   an export named 'AMBIGUOUS_REVIEW'
// Sebep: index.html `app.js?v=2.116` yükler ama app.js içindeki import
// `from './schema.js'` SÜRÜMSÜZDÜ. `?v=` yalnız script etiketini kırar;
// iç import'u KIRMAZ. GitHub Pages `cache-control: max-age=600` verdiği için
// tarayıcı ESKİ schema.js'i kullandı → yeni export bulunamadı.
// KURAL: modül import'ları `?v=${APP_VERSION}` taşır (ya da hiç ?v= yoksa
// schema.js'in önbelleklenmesi engellenmelidir). Test bunu ZORUNLU kılar.
const appSrc = read('assets/app.js');
const importMatch = appSrc.match(/from\s+'\.\/schema\.js([^']*)'/);
check('app.js schema.js import satırı bulundu', !!importMatch, importMatch ? importMatch[0] : 'bulunamadı');
if (importMatch) {
  const q = importMatch[1];
  check(
    'schema.js import SÜRÜMLÜ (?v=) — önbellek uyuşmazlığı olmaz',
    /^\?v=[0-9.]+$/.test(q),
    q ? `import "${q}"` : 'sürüm parametresi YOK (canlı site açılmaz)'
  );
  if (/^\?v=/.test(q)) {
    check('schema.js import sürümü APP_VERSION ile aynı', q === `?v=${version}`, `import "${q}" · APP_VERSION=${version}`);
  }
}
// 2b-2) report-model.js import'u da SÜRÜMLÜ olmalı (v2.227). ?v= verilen bir
// modülün tüm import zinciri sürümlenmelidir; aksi hâlde tarayıcı karışık
// sürüm yükler (v2.117 dersi).
const modelMatch = appSrc.match(/from\s+'\.\/report-model\.js([^']*)'/);
check('app.js report-model.js import satırı bulundu', !!modelMatch, modelMatch ? modelMatch[0] : 'bulunamadı');
if (modelMatch) {
  const q = modelMatch[1];
  check('report-model.js import SÜRÜMLÜ (?v=)', /^\?v=[0-9.]+$/.test(q), q ? `import "${q}"` : 'sürüm parametresi YOK');
  if (/^\?v=/.test(q)) {
    check('report-model.js import sürümü APP_VERSION ile aynı', q === `?v=${version}`, `import "${q}" · APP_VERSION=${version}`);
  }
}
// 2b-3) help-content.js import'u da SÜRÜMLÜ olmalı (v2.408).
const helpMatch = appSrc.match(/from\s+'\.\/help-content\.js([^']*)'/);
check('app.js help-content.js import satırı bulundu', !!helpMatch, helpMatch ? helpMatch[0] : 'bulunamadı');
if (helpMatch) {
  const q = helpMatch[1];
  check('help-content.js import SÜRÜMLÜ (?v=)', /^\?v=[0-9.]+$/.test(q), q ? `import "${q}"` : 'sürüm parametresi YOK');
  if (/^\?v=/.test(q)) {
    check('help-content.js import sürümü APP_VERSION ile aynı', q === `?v=${version}`, `import "${q}" · APP_VERSION=${version}`);
  }
}
// 2b-4) v2.500 — görünüm ve komut kaydı modülleri de sürümlenir.
for (const mod of ['views.js', 'commands.js', 'storage/index.js', 'platform/index.js', 'icons.js', 'local-assistant.js', 'assistant-tasks.js', 'context-menu.js', 'tab-guard.js']) {
  const re = new RegExp(`from\\s+'\\./${mod.replace('.', '\\.')}([^']*)'`);
  const m = appSrc.match(re);
  check(`app.js ${mod} import satırı bulundu`, !!m, m ? m[0] : 'bulunamadı');
  if (m) {
    const q = m[1];
    check(`${mod} import SÜRÜMLÜ (?v=)`, /^\?v=[0-9.]+$/.test(q), q ? `import "${q}"` : 'sürüm parametresi YOK');
    if (/^\?v=/.test(q)) {
      check(`${mod} import sürümü APP_VERSION ile aynı`, q === `?v=${version}`, `import "${q}" · APP_VERSION=${version}`);
    }
  }
}

// 2b-5) v2.540 — service worker ve manifest sürümle birlikte artar.
const swSrc = read('service-worker.js');
const swVersion = (swSrc.match(/const VERSION = '([^']+)'/) || [])[1];
check('service-worker.js VERSION bulundu', !!swVersion, swVersion || 'yok');
check('service-worker VERSION = APP_VERSION', swVersion === version, `SW=${swVersion} · APP=${version}`);
check('service-worker önbelleği sürümden türetilir', /const CACHE = `akis-\$\{VERSION\}`/.test(swSrc));
// v2.825 — Model dosyaları `transformers-cache` içinde tutulur. SW activate
// yalnız eski AKİS kabuk cache'lerini silmeli; hepsini silerse her sürümde
// model yeniden indirilir.
check(
  'service worker yalnız eski akis-* cache siler (model önbelleği korunur)',
  /keys\.filter\(\(k\) => k\.startsWith\('akis-'\) && k !== CACHE\)/.test(swSrc)
);
try {
  const manifest = JSON.parse(read('manifest.json'));
  check('manifest adı var', !!manifest.name && !!manifest.short_name, manifest.short_name || '');
  check('manifest start_url göreli', manifest.start_url === './index.html', manifest.start_url || '');
  const sizes = (manifest.icons || []).map((i) => i.sizes);
  check('manifest 192/512 ikon taşır', sizes.includes('192x192') && sizes.includes('512x512'), sizes.join(','));
} catch (e) {
  check('manifest.json okunur', false, e.message);
}
check('index.html manifest bağlar', /rel="manifest"/.test(indexHtml));

// 2c) KENDİ KENDİNE GÜNCELLEME (v2.118): version.json + bootstrap.
// NEDEN: GitHub Pages HER dosyaya `cache-control: max-age=600` verir —
// `index.html` dâhil. Push sonrası kullanıcı 10 dk ESKİ index.html görür;
// o dosyadaki `?v=` de eski kalır. Kullanıcıya "Ctrl+Shift+R bas" dedirtmek
// ölçeklenmez (çok kullanıcı var). Çözüm: sayfa kendi sürümünü periyodik
// olarak `version.json` ile karşılaştırır ve gerekirse KENDİSİ yenilenir.
const versionJsonPath = path.join(ROOT, 'version.json');
check('version.json var', fs.existsSync(versionJsonPath));
if (fs.existsSync(versionJsonPath)) {
  let vj = null;
  try {
    vj = JSON.parse(fs.readFileSync(versionJsonPath, 'utf8'));
  } catch (e) {}
  check('version.json geçerli JSON', !!vj, vj ? '' : 'okunamadı');
  check('version.json sürümü APP_VERSION ile aynı', vj && String(vj.version) === version, vj ? `version.json=${vj.version} · APP_VERSION=${version}` : '');
}
// index.html bootstrap: RUNNING sabiti + version.json okuma + yenileme
check(
  'index.html güncelleme denetimi taşıyor (version.json)',
  /version\.json/.test(indexHtml)
);
check(
  'index.html bootstrap sürümü APP_VERSION ile aynı',
  new RegExp(`var RUNNING = '${version.replace(/\./g, '\\.')}'`).test(indexHtml),
  ''
);
check(
  'index.html yenileme önbelleği kırıyor (location.replace + ?t=)',
  /location\.replace/.test(indexHtml) && /set\(\s*'t'/.test(indexHtml)
);
// app.js: güvenli yenileme kancası (yazarken/çözümlerken yenileme YOK)
check(
  'app.js güvenli yenileme kancası tanımlıyor (__akisIdle)',
  /__akisIdle\s*=/.test(appSrc)
);

// 3) Önbellek parametreleri güncel sürümü göstermeli.
const cacheParams = [...indexHtml.matchAll(/assets\/(app\.js|app\.css|tokens\.css|reading-layer\.css|review-layer\.css|shell\.css)\?v=([0-9.]+)/g)];
check('index.html içinde altı ?v= parametresi var', cacheParams.length === 6, `${cacheParams.length} bulundu`);
for (const [, file, v] of cacheParams) {
  check(`${file} ?v= güncel sürümle aynı`, v === version, `?v=${v} · APP_VERSION=${version}`);
}

// 4) CHANGELOG: "Güncel sürüm" satırı ve en yeni sürüm başlığı.
const changelog = read('CHANGELOG.md');
const clCurrent = changelog.match(/\*\*Güncel sürüm: v([0-9.]+?)\W*\*\*/);
check('CHANGELOG "Güncel sürüm" satırı var', !!clCurrent);
if (clCurrent) check('CHANGELOG güncel sürüm = APP_VERSION', clCurrent[1] === version, `v${clCurrent[1]}`);
const clHeading = new RegExp(`^## v${version.replace(/\./g, '\\.')}(?!\\d)`, 'm').test(changelog);
check(`CHANGELOG "## v${version}" başlığı var`, clHeading);
// Sürüm bölümü gerçekten anlatılmalı: başlık altında en az bir madde olmalı.
const clSection = changelog.split(/^## /m).find((b) => b.startsWith(`v${version}`));
check(
  `CHANGELOG v${version} bölümü içerik taşıyor`,
  !!clSection && /[-*]\s/.test(clSection),
  clSection ? `${clSection.split('\n').length} satır` : 'bölüm yok'
);

// 4b) DEVIR_NOTU kanonik tablo başlıkları ŞEMA ile aynı olmalı (v2.440).
{
  const devir = read('docs/DEVIR_NOTU.md');
  const rows = [...devir.matchAll(/^\| \d+ \| `([^`]+)` \| ([^|]+?) \|/gm)].map((m) => [m[1], m[2].trim()]);
  check('DEVIR_NOTU kanonik tablo 27 satır', rows.length === REPORT_SECTION_DEFS.length, `${rows.length}/${REPORT_SECTION_DEFS.length}`);
  const byKey = Object.fromEntries(REPORT_SECTION_DEFS.map((d) => [d.key, d.title]));
  const bad = rows.filter(([k, t]) => byKey[k] && byKey[k] !== t);
  check('DEVIR_NOTU başlıkları şema ile aynı', bad.length === 0, bad.map(([k, t]) => `${k}: "${t}" ≠ "${byKey[k]}"`).join(' · '));
}

// 5) Yol haritası: güncel sürüm satırı ve ilgili başlık.
const roadmap = read('docs/YOL_HARITASI.md');
const rmCurrent = roadmap.match(/\*\*Güncel sürüm: v([0-9.]+?)\W*\*\*/);
check('YOL_HARITASI "Güncel sürüm" satırı var', !!rmCurrent);
if (rmCurrent) check('YOL_HARITASI güncel sürüm = APP_VERSION', rmCurrent[1] === version, `v${rmCurrent[1]}`);
const minor = version.split('.').slice(0, 2).join('.');
check(
  `YOL_HARITASI v${minor} başlığını anıyor`,
  new RegExp(`v${minor.replace(/\./g, '\\.')}(?!\\d)`).test(roadmap)
);

// 6) README, OZELLIKLER ve AGENTS da aynı sürümü göstermeli.
for (const [file, re] of [
  ['README.md', /\*\*Sürüm:\*\* v([0-9.]+)/],
  ['docs/OZELLIKLER.md', /\(v([0-9.]+) — mevcut durum\)/],
  ['AGENTS.md', /\*\*Güncel sürüm: v([0-9.]+?)\W*\*\*/]
]) {
  const m = read(file).match(re);
  check(`${file} güncel sürümü gösteriyor`, !!m && m[1] === version, m ? `v${m[1]}` : 'eşleşme yok');
}

// 7) BELGE KAPSAMI: son sürümlerin özellikleri OZELLIKLER.md'de anılmalı.
// Kullanıcı: "Bugüne kadar yaptığımız her şeyi not alıyor muyuz? İki gün sonra
// unutmayalım, tasarımı değiştirdiğimizde kaybolmasın." Bu kontrol, yeni bir
// özellik belgeye yazılmadan sürüm çıkmasını engeller.
const ozellikler = read('docs/OZELLIKLER.md');
const REQUIRED_TOPICS = [
  ['geri alma', /geri al|Ctrl\+Z/i],
  ['bölme', /böl|✂/i],
  ['aralık çözümleme', /aralığı çözümle|yeniden çözümle/i],
  ['depolama / IndexedDB', /IndexedDB|depolama/i],
  ['metin geçmişi', /metin geçmişi|geçmiş \(N\)/i],
  ['dalga etkileşimi', /Shift\+sürükle|tekerlek/i],
  ['model seçimi', /model seçimi|akis\.model/i],
  // v2.78–v2.81 özellikleri. Bu satırlar olmadan yeni özellik belgeden
  // sessizce düşebilir; kullanıcının asıl kaygısı buydu.
  ['A–B dinleme döngüsü', /A–B dinleme döngüsü|🔁 Döngü/],
  ['dinlerken sınır bozulmaz', /Alt\+tıkla/],
  ['konuşmacı standardı (S1)', /S1, S2|standart konuşmacı kodu/i],
  ['hızlı onaya uygun', /Hızlı onaya uygun/i],
  ['toplu onay', /toplu onay|hızlı onayla/i],
  ['çözümleme profili', /Çözümleme profilleri|Çözümleme profili/i],
  ['profilin sınırı', /şive tanıma[\s\S]{0,200}yapmaz|kaynak ayrıştırma[\s\S]{0,120}yapmaz/i],
  ['gözlem işaretleri (telefon/sessizlik)', /telefon görüşmesi[\s\S]{0,300}sessizlik \(konuşma yok\)|sessizlik \(konuşma yok\)[\s\S]{0,300}telefon görüşmesi/i],
  ['sınıflandırma/rol tek kaynak', /Sınıflandırma\/rol seçenekleri tek kaynaktan|sınıflandırma ve rol etiketleri[\s\S]{0,100}tek kaynak/i],
  ['dosyalar arası konuşmacı', /Dosyalar arası konuşmacı kaydı|Dosyalar arası kişi/i],
  ['delil paketi', /Delil paketi|delil\.json/i],
  // v2.330 — fizikî dosya teslim ve iade.
  ['fizikî dosya teslim/iade', /Fizikî dosya teslim ve iade/],
  // v2.331 — belge paketi UDF + DOCX.
  ['belge paketi UDF + DOCX', /UDF \+ DOCX|UDF ve DOCX/],
  // v2.339 — teslim kontrol listesi (EK-5).
  ['teslim kontrol listesi (EK-5)', /Teslim kontrol listesi \(EK-5|TESLİM KONTROLÜ/],
  // v2.341 — tarafsızlık beyanı (56.12 hâl beyanı).
  ['tarafsızlık beyanı', /Tarafsızlığı etkileyebilecek hâl beyanı|TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI/],
  // v2.342 — kullanıcı varsayılan metinleri.
  ['varsayılan metinler', /Kendi varsayılan metinlerim|Varsayılan metinler \(v2\.342\)/],
  // v2.343 — kayıtlı metinler (tek tıkla ekle).
  ['kayıtlı metinler', /Kayıtlı metinlerim/],
  // v2.383 — okuma metni durumu + kısa kayıt adı.
  ['okuma metni kontrol durumu', /Okuma metninde kontrol durumu görünür|readingStatusLabel/],
  ['kısa kayıt adı', /Kayıt 1[\s\S]{0,160}(KAYIT NUMARALARI|speakerRecordLegend)/],
  // v2.384 — belge akışı: kısa bölümler akar, tablo notu tabloyla kalır.
  ['belge akışı', /Belge akışı|keepLines|tek paragraf kalan sayfa/i],
  // v2.385 — her kayıt yeni sayfa + DOCX XML güvenliği.
  ['kayıt yeni sayfa / XML güvenliği', /Her kayıt yeni sayfadan|XML güvenliği|xesc/i],
  // v2.386 — kurumsal belge tasarımı (üst/alt bilgi, künye, tablo teması).
  ['kurumsal belge tasarımı', /Kurumsal belge tasarımı|İki sütunlu sade|Nötr gri/],
  // v2.387 — üst yazı sıfırdan: A4 kâğıt + çekmece, kendi yazdırma ayarı.
  ['üst yazı yeniden yapım', /Üst yazı yeniden yapıldı|Üst yazı sıfırdan|A4 kâğıt.*çekmece/i],
  // v2.389 — bölüm arşivi (listeden çıkar, geri alınabilir).
  ['bölüm arşivi', /Bölüm arşivi|Arşiv \(N\)|arşive al/i],
  // v2.391 — bilirkişi unvanı ayrı alan.
  ['bilirkişi unvanı', /Bilirkişi unvanı|BİLİRKİŞİ UNVANI|Unvan/i],
  // v2.402 — zarf açma + maddi unsurlar metin ağacı.
  ['zarf açma / maddi unsurlar ağacı', /Zarf açma|maddi unsurlar ağacı/i],
  // v2.403 — terminoloji ve dil birliği.
  ['terminoloji/dil birliği', /Deşifre|SÜRE \(dk:sn\)|İLK DUYULMA/],
  // v2.404 — otomatik anlatım taslakları.
  ['otomatik anlatım taslakları', /Taslak oluştur|otomatik anlatım|Ölçülen verilerden/],
  // v2.405 — belgeler ve teslim.
  ['belgeler ve teslim', /Belgeler ve UYAP alındısı|MANIFEST\.sha256|✓ tamam/],
  // v2.406 — gizlilik ve çıktı kimliği.
  ['gizlilik/çıktı kimliği', /KAYIT-01|PDF başlığı|ASCII dosya/],
  // v2.868 — gizli kopya (paylaşım gizliliği).
  ['gizli kopya', /Gizli kopya[\s\S]{0,300}(maskele|kişisel veri)/i],
  // v2.416 — metin düzeltmelerinden sonra iç kontrol.
  ['doğrulama özeti', /Doğrulama özeti|DOĞRULAMA ÖZETİ/],
  // v2.417 — çözümleme sonrası otomatik hazırlık.
  ['otomatik hazırlık', /Otomatik ölçüm|Çözümleme sonrası hazırlık/],
  // v2.486 — bilirkişi süreç haritası (ayrı görünüm).
  ['süreç haritası', /Bilirkişi süreç haritası|Süreç haritası/i],
  // v2.488 — arşivli dosya çalışma dosyası olamaz.
  ['arşivli dosya aktif olmaz', /Arşivli dosya çalışma dosyası olamaz|arşivli dosya aktif/i],
  // v2.489 — edinim paketi ilerlemesi.
  ['edinim paketi ilerlemesi', /Edinim paketi ilerlemesi/i],
  // v2.490 — kapsam ve sınırlılık.
  ['kapsam ve sınırlılık', /Kapsam ve sınırlılık|Kapsam ve sınırlar/i],
  // v2.491 — kapsam yazıları.
  ['kapsam yazıları', /Kapsam yazıları|Kapsam netleştirme talebi/i],
  // v2.492 — risk ve mevzuat izi.
  ['risk ve mevzuat', /48\/62|SEGBİS|disiplin/i],
  // v2.493 — kapsam yazısı önizleme ve kayıt.
  ['kapsam yazısı önizleme/kayıt', /Kapsam yazısı (önizleme|kaydı)|Önizle/i],
  // v2.494 — ön envanter / tespit tutanağı.
  ['ön envanter/tespit', /Ön envanter|tespit tutanağı/i],
  // v2.500 — görünüm ve komut kaydı.
  ['görünüm/komut kaydı', /Görünüm ve komut kaydı|assets\/views\.js|assets\/commands\.js/i],
  // v2.501 — tek Dosya menüsü.
  ['tek Dosya menüsü', /Tek Dosya menüsü|fileMenu|Dosya ▾/i],
  // v2.502 — Dosya formu sayfada.
  ['Dosya formu sayfada', /Dosya formu|caseFormTemplate|caseForm|Dosya sayfası/i]
];
for (const [label, rx] of REQUIRED_TOPICS) {
  check(`OZELLIKLER.md '${label}' konusunu anıyor`, rx.test(ozellikler));
}

// 8) YARDIM EKRANI: kullanıcının sık sorduğu konular yardımda olmalı.
// v2.408: içerik index.html'den `assets/help-content.js` modülüne taşındı.
// Yardım yalnız GÜNCEL davranışı anlatır; sürüm notları docs/ARSIV/... ve
// CHANGELOG'dadır. Bu yüzden başlıklarda `(vX.Y)` etiketi ARANMAZ.
const helpHtml = read('assets/help-content.js');
const HELP_TOPICS = [
  ['geri alma / Ctrl+Z', /Ctrl\+Z/],
  ['bölme', /Bölme ve geri alma/],
  ['dalga kullanımı', /Shift\+sürükle/],
  ['ekip çalışması', /Ekip çalışması/],
  // v2.78–v2.81 yardım bölümleri.
  ['A–B döngüsü', /A–B döngüsü/],
  ['konuşmacı standardı', /Konuşmacı standardı/],
  ['toplu onay', /toplu onay/],
  ['çözümleme profili', /Çözümleme profili/],
  ['gözlem işaretleri', /Gözlem işaretleri/],
  ['dosyalar arası kişiler', /Dosyalar arası kişiler/],
  ['delil paketi', /Delil paketi \(Tier 1\)/],
  ['ses gömme ölçümü', /Ses gömme ölçümü/],
  ['hızlı etiket sözlüğü', /Hızlı etiketler \(metne ekleme\)/],
  ['duyulmuyor/anlaşılmaz ayrımı', /\[duyulmuyor\]/],
  ['dosya sayfası', /Dosya sayfası/],
  ['rapor no ve belge kimliği', /Rapor no ve belge kimliği/],
  // v2.330 — fizikî dosya teslim ve iade.
  ['fizikî dosya teslim/iade', /Fizikî dosya teslim ve iade/],
  // v2.402 — zarf açma ve maddi unsurlar.
  ['zarf açma ve maddi unsurlar', /Zarf açma ve maddi unsurlar/],
  // v2.403 — terminoloji ve dil birliği.
  ['terminoloji ve dil birliği', /Terminoloji ve dil birliği/],
  // v2.404 — otomatik anlatım taslakları.
  ['otomatik anlatım taslakları', /Otomatik anlatım taslakları/],
  // v2.405 — belgeler ve teslim.
  ['belgeler ve teslim', /Belgeler ve teslim/],
  // v2.406 — gizlilik ve çıktı kimliği.
  ['gizlilik ve çıktı kimliği', /Gizlilik ve çıktı kimliği/],
  // v2.416 — doğrulama özeti.
  ['doğrulama özeti', /Doğrulama özeti/],
  // v2.417 — otomatik hazırlık.
  ['otomatik hazırlık', /Çözümleme sonrası otomatik hazırlık/],
  // v2.490 — kapsam ve sınırlar.
  ['kapsam ve sınırlar', /Kapsam ve sınırlar \(56\.12\)/],
  // v2.491 — kapsam yazıları.
  ['kapsam yazıları', /Kapsam yazıları/],
  // v2.492 — disiplin riski ve SEGBİS.
  ['disiplin riski', /48\/62|disiplin yaptırımı/],
  ['SEGBİS', /SEGBİS/],
  // v2.493 — kapsam yazısı önizleme.
  ['kapsam yazısı önizleme', /Önizle/],
  // v2.494 — ön envanter / tespit tutanağı.
  ['ön envanter/tespit', /Ön envanter/]
];
for (const [label, rx] of HELP_TOPICS) {
  check(`Yardım ekranı '${label}' konusunu anıyor`, rx.test(helpHtml));
}
// Yardım ekranı nöbetçisi (v2.408): tarihçe geri sızmasın, dosya şişmesin.
check('yardım ekranı "Son değişiklikler" taşımaz', !/Son değişiklikler/.test(helpHtml));
check('yardım ekranı sürüm etiketi taşımaz', !/\(v2\.\d+\)/.test(helpHtml));
check('yardım ekranı bölüm sayısı sınırlı (<=55)', (helpHtml.match(/<h3/g) || []).length <= 55, String((helpHtml.match(/<h3/g) || []).length));
check('yardım ekranı boyutu sınırlı (<=100 KB)', Buffer.byteLength(helpHtml, 'utf8') <= 100000, String(Buffer.byteLength(helpHtml, 'utf8')));
// v2.714 — Yardım metninde yinelenen uzun cümle olmaz. Metin kısaltılırken
// bir paragraf iki kez yapıştırılmıştı ("Önerilen sıra…" / "Otomatik geçiş…").
const helpSentences = helpHtml
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .split(/(?<=[.!?])\s+/)
  .map((s) => s.trim())
  .filter((s) => s.length >= 60);
const helpSeen = new Set();
let helpDup = '';
for (const sentence of helpSentences) {
  if (helpSeen.has(sentence)) {
    helpDup = sentence;
    break;
  }
  helpSeen.add(sentence);
}
check('yardım metninde yinelenen uzun cümle yok', !helpDup, helpDup.slice(0, 90));

// 9) ARAYÜZ KİMLİK EŞLEŞMESİ: JS'in aradığı kimlik HTML'de olmalı.
// v2.75–v2.81'de `renderUndoState` #undoState arıyordu ama düğmenin kimliği
// #undoBtn idi. Sayaç hiç yazılmadı, düğme hep devre dışı kaldı; "Ctrl+Z ile
// geri alınır" vaadi arayüzde çalışmıyordu. Testler sahte DOM kullandığı için
// bunu yakalayamıyordu. Bu kontrol, JS'in zorunlu kimliklerinin HTML'de
// bulunduğunu denetler.
const REQUIRED_IDS = [
  ['geri alma düğmesi', 'undoBtn'],
  ['sürüm etiketi', 'appVersion'],
  ['model seçici', 'modelSelect'],
  ['çözümleme profili seçici', 'asrProfileSelect'],
  ['ayarlar çekmecesi', 'settingsDrawer'],
  ['dosya formu', 'caseForm'],
  ['yardım penceresi', 'helpDialog'],
  ['delil paketi penceresi', 'delilResultDialog'],
  ['delil paketi düğmesi', 'importDelilBtn'],
  ['rapor çalışma alanı', 'reportWorkspace'],
  ['rapor revizyon kartı', 'reportRevisions'],
  ['A4 sayfa sayacı', 'reportPageCount'],
  ['rapor kontrol düğmesi', 'reportModeBtn'],
  ['rapor bölüm arama', 'reportSectionSearch'],
  ['rapor yalnız açık', 'reportOnlyOpen'],
  ['rapor kategori çipleri', 'reportSectionCats'],
  ['durum çubuğu bölüm sayacı', 'sbSegmentsWrap'],
  ['bölüm düzenleyici', 'reportSectionEditor'],
  ['bölüm düzenleyici alanları', 'reportSectionEditorFields'],
  ['sayfa penceresi', 'reportPageWindow'],
  ['sayfa gezinme', 'reportPageNav'],
  ['sürekli mod anahtarı', 'reportContinuousToggle'],
  ['rapor alanları paneli', 'reportColumnsBox'],
  ['rapor alanları listesi', 'reportColumnsFields'],
  ['rapor ayar sekmeleri', 'reportSideTabs'],
  ['dar ekran iskelet düğmesi', 'reportOutlineBtn'],
  ['rapor ayarları düğmesi', 'reportSettingsBtn'],
  ['rapor ayarları kapatma', 'closeReportSettings'],
  ['rapor çekmece karartması', 'reportDrawerBackdrop'],
  ['rapor profili penceresi', 'profileDialog'],
  ['rapor profili adı', 'profileName'],
  // v2.394 — çoklu bölüm eki: grup adı + bölüm seçimi.
  ['bölüm eki penceresi', 'annexGroupDialog'],
  ['bölüm eki grup adı', 'annexGroupName'],
  ['bölüm eki bölüm seçimi', 'annexGroupSections'],
  ['bölüm eki oluştur', 'annexGroupOk'],
  // v2.312 — teslim tarihi zekâsı (JS bu kimlikleri arıyor; yoksa sessiz boş).
  ['dashboard teslim paneli', 'deliveryPanel'],
  ['durum çubuğu teslim göstergesi', 'sbDue'],
  ['rayda dosya girişi', 'navCase'],
  ['son teslim hesapla düğmesi', 'dueDateAutoBtn'],
  ['son teslim ipucu', 'dueDateHint'],
  ['rapor ekranı teslim çipi', 'reportDueChip'],
  // v2.319 — görünür sürüm + tek tık yenile.
  ['sürüm yenile düğmesi', 'reloadVersionBtn'],
  ['üst sürüm etiketi', 'topVersion'],
  // v2.315 — Dosya görünümü (sayfa).
  ['dosya görünümü', 'view-case'],
  ['dosya sayfası gövdesi', 'casePageBody'],
  ['dosya sayfası durumu', 'casePageStatus'],
  // v2.330 — fizikî dosya teslim ve iade (form çekmecede, tek düzenleyici).
  ['fizikî dosya formu', 'physicalFileForm'],
  // v2.338 — açılış gecikme uyarısı (JS #dueNotice arıyor).
  ['gecikme şeridi', 'dueNotice'],
  // v2.342 — varsayılan metinler (Ayarlar).
  ['varsayılan metinler paneli', 'defaultsHost'],
  // v2.356 — çalışma notları (kişisel defter; rapora girmez).
  ['not defteri düğmesi', 'notebookBtn'],
  ['not defteri çekmecesi', 'notebookDrawer'],
  ['not defteri girişi', 'notebookInput'],
  ['not defteri ekle düğmesi', 'notebookAdd'],
  ['not defteri listesi', 'notebookList'],
  ['paket not anahtarı', 'scopeExcludeNotes'],
  // v2.360 — Ayarlar sekmeleri + metin araması.
  ['ayarlar sekmeleri', 'settingsTabs'],
  // v2.361 — rapor metinleri ayrı pencere.
  ['metinler penceresi', 'textsDialog'],
  ['rapor metinleri düğmesi', 'openTextsBtn'],
  // v2.401 — belge kimliği: rapor no alanı (JS #reportNo arıyor).
  ['rapor no alanı', 'reportNo'],
  // v2.405 — Belgeler / Teslim penceresi.
  ['teslim penceresi', 'deliveryDialog'],
  ['teslim giriş düğmesi', 'deliveryOpenBtn'],
  ['teslim ZIP düğmesi', 'deliveryZipBtn'],
  ['UYAP alındı tarihi', 'uyapAt'],
  ['UYAP portal no', 'uyapPortalNo'],
  ['imzalı UDF dosyası', 'signedUdfFile'],
  ['teslim kontrol listesi', 'deliveryChecklist'],
  // v2.417 — otomatik hazırlık anahtarları.
  ['otomatik ölçüm anahtarı', 'autoMeasureToggle'],
  ['gömülü otomatik anahtarı', 'autoEmbeddedToggle'],
  ['ön-atama anahtarı', 'autoSpeakerToggle'],
  // v2.486 — bilirkişi süreç haritası görünümü.
  ['süreç görünümü', 'view-process'],
  ['süreç haritası gövdesi', 'processBody'],
  ['süreç haritası başlığı', 'processHero'],
  ['süreç ilerlemesi', 'processProgress'],
  // v2.489 — edinim paketi ilerlemesi.
  ['edinim ilerleme penceresi', 'delilProgressDialog'],
  ['edinim ilerleme fazı', 'delilProgPhase'],
  ['edinim ilerleme çubuğu', 'delilProgBar'],
  ['edinim ilerleme sayacı', 'delilProgCount'],
  ['edinim ilerleme dosyası', 'delilProgFile']
  // `defaultsSearch` JS ile üretilir (statik HTML'de yok); tasarim [2dv] denetler.
];
for (const [label, id] of REQUIRED_IDS) {
  check(`index.html '${label}' (#${id}) içeriyor`, new RegExp(`id="${id}"`).test(indexHtml));
}
// renderUndoState yanlış kimliğe dönmesin: #undoBtn aranmalı.
const undoFn = appJs.match(/function renderUndoState\(\)[\s\S]{0,1200}?\n}/);
check(
  'renderUndoState doğru düğmeyi hedefliyor',
  !!undoFn && /#undoBtn/.test(undoFn[0]),
  undoFn ? '' : 'fonksiyon bulunamadı'
);

// 10) VERİ GÜVENLİĞİ KURALLARI (v2.84)
// Kullanıcı canlı veriye geçti; bu dört koruma kodsuz kalmamalı.
const hasFlush = /window\.addEventListener\('beforeunload'/.test(appJs);
check('sayfa kapanışında yazma zorlanıyor (beforeunload)', hasFlush);
check('pagehide/visibilitychange koruması var',
  /addEventListener\('pagehide'/.test(appJs) && /visibilitychange/.test(appJs));
// v2.898 — karar mantığı saf modüle taşındı; kanal adı tek kaynaktan gelir.
check('çoklu sekme yazma koruması var (BroadcastChannel)',
  /new BroadcastChannel\(TAB_CHANNEL_NAME\)/.test(appJs) && /tabWriteGuard/.test(appJs) &&
    /TAB_CHANNEL_NAME = 'akis\.tab'/.test(read('assets/tab-guard.js')));
// loadState GÖVDESİNDE sessiz sıfırlama olmamalı (başlangıç değeri hariç).
const loadFn = appJs.match(/async function loadState\(\)[\s\S]*?\n\}/);
check('yükleme hatası veriyi silmiyor (showLoadFailure)',
  !!loadFn && /function showLoadFailure/.test(appJs) &&
    !/appState = \{ cases: \[\], activeCaseId: null \}/.test(loadFn[0]));
check('bozuk dosya izolasyonu (reportLoadFailures)',
  /function reportLoadFailures/.test(appJs) && /akis\.rescue\.failedCases/.test(appJs));
check('kurtarma kopyası yazılıyor ve okunuyor',
  /akis\.lastSnapshot/.test(appJs) && /function readLastSnapshot/.test(appJs));
check('dışa aktarma TÜM dosyaları kapsıyor (arşiv)',
  /kind: 'archive'/.test(appJs) && /archive\.json/.test(appJs));
check('arşivden geri yükleme var (importArchive)',
  /async function importArchive/.test(appJs) && /zip\.file\('archive\.json'\)/.test(appJs));
// v2.86: eksik ses sessizce atlanmamalı (yedek "tam" görünüp ses olmayabilir).
check('eksik ses yedeğe yazılıyor (EKSIK_SES_UYARISI)', /EKSIK_SES_UYARISI/.test(appJs));
check('eksik ses kullanıcıya bildiriliyor', /bulunamadı ve pakete GİRMEDİ/.test(appJs));
// v2.86: yazarken ağır yenileme geciktirilir (500 bölümde tuş başına 8,5 ms).
check('yazma sırasında ağır iş geciktiriliyor', /function scheduleLightRefresh/.test(appJs));

// [10b] METİN ENVANTERİ (v2.344): rapor metinleri değiştiyse belge yenilenmeli.
// NEDEN: hukuk danışmanlığı için üretilen metin listesi elle tutulursa eskir;
// belge KODDAN üretilir ve burada güncelliği denetlenir.
check('metin envanteri belgesi var', fs.existsSync(path.join(ROOT, 'docs/METIN_ENVANTERI.md')));
try {
  execFileSync(process.execPath, [path.join(ROOT, 'tools/metin-envanteri.mjs'), '--check'], { cwd: ROOT, stdio: 'pipe' });
  check('metin envanteri güncel (kod ile aynı)', true);
} catch (e) {
  check('metin envanteri güncel (kod ile aynı)', false, 'node tools/metin-envanteri.mjs çalıştırın');
}

// [10c] DEMO PAKETİ (v2.351): kurgusal demo paketi okunabilir ve doludur.
{
  const demoPath = path.join(ROOT, 'sample_data/demo/AKIS_Demo_Kurgusal.akis');
  check('demo paketi var', fs.existsSync(demoPath));
  if (fs.existsSync(demoPath)) {
    const size = fs.statSync(demoPath).size;
    check('demo paketi makul boyutta', size > 500 * 1024 && size < 6 * 1024 * 1024, `${(size / 1024 / 1024).toFixed(2)} MB`);
    const JSZip = (await import(path.join(ROOT, 'assets/vendor/jszip.min.js'))).default;
    const zip = await JSZip.loadAsync(fs.readFileSync(demoPath));
    const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir);
    check('demo: case.json var', names.includes('case.json'));
    check('demo: iki ses dosyası var', names.filter((n) => n.startsWith('audio/') && n.endsWith('.wav')).length === 2);
    const pack = JSON.parse(await zip.file('case.json').async('string'));
    check('demo: paket şeması', pack.schema === 'mihenk.project.v1', pack.schema);
    check('demo: kurgusal dosya numarası', pack.case && pack.case.fileNo === '2026/214 E.', pack.case && pack.case.fileNo);
    check('demo: bölümler dolu', pack.case.materials.reduce((n, m) => n + m.segments.length, 0) >= 10);
    check('demo: sorular dolu', (pack.case.questions || []).length >= 3);
    check('demo: kişi eşleştirmesi var', (pack.case.speakers || []).length >= 1);
  }
}

// [11] Terim tutarlılığı (v2.123) -----------------------------------------
// KURAL: kullanıcı aynı şeye iki ad vermez. "Dosya" = tek dava/çalışma alanı;
// "Paket" = taşınabilir .akis dosyası (1+ dosya + ses). Eylemler: Paket
// oluştur · Paketten yükle · ⇄ Birleştir · Arşivle. Eski sürüm notlarında
// tarihsel olarak "Dışa aktar" geçebilir; sözlük bugünkü adı söyler.
console.log('\n[11] Terim tutarlılığı (paket / dosya / birleştir / arşiv)');
{
  const html = read('index.html');
  const helpContent = read('assets/help-content.js');
  const btnText = (id) => {
    const m = html.match(new RegExp(`<button[^>]*id="${id}"[^>]*>([^<]*)<`));
    return (m ? m[1] : '').trim();
  };
  check('dışa aktarma düğmesi "Paket oluştur"', btnText('exportProjectBtn') === 'Paket oluştur', btnText('exportProjectBtn'));
  check('içe aktarma düğmesi "Paketten yükle"', btnText('importProjectBtn') === 'Paketten yükle', btnText('importProjectBtn'));
  check('birleştirme düğmesi "⇄ Birleştir"', /Birleştir/.test(btnText('mergeProjectBtn')));

  // Kapsam diyaloğu paket dilini kullanır.
  const dlg = (html.match(/<dialog id="exportScopeDialog"[\s\S]*?<\/dialog>/) || [''])[0];
  check('kapsam diyaloğu "PAKET" der', /PAKET/.test(dlg));
  check('kapsam diyaloğu ne sorduğunu söyler', /pakete girsin/i.test(dlg));
  check('kapsam diyaloğu "Paketten yükle" yönlendirir', /Paketten yükle/.test(dlg));
  check('bayat dosya adı örneği kalmadı', !/AKIS_Yedek_N_dosya/.test(html + helpContent));
  check('yeni paket adı yardımda örneklenir', /AKIS_Paket_/.test(html + helpContent));

  // [11b] "Yedek" KULLANICI METNİNDE YOK (v2.155). Sözlük "Paket" der; eski
  // sürüm notları ve yardım ekranındaki geçmiş TARİHSELDİR, taranmaz.
  // Yorumlar taranmaz (kullanıcı görmez).
  const stripComments = (src) => src.replace(/(^|\s)\/\/[^\n]*/g, '$1');
  const uiHtml = html.replace(/<dialog id="helpDialog"[\s\S]*?<\/dialog>/, '');
  const appNoNotices = stripComments(read('assets/app.js')).replace(/const VERSION_NOTICES = \{[\s\S]*?\n\};/, '');
  const yedekHits = [];
  for (const [src, txt] of [['index.html', uiHtml], ['help-content.js', helpContent], ['app.js', appNoNotices]]) {
    for (const m of txt.matchAll(/.{0,24}Yede[kğ].{0,24}/g)) yedekHits.push(src + ': ' + m[0].replace(/\s+/g, ' ').trim());
  }
  check('kullanıcı metninde "Yedek" yok', yedekHits.length === 0, yedekHits.slice(0, 3).join(' | '));
  check('kapsam düğmesi "Paketi oluştur"', btnText('exportScopeOk') === 'Paketi oluştur', btnText('exportScopeOk'));
  check('kapsam notu bozulmamış (<code> içine <p> girmemiş)', !/<code>AKIS_Paket_<p/.test(html));
  check('arşiv notu "pakete dâhil" der', /Pakete dâhil edilirler/.test(read('assets/app.js')));
  // YAPISAL SAĞLIK: satır içi etiketin içine blok etiket girmemeli. v2.155'te
  // kapsam notu bozulmuştu (`<code>...<p class="scope-note">`) ve tarayıcı
  // metni iki kez gösteriyordu; etiket sayısı dengeli olduğu için yalnız
  // denge kontrolü bunu YAKALAMAZ.
  check('satır içi etiket içine blok girmemiş', !/<(code|b|small|span|label)[^>]*>[^<]*<(p|div)[\s>]/.test(uiHtml));
  const bal = (tag) => [(uiHtml.match(new RegExp('<' + tag + '[\\s>]', 'g')) || []).length, (uiHtml.match(new RegExp('</' + tag + '>', 'g')) || []).length];
  check('index.html <p> dengesi', bal('p')[0] === bal('p')[1], bal('p').join('/'));
  check('index.html <code> dengesi', bal('code')[0] === bal('code')[1], bal('code').join('/'));
  const hbal = (tag) => [(helpContent.match(new RegExp('<' + tag + '[\\s>]', 'g')) || []).length, (helpContent.match(new RegExp('</' + tag + '>', 'g')) || []).length];
  check('yardım <p> dengesi', hbal('p')[0] === hbal('p')[1], hbal('p').join('/'));
  check('yardım <code> dengesi', hbal('code')[0] === hbal('code')[1], hbal('code').join('/'));

  // Yardım sözlüğü tek kaynak: terimler açıkça tanımlı.
  check('yardımda terim sözlüğü var', /Terimler: dosya, paket/.test(helpContent));
  check('yardım paketi tanımlar', /Paket<\/b> \(<code>\.akis<\/code>\)/.test(helpContent));
  check('yardım arşivin silmediğini söyler', /Arşivle<\/b> = .*silinmez/.test(helpContent));

  // Durum yazıları: "yedek" yerine "paket".
  check('üst bar "Hiç paket oluşturulmadı"', /Hiç paket oluşturulmadı/.test(html));
  check('uygulama "Paket yok" der', /'Paket yok'/.test(appJs));
  check('uygulama "Son paket" der', /Son paket/.test(appJs));
  check('kaydetme hatası paket oluşturmayı önerir', /Paket oluştur/.test(appJs));
}


// 12) KÖK DİZİN HİJYENİ (v2.276). Kök dizin GitHub Pages'te HERKESE AÇIK
// yayınlanır. Uygulama dışı belge/medya (rapor çıktısı, ses, video) kökte
// durursa kullanıcı dosyası farkında olmadan yayınlanır. AGENTS kuralı:
// "Kök dizine eklenecek her dosya canlı siteye çıkar."
{
  const ROOT_ALLOW = new Set([
    '.gitignore', '.nojekyll', '.prettierrc.json',
    // Ajan araç dizinleri (v2.547): AGENTS.md bunlara atıf yapar; ürün dosyası
    // değildir ama kökte izlenir. Yayın kapısı bunları bilinçli kabul eder.
    '.agents', '.openhands',
    'AGENTS.md', 'CHANGELOG.md', 'README.md',
    'START.bat', 'favicon.ico', 'index.html', 'run.ps1', 'version.json',
    'manifest.json', 'service-worker.js',
    'assets', 'docs', 'sample_data', 'templates', 'tools', 'prototype'
  ]);
  // YAYINLANAN = git'e İZLENEN. Yerelde kalan ama `.gitignore`da olan dosya
  // (ör. kullanıcı raporu) yayınlanmaz; onu suçlamak yanlış pozitif olur.
  let rootEntries = null;
  try {
    const out = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8' });
    rootEntries = [...new Set(out.split('\u0000').filter(Boolean).map((p) => p.split('/')[0]))];
  } catch (e) {
    rootEntries = fs.readdirSync(ROOT, { withFileTypes: true })
      .filter((e) => e.name !== '.git')
      .map((e) => e.name);
  }
  const unexpected = rootEntries.filter((n) => !ROOT_ALLOW.has(n));
  check('kök dizinde yalnız uygulama dosyaları var', unexpected.length === 0, unexpected.join(', '));
  const media = rootEntries.filter((n) => /\.(udf|docx|pdf|wav|mp3|mp4|mov|webm|akis|zip)$/i.test(n));
  check('kök dizinde rapor/medya dosyası yok', media.length === 0, media.join(', '));
}


// 13) ÖLÜ KOD / ÖLÜ METİN NÖBETÇİSİ (v2.407). Temizlik sürümünde kaldırılan
// isimler geri gelirse (ya da yeni bir ölü katman eklenirse) test KALIR.
// NEDEN: v2.353 dersi — "testte var" ≠ "üretimde kullanılıyor"; yalnız ada
// bakan testler ölü kodu gizler. Burada tersi korunur: bu isimler YOK olmalı.
{
  const DEAD_FUNCS = [
    'reportTypeLabel', 'moveReportAnnex', 'moveReportAnnexTo', 'toggleAnnexPlacement',
    'applyPresentationPlacement', 'applyDefaultReportLayout', 'renderReportAnnexEditor',
    'reportChecklistRows', 'limitsMeasuredText', 'letterSideTabPref',
    'addReportAnnex', 'removeReportAnnex', 'patchReportAnnexMeta',
    'moveSectionIntoAnnex', 'unplaceAndReorder', 'expertFieldShort',
    // İkinci dalga: birincil ölülerin çağırdığı yardımcılar (v2.407).
    'annexNumberForSection', 'flashSkeletonRow', 'flashAnnexRow', 'buildDefaultReportLayout',
    // v2.409 — rapor içi ek katmanı kaldırıldı; bu adlar geri gelmemeli.
    'reportAnnexList', 'reportAnnexBlocks', 'reportAttachmentLines', 'reportMovedSections',
    'reportStandaloneMovedSections', 'reportGroupSections', 'annexPlacementOf', 'setReportAnnexOn',
    'isAnnexPlaceable', 'normalizeAnnexPlacement', 'defaultAnnexPlacement', 'reportAnnexBaseTitle',
    'isReportAnnexKey', 'newReportAnnexKey', 'emptyReportAnnexes', 'isReportAnnexGroup',
    // v2.414 — kaldırılan ASR tablosunun ölü satır üreteci.
    'reportAsrRows',
    // v2.415 — WER (kelime hata oranı) ürün ve rapordan kaldırıldı.
    'normalizeForWer', 'werWords', 'computeWer', 'fmtWer', 'werStatus', 'werStatusText',
    'werPanelHtml', 'refreshWerPanel', 'measureWerForCase', 'werMeasuredCount', 'werTableRows'
  ];
  for (const name of DEAD_FUNCS) {
    const re = new RegExp('(?:async\\s+)?function\\s+' + name + '\\s*\\(');
    check(`ölü fonksiyon yok: ${name}`, !re.test(appJs));
  }
  const DEAD_TEXT = [
    'subtitle', 'readingHeading', 'defaultQuestions', 'toplineField', 'codecFallback',
    'defaultEvaluation', 'spectrogramLabel', 'werHeading', 'werNoRows', 'levelHeading',
    'originHeading', 'acqHeading', 'embeddedHeading', 'mediumTypes',
    'reviewSummaryHeading', 'checklistTitle', 'checklistHeaders', 'segmentHeaders',
    // v2.414 — v2.411–v2.413'te kaldırılan bölümlerin metin artıkları.
    'deliveryCheckTitle', 'expertTitleHeading', 'fileMissing', 'physicalDocHeaders',
    'physicalIndexDelivered', 'physicalIndexNotDelivered', 'reportNoLabel',
    'rsBlank', 'rsChannel', 'rsInaudible', 'rsLevel', 'rsMaterials', 'rsObservations',
    'rsOriginFilled', 'rsOriginMedium', 'rsPitch', 'rsReviewed', 'rsSegments', 'rsSilence',
    'rsSpeaker', 'rsSpectrogram', 'rsUnassignedSegs', 'rsUnreviewed', 'rsWerMeasured',
    'speakerDurationHeading', 'speakerVerifiedNote', 'techHeading', 'defaultField',
    // v2.415 — WER metin anahtarları.
    'werIntro', 'werHeaders'
  ];
  for (const key of DEAD_TEXT) {
    check(`ölü rapor metni yok: ${key}`, !new RegExp('^  ' + key + ':', 'm').test(appJs));
  }
  const schemaSrc = read('assets/schema.js');
  for (const name of ['REPORT_ANNEX_DEFS', 'REPORT_ANNEX_KEYS', 'REPORT_ANNEX_GROUP_KEYS', 'DEFAULT_ANNEX_PLACEMENT']) {
    check(`ölü rapor eki sabiti yok: ${name}`, !new RegExp('export const ' + name + '\\b').test(schemaSrc));
  }
  check('rapor içi ek alanı yok (annexPlacement)', !/annexPlacement\s*:/.test(schemaSrc) || /legacyPlacement/.test(schemaSrc));
  check('WER rapor bölümü yok', !/key: 'wer'/.test(schemaSrc));
  check('WER tablo tanımı yok', !/\bwer: \[/.test(schemaSrc));
}

// 14) BELGE SÜRÜM TAZELİĞİ (v2.407). Gelecek planı gerçek sürümü göstermeli;
// arşivlenmiş sıradaki plan eski "canlıda" satırını taşımamalı.
{
  const plan = read('docs/GELECEK_PLANI.md');
  check(
    'GELECEK_PLANI güncel sürümü gösterir',
    new RegExp(`v${version.replace(/\./g, '\\.')}(?!\\d)`).test(plan)
  );
  const siradaki = read('docs/ARSIV/SIRADAKI_PLAN.md');
  check(
    'arşiv SIRADAKI_PLAN eski "v2.394 canlıda" satırını taşımıyor',
    !/\*\*Durum:\*\*\s*v2\.394 canlıda/.test(siradaki)
  );
}

console.log(`\n== Sonuç: ${failures === 0 ? 'SÜRÜM TUTARLI' : failures + ' SAPMA VAR'} ==`);
process.exit(failures === 0 ? 0 : 1);
