# Sürüm Notları Arşivi

> Uygulama içi **Sürüm notları** penceresinde yalnız son 40 sürüm gösterilir.
> Bu dosya eski notların tamamını saklar; sürüm geçmişi için `CHANGELOG.md`
> ve `YOL_HARITASI_ARSIV.md` ile birlikte okunur.

## v2.414 — Temizlik ve belge tazeliği; rapor içeriği değişmedi

Raporun görünür içeriği değişmedi. Ayarlar → “Kendi varsayılan metinlerim” panelindeki iki konum etiketi düzeltildi: kaldırılmış “Ek” kavramı yerine “Rapor · hukuki ve yöntemsel dayanaklar” ve “Belgeler / Teslim · kontrol listesi” yazıyor. Kaldırılan bölümlerden kalan kullanılmayan rapor metinleri temizlendi; metin envanteri artık dolaylı kullanılan metinleri de tanıyor. Demo paketi 24 bölümlü güncel yapıya çekildi. Belgeler ve AGENTS güncel duruma eşlendi; tarihsel planlar arşive taşındı. Kanıt, deşifre, onay ve üç çıktı değişmez.

## v2.413 — Sekiz tekrar bölüm kaldırıldı; rapor daha kısa

Raporu şişiren sekiz bölüm kaldırıldı: inceleme özeti (denetim kaydı), kalite kontrolü, son kontrol listesi, görev alanı dışı beyan, kişisel veri/gizlilik, ses iyileştirme, metne dönüştürme yöntemi ve terim listesi. Rapor artık 32 yerine 24 bölümden oluşuyor. Bu bölümlerin verileri dosyada korunuyor; yalnız rapora basılmıyor. Teslim kontrolü “Belgeler / Teslim” penceresinde canlı olarak duruyor. İmza bloğu, uzmanlık alanı ve tarafsızlık beyanı yerinde.

## v2.412 — Ön bilgi bölümleri kaldırıldı; rapor 1. bölümle başlıyor

Rapor künyesi, raporun kısa özeti ve içindekiler bölümleri tamamen kaldırıldı. Rapor doğrudan 1. bölümle (görevlendirme, incelemenin konusu ve sınırları) başlıyor. Bilirkişi adı, unvanı, sicil no, uzmanlık alanı ve tarafsızlık beyanı artık raporun sonundaki imza bloğunda yer alıyor; rapor no ve tarih üst/alt bilgide. Böylece bilgi kaybı olmadan rapor daha kısa ve doğrudan. “Alanlar” panelindeki künye/özet alan açma-kapama seçenekleri de kaldırıldı; tablo sütunları ayarı duruyor.

## v2.411 — Rapor kapağı kaldırıldı; rapor künyeyle başlıyor

Raporun başındaki büyük kapak bloğu (T.C., mahkeme adı, ADLİ VE KRİMİNALİSTİK İNCELEMELER, BİLİRKİŞİ RAPORU, 56.12 satırı ve parantezli not) artık basılmıyor. Rapor doğrudan dört köşe üst bilgi ve rapor künyesiyle başlıyor; mahkeme, dosya no, taraflar, bilirkişi ve rapor no bilgileri künyede korunuyor. Üst bilgi BİLİRKİŞİ RAPORU ve RAPOR NO’yu taşımaya devam eder. Üç çıktı (HTML/PDF, DOCX, ekran) aynı düzeni kullanır; veri kaybı yok.

## v2.410 — Rapor sayfasının dört köşesi yeniden planlandı

Raporun her sayfasında dört köşe artık şu düzende: sol üst BİLİRKİŞİ RAPORU, sağ üst RAPOR NO, sol alt RAPOR TARİHİ, sağ alt Sayfa N / M. Sol üstteki Dosya No ve sol alttaki 56.12 uzmanlık alanı kaldırıldı; bu bilgiler kapakta ve künyede duruyor. Üç çıktı (HTML/PDF, DOCX, ekran) aynı metni kullanır; boş alan satır üretmez.

## v2.409 — Rapor içi ek katmanı kaldırıldı; eski dosyalar gövdeye taşındı

Rapor içinde ayrı “Rapor eki 1…N” katmanı artık yok; tüm bölümler tek gövde listesinde. Eski dosyalarda eke taşınmış bölümler açılırken gövdeye döner; özel ek metinleri serbest blok olarak korunur (içerik kaybı yok). Üst yazının ayrı belge ekleri (EK-1 rapor, EK-2… bölüm/serbest ek) aynen çalışır. “Künye alanları” listesindeki ham annexList alanı ve “Rapor içi ekler” ipucu kaldırıldı.

## v2.408 — Yardım ekranı kısaldı: yalnız güncel davranış

Yardım penceresi artık yalnız bugünkü davranışı anlatır; 207 sürüm notu yardımdan çıkarıldı ve docs/ARSIV/YARDIM_GECMISI.md dosyasında saklanıyor. Rapor no, Dosya görünümü ve [duyulmuyor]/[anlaşılmaz] ayrımı yardımda duruyor. Uygulamanın çalışması, rapor ve üç çıktı DEĞİŞMEZ. Yardım daha hızlı açılır (içerik ayrı modülden gelir).

## v2.407 — Temizlik sürümü: görünür davranış değişmedi

Bu sürüm yalnız kullanılmayan kodu, kullanılmayan rapor metinlerini ve eskimiş belge satırlarını temizler; rapor, ekran ve çıktılar aynı çalışır. Bölüm başlıkları artık tek kaynaktan (bölüm tanımları) okunur; aynı başlığın iki kopyası arasında kayma riski kalmaz. Rapor eki (annex) katmanının kaldırılması/göçü ayrı bir sürüm kararına bırakıldı; mevcut dosyalarınızın içeriği ve sırası DEĞİŞMEZ.

## v2.406 — Gizlilik ve çıktı kimliği: KAYIT-01, nötr PDF başlığı, ASCII adlar

Raporda özgün dosya adları (kişi adı içerebilir) yerine KAYIT-01, KAYIT-02… takma adları kullanılır; bu varsayılandır. Dosya adını raporda görmek isterseniz Rapor → ⚙ → Biçim → “Raporda kayıt adları” alanından “Özgün dosya adı”nı seçin. Takma ad ile özgün adın eşlemesi raporda değil, paket manifestinde (manifest.json) tutulur. Rapor yazdırılırken/PDF’e kaydedilirken PDF başlığı nötrdür: “Bilirkişi Raporu – Dosya No: …” (üst yazıda “Üst Yazı – Dosya No: …”); uygulama adı ve sürümü PDF metadata’sına düşmez. Dışa giden belge ve paket adları ASCII’ye çevrilir (Türkçe harfler sadeleşir). belgeler.json ve paket manifestinde ürün sürümü yerine yalnız biçim sürümü yazılır. Kanıt, onay ve hesaplar değişmez.

## v2.405 — Belgeler ve teslim: UYAP alındısı, imzalı UDF özeti, paket manifesti

Rapor ekranı → ⋯ Diğer → “Belgeler / Teslim” penceresi tek yerden teslim hazırlığı yapar. Belge setini (üst yazı + ekler) seçip UDF + DOCX olarak ZIP indirebilirsiniz. UYAP alındısı (tarih/saat, evrak türü, portal işlem/alındı no, gönderilen dosya, not) ve imzalı UDF bilgisi burada kaydedilir; imzalı dosyanın SHA-256 özeti bu cihazda hesaplanır (imza baytları değiştirdiği için imzasız UDF özetinden farklıdır). Bunlar beyandır; uygulama portala göndermez, e-imza üretmez. Teslim kontrolü canlı bir listedir: ✓ tamam · ✗ eksik · i bilgi; “otomatik denetim” iddiası kaldırıldı, liste onay değildir. .akis paketine manifest.json (sürüm, dosya sayıları, her sesin/kaydın SHA-256 özeti) ve MANIFEST.sha256 (manifestin kendi özeti) eklenir. Kanıt ve onaylar değişmez.

## v2.404 — Otomatik anlatım taslakları: özet, yöntem, sınırlılık, sonuç

Rapor → Bölüm düzenle ekranında Kısa özet, İnceleme yöntemi, Teknik sınırlılıklar ve Sonuç alanlarında “Taslak oluştur” düğmesi var. Düğme yalnız ölçülen verilerden metin üretir: inceleme konusu, materyal, yöntem, temel bulgular (sayılar), sınırlılık ve sonuç başlığı. Yöntem üç paragraftır (yöntem · bilimsel dayanak · teknik dayanak). Taslak kendiliğinden rapora GİRMEZ; yalnız siz bastığınızda alana yazılır; alanda kayıtlı metin varsa önce onay istenir. Otomatik hukuki kanaat üretilmez. Sınırlılıklar bölümü ölçümlerden otomatik beslenir: anlaşılmadı/belirsiz/yeniden dinlenecek sayıları ve ölçüldüyse seviye/kırpılma, sessizlik, WER, konuşmacı ses tutarlılığı, gömülü metadata, ses kapsamı, 45 sn üstü bölüm, zaman sorunları. Ölçüm yapılmamışsa satır yazılmaz. Çok paragraflı metinler üç çıktıda aynı paragraflara bölünür. Kanıt, onay ve hesaplar etkilenmez.

## v2.403 — Terminoloji ve dil birliği: Deşifre, dk:sn, tarafımca

Raporda artık tek terim “Deşifre” kullanılır: bölüm başlıkları “KAYIT BAZINDA BULGULAR VE DEŞİFRE” ve “DEŞİFRE GÖSTERİM ANAHTARI”dır. Süreler dk:sn (ör. 03:12) biçiminde ve tablo başlığı “SÜRE (dk:sn)”; konuşmacı aralığı “İLK DUYULMA – SON DUYULMA”. Dosyalar arası kişi eşleştirmesi raporda “tarafımca yapılan eşleştirme”, ekranda “elle eşleştirme” olarak geçer; kimlik tespiti değildir. Görevlendirme bölümü üç parçadır (görevlendirme bilgisi · kapsam ve sınırlar · inceleme konusu); boş alan uydurma cümle üretmez. Soru yoksa “Görevlendirme yazısında bilirkişiye soru yöneltilmemiştir.” yazılır. Rapor kendi işini birinci kişiyle anlatır; üçüncü kişi “bilirkişi tarafından” denmez. Hukuki ve yöntemsel dayanaklar bölümü hukuki görüş içermez. Ses düzeyi değerleri ölçülür; “tahmin” denmez ve kalibre edilmiş dB SPL ölçümü olmadığı açıkça yazılır. Kanıt, onay ve hesaplar değişmez.

## v2.402 — Fizikî materyal: zarf açma tutanağı ve maddi unsurlar ağacı

Fizikî dosya veya mühürlü zarf teslim alındıysa Dosya → Fizikî dosya → “Zarf açma / materyal sayımı” bölümüne açılma tarihi/saati, açan (bilirkişi) ve tanık yazılır; materyale kapasite/boyut (ör. 32 GB) eklenebilir. Yeni “Zarf açma tutanağı (UDF/DOCX)” yalnız girilen bilgiyi basar. Rapordaki “maddi unsurlar” bölümü artık düz dosya listesi değil, cihaz/ortam düzeyinde metin ağacıdır: fizikî dosya, USB/CD/DVD/zarf etiketi, seri no, kapasite, mühür ve edinilen dijital ortamın klasör/dosya ağacı. Teknik dosya envanteri tablosu ayrı kalır; biri ne teslim edildiğini, diğeri hangi dosyanın hangi teknik özellikte incelendiğini anlatır. Kapattığınız materyal sütunu (ör. seri no) ağaçta da görünmez. Teslim/iade tutanakları değişmedi; kanıt ve onaylar etkilenmez. Ayrıca yeni dosyada teslim/iade tutanaklarının boş üretilmesine yol açan arşiv hatası düzeltildi; üç tutanak da içerik taşır.

## v2.401 — Belge kimliği: rapor numarası ve birleşik sicil etiketi

Her dosyaya ayrı bir RAPOR NO verilir (ör. R-2026-A1B2C3). Bu numara mahkemenin DOSYA NUMARASINDAN ayrıdır ve 56.12 uzmanlık kodu değildir. Rapor no kapakta RAPOR TARİHİ’nin hemen altında görünür; ilk üretimde yazılır ve her açılışta değişmez. Dosya bilgileri → Bilirkişi künyesi altındaki “Rapor no” alanından elle değiştirebilirsiniz; elle yazdığınız değer korunur, otomatik öneri onu ezmez. Sicil numarası etiketi artık her yerde aynıdır: “Bilirkişilik Sicil No”. Dosya numarası üst bilgide olduğu gibi kalır. Kanıt, deşifre ve onaylar değişmez.

## v2.394 — Çoklu bölüm eki: EK-2, EK-3… artık siz oluşturuyorsunuz

Üst yazı → Belge ekleri → “＋ Bölüm eki” artık yeni bir grup açar: grup adı sorulur (Kapsam ve Yöntem, Delil ve Köken, Bulgular ve Deşifre, Ölçümler ve Konuşmacılar, Değerlendirme ve Sonuç, Teknik Ayrıntı, Tutanak ve Kayıtlar önerilir; kendi adınızı da yazabilirsiniz) ve aynı bölüm listesinden seçim yapılır. Böylece EK-2, EK-3, EK-4… ayrı gruplar oluşturabilirsiniz. Yeni dosyada bölümler önerilen grup adlarıyla EK-2… olarak hazır gelir; arşivli bölüm girmez, gereksiz grubu silince bölümleri rapora döner. Mevcut dosyada “Varsayılan gruplar” düğmesi aynı kurulumu onayla uygular. Bölümlerin ipucunda “Önerilen grup: …” yazar. Bir bölüm aynı anda yalnız bir yerde bulunur: ya raporda ya tek bir bölüm ekinde. Yeni eke alınınca diğer ekten çıkar; ekten çıkarılınca başka ekte değilse rapora döner. Otomatik “Teknik Bilgiler” eki kaldırıldı; eski dosyadaki EK-2 korunur ve × ile kaldırılabilir. Rapor tek başına indirilince de EK-01_Bilirkisi_Raporu_<no>_<tarih> adını alır. Veri ve kanıt değişmez.

## v2.393 — Sürüm v2.393’e dönüldü: 7 yeni tablo ve tek genişlik modeli

Uygulama v2.393 işlev kümesine döndü: “Rapor alanları”nda 7 yeni tablo (teslim/iade materyalleri, işlem günlüğü, gösterim anahtarı, son kontrol, gömülü bilgi, bütünlük, ASR) ve sütun genişliğinde tek ağırlık modeli vardır. v2.394’ün “Alan görünümü”, v2.395’in bölüm ⚙ düğmesi ve v2.396–v2.400’ün bölüm/tablo görünümü ile kâğıt üzerinde düzenleme özellikleri geri alındı. Bölüm düzenleme eski yerinden (sağdaki “Düzenle” çekmecesi) yapılır. Metin ve kanıt değişmez.

## v2.395 — Rapor ayarları: 7 yeni tablo, tek genişlik modeli, alan görünümü ve bölümden ⚙

Rapor ayarları → Alanlar listesine yedi tablo daha eklendi (teslim/iade materyalleri, işlem günlüğü, gösterim anahtarı, son kontrol, gömülü bilgi, bütünlük, ASR); her tablonun sütunlarını açıp kapatabilirsiniz ve kapatılan sütun üç çıktıda da görünmez. Sütun genişlikleri artık tek modelden türetilir; ekran, Word ve UYAP aynı oranı kullanır. Biçim sekmesinde “Alan görünümü” ile künyeyi Yan yana, Tablo veya Düz liste olarak gösterebilirsiniz. Rapor kâğıdında ayarı olan bölüm başlıklarında ⚙ düğmesi vardır: basınca ilgili ayar grubu açılır ve vurgulanır (⚙ yalnız ekranda; yazdırmada görünmez). Veri silinmez.

## v2.391 — Bilirkişi unvanı ayrı alan: raporda ve üst yazıda doğru satır

Dosya bilgileri → Bilirkişi künyesi → “Unvan” alanı eklendi (ör. Bilirkişi, Doç. Dr.). Rapor imza bloğunda adın altında artık UNVAN yazar; uzmanlık alanı (56.12 satırı) künyede kalır. Rapor künyesine “BİLİRKİŞİ UNVANI” satırı eklendi (alan görünürlüğünden kapatılabilir). Üst yazının “İmza unvanı” alanı boşsa dosyadaki unvan kullanılır; isterseniz üst yazıda ayrıca değiştirebilirsiniz. Unvan boşsa “Bilirkişi” yazılır; veri silinmez.

## v2.390 — Arşive al düğmesi düzeltildi

Bölüm düzenleyicideki “Bu bölümü arşive al” düğmesi tıklamayı işlemiyordu (düğme, onay bekleyen yanlış olay dinleyicisine bağlıydı). Artık düğme onay sorar ve bölümü arşive alır; Arşiv (N) panelinden geri alınabilir. Veri silinmez.

## v2.389 — Bölüm arşivi: kullanılmayan bölümler listeden çıkar, geri alınabilir

Rapor iskeletinde kullanmadığınız bölümleri “Bu bölümü arşive al” ile ÇALIŞMA LİSTESİNDEN çıkarabilirsiniz. Arşivdeki bölüm raporda, üç çıktıda ve üst yazıda KULLANILMAZ; yanlışlıkla hiçbir alana girmez. Silme DEĞİLDİR: ses, deşifre, ölçüm ve kanıt yerinde kalır. İskeletin altındaki “Arşiv (N)” panelinden “Geri al” ile listeye döner (kapalı başlar; açmak sizin kararınız). Yeni dosyada önerilen 20 teknik/ölçüm/tutanak bölümü arşivde başlar; “Çekirdek raporu kur” ile mevcut dosyanızda 20 bölüm arşive alınır, 16 çekirdek bölüm açılır (minimal ama dolu rapor). Profil uygulaması ve paket birleştirme arşivi AÇAMAZ. Amaç: en az bölümle, çekirdek bir rapor.

## v2.388 — Hiç gösterme: bölüm kalıcı olarak kapatılabilir

Rapor iskeletinde bir bölümü “hiç gösterme” olarak işaretleyebilirsiniz (bölüm düzenle → “Bu bölümü hiç gösterme”). Bölüm HİÇBİR KOŞULDA rapora girmez: profil uygulaması, varsayılan düzen veya paket birleştirme onu açamaz. Silme DEĞİLDİR: ses, deşifre, ölçüm ve kanıt yerinde kalır; yalnız rapora basılmaz. İskelette satır “∅ hiç gösterme” rozetiyle soluk görünür; kutucuğu işaretleyince kilit kalkar ve bölüm açılır (kapalı başlar; açmak sizin kararınız). Kilitli bölüm numara tüketmez, içindekilere girmez, “veri yok” uyarısı üretmez. Kilit paketle taşınır, yenilemede korunur, revizyona girer.

## v2.387 — Üst yazı sıfırdan: A4 kâğıt, sağ çekmece, kendi yazdırma ayarı

Üst yazı ekranı yeniden yapıldı: sol taraftaki dar form kaldırıldı; alanlar araç çubuğundaki “⚙ Üst yazı” düğmesiyle açılan sağ çekmecede (Bilgiler · Belge ekleri). Kâğıt A4 oranında ve başlıkta gerçek “Hazır · N sayfa” yazar. Yazdırma/PDF artık üst yazının kendi ayarını kullanır: 15 mm kenar; rapor başlığı, alt bilgisi ve sayfa numarası basılmaz (önce “BİLİRKİŞİ RAPORU” ve “Sayfa 1 / 1” üst yazıya basılıyordu; ayrıca ekrandaki A4 yüksekliği ikinci boş sayfa üretiyordu). Belge ekleri sadeleşti: EK-1 rapor · bölüm eki (raporun istediğiniz bölümlerini ayrı belgeye taşır) · serbest ek. “Rapor içi ek” kaldırıldı; ek eklenince içerik raporda da kalıyordu (çift üretim). Bölüm eke taşınınca raporda kapanır; raporda yeniden açılınca ekten çıkar. Dosya adları tarih taşır; “Üst yazı + rapor (2 dosya)” kaldırıldı, tek ZIP düğmesi kaldı.

## v2.386 — Kurumsal belge tasarımı: sade künye, nötr tablo, gerçek sayfa numarası

Rapor artık kurumsal ve sade bir belge tasarımı kullanıyor: üst bilgi solda “Dosya No”, sağda “BİLİRKİŞİ RAPORU”, alt bilgi solda uzmanlık alanı, sağda gerçek “Sayfa N / M” (ilk sayfa 1). Kapakta mahkeme adı kesme işareti olmadan yazılır (MAHKEMESİNE) ve BİLİRKİŞİ RAPORU en belirgin başlıktır. Rapor künyesi iki sütunlu sade yerleşime geçti; renkli hücre, dikey bölme, kart ve gölge yok; mevcut bilgilerin hiçbiri kaybolmadı. Tablolar varsayılan olarak nötr gri (açık başlık, ince çizgi). İsterseniz Rapor → Ayarlar → Biçim’den künyeyi “Klasik tablo”, tabloları “Koyu mavi” yapabilirsiniz. UDF’e üst/alt bilgi eklenmedi (şemada doğrulanmış alan yok); UYAP görünümü ayrıca kontrol edilmelidir.

## v2.385 — Her kayıt yeni sayfada; deşifre tablosu satırları eksilmez

Word çıktısında her ses kaydı yeni sayfadan başlar; böylece deşifre tablosu sayfa dibinde başlayıp satır kaybına uğramaz. İkinci kaydın beş satırının tamamı görünür, tablo başlığı sonraki sayfalarda yinelenir. Ayrıca DOCX yazılmadan önce XML doğrulanır ve metindeki görünmez kontrol karakterleri temizlenir; tek bir bozuk karakter dosyayı açılamaz yapamaz. UDF çıktısı ve v2.384 düzeltmeleri korunur.

## v2.384 — Belge akışı: boş sayfa, tablo notu ve kısa durum

Word çıktısında kısa bölümler artık aynı akışta: ilk dört bölüm ve materyal tutanağı kendi sayfalarını zorlamıyor (örnek raporda 24 → 20, tam bölüm setinde 20 → 16 sayfa). Tablo sonundaki açıklama notu tablonun son satırıyla aynı sayfada kalır ve paragraf ikiye bölünmez; “yalnızca açıklama paragrafı kalan sayfa” ve “son iki satır tek başına” durumu giderildi. Kanıt tablosunda belirsiz okuma hücresi kısa “Belirsiz okuma” yazar; iki okuma ve seçim tablonun altındaki “Belirsiz okumalar” notunda tam olarak durur — belirsizlik gizlenmez.

## v2.383 — Okuma metni durumu, konuşmacı tablosu ve sayfa düzeni

Okuma metninde her paragrafın kontrol durumu artık yazılı: onaylı metin “Onaylandı”, anlaşılmayan metin “Anlaşılmadı”, belirsiz okuma seçimiyle birlikte görünür. Metin silinmez; ancak doğrulanmamış ifade artık doğrulanmış gibi okunmaz. Konuşmacı tablosunda uzun dosya adları yerine “Kayıt 1 / Kayıt 2” kısa adları kullanılır; tam adlar tablonun altında yazar. Rol sütunu (Davacı/Davalı) ve sütun başlıkları ortadan bölünmüyor. Word çıktısında İÇİNDEKİLER kendi sayfasından başlar; bölüm başlığı, giriş cümlesi ve tablo aynı sayfada kalır. Son kontrol listesindeki “kalan gün” artık RAPOR TARİHİNE göre hesaplanır; aynı raporda 13/14 gün çelişkisi olmaz.

## v2.382 — Rapor içerik denetimi 2: roller, kanıt, tablo ve sayfa düzeni

