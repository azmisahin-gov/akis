# Rapor Bölümleri Analizi — v2.425 durumu

> **Amaç:** Raporun **çıktısını** (HTML/PDF · DOCX · UDF) mahkeme için en iyi hâle
> getirmek. Bu belge v2.426 öncesi **analiz oturumunun** ürünüdür.
>
> **Kod değişmedi.** Yalnız okuma, ölçüm ve belgeleme yapıldı.
>
> **Durum:** v2.425 · `bash tools/test.sh` → **3039 birim + 570 şema** +
> rapor/sürüm/tasarım yeşil · üç çıktı aynı metni üretir.
>
> **Güncel yapı (v2.463):** **27 kayıt** — 24 numaralı bölüm + 3 numarasız
> (kapak, içindekiler, imza). Aşağıdaki analiz o günkü 24 gövde + imza yapısına
> göre yazılmıştır; kapak ve içindekiler sonradan isteğe bağlı bölüm olarak eklendi.
>
> **İlgili belgeler:** `docs/RAPOR_BOLUMLERI_PLANI.md` (devir planı),
> `docs/METIN_ENVANTERI.md` (metin envanteri), `docs/MIMARI.md` (mimari).

---

## 0. Yönetici özeti

Rapor mimarisi sağlam: bölüm tanımı, başlık, numara, sütun ve metin **tek
kaynaktan** gelir; üç çıktı aynı veri fonksiyonlarını çağırır; veri yoksa bölüm
düşer; uydurma değer yazılmaz. Bu analizde **yeni bir mimari ihtiyacı
çıkmadı**; çıkan iş, çelişkilerin ve tekrarların temizlenmesi.

Buna karşılık mahkemenin okuyacağı metinde **beş somut çelişki** ölçüldü
(hepsi bu ortamda, gerçek üreticilerle çalıştırılarak doğrulandı):

| # | Bulgu | Nerede | Etki |
|---|---|---|---|
| 1 | Vaka "İade edildi" derken materyal satırı "İade edilmedi" ve "1 İADE EDİLMEDİ" yazar; aynı UYARI **iki kez** basılır | `handoverRecord` | Tutanak kendi içinde çelişir |
| 2 | Deşifrede `S1` görünürken "Konuşmacı etiketi girilmemiştir." yazar | `s5` + `speakers` | Kod var, etiket yok iddiası |
| 3 | 0 bayt/bozuk kayıt "henüz deşifre metni oluşturulmamıştır" ile geçer | `s5` | Teknik arıza, eksik iş gibi görünür |
| 4 | Cevapsız soru "… henüz girilmemiştir" + "Dayanak: Belirtilmemiş" basar | `answers` | Son rapora taslak cümlesi girer |
| 5 | Veri yokken "kayıt girilmemiştir / kayıt yok" diyerek bölüm yine çizilir | `handoverRecord`, `fileInventory`, `custodyLog` | "Boş bölüm çizilmez" kuralıyla çelişki |

Ayrıca **tekrar** üreten üç yer var: `s3` ↔ `packagingRecord` (zarf açma),
`s5` ↔ `readingText` (aynı cümle iki kez), `limits` ↔ `embeddedInfo` (aynı
metadata satırı). Ve üç çıktı arasında **birebir aynı olmayan** en az bir satır
bulundu: kayıt başlığındaki ayırıcılar (`·` / dikey çizgi / farklı boşluk).

---

## 1. Ölçüm yöntemi

1. **Kod okuması:** `assets/app.js` (26.447 satır) içindeki üç üretici —
   `renderReport()` (HTML), `docxXml()` (DOCX), `udfDocument()` (UDF) — ve
   bölüm veri fonksiyonları satır satır okundu. `assets/schema.js` bölüm/sütun
   tanımları incelendi.
2. **Gerçek üreticiyle ölçüm:** `tools/rapor-tutarlilik-testi.mjs` ile aynı
   yöntem (app.js sahte DOM içinde, gerçek `schema.js` ile) kullanılarak dört
   senaryo çalıştırıldı ve **üretilen rapor metni** okundu:
   - boş dosya (kayıt yok, künye dolu),
   - zengin dosya (kayıt + segment + konuşmacı + fizikî dosya + soru + metadata),
   - düzey/konuşmacı süresi/bütünlük/teknik bölümleri açık dosya,
   - 0 bayt kayıt + cevapsız soru.
3. **Test envanteri:** `tools/rapor-tutarlilik-testi.mjs` (62 senaryo bloğu),
   `tools/birim-testleri.mjs`, `tools/sema-testi.mjs`, `tools/tasarim-testi.mjs`,
   `tools/surum-testi.mjs` hangi davranışı koruduğu çıkarıldı.
4. **Tam test koşumu:** `bash tools/test.sh` → yeşil (başlangıç durumu).

> Ölçüm komutları geçicidir ve depoya girmedi; bu belgedeki her "ölçüldü"
> ifadesi yukarıdaki senaryolardan birine dayanır.

---

## 2. Bölümlerin hepsi için geçerli ortak mimari

### 2.1 Üç çıktı, üç **elle yazılmış** üretici

Aynı bölüm üç yerde ayrı ayrı kurulur:

| Çıktı | Üretici | Yer |
|---|---|---|
| HTML önizleme | `renderReport()` → `body{}` | `app.js` ~19015-19315 |
| DOCX | `docxXml()` → `blocks{}` | `app.js` ~19620-19955 |
| UDF | `udfDocument()` → `blocks{}` | `app.js` ~20400-20660 |

**Metin** tek kaynaktan gelir (`REPORT_TEXT`, `defaultTextFor()`), **veri** tek
kaynaktan gelir (`originRows()`, `integrityRows()`…), ama **sıra, ayırıcı ve
etiket kopyası** üç yerde ayrı yazılmıştır. Sonuç: içerik eşitliği testle
korunuyor, biçim eşitliği korunmuyor.

**Ölçülen sapma:** `s5` kayıt başlık satırı

- HTML: `Süre: 00:01:05 · Biçim: WAV · Deşifre bölümü: 1`
- DOCX: `Süre: …  |  Biçim: …  |  …`
- UDF: `Süre: …   |   Biçim: …   |   …`

Aynı bilgi, farklı metin. `rapor-tutarlilik-testi` bu satırı karşılaştırmıyor.

**Ölçülen sapma 2:** DOCX imza bloğu adı `'BİLİRKİŞİ'` **literal** yazar
(`REPORT_TEXT.defaultExpert` kullanılmaz). Bugün metin aynı; yarın varsayılan
değişirse DOCX ayrışır.

### 2.2 Tek metin kaynağı, **iki başlık kaynağı**

Sütun başlıkları iki yerde durur:

- `REPORT_TEXT.*Headers` (üreticilere "fallback" olarak geçer),
- `REPORT_COLUMN_LABELS` (asıl gösterilen; `reportTableColumns` önce bunu okur).

Bugün değerler aynı; eşitliği koruyan bir test yok. `tasarim-testi.mjs` yalnız
`inventoryHeaders` için **sabit metin** arıyor (yani kopyayı test de
sabitliyor). Yeni bölümde iki listeyi birlikte güncellemeyi unutmak sessiz
sapma üretir.

### 2.3 Bölüm açma/kapatma, arşiv, sıra, numara

- `REPORT_SECTION_DEFS` (şema) → anahtar, grup, varsayılan açık/kapalı, başlık.
- `case.report.sections[key]` → kullanıcı aç/kapa; yoksa `def` uygulanır.
- `case.report.archived[key]` → arşiv; **hiçbir koşulda** çizilmez.
- `case.report.layout.order/parent` → sıra ve (kullanılmayan) hiyerarşi.
- Numara **çizilen** bölümlere göre türetilir (`reportNumberMap`), boşluk kalmaz.
- `REPORT_PAGE_BREAK_KEYS = {'s5','s6'}` → yalnız bu ikisi yeni sayfadan başlar.

