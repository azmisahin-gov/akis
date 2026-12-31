# Devir Notu — İnceleme / Deşifre (v2.982 sonrası)

> **OTURUM KAPANIŞI (2026-12-31):** Sürüm **v2.982** canlı. **v2.982 Eşzamanlı: ayrı tablo kaldırıldı, ↳ açıklaması eklendi:** Ayrı “Eşzamanlı konuşmalar” (yan yana) tablosu kaldırıldı (akışı bozuyor, sayfa çoğaltıyordu). “Eşzamanlı bölümler: İç içe (↳ girintili)” korunur; açıkken çakışan komşu satırın zamanına ↳ eklenir ve tablonun altına tek satır açıklama gelir. Üç çıktı aynı; veri değişmez. Test: **6084 birim + 648 şema**; akış **601/601**; UI/app **0**.

> **OTURUM KAPANIŞI (2026-12-31):** Sürüm **v2.981** canlı. **v2.981 Eşzamanlı konuşma gösterimi (opsiyonel):** Bulgular → Bölüm ayarları → Görünüm’de iki seçenek (varsayılan kapalı): “Eşzamanlı bölümler: İç içe (↳ girintili)” (çakışan komşu satırın zamanına ↳) ve “Eşzamanlı tablosu: Yan yana tablo ekle” (kayıt altına ÇAKIŞAN ARALIK · KONUŞMACI A · KONUŞMACI B). Ölçümden türer; elle etiket gerekmez; üç çıktı aynı; veri değişmez. Test: **6087 birim + 648 şema**; akış **601/601**; UI/app **0**.

> **OTURUM KAPANIŞI (2026-12-31):** Sürüm **v2.980** canlı. **v2.980 Kapsama paneli düzeldi + eşzamanlı gözlem eşitleme:** Kapsama paneli başlığı ve Kapat yapışkan; panel her açılışta baştan başlar. Beyan geçersiz/hiç-verilmemiş/verilmiş ayrılır; “Dinledim” yalnız kişisel liste. “Sıradaki iş”te “Eşzamanlı gözlem eksik” (Tümünü işaretle) ve “Eşzamanlı işareti fazla” (Fazla işaretleri kaldır) ile işaretler ölçümle eşitlenir. Test: **6079 birim + 648 şema**; akış **601/601**; UI/app **0**.

> **OTURUM KAPANIŞI (2026-12-31):** Sürüm **v2.979** canlı. **v2.979 Sınırlılık: kapsam dili + eşzamanlı yalnız ölçümle:** Kapsam cümlesi “%91 bölümlere ayrıldı; kalan %9 (800 aralık, 09:54)”; beyan varsa “dinlenmiş; konuşma yok”, yoksa “ayrıca değerlendirilmelidir”. Eşzamanlı konuşma yalnız ölçümle (zaman çakışması); manuel gözlem işareti ve 998/756/278/720/36 kesişimleri rapora girmez. Kapsam panelinde “Tüm kayıtlarda beyan ver” tek tık. Test: **6075 birim + 648 şema**; akış **601/601**; UI/app **0**.

> **OTURUM KAPANIŞI (2026-12-31):** Sürüm **v2.978** canlı. **v2.978 Kırpılma tek parça:** Kırpılmayla ilgili her şey tek “Kırpılma” parçasında (ölçüm cümlesi + kayıt + ilk an + bölüm + nokta/örnek + ≈süre). Parça varsayılan AÇIK; kırpılma yoksa çizilmez; kapatılır ve ↑/↓ ile taşınır. Kırpılma “Ölçülen sınırlılıklar” listesinden çıktı. Test: **6074 birim + 648 şema**; akış **601/601**; UI/app **0**.

> **OTURUM KAPANIŞI (2026-12-31):** Sürüm **v2.977** canlı. **v2.977 Kırpılma konumu (kayıt/bölüm/saniye):** Seviye ölçümü kırpılmanın ilk anını (saniye) ve nokta sayısını kaydeder; “Tepe kırpılma” satırı “ilk 00:12:34 civarı (N nokta)” yazar; “Kırpılma konumu” parçası kayıt + ilk an + varsa bölümü yazar. Eski ölçümde zaman yoktur; Rapor → Kontrol “Kırpılma zamanı ölçülmedi” der, “Tüm ölçümleri yap” ile bir kez yenilenir. Test: **6073 birim + 648 şema**; akış **601/601**; UI/app **0**. **Açık karar:** deşifredeki gözlem sütununu kaldırma (henüz karar yok).

> **OTURUM KAPANIŞI (2026-12-31):** Sürüm **v2.976** canlı. **v2.976 Sınırlılık bölümü tipografisi tutarlı:** Sınırlılıklar parçaları aynı yapıda (kalın etiket satırı / h4) ve aynı yazı boyutunda; “Ölçülen sınırlılıklar” maddeleri artık üç çıktıda da gövde boyutunda, normal (önce ekranda büyük, çıktıda küçük+italikti); giriş paragrafı diğerleriyle aynı boyutta; “Kapsam paragrafları” → “Kapsam”. Test: **6069 birim + 648 şema**; akış **601/601**; UI/app **0**. **Sıradaki (onaylı):** v2.977 — kırpılma konumunun ZAMANI (hangi kayıt/bölüm/saniye) ölçümden türetilip rapora yazılacak.

> **OTURUM KAPANIŞI (2026-12-31):** Sürüm **v2.975** canlı. **v2.975 Sınırlılık tutarlılığı:** Metinsiz bölümlerin tamamı “anlaşılmadı” ise sınırlılıkta artık iki kez aynı sayı yazılmaz (“18 … 18”); ikinci cümle yalnız onaylı/belirsiz metinsiz bölüm varsa çıkar. “Dosyaya gömülü bilgi” sınırlılığı yalnız ilgili bölüm görünürken yazılır. “Kırpılma konumu” parçası açılınca kırpılmanın ölçüldüğü kaydı otomatik yazar. Denetim kırpılma bulgusu özgün ad modunda bile takma ad kullanır (dosya adı sızmaz). Test: **6068 birim + 648 şema**; akış **601/601**; UI/app **0**. **Açık karar:** deşifredeki gözlem sütununu kaldırma (henüz karar yok); kaldırılırsa eşzamanlı gözlem cümleleri havada kalır.

> **OTURUM KAPANIŞI (2026-12-30):** Sürüm **v2.974** canlı. **v2.974 Kısa ses artık “problem” değil:** Metni yalnız kısa konuşma-dışı ses etiketinden (öksürme, gülme, alkış, ağlama, dil şaklatması) oluşan veya “konuşma yok” gözlemi taşıyan bölümler artık “onaylı ama metinsiz” problemi ve “anlaşılmadı” sayılmaz; sınırlılıkta “N bölümde konuşma yoktur; yalnız ortam sesi veya sessizlik duyulmuştur” diye anılır. Konuşma duyulup anlaşılamayanlar ([duyulmuyor], [anlaşılmıyor]) “Anlaşılmadı” işaretlenir. Test: **6060 birim + 648 şema**; akış **601/601**; UI/app **0**. Onaylı beş sürüm (v2.970–v2.974) tamamlandı.

> **OTURUM KAPANIŞI (2026-12-30):** Sürüm **v2.973** canlı. **v2.973 Kırpılma konumu alanı ve yumuşak dil:** Sınırlılıklara isteğe bağlı “Kırpılma konumu” alanı (`clippingNote`); not yalnız “Kırpılma konumu” parçası (varsayılan kapalı) açıkken rapora girer, kapalıyken yalnız yumuşak ölçüm cümlesi kalır. Kırpılma cümlesi yumuşatıldı (“kayıt sırasında bozulmuştur” → “ses sinyalinde kırpılma (tepe taşması) tespit edilmiştir”). Varsayılanı olmayan alanlarda “VARSAYILAN METİN” rozeti çıkmaz. Test: **6055 birim + 648 şema**; akış **601/601**; UI/app **0**. Onaylı dört sürüm (v2.970–v2.973) tamamlandı.

> **OTURUM KAPANIŞI (2026-12-30):** Sürüm **v2.972** canlı. **v2.972 Sınırlılıklar düzeni:** Ses tutarlılığı ölçüm notu “Ölçülen sınırlılıklar” listesine karışmaz; ayrı parça olarak ölçülen/açıklamadan sonra yazılır (varsayılan kapalı). Parça sırası artık tanımlı sırayı ve kullanıcı ↑/↓ sırasını izler: giriş → ölçülen → açıklama → ses notu → kapsam → “Ek rapor ve itiraz” (en altta); önce sabit sıra vardı. Test: **6051 birim + 648 şema**; akış **601/601**; UI/app **0**. Sıradaki: **v2.973 Kırpılma konumu alanı** (aç/kapa + yumuşak dil).

> **OTURUM KAPANIŞI (2026-12-30):** Sürüm **v2.971** canlı. **v2.971 Denetim düzeltmeleri:** Kapakta mahkeme/merci açık ve doluysa “Künyede görevlendiren merci kapalı” uyarısı artık çıkmaz (yanlış pozitif giderildi). Kırpılma tespit edilen kayıt Denetim’de takma adıyla yazılır (“Kırpılma tespit edilen kayıt: KAYIT-01”). Yöntem alanı boşsa düzenleyicide “VARSAYILAN METİN” rozeti görünür; Kontrol satırı “Ayrıntılı taslak” ile metni alana yazmayı söyler. Test: **6045 birim + 648 şema**; akış **601/601**; UI/app **0**. Sıradaki (onaylı plan): **v2.972 Sınırlılıklar düzeni** (ses tutarlılığı notunu ölçülen listeden çıkar/ayrı alta; render sırasını parça sırasına bağla; “Ek rapor ve itiraz” en altta) → **v2.973 Kırpılma konumu alanı** (aç/kapa + yumuşak dil).