Konuşmacı rolleri rapor türüne göre yazılır (hukuk: Davacı/Davalı; ceza: Müşteki/Sanık). Anlaşılmadı veya belirsiz okuma olan bölüm, soru dayanağında açıkça işaretlenir; anlaşılmadı bölüm “kanıt olarak kullanılamaz” notuyla görünür. Birden çok kayıtta konuşan kişi süre tablosunda her kayıt için ayrı satır ve ayrı zaman aralığı alır. Konuşmacı notları tablonun dışına alındı. Word tablolarında son sütun artık 5,3 mm’ye sıkışmıyor; SHA-256 daha okunur. Kısa bölümler aynı sayfada akar (örnek rapor 35 → 20 sayfa), boş sayfa oluşmaz; özet tablosu bölünmez. Demo verisi de bu kurallara göre güncellendi.

## v2.381 — Rapor içerik denetimi: tekrarlar ve görünmez karakterler

Rapor içeriği denetlendi ve düzeltildi: boş satırdan gelen görünmez karakter kaldırıldı; tarih/saatler artık “12.11.2026 10:20” biçiminde; konuşmacı notunda “uzman eşleştirmesi” iki kez yazılmıyor; kapsam beyanı ile dosyalar arası kişi (K) eşleştirmesi çelişmiyor; kontrol listesi ifadeleri netleşti; dosya envanteri yalnız “Dosya teknik envanteri” bölümünde (maddi unsurlar bölümünde tekrar yok); aynı sayılar 17/18/25’te üç kez yazılmıyor; teknik ortam boşsa tek satır; kayıt bölümlerine kısa giriş eklendi. Demo paketi yeni 36 bölüm sırasına çekildi.

## v2.380 — Rapor iskeleti sıfırdan: 36 düz bölüm

Rapor iskeleti baştan yazıldı: 36 bölüm TEK DÜZ listede, grup başlığı ve “EK” kavramı YOK. Yeni dosyada hepsi kapalı başlar; istediğinizi açıp ↑↓ veya sürükleyerek sıralarsınız. Eski “ek” içerikleri (teslim tutanağı, teknik envanter, işlem günlüğü, gösterim anahtarı, son kontrol listesi, hukuki dayanaklar) artık normal bölüm. Üç çıktı (HTML/Word/UDF) aynı metni üretir. Eski dosyalarınız bozulmaz; açık bölümleri korunur.

## v2.379 — Liste ve panelde “EK” kaldırıldı

Rapor iskeletindeki “EKLER” ve “EK LİSTESİ” satırları kaldırıldı; liste artık yalnız gerçek içerik bölümlerini (30 bölüm) tek düz sırada gösterir. Sağ çekmecedeki “Ekler” sekmesi de kaldırıldı (Kontrol · Alanlar · Biçim · Revizyon kaldı). Böylece iskelette/panelde “EK” kavramı görünmez; her bölümü aç/kapa ve sırala. Rapor çıktısındaki EKLER bölümü yalnız eski dosyalarda “EKLER” açık kaldıysa görünür.

## v2.378 — İskelet dümdüz tek liste

Rapor iskeleti artık TEK DÜZ LİSTE: “Ön bölüm / Gövde / Ekler / İmza” grup başlıkları YOK, EKLER listesi YOK, “EK-N” rozeti ve “ekte basılıyor” yazısı YOK. Tüm bölümler alt alta tek listede; her satırda aç/kapa, yukarı/aşağı ve Düzenle var. Hepsi varsayılan KAPALI; neyi açıp kapatacağınızı ve sırasını siz belirlersiniz. Eke taşıma geçici olarak listede yok (rapor çıktısındaki EKLER aynen durur).

## v2.377 — Tek düz liste + yeni dosya kapalı

Rapor iskeleti artık TEK DÜZ LİSTE: her bölüm tek listede (ideal sırada). Eke taşınan bölüm aynı listede “EK-N” çipiyle görünür; alt öğe/iç içe (nesting) YOK — ek sıralarken “kaybolma” hatası kökten kalkar. Yeni dosya: TÜM bölümler varsayılan KAPALI başlar (rapor boş). İstediğinizi iskeletten açarsınız, istediğinizi sürükleyip EKLER’e taşırsınız; hepsi tek listede yukarı/aşağı taşınır. “Varsayılan düzen” düğmesi önerilen bölüm setini topluca açar. Mevcut dosyalarınızın görünürlüğü KORUNUR.

## v2.376 — Eke atadım kayboldu — düzeltildi

Bir bölümü EKLER’e taşıdığınızda (çekmecedeki düğme veya sürükleme) iskelet artık otomatik olarak o satıra kayar ve satır kısa süre parlar; böylece taşınan bölüm/ek gözden kaybolmaz. Ekleri ↑↓ ile sıralarken de taşınan ek görünür kalır. İçerik zaten kaybolmuyordu; satır listenin en altında kalıp görünmüyordu. Kanıt/metin/onay değişmez.

## v2.375 — Sade iskelet: tıkla=seç, Düzenle=çekmece

Rapor iskeleti sadeleşti: satırlardaki EK/G/✎ düğmeleri kaldırıldı; her bölüm satırında tek “Düzenle” düğmesi var. Satıra tıklayınca bölüm SEÇİLİR (belgede vurgulanır ve o bölüme kaydırılır) ama sağ çekmece kendiliğinden AÇILMAZ; çekmeceyi yalnız “Düzenle” açar. Çekmecede artık bölüm başlığı düzenleme ve “EKLER’e taşı / Gövdeye al” var (satırdan kalkan işlevler buraya taşındı; taşımanın öteki yolu sürükle-bırak). Sağ çekmece açılınca ekranın karartması yumuşatıldı. Kanıt/metin/onay değişmez.

## v2.374 — İskelette eke taşınan bölüm artık tek yerde

Rapor iskeletinde eke taşınmış bölüm artık GÖVDE listesinde görünmüyor; ilgili EK’in ALTINDA (EK-7.1, EK-8.2… gibi) çocuk satır olarak duruyor. Yani iskelet raporla birebir: bir bölüm tek yerde. Gövdedeki bir bölümün EK düğmesi onu önerilen gruba taşır; taşınınca gövdeden çıkar, ekin altına gelir. Çocuk satırı aç/kapa, başlık düzenle (✎) ve “G” (gövdeye geri al) taşır; sürükleyip gövdeye/başka eke taşınabilir. Kanıt/metin/onay değişmez.

## v2.373 — Sol iskelet daraltma

Rapor iskeletinin başlığında ‹ / › düğmesi var. Basınca sol sütun 48 px ince raya iner; belge alanı genişler ve kâğıt ortalanır (A4 oranı korunur). Tekrar basınca iskelet geri açılır. Tercih bu tarayıcıda saklanır (dosyaya yazılmaz), sonraki açılışta korunur. Dar ekranda (≤900 px) zaten “Bölümler” düğmesi vardır.

## v2.372 — Tablo çizgisi ve yoğunluk

Rapor → ⚙ → Biçim sekmesinde iki yeni seçim var: “Tablo çizgisi” (Tam çerçeve · Yalnız yatay çizgi · Çizgisiz) ve “Yoğunluk” (Rahat · Sıkı). Bu ayarlar ekran + yazdırma/PDF + Word (DOCX) çıktısına uygulanır; METİN DEĞİŞMEZ. Yeni dosyada varsayılan “Yalnız yatay çizgi + Rahat”; mevcut dosyalarınızın görünümü korunur. Not: UDF (UYAP) tablo kenarlığı UYAP şablonundan gelir; tablo stili/yoğunluk UDF’e uygulanmaz.

## v2.371 — Sürükle-bırak: gövde ↔ ek

Rapor iskeletinde bölümleri sürükleyerek düzenleyin: bir gövde bölümünü EK başlığına sürükleyin → o eke taşınır (EK-N.M). Sürüklerken boş gruplar (EK-7…EK-10) görünür olur ve bırakma hedefi olur. EK’e taşınmış (rozetli) bir bölümü gövde listesine bırakın → eke bağı kalkar ve bıraktığınız yere sıralanır. Her taşıma Ctrl+Z ile geri alınır. Sürükleme tek yol değildir: EK düğmesi ve ↑↓ çalışmaya devam eder; filtre/arama açıkken sürükleme kapalıdır.

## v2.370 — Varsayılan düzen tek tıkla

Rapor iskeletinin altındaki “Tümünü aç / Tümünü kapat” yanına “Varsayılan düzen” düğmesi eklendi. Basınca bölüm görünürlüğü, sıra, numara biçimi ve teknik bölümlerin gruplu eklere (EK-7…EK-10) yerleşimi BAŞLANGIÇ (Öneri A) düzenine döner. Başlık/etiket/tablo alanları, özel ekler, serbest bloklar, kanıt ve onaylar KORUNUR; onay ister, Ctrl+Z ile geri alınır. Mevcut dosyalarınızın sırası siz basmadıkça değişmez. Beğendiğiniz düzeni “＋ Bu düzeni kaydet” ile profil olarak saklayabilirsiniz.

## v2.369 — Teknik bölümler gruplu eklere taşındı

Yeni dosyada rapor daha okunaklı akar: kapsam → sorular → yöntem → bulgular/transkript → cevaplar → sınırlılıklar → okuma → sonuç. Teknik/ölçüm bölümleri (köken, konuşmacılar, süreler, ölçümler, teknik/beyanlar) artık gövdeyi kesmez; EKLER altında gruplu basılır (EK-7…EK-10) ve her bölüm EK-N.1, EK-N.2… alt başlığıyla görünür. MEVCUT dosyalarınızın sırası DEĞİŞMEZ. Uygulamak isterseniz: Rapor → ⚙ → Ekler → “Teknik bölümleri eklere taşı (Öneri A)” (onay ister, Ctrl+Z ile geri alınır). Tek tek taşımak için bölüm satırındaki EK düğmesi bölümü önerilen gruba taşır.

## v2.368 — Rapor ayarları sağ çekmecede

Rapor ekranının sağ paneli artık sağdan açılan çekmecedir: araç çubuğundaki ⚙ düğmesi açar; ×, Esc veya karartma kapatır. Bölüm düzenleyici de aynı çekmecede açılır; kâğıt genişliği değişmez (ölçüm: 898 px sabit). Üstteki ayrı görünüm çubuğu kaldırıldı: gömülü metadata ve konuşmacı yöntem notu Alanlar sekmesine, A4/sığdır/sürekli ve sayfa gezinme Biçim sekmesine taşındı. Sol iskelet gezinme için sütun olarak kaldı.

## v2.367 — Rapor araç çubuğu sadeleşti

Rapor ekranının araç çubuğu tek satıra indi: birincil “UDF indir (.udf)” ve durum çipleri görünür; Metinler · Tam ekran · Word (.docx) “⋯ Diğer” menüsünde. Geniş ekranda bu düğmeler satır içinde, dar ekranda (≤900 px) menüde. Ölçüm: araç çubuğu 1440’ta 89→50 px, 900’de 122→83, 600’de 212→124. “Kontrol bekliyor: 2” yanındaki ikinci sayı kaldırıldı (çip artık “Kontrolü aç”). Rapor görünümünde F tam ekranı açar/kapatır. Sayfa sayısı “≈” olarak işaretlendi (kesin sayı yazdırmada oluşur).

## v2.366 — İskeletten bölüme gitme

Rapor iskeletinde bir bölüm başlığına tıklayınca o bölüm belgede açılır ve iskelet o satıra kayar; yanındaki kutucuk yalnız bölümü açar/kapatır. Belgede bir bölüme tıklayınca iskelet o satırı gösterir; seçili satır vurgulanır. Dar ekranda (≤900 px) iskelet artık belgenin üstünde 2.000 px yığılmıyor: üstteki “Bölümler” düğmesi 50vh’lik kaydırmalı liste açar, bölüm seçilince kapanır. Görünür metin ve çıktılar değişmedi.

## v2.365 — Rapor ayarları sekmelendi, alanlar tek yerde

Rapor ekranının sağ paneli artık sekmeli: Kontrol · Alanlar · Biçim · Ekler · Revizyon. Künye/özet alan görünürlüğü ile tablo sütunları tek yerde (Alanlar) toplandı; iskeletteki ayrı “Alanlar” listesi kaldırıldı. Kâğıt genişliği artık moda göre değişmiyor: belgeye tıklayınca açılan düzenleyici sağ sütunu kaplar, belge yatay kaymaz (ölçüm: 754 px sabit). Görünür metin ve çıktılar değişmedi.

## v2.364 — Word ve OpenOffice uyumu doğrulandı

Raporun Word (.docx) çıktısı OpenOffice/LibreOffice ile gerçekten açılıp ölçüldü: kapak, üst bilgi (solda “Dosya No”, sağda “BİLİRKİŞİ RAPORU”), alt bilgi “Sayfa N / M” ve tablolar doğru; sağa taşma yok. Word tarafı için standart uyumluluk ayarları eklendi (uyumluluk modu 15, belge dili tr-TR). Tarayıcı PDF’inde sayfa numarasını tarayıcı ekler; Word/LibreOffice çıktısında gerçek numara vardır.

## v2.363 — Kapak ve üst/alt bilgi yenilendi

Rapor kapağı artık istediğiniz sırada: T.C. · mahkemenin tam adı · ADLİ VE KRİMİNALİSTİK İNCELEMELER · BİLİRKİŞİ RAPORU · 56.12 – SES KAYITLARININ METİN HALİNE DÖNÜŞTÜRÜLMESİ · (Yargı mercilerince Ses ve Görüntü Bilişim Sisteminin Kullanılması Hariç). Sayfa üst bilgisi: solda “Dosya No”, sağda “BİLİRKİŞİ RAPORU”. Word (.docx) çıktısında alt bilgi her sayfada “Sayfa N / M” olarak basılır. Tarayıcı PDF’inde üst bilgi her sayfada görünür; sayfa numarasını tarayıcı ekler (uygulama CSS ile üretemiyor). Üç çıktı aynı kapak metnini kullanır.

## v2.362 — PDF çıktısı artık tüm sayfaları veriyor

Raporu “PDF / Yazdır” ile yazdırdığınızda yalnız İLK SAYFA çıkıyordu; belge 20+ sayfa olsa bile çıktı tek sayfaydı. Sebep tarayıcı değil, yazdırma düzenindeki kilitli yüksekliklerdi (gövde, kabuk, rapor alanı 900 px’e kilitliydi). Artık yazdırma/PDF çıktısı belgenin TAMAMINI sayfa sayfa veriyor: ölçüm 1 → 23 sayfa. “Sürekli” ve tek-sayfa görünümünün ikisinde de çalışır. Değişiklik yalnız yazdırma düzenindedir; ekrandaki görünüm, Word (.docx) ve UDF çıktısı değişmedi.

## v2.361 — Rapor metinleri ayrı pencereye taşındı

Kendi varsayılan rapor metinleriniz (16 metin) artık Ayarlar’ın içinde değil, ayrı bir pencerede: Rapor görünümündeki “📄 Metinler” düğmesi veya Ayarlar’daki “Rapor metinleri · Pencereyi aç” bağlantısı. Ayarlar üç sekmeye indi (Görünüm · Model · Depolama) ve daha kısa kaldı. Metinler, arama ve “Varsayılana dön” aynen çalışıyor; hiçbir metin değişmedi.

## v2.360 — Ayarlar sekmelere ayrıldı

Ayarlar penceresi uzayıp karışmaya başlamıştı (tek listede 51 kontrol, ~4,7 ekran kaydırma). Artık dört sekme var: Görünüm · Metinler · Model · Depolama. Her sekme tek ekrana sığacak kadar kısa. “Kendi varsayılan metinlerim” içindeki 16 metin artık kapalı başlıklar hâlinde; üstteki arama kutusuna yazınca ilgili metin açılır. Hiçbir metin silinmedi veya taşınmadı; yalnız düzen değişti. Son açtığınız sekme hatırlanır.

## v2.359 — Rapor özeti girişi artık düzenlenebilir

Raporun “RAPORUN KISA ÖZETİ” bölümünün giriş paragrafı artık değiştirilebilir. İki yol var: (1) Ayarlar → Kendi varsayılan metinlerim → “Rapor özeti girişi” ile kendi standart cümlenizi yazın; yeni dosyalarda o gelir. (2) Rapor görünümünde özet bölümüne tıklayıp sağdaki “Bölüm düzenle” panelinden yalnız o dosya için yazın; “Varsayılana dön” ile kendi varsayılanınıza çevirirsiniz. Boş bırakılırsa uygulamanın sade varsayılan cümlesi basılır.

## v2.358 — Notlar bölüme bağlanabiliyor

Çalışma notu artık belirli bir bölüme (dolayısıyla belirli bir ana) bağlanabilir. Ses görünümünde bir bölüm seçiliyken defteri açarsanız “Bu bölüme bağla” satırı görünür; not eklenince bölümün yanında 📝 rozeti çıkar. Notun üzerindeki bağlantıya basınca o bölüm deşifre görünümünde açılır. Bağ kimlikle kurulur: bölüm sırası değişse de kopmaz; bölüm silinirse not silinmez, yalnız bağlantı “Bölüm silinmiş” olur. Notlar yine rapora ve eklerine girmez.

## v2.357 — Yalnız not yazılan dosya artık kaydediliyor

Yeni bir dosyada yalnızca çalışma notu yazıp başka bilgi girmezseniz, dosya “boş” sayıldığı için kaydedilmiyordu; yenilemede notlar kaybolurdu. Artık çalışma notu (ve inceleme konusu) dosya verisi sayılıyor: yalnız not yazılmış dosya da kaydedilir, pakete ve arşive girer. Boş metinli not dosyayı doldurmaz. Hiçbir veri silinmedi.

## v2.356 — Çalışma notları eklendi (rapora girmez)

Dosyayı incelerken tuttuğunuz notlar için kişisel bir defter eklendi: üst bardaki 📝 düğmesi veya Alt+N. Notlar zaman damgasıyla kaydedilir; sabitleyebilir, arayabilir, kopyalayabilir ve tek tıkla cevaplanacak sorulara aktarabilirsiniz. Bu notlar BULGU DEĞİLDİR: rapora, rapor eklerine ve belge çıktılarına kendiliğinden girmez. Paket oluştururken “Kişisel çalışma notlarını pakete koyma” seçeneğiyle notları paket dışında bırakabilirsiniz. Silme onay ister ve Ctrl+Z ile geri alınır.

## v2.355 — 1. bölüm başlığı 56.12 diliyle

Raporun 1. bölümünün varsayılan başlığı “Görevlendirme, incelemenin konusu ve sınırları” oldu (56.12 ana şablonunun başlığı). Başlık düzenlenebilir; kendi başlığını yazdıysanız o korunur. Metin ve bulgular değişmedi; yalnız başlık netleşti. Ayrıca “tek alan iki kavram” taraması yapıldı: konu alanları dışında kullanıcıya iki farklı adla görünen alan bulunmadı.

## v2.354 — Dava konusu ve inceleme konusu ayrıldı

Rapor künyesindeki konu ile raporun 1. bölümündeki “İnceleme konusu” artık AYRI alanlardır. Önceden tek alan iki yere yazılıyordu: Hukuk türünde künyede “DAVA KONUSU”, gövdede “İnceleme konusu” olarak aynı cümle çıkıyordu. Artık künye hukuki uyuşmazlığı (dava/soruşturma/takip konusu), 1. bölüm ise bilirkişiye verilen teknik görevi (inceleme konusu) anlatır. İnceleme konusu boş bırakılırsa 1. bölümde o satır hiç yazılmaz; uydurma bir ifade eklenmez. Dosya bilgileri çekmecesinde yeni “İnceleme konusu (rapor gövdesi)” alanı var. Ayrıca İnceleme görünümündeki belirsiz “Görevlendirme / inceleme talebi” adı “Görevlendirme kapsamı ve sınırları” olarak netleştirildi.

## v2.353 — Kullanılmayan kod temizlendi (davranış aynı)

Bu sürümde ekranda, rapor çıktısında ve veride hiçbir şey değişmedi. Yalnız üretimde çağrılmayan yardımcı kod kaldırıldı ve paket sözleşmesini anlatan belge, gerçekten kullanılan fonksiyonla eşlendi. Amaç bakım kolaylığı ve ileride yanlış fonksiyonun kullanılması riskini azaltmaktır. Çalışma biçiminiz aynı kalır.

## v2.352 — Okunmayan ipucu satırı düzeltildi

Ses görünümündeki dosya yükleme alanının altında desteklenen biçimleri yazan ipucu satırı (WAV · MP3 · M4A · OGG · FLAC · AAC · MP4/MOV/WEBM · delil paketi) açık ve sepya temada çok soluk görünüyordu; okunabilirlik ölçütünün altındaydı. Renk artık tema renginden geliyor: satır üç temada da okunur. İçerik ve davranış değişmedi.

## v2.351 — Kurgusal demo paketi eklendi

Uygulamayı gerçek veri girmeden denemek için kurgusal bir demo paketi eklendi (sample_data/demo/AKIS_Demo_Kurgusal.akis). İçinde iki gerçek örnek ses kaydı (47,7 ve 38,9 saniye), 12 bölüm (onaylı, belirsiz okuma, bekleyen, anlaşılmadı + gürültü gözlemi), iki kaydı birbirine bağlayan konuşmacı eşleştirmesi (S1/S2 ve K1), üç soru ve cevap, kayıt kökeni, fizikî teslim/iade tutanağı ve üst yazı var. Paket üst bardaki “Paketten yükle” ile açılır. Kişi adları, dosya numarası ve konuşmalar tamamen kurgusaldır; gerçek dava verisi değildir.

## v2.350 — Boş tablolar ve eski yöntem metni düzeltildi

Veri yokken rapor artık boş tablo basmıyor: envanter, kayıt kökeni, konuşmacılar ve eklerde yalnız “kayıt yok” cümlesi yazılıyor; “—” satırları ve görünmez karakterler kaldırıldı. Böylece HTML, DOCX ve UDF aynı metni veriyor. Ayrıca yazılım desteği kullanılmadıysa “yararlandım” girişi ve doğrulama cümlesi basılmıyor; yalnız “bu dosyada yazılım desteğiyle elde edilmiş metin yok” deniyor. Önceki sürümlerde oluşturulmuş dosyalardaki eski yöntem metni (uzman düzenlemediyse) yeni bilirkişi anlatımına çevriliyor; elle yazılmış metne dokunulmuyor.

## v2.349 — Rapor dilinde kalan ifadeler tamamlandı

Önceki dil turunda kalan ifadeler düzeltildi: boş çözümleme durumu artık “otomatik konuşma tanıma” demiyor; delil edinmede dosya özetlerinin “hesaplanabildiği ölçüde” karşılaştırıldığı yazıyor; bütünlük girişi “bit düzeyinde bütünlüğü gösterir” yerine “karşılaştırma yapılmasına yarar” diyor; kısa özetin ayrıntıyla “aynı veriden üretildiği” belirtiliyor; teslim kontrolü ve konuşmacı kodu uyarıları zorunluluk yerine öneri dili kullanıyor; teknik tabloda “MODEL” yerine “KULLANILAN YAZILIM” yazıyor. Metinler Ayarlar’dan düzenlenebilir; bu değişiklikler yalnız varsayılan metinleri günceller.

## v2.348 — Rapor metinleri Ayarlar’dan düzenlenebilir