`DEFAULT_ARCHIVED_SECTIONS` 10 bölümü "çekirdek rapor" dışında bırakır
(`embeddedInfo`, `acquisition`, `integrity`, `speakerDurations`, `levels`,
`tech`, `handoverRecord`, `custodyLog`, `notationKey`, `legalBasis`).

### 2.4 Sütun seçimi ve genişlik

- `REPORT_COLUMN_TABLES` → tablo başına sütun anahtarları (16 tablo).
- `REPORT_COLUMN_LOCKED` → yalnız `segments.time` ve `segments.text` kilitli.
- `REPORT_COLUMN_WEIGHTS` → **tek genişlik modeli** (1000 birim); HTML yüzdeye,
  DOCX twip'e, UDF `columnSpans`a ölçekler.
- Kapatılan sütun üç çıktıda da basılmaz; tümü kapalıysa `noColumns` yazar.

### 2.5 "Boş bölüm çizilmez" kuralı — bugünkü gerçek

`reportBlockRenders()` bazı bölümleri veriye bağlar (`embeddedInfo`,
`packagingRecord`, `acquisition`, `answers`, `integrity`, `levels`,
`readingText`, `speakerDurations`), **kayıt bölümlerini bağlamaz**:

| Bölüm | Veri yokken |
|---|---|
| `handoverRecord` | Yine çizilir: "Fizikî dosya teslim ve iade kaydı girilmemiştir…" |
| `fileInventory` | Yine çizilir: "Teknik envanter kaydı yok." |
| `custodyLog` | Yine çizilir: "Kayıtlı işlem günlüğü yok." |
| `notationKey` / `legalBasis` | Yine çizilir (sabit metin — bu doğru) |

Ölçüm (boş dosya): raporda **14 bölüm** basıldı; bunların 3'ü "veri yok"
cümlesiyle.

### 2.6 Özelleştirme yüzeyi: dosya içi ≠ tarayıcı geneli

| Ne | Nerede saklanır | Kapsam |
|---|---|---|
| Bölüm başlığı, sıra, aç/kapa, arşiv | `case.report.*` | **Dosyaya özel** |
| Sütun görünürlüğü + sütun başlığı | `case.report.columns/labels` | **Dosyaya özel** |
| `methodText`, `limitationsText`, `conclusionText` | `case.*` | **Dosyaya özel** |
| `annexLegalText`, `integrityNote`, `levelIntro`, `embeddedIntro`, `deliveryCheckNote` | `localStorage` (`akis.defaults`) | **Tarayıcı geneli** |
| Serbest metinler (`methodText` vb. için kayıtlı metinler) | `localStorage` (`akis.textLibrary`) | **Tarayıcı geneli** |

Sonuç: "Hukuki ve yöntemsel dayanaklar" gibi bir metin **dosyaya özel**
yazılamıyor; bir dosyada değiştirmek bütün dosyaları değiştirir. Bu bilinçli
olabilir (v2.342 "varsayılan dosyaya yazılmaz" kuralı) ama bölüm bazlı
özelleştirme beklentisiyle çelişiyor.

---

## 3. Bölüm bölüm analiz

Aşağıda her bölüm 10 soruyla incelenir. "Ölçüldü" = bu oturumda üretici
çalıştırılarak görüldü.

### 1 · `s1` — Görevlendirme, incelemenin konusu ve sınırları

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Mahkemenin dosyayı, tarafları ve görev sınırını tek bakışta tanıması. |
| 2 | Veri | `reportIdentityRows` (mahkeme, dosya no, taraf+vekil; rol adları `REPORT_TYPES[t].roles`) + `assignmentSectionParts` (`assignmentLeadText` ← tarih+mahkeme, `assignmentScope`, `examinationSubject`). Tek kaynak: evet. |
| 3 | Bugünkü çıktı | Üç çıktıda aynı: 2 sütunlu kimlik tablosu + 1–3 paragraf. Boşsa `defaultScope`. |
| 4 | Boş/eksik | Boş alan satırı **hiç basılmaz** (sessiz). Eksik künye uyarısı yalnız araç çubuğunda (`warnMissingFields`); bölümde iz yok. Ölçüldü: `defendant` boşsa tabloda DAVALI satırı yok. |
| 5 | Özelleştirme | Başlık ✓ · sıra ✓ · kapatma ✓ · metin ✗ (lead cümlesi otomatik). Sütun seçimi yok (2 sütun sabit). |
| 6 | Otomasyon | Lead cümlesi + kimlik tablosu tamamen veriden; kapsam/konu uzman yazısı. |
| 7 | Tablo/tasarım | `cover-fields`; DOCX 3400/5600 twip; uzun unvan sarar; 2 sütun dar ekranda okunur. |
| 8 | Mahkeme dili | Rol adları rapor türüne göre (DAVACI/DAVALI, MÜŞTEKİ/SANIK, ALACAKLI/BORÇLU); tarih `01.01.2026`. |
| 9 | Test | Tutarlılık Senaryo 20 (birleşik künye), 55 (dava konusu ≠ inceleme konusu), 69 (belge kimliği). |
| 10 | Kabul | Zorunlu künye alanı boşsa bölüm içinde **tek satır uyarı** görünür ve üç çıktı aynı satırı basar. |

### 2 · `s2` — Bilirkişinin cevaplaması gereken sorular

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Soruların **değiştirilmeden** aktarıldığını göstermek. |
| 2 | Veri | `c.questions[].question`; yoksa `questionsFallbackText(c)`. |
| 3 | Bugünkü çıktı | HTML `<ol>`, DOCX/UDF numaralı paragraf; metin aynı. |
| 4 | Boş/eksik | Soru yoksa tek cümle fallback. **Merci türüne göre değil:** `REPORT_TYPES[*].questionSource` tanımlı ama hiçbir yerde kullanılmıyor; `questionsFallbackText` içinde `spec` ölü değişken. Ölçüldü: savcılık türünde de "Görevlendirme yazısında…". |
| 5 | Özelleştirme | Başlık ✓ · sıra ✓ · kapatma ✓ · fallback metni ✗. |
| 6 | Otomasyon | Soru metni kullanıcıdan; fallback otomatik. |
| 7 | Tasarım | Liste; uzun soru sarar; DOCX'te her soru `keep` (sayfa ortasında bölünmez). |
| 8 | Mahkeme dili | "Görevlendirme yazısı" icra müdürlüğünde de kullanılıyor; `questionSource` ile tür-farkında cümle mümkün. |
| 9 | Test | Senaryo 2 ("bölüm 2 soru fallback"). |
| 10 | Kabul | Fallback cümlesi rapor türünün merci adını taşır (Mahkemece / Cumhuriyet Başsavcılığınca / İcra Müdürlüğünce) ve üç çıktıda aynıdır. |

