# AKİS — Depo Notları (ajanlar için)

Bu dosya AKİS deposunda çalışan ajanlar için **kısa ve güncel** bağlam sağlar.
Tarihsel oturum notlarının tamamı `docs/ARSIV/AGENTS_TAM_GECMISI.md` dosyasındadır.
Buraya yalnız **bugün geçerli** durum, değişmez kurallar ve dosya haritası yazılır.
Amaç: her konuşmaya taşınan bağlamı küçük tutmak.

## DURUM

| | |
|---|---|
| Sürüm | **v2.929** (`assets/app.js` → `APP_VERSION`); yayın bekliyor (canlı 2.928) |
| Testler | `bash tools/test.sh` → **5882 birim + 648 şema + 41 sekme + 35 bağlam + 42 gizlilik** + rapor/sürüm/duzen/tasarım yeşil; akış testi `node tools/akis-akis-testi.mjs` **558/558**; `ui-denetim --kati` ölçüm hücreleri 0; CSS ölü 0 |
| Git | `main` = `origin/main`; güvenli kopyalar `v2/2.715` … `v2/2.772`; `v2/2.808` … `v2/2.928`; **v2/2.928** = `e1f8209`; **v2/2.927** = `f357530`; **v2/2.926** = `06e77a7`; **v2/2.925** = `e55b01e`; **v2/2.924** = `15a309a`; **v2/2.923** = `88bf0cf`; **v2/2.922** = `631d741`; **v2/2.921** = `0dd1d72`; **v2/2.920** = `a6dc9a8`; **v2/2.919** = `5a9fd71`; **v2/2.900** = `c89e907` |
| Canlı | <https://azmisahin-gov.github.io/akis/> → `version.json` = **2.928**; canlı `APP_VERSION` = 2.928, SW `VERSION` = 2.928, `index.html` `?v=2.928`; konuşmacı önerisi/ölçüm ctx düzeltmesi (2026-12-26) |
| Açık konu | **Seçim kutuları kırpmaz (v2.929, tamam, yayın bekliyor):** bölüm düzenlemedeki “Bölüm kararı”/“Konuşmacı” seçimleri ve dinleme yardımcısı kırpılmaz (görünür yüzey `.sel-view` SARAR; şeffaf `<select>` tıklama/klavye/ekran okuyucuyu korur; `syncSelectView`). Dinleme yardımcısı etiketleri kısaltıldı, tam açıklama ipucunda. Birim 5882, akış 558/558. **Konuşmacı önerisi düzeltildi (v2.928, tamam, canlıda):** 5 ölçüm fonksiyonunda kalan tanımsız `ctx.close()` (“ctx is not defined”) konuşmacı tahmini/benzerlik/tutarlılık/perde/sessizlik ölçümünü düşürüyordu; kaldırıldı, bağlam decode yardımcısında kapanıyor. Gerçek Chromium + gerçek WavLM-SV modeliyle öneri üretildi (≈ S2 · 0.91). Birim 5874. **Boşluk dinlemesi tam sınırda (v2.927, tamam, canlıda):** Dinle boşluğun tamamını çalar ve tam sonunda durur (duvar saati değil ses konumu; 75 ms kesinti + kısa boşluk taşması giderildi); Bağlam ±1,2 sn, tam sınırda durur; ayrı Git kaldırıldı (Dinle/Bağlam gider + komşuyu seçer); gezinmede satır ortalanır. Akış 555/555, birim 5862. **Dalgada tek tık seçer (v2.926, tamam, canlıda):** dalgada banda tek tık konuma gider ve bölümü seçer (`segmentIndexForWavePick`, en kısa kapsayan); sınıra 14 px yakın tık sınırı sürükler, boşlukta seçim değişmez, sınır paneli açıkken bölüm sabit. Akış 551/551. **Dalgada bant kimliği (v2.925, tamam, canlıda):** bant sol/üst kenarı konuşmacı renginde (konuşmacı şeridiyle aynı palet), geniş bantta S1/S2, fareyle “Bölüm N · S2 · zaman” + bant çerçevesi; atanmamış bant nötr; iç içe bantta en kısa olan. `waveBandSpeakerIndex`/`speakerCodeOrRow`/`segmentIndexForWavePick`. **Oynatıcı anlık konumu (v2.924, tamam, canlıda):** oynatıcı süresi `00:12.340 / 03:20` (konum ms, toplam sade); canlı şerit de ms; `playTimeText` + `timecode(…, 'player')`; kayıt/metin/rapor değişmez. **İş yükü netliği (v2.923, tamam):** “Olası süre aralığı” + en hızlı/en yavaş gün; “Son 7 gün hızı” (bitmiş günler, bilgi); “Kalan iş (kayıt)” bölüm/aralık ayrımı; “Bugünkü hedefin dağıtımı (fiili iş değil)”. **Dosya kilidi (v2.922, tamam, canlıda):** Dosya işlemleri → “Dosyayı kilitle”; kilitliyken yazma KAYDEDİLMEZ ve dosya kilit anına döner (`persistNow` → `revertLockedCases`), Ctrl+Z kilidi/dosyayı değiştirmez; okuma/dinleme/rapor/paket çalışır; şifre değildir. **Üçüncü konuşmacı + geri alma güvenliği (v2.921, tamam, canlıda):** ikiden fazla konuşmacıda “E” seçim penceresi açar (üçüncü ses eklenir, rapor kilitlenmez); Ctrl+Z onayları götürecekse kaç onayın gideceğini söyler, Ctrl+Shift+Z geri almayı geri alır (oturum içi); konuşmacı kartında “Rol etiketi” (arka plan/çocuk/telefon). **Kapsam beyanı mesajı (v2.920, tamam):** beyan verildiyse net cümle; “aşağıdaki” kaldırıldı. **Model önerisi/fısıltı (v2.919, tamam):** WebGPU’da Large-v3-turbo önerilir (ölçülmedi); “Öneriyi uygula”; fısıltı profili yalnız istem. **Boşluk dinledim (v2.918, tamam):** her boşlukta Dinledim + Kalan/Tümü (tarayıcıda); toplu beyan gerçek kayıt. **Geri alma görünümü (v2.917, tamam):** Ctrl+Z sonrası bölüm/scroll/panel/odak korunur. **Panel kaydırması (v2.916, tamam):** Git sonrası kapsam paneli yerinde kalır. **Tam boşluk dinleme (v2.915, tamam):** Dinle boşluğun tamamını çalar (30 sn’ye kadar); Bağlam 1,2 sn komşularla. **Dinle/Bağlam (v2.914, tamam):** Dinle yalnız boşluk, Bağlam 1,2 sn komşularla; Git komşuyu seçer. **Boşluk komşuları (v2.913, tamam):** satırda önceki/sonraki bölüm; Dinle 1,2 sn bağlamlı; Git komşuyu seçer/kaydırır. **Kapsam paneli (v2.912, tamam):** “Bölüm ekle”/genişletme sonrası panel açık kalır, kaydırma korunur; `m.__coverageOpen`. **Boşluk akışı (v2.911, tamam):** “Bölüm ekle” konuşmacı atamaz, bölüme konumlanır; “Öncekine/Sonrakine ekle” onayı düşürür. **Sessizlik kapsamı (v2.910, tamam):** uyarı yalnız anlamlı metni olmayan/ortam sesi olmayan bölümde; rapor “konuşma yok” cümlesi yalnız karara bağlanmış metinsiz bölümleri sayar. **Kapsam beyanı (v2.909, tamam):** geçerli boşluk beyanı “Kapsam boşluğu” satırını kaldırır; imza değişirse geri gelir. **Metin etiketi denetimi (v2.908, tamam):** “Gözlem var, metin etiketi yok” satırında Geç → dosya bazında gizlenir, “(N bölüm) · Geri göster” ile döner; `akis.textTagsHidden` yalnız tarayıcıda. **Konuşmasız bölüm (v2.907, tamam):** yalnız ortam etiketli veya noSpeech bölüm konuşmacı istemez; rapor “—” yazar, olay Gözlem'de. **Geç kalıcı (v2.906, tamam):** sınır önerisi “Geç” dosya bazlı bu tarayıcıda hatırlanır; diyaloglarda “Gizlenen N · Geri göster”; veriye/rapora/pakete yazılmaz (`akis.boundaryDismissed`). **Durak yok açıklaması (v2.905, tamam):** “Durak bul” bölünemezse neden kalıcı yazılır (eşik, zorunlu değil, etiket kalır, Böl ve dinlet/Geç). **Sınır diyaloğu (v2.904, tamam):** öneriler ortada pencerede; rozet/çip/Sıradaki iş aynı yolu açar; Uygula sonrası liste tazelenir; çapa ekran dışındaysa panel görünür alana sıkıştırılır. **Panel konumu (v2.903, tamam):** sınır önerisi ve kapsama paneli görünür alana konur (alt → üst → tam alan, %45 yükseklik, iç kaydırma); “Boşlukları dinledim” düğmesi erişilir. **Sıradaki iş / Kontrol çekmecesi (v2.902, tamam):** toplu düğmeler eylem anahtarıyla çalışır ve liste yerinde tazelenir; “Git” her ekrandan hedef kaydı/bölümü açar; Rapor Kontrol çekmecesi görünüm değişince kapanır (görünmez perde tıklamayı kesmez); kayıt değişince durum çubuğu tazelenir; liste kayıt adını söyler; kapsam boşluğu toplam süreyle ve karar bekleyenlerden sonra gelir; iç içe bölüm metni korunur. **Yerel yardımcı / Jan (v2.901, tamam):** hazır adres `Jan · 1337`; sunucu hata gövdesi (hex, JSON `error.message`, aktarımın `Body:` içeriği) okunur nedene çevriliyor; model adı `/v1/models` listesiyle karşılaştırılıp yakın yazım farkı düzeltiliyor (`serverErrorDetail`, `matchAssistantModel`, `assistantServerErrorText`). Bilinen sınır: Jan `/props` ve `ctx_len` bildirmediği için bağlam elle girilir. **Kayıt sağlığı (v2.899, tamam):** son kayıt zamanı/süresi/boyutu (ipucu + Ayarlar → Depolama), 500 ms yavaş kayıt uyarısı, 2 MB üstünde 900 ms yazma aralığı, 30 sn'de bir boyut ölçümü; `akis.saveHealth` şema dışı. **Onay yolu (v2.900, tamam):** 900 bölümlü kayıtta tek onay 2.252 ms → 249 ms; `looksLikeGarbage`/`hasMeaningfulTranscript`/`isHallucination` metne bağlı 4000 girdilik önbellekle sarıldı (`*Raw` ham gövdeler). Kalan küçük maliyet: `renderSegDetail` ~43 ms. **Çoklu sekme veri kaybı (v2.898, tamam):** yazma hakkı geri gelir (release + ping/timeout + bfcache resume), hak yokken kapatılamayan şerit, `#saveState:not(.danger)`, `persistNow` sessiz dönmez; saf `assets/tab-guard.js`, test `tools/sekme-hakki-testi.mjs` (41). **Özet atölyesi (v2.879–v2.897):** **v2.897:** “Kabul et ve oku” (taslak + üst çubuk hazırları toplu kabul) ve rapor kâğıdı gibi okuma yüzeyi; rapora/.akis’e yazmaz. **v2.896:** önerilen kapsam (dosya geneli kişi etiketi açık, kayıt içi etiket kapalı, eşleştirme açık); etiket çakışma uyarısı; dosya özeti K atfı yalnız kaynağıyla; okuma notunda onaylı/bekleyen sayısı ve yinelenen atıf temizliği. **v2.895:** okuma görünümü (çalışma notu): dosya geneli + kabul edilmiş kayıt özetleri; “RAPORA GİRMEZ” damgası; yazdır/kopyala; rapora/.akis’e yazmaz. **v2.894:** toplu doğrulama/uyarı işaretleme; dosya özetinde atıf etiketleri sayı uyarısı üretmez; dosya özeti başlık ayrımı. **v2.893:** taslak sayfası düzenli (numaralı madde kartları, doğrulama ilerleme çubuğu, kabul ipucu, pasif kabul); dosya özeti mod seçici araç çubuğunda, sol “Kabul edilmiş kayıtlar”, sağ “Dosya özeti kaynağı”, altın kenarlı ayrı sayfa; mobil tek sütun. **v2.892:** çalışma/eğitim bağlamı ayrımı; Ollama `/api/ps`; özet başlarken otomatik tazeleme; %10 güvenli pay; eğitim bağlamında uyarı. **v2.891:** “Bağlamı algıla” (llama.cpp `/props`, Ollama `/api/show`); token tahmini ~2 karakter/token; bağlam bilinince tek istek kararı token sığmasına göre; “Tek istekte gönder” varsayılan açık; “Eksiksiz” 8–30 madde. **v2.890:** özet boyutu (Kısa/Dengeli/Eksiksiz) seçilir; sistem istemi sayıyı kapsamdan alır; dosya özeti de “Gönderilecek metni göster” taşır (kabul edilmiş kayıtlar + K atfı + kişi anahtarı); bağlam penceresi taşma uyarısı ve parçalı gönderim; kimlik uyarısı; API anahtarı isteğe bağlı saklanır (varsayılan kapalı). **v2.889:** kayıt ve dosya özeti ayrı modlarda; dosya özeti kayıt altından kaldırıldı; mod seçicide kabul edilmiş kayıt sayısı; gönderilecek istem taslağın altında. **v2.888:** özet kapsamı sağdan açılan “Kapsam” çekmecesinde; açmak sayfayı itmez, taslak/kaynak yerinde kalır; ×/Esc/dışarı tıklama kapatır. **v2.887:** atölye rapor içindeki popup’tan çıktı; sol menüde kendi sayfası (`#/atolye`, “Atölye”); rapor ekranındaki 🧪 kaldırıldı; sayfa kendi içinde kayar, alt kırpılmaz; taslak yine rapora girmez. **v2.886:** canlı süre/parça/karakter ve yanıt sonrası token/bağlam ölçümü; **v2.885:** istek zaman aşımı (varsayılan 120 sn) ve gruplu atıf temizliği; **v2.884:** tek istek sınırı ayarlanır (4k–200k; varsayılan 24k), manuel kullanımda kayıt başına yeni sohbet; **v2.883:** konuşmacı/kişi etiketi ayrı, eşleştirme/onay durumu/iç içe satır, “Tüm alanları aç”, gönderilecek tam istemi göster/kopyala, tek istekte gönder; **v2.882:** isteğe bağlı kapsam paneli, kişi bağlamı, sayı/ad ve hukuki/kişi iddiası uyarısı, tazelik kapısı, güvenli eylemler, model adı gizli; taslak version 2 kalıcılığa hazır (henüz oturumluk, rapor dışı); **panoya kopyalama Gizli kopya moduna uyar (v2.881);** **önceki küçük model uyumu (v2.877–v2.878):** atıf artığı temizlenir; model atıf vermezse “otomatik”/“parça” atfı; numaralı liste ve [B12]/(B12)/B12/Bölüm 12/[12] okunur; başarısız taslakta ham yanıt görünür. **Önceki:** deneysel özet (v2.876), sınırı sessizliğe oturt (v2.875), sınır çalışma modu (v2.874), gizlilik (v2.868–v2.873) tamam. **Kalan ayrı konular:** (1) düzenlenebilir yüzeylerde ekran maskeleme; (2) v2.825–2.827 Large model canlı doğrulaması (bu ortamda yapılamaz); (3) bellek tepe noktası ölçümü; (4) ASR boşaltma; (5) dengesiz tırnak/tam çözümlemede sessiz kısaltma; (6) deneysel özetin rapora terfi kararı — değerlendirme: `docs/OZET_ATOLYESI_DEGERLENDIRME.md`; öneri: ayrı “ÖZET” bölümü yok, Gerekçeli Sonuç/opsiyonel parça; atölye bugün rapora hazır değil. |

