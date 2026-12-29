# Araştırma — Raporun Anlaşılabilirliği ve Sesin Gömülmesi

> **Durum:** Araştırma notu. Üretim kodu değişmedi; sürüm artırılmadı.
> **Tarih:** 2026-12-09 · **AKİS:** v2.696
> **Amaç:** Mahkemenin ve teknik bilgisi olmayan okuyucunun raporu daha kolay
> anlaması için uluslararası çerçeve ve uygulanabilir adaylar. Ayrıca sesin
> UDF/PDF içine gömülmesi fikrinin teknik ve delil zinciri sonuçları.
>
> **Güncelleme (v2.753):** “Hâkim özeti” **RAPOR ÖZETİ** adıyla uygulandı.
> Yöntem/sınırlılık/sonuç metinlerini okumaz; yalnız sayı, durum ve bölüm
> işareti üretir. Böylece bu bölümlerle tekrar etmez.
>
> **Güncelleme (v2.945):** Özet düz Türkçeyle yazılır. “Bölüm” bir kez
> açıklanır (kaydın bir zaman aralığı); sıfır olan sayı hiç yazılmaz; her durum
> kendi cümlesiyle anlatılır (onaylı, anlaşılmadı, belirsiz okuma, yeniden
> dinlenecek, makine çözümlemesi, henüz dinlenmemiş). Sayılar binlik ayırıcıyla
> yazılır. Yeni iddia/kanaat eklenmez; üç çıktı aynı metni üretir.

## 0. Kısa sonuç

1. Uluslararası standartlar tek bir “şablon” dayatmıyor; **içerik ve netlik**
   istiyor: gözlem ile yorum ayrılmalı, kapsam/soru/sınırlılık yazılmalı,
   etiketlerin anahtarı verilmeli, rapor siyah-beyaz çıktıda da okunmalı.
2. AKİS'in mevcut yapısı bu çerçeveye yakın: künye, kapsam, yöntem, bulgular,
   sınırlılıklar, sonuç, imza, SHA-256 ve delil zinciri var. Eksikler daha çok
   **özet, rol görünürlüğü ve erişilebilirlik** tarafında.
3. **Ses UDF'ye gömülmez.** UDF, UYAP'ın XML tabanlı belgesidir; ses ekleme
   desteği yoktur. UYAP'a ses/video yükleme pratikte sorunlu; resmî teyit
   gerekir.
4. **PDF/A-3'e ses “sayfa içeriği” olarak gömülemez.** Yalnız “ilişkili dosya”
   olarak eklenebilir; arşiv/oynatma/arama riskleri var. Mahkeme sistemi bunu
   açıp oynatamayabilir.
5. En savunulabilir yol: **ses ayrı delil dosyası** olarak sunulur; raporda
   dosya kimliği + **SHA-256** + teslim zinciri yazılır. Rapor metin/tablo
   olarak kalır.

## 1. Uluslararası çerçeve (kısa)

| Kaynak | Ne istiyor? | AKİS için anlamı |
|---|---|---|
| **ISO 21043-5:2025** (forensic reporting) | Rapor “doğru, açık, şeffaf, eksiksiz, belirsizlikten uzak, tarafsız ve amacına uygun” olmalı; gözlem ve görüş ayrılmalı; sınırlılıklar ve sapmalar yazılmalı. | Mevcut bölüm yapısı korunmalı; “gözlem ≠ yorum” ayrımı güçlendirilmeli. |
| **ISO/IEC 17025:2017** (7.8) | Raporun asgari içeriği: başlık, laboratuvar/kurum, benzersiz rapor no, müşteri, yöntem, eşyanın tanımı/durumu, alma ve test tarihleri, yayın tarihi. | Künye ve imza bloğu bu listeyi büyük ölçüde karşılıyor. |
| **ILAC G19:06/2022** | Raporun hangi kısmı arka plan, hangisi sonuç/gözlem, hangisi yorum olduğu açık olmalı; sadeleştirme belirsizliğe yol açmamalı. | “Sade rapor” ve “bağımsız inceleme nüshası” bu ilkeye uygun kullanılmalı. |
| **ENFSI BPM (speech/audio)** | Yöntem, örnek seçimi, süre, akustik kalite ve ölçüm değerleri belgelenmeli; işlem zinciri şeffaf olmalı. | Dosya envanteri, SHA-256, teknik ölçümler ve işlem günlüğü güçlü. |
| **ENFSI değerlendirme kılavuzu** | Değerlendirme varsa en az iki önerme, LR veya sözel karşılığı ve tam ölçek yazılmalı; “eşleşme/%99” gibi ifadeler kullanılmamalı. | AKİS **konuşmacı karşılaştırması yapmıyor**; bu nedenle LR/ölçek yazılmamalı, “kimlik tespiti yapılmadı” denmeli. |
| **FSR / CrimPR (İngiltere)** | Uzman raporunda beyan/doğruluk beyanı, yetki ve sınırlar açık olmalı. | İmza ve beyan bloğu güçlendirilebilir. |
| **ISO 24495-1:2023** (plain language) | Okuyucunun ihtiyacı olan bilgi önde, bulunabilir, anlaşılır ve kullanılabilir olmalı. | Bir sayfalık “Hâkim özeti” adayı. |

