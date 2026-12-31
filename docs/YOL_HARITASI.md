# Yol Haritası

AKİS sürüm numarasını `MAJOR.MINOR` biçiminde tutar. Tek kaynak
`assets/app.js` içindeki `APP_VERSION` değeridir; arayüzdeki etiket oradan
yazılır. **Güncel sürüm: v2.982.**

Her güncellemede üç yer birlikte artırılır: `APP_VERSION`, bu dosyadaki ilgili
başlık ve `CHANGELOG.md`. Ayrıntılı sürüm geçmişi:
[`../CHANGELOG.md`](../CHANGELOG.md).

> **v2.982 Eşzamanlı: ayrı tablo kaldırıldı, ↳ açıklaması eklendi** (2026-12-31):
> Ayrı “Eşzamanlı konuşmalar” (yan yana) tablosu kaldırıldı (akışı bozuyor, sayfa çoğaltıyordu). “Eşzamanlı bölümler: İç içe (↳ girintili)” korunur; açıkken çakışan komşu satırın zamanına ↳ eklenir ve tablonun altına tek satır açıklama gelir. Okurken anlaşılır; ayrı tablo yok. Üç çıktı aynı.

> **v2.981 Eşzamanlı konuşma gösterimi (opsiyonel): iç içe + yan yana tablo** (2026-12-31):
> Bulgular → Bölüm ayarları → Görünüm’de iki seçenek (varsayılan kapalı): “Eşzamanlı bölümler: İç içe (↳ girintili)” ve “Eşzamanlı tablosu: Yan yana tablo ekle”. Eşzamanlı ölçülen zaman çakışmasından türer; elle etiket gerekmez; üç çıktı aynı; veri değişmez.

> **v2.980 Kapsama paneli düzeldi + eşzamanlı gözlem eşitleme** (2026-12-31):
> Kapsama paneli başlığı ve Kapat yapışkan; panel her açılışta baştan başlar (önce “6 boşluk” ve Kapat görünmüyordu). Beyan geçersiz/hiç-verilmemiş ayrılır; “Dinledim” işaretlerinin yalnız kişisel liste olduğu yazar. “Sıradaki iş”te “Eşzamanlı gözlem eksik” (Tümünü işaretle) ve “Eşzamanlı işareti fazla” (Fazla işaretleri kaldır) ile işaretler ölçümle eşitlenir.

> **v2.979 Sınırlılık: kapsam dili + eşzamanlı yalnız ölçümle** (2026-12-31):
> Kapsam cümlesi “%91 bölümlere ayrıldı; kalan %9 (800 aralık, 09:54)” diye netleşti; kalan aralıklar için beyan varsa “dinlenmiş; konuşma yok”, yoksa “ayrıca değerlendirilmelidir”. Eşzamanlı konuşma yalnız ölçümle (zaman çakışması) yazılır; manuel gözlem işareti ve 998/756/278/720/36 kesişimleri kalktı. Kapsam panelinde “Tüm kayıtlarda beyan ver” tek tık.

> **v2.978 Kırpılma tek parça (aç/kapat, taşı)** (2026-12-31):
> Kırpılmayla ilgili her şey tek “Kırpılma” parçasında (ölçüm cümlesi + kayıt + ilk an + bölüm + nokta/örnek + ≈süre). Parça varsayılan AÇIK; kırpılma yoksa çizilmez; kapatılır ve ↑/↓ ile taşınır (önce kapalı olduğu için taşıma görünmüyordu). Kırpılma “Ölçülen sınırlılıklar” listesinden çıktı.

> **v2.977 Kırpılma konumu: kayıt, bölüm, saniye** (2026-12-31):
> Seviye ölçümü kırpılmanın ilk anını (saniye) ve nokta sayısını kaydeder. “Tepe kırpılma” satırı “ilk 00:12:34 civarı (3 nokta)” yazar; “Kırpılma konumu” parçası kayıt + ilk an + varsa bölümü yazar. Eski ölçümde zaman yoktur; Rapor → Kontrol “Kırpılma zamanı ölçülmedi” der, “Tüm ölçümleri yap” ile bir kez yenilenir.

> **v2.976 Sınırlılık bölümü tipografisi tutarlı** (2026-12-31):
> Sınırlılıklar parçaları aynı yapıda (kalın etiket satırı / h4) ve aynı yazı boyutunda. “Ölçülen sınırlılıklar” maddeleri ekranda büyük, çıktıda küçük+italikti; artık üç çıktıda da gövde boyutunda, normal. Giriş paragrafı da küçük/gri değil. “Kapsam paragrafları” → “Kapsam”. Metin ve üç çıktı aynı.

> **v2.975 Sınırlılık tutarlılığı (yinelenen sayı, gömülü bilgi, kırpılma konumu)** (2026-12-31):
> Metinsiz bölümlerin tamamı “anlaşılmadı” ise sınırlılıkta artık iki kez aynı sayı yazılmaz (“18 … 18”); ikinci cümle yalnız “anlaşılmadı” olmayan (onaylı/belirsiz, gözden geçirilmeli) bölüm varsa çıkar. “Dosyaya gömülü bilgi” sınırlılığı yalnız ilgili bölüm görünürken yazılır (arşivliyse havada kalmaz). “Kırpılma konumu” parçası açılınca kırpılmanın ölçüldüğü kaydı otomatik yazar. Denetim’deki kırpılma bulgusu özgün ad modunda bile takma ad kullanır (dosya adı sızmaz).

> **v2.974 Kısa ses (öksürme, gülme) artık “problem” değil** (2026-12-30):
> Metni yalnız kısa konuşma-dışı ses etiketinden oluşan bölümler (öksürme, gülme, alkış, ağlama, dil şaklatması) veya “konuşma yok” gözlemi taşıyan bölümler artık “onaylı ama metinsiz” problemi ve “anlaşılmadı” sayılmaz; sınırlılıkta “N bölümde konuşma yoktur; yalnız ortam sesi veya sessizlik duyulmuştur” diye anılır. Konuşma duyulup anlaşılamayanlar ([duyulmuyor], [anlaşılmıyor]) “Anlaşılmadı” işaretlenir. Veri ve üç çıktı aynı.

> **v2.973 Kırpılma konumu alanı ve yumuşak dil** (2026-12-30):
> Sınırlılıklara isteğe bağlı “Kırpılma konumu” alanı eklendi (ör. “KAYIT-01 · 00:12:34 civarı tepe kırpılması”). Not yalnız “Kırpılma konumu” parçası açıkken rapora girer; kapalıyken yalnız yumuşak ölçüm cümlesi kalır. Kırpılma cümlesi yumuşatıldı: “kayıt sırasında bozulmuştur” yerine “ses sinyalinde kırpılma (tepe taşması) tespit edilmiştir”. Veri ve üç çıktı aynı.

> **v2.972 Sınırlılıklar düzeni (ses notu ayrı, sıra düzenlenebilir)** (2026-12-30):
> Ses tutarlılığı ölçüm notu “Ölçülen sınırlılıklar” listesine karışmaz; ayrı parça olarak ölçülen/açıklamadan sonra yazılır (varsayılan kapalı). Parça sırası artık tanımlı sırayı ve kullanıcı ↑/↓ sırasını izler: giriş → ölçülen → açıklama → ses notu → kapsam paragrafları → “Ek rapor ve itiraz” (en altta). Önce sabit sıra vardı. Veri ve üç çıktı aynı.

> **v2.971 Denetim düzeltmeleri (kapak-merci, kırpılma kaydı, yöntem rozeti)** (2026-12-30):
> Kapakta mahkeme/merci açık ve doluysa “Künyede görevlendiren merci kapalı” uyarısı artık çıkmaz (yanlış pozitif giderildi). Kırpılma tespit edilen kayıt Denetim’de takma adıyla yazılır (“Kırpılma tespit edilen kayıt: KAYIT-01”). Yöntem alanı boşsa düzenleyicide “VARSAYILAN METİN” rozeti görünür; Kontrol satırı “Ayrıntılı taslak” ile metni alana yazmayı söyler. Veri ve üç çıktı değişmez.

> **v2.970 Metinsiz bölüm tutarlılığı (17/25 kökü)** (2026-12-30):
> “25 bölümde anlaşılabilir konuşma yok” sayısına girip “anlaşılmadı” işaretli olmayan bölümler (onaylı ama metni boş ya da yalnız `[anlaşılmıyor]` etiketli) önceden hiçbir listede görünmüyordu. Artık Rapor → Kontrol’de “Onaylı ama metinsiz bölüm (anlamlı söz yok)” satırı çıkar; “git ›” yalnız o bölümleri listeler. “Anlaşılmadı” satırı 17’yi, bu satır kalan 8’i gösterir; toplam 25. Sınırlılık cümlesi sadeleşti ve “kararı gözden geçirilmelidir” eylemini yazar. Tek kural `hasMeaningfulTranscript`; veri ve üç çıktı değişmez.

> **v2.969 17/25 ayrımı ve ses tutarlılığı notu** (2026-12-30):
> “17 bölümde konuşma duyulmuş, sözler anlaşılamamış” ile “25 bölümde anlaşılabilir konuşma yok” ayrımı netleşti; 25’in 17’si alt küme, 8’i diğer. Otomatik ses tutarlılığı ölçümü varsayılan olarak sınırlılık listesine girmez; istenirse “Ses tutarlılığı ölçüm notu” parçasıyla teknik not eklenir. “36 saniyedir” yazımı düzeltildi.

> **v2.968 Sınırlılık taslağı sayıları tekrarlamıyor** (2026-12-30):
> “Ayrıntılı/Kısa taslak” ölçülen sayıları açıklama alanına kopyalamaz; türleri anar ve “Ölçülen sınırlılıklar” listesine atıf yapar. Alanda ipucu var. “36'i” → “36 tanesi” gibi Türkçe ek düzeltmesi.

> **v2.967 Soru yok metni düzenlenebilir** (2026-12-30):
> Sorular bölümüne “Soru yoksa yazılacak metin” alanı eklendi. Varsayılan “Mahkemece tarafıma soru yöneltilmemiştir.”; merci türüne göre değişir; bilirkişi kendi metnini yazabilir. Üç çıktı aynı.

> **v2.966 Denetim raporu düzeltmeleri** (2026-12-30):
> Denetim özeti bulgu listesinden hesaplanır; saat/dakika parçaları ortak sayı sayılmaz; metinsiz final toplamı eklendi; zorunlu parça/sütun kapalıysa ayrı bulgu çıkar; her bulgunun yanında “Git” düğmesi ilgili yere götürür. Salt okunur.

> **v2.965 Denetim ve tanı raporu** (2026-12-30):
> Sol menüye “Denetim” sayfası eklendi. Açık dosyadan kişisel veri içermeyen tanı raporu üretir; bulgular, veri özeti, rapor yapısı ve kontrol durumu gösterilir; panoya kopyalanır, Markdown/JSON indirilir. Salt okunur; `.akis` paylaşmadan geliştiriciye gönderilebilir.

> **v2.964 Sınırlılık ve sonuç tekrarı azaltıldı** (2026-12-30):
> Sınırlılık açıklaması ölçülen sayıları tekrar ediyorsa editör uyarır. Sonuç taslağı ölçümleri sayıyla tekrarlamaz; Sınırlılıklar bölümüne atıf yapar. 533/756 ve 20/24 kesişimi, benzersiz bölüm sayımı, “toplam süre üzerinden” kapsam ve “deşifreye alınan bölümler” dili eklendi. Salt okunur `tools/sinirlilik-denetimi.mjs`.

> **v2.963 Atölye: Temel Bilirkişi Raporu (Deneysel)** (2026-12-30):
> Atölye iki modlu. “Temel Bilirkişi Raporu (Deneysel)” açık dosyanın verisinden otomatik hazırlanır; Yönetmelik asgari unsurlarını esas alır, eksikleri EKSİK rozetiyle gösterir, deşifre/zamanı korur, ayrı A4 yazdırma penceresi açar. Ana raporun görünürlük ayarlarından ve çıktılarından bağımsızdır.

> **v2.962 Sınırlılıklar yeniden düzenlendi** (2026-12-29):
> Giriş kısa; önce ölçülen sınırlılıklar, sonra açıklama; “aşağıda yazılmıştır” kalıbı kaldırıldı; “Ek rapor ve itiraz” kısaldı; “%50’i” → “%50 kadarı”.

> **v2.961 Sınırlılıklar gösterimi** (2026-12-29):
> Sınırlılıklar bölümü birleşik/alt başlıklı gösterimi izler; parça başlıkları kalın veya h4, sözcük tekrarı yok; parçalar açılıp kapanır.

> **v2.960 Konuşmacı tablosu rol/dayanak/not** (2026-12-29):
> Kayıt konuşmacı tablosuna ROL · DAYANAK · NOT eklendi; boş alan “—”, sütunlar kapatılabilir; üç çıktı aynı.

> **v2.959 Süre ve çizelge açıklaması** (2026-12-29):
> 1 sn altı süre “0,4 sn” yazılır; çizelge açıklaması yalnız açık etiketleri anar (S1/ad/kişi kodu).

> **v2.958 Yöntem gösterimi** (2026-12-29):
> Yöntem bölümü birleşik/alt başlıklı gösterimi izler; lead etiketleri kalın, alt başlıklıda h4 ve sözcük tekrarı yok. Parçalar açılıp kapanır; üç çıktı aynı.

> **v2.957 Bulgular sade** (2026-12-29):
> Kayıt satırı “Süre · Biçim · Bölüm”; birim ipucu ve “Deşifre bölümü” tekrarı kalktı, girişteki meta cümle çıkarıldı. Deşifre ve onay değişmez.

> **v2.956 Maddi unsurlar tablo** (2026-12-29):
> Maddi unsurlar satır metni yerine tablo: TÜR · MARKA/MODEL · ETİKET · SERİ NO · KAPASİTE · MÜHÜR · DURUM. Kapasite Türkçe (14.688 MB); sütunlar açılıp kapanır; üç çıktı aynı.

> **v2.955 Cihaz etiketi ayrı alan** (2026-12-29):
> Maddi unsurlarda “Marka / model” ve “Etiket / kod” (ör. USB-01) ayrıldı; kod raporda yazar ve köken etiketiyle eşleşmeli. Aynı marka cihazlar sıra koduyla ayrılır.

> **v2.954 Etiket eşleşmesi uyarısı** (2026-12-29):
> Köken etiketi hiçbir kalem/cihaz etiketiyle eşleşmiyorsa Rapor → Kontrol uyarır (bağ olmasa da); köken paneli mevcut etiketleri önerir. Veri değişmez.

> **v2.953 Köken bilgisi kime ait** (2026-12-29):
> Köken girişi bilgilerin dosya tutanağına/edinim kaydına dayandığını söyler; “(beyan)” bilirkişi beyanı değildir. Köken etiketi ile fizikî kalem etiketi farklıysa Rapor → Kontrol uyarır (veri değişmez).

> **v2.952 Köken tablosu tekrarı kaldırır** (2026-12-29):
> Bütün kayıtlarda aynı olan sütunlar tabloda yinelenmez; ortak bilgi üstte tek satırda yazar, tabloda değişen sütunlar ve KAYIT kalır. Veri değişmez; üç çıktı aynı.

> **v2.951 Tek terim: eşzamanlı konuşma** (2026-12-29):
> Rapor ve ekran “eşzamanlı konuşma” der; yöntemdeki “üst üste” kalktı (göç metinleri hariç). Süzgeç, rozet, O kısayolu ve terim tablosu aynı sözcüğü kullanır; anlam değişmez.

> **v2.950 Yöntem metni dengeli** (2026-12-29):
> Yöntem alanı boşsa aynı yedi başlık kısa paragraflarla yazılır (dengeli varsayılan). “Ayrıntılı taslak” eski uzun metni, “Kısa taslak” tek paragrafı verir; varsayılan ile ayrıntılı artık aynı görünmez.

> **v2.949 Maddi unsurlar sade** (2026-12-29):
> Giriş cümlesi başlığı tekrar etmez; her kalemde “seri no” ve “kapasite” yazar; kapasite Türkçe biçimde (“14688.00 MB” → “14.688 MB”). Değer değişmez; üç çıktı aynı.

> **v2.948 Soru yoksa incelemenin dayanağı** (2026-12-29):
> “Soru yöneltilmemiştir” cümlesinin ardından “İnceleme, görevlendirme yazısında belirtilen konu ve kapsam esas alınarak yapılmıştır.” yazılır (konu/kapsam varsa; kurumda “talep yazısında”). Bölüm açık kalır; beyan raporda durur.

> **v2.947 Görevlendirme etiketi tek biçim** (2026-12-29):
> Bölümdeki dört parçanın etiketi aynı (kalın) yazılır; “Görevlendirme:” de kalın. Terim türden gelir (kurumda “Talep”); metin ve üç çıktı değişmez.

> **v2.946 Künye: son teslim tarihi + tarihli UDF** (2026-12-29):
> Künyeye “Son teslim tarihi” eklendi; “Erken teslim: 8 gün erken” → “Teslim durumu: Süresinden 8 gün önce” (geç/aynı gün için “sonra”/“Süresinde”). “Rapor tarihi” künyede varsayılan açık: UDF alt bilgi taşımadığı için tarihsiz kalıyordu; artık üç çıktı da tarihli.

> **v2.945 Rapor özeti merciin anlayacağı dille** (2026-12-29):
> RAPOR ÖZETİ düz cümlelerle yazılır: “bölüm” bir kez açıklanır, sıfır olan sayı yazılmaz, her durum (onaylı, anlaşılmadı, belirsiz okuma, yeniden dinlenecek, makine, henüz dinlenmemiş) kendi cümlesiyle anlatılır, sayılar binlik ayırıcılıdır. Yöntem/sınırlılık/sonuç tekrar edilmez; üç çıktı aynı metni üretir.

> **v2.944 Kapak dikeyde ortalanabilir** (2026-12-29):
> Kapak düzenleyicisine “Dikey hiza: Üst / Orta / Alt” eklendi; klasik ve künye görünümünde çalışır. Varsayılan “Üst” (mevcut görünüm değişmez). Boşluk metin değildir; üç çıktı aynı dikey boşluğu kullanır. Akış 587/587.

> **v2.943 Fizikî iade satırı yol gösterir** (2026-12-29):
> Materyaller “İade edildi” ama “Fizikî dosya iade edildi mi?” alanı “Hayır” ise satır artık “0 materyal iade edilmedi” demez; o alanı “Evet, iade edildi” yapıp iade tarihini girmeyi söyler. Akış 587/587.

> **v2.942 Teslim ekranı: üst yazı tarihi + Bakanlık listesi** (2026-12-29):
> Üst yazı tarihi rapor tarihini izler; elle yazılınca sabitlenir. Bakanlık usul kontrolünde işaretleme listeyi kapatmaz; sayaç yerinde güncellenir. Liste rapora/pakete girmez. Akış 587/587.

> **v2.941 Dosya şablonu düğmeleri çalışır** (2026-12-29):
> Şablondan sonradan klonlanan Dosya formunda “Bu dosyayı arşivle”, “Ekip üyesi ekle” ve “Süreye göre hesapla” düğmeleri ölüydü; artık `#casePageBody` delegasyonuyla çalışır. Akış 584/584.

> **v2.940 Beyanlı sessiz kayıt “eksik” değil** (2026-12-29):
> Hiç bölümü olmayan kayıt için “Boşlukları dinledim — konuşma yok” beyanı verildiyse teslim kontrolündeki “Bölümlenmemiş kayıt” satırı “Tamam” olur; Rapor → Kontrol hazırlığında da uyarı çıkmaz. Beyansız kayıt “Eksik” kalır. Kapsam satırıyla çelişki kalkar. Akış 581/581.

> **v2.939 Dinlenmiş boşluk “eksik” değil** (2026-12-28):
> “Boşlukları dinledim — konuşma yok” beyanı verilen aralıklar teslim kontrolünde “Tamam”, iş yükünde kalan iş değil; “dinlenmiş aralık” bilgi satırı. “N bölüm Anlaşılmadı” notu uyarı değil, bilgi. Kapsam %91 gerçeği korunur.

> **v2.938 Teslim listesi iki katman** (2026-12-28):
> Belgeler ve Teslim’de “Rapor içeriği özeti” (kapalı, ayrıntı Rapor → Kontrol’de) ve “Teslim paketi” ayrıldı; iki taraf birbirine bağlantı verir. Kontroller kaldırılmadı, gruplandı. Akış 581/581.

> **v2.937 Dosya kontrolü ≠ kayıt işleri** (2026-12-28):
> “Sıradaki iş” yalnız açık kaydın işlerini listeler; dosya geneli engeller durum çubuğundaki “Dosya kontrolü: N” çipinde ve tek satır bağlantıda. Rapor kontrolü “Dosya geneli” olarak işaretlendi, kayıt işlerine bağlantı verir ve rapor hazır olmasa da engelleri gösterir. Akış 580/580.

> **v2.936 Tanımsız etiket “git” bulur** (2026-12-28):
> “Tanımsız gösterim işareti” satırındaki git, geçersiz süzgeç yazdığı için boş liste gösteriyordu; artık ilk tanımsız etiketin kaydını/bölümünü açar ve “Tanımsız etiket” süzgecine alır. Rapor → Kontrol satırı da aynı yolu kullanır. Akış 578/578.

> **v2.935 Boş süzgeç takılı kalmaz** (2026-12-28):
> Sayısı 0 olan süzgeç “Tümü”ye döner; kayıt değişince taşınmaz. Boş süzgece basınca neden ve “Anlaşılmıyor (metin)” süzgeci söylenir. Dosya kapısı maddelerin tamamını gösterir; “+1 madde daha” kalktı. Akış 576/576.

> **v2.934 Anlaşılmadı (durum) ≠ Anlaşılmıyor (metin)** (2026-12-28):
> Süzgeçte “Anlaşılmadı (durum)” yalnız kontrol durumunu, “Anlaşılmıyor (metin)” metin etiketini gösterir; boş süzgeç nedeni ve geçiş düğmesi yazar. Eski [dil şaklatma] yazımı tanınır; menüde [dil şaklatması]. “Sıradaki iş”te dosya kapısı “tüm kayıtlar”, kayıt işleri “yalnız bu kayıt” olarak işaretlendi. Akış 574/574.

> **v2.933 Bakanlık usul kontrolü katlanır** (2026-12-28):
> Yedi maddelik kişisel usul listesi varsayılan kapalı; başlıkta 0/7 sayısı, tek tıkla açılır. Kontrol panelinde rapor engelleri ve doğrulama özeti öne çıkar. Liste rapora girmez. Akış 571/571.

> **v2.932 Rapor kapısı iş akışında** (2026-12-28):
> Dosya geneli rapor engelleri “Sıradaki iş” penceresinde ve durum çubuğunda (“Rapor engeli: N”) görünür; satır Rapor → Kontrol’de ilgili maddeyi açar. “Rapor öncesi kontrol” tek paragraf yerine madde listesidir. Kontrol paneli 1440/1024/390 px yatay taşmaz. Akış 569/569.

> **v2.931 “Dil şaklatması” etiketi geri geldi** (2026-12-28):
> Konuşma dışı ağız sesi `[dil şaklatması]` Konuşma biçimi grubuna eklendi; v2.767’de sözlükten çıktığı için eski dosyalarda “tanımsız etiket” kilidi üretebiliyordu. EK-5 açıklamasıyla listeler; gözlem listesi 15’te kalır. Menü 32 metin etiketi.

> **v2.930 Deşifrede “Kare al” doğru andan** (2026-12-28):
> Deşifre alanındaki video monitöründe “Kare al” Inspector oynatıcısının 0. saniyesinden (siyah) kare alıyordu; artık ses oynatıcısında görünen andan alır, `seeked` beklenir ve zaman gerçek kareyle yazılır. Monitöre “Büyüt”/çift tık, “Taşı”, köşeden veya Ctrl+tekerlekle boyutlandırma eklendi; pencere küçülünce ekran dışında kalmaz. Akış 564/564.

> **v2.929 Seçim kutuları kırpmaz** (2026-12-26):
> Bölüm düzenlemedeki “Bölüm kararı”/“Konuşmacı” seçimlerinde uzun etiket kesiliyordu; görünür yüzey artık SARAR, şeffaf `<select>` tıklama/klavye/ekran okuyucuyu korur. Dinleme yardımcısı etiketleri kısaltıldı ve kırpılmaz. Birim 5882, akış 558/558; UI 0.

> **v2.928 Konuşmacı önerisi düzeltildi** (2026-12-26):
> Beş ölçüm fonksiyonunda kalan tanımsız `ctx.close()` (“ctx is not defined”) konuşmacı tahminini, benzerlik/tutarlılık/perde/sessizlik ölçümünü düşürüyordu; kaldırıldı. Gerçek Chromium’da gerçek WavLM-SV modeliyle öneri üretildi (≈ S2 · 0.91). Birim 5874 (+11), akış 555/555; UI 0.

> **v2.927 Boşluk dinlemesi tam sınırda** (2026-12-26):
> Dinle boşluğun tamamını çalar, tam sonunda durur (duvar saati değil ses konumu; ölçülen 75 ms kesinti giderildi, kısa boşlukta taşma yok). Bağlam 1,2 sn komşularla, +1,2 sn'de tam durur. Ayrı Git kaldırıldı: Dinle/Bağlam boşluğa gider ve komşuyu seçer; seçilen satır listede ortalanır; kapsam paneli %62 yüksekliğe kadar açılır (düğmeler katlanmaz). Akış 555/555, birim 5863; UI 0.

> **v2.926 Dalgada tek tık seçer** (2026-12-26):
> Dalgada banda tek tık konuma gider ve o bölümü seçer; sınıra 14 px yakın tıklama sınırı sürükler, boşlukta seçim değişmez, sınır paneli açıkken bölüm sabittir. Akış 551/551 (gerçek fare tıklaması), birim 5854; UI denetimi 0.

> **v2.925 Dalgada bant kimliği** (2026-12-26):
> Dalga bantlarının sol kenarı konuşmacı renginde; geniş bantta S1/S2; fareyle üzerine gelince “Bölüm N · S2 · zaman” ve bant çerçevesi. Atanmamış bant nötr; renk uydurulmaz. İç içe bölümde en kısa bant. Birim 5854; UI denetimi 0.

> **v2.924 Oynatıcı anlık konumu (milisaniye)** (2026-12-26):
> Oynatıcının yanındaki süre anlık konumu milisaniyeyle yazar (`00:12.340 / 03:20`); canlı şerit de milisaniyeli. Sınır 0,01 sn adımla düzeltilirken nerede durulduğu görünür. Toplam süre sade; kayıt/metin/rapor değişmez. Birim 5843; UI denetimi 0.

> **v2.923 İş yükü netliği** (2026-12-26):
> “Aralık” → “Olası süre aralığı (en hızlı/en yavaş gününüz)” + iki günün hızı; “Son 7 gün hızı” bilgi satırı (bitmiş günler, bitiş tarihini değiştirmez); “Kalan iş (kayıt)” bölüm kalan / yalnız aralık kalan ayrımı; “Bugünkü hedefin dağıtımı (fiili iş değil)”. Birim 5837.

> **v2.922 Dosya kilidi (salt okunur)** (2026-12-26):
> Dosya işlemleri → “Dosyayı kilitle”: metin/bölüm/konuşmacı/rapor ayarları kilitlenir; okuma, dinleme, rapor ve paket çalışır. Yazma girişimi kaydedilmez, dosya kilit anına döner; Ctrl+Z kilitli dosyayı değiştirmez. Kilit şifre değildir; kalıcı güvence paket + SHA-256. Birim 5826, şema 648, sekme 41, bağlam 35, gizlilik 42.

> **v2.921 Üçüncü konuşmacı + geri alma güvenliği** (2026-12-25):
> Eşzamanlı bölümde ikiden fazla konuşmacı varsa seçim penceresi açılır (üçüncü ses eklenebilir; rapor kilitlenmez). Geri alma onayları götürecekse kaç onayın gideceğini söyler; Ctrl+Shift+Z geri almayı geri alır. “Rol etiketi” (arka plan/çocuk/telefon) konuşmacı kartında. Birim 5803, şema 648, sekme 41, bağlam 35, gizlilik 42; tasarım/duzen/sürüm yeşil.

> **v2.920 Kapsam beyanı mesajı** (2026-12-25):
> Beyan verildiyse “Beyan verildi; sınır değişirse geçersiz olur”; verilmediyse “yukarıdaki toplu beyanı verebilirsiniz”. “Aşağıdaki” yanlış ifadesi kaldırıldı. Birim 5787, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.919 Large önerisi + fısıltı profili** (2026-12-25):
> WebGPU’da Large-v3-turbo önerilir (ölçülmedi uyarısıyla); kayıtlı seçim korunur, “Öneriyi uygula” tek tıkla seçer. “Fısıltı / çok kısık (ipucu)” profili yalnız istem ekler; ayrı model değildir. Birim 5784, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.918 Boşluk başına Dinledim** (2026-12-25):
> Her boşlukta “Dinledim” (tarayıcıda, rapora yazmaz), Kalan/Tümü süzgeci ve “N dinlendi · M kalan”. Toplu beyan gerçek kayıttır ve tüm işaretleri koyar. Birim 5774, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.917 Geri alma görünümü korur** (2026-12-25):
> Ctrl+Z listeyi yeniden kuruyor, aktif bölüm/scroll/panel/odak kayboluyordu. `captureUndoView`/`restoreUndoView` ile bölüm, liste/detay kaydırması, kapsam paneli ve odak (metin/satır) geri konur. Birim 5766, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.916 Panel kaydırması korunur** (2026-12-25):
> Git komşu bölümü seçerken kapsam paneli başa dönüyordu; kaydırma yeniden çizimden önce alınıp geri uygulanıyor. Birim 5762, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.915 Dinle tam boşluk** (2026-12-25):
> “Dinle” 4 sn’de kesiliyordu; artık boşluğun tamamını çalar (en çok 30 sn). Bağlam 1,2 sn komşularla; Git komşuyu seçer. Birim 5761, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.914 Dinle ve Bağlam ayrıldı** (2026-12-25):
> “Dinle” yalnız boşluğu çalar (ses var mı?); “Bağlam” 1,2 sn önce/sonra ile çalar (kime ait?). Git komşu bölümü seçer. Birim 5759, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.913 Boşluk komşuları ve bağlamlı dinleme** (2026-12-25):
> Boşluk satırında “önceki B012 · sonraki B013”; Dinle 1,2 sn önce/sonra bağlamıyla çalar; Git komşu bölümü seçer, listeyi kaydırır, panel açık kalır. `coverageGapNeighbors`/`gapNeighborsText`/`coveragePlayRange` saf ve testli. Birim 5756, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.912 Kapsam paneli açık kalır** (2026-12-25):
> “Bölüm ekle”/“Öncekine ekle” sonrası panel kapanıyordu; her boşluk için yeniden açılıyordu. Artık `m.__coverageOpen`/`__coverageScroll` ile açık ve kaydırma korunur; `renderSegments` paneli yeniden açar. Panel yalnız Kapat/kayıt değişiminde kapanır. Birim 5743, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.911 Boşluk bölümü ve genişletme güvenli** (2026-12-25):
> “Bölüm ekle” artık konuşmacı atamaz (yanlış beyan riski); yeni bölüm seçilir, oynatıcı boşluğun başına gelir. “Öncekine/Sonrakine ekle” zamanı genişletince onay “Kontrol bekliyor”a düşer; metin değişmez, yeni sözler yazılır. İkisi de geri alınabilir ve günlüğe yazılır. Birim 5739, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.910 Sessizlik uyarısı konuşan bölümü işaretlemez** (2026-12-25):
> Ölçüm 20 ms RMS ile enerji tahminidir; kısık telefon konuşması yüksek “sessizlik” verebiliyordu. Uyarı artık yalnız anlamlı metni olmayan ve ortam sesi olmayan bölümde. Rapor “konuşma tespit edilemedi” cümlesi yalnız karara bağlanmış metinsiz bölümleri sayar (önce sessizlik ölçümü olan her bölümü sayıyordu). Birim 5735, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.909 Boşluk beyanı kapsam satırını kaldırır** (2026-12-25):
> “Boşlukları dinledim — konuşma yok” beyanı geçerliyse (imza güncel) sıradaki iş listesindeki “Kapsam boşluğu” satırı kalkar; bölüm sınırı değişirse beyan geçersiz olur ve satır geri gelir. `nextWorkItems` → `gapReviewState(...).reviewed`. Birim 5727, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.908 Metin etiketi denetimi gizlenebilir** (2026-12-25):
> “Gözlem var, metin etiketi yok” satırında Geç: denetim dosya bazında gizlenir, “(N bölüm) · Geri göster” ile döner. Metne etiket yazmak zorunlu değil; gözlemler raporda ayrı yazılır. `akis.textTagsHidden` yalnız tarayıcıda, pakete/rapora girmez. Birim 5724, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.907 Konuşma yoksa konuşmacı aranmaz** (2026-12-25):
> Telefon zili/sessizlik/müzik gibi yalnız ortam etiketli veya “konuşma yok” işaretli bölüm “Konuşmacı atanmamış” sayılmaz; rapor konuşmacı hücresi “—” kalır, olay Gözlem sütununda yazılır. Ölçüt: `segSpeakerMissing` = konuşmacı boş + noSpeech değil + anlamlı söz var. Sayaç/filtre/hazırlık/çip tek kaynak. Birim 5713, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.906 Geç kalıcı ve geri alınabilir** (2026-12-25):
> Sınır önerisinde “Geç” artık dosya bazlı olarak bu tarayıcıda hatırlanır; diyaloglarda “Gizlenen sınır önerisi: N · Geri göster” vardır. `akis.boundaryDismissed` = {caseId: [signature]}; malzeme kimliği kullanılmaz, dosya başına 200 / toplam 50 sınır, bozuk JSON güvenli. Veriye/rapora/pakete yazılmaz. Birim 5704, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.905 Durak yok açıklaması** (2026-12-25):
> “Durak bul” sessizlik bulamayınca kısa toast kayboluyordu. Artık önerinin altında kalıcı yazı: eşik, “bölmek zorunlu değil”, etiketin metinde/raporda kaldığı, “Böl ve dinlet”/“Geç” seçenekleri. `splitAtSilence` durum döndürür; `boundaryIssueNote` saf metin. Birim 5696, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.904 Sınır önerisi diyaloğu** (2026-12-25):
> Kısa ekranda deşifre listesi 0 px’e indiği için çapalı panel ekran dışında kalıyordu; satır rozeti de tıklanamıyordu. Sınır önerileri artık `#boundaryDialog` içinde ortada, kaydırılabilir pencerede açılır (rozet, çip ve Sıradaki iş → Git aynı yolu kullanır). Uygula sonrası liste tazelenir; Git kapatıp bölümü seçer; Geç oturumluk gizler. `panelPlacement` çapayı ekran dışında olsa bile paneli görünür alana sıkıştırır. Birim 5686, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.903 Panel görünür yere konur** (2026-12-25):
> “Sınır önerisi → Git” paneli araç çubuğunun altında yer olmayınca ekran dışına taşıyordu; düğmeleri erişilemiyordu (“bir şey olmadı”). Artık `panelPlacement` alt → üst → görünür alanın tamamı sırasıyla konumlar, yüksekliği %45 ile sınırlar ve panel kendi içinde kayar. Kapsama paneli de aynı yolu kullanır; “Boşlukları dinledim — konuşma yok” düğmesine ulaşılır. Birim 5672, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.902 Sıradaki iş düğmeleri ve Rapor Kontrol çekmecesi** (2026-12-25):
> Gerçek kullanım hatası: “Tümünü işaretle / Metne ekle” düğmeleri `data-nw-apply` olarak madde anahtarı yazıyordu; `applyNextWork` eylem anahtarı aradığı için hiçbir şey olmuyordu. Artık eylem anahtarı (`overlap`, `inaudible`, `tags`) yazılır ve liste yerinde tazelenir. “Git” başka ekrandayken de hedef kaydı/bölümü açar (kart çizilemezse neden söylenir). Rapor → Kontrol çekmecesinden “git” sonrası çekmece ve görünmez perde kapanır (ekran kilitlenmez); kapalı çekmeceye “kapat” demek rapor modu tercihini bozmaz. Kayıt değişince durum çubuğu tazelenir. “Sıradaki iş” listesi kayıt adını ve “yalnız bu kaydı kapsar” notunu taşır. Kapsam boşluğu karar bekleyen bölümden sonra gelir, toplam süreyi yazar. İç içe bölümün metni toplu etiketlemede değişmez. Birim 5661, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.901 Jan desteği ve okunabilir sunucu hatası** (2026-12-25):
> Gerçek vaka: Jan (1337) hatalı model adına 502 + hex gövde döndü; uygulama yalnız "HTTP 502" diyordu. Artık `serverErrorDetail` gövdeyi çözer (hex, JSON `error.message`, aktarımın `Body:` içeriği), `assistantServerErrorText` HTTP kodu + sunucu nedeni + model önerisini birlikte yazar. `matchAssistantModel` model adını `/v1/models` listesiyle karşılaştırır; yakın yazım farkı (`…_X` → `…_XL`) bağlantı testinde düzeltilip bildirilir. Hazır adres: Jan · 1337. Birim 5641, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.900 Onay yolu hızlandı (metin taraması önbelleği)** (2026-12-24):
> Gerçek Chromium'da 900 bölüm × 2,4 KB metin: tek onay 2.252 ms → 249 ms (~9 kat). Sebep: onaydan sonra `looksLikeGarbage`/`hasMeaningfulTranscript`/`isHallucination` TÜM bölümler için yeniden taranıyordu. Sonuç yalnız metne bağlı olduğu için 4000 girdilik sınırlı önbellek eklendi (`*Raw` ham gövdeler korunur; test ham ile önbellekli sonucu karşılaştırır). Birim 5610, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.899 Kayıt sağlığı ve kayıt maliyeti** (2026-12-24):
> Gerçek dosya 7 kayıt / 2.579 bölüm / ~3,85 MB; kayıt tüm durumu yazdığı için ~115 ms sürüyor. Artık son kayıt zamanı/süresi/boyutu ipucunda ve Ayarlar → Depolama'da görünür; 500 ms'yi geçen kayıt uyarır; 2 MB üstünde yazma aralığı 900 ms; boyut ölçümü 30 sn'de bir (kayıt başına ~30 ms kazanç). Sağlık kaydı `akis.saveHealth` (şema dışı, rapora/pakete girmez). Birim 5599, şema 648, sekme 41, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.898 Çoklu sekme: yazma hakkı geri geliyor** (2026-12-24):
> Veri kaybı düzeltmesi. İkinci sekme açılınca ilk sekme yazmayı bırakıyordu; ikinci sekme kapanınca hak geri gelmiyordu (ekranda onaylı, diskte yok; 1200 px altında uyarı CSS ile gizliydi). Artık sahip kapanınca `release` ile hak döner, süreç sessizce ölürse `ping`/`timeout` devralır (3 sn), eşzamanlı devralmada küçük kimlik kazanır, bfcache dönüşünde `resume`. Yazma hakkı yokken kapatılamayan uyarı şeridi (Paket oluştur / Sayfayı yenile), `#saveState:not(.danger)` ile dar ekranda uyarı görünür, `persistNow` sessiz dönmez. Yeni saf modül `assets/tab-guard.js`; yeni test `tools/sekme-hakki-testi.mjs` (41). Birim 5582, şema 648, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.897 Atölye: kabul et ve oku + rapor gibi okuma** (2026-12-23):
> Taslakta “Kabul et ve oku” tek tıkla kabul + okuma; “Yalnız kabul et” ayrı. Üst çubukta “Kabul et ve oku” hazır kayıt/dosya özetlerini tek onayla kabul edip dosya okuma notunu açar. Okuma yüzeyi rapor kâğıdı gibi: beyaz sayfa, geniş kenar, Arial 13 px/1,65, ortalanmış başlık, iki yana yaslı maddeler, bölüm çizgileri, “RAPORA GİRMEZ” damgası. Rapora/.akis’e yazmaz. Birim 5582, şema 648, akış 550; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.896 Atölye: önerilen kapsam ve tutarlı kişi etiketi** (2026-12-23):
> Varsayılan: dosya geneli kişi etiketi açık, kayıt içi konuşmacı etiketi kapalı, eşleştirme (A?) açık. Kapsam çekmecesinde “Önerilen kapsam” notu; iki etiket birlikte açılırsa karışma uyarısı. Dosya özeti istemi yalnız dayandığı K kaydını yazar (en çok iki, yinelenmez). Okuma notunda onaylı/bekleyen sayısı ve yinelenen atıf temizliği. Taslak rapora/.akis’e girmez. Birim 5582, şema 648, akış 549; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.895 Atölye: okuma görünümü (çalışma notu)** (2026-12-23):
> Kabul edilmiş özetler için sade okuma görünümü: “Dosyayı oku” (dosya geneli + kabul edilmiş kayıt özetleri), “Bu kaydı oku”, “Dosya okuma görünümü”. Her sayfada “ÇALIŞMA NOTU — RAPORA GİRMEZ” damgası; yazdır + panoya kopyala. Rapora/HTML/DOCX/UDF/.akis’e yazmaz; oturumluk. Birim 5577, şema 648, akış 549; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.894 Atölye: toplu doğrulama ve temiz uyarılar** (2026-12-23):
> Taslak sayfasına “Toplu işlem” çubuğu: Tümünü doğrula / Doğrulamayı geri al / Tüm uyarıları işaretle / Uyarı işaretlerini geri al. Dosya özetindeki [B114] gibi atıf etiketleri artık “kaynakta olmayan sayı” uyarısı üretmez; uyarı yalnız gerçek sayı/ad ve hukuki/kişi iddiası için. Dosya özeti başlık ayrımı düzeltildi. Taslak rapora/.akis’e girmez. Birim 5577, şema 648, akış 544; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.893 Atölye: taslak sayfası ve dosya özeti ayrı düzende** (2026-12-23):
> Kayıt taslağı düzenli özet sayfası: başlıkta durum/madde/doğrulama, numaralı madde kartları, atıf/uyarı/ack aynı kartta, doğrulama ilerleme çubuğu, altta kabul için eksikler. “Kabul et” yalnız hazır olunca açılır; pasif düğme soluk. Dosya özeti mod seçici üst araç çubuğunda; sol sütun “Kabul edilmiş kayıtlar” (K1, K2…), sağ sütun “Dosya özeti kaynağı”; dosya özeti altın kenarlı ayrı sayfa. Mobil tek sütun, yatay taşma yok. Taslak rapora/.akis’e girmez. Birim 5571, şema 648, akış 538; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.892 Atölye: bağlam otomatik ve güvenli** (2026-12-23):
> Çalışma bağlamı ile eğitim bağlamı ayrılır: llama.cpp `/props` ve `/v1/models context_length` çalışma; `n_ctx_train` eğitim. Ollama’da önce `/api/ps`, sonra `/api/show`. Özet başlarken değer yoksa veya yalnız eğitim/model üst sınırı varsa bağlam kendiliğinden tazelenir; elle girilen değere dokunulmaz. Tek istek kararında %10 güvenli pay. Eğitim bağlamı kullanılıyorsa uyarı. Taslak rapora/.akis’e girmez. Birim 5571, şema 648, akış 535; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.891 Atölye: bağlam penceresini algıla, tek isteği doğru seç** (2026-12-23):
> Kapsam çekmecesinde “Bağlamı algıla”: llama.cpp/Llama Windows `/props`, Ollama `/api/show`; yalnız üst veri, metin yok. Token tahmini ~2 karakter/token. Bağlam bilinince tek istek kararı token sığmasına göre; karakter sınırı yalnız pencere bilinmiyorsa yedek. “Tek istekte gönder” varsayılan açık. “Eksiksiz” 8–30 madde. 104.218 karakter / 67.330 token → tek istek. Taslak rapora/.akis’e girmez. Birim 5558, şema 648, akış 533; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.890 Atölye: özet boyutu, dosya özeti istemi ve bağlam uyarısı** (2026-12-23):
> Özet boyutu seçilir: Kısa (3–5), Dengeli (5–8), Eksiksiz (8–15); sistem istemi sayıyı kapsamdan alır. Kapsam açılıp kapandıkça gönderilecek istem ve kişi anahtarı güncellenir; cinsiyet/yaş/perde/rol açıksa kimlik uyarısı görünür. Dosya özeti de “Gönderilecek metni göster” taşır: yalnız kabul edilmiş kayıt özetleri, K1/K2 atıfları ve her kaydın kişi anahtarı. Karakterden kaba token tahmini; bağlam penceresine sığmıyorsa uyarı ve parçalı gönderim. API anahtarı isteğe bağlı saklanır (varsayılan kapalı; şifresiz uyarısı). Taslak rapora/.akis’e girmez. Birim 5538, şema 648, akış 531; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.889 Atölye: kayıt ve dosya özeti ayrı modlarda** (2026-12-23):
> Orta sütunda “Kayıt taslağı / Dosya özeti (N)” mod seçici. Dosya özeti her kaydın altından kaldırıldı; kendi modunda. Sekmede kabul edilmiş kayıt sayısı. Kayıt listesine veya K1/K2 atfına tıklayınca kayıt moduna dönülür. “Gönderilecek metni göster” taslağın altında, kapalı teknik ayrıntı. Taslak rapora/.akis’e girmez. Birim 5508, şema 648, akış 518; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.888 Atölye: özet kapsamı sağ çekmecede** (2026-12-23):
> Kapsam paneli sayfanın üstünden çıktı; araç çubuğundaki “Kapsam” düğmesi sağdan çekmece açar. Açmak sayfayı itmez; taslak/kaynak yerinde kalır. ×, Esc veya dışarı tıklama kapatır; odak düğmeye döner. Kapsam özeti araç çubuğunda kalır. Ayar değişince taslak yine “eski” olur. Taslak rapora/.akis’e girmez. Birim 5508, şema 648, akış 514; tasarım/duzen yeşil; UI denetimi 0; CSS ölü 0.

