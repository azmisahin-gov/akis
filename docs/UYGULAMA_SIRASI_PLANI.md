# Uygulama Sırası Planı — v2.753 sonrası

> **Durum:** S1 (v2.739), S2 (v2.740), S3 (v2.741 + v2.742) ve S4 (v2.743 + v2.744) uygulandı ve yayınlandı; V1 kullanıcı kararıyla atlandı; genel yardımcı çekirdeği v2.745'te, yardımcı giriş yolları v2.746'da, Llama Windows 9931 adresi v2.747'de, rapor görevleri v2.748'de, soru cevabı v2.749'da, uzun metin desteği v2.750'de, seçmeli özet v2.751'de, E kalanları v2.752'de, RAPOR ÖZETİ v2.753'te yapıldı; sıra V1 gerçek cihaz/kullanıcı kararı. Bu belge uygulama davranışını değiştirmez. Sıradaki
> sürümlerin **sırasını, kapsamını, bağımlılığını ve kabul kapısını** tek yerde
> tutar. Ürün envanteri [`KALAN_ISLER.md`](KALAN_ISLER.md), uzun vadeli
> seçenekler [`GELECEK_PLANI.md`](GELECEK_PLANI.md), konu ayrıntıları kendi
> plan dosyalarındadır.

## 0. Kısa cevap

**Sıra:** S1 kelime eylemleri + düzenleme odağı (**v2.739’da tamamlandı**) → S2 deşifre gösterim standardı (**v2.740’ta tamamlandı**)
→ V1 saha doğrulama penceresi → S3 yerel yardımcı ayar/bağlantı → S4 seçili
metin önerisi → S5 tarayıcı pilotu **yalnız koşullu**.

Gerekçe: S1 ve S2 kullanıcıya doğrudan görünen, rapor/ses verisini bozmayan
küçük işlerdir. V1, bu iki değişiklikten sonra gerçek cihaz ve gerçek UYAP
görünümünü doğrular. S3/S4 yerel yardımcı zinciridir; metin göndermeden başlar
ve ancak S2 standardı oturunca anlamlı olur. S5'in önceki ölçümü olumsuzdur;
yeni model/donanım kanıtı olmadan yeniden açılmaz.

## 1. Yürütme kuralları