Ayarlar → “Kendi varsayılan metinlerim” artık 15 rapor metnini kapsıyor: inceleme yöntemi, sınırlılıklar, sonuç, kapsam beyanı, hukuki dayanaklar, gizlilik, bütünlük notu, yazılım desteği açıklamaları, WER ve ses düzeyi açıklamaları, teslim kontrolü notu ve gömülü metadata açıklaması. Metinler yalnız bu tarayıcıda saklanır, dosyaya yazılmaz; bölümü açık olan tüm raporlarda kullanılır. Her metin için “Uygulama varsayılanını yükle” ve “Bu metni varsayılana döndür” vardır; hukuki dayanak metninde doğrulanmamış mevzuat/standart künyesi eklenmemesi uyarısı durur. Tarafsızlık beyanı bilinçli olarak kapsam dışıdır.

## v2.347 — Rapor dili bilirkişinin anlatımına çekildi

Rapor metinleri artık yazılım terminolojisi yerine bilirkişinin kendi anlatımını kullanıyor. İnceleme yöntemi birinci kişiyle yazıldı; SHA-256 özeti yalnız hesaplandıysa gösterildiği koşullu olarak belirtildi. Otomatik çözümleme bölümünün başlığı “İnceleme ve çözümleme yöntemi” oldu; “ASR”, “yapay zekâ” ve “model çıktısı” ifadeleri ana anlatımdan çıkarıldı, yazılım desteği sade dille açıklandı. Kontrolü tamamlanmamış bölümlerin onaylanmış sayılmadığı açıkça yazıldı. İşlem günlüğü ve dosya özetlerinin neyi kanıtlayıp neyi kanıtlamadığı sınırıyla anlatıldı. Fizikî teslim metinlerinde imza/nüsha zorunluluk gibi sunulmuyor, bilinmeyen işlem bilinmiyor olarak yazılıyor. Gömülü metadata “cihaz beyanı” değil “dosyaya gömülü metadata” olarak anılıyor; ses düzeyi değerlerinin tahmini olduğu belirtiliyor. Metinler hukuki onay anlamına gelmez; danışman görüşü alınması gereken başlıklar belgede işaretlidir.

## v2.346 — Metin envanteri güvenilir hâle getirildi

Metin envanteri artık her metni doğru gösteriyor: nesneler “[object Object]” olarak basılmıyor, diziler okunabilir yazılıyor, fonksiyon değerleri kaynak kod olarak gösterilmiyor (dinamik metin sayılıyor). Üretici içine doğrudan yazılmış cümleler de taranıp listeye ekleniyor. Her metin için belge/bölüm, koşul, kim düzenleyebilir, tür ve durum (aktif/koşullu/kullanılmıyor) yazılıyor. Sürüm bilgisi sabit yazılmıyor, uygulamanın sürümünden okunuyor. Danışman listesindeki hukuki dayanak açıklaması metnin gerçek içeriğine göre düzeltildi. Görsel değişiklik yok.

## v2.345 — Yöntem, sınırlılık ve sonuç tek yerden düzenlenir

Aynı üç metin (inceleme yöntemi, teknik sınırlılıklar, sonuç) hem “İnceleme” görünümünde hem Rapor “Bölüm düzenle” panelinde düzenlenebiliyordu; ayrıca İnceleme’de alanlar boş görünürken rapora varsayılan cümle basılabiliyordu. Artık tek yer: Rapor görünümü → belgede bölüme tıkla → Bölüm düzenle. İnceleme görünümündeki “Yöntem ve değerlendirme” sekmesinde ikinci kopya yok; yerine kısa açıklama ve “Rapor’da aç” düğmeleri var. Varsayılanlar (yeni dosyada ne gelsin) Ayarlar’dan yönetilir.

## v2.344 — Metin listesi belgesi (danışmanlık için)

Görsel değişiklik yok. Uygulamadaki tüm rapor metinleri (künye, bölüm girişleri, beyanlar, gizlilik, hukuki dayanak, otomatik çözümleme sınırı, fizikî tutanak, üst yazı ve kısa etiketler) tek bir belgede toplandı: docs/METIN_ENVANTERI.md. Belgede her metnin nerede düzenlendiği ve hangilerinin hukuki beyan olduğu yazar. Belge koddan üretilir; metinler değişince otomatik denetim güncel olmadığını söyler.

## v2.343 — Kayıtlı metinlerim: tek tıkla alana ekle

Rapor bölümlerindeki metin alanlarının altında “Kayıtlı metinlerim” kutusu var. Yazdığınız metni kısa bir adla kaydedin; sonraki dosyalarda tek tıkla alana ekleyin. Kayıtlar yalnız bu tarayıcıda tutulur; dosyaya ve pakete girmez, birleştirmede çakışma üretmez. Ekleme metni alana YAZAR (kopya); canlı bağ yoktur, sonrası normal düzenlemedir. Alanda dosyaya kaydedilmiş metin varsa ekleme önce onay ister; silme de onay ister. Tarafsızlık beyanı için ayrı “Engel bulunmadığını yaz” düğmesi vardır (kişisel beyan).

## v2.342 — Kendi varsayılan metinlerinizi yazın

Ayarlar → “Kendi varsayılan metinlerim”: inceleme yöntemi, teknik sınırlılıklar ve sonuç metnini bir kez yazın; her yeni dosyada o metin gelir. Artık kod değişikliği gerekmez. “Uygulama varsayılanını yükle” ile mevcut metni alıp düzenleyebilirsiniz. Yazdığınız metin yalnız bu tarayıcıda saklanır (pakete girmez) ve dosyaya YAZILMAZ: alan boşsa basılır, siz yazınca dosyaya kaydedilir. Bölüm düzenleyicide metin varsayılandan geliyorsa “VARSAYILAN METİN” rozeti görünür; “Varsayılana dön” ile alan boşaltılır. Tarafsızlık beyanı bilinçli olarak buraya ALINMADI: kişisel beyandır, kendiliğinden dolmaz.

## v2.341 — Tarafsızlık beyanı 56.12 anlamına çekildi

Künyedeki alan artık “TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI”: 56.12 şablonunun istediği gibi “engel bulunmadığı” ya da varsa açıklama ve bildirilen merci yazılır. Alan taahhüt metni değildir; uygulama kendiliğinden beyan yazmaz, varsayılan boştur ve boşsa rapora satır basılmaz. İsterseniz “Engel bulunmadığını yaz” düğmesiyle hazır cümle alana girer (yalnız siz bastığınızda; dolu alan ezilmez). Sağ paneldeki eski “ekler · tarafsızlık” başlığı düzeltildi: ek alanı yoktur, ekler otomatik üretilir. Eski sürümden kalan görünmez “raporun ekleri” alanı birleştirmeden çıkarıldı; artık kimsenin görmediği bir alan için çakışma çıkmaz.

## v2.340 — Rapor içi ekler: ad ve biçim

Raporun ön bölümündeki ek listesi artık “RAPOR İÇİ EKLER” adını taşıyor; böylece üst yazıdaki EK-1/EK-2 belge setiyle karışmıyor. Liste “1. BAŞLIK · 2. BAŞLIK…” biçiminde kısaldı: “Rapor eki” öneki altı kez tekrarlanmıyor, künyedeki satır 259 yerine 199 karakter. Numara ve sıra değişmedi; EKLER bölümündeki başlıklar “Rapor eki N. …” olarak kalıyor. EKLER bölümü kapalıysa liste hiç yazılmaz; fizikî kayıt girilmemişse EK-1 yine listede kalır çünkü o ek “kayıt girilmemiştir” beyanını basar.

## v2.339 — Teslim kontrol listesi raporda (EK-5)

Raporun EK-5 “Son kontrol listesi” eki artık teslimden önce otomatik denetim yapan bir TESLİM KONTROLÜ tablosu taşıyor: dosya numarası, mahkeme, bilirkişi, inceleme konusu, kayıt ve bölüm durumu, kontrol bekleyen bölüm, konuşmacı ataması, SHA-256 doğrulaması, son teslim tarihi ve fizikî materyal iadesi. Her satırda DURUM yazar: Tamam · Eksik · Bilgi. “Bilgi” eksik değildir: alan isteğe bağlıdır ya da ölçüm yapılmamıştır; uydurma “Eksik” üretilmez. Tablo HTML, DOCX ve UDF çıktısında AYNI satırları basar; yazdırılan raporla birlikte gelir.

## v2.338 — Gecikme açılışta bildirilir

Son teslim tarihi geçmiş bir dosyayı açtığınızda uygulama artık açılışta kırmızı bir şeritle uyarıyor: hangi dosya, kaç gün gecikti ve son teslim tarihi ne. Şerit günde bir kez çıkar; kapatabilirsiniz ve “Dosyayı aç” ile Dosya sayfasına gidebilirsiniz. Başka dosyalar da gecikmişse adlarıyla sayılır. Tarih girilmemişse ya da okunamıyorsa uyarı çıkmaz; “bugün son gün” gecikme sayılmaz.

## v2.337 — Ölü kod ve yanlış yardım cümlesi düzeltildi

Görsel veya davranış değişikliği yok. Bölüm listesinde artık kullanılmayan öncelik rozeti üreteci ile kullanılmayan sayfa sayacı koddan kaldırıldı. Öncelik bilgisi bölüm detayının Durum satırındaki çipte durmaya devam ediyor. Yardım ekranındaki bir sürüm notu, öncelik rozetinin listede olduğunu söylüyordu; rozet v2.186’da detaya taşındığı için cümle düzeltildi. Bir test yalnız fonksiyonun varlığına baktığı için kaldırılmış özelliği “korunmuş” sayıyordu; test artık görünen yeri denetliyor.

## v2.336 — Rapor künyesi tek bölüm; alanlar tek tek kapatılabilir

Raporun ön bölümü sadeleşti: ayrıntılı künye ile künye alanları aynı bilgileri iki kez yazıyordu, artık tek RAPOR KÜNYESİ var. İskelette her künye/özet alanı tek tek açılıp kapatılabilir; kapatılan alan üç çıktıda da görünmez, veri silinmez. Keşif/inceleme tarihi yerine İnceleme tarihi kullanılır; uzmanlık alanı tam metinle gelir; raporun ekleri otomatik listelenir; kısa özet süreleri birimlidir.

## v2.335 — Toplu çözümleme kaç kaydın başarısız olduğunu söylüyor

Toplu çözümleme bittiğinde uygulama artık yalnız “tamamlandı” demiyor: kaç kaydın tamamlandığını ve kaç kaydın BAŞARISIZ olduğunu yazıyor; hata varsa uyarı kırmızı gösterilir. Paketten yükleme başarısız olduğunda da kritik uyarı verilir.

## v2.334 — Bozuk paket dosyası artık bildiriliyor

Paketten geri yükleme sırasında bir dosya okunamazsa uygulama artık sessizce atlamıyor: ekranın üstünde kapatılana kadar duran kırmızı şerit kaç dosyanın geri yüklenemediğini ve hangileri olduğunu söyler. Sağlam dosyalar alınmaya devam eder; bozuk dosyanın ham kaydı kurtarma alanında saklanır.

## v2.333 — Ses silinemezse artık görünür

Bir ses kaydı listeden kaldırıldığında dosya tarayıcı deposundan gerçekten silinemezse uygulama artık “kaldırıldı” demiyor: kaydın listeden kalktığını ancak sesin tarayıcıda kaldığını söyleyen kırmızı uyarı çıkar. Aynı kural kalıcı silme, test dosyalarını kaldırma ve fizikî belge kaldırma için de geçerlidir. Sesi tamamen kaldırmak için tarayıcı verilerini temizleyin.

## v2.332 — Ses yazılamazsa artık görünür

Tarayıcı deposu doluysa veya izin yoksa ses dosyası kalıcı depoya yazılamayabilir. Önceki sürümde uygulama yine “kayıt eklendi” diyor, ses ise sayfa kapanınca kayboluyordu. Artık yazma hatası kırmızı uyarıyla bildirilir; kayıt seçildiğinde kalıcı uyarı kutusu görünür ve paketten geri yüklemede yazılamayan ses “eksik ses” sayılır. Depolama alanını boşaltıp dosyayı yeniden ekleyin veya hemen paket oluşturun.

## v2.331 — Belge paketi Word kopyalarını da indiriyor

Üst yazı ekranındaki "⤓ Tüm belgeler (UDF + DOCX)" düğmesi artık her belgeyi İKİ biçimde tek ZIP'te indirir: .udf (Bilirkişi Portalı/UYAP için) ve .docx (Word kopyası). Paket içindeki belgeler.json her dosyayı ayrı satırda (sıra, EK numarası, tür, biçim, dosya adı, bayt, SHA-256) listeler; SHA256SUMS.txt her dosya için tek satır özet taşır. Bir belgenin bir biçimi üretilemezse paket eksik indirilmez; hangi belge ve biçim olduğu yazılır.

## v2.330 — Fizikî dosya teslim ve iade takibi

Mahkemenin fizikî olarak teslim ettiği dava dosyası ve USB/CD/DVD gibi materyaller artık Dosya bölümünde kaydedilir: teslim tarihi/saati, teslim eden görevli, klasör sayısı, dizi pusulası durumu ve her materyalin dıştan görünen özellikleri. İade aşamasında ilk liste aynen gelir; iade edilmeyen materyal açıkça uyarı olarak görünür ve hiçbir materyal kendiliğinden iade edilmiş sayılmaz. Teslim alma ve iade için ayrı UDF/DOCX tutanağı indirilebilir (imza alanlı); taranmış dizi pusulası ve imzalı tutanak kopyası dosyaya eklenir ve paket yedeğine girer. Dosya yalnız UYAP üzerinden incelendiyse bu bölüm boş kalabilir; zorunlu değildir. Uygulama e-imza üretmez.

## v2.329 — T.C. iki şablonda da; puntolar düzeltildi

T.C. satırı hem üst yazıda hem raporda, ortada, siyah ve sade yazılır (AKİS tasarım tercihi; mevzuat zorunluluğu değil). Üst yazının punto tabanı düzeltildi: gövde artık 12 punto (önceden ekranda 14 görünüyordu); muhatap 12, imza unvanı 12, sicil 11. Raporda T.C. artık kâğıt ölçeğini izler.

## v2.328 — Üst yazı Word çıktısı düzeldi

Üst yazının Word (.docx) çıktısı boş açılıyordu; dosya yapısı onarıldı, artık dolu açılır. Ayrıca karışıklık giderildi: T.C. satırı RAPORUN kapağında vardır (HTML/DOCX/UDF), ÜST YAZIDA yoktur — standart yalnız üst yazıyı kapsar. Üst yazı alt bilgisinde sayfa numarası basılmaz.

## v2.327 — Üst yazı standarda uydu (otomatik)

Üst yazı artık 12 punto Times New Roman, 15 mm kenar ve 1,25 cm ilk satır girintisiyle üretilir. Muhatap satırı, İlgi, tarih, imza bloğu ve ek listesi otomatik yazılır; T.C., Sayı ve hitap satırı kaldırıldı. İmza çizgisi varsayılan olarak yoktur (ıslak imza için anahtar var). Rapor biçimi üst yazıyı etkilemez.

## v2.326 — Ek listesi taşması düzeltildi

“Sayfa sayısı dipnotu” açıkken ek satırı sağ panelde taşıyordu; artık sığmayan araçlar alt satıra iner ve panel bozulmaz. Ayrıca dışarıdan gelen üst yazı standardı incelendi; uygulanabilir maddeler docs/ARSIV/UST_YAZI_STANDARDI_DEGERLENDIRME.md içinde listelendi.

## v2.325 — Tüm belgeler tek ZIP’te; sayfa tahmini

Üst yazı ekranında “⤓ Tüm belgeler (ZIP)” düğmesi üst yazıyı, raporu ve bütün belge eklerini tek dosyada indirir; içindeki belgeler.json sıra, tür ve sha256 bilgisini taşır. Ek listesinde “Sayfa sayısı dipnotu”nu açarsanız ≈ sayfa tahmini görünür (yalnız ekranda; UYAP/Word düzeni farklı sayfa üretebilir). Rapor içi ekler artık “Rapor eki 1, 2…” diye adlandırılır; üst yazının EK-1, EK-2… numaralarıyla karışmaz.

## v2.324 — Üst yazıya ek ekleyebilirsiniz (EK-2 teknik bilgiler)

Üst yazı sekmesindeki “Belge ekleri” panelinden ek ekleyin: “＋ Teknik bilgiler” seçtiğiniz bölümleri rapordan çıkarıp EK-2 yapar; “＋ Rapor içi ek” bir rapor ekini ayrı belgeye taşır; “＋ Serbest ek” başlık ve metinle yeni ek açar. Ekleri sıralayabilir, düzenleyebilir, tek tek UDF olarak indirebilir ve kaldırabilirsiniz. Aynı içerik hem raporda hem ekte bulunmaz; ek kaldırılınca bölümler rapora geri döner.

## v2.323 — Üst yazı ayrı belge oldu (rapor EK-1)

Rapor ekranında “Rapor | Üst yazı” sekmesi var. Üst yazı ayrı bir belge olarak UDF/DOCX indirilir; rapor onun EK-1’idir. “Üst yazı + rapor (2 dosya)” tek tıkla iki dosyayı indirir. Mahkeme, dosya numarası veya bilirkişi adı eksikse üst yazı üretilmez; eksikler yazılır. Raporun kendi çıktısı değişmedi.

## v2.322 — Etiket menüsü: kapanır, metni örtmez, metni silmez

Etiket menüsü artık segment listesine doğru (sola) açılır ve deşifre metni alanını örtmez. Hiç etiket seçmeseniz de üst ×, alt Kapat, Esc veya dış tıklama kapatır. “Etiketleri temizle” metni silmez; yalnız eklediğiniz [etiket] işaretlerini kaldırır (onay ister, Ctrl+Z ile geri alınır).

## v2.321 — Küçük ekranda ad ve etiketler kırpılmıyor

Küçük ekranda (telefon/tablet) ses kaydının adı artık kırpılmıyor; adın tamamı görünür ve gerekirse alt satıra iner. Özet ekranındaki istatistik etiketleri de kart dışına taşmıyor. Veri ve iş akışı değişmedi.

## v2.320 — Etiket menüsünde 30 etiket

Etiket menüsünde 30 etiketin tamamı var (12 gözlem kavramı dâhil); başlıkta “Etiket ekle · 30” yazar. Alt “Kapat” sabittir; üst ×, alt Kapat, Esc ve dış tıklama her durumda kapatır. 12 gözlem kavramı hem Etiket menüsünde (metne) hem “Gözlem işaretle” panelinde (rapora) bulunur.

## v2.319 — Görünür sürüm + tek tık yenile

Üst barda “⟳ vX.Y” düğmesi var: tıklayınca sayfa önbelleği kırarak yenilenir ve en son sürüm gelir. İlk sürüm denetimi hemen, sonra 30 sn’de bir. Hangi sürümde olduğunuzu üst bardan ve sol alttan görebilirsiniz.

## v2.318 — Etiket/gözlem envanteri ve menü kapatma

EK-5 gösterim anahtarı artık menüyle birebir: 18 metin etiketinin ve 12 gözlem işaretinin tamamı listelenir. Etiket menüsünde üstte/altta “Kapat”, dışarı tıklama/backdrop ve Esc kapatır; tarayıcının kendi arama ×’i gizlendi. Gözlem panelinde de “Kapat ×” var.

## v2.317 — Etiket menüsü kapatma ve sade gözlem şeridi

Etiket menüsünde “× Kapat” var; Esc, dış tıklama ve düğmeye tekrar basma da kapatır. “Metni temizle” artık onay ister; “Vazgeç” metni korur. Metin alanı ~3 satıra indirildi. Yan yana 8 gözlem düğmesi kaldırıldı: tümü “Gözlem işaretle” panelinde, etkin işaretler alt şeritte çip olarak görünür.

## v2.316 — Etiket ve gözlem menüleri düzeltildi

Menüler artık kutunun içinde kırpılmıyor; görünür alana oturuyor ve sayfa sağa kaymıyor. Solda “Etiket ekle” (metne), sağda “Gözlem işaretle” (rapora GÖZLEM sütununa). 18 metin etiketi; 12 gözlem işareti ayrı menüde, yinelenenler kaldırıldı.

## v2.315 — Dosya görünümü (ayrı sayfa)

Soldaki “Dosya” artık ayrı bir sayfa açar: künye, taraflar, teslim durumu ve tamamlanacaklar tek ekranda. Düzenleme yine sağdaki çekmecede yapılır (form kimlikleri çoğaltılmaz). “✎ Düzenle” çekmeceyi açar; “Git ›” ilgili görünüme geçer; “Rapor kontrolü →” raporu Kontrol modunda açar.

## v2.314 — Yeni gözlem işaretleri

Duyulmuyor (ses yok/kısık), uzaktan/zayıf konuşma, bozuk ses/artefakt ve dil değişimi eklendi (toplam 12). 8 birincil düğme görünür; kalan 4 “Gözlem” panelinde (panel tümünü gösterir). “Duyulmuyor” teknik bir gözlemdir; “Anlaşılmadı” kontrol durumundan ayrıdır.

## v2.313 — Hızlı etiket sözlüğü genişledi

“Hızlı ekle” menüsü gruplu ve aranabilir oldu; 30 etiket var. “[duyulmuyor]” (ses yok/kısık) ile “[anlaşılmaz]” (ses var, kelimeler seçilemiyor) ayrıldı; “Anlaşılmadı” bölümün kontrol durumudur. “[belirsiz]” etiketi yoktur: belirsizlik Belirsiz okuma durumudur. Son kullanılan 5 etiket hatırlanır.

## v2.312 — Teslim tarihi ve kalan gün

Görevlendirme tarihi + verilen süre girilince son teslim tarihi otomatik hesaplanır (elle yazılan korunur). Özet ekranında ve durum çubuğunda “N gün kaldı / N gün gecikti” görünür; gecikme ve “rapor tarihi > son teslim” metinle uyarır. Ray’a “Dosya” girişi eklendi.

## v2.311 — Terim/konu listesi (isteğe bağlı)

Rapor iskeletinde “TERİM VE KONU LİSTESİ” bölümü var (varsayılan kapalı). Açınca transkriptte en az 2 kez geçen anlamlı sözcükler ve geçiş sayıları yazılır; özet değil, tarama yardımcısıdır.

## v2.310 — Kurumsal kâğıt biçimi

Rapor kâğıdı kurumsal görünüme kavuştu: bölüm alt kuralı, tablo çerçevesi + başlık ayırıcı, çerçeveli imza bloğu, alt bilgi çift çizgi. Yalnız görsel; metin ve üç çıktının içeriği değişmez.

## v2.309 — Gömülü metadata tüm dosyada

“Dosyadan oku” artık büyük dosyada metadata’yı sondan da arar (ID3v1 / MP4 moov). Baş 8 MB + gerekirse kuyruk 4 MB. Sonuç yine cihaz beyanıdır; doğrulanmış kayıt zamanı değildir.

## v2.308 — Kanıt zaman çelişkisi uyarısı

Gömülü metadata (beyan) kayıt tarihi, dosyanın değişiklik zamanından (gözlem) belirgin biçimde sonra ise “Kayıt bilgileri”nde ⚠ uyarı ve rapor hazırlığında madde çıkar. Bu bir kanıt değil, dikkat işaretidir; tarihler çözülemezse uyarı verilmez.

## v2.307 — Soru ↔ bölüm önerisi

Sorular kartında “İlgili bölümleri öner”: soru metniyle anlamlı sözcük örtüşen bölümleri (zaman + alıntı + örtüşme sayısı) listeler; “Ekle” ile zaman damgalı dayanak bağlanır. Otomatik bağlama yok; yalnız gözlenebilir kelime örtüşmesi.

## v2.306 — Satır menüsünde konuşmacı işlemleri

Bir bölüm satırının ⋮ menüsünde artık “≈ Konuşmacıyı tahmin et” ve “Konuşmacı” seçicisi var; çözümleme işlemleriyle aynı yerde. Tahmin öneridir; onaylamadan atama değişmez.

