# Sayfa Düzeni ve Web UI Sağlamlaştırma Planı

> **Durum:** **v2.516 UI regresyon kapısı kapandı** (kullanıcı onayı 2026-12-02).
> **Yeni odak: kullanıcı akışı ve bilgi mimarisi** (v2.517+). Teşhis ve hedef
> akış: `docs/KULLANICI_AKISI_DENETIMI.md`. Uygulama sırası ve kapsam kullanıcı
> onayına tabidir. Tauri/masaüstü çalışması **şimdilik ertelendi**. **UI
> denetimi 0 bulgu.** Kapı belgesi: `docs/REGRESYON_KAPISI.md`.
>
> **Kapsam:** Görünümler, paneller, diyaloglar, çekmeceler, formlar, tablolar,
> oynatıcı/deşifre çalışma alanı, rapor araç çubuğu, geri bildirim ve
> erişilebilirlik. Rapor metinleri ve üç çıktı (HTML/DOCX/UDF) eşitliği
> değişmez.
>
> **Kapsam dışı (şimdilik):** Tauri/masaüstü kabuğu, ayrı kod tabanı, framework
> veya build adımı, veri şeması (`schema.js`), delil edinme aracı, ASR/model
> davranışı.
>
> **Değişmez:** Rapor bilirkişi adına yazılır; ölçülmeyen değer yazılmaz;
> üç çıktı aynı metni üretir; uygulama tarayıcıda, kurulumsuz çalışmaya devam eder.

---

## 1. Neden bu plan

Kullanıcının gözlemi: sayfalar bir bütüne oturmamış; aynı iş birden çok yerde;
“Dosya” sayfası özet/dashboard gibi; “İnceleme” sayfası neredeyse boş; dosya
işlemleri üst şeritte ve 460 px’lik çekmecede sıkışmış.

Bu plan, **her verinin ve her eylemin tek bir evi** olacak şekilde sayfaları
yeniden tanımlar. v2.506’ya kadar sayfa/görünüm ayrıştırması tamamlandı.
Şimdiki amaç, **mevcut web sürümünde** her UI bileşeninin gerçek kullanıcı
deneyimini, kullanılabilirliğini ve düzen sağlamlığını ölçüp iyileştirmektir.
Masaüstü (Tauri) taşıması şimdilik ertelendi; aynı çekirdek ve adaptörler
ileride ayrı dalda değerlendirilecektir.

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

> Ayrıntılı değerlendirme, ölçülen sorunlar ve aşamalı sadeleştirme planı:
> [`RAPOR_EKRANI_DEGERLENDIRME.md`](RAPOR_EKRANI_DEGERLENDIRME.md).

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

## 6. Web UI sağlamlaştırma ilkeleri

Bu turda **görünür ürün davranışı** değil, **kullanıcının gördüğü ve
kullandığı her yüzey** ele alınır. Her ekran ve bileşen şu ölçütlerle denetlenir:

1. **Tek ev, tek kaynak:** Aynı iş iki yerde; aynı etiket iki biçimde olmaz.
   Başlık, sütun, düğme ve metin tek kaynaktan gelir.
2. **Dört durum:** Her görünüm/panel için **boş · yükleniyor · hata · dolu**
   hâli tasarlanır. Boş ekran sessiz kalmaz; neden ve sonraki adım yazar.
3. **Kırpma yok:** `overflow:hidden` ile sessiz kesme yok; sığmayan öğe sarar.
   Ölçüm: `scrollHeight > clientHeight`, yatay taşma, kesilen düğme.
4. **Klavye-first:** Tab/Shift+Tab sırası, Enter/Esc, ok tuşları, kısayollar;
   odak her zaman görünür; odak tuzağı yalnız diyalog/çekmecede ve doğru.
5. **Ekran okuyucu:** `nav`/`main`/`dialog` adları, `aria-label`,
   `aria-current`, `aria-live`, `role=alert`; ikon-only düğmede etiket.
