# Deşifre Ekranı Devir Notu — v2.738 sonrası

> **Durum:** Sürüm **v2.738** (yerel aday). Deşifre ekranı **1. ve 2. aşama** ile **3. aşama (3A+3B+3C)** ve **profesyonel düzen turu** tamamlandı. v2.714 konuşmacı renk noktalarını üç temada ≥3:1 yaptı.
> **v2.725:** Bölüm düzenlemedeki ayrı “Zaman / dalga” paneli ve manuel Başlangıç/Süre/Bitiş girişleri kaldırıldı; hassas sınır ve A–B döngüsü ana eksendeki “Sınır” panelinde. Dalga/spektrogram/zoom/bölme ana eksende.
> **v2.726:** Spektrogram viridis ölçeği + göreli dB etiketi; aktif sınır mavi/diğerleri sarı; A–B saydam bandı; mouse/−+ sınır değişiklikleri ana dalga ve spektrogramda eş zamanlı.
> **v2.727:** Zaman ekseni sürüklenebilir (84–360 px, çift tık sıfırlama); spek açıkken konuşmacı şeridi/dalga açılınca tuval yatayda şişmez.
> **v2.728:** Sol/sağ panel genişlikleri sürüklenebilir; zoom’da çalarken imleç takibi (H); filtreler ikon-only ve canlı; kapsam belirgin; “Kontrol” tekrarı kaldırıldı; araçlar “⋯” menüsünden çıktı.
> **v2.729:** Yumuşak imleç takibi (%65, dalga 30 fps, spek 10 fps); geniş spek önbelleği, kayma sırasında FFT yok.
> **v2.730:** Spektrogram + dalga birlikte açıkken dalga yarı saydam; spek renkleri daha görünür.
> **v2.731:** Deşifre listesinde kelime vurgusu + kelimeye tıklama; vurgu yalnız listede, sağ panelde ikinci vurgu yok. Tek tık konum, çift tık kelimeyi dinlet, Alt+tık A–B; Alt+←/→ kelime gezinmesi. Kelime zamanı yoksa “≈” yaklaşık; rapora yazılmaz.
> **v2.732:** Liste yoğunluğu Akış (tam metin) / Dizin (tek satır); seçim tarayıcıda hatırlanır. Çalınan satır seçiliyse liste onu görünür tutar; elle kaydırmadan sonra 5 sn beklemede kalır.
> **v2.733:** Dinleme modu (Dinle/L) sağdaki düzenleme panelini katlar, liste genişler; aynı metin iki yerde görünmez. Düzenle/L ile panel geri açılır; seçim tarayıcıda hatırlanır.
> **v2.734:** “Ses: hazır” çipi yalnız ses yoksa görünür; durum satırı “Bölüm durumu”. “Model çıktısı farklı” çipi bilgi verir; ham çıktı tek “Model çıktısı” düğmesiyle açılır, Kapat ×/Esc/dışarı tıklama kapatır.
> **v2.735:** Yardımda klavye listesi tamamlandı (F/G/O/D/L/Alt+ok/Alt+Enter); “Hızlı çalışma ritmi”ne kelime doğrulama, yeni “Durum çipleri ve model çıktısı” bölümüne çiplerin anlamı eklendi.
> **v2.736:** Model farkı metnin altında otomatik katlanabilir blok; modelde olup sizde olmayan kelimeler altın işaretli. Metin alanı dikey büyütülebilir; uzun metin kırpılmaz.
> **v2.737:** Alt klavye listesi yardımla eşitlendi (F/G/O/D/L/H); eksik kısayol tasarım testiyle korunuyor.
> **v2.738:** Oynatma başlarken metin odağı bırakılır; Boşluk metne yazmaz. Metin alanında F8 oynat/durdur. Yerel metin yardımcısı planı `docs/YEREL_METIN_YARDIMCISI_PLANI.md`.
> **Sıradaki:** **gerçek cihaz doğrulaması** — `docs/ERISILEBILIRLIK.md` §4 listesi.
> Bu belge konuya özel devir notudur; genel devir için `docs/DEVIR_NOTU.md`,
> yeni oturum sırası için `docs/YENI_OTURUM_TALIMATI.md` okunur.

## 0. Kısa özet

Deşifre ekranında aynı metin iki yerde (liste önizlemesi + sağ detay), aynı
zaman ekseni iki yerde (üst dinleme şeridi + detay dalgası) ve spektrogram iki
yerdeydi. v2.698 ile:

