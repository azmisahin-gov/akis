# UI Denetimi — Web Sürümü

> **Durum:** **v2.507 ölçümü tamamlandı.** Envanter, statik denetim ve gerçek
> Chromium ölçümü (1440/1024/720/360) bu belgede. **Düzeltmeler v2.508+**
> aşamalarında yapılır; bu sürümde görünür tasarım değişmedi.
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
360 px sütunundaki ✗ çoğu satırda **ortak kabuk taşmasıdır** (F2); bileşene
özel ek sorun varsa notta yazılır.

| # | Görünüm / bileşen | 1440 | 1024 | 720 | 360 | Klavye | Ekran okuyucu | Durum | Not |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Kabuk: ray + üst şerit + durum çubuğu | ✓ | ✓ | ✓ | ✗ | ✓ | ✗ | **açık** | F2, F8; 25 durak, sıra mantıklı |
| 2 | Özet | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | açık | 360: kabuk taşması |
| 3 | Dosya: künye/taraflar/görev | ✗ | ✗ | ✓ | ✗ | ✓ | ✗ | **açık** | F1, F2, F7 |
| 4 | Dosya: bilirkişi/ekip/kişiler | ✗ | ✗ | ✓ | ✗ | ✓ | ✗ | **açık** | F1, F3, F7 |
| 5 | Dosya: kapsam + fizikî dosya + arşiv | ✗ | ✗ | ✓ | ✗ | ✓ | ✓ | **açık** | F1: alt bölümler erişilemez |
| 6 | Deliller: kaynak kartları | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | açık | 360: kabuk taşması |
| 7 | Deliller: envanter + edinim/bütünlük | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | açık | 360: kabuk taşması |
| 8 | İnceleme: kayıt listesi + oynatıcı | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | **açık** | F10; 360: F4 |
| 9 | İnceleme: deşifre editörü + bölüm listesi | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | açık | 360: araç çubuğu taşması (F4) |
| 10 | İnceleme: konuşmacılar + ölçümler | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | açık | 360: kabuk taşması |
| 11 | İnceleme: sorular | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | açık | 360: kabuk taşması |
| 12 | Rapor: araç çubuğu + iskelet | ✓ | ✓ | ✓ | ✗ | ✓ | ✗ | açık | F6, F14; 360: kabuk taşması |
| 13 | Rapor: A4 önizleme + bölüm düzenleyici | ✓ | ✓ | ✓ | ✗ | ✓ | ✗ | açık | F6, F14 |
| 14 | Rapor: ayarlar + revizyon | ✓ | ✓ | ✓ | ✓ | — | — | — | çekmece kapalı ölçüldü; açık hâli v2.512 |
| 15 | Üst yazı + teslim | ✓ | ✓ | ✓ | ✓ | — | — | — | çekmece kapalı; açık hâli v2.512 |
| 16 | Süreç haritası | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | açık | 360: kabuk taşması |
| 17 | Diyaloglar (16) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | `#helpDialog`: ad ✓, tuzak ✓, Esc ✓, geri odak ✓; diğer 15 diyalog v2.512 |
| 18 | Çekmeceler + menüler | — | — | — | — | — | — | — | v2.512 |
| 19 | Toast / uyarı / ilerleme | — | — | — | — | — | — | — | v2.513 |
| 20 | Boş / yükleniyor / hata durumları | — | — | — | — | — | — | — | v2.513 (bu ölçüm **dolu** hâl) |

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
| F1 | **Dosya sayfası 1440/1024'te kaydırılamıyor.** 6,4 bin px formun yalnız ilk ~800 px'i erişilebilir; Kapsam, Fizikî dosya ve Arşiv bölümleri açılamıyor. | **E** | `#view-case`: `overflow:hidden`, içerik 6419 px / kap 804 px (1440), 6509/618 (1024); tekerlek `deltaY=600` → `scrollTop` 0. `.main-area > .view.active { overflow:hidden }` (min-width 901). | v2.129 "tek kaydırma" kuralını bozmadan aktif görünüme kaydırma ver (`overflow-y:auto`) **veya** Dosya sayfasını bölüm bölüm göster (seçili bölüm + bölüm navı). | v2.509 | açık |
| F2 | **360 px'te kabuk yatay taşıyor.** Üst şerit 442 px; `#helpBtn`, `#focusModeBtn`, `#topEyebrow` ekran dışında. Tüm görünümlerde. | **E** | `main-area` `scrollWidth=442 / clientWidth=360`; 4 öğe `right>360`; ekran görüntüsü `--ekran` → `.agent_tmp/ui-denetim/case-360.png`. | Üst şeritte ikincil eylemleri menüye al; başlığı kısalt; `flex-wrap`/`min-width:0`; 360'ta yatay taşma sıfır. | v2.508 | açık |
| F3 | **360 px'te Dosya "Ekip/Kişiler" alanları kesik.** 15 öğe 400 px genişlikte; sağ 40 px görünmüyor. | **E** | `#teamList .team-who label.seg-field` `right=400`; `select#whoEditingSelect` `right=400`. | Dar ekranda tek sütun; `min-width:0`; ızgara sütunlarını `1fr` yap. | v2.509 | açık |
| F4 | **360 px'te İnceleme araçları ekran dışında.** Kayıt başlığı eylemleri (Yeniden çözümle/Bölüm/Kaldır) ve deşifre araç çubuğu sağa taşıyor. | **E** | 9 öğe; `button.mini-button.primary` `right=433`, ikinci düğme `right=504`; `card-tab` `right=459`. | Araç çubuklarını sarmalı/taşma menüsü; 360'ta ikincil araçları "…" altına al. | v2.510 | açık |
| F5 | Dosya sayfası içeriği sessizce kırpılıyor (F1'in kabı). | U | `#view-case` `overflow:hidden`, 6419/804. | F1 ile birlikte çözülür. | v2.509 | açık |
| F6 | **Rapor bölüm iskeletindeki 27 onay kutusu etiketsiz.** Ekran okuyucu "onay kutusu" der, bölüm adını okumaz. | U | `#reportSections .rsec-row span.rsec-item > input`; `aria-label`/`label` yok. | Onay kutusuna `aria-label` (bölüm başlığı) veya `<label>` sarmalı. | v2.509 | açık |
| F7 | **Dosya "Kişiler" kartındaki 4 metin alanı etiketsiz.** | U | `#casePersonsPanel .person-card .seg-field > input` (4). | Görünür etiket veya `aria-label`; `aria-describedby` ile ipucu. | v2.509 | açık |
| F8 | **Aktif görünüm `aria-current` ile bildirilmiyor.** Yalnız `.active` sınıfı var. | U | `.nav-item.active` üzerinde `aria-current` yok (1440). | `renderRail`/`switchView` aktif düğmeye `aria-current="page"` yazsın. | v2.508 | açık |
| F9 | **Sürüm düğmesinde görünür odak halkası yok.** `:focus-visible` eşleşiyor ama `outline-style:none`, `box-shadow:none`; yalnız renk değişiyor. | U | `button#appVersion`: `outline: rgb(...) none 3px`, `box-shadow: none`. | Ortak `--focus-ring` uygula (`.rail .version:focus-visible`). | v2.508 | açık |
| F10 | **İnceleme kayıt çipinde durum metni kesiliyor.** "İnceleme bekliyor" → "İnceleme bekli…" (üç nokta). | U | `span.mc-state`: `scrollWidth 98 > clientWidth 89`; dört genişlikte. | Çipi genişlet veya durumu ikon+başlıkla ver; kesme yerine sar. | v2.510 | açık |
| F11 | **72 `<button>` `type` taşımıyor.** Form içinde varsayılan `submit` olur; ileride form sarmalı eklenirse sayfa yenilenir. | İ | `index.html` 141 düğme; 72'sinde `type` yok. | `type="button"` ekle (form gönderenler hariç). | v2.509 | açık |
| F12 | **12 px altı yazı yoğun.** En çok Rapor'da. | İ | 1440: Rapor 106, İnceleme 67, Dosya 42, Süreç 14, Deliller 11, Özet 8 öğe. | Tasarım tokenında en küçük yazıyı 12 px'e çek; yoğun listede 13 px. | v2.514 | açık |
| F13 | **24 px altı dokunma hedefi.** | İ | 1440: Dosya 51, İnceleme 44, Rapor 126; 360: Dosya 50, İnceleme 43. | Simge düğmelerinde en az 24×24 (tercihen 32); `mini-button` pedini büyüt. | v2.514 | açık |
| F14 | **`<th scope>` eksik.** | İ | Rapor 101, İnceleme 8, Dosya 4, Deliller 4 başlık. | Tablo üreticilerinde `scope="col"`/`scope="row"`. | v2.511 | açık |

> **Not:** F6/F7 statik ayrıştırıcıda değil, **çalışma zamanında** yakalandı;
> alanlar `<label>` içinde değil, yanındaki metinle görsel olarak eşleşiyor.

## 5. Kapanan bulgular

| # | Bulgu | Sürüm | Kanıt |
|---|---|---|---|
| — | Henüz kapanan bulgu yok (v2.507 yalnız ölçüm). | — | — |

## 6. Ölçüm matrisi (dolu dosya)

Değerler: yatay taşma px · taşan öğe · kırpılan kap · kesik metin ·
24 px altı hedef · 12 px altı yazı · etiketsiz kontrol · `scope`'suz `th`.

| Görünüm | Genişlik | Yatay | Taşan | Kırpılan | Kesik | <24 px | <12 px | Etiketsiz | `th` |
|---|---|---|---|---|---|---|---|---|---|
| Özet | 1440 | 0 | 0 | 0 | 0 | 3 | 8 | 0 | 0 |
| Özet | 360 | 0¹ | 4 | 1¹ | 0 | 2 | 7 | 0 | 0 |
| Dosya | 1440 | 0 | 0 | 1 | 0 | 51 | 42 | 4 | 4 |
| Dosya | 1024 | 0 | 0 | 1 | 0 | 51 | 42 | 4 | 4 |
| Dosya | 720 | 0 | 0 | 0 | 0 | 51 | 42 | 4 | 4 |
| Dosya | 360 | 0¹ | 19 | 1¹ | 0 | 50 | 41 | 4 | 4 |
| Deliller | 1440 | 0 | 0 | 0 | 0 | 2 | 11 | 0 | 4 |
| Deliller | 360 | 0¹ | 4 | 1¹ | 0 | 1 | 10 | 0 | 4 |
| İnceleme | 1440 | 0 | 0 | 1 | 1 | 44 | 67 | 0 | 8 |
| İnceleme | 1024 | 0 | 0 | 1 | 1 | 37 | 67 | 0 | 8 |
| İnceleme | 720 | 0 | 0 | 1 | 1 | 44 | 67 | 0 | 8 |
| İnceleme | 360 | 0¹ | 9 | 2¹ | 1 | 43 | 66 | 0 | 8 |
| Rapor | 1440 | 0 | 0 | 0 | 0 | 126 | 106 | 27 | 101 |
| Rapor | 1024 | 0 | 0 | 0 | 0 | 120 | 106 | 27 | 101 |
| Rapor | 720 | 0 | 0 | 0 | 0 | 4 | 11 | 0 | 101 |
| Rapor | 360 | 0¹ | 4 | 0 | 0 | 3 | 10 | 0 | 101 |
| Süreç | 1440 | 0 | 0 | 0 | 0 | 2 | 14 | 0 | 101² |
| Süreç | 360 | 0¹ | 4 | 1¹ | 0 | 1 | 13 | 0 | 101² |

¹ Sayfa gövdesi değil, **kabuk kabı** (`main-area`) yatayda kırpıyor:
`scrollWidth 442 > clientWidth 360` (F2).
² Süreç görünümünde tablo yok; sayım gizli Rapor DOM'undan gelir (bkz. §7).

**Temiz ölçümler:** 1440/1024/720'de **hiçbir görünümde yatay sayfa taşması
yok** (0 px). Görünür alan dışına taşan öğe yalnız 360 px'te var.

## 7. Klavye, katman ve bütçeler

| Ölçüm | Sonuç |
|---|---|
| Tab durağı (Özet, 1440) | 40 basış → 25 benzersiz durak; sıra ray → üst şerit → içerik |
| Odak göstergesi | 1 eksik: `#appVersion` (F9) |
| Ekran dışı odak | 0 |
| `#helpDialog` adı | "Çalışma ve raporlama sınırları" |
| Odak tuzağı | 25 Tab'da kaçak yok (tarayıcı sarmalama sentinel'i kabul edildi) |
| Esc + geri odak | Diyalog kapandı, odak `#helpBtn`'e döndü |
| `aria-current` | Yok (F8) |
| CSS bütçesi | `overflow:hidden` 81 · sabit `height` 99 · `!important` 113 · kural 2534 |
| Statik DOM | 141 düğme · 63 form alanı · 16 diyalog · 72 `type`'sız düğme |

