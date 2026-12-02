# Kullanıcı Akışı ve Bilgi Mimarisi Denetimi

> **Kapsam:** İlk açılış (sıfır veri), kabuk/gezinme, Dosya, Deliller, İnceleme,
> Rapor, Süreç, Ayarlar, Dosya menüsü, Notlar/Geri al.
> **Yöntem:** Temiz Chromium profili (IndexedDB + localStorage boş), gerçek
> ekran görüntüsü ve DOM metni; ardından kod yolu ve durum modeli incelemesi.
> **Durum (2026-12-02):** Teşhisin **v2.517 ve v2.518** kapsamı uygulandı; `akis-denetimi --kati` 0. Bu belge teşhis kaydı olarak kalır; sıradaki iş v2.519 (bkz. `docs/DEVIR_NOTU.md`).
>
> **Özgün durum:** Bu belge **teşhis**tir. Ürün kodu bu turda değiştirilmedi;
> hedef akış ve öncelik kullanıcı onayına sunulur.

## 0. Kısa cevap: hangi açıdan bakmak gerek?

Bu, tek bir “tasarım zevki” sorunu değildir. Sıralama şudur:

1. **Durum modeli (state model):** Uygulama “dosya yok” durumunu bilmiyor;
   ilk açılışta kendiliğinden **boş bir dosya** açıyor ve onu dolu gibi
   gösteriyor. Bu, gözlenen tutarsızlıkların **kök nedeni**.
2. **Bilgi mimarisi (IA):** Hangi bilgi/eylem **uygulama geneli**, hangisi
   **dosyaya bağlı**? Bugün Ayarlar, üst şerit ve durum çubuğu bu ayrımı
   yapmıyor.
3. **Görev akışı (task flow):** Bilirkişinin hangi bilgiyi hangi sırayla
   gireceği tanımlı değil; tüm çalışma alanları aynı anda açık ve her biri
   kendi başına başlatılabiliyor.
4. **Kabuk/gezinme:** Ray, üst şerit ve durum çubuğu aynı bilgiyi farklı
   yerlerde tekrar ediyor; “dosya seç” ile “yeni dosya” aynı satırda.
5. **Etkileşim ve etiketler:** “Yeni dosya”, “Dava”, “Paket”, “Geri al”,
   “Notlar” gibi sözcükler farklı anlamlarda kullanılıyor.
6. **Görsel tasarım:** Büyük boş paneller, gereksiz textbox’lar ve sıkışık
   üst şerit, yukarıdaki maddelerin **belirtisi**; tek başına düzeltilse
   sorun tekrar eder.

Kısaca: **önce durum modeli + bilgi mimarisi + görev akışı**, sonra kabuk ve
görsel düzen. Ters sırada yapılan tasarım, aynı karmaşayı daha güzel gösterir.

---

## 1. Sıfır veriyle ne görünüyor? (kanıt)

Temiz profilde uygulama açıldığında:

- Sol ray: **Özet, Dosya, Deliller (0), İnceleme, Rapor**, altta **Süreç**.
- Üst şerit: **“— Yeni dosya —”** açılır kutusu, kalem, **Dosya ▾**,
  “v2.516”, “Kayıt güncel”, “Hiç paket oluşturulmadı”,
  **“Dava: 2 KB · Model: 0 B · %0 dolu”**, notlar, **“↶ 0”**.
- Sayfa: **“Genel görünüm” / “Çalışmaya başlayın”**.
- Teslim paneli: **“Rapor tarihi 02.12.2026”**, **“Dosya açılışı
  02.12.2026 · 0 gün önce”**, **“Engelleyen 5 · Uzman 4 · Öneri 4”**.
- Dört KPI: **0 kayıt · 0 sn · 0 bölüm · %0**.
- Süreç: **“0/8 tamam”**, 1. adımda **“Eksik: 4”**, 6. adımda **“Engel: 5”**.
- Alt durum çubuğu: **“Henüz dosya yok — bilgi girin veya içe aktarın”**,
  “Teslim: —”, “0 kayıt”, “0 bölüm”, “model yüklenmedi”.

