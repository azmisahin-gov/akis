# Sayfa Düzeni ve Masaüstü Hazırlık Planı

> **Durum:** **v2.506 uygulandı** (depolama ve platform adaptörü). Sıradaki
> adım **v2.507** (Tauri kabuk denemesi, ayrı dal).
> Uygulama onayı verildi (2026-12-02).
>
> **Kapsam:** Uygulamanın sayfa/görünüm düzeni, eylemlerin tek eve taşınması,
> gezinme ve komut mimarisi, masaüstü (Tauri) hazırlığı.
>
> **Kapsam dışı:** Rapor metinleri, üç çıktı (HTML/DOCX/UDF) eşitliği, veri
> şeması (`schema.js`), delil edinme aracı, model/ASR davranışı.
>
> **Değişmez:** Rapor bilirkişi adına yazılır; ölçülmeyen değer yazılmaz;
> üç çıktı aynı metni üretir; uygulama tarayıcıda, kurulumsuz çalışmaya devam eder.

---

## 1. Neden bu plan

Kullanıcının gözlemi: sayfalar bir bütüne oturmamış; aynı iş birden çok yerde;
“Dosya” sayfası özet/dashboard gibi; “İnceleme” sayfası neredeyse boş; dosya
işlemleri üst şeritte ve 460 px’lik çekmecede sıkışmış.

Bu plan, **her verinin ve her eylemin tek bir evi** olacak şekilde sayfaları
yeniden tanımlar. Amaç yalnız bugünkü karmaşayı azaltmak değil; aynı düzeni
masaüstü kabuğuna (Tauri) taşınabilecek biçimde ayırmaktır.

---

## 2. Ölçülen bugünkü durum

### 2.1 Görünümler

| # | Görünüm | Bugün ne tutuyor | Sorun |
|---|---|---|---|
| 1 | `overview` / Özet | Teslim paneli, 4 KPI, 8 adımlı akış, hızlı erişim, dosya özeti, iş yükü | Dosya sayfasıyla neredeyse aynı paneli iki kez gösteriyor |
| 2 | `process` / Süreç | 8 aşamalı süreç haritası | Özet’teki 8 adımlı akışın ayrıntılı kopyası; ikisi de aynı veriden besleniyor |
| 3 | `case` / Dosya | Teslim paneli + fizikî dosya + kapsam + künye + eksikler | Dashboard gibi; düzenleme 460 px çekmecede, 8 bölümlü uzun form |
| 4 | `audio` / Deliller | Kayıt listesi + kayıt detayı (Deşifre, Konuşmacılar, Ölçümler, Kayıt bilgileri) | Adı “Deliller” ama asıl inceleme çalışma alanı burada |
| 5 | `questions` / İnceleme | 3 giriş: kapsam, sorular, yöntem | Kapsam tek textarea; yöntem yalnız Rapor’a yönlendirme; sayfa boş |
| 6 | `report` / Rapor | İskelet + A4 önizleme + bölüm düzenle + ayarlar + üst yazı | Yoğun araç çubuğu; işlevsel ama gruplanmamış |

Üst şeritteki görünüm numaraları gezinme sırasıyla uyuşmuyor:
`Dosya = 01`, `Deliller = 02`, `İnceleme = 03`, `Rapor = 04`; `Süreç` numarasız
ve ray sırasında Dosya’dan önce. (`switchView` içindeki sabit liste.)

### 2.2 Aynı işin birden çok evi

| İş / veri | Bugünkü evler | Sonuç |
|---|---|---|
| Dosya künyesi / taraflar / tarihler / bilirkişi | Üst şerit ✎, Özet’te 3 ayrı düğme, Dosya sayfası “Düzenle”, Süreç 1. adım, çekmece | Aynı forma 7–8 kapı; form 460 px çekmecede |
| Görevlendirme kapsamı (`assignmentScope`) | İnceleme → “Görevlendirme kapsamı”; Dosya’daki kapsam kartı yalnız okur ve İnceleme’ye atlar | Veri bir sayfada, özeti başka sayfada; düzenleme yeri ters |
| Fizikî dosya teslim/iade | Dosya sayfası paneli, çekmece §07, “Kaynaklar” diyaloğundaki “Fizikî dosyaya git” | Üç kapı; biri diyalog içinde |
| Delil/kaynak ekleme | “Kaynaklar” diyaloğu, Deliller sayfası, Özet hızlı erişim, süreç 4. adım | Giriş noktaları dağınık |
| Paket işlemleri (yükle / oluştur / birleştir / arşiv) | Üst şeritte 4 ayrı düğme; arşiv ayrıca çekmece §08 ve süreç 8. adım | Üst şerit kalabalık; aynı iş iki yerde |
| Teslim / rapor hazırlığı | Özet paneli, Dosya paneli, Rapor “Kontrol” | Aynı özet üç yerde |
| Deşifre / konuşmacı / ölçüm | Deliller detayı | “İnceleme” adı taşıyan sayfa boş kalıyor |