## v2.305 — Bölüm ↔ konuşmacı tablosu

Konuşmacılar sekmesinde her bölümü zaman · kısa metin · konuşmacı seçici · ≈ öneri olarak tek listede görürsünüz. Atama satırdan yapılır; Deşifre’ye gitmeye gerek yok. Filtre: Tümü · Atanmamış · Otomatik.

## v2.304 — Konuşmacılar kendi sekmesinde

Kayıt kartı artık 4 sekme: Deşifre · Konuşmacılar · Ölçümler · Kayıt bilgileri. Konuşmacı işi (ön-atama, tahmin, perde, tutarlılık) kendi sekmesinde; sinyal ölçümleri “Ölçümler” (eski “Analiz”) sekmesinde. Davranış değişmedi.

## v2.303 — Konuşmacı yöntem notu (isteğe bağlı)

Rapor araç çubuğunda “Konuşmacı yöntem notu raporda görünsün” anahtarı var (varsayılan kapalı). Açarsanız ve otomatik konuşmacı ön-ataması kullanıldıysa, Konuşmacılar bölümüne dürüst bir yöntem cümlesi eklenir; aksi hâlde yazılmaz.

## v2.302 — Bölüm bazında konuşmacı tahmini

Bölüm detayında “≈?” ile bu bölümün konuşmacısını mevcut konuşmacıların ses örnekleriyle karşılaştırıp öneri alırsınız (≈ S2 · 0.91). Siz “Uygula” demeden atama değişmez; belirsiz eşleşme işaretlenir. Bu bir öneridir, kimlik tespiti değildir.

## v2.301 — Konuşmacıları otomatik ön-atama

Konuşmacılar panelinde “Konuşmacıları önceden belirle (otomatik)” ile boş bölümlerin konuşmacısı ses benzerliğine göre S1, S2… olarak ön-atılır. Bu bir ÖNERİdir (anonim benzerlik; kimlik tespiti değil); dinleyip düzeltirsiniz, mevcut atamalar korunur, Ctrl+Z ile geri alınır.

## v2.300 — Soru dayanağı: bölümlere bağlayın

İnceleme → Sorular kartında her soruya zaman damgalı bölüm bağlayabilirsiniz: bölüm seçip “＋ Bölüm ekle”. Raporun “Dayanak” satırı serbest notu ve bağlanan bölümleri (kayıt · zaman aralığı · alıntı) yazar; bağ çözülemezse yazılmaz.

## v2.299 — ↑↓ alt bölümleri birlikte taşır

İskelette bir bölümü ↑↓ ile taşıdığınızda alt bölümleri de birlikte hareket eder; sıra artık sessizce geri alınmaz. Aynı düzeyde taşınacak komşu yoksa uygulama nedenini söyler (başka düzeye taşımak için sürükleyin).

## v2.298 — EKLER de bir grup olarak alt bölüm olabilir

EKLER’i başka bir bölümün altına sürükleyebilirsiniz; EK-1… içerikleriyle birlikte alt grup olur (1.1 / A.1). Gövde bölümlerini EKLER’in altına bırakmak için EK düğmesini kullanın; bu, bölümü EK olarak basar.

## v2.297 — Bölümleri birbirinin altına taşıyabilirsiniz

İskelette bir bölümü başka bir bölümün ortasına bırakın: alt bölüm olur (1.1, 1.1.1 / A.1). Üst/alt kenara bırakın: aynı düzeyde sıralanır. Derinlik sınırsızdır; döngü engellenir. ↑↓ korunur.

## v2.296 — Rapor bölümlerini sürükleyerek sıralayabilirsiniz

İskelette bölümü ve ekleri sürükleyip bırakarak sıralayın. ↑↓ düğmeleri ve klavye erişilebilirliği korunur. Arama/kategori/“Yalnız açık” filtresi açıkken sürükleme kapalıdır; sıra değişikliği Ctrl+Z ile geri alınır.

## v2.295 — Tablo sütun başlıklarını düzenleyebilirsiniz

Kontrol → Rapor alanları panelinde her sütunun yanındaki başlık girişiyle tablo başlığını değiştirin. Boş bırakılırsa varsayılan başlık kullanılır. Veri değişmez; üç çıktı aynı başlığı basar.

## v2.294 — Konuşmacı süreleri ayrı bölüm

Konuşmacı süreleri tablosu artık “Konuşmacılar” içinde değil, ayrı bir bölüm olarak basılır. Bölüm iskeletinden ayrı açılıp kapatılabilir ve sıralanabilir; içerik aynıdır.

## v2.293 — Dosyalar arası kişiler artık Dosya bilgileri çekmecesinde

Kişiler (K) paneli Analiz sekmesinden Dosya bilgileri çekmecesine taşındı. Kişi ekleme, düzenleme ve silme orada. Kayıt kartındaki “Aynı kişi” bağlantısı yerinde. Silme onay ister; bağlı konuşmacı, ses ve metin KORUNUR, yalnız eşleştirme kalkar.

## v2.292 — Atanmamış bölümler benzer sese göre gruplanıyor

Ses gömme ölçümünde atanmamış bölümler “Grup A · N bölüm” olarak listelenir. Her grupta Git ve Ata var; hedef konuşmacıyı seçip Ata dersiniz. Onay ister, Ctrl+Z ile geri alınır ve günlüğe yazılır. Otomatik atama yoktur; bu bir benzerlik işaretidir, kimlik tespiti değildir.

## v2.291 — Bölümü EKLER altına taşıyabilirsiniz

Her gövde bölümünün yanındaki “EK” düğmesi bölümü gövdeden çıkarıp EKLER altında “EK-N. <başlık>” olarak basar; alt başlıklar EK-N.1 olur. İçerik aynı kalır, üç çıktı da aynı. “G” düğmesi gövdeye geri alır; Ctrl+Z ile geri alınır. Ses/deşifre kanıtı etkilenmez.

## v2.290 — Tek EKLER bölümü: boş “EKLER” listesi kaldırıldı

Rapor artık tek EKLER bölümü içerir; EK-1…EK-N içerikleri orada. Boş EKLER listesi varsayılan kapandı. İsterseniz “Ek listesi (başlıklar)” bölümünü açarak yalnız ek başlıklarını listeleyebilirsiniz. EKLER bölümü varsayılan açık. Eski kayıtlarda boş liste açıksa tercih EKLER bölümüne taşınır; veri kaybı olmaz.

## v2.289 — Tüm bölümler numaralı; “veri yok” artık nedenini söylüyor

Numara artık çizilen her gövde bölümüne verilir (1,2,3… veya A,B,C…); içindekilerde “–” işareti kalktı. Bir bölüm açık ama verisi yoksa iskelette “veri yok” rozeti çıkar ve nedenini söyler. Örnek: WER için referans metin ve model çıktısı gerekir; yoksa rapora girmez, uydurma ölçüm yazılmaz. Numarasız mod seçilirse hiç numara yazılmaz.

## v2.288 — Rapor düzeninizi profil olarak kaydedebilirsiniz

Rapor iskeletinde “Profiller” satırı var: “＋ Bu düzeni kaydet” ile bölüm görünürlüğü, sıra, başlıklar, numara biçimi ve tablo alanları saklanır. Sonra profili seçip “Uygula” dersiniz; onay ister ve Ctrl+Z ile geri alınır. Ses/deşifre kanıtı ve serbest blok metni profile GİRMEZ. Yerleşik/otomatik profil yoktur; yalnız sizin kaydettikleriniz kullanılır.

## v2.287 — Kendi rapor bölümünüzü ekleyebilirsiniz (başlık + metin)

Rapor iskeletinin gövdesinde “＋ Bölüm ekle” var. Başlık ve metni yazıp Kaydet dersiniz; bölüm diğerleri gibi açılır/kapanır, ↑↓ ile sıralanır ve HTML/DOCX/UDF çıktısına girer. İçindekilerde “– Başlık” olarak görünür (numarasız). Başlık veya metin boşsa rapora girmez. Bölümü × ile silersiniz; onay ister ve Ctrl+Z ile geri alınır. Ses/deşifre kanıtı etkilenmez.

## v2.286 — Hazır profil düğmeleri kaldırıldı; bölüm kümesi sizin

Rapor iskeletindeki Yalın/Standart/Tümü/56.12 düğmeleri kaldırıldı. Bölümleri tek tek açıp kapatır, ↑↓ ile sıralarsınız. Mevcut raporların bölüm kümesi değişmedi; eski profiller otomatik uygulanmaz. Başlıkları kalemle düzenleme ve numara biçimi (1,2,3… · A,B,C… · numarasız) v2.285’teki gibi çalışmaya devam eder.

## v2.285 — Bölüm başlıklarını kendiniz yazabilirsiniz; numaralar A, B, C… olabilir

Rapor iskeletindeki her bölümün yanında kalem (✎) var: başlığı yazıp Enter ile uygularsınız, Esc ile vazgeçersiniz. Yeni başlık önizlemede ve HTML/DOCX/UDF çıktısında aynı yazılır. Numaralar artık üç biçimli: 1, 2, 3… · A, B, C… · numarasız. İçindekiler ve alt başlıklar da aynı biçimi izler. Düzeltme: numarasız seçildiğinde alt başlıklar hâlâ "5.1" yazıyordu; artık onlar da numarasız ve kapalı bölüm numara uydurmuyor.

## v2.284 — Rapor numaraları artık sizin elinizde; "Git" düğmeleri çalışıyor

Rapor iskeletinin üstünde "Numaralar" anahtarı var: kapatırsanız tüm başlıklar ve İÇİNDEKİLER numarasız yazılır (isterseniz numarayı bölüm metnine kendiniz yazarsınız). Açıkken ana bölümler 1,2,3… numara alır; alt bloklar içindekilerde "–" ile gösterilir. Ayrıca "Git" düğmeleri onarıldı: hangi sekmede olursanız olun Deşifre sekmesine geçip bölümü açar. Her kaydın altındaki tablolar artık kısa etiketlerle tanıtılır ("Konuşmacılar (bu kayıt)" · "Deşifre (zaman damgalı)").

## v2.283 — Rapor bütünlüğü: numara boşluğu, atanmamış bölüm, KAYIT sütunu

Gerçek uçtan uca raporda ölçülen dört sorun giderildi: (1) numaralar 5 → 7 atlıyordu ("Cevaplar" açık ama soru yokken çizilmiyordu); artık numaralar bitişik. (2) 68 bölümlük kayıtta konuşmacı tablosu yalnız 13 bölüm gösteriyordu; artık "— Konuşmacı belirtilmedi (55 bölüm)" satırı var. (3) Aynı S1/S2 kodları kayıtlar arasında tekrarlandığı için konuşmacı tablolarına KAYIT sütunu eklendi. (4) Süresi bilinmeyen dosyada "00:00:00" yerine "Bilinmiyor" yazılır; ses çözme hatası Türkçe açıklanır. Ayrıca içindekilerde numarasız satırlar "–" ile alt blok olarak işaretlenir ve boş gerekçeli sonuç için hazırlık uyarısı çıkar.

## v2.282 — Rapor sütunlarında KOD/ETİKET ayrıldı; analiz alanı sadeleşti

Kanıt ve konuşmacı tablolarında "S1 · Kiracı" tek hücredeydi; artık KOD ve ETİKET ayrı sütunlar ve "Rapor alanları" panelinde 3 yeni grup var (konuşmacı tablosu · konuşmacı süreleri · kayıt konuşmacı tablosu). Ayrıca Deşifre sekmesindeki analiz alanı sadeleşti: görünür ipucu satırı kalktı (tam metin ipucunda), imleç zamanı/zoom/"Sığdır" tuvalin üstüne taşındı, Döngü düğmesi 🔁 oldu ve ayrı "İş" satırı "Durum" satırına katıldı. Metin alanı büyüdü, panel kaydırması azaldı.

## v2.281 — Raporda konuşmacı KODU ve ETİKETİ ayrı sütunlar

Kanıt tablosunda ve konuşmacı tablolarında "S1 · Kiracı" tek hücredeydi; artık KOD ve ETİKET AYRI sütunlar. Böylece mahkeme kodu ve adı ayrı okur, siz de ayrı açıp kapatabilirsiniz. "Rapor alanları" paneline üç yeni grup eklendi: Konuşmacı tablosu · Konuşmacı süreleri · Kayıt konuşmacı tablosu. Eski kayıtlarda kapatılmış "konuşmacı" sütunu iki yeni sütuna taşınır (kapalı kalır). Veri değişmez; yalnız gösterim/sütun tercihi.

## v2.280 — Gömme paneli konuşmacı yokken de görünüyor

Konuşmacı etiketi henüz girilmemiş kayıtta "Ses gömme ölçümü" paneli gizleniyordu; oysa panelin bir işi de atanmamış bölümler için "hangi konuşmacıya benziyor" önerisi üretmek. Artık panel her durumda görünür; karşılaştırma için konuşmacı gerektiğini açıkça söyler. Ölçüm yine yalnız sizin tetiklemenizle çalışır; indirme onayı sorulur ve hiçbir atama otomatik değişmez.

## v2.279 — Konuşmacı gömme ölçümü: "bu bölüm gerçekten bu kişi mi?"

Konuşmacılar panelinde yeni "Ses gömme ölçümü" bloğu var. Konuşmacı doğrulama modeli (WavLM-SV, q8, yaklaşık 97 MB; isteğe bağlı, bir kez indirilir ve her oturumda onay sorulur) her bölümün atandığı konuşmacıya benzerliğini ölçer. Belirgin çelişki listede "⚠ gömme" rozetiyle, panelde "kendi profiline 0,67 · S1 profiline 0,99" satırıyla görünür; atanmamış bölüm için öneri yazılır. Bu bir BENZERLİK ölçümüdür, kimlik tespiti değildir ve hiçbir atama otomatik değişmez. Perde ölçümünün aksine benzer perdeli iki kişiyi ayırabilir; yine de karar sizindir.

## v2.278 — Koyu temada okunmayan metinler düzeltildi

Üç tema × dört görünümde her metnin HESAPLANAN rengi ölçüldü: yedi öğe WCAG AA altındaydı (ör. soru sekmesi etiketi koyu temada 1.53:1, klavye etiketi 1.94:1, dışa aktarma notu 1.91:1). Hepsi sabit renk taşıyordu; artık tema token'ı kullanıyor. Yeni tarama: ihlal 0. Görünür davranış değişmedi; yalnız bu metinler üç temada da okunur.

## v2.277 — Kayıt adı artık tam görünüyor (ve koyu temada okunuyor)

Ses/video listesinde uzun dosya adları üç noktayla kısaltılıyordu: ölçümde adın %60'ı gizliydi. Ad artık SARAR; tamamı görünür (satır, adın uzunluğu kadar uzar). Ayrıca adın rengi temaya bağlandı: koyu temada kontrast 1.38:1 idi (okunmuyordu), şimdi 12.7:1. Görünür başka bir davranış değişmedi.

## v2.276 — Depo hijyeni: kökte rapor/medya yayınlanmaz

Kök dizin herkese açık yayınlandığı için rapor çıktıları ve referans şablonlar oradan çıkarıldı (şablonlar docs/kaynak/ altına taşındı; sizin rapor dosyanız bilgisayarınızdan SİLİNMEDİ, yalnız depodan çıkarıldı). Yeni bir nöbetçi test, köke rapor/medya dosyası eklenirse sürümü durdurur. Örnek UDF güncel kodla yeniden üretildi (kelime/tarih içinde görünmez karakter yok) ve üç ölü fonksiyon kaldırıldı. Görünür davranış değişmedi.

## v2.275 — Silinen ses artık bellekte kalmıyor

"Kalıcı sil" ses dosyasını diskten siliyordu ama tarayıcıdaki çalma adresini (blob URL) bırakmıyordu; silinen ses, sayfa yenilenene kadar çalınabiliyor ve "kayıt geri geldi" izlenimi veriyordu. Artık silme ses motorunu kapatır, adresi iptal eder ve veriyi siler. "Test dosyalarını kaldır" da aynı temizliği yapar.

## v2.274 — Aynı bölüm artık iki konuşmacıda görünmüyor

Bölüm S1'e atanmışken "＋ Yeni konuşmacı" düğmesi bölümün ADINI yeni kişiye yazıyor, KİMLİĞİNİ eskisinde bırakıyordu. Bu yüzden rapor tek bir bölümü hem S1 hem S2 satırında gösteriyor, "bölüm" sayıları toplamı gerçek sayıyı aşıyordu (yenilemeden sonra da kalıcı). Artık atama ad + kimlik birlikte yazılır: her bölüm TEK konuşmacıda görünür. "＋ Bölüm" de mevcut konuşmacıyı kullanır (gereksiz "Konuşmacı 2" satırı oluşmaz). Eski sürümlerde bozulmuş kayıtlar açılışta onarılır; paketten yükleme arşivle aynı normalize kuralını kullanır.

## v2.273 — Her kaydın konuşmacıları artık TABLO (kim konuştu tek bakışta)

Raporun "Kayıt bazında bulgular" bölümünde her kayıt için konuşmacı TABLOSU verilir: KOD · KONUŞMACI · BÖLÜM · SÜRE · İLK – SON (dosyalar arası kişi bağlıysa ayrıca KİŞİ sütunu). Böylece mahkeme dosyayı incelerken o kayıtta kimin konuştuğunu düz metinden değil tablodan görür. Ayrıca Konuşmacılar bölümündeki yinelenen S/K cümlesi kaldırıldı: açıklama tek paragraf.

## v2.272 — İki yeni gözlem işareti: yankı ve kesinti

Bölüm gözlem düğmelerine "yankı" ve "kesinti" işaretleri eklendi (tam adları yardım listesinde). Bu işaretler raporun GÖZLEM sütununa yazılır ve EK-5 gösterim anahtarında tanımları otomatik görünür. İşaretler ölçüm değil, uzman gözlemidir; eski kayıtlar işaretsiz (false) açılır.

## v2.270 — WER artık ölçülebilir: referans metin alanı ve neden-ölçülemedi açıklaması

Dinleme sekmesinde "WER — çözümleme doğruluğu (referans varsa)" bölümü var. Referans metni yazınca WER kendiliğinden hesaplanır (modelin HAM çıktısı ile karşılaştırılır). Referans yoksa ya da kayıt henüz çözümlenmediyse tablo çizilmez ve NEDENİ yazılır. Ölçümler bloğuna "WER (referans)" çipi eklendi. Eskiden referans girilecek alan olmadığı için WER tablosu gerçek dosyalarda hiç oluşmuyordu.

## v2.269 — Analiz sekmesi düzenlendi: tek düğme, durum çipleri, spektrogram beyanı

Dinleme sekmesinin başında "Ölçümler" bloğu var: her ölçümün durumu (yapıldı · saat / yapılmadı) ve tek "Tüm ölçümleri yap" düğmesi (seviye → konuşmacı perdesi → ses tutarlılığı, sırayla). Spektrogram bir ÖLÇÜM değil UZMAN BEYANIDIR; toplu ölçüme katılmaz. ÖNEMLİ DÜZELTME: bölümü açmak spektrogramı artık "incelendi" diye işaretlemiyor; beyan yalnız "Spektrogramı göster" düğmesiyle verilir. Köken/teslim alanları (beyan) "Kayıt bilgileri" sekmesine taşındı.

## v2.268 — Rapor netliği: süre tablosu ayrıldı, gösterim anahtarı üç tablo

Konuşmacı tablosunun NOT hücresi artık sıkışmıyor: süre ve ilk–son duyulma AYRI "Konuşmacı süreleri" tablosunda (KONUŞMACI · BÖLÜM · SÜRE · İLK – SON) ve altında tek satır açıklama var. EK-5 gösterim anahtarı üç tabloya ayrıldı: konuşmacı kodları (S/K) · metin işaretleri · gözlem işaretleri. Gözlem tablosu uygulamadaki bayraklardan OTOMATİK üretilir; yeni bayrak eklenince anahtar kendiliğinden güncellenir. Okuma metninde de her kaydın başında "Bu kaydın konuşmacıları" satırı yazılır.

## v2.267 — S ve K kodları artık açıklanıyor (kayıt içi / dosyalar arası)

S1, S2… KAYIT İÇİ etiketlerdir: her kayıtta S1'den başlar, kayıtlar arasında aynı kişiyi göstermez. Bölüm listesinin üstünde "Bu kaydın konuşmacıları: S1 · Kiracı (12) · S2 · …" satırı çıkar; konuşmacı panelinde alanlar "Kayıt içi kod (S)" ve "Dosyalar arası kişi (K)" olarak adlandırıldı. Raporda hem Konuşmacılar bölümünde S/K paragrafı hem her kaydın başında o kaydın konuşmacı listesi yazılır; EK-5 gösterim anahtarına S ve K tanımları eklendi.

## v2.266 — Rapor konuşmacı tablosu: süre ve ilk–son duyulma

Raporun "Konuşmacılar" tablosunda BÖLÜM / NOT hücresi artık kayıt adı ve bölüm sayısının yanında "toplam 00:25 · 00:00:00.000 – 00:01:10.000" bilgisini taşır. Dosyalar arası kişide bu değerler bağlı kayıtların TOPLAMIDIR. Böylece rapor, konuşmacıların hangi aralıkta ve ne kadar duyulduğunu kendi içinde açıklar; ayrıntılı kanıt tablosu değişmez.

## v2.265 — Ses tutarlılığı ölçümü: yanlış etiketlenen bölüm görünür

Konuşmacılar panelindeki "Ses tutarlılığını ölç" bölüm bazında perde (f0) ölçer ve atandığı konuşmacının profiliyle karşılaştırır. Atandığından belirgin sapan bölümler listede "⚠ ses" ve panelde "Bölüm N · 210 Hz · atandığı profili 110 Hz · en yakın: S2" olarak görünür; "Git" ile bölüme gidilir. Ardışık bölümlerde ani perde sıçraması "konuşmacı değişmiş olabilir" diye işaretlenir. HİÇBİR ATAMA OTOMATİK DEĞİŞTİRİLMEZ; bu kimlik tespiti değil, perde tahminidir.

## v2.264 — Konuşmacı "doğrulandı" kilidi

Konuşmacı kartında "Doğrulandı (kilitle)" işareti var. İşaretlenince etiket/rol/cinsiyet/yaş/not alanları ve Sil düğmesi kilitlenir; raporda "doğrulandı" notu çıkar, kart yeşil kenarla işaretlenir. Kilit yalnız KÜNYEyı korur: bölüm onayı değildir ve "Kontrol" sütununu etkilemez. İşlem geri alınabilir (Ctrl+Z) ve delil günlüğüne yazılır. Paket birleştirmede doğrulama aktarılır.

## v2.263 — Konuşmacı atama hızlandı: Alt+1…9 · örnek dinle · tümünü dinle

Dinlerken Alt+1…9 ile aktif bölüme o sıradaki konuşmacıyı atarsınız (S1, S2…). Atama adı ve kimliği birlikte yazar; kontrol durumunu değiştirmez. Konuşmacı kartında "▶ Örnek dinle" ilk bölümden en çok 3 saniye çalar, "▶ Tüm bölümlerini dinle" o konuşmacının bölümlerini sırayla çalar (elle çalma veya ⏹ iptal eder). Kartta bölüm sayısı, toplam süre ve ilk–son duyulma görünür.

## v2.262 — Konuşmacı kodu artık salt-okunur; çakışma engelleniyor