Aynı ekranda üç ayrı gerçeklik yan yana:

| Yer | Söylediği |
|---|---|
| Dosya seçici | “— Yeni dosya —” (sanki dosya varmış gibi) |
| Üst şerit | “Dava: 2 KB” (sanki dava verisi varmış gibi) |
| Durum çubuğu | “Henüz dosya yok” (doğru olan) |

**Rapor** görünümü sıfır veriyle açıldığında tam bir “BİLİRKİŞİ RAPORU”,
“RAPOR NO: R-2026-…”, “RAPOR TARİHİ”, içindekiler ve 27 bölüm iskeleti
gösteriyor; **UDF indir** ve **Word (.docx)** düğmeleri etkin.

### Kodda karşılığı

| Davranış | Yer |
|---|---|
| Depo boşsa `freshCase()` oluşturup kaydeder | `loadState` (~1914) |
| Görünür dosya yoksa yine `freshCase()` açar | `ensureActiveCase` (~1203) |
| Yeni dosyaya **bugünün rapor tarihi** ve otomatik rapor no yazılır | `freshCase` (~1652) |
| Boş dosya seçicide **“— Yeni dosya —”** olarak görünür | `renderCaseSelect` (~2431) |
| Özet, teslim/hazırlık/süreç panellerini **koşulsuz** çizer | `renderOverview` (~4379) |
| Süreç haritası **koşulsuz** çizilir | `renderProcess` (~4269) |
| Rapor **koşulsuz** çizilir; çıktı düğmeleri kapatılmaz | `renderReport` (~21133), `makeUdf` (~22493), `makeDocx` (~22331) |
| Depolama göstergesi “Dava: …” der | `renderUsage` (~28358) |
| Hazırlık “Engelleyen/Uzman/Öneri” olarak sayılır | `reportReadiness` (~16267) |
| Boş dosyanın görünen adı kısa kimlik taşır | `caseDisplayName` (~23448) |

---

## 2. Kök nedenler

### R1 — “Dosya yok” durumu yok
Uygulama her zaman bir dosya varmış gibi davranıyor. Boş dosya kullanıcı
verisi sayılmıyor (`isEmptyCase`), ama arayüzde dosya gibi görünüyor.
Bu yüzden “Yeni dosya” hem **eylem** hem **mevcut boş dosyanın adı** oluyor.

### R2 — Genel ile dosya kapsamı ayrılmamış
Aynı kabukta genel (tema, model, depolama, sürüm) ve dosya kapsamlı
(notlar, geri al, dava boyutu, hazırlık) bilgiler var. Ayarlar’da model
(genel) ile “Tüm kayıtları çözümle” (dosya) aynı çekmecede.

### R3 — Dosya oluşturma adımı yok
“Dosya bilgileri” sayfası, var olan dosyayı **düzenleme** diliyle açılıyor;
oysa ilk kullanımda bu bir **oluşturma** formu. “Kaydet ve devam et” gibi
bir tamamlama eylemi yok; her şey otomatik kaydediliyor. Kullanıcı “dosyayı
oluşturdum mu?” sorusunun yanıtını göremiyor.

### R4 — Hazırlık dili boş durumda “hata” gibi okunuyor
“Engelleyen 5”, “Uzman 4”, “Eksik: 4”, “Engel: 5” ifadeleri, hiç veri
yokken kullanıcıya “beş engel var” diyor. Bunlar aslında **başlamak için
gereken bilgiler**; dil ve görsel ton buna göre değişmeli.

### R5 — Rapor ve çıktı hazırlığa bağlı değil
Sıfır veriyle resmî görünümlü rapor ve UDF/DOCX indirilebiliyor. Hazırlık
paneli engelleri saysa da çıktı düğmeleri açık. “Ölçülmeyen değer yazılmaz”
kuralıyla çelişen bir kullanım yolu var.

