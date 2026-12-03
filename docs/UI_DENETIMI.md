# UI Denetimi — Web Sürümü

> **Durum:** **v2.536 mobil yerleşim kapısı kapandı.** Ölçüm açık ve koyu
> temada ayrı ayrı yapılır: dolu dosyada 6 görünüm × 6 genişlik × 2 tema = **72 hücre**,
> S0’da **12**, taslakta **12** hücre → toplam **96 hücrede 0 bulgu** (E:0, U:0, İ:0).
> Genişlikler: **1440, 1024, 720, 414, 390, 360**. Üst şerit dört genişlikte
> **60 px**, durum çubuğu **25–34 px** (tek satır).
> Yeni bulgu regresyondur; taban boştur. Performans: `docs/PERFORMANS.md`.
> Kapı belgesi: `docs/REGRESYON_KAPISI.md`.
>
> **Kapsam:** Mevcut web sürümünün tüm UI bileşenleri. Rapor metinleri, üç
> çıktı eşitliği ve veri şeması değişmez.
>
> **Kapsam dışı:** Tauri/masaüstü çalışması (ertelendi).
>
> **Ölçüm aracı:** `node tools/ui-denetim.mjs` (statik + gerçek Chromium).
> Ölçümler **dolu** bir dosyayla yapıldı: `sample_data/demo/AKIS_Demo_Kurgusal.akis`
> (2026/214 E., 2 kayıt, 12 bölüm) doğrudan depoya tohumlandı.

## 0. v2.536 — Mobil yerleşim bütünlüğü (kapandı)

**ÖLÇÜM (v2.535, 360×800):** Üç yerde içerik sessizce kesiliyordu. Araç dış kap
taşmasını ölçtüğü için bunları görmüyordu; öğe `overflow:auto` bir kabın içinde
yatay kayıyorsa "kaydırılabilir" sayılıyordu.

| # | Yer | Belirti | Ölçüm | Durum |
|---|---|---|---|---|
| M1 | İnceleme · alt eylem çubuğu | "Yeniden çözümle" / "+ Bölüm" rayın altında; "Onayla"nın altı kapalı | Çubuk 655–813; ray 745–800 | **kapandı** (sabit çubuk rayın üstünde) |
| M2 | Süreç · aşama kartları | Sağdaki rozet ve "›" kesik | 397 / 308 → 89 px | **kapandı** (`minmax(0,1fr)` + sarma) |
| M3 | Özet · "Dosya akışı" | "Harita →" ve durum etiketleri kesik | 397 / 308 → 91 px | **kapandı** (`minmax(0,1fr)` + sarma) |
| M4 | Alt menü | ≤900 px'te etiketler, ≤720 px'te ikonlar gizli; menü boş | 6 düğme, görünür içerik 0 | **kapandı** (ikonlar 360–900 görünür) |
| M5 | Girişler | 13 px; iOS odakta sayfayı büyütüyor | 8 alan | **kapandı** (16 px) |
| M6 | Birincil denetimler | 24–40 px dikey hedef | ray/araç/dialog | **kapandı** (44 px dikey) |
| M7 | Rapor A4 | Kırpma yok; 308 px'e sıkışıyor | tablo sütunu %27 | **açık** (v2.539 adayı) |

**Yeni ölçütler (v2.536):** iç yatay kaydırıcıda taşma, sayfa sonunda sabit alt
menü örtüşmesi, `pointer: coarse`/≤640 px'te 44 px dikey hedef, 16 px giriş
yazısı, alt menüde görünür ikon/etiket. Kasıtlı şeritler (`.case-section-nav`,
`.rail-nav`, `.di-tree`) beyaz listededir.

**Sonuç:** 96 hücrede 0 bulgu. 360/390/414 px'te yatay taşma, kırpma, alt menü
örtüşmesi, 44 px altı birincil hedef ve 16 px altı giriş yok.

### v2.544 — Uzun etiket taşması (kapandı)

**KULLANICI BULGUSU:** Deşifre bölüm listesinde uzun konuşmacı/durum etiketi taşıyan
satır, ana beyaz kartın sağına taşıyordu; ardından gelen ayrıntı satırları da
kontrol edildi.