> Not: ENFSI'nin LR/sözel ölçek kuralları **konuşmacı karşılaştırması** içindir.
> 56.12 sesin metne dönüştürülmesi işinde LR üretilmez; rapor bunu açıkça
> söylemelidir. AKİS zaten “kimlik tespiti değildir” ilkesini taşıyor.

## 2. Anlaşılabilir rapor iskeleti

Uluslararası metinlerin ortak noktalarından çıkan iskelet:

| Bölüm | Ne yazılır? | AKİS'te bugün |
|---|---|---|
| Başlık ve kimlik | Rapor no, kurum, sayfa x/y, tarih, dosya no | Var |
| **Hâkim özeti** | 1 sayfa: soru, ne yapıldı, sonuç, sınır | **Yok** (aday) |
| Kapsam ve sorular | Ne istendi, ne istenmedi; kaynak/faaliyet düzeyi | Var (kapsam/görevlendirme) |
| Materyal ve bütünlük | Ne teslim alındı, durum, SHA-256, teslim zinciri | Var |
| Yöntem | Dinleme, bölümleme, deşifre, kontrol, ölçüm | Var |
| Bulgular (gözlem) | Duyulan/ölçülen; yorumdan ayrı | Var (Bulgular/Kanıt tablosu) |
| Okuma metni | A/B/C, anahtar, rol/gözlem etiketleri | Var (v2.694–v2.696) |
| Yorum | Yalnız uzmanın söylediği; veriden türetilmeyen | Sınırlı (56.12 dışına çıkmıyor) |
| Sınırlılıklar | Kayıt kalitesi, süre, kanal, üst üste, dil, sapma | Var (geliştirilebilir) |
| Sonuç | Kısa, yön belirten, kimlik iddiası yok | Var |
| Anahtar / sözlük | A/B/C, S1/S2, işaretler, teknik terimler | Var (genişletilebilir) |
| Doğruluk beyanı / imza | Yetki, beyan, imza yöntemi | Var |

**Öneri:** Raporun en başına **“Hâkim özeti”** eklenmeli: 5–8 kısa cümle,
veriden üretilen, yeni iddia eklemeyen, “Bu rapor neyi kapsar / neyi kapsamaz”
diyen bir kutu. Bu, ISO 24495-1'in “önce ihtiyaç duyulan bilgi” ilkesine ve
mahkeme pratiğine uyar.

## 3. Konuşmacı etiketleri ve belirsizlik

- Uluslararası kaynaklar **tek bir harf şeması** dayatmıyor; önemli olan
  **tanımlı, tutarlı ve kimlik iddiası taşımayan** etiketler.
- A/B/C (mahkeme okuması) ve S1/S2 (resmî transcript) birlikte kullanılabilir;
  başta **“Bu dosyada A = …; KAYIT-01 S1, KAYIT-02 S1…”** anahtarı şart.
- **İsim, “şüpheli”, “sanık” gibi etiketler** konuşmacı sütununa yazılmamalı;
  bunlar kimlik iddiası olur. Rol tanımı (kiracı, ev sahibi) yalnız dosyada
  sabitse ve tartışılmıyorsa yazılmalı.
- Belirsiz eşleşme **`?`** ile gösterilmeli; “aynı kişi” den emin olunmuyorsa
  “Belirsiz” seçilmeli. AKİS bunu yapıyor.
- AKİS **konuşmacı karşılaştırması/kimlik tespiti yapmıyor**. Rapor bunu
  açıkça söylemeli; LR, “%99 eşleşme”, “match/non-match” gibi ifadeler
  kullanılmamalı.
- Rol etiketleri (çocuk/telefon/arka plan) **cinsiyet/yaş değildir**; ortam
  gözlemidir. Cinsiyet/yaş istenirse ayrı ve isteğe bağlı alanlarda uzman
  beyanı olarak yazılır.

## 4. Görsel erişilebilirlik (siyah-beyaz çıktı)

- **WCAG 1.4.1:** Renk, bilgiyi taşıyan **tek** araç olmamalı. Renk körlüğü,
  düşük görme ve siyah-beyaz yazıcı bunu doğrular.