## Hızlı doğrulama (her oturum başı)

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
git log --oneline -3; git status --short
curl -s https://azmisahin-gov.github.io/akis/version.json
```

## Repo haritası

| Yol | Ne |
|---|---|
| `index.html` | Tek sayfa iskeleti (modül `app.js`; `?v=` sürümlü) |
| `assets/app.js` | Uygulama mantığı (durum, çözümleme, rapor üretimi) |
| `assets/privacy.js` | Paylaşım gizliliği: deterministik takma ad, telefon/TCKN/IBAN/e-posta maskeleme (DOM yok) |
| `assets/views.js` | Görünüm kaydı: ray etiketi/ikon/sıra/grup, sayfa başlığı (DOM yok) |
| `assets/icons.js` | Tek kaynaklı inline SVG ikon seti (ray/araç/eylem) |
| `service-worker.js` · `manifest.json` | PWA/çevrimdışı kabuk; SW sürümü `APP_VERSION` ile artar |
| `assets/commands.js` | Komut kaydı: eylem kimliği/etiket/kısayol/DOM hedefi (DOM yok) |
| `assets/local-assistant.js` | Yerel yardımcı: sağlayıcı/adres doğrulama, istek/yanıt üretimi (DOM yok) |
| `assets/assistant-tasks.js` | Yardımcı görev kaydı: amaç, sınır, istem, sayı/özel ad koruması (DOM yok) |
| `assets/help-content.js` | Yardım penceresi metni; yalnız **güncel** davranış (tarihçe arşivde) |
| `assets/context-menu.js` | Bağlam menüsü kararı (saf): hangi hedefte AKİS menüsü, hangi hedefte tarayıcı menüsü (DOM yok) |
| `assets/schema.js` | Saf şema/normalize/merge; DOM yok; test aynı dosyayı kullanır |
| `assets/report-model.js` | Saf rapor modeli (sıra/numara/revizyon karşılaştırma) |
| `assets/tokens.css` · `app.css` · `shell.css` · `reading-layer.css` | Tema/kabuk/okuma katmanı (yükleme sırası önemli) |
| `templates/BOS.udf` | UDF üretiminin temeli (ikili dosya) |
| `sample_data/` | Kurgusal test verisi + demo `.akis` |
| `docs/` | Güncel planlar, standartlar, mimari; tarihsel arşiv `docs/ARSIV/` (yeni oturumda okunmaz) |
| `tools/` | `test.sh` + `*.mjs` testleri (`baglam-menusu-testi.mjs` dâhil); UI ölçümü `tools/ui-denetim.mjs` (+ taban), performans `tools/performans-testi.mjs`, CSS borcu `tools/css-borcu.mjs` |
| `.agents/skills/` · `.openhands/microagents/repo.md` | Agent 2 ve OpenHands uyumlu, konuya göre yüklenen proje becerileri; eski V0 repo ajanı için kısa uyumluluk köprüsü |

## Değişmez ürün kuralları

- Python/Node **ürün çalışma zamanı değildir**; uygulama tarayıcıda çalışır (GitHub Pages, `main` kökü).
- **Rapor bilirkişi adına yazılır.** Çıktıda uygulama adı/sürümü geçmez.
- **Üç çıktı (HTML/DOCX/UDF) aynı metni** üretir (`rapor-tutarlilik-testi`).
- **Rapor tek gövdedir:** rapor içi ek katmanı yoktur; ayrı belge ekleri üst yazıdadır (EK-1 rapor, EK-2…).
- **Ölçülmeyen değer yazılmaz**; ölçüm yoksa satır yok, boş alan "—" ile uydurulmaz.
- **E-imza üretilmez, UYAP'a gönderim yapılmaz.** UYAP alındısı/imzalı UDF beyandır.
- **Orijinal ses değiştirilmez.** Kontrol edilmeyen deşifre onaylı gösterilmez.
- **Ağır ML işleri** (kaynak ayrıştırma, konuşmacı kimlik tespiti, montaj tespiti) yapılmış gibi gösterilmez.
- **Mevzuat atfı doğrulanmadan** rapora yazılmaz; uygulama uydurma künye üretmez.
- **Kırpma yasak:** sığmayan öğe sarar; `overflow:hidden` ile sessiz kesme olmaz.
- **Zaman çakışması çıktıyı kilitler:** aynı konuşmacının gerçek zaman çakışması (bilinçli üst üste konuşma hariç) giderilmeden rapor yazdırılamaz, EK-1/tam/birleşik rapor ve belge ZIP’i üretilemez; uyarı hangi kayıt/bölüm olduğunu söyler ve oraya götürür.
- **Sessiz hata yasak:** yazma/silme/aktarma başarısızsa kullanıcı görür (`role=alert`) ve ne yapacağını bilir.
- **Kök dizin = yayın:** köke rapor/medya koymayın; çıktılar `.gitignore`'da.

## Değişmez teknik kurallar

- **Tek kaynak:** bölüm/ek tanımı, numara, TOC, tablo sütunları, rapor metinleri tek yerden gelir.
- **Kod ≠ etiket:** durum/rol/cinsiyet/ortam kodları ASCII sabit; Türkçe metin `*_LABEL`den türetilir. Karşılaştırma **kodla** yapılır.
- **Bölüm anahtarları anlamlıdır** (`assignment`, `findings`…); eski `s1…s6`/`kapak`/`toc` alias ile okunur.
- **Kimlik:** dosya/kayıt/bölüm/soru/konuşmacı `id` taşır. **Referans id ile** kurulur (`segment.speakerId`, `question.evidence[].segmentId`); ad/indeks ile değil.
- **Kullanıcının yazdığı her şey dosya verisidir:** yeni alan eklerken `isEmptyCase` + normalize + çıktı birlikte güncellenir.
- **Düz alan ↔ iç içe alan** yazımı `CASE_MIRROR` ile eşlenir; yoksa yazma sessizce kaybolur.
- **Bölüm alanı değişikliği `input` olayıyla** işlenir (sentetik testte `input` da gönder).
- **`scrollIntoView` genel olarak kullanılmaz** (üst kapları kaydırır); kaydırma mutlak hesaplanır. İki bilinçli istisna: dar ekranda (≤900 px) bölüm detayına getirme (`revealSegDetail`) ve `block:'nearest'` ile kapsama/konuşmacı paneli. Yeni kullanım eklenmez.
- **Modül importları sürümlüdür:** `./schema.js?v=${APP_VERSION}`; yeni modülde aynı desen.
- **Rapor kâğıdı `contentEditable` değildir;** düzenleme model alanlarını yazan panelde olur (üç çıktı eşitliği).
- **Yeni sekme/panel:** yükseklik dayatmayın; kırpmayı `scrollHeight > clientHeight` ile ölçün.
- **Ölçüm şemaları sürümlenir** (`LEVELS_SCHEMA`, `SILENCE_SCHEMA`…); eski kayıt atılır, yeniden ölçülür.
- **Gömülü metadata okuyucusu sürümlenir** (`EMBEDDED_READER`); okuyucu iyileşince `embedded.reader` eski kayıtlar bir kez yeniden okunur.
- **Beyan ≠ etiket:** `origin.recordingAt/recordingDevice` kullanıcı beyanıdır; `origin.embedded` dosya etiketidir. Etiket beyana **otomatik yazılmaz**.
- **Sürükle-bırak tek yol değildir:** düğme/menü/klavye yedeği korunur.
- **Yazarken ağır iş tuş yolunda yapılmaz:** özet/satır tazelemesi 200–250 ms geciktirilir, kaydırma kare başına işlenir; metin alanı anında tepki verir (`tools/performans-testi.mjs`).
- **Ölü CSS kanıtla silinir:** `tools/css-borcu.mjs`; çözümleme haritası ve 24 ekran görüntüsü aynı olmadan silme yok.

## v3 veri şeması (özet)

v3 veri şeması `assets/schema.js` içindedir; tarayıcıya bağımlı değildir.
- **Kimlik:** her varlık `id` taşır. **Referans id ile** kurulur; indeks/ad ile bağlanmaz.
- **Kod ≠ etiket:** kodlar ASCII (`pending`, `approved`, `inaudible`, `relisten`…); etiket `STATUS_LABEL`/`REVIEW_LABEL`den gelir.
- **Kalıcı ≠ geçici:** `uiTab`, `activeSeg`, `progress`, `playbackRate` oturumluktur; şemaya yazılmaz.
- **Delil günlüğü** yalnız `logEvent()`/`logEntry()` ile yazılır (hash zinciri).
- **Genişletme:** bilinmeyen alan korunur; `normalizeCase()` eksik alanı tamamlar.

## Çalışma disiplini

1. **Tek konu, tek sürüm.** Konu bitmeden ikincisine geçilmez.
2. **Önce kıran test, sonra düzeltme.** Test, düzeltme yokken KALMALI.
3. **Ölç, tahmin etme.** DOM/IndexedDB/gerçek ses davranışı gerçek Chromium'da tıklanır.
4. **Sürümü birlikte artır:** `APP_VERSION` + `CHANGELOG.md` başlığı + `docs/YOL_HARITASI.md` + `index.html` altı `?v=` (beş CSS + app.js) + `version.json`.
5. **Push doğrulanmadan iş bitmiş sayılmaz:** `git ls-remote` + Pages `built` + canlı `version.json`.
6. Commit mesajları **Türkçe**.
7. **Kullanıcıya ne kazandığını/kaybettiğini yaz** (CHANGELOG "KULLANICI NE GÖRECEK" + yardım ekranı + gerekirse sürüm notu).

## Sürüm şeması

Biçim `MAJOR.MINOR`. **Güncel sürüm: v2.929.**

Tek kaynak `assets/app.js` → `APP_VERSION`. Arayüz etiketi oradan yazılır.
Her güncellemede dört yer birlikte: `APP_VERSION`, `CHANGELOG.md` yeni `## vX.Y`,
`docs/YOL_HARITASI.md`, `index.html` `?v=` parametreleri (+ `version.json`).

