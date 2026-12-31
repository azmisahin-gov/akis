# Özellikler (v2.982 — mevcut durum)

Bu belge, AKİS'in **güncel sürümünde çalışan** özellikleri listeler. Yol haritası
ve tamamlanma durumu için [`YOL_HARITASI.md`](YOL_HARITASI.md) dosyasına bakın.
Parantez içinde sürüm etiketi taşıyan maddeler o sürümde eklenen davranışı
anlatır; sonraki sürümde kaldırılan ayrıntılar için **güncel bölüm** ve
`CHANGELOG.md` esastır.

## Eşzamanlı: ayrı tablo kaldırıldı, ↳ açıklaması (v2.982)
- Ayrı “Eşzamanlı konuşmalar” (yan yana) tablosu kaldırıldı; okurken akışı
  bozuyor ve sayfayı çoğaltıyordu.
- “Eşzamanlı bölümler: İç içe (↳ girintili)” korunur; açıkken çakışan komşu
  satırın zamanına ↳ eklenir ve tablonun altına tek satır açıklama gelir.
- Üç çıktı aynı; veri değişmez.

## Eşzamanlı konuşma gösterimi (opsiyonel) (v2.981)
- Bulgular → Bölüm ayarları → Görünüm’de iki seçenek (varsayılan kapalı):
  “Eşzamanlı bölümler: İç içe (↳ girintili)” ve “Eşzamanlı tablosu: Yan yana
  tablo ekle”.
- Eşzamanlı ölçülen zaman çakışmasından türer; elle etiket gerekmez; üç çıktı
  aynı; veri değişmez.

## Kapsama paneli düzeldi + eşzamanlı gözlem eşitleme (v2.980)
- Kapsama paneli başlığı ve “Kapat” yapışkan; panel her açılışta baştan başlar.
- Boşluk beyanı: geçersiz (bölümler değişti) / hiç verilmemiş / verilmiş ayrılır;
  “Dinledim” işaretlerinin yalnız kişisel liste olduğu yazar.
- “Sıradaki iş”: “Eşzamanlı gözlem eksik” (Tümünü işaretle) ve “Eşzamanlı işareti
  fazla” (Fazla işaretleri kaldır) ile işaretler ölçümle eşitlenir.

## Sınırlılık: kapsam dili + eşzamanlı yalnız ölçümle (v2.979)
- Kapsam cümlesi: “%91 bölümlere ayrıldı; kalan %9 (800 aralık, 09:54)”.
  Kalan aralıklar için beyan varsa “dinlenmiş; konuşma yok”, yoksa “ayrıca
  değerlendirilmelidir”. “tespit edilmemiştir” kalktı.
- Eşzamanlı konuşma yalnız ölçümle (zaman çakışması) yazılır; manuel gözlem
  işareti ve 998/756/278/720/36 kesişimleri rapora girmez.
- Kapsam panelinde “Tüm kayıtlarda beyan ver” tek tık.

## Kırpılma tek parça (aç/kapat, taşı) (v2.978)
- Kırpılmayla ilgili her şey tek “Kırpılma” parçasında: ölçüm cümlesi + kayıt +
  ilk an + bölüm + nokta/örnek + ≈süre.
- Parça varsayılan AÇIK; kırpılma yoksa çizilmez; kapatılır ve “Bölüm
  ayarları”ndan ↑/↓ ile taşınır.
- Kırpılma “Ölçülen sınırlılıklar” listesinden çıktı; tek yerde.

## Kırpılma konumu: kayıt, bölüm, saniye (v2.977)
- Seviye ölçümü kırpılmanın ilk anını (saniye) ve kaç ayrı noktada olduğunu
  kaydeder.
- “Tepe kırpılma” satırı zaman yazar: “%0,000 (19 örnek) · ilk 00:12:34 civarı
  (3 nokta)”.
- “Kırpılma konumu” parçası: kayıt + ilk kırpılma anı + varsa bölüm.
- Eski ölçümde zaman yoktur; Rapor → Kontrol “Kırpılma zamanı ölçülmedi” der,
  “Tüm ölçümleri yap” ile bir kez yenilenir.

## Sınırlılık bölümü tipografisi tutarlı (v2.976)
- Sınırlılıklar parçaları aynı yapıda (kalın etiket satırı / h4) ve aynı yazı
  boyutunda; “Ölçülen sınırlılıklar” maddeleri artık üç çıktıda da gövde
  boyutunda, normal (önce ekranda büyük, çıktıda küçük+italikti).
- Giriş paragrafı diğer paragraflarla aynı boyutta.
- “Kapsam paragrafları” → “Kapsam”.
- Metin ve üç çıktı aynı.

## Sınırlılık tutarlılığı — yinelenen sayı, gömülü bilgi, kırpılma konumu (v2.975)
- Metinsiz bölümlerin tamamı “anlaşılmadı” ise sınırlılıkta artık iki kez aynı
  sayı yazılmaz (“18 … 18”); ikinci cümle yalnız onaylı/belirsiz metinsiz bölüm
  varsa çıkar.
- “Dosyaya gömülü bilgi” sınırlılığı yalnız ilgili bölüm raporda görünürken
  yazılır (arşivliyse havada kalmaz).
- “Kırpılma konumu” parçası açılınca kırpılmanın ölçüldüğü kaydı otomatik yazar;
  bölüm/zaman ayrıntısı isteğe bağlı notta.
- Denetim’deki kırpılma bulgusu özgün ad modunda bile takma ad (KAYIT-01…) yazar.

## Kısa ses (öksürme, gülme) artık “problem” değil (v2.974)
- Metni yalnız kısa konuşma-dışı ses etiketinden (öksürme, gülme, alkış,
  ağlama, dil şaklatması) oluşan veya “konuşma yok” gözlemi taşıyan bölümler
  artık “onaylı ama metinsiz” problemi ve “anlaşılmadı” sayılmaz.
- Sınırlılıkta ayrı ve yumuşak cümle: “N bölümde konuşma yoktur; yalnız ortam
  sesi veya sessizlik duyulmuştur.”
- Konuşma duyulup anlaşılamayanlar (`[duyulmuyor]`, `[anlaşılmıyor]`)
  “Anlaşılmadı” işaretlenir. Veri ve üç çıktı aynı.

## Kırpılma konumu alanı ve yumuşak dil (v2.973)
- Sınırlılıklara isteğe bağlı “Kırpılma konumu” alanı: bilirkişi “KAYIT-01 ·
  00:12:34 civarı tepe kırpılması” gibi konumu yazar.
- Not yalnız Sınırlılıklar → Bölüm ayarları → “Kırpılma konumu” açıkken rapora
  girer; kapalıyken yalnız yumuşak ölçüm cümlesi kalır.
- Kırpılma cümlesi yumuşatıldı: nedensel “kayıt sırasında bozulmuştur” yerine
  “ses sinyalinde kırpılma (tepe taşması) tespit edilmiştir”. Veri ve üç çıktı
  aynı.

## Sınırlılıklar düzeni — ses notu ayrı, sıra düzenlenebilir (v2.972)
- Ses tutarlılığı ölçüm notu “Ölçülen sınırlılıklar” listesine karışmaz; ayrı
  parça olarak ölçülen ve açıklamadan sonra yazılır (varsayılan kapalı).
- Sınırlılıklar parçaları tanımlı sırayı ve kullanıcı ↑/↓ sırasını izler:
  giriş → ölçülen → açıklama → ses notu → kapsam paragrafları → “Ek rapor ve
  itiraz” (en altta). Önce sabit sıra vardı; kapsam/ek rapor yanlış yerde
  çıkabiliyordu.
- Veri ve üç çıktı aynı metni üretir.

## Denetim düzeltmeleri — kapak-merci, kırpılma kaydı, yöntem rozeti (v2.971)
- **Kapak-merci:** Kapakta “Mahkeme / merci adı” açık ve doluysa Denetim
  “Künyede görevlendiren merci kapalı” uyarısını göstermez (merci raporda var).
- **Kırpılma kaydı:** Denetim, kırpılma tespit edilen kaydı takma adıyla yazar
  (“Kırpılma tespit edilen kayıt: KAYIT-01”); önce yalnız sayı vardı.
- **Yöntem rozeti:** Yöntem alanı boşsa düzenleyicide “VARSAYILAN METİN” rozeti
  görünür; Kontrol satırı “Ayrıntılı taslak” ile metni alana yazmayı söyler.
- Veri ve üç çıktı değişmez.

## Metinsiz bölüm tutarlılığı — 17/25 kökü (v2.970)
- “25 bölümde anlaşılabilir konuşma yok” sayısına girip “anlaşılmadı” işaretli
  olmayan bölümler (onaylı ama metni boş ya da yalnız `[anlaşılmıyor]` gibi bir
  etiketten oluşanlar) artık **Rapor → Kontrol** panelinde
  **“Onaylı ama metinsiz bölüm (anlamlı söz yok)”** satırıyla görünür; “git ›”
  yalnız o bölümleri listeler.
- Bu satır sınırlılıktaki “metinsiz” sayısıyla **aynı kuralı**
  (`hasMeaningfulTranscript`) kullanır. “Anlaşılmadı” satırı 17’yi, bu satır
  kalan 8’i gösterir; ikisi toplamı 25’tir.
- Sınırlılık cümlesi sadeleşti: metinsiz bölümlerin metninin boş/etiket olduğu,
  17’sinin “anlaşılmadı”, kalan 8’inin onaylı/belirsiz olduğu ve **kararlarının
  gözden geçirilmesi gerektiği** yazılır. Veri ve üç çıktı değişmez.

## 17/25 ayrımı ve ses tutarlılığı notu (v2.969)
- “17 bölümde konuşma duyulmuş, sözler anlaşılamamış” ile “25 bölümde
  anlaşılabilir konuşma tespit edilememiş” ayrımı açık yazılır; 17’si 25’in
  içindedir, 8’i diğer gruptadır.
- Otomatik ses tutarlılığı ölçümü varsayılan olarak sınırlılık listesine
  girmez. İstenirse “Ses tutarlılığı ölçüm notu” parçası açılarak teknik not
  eklenir; kimlik tespiti olmadığı yazılır.
- “36 saniye'dir” → “36 saniyedir”.

## Sınırlılık taslağı sayıları tekrarlamaz (v2.968)
- “Ayrıntılı taslak” ve “Kısa taslak” ölçülen sayıları kopyalamaz; sınırlılık
  türlerini sade dille anar ve “Ölçülen sınırlılıklar” listesine atıf yapar.
- Sınırlılık alanında “buraya aynı sayıları yazmayın” ipucu vardır.
- Sarı tekrar uyarısı yalnız gerçek tekrar varsa çıkar; metin otomatik silinmez.
- “36'i” → “36 tanesi” gibi Türkçe ek düzeltmeleri.

## Soru yok metni düzenlenebilir (v2.967)
- Sorular bölümünde **“Soru yoksa yazılacak metin”** alanı.
- Varsayılan: “Mahkemece tarafıma soru yöneltilmemiştir.”; savcılık/icra/kurum
  türüne göre makam adı değişir.
- Konu/kapsam varsa “İnceleme, … konu ve kapsam esas alınarak yapılmıştır.”
  cümlesi eklenir.
- Bilirkişi metni düzenleyebilir; boş bırakırsa varsayılan yazılır. Üç çıktı
  aynı metni üretir.

## Denetim raporu düzeltmeleri (v2.966)
- Denetim özeti **bulgu listesinden** hesaplanır; özet ile tablo çelişmez.
- `09:54` gibi sürelerdeki saat/dakika parçaları ortak sayı uyarısına girmez.
- **Metinsiz final bölüm** toplamı ayrı satırda gösterilir.
- Künyede merci, imza satırı, konuşmacı sütunları, köken/teslim arşivi ve
  gösterim anahtarı için ayrı bulgu üretilir.
- Her bulgunun yanında **Git** düğmesi ilgili alana götürür.

## Denetim ve tanı raporu (v2.965)
- Sol menüde **Denetim** sayfası; açık dosyadan otomatik, salt okunur tanı.
- **Kişisel veri içermez:** mahkeme, dosya no, ad, dosya adı, deşifre, soru,
  sonuç ve sınırlılık metni yoktur; yalnız sayılar, kodlar ve ayar adları.
- Bulgular **engelleyen / uzman / öneri** olarak gruplanır; veri özeti, kontrol
  durumu ve rapor yapısı ayrı tablolarda gösterilir.
- **Panoya kopyala**, **Markdown indir**, **JSON indir**, **Yenile**.
- `.akis` dosyasını paylaşmadan geliştiriciye gönderilebilir; veri yazmaz.

## Sınırlılık ve sonuç tutarlılığı (v2.964)

- **Sınırlılık açıklaması** ölçülen sınırlılık sayılarını tekrar ediyorsa
  rapor düzenleyicisinde uyarı çıkar; metin otomatik silinmez.
- **Gerekçeli sonuç** ölçümleri sayıyla tekrarlamaz; türleri anar ve ayrıntı
  için “Anlaşılabilirlik ve Teknik Sınırlılıklar” bölümüne atıf yapar.
- **Zaman çakışması** benzersiz bölüm sayısıdır; eşzamanlı gözlem işaretiyle
  kesişim ve yalnız kalan bölüm sayısı yazılır. 20/24 için de kesişim veya alt
  küme durumu açıklanır.
- **Kapsam** “toplam süre üzerinden” ifadesiyle verilir.
- **“Deşifreye alınan bölümlerin tamamı”** dili kullanılır.
- **Salt okunur denetim:** `tools/sinirlilik-denetimi.mjs` bir `.akis` veya
  `case.json` dosyasındaki sayımları, kesişimleri ve metin tekrarını gösterir.

## Atölye: Temel Bilirkişi Raporu (Deneysel) (v2.963)

- Atölye sayfası iki modludur: **Temel Bilirkişi Raporu (Deneysel)** (varsayılan)
  ve **Özet atölyesi**. İki mod birbirinin verisini ve ayarını değiştirmez.
- Rapor, açık dosyanın mevcut verisinden **otomatik** üretilir; bölüm/tablo
  seçimi, ayar veya ayrı “Oluştur” adımı yoktur.
- İçerik, Bilirkişilik Yönetmeliği'ndeki asgari unsurları esas alır: künye,
  görevlendirme, maddi unsurlar/ses kayıtları, yöntem ve bilimsel/teknik
  dayanak, sorular-cevaplar, kayıt bazında deşifre, gerekçeli sonuç, rapor
  tarihi ve imza.
- Boş zorunlu alanlar **EKSİK** rozetiyle ve üstteki kontrol kutusunda görünür;
  değer uydurulmaz. Deşifre metni, konuşmacı ve zaman damgaları aynen korunur.
- **Yazdır / PDF** ayrı A4 belge üretir. Ana raporun bölüm, parça, sütun ve
  arşiv ayarları bu ekranı etkilemez. Rapor ana rapora ve `.akis` paketine
  girmez; deneyseldir.

## Atölye: kabul et ve oku + rapor gibi okuma (v2.897)

- Taslakta **“Kabul et ve oku”** tek tıkla kabul + okuma; “Yalnız kabul et”
  ayrı düğme.
- Üst araç çubuğunda **“Kabul et ve oku”** hazır (doğrulanmış ve uyarıları
  işaretlenmiş) kayıt/dosya özetlerini tek onayla kabul edip dosya okuma notunu
  açar.
- **Okuma görünümü rapor kâğıdı gibi:** beyaz sayfa, geniş kenar, Arial
  13 px/1,65, ortalanmış başlık, iki yana yaslı maddeler, bölüm çizgileri,
  “ÇALIŞMA NOTU — RAPORA GİRMEZ” damgası.
- Yazdır ve panoya kopyala; rapora/HTML/DOCX/UDF/.akis’e yazmaz; oturumluk.

## Atölye: önerilen kapsam ve tutarlı kişi etiketi (v2.896)

- **Önerilen varsayılan:** dosya geneli kişi etiketi açık, kayıt içi konuşmacı
  etiketi kapalı, eşleştirme (A?) açık.
- Kapsam çekmecesinde “Önerilen kapsam” notu: kayıt içi etiket kimlik değildir;
  özet dosya geneli kişi etiketini kullanır.
- İki etiket birlikte açılırsa “model iki etiketi karıştırabilir” uyarısı.
- Dosya özeti istemi her maddede yalnız dayandığı K kaydını yazar (en çok iki,
  yinelenmez).
- Okuma notunda kayıt başlığında “X onaylı, Y onaylı değil” bilgisi; yinelenen
  atıflar bir kez gösterilir.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve .akis paketine girmez.

## Atölye: okuma görünümü (çalışma notu) (v2.895)

- Kabul edilmiş özetler için sade **okuma görünümü**:
  - **Dosyayı oku**: dosya geneli değerlendirme + tüm kabul edilmiş kayıt
    özetleri.
  - **Bu kaydı oku**: seçili kaydın kabul edilmiş özeti.
  - **Dosya okuma görünümü**: dosya özeti taslağından.
- Her sayfada **“ÇALIŞMA NOTU — RAPORA GİRMEZ”** damgası; başlık, kapsam,
  doğrulama sayısı ve atıflı maddeler.
- **Yazdır** ve **Panoya kopyala** (Gizli kopya moduna uyar).
- Rapora, HTML/DOCX/UDF çıktısına ve .akis paketine **yazmaz**; oturumluk.

## Atölye: toplu doğrulama ve temiz uyarılar (v2.894)

- Taslak sayfasında **“Toplu işlem”**: Tümünü doğrula, Doğrulamayı geri al,
  Tüm uyarıları işaretle, Uyarı işaretlerini geri al. Yalnız kabul edilmemiş
  taslakta görünür.
- **Atıf etiketleri uyarı üretmez:** `[B114]`, `[B042]` gibi etiketler
  “kaynakta olmayan sayı” sayılmaz; uyarı gerçek sayı/ad ve hukuki/kişi
  iddiası için çıkar.
- Dosya özeti başlığı “Dosya özeti · Kabul edilmiş kayıt özetlerinden”
  biçiminde düzeltildi.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve .akis paketine girmez.

## Atölye: taslak sayfası ve dosya özeti ayrı düzende (v2.893)

- Kayıt taslağı **özet sayfası** olarak düzenlendi: başlıkta durum, madde
  sayısı ve doğrulama; numaralı madde kartları; atıf, uyarı ve “Uyarıyı
  gördüm” aynı kartta; doğrulama ilerleme çubuğu.
- Alt eylem çubuğunda **kabul için eksikler** yazar; “Kabul et” yalnız hazır
  olunca açılır, pasif düğme soluk görünür.
- **Dosya özeti ayrı:** mod seçici üst araç çubuğunda; sol sütun “Kabul
  edilmiş kayıtlar” (K1, K2…), sağ sütun “Dosya özeti kaynağı”; dosya özeti
  altın kenarlı ayrı sayfa.
- Boş durumlar yönlendirici kart ve doğrudan eylem düğmesi taşır.
- Mobilde tek sütun; 390 px’te yatay taşma yoktur (akış testi).
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve .akis paketine girmez.

## Atölye: bağlam otomatik ve güvenli (v2.892)

- **Çalışma bağlamı / eğitim bağlamı ayrılır.** llama.cpp `/props` ve
  `/v1/models context_length` çalışma; `meta.n_ctx_train` eğitim sayılır.
  Ollama’da önce `/api/ps` (yüklü model), sonra `/api/show` denenir.
- **Özet başlarken kendiliğinden tazelenir:** değer yoksa veya yalnız
  eğitim/model üst sınırı varsa bağlam yeniden okunur. Elle girilen değere
  dokunulmaz.
- **%10 güvenli pay:** tek istek kararında pencerenin sonuna kadar
  zorlanmaz.
- **Eğitim bağlamı uyarısı:** yalnız üst sınır biliniyorsa çekmecede ve istem
  notunda “çalışma bağlamı daha küçükse elle girin” denir.
- Çekmecede tür ve güvenli pay görünür: “çalışma bağlamı · güvenli pay %10:
  60.597 token”.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve .akis paketine girmez.

## Atölye: bağlam penceresini algıla, tek isteği doğru seç (v2.891)

- Kapsam çekmecesinde **“Bağlamı algıla”**: llama.cpp/Llama Windows `/props`
  veya Ollama `/api/show` üst verisinden bağlam penceresini okur; metin
  göndermez.
- Token tahmini **~2 karakter/token**; 104.218 karakter ≈ 52 bin token.
- Bağlam penceresi bilindiğinde tek istek kararı **token sığmasına** göre
  verilir; karakter sınırı yalnız pencere bilinmiyorsa yedektir.
- **“Tek istekte gönder” varsayılan açıktır**; sığmazsa parçalı gider.
- **“Eksiksiz” özet boyutu 8–30 madde**; Kısa (3–5) ve Dengeli (5–8) aynı.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve .akis paketine girmez.

## Atölye: özet boyutu, dosya özeti istemi ve bağlam uyarısı (v2.890)

- **Özet boyutu seçilir:** “Kısa (3–5)”, “Dengeli (5–8)”, “Eksiksiz (8–15)”.
  Madde sayısı sistem istemine kapsamdan girer; sabit “3–5” kalmaz.
- **Kapsam anında isteme yansır:** konuşmacı/kişi kodu, etiket, onay durumu,
  rol etiketi açılıp kapandıkça “Gönderilecek metni göster” ve kişi anahtarı
  güncellenir.
- **Kimlik uyarısı:** cinsiyet, yaş, perde veya hukuki rol açıksa istem ve
  taslakta “kimlik çıkarımı riski” uyarısı görünür.
- **Dosya özeti istemi görünür:** “Gönderilecek metni göster” dosya özeti
  modunda da vardır; yalnız kabul edilmiş kayıt özetleri, K1/K2 atıfları ve
  her kaydın kişi anahtarı gönderilir.
- **Bağlam taşması önlenir:** karakterden kaba token tahmini yapılır; girilen
  bağlam penceresine sığmıyorsa uyarı çıkar ve “Tek istekte gönder” seçili
  olsa bile parçalı gönderilir.
- **API anahtarı isteğe bağlı saklanır:** varsayılan oturum belleği; “bu
  tarayıcıda sakla” işaretlenirse yıldızlı alanda tutulur (şifresiz uyarısı).
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve .akis paketine girmez.

## Atölye: kayıt ve dosya özeti ayrı modlarda (v2.889)

- Orta sütunda **“Kayıt taslağı” / “Dosya özeti (N)”** mod seçici vardır.
- **Dosya özeti her kaydın altında görünmez**; yalnız kendi modunda açılır.
- Sekmedeki **N**, kabul edilmiş kayıt özeti sayısıdır.
- Kayıt listesine veya dosya özetindeki **K1/K2** atfına tıklayınca **kayıt
  moduna** dönülür.
- **“Gönderilecek metni göster”** taslağın altında, teknik ayrıntı olarak
  katlanır.
- “Seçili kaydı özetle” kayıt panelinde; “Tüm kayıtları özetle” ve “Temizle”
  üst araç çubuğunda kalır. Taslak rapora/.akis’e girmez.

## Atölye: özet kapsamı sağ çekmecede (v2.888)

- “Kapsam” düğmesi araç çubuğunda; sağdan **çekmece** açılır. Açmak sayfayı
  aşağı itmez; taslak ve kaynak yerinde kalır.
- Çekmece **×**, **Esc** veya dışarı tıklamayla kapanır; odak açan düğmeye
  döner.
- Kapsam özeti araç çubuğunda görünmeye devam eder; ayar değişince taslak
  yine “eski” olur.
- Kapsam yalnız modele giden bağlamı ve taslak rozetlerini değiştirir; veriyi
  silmez. Taslak rapora/.akis’e girmez.

## Atölye ayrı sayfa: rapor içinde popup değil (v2.887)

- Özet atölyesi sol menüde **kendi sayfasında** (`#/atolye`, “Atölye”);
  Kayıtlar · taslak · kaynak üç sütunu tam sayfa yüksekliğinde çalışır.
- Sayfa **kendi içinde kayar**; sabit yükseklik ve alt kırpma yoktur. Kaynak
  paneli masaüstünde yapışkan kalır.
- Rapor ekranındaki **🧪 kısayolu kaldırıldı**; atölye rapora bağlanmaz.
- Atölye, **en az bir metinli bölüm** oluşunca ray’da görünür.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez;
  yalnız oturumluk.

## Özet atölyesi: canlı süre ve token ölçümü (v2.886)

- Gönderimde **süre**, **kayıt/parça** ve **gönderilen karakter** canlı görünür.
- Yanıt sonrası **prompt/completion token** ve (ayarlanırsa) **bağlam
  penceresi** oranı gösterilir: “Bağlam: 54.660 / 67.330”.
- Her kayıt ayrı ve geçmişsiz istek; toplu özet sırayla çalışır.
- Canlı prefill hızı sunucuya özgüdür; AKİS yalnız yanıt sonrası kullanımı
  gösterir.

## Özet atölyesi: zaman aşımı ve gruplu atıf (v2.885)

- **İstek zaman aşımı** ayarlanır: varsayılan 120 sn, 10–600. 97.913 karakterlik
  kayıt 30 sn’de kesilebiliyordu; artık 120 sn.
- Zaman aşımında **neden** yazılır; HTTP hatası da görünür.
- **Gruplu atıflar** (`[B015, B020]`, `[K1, K3]`) doğru okunur ve metinden
  temizlenir.
- Kapsam satırı **“tek istek (N parça yedek)”** der; gönderimde
  **“yanıt bekleniyor (en çok X sn)”** görünür.

## Özet atölyesi: tek istek sınırı ve temiz bağlam (v2.884)

- **Tek istek sınırı** ayarlanır: 4.000–200.000 karakter, varsayılan 24.000.
  Model büyük bağlamı kaldırıyorsa sınır yükseltilir; 37.140 karakterlik kayıt
  tek istekte gönderilebilir.
- Gönderim önizlemesi **“X / Y karakter”** gösterir; sınır aşılırsa parçalı
  gönderileceğini söyler.
- **Manuel sohbet arayüzünde her kayıt için yeni sohbet/bağlam açılır.**
  Uygulamanın kendi istekleri her kayıt için ayrı ve geçmişsizdir.
- Taslak hâlâ rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez;
  yardımcı/model adı gösterilmez.

## Özet atölyesi: tam kapsam ve gönderim önizlemesi (v2.883)

- **Konuşmacı etiketi (kayıt içi)** ve **kişi etiketi (dosya geneli)** ayrı
  açılıp kapatılır; ikisi farklıysa satırda ikisi de görünür.
- **Eşleştirme** (Aynı kişi/Belirsiz), **onay durumu** (onaylı/bekliyor) ve
  **iç içe satır işareti** de isteğe bağlı kapsam alanlarıdır.
- **“Tüm alanları aç”** bütün kapsam alanlarını açar (cinsiyet/yaş/perde dâhil;
  kimlik çıkarımı riski). “Varsayılana dön” geri alır.
- **“Gönderilecek metni göster”** tam istemi (sistem + kullanıcı) gösterir;
  “Tam istemi kopyala” panoya alır. Böylece metni başka bir LLM’e elle
  aktarabilirsiniz.
- **“Tek istekte gönder”** metin 24.000 karaktere sığıyorsa tek istek yapar;
  sığmazsa kapalıdır. Parçalı gönderimde her parça ayrı gider; önizleme tam
  metni gösterir.
- Taslak hâlâ rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez;
  yardımcı/model adı gösterilmez.

## Özet atölyesi: kapsam seçimi ve kişi bağlamı (v2.882)

- **Özet kapsamı paneli:** S1/S2 konuşmacı kodu, A/B/C kişi kodu, etiket,
  rol etiketi, zaman ve gözlem ayrı açılıp kapatılır; cinsiyet/yaş/perde ve
  etiket dayanağı varsayılan kapalıdır. **Bütün alanlar isteğe bağlıdır.**
- **Keşifte onaysız bölümler de özetlenir.** “Yalnız onaylı bölümler”
  açılırsa yalnız onaylılar girer. Kapsam satırı onaylı/bekleyen sayısını
  söyler.
- **Kişi bağlamı:** Bölüm satırı `S1 · A · Kiracı` biçimindedir; kişi anahtarı
  istemde verilir; belirsiz eşleşme `A?` olur. Etiket yoksa uydurulmaz.
- **Uyarılar:** Kaynakta olmayan sayı/ad ve hukuki/kişi iddiası işaretlenir;
  “Uyarıyı gördüm” işaretlenmeden “Kabul et” açılmaz.
- **Tazelik:** Kaynak veya kapsam değişince taslak “eski” olur; kabul kapalıdır.
  Dosya özeti, kabul edilmiş kayıt özetlerinin tazeliğini denetler.
- **Güvenli eylemler:** Temizle, Reddet ve kabul edilmiş taslakta Yeniden çıkar
  onay ister. Oturumluk saklama başarısızsa kullanıcı görür.
- **Model kimliği gösterilmez.** Taslak yine rapora, HTML/DOCX/UDF çıktısına
  ve `.akis` paketine girmez.

## Maskeli paylaşım kopyası: yazdırma/PDF (v2.872)

- Rapor tam ekran önizlemesinde **“Maskeli paylaşım kopyası”** düğmesi vardır.
- Ayrı bir yazdırma penceresi açar; metin maskelidir (`K1`, telefon, TCKN,
  IBAN, e-posta). Belgede “Kişisel veriler maskelenmiştir; bu belge resmî rapor
  değildir” yazar. Tarayıcıda **Hedef: PDF olarak kaydet** ile PDF alınır.
- **Resmî rapor, DOCX, UDF ve paket değişmez**; bu yalnız paylaşım içindir.
- **Sınır:** Metin tabanlı kopyadır (raporun tam sayfa düzeni değil); tanınmayan
  özel adlar, adres ve plaka maskelenmez.

## Gizli görünüm: ekran için maskeli, salt-okunur kopya (v2.871)

- Ayarlar → Görünüm → **Ekran gizliliği** → “Gizli görünümü aç” veya
  **Alt+Shift+M**: aktif sayfanın metni maskelenmiş hâlde tam ekran bir
  pencerede açılır. Arka plan opaktır; arkadaki uygulama görünmez.
- Adlar `K1`, `K2`…; telefon, TCKN, IBAN ve e-posta maskelenir. Aynı kişi her
  yerde aynı takma adı alır. Metin seçilebilir; **Kopyala** maskeli metni
  panoya verir.
- **Canlı veri değişmez:** yalnız ekran yüzeyidir; kayıt, resmî rapor, DOCX ve
  UDF aynen kalır. Yazdırma için değildir.
- **Sınır:** Tanınmayan özel adlar, adres ve plaka maskelenmez; paylaşmadan
  önce metni gözden geçirin.

## Perde: ekranı görenlere karşı tam ekran örtü (v2.870)

- Raydaki **kalkan** düğmesi perdeyi anında açar. Perde tam ekran ve opaktır;
  arkadaki içerik okunamaz.
- **Esc**, **“İçeriği göster”** veya **Alt+Shift+H** perdeyi kapatır.
- **Otomatik perde (varsayılan açık):** sekme gizlenince ve 5 dakika
  hareketsizlikte kendiliğinden açılır. Ayarlar → Görünüm → **Ekran
  gizliliği** bölümünden kapatılabilir; “Perdeyi şimdi göster” düğmesi vardır.
- Perde açıkken uygulama kabuğu **inert** ve **aria-hidden** olur; ekran
  okuyucu arkadaki içeriği okumaz. Kapanınca odak geldiğiniz yere döner.
- Perde açıkken **yazdırma içeriği sızdırmaz**: kâğıda yalnız perde metni gider.
- **Sınır:** Tarayıcı geliştirici araçlarına karşı koruma iddia edilmez.
  Ekran görüntüsü alınırsa görüntüde perde görünür.

## Gizli kopya: paylaşırken kişisel veriler maskelenir (v2.868–v2.869)

- **Rayda göz düğmesi** Gizli kopyayı tek tıkla açar/kapatır; açıkken
  düğme kırmızıdır ve sol altta kalıcı **“Gizli kopya açık”** göstergesi durur.
- Gizli kopya **varsayılan olarak AÇIKtır** (güvenli varsayılan). Hiçbir şey
  yapmadan Ctrl+A/Ctrl+C yapınca panoya maskeli metin gider. Ham metin için göz
  düğmesini kapatın; sayfa yenilenince güvenli varsayılan **yeniden açılır**.
- Açıkken sayfadan kopyalanan metinde bilinen kişi/kurum adları, telefon,
  TCKN, IBAN ve e-posta maskelenir; aynı kişi her yerde aynı takma adı alır
  (`K1`, `K2`…). Böylece kişiler arası ilişki korunur, gerçek ad görünmez.
- **Rayda “Paylaşım için kopyala”** aktif görünümün metnini **her zaman**
  maskeleyerek panoya verir; mod kapalı olsa da çalışır. Metin, görünen yazının
  yanında görünür form değerlerini (mahkeme, dosya no, taraflar, bölüm metni)
  de taşır ve “Paylaşım kopyası — kişisel veriler maskelendi” başlığıyla başlar.
- Uygulamanın kendi kopyalama düğmeleri (iş yükü özeti, çalışma notu, kısa
  özet, okuma metni, sağ tık **Kopyala**) da mod açıkken maskeler.
- Komut paletinde **Paylaşım** grubu: “Gizli kopya aç/kapat” ve “Paylaşım için
  kopyala (kişisel veriler maskeli)”.
- İş yükü sayfasında **Gizli yazdır**: mahkeme, dosya no ve kayıt adları
  maskeli tek sayfalık özet; belge “resmî rapor değildir” der.
- **Sınır:** Deşifre metnindeki tanınmayan özel adlar, adres ve plaka
  maskelenmez; tarih/sayılar korunur. Rapor yazdırma/PDF bu moddan etkilenmez;
  mod açıkken yazdırılırsa uyarı görünür. Maskeli metin kayda ve rapora
  yazılmaz.

## Aktarılan söz tırnakla gösterilir (v2.823)

- Konuşmacı daha önce söylenmiş bir sözü yinelediğinde deşifrede **tırnak**
  içinde görünür: `“Abi ben Cengiz’i seviyorum.”` Tırnak, sözün şimdi
  söylendiği anlamına gelmez.
- Sözün kime ait olduğu alıntıyı çevreleyen **“dedim / dedin / dedi”**
  fiilinden okunur; raporda ayrıca atıf hükmü kurulmaz.
- **Şu ana ait soru ve istek cümleleri tırnaklanmaz**; dolaylı anlatımda tırnak
  kullanılmaz. Alıntı satırlar arasına yayılırsa her satırda yeniden açılır.
- Etiket menüsünde **“Aktarılan söz (“ ”)”** düğmesi seçimi tırnak içine alır;
  seçim yoksa imleci tırnakların arasına bırakır.
- **Tırnak dengesiz** uyarısı Sıradaki iş listesinde görünür; çıktıyı kilitlemez,
  otomatik düzeltme yapmaz.
- Gösterim anahtarına satır eklendi; HTML/DOCX/UDF aynı kuralı basar.

## OKUMA METNİ: deneysel “Sahne” düzeni (v2.822)

- **Yeni bölüm değil.** OKUMA METNİ → Düzen → **Sahne (blok blok)**.
- Aynı metni konuşma turları hâlinde verir: konuşmacı, zaman, süre, aralar
  (`1,2 sn ara`) ve gözlem etiketleri (`[eşzamanlı]`, `[telefon zili]`).
- Varsayılan düzen değişmedi; mevcut “Aynı satır” ve “Alt alta” korunur.
- 1 sn üzeri ara yeni blok açar; süre/ara bölüm zaman damgalarından hesaplanır.
- Metin tabanlı: HTML/DOCX/UDF aynı; UYAP’ta görsel kaybı riski yok.
- Beğenilmezse düzen değiştirilmez; veri ve tablo etkilenmez.

## Konuşmacı zaman çizelgesi: siyah-beyaz güvenli (v2.821)

- Bölümün adı her yerde **“Konuşmacı zaman çizelgesi”**; eski “Konuşma sırası”
  adı kullanılmaz.
- Açıklama **“dolu blok”**, **“boşluk”** ve **“kesikli çerçeve”** diliyle
  yazılır; renk adı geçmez. Siyah-beyaz çıktıda da okunur.
- Eşzamanlı konuşma kesikli çerçeveyle işaretlenir; renk tek başına anlam
  taşımaz.
- **Giriş cümlesi**, **Okuma açıklaması**, **Kapsam notu** ve **Kişi anahtarı**
  ayrı ayrı açılıp kapatılabilir.
- **Okuma açıklaması metni düzenlenebilir**; boşsa varsayılan yazılır.
  “↺ Varsayılan açıklama” özel metni siler.
- Bölüm varsayılan kapalıdır; kayıt bazında açılır, alanlar gizlenebilir.
  Veri silinmez.
- Kapsam notu: çizelge yeni bulgu üretmez, dinlemenin yerini almaz, konuşmacı
  kimliği tespiti değildir.

## Detay odağında panel yanında (v2.819)

- **⤢ Detayı tam ekran al** açıkken bölüm düzenle paneli bölüm listesinin
  üstüne binmez; sağda ayrı sütun olur.
- Genişlik tutamaçla ayarlanır ve hatırlanır; ≤900 px'te panel alt bölüme iner.
- Konuşmacılar (Inspector) panelin üstünde açılmaya devam eder.
- Yalnız yerleşim değişir; veri, metin, onay ve ölçüm değişmez.

## Detay odağında Inspector üstte (v2.818)

- **⤢ Detayı tam ekran al** açıkken **Konuşmacılar** (Inspector) açılırsa
  bölüm düzenle panelinin üstünde açılır; altında kalmaz.
- Konuşmacılar sekmesi ve kartları tıklanabilir.
- Yalnız görünüm katmanı değişir; veri, metin, onay ve ölçüm değişmez.

## Metin yüksekliği ve Sınır filtresi (v2.817)

- Deşifre metni kutusunun kulakçığından ayarlanan yükseklik **hatırlanır**;
  sonraki bölümlerde ve oturumlarda uygulanır.
- Sıfırlamak için **“Deşifre metni”** etiketine çift tıklanır.
- Araç çubuğunda **Sınır** filtresi çıkar; yalnız sınır önerisi olan satırları
  gösterir.
- Yükseklik %60 vh ile sınırlanır; vurgu katmanı yeni ölçüye eşlenir.

## Sınır önerisi satırda görünür (v2.816)

- Böl/bitir önerisi olan satırda **✂/⇄ Sınır** rozeti ve ince şerit vardır.
- Rozet tıklanınca panel açılır ve ilgili öneriye odaklanır.
- Satır aktifken rozet bir kez nabız gibi parlar; hareket azaltma açıksa
  animasyon çalışmaz.
- Bölüm durum satırında **Sınır: Böl / Birleştir** çipi bulunur.
- Filtre ve araç çubuğu ikonları daha koyu ve seçilebilir; hover/odak durumu
  belirgindir.

## Sınır önerisi: böl/bitir (v2.815)

- **⚠ Sıradaki iş** listesindeki **Sınır önerisi** satırı, bölme/birleştirme
  için gerekçeli öneri panelini açar; hiçbiri kendiliğinden uygulanmaz.
- Ölçütler: 45 sn üstü bölüm, 30 sn üstü + durak, metinde anlaşılmıyor
  etiketi + gerçek söz, aynı konuşmacıda kısa/kırık bölüm.
- Her satırda **Git / Uygula / Geç** vardır; “Geç” öneriyi oturumda gizler.
- Bölme önerisinde **Durak bul** en az 0,8 sn (45 sn üstü) veya 1,5 sn
  (30 sn üstü) sessizliği arar ve onay ister.
- “Sıradaki iş” listesinde **Sınır önerisi** satırı görünür.
- Öneri konu/kimlik tespiti yapmaz; yalnız süre, boşluk, konuşmacı, cümle
  sonu ve etikete dayanır.

## Anlaşılmadı durumu ve metin etiketi (v2.814)

- Durum `Anlaşılmadı` ve metin yalnız `[anlaşılmıyor]` / `[kısmen anlaşılmıyor]`
  gibi etiketlerden oluşuyorsa “Anlaşılmadı ama metin dolu” uyarısı çıkmaz.
- Etiket metin değil, anlaşılmadığının işaretidir; gerçek söz varsa uyarı
  sürer.
- Üç katman birlikte kullanılır: metin `[anlaşılmıyor]`, GÖZLEM
  `anlaşılmıyor`, DURUM `Anlaşılmadı`.

## Deşifre yardımcısında sözcük koruması (v2.813)

- Yerel yardımcı deşifrede yalnız yazım ve noktalama düzeltir; sözcük silme,
  sözcük/bağlaç ekleme, yarım kelime (`ka-`) tamamlama, tekrar (`bizde bizde`)
  silme ve sözcük sırası değiştirme ayrı uyarı üretir.
- Her uyarı ayrı kutudur; hepsi tek tek işaretlenmeden öneri uygulanmaz.
- Silinen sözcük farkta kırmızı çerçeveyle, eklenen sözcük sarı işaretle
  görünür. Yalnız yazım/noktalama değiştiyse “temiz” notu çıkar.
- Sayı/özel ad uyarısı korunur; aynı sözcük iki kez sayılmaz.
- Meşru yazım düzeltmeleri (diyakritik, bitişik/ayrı yazım, tek harf) uyarı
  üretmez.

## Tur bandı tek renk (v2.812)

- Aynı konuşmacının turunu ayıran şerit HTML, DOCX ve UDF'te aynı ton
  (#EEF3F8). Önce üç ayrı ton vardı ve ekranda seçilemiyordu.
- Siyah-beyazda kaybolur; baskıda turu birleşik hücrenin çerçevesi gösterir.

## Birleşik hücre dikey ortalı (v2.811)

- Konuşmacı adını taşıyan birleşik hücre, bloğun ortasında durur; üstte asılı
  kalmaz. DOCX zaten ortalıyordu; HTML ve UDF eşitlendi.
- Sıradan hücreler üstte kalır; uzun deşifre metni ortada yüzmez.

## Tablo şeridi tur başına (v2.810)

- Aynı konuşmacının turu boyunca bütün satırlar aynı arka planı paylaşır;
  şerit satır başına değil tur başına döner. Birleşik hücre "yırtılmış"
  görünmez; okuma tur tur ilerler.
- "Her satırda yinele" seçilirse eski satır bazlı şerit geri gelir.
- HTML, DOCX ve UDF aynı düzeni verir.

## Konuşmacı hücresi tur boyunca birleşik (v2.809)

- Deşifre tablosunda aynı konuşmacının ardışık satırlarında KOD, ETİKET, KİŞİ KODU
  ve KİŞİ ETİKETİ hücreleri tek hücrede birleşir; her cümle kendi zamanı ve
  DURUM'uyla kalır. Atanmamış satır birleşmez.
- Ayar: Bulgular → Bölüm ayarları → Konuşmacı hücresi (varsayılan: birleştir).
- HTML `rowspan`, DOCX birleşik hücre, UDF `rowspan`.

## Kapalı sütun notu isteğe bağlı (v2.808)
- Tablo altı gözlem/durum notu **varsayılan kapalı**; istenirse Bulgular →
  Bölüm ayarları → “Kapalı sütun notları” ile açılır.
- Açıkken kısa: `eşzamanlı konuşma: 60 bölüm (ilk B053, son B197)`.
- Sütun açıksa yazmaz; metin değişmez.

## Kapalı sütun notu tür bazında (v2.807)
- Gözlem/durum notu bölüm bölüm değil, tür + bölüm kodları:
  `eşzamanlı konuşma (12): B053, B054…`.
- Gözlemi olmayan bölüm listelenmez (“—” gürültüsü yok).
- Sütun açıkken not çıkmaz; metin değişmez.

## Kapalı sütunun notu (v2.806)
- DURUM/GÖZLEM sütunu kapalıysa gözlemler “Gözlemler:”, onay dışı durumlar
  “Durum notları:” olarak tablo altında yazılır.
- Deşifre metni değişmez; otomatik etiket eklenmez.
- Sütun açıkken not çıkmaz; üç çıktı aynı.

## Belirsiz okuma ve koşullu sütunlar (v2.805)
- Belirsiz okumada seçim zorunlu değil; rapor kilitlenmez, notta “seçilmedi”.
- Belirsiz okuma notu seçim olsa da olmasa da yazılır.
- Durum “Onaylandı” iken panel gizlenir; “Belirsiz okumaya dön” düğmesi kalır.
- Listede `eşz.` ve `kesti` gözlem rozetleri.
- DURUM/GÖZLEM sütunu içerik yoksa çizilmez; metin otomatik değişmez.

## Konuşmacı kodu anahtarı (v2.804)
- “Konuşmacı Kodu” kapatılınca S1/S2 yazılmaz (geri düşme yok).
- “Konuşmacı Etiketi” açıkken yalnız ad; kişi de açıksa `Ali — A`.
- Kod ve etiket kapalıysa satır etiketi boş kalır; görsel/tablo/üç çıktı aynı.

## Grafik açıklaması nötr ve kapatılabilir (v2.803 — v2.821'de güncellendi)
- Açıklama yalnız grafiği anlatır: satır=konuşmacı, dolu blok=konuşulan
  aralık, boşluk=konuşma yok, kesikli çerçeve=eşzamanlı konuşma, alt eksen=kayıt
  zamanı.
- Uygulama/ekran ifadesi ve renk adı yoktur.
- Giriş cümlesi, açıklama, kapsam notu ve kişi anahtarı ayrı anahtarlarla
  yönetilir; açıklama metni düzenlenebilir.

## Rapor dilinde baskı/renk açıklaması yok (v2.802)
- “Siyah-beyaz çıktıda da ayırt edilir” gibi baskı açıklamaları rapora girmez.
- Görselin altında yalnız kişi anahtarı; tablo yedeğinde yalnız ■/· açıklaması.

## Konuşma sırası: notlar ve etiketler (v2.801)
- Alt açıklama görseli anlatır (satır=konuşmacı, blok=aralık, kırmızı=üst üste).
- “Grafik etiketleri” seçimleri görseldeki satır etiketine de uygulanır.
- Renk notu görselde satır mantığını, tablo yedeğinde ■ uyarısını verir.
- Parça ipucu ve ayar metni görsele göre.

## Konuşma sırası görüntüsü (v2.800)
- Ekrandaki `spk-timeline` çizimi PNG'ye çevrilip rapora girer; aynı renkler ve
  gerçek font. UDF/DOCX aynı görüntüyü gömer.
- “Görünen konuşmacılar” kutuları: işareti kaldırılan konuşmacı üç çıktıda da
  çizilmez; veri silinmez.
- Üst üste konuşma kırmızı çerçeveyle; zaman ekseni 5 etiketle.
- Canvas yoksa otomatik metin tablo yedeği (içerik aynı).

## Konuşmacı kulvarları (v2.799)
- Ekrandaki `spk-timeline` şeridinin rapor hâli: satır=konuşmacı, sütun=zaman.
- Konuşulan kova konuşmacı rengiyle dolar; ■ konuşma, · sessizlik.
- Aynı sütunda iki ■ eşzamanlı konuşma; renk yalnız kolaylık, ■ siyah-beyazda da var.
- Satır etiketi `S1 · Koca (arayan) — A`; altında kişi anahtarı.
- Üç çıktı aynı (HTML arka plan, DOCX/UDF hücre dolgusu); varsayılan kapalı.

## Konuşma sırası listesi (v2.798)
- Matris kaldırıldı; deşifre listesi diliyle `ZAMAN · KONUŞMACI · SÜRE`.
- Bitişik aynı konuşmacı tek satırda birleşir; eşzamanlı konuşma ayrı satırlarda.
- Altında kişi anahtarı: `A = Koca (eş) · B = Ağabey (kardeş)`.
- Parça adı “Konuşma sırası”; varsayılan kapalı; üç çıktı aynı.

## Zaman çizelgesi metin matris oldu (v2.797)
- PNG grafik kaldırıldı; 16 aralıklı tablo: `ZAMAN · S1 · S2`, `■` konuşma,
  `·` sessizlik; aynı satırda iki `■` eşzamanlı konuşma.
- Anahtar: `S1 = Koca (arayan) — A`; hangi alanların görüneceği Grafik
  etiketleri onay kutularıyla belirlenir.
- Görsel gömme/medya dosyası yok; HTML/DOCX/UDF aynı tabloyu basar.
- Varsayılan kapalı; Bulgular → Bölüm ayarları → Konuşmacı zaman çizelgesi.

## Zaman çizelgesi: yazı boyu ve kişi satırı (v2.796)
- Görsel ~730 px, yazı 12 px (sayfada gövde metniyle aynı boy).
- Satır etiketi `S1 · Koca (arayan)` (≤20 karakter); kişi bağı görselin
  altında metin: `Kişi bağı: S1 → A · Koca (eş); …`.
- Grafik etiketleri onay kutuları, “Konuşmacı zaman çizelgesi” parçasının
  altındadır (ayrı kutu yok). Varsayılan kapalı.

## Konuşmacı zaman çizelgesi okunur hâle geldi (v2.795)
- Etiket: `S1 · Kiracı — A · Koca (eş)`; iç içe parantez yok.
- Görsel ~820 px; A4’e küçültülünce yazı ~13 px. Etiket en çok 18 karakter.
- Adı “Konuşmacı zaman çizelgesi”; açıklaması renk/eksen/sınır bilgisini verir.
- Varsayılan kapalı; Bulgular → Bölüm ayarlarından açılır.

## İki tablo ayrı parça, notlar tek biçim (v2.794)
- Bölüm ayarlarında **Kişiler tablosu (A/B/C)** ve **Kayıt konuşmacıları
  tablosu (S1/S2)** ayrı açılıp kapanır; sütun çipleri her tablonun altındadır.
- **Notlar** üç çıktıda da düz paragraf (HTML’de madde imi kaldırıldı).

## Konuşmacı tabloları ayrıldı (v2.793)
- **KİŞİLER (DOSYA GENELİ)** — A/B/C; KİŞİ KODU · KİŞİ ETİKETİ · KAYITLAR ·
  ROL · DAYANAK · CİNSİYET · YAŞ ARALIĞI · ÖLÇÜLEN PERDE · EŞLEŞTİRME.
- **KAYIT KONUŞMACILARI (KAYIT İÇİ)** — S1/S2; KONUŞMACI KODU · ETİKET ·
  KAYIT · KİŞİ KODU · ROL · DAYANAK · BÖLÜM.
- `KİŞİ KODU` sütunu kayıt konuşmacısının dosya geneli kişiye bağını gösterir;
  bağ yoksa “—”. “KAYIT-02’deki S2 kim?” sorusu tablodan okunur.
- İki tablonun sütunları Rapor alanları panelinden ayrı ayrı kapatılabilir;
  üç çıktı aynı metni üretir.

## Etiket alanı düzeltmeleri (v2.792)
- Etiket yazarken tamamen silinebilir; boş etiket kayda yazılmaz, odak
  çıkışında eski değer geri konur ve kullanıcı bilgilendirilir.
- Dayanak açıklaması etiketi gramer yuvasına sokmaz; dayanağı anlatır
  (ör. “Arayan (eş)” etiketi, uzman değerlendirmesine dayanmaktadır).
- Sözlükte Koca · Karı · Ağabey · Abla var; konuşmacı anahtarı
  `A = … — uzman değerlendirmesi` biçimindedir.

## Konuşmacı etiketi: hazır sözlük + dayanak (v2.791)
- Etiket alanı hazır sıfat listesi sunar (Arayan · Aranan · Eş · Kardeş ·
  Davacı · Tanık …); **serbest yazı korunur**. Liste öneridir, zorunluluk yok.
- **Etiket dayanağı** alanı: uzman değerlendirmesi · konuşmada beyan · üçüncü
  kişinin hitabı · ses benzerliği ölçümü · dosya bilgisi.
- Rapor cümlesi dayanaktan üretilir (`speakerBasisSentence`); **dayanak yoksa
  cümle yoktur**. Kimlik tespiti iddiası kurulmaz.
- Raporda **DAYANAK** sütunu ve **Konuşmacı anahtarı** satırı; ikisi de Rapor
  alanları panelinden kapatılabilir. Üç çıktı aynı metni üretir.
- Konuşmacı/kişi kartında “Rapor cümlesi” önizlemesi dayanakla birlikte güncellenir.

## Bağlam menüsü ve seçim — kontrol bizde (v2.790)
- Okuma yüzeylerinde **sağ tık AKİS menüsünü** açar: Kopyala · Saat kodunu
  kopyala · Bağlantıyı kopyala · Seçimi bırak · Tarayıcı menüleri. Menüde
  buluta gönderen öğe yoktur; seçili metin tek tıkla dışarı gitmez.
- **Tarayıcı menüsü korunur:** Shift + sağ tık; yazı alanlarında (deşifre metni,
  formlar) her zaman tarayıcı menüsü (yapıştırma, yazım önerisi).
- **Ayar:** Ayarlar → Görünüm → Menü ve seçim → “Sağ tıkta AKİS menüsü”
  (varsayılan açık) + “Rehberi aç”. Tercih yalnız bu tarayıcıda saklanır.
- **Sınır:** Metni seçince kendiliğinden açılan mini menü tarayıcı arayüzüdür;
  sayfadan kapatılamaz. Kapatma yolu yardımda ve `docs/TARAYICI_MENULERI.md`
  dosyasındadır (Edge `…` → Mini menüyü gizle; Görünüm anahtarı; kurumsal
  `QuickSearchShowMiniMenu` ilkesi).
- Arayüz yazısı seçilemez: düğme/etiket çift tıklaması seçim menüsü açmaz.
- Karar saf fonksiyondadır (`assets/context-menu.js`); testi
  `tools/baglam-menusu-testi.mjs`.

## Kaydırma kuralı (v2.853)
- **Belge sayfaları** (Özet, Dosya, Deliller, İş yükü, Süreç) kendi içinde
  kayar; **İnceleme** bölünmüş çalışma alanı olarak iç panelleriyle kayar.
- İş yükü bölüm sırası: tahmin → Bugün → ölçülen iş yükü → kontrol dağılımı →
  ayrıntı.

## Pano dili — Özet ve İş yükü (v2.852)
- Sıra: **hero** (tek büyük cevap) → **metrik kartları** (etiket + büyük değer +
  bağlam) → **bölümler** → **katlanır ayrıntı**. Sayılar çip değildir; çipler
  yalnız durum/dağılım etiketidir.
- Teslim: “16 gün kaldı” hero + son teslim; tarihler tek satırda.
- Tahmin: “≈ 3 sa 17 dk” hero + bitiş/hız/kapasite; kayıt bazında kalan iş liste.
- Bugün: hedef/değer hero + ilerleme çubuğu.

## İş yükü sayfası (v2.851)
- Ayrı görünüm: ölçülen iş yükü, tamamlanma tahmini, Bugün, kontrol dağılımı,
  emek/zorluk/kapsam (katlanır). Özet'te yalnız dört sayılık mini özet ve
  “İş yükü →” bağlantısı vardır.

## Özet sayfası — bilgi mimarisi (v2.847)
- Özet yalnız “neredeyim, sırada ne var” sorusunu yanıtlar: teslim paneli, dört
  sayaç (kayıt, süre, bölüm, kontrol), **Sıradaki adım** kartı, iş yükü/tahmin,
  dosya özeti.
- Sekiz adımlı akış listesi Özet'te **yoktur**; tam harita (ne yapılır, çıktı,
  karar kapısı) **Süreç** sayfasındadır.
- Hızlı erişim: Delil ekle · İncelemeye git · Rapora git.
- İş yükünde tahmin ve kontrol dağılımı açık; emek/zorluk/kapsam “Ayrıntılı
  iş yükü” altında katlanır. Kayıt kartlarında kalan iş tahmini (≈ 35 dk).
- **Bugün** bölümü: bugün karara bağlanan, bugünkü etkin çalışma, son teslimden
  otomatik günlük hedef, ilerleme % ve hedefe kalan.
- Özet başlığının altında sabit amaç satırı. Rapor Kontrol panelinde yalnız
  engelleyen grup açık; uzman/öneri grupları katlanır.

## Tamamlanma tahmini — ölçülen hıza göre (v2.844)
- Özet → İş yükü panelinde “Tamamlanma tahmini”: ölçülen hız (1 dk ses → kaç dk
  çalışma), kalan ses/bölüm, tahmini süre, tahmini bitiş ve son teslime göre
  yetişip yetişmeyeceği.
- Etkin çalışma süresi yalnız deşifre ekranında, sekme görünürken ve boşta
  sayılmadan ölçülür; dosyada `work` altında tutulur.
- Tahmin = kalan ses × ölçülen hız × zorluk oranı; günlük kapasite ölçülen
  günlerin ortalaması (yoksa 4 saat varsayılan). En az 10 dk çalışma + 10 dk
  dinlenmiş ses + 20 bölüm gerekir; yoksa tahmin üretilmez.
- Yetişmek için gereken günlük süre otomatik hesaplanır (kalan iş / kalan gün);
  kayıt bazında kalan iş ve tahmini süre yazılır. Elle ayar yoktur.
- Tahmindir; rapora yazılmaz.

## Eşzamanlı bölüm — iç içe (v2.789 · sıra/hedef v2.834)
- Ana konuşmacı susmadan araya giren “hıhı / evet / tamam” gibi karşılıklar
  ayrı konuşmacıya yazılır: dinlerken `A`–`B` işaretlenir, `E` araya **yeni bir
  satır** ekler. **Ana bölüm bölünmez**; metni, sınırları ve onayı korunur.
- Süre A–B’den gelir, konuşmacı uydurulmaz (iki tanımlı konuşmacı yoksa durur),
  metni uzman yazar. Yeni satıra “eşzamanlı konuşma” gözlemi otomatik yazılır;
  metne etiket eklenmez ve iş listesi bu çift için uyarı üretmez.
- **Sıra zamana göre:** aynı ana bölümdeki karşılıklar ekleme sırasına değil
  başlangıç zamanına göre listelenir; bölüm numaraları ve rapor sırası kaymaz.
- **Hedef aralıktan bulunur:** seçim başka satırda kalsa da A–B’yi kapsayan ana
  bölüm bulunur; ikinci karşılık eklemek için satırı yeniden seçmek gerekmez.
- **Girintili gösterim:** ana satırda `⇥ N` rozeti, karşılık satırında `↳`;
  bağ `parentId` ile kurulur (eski kayıtta zaman kapsamasından türetilir).
- **Kenara değen aralık kabul edilir;** 0,1 sn’ye kadar taşma sınırına çekilir
  ve söylenir, daha büyük taşmada işlem durur (önce `S` ile bölün). Ana bölümle
  **aynı aralık** reddedilir.
- Çakışma bilinçli üst üste sayılır: rapor çıktısını kilitlemez. Girişler:
  Sınır panelindeki “⇥ Eşzamanlı bölüm (A–B)”, ⋮ menüsü, `E` tuşu.
- **Rapor (v2.835–v2.836):** “İç içe satır” gösterim anahtarında sade dille
  tanımlı. İsteğe bağlı **İÇİNDE OLDUĞU SATIR** sütunu (varsayılan kapalı)
  ana satırın zaman aralığını yazar; iç içe satır yoksa çizilmez. NO sütunu
  varsayılan kapalı olduğu için kod değil aralık yazılır.
## Ses profili karşılaştırma (v2.787)
- Bölümde “Ses profili”: iki bölümün F0, RMS/tepe, spektral bant, SNR,
  kırpılma ve ortalama spektrumu yan yana. A/B dinletme.
- Spektral benzerlik tanımlayıcıdır; kimlik/aynı kişi kararı değildir.
## Ses benzerliği öneri şeridi (v2.786)
- “Benzerlik ölç”: model A/B/C kümelerini spektrogram üstünde ince şerit
  olarak gösterir. Atama/kimlik değildir; model indirebilir.
- Alt şerit uzman ataması, üst şerit öneri.
## Spektrogramda F0 perde izi (v2.785)
- F0 düğmesi: konuşma perdesi spektrogram üzerinde beyaz çizgi. Worker’da
  hesaplanır; görünür aralık + önbellek.
- Kimlik tespiti değildir; akustik göstergedir. Rapora yazılmaz.
## Spektrogramda konuşmacı önerisi (v2.784)
- Spektrogram yardım satırında “Konuşmacı öner”: boş bölümler için anonim ses
  benzerliği önerisi. Kimlik değildir; model indirebilir; geri alınabilir.
## Spektrogram WebGL ve konuşmacı şeridi (v2.783)
- Spektrogram WebGL ile çizilir; WebGL yoksa 2D yedeği aynı görüntüyü çizer.
- Spektrogramın altında konuşmacı renk şeridi: uzman ataması. Ses ayrıştırması
  değildir; kaynak ses değişmez.
## Spektrogram worker ve kalite (v2.782)
- Spektrogram FFT'si Web Worker'da çalışır; worker yoksa ana iş parçacığı
  yedeği devreye girer.
- Spek yanında **Hızlı / Dengeli / Hassas** kalite seçici. Tercih yalnız
  tarayıcıda saklanır; dosya ve rapor değişmez.
- WebGL eklenmedi; çizim artık darboğaz değil.
## Spektrogram performansı (v2.781)
- Spektrogram ImageData ile çizilir; tam görüntü bir kez üretilip önbellekten
  kırpılır. Yakınlaştırma/kaydırma ve sınır sürükleme daha akıcıdır.
- Dalga gizliyken boşuna çizilmez; sınır sürüklemede kaplama kare başına bir
  kez yenilenir. Görüntü ve renkler değişmez.
## Konuşmacı paleti ve grafik satırları (v2.780)
- Palet 12 ayrı renk; 6. konuşmacı mor-pembe.
- Zaman grafiği satırları sabit yükseklikte konuşmacı sayısına göre incelir;
  kart büyümez, kırpılmaz. İnce satırda yalnız S1/S2 kodu yazılır.
- Rapor renk kullanmaz; ayrım S1/S2 kodu, etiket ve Konuşmacılar tablosuyla
  yapılır. Siyah-beyaz baskıda aynı kalır.
## Konuşmacı renkleri (v2.779)
- Bölüm satırının sağ kenarı ve konuşmacı rozeti konuşmacı rengiyle boyanır.
- Rozet metni koyu, renk noktası 10 px; Inspector kartları kendi rengiyle
  işaretlenir.
- Aynı konuşmacı listede, lejantta ve zaman şeridinde aynı rengi taşır.
- Renk tek başına anlam taşımaz; S1/S2 kodu ve ad her zaman yazılıdır.
## Konuşmacı etiketi yeniden adlandırma (v2.778)
- Etiket değişince bölüm referansları kimlik ve eski adla güncellenir;
  açık konuşmacı süzgeci yeni ada taşınır.
- Boş etiket reddedilir; eski etiket korunur.
- Kimlikle bağlı bölüm için ikinci konuşmacı kaydı üretilmez.
- Bölüm listesi çalışma alanının tam genişliğini alır.
- Konuşmacı rozeti süzgeci sessizce açılmaz; uyarı ve kaldırma yolu gösterilir.
- Metin, ses ve bölüm onayı değişmez.

## Boş liste alanı (v2.777)
- Bölüm yokken deşifre listesi çalışma alanını doldurur; “Henüz bölüm yok”
  notu ortada durur. Bölüm eklendiğinde görünüm değişmez.

## “Git” düğmesi düzeltmesi (v2.776)
- “Sıradaki iş” diyaloğundaki **Git**, **Tümünü işaretle** ve **Metne ekle**
  düğmeleri çalışır.
- Git diyaloğu kapatır ve ilgili bölüme gider.

## Gözlem etiketi ve onaya hazır (v2.775)
- **Onaya hazır bölüm:** “Sıradaki iş” listesinde hızlı onay ölçütünü geçen
  bölüm sayısı. Onay yine dinleyerek verilir.
- **Metne ekle:** Gözlem işareti olup metinde etiketi olmayan bölümlerde
  `[eşzamanlı konuşma]` / `[anlaşılmıyor]` etiketini metne yazar.
- Metin değiştiği için onay “Kontrol bekliyor”a düşer; işlem geri alınabilir.
## Dinleme ve bölme yardımcıları (v2.774)

- **Sessizlikten böl:** Bölüm ⋮ menüsünde. Bölüm içindeki en uzun sessizliği
  ölçer (en az 0,35 sn, kenarlardan 0,4 sn uzakta), onay ister, sonra böler.
  Onaylamadan bölmez.
- **Böl ve dinlet:** Oynatma imlecinden böler ve yeni bölümü hemen çalar.
- **A–B “Bölüm” preset:** Sınır panelinde A–B’yi aktif bölümün başı ve sonu
  yapar; 🔁 ile döngüye alınır.
- **Sıradaki iş önerileri:** Sessizlik oranı yüksek bölüm, gözlem işareti
  olup metinde karşılık gelen [etiket] olmayan bölüm, kayıt düzeyinde
  kırpılma/SNR uyarısı.
- **Sınır:** Metin, konuşmacı ataması ve onay kararı otomatik yazılmaz.

## Deşifre akışı: kaydırma ve sıradaki iş (v2.773)

- **Liste kaydırması korunur:** Çoğalt, toplu işaretleme, öneri kabul/red ve
  konuşmacı işlemleri deşifre listesini başa döndürmez.
- **Sıradaki iş diyaloğu:** Araç çubuğundaki **⚠** ve durum çubuğu açar;
  en önemli işi ve tam listeyi gösterir. İşler: zaman çakışması, konuşmacı atanmamış,
  onaylı ama metin boş, anlaşılmadı gözlemi eksik, eşzamanlı gözlem eksik,
  kapsam boşluğu, kontrol bekleyen bölüm, birleştirme adayı, uzun bölüm.
- **Git:** İşin ilk örneğine gider; karar vermez.
- **Tek tık toplu işaret:** Eşzamanlı ve anlaşılmadı gözlemi tüm uygun
  bölümlere eklenir. Metin, konuşmacı ataması ve onay değişmez.
- **Durum satırı çipleri:** Konuşmacı seç, eşzamanlı gözlem ekle,
  anlaşılmıyor gözlemi ekle; “Anlaşılmadı ama metin dolu” uyarısı.
- **Sınır:** Konuşmacı kimliği, metin ve onay kararı otomatik yazılmaz;
  bunlar uzman kararıdır.

## Grafik etiketleri ve kısa kişi adları (v2.772)

- Konuşmacı zaman grafiğinde **Konuşmacı Kodu**, **Konuşmacı Etiketi**,
  **Kişi Kodu**, **Kişi Etiketi** ayrı açılıp kapatılır.
- Yer: **Bulgular → Tablolar · Bölüm ayarları → Grafik etiketleri**.
- Uzun başlıklar kısaldı: **Kişi Anahtarı**, **Kişi Kodu**, **Kişi Etiketi**.
- **Konuşmacı** = kayıt içi S1/S2; **Kişi** = dosya geneli A/B/C.
- Grafik notu yalnız seçili kişi bilgisi varsa kişi kodundan söz eder.

## Kişi kodu ve kişi etiketi ayrı (v2.771)

- Bulgular deşifre tablosunda **KİŞİ KODU** ve **KİŞİ ETİKETİ** ayrı
  sütunlardır; ikisi de sütun çiplerinden açılıp kapatılabilir.
- Kayıt konuşmacı tablosunda da aynı iki sütun ayrıdır.
- **Konuşmacı zaman grafiğinde** kişi kodu parantez içinde görünür:
  `S1 Ali (A)`.
- **S1/S2** kayıt içi konuşmacı; **A/B/C** dosya geneli kişidir. Kişi bağı
  yoksa **—**, eşleşme belirsizse **A?** yazar.
- Eski dosyalarda yeni sütunlar **ETİKET’ten sonra** gelir; özel sıra korunur.

## Bulgular tablosunda KİŞİ (A/B/C) (v2.770)

- Bulgular deşifre tablosuna **KİŞİ (A/B/C)** sütunu eklendi.
- Kayıt içi **S1/S2** kodu ve **ETİKET** korunur; yeni sütun aynı kişinin
  **dosyalar arası** kodunu gösterir.
- Kişi bağı yoksa **—**, eşleşme belirsizse **A?** yazar.
- Sütun **Rapor alanları → sütun çipleri**nden kapatılabilir.
- Eski dosyalarda yeni sütun **ETİKET’ten sonra** gelir; özel sıra korunur.
- HTML/DOCX/UDF aynı sütunu ve değeri üretir.

## Ses seviyesi bölümü kapalı başlar (v2.769)

- Yeni dosyada **“Ses seviyesi ve kırpılma ölçümü”** bölümü **kapalı** gelir.
- Ölçüm yine yapılır ve saklanır; bölüm istenirse tek tıkla açılır.
- **Kırpılma** varsa Kontrol panelinde **“Kırpılma var; ses seviyesi bölümü
  kapalı”** uyarısı çıkar; **bölümü aç** eylemi bölümü açar.
- Raporun **Sınırlılıklar** bölümünde kısa kırpılma uyarısı korunur.
- Mevcut dosyalarda açık/kapalı ayarı korunur.

## Hazır düzen tek listede (v2.768)

- Rapor → Bölümler → **Düzen ▾ → Hazır düzen** tek liste: **Dengeli**,
  **Sade**, **Tam**.
- **Uygula** seçili düzeni uygular; **Varsayılana dön** yeni dosya
  başlangıcına döner.
- Üstte **Geçerli: Dengeli / Sade / Tam / Varsayılan / Özel** etiketi vardır.
  Bölümleri elle değiştirdiyseniz **Özel** yazar.
- Veri silinmez; değişiklik **Ctrl+Z** ile geri alınır. Eski iki hazır düzen
  düğmesi kaldırıldı.

## Deşifre gösterim dili sadeleşti (v2.767)

- Deşifre etiketleri resmî örnek şablonla uyumlu: **[anlaşılmıyor]**,
  **[kısmen anlaşılmıyor]**, **[eşzamanlı konuşma]**, **[yüksek sesle]**.
- **[şüpheli]**, **[tahmin]**, **[küfür]**, **[bağırma]**, **[gülüşme]**,
  **[öksürük]** kaldırıldı; **[gülme]**, **[gülerek]**, **[öksürme]**,
  **[ağlayarak]** eklendi.
- Yarım kelime **tire (`-`)** ile gösterilir; `çu-` / `çuuğ-` yalnız örnektir.
- Gösterim anahtarında **A/B/C** dosya geneli kişi kodu ve **?** belirsiz
  eşleşme vardır; **K1/K2 kaldırıldı**.
- Zaman kodu **[SS:DD:SS.mmm]** olarak tanımlıdır. Jeffersonian işaretleri ana
  raporda kullanılmaz; ayrıntılı çözümleme gerekirse ayrı EK-N olarak ele alınır.
- Metinde tanımsız **[etiket]** varsa rapor çıktısı kilitlenir.
- Gözlem işareti sayısı **15**’tir.

## Belirsiz okuma notuna bölüm numarası (v2.766)

- Deşifre tablosunun altındaki belirsiz okuma notu **B003 · zaman — iki okuma
  (seçilen)** biçimindedir; tablodaki **NO/BÖLÜM NO** ile eşleşir.
- Yalnız seçilmiş belirsiz okuma nota girer; seçimsiz bölüm raporu kilitler.
- Üç çıktı aynı numarayı ve metni üretir.

## Bulgular: başlık, kişi anahtarı ve yeni dosya varsayılanları (v2.765)

- **“Ses kayıtlarının çözümlenmesi” başlığı** parça başlığından gelir; ✎ ile
  düzenlenir. Giriş metni İçerik alanındadır.
- **Dosya geneli kişi anahtarı bağımsız ana parçadır:** giriş kapalıyken de
  çizilir, ↑/↓ ile sıralanır, “Alt başlıklı/Birleşik”ten etkilenmez.
- **Yeni dosyalarda Bulgular “Alt başlıklı”** gelir; kayıt alt parçaları
  9.1.1.1 gibi numara alır.
- **Varsayılan kayıt alt parça sırası:** kayıt inceleme özeti → kayıt bilgisi →
  teknik uyarılar → konuşmacı tablosu → zaman grafiği → deşifre tablosu →
  belirsiz okuma notları.
- Eski dosyalarda özel sıra varsa korunur.

## Bulgular yapısı: ana parça / alt parça net (v2.764)

- Ayarlar ağaç düzeninde: **Görünüm → Bölüm parçaları → Kayıtlar → Kayıt
  alt parçaları (girintili) → Sütun sırası ve başlığı**.
- **Kayıt alt parçaları** “Kayıtlar” satırının hemen altında ve “her kayıt
  için” açıklamasıyla gösterilir.
- “Kayıt blokları” → **Kayıtlar**; “İncelenemeyen kayıtlar” →
  **Çözümlenemeyen kayıtlar** (boş/okunamayan dosya; inceleme bekleyen bölüm
  değildir).
- **Bulgular giriş metni düzenlenebilir**: varsayılan metin gelir; “Kayıtlı
  metinlerim”e kaydedilir; “Yerel yardımcı” yalnız yazım/noktalama/resmî dil
  düzeltir.
- Koşullu parçaların ne zaman çıkacağı ipuçlarında yazar: kayıt inceleme
  özeti (yalnız tam incelemede), teknik uyarılar (uyarı varsa), belirsiz okuma
  notları (iki okuma varsa), konuşmacı/zaman/deşifre (veri varsa).

## Rapor dili: yalnız nihai bulgular (v2.763)

- Rapor metninde **uygulama/ayar dili yok** (“bölüm ayarlarından”, “sekme”,
  “düğme”, “panel” gibi ifadeler girmez).
- **İnceleme tamamlanmamışsa rapor çıktısı kilitlidir.** Ekranda “N bölümün
  incelemesi tamamlanmadı …” uyarısı ve **“İnceleme bölümüne git ›”** düğmesi
  çıkar; rapor gövdesinde “yeniden dinlenecek/bekliyor/makine taslağı” yazmaz.
- **Kayıt inceleme özeti** yalnız nihai durumu yazar; son kontrol/metin
  değişikliği raporda yer almaz.
- **Dosya geneli kişi anahtarı (tüm kayıtlar)** etiketi; S1/S2 kayıt içi,
  A/B/C dosya genelidir.
- **Belirsiz okuma notları** ayrı parça; **Teknik uyarılar** çözümlenemeyen/
  konuşma bulunmayan kayıt ve dil tutarsızlığını gösterir.
- Sınırlılıklarda işlem/aksiyon cümlesi yok; yalnız nihai sınırlılıklar.

## Bulgular: ayar yeri ve sütun düzeni (v2.762)

- Rapor ayarlarındaki **Sütunlar** sekmesi; sütun paneli **açık** gelir ve
  **Bulgular deşifre tablosu** en üsttedir.
- **Bulgular ayarları** kutusu ve **“Bulgular bölüm ayarlarını aç”** düğmesi.
- Her tablo için **Sırayı sıfırla / Genişlikleri sıfırla**, en altta **Tüm sıra
  ve genişlikleri varsayılana döndür**.
- **NO sütunu** genel “ilk sütun 27% + kalın” kuralından çıkarıldı; dar ve
  normal yazı.
- Bulgular ayarları **Görünüm · Bölüm parçaları · Sütun sırası ve başlığı ·
  Kayıt bloğu** başlıklarına ayrıldı.

## Bulgular: sütun sırası düzeltmesi (v2.761)

- Eski dosyalarda saklı varsayılan sıra bir kez **NO başa** çekilir; kullanıcının
  özel sırası korunur.
- Bölüm ayarlarındaki sütun çipleri **tablodaki gerçek sırayı** izler.
- **Sütun başlıkları · genişlik · sıra** düğmesi Rapor ayarları → **Alanlar**
  sekmesini ve sütun panelini açar.

## Bulgular: deşifre tablosu sütun düzeni (v2.760)

- Deşifre tablosunda **NO** sütunu; açıldığında ilk sırada, varsayılan kapalı.
- Bölüm numaraları **B001, B002…**; okuma metnindeki bölüm no da aynı biçim.
- Bulgular’a özel **zaman biçimi**: Kısa (varsayılan) / Tam / Rapor biçimini izle.
  Kısa biçim milisaniyeyi korur, zaman sütununu daraltır.
- Bulgular ayarlarındaki düğme **Sütun başlıkları · genişlik · sıra** panelini
  açar; sütunlar taşınır, başlıklar değiştirilir.

## Bulgular: kayıt görünürlüğü ve özet doğruluğu (v2.759)

- Kayıt bloğunda seçili kayıt için **“Bu kaydı Bulgular’da göster”** anahtarı;
  kapalıyken kayıt başlığı ve parçaları raporda çizilmez, veri silinmez.
- Hiçbir parçası çizilmeyen kayıt boş başlık bırakmaz; 0 bayt kayıt atlanınca
  numara boşluğu oluşmaz.
- Kayıt kontrol özeti anlaşılmadı, belirsiz okuma, yeniden dinlenecek ve makine
  taslağı durumlarını ayrı yazar; onaylayan kişi adıyla görünür.
- Boş deşifre hücresi “—” olur; üç çıktı aynı metni üretir.

## Bulgular: tablo yoğunluğu (v2.758)

- Bulgular ayarlarında **Tablo yoğunluğu**: Rapor varsayılanı / Rahat / Sıkı.
- Yalnız Bulgular’daki konuşmacı ve deşifre tablolarını etkiler; diğer tablolar
  rapor biçimini izler.
- HTML sınıfı, DOCX hücre boşluğu ve UDF hücre/satır aralığı aynı seçimi uygular.

## Bulgular: bölüm numarası sütunu (v2.757)

- Deşifre tablosunda isteğe bağlı **BÖLÜM NO** sütunu; varsayılan kapalı.
- Açılınca satırlar 1, 2, 3… numara alır; üç çıktı aynı.
- Kapalıyken mevcut tablo genişlikleri değişmez.

## Bulgular: kişi anahtarı ve kayıt kontrol özeti (v2.756)

- Bulgular girişinde isteğe bağlı **Kişi anahtarı (A/B/C)**.
- Her kayıtta isteğe bağlı **Kayıt kontrol özeti**: bölüm/onay/bekleyen,
  anlaşılmadı/belirsiz, son kontrol ve son metin değişikliği.
- Yeni dosyada açık, eski dosyada kapalı; başlık/sıra kayıt kayıt düzenlenir.
- Okuma metni ayrı kopya değil; aynı bölümlerden türeyen okuma görünümüdür.

## Bulgular: kayıt kayıt başlık/sıra/alt başlık (v2.755)

- **Kayıt bloğu** düzenleyicisi: “Tüm kayıtlar (varsayılan)” veya tek kayıt.
  Aç/kapat, başlık ve sıra aynı satırlarda.
- **Alt başlıklı** gösterim Bulgular’da çalışır; kayıt parçaları alt numara alır.
- Kayıt özel başlığı/sırası yalnız o kaydı ezer; “varsayılana dön” üçünü
  birlikte siler. Sütunlar ortak; üç çıktı aynı.
- “Çözümlenemeyen kayıtlar” boş/okunamayan kayıtları anlatır.

## Kayıt kayıt bulgu ayarı (v2.754)

- Bulgular → Tablolar · Bölüm ayarları → **Kayıt kayıt**: seçili kaydın kayıt
  bilgisi, konuşmacı tablosu, zaman grafiği, uyarılar ve deşifre tablosu ayrı
  açılıp kapatılır.
- Diğer kayıtlar genel “Kayıt bloğu” varsayılanını kullanır; “varsayılana dön”
  özel ayarı siler. HTML/DOCX/UDF aynı; veri silinmez.
- Parça başlığı/sırası şimdilik genel ayardan gelir.

## Sınırlılıklar: içerik düzeni (v2.962)

- Giriş: sınırlılığın tanımı + aşağıda ne olduğu (tek paragraf).
- Sıra: Ölçülen sınırlılıklar → Sınırlılık açıklaması → Kapsam (kapalı) →
  Ek rapor ve itiraz.
- Yer tutucu “aşağıda yazılmıştır” cümlesi yok; ölçüm yoksa tek dürüst cümle.
- Yüzde ifadeleri “%N kadarı” biçiminde (ek uyumu).

## Sınırlılıklar: gösterim şekli (v2.961)

- Birleşik gösterimde parça başlıkları kalın; alt başlıklıda h4 ve sözcük
  tekrarı yok.
- Parçalar tek tek açılıp kapatılır; üç çıktı aynı metni üretir.

## Kayıt konuşmacı tablosu: rol/dayanak/not (v2.960)

- “Konuşmacılar (bu kayıt)” tablosunda ROL, DAYANAK ve NOT sütunları.
- Boş alan “—”; sütunlar Rapor alanlarından kapatılır.

## Süre biçimi ve çizelge açıklaması (v2.959)

- 1 sn altı süre ondalık saniye (0,4 sn); üstü dk:sn.
- Çizelge açıklaması yalnız açık etiketleri anar (S1 / ad / kişi kodu).

## Yöntem: kalın etiket ve alt başlık (v2.958)

- Birleşik gösterimde paragraf başlıkları kalın; alt başlıklı gösterimde
  parça başlıkları h4 ve sözcük tekrarı yok.
- Parçalar tek tek açılıp kapatılır; üç çıktı aynı metni üretir.

## Bulgular sade kayıt satırı (v2.957)

- Kayıt satırı: “Süre: 00:00:20 · Biçim: WAV · Bölüm: 2”.
- Süre birimi ipucu ve “Deşifre bölümü” tekrarı kaldırıldı.
- Bölüm girişindeki meta cümle çıkarıldı; deşifre/onay değişmez.

## Maddi unsurlar tablosu (v2.956)

- Maddi unsurlar tablo olarak basılır: SIRA · TÜR · MARKA / MODEL · ETİKET ·
  SERİ NO · KAPASİTE · MÜHÜR / AMBALAJ · FİZİKÎ DURUM.
- “Fizikî dosya” satırı tablonun üstünde kalır; kapasite Türkçe yazılır.
- Sütunlar Rapor alanlarından yönetilir; İLGİLİ KAYIT/İADE tutanakta.

## Cihaz etiketi: ayrı “Etiket / kod” (v2.955)

- Maddi unsurlarda “Marka / model” ve “Etiket / kod” ayrı alanlardır; kod
  kısadır (USB-01, USB-02).
- Kod raporda kalemin yanında yazar; köken ortam etiketiyle aynı olmalıdır.
- Kod boşsa rapor eskisi gibi yazılır; veri değişmez.

## Etiket eşleşmesi uyarısı (v2.954)

- Köken etiketi, tüm fizikî kalem ve cihaz etiketleri havuzunda aranır; yoksa
  Rapor → Kontrol “Ortam etiketi eşleşmiyor” der (bağ kurulmasa da).
- Köken paneli mevcut etiketleri `datalist` ile önerir.
- Uyarı engellemez, veri değişmez.

## Köken bilgisinin kaynağı ve etiket uyarısı (v2.953)

- Köken girişi bilgilerin **dosyadaki tutanağa/edinim kaydına** dayandığını
  söyler; bilirkişi beyanı olmadığını açıkça yazar.
- “(beyan)” sütunları dosyada bildirileni gösterir.
- Köken etiketi ile bağlı fizikî kalem etiketi farklıysa Rapor → Kontrol
  “Ortam etiketi iki yerde farklı” uyarısı verir; veri değişmez.

## Köken tablosu tekrarı kaldırır (v2.952)

- Bütün kayıtlarda aynı olan köken sütunları tabloda yinelenmez; ortak bilgi
  tablonun üstünde tek satırda yazar.
- Tabloda değişen sütunlar ve her zaman KAYIT sütunu kalır; veri değişmez.
- Tek kayıtta sadeleştirme yapılmaz.

## Tek terim: eşzamanlı konuşma (v2.951)

- Rapor ve ekran **“eşzamanlı konuşma”** der: yöntem, sınırlılık, bulgular
  girişi, terim tablosu, süzgeç çipi, rozet, O kısayolu.
- “üst üste konuşma” yalnız eski dosyaların tanınmasında (göç) kalır.
- Anlam aynı: sorun değil, kimin ne zaman konuştuğunu gösteren bulgu.

## Yöntem metni üç seviye (v2.950)

- **Dengeli** (varsayılan): alan boşsa rapora yedi başlık kısa paragraflarla
  yazılır (yöntem · süreç · bölümlendirme · konuşmacılar · kontrol/teslim ·
  bilimsel dayanak · teknik dayanak).
- **Ayrıntılı taslak**: aynı başlıklar, uzun anlatım (eski varsayılan metin).
- **Kısa taslak**: tek paragraf, ölçülen sayılar.
- Yazılı metin varsa değişmez; “Varsayılana dön” dengeli metni getirir.

## Maddi unsurlar: sade metin (v2.949)

- Giriş cümlesi kısa: “Aşağıda teslim alınan fizikî materyaller yer alır.”
- Kalem satırında “seri no” ve “kapasite” etiketi; kapasite Türkçe sayı
  biçiminde (“14688.00 MB” → “14.688 MB”, “1.54 GB” → “1,54 GB”).
- Tanınmayan kapasite metni aynen yazılır; değer uydurulmaz.

## Soru yoksa incelemenin dayanağı (v2.948)

- Mahkeme soru yöneltmediyse iki cümle yazılır: “soru yöneltilmemiştir” +
  “İnceleme, görevlendirme yazısında belirtilen konu ve kapsam esas alınarak
  yapılmıştır.” İkinci cümle yalnız konu/kapsam girildiyse yazılır.
- Merci türü korunur: savcılık “Cumhuriyet Başsavcılığınca”, icra “İcra
  Müdürlüğünce”, kurum “Kurumca” + “talep yazısında”.
- Bölüm varsayılan açık; soru listesi yoksa da beyan raporda kalır.

## Görevlendirme bölümü tek biçim (v2.947)

- Bölümdeki dört parçanın etiketi aynı biçimde (HTML’de kalın) yazılır; ilk
  satırdaki “Görevlendirme:” de etikettir (önce cümleye gömülüydü ve normal
  yazıyordu).
- Terim raporda türden gelir: mahkeme “Görevlendirme”, kurum “Talep”.
  Alt başlıklı gösterimde sözcük iki kez geçmez. Üç çıktı aynı metni üretir.

## Künye: son teslim tarihi ve tarihli UDF (v2.946)

- Künyede **Son teslim tarihi** ve **Teslim durumu** (“Süresinden 8 gün önce” /
  “Süresinde” / “Süresinden N gün sonra”) yazar; “8 gün erken” tek başına
  doğrulanamıyordu.
- **Rapor tarihi** künyede varsayılan açık. Sebep: UDF alt bilgi taşımıyor;
  tarih künyede kapalıyken UDF tarihsiz kalıyordu (ölçüldü: content.xml’de 0 kez).
- Kapakta da “Son teslim tarihi” parçası vardır (varsayılan kapalı). İki satır
  Rapor → Bölümler → Künye’den kapatılabilir; veri değişmez.

## Rapor özeti (v2.753 → sade dil v2.945)

- Raporun başında numarasız **RAPOR ÖZETİ**: kaç soru, kaç kayıt, toplam süre,
  kaç bölüm, bölümlerin durumu, hangi bölümde ne var.
- **Düz Türkçe (v2.945):** “bölüm”ün ne olduğu bir kez açıklanır (kaydın bir
  zaman aralığı). **Sıfır olan sayı yazılmaz** (“0 bölüm kontrol bekliyor” gibi
  ifadeler kalktı). Her durum kendi cümlesiyle anlatılır: onaylı, anlaşılmadı,
  belirsiz okuma, yeniden dinlenecek, makine çözümlemesi, henüz dinlenmemiş.
  Sayılar binlik ayırıcıyla yazılır (2.584).
- Yöntem, sınırlılık ve sonuç metinlerini **okumaz/tekrar etmez**; yeni iddia
  veya kanaat eklemez. Model kullanılmaz. Ölçülmeyen değer yazılmaz.
- Yeni dosyada açık, eski dosyada kapalı; Rapor → Bölümler’den aç/kapat.
  HTML/DOCX/UDF aynı metni üretir.

## Komut paleti, mobil alt sayfa ve sayaç (v2.752)

- **Ctrl+K** komut paleti: komutları arar, ok tuşları/Enter/Esc; kaynak
  `assets/commands.js` kaydıdır.
- Yardımcı/özet pencereleri 760 px altında **alt sayfa** olarak açılır.
- Ayarlar → Yardımcı oturumluk sayaç: istek, parça, kabul, ret, uyarı, hata.
  Metin/anahtar tutulmaz; sayfa kapanınca sıfırlanır, elle de sıfırlanabilir.

## Seçmeli kısa özet (v2.751)

- Deşifre metninin üst şeridinde **Özet** düğmesi vardır. Seçim varsa ondan,
  yoksa bölümün tamamından en çok 3 cümle seçilir.
- Model kullanılmaz; yeni cümle/kelime üretilmez. Salt okunur pencerede
  gösterilir; panoya kopyalanır. Veri değişmez.
- Terim yazım tutarlılığı deterministik **Aa** panelinde kalır.

## Uzun metin desteği (v2.750)

- 4000 karakter üstü deşifre/rapor metinleri paragraf/cümle sınırından
  parçalanır; her parça ayrı gönderilir, yanıtlar sırayla birleştirilir.
- Önizlemede parça sayısı; farkta birleştirme bilgisi görünür. Parça arası
  boşluk/yeni satır korunur. 24000 üstünde metni kısaltma uyarısı verilir.
- Soru cevabı parçalanmaz; dayanaklar çok uzunsa azaltılır.

## Uyarı incelemesi ve soru cevabı (v2.749)

- Kaynakta olmayan sayı/özel ad farkın içinde sarı işaretlenir; her uyarı ayrı
  kutudur. Hepsi işaretlenmeden “Uyarılı öneriyi uygula” açılmaz.
- Dosya → Cevaplanacak sorular bölümünde **Yerel yardımcı (dayanaklarla)**:
  soru ve bağlı dayanak bölümleri gönderilir; fark mevcut cevaba göre gösterilir.
- Kabul edene kadar cevaba yazılmaz; dayanak dışı sayı/ad tek tek onay ister.

## Rapor alanlarında yerel yardımcı (v2.748)

- Bölüm düzenleyicide İnceleme yöntemi, Teknik sınırlılıklar ve Sonuç ve kanaat
  alanlarında **Yerel yardımcı** düğmesi vardır.
- Alan metni önizlenir; Gönder demeden ağ isteği yok; kabul edene kadar alana
  yazılmaz. İstem yeni bilgi/ölçüm/iddia eklemeyi yasaklar.
- Kabul edilen metin normal düzenlemedir; HTML/DOCX/UDF aynı metni üretir.

## Llama Windows hazır adresi (v2.747)

- Ayarlar → Yardımcı hazır adreslerinde **Llama Windows · 9931** vardır.
- Windows sistem tepsisi uygulaması `llama serve` sürecini yönetir; varsayılan
  port 9931’dir. OpenAI uyumlu `/v1/models` ve `/v1/chat/completions` kullanılır.
- 8080 yalnız llama.cpp varsayılanıdır.

## Yerel yardımcı giriş yolları (v2.746)

- Metin kutusu düğmesi, kelime sağ tık/uzun bas menüsü, bölüm ⋮ menüsü ve
  Ctrl+Shift+Y aynı yardımcı penceresini açar.
- Seçim varsa yalnız seçim; yoksa kelime veya bölümün tamamı gönderilir.
  Önizleme, fark, kabul/ret ve sayı/özel ad koruması aynıdır.

## Yerel yardımcı: tek ortak pencere ve görev kaydı (v2.745)

- Yardımcı önerisi deşifre satırının içinde değil, tek ortak pencerede açılır;
  pencere her metin alanından çağrılabilir (bugün deşifre düzeltmesi bağlı).
- Akış: önizleme → **Gönder** → fark → kabul/ret. Onay olmadan ağ isteği yok;
  kabul edilene kadar hedef metin değişmez.
- Görev tanımı `assets/assistant-tasks.js`: amaç, karakter sınırı, sistem
  istemi, hedef alan ve sayı/özel ad koruması tek kaynak.
- Pencere Esc, × veya **Kapat** ile kapanır; kabul normal düzenleme olarak geri
  alınır. İkinci göz modunda öneri kapalıdır.

## Yerel yardımcı: otomatik token ve temiz günlük (v2.744)

- Varsayılan **1024 token**, zaman aşımı **30 sn**.
- Boş yanıt + `finish_reason=length` gelirse **2048**, gerekirse **4096**
  token ile otomatik yeniden deneme; başarılı sınır saklanır.
- `reasoning_content` düzeltilmiş metin sayılmaz; boş içerikte açıklayıcı hata.
- **Delil günlüğüne AI/model kaydı yazılmaz**; kabul edilen metin normal metin
  düzenlemesi olarak geçmişe/geri almaya girer.
- Genel kullanım planı: `docs/YEREL_YARDIMCI_GENEL_PLANI.md`.

## Yerel yardımcı önerisi (v2.743)

- Deşifrede metin seç → **Yerel yardımcı** → gönderilecek metni gör → **Gönder**.
- Öneri **fark** olarak gösterilir; kabul edene kadar metne yazılmaz.
- **Kabul et / Reddet**; reddet metni değiştirmez, kabul Ctrl+Z ile geri alınır.
- Kaynakta olmayan yeni sayı/özel ad varsa uyarı ve açık onay.
- Günlüğe yalnız sağlayıcı/model, karakter sayısı, kısa SHA-256 ve karar yazılır.
- Otomatik uygulama/toplu değiştirme yok; ikinci göz modunda kapalı.

## Yerel yardımcı hazır tanımlar (v2.742)

- Ollama (11434), llama.cpp (8080), LM Studio (1234) ve vLLM (8000) adresleri
  tek tıkla doldurulur.
- Bağlantı testi model listesini alır; model alanı boşsa ilk modeli otomatik
  yazar ve ayarı saklar.
- Model alanında açılır liste vardır; metin gönderilmez.

## Yerel metin yardımcısı bağlantısı (v2.741)

- **Ayarlar → Yardımcı** sekmesi: Ollama veya OpenAI uyumlu yerel sunucu
  (llama.cpp, LM Studio, vLLM) adresi, model, isteğe bağlı API anahtarı.
- Varsayılan **kapalı**; bağlantı testi yalnız model listesini okur
  (`GET /api/tags` veya `GET /v1/models`). Bu sürümde **metin gönderilmez**.
- Genel internet adresleri varsayılan reddedilir; localhost/özel ağ kullanılır.
- API anahtarı kaydedilmez; oturum belleğinde tutulur.
- CORS / Private Network Access / zaman aşımı hataları görünür.
- “Varsayılana dön” ayarı ve anahtarı temizler.

## Deşifre yazım işaretleri (v2.740)

- Yarım kalan kelime `çu-`/`çuuğ-`, durak `…`, tekrar `ben, ben` ve kendini
  düzeltme `şey, kıyafeti` için tek yazım standardı.
- Etiket menüsünde **Yazım işaretleri** grubu: **Yarım kelime (-)** ve
  **Duraksama (…)** imlece doğrudan yazar; otomatik tamamlama/tahmin yok.
- Rapor **Deşifre gösterim anahtarı** beş tablo: konuşmacı kodları, metin
  işaretleri, yazım işaretleri, gözlem işaretleri, teknik terimler.
- Metinde tanımsız `[etiket]` varsa menü uyarır; `[...]`, `[bkz. 3]` gibi
  alıntı/eksiltme parantezleri değiştirilmez.
- Eski metinler toplu dönüştürülmez; ses, ölçüm ve onay değişmez.

## Kelime menüsü: dinlet, A–B, zaman, etiket, not (v2.739)

- Deşifre listesindeki kelimeye **sağ tık** veya dokunmatikte **uzun bas**
  (500 ms) aynı menüyü açar: **Kelimeyi dinlet · A–B döngüsü · Zamanı kopyala ·
  Etiket ekle · Not ekle**.
- Menü klavyeden **Shift+F10** veya **Menü** tuşuyla da açılır; ok tuşları,
  Home/End ve **Esc** çalışır. Menü görünür alana oturur.
- **Etiket ekle** imleci kelimenin sonuna koyup mevcut hızlı etiket menüsünü
  açar. **Not ekle** mevcut çalışma defterini bölüm bağlantılı açar.
- **Zamanı kopyala** başlangıç zamanını panoya yazar; yaklaşık kelime zamanında
  “yaklaşık” bilgisi görünür.
- Metin alanında yazarken kelimeye tıklamak **imleci kaybettirmez**; oynatma
  odağı bırakır. Metin alanı odaktayken “Düzenleme · F8 oynatır, Esc çıkar”
  durumu görünür.
- Rapor metni, ölçüm, onay ve üç çıktı değişmez.

## Dinleme odağı ve F8 (v2.738)

- Oynatma başlarken metin alanının odağı otomatik bırakılır; **Boşluk metne
  yazmaz**, kaydı oynatır/durdurur.
- Metin alanında yazarken güvenli oynat/durdur için **F8** kullanılır.
- Metin alanı ipucu ve yardım “yazarken Boşluk harf ekler; dinlemek için Esc
  veya F8” der.
- Yerel metin yardımcısı planı: `docs/YEREL_METIN_YARDIMCISI_PLANI.md`.

## Alt kısayol listesi (v2.737)

- İnceleme ekranının altındaki **Klavye kısayolları** listesi yardım ekranıyla
  eşitlendi: **F, G, O, D, L, H** ve kelime kısayolları birlikte gösterilir.
- Tasarım testi, yeni bir kısayolun listeden sessizce düşmesini engeller.

## Model farkı ve metin alanı (v2.736)

- Model çıktısı ayrı düğme/pencere yerine, fark varsa **deşifre metninin
  altında otomatik açılan** tek katlanabilir blokta görünür.
- Modelde olup sizde olmayan kelimeler altın işaretli; sizde olup modelde
  olmayanlar ayrı satırda yazılır. Blok başlığına tıklayınca kapanır.
- **Metin alanı sağ alt tutamaçtan dikey büyütülebilir**; uzun metin kırpılmaz.
- Ham çıktı değiştirilmez; rapora onaylanan metin girer.

## Yardım: tüm kısayollar (v2.735)

- Klavye kısayolları listesi tamamlandı: **F** otomatik bölüm geçişi,
  **G** canlı kelime vurgusu, **O** üst üste işaretle, **D** liste yoğunluğu,
  **L** dinleme modu, **Alt+←/→** kelime gezinmesi, **Alt+Enter** kelimeyi
  dinlet.
- **Hızlı çalışma ritmi** bölümünde kelime doğrulama tekniği; **Durum çipleri
  ve model çıktısı** bölümünde çiplerin anlamı yazılı.

## Durum ve model çıktısı sadeleşti (v2.734)

- **“Ses: hazır” çipi yalnız ses yoksa uyarı olarak görünür**; her bölümde
  tekrarlanmaz. Durum satırı **Bölüm durumu** adını taşır.
- **“Model çıktısı farklı”** çipi bilgi verir, tıklanmaz. Ham çıktı metin
  kutusunun sağ üstündeki tek **Model çıktısı** düğmesiyle açılır.
- Model çıktısı kutusu dar panelde kırpılmaz; **Kapat ×**, **Esc** veya dışarı
  tıklama ile kapanır. Ham çıktı değiştirilmez; rapora onaylanan metin girer.

## Dinleme modu (v2.733)

- **Dinle** düğmesi veya **L** tuşu sağdaki bölüm düzenleme panelini katlar;
  deşifre listesi genişler.
- Dinlerken aynı metin aynı anda iki yerde görünmez; düzenlemek için aynı
  düğme (**Düzenle**) veya **L** ile panel geri açılır.
- Seçim bu tarayıcıda hatırlanır; dosya verisine/rapora yazılmaz.
- Kelime vurgusu, tıklama, Akış/Dizin yoğunluğu, onay ve rapor değişmez.

## Deşifre listesi yoğunluğu ve canlı satır takibi (v2.732)

- Liste iki yoğunlukta: **Akış** (tam metin, varsayılan) ve **Dizin** (tek
  satır, taşarsa `…`). Seçim araç çubuğundaki ≡ düğmesi veya D tuşuyla yapılır ve bu tarayıcıda hatırlanır.
- Çalınan satır seçiliyse liste onu görünür tutar; listeyi elle kaydırdıysanız
  takip 5 saniye beklemede kalır.
- Kelime vurgusu, tıklama, onay, ölçüm ve rapor değişmez.

## Deşifre listesinde kelime vurgusu (v2.731)

- Liste metni kelimelere ayrılır; **her kelime tıklanabilir**. Tek tık
  kelimenin başına konumlanır, çift tık kelimeyi kısa bir pencereyle dinletir,
  Alt+tık kelime aralığını A–B döngüsüne alır.
- Çalarken okunan kelime **listede** altın arka planla vurgulanır; geçmiş
  kelimeler soluklaşır. Vurgu sağdaki düzenleme panelinde tekrarlanmaz.
- Klavyeden **Alt+←/→** önceki/sonraki kelime, **Alt+Enter** geçerli kelimeyi
  dinletir.
- Model kelime zamanı vermediyse vurgu bölüm içi **oransal ve yaklaşık**tır;
  ipucunda “≈” ile belli edilir. Rapora kelime zamanı yazılmaz.
- Model çıktısı farklıysa satırdaki **M** rozeti sağ paneldeki ham çıktıyı açar;
  metin birleştirilmez.

## Spektrogram üstünde dalga (v2.730)

- Spektrogram + dalga birlikte açıkken dalga çizgileri yarı saydamdır.
- Spektrogram renkleri dalganın arkasından daha rahat görünür; dalga okunur
  kalır. Dalga tek başına açıkken görünüm değişmez.

## Yumuşak imleç takibi (v2.729)

- Zoom yapılmış eksende çalarken görünüm sıçramadan imleci izler; imleç
  görünür alanın %65’inde tutulur.
- Dalga ~30 fps, spektrogram ~10 fps yenilenir; doğal bir kayma oluşur.
- **H** ile açılır/kapanır; duraklatınca kaydırma durur.
- Spektrogram görünür aralığın 2,5 katı için bir kez hesaplanır; kayma
  sırasında FFT çalışmaz, önbellekten dilim çizilir.

## Dinleme alanı: panel genişlikleri + imleç takibi + sade araç çubuğu (v2.728)

- Sol kayıt listesi (180–420 px) ve sağ bölüm paneli (260–520 px) tutamaçla
  genişletilip daraltılır; çift tık varsayılana döner, tercih hatırlanır.
- Zoom yapılmış eksende çalarken zaman ekseni oynatma imlecini izler;
  **H** ile açılıp kapatılır. Duraklatınca kaydırma durur.
- Filtre çipleri yalnız **ikon + sayı** gösterir; aktif çip dolu renkte.
- **Kapsam** düğmesi boşluk varsa altın, yoksa yeşil renkte.
- İlerleme çubuğu tek yerde; “Kontrol” kelimesi tekrarlanmaz. Bölüm
  panelindeki seçici **Bölüm kararı** olarak adlandırıldı.
- Klavye modu ve öncelik/paragraf/terim araçları “⋯” menüsünden çıkarıldı,
  doğrudan görünür.

## Dinleme alanı: sürüklenebilir zaman ekseni + tuval hizası (v2.727)

- Zaman ekseni yüksekliği oynatıcı ile transkript arasındaki **tutamaçla**
  84–360 px arası ayarlanır; çift tık normal boyut, tercih hatırlanır.
- Spektrogram açıkken konuşmacı şeridi veya dalga kapatılıp açılınca yazı ve
  çizgilerin yatayda şişmesi giderildi; tüm katmanlar aynı çizim genişliğinde.
- “Büyüt” düğmesi kaldırıldı; yerine serbest sürükleme geldi.

## Spektrogram netleşti + sınır senkronu + zaman ekseni büyütme (v2.726)

- Spektrogram **viridis** renk ölçeğini kullanır (koyu mor → teal → sarı);
  algısal olarak eşit adımlı ve renk körlüğünde okunur.
- Renk ölçeği çubuğu ve **göreli dB** aralığı görünür. Renkler **dBFS
  değildir**; kayda göre görelidir. Görüntüleme aralığı 70 dB'dir.
- Spektrogramda **mavi** çizgi aktif bölümün sınırı, **sarı** çizgiler diğer
  bölümlerin sınırlarıdır.
- A–B seçilince ana dalgada ve spektrogramda **saydam altın bant** oluşur.
- Mouse ile sınır sürükleme ve Sınır panelindeki −/+ değişiklikleri bölüm
  listesi, sınır paneli, ana dalga ve spektrogramda **eş zamanlı** güncellenir.
- **Büyüt / Küçült** zaman ekseni yüksekliğini değiştirir; tercih hatırlanır.
  Transkript listesi büyütme sırasında kısalır.

## Bölüm düzenleme sadeleşti (v2.725)

- Bölüm düzenlemedeki ayrı **“Zaman / dalga”** paneli ve manuel
  Başlangıç/Süre/Bitiş girişleri kaldırıldı. Bu değerler bölüm listesinde ve
  ana zaman ekseninde görünür.
- Ana eksendeki **Sınır** düğmesi tek panel açar: milisaniyeli başlangıç/bitiş,
  **0,01 / 0,05 / 0,1 sn** hassas kaydırma ve **A–B döngüsü**.
- Dalga, spektrogram, zoom, bölme ve sınır tutamaçları ana eksende kalır.
- Bölüm düzenleme tek sütun; metin alanı genişler.

## Yavaş dinleme + iki konuşmacı arasında dönme (v2.724)

- Oynatma hızı **0,1× · 0,15× · 0,2×** değerlerine kadar iner; 1× varsayılan.
- Oynatıcıda **↺ 2 sn**: son 2 saniyeyi geri sarıp tekrar çalar (**R**).
- **⇄↑ / ⇄↓**: öteki konuşmacının en yakın sözüne gider (**Shift+↑ / Shift+↓**);
  atanmamış bölümler atlanır, kimlik yoksa ad karşılaştırılır.
- **Shift+← / Shift+→** 1 saniye, **← / →** 5 saniye sarar.
- Hız yalnız dinlemeyi değiştirir; kayıt, deşifre, onay, ölçüm ve rapor değişmez.

## Zoom sonrası bölüme gitme + sınır tutamaçları (v2.723)

- Yakınlaştırılmış eksende bölüme/boşluğa tıklayınca görünüm o ana kayar;
  oynatma imleci görünmeyen noktada kalmaz.
- Başlangıç/bitiş tutamacı geniş çubuk; yakalama alanı 14 px. Üzerine gelince
  imleç değişir ve zaman etiketi “Başlangıç/Bitiş” yazar.

## Erken teslim UYAP tarihine göre + varsayılana dön (v2.722)

- Erken teslim önce **UYAP alındısındaki gönderim tarihi**, yoksa **rapor tarihi**
  ile hesaplanır; künyede kısa “Erken teslim” satırı yazılır.
- Kapak ve Künye bölüm ayarlarında **“↺ Varsayılana dön”**; açık/kapalı seçimi
  varsayılana döner, başlık ve sıra korunur.
- Dosya sayfası sırası: Künye → Taraflar → Görev → Kapsam → Sorular → Bilirkişi
  → Ekip → Kişiler → Fizikî dosya → Arşiv.

## Rapor kapak/künye varsayılanları + erken teslim (v2.721)

- Kapak varsayılanı: rapor başlığı, ilgi, görevlendirme/inceleme/rapor tarihi,
  rapor no, bilirkişi adı ve sicil açık; diğerleri kapalı.
- Künye varsayılanı: mahkeme/merci, dosya no, konu, dava tarihi, taraflar/vekiller,
  görevlendirme tarihi, verilen süre ve **erken teslim** açık; diğerleri kapalı.
- Erken teslim = son teslim − rapor tarihi. Satır “Erken teslim (rapor tarihine
  göre)” etiketiyle yazılır; tarih yoksa satır yok, değer uydurulmaz.
- Yardım paragraflarındaki 72 karakter sınırı kaldırıldı.

## Yardım sayfası: içindekiler + arama + çizimler (v2.720)

- Yardım iki panelli: solda h3 başlıklarından üretilen içindekiler, sağda içerik.
- Arama kutusu eşleşen bölümleri süzer; “N bölüm” sayısı canlı yazılır.
- Üç erişilebilir SVG çizim: inceleme üç sütunu, zaman ekseni katmanları, rapor akışı.
- Pencere 1080 px; dar ekranda içindekiler gizlenir, arama kalır. Kaydırma
  `scrollIntoView` olmadan mutlak hesaplanır.

## Bilgi mimarisi: Sorular → Dosya (v2.719)

- Mahkemenin cevaplanacak soruları **Dosya → 10 · Cevaplanacak sorular** bölümünde
  yazılır; cevaplar raporda verilir.
- İnceleme'de “Sorular” sekmesi ve “Yöntem ve değerlendirme” alt sekmesi yoktur;
  İnceleme tek çalışma alanıdır (mobilde “Odak”).
- Yöntem, sınırlılık ve sonuç metinleri yalnız Rapor görünümünde düzenlenir.
- Eski `#/inceleme/sorular` ve `#/questions` bağlantıları `#/dosya/sorular`a gider.

## Kapsam ↔ kontrol ayrımı ve boşluk beyanı (v2.718)

- Araç çubuğunda **“Kontrol %X”** = var olan bölümlerin dinlenip onaylanma oranı;
  **“Kapsam %X · N boşluk”** = kaydın bölüm içinde kalan süresi. Kapsam %100
  olmak zorunda değildir (boşluk sessizlik olabilir).
- Kapsam panelinde **“Boşlukları dinledim — konuşma yok”** beyanı. İşaretlenirse
  rapor “dinlenmiş, konuşma bulunmadı” der; işaretlenmezse “ayrıca
  değerlendirilmelidir” der. Beyan otomatik değil; boşluklar değişince geçersiz;
  geri alınabilir.

## Üst üste konuşma: sınır sürükle + menüden çoğalt (v2.717)

- Ana dalgada aktif bölümün başlangıç/bitiş tutamacı fareyle sürüklenir; sınır ve
  süre anında güncellenir. Uzakta tıklama yalnız konuma gider.
- Bölüm zaman satırındaki fazladan düğmeler kaldırıldı.
- Satırın “⋮” menüsünde “Çoğalt (üst üste)”: aynı aralıkta boş metinli,
  “Kontrol bekliyor” kopya; geri alınabilir.

## Üst üste konuşma hazırlığı (v2.716)

- Ana dalgada fare imlecinin zamanı küçük etikette görünür; tıklama yine yalnız
  konuma gider. (v2.716'daki tek tık sınır düğmeleri v2.717'de kaldırıldı;
  yerine ana dalgada sürükleme geldi.)

## Konuşmacı süzgeci ve okunur filtreler (v2.715)

- Bölüm satırındaki renkli konuşmacı adı tıklanabilir: yalnız o konuşmacının
  bölümleri listelenir; tekrar tıkla veya “Konuşmacı: … ×” çipiyle kalkar.
- Filtre çiplerinde ikon + kısa ad + sayı ve `aria-pressed`; 900 px üstünde ad
  görünür, ≤900 px'te yer için yalnız ikon + sayı (kontrast güçlü).
- Süzgeç açıkken araç çubuğunun altında **kalıcı şerit**: hangi süzgeç,
  kaç/toplam bölüm ve **Tümünü göster** düğmesi. Konuşmacı çipi n/total + ×
  taşır (v2.820).
- “⋯” araç menüsündeki hız tekrarı kaldırıldı; hız yalnız oynatıcıda.
- Yardım penceresi: sabit başlık + tek kaydırılan gövde, 820 px genişlik.

## Konuşmacı renkleri erişilebilir + yardım tekrarı (v2.714)

- Konuşmacı noktası ve zaman şeridi `SPEAKER_UI_COLORS` ile üç temada
  `surface`/`surface-2` üzerinde en az 3:1 (en düşük 3.54:1). S3/S6 açık ve
  sepya temada artık görünür. Rapor PNG grafiği sabit paletini korur.
- Zaman şeridi çubukları tam opak çizilir.
- Sepya `--ink-3` koyulaştı; en koyu zeminde AA (5.00:1).
- Yardım “Hızlı çalışma ritmi” bölümündeki yinelenen paragraf kaldırıldı.
- Test kapıları: token kontrast matrisi + konuşmacı ≥3:1; yinelenen uzun cümle.

## Konuşmacı renkleri ve görünür kapsam (v2.713)

- Bölüm rozeti “S1 · Kiracı” + konuşmacı şeridiyle aynı renk noktası; lejant
  renkleri aynı.
- Kapsam düğmesi araç çubuğunda görünür; boşluk listesi ve ekleme araçları.
- Otomatik geçişte seçili+çalınan satır mavi çerçeve + altın zemin.
- Rapor boşluğu “bölümlenmemiş aralık” olarak yazar; sessizlik demek değildir.

## Seçili/çalınan bölüm ve kapsam boşluğu (v2.712)

- Mavi çerçeve seçili bölüm; altın sol çizgi/altın zemin çalınan bölüm.
  İkisi farklı satır olabilir; renk anahtarı liste altında.
- Kapsam paneli: boşluk için Dinle/Git/Bölüm ekle; uygun komşuya
  “Öncekine/Sonrakine ekle”. Metin/onay/ölçüm değişmez; otomatik bölünmez.
- Arayüzde “segment” yerine “bölüm” denir.

## Bölüm seçme ve zaman şeridi (v2.711)

- Konuşmacı değişikliği satır rozeti, konuşmacı şeridi ve lejantta anında.
- Satıra tıkla → oynatıcı bölüm başına; ▶ oradan oynar; ↑/↓ aynı.
- Dalga altında numaralı bölüm şeridi; tıkla → bölüme. Üst üste konuşma
  kırmızı çerçeve.
- Oynatıcıda HIZ seçicisi 0,1×–2×; hız kaydı değiştirmez.
- Boşluk her yerde oynat/durdur; zoom/katman düğmeleri odağı bırakır.

## Bölme ve sınır düzenleme (v2.710)

- Oynatıcıda “✂ Böl”: imleçteki bölümü böler; S tuşu ve menü aynı yol.
  B = A–B döngü bitişi; K döngü aç/kapa.
- “Sınır” düğmesi ana eksende hassas sınır ve A–B panelini açar.
- Spek açıkken konuşmacı şeridi açık zeminde kalır.
- Dar ekranda deşifre listesi en çok 60vh, kendi içinde kayar.

## Zaman ekseni kullanımı (v2.709)

- Yakınlaştırma: 1×/2×/4×…; “↔” kaydırma modu, Shift+sürükle, yatay tekerlek.
  Ctrl/Cmd+tekerlek imlecin olduğu yerde yakınlaştırır. “1×” tüm kayıt.
- Dalga/şeride tıklama yalnız konuma gider, oynatmaz. Oynat/durdur: ▶ veya Boşluk.
- Deşifre satırı: üstte numara·zaman·rozetler, altta tam genişlik metin; dar
  ekranda rozetler alt satırda. Metnin sol kenarı sabit.
- Spektrogram açıklaması panelde: yatay zaman, dikey frekans (20 Hz–4 kHz);
  4k tiz, 1k konuşma, 20 bas; parlak = o frekansta ses var.
- Dalga, spek ve konuşmacı şeridi aynı tuval genişliğinde ve yuvarlamada.

## Uzun kayıt belleği, katman yakınlaştırma, video monitörü (v2.708)

- Çözümlenmiş uzun kayıt açılırken spektrogram otomatik hesaplanmaz; dalga,
  kanal dalgası ve spek tek 8 kHz çözümlemeyi paylaşır (30 dk stereo ~1,5 GB).
- Uzun kayıtta seviye ölçümü 16 kHz, perde/tutarlılık/sessizlik 8 kHz; panelde
  örnekleme oranı yazılır. Kısa kayıtta ölçüm dosyanın kendi hızındadır.
- Dalga ve spektrogram aynı alanda üst üste (spek arka plan, dalga ince çizgi);
  konuşmacı şeridi aynı panelde. Zaman ekseni 1×/2×/4×… yakınlaştırılır;
  dalga/spek/şerit/cetvel ve tıklama aynı pencereyi kullanır.
- Spektrogramda 4k/1k/20 Hz etiketleri ve oynatma imleci.
- Video monitörü oyuncunun sağında, büyük ve akışta; dalgayı örtmez. Sürükle,
  köşeden boyutlandır, “Sabitle”; konum hatırlanır. “Kare al” çalışır.
- İçe aktarmada tam dosya çözülmez: başlık 1 MB, kısa örnek 512 KB, süre
  `<audio>` metadata’dan okunur.

## İnceleme çalışma masası düzeltmeleri (v2.707)

- Oynatıcı tek satır: 48 px yuvarlak oynat, ikon takip düğmeleri, aynı satırda
  dinleme yardımcısı; katman düğmeleri ayrı satırda.
- Dalganın üstünde saniye cetveli; dalga, konuşmacı şeridi ve video monitörü
  aynı 0…süre ekseninde. Tıklama/sürükleme aynı ana gider.
- Bölüm satırında rozet sütunu sabit; metnin sol kenarı bölüm değişince kaymaz.
- Sağ panelde durum etiketi değişince alanlar zıplamaz; odak ve kaydırma korunur.
- 30–60 dakikalık sıkıştırılmış kayıtta dalga çizilir; çözümleme belleği düşük,
  iptal edilebilir ve pencere aralarında arayüz yanıt verir.
- Video monitörü “Taşı” ile serbest kalır; sürüklenir, köşeden boyutlanır,
  konumu hatırlanır. “Kare al” Görsel bağlam listesine ekler.
- Sol listede dosya kartları ile toplu çözümleme çakışmaz; durum etiketi kısaltılmaz.
- Deşifre araç çubuğu tek satır + “⋯” menüsü (hız, klavye modu, paragraf,
  terimler, kapsam). Filtre/ilerleme/hızlı onay görünür kalır.

## İnceleme 3 sütun ve video katmanı (v2.706)

- Solda kayıtlar, ortada oyuncu + deşifre listesi, sağda seçili bölümün düzenleyicisi.
- Aktif bölüm satır içinde açılmaz; metin/zaman/kontrol/konuşmacı sağda tam genişlikte.
- Video ayrı oynatıcı değildir; sesle aynı zaman ekseninde sabit kare monitörüdür.
- Video katmanı kapatılabilir; kare alma Görsel bağlam listesine ekler.
- Görüntü içeriği incelenmez; yalnız bağlam ve kare delili içindir.

## Yardım ve erişilebilirlik (v2.704)

- Yardım; Inspector (I), Esc, klavye modları ve zaman katmanlarını anlatır.
- Inspector/takip düğmeleri `aria-keyshortcuts` bildirir; spek `role="img"`.
- Denetim kaydı ve gerçek cihaz listesi: `docs/ERISILEBILIRLIK.md`.

## Mobil mini oynatıcı (v2.703)

- Dar ekranda sabit çubukta **geçen/toplam süre** ve **ince ilerleme** görünür.
- Çubuk sarar; kontrol seçici ve düğmeler sıkışmaz.
- Konuşmacı şeridi ekran okuyucuya zaman metni bildirir; hareket azaltmada geçiş kapalı.

## Klavye modları (v2.702)

- **Serbest** (varsayılan, mevcut davranış), **Oku**, **Düzenle**, **Zaman**, **İncele**.
- **Oku** karar/bozma tuşlarını kapatır; **Düzenle** metne odaklanır; **Zaman** A/B/bölme/birleştirme; **İncele** 1–4 + Enter.
- Seçim oturumluktur; dosyaya yazılmaz.

## Aktif satırda kompakt zaman (v2.701)

- **Başlangıç / Süre / Bitiş** aktif satırda her zaman görünür; teknik panel kapalıyken de.
- **Hassas sınır** ve dalga/spektrogram “Zaman / dalga” altında kalır.
- **Otomatik geçiş** açıkken araç çubuğu soluklaşır; canlı kelime vurgusu tek başına soluklaştırmaz.

## Tek zaman ekseni katmanları (v2.700)

- **Dalga · Spek · Konuşmacı** aynı zaman ekseninde alt alta; her katman ayrı aç/kapat.
- **Spektrogram varsayılan kapalı**; açılınca talep üzerine hesaplanır, aynı eksende dalganın altında çizilir.
- **Ölçümler’de ikinci spektrogram yok**; yalnız seviye ve ölçüm panelleri kalır.
- **Dalga masaüstünde de görünür**; katman düğmesiyle kapatılabilir.

## Inspector çekmecesi (v2.699)

- **Konuşmacılar, Ölçümler, Görsel bağlam ve Kayıt bilgileri** üst sekmelerden çıktı; sağdan açılan çekmecede.
- **Varsayılan kapalı**; “Inspector” düğmesi veya **I** açar, **Esc** kapatır.
- **Metin daralmaz**; çekmece sağın üzerine biner. Tab çekmecede döner; odak kapanınca düğmeye döner.
- **Dar ekranda alt sayfa**; son panel hatırlanır. Rapor ve onay verisi değişmez.

## Deşifre ekranı: tek metin yüzeyi (v2.698)

- **Sağdaki kalıcı düzenleme paneli kaldırıldı**; metin tam genişlikte.
- **Aktif satır yerinde açılır**; diğer satırlar ince dizin kalır. Aynı metin iki kez görünmez.
- **Zaman / dalga** düğmesi dalga, spektrogram ve hassas sınırı açar; varsayılan kapalı.
- **Canlı kelime vurgusu varsayılan açık**; metinde kelimeye tıkla → o ana git.
- **Odak modu** yalnız aktif satırı gösterir; satır içi editör kaybolmaz.
- **Dar ekranda** metin üst şeridi sarar; “Zaman / dalga” ekran dışına taşmaz.
- Rapor, kanıt, deşifre metni ve onay verisi değişmez; yalnız çalışma yüzeyi sadeleşir.

## Fizikî dosya kapatma, tarih ve iki USB (v2.697)

- **Zarf açma/kapatma:** Kapatıldığı tarih/saat, kapatan, tanık, yeni mühür ve kapatma notu kaydedilir.
- **Tarih gösterimi:** Tam ISO veya `10.11.2026` biçimi `Invalid Date` üretmez; tarih alanı ve rapor aynı günü gösterir.
- **İki USB:** Aynı marka/model ve boş seri taşıyan paketler farklı dosya içeriyorsa ayrı dijital ortam kalır; aynı paket yeniden yüklenince çoğalmaz.
- **Kontrol uyarısı:** İki fizikî kalem aynı dijital ortama bağlıysa Dosya → Fizikî dosya panelinde uyarı çıkar.
- **Mükerrer bildirimi:** Paket içinde atlanan dosya için boşuna göster/birleştir düğmesi çıkmaz; ayrıntı Rapor → Mükerrer dosya tespiti bölümündedir.

## Kapak ve künye ortak alanlar (v2.673)

- Kapak ve künye aynı bilgi alanlarını taşır: merci, dosya/rapor no, konu, tarih, taraflar/vekiller, görevlendirme tarihi ve süresi, inceleme/rapor tarihi, bilirkişi adı/unvanı/sicil/uzmanlık alanı.
- Her alan iki bölümde de tek tek açılıp kapatılır; sırası değiştirilebilir.
- Başlık ve içerik hizası ayrı ayrı sola/ortaya/sağa yaslanabilir.

## Görsel bağlam (v2.671)

- **Deliller → Delil görselleri** panelinde tüm delil resimleri ve video kareleri tek listede; **İlgili kayıt** seçilir.
- İnceleme → kayıt kartında **Görsel bağlam** sekmesi yalnız o kayda bağlı görselleri gösterir.
- **Kayıt videosu varsa** “Kare al” o andaki kareyi alır. Sekme iki sütunludur (solda sahne, sağda kaydırılabilir kare listesi).
- Her görselde kaynak dosya, zaman/sayfa, yöntem ve **SHA-256**; **Rapora ekle** varsayılan kapalı.
- Raporda isteğe bağlı **Kayıt ortamına ilişkin görsel bağlam** bölümü; kayıt bazında gösterim; mevcut “bölümü belge ekine taşı” ile **EK-N**.
- **Görsel boyutu:** çok küçük dörtlü / küçük üçlü / orta ikili / büyük tek / tam sayfa; en-boy oranı korunur, kırpma yok.
- **Gösterilecek bilgiler:** açıklama, kaynak, zaman/sayfa, yöntem, SHA-256 ve maskeleme notu tek tek açılıp kapatılır.
- Görüntü içeriği incelenmez; kişi, nesne, olay, kimlik veya montaj değerlendirmesi yapılmaz. Ses kaydı UDF/DOCX içine gömülmez.

## Kısa taslak (v2.667)

- Yöntem/sınırlılık/sonuç alanlarında “Ayrıntılı taslak” + “Kısa taslak”.
- Kısa taslak tek paragraf; ölçülmeyen değer yok.
- Kontrol edilmemiş bölüm varsa “rapor teslim edilmez”.

## Hukuki atıf denetimi (v2.666)

- Disiplin: 6754 m.13 + Yönetmelik m.48/62.
- E-imza: HMK m.445/2 + Yönetmelik m.85/13.
- Yasaklama m.14/6 (Yönetmelik m.62/4) ayrımı.

## Dizin ağacı kâğıt düzeni (v2.665)

- Kökte dosya sayısı/boyut, altında tür özeti.
- [R]/[V]/[S]/[D] tür etiketi, sağa yaslı değer sütunu.
- Oluşturulma/değiştirilme tarihi ayrı aç/kapat.

## Dizin ağacı ayrıntıları (v2.664)

- Kökte ortam özeti, klasörlerde dosya sayısı.
- Dosya boyutu, dosya sayısı, açıklama satırı, ses süresi ayrı aç/kapat.
- SHA-256/kanal/örnekleme/tarih ağaca eklenmez (envanter tablosunda).

## Konuşmacı grafiği DOCX sayfa sınırı (v2.663)

- Grafik metin alanına orantılı küçültülür; sayfa dışına taşmaz.
- Çerçeveli tek hücreli tabloda, başlık/not boşluklarıyla.
- HTML ve UDF değişmez.

## Süre birimi + kontrol edilmemiş bölüm kilidi (v2.662)

- Toplam süre “16 dakika 27 saniye”; tabloda SÜRE (sa:dk:sn).
- Kontrol edilmemiş bölüm varsa UDF/DOCX ve teslim kapalı.
- Yöntem “kontrol edilmemiş bölümler işaretlenmiştir” demez; gerçek durumu yazar.

## Üst üste konuşma ile sınır hatası ayrıldı (v2.661)

- Farklı konuşmacıların bilinçli çakışması sınır hatası sayılmaz.
- Aynı konuşmacının çakışması ve aynı aralığın yinelenmesi kontrol gerektirir.
- Listede ⇄ (bilinçli) / ⚠ (gerçek sorun); zaman filtresi yalnız gerçek sorunları sayar.
- Hızlı onay bilinçli üst üste konuşmayı engellemez.

## Rapor metinleri veriden üretilir (v2.660)

- Yöntem baştan sona iş akışı; kayıt/bölüm sayısı, toplam süre ve toplam boyut.
- Mükerrer kayıt paragrafı yalnız mükerrer varsa ve sayıyla.
- Sınırlılıklarda bölüm aralığı çakışması, bölüm tekrarı ve üst üste konuşma ayrı satır.
- Gerekçeli sonuç tek akışta; değerlendirilmeyenler açık.
- Hukuki dayanaklar dört parça (aç/kapat, düzenle).
- Bulgularda “Kapsam dışı dosyalar” ve “Çözümlenemeyen kayıtlar” ayrı; parça sırası rapora yansır.
- Envanterde dosya tarihleri sütunu (varsayılan kapalı).

## Okuma metni ayarları bölümünde (v2.659)
- **Alanlar:** okuma ayarı yok; yalnız sütun/teknik/künye.
- **Bölüm düzenleyici:** Düzen seçimi + başlık alanları.
- **Bloklar:** Giriş, Okuma blokları, kod, etiket, zaman, sayı, durum; aç/kapat + ↑↓.

## Rapor ayarları sadeleşti; sütun sırası (v2.658)
- **Kaldırıldı:** “Rapora giren içerik” ara katmanı.
- **Taşındı:** okuma metni (Alanlar + bölüm düzenleyici), gömülü metadata, konuşmacı yöntem notu.
- **Sütun sırası:** ← → ile sola/sağa; üç çıktıya uygulanır.

## Okuma metni kompakt (v2.657)
- **Varsayılan:** başlık ve metin aynı satır (“S1 · Kiracı  Merhaba…”).
- **Düzen:** aynı satır veya alt alta.
- **Alanlar:** konuşmacı kodu, etiket, zaman aralığı ayrı aç/kapat.
- **Üç çıktı:** HTML/DOCX/UDF aynı.

## Kişisel nitelik sütunları varsayılan kapalı (v2.656)
- **Kapalı:** CİNSİYET · YAŞ ARALIĞI · ÖLÇÜLEN PERDE.
- **Veri:** silinmez; “Rapor alanları”ndan açılır.
- **Göç:** eski dosyada bir kez kapatılır; kullanıcı açarsa korunur.
- **Sade dil:** sınırlılık, metadata, SHA-256, okuma metni, envanter tanımları.

## Raporda uygulama dili temizliği (v2.655)
- **Kaldırıldı:** “yalnız GÖZLEM sütunu açıkken”, “Gözlem işaretle → …”.
- **Yerine:** okurun gördüğü, kâğıt çıktıya uygun açıklama.
- **Arayüz:** ipuçları korunur; rapor için ayrı `reportHint`.

## Sade dil: teknik terimler ve usul notu (v2.654)
- **Terimler:** deşifre, zaman kodu, konuşmacı etiketi, üst üste, mükerrer, SHA-256, metadata, dBFS, RMS, kanal, örnekleme, artefakt.
- **Usul notu:** ek/teknik rapor talebi ve itirazın hangi tespite yönelik olduğu.
- **Üç çıktı:** aynı metin.

## Yöntem uçtan uca, sade dille (v2.653)
- **Yöntem:** 7 paragraf; dinleme, bölümlendirme, konuşmacı, üst üste, mükerrer, kontrol/teslim.
- **Sonuç:** süreç adımlarına açık atıf.
- **Sınır:** kimlik/kişisel nitelik tespiti yapılmadığı yazılır.

## Yöntem dili (v2.652)
- **Terim:** “otomatik çözümleme” yerine “ön taslak” ve “çözümleme”.
- **Mükerrer:** yöntemde anılmaz; envanter/mükerrer tablosunda kalır.
- **Metin:** üç çıktı aynı dili kullanır.

## Künye sırası ve büyük harf (v2.651)
- **Sıra:** bölüm ayarlarındaki ↑/↓ üç çıktıya yansır.
- **Varsayılan:** merci → dosya no → rapor no → konu → tarih → taraflar → görevlendirme/süre → inceleme/rapor tarihi.
- **Başlık:** künye alanları büyük harf.

## Sütun genişliği elle ayarlanabilir (v2.650)
- **Yer:** Rapor ayarları → Sütunlar → Sütun başlıkları.
- **Değer:** 1–90 arası yüzde; boş = otomatik.
- **Sıfırla:** tablo bazında otomatiğe döner.
- **Üç çıktı:** HTML/DOCX/UDF aynı oranı kullanır.

## Yöntem üç alt parça (v2.649)
- **Parçalar:** İnceleme yöntemi · Bilimsel dayanak · Teknik dayanak.
- **Esneklik:** her parça ayrı aç/kapat ve sıralanabilir.
- **Özel metin:** başlık yoksa tüm paragraflar yöntem parçasında kalır.

## İkinci kapak görünümü (v2.648)
- **Seçim:** klasik (ortalanmış) veya künye görünümü (tablo).
- **İçerik:** aynı kapak alanları; yalnız görünüm değişir.
- **Üç çıktı:** HTML/DOCX/UDF aynı görünümü kullanır.

## Deşifre sütun dengesi (v2.647)
- **Zaman:** içerik kadar dar; başlık “ZAMAN”.
- **ETİKET:** daha geniş pay (speakerLabel 12).
- **Metin:** 39; üç çıktı aynı modeli kullanır.

## Üst/alt yazı köşeleri özelleştirilebilir (v2.646)
- **Köşeler:** sol üst, sağ üst, sol alt.
- **Seçenekler:** otomatik, kapalı, serbest metin, başlık, mahkeme/kurum, dosya no, rapor no, tarih.
- **Sabit:** sağ alt her zaman gerçek sayfa numarası.
- **Üç çıktı:** ekran/yazdırma, DOCX ve UDF aynı köşe metnini kullanır.

## Sabit önizleme çubuğu ve belge araçları (v2.645)
- **Önizleme çubuğu:** sayfayla kaymaz; üstte sabit.
- **Belge araçları:** kayan iskelette kırpılmaz; görünür alana konumlanır.
- **İskelet:** geniş ekranda sabit; telefonda “Bölümler” düğmesi.

## Sabit önizleme çubuğu ve belge araçları (v2.645)
- **Önizleme çubuğu:** sayfayla kaymaz; üstte sabit.
- **Belge araçları:** kayan iskelette kırpılmaz; görünür alana konumlanır.
- **İskelet:** geniş ekranda sabit; telefonda “Bölümler” düğmesi.

## Resmî yazışma dili ve paragraf düzeni (v2.644)
- **Dil:** varsayılan/taslak metinler edilgen (“dinlenmiştir”, “oluşturulmuştur”).
- **Düzen:** iki yana yaslı + 1,25 cm ilk satır girintisi.
- **Üç çıktı:** HTML/yazdırma, DOCX ve UDF aynı düzeni izler (UDF’te yaslama).

## İmza yöntemi: ıslak / e-imza (v2.643)
- **Seçim:** Belirtilmedi · Islak imza · E-imza (elektronik).
- **E-imza:** imza bloğuna “e-imza ile imzalanmıştır” bilgisi eklenir.
- **Aç/kapat:** satır bölüm ayarlarından ayrıca kapatılabilir; seçim yoksa basılmaz.

## İmza yöntemi: ıslak / e-imza (v2.643)
- **Seçim:** Belirtilmedi · Islak imza · E-imza (elektronik).
- **E-imza:** imza bloğuna “e-imza ile imzalanmıştır” bilgisi eklenir.
- **Aç/kapat:** satır bölüm ayarlarından ayrıca kapatılabilir; seçim yoksa basılmaz.

## Kapak/künye tarih ve süre; kurum adı büyük harf (v2.642)
- **Kapak:** GÖREVLENDİRME TARİHİ · VERİLEN SÜRE (aç/kapat).
- **Künye:** Görevlendirme tarihi · Verilen süre · Rapor tarihi (aç/kapat).
- **Kurum:** kurum adı Türkçe büyük harf; mahkeme adı girdiğiniz gibi.

## İmza alanları tek tek açılıp kapatılabilir (v2.641)
- **Alanlar:** Bilirkişi adı · Unvan · Sicil no · Uzmanlık alanı · Tarafsızlık beyanı · İmza satırı.
- **Yer:** Rapor → İmza ve alt bilgi → Düzenle → Tablolar · Bölüm ayarları.
- **Sıra/başlık:** ↑/↓ ile taşınır, ✎ ile başlık değiştirilir; üç çıktı aynı.

## Zaman sütunu tam metin kadar; kısa başlıklar (v2.640)
- **Zaman sütunu:** sabit yüzde yok; ekran önizlemesinde tarayıcı içeriğe daraltır.
- **Kısa başlıklar:** KOD · ETİKET · DURUM (eski: KONUŞMACI KODU · KONUŞMACI ETİKETİ · KONTROL DURUMU).
- **Başlık düzenleme:** Rapor ayarları → sütun başlıkları panelinden değiştirilebilir.

## Zaman sütunu tam metin kadar (v2.639)
- **Genişlik:** seçili yazı tipine göre metnin gerçek boyu; ekran önizlemesinde içeriğe tam daralır.
- **Sonuç:** 1440 px'te zaman sütunu 196 px (metin 175 px), tek satır.
- **Kısa biçim:** daha da dar; dar ekranda sarma geri açılır.

## Zaman sütunu içeriğe göre genişler (v2.638)
- **Deşifre “Zaman Aralığı”:** en uzun zaman metnine göre genişler; 1440 px'te tek satır.
- **Konuşmacı tabloları:** “İlk duyulma – Son duyulma” sütunu da içerik uyarlamalı.
- **Üç çıktı:** ekran/yazdırma, DOCX ve UDF aynı oranı kullanır; veri değişmez.
- **Dar ekran:** çok dar genişlikte sütun yine sarabilir (kırpma yok).

## Odak modu düzeltmesi ve zaman imleci (v2.594)
- **Düzeltme:** Odak modu deşifre alanı.
- **İmleç:** Zaman çizelgesinde.

## Kapsam paragrafı kodu tekrarlamaz (v2.637)
- **İsteğe bağlı kapsam paragrafı:** “Bu rapor, dosyaya teslim edilen … ses kayıtlarının metne dönüştürülmesine ilişkindir.”
- **56.12 kodu/adı:** yalnız künye ve hukuki dayanakta (bir kez).
- **Video/resim/diğer notları:** değişmez.

## Eski dosyada kapsam parçası göçü (v2.636)
- **Tek seferlik göç:** `partsSchema` yoksa `limits.scopeNote` kapatılır.
- **Sonraki tercih korunur:** bilinçli açma sıfırlanmaz.
- **Sonuç:** 56.12 kapsam paragrafı sınırlılıklar bölümünde tekrar etmez.

## 56.12 tam adı tek yerde (v2.635)
- **Tam ad:** “56.12 (Ses Kayıtlarının Metin Haline Dönüştürülmesi) uzmanlık alanı kapsamında” raporda **1 kez** (hukuki dayanak).
- **Künye:** uzmanlık alanı kimlik alanı olarak kalır.
- **Görevlendirme notu:** kodu tekrarlamaz; yalnız ses metne dönüştürme uyuşmazlığını söyler.
- **Rapor dışı:** kapsam dışı bildirim yazısı alan adını taşır (ayrı belge).

## Kapsam paragrafı tekrarı yok (v2.634)
- **Sınırlılıklar bölümü:** 56.12 kapsam paragrafı varsayılan kapalı; istenirse açılır.
- **Eski dosya göçü:** kayıtlı `limits.scope:true` yok sayılır, yeni `scopeNote` kapalı başlar.
- **Kalan 56.12 ifadeleri işlevlidir:** görevlendirme uyuşmazlığı, hukuki dayanak, 56.11 sınırı, kapsam dışı yazıları.

## Sınırlılıklar sade dilde (v2.633)
- **Yalnız sınırlılık:** anlaşılamayan söz, iki okuma, otomatik taslak, kırpılma, konuşmasız bölüm, kapsam boşluğu, 0 bayt, uzun/zaman sorunu.
- **Nötr ölçüm yok:** “ses düzeyi ölçüldü” gibi satırlar kaldırıldı; ölçüm kendi bölümünde.
- **56.12 tekrarı yok:** kapsam paragrafı bu bölümde varsayılan kapalı.
- **Sade dil:** “tepe kırpılma” → “ses çok yüksek olduğu için bozulma”; “sessizlik oranı” → “konuşma yok…”.
- **Sonuç taslağı:** teknik ölçüm listesi tekrarlanmaz.

## GÖZLEM kapalı notu yok (v2.632)
- **Davranış:** GÖZLEM sütunu kapalıysa tablo altına “kapalıdır” açıklaması **yazılmaz**.
- **Üç çıktı:** HTML/DOCX/UDF aynı; not hiçbirinde yok.

## Mükerrerler kontrolden tamamen çıktı (v2.631)
- **Doğrulama özeti / iş yükü:** mükerrer bölümleri sayılmaz.
- **Teslim kontrol listesi:** bölümlenmemiş/konuşmacısız maddeleri mükerreri saymaz.
- **Konuşmacı kodu çakışması:** yalnız birincil kayıtlarda.
- **Kontrol → İnceleme:** madde birincil kaydı açar.
- **Mükerrer detayı:** “inceleme dışı, rapora girmez” uyarısı + “Birincil kayda git”.

## Mükerrer kayıtlar inceleme dışı (v2.630)
- **Hazırlık:** yalnız birincil kayıt sayılır; mükerrerin yarım bölümü “Kontrol bekliyor” üretmez.
- **Liste:** mükerrer kayıtlar varsayılan gizli; “Mükerrerleri göster” ile açılır.
- **Rozet:** “Mükerrer · inceleme dışı” (kontrol durumu değil).
- **Elle birleştir:** boş kopya → birincile kat (ad korunur); birincil boş → bölümleri taşı; iki tarafta bölüm → **koru**.
- **Güvenlik:** onay + geri alma + delil günlüğü; otomatik silme yok.

## Mükerrer kayıt bütünlüğü (v2.629)
- **GRUP tablosu:** GRUP | DOSYA | SHA-256 | DAYANAK; aynı içerik G1, G2… altında; her dosya kendi adı/hash’iyle.
- **Özet:** “N mükerrer grup · N mükerrer dosya · N farklı içerik · N dosyada SHA-256 yok”.
- **Otomatik tekilleştirme yok:** kayıtlar silinmez; mükerrer kayıt listede “Mükerrer” rozetiyle görünür.
- **Silme güvenliği:** birincil silinince bağlı kayıtların bağı çözülür (yetim kalmaz).
- **Hash tek biçim:** büyük harf/küçük harf aynı sayılır; SHA sütunu kilitli.
- **Dayanak:** elle / delil paketi kaynağına göre doğru metin.

## Sabit iskelet kendi içinde kayar (v2.628)
- **Sabit:** rapor iskeleti sayfa kaydırılırken yerinde kalır.
- **Tam erişim:** 28 bölümün tamamı liste içinde kaydırılarak görülür.
- **Görünür kaydırma:** ince ve kalıcı kaydırma oluğu.

## Üst yazı önizlemesi sahaya yayılır (v2.627)
- **Tam genişlik:** üst yazı penceresi sahanın tamamını kaplar (dar 920 px kutu yok).
- **Aynı davranış:** yakınlaştırınca kâğıt sahaya doğru büyür; sığmazsa yatay kaydırılır.
- **Kâğıt sınırı:** A4 oranı için en çok 900 px; dar ekranda 680 px tabanı.

## Gerçek yakınlaştırma (v2.626)
- **Kâğıt büyür:** − / % / + / Sıfırla (%75–%200); satır sonları ve sayfa düzeni değişmez.
- **%100 ekrana sığar; üstü yatay kaydırılır:** rapor ve üst yazı pencereleri kaydırır (kırpma yok).
- **Sığdır kaldırıldı:** etkisizdi ve yakınlaştırmayla karışıyordu.
- **İpucu:** %100 üstünde “← yatay kaydırın →”.
- **Üst yazı:** ortak tercih; dar ekranda 680 px tabanı korunur.
- **Yalnız ekran:** metin, üç çıktı ve yazdırma değişmez.

## Üst yazıda da yakınlaştırma (v2.625)
- **Ortak zoom:** − / % / + / Sıfırla rapor ve üst yazıda aynı tercihi kullanır (%75–%200).
- **Etkin belge:** üst yazıda Sürekli/Sayfalı, Sığdır ve sayfa gezinme gizlenir; çubuk üst yazının sayfa sayısını gösterir.
- **Ayrı belge, ortak motor:** üst yazı kendi 12 pt/15 mm biçimini ve `@page`'ini korur.
- **Dar ekran:** üst yazı 680 px tabanını korur, kendi kabında kaydırılır (v2.626: kâğıt da büyür).
- **Yazdırma:** iki kâğıtta da zoom ve ekran genişliği sıfırlanır.

## Rapor önizlemesinde yakınlaştırma (v2.624)
- **Düğmeler:** önizleme çubuğunda − / % / + / Sıfırla; %75–%200 arası adımlar.
- **Davranış (v2.626’da gerçek zoom’a çevrildi):** o sürümde yazı büyürken satırlar yeniden sarılıyordu.
- **Yalnız ekran:** rapor metni ve HTML/DOCX/UDF çıktısı değişmez; yazdırmada zoom sıfırlanır.
- **Klavye:** + / − / 0 (giriş alanı dışında).
- **Saklama:** tercih aygıtta (`akis.reportZoom`), dava verisine yazılmaz.

## Belge yapısı (v2.623)
- **Belge yapısı** düğmesi: Üst yazı → EK-1 Rapor → EK-2… zinciri tek pencerede.
- **Bölüm listesi:** her bölüm ekinin içindeki bölümler ve “Rapora al” düğmesi.
- **Rapora al:** bölümü ekinden çıkarır; ek boşalırsa kendiliğinden kalkar.
- **Sayaç:** EK-1 satırında açık/kapalı/arşiv/EK sayıları.
## Kontrol modu kilidi (v2.622)
- **Kontrol paneli açıkken** bölüm aç/kapat, sıra, arşiv ve düzenleme kilitlidir.
- **Uyarı:** yapı değiştirilmeye çalışılırsa görünür mesaj; “Düzenle”ye geçilir.
- **Belge araçları:** taslaklar, sade envanter ve bağımsız inceleme nüshası tek menüde.
## Bölüm düzenleyici üç bölüm (v2.621)
- **Durum:** “Bu bölüm neden görünmüyor?” tek cümle; “Rapora al”, “Bölümü aç”, “Tüm parçaları aç”.
- **İçerik:** serbest metin, taslak, varsayılana dön, kayıtlı metinler.
- **Tablolar:** parçalar ve sütun çipleri; sütun aç/kapat yalnız burada.
- **Tek kaynak:** durum satırı iskelet rozetiyle aynı `reportSectionStatus` fonksiyonundan.
## Önizleme ekrana sığar (v2.620)
- **Sığdır:** kâğıt görünür genişliğe oturur (320–900 px); dar ekranda yatay kaydırma yok.
- **Görünür çubuk:** Sürekli / Sayfalı, Sığdır ve ‹ Sayfa N/M › kâğıdın üstünde.
- **Sayfa sayısı:** “≈N sayfa” (ekran); kesin A4 PDF/UDF’te.
- **Sığdır kapalı:** gerçek genişlik ve yatay kaydırma.
## Tek çıktı menüsü (v2.619)
- **Birincil:** “UDF indir (.udf)” — yalnız açık bölümler.
- **“Çıktı ▾” menüsü:** Rapor (açık bölümler), Tam rapor (kapalı/arşiv dahil), Üst yazı + tam rapor, Belge seti ve görünüm.
- **Kapsam etiketleri:** her grup neyi içerdiğini yazar; tam rapor onay ister.
- **Kapanma:** seçimde, dışarı tıklamada ve Esc’te kapanır; kapalı başlar.
## Rapor bölümlerinde tek durum (v2.618)
- **Tek rozet:** açık / kapalı / arşivde / EK-2’de / parçalar kapalı / veri yok.
- **EK’ten rapora al:** “EK-2’de · Rapora al” tek tıkla eki kaldırır ve bölümü açar.
- **Parçaları aç:** “Parçalar kapalı · Aç” tüm alt parçaları açar.
- **Güvenli toplu işlem:** Tümünü kapat imzayı korur; Tümünü aç gömülü metadata tercihini değiştirmez.
- **Tam rapor onayı:** kapalı/arşiv/EK bölümler varsa çıktı öncesi kapsam onayı.
## Konuşmacı atamalarını temizle (v2.617)
- **Tüm atamaları temizle:** bölümlerdeki eski konuşmacı adı, kimliği ve otomatik bayrağını birlikte kaldırır.
- **Korunanlar:** konuşmacı kartları, ses, metin ve ses ölçümü/grupları.
- **Bölme:** boş atamada `speakerAuto` bayrağını yeni parçalara taşımaz.
- **Yeniden ayırma:** “Konuşmacıları önceden belirle (otomatik)” yalnız boş bölümlere atar; “Yeniden ölç” atama yapmaz; Grup A/B ölçüm kümeleridir.
## Detay odağında menüler (v2.616)
- **Etiket ekle** ve **Gözlem işaretle** detay odak modunda da tıklanabilir.
- Menü açıkken uyarı şeritleri geri plana alınır; görünmez perde menüyle aynı yığın bağlamındadır.
- Neden: odak modunda `#view-audio` `position:fixed; z-index:30` yığın bağlamı kuruyordu; body düzeyindeki backdrop (1190) ve şeritler (90) menüyü örtüyordu.
## Hassas duruş ve ince sınır (v2.615)
- **Duruş:** Bölüm sonunda oynatıcı rAF ile ~60 Hz denetlenir ve tam sınırda durur; `timeupdate` gecikmesiyle 100–250 ms taşma olmaz.
- **Hassas sınır:** Ana eksendeki “Sınır” panelinde adım seçici (0,01 / 0,05 / 0,1 sn) ve Başlangıç/Bitiş için −/+ düğmeleri.
- **Canlı hedef:** Dinlerken sınır değişirse durma noktası anında güncellenir; A–B döngüsü de aynı denetimi kullanır.
## Telefon zili ayrı işaret (v2.614)
- **Gözlem:** `phoneRing` — “telefon zili / çalma sesi”; telefon görüşmesinden (`phone`) ayrı.
- **Metin etiketi:** `[telefon zili]`; zil sesi “müzik/ses efekti” sayılmaz.
- **Açıklama:** etiket ve gözlem menülerinin başında katman farkı yazar; ipuçları hangi durumda hangisinin seçileceğini söyler.
- **Rapor:** GÖZLEM sütunu kapalıysa ve işaretli gözlem varsa üç çıktıda aynı not basılır.
## Konum senkronu (v2.613)
- Dalga/şerit tıklama-sürüklemede liste, detay, konuşmacı şeridi, süre aynı anda.
- Aktif bölüm otomatik seçilir ve listeye kaydırılır.
- S1/S2 etiketine tıkla → o konuşmacının ilk bölümü.
- Sınır sürüklerken liste satırı ve şerit canlı tazelenir.
## Zaman çizelgesinde tıkla/sürükle (v2.612)
- Tıkla → konum + oynat; sürükle → tara; dokunmatik destekli.
- ←/→ 5 sn, Home/End; role=slider + aria-valuenow.
- Sürüklemede çalma duraklar, bırakınca sürer; tek tık oynatır.
## Detay odağı (v2.611)
- Deşifre detay başlığında ⤢; panel tam ekran.
- Sol liste, sekmeler, üst şerit gizlenir; dalga + konuşmacı şeridi + metin kalır.
- Çıkış: ⤡ veya Esc; aktif bölüm/oynatma korunur.
## Bölümler sayfası kompakt (v2.610)
- Onay kutuları 16 px görünür; dokunma hedefi 24 px.
- Bölüm listesi iç kaydırması kaldırıldı; sayfa kayar.
## Bulgular ayarları hiyerarşik (v2.609)
- Bölüm düzeyi + “Kayıt bloğu (tekrar eder)” grubu; girintili.
- Tablo parçalarının sütun çipleri altında.
- Diğer bölümlerin başlık→tablo→sütun→not düzenine uyar.
## Bulgular blok alt parçaları (v2.608)
- 8 parça: Giriş, Kayıt blokları, Kayıt bilgisi, Konuşmacı tablosu, Grafik, Uyarılar, Deşifre, İncelenmeyen.
- Her parça ayrı aç/kapat; üç çıktıda da geçerli.
- Bölüm ayarları kompakt: 14 px onay kutusu, 20 px düğmeler, ✎ ile başlık.
## Grafikte atanmamış konuşmacılar (v2.607)
- “Konuşmacı belirtilmedi” satırı; listede olmayan etiket aynen.
- Tablolarla aynı ilke: veri neyse o.
## Etiket aynen görünür (v2.606)
- Grafik satırındaki ad etiketteki gibi; otomatik büyük harf yok.
- Küçük harf + Türkçe karakterler (ç ğ ı i ö ş ü) destekli.
## Grafikte satır etiketleri (v2.605)
- Satır solunda “S1 KİRACI”, “S2 EV SAHİBİ”; ayrı tablo yok.
- Türkçe büyük harf bitmap yazı tipi (Ç Ğ İ Ö Ş Ü).
- Görsel içi yazılar ~5–6 punto.
- Bölüm ayarlarından aç/kapat; üç çıktı aynı.
## Grafikte KOD/ETİKET sütunları (v2.604)
- Grafiğin üstünde KOD | ETİKET tablosu (S1/Ali, S2/Veli).
- Görsel içi yazılar 1200 px ile daha küçük (~5–6 punto).
- Adı olmayan konuşmacı “Konuşmacı 1”.
- Bölüm ayarlarından açılıp kapatılır; üç çıktı aynı.
## Grafik yazıları belge standardında (v2.603)
- Görsel içi S1/S2 ve zaman yazıları küçültüldü (960 px; ~7–8 punto).
- Üstte “S1 – Ali · S2 – Veli” legendı; altta tek satır kısa not.
- Adı olmayan konuşmacı “S1 – Konuşmacı 1” olarak yazılır.
- Bölüm ayarlarından açılıp kapatılır.
## Grafik yalnız görsel (v2.602)
- Konuşmacı kodu ve zaman etiketleri PNG'nin içinde; altında/yanında ek metin yok.
- Üst üste konuşma, iki rengin aynı zaman aralığında görünmesiyle okunur.
- HTML/DOCX/UDF aynı görseli gömer.
## Raporda grafik PNG görsel (v2.601)
- **Konuşma sırası** ekrandaki `spk-timeline` çiziminin PNG hâli: aynı renkler, kulvarlar, gerçek font; UDF/DOCX aynı görüntü. “Görünen konuşmacılar” ile konuşmacı çizimden çıkarılır (üç çıktıda). Canvas yoksa metin tablo yedeği.
- UDF'de `<image imageData>` olarak gömülür (udf-js doğrulanmış yapı).
- 660 px geniş, 3–5 satır; raporu aşağı kaydırmaz.
- Yanında satır açıklaması, konuşmacı blokları ve üst üste aralıkları metinleri.
## Grafik çubuk şerit (v2.600)
- Geniş renkli tablo yerine 60 karakterlik monospace çubuk şerit: `#` konuşma, `X` üst üste.
- Grafik 3–5 satır; raporu aşağı kaydırmaz.
- HTML/DOCX/UDF aynı satırları gösterir (UDF resim kabul etmez).
- Zaman ekseni + “Her karakter yaklaşık X sn” notu; blok/üst üste özetleri korunur.
## Grafikte üst üste satırı (v2.599)
- Üst üste konuşma ayrı “Üst üste” satırında S1+S2 olarak yazılır; altında aralık özeti vardır.
- Renk göstermeyen UDF/DOCX görüntüleyicide de okunur; üç çıktı aynı metni taşır.
- Üst üste yoksa satır çizilmez.
## UDF'te konuşmacı grafiği görünürlüğü (v2.598)
- Dolu hücrelerde S1/S2 kodu yazar; tablo tam çerçevelidir; altında “Konuşmacı blokları: …” özeti vardır.
- Böylece hücre dolgusunu göstermeyen UDF/DOCX görüntüleyicide de okunur; üç çıktı aynı metni taşır.
- Uzun grafikte (40+ dilim) kod yalnız bloğun başında yazılır.
## Raporda konuşmacı–metin zaman grafiği (v2.597)
- Bulgular → kayıt bloğunda, konuşmacı özeti ile deşifre tablosu arasında renkli zaman grafiği.
- Konuşmacı başına satır; 5 sn'lik dilimler; aynı sütunda iki satır doluysa üst üste konuşma.
- Varsayılan kapalı; Bölüm ayarlarından açılır.
- Üç çıktı (HTML/DOCX/UDF) aynı satırları, zaman eksenini ve dolu hücre sayısını taşır.
- Sınır: ses analizi/kaynak ayrıştırma yok; renk tek başına anlam taşımaz (S1/S2 yazılır).
## Deşifre alanında canlı konuşmacı şeridi (v2.596)

- Oynatma sırasında o an konuşan konuşmacı(lar) kod, ad ve renkle görünür.
- Üst üste konuşmada “üst üste · N konuşmacı” yazar; iki konuşmacı da listelenir.
- Çalınan bölümler listede iç çerçeveyle işaretlenir; zaman damgası çakışan satırlar kırmızı çerçeveyle ayrılır.
- Konuşmacı zaman çizelgesinin altında zaman damgası çakışmalarını gösteren kırmızı bant çıkar.
- Deşifre filtrelerinde “Ortam sesi” çipi: müzik/ses, gürültü, yankı, sessizlik, rüzgar, trafik/araç, mikrofon teması.
- Sınır: ses analizi, kaynak ayrıştırma ve otomatik kimlik tespiti yapılmaz; bilgi zaman damgası + uzman etiketidir.

## Rapor zaman çizelgesi tablosu kaldırıldı (v2.595)
- **Kaldırıldı:** Rapordaki `speakers.timeline` tablosu (raporu şişiriyordu).
- **Korundu:** Arayüzdeki renkli çizelge ve imleç.
- **Devir:** `docs/BULGULAR_ZAMAN_GRAFIK_PLANI.md`.

## Raporda konuşmacı zaman çizelgesi (v2.593 — kaldırıldı)
- **Parça:** Konuşmacılar → zaman çizelgesi; aç/kapat.
- **Tablo:** Kayıt/konuşmacı/başlangıç/bitiş/süre/bölüm.
- **UI:** İmleç + tıklayarak konum.
- **Sınır:** Etiket uzman beyanı.

## Konuşmacı renkli zaman çizelgesi (v2.592)
- **Yer:** Dalga formunun altı.
- **Satır/renk:** Her konuşmacı ayrı.
- **Üst üste:** Kırmızı çerçeve.
- **Sınır:** Etiket uzman verir; kimlik tespiti değil.

## Filtre çipleri ikon oldu (v2.591)
- **UI:** Filtre çipleri ikon + sayaç.
- **Erişim:** title/aria-label.

## Dinleme şeridi ikonları ve belirgin L/R (v2.590)
- **İkon:** Tüm kayıt ve Kanallar.
- **Dalga:** SOL/SAĞ etiketleri koyu zeminli.

## Kanal bazlı dalga formu ve ikon düğmeler (v2.589)
- **Dalga:** Stereo “Kanallar” düğmesi L/R iki şerit.
- **İkon:** Otomatik geçiş ve canlı vurgu.
- **Sınır:** Yalnız görünüm; veri değişmez.

## Dar ekranda kanal seçimi açılır liste (v2.588)
- **UI:** ≤900 px “Kanal” açılır listesi.
- **Seçenekler:** Stereo / Sol / Sağ / Orta / Yan.
- **Test:** 360 px 0.

## Stereo mid/side dinleme (v2.587)
- **Mod:** Orta (L+R), Yan (L−R).
- **Sınır:** Yalnız dinleme; mono kayıtta yok.

## Kanal bazlı spektrogram (v2.586)
- **Stereo:** Miks / Sol / Sağ.
- **Hesap:** Kanal ayrı; miks ortalama.
- **Sınır:** Mono kayıtta seçim yok.

## O tuşu: üst üste konuşma işareti (v2.585)
- **Kısayol:** `O`; aktif bölümün `obs.overlap` değerini açar/kapatır.
- **İpucu:** Dinleme şeridinde “Alt+1…9 konuşmacı · O üst üste”.

## Hızlı konuşmacı düğmeleri dar ekranda sarar (v2.584)
- **CSS:** S1/S2… düğmeleri 360 px’te alt satıra sarar.
- **Test:** `ui-denetim --kati` 0.

## Tek tıkla konuşmacı atama (v2.583)
- **Yer:** Bölüm detayı, konuşmacı seçiminin yanı.
- **Davranış:** S1/S2… düğmesi veya Alt+1…9.
- **Sınır:** Kimlik tespiti değil; etiket uzman verir.

## Uyarılar artık sayfayı itmiyor (v2.582)
- **Yer:** Deşifre ve kayıt detayı.
- **Davranış:** Çok uyarı tek satır özette; açınca tümü.
- **Sınır:** Hiçbir uyarı gizlenmez.

## UDF sayfalama ve kapak alanı düzeltmesi (v2.581)
- **UDF:** Boş `<page-break/>`; paragraf sarmalı kaldırıldı.
- **Kapak:** Birleşik/tam raporda kullanıcı alan seçimleri korunur.
- **Test:** sayfa kırı ve kapak alanı.

## Soru alanında odak korunuyor (v2.580)
- **Sorun:** Soru textarea tıklanınca odak kayboluyordu.
- **Çözüm:** Yeniden çizimde etkin alan ve imleç geri yüklenir; metin alanı tıklaması düğme işlemi tetiklemez.
- **Test:** mevcut testler + tarayıcı kontrolü.

## Üst yazı + rapor tek UDF (v2.579)
- **Yer:** Rapor → ⋯ Diğer → Üst yazı + rapor (tek UDF).
- **Kapsam:** Üst yazı + tam rapor; sayfa kırı; offset kaydırma.
- **Sınır:** UYAP ayrı ek istiyorsa kullanılmaz.
- **Test:** rapor senaryo 110.

## Üst yazı + rapor tek DOCX (v2.578)
- **Yer:** Rapor → ⋯ Diğer → Üst yazı + rapor (tek DOCX).
- **Kapsam:** Üst yazı + tam rapor; sayfa kırı; UDF birleşik yok.
- **Sınır:** UYAP ayrı ek istiyorsa kullanılmaz.
- **Test:** üst yazı, KÜNYE, sayfa kırı.

## Tam rapor tek dosya (v2.577)
- **Yer:** Rapor → ⋯ Diğer → Tam rapor (tek UDF/DOCX).
- **Kapsam:** Tüm bölümler; eklerde kalanlar dahil; üst yazı hariç.
- **Ad:** `Tam_Rapor_<DosyaNo>_<RaporNo>_<Tarih>`.
- **Test:** tüm bölümler açık, arşiv/ek boş.

## Dosya adında rapor no ve 85/13 notu (v2.576)
- **Ad:** `EK-01_Bilirkisi_Raporu_<DosyaNo>_<RaporNo>_<Tarih>`.
- **Not:** Teslim kontrolünde güvenli e-imza/fiziki nüsha bilgisi.
- **Test:** dosya adı ve not.

## Arayüzde kısa bölüm adları (v2.575)
- **Yer:** Rapor iskeleti, arama, dar ekran başlıkları.
- **Kısa ad:** Bulgular, Maddi unsurlar, Envanter, Kayıt kökeni, Cevaplar, Sınırlılıklar.
- **Sınır:** Rapor başlığı resmî uzun kalır; özel başlık korunur.
- **Test:** kısa etiket.

## Zaman kodu biçimi seçilebilir (v2.574)
- **Yer:** Rapor → Ayarlar → Biçim → Zaman kodu.
- **Seçenek:** Tam (`00:03:56.660`) / Kısa (`03:56.660`; saat varsa `1:03:56.660`).
- **Kapsam:** Üç çıktı ve deşifre aralığı; varsayılan Tam.
- **Test:** birim biçim ve normalize.

## Ses seviyesi ve hukuki dayanak sadeleşti (v2.573)
- **Seviye:** Rapora giren “bu bölüm kapatılabilir” talimatı çıkarıldı; açıklama kısaldı.
- **Dayanak:** Beş paragraf üçe indi; savunmacı yorum ve ceza muhakemesi yorumu çıktı.
- **Sınır:** Ölçüm, veri ve üç çıktı eşitliği korunur.
- **Test:** birim metin testleri.

## Dengeli rapor düzeni (v2.572)
- **Yer:** Rapor → Bölümler → “Dengeli rapor (15 bölüm)”.
- **Açık:** Künye, görev, sorular, maddi unsurlar, köken, zarf, yöntem, bulgular, konuşmacılar, cevaplar, sınırlılıklar, sonuç, teslim, envanter, imza.
- **Kapalı:** Teknik ölçüm, muhafaza günlüğü, gösterim anahtarı, hukuki dayanak, gömülü bilgi, edinme/bütünlük, okuma metni, konuşmacı süreleri, teknik ortam, kapak/içindekiler.
- **Sınır:** Onay ister, geri alınabilir, veri silmez.
- **Test:** birim dengeli düzen açık/kapalı bölümler ve sıra.

## Teslim tutanağı üç ayrı parça (v2.571)
- **Parçalar:** Giriş, fizikî dosya teslimi, teslim alınan materyaller, fizikî dosya iadesi.
- **Yönetim:** Her tablo ayrı aç/kapat; materyal tablosunun sütunları seçilebilir.
- **Ayrı tutanak:** Teslim/iade/zarf tutanağı belgesi kendi imza ve açma bloklarını korur.
- **Test:** rapor senaryo 102 parça aç/kapat; birim parça sayısı 4.

## Envanterde takma ad birliği ve mükerrer parçası (v2.570)
- **Takma ad:** Envanter ağacı, dosya tablosu, incelenmeyen dosyalar ve mükerrer tablosu aynı `KAYIT-xx` kuralını kullanır; ses dışı dosyalar özgün adıyla kalır.
- **Mükerrer:** Ayrı parça (`duplicates`); sütunlar dosya/eşleşen kayıt/SHA-256/dayanak olarak seçilebilir.
- **Eşleme:** Özgün adlar raporda yok; eşleme delil paketi manifestinde.
- **Test:** rapor senaryo 109; birim envanter/mükerrer testleri.

## Görevlendirme metni ve paragraflar (v2.569)
- **Alt başlık:** “Görevlendirme” başlığı altında cümle “01.01.2026 tarihli yazı ile yapılmıştır.”; başlık sözcüğü tekrarlanmaz.
- **Paragraf:** Görev, kapsam, inceleme konusu ve cevap metinlerinde boş satırla ayrılan paragraflar HTML, DOCX ve UDF'te korunur.
- **Etiket:** “Kapsam yorumu” → “Kapsam değerlendirmesi”.
- **Test:** rapor senaryo 108; birim etiket testleri.

## Kapak hizası ve UDF tablo çerçevesi (v2.568)
- **Kapak:** Bilgi satırları HTML önizlemede de ortalı; DOCX ve UDF ile aynı hizada.
- **UDF tablo:** Raporun tablo stili UDF'e uygulanır: `grid` dört kenar (`borderSpec=15`), `lines` üst/alt (`5`), `plain` kenarlıksız (`0`).
- **Hücre kenarı:** `borderColor`, `borderWidth`, `borderStyle` hücre düzeyinde yazılır; künye UYAP'ta DOCX'e yaklaşır.
- **Sınır:** UYAP editöründe son görünüm ayrıca kontrol edilmelidir.
- **Test:** `rapor-tutarlilik-testi` UDF stil ve kapak hizası kontrolleri.

## Bakanlık usul kontrolü (v2.546)
- **Yer:** Rapor → Kontrol → “Bakanlık usul kontrolü”.
- **Yedi madde:** 1, 5, 11, 12, 25, 26, 32; bilirkişi işaretler.
- **Sınır:** Uygulama adımları yapmaz; liste rapora girmez, dosya/paketle taşınır.
- **Veri:** `ministryChecklist` normalize/persist; boş dosya sayılmaz.
- **Test:** 3581 birim + 597 şema; akış 78/78; ui-denetim 96 hücre 0.

## Bakanlık uyum sertleştirmesi (v2.545)
- **Sicil/uzmanlık:** sicil no boşsa engelleyen; uzmanlık alanı boşsa uzman kontrolü; bölge kurulu doğrulama ipucu.
- **Hukuki dil:** yöntem/sınırlılık/sonuçta 12 ifade taraması; kapsam kartı + hazırlık uyarısı.
- **Yöntem/araç:** dış araç beyanı ipucu; uygulama adı/sürümü rapora yazılmaz.
- **Matris:** 25 karşılanıyor, 1 kısmi, 6 uygulama dışı.
- **Test:** birim 3578; akış 75/75; `ui-denetim --kati` 96 hücre 0.

## Uzun etiket taşması (v2.544)
- **Rozet/çip:** max-width 100%, sarma, `overflow-wrap:anywhere`; kırpma yok.
- **Kapsam:** bölüm listesi, bölüm metni, durum satırı, kayıt çipi.
- **Denetim:** 360 px uzun etiket stresi; `statik:uzun-etiket-tasma`.
- **Test:** akış 75/75; `ui-denetim --kati` 96 hücre 0.

## Deşifre odak modu (v2.543)
- **Düğme:** “Odak/Çık”; yalnız ≤640 px’te görünür.
- **Odakta:** kayıt başlığı, sekmeler, dinleme şeridi, bölüm listesi, araç çubuğu gizli; metin + konuşmacı + tek satır çubuk kalır.
- **Sınır:** masaüstü düzeni değişmez; veri/rapor/üç çıktı değişmez.
- **Test:** akış 75/75; `ui-denetim --kati` 96 hücre 0.

## Deşifre oynatma durumu ve dar ekran çubuğu (v2.542)
- **Tek kaynak:** ana duraklatma `segPlayback.playing=false`; tüm oynat düğmeleri tazelenir.
- **Etiketler:** “Tüm kayıt”, “Bölümü dinle”; telefonda ▶/⏸.
- **Dar çubuk:** tek satır (▶ ⏹ Kontrol ↑ ↓ ✓ 1/7); ayrıntıdaki yinelenen oynat/durdur gizli.
- **Test:** akış 70/70; `ui-denetim --kati` 96 hücre 0.

## Uzun kayıtta bellek ve paket sınırı (v2.541)
- **WAV:** `wavFormatFromHeader` + `pcmPeaksInto`; 4 MB blok, tam çözme yok.
- **Sıkıştırılmış:** 15 dk / 120 MB üstünde dalga formu atlanır; oynatıcı çalışır.
- **Paket:** mobil 400 MB / masaüstü 1,5 GB üstünde açık uyarı; JSZip hatası bildirilir.
- **Sınır:** veri/rapor/üç çıktı değişmez.
- **Test:** birim 3569; akış 63/63; `ui-denetim --kati` 96 hücre 0.

## Çevrimdışı, kalıcı depolama ve dinleme oturumu (v2.540)
- **PWA:** `manifest.json` + 192/512 ikon + `service-worker.js`; çevrimdışı açılış.
- **Kalıcılık:** `navigator.storage.persist()`; depolama panelinde açık/kapalı.
- **Dinleme:** Wake Lock + Media Session; play/pause/seek/stop.
- **Sınır:** veri/rapor/üç çıktı değişmez; SW sürümü APP_VERSION ile artar.
- **Test:** akış 63/63; `ui-denetim --kati` 96 hücre 0.

## Mobil rapor sunumu (v2.539)
- **A4:** telefonda 680 px taban; kâğıt yatay kaydırılır, sıkışmaz.
- **İpucu:** “A4 önizleme · yatay kaydırın · tam belge için UDF/PDF”.
- **Kapsam:** rapor ve üst yazı önizlemesi; üç çıktı metni değişmez.
- **Test:** akış 57/57; `ui-denetim --kati` 96 hücre 0.

## Anlamlı ikonlar ve dokunma ipucu (v2.538)
- **İkon seti:** `assets/icons.js` inline SVG; ray 6 görünüm + 3 araç.
- **Ray:** Özet ızgara, Dosya klasör, Deliller katman, İnceleme dalga, Rapor belge, Süreç rota.
- **İpucu:** `.info-i` masaüstünde hover/focus, dokunmada tıklama; Esc ve dış tıklama kapatır.
- **Sınır:** bilgi yalnız ipucunda değildir; veri/rapor/üç çıktı değişmez.
- **Test:** akış 55/55; `ui-denetim --kati` 96 hücre 0.

## Gezinme kabuğu (v2.537)
- **Adres:** `#/ozet`, `#/dosya/gorev`, `#/deliller`, `#/inceleme/sorular`, `#/rapor/ustyazi`, `#/surec`.
- **Geri/ileri:** tarayıcı tuşları görünüm ve sekme arasında çalışır; yenileme yeri korur.
- **Bilinmeyen rota:** Özet’e düşer ve toast ile nedenini söyler.
- **Sınır:** rota yalnız görünüm/sekme taşır; veri, rapor metni ve üç çıktı değişmez.
- **Test:** akış 49/49; `ui-denetim --kati` 96 hücre 0.

## Mobil yerleşim bütünlüğü (v2.536)
- **Taşma:** Özet “Dosya akışı” ve Süreç aşama kartları 360 px'te sağdan kesilmez; `minmax(0,1fr)` + `min-width:0` + rozet sarma.
- **İnceleme:** “Dinle / Kontrol / Onayla” çubuğu sabit alt menünün üstünde; “Onayla”, “Yeniden çözümle”, “+ Bölüm” erişilebilir.
- **Alt menü:** 360–900 px'te ikonlar görünür; 720 px yan rayında boş düğme yok.
- **Dokunma/yazı:** birincil denetimler 44 px dikey hedef; girişler 16 px (iOS yakınlaştırması kapalı).
- **Denetim:** `ui-denetim` 6 genişlik (96 hücre); iç kırpma, alt menü örtüşmesi, 44 px, 16 px ve boş menü ölçülür.
- **Testler:** 3562 birim + 590 şema; akış 39/39; `ui-denetim --kati` 96 hücre 0.

## UDF aralık ve punto hizası (v2.535)
- **Aralık:** `SpaceAbove/SpaceBelow` + `LineSpacing="0.08"`; tablo hücresi 0/0 + 0.08.
- **Punto:** ana başlık 12, alt başlık 10, tablo 9, kapak 22, içindekiler 10.5; DOCX ile aynı.
- **Kapsam:** rapor + üst yazı + Bakanlık yazıları.
- **Test:** rapor tutarlılık “Senaryo 1e”; UDF/DOCX başlık ve aralık doğrulaması.
- **Testler:** 3562 birim + 590 şema; akış 39/39.

## Yazılar merkezi (v2.534)
- **Tek merkez:** Dosya başlığındaki “📄 Yazılar” — 2 kapsam yazısı + 1 ön envanter + 7 Bakanlık yazısı.
- **Satır:** ad, açıklama, son oluşturma; Önizle/UDF/DOCX; Bakanlık yazıları için Doldur.
- **Kapsam kartı:** kapalı ayrıntılar kaldırıldı; tek “Yazılar…” bağlantısı.
- **Test:** 3562 birim + 590 şema; akış 39/39; `ui-denetim --kati` 64 hücre 0.

## Kalan usul yazıları (v2.533)
- **Bakanlık yazıları 7:** süre uzatım, ek rapor, önceki rapor çelişkisi, uzman görüşü + görevlendirme/kapsam/soru, UYAP erişim, eksik belge.
- **Görevlendirme talebi:** kapsam/sınır/soruların yazılı bildirilmesi; 6754 m. 3/6, Yön. m. 51.
- **UYAP talebi:** fizikî teslim olmadan inceleme yetkisi; “fizikî teslim sayılmaz” sınırı.
- **Eksik belge:** belge listesi + gerekçe; belgeler gelinceye kadar ilgili kısım inceleme dışı.
- **Uyum matrisi:** 24 karşılanıyor, 2 kısmi, 6 uygulama dışı.
- **Test:** 3560 birim + 590 şema; akış 37/37; `ui-denetim --kati` 64 hücre 0.

## Bölümlü mükerrerler (v2.532)
- **Birincil:** kopya adı taşımayan dosya; eşitlikte listedeki ilk.
- **Taşıma:** boş birincile kopyanın bölümleri geçer; dolu birincilde kopya korunur.
- **Liste:** tüm mükerrerler gizli; bilgi kutusu iki adı ve “bölümlü kopya tekrarlanmaz” notunu taşır.
- **Rapor:** bulgular mükerrer kaydı atlar; tablo iki adı taşır; üç çıktı aynı.
- **Test:** 3551 birim + 590 şema; akış 37/37; `ui-denetim --kati` 64 hücre 0.

## Mükerrer kayıt otomatik (v2.531)
- **Yükleme:** aynı SHA-256 ikinci kayıt açmaz; ad `duplicates` listesine ve günlüğe yazılır.
- **Birleştirme:** eski boş mükerrerler liste açılınca otomatik birleşir; bölümlü kopya korunur.
- **Liste:** mükerrer satırı gizlenir; “Aynı SHA-256 taşıyan dosya” bilgi kutusu.
- **Rapor:** aynı SHA-256 tablosu iki dosya adını taşır; üç çıktıda aynı.
- **Sınır:** farklı SHA-256 için otomatik benzerlik iddiası yok.
- **Test:** 3547 birim + 590 şema; akış 37/37; `ui-denetim --kati` 64 hücre 0.

## Bakanlık uyum matrisi (v2.530)
- **32 ilke:** 21 karşılanıyor, 5 kısmi, 6 uygulama dışı; kanıt yerleri `docs/BAKANLIK_UYUM_MATRISI.md`.
- **Rapor standardı:** kimlik, görev, kapsam, sorular, yöntem, bulgular, sonuç, imza/ekler tablosu.
- **Mükerrer test:** aynı SHA-256 tablosu HTML/DOCX/UDF üç çıktıda doğrulanıyor.
- **Görünür değişiklik:** yok. Testler 3542 birim + 590 şema; akış 35/35.

## Bakanlık yazısı alan denetimi (v2.529)
- **Ayrı eksik listesi:** künye (mahkeme/merci, dosya no, bilirkişi) ve yazı alanları (ör. gerekçe) ayrı `where` etiketiyle.
- **Görünürlük:** diyalogda `role=alert` liste; alanlarda `aria-invalid` ve kırmızı çerçeve; ilk eksik yazı alanına odak.
- **Dolu künye:** yanlışlıkla eksik sayılmaz.
- **Test:** 3542 birim + 590 şema; akış 35/35.

## Bakanlık yazıları (v2.528)
- **Dört belge:** süre uzatım talebi, ek rapor, önceki rapor çelişkisi, uzman görüşü değerlendirmesi.
- **Akış:** Dosya → Kapsam ve sınırlar → Bakanlık yazıları; alanlar → önizleme → UDF/DOCX.
- **Kayıt:** son oluşturma `auditLog`ta; yazılar ana rapora girmez.
- **Sınır:** hukuki nitelendirme/takdir yok; süre uzatım süre bitiminden önce ve gerekçeli.
- **Test:** 3538 birim + 590 şema; akış 33/33; `ui-denetim --kati` 64 hücre 0.

## Mükerrer kayıt raporu (v2.527)
- **Aynı SHA-256:** raporda “Mükerrer / aynı SHA-256 kayıtları” tablosu; her iki dosya adı, eşleşen kayıt, dayanak.
- **Delil paketi:** atlanan kopyanın adı/yolu mevcut kaydın `duplicates` listesinde ve işlem günlüğünde.
- **Elle ekleme:** aynı hash’li yeni dosya silinmez; `duplicateOf` ile bağlanır, “Mükerrer” rozeti alır.
- **Hazırlık:** mükerrer kayıt “Bölümlenmemiş kayıt” sayılmaz.
- **Sınır:** farklı SHA-256 için otomatik benzerlik iddiası yok; yöntem uzman dinlemesidir.
- **Test:** 3523 birim + 586 şema; akış 31/31; `ui-denetim --kati` 64 hücre 0.

## İnceleme doğruluğu (v2.526)
- **Kapsam paneli:** açılır katman; bölüm listesini/detayı itmez; Kapat + işlem sonrası otomatik kapanma.
- **Kayıt rozeti:** “Kontrol sürüyor · %n” / “Kontrol tamam”; %100’de “Kontrol bekliyor” yazmaz; onaydan sonra anında tazelenir.
- **Rapor dili:** anlaşılmadı da dinlenmiş sayılır; tamamı dinlendiyse açıkça yazılır.
- **Bozuk kayıt:** `error` durumu “Çözümlenemeyen kayıtlar” tablosuna girer; model/çözümleme hatası ayrı neden taşır.
- **Test:** 3513 birim + 583 şema; akış 31/31; `ui-denetim --kati` 64 hücre 0.

## Dikey metin kapısı (v2.525)
- **İnceleme 360:** seçili kaydın dosya adı 57 px kutuya sıkışıp harf harf kırılıyordu; ad `flex: 1 1 70%`, durum rozetleri kendi satırında.
- **Araç:** `MEASURE_JS` ≤60 px genişlik ve >80 px yükseklikteki uzun metinleri `narrowText` olarak ölçer; ray hariçtir.
- **Kapı:** `olcum:*:dikey-metin`; 64 hücrede 0 bulgu.
- **Test:** `ui-denetim --kati` 64 hücre 0; akış 28/28.

## Dar ekranda başlık eylemleri (v2.524)
- **Başlıklar:** 360 px’te `.section-intro` ve `.welcome-row` eylemleri alt satıra iner; “Dosya notları”, “Deliller ve kaynaklar”, “İnceleme ve deşifre” dikey sıkışmaz.
- **Kaynak paneli:** özet çipi başlığın altına iner; başlıkla çakışmaz.
- **Sürüm bildirimi:** dar ekranda gövde tam satır, eylemler alt satır; `max-height:55vh` ile kaydırılır.
- **Test:** `ui-denetim` 64 hücre 0; `tasarim` yeni dar ekran kurallarını doğrular.

## Görsel sadeleştirme (v2.523)
- **Kabuk:** üst şerit 60 px, durum çubuğu 25–34 px; dört genişlikte tek satır. Dar ekranda ikincil göstergeler öncelik sırasına göre gizlenir.
- **Depolama:** görünen etiket “Depolama %n”; ayrıntı ipucunda ve Ayarlar → Depolama’da.
- **Dosya:** “Dava / inceleme konusu” tek satırlık alan; iki sütunlu alanlar 720’de iki sütun; ilk sekme 1440/1024/720’de tek ekran.
- **Boş durum:** kaynak özeti nereden başlanacağını söyler; İnceleme boş listesinde “Delillere git”.
- **Test:** `ui-denetim` 64 hücre 0 (üst şerit ≤70 px, durum çubuğu ≤40 px kapısı dâhil); `birim` 3506; akış 28/28.

## Genişletilmiş regresyon kapısı (v2.522)
- **Ölçüm:** dolu dosyada 6 görünüm × 4 genişlik × 2 tema = 48 hücre; S0’da 8, taslakta 8 hücre → **64 hücre**.
- **Araç:** `measureCell`, `seedCase`, tema/durum döngüleri; koyu tema tablosu ve durum sayısı raporda.
- **Sonuç:** 0 taşma, 0 kırpma, 0 kesik metin, 0 küçük hedef, 0 adsız kontrol; görünür ürün davranışı değişmedi.
- **Test:** `akis-akis-testi` 28/28; `akis-denetimi --kati` 0.

## Sayfa başlığı kartı kaldırıldı (v2.521)
- **Kaldırıldı:** Özet, Dosya, Deliller, İnceleme ve Rapor başlıklarındaki “SIRADAKİ ADIM” kartı, yuvaları ve CSS’i. İnceleme ızgarası ve Rapor araç çubuğu eski düzeninde.
- **Korundu:** `nextStep` durum modeli, süreç haritası “ŞİMDİ” kartı, rapor kapısında gerekçe + tek birincil eylem.
- **Test:** `akis-akis-testi` 28/28; kartın hiçbir görünümde çizilmediğini doğrular.

## Görev akışı ve yönlendirme (v2.520)
- **Süreç haritası:** “ŞİMDİ” kartı `processHeroHtml` içinde `nextStep`ten beslenir; erken “TAMAM” kaldırıldı.
- **Rapor kapısı:** gerekçe + tek birincil eylem; düğmesiz boş durum kalmadı.
- **Dosya oluşturma:** tek form + “Kaydet ve devam et”; künye tamamsa Deliller’e geçer, eksikse alanı söyler.
- **Not:** Sayfa başlığındaki “SIRADAKİ ADIM” kartı v2.521’de kaldırıldı (düzeni bozuyordu).

## Dosya sekmeleri ve arayüz düzeltmeleri (v2.519)
- **Ayarlar:** sekmeler `setHidden` ile kesin ayrılır; Görünüm’de model, Depolama’da model görünmez.
- **Dosya:** dokuz bölüm sekmeli (`initCaseSectionTabs`/`showCaseSection`); Kapsam kartı Kapsam sekmesinde; sayfa kısalır.
- **İşlem geçmişi:** boşken `aria-disabled` + tıklanabilir panel; neden ve tutulan işlem türleri yazılı.
- **Yardım:** Örnek dosyalar en üstte, `help-sample-btn` kartı.
- **Dosya notları:** çekmece kenar boşluğu, ekleme kartı, çerçeveli metin alanı.
- **Değişmeyen:** rapor metinleri, üç çıktı, `assets/schema.js`.
- **Test:** `birim` (3504), `duzen` (Ayarlar/Dosya sekmeleri), `akis-denetimi` 0, `ui-denetim` 0.

## Bilgi mimarisi ve tek ev (v2.518)
- **Ayarlar:** yalnız **Görünüm · Model · Depolama**. “Rapor metinleri” bağlantısı kaldırıldı; metinler **Rapor** araç çubuğunda (`#openTextsBtn`).
- **Toplu çözümleme:** Ayarlar’dan çıktı; **İnceleme** kayıt panelinde katlanır panel (`#startQueueBtn` korunur).
- **Notlar:** **Dosya** sayfası başlığında “Dosya notları” (`#notebookBtn`); Alt+N korunur.
- **İşlem geçmişi:** durum çubuğunda `#undoBtn` + `#undoPanel`; son 20 yıkıcı işlem listesi; boşken pasif ve nedeni yazılı.
- **Üst şerit:** notlar ve geri al çıktı; durum çubuğundan model göstergesi kaldırıldı (model Ayarlar’da).
- **Dosya menüsü:** S0’da yalnız “Yeni dosya” + “Paketten yükle”; paket/birleştir/arşiv veri oluşunca.
- **Örnek dosyalar:** **Yardım → Örnekler**.
- **Ray:** S0’da yalnız Özet + Süreç; iş görünümleri duruma göre açılır.
- **Test:** `duzen-testi` tek ev matrisi; `birim [223]`; `akis-denetimi --kati` 0; `ui-denetim` 0.

## Durum modeli ve ilk açılış (v2.517)
- **Dosya yok durumu:** İlk açılışta boş dosya açılmaz. Karşılama ekranı **Yeni dosya oluştur**, **Paketten yükle** ve varsa **son dosyalar** sunar; dosya seçici **“Dosya seçilmedi”** der.
- **Durum modeli (tek kaynak):** `caseState` (`none → draft → identity → evidence → review → report → delivered`), `caseGate`, `nextStep`, `identityComplete`, `hasReviewedSegment`. Ray ve görünüm kapıları buradan okunur; dosya yokken Dosya/Deliller/İnceleme/Rapor pasiftir ve gerekçe yazılır.
- **Taslak dosya:** `freshCase` rapor tarihi/no yazmaz. Künye formu **“Yeni dosya”** başlığı ve **“Kaydet ve devam et”** ile açılır; taslakta ham kısa kimlik gizlenir.
- **Çıktı kapısı:** `reportReadiness` engeli > 0 iken UDF/DOCX kapalıdır; gerekçe görünür. Rapor no yalnız künye tamamlanınca türetilir.
- **Etiket birliği:** “Dosya” (Dava değil; gerçek veri), “Depolama” yalnız tarayıcı tahmini, “Dosya notları”, “İşlem geçmişi”, “Dosya işlemleri ▾”. Süreçte S0 “Başlangıç”, S1+ “Gerekli/Hazırlık” dili.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı, `assets/schema.js`.
- **Yenileme:** Değişmeyen kayıt her açılışta yeniden yazılmaz; depolama göstergesi şişmez (v2.517).
- **Gösterim:** Üst şeritte **gerçek dosya verisi** yazar; tarayıcı tahmini (eski yazma kopyaları dâhil) yalnız ipucunda ve Ayarlar → Depolama panelinde görünür (v2.517).
- **Test:** `birim [221]/[222]` (3491 birim), `akis-denetimi --kati` (0), `ui-denetim` (0), `rapor-tutarlilik` değişmeden.

## Depolama ve platform adaptörü (v2.506)
- **Depolama tek kapı:** `assets/storage/index.js` → `createStorage()`. `readState` (eski localStorage göçü dâhil), `writeState` (null = kaydı sil), `putAsset`/`getAsset`/`deleteAsset`, `estimate`.
- **Platform tek kapı:** `assets/platform/index.js` → `createPlatform()`. `downloadBlob`, `downloadUrl`, `clipboardWrite`, `notify`, `openExternal`, `pickFiles`, `readFile`.
- **Bağlanan yollar:** `readStoredState`, `persistNow`, `storeBlob`, `readBlob`, `deleteBlob`, `refreshUsage`; `downloadBlob`, edinim aracı indirmeleri, iki pano kopyalama yolu.
- **Göç:** eski `mihenk.pro.cases.v1` localStorage kaydı ilk okumada IndexedDB’ye taşınır ve büyük kopya silinir. Boş taslak yazılmaz.
- **Test:** `tools/adaptor-testi.mjs` bellek içi backend ile göç/yazma/silme/hatayı; sahte platform ortamıyla indirme/pano/bildirim yollarını sınar. `bash tools/test.sh` bu testi de koşar.
- **Değişmeyen:** görünür ekran, veri modeli, rapor metinleri, üç çıktı eşitliği.

## Rapor araç çubuğu grupları + Rehber rayı (v2.505)

- **Üç grup:** Rapor ekranının araç çubuğu **Belge · Kontrol · Çıktı** olarak görünür gruplara ayrıldı. Grup başlıkları küçük büyük harfli etiketlerdir; aralarında ince ayırıcı vardır.
- **Belge:** Rapor/Üst yazı seçimi, **Bölümler**, **Rapor ayarları**.
- **Kontrol:** **Düzenle/Kontrol** modu, önizleme durumu, teslim çipi ve kontrol çipi.
- **Çıktı:** **UDF indir**, **Belgeler / Teslim**, **Metinler**, **Tam ekran**, **Word (.docx)**.
- **Üst yazı modu:** belge eylemleri (`#reportDocActions`) ve çıktı grubu (`#reportOutputGroup`) birlikte gizlenir; üst yazının kendi düğmeleri görünür.
- **Ray:** Sol rayda **Rehber** başlığı görünür; **Süreç** bu grubun altında kalır. ≤640 px’te başlık gizlenir, düğmeler yatay kalır.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı eşitliği, tüm düğme kimlikleri ve olay bağları.
- **Nöbetçi:** `duzen-testi` üç grubu ve düğme kimliklerini; `tasarim-testi` grup başlığı, ayırıcı, dar ekran ve Rehber başlığı stillerini denetler.

## İnceleme: deşifre çalışma alanı (v2.504)

- **Tek ev:** Kayıt listesi (`#audioList`) ve deşifre editörü (`#audioDetail`) Deliller’den İnceleme’ye (`#view-audio`) taşındı. Oynatma, dalga, bölüm ekleme/silme, onay, konuşmacı ve ölçüm aynı.
- **İki sekme:** **Deşifre** (kayıt listesi + oynatıcı + bölüm listesi + konuşmacı/ölçüm sekmeleri) ve **Sorular** (görevlendirme soruları ve cevapları). Sekme yalnız görünürlüğü değiştirir.
- **Deliller:** yalnız kaynak/envanter (`#view-evidence`): fizikî materyal, dijital ortam, UYAP/elle, edinim aracı, kaynak özeti ve delil envanteri. Kayıt ekleme buradadır; dinleme ve deşifre İnceleme’dedir.
- **Geriye uyum:** `switchView('audio')` İnceleme’ye, `switchView('questions')` İnceleme + Sorular sekmesine düşer; hazırlık satırları ve rapor “İlgili yeri aç” düğmeleri kırılmaz.
- **Yerleşim:** masaüstünde İnceleme üç satırlı ızgara (başlık + sekmeler, kayıt listesi solda, deşifre sağda). Deliller’de kaynak paneli kalan yüksekliği alır, kendi içinde kayar. Dar ekranda tek sütun.
- **Değişmeyen:** veri, deşifre, üç rapor çıktısı.
- **Nöbetçi:** `duzen-testi` İnceleme’de kayıt/deşifre/sorular olduğunu ve Deliller’de olmadığını; `tasarim-testi` yeni ızgarayı ve sekme stillerini; `birim` hazırlık hedeflerini denetler.

## Deliller: kaynaklar ve envanter tek sayfada (v2.503)

- **Tek ev:** “Kaynakları yönet” diyaloğu kaldırıldı. Fizikî materyal, dijital ortam, UYAP ve elle dosya ekleme, edinim aracı indirmesi, kaynak özeti ve delil envanteri Deliller sayfasındaki `#sourcesPanel` içinde.
- **Kayıtlar:** v2.504 ile kayıt listesi ve deşifre alanı İnceleme’ye taşındı; Deliller yalnız kaynak/envanter sayfasıdır. `#openSourcesBtn` kaldırıldı.
- **Yerleşim:** Masaüstünde kaynak paneli kalan yüksekliği alır ve kendi içinde kayar; hiçbir düğme kırpılmaz. Dar ekranda tek sütun.
- **Davranış:** Dosya seçme, sürükle-bırak, UYAP, delil paketi ve araç indirme aynı; paket fizikî kaleme otomatik bağlanır, aynı cihaz iki kez yazılmaz. Sessiz hata yok.
- **Değişmeyen:** veri, deşifre, üç rapor çıktısı.
- **Nöbetçi:** `duzen-testi`, `tasarim-testi` ve `birim` kaynak panelinin Deliller’de olduğunu, kayıt/deşifrenin İnceleme’de olduğunu denetler.

## Dosya sayfası: form sayfada (v2.502)

- **Form:** Dosya bilgileri artık sağ çekmecede değil, Dosya sayfasında tam genişlikte düzenlenir. Form `#caseFormTemplate` içinden sayfaya bir kez klonlanır; her tuş vuruşunda yeniden çizilmez.
- **Bölüm navı:** Künye · Görev · Taraflar · Bilirkişi · Ekip · Kişiler · Kapsam · Fizikî dosya · Arşiv; yapışkan nav bölüm başlığını görünür alana getirir.
- **Kapsam:** `assignmentScope` Dosya formunda; İnceleme’deki kapsam sekmesi kaldırıldı. Kapsam yazıları, sınır tablosu ve risk notları sayfanın altındaki kartta.
- **Eski kapılar:** künye (✎), fizikî dosya, hazırlık “git” ve süreç adımları Dosya sayfasına ve ilgili alana odaklanır; ayrı çekmece yoktur.
- **Değişmeyen:** veri modeli, deşifre, üç rapor çıktısı.
- **Nöbetçi:** `duzen-testi` ve `tasarim-testi` çekmecesizliği, şablonu, tek kapsam alanını ve bölüm navını denetler.

## Tek Dosya menüsü (v2.501)

- **Tek kap:** Üst şeritteki “Paketten yükle / Paket oluştur / Birleştir / Arşiv” düğmeleri tek **Dosya ▾** menüsünde; yeni dosya da burada.
- **Yerinde kalan:** Dosya seçici ve künye (✎) düğmesi üst şeritte kalır; görünüm değişmez.
- **Klavye:** Enter/Space açar; ArrowUp/Down/Home/End gezer; Esc kapatıp odağı düğmeye döndürür; dışarı tıklama kapatır.
- **Kimlik:** Düğme kimlikleri ve olay bağları korunur; veri ve rapor çıktısı değişmez.
- **Nöbetçi:** `tools/duzen-testi.mjs` menü kabını, eylemlerin menüde olduğunu ve üst şeritte dağınık düğme kalmadığını denetler.

## Görünüm ve komut kaydı (v2.500)

- **Görünüm kaydı:** `assets/views.js` içindeki `VIEWS`; ray etiketi, ikon, sıra, grup, sayfa başlığı ve üst etiketi tek yerden verir. `renderRail()` rayı bu kayıttan çizer; `index.html` düğmeleri JS yüklenmezse yedektir.
- **Grup:** beş çalışma alanı (Özet, Dosya, Deliller, İnceleme, Rapor) ve altında **Rehber** grubunda Süreç.
- **Komut kaydı:** `assets/commands.js`; görünüm ve dosya eylemleri kimlik + etiket + kısayol + kararlı DOM hedefiyle tanımlıdır. Görünüm komutları tek tıklama yoluna bağlanır.
- **Numara:** üst şeritteki `01 / AKIS` gibi sabit numaralar kaldırıldı; numara yalnız süreç aşamalarında (1–8) kullanılır.
- **Kabuk:** `assets/shell.css`; yükleme sırası tokens → app → shell → reading-layer.
- **Sınır:** Sayfa içeriklerinin taşınması (Dosya formu, Deliller/İnceleme ayrımı) sonraki sürümlerdedir; bu sürüm yalnız kabuğu ve tek kaynağı kurar.
- **Nöbetçi:** `tools/duzen-testi.mjs` ray/görünüm/komut eşitliğini, yinelenen DOM kimliğini ve yükleme sırasını denetler.

## Ön envanter / tespit tutanağı (v2.494)
- **Belge:** ön envanter / tespit tutanağı; **bilirkişi raporu değildir**.
- **İçerik:** dosya türü, sayı, boyut, SHA-256, incelenmeyen dosyalar; 56.12/56.11/18.06/18.07/56.20 yönlendirmesi.
- **Biçim:** UDF + DOCX + önizleme.
- **Sınır:** içerik adli değerlendirmesi yok; yönlendirme öneridir.

## Kapsam yazısı önizleme ve kayıt (v2.493)
- **Önizle:** yazıyı indirmeden önce ekranda gösterir.
- **Kayıt:** hangi yazı, hangi biçimde, ne zaman oluşturuldu; Kapsam kartında yazar.
- **Sınır:** kayıt rapora girmez; yazı hukuki görüş değildir.

## Risk ve mevzuat izi (v2.492)
- **Kapsam kartı:** disiplin riski (Yönetmelik m. 48/62; 2020/17 örneği), sicil/kod doğrulama (60.14/58.14/56.12), SEGBİS notu, bir hafta bildirim kuralı (m. 11/2 ve 53/1).
- **Rapor:** görevlendirme bölümünde koşullu kapsam yorumu.
- **Yazı:** kapsam dışı bildirimde bir hafta kuralı.
- **Belge:** BILIRKISILIK_CERCEVESI doğrulanmış kaynaklarla güncellendi.

## Kapsam yazıları (v2.491)
- **İki yazı:** kapsam netleştirme talebi; kapsam dışı bildirim ve uzman talebi.
- **Biçim:** UDF + DOCX; görevlendirme metni aynen alıntılanır; rapor eki yoktur.
- **Dayanak:** 6754 m. 3/6 ve Yönetmelik m. 51; 56.11/18.06 yönlendirmesi.
- **Sınır:** yazılar bilirkişi beyanıdır; rapora girmez, hukuki görüş değildir.

## Kapsam ve sınırlılık (v2.490)
- **Kapsam kartı:** Dosya sayfasında ses/video/resim/diğer sayıları, görevlendirme metni (aynen), kapsam uyarısı ve 56.12/56.11/18.06 sınır tablosu.
- **Rapor:** kapsam paragrafı (`limits`), “İncelenmeyen dosyalar” tablosu (`fileInventory`), SHA-256 bütünlük notu (`integrity`).
- **Video:** yalnız ses kanalı; görüntü incelenmedi.
- **Resim:** yalnız envanter; içerik incelemesi yok.
- **Sınır:** görüntü/resim analizi eklenmez; uyarı raporu engellemez.

## Edinim paketi ilerlemesi (v2.489)
- **Pencere:** paket açılırken “Paket açılıyor…”, “Manifesto okunuyor…”, “Dosyalar doğrulanıyor (n/N)”, “Kayıtlar oluşturuluyor (n/N)”, “Kaydediliyor…” yazar.
- **Gösterge:** gerçek sayaç, yüzde çubuğu ve o anki dosya adı; uydurma yüzde yok.
- **Sınır:** işlem sürerken pencere Esc ile kapanmaz; hata olursa kapanır ve hata görünür.

## Arşivli dosya çalışma dosyası olamaz (v2.488)
- **Kural:** arşivlenen dosya çalışma dosyası olarak açılmaz; Özet, Dosya, Deliller, Süreç ve Rapor onu göstermez.
- **Yükleme:** depoda yalnız arşivli dosya kalsa bile boş yeni çalışma alanı açılır; arşivli veri “Arşiv (N)”de kalır.
- **Geri alma:** “Arşiv (N)” → “Geri al” dosyayı yeniden aktif yapar; veri silinmez.

## Bilirkişi süreç haritası (v2.486)
- **Yer:** soldaki ray → **Süreç**; Özet ekranındaki **Harita →** düğmesi de açar.
- **İçerik:** görevlendirmeden teslime 8 aşama; her aşamada “ne yapılır” listesi, çıktı belgesi ve karar kapısı.
- **Durum:** `flowSteps`'ten gelir; tamamlanan/güncel/engelli sınıfları ve “N/8 tamam”.
- **Şimdi:** ilk tamamlanmamış aşama üstte “ŞİMDİ” kartında; tek tıkla ilgili ekran açılır.
- **Dikey şeritler:** zincirleme muhafaza, süre, gizlilik/KVKK, kalite kontrol.
- **Kaydırma:** sayfa kendi içinde kayar; alt aşamalar (08) erişilebilir.
- **Dosya değişimi:** yeni dosyada harita sıfırdan çizilir; arşivli/eski dosyanın durumu gösterilmez.
- **Sınır:** çalışma rehberidir; rapora girmez ve üç çıktıyı etkilemez.

## Dosya akışı görsel zaman çizgisi (v2.425)
- **Görsel:** 8 adımı bağlayan dikey çizgi, ilerleme çubuğu, “N/8 tamam”.
- **Durum:** tamamlanan yeşil tik, sıradaki mavi vurgu, eksik/engel altın uyarı; metin de yazar.
- **Erişilebilirlik:** progressbar + aria-valuenow, aria-current.
- **Sınır:** panel yazdırılmaz, rapora girmez; renkler token.

## Dosya akışı rehberi ve hazırlık uyarıları (v2.424)
- **8 adım:** künye → fizikî dosya → açma/sayım → edinim → çözümleme/kontrol → rapor → üst yazı/teslim → arşiv.
- **Veriden durum:** teslim/materyal/ortam/bölüm/engel sayıları; adıma tıklayınca ilgili ekran/çekmece.
- **Uyarılar:** teknik ortam boş, 0 bayt kayıt, UYAP alındısı yok.
- **Sınır:** panel rapora girmez; arşiv adımı yalnız yol gösterir.

## Açma/kapatma tutanağı ve materyal bağı (v2.423)
- **Yeni bölüm:** “Zarf/Ambalaj Açma, Kapatma ve Mühürleme Tutanağı”; kök açma/kapatma + materyal bazında açıldı/kapatıldı/yeni mühür.
- **Veri:** `closedAt/closedBy/closedWitness/newSeal/closingNote`; materyale `diskId`.
- **Bağ:** USB-01 → o ortamdaki KAYIT-01, KAYIT-02…; teslim tablosunda “İLGİLİ KAYIT”.
- **Sınır:** veri yoksa bölüm çizilmez; yeni mühür eski mührün yerine geçer, ikisi de korunur.

## Rapor künyesi ve delil zinciri (v2.422)
- **Künye:** raporun ilk bölümünde mahkeme/merci, dosya no ve taraflar/vekiller; rapor üst yazıya bakmadan anlaşılır.
- **Delil zinciri kronolojisi:** teslim, açma, edinim, çözümleme, rapor, iade ve UYAP takdimi tarih sırasıyla; yalnız kayıtlı zamanlar, eksik “—”.
- **Kontrol/onay özeti:** bulgular girişinde onaylı/anlaşılmadı/belirsiz/yeniden dinle/kontrol bekleyen sayıları.
- **Edinme:** YÖNTEM hücresinde write-blocker ve salt-okunur bilgisi.

## Uçtan uca denetim düzeltmeleri (v2.421)
- **Tümünü aç:** tüm bölümleri açar, belge eklerinden çıkarır ve gömülü bilgileri rapora katar. Aynı içerik hem raporda hem EK-2… dosyasında bulunmaz.
- **Üst yazı tek indirme:** EK-2… varsa onay ister; tam set için “Tüm belgeler (ZIP)” önerilir.
- **Envanter ağacı:** ses ve video materyalleri `materialId` ile takma ada çevrilir; ağaç ile teknik tablo aynı KAYIT kodunu gösterir.
- **Fizikî materyal:** sütun adı “FİZİKÎ DURUM”.
- **Sınırlılık:** 0 bayt (boş/bozuk) dosya ve rapora dahil edilmeyen gömülü bilgi açıkça yazılır.

## Deliller: kaynak odaklı giriş (v2.468)

- **Sekme adı:** “Ses” → **Deliller**; sayfa açılışında üstte **kaynak paneli**, altında **kayıt listesi + deşifre alanı** gelir.
- **Kaynaklar:** Deliller sayfasının üstündeki **Kaynaklar** panelinde (v2.503); fizikî materyal, dijital ortam, UYAP/elle, envanter ve kaynak özeti aynı panelde. Ayrı diyalog yoktur.
- **Fizikî materyal:** panelden **Fizikî dosyaya git** → materyal kartında **“Delil paketini yükle ve bağla”**; paket kaleme otomatik bağlanır (`linkPhysicalItemToDisk`), boş etiket/seri/kapasite doldurulur; kullanıcı değeri ezilmez.
- **Diğer kaynak:** elle dosya, **UYAP / elektronik erişim**, e-posta, bulut; kaynak türü ekleme sırasında sorulur. **UYAP’tan kayıt ekle** türü ön seçer.
- **Yedek yol:** fizikî kalem yoksa “Delil paketi yükle” **Diğer kaynak** altında kalır.
- **Kaynak özeti (v2.469):** fizikî kalem sayısı (bağlı/bağsız), dijital ortam sayısı ve kayıt kaynak dağılımı; seçili kaydın başlığında **“Kaynak: …”** yazar.
- **UYAP akışı (v2.470):** İş akışı 2. adım **“Fizikî teslim / UYAP”**; UYAP kaydı varsa “N UYAP kaydı”; fizikî materyal yoksa 3. adım **“Gerekmiyor (UYAP)”**, 4. adım **“UYAP erişimi”**.
- **Yerleşim (v2.504):** kaynak paneli Deliller’de kalan yüksekliği alır; kayıt listesi + deşifre alanı İnceleme’dedir. Dar ekranda tek sütun.
- **Rapor hazırlığı (v2.473):** görevlendirme kapsamı/sınırları, teknik inceleme konusu, cevapsız soru, boş teknik sınırlılık, kapalı KÜNYE ve kapalı kritik bölüm de denetlenir. Hazırlık satırındaki **git ›** boş sayfa açmaz: fizikî kalem/ortam Dosya çekmecesine, teknik ortam Rapor Alanları’na, UYAP alındısı Teslim penceresine, inceleme sorusu Sorular sekmesine gider. “Hazır” çipi ile rapor öncesi kontrol bandı aynı gerçeği söyler.
- **Rapor dili (v2.474):** çözümleme uyarısı türlere ayrılır (`decode`, `model`, `filler`, `no-speech`, `no-text`, `windows`). 0 bayt/okunamayan dosyada ham teknik hata ve “henüz” yazmaz; “Değerlendirme notu:” ile resmî cümle basılır, biçim “Belirlenemedi” olur.
- **Kapsam boşluğu (v2.475):** deşifrede her boşluk satırında **Git** (konumla), **Dinle** (4 sn önizleme) ve **Bölüm ekle** (boş bölüm, metni uzman yazar) vardır. Boşluk otomatik bölünmez; “konuşma yok” sayılmaz. Ses yüklenmemişse Git/Dinle sessiz kalmaz, nedenini söyler.
- **Sonuç dili (v2.477):** gerekçeli sonuç ve bulgular girişinde “0 tanesi…” gibi sıfır sayımlar yoktur. “Bölümlerin tamamı dinlenerek incelenmiştir” veya yalnız gerçekleşen durumlar yazılır; otomatik çözümleme taslağı kalan bölüm ayrıca belirtilir. Tam kapsamda “Sesin tamamı bölümlere ayrılmıştır.” denir.
- **Sınır:** rapor metni değişmez; `uyap` ortam türü köken tablosunda görünür.

## Maddi unsurlar ve dosya envanteri (v2.420)
- **Maddi unsurlar (v2.478):** ne teslim alındığını özetler: fizikî dosya ve kalemler (tür, etiket, seri, kapasite, mühür, durum). Dijital içerik ve `KAYIT-01…` bağları bu bölümde **gösterilmez**; teslim anında dışarıdan gözlenebilen fizikî bilgi yazılır.
- **Dosya teknik envanteri:** “Dijital ortamlar” tablosu (ORTAM · DOSYA · SES · BOYUT · İLGİLİ KAYIT) + tüm dosyaların dizin ağacı + ses dosyalarının teknik tablosu (biçim/kanal/örnekleme/SHA-256). Ağaç **v2.484–v2.485**’te `├─`, `└─`, `│` bağlantılarıyla gerçek dallar hâlinde gösterilir; kök satırı kısadır (`■ Dijital ortam 1 · model`) ve DOCX/UDF’te monospace yazılır. Fizikî kalemle eşleşen ortamda model/seri tekrar edilmez; “fizikî kalem 1” atfı verilir.
- **Gizlilik:** ağaçtaki ses dosyaları takma adla (KAYIT-01…) yazılır; “Raporda kayıt adları” ayarına uyar.
- **Kalem ↔ ortam bağı:** Dosya teknik envanterinde her dijital ortam “fizikî kalem: 1. …” diye yazılır. İş akışının 4. adımı ve rapor hazırlığı eşleşmemiş kalem/ortam varsa “bağsız” uyarısı verir (öneri; engellemez).
- **Sınır:** ağaç 80 satırda kesilirse “tam liste delil paketindedir”; paket dışı elle yüklemede “dizin ağacı yok” denir.

## Delil edinme bilgisi ve tekrar temizliği (v2.419)

- **Kalıcı panel:** Kayıt bilgileri → “Delil edinme (paket beyanı)” ortam (model/etiket/seri/kapasite), kopya türü, araç, write-blocker, operatör, alınma, paket doğrulaması, paket/dosya yolu ve dosya zamanlarını gösterir. Paket dışı kayıtta “edinme tutanağı yok” der.
- **Tek sahiplik:** ortam etiketi yalnız “Kayıt kökeni”nde; model/seri yalnız “Delil edinme”de. Aynı değer iki tabloda tekrarlanmaz.
- **Adlar:** “DELİL ORTAMI” kaynak disk/USB/SD’dir (kayıt cihazı değil); “PAKET DOĞRULAMASI” SHA-256 paket kontrolüdür; kayıt cihazı/tarihi “(beyan)” etiketlidir.
- **Dosya zamanları:** Delil edinme ve doğrulama bölümünde ayrı tablo (KAYIT · OLUŞTURULMA · DEĞİŞTİRİLME · ERİŞİM); kayıt zamanı değildir; sütunlar kapatılabilir. Yalnız dosya zamanı varsa bölüm yine çizilir.
- **Çözümlenemeyen kayıtlar (v2.482):** 0 bayt/okunamayan kayıt bulgularda tam kayıt bölümü açmaz; bulguların sonunda “Çözümlenemeyen kayıtlar” tablosunda KAYIT + neden yazar. Kayıt envanterde ve teknik sınırlılıklarda kalır; gizlenmez.

## Gömülü dosya bilgileri (v2.418)

- **Okunan biçimler:** MP4/M4A `mvhd`/`©day`/`©too`; ID3v2.2 (`TYE`/`TDA`/`TIM`/`TSS`), ID3v2.3 (`TYER`/`TDAT`/`TIME`/`TSSE`), ID3v2.4 (`TDRC`/`TDEN`/`TDRL`/`TSSE`); WAV `bext` ve `LIST-INFO` (ses verisinden **sonra** yazılmışsa kuyruk taramasıyla); streaming/RF64/BW64 WAV; FLAC Vorbis `DATE`/`ENCODER`. Konteyner **bayt imzasından** tanınır; uzantıya güvenilmez.
- **Okuma durumu:** `Kayıt bilgileri → Gömülü metadata` satırı “Okunmadı” / “Okundu (WAV) — dosyada gömülü metadata bulunamadı” / “kayıt: … · okundu …” ayrımını yazar. “Dosyadan oku” düğmesi her zaman yeniden okur.
- **Otomatik tamamlama:** `embedded.reader` sürümü eskiyse dosya açılışında ve çözümleme sırasında bir kez yeniden okunur; sonuç işlem günlüğüne yazılır.
- **Rapor:** “Dosyaya gömülü bilgiler” bölümü **varsayılan açık**; 6 sütun: KAYIT · KAYIT ZAMANI (beyan) · KODLAMA ZAMANI (beyan) · SÜRÜM (beyan) · YAZILIM (beyan) · KAYNAK. Bilinçli kapatma `report.embeddedExplicit` ile korunur.
- **Sınır:** Etiket **beyandır**, doğrulanmış kayıt zamanı değildir; kullanıcı beyanı alanlarına otomatik yazılmaz. RIFF tarihi `2024:05:01` doğru çözülür (`metaDateMs`); dosya zamanıyla çelişki uyarısı 1 gün toleransla çalışır.

## Çözümleme sonrası otomatik hazırlık (v2.417)

- **Ayarlar → Model → Otomatik ölçüm** (varsayılan açık): çözümleme bitince seviye/kırpılma, gürültü tabanı, SNR, bölüm sessizliği ve konuşmacı varsa perde ölçülür. Ses **bir kez** çözülür; sonuç işlem günlüğüne yazılır; hata ölçüm panelinde ve günlükte görünür.
- **Gömülü bilgileri rapora dahil et** (v2.418’den beri varsayılan açık): dosyadan okunan etiket raporda görünür; bilirkişi kapatabilir.
- **Anonim konuşmacı ön-ataması** (varsayılan kapalı): boş bölümleri S1/S2… gruplarına ayırır; kimlik tespiti değildir; ilk seferde yaklaşık 97 MB model indirir. Mevcut atamalar korunur.
- **Geçersizleştirme:** bölüm zamanı değişince sessizlik ve perde; konuşmacı değişince perde sıfırlanır; gerektiğinde yeniden ölçülür.
- **Sınır:** spektrogram “incelendi” beyanı, bölüm onayı, sorular/cevaplar ve uzman metinleri otomatikleştirilmez.

## Doğrulama özeti (v2.416)

- **Yer:** Rapor → Kontrol sekmesinde, “Rapor hazırlığı” kartının üstünde.
- **Bölüm durumu:** toplam bölüm, onaylı, kontrol bekleyen, belirsiz, anlaşılmadı.
- **Metin değişikliği:** değişiklik yapılan, değişmeyen, yalnız biçim değişti, ilk metin yok, metin yok.
- **En çok değişen bölümler:** değişen kelime sayısına göre ilk 5; tıklanınca ilgili bölüme gider.
- **Tutarlılık:** terim yazım farkı, konuşmacı kodu çakışması, zaman sorunu, kapsam ve bölümlenmemiş aralık.
- **Sınır:** rapora girmez; bir değerlendirme notu değildir. İlk metin yoksa karşılaştırma yapılamaz; yalnız son metin vardır.
- **Nöbetçi:** `birim`, `tasarim` ve `surum` testleri kartı, yasaklı sözcükleri ve belge/yardım kapsamını denetler.

## WER kaldırıldı (v2.415)

- **Rapor:** “Kelime Hata Oranı Ölçümü (WER)” bölümü, WER tablosu ve sütunları kaldırıldı. Rapor **24 → 23 bölüm**; gövde sırası **23 → 22**.
- **Arayüz:** Ses kartındaki WER referans paneli ve “WER (referans)” ölçüm çipi kaldırıldı. Ölçüm çipleri **5 → 4**.
- **Otomatik taslak:** Sınırlılık/sonuç taslağındaki “kelime hata oranı hesaplandı” cümlesi kaldırıldı.
- **Veri:** `asrText` (modelin ham çıktısı), `transcribedWithModel` ve `transcribedAt` korunur. `expectedText` / `referenceSegments` eski veri olarak saklanır; arayüzden kaldırılır.
- **Gerekçe:** WER model benchmark’ıdır; 56.12 deşifre raporunun bulgusu değildir. Uzman doğrulaması esastır; bağımsız referans yoksa WER zaten ölçülemez.
- **Nöbetçi:** `surum-testi` WER bölümünün, tablo tanımının ve metin/fonksiyon adlarının geri gelmesini engeller.

## Temizlik, belge tazeliği ve ölü metin (v2.414)

- **Ölü rapor metinleri silindi:** v2.411–v2.413'te kaldırılan kapak, künye, özet, inceleme özeti ve son kontrol listesinden kalan 28 metin anahtarı `REPORT_TEXT`'ten çıkarıldı; kaldırılan ASR tablosunun ölü `reportAsrRows` üreteci de silindi. Görünür davranış değişmedi.
- **Metin envanteri düzeltildi:** üretici artık `defaultTextFor('...')` ve alias haritaları gibi dolaylı erişimleri sayar; aktif metinleri yanlışlıkla “Kullanılmıyor” göstermez. Kaldırılmış 12 anahtar gruptan çıkarıldı; kaynakta olmayan grup anahtarı testi kırar.
- **Ayar etiketleri:** “Ek · dayanaklar” ve “Ek · son kontrol listesi” yerine rapor/belge konumları yazıldı.
- **Demo paketi:** 36 → 24 bölüm; kaldırılmış bölüm anahtarları ve ölü `report.fields` verisi temizlendi. `OKUBENI.md` güncel yapıyı anlatır. (v2.415'te WER çıkınca 23.)
- **Sürüm notları:** uygulama içi 320 not 41'e indirildi (son 40 + kritik v2.87); eskiler `docs/ARSIV/SURUM_NOTLARI_ARSIV.md` içinde. `app.js` ~147 KB küçüldü.
- **Belgeler:** README, OZELLIKLER, DELIL_EDINME ve BILINEN_SORUNLAR güncel davranışla eşlendi; tarihsel planlar `docs/ARSIV/` altına taşındı.
- **Nöbetçi:** `surum-testi` silinen 28 metin anahtarının geri gelmesini; `metin-envanteri` kaynakta olmayan grup anahtarını denetler.

## Rapor içi ek katmanı kaldırıldı (v2.409)

- **Tek gövde:** Rapor içinde ayrı “Rapor eki 1…N” katmanı **yoktur**; tüm bölümler tek gövde listesinde çizilir. `REPORT_ANNEX_DEFS`, `annexPlacement`, `layout.annexes/annexOrder/annexMeta` ve `reportAnnex*` üreticileri kaldırıldı.
- **Eski dosya göçü:** `annexPlacement` içindeki bölümler açılırken **gövdeye** döner; arşivli bölüm ve üst yazı bölüm ekine ait bölüm açılmaz. `annexMeta` içindeki özel ek **metni** serbest bloğa taşınır (içerik kaybı yok).
- **Üst yazı belge ekleri korunur:** EK-1 rapor, EK-2… bölüm/serbest ek ayrı belge olarak çalışmaya devam eder.
- **Temizlik:** “Künye alanları” listesindeki ham `annexList` alanı, “Rapor içi ekler” ipucu ve yardımdaki rapor içi ek anlatımı kaldırıldı.
- **Nöbetçi:** `surum-testi` kaldırılan adların geri gelmesini; `rapor-tutarlilik-testi` eski dosya göçünde üç çıktıda içerik kaybı olmamasını denetler.

## Yardım ve belge tazeliği (v2.408)

- **Yardım metni ayrı modülde:** `assets/help-content.js`; `index.html` yalnız boş
  kabuk taşır. Yardım penceresi açılışta doldurulur.
- **Yardım yalnız güncel davranışı anlatır:** 207 “Son değişiklikler (vX)”
  bölümü `docs/ARSIV/YARDIM_GECMISI.md` dosyasına taşındı; sürüm etiketi kalmadı.
- **Nöbetçi:** `surum-testi` yardımda tarihçe, `(vX.Y)` etiketi, 50’den çok
  bölüm ve 70 KB üstü boyut ararsa kalır.
- **Belge tazeliği:** `docs/CSS_BORCU.md` güncel ölçüm ve eşiklerle hizalandı;
  `AGENTS.md` `scrollIntoView` istisnaları ve `app.js` tarifi düzeltildi.

## Kod ve belge temizliği (v2.407)

- **Görünür davranış değişmedi.** Kullanılmayan 16 fonksiyon ve 18 rapor metni
  kaldırıldı; rapor/ekran/çıktı aynı metni üretmeye devam eder.
- **Tek kaynak başlıklar:** bölüm başlıkları yalnız `REPORT_SECTION_DEFS`ten
  okunur; `REPORT_TEXT` içinde ikinci başlık kopyası tutulmaz.
- **Belge tazeliği nöbetçisi:** `surum-testi` [13]/[14] ölü isimleri ve plan
  belgelerinin sürümünü denetler.

## Çoklu bölüm eki (v2.394)

- Üst yazı → **Belge ekleri** → **＋ Bölüm eki**: grup adı sorulur (öneri listesi: Kapsam ve Yöntem · Delil ve Köken · Bulgular ve Deşifre · Ölçümler ve Konuşmacılar · Değerlendirme ve Sonuç · Teknik Ayrıntı · Tutanak ve Kayıtlar) ve aynı bölüm listesinden seçim yapılır. **Birden çok bölüm eki** (EK-2, EK-3, EK-4…) oluşturulabilir.
- **Yeni dosyada varsayılan grup YOKTUR:** Bölümler ana raporda açık başlar. **Varsayılan gruplar** düğmesi bölümleri önerilen grup adlarıyla (Kapsam ve Yöntem, Delil ve Köken, Bulgular ve Deşifre, Ölçümler ve Konuşmacılar, Değerlendirme ve Sonuç, Tutanak ve Kayıtlar) **EK-2…** olarak ayırır. Arşivli bölüm varsayılan gruba girmez. Gereksiz grubu silince bölümleri rapora döner (onay + Ctrl+Z).
- **Grup önerisi tooltip'te:** Rapor iskeletinde bölüm başlığının ipucunda ve ek düzenleyicideki bölüm seçeneklerinde **“Önerilen grup: …”** yazar.
- **Tek sahip:** Bir bölüm aynı anda ya raporda ya **tek bir** bölüm ekinde bulunur. Yeni eke alınınca diğer ekten çıkar; ekten çıkarılınca başka ekte değilse rapora döner; ek silinince bölümleri rapora döner.
- **Otomatik “Teknik Bilgiler” eki YOKTUR.** Yeni dosyada bölümler ana raporda açık başlar; varsayılan grupları isteyen düğmeyle oluşturur. Eski dosyadaki EK-2 korunur; `×` ile kaldırılabilir.
- **EK-1 dosya adı birliği:** Rapor tek başına indirilince de `EK-01_Bilirkisi_Raporu_<no>_<tarih>` adını alır; ZIP içiyle aynıdır.
- Numaralar sıraya göre bitişiktir (EK-1 sabit); üç çıktı (HTML/DOCX/UDF) aynı EK içeriğini üretir.


## Bilirkişi unvanı (v2.391)

- Dosya bilgileri → Bilirkişi künyesi → **Unvan** (ör. Bilirkişi, Doç. Dr.). Boşsa gösterimde **“Bilirkişi”**.
- **Rapor imza bloğunda unvan**, künyede **uzmanlık alanı** (56.12) yazar; künyeye “BİLİRKİŞİ UNVANI” satırı eklendi.
- **Üst yazı imza unvanı** boşsa dosyadaki unvanı kullanır; alandan ezilebilir.
- Üç çıktı (HTML/DOCX/UDF) aynı metni üretir; eski dosyalarda unvan yoksa “Bilirkişi” görünür.

## Bölüm arşivi (v2.389)

- Kullanılmayan bölüm **çalışma listesinden çıkarılır** (Düzenle → “Bu bölümü arşive al”); raporda, üç çıktıda ve üst yazıda **kullanılmaz**.
- **Silme değildir:** ses, deşifre, ölçüm ve kanıt yerinde kalır; **Arşiv (N)** panelinden **Geri al** ile listeye döner (kapalı başlar).
- **Yeni dosyada** hiçbir bölüm arşivde değildir; tüm bölümler açık ve ana raporda başlar. Veri yoksa bölüm çizilmez. Kullanıcı istemediği bölümü tek tek arşive alır.
- Profil/birleştirme arşivi açamaz; arşiv paketle taşınır, yenilemede korunur, revizyona girer.

## Üst yazı yeniden yapıldı (v2.387)

- Üst yazı **ayrı belge**dir; rapor onun **EK-1**'idir. Ekran: **A4 kâğıt** + sağ **çekmece** (Bilgiler · Belge ekleri).
- **Kendi yazdırma ayarı:** 15 mm kenar; rapor başlığı/alt bilgisi ve sayfa numarası **basılmaz**; ekrandaki A4 yüksekliği yazdırmada sayfa taşırmaz.
- **Gerçek sayfa sayısı** çekmece başlığında (`Hazır · N sayfa`); kâğıt A4 oranındadır.
- **Belge ekleri:** EK-1 rapor · **bölüm eki** (raporun **herhangi** bir bölümü ayrı belgeye taşınır) · **serbest ek**. Bölüm eke taşınınca **raporda kapanır** (tek kopya).
- **Dosya adları:** `UstYazi_<no>_<tarih>`, `EK-01_…_<tarih>`; tek ZIP düğmesi (çift indirme kaldırıldı).
- Eski `reportAnnex` ekleri **bölüm ekine** göç eder; ölü alanlar kaldırıldı.

## Sekiz tekrar bölüm kaldırıldı (v2.413)

- **Kaldırıldı:** inceleme özeti (denetim kaydı), kalite kontrolü, son kontrol listesi, görev alanı dışı beyan, kişisel veri/gizlilik, ses iyileştirme, metne dönüştürme yöntemi, terim listesi.
- **Rapor 32 → 24 bölüm.** Veriler dosyada korunur; yalnız rapora basılmaz.
- **Teslim kontrolü** Belgeler/Teslim penceresinde canlı durur.
- **Temizlik:** `reviewSummaryRows`, `reportQcRows`, `renderReportQc`, kalite ayar paneli ve `transcription` sütun tablosu kaldırıldı.
- **Korunan:** imza bloğu (uzmanlık alanı + tarafsızlık beyanı) ve tablo sütunları ayarı.

## Ön bilgi bölümleri kaldırıldı (v2.412)

- **Kaldırıldı:** rapor künyesi, raporun kısa özeti, içindekiler. Rapor doğrudan **1. bölümle** başlar.
- **Güncel yapı (v2.431+):** künye yeniden ayrı ilk bölüm oldu; kapak ve içindekiler v2.433–v2.434'te isteğe bağlı, numarasız bölüm olarak geri geldi. Yukarıdaki satır v2.412 tarihçesidir.
- **Bilgi korunur:** bilirkişi adı/unvanı/sicil/uzmanlık alanı ve tarafsızlık beyanı **imza bloğunda**; rapor no ve tarih üst/alt bilgide.
- **Temizlik:** `REPORT_FIELD_DEFS` ve künye/özet alan görünürlüğü, “Künye düzeni” biçim seçeneği ve ön bölüm üreticileri kaldırıldı. **Tablo sütunları** ayarı duruyor.
- **Bölüm sayısı 32**; imza bloğu varsayılan açık.
- **Sentetik/demo uyarısı** gövdenin başına taşındı.

## Rapor kapağı kaldırıldı (v2.411)

- **Kapak başlık bloğu basılmaz:** `T.C.` · mahkeme · `ADLİ VE KRİMİNALİSTİK İNCELEMELER` · `BİLİRKİŞİ RAPORU` · `56.12` · parantezli not.
- **Rapor künyeyle başlar:** mahkeme, dosya no, taraflar, bilirkişi, sicil, uzmanlık alanı, rapor no ve tarih korunur; veri kaybı yok.
- **Bölüm sayısı 35:** `cover` anahtarı, `coverLines`/`coverLine` ve `REPORT_FAMILY_LINE` kaldırıldı.
- **Sentetik/demo uyarısı** künyenin başına taşındı (üç çıktıda).
- **Ek/tutanak:** künye/toc/imza kapalı; ana raporda dört köşe üst bilgi görünür.

## Rapor sayfasının dört köşesi (v2.410)

- **Sol üst:** `BİLİRKİŞİ RAPORU` · **sağ üst:** `RAPOR NO` · **sol alt:** `RAPOR TARİHİ` · **sağ alt:** `Sayfa N / M`.
- **Kaldırıldı:** üst bilgide `Dosya No`, alt bilgide `56.12` uzmanlık alanı. Bu bilgiler **künyede** durur; veri kaybı yok.
- **Tek kaynak:** `reportChrome(c)`; HTML `@page` margin box, DOCX `header1.xml`/`footer1.xml` ve ekran şeridi aynı metni okur.
- **Boş alan uydurulmaz:** rapor no/tarih yoksa köşe boş kalır. Ek/tutanak belgelerinde kapak başlığı basılmaz.
- **Üst yazı** kendi standardını korur (Dosya No / ÜST YAZI / uzmanlık / sayfa).
- **UDF:** sayfa üst/alt bilgisi yok (şemada doğrulanmış alan yok); taklit edilmez.

## Kurumsal belge tasarımı (v2.386)

- **Üst/alt bilgi:** v2.410 dört köşe düzeni (yukarıda); 8–9 pt koyu gri, ince çizgi. DOCX `PAGE`/`NUMPAGES`, HTML `@page` margin box (`counter(page)`).
- **Kapak:** ayrı kapak başlık bloğu **yok** (v2.411); rapor doğrudan dört köşe üst bilgi + künye ile başlar.
- **Künye:** iki sütunlu sade (varsayılan) / klasik tablo; uzun alanlar tam genişlik; bilgi kaybı yok.
- **Tablo:** nötr gri (varsayılan) / koyu mavi; seçim Rapor → Ayarlar → Biçim.
- **UDF:** üst/alt bilgi yok (şemada doğrulanmış alan yok); taklit edilmez. Ayrıntı: `docs/BELGE_TASARIM_STANDARDI.md`.

## Deşifre tablosu satırları ve DOCX XML güvenliği (v2.385)

- **Her kayıt yeni sayfadan.** DOCX’te kayıt başlığından önce sayfa sonu; deşifre tablosu sayfa dibinde başlamaz, satır kaybı oluşmaz. Başlık satırı `tblHeader` ile yinelenir, satırlar `cantSplit`.
- **XML güvenliği.** `xesc` XML 1.0 dışı kontrol karakterlerini atar; `docxDocument` `document.xml`’i yazmadan önce DOMParser ile doğrular. Bozuk çıktı indirilmez, neden söylenir.

## Belge akışı: boş sayfa, tablo notu, kısa durum (v2.384)

- **Kısa bölümler akar.** Zorunlu sayfa sonu yalnız **findings** (bulgular/transkript) ve **conclusion** (sonuç); ilk dört bölüm ve materyal tutanağı aynı akışta. “Tek paragraf kalan sayfa” oluşmaz.
- **Tablo notu tabloyla kalır.** `wTable(..., {keepLast:true})` son satırı izleyen nota bağlar; `wP(..., {keepLines:true})` notun sayfa arasında bölünmesini önler. Envanter gibi dış notlu bloklar `recordBlockXml(..., {noteAfter:true})` kullanır.
- **Belirsiz okuma:** kanıt tablosunda kısa **“Belirsiz okuma”**; iki okuma ve seçim tablo altındaki **“Belirsiz okumalar”** notunda tam yazılır (`reviewTableText`, `ambiguousSegmentNotes`). Belirsizlik gizlenmez.

## Rapor okuma metni, konuşmacı tablosu ve sayfa düzeni (v2.383)

- **Okuma metninde kontrol durumu görünür (v2.483 sadeleşti).** Gruplama konuşmacı **ve** kontrol durumuna göre yapılır; onaylı ve onaysız metin aynı paragrafta birleşmez. Blok başlığı yalnız **konuşmacı adı**; 1’den çok bölüm varsa “2 bölüm”; yalnız onaylı değilse `Anlaşılmadı · Belirsiz okuma · Yeniden dinlenecek · İnceleme bekliyor` yazar. Onaylı bölümlerde durum etiketi tekrarlanmaz. Zaman aralıkları **Rapor → Ayarlar → Rapora giren içerik → “Okuma metninde zaman aralıkları”** ile açılır (varsayılan kapalı). Ayrıntılı zaman/onay tablosu Bulgular bölümündedir. Metin **silinmez**; yalnız okunabilirlik artar.
- **Konuşmacı tablosunda kısa kayıt adı.** KAYIT ve BÖLÜM/NOT sütunları `Kayıt 1`, `Kayıt 2` yazar (`speakerReportRows`, `speakerDurationReportRows`); tam dosya adları tablonun altındaki **KAYIT NUMARALARI** satırındadır (`speakerRecordLegend`). Rol (Davacı/Davalı) ve başlık sözcükleri ortadan bölünmez.
- **Word/PDF sayfa düzeni.** İÇİNDEKİLER kendi sayfasından başlar; bölüm başlığı + giriş cümlesi + tablo aynı sayfada kalır (DOCX `w:keepNext`; HTML yazdırmada `break-after: avoid`).
- **Teslim kontrolünde tarih tutarlılığı.** “Kalan gün” **rapor tarihine** göre hesaplanır; “13 gün / 14 gün” çelişkisi olmaz.

## Arayüz düzeni (v2.27–v2.31)

- **Dar ikon rayı** (68px): Özet · Dosya · Deliller · İnceleme · Rapor. Aktif öğe altın
  çizgiyle işaretlenir; ses kaydı sayısı rozet olarak görünür.
- **Üst bar:** çalışma dosyası seçici, sayfa başlığı, kayıt durumu, içe/dışa
  aktarma düğmeleri her an görünür.
- **Künye düğmesi (v2.167):** dosya seçicinin yanındaki **✎** her görünümden
  dosya bilgilerini tek tıkla açar; kapatınca aynı görünümde kalırsınız.
- **Alt durum çubuğu:** dosya · kayıt sayısı · bölüm sayısı · denetim yüzdesi ·
  yüklü model ve çalışma birimi (GPU/CPU).
- **Sağ çekmeceler:** Ayarlar (model, toplu çözümleme, depolama) ve Dosya
  bilgileri. Çalışma alanı kapanmaz; aynı anda yalnızca biri açılır; Esc, ×
  veya karartmaya tıklayarak kapanır.
- **ⓘ ipuçları:** "nasıl çalışır" türü açıklamalar başlık yanındaki ipucunda;
  kritik uyarılar (mesleki sınır, denetlenmemiş bölüm, dolgu/çöp) görünür kalır.
- **Rapor tam ekran:** kabuk gizlenir; "← Çalışmaya dön", "Yazdır", "UDF indir".
- **Duyarlı:** ≤900px etiketler gizlenir; ≤640px ray alt sekmeye döner.
- **Odak modu** ikon olarak ray altında; Esc ile çıkılır.

## Bölüm düzenleme (v2.60–v2.76)

- **İki sütunlu bölüm detayı:** sol = dalga/zaman/konuşmacı/gözlem, sağ =
  metin (asıl iş, tam yükseklik), alt = onay + araçlar.
- **Bölüm dalgası:** bölümün ±0,5 sn penceresi. **Sınırı sürükle** = B/S
  sınırı, **Shift+sürükle** = görünümü kaydır (pan), **tekerlek** = zoom,
  **düz tıkla** = yalnız konuma git, **Alt+tıkla** = en yakın sınırı taşı.
  İmleç zamanı üstte yazılır (`00:00:18.000`).
  v2.78'de düz tıklama sınırı **sessizce taşıyordu**; uzman dinlemek için
  tıkladığında bölme çizgisi bozuluyordu. Artık tıklama sınırı taşımaz.
- **A–B dinleme döngüsü (v2.78):** dalgada A ve B noktaları belirlenir,
  **🔁 Döngü** ile aralık tekrar tekrar dinlenir. Döngü **yalnız oynatmayı
  sarar**; bölüm sınırlarına dokunmaz ve kayda yazılmaz (oturumluktur).
- **✂ Böl:** aktif bölümü imlecin olduğu yerden ikiye ayırır. **Metin yeniden
  çözümlenmez**; kesim noktasına göre paylaştırılır (kelime zamanlaması varsa
  tam, yoksa kelime sınırından tahmin). Bölünen iki bölüm de "Kontrol
  bekliyor"a döner.
- **↻ Bu aralığı çözümle:** yalnız o bölümün başlangıç–bitiş aralığını ses
  dosyasından kesip modele verir. Diğer bölümlere dokunmaz. Metin kaybolduysa
  geri getirir; eski metin geçmişe yazılır. **Görünür ilerleme (v2.824):**
  iş başlayınca ekranın altında kalıcı şerit çıkar (model hazırlanıyor · ses
  hazırlanıyor · metin üretiliyor · kaydediliyor); model indirmesinde yüzde ve
  dosya sayısı yazar. Bölüm satırında "çözümleniyor…" rozeti görünür. Seçili
  model yüklü modelden farklıysa neden başlamadan söylenir. Aynı bölüme ikinci
  basış işi bozmaz; sayfa iş sürerken yeniden yüklendiyse açılışta "önceki
  çözümleme tamamlanmadı" uyarısı çıkar. **Hedefli tazeleme (v2.826):**
  çözümleme bitince tam sayfa/liste yeniden çizilmez; yalnız bölüm satırı,
  durum bölgesi, filtre sayaçları ve açık detay güncellenir. Oynatıcı, dalga,
  metin imleci ve kaydırma konumu korunur. **Bölüm silme / önceki bölümleri
  geri yükleme (v2.827):** tam kart çizilmez; yalnız liste, panel, durum ve
  sayaçlar tazelenir. Arka plan gömülü metadata okuması da tam kart çizmez.
  Yeniden çözümleme sonrası değişen satır kısa süre vurgulanır.
- **Alt+Ç — aktif bölümü yeniden çözümle (v2.829):** sağ tık/⋮ menüsündeki
  “↻ Bu aralığı çözümle” ile aynı işi fare menüsü açmadan yapar. Dinle →
  sorun varsa Alt+Ç → metni düzelt → onayla akışında menü aramayı kaldırır.
  Metin alanında yazarken çalışmaz; Alt+1…9 gibi klavye moduna bağlıdır.
  Onay sorusu, geri alma, ilerleme şeridi ve hedefli tazeleme aynen korunur.
- **Yeniden çözümleme sonrası odak (v2.833):** **Alt+Ç** ile başlatılan
  çözümleme bitince deşifre metni alanı odaklanır ve imleç sona gelir;
  hemen yazmaya başlanır. Odak başka bir yazma alanındaysa, bir pencere
  açıksa veya kullanıcı başka bölüme geçtiyse odak çalınmaz. Fare
  menüsünden başlatılan çözümlemede odak değişmez.
- **Yeniden çözümleme onayı (v2.832):** `Alt+Ç` veya “↻ Bu aralığı
  çözümle” yalnız **korunacak metin** varsa onay sorar. Metin boşsa,
  yalnız makine çıktısıysa veya durum **Kontrol bekliyor** ise doğrudan
  başlar. Elle düzenlenmiş (`textRev`/geçmiş), onaylanmış, anlaşılmadı /
  yeniden dinle / belirsiz okuma kararı verilmiş ya da ikinci göz önerisi
  olan metinde onay istenir. Geri alma, ilerleme şeridi ve hedefli tazeleme
  değişmez.
- **Ctrl+Alt+1…9 — metin alanından konuşmacı ata (v2.831):** deşifre metni
  alanında yazarken **Ctrl+Alt+1…9** (Mac’te Cmd+Alt+1…9) aktif bölüme o
  sıradaki konuşmacıyı atar; odak metin alanında kalır. `Alt+1…9` metinde
  çalışmadığı için metinden çıkmak gerekmez. Yalnız metin alanında ve
  Serbest/Düzenle/İncele modlarında çalışır; AltGr karakterleriyle
  karışmaması için AltGraph durumu elenir. Atama anında liste ve detay
  yerinde güncellenir; ses yeniden çözümlenmez.
- **Ctrl+Enter — metin alanından onayla (v2.830):** deşifre metni alanında
  yazarken **Ctrl+Enter** (Mac’te Cmd+Enter) aktif bölümü onaylar ve
  sonraki bölüme geçer. **Esc + 1** veya satıra tıklama adımı kalkar. Yalnız
  metin alanında çalışır; **Oku** ve **Zaman** klavye modlarında karar
  üretmez. Metin değiştiyse durum yine **Kontrol bekliyor** olur; onay
  bilirkişinindir, ikinci göz kullanamaz.
- **Açılışta son bölüm (v2.828):** sürüm güncellemesi/sekme yenilemesinden
  sonra etkin bölüm korunur ve liste doğrudan o satıra kaydırılır.
- **Deşifre metin alanı (v2.828):** odakta görünen “Düzenleme · Ctrl+Enter onayla · F8 oynat ·
  Esc çık” ipucu için üst satırda yer ayrılır; metin alanı kaymaz. Kulakçıktan
  ayarlanan yükseklik `data-ta-fixed` ile korunur; yazarken/çizimde sıfırlanmaz,
  “Deşifre metni” etiketine çift tık sıfırlar.
- **Sonrakine ekle:** aktif bölümü sonrakiyle birleştirir; metinler boşlukla
  birleşir.
- **Paragraf oluştur:** ardışık ve aynı konuşmacıya ait bölümleri toplar.
- **Metin geçmişi:** bölüm başına son 10 sürüm (`geçmiş (N)` düğmesi).
- **Otomatik çıktı ile düzeltme AYRI (v2.83):** modelin ürettiği ham metin
  `asrText` alanında **değişmez** biçimde saklanır; bilirkişinin düzenlediği
  metin `text` alanındadır. Metin değiştiyse bölüm detayında "Otomatik
  çözümleme çıktısı (değiştirilmedi)" katlanmış bloğu açılır; model kimliği ve
  çözümleme zamanı da görünür. Öncesinde model çıktısı yalnız `history`'de
  kalıyor ve **10 sürümden sonra siliniyordu** — adli açıdan kabul edilemez.
  Eski kayıtlarda alan boştur; uydurma yapılmaz.
- **Hızlı onaya uygun filtresi (v2.80):** sol panelde **Hızlı onaya uygun**
  sekmesi yalnız *gözlemlenebilir* ölçütü geçen bekleyen bölümleri listeler.
  Uydurma bir puan **yoktur**; dışlama nedenleri metinle yazılır:
  anlamlı metin yok, süre geçersiz, çok kısa bölüm (<1,2 sn), model tekrarı,
  üst üste konuşma / anlaşılmaz işareti, öncekiyle çakışan aralık.
- **Toplu onay (v2.80):** `✓ N hızlı onayla` düğmesi **yalnız** bu ölçütü
  geçen bölümleri onaylar; uygun olmayanlara dokunmaz. Geri alınabilir
  (Ctrl+Z), delil günlüğüne yazılır. Onay yetkisi kuralı korunur: ikinci göz
  (yardımcı/gözlemci) bu düğmeyi **görmez**. Toplu onay denetim yerine
  geçmez; uzman listeyi yine de dinlemelidir.

## Geri alma (v2.75)

- **Ctrl+Z** veya üst bardaki **↶ N** düğmesi; son **20 işlem**.
- Kapsam: bölme, bölüm silme, birleştirme, paragraf, kayıt kaldırma, içe
  aktarma, dosya birleştirme, yeniden çözümleme, aralık çözümleme.
- Metin yazarken Ctrl+Z tarayıcının kendi geri almasını kullanır (karakter
  geri alma); belge işlemleriyle karışmaz.

## Depolama (v2.69–v2.73)

- **Dava verisi IndexedDB'de** (tarayıcı kotası ~10 GB). v2.72'ye kadar
  localStorage (5 MB) kullanılıyordu; bir dava bile doldurabiliyordu.
- **Eski veri otomatik göç eder:** localStorage kaydı bulunursa okunur,
  IndexedDB'ye taşınır, büyük kopya silinir.
- **Üst barda kullanım göstergesi:** `Dosya: 5 KB · Model: … · %0 dolu`; tarayıcı tahmini ipucunda ve Ayarlar → Depolama panelinde.
  %70 altın, %90 kalın uyarı. Üzerine gelince kullanılan/kota/kalan.
- **Yedek durumu:** `Hiç yedek alınmadı` / `Son yedek 19.11.2026` /
  `Son yedek … (4 gün önce)` (3+ gün altın uyarı).
- **Depolama dolunca:** büyük uyarı şeridi + "Dışa aktar" düğmesi. Sessiz
  veri kaybı olmaz.
- **Model seçimi hatırlanır** (`akis.model`); her açılışta öneri onu ezmez.

### Depolama yazma/silme hatası görünür (v2.332)

- **Ses yazılamazsa "eklendi" denmez.** `storeBlob` true/false döner; ekleme,
  delil paketi, tekil/arşiv paket, test paketi ve fizikî belge yolları sonucu
  kontrol eder. Yazılamayan ses/belge **role=alert** ile bildirilir ve günlüğe
  yazılır.
- **Kalıcı uyarı:** kayıt detayında `audioPersistWarningHtml` — "oturumda
  çalınır ama yazılamadı" veya "ses bu tarayıcıda yok". Bölümü olmayan kayıtta
  da görünür; önceki sürümde uyarı yalnız bölüm detayının içindeydi.
- **Fizikî belge** yazılamazsa kayıt açılmaz (dosyasız üst veri bırakılmaz).
- **Ses silinemezse "kaldırıldı" denmez (v2.333).** `deleteBlob` true/false
  döner; `discardMaterialMedia` sonucu iletir; `purgeCaseMedia` silinemeyenlerin
  adlarını listeler. Kayıt kaldır · kalıcı sil · test dosyalarını kaldır · fizikî
  belge kaldır yolları sonucu **role=alert** ile bildirir; başarı mesajı yalnız
  silme doğrulandıysa yazılır.
- **Bozuk paket dosyası sessizce atlanmaz (v2.334).** `importArchive` bozuk
  dosyaları `failed[]`'e alır; `akis.rescue.failedImport`'a ham kayıt yazılır ve
  **kalıcı şerit** (`#importFailureBanner`, role=alert) + kırmızı toast ile kaç
  dosyanın geri yüklenemediği söylenir. Sağlam dosyalar alınmaya devam eder.
- **Toplu işlem ve aktarma bildirimleri (v2.335).** `runQueue` başarısız
  kayıtları sayar; sonuç `queueResultText` tek kaynağından yazılır ("N tamamlandı,
  M BAŞARISIZ"), hata varsa **role=alert**. Paketten yükleme hatası da
  **role=alert** ile duyurulur.
- **Rapor künyesi tek bölüm (v2.336).** Ayrıntılı künye bölümü kaldırıldı;
  `coverFields` = “RAPOR KÜNYESİ”. Alanlar `case.report.fields` ile tek tek
  açılıp kapatılır (iskelette “Alanlar · N/M”); kapatılan alan üç çıktıda da
  çizilmez. “Keşif / inceleme tarihi” → **İnceleme tarihi**; uzmanlık alanı
  `DEFAULT_EXPERT_FIELD` tam metniyle gelir; inceleme konusu boşsa **engelleyen**
  hazırlık maddesi; “Raporun ekleri” EKLER’den otomatik; tarafsızlık beyanı
  künyede kapatılabilir; kısa özet süreleri birimli.

## Veri şeması (v3) — tek geçerli yapı

Tüm veri `assets/schema.js` içindeki **v3 şemasına** uyar. Şema ayrı dosyada,
tarayıcıya bağımlı olmayan saf fonksiyonlar olarak durur; üretim ve test aynı
dosyayı kullanır.

- **Kimlik:** dosya, kayıt, bölüm, soru, konuşmacı ve ekip üyesi `id` taşır.
  Referanslar id ile kurulur (ad veya dizi indeksi değil).
- **Kod ≠ etiket:** durum/rol/cinsiyet/ortam kodları ASCII sabittir
  (`pending`, `approved`, `inaudible`…). Türkçe metin tek yerden türetilir.
- **Kalıcı ≠ geçici:** sekme, aktif bölüm, ilerleme gibi oturumluk alanlar
  diske yazılmaz.
- **Delil zinciri:** her işlem günlüğü girdisi `prevHash`+`hash` taşır;
  sonradan değişiklik ve silme tespit edilebilir.
- **Genişletme güvenli:** bilinmeyen alan korunur, eksik alan varsayılanla
  tamamlanır; sıralama/taşıma veri bağını bozmaz.
- **Ortak çalışma (dosya birleştirme):** iki bilirkişi aynı davada
  çalıştığında her biri kendi `.akis` dosyasında ilerler. Üst bardaki
  **⇄ Birleştir** düğmesi gönderilen paketi açar ve **önce ne değişeceğini
  gösterir** (yeni kayıt, yeni bölüm, çakışan bölüm, doldurulacak cevap).
  Birleştirme kimlik (id) ile yapılır; farklı metinler yan yana gösterilir ve
  sessizce ezilmez. Sunucu, hesap veya internet gerekmez; dosya nasıl
  gönderilirse gönderilsin çalışır.
- **İnceleme ekibi:** dosyaya ad, görev, sicil ve kurumla ekip üyesi eklenir.
  Ekip bilgisi rapora girmez; iş bölümü içindir.

Ayrıntılı yapı ve kurallar: [`MIMARI.md`](MIMARI.md).

## Çalışma dosyası yönetimi

- Birden fazla inceleme dosyası; üst bardan dosya değiştirme ve "＋" ile yeni
  dosya. Yeni dosya boş formla açılır; bilgiler yazıldıkça otomatik kaydedilir.
- Dosya bilgileri `localStorage`, ses kayıtları IndexedDB içinde saklanır.
- `.akis` yedek dışa/içe aktarma (dosya bilgileri, sorular, bölümler, teknik
  envanter, SHA-256 ve tüm ses blob'ları).
- Eski MİHENK `.mihenk` yedekleri de içe aktarılabilir (depolama anahtarları
  geriye dönük uyumlu tutulur).

## Dosya tanımı

- Dört merci türü: Hukuk/İdare-Vergi, Ceza, Cumhuriyet Başsavcılığı, İcra.
- Merci türüne göre rapor etiketleri ve rol etiketleri:
  - Dosya numarası: hukuk/ceza/icra "DOSYA NO", savcılık "SORUŞTURMA NO".
  - Taraflar: davacı/davalı, müşteki-mağdur/katılan ve sanık, müşteki/şüpheli,
    alacaklı/borçlu (+ vekil karşılıkları).
  - Konu/tarih: dava, inceleme, soruşturma, takip konusu ve tarihi.
- Bölüm içi ifadeler mercie göre uyarlanır: soruları yönelten merci hukuk ve
  cezada "Mahkemece", savcılıkta "Cumhuriyet Başsavcılığınca", icrada "İcra
  Müdürlüğünce" olarak yazılır. Savcılık dosyasında "mahkemece yöneltilen
  sorular" ifadesi yanlış olurdu.
- Rapor başlığındaki yönelme eki Türkçe ünlü uyumuna göre hesaplanır
  ("MAHKEMESİ'NE", "BAŞSAVCILIĞI'NA", "MÜDÜRLÜĞÜ'NE").
- Görevlendirme tarihi, verilen süre (gün) ve son teslim tarihi alanları.

## Kayıtlar (ses ve video)

- **Kayıt listesi (master–detail):** üstte kompakt kayıt listesi (sıra, dosya
  adı, süre/boyut, durum, kontrol ilerlemesi; sabit yükseklikte, kendi içinde
  kayar), altta yalnızca **seçili** kaydın tam detayı. Böylece çok kayıtlı
  dosyalarda sayfa uzamaz; seçili kayıt çalışma dosyasında saklanır.
- **Kayıt adı kırpılmaz (v2.277):** listede dosya adı üç noktayla kısaltılmaz;
  uzun ad **sarar** (satır, adın uzunluğu kadar uzar). Ad rengi temaya bağlıdır;
  koyu temada da okunur (kontrast 12.7:1). Numara rozeti çok satırlı adda üstte hizalanır.
- **Diğer kaynak → dosya seçme** veya sürükle-bırak; WAV, MP3, M4A, OGG, FLAC, AAC.
- Toplu dosya ekleme.
- Kayıt başına teknik envanter: dosya adı, biçim, boyut, süre, codec, kanal
  sayısı, örnekleme frekansı, bit derinliği, SHA-256 özeti.
- WAV başlığı chunk yürüyerek okunur (sabit offset varsayımı kullanılmaz).
- Canvas tabanlı dalga formu: tıklayarak konuma gitme, bölüm aralıklarının
  görsel işaretlenmesi, oynatma imleci.
- Kayıt kaldırma.
- **Video dosyalarından ses (v2.248):** **Dosya seç** MP4 · MOV · M4V · WEBM ·
  OGV kabul eder. 56.12 kapsamında video konteynerindeki **yalnızca ses** metne
  dönüştürülür; **görüntü incelenmez.** Kartta ve delil günlüğünde bu yazar;
  envanter biçimi "MP4 (video)" gibi görünür. Tarayıcının çözebildiği ses kodekleri
  (AAC/Opus/MP3) desteklenir; çözemezse açık hata verir. (Fizibilite gerçek
  Chromium'da ölçüldü; `birim [100]`.)
  **v2.250:** Bölüm başlığı **"Ses ve video kayıtları"**; video içeren dosyalarda
  raporun envanter notuna *"video dosyalarından yalnızca ses kanalı çözümlenmiştir;
  görüntü incelenmemiştir"* eklenir (üç çıktı aynı metin; video yoksa girmez).

## Konuşma çözümleme (deşifre)

- Tarayıcıda çalışan Whisper modelleri (Transformers.js): temel, küçük, orta,
  large-v3-turbo.
- Kaynak dil Türkçe, görev "transcribe" olarak sabitlenir (çeviri yapılmaz).
- WebGPU algılama; yoksa otomatik WASM (CPU) geri dönüşü.
- **Model önbelleği sürüm güncellemesinde korunur (v2.825):** service worker
  yalnız eski `akis-*` kabuk önbelleklerini siler; model dosyaları
  `transformers-cache` içinde kalır. Durum satırı **“önbellekten yükleniyor”**
  ile **“indiriliyor”**u ayırır; dosyalar bittikten sonra **“model belleğe
  alınıyor”** aşaması yazar. Başarılı çalışma birimi/duyarlılık planı hatırlanır.
- **Bellekten çıkar (v2.825):** yüklü modeli bellekten/VRAM’den çıkarır;
  indirilmiş dosyalar silinmez. İsteğe bağlı **“Sekme arka plana geçince
  modeli bellekten çıkar (30 sn)”** anahtarı VRAM’i boşaltır. Çözümleme
  sürerken çıkarma engellenir. 6 GB VRAM’de Large + llama.cpp/Gemma çakışması
  için kullanılır.
- Kayıtlar 30 saniyelik pencerelere bölünür; her pencere sonunda ilerleme
  kaydedilir, işlem kesintiye uğrarsa kalan bölümler korunur.
- Çözümleme iptal edilebilir.
- Toplu çözümleme kuyruğu: sıralı işlem, genel ilerleme, tahmini kalan süre,
  hatalı kaydı tekrar deneme.
- Dolgu/halüsinasyon tespiti: "(Konuşma)" gibi anlamsız çıktılar işaretlenir.
- Pencere dayanıklılığı: tek pencere hatası tüm kaydı çökertmez.
- Türkçe dışı çıktı olasılığı için dil uyarısı.

## Deşifre editörü

- Zaman damgalı bölümler; başlangıç/bitiş zamanı ve metin düzenleme.
- Konuşmacı etiketi (uzman tarafından girilir; otomatik kimlik tespiti yoktur).
- Dört kontrol durumu: Onaylandı, Kontrol bekliyor, Anlaşılmadı, Yeniden
  dinlenecek. Yalnızca "Onaylandı" ve "Anlaşılmadı" denetlenmiş sayılır.
- "▶" düğmesiyle bölümü kayıttan dinleme (başlangıçta başlar, bitişte durur).
- Bölüm metni değişiklik geçmişi.
- Elle bölüm ekleme.

## Deşifre ve kontrol çalışma alanı

- **Analiz / Kayıt bilgileri sekmeleri kendi içinde kayar (v2.249):** bu sekmelerin
  altındaki içerik (ör. "Konuşmacılar ve ses özellikleri") daha önce kartın
  `overflow:hidden`'ı ile kırpılıyordu; artık kaydırılarak erişilir. **Deşifre
  sekmesi değişmez.** (Ölçüm: içerik 810 / görünür 673 → kaydırınca son bölüm görünür.)

Uzmanın en çok zaman geçirdiği alan olduğu için hızlı ve hatasız kontrol
hedefiyle tasarlanmıştır. **İki panel** kullanır: solda bölüm listesi (gezinme),
sağda aktif bölüm detayı (çalışma). Aktif bölüm değişince DOM yeniden çizilmez;
yalnızca işaret ve detay alanları güncellenir. Böylece kaydırma, odak ve ok
tuşları bozulmaz.

- **Dosyalar arası konuşmacı kaydı (v2.205):** `case.speakers[]` dosya geneli
  kişi kaydı (**K1, K2…**) ve kayıt içi konuşmacıda `personId` bağı. **Analiz →
  Konuşmacılar** panelinde **"Dosyalar arası kişiler"** ve her konuşmacı kartında
  **"Aynı kişi"** seçicisi. Aynı kişiye bağlı konuşmacılar raporda **tek satırda**
  gösterilir; BÖLÜM/NOT hücresinde kayıt + yerel kod + bölüm sayısı ve **uzman
  eşleştirmesi** notu yazılır. Bağsız konuşmacılar ayrı satır kalır. Kişi silme
  yalnız eşleştirmeyi kaldırır; ses ve metin korunur. **Bu bir kimlik tespiti
  değildir**; yerel `S1/S2` kodları ayrı kalır.
- **Sınıflandırma/rol seçenekleri tek kaynaktan (v2.204):** Dosya/kayıt durumu,
  kontrol durumu, konuşmacı rolü/cinsiyeti, ortam türü ve ekip rolü listeleri
  `*_DEFS` tanımlarından türetilir; `*_KEYS`/`*_LABEL`, `REVIEW_SHORT`/
  `REVIEW_HINT`/`REVIEW_TONE`, rozet/filtre etiketleri ve rol yetkileri
  (`SECOND_EYES_ROLES`, `APPROVER_ROLES`) aynı kaynaktan gelir. **Görünür
  davranış değişmedi**; kopya etiket haritaları kaldırıldı.
- **Gözlem işaretleri tek kaynaktan (v2.203):** Bölüm gözlem bayrakları
  `schema.js` → `OBS_DEFS` listesinde tanımlanır; arayüz düğmeleri, rapor
  etiketleri, yardım listesi, `emptySegment`/`normalizeSegment` ve testler
  buradan türetilir. Yeni bayrak eklemek için **tek satır** yeterlidir. Yeni
  işaretler: **telefon görüşmesi** ve **sessizlik (konuşma yok)** (ölçülen
  sessizlik oranından ayrıdır). Dosya birleştirmede gözlemler **OR**'lanır;
  bilinmeyen (ileri sürüm) anahtarlar kayıtta korunur, rapora basılmaz.
- **Raporda okuma metni (v2.202):** Raporun **5.1** bölümünde, ayrıntılı kanıt
  tablosundan **sonra** her kayıt için **"Okuma metni"** alt bölümü gelir. Aynı
  konuşmacının ardışık bölümleri tek paragraf; başında konuşmacı kodu/etiketi,
  zaman aralığı ve bölüm sayısı. Kontrol bekleyen grup **"kontrol bekliyor"** ile
  işaretlenir. **Kanıt tablosu ve cümle zamanları değişmez**; HTML, DOCX ve UDF
  aynı metni üretir.
- **45 sn üstü bölüm uyarısı (v2.200):** Birleştirme sonucu **45 sn**'yi aşarsa
  işlem **engellenmez**. Uyarı kalıcıdır: liste satırında **⏱**, Durum satırında
  **"Uzun bölüm"** çipi, rapor hazırlığında **"45 sn üstü bölüm"** maddesi ve
  raporun **"Rapor öncesi kontrol"** satırında sayı. Standart: **1–3 cümle veya
  15–30 sn**, üst sınır **45 sn**.
- **Dar ekran karar çubuğu (v2.199):** ≤900 px'te bölüm kartının altındaki
  yapışkan çubukta **▶ Dinle · Kontrol · ↑/↓ · ✓ Onayla** vardır. Karar
  (Onaylandı / Anlaşılmadı / Yeniden dinle / Belirsiz) kaydırmadan verilir;
  çubuk sığmazsa **alt satıra sarar**. Karar tek kapıdan (`applyReviewChoice`)
  işlenir: "Kontrol bekleyen" filtresindeki satır onaylanınca listeden düşer ve
  başlık anında güncellenir.
- **Birleştirme adayı (v2.198):** Aynı konuşmacı + kısa bölüm (<2 sn veya
  <5 kelime) + cümle sonu noktalaması yok + sonrakiyle boşluk ≤0,5 sn koşullarını
  sağlayan satırlar listede **⇄** rozetiyle işaretlenir; araç çubuğunda
  **Birleştirme adayı** filtresi görünür. Uydurma skor yoktur. **Otomatik
  birleştirme yapılmaz**; rozet yalnız işarettir, birleştirme ⋮ menüsü / **M** /
  sürükleme ile yapılır. Denetlenmiş (onaylı/anlaşılmadı) bölüm aday gösterilmez
  — birleştirme onayı "Kontrol bekliyor"a düşürür. Aday sayısı sıfıra düşünce
  filtre kendiliğinden **Tümü**'ye döner. Klavyeden **5** aday filtresini
  açıp kapatır (karar değildir; veri değiştirmez). 6–9 tanımlı değildir;
  birleştirme kısayolu **M**'dir.
- **Bölüm iş durumu filtreleri (v2.240):** "Kontrol bekleyen" çipi onaylanmamış
  TÜM bölümleri toplar; ipucu, makine **"Çözümlendi"** ve **"Belirsiz"** bölümlerin
  de onay beklediği için burada olduğunu söyler. Çalışırken "bu bölüm ne istiyor?"
  sorusu filtreden yanıtlanır: **Çözümlendi (makine)** onayla, **Belirsiz okuma**
  okuma seç, **Yeniden dinlenecek** dinle, **Birleştirme adayı** birleştir,
  **Uzun · bölünmeli** (45 sn üstü) böl, **Üst üste (gözlem)** / **Anlaşılmayan
  (gözlem)** gözlem işaretlerini bul. Bu çiplerin hepsi yalnız sayı > 0 iken
  görünür ve **sayaç = filtre** tek kaynaktan gelir (`birim [95]`).
- **Bölüm iş durumu satırı (v2.241):** seçili bölümün detayında teknik "Durum"
  satırının üstünde **"İş"** satırı: durum → **tek önerilen eylem** ("Dinleyip
  onayla (makine çözümledi)", "İki okumadan birini seç", "Yeniden dinle",
  "Tamam — onaylandı") + birleştirilebilir / zaman sorunu / üst üste / anlaşılmayan
  gözlem / okuma seçilmedi işaretleri. `segmentWorkSummary` saf fonksiyon; durum
  değişince satır **yerinde** tazelenir (`birim [96]`).
- **Karar rehberi (v2.242):** Yardım (?) ekranında "üst üste · belirsiz · tek
  kelime" rehberi. Kontrol durumu (karar) ile gözlem işaretini ayırır; "Onaylandı"
  = dinleyip doğrulama (çakışmayı gizlemez); belirsiz ayrı bir durumdur (okuma seç);
  anlaşılmaz bölümdeki tek kelimede Onaylandı/Anlaşılmadı/Belirsiz seçimi açıklanır.
  Belgede: [`STANDARTLAR.md` §12](../docs/STANDARTLAR.md).
- **İş yükü özeti (v2.243):** Özet (dashboard) sayfasında **ölçülen** göstergeler:
  toplam ses süresi (**sa/dk/sn**; saniye tutulur), kayıt/bölüm sayısı, **kontrol
  bekleyen toplam**, konuşmacı etiketi, yanıtlanan/toplam soru; **kontrol dağılımı**
  (karşılıklı-dışlayan: onaylandı/anlaşılmadı/yeniden/belirsiz/makine/hiç
  dokunulmadı); **emek** (onay oranı, elle düzeltilen bölüm sayısı/%) ve **zorluk
  işaretleri** (üst üste, anlaşılmayan, sessizlik, telefon, müzik, gürültü, zaman,
  uzun bölüm, birleştirme adayı, kapsam boşluğu). **Süre/ücret tahmini üretilmez**;
  yalnız gerçek sayımlar gösterilir (`birim [97]`).
  **v2.244:** panelin başında **tek satır özet** (ses · kayıt · bölüm · kontrol % ·
  kalan iş); **Ortalama bölüm** ve **Kapsam %** KPI'ları; "kapsam boşluğu" artık
  "zorluk" değil ayrı **Kapsam** bölümünde (bölümlenmemiş aralık = çoğu zaman
  sessizlik; "konuşma yok" demek değildir). Panel **göstergedir**, harcanan
  takvim/zamanı göstermez.
- **Belirsiz okuma rapor hücresi (v2.197):** Hücrede tekrar yok:
  `Belirsiz okuma: "okuma1" / "okuma2" (seçilen: …)`. İki okuma korunur.
- **Hızlı karar (v2.196):** Kontrol seçicisi Dinle'nin yanında; **1** onay,
  **2** anlaşılmadı, **3** yeniden dinle, **4** belirsiz. Önerilen ritim:
  bölüm seç → Y → 1–4 → ↓.
- **Paragraf görünümü salt okunur (v2.195):** ¶ düğmesi bölümleri değiştirmez;
  aynı konuşmacının ardışık bölümlerini okuma paragrafı olarak gösterir. Kanıt
  tablosu ve cümle zamanları korunur; metin panoya kopyalanabilir. Önerilen
  bölüm uzunluğu: 1–3 cümle veya 15–30 sn.
- **Yeniden çözümleme sonrası kaydırma korunur (v2.194):** Bir bölümü
  yeniden çözümledikten sonra liste başa dönmez; konum ve seçili bölüm korunur.
- **Birleştirme sonrası kaydırma korunur (v2.193):** Birleştirme/bölme/paragraf
  sonrası liste konumu korunur, sayfa başa dönmez; birleşen satır görünür kalır.
  Liste satırında **tek satır metin önizlemesi** vardır (tam metin ipucunda ve
  editörde); satır 50 px.
- **Konuşmacı silme ve rapor filtresi (v2.192):** Hiçbir bölüme atanmamış
  konuşmacı raporda görünmez. Konuşmacı panelinde **Sil** ve
  **Kullanılmayanları temizle** vardır; silme ses/metni silmez, atanmış
  bölümler "Konuşmacı seçilmedi" olur.
- **Sağ panel kaymaz (v2.191):** Bölüm paneli kaymaz; dalga bölümü her zaman
  görünür. Metin alanı kalan yüksekliği alır (en az 120 px) ve **kendi içinde
  kayar**; vurgu katmanı kaydırmayla hizalı kalır.
- **Dalga menüleri görünür (v2.190):** Dalga / Spek / İkisi düğmeleri
  sığmayınca **alt satıra iner** (gizli yatay kaydırma yok). Uzun metin dalga
  araçlarının üstüne binmez; metin bittikten sonra dalga bölümü gelir, panel
  kaydırılır. Dalga ipucu kısadır, tam açıklama fare ipucundadır.
- **Zamanlar dalganın üstünde (v2.189):** Başlangıç, Süre ve Bitiş alanları
  ayrı satır yerine dalga/spektrogram kutusunun altında **yarı saydam şeritte**
  (solda Başlangıç, ortada Süre, sağda Bitiş). Şerit tıklamayı geçirir; dalga
  sürükleme ve zoom bozulmaz; ~44 px dikey yer kazanılır.
- **Metin kutusu: tek kutu, dört köşe (v2.188):** okunan kelime metnin
  **içinde** vurgulanır (ayrı vurgu şeridi yok). Gözlem işaretleri (rapora
  aktarılır) kutunun **alt solunda**, "+ Hızlı ekle" menüsü **alt sağında**,
  modelin ham çıktısı **sağ üstünde** açılır kutuda. Profil alanı kaldırıldı;
  "Henüz çözümlenmedi" **Durum** satırında. Metin alanı içeriği kadar büyür;
  uzun metin kırpılmaz, panel kayar.

- **Klavye kısayolları** (eller metinden ayrılmadan):
  - `Boşluk` oynat/durdur
  - `↑` `↓` önceki/sonraki bölüm
  - `Enter` aktif bölümü onayla ve sonrakine geç
  - `Ctrl+Enter` metin alanındayken onayla ve sonrakine geç
  - `Ctrl+Alt+1…9` metin alanındayken konuşmacı ata
  - `Y` aktif bölümü dinle
  - `Alt+Ç` aktif bölümü yeniden çözümle (sağ tık menüsündeki “Bu aralığı çözümle”)
  - `[` `]` oynatma hızını düşür/artır
  - `←` `→` 5 saniye geri/ileri
  - Metin alanındayken `Esc` ile alandan çık, klavye gezinmesine dön
  - Kısayollar belge düzeyinde dinlenir; odak listeden çıksa bile çalışır.
- **Bölüm listesi:** numara, başlangıç, metin özeti, konuşmacı, öncelik ve
  kontrol durumu tek satırda. Aktif bölüm işaretlenir.
- **Durum renkleri (v2.163):** birincil = accent · seçili = accent-soft ·
  çalıyor = yeşil · uyarı/gözlem = altın; üç temada tutarlı.
- **Tema tam uygulama (v2.162):** yüzey/metin renkleri token; tuval temadan;
  üç temada AA kontrast; koyu/sepya temada açık kalan panel yok.
- **Tasarım sistemi (v2.161):** üç temada AA kontrast; punto ölçeği tek
  kaynak (11/12/14/15/17/20/25/30); deşifre 14 px; kâğıt laciverti kurumsal.
- **Görsel düzen (v2.160):** kartlar içeriğe göre; istatistiklerde ikon + 30 px
  sayı; iş akışı adımları rozetli; hızlı erişim kartları çerçeveli; inceleme
  yazı yüzeyi ölçülü ve ortalı.
- **Dar ekran başlığı (v2.159):** ≤900 px'te yinelenen "SEÇİLİ KAYIT"
  başlığı gizlenir; masaüstünde korunur.
- **Bildirim ve ses yok durumu (v2.158):** toast durum çubuğunun üstünde;
  ses yoksa teknik bölümde kalıcı açıklama.
- **Test verisi koruması (v2.157):** hazır test dosyaları **onayla** yüklenir;
  aynı düğme "Test dosyalarını kaldır (N)" olur ve sesleriyle siler.
- **Hazırlık ↔ kapsama (v2.156):** rapor hazırlığı bölümlenmemiş ses
  aralıklarını da sayar; satıra tıklayınca kapsam paneli açılır.
- **Tek dil (v2.155):** kullanıcı metninde "Yedek" yok; paket diyaloğu
  "Paketi oluştur" der ve bozuk metin onarıldı.
- **Tek panel, iki bölge (v2.154):** sabit başlıkta gezinme · dinle · **Onayla**
  · Teknik; metin alanı kalan yüksekliği alır (446 px). Dalga/zaman/konuşmacı/
  gözlem "Teknik" ile açılır; açıkken de kaydırma yok. Tercih hatırlanır.
- **Detay paneli sıkıştırma (v2.153):** etiketler satır içinde, konuşmacı ·
  kontrol · profil tek satırda, ikincil araçlar "Diğer işlemler" altında.
  Panel içeriği 795 → 680 px; metin alanı ve analiz kutusu korunur.
- **Listede bitiş zamanı (v2.152):** zaman hücresi iki satır — başlangıç ve
  **→ bitiş**; ms biçimi korunur, hiçbir saat kesilmez.
- **Onaydan sonra sonraki bekleyene geç (v2.151):** Ayarlar → Onay davranışı.
  İsteğe bağlı, **varsayılan kapalı**. Açıkken onay sonrası sıradaki kontrol
  edilmemiş bölüme geçilir; bekleyen yoksa yerinde kalınır.
- **Rapor hazırlığı (v2.150):** rapor görünümünde eksikleri **sayıyla** listeleyen
  kart: kontrol edilmemiş bölüm, seçilmemiş belirsiz okuma, konuşmacı atanmamış,
  zaman sorunu, SHA-256 yok, teslim/köken yok, boş künye, soru yok. Satır
  tıklanınca ilgili yere gider. Uydurma yüzde yoktur.
- **Kapsama denetimi (v2.149):** araç çubuğunda "Kapsam %98 · 2 boşluk" düğmesi;
  sesin bölümlenmemiş aralıklarını zaman aralığıyla listeler, "Git" oynatıcıyı o
  ana getirir. Çakışma iki kez sayılmaz. Boşluk "konuşma yok" demek değildir.
- **Oynatma sayfayı zıplatmez (v2.148):** takip şeridi canlı vurgu açıkken
  yer tutucu olarak önceden kurulur; başlık her zaman "Bölüm X / N".
- **Takip şeridi eski bölüme dönmez (v2.147):** otomatik geçişte şerit her
  zaman aktif bölümü gösterir; eski indeks kullanılmaz.
- **Zaman sorunu anında görünür (v2.146):** çakışma yaratan düzenleme biter
  bitmez iki satırda ⚠ ve filtre görünür; sorun bitince filtre kalkar.
- **Takip çakışmada atlamaz (v2.145):** oynatma konumu aktif bölümün
  aralığındaysa vurgu o bölümde kalır; komşu bölüme geri atlamaz.
- **Zaman sorunları görünür (v2.144):** çakışan/yinelenen/sıfır süreli bölümler
  ⚠ rozetiyle işaretlenir; "Zaman sorunları" filtresi yalnız onları listeler.
  Uygulama zamanı kendiliğinden düzeltmez.
- **Hazırlık zaman sayacı kayıt başına (v2.201):** çok kayıtlı dosyada "Zaman
  sorunu" sayısı, kayıtların zaman çizgilerini **ayrı** sayar; ses görünümündeki
  `Zaman sorunları` filtresiyle **aynı** sayıyı gösterir. Aynı kayıt içindeki
  gerçek çakışma iki tarafıyla kalır.
- **Detay paneli kırpmaz (v2.143):** bölüm detayında tüm alanlar panelde
  kaydırılarak erişilir; alt içerik kesilmez.
- **Kayıt listesi dikey, çalışma modu yok (v2.142):** dosyalar solda alt alta;
  kaydırma kayıt sütununda (100 kayıtta tek çubuk). "Kayıt listesine dön" ve
  "Çalışma modu" kaldırıldı; başlık ve "N kayıt" görünür.
- **Masaüstünde çalışma modu yok (v2.141):** kayıtlar sürekli solda;
  "Kayıt listesine dön" ve çalışma modu düğmesi ≥901 px'te gizli.
- **Masaüstü kabuğu (v2.140):** ≥901 px'te üst bar ve durum çubuğu sabit;
  kayıtlar solda, bölüm listesi ve düzenleme paneli kendi içinde kayar.
  Sayfa uzamaz. ≤900 px'te eski düzen (dar ekran yedeği).
- **Uzun listede detay yapışkan (v2.139):** bölüm listesi uzunken düzenleme
  paneli sağda hep görünür; panel ekrandan uzunsa kendi içinde kayar.
- **CSS borcu nöbetçisi (v2.138):** stil borcu ölçülür; borcu artıran
  değişiklik testi kırar. Görünür davranış değişmez.
- **Yazarken akıcılık + CSS borcu temizliği (v2.515):** 500 bölümlü dosyada
  deşifre tuş başına 25,6 → **0,0 ms**, dosya formu 30,4 → **0,1 ms**, kaydırma
  200 olay 52,7 → **0,7 ms**, rapor ilk çizim 2004 → **692 ms**. Özet/satır
  tazelemesi son tuştan 200–250 ms sonra bir kez çalışır; yazarken bekletmez.
  `tools/css-borcu.mjs` 599 ölü bildirimi **kanıtla** sildi (çözümleme haritası
  171.519 anahtar aynı; 24/24 ekran bayt bayt aynı). `!important` 26+55 →
  **18+41**, `.main-area` 15 → **7**. Ayrıntı: `docs/PERFORMANS.md`,
  `docs/CSS_BORCU.md`.
- **Rapor dar ekranda kırpılmaz (v2.137):** ≤900 px'te kâğıt iç boşluğu azalır,
  tablo hücreleri sarar; sağ kenar görünür. Çıktı (UDF/DOCX) değişmez.
- **Rapor ekranı sürekli okuma (v2.246):** varsayılan **Sürekli** (normal belge
  gibi kayar, kâğıt 900 px). **Tek-sayfa A4 + ‹ ›** isteğe bağlı: "Sürekli"
  anahtarını kapatınca açılır. "Sayfaya sığdırma" yalnız A4 modunda görünür ve
  **gerçekten aç/kapa çalışır** (v2.247; aç→sayfa ekrana sığar, kapat→doğal
  genişlik). (Ölçüm 1440×900: eski varsayılan kâğıdı **320 px**'e sıkıştırıyordu.)
- **Rapor biçimi (v2.238):** Kontrol → Rapor biçimi panelinden yazı tipi, gövde
  puntosu (11–14), kenar boşluğu (10–50 mm) ve yön (dikey/yatay) seçilir. Seçim
  ekran önizlemesine, yazdırma/PDF'e (A4 + ölçülü marj, `@page`) ve Word
  (DOCX) çıktısına uygulanır. **Yazı tipi ÜÇ çıktıya da uygulanır** (v2.254);
  varsayılan **Times New Roman** (resmî) → UDF/DOCX/PDF aynı tipografi. Yön
  (dikey/yatay), punto ve kenar boşluğu da UDF'e uygulanır (v2.245:
  `paperOrientation` dikey=1, yatay=0). **Kenar boşluğu varsayılan 15 mm (1,5 cm)**;
  UDF bunu **punto** olarak saklar (15 mm = 42,52 pt ≈ boş dokümanın 42,525'i) — v2.257.
  0,5 adım, 10–50 mm. Tek kaynak: `case.report.format`. Motorlar farklı olduğundan
  pixel-pixel aynılık beklenmez.
- **Sekme simgesi (v2.136):** SVG + ICO; konsolda favicon 404 yok.
- **Kritik uyarılar duyurulur (v2.135):** kayıt/depolama hataları ekran
  okuyucuya kesintili (`role=alert`), normal bilgiler bekleyen işi bölmeden
  (`role=status`) okunur.
- **Boş çalışma alanı kayda yazılmaz (v2.134):** yeni tarayıcıda hayalet
  dosya görünmez; tüm veri silinirse eski kayıt diskte bırakılmaz.
- **Durum çubuğu kesmez (v2.133):** dar ekranda dosya/mahkeme, eksik özeti ve
  model bilgisi "…" ile kısaltılmaz; çubuk sarar ve içerikle büyür.
- **Kurtarma kopyası dürüsttür (v2.132):** depo boşken kurtarma kopyasından
  geri yüklemede okunamayan dosya sessizce atlanmaz; kaç dosyanın atlandığı
  bildirilir, ham kayıt kurtarma alanında tutulur, kopya silinmez.
- **Tek kaydırma, büyüyen görünüm kutusu (v2.131):** ses görünümü içeriği
  kadar uzar; kaydırma yalnız ana alanda. Çalışma modunda üst bar
  (önceki/sonraki kayıt) liste boyunca yapışkan kalır; durum çubuğu listenin
  altındadır, satırların üstüne binmez.
- **Kontrol durumu listede her zaman görünür (v2.130):** durum rozeti
  (Bekliyor / Onaylandı / Çözümlendi / Anlaşılmadı / Yeniden / Belirsiz)
  rozet alanının ilk sırasındadır. Rozetler sığmazsa **sarar**, kesilmez;
  1200 px altında rozetler metnin altına iner.
- **Bölüm filtresi:** Tümü / Bekleyen / Onaylandı / Anlaşılmadı / Yeniden
  dinlenecek; her birinin sayısı görünür.
- **İnceleme önceliği:** hangi bölümün önce dinlenmesi gerektiğini gösteren
  şeffaf, gerekçeli işaret (anlamlı metin yok, süre sıfır, çok kısa/uzun bölüm,
  öncekiyle çakışma). "Öncelikliye git" düğmesi en yüksek öncelikli bekleyen
  bölüme atlar.
- **Bölüm işlemleri:** oynatıcı konumundan böl (`B`), sonrakiyle birleştir
  (`M`), sil.
- **Gözlem işaretleri (v2.767):** 15 bayrak — arka plan gürültüsü, eşzamanlı konuşma,
  sözünü kesme, fısıltı, anlaşılmıyor bölüm, **duyulmuyor (ses yok/kısık)**,
  müzik/ses efekti, telefon görüşmesi, **telefon zili / çalma sesi**, sessizlik,
  kesinti, yankı, **uzaktan/zayıf**, **bozuk ses**, **dil değişimi**.
  **Tümü “Gözlem işaretle” panelindedir**; yan yana 8 düğme kaldırıldı. **Etkin**
  işaretler alt şeritte **çip** olarak görünür; çipe tıklayınca kaldırılır.
  İşaretler rapora **“GÖZLEM”** sütunu ve **EK-5** olarak yansır.
- **Kanal seçimi (stereo kayıtlarda):** her iki kanal, yalnız sol veya yalnız
  sağ kanal dinlenebilir. Arka plan gürültüsünü veya tek kanaldaki konuşmayı
  ayırt etmeye yardımcı olur. Web Audio `ChannelSplitter` ile uygulanır;
  seçilen kanal rapor envanterinde gösterilir.
- **Hassas sınır ayarı:** ana eksendeki “Sınır” panelinde başlangıç/bitiş
  0,01 / 0,05 / 0,1 sn adımlarla kaydırılır. Zaman kodu milisaniye
  hassasiyetindedir (`00:00:05.100`); eski `HH:MM:SS` kayıtlar da okunur.
  Uzman, konuşmanın tam başladığı/bittiği noktayı bu düğmelerle ayarlar.
- **Yakınlaştırılmış dalga formu:** ana eksende zoom −/+/1× ve fare
  tekerleğiyle yakınlaştırma; yeşil/kırmızı sınır
  çizgilerini sürükleyerek başlangıç/bitiş ayarlama ve boşluğa tıklayarak
  konuma gitme desteklenir. Canvas üstünde ▶/⏹ düğmeleri vardır.
- **Spektrogram:** talep üzerine hesaplanan FFT spektrogramı (512 nokta, Hann
  penceresi). Logaritmik frekans ekseni 20 Hz – 8 kHz; sarı çizgiler bölüm
  sınırlarını gösterir. Bölüm sınırının tam yerini görmek ve gürültü/tıslama
  gibi unsurları ayırt etmek için kullanılır. Hesaplama deterministiktir.
  İncelenen spektrogram rapor envanterinde tarihiyle belirtilir.
- **Oynatma hızı** 0,1× – 2× arası; kayda bağlı saklanır.
- **Dinle / Duraklat / Durdur:** "Dinle" düğmesi akıllıdır; aynı bölümde tekrar
  basınca duraklar, duraklatılmışken kaldığı yerden devam eder. "Durdur" çalmayı
  keser ve bölüm başına sarar. Bölüm bitişinde otomatik durur.
- **Hızlı etiketler (v2.767):** soldaki **“Etiket ekle · 32”** menüsü **gruplu ve aranabilir** — Anlaşılırlık · Ortam/teknik · Konuşma biçimi · Doğrulama notu. **32 metin etiketi:**
  `[duyulmuyor]`, `[anlaşılmıyor]`, `[kısmen anlaşılmıyor]`, `[kesik]`, `[bozuk ses]`,
  `[gürültü]`, `[eşzamanlı konuşma]`, `[yankı]`, `[kesinti]`, `[sessizlik]`, `[müzik/ses]`,
  `[telefon zili]`, `[telefon]`, `[uzaktan konuşma]`, `[fısıltı]`, `[yüksek sesle]`, `[gülme]`,
  `[gülerek]`, `[öksürme]`, `[dil şaklatması]`, `[ağlama]`, `[ağlayarak]`, `[alkış]`, `[karşı taraf]`, `[dil değişimi]`,
  `[mikrofon teması]`, `[rüzgar]`, `[trafik/araç]`, `[isim belirsiz]`,
  `[yer belirsiz]`, `[rakam belirsiz]`, `[tarih belirsiz]` + **“Etiketleri temizle”**.
  **15 gözlem kavramı hem bu menüde (metne) hem “Gözlem işaretle” panelinde (rapora) bulunur.** `[belirsiz]` etiketi **yoktur** (Belirsiz okuma bir kontrol durumudur). Etiket görünen adı ile metne giren değer **aynı**; “son kullanılan 5” hatırlanır (kayda yazılmaz). Etiket **imlecin olduğu yere** eklenir (v2.239). **Menü segment listesine doğru (sola) açılır** ve deşifre metni alanını örtmez; **seçim yapılmasa da** üst ×, alt “Kapat”, **Esc** ve dış tıklama kapatır (v2.322). **“Etiketleri temizle”** yalnız `[etiket]` işaretlerini kaldırır; **metnin kendisi korunur**, bilinmeyen köşeli parantezler (`[bkz. 3]`, `[...]`) dokunulmaz; onay ister ve Ctrl+Z ile geri alınır (v2.322).
- **Sessizlik ölçümü:** "Sessizlik ölç" düğmesi bölüm aralığını RMS tabanlı
  inceler; sessiz oran, sessiz süre ve toplam süre gösterilir. Eşik kaydın
  kendi gürültü zeminine göre uyarlanır. Metin boş/dolgu ve aralık büyük ölçüde
  sessizse "[sessizlik] etiketi uygun olabilir" notu çıkar; metin otomatik
  doldurulmaz.
- **Terim tutarlılığı:** "Terim tutarlılığı" düğmesi kaydın tüm bölümlerinde
  küçük yazım farkı olan sözcükleri bulur (ör. "depozito"/"depozit"). Öneri
  listesidir; uzman bir biçimi "esas al" seçerse diğerleri ona çevrilir (tam
  sözcük sınırında, metin geçmişine yazılarak).
- **Tekrar tespiti:** Modelin aynı ifadeyi arka arkaya veya bölüm boyunca
  tekrarladığı durumlar işaretlenir ("model tekrarı olasılığı"). Metin otomatik
  düzeltilmez; yalnızca uzmana hatırlatılır.
- **Paragraf oluştur:** ardışık ve aynı konuşmacıya ait bölümler tek paragrafta
  birleştirilir; konuşmacı değişince yeni paragraf başlar. Onaylanmamış bölüm
  paragrafta onaylı sayılmaz.
- **Karaoke vurgulama:** çalma sırasında o an konuşulan kelime vurgulanır. Model
  kelime zamanı verirse gerçek zamanlama, yoksa bölüm aralığı kullanılır.
- **Dinleme yardımcıları (DSP):** konuşma odağı (300 Hz – 3,4 kHz), uğultu kes
  (80 Hz üstü) ve gürültü kapısı. Oynatıcı şeridinde, deşifre sekmesinde her
  zaman görünür; filtre açıksa şerit bunu gösterir ve filtre sayfa
  yenilendikten sonra da ses üzerinde etkili olur. Yalnızca dinlemeyi
  kolaylaştırır; kaydı değiştirmez. Oturum ayarıdır, rapora yazılmaz. Kaynak
  ayrıştırma (yalnız konuşmayı müzikten ayırma) yapılmaz.
- **Denetim ilerlemesi** çubuğu ve durum renkleri.
- **Kaydırma koruması:** liste yeniden kurulurken sayfanın ve panelin kaydırma
  konumu korunur; işlem sırasında ekran zıplamaz.
- Uzun kayıtta liste paneli kayar, sağ panel sabit kalır.

## Ölçüm katmanı (elektro-akustik)

Her ölçüm kaydın örneklerinden hesaplanır; hiçbiri tahmin değildir ve hiçbiri
bilirkişi tetiklemeden çalışmaz. Ölçüm yapılmamışsa rapora satır yazılmaz.

- **Seviye ölçümü:** tepe ve RMS düzeyi (dBFS), tepe kırpılma oranı, gürültü
  tabanı ve sinyal/gürültü oranı. Ölçüm dosyanın kendi örnekleme hızında
  yapılır. Analiz sekmesindeki "Seviye ölçümü yap" düğmesi tetikler.
- **Stereo ölçümü (iki kanallı kayıtta):** kanal dengesi (L−R dB), kanallar
  arası korelasyon (ters faz −1'e yaklaşır) ve DC kayması.
- **Etkin bant genişliği:** ortalama güç spektrumunda toplam enerjinin %95'ini
  kapsayan üst frekans (P95). Yeniden kodlama, telefon bandı veya düşük
  örnekleme izlerini değerlendirmede ölçülebilir dayanak verir.
- **Sessizlik oranı:** bölüm bazında, kaydın kendi gürültü zeminine göre
  uyarlanan eşikle ölçülür.
- **Konuşmacı perdesi:** otokorelasyonla temel frekans tahmini (tahmindir;
  kimlik tespiti değildir).

Bu ölçümler rapora "Ses seviyesi ve kırpılma ölçümü" bölümü olarak girer;
HTML, DOCX ve UDF çıktıları aynı tek kaynaktan beslenir.

## Görünüm ve okuma konforu (v2.50)

Bilirkişi bu ekranda saatlerce deşifre yazıyor. Görünüm bu yüzden ölçülebilir
kurallara bağlandı; hiçbir metin 11px'in altında değil, her metin rengi
WCAG AA (≥4.5:1) eşiğinin üstünde.

- **Üç tema:** Açık (gündüz), Koyu (loş oda/gece), Sepya (kâğıt hissi, uzun
  okuma). Seçim tarayıcıda saklanır; sayfa açılırken bir an bile yanlış temada
  görünmez.
- **İki yoğunluk:** Rahat (geniş nefes payı) ve Sıkı (uzun kayıtta daha çok
  satır).
- **Üç yazı boyutu:** Normal, Büyük, Çok büyük. Küçültme seçeneği yoktur;
  okunabilirlik tek yönlü korunur.
- **Deşifre alanı** 14px punto ve 1.7 satır aralığıyla yazılır; zaman kodu eş
  aralıklı (tabular) fontla hizalanır.
- **Rapor önizlemesi** temadan bağımsızdır: koyu temada bile kâğıt açık kalır,
  yazdırmada beyaza çevrilir. Tema yalnız ekranı etkiler; UDF/DOCX çıktısı
  değişmez.
- **Erişilebilirlik:** Odak halkası, hareket azaltma (`prefers-reduced-motion`),
  yüksek karşıtlık (`prefers-contrast: more`) desteklenir. Uyarılar yalnız
  renkle değil, metin ve kenarlıkla da ayrışır.

Ayarlar çekmecesinin en üstündeki **Görünüm** panelinden seçilir.

## Çıktı ilkesi

Üretilen her belge bilirkişi adına yazılır. Raporun hiçbir yerinde uygulamanın
adı, sürümü veya varlığı anılmaz; uygulama yalnızca bilirkişinin kullandığı
bilimsel araçtır. Kapak üst satırı ve Word üst bilgisi, dosyada girilen
uzmanlık alanını gösterir.

## Masaüstü uygulaması hissi

- **Odak modu:** kenar çubuğu gizlenir, çalışma alanı genişler; bölüm metni
  alanı büyür. Tercih tarayıcıda saklanır. Kenar çubuğu gizlendiği için moddan
  çıkmak üzere üst çubukta "Odak modundan çık" düğmesi ve `Esc` kısayolu vardır.
- **Kompakt yükleme alanı:** ses ekleme şeridi ekranın çoğunu kaplamaz.
- İşlemler listeyi bütünüyle yeniden kurmaz; yalnızca değişen bölüm güncellenir.
- **Dar ekran işlem çubuğu (v2.165):** ≤900 px'te kartın altında yapışkan
  çubuk (↑ ↓ · ▶ Dinle · ✓ Onayla · konum) durur; onay ve dinleme için
  kaydırma gerekmez. Masaüstünde görünmez.
- **Dar ekranda metne gidiş (v2.168):** ≤900 px'te bölüme dokununca veya
  ↑ ↓ / ✓ kullanınca düzenleme alanı görünür alana gelir (100 bölümde metin
  7.349 px uzaktaydı). Masaüstünde kaydırma yapılmaz.

## Konuşmacı yönetimi ve ses özellikleri

- **Standart konuşmacı kodu (v2.79):** her konuşmacı **S1, S2, S3…** kodu taşır.
  Kod bir kez verilir ve **değişmez**; etiket ("Kiracı", "Ev sahibi") sonradan
  değişse bile aynı kişi raporda aynı kodla görünür. Silinen konuşmacının kodu
  yeniden kullanılır; raporda `S1, S3` gibi boşluk oluşmaz.
- **Kod salt-okunur (v2.262):** kod **kimliktir**; panelde düzenlenemez
  (önceden bir giriş alanıydı ve iki kişiye aynı kod yazılabiliyordu — rapor iki
  kez "S1" yazıyordu). Görünen ad "Konuşmacı etiketi" alanından değiştirilir.
- **Hızlı atama ve dinleme (v2.263):** dinlerken **Alt+1…9** aktif bölüme o
  sıradaki konuşmacıyı atar (ad + kimlik birlikte yazılır). Kartta
  **▶ Örnek dinle** (ilk bölümden ≤3 sn) ve **▶ Tüm bölümlerini dinle** (bölümleri
  sırayla; elle çalma/⏹ iptal eder) vardır; kartta bölüm sayısı, toplam süre ve
  ilk–son duyulma görünür.
- **Konuşmacı kimliği tutarlılığı (v2.274):** bir bölüm **tek** konuşmacıya aittir.
  "＋ Yeni konuşmacı" adı ve **kimliği** (`speakerId`) birlikte yazar; "＋ Bölüm" mevcut
  konuşmacıyı kullanır (gereksiz "Konuşmacı 2" uydurmaz). Eski sürümlerde bozulmuş kayıtlar
  açılışta onarılır (`reconcileSpeakerRefs`); paketten yükleme arşivle aynı normalize kuralını
  kullanır. Raporda aynı bölüm iki satırda görünmez.
- **Başlık düzenleme + numara biçimi (v2.285):** rapor iskeletindeki her bölümün
  yanındaki **kalem (✎)** ile başlık yazılır (Enter uygular, Esc vazgeçer); başlık
  `case.report.titles`ta saklanır ve **HTML/DOCX/UDF** çıktılarında aynı yazılır.
  **Numaralar** üç biçimlidir: **1, 2, 3…** · **A, B, C…** · **Numarasız**;
  İÇİNDEKİLER ve alt başlıklar aynı biçimi izler. **Düzeltme:** numarasız kipte
  alt başlıklar da numarasız (eskiden "5.1" kalıyordu); bölüm kapalıysa numara
  uydurulmaz.
- **Kullanıcı rapor profilleri (v2.288):** iskelette **Profiller** satırı; seç ·
  **Uygula** · **Sil** · **＋ Bu düzeni kaydet**. Profil yalnız düzeni taşır
  (bölüm görünürlüğü, sıra, başlıklar, numara biçimi, tablo alanları); **kanıt ve
  serbest blok metni girmez**. En çok 20 profil; aynı ad günceller. Uygulama onay
  ister, **Ctrl+Z** ile geri alınır; yerleşik/otomatik profil yoktur.
- **Serbest rapor bölümü (v2.287):** iskeletin gövdesinde **“＋ Bölüm ekle”** ile
  başlık + metin yazılır. Blok açılır/kapanır, **↑↓** ile sıralanır, İÇİNDEKİLER’de
  **“– Başlık”** olarak görünür ve **HTML/DOCX/UDF** çıktısına girer. Başlık veya metin
  boşsa rapora **girmez**; “—” uydurulmaz. Silme onay ister, **Ctrl+Z** ile geri alınır;
  ses/deşifre kanıtı etkilenmez. Revizyon ve paket birleştirme blokları taşır.
- **Numaralandırma seçenekli (v2.284):** aynı anahtarın ilk sürümü; kapatınca
  tüm başlıklar ve İÇİNDEKİLER numarasız yazılıyordu. Açıkken ana bölümler 1…N,
  alt bloklar TOC'ta "–".
- **"Git" düğmeleri (v2.284):** perde/gömme işaretli bölüme giderken **Deşifre**
  sekmesine geçer, bölümü açar ve satıra odaklanır.
- **Rapor sütunları: konuşmacı KODU ve ETİKETİ ayrı (v2.281):** kanıt tablosunda
  `ZAMAN · KOD · ETİKET · ÇÖZÜMLENEN KONUŞMA · DURUM · GÖZLEM`; konuşmacı tablolarında `KOD · ETİKET …`. "Rapor alanları"
  panelinde **9 grup** (konuşmacı tablosu · konuşmacı süreleri · kayıt konuşmacı
  tablosu dâhil); her sütun tek tek açılıp kapanır, üç çıktıda da geçerlidir.
- **Ses gömme (embedding) benzerliği (v2.279):** konuşmacı doğrulama modeli
  (**WavLM-SV**, q8, ~97 MB; isteğe bağlı, bir kez indirilir) her bölümün atandığı
  konuşmacıya benzerliğini ölçer. Eşikler **ölçüldü**: ≥ 0,88 aynı · < 0,72 farklı;
  arası belirsiz sayılır ve işaretlenmez. Belirgin çelişki **⚠ gömme** rozetiyle
  görünür; atanmamış bölüm için "hangi konuşmacıya benziyor" önerisi yazılır.
  **Kimlik tespiti değildir**, hiçbir atama otomatik değişmez; ölçüm yalnız
  kullanıcı tetiklediğinde çalışır.
- **Kayıt bazında konuşmacı tablosu (v2.273; sütunlar v2.281/v2.283):** her kayıt için **KOD · ETİKET · BÖLÜM · SÜRE · İLK – SON**; **atanmamış bölümler** ayrı satırda (— Konuşmacı belirtilmedi);
  dosyalar arası kişi bağlıysa **DOSYALAR ARASI KİŞİ** sütunu eklenir (boş sütun çizilmez). Tek kaynak:
  `materialSpeakerRows(c, m)`; üç çıktı aynı tabloyu basar.
- **Yeni gözlem bayrakları (v2.314):** **duyulmuyor (ses yok/kısık)** (`notAudible`), **uzaktan/zayıf konuşma** (`distance`), **bozuk ses / artefakt** (`distortion`), **dil değişimi** (`foreignLanguage`). Tek kaynak `OBS_DEFS`; düğmeler, yardım listesi, rapor gözlem sütunu, EK-5 ve **koşullu filtreler** otomatik güncellenir. `[duyulmuyor]` etiketi teknik bir gözlemdir; **“Anlaşılmadı” kontrol durumundan ayrıdır** ve etiket eklemek gözlemi otomatik açmaz. 12 bayrak alt şeritte 1100 px’te 4 satıra çıkınca **8 birincil + “Gözlem” paneli** düzenine geçildi (panel tümünü gösterir).
- **İki yeni gözlem bayrağı (v2.272):** **yankı / oda akustiği** (`echo`) ve **kesinti / kopukluk**
  (`dropout`). Tek kaynak `OBS_DEFS`; düğmeler, yardım listesi, rapor gözlem sütunu ve **EK-5 gözlem
  tablosu** otomatik güncellenir. Eski kayıtlar `false` ile açılır (veri kaybı yok).
- **Analiz sekmesi düzeni (v2.269):** **Ölçümler** bloğunda durum çipleri (yapıldı · saat / yapılmadı) ve
  **“Tüm ölçümleri yap”** (seviye → perde → tutarlılık; sıralı, çift çalışmaz). Spektrogram **beyandır**,
  toplu ölçüme katılmaz ve **bölüm açmakla işaretlenmez** (yalnız “Spektrogramı göster”). Köken/teslim
  alanları **Kayıt bilgileri** sekmesine taşındı.
- **Süre tablosu ve üçlü gösterim anahtarı (v2.268):** konuşmacı künyesi tablosunun yanında
  **“Konuşmacı süreleri”** tablosu (KOD · ETİKET · KAYIT · BÖLÜM · SÜRE · İLK – SON) + tek satır açıklama;
  **EK-5** üç tablodur (konuşmacı kodları · metin işaretleri · **gözlem işaretleri = uygulamadaki
  bayraklardan otomatik**). Okuma metninde de kayıt başına “Bu kaydın konuşmacıları” satırı vardır.
- **S/K ayrımı ve açıklamalar (v2.267):** **S1, S2… kayıt içi** etikettir; her kayıtta S1'den başlar.
  Bölüm listesinin üstünde **“Bu kaydın konuşmacıları: S1 · Kiracı (12) · …”** satırı çıkar; panelde alanlar
  **Kayıt içi kod (S)** ve **Dosyalar arası kişi (K)** adını taşır. Raporda Konuşmacılar bölümünde S/K paragrafı,
  **her kaydın başında** o kaydın konuşmacı listesi ve **EK-5** gösterim anahtarında S/K tanımları vardır.
- **Konuşmacı tablosunda süre (v2.266):** BÖLÜM/NOT hücresi `a.wav: 5 bölüm · toplam 00:25 ·
  00:00:00.000 – 00:01:10.000` biçiminde süre ve ilk–son duyulmayı taşır; dosyalar arası kişide
  bağlı kayıtların toplamıdır.
- **Ses tutarlılığı ölçümü (v2.265):** **Ses tutarlılığını ölç** → bölüm bazında perde ölçer, atandığı
  konuşmacının profiliyle (ortanca) karşılaştırır. Sapan bölüm listede **⚠ ses**, panelde “Bölüm N · … Hz ·
  atandığı profili … Hz · en yakın: S2” + **Git**. Ardışık bölümlerde ani sıçrama → “konuşmacı değişmiş
  olabilir”. **Otomatik atama değişikliği YOK**; kimlik tespiti değildir; oktav belirsiz ölçüm profile
  girmez; profil için en az **3** güvenilir bölüm gerekir. Ölçüm yalnız kullanıcı tetikleyince çalışır.
- **“Doğrulandı” kilidi (v2.264):** kartta işaretlenince künye (etiket/rol/cinsiyet/yaş/not/kişi bağı)
  ve **Sil** kilitlenir; kart yeşil kenarla işaretlenir, raporda **“doğrulandı”** yazar. Bölüm onayı
  değildir; “Kontrol” sütununu etkilemez. Geri alınabilir, günlüğe yazılır, birleştirmede aktarılır.
- **Kod çakışması denetimi (v2.262):** eski/elle düzenlenmiş kayıtta aynı kod
  iki kişide ise panelde uyarı + **"Çakışan kodları düzelt"**. Düzeltme onay
  ister, **ilk konuşmacının kodunu korur**, diğerini sıradaki boş koda taşır;
  metin/ses değişmez, **geri alınabilir** ve delil günlüğüne yazılır. Rapor
  hazırlığında **engelleyen** madde; raporda uyarı satırı (üç çıktı).
- **Bölümde konuşmacı seçimi listedir** (serbest metin değil): `S2 · Kiracı`.
  Yeni kişi için bölüm detayındaki **＋** düğmesi kullanılır; yeni konuşmacı
  sıradaki boş kodu alır ve o bölüme atanır.
- Her konuşmacı için **rol** (davacı, davalı, müşteki, sanık, şüpheli, alacaklı,
  borçlu, tanık, bilirkişi…), **cinsiyet** (uzman beyanı), **yaş aralığı** ve
  **not** alanları. Bu bilgiler rapora "Konuşmacılar" tablosu olarak akar.
- **Kod ≠ etiket (v2.79):** rol ve cinsiyet kayda **ASCII kod** olarak yazılır
  (`complainant`, `female`), raporda **Türkçe etiket** görünür. v2.78 ve
  öncesinde arayüz etiketi kaydediyordu; şema kodu beklediği için değer
  yeniden yüklemede `Belirtilmedi`ye düşüyordu (sessiz veri kaybı). Eski
  kayıtlar `normalizeSpeakerRole` / `normalizeSpeakerGender` ile kurtarılır.
- **Perde (temel frekans) ölçümü:** otokorelasyon yöntemiyle gerçek DSP ölçümü.
  Her konuşmacının bölümlerinden örnekler alınır, ortanca perde hesaplanır ve
  kaba bir yönlendirme gösterilir (ör. "düşük perde, genellikle erkek").
  Ölçüm otomatik değildir; uzman "Konuşmacı perdesini ölç" düğmesiyle başlatır.
- **Konuşmacı eşleştirme önerisi:** benzer perdede görünen etiketler uzmana
  "aynı kişi olabilir" diye hatırlatılır. Bu bir **öneridir**; kimlik tespiti
  değildir ve arayüzde açıkça belirtilir.
- **Sınır:** uygulama konuşmacı kimliğini kendiliğinden tespit etmez. Etiketler
  ve öznitelikler uzman beyanına dayanır; perde değeri kayıt koşullarına bağlı
  bir tahmindir.

## Çözümleme profilleri (v2.81)

- **Ne yapar:** aynı konuşma modelinin **dil ipucu ve bağlam istemini** değiştirir
  (standart · şive/ağır aksan · gürültülü/kıcırtılı · telefon/dar bant). Seçim
  Ayarlar → *Çözümleme profili*'nde yapılır ve tarayıcıda hatırlanır.
- **Ne YAPMAZ (dürüst sınır):** şive tanıma, kaynak ayrıştırma (konuşmayı
  müzikten ayırma), malzeme sesi sınıflandırma veya konuşmacı kimlik tespiti
  **yapmaz**. Bunlar ayrı eğitilmiş modeller gerektirir; bu depo öyle bir model
  içermez ve yapılmış gibi göstermez.
- **Rapora girmez:** profil yalnız çözümleme ayarıdır; rapor metnine veya
  künyeye yazılmaz. Çıktı yine bilirkişinin doğrulamasına tabidir.

## Dijital delil güvenliği

- SHA-256 sonradan doğrulama; fark çıkarsa açık uyarı.
- Delil işlem günlüğü (ekleme, çözümleme, doğrulama) tarih-saat damgalı.
- Orijinal ses dosyası değiştirilmez.
- **Ses kaydını kaldırma onay ister (v2.166):** ses IndexedDB'den **kalıcı**
  silinir; geri alma yalnız kaydı/metni getirir. Bu yüzden onay diyaloğu
  kaydın adını, bölüm sayısını ve "ses dosyası geri gelmez" uyarısını gösterir.

## Model yöneticisi

- İndirilen modellerin listelenmesi; dosya sayısı ve disk boyutu.
- Yapısal bütünlük kontrolü (config, tokenizer, encoder, decoder mevcut mu).
- Model silme; tüm önbelleği temizleme.
- Donanıma göre model önerisi (WebGPU varsa large-v3-turbo, yoksa küçük model).

## Rapor

- Üç çıktı yolu: HTML önizleme, DOCX, UDF.
- **UDF metin bütünlüğü (v2.251 → v2.252):** deşifre metni, saat, tarih ve uzun
  sözcüklerde **görünmez karakter (U+200B) yoktur**. ZWSP **yalnız 48+ karakterlik
  saf hex (SHA-256)** içinde satır kırma için bulunur (hash'i tercihen uygulamadan
  kopyalayın). (Gerçek UDF'lerde 377 → 173 → yalnız hash; düzeltildi. `birim [103]`,
  `rapor` 28.)
- **Rapor kâğıdı biçimi (v2.253):** kapakta çerçeveli başlık bandı, bölüm başlığında
  sol vurgu, tablolarda zebra satırlar, imza üstünde çizgi. Yazdırmada tablo satırı
  bölünmez, tablo başlığı yinelenir, başlık yalnız kalmaz. **Yalnız görsel**; metin
  ve üç çıktı değişmez (`birim [104]`). Sayfa numarası: DOCX `PAGE` alanı; HTML/UDF
  için tarayıcı/UYAP editörüne bağlı.
- **Sayfa ayırımı (v2.258):** DOCX tablo satırları **bölünmez** (`cantSplit`); tablo
  başlığı yeni sayfada yinelenir. **Ekler (EK-1…)** DOCX/UDF/yazdırmada **yeni
  sayfadan** başlar; kapak ayrı sayfa. Sayfa kırılmasının kendisi motora (UYAP/Word/
  tarayıcı) aittir; biz yalnız mantıklı sayfa sonlarını koyarız (`rapor` 29).
- **Resmîleştirme (v2.259):** DOCX tabloları **metin genişliğine oturur**
  (`tblW=contentTw`, `tblInd=0`; önce sabit 9000 twip idi). Her **ana bölüm (1–7)**
  ve **ekler** yeni sayfadan başlar. "Yazdır" → **"PDF / Yazdır"** (tarayıcı
  yazdırma → PDF olarak kaydet; üst/alt bilgi kapalı). **Ayrı PDF motoru yoktur.**
- **OpenOffice/LibreOffice tablo hizası (v2.260):** DOCX tablo hücresi yatay dolgusu
  **0** + paragraf girintisi (90) → **tablo kenarlığı metin marjıyla aynı hizada**;
  "sola çıkıntı" olmaz. (`rapor` 29.)
- **Parametrik rapor — bölüm aç/kapa (v2.219; güncel yapı v2.463):** Rapor
  görünümünde "Rapor bölümleri" paneli; **28 kayıt** (25 numaralı bölüm + 3
  numarasız: kapak, içindekiler, imza) — kapak, içindekiler, künye,
  görevlendirme, sorular, maddi unsurlar, yöntem, köken, zarf/ambalaj
  açma-kapatma, gömülü bilgiler, delil edinme, bütünlük, görsel bağlam, kayıt bazında bulgular
  ve deşifre, okuma metni, konuşmacılar, süreler, seviye, cevaplar,
  sınırlılıklar, sonuç, teknik özellikler, teslim/iade, envanter, işlem günlüğü,
  gösterim anahtarı, hukuki dayanaklar, imza — tek tek açılır/kapatılır. Kapalı
  bölüm **üç çıktıya da** girmez. Tercih `case.report.sections`'ta saklanır.
- **56.12 şablon bölümleri (v2.220; v2.412–v2.413'te kaldırıldı):** rapor
  künyesi, kısa özet, ses iyileştirme, ASR/yapay zekâ, görev alanı dışı beyan,
  gizlilik ve EK-1…EK-7 bölümleri rapora basılmaz. Veriler eski dosyalarda
  korunur; yeni dosyada bu bölümler yoktur.
- **Sayfalı önizleme — A4 (v2.221):** Rapor görünümünde "Sayfalı önizleme
  (A4)" anahtarı. Varsayılan kapalı. Açınca kâğıt üzerinde A4 sayfa çizgileri
  ve "Sayfa N / M" etiketleri çizilir; genişlik değişince yeniden hesaplanır.
  Ekran kılavuzudur (kesin kırılma yazdırma/PDF'te); yazdırmada gizlenir;
  UDF/DOCX etkilenmez.
- **Teknik ortam alanları (v2.222):** Rapor görünümünde "Teknik özellikler ve
  inceleme ortamı" paneli; 7 elle doldurulan alan (iş istasyonu, işletim
  sistemi, ses yazılımı, meta veri aracı, dinleme donanımı, inceleme ortamı,
  diğer). Boş alan rapora "—" yazılır. Rapor bölümü `tech` varsayılan kapalı;
  birleştirmede boş alan dolar, dolu farklı değer sessizce ezilmez.
- **Rapor profilleri (v2.223):** Bölümler panelinde **Yalın (7)** · **Standart
  (19)** · **Tam 56.12 (27)** hazır kümeler; tek tıkla bölüm görünürlüğü
  ayarlanır, veri değişmez, sonra ince ayar yapılabilir.
- **Yazdırma yalnız rapor kâğıdı (v2.224):** Yazdır/PDF çıktısında bölüm
  paneli, teknik ortam alanları, hazırlık kartı ve anahtarlar gizlenir; yalnız
  rapor belgesi basılır.
- **Künye ek alanları (v2.225):** Rapor görünümünde "Rapor künyesi ek alanları"
  paneli; **Raporun ekleri** ve **Tarafsızlık/bağımsızlık beyanı** elle
  doldurulur, boşsa rapora "—" yazılır. Değerler yalnız Rapor künyesi bölümü
  açıkken görünür; üç çıktı aynı.
- **Kalite kontrolü / denetlenebilirlik (v2.226):** `qc` bölümü (varsayılan
  kapalı); otomatik sayaçlar (onaylı/bekleyen/45 sn/zaman/kapsam/delil zinciri/
  ekip/birleştirme) + ikinci kontrol alanları (yapan/kapsam/tarih). Boşsa "—".
- **Liste sağa yaslı (v2.187):** rozetler sağda, durum rozeti en sağda; satır
  34 px. Detaydaki "Onayla" düğmesi kaldırıldı: eylem satır menüsünde ve
  Enter'da; durum Kontrol seçicisinde.
- **Liste tek satır (v2.186):** satır 34 px, her genişlikte aynı; başlangıç–bitiş
  yan yana (kısa saat; ms detayda). Öncelik rozeti detayın durum satırında.
  Teknik düğmesi yok: analiz her zaman görünür, metnin altında.
- **Bölüm listesi dizin (v2.185):** satırda metin yok; numara · zaman ·
  rozetler. Metin tek kaynak: editör (ve satır ipucu). Satır 74 → 50 px.
- **Tek durum satırı (v2.184):** başlığın altında her bölümde görünen "Durum"
  satırı: Ses: hazır/yok · Anlamlı metin yok · Model tekrarı · Sessizlik ·
  Model çıktısı farklı. Yükseklik sabit; gizli öğe yok. Etiketler ekranda.
- **Birleşik işlem satırı (v2.183):** konuşmacı ve kontrol seçicileri başlıkta;
  onay ikon (✓, Enter), "Yeniden dinle"/"Anlaşılmadı" düğmeleri Kontrol
  seçicisine taşındı; profil Teknik'te. Üst bölge 76 → 42 px.
- **Dikey yer kazanımı (v2.182):** konuşmacı/kontrol tek satırda (etiketler
  `aria-label`/`title`); "ses yok" satırı tek satır; metin alanı 160 px korunur.
- **ASR kökeni Teknik'te (v2.181):** metin üstünde yalnız tek satır ipucu
  ("Model çıktısı farklı — karşılaştır"); model adı, tarih ve ham çıktı Teknik
  panelinde. Notlardaki "öncelik" satırı kaldırıldı; liste rozeti korunur.
- **Düzenleme bilgisi her zaman görünür (v2.180):** konuşmacı ve kontrol
  seçimleri başlığın altında; gözlem düğmeleri metnin altında. Teknik paneli
  yalnız analiz taşır (dalga/spektrogram, zamanlar, ölçümler).
- **Detay paneli ezilmez (v2.179):** canlı vurgu şeridi her zaman 48 px,
  metin alanı en az 160 px; içerik sığmazsa **panel kaydırır** (Teknik açıkken
  de). Not/uyarı/öneri satırı çıkınca düzen zıplamaz.
- **Sürükleyerek birleştirme (v2.178):** satırdaki **⋮⋮** tutamağını **komşu**
  satıra bırakınca iki bölüm birleşir. Yalnız komşu; filtre "Tümü" değilse
  kapalı; M tuşu ve satır menüsü korunur; Ctrl+Z ile geri alınır.
- **Satır menüsü (v2.177):** her bölüm satırında **⋮** (sağ tık da olur):
  birleştir · oynatıcı konumundan böl · aralığı çözümle · metin geçmişi ·
  sessizlik ölç · sil. Detaydaki "Diğer işlemler" katlaması kaldırıldı.
- **Birleştirme güvenliği (v2.176):** birleşen bölümün ham model çıktısı
  (`mergedFrom`), kelime zamanları ve gözlemleri korunur; farklı konuşmacı ve
  ikinci göz reddedilir; birleştirme/bölme delil günlüğüne yazılır.
- **"Ses yok" uyarısı (v2.174):** sesi bulunmayan kayıtta uyarı, Teknik paneli
  kapalıyken de görünür; bölüm değişiminde tazelenir.
- **Paket adında saniye (v2.173):** `AKIS_Paket_<dosya no>_<tarih>_<saat>-<saniye>.akis`.
  Aynı dakikada üretilen iki paket (sahip + yardımcı) karışmaz.
- **Önizleme tek kaydırma (v2.172):** rapor kâğıdı kendi yüksekliğinde akar;
  araç çubuğu yapışkandır. 100 bölümde kâğıt 196 px'lik kutudan **6.438 px**'e
  çıktı.
- **Kâğıt belge fontu ve punto tabanı (v2.169):** önizleme **Arial** ile çizilir;
  SHA-256 özeti **11 px**, tek aralıklı ve satır kırar. Rapor kâğıdında 11 px
  altı metin yoktur.
- Bakanlığın yayımladığı hukuk örneğine göre yedi bölümlü yapı:
  1. İncelemenin konusu, kapsam ve sınırları
  2. Bilirkişinin cevaplaması gereken sorular
  3. Gözlemlenmesi/incelenmesi istenen maddi unsurlar
  4. İnceleme yöntemi, bilimsel ve teknik dayanaklar
  5. Analiz, tespit ve değerlendirme
  6. Gerekçeli sonuç
  7. Ekler
- Kapak ve içindekiler ilk sayfada; ana rapor sonraki sayfadan başlar.
- **Konuşmacılar tablosu:** her konuşmacı için etiket, rol, cinsiyet, yaş
  aralığı, ölçülen perde ve ilgili kayıt/bölüm bilgisi. Üç çıktıda da yer alır.
- **Gözlem sütunu:** her deşifre bölümü için işaretlenen gözlemler (gürültü,
  üst üste konuşma, anlaşılmaz bölüm, müzik/ses efekti).
- **Kayıt kökeni ve teslim zinciri:** her kayıt için ortam türü (CD/DVD, USB
  flaş, taşınabilir disk, telefon…), ortam etiketi/seri no, teslim eden kişi,
  teslim tarihi ve kayıt cihazı bilgisi. Kaydın nereden geldiğini ve nasıl
  teslim edildiğini belgeler. Uzman beyanına dayanır; uygulama ortamı
  kendiliğinden tespit etmez. Rapora "Kayıt Kökeni ve Teslim Zinciri"
  tablosu olarak yansır.
- **İnceleme özeti (denetim kaydı):** v2.413'te rapordan kaldırıldı; veriler
  dosyada korunur, rapora basılmaz. Teslim kontrolü **Belgeler / Teslim**
  penceresinde canlı bir liste olarak durur.
- Rapor öncesi kontrol uyarıları (eksik alan, denetlenmemiş bölüm, dolgu metni).
- DOCX çıktısında üst bilgi, alt bilgi ve sayfa numarası.
- UDF çıktısı `templates/BOS.udf` sayfa ayarları ve stillerini korur.

## Delil paketi (v2.208; teslim zinciri v2.212; tablolar v2.213; araç 0.2 native + 1.6 yedek)

Ayrı edinme aracı + tarayıcıda doğrulama. Tarayıcı USB'yi **görmez**; edinme
`tools/edinme/edinme.ps1` ile yapılır, AKİS yalnız **doğrular ve belgeler**.
Araç **Deliller → Diğer kaynak → Edinme aracını indir** ile tek zip olarak iner
(`edinme.ps1`, `BASLAT.bat`, `OKUBENI.md`).

- **Araç (v2.498):** birincil araç **Edinim 0.2** native `edinim.exe` (GitHub Release); eski PowerShell 1.6 yedek.
- **Paket:** ZIP içinde `delil.json` + `delil.v2.json` + `disk.json` + `icerik/` dosyaları.
- **Yükleme (v2.468):** fizikî materyal kartı → **Delil paketini yükle ve bağla**.
  Fizikî kalem yoksa **Deliller → Diğer kaynak → Delil paketi yükle**.
- **Doğrulama:** her dosyanın SHA-256 özeti yeniden hesaplanır; üç durum:
  **Doğrulandı** / **Uyuşmuyor** / **Doğrulanamadı**. Hash yoksa
  "Doğrulandı" denmez.
- **Cihaz bilgisi:** model, seri no, **USB VID/PID (v2.495; yalnız okunabildiyse)**,
  birim etiketi (varsa), kapasite, yöntem, araç, operatör (ad + sicil), alınma
  zamanı. Bu bilgiler **edinme tutanağının beyanıdır**; cihaz bu ortamda okunmaz.
  Ucuz belleklerin `VendorCo ProductCode` gibi yer tutucu model bildirmesi ve
  etiketin boş olması normaldir; okunamayan değer **uydurulmaz**.
- **Teslim zinciri (v2.212):** **Teslim eden** (flash'ı veren kişi/kurum, ad +
  isteğe bağlı sicil/kayıt no) ile **operatör** (edinmeyi yapan) **ayrı**
  kaydedilir; teslim tarihi ve teslim yeri isteğe bağlıdır. Boş alan
  **uydurulmaz**. **TCKN istenmez.** Bilgiler paketten gelir veya elle girilir
  (Deliller → kayıt → **Kayıt kökeni ve teslim zinciri**).
- **Sürücü harfi raporda yok (v2.212):** `E:`/`D:` kanıt kimliği değildir ve
  platform değişince değişir; yalnız `delil.json` teknik izinde kalır.
- **Alet adı:** raporun ARAÇ sütunu ürün adını değil aleti yazar
  (`Edinim v1.1`). Ürün adı rapora girmez.
- **Envanter tablosu 7 ayrı sütun (v2.213):** DOSYA ADI · DOSYA BİÇİMİ ·
  DOSYA BOYUTU · SÜRE · SES KANALI · ÖRNEKLEME HIZI · SHA-256. Biçim uzantıdan
  (MP3/WAV/M4A…), kanal ve örnekleme hızı dosya çözülerek **ölçülür**; ölçülemezse
  “Bilinmiyor” yazar. Tek kaynak: `inventoryRows` (HTML/DOCX/UDF aynı).
- **Köken tablosu 8 sütun (v2.213):** KAYIT CİHAZI ve KAYIT TARİHİ **ayrı**;
  bilinmiyorsa “bilinmiyor”. Edinme yöntemi/aracı bu alanlara **yazılmaz**.
- **Edinme tablosu 9 sütun (v2.213):** CİHAZ ve ETİKET **ayrı**; OPERATÖR
  `Ad · Sicil`.
- **Edinim aracı 1.2 (v2.213/v2.214):** soru-cevap sihirbazı (kaynak, hedef, operatör,
  teslim zinciri, özet + onay), ilerleme çubuğu, `E`/`E:`/`E:\` kabul,
  UTF-8 BOM ile düzgün Türkçe, `İŞLEM DURDURULDU` özeti.
- **Paket v2 — disk yapısı (v2.215):** dosyalar `icerik/<cihaz-kökü>/<kaynak yolu>`
  altında, cihazdaki dizin yapısı **birebir** korunur; yapay `ses/` klasörü yok.
  Kök = seri no (yoksa etiket/model); klasör kaynağında klasör adı. `relPath`
  kaynak yolu, `packagePath` paket içi yoldur. Varsayılan **tüm dosyalar**;
  `-AudioOnly` yalnız ses. v1 paketler açılmaya devam eder.
- **Delil envanteri (v2.216):** Deliller görünümünde katlanır **Delil envanteri** paneli
  paketteki TÜM dosyaları (ses + ses dışı) klasör ağacıyla gösterir; arama ve
  paket seçimi vardır. Ses satırı ilgili kaydı açar. Envanter `case.disks[].files`
  alanında tutulur (ad, yol, boyut, SHA-256, rol, materyal bağı).
- **Gömülü metadata — cihaz beyanı (v2.217, genişletildi v2.418):** MP4/M4A
  `mvhd`/`©day`/`©too`, ID3v2.2/2.3/2.4 tarih ve yazılım alanları, WAV
  `bext`/`LIST-INFO` (kuyruk dahil), streaming/RF64/BW64 WAV, FLAC Vorbis
  `DATE`/`ENCODER` okunur. `origin.embedded` alanında saklanır. **Beyandır**;
  doğrulanmaz. Rapora **varsayılan açık** (`report.includeEmbedded`); bilinçli
  kapatma `report.embeddedExplicit` ile korunur. Kapalıyken bölüm çizilmez.
- **Gözlenen dosya zamanları (v2.216):** her dosyanın oluşturulma/değiştirilme/
  erişim zamanı `origin.fileTimes` alanına yazılır. Bunlar **kayıt zamanı
  değildir**; rapor köken tablosunun altında bu sınırı yazar.
- **`disk.json` (v2.215):** disk/bölüm/birim metadata'sı (offset, boyut, tür,
  dosya sistemi, etiket, birim seri no) + dizin listesi. **Raw sektör/boş alan
  yok**; imaj değildir. AKİS `case.disks[]` alanında saklar; materyal
  `origin.acquisition.diskId` ile bağlanır. Birleştirmede disk kimliğiyle
  eşleşir; farklı içerik çakışma bildirir.
- **Zip BOM korunur (v2.214):** indirilen zip'te `edinme.ps1` **UTF-8 BOM** ile
  yazılır. `fetch().text()` BOM'u sildiği için zip'te kayboluyordu; Windows
  PowerShell 5.1 dosyayı ANSI okuyup sözdizimi hatası veriyordu. Ayrıca betikte
  tipografik tire/akıllı tırnak kullanılmaz (BOM yine kaybolsa da çalışır).
- **Yeniden yükleme:** aynı SHA-256 varsa yeni kayıt açılmaz; mevcut kayıt ve
  düzenlemeler korunur, **yalnız boş alanlar** doldurulur ve günlüğe yazılır.
- **Uyuşmazlık:** sessizce geçmez; onay istenir, kabul edilirse raporda
  "Uyuşmuyor" yazar.
- **Delil günlüğü:** "Delil paketinden alındı" + "SHA-256 doğrulandı /
  UYUŞMUYOR / doğrulanamadı" girdileri zincirle yazılır.
- **Rapor:** **DELİL EDİNME VE DOĞRULAMA** bölümü; HTML/DOCX/UDF aynı metni
  üretir. Paket yoksa bölüm çizilmez.
- **Tier 1 sınırı:** silinmiş dosya/boş alan gelmez; "adli imaj" değil,
  "belgelenmiş dosya kopyası"dır. Yazılımsal salt-okunur, donanım
  write-blocker değildir; yöntem raporda yazılır.

## Rapor ekranı: iskelet · A4 · kontrol/revizyon (v2.227)

Rapor ekranı üç bölgeye ayrıldı; rapor ilk ekranda görünür. **İki çalışma
modu** vardır (v2.228): **Düzenle** (belge + iskelet; kontrol paneli kapalı) ve
**Kontrol** (panel açık). Kontrol maddeleri **önem sırasına göre** gruplanır:
engelleyen · uzman kontrolü · iyileştirme. Geniş sarı uyarı belgeden kaldırıldı;
uyarılar Kontrol panelindedir. İskelette **bölüm arama**, **kategori çipleri**
(Kapak · Ana · Teknik · Beyan · Kapanış) ve **"Yalnız açık"** anahtarı vardır;
bunlar yalnız görünürlüğü süzer, **rapor sırasını değiştirmez** (v2.229).
Araç çubuğunda **tek durum çipi** vardır ("Engelleyen eksik: N" · "Kontrol
bekliyor: N" · "Hazır"); iskelet "N dahil · M hariç" der, kapalı bölüm soluk
görünür (v2.230). **Dahil** (rapora girer) ile **Kontrol** (dinlenip onaylandı)
ayrı kavramlardır. Belgede bir bölüme tıklayınca sağda **odaklı düzenleyici**
açılır (v2.231): **İnceleme yöntemi · Teknik sınırlılıklar · Sonuç** serbest
metinleri burada yazılır; diğer bölümler veriden üretilir. **A4 kâğıdı contentEditable
değildir**; üç çıktı aynı metni üretir. **Sayfaya sığdır** anahtarı tek bir A4
sayfasını ekrana sığdırır (v2.232); tam ekranda dön/yazdır/UDF ve A4/sığdır
kontrolleri görünür kalır; sol iskelet kaydırırken görünür kalır. **Sayfa
görüntüleyici** (v2.233): rapor tek A4 sayfa penceresinde; ‹ › ve
PageUp/PageDown ile sayfalar arası gezinme, "Sayfa N/M"; "Sürekli" anahtarı
uzun kâğıt akışını korur. Tablolar sayfaya sığar (sabit düzen + sarma).
**Okuma metni bağımsız bölüm** (v2.234): iskelette kendi satırı; 5. bölüm kapalı
olsa da tek başına açılıp rapora girebilir; kanıt tablosu değişmez.
**Rapor alanları** (v2.235): Kontrol → Rapor alanları panelinden envanter,
köken, edinme ve seviye tablolarının sütunları tek tek açılıp kapatılır
(ör. SHA-256). Kapatılan alan üç çıktıda da görünmez; veri silinmez.
**Kanıt tablosu** (v2.236): Konuşmacı/Kontrol/Gözlem sütunları açılıp kapatılır;
**zaman aralığı ve çözümlenen konuşma zorunludur** (kilitli). EK-2 envanter ana
envanterle aynı sütun seçimini izler.

- **Rapor iskeleti (sol):** bütün bölümler ve **ekler** tek listede. Gövde ve
  ekler **↑↓** ile sıralanır, tek tek açılıp kapatılır. Hazır profil düğmeleri
  **v2.286'da kaldırıldı**; bölüm kümesini tek tek siz seçersiniz.
- **↑↓ alt ağacıyla taşır (v2.299):** bir bölümü ↑↓ ile taşıdığınızda **alt
  bölümleri de birlikte** hareket eder; sıra sessizce geri alınmaz. Aynı düzeyde
  komşu yoksa uygulama nedenini söyler (başka düzeye taşımak için sürükleyin).
  Sürükle-bırak ile bölüm **başka bölümün altına** bırakılınca **alt bölüm**
  (1.1 / A.1) olur; kenara bırakılınca aynı düzeyde sıralanır. Derinlik sınırsız,
  döngü engellenir; ↑↓ ve sürükleme aynı ağaç kuralıyla çalışır.
- **Soru dayanağı — bölümlere bağlama (v2.300):** İnceleme → Sorular kartında
  her soruya **zaman damgalı bölüm** bağlanır (bölüm seç → **＋ Bölüm ekle**;
  **×** ile kaldır). Raporun **Dayanak** satırı serbest notu **ve** bağlı
  bölümleri (`kayıt · 00:00:00.000 – 00:00:05.000 · “alıntı”`) yazar. Bağlı
  bölüm/kayıt silinmişse o bağ **yazılmaz** (uydurma dayanak yok). Serbest metin
  tek kaynaktır (`basisNote`); üç çıktı aynı metni üretir.
- **Parçalar ayrı ayrı (v2.261):** **kayıt bazında bulgular**, **soruların
  cevapları** ve **teknik sınırlılıklar** ayrı bölümdür; her biri tek başına
  açılıp kapatılır ve sıralanır. **Soru yoksa** "Cevaplar" bölümü hiç çizilmez.
- **Orijinalin korunması ve bütünlük (v2.261):** varsayılan **kapalı** bölüm;
  her kaydın **SHA-256** özetini, **doğrulama durumunu** (Doğrulandı /
  Uyuşmuyor / Doğrulanamadı) ve **delil günlüğü zincirini** yazar. Özet yoksa
  "hesaplanmadı" der; uydurma değer yazmaz.
- **56.12 Ana Şablon (v2.261–v2.285):** düğme **v2.286'da kaldırıldı**.
  Tanım geri uyum için şemada (`reportPresetLayout`) kalır; **otomatik
  uygulanmaz**. Kayıtlı bir düzenin sırası bozulmaz.
- **EKLER bölümü (v2.261):** gerçekten basılan ekleri listeler (EK-1, EK-2…);
  ek yoksa **"Bu raporla ek sunulmamıştır"** yazar. Boş vaat bırakmaz.
- **Numara türetilir (v2.289):** **çizilen her gövde bölümü** numara alır
  (1,2,3… veya A,B,C…); “ana bölüm / alt blok” ayrımı ve TOC’taki “–” işareti
  kaldırıldı. Bir bölüm kapatılınca numarada **boşluk kalmaz**; numarasız modda
  hiç numara yazılmaz. Alt başlık ana numaradan türetilir (5.1 / A.1…).
- **Veri yoksa sessiz değil (v2.289):** açık ama verisi olmayan bölüm iskelette
  **“veri yok”** rozeti taşır; nedeni ipuçunda ve açma bildiriminde yazar.
- **İçindekiler** gövde sırasını birebir izler; yalnız ana 7 başlık değil,
  çizilen tüm bölümler listelenir.
- **Kişiler paneli dosya çekmecesinde (v2.293):** **Dosyalar arası kişiler (K)**
  Analiz yerine **Dosya bilgileri** çekmecesinde; ekle/düzenle/sil orada. Kayıt
  kartındaki “Aynı kişi” bağlantısı yerinde. Silme onay ister; ses/metin korunur.
- **Konuşmacıları otomatik ön-atama (v2.301):** Konuşmacılar panelindeki
  **“Konuşmacıları önceden belirle (otomatik)”** düğmesi **boş** bölümlerin
  konuşmacısını ses benzerliğine göre **S1, S2…** olarak ön-atar. Bu bir
  **öneridir** (anonim kümeleme; **kimlik tespiti değildir**); dinleyip
  düzeltirsiniz, yanlışsa değiştirir veya **＋** ile yeni eklersiniz. Mevcut
  atamalar korunur, onay ister, **Ctrl+Z** ile geri alınır; ön-atama bölümde
  **≈ otomatik** rozetiyle görünür.

## Üst yazı ve belge ekleri (v2.323)

Üst yazı (sunuş yazısı) **ayrı bir belgedir**; bilirkişi raporu onun **EK-1**'idir.
Rapor ekranında **Rapor | Üst yazı** sekmeleri vardır; aynı A4 önizleme ve aynı
rapor biçimi (font/punto/marj) kullanılır.

- **Üst yazı alanları:** yer · tarih · konu · muhatap · imza unvanı · gövde.
  Boş alan satır üretmez; gövde boşsa varsayılan metin yazılır.
- **Zorunlu künye:** mahkeme, dosya no, bilirkişi adı. Biri eksikse üst yazı
  **hazır değil** denir, eksikler listelenir ve **çıktı üretilmez**.
- **Belge ekleri:** `case.letterAnnexes[]` sıralıdır; EK numarası **türetilir**
  (EK-1 rapor; sonrakiler bitişik). Türler: `report` (rapor) · `sections`
  (bölümlerden teknik ek) · `custom` (serbest başlık + metin). Eski
  `reportAnnex` kayıtları okunurken bölüm ekine çevrilir (göç). **Tek kopya:**
  eke alınan bölüm raporda kapanır; raporda yeniden açılırsa ekten çıkar. Ek belgesinde kapak, içindekiler,
  künye ve imza **yoktur**; bölüm başına sayfa sonu yoktur (kompakt).
- **Ek yönetimi:** sağ panelde **＋ Bölüm eki / ＋ Serbest ek**; satırda
  **↑ ↓ ⤓ ✎ ×**. Silme onay ister ve bölümleri önceki
  görünürlüğüne döndürür; Ctrl+Z ile geri alınır.
- **Çıktı:** `UstYazi_<dosya no>.udf` (+ isteğe bağlı `.docx`); rapor adı
  değişmedi. **“Üst yazı + rapor (2 dosya)”** ikisini birlikte indirir.
- **Tek kaynak:** `letterModel(c)` — ekran, DOCX ve UDF aynı metni üretir
  (`rapor-tutarlilik-testi` Senaryo 44).
- **Sınır:** uygulama e-imza üretmez; sayfa sayısı UYAP/Word düzenine bağlıdır.

- **Belge ekleri yönetimi (v2.324):** üst yazıya **teknik bilgiler** (bölümlerden), **rapor içi ek** ve **serbest ek** eklenir; sıralanır, indirilir, kaldırılır. Eke alınan içerik raporda tekrar etmez.
- **Üst yazı ayrı belge (v2.323):** Rapor ekranında **Rapor | Üst yazı** sekmesi. Üst yazı kendi UDF/DOCX dosyasıdır; rapor **EK-1**'dir; **“Üst yazı + rapor (2 dosya)”** tek tıkla indirir. Eksik künyede üretilmez. Ayrıntı: yukarıdaki “Üst yazı ve belge ekleri”.
- **Etiket menüsü onarıldı (v2.322):** menü **segment listesine doğru (sola)** açılır, deşifre metni alanını örtmez; **seçim yapılmasa da** üst × / alt “Kapat” / **Esc** / dış tıklama kapatır (inline `display` artık `[hidden]` kuralını ezmiyor). **“Etiketleri temizle”** yalnız `[etiket]` işaretlerini kaldırır — **metin korunur**, bilinmeyen köşeli parantezler dokunulmaz, onay ister. Yeniden çizimden sonra backdrop eşitlenir; etiket eklendikten sonra menü yine açılır.
- **Etiket menüsü eksiksiz + kapatma garantisi (v2.320):** Etiket menüsünde **32 etiketin tamamı** (15 gözlem kavramı dâhil) görünür; başlıkta **“Etiket ekle · 32”**. Alt **Kapat** şeridi sabittir; kapatma **yakalama aşamasında** da bağlanır. Menü yüksekliği etiket sayısına göre büyütüldü, kaydırılır.
- **Görünür sürüm + tek tık yenile (v2.319):** üst barda **⟳ vX.Y** düğmesi; tıklayınca sayfa `?t=` ile önbelleği kırarak yenilenir. İlk sürüm denetimi **hemen**, sonra 30 sn’de bir ve sekmeye dönüşte. Eski sürümde “Yeni sürüm hazır” şeridi.
- **Envanter bütünlüğü (v2.318):** EK-5 “Metin işaretleri” anahtarı **o sürümde menüdeki 18 etiketten** (`QUICK_TAG_DEFS`), “Gözlem işaretleri” **12 bayraktan** (`OBS_DEFS`) üretilir; eski/olmayan etiketler kaldırıldı. Etiket/Gözlem menülerinde **üst/alt Kapat + backdrop + Esc**; tarayıcının arama ×’i gizli; gözlem panelinde **Kapat ×**.
- **Etiket menüsü kapatma + onaylı temizleme (v2.317):** “Etiket ekle” menüsünde sağ üstte **× Kapat**; **Esc**, dış tıklama ve düğmeye tekrar basma da kapatır. **“Metni temizle”** artık **onay ister** (yanlışlıkla silme yok). Metin alanı **~3 satır** (min ~87 px); uzun metin kendi içinde kayar.
- **Menü kırpılması düzeltildi (v2.316):** “Etiket ekle” ve “Gözlem işaretle” menüleri artık **`position:fixed`** ve görünür alana oturtulur; `.seg-detail`/`.audio-card` gibi ataların `overflow:hidden` kutusuna hapsolmaz, sağa taşmaz. **Solda Etiket, sağda Gözlem** (rapor tablosunun GÖZLEM sütunuyla uyumlu); düğmeler ne işe yaradığını yazar. Menü dışarı tıklama/kaydırma/pencere boyutunda kapanır.
- **Dosya görünümü (v2.315):** soldaki **Dosya** ayrı bir **sayfa** açar — künye, taraflar, teslim durumu ve **tamamlanacaklar** tek ekranda. Düzenleme sağdaki **çekmecede** yapılır (form kimlikleri çoğaltılmaz). **✎ Düzenle** çekmeceyi açar; **Git ›** ilgili görünüme geçer; **Rapor kontrolü →** raporu Kontrol modunda açar.
- **Teslim tarihi zekâsı (v2.312):** görevlendirme tarihi + verilen süre → **son teslim tarihi otomatik** (elle yazılan korunur, `dueDateManual`); **kalan gün / gecikme** tek kaynaktan (`deliveryInfo`) Özet **TESLİM** panelinde, **durum çubuğunda** (“Teslim: N gün / gecikti”) ve **rapor ekranında**; rapor tarihi > son teslim ve gecikme **metinle** uyarır. Ray’da **Dosya** girişi. Tarih yoksa “—” (uydurma yok); gün farkı **takvim günü**.
- **Terim/konu listesi (v2.311):** rapor iskeletinde **TERİM VE KONU LİSTESİ** (varsayılan kapalı): en az 2 kez geçen anlamlı sözcükler + geçiş sayısı (`depozito (3)`). Özet değil; deterministik tarama yardımcısı. Üç çıktı aynı.
- **Kurumsal kâğıt biçimi (v2.310):** bölüm alt kuralı, tablo çerçevesi + başlık ayırıcı, çerçeveli imza bloğu, alt bilgi çift çizgi. Yalnız görsel; metin ve üç çıktı değişmez; renkler token.
- **Gömülü metadata tüm dosyada (v2.309):** “Dosyadan oku” büyük dosyada metadata’yı sondan da arar (ID3v1 / MP4 moov); baş 8 MB + gerekirse kuyruk 4 MB. Sonuç cihaz beyanıdır; doğrulanmış kayıt zamanı değildir.
- **Kanıt zaman çelişkisi (v2.308):** gömülü metadata (beyan) kayıt tarihi, dosyanın değişiklik zamanından (gözlem) belirgin sonra ise Kayıt bilgileri’nde **⚠** uyarı + rapor hazırlığında madde. Kanıt değil, dikkat işareti; çözülemeyen tarihte uyarı yok (1 gün tolerans).
- **Soru ↔ bölüm önerisi (v2.307):** Sorular kartında **“İlgili bölümleri öner”** soru metniyle anlamlı sözcük örtüşen bölümleri (zaman · alıntı · örtüşme sayısı) listeler; **Ekle** ile zaman damgalı dayanak bağlanır. Otomatik bağlama ve uydurma skor yok; bağlı bölüm tekrar önerilmez.
- **Satır ⋮ menüsünde konuşmacı işlemleri (v2.306):** bölüm satırı **⋮** menüsünde **“≈ Konuşmacıyı tahmin et”** ve **Konuşmacı** seçicisi (S1/S2…) vardır; çözümlemeyle aynı yerde. Mevcut tek kapı kullanılır.
- **Bölüm ↔ konuşmacı tablosu (v2.305):** Konuşmacılar sekmesinde her bölüm **zaman · kısa metin · konuşmacı seçici · ≈ öneri/durum** olarak listelenir; atama satırdan yapılır (Deşifre'ye gitmeden), değişiklik Deşifre'ye de yansır. Filtre: Tümü · Atanmamış · Otomatik. Kimlik değil; öneri/ön-atama anonim benzerlik.
- **Konuşmacılar kendi sekmesinde (v2.304):** kayıt kartı dört sekme: **Deşifre · Konuşmacılar · Ölçümler · Kayıt bilgileri**. Konuşmacı işi (ön-atama, ≈ tahmin, perde, tutarlılık, gömme) **Konuşmacılar** sekmesinde; spektrogram/seviye **Ölçümler** (eski “Analiz”) sekmesinde. Davranış aynı.
- **Konuşmacı yöntem notu (v2.303):** rapor araç çubuğundaki **“Konuşmacı yöntem notu raporda görünsün”** anahtarı (varsayılan **kapalı**) açılırsa ve **otomatik ön-atama** kullanıldıysa Konuşmacılar bölümüne dürüst bir yöntem cümlesi eklenir (ses benzerliğine dayalı anonim kümeleme; kimlik tespiti değildir). Aksi hâlde **yazılmaz** (uydurma beyan yok); üç çıktı aynı.
- **Bölüm bazında konuşmacı tahmini (v2.302):** bölüm detayında **≈?** düğmesi, o bölümü mevcut konuşmacıların ses örnekleriyle karşılaştırıp **öneri** verir (ör. **≈ S2 · 0.91**). **Uygula** ile atanır; onaylamadan atama **değişmez**. Belirsiz aralık (0,72–0,88) **işaretlenir**; kör uygulama yok. Kimlik tespiti değildir.
- **Benzer ses grupları (v2.292):** gömme ölçümünde **atanmamış** bölümler
  `Grup A · N bölüm` olarak gruplanır. **Git** / **Ata**; hedef konuşmacı seçilir,
  onay + Ctrl+Z + günlük. Otomatik atama yok; kimlik tespiti değildir.
- **Bölümü EKLER altına taşıma (v2.291):** her gövde bölümünün yanındaki
  **EK** düğmesi bölümü gövdeden çıkarır, EKLER altında **EK-N. başlık**
  olarak basar; alt başlıklar **EK-N.1** olur. İçerik aynı üreticiden, üç
  çıktı aynı. **G** gövdeye geri alır; Ctrl+Z ile geri alınır. Kanıt etkilenmez.
- **Tek EKLER bölümü (v2.290):** boş “EKLER” listesi (`s7`) varsayılan
  **kapalı** ve başlığı **“EK LİSTESİ”**; asıl **EKLER** (`annex`) varsayılan
  **açık**. EK-1… içerikleri tek yerde. İsteğe bağlı ek listesi açılabilir;
  eski `s7` tercihi `annex`e taşınır.
- **Ekler ayrı ve düzenlenebilir kayıttır:** her ek tek tek açılır/kapanır ve
  sıralanır; numara **EK-1…EK-N** bitişiktir (eski EK-4 boşluğu kapandı). Sağdaki
  **Ekler · başlık / içerik / not** panelinden başlık ve not düzenlenir; **＋ Yeni
  ek** ile özel ek eklenir/kaldırılır. Yerleşik ek gövdesi veriden üretilir.
- **A4 önizleme (orta):** kâğıt genişliğinden A4 sayfa kılavuzu; sayfa sayısı
  (`A4 · N sayfa`) gösterilir. Kılavuz niteliğindedir; kesin kırılma
  yazdırma/PDF’te oluşur. Kırpma yok.
- **Rapor kontrolü (sağ):** rapor hazırlığı maddeleri (tıkla → ilgili yere git),
  teknik ortam ve künye ek alanları panelleri.
- **Rapor revizyonu (sağ):** “Revizyon kaydet” o anki bölüm düzenini ve rapor
  metinlerini saklar (en çok 10). “Geri yükle” değişecek alanları söyler; iki
  revizyon **Farkları karşılaştır** ile alan grupları bazında kıyaslanır.
  **Ses ve deşifre kanıtı revizyona girmez.**
- **Tek kaynak:** sıra/numara/başlık/TOC ve üç çıktı (HTML/DOCX/UDF) aynı
  tanımdan (`REPORT_SECTION_DEFS`, `case.report.layout`) beslenir.
- **Yazdırma/tam ekran:** yalnız rapor kâğıdı çıkar; iskelet/kontrol/revizyon
  panelleri gizlenir.

## Mesleki sınırlar (uygulama bunları yapmaz)

- Hukuki değerlendirme ve bilirkişi kanaati üretmez.
- Konuşmacı kimliği, kayıt orijinalliği veya montaj tespiti yapmaz.
- E-imza üretmez, UYAP'a belge göndermez.
- **USB/cihaz edinmez.** Cihaz bilgisi edinme tutanağının beyanıdır; cihaz bu
  ortamda okunmaz. Tier 1 çıktısı "adli imaj" değil, "belgelenmiş kopya"dır.
- Kontrol edilmemiş deşifreyi doğrulanmış gibi göstermez.
- Yapılmayan incelemeyi rapora yazmaz.

## Fizikî dosya teslim ve iade (v2.330)

Mahkemenin **fizikî olarak** teslim ettiği dava dosyası ve ayrı materyaller
(USB, CD, DVD, harici disk, mühürlü zarf) **Dosya** alanında kaydedilir.
Teslim ve iade **ayrı tarih/saat** ile tutulur; iade ekranına ilk teslim listesi
aynen gelir ve **hiçbir materyal kendiliğinden iade edilmiş sayılmaz**.
İade edilmeyen materyal açık uyarı olarak görünür. Dizi pusulası
verildi/verilmedi/belirtilmedi olarak işaretlenir, taranmış kopyası eklenebilir.
**Teslim tutanağı** ve **iade tutanağı** ayrı UDF/DOCX (imza alanlı) indirilir.
Raporun **EK-1 (materyal teslim ve iade tutanağı)** bölümü bu kayıttan üretilir;
ses kaydı kökeni (`origin`) ile karışmaz. Dosya yalnız **UYAP erişimi**yle
incelendiyse bu bölüm boş kalabilir ve **zorunlu değildir**. Belge kopyaları
`.akis` paketine girer; uygulama e-imza üretmez. Test: `birim [162]`,
`rapor` 46, `tasarim [2dg]`.

## Belge paketi: UDF + DOCX (v2.331)

Üst yazı ekranındaki **⤓ Tüm belgeler (UDF + DOCX)** düğmesi üst yazıyı, raporu
ve belge eklerini **tek ZIP'te** indirir; **her belge iki biçimde** bulunur:
`.udf` (Bilirkişi Portalı/UYAP) ve `.docx` (Word kopyası). İçindeki
**`belgeler.json`** (`akis.documents.v2`) her dosyayı **ayrı satırda** listeler:
`sequence`, `annexNo`, `kind`, `format`, `label`, `file`, `bytes`, `sha256`;
üstte `hashAlgorithm`, `createdAtUtc`, `manifestVersion` ve `case` künyesi vardır (ürün sürümü yazılmaz).
**`SHA256SUMS.txt`** her dosya için `<hash>  <dosya>` satırı taşır. Hash
hesaplanamazsa veya bir belgenin bir biçimi üretilemezse paket **eksik
indirilmez**; hangi belge/biçim olduğu yazılır. ZIP bir **arşiv/taşıma**
paketidir; UYAP'a tek belge gibi gönderilmez. Test: `rapor` 47,
`tasarim [2dh]`.

## Teslim tarihi ve gecikme uyarısı (v2.308/v2.312/v2.338)

Son teslim tarihi görevlendirme tarihi + süreden hesaplanır (elle yazılan korunur). Özet ekranında, durum çubuğunda ve rapor çıktısında “N gün kaldı / N gün gecikti” yazar. **Gecikmiş dosya açılışta bir kez kırmızı şeritle bildirilir** (#dueNotice): dosya adı, gecikme günü ve son teslim tarihi; “Dosyayı aç” Dosya sayfasına gider. Şerit günde bir kez çıkar ve dosyaya yazılmaz; tarih yoksa uyarı üretilmez (uydurma yok).

## Teslim kontrol listesi (EK-5, v2.339)

Raporun **EK-5 “Son kontrol listesi”** eki teslimden önce otomatik denetim yapan **TESLİM KONTROLÜ** tablosu taşır: künye alanları, kayıt/bölüm durumu, kontrol bekleyen bölüm, belirsiz okumada seçim, konuşmacı ataması ve kod çakışması, kapsama, SHA-256 doğrulaması, son teslim tarihi, rapor tarihi ≤ son teslim ve fizikî materyal iadesi. Durum **metinle** yazılır: Tamam · Eksik · Bilgi. "Bilgi" eksik değildir (isteğe bağlı ya da ölçülmemiş); uydurma "Eksik" üretilmez. Tablo HTML/DOCX/UDF çıktısında **aynı satırları** basar.

## Rapor içi ekler — kaldırıldı (v2.409)

Rapor içi ek katmanı **kaldırıldı**. Rapor yalnız tek gövde listesini basar; “Rapor eki N.” başlığı ve EKLER sarmalayıcısı yoktur. Üst yazının **EK-1/EK-2…** belge ekleri ayrı belgelerdir ve aynen çalışır. Eski dosyalardaki rapor içi ekler açılırken bölümler gövdeye, özel ek metinleri serbest bloğa taşınır; üç çıktı (HTML/DOCX/UDF) aynı içeriği üretir.

## Tarafsızlık beyanı (v2.341)

Künyede **“TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI”** satırı vardır. 56.12 künyesi bu alanda “engel bulunmadığı” ya da “varsa açıklama ve merciye bildirim” ister; alan **taahhüt değil beyandır**. Varsayılan **boştur** ve boşsa rapora satır basılmaz; uygulama kendiliğinden beyan yazmaz. **“Engel bulunmadığını yaz”** düğmesi hazır cümleyi yalnız açık tıklamayla koyar (dolu alan ezilmez). Satır, künye alanlarından kapatılabilir; rapor revizyonuna girer. Eski sürümden kalan `report.annexList` alanı v2.409’da tamamen kaldırıldı.

## Varsayılan metinler (v2.342)

**Ayarlar → Kendi varsayılan metinlerim**: inceleme yöntemi, teknik sınırlılıklar ve sonuç metni bir kez yazılır; her yeni dosyada gelir (kod değişikliği gerekmez). Metin **dosyaya yazılmaz**; boş alanın yerine basılır. Bölüm düzenleyicide **VARSAYILAN METİN** rozeti ve **Varsayılana dön** düğmesi vardır. Tarafsızlık beyanı kapsam dışıdır (kişisel beyan, kendiliğinden dolmaz). Depo yalnız bu tarayıcıdır (`akis.defaults`); pakete girmez.

## Kayıtlı metinlerim (v2.343)

Rapor bölümü metin alanlarının altında **Kayıtlı metinlerim** kutusu vardır: metni kısa adla kaydedin, sonraki dosyalarda **tek tıkla** alana ekleyin. Kayıtlar **yalnız bu tarayıcıda** tutulur (`akis.textLibrary`); dosyaya ve pakete girmez, birleştirmede çakışma üretmez. Ekleme kopyadır (canlı bağ yok); dolu alan **onayla** değişir, silme onay ister. Kapsam: inceleme yöntemi · teknik sınırlılıklar · sonuç; tarafsızlık beyanı kütüphanede yer almaz (kişisel beyan).

## Metin envanteri (v2.344)

Uygulamadaki tüm rapor metinleri `docs/METIN_ENVANTERI.md` içinde tek listede toplanır (künye, bölüm girişleri, beyan, gizlilik, dayanak, ASR, fizikî tutanak, üst yazı, kısa etiketler) ve nerede düzenlendiği yazılır. Belge **koddan üretilir** (`node tools/metin-envanteri.mjs`); `surum-testi` güncelliğini denetler.

## Tek düzenleme yeri (v2.345)

Yöntem, teknik sınırlılıklar ve sonuç metinleri **yalnız** Rapor görünümünde (belgede bölüme tıkla → Bölüm düzenle) düzenlenir; İnceleme görünümünde ikinci kopya yoktur, yalnız yönlendirme düğmeleri vardır. Yeni dosyada hangi metnin geleceği Ayarlar → Kendi varsayılan metinlerim ile belirlenir.

## Rapor dili (v2.347)

Rapor metinleri bilirkişinin kendi anlatımıyla yazılır: inceleme yöntemi birinci kişidir; “ASR / yapay zekâ / model çıktısı / diarizasyon / embedding / pipeline” gibi terimler ana anlatımın zorunlu dili değildir (teknik kayıtlarda ve gerektiğinde kullanılabilir). Otomatik çözümleme bölümünün başlığı **İNCELEME VE ÇÖZÜMLEME YÖNTEMİ**’dir. SHA-256, doğrulama, sayım, imza ve kümeleme iddiaları gerçek duruma **koşulludur**; kontrolü tamamlanmamış bölüm onaylanmış sayılmaz. S/K açıklaması tek yerde; teknik algoritma ayrıntısı ana rapora taşınmaz.

## Düzenlenebilir rapor metinleri (v2.348)

**Ayarlar → Kendi varsayılan metinlerim** 8 rapor metnini kapsar (yöntem, sınırlılıklar, sonuç, hukuki dayanaklar, bütünlük notu, seviye açıklaması, teslim kontrolü notu, gömülü metadata açıklaması). Metinler **yalnız bu tarayıcıda** saklanır, dosyaya yazılmaz; bölümü açık olan tüm raporlarda kullanılır. Her metin tek tek varsayılana döndürülebilir; hukuki dayanak metninde doğrulanmamış mevzuat/standart künyesi eklenmemesi uyarısı vardır. Tarafsızlık beyanı kapsam dışıdır.

## Boş tablo kuralı (v2.350)

Veri yoksa rapor **boş tablo basmaz**: envanter, kayıt kökeni, konuşmacılar, EK-2 ve EK-3 bölümlerinde yalnız “kayıt yok” cümlesi yazılır; “—” satırları ve görünmez karakter kullanılmaz. Üç çıktı (HTML/DOCX/UDF) aynı cümleyi verir. Yazılım desteği kullanılmadıysa çözümleme bölümünde “yararlandım” girişi ve doğrulama cümlesi basılmaz. Önceki sürümlerin eski yöntem metni, uzman düzenlemediyse yeni anlatıma çevrilir.

## Rapor metinleri ayrı pencerede (v2.361)

16 varsayılan rapor metni Ayarlar'dan çıktı: **Rapor → 📄 Metinler** veya
**Ayarlar → Rapor metinleri · Pencereyi aç**. Ayarlar üç sekmeye indi
(Görünüm · Model · Depolama). Arama ve "Varsayılana dön" aynı çalışır.

## Ayarlar sekmeleri (v2.360)

Ayarlar dört sekmeye ayrıldı (Görünüm · Metinler · Model · Depolama); son sekme
hatırlanır. “Kendi varsayılan metinlerim” 16 metin kapalı başlık hâlinde ve
aranabilir. Ölçüm: tek liste 3.453 px (4,7 ekran) → sekme başına 1,0–1,8 ekran.

## Rapor özeti girişi düzenlenebilir (v2.359)

“RAPORUN KISA ÖZETİ” giriş paragrafı: Ayarlar → Kendi varsayılan metinlerim →
“Rapor özeti girişi” (kendi standardınız) veya Rapor → özet bölümü → Bölüm
düzenle (yalnız bu dosya). Sıra: dosya → kullanıcı → uygulama metni. Üç çıktı
aynı metni basar.

## Notu bölüme bağlama (v2.358)

Ses görünümünde bölüm seçiliyken deftere yazılan not o bölüme bağlanır
(`materialId` + `segmentId`). Notta **↪ Bölüm N · aralık** bağlantısı, bölüm
satırında **📝 N** rozeti görünür; bağlantı o bölümü deşifrede açar. Bölüm
silinirse not korunur, yalnız bağ "Bölüm silinmiş" olur. Notlar rapora girmez.

## Yalnız not yazılan dosya kaydedilir (v2.357)

Çalışma notu (ve inceleme konusu) dosya verisidir: yalnız not yazılmış dosya da
kaydedilir, pakete ve arşive girer. Boş metinli not dosyayı doldurmaz. Hiç veri
yoksa dosya yine kayda yazılmaz. Koruyan test: `birim [176]`.

## Dosya notları — kişisel defter (v2.356)

Bilirkişi dosyayı incelerken not tutabilir: üst barda **📝 Dosya notları** veya **Alt+N** (dosya kapsamlı).
Notlar zaman damgalıdır; sabitlenebilir, aranabilir, kopyalanabilir ve tek tıkla
cevaplanacak sorulara aktarılabilir. **Rapora, eklerine ve belge çıktılarına
girmez** (otomatik test). Paket oluştururken notlar istenirse paket dışında
bırakılır. Silme onaylıdır ve Ctrl+Z ile geri alınır.

## Anlamlı bölüm anahtarları (v2.436)

Bölüm anahtarları artık **anlamlı**: `s1…s6` → `assignment`, `questions`,
`examinedItems`, `method`, `findings`, `conclusion`; `kapak` → `cover`,
`toc` → `contents`. Eski dosyalar **alias** ile okunur: sıra, görünürlük, başlık,
arşiv ve kullanıcı profilleri **kaybolmaz** (göç testi: `sema`). Kullanıcı
anahtarları görmez; belgede başlık görünür. Diğer anahtarlar (`origin`, `levels`,
`answers`, `limits`…) zaten anlamlı olduğu için **değişmedi**.

## Sıra tek kaynak (v2.435)

Bölüm sırası artık **tek yerden** gelir: `REPORT_BODY_ORDER` ile
`REPORT_SECTION_DEFS` aynı sırayı verir. Kanonik sunuş:
**kapak → içindekiler → künye → görevlendirme → …**. İçindekiler numaralı
içeriğin önündedir. Ayrıca sütun başlığı iki listesi (`REPORT_TEXT.*Headers` ile
`REPORT_COLUMN_LABELS`) eşitliği **testle** korunur; düzenleyicide eksik kalan
“veriye git” hedefleri (`packagingRecord`, `findings`, `legalBasis`) tamamlandı.
Koruyan test: `birim [90a]` + sıra testleri.

## İçindekiler (v2.434)

İsteğe bağlı **İÇİNDEKİLER** sayfası eklendi; **varsayılan kapalı**. Açıldığında
kendi sayfasında ve **numarasız** basılır; gövde sırasıyla **yalnız numaralı ve
çizilen** bölümleri listeler (`1. KÜNYE`, `2. GÖREVLENDİRME…`). Kendini, kapağı
ve diğer numarasız bölümleri listelemez. **Sayfa numarası yazılmaz** (DOCX/UDF’te
alanla hesaplanır, UYAP’ta tutmayabilir; tutmayan numara uydurma olur). Bölüm
kapalıysa listeden de düşer. Üç çıktı aynı satırları basar. Koruyan test:
`rapor 82`, `birim`.

## Kapak (v2.433)

İsteğe bağlı **KAPAK** sayfası eklendi; **varsayılan kapalı** (mevcut rapor görünümü
değişmez). Açıldığında kendi sayfasında ve **numarasız** basılır: merci (büyük harf),
belge adı, dosya/referans no, rapor no, konu, ilgi yazısı, inceleme ve rapor tarihi,
bilirkişi kimliği. Sabit “T.C.” satırı yoktur; yalnız dosya verisi basılır. Kapak
açıkken gövde numaraları **kaymaz** (1. KÜNYE, 2. GÖREVLENDİRME…). Üç çıktı aynı
satırları basar; kapaktan sonra sayfa kırılır. Koruyan test: `rapor 81`, `birim`.

## Kurum profili (v2.432, üst yazı v2.479)

Rapor yalnız mahkemelere değil **kurum/kuruluşa** da sunulabilir: “Rapor türü”
listesine **Kurum / Kuruluş (mahkeme dışı)** eklendi. Bu profilde belge adı
**TEKNİK İNCELEME RAPORU**, merci **Raporun Sunulacağı Kurum / Kuruluş**, numara **REFERANS NO**,
taraflar **TALEP EDEN / İLGİLİ**, konu **İNCELEME KONUSU**, tarih **OLAY TARİHİ**
olur; görevlendirme cümlesi **“Talep: …”** diye başlar ve bölüm başlığı
**“TALEP, İNCELEMENİN KONUSU VE SINIRLARI”** olur. Üst yazıda **“T.C.” basılmaz**;
gövde **“Kurumunuzun talebi kapsamında hazırlanan teknik inceleme raporu…”**,
konu **“Teknik İnceleme Raporunun Sunulması”**, EK-1 etiketi **“Teknik İnceleme Raporu”**,
ilgi satırı **“Kurumunuzun … tarihli talep yazısı”** olur. Raporun sunulduğu kurum
talep edenle aynıysa aynı ad iki kez yazılmaz; “Raporun sunulduğu kurum aynı
zamanda talebi yapan taraftır.” notu düşülür. Nokta ile biten kısaltmada (A.Ş.,
Ltd. Şti.) otomatik yönelme eki yapılmaz; resmî makam satırı **Muhatap** alanına
yazılır. Yeni veri alanı gerekmez; mevcut künye alanları kullanılır. Üç çıktı aynı
etiketleri basar. Koruyan test: `rapor 80`, `sema` (tür listesi), `birim [206]`.

## Künye ayrı bölüm (v2.431)

Rapor **1. KÜNYE** ile başlar: mahkeme/merci, dosya no, **rapor no**, dava/soruşturma
konusu, dava/suç/takip tarihi, taraflar ve vekilleri, inceleme tarihi. Dosya kimliği
artık **kapatılabilir bir bölümün içinde değildir**; görevlendirme bölümü kapatılsa
da künye kalır. Boş alan satır olarak basılmaz; zorunlu alan (merci, dosya no) boşsa
künye içinde tek satır uyarı yazar. Merci adı görevlendirme cümlesinde **tekrar
edilmez**. Künye kapatılırsa rapor öncesi kontrol uyarır. Bölüm anahtarı `identity`,
başlık `KÜNYE`; üç çıktı aynı satırları basar. Koruyan test: `rapor 79`, `birim`.

## Görevlendirme bölümü 56.12 diliyle (v2.355)

Raporun **2. bölümü** **"GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI"** başlığıyla
gelir (56.12 ana şablonu); iskelet etiketi de aynı dili kullanır. Başlık tek
kaynaktan gelir (`REPORT_SECTION_DEFS`), kullanıcı başlığı korunur. Ölü ikinci
başlık listesi (`REPORT_TEXT.sections`) kaldırıldı.

## Dava konusu ≠ inceleme konusu (v2.354)

Rapor künyesindeki konu (`subject`) hukuki uyuşmazlığı; görevlendirme bölümündeki **İnceleme
konusu** (`examinationSubject`) bilirkişiye verilen teknik görevi anlatır. İkisi
ayrı alandır; inceleme konusu boşsa 1. bölümde satır yazılmaz. Form yer tutucusu
türe göre değişir. İnceleme görünümündeki alan **"Görevlendirme kapsamı ve
sınırları"** adını taşır. Koruyan testler: `birim [174]`, `rapor 55`,
`tasarim [2dr]`.

## Ölü kod temizliği (v2.353)

Üretimde çağrılmayan 9 yardımcı fonksiyon kaldırıldı; davranış değişmedi.
Testler canlı karşılıkları sınar (`exportPlanFor`, `casesForStorage`,
`isHumanApprovedReview`, `asrProfile`). Paket sözleşmesi belgesi
`exportPlanFor(cases, activeCaseId, scope)` olarak düzeltildi: kapsam (`scope`)
taşımayan plan fonksiyonu yazılmaz.

## Okunabilirlik: biçim ipucu satırı (v2.352)

Ses görünümündeki yükleme alanının altında desteklenen biçimleri yazan satır
(WAV · MP3 · M4A · OGG · FLAC · AAC · MP4/MOV/WEBM · delil paketi) artık tema
renginden (`--ink-3`) gelir. Önce ham hex taşıyordu ve açık/sepya temada
okunabilirlik ölçütünün altındaydı (2.48:1 / 2.30:1 → 5.93:1 / 6.11:1).
Davranış değişmedi; koruyan test `tasarim [2dq]`.

## Kurgusal demo paketi (v2.351)

`sample_data/demo/AKIS_Demo_Kurgusal.akis` gerçek veri girmeden denemek içindir: 2 gerçek örnek ses kaydı, 12 bölüm (onaylı · belirsiz okuma · bekleyen · anlaşılmadı), S1/S2 ve K1 konuşmacı eşleştirmesi, 3 soru, kayıt kökeni, fizikî teslim/iade tutanağı ve üst yazı. **Paketten yükle** ile açılır. Tamamen kurgusaldır; gerçek dava verisi değildir.

## Rapor alanları: eksik 7 tablo (v2.392)

Rapor ayarları → **Alanlar** listesine yedi tablo daha eklendi: **Teslim/iade materyalleri · İşlem günlüğü · Gösterim anahtarı · Son kontrol listesi · Gömülü bilgi · Bütünlük · ASR / çözümleme**. Her tablonun sütunu tek tek açılıp kapatılır; kapatılan sütun **üç çıktıda da** (HTML/DOCX/UDF) basılmaz. Veri silinmez; yalnız gösterim değişir. Blok tabloları `columns` alanıyla süzülür (`recordTableCols`).

## Sütun genişliği: tek model (v2.393)

Sütun genişlikleri tek bir **göreli ağırlık** modelinden (`REPORT_COLUMN_WEIGHTS`) türetilir. HTML `<colgroup>` yüzdesi, Word (DOCX) twip (içerik 10206), UYAP (UDF) `columnSpans` (≈510) aynı oranı kullanır. Kanıt tablosunda metin sütunu üç çıktıda da en geniştir. Bir sütun kapatılınca kalanların oranı korunur.

## Alan görünümü: tablo · düz liste · yan yana (v2.394)

Rapor ayarları → **Biçim → Alan görünümü**. Künye alanları **Yan yana** (iki sütun, varsayılan), **Tablo** (kenarlıklı) veya **Düz liste** (her alan tek satır, tam genişlik) gösterilir. Seçim ekran + yazdırma/PDF + Word + UYAP çıktısına uygulanır; metin ve alanlar değişmez, boş alan satır üretmez. Eski "Künye düzeni" (sade/klasik) yeni üçlüye eşlenir.

## Kâğıttan ⚙: bölüm → ayar grubu (v2.395)

Rapor kâğıdında ayarı olan bölüm başlıklarında **⚙** düğmesi vardır. Basınca sağ **rapor ayarları** çekmecesi açılır, ilgili sekme seçilir ve o bölümün ayar grubu (künye alanları ya da tablo sütunları) kısa süre vurgulanır. Eşlemesi olmayan bölümde ⚙ çizilmez. ⚙ yalnız ekranda; yazdırma/PDF, DOCX ve UDF çıktısında görünmez.

## Belge kimliği ve künye (v2.401)

Her dosyaya mahkemenin **dosya numarasından ayrı** bir **rapor no** verilir
(`R-<yıl>-<kısa kimlik>`, ör. `R-2026-A1B2C3`). Rapor no kapakta **RAPOR
TARİHİ'nin hemen altında** görünür; ilk üretimde yazılır ve her açılışta
değişmez. Dosya bilgileri → **Bilirkişi künyesi** altındaki **Rapor no**
alanından elle değiştirilebilir; elle yazılan değer korunur (otomatik öneri
onu ezmez). **Dosya numarası** (mahkemenin numarası) üst bilgide kalır; **56.12**
uzmanlık kodu sol alttadır ve rapor no ile karışmaz. Sicil numarası etiketi her
yerde aynıdır: **Bilirkişilik Sicil No**. QR yoktur (doğrulanabilir hash sayfası
olmadan süs olur).

## Fizikî materyal: zarf açma ve maddi unsurlar ağacı (v2.402)

Fizikî dosya kaydına **zarf açma / materyal sayımı** eklendi: açılma tarihi/saati,
açan (bilirkişi), tanık ve not; materyale **kapasite/boyut** (ör. 32 GB). Bunlar
teslim ve iade tarihlerinden ayrıdır. **Zarf açma ve materyal sayım tutanağı**
ayrı UDF/DOCX belgesi olarak indirilir; teslim ve iade tutanakları korunur.

Raporun **“Bilirkişiden gözlemlenmesi ve incelenmesi istenen maddi unsurlar”**
bölümü düz dosya listesi değil, **hiyerarşik metin ağacıdır**: fizikî dosya →
kalemler → edinim → içerik + ilgili kayıtlar. **Fizikî kalem ile ona bağlı
dijital ortam aynı cihazsa tek kayıt** olarak yazılır; ikinci kez ayrı cihaz
gibi listelenmez. Kayıt bağı dosya bağları ve edinim `diskId` üzerinden
kurulur; bağ yoksa “ilgili kayıt: belirtilmedi” / “edinim: belirtilmedi”
yazar, kayıt adı uydurulmaz. **Teknik dosya envanteri tablosundan ayrıdır**;
biri “ne teslim edildi”, diğeri “hangi dosya hangi teknik özellikte incelendi”
sorusunu cevaplar. Fizikî kayıt yoksa uydurma satır basılmaz; “Rapor
alanları”nda kapatılan materyal sütunu (ör. seri no) ağaçta da görünmez.
Teknik dosya envanterinde her ortam “fizikî kalem: 1. …” diye kaleme bağlanır;
iş akışının 4. adımı ve rapor hazırlığı eşleşmemiş kalem/ortam varsa “bağsız”
uyarısı verir. Üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

## Terminoloji, başlık ve dil birliği (v2.403)

Raporda tek terim **“Deşifre”**dir; bölüm başlıkları **KAYIT BAZINDA BULGULAR VE
DEŞİFRE** ve **DEŞİFRE GÖSTERİM ANAHTARI** olur. Süreler **dk:sn** (ör. 03:12)
biçiminde gösterilir; tablo başlığı **“SÜRE (dk:sn)”**, konuşmacı aralığı **“İLK
DUYULMA – SON DUYULMA”**dır. Dosyalar arası kişi eşleştirmesi raporda
**“tarafımca yapılan eşleştirme”** (ekranda **elle eşleştirme**) olarak geçer.

Görevlendirme bölümü **üç parçadır**: görevlendirme bilgisi · kapsam ve sınırlar
· inceleme konusu; boş alan uydurma cümle üretmez. Soru yoksa **“Görevlendirme
yazısında bilirkişiye soru yöneltilmemiştir.”** yazılır. Rapor kendi işini
**birinci kişiyle** anlatır. **Hukuki ve yöntemsel dayanaklar (v2.484)** beş
paragraflık genel çerçevedir: 6754, 5271, 6100, 6698 ve 5237 sayılı kanunlar;
Adalet Bakanlığı Bilirkişilik Daire Başkanlığı resmî rehberi ve alt uzmanlık
listesi; 56.12 alt uzmanlık tanımı; KVKK özel nitelikli veri rehberi. Bölüm
**hukuki görüş/nitelendirme içermez**; somut dosyada uygulanacak hükümler
görevlendiren merci tarafından belirlenir. Zorunlu yükümlülükler ile milisaniye
zaman damgası, SHA-256, iki aşamalı dinleme, ikinci kişi kontrolü gibi yöntemsel
tercihler ayrılır; yapılmayan iş yapılmış gibi yazılmaz. **Gizlilik** metni
tamamlanmıştır (yetkili merci de paylaşmamalıdır). **Ses düzeyi** değerleri
**ölçülür**, “tahmin” denmez; kalibre edilmiş dB SPL ölçümü olmadığı ve bunun
**deşifre güvenilirliğine destek verisi** olduğu açıkça yazılır; ayrı akustik/
teknik bilirkişilik, kayıt zinciri analizi veya montaj tespiti değildir;
görevlendirme yalnız deşifre ise bölüm kapatılabilir. Üç çıktı (HTML/DOCX/UDF)
aynı metni üretir.

## Otomatik anlatım taslakları (v2.404)

Bölüm düzenleyicide **Kısa özet**, **İnceleme yöntemi**, **Teknik sınırlılıklar**
ve **Sonuç** alanlarında **“Taslak oluştur”** düğmesi vardır. Taslak **ölçülen
verilerden** üretilir (inceleme konusu · materyal · yöntem · temel bulgular ·
sınırlılık · sonuç başlığı) ve **kendiliğinden rapora girmez**; yalnız açık
tıklamayla alana yazılır. Dolu alanda **onay** istenir. **Otomatik hukuki kanaat
yoktur.**

**Yöntem üç paragraftır:** yöntem · bilimsel dayanak · teknik dayanak.
**Varsayılan yöntem (v2.480–v2.481)** üç alt başlığı açıkça yanıtlar:
**İnceleme yöntemi** (dinleme, zaman damgalı deşifre, konuşmacı etiketleme,
insan kontrolü, tahmin yasağı), **Bilimsel dayanak** (doğrudan dinleme ve
kayıtla karşılaştırma; kimlik tespiti değildir; belirsizlik gizlenmez; tek
otomatik çıktıya dayanılmaz) ve **Teknik dayanak** (teknik özellikler/orijinalin
korunması/SHA-256 ilgili bölümlerde; otomatik çözümleme yalnız ön taslak;
ölçülmeyen değer yazılmaz). “Taslak oluştur” bu üç parçayı korur ve ilk paragrafa
gerçek kayıt/bölüm sayısını yazar; uydurma ölçüm veya mevzuat künyesi eklemez.
Yöntem boşsa ve yerleşik varsayılan kullanılıyorsa rapor hazırlığı **“Varsayılan
yöntem metni kullanılıyor”** maddesiyle uyarır; “git” bölüm düzenleyiciyi açar.
Eski varsayılan metni taşıyan dosyalar bir kez yeni metne çevrilir; bilirkişinin
kendi metnine dokunulmaz.
**Sınırlılıklar** ölçümlerden otomatik beslenir: anlaşılmadı/belirsiz/yeniden
dinlenecek sayıları; ölçüldüyse seviye/kırpılma, sessizlik, konuşmacı ses
tutarlılığı, gömülü metadata, ses kapsamı, 45 sn üstü bölüm ve zaman sorunları.
**Ölçüm yoksa satır yazılmaz.** Çok paragraflı özet/yöntem üç çıktıda aynı
paragraflara bölünür.

## Belgeler ve teslim (v2.405)

Rapor ekranı → **⋯ Diğer → Belgeler / Teslim** penceresi: belge setini seçip
**UDF + DOCX** olarak ZIP indirir (`belgeler.json` + `SHA256SUMS.txt`); **UYAP
alındısı** (tarih, evrak türü, portal no, dosya, not) ve **imzalı UDF SHA-256**
(cihazda hesaplanır) kaydedilir. **Teslim kontrolü** canlı listedir: **✓ tamam ·
✗ eksik · i bilgi** + durum sözcüğü; “otomatik denetim” iddiası yoktur. `.akis`
paketine **manifest.json** (sürüm, dosya sayıları, ses/kayıt SHA-256 özetleri) ve
**MANIFEST.sha256** eklenir. Uygulama portala göndermez, e-imza üretmez.

## Gizlilik ve çıktı kimliği (v2.406)

Raporda özgün dosya adı yerine **KAYIT-01, KAYIT-02…** takma adı kullanılır
(**varsayılan**). **Rapor → ⚙ → Biçim → Raporda kayıt adları** ile “Özgün dosya
adı” seçilebilir. Takma ad ↔ özgün ad eşlemesi raporda değil, **paket
manifestinde** (`manifest.json`) tutulur. **PDF başlığı nötrdür** (“Bilirkişi
Raporu – Dosya No: …”; üst yazıda “Üst Yazı – Dosya No: …”); ürün adı/sürümü
metadata’ya düşmez. Dışa giden belge/paket adları **ASCII**’ye çevrilir; belge
manifestleri ürün sürümü yerine **biçim sürümü** taşır.

## Deneysel özet taslağı (v2.876)

- **Yer:** Rapor ekranı **🧪** düğmesi veya **Rapor ayarları → Deneysel** sekmesi.
- **Kaynak:** Seçili kaydın metinli bölümleri `[B012 · zaman · konuşmacı] metin` biçiminde paketlenir; 4.000 karakterlik parçalara bölünür.
- **Model:** Yalnız yerel yardımcı (Ollama / llama.cpp / LM Studio); metin dışarı çıkmaz.
- **Çıktı:** Her madde en az bir `[B012]` atfı taşır. Atıfsız madde gösterilmez; kaynakta olmayan sayı/isim uyarısı çıkar.
- **İki seviye:** Kayıt özeti (bölüm atıflı) → kabul edilen kayıt özetlerinden dosya özeti (`[K1]` kayıt atıflı).
- **Sınır:** Taslak yalnız oturumluk `sessionStorage`’da tutulur; rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez. Bilirkişi doğrulaması olmadan resmî bölüm sayılmaz.
- **Küçük model uyumu (v2.877):** Model atıf vermezse madde atılmaz; bölüm metniyle sözcük örtüşmesine göre “otomatik”, eşleşme yoksa “parça” atfı gösterilir. Numaralı liste ve `[B12]`, `(B12)`, `B12`, `Bölüm 12`, `[12]` biçimleri okunur. Model hiç madde üretmezse “Başarısız” taslağında ham yanıt ve atıfsız maddeler görünür.
