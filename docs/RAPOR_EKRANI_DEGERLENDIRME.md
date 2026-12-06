# Rapor Ekranı Değerlendirmesi ve Sadeleştirme Planı

**Durum:** Değerlendirme + plan. Bu belge uygulama değişikliği içermez.
**Sürüm:** v2.617
**Tarih:** 2026-12-06
**Kapsam:** `#view-report`, `#reportSide`, `#reportSectionEditor`, `#letterSide` ve üç çıktı (HTML/DOCX/UDF).

> **Uygulama durumu (v2.618):** Aşama 0 uygulandı — tek durum rozeti, EK/parçalar/veri yok durumları, güvenli toplu aç/kapat ve “Tam rapor” kapsam onayı.
>
> **Uygulama durumu (v2.619):** Aşama 1 uygulandı — birincil UDF dışındaki çıktılar tek “Çıktı” menüsünde, kapsam etiketleriyle.
>
> **Uygulama durumu (v2.620):** Aşama 2 uygulandı — sığdır varsayılan, görünür Sürekli/Sayfalı + sayfa gezinme, mobilde yatay kaydırma yok.
>
> **Uygulama durumu (v2.621):** Aşama 3 uygulandı — bölüm düzenleyici Durum / İçerik / Tablolar; “neden görünmüyor” tek cümle.
>
> **Uygulama durumu (v2.622):** Aşama 4 uygulandı — kontrol modu yapıyı kilitler; belge araçları tek menüde.
>
> **Uygulama durumu (v2.623):** Aşama 5 uygulandı — belge yapısı (Üst yazı → EK-1 → EK-2…) tek pencerede; “Rapora al”. Plan tamamlandı; sıradaki adım gerçek cihaz doğrulaması.
**Değişmez kurallar:** Rapor metni tek kaynaktan gelir; üç çıktı aynı metni üretir; ölçülmeyen değer yazılmaz; kırpma ve sessiz hata yoktur; e-imza üretilmez, UYAP'a gönderim yapılmaz.

---

## 1. Yönetici özeti

Rapor ekranı **işlevsel olarak zengin**, ama kullanıcı için **tek bir ekran değil, beş ayrı yüzey** gibi davranıyor:

1. Üst araç çubuğu (Belge · Kontrol · Çıktı),
2. Sol rapor iskeleti (27 bölüm, filtreler, profiller, toplu eylemler),
3. Orta A4 önizleme,
4. Sağ ayar çekmecesi (Kontrol · Alanlar · Biçim · Revizyon),
5. Bölüm düzenle çekmecesi ve üst yazı çekmecesi.

Kullanıcının “**açık ama görünmüyor**” ve “**kapalı ama çıktıda var**” gözlemi çoğunlukla hata değil; **dört bağımsız görünürlük kapısının** arayüzde tek bir “durum” olarak gösterilmemesinden kaynaklanıyor. En önemli üç gerçek sorun:

1. **“Tam rapor” ve “Üst yazı + rapor” çıktıları kapalı/arşivdeki bölümleri de içeriyor.** Etiket bunu söylemiyor.
2. **“Tümünü kapat” imzayı da kapatıyor; “Tümünü aç” gömülü metadata’yı sessizce açıyor.**
3. **Üst yazı ekine taşınan bölüm raporda “kapalı” görünüyor**, ama neden kapandığı (EK-2’de olduğu) yazmıyor; kapalı bölüm eki **ZIP’te** kalmaya devam ediyor.

Öneri: toplu yeniden tasarım yerine sıralı sadeleştirme:

> **önce doğru durum → sonra tek çıktı kapısı → sonra önizleme → sonra bölüm düzenleyici → en son kontrol modu.**

Bu sıra, rapor metnini ve üç çıktı eşitliğini bozmadan her adımda ölçülebilir bir kazanç verir.

---

## 2. Bugünkü ekran

### 2.1 Yüzeyler

