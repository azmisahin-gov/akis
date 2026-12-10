# İnceleme 3 Sütun — Devir Notu (v2.706 denemesi)

> **Durum:** v2.706 canlıya çıktı ancak kullanıcı denemesinde ciddi
> regresyonlar görüldü. Bu belge, çalışmanın kaybolmaması ve yeni oturumun
> eksiksiz devam edebilmesi için yazıldı.
>
> **Çalışma dalı:** `v2/inceleme-3kolon` (commit `7a603f5`)
> **Canlı kararlı sürüm:** v2.705 (bu belge hazırlanırken canlıdadır)
> **Üretim:** v2.706 geri alınacak; yeni oturum düzeltmeleri bitirince
> sürüm numarası ileri taşınacak.

## 1. Ne yapılmak istendi?

Kullanıcı, İnceleme ekranının üç sütunlu bir çalışma masası olmasını istedi:

1. **Sol:** kayıt listesi (dosya, süre, durum, ilerleme, toplu çözümleme).
2. **Orta:** tek oynatıcı + zaman katmanları + deşifre listesi.
3. **Sağ:** seçili bölümün düzenleyicisi (kontrol, konuşmacı, zaman, metin,
   etiket, gözlem).

Aktif bölüm satırın içinde açılmayacak; böylece bölüm değişince sayfa
yerleşimi kaymayacak. Video ayrı bir oynatıcı olmayacak; sesle aynı zaman
ekseninde sabit bir kare monitörü olacak. Tek oynat/durdur hem sesi hem
videoyu yönetecek.

Görsel referans: `prototype/inceleme-v2.html` ve `prototype/inceleme-v2.css`.
Prototip beğenildi; uygulamaya geçirilirken tutarlılık korunamadı.

## 2. Kullanıcının bildirdiği sorunlar (birebir)

1. **Oynatıcı üst üste biniyor.** Play düğmesinin olduğu bölümde kontroller
   üst üste; büyük yuvarlak play düğmesi fazla baskın. Kaydırıcı merkezde
   değil; fare başka yerde hover oluyor.
2. **Konuşmacı şeridi ile dalga çizgisi farklı yerde.** Aynı zaman ekseninde
   olmaları gerekirken çizgiler hizalı değil.
3. **Katmanlar iç içe girmiş.** Video katmanı düğmesi bu sıkışıklıkta
   kayboluyor.
4. **“Dalga formu hesaplanamadı”** hatası. Daha önce başka davalarda
   çalışıyordu.
5. **Kaydırıcı oynayınca metin sola kayıyor.** Bölüm değişince aktif satırın
   arka plan rengi değişiyor ama metin yatay kayıyor; göz yoruyor. Metin
   sabit kalmalı, yalnız vurgu değişmeli.
6. **Sağ panelde durum etiketleri değişince panel hareket ediyor.** Kontrol
   durumu değişince alanlar/zamanlar aşağı yukarı kayıyor.
7. **Tek ses dosyası çözümlenirken tarayıcı yanıt vermiyor.** “Out of
   memory”; sayfa kayboluyor; ünlem işareti çıkıyor. Daha önce 30–60 dakikalık
   kayıtlar rahat işleniyordu. Kod hatası olabileceği düşünülüyor.
8. **Sol panelde dosya listesi ile toplu çözümleme çakışıyor.** Toplu
   çözümleme kutusu tam oturuyor, dosya kartları taşıyor/başka yerde
   görünüyor.
9. **Video karesi çok küçük.** Gerektiğinde yeniden boyutlandırılabilmeli ve
   sayfada sürüklenip konumlandırılabilmeli.
10. **Renkler ve okunabilirlik.** Saatlerce deşifre yazılacak; dinleme,
    düzeltme, bölüm ekleme/birleştirme rahat olmalı.
11. **Prototip ile canlı hâli tutarlı değil.**
12. **Genel:** “Hiçbir özelliği bozmadan koydun değil mi?” sorusuna dürüst
    yanıt: hayır; bu turda regresyonlar oluştu.

## 3. Teknik durum ve kök neden hipotezleri

### 3.1 DOM / `.audio-card` çoğullaması (en riskli)

`renderReviewSegmentPanel()` içinde sağ paneli eski olay işleyicilerine
bağlamak için **ikinci bir `.audio-card` sarmalayıcısı** oluşturuldu:

```js
host.innerHTML = `<div class="audio-card segment-panel-card">
  <span data-transcribe="${m.id}" hidden></span>
  <div class="seg-detail" id="seg-detail-${m.id}"></div>
</div>`;
```