6. **Dört genişlik:** 1440×900, 1024×768, 720×900, 360×800. Dar ekranda tek
   sütun; dokunma hedefi yeterli; yatay kaydırma yalnız bilinçli yerlerde.
7. **Tema ve kontrast:** Açık/koyu/sepya; AA kontrast; `prefers-reduced-motion`;
   font ölçeği; renk körlüğünde metin+kenarlık.
8. **Sessiz hata yok:** Her async işlemde yükleme/başarı/hata; hata nedeni ve
   ne yapılacağı görünür; tekrar deneme yolu var.
9. **Ölç, tahmin etme:** Her düzeltme öncesi/sonrası gerçek Chromium’da ölçüm;
   ekran görüntüsü ve not.
10. **Tek konu, tek sürüm:** Bir sürümde bir UI katmanı; yeşil olmadan
    sonrakine geçilmez.

### 6.1 Denetim kapsamı

| Katman | Neler |
|---|---|
| Kabuk | Ray, üst şerit, durum çubuğu, sayfa başlığı, sekmeler, mobil ray |
| Dosya | Künye, taraflar, görevlendirme, bilirkişi/ekip, kapsam, fizikî dosya, arşiv |
| Deliller | Kaynak kartları, UYAP/elle ekleme, envanter, edinim/bütünlük/zincir |
| İnceleme | Kayıt listesi, oynatıcı/dalga, bölüm listesi, deşifre editörü, konuşmacı, ölçüm, sorular |
| Rapor | Araç çubuğu, iskelet, A4 önizleme, bölüm düzenleyici, ayarlar, üst yazı, teslim |
| Katmanlar | 17 diyalog, çekmeceler, menüler, açılır paneller |
| Geri bildirim | Toast, uyarı bandı, ilerleme, boş durum, hata kurtarma |
| Erişilebilirlik | Kontrast, odak, klavye, ekran okuyucu, hareket azaltma |
| Performans | Büyük listeler, yeniden çizim, debounce, CSS borcu |

### 6.2 UI denetim aracı

Yeni `tools/ui-denetim.mjs` (statik) şunları arar:

- yinelenen `id`, etiketsiz form alanı, `aria-*` eksikliği;
- `button` üzerinde `type` yokluğu, ikon-only düğmede `aria-label` yokluğu;
- `dialog`/çekmecede ad, `Esc`, geri odak ve odak tuzağı kancası;
- `overflow:hidden`, sabit `height`, `scrollIntoView` kullanımı;
- tablo başlığı/`scope`, `role` tutarlılığı, `tabindex` suiistimali;
- `!important` ve ölü CSS bütçesi (mevcut eşikler korunur).

Gerçek Chromium ölçümü ayrı yapılır; statik araç onun yerine geçmez.

---

## 6A. ERTELENDİ — Masaüstü (Tauri) notları

> **Bu bölüm şimdilik uygulanmayacak.** Tauri çalışması ana odak değildir;
> v2.507+ kapsamında değildir. Aşağıdaki notlar ileride ayrı dalda
> değerlendirilmek üzere saklanır. Mevcut `platform`/`storage` adaptörleri bu
> hazırlığın geriye dönük kazanımıdır; web sürümü bunlarla çalışmaya devam eder.

Masaüstü, uygulamanın yeniden yazılması değildir. Aynı statik dosyalar Tauri
webview’inde açılır; yalnız **dış kabuk** değişir.

### 6A.1 Platform adaptörü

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

### 6A.2 Depolama adaptörü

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

### 6A.3 Rota ve pencere durumu

- `#/ozet`, `#/dosya/kunye`, `#/deliller/kaynaklar`, `#/inceleme/desifre`,
  `#/rapor/duzenle`, `#/surec`.
- Masaüstü menüsü ve kısayollar bu rotalara bağlanır.
- Panel genişlikleri yalnız oturumluk tutulur (şemaya yazılmaz).