> **v2.887 Atölye ayrı sayfa: rapor içinde popup değil** (2026-12-23):
> Özet atölyesi sol menüde kendi sayfasında (`#/atolye`, “Atölye”). Kayıtlar · taslak · kaynak üç sütunu tam sayfa yüksekliğinde; sayfa kendi içinde kayar, alt kısım kırpılmaz. Kaynak paneli masaüstünde yapışkan. Rapor ekranındaki 🧪 kaldırıldı; atölye rapora bağlanmaz. Atölye en az bir metinli bölüm oluşunca ray’da görünür. Taslak hâlâ rapora/.akis’e girmez; yalnız oturumluk. Birim 5508, şema 648, akış 511; tasarım/duzen yeşil; UI denetimi 0 bulgu.

> **v2.886 Özet atölyesi: canlı süre, parça ve token ölçümü** (2026-12-23):
> Gönderimde süre, kayıt/parça ve gönderilen karakter canlı görünür. Yanıt sonrası prompt/completion token ve (ayarlanırsa) bağlam penceresi oranı: “Bağlam: 54.660 / 67.330”. Her kayıt ayrı ve geçmişsiz istek; toplu özet sırayla. Canlı prefill hızı sunucuya özgüdür; AKİS yalnız yanıt sonrası kullanımı gösterir. Taslak hâlâ rapora/.akis’e girmez. Birim 5508, akış 510; tasarım/duzen yeşil.

> **v2.885 Özet atölyesi: büyük istek zaman aşımı ve gruplu atıf** (2026-12-23):
> Özet isteği zaman aşımı ayarlanır (varsayılan 120 sn; 10–600). 97.913 karakterlik kayıt 30 sn’de kesilebiliyordu; artık 120 sn. Zaman aşımında neden yazılır; HTTP hatası görünür. “[B015, B020]” ve “[K1, K3]” gruplu atıflar doğru okunur ve metinden temizlenir. Kapsam satırı “tek istek (N parça yedek)” der; gönderimde “yanıt bekleniyor (en çok X sn)” görünür. Taslak hâlâ rapora/.akis’e girmez; model adı gösterilmez. Birim 5503, akış 507; tasarım/duzen yeşil.

> **v2.884 Özet atölyesi: tek istek sınırı ve kayıt başına temiz bağlam** (2026-12-23):
> Tek istek sınırı ayarlanır (4.000–200.000; varsayılan 24.000). 37.140 karakterlik kayıt için sınır yükseltilip tek istekte gönderilebilir; sınır aşılırsa parçalı. Önizleme “X / Y karakter” gösterir. Manuel sohbet arayüzünde her kayıt için yeni sohbet açılmalı; uygulamanın istekleri geçmişsizdir. Taslak hâlâ rapora/.akis’e girmez; model adı gösterilmez. Birim 5495, akış 505; tasarım/duzen yeşil.

> **v2.883 Özet atölyesi: tam kapsam, gönderim önizlemesi, tek istek** (2026-12-23):
> Konuşmacı etiketi (kayıt içi) ve kişi etiketi (dosya geneli) ayrı; eşleştirme, onay durumu ve iç içe satır işareti isteğe bağlı. “Tüm alanları aç” ve “Varsayılana dön”. “Gönderilecek metni göster” tam istemi (sistem + kullanıcı) gösterir; “Tam istemi kopyala”. “Tek istekte gönder” 24.000 karaktere sığıyorsa tek istek; sığmazsa kapalı. Parçalı gönderimde önizleme tam metni gösterir. Taslak hâlâ rapora/.akis’e girmez; model adı gösterilmez. Birim 5490, akış 503; tasarım/duzen yeşil.

> **v2.882 Özet atölyesi: kapsam seçimi, kişi bağlamı, uyarı ve tazelik** (2026-12-22):
> “Özet kapsamı” paneli: S1/S2, A/B/C, etiket, rol etiketi, zaman, gözlem ayrı; cinsiyet/yaş/perde ve dayanak varsayılan kapalı; bütün alanlar isteğe bağlı. Keşifte onaysız bölümler de özetlenir; “Yalnız onaylı bölümler” seçilebilir. Özet “kim söyledi” taşır (S1 · A · Kiracı); kişi anahtarı istemde. Kaynakta olmayan sayı/ad ve hukuki/kişi iddiası uyarı; “Uyarıyı gördüm” olmadan kabul yok. Kaynak/kapsam değişince taslak eski; kabul kapalı. Temizle/Reddet/Yeniden çıkar onaylı; oturum hatası görünür. Model adı gösterilmez. Taslak hâlâ rapora/.akis’e girmez. Birim 5484, şema 648, akış 497; tasarım/duzen yeşil.

> **v2.881 Özet atölyesi: gizli kopya ve rapor künyesi** (2026-12-22):
> “Panoya kopyala” Gizli kopya moduna uyar; bilinen ad/kimlik maskelenir, bilinmeyen özel adlar maskelenmez. Ham için göz kapatılır. Model bilgisi yalnız atölyede; rapora terfi ederse metinde AI/model künyesi olmaz. Birim 5467, şema 648, akış 492.

> **v2.880 Özet atölyesi: doğrulama, düzenleme, kopyalama, toplu özet** (2026-12-22):
> Her maddede “Doğruladım” + “Doğrulanan X/Y”; kabul ancak tümü doğrulanınca. “Düzenle” metni düzeltir, doğrulamayı sıfırlar. “Panoya kopyala” Markdown. “Tüm kayıtları özetle” sırayla/iptalli. Dosya özeti de doğrulama kapılı. Taslak version 2; kalıcılığa hazır ama hâlâ oturumluk/rapor dışı. Birim 5467, şema 648, akış 492; UI 0, CSS ölü 0.

> **v2.879 Özet atölyesi: tam ekran çalışma alanı** (2026-12-22):
> Deneysel özet sağ çekmeceden çıktı; 🧪 tam ekran “Özet Atölyesi” açar. Solda kayıt listesi/durum, ortada taslak, sağda kaynak paneli; atfa tıklayınca kaynak metni ve “İncelemeye git”. Dosya özeti aynı yerde. Taslak yine rapora/.akis’e girmez. Birim 5461, şema 648, akış 483; UI 0, CSS ölü 0.