S1/S2 kodu KİMLİKTİR ve artık düzenlenemez; görünen adı (etiket) değiştirmeye devam edersiniz. Aynı kod iki konuşmacıya verilmişse (eski/elle düzenlenmiş kayıt) Konuşmacılar panelinde kırmızı uyarı çıkar ve "Çakışan kodları düzelt" ile tek tıkla giderilir: ilk konuşmacının kodu korunur, diğerleri sıradaki boş koda taşınır. İşlem geri alınabilir (Ctrl+Z) ve delil günlüğüne yazılır. Rapor hazırlığında "Aynı kod birden çok konuşmacıda" ENGELSEYEN madde olarak görünür; rapor da uyarır.

## v2.261 — Rapor parçaları ayrı ayrı alınabilir

Rapor iskeletinde "kayıt bazında bulgular", "soruların cevapları" ve "teknik sınırlılıklar" artık ayrı bölümlerdir: her birini tek tek açıp kapatabilir, sırasını değiştirebilirsiniz. Yeni "Orijinalin korunması ve bütünlük kaydı" bölümü (kapalı) SHA-256, doğrulama durumu ve delil zincirini yazar. "56.12 Ana Şablon" düğmesi artık sırayı da uygular. Varsayılan sırada ölçümler ve inceleme özeti sonuçtan ÖNCE gelir; EKLER bölümü gerçek ekleri listeler. Numaralar değişti: sonuç artık sonda.

## v2.260 — OpenOffice/LibreOffice tablo sola çıkıntısı giderildi