- sağdaki **kalıcı** düzenleme paneli kaldırıldı,
- **aktif satır yerinde** açılıyor; metin tam genişlikte,
- dalga/spektrogram/hassas sınır **“Zaman / dalga”** altında, varsayılan kapalı,
- **canlı kelime vurgusu** varsayılan açık,
- metinde **kelimeye tıkla → o ana git** eklendi,
- odak modu yalnız aktif satırı gösteriyor,
- dar ekranda üst şerit sarıyor.

Rapor, kanıt, deşifre metni ve onay verisi değişmedi. Yalnız çalışma yüzeyi
sadeleşti.

## 1. Canlı durum ve doğrulama

| | |
|---|---|
| Sürüm | **v2.738** (`assets/app.js` → `APP_VERSION`) |
| Canlı | <https://azmisahin-gov.github.io/akis/> → `version.json` = **2.738** (doğrulandı: 2026-12-13) |
| Commit | Yayın commit'i: `main` (v2.738) |
| Güvenlik kopyası | `v2/2.738` = `main`; `v2/2.737` … `v2/2.715` |
| Test | `bash tools/test.sh` → **4579 birim + 612 şema** |
| Akış | `node tools/akis-akis-testi.mjs` → **297/297** |
| UI | `node tools/ui-denetim.mjs --kati` → **0 bulgu** |
| CSS | `node tools/css-borcu.mjs` → **0 ölü bildirim** |

Push doğrulaması: `git ls-remote origin refs/heads/main` = yerel `HEAD`;
GitHub Pages derlemesi `built`; canlı `version.json` 2.704.

## 2. v2.698'de ne yapıldı (1. aşama)

### 2.1 Satır içi editör
- `segItemHtml` aktif satırın `seg-detail` içeriğini satırın **içine** koyar.
- `renderSegments` artık kalıcı sağ `.seg-detail` sütunu üretmez.
- `setActiveSegment` detay DOM'unu yeni aktif satıra taşır.
- `updateSegListItem` satır tazelenirken editör DOM'unu korur; yazarken odak
  ve imleç kaybolmaz.
- `#view-audio` tıklama işleyicisinde `.seg-detail` içine tıklamak satırı
  yeniden açmaz; sağ tık menüsü de aynı bölgede kapalıdır.

### 2.2 Teknik panel varsayılan kapalı
- Metin kutusunun sağ üstünde **“Zaman / dalga”** düğmesi var.
- `segDetailHtml` içindeki `sd-left` (dalga/spek/hassas sınır) DOM'da korunur;
  CSS `seg-detail:not(.tech-open) .sd-left { display:none }` ile gizlenir.
- `renderSegDetail` dalga/spek çizimini yalnız `tech-open` iken yapar.
- Açma işleyicisi `attachSegWave` + `setAnalysisMode` çağırır.
- Üstteki genel dalga ve konuşmacı şeridi her zaman görünür.

### 2.3 Canlı vurgu + kelimeye tıkla-git
- `followState.liveHighlight` varsayılan `true`.
- `karaokeWordAtChar(text, segs, pos)` saf yardımcı: caret konumundan kelimeyi
  ve başlangıç saniyesini bulur.
- `bindTextClickSeek(m, textarea)` metin kutusuna tıklayınca `player.currentTime`
  değerini kelimenin başına getirir; `syncPlaybackPosition` ile vurgu/şerit
  tazelenir.
- Kelime zamanı yoksa `karaokeSegments` oransal yedek üretir; uydurma zaman
  yazılmaz.

### 2.4 Odak modu
- `body.review-focus #view-audio .seg-list` artık `display:block`.
- Yalnız `.seg-item.is-active` görünür; editör onun içinde.
- Eski kural listenin tamamını gizlediği için satır içi editör kayboluyordu;
  v2.698'de düzeltildi.

### 2.5 Dar ekran
- `#view-audio .sd-editor-top` `flex-wrap: wrap`.
- `@media (max-width:560px)` içinde `.sd-editor-tools` tam genişlik alır;
  “Zaman / dalga” ekran dışına taşmaz.

## 3. Kalan işler

### 3.1 2A — Inspector çekmecesi (TAMAMLANDI — v2.699)

Yapılanlar: dört panel sağdan açılan overlay çekmecede; varsayılan kapalı;
düğme/`I` açar, `Esc` kapatır, Tab tuzağı; transkript genişliği korunur;
760 px altında alt sayfa; son panel hatırlanır. Kabul ölçütleri karşılandı
(akış 223/223, UI denetimi 0 bulgu).