Bu, `document.querySelector('.audio-card')`, `closest('.audio-card')` ve
`document.querySelector('[data-transcribe]')` kullanan eski kodlarda yanlış
kartı seçme riski yaratır. Dalga/çözümleme/OOM sorunlarının baş şüphelisi budur.

**Yapılacak:** `.audio-card` taklidini kaldır. Bunun yerine:

- `#reviewSegmentPanel` üzerine `data-material-id` yaz.
- `materialForDetailEl(el)` benzeri tek yardımcı ekle:
  `el.closest('.audio-card')` yoksa `activeMaterial()` veya panelin
  `data-material-id` değerini kullan.
- `closest('.audio-card')` kullanan tüm işleyicileri tara ve bu yardımcıya
  geçir. `grep -n "closest('.audio-card')" assets/app.js`.
- `querySelector('[data-transcribe]')` ile kayıt kimliği türeten yerleri
  gözden geçir.

### 3.2 Grid ve CSS çakışması

- `#view-audio > .panel:not(.detail-panel)` (okuma katmanı) hem kayıt paneline
  hem yeni bölüm paneline `grid-column:1; grid-row:3` veriyordu.
  `#view-audio > .panel.segment-panel` ile `grid-column:3` verildi.
- 1440×900’de oynatıcı + zaman katmanları sıkışıyor; 1024’te üç sütun
  sığmıyor. Geçici çözüm olarak 901–1100 arası yığılmış kaydırma eklendi.
- Kısa ekran medya sorguları iki kez bölündü; 1500 px altında katmanlar
  tekrar tek satıra alınmamalı.
- “Dalga formu hesaplanamadı”, “konuşmacı çizgisi farklı yerde” ve “fare
  başka yerde hover” belirtileri; tuvalin CSS yüksekliği/genişliği ile
  çizim koordinatlarının uyuşmamasına da işaret eder. `attachWave`,
  `drawWave`, `drawSpeakerTimeline`, `resizeCanvas` birlikte incelenmeli;
  `getBoundingClientRect()` / `devicePixelRatio` / CSS `height` uyumu
  doğrulanmalı.

### 3.3 Metin kayması ve panel zıplaması

- Aktif satır `grid-template-columns: 32px 120px minmax(0,1fr) auto`.
  Durum rozeti/konuşmacı rozeti uzayınca `auto` sütun genişliği değişiyor;
  metin sütunu yatay kayıyor. **Çözüm:** sağ rozet sütununu sabit genişlik
  (ör. 150–170 px) yap veya rozetleri metnin altına al. Metnin sol kenarı
  her bölümde aynı x’te kalmalı.
- Sağ panelde `.sd-head`, `.sd-status`, `.sd-times` yükseklikleri durum
  etiketine göre değişiyor. **Çözüm:** her alana sabit `min-height`; status
  çiplerini tek satırda sabitle veya `min-height` ver; `sd-times` grid’ini
  sabit satır yüksekliğine bağla.

### 3.4 Çözümleme / OOM

- v2.706’da transkripsiyon akışına doğrudan dokunulmadı; ancak DOM ve
  işleyici değişiklikleri `renderSegments`/`renderSegDetail` sıklığını
  artırmış olabilir.
- Şüpheliler: ikinci `.audio-card`, her çizimde yeni `<audio>`/`<video>`
  düğümü, `URL.createObjectURL` birikmesi, `renderSegments` içinde büyük
  HTML stringlerinin tekrar tekrar kurulması, ASR modelinin bellek
  kullanımı.
- **Ölçüm:** Chrome DevTools Performance + Memory; 10, 30, 60 dakikalık
  örnekle transkripsiyon sırasında JS heap, detached DOM, audio/video
  düğüm sayısı, blob URL sayısı. `performance.memory` ve
  `queryObjects(HTMLAudioElement)` kullanılabilir.
- **Kabul:** 30 dakikalık tek dosya çözümlenirken sekme yanıt verir, heap
  sürekli artmaz, çözümleme sonrası dalga çizilir.

### 3.5 Sol liste / toplu çözümleme

- `#reviewRecordsPanel` yüksekliği sabit; `.audio-list` ve `.queue-panel`
  aynı flex kolonunda. `min-height:0` ve `overflow` kuralları çakışıyor.
- **Çözüm:** kayıt listesi `flex:1 1 auto; min-height:0; overflow-y:auto`,
  kuyruk `flex:0 0 auto`; panel içinde tek kaydırma. Kartların
  `min-width:0`, `overflow-wrap:anywhere` olduğundan emin ol.