| Yüzey | Görevi | Bugünkü sorun |
|---|---|---|
| Üst araç çubuğu | Belge seçimi, mod, çıktılar | Aynı çıktı 4 yerde; `⋯ Diğer` varsayılan açık; 9+ eylem |
| Sol iskelet | Bölüm aç/kapat, sıra, başlık, arşiv, profiller | 27 satır + 5 kategori + 3 hazır düzen + 5 toplu eylem; “neden görünmüyor” tek bakışta yok |
| Orta kâğıt | A4 benzeri önizleme | 900 px genişlik; mobilde yatay kaydırma; sayfa gezinme çekmecede gizli |
| Sağ ayar çekmecesi | Kontrol · Alanlar · Biçim · Revizyon | “Alanlar” ile bölüm çekmecesindeki sütunlar karışıyor |
| Bölüm düzenle çekmecesi | Başlık, arşiv, parçalar, sütunlar, metinler | Çok yoğun; “Durum / İçerik / Tablolar” ayrımı yok |
| Üst yazı çekmecesi | Üst yazı alanları, belge ekleri | Raporla ilişkisi ve EK sahipliği görünmüyor |

### 2.2 Ölçülen kontrol yoğunluğu

- Araç çubuğunda **3 grup** ve **9’dan fazla çıktı eylemi** var (`index.html:376-385`).
- Sol iskelette **27 bölüm satırı**, 5 kategori çipi, arama, “Yalnız açık”, numaralandırma, 3 hazır düzen ve 5 toplu eylem var (`assets/app.js:20840-20975`).
- Bölüm düzenleyicide başlık, arşiv, parçalar, sütunlar, serbest metin, taslak, varsayılana dön ve “Kayıtlı metinlerim” birlikte duruyor (`assets/app.js:20189-20360`).
- Sağ çekmecede **4 sekme** var; A4/sığdır/sürekli ve sayfa gezinme **Biçim** sekmesinin içinde (`index.html:429-435`).

### 2.3 İyi olanlar

- Üç çıktı (HTML/DOCX/UDF) aynı metni üretiyor; `rapor-tutarlilik-testi` bunu koruyor.
- Bölüm bazında aç/kapat, arşiv, sıra, numara, parça ve sütun kontrolü var.
- “Veri yok” rozeti ve açma anındaki gerekçe bildirimi doğru yönde bir başlangıç.
- Hazır düzenler (Dengeli/Sade), profiller, taslaklar ve bağımsız inceleme nüshası gerçek ihtiyaçlara karşılık geliyor.
- UDF öncelikli, adli sınırları koruyan bir ürün duruşu var.

---

## 3. Görünürlük gerçeği: dört kapı

Bir bölümün kâğıda/çıktıya girmesi bugün **dört ayrı kapıdan** geçiyor. Kullanıcı yalnız kutucuğu görüyor; diğer üç kapı görünmüyor.

| Kapı | Nerede | Ne yapar | Kullanıcıya görünür mü? |
|---|---|---|---|
| 1. Bölüm kutucuğu | `case.report.sections[key]` → `reportSectionOn` (`assets/app.js:20435`) | Bölümü açar/kapatır | Evet (checkbox) |
| 2. Arşiv | `case.report.archived[key]` (`assets/schema.js:1671`) | Bölümü **hiçbir koşulda** çizdirmez; ayrıca `sections=false` yapar | Kısmen (“Arşiv (N)” paneli) |
| 3. Üst yazı eki sahipliği | `case.letterAnnexes` → `moveSectionsOutOfReport` (`assets/app.js:24167`) | Bölümü rapordan çıkarır, üst yazı ekinde tutar; `sections=false` yapar | **Hayır** (rozet yok) |
| 4. Parçalar / veri | `case.report.parts` + `reportBlockRenders` (`assets/app.js:20585`) | Bölüm açık olsa bile parçalar kapalıysa veya veri yoksa gövde çizilmez | Kısmen (“veri yok” rozeti) |

### 3.1 “Açık ama görünmüyor” nedenleri

