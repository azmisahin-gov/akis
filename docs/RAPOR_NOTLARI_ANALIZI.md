# Rapor Notları Analizi — v2.567

> **Amaç:** Kullanıcının rapor bölümleri hakkında bıraktığı notları tek tek
> incelemek; her notu **bugünkü kodla** karşılaştırmak; somut hata, tekrar ve
> karar noktalarını ayırmak.
>
> **Durum:** v2.567. Bu belge **kod değiştirmeden** hazırlandı. Bu oturumda
> `bash tools/test.sh` çalıştırıldı ve geçti. Akış testi, UI denetimi ve gerçek
> UYAP editörü bu oturumda çalıştırılmadı.
>
> **İlgili belgeler:** `docs/RAPOR_BOLUM_ANALIZI.md` (v2.425 analizi),
> `docs/RAPOR_BOLUMLERI_PLANI.md`, `docs/METIN_ENVANTERI.md`,
> `docs/BILIRKISILIK_CERCEVESI.md`, `docs/BAKANLIK_UYUM_MATRISI.md`.

---

## 0. Yönetici özeti

Notların çoğu **içerik/IA tercihi**; ancak altı yerde gerçek kod tutarsızlığı
veya hata var. Bunlar önce düzeltilmeye değer:

| # | Bulgu | Yer | Etki |
|---|---|---|---|
| 1 | Kapak bilgi satırları ekranda sola yaslı, DOCX/UDF'te ortalı | `reading-layer.css` 5120 · `app.js` 24351, 25169 | Aynı kapak üç çıktıda farklı görünür |
| 2 | UDF tablo hücresi `borderSpec="3"` kullanıyor; bu **üst + sağ** kenardır, tam çerçeve değildir | `app.js` 25148 | Künye/tablolar UDF'te çizgisiz/tek çizgi görünür |
| 3 | UDF hücresinde `borderColor`, `borderWidth`, `borderStyle` yok; yalnız tablo düzeyinde var | `app.js` 25148 | Hücre kenarı varsayılan siyaha düşer; DOCX ile eşleşmez |
| 4 | "Alt başlıklı" gösterimde "Görevlendirme" başlığı ile metnin başındaki "Görevlendirme:" iki kez yazılır | `app.js` 3226 · `schema.js` 1678 | Aynı sözcük iki kez |
| 5 | Görev/kapsam metnindeki paragraflar HTML ve UDF'te düzleşiyor | `app.js` 23630, 25195 | Kullanıcının girdiği paragraflar kaybolur |
| 6 | Envanterde takma ad tutarsız: ses/video `KAYIT-xx`, ses dışı özgün ad; "İncelenmeyen dosyalar" ve mükerrer tablosu ham ad kullanıyor | `app.js` 14420, 14430, 15275 | Gizlilik kuralı aynı raporda farklı uygulanır |
| 7 | Mükerrer tablosunun bölüm parçası ve sütun yönetimi yok | `app.js` 21205 | Aç/kapat ve sütun seçilemez |
| 8 | `handoverRecord` tek parça ("Teslim tablosu") ama raporda üç ayrı tablo basıyor | `schema.js` 1800 · `app.js` 20983 | Kullanıcı üç tabloyu ayrı yönetemiyor |
| 9 | `levelIntro` içinde rapora giren **kullanıcı talimatı** var: "…bu bölüm kapatılabilir." | `app.js` 437 | Raporda bilirkişiye talimat görünür |
| 10 | Yeni dosyada bütün bölümler açık; uzmanlar çoğunu arşivliyor | `schema.js` 1626, 1638 | Rapor gereksiz uzun |

Kapakta sayfa kırılması **vardır**: DOCX `pageBreakPara`, UDF `<page-break>`
üretir; `rapor-tutarlilik-testi` "kapak kendi sayfası (UDF +1 kırı)" diye
korur (`tools/rapor-tutarlilik-testi.mjs` 2721-2723). UYAP editöründe sayfa
sınırı görünmüyorsa bu, büyük olasılıkla editörün sürekli görünümü veya
sürümüdür; yazdırma/PDF önizlemesinde doğrulanmalıdır.

---

## 1. Ölçüm yöntemi ve sınır

1. `assets/app.js` içindeki üç üretici okundu: `renderReport()` (HTML),
   `docxXml()` (DOCX), `udfDocument()` (UDF).
2. Bölüm/parça/sütun tanımları `assets/schema.js` içinde okundu.
3. Kapak CSS'i `assets/reading-layer.css` içinde okundu.
4. `tools/rapor-tutarlilik-testi.mjs` içindeki kapak, UDF tablo ve sayfa
   kırılması testleri okundu.
5. UDF hücre kenar bitmaskesi için açık kaynak UDF serileştiricisinin
   `borderSpec` tanımı karşılaştırıldı: `1=üst, 2=sağ, 4=alt, 8=sol`.
   Buna göre `3` = üst + sağ; tam çerçeve `15`'tir.

**Sınır:** Gerçek UYAP editörü bu ortamda yok. UDF'in ekranda nasıl
göründüğüne dair son söz, UYAP'ta açılıp doğrulanmadan söylenemez. Bu belgede
"UDF'te şöyle görünür" denmez; XML'in ne ürettiği söylenir.

---

## 2. Kapak

### Bugünkü durum

| Çıktı | Hizalama | Sayfa kırılması |
|---|---|---|
| HTML önizleme | `paper-cover` ortalı; `paper-cover-meta` **sola yaslı** (`reading-layer.css` 5120-5126) | `.paper-page-break` var |
| DOCX | Bütün satırlar `align: 'center'` (`app.js` 24351-24368) | `pageBreakPara` var |
| UDF | Bütün satırlar `align: 1` (`app.js` 25169-25186) | `<page-break>` var |