### 2.3 Kabuk ve stil

- 6 görünüm, 17 `<dialog>`, 6 çekmece (ayarlar, notlar, dosya, rapor bölüm,
  rapor ayarları, üst yazı ayarları).
- Üst şeritte 11 etkileşimli öğe: dosya seçici, düzenle, yeni, arşiv, sürüm,
  notlar, geri al, paketten yükle, paket oluştur, birleştir, odak.
- `assets/app.css` 979 kural (tarihsel, minify) + `assets/reading-layer.css`
  1633 kural. `.main-area` iki dosyada 15 kez tanımlı; 500 ölü bildirim
  (`docs/CSS_BORCU.md`). Yeni düzen, eski katmanı topluca yeniden yazmadan
  **yeni ve dar kapsamlı** bir kabuk katmanıyla kurulmalı.

---

## 3. Hedef bilgi mimarisi

### 3.1 Ana gezinme (5 çalışma alanı + 1 rehber)

| Sıra | Görünüm | Tek cümlelik görev | Veri sahibi |
|---|---|---|---|
| 1 | **Özet** | “Dosyanın bugünkü durumu ve sıradaki adım nedir?” | Salt okunur özet |
| 2 | **Dosya** | “Dava, görevlendirme, taraflar, bilirkişi, fizikî teslim ve kapsam nedir?” | Dosya künyesi + kapsam + fizikî dosya |
| 3 | **Deliller** | “Hangi kaynak/ortam var, nasıl edinildi, bütünlüğü ne?” | Kaynaklar + edinim + envanter + zincir |
| 4 | **İnceleme** | “Kaydı dinle, deşifreyi kontrol et, konuşmacıyı ve ölçümü yönet.” | Deşifre + konuşmacı + ölçüm + sorular |
| 5 | **Rapor** | “Bölümleri düzenle, kontrol et, UDF/DOCX/PDF üret.” | Rapor + üst yazı + teslim |
| — | **Süreç** | “Görevden teslime kadar neredeyim?” | Salt okunur rehber; veri yazmaz |

**Karar:** `Süreç` ana ray’da kalabilir veya alt “Rehber” düğmesine taşınabilir.
Öneri: ana ray’da **5 çalışma alanı**; `Süreç` ve `Yardım` alt grupta. Böylece
ray daralır, “çalışma” ile “rehber” ayrılır.

### 3.2 Sayfa sözleşmesi (her sayfa için)

1. **Tek veri sahibi:** Sayfa, yalnız kendi verisini düzenler; başka sayfanın
   formunu taşımaz.
2. **Tek ana eylem:** Sayfa başlığında en fazla bir birincil düğme.
3. **Tek düzenleme yeri:** Aynı alan için iki form kimliği (`id`) olmaz.
4. **Kapalı çekmece yok:** Masaüstünde sağ müfettiş (inspector) paneli;
   mobilde sekme. Dosya formu artık çekmece değil, sayfanın kendisi.
5. **Bağlantı, kopya değil:** Özet ve süreç sayfaları yalnız okur ve ilgili
   sayfaya bağlar; form/özet kopyası üretmez.

### 3.3 Sayfa taslakları

#### Özet
```
┌ Sayfa başlığı: Özet · <dosya adı>                 [Teslim: 12 gün] ┐
│ [Kayıt 3] [Süre 02:14] [Çözümlenen 48] [Kontrol %42]              │
├───────────────────────────────┬───────────────────────────────────┤
│ Rapor hazırlığı               │ Sıradaki adım                     │
│ Engelleyen 5 · Uzman 4        │ 1. Fizikî teslimi kaydet → Dosya   │
│ [Rapor kontrolü →]            │ 2. 2 kaydı çözümle → İnceleme      │
├───────────────────────────────┴───────────────────────────────────┤
│ İş yükü ve son işlemler (salt okunur)                             │
└───────────────────────────────────────────────────────────────────┘
```
- Düzenleme düğmesi yok; “Dosya bilgilerini düzenle” → Dosya sayfası.
- Teslim/hazırlık özeti burada; ayrıntı Rapor → Kontrol.