> **OTURUM KAPANIŞI (2026-12-30):** Sürüm **v2.970** canlı. **v2.970 metinsiz bölüm tutarlılığı (17/25 kökü):** “25 bölümde anlaşılabilir konuşma yok” sayısına girip “anlaşılmadı” işaretli olmayan bölümler (onaylı ama metni boş ya da yalnız `[anlaşılmıyor]` etiketli) artık Rapor → Kontrol’de **“Onaylı ama metinsiz bölüm (anlamlı söz yok)”** satırıyla görünür; “git ›” yalnız o bölümleri listeler. “Anlaşılmadı” 17’yi, bu satır kalan 8’i gösterir; toplam 25. Sınırlılık cümlesi sadeleşti ve “kararı gözden geçirilmelidir” eylemini yazar. Test: **6041 birim + 648 şema**; akış **601/601**; UI/app **0**. **Yeni oturumda ilk iş:** `bash tools/test.sh`, `node tools/akis-akis-testi.mjs`, `curl -s https://azmisahin-gov.github.io/akis/version.json`. Sıradaki (onaylı plan): **v2.971 Denetim düzeltmeleri** (kapak-merci uyarısı, kırpılma kaydı takma adı, yöntem “Varsayılan metin” rozeti) → **v2.972 Sınırlılıklar düzeni** (ses notunu listeden çıkar, render sırasını parça sırasına bağla, “Ek rapor ve itiraz” en altta) → **v2.973 Kırpılma konumu alanı**.

> **OTURUM KAPANIŞI (2026-12-15):** Sürüm **v2.772** canlı. **v2.767 deşifre gösterim dili**, **v2.768 hazır düzen tek listede**, **v2.769 ses seviyesi bölümü kapalı + kırpılma uyarısı**, **v2.770 Bulgular tablosunda KİŞİ**, **v2.771 kişi kodu ve etiketi ayrı**, **v2.772 grafik etiketleri ve kısa kişi adları**. Test: **4833 birim + 612 şema**; akış **400/400**; UI **0**; CSS **0**. Yeni oturumda ilk iş: `bash tools/test.sh`, `node tools/akis-akis-testi.mjs`, `curl -s https://azmisahin-gov.github.io/akis/version.json`; sıradaki: **Kamuya açık anonim özet / belge sayfası** kararı. **Bu oturum kapandı.** Ertelenen işler: `docs/KALAN_ISLER.md` §1c (Konuşmacılar tablosunu ikiye ayırma; Kişi Anahtarı’nın otomatik gizlenmesi; yalnız kullanılan işaretler; EK-N; ASR kör dinleme).

> **Bu dosya yeni oturumun ilk talimatıdır.** Oturum kapatıldı; iş buradan devam eder.
>
> **OTURUM KAPANIŞI (2026-12-14):** Sürüm **v2.766** canlı. **Bulgular turu kapandı (v2.754–v2.766):** kayıt kayıt görünürlük/başlık/sıra, alt başlıklı gösterim, kişi anahtarı, kayıt inceleme özeti, isteğe bağlı NO/B001 sütunu, Bulgular’a özel kısa zaman, tablo yoğunluğu. Test: **4805 birim + 612 şema**; akış **395/395**; UI **0**; CSS **0**. **Yeni oturumda ilk iş:** `bash tools/test.sh`, `node tools/akis-akis-testi.mjs`, `curl -s https://azmisahin-gov.github.io/akis/version.json`; sonra **Aday 2 — Hazır düzen sadeleştirmesi** kararı.
>
> **SON DURUM (v2.766):** İnceleme ekranı üç sütun (kayıtlar · oyuncu/deşifre · bölüm düzenleme). v2.731 kelime vurgusu/tıklama, v2.732 Akış/Dizin yoğunluğu + canlı satır takibi, v2.733 dinleme modu (sağ panel katlanır), v2.734 “Ses: hazır” gürültüsü + tek model çıktısı, v2.735 yardımda tüm kısayollar, v2.736 model farkı metnin altında + metin alanı büyütülebilir, v2.737 alt kısayol listesi, v2.738 oynatma metin odağını bırakır + F8, **v2.739 kelime menüsü (sağ tık/uzun bas: dinlet, A–B, zaman, etiket, not) + düzenleme odağı korunur**, **v2.740 deşifre yazım işaretleri (`çu-`, `çuuğ-`, `…`, tekrar, kendini düzeltme) + rapor anahtarı beş tablo**, **v2.741 Ayarlar → Yardımcı yerel sunucu bağlantı testi (metin göndermez)**, **v2.742 hazır adresler + model otomatik doldurma**, **v2.743 seçili metin önerisi + fark + kabul/ret**, **v2.744 otomatik token retry + delil günlüğünden AI kaydının kaldırılması**, **v2.745 tek ortak Yardımcı penceresi + `assistant-tasks.js` görev kaydı; deşifre akışı çekirdeğe taşındı**, **v2.746 yardımcıya kelime sağ tık menüsü, bölüm ⋮ menüsü ve Ctrl+Shift+Y girişleri eklendi**, **v2.747 Llama Windows 9931 hazır adresi eklendi**, **v2.748 rapor yöntem/sınırlılık/sonuç alanlarında yerel yardımcı**, **v2.749 uyarıların tek tek onaylanması + soru cevabı yardımcısı**, **v2.750 uzun metinlerin parçalara bölünmesi**, **v2.751 seçmeli kısa özet (model yok)**, **v2.752 komut paleti + mobil alt sayfa + oturum sayacı**, **v2.753 numarasız RAPOR ÖZETİ**, **v2.754 Bulgular’da kayıt kayıt parça görünürlüğü**, **v2.755 başlık/sıra/alt başlıklı gösterim**, **v2.756 kişi anahtarı + kayıt kontrol özeti**, **v2.757 isteğe bağlı BÖLÜM NO sütunu**, **v2.758 Bulgular tablo yoğunluğu**, **v2.759 Bulgular kayıt görünürlüğü ve özet doğruluğu**, **v2.760 Bulgular deşifre tablosu sütun düzeni (NO, B001, kısa zaman)**, **v2.761 sütun sırası düzeltmesi (eski dosyada NO başa, çipler gerçek sırayı izler, panel kısayolu çalışır)**, **v2.762 ayar yeri ve sütun düzeni netleşti (Sütunlar sekmesi, Bulgular kısayolu, sıra/genişlik sıfırlama, NO genişliği düzeldi)**, **v2.763 rapor dili yalnız nihai bulgular (uygulama dili yok, eksik incelemede çıktı kilitli, kişi anahtarı/teknik uyarılar/belirsiz notlar netleşti)**, **v2.764 Bulgular yapısı (ağaç düzeni, Kayıtlar/Kayıt alt parçaları, Çözümlenemeyen kayıtlar, düzenlenebilir giriş metni + yerel yardımcı)**, **v2.765 başlık/kişi anahtarı/yeni dosya varsayılanları (giriş başlığı düzenlenir, kişi anahtarı bağımsız ve sıralanır, yeni dosyada Alt başlıklı, teknik uyarı 3. sıra)**, **v2.766 belirsiz okuma notuna bölüm numarası (B001 · zaman — iki okuma)**. Gerçek sunucu doğrulandı (2026-12-14): **Llama Windows** (Windows sistem tepsisi; `llama serve` yönetir; varsayılan port **9931**), OpenAI uyumlu `http://localhost:9931`, model `ggml-org/gemma-4-E2B-it-GGUF:Q8_0`; metin gönderilmedi. Canlı `version.json` = 2.766.
>
> **Sıradaki plan (kullanıcı onayına tabi):**
> Ayrıntılı sıra, kapsam ve kabul kapıları:
> [`UYGULAMA_SIRASI_PLANI.md`](UYGULAMA_SIRASI_PLANI.md).
> 1. ~~**Genel yardımcı çekirdeği (v2.745)**~~ — **yapıldı:** `assistant-tasks`
>    görev kaydı + ortak Yardımcı penceresi.
> 2. ~~**Rapor görevleri (v2.748)**~~ — **yapıldı:** yöntem/sınırlılık/sonuç
>    alanlarında öneri, fark, kabul/ret.
> 3. ~~**Soru cevabı (v2.749)**~~ — **yapıldı**; uyarılar tek tek onaylanır.
> 4. ~~**Terim tutarlılığı ve seçmeli özet (v2.751)**~~ — **yapıldı:**
>    özet deterministik; terim tutarlılığı Aa panelinde.
> 5. ~~**E kalanları (v2.752)**~~ — **yapıldı:** komut paleti, mobil alt sayfa,
>    oturum sayacı.
> 6. ~~**Hâkim özeti (RAPOR ÖZETİ)**~~ — **v2.753'te yapıldı.**
> 7. ~~**V1 gerçek cihaz saha doğrulaması**~~ — **kullanıcı 2026-12-14'te gerçek cihazda çalıştığını bildirdi.**
> 8. ~~**Bulgular turu (v2.754–v2.766)**~~ — **yapıldı:** kayıt kayıt görünürlük/
>    başlık/sıra, alt başlıklı gösterim, kişi anahtarı, kayıt inceleme özeti,
>    kayıt düzeyi görünürlük, isteğe bağlı NO/B001 sütunu, Bulgular’a özel
>    kısa zaman, tablo yoğunluğu, sütun sırası düzeltmesi, ayar yeri/sütun
>    düzeni netliği, rapor dili (yalnız nihai bulgular), ağaç yapısı,
>    düzenlenebilir giriş metni, başlık/kişi anahtarı, yeni dosya varsayılanları
>    ve belirsiz okuma notunda bölüm numarası.
> 9. ~~**Aday 2 — Hazır düzen sadeleştirmesi**~~ — **v2.768’de 3+1 olarak yapıldı.**
> 10. ~~**Ses seviyesi bölümü varsayılanı**~~ — **v2.769’da kapalı + kırpılma uyarısı olarak yapıldı.**
> 11. **Kamuya açık anonim özet** — hukuki teyit bekliyor.
> 12. **S5 — tarayıcı içi küçük model pilotu** yalnız yeni model/donanım
>     kanıtıyla.
>
> Ayrıntılı kalan işler: `docs/KALAN_ISLER.md`. Sürüm geçmişi: `CHANGELOG.md`.

