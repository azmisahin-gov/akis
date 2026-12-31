/**
 * AKİS v3 veri şeması — TEK KAYNAK.
 *
 * NEDEN AYRI DOSYA: Şema, uygulamanın en kritik sözleşmesi. Tek dosyada
 * (app.js, 6600 satır) kaybolduğunda hem gözden kaçıyor hem test edilemiyor.
 * Burada saf fonksiyonlar var: tarayıcıya bağlı hiçbir şey yok, Node'da
 * doğrudan test edilebilir.
 *
 * v3'te çözülen sorunlar (v2 şeması):
 *   1. Bölüm ve sorunun kimliği yoktu; her şey dizi indeksiyle adreslenirdi.
 *      Sıralama değişince kayıt yanlış bölüme bağlanıyordu.
 *   2. Kalıcı veri ile oturumluk veri karışıktı (progress, uiTab, activeSeg…).
 *   3. Durum, Türkçe metinle karşılaştırılıyordu ('Çözümleme sürüyor').
 *      Metin değişince mantık sessizce bozuluyordu.
 *   4. Konuşmacı, bölümde AD ile tutuluyordu; ad değişince bağ kopuyordu.
 *   5. Delil günlüğü serbest metindi; değiştirilemezlik kanıtı yoktu.
 *   6. Sürüm alanı yoktu; şema değişince göç yolu bilinmiyordu.
 *
 * TASARIM İLKELERİ
 *   - Kimlik: her varlık `id` taşır. Referanslar id ile kurulur, ad ile değil.
 *   - Kod ≠ etiket: durum/rol/cinsiyet kodları sabit; Türkçe metin arayüzde
 *     türetilir (`STATUS_LABEL`). Kod değişmez, etiket serbestçe değişir.
 *   - Kalıcı ≠ geçici: oturumluk alanlar `_ui` altında ve kayda YAZILMAZ.
 *   - Delil: günlük girdileri `prevHash` + `hash` ile zincirlenir.
 *   - Genişletme: bilinmeyen alan korunur (`...extra`), doğrulayıcı katı
 *     değil yol göstericidir; eksik alan varsayılanla tamamlanır.
 */

// ---- 1. Sürüm ------------------------------------------------------------
export const SCHEMA_VERSION = 3;
export const SCHEMA_NAME = 'akis.case';

// ---- 2. Kodlar (sabit; Türkçe metin DEĞİL) --------------------------------

/** Dosya (case) durumu — TEK KAYNAK (v2.204). */
export const CASE_STATUS_DEFS = [
  { key: 'draft', label: 'Taslak' },
  { key: 'active', label: 'İncelemede' },
  { key: 'review', label: 'Kontrolde' },
  { key: 'completed', label: 'Tamamlandı' },
  { key: 'archived', label: 'Arşivlendi' }
];
const CASE_STATUS_OPT = defineOptions(CASE_STATUS_DEFS);
export const CASE_STATUS = CASE_STATUS_OPT.keys;
export const CASE_STATUS_LABEL = CASE_STATUS_OPT.label;

/** Kayıt (material) çözümleme durumu — TEK KAYNAK (v2.204). */
export const MATERIAL_STATUS_DEFS = [
  { key: 'pending', label: 'İnceleme bekliyor' },
  { key: 'transcribing', label: 'Çözümleme sürüyor' },
  { key: 'review', label: 'Kontrol bekliyor' },
  { key: 'empty', label: 'Çözümleme sonucu boş' },
  { key: 'partial', label: 'Kısmen çözümlendi (iptal)' },
  { key: 'cancelled', label: 'İptal edildi' },
  { key: 'error', label: 'Çözümleme hatası' }
];
const MATERIAL_STATUS_OPT = defineOptions(MATERIAL_STATUS_DEFS);
export const MATERIAL_STATUS = MATERIAL_STATUS_OPT.keys;
export const STATUS_LABEL = MATERIAL_STATUS_OPT.label;

/** Bölüm kontrol durumu. */
// KONTROL DURUMLARI. `machine` (v2.106): makinenin "hızlı onaya uygun"
// işaretlemesi. BİLİRKİŞİ ONAYI DEĞİLDİR: rapora "Onaylandı" olarak girmez,
// "kontrol edildi" sayılmaz. Amaç: toplu onayın ürettiği durum ile bilirkişinin
// dinleyerek verdiği onayı ayırmak (adli ayrım). Ekranda kısa etiket
// ("Çözümlendi"), ayrıntı ipucunda taşınır.
// `ambiguous` (v2.115): ses DUYULDU ama BİRDEN FAZLA okuma mümkün.
// `inaudible`'den farkı: orada ses anlaşılmıyor; burada ses anlaşılıyor ama
// iki farklı kelime/cümle duyulabiliyor. Adli açıdan ayrı tutulur ve raporda
// belirsizlik GİZLENMEZ: her iki okuma yazılır, bilirkişinin seçimi belirtilir.
export const REVIEW_DEFS = [
  {
    key: 'pending',
    label: 'Kontrol bekliyor',
    short: 'Bekliyor',
    hint: 'Henüz dinlenmedi. Metni ses kaydıyla karşılaştırıp onaylayın.',
    tone: 'none'
  },
  {
    key: 'machine',
    label: 'Çözümlendi',
    short: 'Çözümlendi',
    hint:
      'Otomatik çözümleme işareti — BİLİRKİŞİ ONAYI SAYILMAZ. Rapora onaylı ' +
      'olarak girmez; ses kaydı dinlenmesi ve onaylanması gerekir.',
    tone: 'info'
  },
  {
    key: 'approved',
    label: 'Onaylandı',
    short: 'Onaylandı',
    hint: 'Bilirkişi dinleyerek onayladı. Rapora "Onaylandı" olarak girer.',
    tone: 'good'
  },
  {
    key: 'inaudible',
    label: 'Anlaşılmadı',
    short: 'Anlaşılmadı',
    hint: 'Dinlendi, anlaşılmadı. Rapora bu şekilde işlenir.',
    tone: 'warn'
  },
  {
    key: 'relisten',
    label: 'Yeniden dinlenecek',
    short: 'Yeniden',
    hint: 'Dinlendi, yeniden dinlenmesi gerekiyor.',
    tone: 'warn'
  },
  {
    key: 'ambiguous',
    label: 'Belirsiz okuma',
    short: 'Belirsiz',
    hint:
      'Ses duyuldu ancak BİRDEN FAZLA okuma mümkün (ör. "geldi" / "kaldı"). ' +
      'Bilirkişi onayı sayılmaz. İki okumayı yazın ve hangisini seçtiğinizi belirtin; ' +
      'rapora belirsizlik AÇIKÇA yazılır. İki okumayı yazdığınızda bölüm kontrol ' +
      'edilmiş sayılır (ilerleme yüzdesine girer); seçim zorunlu değildir.',
    tone: 'warn'
  }
];
const REVIEW_OPT = defineOptions(REVIEW_DEFS);
export const REVIEW_STATE = REVIEW_OPT.keys;
export const REVIEW_LABEL = REVIEW_OPT.label;
export const REVIEW_SHORT = REVIEW_OPT.short;
export const REVIEW_HINT = REVIEW_OPT.hint;
export const REVIEW_TONE = Object.fromEntries(REVIEW_DEFS.map((d) => [d.key, d.tone || 'none']));

/** Bilirkişinin DİNLEYEREK verdiği onaylar (rapora "Onaylandı" girer). */
export const HUMAN_APPROVED = ['approved'];

/** Makine işaretlemesi: onay değil, "dinlenmeyi bekliyor" işaretidir. */
export const MACHINE_REVIEW = 'machine';

/** Belirsiz okuma: iki (veya daha çok) okuma mümkün; onay değildir. */
export const AMBIGUOUS_REVIEW = 'ambiguous';

/**
 * v2 Türkçe kontrol kodları → v3 ASCII kodlar.
 * TEK KAYNAK: göç burada yapılır. `normalizeSegment` ve `segReview` (app.js)
 * aynı tabloyu kullanır; ikisi ayrışırsa v2 dosyalarındaki onaylar sessizce
 * kaybolur (v2.89'da yaşandı: bilirkişinin onayları yüklemede siliniyordu).
 */
export const REVIEW_LEGACY = {
  onaylandi: 'approved',
  bekliyor: 'pending',
  anlasilmadi: 'inaudible',
  yeniden: 'relisten'
};

/** Herhangi bir kontrol değerini v3 koduna çevirir; bilinmeyen → pending. */
export function normalizeReviewState(v) {
  const s = str(v).trim();
  if (!s) return 'pending';
  if (REVIEW_STATE.includes(s)) return s;
  return REVIEW_LEGACY[s] || 'pending';
}

/** Konuşmacı rolü — TEK KAYNAK (v2.204). */
export const SPEAKER_ROLE_DEFS = [
  { key: 'unspecified', label: 'Belirtilmedi' },
  { key: 'complainant', label: 'Müşteki / Davacı' },
  { key: 'defendant', label: 'Şüpheli / Davalı' },
  { key: 'witness', label: 'Tanık' },
  { key: 'expert', label: 'Bilirkişi' },
  { key: 'other', label: 'Diğer' }
];
const SPEAKER_ROLE_OPT = defineOptions(SPEAKER_ROLE_DEFS);
export const SPEAKER_ROLE = SPEAKER_ROLE_OPT.keys;
export const SPEAKER_ROLE_LABEL = SPEAKER_ROLE_OPT.label;

/** Konuşmacı cinsiyeti (uzman beyanı; tespit değil) — TEK KAYNAK. */
export const SPEAKER_GENDER_DEFS = [
  { key: 'unspecified', label: 'Belirtilmedi' },
  { key: 'female', label: 'Kadın' },
  { key: 'male', label: 'Erkek' },
  { key: 'uncertain', label: 'Belirsiz' }
];
const SPEAKER_GENDER_OPT = defineOptions(SPEAKER_GENDER_DEFS);
export const SPEAKER_GENDER = SPEAKER_GENDER_OPT.keys;
export const SPEAKER_GENDER_LABEL = SPEAKER_GENDER_OPT.label;

/**
 * Konuşmacı ETİKET DAYANAĞI (v2.791) — TEK KAYNAK.
 *
 * NEDEN: "Arayan", "Eş", "Kardeş" gibi etiketler tek başına kimlik iddiasıdır.
 * IAFPA Code of Practice (3.3 belgeleme, 4.1 uzman olmayanın anlaması) ve
 * ENFSI FASR/FSASR kılavuzu (kategorik kimlik değil, güç/olasılık bildirimi)
 * gereği atıf GEREKÇESİYLE ve kategorik olmayan dille yazılır. Bu alan raporun
 * hangi cümleyi kuracağını belirler: "değerlendirilmektedir" mi,
 * "duyulmuştur" mu, "ölçüm desteklemektedir" mi.
 *
 * Kod ASCII'dir; Türkçe metin `SPEAKER_BASIS_LABEL`den türetilir.
 */
export const SPEAKER_BASIS_DEFS = [
  { key: 'none', label: 'Belirtilmedi', short: '' },
  { key: 'expert', label: 'Uzman değerlendirmesi', short: 'uzman değerlendirmesi' },
  { key: 'self', label: 'Konuşmada beyan', short: 'konuşmada beyan' },
  { key: 'third', label: 'Üçüncü kişinin hitabı', short: 'üçüncü kişinin hitabı' },
  { key: 'measure', label: 'Ses benzerliği ölçümü', short: 'ses benzerliği ölçümü' },
  { key: 'document', label: 'Dosya / künye bilgisi', short: 'dosya bilgisi' }
];
const SPEAKER_BASIS_OPT = defineOptions(SPEAKER_BASIS_DEFS);
export const SPEAKER_BASIS = SPEAKER_BASIS_OPT.keys;
export const SPEAKER_BASIS_LABEL = SPEAKER_BASIS_OPT.label;
export const SPEAKER_BASIS_SHORT = SPEAKER_BASIS_OPT.short;
export function normalizeSpeakerBasis(v) {
  const k = str(v);
  return SPEAKER_BASIS.includes(k) ? k : 'none';
}
/**
 * Dayanaktan ÜRETİLEN rapor cümlesi (v2.791). Etiket kısa bir sıfattır;
 * iddia cümlesini dayanak kurar. Böylece aynı etiket "değerlendirme" ile
 * "beyan" arasındaki farkı kaybetmez. Dayanak yoksa cümle YOKTUR.
 */
export function speakerBasisSentence(basis, label) {
  const b = normalizeSpeakerBasis(basis);
  const l = str(label).trim();
  if (b === 'none' || !l) return '';
  // Etiket bir SIFATTIR ("Arayan (eş)"); "kendisini … olarak tanıttı" gibi bir
  // gramer yuvasına zorlanırsa cümle bozulur. Cümle dayanağı anlatır, etiketi
  // tırnak içinde alıntılar.
  if (b === 'self') return `“${l}” etiketi, konuşmada kendisinin söylediği sözlere dayanmaktadır.`;
  if (b === 'third') return `“${l}” etiketi, konuşmada kendisine söylenen hitaba dayanmaktadır.`;
  if (b === 'expert') return `“${l}” etiketi, uzman değerlendirmesine dayanmaktadır.`;
  if (b === 'measure') return `“${l}” etiketi, ses benzerliği ölçümüyle uyumludur; kimlik tespiti değildir.`;
  if (b === 'document') return `“${l}” etiketi, dosya künyesine dayanmaktadır.`;
  return '';
}
/**
 * Hazır etiket sözlüğü (v2.791) — "isim" değil "sıfat".
 * NEDEN: Her kayıtta serbest metin uydurmak tutarsızlık üretir (Love & Wright
 * 2021: deşifre kuralları önceden tanımlanmalı). Etiket alanı serbest yazıya
 * AÇIK kalır; bu liste yalnız öneri ve ortak dildir. Kimlik tespiti değildir.
 */
export const SPEAKER_LABEL_GROUPS = [
  {
    id: 'talk',
    label: 'Konuşma rolü',
    items: ['Arayan', 'Aranan', 'Yüz yüze görüşen', 'Kayıt sahibi', 'Tercüman', 'Anons']
  },
  {
    id: 'kin',
    label: 'Yakınlık (değerlendirme)',
    items: [
      'Eş', 'Koca', 'Karı', 'Eski eş', 'Kardeş', 'Ağabey', 'Abla', 'Anne', 'Baba', 'Çocuk', 'Kayın', 'Akraba',
      'Komşu', 'Arkadaş', 'İşveren', 'Çalışan', 'Avukat', 'Polis', 'Sağlık personeli'
    ]
  },
  {
    id: 'case',
    label: 'Dava rolü',
    items: ['Davacı', 'Davalı', 'Tanık', 'Üçüncü kişi']
  },
  {
    id: 'unknown',
    label: 'Belirsizlik',
    items: ['Kimliği bilinmiyor', 'Birden çok kişi']
  }
];

/** Kayıtlar arası konuşmacı eşleştirme güveni — TEK KAYNAK (v2.693). */
export const SPEAKER_MATCH_DEFS = [
  { key: 'none', label: 'Belirtilmedi' },
  { key: 'confirmed', label: 'Aynı kişi (kesin)' },
  { key: 'uncertain', label: 'Belirsiz' },
  { key: 'different', label: 'Farklı kişi' }
];
const SPEAKER_MATCH_OPT = defineOptions(SPEAKER_MATCH_DEFS);
export const SPEAKER_MATCH = SPEAKER_MATCH_OPT.keys;
export const SPEAKER_MATCH_LABEL = SPEAKER_MATCH_OPT.label;

/** Konuşmacı rol etiketi (kimlik değil, gözlem) — TEK KAYNAK (v2.693). */
export const SPEAKER_ROLE_TAG_DEFS = [
  { key: 'none', label: 'Yok' },
  { key: 'child', label: 'Çocuk sesi' },
  { key: 'phone', label: 'Telefon' },
  { key: 'background', label: 'Arka plan' }
];
const SPEAKER_ROLE_TAG_OPT = defineOptions(SPEAKER_ROLE_TAG_DEFS);
export const SPEAKER_ROLE_TAG = SPEAKER_ROLE_TAG_OPT.keys;
export const SPEAKER_ROLE_TAG_LABEL = SPEAKER_ROLE_TAG_OPT.label;

/** Kayıt kökeni ortam türü — TEK KAYNAK. */
export const MEDIUM_TYPE_DEFS = [
  { key: 'unspecified', label: 'Belirtilmedi' },
  { key: 'cd', label: 'CD / DVD' },
  { key: 'usb', label: 'USB flaş bellek' },
  { key: 'portable_disk', label: 'Taşınabilir disk' },
  { key: 'disk_image', label: 'Sabit disk / imaj' },
  { key: 'email', label: 'E-posta eki' },
  { key: 'cloud', label: 'Bulut / ağ paylaşımı' },
  { key: 'uyap', label: 'UYAP / elektronik erişim' },
  { key: 'memory_card', label: 'Hafıza kartı' },
  { key: 'phone', label: 'Telefon' },
  { key: 'other', label: 'Diğer' }
];
const MEDIUM_TYPE_OPT = defineOptions(MEDIUM_TYPE_DEFS);
export const MEDIUM_TYPE = MEDIUM_TYPE_OPT.keys;
export const MEDIUM_TYPE_LABEL = MEDIUM_TYPE_OPT.label;

/**
 * FİZİKÎ DOSYA TESLİM VE İADE (v2.330) — TEK KAYNAK.
 *
 * Mahkeme bilirkişiye fizikî dava dosyası ve/veya ayrı fizikî nesneler (USB,
 * CD, DVD, harici disk, mühürlü zarf) teslim edebilir. Bu kayıt, neyin teslim
 * alındığını ve neyin iade edildiğini tutar; içerik analizi YAPMAZ.
 *
 * Bu tanımlar ses kaydı kökeninden (`origin`) AYRIDIR: `origin` sesin
 * nereden geldiğini, `physicalFile` ise kâğıt/nesne teslimini anlatır.
 */
export const PHYSICAL_ITEM_DEFS = [
  { key: 'usb', label: 'USB flaş bellek' },
  { key: 'cd', label: 'CD' },
  { key: 'dvd', label: 'DVD' },
  { key: 'external_disk', label: 'Harici disk' },
  { key: 'memory_card', label: 'Hafıza kartı' },
  { key: 'sealed_envelope', label: 'Mühürlü zarf / paket' },
  { key: 'document', label: 'Belge / evrak' },
  { key: 'other', label: 'Diğer' }
];
const PHYSICAL_ITEM_OPT = defineOptions(PHYSICAL_ITEM_DEFS);
export const PHYSICAL_ITEM_TYPE = PHYSICAL_ITEM_OPT.keys;
export const PHYSICAL_ITEM_LABEL = PHYSICAL_ITEM_OPT.label;

/** Dizi pusulası durumu — üç hâlli: verildi / verilmedi / belirtilmedi. */
export const PHYSICAL_INDEX_DEFS = [
  { key: 'yes', label: 'Verildi' },
  { key: 'no', label: 'Verilmedi' },
  { key: 'unknown', label: 'Belirtilmedi' }
];
const PHYSICAL_INDEX_OPT = defineOptions(PHYSICAL_INDEX_DEFS);
export const PHYSICAL_INDEX_STATE = PHYSICAL_INDEX_OPT.keys;
export const PHYSICAL_INDEX_LABEL = PHYSICAL_INDEX_OPT.label;

/**
 * ALAN TANIMLAMA — TEK KAYNAK (v2.203).
 *
 * Gözlem bayrakları burada tanımlanır. Yeni bir bayrak eklemek için YALNIZ
 * bu listeye bir satır ekleyin; aşağıdaki türetilmiş sabitler, `emptyObs()`,
 * arayüz düğmeleri, rapor etiketleri, yardım listesi ve testler buradan
 * beslenir. Böylece aynı alanı dört ayrı yerde elle yazmak gerekmez.
 *
 * Alanlar:
 *   key   — kayda yazılan ASCII kod (DEĞİŞMEZ)
 *   label — rapor/ipucu tam etiketi
 *   short — arayüz düğmesi kısa etiketi
 *   hint  — fare ipucu / erişilebilirlik açıklaması
 */
export const OBS_DEFS = [
  { key: 'noise', label: 'arka plan gürültüsü', short: 'gürültü', hint: 'Arka plan gürültüsü' },
  { key: 'overlap', label: 'eşzamanlı konuşma', short: 'eşzamanlı', hint: 'İki veya daha fazla kişinin aynı anda konuşması' },
  // v2.695 — zor vaka etiketleri: kesme ve fısıltı eşzamanlı konuşmadan AYRIDIR.
  {
    key: 'interruption',
    label: 'sözünü kesme',
    short: 'sözünü kesti',
    hint: 'Konuşmacı konuşurken başka bir ses sözünü kesti. Eşzamanlı konuşmadan farklıdır; kimin kestiği bu işaretten okunmaz.'
  },
  {
    key: 'whisper',
    label: 'fısıltı',
    short: 'fısıltı',
    hint: 'Konuşma fısıltıyla; anlaşılırlık düşük olabilir. Ölçüm değil, uzman gözlemidir.'
  },
  { key: 'inaudible', label: 'anlaşılmıyor bölüm', short: 'anlaşılmıyor', hint: 'Anlaşılmayan bölüm' },
  {
    key: 'music',
    label: 'müzik/ses efekti',
    short: 'müzik',
    hint: 'Müzik veya ses efekti. Telefon zili bu işarete girmez; onun için "telefon zili" işaretini kullanın.', reportHint: 'Müzik veya ses efekti. Telefon zili bu işarete girmez; zil ayrı "telefon zili" işaretiyle gösterilir.'
  },
  {
    key: 'phone',
    label: 'telefon görüşmesi',
    short: 'telefon',
    hint: 'Ortamdaki kişi telefonla görüşüyor; karşı taraf duyuluyor veya duyulmuyor olabilir. Telefonun çalma/zil sesi için ayrı "telefon zili" işaretini kullanın.', reportHint: 'Ortamdaki kişi telefonla görüşüyor; karşı taraf duyuluyor veya duyulmuyor olabilir. Telefonun çalma/zil sesi ayrı "telefon zili" işaretiyle gösterilir.'
  },
  {
    key: 'phoneRing',
    label: 'telefon zili / çalma sesi',
    short: 'zil sesi',
    hint: 'Ortamda çalan telefon zili; konuşma değildir, arayan/aranan bilinmez. Görüşme için "telefon görüşmesi", zil anında konuşma varsa ayrıca "eşzamanlı konuşma" işaretini kullanın.', reportHint: 'Ortamda çalan telefon zili; konuşma değildir, arayan/aranan bilinmez. Görüşme "telefon görüşmesi" işaretiyle, zil anındaki konuşma ayrıca "eşzamanlı konuşma" işaretiyle gösterilir.'
  },
  {
    key: 'noSpeech',
    label: 'sessizlik (konuşma yok)',
    short: 'sessizlik',
    hint: 'Bu aralıkta konuşma yok; sessizlik. Ölçülen sessizlik oranından AYRIDIR.'
  },
  // v2.272 — dış standartla karşılaştırmada eksik kalan iki nesnel gözlem.
  {
    key: 'echo',
    label: 'yankı / oda akustiği',
    short: 'yankı',
    hint: 'Belirgin yankı veya oda akustiği; anlaşılırlığı düşürebilir. Ölçüm değil, uzman gözlemidir.'
  },
  {
    key: 'dropout',
    label: 'kesinti / kopukluk',
    short: 'kesinti',
    hint: 'Kayıtta kopma/kesinti; içeriğin bir bölümü eksik olabilir. Kayıt kalitesi gözlemidir.'
  },
  // v2.314 — "duyulmuyor ≠ anlaşılmaz" ayrımı ve teknik/ortam gözlemleri.
  {
    key: 'notAudible',
    label: 'duyulmuyor (ses yok/kısık)',
    short: 'duyulmuyor',
    hint: 'Ses yok veya çok kısık; kayıtta işitilmiyor. "Anlaşılmaz"dan farklıdır (ses duyulmuyor).'
  },
  {
    key: 'distance',
    label: 'uzaktan/zayıf konuşma',
    short: 'uzaktan',
    hint: 'Konuşma çok uzaktan veya zayıf; net değil. Teknik gözlemdir.'
  },
  {
    key: 'distortion',
    label: 'bozuk ses / artefakt',
    short: 'bozuk ses',
    hint: 'Bozulma/artefakt; ses çözülemiyor. Kayıt kalitesi gözlemidir.'
  },
  {
    key: 'foreignLanguage',
    label: 'dil değişimi (farklı dil/lehçe)',
    short: 'dil değişimi',
    // v2.854 — KULLANIM SINIRI: Türkçeye yerleşmiş selamlama/kalıp sözler dil
    // değişimi DEĞİLDİR (TDK'de madde: selamünaleyküm, aleykümselam, alo).
    // Bu ayrım yazılmazsa her "selamünaleyküm" yanlış gözlem üretiyordu.
    hint:
      'Farklı dil/lehçe; çözümleme güvenilir olmayabilir. Uzman gözlemidir. ' +
      'Türkçeye yerleşmiş selamlama ve kalıp sözler (selamünaleyküm, aleykümselam, alo gibi) bu işarete girmez.',
    reportHint:
      'Farklı dil/lehçe; çözümleme güvenilir olmayabilir. Uzman gözlemidir. ' +
      'Türkçeye yerleşmiş selamlama ve kalıp sözler bu işarete girmez.'
  }
];

/**
 * Ortak alan tanımı türeteci. Aynı desen ileride sınıflandırma/rol seçenekleri
 * için de kullanılabilir: `defineOptions(defs)` → { defs, keys, label, short,
 * hint }. Yeni bir alan ailesi eklerken bu yardımcıyı kullanın; etiketleri
 * ayrı ayrı kopyalamayın.
 */
export function defineOptions(defs) {
  const list = Array.isArray(defs) ? defs : [];
  return {
    defs: list,
    keys: list.map((d) => d.key),
    label: Object.fromEntries(list.map((d) => [d.key, d.label])),
    short: Object.fromEntries(list.map((d) => [d.key, d.short || d.label])),
    hint: Object.fromEntries(list.map((d) => [d.key, d.hint || d.label])),
    // Tanıma özgü ek alanlar (ör. REVIEW tone) `byKey` üzerinden okunur;
    // `defineOptions` bunları ayrı map'lere zorlamaz.
    byKey: Object.fromEntries(list.map((d) => [d.key, d]))
  };
}
const OBS = defineOptions(OBS_DEFS);
export const OBS_KEYS = OBS.keys;
export const OBS_LABEL = OBS.label;
export const OBS_SHORT = OBS.short;
export const OBS_HINT = OBS.hint;

/** Boş gözlem nesnesi — TEK KAYNAK. Bilinmeyen `over` anahtarları yok sayılır. */
export function emptyObs(over = {}) {
  const src = over && typeof over === 'object' ? over : {};
  return Object.fromEntries(OBS_KEYS.map((k) => [k, !!src[k]]));
}

/** Rapor türü. */
// v2.432 — `kurum`: mahkeme dışı kurum/kuruluş profili (aynı rapor motoru).
export const REPORT_TYPE = ['hukuk', 'ceza', 'savcilik', 'icra', 'kurum'];

/** Ekip üyesi rolü (ortak çalışma) — TEK KAYNAK (v2.204). */
export const TEAM_ROLE_DEFS = [
  { key: 'owner', label: 'Dosya sorumlusu', approver: true },
  { key: 'expert', label: 'Bilirkişi', approver: true },
  { key: 'assistant', label: 'Yardımcı', secondEyes: true },
  { key: 'reviewer', label: 'Kontrol eden', secondEyes: true },
  { key: 'observer', label: 'Gözlemci', secondEyes: true }
];
const TEAM_ROLE_OPT = defineOptions(TEAM_ROLE_DEFS);
export const TEAM_ROLE = TEAM_ROLE_OPT.keys;
export const TEAM_ROLE_LABEL = TEAM_ROLE_OPT.label;

// ---- 3. Etiketler (arayüz metni; kod değişmeden değişebilir) --------------
// Durum/kontrol etiketleri yukarıdaki `*_DEFS` listelerinden türetilir
// (v2.204); burada kopya tanım yok.

// Rol/cinsiyet/ortam etiketleri yukarıdaki `*_DEFS` listelerinden türetilir
// (v2.204); burada kopya tanım yok.

// v2.56'da teslim alma diyaloğu bir süre Türkçe ETİKET yazdı; şema ise kod
// bekler. Bu değerler kayıtta kalırsa doğrulayıcı hata verir ve bilgi
// kaybolur. Etiket → kod eşlemesi burada, tek yerde.
const MEDIUM_LABEL_TO_CODE = Object.fromEntries(
  Object.entries(MEDIUM_TYPE_LABEL).map(([code, label]) => [label, code])
);
export function normalizeMediumType(v) {
  const s = String(v == null ? '' : v).trim();
  if (!s) return 'unspecified';
  if (MEDIUM_TYPE.includes(s)) return s;
  return MEDIUM_LABEL_TO_CODE[s] || 'unspecified';
}

// "İkinci göz" rolleri: metni düzeltir ama ONAY VEREMEZ. Kararı bilirkişi
// verir. Bu rollerin düzeltmesi `proposal` (öneri) olarak saklanır; bilirkişi
// kabul veya reddeder. Rapor bu yüzden hiçbir zaman "Onaylandı" yazmaz.
// v2.66: 'observer' (Gözlemci) de eklendi. Gözlemci SADECE bakar; onay
// vermesi adli belgede kabul edilemez. Düzeltmesi öneri olarak saklanır.
// TEK KAYNAK (v2.204): roller ve yetkileri `TEAM_ROLE_DEFS` bayraklarından
// türetilir; ayrı liste tutulmaz.
export const SECOND_EYES_ROLES = TEAM_ROLE_DEFS.filter((d) => d.secondEyes).map((d) => d.key);
export const isSecondEyesRole = (role) => SECOND_EYES_ROLES.includes(role);

// Onay yetkisi: yalnız dosya sorumlusu ve bilirkişi. Onay kararı hukuken
// bilirkişinindir; uygulama bu yetkiyi başkasına vermez.
export const APPROVER_ROLES = TEAM_ROLE_DEFS.filter((d) => d.approver).map((d) => d.key);
export const canApproveRole = (role) => APPROVER_ROLES.includes(role);

// OBS_LABEL artık yukarıda `OBS_DEFS`ten türetilir (v2.203); burada kopya yok.

// ---- 4. Kimlik üretimi ----------------------------------------------------
// Tarayıcıda crypto.randomUUID varsa o kullanılır; yoksa zaman + sayaç.
let idCounter = 0;
export function newId(prefix = 'x') {
  const g = globalThis;
  let core;
  if (g.crypto && typeof g.crypto.randomUUID === 'function') {
    core = g.crypto.randomUUID().replace(/-/g, '').slice(0, 12);
  } else {
    idCounter = (idCounter + 1) % 1e6;
    core = Date.now().toString(36) + idCounter.toString(36).padStart(4, '0');
  }
  return `${prefix}_${core}`;
}

// ---- 5. Boş varlıklar -----------------------------------------------------
// Varsayılanlar TEK yerde. Yeni alan eklendiğinde yalnız burayı değiştirmek
// yeterli; doğrulayıcı eksik alanı buradan tamamlar.

export function emptyTeamMember(over = {}) {
  return {
    id: newId('tm'),
    name: '',
    role: 'expert',
    registryNo: '',
    institution: '',
    email: '',
    phone: '',
    ...over
  };
}

export function emptyQuestion(over = {}) {
  return {
    id: newId('q'),
    no: '', // Görevlendirme yazısındaki numara (varsa)
    question: '',
    answer: '',
    // Cevap düzenleme sayacı; bölümdeki textRev ile aynı mantık.
    answerRev: 0,
    // Dayanak artık serbest metin değil: bölümlere işaret eder.
    evidence: [], // [{ materialId, segmentId, note }]
    basisNote: '', // Serbest açıklama (delil işaretine ek)
    answeredBy: '', // teamMember.id
    ...over
  };
}

export function emptySpeaker(over = {}) {
  return {
    id: newId('sp'),
    // Standart konuşmacı kodu: S1, S2, S3… Rapor ve bölüm listesi bunu
    // kullanır. Serbest metin etiket (`label`) tanımlayıcı addır ("Kiracı").
    code: '',
    label: '', // Uzmanın verdiği etiket ("Kiracı", "Ev sahibi")
    role: 'unspecified',
    gender: 'unspecified',
    ageRange: '',
    notes: '',
    // Etiketin dayanağı (v2.791): none | expert | self | third | measure | document.
    basis: 'none',
    // DOSYA GENELİ KİŞİ BAĞI (v2.205). Aynı kişi birden çok kayıtta
    // görünüyorsa uzman bu alanla `case.speakers[]` kaydına bağlar. Boşsa
    // konuşmacı yalnız bu kayda özgüdür (eski davranış).
    personId: '',
    // Kayıtlar arası eşleştirme güveni (v2.693): none | confirmed | uncertain | different.
    match: 'none',
    // Rol etiketi (v2.693): none | child | phone | background. Kimlik değildir.
    roleTag: 'none',
    // Ölçüm sonucu; ölçülmediyse null (0 değil — 0 Hz diye bir perde yok).
    pitchHz: null,
    pitchSamples: 0,
    measuredAt: null,
    // DOĞRULANDI KİLİDİ (v2.264): uzman "bu kişi şu etiketle doğrudur" dediğinde
    // kart kilitlenir (yanlışlıkla değişmez). Boş = doğrulanmadı. Rapora
    // "doğrulandı" notu olarak yazılır; onay DEĞİLDİR (bölüm onayı ayrıdır).
    verifiedAt: '',
    verifiedBy: '',
    ...over
  };
}

/** Dosya geneli kişi (case-level registry) — v2.205. */
export function emptyCaseSpeaker(over = {}) {
  return {
    id: newId('ps'),
    // Eski iç kod (K1, K2…). Yeni dosyalarda kullanılmaz; rapor A/B/C gösterir.
    code: '',
    // Dosya geneli kişi kodu (A, B, C…). Raporun görünen kodu budur.
    courtCode: '',
    label: '', // "Kiracı", "Ev sahibi"…
    role: 'unspecified',
    gender: 'unspecified',
    ageRange: '',
    notes: '',
    // Etiketin dayanağı (v2.791); rapor cümlesi buradan üretilir.
    basis: 'none',
    ...over
  };
}

export function emptySegment(over = {}) {
  const out = {
    id: newId('sg'),
    start: '', // 'HH:MM:SS.mmm'
    end: '',
    speakerId: '', // speakers[].id — ad değil
    speaker: '', // görünen ad (kod S1..; raporda kod + etiket)
    // İÇ İÇE (EŞZAMANLI) BÖLÜMÜN ANA SATIRI (v2.834): ana konuşmacı susmadan
    // araya giren karşılık, ana bölümün kimliğine bağlanır. Bağ ADLA veya
    // sıra numarasıyla değil KİMLİKLE kurulur; eski kayıtta boşsa iç içelik
    // zaman kapsamasından türetilir.
    parentId: '',
    // KONUŞMACI ÖN-ATAMASI (v2.301): bölümün konuşmacısı otomatik (anonim
    // benzerlik kümelemesiyle) önerildi mi? Uzman atamayı değiştirince temizlenir.
    // Kimlik tespiti DEĞİLDİR; yalnız "gözden geçir" işaretidir.
    speakerAuto: false,
    text: '', // bilirkişinin onayladığı/düzelttiği metin
    // OTOMATİK ÇÖZÜMLEME ÇIKTISI, ayrı saklanır ve ASLA üzerine yazılmaz.
    // Adli incelemede "modelin ne ürettiği" ile "bilirkişinin neyi
    // onayladığı" ayrı belgelerdir. `text` düzenlendikçe bu alan değişmez;
    // rapor farkı gösterebilir. v2.83'te eklendi (öncesinde model çıktısı
    // yalnız history'de kalıyordu ve 10 sürümden sonra SİLİNİYORDU).
    asrText: '',
    asrModel: '', // çıktıyı üreten model kimliği
    asrAt: '', // çözümleme zamanı (ISO)
    // Metin düzenleme sayacı. Birleştirmede hangi tarafın metninin daha yeni
    // olduğunu belirler. Duvar saati değil sayaç kullanılır: iki bilgisayarın
    // saati kayabilir, sayaç kaymaz.
    textRev: 0,
    // İkinci gözün (yardımcı/kontrol eden) önerdiği metin. Bilirkişi kabul
    // edene kadar `text` değişmez. { text, by, at, baseText }
    proposal: null,
    lastEditBy: '', // teamMember.id — son düzenleyen
    // Kontrol kararını KİMİN verdiği (v2.122). `lastEditBy` metin düzenleyeni
    // tutar; onay veren kişi metne dokunmadan dinleyip onaylayabilir. Birleştirme
    // onayı bu alanla doğrular; yoksa `lastEditBy`ye düşer (eski kayıt).
    reviewedBy: '', // teamMember.id — son kontrol kararını veren
    reviewedAt: '', // karar zamanı (ISO)
    review: 'pending',
    obs: emptyObs(),
    history: [], // [{ text, at, actor }]
    silence: null, // analyzeSilence çıktısı
    words: [], // [{ t, d, w }] — kelime zamanlaması (varsa)
    ...over
  };
  // `over.obs` KISMİ olabilir; bilinen anahtarların hepsi bulunmalı (v2.203).
  // Bilinmeyen (ileri sürüm) anahtarlar korunur.
  out.obs = { ...out.obs, ...emptyObs(out.obs) };
  return out;
}

export function emptyLevels(over = {}) {
  return {
    ok: false,
    schema: 0, // app.js LEVELS_SCHEMA ile karşılaştırılır
    ...over
  };
}

export function emptyMaterial(over = {}) {
  return {
    id: newId('mt'),
    // Dosya gerçekleri (değişmez)
    fileName: '',
    mimeType: '',
    sizeBytes: 0,
    durationSec: 0,
    sha256: '',
    tech: { codec: '', channels: 0, sampleRate: 0, bitDepth: 0 },
    addedAt: '',
    synthetic: false,

    // Durum (kod)
    status: 'pending',
    statusNote: '', // Hata/iptal açıklaması
    transcribedWithModel: '',
    transcribedAt: '',

    // İçerik
    segments: [],
    speakers: [],
    referenceSegments: [], // Test referansı: [{ start, end, speaker, text }] (WER kaldırıldı)
    expectedText: '', // eski referans metni (WER kaldırıldı; veri korunur)

    // Ölçüm
    levels: null, // emptyLevels() veya null
    // v2.718 — Boşluk (bölümlenmemiş aralık) kontrol beyanı. Uzman boşlukları
    // dinleyip "konuşma yok" dediyse imza saklanır; boşluklar değişince imza
    // uyuşmaz ve beyan geçersiz sayılır. Otomatik beyan ÜRETİLMEZ.
    gapReview: null, // { sig: string, at: ISO }
    // KONUŞMACI SES TUTARLILIĞI (v2.265): bölüm bazında ölçülen perde + profil
    // + işaretler. Türetilmiş ölçümdür; kimlik tespiti DEĞİLDİR. Yoksa null.
    voiceCheck: null,
    voiceEmbed: null, // konuşmacı gömme ölçümü ÖZETİ (vektör saklanmaz; v2.279)
    spectrogramReviewedAt: null,

    // Delil
    origin: {
      mediumType: 'unspecified',
      mediumLabel: '',
      deliveredBy: '',
      // Teslim edenin sicili/kayıt no (varsa). Kurumdan kuruma değişir; TCKN
      // istenmez, doğrulanmaz, zorunlu değildir.
      deliveredByRegistry: '',
      deliveredAt: '',
      // Teslim yeri (ör. mahkeme/merci). Kapalı zarf içinde elden teslim gibi
      // teslim şekli ayrı bir alandır; burada yalnız YER tutulur.
      deliveryPlace: '',
      // Kaydı yapan CİHAZ ve kayıt TARİHİ (dosya metadata'sından veya uzman
      // beyanından). Bilinmiyorsa boş kalır; rapora "bilinmiyor" yazılır.
      // Edinme yöntemi/aracı buraya YAZILMAZ (v2.213).
      recordingDevice: '',
      recordingAt: '',
      // ORTAMDAN GÖZLENEN dosya zamanları (v2.216). Bunlar KAYIT ZAMANI
      // DEĞİLDİR: kopyalama, dosya sistemi ve saat dilimi ile değişir.
      // Yalnız edinme sırasında okunan değerlerdir; beyan değildir.
      fileTimes: { createdAt: '', modifiedAt: '', accessedAt: '' },
      // GÖMÜLÜ METADATA (v2.217): dosyanın KENDİ beyanı. Doğrulanmamıştır;
      // "kayıt zamanı" değil, "cihaz beyanı"dır. Rapora ancak kullanıcı
      // açarsa girer (report.includeEmbedded).
      embedded: {
        source: '',
        container: '',
        recordingAt: '',
        encodingAt: '',
        releaseAt: '',
        software: '',
        readAt: '',
        reader: 0
      },
      // Eski tek alan (v2.212 ve öncesi). Görüntülemede yalnız gerçek cihaz
      // metni ise kullanılır; edinme metni buraya karışmış kayıtlar yok sayılır.
      deviceInfo: '',
      // Delil paketinden geldiyse edinme tutanağı (v2.208). Cihaz bilgisi
      // EDİNME ARACININ BEYANIDIR; uygulama cihazı görmez.
      acquisition: null
    },
    lastVerify: null, // { at, ok, hash }
    log: [],

    ...over
  };
}

// UZMANLIK ALANI varsayılanı TEK KAYNAK (v2.336). Kullanıcı dosya künyesinden
// değiştirebilir; boş bırakılırsa bu metin kullanılır.
// v2.363: kapakta iki satıra ayrılır — `56.12 – BAŞLIK` ve parantezli not.
export const DEFAULT_EXPERT_FIELD =
  '56.12 – Ses Kayıtlarının Metin Haline Dönüştürülmesi (Yargı mercilerince Ses ve Görüntü Bilişim Sisteminin Kullanılması Hariç)';
// Eski varsayılanlar TAM metne çekilir; ÖZEL yazılmış metin korunur. Karşılaştırma
// boşluk/büyük-küçük harf duyarsızdır (Türkçe küçültme ile).
const LEGACY_EXPERT_DEFAULTS = [
  '56.12',
  '56.12 – Ses kayıtlarının metin hâline dönüştürülmesi',
  '56.12 Ses Kayıtlarının Metin Haline Dönüştürülmesi (Yargı Mercilerince Ses ve Görüntü Bilişim Sisteminin Kullanılması Hariç)'
];
export function normalizeExpertField(v) {
  const s = str(v).trim();
  if (!s) return DEFAULT_EXPERT_FIELD;
  const norm = (x) => x.replace(/\s+/g, ' ').trim().toLocaleLowerCase('tr-TR');
  const n = norm(s);
  if (LEGACY_EXPERT_DEFAULTS.some((d) => norm(d) === n)) return DEFAULT_EXPERT_FIELD;
  return s;
}
// Uzmanlık alanı metnini kapak satırlarına ayırır (v2.363):
//   "56.12 – Ses ... (Yargı ... Hariç)"
//   → { code:'56.12', title:'Ses ...', main:'56.12 – Ses ...', note:'(Yargı ... Hariç)' }
// Kod yoksa `main` metnin kendisidir. Uydurma kod üretilmez.
export function expertFieldParts(v) {
  // Kısa kod/eski varsayılan da TAM metne çekilir: ayrıştırıcı her çağrıldığında
  // normalize eder. Böylece normalizeCase'ten geçmemiş (bellek/test/göç) kayıt da
  // kapakta tam satırı gösterir; '56.12' tek başına kalmaz.
  const s = normalizeExpertField(v);
  const i = s.indexOf('(');
  const mainRaw = (i >= 0 ? s.slice(0, i) : s).trim();
  const note = i >= 0 ? s.slice(i).trim() : '';
  const m = mainRaw.match(/^(\d{2}\.\d{2})\s*(?:[–-]\s*)?(.+)$/);
  const code = m ? m[1] : '';
  const title = m ? m[2].trim() : mainRaw;
  return { code, title, main: code ? `${code} – ${title}` : title, note };
}

// ---- 5b. Rapor bölüm görünürlüğü (v2.219) --------------------------------
// RAPOR PARAMETRİKTİR: tüm bölümler hazır tutulur; bilirkişi her birini
// açıp kapatabilir. Anahtar (key) sabittir, başlık arayüzde `REPORT_TEXT`ten
// gelir. Varsayılan AÇIK: mevcut rapor görünümü değişmez.
// DİKKAT: yeni anahtar eklerken hem buraya hem `emptyCase.report.sections`
// hem `normalizeReportSections` hem arayüz gruplarına ekleyin; aksi hâlde
// normalize sırasında alan sessizce düşer (v2.212 dersi).
// `title` = numarasız başlık. Ana bölümlerin (s1…s7) numarası AÇIK ve SIRALI
// bölümlere göre TÜRETİLİR (v2.227): bölüm kapatılınca numarada boşluk kalmaz.
// `def` = varsayılan açık mı. Sıra `REPORT_BODY_ORDER` ile verilir; kullanıcı
// `case.report.layout.order` ile değiştirebilir.
export const REPORT_SECTION_DEFS = [
  // Künye (v2.431): dosya kimliği AYRI bölümdür. Kapatılabilir bir bölümün
  // içinde kalmaz; "görevlendirme" bölümü kapatılsa da mahkeme/dosya no kalır.
  // KAPAK (v2.433): isteğe bağlı ön sayfa. NUMARASIZ ve kendi sayfasında.
  // Varsayılan KAPALI: mevcut rapor görünümü değişmez.
  { key: 'cover', def: false, group: 'scope', title: 'KAPAK', unnumbered: true },
  // İÇİNDEKİLER (v2.434): isteğe bağlı, NUMARASIZ, kendi sayfası. Yalnız
  // numaralı bölümleri listeler; sayfa numarası yazmaz. Varsayılan KAPALI.
  { key: 'contents', def: false, group: 'scope', title: 'İÇİNDEKİLER', unnumbered: true },
  // RAPOR ÖZETİ (v2.753): okuma kılavuzu; numarasız, yeni iddia yok.
  // Varsayılan KAPALI: eski dosyalar sessizce değişmez. Yeni dosyada
  // `freshCase` tüm bölümleri açtığı için açık gelir; kullanıcı kapatabilir.
  { key: 'summary', def: false, group: 'scope', title: 'RAPOR ÖZETİ', unnumbered: true },
  // Anahtar `identity`: eski sürümlerde kullanılmış `kunye` anahtarıyla
  // ÇAKIŞMAZ (o anahtar kaldırılmıştı; eski dosyalarda false kalmış olabilir).
  { key: 'identity', def: true, group: 'scope', title: 'KÜNYE' },
  // Görev, kapsam ve yöntem
  { key: 'assignment', def: true, group: 'scope', title: 'GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI' },
  { key: 'questions', def: true, group: 'scope', title: 'BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR' },
  { key: 'examinedItems', def: true, group: 'scope', title: 'BİLİRKİŞİDEN GÖZLEMLENMESİ VE İNCELENMESİ İSTENEN MADDİ UNSURLAR' },
  { key: 'method', def: true, group: 'scope', title: 'İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR' },
  // Delilin kimliği ve güvenilirliği
  { key: 'origin', def: true, group: 'evidence', title: 'KAYIT KÖKENİ VE TESLİM BİLGİLERİ' },
  { key: 'packagingRecord', def: true, group: 'evidence', title: 'ZARF/AMBALAJ AÇMA, KAPATMA VE MÜHÜRLEME TUTANAĞI' },
  { key: 'embeddedInfo', def: true, group: 'evidence', title: 'DOSYAYA GÖMÜLÜ BİLGİLER (DOSYA ETİKETİ)' },
  { key: 'acquisition', def: true, group: 'evidence', title: 'DELİL EDİNME VE DOĞRULAMA' },
  { key: 'integrity', def: false, group: 'evidence', title: 'ORİJİNALİN KORUNMASI VE BÜTÜNLÜK KAYDI' },
  // v2.668 — GÖRSEL BAĞLAM: isteğe bağlı, varsayılan KAPALI. Yalnızca
  // bağlam içindir; görüntü içeriği incelenmez. Mevcut "bölümü belge ekine
  // taşı" özelliğiyle EK-N'ye taşınabilir.
  { key: 'visualContext', def: false, group: 'evidence', title: 'KAYIT ORTAMINA İLİŞKİN GÖRSEL BAĞLAM' },
  // Bulgular
  { key: 'findings', def: true, group: 'findings', title: 'KAYIT BAZINDA BULGULAR VE DEŞİFRE' },
  { key: 'readingText', def: true, group: 'findings', title: 'OKUMA METNİ' },
  // Ölçümler ve konuşmacılar
  { key: 'speakers', def: true, group: 'measure', title: 'KONUŞMACILAR' },
  { key: 'speakerDurations', def: true, group: 'measure', title: 'KONUŞMACI SÜRELERİ' },
  { key: 'levels', def: false, group: 'measure', title: 'SES SEVİYESİ VE KIRPILMA ÖLÇÜMÜ' },
  // Değerlendirme ve sonuç
  { key: 'answers', def: true, group: 'assess', title: 'GÖREVLENDİRME SORULARINA CEVAPLAR' },
  { key: 'limits', def: true, group: 'assess', title: 'ANLAŞILABİLİRLİK VE TEKNİK SINIRLILIKLAR' },
  { key: 'conclusion', def: true, group: 'assess', title: 'GEREKÇELİ SONUÇ' },
  // Teknik ayrıntı ve beyanlar
  { key: 'tech', def: false, group: 'detail', title: 'TEKNİK ÖZELLİKLER VE İNCELEME ORTAMI' },
  // Tutanak ve kayıtlar (eski ek içerikleri — artık düz bölüm)
  { key: 'handoverRecord', def: true, group: 'records', title: 'MATERYAL TESLİM VE İADE TUTANAĞI' },
  { key: 'fileInventory', def: true, group: 'records', title: 'DOSYA TEKNİK ENVANTERİ' },
  { key: 'custodyLog', def: true, group: 'records', title: 'ZİNCİRLEME MUHAFAZA / İŞLEM GÜNLÜĞÜ' },
  { key: 'notationKey', def: true, group: 'records', title: 'DEŞİFRE GÖSTERİM ANAHTARI' },
  { key: 'legalBasis', def: true, group: 'records', title: 'HUKUKİ VE YÖNTEMSEL DAYANAKLAR' },
  // Kapanış
  { key: 'signature', def: true, group: 'close', title: 'İMZA VE ALT BİLGİ' }
];
export const REPORT_SECTION_KEYS = REPORT_SECTION_DEFS.map((d) => d.key);
// v2.575 — ARAYÜZ KISA ADLARI. Rapor başlığı `title`dan (resmî, uzun) gelir;
// bu harita yalnız ray/iskelet/arama gibi dar alanlarda kullanılır. Kullanıcı
// başlığı düzenlediyse her zaman kendi başlığı görünür.
export const REPORT_SHORT_LABELS = {
  cover: 'Kapak',
  contents: 'İçindekiler',
  summary: 'Rapor özeti',
  identity: 'Künye',
  assignment: 'Görevlendirme',
  questions: 'Sorular',
  examinedItems: 'Maddi unsurlar',
  method: 'Yöntem',
  origin: 'Kayıt kökeni',
  packagingRecord: 'Zarf/ambalaj',
  embeddedInfo: 'Gömülü bilgiler',
  acquisition: 'Delil edinme',
  integrity: 'Bütünlük',
  visualContext: 'Görsel bağlam',
  findings: 'Bulgular',
  readingText: 'Okuma metni',
  speakers: 'Konuşmacılar',
  speakerDurations: 'Konuşmacı süreleri',
  levels: 'Ses seviyesi',
  answers: 'Cevaplar',
  limits: 'Sınırlılıklar',
  conclusion: 'Gerekçeli sonuç',
  tech: 'Teknik ortam',
  handoverRecord: 'Materyal teslim',
  fileInventory: 'Envanter',
  custodyLog: 'Muhafaza günlüğü',
  notationKey: 'Gösterim anahtarı',
  legalBasis: 'Hukuki dayanak',
  signature: 'İmza'
};
/** Grup anahtarı yalnız meta veridir; iskelette başlık olarak ÇİZİLMEZ. */
export const REPORT_SECTION_GROUPS = ['scope', 'evidence', 'findings', 'measure', 'assess', 'detail', 'records', 'close'];
// v2.380 — eski anahtar adları → yeni nötr adlar. Göç TEK yerde.
export const REPORT_KEY_ALIASES = {
  // v2.436 — opak `s1…s6` ve Türkçe `kapak`/`toc` anahtarları anlamlı adlara
  // taşındı. Eski dosyalar bu eşlemeyle okunur (veri kaybı yok).
  s1: 'assignment',
  s2: 'questions',
  s3: 'examinedItems',
  s4: 'method',
  s5: 'findings',
  s6: 'conclusion',
  kapak: 'cover',
  toc: 'contents',
  reading: 'readingText',
  embedded: 'embeddedInfo'
};
// Eski "ek" içerikleri artık düz bölüm anahtarlarıdır (EK kavramı YOK).
export const REPORT_RECORD_ALIASES = {
  ek1: 'handoverRecord',
  ek2: 'fileInventory',
  ek3: 'custodyLog',
  ek4: 'notationKey',
  ek6: 'legalBasis'
};
export function mapReportKey(key) {
  const k = String(key || '');
  return REPORT_KEY_ALIASES[k] || REPORT_RECORD_ALIASES[k] || k;
}

// KAPAK/ön bölüm ve İMZA yapısaldır: sırası sabittir. Gövde bölümleri
// kullanıcı tarafından sıralanabilir; sıra `case.report.layout.order`'dadır.
export const REPORT_FRONT_KEYS = [];
export const REPORT_NUMBERING = ['auto', 'letters', 'none'];

/** Okuma metni görünümü — TEK KAYNAK (v2.696). */
export const REPORT_READING_SCHEME_DEFS = [
  { key: 'court', label: 'A/B/C (mahkeme okuması)' },
  { key: 'record', label: 'S1/S2 (resmî transcript)' },
  { key: 'numbered', label: 'Konuşmacı 1/2' }
];
const REPORT_READING_SCHEME_OPT = defineOptions(REPORT_READING_SCHEME_DEFS);
export const REPORT_READING_SCHEMES = REPORT_READING_SCHEME_OPT.keys;
export const REPORT_READING_SCHEME_LABEL = REPORT_READING_SCHEME_OPT.label;
export const REPORT_READING_ALIGN_DEFS = [
  { key: 'both', label: 'İki yana yaslı' },
  { key: 'left', label: 'Sola yaslı' }
];
const REPORT_READING_ALIGN_OPT = defineOptions(REPORT_READING_ALIGN_DEFS);
export const REPORT_READING_ALIGNS = REPORT_READING_ALIGN_OPT.keys;
export const REPORT_READING_ALIGN_LABEL = REPORT_READING_ALIGN_OPT.label;
export const REPORT_READING_DENSITY_DEFS = [
  { key: 'comfortable', label: 'Rahat' },
  { key: 'compact', label: 'Sıkı' }
];
const REPORT_READING_DENSITY_OPT = defineOptions(REPORT_READING_DENSITY_DEFS);
export const REPORT_READING_DENSITIES = REPORT_READING_DENSITY_OPT.keys;
export const REPORT_READING_DENSITY_LABEL = REPORT_READING_DENSITY_OPT.label;
export function normalizeReadingScheme(v) {
  const s = str(v);
  return REPORT_READING_SCHEMES.includes(s) ? s : 'court';
}
export function normalizeReadingAlign(v) {
  const s = str(v);
  return REPORT_READING_ALIGNS.includes(s) ? s : 'both';
}
export function normalizeReadingDensity(v) {
  const s = str(v);
  return REPORT_READING_DENSITIES.includes(s) ? s : 'comfortable';
}
// Geriye uyum: numara artık ÇİZİLEN her bölüme verilir (v2.289). Bu liste
// yalnız eski çağrılar için tutulur.
export const REPORT_MAIN_KEYS = ['assignment', 'questions', 'examinedItems', 'method', 'findings', 'conclusion'];
export const REPORT_BODY_ORDER = [
  // v2.435 — SIRA TEK KAYNAK: içindekiler (numarasız), numaralı içeriğin
  // ÖNÜNDE: kapak → içindekiler → künye → görevlendirme…
  'cover',
  'contents',
  'summary',
  'identity',
  'assignment',
  'questions',
  'examinedItems',
  'method',
  'origin',
  'packagingRecord',
  'embeddedInfo',
  'acquisition',
  'integrity',
  'visualContext',
  'findings',
  'readingText',
  'speakers',
  'speakerDurations',
  'levels',
  'answers',
  'limits',
  'conclusion',
  'tech',
  'handoverRecord',
  'fileInventory',
  'custodyLog',
  'notationKey',
  'legalBasis'
];
// v2.409 — RAPOR İÇİ EK KATMANI KALDIRILDI.
// Eski dosyaların verisi kaybolmaz: eke taşınmış bölümler gövdeye açılır,
// özel ek metni serbest bloğa dönüşür (aşağıdaki göç yardımcıları).
// Aşağıdaki başlıklar YALNIZ eski `reportAnnex` belge eklerinin etiketini
// korumak için tutulur; yeni dosyada kullanılmaz.
const LEGACY_ANNEX_TITLES = {
  ek1: 'MATERYAL TESLİM VE İADE TUTANAĞI',
  ek2: 'DOSYA TEKNİK ENVANTERİ',
  ek3: 'ZİNCİRLEME MUHAFAZA / İŞLEM GÜNLÜĞÜ',
  ek4: 'DEŞİFRE GÖSTERİM ANAHTARI',
  ek5: 'SON KONTROL LİSTESİ',
  ek6: 'HUKUKİ VE YÖNTEMSEL DAYANAKLAR',
  ek7: 'KAYIT KÖKENİ, EDİNME VE GÖMÜLÜ METADATA',
  ek8: 'KONUŞMACILAR, ÖLÇÜMLER VE İNCELEME ÖZETİ',
  ek9: 'TEKNİK ORTAM, KALİTE VE BEYANLAR',
  ek10: 'YARDIMCI BİLGİLER VE YÖNTEM AYRINTISI'
};
function legacyAnnexTitle(key) {
  const k = mapReportKey(key);
  const def = REPORT_SECTION_DEFS.find((d) => d.key === k);
  if (def) return def.title;
  return LEGACY_ANNEX_TITLES[key] || 'Ek';
}
/** Rapor düzeni: gövde sırası + ebeveyn haritası. Ek katmanı yoktur (v2.409). */
export function emptyReportLayout(over = {}) {
  return { order: [...REPORT_BODY_ORDER], parent: {}, ...over };
}
/**
 * Kullanıcı sırasında EKSİK kanonik anahtarları kanonik komşularına yerleştirir.
 * Yeni bölüm eklendiğinde eski kayıtta anahtar yoktur; sona eklemek bölümü
 * eklerden/imzadan SONRA çıkarır (sessiz sıra bozulması). Bu yüzden her eksik
 * anahtar, kanonik sırada kendisinden önce gelen ve listede BULUNAN ilk
 * anahtarın hemen ardına girer; böyle bir komşu yoksa başa.
 */
export function insertMissingInCanonicalOrder(order, canonical) {
  const list = (Array.isArray(order) ? order : []).filter((k) => typeof k === 'string');
  const canon = Array.isArray(canonical) ? canonical : [];
  for (let ci = 0; ci < canon.length; ci++) {
    const key = canon[ci];
    if (list.includes(key)) continue;
    let at = 0;
    for (let j = ci - 1; j >= 0; j--) {
      const idx = list.indexOf(canon[j]);
      if (idx >= 0) {
        at = idx + 1;
        break;
      }
    }
    list.splice(at, 0, key);
  }
  return list;
}
/**
 * Eksik/bozuk düzeni güvenli hâle getirir. Gövdede bilinmeyen anahtar
 * düşürülür; eksik bölüm kanonik komşusunun yanına eklenir (sona değil).
 * Eklerde yerleşik ve özel (xN) anahtarlar korunur; geçersiz anahtar
 * düşürülür (veri kaybı yok).
 */
export function normalizeReportLayout(src) {
  const base = emptyReportLayout();
  if (!src || typeof src !== 'object') return base;
  const seen = new Set();
  const order = [];
  const srcOrder = Array.isArray(src.order) ? src.order : [];
  for (const k0 of srcOrder) {
    // v2.380: eski anahtar adları yeni nötr ada çevrilir; EK/s7 düşer.
    const k = mapReportKey(k0);
    if (k === 'annex' || k === 's7') continue;
    // v2.287: serbest blok anahtarları (`free:<id>`) korunur.
    if ((REPORT_BODY_ORDER.includes(k) || isFreeBlockKey(k)) && !seen.has(k)) {
      order.push(k);
      seen.add(k);
    }
  }
  // v2.261: eksik anahtarlar kanonik komşusunun yanına girer. Böylece yeni
  // bölüm (answers/limits/integrity) eski kayıtta da doğru yerde çıkar;
  // sona eklenirse eklerden ve imzadan sonra görünürdü.
  const filled = insertMissingInCanonicalOrder(order, REPORT_BODY_ORDER);
  order.length = 0;
  order.push(...filled);

  // v2.297 — ebeveyn haritası + derinlik-önce sıra.
  const parent = {};
  const srcParent = src.parent && typeof src.parent === 'object' ? src.parent : {};
  const inOrder = new Set(order);
  for (const [k0, p0] of Object.entries(srcParent)) {
    const k = mapReportKey(k0);
    const p = mapReportKey(p0);
    if (inOrder.has(k) && inOrder.has(p) && k !== p) parent[k] = p;
  }
  for (const k of Object.keys(parent)) {
    let cur = parent[k], guard = 0;
    while (cur && guard++ < 100) {
      if (cur === k) { delete parent[k]; break; }
      cur = parent[cur];
    }
  }
  const children = new Map();
  for (const k of order) {
    const p = parent[k] || '';
    if (!children.has(p)) children.set(p, []);
    children.get(p).push(k);
  }
  const dfs = [];
  const walk = (p) => {
    for (const k of children.get(p) || []) { dfs.push(k); walk(k); }
  };
  walk('');
  for (const k of order) if (!dfs.includes(k)) dfs.push(k);
  const out = { ...src, order: dfs, parent };
  // v2.409 — eski rapor içi ek alanları normalize çıktısında KALMAZ.
  delete out.annexOrder;
  delete out.annexes;
  delete out.annexMeta;
  return out;
}

// ---- 5b-3. Rapor tabloları: sütun görünürlüğü (v2.235) --------------------
// TEK KAYNAK: tablo → sütun anahtarları ve Türkçe etiketler. Kapatılan alan
// üç çıktıda da (HTML/DOCX/UDF) basılmaz. VERİ SİLİNMEZ; yalnız gösterim.
// v2.552 — SADE ENVANTER: ana raporda yalnız ad/biçim/boyut/süre; SHA-256,
// kanal ve örnekleme hızı gizlenir (veri pakette ve Rapor alanları’nda kalır).
export const SADE_INVENTORY_HIDDEN = ['channels', 'sampleRate', 'createdAt', 'modifiedAt', 'sha256'];
export const REPORT_COLUMN_TABLES = {
  inventory: ['name', 'format', 'size', 'duration', 'channels', 'sampleRate', 'createdAt', 'modifiedAt', 'sha256'],
  // v2.664 — Dizin ağacı ayrıntıları: her satır kullanıcı tarafından açılıp kapanır.
  tree: ['size', 'counts', 'types', 'legend', 'duration', 'created', 'modified'],
  origin: ['name', 'mediumType', 'mediumLabel', 'deliveredBy', 'deliveredAt', 'deliveryPlace', 'recordingDevice', 'recordingAt'],
  acquisition: ['name', 'device', 'label', 'serial', 'method', 'tool', 'operator', 'acquiredAt', 'hashState'],
  levels: ['name', 'peak', 'rms', 'clipped', 'noiseFloor', 'snr', 'extra'],
  // KANIT: konuşmacı KİMLİK (kod) ve ETİKET ayrı sütunlardır (v2.281).
  // Tek hücrede "S1 · Kiracı" yazmak, mahkemenin kodu ve adı ayrı okumasını
  // ve ayrı açıp kapatmasını engelliyordu.
  // v2.760 — Bölüm no ilk sütun; başlık "NO", değer B001.
  // v2.771 — Kişi kodu ve kişi etiketi AYRI sütun: kayıt içi S1/S2 korunur.
  // v2.836 — İÇİNDE OLDUĞU SATIR: iç içe (eşzamanlı) satırın ana satırının
  // zaman aralığı. VARSAYILAN KAPALI; istenirse açılır, açılmadıkça mevcut
  // tabloların genişliği değişmez. Kod (B012) yerine ARALIK yazılır: NO sütunu
  // varsayılan kapalı olduğu için koda başvurmak okuyucuyu yanıltırdı.
  segments: ['segmentNo', 'time', 'parentRow', 'speakerCode', 'speakerLabel', 'personCode', 'personLabel', 'text', 'review', 'obs'],
  // v2.793 — DOSYA GENELİ KİŞİLER (A/B/C). Kayıt içi konuşmacılar ayrı tabloda.
  speakers: ['code', 'label', 'material', 'role', 'basis', 'gender', 'age', 'pitch', 'parts'],
  // v2.793 — KAYIT KONUŞMACILARI (S1/S2): her kayıtta yeniden başlar; kişi bağı sütunu.
  recordSpeakers: ['code', 'label', 'material', 'personCode', 'role', 'basis', 'chapters'],
  speakerDurations: ['code', 'label', 'material', 'chapters', 'duration', 'span'],
  materialSpeakers: ['code', 'label', 'personCode', 'personLabel', 'role', 'basis', 'chapters', 'duration', 'span', 'notes'],
  // v2.392 — Eksik kalan yedi tablo. Bunlar "Rapor alanları" panelinde
  // sütunlarıyla görünür; kapatılan sütun üç çıktıda da basılmaz.
  physicalItems: ['index', 'type', 'label', 'code', 'serial', 'capacity', 'seal', 'condition', 'related', 'returned'],
  packagingItems: ['index', 'type', 'label', 'seal', 'opened', 'closedAt', 'closedBy', 'newSeal', 'note'],
  custodyLog: ['material', 'time', 'event', 'detail'],
  chronology: ['time', 'event', 'actor', 'record', 'detail'],
  notationKey: ['symbol', 'meaning'],
  embedded: ['name', 'recordingAt', 'encodingAt', 'releaseAt', 'software', 'source'],
  fileTimes: ['name', 'createdAt', 'modifiedAt', 'accessedAt'],
  integrity: ['name', 'sha256', 'verify', 'log'],
  // v2.560 — Envanterin alt tabloları: her parça kendi sütunlarını yönetir.
  diskSummary: ['medium', 'type', 'model', 'serial', 'file', 'size', 'record'],
  unexamined: ['file', 'type', 'status', 'reason'],
  // v2.570 — Mükerrer tablosu ayrı parça; sütunları seçilebilir.
  duplicates: ['role', 'name', 'sha256', 'basis']
};
// v2.557 — Bölüm → tablo eşlemesi: sağ liste ağacında o bölümün sütun çipleri
// gösterilir. Yalnız gösterim; veri ve rapor metni değişmez.
export const REPORT_SECTION_TABLES = {
  fileInventory: ['inventory'],
  origin: ['origin'],
  acquisition: ['acquisition', 'fileTimes'],
  levels: ['levels'],
  findings: ['segments'],
  speakers: ['speakers', 'recordSpeakers'],
  speakerDurations: ['speakerDurations'],
  custodyLog: ['custodyLog', 'chronology'],
  notationKey: ['notationKey'],
  embeddedInfo: ['embedded'],
  integrity: ['integrity'],
  packagingRecord: ['packagingItems'],
  handoverRecord: ['physicalItems'],
  examinedItems: ['physicalItems']
};
export const REPORT_COLUMN_LABELS = {
  tree: {
    size: 'DOSYA BOYUTU',
    counts: 'DOSYA SAYISI',
    types: 'DOSYA TÜRÜ',
    legend: 'AÇIKLAMA SATIRI',
    duration: 'SES SÜRESİ',
    created: 'OLUŞTURULMA TARİHİ',
    modified: 'DEĞİŞTİRİLME TARİHİ'
  },
  inventory: {
    name: 'DOSYA ADI',
    format: 'DOSYA BİÇİMİ',
    size: 'DOSYA BOYUTU',
    duration: 'SÜRE (sa:dk:sn)',
    channels: 'SES KANALI',
    sampleRate: 'ÖRNEKLEME HIZI',
    createdAt: 'OLUŞTURULMA TARİHİ',
    modifiedAt: 'DEĞİŞTİRİLME TARİHİ',
    sha256: 'SHA-256'
  },
  origin: {
    name: 'KAYIT',
    mediumType: 'ORTAM TÜRÜ',
    mediumLabel: 'ORTAM ETİKETİ',
    deliveredBy: 'TESLİM EDEN',
    deliveredAt: 'TESLİM TARİHİ',
    deliveryPlace: 'TESLİM YERİ',
    recordingDevice: 'KAYIT CİHAZI (beyan)',
    recordingAt: 'KAYIT TARİHİ (beyan)'
  },
  acquisition: {
    name: 'KAYIT',
    device: 'DELİL ORTAMI',
    label: 'ETİKET',
    serial: 'SERİ NO',
    method: 'YÖNTEM',
    tool: 'ARAÇ',
    operator: 'OPERATÖR',
    acquiredAt: 'ALINMA',
    hashState: 'PAKET DOĞRULAMASI'
  },
  levels: {
    name: 'KAYIT',
    peak: 'TEPE (dBFS)',
    rms: 'RMS (dBFS)',
    clipped: 'TEPE KIRPILMA',
    noiseFloor: 'GÜRÜLTÜ TABANI',
    snr: 'SİNYAL / GÜRÜLTÜ',
    extra: 'EK ÖLÇÜMLER'
  },
  segments: {
    // v2.760 — NO ilk sütun; değer B001.
    segmentNo: 'NO',
    time: 'ZAMAN',
    parentRow: 'İÇİNDE OLDUĞU SATIR',
    // v2.640 — Kısa başlıklar: "KONUŞMACI" üç sütunda yineleniyordu ve dar
    // sütunda ortadan kırılıyordu. Anlam aynı; kullanıcı panelden değiştirebilir.
    speakerCode: 'KOD',
    speakerLabel: 'ETİKET',
    personCode: 'KİŞİ KODU',
    personLabel: 'KİŞİ ETİKETİ',
    text: 'ÇÖZÜMLENEN KONUŞMA',
    review: 'DURUM',
    obs: 'GÖZLEM'
  },
  speakers: {
    code: 'KİŞİ KODU',
    label: 'KİŞİ ETİKETİ',
    material: 'KAYITLAR',
    role: 'ROL',
    basis: 'DAYANAK',
    gender: 'CİNSİYET',
    age: 'YAŞ ARALIĞI',
    pitch: 'ÖLÇÜLEN PERDE',
    parts: 'EŞLEŞTİRME'
  },
  recordSpeakers: {
    code: 'KONUŞMACI KODU',
    label: 'ETİKET',
    material: 'KAYIT',
    personCode: 'KİŞİ KODU',
    role: 'ROL',
    basis: 'DAYANAK',
    chapters: 'BÖLÜM'
  },
  speakerDurations: {
    code: 'KOD',
    label: 'ETİKET',
    material: 'KAYIT',
    chapters: 'BÖLÜM',
    duration: 'SÜRE (dk:sn)',
    span: 'İLK DUYULMA – SON DUYULMA'
  },
  materialSpeakers: {
    code: 'KOD',
    label: 'ETİKET',
    personCode: 'KİŞİ KODU',
    personLabel: 'KİŞİ ETİKETİ',
    // v2.960 — KAYIT KONUŞMACISI TABLOSU: rol, dayanak ve not sütunları.
    role: 'ROL',
    basis: 'DAYANAK',
    chapters: 'BÖLÜM',
    duration: 'SÜRE (dk:sn)',
    span: 'İLK DUYULMA – SON DUYULMA',
    notes: 'NOT'
  },
  physicalItems: {
    index: 'SIRA',
    type: 'TÜR',
    label: 'MARKA / MODEL',
    code: 'ETİKET',
    serial: 'SERİ NO',
    capacity: 'KAPASİTE',
    seal: 'MÜHÜR / AMBALAJ',
    condition: 'FİZİKÎ DURUM',
    related: 'İLGİLİ KAYIT',
    returned: 'İADE'
  },
  packagingItems: {
    index: 'SIRA',
    type: 'TÜR',
    label: 'MARKA / ETİKET',
    seal: 'MÜHÜR / AMBALAJ',
    opened: 'AÇILDI',
    closedAt: 'KAPATILDI',
    closedBy: 'KAPATAN',
    newSeal: 'YENİ MÜHÜR',
    note: 'NOT'
  },
  custodyLog: { material: 'KAYIT', time: 'ZAMAN', event: 'OLAY', detail: 'AYRINTI' },
  chronology: { time: 'ZAMAN', event: 'OLAY', actor: 'YAPAN', record: 'KAYIT / BELGE', detail: 'AYRINTI' },
  notationKey: { symbol: 'İŞARET', meaning: 'ANLAMI' },
  embedded: {
    name: 'KAYIT',
    recordingAt: 'KAYIT ZAMANI (beyan)',
    encodingAt: 'KODLAMA ZAMANI (beyan)',
    releaseAt: 'SÜRÜM (beyan)',
    software: 'YAZILIM (beyan)',
    source: 'KAYNAK'
  },
  fileTimes: { name: 'KAYIT', createdAt: 'OLUŞTURULMA', modifiedAt: 'DEĞİŞTİRİLME', accessedAt: 'ERİŞİM' },
  integrity: { name: 'KAYIT', sha256: 'SHA-256', verify: 'DOĞRULAMA', log: 'DELİL GÜNLÜĞÜ' },
  diskSummary: { medium: 'ORTAM', type: 'TÜR', model: 'ÜRETİCİ / MODEL', serial: 'SERİ NO', file: 'DOSYA', size: 'BOYUT', record: 'İLGİLİ KAYIT' },
  unexamined: { file: 'DOSYA', type: 'TÜR', status: 'DURUM', reason: 'GEREKÇE' },
  duplicates: { role: 'ROL', name: 'DOSYA', sha256: 'SHA-256', basis: 'DAYANAK' }
};
// Kanıt tablosunda ZORUNLU sütunlar: gizlenemez (adli kayıt bütünlüğü).
export const REPORT_COLUMN_LOCKED = { segments: ['time', 'text'], duplicates: ['sha256'] };
export const REPORT_COLUMN_TABLE_LABELS = {
  inventory: 'Envanter tablosu',
  tree: 'Dizin ağacı ayrıntıları',
  origin: 'Kayıt kökeni tablosu',
  acquisition: 'Delil edinme tablosu',
  levels: 'Ses seviyesi tablosu',
  segments: 'Bulgular deşifre tablosu',
  speakers: 'Kişiler tablosu',
  recordSpeakers: 'Kayıt konuşmacıları tablosu',
  speakerDurations: 'Konuşmacı süreleri',
  materialSpeakers: 'Kayıt konuşmacı tablosu',
  physicalItems: 'Teslim/iade materyalleri',
  packagingItems: 'Açma/kapatma materyalleri',
  custodyLog: 'İşlem günlüğü',
  chronology: 'Delil zinciri kronolojisi',
  notationKey: 'Gösterim anahtarı',
  embedded: 'Gömülü bilgi tablosu',
  fileTimes: 'Dosya zamanları tablosu',
  integrity: 'Bütünlük tablosu',
  diskSummary: 'Dijital ortam bilgisi',
  unexamined: 'Kapsam dışı dosyalar tablosu',
  duplicates: 'Mükerrer dosya tespiti tablosu'
};
// v2.393 — SÜTUN GENİŞLİĞİ TEK MODEL. Ağırlıklar göreli sayılardır; her çıktı
// bunları kendi birimine eşler (HTML yüzde, DOCX twip, UDF columnSpans).
// KURAL: genişlik dizilerini çıktı başına elle yazmayın; buradan türetin.
// Ağırlık yoksa sütun eşit pay alır.
export const REPORT_COLUMN_WEIGHTS = {
  inventory: { name: 14, format: 9, size: 8, duration: 8, channels: 7, sampleRate: 8, createdAt: 11, modifiedAt: 11, sha256: 24 },
  origin: { name: 11, mediumType: 9, mediumLabel: 9, deliveredBy: 9, deliveredAt: 9, deliveryPlace: 10, recordingDevice: 12, recordingAt: 10 },
  acquisition: { name: 10, device: 9, label: 8, serial: 8, method: 8, tool: 8, operator: 10, acquiredAt: 8, hashState: 10 },
  levels: { name: 14, peak: 8, rms: 8, clipped: 9, noiseFloor: 10, snr: 10, extra: 14 },
  // v2.647 — Zaman sütunu içerik kadar; ETİKET sütununa daha fazla pay.
  segments: { segmentNo: 6, time: 10, parentRow: 14, speakerCode: 6, speakerLabel: 12, personCode: 6, personLabel: 10, text: 30, review: 9, obs: 8 },
  speakers: { code: 7, label: 12, material: 11, role: 9, basis: 12, gender: 8, age: 8, pitch: 10, parts: 16 },
  recordSpeakers: { code: 8, label: 16, material: 13, personCode: 8, role: 12, basis: 14, chapters: 8 },
  speakerDurations: { code: 7, label: 13, material: 11, chapters: 9, duration: 14, span: 20 },
  materialSpeakers: { code: 8, label: 12, personCode: 7, personLabel: 12, role: 10, basis: 12, chapters: 9, duration: 12, span: 26, notes: 16 },
  physicalItems: { index: 6, type: 8, label: 12, code: 8, serial: 9, capacity: 8, seal: 9, condition: 10, related: 9, returned: 9 },
  packagingItems: { index: 6, type: 8, label: 12, seal: 10, opened: 8, closedAt: 12, closedBy: 10, newSeal: 10, note: 16 },
  custodyLog: { material: 12, time: 12, event: 16, detail: 30 },
  chronology: { time: 14, event: 24, actor: 16, record: 14, detail: 32 },
  notationKey: { symbol: 14, meaning: 60 },
  embedded: { name: 12, recordingAt: 16, encodingAt: 14, releaseAt: 12, software: 18, source: 14 },
  fileTimes: { name: 16, createdAt: 28, modifiedAt: 28, accessedAt: 28 },
  integrity: { name: 14, sha256: 30, verify: 11, log: 13 },
  duplicates: { role: 14, name: 24, sha256: 30, basis: 32 }
};
/** Verilen sütun anahtarları için göreli ağırlıklar (yoksa 10). */
export function reportColumnWeights(table, keys) {
  const w = REPORT_COLUMN_WEIGHTS[table] || {};
  return (Array.isArray(keys) ? keys : []).map((k) => (Number(w[k]) > 0 ? Number(w[k]) : 10));
}
/** Ağırlıkları `total` birimine ölçekler (tam sayı, toplam = total). */
function scaleColumnWeights(w, total = 100) {
  const n = w.length;
  if (!n) return [];
  const sum = w.reduce((a, b) => a + b, 0) || n;
  const t = Number(total) > 0 ? Number(total) : 100;
  const out = [];
  let acc = 0;
  for (let i = 0; i < n; i++) {
    if (i === n - 1) out.push(Math.max(1, Math.round(t - acc)));
    else {
      const v = Math.max(1, Math.round((w[i] * t) / sum));
      acc += v;
      out.push(v);
    }
  }
  return out;
}
/**
 * Ağırlıkları `total` birimine ölçekler (tam sayı, toplam = total).
 * HTML yüzde (100), DOCX twip (~10206), UDF columnSpans (510) için kullanılır.
 */
export function reportColumnWidths(table, keys, total = 100) {
  return scaleColumnWeights(reportColumnWeights(table, keys), total);
}
// v2.638/v2.639 — ZAMAN SÜTUNU İÇERİĞE TAM OTURUR.
// v2.638'de oran en kötü senaryoya göre (%31) seçilmişti; 1440 px'te sütun
// metinden çok geniş kalıyordu. Artık genişlik, metnin GERÇEK em genişliğinden
// ve seçili yazı tipinden hesaplanır (Times ~%22, Arial ~%24). Ekran
// önizlemesinde ayrıca `fit-time` + `nowrap` ile tarayıcı içeriğe daraltır.
export const REPORT_TIME_COLUMNS = {
  segments: 'time',
  materialSpeakers: 'span',
  speakerDurations: 'span'
};
// Yazı tipi başına rakam genişliği (em). Times rakamları daha dar.
const TIME_FONT_DIGIT_EM = { times: 0.5, arial: 0.556, segoe: 0.556 };
const TIME_TABLE_EM = 56.7; // 510 pt metin genişliği / 9 pt tablo yazısı
const TIME_CELL_PAD_EM = 1.0; // 180 twip hücre dolgusu / 180 twip-em
const TIME_COLUMN_MIN_RATIO = 0.12;
const TIME_COLUMN_MAX_RATIO = 0.4;
/** Zaman metninin genişliği (em). Bilinmeyen karakter 0.5 em sayılır. */
function timeTextEm(text, fontKey) {
  const digit = TIME_FONT_DIGIT_EM[fontKey] || 0.556;
  let em = 0;
  for (const ch of String(text || '')) {
    if (ch >= '0' && ch <= '9') em += digit;
    else if (ch === ':') em += 0.28;
    else if (ch === '.') em += 0.25;
    else if (ch === '–' || ch === '-') em += 0.5;
    else if (ch === ' ') em += 0.25;
    else em += 0.5;
  }
  return em;
}
/**
 * Tablo ağırlıkları; zaman sütunu varsa en uzun metnin gerçek genişliğine
 * göre asgari genişlik verilir. Diğer sütun ağırlıkları DEĞİŞMEZ.
 */
export function reportContentWeights(table, keys, rows, fontKey = 'times') {
  const w = reportColumnWeights(table, keys);
  const timeKey = REPORT_TIME_COLUMNS[table];
  if (!timeKey) return w;
  const ti = keys.indexOf(timeKey);
  if (ti < 0 || !Array.isArray(rows) || !rows.length) return w;
  let maxEm = 0;
  for (const r of rows) {
    const v = r && r[ti] != null ? String(r[ti]) : '';
    if (!v) continue;
    const em = timeTextEm(v, fontKey);
    if (em > maxEm) maxEm = em;
  }
  if (!maxEm) return w;
  const others = w.reduce((a, v, i) => a + (i === ti ? 0 : v), 0);
  if (!others) return w;
  const ratio = Math.min(
    TIME_COLUMN_MAX_RATIO,
    Math.max(TIME_COLUMN_MIN_RATIO, (maxEm + TIME_CELL_PAD_EM) / TIME_TABLE_EM)
  );
  // Zaman sütunu TAM içeriğe göre ayarlanır: gerekiyorsa daralır da.
  w[ti] = Math.max(2, Math.ceil((others * ratio) / (1 - ratio)));
  return w;
}
/** İçerik uyarlamalı genişlikler (zaman sütunları dâhil). */
export function reportColumnWidthsFor(table, keys, rows, total = 100, fontKey = 'times') {
  return scaleColumnWeights(reportContentWeights(table, keys, rows, fontKey), total);
}
// v2.658 — Kullanıcı tanımlı SÜTUN SIRASI. Bilinmeyen anahtar atılır; eksik
// anahtar sona eklenir. Boş = şema sırası.
export function emptyReportColumnOrder() {
  return {};
}
export function normalizeReportColumnOrder(src) {
  const out = {};
  if (!src || typeof src !== 'object') return out;
  for (const table of Object.keys(REPORT_COLUMN_TABLES)) {
    const base = REPORT_COLUMN_TABLES[table];
    let raw = Array.isArray(src[table]) ? src[table] : [];
    // v2.688 — Eski mükerrer tablosunda `group` sütunu `role` oldu. Kayıtlı
    // sıra eski anahtarı taşıyorsa yeni anahtara taşınır; aksi hâlde `role`
    // sıranın sonuna düşüp sütunlar karışık görünürdü.
    if (table === 'duplicates') raw = raw.map((k) => (k === 'group' ? 'role' : k));
    const arr = raw.filter((k) => base.includes(k));
    for (const k of base) if (!arr.includes(k)) arr.push(k);
    out[table] = arr;
  }
  return out;
}
// v2.760 — SÜTUN SIRASI ŞEMASI. v2.760 öncesinde varsayılan sıra
// `segmentNo`yu sona koyuyordu; kayıtlı dosyalar bu tam sırayı taşıdığı için
// yeni varsayılan (NO ilk) uygulanmıyordu. Eski VARSAYILAN sıra bir kez yeni
// varsayılana çekilir; kullanıcının ÖZEL sırası korunur.
export const REPORT_COLUMN_ORDER_SCHEMA = 4;
const LEGACY_SEGMENT_COLUMN_ORDER = ['time', 'speakerCode', 'speakerLabel', 'text', 'review', 'obs', 'segmentNo'];
export function migrateReportColumnOrder(src, schema) {
  const order = normalizeReportColumnOrder(src);
  if (Number(schema) >= REPORT_COLUMN_ORDER_SCHEMA) return order;
  const seg = Array.isArray(order.segments) ? order.segments : [];
  const segLegacy = seg.filter((k) => !['speakerPerson', 'personCode', 'personLabel'].includes(k));
  // v2.836 — YENİ SÜTUN SONA EKLENİR (normalizeReportColumnOrder). Eski
  // varsayılan sıra, sonuna yeni sütun eklenmiş hâliyle de tanınmalı; aksi
  // hâlde sürüm yükseltmesinde kayıtlı dosya "özel sıra" sanılıp NO başa
  // çekilmiyordu (birim testi yakaladı).
  const legacyDefault =
    segLegacy.length >= LEGACY_SEGMENT_COLUMN_ORDER.length &&
    LEGACY_SEGMENT_COLUMN_ORDER.every((k, i) => segLegacy[i] === k) &&
    segLegacy.slice(LEGACY_SEGMENT_COLUMN_ORDER.length).every((k) => !LEGACY_SEGMENT_COLUMN_ORDER.includes(k));
  if (legacyDefault) {
    order.segments = [...REPORT_COLUMN_TABLES.segments];
  } else {
    // v2.771 — Kişi kodu ve etiketi ETİKET'ten hemen sonra; eski
    // `speakerPerson` anahtarı ikiye ayrılır. Kullanıcı sırası bozulmaz.
    const seg2 = (Array.isArray(order.segments) ? order.segments : []).filter((k) => k !== 'speakerPerson');
    const j = seg2.indexOf('speakerLabel');
    for (const key of ['personLabel', 'personCode']) {
      const i = seg2.indexOf(key);
      if (i >= 0) seg2.splice(i, 1);
      if (j >= 0) seg2.splice(j + 1, 0, key);
      else seg2.push(key);
    }
    order.segments = seg2;
  }
  const ms = (Array.isArray(order.materialSpeakers) ? order.materialSpeakers : []).filter((k) => k !== 'person');
  const ml = ms.indexOf('label');
  for (const key of ['personLabel', 'personCode']) {
    const i = ms.indexOf(key);
    if (i >= 0) ms.splice(i, 1);
    if (ml >= 0) ms.splice(ml + 1, 0, key);
    else ms.push(key);
  }
  order.materialSpeakers = ms;
  return order;
}
// v2.650 — Kullanıcı tanımlı sütun genişliği (%). Boş = otomatik model.
export function emptyReportColumnWidths() {
  return {};
}
export function normalizeReportColumnWidths(src) {
  const out = {};
  if (!src || typeof src !== 'object') return out;
  for (const table of Object.keys(REPORT_COLUMN_TABLES)) {
    const t = src[table];
    if (!t || typeof t !== 'object') continue;
    for (const key of REPORT_COLUMN_TABLES[table]) {
      const n = Number(t[key]);
      if (Number.isFinite(n) && n >= 1 && n <= 100) {
        if (!out[table]) out[table] = {};
        out[table][key] = Math.round(n * 10) / 10;
      }
    }
  }
  return out;
}
// v2.656 — Varsayılan KAPALI sütunlar: kimlik/kişisel nitelik izlenimi veren
// alanlar raporda kendiliğinden görünmez; veri korunur, istenirse açılır.
export const REPORT_COLUMN_DEFAULT_OFF = {
  speakers: ['gender', 'age', 'pitch'],
  // v2.660 — Dosya tarihleri gözlemdir, kayıt zamanı değildir; ana raporda
  // kendiliğinden görünmez, istenirse açılır.
  inventory: ['createdAt', 'modifiedAt'],
  tree: ['legend', 'duration', 'created', 'modified'],
  // v2.757 — Bölüm numarası izleme için isteğe bağlı; varsayılan kapalı.
  // v2.836 — İç içe satırın ana satırı da isteğe bağlı; varsayılan kapalı.
  segments: ['segmentNo', 'parentRow']
};
export function reportColumnDefaultOn(table, key) {
  return !(REPORT_COLUMN_DEFAULT_OFF[table] || []).includes(key);
}
/** Tüm sütunlar AÇIK (varsayılan kapalı olanlar hariç). */
export function emptyReportColumns(over = {}) {
  const out = {};
  for (const table of Object.keys(REPORT_COLUMN_TABLES)) {
    out[table] = {};
    for (const key of REPORT_COLUMN_TABLES[table]) out[table][key] = reportColumnDefaultOn(table, key);
  }
  return { ...out, ...over };
}
/** Eksik/bozuk sütun tercihini güvenli hâle getirir (bilinmeyen tablo korunur). */
export function normalizeReportColumns(src) {
  const base = src && typeof src === 'object' ? src : {};
  const out = {};
  for (const table of Object.keys(REPORT_COLUMN_TABLES)) {
    let s = base[table] && typeof base[table] === 'object' ? base[table] : {};
    // GÖÇ (v2.281): kanıt tablosunda eski BİRLEŞİK `speaker` tercihi iki yeni
    // sütuna (kod + etiket) taşınır; aksi hâlde kullanıcının kapattığı sütun
    // sessizce geri açılırdı.
    if (table === 'segments' && typeof s.speaker === 'boolean') {
      s = { ...s, speakerCode: s.speaker, speakerLabel: s.speaker };
      delete s.speaker;
    }
    // v2.686 — Mükerrer tablosunda eski `group` sütunu artık `role`dur.
    // Kullanıcının kapattığı sütun sessizce geri açılmasın.
    if (table === 'duplicates' && typeof s.group === 'boolean') {
      s = { ...s, role: s.group };
      delete s.group;
    }
    out[table] = {};
    for (const key of REPORT_COLUMN_TABLES[table])
      out[table][key] = typeof s[key] === 'boolean' ? s[key] : reportColumnDefaultOn(table, key);
  }
  return { ...base, ...out };
}
/**
 * Bölüm başlığı düzenlemeleri (v2.285). Yalnız bilinen bölüm anahtarları
 * korunur; boş/boşluk değer atılır (varsayılan başlık kullanılır). Uzunluk
 * sınırlanır: başlık bir satırlık addır, paragraf değildir.
 */
export function normalizeReportTitles(src) {
  const out = {};
  if (!src || typeof src !== 'object') return out;
  for (const key of REPORT_SECTION_KEYS) {
    const v = src[key];
    if (typeof v !== 'string') continue;
    const t = v.trim();
    if (t) out[key] = t.slice(0, 160);
  }
  // v2.380: eski başlık anahtarları yeni ada taşınır.
  for (const [oldK, newK] of Object.entries({ ...REPORT_KEY_ALIASES, ...REPORT_RECORD_ALIASES })) {
    const v = src[oldK];
    if (typeof v !== 'string') continue;
    const t = v.trim();
    if (t && !out[newK]) out[newK] = t.slice(0, 160);
  }
  return out;
}

// ---- Serbest rapor blokları (v2.287) -------------------------------------
// Kullanıcının kendi başlığı + metni. Sıra `layout.order` içinde `free:<id>`
// anahtarıyla tutulur; bölüm görünürlüğü bloktaki `on` alanındadır.
export function isFreeBlockKey(key) {
  return typeof key === 'string' && /^free:[A-Za-z0-9_-]{1,40}$/.test(key);
}
export function freeBlockKey(id) {
  return `free:${String(id || '')}`;
}
export function freeBlockId(key) {
  return isFreeBlockKey(key) ? key.slice(5) : '';
}
/**
 * Serbest blokları güvenli hâle getirir. Kimlik zorunludur ve tekildir;
 * başlık 160, metin 50.000 karakterle sınırlanır. Boş blok SİLİNMEZ (kullanıcı
 * yazmaya devam edebilir) ama `reportBlockRenders` boşu rapora sokmaz.
 */
export function normalizeReportBlocks(src) {
  const out = [];
  const seen = new Set();
  for (const b of Array.isArray(src) ? src : []) {
    if (!b || typeof b !== 'object') continue;
    const id = typeof b.id === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(b.id) ? b.id : '';
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push({
      ...b,
      id,
      title: typeof b.title === 'string' ? b.title.trim().slice(0, 160) : '',
      text: typeof b.text === 'string' ? b.text.slice(0, 50000) : '',
      on: b.on !== false
    });
  }
  return out;
}
/**
 * `layout.order` içindeki `free:` anahtarlarını bloklarla eşitler:
 * sahipsiz anahtarı düşürür, sırası olmayan bloğu `s6` (sonuç) öncesine ekler.
 * Böylece yeni blok eklerken sıra bozulmaz; blok silinince yetim anahtar kalmaz.
 */
export function ensureFreeBlockOrder(order, blocks) {
  const list = (Array.isArray(order) ? order : []).filter((k) => typeof k === 'string');
  const keys = new Set((blocks || []).map((b) => freeBlockKey(b.id)));
  for (let i = list.length - 1; i >= 0; i--) {
    if (isFreeBlockKey(list[i]) && !keys.has(list[i])) list.splice(i, 1);
  }
  for (const b of blocks || []) {
    const k = freeBlockKey(b.id);
    if (list.includes(k)) continue;
    const at = list.indexOf('conclusion');
    if (at >= 0) list.splice(at, 0, k);
    else list.push(k);
  }
  return list;
}

// ---- Tablo sütun başlığı düzenlemeleri (v2.295) ------------------------
// Yalnız bilinen tablo/sütun; boş değer varsayılan başlığı kullanır.
export function normalizeReportLabels(src) {
  const out = {};
  if (!src || typeof src !== 'object') return out;
  for (const table of Object.keys(REPORT_COLUMN_TABLES)) {
    const t = src[table];
    if (!t || typeof t !== 'object') continue;
    const row = {};
    for (const key of REPORT_COLUMN_TABLES[table]) {
      const v = t[key];
      if (typeof v !== 'string') continue;
      const s = v.trim();
      if (s) row[key] = s.slice(0, 60);
    }
    if (Object.keys(row).length) out[table] = row;
  }
  return out;
}

// ---- Eski rapor içi ek göçü (v2.409) -----------------------------------
// v2.380'de çıktıdan kalkan katman v2.409'da veri modelinden de kaldırıldı.
// Göç kuralları:
//   - `annexPlacement` içindeki bölüm GÖVDEYE açılır (arşivli veya üst yazı
//     bölüm ekine aitse açılmaz),
//   - `annexMeta` içindeki özel/başlıklı ek METNİ serbest bloğa dönüşür.
// Böylece eski dosyada kullanıcı metni ve bölüm içeriği kaybolmaz.
export function migrateLegacyReportAnnexes({ placement, meta, annexes, sections, archived, letterAnnexes, blocks } = {}) {
  const out = [];
  const placed = placement && typeof placement === 'object' ? placement : {};
  for (const key of REPORT_BODY_ORDER) {
    if (!placed[key]) continue;
    if (archived && archived[key]) continue;
    if (letterSectionOwner(letterAnnexes, key)) continue;
    sections[key] = true;
  }
  const metaObj = meta && typeof meta === 'object' ? meta : {};
  const annexObj = annexes && typeof annexes === 'object' ? annexes : {};
  const used = new Set((Array.isArray(blocks) ? blocks : []).map((b) => b && b.id).filter(Boolean));
  const keys = new Set([...Object.keys(metaObj), ...Object.keys(annexObj)]);
  for (const key of keys) {
    if (!/^(?:ek(?:[1-9]|10)|x[0-9]+)$/.test(String(key))) continue;
    const m = metaObj[key] && typeof metaObj[key] === 'object' ? metaObj[key] : {};
    const content = typeof m.content === 'string' ? m.content.trim() : '';
    const note = typeof m.note === 'string' ? m.note.trim() : '';
    const text = [content, note].filter(Boolean).join('\n\n');
    if (!text) continue;
    const slug = String(key).replace(/[^A-Za-z0-9_-]/g, '');
    let id = `lx-${slug}`;
    let n = 2;
    while (used.has(id)) id = `lx-${slug}-${n++}`;
    used.add(id);
    const title = (typeof m.title === 'string' && m.title.trim()) || legacyAnnexTitle(key);
    out.push({ id, title, text, on: annexObj[key] !== false });
  }
  return out;
}

// ---- Kullanıcı rapor profilleri (v2.288) --------------------------------
// Profil YALNIZ düzeni taşır: bölüm görünürlüğü, sıra, başlıklar, numara
// biçimi ve tablo alanları. Ses/deşifre kanıtı ve serbest blok METNİ girmez.
export function normalizeReportProfiles(src) {
  const out = [];
  const seen = new Set();
  for (const p of Array.isArray(src) ? src : []) {
    if (!p || typeof p !== 'object') continue;
    const id = typeof p.id === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(p.id) ? p.id : '';
    const name = typeof p.name === 'string' ? p.name.trim().slice(0, 80) : '';
    if (!id || !name || seen.has(id)) continue;
    seen.add(id);
    const layout = normalizeReportLayout({ order: p.order });
    out.push({
      id,
      name,
      at: typeof p.at === 'string' ? p.at : '',
      sections: normalizeReportSections(p.sections),
      order: layout.order,
      titles: normalizeReportTitles(p.titles),
      numbering: REPORT_NUMBERING.includes(p.numbering) ? p.numbering : 'auto',
      columns: normalizeReportColumns(p.columns),
      // v2.556 — Alt bölüm ayarları da profil düzenine girer (dava verisi değil).
      parts: normalizeReportParts(p.parts),
      partMode: normalizeReportPartMode(p.partMode),
      partTitles: normalizeReportPartTitles(p.partTitles),
      partOrder: normalizeReportPartOrder(p.partOrder),
      // v2.696 — Okuma metni görünümü (etiket şeması, hizalama, yoğunluk).
      readingScheme: normalizeReadingScheme(p.readingScheme),
      readingAlign: normalizeReadingAlign(p.readingAlign),
      readingDensity: normalizeReadingDensity(p.readingDensity)
    });
  }
  return out.slice(-20);
}

// v2.554 — RAPOR PROFİLİ TAŞIMA: yalnız DÜZEN taşınır (bölüm görünürlüğü, sıra,
// başlık, numara biçimi, tablo sütunları). Dava, ses, deşifre, kimlik TAŞINMAZ.
export function exportReportProfilePayload(profile) {
  const p = normalizeReportProfiles([profile])[0];
  if (!p) return null;
  return {
    type: 'akis-report-profile',
    version: 1,
    name: p.name,
    sections: p.sections,
    order: p.order,
    titles: p.titles,
    numbering: p.numbering,
    columns: p.columns,
    parts: p.parts,
    partMode: p.partMode,
    partTitles: p.partTitles,
    partOrder: p.partOrder
  };
}
/** JSON metnini profile çevirir; yalnız bilinen düzen alanları alınır. */
export function parseReportProfilePayload(text) {
  let obj;
  try {
    obj = JSON.parse(String(text == null ? '' : text));
  } catch (e) {
    return null;
  }
  if (!obj || typeof obj !== 'object' || obj.type !== 'akis-report-profile' || obj.version !== 1) return null;
  const cand = {
    id: 'imp',
    name: String(obj.name || 'İçe aktarılan profil').slice(0, 80),
    sections: obj.sections,
    order: obj.order,
    titles: obj.titles,
    numbering: obj.numbering,
    columns: obj.columns,
    parts: obj.parts,
    partMode: obj.partMode,
    partTitles: obj.partTitles,
    partOrder: obj.partOrder
  };
  const p = normalizeReportProfiles([cand])[0];
  if (!p) return null;
  return {
    name: p.name,
    sections: p.sections,
    order: p.order,
    titles: p.titles,
    numbering: p.numbering,
    columns: p.columns,
    parts: p.parts,
    partMode: p.partMode,
    partTitles: p.partTitles,
    partOrder: p.partOrder
  };
}

// ---- 5b-2. Rapor biçimi: sayfa · font · punto (v2.238) -------------------
// TEK KAYNAK. Ekran önizlemesi, yazdırma/PDF (@page), DOCX ve UDF bu değerleri
// okur. `fontFamily` ÜÇ çıktıya da uygulanır (v2.254): varsayılan **Times New
// Roman** (resmî UYAP standardı) → UDF/DOCX/PDF aynı tipografiyle gelir. Yön ve
// kenar boşluğu da UDF'e uygulanır (paperOrientation: "1" dikey, "0" yatay —
// yatay.udf ile doğrulandı, v2.245).
export const REPORT_FONT_DEFS = [
  { key: 'arial', label: 'Arial (sans-serif)', css: "Arial, 'Helvetica Neue', Helvetica, sans-serif", docx: 'Arial' },
  { key: 'times', label: 'Times New Roman (serif)', css: "'Times New Roman', Times, serif", docx: 'Times New Roman' },
  { key: 'segoe', label: 'Segoe UI (sans-serif)', css: "'Segoe UI', Tahoma, sans-serif", docx: 'Segoe UI' }
];
const REPORT_FONT_OPT = defineOptions(REPORT_FONT_DEFS);
export const REPORT_FONT_KEYS = REPORT_FONT_OPT.keys;
export const REPORT_FONT_LABEL = REPORT_FONT_OPT.label;
export const REPORT_FONT_CSS = Object.fromEntries(REPORT_FONT_DEFS.map((d) => [d.key, d.css]));
export const REPORT_FONT_DOCX = Object.fromEntries(REPORT_FONT_DEFS.map((d) => [d.key, d.docx]));

export const REPORT_ORIENTATIONS = ['portrait', 'landscape'];
export const REPORT_ORIENTATION_LABEL = { portrait: 'Dikey', landscape: 'Yatay' };
// v2.372 — TABLO STİLİ ve YOĞUNLUK (görsel; metin DEĞİŞMEZ).
// tableStyle: grid (tam çerçeve) · lines (yalnız yatay çizgi) · plain (çizgisiz).
// density: comfortable (rahat) · compact (sıkı). Ekran + yazdırma + DOCX'e
// uygulanır; UDF tablo kenarlığı UYAP şablonundan gelir (UDF'e uygulanmaz).
export const REPORT_TABLE_STYLES = ['grid', 'lines', 'plain'];
// v2.574 — ZAMAN KODU BİÇİMİ (görsel; metin aynı kalır).
export const REPORT_TIME_FORMATS = ['full', 'short'];
export const REPORT_TIME_FORMAT_LABEL = {
  full: 'Tam (00:03:56.660)',
  short: 'Kısa (03:56.660)'
};
// v2.760 — BULGULAR'A ÖZEL zaman biçimi. Varsayılan kısa: sütun daralır,
// milisaniye korunur. 'auto' rapor biçimindeki zaman ayarını izler.
export const REPORT_FINDINGS_TIME_FORMATS = ['short', 'full', 'auto'];
export const REPORT_FINDINGS_TIME_FORMAT_LABEL = {
  short: 'Kısa (00:06.000)',
  full: 'Tam (00:00:06.000)',
  auto: 'Rapor biçimini izle'
};
export function normalizeReportFindingsTimeFormat(src) {
  return REPORT_FINDINGS_TIME_FORMATS.includes(src) ? src : 'short';
}
// v2.760 — Bölüm numarası TEK biçim: B001, B002… Sabit genişlik, hizalı.
export function segmentNoLabel(n) {
  const v = Math.floor(Number(n));
  if (!Number.isFinite(v) || v < 1) return '';
  return `B${String(v).padStart(3, '0')}`;
}
// v2.386 — KURUMSAL BELGE TASARIMI (yalnız GÖRSEL). Tablo görünümü
// (nötr gri / mevcut koyu mavi). İçerik, durum ve hesaplar DEĞİŞMEZ.
export const REPORT_TABLE_THEMES = ['neutral', 'classic'];
export const REPORT_TABLE_THEME_LABEL = { neutral: 'Nötr gri', classic: 'Koyu mavi' };
export const REPORT_TABLE_STYLE_LABEL = { grid: 'Tam çerçeve', lines: 'Yalnız yatay çizgi', plain: 'Çizgisiz' };
export const REPORT_DENSITIES = ['comfortable', 'compact'];
export const REPORT_DENSITY_LABEL = { comfortable: 'Rahat', compact: 'Sıkı' };
export const REPORT_MARGIN_MIN_MM = 10;
export const REPORT_MARGIN_MAX_MM = 50;
// Gövde puntosu 11–14: depo kuralı ekran metnini 11px altına indirmez; 11 taban
// mevcut görünümle aynıdır (ölçek 1), üstü daha okunaklıdır.
export const REPORT_FONT_SIZE_MIN = 11;
export const REPORT_FONT_SIZE_MAX = 14;
export const REPORT_FONT_SIZE_DEFAULT = 11; // DOCX/UDF gövde tabanı 11 pt

/**
 * Varsayılan rapor biçimi — 15 mm (1,5 cm) kenar boşluğu, 11 pt, dikey A4.
 * **Gerçek UYAP boş dokümanı** 1,5 cm marj kullanır; UDF bunu **punto** olarak
 * saklar (`42.525 pt = 15 mm`). Biz mm tutup UDF'e punto yazıyoruz (v2.257).
 * Üç çıktı (UDF/DOCX/PDF) aynı 15 mm'yi kullanır. Panelden 10–50 mm ayarlanır.
 */
// v2.648 — Kapak görünümü: klasik (ortalanmış) veya künye benzeri tablo.
export const COVER_STYLES = ['classic', 'identity'];
export const COVER_STYLE_LABEL = { classic: 'Klasik (ortalanmış)', identity: 'Künye görünümü (tablo)' };
export function normalizeCoverStyle(v) {
  return COVER_STYLES.includes(v) ? v : 'classic';
}
// v2.944 — Kapak DİKEY hizası: içerik sayfanın üstüne, ortasına veya altına.
// Yatay hizadan (coverAlign) bağımsızdır; varsayılan 'top' mevcut görünümü korur.
export const COVER_VALIGNS = ['top', 'middle', 'bottom'];
export const COVER_VALIGN_LABEL = { top: 'Üst', middle: 'Orta', bottom: 'Alt' };
export function normalizeCoverVAlign(v) {
  return COVER_VALIGNS.includes(v) ? v : 'top';
}
// v2.673 — Kapak/künye başlık ve içerik hizası ayrı ayrı.
export const REPORT_ALIGNMENTS = ['left', 'center', 'right'];
export const REPORT_ALIGNMENT_LABEL = { left: 'Sola yaslı', center: 'Ortalı', right: 'Sağa yaslı' };
export function emptyFrontAlign(heading = 'left', body = 'left') {
  return { heading, body };
}
export function normalizeFrontAlign(v, fallback = { heading: 'left', body: 'left' }) {
  const src = v && typeof v === 'object' ? v : {};
  const pick = (x, d) => (REPORT_ALIGNMENTS.includes(x) ? x : d);
  return { heading: pick(src.heading, fallback.heading), body: pick(src.body, fallback.body) };
}
// v2.669 — Görsel bağlam karelerinin rapor yerleşimi. En-boy oranı korunur.
export const REPORT_VISUAL_SIZES = ['tiny', 'small', 'medium', 'large', 'full'];
export const REPORT_VISUAL_SIZE_LABEL = {
  tiny: 'Çok küçük · dörtlü',
  small: 'Küçük · üçlü',
  medium: 'Orta · ikili',
  large: 'Büyük · tek',
  full: 'Tam sayfa · tek'
};
export function normalizeReportVisualSize(v) {
  return REPORT_VISUAL_SIZES.includes(v) ? v : 'medium';
}
// v2.670 — Görsel bağlamda hangi künye satırları gösterilsin?
export const REPORT_VISUAL_FIELDS = [
  { key: 'caption', label: 'Açıklama' },
  { key: 'source', label: 'Kaynak dosya' },
  { key: 'time', label: 'Zaman / sayfa' },
  { key: 'method', label: 'Kare alma yöntemi' },
  { key: 'hashes', label: 'SHA-256' },
  { key: 'redaction', label: 'Maskeleme notu' }
];
export function emptyReportVisualFields() {
  return { caption: true, source: true, time: true, method: true, hashes: true, redaction: true };
}
export function normalizeReportVisualFields(v) {
  const base = emptyReportVisualFields();
  if (!v || typeof v !== 'object') return base;
  const out = { ...base };
  for (const k of Object.keys(base)) out[k] = v[k] !== false;
  return out;
}
// v2.772 — Konuşmacı zaman grafiğinde hangi etiketler görünsün?
export const REPORT_GRAPH_LABEL_KEYS = ['speakerCode', 'speakerName', 'personCode', 'personLabel'];
export const REPORT_GRAPH_LABEL_LABELS = {
  speakerCode: 'Konuşmacı Kodu',
  speakerName: 'Konuşmacı Etiketi',
  personCode: 'Kişi Kodu',
  personLabel: 'Kişi Etiketi'
};
export function emptyReportGraphLabels() {
  return { speakerCode: true, speakerName: true, personCode: true, personLabel: false };
}
export function normalizeTimelineHidden(v) {
  const list = Array.isArray(v) ? v : [];
  const out = [];
  for (const x of list) {
    const code = str(x).trim();
    if (!code || out.includes(code)) continue;
    out.push(code);
    if (out.length >= 200) break;
  }
  return out;
}
export function normalizeReportGraphLabels(v) {
  const base = emptyReportGraphLabels();
  if (!v || typeof v !== 'object') return base;
  const out = { ...base };
  for (const k of REPORT_GRAPH_LABEL_KEYS) if (typeof v[k] === 'boolean') out[k] = v[k];
  return out;
}
export function emptyReportFormat(over = {}) {
  const base = {
    fontFamily: 'times',
    fontSizePt: REPORT_FONT_SIZE_DEFAULT,
    marginsMm: { top: 15, right: 15, bottom: 15, left: 15 },
    orientation: 'portrait',
    // v2.372 — yeni dosya: yalnız yatay çizgi + rahat yoğunluk (Öneri A görünümü).
    tableStyle: 'lines',
    density: 'comfortable',
    tableTheme: 'neutral',
    timeFormat: 'full'
  };
  return { ...base, ...over, marginsMm: { ...base.marginsMm, ...(over && over.marginsMm) } };
}
function fmtClamp(v, min, max, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  // Kenar boşluğu 0,5 mm adımlarla (ör. 42,5 = UYAP boş şablon marjı).
  return Math.min(max, Math.max(min, Math.round(n * 2) / 2));
}
/** Eksik/bozuk biçimi güvenli hâle getirir; bilinmeyen alan korunur. */
export function normalizeReportFormat(src) {
  const base = emptyReportFormat();
  if (!src || typeof src !== 'object') return base;
  const fontFamily = REPORT_FONT_KEYS.includes(src.fontFamily) ? src.fontFamily : base.fontFamily;
  let size = Number(src.fontSizePt);
  if (!Number.isFinite(size)) size = base.fontSizePt;
  size = Math.min(REPORT_FONT_SIZE_MAX, Math.max(REPORT_FONT_SIZE_MIN, Math.round(size * 2) / 2));
  const m = src.marginsMm && typeof src.marginsMm === 'object' ? src.marginsMm : {};
  const marginsMm = {
    top: fmtClamp(m.top, REPORT_MARGIN_MIN_MM, REPORT_MARGIN_MAX_MM, base.marginsMm.top),
    right: fmtClamp(m.right, REPORT_MARGIN_MIN_MM, REPORT_MARGIN_MAX_MM, base.marginsMm.right),
    bottom: fmtClamp(m.bottom, REPORT_MARGIN_MIN_MM, REPORT_MARGIN_MAX_MM, base.marginsMm.bottom),
    left: fmtClamp(m.left, REPORT_MARGIN_MIN_MM, REPORT_MARGIN_MAX_MM, base.marginsMm.left)
  };
  const orientation = REPORT_ORIENTATIONS.includes(src.orientation) ? src.orientation : base.orientation;
  const timeFormat = REPORT_TIME_FORMATS.includes(src.timeFormat) ? src.timeFormat : base.timeFormat;
  // v2.372 — ESKİ dosyalarda bu alanlar YOKTUR; mevcut görünümü (tam çerçeve +
  // rahat) KORUMAK için tanımsızsa eski değere düşülür. Yeni dosya (emptyReportFormat)
  // 'lines' alır; geçersiz değer base'e döner.
  const tableStyle =
    src.tableStyle === undefined
      ? 'grid'
      : REPORT_TABLE_STYLES.includes(src.tableStyle)
        ? src.tableStyle
        : base.tableStyle;
  const density =
    src.density === undefined
      ? 'comfortable'
      : REPORT_DENSITIES.includes(src.density)
        ? src.density
        : base.density;
  const tableTheme = REPORT_TABLE_THEMES.includes(src.tableTheme) ? src.tableTheme : base.tableTheme;
  return { ...src, fontFamily, fontSizePt: size, marginsMm, orientation, tableStyle, density, tableTheme, timeFormat };
}

// ---- 5b-3. Üst/alt yazı (sayfa kenarı) özelleştirme (v2.646) --------------
// Üç köşe kullanıcıya açıktır; sağ alt her zaman gerçek sayfa numarasıdır.
export const REPORT_CHROME_CORNERS = ['topLeft', 'topRight', 'bottomLeft'];
export const REPORT_CHROME_MODES = ['auto', 'off', 'text', 'heading', 'court', 'fileNo', 'reportNo', 'date'];
export const REPORT_CHROME_LABEL = {
  auto: 'Otomatik (mevcut)',
  off: 'Kapalı',
  text: 'Serbest metin',
  heading: 'Rapor başlığı',
  court: 'Mahkeme / kurum',
  fileNo: 'Dosya no',
  reportNo: 'Rapor no',
  date: 'Rapor tarihi'
};
export function emptyReportChrome() {
  return { topLeft: 'auto', topRight: 'auto', bottomLeft: 'auto', text: { topLeft: '', topRight: '', bottomLeft: '' } };
}
export function normalizeReportChrome(src) {
  const base = emptyReportChrome();
  if (!src || typeof src !== 'object') return base;
  for (const k of REPORT_CHROME_CORNERS) {
    if (REPORT_CHROME_MODES.includes(src[k])) base[k] = src[k];
    const t = src.text && typeof src.text[k] === 'string' ? src.text[k] : '';
    base.text[k] = String(t || '').slice(0, 200);
  }
  return base;
}

// ---- 5c. Teknik ortam alanları (v2.222) ----------------------------------
// Bilirkişi elle doldurur; boşsa rapora "—" yazılır (uydurulmaz). Alanlar
// rapor 4. bölümünü (teknik özellikler/inceleme ortamı) besler.
export const REPORT_TECH_KEYS = [
  'workstation',
  'os',
  'software',
  'metaTool',
  'listening',
  'environment',
  'other'
];
// ---- 5d. Rapor profilleri (v2.223 / v2.261) ------------------------------
// Hazır bölüm kümeleri. Profil yalnız bölüm görünürlüğünü (ve `sablon` için
// SIRAYI) ayarlar; veriyi DEĞİŞTİRMEZ. Bilirkişi sonra tek tek açıp kapatır.
//
// `sablon` = 56.12 ana şablonunun sırası. Diğerleri kullanıcının sırasını
// KORUR (order: null) — mevcut dosyanın düzeni kendiliğinden değişmez.
export const REPORT_PRESET_DEFS = [
  { key: 'minimal', label: 'Yalın (asgari)' },
  { key: 'standard', label: 'Standart' },
  { key: 'full', label: 'Tümü' },
  { key: 'sablon', label: '56.12 Ana Şablon' }
];
const REPORT_MINIMAL_KEYS = ['assignment', 'questions', 'findings', 'conclusion', 'signature'];
// 56.12 ana şablon sırası: görevlendirme → materyal/envanter → orijinalin
// korunması → teknik ortam → yöntem → iyileştirme → ASR → bulgular →
// (ölçümler) → sınırlılıklar → kalite kontrolü → cevaplar → kapsam dışı →
// gizlilik → sonuç → ekler. Sorular 1. bölümde değil, cevaplar bölümünde
// (soru + cevap birlikte) verildiği için ayrı soru listesi kapatılır.
export const REPORT_SABLON_ORDER = [
  'assignment',
  'examinedItems',
  'origin',
  'embeddedInfo',
  'acquisition',
  'integrity',
  'speakers',
  'speakerDurations',
  'tech',
  'method',
  'findings',
  'readingText',
  'levels',
  'limits',
  'answers',
  'conclusion',
  'handoverRecord',
  'fileInventory',
  'custodyLog',
  'notationKey',
  'legalBasis'
];
/**
 * Profil → { sections, order }. `order` null ise kullanıcının sırası korunur.
 * `sections` her anahtarı AÇIKÇA taşır (eksik anahtar varsayılana düşmesin).
 */
export function reportPresetLayout(name) {
  const key = String(name || '');
  if (key === 'sablon') {
    const sections = {};
    for (const k of REPORT_SECTION_KEYS) sections[k] = k !== 'questions';
    return { sections, order: [...REPORT_SABLON_ORDER] };
  }
  return { sections: reportSectionsForPreset(key), order: null };
}
export function reportSectionsForPreset(name) {
  if (name === 'full') {
    const all = {};
    for (const k of REPORT_SECTION_KEYS) all[k] = true;
    return all;
  }
  if (name === 'minimal') {
    const off = {};
    for (const d of REPORT_SECTION_DEFS) off[d.key] = false;
    const base = emptyReportSections(off);
    for (const k of REPORT_MINIMAL_KEYS) if (k in base) base[k] = true;
    return base;
  }
  return emptyReportSections(); // 'standard' ve bilinmeyen: varsayılan 19 bölüm
}
export function emptyReportTech(over = {}) {
  const out = {};
  for (const k of REPORT_TECH_KEYS) out[k] = '';
  return { ...out, ...over };
}
export function normalizeReportTech(src) {
  const base = emptyReportTech();
  if (!src || typeof src !== 'object') return base;
  for (const k of REPORT_TECH_KEYS) if (typeof src[k] === 'string') base[k] = src[k];
  for (const k of Object.keys(src)) if (!(k in base)) base[k] = src[k];
  return base;
}
/** Tüm bölümler varsayılanla açık; `over` ile tek tek kapatılabilir. */
export function emptyReportSections(over = {}) {
  const out = {};
  for (const d of REPORT_SECTION_DEFS) out[d.key] = d.def;
  return { ...out, ...over };
}
/** Eksik bölüm anahtarını varsayılanla tamamlar; bilinmeyen anahtarı korur. */
export function normalizeReportSections(src) {
  const base = emptyReportSections();
  if (!src || typeof src !== 'object') return base;
  // Yeni anahtarlar doğrudan okunur.
  for (const k of Object.keys(base)) if (typeof src[k] === 'boolean') base[k] = src[k];
  // Eski adlar → yeni adlar (v2.380 göçü).
  for (const [oldK, newK] of Object.entries(REPORT_KEY_ALIASES)) {
    if (typeof src[oldK] === 'boolean') base[newK] = src[oldK];
  }
  for (const [oldK, newK] of Object.entries(REPORT_RECORD_ALIASES)) {
    if (typeof src[oldK] === 'boolean') base[newK] = src[oldK];
  }
  // Eski EKLER sarmalayıcısı: açıksa altı kayıt bölümü de açılır (içerik korunur).
  if (typeof src.annex === 'boolean') {
    for (const newK of Object.values(REPORT_RECORD_ALIASES)) {
      if (typeof src[newK] !== 'boolean') base[newK] = src.annex;
    }
  }
  // Bilinmeyen anahtar korunur (ileri uyum); s7/annex/eski ad taşınmaz.
  const skip = new Set(['s7', 'annex', 'kunye', ...Object.keys(REPORT_KEY_ALIASES), ...Object.keys(REPORT_RECORD_ALIASES)]);
  for (const k of Object.keys(src)) if (!(k in base) && !skip.has(k)) base[k] = src[k];
  return base;
}
/** BÖLÜM ARŞİVİ (v2.389): yalnız bilinen bölüm anahtarları, yalnız `true`. */
export function normalizeReportArchived(src) {
  const base = src && typeof src === 'object' ? src : {};
  const out = {};
  // v2.436 — eski anahtarlar (s1…s6, kapak, toc) yeni ada taşınır; arşiv kaybı yok.
  for (const [k0, v] of Object.entries(base)) {
    if (v !== true) continue;
    const k = mapReportKey(k0);
    if (REPORT_SECTION_KEYS.includes(k)) out[k] = true;
  }
  return out;
}
/** Bu bölüm arşivde mi? (Raporda ve üst yazıda kullanılmaz.) */
export function reportSectionArchived(c, key) {
  const v = c && c.report && c.report.archived;
  const k = mapReportKey(key);
  return !!(v && (v[k] === true || v[key] === true));
}
/**
 * VARSAYILAN ARŞİV (v2.464): BOŞ. Yeni dosyada hiçbir bölüm arşivlenmez;
 * ses/metin transkripsiyon raporunda tüm bölümler gerekebilir. Arşiv yalnız
 * kullanıcı isteğiyle ("Bu bölümü arşive al") uygulanır. Boş bölüm zaten
 * `reportBlockRenders` ile çizilmez; açık olması boş sayfa üretmez.
 */
export const DEFAULT_ARCHIVED_SECTIONS = [];
/** Önerilen arşivi (teknik/ölçüm/tutanak) anahtar→true haritasına çevirir. */
export function defaultArchivedMap() {
  const out = {};
  for (const k of DEFAULT_ARCHIVED_SECTIONS) out[k] = true;
  return out;
}

// ---- SADE RAPOR (v2.548) --------------------------------------------------
// Bilirkişi geri bildirimi: mahkemeye sunulan ana rapor yalın olsun. Teknik
// kayıt SİLİNMEZ; yalnız ana raporda gizlenir. Soru cevapları KAYBOLMAZ;
// ayrı başlık olarak sonuçtan hemen önce kalır (imza yapısal kapanış).
export const SADE_REPORT_SECTION_KEYS = [
  'identity',
  'assignment',
  'questions',
  'examinedItems',
  'fileInventory',
  'method',
  'findings',
  'limits',
  'answers',
  'conclusion',
  'signature'
];
export const SADE_REPORT_ORDER = [
  'identity',
  'assignment',
  'questions',
  'examinedItems',
  'fileInventory',
  'method',
  'findings',
  'limits',
  'answers',
  'conclusion',
  'signature'
];
/** Sade düzenin bölüm görünürlük haritası: yalnız listedekiler açık. */
export function sadeReportSections() {
  const on = new Set(SADE_REPORT_SECTION_KEYS);
  const out = {};
  for (const d of REPORT_SECTION_DEFS) out[d.key] = on.has(d.key);
  return out;
}

// ---- DENGELİ RAPOR (v2.572) -----------------------------------------------
// Uzman geri bildirimi: tam rapor gereksiz uzun, sade rapor ise köken/teslim
// tablolarını da kapatıyor. Dengeli düzen, mahkemenin gördüğü çekirdek delil
// zincirini korur; yalnız teknik ölçüm/muhafaza/gösterim/dayanak bölümlerini
// kapatır. Veri SİLİNMEZ.
export const DENGELI_REPORT_SECTION_KEYS = [
  'identity',
  'assignment',
  'questions',
  'examinedItems',
  'origin',
  'packagingRecord',
  'method',
  'findings',
  'speakers',
  'answers',
  'limits',
  'conclusion',
  'handoverRecord',
  'fileInventory',
  'signature'
];
export const DENGELI_REPORT_ORDER = [
  'identity',
  'assignment',
  'questions',
  'examinedItems',
  'origin',
  'packagingRecord',
  'method',
  'findings',
  'speakers',
  'answers',
  'limits',
  'conclusion',
  'handoverRecord',
  'fileInventory',
  'signature'
];
/** Dengeli düzenin bölüm görünürlük haritası: yalnız listedekiler açık. */
export function dengeliReportSections() {
  const on = new Set(DENGELI_REPORT_SECTION_KEYS);
  const out = {};
  for (const d of REPORT_SECTION_DEFS) out[d.key] = on.has(d.key);
  return out;
}

// ---- BÖLÜM PARÇALARI / ALT BÖLÜM (v2.556) ---------------------------------
// Kompozit bir bölümün içindeki parçalar tek tek açılıp kapanabilir. İki
// gösterim: 'combined' (bugünkü: tek başlık altında etiketli paragraflar) ve
// 'headed' (N.1, N.2… alt başlıkları). Varsayılan 'combined' → çıktı değişmez.
// v2.636 — Parça tercihleri şema sürümü. İşaret yoksa eski dosyada
// `limits.scopeNote` bir kez kapatılır (56.12 kapsam paragrafı tekrarı).
export const REPORT_PARTS_SCHEMA = 2;
export const REPORT_SECTION_PARTS = {
  assignment: [
    { key: 'assignmentInfo', label: '', headLabel: 'Görevlendirme' },
    { key: 'subject', label: 'Teknik inceleme konusu', headLabel: 'İnceleme konusu' },
    { key: 'scope', label: 'Kapsam ve sınırlar', headLabel: 'Kapsam ve sınırlar' },
    { key: 'scopeNote', label: 'Kapsam değerlendirmesi', headLabel: 'Kapsam değerlendirmesi' }
  ],
  // v2.559 — Tablo bölümü örneği: envanterin iç parçaları ayrı açılıp kapanır.
  fileInventory: [
    { key: 'intro', label: 'Giriş' },
    { key: 'summary', label: 'Envanter özeti', after: 'intro' },
    { key: 'disk', label: 'Dijital ortam bilgisi', table: 'diskSummary' },
    { key: 'tree', label: 'Dizin ve dosya ağacı', table: 'tree' },
    { key: 'unexamined', label: 'Kapsam dışı dosyalar', table: 'unexamined' },
    { key: 'records', label: 'Dosya tablosu', table: 'inventory' },
    { key: 'duplicates', label: 'Mükerrer dosya tespiti', table: 'duplicates', after: 'records' },
    { key: 'notes', label: 'Notlar' }
  ],
  // v2.561 — Bütünlük ve Seviye: giriş / tablo / notlar.
  integrity: [
    { key: 'intro', label: 'Giriş' },
    { key: 'table', label: 'Bütünlük tablosu', table: 'integrity' },
    { key: 'notes', label: 'Notlar' }
  ],
  levels: [
    { key: 'intro', label: 'Giriş' },
    { key: 'table', label: 'Ses seviyesi tablosu', table: 'levels' }
  ],
  // v2.562 — Diğer tablo bölümleri: giriş / tablo / not.
  examinedItems: [
    { key: 'intro', label: 'Giriş' },
    { key: 'tree', label: 'Dizin ve dosya ağacı' },
    { key: 'refs', label: 'Kaynak bağları' }
  ],
  origin: [
    { key: 'intro', label: 'Giriş' },
    { key: 'table', label: 'Köken tablosu', table: 'origin' }
  ],
  embeddedInfo: [
    { key: 'intro', label: 'Giriş' },
    { key: 'table', label: 'Gömülü bilgi tablosu', table: 'embedded' }
  ],
  acquisition: [
    { key: 'intro', label: 'Giriş' },
    { key: 'table', label: 'Edinme tablosu', table: 'acquisition' },
    { key: 'fileTimes', label: 'Dosya zamanları', table: 'fileTimes' }
  ],
  speakerDurations: [
    { key: 'table', label: 'Süre tablosu', table: 'speakerDurations' },
    { key: 'notes', label: 'Notlar' }
  ],
  notationKey: [
    { key: 'intro', label: 'Giriş' },
    { key: 'table', label: 'Gösterim anahtarı tablosu', table: 'notationKey' }
  ],
  // v2.563 — Kalan karmaşık bölümler.
  speakers: [
    { key: 'intro', label: 'Giriş' },
    // v2.794 — İKİ TABLO AYRI AÇILIP KAPANIR: kişiler (A/B/C) ve kayıt
    // konuşmacıları (S1/S2) farklı soruları yanıtlar; biri kapatılabilir.
    { key: 'table', label: 'Kişiler tablosu (A/B/C)', table: 'speakers' },
    { key: 'recordTable', label: 'Kayıt konuşmacıları tablosu (S1/S2)', table: 'recordSpeakers' },
    { key: 'notes', label: 'Notlar' }
  ],
  custodyLog: [
    { key: 'intro', label: 'Giriş' },
    { key: 'chronology', label: 'Delil zinciri kronolojisi', table: 'chronology' },
    { key: 'log', label: 'İşlem günlüğü', table: 'custodyLog' }
  ],
  packagingRecord: [
    { key: 'intro', label: 'Giriş' },
    { key: 'root', label: 'Zarf/ambalaj bilgisi' },
    { key: 'items', label: 'Materyal kalemleri', table: 'packagingItems' },
    { key: 'notes', label: 'Notlar' }
  ],
  // v2.564 — Bulgular: giriş / kayıt blokları / incelenmeyen dosyalar.
  findings: [
    { key: 'intro', label: 'Ses kayıtlarının çözümlenmesi', hint: 'Bölüm başlığı ✎ ile, giriş metni “İçerik” alanında düzenlenir.' },
    // v2.756 — Okuma metnindeki A/B/C kişi anahtarını Bulgular’a taşır.
    { key: 'speakerKey', label: 'Dosya geneli kişi anahtarı (tüm kayıtlar · A/B/C)', defaultOff: true, hint: 'Tüm kayıtlar için geçerli kişi anahtarı; S1/S2 kayıt içi etiketlerdir. Bağımsız parça; sırası değiştirilebilir.' },
    { key: 'records', label: 'Kayıtlar', hint: 'Her kayıt için aşağıdaki alt parçalar tekrar eder.' },
    // v2.609 — Kayıt bloğunun iç parçaları; her kayıt için tekrar eder.
    // v2.763 — Yalnız NİHAİ durum yazılır; eksik incelemede metin üretilmez.
    // v2.765 — Varsayılan sıra: özet → bilgi → teknik uyarı → konuşmacı →
    // zaman grafiği → deşifre → belirsiz okuma notları.
    { key: 'recordStatus', label: 'Kayıt inceleme özeti', group: 'record', defaultOff: true, hint: 'Bölüm sayısı, dinlenme ve anlaşılmadı sayısı; inceleme tamamlanmamışsa rapor çıktısı kilitlenir.' },
    { key: 'recordMeta', label: 'Kayıt bilgisi', group: 'record', hint: 'Süre, biçim ve dosya bilgisi.' },
    { key: 'warnings', label: 'Teknik uyarılar', group: 'record', hint: 'Çözümlenemeyen/konuşma bulunmayan kayıt ve dil tutarsızlığı uyarıları; yalnız uyarı varsa çıkar.' },
    { key: 'recordSpeakers', label: 'Konuşmacı tablosu', group: 'record', table: 'materialSpeakers', hint: 'Bu kayıtta konuşanların tablosu; konuşmacı varsa çıkar.' },
    { key: 'timeline', label: 'Konuşmacı zaman çizelgesi', group: 'record', defaultOff: true, hint: 'Her satır bir konuşmacı, dolu blok konuşulan zaman aralığı. Hangi konuşmacıların çizileceğini, etiketlerini ve açıklama metnini buradan seçin. Varsayılan kapalı.' },
    { key: 'transcript', label: 'Deşifre tablosu', group: 'record', table: 'segments', hint: 'Zaman damgalı deşifre tablosu; bölüm varsa çıkar.' },
    { key: 'ambiguousNotes', label: 'Belirsiz okuma notları', group: 'record', hint: 'Deşifre tablosunun altında B001 gibi bölüm numarasıyla iki okumayı ve seçileni yazar; belirsiz okuma varsa çıkar.' },
    // v2.808 — DURUM/GÖZLEM sütunu kapalıysa bilgiyi özetleyen İSTEĞE BAĞLI not.
    { key: 'columnNotes', label: 'Kapalı sütun notları', group: 'record', defaultOff: true, hint: 'DURUM veya GÖZLEM sütunu kapalıysa gözlemleri ve onay dışı durumları tür bazında (kaç bölüm, ilk/son) yazar. Sütunlar açıksa bir şey yazmaz.' },
    { key: 'unanalyzed', label: 'Çözümlenemeyen kayıtlar', hint: 'Boş veya okunamayan dosyalar; inceleme bekleyen bölüm değildir.' }
  ],
  // v2.565 — Kalan bölümler.
  // v2.721 — Kapak varsayılanı: yalnız başlık, ilgi, görevlendirme/inceleme/
  // rapor tarihi, rapor no, bilirkişi adı ve sicil açık. Künye bilgileri
  // (mahkeme, dosya no, taraflar) kapakta tekrarlanmaz; künye bölümündedir.
  cover: [
    { key: 'court', label: 'Mahkeme / merci adı', defaultOff: true },
    { key: 'heading', label: 'Rapor başlığı' },
    { key: 'fileNo', label: 'Dosya no', defaultOff: true },
    { key: 'reportNo', label: 'Rapor no' },
    { key: 'subject', label: 'Konu', defaultOff: true },
    { key: 'date', label: 'Tarih', defaultOff: true },
    { key: 'plaintiff', label: 'Taraf', defaultOff: true },
    { key: 'plaintiffCounsel', label: 'Vekil', defaultOff: true },
    { key: 'defendant', label: 'Karşı taraf', defaultOff: true },
    { key: 'defendantCounsel', label: 'Karşı taraf vekili', defaultOff: true },
    { key: 'assignment', label: 'İlgi (görevlendirme)' },
    { key: 'assignmentDate', label: 'Görevlendirme tarihi' },
    { key: 'assignmentDuration', label: 'Verilen süre', defaultOff: true },
    { key: 'dueDate', label: 'Son teslim tarihi', defaultOff: true },
    { key: 'inspectionDate', label: 'İnceleme tarihi' },
    { key: 'reportDate', label: 'Rapor tarihi' },
    { key: 'expertName', label: 'Bilirkişi adı' },
    { key: 'expertTitle', label: 'Bilirkişi unvanı', defaultOff: true },
    { key: 'registryNo', label: 'Sicil no' },
    { key: 'expertField', label: 'Uzmanlık alanı', defaultOff: true }
  ],
  // v2.641 — İmza bloğundaki her alan tek tek açılıp kapatılabilir ve sırası
  // taşınabilir. Varsayılan: hepsi AÇIK (mevcut görünüm değişmez).
  signature: [
    { key: 'expertName', label: 'Bilirkişi adı' },
    { key: 'expertTitle', label: 'Unvan' },
    { key: 'registryNo', label: 'Sicil no' },
    { key: 'expertField', label: 'Uzmanlık alanı' },
    { key: 'impartiality', label: 'Tarafsızlık beyanı' },
    { key: 'signatureMethod', label: 'İmza yöntemi' },
    { key: 'signatureLabel', label: 'İmza satırı' }
  ],
  // v2.651 — ÖNERİLEN KÜNYE SIRASI: merci → dosya no → rapor no → konu →
  // tarih → taraflar → görevlendirme/süre → inceleme/rapor tarihi → notlar.
  // v2.721 — Künye varsayılanı: mahkeme, dosya no, konu, dava tarihi, taraflar,
  // görevlendirme tarihi, verilen süre ve erken teslim açık; rapor no, rapor/
  // inceleme tarihi ve bilirkişi alanları kapakta olduğu için künyede kapalı.
  identity: [
    { key: 'merci', label: 'Mahkeme / merci' },
    { key: 'fileNo', label: 'Dosya no' },
    { key: 'reportNo', label: 'Rapor no', defaultOff: true },
    { key: 'subject', label: 'Konu' },
    { key: 'date', label: 'Tarih' },
    { key: 'plaintiff', label: 'Taraf' },
    { key: 'plaintiffCounsel', label: 'Vekil' },
    { key: 'defendant', label: 'Karşı taraf' },
    { key: 'defendantCounsel', label: 'Karşı taraf vekili' },
    { key: 'assignmentDate', label: 'Görevlendirme tarihi' },
    { key: 'assignmentDuration', label: 'Verilen süre' },
    { key: 'dueDate', label: 'Son teslim tarihi' },
    { key: 'earlyDelivery', label: 'Teslim durumu' },
    { key: 'inspectionDate', label: 'İnceleme tarihi', defaultOff: true },
    { key: 'reportDate', label: 'Rapor tarihi' },
    { key: 'expertName', label: 'Bilirkişi adı', defaultOff: true },
    { key: 'expertTitle', label: 'Unvan', defaultOff: true },
    { key: 'registryNo', label: 'Sicil no', defaultOff: true },
    { key: 'expertField', label: 'Uzmanlık alanı', defaultOff: true },
    { key: 'notes', label: 'Uyarı ve notlar', defaultOff: true }
  ],
  // v2.649 — Yöntem üç alt parça: her biri ayrı aç/kapat ve sıralanabilir.
  method: [
    { key: 'methodText', label: 'İnceleme yöntemi' },
    { key: 'scientific', label: 'Bilimsel dayanak' },
    { key: 'technical', label: 'Teknik dayanak' }
  ],
  questions: [{ key: 'list', label: 'Soru listesi' }],
  answers: [
    { key: 'intro', label: 'Giriş' },
    { key: 'items', label: 'Soru cevapları' }
  ],
  // v2.660 — Hukuki dayanaklar parçalara ayrıldı: her parça açılıp kapatılır.
  legalBasis: [
    { key: 'scope', label: 'Uzmanlık alanı ve kapsam' },
    { key: 'framework', label: 'Genel hukuki çerçeve' },
    { key: 'standards', label: 'Kullanılan teknik standartlar' },
    { key: 'limit', label: 'Görev ve yorum sınırı' }
  ],
  limits: [
    { key: 'intro', label: 'Giriş' },
    // v2.962 — SIRA: önce ÖLÇÜLEN somut sınırlılıklar (olgu), sonra uzmanın
    // açıklaması. Önce ters sıradaydı; okuyucu soyut metni görüp somut maddeye
    // sonra geliyordu.
    { key: 'measured', label: 'Ölçülen sınırlılıklar' },
    { key: 'text', label: 'Sınırlılık açıklaması' },
    // v2.972 — Otomatik perde ölçümü sınırlılık DEĞİL, teknik nottur; ölçülen
    // listesine karışmaz, ayrı parça olarak ölçülen/açıklamadan SONRA yazılır.
    // Bilirkişi dinleyerek etiketlediği için varsayılan KAPALI. Parça sırası
    // kullanıcı ↑/↓ ile değiştirilebilir (`after: 'text'` eski dosyalar için).
    { key: 'voiceNote', label: 'Ses tutarlılığı ölçüm notu', defaultOff: true, after: 'text' },
    // v2.973 — Kırpılma konumu: bilirkişi "şu kayıtta şu aralıkta kırpılma"
    // yazar. v2.978 — Kırpılma TEK parça: ölçüm cümlesi + kayıt + zaman +
    // bölüm burada toplanır. Varsayılan AÇIK (kırpılma varsa görünür; yoksa
    // parça çizilmez); kullanıcı kapatabilir, ↑/↓ ile taşıyabilir.
    { key: 'clipLocation', label: 'Kırpılma', after: 'voiceNote' },
    // v2.633/v2.634 — 56.12 kapsam paragrafı atama/kapsam bölümünde var;
    // burada varsayılan KAPALI (tekrar yok). ANAHTAR `scopeNote`: eski
    // dosyalarda `scope:true` kayıtlı olsa bile yeni anahtar KAPALI başlar
    // (kayıt göçü); istenirse ayardan açılır.
    { key: 'scopeNote', label: 'Kapsam', defaultOff: true },
    { key: 'procedureNote', label: 'Ek rapor ve itiraz' }
  ],
  tech: [
    { key: 'intro', label: 'Giriş' },
    { key: 'table', label: 'Teknik tablo' },
    { key: 'notes', label: 'Notlar' }
  ],
  // v2.659 — Okuma metni başlığı artık PARÇA: her alan ayrı aç/kapat ve
  // sıralanabilir. `time` varsayılan kapalı (ayrıntı Bulgular'da).
  readingText: [
    { key: 'intro', label: 'Giriş' },
    { key: 'key', label: 'Kişi anahtarı (A/B/C)' },
    { key: 'groups', label: 'Okuma blokları' },
    { key: 'speakerCode', label: 'Konuşmacı kodu' },
    { key: 'speakerLabel', label: 'Konuşmacı etiketi' },
    { key: 'tags', label: 'Gözlem / rol etiketleri' },
    { key: 'segmentNo', label: 'Bölüm no (B001…)', defaultOff: true },
    { key: 'time', label: 'Zaman aralığı', defaultOff: true },
    { key: 'count', label: 'Bölüm sayısı' },
    { key: 'status', label: 'Durum' }
  ],
  // v2.571 — Üç tablo ayrı yönetilir: teslim, materyaller, iade.
  handoverRecord: [
    { key: 'intro', label: 'Giriş' },
    { key: 'handover', label: 'Fizikî dosya teslimi' },
    { key: 'items', label: 'Teslim alınan materyaller', table: 'physicalItems' },
    { key: 'return', label: 'Fizikî dosya iadesi' }
  ]
};
export const REPORT_PART_MODES = ['combined', 'headed'];
export const REPORT_PART_MODE_LABEL = { combined: 'Birleşik', headed: 'Alt başlıklı' };
export function emptyReportParts() {
  const out = {};
  for (const parent of Object.keys(REPORT_SECTION_PARTS)) {
    out[parent] = {};
    for (const p of REPORT_SECTION_PARTS[parent]) out[parent][p.key] = p.defaultOff !== true;
  }
  return out;
}
export function normalizeReportParts(src) {
  const base = emptyReportParts();
  if (!src || typeof src !== 'object') return base;
  for (const parent of Object.keys(base)) {
    const s = src[parent];
    if (!s || typeof s !== 'object') continue;
    for (const key of Object.keys(base[parent])) if (typeof s[key] === 'boolean') base[parent][key] = s[key];
  }
  return base;
}
// v2.754 — KAYIT KAYIT BULGU PARÇALARI. Yalnız `findings` kayıt bloğunun alt
// parçaları için, materyal kimliği → parça → açık/kapalı. Genel parça ayarı
// varsayılandır; buradaki değer yalnız o kaydı ezer. Profillere/profil dışa
// aktarımına GİRMEZ (materyal kimliği taşınmaz).
export const REPORT_RECORD_PART_KEYS = Object.freeze(
  (REPORT_SECTION_PARTS.findings || []).filter((d) => d.group === 'record').map((d) => d.key)
);
export function normalizeRecordParts(src) {
  const out = {};
  if (!src || typeof src !== 'object') return out;
  const valid = new Set(REPORT_RECORD_PART_KEYS);
  for (const [mid0, obj] of Object.entries(src)) {
    const mid = String(mid0 || '').trim();
    if (!mid || !obj || typeof obj !== 'object') continue;
    const o = {};
    for (const k of valid) if (typeof obj[k] === 'boolean') o[k] = obj[k];
    if (Object.keys(o).length) out[mid.slice(0, 80)] = o;
  }
  return out;
}
export function normalizeRecordPartTitles(src) {
  const out = {};
  if (!src || typeof src !== 'object') return out;
  const valid = new Set(REPORT_RECORD_PART_KEYS);
  for (const [mid0, obj] of Object.entries(src)) {
    const mid = String(mid0 || '').trim();
    if (!mid || !obj || typeof obj !== 'object') continue;
    const o = {};
    for (const k of valid) {
      const t = String(obj[k] || '').trim();
      if (t) o[k] = t.slice(0, 160);
    }
    if (Object.keys(o).length) out[mid.slice(0, 80)] = o;
  }
  return out;
}
export function normalizeRecordPartOrder(src) {
  const out = {};
  if (!src || typeof src !== 'object') return out;
  for (const [mid0, arr0] of Object.entries(src)) {
    const mid = String(mid0 || '').trim();
    if (!mid || !Array.isArray(arr0)) continue;
    const arr = [];
    for (const k of arr0) if (REPORT_RECORD_PART_KEYS.includes(k) && !arr.includes(k)) arr.push(k);
    for (const k of REPORT_RECORD_PART_KEYS) if (!arr.includes(k)) arr.push(k);
    out[mid.slice(0, 80)] = arr;
  }
  return out;
}
// v2.759 — KAYIT DÜZEYİNDE GÖRÜNÜRLÜK. Yalnız `true` değerleri tutulur;
// materyal kimliği taşır, profillere/dışa aktarılan düzene girmez.
export function normalizeRecordHidden(src) {
  const out = {};
  if (!src || typeof src !== 'object') return out;
  for (const [mid0, v] of Object.entries(src)) {
    const mid = String(mid0 || '').trim();
    if (!mid || v !== true) continue;
    out[mid.slice(0, 80)] = true;
  }
  return out;
}
export function emptyReportPartMode() {
  const out = {};
  for (const parent of Object.keys(REPORT_SECTION_PARTS)) out[parent] = 'combined';
  return out;
}
export function normalizeReportPartMode(src) {
  const base = emptyReportPartMode();
  if (!src || typeof src !== 'object') return base;
  for (const parent of Object.keys(base)) if (REPORT_PART_MODES.includes(src[parent])) base[parent] = src[parent];
  return base;
}
export function normalizeReportPartTitles(src) {
  const out = {};
  if (!src || typeof src !== 'object') return out;
  for (const parent of Object.keys(REPORT_SECTION_PARTS)) {
    const s = src[parent];
    if (!s || typeof s !== 'object') continue;
    const o = {};
    for (const p of REPORT_SECTION_PARTS[parent]) {
      const t = String(s[p.key] || '').trim();
      if (t) o[p.key] = t.slice(0, 160);
    }
    if (Object.keys(o).length) out[parent] = o;
  }
  return out;
}
// v2.560 — Parça SIRASI: kullanıcı alt parçaları yukarı/aşağı taşıyabilir.
export function emptyReportPartOrder() {
  const out = {};
  for (const parent of Object.keys(REPORT_SECTION_PARTS)) out[parent] = REPORT_SECTION_PARTS[parent].map((p) => p.key);
  return out;
}
export function normalizeReportPartOrder(src) {
  const base = emptyReportPartOrder();
  if (!src || typeof src !== 'object') return base;
  for (const parent of Object.keys(base)) {
    const schema = base[parent];
    const defs = REPORT_SECTION_PARTS[parent] || [];
    const arr = Array.isArray(src[parent]) ? src[parent] : [];
    const valid = [];
    for (const k of arr) if (schema.includes(k) && !valid.includes(k)) valid.push(k);
    // v2.688 — Yeni parça, tanımındaki `after` komşusundan hemen sonra
    // eklenir (ör. "Envanter özeti" girişten sonra). `after` yoksa eski
    // davranış korunur: sona eklenir. Kullanıcının sırası bozulmaz.
    for (const k of schema) {
      if (valid.includes(k)) continue;
      const def = defs.find((d) => d.key === k);
      const after = def && def.after;
      if (after && valid.includes(after)) valid.splice(valid.indexOf(after) + 1, 0, k);
      else valid.push(k);
    }
    base[parent] = valid;
  }
  return base;
}

// ---- ÜST YAZI (v2.323) ----------------------------------------------------
// Üst yazı (sunuş yazısı) AYRI bir belgedir; rapor onun EK-1'idir. "Teslim"
// sözcüğü son teslim TARİHİ için ayrılmıştır (deliveryInfo); belge kümesi için
// "belge ekleri" denir. Ayrıntı: docs/ARSIV/UST_YAZI_PLANI.md.
// v2.387 — belge eki türleri: EK-1 rapor · bölüm eki · serbest ek.
// `reportAnnex` KALDIRILDI: rapor içi ek kavramı v2.380'de kalktı; eski kayıtlar
// `sections` ekine göç eder (aşağıdaki normalizeLetterAnnexes).
export const LETTER_ANNEX_KINDS = ['report', 'sections', 'custom'];

// ---- GÖRSEL BAĞLAM (v2.668) ---------------------------------------------
// Video karesi, görsel dosyası veya belge sayfası. TÜRETİLMİŞ kayıttır:
// kaynak dosya + kare/sayfa + hash olmadan rapora girmez. Görüntü içeriği
// incelenmez; yalnızca ortam bağlamı gösterilir.
export const VISUAL_KINDS = ['video-frame', 'image', 'document-page'];

export function emptyVisual(over = {}) {
  return {
    id: newId('vs'),
    materialId: '',
    sourceMaterialId: '',
    kind: 'image',
    sourceFileName: '',
    sourceSha256: '',
    atSec: 0,
    pageNo: 0,
    mimeType: '',
    width: 0,
    height: 0,
    sizeBytes: 0,
    sha256: '',
    method: '',
    capturedAt: '',
    capturedBy: '',
    caption: '',
    redacted: false,
    redactionNote: '',
    includeInReport: false,
    order: 0,
    ...over
  };
}

export function normalizeVisual(src = {}) {
  const s = isObj(src) ? src : {};
  const kind = VISUAL_KINDS.includes(String(s.kind || '')) ? String(s.kind) : 'image';
  return {
    ...s,
    id: s.id || newId('vs'),
    materialId: str(s.materialId),
    sourceMaterialId: str(s.sourceMaterialId),
    kind,
    sourceFileName: str(s.sourceFileName),
    sourceSha256: normalizeSha256(s.sourceSha256),
    atSec: num(s.atSec),
    pageNo: num(s.pageNo),
    mimeType: str(s.mimeType),
    width: num(s.width),
    height: num(s.height),
    sizeBytes: num(s.sizeBytes),
    sha256: normalizeSha256(s.sha256),
    method: str(s.method),
    capturedAt: str(s.capturedAt),
    capturedBy: str(s.capturedBy),
    caption: str(s.caption),
    redacted: s.redacted === true,
    redactionNote: str(s.redactionNote),
    includeInReport: s.includeInReport === true,
    order: num(s.order)
  };
}

export function emptyLetter() {
  return {
    place: '', // "Antalya" — boşsa yazılmaz
    date: '', // boşsa rapor tarihi
    // v2.942 — Tarih KULLANICI tarafından yazıldıysa sabitlenir; yazılmadıysa
    // rapor tarihini izler. Böylece paket ertesi gün açılınca tarih eskimez.
    dateManual: false,
    addressee: '', // boşsa mahkeme adından türetilir
    subject: '', // boşsa varsayılan konu
    bodyText: '', // boşsa varsayılan gövde (tek kaynak)
    // İLGİ satırı (v2.327): boşsa görevlendirme tarihinden üretilir; gerçek
    // dayanak yoksa satır hiç çizilmez. `showReference:false` satırı kapatır.
    referenceText: '',
    showReference: true,
    // İmza kipi (v2.327): 'electronic' → imza ÇİZGİSİ yok (sahte imza izlenimi
    // verilmez); 'physical' → ıslak imza için çizgi.
    signatureMode: 'electronic',
    signerTitle: '' // boşsa "Bilirkişi"
  };
}

export function normalizeLetter(v) {
  const base = emptyLetter();
  if (!isObj(v)) return base;
  const out = { ...base, ...v };
  for (const k of ['place', 'date', 'addressee', 'subject', 'bodyText', 'signerTitle', 'referenceText']) {
    out[k] = str(out[k]).trim();
  }
  out.signatureMode = out.signatureMode === 'physical' ? 'physical' : 'electronic';
  out.showReference = out.showReference !== false;
  out.dateManual = out.dateManual === true;
  // v2.387 — kaldırılan ölü alanlar eski kayıttan TAŞINMAZ.
  delete out.enabled;
  delete out.showRegistry;
  delete out.showPageCounts;
  return out;
}

/** Varsayılan: yalnız EK-1 (rapor). Rapor eki tek ve zorunludur. */
export function emptyLetterAnnexes() {
  return [{ id: 'la1', kind: 'report' }];
}

/**
 * Belge ekleri: sıra korunur, `report` tekildir ve BAŞTA durur.
 * Geçersiz tür/boş içerik düşer; bilinmeyen alanlar korunur.
 */
export function normalizeLetterAnnexes(list) {
  const src = Array.isArray(list) ? list : [];
  const out = [];
  let report = null;
  // v2.394 — BİR BÖLÜM TEK EKTE: aynı bölüm iki bölüm ekinde yer alamaz.
  // Eski/bozuk kayıtta ilk sahip kazanır; sonraki ekteki kopya düşer.
  const seenSections = new Set();
  for (const raw of src) {
    if (!isObj(raw)) continue;
    const kind = String(raw.kind || '');
    // v2.387 — GÖÇ: `reportAnnex` artık yok. Rapor içi ek kavramı v2.380'de
    // kalktığı için eski ek, BÖLÜM EKİNE çevrilir; normalizeCase taşınan
    // bölümü raporda kapatır (aynı içerik iki yerde bulunmaz).
    if (kind === 'reportAnnex') {
      const k = mapReportKey(raw.key);
      if (!REPORT_SECTION_KEYS.includes(k) || seenSections.has(k)) continue;
      seenSections.add(k);
      out.push({ ...raw, kind: 'sections', sections: [k], label: legacyAnnexTitle(raw.key), id: str(raw.id) });
      continue;
    }
    if (!LETTER_ANNEX_KINDS.includes(kind)) continue;
    if (kind === 'report') {
      if (report) continue;
      report = { ...raw, kind, id: str(raw.id) || 'la1' };
      continue;
    }
    if (kind === 'sections') {
      const sections = (Array.isArray(raw.sections) ? raw.sections : [])
        .filter((k) => REPORT_SECTION_KEYS.includes(k))
        .filter((k) => {
          if (seenSections.has(k)) return false;
          seenSections.add(k);
          return true;
        });
      if (!sections.length) continue;
      out.push({ ...raw, kind, sections, label: str(raw.label), id: str(raw.id) });
    } else {
      const title = str(raw.title);
      const content = str(raw.content);
      if (!title && !content) continue; // boş serbest ek yazılmaz
      out.push({ ...raw, kind, title, content, id: str(raw.id) });
    }
  }
  const all = [report || { id: 'la1', kind: 'report' }, ...out];
  // Eksik kimlikler deterministik verilir (rastgele değil; test edilebilir).
  const used = new Set(all.map((a) => a.id).filter(Boolean));
  let n = 1;
  for (const a of all) {
    if (a.id) continue;
    while (used.has('la' + n)) n++;
    a.id = 'la' + n;
    used.add(a.id);
  }
  return all;
}

/**
 * Belge eklerine TAŞINMIŞ bölüm anahtarları (v2.324). Taşınan bölüm raporda
 * ÇİZİLMEZ; içerik yalnız ekinde bulunur (çift üretim yok).
 */
export function letterMovedSectionKeys(annexes) {
  const out = new Set();
  for (const a of normalizeLetterAnnexes(annexes)) {
    if (a.kind !== 'sections') continue;
    for (const k of a.sections) out.add(k);
  }
  return out;
}

/**
 * Bir bölümün hangi bölüm ekinde olduğunu söyler (v2.394).
 * TEK SAHİP kuralı: aynı bölüm yalnızca bir bölüm ekinde bulunur; yoksa null.
 */
export function letterSectionOwner(annexes, key) {
  const k = String(key || '');
  if (!k) return null;
  for (const a of normalizeLetterAnnexes(annexes)) {
    if (a.kind === 'sections' && (a.sections || []).includes(k)) return a;
  }
  return null;
}

/** Bölümleri belge eklerinden çıkarır (rapora geri döner); boşalan ek düşer. */
export function removeSectionsFromLetterAnnexes(annexes, keys) {
  const drop = new Set(Array.isArray(keys) ? keys : [keys]);
  const out = [];
  for (const a of normalizeLetterAnnexes(annexes)) {
    if (a.kind !== 'sections') {
      out.push(a);
      continue;
    }
    const left = a.sections.filter((k) => !drop.has(k));
    if (left.length) out.push({ ...a, sections: left });
  }
  return normalizeLetterAnnexes(out);
}

/** EK numarası TÜRETİLİR: bitişik, silinen/kapatılan ek boşluk bırakmaz. */
export function letterAnnexNumbering(annexes) {
  return normalizeLetterAnnexes(annexes).map((a, i) => ({ ...a, no: 'EK-' + (i + 1) }));
}

export function emptyCase(over = {}) {
  return {
    schemaVersion: SCHEMA_VERSION,
    schemaName: SCHEMA_NAME,

    id: newId('case'),
    createdAt: '',
    updatedAt: '',

    // Durum
    status: 'draft',
    reportType: 'hukuk',

    // Kapak
    court: '',
    fileNo: '',
    subject: '',
    // İNCELEME KONUSU (v2.354): dava konusundan AYRI. Dava konusu hukuki
    // uyuşmazlıktır; inceleme konusu bilirkişiye verilen teknik görevdir.
    // Boşsa raporun 1. bölümünde satır yazılmaz (aynı metin iki kez basılmaz).
    examinationSubject: '',
    caseDate: '',
    inspectionDate: '',

    // Taraflar
    parties: {
      plaintiff: '',
      plaintiffCounsel: '',
      defendant: '',
      defendantCounsel: ''
    },

    // Görevlendirme
    assignment: {
      date: '',
      dueDate: '',
      durationDays: '',
      // Son teslim tarihi kullanıcı tarafından elle yazıldıysa true. Otomatik
      // hesap (görevlendirme tarihi + süre) elle yazılanı EZMEZ.
      dueDateManual: false,
      scope: '',
      body: '' // Görevlendirme yazısı metni
    },

    // Bilirkişi ve ekip
    expert: {
      name: '',
      // UNVAN (v2.391): imza bloğunda adın altında yazılır ("Bilirkişi",
      // "Doç. Dr." gibi). Uzmanlık alanından AYRIDIR; künyede alan olarak durur.
      // Boş = varsayılan "Bilirkişi" (gösterimde); böylece birleştirme ve
      // varsayılan değer gerçek unvanı maskelemez.
      title: '',
      registryNo: '',
      field: '56.12 – Ses kayıtlarının metin hâline dönüştürülmesi'
    },
    team: [], // emptyTeamMember() listesi
    // DOSYA GENELİ KİŞİLER (v2.205): aynı kişi birden çok kayıtta görünüyorsa
    // burada TEK kayıt olarak tutulur; kayıt içi konuşmacılar `personId` ile
    // bağlanır. Uzman kanaatidir; otomatik kimlik tespiti değildir.
    speakers: [], // emptyCaseSpeaker() listesi
    // ÇALIŞMA NOTLARI (v2.356): kişisel defter; rapora GİRMEZ, eklerine girmez.
    notebook: [],
    // BAKANLIK YAZILARI (v2.528): süre uzatım, ek rapor, önceki rapor
    // çelişkisi ve uzman görüşü değerlendirmesi. Ayrı belge; rapora girmez.
    compliance: emptyCompliance(),
    ministryChecklist: emptyMinistryChecklist(),
    // DİSK ENVANTERİ (v2.215): delil paketindeki disk.json kayıtları.
    // Disk/bölüm/birim metadata'sı + dizin ağacı; raw sektör YOKTUR.
    // Kayıtlar burada tutulur; materyal `origin.acquisition.diskId` ile bağlanır.
    disks: [],
    // GÖRSEL BAĞLAM (v2.668): video karesi / görsel / belge sayfası.
    // Yalnızca bağlam içindir; görüntü içeriği incelenmez.
    visuals: [],

    // ÜST YAZI (v2.323): ayrı belge; rapor onun EK-1'idir.
    letter: emptyLetter(),
    letterAnnexes: emptyLetterAnnexes(),

    // FİZİKÎ DOSYA TESLİM VE İADE (v2.330): kâğıt dosya + fizikî materyal
    // (USB/CD/DVD…) teslim ve iade kaydı. Ses kökeninden (`origin`) AYRIDIR;
    // UYAP erişimi burada tutulmaz ve zorunlu değildir.
    physicalFile: emptyPhysicalFile(),
    // TESLİM (v2.405): UYAP alındısı, imzalı UDF özeti, belge paketi kaydı.
    uyapReceipt: emptyUyapReceipt(),
    signedUdf: emptySignedUdf(),
    deliveryRecord: emptyDeliveryRecord(),

    // Rapor
    // v2.844 — ETKİN ÇALIŞMA SÜRESİ (ölçüm). Tahmin, uydurma sabit hızla değil
    // uzmanın kendi hızıyla yapılır: deşifre ekranında geçen, boşta sayılmayan
    // süre burada birikir. `days` günlük toplamları tutar (günlük kapasite için).
    work: { activeSec: 0, days: {}, updatedAt: '' },
    report: {
      date: '',
      // v2.843 — Rapor tarihi BUGÜNÜ İZLER: uzman rapor ekranını açtığında tarih
      // bugüne çekilir. Kullanıcı tarihi elle yazdıysa `dateManual` true olur ve
      // otomatik güncelleme onu EZMEZ.
      dateManual: false,
      // BELGE KİMLİĞİ (v2.401): rapor numarası. İlk üretimde yazılır ve
      // her açılışta DEĞİŞMEZ; dosya numarası (mahkemenin numarası) DEĞİLDİR.
      // `noManual`: kullanıcı elle yazdıysa otomatik üretim onu EZMEZ.
      no: '',
      noManual: false,
      // KAYIT TAKMA ADI (v2.406): raporda özgün dosya adı yerine KAYIT-01.
      // VARSAYILAN AÇIK (gizlilik); kullanıcı Biçim panelinden kapatabilir.
      anonRecords: true,
      // Gömülü metadata (cihaz beyanı) rapora girsin mi? VARSAYILAN AÇIK:
      // dosyadan okunan etiket bilgisi raporda görünür; bilirkişi bölümü
      // kapatabilir. `embeddedExplicit` kullanıcının bilinçli seçimini işaretler;
      // eski dosyalarda bu alan yoksa varsayılan uygulanır (v2.418).
      includeEmbedded: true,
      embeddedExplicit: false,
      // Konuşmacı yöntem notu (v2.303): otomatik ön-atama kullanıldıysa rapora
      // dürüst bir yöntem cümlesi eklenir. VARSAYILAN KAPALI; kullanıcı açar.
      speakerMethod: false,
      // Okuma metninde zaman aralıkları gösterilsin mi? VARSAYILAN KAPALI:
      // okuma metni sade kalsın; ayrıntı Bulgular tablosundadır (v2.483).
      readingTime: false,
      // v2.657 — Okuma metni düzeni ve başlık alanları.
      readingStyle: 'inline',
      findingsDensity: '',
      // v2.809 — Deşifre tablosunda konuşmacı hücreleri tur boyunca
      // birleştirilsin mi? VARSAYILAN AÇIK: veri değişmez, yalnız dört
      // konuşmacı sütunu tek hücrede gösterilir. Kullanıcı kapatabilir.
      speakerSpan: true,
      // v2.981 — Eşzamanlı konuşma GÖSTERİMİ (yalnız görünüm; veri değişmez).
      // simNested: çakışan (farklı konuşmacı) komşu satır “↳” ile girintilenir.
      // simTable: kayıt başına “Eşzamanlı konuşmalar” yan yana tablosu eklenir.
      // İkisi de varsayılan KAPALI; mevcut tablo aynen kalır.
      simNested: false,
      simTable: false,
      readingShowCode: true,
      readingShowLabel: true,
      readingPartsSchema: 2,
      methodText: '',
      // v2.967 — Soru yoksa yazılacak metin bilirkişi tarafından düzenlenebilir.
      questionsNote: '',
      limitationsText: '',
      // v2.973 — Kırpılma konumu: bilirkişinin yazdığı "şu kayıtta şu aralıkta
      // kırpılma" notu. Boşsa yalnız yumuşak ölçüm cümlesi kalır.
      clippingNote: '',
      conclusionText: '',
      findingsIntroText: '',
      // RAPOR ÖZETİ GİRİŞİ (v2.359): dosyaya özel; boşsa etkin varsayılan
      // (Ayarlar → Kendi varsayılan metinlerim) kullanılır.
      summaryIntroText: '',
      recordParts: {},
      recordPartTitles: {},
      recordPartOrder: {},
      recordHidden: {},
      // v2.760 — Bulgular deşifre tablosu zaman biçimi (kısa varsayılan).
      findingsTimeFormat: 'short',
      // Bölüm görünürlüğü (v2.219): anahtar → açık mı. Varsayılan tümü açık.
      sections: emptyReportSections(),
      // BÖLÜM ARŞİVİ (v2.389): anahtar → true. Arşivdeki bölüm ÇALIŞMA
      // LİSTESİNDE ve RAPORDA görünmez (üst yazıda da kullanılmaz). Silme
      // DEĞİLDİR: veri durur; Arşiv panelinden geri alınır. Profil/birleştirme
      // arşivi açamaz. Numarayı tüketmez, içindekilere girmez.
      archived: {},
      // Rapor iskeleti (v2.227): gövde sırası + ek sırası + ek görünürlüğü.
      layout: emptyReportLayout(),
      // Tablo sütun görünürlüğü (v2.235): tümü açık.
      columns: emptyReportColumns(),
      columnsSchema: 2,
      // Numaralandırma (v2.285): 'auto' | 'letters' | 'none'.
      numbering: 'auto',
      // Bölüm başlığı düzenlemeleri (v2.285): anahtar → kullanıcı başlığı.
      // Boş/eksik anahtar varsayılan başlığı kullanır.
      titles: {},
      // Serbest rapor blokları (v2.287): { id, title, text, on }.
      // Sıra `layout.order` içinde `free:<id>` ile tutulur.
      blocks: [],
      // Kullanıcı rapor profilleri (v2.288): yalnız düzen; kanıt/metin taşımaz.
      userProfiles: [],
      // Sütun başlığı düzenlemeleri (v2.295): tablo → sütun → metin.
      labels: {},
      // Sayfalı önizleme (v2.221): A4 sayfa çizgileri. VARSAYILAN KAPALI
      // (en temiz hâl sürekli kâğıttır); kullanıcı açarsa görünür.
      pageView: false,
      // Teknik ortam (v2.222): elle doldurulur; boşsa rapora "—".
      tech: emptyReportTech(),
      // Rapor biçimi (v2.238): sayfa · font · punto · yön. TEK KAYNAK; ekran,
      // yazdırma/PDF (@page), DOCX ve UDF bu değerleri okur.
      format: emptyReportFormat(),
      // v2.648 — kapak görünümü (klasik / künye tablosu).
      coverStyle: 'classic',
      // v2.944 — kapak dikey hizası (üst / orta / alt). Varsayılan üst.
      coverVAlign: 'top',
      // v2.669 — görsel bağlam karelerinin rapor yerleşimi.
      visualSize: 'medium',
      // v2.673 — kapak/künye başlık ve içerik hizası.
      coverAlign: emptyFrontAlign('center', 'center'),
      identityAlign: emptyFrontAlign('left', 'left'),
      // v2.670 — görsel künyesinde gösterilecek alanlar.
      visualFields: emptyReportVisualFields(),
      // v2.772 — konuşmacı zaman grafiği etiketleri.
      graphLabels: emptyReportGraphLabels(),
      // v2.800 — konuşma sırasında gizlenen konuşmacı KODLARI (S1, S2…).
      timelineHidden: [],
      // v2.803 — grafiğin altına açıklama yazılsın mı? (varsayılan: evet)
      graphNote: true,
      // v2.821 — çizelgenin metin alanları ayrı ayrı açılıp kapatılabilir.
      graphLead: true,
      graphScope: true,
      graphLegend: true,
      // v2.821 — kullanıcı tanımlı okuma açıklaması; boşsa varsayılan yazılır.
      timelineNote: '',
      // v2.650 — kullanıcı tanımlı sütun genişlikleri (%).
      columnWidths: {},
      // v2.658 — kullanıcı tanımlı sütun sırası (tablo → anahtar dizisi).
      columnOrder: {},
      columnOrderSchema: REPORT_COLUMN_ORDER_SCHEMA,
      // Üst/alt yazı (v2.646): üç köşe; sağ alt sayfa numarasıdır.
      chrome: emptyReportChrome(),
      // Tarafsızlık beyanı (v2.341): 56.12 künyesinin "hâl beyanı" alanı.
      // Boşsa rapora SATIR BASILMAZ (uydurma "—" yok).
      impartiality: '',
      // İmza yöntemi (v2.643): '' | 'wet' | 'electronic'. Boşsa satır basılmaz.
      signatureMethod: '',
      // Kalite kontrolü / ikinci göz (v2.226): elle; boşsa rapora "—".
      qcBy: '',
      qcScope: '',
      qcDate: '',
      // Rapor revizyonları (v2.227): yalnız rapor düzeni + rapor metinleri.
      // Kanıt (ses/bölüm) saklanmaz; en çok 10 kayıt tutulur.
      revisions: []
    },
    questions: [], // emptyQuestion() listesi

    // İçerik
    materials: [],

    // Ortak çalışma
    shared: false,
    lastEditedBy: '', // teamMember.id
    mergeLog: [], // [{ at, actor, source, applied, conflicts }]

    ...over
  };
}

// ---- 6. Normalleştirme (eksik alanı tamamla, tipi düzelt) ------------------
// Amaç: eski/eksik kaydı ÇÖKERTMEDEN açmak. Veri kaybı yok; bilinmeyen alan
// korunur (`...src`). Dönen nesne her zaman geçerli şekle sahiptir.

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const pick = (v, allowed, fallback) => (allowed.includes(v) ? v : fallback);
const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));

/** Geçerli bir yıl/ay/gün mü? Takvim taşmasını (31 Şubat gibi) reddeder. */
function validYmd(y, mo, da) {
  if (!(y >= 1900 && y <= 2200 && mo >= 1 && mo <= 12 && da >= 1 && da <= 31)) return false;
  const d = new Date(Date.UTC(y, mo - 1, da));
  return d.getUTCFullYear() === y && d.getUTCMonth() === mo - 1 && d.getUTCDate() === da;
}

/**
 * Tarih metnini YYYY-MM-DD'ye çevirir; çözemezse boş döner.
 * Kabul: 2026-11-10, 2026-11-10T09:30:00+03:00, 10.11.2026, 10/11/2026.
 * Uydurma yok: geçersiz tarih boş kalır, ham değer çağıran tarafta korunur.
 */
export function dateOnlyFromAny(v) {
  const s = str(v).trim();
  if (!s) return '';
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ].*)?$/);
  if (m) {
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const da = Number(m[3]);
    return validYmd(y, mo, da) ? `${y}-${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}` : '';
  }
  m = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})(?:\s+.*)?$/);
  if (m) {
    const da = Number(m[1]);
    const mo = Number(m[2]);
    const y = Number(m[3]);
    return validYmd(y, mo, da) ? `${y}-${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}` : '';
  }
  return '';
}

/** SHA-256 TEK BİÇİM (v2.629): boşluk atılır, KÜÇÜK harfe çevrilir.
 *  Bazı edinim araçları büyük harf yazar; doğrulama, mükerrer tespiti ve
 *  gruplama aynı biçimi görmelidir (aksi hâlde aynı dosya "farklı" görünür). */
export const normalizeSha256 = (v) => str(v).trim().toLowerCase();
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

// ---- 5b. Fizikî dosya teslim ve iade (v2.330) ----------------------------
// KURAL: teslim ve iade AYRI kayıtlardır (ayrı tarih/saat). Teslim alınan
// materyal listesi iade ekranına AYNEN gelir; hiçbir materyal kendiliğinden
// "iade edildi" sayılmaz. Dosya içeriği sayılmadıysa bu durum açıkça yazılır.
export function emptyPhysicalItem(over = {}) {
  return {
    id: newId('pf'),
    type: 'usb',
    label: '', // görülebilen marka/model/etiket
    serial: '',
    capacity: '', // kapasite/boyut (ör. 32 GB) — varsa
    seal: '', // mühür/ambalaj numarası
    condition: '', // teslim anındaki fizikî durum
    related: false, // inceleme göreviyle ilgili mi
    materialId: '', // ilişkili ses kaydı (varsa)
    diskId: '', // ilişkili dijital ortam (case.disks) — çoklu kayıt bağı
    opened: false, // açıldı/incelendi mi (varsayılan HAYIR)
    closedAt: '', // kapatma / yeniden mühürleme
    closedBy: '',
    closedWitness: '',
    newSeal: '',
    closingNote: '',
    returned: false,
    returnSeal: '',
    returnCondition: '',
    note: '',
    ...over
  };
}

// ---- TESLİM: UYAP alındısı · imzalı UDF · belge paketi (v2.405) ----------
// Bunlar DOSYA (case) düzeyindedir. UYAP alındısı ve imzalı UDF bilgisi
// KULLANICI BEYANIDIR; uygulama portala göndermez, e-imza üretmez.
export function emptyUyapReceipt(over = {}) {
  return {
    at: '', // YYYY-MM-DDTHH:MM
    docType: '', // Bilirkişi raporu / Üst yazı / Ek / Diğer
    portalNo: '', // portal işlem/alındı no
    fileName: '', // gönderilen dosya adı
    note: '',
    ...over
  };
}
export function normalizeUyapReceipt(src = {}) {
  const s = isObj(src) ? src : {};
  return {
    at: str(s.at),
    docType: str(s.docType),
    portalNo: str(s.portalNo),
    fileName: str(s.fileName),
    note: str(s.note)
  };
}
// İMZALI UDF: imza sonrası baytlar değiştiği için ayrı SHA-256 tutulur.
export function emptySignedUdf(over = {}) {
  return { name: '', sha256: '', at: '', note: '', ...over };
}
export function normalizeSignedUdf(src = {}) {
  const s = isObj(src) ? src : {};
  return {
    name: str(s.name),
    sha256: str(s.sha256).toLowerCase(),
    at: str(s.at),
    note: str(s.note)
  };
}
// BELGE PAKETİ kaydı: ZIP'in bu cihazda üretildiğini gösterir (içerik değil).
export function emptyDeliveryRecord(over = {}) {
  return { lastZipAt: '', lastZipName: '', ...over };
}
export function normalizeDeliveryRecord(src = {}) {
  const s = isObj(src) ? src : {};
  return { lastZipAt: str(s.lastZipAt), lastZipName: str(s.lastZipName) };
}

export function emptyPhysicalFile(over = {}) {
  return {
    // ZARF AÇMA / MATERYAL SAYIM (v2.402): fizikî dosya veya mühürlü zarfın
    // açıldığı an, açan kişi ve tanık. Teslim/iade tarihlerinden AYRIDIR;
    // yalnız girilen bilgi tutanağa ve rapora basılır (uydurma yok).
    openedAt: '', // YYYY-MM-DDTHH:MM
    openedBy: '',
    witness: '',
    openingNote: '',
    // KAPATMA / YENİDEN MÜHÜRLEME (v2.423): inceleme sonrası zarf/ambalaj
    // kapatılırken tarih, kapatan, tanık ve yeni mühür no. Uydurma yok.
    closedAt: '',
    closedBy: '',
    closedWitness: '',
    newSeal: '',
    closingNote: '',
    // Teslim alma
    handover: {
      delivered: false, // fizikî dosya teslim alındı mı (UYAP erişimi bunun dışındadır)
      at: '', // YYYY-MM-DDTHH:MM (yerel)
      deliveredBy: '', // teslim eden görevli
      receivedBy: '', // teslim alan bilirkişi
      folders: '', // klasör / cilt sayısı
      pages: '', // sayfa sayısı (biliniyorsa)
      condition: '',
      indexDelivered: 'unknown', // dizi pusulası: yes | no | unknown
      indexNote: '',
      note: ''
    },
    items: [], // emptyPhysicalItem() listesi
    // İade
    returned: false,
    return: {
      at: '',
      returnedBy: '', // iade eden bilirkişi
      receivedBy: '', // iade alan görevli
      folders: '',
      condition: '',
      indexCompared: 'unknown', // dizi pusulasıyla karşılaştırıldı mı: yes | no | unknown
      differences: '',
      note: ''
    },
    // Belge kopyaları (taranmış dizi pusulası, imzalı tutanak kopyaları).
    // Gövde IndexedDB'de tutulur; burada YALNIZ üst veri durur.
    documents: [], // { id, kind, name, at, size, note }
    ...over
  };
}

export function normalizePhysicalItem(src = {}) {
  const s = isObj(src) ? src : {};
  return {
    ...s,
    id: str(s.id) || newId('pf'),
    type: pick(s.type, PHYSICAL_ITEM_TYPE, 'other'),
    // v2.955 — KISA ETİKET/KOD: "USB-01" gibi. Marka/model alanından AYRIDIR;
    // raporun her yerinde (maddi unsurlar + kayıt kökeni) aynı kod kullanılır.
    code: str(s.code),
    label: str(s.label),
    serial: str(s.serial),
    capacity: str(s.capacity),
    seal: str(s.seal),
    condition: str(s.condition),
    related: s.related === true,
    materialId: str(s.materialId),
    diskId: str(s.diskId),
    opened: s.opened === true,
    closedAt: str(s.closedAt),
    closedBy: str(s.closedBy),
    closedWitness: str(s.closedWitness),
    newSeal: str(s.newSeal),
    closingNote: str(s.closingNote),
    returned: s.returned === true,
    returnSeal: str(s.returnSeal),
    returnCondition: str(s.returnCondition),
    note: str(s.note)
  };
}

export function normalizePhysicalFile(src = {}) {
  const p = isObj(src) ? src : {};
  const base = emptyPhysicalFile();
  const h = isObj(p.handover) ? p.handover : {};
  const r = isObj(p.return) ? p.return : {};
  const docs = (Array.isArray(p.documents) ? p.documents : [])
    .filter(isObj)
    .map((d) => ({
      ...d,
      id: str(d.id) || newId('pfd'),
      kind: pick(d.kind, ['index', 'handover', 'return', 'opening', 'uyap', 'other'], 'other'),
      name: str(d.name),
      at: str(d.at),
      size: num(d.size),
      note: str(d.note)
    }))
    .filter((d) => d.name);
  return {
    ...base,
    ...p,
    openedAt: str(p.openedAt),
    openedBy: str(p.openedBy),
    witness: str(p.witness),
    openingNote: str(p.openingNote),
    closedAt: str(p.closedAt),
    closedBy: str(p.closedBy),
    closedWitness: str(p.closedWitness),
    newSeal: str(p.newSeal),
    closingNote: str(p.closingNote),
    handover: {
      ...base.handover,
      ...h,
      delivered: h.delivered === true,
      indexDelivered: pick(h.indexDelivered, PHYSICAL_INDEX_STATE, 'unknown')
    },
    // Bozuk (nesne olmayan) girdi materyal SAYILMAZ: hayalet satır üretilmez.
    items: (Array.isArray(p.items) ? p.items : []).filter(isObj).map(normalizePhysicalItem),
    returned: p.returned === true,
    return: {
      ...base.return,
      ...r,
      indexCompared: pick(r.indexCompared, PHYSICAL_INDEX_STATE, 'unknown')
    },
    documents: docs
  };
}

const PHYSICAL_TEXT_KEYS = [
  'handover.at',
  'handover.deliveredBy',
  'handover.receivedBy',
  'handover.folders',
  'handover.pages',
  'handover.condition',
  'handover.indexNote',
  'handover.note',
  'return.at',
  'return.returnedBy',
  'return.receivedBy',
  'return.folders',
  'return.condition',
  'return.differences',
  'return.note'
];
const pfGet = (p, path) => {
  const [a, b] = path.split('.');
  return str((p && p[a] && p[a][b]) || '');
};

/** Kullanıcı verisi var mı? Boş taslak dosyayı "dosya" yapmaz. */
export function physicalFileActive(pf) {
  if (!isObj(pf)) return false;
  const h = isObj(pf.handover) ? pf.handover : {};
  const r = isObj(pf.return) ? pf.return : {};
  if (h.delivered === true || pf.returned === true) return true;
  if ((Array.isArray(pf.items) ? pf.items : []).length) return true;
  if ((Array.isArray(pf.documents) ? pf.documents : []).length) return true;
  if (['openedAt', 'openedBy', 'witness', 'openingNote'].some((k) => str(pf[k]).trim())) return true;
  if (PHYSICAL_TEXT_KEYS.some((k) => pfGet(pf, k).trim())) return true;
  if (h.indexDelivered && h.indexDelivered !== 'unknown') return true;
  if (r.indexCompared && r.indexCompared !== 'unknown') return true;
  return false;
}

/**
 * Bir materyalin iade durumu. ÜÇ HÂL:
 *   notReturned — iade edilmedi (teslim alınmışsa EKSİK demektir)
 *   returned    — iade edildi, mühür/durum aynı
 *   changed     — iade edildi ama mühür veya fizikî durum değişmiş
 */
export function physicalItemReturnState(item) {
  const it = item || {};
  if (!it.returned) return 'notReturned';
  const seal = str(it.seal).trim();
  const retSeal = str(it.returnSeal).trim();
  const cond = str(it.condition).trim();
  const retCond = str(it.returnCondition).trim();
  if ((seal && retSeal && seal !== retSeal) || (cond && retCond && cond !== retCond)) return 'changed';
  return 'returned';
}

/** Özet sayılar. Uydurma yok: yalnız kayıtlı materyaller sayılır. */
export function physicalCounts(pf) {
  const p = normalizePhysicalFile(pf);
  const items = p.items;
  const states = items.map(physicalItemReturnState);
  return {
    items: items.length,
    related: items.filter((i) => i.related).length,
    opened: items.filter((i) => i.opened).length,
    returned: states.filter((s) => s === 'returned').length,
    changed: states.filter((s) => s === 'changed').length,
    missing: states.filter((s) => s === 'notReturned').length,
    handoverDelivered: p.handover.delivered === true,
    fileReturned: p.returned === true,
    indexDelivered: p.handover.indexDelivered,
    indexCompared: p.return.indexCompared,
    documents: p.documents.length
  };
}

/** İade edilmemiş materyaller (senaryo 4: eksik görünür olmalı). */
export function physicalMissingItems(pf) {
  const p = normalizePhysicalFile(pf);
  return p.items.filter((i) => physicalItemReturnState(i) === 'notReturned');
}

/** İade tamam mı? Eksik materyal varsa TAMAM değildir (varsayılan kabul yok). */
export function physicalReturnComplete(pf) {
  const p = normalizePhysicalFile(pf);
  if (!p.returned) return false;
  return physicalMissingItems(p).length === 0;
}

/** Teslim kaydı yeterli mi? Fizikî dosya işaretliyse tarih ve teslim eden aranır. */
export function physicalHandoverComplete(pf) {
  const p = normalizePhysicalFile(pf);
  if (!p.handover.delivered && !p.items.length) return false;
  return !!str(p.handover.at).trim();
}

export function normalizeSegment(src = {}) {
  const s = isObj(src) ? src : {};
  const obs = isObj(s.obs) ? s.obs : {};
  // BİLİNMEYEN ANAHTAR KORUNUR (v2.203): ileri sürümün eklediği gözlem bayrağı
  // bu sürümde tanınmasa bile kayıtta kalır; kaydetmede sessizce silinmez.
  // Bilinen anahtarlar her zaman bulunur (eski kayıtta eksikse false).
  const obsOut = {
    ...Object.fromEntries(Object.entries(obs).map(([k, v]) => [k, !!v])),
    ...emptyObs(obs)
  };
  const out = {
    ...s,
    id: s.id || newId('sg'),
    start: str(s.start),
    end: str(s.end),
    speakerId: str(s.speakerId),
    speaker: str(s.speaker),
    // v2.834 — İç içe (eşzamanlı) bölümün ana satır kimliği. Boşsa eski kayıt
    // veya serbest bölüm; iç içelik zaman kapsamasından türetilir.
    parentId: str(s.parentId),
    speakerAuto: !!s.speakerAuto,
    text: str(s.text),
    // Otomatik çözümleme çıktısı korunur (v2.83). Eski kayıtlarda bu alan
    // yoktur; boş kalır ve rapor "otomatik çıktı saklanmadı" der — uydurma
    // yapılmaz.
    asrText: str(s.asrText),
    asrModel: str(s.asrModel),
    asrAt: str(s.asrAt),
    textRev: Math.max(0, Math.floor(Number(s.textRev) || 0)),
    // Öneri yalnız geçerli metin taşıyorsa saklanır; bozuk kayıt sessizce
    // düzeltme gibi görünmesin.
    proposal: isObj(s.proposal) && typeof s.proposal.text === 'string'
      ? {
          text: s.proposal.text,
          by: str(s.proposal.by),
          at: str(s.proposal.at),
          baseText: str(s.proposal.baseText)
        }
      : null,
    lastEditBy: str(s.lastEditBy),
    reviewedBy: str(s.reviewedBy),
    reviewedAt: str(s.reviewedAt),
    // v2 Türkçe kodları BURADA çevrilir (v2.89). Öncesinde `pick(...)` ile
    // okunuyordu ve tanınmayan değer sessizce 'pending'e düşüyordu; yani v2
    // dosyasındaki onaylar dosya açılır açılmaz SİLİNİYORDU.
    review: normalizeReviewState(s.review),
    obs: obsOut,
    history: Array.isArray(s.history)
      ? s.history.filter(isObj).map((h) => ({ text: str(h.text), at: str(h.at), actor: str(h.actor) }))
      : [],
    silence: isObj(s.silence) ? s.silence : null,
    // v2.73: veri IndexedDB'ye taşındı (GB mertebesi kota). Kelime zamanlaması
    // artık saklanabilir; karaoke yeniden yüklemede de çalışır.
    words: Array.isArray(s.words) ? s.words.filter(isObj) : []
  };
  // v2 kalıntısı: `checked: true` → approved.
  if (!s.review && s.checked === true) out.review = 'approved';
  // Oturum içi geçici alanlar (__editSnapshot vb.) kayda ve dışa aktarıma girmez.
  for (const k of Object.keys(out)) if (k.startsWith('__')) delete out[k];
  // v2 kalıntısı: `speaker` (ad) → konuşmacı listesinde eşleşen id.
  if (!out.speakerId && typeof s.speaker === 'string') out._legacySpeaker = s.speaker;
  return out;
}

// v2.79: arayüz uzun süre Türkçe ETİKET yazdı ("Davacı", "Kadın") ama şema
// ASCII KOD bekler ("complainant", "female"). Etiket kayda yazılınca
// normalizeSpeaker onu tanımıyor ve değeri 'unspecified'a düşürüyordu — yani
// bilirkişinin girdiği rol/cinsiyet SESSİZCE kayboluyordu. Aşağıdaki göç
// tabloları eski kayıtları kurtarır; arayüz artık yalnız kod yazar.
const SPEAKER_ROLE_ALIASES = {
  'Belirtilmedi': 'unspecified',
  'Davacı': 'complainant',
  'Müşteki/Mağdur': 'complainant',
  'Müşteki / Davacı': 'complainant',
  'Davalı': 'defendant',
  'Sanık': 'defendant',
  'Şüpheli': 'defendant',
  'Şüpheli / Davalı': 'defendant',
  'Alacaklı': 'complainant',
  'Borçlu': 'defendant',
  'Tanık': 'witness',
  'Bilirkişi': 'expert',
  'Üçüncü kişi': 'other',
  'Tercüman': 'other'
};
const SPEAKER_GENDER_ALIASES = {
  'Belirtilmedi': 'unspecified',
  'Kadın': 'female',
  'Erkek': 'male',
  'Belirsiz': 'uncertain'
};
export function normalizeSpeakerRole(v) {
  const s = str(v).trim();
  if (!s) return 'unspecified';
  if (SPEAKER_ROLE.includes(s)) return s;
  return SPEAKER_ROLE_ALIASES[s] || 'unspecified';
}
export function normalizeSpeakerGender(v) {
  const s = str(v).trim();
  if (!s) return 'unspecified';
  if (SPEAKER_GENDER.includes(s)) return s;
  return SPEAKER_GENDER_ALIASES[s] || 'unspecified';
}
// v2.693 — Eşleştirme güveni. Eski kayıtta `match` yoksa ve `personId` varsa
// "belirsiz" sayılır; böylece göç eden veri kesin eşleşme gibi görünmez.
export function normalizeSpeakerMatch(v, personId) {
  const s = str(v).trim();
  if (SPEAKER_MATCH.includes(s)) return s;
  return str(personId) ? 'uncertain' : 'none';
}
export function normalizeSpeakerRoleTag(v) {
  const s = str(v).trim();
  return SPEAKER_ROLE_TAG.includes(s) ? s : 'none';
}
// Standart konuşmacı kodu: S1, S2, S3… Var olan kod KORUNUR (rapor tutarlılığı
// için kod bir kez verilince değişmez); kodu olmayan konuşmacıya en küçük BOŞ
// kod verilir. Böylece silinen bir konuşmacının kodu yeniden kullanılır ve
// raporda S1, S3 gibi boşluklar oluşmaz.
export function assignSpeakerCodes(speakers) {
  const used = new Set();
  for (const sp of speakers || []) {
    const c = str(sp.code).trim();
    if (/^S\d+$/.test(c)) used.add(c);
  }
  let n = 1;
  for (const sp of speakers || []) {
    if (/^S\d+$/.test(str(sp.code).trim())) continue;
    while (used.has('S' + n)) n += 1;
    sp.code = 'S' + n;
    used.add(sp.code);
  }
  return speakers || [];
}
// Dosya geneli kişi kodları: K1, K2… Kayıt içi S1/S2'den AYRIDIR; iki kaydın
// S1'i aynı kişi olmayabilir. Var olan kod korunur, boş koda en küçük boş kod
// verilir (silinen kişinin kodu yeniden kullanılır).
export function assignCaseSpeakerCodes(speakers) {
  const used = new Set();
  for (const sp of speakers || []) {
    const c = str(sp.code).trim();
    if (/^K\d+$/.test(c)) used.add(c);
  }
  let n = 1;
  for (const sp of speakers || []) {
    if (/^K\d+$/.test(str(sp.code).trim())) continue;
    while (used.has('K' + n)) n += 1;
    sp.code = 'K' + n;
    used.add(sp.code);
  }
  return speakers || [];
}


// ---- Konuşmacı ses tutarlılığı (v2.265) ----------------------------------
// AMAÇ: "bu bölüm S1'e atanmış ama ölçülen ses S2'ye daha yakın" gibi
// İŞARETLERİ görünür kılmak. Kimlik tespiti DEĞİLDİR; ölçüm yalnız perde
// (f0) tahminine dayanır ve kararı uzman verir. Otomatik DEĞİŞTİRME yok.
export const VOICE_SCHEMA = 1;
export const VOICE_RATIO = 0.28; // ~4 yarım ton: "farklı olabilir" eşiği
export const VOICE_CHANGE_RATIO = 0.35; // ardışık bölümlerde değişim şüphesi
export const VOICE_MIN_SAMPLES = 3; // profil için en az bölüm sayısı

/** Sayı dizisinin ortancası (NaN/boş yok sayılır). */
export function medianOf(values) {
  const nums = (Array.isArray(values) ? values : []).filter((v) => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
  if (!nums.length) return null;
  const mid = Math.floor(nums.length / 2);
  return nums.length % 2 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
}

/**
 * Ölçülen bölümlerden konuşmacı profilleri (ortanca perde).
 * `points` = [{ index, speakerId, hz, ambiguous }]
 * Döner: [{ speakerId, count, medianHz, reliable }]
 * `reliable` = yeterli sayıda GÜVENİLİR (oktav belirsiz olmayan) ölçüm var mı.
 */
export function speakerVoiceProfiles(points) {
  const by = new Map();
  for (const p of Array.isArray(points) ? points : []) {
    if (!p || !p.speakerId) continue;
    if (p.ambiguous) continue; // oktav belirsiz ölçüm profile girmez
    if (!Number.isFinite(p.hz) || p.hz <= 0) continue;
    if (!by.has(p.speakerId)) by.set(p.speakerId, []);
    by.get(p.speakerId).push(p.hz);
  }
  const out = [];
  for (const [speakerId, hz] of by) {
    out.push({
      speakerId,
      count: hz.length,
      medianHz: medianOf(hz),
      reliable: hz.length >= VOICE_MIN_SAMPLES
    });
  }
  return out;
}

/**
 * Atanan konuşmacıdan ölçülen perdeye göre uzaklaşan bölümler.
 * Döner: [{ index, speakerId, hz, expectedHz, ratio, nearestSpeakerId, nearestHz, kind }]
 * KURAL: yalnız GÜVENİLİR profiller karşılaştırılır; eşik altındaki fark
 * işaretlenmez. Otomatik düzeltme YOK.
 */
export function voiceOutliers(points, profiles, ratio = VOICE_RATIO) {
  const prof = new Map((Array.isArray(profiles) ? profiles : []).map((p) => [p.speakerId, p]));
  const out = [];
  for (const p of Array.isArray(points) ? points : []) {
    if (!p || !p.speakerId || p.ambiguous) continue;
    if (!Number.isFinite(p.hz) || p.hz <= 0) continue;
    const mine = prof.get(p.speakerId);
    if (!mine || !mine.reliable || !mine.medianHz) continue;
    const dev = Math.abs(Math.log(p.hz / mine.medianHz));
    if (dev <= Math.log(1 + ratio)) continue;
    // En yakın DİĞER konuşmacı profili (bilgi amaçlı; karar uzmanın).
    let nearest = null;
    for (const q of prof.values()) {
      if (q.speakerId === p.speakerId || !q.reliable || !q.medianHz) continue;
      const d = Math.abs(Math.log(p.hz / q.medianHz));
      if (!nearest || d < nearest.d) nearest = { speakerId: q.speakerId, hz: q.medianHz, d };
    }
    out.push({
      index: p.index,
      speakerId: p.speakerId,
      hz: p.hz,
      expectedHz: mine.medianHz,
      ratio: Math.exp(dev) - 1,
      nearestSpeakerId: nearest ? nearest.speakerId : '',
      nearestHz: nearest ? nearest.hz : 0,
      kind: nearest && nearest.d < dev ? 'nearest-other' : 'deviation'
    });
  }
  return out;
}

/**
 * Aynı konuşmacıya atanmış ARDIŞIK bölümlerde ani perde sıçraması.
 * "Burada konuşmacı değişmiş olabilir" işaretidir; bölme/sınır kontrolü için.
 */
export function voiceChangeSuspects(points, ratio = VOICE_CHANGE_RATIO) {
  const list = (Array.isArray(points) ? points : []).filter((p) => p && !p.ambiguous && Number.isFinite(p.hz) && p.hz > 0);
  list.sort((a, b) => a.index - b.index);
  const out = [];
  for (let i = 1; i < list.length; i++) {
    const a = list[i - 1];
    const b = list[i];
    if (!a.speakerId || a.speakerId !== b.speakerId) continue;
    if (b.index !== a.index + 1) continue; // yalnız komşu bölüm
    const dev = Math.abs(Math.log(b.hz / a.hz));
    if (dev <= Math.log(1 + ratio)) continue;
    out.push({ prevIndex: a.index, index: b.index, speakerId: a.speakerId, prevHz: a.hz, hz: b.hz, ratio: Math.exp(dev) - 1 });
  }
  return out;
}

// ---- Konuşmacı GÖMME (embedding) benzerliği (v2.279) ---------------------
// NEDEN: perde (f0) ayrımı zayıftır; benzer perdeli iki kişi ayrışmaz
// (v2.265'in dürüst sınırı). Konuşmacı doğrulama modeli (WavLM-SV) konuşmacı
// parmak izi (x-vector) üretir; bölümün ATANDIĞI konuşmacıya ne kadar
// benzediğini ölçer. KİMLİK TESPİTİ DEĞİLDİR: yalnız benzerlik; atama
// otomatik DEĞİŞMEZ, kararı uzman verir.
export const VOICE_EMBED_SCHEMA = 'akis.voice-embed.v1';
export const VOICE_EMBED_MODEL = 'Xenova/wavlm-base-plus-sv';
export const VOICE_EMBED_DTYPE = 'q8';
export const VOICE_EMBED_BYTES = 101683453; // onnx/model_quantized.onnx (ölçüldü)
export const VOICE_EMBED_DIM = 512;
export const VOICE_EMBED_SR = 16000;
export const VOICE_EMBED_WINDOW_SEC = 5;
export const VOICE_EMBED_MIN_SEC = 1.2; // çok kısa bölüm güvenilir değil
export const VOICE_EMBED_MIN_PROFILE = 3;
// EŞİKLER ÖLÇÜLDÜ (v2.279, gerçek Chromium + model, VoxCeleb çiftleri):
//   aynı konuşmacı: 0.963 · 0.917
//   farklı konuşmacı: 0.786 · 0.678 · 0.764 · 0.664
//   aynı TTS kaydın iki penceresi: 0.876 · perde kaydırılmış varyant: 0.576
// Bu yüzden ≥ 0.88 "aynı", < 0.72 "farklı"; ARASI BELİRSİZ → işaretlenmez.
export const VOICE_EMBED_SAME = 0.88;
export const VOICE_EMBED_DIFF = 0.72;
export const VOICE_EMBED_MIN_MARGIN = 0.1;

const roundSim = (v) => Math.round(v * 1000) / 1000;

/** L2 birim vektör (boş/sıfır güvenli). */
export function l2Normalize(vec) {
  const a = Array.isArray(vec) ? vec.map(Number) : [];
  const n = Math.sqrt(a.reduce((s, v) => s + (Number.isFinite(v) ? v * v : 0), 0));
  if (!n) return a.map(() => 0);
  return a.map((v) => (Number.isFinite(v) ? v / n : 0));
}

/** Kosinüs benzerliği; boyut/boş/sıfır uyuşmazlığında 0 (uydurma yok). */
export function cosineSimilarity(a, b) {
  const x = Array.isArray(a) ? a : [];
  const y = Array.isArray(b) ? b : [];
  if (!x.length || x.length !== y.length) return 0;
  let d = 0,
    nx = 0,
    ny = 0;
  for (let i = 0; i < x.length; i++) {
    const p = Number(x[i]),
      q = Number(y[i]);
    if (!Number.isFinite(p) || !Number.isFinite(q)) return 0;
    d += p * q;
    nx += p * p;
    ny += q * q;
  }
  if (!nx || !ny) return 0;
  return d / (Math.sqrt(nx) * Math.sqrt(ny));
}

/** Vektörlerin ortalamasının birim hâli (profil merkezi). */
export function embeddingCentroid(vectors) {
  const list = (Array.isArray(vectors) ? vectors : []).filter((v) => Array.isArray(v) && v.length);
  if (!list.length) return [];
  const dim = list[0].length;
  const sum = new Array(dim).fill(0);
  let n = 0;
  for (const v of list) {
    if (v.length !== dim) continue;
    for (let i = 0; i < dim; i++) sum[i] += Number(v[i]) || 0;
    n++;
  }
  if (!n) return [];
  return l2Normalize(sum.map((x) => x / n));
}

/** Konuşmacı profilleri: { speakerId, count, centroid, reliable }. */
export function speakerEmbeddingProfiles(points) {
  const by = new Map();
  for (const p of Array.isArray(points) ? points : []) {
    if (!p || !p.speakerId || !Array.isArray(p.vec) || !p.vec.length) continue;
    if (!by.has(p.speakerId)) by.set(p.speakerId, []);
    by.get(p.speakerId).push(p);
  }
  const out = [];
  for (const [speakerId, list] of by) {
    out.push({
      speakerId,
      count: list.length,
      centroid: embeddingCentroid(list.map((p) => p.vec)),
      reliable: list.length >= VOICE_EMBED_MIN_PROFILE
    });
  }
  return out;
}

/**
 * Atandığı konuşmacıya benzemeyip BAŞKA konuşmacıya belirgin biçimde benzeyen
 * bölümler. Kural (ölçülmüş eşikler):
 *   own < DIFF  VE  enYakınDiğer ≥ SAME  VE  fark ≥ 0,1.
 * Kendi merkezi "leave-one-out" ile hesaplanır: bölüm kendi ortalamasını
 * şişirmez. Tek örneklik konuşmacı değerlendirilmez (kanıt yok).
 */
export function embeddingOutliers(points, profiles) {
  const list = Array.isArray(points) ? points : [];
  const byId = new Map();
  for (const p of list) {
    if (!p || !p.speakerId || !Array.isArray(p.vec) || !p.vec.length) continue;
    if (!byId.has(p.speakerId)) byId.set(p.speakerId, []);
    byId.get(p.speakerId).push(p);
  }
  const prof = (Array.isArray(profiles) ? profiles : []).filter((q) => q && q.centroid && q.centroid.length);
  const out = [];
  for (const p of list) {
    if (!p || !p.speakerId || !Array.isArray(p.vec) || !p.vec.length) continue;
    const own = byId.get(p.speakerId) || [];
    if (own.length < 2) continue;
    const ownCentroid = embeddingCentroid(own.filter((q) => q !== p).map((q) => q.vec));
    if (!ownCentroid.length) continue;
    const ownSim = cosineSimilarity(p.vec, ownCentroid);
    let best = null;
    for (const q of prof) {
      if (q.speakerId === p.speakerId || q.count < 2) continue;
      const sim = cosineSimilarity(p.vec, q.centroid);
      if (!best || sim > best.sim) best = { speakerId: q.speakerId, sim };
    }
    if (!best) continue;
    if (!(ownSim < VOICE_EMBED_DIFF && best.sim >= VOICE_EMBED_SAME && best.sim - ownSim >= VOICE_EMBED_MIN_MARGIN)) continue;
    out.push({
      index: p.index,
      speakerId: p.speakerId,
      ownSim: roundSim(ownSim),
      nearestSpeakerId: best.speakerId,
      nearestSim: roundSim(best.sim),
      kind: 'nearest-other'
    });
  }
  return out.sort((a, b) => a.index - b.index);
}

/** Aynı konuşmacıya atanmış ARDIŞIK bölümlerde büyük benzerlik düşüşü. */
export function embeddingChangeSuspects(points) {
  const list = (Array.isArray(points) ? points : [])
    .filter((p) => p && Array.isArray(p.vec) && p.vec.length)
    .slice()
    .sort((a, b) => a.index - b.index);
  const out = [];
  for (let i = 1; i < list.length; i++) {
    const a = list[i - 1],
      b = list[i];
    if (!a.speakerId || a.speakerId !== b.speakerId) continue;
    if (b.index !== a.index + 1) continue;
    const sim = cosineSimilarity(a.vec, b.vec);
    if (sim >= VOICE_EMBED_DIFF) continue;
    out.push({ prevIndex: a.index, index: b.index, speakerId: a.speakerId, sim: roundSim(sim) });
  }
  return out;
}

/** Atanmamış bölüm için "hangi konuşmacıya benziyor" ÖNERİSİ (işaret değil). */
export function embeddingSuggestions(points, profiles) {
  const prof = (Array.isArray(profiles) ? profiles : []).filter((p) => p && p.count >= 2 && p.centroid && p.centroid.length);
  const out = [];
  for (const p of Array.isArray(points) ? points : []) {
    if (!p || p.speakerId || !Array.isArray(p.vec) || !p.vec.length) continue;
    let best = null;
    for (const q of prof) {
      const sim = cosineSimilarity(p.vec, q.centroid);
      if (!best || sim > best.sim) best = { speakerId: q.speakerId, sim };
    }
    if (!best || best.sim < VOICE_EMBED_SAME) continue;
    out.push({ index: p.index, speakerId: best.speakerId, sim: roundSim(best.sim) });
  }
  return out.sort((a, b) => a.index - b.index);
}

/**
 * Atanmamış bölümleri gömme benzerliğine göre gruplar (v2.292).
 * Eşik altındaki çiftler ayrı kalır; en az `minSize` bölüm olan gruplar döner.
 * Hiçbir atama yapmaz; yalnız "benzer görünüyor" işaretidir.
 */
export function embeddingClusters(points, { threshold = VOICE_EMBED_SAME, minSize = 2 } = {}) {
  const pts = Array.isArray(points) ? points : [];
  const n = pts.length;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const union = (a, b) => {
    const ra = find(a),
      rb = find(b);
    if (ra !== rb) parent[rb] = ra;
  };
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (cosineSimilarity(pts[i].vec, pts[j].vec) >= threshold) union(i, j);
    }
  }
  const groups = new Map();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(pts[i]);
  }
  const list = [...groups.values()]
    .filter((g) => g.length >= minSize)
    .map((g) => g.map((p) => Number(p.index)).sort((a, b) => a - b))
    .sort((a, b) => a[0] - b[0]);
  return list.map((indexes, i) => ({
    key: String.fromCharCode(65 + (i % 26)),
    indexes,
    count: indexes.length,
    first: indexes[0],
    last: indexes[indexes.length - 1]
  }));
}

/**
 * Konuşmacı ÖN-ATAMA planı (v2.301). Bölüm gömmelerini benzerliğe göre kümelere
 * ayırır ve her kümeye **ilk görülme sırasına göre** anonim kod (S1, S2…) verir.
 * Her bölüm bir kümeye düşer (minSize=1) → tüm hedef bölümler ön-atama alır.
 * KİMLİK TESPİTİ DEĞİLDİR; yalnız "hangi bölümler aynı sese benziyor" sorusu.
 * Saf; test edilir (`birim`).
 */
export function autoSpeakerPlan(points, { threshold = VOICE_EMBED_SAME, minSize = 1 } = {}) {
  const clusters = embeddingClusters(points, { threshold, minSize });
  return clusters.map((c, i) => ({
    code: 'S' + (i + 1),
    indexes: c.indexes,
    count: c.count,
    first: c.first,
    last: c.last
  }));
}

/**
 * Bir bölüm gömgesini mevcut konuşmacı profilleriyle karşılaştırır (v2.302).
 * `candidates = [{ code, vec }]`; döner `{ code, sim, match }`.
 * match: 'certain' (≥ SAME) · 'uncertain' (DIFF–SAME) · 'none' (< DIFF).
 * KİMLİK TESPİTİ DEĞİLDİR; en yakın konuşmacı **önerisi**dir. Saf; test edilir.
 */
export function bestSpeakerMatch(targetVec, candidates) {
  const list = Array.isArray(candidates) ? candidates : [];
  let best = null;
  for (const c of list) {
    if (!c || !Array.isArray(c.vec) || !Array.isArray(targetVec)) continue;
    const sim = cosineSimilarity(targetVec, c.vec);
    if (!best || sim > best.sim) best = { code: String(c.code || ''), sim };
  }
  if (!best) return { code: '', sim: null, match: 'none' };
  const match =
    best.sim >= VOICE_EMBED_SAME ? 'certain' : best.sim >= VOICE_EMBED_DIFF ? 'uncertain' : 'none';
  return { ...best, match };
}

/**
 * Gömülü metadata tarihini milisaniyeye çevirir. RIFF INFO tarihi
 * `YYYY:MM:DD[ HH:MM[:SS]]` biçimindedir; `Date.parse` bunu YANLIŞ
 * yorumlayabilir (2024:05:01 → 2024-01-01). Bu yüzden açıkça çözülür.
 * Çözülemeyen değer NaN döner; uydurma tarih üretilmez.
 */
export function metaDateMs(raw) {
  const s = String(raw == null ? '' : raw).trim();
  if (!s) return NaN;
  const riff = s.match(/^(\d{4}):(\d{2}):(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
  if (riff) {
    return Date.UTC(+riff[1], +riff[2] - 1, +riff[3], +(riff[4] || 0), +(riff[5] || 0), +(riff[6] || 0));
  }
  if (/^\d{4}$/.test(s)) return Date.UTC(+s, 0, 1);
  const t = Date.parse(s);
  return Number.isFinite(t) ? t : NaN;
}
/**
 * KANIT ZAMAN TUTARLILIĞI (v2.308, A1). Gömülü metadata'nın **beyan** ettiği
 * kayıt tarihi, dosyanın **gözlenen** değişiklik zamanından belirgin biçimde
 * SONRA ise çelişki bildirir (bir dosya, kaydedilmeden önce değiştirilmiş olamaz).
 * Yalnız iki değer de tarih olarak çözülebiliyorsa çalışır; aksi hâlde
 * { conflict:false } döner (uydurma yok). Saat dilimi sapmaları için 1 gün tolerans.
 * BEYAN ≠ GÖZLEM; bu bir KANIT değil, DİKKAT işaretidir.
 */
export function evidenceTimeConflict(origin) {
  const o = origin && typeof origin === 'object' ? origin : {};
  const embRaw = o.embedded && o.embedded.recordingAt ? String(o.embedded.recordingAt) : '';
  const ft = o.fileTimes && typeof o.fileTimes === 'object' ? o.fileTimes : {};
  const fileRaw = ft.modifiedAt || ft.createdAt || '';
  const emb = embRaw ? metaDateMs(embRaw) : NaN;
  const file = fileRaw ? metaDateMs(String(fileRaw)) : NaN;
  if (!Number.isFinite(emb) || !Number.isFinite(file)) return { conflict: false };
  const tolMs = 24 * 60 * 60 * 1000;
  if (emb - file > tolMs) {
    return { conflict: true, embeddedAt: embRaw, fileAt: String(fileRaw), embeddedMs: emb, fileMs: file };
  }
  return { conflict: false };
}

// ---- Konuşmacı kodu çakışması (v2.262) -----------------------------------
// Kod KİMLİK ANAHTARIDIR: iki konuşmacı aynı kodu taşırsa rapor iki kez "S1"
// yazar ve hangi bölümün kime ait olduğu okunamaz. Çakışma VERİ OLARAK
// bildirilir; yüklemede sessizce yeniden numaralanmaz (kod değişikliği
// kullanıcının bilerek verdiği bir karardır — v2.261 "sessiz değişiklik yok").
export function speakerCodeIssues(caseObj) {
  const out = [];
  for (const m of (caseObj && caseObj.materials) || []) {
    const byCode = new Map();
    for (const sp of (m && m.speakers) || []) {
      const code = str(sp && sp.code).trim();
      if (!code) continue; // boş kod çakışma değildir; assignSpeakerCodes doldurur
      if (!byCode.has(code)) byCode.set(code, []);
      byCode.get(code).push(sp);
    }
    for (const [code, list] of byCode) {
      if (list.length < 2) continue;
      out.push({
        materialId: m.id,
        materialName: m.name || m.fileName || '',
        code,
        speakerIds: list.map((s) => s.id),
        names: list.map((s) => s.name || s.label || '')
      });
    }
  }
  return out;
}
/**
 * Çakışan kodları sıradaki BOŞ koda taşır. İlk konuşmacının kodu KORUNUR
 * (bölümler ve rapor o koda göre okunur); sonrakiler S(n) alır.
 * `materialId` verilirse yalnız o kayıt düzeltilir. Değişenler döner;
 * çağıran taraf günlüğe yazar ve kullanıcıya bildirir.
 */
export function fixSpeakerCodeConflicts(caseObj, materialId) {
  const changed = [];
  const issues = speakerCodeIssues(caseObj).filter((i) => !materialId || i.materialId === materialId);
  for (const issue of issues) {
    const m = ((caseObj && caseObj.materials) || []).find((x) => x && x.id === issue.materialId);
    if (!m) continue;
    const list = m.speakers || [];
    for (let i = 1; i < issue.speakerIds.length; i++) {
      const sp = list.find((x) => x && x.id === issue.speakerIds[i]);
      if (!sp) continue;
      const from = str(sp.code);
      sp.code = '';
      assignSpeakerCodes(list);
      changed.push({
        materialId: m.id,
        materialName: issue.materialName,
        speakerId: sp.id,
        name: sp.name || sp.label || '',
        from,
        to: sp.code
      });
    }
  }
  return changed;
}

export function normalizeSpeaker(src = {}) {
  const s = isObj(src) ? src : {};
  const out = {
    ...s,
    id: s.id || newId('sp'),
    code: str(s.code),
    // `label` şemanın alanı; `name` arayüzün yaygın olarak okuduğu alan.
    // v2.85 öncesinde yalnız `label` yazılıyordu ve `speakerByName()` gibi
    // 15+ yer `name` aradığı için yükleme sonrası konuşmacı bağı KOPUYORDU
    // (raporda S1 kodu kayboluyordu). İkisi tek kaynaktan türetilir.
    label: str(s.label || s.name),
    role: normalizeSpeakerRole(s.role),
    gender: normalizeSpeakerGender(s.gender),
    ageRange: str(s.ageRange),
    notes: str(s.notes),
    // Etiket dayanağı (v2.791). Eski kayıtta yoksa 'none' — iddia üretilmez.
    basis: normalizeSpeakerBasis(s.basis),
    // Dosya geneli kişi bağı (v2.205). Boşsa kayda özgü konuşmacı.
    personId: str(s.personId),
    // Kayıtlar arası eşleştirme güveni (v2.693). Eski kayıtta personId varsa
    // eşleşme bilinmiyor sayılır; yoksa none.
    match: normalizeSpeakerMatch(s.match, s.personId),
    roleTag: normalizeSpeakerRoleTag(s.roleTag),
    pitchHz: Number.isFinite(Number(s.pitchHz ?? s.pitch)) ? Number(s.pitchHz ?? s.pitch) : null,
    pitchSamples: num(s.pitchSamples),
    measuredAt: s.measuredAt || s.pitchAt || null,
    verifiedAt: str(s.verifiedAt),
    verifiedBy: str(s.verifiedBy)
  };
  // `name` alanı `label` ile AYNI tutulur (tek kaynak). Arayüz `name`,
  // şema `label` okuyor; ayrışırlarsa konuşmacı bağı kopar (v2.85).
  out.name = out.label;
  return out;
}

/**
 * Konuşmacı DOĞRULANDI mı (v2.264). Doğrulanmış kayıt kilidlidir: etiket/rol/
 * cinsiyet/yaş/not alanları arayüzde değiştirilemez ve silinemez.
 * DİKKAT: bu bir BÖLÜM ONAYI değildir; yalnız konuşmacı künyesinin
 * doğruluğudur. Rapor "Kontrol" sütununu etkilemez.
 */
export function isSpeakerVerified(sp) {
  return !!(sp && str(sp.verifiedAt));
}

// Dosya geneli kişi normalleştirmesi (v2.205). Kayıt içi konuşmacıdan farkı:
// perde/ölçüm alanı yoktur; kimlik kayıtlar arasında ortaktır.
export function normalizeCaseSpeaker(src = {}) {
  const s = isObj(src) ? src : {};
  const out = {
    ...s,
    id: s.id || newId('ps'),
    code: str(s.code),
    courtCode: str(s.courtCode),
    label: str(s.label || s.name),
    role: normalizeSpeakerRole(s.role),
    gender: normalizeSpeakerGender(s.gender),
    ageRange: str(s.ageRange),
    notes: str(s.notes),
    basis: normalizeSpeakerBasis(s.basis)
  };
  out.name = out.label;
  return out;
}

/**
 * Bölümün konuşmacı referansını konuşmacı listesiyle UZLAŞTIRIR.
 *
 * Kural: `speakerId` KİMLİKTİR, ad yalnız görünür addır. Bayat bir kimlik
 * (ad değişmiş, kimlik eskisinde kalmış) `speakerSegments`in ad VEYA kimlik
 * eşleştirmesi yüzünden aynı bölümü İKİ konuşmacıda gösterebiliyordu —
 * raporda çift sayım. Burada:
 *  - kimlik boşsa ad ile doldurulur (v2 eski kayıt göçü dâhil),
 *  - kimlik tanınmıyorsa ad ile çözülür, çözülemezse boşaltılır,
 *  - kimliğin adı ile bölümdeki ad çelişirse ve ad listede VARSA ad kazanır
 *    (uzmanın açık seçimi), yoksa ad kimlikten yazılır (tek kaynak).
 */
export function reconcileSpeakerRefs(speakers, segments) {
  const list = Array.isArray(speakers) ? speakers.filter(isObj) : [];
  const byLabel = new Map();
  const byId = new Map();
  for (const sp of list) {
    if (sp.id) byId.set(sp.id, sp);
    const label = str(sp.label || sp.name);
    if (label && !byLabel.has(label)) byLabel.set(label, sp.id);
  }
  const segs = Array.isArray(segments) ? segments : [];
  for (const s of segs) {
    if (!isObj(s)) continue;
    const legacy = str(s._legacySpeaker);
    delete s._legacySpeaker;
    if (!str(s.speaker) && legacy) s.speaker = legacy;
    const label = str(s.speaker);
    if (!s.speakerId) {
      s.speakerId = (label && byLabel.get(label)) || '';
      continue;
    }
    const rec = byId.get(s.speakerId);
    if (!rec) {
      s.speakerId = (label && byLabel.get(label)) || '';
      continue;
    }
    const recName = str(rec.label || rec.name);
    if (label && recName && label !== recName) {
      const id = byLabel.get(label);
      if (id) s.speakerId = id;
      else s.speaker = recName;
    } else if (!label && recName) {
      s.speaker = recName;
    }
  }
  return segs;
}

// v2.550 — Takma ad sırası: mevcut `aliasSeq` korunur; eksik olanlara sıradaki
// boş numara verilir. Böylece KAYIT-01… kalıcı olur, silme/ekleme kaydırmaz.
export function assignAliasSeq(materials) {
  const list = Array.isArray(materials) ? materials : [];
  const used = new Set();
  for (const m of list) {
    const n = Number(m && m.aliasSeq);
    if (Number.isFinite(n) && n > 0) used.add(Math.trunc(n));
  }
  let next = 1;
  for (const m of list) {
    if (!m) continue;
    const n = Number(m.aliasSeq);
    if (Number.isFinite(n) && n > 0) continue;
    while (used.has(next)) next++;
    m.aliasSeq = next;
    used.add(next);
    next++;
  }
  return list;
}

// DOSYA/KAYIT KİLİDİ (v2.922). Kilit bir GÖZLEM kaydıdır: ne zaman, kim
// kilitledi. Şifre değildir; yanlışlıkla düzenlemeyi durdurur. Boş kilit = açık.
export function normalizeLockInfo(src) {
  if (!isObj(src)) return null;
  const at = str(src.at);
  const by = str(src.by);
  const note = str(src.note);
  if (!at && !by && !note) return null;
  return { at, by, note };
}

export function normalizeMaterial(src = {}) {
  const m = isObj(src) ? src : {};
  const tech = isObj(m.tech) ? m.tech : {};
  const origin = isObj(m.origin) ? m.origin : {};
  const speakers = assignSpeakerCodes((Array.isArray(m.speakers) ? m.speakers : []).map(normalizeSpeaker));
  const segments = reconcileSpeakerRefs(
    speakers,
    (Array.isArray(m.segments) ? m.segments : []).map(normalizeSegment)
  );
  return {
    ...m,
    id: m.id || newId('mt'),
    fileName: str(m.fileName || m.name),
    mimeType: str(m.mimeType || m.type),
    sizeBytes: num(m.sizeBytes ?? m.size),
    durationSec: num(m.durationSec ?? m.duration),
    sha256: normalizeSha256(m.sha256),
    tech: {
      codec: str(tech.codec),
      channels: num(tech.channels),
      sampleRate: num(tech.sampleRate),
      bitDepth: num(tech.bitDepth)
    },
    addedAt: str(m.addedAt),
    // v2.550 — Takma ad (KAYIT-01…) SIRASI kalıcıdır; dosya eklenip silinince
    // kalan kayıtların takma adı kaymaz. Değer yoksa normalize sırasında atanır.
    aliasSeq: num(m.aliasSeq),
    synthetic: !!m.synthetic,
    lock: normalizeLockInfo(m.lock),
    // Geçici durumlar kayda/dışa aktarıma GİRMEZ. 'transcribing' bir işlem
    // durumudur; dosyaya yazılırsa başka bilgisayarda açılınca sonsuza kadar
    // "çözümleme sürüyor %70" görünür ve iptal edilemez (dinleyen döngü yok).
    // v2.70: transcribing -> pending/partial olarak normalize edilir.
    status: pick(m.status, MATERIAL_STATUS, 'pending') === 'transcribing'
      ? (Array.isArray(m.segments) && m.segments.length ? 'partial' : 'pending')
      : pick(m.status, MATERIAL_STATUS, 'pending'),
    statusNote: str(m.statusNote),
    // v2.474 — çözümleme uyarısının TÜRÜ (decode/model/filler/no-speech/...).
    // Serbest uyarı metni UI'da ayrıntı taşır; rapor resmî notu bu koddan seçer.
    warningKind: str(m.warningKind),
    transcribedWithModel: str(m.transcribedWithModel),
    transcribedAt: str(m.transcribedAt),
    // v2.527 — Mükerrer kayıt: aynı SHA-256 ile gelen dosyalar.
    duplicateOf: str(m.duplicateOf),
    duplicateNote: str(m.duplicateNote),
    duplicates: (Array.isArray(m.duplicates) ? m.duplicates : [])
      .filter(isObj)
      .map((d) => ({
        name: str(d.name),
        path: str(d.path),
        sha256: normalizeSha256(d.sha256),
        source: str(d.source),
        addedAt: str(d.addedAt)
      })),
    segments,
    speakers,
    referenceSegments: Array.isArray(m.referenceSegments) ? m.referenceSegments.filter(isObj) : [],
    expectedText: str(m.expectedText),
    levels: isObj(m.levels) ? m.levels : null,
    // v2.718 — Boşluk kontrol beyanı yalnız imza + zaman taşır; metin değildir.
    gapReview:
      isObj(m.gapReview) && str(m.gapReview.sig)
        ? { sig: str(m.gapReview.sig), at: str(m.gapReview.at) }
        : null,
    voiceCheck: isObj(m.voiceCheck) ? m.voiceCheck : null,
    voiceEmbed: isObj(m.voiceEmbed) ? m.voiceEmbed : null,
    spectrogramReviewedAt: m.spectrogramReviewedAt || null,
    origin: {
      mediumType: pick(normalizeMediumType(origin.mediumType), MEDIUM_TYPE, 'unspecified'),
      mediumLabel: str(origin.mediumLabel),
      deliveredBy: str(origin.deliveredBy),
      // v2.212: beyaz liste; buraya yazılmayan alan ilk kaydetmede silinir.
      deliveredByRegistry: str(origin.deliveredByRegistry),
      // v2.697 — eski/paket kayıtları tam ISO veya DD.MM.YYYY taşıyabilir;
      // tarih alanı ve rapor aynı gün biçimini görsün. Çözülemeyen ham değer
      // korunur (sessiz veri kaybı yok).
      deliveredAt: dateOnlyFromAny(origin.deliveredAt) || str(origin.deliveredAt),
      deliveryPlace: str(origin.deliveryPlace),
      // Göç (v2.213): eski tek `deviceInfo` alanı GERÇEK cihaz metniyse yeni
      // `recordingDevice` alanına taşınır. v2.208–v2.212'de buraya edinme
      // yöntemi yazılıyordu; o metin cihaz sanılmaz (görüntülenmez).
      recordingDevice:
        str(origin.recordingDevice) ||
        (str(origin.deviceInfo) && !/Mantıksal|write-blocker|PowerShell|Edinim|edinme\.ps1/i.test(str(origin.deviceInfo))
          ? str(origin.deviceInfo)
          : ''),
      recordingAt: dateOnlyFromAny(origin.recordingAt) || str(origin.recordingAt),
      fileTimes: {
        createdAt: str(isObj(origin.fileTimes) ? origin.fileTimes.createdAt : ''),
        modifiedAt: str(isObj(origin.fileTimes) ? origin.fileTimes.modifiedAt : ''),
        accessedAt: str(isObj(origin.fileTimes) ? origin.fileTimes.accessedAt : '')
      },
      embedded: {
        source: str(isObj(origin.embedded) ? origin.embedded.source : ''),
        container: str(isObj(origin.embedded) ? origin.embedded.container : ''),
        recordingAt: str(isObj(origin.embedded) ? origin.embedded.recordingAt : ''),
        encodingAt: str(isObj(origin.embedded) ? origin.embedded.encodingAt : ''),
        releaseAt: str(isObj(origin.embedded) ? origin.embedded.releaseAt : ''),
        software: str(isObj(origin.embedded) ? origin.embedded.software : ''),
        readAt: str(isObj(origin.embedded) ? origin.embedded.readAt : ''),
        reader: Math.max(0, Number(isObj(origin.embedded) ? origin.embedded.reader : 0) || 0)
      },
      deviceInfo: str(origin.deviceInfo),
      // Edinme tutanağı bilinmeyen alanlarıyla birlikte korunur; v2.208.
      acquisition: isObj(origin.acquisition) ? { ...origin.acquisition } : null
    },
    lastVerify: isObj(m.lastVerify) ? m.lastVerify : null,
    log: Array.isArray(m.log) ? m.log.filter(isObj) : []
  };
}

export function normalizeQuestion(src = {}) {
  const q = isObj(src) ? src : {};
  const evidence = Array.isArray(q.evidence)
    ? q.evidence.filter(isObj).map((e) => ({
        materialId: str(e.materialId),
        segmentId: str(e.segmentId),
        note: str(e.note)
      }))
    : [];
  return {
    ...q,
    id: q.id || newId('q'),
    no: str(q.no),
    question: str(q.question),
    answer: str(q.answer),
    // v2.428 — cevapsız sorunun GEREKÇESİ kullanıcı verisidir (kaybolmaz).
    noAnswerReason: str(q.noAnswerReason),
    answerRev: Math.max(0, Math.floor(Number(q.answerRev) || 0)),
    evidence,
    // v2: `basis` serbest metindi → basisNote'a taşınır, kaybolmaz.
    basisNote: str(q.basisNote || q.basis),
    answeredBy: str(q.answeredBy)
  };
}

/**
 * Bir sorunun yapılandırılmış dayanaklarını (question.evidence) çözümler (v2.300).
 * Her bağ `{ materialId, segmentId }` → `{ material, range, text, note }`.
 * Segment/kayıt BULUNAMAZSA atlanır (uydurma dayanak yazılmaz). Saf; test edilir.
 */
export function questionEvidenceRows(c, q) {
  const materials = Array.isArray(c && c.materials) ? c.materials : [];
  const links = Array.isArray(q && q.evidence) ? q.evidence : [];
  const out = [];
  for (const e of links) {
    if (!e) continue;
    const m = materials.find((x) => x && x.id === e.materialId);
    const s = m && (Array.isArray(m.segments) ? m.segments : []).find((x) => x && x.id === e.segmentId);
    if (!m || !s) continue;
    out.push({
      materialId: m.id,
      segmentId: s.id,
      material: str(m.name),
      range: s.start && s.end ? `${s.start} – ${s.end}` : str(s.start || s.end),
      text: str(s.text),
      note: str(e.note)
    });
  }
  return out;
}

// ---- ÇALIŞMA NOTLARI (v2.356) -------------------------------------------
// KURAL: not bir BULGU DEĞİLDİR. Rapora, rapor eklerine ve belge paketine
// kendiliğinden girmez; bilirkişinin dosyayı incelerken tuttuğu kişisel
// çalışma defteridir (tarih, kişi, iddia, büyük resim).
export const NOTEBOOK_TEXT_MAX = 4000;
export const NOTEBOOK_MAX = 500;

export function emptyNotebookEntry(over = {}) {
  return {
    id: newId('nt'),
    at: new Date().toISOString(),
    updatedAt: '',
    by: '',
    text: '',
    pinned: false,
    // BAĞLAM (v2.358): not belirli bir bölüme/zamana bağlanabilir. Kimlikle
    // bağlanır (materialId + segmentId); sıra değişse de kopmaz. `timecode`
    // yalnız bölüm silinirse gösterim için saklanan anlık kopyadır.
    materialId: '',
    segmentId: '',
    timecode: '',
    ...(isObj(over) ? over : {})
  };
}

export function normalizeNotebookEntry(src) {
  const e = isObj(src) ? src : {};
  const text = str(e.text).trim().slice(0, NOTEBOOK_TEXT_MAX);
  if (!text) return null;
  return {
    ...e,
    id: e.id || newId('nt'),
    at: str(e.at) || new Date().toISOString(),
    updatedAt: str(e.updatedAt),
    by: str(e.by),
    text,
    pinned: e.pinned === true,
    // Bağlam alanları (v2.358): bilinmeyen değer korunur; boşsa '' olur.
    materialId: str(e.materialId),
    segmentId: str(e.segmentId),
    timecode: str(e.timecode)
  };
}

export function normalizeNotebook(list) {
  const arr = Array.isArray(list) ? list : [];
  const out = [];
  for (const x of arr) {
    const e = normalizeNotebookEntry(x);
    if (e) out.push(e);
    if (out.length >= NOTEBOOK_MAX) break;
  }
  return out;
}

/**
 * TEK KAYNAK: birleştirme ve önizleme AYNI planı kullanır (v2.156 dersi).
 * Notlar id ile eşleşir; aynı id + farklı metin SESSİZCE ezilmez.
 */
export function notebookMergePlan(mine, theirs) {
  const a = normalizeNotebook(mine);
  const b = normalizeNotebook(theirs);
  const byId = new Map(a.map((e) => [e.id, e]));
  const added = [];
  const conflicts = [];
  for (const te of b) {
    const me = byId.get(te.id);
    if (!me) {
      added.push(te);
      continue;
    }
    if (
      String(me.text) !== String(te.text) ||
      !!me.pinned !== !!te.pinned ||
      String(me.materialId || '') !== String(te.materialId || '') ||
      String(me.segmentId || '') !== String(te.segmentId || '')
    ) {
      conflicts.push({ kind: 'notebook', id: te.id, mine: me, theirs: te });
    }
  }
  const merged = [...a, ...added].sort((x, y) => String(x.at).localeCompare(String(y.at)));
  return { merged, added, conflicts };
}

/**
 * Bir bölüme bağlı notlar (v2.358). Segment listesindeki rozet ve "bu bölümün
 * notları" sayacı AYNI kaynağı kullanır (v2.99 dersi: sayaç ≠ filtre olmaz).
 */
export function notebooksForSegment(notebook, materialId, segmentId) {
  const mid = String(materialId || '');
  const sid = String(segmentId || '');
  if (!sid) return [];
  return normalizeNotebook(notebook).filter(
    (e) => String(e.segmentId || '') === sid && (!e.materialId || String(e.materialId) === mid)
  );
}

/** Paket dışa aktarımında "notları pakete koyma" seçeneği (v2.356). */
export function caseWithoutNotebook(c) {
  if (!isObj(c)) return c;
  return { ...c, notebook: [] };
}

// v2.528 — Bakanlık yazıları: dört beyanın alanları. Bilinmeyen alan korunur.
export function emptyCompliance() {
  return {
    extension: { days: '', reason: '', requestedAt: '' },
    supplementary: { priorNo: '', priorDate: '', reason: '' },
    conflict: { priorReports: '', agreed: '', disagreed: '', reason: '' },
    expertOpinion: { expertName: '', opinionDate: '', subject: '', evaluation: '' },
    assignmentRequest: { request: '' },
    uyapAccess: { scope: '', reason: '' },
    missingDocuments: { documents: '', reason: '' }
  };
}
const COMPLIANCE_FIELDS = {
  extension: ['days', 'reason', 'requestedAt'],
  supplementary: ['priorNo', 'priorDate', 'reason'],
  conflict: ['priorReports', 'agreed', 'disagreed', 'reason'],
  expertOpinion: ['expertName', 'opinionDate', 'subject', 'evaluation'],
  assignmentRequest: ['request'],
  uyapAccess: ['scope', 'reason'],
  missingDocuments: ['documents', 'reason']
};
export function normalizeCompliance(src) {
  const base = emptyCompliance();
  const c = isObj(src) ? src : {};
  for (const kind of Object.keys(base)) {
    const item = isObj(c[kind]) ? c[kind] : {};
    for (const key of COMPLIANCE_FIELDS[kind]) base[kind][key] = str(item[key]);
  }
  return base;
}
export function complianceHasData(src) {
  const c = normalizeCompliance(src);
  return Object.keys(COMPLIANCE_FIELDS).some((kind) =>
    COMPLIANCE_FIELDS[kind].some((key) => String(c[kind][key] || '').trim())
  );
}

// v2.546 — Bakanlık usul kontrolü: bilirkişinin kişisel usul beyanı.
// RAPORA GİRMEZ; paketle taşınır. Uygulama bu adımları yapmaz, yalnız
// hatırlatır. Anahtarlar sabittir; bilinmeyen alan taşınmaz.
export function emptyMinistryChecklist() {
  return {
    sicilVerified: false,
    scopeAuthority: false,
    authorityApproval: false,
    noPartyContact: false,
    inspectionPrep: false,
    inspectionLogistics: false,
    boardDissent: false,
    updatedAt: ''
  };
}
export function normalizeMinistryChecklist(src) {
  const base = emptyMinistryChecklist();
  const s = isObj(src) ? src : {};
  for (const key of Object.keys(base)) {
    if (key === 'updatedAt') base[key] = str(s[key]);
    else base[key] = s[key] === true;
  }
  return base;
}
export function ministryChecklistHasData(src) {
  const c = normalizeMinistryChecklist(src);
  return Object.keys(c).some((key) => key !== 'updatedAt' && c[key] === true);
}

export function normalizeCase(src = {}) {
  const c = isObj(src) ? src : {};
  const parties = isObj(c.parties) ? c.parties : {};
  const assignment = isObj(c.assignment) ? c.assignment : {};
  const expert = isObj(c.expert) ? c.expert : {};
  // v2.336: düz alan ile iç içe alan AYNI değeri taşımalı; aksi hâlde
  // defineCaseMirrors eski düz değeri geri yazar ve göç kaybolur.
  const expertFieldNorm = normalizeExpertField(expert.field || c.expertField);
  const report = isObj(c.report) ? c.report : {};
  // v2.287: serbest bloklar ve sıra birlikte normalize edilir; yetim
  // `free:` anahtarı düşer, sırası olmayan blok `s6` öncesine girer.
  const reportBlocks0 = normalizeReportBlocks(report.blocks);
  // v2.409 — eski rapor içi ek verisi (göç için okunur, çıktıya yazılmaz).
  const rawLayout = report.layout && typeof report.layout === 'object' ? report.layout : {};
  const legacyPlacement = report.annexPlacement && typeof report.annexPlacement === 'object' ? report.annexPlacement : {};
  const legacyAnnexMeta = rawLayout.annexMeta && typeof rawLayout.annexMeta === 'object' ? rawLayout.annexMeta : {};
  const legacyAnnexes = rawLayout.annexes && typeof rawLayout.annexes === 'object' ? rawLayout.annexes : {};
  const sectionsSrc = { ...(report.sections && typeof report.sections === 'object' ? report.sections : {}) };
  // v2.389 — BÖLÜM ARŞİVİ: arşivdeki bölüm her koşulda KAPALI kalır.
  // v2.388'in `excluded` alanı varsa arşive taşınır (göç; veri kaybı yok).
  const reportArchived = normalizeReportArchived(report.archived || report.excluded);
  for (const k of Object.keys(reportArchived)) sectionsSrc[k] = false;
  // v2.387 — BELGE EKİNE TAŞINMIŞ BÖLÜM RAPORDA AÇIK KALAMAZ (tek kopya).
  // v2.389 — ARŞİVDEKİ bölüm üst yazının belge ekinden de ÇIKARILIR.
  const letterAnnexes = removeSectionsFromLetterAnnexes(
    normalizeLetterAnnexes(c.letterAnnexes),
    Object.keys(reportArchived)
  );
  for (const k of letterMovedSectionKeys(letterAnnexes)) sectionsSrc[k] = false;
  // v2.409 — eski rapor içi ek katmanını gövdeye/serbest bloğa göç ettir.
  // Arşivli ve üst yazı bölüm ekine ait bölümler AÇILMAZ; kullanıcı metni korunur.
  const migratedBlocks = migrateLegacyReportAnnexes({
    placement: legacyPlacement,
    meta: legacyAnnexMeta,
    annexes: legacyAnnexes,
    sections: sectionsSrc,
    archived: reportArchived,
    letterAnnexes,
    blocks: reportBlocks0
  });
  const reportBlocks = normalizeReportBlocks([...reportBlocks0, ...migratedBlocks]);
  const reportLayout = normalizeReportLayout(report.layout);
  reportLayout.order = ensureFreeBlockOrder(reportLayout.order, reportBlocks);
  const team = (Array.isArray(c.team) ? c.team : []).map((t) => ({
    ...emptyTeamMember(),
    ...(isObj(t) ? t : {}),
    id: (isObj(t) && t.id) || newId('tm'),
    role: pick(isObj(t) ? t.role : null, TEAM_ROLE, 'expert')
  }));
  // DOSYA GENELİ KİŞİLER (v2.205): eski kayıtta yoktur; boş dizi olur.
  const speakers = assignCaseSpeakerCodes(
    (Array.isArray(c.speakers) ? c.speakers : []).map(normalizeCaseSpeaker)
  );
  return {
    ...c,
    schemaVersion: SCHEMA_VERSION,
    schemaName: SCHEMA_NAME,
    id: c.id || newId('case'),
    createdAt: str(c.createdAt),
    updatedAt: str(c.updatedAt),
    status: pick(c.status, CASE_STATUS, 'draft'),
    lock: normalizeLockInfo(c.lock),
    reportType: pick(c.reportType, REPORT_TYPE, 'hukuk'),
    court: str(c.court),
    fileNo: str(c.fileNo),
    subject: str(c.subject),
    examinationSubject: str(c.examinationSubject),
    caseDate: str(c.caseDate),
    inspectionDate: str(c.inspectionDate),
    // v2 düz alanları → iç içe (kaybolmadan).
    parties: {
      plaintiff: str(parties.plaintiff || c.plaintiff),
      plaintiffCounsel: str(parties.plaintiffCounsel || c.plaintiffCounsel),
      defendant: str(parties.defendant || c.defendant),
      defendantCounsel: str(parties.defendantCounsel || c.defendantCounsel)
    },
    assignment: {
      date: str(assignment.date || c.assignmentDate),
      dueDate: str(assignment.dueDate || c.dueDate),
      durationDays: str(assignment.durationDays || c.assignmentDurationDays),
      dueDateManual: assignment.dueDateManual === true,
      scope: str(assignment.scope || c.assignmentScope),
      body: str(assignment.body)
    },
    expert: {
      name: str(expert.name || c.expertName),
      // Unvan boşsa gösterimde "Bilirkişi" yazılır (bkz. letterModel).
      title: str(expert.title || c.expertTitle),
      registryNo: str(expert.registryNo || c.registryNo),
      // UZMANLIK ALANI (v2.336): boş, yalnız kod ("56.12") veya eski varsayılan
      // metin ise TAM varsayılana çekilir. Kullanıcının yazdığı özel metin korunur.
      field: expertFieldNorm
    },
    expertField: expertFieldNorm,
    expertTitle: str(expert.title || c.expertTitle),
    team,
    speakers,
    notebook: normalizeNotebook(c.notebook),
    compliance: normalizeCompliance(c.compliance),
    ministryChecklist: normalizeMinistryChecklist(c.ministryChecklist),
    // Disk envanteri: bilinmeyen alanlar korunur; kimlik yoksa verilir.
    disks: (Array.isArray(c.disks) ? c.disks : []).filter(isObj).map((d) => ({ ...d, id: d.id || newId('dk') })),
    // Görsel bağlam: isteğe bağlı; eski dosyada yoksa boş dizi.
    visuals: (Array.isArray(c.visuals) ? c.visuals : []).filter(isObj).map(normalizeVisual),
    work: (() => {
      const w = c.work && typeof c.work === 'object' ? c.work : {};
      const days = {};
      if (w.days && typeof w.days === 'object') {
        for (const [k, v] of Object.entries(w.days)) {
          const n = Math.round(Number(v) || 0);
          if (/^\d{4}-\d{2}-\d{2}$/.test(k) && n > 0) days[k] = n;
        }
      }
      const keys = Object.keys(days).sort();
      for (const k of keys.slice(0, Math.max(0, keys.length - 60))) delete days[k];
      return {
        activeSec: Math.max(0, Math.round(Number(w.activeSec) || 0)),
        days,
        updatedAt: str(w.updatedAt)
      };
    })(),
    report: {
      date: str(report.date || c.reportDate),
      dateManual: report.dateManual === true,
      no: str(report.no || c.reportNo),
      noManual: report.noManual === true,
      anonRecords: report.anonRecords !== false,
      // v2.555 — Cevaplar: soru yokken AÇIKÇA açıldıysa dürüst notla çizilir.
      answersForce: report.answersForce === true,
      includeEmbedded: report.embeddedExplicit === true ? !!report.includeEmbedded : true,
      embeddedExplicit: report.embeddedExplicit === true,
      speakerMethod: !!report.speakerMethod,
      readingTime: !!report.readingTime,
      readingStyle: ['inline', 'stacked', 'scene'].includes(report.readingStyle) ? report.readingStyle : 'inline',
      findingsDensity: ['', 'comfortable', 'compact'].includes(report.findingsDensity) ? report.findingsDensity : '',
      speakerSpan: report.speakerSpan !== false,
      simNested: report.simNested === true,
      simTable: report.simTable === true,
      readingShowCode: report.readingShowCode !== false,
      readingShowLabel: report.readingShowLabel !== false,
      methodText: str(report.methodText ?? c.methodText),
      questionsNote: str(report.questionsNote ?? c.questionsNote),
      findingsIntroText: str(report.findingsIntroText ?? c.findingsIntroText),
      // Boş iç içe alan düz alandan (eski/göç) doldurulur: `??` boş dizeyi
      // geçirmediği için `||` kullanılır.
      summaryIntroText: str(report.summaryIntroText || c.summaryIntroText),
      limitationsText: str(report.limitationsText ?? c.limitationsText),
      clippingNote: str(report.clippingNote ?? c.clippingNote),
      conclusionText: str(report.conclusionText ?? c.conclusionText),
      // Bölüm görünürlüğü (v2.219): eksik anahtar varsayılanla tamamlanır.
      // v2.290: eski kayıtta EKLER listesi (s7) açıksa asıl EKLER bölümüne
      // (annex) taşınır; boş "EKLER" listesi varsayılan olarak kapanır.
      sections: normalizeReportSections(sectionsSrc),
      // v2.556 — Bölüm parçaları (alt bölüm): parça aç/kapat, gösterim, başlık.
      // v2.636 — TEK SEFERLİK GÖÇ: parça şeması işareti yoksa eski dosyada
      // `limits.scopeNote` (Kapsam paragrafları) KAPATILIR; 56.12 kapsam
      // paragrafı sınırlılıklar bölümünde tekrar etmez. Sonraki açma korunur.
      parts: (() => {
        const p = normalizeReportParts(report.parts);
        if (Number(report.partsSchema) !== REPORT_PARTS_SCHEMA) p.limits.scopeNote = false;
        // v2.659 — Eski okuma metni bayrakları PARÇA'ya taşınır (tek sefer).
        if (Number(report.readingPartsSchema) !== 2) {
          p.readingText.time = !!report.readingTime;
          p.readingText.speakerCode = report.readingShowCode !== false;
          p.readingText.speakerLabel = report.readingShowLabel !== false;
        }
        return p;
      })(),
      partsSchema: REPORT_PARTS_SCHEMA,
      readingPartsSchema: 2,
      partMode: normalizeReportPartMode(report.partMode),
      partTitles: normalizeReportPartTitles(report.partTitles),
      partOrder: normalizeReportPartOrder(report.partOrder),
      recordParts: normalizeRecordParts(report.recordParts),
      recordPartTitles: normalizeRecordPartTitles(report.recordPartTitles),
      recordPartOrder: normalizeRecordPartOrder(report.recordPartOrder),
      recordHidden: normalizeRecordHidden(report.recordHidden),
      findingsTimeFormat: normalizeReportFindingsTimeFormat(report.findingsTimeFormat),
      // BÖLÜM ARŞİVİ (v2.389): profil/birleştirme açamaz; normalize da kapatır.
      archived: reportArchived,
      // Rapor iskeleti (v2.227): sıra/ekler; bozuk düzen güvenli hâle getirilir.
      layout: reportLayout,
      // Serbest bloklar (v2.287): kullanıcı başlığı + metni.
      blocks: reportBlocks,
      // Kullanıcı profilleri (v2.288): yalnız kullanıcı tanımlı düzenler.
      userProfiles: normalizeReportProfiles(report.userProfiles),
      labels: normalizeReportLabels(report.labels),
      // Tablo sütun görünürlüğü (v2.235): eksik alan açık varsayılır.
      columns: (() => {
        const cols = normalizeReportColumns(report.columns);
        // v2.656 — Eski dosyada kişisel nitelik sütunları bir kez kapatılır.
        if (Number(report.columnsSchema) !== 2) {
          cols.speakers = { ...cols.speakers, gender: false, age: false, pitch: false };
        }
        return cols;
      })(),
      columnsSchema: 2,
      // Numaralandırma (v2.285): bilinmeyen/boş değer 'auto' olur.
      numbering: REPORT_NUMBERING.includes(report.numbering) ? report.numbering : 'auto',
      // Başlık düzenlemeleri: yalnız bilinen bölüm anahtarları, boş atılır.
      titles: normalizeReportTitles(report.titles),
      // Sayfalı önizleme (v2.221): varsayılan kapalı.
      pageView: !!report.pageView,
      // Teknik ortam (v2.222): eksik alan boş metin; bilinmeyen korunur.
      tech: normalizeReportTech(report.tech),
      // Rapor biçimi (v2.238): eksik/bozuk güvenli varsayılana çekilir.
      format: normalizeReportFormat(report.format),
      coverStyle: normalizeCoverStyle(report.coverStyle),
      coverVAlign: normalizeCoverVAlign(report.coverVAlign),
      visualSize: normalizeReportVisualSize(report.visualSize),
      visualFields: normalizeReportVisualFields(report.visualFields),
      graphLabels: normalizeReportGraphLabels(report.graphLabels),
      timelineHidden: normalizeTimelineHidden(report.timelineHidden),
      graphNote: report.graphNote === undefined ? true : !!report.graphNote,
      graphLead: report.graphLead === undefined ? true : !!report.graphLead,
      graphScope: report.graphScope === undefined ? true : !!report.graphScope,
      graphLegend: report.graphLegend === undefined ? true : !!report.graphLegend,
      timelineNote: str(report.timelineNote).slice(0, 4000),
      coverAlign: normalizeFrontAlign(report.coverAlign, { heading: 'center', body: 'center' }),
      identityAlign: normalizeFrontAlign(report.identityAlign, { heading: 'left', body: 'left' }),
      columnWidths: normalizeReportColumnWidths(report.columnWidths),
      columnOrder: migrateReportColumnOrder(report.columnOrder, report.columnOrderSchema),
      columnOrderSchema: REPORT_COLUMN_ORDER_SCHEMA,
      chrome: normalizeReportChrome(report.chrome),
      // Künye ek alanları (v2.225): boş metin varsayılan.
      impartiality: str(report.impartiality),
      // İmza yöntemi (v2.643): yalnız bilinen değerler; diğeri boş.
      signatureMethod: ['wet', 'electronic'].includes(report.signatureMethod) ? report.signatureMethod : '',
      // Kalite kontrolü / ikinci göz (v2.226): boş metin varsayılan.
      qcBy: str(report.qcBy),
      qcScope: str(report.qcScope),
      qcDate: str(report.qcDate),
      // Rapor revizyonları (v2.227): en çok 10; bozuk girdi atılır.
      revisions: (Array.isArray(report.revisions) ? report.revisions : [])
        .filter(isObj)
        .slice(-10)
    },
    // ÜST YAZI (v2.323): eksik/bozuk alan güvenli varsayılana çekilir.
    letter: normalizeLetter(c.letter),
    letterAnnexes,
    // FİZİKÎ DOSYA (v2.330): eski kayıtta yoktur; boş kayıt olur (veri kaybı yok).
    physicalFile: normalizePhysicalFile(c.physicalFile),
    uyapReceipt: normalizeUyapReceipt(c.uyapReceipt),
    signedUdf: normalizeSignedUdf(c.signedUdf),
    deliveryRecord: normalizeDeliveryRecord(c.deliveryRecord),
    questions: (Array.isArray(c.questions) ? c.questions : []).map(normalizeQuestion),
    materials: assignAliasSeq((Array.isArray(c.materials) ? c.materials : []).map(normalizeMaterial)),
    shared: !!c.shared,
    lastEditedBy: str(c.lastEditedBy),
    mergeLog: Array.isArray(c.mergeLog) ? c.mergeLog.filter(isObj) : []
  };
}

// ---- 7. Doğrulama ---------------------------------------------------------
// Katı değil, yol gösterici: eksik/yanlış alanı raporlar ama veriyi atmaz.
// Dönüş: { ok, errors[], warnings[] }. `ok=false` yalnız yapısal çöküşte.

export function validateSegment(s) {
  const errors = [];
  const warnings = [];
  if (!isObj(s)) return { ok: false, errors: ['segment: nesne değil'], warnings };
  if (!s.id) errors.push('segment.id eksik');
  if (!REVIEW_STATE.includes(s.review)) errors.push(`segment.review geçersiz: ${s.review}`);
  if (!isObj(s.obs)) errors.push('segment.obs eksik');
  const t = (v) => {
    if (!v) return null;
    const m = String(v).match(/^(\d{1,2}):(\d{2}):(\d{2})(?:\.(\d{1,3}))?$/);
    if (!m) return NaN;
    return +m[1] * 3600 + +m[2] * 60 + +m[3] + (m[4] ? +`0.${m[4]}` : 0);
  };
  const a = t(s.start),
    b = t(s.end);
  if (a === null) warnings.push(`segment ${s.id}: başlangıç boş`);
  else if (Number.isNaN(a)) errors.push(`segment ${s.id}: başlangıç biçimi geçersiz (${s.start})`);
  if (b === null) warnings.push(`segment ${s.id}: bitiş boş`);
  else if (Number.isNaN(b)) errors.push(`segment ${s.id}: bitiş biçimi geçersiz (${s.end})`);
  if (a !== null && b !== null && !Number.isNaN(a) && !Number.isNaN(b) && b < a)
    errors.push(`segment ${s.id}: bitiş başlangıçtan önce (${s.start} > ${s.end})`);
  if (!s.text && s.review === 'approved')
    warnings.push(`segment ${s.id}: onaylandı ama metin boş`);
  return { ok: errors.length === 0, errors, warnings };
}

export function validateMaterial(m) {
  const errors = [];
  const warnings = [];
  if (!isObj(m)) return { ok: false, errors: ['material: nesne değil'], warnings };
  if (!m.id) errors.push('material.id eksik');
  if (!MATERIAL_STATUS.includes(m.status)) errors.push(`material.status geçersiz: ${m.status}`);
  if (!m.fileName) warnings.push(`material ${m.id}: dosya adı boş`);
  if (!m.sha256) warnings.push(`material ${m.id}: SHA-256 hesaplanmamış`);
  if (!MEDIUM_TYPE.includes(m.origin?.mediumType))
    errors.push(`material ${m.id}: origin.mediumType geçersiz`);
  const ids = new Set();
  for (const s of m.segments || []) {
    const r = validateSegment(s);
    errors.push(...r.errors);
    warnings.push(...r.warnings);
    if (ids.has(s.id)) errors.push(`material ${m.id}: yinelenen segment id ${s.id}`);
    ids.add(s.id);
  }
  const spkIds = new Set((m.speakers || []).map((s) => s.id));
  for (const s of m.segments || []) {
    if (s.speakerId && !spkIds.has(s.speakerId))
      errors.push(`segment ${s.id}: tanımsız konuşmacı ${s.speakerId}`);
  }
  return { ok: errors.length === 0, errors, warnings };
}

export function validateCase(c) {
  const errors = [];
  const warnings = [];
  if (!isObj(c)) return { ok: false, errors: ['case: nesne değil'], warnings };
  if (c.schemaVersion !== SCHEMA_VERSION)
    errors.push(`schemaVersion ${c.schemaVersion} ≠ ${SCHEMA_VERSION}`);
  if (!c.id) errors.push('case.id eksik');
  if (!CASE_STATUS.includes(c.status)) errors.push(`case.status geçersiz: ${c.status}`);
  if (!REPORT_TYPE.includes(c.reportType)) errors.push(`case.reportType geçersiz: ${c.reportType}`);

  const matIds = new Set();
  for (const m of c.materials || []) {
    const r = validateMaterial(m);
    errors.push(...r.errors);
    warnings.push(...r.warnings);
    if (matIds.has(m.id)) errors.push(`yinelenen material id ${m.id}`);
    matIds.add(m.id);
  }

  const teamIds = new Set((c.team || []).map((t) => t.id));
  if (c.lastEditedBy && !teamIds.has(c.lastEditedBy))
    warnings.push(`lastEditedBy tanımsız ekip üyesi: ${c.lastEditedBy}`);

  const segIds = new Set();
  for (const m of c.materials || []) for (const s of m.segments || []) segIds.add(s.id);

  const qIds = new Set();
  for (const q of c.questions || []) {
    if (!q.id) errors.push('question.id eksik');
    if (qIds.has(q.id)) errors.push(`yinelenen question id ${q.id}`);
    qIds.add(q.id);
    for (const e of q.evidence || []) {
      if (e.materialId && !matIds.has(e.materialId))
        errors.push(`question ${q.id}: tanımsız materialId ${e.materialId}`);
      if (e.segmentId && !segIds.has(e.segmentId))
        errors.push(`question ${q.id}: tanımsız segmentId ${e.segmentId}`);
      if (e.segmentId && !e.materialId)
        warnings.push(`question ${q.id}: segmentId var ama materialId yok`);
    }
    if (q.answeredBy && !teamIds.has(q.answeredBy))
      warnings.push(`question ${q.id}: tanımsız answeredBy ${q.answeredBy}`);
  }

  if (!c.court) warnings.push('mahkeme adı boş');
  if (!c.fileNo) warnings.push('dosya numarası boş');
  if (!c.expert?.name) warnings.push('bilirkişi adı boş');
  if (!(c.materials || []).length) warnings.push('ses kaydı yok');

  return { ok: errors.length === 0, errors, warnings };
}

// ---- 8. Delil günlüğü: karma zinciri --------------------------------------
// Her girdi önceki girdinin hash'ini taşır. Böylece "şu satır sonradan
// değiştirilmiş" iddiası ölçülebilir olur. Kriptografik olarak zayıf (FNV-1a
// tabanlı) bir özettir: amaç kurcalama tespiti, imza değil. Gerçek SHA-256
// zaten dosya bütünlüğü için kullanılıyor; burada tarayıcıda senkron çalışan
// hafif bir zincir yeter.

export function chainHash(text) {
  let h = 0x811c9dc5;
  const s = String(text);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

/** Günlük girdisi üretir; önceki girdinin hash'ini zincire bağlar. */
export function logEntry(log, { at, actor, event, detail }) {
  const prev = Array.isArray(log) && log.length ? log[log.length - 1].hash || '' : '';
  const base = { at: at || '', actor: actor || '', event: event || '', detail: detail || '', prevHash: prev };
  const hash = chainHash(`${base.at}|${base.actor}|${base.event}|${base.detail}|${base.prevHash}`);
  return { ...base, hash };
}

/** Zinciri doğrular: kırık halka varsa indeksini döndürür. */
export function verifyLogChain(log) {
  if (!Array.isArray(log)) return { ok: false, brokenAt: -1, reason: 'günlük yok' };
  let prev = '';
  for (let i = 0; i < log.length; i++) {
    const e = log[i] || {};
    if ((e.prevHash || '') !== prev) return { ok: false, brokenAt: i, reason: 'prevHash uyuşmuyor' };
    const expect = chainHash(`${e.at}|${e.actor}|${e.event}|${e.detail}|${e.prevHash}`);
    if ((e.hash || '') !== expect) return { ok: false, brokenAt: i, reason: 'hash uyuşmuyor' };
    prev = e.hash;
  }
  return { ok: true, brokenAt: -1, reason: '' };
}

/**
 * Günlüğün durumunu üç hâlde bildirir. Eski kayıtlarda günlük `logEntry()`
 * olmadan yazılmıştı (hash yok). Bunları "kurcalanmış" diye suçlamak yanlış
 * olur; ama "doğrulandı" demek de yanlış olur. Üçüncü hâl bu boşluğu kapatır.
 * @returns {{state:'verified'|'legacy'|'broken'|'empty', brokenAt:number, reason:string, legacyCount:number}}
 */
export function logChainState(log) {
  if (!Array.isArray(log) || !log.length)
    return { state: 'empty', brokenAt: -1, reason: 'günlük boş', legacyCount: 0 };
  const legacyCount = log.filter((e) => !(e && e.hash)).length;
  if (legacyCount) {
    // Hash'siz girdi varsa zincir kurulamaz. Bu eski kayıttır; kurcalama
    // iddiası değildir. Karışık durum (bir kısmı hash'li) da "legacy" sayılır.
    return {
      state: 'legacy',
      brokenAt: -1,
      reason: `${legacyCount} girdi hash taşımıyor (bu sürümden önce yazılmış)`,
      legacyCount
    };
  }
  const v = verifyLogChain(log);
  return v.ok
    ? { state: 'verified', brokenAt: -1, reason: '', legacyCount: 0 }
    : { state: 'broken', brokenAt: v.brokenAt, reason: v.reason, legacyCount: 0 };
}

/**
 * Eski günlüğü zincire bağlar. Girdiler DEĞİŞTİRİLMEZ; yalnız prevHash/hash
 * eklenir. Böylece eski kayıt "legacy" kalmaz, doğrulanabilir olur. Girdi
 * metni aynen korunduğu için içerik iddiası bozulmaz; yalnız "bu andan sonra
 * kurcalanmadı" garantisi başlar.
 */
export function upgradeLogChain(log) {
  if (!Array.isArray(log)) return { log: [], upgraded: 0 };
  const out = [];
  let upgraded = 0;
  for (const e of log) {
    if (!isObj(e)) continue;
    if (e.hash && e.prevHash !== undefined) {
      out.push(e);
      continue;
    }
    const prev = out.length ? out[out.length - 1].hash || '' : '';
    const base = {
      at: str(e.at),
      actor: str(e.actor),
      event: str(e.event),
      detail: str(e.detail),
      prevHash: prev
    };
    out.push({
      ...base,
      hash: chainHash(`${base.at}|${base.actor}|${base.event}|${base.detail}|${base.prevHash}`)
    });
    upgraded++;
  }
  return { log: out, upgraded };
}

// ---- 9. Birleştirme (ortak çalışma) --------------------------------------
// İki dosya kopyası birleştirilirken hangi tarafın kazandığı ve neyin
// çakıştığı açıkça raporlanır. Sessizce üzerine yazmak YOK.

/** Bölüm metin geçmişine bir sürüm ekler (kaybolan metin burada saklanır). */
function pushSegHistory(s, text, actor, at) {
  if (!text) return;
  if (!Array.isArray(s.history)) s.history = [];
  s.history.push({ text, at: at || new Date().toISOString(), actor: actor || '' });
}

/** Üst düzey metin alanı: boşsa doldur, ikisi de doluysa çakışma bildir. */
function mergeTextField(merged, mine, theirs, newer, key, applied, conflicts, label) {
  const mv = mine[key] || '';
  const tv = theirs[key] || '';
  if (!tv || tv === mv) return;
  if (!mv) {
    merged[key] = tv;
    applied.push(`${label}: boş alan dolduruldu`);
  } else if (newer) {
    merged[key] = tv;
    applied.push(`${label}: gelen sürüm alındı (daha yeni)`);
  } else {
    conflicts.push({ kind: 'case-field', field: key, mine: mv, theirs: tv });
  }
}

// Şema VARSAYILANLARI da "boş" sayılır: yeni bir kayıtta mediumType
// 'unspecified', tech.channels 0'dır. Bunlar bilgi taşımaz; gelen dosyada
// gerçek değer varsa doldurulmalıdır (aksi hâlde alan hiç gelmez).
// TEK KAYNAK: birleştirme ve önizleme aynı kuralı kullanır.
function isBlankValue(v) {
  return (
    v == null ||
    v === '' ||
    v === 'unspecified' ||
    v === 0 ||
    (Array.isArray(v) && !v.length) ||
    (isObj(v) && !Object.keys(v).length)
  );
}

/**
 * `origin` değerleri metin veya NESNE olabilir (`acquisition` tutanağı).
 * Nesneyi referansla karşılaştırmak, içerik aynı olsa bile "farklı" der:
 * önizleme "alınacak alan", birleştirme "çakışma" üretir ve ekranda
 * "[object Object]" görünür (v2.212'de ölçüldü). Karşılaştırma JSON ile,
 * gösterim okunur metinle yapılır.
 */
function sameOriginValue(a, b) {
  if (a === b) return true;
  if (isObj(a) && isObj(b)) return JSON.stringify(a) === JSON.stringify(b);
  return false;
}
/** Nesne değerini çakışma ekranında okunur tek satıra çevirir. */
function originValueText(v) {
  if (v == null || v === '') return '';
  if (!isObj(v)) return String(v);
  const d = v.device || {};
  const op = v.operator || {};
  const parts = [];
  if (d.model) parts.push(String(d.model));
  if (d.serial) parts.push(`seri ${d.serial}`);
  if (op.name) parts.push(`operatör ${op.name}`);
  if (v.acquiredAt) parts.push(String(v.acquiredAt).slice(0, 10));
  return parts.length ? parts.join(' · ') : JSON.stringify(v).slice(0, 120);
}

/**
 * İki kayıt kopyası arasındaki KAYIT DÜZEYİ farkları listeler — v2.94.
 * Önizleme (`compareCases`) ve birleştirme (`mergeMaterialFields`) aynı
 * kümeyi görmelidir; ayrışırlarsa kullanıcı yanlış bilgiyle karar verir.
 * Dönüş: [{field, mine, theirs}] — yalnız gerçekten doldurulacak/çakışanlar.
 */
function diffMaterialFields(mm, tm) {
  const out = [];
  const consider = (field, mv, tv) => {
    if (isBlankValue(tv) || tv === mv) return;
    out.push({ field, mine: isBlankValue(mv) ? '' : mv, theirs: tv });
  };
  for (const key of ['expectedText', 'sha256', 'statusNote', 'transcribedWithModel', 'transcribedAt']) {
    consider(key, mm[key], tm[key]);
  }
  if (isObj(tm.tech)) for (const k of Object.keys(tm.tech)) consider(`tech.${k}`, mm.tech && mm.tech[k], tm.tech[k]);
  if (isObj(tm.origin))
    for (const k of Object.keys(tm.origin)) {
      const mv = mm.origin && mm.origin[k];
      const tv = tm.origin[k];
      if (isBlankValue(tv) || sameOriginValue(mv, tv)) continue;
      out.push({
        field: `origin.${k}`,
        mine: isBlankValue(mv) ? '' : originValueText(mv),
        theirs: originValueText(tv)
      });
    }
  if (isObj(tm.levels) && !isObj(mm.levels)) consider('levels', null, tm.levels);
  if (isObj(tm.levels) && isObj(mm.levels) && JSON.stringify(mm.levels) !== JSON.stringify(tm.levels)) {
    out.push({ field: 'levels', mine: `tepe ${mm.levels.peakDb}`, theirs: `tepe ${tm.levels.peakDb}` });
  }
  if (isObj(tm.spectrogramReviewed) && !isObj(mm.spectrogramReviewed)) consider('spectrogramReviewed', null, tm.spectrogramReviewed);
  // Konuşmacı: yalnız YENİ id'ler fark sayılır (mevcutlar çoğalmaz).
  if (Array.isArray(tm.speakers) && tm.speakers.length) {
    const mineIds = new Set((mm.speakers || []).map((s) => s.id));
    const fresh = tm.speakers.filter((s) => !mineIds.has(s.id));
    if (fresh.length) out.push({ field: 'speakers', mine: `${(mm.speakers || []).length} kişi`, theirs: `+${fresh.length} kişi` });
  }
  // Delil günlüğü: yalnız yeni hash'ler.
  if (Array.isArray(tm.log) && tm.log.length) {
    const have = new Set((mm.log || []).map((e) => e.hash).filter(Boolean));
    const fresh = tm.log.filter((e) => !e.hash || !have.has(e.hash));
    if (fresh.length) out.push({ field: 'log', mine: `${(mm.log || []).length} girdi`, theirs: `+${fresh.length} girdi` });
  }
  return out;
}

/**
 * Kayıt (material) düzeyinde birleştirme — v2.94.
 *
 * NEDEN: `mergeCases` yalnız bölüm ve birkaç durum alanını işliyordu. Aynı
 * kayıt iki dosyada bulunduğunda `speakers`, `levels`, `origin`,
 * `spectrogramReviewed`, `expectedText`, `sha256`, `tech` ve `log` alanları
 * gelen dosyada DOLU olsa bile hiç aktarılmıyor, üstelik çakışma da
 * bildirilmiyordu — sessiz veri kaybı (ölçüm: 8 alan kayboluyor, 0 çakışma).
 *
 * KURAL
 *  - Yerel alan boşsa gelen değer alınır (veri kaybı yok).
 *  - İki taraf da dolu ve aynıysa dokunulmaz.
 *  - İki taraf da dolu ve FARKLIysa sessiz seçim YAPILMAZ; yerel korunur ve
 *    `material-field` çakışması bildirilir. Bu, `sha256`/`tech` gibi değişmez
 *    dosya gerçekleri için de geçerlidir (delil bütünlüğü).
 *  - Konuşmacı listesi id ile birleşir; kodlar `assignSpeakerCodes` ile
 *    benzersizleştirilir (aynı kişi iki makinede ayrı id ile eklenmişse
 *    çoğalmaz).
 */
function mergeMaterialFields(mm, tm, applied, conflicts) {
  const name = mm.fileName || mm.id;
  // Şema VARSAYILANLARI da "boş" sayılır: yeni bir kayıtta mediumType
  // 'unspecified', tech.channels 0'dır. Bunlar bilgi taşımaz; gelen dosyada
  // gerçek değer varsa doldurulmalıdır (aksi hâlde alan hiç gelmez).
  const isEmpty = (v) =>
    v == null ||
    v === '' ||
    v === 'unspecified' ||
    v === 0 ||
    (Array.isArray(v) && !v.length) ||
    (isObj(v) && !Object.keys(v).length);

  // Basit skaler alanlar.
  for (const key of ['expectedText', 'sha256', 'statusNote', 'transcribedWithModel', 'transcribedAt']) {
    const mv = mm[key];
    const tv = tm[key];
    if (isEmpty(tv) || tv === mv) continue;
    if (isEmpty(mv)) {
      mm[key] = tv;
      applied.push(`kayıt alanı dolduruldu: ${name}.${key}`);
    } else {
      conflicts.push({
        kind: 'material-field',
        materialId: mm.id,
        materialName: name,
        field: key,
        mine: mv,
        theirs: tv
      });
    }
  }

  // Teknik envanter: dosyanın kendi gerçeği; alan alan doldur, farkı bildir.
  if (isObj(tm.tech)) {
    mm.tech = mm.tech || {};
    for (const key of Object.keys(tm.tech)) {
      const mv = mm.tech[key];
      const tv = tm.tech[key];
      if (isEmpty(tv) || tv === mv) continue;
      if (isEmpty(mv)) {
        mm.tech[key] = tv;
        applied.push(`teknik bilgi dolduruldu: ${name}.tech.${key}`);
      } else {
        conflicts.push({
          kind: 'material-field',
          materialId: mm.id,
          materialName: name,
          field: `tech.${key}`,
          mine: mv,
          theirs: tv
        });
      }
    }
  }

  // Köken / teslim zinciri (uzman beyanı): alan alan birleştir.
  // v2.212: nesne değerler (`acquisition`) JSON ile karşılaştırılır; aynı
  // içerik çakışma sayılmaz, farklı içerik okunur metinle bildirilir.
  if (isObj(tm.origin)) {
    mm.origin = mm.origin || {};
    for (const key of Object.keys(tm.origin)) {
      const mv = mm.origin[key];
      const tv = tm.origin[key];
      if (isEmpty(tv) || sameOriginValue(mv, tv)) continue;
      if (isEmpty(mv)) {
        mm.origin[key] = tv;
        applied.push(`köken bilgisi dolduruldu: ${name}.origin.${key}`);
      } else {
        conflicts.push({
          kind: 'material-field',
          materialId: mm.id,
          materialName: name,
          field: `origin.${key}`,
          mine: originValueText(mv),
          theirs: originValueText(tv)
        });
      }
    }
  }

  // Ölçüm: yalnız bir tarafta varsa alınır; ikisi de varsa farkı bildir.
  if (isObj(tm.levels)) {
    if (!isObj(mm.levels)) {
      mm.levels = tm.levels;
      applied.push(`seviye ölçümü gelen dosyadan alındı: ${name}`);
    } else if (JSON.stringify(mm.levels) !== JSON.stringify(tm.levels)) {
      conflicts.push({
        kind: 'material-field',
        materialId: mm.id,
        materialName: name,
        field: 'levels',
        mine: `tepe ${mm.levels.peakDb}`,
        theirs: `tepe ${tm.levels.peakDb}`
      });
    }
  }

  // Spektrogram incelemesi: zaman damgası; biri boşsa doldur.
  if (isObj(tm.spectrogramReviewed) && !isObj(mm.spectrogramReviewed)) {
    mm.spectrogramReviewed = tm.spectrogramReviewed;
    applied.push(`spektrogram incelemesi gelen dosyadan alındı: ${name}`);
  }

  // Konuşmacılar: id ile birleştir; aynı kişi çoğalmaz.
  if (Array.isArray(tm.speakers) && tm.speakers.length) {
    mm.speakers = mm.speakers || [];
    const byId = new Map(mm.speakers.map((s) => [s.id, s]));
    let added = 0;
    for (const sp of tm.speakers) {
      if (!byId.has(sp.id)) {
        mm.speakers.push(sp);
        byId.set(sp.id, sp);
        added++;
      }
    }
    if (added) applied.push(`konuşmacı eklendi: ${name} (+${added})`);
    // Kod çakışması olmasın: iki makinede ayrı id ile eklenen kişiler
    // aynı kodu almış olabilir.
    assignSpeakerCodes(mm.speakers);
    // DOĞRULAMA KİLİDİ (v2.264): gelen dosyada doğrulanmış kişi bende boşsa
    // devralınır. İkisi de doğrulanmışsa daha YENİ tarih korunur; eski kayıt
    // sessizce ezilmez (uygulananlar listesine yazılır).
    for (const sp of tm.speakers) {
      const mineSp = byId.get(sp.id);
      if (!mineSp || !isSpeakerVerified(sp)) continue;
      if (!isSpeakerVerified(mineSp)) {
        mineSp.verifiedAt = str(sp.verifiedAt);
        mineSp.verifiedBy = str(sp.verifiedBy);
        applied.push(`konuşmacı doğrulaması gelen dosyadan alındı: ${name} · ${sp.code || sp.id}`);
      } else if (str(sp.verifiedAt) > str(mineSp.verifiedAt)) {
        mineSp.verifiedAt = str(sp.verifiedAt);
        mineSp.verifiedBy = str(sp.verifiedBy);
        applied.push(`konuşmacı doğrulaması yenilendi: ${name} · ${sp.code || sp.id}`);
      }
    }
    // DOSYA GENELİ KİŞİ BAĞI (v2.205): aynı konuşmacı id'sinde gelen bağ
    // boşsa doldurulur; iki farklı bağ sessizce ezilmez, çakışma bildirilir.
    for (const sp of tm.speakers) {
      const mineSp = byId.get(sp.id);
      if (!mineSp) continue;
      const mp = str(mineSp.personId);
      const tp = str(sp.personId);
      if (!tp) continue;
      if (!mp) {
        mineSp.personId = tp;
        applied.push(`konuşmacı dosya geneli kişiye bağlandı: ${name} · ${sp.code || sp.id}`);
      } else if (mp !== tp) {
        conflicts.push({
          kind: 'speaker-person',
          materialId: mm.id,
          materialName: name,
          speakerName: `${sp.code || ''} ${sp.name || sp.id}`.trim(),
          mine: mp,
          theirs: tp,
          reason: 'aynı konuşmacı iki farklı dosya geneli kişiye bağlı'
        });
      }
    }
  }

  // Delil günlüğü: yerel korunur; gelen dosyanın girdileri zincire EKLENİR
  // (kaybolmaz). Aynı hash zaten varsa yinelenmez.
  if (Array.isArray(tm.log) && tm.log.length) {
    mm.log = mm.log || [];
    const have = new Set(mm.log.map((e) => e.hash).filter(Boolean));
    const fresh = tm.log.filter((e) => !e.hash || !have.has(e.hash));
    if (fresh.length) {
      mm.log.push(...fresh);
      applied.push(`delil günlüğü girdisi eklendi: ${name} (+${fresh.length})`);
    }
  }
}

// Kontrol durumlarının "ilerleme" sırası. `machine` (otomatik işaretleme)
// pending ile AYNI seviyededir: bilirkişi onayı değildir, bu yüzden gelen
// `approved` onu geçebilmelidir (0 < 2).
const REVIEW_RANK = { pending: 0, machine: 0, relisten: 1, inaudible: 2, approved: 2 };

/**
 * Gelen bölümün kontrol kararı bu dosyaya aktarılabilir mi? (v2.122)
 *
 * NEDEN: Onayı KİMİN verdiği bilinmeden kabul edilemez; kimsenin metin
 * yazmadan yalnız onay vererek bir metni "onaylı" yapması engellenir. Kaynak
 * sırası: `reviewedBy` (kararı veren) → `lastEditBy` (eski kayıtlarda metin
 * düzenleyen). Ekip listesi BOŞSA (tek kişilik dosya) ayrım yapılamaz; eski
 * davranış korunur.
 *
 * DÖNEN `valid=false` ise karar aktarılmaz: bölüm "kontrol bekliyor" olur ve
 * çağıran taraf bunu KULLANICIYA BİLDİRMEK zorundadır (sessiz düşürme yasak).
 */
function approvalTransfer(seg, team, teamKnown) {
  const code = normalizeReviewState(seg.review);
  const reviewerId = str(seg.reviewedBy) || str(seg.lastEditBy);
  const reviewer = reviewerId ? team.get(reviewerId) : null;
  const unattributed = teamKnown && !reviewer;
  const secondEyes = !!reviewer && isSecondEyesRole(reviewer.role);
  const isApproval = code === 'approved';
  const valid = !isApproval || !teamKnown || (!!reviewer && !secondEyes);
  return {
    code: valid ? code : 'pending',
    valid,
    reviewerId,
    unattributed,
    secondEyes,
    reason: !isApproval
      ? ''
      : unattributed
        ? 'gelen onayın kaynağı ekipte tanımlı bir kişiye ait değil'
        : secondEyes
          ? 'gelen onayı ikinci göz (yardımcı/gözlemci) vermiş; onay yetkisi dosya sorumlusunda'
          : ''
  };
}

/**
 * @param {object} mine  Yerel dosya (v3)
 * @param {object} theirs Gelen dosya (v3)
 * @returns {{merged:object, applied:string[], conflicts:object[]}}
 */
export function mergeCases(mine, theirs) {
  const applied = [];
  const conflicts = [];
  if (!mine || !theirs) return { merged: mine || theirs, applied, conflicts };
  const merged = structuredCloneSafe(mine);

  // Üst düzey skaler alanlar: boş alan her zaman doldurulur (veri kaybı yok);
  // ikisi de doluysa gelen dosya daha yeniyse onun değeri alınır, aksi hâlde
  // sessizce seçmek yerine çakışma olarak raporlanır.
  const newer = (theirs.updatedAt || '') > (mine.updatedAt || '');
  for (const k of ['court', 'fileNo', 'subject', 'examinationSubject', 'caseDate', 'inspectionDate', 'reportType', 'status']) {
    mergeTextField(merged, mine, theirs, newer, k, applied, conflicts, k);
  }

  // ÇALIŞMA NOTLARI (v2.356): id ile eklenir; aynı id + farklı metin çakışma.
  {
    const plan = notebookMergePlan(merged.notebook, theirs.notebook);
    merged.notebook = plan.merged;
    for (const a of plan.added) applied.push(`notebook: ${a.id} eklendi`);
    for (const c of plan.conflicts) conflicts.push(c);
  }

  // DOSYA GENELİ KİŞİLER (v2.205): id ile birleşir. Boş alan doldurulur;
  // iki dolu farklı değer sessizce ezilmez, çakışma bildirilir.
  merged.speakers = Array.isArray(merged.speakers) ? merged.speakers : [];
  const myPersons = new Map(merged.speakers.map((p) => [p.id, p]));
  for (const tp of Array.isArray(theirs.speakers) ? theirs.speakers : []) {
    const mp = myPersons.get(tp.id);
    if (!mp) {
      merged.speakers.push(tp);
      myPersons.set(tp.id, tp);
      applied.push(`dosya geneli kişi eklendi: ${tp.code || tp.label || tp.id}`);
      continue;
    }
    for (const k of ['label', 'role', 'gender', 'ageRange', 'notes']) {
      const mv = str(mp[k]);
      const tv = str(tp[k]);
      const isEmpty = k === 'role' || k === 'gender' ? (v) => !v || v === 'unspecified' : (v) => !v;
      if (isEmpty(mv) && !isEmpty(tv)) {
        mp[k] = tp[k];
        applied.push(`dosya geneli kişi alanı dolduruldu: ${mp.code || mp.id} (${k})`);
      } else if (!isEmpty(mv) && !isEmpty(tv) && mv !== tv) {
        conflicts.push({
          kind: 'case-speaker',
          personId: mp.id,
          personLabel: `${mp.code || ''} ${mp.label || ''}`.trim(),
          field: k,
          mine: mv,
          theirs: tv,
          reason: 'aynı dosya geneli kişide farklı değer'
        });
      }
    }
  }
  assignCaseSpeakerCodes(merged.speakers);

  // DİSK ENVANTERİ (v2.215): aynı disk iki dosyada varsa id ile eşleşir.
  // Aynı içerik tekrar eklenmez; farklı içerik sessizce ezilmez.
  merged.disks = Array.isArray(merged.disks) ? merged.disks : [];
  const myDisks = new Map(merged.disks.map((d) => [d.id, d]));
  for (const td of Array.isArray(theirs.disks) ? theirs.disks : []) {
    const md = myDisks.get(td.id);
    if (!md) {
      merged.disks.push(td);
      myDisks.set(td.id, td);
      applied.push(`disk envanteri eklendi: ${(td.device && (td.device.serial || td.device.model)) || td.id}`);
    } else if (JSON.stringify(md) !== JSON.stringify(td)) {
      conflicts.push({
        kind: 'case-disk',
        diskId: md.id,
        field: 'disks',
        mine: `${(md.content && md.content.fileCount) || 0} dosya`,
        theirs: `${(td.content && td.content.fileCount) || 0} dosya`,
        reason: 'aynı disk kimliğinde farklı envanter'
      });
    }
  }

  // GÖRSEL BAĞLAM (v2.668): id ile birleşir; aynı id + farklı hash/açıklama
  // sessizce ezilmez, çakışma bildirilir. Görsel blob'u pakette taşınır.
  merged.visuals = Array.isArray(merged.visuals) ? merged.visuals : [];
  const myVisuals = new Map(merged.visuals.map((v) => [v.id, v]));
  for (const tv of Array.isArray(theirs.visuals) ? theirs.visuals : []) {
    const mv = myVisuals.get(tv.id);
    if (!mv) {
      merged.visuals.push(tv);
      myVisuals.set(tv.id, tv);
      applied.push(`görsel bağlam eklendi: ${tv.caption || tv.sourceFileName || tv.id}`);
      continue;
    }
    if (JSON.stringify(mv) !== JSON.stringify(tv)) {
      conflicts.push({
        kind: 'visual',
        visualId: mv.id,
        field: 'visuals',
        mine: mv.caption || mv.sha256 || mv.id,
        theirs: tv.caption || tv.sha256 || tv.id,
        reason: 'aynı görsel kimliğinde farklı içerik'
      });
    }
  }

  // FİZİKÎ DOSYA TESLİM VE İADE (v2.330): teslim ve iade AYRI kayıtlardır;
  // metin alanları boşsa doldurulur, iki dolu farklı değer ÇAKIŞMA bildirir.
  // Materyaller ve belgeler KİMLİKLE eşleşir; aynı kimlikte farklı içerik
  // sessizce ezilmez.
  {
    const mf = normalizePhysicalFile(mine.physicalFile);
    const tf = normalizePhysicalFile(theirs.physicalFile);
    const out = normalizePhysicalFile(merged.physicalFile);
    for (const g of ['handover', 'return']) {
      out[g] = out[g] || {};
      for (const k of Object.keys(mf[g] || {})) {
        const mv = str(mf[g][k]);
        const tv = str(tf[g][k]);
        if (!mv && tv) {
          out[g][k] = tf[g][k];
          applied.push(`fizikî dosya alanı dolduruldu: ${g}.${k}`);
        } else if (mv && tv && mv !== tv) {
          conflicts.push({
            kind: 'physical-file',
            field: `${g}.${k}`,
            mine: mv,
            theirs: tv,
            reason: 'aynı fizikî dosya alanında farklı değer'
          });
        }
      }
    }
    if (!out.handover.delivered && tf.handover.delivered) {
      out.handover.delivered = true;
      applied.push('fizikî dosya teslim alındı bilgisi alındı');
    }
    if (!out.returned && tf.returned) {
      out.returned = true;
      applied.push('fizikî dosya iade edildi bilgisi alındı');
    }
    // Materyaller: id ile ekle; farklı içerik çakışma.
    const byId = new Map(out.items.map((x) => [x.id, x]));
    for (const ti of tf.items) {
      const mi = byId.get(ti.id);
      if (!mi) {
        out.items.push(ti);
        byId.set(ti.id, ti);
        applied.push(`fizikî materyal eklendi: ${PHYSICAL_ITEM_LABEL[ti.type] || ti.type} ${ti.label || ''}`.trim());
      } else if (JSON.stringify(mi) !== JSON.stringify(ti)) {
        // İade bilgisi gelen tarafta ilerlemişse alınır (tek yön: iadeye doğru).
        if (!mi.returned && ti.returned) {
          mi.returned = true;
          mi.returnSeal = ti.returnSeal || mi.returnSeal;
          mi.returnCondition = ti.returnCondition || mi.returnCondition;
          applied.push(`fizikî materyal iadesi alındı: ${mi.label || mi.id}`);
        } else {
          conflicts.push({
            kind: 'physical-item',
            itemId: mi.id,
            field: 'items',
            mine: `${PHYSICAL_ITEM_LABEL[mi.type] || mi.type} ${mi.label || ''}`.trim(),
            theirs: `${PHYSICAL_ITEM_LABEL[ti.type] || ti.type} ${ti.label || ''}`.trim(),
            reason: 'aynı fizikî materyalde farklı bilgi'
          });
        }
      }
    }
    // Belgeler: id ile ekle; aynı kimlikte farklı ad → çakışma (gövde taşınmaz).
    const docIds = new Set(out.documents.map((d) => d.id));
    for (const td of tf.documents) {
      if (docIds.has(td.id)) continue;
      out.documents.push(td);
      docIds.add(td.id);
      applied.push(`fizikî dosya belgesi eklendi: ${td.name}`);
    }
    merged.physicalFile = out;
  }

  // İç içe gruplar. Yardımcı bu alanları da doldurabilir/düzeltebilir.
  // v2.65: parties / expert / assignment alanları eksikti; yardımcının
  // doldurduğu davacı, davalı, bilirkişi adı, sicil no, tarihler sessizce
  // kayboluyordu. Artık hepsi birleştirmeye giriyor.
  for (const [group, keys] of [
    ['parties', ['plaintiff', 'plaintiffCounsel', 'defendant', 'defendantCounsel']],
    ['expert', ['name', 'title', 'registryNo', 'field']],
    ['assignment', ['date', 'dueDate', 'durationDays', 'scope', 'body']],
    ['report', ['date', 'no', 'methodText', 'questionsNote', 'summaryIntroText', 'limitationsText', 'conclusionText', 'impartiality', 'qcBy', 'qcScope', 'qcDate']],
    ['uyapReceipt', ['at', 'docType', 'portalNo', 'fileName', 'note']],
    ['signedUdf', ['name', 'sha256', 'at', 'note']],
    ['deliveryRecord', ['lastZipAt', 'lastZipName']]
  ]) {
    const mg = mine[group] || {};
    const tg = theirs[group] || {};
    merged[group] = merged[group] || {};
    for (const k of keys) mergeTextField(merged[group], mg, tg, newer, k, applied, conflicts, `${group}.${k}`);
  }
  // Teknik ortam (v2.222): boş alan dolar; dolu farklı değer sessizce ezilmez.
  {
    const mr = mine.report || {};
    const tr = theirs.report || {};
    merged.report = merged.report || {};
    merged.report.tech = merged.report.tech || {};
    for (const k of REPORT_TECH_KEYS)
      mergeTextField(merged.report.tech, mr.tech || {}, tr.tech || {}, newer, k, applied, conflicts, `report.tech.${k}`);
  }

  // Serbest rapor blokları (v2.287): id ile eşleşir. Gelen blok yoksa eklenir;
  // aynı kimlikte farklı içerik sessizce EZİLMEZ, çakışma olarak bildirilir.
  {
    const mr = mine.report || {};
    const tr = theirs.report || {};
    merged.report = merged.report || {};
    const blocks = normalizeReportBlocks(mr.blocks);
    const byId = new Map(blocks.map((b) => [b.id, b]));
    for (const tb of normalizeReportBlocks(tr.blocks)) {
      const mb = byId.get(tb.id);
      if (!mb) {
        blocks.push(tb);
        byId.set(tb.id, tb);
        applied.push(`serbest bölüm eklendi: ${tb.title || tb.id}`);
      } else if (JSON.stringify(mb) !== JSON.stringify(tb)) {
        conflicts.push({
          kind: 'report-block',
          blockId: mb.id,
          field: 'blocks',
          mine: mb.title || mb.id,
          theirs: tb.title || tb.id,
          reason: 'aynı serbest bölüm kimliğinde farklı içerik'
        });
      }
    }
    merged.report.blocks = normalizeReportBlocks(blocks);
    const layout = normalizeReportLayout(merged.report.layout || mr.layout);
    merged.report.layout = { ...layout, order: ensureFreeBlockOrder(layout.order, merged.report.blocks) };
  }

  // Kullanıcı rapor profilleri (v2.288): id ile eklenir; aynı kimlikte farklı
  // düzen sessizce ezilmez, çakışma olarak bildirilir.
  {
    const mp = normalizeReportProfiles((mine.report || {}).userProfiles);
    const byId = new Map(mp.map((p) => [p.id, p]));
    for (const tp of normalizeReportProfiles((theirs.report || {}).userProfiles)) {
      const ep = byId.get(tp.id);
      if (!ep) {
        mp.push(tp);
        byId.set(tp.id, tp);
        applied.push(`rapor profili eklendi: ${tp.name}`);
      } else if (JSON.stringify(ep) !== JSON.stringify(tp)) {
        conflicts.push({
          kind: 'report-profile',
          profileId: ep.id,
          field: 'userProfiles',
          mine: ep.name,
          theirs: tp.name,
          reason: 'aynı profil kimliğinde farklı düzen'
        });
      }
    }
    merged.report.userProfiles = normalizeReportProfiles(mp);
  }

  // Bölümler: id ile eşleşen kayıtlarda metin, düzenleme sayacıyla (textRev)
  // çözülür. Sayaç yüksek olan taraf daha yeni düzenlemedir ve kazanır; kaybeden
  // metin silinmez, geçmişe yazılır. Sayaçlar eşitse gerçek çakışma bildirilir.
  const myMats = new Map((merged.materials || []).map((m) => [m.id, m]));
  for (const tm of theirs.materials || []) {
    const mm = myMats.get(tm.id);
    if (!mm) {
      merged.materials.push(tm);
      applied.push(`kayıt eklendi: ${tm.fileName || tm.id}`);
      continue;
    }
    const myEdits = (mm.segments || []).filter((s) => (Number(s.textRev) || 0) > 0).length;
    if ((tm.transcribedAt || '') > (mm.transcribedAt || '')) {
      if (myEdits) {
        // Yeniden çözümleme bölüm kimliklerini baştan üretir; elle yapılmış
        // düzeltmeleri sessizce silmek adli belgede kabul edilemez. Bölüm
        // birleştirmesine de girilmez: kimlikler tutmadığı için her bölüm
        // "yeni" sanılır ve içerik çoğalırdı.
        conflicts.push({
          kind: 'material-retranscribed',
          materialId: mm.id,
          materialName: mm.fileName || mm.id,
          mine: `${myEdits} elle düzeltilmiş bölüm`,
          theirs: `yeni çözümleme: ${tm.transcribedAt}`
        });
        continue;
      } else {
        mm.status = tm.status;
        mm.segments = tm.segments;
        mm.transcribedWithModel = tm.transcribedWithModel;
        mm.transcribedAt = tm.transcribedAt;
        applied.push(`kayıt çözümlemesi güncellendi: ${tm.fileName || tm.id}`);
        continue;
      }
    }
    // KAYIT DÜZEYİ ALANLAR (v2.94). Öncesinde bunlar hiç birleştirilmiyordu:
    // gelen dosyada dolu olsa bile sessizce kayboluyor, çakışma da
    // bildirilmiyordu. Kural: boş alan doldurulur; iki taraf da dolu ve
    // farklıysa ÇAKIŞMA bildirilir (sessizce ezme yok).
    mergeMaterialFields(mm, tm, applied, conflicts);
    // Bölüm bazında birleştir.
    const mySegs = new Map((mm.segments || []).map((s) => [s.id, s]));
    // Gelen dosyanın ekip listesi: bir düzenlemenin KİME ait olduğunu çözmek
    // için. Ekip listesi BOŞSA ayrım yapılamaz (tek kişilik dosya); bu durumda
    // eski davranış korunur. Ekip listesi DOLUYSA ve düzenleyen eşleşmiyorsa
    // onay kabul edilmez: kimin yaptığı bilinmeyen onay, adli belgede onay
    // değildir. Bu yüzden bilirkişi kendi profilini bir kez tanımlamalıdır.
    const theirTeam = new Map((theirs.team || []).map((t) => [t.id, t]));
    const teamKnown = theirTeam.size > 0;
    for (const ts of tm.segments || []) {
      const ms = mySegs.get(ts.id);
      if (!ms) {
        mm.segments.push(ts);
        applied.push(`bölüm eklendi: ${ts.id}`);
        continue;
      }
      // Öneri (ikinci göz düzeltmesi) metne karışmaz; ayrı taşınır.
      if (ts.proposal && (!ms.proposal || (ts.proposal.at || '') > (ms.proposal.at || ''))) {
        ms.proposal = ts.proposal;
        applied.push(`ikinci göz önerisi alındı: ${ms.id}`);
      }
      // GÖZLEM İŞARETLERİ (v2.203): iki tarafın işaretleri BİRLEŞİR (OR).
      // Önceden `ts.obs` hiç okunmuyordu; gelen tarafın işaretleri sessizce
      // kayboluyordu. Bilinmeyen (ileri sürüm) anahtarlar da korunur.
      const myObs = isObj(ms.obs) ? ms.obs : {};
      const theirObs = isObj(ts.obs) ? ts.obs : {};
      const obsKeys = new Set([...Object.keys(myObs), ...Object.keys(theirObs)]);
      if (obsKeys.size) {
        const mergedObs = {};
        const addedObs = [];
        for (const k of obsKeys) {
          mergedObs[k] = !!(myObs[k] || theirObs[k]);
          if (!myObs[k] && theirObs[k]) addedObs.push(k);
        }
        ms.obs = mergedObs;
        if (addedObs.length) applied.push(`gözlem işaretleri birleşti: ${ms.id} (${addedObs.join(', ')})`);
      }
      // Gelen metni KİM düzenledi? (öneriye çevirme kararı için)
      const tEditor = ts.lastEditBy ? theirTeam.get(ts.lastEditBy) : null;
      const tSecondEyes = !!tEditor && isSecondEyesRole(tEditor.role);
      // Kontrol kararını KİM verdi? Onay aktarımı metin düzenleyenden AYRIDIR
      // (v2.122): dinleyip onaylayan bilirkişi metne hiç dokunmamış olabilir.
      const decision = approvalTransfer(ts, theirTeam, teamKnown);
      const mt = ms.text || '';
      const tt = ts.text || '';
      if (mt !== tt) {
        const touchedMine = (Number(ms.textRev) || 0) > 0;
        const touchedTheirs = (Number(ts.textRev) || 0) > 0;
        if (!touchedMine && touchedTheirs) {
          if (tSecondEyes) {
            // İkinci gözün yazdığı metin ana metne GİRMEZ; öneriye dönüşür.
            // (Uygulama bunu normalde engeller; eski/bozuk kayıt için ağ.)
            ms.proposal = {
              text: tt,
              by: tEditor.name || ts.lastEditBy,
              at: new Date().toISOString(),
              baseText: mt
            };
            applied.push(`ikinci göz düzeltmesi öneriye çevrildi: ${ms.id}`);
          } else {
            // Yalnız gelen taraf düzenlemiş: metin alınır.
            pushSegHistory(ms, mt, 'birleştirme: yerel sürüm');
            ms.text = tt;
            ms.textRev = Number(ts.textRev) || 1;
            // Metni kimin yazdığı da taşınır; aksi hâlde birleşmiş bölüm
            // yanlış kişiyi "son düzenleyen" gösterir ve sonraki birleştirmede
            // ikinci göz koruması yanlış çalışır.
            ms.lastEditBy = ts.lastEditBy || ms.lastEditBy;
            // Onay metne bağlıdır. Kararı KİMİN verdiği bilinmiyorsa onay
            // kabul EDİLMEZ; bölüm "kontrol bekliyor"a çekilir ve BİLDİRİLİR.
            ms.review = decision.code;
            ms.reviewedBy = decision.valid ? str(ts.reviewedBy) : '';
            ms.reviewedAt = decision.valid ? str(ts.reviewedAt) : '';
            if (!decision.valid) {
              conflicts.push({
                kind: 'approval-not-attributed',
                materialId: mm.id,
                materialName: mm.fileName || mm.id,
                segmentId: ms.id,
                mine: mt,
                theirs: tt,
                reason: decision.reason
              });
              applied.push(`onay aktarılamadı (kaynağı doğrulanamadı), kontrol bekliyor: ${ms.id}`);
            }
            applied.push(`bölüm metni gelen sürümden alındı (gelen taraf düzenlemiş): ${ms.id}`);
          }
        } else if (touchedMine && !touchedTheirs) {
          // Yalnız yerel taraf düzenlemiş: korunur, gelen metin geçmişe yazılır.
          pushSegHistory(ms, tt, 'birleştirme: gelen sürüm');
          applied.push(`bölüm metni yerel sürümde korundu (yerel taraf düzenlemiş): ${ms.id}`);
        } else {
          // İki taraf da düzenlemiş ya da ikisi de dokunmamış: sessizce seçmek
          // adli belgede kabul edilemez. Kararı bilirkişi verir.
          conflicts.push({
            kind: 'segment-text',
            materialId: mm.id,
            segmentId: ms.id,
            mine: mt,
            theirs: tt,
            reason: touchedMine && touchedTheirs ? 'iki taraf da düzenlemiş' : 'metin farklı, düzenleme kaydı yok'
          });
        }
      } else {
        // Metin aynı: yalnız kontrol durumu ilerleyebilir. Kararı KİMİN
        // verdiği bilinmeyen onay kabul edilmez; aksi hâlde kimse metin
        // yazmadan yalnız onay vererek metni "onaylı" yapabilirdi.
        // SESSİZ DÜŞÜRME YASAK: aktarılmayan onay BİLDİRİLİR.
        const myRank = REVIEW_RANK[normalizeReviewState(ms.review)] ?? 0;
        const inRank = REVIEW_RANK[normalizeReviewState(ts.review)] ?? 0;
        if (inRank > myRank) {
          if (decision.valid) {
            ms.review = decision.code;
            ms.reviewedBy = str(ts.reviewedBy);
            ms.reviewedAt = str(ts.reviewedAt);
            applied.push(`bölüm kontrolü güncellendi: ${ms.id}`);
          } else {
            conflicts.push({
              kind: 'approval-not-attributed',
              materialId: mm.id,
              materialName: mm.fileName || mm.id,
              segmentId: ms.id,
              mine: mt,
              theirs: tt,
              reason: decision.reason
            });
          }
        }
      }
    }
  }

  // Sorular: id ile eşleşir; cevap düzenleme sayacıyla (answerRev) çözülür.
  const myQs = new Map((merged.questions || []).map((q) => [q.id, q]));
  for (const tq of theirs.questions || []) {
    const mq = myQs.get(tq.id);
    if (!mq) {
      merged.questions.push(tq);
      applied.push(`soru eklendi: ${tq.id}`);
      continue;
    }
    const ma = mq.answer || '';
    const ta = tq.answer || '';
    if (!ta || ta === ma) continue;
    if (!ma) {
      mq.answer = ta;
      mq.answerRev = Number(tq.answerRev) || 1;
      mq.answeredBy = tq.answeredBy || '';
      applied.push(`soru cevabı dolduruldu: ${mq.id}`);
      continue;
    }
    const touchedMine = (Number(mq.answerRev) || 0) > 0;
    const touchedTheirs = (Number(tq.answerRev) || 0) > 0;
    if (!touchedMine && touchedTheirs) {
      mq.answer = ta;
      mq.answerRev = Number(tq.answerRev) || 1;
      mq.answeredBy = tq.answeredBy || mq.answeredBy;
      applied.push(`soru cevabı gelen sürümden alındı (gelen taraf düzenlemiş): ${mq.id}`);
    } else if (touchedMine && !touchedTheirs) {
      applied.push(`soru cevabı yerel sürümde korundu (yerel taraf düzenlemiş): ${mq.id}`);
    } else {
      conflicts.push({ kind: 'question-answer', questionId: mq.id, mine: ma, theirs: ta });
    }
  }

  // Onay yetkisi güvenlik ağı: bir bölüm "onaylandı" diyorsa ama kararı veren
  // (yoksa son düzenleyen) ikinci gözse (yardımcı/kontrol eden), bu onay
  // geçersizdir. Eski kayıtlarda veya yanlış seçimde oluşmuş olabilir; sessizce
  // onaylı göstermek adli belgede kabul edilemez. Durum "kontrol bekliyor"a
  // çekilir ve bildirilir.
  const teamById = new Map((merged.team || []).map((t) => [t.id, t]));
  for (const m of merged.materials || []) {
    for (const s of m.segments || []) {
      const who = s.reviewedBy || s.lastEditBy;
      const ed = who ? teamById.get(who) : null;
      if (s.review === 'approved' && ed && isSecondEyesRole(ed.role)) {
        s.review = 'pending';
        s.reviewedBy = '';
        s.reviewedAt = '';
        applied.push(`ikinci gözün onayı geçersiz sayıldı, kontrol bekliyor: ${s.id}`);
      }
    }
  }

  // Ekip: id ile birleşir (yinelenmez).
  const myTeam = new Map((merged.team || []).map((t) => [t.id, t]));
  for (const tt of theirs.team || []) {
    if (!myTeam.has(tt.id)) {
      merged.team.push(tt);
      applied.push(`ekip üyesi eklendi: ${tt.name || tt.id}`);
    }
  }

  merged.mergeLog = [
    ...(merged.mergeLog || []),
    {
      at: new Date().toISOString(),
      source: theirs.id || '',
      applied: applied.length,
      conflicts: conflicts.length
    }
  ];
  return { merged, applied, conflicts };
}

// ---- 9b. Birleştirme önizlemesi ------------------------------------------
// Kullanıcı birleştirmeden ÖNCE ne değişeceğini görmeli. Bu fonksiyon hiçbir
// şey değiştirmez; yalnız iki dosyayı karşılaştırıp özet çıkarır. Amaç:
// "sessizce üzerine yazma" yerine "ne olacağını göster, sonra uygula".

/**
 * @returns {{
 *   sameFile: boolean,
 *   mineLabel: string, theirsLabel: string,
 *   materials: {added:object[], same:object[], differ:object[]},
 *   segments: {added:number, changed:object[], reviewAdvanced:number},
 *   questions: {added:number, filled:number, conflicts:object[]},
 *   team: {added:object[]},
 *   conflicts: object[]
 * }}
 */
export function compareCases(mine, theirs) {
  const empty = {
    sameFile: false,
    mineLabel: '',
    theirsLabel: '',
    materials: { added: [], same: [], differ: [], fields: [] },
    segments: {
      added: 0,
      changed: [],
      reviewAdvanced: 0,
      // Onay aktarılamadı (kaynağı doğrulanamadı) / metin değiştiği için düştü.
      approvalsRejected: 0,
      approvalsDropped: 0,
      autoResolved: 0,
      proposals: 0
    },
    questions: { added: 0, filled: 0, conflicts: [], autoResolved: 0 },
    caseFields: { filled: [], autoResolved: [], conflicts: [] },
    team: { added: [] },
    // Serbest rapor blokları (v2.287): önizleme = birleştirme kuralı.
    blocks: { added: [], conflicts: [] },
    // Kullanıcı profilleri (v2.288): önizleme = birleştirme kuralı.
    profiles: { added: [], conflicts: [] },
    placement: { added: [] },
    // Çalışma notları (v2.356): önizleme = birleştirme kuralı.
    notebook: { added: 0, conflicts: [] },
    disks: { added: 0 },
    // Fizikî dosya teslim/iade (v2.330): önizleme = birleştirme kuralı.
    physical: { filled: 0, conflicts: [], itemsAdded: 0, docsAdded: 0, returnsAdvanced: 0 },
    // Dosya geneli kişiler (v2.205): önizleme, birleştirmenin ne yapacağını
    // göstermeli. `linked` = doldurulacak konuşmacı bağı sayısı.
    speakers: { added: [], filled: 0, linked: 0, conflicts: [] },
    conflicts: []
  };
  if (!mine || !theirs) return empty;

  const label = (c) => `${c.fileNo || '—'} · ${c.court || '—'}`;
  const out = { ...empty, mineLabel: label(mine), theirsLabel: label(theirs) };
  out.sameFile = mine.id === theirs.id;
  const newer = (theirs.updatedAt || '') > (mine.updatedAt || '');

  // Üst düzey metin alanları: önizleme, birleştirmenin gerçekte ne yapacağını
  // göstermeli. Boş alan dolar; iki dolu farklı değer, gelen daha yeniyse
  // otomatik çözülür, değilse çakışma sayılır.
  const cmpField = (group, key, labelText) => {
    const mg = group ? mine[group] || {} : mine;
    const tg = group ? theirs[group] || {} : theirs;
    const mv = mg[key] || '';
    const tv = tg[key] || '';
    if (!tv || tv === mv) return;
    const item = { field: labelText, mine: mv, theirs: tv };
    if (!mv) out.caseFields.filled.push(item);
    else if (newer) out.caseFields.autoResolved.push(item);
    else out.caseFields.conflicts.push(item);
  };
  for (const k of ['court', 'fileNo', 'subject', 'examinationSubject', 'caseDate', 'inspectionDate', 'reportType', 'status']) cmpField(null, k, k);
  for (const [g, keys] of [
    ['report', ['no', 'methodText', 'questionsNote', 'summaryIntroText', 'limitationsText', 'conclusionText', 'impartiality', 'qcBy', 'qcScope', 'qcDate']],
    ['uyapReceipt', ['at', 'docType', 'portalNo', 'fileName', 'note']],
    ['signedUdf', ['name', 'sha256', 'at', 'note']],
    ['assignment', ['scope', 'body']]
  ]) {
    for (const k of keys) cmpField(g, k, `${g}.${k}`);
  }
  // Teknik ortam (v2.222): önizleme birleştirmeyle aynı kuralı gösterir.
  {
    const mt = (mine.report || {}).tech || {};
    const tt = (theirs.report || {}).tech || {};
    for (const k of REPORT_TECH_KEYS) {
      const mv = mt[k] || '';
      const tv = tt[k] || '';
      if (!tv || tv === mv) continue;
      const item = { field: `report.tech.${k}`, mine: mv, theirs: tv };
      if (!mv) out.caseFields.filled.push(item);
      else if (newer) out.caseFields.autoResolved.push(item);
      else out.caseFields.conflicts.push(item);
    }
  }

  // Disk envanteri: yalnız YENİ kimlikler "eklenecek" sayılır.
  {
    const have = new Set((mine.disks || []).map((d) => d.id));
    out.disks.added = (theirs.disks || []).filter((d) => !have.has(d.id)).length;
  }

  // Fizikî dosya (v2.330): önizleme = birleştirme kuralı. Boş alan dolar;
  // iki dolu farklı değer çakışmadır (sessiz seçim yok). Yeni materyal/belge
  // kimlikleri "eklenecek" sayılır.
  {
    const mf = normalizePhysicalFile(mine.physicalFile);
    const tf = normalizePhysicalFile(theirs.physicalFile);
    const cmpPf = (label, mv, tv) => {
      if (!tv || tv === mv) return;
      if (!mv) out.physical.filled++;
      else out.physical.conflicts.push({ field: label, mine: mv, theirs: tv });
    };
    for (const g of ['handover', 'return']) {
      for (const k of Object.keys(mf[g] || {})) cmpPf(`${g}.${k}`, str(mf[g][k]), str(tf[g][k]));
    }
    const myItems = new Set(mf.items.map((i) => i.id));
    out.physical.itemsAdded = tf.items.filter((i) => !myItems.has(i.id)).length;
    const myDocs = new Set(mf.documents.map((d) => d.id));
    out.physical.docsAdded = tf.documents.filter((d) => !myDocs.has(d.id)).length;
    // Materyal iadesi ilerlemişse "alınacak" sayılır (birleştirme bunu yapar).
    const itemMap = new Map(mf.items.map((i) => [i.id, i]));
    out.physical.returnsAdvanced = tf.items.filter((ti) => {
      const mi = itemMap.get(ti.id);
      return mi && !mi.returned && ti.returned;
    }).length;
  }

  const mineMats = new Map((mine.materials || []).map((m) => [m.id, m]));
  // Gelen dosyanın ekibi: bir düzenlemenin kime ait olduğunu çözmek için.
  // Birleştirme (mergeCases) ile AYNI kural kullanılır; önizleme yalan söylemez.
  const theirTeam = new Map((theirs.team || []).map((t) => [t.id, t]));
  const teamKnown = theirTeam.size > 0;
  for (const tm of theirs.materials || []) {
    const mm = mineMats.get(tm.id);
    if (!mm) {
      out.materials.added.push({ id: tm.id, name: tm.fileName || tm.id, segments: (tm.segments || []).length });
      continue;
    }
    // Aynı kayıt: KAYIT DÜZEYİ alanlar (v2.94) + bölüm düzeyi karşılaştır.
    // Önizleme, birleştirmenin gerçekte ne yapacağını göstermeli; kayıt
    // düzeyi alanlar atlanırsa "değişecek kayıt yok" deyip veri değiştirirdi.
    let matDiffer = false;
    for (const f of diffMaterialFields(mm, tm)) {
      out.materials.fields.push({ materialId: mm.id, materialName: mm.fileName || mm.id, field: f.field, mine: f.mine, theirs: f.theirs });
      matDiffer = true;
    }
    const mineSegs = new Map((mm.segments || []).map((s) => [s.id, s]));
    for (const ts of tm.segments || []) {
      const ms = mineSegs.get(ts.id);
      if (!ms) {
        out.segments.added++;
        matDiffer = true;
        continue;
      }
      // Öneri metne karışmaz; ayrı sayılır ve birleştirmede taşınır.
      if (ts.proposal && (!ms.proposal || (ts.proposal.at || '') > (ms.proposal.at || ''))) {
        out.segments.proposals++;
        matDiffer = true;
      }
      // Gelen metni KİM düzenledi / kararı KİM verdi? (birleştirme ile AYNI kural)
      const tEditor = ts.lastEditBy ? theirTeam.get(ts.lastEditBy) : null;
      const tSecondEyes = !!tEditor && isSecondEyesRole(tEditor.role);
      const decision = approvalTransfer(ts, theirTeam, teamKnown);
      const myReview = normalizeReviewState(ms.review);
      const myRank = REVIEW_RANK[myReview] ?? 0;
      const inRank = REVIEW_RANK[normalizeReviewState(ts.review)] ?? 0;
      if ((ms.text || '') !== (ts.text || '')) {
        matDiffer = true;
        const touchedMine = (Number(ms.textRev) || 0) > 0;
        const touchedTheirs = (Number(ts.textRev) || 0) > 0;
        if (touchedMine === touchedTheirs) {
          // İki taraf da düzenlemiş ya da ikisi de dokunmamış: gerçek çakışma.
          // Birleştirme bu dosyadaki metni ve kontrol durumunu korur.
          out.segments.changed.push({
            materialId: mm.id,
            materialName: mm.fileName || mm.id,
            segmentId: ms.id,
            mine: ms.text || '',
            theirs: ts.text || ''
          });
        } else if (tSecondEyes && !touchedMine) {
          // İkinci göz yazmış: metne girmez, öneriye dönüşür.
          out.segments.proposals++;
        } else if (!touchedMine && touchedTheirs) {
          // Birleştirme gelen metni alır; kontrol durumu da gelen karara göre
          // yeniden yazılır. Önizleme bunu AYNI şekilde göstermeli.
          out.segments.autoResolved++;
          if (!decision.valid) {
            out.segments.approvalsRejected++;
            out.conflicts.push({
              kind: 'approval-not-attributed',
              materialId: mm.id,
              materialName: mm.fileName || mm.id,
              segmentId: ms.id,
              mine: ms.text || '',
              theirs: ts.text || '',
              reason: decision.reason
            });
          }
          const newRank = REVIEW_RANK[decision.code] ?? 0;
          if (newRank > myRank) out.segments.reviewAdvanced++;
          else if (newRank < myRank && (myReview === 'approved' || myReview === 'inaudible')) {
            out.segments.approvalsDropped++;
          }
        } else {
          // Yalnız yerel taraf düzenlemiş: metin ve kontrol durumu korunur.
          out.segments.autoResolved++;
        }
      } else if (inRank > myRank) {
        // Metin aynı: kontrol durumu ilerleyebilir. Kaynağı doğrulanamayan
        // onay ilerleme sayılmaz; kullanıcı birleştirmeden ÖNCE görsün.
        if (decision.valid) out.segments.reviewAdvanced++;
        else {
          out.segments.approvalsRejected++;
          out.conflicts.push({
            kind: 'approval-not-attributed',
            materialId: mm.id,
            materialName: mm.fileName || mm.id,
            segmentId: ms.id,
            mine: ms.text || '',
            theirs: ts.text || '',
            reason: decision.reason
          });
        }
      }
    }
    if (matDiffer) out.materials.differ.push({ id: mm.id, name: mm.fileName || mm.id });
    else out.materials.same.push({ id: mm.id, name: mm.fileName || mm.id });
  }

  const mineQs = new Map((mine.questions || []).map((q) => [q.id, q]));
  for (const tq of theirs.questions || []) {
    const mq = mineQs.get(tq.id);
    if (!mq) {
      out.questions.added++;
      continue;
    }
    const ma = mq.answer || '';
    const ta = tq.answer || '';
    if (!ta || ta === ma) continue;
    if (!ma) out.questions.filled++;
    else if (((Number(mq.answerRev) || 0) > 0) === ((Number(tq.answerRev) || 0) > 0))
      out.questions.conflicts.push({ id: mq.id, question: mq.question || '', mine: ma, theirs: ta });
    else out.questions.autoResolved++;
  }

  const mineTeam = new Set((mine.team || []).map((t) => t.id));
  for (const tt of theirs.team || []) {
    if (!mineTeam.has(tt.id)) out.team.added.push({ id: tt.id, name: tt.name || tt.id, role: tt.role });
  }

  // DOSYA GENELİ KİŞİLER (v2.205): önizleme, birleştirme ile AYNI kuralı
  // kullanmalı. Ekleme/doldurma/çakışma sayıları burada çıkar.
  // ÇALIŞMA NOTLARI (v2.356): önizleme, birleştirmenin gerçekte ne yapacağını
  // gösterir; aynı plan fonksiyonu kullanılır.
  {
    const plan = notebookMergePlan(mine.notebook, theirs.notebook);
    out.notebook.added = plan.added.length;
    out.notebook.conflicts.push(...plan.conflicts);
    for (const c of plan.conflicts) out.conflicts.push(c);
  }

  const minePersons = new Map((mine.speakers || []).map((p) => [p.id, p]));
  for (const tp of theirs.speakers || []) {
    const mp = minePersons.get(tp.id);
    if (!mp) {
      out.speakers.added.push({ id: tp.id, code: tp.code || '', label: tp.label || tp.id });
      continue;
    }
    for (const k of ['label', 'role', 'gender', 'ageRange', 'notes']) {
      const mv = str(mp[k]);
      const tv = str(tp[k]);
      const isEmpty = k === 'role' || k === 'gender' ? (v) => !v || v === 'unspecified' : (v) => !v;
      if (isEmpty(mv) && !isEmpty(tv)) out.speakers.filled++;
      else if (!isEmpty(mv) && !isEmpty(tv) && mv !== tv) {
        out.speakers.conflicts.push({
          kind: 'case-speaker',
          personId: mp.id,
          personLabel: `${mp.code || ''} ${mp.label || ''}`.trim(),
          field: k,
          mine: mv,
          theirs: tv,
          reason: 'aynı dosya geneli kişide farklı değer'
        });
      }
    }
  }
  const myMatById = new Map((mine.materials || []).map((m) => [m.id, m]));
  for (const tm of theirs.materials || []) {
    const mm = myMatById.get(tm.id);
    if (!mm) continue;
    const mySpk = new Map((mm.speakers || []).map((s) => [s.id, s]));
    for (const sp of tm.speakers || []) {
      const ms = mySpk.get(sp.id);
      if (!ms) continue;
      const mp = str(ms.personId);
      const tp = str(sp.personId);
      if (!tp) continue;
      if (!mp) out.speakers.linked++;
      else if (mp !== tp) {
        out.speakers.conflicts.push({
          kind: 'speaker-person',
          materialId: mm.id,
          materialName: mm.fileName || mm.id,
          speakerName: `${sp.code || ''} ${sp.name || sp.id}`.trim(),
          mine: mp,
          theirs: tp,
          reason: 'aynı konuşmacı iki farklı dosya geneli kişiye bağlı'
        });
      }
    }
  }

  // Serbest bloklar (v2.287): yeni blok eklenir; aynı kimlikte farklı içerik
  // çakışma olarak görünür (birleştirme sessizce ezmez).
  {
    const mineBlocks = new Map(
      normalizeReportBlocks((mine.report || {}).blocks).map((b) => [b.id, b])
    );
    for (const tb of normalizeReportBlocks((theirs.report || {}).blocks)) {
      const mb = mineBlocks.get(tb.id);
      if (!mb) out.blocks.added.push({ id: tb.id, title: tb.title || tb.id });
      else if (JSON.stringify(mb) !== JSON.stringify(tb)) {
        out.blocks.conflicts.push({
          kind: 'report-block',
          blockId: mb.id,
          field: 'blocks',
          mine: mb.title || mb.id,
          theirs: tb.title || tb.id,
          reason: 'aynı serbest bölüm kimliğinde farklı içerik'
        });
      }
    }
  }

  // Kullanıcı profilleri (v2.288): yeni profil eklenir; aynı kimlikte farklı
  // düzen çakışma olarak görünür.
  {
    const mineProfiles = new Map(
      normalizeReportProfiles((mine.report || {}).userProfiles).map((p) => [p.id, p])
    );
    for (const tp of normalizeReportProfiles((theirs.report || {}).userProfiles)) {
      const ep = mineProfiles.get(tp.id);
      if (!ep) out.profiles.added.push({ id: tp.id, name: tp.name });
      else if (JSON.stringify(ep) !== JSON.stringify(tp)) {
        out.profiles.conflicts.push({
          kind: 'report-profile',
          profileId: ep.id,
          field: 'userProfiles',
          mine: ep.name,
          theirs: tp.name,
          reason: 'aynı profil kimliğinde farklı düzen'
        });
      }
    }
  }

  // Kaynağı tanımsız onaylar döngü sırasında `out.conflicts`'e eklenir; burada
  // yeniden atama onları SİLERDİ. Bu yüzden önce toplanır, sonra birleştirilir.
  out.conflicts = [
    ...out.segments.changed,
    ...out.questions.conflicts,
    ...out.caseFields.conflicts,
    ...out.speakers.conflicts,
    ...out.blocks.conflicts,
    ...out.profiles.conflicts,
    ...out.physical.conflicts,
    ...out.conflicts
  ];
  return out;
}

function structuredCloneSafe(o) {
  if (typeof structuredClone === 'function') {
    try {
      return structuredClone(o);
    } catch (e) {}
  }
  return JSON.parse(JSON.stringify(o));
}

// ---- 10. Yardımcı çözücüler (arayüz ve rapor ortak kullanır) --------------

export function speakerLabel(material, speakerId) {
  const sp = (material?.speakers || []).find((s) => s.id === speakerId);
  return sp ? sp.label : '';
}

export function materialById(c, id) {
  return (c?.materials || []).find((m) => m.id === id) || null;
}

export function segmentById(c, materialId, segmentId) {
  const m = materialById(c, materialId);
  return (m?.segments || []).find((s) => s.id === segmentId) || null;
}

export function teamMemberById(c, id) {
  return (c?.team || []).find((t) => t.id === id) || null;
}

export function statusLabel(status) {
  return STATUS_LABEL[status] || status || '';
}

export function reviewLabel(code) {
  return REVIEW_LABEL[code] || code || '';
}

/** İpucu (tooltip) metni. Ekranı kalabalıklaştırmadan ayrıntı verir. */
export function reviewHint(code) {
  return REVIEW_HINT[code] || '';
}

/** Bu kontrol kodu bilirkişinin DİNLEYEREK verdiği onay mı? */
export function isHumanApprovedReview(code) {
  return HUMAN_APPROVED.includes(code);
}