#### Dosya
```
┌ Sayfa başlığı: Dosya · <dosya adı>                    [Kaydedildi] ┐
│ Bölümler: Künye · Taraflar · Görevlendirme · Bilirkişi/Ekip ·      │
│           Fizikî dosya · Kapsam · Arşiv                            │
├───────────────────────────────┬───────────────────────────────────┤
│ Form (tam genişlik, 2–3 sütun)│ Sabit özet                        │
│ - Rapor türü / mahkeme        │ Eksik alanlar                     │
│ - Dosya no / konu             │ Rapora giden alanlar              │
│ - Taraflar                    │ [Rapor kontrolü →]                │
│ - Tarihler / süre             │                                   │
│ - Bilirkişi / ekip            │                                   │
│ - Fizikî teslim / iade        │                                   │
│ - Kapsam metni (aynen)        │                                   │
└───────────────────────────────┴───────────────────────────────────┘
```
- Çekmece kaldırılır; aynı alan kimlikleri korunur (`#court`, `#fileNo`…).
- `assignmentScope` buraya taşınır; İnceleme’deki kopya kaldırılır.
- Teslim paneli ve “Eksikler” paneli buradan çıkar; Özet’e/Rapor’a bağlanır.

#### Deliller
```
┌ Sayfa başlığı: Deliller                    [Delil ekle] [Kaynaklar] ┐
│ Kaynak özeti: Fizikî 2 · Dijital 1 · UYAP 3 · Manuel 0             │
├────────────────────────────────────────────────────────────────────┤
│ Kayıt envanteri tablosu (dosya, süre, SHA-256, köken, durum)       │
│ [satır → kayıt ayrıntısı (salt okunur) / İnceleme’de aç]           │
├────────────────────────────────────────────────────────────────────┤
│ Edinim ve bütünlük: paket, doğrulama, hash, zincir günlüğü         │
└────────────────────────────────────────────────────────────────────┘
```
- “Kaynakları yönet” diyaloğu sayfaya gömülür (fizikî kalem, UYAP, elle,
  edinim aracı).
- Deşifre editörü burada **değil**; yalnız envanter ve bütünlük.

#### İnceleme
```
┌ Sayfa başlığı: İnceleme · <kayıt>          [Kayıt seç] [Durum]      ┐
│ Sekmeler: Deşifre · Konuşmacılar · Ölçümler · Sorular               │
├──────────────┬──────────────────────────────┬──────────────────────┤
│ Kayıt listesi│ Oynatıcı + dalga             │ Seçili bölüm         │
│ arama/durum  │ Bölüm listesi + deşifre      │ konuşmacı, durum,    │
│              │                              │ gözlem, zaman        │
└──────────────┴──────────────────────────────┴──────────────────────┘
```
- Bugünkü `view-audio` çalışma alanı buraya taşınır.
- `Sorular` sekmesi bugünkü “Cevaplanacak sorular”ı taşır; kapsam burada olmaz.
- Masaüstünde sağ müfettiş yeniden boyutlandırılabilir; mobilde alta düşer.

#### Rapor
```
┌ Sayfa başlığı: Rapor · [Rapor | Üst yazı]       [Kontrol] [Çıktı ▾] ┐
├──────────────┬──────────────────────────────┬──────────────────────┤
│ Bölüm iskeleti│ A4 önizleme                  │ Bölüm düzenle /      │
│ sırala/aç    │                              │ rapor ayarları       │
└──────────────┴──────────────────────────────┴──────────────────────┘
```
- Mevcut yapı korunur; araç çubuğu “Belge”, “Kontrol”, “Çıktı” gruplarına ayrılır.
- Üst yazı ayrı belge sekmesi olarak kalır.

---

## 4. Tek ev matrisi (uygulama sırası)