### 3 · `s3` — Gözlemlenmesi istenen maddi unsurlar

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | "Ne teslim alındı?" — fizikî materyal + dijital ortam tek ağaçta. |
| 2 | Veri | `materialSummaryLines` ← `physicalFile` (zarf açma, teslim, materyal, iade) + `case.disks`; `physicalItems` sütunları `show()` ile süzülür. |
| 3 | Bugünkü çıktı | `<pre>` metin ağacı; DOCX/UDF ayrı paragraflar. Satırlar aynı; HTML mono font + `pre-wrap`, DOCX/UDF orantılı font (girinti hizası gözle farklı). |
| 4 | Boş/eksik | Fizikî kayıt yoksa `materialTreeEmpty`; **ama giriş cümlesi "aşağıdadır" der** (hafif çelişki). 80 satırda kesilir + `materialTreeTruncated` ("tam liste delil paketinde"). |
| 5 | Özelleştirme | Başlık ✓ · sıra ✓ · kapatma ✓ · `physicalItems` sütunları ✓ · giriş metni ✗. |
| 6 | Otomasyon | Tamamı kayıtlı veriden; uydurma satır yok. |
| 7 | Tasarım | `white-space: pre-wrap` + `overflow-wrap:anywhere` → kırpma yok (ölçüldü). |
| 8 | Mahkeme dili | "Zarf açma/sayım · tarih · açan · tanık" satırı **packagingRecord ile aynı bilgiyi** taşır (ölçüldü: aynı tarih/açan/tanık iki bölümde). |
| 9 | Test | Senaryo 70 (maddi unsurlar ağacı + zarf açma). |
| 10 | Kabul | Açma bilgisi `s3`'te tekrar etmez (paketleme bölümüne atıf); ağaç kesilirse not görünür; üç çıktı aynı satırları basar. |

### 4 · `s4` — İnceleme yöntemi, bilimsel ve teknik dayanaklar

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Yöntemin ve dayanağın uzman ağzından, denetlenebilir biçimde yazılması. |
| 2 | Veri | `c.methodText` → yoksa `defaultTextFor('methodText')` = `DEFAULT_METHOD` (3 paragraf). |
| 3 | Bugünkü çıktı | `narrativeParagraphs` bölmesi üç çıktıda aynı (HTML `<p>`, DOCX/UDF ayrı paragraf). |
| 4 | Boş/eksik | Metin boşsa varsayılan basılır; "VARSAYILAN METİN" rozeti yalnız düzenleyicide. |
| 5 | Özelleştirme | **Dosya içi** metin ✓ · global varsayılan ✓ · "Taslak oluştur" ✓ · kayıtlı metinler ✓. |
| 6 | Otomasyon | Taslak = etkin varsayılan (ölçümden türetilmiyor). Başlık "bilimsel ve teknik dayanaklar" der ama **ayrı dayanak paragrafı yok**; 3. paragraf SHA-256'dan söz eder. |
| 7 | Tasarım | Düz paragraf; sayfa kırılması serbest (`keepLines` yok). |
| 8 | Mahkeme dili | "tarafımca" anlatımı; jargon temizlenmiş (v2.347). Mevzuat/standart künyesi yok (doğru). |
| 9 | Test | Senaryo 52 (dürüst sınırlar), 72 (otomatik anlatım). |
| 10 | Kabul | Başlık üç parçayı karşılar (yöntem · bilimsel dayanak · teknik dayanak); her paragraf üç çıktıda aynıdır; künye uydurulmaz. |

### 5 · `origin` — Kayıt kökeni ve teslim zinciri

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Kaydın nereden, kimden, ne zaman geldiğini **beyan/gözlem ayrımıyla** göstermek. |
| 2 | Veri | `originRows` (8 sütun) + `originFileTimeRows` (4 sütun, ayrı alt tablo). |
| 3 | Bugünkü çıktı | İki tablo + iki not; üç çıktıda aynı. |
| 4 | Boş/eksik | Kayıt yoksa `noMaterials`; hücreler `—`; cihaz/tarih `bilinmiyor`. **Bilinmeyen ortam kodu ham basılır:** etiket sözlüğünde karşılığı yoksa kodun kendisi yazılır. |
| 5 | Özelleştirme | 8 sütun tek tek ✓ · başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Tamamı kayıtlı alan + beyan. |
| 7 | Tasarım | 8 sütun dar (ağırlık 9–12); uzun yer adı sarar; dosya zamanı ayrı tabloda (iyi). |
| 8 | Mahkeme dili | "(beyan)" etiketleri; "dosya zamanı kayıt zamanı değildir" notu — güçlü ve doğru. |
| 9 | Test | Senaryo 8 (köken tablosu), 74 (gizlilik/takma ad). |
| 10 | Kabul | Bilinmeyen ortam kodu raporda ham kod olarak görünmez (`—`/`bilinmiyor`); beyan/gözlem ayrımı üç çıktıda aynı. |

### 6 · `packagingRecord` — Zarf/ambalaj açma, kapatma, mühürleme

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Ambalajın açılıp kapatıldığını, **eski ve yeni mührü** belgelemek. |
| 2 | Veri | `packagingRootRows` (9 satır) + `packagingItemRows` (9 sütun); kapı `hasPackagingRecord`. |
| 3 | Bugünkü çıktı | Kök tablo + materyal tablosu + not; üç çıktıda aynı. |
| 4 | Boş/eksik | Veri yoksa **hiç çizilmez** (doğru). Yalnız açma varsa kapatma satırları sessizce yok. |
| 5 | Özelleştirme | 9 sütun ✓ · başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Tamamı veriden. |
| 7 | Tasarım | 9 sütun en geniş tablo; dar ekranda yatay kaydırma (HTML) — kontrol edilmeli. |
| 8 | Mahkeme dili | "Yeni mühür eski mührün yerine geçer; ikisi de kayıtta korunur" notu açık. |
| 9 | Test | Senaryo 14b, 67. |
| 10 | Kabul | Açma/kapatma bilgisi **yalnız** bu bölümde yazar; veri yoksa bölüm çizilmez. |

### 7 · `embeddedInfo` — Dosyaya gömülü bilgiler

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Dosyanın kendi etiketini **beyan** olarak göstermek, kanıt saymadan. |
| 2 | Veri | `m.origin.embedded` → `embeddedRows`; kapı `report.includeEmbedded` (varsayılan **açık**). |
| 3 | Bugünkü çıktı | 6 sütun; kapalıysa hiç çizilmez; "beyan" vurgusu intro + sütun başlıklarında. |
| 4 | Boş/eksik | Etiket yoksa satır yok → bölüm düşer; iskelette "veri yok" rozeti nedeni söyler. |
| 5 | Özelleştirme | 6 sütun ✓ · intro global varsayılan ✓ · başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Tamamı okunan etiketten. |
| 7 | Tasarım | 6 sütun; tarih hücreleri kısa; kaynak sütunu 14 ağırlık. |
| 8 | Mahkeme dili | **Etiket hatası:** `releaseAt` alanı "SÜRÜM (beyan)" başlığıyla basılıyor; oysa alan ID3 `TDRL`/`TOR`/`©day` → **yayın tarihi**, sürüm değil. |
| 9 | Test | Senaryo 16. |
| 10 | Kabul | Sütun başlığı okunan alanın anlamını doğru söyler (tarih ↔ sürüm karışmaz); etiket beyana otomatik yazılmaz. |

### 8 · `acquisition` — Delil edinme ve doğrulama

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Delilin hangi ortamdan, hangi araçla, hangi doğrulamayla alındığını göstermek. |
| 2 | Veri | `m.origin.acquisition` → `acquisitionRows` (9 sütun); yalnız delil paketinden gelen kayıtlar. |
| 3 | Bugünkü çıktı | 9 sütun + intro; üç çıktıda aynı. |
| 4 | Boş/eksik | Paket yoksa satır yok → bölüm çizilmez. "Doğrulandı" yalnız özet tutuyorsa (`verifyHashState`). |
| 5 | Özelleştirme | 9 sütun ✓ · başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Tamamı `delil.json`/`disk.json` beyanı; cihaz okunmaz. |
| 7 | Tasarım | 9 sütun; "YÖNTEM" ve "ARAÇ" 8 ağırlık → "write-blocker: evet · salt-okunur" 3 satıra bölünebilir; ağırlık gözden geçirilmeli. |
| 8 | Mahkeme dili | Sürücü harfi yazılmaz (kanıt kimliği değil); "Doğrulanamadı" dürüst. |
| 9 | Test | Senaryo 14, 67. |
| 10 | Kabul | Özet tutmuyorsa "Doğrulandı" hiçbir çıktıda görünmez; sürücü harfi basılmaz. |