Yani "UI ile DOCX/UDF tutarsız" gözlemi **doğru**: metin aynı, hizalama farklı.
"UDF'te sayfa ayrımı yok" gözlemi ise kodla doğrulanmadı; kırılma üretiliyor.

### Öneri

1. **Tek kapak düzeni modeli:** `reportCoverModel()` yanına `coverLayout`
   (hizalama, üst boşluk, satır aralığı) eklenip üç üretici de bu modeli
   kullansın. Bugün hizalama üç yerde ayrı yazılı.
2. **Yatay hizalama için iki seçenek:**
   - **A (basit):** Üç çıktıda da her satır ortalı. HTML'de
     `paper-cover-meta { text-align:center }` yapılır.
   - **B (kitap kapağı):** Blok ortalanır, satırlar sola yaslı kalır. HTML
     bugün böyle; DOCX/UDF'te kenarlıksız, ortalanmış iki sütunlu tablo veya
     tek hücreli ortalanmış tablo gerekir.
   Önerim **B**: etiket–değer satırları sola yaslı okunur, blok sayfada
   ortalanır; resmî kapaklarda daha düzenli durur.
3. **Dikey ortalama:** Gerçek A4 dikey ortalama için DOCX'te kapak bölümüne
   ayrı `sectPr` + `w:vAlign w:val="center"` gerekir; UDF'te doğrulanmış
   dikey hizalama alanı yok. Bu yüzden **önce yaklaşık** çözüm önerilir:
   üç çıktıda ortak `kapak üst boşluğu` (ör. 40–50 mm). "Tam ortalandı"
   denmez; ayarlanabilir üst boşluk denir. Gerçek dikey ortalama istenirse
   yalnız DOCX için yapılır, UDF için garanti verilmez.
4. **"Kitap düzeni" hazır profili:** Kapak + içindekiler + sade gövde tek
   tıkla. Kapak varsayılanı bugün kapalı (`schema.js` 668); bu profil
   kullanıcıya "kitap gibi" seçenek sunar, varsayılanı zorla değiştirmez.

### Karar sorusu

- Kapakta **A** (her satır ortalı) mi, **B** (blok ortalı, satırlar sola
  yaslı) mi?