| Veri / eylem | Hedef ev | Kaldırılacak kopya |
|---|---|---|
| Künye, taraflar, tarihler, bilirkişi, ekip | **Dosya** | Çekmece formu; Özet’teki 3 düzenleme düğmesi |
| Görevlendirme kapsamı | **Dosya → Kapsam** | İnceleme’deki textarea; Dosya’daki salt-okunur kapsam kartı |
| Fizikî teslim/iade + tutanaklar | **Dosya → Fizikî dosya** | “Kaynaklar” içindeki “Fizikî dosyaya git” (bağlantı kalır) |
| Kaynaklar, UYAP/elle ekleme, edinim aracı | **Deliller** | `sourcesDialog`; Özet hızlı eylem |
| Envanter, bütünlük, zincir | **Deliller** | Kayıt detayındaki kopya özetler |
| Deşifre, konuşmacı, ölçüm | **İnceleme** | Deliller detayındaki çalışma alanı |
| Sorular ve cevaplar | **İnceleme → Sorular** | İnceleme’nin ayrı “sorular” girişi (sekme olur) |
| Yöntem, sınırlılık, sonuç | **Rapor** | İnceleme’deki “Yöntem ve değerlendirme” yönlendirme sekmesi |
| Paket yükle/oluştur/birleştir/arşiv | **Dosya menüsü** (+ Dosya → Arşiv) | Üst şeritteki 4 ayrı düğme; çekmece §08 |
| Teslim/hazırlık özeti | **Özet** (özet) + **Rapor → Kontrol** (ayrıntı) | Dosya’daki teslim paneli |
| Ayarlar | **Ayarlar** (genel) | Rapor/üst yazı ayarları kendi sayfasında kalır (bağlamsal) |
| Çalışma notları | **Notlar** (genel) | — (dosya işlemi değil) |
| Sürüm/yenileme | **Tek giriş** (alt ray veya Dosya menüsü) | Üst şeritteki ikinci sürüm düğmesi |

---

## 5. Kabuk (shell) tasarımı

### 5.1 Tek Dosya menüsü

```
Dosya ▾
  Yeni dosya                 Ctrl+N
  Paketten yükle…            Ctrl+O
  Paket oluştur…             Ctrl+Shift+S
  Birleştir…
  ─────────────────────────
  Arşiv…
  Son kullanılanlar ▸
```

- Dosya seçici (case switcher) dosya adını gösterir; menüyü açar.
- “Düzenle” ayrı bir düğme değil; **Dosya sayfasına gider**.
- Üst şeritte yalnız: dosya adı/menü, kayıt durumu, geri al, notlar, yardım,
  ayarlar, sürüm. Paket düğmeleri menüye girer.

### 5.2 Durum çubuğu

Alt çubuk tek kaynak olur:
`<dosya no> · <mahkeme>` | `<n> kayıt · <n> bölüm · %<n> denetim` |
`model: yüklü/yok` | `<depolama>`.
Üst şeritteki yinelenen “Kayıt güncel / Paket yok / Dava 2 KB / %0” rozetleri
buradan veya Ayarlar’dan okunur.

### 5.3 Komut kaydı

Her eylem tek bir kayıtta tanımlanır:

```js
COMMANDS = {
  'case.new':     { label: 'Yeni dosya', shortcut: 'Ctrl+N', run, when },
  'case.import':  { label: 'Paketten yükle…', shortcut: 'Ctrl+O', run },
  'case.export':  { label: 'Paket oluştur…', shortcut: 'Ctrl+Shift+S', run },
  'case.merge':   { label: 'Birleştir…', run },
  'case.archive': { label: 'Arşiv…', run },
  'case.edit':    { label: 'Dosya bilgileri', run: () => go('case') },
  'evidence.add': { label: 'Delil ekle', run },
  'report.check': { label: 'Rapor kontrolü', run }
}
```

- Ray, üst şerit, hızlı eylemler, süreç haritası ve masaüstü menüsü **komut
  kimliğine** bağlanır; etiket/metin kopyalanmaz.
- Test: her komut kimliği benzersiz; her düğme geçerli bir komuta bağlı;
  aynı komut aynı görünümde iki kez basılmıyor.

### 5.4 Görünüm kaydı