### 9 · `integrity` — Orijinalin korunması ve bütünlük kaydı

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Orijinalin korunduğunu, özetlerin ve günlük zincirinin durumunu göstermek. |
| 2 | Veri | `integrityRows` (her materyal: SHA-256, doğrulama, zincir). |
| 3 | Bugünkü çıktı | 4 sütun; varsayılan **kapalı** (`def:false`); açılınca her materyal satır. |
| 4 | Boş/eksik | Materyal yoksa bölüm düşer; özet yoksa "hesaplanmadı", doğrulanmadıysa "Doğrulanmadı" — uydurma yok. |
| 5 | Özelleştirme | 4 sütun ✓ · not metni global varsayılan ✓ · başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Tamamı hesaplanmış/kayıtlı değerden. |
| 7 | Tasarım | SHA-256 64 karakter; HTML `paper-hash`, DOCX/UDF hücrede satır kırma (yalnız hex için ZWSP). |
| 8 | Mahkeme dili | Zincir durumları Türkçe; `ZİNCİR KIRIK` büyük harf (uyarı). **`acquisition` ile aynı doğrulama iki bölümde:** biri "PAKET DOĞRULAMASI", öteki "DOĞRULAMA" — aynı şey mi, ayrı mı, netleştirilmeli. |
| 9 | Test | Senaryo 30. |
| 10 | Kabul | Bütünlük iddiası yalnız ölçülmüş özete dayanır; iki bölüm aynı doğrulama için çelişkili durum yazmaz. |

### 10 · `s5` — Kayıt bazında bulgular ve deşifre

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Her kaydın zaman damgalı deşifresini **kanıt** olarak sunmak. |
| 2 | Veri | `materials` → `segments`; `segSpeakerCells`, `reviewTableText`, `segObsText`; `materialSpeakerRows`; `reviewSummaryText`. |
| 3 | Bugünkü çıktı | Kayıt başlığı + "Süre/Biçim/bölüm" satırı + konuşmacı tablosu + deşifre tablosu. **Ayırıcı üç çıktıda farklı:** HTML `·`, DOCX ve UDF dikey çizgi (pipe) — boşluk sayısı da farklı (ölçüldü). |
| 4 | Boş/eksik | Segment yoksa `noTranscript`. **0 bayt/bozuk dosya ayrılmıyor:** ölçüldü → "Süre: Bilinmiyor · Biçim: WAV · Deşifre bölümü: 0" + "henüz deşifre metni oluşturulmamıştır". 0 bayt bilgisi yalnız `limits` içinde geçiyor. |
| 5 | Özelleştirme | `segments` 6 sütun (zaman+metin kilitli) ✓ · `materialSpeakers` 6 sütun ✓ · başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Tablo tamamen veriden; kontrol özeti sayılardan. |
| 7 | Tasarım | HTML'de kayıtlar arası sayfa kırılması yok; DOCX'te her kayıt yeni sayfadan (v2.385) → sayfa sayısı farklı, **metin aynı**. Uzun metin sütunu 42 ağırlık. |
| 8 | Mahkeme dili | "Deşifre bölümü" sayısı; kontrol durumu kısa metin ("Onaylandı", "Anlaşılmadı"). |
| 9 | Test | Senaryo 1, 25, 28, 62, 63, 74. |
| 10 | Kabul | Kayıt başlık satırı üç çıktıda **birebir** aynı; 0 bayt kayıt "ses çözümlenemedi (dosya boş/bozuk)" der. |

### 11 · `readingText` — Okuma metni

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Deşifreyi akıcı metin olarak okutmak (jüri/mahkeme için). |
| 2 | Veri | `readingGroupsFor` ← `paragraphGroups(segments)`. |
| 3 | Bugünkü çıktı | Kayıt başlığı + konuşmacı satırı + grup başlığı + metin. Varsayılan **açık** (`def:true`). |
| 4 | Boş/eksik | Grup yoksa bölüm düşer; metin yoksa "(metin yok)". Konuşmacı bağı yoksa "Konuşmacı belirtilmedi" (ölçüldü) — deşifrede `S1` varken. |
| 5 | Özelleştirme | Başlık/sıra/kapatma ✓ · giriş metni global ✓. |
| 6 | Otomasyon | Tamamı segmentlerden. |
| 7 | Tasarım | Paragraf; uzun metin sarar; sayfa kırılması serbest. |
| 8 | Mahkeme dili | **`s5` ile aynı cümleleri tekrar basar** (ölçüldü: aynı segment metni iki bölümde). Plan "tekrar değil" diyor. |
| 9 | Test | Senaryo 12, 61. |
| 10 | Kabul | Okuma metni açıkken aynı cümle raporda iki kez geçmez; varsayılan durumu kullanıcı kararına bağlanır. |

### 12 · `speakers` — Konuşmacılar

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Kimin konuştuğunu, hangi kodla, hangi kayıtta gösterildiğini **beyan** etmek. |
| 2 | Veri | `speakerReportRows` ← `speakerGroups` (S/K, kişi bağları, perde, notlar); `speakerRecordLegend`, `speakerNotes`, `speakerCodeConflictText`, `speakerMethodNoteText`. |
| 3 | Bugünkü çıktı | 8 sütun + S/K notu + çakışma uyarısı + notlar + dipnot + yöntem notu. |
| 4 | Boş/eksik | Grup yoksa "Konuşmacı etiketi girilmemiştir." — **ama** segmentte `speaker` doluysa deşifre tablosunda `S1` görünür (ölçüldü). Bağ `speakerId` veya **ad** ile kurulur; kodla kurulmaz. Aynı raporda "etiket yok" + "S1" çelişir. |
| 5 | Özelleştirme | 8 sütun ✓ · başlık/sıra/kapatma ✓ · metinler sabit. |
| 6 | Otomasyon | Tamamı veriden; kimlik tespiti yok (doğru). |
| 7 | Tasarım | 8 sütun; "BÖLÜM / NOT" 18 ağırlık; uzun not tablo dışına alınmış (iyi). |
| 8 | Mahkeme dili | S/K ayrımı tek paragrafta; rol ve cinsiyet etiketleri sözlükten — **sözlükte olmayan kod ham basılır** (`SPEAKER_GENDER_LABEL` yedeği). |
| 9 | Test | Senaryo 13, 31, 32, 34, 36. |
| 10 | Kabul | Deşifrede konuşmacı adı geçiyorsa "Konuşmacı etiketi girilmemiştir" basılmaz; yerine "bağlanmamış konuşmacı" uyarısı yazar. |

### 13 · `speakerDurations` — Konuşmacı süreleri

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Konuşmacı başına toplam süre ve duyulma aralığı. |
| 2 | Veri | `speakerDurationReportRows` ← `speakerDurationRows`. |
| 3 | Bugünkü çıktı | 6 sütun + efsane + dipnot; grup yoksa bölüm düşer. |
| 4 | Boş/eksik | Süre ölçülmemişse `—`; dipnot bunu söyler. |
| 5 | Özelleştirme | 6 sütun ✓. |
| 6 | Otomasyon | Tamamı bölüm zamanlarından. |
| 7 | Tasarım | Süre `dk:sn`; ilk–son `ss.ddd`; uzun aralık sütunu 20 ağırlık. |
| 8 | Mahkeme dili | Birim açık; "ölçülmeyen değer —" kuralı yazılı. |
| 9 | Test | Senaryo 33. |
| 10 | Kabul | Süre/aralık yalnız ölçülmüş bölümlerden gelir; ölçüm yoksa satır `—`. |