**KÖK NEDEN:** `.badge` temel kuralı `white-space: nowrap` ve genişlik sınırı
yoktu; `.seg-badges` sağa yaslıydı. Tek uzun rozet, `minmax(0,1fr)` sütununu
aşıp kartın dışına çıkabiliyordu.

**DÜZELTME:** Rozet/çip `max-width:100%`, `white-space:normal`,
`overflow-wrap:anywhere`; `.seg-item`, `.seg-badges`, `.seg-text-preview`,
`.sd-status .st-chip`, `.material-chip` için `min-width:0` / sarma.

**ÖLÇÜM:** `ui-denetim` 360 px'te bölüm rozetine ve durum satırına uzun metin
enjekte eder; rozet/çip kart dışına taşmıyor (rozet 326/334, çip 322/334).
Yeni bulgu kimliği: `statik:uzun-etiket-tasma`.

## 1. Önem tanımı

| Kod | Anlam | Örnek |
|---|---|---|
| **E** | Engelleyen | Düğme görünmüyor, veri kaybı, içeriğe erişilemiyor, odak tuzağı |
| **U** | Uzman kararı gerekir | Etiketsiz kontrol, belirsiz etiket, kırpma riski, eksik `aria` |
| **İ** | İyileştirme | Hizalama, küçük yazı, küçük dokunma hedefi, `type` eksikliği |

## 2. Görünüm envanteri

Ölçüm sütunları: **✓ = kırpma/taşma yok**, **✗ = kırpma/taşma var**,
**— = bu sürümde ölçülmedi** (hedef sürüm parantezde).
v2.508 sonrası 360 px'te **kabuk temizdir**; kalan 360 ✗'leri Dosya (F3) ve
İnceleme (F4) içeriğine aittir.

| # | Görünüm / bileşen | 1440 | 1024 | 720 | 360 | Klavye | Ekran okuyucu | Durum | Not |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Kabuk: ray + üst şerit + durum çubuğu | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | F2/F8/F9 v2.508 |
| 2 | Özet | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | temiz | — |
| 3 | Dosya: künye/taraflar/görev | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | F1/F3/F7 v2.509 |
| 4 | Dosya: bilirkişi/ekip/kişiler | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | F1/F3/F7 v2.509 |
| 5 | Dosya: kapsam + fizikî dosya + arşiv | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | F1/F5 v2.509: alt bölümler erişilebilir |
| 6 | Deliller: kaynak kartları | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | temiz | — |
| 7 | Deliller: envanter + edinim/bütünlük | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | temiz | — |
| 8 | İnceleme: kayıt listesi + oynatıcı | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | F4/F10 v2.510 |
| 9 | İnceleme: deşifre editörü + bölüm listesi | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | F4 v2.510 |
| 10 | İnceleme: konuşmacılar + ölçümler | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | temiz | — |
| 11 | İnceleme: sorular | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | temiz | — |
| 12 | Rapor: araç çubuğu + iskelet | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | F14 v2.511 |
| 13 | Rapor: A4 önizleme + bölüm düzenleyici | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | F14 v2.511 |
| 14 | Rapor: ayarlar + revizyon | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | v2.512: rol/odak/tuzak/Esc/geri odak |
| 15 | Üst yazı + teslim | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | v2.512: rol/odak/tuzak/Esc/geri odak |
| 16 | Süreç haritası | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | temiz | — |
| 17 | Diyaloglar (16) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | 16/16: ad, odak, tuzak, Esc, geri odak, arka plan kilidi |
| 18 | Çekmeceler + menüler | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | 5/5 çekmece: rol, odak, tuzak, Esc, geri odak |
| 19 | Toast / uyarı / ilerleme | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | v2.513: hata görünür, role=alert, yeniden dene |
| 20 | Boş / yükleniyor / hata durumları | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **kapandı** | v2.513: 6 görünümde metin + eylem |

## 3. Ölçüm yöntemi

1. **Statik:** `index.html` küçük bir HTML ayrıştırıcıyla okunur; yinelenen
   `id`, `button` `type`, etiketsiz alan, diyalog adı, `th scope`, pozitif
   `tabindex`, çift `data-command`, kırık `aria` referansı, `img alt`,
   `scrollIntoView` istisnası denetlenir. CSS bütçeleri sayılır.
