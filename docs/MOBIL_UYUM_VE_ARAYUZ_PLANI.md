# Mobil Uyum, Gezinme ve Arayüz Dili Planı

> **Durum:** **v2.536–v2.541 tamamlandı** (2026-12-03). Sıradaki: **v2.542 gerçek cihaz doğrulaması**.
> **Ölçüm tabanı:** v2.535 · 2026-12-03 · gerçek Chromium, 360×800 / 375×800 /
> 390×800 / 414×800 ve 1440×900 / 1024×768 / 720×900.
> **İlgili belgeler:** `docs/UI_DENETIMI.md`, `docs/SAYFA_DUZENI_PLANI.md`,
> `docs/REGRESYON_KAPISI.md`, `docs/PERFORMANS.md`.
> **Değişmez:** Rapor bilirkişi adına yazılır; üç çıktı (HTML/DOCX/UDF) aynı
> metni üretir; veri şeması (`assets/schema.js`) değişmez; uygulama tarayıcıda,
> kurulumsuz çalışmaya devam eder. Tauri/masaüstü kabuğu **ertelenmiştir**.

---

## 1. Yönetici özeti

Uygulama telefonda **açılıyor ve temel akış yürüyor**. 360 px'te kabuk tek
sütuna iniyor, formlar sığıyor, yatay sayfa taşması yok. Ancak üç yerde içerik
**sessizce kesiliyor**; biri birincil eylemi erişilemez kılıyor. Bunlar veri
veya rapor sorunu değil, CSS ve kabuk sorunudur.

Mevcut `ui-denetim` aracı "0 bulgu" veriyor. Sebep: araç **dış kap taşmasını**
ölçüyor; bir öğe `overflow:auto` bir kabın içinde yatay kayıyorsa bunu
"kaydırılabilir yerleşim" sayıp geçiyor. Bu bir ölçüm kapsamı boşluğudur, kasıt
değildir. Bu plan önce ölçümü genişletir, sonra düzeltir.

Mobil geçiş ayrıca masaüstünde de eksik olan **gezinme borcunu** görünür
kıldı: tarayıcı geri/ileri çalışmıyor, görünüm adreslenemiyor, yenilemede
Özet'e dönülüyor, ipuçları yalnız fareyle görünüyor. Bu borç mobilde daha çok
acıtıyor ama çözüm masaüstünü de düzeltiyor.

**Öneri:** Üç zorunlu sürüm (v2.536–v2.538) ve iki isteğe bağlı sürüm
(v2.539–v2.540). Hiçbiri veri şemasına, rapor metinlerine veya üç çıktı
eşitliğine dokunmaz.

---

## 2. Ölçülen durum

### 2.1 Yerleşim bulguları (360×800, demo dosya)

| # | Yer | Belirti | Ölçüm | Önem |
|---|---|---|---|---|
| M1 | İnceleme · alt eylem satırı | "Yeniden çözümle" ve "+ Bölüm" sabit alt menünün altında; "Onayla"nın altı kapalı | Alt menü üstü **749**; butonlar **727–812**; belge yüksekliği 800, sayfa kaymıyor | **Engelleyen** |
| M2 | Süreç · aşama kartları | Sağdaki durum rozetleri ve "›" kesik | Kart **397 px**, alan **308 px** → **89 px** taşma; view içinde yatay kayma | **Engelleyen** |
| M3 | Özet · "Dosya akışı" kartı | "Harita →" ve durum etiketleri sağda kesik | **397 / 308** → **91 px**; view içinde yatay kayma | **Engelleyen** |
| M4 | Dosya · bölüm şeridi | Sekmeler ekran dışına taşıyor | **692 / 308**; yatay kaydırma var, kaydırma ipucu yok | İyileştirme |
| M5 | Rapor · A4 önizleme | Kırpma yok; sayfa 308 px'e sıkışıyor; tablo sütunu %27 | Uzun başlıklar ve hücreler sık satır kırıyor | İyileştirme |
| M6 | Alt menü | ≤900 px'te etiketler gizli; yalnız `▦ ▤ ◖ ☷ ▧ ◈` | Hedef **34×40** (≤380), **40×42** (≤640) | Uzman |
| M7 | Giriş alanları | 13 px; iOS odakta sayfayı büyütür | `pointer: coarse` kuralı yok, 16 px geçersiz kılma yok | Uzman |
| M8 | İnceleme · çalışma alanı | Sağ kenarda ~29 px taşma şüphesi | `.seg-workspace` **285 / 256** | Doğrulanacak |