### 3.1b 2A — kabul ölçütleri (tarihsel)
Amaç: Deşifre dışındaki sekmeleri (Görsel bağlam, Ölçümler, Konuşmacılar,
Kayıt bilgileri) **kalıcı üst sekmeler** olmaktan çıkarıp isteğe bağlı sağ
çekmeceye taşımak.

Kabul ölçütleri:
- Varsayılan: **kapalı**; transkript tam genişlikte.
- “Inspector” düğmesi / `I` kısayolu açar; `Esc` kapatır.
- Açılınca transkript daralmaz; çekmece sağdan biner (overlay) veya sabit
  sütun ise kullanıcı tercihi hatırlanır. İlk sürümde **overlay** önerilir.
- İçinde mevcut `card-tab` / `card-pane` mantığı korunur; yeni sekme çubuğu
  çekmecenin içinde olur.
- Görsel bağlam, ASR farkı ve not aynı çekmecede erişilir.
- Mobilde alt sayfa (bottom sheet) olur.
- `ui-denetim --kati` 0 bulgu; odak tuzağı ve `Esc` testi.

Teknik not: `materialCardHtml` içindeki `card-tabs` + `audio-content-zone`
yapısı bugün tüm panelleri taşıyor. Çekmece için iki yol var:
1. **DOM'u taşımadan** CSS ile `audio-card.inspector-open` sınıfı ve
   `card-pane:not([data-pane="transcript"])` panelini sağ overlay'e almak.
2. Panelleri ayrı bir `#inspectorPanel` kapsayıcısına taşımak; `data-card-tab`
   işleyicilerini korumak.

Öneri: Önce 1. yol (daha az handler değişikliği), testler geçerse 2. yol.

### 3.2 2B — Tek zaman ekseni katmanları (TAMAMLANDI — v2.700)

Yapılanlar: üst şeritte Dalga/Spek/Konuşmacı katman düğmeleri; spek aynı
eksende, varsayılan kapalı ve talep üzerine hesaplanır; Ölçümler’deki ikinci
spektrogram kaldırıldı; dalga masaüstünde görünür. Akış 230/230, UI 0 bulgu.

### 3.2b 2B — kabul ölçütleri (tarihsel)
Amaç: Üstteki dinleme şeridinde dalga + spektrogram + konuşmacı şeritlerini
**aynı zaman ekseninde** katman olarak göstermek; “Ölçümler” sekmesindeki
ikinci spektrogramı kaldırmak.

Kabul ölçütleri:
- Üst şeritte `Dalga | Spek | Konuşmacı` katman düğmeleri (en az Dalga+Spek).
- Spektrogram aynı zaman ekseninde, aç/kapat; varsayılan kapalı.
- Bölüm sınırları ve oynatma imleci tüm katmanlarda hizalı.
- “Ölçümler” sekmesinde spektrogram **tekrarı yok**; yalnız seviye/ölçüm
  panelleri kalır.
- Görsel bağlam için zaman ekseni altında **kare şeridi** veya çekmece;
  ayrı sekme zorunlu değil.
- Performans: 400+ bölümde kaydırma/tıklama kabul edilebilir; ölçüm
  `tools/performans-testi.mjs` ile.

Teknik not: Mevcut `attachWave` üst dalgayı, `attachSegWave` detay dalgasını,
`drawSpeakerTimeline` konuşmacı şeridini çiziyor. Üst şeritte spektrogram için
`drawSpec`/`spec` çizimini yeniden kullanın; ayrı canvas katmanı yerine tek
canvas + katman bayrakları daha az karmaşık olabilir. `analysisMode` zaten
`wave|spec|both` destekliyor.

### 3.3 2C — Aktif satır deneyimi (TAMAMLANDI — v2.701)

Yapılanlar: Başlangıç/Süre/Bitiş aktif satırda her zaman görünür; hassas
sınır ve dalga/spek “Zaman / dalga” altında; `auto-follow` yalnız otomatik
geçişte (canlı vurgu araç çubuğunu soluklaştırmaz). Akış 236/236, UI 0.

### 3.3b 2C — kabul ölçütleri (tarihsel)
- Zaman girişleri şu an “Zaman / dalga” panelinin içinde. Önizlemede olduğu
  gibi aktif editörün altında **kompakt Başlangıç/Bitiş** alanları görünmeli;
  hassas sınır/nudge “Gelişmiş” altında kalmalı.