### 6A.4 Modül ayrımı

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
| **v2.507** | UI envanteri ve ölçümü (TAMAMLANDI) | Görünür değişiklik yok; denetim raporu | Düşük |
| **v2.508** | Kabuk ve gezinme (TAMAMLANDI) | 360 px taşması, `aria-current`, odak halkası | Düşük-orta |
| **v2.509** | Formlar ve veri girişi (TAMAMLANDI) | Dosya kaydırma, ekip alanları, etiketler, `button type` | Orta |
| **v2.510** | Deliller ve İnceleme (TAMAMLANDI) | 360 px taşma, çip kesmesi; 24 hücre ✓ | Orta-yüksek |
| **v2.511** | Rapor ve çıktı yüzeyi (TAMAMLANDI) | `th scope`, rapor yüzeyi ölçümü; üç çıktı değişmedi | Orta |
| **v2.512** | Diyalog, çekmece ve katmanlar (TAMAMLANDI) | Rol, odak, tuzak, Esc, geri odak, kaydırma kilidi | Orta |
| **v2.513** | Geri bildirim ve dayanıklılık (TAMAMLANDI) | Yeniden dene, hata görünürlüğü, boş durumlar | Orta |
| **v2.514** | Erişilebilirlik ve tasarım tokenları (TAMAMLANDI) | En küçük yazı 12 px, hedef 24 px; 0 bulgu | Orta |
| **v2.515** | Performans ve CSS borcu (TAMAMLANDI) | Büyük liste, yeniden çizim, ölü CSS | Orta |
| **v2.516** | UI regresyon kapısı (TAMAMLANDI) | Tam matris, ekran görüntüleri, kullanıcı onayı | Düşük |
| — | Tauri (ERTELENDİ) | Masaüstü kabuk; ana yayına girmez | Deneysel |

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

### v2.507 — UI envanteri ve ölçümü (TAMAMLANDI)

**Sonuç:** `tools/ui-denetim.mjs` (statik + gerçek Chromium) ve
`docs/UI_DENETIMI.md` yazıldı. 1440/1024/720/360 ölçüldü; 14 bulgu (F1–F14)
önceliklendirildi; `tools/ui-denetim-taban.json` regresyon tabanı (69 kimlik)
oluşturuldu. Görünür tasarım değişmedi; rapor çıktıları değişmedi.

**Amaç:** Düzeltmeden önce neyin bozuk olduğunu ölçmek; görünür tasarımı
değiştirmemek.

- `docs/UI_DENETIMI.md`: görünüm/panel/diyalog/çekmece envanteri; her satırda
  sorun, önem (engelleyen/uzman/iyileştirme), kanıt ve öneri.
- `tools/ui-denetim.mjs`: statik denetim (yinelenen `id`, etiketsiz alan,
  `aria-*`, `button type`, `dialog` adı/Esc/geri odak, `overflow:hidden`,
  sabit yükseklik, `scrollIntoView`, tablo `scope`, `tabindex`).
- Gerçek Chromium: 1440/1024/720/360; klavye-only; kırpma ve yatay taşma
  ölçümü; ekran görüntüleri.
- **Kabul:** Envanter tam; ölçüm raporu yazıldı; düzeltme listesi önceliklidir;
  `bash tools/test.sh` yeşil; rapor çıktıları değişmedi.

### v2.508 — Kabuk ve gezinme (TAMAMLANDI)

**Sonuç:** F2 (360 px üst şerit/ray taşması), F8 (`aria-current`), F9 (odak
halkası) kapandı. `duzen-testi` 3, `tasarim-testi` 5 yeni kontrol kazandı.
Ölçüm: 360 px'te Özet/Deliller/Rapor/Süreç temiz; kalan taşmalar Dosya (F3) ve
İnceleme (F4) içeriğidir → v2.509/v2.510. Bulgular 69 → 60.

- Ray, üst şerit, durum çubuğu, sayfa başlığı, sekmeler, mobil ray.
- Aktif görünüm, `aria-current`, odak görünürlüğü, kısayollar, başlık tutarlılığı.
- Aynı eylemin iki yerde görünmesini kaldır; etiketleri tek kaynağa bağla.
- **Kabul:** Her görünüm erişilebilir; Tab sırası mantıklı; mobilde yatay
  taşma yok; ray/başlık/aria aynı kaynaktan.