### 14 · `levels` — Ses seviyesi ve kırpılma ölçümü

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Düzey/kırpılma durumunu dBFS ölçeğinde, SPL iddiası olmadan göstermek. |
| 2 | Veri | `levelRowsForCase` — yalnız `levels.ok && schema === LEVELS_SCHEMA (3)`. |
| 3 | Bugünkü çıktı | 7 sütun; ölçüm yoksa bölüm düşer. Eski şema sessizce atılır (yeniden ölçülür) — tasarım gereği. |
| 4 | Boş/eksik | Gürültü tabanı ölçülemezse "ölçülemedi"; tepe/kırpılma kanalı yalnız stereo kayıtta yazılır. |
| 5 | Özelleştirme | 7 sütun ✓ · giriş metni global ✓. |
| 6 | Otomasyon | Tamamı ölçümden. |
| 7 | Tasarım | 7 sütun; "EK ÖLÇÜMLER" 14 ağırlık, uzun metin sarar. |
| 8 | Mahkeme dili | dBFS/dB SPL ayrımı intro'da; sayı biçimi Türkçe (ölçüldü: `-1,2`, `%0,120`). |
| 9 | Test | Senaryo 9. |
| 10 | Kabul | Şema uyuşmayan kayıt tabloya girmez; "SPL" iddiası hiçbir çıktıda yok. |

### 15 · `answers` — Görevlendirme sorularına cevaplar

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Her soruya, dayanağıyla cevap vermek. |
| 2 | Veri | `questions` (question, answer, basisNote, evidence[]); `questionBasisText`. |
| 3 | Bugünkü çıktı | Başlık numarası `map.answers` (ör. 11.1) + cevap + "Dayanak". |
| 4 | Boş/eksik | Cevap yoksa **şablon cümlesi** ("Bu soruya ilişkin teknik cevap henüz girilmemiştir.") + "Dayanak: Belirtilmemiş" (ölçüldü). Son raporda "henüz" ifadesi yanlış izlenim verir; cevapsızlığın **nedeni** yazılmıyor. |
| 5 | Özelleştirme | Başlık/sıra/kapatma ✓ · cevap metni panelden ✓ · intro sabit. |
| 6 | Otomasyon | Dayanak otomatik (kayıt + zaman + alıntı + kontrol durumu). |
| 7 | Tasarım | Her soru h4 + paragraf; uzun cevap sarar. |
| 8 | Mahkeme dili | "Dayanak" alanı; "Belirtilmemiş" yerine gerekçe gerekir. |
| 9 | Test | Senaryo 30, 35. |
| 10 | Kabul | Cevapsız soru "cevap girilmedi" + gerekçe olarak görünür; "henüz" ifadesi son raporda kullanılmaz. |

### 16 · `limits` — Anlaşılabilirlik ve teknik sınırlılıklar

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Gerçekten karşılaşılan sınırlılıkları **ölçüyle** yazmak. |
| 2 | Veri | `c.limitationsText` + `limitsMeasuredLines(narrativeFacts)`. |
| 3 | Bugünkü çıktı | Intro + serbest paragraf + "Bölüm işaretlerinden ölçülen:" listesi. |
| 4 | Boş/eksik | İşaret yoksa liste yok; serbest metin boşsa varsayılan genel cümle ("sınırlılık yok" demiyor). |
| 5 | Özelleştirme | Dosya içi metin ✓ · global varsayılan ✓ · taslak ✓. |
| 6 | Otomasyon | Liste tamamen ölçümden; metin uzman. |
| 7 | Tasarım | Madde listesi; HTML `<ul>`, DOCX/UDF "•". |
| 8 | Mahkeme dili | Gömülü metadata satırı `embeddedInfo` ile çapraz ("rapora dahil edilmedi") — bilinçli atıf mı, tekrar mı, netleştirilmeli. |
| 9 | Test | Senaryo 72. |
| 10 | Kabul | Her satır sayılabilir bir ölçüme dayanır; ölçüm yoksa satır yok; "sınırlılık yok" ancak açıkça yazılır. |

### 17 · `s6` — Gerekçeli sonuç

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Uzmanın gerekçeli kanaati. |
| 2 | Veri | `c.conclusionText` → yoksa `defaultConclusion`. |
| 3 | Bugünkü çıktı | Düz paragraf; "Taslak oluştur" yalnız **sayı** üretir, kanaat üretmez. |
| 4 | Boş/eksik | Varsayılan cümle basılır ("… tarafımca yazılır") → sonuç bölümü kanaat yerine şablon taşır. Hazırlık denetimi `conclusion` maddesini "expert" olarak işaretler. |
| 5 | Özelleştirme | Dosya içi ✓ · global ✓ · kayıtlı metin ✓. |
| 6 | Otomasyon | Yalnız sayısal taslak; kanaat uzman. |
| 7 | Tasarım | Paragraf; `s6` yeni sayfadan başlar. |
| 8 | Mahkeme dili | "tarafımca" anlatımı; hukuki görüş yok. |
| 9 | Test | Senaryo 52, 72. |
| 10 | Kabul | Sonuç metni boşsa rapor bunu açıkça söyler; uygulama kanaat üretmez. |

### 18 · `tech` — Teknik özellikler ve inceleme ortamı

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | İnceleme ortamını (iş istasyonu, yazılım, donanım) beyan etmek. |
| 2 | Veri | `c.report.tech` 7 alan (`REPORT_TECH_KEYS` / `REPORT_TECH_LABELS`). |
| 3 | Bugünkü çıktı | 2 sütunlu tablo; varsayılan **kapalı**. |
| 4 | Boş/eksik | Alan boşsa `—`; tümü boşsa tablo yerine `techEmpty` cümlesi. |
| 5 | Özelleştirme | Alanlar panelden ✓ · başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Yok (elle beyan). |
| 7 | Tasarım | 2 sütun; uzun yazılım adı sarar. |
| 8 | Mahkeme dili | "beyan" vurgusu; "aracın dosyayı açması doğrulama değildir" notu. |
| 9 | Test | Senaryo 19. |
| 10 | Kabul | Boş alan `—` basılır; bölüm kapalıyken üç çıktıda da yoktur. |

### 19 · `handoverRecord` — Materyal teslim ve iade tutanağı

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Fizikî dosya/materyalin teslim ve iadesini tutanaklaştırmak. |
| 2 | Veri | `physicalAnnexBlock` (teslim/materyal/iade tabloları) veya tutanak kipi (`__tutanakKind`). |
| 3 | Bugünkü çıktı | 3 tablo + notlar; ayrıca **ayrı tutanak belgesi** üretilebiliyor (teslim / açma / iade). |
| 4 | Boş/eksik | **Veri yoksa da çizilir** ("… kaydı girilmemiştir") — ölçüldü. **İade çelişkisi:** vaka düzeyinde iade edildiği hâlde materyal satırı "İade edilmedi", özet "1 İADE EDİLMEDİ" (ölçüldü). Aynı UYARI **iki kez** basılıyor (ölçüldü). |
| 5 | Özelleştirme | `physicalItems` 8 sütun ✓ · başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Tamamı kayıttan. |
| 7 | Tasarım | Konu/kayıt 2 sütunlu tablolar + 8 sütun materyal tablosu; sayfa kırılması uzun. |
| 8 | Mahkeme dili | "İade edilmedi" ile "İADE EDİLMEDİ" büyük harf uyarısı çelişince güven sarsılır. |
| 9 | Test | Senaryo 46, 47, 67. |
| 10 | Kabul | Vaka düzeyinde iade varsa materyal satırı çelişkili "iade edilmedi" demez; uyarı bir kez yazar; veri yoksa bölüm çizilmez. |