```js
VIEWS = [
  { id: 'overview', label: 'Özet',     icon: '▦', group: 'work',  render: renderOverview },
  { id: 'case',     label: 'Dosya',    icon: '▤', group: 'work',  render: renderCase },
  { id: 'evidence', label: 'Deliller', icon: '◖', group: 'work',  render: renderEvidence },
  { id: 'review',   label: 'İnceleme', icon: '☷', group: 'work',  render: renderReview },
  { id: 'report',   label: 'Rapor',    icon: '▧', group: 'work',  render: renderReportView },
  { id: 'process',  label: 'Süreç',    icon: '◈', group: 'guide', render: renderProcess }
]
```

- `switchView` artık sabit etiket/numara tablosu kullanmaz.
- Ray, sayfa başlığı, `aria-label` ve `data-view` bu kayıttan üretilir.
- Üst şeritteki `01 / AKIS` numaraları kaldırılır; numara yalnız süreç
  aşamalarında (1–8) kalır.

### 5.5 Yerleşim ilkelleri

Ortak bileşenler (vanilla JS, string döndüren yardımcılar):

- `pageHeader({eyebrow,title,description,actions})`
- `panel({eyebrow,title,actions,body})`
- `splitPane({left,center,right})` — masaüstünde yeniden boyutlandırılabilir
- `inspector({title,body})` — masaüstünde sağ panel, mobilde sekme
- `toolbar({groups})`, `menu({items})`, `emptyState({icon,title,text})`
- `formGrid({cols})`, `field({label,hint,control})`

Yeni `assets/shell.css` yalnız bu ilkelleri ve kabuğu tanımlar; eski
`app.css`/`reading-layer.css` topluca yeniden yazılmaz. Yeni katmanda
`!important` kullanılmaz; `tasarim-testi` eşikleri korunur.

---

## 6. Masaüstü (Tauri) hazırlığı

Masaüstü, uygulamanın yeniden yazılması değildir. Aynı statik dosyalar Tauri
webview’inde açılır; yalnız **dış kabuk** değişir.

### 6.1 Platform adaptörü

```js
// assets/platform/index.js
export const platform = {
  pickFiles({ accept, multiple }) {},
  pickSave({ suggestedName, mime }) {},
  readFile(file) {},
  writeFile(handle, blob) {},
  clipboardWrite(text) {},
  notify(message, { urgent }) {},
  openExternal(url) {},
  isDesktop: false
};
```

- Bugün: `platform-web.js` (dosya seçici, Blob indirme, pano, bildirim).
- Yarın: `platform-desktop.js` (Tauri `dialog`, `fs`, `clipboard`, `notification`).
- Çağıran kod `platform.*` kullanır; `document.createElement('a')` veya
  `<input type=file>` doğrudan sayfalara gömülmez.

### 6.2 Depolama adaptörü

```js
// assets/storage/index.js
export const storage = {
  loadCases(), saveCases(cases),
  putAsset(id, blob), getAsset(id), deleteAsset(id),
  estimate(), migrate()
};
```

- Bugün: `localStorage` (`mihenk.pro.cases.v1`) + IndexedDB (`mihenk-pro-assets`).
- Yarın: masaüstünde dosya/SQLite; şema (`schema.js`) değişmez.
- Test: bellek içi sahte adaptörle yuvarlak yol; göç; bozuk kayıt davranışı.

### 6.3 Rota ve pencere durumu

- `#/ozet`, `#/dosya/kunye`, `#/deliller/kaynaklar`, `#/inceleme/desifre`,
  `#/rapor/duzenle`, `#/surec`.
- Masaüstü menüsü ve kısayollar bu rotalara bağlanır.
- Panel genişlikleri yalnız oturumluk tutulur (şemaya yazılmaz).

### 6.4 Modül ayrımı

```
assets/
  app.js                 (giriş: kabuk, olay bağlama, durum)
  views/overview.js
  views/case.js
  views/evidence.js
  views/review.js
  views/report.js
  views/process.js
  components/*.js
  commands.js
  views.js
  platform/*.js
  storage/*.js
  schema.js              (değişmez)
  report-model.js        (değişmez)
```

- Yeni modüller `./x.js?v=${APP_VERSION}` deseniyle yüklenir.
- Tarayıcı ve masaüstü aynı `index.html` + aynı modülleri kullanır.
- Ürün çalışma zamanı Python/Node olmaya devam etmez.

---

## 7. Aşamalı uygulama planı

Her aşama **tek konu, tek sürüm**. Sıra bozulmaz; bir aşama yeşil olmadan
sonrakine geçilmez.