**Not:** M1 ölçümü demo dosyada bir bölüm detayı açıkken alındı; aynı durum
gerçek dosyada da geçerlidir. M8, v2.536'da kıran testle doğrulanacak; kesin
değilse kapsam dışı bırakılır.

**Ortak kök nedenler:**

- `@media (max-width:1080px)` altında `grid-template-columns: 1fr` kullanılıyor.
  `1fr` = `minmax(auto, 1fr)`; içerik min-content'i kabı aşabiliyor. Çözüm:
  `minmax(0, 1fr)` + panellerde `min-width: 0`.
- Durum rozetleri `white-space: nowrap`; sığmayınca alta inmek yerine kabı
  genişletiyor. Çözüm: `flex-wrap` ve rozetlerin alta inmesi.
- Sabit alt menü için gövdeye alt boşluk verilmemiş. Çözüm:
  `padding-bottom: calc(51px + env(safe-area-inset-bottom))`.

### 2.2 Masaüstü ve gezinme borcu

| # | Konu | Bugün | Etki |
|---|---|---|---|
| N1 | Tarayıcı geri/ileri | `pushState` / `popstate` yok | Mobil sistem geri tuşu uygulamadan çıkarır; masaüstünde de geri çalışmaz |
| N2 | Derin bağlantı | URL'de görünüm yok | "Şu dosyanın Sorular sekmesi" paylaşılamaz |
| N3 | Yenileme | `currentViewId` her açılışta `overview` | Kullanıcı yerini kaybeder; mobilde sık yenileme olur |
| N4 | İpuçları | 272 `title`, 161 `aria-label`; özel bileşen yok | `title` dokunmada ve klavye odağında güvenilir değil |
| N5 | İkon dili | Rayda ASCII glif, düğmelerde emoji | İşletim sistemine göre değişir; telefonda etiketsiz anlaşılmaz |
| N6 | Aktif durum | Yalnız renk/arka plan | Dar ekranda "neredeyim" zayıf |

### 2.3 Ürün sınırları (UI değil, ayrı karar)

| Sınır | Etki | Öneri |
|---|---|---|
| Dalga formu tüm dosyayı çözüyor + tam uzunlukta `Float32Array` kopyası | 1 saat 44,1 kHz stereo ≈ 2 GB tepe bellek; düşük RAM'li telefonda sekme çöker | v2.540 veya ayrı sürüm: parçalı okuma |
| `JSZip.loadAsync(file)` arşivin tamamını belleğe alıyor | Çok GB'lık delil paketi telefonda açılmaz | Ayrı sürüm: akışlı açma veya boyut uyarısı |
| IndexedDB; `navigator.storage.persist()` yok | Safari site verisini silebilir; kota sınırı | v2.540: kalıcı depolama isteği + düzenli dışa aktarma uyarısı |
| Service worker / manifest yok | Çevrimdışı açılmaz, kurulamaz | v2.540: PWA kararı |
| Wake Lock / Media Session yok | Ekran kilidinde Web Audio askıya alınabilir | v2.540: dinleme oturumu desteği |

Bu sınırlar **v2.536–v2.538'in kapsamı dışındadır**. Mobil yerleşim düzeltmesi
bunları çözmez; ayrı karar ve ayrı ölçüm ister.

---

## 3. İlkeler

1. **Tek konu, tek sürüm.** Yerleşim, gezinme ve ikon dili aynı sürüme sığmaz.
2. **Önce kıran test.** Düzeltmeden önce bulguyu yakalayan ölçüm eklenir; test
   düzeltme yokken **kalmalı**.
3. **Kırpma yasak.** Sığmayan öğe sarar. Yatay kaydırma yalnız tasarlanmış
   şeritlerde olur (Dosya sekme şeridi, dar ekran rayı).