> **v2.722 — Erken teslim UYAP tarihine göre + varsayılana dön + Dosya sırası:** Erken teslim önce UYAP alındısındaki gönderim tarihi, yoksa rapor tarihi ile hesaplanır; etiket kısa “Erken teslim”. Kapak/künye ayarlarında “↺ Varsayılana dön” (başlık/sıra korunur). Dosya sırası: Künye → Taraflar → Görev → Kapsam → Sorular → Bilirkişi → Ekip → Kişiler → Fizikî dosya → Arşiv. Test: 4482 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.721 — Rapor kapak/künye varsayılanları + erken teslim:** Kapakta yalnız başlık, ilgi, görevlendirme/inceleme/rapor tarihi, rapor no, bilirkişi adı/sicil açık. Künyede mahkeme, dosya no, konu, dava tarihi, taraflar/vekiller, görevlendirme tarihi, verilen süre ve “Erken teslim (rapor tarihine göre)” açık. Erken teslim = son teslim − rapor tarihi; tarih yoksa satır yok. Yardım paragraf genişliği 72ch sınırı kaldırıldı. Test: 4481 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.720 — Yardım sayfası: içindekiler + arama + çizimler:** solda h3 başlıklarından içindekiler, sağda içerik; arama eşleşen bölümleri süzer. Üç erişilebilir SVG çizim. Pencere 1080 px; dar ekranda içindekiler gizli. Kaydırma mutlak (scrollIntoView yok). Boyut sınırı 70→100 KB, bölüm 50→55. Test: 4473 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.719 — Bilgi mimarisi: Sorular → Dosya:** İnceleme'deki “Sorular” sekmesi ve “Yöntem ve değerlendirme” alt sekmesi kaldırıldı. Sorular Dosya → 10 · Cevaplanacak sorular; yöntem/sınırlılık/sonuç yalnız Rapor görünümünde. İnceleme tek çalışma alanı; mobilde “Odak”. `#/inceleme/sorular` ve `#/questions` → `#/dosya/sorular`. Test: 4473 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.718 — Kapsam ↔ kontrol ayrımı + boşluk beyanı:** “Kontrol %” (bölüm onay oranı) ile “Kapsam %” (kaydın bölüm içinde kalan süresi) ayrıldı; kapsam %100 zorunlu değil. Kapsam panelinde “Boşlukları dinledim — konuşma yok” beyanı; rapor dinlenmiş/dinlenmemiş ayrımını yazar. Beyan otomatik değil, imzaya bağlı, geri alınabilir. Test: 4473 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.717 — Üst üste konuşma: sürükle + menüden çoğalt:** bölüm zaman satırındaki fazladan düğmeler kaldırıldı; ana dalgada aktif bölümün başlangıç/bitiş tutamacı fareyle sürüklenir (canlı); çoğaltma “⋮ → Çoğalt (üst üste)”. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.716 — Üst üste konuşma hazırlığı:** ana dalgada fare imlecinin zamanı küçük etikette; (v2.717'de kaldırılan) tek tık sınır düğmeleri; üst üste kopya. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.715 — Konuşmacı süzgeci + okunur filtreler + yardım penceresi:** satırdaki renkli konuşmacı adı tıklanabilir süzgeç; “Konuşmacı: … ×” ile kalkar. Filtre çiplerinde ikon + kısa ad + sayı, `aria-pressed`; 901–1279 px'te yer için yalnız ikon+sayı, kontrast güçlü. “⋯” menüsündeki hız tekrarı kaldırıldı (hız yalnız oynatıcıda). Yardım gövdesi `.dialog-body.help-body` içinde kaydırılır; pencere 820 px. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.714 — Konuşmacı renkleri okunur + yardım tekrarı:** arayüz konuşmacı noktası/şeridi `SPEAKER_UI_COLORS` ile üç temada ≥3:1 (en düşük 3.54:1); şerit çubukları tam opak; rapor PNG paleti değişmedi. Sepya `--ink-3` 4.49:1 → 5.00:1. “Hızlı çalışma ritmi” yinelenen paragrafı kaldırıldı. Tasarım testine token kontrast matrisi + konuşmacı ≥3:1, sürüm testine yinelenen cümle kapısı eklendi. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.713 — Konuşmacı renkleri + görünür Kapsam:** satır rozeti “S1 · Kiracı” + renk noktası; lejant renkleri; Kapsam araç çubuğunda; otomatik geçişte mavi+altın; rapor “bölümlenmemiş aralık”. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.712 — Seçili/çalınan bölüm + kapsam boşluğu:** mavi seçim, altın çalınan + renk anahtarı; kapsam panelinde boşluğu önceki/sonraki bölüme ekleme; metin/onay/ölçüm değişmez, otomatik bölünmez; arayüzde “bölüm”. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.711 — Bölüm seçme ve zaman şeridi:** konuşmacı değişikliği anında; satıra tıkla → oynatıcı bölüm başına, ▶ oradan; ↑/↓ aynı; numaralı bölüm şeridi; HIZ seçicisi; Boşluk her yerde oynat/durdur; üst üste konuşma O + Sınır. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.710 — Bölme netliği:** oynatıcıda ✂ Böl (imleçteki bölüm), S ve menü aynı yol; B = A–B döngü bitişi (mesaj/yardım düzeltildi); Sınır düğmesi hassas sınır düzenleyicisini açar; spek açıkken konuşmacı şeridi açık zemin; dar ekranda liste en çok 60vh. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.709 — Zaman ekseni kullanımı:** zoom sonrası “↔”/Shift+sürükle/yatay tekerlek ile kaydırma; Ctrl/Cmd+tekerlek zoom; tıklama yalnız konuma gider (oynatmaz); deşifre metni tam genişlikte; spektrogram açıklaması panelde; dalga-spek-şerit aynı tuval genişliği. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.708 — Uzun kayıt OOM + katman yakınlaştırma + video monitörü:** spek açılışta hesaplanmaz; dalga/kanal/spek tek 8 kHz çözümlemeyi paylaşır (30 dk stereo RSS ~1,5 GB); ölçümler uzun kayıtta 16 kHz (panelde yazar). Dalga+spek aynı alanda üst üste; 1×/2×/4× yakınlaştırma; frekans etiketleri. Video monitörü oyuncunun sağında, akışta; sürükle/boyutlandır/sabitle. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0.
> **v2.707 — İnceleme çalışma masası düzeltmeleri:** v2.706'daki regresyonlar giderildi; sağ paneldeki sahte `.audio-card` kaldırıldı, oynatıcı/katman yerleşimi, tek zaman ekseni, sabit metin kenarı, panel zıplaması, uzun kayıt dalgası/belleği, video monitörü taşıma-boyutlandırma ve sol liste düzeltildi. Test: 4468 birim + 612 şema, akış 246/246, UI 0, CSS 0. Gerçek 30 dk WAV/MP3 + 2 dk MP4 + WebM ile doğrulandı.
> **Deşifre ekranı 2. aşama devri:** `docs/DESIFRE_EKRANI_DEVIR.md` — Inspector çekmecesi, tek zaman ekseni katmanları, aktif satır kompakt zaman alanları; kod haritası, kabul ölçütleri, riskler ve açık sorular.
> **v2.673:** Kapak/künye ortak alanlar + hizalama; mükerrer tablo sadeleşmesi; genel görsel açıklaması.
> **v2.672:** Deliller sayfası kaydırma düzeltmesi; kaynaklar + delil görselleri birlikte kayar.
> **v2.671:** delil görselleri tek listede; ilgili kayıt seçimi; rapora ekleme; incelemede yalnız o kayda bağlı görseller; silme geri alınır.
> **v2.670:** görsel bağlam — yalnız seçili kaydın videosu; “Kare al” üstte; sağ liste kayar; boyut dörtlü/üçlü/ikili/tek/tam sayfa; künye alanları aç/kapat; en-boy oranı korunur.
> **v2.669:** görsel bağlam — delil paketindeki resimler kayda bağlanır; video kaynağı + kare; iki sütun; rapor boyutu üçlü/ikili/tek/tam sayfa.
> **v2.668:** görsel bağlam — video karesi/görsel; isteğe bağlı bölüm (varsayılan kapalı); mevcut “bölümü belge ekine taşı” ile EK-N; görüntü içeriği incelenmez; ses gömülmez.
> **v2.667:** kısa taslak düğmesi (kapsam + kontrol durumu).
>
> **v2.666:** hukuki atıf denetimi (disiplin/e-imza).
>
> **v2.665:** dizin ağacı tür özeti + sağa yaslı sütun + tarih çipleri.
>
> **v2.664:** dizin ağacı özeti + ayrıntı aç/kapat.
>
> **v2.663:** konuşmacı grafiği DOCX’te sayfaya sığar (çerçeveli tablo).
>
> **v2.662:** süre birimi + kontrol edilmemiş bölümde rapor kilidi.
>
> **v2.661:** üst üste konuşma ile sınır hatası ayrıldı; bilinçli çakışma ⇄, gerçek sorun ⚠.
>
> **v2.660:** rapor metinleri veriden üretilir; mükerrer yalnız varsa; sınırlılıkta çakışma/tekrar/üst üste ayrı; sonuç toparlayıcı; hukuki dayanak dört parça; bulgular adları + parça sırası; envanterde dosya tarihi sütunları.
>
> **v2.659:** okuma metni ayarları yalnız bölüm düzenleyicide; başlık alanları parça.
> **v2.658:** “Rapora giren içerik” kaldırıldı; sütun sırası ← →.
> **v2.657:** okuma metni kompakt; düzen/kod/etiket/zaman seçilebilir.
> **v2.655:** rapor metinlerinden uygulama dili temizlendi. **v2.656:** CİNSİYET/YAŞ/PERDE varsayılan kapalı; sade dil tanımları.
> **v2.654:** sade dil teknik terimler tablosu; sınırlılıklarda ek rapor/itiraz usul notu.
> **v2.653:** yöntem yedi paragraf, uçtan uca; sonuç sürece atıf.
> **v2.652:** yöntemde “otomatik çözümleme” terimi kaldırıldı; mükerrer envanterde.
> **v2.651:** künye sırası panelden gelir; alan başlıkları büyük harf.
> **v2.649:** yöntem üç alt parça. **v2.650:** sütun genişliği elle (%) — boş otomatik; sıfırla.
> **v2.648:** kapak görünümü seçimi (klasik / künye tablosu).
> **v2.647:** deşifre sütun dengesi — zaman dar, ETİKET geniş; başlık “ZAMAN”.
> **v2.646:** üst/alt yazı köşeleri özelleştirilebilir (hazır veri veya serbest metin); sağ alt sayfa numarası.
> **v2.645:** önizleme çubuğu sabit; belge araçları menüsü kırpılmaz.
> **v2.645:** önizleme çubuğu sabit; belge araçları menüsü kırpılmaz.
> **v2.644:** edilgen yöntem metni; paragraflar iki yana yaslı + ilk satır girintili (HTML/DOCX/UDF).
> **v2.643:** imza yöntemi seçimi (ıslak/e-imza); e-imzada “e-imza ile imzalanmıştır” satırı, aç/kapat.
> **v2.643:** imza yöntemi seçimi (ıslak/e-imza); e-imzada “e-imza ile imzalanmıştır” satırı, aç/kapat.
> **Test (son):** **4234 birim + 612 şema**; akış **196/196**; `akis-denetimi --kati` 0; `ui-denetim --kati` 96 hücre 0.
> **Sıradaki aday:** gerçek cihaz (iPhone/Android) doğrulaması; **Bulgular ayarları kullanıcı isteğiyle bekletiliyor**; kayıt kayıt özelleştirme adayı.
> **Güvenli kopya:** `v2/673` = `main` (yayın doğrulandı).
>
> **Kullanıcının talimatı (birebir):** “şu anda henuz bu konuda çalıma
> yapmayacağız! Şu an ki ana odak tum ui nin duzeni gorunumu ayrıştırılması ve
> sağlamlaştırılması konularını tamamlanacak. yani mevcut web surumundeki tum ui
> bileşenlerinin gerçekteen kullanıcı deneyi kullanabiirlik ve düzenin
> sağlamlaştırılmasını yapacağız gerekltiğinde iyileştirmeler uygulanacak.
> planını şimdilik bu yonde evir”
>
> **Plan:** `docs/SAYFA_DUZENI_PLANI.md` — **v2.507–v2.624 web UI turu kapandı**
> (96 hücrelik UI kapısı, akış 129/129, `akis-denetimi --kati` 0). Sürüm bazında
> iş listesi ve test sayıları **§2** tablosundadır; ayrıntı `CHANGELOG.md` ve
> `docs/YOL_HARITASI.md` içinde, tarihsel oturum notları
> `docs/ARSIV/AGENTS_TAM_GECMISI.md` dosyasındadır.
> Tauri/masaüstü çalışması **şimdilik ertelendi**.

