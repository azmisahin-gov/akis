# Bilinen Sorunlar ve Teknik Borç

Bu belge, AKİS üzerinde yapılan kod incelemelerinde bulunan sorunları ve
bunların durumunu kaydeder.

**Durum:** Rapor metni sapmaları **giderildi** (bölüm 1). Otomatik doğrulama
kısmen eklendi (bölüm 2). v2.414'te ölü metinler ve belge sapmaları temizlendi
(bölüm 4). Kalan borç bölüm 2 ve 3'te listelenmiştir.

## 1. Rapor içeriği tek kaynaktan gelmiyor — ÇÖZÜLDÜ

v1 incelemesinde, `assets/app.js` içindeki `REPORT_TEXT` sabitinin "rapor
metinlerinin tek kaynağı" olarak tanıtıldığı, ancak HTML önizlemenin birçok
metni hâlâ sabit yazdığı ölçülerek görülmüştü. Üç oluşturucu (HTML önizleme,
DOCX, UDF) arasında dokuz sapma vardı. Bulunan sapmalar:

| # | İçerik | Sapma |
|---|--------|-------|
| 1 | Alt başlık | HTML önizleme sabit yazıyordu |
| 2 | 5.1 kayıt meta etiketi | DOCX "Bölüm sayısı", diğerleri "Deşifre bölümü" |
| 3 | Segment tablosu başlığı | HTML önizleme sabit yazıyordu |
| 4 | 5.2 fallback | HTML farklı, DOCX/UDF yanlışlıkla bölüm 2 metnini kullanıyordu |
| 5 | Boş envanter satırı | Üç çıktıda üç ayrı metin |
| 6 | Malzeme yok metni | HTML/DOCX ile UDF farklıydı |
| 7 | Envanter notu | HTML sabit yazıyordu |
| 8 | Codec yedek metni | UDF "Ses dosyası", diğerleri "Ses" |
| 9 | **`hallucinationWarning`** | **yalnızca önizlemede; DOCX ve UDF'te kayıp** |

Madde 9 veri kaybıydı: bir kayıtta model dolgu/anlamsız çıktı üretirse uyarı
önizlemede görünür, ancak dışa aktarılan belgelerde sessizce kaybolurdu.

Yapılan düzeltmeler:

- HTML önizlemedeki sabit metinlerin tümü `REPORT_TEXT` üzerinden okunuyor.
- DOCX ve UDF'e `hallucinationWarning` (çözümleme uyarısı) eklendi.
- DOCX'teki `Bölüm sayısı` etiketi `segmentCountLabel` ile tekilleştirildi.
- DOCX ve UDF'teki 5.2 fallback'i `defaultEvaluation` ile düzeltildi.
- Codec yedek metni, mahkeme yer tutucusu (7/12 nokta) ve zaman aralığı tire
  işareti üç oluşturucuda tek kaynağa bağlandı.
- Kullanılmayan anahtarlar (`timeDash`, `evidenceWarningPrefix`,
  `languageWarningPrefix`) kullanıma bağlandı; `emptyCourt` ve `fileMissing`
  yinelenen metin olarak sonradan kaldırıldı.
- `noInventoryRow` artık `noMaterials` metninden türetiliyor.
- Rapor öncesi kontrol uyarı metinleri de `REPORT_TEXT`'e taşındı.

## 2. Otomatik doğrulama (kısmen giderildi)

`tools/rapor-tutarlilik-testi.mjs` eklendi. Betik üç oluşturucuyu aynı veriyle
çalıştırır, metinleri karşılaştırır ve ayrıca kaynakta `REPORT_TEXT` değerlerinin
sabit kopyası kalıp kalmadığını denetler. Şu an tüm kontroller geçer.

