# AKİS — Depo Notları (ajanlar için)

Bu dosya AKİS deposunda çalışan ajanlar için **kısa ve güncel** bağlam sağlar.
Tarihsel oturum notlarının tamamı `docs/ARSIV/AGENTS_TAM_GECMISI.md` dosyasındadır.
Buraya yalnız **bugün geçerli** durum, değişmez kurallar ve dosya haritası yazılır.
Amaç: her konuşmaya taşınan bağlamı küçük tutmak.

## DURUM

| | |
|---|---|
| Sürüm | **v2.982** (`assets/app.js` → `APP_VERSION`); canlıda |
| Testler | `bash tools/test.sh` → **6084 birim + 648 şema + 41 sekme + 35 bağlam + 42 gizlilik + 13 temel rapor** + rapor/sürüm/duzen/tasarım + sınırlılık denetimi yeşil; akış testi `node tools/akis-akis-testi.mjs` **601/601**; `ui-denetim --kati` 0; CSS ölü 0 |
| Git | `main` = `origin/main`; güvenli kopyalar `v2/2.715` … `v2/2.772`; `v2/2.808` … `v2/2.929`; **v2/2.982** = `adb0dbb`; **v2/2.981** = `6f7fada`; **v2/2.980** = `e9939f5`; **v2/2.979** = `cb7f97a`; **v2/2.978** = `fba6f62`; **v2/2.977** = `ec71c41`; **v2/2.976** = `b6e37df`; **v2/2.975** = `69417e2`; **v2/2.974** = `14d0977`; **v2/2.973** = `596a3ba`; **v2/2.972** = `0184714`; **v2/2.971** = `a2e6e73`; **v2/2.970** = `aed2638`; **v2/2.969** = `5d01d79`; **v2/2.968** = `cd206e0`; **v2/2.967** = `93f307f`; **v2/2.966** = `6f0cf64`; **v2/2.965** = `6088ec0`; **v2/2.964** = `01d6f7b`; **v2/2.963** = `625b0c3`; **v2/2.962** = `1c5b2ff`; **v2/2.961** = `c7a9fb5`; **v2/2.960** = `a472870`; **v2/2.959** = `fe65b10`; **v2/2.958** = `c8edf37`; **v2/2.957** = `d29975c`; **v2/2.956** = `280e8cc`; **v2/2.955** = `29f257b`; **v2/2.954** = `8b44701`; **v2/2.953** = `a76bc67`; **v2/2.952** = `15bef3c`; **v2/2.951** = `0d42667`; **v2/2.950** = `915b301`; **v2/2.949** = `52a404d`; **v2/2.948** = `a385832`; **v2/2.947** = `f7cb523`; **v2/2.946** = `f5100b9`; **v2/2.945** = `32bbceb`; **v2/2.944** = `f91e48d`; **v2/2.943** = `0c122b5`; **v2/2.942** = `d652f24`; **v2/2.941** = `076f409`; **v2/2.940** = `f6088aa`; **v2/2.931** = `b00eecf`; **v2/2.930** = `c6adc77`; **v2/2.929** = `1d4ed44`; **v2/2.928** = `e1f8209`; **v2/2.927** = `f357530`; **v2/2.926** = `06e77a7`; **v2/2.925** = `e55b01e`; **v2/2.924** = `15a309a`; **v2/2.923** = `88bf0cf`; **v2/2.922** = `631d741`; **v2/2.921** = `0dd1d72`; **v2/2.920** = `a6dc9a8`; **v2/2.919** = `5a9fd71`; **v2/2.900** = `c89e907` |
| Canlı | <https://azmisahin-gov.github.io/akis/> → `version.json` = **2.982**; canlı `APP_VERSION` = 2.982, SW `VERSION` = 2.982, `index.html` `?v=2.982` (6 parametre); eşzamanlı iç içe (↳) + açıklama canlıda (2026-12-31) |
| Açık konu | **Eşzamanlı: ayrı tablo kaldırıldı, ↳ açıklaması (v2.982, tamam):** Ayrı “Eşzamanlı konuşmalar” (yan yana) tablosu kaldırıldı (akışı bozuyor, sayfa çoğaltıyordu). “Eşzamanlı bölümler: İç içe (↳ girintili)” korunur; açıkken çakışan komşu satırın zamanına ↳ eklenir ve tablonun altına tek satır açıklama gelir. Üç çıktı aynı; veri değişmez. Test: 6084 birim. **Eşzamanlı konuşma gösterimi (opsiyonel) (v2.981, tamam):** Bulgular → Bölüm ayarları → Görünüm’de iki seçenek (varsayılan kapalı): “Eşzamanlı bölümler: İç içe (↳ girintili)” (çakışan komşu satırın zamanına ↳) ve “Eşzamanlı tablosu: Yan yana tablo ekle” (kayıt altına ÇAKIŞAN ARALIK · KONUŞMACI A · KONUŞMACI B tablosu). Ölçümden türer; elle etiket gerekmez; üç çıktı aynı; veri değişmez. Test: 6087 birim. **Kapsama paneli düzeldi + eşzamanlı gözlem eşitleme (v2.980, tamam):** Kapsama paneli başlığı/Kapat yapışkan, panel her açılışta baştan başlar. Beyan geçersiz/hiç-verilmemiş/verilmiş ayrılır; “Dinledim” yalnız kişisel liste. “Sıradaki iş”te “Eşzamanlı gözlem eksik” (Tümünü işaretle) ve “Eşzamanlı işareti fazla” (Fazla işaretleri kaldır) ile işaretler ölçümle eşitlenir. Test: 6079 birim. **Sınırlılık: kapsam dili + eşzamanlı yalnız ölçümle (v2.979, tamam):** Kapsam cümlesi “%91 bölümlere ayrıldı; kalan %9 (800 aralık, 09:54)”; beyan varsa “dinlenmiş; konuşma yok”, yoksa “ayrıca değerlendirilmelidir”. Eşzamanlı konuşma yalnız ölçümle (zaman çakışması); manuel gözlem işareti ve 998/756/278/720/36 kesişimleri rapora girmez. Kapsam panelinde “Tüm kayıtlarda beyan ver” tek tık. Test: 6075 birim. **Kırpılma tek parça (v2.978, tamam):** Kırpılmayla ilgili her şey tek “Kırpılma” parçasında (ölçüm cümlesi + kayıt + ilk an + bölüm + nokta/örnek + ≈süre). Parça varsayılan AÇIK; kırpılma yoksa çizilmez; kapatılır ve ↑/↓ ile taşınır. Kırpılma “Ölçülen sınırlılıklar” listesinden çıktı. Test: 6074 birim. **Kırpılma konumu: kayıt, bölüm, saniye (v2.977, tamam):** Seviye ölçümü kırpılmanın ilk anını (saniye) ve nokta sayısını kaydeder; “Tepe kırpılma” satırı “ilk 00:12:34 civarı (N nokta)” yazar; “Kırpılma konumu” parçası kayıt + ilk an + varsa bölümü yazar. Eski ölçümde zaman yoktur; Rapor → Kontrol “Kırpılma zamanı ölçülmedi” der, “Tüm ölçümleri yap” ile bir kez yenilenir. Test: 6073 birim. **Sınırlılık bölümü tipografisi tutarlı (v2.976, tamam):** Sınırlılıklar parçaları aynı yapıda (kalın etiket satırı / h4) ve aynı yazı boyutunda; “Ölçülen sınırlılıklar” maddeleri artık üç çıktıda da gövde boyutunda, normal (önce ekranda büyük, çıktıda küçük+italikti); giriş paragrafı diğerleriyle aynı boyutta; “Kapsam paragrafları” → “Kapsam”. Test: 6069 birim. **Sınırlılık tutarlılığı (v2.975, tamam):** Metinsiz bölümlerin tamamı “anlaşılmadı” ise sınırlılıkta artık iki kez aynı sayı yazılmaz (“18 … 18”); ikinci cümle yalnız onaylı/belirsiz metinsiz bölüm varsa çıkar. “Dosyaya gömülü bilgi” sınırlılığı yalnız ilgili bölüm görünürken yazılır. “Kırpılma konumu” parçası açılınca kırpılmanın ölçüldüğü kaydı otomatik yazar. Denetim kırpılma bulgusu özgün ad modunda bile takma ad kullanır (dosya adı sızmaz). Test: 6068 birim. **Kısa ses (öksürme, gülme) artık “problem” değil (v2.974, tamam):** Metni yalnız kısa konuşma-dışı ses etiketinden (öksürme, gülme, alkış, ağlama, dil şaklatması) oluşan veya “konuşma yok” gözlemi taşıyan bölümler artık “onaylı ama metinsiz” problemi ve “anlaşılmadı” sayılmaz; sınırlılıkta “N bölümde konuşma yoktur; yalnız ortam sesi veya sessizlik duyulmuştur” diye anılır. Konuşma duyulup anlaşılamayanlar ([duyulmuyor], [anlaşılmıyor]) “Anlaşılmadı” işaretlenir. Test: 6060 birim. **Kırpılma konumu alanı ve yumuşak dil (v2.973, tamam):** Sınırlılıklara isteğe bağlı “Kırpılma konumu” alanı (`clippingNote`); not yalnız “Kırpılma konumu” parçası (varsayılan kapalı) açıkken rapora girer, kapalıyken yalnız yumuşak ölçüm cümlesi kalır. Kırpılma cümlesi yumuşatıldı: “kayıt sırasında bozulmuştur” yerine “ses sinyalinde kırpılma (tepe taşması) tespit edilmiştir”. Varsayılanı olmayan alanlarda “VARSAYILAN METİN” rozeti çıkmaz. Test: 6055 birim. **Sınırlılıklar düzeni (v2.972, tamam):** Ses tutarlılığı ölçüm notu “Ölçülen sınırlılıklar” listesine karışmaz; ayrı parça olarak ölçülen/açıklamadan sonra yazılır (varsayılan kapalı). Sınırlılıklar parçaları artık tanımlı sırayı ve kullanıcı ↑/↓ sırasını izler: giriş → ölçülen → açıklama → ses notu → kapsam → “Ek rapor ve itiraz” (en altta); önce sabit sıra vardı. Test: 6051 birim. **Denetim düzeltmeleri (v2.971, tamam):** Kapakta merci açık+doluysa “Künyede merci kapalı” uyarısı çıkmaz; Denetim kırpılma olan kaydı takma adıyla yazar (KAYIT-01); yöntem alanı boşsa “VARSAYILAN METİN” rozeti ve Kontrol satırı “Ayrıntılı taslak” yönlendirmesi. Test: 6045 birim. **Metinsiz bölüm tutarlılığı (v2.970, tamam):** “25 bölümde anlaşılabilir konuşma yok” sayısına girip “anlaşılmadı” işaretli olmayan bölümler (onaylı ama metni boş ya da yalnız `[anlaşılmıyor]` etiketli) önceden hiçbir listede görünmüyordu. Artık Rapor → Kontrol’de “Onaylı ama metinsiz bölüm (anlamlı söz yok)” satırı çıkar; “git ›” yalnız o bölümleri listeler; “Anlaşılmadı” 17’yi, bu satır kalan 8’i gösterir, toplam 25. Tek kural `hasMeaningfulTranscript` (`segBlankApproved` genişletildi). Sınırlılık cümlesi sadeleşti, “kararı gözden geçirilmelidir” eylemini yazar. Test: 6041 birim, akış 601/601, UI/app 0. **17/25 ayrımı ve ses tutarlılığı notu (v2.969, tamam):** “17 bölümde konuşma duyulmuş, sözler anlaşılamamış” ile “25 bölümde anlaşılabilir konuşma yok” ayrımı net; 17’si 25’in içinde, 8’i diğer. Otomatik ses tutarlılığı ölçümü varsayılan sınırlılık değil; istenirse “Ses tutarlılığı ölçüm notu” açılır. “36 saniyedir” yazımı. Test: 6037 birim, akış 601/601, UI/app 0. **Sınırlılık taslağı sayıları tekrarlamaz (v2.968, tamam):** “Ayrıntılı/Kısa taslak” ölçülen sayıları kopyalamaz; türleri anar ve “Ölçülen sınırlılıklar” listesine atıf yapar; alanda ipucu; “36 tanesi” gibi Türkçe ek düzeltmesi. Test: 6036 birim, akış 601/601, UI/app 0. **Soru yok metni düzenlenebilir (v2.967, tamam):** Sorular bölümünde “Soru yoksa yazılacak metin” alanı; varsayılan “Mahkemece tarafıma soru yöneltilmemiştir.”; merci türüne göre değişir; bilirkişi kendi metnini yazabilir. Test: 6032 birim, akış 601/601, UI/app 0. **Denetim raporu düzeltmeleri (v2.966, tamam):** Özet bulgu listesinden; saat/dakika parçaları ortak sayı değil; metinsiz final toplamı eklendi; künye merci, imza satırı, konuşmacı sütunları, köken/teslim arşivi ve gösterim anahtarı için ayrı bulgu; her bulguda “Git” düğmesi. Test: 6030 birim, akış 601/601, UI/app 0. **Denetim ve tanı raporu (v2.965, tamam):** Sol menüde “Denetim”; açık dosyadan kişisel veri içermeyen, salt okunur tanı raporu; bulgular engelleyen/uzman/öneri, veri özeti, kontrol durumu, rapor yapısı; panoya kopyala + Markdown/JSON indir. Test: 6020 birim, akış 600/600, UI/app 0. **Sınırlılık/sonuç tutarlılığı (v2.964, tamam):** Sınırlılık metni ölçülen sayıları tekrar ederse editör uyarır; sonuç ölçümleri sayıyla tekrarlamaz, Sınırlılıklar bölümüne atıf yapar; zaman çakışması benzersiz bölüm sayılır; 533/756 ve 20/24 kesişimi, “toplam süre üzerinden” kapsam ve “deşifreye alınan bölümler” dili eklendi; salt okunur `tools/sinirlilik-denetimi.mjs`. Test: 6000 birim, 13 temel rapor, akış 593/593. **Atölye temel rapor (v2.963, tamam):** Atölye iki modlu; “Temel Bilirkişi Raporu (Deneysel)” açık dosyadan otomatik hazırlanır, Yönetmelik asgari unsurlarını esas alır, eksikleri EKSİK rozetiyle gösterir, deşifre/zamanı korur, ayrı A4 yazdırma açar; ana raporun görünürlük ayarlarından bağımsızdır. Test: 12 temel rapor, akış 593/593. **Sınırlılıklar içerik düzeni (v2.962, tamam):** Giriş kısa; ölçülen maddeler önce, açıklama sonra; yer tutucu kalıp kaldırıldı; “Ek rapor ve itiraz” kısaldı; “%50’i” → “%50 kadarı”. **Sınırlılıklar gösterimi (v2.961, tamam):** Birleşikte parça başlıkları kalın; alt başlıklıda h4 ve sözcük tekrarı yok; parçalar açılıp kapanır. **Konuşmacı tablosu rol/dayanak/not (v2.960, tamam):** Kayıt konuşmacı tablosuna ROL · DAYANAK · NOT eklendi; boş “—”, sütunlar kapatılabilir. Test: 5984 birim. **Süre ve çizelge açıklaması (v2.959, tamam):** 1 sn altı süre “0,4 sn”; çizelge açıklaması yalnız açık etiketleri anar. Test: 5981 birim. **Yöntem gösterimi (v2.958, tamam):** Birleşik gösterimde lead etiketleri kalın; alt başlıklıda h4 ve sözcük tekrarı yok; parçalar açılıp kapanır. Üç çıktı aynı. **Bulgular sade (v2.957, tamam):** Kayıt satırı “Süre · Biçim · Bölüm”; birim ipucu ve “Deşifre bölümü” tekrarı kalktı, girişteki meta cümle çıkarıldı. Deşifre ve onay değişmez. **Maddi unsurlar tablo (v2.956, tamam):** Satır metni yerine tablo (TÜR · MARKA/MODEL · ETİKET · SERİ NO · KAPASİTE · MÜHÜR · DURUM); kapasite Türkçe; sütunlar açılıp kapanır; üç çıktı aynı. Test: 5972 birim. **Cihaz etiketi ayrı (v2.955, tamam):** Maddi unsurlarda “Marka / model” ve “Etiket / kod” (USB-01) ayrıldı; kod raporda yazar, köken ortam etiketiyle eşleşmeli. Kod boşsa rapor değişmez. Test: 5972 birim. **Etiket eşleşmesi uyarısı (v2.954, tamam):** Köken etiketi kalem/cihaz etiketleri havuzunda aranır; eşleşmezse Rapor → Kontrol uyarır (bağ kurulmasa da). Köken paneli mevcut etiketleri önerir. Veri değişmez. Test: 5969 birim. **Köken atfı + etiket uyarısı (v2.953, tamam):** Köken girişi bilgilerin dosya tutanağına/edinim kaydına dayandığını söyler; “(beyan)” bilirkişi beyanı değildir. Köken etiketi ile fizikî kalem etiketi farklıysa Rapor → Kontrol uyarır (veri değişmez). Test: 5967 birim. **Köken tablosu tekrarı kaldırır (v2.952, tamam):** Bütün kayıtlarda aynı olan köken sütunları tabloda yinelenmez; ortak bilgi üstte tek satırda, tabloda değişen sütunlar + KAYIT kalır. Tek kayıtta sadeleştirme yok; veri değişmez. Test: 5963 birim. **Tek terim eşzamanlı konuşma (v2.951, tamam):** Rapor ve ekran “eşzamanlı konuşma” der; yöntemdeki “üst üste” kalktı (göç metinleri PREV/LEGACY hariç). Süzgeç, rozet, O kısayolu, terim tablosu aynı sözcük. Test: 5953 birim. **Yöntem metni dengeli (v2.950, tamam):** Alan boşsa yedi başlık kısa paragraflarla yazılır (dengeli varsayılan); “Ayrıntılı taslak” eski uzun metni (DETAILED_METHOD), “Kısa taslak” tek paragrafı verir. Dosya boyutları Türkçe ondalıkla (“104,06 MB”). Test: 5952 birim. **Maddi unsurlar sade (v2.949, tamam):** Giriş cümlesi başlığı tekrar etmez; kalem satırında “seri no” ve “kapasite” yazar; kapasite Türkçe biçimde (“14688.00 MB” → “14.688 MB”, “1.54 GB” → “1,54 GB”); fizikî dosya satırı “durumu:”. Değer değişmez. Test: 5947 birim. **Soru yoksa dayanak cümlesi (v2.948, tamam):** “Soru yöneltilmemiştir” cümlesinin ardından konu/kapsam girildiyse “İnceleme, görevlendirme yazısında belirtilen konu ve kapsam esas alınarak yapılmıştır.” yazılır (kurumda “talep yazısında”). Bölüm varsayılan açık. Test: 5942 birim, akış 587/587. **Görevlendirme etiketi tek biçim (v2.947, tamam):** Bölümdeki dört parçanın etiketi aynı (kalın) yazılır; ilk satırdaki “Görevlendirme:” de etiket oldu (önce cümleye gömülü, normal yazıyordu). Terim türden gelir (kurumda “Talep”). Metin değişmedi; üç çıktı aynı. Test: 5938 birim, rapor tutarlılık yeşil. **Künye: son teslim + tarihli UDF (v2.946, tamam):** Künyeye “Son teslim tarihi” eklendi; “Erken teslim: 8 gün erken” → “Teslim durumu: Süresinden 8 gün önce” (geç: “sonra”, tam gününde: “Süresinde”). “Rapor tarihi” künyede varsayılan açık: UDF alt bilgi taşımadığı için tarihsiz kalıyordu (content.xml’de 0 kez; DOCX/HTML alt bilgide vardı); artık üç çıktı tarihli. Kapakta dueDate parçası var (varsayılan kapalı). Test: 5935 birim, akış 587/587, UI 0. **Rapor özeti sade dil (v2.945, tamam):** RAPOR ÖZETİ düz cümlelerle yazılır: “bölüm” bir kez açıklanır, sıfır olan sayı yazılmaz, her durum (onaylı, anlaşılmadı, belirsiz okuma, yeniden dinlenecek, makine, henüz dinlenmemiş) kendi cümlesiyle anlatılır, sayılar binlik ayırıcılıdır. Yöntem/sınırlılık/sonuç tekrar edilmez; üç çıktı aynı metni üretir. Birim 5929. **Kapak dikey hizası (v2.944, tamam):** Kapak düzenleyicisine “Dikey hiza: Üst / Orta / Alt” eklendi; klasik ve künye görünümünde çalışır. Varsayılan “Üst” (mevcut görünüm değişmez); üç çıktı aynı dikey boşluğu kullanır, metin değişmez. **Fizikî iade (v2.943, tamam):** Materyaller “İade edildi” ama “Fizikî dosya iade edildi mi?” “Hayır” ise satır “0 materyal iade edilmedi” demez; o alanı “Evet” yapıp tarih girmeyi söyler. Akış 587/587. **Teslim ekranı (v2.942, tamam):** Üst yazı tarihi rapor tarihini izler; elle yazılınca sabitlenir. Bakanlık usul kontrolünde işaretleme listeyi kapatmaz; sayaç yerinde güncellenir. Liste rapora/pakete girmez. Akış 587/587. **Dosya formu düğmeleri (v2.941, tamam):** “Bu dosyayı arşivle”, “Ekip üyesi ekle”, “Süreye göre hesapla” şablondan klonlanan formda ölüydü; `#casePageBody` delegasyonuyla çalışır. Akış 584/584. **Beyanlı sessiz kayıt (v2.940, tamam):** Hiç bölümü olmayan kayıt için “Boşlukları dinledim” beyanı verildiyse teslim kontrolünde “Bölümlenmemiş kayıt” satırı “Tamam”; Rapor → Kontrol hazırlığında uyarı çıkmaz; beyansız kayıt “Eksik”. Akış 581/581. **Dinlenmiş boşluk (v2.939, tamam):** “Boşlukları dinledim” beyanı varsa teslim kontrolünde “Tamam”, iş yükünde kalan iş değil; “Anlaşılmadı” notu bilgi. Akış 581/581. **Teslim listesi (v2.938, tamam):** “Rapor içeriği özeti” kapalı + “Teslim paketi” açık; iki taraf bağlantılı; kontroller kaldırılmadı, gruplandı. Akış 581/581.  Kalan ayrı konular: (1) düzenlenebilir yüzeylerde ekran maskeleme; (2) Large model canlı doğrulaması; (3) bellek tepe noktası; (4) ASR boşaltma; (5) dengesiz tırnak; (6) özet atölyesi terfi kararı. |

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

Biçim `MAJOR.MINOR`. **Güncel sürüm: v2.982.**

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
| Rapor asgari yapı analizi (56.12; bölüm/parça/piramit/ayar) | `docs/RAPOR_ASGARI_YAPI_ANALIZI.md` |
| Rapor ekranı değerlendirmesi ve sadeleştirme planı (v2.618+) | `docs/RAPOR_EKRANI_DEGERLENDIRME.md` |
| **Özet atölyesi değerlendirmesi (rapora terfi, kişi politikası, hukuki çerçeve)** | `docs/OZET_ATOLYESI_DEGERLENDIRME.md` |
| **Agent 2 devir kaydı** | `docs/AGENT_2_DEVIR.md` — yetenek/sınır, OpenHands uyumluluğu ve v2.546 başlangıç noktası |
| **Devir notu (yeni oturum ilk talimatı)** | `docs/DEVIR_NOTU.md` |
| **Edinim (native edinme aracı)** | [azmisahin-gov/edinim](https://github.com/azmisahin-gov/edinim) · v0.2.2 · devir: `docs/DEVIR_NOTU.md` |
| **Yerel ajan ortamı (Agent Canvas + DeepSeek)** | `docs/YEREL_KURULUM.md` |