### v2.509 — Formlar ve veri girişi (TAMAMLANDI)

**Sonuç:** F1/F5 (Dosya kaydırma), F3 (360 px ekip alanları), F6/F7 (etiketsiz
kontroller), F11 (`button type`) kapandı. `duzen-testi` 5, `tasarim-testi` 4
yeni kontrol kazandı. Ölçüm: Dosya dört genişlikte temiz; etiketsiz kontrol
31 → 0. Bulgular 60 → 47.

- Dosya formu, kapsam, sorular, rapor ayarları, teslim alanları.
- Her alan: görünür etiket, ipucu, hata metni, `aria-describedby`; Enter/Esc
  davranışı; kaydedilmemiş değişiklik uyarısı; autosave geri bildirimi.
- **Kabul:** Etiketsiz alan yok; hata `role=alert`; mobil tek sütun; sessiz
  hata yok; veri kaybı yok.

### v2.510 — Deliller ve İnceleme (TAMAMLANDI)

**Sonuç:** F4 (360 px İnceleme taşması) ve F10 (çip kesmesi) kapandı.
1440/1024/720/360 × 6 görünüm = **24 hücrenin tamamı ✓** (0 taşma, 0 kırpma,
0 taşan öğe, 0 kesik metin). Bulgular 47 → 38; **E: 0, U: 0**.

- Deliller: kaynak kartları, UYAP/elle, envanter, edinim/bütünlük.
- İnceleme: kayıt listesi, oynatıcı/dalga, bölüm listesi, deşifre editörü,
  konuşmacı, ölçüm, sorular.
- Klavye-first düzenleme; odak yönetimi; uzun metin sarma; boş/yükleniyor/hata.
- **Kabul:** Dört genişlikte kırpma yok; oynatıcı klavye erişilebilir; bölüm
  düzenleme klavye ile tamamlanabilir; `scrollIntoView` yeni kullanım yok.

### v2.511 — Rapor ve çıktı yüzeyi (TAMAMLANDI)

**Sonuç:** F14 (`th scope`) kapandı; 22 `<th>` üretim noktasına `scope="col"`,
çalışma zamanında 117 `scope`'suz başlık → 0. Rapor araç çubuğu, iskelet, A4
önizleme, bölüm düzenleyici, ayarlar, üst yazı ve teslim yüzeyleri dört
genişlikte temiz. Üç çıktı testi değişmeden geçti. Bulgular 38 → 18 (E:0, U:0).

- Araç çubuğu grupları, iskelet, A4 önizleme, bölüm düzenleyici, ayarlar,
  üst yazı, teslim.
- Yazdırma/tam ekran; responsive; üç çıktı eşitliği.
- **Kabul:** Tüm rapor işlemleri erişilebilir; yazdırma/PDF düzeni bozulmaz;
  üç çıktı aynı; kırpma yok.

### v2.512 — Diyalog, çekmece ve katmanlar (TAMAMLANDI)

**Sonuç:** 5 çekmeceye `role="dialog"` + `aria-modal`; odak içeri, Tab tuzağı,
Esc, geri odak ve arka plan kaydırma kilidi eklendi. 16 diyalog ölçüldü;
ilerleme penceresi Esc ile kapanır. `ui-denetim` artık tüm katmanları açar.
Katman sorunu 0; bulgular 18 İ (E:0, U:0).

- 17 diyalog + çekmeceler: ad, `role=dialog`, odak tuzağı, Esc, geri odak,
  arka plan kaydırma kilidi, mobil tam ekran, kapatma yolları.
- **Kabul:** Klavye-only kullanılabilir; ekran okuyucu adları var; arka plan
  kaymıyor; odak kaybolmuyor.

### v2.513 — Geri bildirim ve dayanıklılık (TAMAMLANDI)