> **v2.878 Deneysel özet: atıf artığı temizliği** (2026-12-22):
> “[B04” gibi kapanmamış atıf madde metninden temizlenir; atıf ayrıca gösterilir. “[K1” için de aynı. Birim 5461, şema 648, akış 481.

> **v2.877 Deneysel özet: küçük model uyumu** (2026-12-22):
> Model atıf vermezse madde atılmaz: sözcük örtüşmesiyle “otomatik”, eşleşme yoksa “parça” atfı. Numaralı liste ve [B12]/(B12)/B12/Bölüm 12/[12] okunur. Model madde üretmezse “Başarısız” taslağı + ham yanıt görünür. Taslak yine rapora/.akis’e girmez. Birim 5460, şema 648, akış 481.

> **v2.876 Deneysel özet taslağı (rapora girmez)** (2026-12-22):
> Rapor ekranında 🧪 / Rapor ayarları → Deneysel. Kayıt seçilir; yerel model parça parça özetler; her madde [B012] atıflıdır. Atıfsız madde gösterilmez; sayı/isim uyarısı çıkar. Kabul edilen kayıt özetlerinden dosya özeti. Taslak yalnız oturumluk; rapora/HTML/DOCX/UDF’ye ve .akis paketine girmez. Birim 5454, şema 648, akış 481; tasarım/duzen yeşil.

> **v2.875 Sınırı sessizliğe oturt (öneri + onay)** (2026-12-22):
> “Sınır” panelinde “⌁ Bitişi sessizliğe oturt” (odak başlangıçsa “Başlangıcı…”). Sınırın ±2,5 sn çevresindeki en son sessizlik ölçülür; öneri ve kayma onay penceresinde gösterilir. Onaysız değişmez; onayla oturur, Ctrl+Z ile geri alınır; sessizlik yoksa nedenini söyler. Ölçüm rapora yazılmaz. Birim 5442, şema 648, akış 473; UI 0, CSS ölü 0.

> **v2.874 Sınır çalışma modu: seçim kilitli, görünüm sabit** (2026-12-22):
> “Sınır” paneli açıkken düzenlenen bölüm sabit; oynatma sonraki bölüme geçse de seçim değişmez, görünüm imleci izleyip kaymaz. Yakınlaştırma odak sınıra çapalanır; “⌖ Sınıra git” yakınlaştırmayı bozmadan geri getirir; “Sınır ±1 sn” çevreyi döngüde dinletir (K durdurur). Birim 5435, şema 648, akış 468; UI 0, CSS ölü 0.

> **v2.873 Gizli kopya varsayılan açık (güvenli varsayılan)** (2026-12-22):
> Sayfa açılışında gizli kopya AÇIK; hiçbir şey yapmadan Ctrl+A/Ctrl+C maskeli. Ham metin için göz düğmesini kapat; sayfa yenilenince yeniden açılır. “Paylaşım için kopyala” her zaman maskeler. Birim 5425, şema 648, akış 458; UI 0, CSS ölü 0.

> **v2.872 Maskeli paylaşım kopyası (yazdırma/PDF)** (2026-12-22):
> Rapor tam ekran çubuğunda “Maskeli paylaşım kopyası”; ayrı pencerede maskeli metin + “resmî rapor değildir” notu; PDF olarak kaydedilir. Resmî rapor/DOCX/UDF değişmez. Birim 5425, şema 648, akış 458; UI 0, CSS ölü 0.

> **v2.871 Gizli görünüm: ekran için maskeli, salt-okunur kopya** (2026-12-22):
> Ayarlar → Görünüm → Ekran gizliliği → “Gizli görünümü aç” veya Alt+Shift+M; aktif sayfanın metni maskeli tam ekran pencerede; opak backdrop; canlı veri ve resmî rapor/DOCX/UDF değişmez; Kopyala/Kapat. Birim 5420, şema 648, akış 458; UI 0, CSS ölü 0.

> **v2.870 Perde: ekranı görenlere karşı tam ekran örtü** (2026-12-22):
> Rayda kalkan düğmesi; Esc / “İçeriği göster” / Alt+Shift+H; sekme gizlenince ve 5 dk hareketsizlikte otomatik; Ayarlar → Görünüm → Ekran gizliliği’nden kapatılabilir; perde açıkken app-shell inert + aria-hidden; yazdırma yalnız perde metnini basar. Birim 5417, şema 648, akış 458; UI 0, CSS ölü 0.

> **v2.869 Gizli kopya oturumluk; üst şeritten paylaşım** (2026-12-22):
> Rayda göz düğmesi (tek tıkla aç/kapat) ve “Paylaşım için kopyala” (her zaman maskeli; mod kapalı olsa da çalışır). Gizli kopya artık oturumluk: sayfa yenilenince kapanır; v2.868 kalıcı tercihi açılışta silinir. Paylaşım metni görünür yazı + görünür form değerlerini (mahkeme, dosya no, taraflar, bölüm metni) içerir. Komut paletine “Paylaşım” grubu. Birim 5403, şema 648, akış 458; gizlilik 42; UI 0, CSS ölü 0.

> **v2.868 Gizli kopya: paylaşırken kişisel veriler maskelenir** (2026-12-22):
> Ayarlar → Görünüm → “Paylaşım gizliliği” → “Gizli kopya”. Açıkken kopyalanan metinde bilinen kişi/kurum adları, telefon, TCKN, IBAN ve e-posta maskelenir; aynı kişi her yerde aynı takma adı alır (K1, K2…). Kalıcı “Gizli kopya açık” göstergesi + Kapat. Uygulama içi kopyalama düğmeleri de maskeler. İş yükü sayfasına “Gizli yazdır” (mahkeme, dosya no ve kayıt adları maskeli; resmî rapor değildir). Sınır: tanınmayan özel adlar ve tarih/sayılar korunur; maskeli metin kayda/rapora yazılmaz. Birim 5391, şema 648, akış 458; gizlilik testi 38.

> **v2.867 İş yükü ekranı: iki sütun, haftalık hız, en uzun bölümler, özet/yazdır** (2026-12-22):
> ≥1200 px iki sütun; son 7 gün karar grafiği; en uzun 10 kalan bölüm (tıklanır); I/K kısayolu; panoya özet; tek sayfa yazdırma belgesi; ölçüm öncesi geriye dönük tahmin. Birim 5375, şema 648, akış 458.

> **v2.866 Kayıt satırından işe gir; günlük hedef kayıtlara bölündü** (2026-12-22):
> Kayıt satırı düğme: ilk kalan bölüme gider (`data-open-remaining`). “Bugün dağıtımı” çipleri günlük hedefi kayıtlara böler (en büyük kalan, hedefe tam eşit). Birim 5334, şema 648, akış 458.

> **v2.865 Ölçüm öncesi satırı tarihsiz kararlarda boş kalmaz** (2026-12-22):
> “647 bölüm · tarihi yok · süresi ölçülmedi”; tarih varsa tek gün/aralık. Birim 5323, şema 648, akış 458.

> **v2.864 Kalan iş çubukları ilerlemeyi gösterir; ölçüm öncesi görünür** (2026-12-22):
> Kayıt çubukları dolu=tamamlanan, boş=kalan oldu; “%X tamamlandı” ve son karar tarihi eklendi. “Ölçüm öncesi N bölüm · tarih · süresi ölçülmedi” satırı, karar kartında “İncelemeye git”, ölçümsüz durumda “—” ve <60 sn için “N sn”. Birim 5320, şema 648, akış 458.

> **v2.863 Gün sınırı yerel saate göre; gün başı boş durumu** (2026-12-22):
> `reviewedAt` UTC yazılırken gün kovası yerel gündü; 00:00–03:00 (TR) arası kararlar düne düşüyordu. `localDayKey` ile pencere, günlük hedef ve “bugün” sayımı yerel güne bağlandı. Gün başında “Bugün henüz çalışılmadı”. Birim 5299, şema 648, akış 458.

> **v2.862 Son teslim durumu doğru yazılır** (2026-12-21):
> Tarih yoksa “Tarih girilmedi” (yetişiyor denmez), geçmişse “Süre geçti / Son teslim 3 gün önce geçti”, bugünse “Son teslim bugün”. Birim 5290, şema 648, akış 458.

> **v2.861 Bilgi ikonları: kopyalanmayan işaret, erişilebilir ad** (2026-12-21):
> ⓘ işareti etikete yapışıyordu (“Okuma konforui”); artık seçim dışı ve her ikonun `aria-label`ı var (ipucunun ilk cümlesi). Görünüm değişmedi. Birim 5279, şema 648, akış 458.

> **v2.860 Yazım birliği: “Yetişiyor — …” ve %39** (2026-12-21):
> Karar cümlesinde tire çevresine boşluk; yüzde işareti sayıdan önce (%39); “Bölümlenmemiş aralık (adet)”. Sayıların anlamı değişmedi. Birim 5274, şema 648, akış 458.

> **v2.859 Boşluk sesi dinleme süresi; bölümlenmemiş kayıt süre dışı** (2026-12-21):
> Bölümlenmemiş aralıklar karar hızıyla çarpılmıyor, dinleme süresi (1×) olarak ekleniyor; hiç bölümlenmemiş kayıt süre tahminine girmiyor ve “N kayıt bölümlenmedi (süre dışı)” uyarısı veriyor. Kayıt listesindeki “0 bölüm · 0 sn ses” ifadesi kaldırıldı. Birim 5272, şema 648, akış 458.

> **v2.858 İş yükü sayfası: tek karar, tek başlık, çubuklar** (2026-12-21):
> Sayfa “Yetişiyor musun?” sorusuyla açılır; yanıt tek cümle, altında bugünün hedefi hedef işaretli çubukla. Ölçüm şeridi altı metrik kartı; dayanak “Nasıl hesaplandı?” bölümünde katlanır. Kalan iş kayıt bazında oransal çubuk, kontrol dağılımı tek %100 çubuk + efsane. Sayfa başlığı her genişlikte tek kez görünür; durum çubuğu hiçbir genişlikte kesmez. Birim 5258, şema 648, akış 458; UI denetimi yeni bulgu 0, CSS ölü 0.

> **v2.857 İş yükü tahmini ölçüm penceresine bağlandı; boşluk sesi kalan işe girdi** (2026-12-21):
> Hız yalnız etkin sürenin ölçüldüğü günlerdeki kararlardan hesaplanır (pencere dışı onaylar paydaya girmez). Kalan iş bölümlenmemiş sesi de içerir; hiç bölümlenmemiş kayıt “bitti” sayılmaz. “Bugün etkin çalışma” gerçek süredir; ilerleme %100’de kesilmez; iki günden sonra tahmin aralık olarak verilir. Birim 5236, şema 648, akış 458.

> **v2.856 İş yükü boş durumunda sıradaki adım düğmesi** (2026-12-21):
> Ölçülecek veri yokken İş yükü sayfası nedeni yazar; artık `nextStep` ile aynı kaynaktan gelen bir düğme de sunar (dosya yok → Yeni dosya/Paket; künye eksik → Künyeyi tamamla; künye tamam → Delil ekle). Birim 5207, şema 648, akış 458.

> **v2.855 Yazım kuralı netleşti: duyulduğu gibi** (2026-12-21):
> Ağız söyleyişi standart Türkçeye çevrilmez (`gidiyom` → `gidiyom`). “Ortografik” = Türk alfabesi, IPA değil. TDK yazımı yalnız yerleşik yazılı biçim için. Köken (Arapça/Fransızca) dil değişimi değildir. v2.854’ün yanlış anlaşılan cümlesi düzeltildi. Birim 5200, şema 648, akış 458.

> **v2.854 “Dil değişimi” işareti Türkçe kalıp sözleri kapsamaz** (2026-12-21):
> Gözlem işareti ve metin etiketi ipuçlarına sınır: selamünaleyküm, aleykümselam, alo gibi TDK maddesi olan kalıp sözler dil değişimi sayılmaz. Yazım ortografik kalır. Birim 5200, şema 648, akış 458.

> **v2.853 İş yükü sayfası kayar; bölüm sırası** (2026-12-21):
> İş yükü sayfasına kaydırma kuralı eklendi (alt bölümler erişilebilir). Sıra: tahmin → Bugün → ölçülen iş yükü → kontrol dağılımı → ayrıntı. Akış testi gerçek Chromium’da `overflowY === 'auto'` doğrular. Birim 5195, şema 648, akış 458.

> **v2.852 Özet ve İş yükü: tek büyük cevap + metrik kartları** (2026-12-21):
> Pano dili: hero (tek büyük cevap) → metrik kartları (etiket + değer + bağlam) → bölümler → katlanır ayrıntı. Sayılar çip olmaktan çıktı; çipler yalnız durum/dağılım. Teslim, tahmin, Bugün ve iş yükü özeti yeniden yazıldı. Birim 5195, şema 648, akış 457.

> **v2.851 İş yükü ayrı sayfa; Özet’te mini özet** (2026-12-21):
> Yeni “İş yükü” görünümü (rota is-yuku): iş yükü, tahmin, Bugün, dağılım ve katlanır ayrıntılar. Özet’te dört sayılık mini özet + “İş yükü →”. `view.workload`, `renderWorkloadPage`, `workloadMiniHtml`. Birim 5195, şema 648, akış 457.

> **v2.850 Kontrol paneli katmanlı; Özet’e amaç satırı** (2026-12-21):
> Rapor Kontrol panelinde yalnız “Engelleyen eksikler” açık; uzman/öneri grupları katlanır. Özet başlığına sabit amaç satırı. Birim 5189, şema 648, akış 457.

> **v2.849 Bugün: günlük hedef ve bugünkü ilerleme** (2026-12-21):
> İş yüküne “Bugün” bölümü: bugün karara bağlanan, bugünkü etkin çalışma, son teslimden otomatik günlük hedef, ilerleme % ve hedefe kalan. Hedef gün içinde kaymaz. Birim 5182, şema 648, akış 457.

> **v2.848 Kayıt kartında kalan süre; iş yükü ayrıntısı katlanır** (2026-12-21):
> Her kayıt kartında “≈ 35 dk” kalan iş tahmini (aynı ölçülen hız; yeterli ölçüm yoksa çip yok). İş yükünde tahmin + kontrol dağılımı açık, emek/zorluk/kapsam “Ayrıntılı iş yükü” altında katlanır. Birim 5170, şema 648, akış 457.

> **v2.847 Bilgi mimarisi: Özet sadeleşti, Süreç tek harita** (2026-12-21):
> Özet’teki sekiz satırlık akış listesi kaldırıldı; yerine “Sıradaki adım” kartı (tek adım + ilerleme + Aç). Tam harita Süreç’te. Hızlı erişim: Delil ekle · İncelemeye git · Rapora git. Kullanılmayan `.workflow-step` CSS’i silindi. Birim 5165, şema 648, akış 457.

> **v2.846 Tahmin: gün sürerken kapasite şişmiyor** (2026-12-21):
> Günlük kapasite tamamlanmış günlerden; bugünün kısmi süresi kapasite sayılmaz (“gün sürüyor”). Bitiş tarihi erken saatlerde şişmez. Birim 5165, şema 648, akış 457.

> **v2.845 Tahmin tamamen otomatik** (2026-12-21):
> “Yetişmek için günde ≈ X yeter” (kalan iş / kalan gün) ve “Kalan iş (kayıt)” (uzun önce) eklendi; elle ayar yok. Özet açıkken panel 30 sn’de bir kendiliğinden tazelenir. Birim 5162, şema 648, akış 457.

> **v2.844 Dashboard: ölçülen hıza göre tamamlanma tahmini** (2026-12-21):
> İş yükü paneline “Tamamlanma tahmini”: ölçülen hız (etkin çalışma / dinlenmiş ses), kalan ses/bölüm, tahmini süre, tahmini bitiş ve son teslime göre yetişme. Etkin süre yalnız deşifre ekranında ve boşta sayılmadan ölçülür (`work`). Zorluk oranı = kalan/dinlenmiş bölüm yoğunluğu (0,7–1,6). Yeterli ölçüm yoksa tahmin üretilmez. Birim 5155, şema 648, akış 457.

> **v2.843 Rapor tarihi bugünü izler; künye temiz** (2026-12-21):
> Rapor ekranı açılınca rapor tarihi bugüne çekilir (elle sabitlenmiş/UYAP/arşiv hariç); değişince tek bildirim. Künyede parantezli hesap açıklaması kaldırıldı; dayanak dashboard’da. `report.dateManual`, `syncReportDateToday`. Birim 5130, şema 648, akış 457.

> **v2.842 Teslim tarihleri: kalan gün ile erken teslim ayrıldı** (2026-12-21):
> Künyede “erken teslim” dayanağını yazar (rapor tarihine / UYAP gönderimine göre); dashboard rapor tarihi eskiyse nedeni söyler. Özet kartı “ÇÖZÜMLENEN” → “BÖLÜM”. `deliveryInfo.uyapDay`, `deliveryReportDateNote`. Birim 5125, şema 648, akış 457.

> **v2.841 Belirsiz okumalar hizalı mini tablo** (2026-12-21):
> “Belirsiz okumalar” notu tek satır yerine tablo: BÖLÜM · ZAMAN · 1. OKUMA · 2. OKUMA · SEÇİLEN; seçim yoksa “seçilmedi”. `ambiguousTableModel` tek kaynak; HTML/DOCX/UDF aynı tabloyu basar. Birim 5120, şema 648, akış 457.

> **v2.840 Belirsiz okumada seçim zorunlu değil** (2026-12-21):
> İki okuma yazıldıysa bölüm tamam sayılır (yüzde 100'e ulaşır); “Seçilen” boş bırakılabilir, rapor “seçilmedi” yazar. Rapor cümlesi seçim durumuna göre değişir. Ölçüt: okuma yazıldı mı (`ambiguousUnchosen` ayrı sayılır). Birim 5119, şema 648, akış 457.

> **v2.839 Kilit cümlesi kapıyla aynı şeyi söyler** (2026-12-21):
> Eksik inceleme uyarısı kilidin gerçek durumunu söyler: kontrol bekleyen/yeniden dinle/makine varsa “kilitli”; yalnız seçimsiz belirsiz okuma kaldıysa “kilitli değil, raporda ‘seçilmedi’ yazılır” (v2.805: seçim zorunlu değil). Birim 5113, şema 648, akış 457.

> **v2.838 Rapor kilidi: kaç bölüm, hangi durumdan** (2026-12-21):
> “Rapor öncesi kontrol” eksiği türlere ayırır: çözümlendi (makine) · kontrol bekliyor · yeniden dinlenecek · belirsiz okumada seçim yok; ardından “İlk eksik: kayıt, aralık, durum”. İnceleme kuralı tek kaynağa indi (`isReviewed` = `isFinalSegmentReview`). Birim 5110, şema 648, akış 457.

> **v2.837 Belirsiz okuma ilerleme yüzdesini düşürmüyor** (2026-12-21):
> Okuması **seçilmiş** belirsiz okuma denetlenmiş sayılır ve yüzdeye girer (100'e ulaşılabilir); seçim yoksa eksik kalır. Ölçüt `pendingBreakdown` ve rapor `reviewStatusSentences` ile aynı: approved + inaudible + ambiguousChosen. Belirsiz okuma “Onaylandı” sayılmaz; rapor iki okumayı ve seçileni yazar. Yardım ekranındaki bozuk başlık düzeltildi. Birim 5104, şema 648, akış 457.

> **v2.836 İsteğe bağlı “İÇİNDE OLDUĞU SATIR” sütunu** (2026-12-21):
> Bulgular deşifre tablosuna **varsayılan kapalı** yeni sütun: iç içe satırda ana satırın zaman aralığını yazar, serbest satırda `—`. Kod değil aralık yazılır (NO varsayılan kapalı). İç içe satır yoksa sütun çizilmez. Sıra/genişlik ayarlanabilir; HTML/DOCX/UDF aynı sütunu basar. Sütun sırası göçü yeni sütunları tanıyacak şekilde düzeltildi. Birim 5098, şema 648, akış 457.

> **v2.835 Rapor: “iç içe satır” sade dille** (2026-12-21):
> Gösterim anahtarı → “Teknik terimler” tablosuna **İç içe satır** satırı eklendi: zaman aralığı başka bir satırın içinde kalan satırın, kapsayan satırda konuşan kişi konuşurken söylenen söz olduğu ve kapsayan satırın bölünmediği sade dille yazılı. Tablo hücresi, sütun ve metin değişmedi; B numarası gerekmez. HTML/DOCX/UDF aynı satırı basar. Birim 5091, şema 648, akış 457.

> **v2.834 Eşzamanlı bölüm: zaman sırası, aralıktan hedef, kenar toleransı** (2026-12-21):
> Ana konuşmacı susmadan araya giren karşılıklar artık arka arkaya eklenir: hedef A–B aralığından bulunur, satırı yeniden seçmek gerekmez. Karşılıklar zaman sırasında listelenir; sonra eklenen öne geçmez, bölüm numaraları ve rapor sırası kaymaz. İç içe satırlar girintili ve `↳` rozetli; ana satırda `⇥ N`. Kenara değen aralık kabul edilir; 0,1 sn'ye kadar taşma sınıra çekilir ve söylenir, büyük taşmada `S` önerilir. Ana bölümle aynı aralık reddedilir. `parentId` ile kimlik bağı; bölme/birleştirmede çocuk bağı korunur. Birim 5088, şema 648, akış 457.

> **v2.833 Yeniden çözümleme bitince metin alanına odaklan** (2026-12-20):
> **Alt+Ç** ile başlatılan bölüm çözümlemesi bitince deşifre metni alanı odaklanır ve imleç sona gelir; fareyle metne tıklama kalkar. Odak başka yazma alanındaysa, pencere açıksa veya başka bölüme geçildiyse çalınmaz. Fare menüsünden başlatılan çözümlemede odak değişmez. Saf `shouldFocusTextAfterRetranscribe` kararı; `focusActiveTextarea(..., { atEnd: true })`. Birim 5054, şema 648, akış 457.

> **v2.832 Yeniden çözümleme onayı yalnız korunacak metinde** (2026-12-20):
> `Alt+Ç` / “↻ Bu aralığı çözümle” artık her metin varken onay sormaz. Yalnız makine çıktısı ve “Kontrol bekliyor” ise doğrudan başlar; elle düzenlenmiş (textRev/geçmiş), onaylanmış, anlaşılmadı/yeniden dinle/belirsiz okuma kararı verilmiş veya ikinci göz önerisi olan metinde onay ister. Saf `retranscribeNeedsConfirm` kararı; geri alma, ilerleme ve hedefli tazeleme değişmez. Birim 5045, şema 648, akış 457.

> **v2.831 Ctrl+Alt+1…9 ile metin alanından konuşmacı ata** (2026-12-20):
> Deşifre metni alanında yazarken **Ctrl+Alt+1…9** (Mac’te Cmd+Alt+1…9) aktif bölüme o sıradaki konuşmacıyı atar; odak metinde kalır, “metinden çık → Alt+1/2 → geri dön” adımı kalkar. Yalnız metin alanında ve Serbest/Düzenle/İncele modlarında çalışır; Oku/Zaman kapalı, AltGraph elenir. Atama yerinde güncellenir; ses yeniden çözümlenmez. Metin alanı ipucu ve yardım listesi güncellendi. Birim 5033, şema 648, akış 457.

> **v2.830 Ctrl+Enter ile metin alanından onayla ve sonrakine geç** (2026-12-20):
> Deşifre metni alanında yazarken **Ctrl+Enter** (Mac’te Cmd+Enter) aktif bölümü onaylar ve sonraki bölüme geçer; “satıra tıkla → 1 → ↓” adımları kalkar. Sorunsuz bölümde **Enter** onaylayıp ilerler. Kısayol yalnız metin alanında çalışır; Oku ve Zaman modlarında karar üretmez. Metin değiştiyse durum yine Kontrol bekliyor olur. Metin alanı ipucu ve yardım listesi güncellendi. Birim 5033, şema 648, akış 455.

> **v2.829 Alt+Ç ile aktif bölümü yeniden çözümle** (2026-12-20):
> Bölüm satırı seçiliyken **Alt+Ç**, sağ tık/⋮ menüsündeki “↻ Bu aralığı çözümle” işini çalıştırır. Dinle → sorun varsa Alt+Ç → metni düzelt → 1 ile onayla akışında iki fare adımı kalkar. Onay sorusu, geri alma, ilerleme şeridi ve hedefli tazeleme korunur; metin alanında yazarken çalışmaz, Alt+1…9 gibi klavye moduna bağlıdır. Yardım ve alt klavye listesine eklendi. Birim 5033, şema 648, akış 453.

> **v2.828 Son bölüme dönüş, metin alanı kayması ve yükseklik hatırlama** (2026-12-20):
> Açılışta (sürüm güncellemesi/sekme yenileme) etkin bölüm listeye ve ana alana kaydırılır. Deşifre metnine tıklayınca “Düzenleme · F8 oynat · Esc çık” ipucu için yer ayrılır; metin alanı kaymaz. Kulakçıktan ayarlanan metin yüksekliği `data-ta-fixed` ile korunur; yazarken/çizimde sıfırlanmaz, etikete çift tık sıfırlar. Birim 5033, şema 648, akış 451.

> **v2.827 Bölüm silme ve arka plan güncellemeleri de sayfayı yenilemez** (2026-12-20):
> Bölüm silme ve “önceki bölümleri geri yükle” artık `renderAudioList()` çağırmaz; yalnız liste, panel, durum ve sayaçlar tazelenir, oynatıcı/oynatma konumu korunur. Arka plan gömülü metadata okuması tam kart çizmez. `renderSegments` kart başlığındaki kontrol oranını yerinde günceller. Yeniden çözümleme sonrası satır kısa süre vurgulanır. Birim 5031, şema 648, akış 451.

> **v2.826 Bölüm yeniden çözümlemesi sayfayı yenilemez** (2026-12-20):
> Yeniden çözümleme sonrası `renderAudioList()` kaldırıldı; yalnız bölüm satırı, durum bölgesi, filtre sayaçları ve açık detay tazelenir. Oynatıcı, dalga, metin imleci ve kaydırma korunur; çalma devam eder. Filtreli listede yalnız bölüm listesi yeniden çizilir. Birim 5031, şema 648, akış 451.

> **v2.825 Model önbelleği korunur, VRAM boşaltılabilir** (2026-12-20):
> Service worker artık yalnız eski `akis-*` kabuk önbelleklerini siler; `transformers-cache` korunur, sürüm güncellemesi modeli yeniden indirmez. Durum “önbellekten yükleniyor” / “indiriliyor” ayrımını ve “model belleğe alınıyor” aşamasını yazar. Ayarlar → Model → **Bellekten çıkar** VRAM’i boşaltır (dosyalar silinmez); isteğe bağlı “sekme arka plana geçince 30 sn sonra çıkar” anahtarı. Başarılı cihaz/dtype planı hatırlanır. Large + llama/Gemma 6 GB VRAM notu. Birim 5031, şema 648, akış 451.

> **v2.824 Bölüm çözümlemesinde görünür ilerleme** (2026-12-20):
> Sağ tık → “↻ Bu aralığı çözümle” işi sessiz başlamaz: ekranın altında kalıcı şerit (model hazırlanıyor · ses hazırlanıyor · metin üretiliyor · kaydediliyor), model indirmesinde yüzde ve dosya sayısı; bölüm satırında “çözümleniyor…” rozeti. Seçili model yüklü modelden farklıysa nedeni başlamadan söylenir. Aynı bölüme ikinci basış işi bozmaz; sayfa iş sürerken yeniden yüklendiyse açılışta “önceki çözümleme tamamlanmadı” uyarısı. Metin/onay/ölçüm değişmez.

> **v2.823 Aktarılan söz tırnakla gösterilir** (2026-12-20):
> Konuşmacının daha önce söylenmiş bir sözü (kendi sözü veya karşı tarafın sözü) yinelediği tırnak içinde gösterilir; tırnak “şimdi söylendi” anlamına gelmez. Şu ana ait soru/istek tırnaklanmaz; dolaylı anlatımda tırnak yok. Etiket menüsüne “Aktarılan söz (“ ”)” düğmesi; Sıradaki işte dengesiz tırnak uyarısı (kilit yok, otomatik düzeltme yok). Gösterim anahtarına yeni satır; üç çıktı aynı. Birim 5031, rapor 1381, akış 451.

> **v2.822 OKUMA METNİ: deneysel “Sahne” düzeni** (2026-12-20):
> Yeni bölüm yok; OKUMA METNİ → Düzen → Sahne (blok blok). Aynı metin tur tur: konuşmacı, zaman, süre, ara, gözlem etiketleri. Varsayılan düzen değişmedi. Metin tabanlı; HTML/DOCX/UDF aynı. Birim 5015, rapor 1379, akış 451.

> **v2.821 Konuşmacı zaman çizelgesi siyah-beyazda da okunur** (2026-12-20):
> “Konuşma sırası” her yerde “Konuşmacı zaman çizelgesi” oldu. Açıklama “dolu blok / boşluk / kesikli çerçeve” diliyle yazılır; renk adı geçmez. Eşzamanlı konuşma kesikli siyah çerçeveyle. Giriş cümlesi, okuma açıklaması, kapsam notu ve kişi anahtarı ayrı ayrı kapatılabilir; açıklama metni düzenlenebilir. Bölüm varsayılan kapalı. Birim 5009, rapor 1371, akış 448/448.

> **v2.820 Süzgeç görünür, araç çubuğu okunur** (2026-12-19):
> Süzgeç çipleri kısa ad + sayı; süzgeç açıkken kalıcı “Süzgeç açık … N/M” şeridi ve Tümünü göster; konuşmacı çipi n/total + ×; araçlarda Yoğunluk/Sıradaki/Paragraf/Terim etiketleri; anlam rengi; 901–1279 px’te yalnız ikon + sayı, şerit açık. Birim 4993, şema 637, akış 441/441, UI 0.

> **v2.819 Detay odağında bölüm paneli yanında** (2026-12-19):
> ⤢ detay odağında bölüm düzenle paneli listeyi örtmüyor; sağda ayrı sütun (grid). Genişlik tutamaçla ve hatırlanır; ≤900 px’te alt bölüm. Inspector üstte. Akış testi üst üste binme kontrolü. Birim 4987, şema 637, akış 440/440, UI 0.

> **v2.818 Detay odağında Konuşmacılar üstte** (2026-12-19):
> ⤢ detay odağında Inspector z-index 100’de kaldığı için sabit bölüm panelinin (1195) altında kalıyordu; Inspector 1300, karartma 1299. Konuşmacılar sekmesi tıklanabilir. Akış testi z-index + elementFromPoint. Birim 4987, şema 637, akış 439/439, UI 0.

> **v2.817 Metin yüksekliği hatırlanır + Sınır filtresi** (2026-12-19):
> Deşifre metni kulakçıktan ayarlanan yükseklik hatırlanır (etikete çift tık sıfırlar). Araç çubuğunda yalnız sınır önerisi olan satırları gösteren Sınır filtresi. Birim 4987, şema 637, akış 437/437, UI 0.

> **v2.816 Sınır önerisi satırda görünür** (2026-12-19):
> Öneri olan satırda ✂/⇄ Sınır rozeti ve ince şerit; rozet paneli öneriye odaklar, aktif satırda bir kez nabız (hareket azaltmada yok). Filtre/araç ikonları daha koyu ve seçilebilir. Birim 4979, şema 637, akış 437/437, UI 0.

> **v2.815 Sınır önerisi** (2026-12-19):
> Sıradaki iş → Sınır önerisi paneli: böl/bitir için gerekçeli öneri; Git/Uygula/Geç, otomatik uygulama yok. 45 sn üstü, 30 sn + durak, anlaşılmıyor karışımı, kısa/kırık bölüm. Durak bul 0,8/1,5 sn eşiği ve onay ister. Sıradaki işte görünür. Birim 4979, şema 637, akış 437/437.

> **v2.814 Anlaşılmadı + [anlaşılmıyor] çelişmiyor** (2026-12-19):
> Durum “Anlaşılmadı” ve metin yalnız `[anlaşılmıyor]` / `[kısmen anlaşılmıyor]` iken “metin dolu” uyarısı çıkmıyor. Gerçek söz varsa uyarı sürüyor. Birim 4965, şema 637, akış 435/435.

> **v2.813 Yardımcı sözcük silemez, ekleyemez** (2026-12-19):
> Deşifre yardımcısı yalnız yazım/noktalama düzeltir. Sözcük silme/ekleme, bağlaç ekleme, yarım kelime (`ka-`) tamamlama, tekrar (`bizde bizde`) silme ve sıra değişikliği ayrı uyarı olur; her uyarı tek tek işaretlenmeden öneri uygulanmaz. Silinen sözcük farkta kırmızı çerçeveli. Yalnız yazım değiştiyse “temiz” notu. Birim 4956, şema 637, akış 435/435.

> **v2.812 Tur bandı tek renk ve görünür** (2026-12-19):
> Tur şeridi HTML/DOCX/UDF'te aynı ton (#EEF3F8); önce üç ayrı ton vardı ve ekranda seçilemiyordu. Siyah-beyazda kaybolur; baskıda turu birleşik hücre çerçevesi gösterir. Ayar kapalıyken eski satır şeridi. Rapor 123.

> **v2.811 Birleşik hücre dikey ortalı** (2026-12-19):
> Konuşmacı adını taşıyan birleşik hücre bloğun ortasında; HTML ve UDF, Word ile eşitlendi (HTML `vertical-align:middle`, UDF `align="vcenter"`). Sıradan hücreler üstte. Veri değişmez. Rapor 123.

> **v2.810 Tablo şeridi tur başına** (2026-12-19):
> Aynı konuşmacının turu boyunca bütün satırlar aynı arka planı paylaşır; şerit satır başına değil tur başına döner. Birleşik hücre "yırtılmış" görünmez. Atanmamış satır kendi turunda. Ayar kapalıyken eski satır bazlı şerit. HTML/DOCX/UDF aynı. Rapor 123.

> **v2.809 Konuşmacı hücresi tur boyunca birleşik** (2026-12-19):
> Deşifre tablosunda KOD/ETİKET/KİŞİ KODU/KİŞİ ETİKETİ hücreleri aynı konuşmacının ardışık satırlarında tek hücrede birleşir; her cümle kendi zamanı ve kararıyla kalır. Atanmamış satır birleşmez. Ayar: Bulgular → Konuşmacı hücresi (varsayılan birleştir). HTML rowspan, DOCX vMerge, UDF rowspan. Rapor 122.

> **v2.808 Kapalı sütun notu isteğe bağlı ve kısa** (2026-12-18):
> Tablo altı gözlem/durum notu varsayılan kapalı; istenirse "Kapalı sütun notları" parçasıyla açılır. Liste kısa: "eşzamanlı konuşma: 60 bölüm (ilk B053, son B197)". Sütun açıksa yazmaz. Birim 4935, şema 637, akış 434/434, UI 0.

> **v2.807 Kapalı sütun notu tür bazında** (2026-12-18):
> Gözlem notu bölüm bölüm değil, tür + bölüm kodları: "eşzamanlı konuşma (12): B053, B054…". Gözlemsiz bölüm listelenmez ("—" gürültüsü bitti). Durum notları da tür bazında. Metin değişmez. Birim 4935, şema 637, akış 434/434, UI 0.

> **v2.806 Sütun kapalıyken gözlem/durum not olarak yazılır** (2026-12-18):
> DURUM/GÖZLEM sütunu kapalıysa gözlemler "Gözlemler:", onay dışı durumlar "Durum notları:" olarak tablo altında yazılır. Deşifre metni değişmez (otomatik etiket yok). Üç çıktı aynı. Birim 4934, şema 637, akış 434/434, UI 0.

> **v2.805 Belirsiz okuma serbest, DURUM/GÖZLEM içeriğe uyar** (2026-12-18):
> Seçimsiz belirsiz okuma raporu kilitlemez; notta "seçilmedi" yazar. Belirsiz paneli yalnız durum belirsizken; kayıt varsa "Belirsiz okumaya dön". Listede eşz./kesti rozetleri. DURUM/GÖZLEM sütunu içerik yoksa çizilmez (Onaylandı tekrarı yok); metin otomatik değişmez. Birim 4931, şema 637, akış 434/434, UI 0.

> **v2.804 Konuşmacı kodu anahtarı gerçekten çalışıyor** (2026-12-18):
> Etiket üretimindeki `|| code` geri düşmesi kaldırıldı; "Konuşmacı Kodu" kapatılınca S1/S2 yazılmıyor. Kod+etiket kapalıysa etiket boş (tire yok). Görsel/tablo/üç çıktı aynı. Birim 4926, şema 637, akış 434/434, UI 0.

> **v2.803 Grafik açıklaması nötr ve kapatılabilir** (2026-12-18):
> Açıklama yalnız grafiği anlatır (satır=konuşmacı, blok=konuşulan aralık, kırmızı=üst üste, eksen=zaman); uygulama/ekran ifadesi yok. "Grafiğin altına açıklama yaz" anahtarı (varsayılan açık) üç çıktıyı yönetir. Birim 4924, şema 637, akış 434/434, UI 0.

> **v2.802 Rapor dilinden baskı/renk açıklaması çıkarıldı** (2026-12-18):
> "Siyah-beyaz çıktıda da satırlar ayırt edilir" cümlesi kaldırıldı; görselin altında yalnız kişi anahtarı var. Tablo yedeğinde yalnız ■/· açıklaması. Birim 4921, şema 637, akış 434/434, UI 0.

> **v2.801 Konuşma sırası: notlar ve etiketler görsele uyduruldu** (2026-12-18):
> Alt açıklama görseli anlatıyor; "Grafik etiketleri" seçimleri görsele de uygulanıyor; renk notu görsel/tablo için ayrı. UDF img kapsamı düzeltildi. Birim 4921, şema 637, akış 434/434, UI 0.

> **v2.800 Konuşma sırası: ekrandaki şeridin birebir görüntüsü** (2026-12-18):
> Tarayıcı `spk-timeline` çizimini PNG'ye çevirip rapora koyar (aynı renkler, kulvarlar, gerçek font); UDF/DOCX aynı görüntü. "Görünen konuşmacılar" kutularıyla konuşmacı çizimden çıkarılır (üç çıktıda). Canvas yoksa metin tablo yedeği. Birim 4921, şema 637, akış 434/434, UI 0.

> **v2.799 Konuşmacı kulvarları: ekrandaki şeridin aynısı** (2026-12-18):
> Rapor: satır=konuşmacı, sütun=zaman; konuşulan aralık konuşmacı rengiyle dolu, ■/· işaretli. Aynı sütunda iki ■ üst üste. Renk yalnız kolaylık; siyah-beyazda ■ görünür. Üç çıktı aynı (HTML hücre arka planı, DOCX/UDF hücre dolgusu). Varsayılan kapalı. Birim 4916, şema 637, akış 434/434, UI 0.

> **v2.798 Konuşma sırası: deşifre listesi gibi** (2026-12-18):
> Matris kaldırıldı; ZAMAN · KONUŞMACI · SÜRE listesi. Bitişik aynı konuşmacı tek satırda birleşir; üst üste ayrı satır. Anahtar: A = Koca (eş). Ad "Konuşma sırası"; üç çıktı aynı; varsayılan kapalı. Birim 4916, şema 637, akış 434/434, UI 0.

> **v2.797 Konuşmacı zaman çizelgesi METİN tablo** (2026-12-18):
> PNG grafik kaldırıldı; 16 aralıklı zaman matrisi: ZAMAN · S1 · S2, ■ konuşma / · sessizlik, aynı satırda iki ■ üst üste. Anahtar: S1 = Koca (arayan) — A. Üç çıktı aynı; görsel/font sorunu yok. Varsayılan kapalı. Birim 4914, şema 637, akış 434/434, UI 0.

> **v2.796 Zaman çizelgesi: yazı boyu, kişi satırı, ayar yeri** (2026-12-18):
> Görsel ~730 px / 12 px yazı (gövde boyu); kişi bağı görselin altında metin (S1 → A · Koca (eş)); etiket ≤20 karakter, yarım parantez yok. Grafik etiketleri ayrı kutu değil, "Konuşmacı zaman çizelgesi" parçasının altında. Varsayılan kapalı. Birim 4919, şema 637, akış 434/434, UI 0.

> **v2.795 Konuşmacı zaman çizelgesi okunur hâle geldi** (2026-12-18):
> İç içe parantez bitti (S1 · Kiracı — A · Koca (eş)); görsel 1.600 → ~820 px, yazı sayfada ~7 → ~13 px; etiket 18 karakterde kesilir. Ad "Konuşmacı zaman çizelgesi"; açıklama mahkeme diliyle; varsayılan kapalı. Birim 4918, şema 637, akış 434/434, UI 0, CSS 0.

> **v2.794 İki tablo ayrı açılır; notlar tek biçim** (2026-12-18):
> Bölüm ayarlarında "Kişiler tablosu (A/B/C)" ve "Kayıt konuşmacıları tablosu (S1/S2)" ayrı parça; her birinin sütun çipleri kendi altında. Notlar HTML'de madde imli ve büyük görünüyordu; üç çıktı artık düz paragraf. Şema 637, rapor 8 yeni kontrol, akış 434/434, UI 0, CSS 0.

> **v2.793 Konuşmacı tabloları ayrıldı** (2026-12-18):
> Rapor konuşmacı bölümü iki tablo: KİŞİLER (A/B/C; EŞLEŞTİRME sütunu) ve KAYIT KONUŞMACILARI (S1/S2; KİŞİ KODU sütunu). "KAYIT-02'deki S2 kim?" tek bakışta okunur. Sütunlar iki tabloda ayrı açılıp kapatılır; üç çıktı aynı. Birim 4914, şema 635, bağlam 35, akış 434/434, UI 0, CSS 0.

> **v2.792 Etiket alanı düzeltmeleri** (2026-12-18):
> Etiket yazarken son harf silinemiyordu (boş değer geri yazılıyordu); artık yazarken boş kalır, odak çıkışında geri konur. Dayanak açıklaması etiketi gramer yuvasına sokmaz ("Arayan (eş)" etiketi, … dayanmaktadır). Sözlüğe Koca/Karı/Ağabey/Abla eklendi; anahtar satırı çift parantez yerine tire kullanır. Birim 4913, şema 635, bağlam 35, akış 434/434, UI 0, CSS 0.

> **v2.791 Konuşmacı etiketi: hazır sözlük + dayanak** (2026-12-18):
> Etiket alanı hazır sıfat listesi sunar (Arayan, Aranan, Eş, Kardeş, Davacı…) ve serbest yazı korunur. Yeni "Etiket dayanağı": uzman değerlendirmesi · konuşmada beyan · üçüncü kişinin hitabı · ses benzerliği ölçümü · dosya bilgisi. Rapor cümlesi buradan üretilir; dayanak yoksa cümle yok. Raporda DAYANAK sütunu + Konuşmacı anahtarı (A = Arayan (eş) (uzman değerlendirmesi)); ikisi de kapatılabilir. Birim 4913, şema 635, bağlam 35, akış 432/432, UI 0, CSS 0.

> **v2.790 Sağ tık ve seçim: kontrol bizde** (2026-12-18):
> Okuma yüzeylerinde sağ tık AKİS menüsünü açar: Kopyala · Saat kodunu kopyala · Bağlantıyı kopyala · Seçimi bırak · Tarayıcı menüleri. Buluta gönderen öğe yok. Tarayıcı menüsü Shift+sağ tık ve yazı alanlarında korunur. Ayar: Görünüm → Menü ve seçim. Yardım: "Tarayıcı menüleri ve sağ tık" (Edge mini menü kapatma yolu). Arayüz yazısı seçilemez. Birim 4913, şema 612, bağlam 35, akış 428/428, UI 0, CSS 0.

> **v2.789 Eşzamanlı bölüm ana cümleyi bölmüyor** (2026-12-16):
> Kullanıcı geri bildirimi: ana bölüm artık bölünmez, araya yalnız diğer konuşmacının satırı eklenir; ana metin/sınır/onay korunur, üçüncü bölüm oluşmaz. Zaman sütunu kapsamayı gösterir. Kenara yapışan aralık reddedilir (`inside`). Birim 4913, şema 612, akış 422/422, UI 0, CSS 0.

> **v2.788 Eşzamanlı bölüm — iç içe** (2026-12-16):
> Ana konuşmacı susmadan araya giren “hıhı/evet/tamam” karşılıkları: A–B işaretle, `E`; ana bölüm tek noktadan bölünür, araya yeni bölüm girer, ana söz korunur. Süre/konuşmacı uydurulmaz; gözlem otomatik, metne etiket yok, iş listesi sessiz. Rapor kilidi yok. Birim 4915, şema 612, akış 422/422, UI 0, CSS 0.

> **v2.787 Ses profili karşılaştırma** (2026-12-15):
> Bölümde “Ses profili”: iki bölümün F0, RMS/tepe, spektral bant, SNR, kırpılma ve ortalama spektrumu yan yana. Spektral benzerlik tanımlayıcı; kimlik/aynı kişi kararı değil. Model gerekmez. Birim 4868, şema 612, akış 422/422, UI 0, CSS 0.

> **v2.786 Ses benzerliği öneri şeridi** (2026-12-15):
> “Benzerlik ölç” düğmesi; model A/B/C kümelerini spektrogram üstünde ince şerit olarak gösterir. Atama/kimlik değil. Alt şerit atama, üst şerit öneri. Birim 4860, şema 612, akış 418/418, UI 0, CSS 0.

> **v2.785 Spektrogramda F0 perde izi** (2026-12-15):
> F0 düğmesi; perde izi beyaz çizgi, worker’da otokorelasyon. Kimlik değil, akustik gösterge. Görünür aralık + önbellek. Birim 4860, şema 612, akış 417/417, UI 0, CSS 0.

> **v2.784 Spektrogramda konuşmacı önerisi düğmesi** (2026-12-15):
> Spektrogram yardım satırına “Konuşmacı öner” eklendi; boş bölümler için anonim ses benzerliği önerisi. Kimlik değil, öneri; model indirebilir. Birim 4860, şema 612, akış 415/415, UI 0, CSS 0.

> **v2.783 Spektrogram WebGL + konuşmacı renk şeridi** (2026-12-15):
> Spektrogram WebGL ile çizilir; yoksa 2D yedeği. Alt renk şeridi uzmanın konuşmacı atamasını gösterir; ses ayrıştırması değildir. Birim 4860, şema 612, akış 414/414, UI 0, CSS 0.

> **v2.782 Spektrogram: Web Worker ve kalite modu** (2026-12-15):
> FFT Web Worker'a taşındı; worker yoksa ana iş parçacığı yedeği var. Spek yanında Hızlı/Dengeli/Hassas kalite seçici; tercih tarayıcıda. WebGL eklenmedi (çizim darboğaz değil, risk yüksek). Birim 4860, şema 612, akış 413/413, UI 0, CSS 0.

> **v2.781 Spektrogram çizimi hızlandırıldı** (2026-12-15):
> Piksel başına fillRect yerine ImageData; tam spektrogram görüntüsü bir kez üretilip görünümde kırpılır. Dalga gizliyken çizilmez; sınır sürüklemede kaplama kare başına bir kez. Görüntü/renk aynı. Birim 4853, şema 612, akış 411/411, UI 0, CSS 0.

> **v2.780 Konuşmacı paleti ve grafik satırları** (2026-12-15):
> Palet 12 renge çıktı; 6. konuşmacı mor-pembe. Zaman grafiği satırları sabit yükseklikte konuşmacı sayısına göre incelir; kart büyümez/kırpılmaz. İnce satırda yalnız S1/S2 kodu yazılır; adlar lejantta. Rapor renk kullanmaz: S1/S2 + etiket + Konuşmacılar tablosu siyah-beyazda da aynı. Birim 4853, şema 612, akış 411/411, UI 0, CSS 0.

> **v2.779 Konuşmacılar renkle ayırt edilir** (2026-12-15):
> Bölüm satırının sağ kenarı ve konuşmacı rozeti konuşmacı rengiyle boyanır; rozet metni koyulaştı, nokta 10 px oldu. Inspector konuşmacı kartları kendi rengiyle işaretlenir. Renk tek başına anlam taşımaz; S1/S2 ve ad yazılıdır. Birim 4850, şema 612, akış 411/411, UI 0, CSS 0.

> **v2.778 Konuşmacı etiketi yeniden adlandırma düzeltmesi** (2026-12-15):
> Inspector’da etiket değiştirilince bölüm kaybolması ve kendiliğinden konuşmacı eklenmesi düzeltildi. Bölüm referansları kimlik ve eski adla güncellenir; açık konuşmacı süzgeci yeni ada taşınır; boş etiket reddedilir; kimlikle bağlı bölüm çoğaltılmaz. Birim 4850, şema 612, akış 409/409, UI 0, CSS 0.

> **v2.777 Boş bölüm listesi alanı doldurur** (2026-12-15):
> Bölüm yokken seg-list içeriği kadar kalıyordu; boş liste artık çalışma alanını doldurur ve not ortada durur. Kasıtlı değildi. Birim 4838, şema 612, akış 404/404, UI 0, CSS 0.

> **v2.776 “Git” düğmesi düzeltildi** (2026-12-15):
> “Sıradaki iş” diyaloğu #view-audio dışında olduğu için Git/toplu işaretleme tıklamaları işlenmiyordu; diyalog kendi tıklama işleyicisini aldı. Git diyaloğu kapatır ve ilgili bölüme gider. Akış 404/404.

> **v2.775 Gözlem etiketini metne ekleme ve onaya hazır** (2026-12-15):
> “Sıradaki iş” listesine “Onaya hazır bölüm” eklendi. “Gözlem var, metin etiketi yok” işinde “Metne ekle” düğmesi [eşzamanlı konuşma]/[anlaşılmıyor] etiketini metne yazar; metin değiştiği için onay “Kontrol bekliyor”a düşer. Geri alınabilir, günlüğe yazılır. Birim 4838, şema 612, akış 403/403, UI 0, CSS 0.

> **v2.774 Dinleme ve bölme yardımcıları** (2026-12-15):
> Bölüm ⋮ menüsüne “Sessizlikten böl” (en uzun sessizliği ölçer, onay ister) ve “Böl ve dinlet” (böler, yeni bölümü çalar) eklendi. Sınır panelinde “Bölüm” düğmesi A–B’yi bölüm başı–sonu yapar. “Sıradaki iş” listesine sessizlik oranı yüksek, gözlem var/metin etiketi yok ve ölçüm uyarısı (kırpılma/SNR) eklendi. Metin, konuşmacı ve onay otomatik değişmez. Birim 4838, şema 612, akış 403/403, UI 0, CSS 0.

> **v2.773 Deşifre akışı: kaydırma korunur, sıradaki iş gösterilir** (2026-12-15):
> Çoğalt ve benzeri işlemlerden sonra liste başa dönmez; kaydırma tek yerden korunur. Araç çubuğundaki ⚠ ve durum çubuğu “Sıradaki iş” diyaloğunu açar: zaman çakışması, konuşmacı atanmamış, onaylı ama metin boş, anlaşılmadı/eşzamanlı gözlem eksik, kapsam boşluğu, kontrol bekleyen, birleştirme adayı, uzun bölüm. “Git” ilk örneğe götürür; eşzamanlı ve anlaşılmadı gözlemi tek tıkla toplu işaretlenir. Metin, konuşmacı ataması ve onay otomatik yazılmaz. Durum satırında “Konuşmacı seç / gözlem ekle” çipleri. Birim 4833, şema 612, akış 403/403, UI 0, CSS 0.

> **v2.772 Grafik etiketleri ve kısa kişi adları** (2026-12-15):
> Konuşmacı zaman grafiğinde Konuşmacı Kodu/Etiketi ve Kişi Kodu/Etiketi ayrı açılıp kapatılır; yer Bulgular → Tablolar · Bölüm ayarları → Grafik etiketleri. Uzun başlıklar “Kişi Anahtarı / Kişi Kodu / Kişi Etiketi” olarak kısaldı. Konuşmacı = kayıt içi S1/S2; Kişi = dosya geneli A/B/C. Grafik notu seçime uyar. Birim 4833, şema 612, akış 400/400, UI 0, CSS 0.

> **v2.771 Kişi kodu ve kişi etiketi ayrı** (2026-12-15):
> Bulgular ve kayıt konuşmacı tablolarında KİŞİ KODU (A/B/C) ve KİŞİ ETİKETİ ayrı sütunlar; ikisi de açılıp kapatılabilir. Konuşmacı zaman grafiğinde kişi kodu parantez içinde: S1 Ali (A). S1/S2 kayıt içi konuşmacı; A/B/C dosya geneli kişi. Kişi bağı yoksa —, belirsizse A?. Eski dosyalarda ETİKET’ten sonra gelir, sıra korunur. Birim 4831, şema 612, akış 399/399, UI 0, CSS 0.

> **v2.770 Bulgular tablosunda KİŞİ (A/B/C)** (2026-12-15):
> Bulgular deşifre tablosuna “KİŞİ (A/B/C)” sütunu eklendi; kayıt içi S1/S2 ve ETİKET korunur. Kişi bağı yoksa —, belirsizse A?. Sütun kapatılabilir; eski dosyalarda ETİKET’ten sonra gelir, özel sıra korunur. HTML/DOCX/UDF aynı. Birim 4825, şema 612, akış 399/399, UI 0, CSS 0.

> **v2.769 Ses seviyesi bölümü kapalı başlar** (2026-12-15):
> Yeni dosyada “Ses seviyesi ve kırpılma ölçümü” bölümü kapalı; ölçüm yine yapılır ve saklanır. Kırpılma varsa Kontrol panelinde “Kırpılma var; ses seviyesi bölümü kapalı” uyarısı çıkar, tek tıkla açılır. Sınırlılıklarda kısa kırpılma uyarısı korunur. Mevcut dosyalarda ayar korunur. Birim 4823, şema 612, akış 399/399, UI 0, CSS 0.

> **v2.768 Hazır düzen tek listede** (2026-12-15):
> Rapor → Bölümler → Düzen ▾ → Hazır düzen artık tek liste: Dengeli, Sade, Tam. Seç + Uygula + Varsayılana dön. Üstte Geçerli: Dengeli/Sade/Tam/Varsayılan/Özel etiketi; bölümleri elle değiştirdiyseniz Özel. Veri silinmez; Ctrl+Z. Birim 4817, şema 612, akış 399/399, UI 0, CSS 0.

> **v2.767 Deşifre gösterim dili sadeleşti** (2026-12-15):
> Etiketler resmî örnek şablonla uyumlu: [anlaşılmıyor], [kısmen anlaşılmıyor], [eşzamanlı konuşma], [yüksek sesle]. [şüpheli], [tahmin], [küfür], [bağırma], [gülüşme], [öksürük] kaldırıldı; [gülme], [gülerek], [öksürme], [ağlayarak] eklendi. Yarım kelime tire (-) ile gösterilir; çu-/çuuğ- yalnız örnektir. Anahtara A/B/C ve ? eklendi, K1/K2 kaldırıldı; zaman kodu [SS:DD:SS.mmm] tanımlandı. Jeffersonian ana raporda yok. Tanımsız [etiket] rapor çıktısını kilitler. Gözlem sayısı 15. Birim 4809, şema 612, akış 395/395, UI 0, CSS 0.

> **v2.766 Belirsiz okuma notuna bölüm numarası** (2026-12-15):
> Belirsiz okuma notu artık “B003 · zaman — iki okuma (seçilen)” biçiminde; deşifre tablosundaki NO/BÖLÜM NO ile eşleşir. Yalnız seçilmiş belirsiz okuma nota girer; seçimsiz raporu kilitler. Üç çıktı aynı. Birim 4805, şema 612, akış 395/395, UI 0, CSS 0.

> **v2.765 Bulgular: başlık, kişi anahtarı ve yeni dosya varsayılanları** (2026-12-14):
> “Ses kayıtlarının çözümlenmesi” başlığı ✎ ile düzenlenir. Kişi anahtarı bağımsız ana parça: giriş kapalıyken de çıkar, ↑/↓ ile sıralanır. Yeni dosyalarda Bulgular “Alt başlıklı” (9.1.1.1…). Varsayılan kayıt alt parça sırası: özet → bilgi → teknik uyarılar → konuşmacı → zaman grafiği → deşifre → belirsiz okuma notları. Eski özel sıra korunur. Birim 4804, şema 612, akış 395/395, UI 0, CSS 0.

> **v2.764 Bulgular yapısı: ana parça / alt parça net** (2026-12-14):
> Bulgular ayarları ağaç düzeninde: Görünüm → Bölüm parçaları → Kayıtlar → Kayıt alt parçaları (girintili) → Sütun sırası/başlığı. “Kayıt blokları” → “Kayıtlar”; “İncelenemeyen kayıtlar” → “Çözümlenemeyen kayıtlar”. Bulgular giriş metni düzenlenebilir; varsayılan metin + kayıtlı metin + yerel yardımcı (yalnız yazım/resmî dil). Koşullu parçaların ne zaman çıkacağı ipuçlarında. Birim 4800, şema 612, akış 395/395, UI 0, CSS 0.

> **v2.763 Rapor dili: yalnız nihai bulgular** (2026-12-14):
> Rapor metninden uygulama/ayar dili kaldırıldı. İnceleme tamamlanmamışsa çıktı kilitli; ekranda “İnceleme bölümüne git” düğmesi var. “Yeniden dinlenecek/bekliyor/makine taslağı” cümleleri raporda yok. Kayıt inceleme özeti yalnız nihai durum; kişi anahtarı “dosya geneli (tüm kayıtlar)” olarak netleşti; belirsiz okuma notları ayrı parça; “Uyarılar” → “Teknik uyarılar”; sınırlılıklarda işlem dili yok. Birim 4798, şema 612, akış 395/395, UI 0, CSS 0.

> **v2.762 Bulgular: ayar yeri ve sütun düzeni netleşti** (2026-12-14):
> Rapor ayarları “Sütunlar” sekmesi; sütun paneli açık, Bulgular tablosu en üstte. “Bulgular bölüm ayarlarını aç” kısayolu. “Sırayı sıfırla / Genişlikleri sıfırla / Tümünü varsayılana döndür”. NO sütununun 27% + kalın ilk-sütun kuralı ezildi; artık dar. Bulgular ayarları Görünüm / Bölüm parçaları / Sütun sırası ve başlığı / Kayıt bloğu başlıklarına ayrıldı. Birim 4793, şema 612, akış 394/394, UI 0, CSS 0.

> **v2.761 Bulgular: sütun sırası düzeltmesi** (2026-12-14):
> Eski dosyalarda saklı kalan varsayılan sıra bir kez yeni sıraya çekildi; NO gerçekten ilk sütun, özel sıra korunur. Sütun çipleri tablodaki gerçek sırayı izler. “Sütun başlıkları · genişlik · sıra” düğmesi Rapor ayarları → Alanlar sekmesini ve sütun panelini açar. Üç çıktı aynı. Birim 4792, şema 612, akış 391/391, UI 0, CSS 0.

> **v2.760 Bulgular: deşifre tablosu sütun düzeni** (2026-12-14):
> BÖLÜM NO → NO ve ilk sütun; değerler B001, B002… Okuma metni de aynı biçim. Bulgular’a özel zaman biçimi (Kısa varsayılan / Tam / Rapor biçimini izle); kısa milisaniyeyi korur, zaman sütunu daralır. Sütun sırası/başlığı paneli Bulgular ayarlarından açılır. Üç çıktı aynı. Birim 4789, şema 612, akış 389/389, UI 0, CSS 0.

> **v2.759 Bulgular: kayıt düzeyi görünürlük ve özet doğruluğu** (2026-12-14):
> Seçili kayıt Bulgular’dan tamamen gizlenebilir; hiçbir parçası çizilmeyen kayıt boş başlık bırakmaz. 0 bayt kayıt atlanınca numara boşluğu oluşmaz. Kayıt kontrol özeti durumları tek tek yazar; onaylayan ekip üyesi kimliği ada çevrilir. Boş deşifre hücresi “—” olur. Üç çıktı aynı. Birim 4779, şema 612, akış 386/386, UI 0, CSS 0.

> **v2.758 Bulgular: tablo yoğunluğu** (2026-12-14):
> Bulgular ayarlarına “Tablo yoğunluğu” (Rapor varsayılanı/Rahat/Sıkı) eklendi; yalnız Bulgular tablolarını etkiler. HTML sınıfı, DOCX hücre boşluğu, UDF hücre/satır aralığı aynı seçimi uygular. Üç çıktı aynı metni korur. Birim 4770, şema 612, akış 386/386, UI 0, CSS 0.

> **v2.757 Bulgular: isteğe bağlı bölüm numarası** (2026-12-14):
> Deşifre tablosuna “BÖLÜM NO” sütunu eklendi; varsayılan kapalı, çipten açılır. Kapalıyken genişlikler değişmez (genişlik modeli varsayılan-kapalı sütunu dışarıda tutar). Üç çıktı aynı. Birim 4767, şema 612, akış 383/383, UI 0, CSS 0.

> **v2.756 Bulgular: kişi anahtarı + kayıt kontrol özeti** (2026-12-14):
> Okuma metnindeki kişi anahtarı Bulgular girişine taşındı; her kayda kontrol özeti (bölüm/onay/bekleyen, son kontrol, son metin değişikliği) eklendi. Yeni dosyada açık, eskide kapalı; başlık/sıra kayıt kayıt. Okuma metni ayrı kopya değil. Birim 4764, şema 612, akış 381/381, UI 0, CSS 0.

> **v2.755 Bulgular: kayıt kayıt başlık/sıra/alt başlık** (2026-12-14):
> “Kayıt bloğu” tek düzenleyici: tüm kayıtlar veya tek kayıt; aç/kapat, başlık, sıra. “Alt başlıklı” gösterim Bulgular’da çalışır. Kayıt özel başlığı/sırası yalnız o kaydı ezer; reset üçünü birlikte siler. Sütunlar ortak. Üç çıktı aynı. Birim 4756, şema 612, akış 380/380, UI 0, CSS 0.

> **v2.754 Bulgular: kayıt kayıt parça ayarı** (2026-12-14):
> Bulgular → Tablolar · Bölüm ayarları → “Kayıt kayıt”: seçili kaydın kayıt bilgisi/konuşmacı tablosu/zaman grafiği/uyarılar/deşifre tablosu ayrı açılır-kapanır. Diğer kayıtlar genel varsayılanı kullanır; “varsayılana dön” var. Üç çıktı aynı; veri silinmez. Başlık/sıra genel. Birim 4746, şema 612, akış 378/378, UI 0, CSS 0.

> **v2.753 Rapor özeti: okuma kılavuzu** (2026-12-14):
> Raporun başına numarasız “RAPOR ÖZETİ” eklendi. Yeni dosyada açık, eskide kapalı; numara kaydırmaz. Yalnız sayı/durum/bölüm işareti; yöntem/sınırlılık/sonuç metnini okumaz, tekrar etmez, model kullanmaz. Üç çıktı aynı. Birim 4738, şema 612, akış 373/373, UI 0, CSS 0.

> **v2.752 Komut paleti, mobil alt sayfa ve oturum sayacı** (2026-12-14):
> Ctrl+K komut paleti komut kaydından çizilir; ok tuşları/Enter/Esc. Yardımcı ve özet pencereleri 760 px altında alt sayfa. Ayarlar → Yardımcı oturumluk sayaç (istek/parça/kabul/ret/uyarı/hata); metin/anahtar tutulmaz, sıfırlanabilir. Birim 4725, şema 612, akış 371/371, UI 0, CSS 0.

> **v2.751 Kısa özet: model yok** (2026-12-14):
> Deşifre metninin üst şeridine “Özet” eklendi. Seçim veya bölüm metninden en çok 3 cümle seçilir; yeni cümle üretilmez, yerel modele metin gönderilmez. Salt okunur pencerede gösterilir, panoya kopyalanır. Terim tutarlılığı deterministik “Aa” panelinde kalır; LLM görevi eklenmedi. Birim 4721, şema 612, akış 365/365, UI 0, CSS 0.

> **v2.750 Uzun metinler parçalara bölünür** (2026-12-14):
> 4000 karakter üstü deşifre/rapor metinleri paragraf/cümle sınırından parçalanır; önizlemede parça sayısı, farkta birleştirme bilgisi. Parça arası boşluk/yeni satır korunur; 24000 üstünde kısaltma uyarısı. Soru cevabı parçalanmaz. Birim 4717, şema 612, akış 363/363, UI 0, CSS 0.

> **v2.749 Uyarılar tek tek onaylanır; soru cevabı yardımcısı** (2026-12-14):
> Kaynakta olmayan sayı/özel ad farkın içinde sarı işaretlenir; her uyarı ayrı kutudur ve hepsi işaretlenmeden “Uyarılı öneriyi uygula” açılmaz. Dosya → Cevaplanacak sorular bölümüne “Yerel yardımcı (dayanaklarla)” eklendi: soru + dayanak bölümleri gönderilir, fark mevcut cevaba göre. Birim 4703, şema 612, akış 359/359, UI 0, CSS 0.

> **v2.748 Yerel yardımcı rapor alanlarında** (2026-12-14):
> Rapor bölüm düzenleyicide İnceleme yöntemi, Teknik sınırlılıklar ve Sonuç alanlarına “Yerel yardımcı” eklendi. Alan metni önizlenir; Gönder demeden ağ isteği yok; kabul edene kadar alana yazılmaz. İstem yeni bilgi/ölçüm/iddia eklemeyi yasaklar. Kabul normal düzenleme; üç çıktı aynı. Birim 4698, şema 612, akış 348/348, UI 0, CSS 0.

> **v2.747 Llama Windows hazır adresi: 9931** (2026-12-14):
> Ayarlar → Yardımcı hazır adreslerine “Llama Windows · 9931” eklendi. Uygulama Windows sistem tepsisinde llama serve sürecini yönetir; varsayılan port 9931. Adres http://localhost:9931 olarak dolar; /v1/models ve /v1/chat/completions kullanılır. 8080 yalnız llama.cpp varsayılanı olarak kaldı. Bağlantı testi metin göndermez. Birim 4692, şema 612, akış 346/346, UI 0, CSS 0.

> **v2.746 Yerel yardımcıya üç yeni giriş** (2026-12-14):
> Kelimeye sağ tık/uzun bas menüsünde “Yerel yardımcı”, bölüm ⋮ menüsünde “Yerel yardımcı (seçim veya bölüm)” ve Ctrl+Shift+Y eklendi. Seçim varsa seçim, yoksa kelime veya bölümün tamamı gönderilir; önizleme ve kabul/ret akışı aynı. Metin kutusundaki düğme kaldı. Rapor/ölçüm/onay değişmez. Birim 4691, şema 612, akış 346/346, UI 0, CSS 0.

> **v2.745 Yerel yardımcı: tek ortak pencere ve görev kaydı** (2026-12-14):
> Yardımcı önerisi satır içi banttan çıkıp tek ortak pencereye taşındı; her metin alanından açılabilir. Akış aynı: önizleme → Gönder → fark → kabul/ret; kabul edene kadar metne yazılmaz. Görev tanımı, istem ve sayı/özel ad koruması `assets/assistant-tasks.js` içinde tek kaynak. Rapor/ölçüm/onay değişmez. Birim 4682, şema 612, akış 340/340, UI 0, CSS 0.

> **v2.744 Yerel yardımcı: otomatik token, temiz günlük** (2026-12-14):
> Varsayılan 1024 token, zaman aşımı 30 sn; boş yanıt + length gelirse 2048/4096 otomatik retry. reasoning_content metin sayılmaz. **Delil günlüğüne AI/model kaydı yazılmaz**; kabul edilen metin normal düzenleme olarak geçmişe girer. Genel kullanım planı eklendi. Birim 4670, şema 612, akış 336/336, UI 0, CSS 0.

> **v2.743 Yerel yardımcı: seçili metin önerisi, fark, kabul/ret** (2026-12-14):
> Deşifrede metin seç → “Yerel yardımcı” → gönderilecek metni gör → Gönder → fark → kabul/ret. Otomatik uygulama yok; kabul edene kadar metin değişmez. Yeni sayı/özel ad uyarısı; günlüğe yalnız üst veri/hash. İkinci göz modunda kapalı. Birim 4661, şema 612, akış 333/333, UI 0, CSS 0.

> **v2.742 Yerel yardımcı: hazır adresler ve model otomatik doldurma** (2026-12-14):
> Ollama/llama.cpp/LM Studio/vLLM hazır adres düğmeleri; bağlantı testi model listesini doldurur, model boşsa ilk modeli yazar ve saklar. Metin gönderilmez. Birim 4653, şema 612, akış 324/324, UI 0, CSS 0.

> **v2.741 Yerel metin yardımcısı: ayar ve bağlantı testi** (2026-12-14):
> Ayarlar → Yardımcı: Ollama/OpenAI uyumlu yerel sunucu adresi, model, isteğe bağlı anahtar. Varsayılan kapalı; bağlantı testi yalnız model listesini okur (GET), metin göndermez. Genel internet reddedilir; anahtar kaydedilmez. CORS/PNA hatası görünür. Rapor/ölçüm/onay değişmez. Birim 4648, şema 612, akış 321/321, UI 0, CSS 0.

> **v2.740 Deşifre yazım işaretleri: yarım kelime, durak, tekrar** (2026-12-14):
> `çu-`, `çuuğ-`, `…`, tekrar ve kendini düzeltme için tek yazım standardı. Etiket menüsünde “Yarım kelime (-)” ve “Duraksama (…)” imlece doğrudan yazar; otomatik tamamlama yok. Rapor gösterim anahtarına “Yazım işaretleri” tablosu eklendi; HTML/DOCX/UDF aynı. Tanımsız `[etiket]` uyarısı; `[...]`/`[bkz. 3]` dokunulmaz. Eski metinler toplu değişmez. Birim 4612, şema 612, akış 310/310, UI 0, CSS 0.

> **v2.739 Kelime menüsü: dinlet, A–B, zaman, etiket, not** (2026-12-14):
> Deşifre listesinde kelimeye sağ tık veya dokunmatikte uzun bas (500 ms) aynı menüyü açar: kelimeyi dinlet, A–B döngüsü, zamanı kopyala, etiket ekle, not ekle. Menü klavyeden Shift+F10/Menü tuşuyla da açılır; ok tuşları ve Esc çalışır. Etiket kelimenin sonuna eklenir; not mevcut çalışma defterini bölüm bağlantılı açar. Metin alanında yazarken kelimeye tıklamak imleci kaybettirmez; oynatma odağı bırakır. Rapor/ölçüm/onay değişmez. Birim 4587, şema 612, akış 308/308, UI 0, CSS 0.

> **v2.738 Dinleme odağı: metinden çık, güvenle oynat** (2026-12-13):
> Oynatma başlarken metin alanının odağı otomatik bırakılır; Boşluk metne yazmaz, oynatır/durdurur. Metin alanında yazarken güvenli oynat/durdur için F8. Yerel metin yardımcısı planı eklendi: Ollama/llama.cpp/LM Studio/vLLM/OpenAI uyumlu; tarayıcı içi model deneysel pilot; varsayılan kapalı, yalnız yerel ağ, öneri → diff → kabul/ret. Veri/ölçüm/rapor değişmez. Birim 4579, şema 612, akış 297/297, UI 0, CSS 0.

> **v2.737 Alt kısayol listesi tamamlandı** (2026-12-13):
> İnceleme ekranının altındaki klavye listesine F, G, O, D, L ve H eklendi; yardım listesiyle aynı kısayollar gösteriliyor. Tasarım testi yeni kısayolun listeden sessizce düşmesini engeller. Uygulama davranışı/rapor değişmez. Birim 4579, şema 612, akış 293/293, UI 0, CSS 0.

> **v2.736 Model farkı metnin altında; metin alanı büyütülebilir** (2026-12-13):
> Model çıktısı ayrı düğme/pencere yerine, fark varsa deşifre metninin altında otomatik açılan tek katlanabilir blokta. Modelde olup sizde olmayan kelimeler altın işaretli; sizde olup modelde olmayanlar ayrı satırda. Metin alanı sağ alt tutamaçtan dikey büyütülebilir; uzun metin kırpılmaz. Ham çıktı değiştirilmez; rapora onaylanan metin girer. Birim 4579, şema 612, akış 293/293, UI 0, CSS 0.

> **v2.735 Yardım: tüm kısayollar ve durum çıktısı** (2026-12-13):
> Klavye listesine F, G, O, D, L, Alt+←/→ ve Alt+Enter eklendi; “Hızlı çalışma ritmi”ne kelime doğrulama tekniği, yeni “Durum çipleri ve model çıktısı” bölümüne çiplerin anlamı yazıldı. Uygulama davranışı/rapor değişmez. Birim 4573, şema 612, akış 292/292, UI 0, CSS 0.

> **v2.734 Durum ve model çıktısı sadeleşti** (2026-12-13):
> “Ses: hazır” çipi yalnız ses yoksa uyarı olarak görünür; her bölümde tekrarlanmaz. Durum satırı “Bölüm durumu” oldu. “Model çıktısı farklı” çipi yalnız bilgi verir; ham çıktı metin kutusunun sağ üstündeki tek “Model çıktısı” düğmesiyle açılır. Kutu dar panelde kırpılmaz; Kapat ×, Esc veya dışarı tıklama kapatır. Kayıt/deşifre/onay/ölçüm/rapor değişmez. Birim 4573, şema 612, akış 292/292, UI 0, CSS 0.

> **v2.733 Dinleme modu: sağ panel katlanır, liste genişler** (2026-12-13):
> “Dinle” düğmesi veya L tuşu sağdaki bölüm düzenleme panelini katlar; deşifre listesi genişler ve aynı metin aynı anda iki yerde görünmez. Düzenlemek için aynı düğme (“Düzenle”) veya L ile panel geri açılır; seçim tarayıcıda hatırlanır. Kelime vurgusu, tıklama, Akış/Dizin yoğunluğu ve rapor değişmez. Birim 4573, şema 612, akış 290/290, UI 0, CSS 0.

> **v2.732 Deşifre listesi yoğunluğu ve canlı satır takibi** (2026-12-13):
> Liste iki yoğunlukta: Akış (tam metin, varsayılan) ve Dizin (tek satır, taşarsa …). Seçim araç çubuğundan yapılır, tarayıcıda hatırlanır; dosya/rapor verisine yazılmaz. Çalınan satır seçiliyse liste onu görünür tutar; elle kaydırmadan sonra 5 sn beklemede kalır. Kelime vurgusu/tıklama ve rapor değişmez. Birim 4573, şema 612, akış 285/285, UI 0, CSS 0.

> **v2.731 Deşifre listesinde kelime vurgusu ve kelimeye tıklama** (2026-12-13):
> Deşifre listesindeki her kelime tıklanabilir: tek tık kelimenin başına konumlanır, çift tık kelimeyi kısa bir pencereyle dinletir, Alt+tık A–B döngüsü kurar. Çalarken okunan kelime listede altın arka planla vurgulanır; vurgu sağdaki düzenleme panelinden kaldırıldı. Alt+←/→ kelime gezinmesi, Alt+Enter kelimeyi dinletme. Model kelime zamanı vermediyse vurgu bölüm içi oransal ve yaklaşıktır; “≈” ile belli edilir, rapora kelime zamanı yazılmaz. Model çıktısı farklıysa satırdaki M rozeti sağ paneldeki ham çıktıyı açar. Kayıt, deşifre metni, onay, ölçüm ve rapor değişmez. Birim 4567, şema 612, akış 281/281, UI 0, CSS 0.

> **v2.730 Spektrogram üstünde dalga daha yumuşak** (2026-12-12):
> Spektrogram + dalga birlikte açıkken dalga çizgileri yarı saydam (halo .34, çekirdek .58); spektrogram renkleri daha görünür, dalga okunur kalır. Dalga tek başına açıkken değişmez. Veri/ölçüm/onay/rapor değişmez. Birim 4544, şema 612, akış 275/275, UI 0, CSS 0.

> **v2.729 Yumuşak imleç takibi: zoom’da görünüm doğal kayar** (2026-12-12):
> Zoom’da çalarken görünüm sıçramadan imleci izler (imleç %65’te tutulur); dalga ~30 fps, spek ~10 fps. H ile aç/kapat, duraklatınca durur. Spektrogram görünür aralığın 2,5 katı için bir kez hesaplanır; kayma sırasında FFT çalışmaz, önbellekten dilim çizilir. Veri/ölçüm/onay/rapor değişmez. Birim 4543, şema 612, akış 275/275, UI 0, CSS 0.

> **v2.728 Dinleme alanı: panel genişlikleri + imleç takibi + sade araç çubuğu** (2026-12-12):
> Sol kayıt listesi (180–420 px) ve sağ bölüm paneli (260–520 px) tutamaçla ayarlanır; çift tık varsayılan. Zoom’da çalarken zaman ekseni oynatma imlecini izler (H). Filtreler yalnız ikon + sayı, aktif çip dolu renkte; kapsam yeşil/altın. “Kontrol” tekrarı kaldırıldı, seçici “Bölüm kararı”. Klavye modu + öncelik/paragraf/terim “⋯” menüsünden çıkarıldı. Veri/ölçüm/onay/rapor değişmez. Birim 4542, şema 612, akış 274/274, UI 0, CSS 0.

> **v2.727 Dinleme alanı: sürüklenebilir zaman ekseni + tuval hizası** (2026-12-12):
> Zaman ekseni yüksekliği oynatıcı ile transkript arasındaki tutamaçla 84–360 px arası serbestçe ayarlanır; çift tık normal boyut, tercih hatırlanır. Spektrogram açıkken konuşmacı şeridi/dalga kapatılıp açılınca yazı ve çizgilerin yatayda şişmesine yol açan gizli-tuval genişliği hatası giderildi; tüm katmanlar aynı çizim genişliğini kullanır. “Büyüt” düğmesi kaldırıldı. Veri/ölçüm/onay/rapor değişmez. Birim 4532, şema 612, akış 261/261, UI 0, CSS 0.

> **v2.726 Spektrogram netleşti + sınır senkronu + zaman ekseni büyütme** (2026-12-12):
> Spektrogram viridis ölçeğine geçti; renk ölçeği ve göreli dB aralığı görünür (dBFS değildir). Aktif bölüm sınırı mavi, diğerleri sarı; A–B aralığı ana dalga ve spektrogramda saydam altın bant. Mouse sürükleme ve −/+ sınır değişiklikleri bölüm listesi, sınır paneli, ana dalga ve spektrogramda eş zamanlı. “Büyüt/Küçült” zaman ekseni yüksekliğini değiştirir; tercih hatırlanır. Veri/ölçüm/onay/rapor değişmez. Birim 4528, şema 612, akış 260/260, UI 0, CSS 0.

> **v2.725 Bölüm düzenleme sadeleşti: sınır ana eksende** (2026-12-12):
> Bölüm düzenlemedeki ayrı “Zaman / dalga” paneli ve manuel Başlangıç/Süre/Bitiş girişleri kaldırıldı. Hassas sınır (0,01/0,05/0,1 sn) ve A–B döngüsü ana eksendeki “Sınır” panelinde; panelde milisaniyeli zaman okunur. Dalga, spektrogram, zoom, bölme ve sınır tutamaçları ana eksende kalır. Metin alanı genişledi, bölüm düzenleme tek sütun. Veri/ölçüm/onay/rapor değişmez. Birim 4514, şema 612, akış 254/254, UI 0, CSS 0.

> **v2.724 Yavaş dinleme + iki konuşmacı arasında dönme** (2026-12-12):
> Oynatma hızı 0,1× · 0,15× · 0,2× değerlerine kadar iner. Oynatıcıda “↺ 2 sn” son 2 saniyeyi geri sarıp tekrar çalar (R). “⇄↑ / ⇄↓” öteki konuşmacının en yakın sözüne gider (Shift+↑ / Shift+↓). Shift+← / Shift+→ 1 sn, ← / → 5 sn sarar. Hız yalnız dinlemeyi değiştirir; veri/ölçüm/onay/rapor değişmez. Birim 4511, şema 612, akış 253/253, UI 0, CSS 0.

> **v2.723 Zoom sonrası bölüme gitme + sınır tutamaçları** (2026-12-11):
> Yakınlaştırılmış eksende bölüme/boşluğa tıklayınca görünüm o ana kayar (`ensureTimelineShows`); playhead görünmeyen noktada kalmaz. Sınır tutamacı geniş çubuk, yakalama 14 px; üzerine gelince imleç değişir ve “Başlangıç/Bitiş” yazar. Birim 4482, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.722 Erken teslim UYAP tarihine göre + varsayılana dön + Dosya sırası** (2026-12-11):
> Erken teslim önce UYAP alındısındaki gönderim tarihi, yoksa rapor tarihi ile hesaplanır; etiket kısa “Erken teslim”. Kapak/künye ayarlarında “↺ Varsayılana dön” (başlık/sıra korunur). Dosya sırası: Künye → Taraflar → Görev → Kapsam → Sorular → Bilirkişi → Ekip → Kişiler → Fizikî dosya → Arşiv. Birim 4482, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.721 Rapor kapak/künye varsayılanları + erken teslim** (2026-12-11):
> Kapakta yalnız başlık, ilgi, görevlendirme/inceleme/rapor tarihi, rapor no, bilirkişi adı/sicil açık. Künyede mahkeme, dosya no, konu, dava tarihi, taraflar/vekiller, görevlendirme tarihi, verilen süre ve “Erken teslim (rapor tarihine göre)” açık. Erken teslim son teslim − rapor tarihi; tarih yoksa satır yok. Yardım paragraf genişliği 72ch sınırı kaldırıldı. Birim 4481, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.720 Yardım sayfası: içindekiler + arama + çizimler** (2026-12-11):
> Yardım iki panelli: solda h3 başlıklarından üretilen içindekiler, sağda içerik; arama eşleşen bölümleri süzer ve “N bölüm” yazar. Üç erişilebilir SVG çizim: inceleme üç sütunu, zaman ekseni katmanları, rapor akışı. Pencere 1080 px; dar ekranda içindekiler gizlenir. Kaydırma mutlak hesaplanır (scrollIntoView yok). Boyut sınırı 70→100 KB, bölüm 50→55. Birim 4473, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.719 Bilgi mimarisi: Sorular → Dosya** (2026-12-11):
> İnceleme'deki “Sorular” sekmesi ve “Yöntem ve değerlendirme” alt sekmesi kaldırıldı. Sorular Dosya → 10 · Cevaplanacak sorular bölümünde; yöntem/sınırlılık/sonuç yalnız Rapor görünümünde. İnceleme tek çalışma alanı; mobilde “Odak”. `#/inceleme/sorular` ve `#/questions` → `#/dosya/sorular`. Birim 4473, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.718 Kapsam ↔ kontrol ayrımı + boşluk beyanı** (2026-12-11):
> Araç çubuğunda “Kontrol %X” (bölümlerin onay oranı) ile “Kapsam %X · N boşluk” (kaydın bölüm içinde kalan süresi) ayrıldı; kapsam %100 zorunlu değil. Kapsam panelinde “Boşlukları dinledim — konuşma yok” beyanı; işaretlenirse rapor “dinlenmiş, konuşma bulunmadı”, işaretlenmezse “ayrıca değerlendirilmelidir” der. Beyan otomatik değil, imzaya bağlı ve geri alınabilir. Birim 4473, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.717 Üst üste konuşma: sürükle + menüden çoğalt** (2026-12-11):
> Bölüm zaman satırındaki fazladan düğmeler kaldırıldı. Ana dalgada aktif bölümün başlangıç/bitiş tutamacı fareyle sürüklenir; sınır ve süre anında güncellenir. Çoğaltma satırın “⋮” menüsünde “Çoğalt (üst üste)” olarak; kopya boş metin + “Kontrol bekliyor”, geri alınabilir. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.716 Üst üste konuşma hazırlığı** (2026-12-11):
> Ana dalgada fare imlecinin zamanı küçük etikette görünür (bölüm düzenlemeye gitmeden). Aktif bölümün zaman satırında “Başlangıç = imleç” ve “Bitiş = imleç”; “Üst üste kopya” imleçten itibaren ikinci konuşmacı için boş metinli, geri alınabilir üst üste bölüm üretir. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.715 Konuşmacı seçilir + filtreler okunur + yardım penceresi** (2026-12-11):
> Satırdaki renkli konuşmacı adı tıklanabilir süzgeç (`m.uiSpkFilter`); “Konuşmacı: … ×” ile kalkar. Filtre çiplerinde ikon + kısa ad + sayı ve `aria-pressed` (901–1279 px'te yer için yalnız ikon+sayı, kontrast güçlü). “⋯” menüsündeki hız tekrarı kaldırıldı; hız yalnız oynatıcıda. Yardım gövdesi `.dialog-body.help-body` içinde kaydırılır, pencere 820 px. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.714 Konuşmacı renkleri okunur + yardım tekrarı** (2026-12-11):
> Konuşmacı noktası/şeridi yeni `SPEAKER_UI_COLORS` paletiyle üç temada ≥3:1 (en düşük 3.54:1); S3/S6 açık ve sepya temada artık ayırt edilir. Şerit çubukları tam opak. Rapor PNG paleti değişmedi. Sepya `--ink-3` 4.49:1 → 5.00:1. Yardım “Hızlı çalışma ritmi” bölümündeki yinelenen paragraf kaldırıldı. Tasarım testine token kontrast matrisi + konuşmacı ≥3:1 kapısı, sürüm testine yinelenen cümle kapısı eklendi. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.713 Konuşmacı renkleri + görünür Kapsam** (2026-12-11):
> Satır rozeti “S1 · Kiracı” + şeritle aynı renk noktası; lejant renkleri. Kapsam düğmesi araç çubuğunda görünür. Otomatik geçişte seçili+çalınan satır mavi çerçeve + altın zemin. Rapor boşluğu “bölümlenmemiş aralık (konuşma yok anlamına gelmez)”. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.712 Seçili/çalınan bölüm + kapsam boşluğu** (2026-12-11):
> Mavi çerçeve seçili bölüm; altın sol çizgi çalınan bölüm (renk anahtarı). Kapsam panelinde boşluk için Dinle/Git/Bölüm ekle + Öncekine/Sonrakine ekle; metin/onay/ölçüm değişmez, otomatik bölünmez. Arayüzde “bölüm” terimi. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.711 Konuşmacı anında + bölüm şeridi + hız** (2026-12-11):
> Konuşmacı değişikliği satır/şerit/lejantta anında; satıra tıkla → oynatıcı bölüm başına, ▶ oradan; ↑/↓ aynı. Dalga altında numaralı bölüm şeridi (tıkla → bölüme). HIZ seçicisi oynatıcıda (0,25×–2×). Boşluk her yerde oynat/durdur; zoom/katman düğmeleri odağı bırakır. Üst üste konuşma O ile işaretlenir; kırmızı çerçeve/bant; Sınır ile düzeltilir. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.710 Bölme netleşti** (2026-12-11):
> Oynatıcıda “✂ Böl” (imleçteki bölümü böler); S ve menü aynı yol. B = A–B döngü bitişi (mesaj ve klavye yardımı düzeltildi). “Sınır” sağdaki hassas sınır düzenleyicisini açar. Spek açıkken konuşmacı şeridi kapkara değil. Dar ekranda liste en çok 60vh, kendi içinde kayar. Oynatıcı grupları çizgiyle ayrıldı. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.709 Zaman ekseni kullanımı** (2026-12-11):
> Zoom sonrası “↔” kaydırma modu / Shift+sürükle / yatay tekerlek ile eksen kayar; Ctrl/Cmd+tekerlek imleçte yakınlaştırır. Tıklama yalnız konuma gider, oynatmaz (oynat/durdur: ▶ veya Boşluk). Deşifre metni tam genişlikte (üstte numara·zaman·rozet, altta metin); dar ekranda rozetler alt satırda. Spektrogram açıklaması panelde (20 Hz–4 kHz; 4k tiz, 1k konuşma, 20 bas). Dalga/spek/şerit aynı tuval genişliği ve yuvarlama. Veri/ölçüm/üç çıktı değişmedi. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0.

> **v2.708 Uzun kayıt OOM + katman yakınlaştırma + video monitörü** (2026-12-11):
> Çözümlenmiş uzun kayda tıklarken OOM giderildi: spek açılışta hesaplanmıyor; dalga/kanal/spek tek 8 kHz çözümlemeyi paylaşıyor; 30 dk stereo RSS ~3,9 GB → ~1,5 GB. Ölçümler uzun kayıtta 16 kHz (panelde yazar), kısa kayıtta dosya hızı. Dalga + spek aynı alanda üst üste; 1×/2×/4× yakınlaştırma; 4k/1k/20 Hz etiketleri; tek panelde konuşmacı şeridi. Video monitörü oyuncunun sağında, büyük, akışta; sürükle/boyutlandır/sabitle; kare al. Veri/ölçüm/üç çıktı değişmedi. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0. Gerçek 30 dk stereo MP3 + WAV + 2 dk MP4 + WebM ile doğrulandı.

> **v2.707 İnceleme çalışma masası düzeltmeleri + uzun kayıt** (2026-12-10):
> v2.706 geri alınmadan önceki regresyonlar giderildi: sağ paneldeki sahte `.audio-card` kaldırıldı (kayıt kimliği `data-material-id` + tek yardımcı). Oynatıcı tek satır, yuvarlak 48 px oynat, ikon takip düğmeleri; katmanlar ayrı satır. Dalga + saniye cetveli + konuşmacı şeridi aynı 0…süre ekseninde; tıklama/sürükleme aynı ana gider. Bölüm satırında rozet sütunu sabit; metin sol kenarı kaymaz. Sağ panelde durum değişince alanlar zıplamaz, odak/kaydırma korunur. 30–60 dk sıkıştırılmış kayıtta dalga 8 kHz ile çizilir; `decodeForAsr` ek kopya ayırmaz, 30 dk kayıt akıcı ve iptal edilebilir. Video monitörü taşınır/boyutlanır, kare alır. Sol liste tek kaydırma; araç çubuğu tek satır + “⋯”. Veri/ölçüm/üç çıktı değişmedi. Birim 4468, şema 612, akış 246/246, UI 0, CSS 0. Gerçek 30 dk WAV/MP3 + 2 dk MP4 + WebM ile doğrulandı.

> **v2.706 İnceleme 3 sütun + video katmanı** (2026-12-10):
> Solda kayıtlar, ortada oyuncu + deşifre listesi, sağda bölüm düzenleme. Aktif bölüm satır içinde açılmıyor; metin/zaman/kontrol/konuşmacı sağda. Video ayrı oynatıcı değil; sesle aynı zaman ekseninde sabit kare monitörü, tek transport, kapatılabilir katman. Kare al → Görsel bağlam. Veri/ölçüm/üç çıktı değişmedi. Birim 4468, şema 612, akış 247/247, UI 0, CSS 0.

> **v2.705 İnceleme çalışma alanı: profesyonel düzen** (2026-12-10):
> Deşifre tek ve tam genişlikte metin yüzeyi; 320 px liste sütunundan taşan satır içi editör düzeltildi. Oyuncu tek kart (büyük oynat, okunur süre, etiketli takip, filtre/kanal), dalga + konuşmacı şeridi aynı eksende. Bölüm dizini + aktif bölüm kartı; hız/filtre/klavye/ilerleme/araçlar gruplandı; gereksiz başlık tekrarı kaldırıldı. Yeni `assets/review-layer.css` yalnız `#view-audio` kapsamında; veri/ölçüm/üç çıktı değişmedi. Birim 4468, şema 612, akış 247/247, UI 0, CSS borcu 0.

> **v2.704 Yardım + erişilebilirlik** (2026-12-10):
> Yardımda Inspector/Esc/modlar/katmanlar; `aria-keyshortcuts` I/Esc/F/G; spek `role="img"`; `docs/ERISILEBILIRLIK.md` denetim kaydı ve gerçek cihaz listesi. Birim 4468, akış 247/247, UI 0, CSS 0.

> **v2.703 Mobil mini oynatıcı** (2026-12-10):
> Dar ekranda sabit çubukta süre + ince ilerleme; çubuk sarar, seçici sıkışmaz. Konuşmacı şeridi `aria-valuetext`; hareket azaltmada geçiş yok. Birim 4461, akış 244/244, UI 0, CSS 0.

> **v2.702 Klavye modları** (2026-12-10):
> Serbest/Oku/Düzenle/Zaman/İncele seçicisi; Oku karar ve bozma tuşlarını kapatır, Düzenle metne odaklanır. 500 bölüm ölçümü kayda geçti (616 ms açılış, 0,0 ms tuş, 26 987 DOM); tam sanallaştırma gerekmedi. Birim 4453, akış 240/240, UI 0, CSS 0.

> **v2.701 Kompakt zaman + sade takip** (2026-12-10):
> Başlangıç/Süre/Bitiş aktif satırda her zaman görünür; hassas sınır ve dalga/spek “Zaman / dalga” altında. Otomatik geçiş açıkken araç çubuğu soluklaşır; canlı vurgu tek başına soluklaştırmaz. Birim 4445, akış 236/236, UI 0, CSS 0.

> **v2.700 Tek zaman ekseni katmanları** (2026-12-10):
> Dinleme şeridinde Dalga/Spek/Konuşmacı katmanları aynı eksende; spek varsayılan kapalı ve talep üzerine hesaplanır. Ölçümler’deki ikinci spektrogram kaldırıldı; dalga masaüstünde de görünür. Birim 4434, akış 230/230, UI denetimi 0, CSS borcu 0.

> **v2.699 Inspector çekmecesi** (2026-12-10):
> Konuşmacılar, Ölçümler, Görsel bağlam ve Kayıt bilgileri üst sekmelerden çıkıp sağdan açılan çekmeceye taşındı. Varsayılan kapalı; Inspector düğmesi veya I açar, Esc kapatır, Tab çekmecede döner. Deşifre metni daralmaz; 760 px altında alt sayfa olur. Birim 4423, akış 223/223, UI denetimi 0 bulgu.

> **v2.698 Deşifre ekranı: tek metin yüzeyi** (2026-12-10):
> Sağdaki kalıcı düzenleme paneli kaldırıldı; metin tam genişlikte, aktif satır yerinde açılır. Dalga/spektrogram/hassas sınır “Zaman / dalga” altında varsayılan kapalı. Canlı kelime vurgusu varsayılan açık; metinde kelimeye tıkla → o ana git. Odak modu yalnız aktif satırı gösterir. Dar ekranda düğme sarar. Birim 4405, akış 209/209, UI denetimi 0 bulgu.

> **v2.697 Fizikî dosya kapatma + tarih + iki USB** (2026-12-10):
> Zarf açma/kapatma alanları (kapatma tarihi, kapatan, tanık, yeni mühür, not) artık kaydedilir. Teslim/kayıt tarihleri tam ISO veya `10.11.2026` gelse de “Invalid Date” yazmaz; tarih alanı ve rapor aynı günü gösterir. Aynı marka/model ve boş seri taşıyan iki USB paketi, farklı dosyalar içeriyorsa ayrı dijital ortam kalır; aynı paket yeniden yüklenince çoğalmaz. İki fizikî kalem aynı dijital ortama bağlıysa Dosya panelinde kontrol uyarısı çıkar. Paket içinde atlanan mükerrer dosya için liste boşuna göster/birleştir düğmesi göstermez; ayrıntı Rapor → Mükerrer dosya tespiti bölümündedir. Birim testleri 4398.

> **v2.696 Okuma metni görünümü** (2026-12-09):
> Etiket şeması (A/B/C · S1/S2 · Konuşmacı 1/2), hizalama (iki yana/sola), yoğunluk (rahat/sıkı) ve bölüm no (B1…, varsayılan kapalı) eklendi. Ayarlar HTML/DOCX/UDF ve yazdırmada aynı; rapor profiline kaydedilir. `reportReadingModel` tek model; `segmentNo` parçası eklendi.

> **v2.695 Zor etiketler: kesme + fısıltı** (2026-12-09):
> Gözlem menüsüne **sözünü kesme** ve **fısıltı** eklendi; üst üste, telefon, çocuk sesi, arka plan ve anlaşılmazlıkla birlikte okuma metninde görünür. `OBS_DEFS` 15 bayrak. Zor vaka (4 ses, aynı S1 farklı kişi) otomatik testle doğrulandı.

> **v2.694 Rapor okuma metni: A/B/C + anahtar + üç çıktı** (2026-12-09):
> Raporun Okuma metni bölümü mahkeme okumasına geçti: A/B/C kişileri, belirsiz eşleşmede `?`, rol/gözlem etiketleri ve “Bu dosyada A = …” anahtarı. Bağsız ses S1 olarak yazılır ve anahtarda “yalnız bu kayıt” denir. Ayrıntılı zaman damgalı tablo Kanıt tablosu olarak korunur. `reportReadingModel(c)` tek kaynak; HTML/DOCX/UDF aynı metni üretir. Okuma metni parçalarına “Kişi anahtarı” ve “Gözlem / rol etiketleri” eklendi.

> **v2.693 Okuma metni + konuşmacı etiketleme** (2026-12-09):
> Konuşmacılar panelinde **Etiketleme sihirbazı**: sesleri dosya geneli A/B/C kişilerine bağlar; aynı/belirsiz/farklı ve çocuk/telefon/arka plan rol etiketini sorar. **Okuma metni** ekranı mahkeme okuması (A/B/C, belirsizde `?`) ve resmî transcript (S1/S2) görünümlerini, dosya geneli anahtarı ve gözlem/rol etiketlerini gösterir. Rapor çıktısı değişmedi. Şema: `match`, `roleTag`, `courtCode`; eski kayıtta `personId` varsa `match` belirsiz sayılır.

> **v2.692 Dosya formu kaydırma düzeltmesi + belge kopyaları** (2026-12-09):
> Fizikî dosya alanlarına yazarken sayfa artık başa sıçramıyor; `showCaseSection` kaydırmayı yalnız açık istekle yapar ve `physicalMutate` sayfayı yeniden çizmez. “Açıldı / incelendi” işareti kapatma alanlarını hemen açar. “Belge / evrak kopyaları” PDF, Word ve Excel (xls/xlsx/csv) alır; “UYAP / elektronik belge” türü, boyut ve kısa SHA-256 gösterilir. Dosyalar olduğu gibi saklanır, içerikleri incelenmez.

> **v2.691 Çift indirme düzeltmesi** (2026-12-08):
> “Editörde düzenle” artık belgeyi açarken ayrıca UDF indirmiyor. Tarayıcı `noopener` ile açılan sekme için `null` döndürdüğü için kod bunu “engellendi” sayıp indirme yapıyordu; açma artık `noopener` olmadan yapılıp `opener` elle `null`'a çekiliyor. Düğme simgeyle belirginleştirildi; resmî çıktı akışı değişmedi.
> **v2.690 Rapor editörde düzenlenebilir** (2026-12-08):
> Rapor ekranına **Editörde düzenle** düğmesi eklendi. Düğme, üretilen UDF'yi (asıl çıktı değişmeden) UDF-JS düzenleyicisine aktarır; UYAP öncesi son rötuş içindir. Taşıma tarayıcı içinde kalır: aynı kaynakta `localStorage` (`?importFile=`), farklı kaynakta URL parçası (`#udffile=`); ağ isteği yok. Belge büyükse veya açılır pencere engellenirse UDF indirilir ve neden bildirilir. Resmî belge için UDF indirme ve UYAP doğrulaması zorunlu kalır.
> **v2.689 Rapor metinleri** (2026-12-08):
> Envanter girişi ve ağaç notu “Raporda kayıt adları” ayarına uyar (özgün ad modunda “takma ad” demez); tarih cümlesi “varsa” ile koşullu; mükerrer özetine “İnceleme sırasında tespit edilen” eklendi; yöntemdeki mükerrer paragrafındaki sayı tekrarı kaldırıldı; gerekçeli sonuç “ek kopya” sayısını doğru yazar; görsel bağlam girişi kısaldı.

> **v2.688 Envanter özeti aç/kapat + mükerrer tablo düzeltmesi** (2026-12-08):
> Envanter özeti ayrı parça; mükerrer tablosunda sütun kimliği/sırası düzeltildi, eski GRUP sırası ROL'e taşınır; SHA daraltıldı, DAYANAK genişletildi; teknik açıklama kısaldı.

> **v2.687 Dosya teknik envanteri özetli ve numaralı** (2026-12-08):
> Envanter özeti (toplam dosya/boyut/tür dağılımı); dijital ortam tür/model/seri sütunları; her dosyada #001 benzersiz sıra no; Oluşturulma/Değiştirilme adları ve kaynak sınırı; aynı adlı dosya uyarısı; mükerrerlik ayrı bölümde.

> **v2.686 Mükerrer dosya tespiti grup bazlı** (2026-12-08):
> Her mükerrer grup kendi başlığı ve tablosuyla; ROL/DOSYA/SHA-256/DAYANAK; birincil kayıt + ek kopya rolleri; otomatik grup/ek kopya/tekil içerik özeti; üç paragraflık teknik açıklama ve delil zinciri sınırı; tam/kopyalanabilir SHA-256.

> **v2.685 Zaman çakışması raporu kilitler** (2026-12-08):
> Aynı konuşmacının zaman çakışması engelleyen eksik oldu; rapor üstünde kayıt/bölüm listeli uyarı, sınırlılıklarda satır içi balon ve doğru bölüme giden “git”. PDF/EK-1/tam/birleşik/ZIP çıktıları kilitli; uyarı çıktılara girmez.

> **v2.684 Görsel belge kopyası + UDF yerleşimi** (2026-12-07):
> Gömülen görsel en çok 1600 px/JPEG; UDF görsel genişliği hücreye sığar; DOCX uzantısı içerik türüyle uyumlu.

> **v2.683 Teslim penceresi + dosya adları** (2026-12-07):
> Geniş iki sütun; teslim kontrolü sürekli görünür; özet sayıları; sade ZIP adı (`Bilirkisi_Belge_Seti_…`).

> **v2.682 Tek çıktı** (2026-12-07):
> “Belgeler ve Teslim” penceresi; seçili belgeler tek ZIP’te (UDF + DOCX + manifest). Bireysel çıktı düğmeleri kaldırıldı.

> **v2.681 Rapor yerleşimi** (2026-12-07):
> Bölüm listesi soldan çekmece; rapor tam genişlikte; önizleme çubuğu kaydırırken yapışkan; çıktı düğmesi iki belgede aynı yerde.

> **v2.680 Tek çıktı modeli** (2026-12-07):
> Üst yazı ve rapor aynı “Çıktılar” penceresinde; üst yazıdaki 4 ayrı çıktı düğmesi kaldırıldı.

> **v2.679 Rapor iskeleti sadeleşti** (2026-12-07):
> Satır başına tek “⋯” menüsü, iskelet altında tek “Düzen” menüsü, tek “Kontrol” düğmesi; bölüm düzenleyici modal değil, rapor kaydırılabilir.

> **v2.678 Tek çıktı yeri** (2026-12-07):
> Rapor ekranında tek “Çıktılar” düğmesi; tüm çıktılar tek pencerede, kapsamlarıyla. Üst yazı çıktıları rapor ekranından kaldırıldı.

> **v2.677 Teslim çıktısı** (2026-12-07):
> Birincil **Rapor UDF (EK-1)** + **Üst yazı UDF**; diğer çıktılar “Diğer çıktılar” menüsünde. DOCX yardımcı kopya; tam rapor teslim dosyası değil.

> **v2.676 Kapak sırası** (2026-12-07):
> Kapak alanlarının panel sırası (merci/başlık dahil) ekrana ve üç çıktıya yansır; bilirkişi satırları da sıralıdır. Varsayılan sıra değişmedi.

> **v2.675 UDF görselleri** (2026-12-07):
> UDF görsel yer tutucusu `U+00B8`; gövde görsel paragrafında `Alignment` yok; hücre içi görselden önce `<space>` ve girintiler. HTML/DOCX ve rapor metni değişmedi.

> **v2.674 Hazırlık satırları doğru bölüme gider** (2026-12-07):
> “Konuşmacı atanmamış” ve “Anlamlı metin yok” satırları ilgili bölümleri filtreler; sayaç ve çip aynı kaynaktan. “Anlaşılmadı” filtresi bağlandı; seviye/0 bayt satırları doğru kaydı açar. “0 bayt” sayımı düzeltildi (boyutu dolu kayıt boş sayılmaz). Rapor metni ve üç çıktı değişmedi.

> **v2.673 Kapak/künye ortak alanlar + hizalama** (2026-12-07):
> Kapak ve künye aynı alanları taşır; her alan iki bölümde de aç/kapat ve sıralanabilir. Başlık/içerik hizası sola/ortaya/sağa. Mükerrer tablosunda aynı ad + SHA-256 tekrarı kaldırıldı; genel görsel açıklaması eklendi.

> **v2.672 Deliller kaydırma düzeltmesi** (2026-12-07):
> Kaynaklar + Delil görselleri panelleri birlikte kayar; kaynak paneli iç kaydırma yapmaz. Sayfa kilitlenmez.

> **v2.671 Delil görselleri tek listede** (2026-12-07):
> Deliller → “Delil görselleri” paneli; resim + video kareleri tek liste; “İlgili kayıt” seçimi; “Rapora ekle”; Genel kayıt; silme geri alınır. İnceleme’de yalnız o kayda bağlı görseller.

> **v2.670 Görsel bağlam yerleşimi** (2026-12-07):
> Video kaynağı seçimi kaldırıldı; yalnız seçili kaydın videosu. “Kare al” üstte; dikey video taşmaz; sağ liste kayar. Boyut: dörtlü/üçlü/ikili/tek/tam sayfa. Künye alanları tek tek aç/kapat. En-boy oranı korunur.

> **v2.669 Görsel bağlam: delil resimleri + boyut** (2026-12-07):
> Delil paketindeki resimler kayda bağlanır; video kaynağı seçilip kare alınır. Sekme iki sütunlu. Raporda görsel boyutu: küçük üçlü / orta ikili / büyük tek / tam sayfa; en-boy oranı korunur.

> **v2.668 Görsel bağlam** (2026-12-07):
> İnceleme → kayıt kartında **Görsel bağlam** sekmesi; video varsa **Kare al**, ayrıca **Görsel ekle**. Kaynak dosya, zaman/sayfa, yöntem ve SHA-256; **Rapora ekle** varsayılan kapalı. Raporda isteğe bağlı **Kayıt ortamına ilişkin görsel bağlam** bölümü (varsayılan kapalı); mevcut “bölümü belge ekine taşı” ile EK-N. Görüntü içeriği incelenmez; ses UDF/DOCX içine gömülmez.

> **v2.667 Kısa taslak** (2026-12-07):
> Yöntem/sınırlılık/sonuç alanlarına “Kısa taslak” düğmesi: kapsam + kontrol durumu tek paragraf; ölçülmeyen değer yok.

> **v2.666 Hukuki atıf denetimi** (2026-12-07):
> Disiplin notu 6754 m.13 + Yönetmelik m.48/62; e-imza notu HMK m.445/2 + Yönetmelik m.85/13. Yasaklama m.14/6 olduğu not edildi.

> **v2.665 Dizin ağacı kâğıt düzeni** (2026-12-07):
> Tür özeti ([R]/[V]/[S]/[D]), sağa yaslı boyut/tarih/süre sütunu; oluşturulma/değiştirilme tarihi ayrı aç/kapat.

> **v2.664 Dizin ağacı ayrıntıları** (2026-12-07):
> Kökte ortam özeti, klasörlerde dosya sayısı; boyut/sayı/açıklama/süre ayrı aç/kapat. SHA-256 ve teknik sütunlar ağaca eklenmez (envanter tablosunda).

> **v2.663 Konuşmacı grafiği DOCX sayfa sınırı** (2026-12-07):
> Grafik metin alanına orantılı küçültülür; çerçeveli tek hücreli tabloda, başlık/not boşluklarıyla durur. HTML ve UDF değişmez.

> **v2.662 Süre birimi + kontrol edilmemiş bölüm kilidi** (2026-12-07):
> Toplam süre “16 dakika 27 saniye”; tabloda SÜRE (sa:dk:sn). Kontrol edilmemiş bölüm varsa UDF/DOCX ve teslim kapalı; yöntem gerçeği yazar.

> **v2.661 Üst üste konuşma ≠ sınır hatası** (2026-12-07):
> Farklı konuşmacıların bilinçli çakışması sınır hatası sayılmaz; aynı konuşmacının çakışması ve yinelenme kontrol gerektirir. Liste rozeti ⇄/⚠, zaman filtresi yalnız gerçek sorunları sayar, hızlı onay bilinçli çakışmayı engellemez.

> **v2.660 Rapor metinleri veriden üretilir** (2026-12-07):
> Yöntem iş akışı + toplam süre/boyut; mükerrer paragrafı yalnız varsa; sınırlılıkta çakışma/tekrar/üst üste ayrı; sonuç toparlayıcı; hukuki dayanak dört parça; bulgular adları ve parça sırası; envanterde dosya tarihi sütunları (varsayılan kapalı).

> **v2.659 Okuma metni ayarları bölümünde** (2026-12-06):
> Alanlar’dan kaldırıldı; başlık alanları aç/kapat ve ↑↓ blokları.

> **v2.658 Rapor ayarları sadeleşti + sütun sırası** (2026-12-06):
> “Rapora giren içerik” kaldırıldı; seçenekler bölüm düzenleyicide; sütunlar ← → ile sıralanır.

> **v2.657 Okuma metni kompakt** (2026-12-06):
> Başlık + metin aynı satır; düzen/kod/etiket/zaman seçilebilir.

> **v2.656 Kişisel nitelik sütunları kapalı + sade tanımlar** (2026-12-06):
> CİNSİYET/YAŞ/PERDE varsayılan kapalı; sınırlılık/metadata/SHA-256 kısa açıklamaları.
> **v2.655 Raporda uygulama dili temizliği** (2026-12-06):
> “GÖZLEM sütunu / Gözlem işaretle / açıkken” rapor metninden çıktı; arayüz ipucu korunur.

> **v2.654 Sade dil sözlüğü + usul notu** (2026-12-06):
> Gösterim anahtarına teknik terimler; sınırlılıklara ek rapor/itiraz notu.

> **v2.653 Yöntem uçtan uca** (2026-12-06):
> Yedi paragraflık sade yöntem; üst üste konuşma, mükerrer, kontrol ve teslim; sonuç sürece atıf yapar.

> **v2.652 Yöntem dili** (2026-12-06):
> “Otomatik çözümleme” terimi kaldırıldı; mükerrer bilgisi envanterde kalır.

> **v2.651 Künye sırası + büyük harf** (2026-12-06):
> Paneldeki sıra çıktıya yansır; künye başlıkları büyük harf.

> **v2.650 Sütun genişliği elle** (2026-12-06):
> Sütun başlıkları panelinde yüzde olarak genişlik; boş = otomatik; sıfırla.
> **v2.649 Yöntem üç alt parça** (2026-12-06):
> İnceleme yöntemi / Bilimsel dayanak / Teknik dayanak ayrı aç/kapat.

> **v2.648 İkinci kapak görünümü** (2026-12-06):
> Klasik veya künye benzeri tablo; içerik aynı.

> **v2.647 Deşifre sütun dengesi** (2026-12-06):
> Zaman başlığı “ZAMAN”; ETİKET sütunu genişledi, zaman dar kaldı.

> **v2.646 Üst/alt yazı köşeleri** (2026-12-06):
> Sol üst / sağ üst / sol alt için hazır veri veya serbest metin; sağ alt sayfa numarası.

> **v2.645 Sabit önizleme çubuğu + belge araçları** (2026-12-06):
> Önizleme çubuğu üstte sabit; belge araçları menüsü kırpılmaz.

> **v2.645 Sabit önizleme çubuğu + belge araçları** (2026-12-06):
> Önizleme çubuğu üstte sabit; belge araçları menüsü kırpılmaz.

> **v2.644 Resmî yazışma dili ve paragraf düzeni** (2026-12-06):
> Edilgen yöntem metni; iki yana yaslı + ilk satır girintili paragraflar (HTML/DOCX/UDF).

> **v2.643 İmza yöntemi** (2026-12-06):
> Islak/e-imza seçimi; e-imzada “e-imza ile imzalanmıştır” satırı; aç/kapat.

> **v2.643 İmza yöntemi** (2026-12-06):
> Islak/e-imza seçimi; e-imzada “e-imza ile imzalanmıştır” satırı; aç/kapat.

> **v2.642 Kapak/künye tarih-süre + kurum büyük harf** (2026-12-06):
> Görevlendirme tarihi, verilen süre, rapor tarihi eklendi; aç/kapat. Kurum adı büyük harf.
> **v2.641 İmza alanları tek tek** (2026-12-06):
> İmza bloğunun altı alanı ayrı aç/kapat, sıralanabilir ve başlığı değiştirilebilir; üç çıktı aynı.
> **v2.640 Zaman sütunu + kısa başlıklar** (2026-12-06):
> Zaman sütununun sabit yüzdesi kaldırıldı (içeriğe tam oturur); deşifre başlıkları KOD · ETİKET · DURUM.
> **v2.639 Zaman sütunu tam metin kadar** (2026-12-06):
> v2.638'in fazla genişliği düzeltildi; sütun seçili yazı tipine göre metne tam oturur (196 px, tek satır).
> **v2.638 Zaman sütunu içeriğe göre genişler** (2026-12-06):
> Deşifre “Zaman Aralığı” ve konuşmacı “İlk duyulma – Son duyulma” sütunları en uzun zaman metnine göre genişler; 1440 px'te tek satır, üç çıktı aynı oran.
> **v2.637 Kapsam paragrafı kodu tekrarlamaz** (2026-12-06):
> İsteğe bağlı kapsam paragrafı yalnız kapsamı anlatır; 56.12 künye + hukuki dayanakta.
> **v2.636 Eski dosya kapsam parçası** (2026-12-06):
> Açık kalmış “Kapsam paragrafları” bir kez kapatılır; sonraki tercih korunur.
> **v2.635 56.12 tam adı tek yerde** (2026-12-06):
> Künye + hukuki dayanak; görevlendirme notu kodu tekrarlamaz.
> **v2.634 Kapsam tekrarı kapandı** (2026-12-06):
> 56.12 paragrafı sınırlılıklar bölümünde varsayılan kapalı; eski dosyalar da göç eder.
> **v2.633 Sınırlılıklar sade dil** (2026-12-06):
> Yalnız işi zorlaştıran durumlar; nötr ölçüm satırları ve 56.12 tekrarı yok.
> **v2.632 GÖZLEM kapalı notu kaldırıldı** (2026-12-06):
> Sütun kapalıyken ek açıklama basılmaz; üç çıktı aynı.
> **v2.631 Mükerrerler kontrolden çıktı** (2026-12-06):
> Doğrulama özeti/teslim kontrolü mükerreri saymaz; kontrol maddesi birincil kaydı açar; detayda uyarı.
> **v2.630 Mükerrerler inceleme dışı** (2026-12-06):
> Hazırlık yalnız birincili sayar; liste varsayılan gizli; elle birleştirme (boş → kat, bölümlü → koru).
> **v2.629 Mükerrer kayıt bütünlüğü** (2026-12-06):
> GRUP tablosu, hash normalizasyonu, otomatik birleştirme kaldırıldı, silme güvenliği.
> **v2.628 Sabit iskelet kaydırılır** (2026-12-06):
> İskelet sabit kalır, listesi kendi içinde kayar; 28 bölümün tamamı erişilir.
> **v2.627 Üst yazı sahaya yayılır** (2026-12-06):
> Üst yazı önizlemesi dar 920 px kutuda değil, sahanın tamamında; raporla aynı zoom.
> **v2.626 Gerçek yakınlaştırma** (2026-12-06):
> Kâğıt büyür, düzen sabit, yatay kaydırılır; “Sığdır” kaldırıldı.
> **v2.625 Üst yazıda da yakınlaştırma** (2026-12-06):
> Zoom iki belgede ortak; üst yazıda rapora özgü kontroller gizli, sayfa sayısı üst yazıya ait.
> **v2.624 Rapor önizlemesinde yakınlaştırma** (2026-12-06):
> Önizleme çubuğunda − / % / + / Sıfırla; %75–%200; yalnız ekran, çıktı değişmez.
> **v2.623 Belge yapısı** (2026-12-06):
> Üst yazı → EK-1 → EK-2… tek pencerede; “Rapora al” ile bölüm geri taşınır.
> **v2.622 Kontrol modu kilidi** (2026-12-06):
> Kontrol paneli açıkken yapı kilitli; belge araçları tek menüde.
> **v2.621 Bölüm düzenleyici üç bölüm** (2026-12-06):
> Durum / İçerik / Tablolar; “neden görünmüyor” ve tek tık çözüm.
> **v2.620 Rapor önizlemesi ekrana sığar** (2026-12-06):
> Sığdır varsayılan; görünür Sürekli/Sayfalı + sayfa gezinme; mobilde yatay kaydırma yok.
> **v2.619 Tek çıktı menüsü** (2026-12-06):
> Birincil UDF dışındaki çıktılar tek “Çıktı” menüsünde; kapsam etiketleri; kapalı başlar.
> **v2.618 Rapor bölümlerinde tek durum** (2026-12-06):
> Açık/kapalı/arşiv/EK/parçalar/veri yok tek rozette; güvenli toplu aç/kapat; tam rapor kapsam onayı.
> **v2.617 Konuşmacı atamalarını temizle** (2026-12-06):
> Bölümlerde kalan eski konuşmacı adı/kimliği/otomatik bayrağı tek tıkla temizlenir; bölme eski atamayı taşımaz.
> **v2.616 Detay odağı menüleri** (2026-12-06):
> Odak modunda etiket/gözlem menüleri tıklanabilir; backdrop ve uyarı şeridi katmanı düzeltildi.
> **v2.615 Hassas duruş + ince sınır** (2026-12-06):
> rAF ile bölüm sonunda tam duruş; 0,01/0,05/0,1 sn adımlı hassas sınır; canlı hedef.
> **v2.614 Telefon zili ayrı işaret** (2026-12-06):
> `phoneRing` gözlemi + `[telefon zili]` etiketi; menü açıklamaları; GÖZLEM sütunu kapalı notu.
> **v2.613 Konum senkronu** (2026-12-05):
> Kaydırınca liste/detay/şerit/süre birlikte; S1/S2 etiketi ilk bölüme.
> **v2.612 Zaman çizelgesi tıkla/sürükle** (2026-12-05):
> Konuşmacı şeridinde konum; ←/→ ve Home/End.
> **v2.611 Detay odağı** (2026-12-05):
> Deşifre detayı tam ekran; dalga + konuşmacı şeridi + metin kalır.
> **v2.610 Bölümler sayfası** (2026-12-05):
> Kompakt onay kutuları (16 px görünür) + sayfa kaydırma.
> **v2.609 Bulgular hiyerarşisi** (2026-12-05):
> Bölüm → kayıt bloğu → tablo/sütunlar; girintili ve kompakt.
> **v2.608 Bulgular alt parçaları** (2026-12-05):
> 8 blok alt parçası ayrı aç/kapat; ayarlar kompakt.
> **v2.607 Atanmamış konuşmacı** (2026-12-05):
> “Konuşmacı belirtilmedi” ve eşleşmeyen etiketler grafikte.
> **v2.606 Etiket aynen** (2026-12-05):
> Ad etiketteki gibi; küçük harf ve Türkçe karakter desteği.
> **v2.605 Grafik satır etiketleri** (2026-12-05):
> “S1 KİRACI” satır içinde; ayrı tablo yok; yazılar daha küçük.
> **v2.604 Grafik KOD/ETİKET** (2026-12-05):
> Grafik üstünde KOD | ETİKET tablosu; görsel içi yazılar daha küçük.
> **v2.603 Grafik yazı standardı** (2026-12-05):
> Görsel içi yazılar küçüldü; üstte “S1 – Ali” legendı, altta tek satır not.
> **v2.602 Grafik yalnız görsel** (2026-12-05):
> Kod ve zamanlar PNG içinde; ek metin yok; üst üste renklerle okunur.
> **v2.601 Grafik PNG görsel** (2026-12-05):
> HTML/DOCX/UDF aynı PNG; UDF’de `<image imageData>`; tablo yok.
> **v2.600 Grafik çubuk şerit** (2026-12-05):
> Geniş tablo yerine 60 karakterlik monospace çubuk; `#` konuşma, `X` üst üste; 3–5 satır.
> **v2.599 Grafikte üst üste satırı** (2026-12-05):
> Ayrı “Üst üste” satırı S1+S2; altında aralık özeti; renk gerekmez.
> **v2.598 UDF’te grafik görünürlüğü** (2026-12-05):
> Hücrelerde S1/S2 kodu, tam çerçeve, “Konuşmacı blokları” özeti; renk gerekmez.
> **v2.597 Raporda konuşmacı–metin zaman grafiği** (2026-12-05):
> Bulgular → kayıt bloğunda renkli hücre grafiği; varsayılan kapalı; üç çıktı aynı.
> **v2.596 Deşifre alanında canlı konuşmacı şeridi** (2026-12-05):
> O an konuşan konuşmacı(lar) kod+ad+renkle; üst üste göstergesi; listede canlı satır;
> zaman çizelgesinde çakışma bandı; “Ortam sesi” filtresi. Plan: `docs/CANLI_GOZLEM_PLANI.md`.
> **DURUM (mevcut v2.583):** **v2.517–v2.582** tamamlandı; **v2.583 Tek tıkla konuşmacı atama** (2026-12-05):
> Bölüm detayında S1/S2… düğmeleri; Alt+1…9.
> **v2.582 Uyarılar sayfayı itmiyor** (2026-12-05):
> Çok uyarı tek satır özette; ayrıntı açılır.
> **v2.581 UDF sayfalama + kapak alanı** (2026-12-05):
> UDF boş page-break; birleşik raporda kapak alanları korunur.
> **v2.580 Soru alanında odak korunuyor** (2026-12-05):
> Soru listesi yeniden çizilse de alan/imleç korunur.
> **v2.579 Üst yazı + rapor tek UDF** (2026-12-05):
> İki UDF content.xml birleşir; offset kaydırılır.
> **v2.578 Üst yazı + rapor tek DOCX** (2026-12-05):
> Üst yazı + tam rapor tek Word; UDF birleşik yok.
> **v2.577 Tam rapor tek dosya** (2026-12-05):
> Tüm bölümler tek UDF/DOCX; üst yazı hariç.
> **v2.576 Dosya adında rapor no ve 85/13 notu** (2026-12-05):
> Dosya adı dosya no + rapor no; teslim kontrolünde e-imza notu.
> **v2.575 Arayüzde kısa bölüm adları** (2026-12-05):
> Rapor başlığı uzun kalır; iskelet/arama kısa ad kullanır.
> **v2.574 Zaman kodu biçimi** (2026-12-05):
> Tam/kısa zaman kodu seçimi üç çıktıya uygulanır.
> **v2.573 Ses seviyesi ve hukuki dayanak sadeleşti** (2026-12-05):
> Rapora giren kullanıcı talimatı çıktı; dayanak üç paragraf.
> **v2.572 Dengeli rapor düzeni** (2026-12-05):
> 15 bölümlük dengeli profil; köken/zarf/teslim/envanter kalır, teknik bölümler kapanır.
> **v2.571 Teslim tutanağı üç ayrı parça** (2026-12-05):
> Teslim / materyaller / iade tabloları ayrı aç/kapat; ayrı tutanak imza bloklarını korur.
> **v2.570 Envanterde takma ad birliği ve mükerrer parçası** (2026-12-05):
> Ses/video her yerde KAYIT-xx; mükerrer tablosu ayrı parça ve sütunlu.
> **v2.569 Görevlendirme metni ve paragraflar** (2026-12-05):
> Alt başlıkta “Görevlendirme” tekrarı kalktı; çok paragraflı metin üç çıktıda korunuyor; “Kapsam yorumu” → “Kapsam değerlendirmesi”.
> **v2.568 Kapak hizası ve UDF tablo çerçevesi** (2026-12-05):
> Kapak bilgi satırları HTML'de de ortalı; UDF tablo çerçevesi raporun tablo stiline uyar (`grid=15`, `lines=5`, `plain=0`).
> **v2.567 Künye alanları tek tek** (2026-12-04):
> Künyedeki 11 alan ayrı aç/kapat; dosya no rapor no’dan önce.
> UI denetimi **96 hücre** (72 dolu + 24 durum; 1440/1024/720/414/390/360) 0; akış **78/78**; `akis-denetimi --kati` 0.
> Parça turu (v2.556–v2.567) tamamlandı; sıradaki aday **gerçek cihaz doğrulaması**.
> Ölçüm bulguları `docs/UI_DENETIMI.md`; araç `tools/ui-denetim.mjs`.
> **Tauri/masaüstü çalışması ertelendi.** v2.401–2.517 tamamlandı.
> Aşağıdaki eski v2.394–v2.400 başlıkları **tarihseldir**.
> Sıra ve kararlar: `docs/SAYFA_DUZENI_PLANI.md`.

> Eski sürümler (v2.363 ve öncesi) `docs/ARSIV/YOL_HARITASI_ARSIV.md` dosyasındadır.
> Veri modeli **v3 veri şeması**dır; ayrıntı `ALAN_SISTEMI.md` ve `MIMARI.md`.

## v2.595 — Rapor zaman çizelgesi tablosu kaldırıldı (TAMAMLANDI)
- **Kaldırıldı:** `speakers.timeline` tablosu.
- **Korundu:** Arayüz çizelgesi + imleç.
- **Devir:** `docs/BULGULAR_ZAMAN_GRAFIK_PLANI.md`.

## v2.594 — Odak modu düzeltmesi ve zaman imleci (TAMAMLANDI)
- **Düzeltme:** Odak modu deşifre alanı.
- **İmleç:** Zaman çizelgesinde.

## v2.593 — Raporda konuşmacı zaman çizelgesi (TAMAMLANDI)
- **Rapor:** Aç/kapat parça + tablo.
- **UI:** İmleç + tıklayarak konum.

## v2.592 — Konuşmacı renkli zaman çizelgesi (TAMAMLANDI)
- **Satır:** Her konuşmacı; renk kimliği.
- **Üst üste:** Kırmızı çerçeve.

## v2.591 — Filtre çipleri ikon oldu (TAMAMLANDI)
- **UI:** Filtre çipleri ikon + sayaç.
- **Erişim:** title/aria-label tam etiket.

## v2.590 — Dinleme şeridi ikonları ve belirgin L/R (TAMAMLANDI)
- **İkon:** Tüm kayıt / Kanallar.
- **Dalga:** SOL/SAĞ etiketleri görünür.

## v2.589 — Kanal bazlı dalga formu ve ikon düğmeler (TAMAMLANDI)
- **Dalga:** L/R iki şerit; bölüm sınırları.
- **İkon:** Otomatik geçiş / canlı vurgu.

## v2.588 — Dar ekranda kanal seçimi açılır liste (TAMAMLANDI)
- **UI:** ≤900 px açılır liste; geniş ekran düğmeler.
- **Test:** 360 px 0 bulgu.

## v2.587 — Stereo mid/side dinleme (TAMAMLANDI)
- **Mod:** Orta (L+R), Yan (L−R).
- **Sınır:** Yalnız dinleme; veri değişmez.

## v2.586 — Kanal bazlı spektrogram (TAMAMLANDI)
- **Stereo:** Miks / Sol / Sağ seçimi.
- **Hesap:** Kanal ayrı; miks ortalama.

## v2.585 — O tuşu: üst üste konuşma işareti (TAMAMLANDI)
- **Kısayol:** `O`; `segment.obs.overlap` aç/kapat.
- **İpucu:** Dinleme şeridinde.

## v2.584 — Hızlı konuşmacı düğmeleri dar ekranda sarar (TAMAMLANDI)
- **CSS:** `.sd-spk-pick` ve `.sd-spk-quick` `flex-wrap: wrap`.
- **Test:** `ui-denetim --kati` 360 px 0 bulgu.

## v2.583 — Tek tıkla konuşmacı atama (TAMAMLANDI)
- **UI:** Bölüm detayında S1/S2… düğmeleri.
- **Kısayol:** Alt+1…9 aynı yolu kullanır.

## v2.582 — Uyarılar artık sayfayı itmiyor (TAMAMLANDI)
- **UI:** Çok uyarı tek satır “N uyarı”; ayrıntı açılır.
- **CSS:** `.warn-stack`.

## v2.581 — UDF sayfalama ve kapak alanı düzeltmesi (TAMAMLANDI)
- **UDF:** `<page-break/>`; UYAP sayfalama.
- **Kapak:** birleşik/tam raporda gizli alanlar korunur.
- **Test:** sayfa kırı ve kapak alanı.

## v2.580 — Soru alanında odak korunuyor (TAMAMLANDI)
- **Odak:** etkin alan + imleç saklanır, yeniden çizimden sonra geri yüklenir.
- **Tıklama:** metin alanında düğme dalları çalışmaz.

## v2.579 — Üst yazı + rapor tek UDF (TAMAMLANDI)
- **UDF:** content.xml birleşimi, startOffset kaydırma, page-break.
- **Buton:** ⋯ Diğer → Üst yazı + rapor (tek UDF).
- **Test:** rapor senaryo 110.

## v2.578 — Üst yazı + rapor tek DOCX (TAMAMLANDI)
- **Çıktı:** Üst yazı + tam rapor tek DOCX; sayfa kırı.
- **Buton:** ⋯ Diğer → Üst yazı + rapor (tek DOCX).
- **Test:** üst yazı, KÜNYE, sayfa kırı.

## v2.577 — Tam rapor tek dosya (TAMAMLANDI)
- **Çıktı:** Tüm bölümler tek UDF/DOCX; üst yazı hariç.
- **Buton:** ⋯ Diğer → Tam rapor (tek UDF/DOCX).
- **Test:** tüm bölümler açık, arşiv/ek boş.

## v2.576 — Dosya adında rapor no ve 85/13 notu (TAMAMLANDI)
- **Ad:** dosya no + rapor no + tarih.
- **Not:** teslim kontrolünde 85/13 bilgi notu.
- **Test:** dosya adı ve not.

## v2.575 — Arayüzde kısa bölüm adları (TAMAMLANDI)
- **Kısa ad:** `REPORT_SHORT_LABELS`; rapor başlığı değişmez.
- **Kurum:** görevlendirme satırı “Talep”.
- **Test:** kısa etiket ve özel başlık.

## v2.574 — Zaman kodu biçimi seçilebilir (TAMAMLANDI)
- **Ayar:** Rapor → Biçim → Zaman kodu: Tam / Kısa.
- **Çıktı:** HTML, DOCX, UDF; deşifre aralığı aynı biçim.
- **Test:** birim tam/kısa/saatli biçim.

## v2.573 — Ses seviyesi ve hukuki dayanak sadeleşti (TAMAMLANDI)
- **Seviye:** `levelIntro` kısaldı; “bu bölüm kapatılabilir” talimatı rapordan çıktı.
- **Dayanak:** `annexLegalText` üç paragraf; 56.12 ve genel kanunlar korunur.
- **Test:** birim metin testleri güncellendi.

## v2.572 — Dengeli rapor düzeni (TAMAMLANDI)
- **Profil:** 15 bölüm; köken, zarf, teslim ve envanter açık; teknik ölçüm/muhafaza/gösterim/dayanak kapalı.
- **UI:** “Dengeli rapor (15 bölüm)” düğmesi; onay + geri al; veri silinmez.
- **Test:** birim açık/kapalı bölümler ve sıra.

## v2.571 — Teslim tutanağı üç ayrı parça (TAMAMLANDI)
- **Parçalar:** Giriş / fizikî dosya teslimi / teslim alınan materyaller / fizikî dosya iadesi.
- **Çıktı:** Üç tablo ayrı aç/kapat; ayrı tutanak imza/açma bloklarını korur.
- **Test:** rapor senaryo 102 parça aç/kapat; birim parça sayısı 4.

## v2.570 — Envanterde takma ad birliği ve mükerrer parçası (TAMAMLANDI)
- **Takma ad:** Envanter ağacı, dosya tablosu, incelenmeyen dosyalar ve mükerrer tablosu aynı kuralı kullanır.
- **Mükerrer:** Ayrı parça; sütunlar (`duplicates`) seçilebilir.
- **Test:** rapor senaryo 109; birim envanter/mükerrer testleri güncellendi.

## v2.569 — Görevlendirme metni ve paragraflar (TAMAMLANDI)
- **Alt başlık:** “Görevlendirme” başlığı + cümle başında tekrar yok.
- **Paragraf:** Görev/kapsam metni HTML, DOCX ve UDF'te ayrı paragraf.
- **Etiket:** “Kapsam yorumu” → “Kapsam değerlendirmesi”.
- **Test:** rapor senaryo 108; birim etiket testleri güncellendi.

## v2.568 — Kapak hizası ve UDF tablo çerçevesi (TAMAMLANDI)
- **Kapak:** `.paper-cover-meta` HTML'de ortalı; DOCX/UDF ile aynı hiza.
- **UDF tablo:** `borderSpec` bitmask düzeltildi (`grid=15`, `lines=5`, `plain=0`); hücre kenar rengi/kalınlığı eklendi.
- **Test:** rapor tutarlılık testine UDF stil ve kapak hizası kontrolleri eklendi.

## v2.567 — Künye alanları tek tek (TAMAMLANDI)
- **Künye:** 11 alan ayrı aç/kapat + başlık + sıra.
- **Sıra:** merci → dosya no → rapor no → konu → tarih → taraflar → inceleme.
- **Test:** birim **3778** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.566 — Kapak alanları tek tek (TAMAMLANDI)
- **Kapak:** 12 alan ayrı aç/kapat + başlık + sıra.
- **Şema:** `reportCoverModel` → rowKeys/expertKeys.
- **Test:** birim **3776** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.565 — Kalan bölümler de parçalı (TAMAMLANDI)
- **Bölümler:** kapak, künye, sorular, cevaplar, sınırlılık, teknik, okuma metni, teslim.
- **Parça:** aç/kapat, başlık, sıra, sütun çipleri.
- **Test:** birim **3775** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.564 — Bulgular parçaları (TAMAMLANDI)
- **Parçalar:** giriş / kayıt blokları / incelenmeyen dosyalar.
- **Sütun:** kayıt blokları → segments (zaman/metin kilitli).
- **Test:** birim **3763** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.563 — Konuşmacılar, muhafaza, ambalaj parçaları (TAMAMLANDI)
- **Konuşmacılar:** giriş/tablo/notlar.
- **Muhafaza:** giriş/kronoloji/günlük.
- **Ambalaj:** giriş/kök/kalemler/notlar.
- **Test:** birim **3758** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.562 — Altı tablo bölümünde parçalar (TAMAMLANDI)
- **Bölümler:** Maddi unsurlar, Köken, Gömülü, Edinme, Süre, Notasyon.
- **Parça:** aç/kapat, başlık, sıra, sütun çipleri.
- **Test:** birim **3750** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.561 — Bütünlük ve seviye parçaları (TAMAMLANDI)
- **Bütünlük:** giriş / tablo / notlar (kendi sütunları).
- **Seviye:** giriş / tablo (kendi sütunları).
- **Test:** birim **3738** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.560 — Parça sütunları, sıra ve numara (TAMAMLANDI)
- **Parça:** kendi sütun çipleri, ↑/↓ sıra, alt numara.
- **Envanter:** diskSummary/unexamined sütunları; sıralı ve alt başlıklı çizim.
- **Temizlik:** `#reportColumnsBox` kaldırıldı.
- **Test:** birim **3731** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.559 — Envanter parçaları (TAMAMLANDI)
- **Parçalar:** giriş · dijital ortam · ağaç · incelenmeyen · dosya tablosu · notlar.
- **Panel:** sağ çekmecede; üç çıktı aynı parçaları kullanır.
- **Sadeleşme:** eski sütun paneli kapalı, yalnız başlık düzenleme.
- **Test:** birim **3724** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.558 — Ayarlar sağ çekmecede, numara düzeldi (TAMAMLANDI)
- **Arayüz:** sol ağaç kaldırıldı; ayarlar sağ çekmecede.
- **Numara:** 1,2,3 → 2.1; A,B,C → B.1; Numarasız → yok.
- **Test:** birim **3718** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.557 — Bölüm ağacı + sütun çipleri (TAMAMLANDI)
- **Ağaç:** her bölüm satırında aç/kapa oku.
- **İçerik:** parçalar + tablo sütun çipleri.
- **Şema:** `REPORT_SECTION_TABLES`.
- **Test:** birim **3715** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.556 — Alt bölümler (Görevlendirme) (TAMAMLANDI)
- **Panel:** Bölüm düzenle → “Alt bölümler (4)”.
- **Parça:** Görevlendirme · İnceleme konusu · Kapsam ve sınırlar · Kapsam değerlendirmesi.
- **Gösterim:** Birleşik (varsayılan) / Alt başlıklı (2.1, 2.2…).
- **Şema:** `REPORT_SECTION_PARTS`, `report.parts/partMode/partTitles`; profillere girer.
- **Test:** birim **3707** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.555 — Cevaplar boş davranışı (TAMAMLANDI)
- **Kural:** soru yoksa cevaplar gizli; açıkça açılırsa dürüst not.
- **Şema:** `report.answersForce`.
- **Test:** birim **3697** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.554 — Profil taşıma (TAMAMLANDI)
- **Düğme:** Rapor → Bölümler → Profiller → “Dışa aktar / İçe aktar”.
- **İçerik:** yalnız düzen (bölüm, sıra, başlık, numara, sütun).
- **Sınır:** dava/ses/deşifre/kişi verisi taşınmaz; yabancı JSON reddedilir.
- **Şema:** `exportReportProfilePayload` / `parseReportProfilePayload`.
- **Test:** birim **3693** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.553 — Bağımsız inceleme nüshası (TAMAMLANDI)
- **Düğme:** Rapor → Bölümler → “Bağımsız inceleme nüshası”.
- **Çıkarılan:** kimlik, taraflar, kayıt/konuşmacı adları, cihaz, deşifre metni.
- **Korunan:** yapı, ölçü sayıları, yöntem/sınırlılık/sonuç metinleri.
- **Uyarı:** TAM ANONİMLEŞTİRME DEĞİLDİR; teknik doğrulama kaynak kayıt ister.
- **Test:** birim **3681** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.552 — Sade dosya envanteri (TAMAMLANDI)
- **Düğme:** Rapor → Bölümler → “Sade envanter”.
- **Etki:** envanterde yalnız ad/biçim/boyut/süre; SHA/kanal/örnekleme gizli.
- **Veri:** silinmez; paket + “Rapor alanları” ile geri açılır.
- **Şema:** `SADE_INVENTORY_HIDDEN`.
- **Test:** birim **3665** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.551 — Sade dil (TAMAMLANDI)
- **Fonksiyon:** `plainLanguageNote(c)`; yalnız ölçülen terim için açıklama.
- **Kullanım:** `limitationsDraftText` açıklamayı başa ekler.
- **Test:** birim **3656** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.550 — Takma ad sabit, deşifre tutarlı (TAMAMLANDI)
- **Şema:** `material.aliasSeq`, `assignAliasSeq()`; normalizeCase atar.
- **Rapor:** takma ad aliasSeq’ten; sıra/silme kaydırmaz.
- **Ekran:** deşifre kayıt çipi/başlığı rapordaki ad kuralını kullanır.
- **Test:** birim **3649** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.549 — Tek tık taslaklar (TAMAMLANDI)
- **Düğme:** Rapor → Bölümler → “Taslakları hazırla”.
- **Davranış:** boş alan dolar; dolu alan tek onayla değişir; sessiz ezme yok.
- **Şema:** `narrativeDraftPlan()` saf plan.
- **Test:** birim **3638** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.548 — Sade rapor düzeni (TAMAMLANDI)
- **Düğme:** Rapor → Bölümler → “Hazır düzen: Sade rapor (9 bölüm)”.
- **Kapsam:** künye, görevlendirme, sorular, maddi unsurlar, dosya envanteri, yöntem, bulgular, sınırlılıklar, soru cevapları, gerekçeli sonuç + imza.
- **Kapalı:** teknik/ölçüm/tutanak bölümleri ana raporda; veri silinmez, Ctrl+Z ile geri alınır.
- **Şema:** `SADE_REPORT_SECTION_KEYS`, `SADE_REPORT_ORDER`, `sadeReportSections()`.
- **Test:** birim **3630** + şema **597**; akış **78/78**; `akis-denetimi` 0; `ui-denetim` 0.

## v2.547 — Taslak metinleri dürüst (TAMAMLANDI)
- **Sorun:** Yöntem taslağı, kontrol bekleyen bölüm varken de “ayrı ayrı dinledim” diyordu; sonuç taslağı tamamlanmamış incelemede “M bölüm değerlendirilmiştir” yazabiliyordu. Depo kuralı: yapılmayan işlem yapılmış gibi yazılmaz.
- **Düzeltme:** `narrativeReviewedCount` (onaylı + anlaşılmadı) ile dinleme cümlesi gerçek durumdan kurulur. Eksikse “X bölüm dinlenerek incelenmiştir; Y bölüm henüz dinlenmemiştir”; bölüm yoksa “kayıtlar henüz bölümlere ayrılmamıştır”.
- **Sonuç:** Tamamlanmamışta “M bölüm bulunmaktadır” + `reviewStatusSentences` ile gerçek dağılım; “değerlendirilmiştir” yalnız tamamı dinlenmişse.
- **Yayın kapısı:** `.agents`, `.openhands` kök beyaz listesine eklendi (ürün dosyası değil).
- **Test:** birim **3595** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.546 — Bakanlık usul kontrolü (TAMAMLANDI)
- **Liste:** Rapor → Kontrol’de 7 madde; bilirkişi işaretler.
- **Kapsam:** 1, 5, 11, 12, 25, 26, 32; uygulama yapmaz, hatırlatır.
- **Veri:** `ministryChecklist` şema/normalize/persist; rapora girmez.
- **Test:** 3581 birim + 597 şema; akış 78/78; ui-denetim 96 hücre 0.

## v2.545 — Bakanlık uyum sertleştirmesi (TAMAMLANDI)
- **Sicil/uzmanlık:** sicil no engelleyen; uzmanlık alanı uzman kontrolü; alan ipucu.
- **Hukuki dil:** 12 ifade taraması; kapsam kartı + hazırlık uyarısı.
- **Yöntem/araç:** dış araç beyanı ipucu; uygulama kimliği yazılmaz.
- **Matris:** 25/1/6; birim 3578; akış 75/75; ui-denetim 96 hücre 0.

## v2.544 — Uzun etiketler karttan taşmaz (TAMAMLANDI)
- **Rozet/çip:** max-width 100%, sarma, `overflow-wrap:anywhere`.
- **Kapsayıcılar:** seg-item/seg-badges/text-preview/material-chip `min-width:0`.
- **Denetim:** 360 px uzun etiket stresi; `statik:uzun-etiket-tasma`.
- **Test:** akış 75/75; `ui-denetim --kati` 96 hücre 0.

## v2.543 — Deşifre odak modu (TAMAMLANDI)
- **Düğme:** “Odak/Çık”; `body.review-focus`; oturumluk.
- **Odakta:** başlık/sekmeler/dinleme/liste/araçlar gizli; metin + konuşmacı + çubuk kalır.
- **Test:** akış 75/75; `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `schema.js`, rapor metinleri, üç çıktı.

## v2.542 — Deşifre oynatma durumu ve dar ekran çubuğu (TAMAMLANDI)
- **Tek kaynak:** ana duraklatma `segPlayback.playing=false`; tüm düğmeler tazelenir.
- **Etiketler:** “Tüm kayıt” / “Bölümü dinle” / dar ekran ikon.
- **Dar çubuk:** tek satır; ayrıntıdaki yinelenen oynat/durdur gizli.
- **Test:** akış 70/70; `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `schema.js`, rapor metinleri, üç çıktı.

## v2.541 — Uzun kayıtta bellek ve paket sınırı (TAMAMLANDI)
- **WAV:** blok blok tepe hesabı; tam dosya çözülmez.
- **Sıkıştırılmış:** 15 dk / 120 MB üstünde dalga atlanır, oynatıcı çalışır.
- **Paket:** mobil 400 MB / masaüstü 1,5 GB üstü açık uyarı.
- **Test:** birim 3569; akış 63/63; `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `schema.js`, rapor metinleri, üç çıktı.

## v2.540 — Çevrimdışı, kalıcı depolama ve dinleme oturumu (TAMAMLANDI)
- **PWA:** manifest + ikonlar + service worker; çevrimdışı kabuk.
- **Kalıcılık:** `storage.persist()`; depolama panelinde durum.
- **Dinleme:** Wake Lock + Media Session; kilit ekranı kontrolleri.
- **Test:** akış 63/63; `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `schema.js`, rapor metinleri, üç çıktı.

## v2.539 — Mobil rapor sunumu (TAMAMLANDI)
- **Kâğıt:** mobilde 680 px taban; `#reportPageWindow` yatay kayar.
- **İpucu:** “A4 önizleme · yatay kaydırın · tam belge için UDF/PDF”.
- **Test:** akış 57/57; `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `schema.js`, rapor metinleri, üç çıktı.

## v2.538 — Anlamlı ikonlar ve dokunma ipucu (TAMAMLANDI)
- **İkon seti:** `assets/icons.js`; ray 6 + araç 3 SVG; ASCII glif/emoji yok.
- **İpucu:** `.info-i` tıklama/Esc; Rapor kontrolü ve Kapsam başlığına eklendi.
- **Test:** akış 55/55; `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `schema.js`, rapor metinleri, üç çıktı.

## v2.537 — Gezinme kabuğu (TAMAMLANDI)
- **Rota:** `#/ozet`, `#/dosya/gorev`, `#/deliller`, `#/inceleme/sorular`, `#/rapor/ustyazi`, `#/surec`.
- **Geri/ileri:** `pushState` + `popstate`/`hashchange`; yenilemede hash/son rota korunur.
- **Bilinmeyen rota:** Özet’e düşer + toast; sessiz kalmaz.
- **Test:** akış testine 10 rota kontrolü; **49/49**. `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `schema.js`, rapor metinleri, üç çıktı.

## v2.536 — Mobil yerleşim bütünlüğü (TAMAMLANDI)
- **Taşma:** Özet/Süreç `minmax(0,1fr)` + `min-width:0` + rozet sarma; 360’ta 91/89 px → 0.
- **Alt menü:** İnceleme eylem çubuğu rayın üstünde; alt menü ikonları 360–900’de görünür.
- **Dokunma/yazı:** birincil denetimler 44 px; girişler 16 px; iOS yakınlaştırması kapandı.
- **Denetim:** 72 hücre; iç kırpma/örtüşme/44 px/16 px/boş menü ölçümleri eklendi.
- **Testler:** 3562 birim + 590 şema; akış 39/39; `ui-denetim --kati` 96 hücre 0.

## v2.535 — UDF aralık ve punto hizası (TAMAMLANDI)
- **Aralık:** SpaceAbove/SpaceBelow + LineSpacing=0.08; tablo 0/0 + 0.08.
- **Punto:** ana 12, alt 10, tablo 9, kapak 22, içindekiler 10.5; DOCX ile aynı.
- **Test:** rapor tutarlılık “Senaryo 1e”; UDF/DOCX başlık ve aralık doğrulaması.
- **Testler:** 3562 birim + 590 şema; akış 39/39; `ui-denetim --kati` 64 hücre 0.

## v2.534 — Yazılar tek merkezde (TAMAMLANDI)
- **Merkez:** 10 satır (2 kapsam + 1 ön envanter + 7 Bakanlık); durum + Önizle/UDF/DOCX.
- **Erişim:** Dosya başlığı “📄 Yazılar” ve Kapsam kartı bağlantısı.
- **Kapsam kartı:** kapalı yazı ayrıntıları kaldırıldı; kart kısaldı.
- **Testler:** 3562 birim + 590 şema; akış 39/39; `ui-denetim --kati` 64 hücre 0.

## v2.533 — Kalan usul yazıları (TAMAMLANDI)
- **Üç yeni yazı:** görevlendirme/kapsam/soru talebi, UYAP erişim talebi, eksik belge talebi.
- **Akış:** alanlar → önizleme → UDF/DOCX; rapora girmez; hukuki nitelendirme yok.
- **Matris:** 24 karşılanıyor, 2 kısmi, 6 uygulama dışı.
- **Testler:** 3560 birim + 590 şema; akış 37/37; `ui-denetim --kati` 64 hücre 0.

## v2.532 — Bölümlü mükerrerler de gizlenir (TAMAMLANDI)
- **Birincil:** kopya adı taşımayan dosya; eşitlikte listedeki ilk.
- **Taşıma:** boş birincile kopyanın bölümleri geçer; dolu birincilde kopya korunur.
- **Liste/rapor:** tüm mükerrerler gizli; bulgular tekrarlanmaz; tablo iki adı taşır.
- **Testler:** 3551 birim + 590 şema; akış 37/37; `ui-denetim --kati` 64 hücre 0.

## v2.531 — Mükerrer kayıt otomatik (TAMAMLANDI)
- **Yükleme:** aynı SHA-256 ikinci kayıt açmaz; ad `duplicates` + günlük.
- **Birleştirme:** boş mükerrerler otomatik; bölümlü kopya korunur.
- **Liste/rapor:** mükerrer satırı gizlenir, bilgi kutusu; rapor iki adı taşır.
- **Testler:** 3547 birim + 590 şema; akış 37/37; `ui-denetim --kati` 64 hücre 0.

## v2.530 — Bakanlık uyum matrisi (TAMAMLANDI)
- **Matris:** 32 ilke; 21 karşılanıyor, 5 kısmi, 6 uygulama dışı; kanıt yerleri `docs/BAKANLIK_UYUM_MATRISI.md`.
- **Test:** mükerrer tablo üç çıktıda (HTML/DOCX/UDF) doğrulanıyor.
- **Görünür değişiklik:** yok. Testler 3542 birim + 590 şema; akış 35/35.

## v2.529 — Bakanlık yazısı alan denetimi (TAMAMLANDI)
- **Ayrım:** künye (mahkeme/dosya no/bilirkişi) ve yazı alanları ayrı eksik listesi.
- **Görünürlük:** `role=alert` liste, `aria-invalid`, kırmızı çerçeve, ilk eksik alana odak.
- **Testler:** 3542 birim + 590 şema; akış 35/35; `ui-denetim --kati` 64 hücre 0.

## v2.528 — Bakanlık yazıları (TAMAMLANDI)
- **Dört yazı:** süre uzatım, ek rapor, önceki rapor çelişkisi, uzman görüşü değerlendirmesi.
- **Akış:** alanlar → önizleme → UDF/DOCX; kayıt `auditLog`ta; rapora girmez.
- **Şema:** `compliance` + normalize + `isEmptyCase`.
- **Testler:** 3538 birim + 590 şema; akış 33/33; `ui-denetim --kati` 64 hücre 0.

## v2.527 — Mükerrer kayıt raporu (TAMAMLANDI)
- **Şema:** `duplicateOf`, `duplicateNote`, `duplicates[]`; normalize + göç.
- **Rapor:** aynı SHA-256 tablosu; HTML/DOCX/UDF aynı modelden.
- **Hazırlık:** mükerrer kayıt bölümlenmemiş sayılmaz; farklı hash için benzerlik iddiası yok.
- **Testler:** 3523 birim + 586 şema; akış 31/31; `ui-denetim --kati` 64 hücre 0.

## v2.526 — İnceleme doğruluğu düzeltmeleri (TAMAMLANDI)
- **Kapsam paneli:** açılır katman; listeyi itmez; Kapat + işlem sonrası otomatik kapanma.
- **Rozet:** “Kontrol sürüyor · %n” / “Kontrol tamam”; onaydan sonra anında tazelenir.
- **Rapor dili:** anlaşılmadı da dinlenmiş sayılır; tamamı dinlendiyse açıkça yazılır.
- **Bozuk kayıt:** `error` durumu “İncelenemeyen kayıtlar” tablosuna girer.
- **Testler:** 3513 birim + 583 şema; akış 31/31; `ui-denetim --kati` 64 hücre 0.

## v2.525 — Dosya adı dikey kırılmıyor (TAMAMLANDI)
- **CSS:** dar ekranda `.audio-file-main` %70 genişlik; durum rozetleri kendi satırında.
- **Araç:** `narrowText` ölçümü + `olcum:*:dikey-metin` kapısı (ray hariç).
- **Testler:** 3506 birim + 583 şema; akış 28/28; `ui-denetim --kati` 64 hücre 0.

## v2.524 — Dar ekranda başlık eylemleri (TAMAMLANDI)
- **Başlıklar:** 360’ta `.section-intro`/`.welcome-row` eylemleri alt satıra iner; kaynak paneli başlığı sarar.
- **Sürüm bildirimi:** dar ekranda sarar, `max-height:55vh` ile kaydırılır.
- **Araç:** açılış bildirimi ölçüm öncesi kapatılır; 64 hücre 0.
- **Testler:** 3506 birim + 583 şema; akış 28/28.

## v2.523 — Görsel sadeleştirme (TAMAMLANDI)
- **Kabuk:** üst şerit 60 px, durum çubuğu 25–34 px; dört genişlikte tek satır.
- **Dosya:** `#subject` input; 720’de iki sütunlu alanlar iki sütun; ilk sekme 1440/1024/720’de tek ekran.
- **Boş durum:** kaynak özeti yönlendirir; İnceleme boş listesinde “Delillere git”.
- **Testler:** 3506 birim + 583 şema; akış 28/28; `ui-denetim --kati` 64 hücre 0.

## v2.522 — Genişletilmiş regresyon kapısı (TAMAMLANDI)
- **Ölçüm:** açık 24 + koyu 24 + S0 8 + taslak 8 = **64 hücre**; 0 bulgu.
- **Araç:** `measureCell`, `seedCase`, tema/durum döngüleri; koyu tablo ve durum sayısı rapora yazılır.
- **Testler:** 3504 birim + 583 şema; akış 28/28; `akis-denetimi --kati` 0.

## v2.521 — Sayfa başlığı kartı kaldırıldı (TAMAMLANDI)
- **Kaldırıldı:** `nextStepCardHtml`, kart yuvaları, çağrılar ve CSS; `.section-intro` eski düzeninde.
- **Korundu:** `nextStep` durum modeli, süreç “ŞİMDİ” kartı, rapor kapısı tek birincil eylem.
- **Akış testi:** `tools/akis-akis-testi.mjs` 28/28; kartın çizilmediğini doğrular.
- **Testler:** 3504 birim + 583 şema; `akis-denetimi --kati` 0; `ui-denetim` 24 hücre 0.

## v2.520 — Görev akışı ve yönlendirme (TAMAMLANDI)
- **Sıradaki adım kartı:** `nextStepCardHtml`; Özet, Dosya, Deliller, İnceleme ve Rapor başlıklarında. Metin/hedef/neden `nextStep`ten; `data-next-view` yalnız ekrana bağlantı verir.
- **Süreç haritası:** “ŞİMDİ” kartı `nextStep` ile aynı kaynak; erken “TAMAM” kaldırıldı.
- **Rapor kapısı:** gerekçe + tek birincil eylem.
- **Akış testi:** `tools/akis-akis-testi.mjs`; S0 → künye → delil → inceleme → rapor → teslim; 35 kontrol.
- **Testler:** 3510 birim + 583 şema; `akis-denetimi --kati` 0; `ui-denetim` 24 hücre 0.

## v2.519 — Dosya sekmeleri ve arayüz düzeltmeleri (TAMAMLANDI)
- **Ayarlar:** `applySettingsTab` `setHidden` kullanır; model paneli Görünüm/Depolama’ya sızmaz.
- **Dosya:** dokuz bölüm sekmeli (`initCaseSectionTabs`, `showCaseSection`); kapsam kartı Kapsam grubunda; sayfa ~735 px.
- **İşlem geçmişi:** boşken `aria-disabled` + tıklanabilir panel; neden ve işlem türleri yazılı.
- **Yardım:** Örnekler en üstte, `help-sample-btn` kartı.
- **Dosya notları:** çekmece kenar boşluğu ve kart/textarea düzeni.
- **Nöbetçi:** `birim` (3504), `sema` (583), `rapor`, `tasarim`, `surum`, `akis-denetimi` (0), `ui-denetim` (0).

## v2.518 — Bilgi mimarisi ve tek ev (TAMAMLANDI)
- **Ayarlar:** yalnız Görünüm · Model · Depolama; rapor metinleri bağlantısı kaldırıldı, toplu çözümleme İnceleme’ye taşındı.
- **Notlar:** Dosya sayfası başlığında “Dosya notları”; Alt+N korunur.
- **İşlem geçmişi:** durum çubuğunda son 20 yıkıcı işlem paneli; boşken pasif ve nedeni yazılı.
- **Üst şerit / durum çubuğu:** notlar ve geri al üst şeritten çıktı; model göstergesi Ayarlar’a.
- **Dosya menüsü:** S0’da yalnız yeni/paketten yükle; diğerleri veri oluşunca.
- **Örnek dosyalar:** Yardım → Örnekler.
- **Ray:** S0’da yalnız Özet + Süreç; iş görünümleri ilerledikçe açılır.
- **Tek ev testi:** `duzen-testi` matrisi; `akis-denetimi --kati` 0; `ui-denetim` 0.
- **Nöbetçi:** `birim` (3501), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.

## v2.517 — Durum modeli ve ilk açılış (TAMAMLANDI)
- **S0:** dosya yokken boş dosya açılmaz; karşılama + “Yeni dosya oluştur” / “Paketten yükle” / son dosyalar.
- **Durum modeli:** `caseState` · `caseGate` · `nextStep` · `identityComplete` · `hasReviewedSegment` saf fonksiyonlar; görünümler kapıyı tek yerden okur.
- **Taslak:** `freshCase` rapor tarihi/no yazmaz; künye formu “Yeni dosya” + “Kaydet ve devam et”; taslakta ham kimlik gizli.
- **Kabuk:** “Dosya seçilmedi”; “Dosya: …” (gerçek veri; tarayıcı tahmini ipucunda); “Dosya notları”; “İşlem geçmişi”; “Dosya işlemleri ▾” (dar ekranda kısalır).
- **Kapılar:** Deliller/İnceleme/Rapor duruma göre kilitli ve gerekçeli; UDF/DOCX hazırlık engeli varken kapalı.
- **Süreç:** S0’da “Başlangıç” rehberi; S1+’da “Gerekli/Hazırlık” dili.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı, `assets/schema.js`.
- **Nöbetçi:** `birim` (3491), `sema` (583), `rapor`, `tasarim`, `surum`, `akis-denetimi --kati` (0), `ui-denetim` (0).

## v2.507–v2.516 — Web UI sağlamlaştırma
- **v2.507 (TAMAMLANDI):** UI envanteri ve ölçümü; `docs/UI_DENETIMI.md` (F1–F14), `tools/ui-denetim.mjs`, `tools/ui-denetim-taban.json`.
- **v2.508 (TAMAMLANDI):** Kabuk/gezinme; 360 px taşması (F2), `aria-current` (F8), odak halkası (F9).
- **v2.509 (TAMAMLANDI):** Formlar; Dosya kaydırma (F1/F5), ekip alanları (F3), etiketsiz kontroller (F6/F7), `button type` (F11).
- **v2.510 (TAMAMLANDI):** İnceleme dar ekran (F4), çip kesmesi (F10); 24 hücrenin tamamı ✓.
- **v2.511 (TAMAMLANDI):** Tablo başlıkları (`th scope`, F14); rapor yüzeyi dört genişlikte temiz; üç çıktı değişmedi.
- **v2.512 (TAMAMLANDI):** 5 çekmece + 16 diyalog; rol, odak, tuzak, Esc, geri odak, arka plan kilidi. Katman sorunu 0.
- **v2.513 (TAMAMLANDI):** Depolama/kayıt hatasında "Yeniden dene"; geçersiz paket uyarısı; boş durumlar ölçüldü.
- **v2.514 (TAMAMLANDI):** En küçük yazı 12 px, dokunma hedefi 24 px; durum çubuğu sarması; UI denetimi 0 bulgu.
- **v2.515 (TAMAMLANDI):** Performans ve CSS borcu; 500 bölümde tuş başına 0,0 ms, kaydırma −98%, rapor −65%; 599 ölü CSS kanıtla silindi.
- **v2.508:** Kabuk ve gezinme (ray, üst şerit, durum çubuğu, sekmeler, mobil ray).
- **v2.509:** Formlar ve veri girişi (etiket, hata, autosave, Enter/Esc).
- **v2.510:** Deliller ve İnceleme çalışma alanları (kaynak/envanter, oynatıcı, deşifre, konuşmacı, ölçüm).
- **v2.511:** Rapor ve çıktı yüzeyi (araç çubuğu, iskelet, önizleme, düzenleyici, üst yazı).
- **v2.512:** Diyalog, çekmece ve katmanlar (odak tuzağı, Esc, geri odak, mobil tam ekran).
- **v2.513:** Geri bildirim ve dayanıklılık (yükleme/boş/hata/ilerleme; sessiz hata yok).
- **v2.514:** Erişilebilirlik ve tasarım tokenları (kontrast, odak, klavye, reduced motion, temalar).
- **v2.515:** Performans ve CSS borcu (büyük liste, yeniden çizim, ölü CSS).
- **v2.516 (TAMAMLANDI):** UI regresyon kapısı; 24 hücre 0 bulgu, 16 diyalog + 5 çekmece 0 sorun, üç çıktı aynı; kullanıcı onayı alındı (2026-12-02).
- **Tauri:** ERTELENDİ; bu turda masaüstü çalışması yapılmaz.

## v2.516 — UI regresyon kapısı (TAMAMLANDI)
- **Tam matris:** 6 görünüm × 4 genişlik; 0 bulgu (E:0, U:0, İ:0).
- **Klavye/katman/geri bildirim/erişilebilirlik:** 0 sorun; 16 diyalog + 5 çekmece klavye ile kullanılabilir.
- **Üç çıktı:** değişmeden geçti. **CSS/performans:** v2.515 sonuçları korunur.
- **Onay:** kullanıcı kontrol listesi `docs/REGRESYON_KAPISI.md` §6; onay alındı (2026-12-02), kapı kapandı.

## v2.515 — Performans ve CSS borcu (TAMAMLANDI)
- **Ölçüm:** 500 bölümlü dosyada gerçek Chromium (`tools/performans-testi.mjs`). Deşifre tuş başına 25,6 → **0,0 ms**; dosya formu 30,4 → **0,1 ms**; kaydırma 200 olay 52,7 → **0,7 ms**; rapor ilk çizim 2004 → **692 ms**.
- **Yeniden çizim:** dosya özeti 200 ms, deşifre satırı 250 ms geciktirilir (tuş yolunda değil); kaydırma kare başına bir kez; rapor görünümü tek kez çizilir; zaman kodu çözümü sınırlı önbellekli.
- **CSS borcu:** `tools/css-borcu.mjs` 599 ölü bildirimi kanıtla sildi (çözümleme haritası 171.519 anahtar aynı; katı ölü 0; 24/24 ekran bayt bayt aynı). `!important` 26+55 → **18+41**, `.main-area` 15 → **7**.
- **Nöbetçi:** `tasarim-testi` [8] eşikleri düşürüldü; [2e0] performans kontrolleri eklendi. Ayrıntı: `docs/PERFORMANS.md`, `docs/CSS_BORCU.md`.

## v2.514 — Erişilebilirlik ve tasarım tokenları (TAMAMLANDI)
- **F12:** `--fs-2xs` 12, `--fs-xs` 13; ham 11 px bildirimleri 12 px. 12 px altı yazı 0.
- **F13:** düğme/alan/select `min-height:24px`; onay kutusu/radyo 24×24. 24 px altı hedef 0.
- **Durum çubuğu:** ≤1600 teknik not gizli; ≤1200 sarar; bekleyen iş Rapor → Kontrol'de.
- **Ölçüm:** 24 hücrede 0 bulgu (E:0, U:0, İ:0). Taban boş.
- **Değişmeyen:** rapor metinleri, üç çıktı, veri modeli.

## v2.513 — Geri bildirim ve dayanıklılık (TAMAMLANDI)
- **Yeniden dene:** depolama ve kayıt hatası şeritlerinde; hata sürerken başarı göstermez, başarıda kapanır.
- **Geçersiz paket:** `role=alert` toast, dosya girişi temizlenir; yeniden seçilebilir.
- **Boş durum:** altı görünümde metin + eylem (1567/5421/1022/416/14756/1842 karakter).
- **Araç:** `ui-denetim` depolama hatası, yeniden deneme, geçersiz paket ve boş durumu sınar.
- **Nöbetçi:** `duzen-testi` 6 yeni kontrol. Bulgular 18 İ (E:0, U:0).

## v2.512 — Çekmeceler ve diyaloglar klavye ile (TAMAMLANDI)
- **Çekmece katmanı:** `openDrawerLayer`/`closeDrawerLayer`; odak içeri, Tab tuzağı, Esc, geri odak (yeniden çizimde kimlikle).
- **Rol/ad:** 5 çekmece `role="dialog"` + `aria-modal="true"`.
- **Kaydırma kilidi:** `body.layer-open` + satır içi `overflow:hidden !important`; CSS bütçesi artmadı.
- **Diyaloglar:** 16 diyalog ölçüldü; ilerleme penceresi Esc ile kapanır.
- **Araç:** `ui-denetim` tüm katmanları açar ve ölçer. Nöbetçi: `duzen-testi` 15, `tasarim-testi` 1.
- **Bulgular:** 18 İ; katman sorunu 0 (E:0, U:0).

## v2.511 — Tablo başlıkları ve rapor yüzeyi (TAMAMLANDI)
- **F14:** 22 `<th>` üretim noktasına `scope="col"`; çalışma zamanında 117 `scope`'suz başlık → 0.
- **Rapor yüzeyi:** araç çubuğu, iskelet, A4 önizleme, bölüm düzenleyici, ayarlar, üst yazı, teslim — dört genişlikte taşma/kırpma 0.
- **Üç çıktı:** `rapor-tutarlilik-testi` değişmeden geçti; yazdırma/PDF kuralları değişmedi.
- **Nöbetçi:** `duzen-testi` `th scope` kontrolü. Bulgular 38 → 18 (E:0, U:0).
- **Değişmeyen:** görünür tasarım, rapor metinleri, üç çıktı, veri modeli.

## v2.510 — İnceleme dar ekran ve çip durumu (TAMAMLANDI)
- **F4:** ≤640 px'te kayıt başlığı, sekmeler ve araç çubuğu sarar; araç grupları tam satır. 360'ta taşan öğe 5 → 0.
- **F10:** `.mc-state` sarar, kesmez; "İnceleme bekliyor" tam görünür; kesik metin 4 → 0.
- **Ölçüm:** 1440/1024/720/360 × 6 görünüm = 24 hücre ✓ (0 taşma/kırpma/taşan/kesik).
- **Nöbetçi:** `tasarim-testi` 6 yeni kontrol. Bulgular 47 → 38 (E:0, U:0).
- **Değişmeyen:** masaüstü düzeni, rapor metinleri, üç çıktı, veri modeli.

## v2.509 — Formlar ve veri girişi (TAMAMLANDI)
- **F1/F5:** `#view-case` masaüstünde `overflow-y:auto`; 6419 px içerik kaydırılıyor; 1440/1024/720 kırpma 0.
- **F3:** `#teamList` `minmax(0,1fr)`, `min-width:0`, `max-width:100%`; ≤640 px tek sütun. 360'ta taşan öğe 0.
- **F6/F7:** rapor bölüm onay kutuları ve kişi alanları `aria-label`; etiketsiz kontrol 31 → 0.
- **F11:** 72 düğmeye `type="button"`; `type`'sız düğme 0.
- **Araç:** `ui-denetim` `overflow:auto` kaydırmayı da denetler.
- **Nöbetçi:** `duzen-testi` 5, `tasarim-testi` 4 yeni kontrol. Bulgular 60 → 47.
- **Değişmeyen:** masaüstü görünüm, rapor metinleri, üç çıktı, veri modeli.

## v2.508 — Kabuk ve gezinme (TAMAMLANDI)
- **F2:** 360 px'te üst şerit/ray taşması; `.top-left` sarar, başlık `white-space: normal`, ray düğmeleri 40/30 px (≤380: 34/28), `rail-nav` kaydırma güvenliği. Ölçüm: ray 360'a sığar, `main-area` 360/360.
- **F8:** `aria-current="page"` ray üretiminde, `switchView` geçişinde ve `index.html` yedeğinde.
- **F9:** `.rail .version:focus-visible` → `outline: 2px solid var(--gold)`; `noRing` 1 → 0.
- **Nöbetçi:** `duzen-testi` 3, `tasarim-testi` 5 yeni kontrol. Bulgular 69 → 60.
- **Değişmeyen:** masaüstü görünüm, rapor metinleri, üç çıktı, veri modeli.

## v2.507 — UI envanteri ve ölçümü (TAMAMLANDI)
- **Statik:** `tools/ui-denetim.mjs` — yinelenen `id`, `button type`, etiketsiz alan, diyalog adı, `th scope`, pozitif `tabindex`, çift `data-command`, kırık `aria`, `scrollIntoView`, CSS bütçeleri.
- **Tarayıcı:** gerçek Chromium (CDP), demo dosyası tohumlu; 1440/1024/720/360; yatay taşma, kırpma, taşan öğe, kesik metin, dokunma hedefi, yazı boyutu.
- **Klavye/katman:** Tab sırası, odak halkası, `aria-current`, diyalog adı/tuzağı/Esc/geri odak.
- **Bulgular:** F1 Dosya sayfası masaüstünde kaydırılamıyor (E); F2 360 px kabuk taşması (E); F3/F4 360 px alan taşmaları (E); F6/F7 etiketsiz kontroller (U); F8/F9 `aria-current` ve odak halkası (U); F10 çip kesmesi (U); F11–F14 iyileştirmeler.
- **Değişmeyen:** rapor metinleri, üç çıktı, veri şeması, görünür tasarım.
- **Nöbetçi:** `node tools/ui-denetim.mjs --kati` (taban: 69 kimlik).

## v2.506 — Depolama ve platform adaptörü (TAMAMLANDI)
- **Depolama:** `assets/storage/index.js`; dava durumu + blob'lar + kota. Eski localStorage göçü korunur.
- **Platform:** `assets/platform/index.js`; indirme, pano, bildirim, dış bağlantı, dosya seçme/okuma.
- **Tek kapı:** `app.js` doğrudan `indexedDB.open`, `<a download>` veya `navigator.clipboard` çağırmaz.
- **Test:** `tools/adaptor-testi.mjs` bellek içi backend ve sahte platform ortamıyla göç/yazma/silme/indirme/pano yollarını sınar.
- **Değişmeyen:** görünür ekran, veri modeli, üç rapor çıktısı.
- **Nöbetçi:** `duzen-testi`, `tasarim-testi`, `adaptor-testi`, `birim` (3447), `sema` (583), `rapor`, `surum`.

## v2.505 — Rapor araç çubuğu grupları + Rehber rayı (TAMAMLANDI)
- **Gruplar:** Rapor araç çubuğu Belge · Kontrol · Çıktı olarak üç görünür gruba ayrıldı; düğme kimlikleri ve olay bağları korunur.
- **Belge/çıktı:** `#reportDocActions` ve `#reportOutputGroup` üst yazı modunda birlikte gizlenir; `#reportToolbarActions` çıktı grubunun içinde kalır.
- **Ray:** Rehber grubuna görünür `rail-caption` eklendi; Süreç bu grubun altında.
- **Dar ekran:** ≤900 px’te gruplar alt alta; ≤640 px’te Rehber başlığı gizlenir.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı eşitliği.
- **Nöbetçi:** `duzen-testi`, `tasarim-testi`, `birim` (3447), `sema` (583), `rapor`, `surum`.

## v2.504 — İnceleme: deşifre çalışma alanı (TAMAMLANDI)
- **Taşıma:** kayıt listesi (`#audioList`) ve deşifre editörü (`#audioDetail`) Deliller’den İnceleme’ye (`#view-audio`) taşındı; sorular aynı sayfada sekme oldu.
- **Deliller:** yalnız kaynak/envanter (`#view-evidence`); fizikî materyal, UYAP/elle, edinim aracı, kaynak özeti ve envanter burada.
- **Görünüm kaydı:** `evidence` + `review`; İnceleme `domId: view-audio` ile deşifre CSS kapsamını korur. `audio`/`questions` adları geriye uyum için İnceleme’ye çözülür.
- **Gezinme:** kayıt yok / akış 2–4 → Deliller; bölüm, konuşmacı, ölçüm, soru → İnceleme.
- **Yerleşim:** masaüstünde üç satırlı ızgara; dar ekranda tek sütun; kırpma yok.
- **Değişmeyen:** veri, deşifre, üç rapor çıktısı.
- **Nöbetçi:** `duzen-testi`, `tasarim-testi`, `birim` (3447), `sema` (583), `rapor`, `surum`.

## v2.503 — Deliller: kaynak/envanter sayfası (TAMAMLANDI)
- **Tek ev:** “Kaynakları yönet” diyaloğu kaldırıldı; kaynak kartları, kaynak özeti ve delil envanteri `#sourcesPanel` içinde Deliller sayfasında.
- **Yerleşim:** Masaüstünde kaynak paneli tam genişlik 1. satır; kayıt listesi + detay 2. satır. Kaynak paneli kendi içinde kayar; kırpma yok. Dar ekranda tek sütun.
- **Davranış:** Dosya seçme, sürükle-bırak, UYAP, delil paketi ve araç indirme aynı; paket kaleme otomatik bağlanır, aynı cihaz iki kez yazılmaz.
- **Kaldırılan:** `#sourcesDialog`, `#closeSources`, `#openSourcesBtn` ve `sourcesDialogClose`.
- **Değişmeyen:** veri, deşifre, üç rapor çıktısı.
- **Nöbetçi:** `duzen-testi`, `tasarim-testi`, `birim` (3447), `sema` (583), `rapor`, `surum`.

## v2.502 — Dosya sayfası (TAMAMLANDI)
- **Form:** `#caseFormTemplate` → Dosya sayfasına bir kez klonlanır; çekmece kaldırıldı.
- **Bölüm navı:** Künye · Görev · Taraflar · Bilirkişi · Ekip · Kişiler · Kapsam · Fizikî dosya · Arşiv.
- **Kapsam:** `assignmentScope` Dosya formunda; İnceleme’deki kopya kaldırıldı.
- **Eski kapılar:** künye/fizikî/hazırlık/süreç yönlendirmeleri Dosya sayfasına odaklanır.
- **Değişmeyen:** veri, deşifre, üç rapor çıktısı.
- **Nöbetçi:** `duzen-testi`, `tasarim-testi`, `birim` (3423), `sema` (583), `rapor`, `surum`.

## v2.501 — Tek Dosya menüsü (TAMAMLANDI)
- **Menü:** yeni, paketten yükle, paket oluştur, birleştir, arşiv tek “Dosya ▾” altında.
- **Üst şerit:** dağınık paket düğmeleri kalktı; dosya seçici + künye kaldı.
- **Klavye:** Enter/Space açar; ok/Home/End gezer; Esc kapatır; dışarı tıklama kapatır.
- **Kimlik:** düğme kimlikleri ve olay bağları korunur; veri/rapor değişmez.
- **Nöbetçi:** `duzen-testi` menü yapısını ve dağınık düğme kalmadığını denetler.

## v2.500 — Görünüm ve komut kaydı (TAMAMLANDI)
- **Görünüm kaydı:** `assets/views.js`; ray etiketi/ikon/sıra/grup/sayfa başlığı tek kaynak.
- **Komut kaydı:** `assets/commands.js`; eylem kimliği + etiket + kısayol + DOM hedefi.
- **Ray:** beş çalışma alanı (Özet, Dosya, Deliller, İnceleme, Rapor) + Rehber (Süreç).
- **Numara:** üst şeritteki `01 / AKIS` sabit numaraları kalktı; numara süreç aşamalarında.
- **Kabuk:** `assets/shell.css`; tokens → app → shell → reading-layer.
- **Nöbetçi:** `duzen-testi` (ray/kayıt/komut eşitliği), `surum-testi` (modül importları, beş `?v=`), `birim` 3420, `sema` 583, `rapor`, `tasarim` yeşil.

## v2.499 — Edinim 0.2.2 USB VID/PID (TAMAMLANDI)
- **Araç:** SetupAPI ile seri eşleşmesinden VID/PID; bulunamazsa boş.
- **Rapor:** VID/PID cihaz hücresinde; okunamayan değer uydurulmaz.
- **Yedek:** PowerShell 1.6 düğmesi korunur.
- **Sınır:** Tier 2 ve Linux/macOS sonraki faz.
- **Saha testi:** gerçek USB ile geçti (2026-12-02); PowerShell 1.6 yedek.
- **Nöbetçi:** `birim` (3420), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.

## v2.498 — Edinim 0.2 native (TAMAMLANDI)
- **Yeni araç:** `edinim.exe` + `BASLAT.bat`; GitHub Release'ten indirilir.
- **Yedek:** PowerShell 1.6 indirmesi “Eski araç (1.6)” düğmesinde.
- **Uyum:** yeni araç `delil.json` v1 üretir; AKİS değişmeden yükler.
- **Sınır:** Tier 1; Tier 2 ve Linux/macOS sonraki faz.
- **Nöbetçi:** `birim` (3420), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.

## v2.497 — Edinme aracı 1.6 (TAMAMLANDI)
- **Yükseltme:** araç kendini yönetici olarak başlatır; boşluklu yol korunur.
- **Görünürlük:** sürümlü zip adı + pencere başlığı; eski zip ile karışmaz.
- **Hata:** MessageBox + `AKIS-Edinim-Hata-*.txt` + `delil.log`; pencere kapanmaz.
- **Test:** Windows 5.1'de ayrıştırma, simülasyon, boşluklu klasör, hata yolu.
- **Nöbetçi:** `birim` (3420), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.

## v2.496 — Edinme aracı 1.5 (TAMAMLANDI)
- **Neden:** 1.4'te USB kimliği adımı hata verince edinme duruyor, pencere kapanıyordu.
- **Araç:** kimlik okuma isteğe bağlı; hata yutulur, edinme sürer; hata dosyası + Enter beklemesi.
- **Yol:** yalnız `Win32_DiskDrive` + USB üst öğe zinciri; `Get-Disk.Path`/`Get-Command` yok.
- **Nöbetçi:** `birim` (3420), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.

## v2.495 — USB VID/PID (TAMAMLANDI)
- **Neden:** bazı USB'ler model olarak “VendorCo ProductCode” bildirir; etiket boş kalabilir. VID/PID kimliği güçlendirir.
- **Araç:** `edinme.ps1` 1.4; VID/PID USB üst öğesinden okunur, okunamazsa **boş** kalır (uydurulmaz).
- **Rapor:** “Delil edinme” tablosunda cihaz hücresi `model · VID 0781 · PID 5567`; üç çıktı aynı.
- **Nöbetçi:** `birim` (3420), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.

## v2.494 — Ön envanter / tespit tutanağı (TAMAMLANDI)
- **Belge:** dosya türü/sayı/boyut/SHA-256 + incelenmeyenler + uzmanlık yönlendirmesi.
- **Yönlendirme:** 56.12 · 56.11/18.06 · 18.07/56.20; kesin alan bölge listesine göre.
- **Sınır:** bilirkişi raporu değildir; içerik adli değerlendirmesi yok.
- **Nöbetçi:** `birim` (3415), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.493 — Kapsam yazısı önizleme ve kayıt (TAMAMLANDI)
- **Önizle:** yazıyı indirmeden önce ekranda gösterir.
- **Kayıt:** son oluşturma tarihi/biçimi Kapsam kartında ve işlem günlüğünde.
- **Nöbetçi:** `birim` (3405), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.492 — Risk ve mevzuat izi (TAMAMLANDI)
- **Kart:** disiplin riski, sicil/kod doğrulama, SEGBİS, bir hafta kuralı.
- **Rapor:** görevlendirme bölümünde koşullu kapsam yorumu.
- **Belge:** BILIRKISILIK_CERCEVESI doğrulanmış kaynaklarla güncellendi.
- **Nöbetçi:** `birim` (3398), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.491 — Kapsam yazıları (TAMAMLANDI)
- **İki yazı:** kapsam netleştirme talebi; kapsam dışı bildirim ve uzman talebi.
- **Biçim:** UDF + DOCX; görevlendirme metni aynen; rapor eki yok.
- **Nöbetçi:** `birim` (3387), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.490 — Kapsam ve sınırlılık (TAMAMLANDI)
- **Kart:** ses/video/resim/diğer sayıları + aynen görevlendirme metni + uyarı + sınır tablosu.
- **Rapor:** kapsam paragrafı (`limits`), “İncelenmeyen dosyalar” (`fileInventory`), SHA-256 notu (`integrity`).
- **Video:** yalnız ses; görüntü incelenmedi. **Resim:** yalnız envanter.
- **Nöbetçi:** `birim` (3373), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.489 — Edinim paketi ilerlemesi (TAMAMLANDI)
- **Pencere:** faz · dosya · n/N · gerçek yüzde; Esc ile kapanmaz.
- **Kapsam:** ZIP açma, manifesto, SHA-256 doğrulama, kayıt hazırlığı, kaydetme.
- **Sınır:** doğrulama kuralı ve rapor metni değişmez.
- **Nöbetçi:** `birim` (3355), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.488 — Arşivli dosya çalışma dosyası olmaz (TAMAMLANDI)
- **Seçim:** `pickActiveCase` yalnız görünür dosyayı döndürür; arşivli dosya aktif olamaz.
- **Yükleme:** görünür dosya yoksa dosya AÇILMAZ; karşılama ekranı gösterilir (v2.517).
- **Yollar:** yükleme, geri alma, içe aktarma, birleştirme, test kaldırma, kalıcı silme aynı kuralda.
- **Nöbetçi:** `birim` (3345), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.487 — Süreç haritası kaydırma + eski dosya (TAMAMLANDI)
- **Kaydırma:** `#view-process` kendi içinde kayar; öğeler `flex:0 0 auto`.
- **Eski dosya:** görünüm her açılışta yeniden çizilir; arşivli dosya atlanır (`processCase`).
- **Nöbetçi:** `birim` (3341), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.486 — Bilirkişi süreç haritası görünümü (TAMAMLANDI)
- **Yer:** ray → Süreç; Özet → “Harita →”.
- **İçerik:** 8 aşama · “ne yapılır” · çıktı belgesi · karar kapısı; üstte “ŞİMDİ” kartı.
- **Durum:** `flowSteps`'ten; tamamlanan/güncel/engelli, “N/8 tamam”.
- **Şeritler:** zincirleme muhafaza · süre · gizlilik/KVKK · kalite kontrol.
- **Nöbetçi:** `birim` (3337), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.485 — Ağaç kısa kök + monospace (TAMAMLANDI)
- **Kök:** `■ Dijital ortam 1 · model`; tam künye tabloda.
- **DOCX/UDF:** ağaç satırları Courier New.
- **Nöbetçi:** `birim` (3326), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.484 — Kapsam sınırları + hukuki dayanak + ağaç (TAMAMLANDI)
- **Düzey:** destek verisi; ayrı bilirkişilik/montaj/kalibre değil; kapatılabilir.
- **Hukuki dayanak:** genel kanunlar + resmî rehberler + 56.12; hukuki nitelendirme yok.
- **Ağaç:** `├─ / └─ / │` gerçek dallar.
- **Nöbetçi:** `birim` (3324), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.483 — Okuma metni okunabilirliği (TAMAMLANDI)
- **Başlık:** konuşmacı; isteğe bağlı zaman; 1’den çoksa bölüm; yalnız onaylı değilse durum.
- **Ayar:** “Okuma metninde zaman aralıkları” (varsayılan kapalı).
- **Metin:** ayrı paragraf + satır aralığı + iki yana yaslama.
- **Nöbetçi:** `birim` (3309), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.482 — Dosya zamanları + 0 bayt yerleşimi (TAMAMLANDI)
- **Dosya zamanları:** Kayıt kökeni → Delil edinme; yalnız zaman varsa bölüm açılır.
- **0 bayt/okunamayan:** bulgularda tam kayıt yok; “İncelenemeyen kayıtlar” tablosu.
- **Nöbetçi:** `birim` (3302), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.481 — Yöntem üç alt başlık (TAMAMLANDI)
- **Metin:** İnceleme yöntemi · Bilimsel dayanak · Teknik dayanak.
- **Taslak:** gerçek kayıt/bölüm sayısı; uydurma ölçüm/mevzuat yok.
- **Nöbetçi:** `birim` (3296), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.480 — Yöntem metni ve hazırlık maddesi (TAMAMLANDI)
- **Metin:** yalnız yöntem; teknik/ SHA-256 ilgili bölümlere atıf; koşullu kontrol cümlesi.
- **Hazırlık:** varsayılan yöntem metni uyarısı; “git” bölüm düzenleyici.
- **Göç:** v2.474 varsayılanı yeni metne çevrilir.
- **Nöbetçi:** `birim` (3285), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.479 — Kurum profili ve üst yazı dili (TAMAMLANDI)
- **Kurum:** merci “Raporun Sunulacağı Kurum / Kuruluş”; eksik etiketleri referans/kurum.
- **Üst yazı:** “Kurumunuzun talebi…”, “Teknik İnceleme Raporu”, “talep yazısı”.
- **Tekrar:** kurum = talep eden ise tek satır + açıklama; muhatap kısaltmasında ek riski.
- **Nöbetçi:** `birim` (3273), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.478 — Maddi unsurlar: fizikî teslim + dijital ortam tablosu (TAMAMLANDI)
- **Maddi unsurlar:** yalnız fizikî dosya/kalem; edinim/içerik/kayıt satırı yok.
- **Dosya teknik envanteri:** “Dijital ortamlar” tablosu; fizikî kalem atfı; içerik/bağ tek yerde.
- **Nöbetçi:** `birim` (3259), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.477 — Sonuç ve kontrol özeti dili (TAMAMLANDI)
- **Sıfır sayım yok:** yalnız gerçekleşen durumlar; “tamamı dinlenerek incelenmiştir”.
- **Makine taslağı:** ayrıca söylenir; “tamamı incelendi” yanılgısı biter.
- **Kapsam:** tam kapsamda doğal cümle; eksik kapsamda yüzde + aralık.
- **Nöbetçi:** `birim` (3255), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.476 — Buton etiketi “Bölüm ekle” (TAMAMLANDI)
- **Etiket:** kapsam paneli ve sürüm notunda `＋` yerine düz “Bölüm ekle”.
- **Nöbetçi:** `birim` (3238), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.475 — Kapsam boşluğu gezinmesi (TAMAMLANDI)
- **Boşluk satırı:** Git (konumla, sessiz hata yok) · Dinle (4 sn önizleme) · ＋ Bölüm (boş bölüm).
- **Otomatik bölme:** YOK; boşluk “konuşma yok” sayılmaz.
- **Nöbetçi:** `birim` (3238), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.474 — Çözümleme uyarıları türlere ayrıldı (TAMAMLANDI)
- **Uyarı türü:** `warningKind` decode/model/filler/no-speech/no-text/windows; eski kayıt durumdan sınıflanır.
- **Rapor dili:** “Değerlendirme notu:” + resmî cümleler; ham teknik hata ve İngilizce mesaj rapora girmez.
- **Biçim:** 0 bayt/okunamayan dosyada “Belirlenemedi”; “henüz” yerine “oluşturulamamıştır”.
- **Nöbetçi:** `birim` (3230), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.473 — Rapor hazırlığı eksikleri ve “git” gezinmesi (TAMAMLANDI)
- **Hazırlık:** kapsam/sınırlar, teknik inceleme konusu, cevapsız soru, boş sınırlılık, kapalı KÜNYE ve kapalı kritik bölüm sayılır.
- **Önem:** kapalı KÜNYE engelleyen; kapsam/soru/sınırlılık/bölüm uzman; tarih/sicil öneri.
- **Gezinme:** `physical` → Dosya çekmecesi; `report` → ilgili çekmece/diyalog/bölüm; `questions` → Sorular sekmesi; `case` → alan odağı.
- **Nöbetçi:** `birim` (3207), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.472 — Üst kaynak şeridi kaldırıldı (TAMAMLANDI)
- **Kaynaklar düğmesi:** Kayıtlar paneli başlığında; ayrı şerit yok.
- **Deşifre:** sayfanın en üstünden başlar.
- **Nöbetçi:** `birim` (3168), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.471 — Deşifre alanı üstte, kaynaklar diyalogda (TAMAMLANDI)
- **Sayfa:** açılışta kayıt listesi + deşifre alanı tam yükseklikte.
- **Kaynaklar:** “Kaynakları yönet” diyaloğunda; fizikî, UYAP, elle, envanter, özet.
- **Şerit:** `Fizikî kalem · Dijital ortam · Kayıt` sayıları.
- **Nöbetçi:** `birim` (3168), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.470 — İş akışı: fizikî teslim veya UYAP (TAMAMLANDI)
- **Adım 2:** “Fizikî teslim / UYAP”; UYAP kaydı varsa “N UYAP kaydı”.
- **Adım 3:** fizikî materyal yoksa “Gerekmiyor (UYAP)”.
- **Adım 4:** “UYAP erişimi”.
- **Nöbetçi:** `birim` (3168), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.469 — Kaynak özeti ve kayıt kaynağı (TAMAMLANDI)
- **Özet:** fizikî kalem (bağlı/bağsız), dijital ortam, kayıt kaynağı dağılımı.
- **Kayıt:** seçili kayıt başlığında ve çip ipucunda “Kaynak: …”.
- **Nöbetçi:** `birim` (3162), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.468 — Deliller kaynakları ve paket bağı (TAMAMLANDI)
- **Ad:** “Ses” → “Deliller”; giriş iki kaynak kartına ayrıldı.
- **Paket:** fizikî kalem kartından yüklenir; `linkPhysicalItemToDisk` otomatik bağlar.
- **UYAP:** yeni ortam türü + “UYAP’tan kayıt ekle”.
- **Manuel:** “Diğer kaynak” altında; kaynak türü sorulur.
- **Nöbetçi:** `birim` (3156), `sema` (583), `rapor`, `tasarim`, `surum` yeşil.
## v2.467 — Kalem ↔ ortam bağı doğrulaması (TAMAMLANDI)
- **Envanter:** disk satırı “fizikî kalem: 1. …” taşır.
- **İş akışı:** 4. adım “N ortam · M bağsız”.
- **Hazırlık:** `diskItemLink` + `itemDiskLink` öneri maddeleri.
- **Nöbetçi:** `birim` (3150), `rapor`, `sema`, `tasarim`, `surum` yeşil.
## v2.466 — Aynı cihaz tek kayıt (TAMAMLANDI)
- **Birleştirme:** `item.diskId` → edinim kalemin altında; “Dijital ortam” bloğu ikinci kez çizilmez.
- **Edinimsiz kalem:** “→ edinim: belirtilmedi”.
- **Eşleşmeyen ortam:** “Dijital ortam” + “→ fizikî kalem: belirtilmedi”.
- **Nöbetçi:** `birim` (3141), `rapor`, `sema`, `tasarim`, `surum` yeşil.
## v2.465 — Maddi unsurlar: hiyerarşi ve ortam kayıtları (TAMAMLANDI)
- **Ağaç:** Fizikî dosya → kalemler → ilgili kayıtlar; Dijital ortam → içerik + kayıtlar.
- **Kayıt bağı:** `linkedDiskRecordNames` dosya bağları + `origin.acquisition.diskId`.
- **Bağ yok:** “ilgili kayıt: belirtilmedi” (uydurma ad yok).
- **Nöbetçi:** `birim` (3136), `rapor`, `sema`, `tasarim`, `surum` yeşil.
## v2.464 — Yeni dosyada tüm bölümler açık (TAMAMLANDI)
- **Arşiv:** `DEFAULT_ARCHIVED_SECTIONS = []`; yeni dosyada varsayılan arşiv yok.
- **Görünürlük:** `freshCase()` tüm bölümleri açık başlatır; gömülü bilgi dahil.
- **Yerleşim:** varsayılan belge eki grupları kaldırıldı; tüm bölümler ana raporda.
- **Nöbetçi:** `birim` (3126), `rapor`, `sema`, `tasarim`, `surum` yeşil.
## v2.463 — Belge sayı ve liste tazeliği (TAMAMLANDI)
- **Belgeler:** README, OZELLIKLER, RAPOR_BOLUM_ANALIZI ve RAPOR_BOLUMLERI_PLANI'de rapor bölüm sayısı/listesi **27 kayda** (24 numaralı + 3 numarasız) çekildi.
- **Künye:** README'deki listeye eksik **KÜNYE** eklendi.
- **Sınır:** kod, rapor metni ve üç çıktı değişmedi; `birim` (3130), `rapor`, `sema`, `tasarim`, `surum` yeşil.
## v2.462 — Teslim/açma tutanağı (TAMAMLANDI)
- **Tutanak:** teslim/açma tutanağında iade sütunu yok; iade yalnız iade tutanağında.
- **İade:** yeni mühür satırı (M-4) iade tablosunda.
- **Nöbetçi:** `birim` (3130), `rapor`, `sema`, `tasarim`, `surum` yeşil.
## v2.461 — İmza ve alt bilgi bölümü (TAMAMLANDI)
- **Tek kaynak:** DOCX `REPORT_TEXT.defaultExpert` kullanır.
- **Kanıt:** `rapor` Senaryo 107 (alanlar, varsayılanlar, kapalı, DOCX literal).
- **Sınır:** imza alanları, tarih/yer kararı değişmez.
## v2.460 — Hukuki dayanak bölümü (TAMAMLANDI)
- **Denetim:** `rapor` Senaryo 106 (metin, kapalı hâl, künye cümlesi).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.459 — Gösterim anahtarı bölümü (TAMAMLANDI)
- **Denetim:** `rapor` Senaryo 105 (üç tablo, satırlar, kapalı hâl).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.458 — Muhafaza günlüğü bölümü (TAMAMLANDI)
- **Boş bölüm:** `reportBlockRenders('custodyLog')` olay yoksa false.
- **Temizlik:** kronolojiden “Rapor tarihi” satırı kaldırıldı (delil işlemi değil).
- **Kanıt:** `rapor` Senaryo 104; Senaryo 54 güncellendi.
- **Sınır:** gerçek olaylar ve materyal günlüğü değişmez.
## v2.457 — Dosya teknik envanteri bölümü (TAMAMLANDI)
- **Boş bölüm:** `reportBlockRenders('fileInventory')` dosya/ağaç yoksa false; neden iskelette.
- **Kanıt:** `rapor` Senaryo 103; Senaryo 54 güncellendi.
- **Sınır:** veri varsa tablo/ağaç değişmez.
## v2.456 — Teslim/iade tutanağı bölümü (TAMAMLANDI)
- **Denetim:** `rapor` Senaryo 102 (tablolar, kapalı, veri yok, üç çıktı).
- **Karar:** başlık 56.12 şablonuyla aynı kalır; `origin` artık “KAYIT KÖKENİ VE TESLİM BİLGİLERİ”.
- **Sonuç:** ürün davranışı değişmedi.
## v2.455 — Teknik özellikler bölümü (TAMAMLANDI)
- **Denetim:** `rapor` Senaryo 101 (satırlar, boş hâl, kapalı, numara).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.454 — Gerekçeli sonuç bölümü (TAMAMLANDI)
- **Paragraf:** UDF `narrativeLines` (HTML/DOCX ile aynı bölme).
- **Kanıt:** `rapor` Senaryo 100 (paragraf, varsayılan metin, kapalı hâl).
- **Sınır:** metin ve numara değişmez.
## v2.453 — Sınırlılıklar bölümü (TAMAMLANDI)
- **Paragraf:** UDF `limitsParagraphs` (HTML/DOCX ile aynı bölme).
- **Yok cümlesi:** kullanıcı metni ve ölçüm yoksa açık cümle; kullanıcı varsayılanı korunur.
- **Dil:** gömülü metadata “dosya etiketi”.
- **Kanıt:** `rapor` Senaryo 99; Senaryo 72 güncellendi; `birim` gömülü etiket.
- **Sınır:** ölçülen satırlar ve numara değişmez.
## v2.452 — Cevaplar bölümü (TAMAMLANDI)
- **Paragraf:** UDF cevabı `paragraph` ile tek paragraf (HTML/DOCX ile aynı).
- **Kanıt:** `rapor` Senaryo 98 (cevap, gerekçe, dayanak, paragraf, kapalı, veri yok).
- **Sınır:** cevap metni ve numaralar değişmez.
## v2.451 — Ses seviyesi bölümü (TAMAMLANDI)
- **Denetim:** `rapor` Senaryo 97 (tablo, eski şema, kapalı, veri yok).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.450 — Konuşmacı süreleri bölümü (TAMAMLANDI)
- **Denetim:** `rapor` Senaryo 96 (tablo, sıfır süre, kapalı, veri yok).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.449 — Konuşmacılar bölümü (TAMAMLANDI)
- **Denetim:** `rapor` Senaryo 95 (kişi, bağsız etiket, notlar, yöntem notu, kapalı, veri yok).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.448 — Okuma metni bölümü (TAMAMLANDI)
- **Paragraf:** HTML başlık/metin ayrı `<p>`; UDF grup metni tek paragraf.
- **Tek kaynak:** `readingGroupsFor` metni tek boşluklu paragrafa normalize eder.
- **Kanıt:** `rapor` Senaryo 94 (paragraf sayısı, kapalı, veri yok, üç çıktı).
- **Sınır:** metin, zaman aralığı ve konuşmacı etiketi değişmez.
## v2.447 — Bulgular bölümü (TAMAMLANDI)
- **Denetim:** `rapor` Senaryo 93 (kapalı, veri yok, uyarılar, başlıklar, üç çıktı); Senaryo 75 (kayıt başlığı eşitliği).
- **Tekrar:** Okuma metni ayrı ve isteğe bağlı bölümdür; giriş cümlesi tekrarı açıklar (§8 kararı).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.446 — Bütünlük bölümü (TAMAMLANDI)
- **Denetim:** `rapor` Senaryo 92 (kapalı, açık, hash yok, günlük boş, malzeme yok, numara).
- **Sonuç:** ürün davranışı değişmedi; mevcut davranış testle sabitlendi.
- **Sınır:** rapor metni ve üç çıktı aynı.
## v2.445 — Delil edinme bölümü (TAMAMLANDI)
- **Uydurma:** `hardwareWriteBlocker` yoksa “hayır” yazılmaz; bilinmiyorsa sessiz kalır.
- **Boş kayıt:** tüm alanlar boşsa satır/bölüm üretilmez.
- **Kanıt:** `rapor` Senaryo 91 (evet/hayır/bilinmiyor, boş kayıt, kapalı, veri yok, üç çıktı).
- **Sınır:** diğer sütunlar ve üç çıktı değişmez.
## v2.444 — Gömülü bilgiler bölümü (TAMAMLANDI)
- **Ad:** `embeddedInfo` → “(DOSYA ETİKETİ)”.
- **Dil:** panel etiketi, ipucu ve bildirimler “dosya etiketi”.
- **Kanıt:** `rapor` Senaryo 90 (başlık, aç/kapa, veri yok, üç çıktı); `birim` “cihaz beyanı iddiası kalktı”.
- **Sınır:** okunan değerler ve tablo sütunları değişmez.
## v2.443 — Zarf/ambalaj bölümü (TAMAMLANDI)
- **Durum:** `packagingIntroText` açma/kapatma verisine göre üç cümleden birini seçer.
- **Kanıt:** `rapor` Senaryo 88 (kayıt, tablo, kapalı, veri yok) ve 89 (yalnız açma, yalnız kapatma).
- **Sınır:** tablolar, veriler ve üç çıktı değişmez; yalnız giriş cümlesi.
## v2.442 — Kayıt kökeni bölümü (TAMAMLANDI)
- **Ad:** `origin` başlığı → “KAYIT KÖKENİ VE TESLİM BİLGİLERİ”; tutanak başlığıyla çakışma bitti.
- **Boş hâl:** kayıt yoksa giriş ve dosya zamanı notu basılmaz; `noMaterials` yazar.
- **Kanıt:** `rapor` Senaryo 87 (başlık, tablo, dosya zamanı, kapalı hâl, veri yok); `birim` numaralı başlık; `sema`, `tasarim`, `surum` yeşil.
- **Sınır:** tablo sütunları/verileri ve üç çıktı değişmez; yalnız başlık ve boş hâl.
## v2.441 — Yöntem bölümü (TAMAMLANDI)
- **Paragraf:** UDF `narrativeLines` → `narrativeParagraphs` (HTML/DOCX ile aynı bölme).
- **Kanıt:** `rapor` Senaryo 86 (üç çıktıda paragraf sayısı, kapalı hâl, varsayılan metin).
- **Sınır:** metin, başlık ve numara değişmez; yalnız UDF paragraf yapısı.
## v2.440 — Maddi unsurlar bölümü (TAMAMLANDI)
- **Tekrar:** `materialSummaryLines` zarf açma satırını üretmez; `examinedItemsParts` yalnız bölüm çiziliyorsa atıf ekler.
- **Boş hâl:** ağaç yoksa giriş cümlesi basılmaz; `materialTreeEmpty` yazar.
- **Atıf:** dosya envanteri kapalıysa `inventoryPointer` yazılmaz.
- **Kanıt:** `rapor` Senaryo 70/85; `birim` maddi unsurlar özeti; `sema`, `tasarim`, `surum` yeşil.
- **Sınır:** ağaçtaki fizikî materyal/dijital ortam satırları ve üç çıktı değişmez.
- **Belge:** DEVIR_NOTU kanonik tablo başlıkları şema ile eşit; surum-testi denetler.
## v2.439 — Sorular bölümü (TAMAMLANDI)
- **Cümle:** soru yoksa merci türüne göre: Mahkemece / Cumhuriyet Başsavcılığınca / İcra Müdürlüğünce / Kurumca.
- **Tek kaynak:** `questionsFallbackText` → `questionSource`.
- **Nöbetçi:** `rapor` Senaryo 84, `birim [10]`, `sema`, `tasarim`, `surum` yeşil.
## v2.438 — Görevlendirme bölümü (TAMAMLANDI)
- **Sıra:** görevlendirme → teknik inceleme konusu → kapsam ve sınırlar (başlıkla aynı).
- **Ad:** “İnceleme konusu” → “Teknik inceleme konusu”; KÜNYE ile karışma biter.
- **Nöbetçi:** `rapor` Senaryo 83, `birim` görevlendirme parçaları, `sema`, `tasarim`, `surum` yeşil.
## v2.437 — Bölüm listesi tek kaynak (TAMAMLANDI)
- **Ad:** iskelet listesi = sayfa başlığı; statik kısa ad listesi kaldırıldı.
- **Kurum:** `kurum` profilinde liste “Talep, incelemenin konusu ve sınırları”.
- **Yerleşim:** iskelet sütunu `minmax(232px, 300px)`; uzun başlık sarar.
- **Nöbetçi:** `birim [127b]` (27 bölüm + kurum + özel başlık), `rapor`, `sema`, `tasarim`, `surum` yeşil.
## v2.436 — Anahtar göçü (TAMAMLANDI)
- **Adlar:** s1…s6 → assignment/questions/examinedItems/method/findings/conclusion; kapak→cover, toc→contents.
- **Göç:** sıra/görünürlük/başlık/arşiv/profil korunur; eski anahtar alias ile okunur.
- **Nöbetçi:** `sema` (581, göç testi), `birim` (3063), `rapor`, `tasarim`, `surum` yeşil.
## v2.435 — Sıra tek kaynak (TAMAMLANDI)
- **Sıra:** kapak → İÇİNDEKİLER → KÜNYE → GÖREVLENDİRME… (şema + gövde aynı).
- **Test:** başlık kaynağı eşitliği (13 tablo) + sıra testleri.
- **Hedef:** `packagingRecord`, `s5`, `legalBasis` “veriye git”.
- **Nöbetçi:** `birim` (3063), `sema` (571), `rapor`, `tasarim`, `surum` yeşil.
## v2.434 — İsteğe bağlı içindekiler (TAMAMLANDI)
- **Bölüm:** `toc` — numarasız, kendi sayfası, varsayılan kapalı.
- **İçerik:** gövde sırasıyla numaralı başlıklar; kendini/kapağı listelemez; sayfa no yok.
- **Sayfa:** içindekilerden sonra kırılır; gövde numaraları kaymaz.
- **Nöbetçi:** `rapor` (82), `birim` (3048), `sema` (571), `tasarim`, `surum` yeşil.
## v2.433 — İsteğe bağlı kapak (TAMAMLANDI)
- **Bölüm:** `kapak` — numarasız, kendi sayfası, varsayılan kapalı.
- **İçerik:** merci, belge adı, dosya/ref no, rapor no, konu, ilgi, tarihler, bilirkişi.
- **Sayfa:** kapaktan sonra kırılır; gövde numaraları kaymaz.
- **Nöbetçi:** `rapor` (81), `birim` (3048), `sema` (571), `tasarim`, `surum` yeşil.
## v2.432 — Kurum profili (TAMAMLANDI)
- **Tür:** `kurum` — TEKNİK İNCELEME RAPORU · Kurum/Kuruluş · REFERANS NO · TALEP EDEN/İLGİLİ.
- **Metin:** “Talep: …” cümlesi, “TALEP, İNCELEMENİN KONUSU VE SINIRLARI” başlığı.
- **Üst yazı:** `republic:false` → T.C. yok (üç çıktı).
- **Nöbetçi:** `rapor` (80), `birim` (3046), `sema` (571), `tasarim`, `surum` yeşil.
## v2.431 — Künye ayrı bölüm (TAMAMLANDI)
- **Bölüm:** `identity` / KÜNYE; gövde sırasının başında, varsayılan açık, numara 1.
- **İçerik:** merci, dosya no, rapor no, konu, tarih, taraflar+vekiller, inceleme tarihi.
- **S1:** kimlik tablosu ve uyarı çıktı; merci adı cümlede tekrar etmez.
- **Kapatma:** künye kapalıysa rapor öncesi kontrol uyarır; numara kaymaz/boşluk olmaz.
- **Nöbetçi:** `rapor` (79), `birim` (3046), `sema` (570), `tasarim`, `surum` yeşil.
## v2.430 — Künyede eksik alan raporun içinde görünür (TAMAMLANDI)
- **Satır:** `identityMissingNote` + tür-farkında alan adları (Mahkeme / DOSYA NO…).
- **Kural:** boş alan tabloya yazılmaz; eksiklik tek satırda söylenir.
- **Nöbetçi:** `rapor` (78), `birim` (3042), `sema` (570), `tasarim`, `surum` yeşil.
## v2.429 — Bağlanmamış konuşmacı etiketi artık görünür (TAMAMLANDI)
- **Metin:** `unlinkedSpeakerNote` + etiket listesi; “etiket girilmemiştir” çelişkisi kalktı.
- **Tablo:** atanmamış bölümler etikete göre gruplanır; S1 bölüm/süre ile görünür.
- **Nöbetçi:** `rapor` (77), `birim` (3042), `sema` (570), `tasarim`, `surum` yeşil.
## v2.428 — Cevapsız soru gerekçesiyle yazılır (TAMAMLANDI)
- **Alan:** `question.noAnswerReason` + panelde “Cevap girilmediyse gerekçe”.
- **Rapor:** “Cevap girilmemiştir.” + gerekçe; “henüz” yok; gerekçe yoksa dürüst metin.
- **Uyarı:** rapor öncesi kontrolde cevapsız soru sayısı.
- **Nöbetçi:** `rapor` (76), `birim` (3042), `sema` (570), `tasarim`, `surum` yeşil.
## v2.427 — Kayıt başlığı üç çıktıda aynı; bozuk dosya açıkça yazar (TAMAMLANDI)
- **Tek kaynak:** `recordMetaText(m)`; HTML/DOCX/UDF aynı ayırıcıyı kullanır.
- **0 bayt:** `emptyRecordNote`; genel “henüz deşifre” cümlesi basılmaz.
- **Nöbetçi:** `rapor` (75), `birim` (3042), `sema` (570), `tasarim`, `surum` yeşil.
## v2.426 — Teslim/iade tutanağı kendi içinde tutarlı (TAMAMLANDI)
- **İade özeti:** `physicalReturnComplete()` false ise “İade edildi” yazılmaz; “İade kısmen kayıtlı…” basılır.
- **Tek uyarı:** eksik materyal uyarısı yalnız iade tablosunun “Uyarı” satırında.
- **Boş bölüm:** fizikî kayıt yoksa `handoverRecord` çizilmez; neden iskelette yazar. Ayrı tutanak belgesi etkilenmez.
- **Nöbetçi:** `rapor` (46 + 46b), `birim` (3041), `sema` (570), `tasarim`, `surum` yeşil.
## v2.425 — Dosya akışı görsel zaman çizgisi (TAMAMLANDI)
- **Görsel:** dikey çizgi, ilerleme çubuğu, “N/8 tamam”; yeşil tik / mavi sıradaki / altın engel.
- **Erişilebilirlik:** `role=progressbar`, `aria-valuenow`, `aria-current="step"`.
- **Sınır:** panel yazdırılmaz, rapora girmez; renkler token.
- **Nöbetçi:** `tasarim` akış görsellerini denetler; `birim` (3039), `sema` (570), `rapor`/`surum` yeşil.
## v2.424 — Dosya akışı rehberi ve hazırlık uyarıları (TAMAMLANDI)
- **8 adım:** künye → fizikî dosya → açma/sayım → edinim → çözümleme/kontrol → rapor → üst yazı/teslim → arşiv.
- **Durumlar veriden:** teslim/materyal/ortam/bölüm/engel sayıları; adıma tıklayınca ilgili ekran.
- **Uyarılar:** teknik ortam boş, 0 bayt kayıt, UYAP alındısı yok.
- **Sınır:** panel rapora girmez; arşiv kendiliğinden yapılmaz.
- **Nöbetçi:** `birim` (3039), `sema` (570), `rapor`, `tasarim`, `surum`.
## v2.423 — Açma/kapatma tutanağı ve materyal bağı (TAMAMLANDI)
- **Yeni bölüm:** zarf/ambalaj açma, kapatma/yeniden mühürleme; veri yoksa çizilmez.
- **Veri:** kök ve materyal düzeyinde kapatma alanları; materyale `diskId` bağı.
- **Rapor:** “İLGİLİ KAYIT” gerçek KAYIT kodlarını gösterir; maddi unsurlar özetinde bağ görünür.
- **Kronoloji:** açma/kapatma olayları eklendi.
- **Nöbetçi:** `birim` (3029), `sema` (570), `rapor`, `tasarim`, `surum`.
## v2.422 — Rapor künyesi ve delil zinciri görünür (TAMAMLANDI)
- **Künye:** raporun ilk bölümünde mahkeme, dosya no, taraflar/vekiller.
- **Kronoloji:** teslim → açma → edinim → çözümleme → rapor → iade → UYAP; eksik zaman “—”.
- **Onay özeti:** bulgular girişinde onaylı/anlaşılmadı/belirsiz/yeniden dinle/kontrol bekleyen sayıları.
- **Edinme:** write-blocker ve salt-okunur bilgisi YÖNTEM hücresinde.
- **Nöbetçi:** `birim` (3023), `sema` (570), `rapor`, `tasarim`, `surum`.

## v2.421 — Uçtan uca denetim düzeltmeleri (TAMAMLANDI)
- **Tümünü aç:** bölümleri belge eklerinden çıkarır, gömülü bilgileri rapora katar; çift üretim yok.
- **Üst yazı:** tek başına indirilirken EK-2… varsa onay ister; “Tüm belgeler” önerilir.
- **Envanter ağacı:** video konteynerleri de KAYIT-01… takma adıyla.
- **Etiket:** “TESLİM DURUMU” → “FİZİKÎ DURUM”.
- **Sınırlılık:** 0 bayt dosya ve rapora dahil edilmeyen gömülü bilgi açıkça yazar.
- **Nöbetçi:** `birim` (3011), `sema` (570), `rapor`, `tasarim`, `surum`.

## v2.420 — Maddi unsurlar özetler, dosya ağacı envanterde (TAMAMLANDI)
- **Maddi unsurlar (s3):** fizikî dosya, materyal kalemleri, dijital ortam + dosya sayısı; tam ağaç yok.
- **Dosya teknik envanteri:** tüm dosyalar (ses + ses dışı) dizin ağacı + boyut; teknik tablo ses dosyaları için.
- **Gizlilik:** ağaçtaki ses dosyaları takma adla (KAYIT-01…).
- **Sınır:** 80 satırda kesilirse “tam liste delil paketindedir”; paket dışı yüklemede “dizin ağacı yok”.
- **Nöbetçi:** `birim` (2999), `sema` (570), `rapor`, `tasarim`, `surum`.
## v2.419 — Delil edinme bilgisi görünür, tekrarlar kalktı (TAMAMLANDI)

- **Kalıcı panel:** Kayıt bilgileri → “Delil edinme (paket beyanı)”; ortam, kopya türü, araç, operatör, alınma, paket doğrulaması, paket/dosya yolu, dosya zamanları.
- **Tekrar:** paket ortam etiketi artık yalnız etiket; model/seri yalnız edinme tablosunda.
- **Adlandırma:** “CİHAZ” → “DELİL ORTAMI”; “DOĞRULAMA” → “PAKET DOĞRULAMASI”; kökende “KAYIT CİHAZI/TARİHİ (beyan)”.
- **Dosya zamanları:** raporda ayrı tablo; sütunlar “Rapor alanları”ndan kapatılabilir; kayıt zamanı değildir.
- **Sınır:** cihaz bilgisi beyandır; kanıt/deşifre/onay değişmez.
- **Nöbetçi:** `birim` (2995), `sema` (570), `rapor`, `tasarim`, `surum`.

## v2.418 — Gömülü dosya bilgileri okunuyor ve görünüyor (TAMAMLANDI)

- **Okuyucu:** WAV kuyruk (`LIST-INFO`/`bext`), streaming/RF64 WAV, ID3v2.2 ve ID3v2.3 tarih alanları; konteyner bayt imzasından tanınır.
- **Sürüm:** `embedded.reader` (`EMBEDDED_READER = 2`); eski boş okumalar açılışta/çözümlemede bir kez yenilenir ve günlüğe yazılır.
- **Arayüz:** “Okunmadı” / “Okundu, dosyada yok” / “okundu …” ayrımı.
- **Rapor:** gömülü bölüm varsayılan açık; 6 sütun (kayıt · kayıt · kodlama · sürüm · yazılım · kaynak); `encodingAt`/`releaseAt` görünür.
- **Tarih:** RIFF `2024:05:01` doğru çözülür (`metaDateMs`).
- **Sınır:** etiket beyandır; kullanıcı beyanına otomatik yazılmaz; kanıt/deşifre/onay değişmez.
- **Nöbetçi:** `birim` (2990), `sema` (570), `rapor`, `tasarim`, `surum`.

## v2.417 — Çözümleme sonrası otomatik hazırlık (TAMAMLANDI)

- **Otomatik ölçüm:** seviye/kırpılma, gürültü/SNR, bölüm sessizliği, konuşmacı varsa perde; tek decode; işlem günlüğü.
- **Gömülü bilgiler:** otomatik dahil et anahtarı + rapor hazırlığında tek tık.
- **Anonim konuşmacı ön-ataması:** varsayılan kapalı; ~97 MB model; yalnız boş bölümler.
- **Geçersizleştirme:** zaman değişince sessizlik/perde, konuşmacı değişince perde sıfırlanır.
- **Sınır:** spektrogram beyanı, onay ve uzman metinleri otomatikleşmez.
- **Nöbetçi:** `birim`, `tasarim`, `surum`.

## v2.416 — Doğrulama özeti (TAMAMLANDI)

- **Yer:** Rapor → Kontrol sekmesinde, “Rapor hazırlığı” kartının üstünde.
- **İçerik:** bölüm durumu, metin değişikliği, en çok değişen 5 bölüm, tutarlılık (terim/konuşmacı kodu/zaman/kapsam).
- **Tıklama:** en çok değişen bölüm → ilgili bölüme gider.
- **Sınır:** rapora girmez; değerlendirme notu değildir. İlk metin yoksa karşılaştırma yapılamaz.
- **Veri:** yeni kalıcı alan yok; anlık karşılaştırma.
- **Nöbetçi:** `birim`, `tasarim`, `surum`.

## v2.415 — Kelime hata oranı (WER) kaldırıldı (TAMAMLANDI)

- **Rapor:** WER bölümü, tablosu ve sütunları kaldırıldı; **24 → 23 bölüm**, gövde **23 → 22**, arşiv **11 → 10**.
- **Arayüz:** WER referans paneli ve ölçüm çipi kaldırıldı; ölçüm çipleri **5 → 4**, rapor alanları **14 → 13** tablo.
- **Taslak:** sınırlılık/sonuç taslağındaki WER cümlesi kaldırıldı.
- **Korunan:** `asrText`, `transcribedWithModel`, `transcribedAt`; `expectedText`/`referenceSegments` eski veri olarak saklanır.
- **Nöbetçi:** `surum-testi` WER bölümü/tablo/metin/fonksiyon adlarını denetler; `birim`, `sema`, `rapor`, `tasarim` yeşil.

## v2.414 — Temizlik, belge tazeliği ve ölü metin (TAMAMLANDI)

- **Ölü metin:** v2.411–v2.413'te kaldırılan bölümlerin **28 `REPORT_TEXT` anahtarı** ve kaldırılan ASR tablosunun ölü `reportAsrRows` üreteci silindi; `surum-testi` geri gelmelerini engeller.
- **Metin envanteri:** dolaylı erişim (`defaultTextFor`, alias haritaları) sayılır; 10 aktif metnin yanlış “Kullanılmıyor” damgası kalktı. Kaynakta olmayan grup anahtarı testi kırar.
- **Ayar etiketleri:** “Ek · dayanaklar” → “Rapor · hukuki ve yöntemsel dayanaklar”; “Ek · son kontrol listesi” → “Belgeler / Teslim · kontrol listesi”.
- **Demo:** 36 → 24 bölüm; kaldırılmış anahtarlar ve ölü `report.fields` temizlendi; ses baytları korundu.
- **Sürüm notları:** `VERSION_NOTICES` 320 → 41 (son 40 + kritik v2.87); eskiler `docs/ARSIV/SURUM_NOTLARI_ARSIV.md` içinde. `app.js` ~147 KB küçüldü.
- **Düzen:** 7 tarihsel plan `docs/ARSIV/` altına taşındı; `docs/ARSIV/OKUBENI.md` eklendi.
- **Belgeler:** README, OZELLIKLER, DELIL_EDINME, BILINEN_SORUNLAR ve AGENTS güncel duruma eşlendi.
- **Nöbetçi:** `birim`, `sema`, `rapor`, `surum`, `tasarim` yeşil.

## v2.413 — Sekiz tekrar bölüm kaldırıldı (TAMAMLANDI)

- **Kaldırıldı:** `reviewSummary`, `qualityControl`, `finalChecklist`, `scopeNote`, `privacy`, `enhancement`, `transcriptionMethod`, `terms`.
- **Sonuç:** rapor **32 → 24 bölüm**; gövde sırası 23 + imza.
- **Temizlik:** `reviewSummaryRows`, `reportQcRows`, `renderReportQc`, kalite ayar paneli ve `transcription` sütun tablosu kaldırıldı.
- **Korundu:** teslim kontrolü Belgeler/Teslim penceresinde; imza bloğu ve tablo sütunları ayarı.
- **Nöbetçi:** `birim`, `sema`, `rapor`, `tasarim`.

## v2.412 — Ön bilgi bölümleri kaldırıldı (TAMAMLANDI)

- **Kaldırıldı:** rapor künyesi, raporun kısa özeti, içindekiler (`coverFields`, `summary`, `toc`).
- **Rapor 1. bölümle başlar:** görevlendirme, incelemenin konusu ve sınırları.
- **Bilgi korunur:** bilirkişi adı/unvanı/sicil/uzmanlık alanı ve tarafsızlık beyanı imza bloğunda; rapor no/tarih üst-alt bilgide.
- **Temizlik:** `REPORT_FIELD_DEFS` ve alan görünürlüğü, “Künye düzeni” seçeneği, ön bölüm üreticileri kaldırıldı.
- **Bölüm sayısı:** 35 → 32; imza bloğu varsayılan açık.
- **Nöbetçi:** `birim`, `sema`, `rapor`, `tasarim`.

## v2.411 — Rapor kapağı kaldırıldı (TAMAMLANDI)

- **Kaldırıldı:** T.C. · mahkeme · ADLİ VE KRİMİNALİSTİK İNCELEMELER · BİLİRKİŞİ RAPORU · 56.12 · not bloğu.
- **Korundu:** rapor künyesi (mahkeme, dosya no, taraflar, bilirkişi, sicil, uzmanlık, rapor no/tarih) ilk ön bölüm.
- **Üç çıktı:** HTML/DOCX/UDF kapak üreticileri kaldırıldı; `coverLines`/`coverLine`/`trDative`/`REPORT_FAMILY_LINE` temizlendi.
- **Sentetik uyarı:** künyenin başına taşındı (kaybolmaz).
- **Bölüm sayısı:** 36 → 35; minimal preset `coverFields` ile başlar.
- **Nöbetçi:** `birim [132]`, `rapor` Senaryo 1, `tasarim [2ee]/[2ep]`.

## v2.410 — Rapor sayfasının dört köşesi (TAMAMLANDI)

- **Kaldırıldı:** üst bilgide “Dosya No”, alt bilgide “56.12 – uzmanlık alanı”. Bilgiler kapak/künyede korunur.
- **Dört köşe:** sol üst `BİLİRKİŞİ RAPORU` · sağ üst `RAPOR NO` · sol alt `RAPOR TARİHİ` · sağ alt `Sayfa N / M`.
- **Tek kaynak:** `reportChrome(c)`; `@page` margin box, DOCX `header1.xml`/`footer1.xml` ve ekran şeridi aynı değeri okur.
- **Boş alan:** rapor no/tarih yoksa köşe boş kalır; “—” uydurulmaz. Ek/tutanak belgelerinde kapak başlığı basılmaz.
- **Üst yazı:** kendi standardı değişmedi (Dosya No / ÜST YAZI / uzmanlık / sayfa).
- **Nöbetçi:** `birim [201]`, `rapor` Senaryo 64, `tasarim [2ep]`.

## v2.409 — Rapor içi ek katmanı kaldırıldı (TAMAMLANDI)

- **Tek gövde:** `REPORT_ANNEX_DEFS`, `annexPlacement`, `layout.annexes/annexOrder/annexMeta` ve `reportAnnex*` üreticileri kaldırıldı; rapor yalnız gövde listesini basar.
- **Göç:** eke taşınmış bölüm gövdeye açılır (arşiv/üst yazı sahibi hariç); özel ek metni `lx-*` serbest bloğuna taşınır; idempotent.
- **Üç çıktı:** HTML/DOCX/UDF aynı gövdeyi basar; “Rapor eki N.” ve EKLER sarmalayıcısı yok.
- **Nöbetçi:** `surum-testi` kaldırılan adları/sabitleri, `sema-testi` göç kurallarını, `rapor-tutarlilik-testi` Senaryo 20b üç çıktıyı denetler.
- **Sıradaki iş:** v2.410 yeni konu seçimi.

## v2.408 — Yardım ekranı ve belge tazeliği (TAMAMLANDI)

- **Yardım içeriği modüle taşındı:** `assets/help-content.js`; `index.html` 220 KB → 66 KB.
- **207 “Son değişiklikler” bölümü** `docs/ARSIV/YARDIM_GECMISI.md` dosyasına taşındı; yardımda sürüm etiketi kalmadı.
- **Güncel konular korundu/eklendi:** Rapor no ve belge kimliği, Dosya görünümü, `[duyulmuyor]` / `[anlaşılmaz]`.
- **Nöbetçi:** `surum-testi` yardımda tarihçe/sürüm etiketi/boyut ararsa kalır.
- **Belge tazeliği:** `CSS_BORCU.md` güncel ölçüm ve eşiklerle hizalandı; `AGENTS.md` `scrollIntoView` istisnaları ve `app.js` tarifi düzeltildi.
- **Sıradaki iş:** v2.409 rapor eki (annex) katmanı kararı.

## v2.407 — Ölü kod, ölü metin ve belge tazeliği (TAMAMLANDI)

- **Görünür davranış değişmedi.** Yalnız kullanılmayan kod/metin ve eskimiş belge satırları temizlendi.
- **16 ölü fonksiyon silindi:** 10 tamamen ölü (`reportTypeLabel`, `moveReportAnnex`, `moveReportAnnexTo`, `toggleAnnexPlacement`, `applyPresentationPlacement`, `applyDefaultReportLayout`, `renderReportAnnexEditor`, `reportChecklistRows`, `limitsMeasuredText`, `letterSideTabPref`) + 6 yalnız testte yaşayan (`addReportAnnex`, `removeReportAnnex`, `patchReportAnnexMeta`, `moveSectionIntoAnnex`, `unplaceAndReorder`, `expertFieldShort`). Testler **canlı karşılıklara** taşındı (v2.353 dersi).
- **18 ölü `REPORT_TEXT` anahtarı silindi** (`subtitle`, `readingHeading`, `defaultQuestions`, `toplineField`, `codecFallback`, `defaultEvaluation`, `spectrogramLabel`, `werHeading`, `werNoRows`, `levelHeading`, `originHeading`, `acqHeading`, `embeddedHeading`, `mediumTypes`, `reviewSummaryHeading`, `checklistTitle`, `checklistHeaders`, `segmentHeaders`). Başlık metinleri tek kaynaktan (`REPORT_SECTION_DEFS`) okunur; testler `SEC_TITLE` kullanır.
- **Belge tazeliği:** `GELECEK_PLANI` güncel sürümü gösterir; `SIRADAKI_PLAN` içindeki eski “v2.394 canlıda” çelişkisi kaldırıldı.
- **Nöbetçi:** `surum-testi` [13] ölü isimleri, [14] belge sürüm tazeliğini denetler.
- **Ertelendi:** rapor eki (annex) katmanının kaldırılması/göçü **v2.408** kararına bırakıldı (davranış ve eski dosya verisi etkilenmesin).

## v2.406 — Gizlilik ve çıktı kimliği (TAMAMLANDI)

- **KAYIT-01 takma adı:** raporda (HTML/DOCX/UDF) özgün dosya adı yerine
  `KAYIT-01`, `KAYIT-02`… kullanılır; **varsayılan**. `case.report.anonRecords`
  ile kapatılabilir (Biçim → “Raporda kayıt adları”). Tek kaynak
  `reportRecordName`; s5 başlıkları, envanter, köken, gömülü, ASR, bütünlük,
  seviye, WER, konuşmacı tabloları, okuma metni, soru dayanağı ve fizikî
  materyal ilişkisi aynı kuralı kullanır.
- **Eşleme pakette:** `manifest.json` içinde `alias ↔ özgün ad` (+ SHA-256);
  raporda özgün ad geçmez.
- **PDF başlığı nötr:** `document.title` rapor/üst yazı görünümünde
  “Bilirkişi Raporu – Dosya No: …” / “Üst Yazı – Dosya No: …” olur; ürün adı
  PDF metadata’sına düşmez.
- **Ürün kimliği temizliği:** `belgeler.json` `appVersion` kaldırıldı →
  `manifestVersion: 2`; `.akis` manifesti `manifestVersion: 1`.
- **ASCII dosya adı:** `safeName` Türkçe harfleri ASCII’ye çevirir.
- Test: `birim [200]`, `rapor` Senaryo 74, `tasarim [2dk]`.

## v2.405 — Belgeler merkezi ve teslim (TAMAMLANDI)

- **Belgeler / Teslim penceresi** (Rapor → ⋯ Diğer): belge seti seçimi (üst yazı +
  ekler) → ZIP; **UYAP alındısı** alanları; **imzalı UDF** dosyası + cihazda
  hesaplanan **SHA-256**; **teslim kontrolü** tablosu.
- **UYAP alındısı** (`case.uyapReceipt`), **imzalı UDF** (`case.signedUdf`),
  **belge paketi kaydı** (`case.deliveryRecord`) şemada; normalize/birleştirme/
  önizleme taşır. Alındı ve imzalı özet **dosya verisidir** (`isEmptyCase`).
- **Son kontrol listesi:** durum **✓ Tamam · ✗ Eksik · i Bilgi** + sözcük;
  “otomatik denetim” ifadesi kaldırıldı; UYAP alındısı, imzalı UDF, belge paketi
  satırları eklendi. Üç çıktı aynı.
- **`.akis` bütünlük manifesti:** `manifest.json` (`akis.package.v1`; sürüm, tür,
  kapsam, dosya no/mahkeme, ses SHA-256 özetleri, bölüm sayısı) +
  `MANIFEST.sha256`. Not defteri metni manifeste girmez.
- **Belge ZIP seçimi:** `buildDocumentsZip({include})`; eski çağrı tüm belgeleri
  almaya devam eder. ZIP üretilince `deliveryRecord` güncellenir.
- Test: `birim [199]`, `rapor` Senaryo 73, `tasarim [2dj]`; `surum` kimlikleri.

## v2.404 — Otomatik anlatım taslakları (TAMAMLANDI)

- **Tek kaynak ölçüm özeti:** `narrativeFacts(c)` — materyal/bölüm, kontrol
  dağılımı, konuşmacı kodları, seviye/kırpılma, sessizlik, WER, ses tutarlılığı,
  gömülü metadata, kapsam, 45 sn üstü, zaman sorunları. Yalnız kayıtlı/ölçülmüş.
- **Taslaklar:** `summaryDraftText` · `methodDraftText` · `limitationsDraftText` ·
  `conclusionDraftText`. **Kendiliğinden rapora girmez**; bölüm düzenleyicide
  **“Taslak oluştur”** açık tıklamasıyla alana yazılır; dolu alanda onay istenir.
- **Yöntem üç paragraf:** yöntem · bilimsel dayanak · teknik dayanak
  (`DEFAULT_METHOD` yeniden yapılandırıldı; `narrativeParagraphs` üç çıktıda
  aynı paragrafları basar).
- **Sınırlılıklar ölçümlerden otomatik:** `limitsMeasuredLines`; ölçüm yoksa
  satır yok. Kullanıcı metni ayrıca durur; liste altında gösterilir.
- **Sonuç taslağı** yalnız ölçülen sayıları sıralar; **otomatik hukuki kanaat
  yok**. Varsayılan sonuç çerçevesi korunur.
- Test: `birim [198]`, `rapor` Senaryo 72, `tasarim [2dg]` (3 ek).

## v2.403 — Terminoloji, başlık ve dil birliği (TAMAMLANDI)

- **Tek terim: “Deşifre”.** `s5` → *KAYIT BAZINDA BULGULAR VE DEŞİFRE*; `notationKey`
  → *DEŞİFRE GÖSTERİM ANAHTARI*; terim/dil uyarı girişleri Deşifre der.
- **Süre `dk:sn`**, tablo başlığı **SÜRE (dk:sn)**; konuşmacı aralığı
  **İLK DUYULMA – SON DUYULMA**. Şema sütun adları, `speakerDurationHeaders` ve
  kayıt içi tablo aynı.
- **“Uzman eşleştirmesi” → “tarafımca yapılan eşleştirme”** (rapor); ekranda
  **elle eşleştirme**. Otomatik konuşmacı notu da yeni terimi kullanır.
- **Birinci kişi:** sonuç, yöntem dayanağı, konuşmacı/ölçüm girişleri ve QC
  metinlerinde “bilirkişi tarafından/kanaati” kaldırıldı → “tarafımca”.
  Kişisel veri metni tamamlandı (yetkili merci de paylaşmamalıdır).
- **Görevlendirme üç parça:** `assignmentSectionParts` → görevlendirme bilgisi ·
  kapsam ve sınırlar · inceleme konusu; boş alan **uydurma cümle üretmez**
  (`defaultScope` dürüst "girilmemiştir" cümlesi). Üç çıktı aynı.
- **Soru yoksa** tek cümle: “Görevlendirme yazısında bilirkişiye soru
  yöneltilmemiştir.” (merciye göre değişmez).
- **Hukuki/yöntemsel dayanak:** hukuki görüş içermediği yazılı; doğrulanmamış
  mevzuat/standart künyesi yok.
- **Ses düzeyi:** “tahmini” kaldırıldı → **ölçülen**; kalibre edilmiş dB SPL
  ölçümü olmadığı açıkça yazılır.
- **Ölçülen hata (düzeltildi):** `uid()` kısa kimliği bazen tire içeriyordu;
  rapor no **alfanümerik** olacak şekilde temizlendi (nadir flake kapandı).
- Test: `birim [197]`, `rapor` Senaryo 71.

## v2.402 — Fizikî materyal: zarf açma + maddi unsurlar ağacı (TAMAMLANDI)

- `physicalFile`: **`openedAt` · `openedBy` · `witness` · `openingNote`** (teslim/iade
  tarihlerinden AYRI) + materyal `capacity` (ör. 32 GB). `physicalFileActive` bu
  alanları da veri sayar.
- **Zarf açma ve materyal sayım tutanağı** (yeni `opening` türü; ayrı UDF/DOCX,
  `Tutanak_ZarfAcma_<no>`). Açma tablosu + materyal tablosu + **AÇAN/TANIK imza**.
  Yalnız girilen bilgi basılır (`—` boş alan, uydurma yok). Teslim/iade tutanakları
  korunur.
- Rapor **“Maddi unsurlar”** bölümü düz dosya listesi değil, **cihaz/ortam düzeyinde
  metin ağacı**: fizikî dosya özeti · materyal türü/etiket/seri/kapasite/mühür ·
  ilgili ses kaydı · edinilen dijital ortamın klasör/dosya ağacı (boyutlarla).
  Teknik envanter TABLOSUNDAN ayrıdır; 80 satır sınırında **kısaltma söylenir**.
- **Rapor alanları sütun seçimi ağaçta da geçerli** (kapalı seri no ağaçta yok).
- Dosya envanteri giriş cümlesi resmî dile çekildi.
- Test: `birim [196]` (33), `rapor` Senaryo 70, `tasarim [2dg]` (6 ek).

## v2.401 — Belge kimliği ve künye tutarlılığı (TAMAMLANDI)

- `case.report.no`: `R-<yıl>-<kısa kimlik>` (ör. `R-2026-A1B2C3`); ilk üretimde
  yazılır, her açılışta değişmez. Dosya numarasından ve 56.12 kodundan AYRIDIR.
- Kapakta **RAPOR TARİHİ'nin altında**; künyede `RAPOR NO` satırı.
- Dosya bilgileri → Bilirkişi künyesi → **Rapor no** (elle yazılan korunur;
  `noManual`). Elle yazılan rapor no dosyayı dolu sayar; otomatik türetilen saymaz.
- Sicil etiketi **tek kaynak**: `Bilirkişilik Sicil No` (künye, rapor imzası, üst yazı).
- Üç çıktı aynı: `rapor` Senaryo 69; birim [195].



## v2.394 — Çoklu bölüm eki (TAMAMLANDI)

- Üst yazı → Belge ekleri → **＋ Bölüm eki**: grup adı + aynı bölüm listesinden seçim.
- **Birden çok** bölüm eki (EK-2, EK-3…); **tek sahip** kuralı: bölüm ya raporda ya tek bir ekte.
- **Yeni dosyada varsayılan gruplar:** bölümler önerilen grup adlarıyla EK-2… olarak gelir; arşivli bölüm girmez. Mevcut dosyada **Varsayılan gruplar** düğmesi onayla uygular.
- **Grup önerisi tooltip'te:** rapor iskeleti başlığında ve ek düzenleyicide “Önerilen grup: …”.
- Yeni eke alınınca diğer ekten çıkar; ekten çıkarılınca başka ekte değilse rapora döner; ek silinince bölümler rapora döner.
- **Otomatik “Teknik Bilgiler” eki kaldırıldı**; eski EK-2 korunur, `×` ile kaldırılır.
- **EK-1 rapor adı** tek indirme ve ZIP'te `EK-01_Bilirkisi_Raporu_<no>_<tarih>`.
- Test: `birim [193]/[194]`, `tasarim [2eq]`.

## v2.395 — Kâğıttan ⚙: bölüm → ayar grubu (TAMAMLANDI)

- `REPORT_SECTION_SETTINGS` TEK KAYNAK; eşlemesi olan bölüm başlığında **⚙** düğmesi.
- Tıklama: sağ ayar çekmecesi açılır, **Alanlar** sekmesi + ilgili grup vurgulanır (`data-rcol-group` / `data-rfield-group`).
- Drawer `.drawer-body` mutlak kaydırılır (`scrollIntoView` YOK). ⚙ yalnız ekranda; yazdırmada gizli.

## v2.394 (tarihsel, geri alındı) — Alan görünümü: tablo · düz liste · yan yana

- `case.report.format.fieldLayout` (`side`/`table`/`list`); eski `coverFields` (simple/classic) eşlenir.
- Üç çıktı: HTML (`paper-kunye-list`), DOCX (`coverFieldsListXml`), UDF (tek satır "ETİKET: değer").
- Panel: **Biçim → Alan görünümü**. Boş alan satır üretmez; bilgi kaybı yok.

## v2.393 — Sütun genişliği tek model (TAMAMLANDI)

- `REPORT_COLUMN_WEIGHTS` + `reportColumnWidths(table, keys, total)`; göreli ağırlık.
- `reportTableColumns` açık genişlik yoksa modelden türetir (1000 ölçeği).
- HTML `<colgroup>` yüzde, DOCX twip (10206), UDF `columnSpans` (≈510). Elle yazılmış diziler kaldırıldı.

## v2.392 — "Rapor alanları"nda eksik 7 tablo (TAMAMLANDI)

- `physicalItems`, `custodyLog`, `notationKey`, `finalChecklist`, `embedded`, `integrity`, `transcription` tabloları sütunlarıyla eklendi.
- Blok tabloları `columns` alanıyla süzülür (`recordTableCols`); gömülü/ASR/bütünlük üç çıktıda `reportTableColumns` kullanır.

## v2.391 — Bilirkişi unvanı (TAMAMLANDI)

- `expert.title` (+ `expertTitle` düz eşleme); **boş = gösterimde “Bilirkişi”** (varsayılan gerçek unvanı maskelemez).
- Rapor imza bloğu **unvan** yazar; uzmanlık alanı künyede kalır; künyeye **BİLİRKİŞİ UNVANI** satırı.
- Üst yazı `signerTitle` boşsa dosyadaki unvan; alandan ezilebilir.
- Birleştirme unvanı taşır; üç çıktı aynı metni üretir.

## v2.390 — Arşive al düğmesi (TAMAMLANDI)

- Düğme `click` olayına bağlandı (v2.389'da yanlışlıkla `change` dinleyicisindeydi; düğme sessizce çalışmıyordu).
- Onay → arşive al → Arşiv (N) → Geri al akışı canlıda doğrulandı; veri silinmez.

## v2.389 — Bölüm arşivi (TAMAMLANDI)

- `case.report.archived` (bölüm → true); `normalizeReportArchived` + `reportSectionArchived`; v2.388 `excluded` göçü.
- `DEFAULT_ARCHIVED_SECTIONS` (20) + `defaultArchivedMap()`; **yeni dosya** arşivli başlar (mevcut dosyalar değişmez).
- Arşivli bölüm iskelet listesinden ÇIKAR; raporda/üç çıktıda/üst yazıda kullanılmaz; numara/TOC tüketmez.
- Arşiv paneli (`Arşiv (N)`): **Geri al** + **Çekirdek raporu kur** (20 arşiv · 16 açık); veri silinmez.
- Profil/birleştirme arşivi açamaz; revizyon arşivi taşır; üst yazı eklerinden arşivli bölüm çıkarılır.

## v2.388 — Hiç gösterme kilidi (TAMAMLANDI)

- `case.report.excluded` (bölüm → `true`); `normalizeReportExcluded` + `reportSectionExcluded` (schema).
- `normalizeCase` kilitli bölümü **kapalı** zorular; `reportSectionOn` / `reportBlockRenders` kilitte `false`.
- Profil uygulaması kilidi **açamaz**; revizyon snapshot'ı kilidi taşır ve geri yükler.
- İskelette `∅ hiç gösterme` rozeti + soluk satır; düzenleyicide kilit anahtarı; kutucuk kilidi kaldırır.
- Veri silinmez; kilit paketle taşınır, yenilemede korunur.

## v2.387 — Üst yazı yeniden yapımı (TAMAMLANDI)

- Üst yazı ekranı: **A4 kâğıt + sağ çekmece** (Bilgiler · Belge ekleri); sol 232 px form kaldırıldı.
- `LETTER_ANNEX_KINDS` = `report` · `sections` · `custom`; **`reportAnnex` kaldırıldı**; eski kayıtlar bölüm ekine göçer ve `normalizeCase` taşınan bölümü raporda kapatır.
- Bölüm eki seçimi **tüm gövde bölümleri** (sabit 10'lu liste kaldırıldı).
- Yazdırma: üst yazıya özel `@page` (A4, 15 mm, başlık/alt bilgi/sayfa no yok); yazdırmada satır içi A4 yüksekliği sıfırlanır (ikinci boş sayfa kapandı).
- Kâğıt yüksekliği A4 oranından; `#letterStatus` gerçek sayfa sayısını yazar.
- Dosya adları: `UstYazi_<no>_<tarih>`, `EK-01_…_<tarih>`.
- Ölü alanlar kaldırıldı; `isEmptyCase` üst yazı metnini sayar; çift indirme kaldırıldı (ZIP tek yol).

## v2.386 — Kurumsal belge tasarımı (TAMAMLANDI)

- `report.format.coverFields` (simple/classic) + `tableTheme` (neutral/classic); varsayılan sade + nötr.
- `coverFieldPlan` + `coverFieldsSimpleHtml/Xml/Udf`: iki sütunlu sade künye; uzun alanlar tam genişlik; bilgi kaybı yok.
- DOCX üst/alt bilgi: 2 sütun, 8.5/8 pt koyu gri, `BFC7CF` ince çizgi, `PAGE`/`NUMPAGES`, `pgNumType start=1`.
- HTML yazdırma: `@page` margin box'ları (`counter(page)`/`counter(pages)`); akış iskeleti gizli.
- DOCX/UDF tablo teması: nötr (açık başlık) / klasik (koyu mavi).
- Kapak: `MAHKEMESİNE` (kesme işaretsiz), `paper-court`/`paper-type` hiyerarşisi, kutusuz.
- Biçim paneli: **Künye düzeni** + **Tablo görünümü** seçimleri.
- Belge: `docs/BELGE_TASARIM_STANDARDI.md`.
- Testler: `birim [190]`, `sema` (format), `rapor` Senaryo 64, `tasarim [2ep]`; 2859 + 565 yeşil.

## v2.385 — Her kayıt yeni sayfada; deşifre tablosu satırları (TAMAMLANDI)

- DOCX `s5`: her kayıt başlığından önce `pageBreakPara` (`i > 0`); deşifre tablosu sayfa dibinde başlamaz.
- `xesc`: XML 1.0 dışı kontrol karakterleri (`\u0000-\u0008`, `\u000B`, `\u000C`, `\u000E-\u001F`, `\uFFFE`, `\uFFFF`) atılır.
- `docxDocument`: `document.xml` yazılmadan önce DOMParser ile doğrulanır; `parsererror` → çıktı üretilmez.
- UDF değişmedi (5 satır, 5 zorunlu sayfa sonu).
- Testler: `birim [189]`, `rapor` Senaryo 63, `tasarim [2en]`; 2838 + 556 yeşil.

## v2.384 — Belge akışı: boş sayfa, tablo notu, kısa durum (TAMAMLANDI)

- `REPORT_PAGE_BREAK_KEYS` = `['s5','s6']`: ilk dört kısa bölüm ve materyal tutanağı AKAR (zorunlu sayfa sonu yok).
- `wP(..., {keepLines:true})`: not/açıklama paragrafları sayfa arasında bölünmez.
- `wTable(..., {keepLast:true})`: tablo son satırı, ardından gelen notla aynı sayfada kalır (`w:keepNext`).
- `recordBlockXml(c, key, {noteAfter})`: envanter gibi dış notu olan bloklarda son satır nota bağlanır.
- `reviewTableText` + `ambiguousSegmentNotes`: kanıt tablosunda kısa durum; iki okuma tablo altı notta (`ambiguousNotePrefix`).
- Kanıt tablosu genişlikleri `[1200,900,1100,3100,1200,800]` (UDF `[62,46,56,200,62,50]`).
- Testler: `birim [188]`, `rapor` Senaryo 62, `tasarim [2em]`; 2831 + 556 yeşil.

## v2.383 — Okuma metni durumu, konuşmacı tablosu, sayfa düzeni (TAMAMLANDI)

- `readingStatusLabel` + `paragraphGroups` durum anahtarı: onaylı/anlaşılmadı/belirsiz/relisten/machine ayrı paragraf; başlıkta durum yazılır.
- `materialShortLabels` / `speakerReportRows` / `speakerDurationReportRows` / `speakerRecordLegend`: KAYIT ve BÖLÜM/NOT kısa “Kayıt N”; tam ad efsanede.
- DOCX konuşmacı tablosu genişlikleri `[650,1150,1100,1100,1250,1150,1250,2556]`; UDF `[35,58,55,58,56,56,66,126]`.
- İÇİNDEKİLER üç çıktıda yeni sayfadan başlar (`key === 'toc'` + frontCount/frontRendered/html).
- DOCX `keepNext`: bölüm girişleri ve kayıt başlığı/süre/“Konuşmacılar”/“Deşifre” etiketleri tabloyla kalır; HTML yazdırmada `p:first-of-type`/`p:has(+ table)`/`h4` `break-after: avoid`.
- `deliveryChecklistRows` “kalan gün” **rapor tarihine** göre (26.11 → 10.12 = 14).
- Testler: `birim [187]`, `rapor` Senaryo 61, `tasarim [2el]`; 2822 + 556 yeşil.

## v2.382 — Rapor içerik denetimi 2 (TAMAMLANDI)

- Konuşmacı rolleri rapor türüne göre (`speakerRoleText`): hukuk Davacı/Davalı; ceza Müşteki/Sanık.
- `questionBasisText`: anlaşılmadı → “kanıt olarak kullanılamaz”; belirsiz okuma → “Kontrol: Belirsiz okuma…”.
- `speakerDurationRows`: çok kayıtlı kişi her kayıt için AYRI satır (İLK–SON karışmaz).
- Konuşmacı notları tablo dışında (`speakerNotes`); KAYIT hücresi çok kayıtta “N kayıt”.
- DOCX konuşmacı tablosu son sütunu 2506/3506 twip (5,3 mm değil); envanter SHA sütunu 3406 twip.
- ZWSP 32 karakterde bir (SHA-256 iki satır); envanter başlıkları daha okunur.
- Sayfa kırılımı: yalnız s1–s6 + kayıt bloğu; kısa destek bölümleri akar (35 → 20 sayfa); boş sayfa yok.
- Özet tablosu `keepNext` ile bölünmez; yazdırmada `.cover-fields` `break-inside: avoid`.
- Demo verisi: q2 belirsiz, q3 anlaşılmadı, üst üste gözlemi işaretli; demo sırası yeni.
- Ölçüm: DOCX 20 sayfa (eski 35), boş sayfa 0; testler 2801 + 556 yeşil.

## v2.381 — Rapor içerik denetimi (TAMAMLANDI)

- Görünmez ZWSP satırı kaldırıldı (`paragraphLines` boş satırları atlar).
- Tarih/saatler `niceDateTime` ile `12.11.2026 10:20` biçiminde (ASR + işlem günlüğü).
- Konuşmacı notunda “uzman eşleştirmesi” tekrarı giderildi.
- Kapsam beyanı: ses biyometrisiyle kimlik/otomatik eşleştirme yapılmadığı; K eşleştirmesinin uzman kanaati olduğu yazılı.
- Kontrol listesi: “seçim bekleyen yok / belirsiz okuma seçildi” ve “her kayıtta en az bir bölüm var”.
- Envanter tablosu yalnız “Dosya teknik envanteri” bölümünde; maddi unsurlar bölümü dosya adlarını listeler.
- Aynı sayılar 17/18/25’te tekrarlanmaz; son kontrol listesinde SAYISAL KONTROL tablosu kaldırıldı.
- Teknik ortam boşsa tek satır; 22/23/24 bölümlerine kısa giriş; dizi pusulası satırı düzeltildi.
- Demo paketi yeni 36 bölüm sırasına ve yeni anahtarlara çekildi.
- Ölçüm: gerçek Chromium (örnek + demo) ZWSP 0 · ISO 0 · DOSYA ADI 1 · SAYISAL KONTROL 0 · JS 0.

## v2.380 — Rapor iskeleti sıfırdan: 36 düz bölüm (TAMAMLANDI)

- `REPORT_SECTION_DEFS` = 36 nötr anahtar; `annex` (EKLER) ve `s7` (EK listesi) KALDIRILDI.
- Eski ek içerikleri DÜZ BÖLÜM: `handoverRecord` · `fileInventory` · `custodyLog` · `notationKey` · `finalChecklist` · `legalBasis`.
- Göç: `asr→transcriptionMethod`, `enhance→enhancement`, `reading→readingText`, `embedded→embeddedInfo`, `qc→qualityControl`, `ek1…ek6→kayıt bölümleri`; `annex` açıksa 6 kayıt bölümü açılır.
- `annexPlacement`, grup ekleri (`ek7…ek10`), `reportAnnex*` yolu ve "Varsayılan düzen" düğmesi kaldırıldı.
- Üç çıktı (HTML/DOCX/UDF) tek döngüde; "EKLER" sarmalayıcısı ve "Rapor eki N." yok.
- Ölçüm (gerçek Chromium): iskelet **36 satır**, yeni dosya **0 açık**, "Tümünü aç" **36**, EK metni **0**, JS **0**, 600 px taşma **0**. Testler **2787 + 556** yeşil.

## v2.379 — Liste ve panelde "EK" kaldırıldı (TAMAMLANDI)

- İskelet: 'annex' (EKLER) ve 's7' (EK listesi) satırları gizlendi → 30 içerik bölümü düz liste.
- Sağ çekmece: 'Ekler' sekmesi + paneli kaldırıldı (REPORT_SIDE_TABS = check/fields/format/revision).
- Rapor çıktısı DEĞİŞMEDİ; EKLER yalnız eski dosyada açık kaldıysa görünür.
- Ölçüm: 30 satır, annex/s7 yok, listede EK yok, 4 sekme, JS 0. Test: tasarim güncellendi (4 sekme).

## v2.378 — İskelet dümdüz tek liste (TAMAMLANDI)

- `renderReportSections`: grup başlıkları (`rsec-group`/`rsec-title`) KALDIRILDI → tek düz liste
  (`front + body + addBlock + sig`). "Ekler" başlık listesi (annexRows) ve "EK-N/EK'te" rozeti
  KALDIRILDI. Eke taşıma iskelette yok (çıktı EKLER aynen durur).
- Ölçüm: grup başlığı 0, EK listesi 0, 32 düz satır, 0 açık, "EK-N" yok, JS 0.
- Test: `tasarim [2ej]` (flat), `birim [184]` (yeni dosya kapalı).

## v2.377 — Tek düz liste + yeni dosya kapalı (TAMAMLANDI)

- İskelet tek düz liste: gövde döngüsü tüm `layout.order`'ı basar; eke taşınan "EK-N" çipiyle
  görünür. İç içe çocuk (`annexChildRow`), `groupSecs`/`standalonePlaced` KALDIRILDI
  (sıralama-kaybolma hatasının kökü).
- `freshCase` → `sections` tümü false (yeni dosya boş). Mevcut dosyalar korunur (normalize).
- Ölçüm: yeni dosya 0 açık/boş; demo+default 32 satır, 0 child; ek ↑↓ satır/metin sabit; JS 0.
- Test: `birim [184]`, `tasarim [2ej]` güncellendi.

## v2.376 — Taşınan bölüm/ek görünür (TAMAMLANDI)

- Taşıma sonrası iskelet ilgili satıra kayar + satır kısa parlar (`flashSkeletonRow`,
  `flashAnnexRow`). `moveSectionIntoAnnex`, `toggleAnnexPlacement`, `moveReportAnnex`,
  `moveReportAnnexTo` bunları çağırır.
- Amaç: "eke atadım kayboldu" izlenimini gidermek (içerik korunuyordu; satır listenin
  altında kalıyordu). CSS `.rsec-flash` (keyframes; `!important` yok).
- Ölçüm: s5→EKLER görünür+parladı; ek sırala parladı; JS 0. Test: `tasarim [2ek]`.

## v2.375 — Sade iskelet: tıkla=seç, Düzenle=çekmece (TAMAMLANDI)

- **Seçim ≠ çekmece:** `reportEditKey` (seçim) + yeni `reportEditorOpen` (çekmece). Satıra
  tıklama `selectReportSection` (seç+kaydır, çekmece YOK); çekmece `setReportEditSection` (Düzenle).
- Satırdaki **EK/G/✎ kaldırıldı**; her satırda tek **“Düzenle”** (`data-report-edit`). Serbest blok
  satır içi ✎/× korunur.
- Çekmeceye **başlık düzenle** (`data-rse-title`) + **“EKLER'e taşı / Gövdeye al”** (`data-rse-place`)
  eklendi (satırdan kalkan işlevlerin yeni yeri).
- **Karartma yumuşatıldı:** `#reportDrawerBackdrop` 0.45 → **0.10**.
- Ölçüm: placeBtns 0, satır tıkla çekmece kapalı+seçili, Düzenle açık (başlık+place), JS 0.
- Test: `tasarim [2eg]` güncellendi (yedek yol çekmecede).

## v2.374 — İskelet: eke taşınan bölüm tek konumda (TAMAMLANDI)

- **Tek konum:** eke taşınan bölüm gövde listesinden çıkar, **ekinin ALTINDA** çocuk satır
  (EK-N.M) olur. `renderReportSections` gövde döngüsü `annexPlacementOf` olanı atlar;
  `annexChildRow` çocuk satır üretir; grup çocukları + tek başına taşınanlar listelenir.
- Çocuk satır: aç/kapa + ✎ + **G** (gövdeye al) + sürüklenebilir (gövde/başka ek).
- Ölçüm (demo + Öneri A): origin gövdede YOK, EK-7.1 olarak VAR; çocuk→gövde sürükle
  geri döndü; JS 0.
- Test: `tasarim [2ej]` (4).

## v2.373 — Sol iskelet daraltma (TAMAMLANDI)

- İskelet başlığında **‹ / ›** düğmesi (`#reportSkeletonToggle`); ≥901 px'te sol sütun
  **232 → 48 px** ince raya iner, kâğıt ortalanır. Tercih `akis.reportSkeletonCollapsed`
  (tarayıcı; dosyaya yazılmaz).
- `applyReportSkeletonCollapsed()` + `toggleReportSkeletonCollapsed()`; setReportDoc/
  renderReport'ta uygulanır. ≤900 px'te "Bölümler" düğmesi yolu korunur.
- Ölçüm: ızgara `232px 1090px` → `48px 1274px`, taşma 0, yenilemede korundu, JS 0.
- Test: `birim [183]`, `tasarim [2ei]`.

## v2.372 — Tablo çizgisi ve yoğunluk (TAMAMLANDI)

- `case.report.format` → **`tableStyle`** (grid/lines/plain) + **`density`** (comfortable/compact).
- **Yeni dosya:** lines + comfortable. **Eski dosya (alan yok):** grid korunur (mevcut görünüm).
- **DOCX:** `wTable` kenarlığı stile göre (grid çift yön · lines yatay · plain nil);
  yoğunluk hücre dolgusu 95→40 + satır aralığı. **Metin değişmez.**
- **Ekran/yazdırma:** `#reportPreview[data-table-style|data-density]` + `reading-layer`
  CSS (no `!important`). Ölçüm: lines `border-left` 1→0px; compact dolgu 8→3px.
- **UDF:** tablo kenarlığı UYAP şablonundan; tablo stili/yoğunluk UDF’e UYGULANMAZ (dürüst sınır).
- Test: `birim [182]` (8), `rapor` Senaryo 59, `tasarim [2eh]` (4).

## v2.371 — Sürükle-bırak: gövde ↔ ek (TAMAMLANDI)

- **Gövde satırı → EK başlığı**: bölümü o eke taşır (`moveSectionIntoAnnex`).
  Sürüklerken **boş gruplar (EK-7…EK-10) açığa çıkar** ve bırakma hedefi olur.
- **EK'li (rozetli) satır → gövde**: eke bağı kaldırır + bırakılan yere sıralar
  (`unplaceAndReorder`). Tek snapshot, tek çizim.
- **Yedek yollar korunur:** EK düğmesi + ↑↓. Filtre/arama açıkken sürükleme kapalı.
- Boş grup iskelette normalde gizli; yalnız sürükleme sırasında görünür (temizlik).
- Ölçüm (DragEvent): gövde→EK-7 (0→1, EK-7.1), EK'li→gövde (1→0); JS 0.
- Test: `birim [181]` (10), `tasarim [2eg]` (5).

## v2.370 — "Varsayılan düzen" tek tık (TAMAMLANDI)

- İskelet altındaki **“Tümünü aç / Tümünü kapat”** yanına **“Varsayılan düzen”**
  düğmesi: bölüm görünürlüğü + sıra + numara + teknik bölümlerin gruplu eklere
  yerleşimi **başlangıç (Öneri A)** değerine döner. Onay + Ctrl+Z.
- **Saf hesap** `buildDefaultReportLayout(c)`; **özel ek (xN), serbest blok,
  kapatılmış ek tercihi, başlık/etiket/kanıt KORUNUR.**
- Mevcut dosyaların sırası **siz basmadıkça** değişmez; beğenilen düzen
  “＋ Bu düzeni kaydet” ile profille saklanabilir.
- Ölçüm (demo): EK-7/EK-8 0→1, gövde 1..9 + EKLER; ↶ 2 → 1→0; JS 0.
- Test: `birim [180]` (11), `tasarim [2ef]` (3).

## v2.369 — Teknik bölümler gruplu eklere taşındı (TAMAMLANDI)

- **Gruplu ekler:** `annexPlacement[key]='ekN'` → bölüm gövdeden çıkar, o ekin
  İÇİNDE **EK-N.M** alt başlığıyla basılır. `true` = kendi eki (geri uyum).
- Yeni grup ekleri: **EK-7** köken/edinme/gömülü · **EK-8** konuşmacılar/ölçümler/
  özet · **EK-9** teknik/kalite/beyan · **EK-10** yardımcı. **Boş grup çizilmez.**
- **Öneri A varsayılanı YENİ dosyada** (`freshCase`): gövde kapsam→yöntem→
  bulgular→cevaplar→sonuç; teknik bölümler eklere. **Mevcut dosya değişmez.**
- Mevcut dosya için **Ekler → “Teknik bölümleri eklere taşı (Öneri A)”** (onay +
  Ctrl+Z). EK düğmesi bölümü **önerilen gruba** taşır.
- **Geri alma raporu tazeler** (`undoLast` → `renderReport`); ölçüldü: eskiden
  geri alınan yerleşim raporda görünmüyordu.
- Üç çıktı (HTML/DOCX/UDF) aynı grup/alt başlık numarasını üretir.
- Ölçüm: demo gövde 1..10 + EKLER; EK-7 tek başlık + EK-7.1; EK-8 + EK-8.1/EK-8.2;
  toplu düğme Ctrl+Z ile 0→1→0; JS 0.
- Test: `birim [179]` (19), `rapor` Senaryo 58, `tasarim [2ee]` (6).

## v2.368 — Sağ çekmece + stage bar kaldırıldı (TAMAMLANDI)

- Sağ panel ve bölüm düzenleyici **çekmece** (440 px); ⚙/×/Esc/karartma.
- Kâğıt **898 px sabit**; grid `232px 1090px`; çekmece aç/kapa genişliği değiştirmez.
- `report-stage-bar` kaldırıldı: içerik anahtarları **Alanlar**, görünüm anahtarları
  **Biçim** sekmesinde; sayfa gezinme/sayacı Biçim’de.
- Sol iskelet **sütun** kaldı (gezinme).
- Araç çubuğu **50 px**; durum ayrıntısı alt çubukta.
- Ölçüm: 600 px çekmece 440, taşma 0; yazdırmada çekmeceler gizli; JS 0.
- Test: `tasarim [2ec]` (14).

## v2.367 — Araç çubuğu + F + tek sayaç (TAMAMLANDI)

- İkincil işlemler **⋯ Diğer** menüsünde; geniş ekranda satır içi, ≤900’de menü.
- Araç çubuğu: 1440 **89→50**, 900 **122→83**, 600 **212→124 px**.
- “Kontrol bekliyor” yanındaki ikinci sayı kalktı (çip: **Kontrolü aç**).
- Rapor görünümünde **F** tam ekran; sayfa sayısı **≈**.
- İskelet 4 px yatay taşması bitti (220/220).
- Test: `tasarim [2eb]` (11).

## v2.366 — İskelet gezinme + dar ekranda katlanır iskelet (TAMAMLANDI)

- İskelet başlığı **düğme**: bölümü belgede açar; kutucuk aç/kapa.
- Belge ↔ iskelet **mutlak** kaydırma (`scrollIntoView` yok); seçili satır vurgulu.
- ≤900 px: iskelet gizli; **Bölümler** düğmesi 50vh kaydırmalı açar, seçimde kapanır.
- Ölçüm: 32 satır; 1440’ta belge 0→4.218, iskelet 0→805; 900’de 450 px açık,
  seçimde kapanır, düzenleyici 286 px alt şerit; taşma/JS 0.
- Test: `tasarim [2ea]` (12).