| Ekranda görünen | Gerçek durum | Neden |
|---|---|---|
| Kutucuk işaretli, kâğıtta bölüm yok | Veri yok | `reportBlockRenders` false; “veri yok” rozeti var ama küçük |
| Kutucuk işaretli, kâğıtta bölüm yok | Parçalar kapalı | Bölümün tüm alt parçaları kapatılmış; gövde boş |
| Kutucuk işaretli, kâğıtta bölüm yok | Arşivde | `reportSectionOn` arşivi false sayar; iskelette “Arşiv (N)” panelinde |
| Kutucuk işaretli, kâğıtta bölüm yok | Üst yazı ekinde | `moveSectionsOutOfReport` bölümü kapatır; rozet yok |

### 3.2 “Kapalı ama çıktıda var” nedenleri

| Ekranda görünen | Gerçek durum | Neden |
|---|---|---|
| Kutucuk kapalı, “Tam rapor (tek UDF/DOCX)” çıktısında var | **Tam rapor** tüm bölümleri zorla açar | `fullReportCase` (`assets/app.js:26377-26390`) `sections`’ı hep `true` yapar, `archived`’ı siler |
| Kutucuk kapalı, “Üst yazı + rapor” çıktısında var | Birleşik çıktı **tam rapor** kullanır | `udfCombinedBlob` → `fullReportCase` (`assets/app.js:26419`); DOCX’te `docxCombinedXml` → `fullReportCase` (`assets/app.js:25689`) |
| Kutucuk kapalı, ZIP’te/EK-2’de var | Bölüm üst yazı ekinde | `setReportSection` yalnız **açarken** eki kaldırır (`assets/app.js:21031-21035`); kapatmak eki silmez |

### 3.3 Kullanıcının zihinsel modeli

Rapor ekranı üç katmanı birlikte gösteriyor; kullanıcı hangi katmanda olduğunu bilmiyor:

```
1. BELGE SETİ     Üst yazı → EK-1 Rapor → EK-2… (belge ekleri)
2. RAPOR YAPISI   Hangi bölüm açık / kapalı / arşivde / EK’te
3. BÖLÜM İÇERİĞİ  Parçalar, sütunlar, serbest metinler
```

Öneri: ekranın sol üstünde bu üç katmanı **açıkça** göstermek; “şu an hangi katmandasınız” sorusunu kaldırmak.

---

## 4. Ölçülen bulgular

Öncelik: **P0** = yanlış belge/veri kaybı riski; **P1** = kullanıcıyı yanıltan davranış; **P2** = sadeleştirme.

### P0 — Doğru belge üretmeyi etkileyen

| # | Bulgu | Kanıt | Etki |
|---|---|---|---|
| 1 | “Tam rapor” kapalı/arşivdeki bölümleri de basıyor; etiket bunu söylemiyor | `assets/app.js:26377-26390`; buton `index.html:381-382` | Kullanıcı kapattı sanıyor, çıktıda görüyor |
| 2 | “Üst yazı + rapor” birleşik çıktısı da tam rapor kullanıyor | `assets/app.js:26419`, `25689` | Aynı sürpriz, iki çıktıda daha |
| 3 | “Tümünü kapat” imzayı da kapatıyor | `setAllReportSections` tüm `REPORT_SECTION_KEYS` üzerinde döner (`assets/app.js:24177-24184`); imza çıktı kapısı `reportSectionOn('signature')` | İmzasız rapor; uyarı yok |
| 4 | “Tümünü aç” gömülü metadata’yı sessizce açıyor | `assets/app.js:24186-24188` (`includeEmbedded = true`) | Gizlilik/veri kararı kullanıcıya sorulmadan değişiyor |
| 5 | Üst yazı ekine taşınan bölüm raporda “kapalı” görünüyor; rozet yok | `moveSectionsOutOfReport` (`assets/app.js:24167`); iskelet satırı (`assets/app.js:20840-20945`) | Kullanıcı neden kapandığını anlamıyor |
| 6 | Kutucuk kapatılınca bölüm üst yazı ekinde kalıyor | `setReportSection` yalnız `on` dalında eki kaldırır (`assets/app.js:21031-21035`) | “Kapalı” bölüm ZIP’te/EK-2’de çıkıyor |

### P1 — Kullanıcıyı yanıltan davranış