### 20 · `fileInventory` — Dosya teknik envanteri

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Tüm dosyaların (ses + ses dışı) teknik envanteri. |
| 2 | Veri | `caseInventoryTreeLines` (dizin ağacı) + `inventory` tablosu (7 sütun). |
| 3 | Bugünkü çıktı | Ağaç + tablo + not; üç çıktıda aynı. |
| 4 | Boş/eksik | Envanter yoksa "Teknik envanter kaydı yok." (ölçüldü) → boş bölüm yine çizilir; ağaç yoksa nedeni yazılır. |
| 5 | Özelleştirme | 7 sütun ✓ (SHA-256 kapatılabilir) · başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Tamamı dosya konteynerinden. |
| 7 | Tasarım | SHA-256 28 ağırlık; ağaç 80 satır; video varsa "yalnız ses" notu. |
| 8 | Mahkeme dili | "Bu bilgiler tek başına gerçekliği doğrulamaz" notu (doğru). |
| 9 | Test | Senaryo 1, 27, 67, 74. |
| 10 | Kabul | Envanter yoksa bölüm çizilmez ve neden rapor kontrolünde yazar. |

### 21 · `custodyLog` — Zincirleme muhafaza / işlem günlüğü

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Delil zinciri kronolojisi + kayıt bazında işlem günlüğü. |
| 2 | Veri | `caseChronologyRows` (mevcut tarihlerden türetilir) + `recordSectionDefs.custodyLog` (`m.log`). |
| 3 | Bugünkü çıktı | Kronoloji 5 sütun + işlem günlüğü 4 sütun. |
| 4 | Boş/eksik | Günlük yoksa "Kayıtlı işlem günlüğü yok." (ölçüldü); kronoloji yoksa yalnız intro. |
| 5 | Özelleştirme | `custodyLog` + `chronology` sütunları ✓. |
| 6 | Otomasyon | Kronoloji yeni alan gerektirmez; tarih yoksa `—` ve sıralamada sona düşer. |
| 7 | Tasarım | Zaman biçimi `niceDateTime`; uzun ayrıntı 30–32 ağırlık. |
| 8 | Mahkeme dili | "Delil zinciri" ifadesi; zincir kırığı uyarısı `integrity` bölümünde — burada tekrar edilmiyor (iyi). |
| 9 | Test | Senaryo 35, 67. |
| 10 | Kabul | Kronoloji yalnız kayıtlı zamanlardan üretilir; aynı olay iki kez yazmaz. |

### 22 · `notationKey` — Deşifre gösterim anahtarı

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Kod ve işaretlerin anlamını tek yerde tanımlamak. |
| 2 | Veri | Sabit tablolar: S/K, **30** metin işareti (`QUICK_TAG_DEFS`), **12** gözlem (`OBS_DEFS`). |
| 3 | Bugünkü çıktı | 3 tablo; her zaman çizilir (veri gerekmez). |
| 4 | Boş/eksik | Asla boş değil → kısa raporda bile **42 satırlık sözlük**; orantısız uzun. |
| 5 | Özelleştirme | 2 sütun (`notationKey`: İŞARET/ANLAMI) üç tabloda ortak; başlık/sıra/kapatma ✓. |
| 6 | Otomasyon | Tek kaynak: yeni etiket anahtara kendiliğinden girer (doğru). |
| 7 | Tasarım | ~1,5–2 sayfa; sayfa kırılması ortada; HTML ve DOCX'te tablo başlığı yinelenir, UDF'te yinelenmez (UYAP şablonu). |
| 8 | Mahkeme dili | Etiketler köşeli parantez; açıklamalar kısa ve teknik. |
| 9 | Test | Senaryo 35 (üç tablo), 67. |
| 10 | Kabul | Anahtar yalnız raporda kullanılan işaretleri (veya açıkça "sözlük" olarak tümünü) tanımlar ve 1 sayfayı aşmaz. |

### 23 · `legalBasis` — Hukuki ve yöntemsel dayanaklar

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Yöntemin hukuki/yöntemsel dayanağını, doğrulanmamış künye olmadan açıklamak. |
| 2 | Veri | `defaultTextFor('annexLegalText')` — tek paragraf. |
| 3 | Bugünkü çıktı | Tek paragraf; üç çıktıda aynı. |
| 4 | Boş/eksik | Her zaman çizilir (varsayılan metin var). |
| 5 | Özelleştirme | **Yalnız tarayıcı geneli varsayılan** (dosya içi alan yok) → dosyaya özel dayanak yazılamaz. |
| 6 | Otomasyon | Yok. |
| 7 | Tasarım | Paragraf; sayfa kırılması serbest. |
| 8 | Mahkeme dili | "Doğrulanmamış mevzuat maddesi/standart sürümü kullanılmamıştır" — güçlü ve doğru. |
| 9 | Test | Senaryo 51 (kullanıcı varsayılanı). |
| 10 | Kabul | Dayanak metni dosyaya özel düzenlenebilir; künye doğrulanmadan basılmaz. |

### 24 · `signature` — İmza ve alt bilgi

| # | Soru | Bulgu |
|---|---|---|
| 1 | Amaç | Raporu bilirkişi kimliğiyle kapatmak. |
| 2 | Veri | `expertName`, `expertTitle`, `registryNo`, `expertField`, `report.impartiality`. |
| 3 | Bugünkü çıktı | Sağa yaslı blok. DOCX'te ad `'BİLİRKİŞİ'` **literal** (metin aynı, kaynak farklı). |
| 4 | Boş/eksik | Ad yoksa "BİLİRKİŞİ"; sicil yoksa `—`. |
| 5 | Özelleştirme | Alanlar künyeden; başlık yok; kapatma ✓. |
| 6 | Otomasyon | Yok (kimlik beyanı). |
| 7 | Tasarım | İmza **çizgisi** yok (yalnız "İmza" etiketi); **yer/tarih** yok — tarih alt bilgide. |
| 8 | Mahkeme dili | E-imza üretilmiyor (kural korunuyor); tarafsızlık beyanı satırı isteğe bağlı. |
| 9 | Test | Senaryo 66 (unvan ayrı alan). |
| 10 | Kabul | Blok ad · unvan · sicil · uzmanlık · (varsa) beyan içerir; yer-tarih alt bilgiyle tutarlıdır; üç çıktı aynı metni basar. |

---

## 4. Öncelik ve risk listesi

Ölçüt: **P0** = mahkemeye giden belgede yanlış izlenim/çelişki; **P1** =
tekrar veya okunabilirlik kaybı; **P2** = yapı/bakım (belge doğruluğunu
bozmuyor).