4. **İpucu bilgi taşımaz.** Asıl bilgi ekranda yazılıdır; ipucu yalnız terimi
   açar. Aynı içerik masaüstünde hover/focus, mobilde dokunmayla açılır.
5. **İkon etiketin yerine geçmez.** İkon + etiket; ikon-only yalnız yer
   daraldığında ve her zaman `aria-label` ile.
6. **Masaüstü ve rapor gerilemez.** Her sürümde 1440/1024/720 denetimi ve
   üç çıktı eşitliği yeniden koşar.

---

## 4. Yol haritası

| Sıra | Sürüm | Konu | Büyüklük | Neden bu sırada |
|---|---|---|---|---|
| 1 | **v2.536** ✅ | Mobil yerleşim bütünlüğü | Küçük | **Tamamlandı** (2026-12-03) |
| 2 | **v2.537** ✅ | Gezinme kabuğu | Orta | **Tamamlandı** (2026-12-03): hash, geri/ileri, yenileme |
| 3 | **v2.538** ✅ | İkon ve bilgi ipucu dili | Orta | **Tamamlandı** (2026-12-03): SVG set + dokunma ipucu |
| 4 | **v2.539** ✅ | Mobil rapor sunumu | Orta | **Tamamlandı** (2026-12-03): A4 yatay kaydırılır |
| 5 | **v2.540** ✅ | Çevrimdışı, kalıcılık, dinleme oturumu | Orta-büyük | **Tamamlandı** (2026-12-03): PWA + persist + Wake Lock |

### v2.536 — Mobil yerleşim bütünlüğü

**Amaç:** 360–414 px'te hiçbir içerik kesilmesin, hiçbir birincil eylem alt
menünün altında kalmasın.

**Kapsam:**

- `.content-grid` ve `.process-grid` → `minmax(0, 1fr)`; panellerde `min-width: 0`.
- `.workflow-step` ve `.pm-sum` içinde metin/rozet sarma; `.step-state` ve
  `.pm-state` sığmazsa alt satıra iner.
- `.main-area` / görünümlere alt boşluk:
  `padding-bottom: calc(51px + env(safe-area-inset-bottom))`; `scroll-padding-bottom`.
- `@media (pointer: coarse)` altında `input/select/textarea` 16 px.
- Dokunma hedefi en az 44×44 px (ray, araç çubuğu, diyalog düğmeleri).
- Dosya sekme şeridine kaydırma ipucu (kenar gölgesi veya "kaydır" oku).
- M8 doğrulanır; gerçekse aynı sürümde kapatılır, değilse kapsam dışı.

**Kabul:**

- 360/375/390/414 px'te **0 iç kırpma**, **0 alt menü örtüşmesi**.
- 360 px'te İnceleme'nin alt eylem satırı tamamen görünür ve tıklanabilir.
- 44 px altı hedef **0**; 16 px altı giriş yazısı **0**.
- 1440/1024/720 denetimi ve `bash tools/test.sh` yeşil.
- Üç çıktı eşitliği ve rapor metinleri değişmemiş.

**Dosyalar:** `assets/app.css`, `assets/reading-layer.css`,
`assets/shell.css`, `tools/ui-denetim.mjs`, `docs/UI_DENETIMI.md`.

### v2.537 — Gezinme kabuğu

**Amaç:** Görünüm ve sekme adreslenebilir olsun; geri/ileri çalışsın; yenileme
yeri korusun.

**Kapsam:**

- `#/dosya`, `#/deliller`, `#/inceleme`, `#/rapor`, `#/surec` hash rotası.
- `pushState` + `popstate`; tarayıcı geri/ileri görünümü değiştirir.
- Sekme durumu URL'de: `#/inceleme/sorular` gibi.
- Açılışta URL varsa ona git; yoksa son görünümü geri yükle (oturumluk).
- Mobil alt menüde aktif öğe etiketi; 44 px hedef; gerekirse "Daha" sayfası.
- Mevcut `data-command` ve `views.js` tek kaynakları korunur; yeni rota tablosu
  türetilir, elle yazılmaz.