### R6 — Aynı işin birden çok kapısı
Dosya künyesi: kalem, Özet’teki “Dosya bilgilerini düzenle”, Dosya sayfası,
Süreç 1. adım, hızlı erişim. Delil ekleme: Özet hızlı erişim, Deliller
kartları, Süreç 2–4. adımlar, Dosya menüsü. Rapor: Rapor görünümü, Özet
teslim paneli, Süreç 6. adım. Her kapı aynı formu açmıyor; bazıları yalnız
yönlendiriyor, bazıları farklı bir kopyayı gösteriyor.

### R7 — Etiketler durum iddia ediyor
“Yeni dosya”, “Dava”, “Rapor tarihi”, “Rapor no”, “Çalışma notları”,
“Geri al” sözcükleri, arkalarında hangi kapsam ve hangi durum olduğunu
söylemiyor. Kullanıcı her birini deneyerek öğrenmek zorunda.

### R8 — Görsel yoğunluk ve boş alan
Dosya formu çok uzun; Deliller ve İnceleme sayfalarında büyük boş paneller
var; üst şerit 11 etkileşimli öğe taşıyor. Bunlar R1–R7 düzeltilmeden
yalnız “daha güzel” görünür, daha anlaşılır olmaz.

---

## 3. Önerilen durum modeli

| Durum | Anlamı | Görünen | Kilitli / gizli | Birincil eylem |
|---|---|---|---|---|
| **S0 — Dosya yok** | İlk açılış; kullanıcı verisi yok | Karşılama, son dosyalar, örnekler | Dosya/Deliller/İnceleme/Rapor panelleri | **Yeni dosya oluştur** / **Paketten yükle** |
| **S1 — Taslak dosya** | Künye eksik | Yalnız Dosya formu + eksik listesi | Deliller/İnceleme/Rapor (gerekçeli) | **Künyeyi tamamla ve devam et** |
| **S2 — Künye tamam** | Mahkeme, dosya no, bilirkişi var | Dosya + Deliller | İnceleme/Rapor (delil yok) | **Delil ekle** |
| **S3 — Delil var** | En az bir kayıt var | Deliller + İnceleme | Rapor (deşifre yok) | **Kaydı çözümle / incele** |
| **S4 — İnceleme var** | En az bir bölüm kontrol edildi | İnceleme + Rapor | Çıktı, hazırlık tamamlanana kadar | **Raporu tamamla** |
| **S5 — Teslim** | Rapor hazır/teslim edildi | Rapor + Teslim + Arşiv | Düzenleme (salt okunur) | **Teslim et / arşivle** |

Kurallar:

- `ensureActiveCase()` **kendiliğinden dosya açmaz**; yalnız kullanıcı “Yeni
  dosya” dediğinde `freshCase()` çağrılır.
- Boş dosya **seçicide görünmez**; “Dosya seçilmedi” durumu ayrıdır.
- Her görünüm kendi ön koşulunu söyler: “Önce dosya künyesini tamamlayın”,
  “Önce en az bir kayıt ekleyin” gibi.
- Hazırlık maddeleri S0/S1’de “eksik” değil **“başlamak için gerekli”**
  dilinde gösterilir.

---

## 4. Hedef uçtan uca akış

| # | Adım | Ekran | Kullanıcı ne yapar | Bitti sinyali | Sonraki adım |
|---|---|---|---|---|---|
| 0 | Başlangıç | Karşılama | Yeni dosya, paketten yükle veya son dosya | Dosya açıldı | 1 |
| 1 | Dosya künyesi | Dosya | Mahkeme, dosya no, taraflar, bilirkişi, görev/tarih/kapsam | “Künye tamam” | 2 |
| 2 | Delil kaynakları | Deliller | Fizikî kalem, dijital ortam, UYAP/elle, paket | En az bir kaynak | 3 |
| 3 | Edinim ve bütünlük | Deliller | Hash, zincir, envanter, eksikler | Bütünlük kaydı tamam | 4 |
| 4 | İnceleme | İnceleme | Dinle, deşifreyi düzelt, konuşmacı, ölçüm, sorular | Bölümler kontrol edildi | 5 |
| 5 | Rapor | Rapor | Bölümleri düzenle, metinleri tamamla, hazırlığı kapat | Hazırlık engeli 0 | 6 |
| 6 | Teslim | Rapor → Belgeler/Teslim | Üst yazı, ekler, UDF/DOCX, UYAP alındısı | Teslim kaydı | 7 |
| 7 | Arşiv | Dosya → Arşiv | İade ve arşiv | Arşivlendi | — |