**Sonuç:** Depolama ve kayıt hatası şeritlerine "Yeniden dene" eklendi; hata
sürerken başarı göstermiyor. Geçersiz paket `role=alert` uyarı veriyor ve dosya
girişini temizliyor. Altı görünümün boş durumu metin + eylem taşıyor.
`ui-denetim` bu yolları gerçek tarayıcıda sınıyor. Bulgular 18 İ (E:0, U:0).

- Toast/uyarı bandı, yükleme, ilerleme, boş durum, hata kurtarma.
- Depolama dolu, model yükleme, içe aktarma hatası, silme/yazma hatası.
- **Kabul:** Her async işlemde yükleme/başarı/hata; tekrar deneme yolu;
  sessiz hata yok.

### v2.514 — Erişilebilirlik ve tasarım tokenları (TAMAMLANDI)

**Sonuç:** F12 (en küçük yazı 12 px) ve F13 (24×24 dokunma hedefi) kapandı.
24 görünüm×genişlik hücresinde taşma, kırpma, kesik metin, küçük yazı ve küçük
hedef **0**. `ui-denetim` tabanı boş; yeni bulgu regresyon sayılır.

- Kontrast (AA), odak halkası, `prefers-reduced-motion`, font ölçeği,
  üç tema, dokunma hedefi, landmark’lar, renk körlüğü.
- **Kabul:** Kontrast ve klavye ölçümü geçer; reduced motion’da animasyon
  durur; temalar okunur.

### v2.515 — Performans ve CSS borcu (TAMAMLANDI)

**Sonuç:** 500 bölümlü dosyada ölçüldü (`tools/performans-testi.mjs`).
Deşifre tuş başına 25,6 → **0,0 ms**, dosya formu 30,4 → **0,1 ms**, kaydırma
200 olay 52,7 → **0,7 ms**, rapor ilk çizim 2004 → **692 ms**. 599 ölü CSS
bildirimi kanıtla silindi (`tools/css-borcu.mjs`; çözümleme haritası 171.519
anahtar aynı, 24/24 ekran görüntüsü bayt bayt aynı). `!important` 26+55 →
**18+41**, `.main-area` 15 → **7**; eşikler düşürüldü. Ayrıntı:
`docs/PERFORMANS.md`, `docs/CSS_BORCU.md`.

- Büyük listeler, yeniden çizim, debounce, gereksiz DOM, ölü CSS,
  `!important` bütçesi.
- **Kabul:** Önce/sonra ölçüm; bütçe artmaz; kullanıcı akışı hızlanır.

### v2.516 — UI regresyon kapısı (TAMAMLANDI)

**Sonuç:** 24 görünüm×genişlik hücresinde **0 bulgu** (E:0, U:0, İ:0);
16 diyalog + 5 çekmece **0 sorun**; klavye 40 Tab / 25 durak / 0 göstergesiz;
üç çıktı eşitliği değişmedi; 24/24 ekran görüntüsü üretildi. Ölçütler ve
kullanıcı onayı listesi `docs/REGRESYON_KAPISI.md`. **Onay alındı (2026-12-02).**

- Tam matris: görünümler × genişlikler × klavye × tema × durumlar.
- Ekran görüntüleri, `bash tools/test.sh`, üç çıktı eşitliği, kullanıcı onayı.
- **Kabul:** Tüm testler yeşil; açık engelleyen UI sorunu yok; sürüm notu ve
  devir notu güncel.

## 12. Kullanıcı akışı ve bilgi mimarisi turu (v2.517+)

**Teşhis:** `docs/KULLANICI_AKISI_DENETIMI.md`. **Uygulama sözleşmesi:**
`docs/KULLANICI_AKISI_UYGULAMA_PLANI.md`. Sıfır veriyle ilk açılış
incelendi; kök neden **“dosya yok” durumunun olmaması** ve **genel/dosya
kapsamının ayrılmaması**. Öneri sırası: v2.517 durum modeli ve ilk açılış;
v2.518 bilgi mimarisi ve tek ev; v2.519 görev akışı ve yönlendirme; v2.520
görsel sadeleştirme; v2.521 regresyon kapısı. Uygulama, hedef akış ve karar
bekleyen sorular onaylanmadan başlamaz.