- `sd-head` hâlâ çok sayıda kontrol taşıyor (nav, oynat, durdur, odak, kontrol,
  konuşmacı, hızlı atama, ekle, öneri). Bunları aktif editörün içine dağıtıp
  başlığı sadeleştirmek 2C kapsamı.
- `body.follow-on` sınıfı canlı vurgu açıkken de ekleniyor; araç çubuğunu
  soluklaştırıyor ve aktif satır arka planını değiştiriyor. Küçük polish:
  `follow-on` yalnız `autoAdvance` için eklenmeli veya CSS ayrılmalı.

### 3.4 3A — Klavye modları + ölçüm (TAMAMLANDI — v2.702)

Klavye modları: Serbest (mevcut), Oku, Düzenle, Zaman, İncele. Oku karar ve
bozma tuşlarını kapatır; Düzenle metne odaklanır; Zaman A/B/bölme/birleştirme;
İncele 1–4 + Enter. 500 bölüm ölçümü `docs/PERFORMANS.md`: açılış 616 ms,
tuş 0,0 ms, DOM 26 987; tam sanallaştırma gerekmedi. Akış 240/240, UI 0.

### 3.4c 3B — Mobil mini oynatıcı (TAMAMLANDI — v2.703)

Sabit çubukta geçen/toplam süre + ince ilerleme; çubuk sarar, kontrol seçici
sıkışmaz; konuşmacı şeridi `aria-valuetext`; hareket azaltmada geçiş kapalı.
Akış 244/244, UI 0.

### 3.4d 3C — Yardım + erişilebilirlik (TAMAMLANDI — v2.704)

Yardım güncel; `aria-keyshortcuts` I/Esc/F/G; spek `role="img"`; denetim
kaydı `docs/ERISILEBILIRLIK.md`. Kalan: gerçek cihaz kontrol listesi (§4).

### 3.4b 3. aşama — Uzun transkript ve mobil (kalan)
- 400+ bölümde yalnız görünen/aktif satırı düzenleme veya sanallaştırma.
- Klavye modları: Oku / Düzenle / Zaman / İncele.
- Mobil: yapışkan mini oynatıcı + bottom sheet Inspector.
- Erişilebilirlik: odak tuzağı, `aria-live` vurgu, ekran okuyucu etiketleri,
  `prefers-reduced-motion`.
- Tam sanallaştırma ancak ölçümle; önce 400 bölümde mevcut DOM'un maliyeti
  ölçülmeli.

## 4. Tasarım kararları ve araştırma

### 4.1 Alınan kararlar
- **Metin önce, zaman ekseni araç.** Deşifre bir belge işidir; dalga/spek
  yardımcıdır. Bu yüzden varsayılan görünümde teknik panel kapalı.
- **Tek yüzey.** Aktif satır yerinde açılır; kalıcı sağ panel yok.
- **Her satıra tüm kontroller konmaz.** 400 satırda form çöplüğü ve performans
  sorunu olur; yalnız aktif satır düzenlenir.
- **Metin silmek sesi kesmez.** Descript modeli burada uygulanmaz; bu bir
  deşifre editörüdür, ses editörü değildir. Adli bütünlük korunur.
- **Şeffaf katman yığını yok.** Dalga/spek/konuşmacı aynı eksende aç/kapat
  katmanları olur; her şey üst üste yarı saydam yığılmaz.
- **Kelime zamanı yoksa uydurma yok.** Oransal yedek veya vurgusuzluk.

### 4.2 Araştırma özeti
- **Tıkla-git** deşifre düzeltmesinde en önemli özellik: kelimeye tıkla, ses o
  ana gitsin. (Denebrix karşılaştırması; HumanSignal audio transcription UI.)
- **Okurken canlı vurgu** standart: Otter, Descript, Auphonic, Rev.
- **Bölünmüş dikkat / uzamsal yakınlık:** Aynı bilgiyi iki ayrı yerde tutmak
  arama ve zihinsel eşleştirme yükü üretir; ilgili metin ve görsel yan yana
  olmalı. (Mayer, Multimedia Learning.)
- **Satır satır düzenleme:** Auphonic transkripti satır satır gösterir;
  Enter/Backspace ile böl/birleştir, oynatma kaydırıcısı, tıkla-oynat.
- **Katmanlı zaman ekseni:** ELAN ve Sonic Visualiser dalga/spek/annotasyon
  katmanlarını aynı eksende hizalar; katmanlar aç/kapat edilir.