> Süreç görünümünde `th` sayısının 101 çıkması ölçüm hatası değildir: Rapor
> görünümü `display:none` olsa da DOM'da durur ve `th`'ler `scope` taşımaz.
> v2.511'de rapor tablosu üreticisi düzeltilince bu sayı tüm görünümlerde düşer.

## 8. v2.508+ öncelik sırası

1. **v2.508 — Kabuk/gezinme:** F2 (360 taşması), F8 (`aria-current`),
   F9 (odak halkası). Kabul: 360'ta yatay taşma 0; her görünüm Tab ile
   erişilebilir; ray/başlık/aria aynı kaynaktan.
2. **v2.509 — Formlar:** F1/F5 (Dosya kaydırma), F3 (ekip alanları),
   F6/F7 (etiketsiz alanlar), F11 (`button type`). Kabul: tüm alanlar
   kaydedilir; etiketsiz alan yok; veri kaybı yok.
3. **v2.510 — Deliller/İnceleme:** F4 (araç çubuğu taşması), F10 (çip kesmesi).
4. **v2.511 — Rapor:** F14 (`th scope`), rapor tablosu `scope` üretimi.
5. **v2.512 — Katmanlar:** kalan 15 diyalog + 6 çekmece; odak tuzağı, Esc,
   geri odak, arka plan kaydırma kilidi.