### Tauri — ERTELENDİ

- Masaüstü kabuk çalışması bu turda **yapılmayacak**.
- `platform`/`storage` adaptörleri korunur; ileride ayrı dalda değerlendirilir.
- Ana yayına girmez; ölçüm ve kullanıcı onayı olmadan ürünleşmez.

---

## 8. Test ve doğrulama

Her aşamada:

1. `bash tools/test.sh` → **3447 birim + 583 şema + adaptör** + rapor/sürüm/duzen/tasarım yeşil.
2. `tools/ui-denetim.mjs` (statik):
   - yinelenen `id`, etiketsiz alan, eksik `aria-*`;
   - `button type`, ikon-only düğmede `aria-label`;
   - `dialog` adı/Esc/geri odak/odak tuzağı;
   - `overflow:hidden`, sabit yükseklik, yeni `scrollIntoView`;
   - tablo `scope`, `role`, `tabindex` tutarlılığı;
   - CSS `!important` ve ölü bildirim bütçesi.
3. Gerçek Chromium’da her aşama için:
   - **1440×900 · 1024×768 · 720×900 · 360×800**;
   - klavye-only (Tab/Shift+Tab/Enter/Esc/ok tuşları), odak görünür;
   - ekran okuyucu landmark’ları (nav, main, dialog adları);
   - kırpma: `scrollHeight > clientHeight`, yatay taşma, kesilen düğme;
   - boş/yükleniyor/hata/dolu durumları.
4. Görsel regresyon: her görünüm için önce/sonra ekran görüntüsü.
5. Rapor üç çıktı eşitliği: `tools/rapor-tutarlilik-testi.mjs` değişmeden geçer.
6. Sürüm zinciri: `APP_VERSION`, `index.html` beş `?v=`, `version.json`,
   `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `AGENTS.md`, `VERSION_NOTICES`,
   metin envanteri.
7. `docs/UI_DENETIMI.md` her sürümde güncellenir; kapanan ve açılan maddeler
   işaretlenir.

---

## 9. Yapılmayacaklar

- Rapor metinlerini, bölüm sırasını veya üç çıktı üretimini bu plan için değiştirmek.
- `schema.js` veri modelini değiştirmek (yalnız UI yeri/görünümü değişir).
- Eski `app.css`/`reading-layer.css` dosyalarını topluca yeniden yazmak.
- Framework (React/Vue) veya build adımı eklemek; GitHub Pages kurulumsuz kalır.
- Aynı anda iki ekran katmanını değiştirmek; her sürüm tek konu.
- **Tauri/masaüstü çalışması yapmak** (şimdilik ertelendi).
- Kullanıcı onayı olmadan görünür tasarımda büyük yön değişikliği yapmak.
- Ölçmeden “düzeldi” demek; her düzeltme önce/sonra kanıtıyla yazılır.

---

## 10. Karar bekleyen sorular

1. **Mobil öncelik:** 360 px ve 720 px aynı öncelikte mi korunsun?
2. **Yoğunluk:** Sıkı (compact) mi, rahat (comfortable) mı varsayılan olsun?
3. **Klavye:** Kısayol seti genişletilsin mi (komut paleti dâhil)?
4. **Rapor önizleme:** Ekran önizlemesi mi, gerçek A4 mü, ikisi birlikte mi?
5. **Tema:** Üç tema (açık/koyu/sepya) yeterli mi?
6. **Öncelik:** Engelleyen > uzman > iyileştirme sırası onaylanıyor mu?
7. **Doğrulama:** Klavye/ekran okuyucu testini kim yapacak; hangi tarayıcılar?

Bu sorular v2.507 (envanter) sırasında yanıtlanır; v2.508+ uygulaması buna
göre önceliklendirilir.