| Öncelik | Bulgu | Bölüm(ler) | Kanıt | Risk |
|---|---|---|---|---|
| **P0** | İade çelişkisi + çift UYARI | `handoverRecord` | Ölçüldü | Tutanak kendi içinde çelişir |
| **P0** | "Konuşmacı etiketi girilmemiştir" ↔ deşifrede `S1` | `s5`, `speakers`, `readingText` | Ölçüldü | Kod var, etiket yok iddiası |
| **P0** | 0 bayt/bozuk kayıt "henüz deşifre edilmedi" | `s5` | Ölçüldü | Teknik arıza, eksik iş gibi görünür |
| **P0** | Cevapsız soru: "henüz girilmemiştir" + "Belirtilmemiş" | `answers` | Ölçüldü | Taslak cümlesi son raporda |
| **P0** | Veri yokken "kayıt yok" diyerek bölüm çizilmesi | `handoverRecord`, `fileInventory`, `custodyLog` | Ölçüldü | Kural çelişkisi; eksik iş izlenimi |
| **P1** | `s5` ↔ `readingText` aynı cümleler | `readingText` | Ölçüldü | Rapor şişer, tekrar |
| **P1** | `s3` ↔ `packagingRecord` aynı zarf açma bilgisi | `s3` / `packagingRecord` | Ölçüldü | Tekrar |
| **P1** | `releaseAt` → "SÜRÜM (beyan)" (alan yayın tarihi) | `embeddedInfo` | Kod | Yanlış etiket |
| **P1** | Kayıt başlık satırı üç çıktıda farklı ayırıcı | `s5` | Kod + ölçüm | "Aynı metin" iddiası zayıflar |
| **P1** | 42 satırlık gösterim anahtarı | `notationKey` | Kod | Gereksiz uzunluk |
| **P1** | `s2` fallback merci türüne göre değil; `questionSource` ölü | `s2` | Ölçüldü | Savcılık/icrada yanlış ifade |
| **P1** | Bilinmeyen kod (cinsiyet/ortam) ham basılıyor | `speakers`, `origin` | Kod | Rapora `kadin`/`cd-x` sızabilir |
| **P2** | Üç elle yazılmış üretici; DOCX'te literal `'BİLİRKİŞİ'` | tümü / `signature` | Kod | Gelecekte sapma |
| **P2** | İki başlık kaynağı (`REPORT_TEXT.*Headers` + `REPORT_COLUMN_LABELS`) | tüm tablolar | Kod | Sessiz sapma |
| **P2** | Metin özelleştirme asimetrisi (global ↔ dosya içi) | `legalBasis`, `integrity`, `levels`, `embeddedInfo` | Kod | Dosyaya özel metin yazılamaz |
| **P2** | İmza bloğunda yer/tarih yok | `signature` | Kod | Resmî teamül |
| **P2** | Sayfa kırılması yalnız `s5`, `s6` | tümü | Kod | Uzun bölüm ortada başlar |
| **P2** | `s1` boş künye alanı sessiz | `s1` | Kod | Mahkeme "taraf yok" sanabilir |
| **P2** | `limits` ↔ `embeddedInfo` çapraz satır | `limits` | Kod | Bilinçli atıf mı, tekrar mı? |

---

## 5. Önerilen sürüm sırası

İki seçenek var. **Öneri: B** — çünkü P0 bulguları bir mahkeme belgesinde
çelişki üretiyor; bölüm sırası beklemek riski büyütür. B'de P0'lar öne alınır,
sonra plan sırası (1 → 24) izlenir; hiçbir bölüm atlanmaz.

### Seçenek A — Plan sırası (1 → 24)

| Sürüm | Bölüm |
|---|---|
| v2.426 | `s1` |
| v2.427 | `s2` |
| v2.428 | `s3` |
| v2.429 | `s4` |
| v2.430 | `origin` |
| v2.431 | `packagingRecord` |
| v2.432 | `embeddedInfo` |
| v2.433 | `acquisition` |
| v2.434 | `integrity` |
| v2.435 | `s5` |
| v2.436 | `readingText` |
| v2.437 | `speakers` |
| v2.438 | `speakerDurations` |
| v2.439 | `levels` |
| v2.440 | `answers` |
| v2.441 | `limits` |
| v2.442 | `s6` |
| v2.443 | `tech` |
| v2.444 | `handoverRecord` |
| v2.445 | `fileInventory` |
| v2.446 | `custodyLog` |
| v2.447 | `notationKey` |
| v2.448 | `legalBasis` |
| v2.449 | `signature` |

### Seçenek B — Risk önce, sonra plan sırası (öneri)

| Sürüm | Bölüm | Neden |
|---|---|---|
| **v2.426** | `handoverRecord` | P0: iade çelişkisi + çift uyarı |
| **v2.427** | `s5` | P0: 0 bayt + başlık satırı eşitliği |
| **v2.428** | `answers` | P0: taslak cümlesi |
| **v2.429** | `speakers` | P0: "etiket yok" ↔ `S1` |
| v2.430 | `s1` | Plan sırası başlar |
| v2.431 | `s2` | |
| v2.432 | `s3` | `packagingRecord` tekrarını burada çöz |
| v2.433 | `s4` | |
| v2.434 | `origin` | |
| v2.435 | `packagingRecord` | `s3` kararıyla tutarlı hâle getir |
| v2.436 | `embeddedInfo` | `releaseAt` etiketi |
| v2.437 | `acquisition` | |
| v2.438 | `integrity` | `acquisition` ile doğrulama tekrarı |
| v2.439 | `readingText` | Tekrar kararı |
| v2.440 | `speakerDurations` | |
| v2.441 | `levels` | |
| v2.442 | `limits` | |
| v2.443 | `s6` | |
| v2.444 | `tech` | |
| v2.445 | `fileInventory` | Boş bölüm kuralı |
| v2.446 | `custodyLog` | Boş bölüm kuralı |
| v2.447 | `notationKey` | Uzunluk |
| v2.448 | `legalBasis` | Dosyaya özel metin |
| v2.449 | `signature` | Yer/tarih + literal |

> Her iki seçenekte de toplam **24 sürüm**. Ortak altyapı maddeleri (P2:
> üretici birleştirme, iki başlık kaynağı, sayfa kırılması) ayrı bir sürüm
> açmadan, **dokundukları bölümün sürümünde** çözülür; böylece "tek bölüm =
> tek sürüm" kuralı bozulmaz.

---

## 6. Karar bekleyen sorular (uygulamadan önce)

1. **Okuma metni (`readingText`) varsayılanı:** açık kalıp tekrar mı kabul
   edilsin, yoksa s5 varken **kapalı** mı başlasın? (Plan "tekrar değil" der.)
2. **Boş kayıt bölümleri:** veri yoksa hiç çizilmesin mi, yoksa "bu bölüm boş"
   tek satırıyla **açıkça** mı kalsın? (İkincisi mahkemeye "bakıldı, kayıt yok"
   der; birincisi raporu kısaltır.)
3. **`s3` ↔ `packagingRecord`:** zarf açma bilgisi `s3`'te kalsın mı, yalnız
   paketleme bölümünde mi olsun?
4. **Gösterim anahtarı:** 42 satırın tamamı mı, yalnız **kullanılan** işaretler
   mi, yoksa "tam sözlük" ayrı bir alt başlıkta mı?
5. **Cevapsız soru:** "cevap girilmedi + gerekçe" alanı mı eklensin, yoksa
   cevapsız soru bölümden **çıkarılıp** raporda uyarı mı yazılsın?
6. **Metin özelleştirmesi:** `legalBasis`/`integrity`/`levels`/`embeddedInfo`
   metinleri **dosyaya özel** düzenlenebilir olsun mu (bugün tarayıcı geneli)?
7. **İade tutarlılığı:** vaka düzeyinde "iade edildi" seçilince materyaller
   otomatik "iade edildi" sayılsın mı, yoksa raporda "materyal bazında iade
   işaretlenmedi" açıklaması mı yazılsın?
8. **İmza bloğu:** "Yer, tarih" satırı eklensin mi? (Bugün tarih yalnız alt
   bilgide.)

---

## 7. Her sürümün ortak kabul ölçütü (tanım: "bitti")

Bir bölüm sürümü ancak şunların **hepsi** doğruysa kapanır:

1. **Önce kıran test:** düzeltme yokken KALAN bir test yazıldı
   (`rapor-tutarlilik-testi` üç çıktı; gerekiyorsa `birim`/`sema`).
2. **Üç çıktı eşitliği:** aynı metin HTML, DOCX ve UDF'te **birebir** var
   (ayırıcı/etiket farkı yok).