**Kabul:**

- Altı görünümün tümü hash ile açılır; geri/ileri doğru çalışır.
- Yenileme aynı görünüm/sekmede kalır.
- Bilinmeyen rota Özet'e düşer ve sessiz kalmaz.
- Klavye kısayolları (Alt+1…6) rota ile çelişmez.

**Dosyalar:** `assets/app.js`, `assets/views.js`, `assets/commands.js`,
`tools/duzen-testi.mjs`, `index.html` (gerekirse).

### v2.538 — İkon ve bilgi ipucu dili

**Amaç:** Ray ve ana eylemler anlaşılır olsun; ipuçları masaüstünde ve mobilde
aynı bilgiyi versin.

**Kapsam:**

- Tek kaynaklı **inline SVG** ikon seti (`currentColor`, 18–20 px). Ray
  glifleri (`▦ ▤ ◖ ☷ ▧ ◈`) ve arayüzdeki emoji ikonlar bu setten gelir.
- İkon + etiket kuralı; ikon-only yalnız dar alanda ve `aria-label` ile.
- Tek **bilgi ipucu** bileşeni: masaüstünde hover/focus, mobilde dokununca açılan
  küçük popover; `aria-expanded`, `Esc` ile kapanma, odak geri dönüşü.
- İçerik tek kaynaktan (`help-content.js` veya yeni `info-content.js`).
- Yalnız terim açıklamaları: "Kontrol belirleyi", "Mükerrer", "Kapsam",
  "Uzman/Öneri", "Materyal", "Deşifre onayı".
- Zorunlu bilgi ipucuna taşınmaz; ekranda yazılı kalır.

**Kabul:**

- Arayüz kabuğunda emoji/ASCII glif kalmaz; tüm ikonlar aynı setten.
- Her ikonun erişilebilir adı vardır; ikon-only düğme sayısı ölçülür.
- İpucu klavyeyle açılır/kapanır; dokunmada açılır; ekran okuyucu metni okur.
- İpucu yalnız fareyle erişilebilen bilgi **0**.

**Dosyalar:** yeni `assets/icons.js`, `assets/info-content.js` (gerekirse),
`assets/app.js`, `assets/views.js`, `assets/reading-layer.css`,
`tools/ui-denetim.mjs`.

### v2.539 — Mobil rapor sunumu *(isteğe bağlı)*

**Amaç:** A4 raporu 308 px'e sıkıştırmadan okutmak.

**Seçenekler (biri seçilir):**

1. Telefonda "Raporu PDF olarak aç" yönlendirmesi; A4 önizleme masaüstünde.
2. Yatay kaydırmalı tam genişlik önizleme (A4 min-width korunur).
3. Mobilde tek sütunlu özet görünüm; tam belge PDF/DOCX.

**Kabul:** 360 px'te tablo hücreleri tek karaktere kırılmaz; kullanıcı tam
belgeye tek dokunuşla ulaşır. Üç çıktı metni değişmez.

### v2.540 — Çevrimdışı, kalıcılık, dinleme oturumu *(isteğe bağlı)*

**Kapsam:** service worker + manifest, `navigator.storage.persist()`, parçalı
dalga formu, akışlı paket açma, Wake Lock / Media Session.

**Neden ayrı:** Bunlar yerleşim değil platform yeteneğidir; her biri kendi
ölçümünü ve testini ister. v2.536–v2.538 tamamlanmadan başlanmaz.

---

## 5. Ölçüm kapısı değişikliği

`tools/ui-denetim.mjs` şu dört ölçümü kazanır:

1. **İç kırpma:** Görünür öğe viewport dışına taşıyorsa ve en yakın yatay
   kaydırıcı **kasıtlı değilse** bulgu. Kasıtlı şeritler beyaz listede
   (`.case-section-nav`, `.rail-nav`); diğer her yatay kaydırma bulgudur.
2. **Alt menü örtüşmesi:** Sayfa/kap sonuna kaydırıldıktan sonra hiçbir
   etkileşimli öğe sabit rayın dikdörtgeniyle kesişmemeli.