| # | Bulgu | Kanıt | Etki |
|---|---|---|---|
| 7 | “Açık ama görünmüyor” gerekçesi zayıf; `reportBlockEmptyReason` EK sahipliğini/parçaları söylemiyor | `assets/app.js:20642-20681` | Kullanıcı kendi hatası sanıyor |
| 8 | “Sade rapor (9 bölüm)” etiketi sabit; gerçek anahtar sayısı 11 | `assets/app.js:20963`; `assets/schema.js:1694-1706` | Yanlış beklenti |
| 9 | “Kontrol” modu düzenlemeyi kilitlemiyor; `.report-edit-hint` yalnız CSS’te var | `assets/app.js:19948-19963`; `assets/reading-layer.css:3719-3720` | “Kontrol” sanılan modda yanlışlıkla düzenleme |
| 10 | A4 önizleme gerçek A4 değil (900 px); mobilde yatay kaydırma | `assets/app.css:35`; `index.html:396`; mobil ekran görüntüsü | “A4” etiketine güven azalıyor |
| 11 | Sayfa gezinme ve A4/sığdır/sürekli çekmecede gizli | `index.html:429-435` | Kullanıcı önizlemeyi “çıktı gibi” takip edemiyor |
| 12 | Aynı çıktı 4 yerde: üst çubuk, `⋯ Diğer`, tam ekran çubuğu, üst yazı çekmecesi | `index.html:376-385`, `379`, `384-385` | Hangi çıktının neyi içerdiği belirsiz |
| 13 | “Rapor alanları” ile bölüm çekmecesindeki sütunlar karışıyor | `index.html:415-427`; `assets/app.js:20197-20284` | Kullanıcı alanı yanlış yerde arıyor |

### P2 — Sadeleştirme

| # | Bulgu | Kanıt |
|---|---|---|
| 14 | “Arşiv (0)” boşken de görünüyor | `assets/app.js:20905-20945` |
| 15 | “Taslakları hazırla”, “Sade envanter”, “Bağımsız inceleme nüshası” görünürlük anahtarlarının yanında | `assets/app.js:20970` |
| 16 | “Bölümler” düğmesi yalnız mobilde; masaüstünde iskeleti kapatmak için `‹` | `assets/reading-layer.css:4903-4910`; `index.html:389` |
| 17 | Ölü `.report-stage-bar` seçicisi | `assets/reading-layer.css:3415`, kaldırıldığı not `4950` |
| 18 | Bölüm düzenleyici çok yoğun: başlık + arşiv + parçalar + sütunlar + metin + taslak + kütüphane | `assets/app.js:20189-20360` |
| 19 | “Tam rapor” ile “UDF indir” farklı görünürlük kuralları kullanıyor; etiket farkı yok | `assets/app.js:26377`, `25336` |

---

## 5. Hedef tasarım

### 5.1 İlkeler

1. **Tek durum, tek bakış.** Her bölüm için tek rozet: `Açık`, `Kapalı`, `Arşivde`, `EK-2’de`, `Veri yok`, `Parçalar kapalı`.
2. **Tek çıktı kapısı.** Tüm çıktılar tek “Çıktı” menüsünde; her satırda kapsam yazar.
3. **Önizleme bir görüntüdür, çıktı bir belgedir.** Ekran “yaklaşık sayfa” der; kesin sayfa PDF/UDF’tedir.
4. **Sahiplik görünürdür.** Bir bölüm EK-2’deyse bunu rozet söyler; “Rapora geri al” tek tıkla erişilir.
5. **Sessiz değişiklik yoktur.** “Tümünü aç/kapat”, “Tam rapor”, “Sade rapor” ne yaptığını önceden söyler.

### 5.2 Hedef yerleşim