3. **Tek kaynak:** yeni metin `REPORT_TEXT`/`defaultTextFor` üzerinden gelir;
   üreticide literal cümle kalmaz.
4. **Veri yoksa davranış** açıkça tanımlı: bölüm çizilmez **veya** neden
   yazılır; sessiz kaybolma yok.
5. **Sütun/başlık** değiştiyse `REPORT_COLUMN_LABELS` + `REPORT_TEXT.*Headers`
   birlikte güncellendi.
6. **Sürüm zinciri:** `APP_VERSION`, `index.html` dört `?v=`, `version.json`,
   `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `AGENTS.md`.
7. **Testler yeşil:** `bash tools/test.sh` (birim + şema + rapor + sürüm + tasarım).
8. **Canlı doğrulama:** push sonrası `git ls-remote`, Pages `built`, canlı
   `version.json`.
9. **Kullanıcıya ne kazandırdığı** yazıldı: CHANGELOG "KULLANICI NE GÖRECEK"
   + yardım ekranı (gerekiyorsa sürüm notu).



---

## 8. Alınan kararlar (kullanıcı onayı: "en mantıklısını uygula")

Kullanıcı, 6. bölümdeki soruların yanıtını bu oturuma bıraktı. Aşağıdaki
kararlar **bağlayıcıdır**; ilgili bölüm sürümünde uygulanır.

| # | Konu | Karar | Gerekçe | Sürüm |
|---|---|---|---|---|
| 1 | `readingText` varsayılanı | **Açık kalır** | Okunabilirlik bilinçli bir özellik; giriş metni tekrarı zaten açıklıyor. Varsayılanı çevirmek mevcut raporların görünümünü sessizce değiştirirdi. | v2.439 (yalnız metin/başlık netliği) |
| 2 | Boş kayıt bölümleri | **Çizilmez; neden iskelette yazar** | Değişmez kural: "bölüm tümüyle boşsa çizilmez ve nedeni rapor kontrolünde yazar." | `handoverRecord` v2.426 (yapıldı) · `fileInventory` v2.445 · `custodyLog` v2.446 |
| 3 | `s3` ↔ `packagingRecord` | **Tek sahip `packagingRecord`** | Aynı bilgi iki bölümde olmaz; açma/kapatma tutanağı kendi bölümüdür. | v2.432 |
| 4 | Gösterim anahtarı | **Tam sözlük kalır** | Tanımsız işaret bırakmamak adli metinde daha önemli; uzunluk okunabilirlik işidir, içerik kırpma değil. | v2.447 (yalnız düzen) |
| 5 | Cevapsız soru | **"Cevap girilmedi" + gerekçe** | "Henüz" son raporda yanlış izlenim verir; gerekçe yoksa "gerekçe belirtilmedi" yazılır, uydurulmaz. | v2.428 |
| 6 | Metin özelleştirmesi | **Global varsayılan kalır** | Boilerplate (dayanak, ölçüm açıklaması) dosyalar arası aynı olmalı; dosyaya özel metin üç anlatı alanında zaten var. | v2.448 (yalnız netlik) |
| 7 | İade tutarlılığı | **Tamam değilse "kısmen kayıtlı" + tek uyarı** | Vaka ve materyal düzeyi birlikte aranır; çelişkili "İade edildi" yazılmaz. | v2.426 (yapıldı) |
| 8 | İmza bloğu | **Yer eklenmez; tarih alt bilgide kalır** | Uydurma yer yazılamaz; yeni alan açmadan tarih zaten alt bilgide. | v2.449 (yalnız literal düzeltmesi) |

> Karar değişikliği gerekirse **önce bu tablo** güncellenir, sonra kod.

---

## 9. Uygulama günlüğü (kararlar → sürümler)

| Sürüm | Bölüm | Durum |
|---|---|---|
| v2.426 | `handoverRecord` — iade tutarlılığı, boş bölüm | **uygulandı** |
| v2.427 | `s5` — kayıt başlığı eşitliği, 0 bayt | **uygulandı** |
| v2.428 | `answers` — cevapsız soru gerekçesi | **uygulandı** |
| v2.429 | `speakers` — bağlanmamış konuşmacı etiketi | **uygulandı** |
| v2.430 | `s1` — künye eksik alan uyarısı | **uygulandı** |
| v2.431 | **`identity` (KÜNYE)** — ayrı ilk bölüm | **uygulandı** |
| v2.432 | `kurum` profili (merci türü + etiketler) | **uygulandı** |
| v2.433 | `kapak` (isteğe bağlı, varsayılan kapalı) | **uygulandı** |
| v2.434 | `toc` (içindekiler; sayfa numarası yok) | **uygulandı** |
| v2.435 | **sıra/tutarlılık** — içindekiler künyeden önce, hedefler, başlık testi | **uygulandı** |
| v2.436 | **anahtar göçü** — `s1…s6`/`kapak`/`toc` → anlamlı adlar | **uygulandı** |
| v2.437 | **bölüm listesi** — liste adı = sayfa başlığı (tek kaynak) | **uygulandı** |
| v2.438 | **assignment** — başlık sırası + “Teknik inceleme konusu” | **uygulandı** |
| v2.439 | **questions** — soru yok cümlesi merci türüne göre | **uygulandı** |
| v2.440 | **examinedItems** — Maddi unsurlar bölümü | **uygulandı** |
| v2.441 | **method** — Yöntem bölümü | **uygulandı** |
| v2.442 | **origin** — Kayıt kökeni bölümü | **uygulandı** |
| v2.443 | **packagingRecord** — Zarf/ambalaj bölümü | **uygulandı** |
| v2.444 | **embeddedInfo** — Gömülü bilgiler bölümü | **uygulandı** |
| v2.445 | **acquisition** — Delil edinme bölümü | **uygulandı** |
| v2.446 | **integrity** — Bütünlük bölümü | **uygulandı** |
| v2.447 | **findings** — Bulgular bölümü | **uygulandı** |
| v2.448 | **readingText** — Okuma metni bölümü | **uygulandı** |
| v2.449 | **speakers** — Konuşmacılar bölümü | **uygulandı** |
| v2.450 | **speakerDurations** — Konuşmacı süreleri bölümü | **uygulandı** |
| v2.451 | **levels** — Ses seviyesi bölümü | **uygulandı** |
| v2.452 | **answers** — Cevaplar bölümü | **uygulandı** |
| v2.453 | **limits** — Sınırlılıklar bölümü | **uygulandı** |
| v2.454 | **conclusion** — Gerekçeli sonuç bölümü | **uygulandı** |
| v2.455 | **tech** — Teknik özellikler bölümü | **uygulandı** |
| v2.456 | **handoverRecord** — Teslim/iade tutanağı bölümü | **uygulandı** |
| v2.457 | **fileInventory** — Dosya teknik envanteri bölümü | **uygulandı** |
| v2.458 | **custodyLog** — Muhafaza günlüğü bölümü | **uygulandı** |
| v2.459 | **notationKey** — Gösterim anahtarı bölümü | **uygulandı** |
| v2.460 | **legalBasis** — Hukuki dayanak bölümü | **uygulandı** |
| v2.461 | **signature** — İmza ve alt bilgi bölümü | **uygulandı** |
| v2.462 | **handoverRecord** — teslim/açma tutanağında iade sütunu yok; iade mührü | **uygulandı** |
| — | **Tur tamamlandı** — #4→#27 | — |

**v2.431 kararı:** künye ayrı bölümdür; anahtar `identity` (eski `kunye` anahtarı
kaldırılmış bir bölüme aitti ve eski dosyalarda `false` kalmış olabilir; çakışma
istemedik). Başlık kullanıcıya **KÜNYE** görünür. Merci adı görevlendirme
cümlesinden çıkarıldı (tekrar yok).