Her adımın **tek bir birincil düğmesi** olmalı; diğer kapılar bu düğmeye
**bağlantı** vermeli, form kopyası üretmemeli.

---

## 5. Tek ev matrisi

| Veri / eylem | Bugünkü kapılar | Hedef ev |
|---|---|---|
| Dosya künyesi, taraflar, bilirkişi | Kalem, Özet düzenle, Dosya, Süreç 1, hızlı erişim | **Dosya** (tek form) |
| Görevlendirme kapsamı | Dosya, Özet kartı, Süreç 1 | **Dosya → Kapsam** |
| Fizikî teslim/iade | Dosya, Deliller “Fizikî dosyaya git”, Süreç 2 | **Dosya → Fizikî dosya** |
| Delil kaynağı ekleme | Özet hızlı erişim, Deliller kartları, Süreç 2–4 | **Deliller** |
| Envanter/bütünlük/zincir | Deliller, Rapor bölümleri | **Deliller** (özet) + **Rapor** (çıktı) |
| Deşifre/konuşmacı/ölçüm | İnceleme, Süreç 5 | **İnceleme** |
| Sorular | İnceleme sekmesi, Rapor bölümü | **İnceleme → Sorular** (girdi) + **Rapor** (çıktı) |
| Rapor metinleri | Ayarlar bağlantısı, Rapor araç çubuğu | **Rapor → Metinler** (genel varsayılan) |
| Toplu çözümleme | Ayarlar → Model, İnceleme | **İnceleme → Toplu çözümleme** |
| Model/cihaz önbelleği | Ayarlar → Model/Depolama | **Ayarlar** (genel) |
| Çalışma notları | Üst şerit | **Dosya → Notlar** (dosya kapsamlı) |
| Geri al | Üst şerit | **İşlem geçmişi** (genel, son 20 yıkıcı işlem) |
| Depolama göstergesi | Üst şerit “Dava: …” | **Ayarlar → Depolama**; üst şeritte yalnız “Depolama %n” |
| Örnek dosyalar | Özet hızlı erişim | **Yardım → Örnekler** veya Dosya menüsü |

---

## 6. Ekran bazlı bulgular

### Özet
- **Bugün:** Boş dosyanın dashboard’u; teslim, hazırlık, süreç ve KPI’lar
  dolu gibi. “Engelleyen 5”, “Eksik: 4”, “Rapor tarihi” görünüyor.
- **Sorun:** Dosya yokken bu ekran “dosya var” izlenimi veriyor; kullanıcı
  önce nereden başlayacağını bilmiyor.
- **Hedef:** S0’da karşılama + üç net eylem (Yeni dosya, Paketten yükle,
  Son dosyalar). S1+’da özet, yalnız **sıradaki adım** ve gerçek durum.

### Dosya
- **Bugün:** “Dosya bilgileri” başlığı, “Yeni inceleme dosyası #6njwor”
  çipi, 7 sekmeli uzun form, otomatik kayıt.
- **Sorun:** Oluşturma mı düzenleme mi belli değil; kısa kimlik ekranda;
  “kaydettim” hissi yok; form çok uzun.
- **Hedef:** İlk kullanımda **“Yeni dosya”** başlığı ve “Kaydet ve devam et”;
  sonraki kullanımlarda “Dosya bilgileri”. Kısa kimlik yalnız destek/teşhis
  için; ekranda “Taslak” veya dosya no.

### Deliller
- **Bugün:** İki kaynak kartı, “Fizikî dosyaya git”, “Dosya seç”, UYAP/elle,
  edinim aracı; altında büyük boş alan.
- **Sorun:** Dosya yokken delil eklenebiliyor; “fizikî dosyaya git” başka
  sayfaya gönderiyor; boş alan baskın.