6. **v2.513 — Geri bildirim:** boş/yükleniyor/hata/ilerleme; sessiz hata yok.
7. **v2.514 — Erişilebilirlik:** F12 (yazı boyutu), F13 (dokunma hedefi),
   kontrast, `prefers-reduced-motion`, üç tema.
8. **v2.515 — Performans/CSS borcu:** ölü CSS, yeniden çizim, `!important`.
9. **v2.516 — Regresyon kapısı:** `node tools/ui-denetim.mjs --kati`.

## 9. Doğrulama komutları

```bash
bash tools/test.sh
node tools/ui-denetim.mjs --statik          # tarayıcısız hızlı denetim
node tools/ui-denetim.mjs                   # statik + gerçek Chromium
node tools/ui-denetim.mjs --ekran           # ekran görüntüleri (.agent_tmp/ui-denetim)
node tools/ui-denetim.mjs --kati            # v2.507 tabanına göre regresyon kapısı
```

`tools/ui-denetim-taban.json` v2.507'de ölçülen 69 bulgu kimliğini taşır.
Düzeltmeler ilerledikçe bu liste **kısalır**; yeni kimlik çıkarsa regresyon var
demektir.

Gerçek Chromium ölçümü statik aracın yerine geçmez; her sürümde en az
1440×900, 1024×768, 720×900 ve 360×800 genişlikleri denenir.
