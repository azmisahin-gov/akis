# Yardım Ekranı Değişiklik Geçmişi

Bu dosya, **v2.408**’de yardım ekranından çıkarılan “Son değişiklikler (vX)”
bölümlerini saklar. Yardım ekranı artık yalnız güncel davranışı anlatır;
sürüm bazlı notlar burada ve [`CHANGELOG.md`](../../CHANGELOG.md) dosyasındadır.

### Son değişiklikler (v2.401)

**Belge kimliği.** Her dosyaya mahkemenin **dosya numarasından ayrı** bir **rapor no** verilir (ör. `R-2026-A1B2C3`); kapakta **RAPOR TARİHİ’nin hemen altında** görünür ve her açılışta değişmez. Dosya bilgileri → Bilirkişi künyesi altındaki **Rapor no** alanından elle değiştirebilirsiniz; elle yazdığınız değer korunur. Rapor no **56.12 uzmanlık kodu değildir**; dosya numarası üst bilgide, 56.12 sol altta kalır. **Sicil numarası** etiketi artık her yerde aynıdır: **Bilirkişilik Sicil No**. QR yoktur (doğrulanabilir hash sayfası olmadan süs olurdu).

### Son değişiklikler (v2.387)

**Üst yazı sıfırdan yapıldı.** Sol taraftaki dar form kaldırıldı; alanlar sağ çekmecede. Kâğıt A4 oranında ve sayfa sayısı gerçekten ölçülür. Yazdırmada rapor başlığı/alt bilgisi ve sayfa numarası artık **üst yazıya basılmaz**; ekrandaki A4 yüksekliği yazdırmada ikinci boş sayfa üretmez. “Rapor içi ek” kaldırıldı (rapor içi ek kavramı v2.380'de kalkmıştı; çift üretim yapıyordu). Bölüm eki artık raporun **tüm** bölümlerinden seçilir. Dosya adları tarih taşır (`UstYazi_…_YYYY-MM-DD.udf`, `EK-01_…`). “Üst yazı + rapor (2 dosya)” kaldırıldı; tek ZIP düğmesi kaldı.

### Son değişiklikler (v2.386)

**Kurumsal belge tasarımı (v2.386).** Üst bilgi: solda **Dosya No**, sağda **BİLİRKİŞİ RAPORU**; alt bilgi: solda **uzmanlık alanı**, sağda **gerçek “Sayfa N / M”** (ilk sayfa 1). Kapakta mahkeme adı **kesme işareti olmadan** yazılır ve **BİLİRKİŞİ RAPORU** en belirgin başlıktır. **Rapor künyesi iki sütunlu sade** yerleşime geçti; renkli hücre, dikey bölme, kart ve gölge yok, bilgi kaybı yok. Tablolar varsayılan **nötr gri**. Rapor → Ayarlar → **Biçim**’den künyeyi “Klasik tablo”, tabloları “Koyu mavi” yapabilirsiniz; içerik değişmez. UDF’e üst/alt bilgi eklenmedi (şemada doğrulanmış alan yok).

### Son değişiklikler (v2.385)

**Deşifre tablosu satırları eksilmez (v2.385).** Word çıktısında **her ses kaydı yeni sayfadan** başlar; tablo sayfa dibinde başlamaz, böylece ikinci kaydın **beş satırının tamamı** görünür ve başlık satırı sonraki sayfalarda **yinelenir**. DOCX yazılmadan önce **XML doğrulanır**; metindeki **görünmez kontrol karakterleri** temizlenir, tek bir bozuk karakter dosyayı açılamaz yapamaz. UDF ve v2.384 düzeltmeleri korunur.

### Son değişiklikler (v2.384)

**Belge akışı temizlendi (v2.384).** Word çıktısında **kısa bölümler aynı akışta** yer alır: ilk dört bölüm ve materyal tutanağı artık kendi sayfalarını zorlamaz; böylece **tek paragraf kalan sayfa** oluşmaz. Tablo sonundaki **açıklama notu tablonun son satırıyla aynı sayfada** kalır ve paragraf **ikiye bölünmez**. Kanıt tablosunda belirsiz okuma hücresi **kısa “Belirsiz okuma”** yazar; iki okuma ve seçim tablonun altındaki **“Belirsiz okumalar”** notunda tam olarak durur — belirsizlik gizlenmez. İçindekiler yine kendi sayfasından başlar; kalan v2.383 düzeltmeleri korunur.

### Son değişiklikler (v2.383)

**Okuma metni durumu ve konuşmacı tablosu (v2.383).** Okuma metninde her paragrafın yanında **kontrol durumu** yazar: **Onaylandı**, **Anlaşılmadı** veya **Belirsiz okuma (seçilen: …)**. Anlaşılmayan bölümün metni silinmez; ancak doğrulanmamış ifade artık doğrulanmış gibi okunmaz. Konuşmacı tablosunda uzun dosya adları yerine **Kayıt 1 / Kayıt 2** kısa adları kullanılır; tam adlar tablonun altındaki **KAYIT NUMARALARI** satırındadır. **Rol** sütunu ve sütun başlıkları ortadan bölünmez. Word çıktısında **İÇİNDEKİLER kendi sayfasından** başlar; bölüm başlığı, giriş cümlesi ve tablo **aynı sayfada** kalır. Son kontrol listesindeki **kalan gün**, bugüne göre değil **rapor tarihine** göre hesaplanır.

### Son değişiklikler (v2.351)

**Kurgusal demo paketi eklendi (v2.351).** Gerçek veri girmeden denemek için **demo paketi**: 2 gerçek örnek ses kaydı, 12 bölüm (onaylı · belirsiz okuma · bekleyen · anlaşılmadı), **S/K konuşmacı eşleştirmesi**, 3 soru, teslim/iade tutanağı ve üst yazı. **Paketten yükle** ile açılır. Kişi ve dosya bilgileri **tamamen kurgusaldır**.

### Son değişiklikler (v2.350)

**Boş tablolar ve eski yöntem metni düzeltildi (v2.350).** Veri yokken rapor **boş tablo basmıyor**: envanter, kayıt kökeni, konuşmacılar ve eklerde yalnız **“kayıt yok” cümlesi** yazılıyor; **“—” satırları ve görünmez karakterler** kaldırıldı. Böylece **HTML, DOCX ve UDF aynı metni** veriyor. Yazılım desteği kullanılmadıysa **“yararlandım” girişi** ve doğrulama cümlesi basılmıyor. Önceki sürümlerde oluşturulmuş dosyalardaki **eski yöntem metni** (uzman düzenlemediyse) yeni anlatıma çevriliyor; elle yazılmış metne dokunulmuyor.

### Son değişiklikler (v2.349)

**Rapor dilinde kalan ifadeler tamamlandı (v2.349).** Boş çözümleme durumu artık **“otomatik konuşma tanıma”** demiyor; delil edinmede özetler **“hesaplanabildiği ölçüde”** karşılaştırılıyor; bütünlük girişi **“bit düzeyinde bütünlüğü gösterir”** yerine **“karşılaştırma yapılmasına yarar”** diyor; kısa özetin ayrıntıyla **“aynı veriden üretildiği”** belirtiliyor; teslim kontrolü ve konuşmacı kodu uyarıları **zorunluluk yerine öneri** dili kullanıyor; teknik tabloda **“MODEL”** yerine **“KULLANILAN YAZILIM”** yazıyor. Hepsi Ayarlar’dan düzenlenebilir.

### Son değişiklikler (v2.348)

**Rapor metinleri Ayarlar’dan düzenlenebilir (v2.348).** “Kendi varsayılan metinlerim” artık **15 rapor metnini** kapsar: yöntem · sınırlılıklar · sonuç · **kapsam beyanı** · **hukuki dayanaklar** · **gizlilik** · bütünlük notu · yazılım desteği açıklamaları · WER ve ses düzeyi açıklamaları · teslim kontrolü notu · gömülü metadata açıklaması. Metinler **yalnız bu tarayıcıda** saklanır, **dosyaya yazılmaz**; bölümü açık olan **tüm raporlarda** kullanılır. Her metin için **“Uygulama varsayılanını yükle”** ve **“Bu metni varsayılana döndür”** vardır. Hukuki dayanak metninde **doğrulanmamış mevzuat/standart künyesi eklenmemesi** uyarısı durur; tarafsızlık beyanı kapsam dışıdır.

### Son değişiklikler (v2.347)

**Rapor dili bilirkişinin anlatımına çekildi (v2.347).** İnceleme yöntemi **birinci kişiyle** yazıldı; **SHA-256 özeti yalnız hesaplandıysa** gösterildiği koşullu belirtildi. “Otomatik konuşma tanıma / yapay zekâ kullanımı” bölümünün başlığı **“İnceleme ve çözümleme yöntemi”** oldu; **ASR / yapay zekâ / model çıktısı** ifadeleri ana anlatımdan çıkarıldı, yazılım desteği sade dille açıklandı. **Kontrolü tamamlanmamış bölümler onaylanmış sayılmaz**; işlem günlüğü ve dosya özetlerinin **neyi kanıtlamadığı** sınırıyla yazıldı. Fizikî teslimde imza/nüsha **zorunluluk gibi sunulmuyor**, bilinmeyen işlem **bilinmiyor** olarak yazılıyor. Metinler hukuki onay değildir; danışman görüşü alınacak başlıklar `docs/METIN_ENVANTERI.md` §9’da işaretlidir.

### Son değişiklikler (v2.346)

**Metin envanteri güvenilir hâle getirildi (v2.346).** Envanter artık **nesneleri “[object Object]” olarak basmıyor**, dizileri okunabilir yazıyor, **fonksiyon değerlerini kaynak kod olarak göstermiyor** (dinamik metin sayıyor). Rapor/üst yazı/tutanak üreticilerine **doğrudan yazılmış cümleler taranıp** listeye ekleniyor. Her metin için **belge/bölüm · koşul · kim düzenleyebilir · tür · durum** (aktif/koşullu/kullanılmıyor) yazılıyor; sürüm **uygulamanın sürümünden** okunuyor. Görsel değişiklik yok.

### Son değişiklikler (v2.345)

**Yöntem, sınırlılık ve sonuç tek yerden düzenlenir (v2.345).** Aynı üç metin hem **İnceleme** görünümünde hem **Rapor → Bölüm düzenle** panelinde düzenlenebiliyordu; ayrıca İnceleme’de alanlar **boş görünürken** rapora varsayılan cümle basılabiliyordu. Artık tek yer: **Rapor görünümü → belgede bölüme tıkla → Bölüm düzenle**. İnceleme’deki “Yöntem ve değerlendirme” sekmesinde ikinci kopya yok; yerine kısa açıklama ve **“Rapor’da aç”** düğmeleri var. Yeni dosyada hangi metnin geleceğini **Ayarlar → Kendi varsayılan metinlerim** belirler.

### Son değişiklikler (v2.344)

**Metin listesi belgesi (v2.344).** Uygulamadaki tüm rapor metinleri (künye, bölüm girişleri, beyanlar, gizlilik, hukuki dayanak, otomatik çözümleme sınırı, fizikî tutanak, üst yazı ve kısa etiketler) tek belgede toplandı: `docs/METIN_ENVANTERI.md`. Her metnin nerede düzenlendiği ve hangilerinin hukuki beyan olduğu yazar; belge koddan üretilir, metinler değişince güncelliği denetlenir.

### Son değişiklikler (v2.343)

**Kayıtlı metinlerim: tek tıkla alana ekle (v2.343).** Rapor bölümlerindeki metin alanının altında **“Kayıtlı metinlerim”** kutusu var. Yazdığınız metni **kısa bir adla kaydedin**; sonraki dosyalarda **tek tıkla** alana ekleyin — her seferinde aynı cümleleri yeniden yazmazsınız. Kayıtlar **yalnız bu tarayıcıda** tutulur; dosyaya ve pakete girmez, **birleştirmede çakışma üretmez**. Ekleme metni **alana yazar** (kopya); canlı bağ yoktur, sonrası normal düzenlemedir. Alanda dosyaya kaydedilmiş metin varsa ekleme **önce onay ister** (sessiz ezme yok); silme de onay ister. Tarafsızlık beyanı için ayrı **“Engel bulunmadığını yaz”** düğmesi vardır.

### Son değişiklikler (v2.342)

**Kendi varsayılan metinlerinizi yazın (v2.342).** **Ayarlar → Kendi varsayılan metinlerim**: **inceleme yöntemi**, **teknik sınırlılıklar** ve **sonuç** metnini bir kez yazın; her yeni dosyada o metin gelir — **kod değişikliği gerekmez**. **“Uygulama varsayılanını yükle”** mevcut metni alıp düzenlemenizi sağlar. Yazdığınız metin **yalnız bu tarayıcıda** saklanır (pakete girmez) ve **dosyaya yazılmaz**: alan boşsa basılır, siz yazınca dosyaya kaydedilir. Bölüm düzenleyicide metin varsayılandan geliyorsa **“VARSAYILAN METİN”** rozeti görünür; **“Varsayılana dön”** alanı boşaltır (dosyadaki metin silinir). **Tarafsızlık beyanı bilinçli olarak buraya alınmadı**: kişisel beyandır, kendiliğinden dolmaz.

### Son değişiklikler (v2.341)

**Tarafsızlık beyanı 56.12 anlamına çekildi (v2.341).** Künyedeki alan artık **“TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI”**. Bu alan **taahhüt değil beyandır**: 56.12 künyesi **“engel bulunmadığı”** ya da **“varsa açıklama ve merciye bildirim”** ister. Uygulama **kendiliğinden beyan yazmaz**; varsayılan boştur ve **boşsa rapora satır basılmaz**. İsterseniz **“Engel bulunmadığını yaz”** düğmesi hazır cümleyi alana koyar — yalnız siz bastığınızda; alan doluysa **ezilmez**. Sağ paneldeki eski **“ekler · tarafsızlık”** başlığı düzeltildi (ek alanı yok; ekler otomatik). Eski sürümden kalan görünmez **“raporun ekleri”** alanı birleştirmeden çıkarıldı: artık kimsenin görmediği bir alan için “çakışma” çıkmaz.

### Son değişiklikler (v2.340)

**Rapor içi ekler: ad ve biçim (v2.340).** Raporun ön bölümündeki ek listesi artık **“RAPOR İÇİ EKLER”** adını taşır; **üst yazıdaki EK-1/EK-2 belge setiyle karışmaz** (üst yazı ayrı belgeleri sunar, bu liste raporun **kendi içindeki** ekleri gösterir). Liste **“1. BAŞLIK · 2. BAŞLIK…”** biçiminde kısaldı: “Rapor eki” öneki altı kez tekrarlanmaz (künye satırı **259 → 199** karakter). Numara ve sıra değişmez; EKLER bölümündeki başlıklar **“Rapor eki N. …”** olarak kalır. EKLER bölümü kapalıysa liste hiç yazılmaz (boş vaat yok); fizikî kayıt girilmemişse EK-1 listede kalır, çünkü o ek **“kayıt girilmemiştir”** beyanını basar.

### Son değişiklikler (v2.339)

**Teslim kontrol listesi raporda (v2.339).** Raporun **EK-5 “Son kontrol listesi”** eki teslimden önce otomatik denetim yapan bir **TESLİM KONTROLÜ** tablosu taşır: dosya numarası, mahkeme, bilirkişi, inceleme konusu, kayıt ve bölüm durumu, kontrol bekleyen bölüm, belirsiz okumada seçim, konuşmacı ataması ve kod çakışması, bölümlenmemiş ses aralığı, SHA-256 doğrulaması, son teslim tarihi, rapor tarihi ≤ son teslim ve fizikî materyal iadesi. Her satırda **DURUM** metinle yazar: **Tamam · Eksik · Bilgi**. **“Bilgi” eksik değildir**: alan isteğe bağlıdır ya da ölçüm yapılmamıştır; uydurma “Eksik” üretilmez. Tablo **HTML, DOCX ve UDF** çıktısında aynı satırları basar; yazdırılan raporla birlikte gelir.

### Son değişiklikler (v2.338)

**Gecikme açılışta bildirilir (v2.338).** Son teslim tarihi geçmiş dosyayı açtığınızda ekranın üstünde kırmızı şerit çıkar: **hangi dosya, kaç gün gecikti, son teslim tarihi**. Şerit **günde bir kez** gösterilir (aynı gün tekrar açmak taciz etmez, ertesi gün yeniden hatırlatır). **Dosyayı aç** Dosya sayfasına gider; **×** kapatır. Başka dosyalar da gecikmişse adlarıyla sayılır. **Tarih girilmemişse ya da okunamıyorsa uyarı çıkmaz**; “bugün son gün” gecikme sayılmaz. Bu uyarı bilgi kaybı değil **takvim** uyarısıdır; kayıtlarınız kaydedilmeye devam eder.

### Son değişiklikler (v2.337)

**Ölü kod ve yanlış yardım cümlesi düzeltildi (v2.337).** Görsel veya davranış değişikliği yok. Bölüm listesinde artık kullanılmayan **öncelik rozeti üreteci** ve kullanılmayan **sayfa sayacı** koddan kaldırıldı; **öncelik bilgisi bölüm detayının Durum satırındaki çipte** durmaya devam ediyor. Bu sayfadaki bir sürüm notu, öncelik rozetinin listede olduğunu söylüyordu; rozet **v2.186**’da detaya taşındığı için cümle düzeltildi. Bir test yalnız fonksiyonun varlığına baktığı için kaldırılmış bir özelliği “korunmuş” sayıyordu; test artık **görünen yeri** denetliyor.

### Son değişiklikler (v2.336)

**Rapor künyesi tek bölüm, alanlar tek tek açılıp kapanabilir (v2.336).** Ayrıntılı “Rapor künyesi” ile “Künye alanları” aynı bilgileri iki kez yazıyordu; artık **tek RAPOR KÜNYESİ** var. İskelette bölüm satırının altındaki **“Alanlar · N/M”** listesinden her alanı tek tek kapatabilirsiniz; kapatılan alan üç çıktıda da görünmez, veri silinmez. **Keşif/inceleme tarihi** yerine tek anlam: **İnceleme tarihi**. **Uzmanlık alanı** tam metinle gelir ve dosya künyesinden değiştirilebilir. **İnceleme konusu** boşsa rapor hazırlığında engelleyen madde çıkar. **Raporun ekleri** EKLER bölümünden otomatik üretilir; **tarafsızlık beyanı** künyede kapatılabilir bir satırdır. Kısa özet süreleri birimlidir (sn/dk/sa).

### Son değişiklikler (v2.335)

**Toplu çözümleme ve aktarma bildirimleri (v2.335).** Toplu çözümleme bittiğinde uygulama kaç kaydın tamamlandığını ve kaç kaydın **BAŞARISIZ** olduğunu söyler; bir kayıt çözümlenemezse “hepsi oldu” izlenimi vermez. Başarısız kayıtları tek tek yeniden deneyin. Paketten yükleme başarısız olduğunda uyarı artık **kritik uyarı** olarak duyurulur.

### Son değişiklikler (v2.334)

**Bozuk paket dosyası sessizce atlanmaz (v2.334).** Bir paketten geri yükleme sırasında dosya okunamazsa ekranın üstünde **kapatılana kadar duran kırmızı şerit** çıkar: kaç dosyanın geri yüklenemediğini, hangileri olduğunu ve ne yapılacağını söyler. Sağlam dosyalar alınmaya devam eder; bozuk dosyanın ham kaydı **kurtarma alanında** saklanır. Paketi yeniden deneyin veya bozuk dosyayı paketten çıkarın.

### Son değişiklikler (v2.333)

**Ses silinemezse artık görünür (v2.333).** Bir ses kaydını kaldırdığınızda dosya tarayıcı deposundan **gerçekten silinemezse** uygulama **“kaldırıldı” demez**: kaydın listeden kalktığını ancak sesin tarayıcıda kaldığını söyleyen **kırmızı uyarı** çıkar. Aynı kural **kalıcı silme**, **test dosyalarını kaldırma** ve **fizikî belge kaldırma** için de geçerlidir. Sesi tamamen kaldırmak için tarayıcı verilerini temizleyin.

### Son değişiklikler (v2.332)

**Ses yazılamazsa artık görünür (v2.332).** Tarayıcı deposu doluysa veya izin yoksa ses dosyası kalıcı depoya yazılamayabilir. Uygulama artık **“kayıt eklendi” deyip geçmez**: hangi kayıtların sesinin yazılamadığını **kırmızı uyarıyla** söyler ve kayıt seçildiğinde **kalıcı uyarı kutusu** gösterir. Bu sesler yalnız o oturumda çalınır; sayfa kapanınca kaybolur. Depolama alanını boşaltıp dosyayı yeniden ekleyin veya hemen **paket oluşturun**. Paketten/delil paketinden geri yüklemede yazılamayan ses de **eksik ses** olarak bildirilir.

### Son değişiklikler (v2.331)

**Belge paketi artık Word kopyalarını da içerir (v2.331).** Üst yazı ekranındaki **⤓ Tüm belgeler (UDF + DOCX)** düğmesi her belgeyi **iki biçimde** indirir: **.udf** (Bilirkişi Portalı/UYAP için) ve **.docx** (Word kopyası). Böylece pakette yalnız UDF değil, düzenlenebilir Word kopyaları da bulunur. İçindeki **belgeler.json** her dosyayı **ayrı satır** olarak (sıra, EK numarası, tür, **biçim**, dosya adı, bayt, **SHA-256**) listeler; **SHA256SUMS.txt** her dosya için tek satır özet taşır. Bir belgenin bir biçimi üretilemezse paket **eksik indirilmez**; hangi belge ve biçim olduğu yazılır. Paket bir **arşiv/taşıma** paketidir; UYAP'a tek belge gibi gönderildiği iddia edilmez.

### Son değişiklikler (v2.329)

**T.C. iki şablonda (v2.329).** T.C. satırı hem üst yazıda hem raporda, **ortada, siyah ve sade**. Üst yazının punto tabanı düzeltildi (gövde **12 punto**); muhatap 12, imza unvanı 12, sicil 11. Raporda T.C. kâğıt ölçeğini izler.

### Son değişiklikler (v2.328)

**Üst yazı Word çıktısı düzeldi (v2.328).** `.docx` dosyası boş açılıyordu; belge yapısı onarıldı. Ayrıca **T.C. ayrımı** netleştirildi: **raporda var** (kapak), **üst yazıda yok**. Üst yazı alt bilgisinde sayfa numarası basılmaz.

### Son değişiklikler (v2.327)

**Üst yazı standarda uydu (v2.327).** Üst yazı kendi biçimini kullanır (12 pt Times New Roman, 15 mm, 1,15 satır, 1,25 cm girinti). **Muhatap, İlgi, tarih, imza ve ek listesi otomatik** üretilir; **T.C., Sayı ve hitap satırı kaldırıldı**. İmza çizgisi varsayılan kapalı. Rapor biçimi üst yazıyı etkilemez.

### Son değişiklikler (v2.325)

**Tek ZIP + sayfa tahmini (v2.325).** Üst yazı ekranındaki **⤓ Tüm belgeler** düğmesi üst yazıyı, raporu ve bütün belge eklerini **tek dosyada** indirir; içindeki **belgeler.json** sıra, tür, dosya adı ve **SHA-256** taşır. Ek listesinde **≈ sayfa** tahmini görünebilir (yalnız ekran; UYAP/Word düzeni farklı sayfa üretebilir). Rapor içi ekler artık **“Rapor eki 1, 2…”** diye adlandırılır.

### Son değişiklikler (v2.324)

**Üst yazıya ek ekleme (v2.324).** **Belge ekleri** panelinde **＋ Teknik bilgiler** (bölümleri rapordan çıkarır, EK-2 yapar), **＋ Rapor içi ek** (rapor ekini belgeye taşır) ve **＋ Serbest ek** (başlık + metin) var. Ekler **↑↓** ile sıralanır, **⤓** ile UDF indirilir, **✎** ile düzenlenir, **×** ile kaldırılır. Ek belgesinde kapak/içindekiler/imza olmaz; **aynı içerik raporda tekrar etmez**.

### Son değişiklikler (v2.323)

**Üst yazı ayrı belge (v2.323).** Rapor ekranında **Rapor | Üst yazı** sekmeleri var. **Üst yazı**, mahkemeye hitaben **bir sayfalık sunuş yazısıdır** ve **ayrı bir dosya** olarak (UDF/DOCX) indirilir; **rapor onun EK-1**'idir. **“Üst yazı + rapor (2 dosya)”** tek tıkla iki dosyayı indirir. Yer, tarih, muhatap, konu ve gövde metnini düzenleyebilirsiniz; boş bırakılan alan **satır üretmez**. **Mahkeme, dosya numarası veya bilirkişi adı eksikse üst yazı üretilmez** — eksikler ekranda yazar. Raporun kendi çıktısı değişmedi.

### Son değişiklikler (v2.322)

**Etiket menüsü onarıldı (v2.322).** Menü artık **segment listesine doğru (sola)** açılır ve **deşifre metni alanını örtmez**. **Hiç seçim yapılmasa da** üst **×**, alt **Kapat**, **Esc** ve dış tıklama kapatır. **“Etiketleri temizle”** yalnız `[etiket]` işaretlerini kaldırır; **metnin kendisi korunur**, bilinmeyen köşeli parantezler (`[bkz. 3]`, `[...]`) dokunulmaz. Onay ister ve Ctrl+Z ile geri alınır. Ayrıca etiket eklendikten sonra menü yeniden açılmıyordu; düzeltildi.

### Son değişiklikler (v2.320)

**30 etiket geri + kapatma garantisi (v2.320).** Etiket menüsünde **30 etiketin tamamı** (12 gözlem kavramı dâhil) görünür; başlıkta **“Etiket ekle · 30”**. Alt **Kapat** şeridi sabittir; kapatma **yakalama aşamasında** da bağlanır. Menü kaydırılır; hiçbir etiket gizli değildir. EK-5 anahtarı 30 metin + 12 gözlem listeler.

### Son değişiklikler (v2.319)

**Görünür sürüm + tek tık yenile (v2.319).** Üst barda **⟳ vX.Y** düğmesi var; tıklayınca sayfa **önbelleği kırarak** yenilenir. İlk sürüm denetimi **hemen**, sonra 30 sn’de bir ve sekmeye dönüşte. Eski sürümde “Yeni sürüm hazır” şeridi çıkar. **Hangi sürümde olduğunuzu üst bardan ve sol alttan görebilirsiniz.**

### Son değişiklikler (v2.318)

**Envanter bütünlüğü ve menü kapatma (v2.318).** **EK-5 gösterim anahtarı** artık menüyle birebir: “Metin işaretleri” **o sürümde 18 etiketin tamamını**, “Gözlem işaretleri” **12 işaretin tamamını** listeler; eski/olmayan etiketler kaldırıldı. Etiket menüsünde **üstte ve altta “Kapat”**, ayrıca **dışarı tıklama/backdrop** ve **Esc** kapatır; tarayıcının kendi arama ×’i gizlendi. Gözlem panelinde de **“Kapat ×”** var.

### Son değişiklikler (v2.317)

**Etiket menüsü kapatma ve sade gözlem şeridi (v2.317).** “Etiket ekle” menüsünde sağ üstte **× Kapat**; **Esc**, dış tıklama ve düğmeye tekrar basma da kapatır. **“Metni temizle”** artık **onay ister** (yanlışlıkla silme yok). Metin alanı **~3 satır** (uzun metin kendi içinde kayar). Yan yana **8 gözlem düğmesi kaldırıldı**; tümü **“Gözlem işaretle”** panelinde, **etkin** işaretler alt şeritte çip olarak görünür.

### Son değişiklikler (v2.316)

**Menü kırpılması düzeltildi (v2.316).** **Etiket ekle** ve **Gözlem işaretle** menüleri artık kutunun içinde hapsolmuyor; **görünür alana oturur**, sağa taşmaz, sayfa yatay kaymaz. **Solda Etiket ekle** (metne), **sağda Gözlem işaretle** (rapora GÖZLEM sütununa) — rapor tablosunun sütun sırasıyla uyumlu. **18 metin etiketi**; **12 gözlem işareti** ayrı menüde, yinelenenler kaldırıldı. Menü dışarı tıklama/kaydırma/pencere boyutunda kapanır.

### Son değişiklikler (v2.315)

**Dosya görünümü (v2.315).** Soldaki **Dosya** artık ayrı bir **sayfa** açar: künye, taraflar, teslim durumu ve **tamamlanacaklar** tek ekranda. Düzenleme yine sağdaki **çekmecede** yapılır (form kimlikleri çoğaltılmaz). Sayfadaki **✎ Düzenle** çekmeceyi açar; **Git ›** ilgili görünüme geçer; **Rapor kontrolü →** raporu Kontrol modunda açar.

### Son değişiklikler (v2.314)

**Yeni gözlem işaretleri (v2.314).** **Duyulmuyor (ses yok/kısık)**, **uzaktan/zayıf konuşma**, **bozuk ses/artefakt** ve **dil değişimi** eklendi (toplam 12). **8 birincil + panel** (v2.317’de 8 birincil kaldırıldı; tümü tek panelde). Yeni **koşullu filtreler** yalnız sayı > 0 iken çıkar. Raporun **GÖZLEM** sütunu ve **EK-5** yeni etiketleri kendiliğinden basar. **Duyulmuyor ≠ anlaşılmaz ≠ Anlaşılmadı** (sonuncusu kontrol durumudur).

### Son değişiklikler (v2.313)

**Hızlı etiket sözlüğü (v2.313).** Hızlı ekle menüsü **gruplu ve aranabilir** oldu; 30 etiket var. `[duyulmuyor]` (ses yok/çok kısık) ile `[anlaşılmaz]` (ses var, kelimeler seçilemiyor) ayrıldı; **Anlaşılmadı** ise bölümün kontrol durumudur. Etiketlerin görünen adı ile metne giren değer artık **aynı**; “son kullanılan” 5 etiket hatırlanır. `[belirsiz]` etiketi yoktur; belirsizlik **Belirsiz okuma** durumudur.

### Son değişiklikler (v2.312)

**Teslim tarihi zekâsı (v2.312).** Görevlendirme tarihi + verilen süre girilince **son teslim tarihi otomatik** hesaplanır (elle yazılan korunur; **↻ Süreye göre hesapla**). Özet ekranındaki **TESLİM** panelinde ve **durum çubuğunda** **“N gün kaldı / N gün gecikti / Bugün son gün”** görünür; gecikme ve **rapor tarihi > son teslim** durumu **metinle** uyarır. Ray’a **Dosya** girişi eklendi. Tarih yoksa “—” yazar; **uydurma tarih üretilmez**.

### Son değişiklikler (v2.311)

**Terim/konu listesi (v2.311).** Rapor iskeletinde **TERİM VE KONU LİSTESİ** (varsayılan **kapalı**) var. Açınca transkriptte **en az 2 kez** geçen anlamlı sözcükler ve **geçiş sayıları** yazılır (ör. `depozito (3) · kira (2)`). Bir **özet değil**, yazım tutarlılığı/hızlı tarama yardımcısıdır; üç çıktı aynı metni verir.

### Son değişiklikler (v2.310)

**Kurumsal kâğıt biçimi (v2.310).** Rapor kâğıdı kurumsal görünüme kavuştu: **bölüm alt kuralı**, **tablo çerçevesi + başlık ayırıcı**, **çerçeveli imza bloğu**, **alt bilgi çift çizgi**. Yalnız **görsel**; metin ve üç çıktının (HTML/DOCX/UDF) içeriği **değişmez**.

### Son değişiklikler (v2.309)

**Gömülü metadata tüm dosyada (v2.309).** **Kayıt bilgileri → “Dosyadan oku”** büyük dosyada metadata’yı **sondan** da arar (ID3v1 son 128 bayt / MP4 `moov`). Baş 8 MB + gerekirse kuyruk 4 MB. Sonuç yine **cihaz beyanıdır**; doğrulanmış kayıt zamanı değildir.

### Son değişiklikler (v2.308)

**Kanıt zaman çelişkisi (v2.308).** Gömülü metadata (beyan) kayıt tarihi, dosyanın değişiklik zamanından (gözlem) belirgin biçimde sonra ise **Kayıt bilgileri**nde **⚠ Zaman çelişkisi** uyarısı ve **Rapor hazırlığı**nda madde çıkar. Bu bir **kanıt değil**, dikkat işaretidir; tarihlerden biri çözülemezse uyarı verilmez (1 gün tolerans).

### Son değişiklikler (v2.307)

**Soru ↔ bölüm önerisi (v2.307).** **İnceleme → Sorular** kartında **“İlgili bölümleri öner”**: soru metniyle **anlamlı sözcük örtüşen** bölümleri **zaman + alıntı + örtüşme sayısı** ile listeler; **Ekle** ile o bölüm soruya **zaman damgalı dayanak** olarak bağlanır. Otomatik bağlama yok; uydurma güven skoru yok — yalnız gözlenebilir kelime örtüşmesi.

### Son değişiklikler (v2.306)

**Satır menüsünde konuşmacı işlemleri (v2.306).** Bir bölüm satırının **⋮** menüsünde artık **“≈ Konuşmacıyı tahmin et”** ve **“Konuşmacı”** seçicisi (S1/S2…) var — çözümleme işlemleriyle **aynı yerde**. Tahmin öneridir; onaylamadan atama değişmez.

### Son değişiklikler (v2.305)

**Bölüm ↔ konuşmacı tablosu (v2.305).** **Konuşmacılar** sekmesinde her bölüm **zaman · kısa metin · konuşmacı seçici · ≈ öneri** olarak tek listede görünür. Atama satırdaki seçiciden yapılır; **Deşifre** sekmesine gitmeye gerek yok (değişiklik oraya da yansır). Filtre: **Tümü · Atanmamış · Otomatik**. ≈ = otomatik ön-atama (anonim benzerlik; kimlik değil).

### Son değişiklikler (v2.304)

**Konuşmacılar kendi sekmesinde (v2.304).** Kayıt kartı artık dört sekme: **Deşifre · Konuşmacılar · Ölçümler · Kayıt bilgileri**. Konuşmacı işi (otomatik ön-atama, ≈ tahmin, perde, ses tutarlılığı, gömme) **Konuşmacılar** sekmesinde; spektrogram/seviye/WER gibi sinyal ölçümleri **Ölçümler** (eski “Analiz”) sekmesinde. Davranış değişmedi; yalnız yerleşim ve ad düzenlendi.

### Son değişiklikler (v2.303)

**Konuşmacı yöntem notu (v2.303).** Rapor araç çubuğundaki **“Konuşmacı yöntem notu raporda görünsün”** anahtarı (varsayılan kapalı) açılırsa ve dosyada **otomatik konuşmacı ön-ataması** kullanıldıysa, Konuşmacılar bölümüne dürüst bir yöntem cümlesi eklenir (ses benzerliğine dayalı anonim kümeleme; kimlik tespiti değildir). Aksi hâlde **yazılmaz**.

### Son değişiklikler (v2.302)

**Bölüm bazında konuşmacı tahmini (v2.302).** Bölüm detayında konuşmacı alanının yanındaki **≈?** düğmesi, o bölümü mevcut konuşmacıların ses örnekleriyle karşılaştırıp **öneri** verir (ör. **≈ S2 · 0.91**). Yanındaki **Uygula** ile atanır; siz onaylamadan atama **değişmez**. Eşleşme belirsiz aralıkta ise **“belirsiz”** işaretlenir. Bu bir öneridir; **kimlik tespiti değildir**.

### Son değişiklikler (v2.301)

**Konuşmacıları otomatik ön-atama (v2.301).** Konuşmacılar panelinde **“Konuşmacıları önceden belirle (otomatik)”** düğmesi, **boş** bölümlerin konuşmacısını ses benzerliğine göre **S1, S2…** olarak ön-atar. Bu bir **öneridir** (anonim benzerlik; **kimlik tespiti değildir**); dinleyip düzeltirsiniz. Mevcut atamalar korunur, onay ister, **Ctrl+Z** ile geri alınır. Ön-atama yapılan bölümde **≈ otomatik** rozeti görünür; elle değiştirince kalkar.

### Son değişiklikler (v2.300)

**Soru dayanağı (v2.300).** İnceleme → **Sorular** kartında her soruya **zaman damgalı bölüm** bağlayın: açılır listeden bölümü seçip **＋ Bölüm ekle**. Bağlı bölümler çip olarak görünür; **×** ile kaldırılır. Raporun **Dayanak** satırı serbest notu ve bağlanan bölümleri (**kayıt · zaman aralığı · “alıntı”**) yazar. Bağlı bölüm/kayıt silinmişse o bağ **yazılmaz** (uydurma dayanak yok).

### Son değişiklikler (v2.299)

**↑↓ alt bölümleri birlikte taşır (v2.299).** Rapor iskeletinde bir bölümü **↑↓** ile taşıdığınızda **alt bölümleri de birlikte** hareket eder; sıra artık sessizce geri alınmaz. Aynı düzeyde taşınacak komşu yoksa (ör. ilk alt bölümde ↑) uygulama **nedenini söyler**: başka düzeye taşımak için sürükleyin. Düz liste (alt bölüm yokken) davranışı değişmedi.

### Son değişiklikler (v2.298)

**EKLER alt grup olabilir (v2.298).** EKLER’i başka bölümün altına sürükleyin; EK-1… içerikleriyle birlikte alt grup olur. Gövde bölümünü EKLER’e almak için EK düğmesi kullanılır.

### Son değişiklikler (v2.297)

**Alt bölümler (v2.297).** Bölümü başka bölümün ortasına bırakın: alt bölüm olur (1.1 / A.1); üst/alt kenara bırakın: aynı düzeyde sıralanır. Derinlik sınırsız, döngü engelli.

### Son değişiklikler (v2.296)

**Bölümleri sürükleyerek sıralayabilirsiniz (v2.296).** İskelette bölüm/ek sürükleyip bırakın; ↑↓ düğmeleri korunur. Filtre açıkken sürükleme kapalıdır; Ctrl+Z ile geri alınır.

### Son değişiklikler (v2.295)

**Tablo sütun başlıkları düzenlenebilir (v2.295).** Kontrol → Rapor alanları panelinde her sütunun yanındaki başlık girişiyle başlığı değiştirin. Boşsa varsayılan kullanılır; veri değişmez.

### Son değişiklikler (v2.294)

**Konuşmacı süreleri ayrı bölüm (v2.294).** Süre tablosu “Konuşmacılar” içinden çıkarıldı; iskelette ayrı açılıp kapatılabilir ve sıralanabilir. İçerik değişmedi.

### Son değişiklikler (v2.293)

**Dosyalar arası kişiler artık Dosya bilgileri çekmecesinde (v2.293).** Kişiler (K) paneli Analiz sekmesinden **Dosya bilgileri** çekmecesine taşındı. Kişi ekleme/düzenleme/silme orada; kayıt kartındaki **Aynı kişi** bağlantısı yerinde. Silme onay ister; bağlı konuşmacı, ses ve metin **korunur**, yalnız eşleştirme kalkar.

### Son değişiklikler (v2.292)

**Atanmamış bölümler benzer sese göre gruplanır (v2.292).** Ses gömme ölçümünde **Grup A · N bölüm** listesi çıkar; **Git** grubun ilk bölümüne gider, **Ata** seçili konuşmacıya atar. Atama **onay ister**, **Ctrl+Z** ile geri alınır ve günlüğe yazılır. **Otomatik atama yoktur**; bu bir benzerlik işaretidir, kimlik tespiti değildir.

### Son değişiklikler (v2.291)

**Bölümü EKLER altına taşıyabilirsiniz (v2.291).** Her gövde bölümünün yanındaki **EK** düğmesi bölümü gövdeden çıkarıp EKLER altında **“EK-N. başlık”** olarak basar; alt başlıklar **EK-N.1** olur. İçerik aynı kalır, üç çıktı da aynı. **G** düğmesi gövdeye geri alır; **Ctrl+Z** ile geri alınır. Ses/deşifre kanıtı etkilenmez.

### Son değişiklikler (v2.290)

**Tek EKLER bölümü (v2.290).** Rapor artık tek **EKLER** bölümü içerir; **EK-1…EK-N** içerikleri orada. Boş “EKLER” listesi varsayılan kapandı. İsterseniz **“Ek listesi (başlıklar)”** bölümünü açarak yalnız ek başlıklarını listeleyebilirsiniz. **EKLER varsayılan açık.** Eski kayıtlarda boş liste açıksa tercih EKLER bölümüne taşınır; veri kaybı olmaz.

### Son değişiklikler (v2.289)

**Numara artık tüm gövde bölümlerinde (v2.289).** “Ana bölüm / alt blok” ayrımı kalktı: çizilen her bölüm **1,2,3…** veya **A,B,C…** numara alır; İÇİNDEKİLER’de **“–” işareti yok**. Bir bölüm açık ama verisi yoksa iskelette **“veri yok”** rozeti çıkar; ipucunda ve açma bildiriminde **nedeni** yazar. Örnek: **WER** için referans metin ve model çıktısı gerekir; yoksa rapora girmez, uydurma ölçüm yazılmaz. **Numarasız** mod seçilirse hiç numara yazılmaz.

### Son değişiklikler (v2.288)

**Rapor düzeninizi profil olarak kaydedebilirsiniz (v2.288).** İskelette **Profiller** satırı var: **＋ Bu düzeni kaydet** ile bölüm görünürlüğü, sıra, başlıklar, numara biçimi ve tablo alanları saklanır. Sonra profili seçip **Uygula** dersiniz; onay ister ve **Ctrl+Z** ile geri alınır. **Ses/deşifre kanıtı ve serbest blok metni profile girmez.** Yerleşik/otomatik profil yoktur; yalnız sizin kaydettikleriniz kullanılır.

### Son değişiklikler (v2.287)

**Kendi rapor bölümünüzü ekleyebilirsiniz (v2.287).** Rapor iskeletinin gövdesinde **“＋ Bölüm ekle”** var: başlık ve metni yazıp **Kaydet** dersiniz. Bölüm diğerleri gibi **açılır/kapanır**, **↑↓** ile sıralanır ve **HTML/DOCX/UDF** çıktısına girer; İÇİNDEKİLER’de **“– Başlık”** olarak görünür (numarasız). Başlık veya metin boşsa **rapora girmez**. Bölümü **×** ile silersiniz; onay ister ve **Ctrl+Z** ile geri alınır. Ses/deşifre kanıtı etkilenmez.

### Son değişiklikler (v2.286)

**Hazır profil düğmeleri kaldırıldı (v2.286).** Rapor iskeletindeki **Yalın / Standart / Tümü / 56.12 Ana Şablon** düğmeleri artık yok. Bölüm kümesini **tek tek aç/kapa** ve **↑↓** ile siz belirlersiniz. **Mevcut raporlar değişmez**; eski profiller otomatik uygulanmaz. Başlık düzenleme (kalem) ve numara biçimi (1,2,3… · A,B,C… · numarasız) v2.285’teki gibi çalışır.

### Son değişiklikler (v2.285)

**Bölüm başlıkları düzenlenebilir (v2.285).** Rapor iskeletindeki her bölümün yanındaki **kalem (✎)** ile başlığı yazarsınız; **Enter** uygular, **Esc** vazgeçer. Yeni başlık önizlemede ve **HTML/DOCX/UDF** çıktısında aynı yazılır. **Numaralar** üç biçimlidir: **1, 2, 3…** · **A, B, C…** · **Numarasız**; içindekiler ve alt başlıklar aynı biçimi izler. *Düzeltme:* numarasız kipte alt başlıklar da numarasız (eskiden “5.1” kalıyordu); bölüm kapalıysa numara uydurulmaz.

### Son değişiklikler (v2.273)

**Her kaydın konuşmacıları artık tabloda (v2.273).** “Kayıt bazında bulgular” bölümünde her kayıt için **KOD · KONUŞMACI · BÖLÜM · SÜRE · İLK – SON** tablosu verilir; dosyalar arası kişi bağlıysa ayrıca **DOSYALAR ARASI KİŞİ** sütunu eklenir. Mahkeme, o kayıtta kimin konuştuğunu tek bakışta görür. Konuşmacılar bölümündeki **yinelenen S/K cümlesi** kaldırıldı; açıklama tek paragrafta.

### Son değişiklikler (v2.272)

**İki yeni gözlem işareti (v2.272).** Bölüm gözlem düğmelerine **yankı** ve **kesinti** eklendi. Raporda **GÖZLEM** sütununa yazılır; **EK-5 gösterim anahtarındaki gözlem tablosunda** tanımları otomatik görünür. Bunlar **ölçüm değil, uzman gözlemidir**; eski kayıtlar işaretsiz açılır.

### Son değişiklikler (v2.270)

**WER artık gerçekten ölçülebiliyor (v2.270).** Dinleme sekmesinde **“WER — çözümleme doğruluğu (referans varsa)”** bölümü var: **referans metni** yazınca WER **kendiliğinden** hesaplanır (modelin **HAM çıktısı** ile karşılaştırılır; sizin düzeltmeleriniz ölçülmez). Referans yoksa ya da kayıt henüz çözümlenmediyse tablo çizilmez ve **nedeni yazılır**. Ölçümler bloğuna **WER (referans)** çipi eklendi. *Eskiden referans girilecek alan olmadığı için WER tablosu gerçek dosyalarda hiç oluşmuyordu.*

### Son değişiklikler (v2.269)

**Analiz sekmesi düzenlendi (v2.269).** Dinleme sekmesinin başında **Ölçümler** bloğu var: **Seviye ve kırpılma · Konuşmacı perdesi · Ses tutarlılığı · Spektrogram incelemesi** için durum çipleri (*yapıldı · 19:41* / *yapılmadı*) ve tek **“Tüm ölçümleri yap”** düğmesi (sırayla: seviye → perde → tutarlılık; çift çalışmaz, hata olursa söyler). **Spektrogram bir ölçüm değil, uzman beyanıdır**; toplu ölçüme katılmaz. **Düzeltme:** bölümü açmak spektrogramı artık “incelendi” diye işaretlemiyor — beyan yalnız **“Spektrogramı göster”** düğmesiyle verilir. **Köken/teslim alanları** (beyan) **Kayıt bilgileri** sekmesine taşındı.

### Son değişiklikler (v2.268)

**Rapor netliği (v2.268).** Konuşmacı tablosunun **NOT** hücresi sıkışmıyor: süre ve ilk–son duyulma artık **ayrı “Konuşmacı süreleri” tablosunda** (KONUŞMACI · BÖLÜM · SÜRE · İLK – SON); altında tek satır açıklama var. **EK-5 gösterim anahtarı üç tabloya ayrıldı:** konuşmacı kodları (S/K) · metin işaretleri · gözlem işaretleri. Gözlem tablosu uygulamadaki bayraklardan **otomatik** üretilir (yeni bayrak eklenince anahtar kendiliğinden güncellenir). **Okuma metninde** de her kaydın başında “Bu kaydın konuşmacıları” satırı yazılır.

### Son değişiklikler (v2.267)

**S ve K kodları artık açıklanıyor (v2.267).** **S1, S2…** **kayıt içi** etiketlerdir: her kayıtta **S1'den başlar** ve kayıtlar arasında aynı kişiyi göstermez. Bu yüzden bölüm listesinin üstünde her kayıt için **“Bu kaydın konuşmacıları: S1 · Kiracı (12) · S2 · Ev sahibi (8)”** satırı çıkar. Konuşmacı panelindeki alanlar **Kayıt içi kod (S)** ve **Dosyalar arası kişi (K)** adını aldı. Raporda **Konuşmacılar** bölümünde S/K paragrafı, **her kaydın başında** o kaydın konuşmacı listesi ve **EK-5** gösterim anahtarında S/K tanımları yer alır.

### Son değişiklikler (v2.266)

**Rapor konuşmacı tablosu zenginleşti (v2.266).** **Konuşmacılar** tablosunun BÖLÜM / NOT hücresi artık **“a.wav: 5 bölüm · toplam 00:25 · 00:00:00.000 – 00:01:10.000”** biçiminde süreyi ve ilk–son duyulmayı taşır. Dosyalar arası kişide bu değerler **bağlı kayıtların toplamıdır**. Ayrıntılı kanıt tablosu değişmez; sütunlar aynı kalır.

### Son değişiklikler (v2.265)

**Ses tutarlılığı ölçümü (v2.265).** Konuşmacılar panelindeki **Ses tutarlılığını ölç** düğmesi bölüm bazında **perde (f0)** ölçer ve atandığı konuşmacının profiliyle karşılaştırır. Belirgin sapan bölümler listede **⚠ ses** rozetiyle, panelde **“Bölüm N · 210 Hz · atandığı profili 110 Hz · en yakın: S2”** satırıyla görünür; **Git** ile bölüme gidilir. Aynı konuşmacıda ardışık iki bölüm arasında ani perde sıçraması **“konuşmacı değişmiş olabilir”** diye işaretlenir. **Hiçbir atama otomatik değiştirilmez**; bu **kimlik tespiti değildir**, perde tahminidir ve ölçüm yalnız siz tetikleyince çalışır.

### Son değişiklikler (v2.264)

**Konuşmacı “doğrulandı” kilidi (v2.264).** Kart başlığındaki **Doğrulandı (kilitle)** işaretiyle künyeyi kilitlersiniz: etiket, rol, cinsiyet, yaş, not ve dosya geneli kişi alanları ile **Sil** düğmesi devre dışı kalır. Kart yeşil kenarla işaretlenir ve raporda **“doğrulandı”** notu çıkar. **Bu bir bölüm onayı değildir**; “Kontrol” sütununu etkilemez. Kilit geri alınabilir (Ctrl+Z) ve delil günlüğüne yazılır; paket birleştirmede doğrulama aktarılır.

### Son değişiklikler (v2.263)

**Konuşmacı atama hızlandı (v2.263).** Dinlerken **Alt+1…9** ile aktif bölüme o sıradaki konuşmacıyı atarsınız (S1, S2…). Atama **hem adı hem kimliği** yazar; metin alanında çalışmaz, kontrol durumunu değiştirmez. Alt+1/2 karar tuşları (1…5) değildir.

**Konuşmacıyı dinle:** Konuşmacı kartındaki **▶ Örnek dinle** ilk bölümden en çok **3 sn** çalar (etiketi kulağınızla eşleştirmek için); **▶ Tüm bölümlerini dinle** o konuşmacının bölümlerini **sırayla** çalar. Elle bir bölüm çalarsanız, **⏹** veya **Boşluk** ile durdurursanız kuyruk iptal olur. Kartta ayrıca **bölüm sayısı · toplam süre · ilk–son duyulma** görünür.

### Son değişiklikler (v2.262)

**Konuşmacı kodu salt-okunur (v2.262).** **S1/S2 kodu KİMLİKTİR**: bölümler ve rapor bu kodla okunur, bu yüzden panelde **değiştirilemez**. Görünen adı (**Konuşmacı etiketi**: “Kiracı”, “Ev sahibi”) değiştirmeye devam edersiniz; raporda **S1 · Kiracı** yazar.

**Kod çakışması denetimi:** aynı kod (ör. S1) iki konuşmacıya verilmişse (eski veya elle düzenlenmiş kayıt) Konuşmacılar panelinde uyarı çıkar — *S1 → A, B* — ve **“Çakışan kodları düzelt”** düğmesi görünür. Düzeltme **onay ister**, **ilk konuşmacının kodunu korur**, diğerini sıradaki boş koda taşır; bölüm metinleri ve ses **değişmez**, işlem **geri alınabilir** (Ctrl+Z) ve delil günlüğüne yazılır. Rapor hazırlığında bu durum **engelleyen** madde olarak görünür; rapor da “Aynı konuşmacı kodu…” satırıyla uyarır.

### Son değişiklikler (v2.261)

**Rapor parçaları ayrı ayrı alınabilir (v2.261).** Rapor iskeletinde artık **kayıt bazında bulgular**, **soruların cevapları** ve **teknik sınırlılıklar** ayrı bölümlerdir: her birini tek tek açıp kapatabilir, sırasını değiştirebilirsiniz. **Soru yoksa** “Cevaplar” bölümü hiç çizilmez.

**Yeni bölüm: Orijinalin korunması ve bütünlük kaydı** (varsayılan kapalı). Her kaydın **SHA-256** özetini, **doğrulama durumunu** (Doğrulandı / Uyuşmuyor / Doğrulanamadı) ve **delil günlüğü zincirini** yazar. Özet hesaplanmadıysa “hesaplanmadı” der; uydurma değer yazmaz.

**“56.12 Ana Şablon”** düğmesi artık yalnız bölüm kümesini değil **sırayı da** uygular: görevlendirme → materyal/envanter → bütünlük → teknik ortam → yöntem → iyileştirme → ASR → bulgular → sınırlılıklar → kalite kontrolü → cevaplar → kapsam dışı → gizlilik → sonuç → ekler. Diğer profiller sizin sıranızı korur.

**Varsayılan sıra düzeltildi:** WER/seviye ölçümleri ve inceleme özeti artık **sonuçtan önce** gelir; sonuç sonda, ekler en sonda. **EKLER** bölümü gerçekten basılan ekleri listeler; ek yoksa “Bu raporla ek sunulmamıştır” yazar.

### Son değişiklikler (v2.226)

**Kalite kontrolü bölümü eklendi (v2.226).** Rapor bölümlerine **Kalite kontrolü ve denetlenebilirlik** geldi (varsayılan kapalı). Otomatik sayaçlar (onaylı/bekleyen/45 sn/zaman/kapsam/delil zinciri/ekip/birleştirme) ve **ikinci kontrol** alanları (yapan/kapsam/tarih) içerir. Boş alan **“—”** yazılır; üç çıktı aynı metni üretir.

### Son değişiklikler (v2.225)

**Künye ek alanları eklendi (v2.225).** Rapor görünümündeki **Rapor künyesi ek alanları** panelinde **Raporun ekleri** ve **Tarafsızlık / bağımsızlık beyanı** elle doldurulur. Boş bırakılırsa rapora **“—”** yazılır, uydurulmaz. Değerler **Rapor künyesi** bölümü açıkken görünür; üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### Son değişiklikler (v2.224)

**Yazdırma temizlendi (v2.224).** **Yazdır/PDF** artık yalnız rapor belgesini verir; bölüm paneli, teknik ortam alanları, rapor hazırlığı kartı ve anahtarlar **kâğıda basılmaz**. Rapor içeriği ve veriler değişmedi.

### Son değişiklikler (v2.223)

**Rapor profilleri eklendi (v2.223).** Rapor bölümleri panelindeki **Hazır profil** düğmeleriyle tek tıkla: **Yalın** (7 bölüm), **Standart** (19), **Tam 56.12** (27). Profil yalnız bölüm görünürlüğünü ayarlar; **veri değişmez**; sonra tek tek açıp kapatabilirsiniz. Tercih dosyayla saklanır.

### Son değişiklikler (v2.222)

**Teknik ortam alanları eklendi (v2.222).** Rapor görünümündeki **Teknik özellikler ve inceleme ortamı** panelinde 7 alan var: iş istasyonu, işletim sistemi, ses çözümleme yazılımı, meta veri aracı, dinleme donanımı, inceleme ortamı, diğer. **Elle doldurulur**; boş alan rapora **“—”** yazılır, uydurulmaz. Rapor bölümü **varsayılan kapalı**; Rapor bölümleri panelinden açılır. Değerler dosyayla saklanır.

### Son değişiklikler (v2.221)

**Sayfalı önizleme (A4) eklendi (v2.221).** Rapor görünümündeki **Sayfalı önizleme (A4)** anahtarıyla kâğıt üzerinde A4 sayfa çizgileri ve **“Sayfa N / M”** etiketleri görünür. **Varsayılan kapalı**; en temiz hâl sürekli kâğıttır. Bu bir **ekran kılavuzudur**: kesin sayfa kırılması yazdırma/PDF sırasında oluşur; UDF/DOCX çıktısı etkilenmez.

### Son değişiklikler (v2.220)

**56.12 şablon bölümleri eklendi (v2.220).** Rapor bölümleri paneline 7 yeni bölüm geldi: **rapor künyesi**, **kısa özet**, **ses iyileştirme**, **ASR/yapay zekâ**, **görev alanı dışı beyan**, **gizlilik** ve **EK-1…EK-7**. Hepsi **varsayılan kapalı**; mevcut rapor değişmez. İstediğinizi açın; veri yoksa “—” yazılır, uydurulmaz. Üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### Son değişiklikler (v2.219)

**Rapor bölümlerini açıp kapatabilirsiniz (v2.219).** Rapor görünümünde **Rapor bölümleri (aç/kapa)** paneli var: 19 bölümü tek tek kapatabilirsiniz. Kapalı bölüm **rapor önizlemesine ve UDF/DOCX çıktısına da girmez**; içindekiler yalnız açık bölümleri listeler. Varsayılan **hepsi açık**tır, mevcut rapor görünümü değişmez. **Tümünü kapat** ile en yalın iskeletten başlayıp istediğinizi açabilirsiniz. Tercih dosyayla birlikte saklanır.

### Son değişiklikler (v2.218)

**Delil envanteri yerleşimi düzeltildi (v2.218).** Delil envanteri artık Ses görünümünün **üstünde, tam genişlikte** açılır bir şerittir; kapalıyken tek satır yer kaplar ve dosya ağacı okunaklıdır. **Kayıt listesi ve düzenleme paneli** doğru yüksekliğine döndü; sağda boş alan kalmaz. Envanteri açtığınızda metin alanı analiz kutusunun üstüne binmez; gerekirse panel kayar.

### Son değişiklikler (v2.217)

**Gömülü metadata — cihaz beyanı (v2.217).** Dosyanın **kendi** metadata’sı okunur: MP4/M4A kayıt zamanı, ID3 `TDRC`/`TSSE`, WAV `bext`/`ICRD`, FLAC `DATE`. Sonuç **Kayıt kökeni** panelinde görünür; **Dosyadan oku** ile tazelenir. Bunlar **cihaz beyanıdır**: doğrulanmamıştır, değiştirilebilir ve cihazın saati yanlış olabilir; tek başına kayıt zamanı kanıtı değildir. Rapora **varsayılan olarak girmez**; Rapor görünümündeki **“Gömülü metadata (cihaz beyanı) raporda görünsün”** kutusuyla açılır. Kapalıyken rapor değişmez.

### Son değişiklikler (v2.216)

**Delil envanteri ve dosya zamanları (v2.216).** Ses görünümünde **Delil envanteri** başlığı paketteki **tüm dosyaları** (ses + ses dışı) diskteki klasör yapısıyla gösterir; arama kutusu yol/dosya adına göre süzer. Bir **ses** satırına tıklayınca o kayıt açılır. Ayrıca her dosyanın **oluşturulma / değiştirilme / erişim** zamanı kayda geçer. **Bu zamanlar kayıt zamanı DEĞİLDİR:** kopyalama, dosya sistemi ve saat dilimi ile değişir; rapor bu notu taşır. Kayıt cihazı/tarihi yalnız beyan varsa yazılır, yoksa “bilinmiyor” kalır.

### Son değişiklikler (v2.215)

**Paket v2: disk yapısı korunur (v2.215).** Delil paketi artık `icerik/<cihaz-kökü>/…` altında; dosyaların **kaynak cihazdaki yolu birebir** korunur (ör. `DCIM/Voice/001.mp3`). Yapay `ses/` klasörü kaldırıldı. Kök klasör cihazın **seri numarası** (yoksa etiket/model); klasör kaynağında klasör adı. Paket ayrıca **disk.json** taşır: disk/bölüm/birim metadata’sı + dizin ağacı (raw sektör yok). `relPath` = kaynak yolu, `packagePath` = paket içi yol. Varsayılan **tüm dosyalar**; yalnız ses için `-AudioOnly`. Eski (v1) paketler açılmaya devam eder.

### Son değişiklikler (v2.214)

**Edinim 1.2: araç Windows PowerShell 5.1'de açılıyor (v2.214).** İndirilen zip'te betiğin başındaki UTF-8 işareti (BOM) kayboluyordu; Windows PowerShell 5.1 dosyayı yanlış kod sayfasıyla okuyup **sözdizimi hatası** veriyordu (*“Unexpected token …”*). Artık zip'e yazarken işaret geri konur; betikte tipografik tire/akıllı tırnak da kullanılmaz. **Aracı Ses → Edinme aracını indir ile yeniden indirin;** eski zip'i kullanmayın. Sürüm: **Edinim 1.2**.

### Son değişiklikler (v2.213)

**Delil tabloları ayrıştı ve Edinim 1.1 geldi (v2.213).** Envanter tablosu artık **yedi ayrı sütun**: DOSYA ADI · DOSYA BİÇİMİ · DOSYA BOYUTU · SÜRE · SES KANALI · ÖRNEKLEME HIZI · SHA-256. Biçim dosya uzantısından okunur (MP3, WAV, M4A…); kanal ve örnekleme hızı dosya çözülerek **ölçülür**, uydurulmaz. Köken tablosunda **KAYIT CİHAZI** ve **KAYIT TARİHİ** ayrı sütundur; bilinmiyorsa **“bilinmiyor”** yazar (edinme yöntemi artık bu alana karışmaz). Edinme tablosunda **CİHAZ** ve **ETİKET** ayrı sütundur. Araç adı **Edinim v1.1** olarak yazılır (ürün adı yine yazılmaz). **Edinim aracı artık soru-cevap sihirbazıdır:** kaynak/hedef/operatör/teslim zincirini adım adım sorar, özet gösterip onay ister, ilerleme çubuğu çizer. Sürücüyü **E**, **E:** veya **E:\** diye yazabilirsiniz. Türkçe karakterler düzeltildi (UTF-8 BOM).

### Son değişiklikler (v2.212)

**Teslim zinciri ayrıldı (v2.212).** **Teslim eden** (flash'ı size veren kişi/kurum) ile **operatör** (edinmeyi fiilen yapan) artık **ayrı** kaydedilir ve raporda ayrı gösterilir. Edinme paketi teslim edenin **sicil/kayıt no**'sunu, **teslim yerini** ve tarihini taşır; bilgi yoksa **uydurulmaz**. Bu alanları elle de girebilirsiniz: Ses → kayıt → **Kayıt kökeni ve teslim zinciri**. Raporda **sürücü harfi (D:) artık yazılmaz**: kanıt kimliği değildir ve işletim sistemi değişince değişir; yerine marka/model, seri no ve etiket yazılır. (v2.211'de cihaz hücresine birim yazılıyordu; bu kaldırıldı.) Raporun **ARAÇ** sütunu ürün adını değil **edinme aletinin kendisini** yazar: `edinme.ps1 1.0 · PowerShell`. Alet artık **Ses → Edinme aracını indir** ile tek zip olarak iner (`edinme.ps1`, `BASLAT.bat`, `OKUBENI.md`). Aynı ses yeniden yüklenirse mevcut kayıt **ezilmez**; yalnız boş alanlar doldurulur ve delil günlüğüne yazılır. Ayrıca birleştirmede aynı edinme tutanağı artık **çakışma sayılmaz**; farklıysa okunur metinle bildirilir.

### Son değişiklikler (v2.211)

**Delil paketi kopya oluşturmaz (v2.211).** Aynı ses (**aynı SHA-256**) dosyada zaten varsa yeni kayıt açılmaz; **düzenlemeleriniz ve onaylarınız korunur**, edinme bilgisi mevcut kayda işlenir ve delil günlüğüne yazılır. `bilgi.txt` gibi **ses dışı** dosyalar listeye girmez; doğrulama penceresinde **“Ses dışı (atlandı)”** görünür. Cihaz satırında **birim (D:)** gösterilir. **v2.211 öncesi** oluşmuş kopyaları **Kaldır** ile temizleyin.

### Son değişiklikler (v2.210)

**Delil paketi içe aktarma düzeltmesi (v2.210).** Windows ZIP'i dosya adlarını ters bölü (`\`) ile yazdığı için paket **0/10 doğrulandı, 10 pakette yok** görünüyordu. ZIP adları artık normalize edilir; **aynı ZIP yeniden yüklenebilir**, yeniden edinme gerekmez. SD kart okuyucu modeli "Card Reader" ise ortam türü **Hafıza kartı** görünür. Edinme aracı konsolu UTF-8 yapar.

### Son değişiklikler (v2.209)

**Edinme aracı düzeltmeleri (v2.209).** SD kart okuyucular `BusType=SCSI` bildirse de birim **Removable** ise kabul edilir; sistem/boot diski reddedilir. USB paketleme hatası (*Bağımsız değişken türleri eşleşmiyor*) giderildi; ZIP **.NET ZipFile** ile üretilir. **Operatör adı zorunlu**; Türkçe konsol çıktısı düzeltildi. Lütfen `tools/edinme/edinme.ps1` dosyasını yeniden indirin.

### Son değişiklikler (v2.208)

**Delil paketi ve doğrulama (v2.208).** Ses görünümüne **Delil paketi yükle** eklendi. Ayrı edinme aracı (`tools/edinme/edinme.ps1`) USB'yi **yazılımsal salt-okunur** yapar, dosyaları kopyalar, **SHA-256** hesaplar ve `delil.json` üretir. AKİS paketi yükler ve her dosyanın hash'ini **yeniden hesaplar**: **Doğrulandı / Uyuşmuyor / Doğrulanamadı**. Cihaz bilgisi **edinme aracının beyanıdır**; tarayıcı cihazı görmez. Tier 1 silinmiş veri/boş alan içermez; **"adli imaj" değildir**. PowerShell aracı kurgusal USB'de test edilmeden gerçek delile uygulanmamalıdır. **Paket yapısı:** `icerik/<cihaz-kökü>/<kaynak yolu>`; dosyalar cihazdaki dizin yapısıyla kopyalanır, `disk.json` disk/bölüm/birim özetini taşır. **Paket teslim zincirini taşır:** teslim eden (ad + isteğe bağlı sicil/kayıt no), teslim tarihi ve teslim yeri; operatör ayrı alandır. **TCKN istenmez**; kurum sicili veya kayıt numarası yeterlidir. Teslim bilgisi pakette yoksa alanlar boş kalır, uydurulmaz; elle doldurulabilir. Raporda **sürücü harfi yazılmaz**; yalnız marka/model, seri no ve etiket görünür. **Aracı indir:** Ses → **Edinme aracını indir** → zip içindeki `BASLAT.bat`'a sağ tıklayıp **Yönetici olarak çalıştır**. Araç (Edinim 1.1) kaynak, hedef, operatör ve teslim zincirini **adım adım sorar**; sonunda özet gösterip onay ister. Sürücüyü **E**, **E:** veya **E:\** diye yazabilirsiniz. Ayrıntı: `tools/edinme/OKUBENI.md`.

### Son değişiklikler (v2.207)

**Yerel LLM denemesi kaldırıldı (v2.207).** Rapor ekranındaki deneysel **Yardımcı taslak** özelliği kaldırıldı. Ölçümde tarayıcıda çalışan 0,5–1,5B modeller Türkçe hukuki metinde güvenilir taslak üretmedi: 0.5B q4f16 çöp çıktı, 1.5B q4f16 bellek hatası, int8 ise metinde olmayan içerik uydurdu. Artık **hiçbir model indirilmez ve GPU kullanılmaz**. Mevcut çözümleme, deşifre, onay, rapor ve paket akışları değişmedi.

### Son değişiklikler (v2.205)

**Dosyalar arası konuşmacı kaydı (v2.205).** Aynı kişi birden çok kayıtta görünüyorsa **Analiz → Konuşmacılar** panelindeki **Dosyalar arası kişiler** bölümünde **K1, K2…** koduyla tanımlayın; her kayıt içi konuşmacıyı **Aynı kişi** alanından bağlayın. Raporda bu kişiler **tek satırda** gösterilir; hangi kayıtta hangi yerel kodla geçtiği ve **elle eşleştirme** notu yazılır. Bu bir kimlik tespiti değildir; yerel S1/S2 kodları ayrı kalır. Kişi silme yalnız eşleştirmeyi kaldırır; ses ve metin korunur.

### Son değişiklikler (v2.204)

**Sınıflandırma ve rol etiketleri artık tek kaynaktan (v2.204).** Dosya/kayıt durumu, kontrol durumu, konuşmacı rolü/cinsiyeti, ortam türü ve ekip rolü seçenekleri tek tanımdan üretilir; rozet, filtre ve seçim listeleri aynı kaynağı kullanır. **Görünür davranış değişmedi**; amaç ileride yeni seçenek eklemeyi kolaylaştırmak.

### Son değişiklikler (v2.203)

**Gözlem işaretleri genişletildi (v2.203).** Bölüme **telefon görüşmesi** ve **sessizlik (konuşma yok)** işaretleri eklendi. İşaretler artık **tek bir tanımdan** üretilir: arayüz düğmeleri, rapor etiketleri, yardım listesi ve varsayılan kayıt aynı kaynaktan gelir. Eski kayıtlar korunur; bilinmeyen gözlem anahtarları kaydetmede silinmez. Not: "sessizlik" işareti, **ölçülen** sessizlik oranından ayrıdır.

### Son değişiklikler (v2.202)

**Rapora "Okuma metni" eklendi (v2.202).** Raporun 5.1 bölümünde, ayrıntılı (zaman damgalı) kanıt tablosundan **sonra** her kayıt için **Okuma metni** gelir: aynı konuşmacının ardışık bölümleri tek paragraf olarak okunur. Paragraf başında konuşmacı kodu/etiketi, zaman aralığı ve bölüm sayısı yazar; kontrol bekleyen grup **"kontrol bekliyor"** ile işaretlenir. **Kanıt tablosu ve cümle zamanları değişmez.** HTML önizleme, Word ve UDF aynı metni üretir.

### Son değişiklikler (v2.201)

**Rapor hazırlığındaki "Zaman sorunu" sayacı düzeltildi (v2.201).** Birden fazla ses kaydı olan dosyalarda her kayıt 0'dan başladığı için hazırlık kartı, kayıtlar arasında olmayan "çakışma" sayabiliyordu. Artık zaman sorunları **kayıt başına** sayılır; ses görünümündeki **Zaman sorunları** filtresiyle **aynı** sayıyı gösterir. Aynı kayıt içindeki gerçek çakışma yine iki tarafıyla görünür.

### Son değişiklikler (v2.200)

**45 saniye üstü bölüm uyarısı (v2.200).** Birleştirme sonucu 45 saniyeyi aşarsa işlem **engellenmez**; satırda **⏱**, Durum satırında **Uzun bölüm** çipi ve raporun **Rapor öncesi kontrol** notunda sayı görünür. Önerilen: **1–3 cümle veya 15–30 sn**; üst sınır **45 sn**.

### Son değişiklikler (v2.199)

**Dar ekranda karar çubuğu (v2.199).** 900 pikselden dar ekranda yapışkan çubuğa **Kontrol** seçicisi eklendi: **▶ Dinle · Kontrol · ↑/↓ · ✓ Onayla**. Artık dinledikten sonra karar vermek için ayrıntı başlığına kaydırmak gerekmiyor. Seçenekler ayrıntı başlığıyla **aynı kaynaktan** gelir; dar ekranda kısa etiketler kullanılır. Çubuk sığmazsa **alt satıra sarar**; hiçbir düğme gizlenmez. Karar artık **tek kapıdan** işlenir: "Bekleyen" filtresindeki satır onaylanınca listeden düşer ve başlıktaki seçici anında güncellenir.

### Son değişiklikler (v2.198)

**Birleştirme adayı (v2.198).** Bölüm listesinde birleştirmeye uygun görünen satırlar **⇄** rozetiyle işaretlenir ve araç çubuğunda **Birleştirme adayı** filtresi görünür. Ölçüt yalnız gözlemlenebilir: aynı konuşmacı, kısa bölüm (**<2 sn** veya **<5 kelime**), cümle sonu noktalaması yok ve sonraki bölümle boşluk **≤0,5 sn**. Uydurma skor yoktur; **hiçbir şey kendiliğinden birleşmez**. Rozet yalnız işarettir; birleştirmeyi ⋮ menüsü, **M** tuşu veya sürükleme ile siz yaparsınız. Onaylanmış bölüm aday gösterilmez (birleştirme onayı düşürür).

### Son değişiklikler (v2.197)

**Belirsiz okuma rapor hücresi kısaldı (v2.197).** Eskiden "Belirsiz okuma — Belirsiz:" tekrarı vardı. Artık **Belirsiz okuma: "geldi" / "kaldı" (seçilen: geldi)** biçiminde tek kez yazılır. İki okuma ve seçim korunur.

### Son değişiklikler (v2.196)

**Hızlı karar (v2.196).** Kontrol seçicisi **Dinle** düğmesinin yanına alındı. Klavyeden **1** onay, **2** anlaşılmadı, **3** yeniden dinle, **4** belirsiz. Önerilen ritim: bölüm seç → **Y** → **1–4** → **↓**. Böylece fareyle sağ uca gitmeden ilerlersiniz.

### Son değişiklikler (v2.195)

**Paragraf görünümü artık salt okunur (v2.195).** ¶ düğmesi bölümleri değiştirmiyor; aynı konuşmacının ardışık bölümlerini **okuma paragrafı** olarak gösteren bir pencere açıyor. Kanıt tablosu ve cümle zamanları aynen kalır. "Panoya kopyala" vardır. Hızlı ekle'ye **[telefonda konuşma]** etiketi eklendi.

### Son değişiklikler (v2.194)

**Yeniden çözümleme sonrası liste başa dönmüyor (v2.194).** Bir bölümü "↻ Bu aralığı çözümle" ile yeniden çözümledikten sonra bölüm listesi konumunu ve seçili bölümü korur.

### Son değişiklikler (v2.193)

**Birleştirme sonrası sayfa başa dönmüyor (v2.193).** Birleştirme/bölme/paragraf sonrası **liste konumu korunur** ve birleşen satır görünür kalır. Ayrıca liste satırında **tek satır metin önizlemesi** geri geldi: birleştirme/bölme sırasında satırları ayırt edebilirsiniz. Tam metin satır ipucunda ve editörde; satır 50 px.

### Son değişiklikler (v2.192)

**Konuşmacıları silebilirsiniz (v2.192).** Hiçbir bölüme atanmamış konuşmacı artık **raporda görünmez**. Konuşmacı panelinde her kartta **Sil**, ayrıca **Kullanılmayanları temizle** düğmesi var. Silme **ses ve metni silmez**; o konuşmacıya atanmış bölümler "Konuşmacı seçilmedi" olur. Uygulama konuşmacı kimliği tespit etmez; bu kayıtlar bölümlerdeki etiketlerden gelir.

### Son değişiklikler (v2.191)

**Sağ panel artık kaymıyor (v2.191).** Bölüm paneli kaymaz; **dalga bölümü her zaman görünür**. Metin alanı kalan yüksekliği alır (en az **120 px**) ve **kendi içinde kayar**. Uzun metinde okunan kelime vurgusu, metni kaydırsanız da hizalı kalır.

### Son değişiklikler (v2.190)

**Dalga menüleri artık kaybolmuyor (v2.190).** Dalga çubuğundaki **Dalga / Spek / İkisi** düğmeleri sığmayınca **alt satıra iner** (önce gizli yatay kaydırma yüzünden dar ekranda görünmüyordu). Uzun metin **dalga araçlarının üstüne binmez**; metin bittikten sonra dalga bölümü gelir ve panel kaydırılarak erişilir. Dalga ipucu kısaldı, tam açıklama fare ipucundadır; **Döngü** ve **Böl** düğmelerindeki görünmeyen simgeler kaldırıldı.

### Son değişiklikler (v2.189)

**Zamanlar dalganın üstünde (v2.189).** **Başlangıç**, **Süre** ve **Bitiş** alanları ayrı satırdan çıkıp dalga/spektrogram kutusunun altına **yarı saydam şerit** olarak bindirildi: solda Başlangıç, ortada Süre, sağda Bitiş. Yaklaşık **44 px** dikey yer kazanılır. Şerit **tıklamayı geçirir**; yalnız zaman kutuları tıklamayı yakalar, dalga sürükleme ve zoom bozulmaz.

### Son değişiklikler (v2.188)

**Metin kutusu tek kutu, dört köşe (v2.188).** Okunan kelime artık **metnin içinde** vurgulanır (ayrı vurgu şeridi kaldırıldı). Rapora aktarılan **gözlem işaretleri** (gürültü · üst üste · anlaşılmaz · müzik) kutunun **alt solunda**; **+ Hızlı ekle** menüsü **alt sağında**; **Model çıktısı** düğmesi **sağ üstünde** (basınca ham çıktı açılır). **Profil** alanı kaldırıldı; "Henüz çözümlenmedi" bilgisi **Durum** satırında. Metin alanı içeriği kadar büyür; uzun metin kırpılmaz, panel kayar.

### Son değişiklikler (v2.187)

**Liste sağa yaslandı (v2.187).** Rozetler sağda; **durum** rozeti (*Bekliyor / Onaylandı*) **en sağda**. Satır 34 px. Detaydaki **✓ Onayla** düğmesi kaldırıldı — durum **Kontrol** seçicisinde, eylem **satır menüsünde** ("✓ Onayla (sonrakine geç)") ve **Enter** ile yapılır.

### Son değişiklikler (v2.186)

**Bölüm listesi tek satır ve hizalı (v2.186).** Başlangıç–bitiş **yan yana** (`00:00:12 – 00:00:18`); milisaniye **detayda**. Satır her genişlikte **34 px**. Öncelik rozeti detayın **Durum** satırına taşındı. **Teknik düğmesi kaldırıldı**: dalga/spektrogram, zamanlar ve ölçümler artık **her zaman** görünür (metnin altında). Metin alanı en az **260 px**; sığmazsa panel kaydırır.

### Son değişiklikler (v2.185)

**Bölüm listesi artık dizin (v2.185).** Bölüm metni **hem listede hem editörde** gösteriliyordu; artık yalnız **editörde** (ve satırın ipucunda). Liste: **numara · başlangıç–bitiş · rozetler**. Satır **74 → 50 px**; aynı yükseklikte daha çok bölüm görünür. Rozetler görünür ve kırpılmaz.

### Son değişiklikler (v2.184)

**Tek durum satırı: her zaman görünür (v2.184).** Bölüm başlığının altında **"Durum"** satırı her bölümde durur: **Ses: hazır** (ya da **Ses: yok — paketten yükle**), **Anlamlı metin yok**, **Model tekrarı**, **Sessizlik %N**, **Model çıktısı farklı — karşılaştır** (tıklanır). Yükseklik sabit; öğe gizlenmez. **Konuşmacı**, **Kontrol** ve **✓ Onayla** yazıları ekranda.

### Son değişiklikler (v2.183)

**Bölüm başlığı sadeleşti (v2.183).** **Yeniden dinle** ve **Anlaşılmadı** düğmeleri kaldırıldı; bu durumlar zaten **Kontrol** seçicisinde. **Onayla** artık **✓** ikonu (Enter aynı). **Konuşmacı** ve **Kontrol** seçicileri başlıkta, gezinmenin yanında; **Profil** bilgisi **Teknik**'te. Üst bölge **76 → 42 px** (900 px'te 78 → 42).

### Son değişiklikler (v2.182)

**Bölüm panelinde dikey yer kazanıldı (v2.182).** Konuşmacı ve Kontrol etiketleri seçimin **üstünde** duruyordu (satır 63 px); artık **tek satırda** (40 px) ve değerler kendini anlatıyor (*"S1 · Konuşmacı 1"*). Etiketler **ipucu ve ekran okuyucu** için korunuyor. "Ses dosyası yok" satırı **tek satıra** indi (ayrıntı ipucunda). **Metin alanı küçültülmedi** (160 px = 6,7 satır).

### Son değişiklikler (v2.181)

**Model çıktısı artık metnin üstünde yer kaplamıyor (v2.181).** Metnin üstünde yalnız **tek satır ipucu** var: *"Model çıktısı farklı — karşılaştır (Teknik)"*. Tıklayınca **Teknik** açılır; **model adı, tarih ve ham çıktı** orada görünür. Notlardaki tekrar eden "öncelik" satırı kaldırıldı; Öncelik rozeti v2.186'da detayın **Durum** satırına taşındı.

### Son değişiklikler (v2.180)

**Konuşmacı, kontrol ve gözlem artık her zaman görünür (v2.180).** Teknik paneli açıkken konuşmacı/kontrol (**y=822**) ve gözlem (**y=884**) panelin altında kalıyor, kaydırmadan erişilemiyordu. Artık **konuşmacı + kontrol** başlığın hemen altında, **gözlem düğmeleri** metnin altında. **Teknik** yalnız analiz taşır: dalga/spektrogram, zamanlar, ölçümler.

### Son değişiklikler (v2.179)

**Canlı vurgu artık ezilmiyor (v2.179).** **Teknik** paneli açıkken canlı vurgu şeridi **48 → 14 piksele**, metin alanı **448 → 120 piksele** eziliyordu; araya bir not/ölçüm satırı girince de aynısı oluyordu. Artık vurgu **her zaman 2 satır**, metin alanı **en az 160 px**; içerik sığmazsa **panel kaydırır**.

### Son değişiklikler (v2.178)

**İki bölümü sürükleyerek birleştirebilirsiniz (v2.178).** Satırın rozet şeridindeki **⋮⋮** tutamağını **komşu** satıra bırakın; hedef kesikli çerçeveyle vurgulanır. Uzak satıra bırakma bir şey yapmaz; **"Tümü" filtresi** dışında sürükleme kapalıdır (filtreli listede komşu görünen satırlar gerçekte komşu olmayabilir). **M tuşu** ve **⋮ menüsü** aynı işi yapmaya devam eder; sürükleme yalnız hızlandırıcıdır.

### Son değişiklikler (v2.177)

**Bölüm işlemleri artık satırda (v2.177).** Her satırın sonundaki **⋮** (veya **sağ tık**) menüsünde: **Sonrakine ekle (birleştir)**, **Oynatıcı konumundan böl**, **↻ Bu aralığı çözümle**, **Metin geçmişi**, **Sessizlik ölç**, **Bölümü sil**. Detay panelindeki "Diğer işlemler" katlaması kaldırıldı; aynı işler kaybolmadı. Esc kapatır.

### Son değişiklikler (v2.176)

**Birleştirme artık ham model çıktısını koruyor (v2.176).** İki bölüm birleştirildiğinde ikinci bölümün **model metni, model adı, kelime zamanları ve gözlemleri** saklanıyor; birleştirme **delil günlüğüne** yazılıyor. **Farklı konuşmacılı** bölümler sessizce birleşmez (nedeni söylenir) ve **yardımcı (ikinci göz)** birleştirme yapamaz.

### Son değişiklikler (v2.175)

**"Ses yok" uyarısı ilk açılışta da görünüyor (v2.175).** v2.174 uyarıyı Teknik panelinin dışına taşıdı ama **ilk çizimde** yazılmıyordu; ancak bir bölüme tıklayınca ortaya çıkıyordu. Artık kaydı açtığınız anda görünür.

### Son değişiklikler (v2.174)

**"Ses yok" uyarısı artık her zaman görünüyor (v2.174).** Sesi bulunmayan bir kayıtta uyarı yalnız **Teknik** paneli açılınca yazılıyordu; panel varsayılan kapalı olduğu için durum **hiç görünmüyordu** (dalga boş, oynatıcı sessiz). Artık Teknik kapalıyken de "Ses dosyası bu tarayıcıda yok — paketten yükle veya dosyayı yeniden ekleyin" satırı görünür.

### Son değişiklikler (v2.173)

**Paket adı artık saniye de taşıyor (v2.173).** Sahip ve yardımcı paketi **aynı dakikada** üretildiğinde iki dosya da aynı adı alıyordu (`…_09-58.akis`); hangisinin kimden geldiği addan anlaşılmıyordu. Artık `AKIS_Paket_2026-777_E_2026-11-21_10-00-40.akis` gibi **saniye** de yazıyor.

### Son değişiklikler (v2.172)

**Rapor önizlemesi artık kırpılmıyor (v2.172).** 100 bölümlü dosyada kâğıda **196 px** kalıyordu (içerik 6.452 px) — rapor iki satırlık bir kutuda kaydırılıyordu. Artık **tek kaydırma**: kâğıt kendi yüksekliğinde akıyor (**6.438 px**), araç çubuğu **yapışkan** kalıyor ve indirme düğmeleri aşağıdayken de görünüyor.

### Son değişiklikler (v2.171)

**Görünür değişiklik yok (v2.171).** Bölüm detayı için aynı özellikler yedi ayrı katmanda yeniden tanımlanıyordu; sonraki tanım öncekini eziyordu. **12 ölü bildirim** silindi. Kanıt: aynı veri ve aynı kimliklerle **4 görünüm × 3 tema**, 400–425 öğe ve 33 hesaplanan özellik → **0 fark**.

### Son değişiklikler (v2.170)

**Görünür değişiklik yok (v2.170).** Stil dosyasında, uygulamanın artık kullanmadığı altı eski bölüm sınıfına ait **18 kural** silindi. Silmenin görünür hiçbir etkisi olmadığı ölçüldü: **4 görünüm × 3 tema**, görünüm başına 400–425 öğe ve 33 hesaplanan özellik → **0 fark**. Amaç: ileride yapılacak düzeltmelerin başka bir paneli bozma riskini azaltmak.

### Son değişiklikler (v2.169)

**Rapor kâğıdı belge fontuyla çiziliyor ve en küçük yazı 11 piksel (v2.169).** Raporda **SHA-256 özeti 8 pikseldi** — belgenin en küçük yazısı, okunması en kritik dizeydi. Artık **11 piksel**, tek aralıklı ve satır kırar. Kâğıt da arayüz fontu yerine **Arial** ile çiziliyor. **Rapor metni değişmedi**: önizleme, Word ve UDF aynı metni üretir.

### Son değişiklikler (v2.168)

**Dar ekranda bölüme geçince metin görünür alana geliyor (v2.168).** 900 pikselden dar ekranda 100 bölümlü kayıtta metin alanı listenin **7.349 px** altında kalıyordu; satıra dokununca düzenleme alanı ekranda değildi. Artık satıra dokununca, yapışkan çubuktan ↑ ↓ veya ✓ Onayla kullanınca uygulama **metin alanını getirir** (ölçüm: metin 587 px konumunda). **Masaüstünde kaydırma yapılmaz.**

### Son değişiklikler (v2.167)

**Dosya künyesi artık her görünümden tek tıkla açılıyor (v2.167).** Deşifre yazarken mahkeme veya esas no düzeltmek için **Özet** görünümüne geçip geri dönmek gerekiyordu (ölçüm: **4 tık + 2 görünüm değişimi**). Üst barda, dosya seçicinin yanındaki **✎** düğmesi dosya bilgilerini açar; kapatınca **aynı görünümde** kalırsınız (ölçüm: **1 tık**).

### Son değişiklikler (v2.166)

**Ses kaydını kaldırma artık onay istiyor (v2.166).** "Kaldır" düğmesi ses dosyasını **onaysız ve kalıcı** siliyordu; geri alma yalnız kaydı getiriyor, **sesi getirmiyordu**. Artık önce sorar: kaydın adı, kaç bölümün kalkacağı, sesin **KALICI** silineceği ve geri almanın sesi getirmediği yazılı. "Vazgeç" derseniz hiçbir şey silinmez.

### Son değişiklikler (v2.165)

**Dar ekranda onay ve dinleme artık kaydırmadan erişilebilir (v2.165).** 900 pikselden dar ekranda "✓ Onayla" düğmesi ekranın **413 px altında** kalıyordu (10 bölümde ölçüldü). Artık kartın altında **yapışkan bir işlem çubuğu** var: ↑ ↓ · ▶ Dinle · ✓ Onayla ve “3/10”. İçeriği kaplamaz; bildirimler çubuğun üstünde çıkar. **Masaüstünde değişiklik yok.**

### Son değişiklikler (v2.164)

**Künye artık ilk ekranda (v2.164).** Dosya bilgileri çekmecesinde 17 alan vardı ve ilk ekranda 8’i görünüyordu; **bilirkişi adı 454 px, inceleme konusu 166 px aşağıda** kalıyordu. Artık en üstte **01 Zorunlu bilgiler** bölümü var: rapor türü, mahkeme, esas no, bilirkişi adı ve inceleme konusu. Beşi de **ilk ekranda**; isteğe bağlı alanlar (tarihler, taraf bilgileri, sicil/uzmanlık, ekip, arşiv) aşağıda. **Kayıt ve alanlar değişmedi.**

### Son değişiklikler (v2.163)

**Durum renkleri tek anlama indi (v2.163).** "▶ Dinle" düğmesi siyah zemin + mavi yazı, "Canlı vurgu" açıkken kahverengi zemin görünüyordu. Artık tek kural: **birincil eylem** koyu lacivert, **açık/seçili** açık mavi zemin + lacivert yazı, **çalıyor** yeşil, **uyarı/gözlem** altın. Üç temada **19 bileşen × 6 durum** ölçüldü: düşük kontrast **0**.

### Son değişiklikler (v2.162)

**Temalar artık baştan sona uygulanıyor (v2.162).** Koyu ve sepya temada bazı paneller, düğmeler ve rozetler **açık kalıyordu**; ölçüm: "▶ Çal" **1.16:1**, bölüm metni **1.67:1**, sorular paneli **beyaz**. Yüzey ve metin renkleri tek kaynağa (token) bağlandı; **dalga tuvali** de temadan renk alıyor ve tema değişince yeniden çiziliyor. Üç temada metin kontrastı **AA üstü**.

### Son değişiklikler (v2.161)

**Koyu tema onarıldı (v2.161).** Koyu temada sayfa zemini açık kalıyor, kartlar koyu görünüyor ve başlıklar **okunmuyordu** (ölçüm 1.16:1). Artık üç temada da metin kontrastı **AA üstü** (ölçülen en düşük 4,89:1). Ayrıca **punto ölçeği tek kaynağa** indi (11/12/14/15/17/20/25/30) ve deşifre metni **13 → 14 px** oldu; rapor kâğıdının laciverti kurumsal tona çekildi.

### Son değişiklikler (v2.160)

**Görsel düzen toparlandı (v2.160).** Genel bakışta kartlar artık **içeriği kadar** uzuyor (iş akışı kartındaki ~265 px boşluk kalktı); istatistik kartlarında **ikon + büyük sayı** var; iş akışı adımları **yuvarlak numara ve durum rozeti** taşıyor; hızlı erişim kartları çerçeveli ve üzerine gelince belirginleşiyor. İnceleme sayfasında yazı yüzeyi **ölçülü genişlikte ve ortalı**. **İşlev değişmedi.**

### Son değişiklikler (v2.159)

**Dar ekranda yinelenen başlık kaldırıldı (v2.159).** 900 pikselden dar ekranda tek kayıt için dört başlık vardı: sayfa, "MATERYAL LİSTESİ", "SEÇİLİ KAYIT" ve karttaki dosya adı. "SEÇİLİ KAYIT" başlığı kaldırıldı; kart zaten adını ve düğmelerini taşıyor. **Masaüstünde değişiklik yok.**

### Son değişiklikler (v2.158)

**Bildirim ve "ses yok" durumu düzeltildi (v2.158).** Bildirim kutusu durum çubuğunun üstüne biniyordu; artık **çubuğun üstünde** duruyor. Ses dosyası tarayıcıda yoksa analiz kutusu boş kalmıyor; **"Ses dosyası bu tarayıcıda yok — dalga ve spektrogram çizilemez. Paketten yükle veya dosyayı yeniden ekleyin."** satırı kalıcı olarak görünür.

### Son değişiklikler (v2.157)

**Hazır test dosyaları artık onay istiyor (v2.157).** Önceden tek tıkla **4 kurgusal dosya** gerçek çalışma alanına ekleniyordu. Artık önce **ne ekleneceğini söyleyip onay** istiyor; yüklendikten sonra aynı düğme **"Test dosyalarını kaldır (4)"** olur ve dosyaları **sesleriyle birlikte** temizler. Gerçek dosyalarınıza dokunulmaz.

### Son değişiklikler (v2.156)

**Rapor hazırlığı artık kapsamayı da sayıyor (v2.156).** "Kapsam" düğmesi 16 boşluk gösterirken hazırlık kartı "1 konu eksik" diyebiliyordu; artık **aynı gerçeği** söylüyorlar. Kartta **"Bölümlenmemiş ses aralığı"** satırı çıkar; tıklayınca ses görünümü açılır ve **boşluk listesi kendiliğinden** gelir. Boşluk "konuşma yok" demek değildir; süre bilinmiyorsa boşluk üretilmez.

### Son değişiklikler (v2.155)

**Paket diyaloğu onarıldı (v2.155).** "Paket oluştur" diyaloğunda bir cümle **iki kez** görünüyor ve **"lt;dosya no"** gibi bozuk metin çıkıyordu; artık tek ve doğru. Diyaloğun düğmesi **"Paketi oluştur"** (önce "Yedeği oluştur"), arşiv notu **"Pakete dâhil edilirler"** der. Sözlük tek: **Dosya** = tek dava, **Paket** = taşınabilir `.akis`.

### Son değişiklikler (v2.154)

**Bölüm paneli iki bölgeye ayrıldı (v2.154).** Panelde artık **sabit bir başlık** var: önceki/sonraki, **▶ Dinle**, **✓ Onayla**, Yeniden dinle, Anlaşılmadı ve **Teknik**. **Metin alanı kalan tüm yüksekliği** alır (kapalıyken 160 → **446 px**). Dalga, zamanlar, konuşmacı ve gözlem **Teknik** düğmesiyle açılır; açıkken de panelde **kaydırma yok**, 34 kontrolün tamamı görünür. Teknik tercihiniz hatırlanır.

### Son değişiklikler (v2.153)

**Bölüm detayı sıkıştırıldı (v2.153).** Başlangıç/bitiş etiketleri kutuların yanına, **konuşmacı · kontrol · profil** tek satıra alındı; "geçmiş, sessizlik ölç, buradan böl, ↻ çözümle, sonrakine ekle, sil" araçları **Diğer işlemler** başlığı altında katlandı. Panel içeriği **795 → 680 px**; gözlem düğmelerine kalan kaydırma **125 → 46 px**. **Metin alanı ve analiz kutusu küçültülmedi.**

### Son değişiklikler (v2.152)

**Listede bitiş zamanı da görünüyor (v2.152).** Bölüm listesindeki zaman hücresi artık **iki satır**: başlangıç ve **→ bitiş**. Hangi saatin başlangıç, hangisinin bitiş olduğu tahmin edilmez. Satır biraz uzar (+13 px); zaman sütunu milisaniye için genişletildi ve hiçbir saat **kesilmez**.

### Son değişiklikler (v2.151)

**Onaydan sonra sonraki bekleyene geçme seçeneği (v2.151).** Ayarlar çekmecesindeki **Onay davranışı** bölümünde bir anahtar var. **Açıkken** bir bölümü onayladığınızda uygulama sıradaki **kontrol edilmemiş** bölüme geçer (onaylıları atlar); bekleyen bölüm yoksa bulunduğunuz yerde kalır. **Kapalıyken** (varsayılan) eskisi gibi bir sonraki bölüme geçer. Tercih yalnız bu tarayıcıda saklanır; kayda ve rapora yazılmaz.

### Son değişiklikler (v2.150)

**Rapor hazırlığı kartı eklendi (v2.150).** Rapor görünümünde eksikler tek listede **sayıyla** görünür: kontrol edilmemiş bölüm, seçilmemiş belirsiz okuma, konuşmacı atanmamış bölüm, zaman sorunu, SHA-256 hesaplanmamış kayıt, teslim/köken bilgisi girilmemiş kayıt, boş künye ve inceleme sorusu yokluğu. Satıra tıklayınca ilgili yere gider; "Kontrol edilmemiş bölüm" satırı ses görünümünü **Bekleyen** filtresiyle açar. Uydurma bir **"hazırlık yüzdesi" yoktur**; bu bir denetim listesidir, onay değildir.

### Son değişiklikler (v2.149)

**Kapsama denetimi eklendi (v2.149).** Araç çubuğundaki **Kapsam %98 · 2 boşluk** düğmesi sesin ne kadarının bölümlere ayrıldığını söyler. Tıklayınca **boşluklar** zaman aralığıyla listelenir; **Git** oynatıcıyı o aralığın başına getirir. Çakışan bölüm iki kez sayılmaz, kayıt sonunu aşan bölüm ayrıca bildirilir. **Boşluk "konuşma yok" demek değildir**; yalnız hiçbir bölüme girmemiş aralıktır (sessizlik de olabilir). Uygulama hiçbir zamanı **kendiliğinden düzeltmez**.

### Son değişiklikler (v2.148)

**Oynatma başlarken sayfa artık zıplamıyor (v2.148).** Canlı vurgu açıkken takip şeridi ancak **oynatma başlayınca** ekleniyor ve metni aşağı itiyordu; bölüm başlığı da oynatma anında "Bölüm 1"den "Bölüm 1 / 100"ye dönüşüyordu. Artık şerit canlı vurgu açıkken **yer tutucu** olarak önceden kurulur (oynatma yalnız metni değiştirir) ve başlık her zaman **"Bölüm X / N"** yazar. Ölçüm: metin alanı oynatma öncesi/sonrası aynı yerde.

### Son değişiklikler (v2.147)

**Takip şeridi artık önceki bölüme dönmüyor (v2.147).** Otomatik geçiş açıkken bölüm oynatıcısı, çalmaya başladığı **eski indeksi** kullanıyordu; şerit bir an önceki bölümün metnine dönüp sonra düzeliyordu. Artık şerit her zaman **aktif bölümü** gösterir. Gerçek örnek sesle ölçüldü: 1,3 sn'de 5 geri dönüş → **0**.

### Son değişiklikler (v2.146)

**Zaman sorunu düzenlerken anında görünüyor (v2.146).** Bir bölümün bitişini uzatıp çakışma yarattığınızda ⚠ rozeti ve **Zaman sorunları** filtresi ancak sayfa yenilenince görünüyordu. Artık düzenleme biter bitmez **iki satırda da** ⚠ çıkar ve filtre görünür; sorun kalmayınca filtre kendiliğinden kalkar.

### Son değişiklikler (v2.145)

**Takip vurgusu çakışan bölümlerde geri atlamıyor (v2.145).** Otomatik geçiş + canlı vurgu açıkken, zaman aralıkları çakışan bölümlerde vurgu bir önceki bölüme dönebiliyordu. Artık oynatma konumu hâlâ **aktif bölümün** aralığındaysa vurgu o bölümde kalır. Çakışma varsa **Zaman sorunları** filtresinde görünür.

### Son değişiklikler (v2.144)

**Bölüm zamanlarındaki çakışmalar artık görünüyor (v2.144).** Aralıklar çakışırsa, aynı aralık iki kez girilmişse veya süre sıfırsa liste satırında **⚠** çıkar. Araç çubuğundaki **Zaman sorunları N** filtresi yalnız bu bölümleri gösterir. Uygulama zamanı **kendiliğinden düzeltmez**; sorunlu bölümü söyler, kararı size bırakır.

### Son değişiklikler (v2.143)

**Bölüm detayının alt kısmı artık görünüyor (v2.143).** Sağdaki bölüm detayında başlangıç/bitiş, konuşmacı, kontrol ve gözlem düğmeleri panelin altında **kırpılıyordu**; panel kaydırılamıyordu. Artık panel kendi içinde kayıyor, tüm alanlar erişilebilir.

### Son değişiklikler (v2.142)

**Çalışma modu kaldırıldı; kayıtlar dikey listede (v2.142).** Kayıtlar solda tek sütun hâlinde **alt alta** listelenir; sütun kendi içinde kayar, 100 kayıtta da sayfa uzamaz. "← Kayıt listesine dön" ve "⛶ Çalışma modu" **tamamen kaldırıldı**. Kayıt sütununun başlığı ve "N kayıt" sayısı artık görünür.

### Son değişiklikler (v2.141)

**Masaüstünde "Kayıt listesine dön" kaldırıldı (v2.141).** Kayıtlar sürekli solda olduğu için çalışma modu ve geri dönme düğmesi gereksizdi. Dosyalar solda alt alta listelenir, düzenleme paneli sağda durur. **Dar ekranda (≤900 px)** çalışma modu eskisi gibi çalışır.

### Son değişiklikler (v2.140)

**Masaüstü düzeni (v2.140).** 362 bölümlü kayıtta her şey tek uzun sayfada akıyordu (14 bin piksel) ve aşağı indikçe düzenleme paneli kayboluyordu. Artık üst bar ve durum çubuğu **sabit**: kayıtlar solda, bölüm listesi ve düzenleme paneli **kendi içinde kayıyor**. Panel her zaman görünür. **900 pikselden dar ekranlarda** eski düzen korunur.

### Son değişiklikler (v2.139)

**Uzun listede düzenleme paneli hep görünür (v2.139).** 362 bölümlü kayıtta aşağı kaydırıp bir bölüme tıkladığınızda detay paneli ekranın binlerce piksel üstünde kalıyordu. Artık panel **yapışkan**: sağda hep görünür, üstteki çalışma çubuğunun altında durur. Panel ekrandan uzunsa yalnız o zaman kendi içinde kayar.

### Son değişiklikler (v2.138)

**Görünür değişiklik yok (v2.138).** Bu sürümde ekranda göreceğiniz bir değişiklik yok. Stil katmanının birikmiş borcu **ölçüldü ve belgelendi**; bundan sonra borcu artıran bir değişiklik testi kıracak. Amaç: ileride yapılacak düzeltmelerin başka bir paneli bozmasını önlemek.

### Son değişiklikler (v2.137)

**Rapor kâğıdı dar ekranda kırpılmıyor (v2.137).** 760 px ve altında rapor önizlemesinin sağ kenarı kesiliyordu. Artık dar ekranda iç boşluk azalıyor ve tablo hücreleri sarıyor; kâğıdın sağ kenarı görünür. **Yazdırma ve UDF/DOCX çıktısı değişmedi.**

### Son değişiklikler (v2.136)

**Sekme simgesi eklendi (v2.136).** Tarayıcı sekmesinde uygulamanın simgesi görünür; konsoldaki `favicon 404` uyarısı bitti. Görünüm ve işlev değişmedi.

### Son değişiklikler (v2.135)

**Kritik uyarılar ekran okuyucuya da duyuruluyor (v2.135).** "KAYDEDİLMİYOR" şeridi, depolama uyarısı ve kritik bildirimler artık **kesintili** okunur; normal bilgiler bekleyen işi bölmeden duyurulur. Görsel uyarılar değişmedi.

### Son değişiklikler (v2.134)

**İlk açılışta hayalet kayıt oluşmuyor (v2.134).** Boş çalışma alanı artık kayda yazılmıyor; yeni tarayıcıda/sekmede "zaten dosya var" görünmez. Bir bilgi yazdığınız anda dosya kaydedilir. Tüm veri silinirse eski kayıt diskte bırakılmaz; **silinen dosyalar yeniden yüklenmez**.

### Son değişiklikler (v2.133)

**Durum çubuğu yazıları artık kesilmiyor (v2.133).** Dar ekranda dosya/mahkeme, eksik bölüm özeti ve model bilgisi "…" ile kısalıyordu. Artık çubuk sığmayan öğeyi **alt satıra** indirir ve yüksekliği içerikle büyür; hiçbir yazı kesilmez. Çalışma modundaki kayıt başlığında tam ad ipucu olarak durur.

### Son değişiklikler (v2.132)

**Kurtarma kopyasından geri yüklemede dosya kaybı artık bildirilir (v2.132).** Depo boşken kurtarma kopyasından geri yükleme yapılırsa, okunamayan bir dosya **sessizce atlanmıyor**: kaç dosyanın okunamadığı söylenir, ham kayıt kurtarma alanında tutulur ve **kopya silinmez**. Ana yükleme yoluyla aynı kural geçerlidir.

### Son değişiklikler (v2.131)

**Çalışma modunda üst bar artık hep görünür (v2.131).** Uzun listede (ör. 60 bölüm) üst bar (önceki/sonraki kayıt) ilk ekrandan sonra kayboluyordu; durum çubuğu da bölüm satırlarının üstüne binip tıklamayı yutuyordu. Artık görünüm kutusu **içeriği kadar uzuyor**: üst bar liste boyunca **yapışkan**, durum çubuğu listenin **altında** ve hiçbir satırın üstüne binmiyor.

### Son değişiklikler (v2.130)

**Bölüm listesinde onay durumu artık görünüyor (v2.130).** Liste satırındaki rozet alanı sabit 96 pikseldi ve taşan kısım gizleniyordu; durum rozeti en sonda olduğu için **"Bekliyor / Onaylandı / Çözümlendi"** hiç görünmüyordu. Artık durum rozeti ilk sırada ve **her zaman görünür**. Rozetler sığmazsa alt satıra sarar, hiçbiri kesilmez; dar ekranda rozetler metnin altına iner.

### Son değişiklikler (v2.129)

**Ses görünümü artık taşmıyor (v2.129).** Çalışma modu kapalıyken onay/araçlar, klavye kısayolları ve 29–36. bölümler sayfadan taşıyor, görünmüyordu. Artık **kaydırma yalnız ana alanda**: liste içeriği kadar uzuyor, kısayollar listenin **altında** kalıyor, tüm bölümler ve araçlar erişilebilir. Çalışma modunda üst bar (önceki/sonraki kayıt) **yapışkan**.

### Son değişiklikler (v2.128)

**Analiz kutusu katmanlandı (v2.128).** Spektrogram artık dalganın **altına açılmıyor**; **aynı kutuda, aynı zaman ekseninde**. Üç mod: **Dalga** (160 px), **Spek** (160 px), **İkisi** (48 px dalga + 112 px spek). Kutu yüksekliği sabit; metin kaymıyor. Sınır/oynatma/A–B/imleç çizgileri spektrogramın **üstünde**. Tekerlek = zoom, Shift+sürükle = kaydır; iki katman birlikte güncellenir. v2.126’daki “altında tam genişlik” düzeni geri alındı.

### Son değişiklikler (v2.127)

**Yazı listeye bitişik, oynat/ok yanında (v2.127).** Bölüm detayında **metin artık segment listesine bitişik** (solda); dalga, zaman ve konuşmacı alanları sağa geçti. Liste→metin boşluğu **361 → 23 px**. Oynat/ok düğmeleri sağa yaslıydı (listeden ~700 px); artık başlığın solunda (~190 px). Ayrıca **bölüm seçmeden "▶ Dinle"** hiçbir şey yapmıyordu; artık görünen bölümü çalar.

### Son değişiklikler (v2.126)

**Spektrogram tam genişlikte ve etkileşimli (v2.126).** Açıldığında detayın **tüm genişliğini** kullanır (200 px). Üzerinde: **tıkla** = konuma git · **sürükle** = A–B aralığı seç ve döngüyü aç · **Alt+tıkla** = en yakın bölüm sınırını taşı · **fare** = zaman/frekans okuması (ör. 00:00:01.000 · 1,8 kHz). Bölüm değişince dalgaya döner.

### Son değişiklikler (v2.125)

**Takip şeridi artık sabit (v2.125).** Canlı metin vurgusu (G) artık **sabit iki satırlık** bir şeritte **o anki cümleyi** gösterir. Önce kutu içeriğe göre uzayıp kısalıyor ve uzun metinde **5 satır birden** atlıyordu; şimdi yükseklik hiç değişmiyor, cümle iki satıra sığmazsa **birer satır** kayıyor. Aktif kelime yalnız arka planla işaretlenir; kalınlaştırma satır sonlarını kaydırmıyor.

### Son değişiklikler (v2.124)

**"Tüm dosyalar" seçimi artık adda görünüyor (v2.124).** Tek dosyanız olsa bile **Tüm dosyalar** dediğinizde paket `AKIS_Paket_Tam_1dosya_…` adıyla iner; **Yalnız bu dosya** dediğinizde dosya numarasıyla (`AKIS_Paket_2024-108_…`). Önceden ad, seçiminize değil dosya sayısına göre belirleniyordu; tek dosyada iki seçim aynı adı üretiyordu. Artık iki seçim her zaman farklı ad üretir ve bildirim de seçimi söyler.

### Son değişiklikler (v2.123)

**Terimler sadeleşti (v2.123).** Aynı şeye iki ad verilmiyor: **Dosya** = tek dava; **Paket** = taşınabilir `.akis` dosyası. Menüdeki adlar artık **Paket oluştur** (eski "Dışa aktar") ve **Paketten yükle** (eski "İçe aktar"). Paket adı ne olduğunu ve ne zaman alındığını söyler: `AKIS_Paket_2024-108_2026-11-20_16-55.akis`; tüm dosyalar için `AKIS_Paket_Tam_3dosya_…`. Böylece indirdiğiniz dosyanın ne olduğu adından anlaşılır ve aynı gün iki paket birbirinin üzerine yazmaz. **Arşivle** değişmedi: yalnız gizler, **veriyi ve sesi silmez**.

### Son değişiklikler (v2.122)

**Birleştirmede onaylar artık aktarılıyor (v2.122).** Bilirkişi bir dosyayı onaylayıp size geri gönderdiğinde, onaylı bölümler birleştirmeden sonra **"Kontrol bekliyor"** görünüyordu. Sebep: onayın **kim** tarafından verildiği kaydedilmiyordu. Artık onayı veren kişi kaydedilir ve **⇄ Birleştir** bu onayı aktarır. Aktarılamayan onay (kaynağı ekipte tanımlı değilse) sessizce kaybolmaz: birleştirme ekranında **"Aktarılmayan onay"** satırı ve nedeni yazar; sonuç bildiriminde de kaç onayın aktarılamadığı söylenir. Ayrıca **paketten yüklenen dosyada** "Şu an bu bilgisayarda çalışan" alanı **boş gelir**; kendinizi seçin — yoksa verdiğiniz onayların kime ait olduğu bilinemez.

### Son değişiklikler (v2.121)

**Sağ paneldeki kaydırma çubuğu kaldırıldı (v2.121).** Detay paneli artık içeriği kadar uzar; kaydırma yalnız soldaki bölüm listesinde. **Spektrogram** düğmesi dalga araç çubuğunda ve artık **aynı alanda geçiş** yapıyor: dalga ↔ spektrogram. Panel uzamaz, bölüm sınırları korunur.

### Son değişiklikler (v2.120)

**Bölüm listesinin altı kesilmiyor (v2.120).** Uzun listelerde (ör. 82 bölüm) son birkaç bölüme ulaşılamıyordu: liste saran alandan daha uzundu ve fazlası sessizce kesiliyordu. Artık liste saran alana tam oturur; kaydırdığınızda **son bölüm de tam görünür**.

### Son değişiklikler (v2.119)

**Takip iki ayrı özelliğe ayrıldı (v2.119).** Önceden ana oynata bastığınızda takip **kendiliğinden** açılıyordu; siz açmadığınız hâlde devreye giriyordu. Artık varsayılan **kapalı**. İki ayrı düğme var: **Otomatik geçiş** (F) = çalarken sol listede bir sonraki bölüme geçer; **Canlı vurgu** (G) = sağ panelde okunan kelimeyi vurgular. İstediğinizi açın; açtıysanız hatırlanır.

**Karaoke kutusu kaldırıldı (v2.119).** Aynı metin iki yerde gösteriliyordu ve üstteki kutu sürekli yeniden yazıldığı için **bozuluyordu**. Artık tek, sabit bir vurgu alanı var.

### Son değişiklikler (v2.118)

**Yeni sürüm kendiliğinden geliyor (v2.118).** Artık güncelleme için tuşa basmanız gerekmiyor: uygulama kendi sürümünü dakikada bir denetler. Yeni sürüm varsa ve o anda yazmıyor/çözümlemiyorsanız **kendini yeniler**. Çalışırken yakalarsa işinizi bölmez; ekranın altında **"Yeni sürüm hazır"** bildirimi çıkar.

### Son değişiklikler (v2.117)

**Acil düzeltme (v2.117).** v2.116’da uygulama canlıda hiç açılmıyordu ("Uncaught SyntaxError"). Sebep: ana dosya sürüm numarasıyla yüklenirken içindeki yardımcı dosya sürümsüz yükleniyordu; tarayıcı eski kopyayı kullanınca yeni özellikler bulunamadı. Artık iki dosya da aynı sürümle yüklenir ve sürüm testi bu hatayı otomatik yakalar.

### Son değişiklikler (v2.116)

**Takip modu düzeltildi (v2.116).** Takip açıkken metin sürekli **titriyordu** (saniyede ~8 kez baştan yazılıyordu); artık metin bir kez çizilir, yalnız okunan kelime vurgulanır — **titreme yok**. Ayrıca aynı metin üç yerde gösteriliyordu; artık **iki**: takip şeridi (okunanı gösterir) ve düzenleme alanı (sizin metniniz). Uzun metinde vurgu görünür alanda kalır.

### Son değişiklikler (v2.115)

**Belirsiz okuma etiketi (v2.115).** Ses duyulduğu hâlde iki okuma mümkünse (ör. "geldi" / "kaldı") **Belirsiz okuma** etiketini kullanın. **"Anlaşılmadı"dan farkı:** orada ses anlaşılmıyor; burada ses anlaşılıyor ama iki kelime duyulabiliyor. Bölüm panelinde iki okuma alanı ve **seçilen** listesi çıkar. **Rapor belirsizliği gizlemez:** her iki okumayı ve seçiminizi yazar.

**Bölüm spektrogramı (v2.115).** Bölüm panelinde **Spektrogram** düğmesi: dalganın altında frekans görünümü açılır. Patlamalı sessizler (p/t/k) ve gürültü içinde konuşma burada daha okunur. Dalga zaman/ritim için, spektrogram frekans için — ikisi birlikte kullanılır.

### Son değişiklikler (v2.114)

**"Neden %100 olmuyor?" artık cevaplı (v2.114).** Durum çubuğunda **“3 bölüm eksik: 2 yeniden dinlenecek · 1 çözümlendi”** gibi bir açıklama çıkar; üzerine tıklayınca yalnız eksik bölümler listelenir. Kayıt kartındaki **2/5** sayısının üzerine gelince de aynı açıklama görünür. **Kural:** “Onaylandı” ve “Anlaşılmadı” kontrol edilmiş sayılır; “Yeniden dinlenecek” ve “Çözümlendi” sayılmaz — bunlar yeniden bakılması gereken bölümlerdir.

### Son değişiklikler (v2.113)

**Bölüm listesinde son bölüm artık görünüyor (v2.113).** 100 bölümlük bir listede sona kaydırdığınızda son birkaç bölüm görünmüyordu; kaydırma konumu adım adım hesaplandığı için yuvarlama hatası birikiyordu. Artık tek seferde kesin hesaplanır ve takip modu da son bölüme kadar izler.

### Son değişiklikler (v2.112)

**A–B döngüsü düzeltildi (v2.112).** (1) **▶ Dinle** düğmesine basınca döngü sessizce kapanıyordu; artık açık kaldığı sürece B noktasında sarıp tekrar çalar. (2) Kısayollar eklendi: **A** = başlangıç, **B** = bitiş, **K** = döngü aç/kapa. **Bölme artık S tuşunda.** (3) A/B belirlediğinizde aralık yazısı ve düğme durumu anında güncellenir.

### Son değişiklikler (v2.111)

**Hangi profille çözümlendiği artık görünüyor (v2.111).** Kayıt kartında ve bölüm panelinde kısa bir rozet var: **Standart · Şive/aksan · Gürültülü · Telefon**. Üzerine gelince açıklaması yazar. Ayrıca **uzun çözümleme sürerken profil değiştirilirse aynı kaydın bölümleri farklı profille çözümlenebiliyordu**; artık profil çözümleme başında sabitlenir. Profil adı rapora yazılmaz.

### Son değişiklikler (v2.110)

**Yedek artık neyi aktardığınızı soruyor (v2.110).** Eskiden **Dışa aktar** sessizce TÜM dosyaları paketliyordu; tek dosya sanıp basıyordunuz, hepsi iniyordu. Artık basınca sorulur: **Yalnız bu dosya** veya **Tüm dosyalar**. Paket adına tarih ve **saat** eklenir (`AKIS_2024-A_2026-11-20_16-55.akis`), böylece aynı gün iki yedek birbirinin üzerine yazmaz.

### Son değişiklikler (v2.109)

**İlk açılış artık gerçekten boş (v2.109).** Uygulama boş tarayıcıda kendiliğinden bir "Yeni inceleme dosyası" oluşturup **kaydediyordu**; bu yüzden ilk açılış boş görünmüyordu ve yeni sekmede sahte dosya varmış gibi duruyordu. Artık seçicide **— Yeni dosya —** yazar ve boş taslak **kayda yazılmaz**. Bir bilgi yazdığınız veya ses eklediğiniz anda dosya gerçek olur ve kaydedilir.

### Son değişiklikler (v2.108)

**Arşiv/silme düzeltmeleri (v2.108).** (1) **Boş çalışma alanı artık arşivlenmez** — önceki sürümde her basışta yeni bir boş dosya arşive giriyordu. (2) Dosya adları ayırt edilir: dosya numarası yoksa adın yanında kısa kimlik görünür (**Yeni inceleme dosyası #39tuib**). (3) Kalıcı silmede artık **ekranda gördüğünüz ad** sorulur; önceki sürümde görünmeyen ham bir kimlik yazmanız isteniyordu.

### Son değişiklikler (v2.107)

**Dosya arşivleme ve kalıcı silme (v2.107).** Dosya bilgileri çekmecesinde **Bu dosyayı arşivle** var: dosya listeden gizlenir, **verisi ve ses kayıtları SİLİNMEZ**. Üst bardaki **Arşiv (N)** düğmesinden geri alabilirsiniz. Kalıcı silmek isterseniz Arşiv → **Kalıcı sil**: iki onay ister (sesin de silineceği uyarısı + dosya numarasını elle yazma). **Kalıcı silinen dosyanın sesi Ctrl+Z ile geri gelmez**; tek kurtarma yolu .akis yedeğidir.

### Son değişiklikler (v2.106)

**Otomatik onay artık "Onaylandı" sayılmıyor (v2.106).** Toplu **hızlı onayla** bölümleri eskiden doğrudan "Onaylandı" yapıyordu; bu yanıltıcıydı. Artık **Çözümlendi** (gri rozet) olarak işaretlenir — bu **bilirkişi onayı değildir** ve rapora "Onaylandı" olarak **girmez**. Dinleyip onayladığınız bölüm yeşil **Onaylandı** olur. Rozetin üzerine gelince ne anlama geldiği yazar. Kontrol sayacı (x/y) otomatik işaretlenenleri saymaz.

### Son değişiklikler (v2.105)

**Üst bar başlığı artık kesilmiyor (v2.105).** Sayfa başlığının ("Genel görünüm", "İnceleme ve sorular"…) yarısı görünmüyordu ve hiçbir uyarı çıkmıyordu. Artık başlık tam görünür; sığmadığında üst bar **alt satıra sarar** (düğmeler aşağı iner), yazı kesilmez. Durum yazıları kısaltıldı ("Kayıt güncel", "Yedek yok"); ayrıntı fareyle üzerine gelince görünür. **Uyarı yazıları kısaltılmadı.**

### Son değişiklikler (v2.104)

**Sürüm bilgisi artık okunaklı (v2.104).** Sol alttaki sürüm yazısı 7 puntoydu ve okunamıyordu. Artık yalnız **v2.104** yazar; **üzerine tıklayınca sürüm geçmişi** açılır ve her sürümde sizin için ne değiştiğini sade dille gösterir. Ayrıca ekranın her yerinde 11 puntonun altında yazı kalmadı (bölüm numaraları, bilgi simgeleri, küçük etiketler büyütüldü).

### Son değişiklikler (v2.103)

**Yeniden çözümleme artık sormadan silmiyor (v2.103).** Bir kaydı yeniden çözümlediğinizde (tek kayıt ya da **Tüm kayıtları çözümle**) mevcut bölümlerin üzerine yazılır. Önceki sürümde bu yalnız **elle düzeltilmiş** bölüm varsa soruluyordu; modelin ürettiği, henüz kontrol etmediğiniz metin sormadan siliniyor ve **Ctrl+Z geri getirmiyordu**. Artık kayıtta bölüm varsa her zaman sorulur: kaç bölümün değişeceği ve kaçının elle düzeltilmiş/onaylanmış olduğu yazılır. **Vazgeç** derseniz hiçbir şey silinmez; onaylarsanız eski hâl saklanır ve Ctrl+Z ile geri alınır. Toplu çözümlemede kayıt başına ayrı soru yerine tek soru çıkar.

### Son değişiklikler (v2.102)

**Yedek ve geri yükleme düzeltildi (v2.102).** Boş çalışma alanı (dosya numarası, mahkeme, taraf ve ses kaydı olmayan kayıt) artık yedeğe ve arşive **girmez**; geri yükleme sonrası sahte kayıt birikmez. Aynı dosya ikinci kez içe aktarılırsa **kopya eklenmez**, "bu dosya zaten var" denir. **⇄ Birleştir** artık çok dosyalı yedek paketini de kabul eder; önceki sürümde "bu bir çalışma paketi değil" hatası alıyordunuz. Arşivden geri yüklemede bir ses dosyası bulunamazsa artık **söylenir**; sessizce atlanmaz.

### Son değişiklikler (v2.101)

**Perde ölçümü: "oktav belirsiz" uyarısı (v2.101).** Temel frekans zayıf olduğunda perde iki katına çıkabiliyordu ve rapor "genellikle kadın" gibi yanıltıcı bir ipucu veriyordu. Artık böyle bir durumda tek sayı iddia edilmez; olası aralık yazılır.

**Türkçe "İ" ile başlayan kelimeler artık doğru tanınıyor (v2.100).** Terim paneli "İstanbul"u "stanbul"a çevirip "istanbul" ile eşleştiremiyordu. Artık Türkçe küçültme tek yerden yapılır; büyük/küçük yazım aynı kelime sayılır.

**Hızlı onay sayısı artık listeyle aynı (v2.99).** Sayaç, filtre listesi ve toplu onay düğmesi farklı sayı gösterebiliyordu; artık üçü de aynı ölçütü kullanır.

**Paragraf ve bölme, modelin çıktısını artık silmiyor (v2.98).** Paragraf oluştururken modelin çıktısı kayboluyordu; bölmede aynı metin iki yarıya kopyalanıyordu. Artık paragrafta birleştirilir, bölmede paylaştırılır.

**Zaman alanları artık doğrulanıyor (v2.97).** Geçersiz bir değer (harf, 99 saniye, ters aralık) artık sessizce kaydedilmiyor; alan eski değerine döner ve neden kabul edilmediği söylenir. Türkçe ondalık virgülle de yazabilirsiniz: **00:00:05,250**.

**SHA-256 doğrulaması artık sahte "eşleşti" demiyor (v2.96).** Özet hesaplanamadığında uygulama bunu "doğrulandı" sayabiliyordu (özellikle http:// ile LAN üzerinden çalışırken). Artık "DOĞRULANAMADI" der ve nedenini söyler. SHA-256 için https veya localhost kullanın.

**Dosya birleştirmede "eski dosya" yanlış belirleniyordu (v2.95).** Bir dosyanın son düzenleme zamanı güncellenmediği için, aylarca düzenlediğiniz bir dosya "en eski" görünüp karşı taraftan gelen değerle sessizce ezilebiliyordu. Artık her düzenleme zamanı tazeler; dosyayı yalnız açmak onu "yeni" göstermez.

**Dosya birleştirmede bilgiler artık kaybolmuyor (v2.94).** İki dosya birleştirildiğinde seviye ölçümleri, konuşmacılar, köken/teslim bilgisi, referans metni ve delil günlüğü hiç aktarılmıyordu; üstelik "çakışma yok" deniyordu. Artık gelir ve birleştirme öncesi kaç bilginin alınacağı yazar.

**Gerçek cümleler artık "boş/dolgu" sayılmıyor (v2.93).** Uygulama, "konuşma", "müzik", "nefes" gibi bir kelimeyle başlayan her metni dolgu sayıyordu; bu yüzden gerçek cümleler deşifreden çöpe atılabiliyordu. Artık yalnız gerçek dolgu etiketleri ((Konuşma), [Müzik]) dolgu sayılır. Etkilenmiş kayıtları yeniden çözümlemeniz önerilir.

**Sessizlik ve perde ölçümü düzeltildi (v2.92).** Bu ölçümler yalnız sol kanalı okuyordu; konuşma sağ kanalda ise bölüm "tamamen sessiz" sanılıyor ve perde ölçülemiyordu. Artık en yüksek sesin olduğu kanal kullanılır. Eski sessizlik ölçümleri geçersiz sayıldı: **Sessizlik ölç** ile yeniden ölçün.

**Ses seviyesi ve kırpılma ölçümü düzeltildi (v2.91).** Stereo kayıtlarda iki kanal ortalamayla tek sese indiriliyordu; bu yüzden tek kanaldaki yüksek ses ve kırpılma görünmüyordu. Artık tepe ve kırpılma kanalların en kötüsünden ölçülür ve hangi kanal olduğu yazılır. Eski seviye ölçümleri geçersiz sayıldı: kaydı açıp **Seviye ölç** düğmesine basarak yeniden ölçün.

**Rapordaki WER (çözümleme doğruluğu) tablosu düzeltildi (v2.90).** Tablo, modelin ürettiği metni ölçmesi gerekirken sizin düzelttiğiniz metni ölçüyordu; sonuç ters çıkıyordu. Artık yalnız modelin ham çıktısı ölçülür ve düzeltmeleriniz oranı değiştirmez. Daha önce üretilmiş raporlardaki WER değerleri güvenilir değildir.

**Eski dosyalarınızdaki onaylar korunuyor (v2.89).** Eski biçimdeki bir dosyayı açtığınızda onayladığınız bölümler "Kontrol bekliyor"a dönüyordu; artık "Onaylandı" olarak kalır ve sayaçlar doğru görünür. Onları yeniden onaylamanız gerekmez.

**Onay artık metne bağlı (v2.88).** Onayladığınız bir bölümün metnini değiştirirseniz bölüm otomatik olarak **Kontrol bekliyor**a döner; ekranda neden döndüğünü söyleyen bir uyarı çıkar. Böylece kontrol etmediğiniz bir metin rapora "Onaylandı" olarak girmez. Aynı metni yeniden yazarsanız onayınız korunur.

**Kayıt sorunu giderildi (v2.87).** Önceki sürümde bir bölüme tıkladıktan sonra yaptığınız değişiklikler tarayıcıya yazılamıyordu; sayfayı yenileyince kayboluyordu. Artık yazılıyor. Bir yazma sorunu olursa ekranın üstünde büyük bir uyarı şeridi çıkar: ne olduğunu, ne kaybedeceğinizi ve ne yapmanız gerektiğini söyler. Böyle bir uyarı gördüğünüzde hemen **Dışa aktar** ile yedek alın.