```
┌ Belge: [Rapor] [Üst yazı]     Durum: 18 açık · 4 kapalı · 2 EK’te     [Çıktı ▾] [⚙] ┐
├──────────────────┬──────────────────────────────────┬──────────────────────────────┤
│ BÖLÜMLER         │  A4 ÖNİZLEME (yaklaşık)          │  SEÇİLİ BÖLÜM / KONTROL     │
│ [ara]            │  ‹  Sayfa 3 / 12  ›   [Sığdır]   │  Durum: Açık                 │
│ ✓ 1  Künye       │                                  │  Neden görünmüyor?           │
│ ○ 2  Görev...    │                                  │  [İçerik] [Tablolar]        │
│ EK-2 3 Bulgular  │                                  │                              │
│ Arşivde 4 ...    │                                  │                              │
└──────────────────┴──────────────────────────────────┴──────────────────────────────┘
```

- Sol iskelet: **tek durum rozeti**, tek “Düzenle”, sıra okları yalnız hover/odakta.
- Sağ çekmece: **tek bağlam** — seçili bölüm varsa “Bölüm”, yoksa “Kontrol / Ayarlar”.
- Üst yazı ayrı belge sekmesi olarak kalır; “Belge yapısı” görünümünde üst yazı → EK-1 → EK-2… zinciri görünür.

### 5.3 Çıktı menüsü

```
Çıktı ▾
  Rapor (açık bölümler)              UDF · DOCX      18 bölüm · 4 kapalı hariç
  Tam rapor (kapalılar dahil)        UDF · DOCX      ⚠ 22 bölüm · kapalı/arşiv dahil
  Üst yazı + tam rapor               UDF · DOCX      ⚠ 22 bölüm · kapalı/arşiv dahil
  Belge seti (ZIP)                   UDF + DOCX      Üst yazı + rapor + ekler
  Yazdır / PDF
  Metinler
```

- “Tam rapor” ve “Üst yazı + rapor” seçilince onay: “Kapalı ve arşivdeki bölümler de girecek.”
- Birincil düğme yalnız **Rapor (açık bölümler) UDF** olarak kalır.

### 5.4 Önizleme

- Varsayılan **sığdır**: kâğıt, görünür alanın genişliğine ölçeklenir; yatay kaydırma olmaz.
- Görünür **sayfa gezinme**: `‹ Sayfa 3 / 12 ›` kâğıdın altında/üstünde.
- Yakınlaştırma: `%50 · %75 · %100 · %125`; “Gerçek A4 genişliği” isteğe bağlı.
- Etiket: “Ekran önizlemesi (yaklaşık sayfa). Kesin sayfa düzeni PDF/UDF’tedir.”
- Mobilde varsayılan sığdır; yatay kaydırma yalnız %100’de ve açıkça seçilirse.

### 5.5 Bölüm düzenleyici

Tek çekmece, üç katlanır bölüm:

1. **Durum** — Açık/kapalı, arşiv, EK sahipliği, parçalar; “Bu bölüm neden görünmüyor?” tek cümle.
2. **İçerik** — Serbest metin, taslak, varsayılana dön, kayıtlı metinler (ikincil açılır).
3. **Tablolar** — Parçalar ve sütun çipleri; “Tümünü aç/kapat”.

### 5.6 Kontrol modu

İki seçenek var:

- **A)** “Kontrol” gerçekten **salt-okunur** olur: checkbox, ↑↓, Düzenle, başlık düzenleme kapalı; yalnız çıktı ve gezinme açık.
- **B)** “Düzenle/Kontrol” modu kaldırılır; “Kontrol” yalnız sağ çekmecedeki bir sekme olur.

Öneri: **B**. Bugünkü mod düzenlemeyi kilitlemediği için “kontrol” sözcüğü yanıltıyor; salt-okunur mod daha büyük bir davranış değişikliği ve ayrı bir sürüm hak ediyor.

---

## 6. Aşamalı plan