- Rapor siyah-beyaz çıkar; **renkli vurgu kaybolur**. Bu nedenle:
  - A/B/C kodları + **metin etiketleri** kullanılmalı.
  - Tabloda anlam **hücre metninde** olmalı (“destekler / desteklemez”,
    `[Ç]`, `[T]`, `[A]` gibi harf işaretleri).
  - İkon yerine **evrensel harf/sözcük** tercih edilmeli; ikon mahkemeye
    resmî görünmeyebilir.
  - Renk kullanılsa bile **desen/şekil/doğrudan etiket** eşlik etmeli.
  - Kontrast: normal metin ≥ 4.5:1, büyük metin/çizgi ≥ 3:1.
- **Test:** Raporu gri tonlamada ve siyah-beyaz yazdırarak oku. Anlam
  kayboluyorsa tasarım eksiktir.

## 5. Sesin UDF veya PDF içine gömülmesi

### 5.1 UYAP UDF
- `.udf` bir **ZIP** içinde tek `content.xml` taşır; imzalı sürümde `sign.sgn`
  bulunur ve imza yalnız `content.xml`'i kapsar.
- UDF bir PDF/görsel değil, **düzenlenebilir metin belgesi**dir; UYAP Doküman
  Editörü gerekir. Uzantıyı değiştirmek dönüştürmez, bozabilir.
- Kaynaklara göre UYAP Editör **ses dosyası kabul etmiyor**; UYAP'a ses/video
  yükleme pratikte sorunlu. (Bu resmî şartname değil, uygulama/kaynak
  bildirimi; resmî teyit gerekir.)
- İmzalı UDF'yi Word/PDF'ye çevirmek imza bağını koparır; çevrilmiş kopya
  “imzalı asıl” yerine geçmez.

**Sonuç:** Ses UDF'ye gömülmemeli. İmzalı UDF rapor ayrı, ses delili ayrı
sunulmalı.

### 5.2 PDF/A-3
- PDF/A ailesi **ses/görüntü sayfa içeriğini yasaklar**; Sound/Movie
  açıklamaları yoktur. Yani ses “oynatılabilir sayfa” olarak gömülemez.
- PDF/A-3, **ilişkili dosya** (associated file) olarak ses eklemeye izin
  verir; `AFRelationship` ve MIME türü gerekir.
- Riskler: gömülü format gelecekte desteklenmeyebilir; arşiv göçü zorlaşır;
  ses aranabilir/erişilebilir değildir; mahkeme sistemi dosyayı çıkarıp
  oynatamayabilir.
- Mahkeme “tek dosya” isterse PDF/A-3 düşünülebilir: **transcript ana belge**,
  ses **ilişkili dosya**. Ama önce mahkemenin bunu kabul ettiği ve
  oynatabildiği doğrulanmalı.

**Sonuç:** Varsayılan yol sesi ayrı delil dosyası olarak sunmak; raporda
dosya kimliği + SHA-256 + teslim zinciri yazmak. PDF/A-3 yalnız özel talep
varsa ve doğrulanırsa.

### 5.3 Delil bütünlüğü
- Alınan dosyanın SHA-256'sı **alındığı anda** hesaplanmalı; her kopya ve
  dönüşümde yinelenmeli.
- Raporda eşya kimliği + hash + teslim zinciri olmalı; alıcı aynı dosyayı
  doğrulayabilmeli.
- Orijinal dosya değiştirilmemeli; çalışma kopyası kullanılmalı.

## 6. AKİS için adaylar (öncelik sırası)

| Öncelik | Aday | Gerekçe | Risk |
|---|---|---|---|
| **P1** | **Hâkim özeti** (1 sayfa, veriden üretilen, yeni iddia yok) | Anlaşılabilirlik; ISO 24495-1 ve mahkeme pratiği | Yanlış genelleme riski; “yapılmayan inceleme” yazılmamalı |
| **P1** | **Bulgular’a ROL sütunu / metin işareti** (`[Ç]`, `[T]`, `[A]`) | Hâkim “kim kim” diye okurken rolü görsün | Renk/ikon değil, metin olmalı; sütun kalabalığı |
| **P1** | **Transkripsiyon işaretleri anahtarı** (üst üste, kesme, fısıltı, telefon, çocuk, arka plan, anlaşılmıyor) | Okuma metnindeki etiketlerin anlamı tek yerde | Anahtar uzun olabilir; sade tutulmalı |
| **P2** | **“Bu rapor neyi kapsamaz”** paragrafı (kimlik, montaj, görüntü, hukuki nitelendirme) | Sınırlılık ve dürüstlük | Mevcut metinle tekrar etmemeli |
| **P2** | **Kaynak/faaliyet düzeyi** cümlesi (kimlik tespiti yapılmadı) | Yanlış anlamayı önler | 56.12 dışına çıkmamalı |
| **P2** | **Gri tonlama / siyah-beyaz testi** (UI denetimine) | Renk bağımlılığını yakalar | Ekran görüntüsü/print testi gerekir |
| **P3** | **PDF/A-3 birleşik paket** (isteğe bağlı) | Tek dosya talebi | UYAP kabul etmez; arşiv riski; varsayılan olmamalı |
| **Yok** | **Sesi UDF'ye gömme** | Teknik destek yok | Delil zinciri ve imza riski |