- **Klavye önce:** oTranscribe/Express Scribe oynat/durdur, geri sar, zaman
  damgası ve sonraki bölümü klavyeden yönetir.
- **Uzun liste:** 400+ satırda tüm DOM'u çizmek yerine görünen/aktif satırı
  çizmek veya sanallaştırmak gerekir.
- **Erişilebilirlik:** Klavye, görünür odak, ekran okuyucu etiketi, otomatik
  çalmama, transkriptin oynatıcının yanında olması.

Kaynaklar:
- <https://denebrixai.com/blog/best-transcript-editors>
- <https://humansignal.com/blog/building-a-better-ui-for-audio-transcription-at-scale>
- <https://help.otter.ai/hc/en-us/articles/360047731754-Edit-a-conversation>
- <https://auphonic.com/blog/2024/03/21/new-auphonic-transcript-editor>
- <https://www.mpi.nl/tools/elan/ELAN_Manual.pdf>
- <https://www.sonicvisualiser.org/doc/reference/1.3/en>
- <https://www.jsu.edu/online/faculty/MULTIMEDIA%20LEARNING%20by%20Richard%20E.%20Mayer.pdf>
- <https://www.siteimprove.com/blog/media-accessibility-standards>

## 5. Kod haritası

### 5.1 `assets/app.js`
| Yer | Ne |
|---|---|
| `segItemHtml` | Aktif satırın `seg-detail` içeriğini satırın içine koyar. |
| `renderSegments` | Kalıcı sağ `.seg-detail` sütununu üretmez. |
| `setActiveSegment` | Detay DOM'unu yeni aktif satıra taşır. |
| `updateSegListItem` | Satır tazelenirken editör DOM'unu korur. |
| `editorTopHtml` | Zaman özeti + “Zaman / dalga” + ASR düğmesi (tek kaynak). |
| `segDetailHtml` | Aktif bölüm editörü; `sd-left` teknik panel DOM'da korunur. |
| `renderSegDetail` | Dalga/spek çizimini yalnız `tech-open` iken yapar. |
| `syncSegDetailInPlace` | `.sd-time-inline` ve diğer alanları yerinde tazeler. |
| `karaokeWordAtChar` | Caret → kelime/başlangıç saniyesi (saf). |
| `bindTextClickSeek` | Metin kutusunda tıkla-git. |
| `followState` | `liveHighlight: true` varsayılan. |
| `#view-audio` click | `.seg-detail` içi tıklamayı satır açmaya yönlendirmez; `data-tech-toggle` işleyicisi. |

### 5.2 CSS
- `assets/app.css`: `.seg-workspace` tek sütun; `body.focus-mode` tek sütun;
  `#view-audio .seg-workspace` ve `.segments-root > .seg-workspace` tek sütun;
  `#view-audio .sd-editor-top` `flex-wrap`.
- `assets/reading-layer.css` sonunda **v2.698 bloğu**:
  aktif satır kartı, satır başlığını gizleme, detay kenarlığını sıfırlama,
  `seg-detail:not(.tech-open) .sd-left` gizleme, yapışkan dinleme şeridi,
  `body.review-focus` yalnız aktif satır, dar ekran `.sd-editor-tools`.

### 5.3 Testler
- `tools/birim-testleri.mjs`: `[280]` + `karaokeWordAtChar` testleri.
- `tools/akis-akis-testi.mjs`: satır içi detay, kalıcı sağ panel yok, teknik
  panel varsayılan kapalı/açılır, canlı vurgu varsayılan açık, odak modu.
- `tools/tasarim-testi.mjs`: teknik panel düğmesi ve ASR üst şerit testi
  v2.698'e göre güncellendi.
- `tools/css-borcu.mjs`: 0 ölü bildirim.

## 6. Sürüm ve yayın disiplini

Her sürümde birlikte:
1. `assets/app.js` → `APP_VERSION`
2. `assets/app.js` içindeki tüm modül importları `?v=<sürüm>`
3. `index.html` beş `?v=` + `var RUNNING`
4. `service-worker.js` → `VERSION`
5. `version.json`
6. `README.md`, `docs/OZELLIKLER.md`, `AGENTS.md`
7. `CHANGELOG.md` yeni `## vX.Y` + **KULLANICI NE GÖRECEK**
8. `docs/YOL_HARITASI.md`, `docs/GELECEK_PLANI.md`
9. `docs/DEVIR_NOTU.md`, `docs/YENI_OTURUM_TALIMATI.md`
10. `VERSION_NOTICES` (son 40 sürüm)
11. `node tools/metin-envanteri.mjs`
12. `bash tools/test.sh`, akış testi, `ui-denetim --kati`, `css-borcu`
13. Commit (Türkçe) + `main` push + `v2/<sürüm>` güvenlik dalı
14. `git ls-remote`, Pages `built`, canlı `version.json`