- **Hedef:** S1’de “Önce dosya künyesini tamamlayın” kilidi; S2’de tek
  birincil “Delil ekle” ve kaynak özeti; boş alan yerine yönlendirici.

### İnceleme
- **Bugün:** Kayıt listesi + boş deşifre paneli; “0 kayıt · 0 bölüm”.
- **Sorun:** Dosya/delil yokken açılabiliyor; boş panel büyük.
- **Hedef:** S3’e kadar “Önce delil ekleyin” kilidi; S3’te kayıt seçimi ve
  “Çözümle” birincil eylemi; boş durumda tek yönlendirme.

### Rapor
- **Bugün:** Sıfır veriyle tam rapor, rapor no, tarih, 27 bölüm, UDF/DOCX.
- **Sorun:** Resmî görünümlü boş rapor; çıktı hazırlığa bağlı değil;
  “Engelleyen eksik: 5” uyarısı çıktıyı durdurmuyor.
- **Hedef:** S4’e kadar “Rapor için önce inceleme gerekir” kilidi; S4’te
  hazırlık engelleri **çıktıyı kapatır** veya “Taslak” onayı ister; rapor no
  ve tarih ancak dosya/rapor verisi varken görünür.

### Süreç
- **Bugün:** 8 aşamalı rehber, “0/8”, “Eksik: 4”, “Engel: 5”.
- **Sorun:** Rehber mi, denetim mi, iş listesi mi belli değil; boş dosyada
  “eksik” sayıları korkutuyor.
- **Hedef:** S0’da **başlangıç rehberi** (“Buradan başlayın”), S1+’da
  ilerleme göstergesi; sayılar “gerekli bilgi” dilinde; tıklama ilgili
  ekrana **bağlantı** verir, form açmaz.

### Ayarlar
- **Bugün:** Görünüm / Model / Depolama + “Rapor metinleri” bağlantısı.
  Model sekmesinde “Tüm kayıtları çözümle” (dosya kapsamlı) var.
- **Sorun:** Genel ayar ile dosya işlemi aynı çekmecede; “Tüm kayıtları
  çözümle” dosya yokken anlamsız.
- **Hedef:** Ayarlar yalnız **genel** (görünüm, model, depolama, dil);
  toplu çözümleme İnceleme’ye, rapor metinleri Rapor’a, dosya notları
  Dosya’ya.

### Üst şerit / ray / durum çubuğu
- **Bugün:** Dosya seçici + kalem + Dosya menüsü + sayfa başlığı + sürüm +
  kayıt + paket + depolama + notlar + geri al; altta dava/teslim/kayıt/
  bölüm/denetim + model.
- **Sorun:** Aynı bilgi iki yerde (dosya no, kayıt sayısı, denetim);
  “Dava: 2 KB” dosya varmış gibi; “↶ 0” neyi geri alacağını söylemiyor;
  notlar dosya kapsamlı ama global duruyor.
- **Hedef:** Üst şerit: dosya seçici + **Dosya** menüsü + sayfa başlığı +
  global durum (kayıt, sürüm, ayarlar, yardım). Durum çubuğu: yalnız
  **dosya durumu** (dosya no, teslim, kayıt/bölüm/denetim). Depolama ve
  model yalnız Ayarlar’da veya tek satır “Depolama %n”.

### Dosya menüsü
- **Bugün:** Yeni dosya, Paketten yükle, Paket oluştur, Birleştir, Arşiv.
  Dosya yokken de açık; paket oluştur/birleştir boş dosyada çalışabilir.
- **Hedef:** S0’da yalnız “Yeni dosya” ve “Paketten yükle”; diğerleri
  dosya verisi oluşunca açılır. Arşiv yalnız arşivde dosya varsa.

### Notlar / Geri al
- **Bugün:** “Çalışma notları” üst şeritte; `c.notebook` ile dosya kapsamlı.
  “↶ 0” genel bir yığın; yalnız açıkça işaretlenen yıkıcı işlemleri geri alır,
  yazmayı değil.
- **Sorun:** Kapsam ve davranış etikette yok; kullanıcı her şeyi geri alacağını
  sanabilir.