- Dikey ortalama **yaklaşık üst boşluk** mu, yoksa DOCX'te gerçek ortalama
  (UDF'te garanti yok) mu?

---

## 3. Künye tablosu

### Bugünkü durum

- DOCX'te `wTable(..., { header:false, shadeFirstCol:true })`: açık gri ilk
  sütun, ince çerçeve, satır dolgusu (`app.js` 24372-24376, `wTable` 24151).
- UDF'te `table(idRows, [170,340], { header:false, shadeFirstCol:true })`
  çağrılıyor (`app.js` 25191). Hücre XML'i:
  `border="borderCell" borderSpec="3"` (`app.js` 25148).
- `borderSpec="3"` = **üst + sağ** kenar. Tam çerçeve değil. Hücrede
  `borderColor`, `borderWidth`, `borderStyle` yok; bu yüzden hücre kenarı
  varsayılan siyaha düşebilir.
- UDF üreticisi `tableStyle` ayarını **kullanmıyor** (`app.js` 25101 yorumu).
  DOCX'te `grid / lines / plain` var (`wTable` 24170-24179); UDF her zaman
  aynı çerçeveyi kuruyor.

Bu, "DOCX'te gri/beyaz/kenarlıklı, UDF'te yalnız düz çizgiler" gözleminin
teknik nedenidir. Üçüncü bir stil uydurmak gerekmez; **mevcut stilin UDF'te
doğru uygulanması** yeterlidir.

### Öneri

1. Hücrede `borderSpec="15"` (tam çerçeve), `borderColor`, `borderWidth`,
   `borderStyle` birlikte yazılsın.
2. UDF üreticisi `fmt.tableStyle` değerini okusun:
   - `grid` → `borderSpec=15`
   - `lines` → `borderSpec=5` (üst + alt)
   - `plain` → `borderSpec=0`, kenarlık yok
3. `shadeFirstCol` dolgusu korunsun; gerekirse nötr temada ilk sütun
   `EAF0F6`, gövde `FFFFFF/F8FAFC` aynı kalsın.
4. Test: UDF çıktısında `borderSpec="15"` ve hücre `borderColor` aransın;
   yalnız `fillColor` aramak yetmez (bugünkü test 2179-2182 yalnız dolguyu
   kontrol ediyor).

### Karar sorusu

- Künye için varsayılan **grid** (tam çerçeve) mi, **lines** (yalnız yatay)
  mı, **plain** (çizgisiz) mi olsun? Üçü de mevcut; yeni stil gerekmiyor.

---

## 4. Görevlendirme

### 4.1 "Görevlendirme" iki kez

`assignmentLeadText()` şu cümleyi üretir:

> `Görevlendirme: 19.11.2026 tarihli yazı ile yapılmıştır.`

`assignmentInfo` parçasının `label` değeri boş, `headLabel` değeri
"Görevlendirme" (`schema.js` 1678). "Birleşik" gösterimde etiket boş olduğu
için tekrar yok. "Alt başlıklı" gösterimde başlık "Görevlendirme" olur,
altında yine "Görevlendirme:" ile başlayan paragraf gelir. Gözlem bu yüzden
doğru.

**Öneri:** `assignmentLeadText(c, { headed })` parametresi eklensin. Alt
başlıklı modda cümle "19.11.2026 tarihli yazı ile yapılmıştır." veya
"Görev, 19.11.2026 tarihli yazı ile verilmiştir." olsun; "Görevlendirme"
sözcüğü başlıkta kalsın. Birleşik modda bugünkü cümle korunsun.

### 4.2 Çok paragraflı metin düzleşiyor

- HTML: `esc(p.text)` tek `<p>` içinde; satır sonları HTML'de boşluğa düşer
  (`app.js` 23630 civarı).
- DOCX: `wP(p.text)` `\n` karakterini `<w:br/>` yapar; paragraf değil, satır
  kırması üretir (`wP` 24090 civarı).
- UDF: `paragraph(p.text)` içindeki `addText()` `\r\n` → boşluk yapar
  (`app.js` 25035); yani paragraflar tamamen düzleşir.

**Öneri:** Üç üretici de `narrativeParagraphs()` kullansın. Bu yardımcı
zaten yöntem/sonuç/limits metinlerinde kullanılıyor (`app.js` 21667, 23821,
24573, 25359). Görev, kapsam, inceleme konusu ve cevap metinleri de aynı
yardımcıdan geçsin. Boş satırla ayrılan paragraflar korunur; tek satır
kırları paragraf olur.

### 4.3 "Kapsam ve sınırlar" / "Kapsam yorumu" etiketleri

Bugün görevlendirme parçaları:

| Anahtar | Etiket | Alt başlık |
|---|---|---|
| `assignmentInfo` | (boş) | Görevlendirme |
| `subject` | Teknik inceleme konusu | İnceleme konusu |
| `scope` | Kapsam ve sınırlar | Kapsam ve sınırlar |
| `scopeNote` | Kapsam yorumu | Kapsam yorumu |

`scopeNote` otomatik üretiliyor (`app.js` 3246-3253): görev metninde
görüntü/resim geçiyorsa veya dosyada video/resim varsa. Kullanıcı bunu
"Kapsam yorumu" etiketiyle ayrı parça olarak görüyor.

**Öneri:**
- Etiket **"Kapsam değerlendirmesi"** veya **"Kapsam notu"** olsun; "yorum"
  hukuki yorum izlenimi veriyor.
- Otomatik metin, kullanıcının `assignmentScope` alanına **yazılmasın**.
  Dosya → Kapsam kartında **salt okunur önizleme** olarak gösterilsin;
  istenirse "Metne ekle" düğmesiyle kullanıcı bilinçli olarak eklesin.
- Birleşik gösterimde ayrı etiket basılmasın; kapsam paragrafının ardından
  ikinci paragraf olarak gelsin. Böylece "Kapsam ve sınırlar" ile "Kapsam
  yorumu" iki ayrı başlık gibi görünmez.

### 4.4 Dosya menüsü alan sırası

Dosya sayfası sekmeleri bugün: Künye, Görev, Taraflar, Bilirkişi, Ekip,
Kişiler, Kapsam, Fizikî dosya, Arşiv. Rapor sırası ise künye → görev →
sorular → maddi unsurlar → yöntem → delil… Bu ikisi birebir aynı olmak
zorunda değil; biri veri girişi, diğeri sunuş sırasıdır.

**Öneri:** Dosya sayfasında **"Rapor sırası"** küçük bir yol gösterici
şerit olsun; alanların kendisi zorla taşınmasın. Kullanıcı "bu alan raporda
nerede?" sorusunu tek bakışta görsün. İstenirse "Kapsam" sekmesi "Görev"
ile birleştirilip sıra görev → kapsam → sorular olur.

---

## 5. Sorular ve cevaplar

### Bugünkü durum

- Sorular ve cevaplar **İnceleme** sayfasında (`#view-audio .review-questions`).
- Dosya sayfasında yalnız kapsam metni var.
- Soru alanları standart `<textarea>`; `input` olayında model güncelleniyor
  ve `persist()` çağrılıyor (`app.js` 27731-27745). Kodda her tuşta listeyi
  yeniden çizen bir yol görünmüyor.

### "Mouse ile basılı tutmadan yazamıyorum" gözlemi

Kodda bunu doğrulayan bir yol bulunamadı. `renderQuestions()` yalnız soru
ekleme/silme/öneri gibi işlemlerde çağrılıyor; `input` olayında çağrılmıyor.
Bu yüzden bu bir **ortam/klavye/odak** sorunu olabilir. Kesin teşhis için
şunlar gerekir:

1. Tarayıcı ve sürüm (Chrome/Edge/Firefox, masaüstü/mobil).
2. Sorun yalnız Sorular sekmesinde mi, yoksa bütün metin alanlarında mı?
3. Alana tıklayınca imleç görünüyor mu; yazı yalnız fare basılıyken mi
   giriyor?
4. Aynı sorun "Dosya notları" veya "Yöntem" alanında da oluyor mu?

Bu bilgilerle gerçek Chromium'da yeniden üretilip düzeltilir. Şimdiden kod
değiştirmek yanlış olur.

### Sorular Dosya'ya mı taşınsın?

**Öneri:** Veri girişi ile çalışma alanını ayır:
- **Dosya → Görev/Kapsam:** "Mahkemenin soruları" (görevlendirme verisi).
- **İnceleme → Sorular:** aynı soruların salt okunur listesi + cevap,
  gerekçe, dayanak alanları.

Böylece "soruyu nerede yazacağım?" sorusu kalmaz; cevap yine çalışma
ekranında verilir. Alternatif: her iki yerde de düzenlenebilir kalsın ama
Dosya'dan İnceleme'ye "Cevaplamaya git" bağlantısı olsun. Bu daha az iş.

### Cevaplar bölümü soruyu tekrar ediyor

Bugün "Sorular" bölümü soruları aynen listeliyor; "Cevaplar" bölümü her
soruyu başlık olarak tekrar yazıp altına cevabı, gerekçeyi ve dayanağı
koyuyor (`app.js` 23888-23905). Bu bilinçli olabilir; ancak uzun sorularda
tekrar yaratıyor.

**Öneri (iki seçenek):**
- **A:** "Sorular" bölümü kalsın; "Cevaplar"da yalnız `1.`, `2.` numarası ve
  kısa soru özeti kullanılsın.
- **B:** İki bölüm tek "Sorular ve cevaplar" bölümünde birleşsin; her soru
  bir kez yazılsın, altında cevap olsun. Bakanlık "soruları sırasıyla
  cevapla" dediği için bu daha okunur olabilir.

---

## 6. Bölüm adları: kısa mı, uzun mu?

Bugün rapor başlıkları resmî ve uzun:
"KAYIT BAZINDA BULGULAR VE DEŞİFRE", "BİLİRKİŞİDEN GÖZLEMLENMESİ VE
İNCELENMESİ İSTENEN MADDİ UNSURLAR" vb. Daha önce arayüzde kısa adlar
kullanılıyordu; v2.5xx'te "iskelet listesi = sayfa başlığı" kuralı getirildi
(`app.js` 32237). Yani kısa adlar bilinçli olarak kaldırıldı.

**Öneri:** İki adı ayır:
- `title` → **rapor başlığı**, resmî ve uzun kalsın.
- `shortTitle` → **yalnız arayüz** (ray, ağaç, çip, mobil başlık) için kısa
  ad. Tam başlık `title` özniteliğinde/ipucunda görünsün.

Örnek eşleme:

| Uzun başlık | Arayüz kısa adı |
|---|---|
| KAYIT BAZINDA BULGULAR VE DEŞİFRE | Bulgular |
| BİLİRKİŞİDEN GÖZLEMLENMESİ VE İNCELENMESİ İSTENEN MADDİ UNSURLAR | Maddi unsurlar |
| KAYIT KÖKENİ VE TESLİM BİLGİLERİ | Kayıt kökeni |
| ZARF/AMBALAJ AÇMA, KAPATMA VE MÜHÜRLEME TUTANAĞI | Zarf/ambalaj |
| DOSYA TEKNİK ENVANTERİ | Envanter |
| GÖREVLENDİRME SORULARINA CEVAPLAR | Cevaplar |
| ANLAŞILABİLİRLİK VE TEKNİK SINIRLILIKLAR | Sınırlılıklar |

Bu, "raporda resmî dil, arayüzde hızlı gezinme" dengesini kurar. Rapor
metni değişmez; yalnız arayüz etiketi kısalır. Yeni bir test, rapor
başlığının `title`dan, arayüz etiketinin `shortTitle`dan geldiğini korur.

---

## 7. Dosya teknik envanteri

### 7.1 Bugünkü yapı

`fileInventory` altı parçaya ayrılmış (`schema.js` 1688-1696):
Giriş · Dijital ortam özeti · Dizin ve dosya ağacı · İncelenmeyen dosyalar ·
Dosya tablosu · Notlar. Ağaç `├─ / └─ / │` ile gerçek ağaç gibi çiziliyor
(`inventoryTreeLines`, `app.js` 20586). Ses/video dosyaları takma adla,
ses dışı dosyalar özgün adla yazılıyor (`inventoryDisplayName`, 20611).

### 7.2 Takma ad tutarsızlığı — gerçek hata

| Yer | Ses/video | Ses dışı | Kod |
|---|---|---|---|
| Dizin ağacı | `KAYIT-xx` | özgün ad | `inventoryDisplayName` 20611 |
| Dosya tablosu | `KAYIT-xx` | — | `inventoryRows` 15290 |
| İncelenmeyen dosyalar | **ham ad** | **ham ad** | `unexaminedRows` 14420, 14430 |
| Mükerrer tablosu | birincil `KAYIT-xx`; kopya **ham ad** | — | `duplicateReportModel` 15275 |

Yani gözlem doğru: aynı raporda bazı yerler takma ad, bazı yerler özgün ad
kullanıyor. "İncelenmeyen dosyalar" tablosunda video satırı da özgün adla
görünüyor; oysa ağaçta aynı video `KAYIT-xx`.

**Öneri:**
1. Tek bir `fileDisplayName(c, file)` fonksiyonu olsun; ağaç, incelenmeyen
   tablo, mükerrer tablo ve dosya tablosu aynı fonksiyonu kullansın.
2. Varsayılan politika netleşsin:
   - **P1 (bugünkü niyet):** ses/video `KAYIT-xx`; ses dışı özgün ad.
   - **P2 (tam gizlilik):** bütün dosyalar `DOSYA-01`, `DOSYA-02`…
   - **P3 (karma):** ses/video `KAYIT-xx`; ses dışı `BELGE-01`…
3. Ağaçta tür etiketi görünsün: `[SES] KAYIT-01`, `[VİDEO] KAYIT-02`,
   `[BELGE] dilekçe.pdf`. Böylece "neden bazıları KAYIT, bazıları ad?"
   sorusu kendiliğinden yanıtlanır.
4. "İncelenmeyen dosyalar" tablosunun adı **"İncelenmeyen / kısmen
   incelenen dosyalar"** olsun; video satırı "yalnız ses kanalı incelendi"
   diyor, tam "incelenmedi" değil.

### 7.3 Mükerrer tablosu

Bugün mükerrer tablosu `fileInventory` içindeki "Dosya tablosu" parçasına
ekleniyor (`app.js` 21205); ayrı parça değil, `REPORT_COLUMN_TABLES` içinde
sütun tanımı yok. Bu yüzden aç/kapat ve sütun seçimi yapılamıyor.

**Öneri:** `fileInventory` parçalarına **"Mükerrer kayıtlar"** ekle:
`intro · disk · tree · unexamined · records · duplicates · notes`.
`REPORT_COLUMN_TABLES.duplicates = ['name','match','sha256','basis']` olsun.
Böylece kullanıcı mükerrer tablosunu ayrı kapatabilir, sütunlarını
seçebilir. Aynı SHA-256 bilgisi raporda kalır; veri silinmez.

### 7.4 Ağaç yapısı daha okunur olabilir mi?

Bugünkü ağaç doğru ama "hangi dosya ne?" sorusu için tür etiketi yok.
**Öneri:**
- Kök: `■ Dijital ortam 1 · Kingston DataTraveler` (bugün var).
- Dizin: `├─ 2026/` (bugün var).
- Dosya: `├─ [SES] KAYIT-01 · 12,4 MB` (tür etiketi eklenir).
- 80 satır sınırı ve "tam liste delil paketindedir" notu korunur.

### 7.5 İsimlendirme: maddi unsur / materyal / envanter / ön envanter

Bunlar **dört ayrı şey**; isim karışıklığı buradan geliyor:

| Kavram | Ne soruyu yanıtlar | Nerede |
|---|---|---|
| Maddi unsurlar | Mahkeme neyin gözlemlenmesini/incelenmesini istedi? Ne teslim alındı? | `examinedItems` |
| Materyal teslim ve iade tutanağı | Fizikî dosya/USB kimden, ne zaman, hangi durumda teslim alındı ve iade edildi? | `handoverRecord` |
| Dosya teknik envanteri | Hangi dosya, hangi biçim/boyut/kanal/SHA-256? | `fileInventory` |
| Ön envanter / tespit tutanağı | İnceleme öncesi dosya türleri, sayılar, SHA-256 ve hangi uzmanlık gerekebilir? | Kapsam yazıları |

**Öneri:** Uygulama içi Yardım'a bu dört satırlık sözlük eklensin. Rapor
başlıkları resmî kalsın; arayüzde kısa adlar kullanılsın. Böylece "materyal
mi, envanter mi?" sorusu kalmaz.

### 7.6 Takma adın hukuki izi

Takma ad kullanmak, dosyanın gerçek adını rapordan çıkarır. Eşleme bugün
yalnız `.akis` paket manifestinde (`packageCaseEntry`) tutuluyor. Rapor tek
başına mahkemeye sunulursa `KAYIT-01`in hangi dosya olduğu rapordan
anlaşılamaz. Bu bir **izlenebilirlik** sorunudur; hukuki nitelendirme
değildir.

**Öneri (üç seçenek):**
1. **Ayrı eşleme tutanağı:** `KAYIT-01 ↔ özgün dosya adı` tablosu, "yalnız
   mahkeme için" ibareli ayrı UDF/DOCX. Rapor gövdesinde yer almaz; ek
   olarak verilir. Gizlilik ile denetlenebilirliği birlikte korur.
2. **Manifest atfı:** Envanter notuna "Takma ad–özgün ad eşlemesi delil
   paketi manifestinde tutulur." cümlesi eklenir. Paketle birlikte sunulursa
   iz vardır; tek başına raporda yoktur.
3. **Sınırlı eşleme:** Yalnız ses/video için `KAYIT-xx`; ses dışı dosyalar
   zaten özgün adıyla. Bu, bugünkü P1 politikasıdır.

Hukuki görüş için avukat/merci değerlendirmesi gerekir; uygulama yalnız
teknik izi üretir.

---

## 8. Delil bölümleri

### 8.1 Kayıt kökeni tablosunda tekrar

`originRows()` her materyal için bir satır üretir (`app.js` 17394). Aynı
USB'den gelen 10 dosya, aynı teslim eden/tarih/yer bilgisini 10 kez yazar.
Bu, veri modelinin sonucudur: teslim bilgisi materyal düzeyinde tutuluyor.

**Öneri:** İki düzeyli sunum:
- **Teslim bilgileri (ortam düzeyi):** ortam türü, etiket, teslim eden,
  tarih, yer, dosya sayısı, bağlı kayıtlar.
- **Kayıt bazında beyan:** kayıt, kayıt cihazı, kayıt tarihi, dosya zamanları.

Böylece teslim bilgisi bir kez yazılır; kayıt bazında yalnız gerçekten
değişen alanlar kalır. Veri modeli değişmeden, rapor modeli iki tabloya
ayrılabilir. Alternatif: aynı tabloda "Teslim grubu" sütunu ve birleşik
hücre; ancak DOCX/UDF'te birleşik hücre bakımı daha zordur.

### 8.2 Delil edinme ve bütünlük tekrarı

`acquisitionRows()` cihaz/yöntem/operatör/hash durumu; `integrityRows()`
kayıt/SHA-256/doğrulama/zincir yazar (`app.js` 14657, 21552). Hash durumu
iki tabloda da görünür. Uzmanlar bu tabloları çoğu zaman eklemiyor.

**Öneri:**
- `acquisition` tablosundan `hashState` sütunu çıkarılsın; hash doğrulaması
  yalnız `integrity` tablosunda kalsın.
- İki bölüm varsayılan **kapalı** olsun (biri zaten kapalı: `integrity`
  `def:false`). `acquisition` yalnız delil paketi varsa ve kullanıcı açarsa
  çizilsin.
- İstenirse tek "Delil edinme ve bütünlük" bölümünde iki alt tablo olarak
  birleştirilsin. Bu, tekrarı azaltır.

### 8.3 Materyal teslim tutanağı parçaları

Rapor üç tablo basıyor: "Fizikî dosya teslimi", "Teslim alınan fizikî
materyaller", "Fizikî dosya iadesi" (`app.js` 20983-21000). Bölüm
ayarlarında ise tek parça var: "Teslim tablosu" (`schema.js` 1800). Bu
yüzden kullanıcı üç tabloyu ayrı açıp kapatamıyor.

**Öneri:** `handoverRecord` parçaları:
`intro · handover · items · return · notes`. Her parça kendi tablosunu
yönetsin; `physicalItems` sütun çipleri `items` altında kalsın. Böylece
"teslim tablosu" adı da üç ayrı tabloya ayrılır.

### 8.4 Zarf/ambalaj sırası

Bugünkü sıra: köken → zarf → gömülü → edinme → bütünlük. Bu, olay
kronolojisine uygun: teslim → açma → edinme → bütünlük. **Sıra doğru.**
Ancak `handoverRecord` sonda (kayıtlar grubunda). Fizikî teslim, kayıt
kökeninden önce gelmeli.

**Öneri:** Varsayılan sıra:
`künye → görev → sorular → maddi unsurlar → yöntem → materyal teslim →
kayıt kökeni → zarf → gömülü → edinme → bütünlük → bulgular…`
`handoverRecord` "kayıtlar" grubundan "delil" grubuna alınsın. Kullanıcı
sırası yine değiştirebilir.

### 8.5 Varsayılan arşiv / sade düzen

`DEFAULT_ARCHIVED_SECTIONS = []` (`schema.js` 1626); yeni dosyada bütün
bölümler açık. "Sade rapor" preset'i 11 bölüm açık bırakıyor
(`SADE_REPORT_SECTION_KEYS`, 1638): künye, görev, sorular, maddi unsurlar,
envanter, yöntem, bulgular, sınırlılıklar, cevaplar, sonuç, imza. Bu preset
`origin`, `packagingRecord`, `handoverRecord` ve `speakers`ı da kapatıyor;
bazı uzmanlar için bu fazla sade olabilir.

**Öneri — üç profil:**

| Profil | Açık bölümler | Kime |
|---|---|---|
| **Tam** | 27 bölüm | Denetim/ek rapor isteyen |
| **Dengeli (öneri)** | künye, görev, sorular, maddi unsurlar, köken, zarf, yöntem, bulgular, konuşmacılar, cevaplar, sınırlılıklar, sonuç, materyal teslim, envanter, imza (15) | Çoğu mahkeme raporu |
| **Sade** | mevcut 11 bölüm | Kısa rapor |

Yeni dosya varsayılanı **Dengeli** olabilir; "Tam" ve "Sade" tek tıkla
seçilir. Bu, "uzmanlar çoğunu arşivliyor" geri bildirimini karşılar; veri
silinmez.

---

## 9. Bulgular bölümü

### 9.1 Başlık

"KAYIT BAZINDA BULGULAR VE DEŞİFRE" uzun ama açıklayıcı. Bakanlık
şablonunda birebir bu başlık yok. **Öneri:** Rapor başlığı
**"BULGULAR VE DEŞİFRE"** olsun; "kayıt bazında" ifadesi giriş cümlesinde
kalsın. Arayüz kısa adı **"Bulgular"**.

### 9.2 Video dosyaları

Video konteynerleri materyal olarak alınıyor; yalnız ses kanalı çözülüyor
(`isVideoMaterial`, `app.js` 14303). Bulgular kayıt başlığında yalnız
"Süre · Biçim · bölüm sayısı" yazıyor (`recordMetaText`, 17533); "video,
yalnız ses" bilgisi yok. Envanter notunda var (`videoAudioNote`), ama
bulgularda yok.

**Öneri:** Video materyalde kayıt başlığının altına tek satır eklensin:
> Video dosyası: yalnız ses kanalı çözümlenmiştir; görüntü incelenmemiştir.

İstenirse `segments` tablosuna **"KAYNAK"** sütunu (`Ses` / `Video — ses
kanalı`) eklenebilir; varsayılan kapalı olsun.

### 9.3 Ses dışı dosyalar

Resim/PDF/DOC/XLS gibi dosyalar "Dosya teknik envanteri → İncelenmeyen
dosyalar" tablosunda listeleniyor (`unexaminedRows`, 14402). Doğru yer
burasıdır; bulgulara ayrıca konmaz. Kapsam notunda da açıkça yazıyor
(`scopeImageNote`, `scopeOtherNote`). **Ek iş gerekmiyor**; yalnız tablo
adı "İncelenmeyen / kısmen incelenen dosyalar" olabilir.

### 9.4 Zaman aralığı / zaman damgası

Bugün `tcRange(a,b)` her zaman `SS:DD:ss.mmm – SS:DD:ss.mmm` yazıyor
(`app.js` 17768, `timecode` 16409). Yani başlangıç + bitiş birlikte.

**Değerlendirme:** Deşifre tablosunda **bitiş zamanı gerekli**:
- Bölümün kapsadığı aralığı tanımlar.
- Dinleme/doğrulama sırasında "nerede başlıyor, nerede bitiyor?" sorusunu
  yanıtlar.
- Başlangıç tek başına, özellikle sessizlik/kesinti varsa yanıltıcı olur.

Bu yüzden **başlangıç tek başına önerilmez**. Ancak biçim seçeneği
olabilir:
- **Tam:** `00:03:56.660` (bugünkü; hizalama iyi).
- **Kısa:** `03:56.660` (saat sıfırsa iki sıfırı at).
- **Saatli:** `1:03:56.660` (saat varsa tek hane).

Kısa biçim yalnız **bütün kayıtlar 1 saatten kısaysa** uygulanırsa tablo
içinde tutarlı olur. Aksi hâlde bazı satırlar iki, bazıları üç haneli olur.
Bu bir "Rapor → Biçim → Zaman kodu" ayarı olabilir; varsayılan **Tam**
kalır, mevcut testler değişmez.

### 9.5 "İncelenemeyen kayıtlar" ile "İncelenmeyen dosyalar"

İki ayrı tablo var:
- Bulgular → **İncelenemeyen kayıtlar**: 0 bayt/bozuk ses kaydı
  (`unanalyzedRows`, 17542).
- Envanter → **İncelenmeyen dosyalar**: ses dışı/video (`unexaminedRows`).

Adlar birbirine çok yakın. **Öneri:** Bulgular'daki ad
**"Çözümlenemeyen kayıtlar"** olsun; envanterdeki ad
**"İncelenmeyen / kısmen incelenen dosyalar"** kalsın. Böylece karışmaz.

---

## 10. Metinler

### 10.1 Ses seviyesi açıklaması

`levelIntro` (`app.js` 436-437) çok uzun ve sonunda **rapora girmemesi
gereken bir kullanıcı talimatı** var:

> "Görevlendirme yalnız deşifre ile sınırlıysa bu bölüm kapatılabilir."

Bu, bilirkişiye ekran talimatıdır; mahkemenin okuyacağı raporda yer
almamalı. Ayrıca metin dBFS/dB SPL ayrımını, pencere yöntemini ve
sınırlamaları tek paragrafta anlatıyor; okuyucu için ağır.

**Öneri:**
- Rapora giren metin 2–3 cümle olsun:
  > "Bu tablo, kayıtların tepe ve RMS düzeylerini dBFS (0 dBFS = tam ölçek)
  > cinsinden gösterir; kalibre edilmiş dB SPL ölçümü değildir. Değerler
  > yalnız düzey ve kırpılma durumunu gösterir; kaydın içeriğini veya
  > güvenilirliğini tek başına kanıtlamaz. Ölçüm yapılmamış kayıt tabloya
  > girmez."
- "Görevlendirme yalnız deşifre ile sınırlıysa bu bölüm kapatılabilir"
  cümlesi **yalnız düzenleyici ipucuna** taşınsın.
- Ayrıntılı yöntem (pencere, RMS dağılımı, montaj tespiti değildir) Yöntem
  bölümüne veya Yardım'a taşınsın.

### 10.2 Sınırlılıklar

`limits` bölümü `limitsIntro` + `scopeParagraphs` + kullanıcı metni +
ölçülen satırlar basıyor (`app.js` 23907-23920). `scopeParagraphs` içinde
"Bu rapor 56.12 kapsamındadır; görüntü/resim incelenmemiştir" cümlesi var
(`scopeIntro`, 386). Bu cümle **doğru ve gerekli**; 56.12 dışına çıkmıyor,
aksine sınırı koruyor. Ancak aynı kapsam bilgisi görevlendirme bölümünde
`scopeNote` olarak da geçebilir.

**Öneri:** Kapsam cümlesi **bir yerde** kalsın:
- Görevlendirme bölümünde kapsam paragrafı varsa, sınırlılıklarda yalnız
  ölçülen sınırlılıklar yazılsın.
- Kapsam paragrafı yoksa, sınırlılıklarda kapsam cümlesi kalsın.
Böylece aynı cümle iki kez basılmaz.

### 10.3 Hukuki ve yöntemsel dayanaklar

`annexLegalText` (`app.js` 517-523) beş paragraflık uzun bir çerçeve:
genel kanunlar, resmî rehberler, zorunluluk/yöntemsel tercih ayrımı,
uluslararası standartlar. Kullanıcının sorduğu iki paragraf buradadır.

**Değerlendirme:**
- "Milisaniyeli zaman damgası, SHA-256, iki aşamalı dinleme… kanunda tek
  tip zorunlu form değildir" cümlesi **yanlış değil**; savunmacı bir
  açıklama. Ancak her raporda gerekli değil; raporu hukuki tartışmaya
  çekiyor.
- "Uluslararası teknik rehberler kullanılmışsa tam künye yazılmalıdır"
  cümlesi yalnız **gerçekten kullanıldıysa** anlamlı. Kullanılmadıysa
  raporda durması gereksiz.
- "Ceza muhakemesinde ses/görüntü kaydına ilişkin özel hükümler her dosyaya
  otomatik uygulanmaz" cümlesi bir **hukuki yorum**dur; bilirkişi raporunda
  yer almaması daha güvenli olabilir. Mercie bırakılmalı.

**Öneri:**
- Rapora giren metin kısa olsun:
  > "Bu rapor 56.12 uzmanlık alanı kapsamında hazırlanmıştır. Uygulanacak
  > usul hükümleri ve hukuki nitelendirme görevlendiren mercie aittir.
  > [Varsa kullanılan standart: tam ad, sürüm/tarih]."
- Uzun çerçeve, zorunluluk/tercih ayrımı ve uluslararası standart rehberi
  **Yardım/arayüz** metnine taşınsın.
- Bölüm varsayılan **kapalı** olsun (`def:false`); isteyen açar.
- Mevzuat künyeleri yayın öncesi güncel Resmî Gazete metniyle doğrulansın;
  uygulama doğrulanmamış madde yazmaz.

### 10.4 Gerekçeli sonuç

`conclusion` metni `narrativeParagraphs` ile paragraflara ayrılıyor
(`app.js` 23964, 24735, 25534). Yani boş satırla yazılan paragraflar
korunuyor. Ancak rapor gövdesinde **ilk satır girintisi** yok; üst yazıda
var (`docxLetterXml` 24280 civarı). Kullanıcı "paragraf/girinti
kullanmıyoruz" diyor.

**Öneri:** Gerekçeli sonuç ve yöntem gibi anlatı paragraflarına isteğe bağlı
**1,25 cm ilk satır girintisi** eklensin (HTML `text-indent`, DOCX
`w:ind firstLine`, UDF `firstLineIndent`). Varsayılan açık olabilir; tablo
ve listeler etkilenmez. Bu, resmî rapor görünümünü güçlendirir.

### 10.5 İmza, e-imza, üst yazı

- Üst yazıda "Bilgilerinize arz ederim." + imza bloğu var
  (`LETTER_TEXT.closing`, 22290).
- Raporda ayrı imza bloğu var (ad, unvan, sicil, uzmanlık, tarafsızlık);
  "Gereğini arz ederim." yok.
- Uygulama e-imza üretmiyor; bu doğru (`physicalSignatureNote`, 606).

**Değerlendirme:** Üst yazı + ek rapor birlikte sunuluyorsa iki imza
normaldir. Rapor tek başına sunulacaksa "Gereğini arz ederim." eklenmesi
düşünülebilir; ancak bu bir tercih. **Öneri:** "Rapor kapanış cümlesi"
ayarı (varsayılan kapalı) eklenebilir.

**85/13 notu:** Bilirkişilik Yönetmeliği m. 85/13, güvenli elektronik imza
ile imzalanan belgede ayrıca fiziki nüsha/mühürleme aranmayabileceğini
düzenler. Bu, rapor gövdesine değil **teslim kontrol listesine** bilgi
notu olarak eklenmeli; somut merci uygulaması esas alınmalıdır. Metin
hukuki görüş olarak değil, "merciin uygulamasına göre" kaydıyla yazılmalı.

### 10.6 Birleşik dosya ve dosya adları

- Bugün "Tüm belgeler" ZIP'i üst yazı + EK-1 + ekleri **ayrı** UDF/DOCX
  olarak üretiyor (`buildDocumentsZip`, 22707).
- Tek birleşik UDF/DOCX yok. E-imza tek dosyaya atılacağı için birleşik
  çıktı istenebilir; ancak UYAP'ta üst yazı ve eklerin ayrı yüklenmesi
  gerekebilir.

**Öneri:** Teslim penceresine **"Birleşik belge (üst yazı + rapor + ekler)"**
seçeneği eklensin; varsayılan kapalı. Yanına "UYAP'a ayrı ek yükleme
gerekiyorsa bu dosya yerine ayrı seti kullanın" notu yazılsın. Bu, mevcut
ZIP'i bozmaz.

**Dosya adı:** Bugün `EK-01_Bilirkisi_Raporu_<DosyaNo>_<Tarih>`
(`reportFileNameBase`, 22688). Rapor no (`R-2026-…`) dosya adında yok.
**Öneri:** İki numara da kullanılsın:
`EK-01_Bilirkisi_Raporu_<DosyaNo>_<RaporNo>_<Tarih>` veya rapor no ana,
dosya no ikincil. Hangi sıra tercih edilirse testle korunur. Çok uzun ad
istenmiyorsa yalnız rapor no kullanılabilir; ancak mahkeme dosya no ile
eşleştirdiği için ikisi birlikte daha izlenebilir.

---

## 11. Önerilen sürüm sırası (tek konu = tek sürüm)

Aşağıdaki sıra, **görsel/teknik hataları** içerik kararlarından ayırır.
Her sürümde önce kıran test, sonra düzeltme; üç çıktı eşitliği korunur.

| Sürüm | Konu | Kapsam |
|---|---|---|
| v2.568 | Kapak hizası + UDF tablo çerçevesi | `coverLayout`, `borderSpec=15`, hücre kenar renkleri, `tableStyle` UDF |
| v2.569 | Görevlendirme metni | Alt başlıkta tekrar, çok paragraflı metin, kapsam etiketi |
| v2.570 | Envanter takma ad tutarlılığı | Tek `fileDisplayName`, incelenmeyen/mükerrer tablo, tür etiketi |
| v2.571 | Mükerrer tablosu + materyal teslim parçaları | `duplicates` parçası/sütunları, `handoverRecord` üç parça |
| v2.572 | Varsayılan düzen | "Dengeli" profil, yeni dosya varsayılanı, sade/tam seçimi |
| v2.573 | Metin sadeleştirme | `levelIntro` talimatını çıkar, `legalBasis` kısalt/kapat, limits tekrarı |
| v2.574 | Zaman kodu + kısa adlar | Biçim ayarı, `shortTitle`, bulgular başlığı |
| v2.575 | Teslim/çıktı | Birleşik belge, dosya adında rapor no, 85/13 bilgi notu |

Bu sıra bağlayıcı değildir; kullanıcı bir konuyu öne alabilir veya atlar.

---

## 12. Karar bekleyen sorular

1. **Kapak hizası:** Her satır ortalı (A) mı, blok ortalı + satırlar sola
   yaslı (B) mi?
2. **Kapak dikey:** Yaklaşık üst boşluk mu, DOCX'te gerçek A4 dikey
   ortalama (UDF'te garanti yok) mı?
3. **Yeni dosya varsayılanı:** Tam (27) / Dengeli (15) / Sade (11)?
4. **Kısa adlar:** Arayüzde kısa ad kullanılsın mı? Hangi bölümler?
5. **Sorular:** Dosya → Görev/Kapsam'a mı taşınsın, İnceleme'de mi kalsın?
6. **Soru yazma hatası:** Tarayıcı/cihaz ve adımlar nedir? (Kodda yeniden
   üretilemedi.)
7. **Takma ad:** Yalnız ses/video mu, tüm dosyalar mı? Ayrı "kayıt eşleme
   tutanağı" istiyor musunuz?
8. **Zaman kodu:** Tam mı, kısa mı, ayar mı? Başlangıç tek başına yeterli
   görülüyor mu?
9. **Hukuki dayanak:** Kısa metin + varsayılan kapalı mı, mevcut uzun metin
   mi?
10. **Birleşik çıktı:** Tek UDF/DOCX istiyor musunuz? Dosya adında rapor no
    da olsun mu?
11. **İmza:** Rapora "Gereğini arz ederim." eklensin mi? 85/13 notu teslim
    kontrolüne mi girsin?
12. **Varsayılan kapak/içindekiler:** "Kitap düzeni" tek tık profil olarak
    sunulsun mu; varsayılan kapalı kalsın mı?

---

## 13. Kısa sonuç

- **Hemen düzeltilebilecek gerçek hatalar:** kapak hizası, UDF hücre
  kenarı, görevlendirme tekrarı, çok paragraflı metin, takma ad
  tutarsızlığı, mükerrer tablosu parçası, teslim tutanağı parçaları,
  `levelIntro` talimatı.
- **Karar gerektiren konular:** varsayılan bölüm seti, kısa adlar, soruların
  yeri, takma ad politikası, zaman kodu biçimi, hukuki dayanak uzunluğu,
  birleşik çıktı, imza kapanışı.
- **Kanıtlanmayan gözlem:** UDF'te kapak sayfa kırılması yok. Kod ve test
  kırılma üretildiğini gösteriyor; UYAP editöründe yazdırma/PDF önizlemesi
  ile doğrulanmalı.