---

## 1. Durum (devir anı)

| | |
|---|---|
| Sürüm | **v2.684** (`assets/app.js` → `APP_VERSION`) |
| Testler | `bash tools/test.sh` → **4234 birim + 612 şema** + rapor/sürüm/duzen/tasarım **yeşil**; akış **196/196**; `akis-denetimi --kati` **0**; `ui-denetim --kati` **96 hücre 0** |
| Git | `main` = `origin/main`; güvenli kopya `v2/684` = `main` |
| Canlı | <https://azmisahin-gov.github.io/akis/> → `version.json` = **2.684** (doğrulandı) |
| Kapsam | **Web UI düzeni, kullanılabilirlik ve sağlamlaştırma**; rapor çıktısı değişmiyor |
| Edinim | v0.2.2 native (Windows Tier 1); **saha testi geçti**; PowerShell 1.6 yedek |

Hızlı doğrulama:

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
git log --oneline -3; git status --short
curl -s https://azmisahin-gov.github.io/akis/version.json
```

---

## 2. Tamamlanan işler (bu oturum)

| Sürüm | İş | Not |
|---|---|---|
| v2.684 | Görsel belge kopyası + UDF yerleşimi | 1600 px/JPEG küçültme; UDF görsel genişliği hücreye sığar |
| v2.683 | Teslim penceresi + dosya adları | İki sütun; kontrol görünür; özet; sade ZIP adı |
| v2.682 | Tek çıktı | “Belgeler ve Teslim” penceresi; tek ZIP; bireysel çıktı düğmeleri kaldırıldı |
| v2.681 | Rapor yerleşimi | Bölüm listesi çekmece; rapor tam genişlikte; önizleme çubuğu yapışkan; çıktı düğmesi sabit |
| v2.680 | Tek çıktı modeli | Üst yazı ve rapor aynı “Çıktılar” penceresinde; üst yazıdaki 4 ayrı düğme kaldırıldı |
| v2.679 | Rapor iskeleti sadeleşti | Satır başına tek “⋯”; tek “Düzen” menüsü; tek “Kontrol”; düzenleyici modal değil |
| v2.678 | Tek çıktı yeri | “Çıktılar” penceresi; UDF birincil, Word/PDF yardımcı, tam rapor/birleşik gelişmiş |
| v2.677 | Teslim çıktısı | Rapor UDF (EK-1) + Üst yazı UDF birincil; DOCX yardımcı; tam rapor teslim değil |
| v2.676 | Kapak sırası | Panel ↑/↓ sırası klasik kapakta merci/başlık dahil üç çıktıya yansır; künye görünümünde tablo/bilirkişi sırası |
| v2.675 | UDF görsel yer tutucusu | U+00B8 + gövde Alignment yok + hücre `<space>`; üç çıktı metni değişmedi |
| v2.674 | Hazırlık satırı → bölüm filtresi | Konuşmacısız/boş metin/0 bayt/seviye satırları doğru bölümü veya kaydı açar; 0 bayt yanlış pozitifi düzeltildi; rapor metni değişmedi |
| v2.426 | `handoverRecord` | İade çelişkisi kalktı, uyarı tek, boş bölüm çizilmiyor |
| v2.427 | `findings` (eski s5) | Kayıt başlığı üç çıktıda birebir; 0 bayt açık hata |
| v2.428 | `answers` | Cevapsız soruya gerekçe alanı; “henüz” kalktı |
| v2.429 | `speakers` | Bağlanmamış konuşmacı etiketi görünür |
| v2.430 | `assignment` (eski s1) | Künye eksik alan uyarısı |
| v2.431 | `identity` | KÜNYE ayrı ilk bölüm (kimlik kapatılabilir bölümde değil) |
| v2.432 | `kurum` profili | Kurum/Kuruluş · REFERANS NO · TALEP EDEN/İLGİLİ · T.C. yok |
| v2.433 | `cover` | İsteğe bağlı kapak, numarasız, kendi sayfası |
| v2.434 | `contents` | İsteğe bağlı içindekiler, sayfa numarası yok |
| v2.435 | sıra/tutarlılık | İçindekiler künyeden önce; başlık eşitliği testi; hedefler |
| v2.436 | anahtar göçü | `s1…s6`/`kapak`/`toc` → anlamlı adlar (alias ile göç) |
| v2.437 | bölüm listesi | Liste adı = sayfa başlığı (tek kaynak); kurum profili; sütun genişliği |
| v2.438 | `assignment` | Başlık sırası; “Teknik inceleme konusu”; kapalı/veri yok testleri |
| v2.439 | `questions` | Soru yok cümlesi merci türüne göre; kapalı hâl testi |
| v2.440 | `examinedItems` | Zarf açma tekrarı kalktı; atıflar koşullu; boş ağaç çelişkisi bitti |
| v2.441 | `method` | UDF paragraf yapısı (boş satır = paragraf) |
| v2.442 | `origin` | Başlık “KAYIT KÖKENİ VE TESLİM BİLGİLERİ”; boş hâl |
| v2.443 | `packagingRecord` | Zarf giriş cümlesi açma/kapatma kaydına uyar |
| v2.444 | `embeddedInfo` | Başlık “(DOSYA ETİKETİ)”; panel/ipucu dili |
| v2.445 | `acquisition` | Write-blocker yalnız bilinirse; boş kayıt bölüm açmaz |
| v2.446 | `integrity` | Denetim; ürün davranışı değişmedi |
| v2.447 | `findings` | Denetim; ürün davranışı değişmedi |
| v2.448 | `readingText` | Başlık/metin ayrı paragraf; UDF tek paragraf |
| v2.449 | `speakers` | Denetim; ürün davranışı değişmedi |
| v2.450 | `speakerDurations` | Denetim; ürün davranışı değişmedi |
| v2.451 | `levels` | Denetim; ürün davranışı değişmedi |
| v2.452 | `answers` | Cevap metni üç çıktıda tek paragraf |
| v2.453 | `limits` | Paragraf + açık “sınırlılık yok” cümlesi + dosya etiketi |
| v2.454 | `conclusion` | UDF paragraf yapısı |
| v2.455 | `tech` | Denetim; ürün davranışı değişmedi |
| v2.456 | `handoverRecord` | Denetim; başlık 56.12 şablonuyla aynı |
| v2.457 | `fileInventory` | Boş envanter bölümü çizilmez |
| v2.458 | `custodyLog` | Boş günlük çizilmez; “Rapor tarihi” satırı çıktı |
| v2.459 | `notationKey` | Denetim; ürün davranışı değişmedi |
| v2.460 | `legalBasis` | Denetim; ürün davranışı değişmedi |
| v2.461 | `signature` | DOCX imza varsayılan adı tek kaynak |
| v2.463 | Belge tazeliği | README/özellik/analiz/plan: bölüm sayısı ve listesi 27 kayda çekildi; kod davranışı değişmedi |
| v2.464 | Varsayılan arşiv | `DEFAULT_ARCHIVED_SECTIONS = []`; yeni dosyada 27 bölüm açık ve ana raporda |
| v2.465 | Maddi unsurlar | Fizikî dosya → kalem → kayıt; dijital ortam → içerik + kayıt; bağ yoksa “belirtilmedi” |
| v2.466 | Aynı cihaz | `item.diskId` → edinim kalemin altında; aynı ortam ikinci kez yazılmaz |
| v2.467 | Kalem ↔ ortam bağı | Envanterde “fizikî kalem: 1. …”; iş akışı “N bağsız”; iki hazırlık önerisi |
| v2.468 | Deliller kaynakları | “Ses” → “Deliller”; paket fizikî kaleme bağlanır; UYAP ortam türü; manuel “Diğer kaynak” |
| v2.469 | Kaynak özeti | Fizikî kalem (bağlı/bağsız), dijital ortam, kayıt kaynak dağılımı; kayıt başlığında “Kaynak: …” |
| v2.470 | UYAP akışı | İş akışı 2. adım “Fizikî teslim / UYAP”; UYAP-only dosyada 3–4. adımlar UYAP der |
| v2.471 | Deşifre üstte | Kaynaklar “Kaynakları yönet” diyaloğunda; kayıt listesi + deşifre tam yükseklikte |
| v2.472 | Üst şerit kaldırıldı | “Kaynaklar” düğmesi kayıt başlığında; deşifre sayfanın en üstünde |
| v2.473 | Hazırlık + “git” | Kapsam/konu/cevapsız soru/sınırlılık/kapalı kritik bölüm sayılır; boş sayfa ve no-op gezinme bitti |
| v2.474 | Uyarı türleri + dil | `warningKind`; ham teknik hata yerine “Değerlendirme notu:”; 0 baytta biçim “Belirlenemedi” |
| v2.475 | Kapsam boşluğu | Git (sessiz hata yok) · Dinle (4 sn) · Bölüm ekle; otomatik bölme yok |
| v2.476 | Etiket | Artı işareti yerine düz “Bölüm ekle” |
| v2.477 | Sonuç dili | Sıfır sayım yok; “tamamı dinlenerek incelenmiştir”; makine taslağı ayrı |
| v2.478 | Maddi unsurlar | Yalnız fizikî teslim; dijital ortam tablosu envanterde |
| v2.479 | Kurum + üst yazı | “Kurumunuzun talebi…”, “Teknik İnceleme Raporu”, talep eden tekrarı yok |
| v2.480 | Yöntem | Yalnız yöntem; SHA-256 ilgili bölüme atıf; varsayılan metin uyarısı |
| v2.481 | Yöntem üçlü | İnceleme yöntemi + Bilimsel dayanak + Teknik dayanak; veriye dayalı taslak |
| v2.482 | Zaman/0 bayt | Dosya zamanları edinmede; 0 bayt “İncelenemeyen kayıtlar” tablosunda |
| v2.483 | Okuma metni | Sade başlık; durum yalnız onaylı değilse; zaman isteğe bağlı |
| v2.484 | Kapsam/dayanak/ağaç | Düzey destek verisi; hukuki dayanak beş paragraf; ├─/└─/│ ağaç |
| v2.485 | Ağaç gösterimi | Kısa kök; DOCX/UDF monospace; tam künye tabloda |
| v2.486 | Süreç haritası | Ayrı “Süreç” görünümü: 8 aşama, karar kapıları, “ŞİMDİ” kartı; rapora girmez |
| v2.487 | Süreç düzeltmesi | Kendi içinde kayar; yeni/arşivli dosyada harita sıfırdan çizilir |
| v2.488 | Arşiv düzeltmesi | Arşivli dosya aktif olmaz; yalnız arşiv varsa boş çalışma alanı açılır |
| v2.489 | Edinim ilerlemesi | Paket açma/doğrulama/kayıt fazları, sayaç ve dosya adı görünür |
| v2.490 | Kapsam | Kapsam kartı, kapsam paragrafı, incelenmeyen dosyalar, SHA-256 notu |
| v2.491 | Kapsam yazıları | Netleştirme talebi + kapsam dışı bildirim; UDF/DOCX |
| v2.492 | Risk/mevzuat | Disiplin riski, sicil/kod, SEGBİS, bir hafta; rapor kapsam yorumu |
| v2.493 | Kapsam yazısı | Önizleme penceresi + son oluşturma kaydı |
| v2.494 | Ön envanter | Envanter + uzmanlık yönlendirmesi; UDF/DOCX/önizleme |
| v2.495 | USB kimliği | VID/PID edinme aracında ve rapor cihaz hücresinde; okunamazsa boş (uydurulmaz) |
| v2.496 | Edinme 1.5 | Kimlik okuma isteğe bağlı; hata edinmeyi durdurmaz; hata dosyası + Enter |
| v2.497 | Edinme 1.6 | Kendini yükseltir; sürümlü zip; hata penceresi (MessageBox) |
| v2.498 | Edinim 0.2 | Native `edinim.exe` Release indirmesi; 1.6 yedek |
| v2.499 | Edinim 0.2.2 | USB VID/PID (SetupAPI); okunamazsa boş |
| v2.500 | Görünüm/komut kaydı | Ray `assets/views.js`; komutlar `assets/commands.js`; Beş çalışma alanı + Rehber; `01 / AKIS` numaraları kalktı; `shell.css` |
| v2.501 | Tek Dosya menüsü | Yeni/paket/birleştir/arşiv `#fileMenu` altında; üst şerit sadeleşti; klavye + Esc + dışarı tıklama |
| v2.502 | Dosya formu sayfada | `#caseFormTemplate` → sayfaya bir kez; bölüm navı; kapsam Dosya’da; çekmece kaldırıldı |
| v2.503 | Deliller kaynak/envanter | `sourcesDialog` kaldırıldı; kaynak kartları + özet + envanter `#sourcesPanel` içinde; kayıt/detay altta |
| v2.504 | İnceleme = deşifre | Kayıt listesi + deşifre `#view-audio` (İnceleme); Deliller `#view-evidence` yalnız kaynak/envanter; Sorular sekmesi |
| v2.505 | Rapor araç çubuğu | Belge · Kontrol · Çıktı grupları; `#reportDocActions` / `#reportOutputGroup`; Rehber ray başlığı |
| v2.506 | Depolama/platform | `assets/storage` + `assets/platform`; `app.js` doğrudan IndexedDB/indirme/pano çağırmaz; göç korunur |
| v2.507 | UI envanteri/ölçümü | `tools/ui-denetim.mjs`; 1440/1024/720/360; F1–F14; taban 69 kimlik; görünür tasarım değişmedi |
| v2.508 | Kabuk/gezinme | 360 px taşması (F2), `aria-current` (F8), odak halkası (F9); bulgular 69→60; masaüstü değişmedi |
| v2.509 | Formlar | Dosya kaydırma (F1/F5), ekip alanları (F3), etiketsiz kontroller (F6/F7), `button type` (F11); bulgular 60→47 |
| v2.510 | İnceleme dar ekran | F4 taşma, F10 çip kesmesi; 24 hücre ✓; bulgular 47→38 (E:0 U:0) |
| v2.511 | Tablo başlıkları | F14 `th scope` 117→0; rapor yüzeyi temiz; üç çıktı değişmedi; bulgular 38→18 |
| v2.512 | Katmanlar | 5 çekmece + 16 diyalog; rol/odak/tuzak/Esc/geri odak/kaydırma kilidi; katman sorunu 0 |
| v2.513 | Geri bildirim | Depolama/kayıt hatasında "Yeniden dene"; geçersiz paket uyarısı; boş durumlar; bulgular 18 İ |
| v2.514 | Erişilebilirlik | En küçük yazı 12 px, dokunma hedefi 24 px; 24 hücrede 0 bulgu |
| v2.515 | Performans + CSS borcu | 500 bölümde tuş başına 0,0 ms, kaydırma −98%, rapor −65%; 599 ölü CSS kanıtla silindi; 24/24 ekran aynı |
| v2.516 | UI regresyon kapısı | 24 hücre 0 bulgu; 16 diyalog + 5 çekmece 0 sorun; üç çıktı aynı; **kullanıcı onayı alındı (2026-12-02)** |
| v2.517 | Durum modeli ve ilk açılış | S0 karşılama; boş dosya açılmaz; `caseState`/`caseGate`/`nextStep`; durum ve çıktı kapıları; etiket birliği; `akis-denetimi --kati` 0 |
| v2.518 | Bilgi mimarisi ve tek ev | Ayarlar sadeleşti; toplu çözümleme İnceleme’de; metinler Rapor’da; notlar Dosya’da; işlem geçmişi durum çubuğunda; örnekler Yardım’da; ray duruma göre; `akis-denetimi` 0 |
| v2.519 | Dosya sekmeleri ve arayüz düzeltmeleri | Ayarlar sekme sızıntısı bitti; Dosya dokuz bölüm sekmeli; işlem geçmişi boşken nedenini söyler; Yardım örnekleri en üstte; not çekmecesi ferahladı |
| v2.520 | Görev akışı ve yönlendirme | “SIRADAKİ ADIM” kartı beş başlıkta; süreç “ŞİMDİ” kartı aynı kaynaktan; rapor kapısında tek birincil eylem; `akis-akis-testi` 35/35 |
| v2.521 | Sayfa başlığı kartı kaldırıldı | İnceleme/Rapor düzeni eski hâlinde; süreç “ŞİMDİ” ve rapor kapısı korundu; `akis-akis-testi` 28/28 |
| v2.522 | Genişletilmiş regresyon kapısı | Açık+koyu 48 + S0/taslak 16 = 64 hücre, 0 bulgu; araç tema/durum taraması kazandı |
| v2.523 | Görsel sadeleştirme | Üst şerit/durum çubuğu dört genişlikte tek satır; Dosya ilk sekme tek ekran (1440/1024/720); boş durum yönlendirmeleri |
| v2.524 | Dar ekran başlıkları | 360’ta başlık eylemleri alt satırda; kaynak paneli başlığı sarar; sürüm bildirimi kaydırılır |
| v2.525 | Dosya adı dikey kırılmıyor | 360’ta ad ve rozetler ayrı satırda; `ui-denetim` dikey metin kapısı 64 hücre 0 |
| v2.526 | İnceleme doğruluğu | Kapsam paneli listeyi itmez; %100’de “Kontrol tamam”; bozuk kayıt rapor tablosunda; akış 31/31 |
| v2.527 | Mükerrer kayıt raporu | Aynı SHA-256 tablosu; atlanan kopya adı korunur; “Mükerrer” rozeti; hazırlıkta muafiyet |
| v2.528 | Bakanlık yazıları | Süre uzatım, ek rapor, önceki rapor çelişkisi, uzman görüşü; ayrı UDF/DOCX; rapora girmez |
| v2.529 | Bakanlık yazısı alan denetimi | Künye ve yazı alanları ayrı eksik listesi; kırmızı çerçeve; ilk eksik alana odak |
| v2.530 | Bakanlık uyum matrisi | 32 ilke: 21 karşılanıyor, 5 kısmi, 6 uygulama dışı; mükerrer tablo üç çıktıda test |
| v2.531 | Mükerrer kayıt otomatik | İkinci yükleme kayıt açmaz; boş mükerrerler birleşir; liste bilgi kutusu; rapor iki adı taşır |
| v2.532 | Bölümlü mükerrerler | Aynı SHA-256 bölümlü olsa da tek kayıt; bölümler birincile; raporda tekrarlanmaz |
| v2.533 | Kalan usul yazıları | Görevlendirme/kapsam/soru, UYAP erişim, eksik belge; Bakanlık yazıları 7 |
| v2.534 | Yazılar merkezi | Kapsam + ön envanter + 7 Bakanlık yazısı tek listede; Dosya başlığından |
| v2.535 | UDF aralık/punto | SpaceAbove/SpaceBelow + 0.08; başlık 12/10, tablo 9, kapak 22, içindekiler 10.5 |
| v2.536 | Mobil yerleşim | İç kırpma/alt menü örtüşmesi/boş alt menü/44 px/16 px kapandı; denetim 96 hücre |
| v2.537 | Gezinme kabuğu | Hash rotası, geri/ileri, derin bağlantı, yenilemede yer; akış 49/49 |
| v2.538 | İkon + ipucu | `assets/icons.js` SVG; `.info-i` dokunmada açılır; akış 55/55 |
| v2.539 | Mobil rapor | A4 yatay kaydırılır; sıkışmaz; akış 57/57 |
| v2.540 | Çevrimdışı/kalıcılık | PWA + SW, persist, Wake Lock/Media Session; akış 63/63 |
| v2.541 | Bellek/paket | WAV blok okuma; 15 dk/120 MB dalga sınırı; paket boyutu uyarısı |
| v2.542 | Oynatma durumu | Tek kaynak; “Tüm kayıt”/“Bölümü dinle”; dar çubuk tek satır; akış 70/70 |
| v2.543 | Odak modu | Telefonda başlık/liste/araçlar katlanır; metin + çubuk kalır; akış 75/75 |
| v2.544 | Uzun etiket | Rozet/çip sarar; kart dışına taşmaz; uzun etiket stresi |
| v2.545 | Bakanlık uyumu | Sicil zorunlu; uzmanlık alanı kontrolü; hukuki dil uyarısı; araç beyanı |
| v2.546 | Bakanlık usul kontrolü | 7 maddelik kişisel usul listesi; rapora girmez, paketle taşınır |
| v2.547 | Yöntem/sonuç taslağı | Tamamlanmamış incelemeyi tamamlanmış gibi yazmaz; gerçek kontrol durumu |
| v2.548 | Sade rapor | 9 bölüm + cevaplar; teknik bölümler kapanır, veri silinmez |
| v2.549 | Tek tık taslak | Boş alanı doldurur, dolu alan onay ister |
| v2.550 | Takma ad | `aliasSeq` ile kayda sabit; deşifre ekranı rapor ad kuralını kullanır |
| v2.551 | Sade dil | Teknik sınırlılık terimi tek cümleyle; yalnız ölçülen |
| v2.552 | Sade envanter | 4 sütun; SHA/kanal/örnekleme gizlenir, veri korunur |
| v2.553 | Bağımsız nüsha | Kimliksiz yapı+dil; tam anonimleştirme değil |
| v2.554 | Profil aktarma | Yalnız düzen; dava verisi taşınmaz |
| v2.555 | Boş cevaplar | Soru yoksa gizli; açıkça açılınca not |
| v2.556 | Görevlendirme parçaları | Alt bölüm aç/kapat; Birleşik/Alt başlıklı |
| v2.557 | Bölüm ağacı | Ağaç + sütun çipleri |
| v2.558 | Sağ çekmece | Sol ağaç kaldırıldı; ayarlar çekmecede; alt numara ana numaraya uyar |
| v2.559 | Envanter parçaları | 6 parça; eski sütun paneli kapalı |
| v2.560 | Parça düzeni | Parça sütunları/sıra/numara; eski sütun paneli kaldırıldı |
| v2.561 | Bütünlük + seviye | Parçalı bölümler |
| v2.562 | Tablo bölümleri | Altı tablo bölümünde parçalar |
| v2.563 | Konuşmacı/muhafaza/ambalaj | Parçalı bölümler |
| v2.564 | Bulgular | Parçalı bölüm |
| v2.565 | Kalan bölümler | Tüm bölümler parçalı |
| v2.566 | Kapak | 12 alan tek tek açılır/kapanır |
| v2.567 | Künye | 11 alan tek tek açılır/kapanır |
| v2.568 | Kapak hizası | UDF tablo çerçevesi |
| v2.569 | Görevlendirme metni | Paragraf yapısı |
| v2.570 | Envanter | Takma ad birliği + mükerrer parçası |
| v2.571 | Teslim tutanağı | Üç parça |
| v2.572 | Rapor düzeni | Dengeli yerleşim |
| v2.573 | Seviye/dayanak | Metin sadeleşti |
| v2.574 | Zaman kodu | Biçim birliği |
| v2.575 | Kısa bölüm adları | Arayüzde kısa adlar |
| v2.576 | Dosya adı | Rapor no + 85/13 notu |
| v2.577 | Tam rapor | Tek dosya |
| v2.578 | Üst yazı + rapor | Tek DOCX |
| v2.579 | Üst yazı + rapor | Tek UDF |
| v2.580 | Soru alanı | Yazarken odak korunur |
| v2.581 | UDF | Sayfalama + kapak alanı |
| v2.582 | Uyarılar | Sayfayı itmez |
| v2.583 | Konuşmacı atama | Tek tık |
| v2.584 | Hızlı düğmeler | Dar ekranda sarar |
| v2.585 | Üst üste konuşma | O tuşu |
| v2.586 | Spektrogram | Kanal bazlı |
| v2.587 | Dinleme | Stereo mid/side |
| v2.588 | Dar ekran | Kanal açılır listesi |
| v2.589 | Dalga formu | Kanal bazlı + ikon düğmeler |
| v2.590 | Dinleme şeridi | İkonlar + belirgin L/R |
| v2.591 | Filtre çipleri | İkon |
| v2.592 | Zaman çizelgesi | Konuşmacı renkli |
| v2.593 | Rapor | Konuşmacı zaman çizelgesi |
| v2.594 | Odak modu | Zaman imleci |
| v2.595 | Rapor | Zaman çizelgesi tablosu kaldırıldı |
| v2.596 | Canlı gözlem | Konuşmacı şeridi, üst üste göstergesi, canlı satır, çakışma bandı, “Ortam sesi” filtresi |
| v2.597 | Rapor grafiği | Konuşmacı–metin zaman grafiği; varsayılan kapalı; üç çıktı aynı |
| v2.598 | UDF görünürlüğü | Hücrede S1/S2 kodu, tam çerçeve, blok özeti |
| v2.599 | Üst üste satırı | “Üst üste” satırı S1+S2; aralık özeti |
| v2.600 | Çubuk grafik | 60 karakter monospace şerit; tablo yok; `#`/`X` |
| v2.601 | PNG grafik | HTML/DOCX/UDF aynı PNG; UDF’de `<image imageData>` |
| v2.602 | Sade grafik | Kod+zaman PNG içinde; ek metin yok |
| v2.603 | Yazı standardı | Görsel içi yazılar küçük; legend + tek satır not |
| v2.604 | KOD/ETİKET | Grafik üstünde KOD | ETİKET tablosu |
| v2.605 | Satır etiketleri | “S1 KİRACI” görselde; ayrı tablo yok |
| v2.606 | Etiket aynen | Büyük harfe çevrilmez; küçük harf desteği |
| v2.607 | Atanmamış satır | “Konuşmacı belirtilmedi” + eşleşmeyen etiket |
| v2.608 | Bulgular alt parçaları | 8 parça ayrı aç/kapat; kompakt ayar satırları |
| v2.609 | Bulgular hiyerarşisi | Kayıt bloğu grubu + girinti |
| v2.610 | Bölümler sayfası | 16 px kutular; sayfa kaydırma |
| v2.611 | Detay odağı | Tam ekran deşifre paneli (⤢/Esc) |
| v2.612 | Zaman çizelgesi | Tıkla/sürükle; ←/→; Home/End |
| v2.613 | Konum senkronu | Liste/detay/şerit birlikte; S1/S2 etiketi |
| v2.614 | Telefon zili ayrı işaret | `phoneRing` + `[telefon zili]`; menü açıklamaları; GÖZLEM sütunu kapalı notu |
| v2.615 | Hassas duruş + ince sınır | rAF ile bölüm sonunda tam duruş; 0,01/0,05/0,1 sn adım |
| v2.616 | Detay odağı menüleri | Etiket/gözlem menüleri tıklanabilir; backdrop + uyarı şeridi katmanı |
| v2.617 | Konuşmacı atamalarını temizle | Eski ad/kimlik/otomatik bayrak; bölme taşımaz |
| v2.618 | Rapor bölümlerinde tek durum | Açık/kapalı/arşiv/EK/parçalar/veri yok; güvenli toplu aç/kapat |
| v2.619 | Tek çıktı menüsü | Birincil UDF + “Çıktı” menüsü; kapsam etiketleri |
| v2.620 | Önizleme ekrana sığar | Sığdır + görünür Sürekli/Sayfalı + sayfa gezinme |
| v2.621 | Bölüm düzenleyici üç bölüm | Durum / İçerik / Tablolar; tek tık çözüm |
| v2.622 | Kontrol modu kilidi | Yapı kilitli; belge araçları tek menüde |
| v2.623 | Belge yapısı | Üst yazı → EK-1 → EK-2…; “Rapora al” |
| v2.624 | Önizleme yakınlaştırma | − / % / + / Sıfırla; %75–%200; yalnız ekran |
| v2.625 | Üst yazıda da yakınlaştırma | Ortak zoom; çubuk etkin belgeye bağlı |
| v2.626 | Gerçek yakınlaştırma | Kâğıt büyür, düzen sabit, yatay kaydırılır; “Sığdır” kaldırıldı |
| v2.627 | Üst yazı sahaya yayılır | Dar 920 px kutu kaldırıldı; raporla aynı zoom |
| v2.628 | Sabit iskelet kaydırılır | İskelet sticky + kendi içinde kayar; 28 bölüm erişilir |
| v2.629 | Mükerrer kayıt bütünlüğü | GRUP tablosu; hash normalizasyonu; otomatik birleştirme yok; silme güvenliği |
| v2.630 | Mükerrerler inceleme dışı | Hazırlık yalnız birincili sayar; gizli liste; elle birleştirme |
| v2.631 | Mükerrerler kontrolden çıktı | Doğrulama/teslim kontrolü mükerreri saymaz; rota birincile |
| v2.632 | GÖZLEM kapalı notu yok | Sütun kapalıyken ek açıklama basılmaz |
| v2.633 | Sınırlılıklar sade dil | Yalnız zorlaştıran durumlar; nötr ölçüm satırları yok |
| v2.634 | Kapsam tekrarı kapandı | 56.12 paragrafı varsayılan kapalı; eski dosya göçü |
| v2.635 | 56.12 tam adı tek yerde | Künye + hukuki dayanak; atama notu kodu tekrarlamaz |
| v2.636 | Kapsam parçası göçü | Eski dosyada açık parça bir kez kapatılır |
| v2.637 | Kapsam paragrafı kodu tekrarlamaz | Alan yalnız künye + hukuki dayanakta |
| v2.638 | Zaman sütunu içeriğe göre genişler | Deşifre + konuşmacı; 1440 px'te tek satır |
| v2.639 | Zaman sütunu tam metin kadar | v2.638 fazla genişliği düzeltildi; 196 px, tek satır |
| v2.640 | Zaman sütunu + kısa başlıklar | Sabit yüzde yok; KOD · ETİKET · DURUM |
| v2.641 | İmza alanları tek tek | Altı alan aç/kapat + sıra + başlık; üç çıktı |
| v2.642 | Kapak/künye tarih-süre | Görevlendirme tarihi, verilen süre, rapor tarihi; kurum büyük harf |
| v2.643 | İmza yöntemi | Islak/e-imza; e-imzada bilgi satırı; aç/kapat |
| v2.644 | Resmî yazışma dili | Edilgen metin; iki yana yaslı + girinti |
| v2.645 | Sabit önizleme + belge araçları | Çubuk sticky; menü görünür alanda |
| v2.646 | Üst/alt yazı köşeleri | Sol üst/sağ üst/sol alt veri veya metin |
| v2.647 | Deşifre sütun dengesi | Zaman dar; ETİKET geniş; başlık “ZAMAN” |
| v2.648 | İkinci kapak görünümü | Klasik / künye tablosu; içerik aynı |
| v2.649 | Yöntem üç alt parça | Yöntem / bilimsel / teknik ayrı aç/kapat |
| v2.650 | Sütun genişliği elle | Yüzde olarak; boş otomatik; sıfırla |
| v2.651 | Künye sırası + büyük harf | Panel sırası çıktıya yansır; başlıklar büyük harf |
| v2.652 | Yöntem dili | “Otomatik çözümleme” → “ön taslak”; mükerrer envanterde |
| v2.653 | Yöntem uçtan uca | 7 paragraf; üst üste/mükerrer/kontrol/teslim; sonuç atfı |
| v2.654 | Sade dil sözlüğü + usul notu | Teknik terimler tablosu; ek rapor/itiraz notu |
| v2.655 | Raporda uygulama dili temizliği | GÖZLEM sütunu/Gözlem işaretle/açıkken çıktı |
| v2.656 | Kişisel nitelik sütunları kapalı | CİNSİYET/YAŞ/PERDE varsayılan kapalı; sade tanımlar |
| v2.657 | Okuma metni kompakt | Aynı satır; düzen/kod/etiket/zaman seçilebilir |
| v2.658 | Rapor ayarları sadeleşti | Ara katman kaldırıldı; sütun sırası ← → |
| v2.673 | Kapak/künye | Ortak alanlar; her alan aç/kapat + sıra; başlık/içerik hizası; mükerrer tablo sadeleşti |
| v2.672 | Deliller kaydırma | Kaynaklar + delil görselleri birlikte kayar; sayfa kilitlenmez |
| v2.671 | Delil görselleri | Tek liste; ilgili kayıt seçimi; rapora ekleme; incelemede yalnız o kayda bağlı; silme geri alınır |
| v2.670 | Görsel bağlam | Yalnız seçili kaydın videosu; kare üstte; sağ liste kayar; boyut dörtlü/üçlü/ikili/tek/tam sayfa; künye alanları aç/kapat |
| v2.669 | Görsel bağlam | Delil resimleri + video karesi; iki sütun; rapor boyutu üçlü/ikili/tek/tam sayfa; EK-N |
| v2.668 | Görsel bağlam | Video karesi/görsel; kaynak+zaman+SHA-256; isteğe bağlı bölüm, varsayılan kapalı; EK-N; görüntü içeriği incelenmez |
| v2.667 | Kısa taslak | Yöntem/sınırlılık/sonuç için tek paragraf özet |
| v2.666 | Hukuki atıf denetimi | Disiplin 6754 m.13 + Yön. m.48/62; e-imza HMK m.445/2 + Yön. m.85/13 |
| v2.665 | Dizin ağacı kâğıt düzeni | Tür özeti, [R]/[V]/[S]/[D], sağa yaslı sütun, tarih çipleri |
| v2.664 | Dizin ağacı ayrıntıları | Kökte özet, klasörde dosya sayısı; boyut/sayı/açıklama/süre aç/kapat |
| v2.663 | Grafik DOCX sınırı | Grafik metin alanına küçültülür; çerçeveli tabloda, boşluklarla |
| v2.662 | Süre birimi + rapor kilidi | Süre “16 dakika 27 saniye”; kontrol edilmemiş bölüm varken UDF/DOCX ve teslim kapalı |
| v2.661 | Üst üste ≠ sınır hatası | Bilinçli çakışma sınır hatası sayılmaz; aynı konuşmacı/yinelenme kontrol ister; ⇄/⚠; hızlı onay engellenmez |
| v2.660 | Rapor metinleri veriden | Yöntem iş akışı + süre/boyut; mükerrer yalnız varsa; ayrı zaman satırları; sonuç toparlayıcı; hukuki dört parça; bulgular adları/sırası; envanter tarih sütunları |
| v2.659 | Okuma ayarları bölümünde | Alanlar’dan çıktı; başlık alanları parça |
| v2.645 | Sabit önizleme + belge araçları | Çubuk sticky; menü görünür alanda |
| v2.643 | İmza yöntemi | Islak/e-imza; e-imzada bilgi satırı; aç/kapat |