1. **Tek sürüm = tek konu.** S1 bitmeden S2'ye, S2 bitmeden S3'e geçilmez.
2. **Önce kıran test.** Test, düzeltme yokken KALMALI; sonra kod yazılır.
3. **Sürüm numarası işe başlarken atanır.** Bu belgede numara rezerve edilmez.
   Bugün sıradaki boş sürüm v2.739'dur; her yeni sürümde `APP_VERSION`,
   `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `index.html` altı `?v=`,
   `version.json`, `AGENTS.md` ve `docs/DEVIR_NOTU.md` birlikte güncellenir.
4. **Davranış değişmiyorsa sürüm artmaz.** Yalnız belge/plan değişikliği ürün
   sürümü üretmez.
5. **Doğrulama ile sürüm ayrıdır.** Gerçek cihaz, gerçek UYAP ve 30 dk ASR
   doğrulaması sürüm numarası tüketmez; bulgu üretir. Bulgunun kodu düzeltmesi
   ayrı sürüm olur.
6. **Rapor metni/üç çıktı etkileniyorsa** `rapor-tutarlilik-testi` zorunludur.
   Şema etkileniyorsa `sema-testi` ve normalize/merge birlikte güncellenir.
7. **Sessiz hata yasak.** Her eylem başarısızsa kullanıcı nedeni ve sonraki
   adımı görür.
8. **Gerçek vaka verisi buluta gönderilmez.** Yerel yardımcı yalnız
   `localhost`/özel ağa bağlanır; varsayılan kapalıdır.

## 2. Başlangıç durumu (v2.738)

| | |
|---|---|
| Sürüm | **v2.738** (`assets/app.js` → `APP_VERSION`) |
| Test | `bash tools/test.sh` → 4579 birim + 612 şema yeşil; akış 297/297; `ui-denetim --kati` 96 hücre 0 |
| Git | `main` = `origin/main`; son commit `11f680b` |
| Canlı | <https://azmisahin-gov.github.io/akis/> → `version.json` = 2.738 |
| İnceleme ekranı | Kelime tıklama/dinletme/A–B (v2.731), klavye modları (v2.702), dinleme modu (v2.733), oynatmanın metin odağını bırakması + F8 (v2.738) hazır |
| Açık P0 | Gerçek cihaz (iPhone/Android), gerçek UYAP Editör/EK-N, 30 dk gerçek ASR, gerçek delil paketi uçtan uca |

## 3. Sıra özeti

| # | İş | Tür | Sürüm | Ön koşul | Neden burada |
|---|---|---|---|---|---|
| **S1** | Kelime eylemleri + düzenleme odağı | Kod, UI | **v2.739 yapıldı** | — | Rapor/şema değiştirmez; S2 ve S4'ün kelime/menü altyapısını kurar |
| **S2** | Deşifre gösterim standardı | Kod, rapor | **v2.740 yapıldı** | S1 (hızlı ekleme düğmeleri) | Rapor anahtarını değiştirdi; UYAP doğrulamasından ve LLM önerisinden önce oturdu |
| **V1** | Saha doğrulama penceresi | Doğrulama | **atlandı** | S1 + S2 | Kullanıcı kararıyla daha sonraya bırakıldı |
| **S3** | Yerel yardımcı ayar + bağlantı testi | Kod | **v2.741 + v2.742 yapıldı** | V1 atlandı | Metin göndermez; hazır adresler + model otomatik doldurma |
| **S4** | Seçili metin önerisi + diff + kabul/ret | Kod | **v2.743 + v2.744 yapıldı** | S2 + S3 | Otomatik token retry; delil günlüğüne AI kaydı yok |
| **G1** | Genel yardımcı çekirdeği (görev kaydı + ortak pencere) | Kod | **v2.745 yapıldı** | S4 | Deşifre akışı çekirdeğe taşındı; rapor görevlerinin ön koşulu |
| **G1b** | Yardımcı giriş yolları: kelime menüsü, bölüm ⋮, Ctrl+Shift+Y | Kod | **v2.746 yapıldı** | G1 | Keşfedilebilirlik + hızlı erişim |
| **G1c** | Llama Windows 9931 hazır adresi | Kod | **v2.747 yapıldı** | — | Doğrulanmış yerel sunucu |
| **G2** | Rapor görevleri: yöntem/sınırlılık/sonuç | Kod | **v2.748 yapıldı** | G1 | İlk genel kullanım |
| **G3** | Soru cevabı + uyarı incelemesi | Kod | **v2.749 yapıldı** | G2 | Dayanaklı cevap + güvenli onay |
| **G3b** | Uzun metin desteği (parçalama) | Kod | **v2.750 yapıldı** | G3 | 4000+ metin |
| **G4** | Terim tutarlılığı (Aa) + seçmeli özet | Kod | **v2.751 yapıldı** | G2 | Deterministik; model yok |
| **G5** | E kalanları: komut paleti, mobil alt sayfa, ölçüm | Kod | **v2.752 yapıldı** | — | Tamamlandı |
| **G6** | RAPOR ÖZETİ (sayı/durum/yönlendirme) | Kod | **v2.753 yapıldı** | — | Metin tekrarı yok |
| **S5** | Tarayıcı içi küçük model pilotu | Koşullu | Planlanmadı | Yeni model/donanım kanıtı | Önceki 0,5–1,5B ölçümü olumsuz; aynı deneme tekrarlanmaz |
| **K1** | Karar bekleyen ürün işleri | Karar | — | Kullanıcı | S1–S4'ü bloke etmez; karar verilince ayrı sürüm olur |

> **Numara kayması normaldir.** Araya acil bir düzeltme girerse S1/S2 numaraları
> kayar; plan numaraya değil sıraya bağlıdır. Her sürüm başlarken numara
> doğrulanır ve `APP_VERSION` ile birlikte yazılır.

## 4. S1 — Kelime eylemleri + düzenleme odağı

> **Durum (2026-12-14): v2.739’da uygulandı ve yayınlandı.** Aşağıdaki kapsam
> ve kabul ölçütleri kayıt içindir; sıradaki iş S2’dir.

### Amaç

Deşifre listesindeki bir kelimeyi **tek yerden** yönetmek: dinlet, A–B döngüsü,
zamanı kopyala, etiket ekle, not ekle. Metin düzenlerken kelimeye dokunmak
imleci ve yazılan metni kaybettirmemeli.

### Bugünkü durum

- Kelime spanları `.seg-word` olarak çizilir; tek tık konumlanır, çift tık
  kelimeyi dinletir, Alt+tık A–B döngüsü kurar (v2.731).
- Alt+←/→ kelime gezinmesi, Alt+Enter kelimeyi dinletme vardır.
- Sağ tık satır menüsünü açar; **kelimeye özel menü yoktur**.
- Metin alanı odağı oynatma başlarken bırakılır (v2.738); F8 güvenli
  oynat/durdur sağlar. Düzenleme sırasında kelimeye tıklama imleci korumaz.
- Hızlı etiket `insertTagAt()` ile imleç konumuna eklenir; çalışma notu
  (`notebook`) bölüme kimlikle bağlanır.

### Kapsam

1. **Kelime eylem menüsü (tek kaynak).** `assets/commands.js` içinde DOM'suz
   `WORD_ACTIONS` tanımı: `id`, `label`, `hint`, `needsTime`. Menü bu listeden
   üretilir; etiket kopyalanmaz.
2. **Açma yolları.** Masaüstünde sağ tık (`contextmenu`), dokunmatikte 500 ms
   uzun basma. İkisi de aynı menüyü açar; aynı kelime için çift açılma olmaz.
3. **Eylemler.**
   - `word.play` — kelimeyi kısa pencereyle dinlet (`playWordWindow`).
   - `word.loop` — kelime çevresinde A–B döngüsü (`handleWordClick` loop yolu).
   - `word.copyTime` — kelimenin başlangıç zamanını panoya kopyala; yaklaşık
     zamanda “≈” bilgisini koru. Panoya yazılamazsa kullanıcıya söyle.
   - `word.tag` — imleci kelimenin sonuna koyup mevcut hızlı etiket menüsünü
     açar; yeni etiket modeli yok.
   - `word.note` — çalışma notu çekmecesini açar, bölüm bağlantısı işaretli
     gelir; yeni not alanı/şeması yok.
4. **Uzun basma davranışı.** `pointerdown` ile 500 ms sayılır; 8 px'den fazla
   hareket, kaydırma, `pointercancel` veya `pointerup` iptal eder. Kaydırmayı
   engellememek için `pointerdown` varsayılanı iptal edilmez. Menü açıldıysa
   ardından gelen tıklama yutulur; kelime yanlışlıkla çalınmaz.
5. **Erişilebilirlik.** `role="menu"`, maddelerde `role="menuitem"`, ilk
   maddeye odak, Esc kapatır, dışarı tıklama kapatır, menü viewport içinde
   kalır (`clampSegMenuPosition` yeniden kullanılır). Klavye ile de açılabilir
   (Shift+F10 veya Menü tuşu).
6. **Düzenleme odağı.** Aynı bölümün metin alanı odaktayken kelimeye
   tıklamak/seçmek imleci kaybettirmez: `mousedown` varsayılanı yalnız bu
   durumda iptal edilir, işlem sonunda imleç geri yüklenir. Metin alanı
   odaktayken küçük “Düzenleme” durumu görünür; oynatma yine odağı bırakır
   (v2.738). Esc metinden çıkıp etkin satıra döner (mevcut davranış korunur).

### Kapsam dışı

- Otomatik kelime tamamlama/tahmin yok.
- Yeni şema alanı yok; rapor metni ve üç çıktı değişmez.
- Mobil klavye/dokunma düzeni yeniden tasarlanmaz; yalnız menü ve odak.
- Toplu kelime işlemi, kelime silme/değiştirme yok.

### Karar noktaları

| # | Karar | Öneri |
|---|---|---|
| S1-D1 | Menüde hangi eylemler? | Yukarıdaki beş eylem; “sil/değiştir” yok |
| S1-D2 | “Not ekle” ne yapsın? | Mevcut not çekmecesi + bölüm bağlantısı; yeni not modeli yok |
| S1-D3 | “Etiket ekle” nasıl çalışsın? | İmleç kelime sonuna gelir, mevcut hızlı etiket menüsü açılır |
| S1-D4 | Uzun basma süresi | 500 ms; hareket eşiği 8 px |

### Test kapısı

- **Birim:** `WORD_ACTIONS` kimlikleri benzersiz, her maddede etiket var;
  uzun basma karar yardımcısı (süre/hareket/iptal) saf test edilir; zaman
  kopyalama biçimi test edilir.
- **Akış (gerçek Chromium):** sağ tık menüsü açılır; beş eylem görünür;
  “zamanı kopyala” panoya beklenen değeri yazar; “etiket ekle” metne kelime
  sonunda etiket ekler ve geri alınır; “not ekle” çekmeceyi bölüm bağlantısıyla
  açar; Esc ve dışarı tıklama kapatır.
- **Odak:** metin alanında imleç varken kelimeye tıklama imleci korur; oynatma
  odağı bırakır; F8 metinden oynatır.
- **UI:** 1440/1024/720/414/390/360; menü taşmaz, dokunma hedefleri 44 px,
  `ui-denetim --kati` 0.
- **Regresyon:** v2.731 kelime tıklama/çift tık/Alt+tık ve Alt+Enter testleri
  aynen geçer; rapor ve şema testleri değişmez.

### Kabul ölçütü

- Sağ tık ve uzun basma **aynı** menüyü açar; iki ayrı kod yolu yok.
- Beş eylem de çalışır; başarısızlık sessiz kalmaz.
- Düzenleme sırasında kelime işlemi imleci/metni kaybettirmez.
- Rapor metni, üç çıktı, şema ve ölçüm değişmez.
- Tüm kapılar yeşil; sürüm zinciri ve canlı `version.json` doğrulanır.

### Risk ve geri dönüş

- **Risk:** Uzun basma kaydırmayı kilitler. Önlem: varsayılanı iptal etmeyen
  pointer dinleyicisi + gerçek dokunmatik ölçüm.
- **Risk:** Menü dar ekranda taşar. Önlem: gerçek boyut ölçülüp clamp.
- **Geri dönüş:** Yeni menü ve dinleyiciler tek bayrak/tek modül arkasında
  tutulur; sorun çıkarsa menü kapatılır, mevcut tıklama/klavye yolları kalır.

## 5. S2 — Deşifre gösterim standardı

> **Durum (2026-12-14): v2.740’ta uygulandı ve yayınlandı.** Aşağıdaki kapsam
> ve kabul ölçütleri kayıt içindir; sıradaki iş V1’dir.

Ayrıntı: [`DESIFRE_GOSTERIM_STANDARDI_PLANI.md`](DESIFRE_GOSTERIM_STANDARDI_PLANI.md).

### Amaç

Yarım kelime (`çu-`, `çuuğ-`), durak (`…`), tekrar (`ben, ben`) ve kendini
düzeltme (`şey, kıyafeti`) için tek yazım kuralı; rapor “Deşifre gösterim
anahtarı” üç çıktıda aynı.

### Bugünkü durum

- `[kesik]`, `[anlaşılmaz]`, `[duyulmuyor]` gibi etiketler var.
- `notationKey` üç tablo üretir: konuşmacı kodları, metin işaretleri
  (`QUICK_TAG_DEFS`), gözlem işaretleri (`OBS_DEFS`).
- Kelime düzeyinde yarım kalma, durak, tekrar ve kendini düzeltme için açık
  kural yok; `[kesik]` hem kelime hem cümle için kullanılıyor.

### Kapsam

1. **`NOTATION_DEFS` (tek kaynak).** `code`, `label`, `hint`, `example`,
   `reportHint`. `QUICK_TAG_DEFS`'ten ayrıdır; `çu-` bir etiket değil, yazım
   kuralıdır.
2. **Rapor anahtarı.** `notationKey` içine dördüncü tablo: “Yazım işaretleri”.
   Satırlar `NOTATION_DEFS`'ten üretilir; kopya metin yok.
3. **Hızlı ekleme.** Etiket menüsünde “Yarım kelime (-)” ve “Duraksama (…)”
   düğmeleri; imleç konumuna yazar. Otomatik tamamlama yok.
4. **Yardım.** “Hızlı etiketler” ve “Deşifre gösterim anahtarı” bölümlerinde
   kısa örnek.
5. **Mevcut dosyalar sessizce değiştirilmez.** Standart yeni yazımda geçerli;
   eski metin toplu dönüştürülmez.

### Karar noktaları

| # | Karar | Öneri |
|---|---|---|
| S2-D1 | `…` mi `...` mi? | Tek karakter `…` (U+2026) |
| S2-D2 | `çu-` tire öncesi boşluk? | Yok: `çu-`; eklendiğinde yalnız sözcükten sonra boşluk |
| S2-D3 | `[kesik]` kelime düzeyinde kalsın mı? | Cümle/ifade için kalsın; kelime için `çu-` |
| S2-D4 | Konuşma dışı davranış biçimi? | Mevcut `[gülüşme]`/`[öksürük]` köşeli sistem |
| S2-D5 | Anahtar tam sözlük mü, yalnız kullanılan mı? | Varsayılan tam sözlük; “yalnız kullanılan” sonraki iyileştirme |
| S2-D6 | Tüm dosyalara mı, yeni dosyalara mı? | Yeni yazıma; eski metin toplu değiştirilmez |

### Test kapısı

- `NOTATION_DEFS` satırlarının tamamı HTML/DOCX/UDF anahtarında görünür.
- Örnek metin (`çu- çuuğ- … ben, ben şey, kıyafeti`) üç çıktıda **aynı**
  karakterlerle çıkar; otomatik tamamlama yok.
- Metindeki her `[...]` etiketi anahtarda tanımlı; tanımsız işaret denetimi
  uyarır.
- `rapor-tutarlilik-testi`, `sema-testi`, `surum-testi` yeşil.
- UI: anahtar tablosu dar ekranda kırpılmaz; `ui-denetim --kati` 0.

### Kabul ölçütü

- Üç çıktıda aynı anahtar ve aynı örnek satırlar.
- `çu-`, `çuuğ-`, `…`, tekrar ve kendini düzeltme olduğu gibi korunur.
- Rapor metninde yalnız anahtar tablosu eklenir; başka metin değişmez.
- Kullanıcı örnekli kör okumada standardı onaylar.

### Risk ve geri dönüş

- **Risk:** UDF tablo genişliği. Önlem: kısa `reportHint`, hücre sarma testi.
- **Risk:** `…` bazı yazı tiplerinde farklı görünür. Önlem: üç çıktıda aynı
  Unicode karakter; yazı tipi testi.
- **Geri dönüş:** `NOTATION_DEFS` tablosu ve iki düğme kaldırılır; metin
  verisi değişmediği için eski davranışa dönüş temizdir.

## 6. V1 — Saha doğrulama penceresi (sürüm değil)

S1 ve S2 yayınlandıktan sonra, S3'e geçmeden önce yapılır. Amaç, kodun gerçek
donanımda ve gerçek UYAP ortamında görünen davranışını ölçmek.

| # | Doğrulama | Kanıt | Başarısızsa |
|---|---|---|---|
| V1-1 | iPhone/Android PWA: kurulum, çevrimdışı açılış, uzun kayıt, oynatma/duraklat | Cihaz + OS + ekran görüntüsü | Bulgu maddesi; düzeltme ayrı sürüm |
| V1-2 | Dokunmatik: kelime menüsü (uzun basma), 44 px hedefler, kaydırma | Video/ekran görüntüsü | S1 düzeltmesi |
| V1-3 | Gerçek UYAP Editör: yeni “Yazım işaretleri” tablosu, EK-N görselleri, sayfa taşması, yazdırma | Ekran görüntüsü/PDF | S2 veya EK-N düzeltmesi |
| V1-4 | 30 dk gerçek ASR: bellek, süre, çökme, dalga/oynatıcı | Yerel ölçüm kaydı | Performans sürümü |
| V1-5 | Gerçek delil paketi: 18 video + 8 resim, görsellerin kayda bağlanması, rapora girmesi | Paket + rapor çıktısı | Delil görseli düzeltmesi |

**Kurallar:**

- **Paralel başlayabilenler:** V1-4 (30 dk ASR) ve V1-5 (gerçek delil paketi)
  S1/S2'den bağımsızdır; kullanıcı uygunsa hemen başlayabilir. V1-1/V1-2/V1-3
  S1+S2 yayınlandıktan sonra yapılır.
- Gerçek vaka/ses/transkript buluta gönderilmez; ASR yerel çalışır.
- “Geçti” denmesi için kanıt (cihaz, sürüm, ekran görüntüsü/ölçüm) gerekir.
- Bulgular `docs/KALAN_ISLER.md` içine tarih ve sürümle işlenir; her kod
  düzeltmesi ayrı sürüm olur.
- V1 raporu yoksa S3'e yalnız kullanıcı açıkça feragat ederse geçilir.

## 7. S3 — Yerel yardımcı ayar + bağlantı testi

> **Durum (2026-12-14): v2.741 + v2.742’de uygulandı ve yayınlandı.** Yalnız
> model listesi bağlantı testi vardır; hazır adresler ve model otomatik
> doldurma eklendi; metin gönderilmez. Sıradaki iş S4’tür.

Ayrıntı: [`YEREL_METIN_YARDIMCISI_PLANI.md`](YEREL_METIN_YARDIMCISI_PLANI.md).

### Amaç

Kullanıcı kendi makinesindeki yerel model sunucusuna bağlanabilsin; **henüz
metin göndermeden** yalnız bağlantı kurulabilsin. Varsayılan kapalı.

### Kapsam

1. **Saf modül:** `assets/local-assistant.js` (sürümlü import). İçinde:
   sağlayıcı ön ayarları, adres doğrulama, model listesi isteği/yanıtı, hata
   eşleme. DOM ve ağ yok; testte aynı dosya kullanılır.
2. **Ayarlar:** yeni “Yardımcı” sekmesi veya Model altında ayrı bölüm.
   Sağlayıcı: Kapalı · Ollama · OpenAI uyumlu. Adres, model adı, zaman aşımı,
   en çok token, sıcaklık, “yalnız yerel/özel ağ”, “her istekte onay”.
3. **Bağlantı testi:** yalnız `GET /api/tags` (Ollama) veya `GET /v1/models`
   (OpenAI uyumlu). Metin gönderilmez; model çağrılmaz.
4. **Güvenlik:** genel internet adresi varsayılan reddedilir; özel ağ
   (localhost, 127.0.0.1, ::1, 10/8, 172.16/12, 192.168/16) serbest. API
   anahtarı `localStorage`'a yazılmaz; oturum belleğinde tutulur ve günlüğe
   girmez.
5. **Hata yolu:** CORS, Private Network Access, mixed content ve zaman aşımı
   ayrı ve anlaşılır mesaj verir; “ne yapmalı” adımı yazılır.

### Kapsam dışı

- Metin gönderme, öneri üretme, diff, kabul/ret (S4).
- Model indirme/gömme; uygulama model dağıtmaz.
- Bulut sağlayıcı; genel internet adresi varsayılan kapalı.

### Karar noktaları

| # | Karar | Öneri |
|---|---|---|
| S3-D1 | Ayar yeri | Yeni “Yardımcı” sekmesi; ASR “Model” sekmesi şişmez |
| S3-D2 | Sağlayıcı listesi | Ollama + OpenAI uyumlu; diğerleri aynı adaptörle |
| S3-D3 | API anahtarı | Oturum belleği; her açılışta yeniden girilir |
| S3-D4 | Genel adres istisnası | Varsayılan yok; kullanıcı açık onayıyla uyarılı |
| S3-D5 | CORS/PNA engeli | Ölçülür; engelde “yerel olarak servis et” yönlendirmesi |

### Test kapısı

- **Birim:** adres doğrulama (izin/ret), istek gövdesi, yanıt ayrıştırma,
  hata eşleme; sahte `fetch` ile zaman aşımı ve bozuk yanıt.
- **Güvenlik:** anahtar `localStorage`'da yok; günlükte yok; istek önizlemesi
  olmadan metin gönderimi yok (S4'te de korunur).
- **UI:** ayar sekmesi 6 genişlikte kırpılmaz; `ui-denetim --kati` 0.
- **Gerçek ölçüm:** canlı GitHub Pages https kaynağından yerel sunucuya
  bağlantı gerçek Chromium'da denenir; engel varsa destek iddia edilmez.

### Kabul ölçütü

- Varsayılan kapalı; kullanıcı açmadan hiçbir ağ isteği yok.
- “Bağlantıyı test et” yalnız model listesi isteği yapar; metin göndermez.
- Başarılı/başarısız her yol görünür ve eyleme dönük mesaj verir.
- Anahtar ve vaka verisi kalıcı depoya/günlüğe yazılmaz.
- Tüm testler yeşil; canlı sürüm doğrulanır.

### Risk ve geri dönüş

- **Risk:** Tarayıcı yerel sunucuya erişemez (CORS/PNA/mixed content). Önlem:
  ölçüm kapısı; engelde özellik “bu ortamda kullanılamıyor” der.
- **Risk:** Anahtar yanlışlıkla kalıcılaşır. Önlem: yalnız bellek + test.
- **Geri dönüş:** Sağlayıcı “Kapalı” varsayılanı ve tek ayar bloğu kaldırılır;
  vaka verisi etkilenmez.

## 8. S4 — Seçili metin önerisi + diff + kabul/ret + günlük

> **Durum (2026-12-14): v2.743’te uygulandı; v2.744’te otomatik token retry ve
> delil günlüğü düzeltmesi yapıldı. Genel kullanım için
> `docs/YEREL_YARDIMCI_GENEL_PLANI.md`; sıradaki iş genel yardımcı çekirdeği.

### Amaç

Deşifrede seçilen metin için yerel modelden **öneri** almak; farkı göstermek;
bilirkişi kabul ederse metne yazmak. Otomatik uygulama yok.

### Kapsam

1. **Seçim ve önizleme.** Metin alanında seçim → “Yerel yardımcıya sor”.
   Gönderilecek metin, sağlayıcı/model ve amaç gösterilir; onay istenir.
2. **İstek/yanıt.** S3 adaptörü kullanılır; zaman aşımı ve iptal vardır.
3. **Diff.** `wordDiffTokens` ile kelime farkı; eklenen/silinen ayrı işaretli.
4. **Kabul/ret.** Ret metni değiştirmez. Kabul `applyTextEdit` +
   `pushSegmentHistory` + `persist` ile yapılır; Ctrl+Z ile geri alınır.
5. **Günlük.** `logEvent` ile yalnız üst veri: bölüm kimliği, sağlayıcı/model,
   zaman, karakter sayısı, girdi/çıktı SHA-256 (kısa), kabul/ret. Tam metin ve
   anahtar günlüğe yazılmaz.
6. **Sayı/isim koruması.** Öneride kaynakta olmayan sayı veya özel isim varsa
   uyarı gösterilir; kullanıcı açıkça onaylamadan kabul edilmez.

### Kapsam dışı

- Toplu değiştirme, “tüm dosyayı düzelt”, otomatik onay.
- Rapora kendiliğinden metin yazma.
- Bulut model; genel internet adresi.
- “AI düzeltti” künyesi; rapor bilirkişi adına yazılır.

### Karar noktaları

| # | Karar | Öneri |
|---|---|---|
| S4-D1 | Öneri kapsamı | Yalnız seçili metin; paragraf/tüm bölüm değil |
| S4-D2 | Günlük ayrıntısı | Üst veri + hash; tam metin yok |
| S4-D3 | Sayı/isim uyuşmazlığı | Uyarı + açık onay; sessiz kabul yok |
| S4-D4 | Öneri kalıcılığı | Metne girene kadar oturumluk; şemaya yazılmaz |

### Test kapısı

- **Birim:** diff, sayı/isim denetimi, günlük üst verisi, hata yolları.
- **Akış:** seçim → önizleme → onay → öneri → ret (metin değişmez) → tekrar
  → kabul (metin değişir, Ctrl+Z geri alır).
- **Gizlilik:** onay olmadan ağ isteği yok; günlükte tam metin/anahtar yok;
  `localStorage`'da anahtar yok.
- **Rapor:** kabul edilen metin üç çıktıya aynı girer; ret edilen metin
  raporda görünmez.

### Kabul ölçütü

- Öneri → diff → kabul/ret → günlük zinciri eksiksiz.
- Ret hiçbir metni değiştirmez; kabul geri alınabilir.
- Öneri otomatik uygulanmaz; rapora kendiliğinden girmez.
- Tüm testler ve üç çıktı tutarlılığı yeşil.

## 9. S5 — Tarayıcı içi küçük model pilotu (koşullu)

**Durum: planlanmadı.** Önceki ölçüm (v2.206–v2.207) 0,5–1,5B modellerin
Türkçe hukuki metinde güvenilir olmadığını gösterdi; aynı deneme tekrarlanmaz.

Yeniden açılma koşulları:

- Yeni bir model sınıfı (daha büyük/nicelikli) ve WebGPU'lu hedef donanım var.
- Kullanıcı açıkça istiyor; pilot ayrı ve isteğe bağlı.
- Cihaz yetmezse özellik “bu cihazda çalışmıyor” der, çökmez.
- Gerçek vaka verisi kullanılmaz; kurgusal metinle ölçülür.
- Kalite, gecikme, bellek ve cihaz uyumu ölçülmeden “çalışıyor” denmez.

## 10. K1 — Karar bekleyen ürün işleri

Bunlar S1–S4'ü bloke etmez; karar verilince **ayrı sürüm** olur.

| İş | Durum | Öneri / not |
|---|---|---|
| Bulgular ayarları (kayıt kayıt özelleştirme) | **v2.755–v2.758'de tamamlandı** | Görünürlük/başlık/sıra/alt başlık + kişi anahtarı/kontrol özeti + BÖLÜM NO + yoğunluk |
| Hazır düzen sadeleştirmesi | Karar bekliyor | 3+1 mi, yalnız Dengeli+Tam mı? |
| Ses seviyesi bölümü varsayılanı | Karar bekliyor | Varsayılan kapalı |
| Kamuya açık anonim özet | Hukuki teyit bekliyor | Ayrı çıktı; güçlü redaksiyon; düzen ≠ anonimleştirme |
| Tablo/sütun tam özelleştirme | Kısmi | Genişlik/sıra altyapısı var; sürükle-bırak + profil + üç çıktı |
| Delil Tier 2 (tam DD imajı) | Öneri | Kurgusal USB'de test; write-blocker kararı |
| Tauri / masaüstü | Ertelendi | Web UI turu kapandı; şimdilik yapılmayacak |

## 11. Sürüm kapısı (her kod sürümünde)

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --kati
node tools/css-borcu.mjs
git log --oneline -3; git status --short
```