- **Hedef:** “Dosya notları” (Dosya içinde) ve “İşlem geçmişi” (son 20 yıkıcı
  işlem) etiketi; boşken düğme gizli/pasif ve neden pasif olduğu yazılı.

---

## 7. Terminoloji ve etiket düzeltmeleri

| Bugün | Sorun | Öneri |
|---|---|---|
| “— Yeni dosya —” (seçici) | Mevcut boş dosya mı, eylem mi? | “Dosya seçilmedi” + ayrı “Yeni dosya oluştur” |
| “＋ Yeni dosya” (menü) | Aynı sözcük iki anlamda | “Yeni dosya oluştur” |
| “Dava: 2 KB” | Dosya yokken dava verisi varmış gibi | “Depolama: 2 KB” / “Henüz dosya yok” |
| “Rapor tarihi 02.12.2026” | Rapor yokken tarih var | Yalnız dosya/rapor oluşunca |
| “Rapor no R-2026-…” | Boş raporda resmî numara | Yalnız çıktı/rapor verisi varken |
| “Engelleyen 5” | Boş dosyada “5 engel” | “Başlamak için 5 bilgi gerekli” |
| “Eksik: 4” / “Engel: 5” | Rehberde hata tonu | “Gerekli: 4” / “Hazırlık: 5” |
| “Yeni inceleme dosyası #6njwor” | Ham kimlik | “Taslak dosya” (kimlik gizli) |
| “Tüm kayıtları çözümle” (Ayarlar) | Dosya yokken anlamsız | “Bu dosyadaki kayıtları çözümle” (İnceleme) |
| “Çalışma notları” | Genel mi dosya mı? | “Dosya notları” |
| “Geri al” / “↶ 0” | Her şeyi geri alır sanılır | “İşlem geçmişi (son 20)” |
| “Dava” / “Dosya” | İki sözcük aynı şey için | Tek sözcük: **Dosya** (dava yalnız hukuki bağlamda) |
| “Hazır test dosyalarını yükle” | Üretim ana eylemi gibi | “Yardım → Örnekler” |
| “Özet” (ray) / “Genel görünüm” (başlık) | Aynı ekranın iki adı | Tek ad: **Özet** (S0’da “Başlangıç”) |
| “Dosya” (ray) / “Dosya ▾” (menü) | Biri dosya sayfası, biri dosya işlemleri | Menü: **Dosya işlemleri ▾** |
| Kalem simgesi (yanında etiket yok) | Ne yaptığı belirsiz | “Dosyayı düzenle” etiketi veya menüye taşı |
| “Hiç paket oluşturulmadı” | Dosya yokken yedek hatırlatması | Yalnız dosya verisi varken göster |

---

## 8. Öncelik ve aşamalı plan (öneri)

| Sürüm | Konu | Kapsam | Kabul |
|---|---|---|---|
| **v2.517** | **Durum modeli ve ilk açılış** | S0 karşılama; `ensureActiveCase` davranışı; boş dosya seçici; dosya kapsamlı panellerin kilitlenmesi; “Dava”/“Yeni dosya”/“Rapor tarihi” etiketleri; çıktı kapısı | Temiz profilde ilk ekran **dosya dashboard’u değil**; hiçbir dosya kapsamlı sayaç/rapor görünmüyor; tüm testler yeşil |
| **v2.518** | **Bilgi mimarisi ve tek ev** | Ayarlar’ı genel/dosya olarak ayır; toplu çözümleme → İnceleme; rapor metinleri → Rapor; notlar → Dosya; geri al → işlem geçmişi; dosya menüsü duruma duyarlı | Tek ev matrisi; aynı formun iki kopyası yok; her eylem tek sahibinde |
| **v2.519** | **Görev akışı ve yönlendirme** | “Sıradaki adım” kartı; dosya oluşturma sihirbazı; Süreç rehberini akışla eşleştir; boş durumlarda tek birincil eylem | Temiz profilden 8 adımlı akış testi; her adımda tek birincil düğme; tıklama yolu ölçülü |
| **v2.520** | **Görsel sadeleştirme** | Uzun form/textbox yoğunluğu; üst şerit/durum çubuğu; boş panel boyutları; mobil | Dört genişlikte kırpma yok; ilk bakışta tek görev; ölçüm |
| **v2.521** | **Regresyon kapısı** | Tam matris, ekran görüntüleri, kullanıcı onayı | Tüm testler yeşil; açık engelleyen yok |