| Sürüm | Konu | Görünür değişiklik | Risk |
|---|---|---|---|
| **v2.500** | Görünüm + komut kaydı, numara düzeltmesi | Ray/başlık tek kaynaktan; `01 / AKIS` numaraları kalkar | Düşük |
| **v2.501** | Üst şerit sadeleştirme + tek Dosya menüsü | Paket düğmeleri menüye; üst şerit ferahlar | Düşük-orta |
| **v2.502** | Dosya sayfası gerçek kayıt sayfası | Çekmece kalkar; form sayfada, bölüm nav’lı | Orta-yüksek |
| **v2.503** | Deliller = kaynak/envanter sayfası | “Kaynaklar” diyaloğu sayfaya gömülür | Orta |
| **v2.504** | İnceleme = deşifre çalışma alanı (TAMAMLANDI) | Kayıt listesi + deşifre Deliller’den İnceleme’ye taşındı | Yüksek |
| **v2.505** | Rapor araç çubuğu + Süreç konumu (TAMAMLANDI) | Rapor grupları; Süreç alt “Rehber”e | Düşük |
| **v2.506** | Platform + depolama adaptörü (TAMAMLANDI) | Görünür değişiklik yok | Orta |
| **v2.507** | Tauri kabuk denemesi (ayrı dal) | Masaüstü pencere | Deneysel |

### v2.500 — Görünüm ve komut kaydı (ilk adım)

**Amaç:** Düzenin tek kaynağını kurmak; görünür tasarımı değiştirmemek.

- `assets/views.js`: `VIEWS` kaydı (id, etiket, ikon, grup, sıra, render).
- `assets/commands.js`: `COMMANDS` kaydı; mevcut düğmeler kimliğe bağlanır.
- `switchView` sabit etiket/numara tablosundan kurtulur.
- Ray ve sayfa başlığı kayıttan üretilir; `index.html` yalnız `<nav id="railNav">`
  kabını tutar.
- Üst şeritteki `01 / AKIS` numaraları kaldırılır.
- **Kabul:** `bash tools/test.sh` yeşil; yeni `tools/duzen-testi.mjs`:
  - her `.view` için bir `VIEWS` kaydı, her kayıt için bir `.view`;
  - ray düğmesi sayısı = `VIEWS` (grup filtresiyle);
  - komut kimlikleri benzersiz; her düğme geçerli komuta bağlı;
  - görünüm numarası/etiketi çelişkisi yok;
  - rapor üç çıktı testi değişmedi.

### v2.501 — Üst şerit ve Dosya menüsü

- `Dosya ▾` menüsü: yeni, paketten yükle, paket oluştur, birleştir, arşiv.
- Üst şeritten 4 paket düğmesi kalkar; dosya seçici + düzenle bağlantısı kalır.
- Durum rozetleri alt durum çubuğuna taşınır.
- **Kabul:** Her paket işlemi menüden erişilebilir; klavye ile açılır/kapanır;
  odak tuzağı yok; mevcut işlevler birebir aynı.

### v2.502 — Dosya sayfası

- Çekmece formu sayfaya taşınır; aynı `id`’ler korunur.
- Bölüm nav’ı: Künye, Taraflar, Görevlendirme, Bilirkişi/Ekip, Fizikî dosya,
  Kapsam, Arşiv.
- `assignmentScope` İnceleme’den buraya taşınır.
- Dosya’daki teslim paneli ve “Eksikler” kaldırılır; Özet’e bağlanır.
- **Kabul:** Tüm alanlar kaydedilir/yüklenir; eski dosya kaybı yok; mobilde
  tek sütun; rapor çıktısı değişmez; çekmeceye giden tüm kapılar sayfaya gider.

### v2.503 — Deliller (TAMAMLANDI)

- `sourcesDialog` içeriği sayfaya gömülür: fizikî kalem, UYAP, elle, edinim aracı.
- Kayıt envanteri + edinim/bütünlük/zincir aynı sayfada.
- **Kabul:** Dosya seçme, sürükle-bırak, UYAP, delil paketi, araç indirme
  çalışır; sessiz hata yok; aynı cihaz iki kez yazılmaz.

### v2.504 — İnceleme (TAMAMLANDI)