3. **Dokunma hedefi:** `pointer: coarse` altında 44×44 px altı hedef **0**.
4. **Giriş yazısı:** `pointer: coarse` altında 16 px altı giriş **0**.

Ek olarak ekran görüntüsü matrisi genişler: altı görünüm × 360/390/414 +
S0 ilk açılış + taslak dosya. Görüntüler `.agent_tmp/` altında üretilir;
depoya girmez.

**Kapı kuralı:** v2.536 sonrası bu dört ölçüm `--kati` modunda yeni bulgu
verirse çıkış kodu 1 olur. Böylece mobil kırpma sessizce geri gelemez.

---

## 6. Riskler ve geri alma

| Risk | Olasılık | Etki | Önlem |
|---|---|---|---|
| CSS düzeltmesi masaüstü/rapor düzenini bozar | Orta | Orta | 1440/1024/720 denetimi + yazdırma testi; değişiklikler dar ekran bloğunda |
| Hash rota mevcut bağlantı/çapalarla çakışır | Düşük | Orta | `#/` öneki; eski çapalar korunur; bilinmeyen rota Özet'e düşer |
| İkon seti paketi büyütür | Düşük | Düşük | Tek sprite/inline set; yalnız kullanılan ikonlar |
| İpucu popover'ı içeriği örter | Orta | Düşük | Küçük boyut, `Esc`, dışına dokunma, odak tuzağı yok |
| Kapsam kayması (her şeyi tek sürüme koyma) | Orta | Yüksek | Sürüm başına tek konu; kabul listesi dışına çıkılmaz |

**Geri alma:** Her sürüm bağımsız geri alınabilir. v2.536 yalnız CSS + ölçüm
değiştirir; veri göçü yok. v2.537 rota ekler, veri yazmaz. v2.538 görsel
kaynak değiştirir, davranış değiştirmez.

---

## 7. Karar gereken noktalar

1. **v2.536 başlasın mı?** Öneri: evet; diğer üç sürümün zemini.
2. **Mobil rapor (v2.539) şimdi mi, sonra mı?** Öneri: sonra; önce yerleşim.
3. **İkon yönü:** inline SVG mi, mevcut glifler mi? Öneri: SVG.
4. **Çevrimdışı/kalıcılık (v2.540) kapsama girsin mi?** Öneri: ayrı karar;
   adli kullanım için önemli ama bu planın dışında.

---

## 8. v2.536 ilk oturum görev listesi

1. `tools/ui-denetim.mjs`'e iç kırpma + alt menü örtüşmesi + 44 px + 16 px
   ölçümlerini ekle; beyaz listeyi tanımla.
2. Ölçümü çalıştır; M1–M3 ve varsa M8 **kırmızı** olsun. Ekran görüntülerini al.
3. CSS düzeltmelerini yap (`minmax(0,1fr)`, `min-width:0`, sarma, alt boşluk,
   `pointer: coarse`).
4. Ölçümü tekrar çalıştır; dört ölçüm de **0** olsun.
5. 360/390/414 öncesi–sonrası görüntüleri karşılaştır; 1440/1024/720 ve
   yazdırma denetimini koş.
6. `bash tools/test.sh` + `node tools/akis-akis-testi.mjs`; üç çıktı eşitliği.
7. Sürümü birlikte artır: `APP_VERSION`, `CHANGELOG.md`, `docs/YOL_HARITASI.md`,
   `index.html` beş `?v=`, `version.json`.
8. Push sonrası `git ls-remote`, Pages `built`, canlı `version.json` doğrula.

---

## 9. Beklenen kullanıcı etkisi

- **Telefonda:** İnceleme'de "Onayla" ve bölüm ekleme erişilebilir olur; Süreç
  ve Özet'te sağ taraf kesilmez; form alanına dokununca sayfa zıplamaz; alt
  menü daha rahat tıklanır.
- **Masaüstünde:** Görünür bir düzen değişikliği beklenmez; geri/ileri ve
  derin bağlantı v2.537 ile gelir.
- **Raporda:** v2.536–v2.538 metin ve çıktı değiştirmez. v2.539 yalnız önizleme
  sunumunu değiştirir.