| Aşama | Önerilen sürüm | İş | Kabul ölçütü |
|---|---|---|---|
| 0 | v2.618 | **Doğru durum**: `reportSectionStatus(c,key)` + iskelet rozetleri + “neden görünmüyor” | Her bölüm için tek durum; dört kapı test matrisi; UI 0 bulgu |
| 1 | v2.619 | **Tek çıktı menüsü**: kapsam etiketi, kapalı/arşiv uyarısı, birincil UDF | Aynı çıktı tek yerde; kapsam testi; üç çıktı eşitliği |
| 2 | v2.620 | **Önizleme**: sığdır varsayılan, görünür sayfa gezinme, mobil yatay kaydırma yok | 6 genişlikte 0 bulgu; sayfa taşması yok; ekran görüntüsü |
| 3 | v2.621 | **Bölüm düzenleyici**: Durum/İçerik/Tablolar; sütunlar burada; “Rapor alanları” sadeleşir | Bölüm ayarları tek yerde; kullanıcı testi |
| 4 | v2.622 | **Kontrol modu + temizlik**: mod kaldırılır/read-only; “Arşiv (0)” gizli; belge araçları menüsü | Mod çelişkisi yok; UI 0 bulgu |
| 5 | v2.623 | **Belge yapısı**: üst yazı → EK-1 → EK-2… görünümü; EK sahipliği rozeti | ZIP kapsamı ile ekran aynı; kullanıcı EK’i tek bakışta anlar |

Her aşamada:

- Rapor metinleri ve üç çıktı **değişmez** (metin envanteri + tutarlılık testi).
- Veri silinmez; yalnız görünürlük/sunum değişir.
- `bash tools/test.sh`, `node tools/akis-akis-testi.mjs`, `node tools/akis-denetimi.mjs --kati`, `node tools/ui-denetim.mjs --kati` yeşil.
- Gerçek Chromium’da 1440/1024/720/414/390/360 genişlikte ekran görüntüsü.

### 6.1 İlk adım (v2.618) — küçük ve güvenli

1. `reportSectionStatus(c,key)` ekle: `visible`, `off`, `archived`, `annex`, `empty`, `partsOff`.
2. İskelet satırında tek rozet göster; tıklayınca “Durum” açıklaması.
3. Üst yazı ekindeki bölüme **“EK-2’de”** rozeti + **“Rapora geri al”**.
4. Parçaları kapalı bölüme **“Parçalar kapalı”** + **“Tümünü aç”**.
5. “Tümünü kapat”ta imzayı koru; “Tümünü aç”ta gömülü metadata’yı açma.
6. Dört kapı için birim testi: `sections × archived × letterAnnexes × parts`.
7. Çıktı/önizleme tasarımına dokunma.

Bu adım, kullanıcının “açık ama görünmüyor / kapalı ama çıktıda var” sorusunu **ekranı büyütmeden** yanıtlar.

---

## 7. Riskler ve yapılmayacaklar

- Rapor metnini, hukuki çerçeveyi ve üç çıktı eşitliğini değiştirmek yok.
- “Tam rapor” özelliğini kaldırmak yok; yalnız kapsamını açık yazmak var.
- Ekran önizlemesinde **kesin sayfa** vaadi yok; kesin sayfa PDF/UDF’tedir.
- Kırpma yok: sığmayan içerik sarar veya ölçeklenir; `overflow:hidden` ile sessiz kesme yok.
- Derin bağlantı, klavye ve mobil akış korunur.
- Yeni bir çatı/framework eklenmez; mevcut tek sayfa mimarisi korunur.

---

## 8. Karar bekleyen sorular

1. **“Tam rapor”** kapalı bölümleri içermeye devam etsin mi? (Öneri: evet, ama etiket + onay.)
2. **“Kontrol”** gerçekten salt-okunur mu olsun, yoksa yalnız panel mi? (Öneri: panel.)
3. **“Sade rapor”** 9 mu 11 mi? (Öneri: dinamik sayı + içerik listesi.)
4. Önizleme varsayılanı **sığdır** mı, **gerçek A4** mü? (Öneri: sığdır; gerçek A4 opsiyonel.)
5. **Arşiv** ayrı panel mi, iskelet içinde “Arşivde” filtresi mi? (Öneri: filtre + rozet.)

---

## 9. Özet cümle

Rapor ekranında eksik olan özellik değil, **görünürlük sözleşmesi**: kullanıcı bir bölümün neden görünmediğini ve bir çıktının neyi içerdiğini tek bakışta görmeli. Önce bunu düzeltmek, sonra çıktıları ve önizlemeyi sadeleştirmek en düşük riskli yoldur.