Kararlar: `docs/RAPOR_BOLUM_ANALIZI.md` **§8** (bağlayıcı) ve **§9** (uygulama günlüğü).

---

## 3. Kanonik sıra (29 kayıt)

| # | Anahtar | Başlık | Varsayılan | Numara (varsayılan) |
|---|---|---|---|---|
| 1 | `cover` | KAPAK | kapalı | — |
| 2 | `contents` | İÇİNDEKİLER | kapalı | — |
| 3 | `summary` | RAPOR ÖZETİ | kapalı (yeni dosyada açık) | — |
| 5 | `identity` | KÜNYE | açık | 1 |
| 5 | `assignment` | GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI | açık | 2 |
| 6 | `questions` | BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR | açık | 3 |
| 7 | `examinedItems` | BİLİRKİŞİDEN GÖZLEMLENMESİ VE İNCELENMESİ İSTENEN MADDİ UNSURLAR | açık | 4 |
| 8 | `method` | İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR | açık | 5 |
| 9 | `origin` | KAYIT KÖKENİ VE TESLİM BİLGİLERİ | açık | 6 |
| 10 | `packagingRecord` | ZARF/AMBALAJ AÇMA, KAPATMA VE MÜHÜRLEME TUTANAĞI | açık | 7 |
| 11 | `embeddedInfo` | DOSYAYA GÖMÜLÜ BİLGİLER (DOSYA ETİKETİ) | açık | 8 |
| 12 | `acquisition` | DELİL EDİNME VE DOĞRULAMA | açık | 9 |
| 13 | `integrity` | ORİJİNALİN KORUNMASI VE BÜTÜNLÜK KAYDI | kapalı | — |
| 14 | `visualContext` | KAYIT ORTAMINA İLİŞKİN GÖRSEL BAĞLAM | kapalı | — |
| 15 | `findings` | KAYIT BAZINDA BULGULAR VE DEŞİFRE | açık | 10 |
| 16 | `readingText` | OKUMA METNİ | açık | 11 |
| 17 | `speakers` | KONUŞMACILAR | açık | 12 |
| 18 | `speakerDurations` | KONUŞMACI SÜRELERİ | açık | 13 |
| 19 | `levels` | SES SEVİYESİ VE KIRPILMA ÖLÇÜMÜ | açık | 14 |
| 20 | `answers` | GÖREVLENDİRME SORULARINA CEVAPLAR | açık | 15 |
| 21 | `limits` | ANLAŞILABİLİRLİK VE TEKNİK SINIRLILIKLAR | açık | 16 |
| 22 | `conclusion` | GEREKÇELİ SONUÇ | açık | 17 |
| 23 | `tech` | TEKNİK ÖZELLİKLER VE İNCELEME ORTAMI | kapalı | — |
| 24 | `handoverRecord` | MATERYAL TESLİM VE İADE TUTANAĞI | açık | 18 |
| 25 | `fileInventory` | DOSYA TEKNİK ENVANTERİ | açık | 19 |
| 26 | `custodyLog` | ZİNCİRLEME MUHAFAZA / İŞLEM GÜNLÜĞÜ | açık | 20 |
| 27 | `notationKey` | DEŞİFRE GÖSTERİM ANAHTARI | açık | 21 |
| 28 | `legalBasis` | HUKUKİ VE YÖNTEMSEL DAYANAKLAR | açık | 22 |
| 29 | `signature` | İMZA VE ALT BİLGİ | açık | — |