2. **Tarayıcı:** Chromium `--headless=new`, CDP; yerel HTTP sunucusu; demo
   dosyası **uygulama açılmadan** IndexedDB'ye yazılır (boş ekran ölçüm
   değildir). Her görünüm 1440×900, 1024×768, 720×900, 414×896, 390×844, 360×800'de açılır.
3. **Kırpma:** `scrollHeight > clientHeight` (dikeyde 8 px tolerans: kabuk
   dolgusu), `scrollWidth > clientWidth` (tolerans yok), üç nokta ile kesilen
   metin, görünür alan dışına taşan etkileşimli öğe.
4. **Erişilebilirlik:** erişilebilir ad (aria-label/labelledby/label/title),
   `aria-current`, tablo `scope`, diyalog adı, odak halkası.
5. **Klavye:** gerçek `Tab` olayı 40 kez; odak göstergesi (`outline` veya
   `box-shadow`), odak görünür alanda mı. Diyalogda 25 `Tab` + `Esc` + geri odak.
6. **Erişilemezlik ayrımı:** `overflow:hidden` + taşma tek başına kırpma
   sayılmaz; **tekerlek (600 px) kaydırmıyorsa** "erişilemez" (E) sayılır.
   Bu ayrım F1'i ortaya çıkardı.

**Sınır:** Gerçek ses çalma ve spektrogram, demo paketindeki ses blob'ları
tohumlanmadığı için denenmedi (ekranda "Ses dosyası bulunamadı" bandı çıkar).
Ekran okuyucu ölçümü erişilebilir ad/landmark düzeyindedir; gerçek ekran
okuyucu oturumu v2.514'te yapılacaktır.

## 4. Açık bulgular

**Açık bulgu yok.** v2.507'de ölçülen 14 bulgu (F1–F14), 16 diyalog + 5 çekmece
katman sorunu ve geri bildirim açıkları v2.508–v2.514 arasında kapatıldı.
Yeni bulgu çıkarsa `node tools/ui-denetim.mjs --kati` çıkış 1 verir.

## 5. Kapanan bulgular