Sürüm biçimi `MAJOR.MINOR`; sıradaki **v2.705**.

## 7. Riskler ve tuzaklar

- **Seçici bağımlılığı:** Birçok işleyici ve test `#audioDetail`,
  `#seg-detail-<id>`, `.seg-detail`, `.sd-*` seçicilerine bağlı. Inspector
  çekmecesine taşırken bu kimlikleri koruyun veya testleri birlikte güncelleyin.
- **`data-card-tab` işleyicisi:** Sekmeleri çekmeceye taşımak `card-pane.on`
  mantığını bozabilir; önce CSS overlay, sonra DOM taşıma deneyin.
- **Odak/kaydırma:** `scrollIntoView` genel olarak yasak; kaydırmayı mutlak
  hesaplayın. Satır içi editör açılınca liste kaydırması zıplamamalı.
- **`follow-on` sınıfı:** Canlı vurgu açıkken de ekleniyor; araç çubuğunu
  soluklaştırıyor. 2C'de yalnız `autoAdvance` için eklenmeli.
- **Çift zaman ekseni:** Üst şeritte spektrogram eklerken detaydaki
  `attachSegWave` çizimini kapatmayı unutmayın; aksi hâlde iki çizim kalır.
- **Performans:** 400+ bölümde her satıra `textarea`/form koymayın; yalnız
  aktif satır. Sanallaştırma ölçümle gelsin.
- **Rapor üçlüsü:** HTML/DOCX/UDF aynı metni üretmeli; UI değişikliği rapor
  metnini değiştirmemeli. `rapor-tutarlilik-testi` yeşil kalmalı.
- **Adli sınır:** Metin silmek sesi kesmez; otomatik birleştirme/silme yok;
  onay ve delil günlüğü korunur.

## 8. Önizleme maketi

- Dosya: `.agent_tmp/desifre-onizleme.html` (gitignore'da, sürüme girmez).
- Açmak için:
  ```bash
  cd /workspace/project/akis
  python3 -m http.server 12000 --bind 0.0.0.0 --directory .agent_tmp
  ```
  Adres: <https://work-1-bdecrltuxvjcbhxu.prod-runtime.all-hands.dev/desifre-onizleme.html>
- Maket **gerçek uygulama değildir**; kurgusal veri içerir. Amaç, 2. aşama
  için hedef düzeni göstermek. Maket oturumla birlikte silinebilir; yeni
  oturumda gerekirse yeniden üretilir.

## 9. Yeni oturum için önerilen sıra

1. `AGENTS.md`, `docs/DEVIR_NOTU.md`, bu belge, `docs/YENI_OTURUM_TALIMATI.md`.
2. `bash tools/test.sh` + akış + UI denetimi + CSS borcu.
3. Canlı v2.698'i aç; satır içi editörü ve “Zaman / dalga”yı gerçek kayıtla dene.
4. **2A Inspector çekmecesi** (overlay, varsayılan kapalı) — en yüksek kullanıcı
   değeri; transkripti daraltmaz.
5. **2B Tek zaman ekseni katmanları** — üst şeride spek; Ölçümler'deki tekrarı
   kaldır.
6. **2C Aktif satır kompakt zaman alanları + `follow-on` polish**.
7. 3. aşama: sanallaştırma, klavye modları, mobil bottom sheet, erişilebilirlik.
8. Her adımda tek konu/tek sürüm; önce kıran test, sonra düzeltme.

## 10. Açık sorular

1. Inspector varsayılan **kapalı** mı olmalı? (Önizleme: kapalı.)
2. Inspector **overlay** mı, yoksa kullanıcı isterse açılan sabit sütun mu?
3. Görsel bağlam **sağ çekmece** mi, zaman ekseni altında **kare şeridi** mi?
4. Üst zaman ekseninde spektrogram varsayılan **kapalı** mı? (Önizleme: kapalı.)
5. Mobilde Inspector **bottom sheet** mi, tam ekran mı?
6. 400+ bölümde sanallaştırma hemen mi, ölçümden sonra mı?

Bu soruların yanıtları 2. aşama başında netleşmeli; aksi hâlde her seçenek
aynı işi iki kez yaptırabilir.
