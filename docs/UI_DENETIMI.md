# UI Denetimi — Web Sürümü

> **Durum:** **v2.513 geri bildirim düzeltmeleri uygulandı.** Ölçüm v2.507'de
> yapıldı; F2/F8/F9 v2.508'de, F1/F3/F5/F6/F7/F11 v2.509'da, F4/F10 v2.510'da,
> F14 v2.511'de, katmanlar v2.512'de, geri bildirim v2.513'te kapandı.
> **Yalnız F12 (yazı boyutu) ve F13 (dokunma hedefi)** iyileştirmeleri kaldı;
> bunlar v2.514'te ele alınır.
>
> **Kapsam:** Mevcut web sürümünün tüm UI bileşenleri. Rapor metinleri, üç
> çıktı eşitliği ve veri şeması değişmez.
>
> **Kapsam dışı:** Tauri/masaüstü çalışması (ertelendi).
>
> **Ölçüm aracı:** `node tools/ui-denetim.mjs` (statik + gerçek Chromium).
> Ölçümler **dolu** bir dosyayla yapıldı: `sample_data/demo/AKIS_Demo_Kurgusal.akis`
> (2026/214 E., 2 kayıt, 12 bölüm) doğrudan depoya tohumlandı.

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
   değildir). Her görünüm 1440×900, 1024×768, 720×900, 360×800'de açılır.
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

| # | Bulgu | Önem | Kanıt (dosya/ölçüm) | Öneri | Hedef | Durum |
|---|---|---|---|---|---|---|
| F12 | **12 px altı yazı yoğun.** En çok Rapor'da. | İ | 1440: Rapor 106, İnceleme 67, Dosya 42, Süreç 14, Deliller 11, Özet 8 öğe. | Tasarım tokenında en küçük yazıyı 12 px'e çek; yoğun listede 13 px. | v2.514 | açık |
| F13 | **24 px altı dokunma hedefi.** | İ | 1440: Dosya 51, İnceleme 44, Rapor 126; 360: Dosya 50, İnceleme 43. | Simge düğmelerinde en az 24×24 (tercihen 32); `mini-button` pedini büyüt. | v2.514 | açık |

> **Not:** F6/F7 statik ayrıştırıcıda değil, **çalışma zamanında** yakalandı;
> alanlar `<label>` içinde değil, yanındaki metinle görsel olarak eşleşiyor.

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

## 6. Ölçüm matrisi (dolu dosya, v2.513 sonrası)

Değerler: yatay taşma px · taşan öğe · kırpılan kap · kesik metin ·
24 px altı hedef · 12 px altı yazı · etiketsiz kontrol · `scope`'suz `th`.

| Görünüm | Genişlik | Yatay | Taşan | Kırpılan | Kesik | <24 px | <12 px | Etiketsiz | `th` |
|---|---|---|---|---|---|---|---|---|---|
| Özet | 1440 | 0 | 0 | 0 | 0 | 3 | 8 | 0 | 0 |
| Özet | 360 | 0 | 0 | 0 | 0 | 2 | 7 | 0 | 0 |
| Dosya | 1440 | 0 | 0 | 0 | 0 | 51 | 42 | 0 | 0 |
| Dosya | 1024 | 0 | 0 | 0 | 0 | 51 | 42 | 0 | 0 |
| Dosya | 720 | 0 | 0 | 0 | 0 | 51 | 42 | 0 | 0 |
| Dosya | 360 | 0 | 0 | 0 | 0 | 50 | 41 | 0 | 0 |
| Deliller | 1440 | 0 | 0 | 0 | 0 | 2 | 11 | 0 | 0 |
| Deliller | 360 | 0 | 0 | 0 | 0 | 1 | 10 | 0 | 0 |
| İnceleme | 1440 | 0 | 0 | 0 | 0 | 44 | 67 | 0 | 0 |
| İnceleme | 1024 | 0 | 0 | 0 | 0 | 37 | 67 | 0 | 0 |
| İnceleme | 720 | 0 | 0 | 0 | 0 | 44 | 67 | 0 | 0 |
| İnceleme | 360 | 0 | 0 | 0 | 0 | 43 | 66 | 0 | 0 |
| Rapor | 1440 | 0 | 0 | 0 | 0 | 126 | 106 | 0 | 0 |
| Rapor | 1024 | 0 | 0 | 0 | 0 | 120 | 106 | 0 | 0 |
| Rapor | 720 | 0 | 0 | 0 | 0 | 4 | 11 | 0 | 0 |
| Rapor | 360 | 0 | 0 | 0 | 0 | 3 | 10 | 0 | 0 |
| Süreç | 1440 | 0 | 0 | 0 | 0 | 2 | 14 | 0 | 0 |
| Süreç | 360 | 0 | 0 | 0 | 0 | 1 | 13 | 0 | 0 |

¹ **Tüm hücreler temiz:** 24 görünüm×genişlik kombinasyonunda yatay taşma,
kırpma, taşan öğe, kesik metin ve `scope`'suz başlık **0**. Kalan sayımlar
yalnız iyileştirme ölçütleridir (yazı boyutu, dokunma hedefi).
² Süreç görünümünde tablo yok; sayım gizli Rapor DOM'undan gelir (bkz. §7).

**Temiz ölçümler:** 1440/1024/720/360 genişliklerinde **altı görünümün
tamamı temizdir** — 24 hücrede 0 px yatay taşma, 0 kırpma, 0 taşan öğe,
0 kesik metin.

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
| CSS bütçesi | `overflow:hidden` 83 · sabit `height` 103 · `!important` 113 · kural 2571 |
| Statik DOM | 141 düğme · 63 form alanı · 16 diyalog · **0** `type`'sız düğme · **0** `scope`'suz `th` |
| Dosya kaydırma | **çalışıyor** (`#view-case` `overflow-y:auto`; 6419/804, `scrollReachable: true`) |
| İnceleme 360 | **temiz** (taşan öğe 0; kayıt eylemleri/sekmeler/araç çubuğu sarar) |

> v2.511'de tüm `<th>` üreticileri `scope="col"` taşır; gizli Rapor DOM'u da
> dâhil hiçbir görünümde `scope`'suz başlık kalmadı.

## 8. v2.509+ öncelik sırası

1. **v2.514 — Erişilebilirlik:** F12 (yazı boyutu), F13 (dokunma hedefi),
   kontrast, `prefers-reduced-motion`, üç tema.
2. **v2.515 — Performans/CSS borcu:** ölü CSS, yeniden çizim, `!important`.
3. **v2.516 — Regresyon kapısı:** `node tools/ui-denetim.mjs --kati`.

## 9. Doğrulama komutları

```bash
bash tools/test.sh
node tools/ui-denetim.mjs --statik          # tarayıcısız hızlı denetim
node tools/ui-denetim.mjs                   # statik + gerçek Chromium
node tools/ui-denetim.mjs --ekran           # ekran görüntüleri (.agent_tmp/ui-denetim)
node tools/ui-denetim.mjs --kati            # v2.513 tabanına göre regresyon kapısı
```

`tools/ui-denetim-taban.json` v2.513'te ölçülen 18 bulgu kimliğini taşır.
Düzeltmeler ilerledikçe bu liste **kısalır**; yeni kimlik çıkarsa regresyon var
demektir.

Gerçek Chromium ölçümü statik aracın yerine geçmez; her sürümde en az
1440×900, 1024×768, 720×900 ve 360×800 genişlikleri denenir.