| # | Bulgu | Sürüm | Kanıt |
|---|---|---|---|
| F2 | **360 px'te kabuk yatay taşıyordu.** Üst şerit 442 px; `#helpBtn`, `#focusModeBtn`, `#topEyebrow` ekran dışında; `main-area` `scrollWidth 442 / clientWidth 360`. | v2.508 | `reading-layer.css` dar ekran bloğu: `.top-left` sarar, `.top-title h1` `white-space: normal`, `.top-actions` tam satır, `.rail .nav-item` 40 px / `.rail-btn` 30 px (≤380: 34/28), `.rail-nav` kaydırma güvenliği. Ölçüm: ray 262 + 88 = 360'a sığar; `rail-nav` `262/262`; `main-area` `360/360`; 360'ta taşan öğe **0**. |
| F8 | **Aktif görünüm `aria-current` taşımıyordu.** | v2.508 | `railButtonHtml` `aria-current="page"` üretir; `switchView` aktif düğmeye ekler, diğerlerinden kaldırır; `index.html` yedek rayında da var. Ölçüm: `.nav-item.active[aria-current="page"]`. |
| F9 | **Sürüm düğmesinde görünür odak halkası yoktu** (`outline:none`, yalnız renk). | v2.508 | `.rail .version:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }`. Ölçüm: `noRing` 1 → **0**. |
| F1/F5 | **Dosya sayfası 1440/1024'te kaydırılamıyordu**; 6,4 bin px formun yalnız ilk ~800 px'i erişilebilirdi. | v2.509 | `@media (min-width: 901px) { #view-case { overflow-y: auto; overscroll-behavior: contain; } }`. Ölçüm: içerik 6419 px / kap 804 px; `scrollReachable: true`; 1440/1024/720'de kırpma **0**. |
| F3 | **360 px'te Dosya ekip/kişi alanları kesiliyordu** (400 px, 15 öğe). | v2.509 | `#teamList { grid-template-columns: minmax(0, 1fr) }`; `.team-who`/`.team-card`/`.seg-row2`/`.seg-field` `min-width: 0`; `select`/`input` `max-width: 100%`; ≤640 px'te `.seg-row2` tek sütun. Ölçüm: alanlar 278 px, 360'a sığar; taşan öğe **0**. |
| F6 | **Rapor bölüm iskeletindeki 27 onay kutusu etiketsizdi.** | v2.509 | Onay kutusuna `aria-label` (bölüm başlığı). Ölçüm: etiketsiz kontrol 27 → **0**. |
| F7 | **Dosya "Kişiler" kartındaki 4 metin alanı etiketsizdi.** | v2.509 | İki kişi kartı üreticisinde kod/etiket/rol/cinsiyet/yaş/not alanlarına `aria-label`. Ölçüm: etiketsiz kontrol 4 → **0**. |
| F11 | **72 `<button>` `type` taşımıyordu.** | v2.509 | `index.html` düğmelerine `type="button"`. Ölçüm: `type`'sız düğme 72 → **0**. |
| F4 | **360 px'te İnceleme araçları ekran dışındaydı** (kayıt eylemleri, sekmeler, deşifre araç çubuğu; 5 öğe). | v2.510 | ≤640 px: `.audio-card-top` sarar, `.audio-actions` tam satır, `.card-tabs` sarar, `.compact-bar` `flex-wrap:wrap; overflow:visible`, araç grupları tam satır. Ölçüm: taşan öğe 5 → **0**; `main-area` 360/360. |
| F10 | **Kayıt çipinde durum metni kesiliyordu** ("İnceleme bekli…"). | v2.510 | `.mc-state` `white-space:normal`, `overflow:visible`, `text-overflow:clip`; `.mc-bottom` sarar. Ölçüm: kesik metin 4 → **0**; "İnceleme bekliyor" tam görünür. |
| F14 | **`<th scope>` eksikti** (Rapor 101, İnceleme 8, Dosya 4, Deliller 4). | v2.511 | `assets/app.js` içindeki 22 `<th>` üretim noktasına `scope="col"`. Ölçüm: `scope`'suz başlık 117 → **0**. Üç çıktı testi değişmedi. |
| F12 | **12 px altı yazı** (Rapor 106, İnceleme 67, Dosya 42…). | v2.514 | `--fs-2xs` 12, `--fs-xs` 13; ham 11 px bildirimleri 12 px. Ölçüm: 12 px altı yazı **0**. |
| F13 | **24 px altı dokunma hedefi** (Dosya 51, İnceleme 44, Rapor 126). | v2.514 | `button`/`select`/`summary`/alanlar `min-height:24px`; onay kutusu/radyo 24×24. Ölçüm: 24 px altı hedef **0**. |

## 5b. Katman denetimi (v2.512)

Araç artık **16 diyalog + 5 çekmeceyi** tek tek açar; ad, ilk odak, 12 Tab
tuzağı, Esc, geri odak ve arka plan kaydırmasını ölçer.

| Katman | Ad | İlk odak | Tab tuzağı | Esc | Geri odak | Arka plan |
|---|---|---|---|---|---|---|
| 16 diyalog | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (kilitli) |
| 5 çekmece (Ayarlar, Notlar, Rapor ayarları, Üst yazı, Bölüm düzenle) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (kilitli) |

- Çekmecelere `role="dialog"` + `aria-modal="true"`; `openDrawerLayer` /
  `closeDrawerLayer` odak ve geri odağı yönetir.
- Tab tuzağı yakalama fazında; Esc açık çekmeceyi kapatır.
- Kaydırma kilidi: `body.layer-open` + `.main-area`/aktif görünüm satır içi
  `overflow:hidden !important` (CSS `!important` bütçesi artmadı).
- İlerleme penceresi Esc ile kapanır (içe aktarma arka planda sürer).
- **Katman sorunu: 0.**

## 5c. Geri bildirim denetimi (v2.513)

Araç gerçek tarayıcıda dört yolu sınar:

| Senaryo | Sonuç |
|---|---|
| Depolama yazımı bozuldu | Şerit **görünür**, `role=alert`, **“Yeniden dene”** var; hata sürerken şerit kapanmıyor |
| Hata giderildi + yeniden dene | Şerit kapandı, `#saveState` = **“● Kayıt güncel”** |
| Geçersiz `.akis` paketi | `role=alert` uyarı görünür (“Paketten yükleme başarısız…”); dosya girişi temiz, yeniden seçilebilir |
| Boş durum (6 görünüm) | Her görünümde metin + eylem: Özet 1567/15, Dosya 5421/79, Deliller 1022/6, İnceleme 416/3, Rapor 14756/181, Süreç 1842/9 (karakter/düğme) |

- Depolama ve kayıt hatası şeritlerinde `#storageRetry` / `#saveFailureRetry` →
  `persistNow()`; başarıda şerit kapanır.
- Paket yükleme hatası `role=alert` toast üretir; dosya girişi `value=''`.
- **Geri bildirim sorunu: 0.**

## 5d. Performans denetimi (v2.515)

`tools/performans-testi.mjs` 500 bölümlü dosyada gerçek Chromium'da ölçer.
Ayrıntı ve yöntem: `docs/PERFORMANS.md`.

| Ölçüm | v2.514 | v2.515 |
|---|---:|---:|
| Deşifre tuş başına medyan | 25,6 ms | **0,0 ms** |
| Dosya formu tuş başına medyan | 30,4 ms | **0,1 ms** |
| Kaydırma 200 olay toplam | 52,7 ms | **0,7 ms** |
| Rapor ilk çizim | 2004 ms | **692 ms** |
| Rapor ikinci çizim | 1877 ms | **559 ms** |

- Deşifre satırı ve dosya özeti artık **tuş yolunda değil**: son tuştan
  250/200 ms sonra bir kez tazelenir. Ölçüm aracı, tazelenmenin gerçekten
  olduğunu (satır önizlemesi + rozet, `#overviewCase` metni) doğrular.
- CSS borcu: 599 ölü bildirim kanıtla silindi; `!important` 26+55 → **18+41**,
  `.main-area` 15 → **7**. Görünür değişiklik yok (24/24 ekran aynı).
- **Performans regresyonu: 0** (DOM düğümü ve 24 hücre değişmedi).

## 6. Ölçüm matrisi (dolu dosya, v2.516 kapısı)

| Ölçüt | 1440 | 1024 | 720 | 360 |
|---|---|---|---|---|
| Yatay sayfa taşması | 0 | 0 | 0 | 0 |
| Taşan öğe | 0 | 0 | 0 | 0 |
| Kırpılan kap | 0 | 0 | 0 | 0 |
| Kesik metin | 0 | 0 | 0 | 0 |
| 24 px altı dokunma hedefi | 0 | 0 | 0 | 0 |
| 12 px altı yazı | 0 | 0 | 0 | 0 |
| Etiketsiz kontrol | 0 | 0 | 0 | 0 |
| `scope`'suz `th` | 0 | 0 | 0 | 0 |

Altı görünümün tamamı dört genişlikte temizdir (24 hücre). Boş durum, hata,
katman ve geri bildirim yolları ayrıca ölçüldü (§5b, §5c).

## 7. Klavye, katman ve bütçeler

| Ölçüm | Sonuç |
|---|---|
| Tab durağı (Özet, 1440) | 40 basış → 25 benzersiz durak; sıra ray → üst şerit → içerik |
| Odak göstergesi | **eksik yok** (v2.508: `#appVersion` düzeltildi) |
| Ekran dışı odak | 0 |
| `aria-current` | **var** (`.nav-item.active` → `aria-current="page"`) |
| Katmanlar | 16 diyalog + 5 çekmece: ad/odak/tuzak/Esc/geri odak/kaydırma kilidi **tamam** |
| Geri bildirim | Depolama hatası görünür + yeniden dene; geçersiz paket uyarısı; boş durumlar metin + eylem |
| `#helpDialog` adı | "Çalışma ve raporlama sınırları" |
| Odak tuzağı | 25 Tab'da kaçak yok (tarayıcı sarmalama sentinel'i kabul edildi) |
| Esc + geri odak | Diyalog kapandı, odak `#helpBtn`'e döndü |
| CSS bütçesi | `overflow:hidden` 84 · sabit `height` 103 · `!important` 113 · kural 2578 |
| Statik DOM | 141 düğme · 63 form alanı · 16 diyalog · **0** `type`'sız düğme · **0** `scope`'suz `th` |
| Tipografi/dokunma | 12 px altı yazı **0** · 24 px altı hedef **0** (dört genişlik) |
| Dosya kaydırma | **çalışıyor** (`#view-case` `overflow-y:auto`; 6419/804, `scrollReachable: true`) |
| İnceleme 360 | **temiz** (taşan öğe 0; kayıt eylemleri/sekmeler/araç çubuğu sarar) |