## Belge hijyeni (ÖNEMLİ)

- **`AGENTS.md` append-only günlük DEĞİLDİR.** Yeni oturum notlarını buraya eklemeyin; bu dosya kısa kalmalıdır (hedef: < 300 satır).
- Oturum geçmişi/ayrıntı `docs/ARSIV/AGENTS_TAM_GECMISI.md` dosyasına yazılır.
- `CHANGELOG.md` ve `docs/YOL_HARITASI.md` yalnız **son ~40 sürümü** tutar; eskiler `docs/ARSIV/` altındadır.
- Uygulama içi `VERSION_NOTICES` de **son 40 sürüm + kritik v2.87** ile sınırlıdır; eskiler `docs/ARSIV/SURUM_NOTLARI_ARSIV.md` içindedir.
- Bu kural, ajan bağlamının (her konuşmaya giren metin) şişmesini önler.

## Ayrıntı nerede?

| Konu | Belge |
|---|---|
| Tüm tarihsel oturum notları / eski kurallar | `docs/ARSIV/AGENTS_TAM_GECMISI.md` |
| Sürüm geçmişi (tam) | `CHANGELOG.md` + `docs/ARSIV/CHANGELOG_ARSIV.md` |
| Yol haritası (tam) | `docs/YOL_HARITASI.md` + `docs/ARSIV/YOL_HARITASI_ARSIV.md` |
| Özellik envanteri | `docs/OZELLIKLER.md` |
| Mimari | `docs/MIMARI.md` |
| Rapor metinleri envanteri | `docs/METIN_ENVANTERI.md` |
| Rapor anlaşılabilirliği / ses gömme araştırması | `docs/ARASTIRMA_RAPOR_ANLASILABILIRLIK.md` |
| Çalışma standartları | `docs/STANDARTLAR.md` |
| Alan sistemi | `docs/ALAN_SISTEMI.md` |
| Bilirkişilik çerçevesi | `docs/BILIRKISILIK_CERCEVESI.md` |
| Bakanlık 32 ilke uyum matrisi | `docs/BAKANLIK_UYUM_MATRISI.md` |
| Tarihsel planlar (okunmaz) | `docs/ARSIV/OKUBENI.md` |
| Gelecek planı | `docs/GELECEK_PLANI.md` |
| **Uygulama sırası planı (S1→S2→V1→S3→S4; sürüm/kapı/karar)** | `docs/UYGULAMA_SIRASI_PLANI.md` |
| Yerel metin yardımcısı planı (Ollama/llama.cpp/LM Studio; tarayıcı içi pilot) | `docs/YEREL_METIN_YARDIMCISI_PLANI.md` |
| **Genel yardımcı planı (her yerde kullanım, görev kaydı, aşamalar)** | `docs/YEREL_YARDIMCI_GENEL_PLANI.md` |
| Deşifre gösterim standardı planı (yarım kelime, tekrar, kendini düzeltme) | `docs/DESIFRE_GOSTERIM_STANDARDI_PLANI.md` |
| Görsel/video bağlam planı | `docs/GORSEL_VIDEO_DELIL_PLANI.md` |
| Kalan işler listesi | `docs/KALAN_ISLER.md` |
| Rapor bölümleri iyileştirme planı (v2.426+) | `docs/RAPOR_BOLUMLERI_PLANI.md` |
| Web UI sağlamlaştırma planı (Tauri ertelendi) | `docs/SAYFA_DUZENI_PLANI.md` |
| UI denetimi / bulgular | `docs/UI_DENETIMI.md` |
| Rapor bölümleri analizi, öncelik ve kararlar | `docs/RAPOR_BOLUM_ANALIZI.md` |
| Rapor ekranı değerlendirmesi ve sadeleştirme planı (v2.618+) | `docs/RAPOR_EKRANI_DEGERLENDIRME.md` |
| **Özet atölyesi değerlendirmesi (rapora terfi, kişi politikası, hukuki çerçeve)** | `docs/OZET_ATOLYESI_DEGERLENDIRME.md` |
| **Agent 2 devir kaydı** | `docs/AGENT_2_DEVIR.md` — yetenek/sınır, OpenHands uyumluluğu ve v2.546 başlangıç noktası |
| **Devir notu (yeni oturum ilk talimatı)** | `docs/DEVIR_NOTU.md` |
| **Edinim (native edinme aracı)** | [azmisahin-gov/edinim](https://github.com/azmisahin-gov/edinim) · v0.2.2 · devir: `docs/DEVIR_NOTU.md` |
| **Yerel ajan ortamı (Agent Canvas + DeepSeek)** | `docs/YEREL_KURULUM.md` |