- **Numara türetilir:** çizilen (veri olan/açık) bölüme göre; boşluk kalmaz.
- **Numarasız:** `cover`, `contents`, `summary`, `signature` — numarayı kaydırmaz.
- **Eski dosya:** `s1…s6`, `kapak`, `toc` alias ile okunur (`REPORT_KEY_ALIASES`).

---

## 4. Bölüm turu tamamlandı — #4→#27 (v2.437–v2.461)

Kullanıcının talimatıyla #4 `assignment` → #27 `signature` arasındaki tüm bölümler
tek tek denetlendi. Her bölümde açık/kapalı/veri yok hâli, üç çıktı eşitliği,
numara/sıra, kırpma, dil ve test ölçütleri uygulandı; değişiklik gereken bölümlerde
kıran test önce yazıldı. Yeni bir tur için kullanıcı talimatı beklenir.

### Yeni turda uygulanacak kontrol listesi

### Her bölümde yapılacak kontrol (eksiksiz)

1. **Açık hâl:** veri varken üç çıktıda (HTML/DOCX/UDF) **birebir aynı** metin mi?
2. **Kapalı hâl:** bölüm kapatılınca **üç çıktıda da yok** mu; numara boşluğu kalmıyor mu?
3. **Veri yok hâli:** bölüm düşüyor mu **veya** nedeni yazıyor mu? Uydurma “—” yok.
4. **Başlık:** tek kaynaktan mı; tür-farkında (kurum) doğru mu; kullanıcı başlığı korunuyor mu?
5. **İçerik:** her satır gerçek alandan mı; boş alan satırı basılmıyor mu?
6. **Tekrar:** aynı bilgi başka bölümde tekrar ediyor mu (kaynak/atıf ayrımı)?
7. **Sıra/numara:** gövde, içindekiler ve iskelet aynı sırayı/numarayı veriyor mu?
8. **Sayfa/tasarım:** uzun hücre sarıyor mu; kırpma yok; tablo başlığı yineleniyor mu?
9. **Dil:** terim tutarlı; tarih/sayı Türkçe biçim; mevzuat künyesi doğrulanmadan yazılmıyor.
10. **Test:** kıran test önce yazıldı mı; üç çıktı eşitliği ve boş/kapalı hâller kapsanıyor mu?