Word (DOCX) tablolarında hücre yatay dolgusu 0 yapıldı; dolgu paragraf girintisiyle verilir. Böylece tablo kenarlığı metin marjıyla aynı hizada başlar (LibreOffice/OpenOffice'ta "sola çıkıntı" beklenmez). UDF zaten hizalıydı.

## v2.259 — DOCX tablo hizası, ana bölümler yeni sayfa, PDF düğmesi

Word (DOCX) tabloları artık metin genişliğine oturur (önceden sabit 9000 twip idi; 15 mm marjda metinden dardı). Her ana bölüm (1–7) ve ekler yeni sayfadan başlar. "Yazdır" düğmesi "PDF / Yazdır" oldu: yazdırma penceresinde Hedef: PDF olarak kaydet; üst bilgi/alt bilgi (site adı, URL) kapalı olsun. Ayrı PDF motoru yoktur (dürüst sınır).

## v2.258 — Sayfa ayırımı: tablo satırı bölünmez + ekler yeni sayfadan

Word (DOCX) tablolarında satırlar sayfa sonunda bölünmez (hücre ortadan kesilmez); tablo başlığı yeni sayfada yinelenir. Ekler (EK-1…) DOCX, UDF ve yazdırmada yeni sayfadan başlar. Kapak zaten ayrı sayfadadır. Sayfa kırılması yine UYAP/Word/tarayıcı motoruna bağlıdır; biz yalnız mantıklı noktalara sayfa sonu koyarız.

## v2.257 — UDF kenar boşluğu birim hatası düzeltildi (mm → punto)

UDF kenar boşluklarını punto (1/72 inç) saklar: boş doküman 42,525 pt = 15 mm = 1,5 cm. Biz mm değerini ham yazıyorduk; UYAP "20" değerini 20 pt = 7 mm sanıp dar gösteriyordu. Artık mm puntoya çevriliyor; varsayılan 15 mm (1,5 cm) = boş dokümanla aynı. Mevcut dosyada değer ne ise doğru genişlikte görünür; boş şablonla birebir için panelden 15 yapın.

## v2.256 — Kenar boşluğu artık UYAP boş dokümanıyla aynı (42,5 mm)

UYAP editörden açılan boş dokümanın kenar boşluğu 42,5 mm; bizim ürettiğimiz UDF 20 mm idi (uygulama boş şablonun marjını eziyordu). Artık varsayılan 42,5 mm ve UDF/DOCX/PDF aynı genişlikte. Mevcut dosyada değer eskisi gibi kalır; Rapor biçimi panelinden 42,5 yapın. 0,5 mm adımlarla 10–50 mm ayarlanabilir.

## v2.255 — Kenar boşluğu: varsayılan 25 mm, üç çıktıya uygulanır

UDF kenar boşluğu "Rapor biçimi → kenar boşluğu"ndan gelir ve boş UYAP şablonunun kendi marjını (~42,5 mm) geçersiz kılar; boş şablondan farklı görünmesinin nedeni budur. Yeni dosyalarda varsayılan 25 mm oldu (okunaklı/resmî denge) ve UDF/DOCX/PDF aynı değeri kullanır. Mevcut dosyada değer eskisi gibi kalır; Rapor biçimi panelinden 10–50 mm ayarlayın.

## v2.254 — UDF/DOCX/PDF artık aynı yazı tipinde (varsayılan Times New Roman)

Üç çıktıdaki en görünür fark yazı tipiydi (UDF Times, DOCX/PDF Arial). Artık rapor biçimindeki yazı tipi ÜÇ çıktıya da uygulanır ve varsayılan Times New Roman'dır (resmî). İsterseniz Arial/Segoe seçin; üçü de değişir. Kenar boşlukları zaten 20 mm. Motorlar farklı olduğu için pixel-pixel aynılık beklenmez; hedef aynı içerik + aynı font + aynı marj + aynı başlık hiyerarşisidir.

## v2.253 — Rapor kâğıdı daha resmî görünüyor

Rapor önizlemesi/yazdırma kurumsal biçime yaklaştı: kapakta çerçeveli başlık bandı, bölüm başlıklarında sol vurgu, tablolarda zebra satırlar, imza üstünde çizgi. Yazdırmada tablo satırları bölünmez, tablo başlığı her sayfada yinelenir. Metin değişmedi; UDF/DOCX aynı metni üretmeye devam eder.

## v2.252 — UDF: saat/metin/sözcük artık kesinlikle görünmez karaktersiz

UDF tablolarında görünmez karakter (U+200B) artık YALNIZ 48+ karakterlik saf hex dizilerde (SHA-256) satır kırma için bulunur. Zaman kodları, tarihler, deşifre metni ve uzun sözcükler tamamen temizdir. (Hash'i tercihen uygulamadan kopyalayın.)

## v2.251 — UDF'te deşifre metnindeki görünmez karakterler temizlendi

UDF tablo hücrelerinde her 8 karakterde bir görünmez karakter (U+200B) ekleniyordu; deşifre metni, saatler ve tarihler bu yüzden görünmez karakter içeriyordu. Artık normal metin/saat/tarih temizdir; yalnız çok uzun kesintisiz diziler (ör. SHA-256) satır kırılsın diye içeriden sarılır.

## v2.250 — "Ses ve video kayıtları" + raporda "yalnız ses" notu

Ses bölümünün başlığı "Ses ve video kayıtları" oldu. Video dosyası içeren dosyalarda raporun envanter notuna "video dosyalarından yalnızca ses kanalı çözümlenmiştir; görüntü incelenmemiştir" cümlesi eklenir (HTML/DOCX/UDF aynı metin). Video yoksa bu cümle girmez.

## v2.249 — Analiz sekmesinin altı artık görünüyor

Analiz sekmesinde "Konuşmacılar ve ses özellikleri" bölümünün altı görünmüyordu (içerik kartın altında kalıp kırpılıyordu). Artık Analiz ve Kayıt bilgileri sekmeleri kendi içinde kayar; en alttaki içeriğe ulaşılır. Deşifre sekmesi değişmedi.

## v2.248 — Video dosyalarından ses çözümü (yalnız ses)

Ses dosyası eklerken artık MP4/MOV/M4V/WEBM/OGV (video) da kabul edilir. 56.12 kapsamında video konteynerindeki YALNIZCA ses metne dönüştürülür; görüntü incelenmez. Kartta ve günlükte bu açıkça yazar. Tarayıcının çözebildiği ses kodekleri (AAC/Opus/MP3) desteklenir; çözemezse açık hata verir. Envanter biçiminde "MP4 (video)" gibi görünür.

## v2.247 — "Sayfaya sığdır" artık gerçekten çalışıyor

Tek-sayfa A4 görünümünde (Sürekli'yi kapatınca) "Sayfaya sığdır" artık aç/kapa çalışıyor: açıkken sayfa ekrana sığar, kapalıyken doğal genişlikte gösterilir. Varsayılan açıktır. Sürekli (normal kaydırma) modunda bu düğme gizlidir; sürekli yüksekliği olan belgede "sayfaya sığdırma" anlamsız olduğu için. A4 istiyorsanız "Sürekli" anahtarını kapatın.

## v2.246 — Rapor ekranı artık normal kayıyor (sürekli varsayılan)

Rapor önizlemesi artık varsayılan olarak SÜREKLİ akar: normal belge gibi okunur ve kayar, kâğıt 900 px genişlikte. Önceden tek-sayfa + zorla "Sayfaya sığdır" varsayılandı; kâğıt 320 px’e sıkışıp ince-uzun bir şerit oluyordu. A4 sayfa görünümü isteğe bağlıdır: "Sürekli" anahtarını kapatınca tek-sayfa A4 penceresi ve ‹ › sayfa gezinme açılır. Sayfaya sığdırma yalnız o modda görünür.

## v2.245 — UDF yatay/dikey yön artık uygulanıyor

Kontrol → Rapor biçimi → Yön = Yatay seçilince üretilen UYAP UDF de yatay olur (önceden yalnız ekran/PDF/Word etkileniyordu, UDF dikey kalıyordu). Yön kodu UYAP editöründe doğrulandı: dikey=1, yatay=0. UDF yazı tipi resmî olarak Times New Roman kalır; punto ve kenar boşluğu da biçimden gelir.

## v2.244 — İş yükü özeti anlamlı hâle getirildi

İş yükü kartının başına tek satır özet eklendi (ör. "2 sa 40 dk ses · 9 kayıt · 645 bölüm · %99 kontrol edildi · kalan 5 bölüm"). Ortalama bölüm süresi ve Kapsam % görünür. "Kapsam boşluğu" artık "zorluk" değil ayrı "Kapsam" bölümünde; bölümlenmemiş aralığın çoğu zaman sessizlik olduğu ve "konuşma yok" demek olmadığı yazılı. Bu panel ölçülen göstergeleri verir; harcadığınız takvim/zamanı göstermez.

## v2.243 — İş yükü özeti eklendi (ölçülen göstergeler)

Özet (dashboard) sayfasına "İş yükü göstergeleri (ölçülen)" kartı geldi: toplam ses süresi (sa/dk/sn), kayıt/bölüm sayısı, kontrol bekleyen, kontrol dağılımı (onaylandı/anlaşılmadı/yeniden/belirsiz/makine/hiç dokunulmadı), emek göstergeleri (onay oranı, elle düzeltilen bölüm) ve zorluk işaretleri. Bunlar gerçek sayımlardır; süre veya ücret TAHMİNİ değildir.

## v2.242 — Karar rehberi: üst üste · belirsiz · tek kelime

Yardım (?) ekranına "Karar rehberi" eklendi: kontrol durumu (Onaylandı / Anlaşılmadı / Yeniden dinle / Belirsiz okuma / Çözümlendi) ile gözlem işaretini (üst üste, gürültü…) ayırır. "Onaylandı"nın ne demek olduğunu, üst üste gözlemiyle çelişmediğini, belirsizin ayrı bir durum olduğunu ve anlaşılmaz bölümdeki tek kelimede ne yapılacağını açıklar. Aynı rehber docs/STANDARTLAR.md §12 içinde. Kod davranışı değişmedi.

## v2.241 — Aktif bölümde "İş durumu" satırı

Bölüm detayında teknik "Durum" satırının üstünde "İş" satırı eklendi: seçili bölümün ne istediğini tek cümlede söyler (ör. "Dinleyip onayla (makine çözümledi)", "İki okumadan birini seç", "Yeniden dinle", "Tamam — onaylandı") ve yanında birleştirilebilir / zaman sorunu / üst üste gözlem / anlaşılmayan gözlem / okuma seçilmedi gibi işaretleri gösterir. Durum değişince (onayla, gözlem ekle) satır yerinde güncellenir.

## v2.240 — Bölüm filtreleri netleşti, eksik olanlar eklendi

"Bekleyen" çipi "Kontrol bekleyen" oldu; ipucu, makine "Çözümlendi" ve "Belirsiz" bölümlerin de onay beklediği için burada olduğunu söyler. Yeni filtreler (sayı > 0 iken görünür): Çözümlendi (makine), Belirsiz okuma, Uzun · bölünmeli (45 sn üstü), Üst üste (gözlem), Anlaşılmayan (gözlem). Böylece onay bekleyenleri, belirsizleri, bölünmesi gerekenleri ve üst üste konuşmaları tek tıkla listeleyebilirsiniz; her çipin ipucu ne yapılacağını yazar.

## v2.239 — Hızlı etiket artık imleç konumuna ekleniyor

+ Hızlı ekle etiketleri (ör. [anlaşılmaz], [üst üste konuşma]) artık metnin sonuna değil, imlecin olduğu yere eklenir; bir kelimeyi seçtiyseniz etiket seçimin yerine yazılır. Ekleme sonrası imleç etiketin hemen ardına konur. İmleç bilgisi yoksa eski davranış (sona ekleme) korunur.

## v2.238 — Rapor biçimi: font, punto, kenar boşluğu, yön

Kontrol → Rapor biçimi panelinden yazı tipi, gövde puntosu (11–14), kenar boşlukları (mm) ve yön (dikey/yatay) seçebilirsiniz. Seçim ekran önizlemesine, yazdırma/PDF sayfasına (A4 + ölçülü kenar boşluğu) ve Word (DOCX) çıktısına uygulanır. UYAP UDF resmî olarak Times New Roman ve dikey A4 üretir; UDF yazı tipi/yönü buradan değişmez, yalnız punto ve kenar boşluğu uygulanır.

## v2.237 — Hız değişimi listeyi bozmuyor; menü ekranda kalıyor

Dinlerken oynatma hızını değiştirmek artık bölüm listesini başa sarmıyor; seçili bölüm ve kaydırma yerinde kalıyor. Listenin en altındaki bir bölümün ⋮ menüsü de artık ekranda tam görünür; ekranın altına taşarsa menü yukarı açılır, böylece "Bu aralığı çözümle" gibi öğelere her satırda erişebilirsiniz.

## v2.236 — Kanıt tablosunda da sütun aç/kapa

Analiz/kanıt (deşifre) tablosunun Konuşmacı, Kontrol ve Gözlem sütunları açılıp kapatılabilir. Zaman aralığı ve çözümlenen konuşma kanıt için ZORUNLU; kapatılamaz. EK-2 envanter tablosu da ana envanterle aynı sütun seçimini izler.

## v2.235 — Rapor alanları: tablo sütunları aç/kapa

Kontrol → Rapor alanları panelinden envanter, kayıt kökeni, delil edinme, WER ve ses seviyesi tablolarının sütunlarını tek tek açıp kapatabilirsiniz (ör. SHA-256, örnekleme hızı). Kapatılan alan üç çıktıda da (HTML/DOCX/UDF) görünmez; veri silinmez, yalnız gösterim değişir.

## v2.234 — Okuma metni artık bağımsız bölüm

Okuma metni 5. bölümün içinden çıkarıldı; iskelette kendi satırı var. 5. bölüm kapalı olsa bile tek başına açılıp rapora girebilir. Kanıt tablosu ve cümle zamanları değişmedi; üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

## v2.233 — Rapor: sayfa görüntüleyici

Rapor artık Word/PDF gibi tek A4 sayfa penceresinde: üstte sabit çubuk, ‹ › ve PageUp/PageDown ile sayfa sayfa gezinme, "Sayfa N/M". "Sürekli" anahtarı eski uzun kâğıt akışını korur. Tablolar sayfaya sığar (sabit düzen + hücre sarma). "04 / RAPORLAMA" tanıtımı rapor görünümünde gizlendi.

## v2.232 — Tam A4 görünümü ve tam ekran kontrolleri

Rapor ekranına "Sayfaya sığdır" eklendi: tek bir A4 sayfası ekrana sığar (okumak için kapatın). Tam ekranda artık üstte "Çalışmaya dön / Yazdır / UDF" ve A4/sığdır kontrolleri görünür; kaybolmaz. Sol rapor iskeleti kaydırırken görünür kalır ve kendi içinde kayar.

## v2.231 — Belgede bölüme tıklayıp düzenle

Rapor belgesinde bir bölüme tıklayınca sağda odaklı düzenleyici açılır. Serbest metin Yöntem (4), Sınırlılıklar (5) ve Sonuç (6) bölümlerinde yazılır; diğer bölümler veriden üretilir ve sizi ilgili yere yönlendirir. A4 kâğıdı doğrudan düzenlenebilir DEĞİLDİR; böylece HTML/DOCX/UDF aynı metni üretmeye devam eder.

## v2.230 — Rapor durumu tek çipte; dahil/kontrol ayrıldı

Rapor ekranında tek ve sade kayıt durumu var: "Engelleyen eksik: N", "Kontrol bekliyor: N" veya "Hazır". Renk tek başına anlam taşımaz; metin de yazar. İskelette "dahil / hariç" sayısı ve kapalı bölümlerin soluk görünümü, rapora dahil olmayı kontrol durumundan ayırır. Alt çubuktaki yinelenen bölüm/denetim sayaçları rapor görünümünde gizlenir.

## v2.229 — Rapor iskeleti: ara, filtrele, yalnız açık

Rapor iskeleti uzun listeyi yönetmek için araçlar kazandı: bölüm arama kutusu, kategori çipleri (Kapak · Ana · Teknik · Beyan · Kapanış) ve "Yalnız açık" anahtarı. Bunlar yalnız GÖRÜNÜRLÜĞÜ süzer; rapor sırasını ve içeriğini DEĞİŞTİRMEZ. Sıra yine ↑↓ ile belirlenir. Filtreler oturumluktur; dosyaya yazılmaz.

## v2.228 — Rapor ekranı: Düzenle / Kontrol modları

Rapor ekranı iki çalışma moduna ayrıldı: Düzenle (belge odakta, kontrol paneli kapalı) ve Kontrol (panel açık). Kontrol maddeleri önem sırasına göre gruplanır: engelleyen eksikler, uzman kontrolü gerekli, iyileştirme önerileri. Böylece zorunlu bir eksik ile bir öneri aynı ağırlıkta görünmez. Geniş sarı uyarı belgeden kaldırıldı; uyarılar Kontrol panelindedir. Düzenle modunda "⚠ N engelleyen eksik" çipi tek tıkla Kontrol’e götürür. Mod tercihi hatırlanır; dosyaya yazılmaz.

## v2.227 — Rapor ekranı yeniden tasarlandı

Rapor ekranı üç bölgeye ayrıldı: solda RAPOR İSKELETİ (tüm bölümler ve ekler tek listede; ↑↓ ile sıralanır, aç/kapa), ortada A4 önizleme (ilk ekranda görünür), sağda rapor kontrolü ve revizyon. Bölüm numaraları artık açık bölümlere göre yeniden verilir; bir bölüm kapatılınca numarada boşluk kalmaz. İçindekiler gövde sırasını birebir izler. Ekler ayrı ayrı açılıp kapatılır ve sıralanır; EK numarası EK-1…EK-6 olarak bitişiktir (eski EK-4 boşluğu kapandı). "Rapor revizyonu" ile o anki düzen ve rapor metinleri saklanır; ses ve deşifre kanıtı revizyona girmez.

## v2.226 — Kalite kontrolü ve denetlenebilirlik bölümü

Rapor bölümlerine "Kalite kontrolü ve denetlenebilirlik" eklendi (varsayılan kapalı). Otomatik sayaçlar (onaylı/bekleyen/45 sn/zaman/kapsam/delil zinciri/ekip/birleştirme) ve ikinci kontrol alanları (yapan/kapsam/tarih) içerir. Boş alan "—" yazılır. Üç çıktı aynı metni üretir.

## v2.225 — Künye: raporun ekleri ve tarafsızlık beyanı

Rapor görünümüne "Rapor künyesi ek alanları" paneli eklendi: Raporun ekleri ve Tarafsızlık/bağımsızlık beyanı elle doldurulur; boşsa rapora "—" yazılır. Değerler Rapor künyesi bölümü açıkken görünür. Üç çıktı aynı metni üretir.

## v2.224 — Yazdırma yalnız rapor belgesini verir

Yazdır/PDF artık yalnız rapor kâğıdını verir. Ekran araçları (bölüm paneli, teknik ortam alanları, rapor hazırlığı kartı, anahtarlar) kâğıda basılmaz. Bu bir görünüm düzeltmesidir; rapor içeriği ve veriler değişmedi.

## v2.223 — Rapor profilleri: Yalın · Standart · Tam 56.12

Rapor bölümleri panelinde "Hazır profil" düğmeleri eklendi: Yalın (7 bölüm), Standart (19) ve Tam 56.12 (27). Tek tıkla bölüm kümesi ayarlanır; veri değişmez, sonra tek tek açıp kapatabilirsiniz. Tercih dosyayla saklanır.

## v2.222 — Teknik ortam alanları eklendi

Rapor görünümüne "Teknik özellikler ve inceleme ortamı" paneli eklendi: iş istasyonu, işletim sistemi, yazılım sürümleri, meta veri aracı, dinleme donanımı, inceleme ortamı. Elle doldurulur; boş alan rapora "—" yazılır. Rapor bölümü VARSAYILAN KAPALI; isterseniz açın. Değerler dosyayla saklanır.

## v2.221 — Sayfalı önizleme (A4) eklendi

Rapor görünümüne "Sayfalı önizleme (A4)" anahtarı eklendi. Varsayılan KAPALI. Açınca kâğıt üzerinde A4 sayfa çizgileri ve "Sayfa N / M" etiketleri görünür. Bu bir ekran kılavuzudur; kesin sayfa kırılması yazdırma/PDF sırasında oluşur. UDF/DOCX çıktısı etkilenmez.

## v2.220 — 56.12 şablon bölümleri eklendi (isteğe bağlı)

Rapor bölümleri paneline 7 yeni bölüm eklendi: rapor künyesi, kısa özet, ses iyileştirme, ASR/yapay zekâ, görev alanı dışı beyan, gizlilik ve EK-1…EK-7. Hepsi VARSAYILAN KAPALI; mevcut rapor değişmez. İstediğinizi açın; veri yoksa "—" yazılır, uydurulmaz. Üç çıktı aynı metni üretir.

## v2.219 — Rapor bölümlerini açıp kapatabilirsiniz

Rapor görünümüne "Rapor bölümleri (aç/kapa)" paneli eklendi. 19 bölümü tek tek kapatabilirsiniz; kapalı bölüm rapor önizlemesine ve UDF/DOCX çıktısına da girmez. Varsayılan hepsi açıktır; mevcut rapor değişmez. "Tümünü kapat" ile en yalın iskeletten başlayabilirsiniz.

## v2.218 — Delil envanteri yerleşimi düzeltildi

Delil envanteri artık Ses görünümünün üstünde, tam genişlikte açılır bir şerittir; kapalıyken tek satır yer kaplar ve dosya ağacı okunaklıdır. Kayıt listesi ve düzenleme paneli doğru yüksekliğine döndü; sağda boş alan kalmaz. Envanteri açtığınızda metin alanı analiz kutusunun üstüne binmez; gerekirse panel kayar.

## v2.217 — Gömülü metadata: cihaz beyanı

Dosyanın kendi metadata’sı okunur: MP4 kayıt zamanı, ID3 TDRC, WAV bext, FLAC DATE. Kayıt kökeni panelinde görünür; "Dosyadan oku" ile tazelenir. Bunlar cihaz beyanıdır: doğrulanmamıştır ve değiştirilebilir. Rapora varsayılan olarak girmez; Rapor görünümündeki anahtarla açılır.

## v2.216 — Delil envanteri ve dosya zamanları

Ses görünümünde Delil envanteri paneli paketteki TÜM dosyaları klasör ağacıyla gösterir; arama vardır, ses satırı kaydı açar. Her dosyanın oluşturulma/değiştirilme/erişim zamanı kayda geçer. Bu zamanlar kayıt zamanı değildir: kopyalama ve saat dilimiyle değişir; rapor bunu yazar. Kayıt cihazı/tarihi yalnız beyan varsa dolar, yoksa bilinmiyor kalır.

## v2.215 — Paket v2: disk yapısı korunuyor

Delil paketinde dosyalar artık yapay 'ses' klasörüne değil, 'icerik/<seri no>/<kaynak yolu>' altına kopyalanır; flash'taki klasör yapısı birebir korunur. Paket kökünde disk.json vardır: disk, bölüm ve birim bilgisi ile dizin listesi (raw sektör yok). Varsayılan olarak TÜM dosyalar kopyalanır; yalnız ses için -AudioOnly kullanın. Eski paketler açılmaya devam eder. Aracı yeniden indirmeniz gerekir.

## v2.214 — Edinim 1.2: araç Windows PowerShell 5.1'de açılıyor

İndirilen zip'te edinme betiğinin başındaki UTF-8 işareti (BOM) kayboluyordu; Windows PowerShell 5.1 dosyayı yanlış kod sayfasıyla okuyup sözdizimi hatası veriyordu. Artık zip'e yazarken işaret geri konur ve betikte tipografik tire/akıllı tırnak kullanılmaz. Aracı Ses > Edinme aracını indir ile YENİDEN indirin; eski zip'i kullanmayın.

## v2.213 — Delil tabloları ayrıldı; Edinim 1.1

Envanter tablosu artık yedi ayrı sütun: dosya adı, biçim, boyut, süre, ses kanalı, örnekleme hızı, SHA-256. Biçim dosya uzantısından okunur; kanal ve örnekleme hızı dosya çözülerek ölçülür (uydurulmaz). Köken tablosunda kayıt cihazı ve kayıt tarihi ayrı sütundur; bilinmiyorsa "bilinmiyor" yazar ve edinme yöntemi artık bu alana karışmaz. Edinme tablosunda cihaz ve etiket ayrı sütundadır. Araç adı Edinim v1.1 olarak yazılır. Edinme aracı artık sorularla ilerler: kaynak, hedef, operatör ve teslim zincirini sorar, özet gösterip onay ister. Sürücüyü E, E: veya E: diye yazabilirsiniz; Türkçe karakterler düzeltildi.

## v2.212 — Teslim zinciri ayrıldı; sürücü harfi raporda yok

Teslim eden (flash'ı veren kişi/kurum) ile operatör (edinmeyi yapan) artık ayrı kaydedilir ve raporda ayrı gösterilir. Teslim edenin sicili, teslim yeri ve tarihi paketten gelir; yoksa uydurulmaz, elle girilebilir. TCKN istenmez. Raporda sürücü harfi (D:) artık yazılmaz: kanıt kimliği değildir, işletim sistemi değişince değişir. ARAÇ sütunu ürün adını değil edinme aletinin kendisini yazar (edinme.ps1 1.0 · PowerShell). Edinme aracı Ses → Edinme aracını indir ile tek zip olarak iner. Aynı paketi yeniden yüklemek elle girdiğiniz bilgiyi ezmez.

## v2.211 — Delil paketi: kopya oluşmaz

Aynı ses (aynı SHA-256) dosyada zaten varsa yeni kayıt açılmaz; düzenlemeleriniz ve onaylarınız korunur, edinme bilgisi mevcut kayda işlenir. bilgi.txt gibi ses dışı dosyalar listeye girmez; doğrulama penceresinde "Ses dışı (atlandı)" görünür. Cihaz satırında birim (D:) gösterilir. v2.211 öncesi oluşmuş kopyaları Kaldır ile temizleyin.

## v2.210 — Delil paketi içe aktarma düzeltmesi

Windows ZIP'i dosya adlarını ters bölü (\) ile yazdığı için AKİS dosyaları "pakette yok" sayıyordu (0/10). ZIP adları artık normalize edilir; aynı ZIP yeniden yüklenebilir, yeniden edinme gerekmez. SD kart okuyucu modeli "Card Reader" ise ortam türü Hafıza kartı görünür. Edinme aracı konsolu UTF-8 yapar.

## v2.209 — Edinme aracı düzeltmeleri

SD kart okuyucular SCSI bildirse de (Removable ise) artık kabul edilir; sistem/boot diski reddedilir. USB paketleme hatası (Bağımsız değişken türleri eşleşmiyor) giderildi; ZIP .NET ile üretilir. Operatör adı artık zorunlu; Türkçe konsol çıktısı düzeltildi. Lütfen tools/edinme/edinme.ps1 dosyasını yeniden indirin.

## v2.208 — Delil paketi ve doğrulama (Tier 1)

Ses görünümüne "Delil paketi yükle" eklendi. Ayrı edinme aracı (tools/edinme/edinme.ps1) USB'yi yazılımsal salt-okunur yapar, dosyaları kopyalar, SHA-256 hesaplar ve delil.json üretir. AKİS paketi yükler ve her dosyanın hash'ini yeniden hesaplar: Doğrulandı / Uyuşmuyor / Doğrulanamadı. Cihaz bilgisi edinme aracının beyanıdır; tarayıcı cihazı görmez. Tier 1 silinmiş veri/boş alan içermez; "adli imaj" değildir. PowerShell aracı kurgusal USB'de test edilmeden gerçek delile uygulanmamalıdır.

## v2.207 — Yerel LLM denemesi kaldırıldı

Rapor ekranındaki deneysel "Yardımcı taslak" özelliği kaldırıldı. Ölçüm: tarayıcıda çalışan 0,5–1,5B modeller Türkçe hukuki metinde güvenilir taslak üretmiyor (0.5B q4f16 çöp çıktı, 1.5B q4f16 bellek hatası, int8 ise metinde olmayan içerik uyduruyor). Artık hiçbir model indirilmez ve GPU kullanılmaz. Mevcut çözümleme, deşifre, onay, rapor ve paket akışları değişmedi.

## v2.205 — Dosyalar arası konuşmacı kaydı

Aynı kişi birden çok kayıtta görünüyorsa Analiz → Konuşmacılar panelindeki "Dosyalar arası kişiler" bölümünde K1, K2… koduyla tanımlayın; her kayıt içi konuşmacıyı "Aynı kişi" alanından bağlayın. Raporda tek satırda gösterilir; hangi kayıtta hangi yerel kodla geçtiği ve uzman eşleştirmesi notu yazılır. Bu bir kimlik tespiti değildir; yerel S1/S2 kodları ayrı kalır. Kişi silme yalnız eşleştirmeyi kaldırır; ses ve metin korunur.

## v2.204 — Sınıflandırma/rol seçenekleri tek kaynakta

Dosya/kayıt durumu, kontrol durumu, konuşmacı rolü/cinsiyeti, ortam türü ve ekip rolü seçenekleri artık tek tanımdan üretilir; rozet, filtre ve seçim listeleri aynı kaynağı kullanır. Görünür davranış değişmedi; amaç ileride yeni seçenek eklemeyi kolaylaştırmak.

## v2.203 — Alan tanımlama sistemi ve iki yeni gözlem işareti

Gözlem işaretlerine "telefon görüşmesi" ve "sessizlik (konuşma yok)" eklendi. İşaretler artık tek tanımdan (OBS_DEFS) üretilir; yeni bir işaret eklemek için yalnız o listeye bir satır eklenir. Eski kayıtlar korunur; bilinmeyen gözlem anahtarları kaydetmede silinmez. "Sessizlik" işareti ölçülen sessizlik oranından ayrıdır. Dar ekranda tek "Gözlem" düğmesi aynı işaretleri açılır panelde gösterir.

## v2.202 — Rapora "Okuma metni" eklendi

Raporun 5.1 bölümünde, ayrıntılı (zaman damgalı) kanıt tablosundan sonra her kayıt için "Okuma metni" gelir: aynı konuşmacının ardışık bölümleri tek paragraf olarak okunur. Paragraf başında konuşmacı kodu/etiketi, zaman aralığı ve bölüm sayısı yazar; kontrol bekleyen grup "kontrol bekliyor" ile işaretlenir. Kanıt tablosu ve cümle zamanları değişmez; HTML, Word ve UDF aynı metni üretir.

## v2.201 — Rapor hazırlığı: zaman sayacı kayıt başına

Birden fazla ses kaydı olan dosyalarda hazırlık kartındaki "Zaman sorunu" sayısı, tüm kayıtların bölümlerini tek zaman çizgisi gibi sayıyordu; her kayıt 0'dan başlayınca olmayan çakışma üretiyordu. Artık zaman sorunları kayıt başına sayılır ve ses görünümündeki "Zaman sorunları" filtresiyle aynı sayıyı gösterir. Aynı kayıt içindeki gerçek çakışma yine iki tarafıyla görünür.

## v2.200 — 45 saniye üstü bölüm uyarısı

Birleştirme sonucu 45 saniyeyi aşarsa işlem engellenmez; uyarı çıkar. Uyarı kalıcıdır: liste satırında ⏱, Durum satırında "Uzun bölüm" çipi, rapor hazırlığında "45 sn üstü bölüm" maddesi ve raporun "Rapor öncesi kontrol" satırında sayı görünür. Önerilen: 1–3 cümle veya 15–30 saniye; üst sınır 45 saniye.

## v2.199 — Dar ekranda karar çubuğu: Dinle · Kontrol · ↓

900 pikselden dar ekranda bölüm kartının altındaki yapışkan çubuğa Kontrol seçicisi eklendi. Artık dinledikten sonra Onaylandı / Anlaşılmadı / Yeniden dinle / Belirsiz seçimini yapmak ve ↓ ile sonraki bölüme geçmek için yukarı kaydırmak gerekmiyor. Çubuk sığmazsa alt satıra sarar; hiçbir düğme gizlenmez. "Bekleyen" filtresinde onaylanan satır listeden düşer ve başlık anında güncellenir.

## v2.198 — Birleştirme adayı: ⇄ rozet ve filtre

Bölüm listesinde birleştirmeye uygun görünen satırlar ⇄ rozetiyle işaretlenir; araç çubuğunda "Birleştirme adayı" filtresi görünür. Ölçüt yalnız gözlemlenebilir: aynı konuşmacı, kısa bölüm (<2 sn veya <5 kelime), cümle sonu noktalaması yok ve sonraki bölümle boşluk ≤0,5 sn. Hiçbir şey kendiliğinden birleşmez; rozet yalnız işarettir, birleştirmeyi ⋮ menüsü, M tuşu veya sürükleme ile siz yaparsınız. Onaylanmış bölüm aday gösterilmez (birleştirme onayı düşürür). Klavyeden 5 aday filtresini açar/kapatır (karar değil; veri değiştirmez).

## v2.197 — Belirsiz okuma rapor hücresi kısaldı

Rapor hücresinde "Belirsiz okuma — Belirsiz:" tekrarı vardı. Artık tek kez yazılır: Belirsiz okuma: "okuma1" / "okuma2" (seçilen: …). İki okuma ve seçim korunur; belirsizlik gizlenmez.

## v2.196 — Hızlı karar: Kontrol Dinle yanında, 1/2/3/4 kısayolları

Kontrol seçicisi Dinle düğmesinin yanına alındı. Klavyeden 1 onay, 2 anlaşılmadı, 3 yeniden dinle, 4 belirsiz. Böylece dinle→karar→sonraki turu fareyle sağ uca gitmeden yapılır.

## v2.195 — Paragraf görünümü artık salt okunur

¶ düğmesi bölümleri değiştirmiyor; aynı konuşmacının ardışık bölümlerini okuma paragrafı olarak gösteren salt-okunur bir pencere açıyor. Kanıt tablosu ve cümle zamanları aynen kalır. Metin panoya kopyalanabilir. Hızlı ekle etiketlerine "[telefonda konuşma]" eklendi.

## v2.194 — Yeniden çözümleme sonrası liste başa dönmüyor

Bir bölümü yeniden çözümledikten sonra bölüm listesi başa dönüyordu; artık liste konumu ve seçili bölüm korunur. Birleştirme/bölme için v2.193 zaten aynı korumayı getirmişti.

## v2.193 — Birleştirme sonrası kaydırma korunur; listede metin önizlemesi

Birleştirme/bölme sonrası liste konumu korunur; sayfa başa dönmez. Liste satırında tek satır metin önizlemesi geri geldi (tam metin ipucunda ve editörde). Satır 50 px: üstte numara/zaman/rozetler, altta metin.

## v2.192 — Konuşmacı silme ve rapor filtresi

Hiçbir bölüme atanmamış konuşmacı artık raporda görünmüyor. Konuşmacı panelinde her kartta Sil, ayrıca "Kullanılmayanları temizle" var. Silme ses ve metni silmez; atanmış bölümler "Konuşmacı seçilmedi" olur.

## v2.191 — Sağ panel kaymıyor; metin kendi içinde kayıyor

Bölüm paneli artık kaymıyor; dalga bölümü her zaman görünür. Metin alanı kalan yüksekliği alır (en az 120 px) ve kendi içinde kayar. Uzun metinde okunan kelime vurgusu kaydırmayla birlikte hizalı kalır.

## v2.190 — Dalga menüleri görünür; metin dalgaya binmiyor

Dalga çubuğundaki Dalga / Spek / İkisi düğmeleri artık hiç kaybolmuyor; sığmayınca alt satıra iniyor. Uzun metin dalga araçlarının üstüne binmiyor. Dalga ipucu kısaldı (tam açıklama fare ipucunda). Döngü ve Böl düğmelerindeki görünmeyen simgeler kaldırıldı.

## v2.189 — Zamanlar dalganın üstünde

Başlangıç, Süre ve Bitiş alanları ayrı satırdan çıkıp dalga/spektrogram kutusunun altına yarı saydam şerit olarak bindirildi: solda Başlangıç, ortada Süre, sağda Bitiş. Yaklaşık 44 px dikey yer kazanılır. Şerit tıklamayı geçirir; dalga sürükleme ve zoom bozulmaz.

## v2.188 — Metin kutusu: tek kutu, dört köşe

Okunan kelime artık metnin İÇİNDE vurgulanır; ayrı vurgu şeridi kaldırıldı. Gözlem işaretleri (gürültü · üst üste · anlaşılmaz · müzik) metin kutusunun alt solunda, "+ Hızlı ekle" menüsü alt sağında, "Model çıktısı" düğmesi sağ üstünde. Profil alanı kaldırıldı; "Henüz çözümlenmedi" Durum satırında. Metin alanı içeriği kadar büyür; uzun metin kırpılmaz, panel kayar.

## v2.187 — Liste sağa yaslandı; Onayla düğmesi kaldırıldı

Rozetler sağa yaslandı; durum rozeti (Bekliyor / Onaylandı) en sağda. Satır 34 px. Detaydaki "✓ Onayla" düğmesi kaldırıldı: durum Kontrol seçicisinde, eylem satır menüsünde ("✓ Onayla (sonrakine geç)") ve Enter ile.

## v2.186 — Bölüm listesi tek satır; Teknik düğmesi kaldırıldı

Başlangıç–bitiş yan yana (00:00:12 – 00:00:18); milisaniye detayda. Satır her genişlikte 34 px. Öncelik rozeti detayın Durum satırına taşındı. Teknik düğmesi kaldırıldı: analiz her zaman görünür, metnin altında. Metin alanı en az 260 px; sığmazsa panel kaydırır.

## v2.185 — Bölüm listesi artık dizin: metin tek yerde

Bölüm metni hem listede hem editörde gösteriliyordu; artık yalnız editörde (ve satırın ipucunda). Liste: numara · başlangıç–bitiş · rozetler. Satır 74 → 50 px; aynı yükseklikte daha çok bölüm görünür.

## v2.184 — Tek durum satırı: her zaman görünür

Bölüm başlığının altında "Durum" satırı her bölümde durur: Ses: hazır (ya da Ses: yok — paketten yükle), Anlamlı metin yok, Model tekrarı, Sessizlik %N, Model çıktısı farklı — karşılaştır. Yükseklik sabit; öğe gizlenmez. Konuşmacı, Kontrol ve "✓ Onayla" yazıları ekranda.

## v2.183 — Bölüm başlığı sadeleşti: seçici + ikon

Yeniden dinle ve Anlaşılmadı düğmeleri kaldırıldı; bu durumlar zaten Kontrol seçicisinde. Onayla artık ✓ ikonu (Enter aynı). Konuşmacı ve Kontrol seçicileri başlıkta; Profil bilgisi Teknik'te. Üst bölge 76 → 42 px (900 px'te 78 → 42).

## v2.182 — Bölüm panelinde dikey yer kazanıldı

Konuşmacı ve Kontrol etiketleri seçimin üstünde duruyordu; artık tek satırda ve değerler kendini anlatıyor. Etiketler ipucu ve ekran okuyucu için korunuyor. "Ses dosyası yok" satırı tek satıra indi (ayrıntı ipucunda). Metin alanı küçültülmedi: 160 px = 6,7 satır.

## v2.181 — Model çıktısı artık metnin üstünde yer kaplamıyor

Metnin üstünde yalnız tek satır ipucu var: "Model çıktısı farklı — karşılaştır (Teknik)". Tıklayınca Teknik açılır; model adı, tarih ve ham çıktı orada görünür. Notlardaki tekrar eden "öncelik" satırı kaldırıldı; Öncelik rozeti v2.186'da detayın Durum satırına taşındı.

## v2.180 — Konuşmacı, kontrol ve gözlem artık her zaman görünür

Teknik paneli açıkken konuşmacı/kontrol ve gözlem düğmeleri panelin altında kalıyor, kaydırmadan erişilemiyordu. Artık konuşmacı + kontrol başlığın hemen altında, gözlem düğmeleri metnin altında. Teknik yalnız analiz taşır: dalga/spektrogram, zamanlar, ölçümler.

## v2.179 — Canlı vurgu artık ezilmiyor

Teknik paneli açıkken canlı vurgu şeridi 48 → 14 piksele, metin alanı 448 → 120 piksele eziliyordu; araya bir not/ölçüm satırı girince de aynısı oluyordu. Artık vurgu her zaman 2 satır, metin alanı en az 160 px; içerik sığmazsa panel kaydırır.

## v2.178 — İki bölümü sürükleyerek birleştirebilirsiniz

Satırın rozet şeridindeki ⋮⋮ tutamağını KOMŞU satıra bırakınca iki bölüm birleşir; hedef kesikli çerçeveyle vurgulanır. Uzak satıra bırakma bir şey yapmaz; "Tümü" filtresi dışında sürükleme kapalıdır. M tuşu ve ⋮ menüsü aynı işi yapmaya devam eder.

## v2.177 — Bölüm işlemleri artık satır menüsünde (⋮ / sağ tık)

Birleştirme 3 etkileşimdi ve ikincil araçlar "Diğer işlemler" katlamasında saklıydı. Artık her satırın sonundaki ⋮ (veya sağ tık) menüsünde: birleştir, oynatıcı konumundan böl, aralığı çözümle, metin geçmişi, sessizlik ölç, sil. Detaydaki katlama kaldırıldı.

## v2.176 — Birleştirme ham model çıktısını koruyor

İki bölüm birleştirildiğinde ikinci bölümün model metni, model adı, kelime zamanları ve gözlemleri artık saklanıyor; birleştirme delil günlüğüne yazılıyor. Farklı konuşmacılı bölümler sessizce birleşmez ve yardımcı (ikinci göz) birleştirme yapamaz.

## v2.175 — "Ses yok" uyarısı ilk açılışta da görünüyor

v2.174 uyarıyı Teknik panelinin dışına taşıdı ama ilk çizimde yazılmıyordu; ancak bir bölüme tıklayınca ortaya çıkıyordu. Artık sesi bulunmayan kaydı açtığınız anda uyarı görünür.

## v2.174 — "Ses yok" uyarısı artık her zaman görünüyor

Sesi bulunmayan bir kayıtta uyarı yalnız Teknik paneli açılınca yazılıyordu; panel varsayılan kapalı olduğu için durum hiç görünmüyordu. Artık Teknik kapalıyken de "Ses dosyası bu tarayıcıda yok — paketten yükle veya dosyayı yeniden ekleyin" satırı görünür.

## v2.173 — Paket adı artık saniye taşıyor

Sahip ve yardımcı paketi aynı dakikada üretildiğinde iki dosya da aynı adı alıyordu; hangisinin kimden geldiği addan anlaşılmıyordu. Paket adı artık saniye de taşıyor: AKIS_Paket_<dosya no>_<tarih>_<saat>-<saniye>.akis.

## v2.172 — Rapor önizlemesi artık kırpılmıyor

100 bölümlü dosyada rapor kâğıdına 196 px kalıyordu (içerik 6.452 px); önizleme iki satırlık bir kutuda kaydırılıyordu. Artık tek kaydırma: kâğıt kendi yüksekliğinde akıyor, araç çubuğu yapışkan kalıyor ve indirme düğmeleri aşağıdayken de görünüyor.

## v2.171 — CSS borcu: 12 ölü bildirim silindi (görünür değişiklik yok)

Bölüm detayı için aynı özellikler yedi ayrı katmanda yeniden tanımlanıyordu; sonraki tanım öncekini eziyordu. 12 ölü bildirim silindi. Görünür etkisi olmadığı ölçüldü: aynı veri ve aynı kimliklerle 4 görünüm × 3 tema, 400–425 öğe × 33 özellik → 0 fark.

## v2.170 — CSS borcu azaltıldı (görünür değişiklik yok)

Stil dosyasında uygulamanın artık kullanmadığı altı eski sınıfa ait 18 kural silindi. Görünür etkisi olmadığı ölçüldü: 4 görünüm × 3 tema, 400–425 öğe × 33 özellik → 0 fark. Amaç: ilerideki düzeltmelerin başka bir paneli bozma riskini azaltmak.

## v2.169 — Rapor kâğıdı belge fontuyla; en küçük yazı 11 piksel

Raporda SHA-256 özeti 8 pikseldi — belgenin en küçük yazısı, okunması en kritik dizeydi. Artık 11 piksel, tek aralıklı ve satır kırar. Kâğıt da arayüz fontu yerine Arial ile çiziliyor. Rapor metni değişmedi: önizleme, Word ve UDF aynı metni üretir.

## v2.168 — Dar ekranda bölüme geçince metin görünür alana geliyor

900 pikselden dar ekranda 100 bölümlü kayıtta metin alanı listenin 7.349 px altında kalıyordu; satıra dokununca düzenleme alanı ekranda değildi. Artık satıra dokununca veya yapışkan çubuktan ↑ ↓ / ✓ kullanınca metin alanı görünür alana gelir. Masaüstünde kaydırma yapılmaz.

## v2.167 — Dosya künyesi her görünümden tek tıkla

Deşifre yazarken mahkeme veya esas no düzeltmek için Özet görünümüne geçip geri dönmek gerekiyordu (4 tık + 2 görünüm değişimi). Üst barda, dosya seçicinin yanındaki ✎ düğmesi dosya bilgilerini her görünümden açar; kapatınca aynı yerde kalırsınız.

## v2.166 — Ses kaydını kaldırma artık onay istiyor

"Kaldır" düğmesi ses dosyasını onaysız ve kalıcı siliyordu; geri alma yalnız kaydı getiriyor, SESİ GETİRMİYORDU. Artık önce sorulur: kaydın adı, kaç bölümün kalkacağı, sesin KALICI silineceği ve geri almanın sesi getirmediği yazılı. Vazgeç derseniz hiçbir şey silinmez.

## v2.165 — Dar ekranda onay ve dinleme her zaman erişilebilir

900 pikselden dar ekranda "✓ Onayla" düğmesi ekranın 413 px altında kalıyordu. Artık kartın altında yapışkan bir işlem çubuğu var: ↑ ↓ · ▶ Dinle · ✓ Onayla ve konum (3/10). İçeriği kaplamaz; bildirimler çubuğun üstünde çıkar. Masaüstü düzeni değişmedi.

## v2.164 — Künye: zorunlu alanlar artık ilk ekranda

Dosya bilgileri çekmecesinde 17 alan vardı; ilk ekranda 8'i görünüyor ve zorunlu bilirkişi adı 454 px, inceleme konusu 166 px aşağıda kalıyordu. Artık en üstte "01 Zorunlu bilgiler" var: rapor türü, mahkeme, esas no, bilirkişi adı ve inceleme konusu — beşi de ilk ekranda. İsteğe bağlı alanlar (tarihler, taraf, sicil, ekip, arşiv) aşağıda. Alanlar ve otomatik kayıt değişmedi.

## v2.163 — Durum renkleri tek anlama indi

"▶ Dinle" siyah zemin/mavi yazı, "Canlı vurgu" açıkken kahverengi zemin, hız/filtre seçiliyken okunmayan yazı görülüyordu. Durum renkleri artık tek kurala bağlı: BİRİNCİL eylem = koyu lacivert (accent), AÇIK/seçili = açık mavi zemin + lacivert yazı, ÇALIYOR = yeşil, UYARI/gözlem = altın. Üç temada da ölçüldü: 19 bileşen × 6 tema/durum, düşük kontrast 0.

## v2.162 — Temalar artık baştan sona uygulanıyor

Koyu/sepya temada bazı paneller, düğmeler ve rozetler açık kalıyordu (ölçüm: "▶ Çal" 1.16:1, bölüm metni 1.67:1, sorular paneli beyaz). app.css içindeki 151 sabit yüzey rengi ve onlarca sabit metin rengi token'a bağlandı; tuval (dalga) renkleri de temadan okunuyor ve tema değişince yeniden çiziliyor. Üç temada metin kontrastı AA üstü.

## v2.161 — Koyu tema onarıldı; palet, punto ölçeği ve kâğıt rafine edildi

Koyu temada sayfa zemini açık, kartlar koyu kalıyor ve başlıklar okunmuyordu (ölçüm: 1.16:1). Sebep: tema değişkenleri app.css ile aynı öncelikteydi ve app.css sonra yükleniyordu. Artık tema değerleri kazanıyor; üç temada da metin kontrastı AA üstü (ölçülen en düşük 4.89:1). Punto ölçeği tek kaynağa indi (11/12/14/15/17/20/25/30); deşifre metni 13 → 14. Rapor kâğıdının laciverti kurumsal tona çekildi.

## v2.160 — Görsel düzen: kartlar, sayılar ve boşluklar toparlandı

Genel bakışta iş akışı kartı ~265 px boş alan taşıyordu; istatistik kartları düz metindi. Artık kartlar içeriği kadar uzuyor, istatistiklerde ikon + 30 px sayı var, iş akışı adımları yuvarlak numara ve durum rozeti taşıyor, hızlı erişim kartları çerçeveli. İnceleme sayfasında yazı yüzeyi ölçülü ve ortalı. İşlev değişmedi.

## v2.159 — Dar ekranda yinelenen başlık kaldırıldı

900 pikselden dar ekranda tek kayıt için dört başlık vardı (sayfa + materyal listesi + seçili kayıt + karttaki dosya adı). "SEÇİLİ KAYIT" başlığı kaldırıldı; kart kendi adını ve düğmelerini taşıyor. Masaüstünde değişiklik yok.

## v2.158 — Bildirim durum çubuğunu kapatmıyor; ses yoksa kalıcı uyarı var

Bildirim kutusu durum çubuğunun üstüne biniyordu; artık çubuğun ÜSTÜNDE duruyor. Ses dosyası tarayıcıda yoksa analiz kutusu boş kalmıyor: "Ses dosyası bu tarayıcıda yok — dalga ve spektrogram çizilemez. Paketten yükle veya dosyayı yeniden ekleyin." satırı kalıcı olarak yazar.

## v2.157 — Hazır test dosyaları artık onay istiyor ve tek tıkla kaldırılıyor

Önceden "Hazır test dosyalarını yükle" onay sormadan 4 kurgusal dosyayı gerçek çalışma alanına ekliyordu. Artık önce ne ekleneceğini söyleyip onay istiyor; yüklendikten sonra aynı düğme "Test dosyalarını kaldır (4)" olur ve sesleriyle birlikte temizler. Gerçek dosyalarınıza dokunulmaz.

## v2.156 — Rapor hazırlığı artık sesin bölümlenmemiş aralığını da sayar

Daha önce "Kapsam" düğmesi 16 boşluk gösterirken "Rapor hazırlığı" kartı "1 konu eksik" diyebiliyordu. Artık aynı gerçeği söylüyorlar: kartta "Bölümlenmemiş ses aralığı" satırı çıkar; tıklayınca ses görünümü açılır ve boşluk listesi kendiliğinden gelir. Dürüst sınır korunur: boşluk "konuşma yok" demek değildir; süre bilinmiyorsa boşluk üretilmez.

## v2.155 — Paket diyaloğu onarıldı, terimler tek dile indi

Paket oluşturma diyaloğunda bir cümle iki kez görünüyor ve "lt;dosya no" gibi bozuk metin çıkıyordu; düzeltildi. Diyaloğun düğmesi artık "Paketi oluştur" (önce "Yedeği oluştur"); arşiv notu "Pakete dâhil edilirler" der. Sözlük tek: Dosya (tek dava) · Paket (.akis).

## v2.154 — Bölüm paneli iki bölgeye ayrıldı: yazarken daha çok yer

Panel artık TEK panel, İKİ bölge: sabit başlıkta gezinme, dinleme, ONAYLA ve "Teknik" anahtarı; metin alanı kalan tüm yüksekliği alır. Dalga, zamanlar, konuşmacı ve gözlem "Teknik" ile açılır. Ölçüm: kapalıyken metin alanı 446 px (önce 160), panelde kaydırma 0; açıkken bile 34 kontrolün TAMAMI görünür ve kaydırma 0. Teknik tercih hatırlanır.

## v2.153 — Bölüm detayı sıkıştırıldı: daha az kaydırma

Detay panelinde başlangıç/bitiş etiketleri kutuların yanına, konuşmacı · kontrol · profil tek satıra alındı; "geçmiş, sessizlik ölç, böl, sil" gibi ikincil araçlar "Diğer işlemler" başlığı altında katlandı. Panel içeriği 795 → 680 px indi; gözlem düğmelerine kalan kaydırma 125 → 46 px. Metin alanı ve analiz kutusu KÜÇÜLTÜLMEDİ.

## v2.152 — Listede bitiş zamanı da görünüyor

Bölüm listesindeki zaman hücresi artık iki satır: başlangıç ve "→ bitiş". Hangi saatin ne olduğu tahmin edilmez. Satır biraz uzar (+13 px); bilgi eksikliği yerleşimden daha pahalı olduğu için kabul edildi. Zaman sütunu milisaniye için genişletildi; hiçbir saat KESİLMEZ.

## v2.151 — Onaydan sonra sonraki bekleyene geçme seçeneği

Ayarlar → "Onay davranışı" bölümünde isteğe bağlı bir anahtar var. Açıkken bir bölümü onayladığınızda uygulama sıradaki KONTROL EDİLMEMİŞ bölüme geçer; bekleyen yoksa bulunduğunuz yerde kalır. Varsayılan KAPALI; tercih yalnız bu tarayıcıda saklanır, kayda ve rapora yazılmaz.

## v2.150 — Rapor hazırlığı: eksikler tek listede

Rapor görünümünde "Rapor hazırlığı" kartı var. Kontrol edilmemiş bölüm, seçilmemiş belirsiz okuma, konuşmacı atanmamış bölüm, zaman sorunu, SHA-256 yok, teslim/köken bilgisi yok, boş künye ve soru yokluğu tek listede SAYIYLA görünür; satıra tıklayınca ilgili yere gider. Uydurma bir "hazırlık yüzdesi" yoktur; bu bir denetim listesidir, onay değildir.

## v2.149 — Kapsama denetimi: sesin bölümlenmemiş aralığı görünür

Araç çubuğunda artık "Kapsam %98 · 2 boşluk" gibi bir düğme var. Sesin ne kadarının bölümlere ayrıldığını söyler; tıklayınca boşlukları zaman aralığıyla listeler ve "Git" ile oynatıcıyı o ana getirir. Çakışan bölüm iki kez sayılmaz. Dürüst sınır: boşluk "konuşma yok" demek DEĞİLDİR; yalnız hiçbir bölüme girmemiş aralıktır. Uygulama hiçbir zamanı kendiliğinden düzeltmez.

## v2.148 — Oynatma başlarken sayfa artık zıplamıyor

Canlı vurgu açıkken takip şeridi ancak OYNATMA başlayınca ekleniyordu ve metni aşağı itiyordu; ayrıca bölüm başlığı oynatma anında "Bölüm 1"den "Bölüm 1 / 100"ye dönüşüyordu. Artık şerit canlı vurgu açıkken YER TUTUCU olarak önceden kurulur (oynatma yalnız metni değiştirir) ve başlık her zaman "Bölüm X / N" yazar. Ölçüm: metin alanı oynatma öncesi/sonrası aynı yerde.

## v2.147 — Takip şeridi artık önceki bölüme dönmüyor

Otomatik geçiş açıkken bölüm oynatıcısı, çalmaya başladığı ESKİ indeksi kullanıyordu; şerit bir an önceki bölümün metnine dönüp sonra düzeliyordu ("bir öncekiyle karışıyor"). Artık şerit her zaman AKTİF bölümü gösterir. Gerçek örnek sesle ölçüldü: 1,3 sn'de 5 geri dönüş → 0.

## v2.146 — Zaman sorunu düzenlerken anında görünüyor

Bir bölümün bitişini uzatıp çakışma yarattığınızda ⚠ rozeti ve "Zaman sorunları" filtresi ancak sayfa yenilenince görünüyordu. Artık düzenleme biter bitmez İKİ satırda da ⚠ çıkar ve filtre görünür. Sorun kalmayınca filtre kendiliğinden kalkar.

## v2.145 — Takip vurgusu çakışan bölümlerde geri atlamıyor

Otomatik geçiş + canlı vurgu açıkken, zaman aralıkları çakışan bölümlerde vurgu bir önceki bölüme dönebiliyordu (oynatma sonraki bölüme geçince zaman geriye atlıyordu). Artık oynatma konumu hâlâ AKTİF bölümün aralığındaysa vurgu o bölümde kalır. Çakışma varsa "Zaman sorunları" filtresinde görünür.

## v2.144 — Bölüm zamanlarındaki çakışmalar artık görünüyor

Bölüm aralıkları çakışırsa, aynı aralık iki kez girilmişse veya süre sıfırsa liste satırında ⚠ çıkar. Araç çubuğunda "Zaman sorunları N" filtresi yalnız bu bölümleri gösterir. Uygulama zamanı KENDİLİĞİNDEN DÜZELTMEZ; hangi bölümün sorunlu olduğunu söyler, kararı size bırakır.

## v2.143 — Bölüm detayının alt kısmı artık görünüyor

Sağdaki bölüm detayında başlangıç/bitiş, konuşmacı, kontrol ve gözlem düğmeleri panelin altında KIRPILIYORDU ("sd-meta'nın yarısı görünmüyor"); panel kaydırılamıyordu. Artık panel kendi içinde kayıyor ve tüm alanlar erişilebiliyor. Hiçbir bilgi kesilmiyor.

## v2.142 — Çalışma modu kaldırıldı; kayıtlar dikey listede

Kayıtlar artık solda tek sütun hâlinde ALT ALTA listelenir ve sütun kendi içinde kayar; 100 kayıtta da sayfa uzamaz. "← Kayıt listesine dön" ve "⛶ Çalışma modu" tamamen kaldırıldı. Kayıt sütununun başlığı ve "N kayıt" sayısı artık görünür.

## v2.141 — Masaüstünde "Kayıt listesine dön" kaldırıldı

Kayıtlar artık sürekli solda olduğu için çalışma modu ve "← Kayıt listesine dön" düğmesi gereksizdi. Masaüstünde kaldırıldı: dosyalar solda alt alta listelenir, düzenleme paneli sağda durur. Dar ekranda (900 piksel ve altı) çalışma modu eskisi gibi çalışır.

## v2.140 — Masaüstü düzeni: sayfa kaymıyor, paneller kendi kaydırıyor

362 bölümlü kayıtta her şey tek uzun sayfada akıyordu (14 bin piksel); aşağı indikçe düzenleme paneli kayboluyordu. Artık üst bar ve durum çubuğu SABİT: kayıtlar solda, bölüm listesi ve düzenleme paneli kendi içinde kayıyor. Panel her zaman görünür. 900 pikselden dar ekranlarda eski düzen korunur.

## v2.139 — Uzun listede düzenleme paneli hep görünür

362 bölümlü bir kayıtta aşağı kaydırıp bir bölüme tıkladığınızda detay paneli ekranın binlerce piksel üstünde kalıyordu; tıklama "hiçbir şey olmadı" gibi hissediliyordu. Artık panel YAPIŞKAN: sağda hep görünür ve üstteki çalışma çubuğunun altında durur. Panel ekrandan uzunsa yalnız o zaman kendi içinde kayar.

## v2.138 — Görünür değişiklik yok (iç düzen ölçümü)

Bu sürümde ekranda göreceğiniz bir değişiklik yok. Stil katmanının birikmiş borcu ölçüldü ve belgelendi; bundan sonra borcu ARTIRAN bir değişiklik testi kıracak. Amaç: ileride yapılacak düzeltmelerin başka bir paneli bozmasını önlemek.

## v2.137 — Rapor kâğıdı dar ekranda kırpılmıyor

760 piksel ve altında rapor önizlemesinin sağ kenarı kesiliyordu (kâğıt 678 px, alan 642 px). Artık dar ekranda iç boşluk azalıyor ve tablo hücreleri sarıyor; kâğıdın sağ kenarı görünür. Yazdırma ve UDF/DOCX çıktısı değişmedi.

## v2.136 — Sekme simgesi eklendi

Tarayıcı sekmesinde artık uygulamanın simgesi görünür; konsoldaki favicon 404 uyarısı bitti. Görünüm ve işlev değişmedi.

## v2.135 — Kritik uyarılar ekran okuyucuya da duyuruluyor

Kayıt yapılamadığında çıkan "KAYDEDİLMİYOR" şeridi, depolama uyarısı ve kritik bildirimler artık ekran okuyucu tarafından kesintili okunur. Normal bilgiler bekleyen işi bölmeden duyurulur. Görsel uyarılar değişmedi.

## v2.134 — İlk açılışta hayalet kayıt oluşmuyor

Boş çalışma alanı artık kayda yazılmıyor: yeni tarayıcıda veya yeni sekmede "zaten dosya var" görünmez. Bir bilgi yazdığınız anda dosya gerçek olur ve kaydedilir. Ayrıca tüm veri silinirse eski kayıt diskte bırakılmaz; silinen dosyalar yeniden yüklenmez.

## v2.133 — Durum çubuğu yazıları artık kesilmiyor

Dar ekranda (1100 piksel ve altı) durum çubuğundaki dosya/mahkeme, eksik bölüm özeti ve model bilgisi kesiliyordu; 6 öğenin 6'sı da "…" ile kısalıyordu. Artık çubuk sığmayan öğeyi alt satıra indirir ve yüksekliği içerikle büyür: hiçbir yazı kesilmez. Çalışma modundaki kayıt başlığında tam ad fareyle üzerine gelince görünür.

## v2.132 — Kurtarma kopyasından geri yüklemede dosya kaybı artık bildirilir

Depo boşken kurtarma kopyasından geri yükleme yapılırsa, okunamayan bir dosya sessizce atlanıyordu: ekran yalnız "2 dosya geri yüklendi" diyor, üçüncünün kaybolduğunu söylemiyordu. Artık kaç dosyanın okunamadığı bildirilir, ham kayıt kurtarma alanında tutulur ve kopya silinmez. Ana yükleme yoluyla aynı kural.

## v2.131 — Çalışma modunda üst bar artık hep görünür

Uzun bir listede çalışma modundaki üst bar (önceki/sonraki kayıt) ilk ekrandan sonra kayboluyordu; durum çubuğu da bölüm satırlarının üstüne binip tıklamayı yutuyordu. Artık görünüm kutusu içeriği kadar uzuyor: üst bar liste boyunca yapışkan kalıyor, durum çubuğu listenin altına iniyor ve hiçbir satırın üstüne binmiyor. Kaydırma yine tek yerde (ana alan).

## v2.130 — Bölüm listesinde onay durumu artık görünüyor

Liste satırındaki rozet alanı sabit 96 pikseldi ve taşan kısım gizleniyordu. Durum rozeti en sonda olduğu için "Bekliyor / Onaylandı / Çözümlendi" HİÇ görünmüyordu; satırda yalnız "Öncelik" rozeti vardı. Artık durum rozeti ilk sırada ve her zaman görünür. Rozetler sığmazsa alt satıra sarar, hiçbiri kesilmez. Dar ekranda rozetler metnin altına iner; metin sütunu daralmaz.

## v2.129 — Ses görünümü artık taşmıyor: tek kaydırma

Çalışma modu kapalıyken alt içerik (onay/araçlar, klavye kısayolları, 29–36. bölümler) sayfadan taşıyor ve görünmüyordu. Artık kaydırma YALNIZ ana alanda: liste içeriği kadar uzuyor, klavye kısayolları listenin ALTINDA kalıyor, tüm bölümler ve araçlar erişilebilir. Çalışma modunda üst bar (önceki/sonraki kayıt) yapışkan kalır.

## v2.128 — Analiz kutusu: dalga + spektrogram aynı yerde

Spektrogram artık dalganın ALTINA açılmıyor; AYNI kutuda, aynı zaman ekseninde katmanlanıyor. Üç mod var: Dalga (160 px), Spek (160 px), İkisi (48 px dalga + 112 px spektrogram). Kutu yüksekliği sabit; metin kaymıyor. Sınır, oynatma, A–B ve imleç çizgileri spektrogramın ÜSTÜNDE. Zoom/kaydırma iki katmanı birlikte günceller; spektrogram yeniden hesaplanır. v2.126’daki "altında tam genişlik" düzeni geri alındı.

## v2.127 — Yazı listeye bitişik, oynat/ok düğmeleri yanında

Bölüm detayında METİN artık segment listesine BİTİŞİK (solda); dalga, zaman ve konuşmacı alanları sağa geçti. Oynat ve ok düğmeleri sağa yaslıydı (listeden ~700 px); artık başlığın solunda (~190 px). Ayrıca bir bölümü listeden seçmeden "▶ Dinle"ye basınca hiçbir şey olmuyordu; artık görünen bölümü çalar.

## v2.126 — Spektrogram artık tam genişlikte ve etkileşimli

Spektrogram açıldığında detayın TÜM genişliğini kullanır (200 px). Üzerinde çalışabilirsiniz: tıkla = konuma git; sürükle = A–B aralığı seç ve döngüyü aç; Alt+tıkla = en yakın bölüm sınırını taşı; fareyi gezdir = zaman ve frekans okuması (ör. "00:00:01.000 · 1,8 kHz"). Dalga gizlenir, spektrogram aynı alanda açılır; bölüm değişince dalgaya döner.

## v2.125 — Takip şeridi artık sabit: yazı kaymıyor

Canlı metin vurgusu (G) artık SABİT iki satırlık bir şeritte O ANKİ CÜMLEYİ gösterir. Önce kutu içeriğe göre uzayıp kısalıyor ve uzun metinde 5 satır birden atlıyordu; şimdi yükseklik hiç değişmiyor, cümle iki satıra sığmazsa birer satır kayıyor. Aktif kelime yalnız arka planla işaretlenir; kalınlaştırma satır sonlarını kaydırmıyor. Böylece göz hep aynı yerde kalır.

## v2.124 — "Tüm dosyalar" seçimi artık paket adında görünüyor

Tek dosyanız olsa bile "Tüm dosyalar" seçtiğinizde paket "AKIS_Paket_Tam_1dosya_..." adıyla iner; "Yalnız bu dosya" seçtiğinizde dosya numarasıyla iner (ör. "AKIS_Paket_2024-108_..."). Önceden ad, seçiminize değil dosya sayısına göre belirleniyordu; tek dosya varken iki seçim aynı adı üretiyor ve hangisini aldığınız anlaşılmıyordu. Artık iki seçim her zaman farklı ad üretir ve bildirim de seçimi söyler.

## v2.123 — Terimler sadeleşti: Paket oluştur, Paketten yükle

Aynı şeye iki ad verilmiyor. "Dosya" tek dava; "Paket" taşınabilir .akis dosyası (1+ dosya + ses kayıtları). Menüdeki "Dışa aktar" artık "Paket oluştur", "İçe aktar" artık "Paketten yükle". Paket adı ne olduğunu ve ne zaman alındığını söyler: AKIS_Paket_2024-108_2026-11-20_16-55.akis; tüm dosyalar için AKIS_Paket_Tam_3dosya_.... Böylece indirdiğiniz dosyanın ne olduğu adından anlaşılır ve aynı gün iki paket birbirinin üzerine yazmaz. "Arşivle" değişmedi: yalnız gizler, veriyi ve sesi silmez.

## v2.122 — Birleştirmede bilirkişi onayları artık aktarılıyor

Dosya başka bilgisayarda onaylanıp size geri geldiğinde, onaylı bölümler birleştirmeden sonra "Kontrol bekliyor" görünüyordu. Nedeni: onayın KİM tarafından verildiği kaydedilmiyordu; uygulama yalnız metni düzenleyen kişiye bakıyordu. Dinleyip onaylayan bilirkişi metne dokunmadığı için onay sahipsiz sayılıp sessizce düşürülüyordu. Artık onayı veren kişi kaydedilir ve birleştirmede aktarılır. Aktarılamayan onay (kaynağı ekipte tanımlı değilse) artık sessizce kaybolmaz: birleştirme ekranında ve sonuç bildiriminde "N onay aktarılamadı" diye yazar. Ayrıca içe aktarılan dosyada "Şu an bu bilgisayarda çalışan" alanı temizlenir; kendinizi seçmeniz istenir.

## v2.121 — Sağ paneldeki kaydırma çubuğu kaldırıldı; spektrogram dalganın yerine geçiyor

Önceki sürümde listenin altı kesilmesin derken sağ detay paneli sıkıştı ve orada ayrı bir kaydırma çubuğu çıktı. Artık detay paneli içeriği kadar uzar; kaydırma yalnız soldaki bölüm listesinde. Spektrogram düğmesi dalga araç çubuğuna taşındı ve artık AYNI alanda geçiş yapıyor: dalga ↔ spektrogram. Böylece panel uzamıyor, sınırlar korunuyor ve bölümün kendi aralığının spektrogramı gösteriliyor.

## v2.120 — Bölüm listesinin altı kesilmiyor

Uzun listelerde (ör. 82 bölüm) listenin alt birkaç bölümü görünmüyordu; kaydırma çubuğu sona gelse bile son bölümlere ulaşılamıyordu. Ölçüm: liste 497px yüksekliğindeydi ama onu saran alan yalnız 360px idi ve fazlası sessizce kesiliyordu (yaklaşık 4 bölüm). Artık liste, saran alanın tam yüksekliğini kullanır; kaydırdığınızda son bölüm de tam görünür.

## v2.119 — Takip iki ayrı özelliğe ayrıldı; karaoke kutusu kaldırıldı

Önceden ana oynata bastığınızda takip KENDİLİĞİNDEN açılıyordu; siz açmadığınız hâlde metin vurgusu ve liste geçişi devreye giriyordu. Artık varsayılan KAPALI: açmak için "Otomatik geçiş" (F) ve "Canlı vurgu" (G) düğmelerini kendiniz kullanırsınız; açtıysanız hatırlanır. Ayrıca aynı metin iki yerde gösteriliyordu ve üstteki "karaoke" kutusu sürekli yeniden yazıldığı için BOZULUYORDU. O kutu tamamen kaldırıldı; metin vurgusu tek yerde ve sabit.

## v2.118 — Yeni sürüm kendiliğinden geliyor — tuşa basmanız gerekmiyor

Önceden yeni sürüm çıktığında tarayıcı eski sayfayı önbellekten göstermeye devam ediyordu; siz Ctrl+Shift+R basmadan güncelleme gelmiyordu. Artık uygulama kendi sürümünü dakikada bir denetler: yeni sürüm varsa ve o anda bir işlem yapmıyorsanız (yazmıyorsanız, çözümleme/oynatma yoksa) KENDİSİNİ yeniler. Çalışırken yakalarsa çalışmanızı bölmez; ekranın altında "Yeni sürüm hazır" bildirimi çıkar ve işiniz bitince "Şimdi yenile"ye basarsınız. Yani artık sürüm güncellemesi için bir şey yapmanız gerekmiyor.

## v2.117 — Acil düzeltme: uygulama açılmıyordu

v2.116’da uygulama canlı sitede hiç açılmadı; ekranda "Uncaught SyntaxError" hatası vardı. Sebep: ana dosya sürüm numarasıyla yükleniyordu ama içindeki yardımcı dosya (schema.js) sürümsüz yükleniyordu. Tarayıcı eski yardımcı dosyayı önbellekten kullanınca yeni özellikler bulunamadı ve uygulama durdu. Artık iki dosya da aynı sürüm numarasıyla yüklenir; bu tür uyuşmazlık bir daha olamaz. Bir de önlem eklendi: sürüm kontrol testi bu hatayı otomatik yakalar.

## v2.116 — Takip modu: metin artık titremiyor, tek alan

Takip açıkken okuduğunuz metin sürekli titriyordu; takip etmek imkânsızlaşıyordu. Sebep: metin saniyede ~8 kez baştan yazılıyordu. Artık metin bir kez çizilir, yalnız okunan kelime vurgulanır — titreme YOK. Ayrıca aynı metin üç yerde gösteriliyordu (biri "karaoke" kutusu, biri takip şeridi, biri düzenleme alanı); artık iki: takip şeridi (okunanı gösterir) ve düzenleme alanı (sizin metniniz). Uzun metinde vurgu görünür alanda kalır. Takip açıkken sol liste otomatik ilerler; siz yalnız okunanı izlersiniz.

## v2.115 — Belirsiz okuma etiketi ve bölüm spektrogramı

Ses duyulduğu hâlde iki farklı okuma mümkünse (ör. "geldi" / "kaldı") artık bunun için ayrı bir etiket var: "Belirsiz okuma". "Anlaşılmadı"dan farkı: orada ses anlaşılmıyor, burada ses anlaşılıyor ama iki kelime duyulabiliyor. Bölüm panelinde iki okuma alanı ve "seçilen" listesi çıkar. Rapor, belirsizliği GİZLEMEZ: her iki okumayı ve sizin seçiminizi yazar (adli dürüstlük). Ayrıca bölüm panelinde artık "Spektrogram" düğmesi var: dalganın altında frekans görünümü açılır (patlamalı sessizler p/t/k ve gürültü içinde konuşma burada daha okunur). Dalga ile spektrogram birlikte kullanılır; biri diğerinin yerine geçmez.

## v2.114 — “Neden %100 olmuyor?” sorusu artık cevaplı

Tüm onayları verdiğinizde sayaç %100 olmuyorsa artık NEDEN olduğunu görürsünüz: durum çubuğunda "3 bölüm eksik: 2 yeniden dinlenecek · 1 çözümlendi" gibi bir açıklama çıkar. Üzerine tıklayınca yalnız eksik bölümler listelenir. Kayıt kartındaki "2/5" sayısının üzerine gelince de aynı açıklama görünür. Kural değişmedi: "Onaylandı" ve "Anlaşılmadı" kontrol edilmiş sayılır; "Yeniden dinlenecek" ve "Çözümlendi" sayılmaz.

## v2.113 — Bölüm listesinde son bölüm artık görünüyor

Uzun listelerde (ör. 100 bölüm) sona kaydırdığınızda son birkaç bölüm görünmüyordu. Sebep: kaydırma konumu her adımda "biraz daha" eklenerek hesaplanıyordu ve yuvarlama hatası birikiyordu (ölçüm: 43px eksik kalıyordu). Artık konum tek seferde ve kesin hesaplanır; listenin sonuna geldiğinizde son bölüm tam görünür. Takip modu da son bölüme kadar sorunsuz izler.

## v2.112 — A–B döngüsü artık gerçekten çalışıyor

A–B aralığı dinleme üç yerden bozuktu ve bu yüzden "tam kullanamadık" hissi doğuyordu. (1) "▶ Dinle" düğmesine her bastığınızda döngü sessizce kapanıyordu; artık açık kaldığı sürece B noktasında sarıp tekrar çalar. (2) A–B için hiç klavye kısayolu yoktu, B tuşu bölmeye bağlıydı. Artık: A = başlangıç, B = bitiş, K = döngü aç/kapa; bölme S tuşunda. (3) Tuşlarla A/B belirlediğinizde ekranda hiçbir geri bildirim görünmüyordu; artık aralık yazısı ve düğme durumu anında güncellenir. Düğmelerin üzerine gelince kısayolları da yazar.

## v2.111 — Hangi çözümleme profiliyle çözümlendiği artık görünüyor

Bir kaydı çözümlediğinizde hangi profilin kullanıldığı belirsizdi; "en son seçtiğim mi?" diye emin olamıyordunuz. Artık kayıt kartında ve bölüm panelinde kısa bir rozet var: Standart · Şive/aksan · Gürültülü · Telefon. Üzerine gelince ne anlama geldiği yazar. Ayrıca daha önemli bir hata düzeltildi: uzun bir çözümleme sürerken profili değiştirirseniz aynı kaydın farklı bölümleri FARKLI profille çözümlenebiliyordu. Artık profil çözümleme başında bir kez sabitlenir; kayıt baştan sona aynı profille çözümlenir. Profil adı RAPORA yazılmaz (yalnız çözümleme ayarıdır).

## v2.110 — Yedek artık neyi aktardığınızı soruyor

Eskiden "Dışa aktar" sessizce TÜM dosyaları paketliyordu; tek dosya sanıp basıyordunuz, hepsi iniyordu ve bunu söyleyen hiçbir şey yoktu. Artık basınca sorulur: "Yalnız bu dosya" (adıyla görünür) veya "Tüm dosyalar" (kaç dosya olduğu yazar). Paket adına TARİH ve SAAT eklenir (AKIS_2024-A_2026-11-20_16-55.akis), böylece aynı gün iki yedek birbirinin üzerine yazmaz. Arşivlenmiş dosyalar da yedeğe dâhildir. Ayrıca düğmelerin üzerine gelince ne yaptıkları yazar: Dışa aktar (yedek oluştur), İçe aktar (paketi EKLE, kopya açar), ⇄ Birleştir (paketi bu dosyayla BİRLEŞTİR). Yardım ekranına terim sözlüğü eklendi.

## v2.109 — İlk açılış artık gerçekten boş

Uygulama boş bir tarayıcıda açıldığında kendiliğinden bir "Yeni inceleme dosyası" oluşturup KAYDEDİYORDU. Bu yüzden ilk açılış boş görünmüyor, yeni sekmede de sahte bir dosya varmış gibi duruyordu. Artık çalışma alanı gerçekten boş: seçicide "— Yeni dosya —" yazar, alt durum çubuğu "Henüz dosya yok — bilgi girin veya içe aktarın" der ve BOŞ TASLAK KAYDA YAZILMAZ. Bir bilgi yazdığınız veya ses eklediğiniz anda dosya gerçek olur ve kaydedilir; sayfayı yenilediğinizde durur. Yedek, arşiv ve silme yalnız gerçek dosyalarla çalışır.

## v2.108 — Arşiv/silme: boş dosya ve görünmeyen kimlik düzeltildi

Denemede fark edilen üç hata giderildi. (1) BOŞ çalışma alanı artık arşivlenmez: dosya numarası, mahkeme, taraf veya ses kaydı yoksa "arşivlenecek veri yok" denir. Önceki sürümde her basışta yeni bir boş dosya arşive giriyor, arşivde aynı adlı kayıtlar birikiyordu. (2) Dosya adları artık ayırt edilir: dosya numarası yoksa adın yanında KISA bir kimlik görünür ("Yeni inceleme dosyası #39tuib"). (3) Kalıcı silmede artık EKRANDA GÖRDÜĞÜNÜZ ad sorulur; önceki sürümde ekranda hiç görünmeyen ham bir kimlik (mwp6t1x5-fdist0v gibi) yazmanız isteniyordu — bu imkânsızdı. Kısa kimlik yanlışlıkla başka dosyayı silmeyi de önler.

## v2.107 — Dosya arşivleme ve (isteğe bağlı) kalıcı silme

Çalışma alanı artık düzenli kalabilir. Dosya bilgileri çekmecesindeki "Bu dosyayı arşivle" ile bir dosya listeden gizlenir; VERİSİ VE SES KAYITLARI SİLİNMEZ. Üst bardaki "Arşiv (N)" düğmesinden istediğiniz zaman geri alabilirsiniz; arşivdeki dosyalar yedeğe de dâhil edilir. Gerçekten silmek isterseniz: Arşiv → Kalıcı sil. Silme iki onay ister: önce ses kayıtlarının da silineceğini söyleyen uyarı, sonra dosya numarasını ELLE yazmanız. Yanlış yazarsanız silme yapılmaz. DİKKAT: kalıcı silinen dosyanın sesi Ctrl+Z ile GERİ GELMEZ; tek kurtarma yolu daha önce aldığınız .akis yedeğidir.

## v2.106 — Otomatik onay artık "Onaylandı" sayılmıyor

Toplu "hızlı onayla" işlemi bölümleri eskiden doğrudan "Onaylandı" yapıyordu. Bu yanıltıcıydı: makine sizin yerinize onaylamış oluyordu ve rapor da "Onaylandı" yazıyordu. Artık toplu işlem bölümleri "Çözümlendi" olarak işaretler (gri rozet) — bu BİLİRKİŞİ ONAYI DEĞİLDİR. Raporda da "Çözümlendi" yazar, "Onaylandı" değil. Dinleyip onayladığınız bölümler yeşil "Onaylandı" olur ve rapora öyle girer. Rozetin üzerine gelince ne anlama geldiği yazar; liste kalabalıklaşmaz. Kontrol sayacı (x/y) da doğru: otomatik işaretlenen bölümler "kontrol edildi" sayılmaz.

## v2.105 — Üst bar başlığı artık kesilmiyor

Ekranın üstündeki sayfa başlığı ("Genel görünüm", "İnceleme ve sorular"…) sağdaki düğmeler yer kapladığı için yarısı görünmüyordu; üstelik hiçbir uyarı çıkmıyordu. Artık başlık tam görünür. Sığmadığında üst bar alt satıra SARAR — yani düğmeler aşağı iner, yazı kesilmez. Bu davranış görünürdür; sessizce kırpılan yazı olmaz. Durum yazıları da kısaltıldı ("Kayıt güncel", "Yedek yok"); ayrıntı hâlâ fareyle üzerine gelince görünür. UYARI yazıları ("KAYDEDİLMİYOR — yedek alın!", "DEPOLAMA DOLU") kısaltılmadı.

## v2.104 — Sürüm bilgisi okunaklı; küçük yazılar büyütüldü

Sol alttaki sürüm yazısı 7 punto ile çiziliyordu ve okunamıyordu; ayrıca "AKİS • Yerel sürüm" kalabalığı taşıyordu. Artık yalnız "v2.104" yazar ve okunaklı puntodadır. Üzerine tıklarsanız SÜRÜM GEÇMİŞİ açılır: her sürümde sizin için ne değiştiği sade dille listelenir. Ayrıca ekranın her yerinde 11 puntonun altında yazı kalmadı (ölçüldü: sürüm etiketi 7→11, bölüm numaraları 8→11, bilgi simgeleri 9→11, küçük etiketler 10→11). Metinler büyüdüğü için hiçbir yazı kesilmedi; kesilme olmadığı tarayıcıda ölçüldü.

## v2.103 — Yeniden çözümleme artık veriyi sormadan silmiyor

Bir kaydı yeniden çözümlediğinizde (tek kayıt veya "Tüm kayıtları çözümle") mevcut bölümlerin üzerine yazılır. Önceki sürümde bu yalnız elle düzeltilmiş bölüm varsa soruluyordu; modelin ürettiği, henüz kontrol etmediğiniz metin SORULMADAN siliniyordu ve Ctrl+Z geri getirmiyordu. Artık kayıtta bölüm varsa her zaman sorulur: kaç bölümün değişeceği ve kaçının elle düzeltilmiş/onaylanmış olduğu yazılır. "Vazgeç" derseniz hiçbir şey silinmez. Onaylarsanız eski hâl saklanır ve Ctrl+Z ile geri alınabilir. Toplu çözümlemede kayıt başına ayrı soru yerine TEK soru çıkar.

## v2.102 — Yedek, geri yükleme ve birleştirme düzeltildi

Yedeği başka bir bilgisayarda açtığınızda boş çalışma alanı da pakete giriyordu: ekran "2 dosya" diyor, içe aktarma sonrası çalışma alanında "3 kayıt" oluşuyordu. Artık boş çalışma alanı (dosya numarası, mahkeme, taraf ve ses kaydı olmayan kayıt) yedeğe GİRMEZ; geri yükleme sonrası boş kayıt düşürülür ve aynı dosya ikinci kez eklenirse kopya açılmaz. ⇄ Birleştir, çok dosyalı yedek paketini de kabul eder (önceki sürümde "bu bir çalışma paketi değil" hatası alıyordunuz). Arşivden geri yüklemede bir ses dosyası bulunamazsa artık hangi kayıt olduğu söylenir.

## v2.101 — Perde ölçümü: yanıltıcı tek sayı yerine "oktav belirsiz" uyarısı

Konuşmacı perdesi, temel frekans zayıf olduğunda iki katına çıkabiliyordu (ör. gerçek 120 Hz iken 240 Hz) ve rapor bu değere "genellikle kadın" gibi bir cinsiyet ipucu ekliyordu. Bu hatayı güvenilir biçimde düzeltmek mümkün değil (denendi, normal sesleri de bozdu). Artık böyle bir durumda rapor tek bir kesin sayı iddia etmez: "oktav belirsiz: ≈120–240 Hz" yazar ve cinsiyet ipucu vermez. Perde güvenilir ölçüldüyse davranış değişmez.

## v2.100 — Türkçe "İ" ile başlayan kelimeler artık doğru tanınıyor

Terim tutarlılık paneli, büyük "İ" ile başlayan kelimeleri yanlış küçültüyordu: "İstanbul" → "stanbul" oluyor ve "istanbul" ile hiç eşleşmiyordu. Bu yüzden aynı terimin büyük/küçük yazımı iki ayrı kelime gibi görünüyordu. Artık Türkçe küçültme tek yerden yapılır; "İstanbul" ve "istanbul" aynı kelime sayılır, gerçek yazım farkları yine yakalanır.

## v2.99 — Hızlı onay sayısı artık listeyle aynı

"Hızlı onaya uygun" sayısı ile filtreye geçince listelenen bölüm sayısı farklıydı: sayaç 1 derken liste 2 bölüm gösteriyordu. Çünkü sayaç "önceki bölümle çakışma" denetimini yapıyor, liste yapmıyordu. Artık sayaç, liste ve toplu onay düğmesi aynı ölçütü kullanır; listelediğiniz bölüm toplu onayda atlanmaz.

## v2.98 — Paragraf ve bölme, modelin çıktısını artık silmiyor

Adli ayrım kuralı gereği modelin ürettiği ham metin hiçbir işlemde silinmemelidir. Paragraf oluşturduğunuzda modelin çıktısı tamamen kayboluyordu; bölme yaptığınızda ise aynı metin iki yarıya kopyalanıyordu (iki bölüm de "model tüm metni söyledi" diyordu). Artık paragrafta model çıktısı birleştirilir, bölmede adil biçimde paylaştırılır. Farklı modeller karışırsa model adı boş bırakılır (yanlış atıf yapılmaz).

## v2.97 — Zaman alanları artık doğrulanıyor

Başlangıç/bitiş alanlarına geçersiz bir değer yazıldığında (harf, 99 saniye, ters aralık) bu değer sessizce kaydediliyor ve raporda "00:00:00.000" olarak görünüyordu. Artık geçersiz değer KAYDEDİLMEZ: alan eski değerine döner ve neden kabul edilmediği söylenir. Türkçe ondalık virgülle de yazabilirsiniz (00:00:05,250 → 00:00:05.250).

## v2.96 — SHA-256 doğrulaması artık sahte "eşleşti" demiyor

Dosya özeti (SHA-256) hesaplanamadığında uygulama bunu "doğrulandı" sayabiliyordu. Bu özellikle LAN IP üzerinden http:// ile çalışırken oluyordu (tarayıcı güvenli bağlantı olmadan özet hesaplamaz). Artık böyle bir durumda "DOĞRULANAMADI" der ve nedenini söyler; dosya değişmiş sayılmaz ama doğrulanmış da sayılmaz. "Dosya değişmiş olabilir" uyarısı yalnız özetler gerçekten farklıysa çıkar. SHA-256 doğrulaması için https veya localhost kullanın.

## v2.95 — Dosya birleştirmede "eski dosya" yanlış belirleniyordu

Birleştirmede "karşı dosya daha yeniyse onun değeri alınır" kuralı var. Ama bir dosyanın son düzenleme zamanı hiç güncellenmiyordu; yalnız ilk oluşturulduğu tarih kalıyordu. Bu yüzden aylarca düzenlediğiniz bir dosya "en eski" görünüp karşı taraftan gelen değer tarafından sessizce ezilebiliyordu. Artık her düzenleme zamanı tazeler; bir dosyayı yalnız açmak ise onu "yeni" göstermez.

## v2.94 — Dosya birleştirmede ölçüm ve konuşmacı bilgileri artık kaybolmuyor

İki dosyayı birleştirdiğinizde, aynı ses kaydına ait seviye ölçümleri, konuşmacılar, köken/teslim bilgisi, referans metni ve delil günlüğü hiç aktarılmıyordu — üstelik "çakışma yok" deniyordu. Artık bu bilgiler karşı taraf doldurmuşsa gelir; birleştirme öncesi kaç bilginin alınacağı yazar. İki tarafta farklı değer varsa sessizce seçilmez, çakışma olarak gösterilir ve bu dosyadaki değer korunur.

## v2.93 — Gerçek cümleler artık "boş/dolgu" sayılmıyor

Uygulama, "konuşma", "müzik", "nefes" gibi bir kelimeyle BAŞLAYAN her metni dolgu (boş) sayıyordu. Bu yüzden "Konuşma sırasında bağırdı", "Nefes alıyor", "Müzik kutusu çalındı" gibi gerçek cümleler deşifreden çöpe atılabiliyor, kayıt "anlamlı konuşma bulunamadı" uyarısı alabiliyordu. Artık yalnız gerçek dolgu etiketleri ((Konuşma), [Müzik] gibi) dolgu sayılır; cümleler korunur. Etkilenmiş kayıtlarınızı yeniden çözümlemeniz önerilir.

## v2.92 — Sessizlik ve perde ölçümü düzeltildi (stereo kayıtlar)

Bu ölçümler yalnız sol kanalı okuyordu. Konuşma sağ kanalda ise bölüm "tamamen sessiz" sanılıyor, size "bu bölüm sessiz" uyarısı veriliyordu; perde de ölçülemiyordu. Artık en yüksek sesin olduğu kanal kullanılır ve hangi kanaldan ölçüldüğü yazılır. Eski sessizlik ölçümleri geçersiz sayıldı: bölüm detayındaki "Sessizlik ölç" düğmesiyle yeniden ölçün. Yeniden ölçülmemiş değer gösterilmez.

## v2.91 — Ses seviyesi ve kırpılma ölçümü düzeltildi (stereo kayıtlar)

Ölçüm, iki kanalı ortalamayla tek sese indiriyordu. Bu yüzden ses yalnız bir kanalda ise tepe düzeyi olduğundan düşük görünüyor, tek kanaldaki kırpılma ise tamamen görünmüyordu — kırpılmış bir kayıt "kırpılma yok" diye rapora girebiliyordu. Artık tepe ve kırpılma kanalların EN KÖTÜSÜNDEN ölçülür ve hangi kanal olduğu yazılır. Önceki sürümlerle yapılmış seviye ölçümleri geçersiz sayıldı; kaydı açıp "Seviye ölç" düğmesine basarak yeniden ölçün. Yeniden ölçülmemiş kayıtlar raporun seviye tablosuna girmez.

## v2.90 — Rapordaki "çözümleme doğruluğu" (WER) tablosu düzeltildi

Bu tablo, modelin ürettiği metni ölçmesi gerekirken sizin düzelttiğiniz metni ölçüyordu. Sonuç ters çıkıyordu: model kötüyken "%0 hata", model çok iyiyken "%100 hata" gibi görünebiliyordu. Artık yalnız modelin HAM çıktısı ölçülür; sizin düzeltmeleriniz oranı değiştirmez. Model çıktısı saklanmamış eski kayıtlar bu tabloya girmez (uydurma oran gösterilmez). Daha önce üretilmiş raporlardaki WER değerleri güvenilir değildir; yeni sürümle yeniden üretin.

## v2.89 — Eski dosyalarınızdaki onaylar artık silinmiyor

Önceki sürümde, eski (v2) biçimindeki bir dosyayı açtığınızda onayladığınız bölümler sessizce "Kontrol bekliyor"a dönüyordu; dosya açılır açılmaz onaylarınız kayboluyordu. Artık eski dosyalar açıldığında onaylar korunur ve sayaçlar doğru görünür. Daha önce bu sürümle açılıp onayları silinmiş bir dosyanın kaybı geri getirilemez; elinizde eski bir yedek varsa onu açtığınızda onaylar korunur.

## v2.88 — Onay artık metne bağlı — metni değiştirirseniz yeniden onaylayın

Önceki sürümde onayladığınız bir bölümün metnini değiştirdiğinizde onay duruyordu; yani kontrol etmediğiniz yeni metin rapora "Onaylandı" olarak girebiliyordu. Artık metin değişince bölüm otomatik olarak "Kontrol bekliyor"a döner ve ekranda neden döndüğünü söyleyen bir uyarı çıkar. Değişikliği dinleyip yeniden onaylamanız gerekir. Aynı metni yeniden yazarsanız onayınız korunur.

## v2.87 — Kayıt sorunu giderildi — çalışmanız artık kaydediliyor

Önceki sürümde bir bölüme tıkladıktan sonra yaptığınız değişiklikler tarayıcıya yazılamıyor ve sayfayı yenileyince kayboluyordu. Uyarı da yeterince görünmüyordu. Her ikisi düzeltildi. Bundan sonra bir yazma sorunu olursa ekranın üstünde büyük bir uyarı çıkar ve ne yapmanız gerektiğini söyler. Kaybolan çalışma geri getirilemez; elinizdeki dosyaları "Paket oluştur" ile yedeklemeniz önerilir.