Birim testleri (`tools/birim-testleri.mjs`) milisaniye hassasiyetli zaman kodu
dönüşümünü, paragraf oluşturmayı, sessizlik ölçümünü, terim tutarlılığını,
tekrar tespitini ve ayrıca yedekleme/geri yükleme, model yöneticisi ve deşifre
motoru akışlarının saf fonksiyonlarını kapsar (v2.18'de eklendi).

Bu akışların tarayıcıya bağlı dış kabuğu (gerçek model indirme, IndexedDB
yazımı, ses çözme) hâlâ elle doğrulanır; ancak karar/hesap mantığı (paket
şeması, ses eşleme, bütünlük denetimi, pencere bölme, çıktı ayrıştırma, dil
uyarısı) otomatik test edilir.

## 3. Diğer gözlemler (düşük öncelik)

- `assets/app.js` biçimlendirmesi `.prettierrc.json` ile **tam uyumlu değildir**;
  `package.json` ve sabitlenmiş Prettier sürümü yoktur, `prettier --check` beş
  dosyada kalır. Otomatik biçim zorunlu değildir; toplu yeniden biçimlendirme
  ayrı bir sürümde, testlerle birlikte yapılmalıdır. (v2.414: yanlış “giderildi”
  notu düzeltildi.)
- UDF `content.xml` içine gömülen `CDATA` metninde görünmez `U+200B`
  (zero-width space) karakterleri satır kırma noktası olarak kullanılır. Uzun
  SHA-256 dizilerinde taşmayı önlemek için makuldür, ancak bu karakterler
  kopyala-yapıştır sırasında metne sessizce sızabilir.
- `templates/BOS.udf` ikili (binary) bir dosyadır ve git geçmişinde okunamaz;
  içeriği bir kullanıcıdan alınmış boş UYAP belgesidir.

## 4. v2.414 — temizlik turunda giderilenler

- **Ölü rapor metinleri:** v2.411–v2.413'te kaldırılan bölümlerin 28 metin
  anahtarı `REPORT_TEXT`'ten silindi; `surum-testi` geri gelmelerini engeller.
- **Metin envanteri:** dolaylı erişim (`defaultTextFor`, alias haritaları)
  sayılmaya başlandı; aktif metinler artık “Kullanılmıyor” görünmüyor. Kaynakta
  bulunmayan grup anahtarı testi kırar.
- **Ayar etiketleri:** kaldırılmış “Ek” kavramına atıf yapan iki konum etiketi
  güncellendi.
- **Demo paketi:** 36 → 24 bölüm; kaldırılmış anahtarlar ve ölü `report.fields`
  verisi temizlendi.
- **Belgeler:** README, OZELLIKLER ve DELIL_EDINME güncel davranışla eşlendi;
  tarihsel planlar `docs/ARSIV/` altına taşındı.

## 5. v2.415 — WER kaldırıldı

- **Kaldırıldı:** rapor WER bölümü, WER tablosu/sütunları, ses kartı WER paneli,
  ölçüm çipi, açıklama metni ve otomatik taslak cümlesi.
- **Korundu:** `asrText`, `transcribedWithModel`, `transcribedAt`;
  `expectedText`/`referenceSegments` eski veri olarak saklanır.
- **Gerekçe:** WER model benchmark’ıdır; 56.12 deşifre raporunun bulgusu değildir.
  Bağımsız referans yoksa ölçülemez; uzmanın kendi metni referanssa döngüseldir.
- **Etki:** ASR bölümleme, deşifre, onay, hash, delil günlüğü ve diğer rapor
  bölümleri değişmedi.

## 6. v2.416 — Doğrulama özeti

- **Eklendi:** Rapor → Kontrol sekmesinde iç kontrol kartı. Bölüm durumu,
  metin değişikliği, en çok değişen bölümler ve tutarlılık özeti.
- **Sınır:** rapora girmez; değerlendirme notu değildir. İlk metin yoksa
  karşılaştırma yapılamaz; yalnız son metin vardır.
- **Veri:** yeni kalıcı alan yok; mevcut bölüm metinleri anlık karşılaştırılır.

## 7. v2.417 — Çözümleme sonrası otomatik hazırlık

- **Eklendi:** seviye/kırpılma, gürültü/SNR, bölüm sessizliği ve konuşmacı varsa
  perde; çözümleme sonrası tek decode ile ölçülür.
- **Gömülü bilgiler:** otomatik dahil et anahtarı (varsayılan kapalı) ve rapor
  hazırlığında tek tık.
- **Anonim konuşmacı ön-ataması:** varsayılan kapalı; ~97 MB model; yalnız boş
  bölümler; kimlik tespiti değildir.
- **Geçersizleştirme:** zaman değişince sessizlik/perde, konuşmacı değişince
  perde sıfırlanır.
- **Sınır:** spektrogram beyanı, onay ve uzman metinleri otomatikleşmez.

## 8. v2.418 — Gömülü metadata okuma ve görünürlük

**Giderilenler (ölçülmüş):**

- WAV’da ses verisinden sonra yazılmış `LIST-INFO`/`bext` büyük dosyada
  okunmuyordu → kuyruk taraması eklendi (`parseWavMetaTail`).
- `data` boyutu `0`/`0xFFFFFFFF` (streaming) olan WAV’da sonraki chunk’lar
  okunmuyordu → veri chunk’ından sonra arama yapılır.
- RF64/BW64 başlığı tanınmıyordu → `RIFF` ile birlikte kabul edilir.
- MP3 ID3v2.3 `TYER`/`TDAT`/`TIME` ve ID3v2.2 çerçeveleri okunmuyordu → eklendi.
- Boş okunan eski kayıt hiç yeniden okunmuyordu → `embedded.reader` sürümü ve
  açılışta/çözümlemede bir kez yenileme eklendi.
- `encodingAt`/`releaseAt` ayrıştırılıp rapora girmiyordu → 6 sütunlu tabloya
  eklendi.
- “Okunmadı veya dosyada yok” iki durumu birleştiriyordu → ayrı durum metni.
- `includeEmbedded` varsayılan kapalıydı; bölüm açık görünüp boş kalıyordu →
  varsayılan açık + `embeddedExplicit` ile bilinçli kapatma.
- RIFF tarihi `2024:05:01` `Date.parse` ile yanlış çözülüyordu → `metaDateMs`.

**Kalan borç (sıradaki sürümler):**

- **Maddi unsurlar / envanter:** s3 ağacı ile UI “Delil envanteri” aynı
  `inventoryTree` bileşenini kullanır; teknik envanter tablosunda **yol sütunu
  yok** ve **ses dışı dosyalar yok**; ağaç 80 satırda kesilip “tam liste
  envanterde” der. Bunlar v2.419–v2.420 kapsamındadır.

## 9. v2.419 — Delil edinme bilgisi ve tekrar temizliği

- **Giderildi:** paket ortam etiketi artık yalnız etiket; model/seri yalnız
  “Delil edinme” tablosunda. Aynı değer iki tabloda tekrarlanmıyor.
- **Giderildi:** kalıcı, salt-okunur **Delil edinme (paket beyanı)** paneli
  eklendi; operatör/araç/kopya türü/alınma/paket doğrulaması/yol bilgisi
  yükleme penceresi kapandıktan sonra da görünür.
- **Giderildi:** gözlenen dosya zamanları arayüzde ve raporda ayrı tabloda
  görünür; “kayıt zamanı değildir” uyarısı korunur.
- **Giderildi:** “CİHAZ” → “DELİL ORTAMI”; “DOĞRULAMA” → “PAKET DOĞRULAMASI”;
  kökende kayıt cihazı/tarihi “(beyan)” etiketli.
- **Kalan:** maddi unsurlar ağacı ile dosya teknik envanteri arasındaki tekrar
  ve eksik yol/ses dışı dosya kapsamı (v2.420).

## 10. v2.420 — Maddi unsurlar ve dosya envanteri
- **Giderildi:** maddi unsurlar ağacı ile “Delil envanteri” aynı `inventoryTree`
  bileşenini iki bölümde tekrarlıyordu. s3 artık özet; tam ağaç yalnız “Dosya
  teknik envanteri” bölümünde.
- **Giderildi:** teknik envanterde ses dışı dosyalar yoktu ve yol sütunu yoktu.
  Ağaç artık tüm dosyaları kaynak yolda ve boyutla gösterir.
- **Giderildi:** ağaç 80 satırda kesilip “tam liste envanterde” diyordu; not
  “tam liste delil paketindedir” olarak dürüstleştirildi.
- **Giderildi:** ağaçta ses dosyaları özgün adla görünüyordu; takma ada çevrildi.

## 11. v2.421 — Uçtan uca denetim düzeltmeleri
- **Giderildi:** “Tümünü aç” bölümleri belge eklerinden çıkarmıyordu; aynı bölüm
  hem raporda hem EK-2… dosyasında görünüyor ve üst yazı olmayan ekleri
  listeliyordu. Artık tek sahip kuralı uygulanır.
- **Giderildi:** “Tümünü aç” gömülü bilgi anahtarını açmıyordu; bölüm boş
  kalabiliyordu. Artık `includeEmbedded`/`embeddedExplicit` açılır.
- **Giderildi:** envanter ağacında video konteyneri özgün adla görünüyordu;
  `materialId` ile takma ada çevrildi.
- **Giderildi:** fizikî materyal sütunu “TESLİM DURUMU” yanlış ad taşıyordu;
  “FİZİKÎ DURUM” oldu.
- **Eklendi:** üst yazı tek başına indirilirken eksik ek uyarısı; sınırlılıkta
  0 bayt dosya ve rapora dahil edilmeyen gömülü bilgi satırı.

## 12. v2.422 — Rapor künyesi ve delil zinciri
- **Eklendi:** rapor ilk bölümünde mahkeme, dosya no, taraflar/vekiller.
- **Eklendi:** işlem günlüğü başında türetilmiş delil zinciri kronolojisi; yalnız kayıtlı tarihler.
- **Eklendi:** bulgular girişinde kontrol/onay özeti.
- **Eklendi:** edinme tablosunda write-blocker ve salt-okunur.
- **Kalan:** açma/kapatma-mühürleme bölümü ve fizikî materyal ↔ çoklu kayıt bağı (v2.423).

## 13. v2.423 — Açma/kapatma tutanağı ve materyal bağı
- **Giderildi:** açma kaydı yalnız 3. bölümde tek satırdı; kapatma/yeniden
  mühürleme kaydı yoktu. Ayrı rapor bölümü ve alanlar eklendi.
- **Giderildi:** fizikî materyal tek kayda bağlanabiliyordu; `diskId` ile o
  ortamdaki tüm kayıtlar bağlanır ve “İLGİLİ KAYIT” gerçek kodları gösterir.
- **Giderildi:** kronolojiye açma/kapatma olayları eklendi.

## 14. v2.424 — Dosya akışı rehberi ve hazırlık uyarıları
- **Eklendi:** 8 adımlı dosya akışı paneli; durumlar veriden, tıklama ilgili ekrana.
- **Eklendi:** teknik ortam boş, 0 bayt kayıt ve UYAP alındısı yok uyarıları.
- **Sınır:** panel rapora girmez; arşiv kullanıcı onayıyla yapılır.

## 15. v2.425 — Dosya akışı görsel zaman çizgisi
- **Eklendi:** dikey çizgi, ilerleme çubuğu, “N/8 tamam”.
- **Eklendi:** tamamlanan/sıradaki/engel durum renkleri ve metinleri; aria.
- **Sınır:** yalnız ekran; rapor ve yazdırma değişmez.

## 6. UI önizlemesi ile belge çıktısı görsel farkı (v2.434 notu — açık)

Kullanıcı gözlemi: **UDF ve DOCX çıktıları doğru**, ancak tarayıcıdaki rapor
önizlemesi aynı görünmüyor. Bu bir **içerik** sapması değildir (üç çıktı metni
`rapor-tutarlilik-testi` ile korunur); görsel/ölçü farkıdır.

Olası nedenler (ölçülmedi): tarayıcı yazı tipi ikamesi, zoom/DPI, ekran ile A4
oranı farkı, `--paper-scale` ölçeği, yazdırma kenar boşlukları.

**Durum:** ertelendi. Öncelik düşük (belge çıktısı doğru). Ele alınırsa ölçüm
şartı: aynı dosyada HTML ekran görüntüsü + PDF/DOCX sayfa görüntüsü yan yana;
fark `font-family`, `font-size`, `line-height`, `margin` bazında yazılır.