### 3.6 Video monitörü

- v2.706’da video, sesle senkron sabit bir monitör olarak eklendi
  (`#review-video-*`, `data-time-layer="video"`).
- Kullanıcı monitörün **yeniden boyutlandırılabilir** ve **sürüklenebilir**
  olmasını istiyor. Bu yeni bir özellik; ayrı bir turde yapılmalı.
- Tasarım: sağ üstte tutamak, boyut için alt köşe tutamağı, konum
  `localStorage`/oturumda saklanır; küçük ekranda varsayılan konum.
- Video içeriği incelenmez; yalnız kare delili.

## 4. Korunması gereken ürün kuralları

- Üç çıktı (HTML/DOCX/UDF) aynı metni üretir.
- Rapor bilirkişi adına yazılır; uygulama adı/sürümü geçmez.
- Ölçülmeyen değer yazılmaz.
- Orijinal ses değiştirilmez; onaysız deşifre onaylı gösterilmez.
- Video yalnız ses çözümlemesi kapsamındadır; görüntü içeriği incelenmez.
- Kırpma yasak; sığmayan öğe sarar.
- Zaman çakışması çıktıyı kilitler.
- Sessiz hata yasak; kullanıcı görür.

## 5. Dosya / fonksiyon haritası

| Dosya | İlgili yer |
|---|---|
| `index.html` | `#view-audio`, `#reviewRecordsPanel`, `#reviewDetailPanel`, `#reviewSegmentPanel`, `#segmentPanelBody` |
| `assets/app.js` | `renderReviewPage`, `setReviewTab`, `renderSegments`, `segItemHtml`, `segDetailHtml`, `renderReviewSegmentPanel`, `renderSegDetail`, `setActiveSegment`, `refreshNarrowBar`, `attachWave`, `drawWave`, `drawSpeakerTimeline`, `captureVideoFrame`, `materialCardHtml` |
| `assets/review-layer.css` | Üç sütun grid, sağ panel, aktif satır, video monitörü, kısa ekran medya sorguları |
| `assets/reading-layer.css` | Eski `.panel:not(.detail-panel)` grid, `.audio-card` yükseklik/overflow, `.seg-detail` sticky |
| `assets/app.css` | `.audio-card`, `.segments-root`, `.seg-list`, `.seg-workspace` temel kuralları |
| `tools/akis-akis-testi.mjs` | Akış testi; bölüm detayı seçicileri `#segmentPanelBody` |
| `tools/birim-testleri.mjs` | `renderReviewSegmentPanel` testi |
| `tools/tasarim-testi.mjs` | Backdrop/klavye/ölçü testleri |
| `prototype/inceleme-v2.html` | Onaylanan görsel referans |

## 6. Önerilen sıra (yeni oturum)

1. **Önce kararlılık:** `.audio-card` taklidini kaldır; tüm kayıt kimliği
   çözümlemelerini tek yardımcıya bağla. Dalga/çözümleme/OOM'u gerçek sesle
   yeniden üret ve düzelt.
2. **Yerleşim:** 1440×900 ve 1024×768’te oynatıcı/katman çakışmasını bitir;
   fare hover ve çizgi hizasını ölçerek doğrula.
3. **Metin sabitliği:** aktif satırda metin x konumu sabit; yalnız arka plan
   vurgusu değişsin. Sağ panel alanları durum değişince zıplamasın.
4. **Sol liste:** dosya listesi + toplu çözümleme tek kaydırma, taşma yok.
5. **Video:** monitörü sürükle + yeniden boyutlandır; varsayılan konum/boyut;
   kare al.
6. **Okunabilirlik:** renk, punto, satır aralığı, odak halkaları; uzun
   oturumda göz yorgunluğu.
7. **Prototip tutarlılığı:** canlı ekran ile `prototype/inceleme-v2.html`
   yan yana; farkları kapat.
8. **Test ve teslim:** `bash tools/test.sh`, `node tools/akis-akis-testi.mjs`,
   `node tools/ui-denetim.mjs --kati`, `node tools/css-borcu.mjs`; gerçek
   30–60 dk ses ve gerçek video ile manuel doğrulama.

## 7. Başlangıç komutları

```bash
git switch v2/inceleme-3kolon
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/ui-denetim.mjs --ekran
```

## 8. Not

Bu turda kullanıcıya “hiçbir özellik bozulmadı” denmemelidir. v2.706 canlıda
regresyon üretti; üretim kararlı sürüme döndürülmeli, düzeltmeler bu dalda
tamamlanmadan yeniden yayınlanmamalıdır.