### Tanım: “bitti”

- **Önce kıran test** (düzeltme yokken KALDI), sonra düzeltme.
- **Üç çıktı eşitliği** (HTML/DOCX/UDF birebir).
- **Tek kaynak** (metin `REPORT_TEXT`/`defaultTextFor`, satır üreticisi tek fonksiyon).
- **Açık/kapalı/veri yok** üç durum testli.
- **Sürüm zinciri:** `APP_VERSION`, `index.html` altı `?v=`, `version.json`,
  `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `AGENTS.md`, `VERSION_NOTICES`, metin envanteri.
- `bash tools/test.sh` **yeşil**.
- **Commit (Türkçe) + push + canlı doğrulama** (`git ls-remote`, Pages `built`,
  canlı `version.json`).
- Kullanıcıya **ne kazandığını** yaz (CHANGELOG “KULLANICI NE GÖRECEK” + yardım ekranı).

> Değişiklik gerekmeyen bölümde: sürüm açmadan tek satır gerekçe yaz (kullanıcı onayı var).

---

## 5. Sürüm haritası

**Web UI sağlamlaştırma turu kapandı (v2.507–v2.623).** Envanter (v2.507),
kabuk/gezinme, formlar, dar ekran, tablo başlıkları, katmanlar, geri bildirim,
erişilebilirlik, performans/CSS borcu, UI regresyon kapısı (96 hücre, 0 bulgu),
durum modeli, bilgi mimarisi, görev akışı, mobil yerleşim, gezinme kabuğu, PWA,
oynatma/dinleme, rapor çıktıları ve parça turu tamamlandı.
`akis-denetimi --kati` 0; `ui-denetim --kati` 96 hücre 0; akış testi 196/196. **v2.629–v2.642:** mükerrer bütünlüğü, GÖZLEM notu, sınırlılık metinleri, 56.12 tekrarının tek yere indirilmesi ve zaman sütununun metne tam oturması.
**Tauri ertelendi**; bu turda masaüstü çalışması yapılmaz. Ayrıntı ve kabul
ölçütleri `docs/SAYFA_DUZENI_PLANI.md` §7; sürüm geçmişi `CHANGELOG.md` ve
`docs/YOL_HARITASI.md` dosyalarındadır.

Sıra bozulmaz; tabloda yer darsa yalnız sürüm numarası artar.

---

## 6. Nerede ne var

| Konu | Yer |
|---|---|
| Bölüm tanımı, sıra, alias, göç | `assets/schema.js` (`REPORT_SECTION_DEFS`, `REPORT_BODY_ORDER`, `REPORT_KEY_ALIASES`) |
| HTML/DOCX/UDF üreticileri | `assets/app.js` → `renderReport`, `docxXml`, `udfDocument` |
| Satır üreticileri | `originRows`, `reportIdentityRows`, `reportCoverModel`, `reportTocLines`, `integrityRows`, `levelRowsForCase`… |
| Metinler | `assets/app.js` → `REPORT_TEXT`, `defaultTextFor` |
| Bölüm aç/kapat/arşiv | `reportSectionOn`, `reportSectionArchived`, `reportBlockRenders` |
| Rapor grafiği (PNG) | `speakerGraphModel`, `speakerGraphPng`, `speakerGraphHtml/Docx`; UDF `addImage`, DOCX `docxGraphImage` |
| Konum senkronu | `syncPlaybackPosition`, `attachWave` (dalga), `attachSegWave` (bölüm dalgası), `attachSegmentSpectrogram`, `drawSpeakerTimeline` |
| Detay odağı | `setDetailFocus`; CSS `body.detail-focus`; düğme `[data-detail-focus]` |
| Testler | `tools/rapor-tutarlilik-testi.mjs` (üç çıktı), `tools/birim-testleri.mjs`, `tools/sema-testi.mjs`, `tools/tasarim-testi.mjs`, `tools/surum-testi.mjs` |
| Performans / CSS borcu | `tools/performans-testi.mjs`, `tools/css-borcu.mjs`; `docs/PERFORMANS.md`, `docs/CSS_BORCU.md` |
| Analiz/kararlar | `docs/RAPOR_BOLUM_ANALIZI.md` §8–§9 |
| Bilinen sorunlar | `docs/BILINEN_SORUNLAR.md` (§6: UI ile belge görsel farkı — ertelendi) |

---

## 7. Sonraki oturum / açık noktalar

> Güncel liste: [`KALAN_ISLER.md`](KALAN_ISLER.md).

1. **Bu oturumda kapananlar (v2.596–v2.613):** canlı konuşmacı şeridi + ortam sesi filtresi; raporda konuşmacı–metin zaman grafiği (önce tablo, sonra çubuk, sonra PNG; UDF `<image>`); Bulgular 8 alt parça + hiyerarşik/kompakt ayarlar; bölüm listesi sayfa kaydırma; detay odağı; zaman çizelgesinde tıkla/sürükle; konum senkronu; S1/S2 etiketiyle ilk bölüme gitme.
2. **Bekletilen (kullanıcı isteği):** **Bulgular ayarları** hiyerarşisi/parçaları üzerinde çalışma şimdilik durdu. Yeniden açılınca: kayıt kayıt (yalnız KAYIT-02) özelleştirme, parça başlıklarının sadeleştirilmesi, alt parça sırası.
3. **Sıradaki aday — Gerçek cihaz doğrulaması.** iPhone/Android’de PWA, dokunma, çevrimdışı ve uzun kayıt; kalan uyum denetimi. **Kullanıcı onayına tabidir.**
4. **Rapor grafiği:** üç çıktıda aynı PNG doğrulandı; **gerçek UYAP editöründe** görsel/yerleşim kontrolü kullanıcıda. `udf-js` referansı: `<image imageData>` + U+FFFC.
5. **Konuşmacı şeridi:** blok seçimi (tıklayınca bölümü seçme) ve sınır önizlemesi sonraki aday; şu an tıklama konum + senkron yapıyor.
6. **Depolama:** sayfa yenileme yazmaz; stale IndexedDB kullanıcı verisi değildir, elle silinmez. Küçültmek için önce paket oluştur.
7. **Rapor metinleri / üç çıktı / `schema.js`** bu turda değişmedi; sonraki sürümlerde de değişmemeli. **UI önizleme ile DOCX/UDF görsel farkı** (`docs/BILINEN_SORUNLAR.md` §6) ertelendi.
8. **Görsel/video/belge bağlamı — plan hazır.** `docs/GORSEL_VIDEO_DELIL_PLANI.md`: isteğe bağlı `visualContext` bölümü (varsayılan kapalı); mevcut “bölümü belge ekine taşı” ile EK-N; ses gömme yok; görüntü içeriği incelenmez. **Kod yok; kullanıcı onayı bekliyor.**

---

## 8. Değişmez kurallar (özet)

- Üç çıktı **aynı metni** üretir; biri değişirse üçü birlikte.
- **Uydurma yok:** ölçülmeyen değer yazılmaz; boş alan satırı basılmaz.
- **Rapor bilirkişi adına**; uygulama adı/sürümü çıktıda geçmez.
- **Mevzuat/standart künyesi** doğrulanmadan yazılmaz.
- **Kırpma yok** (`overflow:hidden` ile sessiz kesme yok); sığmayan öğe sarar.
- **Sessiz hata yok:** üretim/aktarım başarısızsa neden görünür.
- **Tek kaynak:** başlık, sütun, metin ve satır üreticisi tek yerden.
- **Bölüm parametriktir:** başlık düzenlenir, sütunlar açılır/kapanır, bölüm kapatılır.
- **Tek bölüm = tek sürüm**; konu bitmeden ikinciye geçilmez.