> v2.511'de tüm `<th>` üreticileri `scope="col"` taşır; gizli Rapor DOM'u da
> dâhil hiçbir görünümde `scope`'suz başlık kalmadı.

## 8. v2.509+ öncelik sırası

1. **v2.515 — Performans/CSS borcu:** ölü CSS, yeniden çizim, `!important`.
2. **v2.516 — Regresyon kapısı:** `node tools/ui-denetim.mjs --kati`.

## 9. Doğrulama komutları

```bash
bash tools/test.sh
node tools/ui-denetim.mjs --statik          # tarayıcısız hızlı denetim
node tools/ui-denetim.mjs                   # statik + gerçek Chromium
node tools/ui-denetim.mjs --ekran           # ekran görüntüleri (.agent_tmp/ui-denetim)
node tools/ui-denetim.mjs --kati            # boş tabana göre regresyon kapısı
```

`tools/ui-denetim-taban.json` **boştur** (v2.514'te 0 bulgu). Yeni bir bulgu
kimliği çıkarsa regresyon var demektir.

Gerçek Chromium ölçümü statik aracın yerine geçmez; her sürümde en az
1440×900, 1024×768, 720×900 ve 360×800 genişlikleri denenir.


## 10. v2.522 genişletilmiş ölçüm

| Durum / tema | Kapsam | Sonuç |
|---|---|---|
| Dolu dosya, açık tema | 6 görünüm × 4 genişlik | **24/24 temiz** |
| Dolu dosya, koyu tema | 6 görünüm × 4 genişlik | **24/24 temiz** |
| S0 (dosya yok), açık tema | Özet + Süreç × 4 genişlik | **8/8 temiz** |
| Taslak (künye eksik), açık tema | Özet + Dosya × 4 genişlik | **8/8 temiz** |

- **Toplam 64 hücre; 0 taşma, 0 kırpma, 0 kesik metin, 0 küçük hedef, 0 adsız kontrol.**
- Kapalı görünümler durum taramasında ölçülmez; yanlış etiket üretilmez.
- Koyu tema tablosu ve durum hücresi sayısı araç çıktısında yazılır.

## 11. v2.523 — tek satır kabuk ve tek ekran Dosya

| Ölçüm | 1440 | 1024 | 720 | 360 |
|---|---|---|---|---|
| Üst şerit yüksekliği | 60 px | 60 px | 60 px | 60 px |
| Durum çubuğu yüksekliği | 25 px | 28 px | 34 px | 34 px |
| Dosya ilk sekme (içerik/kap) | 803/803 | 668/668 | 770/770 | 942/643 |

- Üst şerit ≤70 px, durum çubuğu ≤40 px artık **kapı ölçütü**; 64 hücrede 0 bulgu.
- Dosya’nın ilk sekmesi 1440/1024/720’de tek ekrana sığar; 360’ta kaydırma normaldir.
- Dar ekranda gizlenenler: yedek durumu, depolama ayrıntısı, işlem geçmişi, kayıt/bölüm/denetim sayaçları, sürüm düğmesi. Depolama ve sürüm Ayarlar/ipucunda okunur.

## 12. v2.524 — dar ekran başlık eylemleri

- **360 px:** `.section-intro` ve `.welcome-row` eylemleri alt satıra iner; “Dosya notları”, “Deliller ve kaynaklar”, “İnceleme ve deşifre” dikey sıkışmaz.
- **Kaynak paneli:** özet çipi başlığın altına iner; başlıkla çakışmaz.
- **Sürüm bildirimi:** dar ekranda gövde tam satır, eylemler alt satır; `max-height:55vh` + kaydırma.
- **Ölçüm:** 64 hücre 0 bulgu; üst şerit 60 px, durum çubuğu 25–34 px.
- **Araç:** açılış sürüm bildirimi ölçüm/ekran görüntüsü öncesi kapatılır.

## 13. v2.525 — dikey kırılan metin kapısı

- **Bulgu (360 px):** `#status-zone-m1 .audio-file-main` 57 px genişlikte, dosya adı harf harf dikey kırılıyordu.
- **Düzeltme:** dar ekranda `.audio-file-main { flex: 1 1 70% }`; durum rozetleri `flex: 0 0 auto`.
- **Kapı:** `MEASURE_JS` ≤60 px genişlik + >80 px yükseklik + >8 karakter metinleri `narrowText` olarak ölçer; ray hariçtir. Bulgu kimliği `olcum:*:dikey-metin`.
- **Sonuç:** 64 hücrede dikey metin 0; üst şerit 60 px, durum çubuğu 25–34 px.

## 14. v2.526 — kapsam paneli ve kayıt rozeti

- **Kapsam paneli:** `position:absolute`, araç çubuğunun altında; `.seg-workspace` yüksekliği değişmez (akış testi ölçer); `max-height:45vh`, Kapat ve işlem sonrası otomatik kapanma.
- **Kayıt rozeti:** “Kontrol sürüyor · %n” / “Kontrol tamam”; %100’de “Kontrol bekliyor” yazmaz; onaydan sonra anında tazelenir.
- **Rapor dili:** anlaşılmadı da dinlenmiş sayılır; tamamı dinlendiyse açıkça yazılır.
- **Bozuk kayıt:** `error` durumu “İncelenemeyen kayıtlar” tablosuna girer.

## 15. v2.528 — Bakanlık yazıları diyaloğu

- **Giriş:** Dosya → Kapsam ve sınırlar → “Bakanlık yazıları” → “Yazıları aç…”.
- **Diyalog:** yedi sekme (süre uzatım, ek rapor, önceki rapor çelişkisi, uzman görüşü, görevlendirme/kapsam/soru, UYAP erişim, eksik belge), alanlar, Önizle/UDF/DOCX, son oluşturma kaydı.
- **Yerleşim:** `width: min(760px, calc(100vw - 24px))`; sekmeler sarar; 360 px’te taşma yok.
- **Sınır:** yazılar ana rapora girmez; hukuki nitelendirme içermez.
- **v2.529 alan denetimi:** künye ve yazı alanları ayrı eksik listesi; `aria-invalid` + kırmızı çerçeve; ilk eksik yazı alanına odak.

## 16. v2.531 — mükerrer kayıt otomatik

- **Yükleme:** aynı SHA-256 ikinci kez yüklenince yeni kayıt açılmaz; adı birincinin `duplicates` listesine yazılır.
- **Liste:** mükerrer satırı gizlenir; “Aynı SHA-256 taşıyan dosya” bilgi kutusu ve “N mükerrer” etiketi.
- **Eski kayıt:** boş mükerrerler otomatik birleşir; bölümlü kopyanın bölümleri boş birincile taşınır; dolu birincilde kopya gizli korunur ve raporda tekrarlanmaz.
- **Rapor:** aynı SHA-256 tablosu iki dosya adını taşır; HTML/DOCX/UDF aynı.

## 17. v2.534 — Yazılar merkezi

- **Giriş:** Dosya başlığındaki “📄 Yazılar” ve Kapsam kartındaki “Yazılar…” bağlantısı.
- **İçerik:** 2 kapsam yazısı + 1 ön envanter + 7 Bakanlık yazısı = 10 satır; durum + Önizle/UDF/DOCX.
- **Bakanlık yazıları:** “Doldur” alanları açar; eksik alan denetimi korunur.
- **Kapsam kartı:** kapalı yazı ayrıntıları kaldırıldı; kart kısaldı.