**Öneri:** Önce **v2.517** (durum modeli). Bu yapılmadan diğer düzenlemeler
aynı karmaşayı farklı yerlerde tekrar üretir.

---

## 9. Nasıl ölçülür? (kabul testleri)

1. **Durum matrisi testi:** S0–S5 için görünür/gizli/pasif öğe listesi;
   S0’da hiçbir dosya kapsamlı sayaç, rapor no, teslim tarihi görünmemeli.
2. **Görev matrisi testi:** Her görev için tek birincil giriş noktası;
   diğer kapılar yalnız bağlantı. Aynı form kimliği iki yerde olmamalı.
3. **İlk açılış testi:** Temiz profilde ekran görüntüsü + DOM metni;
   “Dava”, “Rapor tarihi”, “Engelleyen”, “Yeni dosya —” gibi ifadeler
   dosya yokken görünmemeli.
4. **Tıklama yolu:** S0’dan her görevin tamamlanmasına kadar tıklama sayısı;
   hedef: dosya oluşturma ≤ 3, delil ekleme ≤ 2, incelemeye başlama ≤ 3.
5. **Akış testi:** S0 → künye → delil → inceleme → rapor → teslim → arşiv;
   her adımda “sıradaki adım” görünür ve çalışır.
6. **Etiket denetimi:** “Dava/Dosya”, “Yeni dosya”, “Rapor tarihi”,
   “Geri al”, “Notlar” için tek anlam sözlüğü.
7. **Mevcut testler:** `bash tools/test.sh`, `ui-denetim`, `performans-testi`,
   `rapor-tutarlilik-testi` yeşil kalmalı.

---

## 10. Karar bekleyen sorular

1. İlk açılış **karşılama ekranı** mı, yoksa doğrudan **yeni dosya formu** mu?
2. Dosya oluşturma **açık “Kaydet ve devam et”** mi, yoksa otomatik taslak mı?
3. Süreç görünümü **ana rehber** mi, yoksa yardım altında ikincil mi?
4. Rapor çıktısı hazırlık engeli varken **kapalı** mı, yoksa “Taslak” onayıyla
   açık mı?
5. Örnek dosyalar ana arayüzde mi, **Yardım → Örnekler** altında mı?
6. Çalışma notları **dosya kapsamlı** mı, genel mi?
7. “Dosya” ve “Dava” sözcüklerinden hangisi standart olacak?

---

## 11. Araç ve uygulama planı

- **Ölçüm aracı:** `tools/akis-denetimi.mjs` temiz profilde gerçek Chromium
  açar; dosya yokken görünmemesi gereken öğeleri ölçer. Bugünkü taban
  **17 bulgu** (E:6, U:11); v2.517 hedefi **0**.
- **Uygulama sözleşmesi:** `docs/KULLANICI_AKISI_UYGULAMA_PLANI.md` —
  v2.517–v2.521 için dosya/fonksiyon, test ve kabul ölçütleri.
- **Kapı:** `node tools/akis-denetimi.mjs --kati` v2.517 sonunda 0 dönmeli.

## 12. Sonuç

Gözlenen karmaşa tek bir ekranın düzeni değil; **uygulamanın durum modeli ve
bilgi mimarisi** sorunudur. Doğru sıra:

1. “Dosya yok” durumunu tanımla ve ilk açılışı ayır.
2. Genel ve dosya kapsamlı bilgiyi ayır; her işe tek ev ver.
3. Bilirkişinin 8 adımlı akışını tek bir “sıradaki adım” ile yürüt.
4. En son görsel sadeleştirmeyi yap.

Bu belge, uygulama koduna dokunmadan hazırlanmış **teşhis**tir. Onaylanan
hedef akışa göre v2.517’den başlayarak aşamalı uygulanmalıdır.