- Rapor/şema etkilendiyse `rapor-tutarlilik-testi` ve `sema-testi` özellikle
  kontrol edilir.
- Commit mesajı Türkçe; sürüm zinciri birlikte güncellenir.
- Push sonrası `git ls-remote`, Pages derlemesi ve canlı `version.json`
  doğrulanmadan “yayınlandı” denmez.
- Gerçek cihaz/UYAP/ASR doğrulaması yapılmadıysa “doğrulandı” denmez;
  `KALAN_ISLER.md` içinde bekleyen madde olarak kalır.

## 12. S4 oturumunda yapılacaklar

1. `AGENTS.md`, `docs/DEVIR_NOTU.md`, bu belge ve `docs/KALAN_ISLER.md` okunur.
2. `bash tools/test.sh` ve akış testi çalıştırılır; sonuç kaydedilir.
3. S4 için dört karar sorulur (S4-D1…D4); kullanıcı “sen karar ver” derse
   öneriler uygulanır.
4. **Önce kıran testler** yazılır: seçim, önizleme, diff, kabul/ret, günlük.
5. S4 uygulanır; S5 aynı sürüme karıştırılmaz.
6. Kapılar yeşilse sürüm zinciri güncellenir, commit/push ve canlı doğrulama
   yapılır.
7. S4 kapanınca S5 koşulları (yeni model/donanım kanıtı) değerlendirilir.

## 13. Yapılmayacaklar (kısa liste)

- S1 ile S2'yi, S2 ile S3'ü aynı sürüme koymak.
- Sürüm numarasını önceden rezerve etmek; plan numarasını gerçek sürüm sanmak.
- Gerçek cihaz/UYAP/ASR doğrulaması yapmadan “geçti” demek.
- Gerçek vaka metnini/sesini buluta veya genel internet adresine göndermek.
- LLM önerisini otomatik uygulamak veya rapora kendiliğinden yazmak.
- Önceki olumsuz ölçümü yok sayıp aynı tarayıcı içi model denemesini
  tekrarlamak.
- Rapor metnini/üç çıktıyı etkileyen değişiklikte yalnız arayüz testiyle
  yetinmek.