- `view-audio` çalışma alanı İnceleme’ye taşınır; 3 panelli düzen.
- Sekmeler: Deşifre, Konuşmacılar, Ölçümler, Sorular.
- Deliller’de yalnız envanter/edinim kalır.
- **Kabul:** Oynatma, dalga, bölüm ekleme/silme, onay, konuşmacı, ölçüm,
  soru dayanağı aynı; `scrollIntoView` yeni kullanım yok; 1440/1024/720
  genişlikte kırpma yok; tuval gerçek genişlikte çizilir.

### v2.505 — Rapor ve Süreç (TAMAMLANDI)

- Rapor araç çubuğu gruplanır (Belge / Kontrol / Çıktı).
- Süreç ana raydan alt “Rehber”e taşınır (veya karar verilen yerde kalır).
- **Kabul:** Üç çıktı aynı; tüm rapor işlemleri tek menüden; süreç haritası
  erişilebilir.

### v2.506 — Platform/storage adaptörü (TAMAMLANDI)

- `platform/*`, `storage/*` ayrılır; mevcut davranış birebir korunur.
- **Kabul:** Tarayıcıda tüm dosya/paket işlemleri aynı; sahte adaptörle
  birim testleri; IndexedDB/localStorage göçü bozulmaz.

### v2.507 — Tauri denemesi (opsiyonel, ayrı dal)

- Aynı statik dosyalar Tauri webview’inde; `platform-desktop.js`.
- Ana yayına girmez; ölçüm ve kullanıcı onayı olmadan ürünleşmez.

---

## 8. Test ve doğrulama

Her aşamada:

1. `bash tools/test.sh` → 3420 birim + 583 şema + rapor/sürüm/tasarım yeşil.
2. Yeni `tools/duzen-testi.mjs` (statik):
   - görünüm kaydı ↔ DOM `.view` eşitliği;
   - komut kimliği benzersizliği ve erişilebilirliği;
   - aynı form `id`’sinin iki görünümde bulunmaması;
   - ray/başlık/`aria-label` tutarlılığı;
   - yasak `scrollIntoView` kullanımı.
3. Gerçek Chromium’da her aşama için:
   - 1440×900, 1024×768, 720×900;
   - klavye-only (Tab/Shift+Tab/Esc/Enter), odak görünür;
   - ekran okuyucu landmark’ları (nav, main, dialog adları);
   - kırpma ölçümü: `scrollHeight > clientHeight` olan kaplar raporlanır.
4. Rapor üç çıktı eşitliği: `tools/rapor-tutarlilik-testi.mjs` değişmeden geçer.
5. Sürüm zinciri: `APP_VERSION`, `index.html` dört `?v=`, `version.json`,
   `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `AGENTS.md`, `VERSION_NOTICES`,
   metin envanteri.

---

## 9. Yapılmayacaklar

- Rapor metinlerini, bölüm sırasını veya üç çıktı üretimini bu plan için değiştirmek.
- `schema.js` veri modelini değiştirmek (yalnız UI yeri değişir).
- Eski `app.css`/`reading-layer.css` dosyalarını topluca yeniden yazmak.
- Framework (React/Vue) veya build adımı eklemek; GitHub Pages kurulumsuz kalır.
- Aynı anda iki sayfayı taşımak; her sürüm tek konu.
- Masaüstü için ayrı bir kod tabanı çatallamak; aynı çekirdek + adaptör.
- Kullanıcı onayı olmadan Tauri’yi ana yayına almak.

---

## 10. Karar bekleyen sorular

1. **Ana gezinme:** 5 çalışma alanı + alt “Rehber” mi, 6 eşit öğe mi?
2. **Dosya formu:** Tek sayfada bölüm nav’ı mı, sekmeli sayfa mı?
3. **İnceleme:** 3 panelli çalışma alanı mı, sekmeli tam genişlik mi?
4. **Komut paleti:** `Ctrl+K` istiyor muyuz, yoksa yalnız menü/kısayol mu?
5. **Rota:** Hash rota (`#/dosya/kunye`) şimdi mi, masaüstü aşamasında mı?
6. **Süreç:** Ana rayda mı kalsın, “Yardım/Rehber” altına mı insin?
7. **Mobil:** 720 px altı düzen aynı öncelikte mi korunsun?

Bu sorular yanıtlanmadan v2.500 (görünüm/komut kaydı) güvenle başlatılabilir;
v2.502 ve sonrası için yanıt gerekir.