## 7. Açık kararlar

1. Hâkim özeti **hangi bölümlerden** üretilecek; hangi cümleler veriden, hangi
   cümleler uzman beyanı olacak?
2. Bulgular’a ROL **sütun** olarak mı, `[Ç]` gibi **metin işareti** olarak mı
   eklensin? (Renk/ikon önerilmez.)
3. Transkripsiyon işaretleri anahtarı raporun neresinde: “Gösterim anahtarı”
   içinde mi, ayrı “Okuma kolaylığı” bölümünde mi?
4. PDF/A-3 birleşik paket **hiç** yapılsın mı? Yalnız UYAP dışı mahkemeler
   için isteğe bağlı mı?
5. “Kaynak/faaliyet düzeyi” cümlesi standart metin mi, dosyaya göre mi?

## 8. Kaynaklar

- ISO 21043-5:2025 — Forensic sciences, Part 5: Reporting:
  <https://www.iso.org/standard/73896.html>
- ISO/IEC 17025:2017 rapor içeriği (7.8):
  <https://www.eventleaf.com/Attendee/Attendee/ViewSessionDocument?eId=i2Xdt1RYv1cWaqDuAqEQgQ%3D%3D&sdId=oS%2BpIDjwJBy%2FtGT0YQaj%2Bg%3D%3D>
- ILAC G19:06/2022:
  <https://kca.gov.kg/uploads/editor/66729d1a374f6.pdf>
- ENFSI BPM — speaker comparison:
  <https://enfsi.eu/wp-content/uploads/2021/07/2021-07-07-final-draft-BPM-SPEAKER-COMPARISON.pdf>
- ENFSI BPM — forensic speech/audio:
  <https://enfsi.eu/wp-content/uploads/2022/12/5.-FSA-BPM-003_BPM-for-the-Methodology-1.pdf>
- ENFSI — evaluative reporting guideline:
  <https://enfsi.eu/wp-content/uploads/2016/09/m1_guideline.pdf>
- ENFSI BPM — digital audio authenticity:
  <https://enfsi.eu/wp-content/uploads/2022/12/FSA-BPM-002_BPM-for-Digital-Audio-Authenticity-Analysis.pdf>
- FSR — interpretation and communication:
  <https://www.gov.uk/government/publications/forensic-science-activities-interpretation-and-communication-fsr-gui-0004/forensic-science-activities-interpretation-and-communication-accessible>
- CrimPR / uzman raporu beyanı:
  <https://www.jspubs.com/experts/SoT.htm>
- ISO 24495-1:2023 — Plain language:
  <https://www.iso.org/obp/ui#iso:std:iso:24495:-1:dis:ed-1:v1:en>
- WCAG 1.4.1 — Use of Color:
  <https://www.w3.org/TR/UNDERSTANDING-WCAG20/visual-audio-contrast-without-color.html>
- WCAG 2.2:
  <https://www.w3.org/TR/WCAG22/>
- WebAIM — colour reliance test:
  <https://webaim.org/blog/styles-for-checking-color-reliance>
- PDF/A-3 — embedded files:
  <https://www.loc.gov/preservation/digital/formats/fdd/fdd000360.shtml>
- NDSA — PDF/A-3 benefits and risks:
  <https://ndsa.org/documents/NDSA_PDF_A3_report_final022014.pdf>
- UDF — UYAP document format:
  <https://dosyakalemi.com.tr/en/guides/udf-format>
  <https://dev.to/eimza/reverse-engineering-uyaps-udf-file-format-whats-inside-a-turkish-court-document-220m>
- UYAP'a ses/video yükleme pratiği (ikincil kaynaklar):
  <https://www.hukukihaber.net/avukatlardan-adalet-bakanligina-uyap-gelistirilsin-basvurusu>
  <https://www.tolgasolmaz.av.tr/2025/10/usb-veya-cd-olmadan-mahkeme-veya.html>
- Fraser (2022) — transcript framework:
  <https://www.frontiersin.org/journals/communication/articles/10.3389/fcomm.2022.898410/full>
- Avustralya — yabancı dilli adli transkript biçimi:
  <https://www.frontiersin.org/articles/10.3389/fcomm.2023.1096639/full>
