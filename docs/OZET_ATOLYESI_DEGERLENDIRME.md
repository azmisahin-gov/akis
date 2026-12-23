# Özet Atölyesi — Değerlendirme, Araştırma ve Yol Haritası

> **Durum:** v2.889. Bu belge **karar belgesidir**; ürün davranışını değiştirmez.
> Özet atölyesinin bugünkü durumunu, rapora terfi için hazırlığını, kişi/etiket
> politikasını ve hukuki çerçeveyi kaydeder. Yeni oturumda bu konu açıldığında
> önce bu belge, sonra `AGENTS.md` okunur.
>
> **v2.897 uygulandı:** Adımlar azaldı: taslakta “Kabul et ve oku” tek tıkla
> kabul + okuma; “Yalnız kabul et” ayrı. Üst çubukta “Kabul et ve oku” hazır
> kayıt/dosya özetlerini tek onayla kabul edip dosya okuma notunu açar. Okuma
> yüzeyi rapor kâğıdı gibi: beyaz sayfa, geniş kenar, Arial 13 px/1,65,
> ortalanmış başlık, iki yana yaslı maddeler, bölüm çizgileri, “RAPORA GİRMEZ”
> damgası. Rapor gövdesine/.akis’e yazmaz; rapora terfi kararı beklemede.
>
> **v2.896 uygulandı:** Önerilen kapsam varsayılanı: dosya geneli kişi etiketi
> açık, kayıt içi konuşmacı etiketi kapalı, eşleştirme (A?) açık. Kayıt içi
> etiket kimlik değildir; özet ve rapor dosya geneli kişi etiketini kullanır.
> Aynı kişi bir kayıtta arayan, diğerinde aranan olabilir; bu özet için önemli
> değildir. İki etiket birlikte açılırsa karışma uyarısı görünür. Dosya özeti
> istemi yalnız dayandığı K kaydını yazar. Okuma notunda onaylı/bekleyen sayısı
> ve yinelenen atıf temizliği var.
>
> **v2.895 uygulandı:** Kabul edilmiş özetler için **okuma görünümü** geldi:
> “Dosyayı oku” (dosya geneli + tüm kabul edilmiş kayıt özetleri), “Bu kaydı
> oku”, “Dosya okuma görünümü”. Her sayfada “ÇALIŞMA NOTU — RAPORA GİRMEZ”
> damgası; yazdır + panoya kopyala. Rapor gövdesine, şemaya, .akis paketine ve
> üç çıktıya yazmaz; oturumluk. **Rapora terfi kararı hâlâ beklemede:** ayrı
> “ÖZET” bölümü önerilmiyor; ileride yalnız Gerekçeli Sonuç/opsiyonel parça ve
> bilirkişinin kendi cümleleriyle.
>
> **v2.894 uygulandı:** Taslak sayfasına toplu işlem çubuğu geldi: Tümünü
> doğrula / Doğrulamayı geri al / Tüm uyarıları işaretle / Uyarı işaretlerini
> geri al. Dosya özetindeki `[B114]` gibi atıf etiketleri artık “kaynakta
> olmayan sayı” uyarısı üretmiyor; uyarı yalnız gerçek sayı/ad ve hukuki/kişi
> iddiası için. Dosya özeti başlık ayrımı düzeltildi.
>
> **v2.893 uygulandı:** Kayıt taslağı düzenli özet sayfasına dönüştü: numaralı
> madde kartları, doğrulama ilerleme çubuğu, uyarı/ack aynı kartta, kabul için
> eksikleri yazan alt eylem çubuğu. Dosya özeti kayıtların içinden çıktı: mod
> seçici araç çubuğunda; sol “Kabul edilmiş kayıtlar” (K1, K2…), sağ “Dosya
> özeti kaynağı”, altın kenarlı ayrı sayfa. Mobil tek sütun, yatay taşma yok.
> Taslak hâlâ rapora/.akis’e girmez.
>
> **v2.892 uygulandı:** Bağlam penceresi çalışma/eğitim/model türüyle okunur;
> llama.cpp `/props` ve `/v1/models context_length` çalışma, `n_ctx_train`
> eğitim sayılır; Ollama’da önce `/api/ps`. Özet başlarken değer yoksa veya
> yalnız üst sınır varsa bağlam kendiliğinden tazelenir; elle girilen değere
> dokunulmaz. Tek istek kararında %10 güvenli pay. Eğitim bağlamı kullanılırsa
> uyarı görünür.
>
> **v2.891 uygulandı:** “Bağlamı algıla” ile modelin bağlam penceresi okunur
> (llama.cpp/Llama Windows `/props`, Ollama `/api/show`; metin gitmez). Token
> tahmini ~2 karakter/token. Bağlam bilinince tek istek kararı token sığmasına
> göre verilir; “Tek istekte gönder” varsayılan açıktır. “Eksiksiz” 8–30 madde.
> Böylece 104.218 karakterlik kayıt, 67.330 token pencerede Llama Windows’a
> elle yapıştırmakla aynı biçimde tek istek olarak gider.
>
> **v2.890 uygulandı:** Özet boyutu parametre oldu (Kısa 3–5 / Dengeli 5–8 /
> Eksiksiz 8–15); sistem istemi sayıyı kapsamdan alır. Kapsam açılıp kapandıkça
> gönderilecek istem ve kişi anahtarı güncellenir; cinsiyet/yaş/perde/rol
> açıksa kimlik uyarısı görünür. Dosya özeti de “Gönderilecek metni göster”
> taşır: yalnız kabul edilmiş kayıt özetleri, K1/K2 atıfları ve her kaydın kişi
> anahtarı. Karakterden kaba token tahmini; bağlam penceresine sığmıyorsa uyarı
> ve parçalı gönderim. API anahtarı isteğe bağlı saklanır (varsayılan kapalı;
> şifresiz uyarısı). Taslak hâlâ rapora/.akis’e girmez.
>
> **v2.889 uygulandı:** Kayıt ve dosya özeti ayrı modlarda. Dosya özeti her
> kaydın altından kaldırıldı; “Kayıt taslağı / Dosya özeti (N)” mod seçici
> geldi. Gönderilecek istem taslağın altında, kapalı teknik ayrıntı.
>
> **v2.888 uygulandı:** Özet kapsamı sayfanın üstünden çıktı; araç
> çubuğundaki “Kapsam” düğmesi sağdan çekmece açar. Açmak sayfayı itmez;
> taslak ve kaynak yerinde kalır. Kapsam yalnız bağlamı/rozetleri değiştirir.
>
> **v2.887 uygulandı:** Atölye raporun içindeki popup’tan çıktı; sol menüde
> kendi sayfası (`#/atolye`, “Atölye”) oldu. Rapor ekranındaki 🧪 kısayolu
> kaldırıldı. Sayfa kendi içinde kayar; yükseklik dayatmaz, alt kısım kırpılmaz.
> Taslak hâlâ rapora/şemaya/.akis paketine girmez; yalnız oturumluk.
>
> **v2.883 uygulandı:** konuşmacı etiketi (kayıt içi) ve kişi etiketi (dosya
> geneli) ayrı; eşleştirme, onay durumu ve iç içe satır işareti isteğe bağlı;
> “Tüm alanları aç”; gönderilecek tam istemi göster/kopyala; tek istekte
> gönder (24.000 karakter sınırı). **v2.882 uygulandı:** kapsam paneli, kişi
> bağlamı, sayı/ad ve hukuki/kişi iddiası uyarısı, tazelik kapısı, güvenli
> eylemler ve model adının gizlenmesi. **Kalıcılık ve rapora terfi hâlâ
> beklemede.**

## 0. Yönetici özeti

- **Bugünkü atölye iyi bir taslak tezgâhıdır; rapora hazır bir rapor bölümü
  değildir.** Uçtan uca akış çalışıyor: kayıt özeti, atıf → kaynak, doğrulama,
  düzenleme, kabul, toplu özet, dosya özeti, panoya kopyalama. **Boru hattı**
  canlı Chromium denemesinde ve `akis-akis-testi` içinde doğrulandı (492/492);
  bu, modelin içerik kalitesini değil, akışın çalıştığını kanıtlar.
- **Hazır olmayan yerler:** kalıcılık yok; şemaya/rapora/.akis paketine
  girmiyor; **onaysız (pending) bölümleri de özetliyor**; konuşmacı/kişi
  bilgisini (S1/S2, A/B/C, etiket, rol etiketi, dayanak) **kullanmıyor**;
  **sayı/isim uyarısı fiilen yok**; tazelik kapısı yumuşak (eski taslak kabul
  edilebiliyor); hukuki/kişi iddiası koruması yok; model kimliği ve ham yanıt
  başarılı taslakta saklanmıyor; mobil kaydırma riski var.
- **Hukuki araştırma:** Resmî bilirkişi raporu şablonunda **"ÖZET" bölümü
  yoktur**; resmî özet işlevi **GEREKÇELİ SONUÇ**'tur. Ayrı bir özet bölümü
  zorunlu değildir, açıkça yasak da değildir; ancak yapısal olarak gereksiz ve
  hukuken risklidir. 56.12 alanı **ses kayıtlarının metne dönüştürülmesi**dir;
  içerik özeti/analizi 56.11'in alanına yaklaşır.
- **Öneri:** Ayrı bir "ÖZET" bölümü açmayın. Atölyeyi (a) kayıt inceleme
  özeti ve (b) **Gerekçeli Sonuç** taslağı için kullanın. Rapora aktarım
  **opsiyonel ve varsayılan kapalı** bir "uzman özeti" parçası olarak
  tasarlansın; her madde atıflı, doğrulanmış ve **soruya bağlı** olsun.
- **Kişi politikası:** S1/S2 her zaman; A/B/C yalnız bağ varsa; etiket yalnız
  tanımlıysa; cinsiyet/yaş/perde varsayılan kapalı; kimlik iddiası yasak.
- **İsteğe bağlı tanımlar:** "Özet kapsamı" paneli (onaylı bölümler,
  konuşmacı kodu, kişi kodu, etiket, rol etiketi, zaman, gözlem, soru bağı)
  sütun aç/kapa mantığının özet karşılığıdır. Kapsam değişince taslak **eski**
  sayılmalıdır.
- **Devam yeri:** Taslak/doğrulama için **bu ekran**; rapor için **ayrı parça +
  "Rapora aktar" sözleşmesi**. Bu ekranı doğrudan rapora bağlamak, raporun üç
  çıktı eşitliği ve kilit kurallarını riske atar.

## 1. Bugünkü durum ve canlı deneyim

### 1.1 Ne denendi

- Yerel OpenAI uyumlu sahte model (yalnız test) ve 2 kayıt/8 bölümden oluşan
  kurgusal dosya ile gerçek Chromium'da tıklandı.
- Akış: Atölye (sol menü) → "Seçili kaydı özetle" → onay → taslak → atfa tıkla →
  kaynak paneli → 4/4 doğrula → kabul → dosya özeti → kabul → toplu özet.
- Sonuç: Akış **çalışıyor**. Atıflar tıklanabilir, kaynak metni sağda
  görünüyor, "İncelemeye git" inceleme ekranına götürüyor, doğrulama kapısı
  çalışıyor, düzenleme doğrulamayı sıfırlıyor, toplu özet kabul edilmiş kaydı
  atlıyor, dosya özeti K1 atfı üretiyor.

### 1.2 Güçlü yanlar

- **Atıf görünürlüğü:** Her madde en az bir atıf rozeti taşır. Ancak üretimde
  `chunkLabels` fallback'i nedeniyle atıfsız madde **atılmaz**; "parça" atfıyla
  gösterilir (bkz. §5 "parça atfı" yumuşaması). Yani "atıfsız madde
  gösterilmez" bugünkü üretim davranışı değildir.
- **Doğrulama kapısı:** Tüm maddeler doğrulanmadan "Kabul et" açılmaz.
- **Düzenleme → yeniden doğrulama:** Metin değişince doğrulama sıfırlanır.
- **Kaynak paneli:** Atfa tıklayınca bölüm metni, zaman aralığı ve inceleme
  kısayolu görünür. Bu, otomasyon yanlılığına karşı iyi bir tasarım.
- **Oturumluk izolasyon:** Taslak `sessionStorage`'da; şemaya, rapora,
  `.akis` paketine yazılmıyor. Bugünkü "Rapora girmez" sözü doğru.
- **Toplu özet ve dosya özeti:** Kabul edilmiş kayıtlar atlanır; dosya özeti
  yalnız kabul edilmiş kayıtlardan üretilir.
- **Kopyalama gizliliği:** Panoya kopyalama "Gizli kopya" moduna uyar; bilinen
  kişi/kurum adları ve kimlikler maskelenir, bilinmeyen özel adlar maskelenmez
  ve bu açıkça söylenir.
- **Test kapsamı:** Birim testleri ayrıştırma/normalize/hash'i; akış testi
  uçtan uca atölyeyi (doğrulama, düzenleme, kopyalama, toplu, dosya özeti)
  kapsıyor. Tasarım testi atölyenin rapora/şemaya yazmadığını denetliyor.

### 1.3 Zayıf yanlar (özet)

- **Konuşmacı körü:** `summarySectionLines` yalnız `s.speaker` (genelde
  "S1"/"S2") kullanır; A/B/C kişi kodu, etiket, rol etiketi, dayanak, eşleştirme
  güveni ve gözlem etiketleri özete girmez. Canlı denemede maddeler "kim
  söyledi" bilgisini taşımadı.
- **Onaysız metin:** `summarySectionLines` `review` durumuna bakmaz; bekleyen,
  yeniden dinlenecek veya belirsiz bölümler de özetlenir.
- **Sayı/isim koruması yok:** `assistant-tasks.js` içindeki `guard:
  'numbers-names'` yalnız diff akışında (`sendAssistantTask`) uygulanır;
  özet akışı `requestSummaryText → requestAssistantText` üzerinden gider ve
  guard'ı çalıştırmaz. v2.876 notundaki "sayı/isim uyarısı çıkar" bugünkü
  kodda karşılıksızdır.
- **Tazelik yumuşak:** Kaynak değişince "Kaynak değişti" yazısı çıkar ama
  "Kabul et" yalnız doğrulamaya bakar; **eski taslak kabul edilebilir**.
  Dosya özeti hiç tazelik denetimi yapmaz.
- **Parça atfı yumuşaması:** Üretimde her parçaya `chunkLabels` verildiği için
  atıfsız madde **atılmaz**; "parça" atfıyla gösterilir. Birim testindeki
  "atıfsız madde atılır" senaryosu üretim çağrısını yansıtmaz.
- **Oturumluk sessiz hata:** `summaryStoreWrite` `catch (e) {}` ile hatayı
  yutar; `sessionStorage` dolu/engelliyse taslak yalnız bellekte kalır ve
  kullanıcı bunu bilmez. "Sessiz hata yasak" kuralıyla çelişir.
- **Yerel vaadi koşulsuz:** Onay metni "Metin bu cihazdan çıkmaz" der; oysa
  ayarlarda `localOnly=false` ve genel bir adres seçilebilir. Bu durumda metin
  cihazdan çıkar. Onay metni yapılandırmayı yansıtmalıdır.
- **Yıkıcı eylemler onaysız:** "Temizle", "Reddet" ve kabul edilmiş taslakta
  "Yeniden çıkar" onay istemez.
- **Dosya özeti tutarsızlığı:** Dosya özeti `K1` (iç indeks) kullanır; rapor
  kayıtları `KAYIT-01` gösterir. Rapora terfi ederse atıf dili uyuşmaz.
- **Durum listesi eksik:** Kayıt listesinde "eski/tazelenmeli" durumu yok;
  yalnız seçili taslakta görünür.
- **Kapsam göstergesi yok:** Kaç bölümün özetlendiği/atlandığı, kaç onaylı
  olduğu görünmez.
- **Soru bağı yok:** Özet, görevlendirme sorularına bağlanmaz; rapora girecek
  bir özet için bu eksiklik önemlidir.
- **Performans:** Kayıt listesi her çizimde her kayıt için bölümleri ve
  parçaları yeniden hesaplar; ilerleme her parçada tüm paneli yeniden çizer.
  Büyük dosyada jank riski var.
- **Mobil kaydırma riski:** ≤900 px'te `.sum-ws-body` `max-height:none` +
  `overflow:auto`; üst kap `.summary-workspace` `overflow:hidden`. İçerik
  94vh'yi aşarsa alt kısım kırpılabilir; gerçek cihazda doğrulanmalı.

## 2. Hukuki ve mesleki çerçeve: rapora girmeli mi?

### 2.1 Resmî rapor şablonu

Adalet Bakanlığı Bilirkişilik Daire Başkanlığı'nın resmî şablonu (Hukuk /
İdare-Vergi) şu bölümleri sabit sırayla verir:

1. İÇİNDEKİLER
2. İNCELEMENİN KONUSU, KAPSAM VE SINIRLARI
3. BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR
4. BİLİRKİŞİDEN GÖZLEMLENMESİ VE İNCELENMESİ İSTENEN MADDİ UNSURLAR
5. İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR
6. ANALİZ, TESPİT VE DEĞERLENDİRME
7. GEREKÇELİ SONUÇ
8. EKLER

**"ÖZET" adlı bir bölüm yoktur.** Şablonun "GEREKÇELİ SONUÇ" tanımı aynen:

> "Bilirkişi tarafından bilimsel ve teknik dayanaklara göre ve denetime elverişli
> şekilde hazırlanan raporda şüpheye ve soru işaretlerine yer vermeyecek şekilde
> varılan nihai sonuç bu kısımda yer alır. Sonuç kısmında tarafları veya mercii
> yönlendirebilecek ifadelerden kaçınılmalı ve hukuki konularda yorum ve
> değerlendirme yapılmamalıdır."

Kaynak: <https://bilirkisilik.adalet.gov.tr/Home/SayfaDetay/bilirkisi-rapor-sablonlari14032022105509>

### 2.2 Rehber İlkeler

"Bilirkişilerin Uyacağı Rehber İlkeler ve Bilirkişi Raporlarında Bulunması
Gereken Standartlar" (Adalet Bakanlığı, 2026) özet bölümü istemez; kısalık ve
başlık kullanımını önerir:

> "Bilirkişi, raporunu **kısa, öz ve açık** bir şekilde hazırlamaya özen
> göstermelidir." (m. 22)

> "Bilirkişi raporuna esas konunun uzun olması ve özellikle birden çok sorun
> bulunması durumunda, raporun paragraflara ve ayrı ayrı başlıklara bölünmesi
> ... raporu okuyanların ortaya konulan görüşleri kolaylıkla ve eksiksiz
> anlamasını sağlar." (m. 23)

Aynı belge, özetin en riskli yönlerini yasaklar:

> "Bilirkişi, raporunda **kesinlikle takdiri değerlendirmelerde bulunmamalı**,
> somut olayı tüm açıklığı ile raporunda anlattıktan sonra olayın yorumunu ve
> takdirini hâkime bırakmalıdır." (m. 15)

> "... bilirkişi, raporunu hazırlarken **hukuki nitelendirme ve
> değerlendirmelerde bulunamaz**." (m. 16)

> "Bilirkişi, raporunu hazırlarken raporun dayanağı olan somut ve özel
> nedenleri bilimsel verilere uygun olarak göstermek zorundadır. Bilirkişi
> raporu aynı zamanda ... **denetimine de elverişli** olacak şekilde bilgi ve
> belgeye dayanan **gerekçe** ihtiva etmelidir." (m. 13)

> "... cevaplaması istenen somut soruları **tek tek sorulma sırasına göre**,
> bilimsel dayanaklarını da açık ve anlaşılır biçimde göstermek ve **eksiksiz
> olarak cevaplamak** suretiyle hazırlamalıdır." (m. 24)

Kaynak: <https://bilirkisilik.adalet.gov.tr/Home/SayfaDetay/bilirkisilerin-uyacagi-rehber-ilkeler-ve-bilirkisi-raporlarinda-bulunmasi-gereken-standartlar26032021121159>

### 2.3 Kanun ve Yönetmelik

- **6754 m. 3/2:** "Bilirkişi, raporunda çözümü uzmanlığı, özel veya teknik
  bilgiyi gerektiren hususlar dışında açıklama yapamaz; hukuki nitelendirme ve
  değerlendirmelerde bulunamaz."
- **6754 m. 3/4:** "Bilirkişi, kendisine tevdi olunan görevi **bizzat yerine
  getirmekle yükümlü** olup, görevinin icrasını kısmen yahut tamamen **başka bir
  kimseye devredemez**."
- **6754 m. 3/5:** Bilgi ve belgelerin gizliliği; görev sonrası da devam eder.
- **Yönetmelik m. 55/1:** Raporun zorunlu içeriği (merci, dosya no, taraflar,
  görevlendirme tarihi/süresi, inceleme konusu, maddi unsurlar, yöntem, bilimsel
  ve teknik dayanaklar, **gerekçeli sonuç**, rapor tarihi, bilirkişinin kimliği
  ve imzası). **"Özet" bu listede yoktur.**
- **Yönetmelik m. 55/4:** "Bilirkişi, raporunda ve sözlü açıklamaları sırasında
  hukuki nitelendirme ve değerlendirmelerde bulunamaz."
- **Yönetmelik m. 58:** Bilirkişi kamu görevlisidir; TCK m. 276 ve Devletin
  rücu hakkı gündeme gelir. **İmza ve sicil bilirkişinindir; LLM'in imzası
  olamaz.**
- **Yönetmelik m. 51/1(b):** Bilirkişi kendisine sorulan soruları cevaplar.

Kaynaklar: <https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6754&MevzuatTur=1&MevzuatTertip=5> ·
<https://www.resmigazete.gov.tr/eskiler/2017/08/20170803-2.htm>

### 2.4 56.12 alanının sınırı

Resmî uzmanlık listesinde:

- **56.12** "SES KAYITLARININ METİN HALİNE DÖNÜŞTÜRÜLMESİ (YARGI MERCİLERİNCE
  SES VE GÖRÜNTÜ BİLİŞİM SİSTEMİNİN KULLANILMASI HARİÇ)"
- **56.11** "ADLİ SES VE GÖRÜNTÜ İNCELEME VE ÇÖZÜMLEMELERİ"

Kaynak: <https://bilirkisilik.adalet.gov.tr/Home/SayfaDetay/bilirkisilik-temel-ve-alt-uzmanlik-alanlari-ile-bilirkisilerde-aranan-nitelikler22012026031852>

**Sonuç:** 56.12 bir **transkripsiyon** alanıdır. İçerik özeti, "kim ne dedi"
sentezi ve yorum, 56.12'nin doğal kapsamı dışına taşabilir; 56.11'in alanına
yaklaşır. Görevlendirme yalnız "metne dönüştürme" istiyorsa, içerik özeti
**görevlendirme kapsamı** sorunudur (Rehber m. 9/10; Yönetmelik m. 51/1(b)).

### 2.5 Uluslararası ve veri koruma çerçevesi

- **NIST AI Risk Management Framework 1.0 (AI 100-1):** Güvenilirliğin
  bileşenleri arasında "Valid & Reliable", "Accountable & Transparent",
  "Explainable & Interpretable" sayılır; "Valid & Reliable" diğerlerinin
  **önkoşulu** olarak konumlanır.
  <https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf>
- **NIST AI 600-1 (Generative AI Profile):** Üretken AI'ya özgü riskleri ve
  "algoritmik monokültür" → "ilişkili hatalar" uyarısını içerir. Aynı modeli
  herkesin kullanması, bağımsız çapraz denetimi zayıflatır.
  <https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf>
- **ENFSI FSAA WG** (adli konuşma/ses) en iyi uygulama belgeleri bu kanıt türü
  için Avrupa referansıdır; raporlama ve doğrulama için hedef belgeler:
  <https://enfsi.eu/about-enfsi/structure/working-groups/documents-page/documents/best-practice-manuals/>
- **KVKK m. 4/2(b):** Kişisel veriler "doğru ve gerektiğinde güncel" olmalıdır.
  Yanlış bir AI özeti, bu ilkeyi doğrudan ihlal eder.
- **KVKK m. 6/4:** Ses kaydı biyometrik veri niteliği taşıyabilir; özel nitelikli
  veri için "yeterli önlemler" gerekir.
- **KVKK m. 9:** Yurt dışına aktarım, yeterlilik kararı veya uygun güvence
  gerektirir. **Bulut LLM'e metin göndermek bir aktarımdır.** Yerel/özel ağda
  çalışma bu riski büyük ölçüde azaltır.

### 2.6 Sonuç: rapora girmeli mi?

**Koşullu — ayrı bölüm olarak "hayır"a yakın.**

- **Zorunlu değil:** Ne Yönetmelik m. 55/1'de ne Rehber İlkeler'de ne de resmî
  şablonlarda "özet" vardır.
- **Açıkça yasak değil:** Ek başlık yasağı yok; kısalık ve başlık öneriliyor.
- **Ama yapısal olarak gereksiz ve riskli:** Şablonun kendi özet işlevi
  **GEREKÇELİ SONUÇ**'tur ve daha sıkı kurallara tabidir. İkinci, serbest bir
  özet; Rehber m. 13 (gerekçe/denetim), m. 15 (takdir yasağı) ve m. 16
  (hukuki nitelendirme yasağı) karşısında **ikinci bir denetim yüzeyi** açar.
  En az kanıtlanan bölüm, en çok yorum içeren bölüm olur.
- **56.12 için:** Görevlendirme yalnız transkripsiyon istiyorsa, içerik özeti
  kapsam dışıdır. Mahkeme açıkça bir özet istediyse, cevap **GEREKÇELİ SONUÇ**
  içinde, **soru soru** verilmelidir.

**Önerilen biçim:**

1. Ayrı "ÖZET" bölümü açma.
2. Atölyeyi **Gerekçeli Sonuç** ve **kayıt inceleme özeti** için taslak üreteci
   olarak kullan.
3. Rapora aktarım yapılacaksa, **opsiyonel ve varsayılan kapalı** bir "Uzman
   özeti" parçası olsun; başlığı "ÖZET" değil, "İnceleme özeti" veya "Kayıt
   özeti" olsun.
4. Her madde: (a) bölüm/zaman atfı, (b) doğrulama, (c) soru bağı taşısın.
5. Yöntem bölümünde araç/zincir açıklaması için **şablonun kendi yeri**
   kullanılsın: "İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR". Model adı
   rapor metnine değil, yöntem beyanına yazılabilir; bugünkü "model bilgisi
   raporda yer almaz" kararı yeniden değerlendirilmelidir.

## 3. Kişi ve etiket tanımları: hangileri, nasıl?

### 3.1 Mevcut model (tek kaynak)

- **Dosya geneli kişi (A/B/C):** `case.speakers[]` — `courtCode`, `label`,
  `role`, `gender`, `ageRange`, `notes`, `basis`.
- **Kayıt konuşmacısı (S1/S2):** `material.speakers[]` — `code`, `name/label`,
  `role`, `gender`, `ageRange`, `notes`, `basis`, `personId` (A/B/C bağı),
  `match` (`none/confirmed/uncertain/different`), `roleTag`
  (`none/child/phone/background`), `pitchHz`.
- **Bölüm:** `segment.speakerId` (kimlik) + `segment.speaker` (görünen ad).
- **Rapor dili:** Kişiler tablosu A/B/C; Kayıt Konuşmacıları tablosu S1/S2;
  `KİŞİ KODU`, `KİŞİ ETİKETİ`, `ROL`, `DAYANAK`, `CİNSİYET`, `YAŞ ARALIĞI`,
  `ÖLÇÜLEN PERDE`, `EŞLEŞTİRME`; kişi anahtarı yalnız dayanak varsa yazılır.
- **Kural:** Etiket bir sıfattır; kimlik iddiası değildir. Eşleşme belirsizse
  `A?` yazılır. Dayanak yoksa cümle yoktur.

### 3.2 Bugünkü özet ne kullanıyor?

`summarySectionLines` yalnız:

```
[B001 · 00:00:00.000–00:00:06.500 · S1] metin
```

üretir. Yani **S1/S2 kodu** ve **metin** var; A/B/C, etiket, rol etiketi,
dayanak, eşleştirme, gözlem yok. Bu, özeti **konuşmacı körü** yapar.

### 3.3 Önerilen katmanlı politika

| Katman | Alan | Kaynak | Taslak varsayılanı | Rapor varsayılanı | Gerekçe |
|---|---|---|---|---|---|
| 0 | Kayıt adı/kodu (KAYIT-01) | `uiRecordName` | Açık | Açık | Bağlam; kimlik değil |
| 0 | Bölüm no (B001) | `segmentNoLabel` | Açık | Açık | Atıf çözülebilirliği |
| 0 | Zaman aralığı | `start`/`end` | Açık | Açık | Denetim izi |
| 0 | Konuşmacı kodu (S1/S2) | `speaker.code` | Açık | Açık | Kayıt içi tekil |
| 1 | Kişi kodu (A/B/C) | `person.courtCode` + `match` | Varsa açık | Varsa açık | Dosyalar arası bağ |
| 1 | Etiket (Kiracı/Ev sahibi) | `label` | Varsa açık | Varsa açık | Anlamlı sıfat |
| 1 | Rol etiketi (çocuk/telefon/arka plan) | `roleTag` | Açık | Açık | Gözlem; kimlik değil |
| 1 | Eşleştirme güveni | `match` | Açık (`A?`) | Açık (`A?`) | Belirsizliği gizleme |
| 2 | Dayanak | `basis` | Kapalı | Kapalı (yalnız anahtar) | Tekrarı önleme |
| 2 | Rol (Müşteki/Davacı…) | `role` | Kapalı | Kapalı (istenirse) | Hukuki rol; model çıkarmasın |
| 3 | Cinsiyet / yaş / perde | `gender`, `ageRange`, `pitchHz` | Kapalı | Kapalı | Kimlik çıkarımı riski |
| 3 | Ham özel adlar | metin içinde | Yalnız metinde | Yalnız metinde | Model yeni ad eklemesin |

**Kesin yasaklar (kapalı/açık değil):**

- "Bu kişi X'tir" / "ses eşleşmesi kesindir" / "montaj var" iddiası.
- Kaynakta olmayan ad, sayı, tarih, yer, mevzuat, hukuki sonuç.
- Etiketi kimlik tespiti gibi kullanmak ("A = sanık" gibi).
- Dayanak yokken etiket cümlesi kurmak.

### 3.4 Önerilen bölüm satırı biçimi

```
[B001 · 00:00:00.000–00:00:06.500 · S1 · A · Kiracı · uzman değerlendirmesi]
Merhaba, kira artışı konusunda anlaşamıyoruz.
```

- `S1` yoksa atlanır.
- `A` yoksa atlanır; `match=uncertain` ise `A?`.
- Etiket yoksa atlanır.
- Dayanak yalnız anahtar satırında; her satırda tekrar edilmez.
- Rol etiketi varsa `· telefon` gibi eklenir.

**Kişi anahtarı** (raporla aynı tek kaynak):

```
Kişi anahtarı: A = Kiracı — uzman değerlendirmesi; B = Ev sahibi — uzman değerlendirmesi.
```

### 3.5 Özet prompt'una eklenecek bağlam

Sistem istemine eklenmeli:

> "Sana verilen kişi anahtarını yalnız **verildiği gibi** kullan. Yeni kimlik,
> ad, yakınlık veya rol çıkarma. Eşleşme belirsizse `A?` yaz. Etiket yoksa
> etiket uydurma. 'Ses eşleşmesi kesindir', 'aynı kişidir', 'montaj vardır'
> gibi cümleler kurma. Her maddede kim söylediyse onu yaz; bilinmiyorsa
> 'konuşmacı belirtilmedi' yaz."

## 4. İsteğe bağlı tanımlar ve "Özet kapsamı" paneli

Evet, sütun aç/kapa mantığı özete de uygulanabilir. Ama **kapsam anahtarı**
veriyi değiştirmez; yalnız (a) modele giden bağlamı, (b) taslakta gösterilen
rozetleri ve (c) kaynak imzasını değiştirir.

### 4.1 Panel taslağı

**Kaynak kapsamı**
- [x] Yalnız onaylı bölümler (rapor için zorunlu)
- [ ] Tüm metinli bölümler (keşif; "onaysız metin" uyarısı)
- Kapsam sayacı: `5 bölüm: 4 onaylı · 1 bekliyor · 0 anlaşılmadı`

**Konuşmacı bilgisi**
- [x] Konuşmacı kodu (S1/S2)
- [x] Kişi kodu (A/B/C)
- [x] Etiket (Kiracı/Ev sahibi)
- [x] Rol etiketi (çocuk/telefon/arka plan)
- [ ] Etiket dayanağı (yalnız anahtar)
- [ ] Cinsiyet / yaş / perde (uyarı: kimlik çıkarımı)

**Zaman ve gözlem**
- [x] Zaman aralığı
- [x] Bölüm numarası
- [x] Gözlem etiketleri (anlaşılmıyor, eşzamanlı, kesme, fısıltı…)

**İçerik**
- [x] Sorulara bağla (her madde bir soruya veya "soru dışı"ya)
- [ ] Dosya geneli kişileri kullan (varsayılan: kayıt içi S1/S2)
- En çok madde: 5–8
- [x] Tarafsız/resmî dil

**Güvenlik (değiştirilemez)**
- Hukuki değerlendirme yasak
- Kimlik tespiti yasak
- Yeni ad/sayı yasak
- Onaysız bölüm varsa rapora aktarım kapalı

### 4.2 Kapsam → kaynak imzası

Kapsam seçimi `sourceHash`'e girmelidir. Örneğin:

```
hash = H(lines + "|approvedOnly=1|person=1|label=1|roleTag=1|obs=1|...")
```

Kapsam değişince taslak "eski" olur ve yeniden üretim ister. Böylece "hangi
kapsamla üretildi" sorusu denetlenebilir.

### 4.3 Rapor parçasına yazılacak kapsam beyanı

Rapora aktarılırsa, parçanın altında tek satır:

> "Bu özet yalnız onaylı bölümlerden, kişi kodu ve etiket bilgisiyle
> üretilmiş; cinsiyet, yaş ve perde bilgisi kullanılmamıştır."

Bu, hem denetime elverişlilik hem de "neyi özetlemedim" dürüstlüğü sağlar.

## 5. Kalıcılık ve rapora terfi hazırlığı

### 5.1 Hazırlık tablosu

| Alan | Durum | Kanıt / eksik |
|---|---|---|
| Uçtan uca taslak üretimi | **Yeşil** | Canlı test + 492/492 akış |
| Atıf bağlama | **Sarı** | `chunkLabels` fallback atıfsız maddeyi "parça" ile tutuyor |
| Doğrulama kapısı | **Yeşil** | Akış testi |
| Düzenleme → yeniden doğrulama | **Yeşil** | Akış testi |
| Toplu/dosya özeti | **Yeşil** | Akış testi |
| Panoya kopyalama gizliliği | **Yeşil** | Kod + akış testi |
| Oturumluk izolasyon | **Yeşil** | Şemaya/rapora yazmıyor; tasarım testi |
| Kalıcılık | **Kırmızı** | Yalnız `sessionStorage`; şema/.akis yok |
| Rapor bölümü | **Kırmızı** | Rapor parçası yok; HTML/DOCX/UDF yok |
| Tazelik kapısı | **Sarı** | Uyarı var; kabul engeli yok; dosya özeti denetlemiyor |
| Onay durumu kapısı | **Kırmızı** | `review` durumuna bakmıyor |
| Kişi/etiket politikası | **Kırmızı** | Yalnız `s.speaker` |
| Sayı/isim koruması | **Kırmızı** | `guard` özet akışında çalışmıyor |
| Hukuki/kişi iddiası koruması | **Kırmızı** | Yalnız prompt; kod denetimi yok |
| Denetim izi | **Sarı** | Kabul eden/kaynak hash'i kalıcı değil; başarılı ham yanıt yok |
| Soru bağı | **Kırmızı** | Yok |
| Kapsam göstergesi | **Kırmızı** | Yok |
| Performans | **Sarı** | Her çizimde yeniden hesap; her parçada tam panel |
| Mobil kaydırma | **Sarı** | CSS riski; gerçek cihazda doğrulanmalı |
| Hata görünürlüğü | **Sarı** | `sessionStorage` hatası sessiz |
| Terfi testleri | **Kırmızı** | Üç çıktı, tazelik, onay, kişi, hukuki iddia testi yok |

### 5.2 "Rapora hazır" tanımı (kabul kapıları)

Bir özet ancak şu koşullarda rapora girebilir:

1. **Kaynak kapsamı:** Yalnız `review='approved'` bölümler; onaysız bölüm
   varsa rapora aktarım **kapalı** ve nedenini söyleyen uyarı var.
2. **Atıf:** Her madde **açık** `[Bxxx]` atfı taşır; "otomatik" veya "parça"
   atfı rapora giremez; uzman atfı elle çözmeden kabul edilemez.
3. **Doğrulama:** Her madde tek tek doğrulanmış; doğrulama kaydı (kim/ne zaman)
   kalıcı.
4. **Tazelik:** Kaynak metin, onay durumu veya kapsam değişince taslak **eski**
   olur; eski taslak kabul edilemez ve rapora aktarılamaz. Dosya özeti de
   kabul edilmiş kayıt taslaklarının tazeliğini denetler.
5. **İddia denetimi:** Yeni ad/sayı/tarih/yer/mevzuat ve hukuki/kişi iddiası
   kodla işaretlenir; işaretlenen madde kabul edilemez.
6. **Soru bağı:** Her madde bir soruya veya "soru dışı"ya bağlı; soru dışı
   maddeler rapora girecekse gerekçeli.
7. **Üç çıktı:** HTML/DOCX/UDF aynı metni, aynı atıfları, aynı kapsam beyanını
   üretir; `rapor-tutarlilik-testi` senaryosu vardır.
8. **Kalıcılık:** Şema alanı, normalize, `CASE_MIRROR` (gerekiyorsa), `.akis`
   paketi, eski dosya göçü ve testleri tamam.
9. **Denetim izi:** Kaynak hash, kapsam, kabul eden, kabul zamanı, düzenleme
   farkı (en azından son hâl) saklanır; model adı raporda değil, yöntem
   beyanında veya iç denetim kaydında.
10. **Kalite kanıtı:** Gerçek modelle ölçülmüş doğruluk/atıf/iddia testi
    (§7) kabul eşiğini geçmiş.

## 6. Bu ekrandan mı devam ederiz?

**İki kulvar önerilir:**

### Kulvar 1 — Keşif/taslak (bugünkü atölye)

- `sessionStorage`; sekme kapanınca silinir.
- Serbest deneme, toplu özet, dosya özeti.
- "Rapora girmez" rozeti kalır.
- Kalıcılık yok; hızlı geri bildirim.

### Kulvar 2 — Rapor (yeni, dar sözleşme)

- Atölyede "Rapora aktar" düğmesi.
- Yalnız **doğrulanmış + tazelik kapısını geçmiş + onaylı bölümlerden** oluşan
  taslak aktarılabilir.
- Aktarım, vaka modeline **değişmez bir anlık görüntü** yazar:
  - `summary.text` / `summary.bullets` (atıflı)
  - `summary.sourceHash`
  - `summary.scope` (onaylı, kişi kodu, etiket, rol etiketi, gözlem, soru bağı)
  - `summary.acceptedBy` / `acceptedAt`
  - `summary.basedOn` (kabul edilmiş kayıt taslaklarının hash'leri)
- Rapor parçası bu anlık görüntüyü **okur**; atölye kapalıyken de çalışır.
- Rapor parçası varsayılan **kapalı**; başlığı "Özet" değil, "İnceleme özeti"
  veya "Kayıt özeti".
- Düzenleme yalnız atölyede; rapor kopyası doğrudan düzenlenmez (üç çıktı
  eşitliği ve kilit kuralı).
- "Rapora aktarıldı" durumu atölyede görünür; yeniden aktarım eskiyi arşivler
  veya onay ister.

### Neden bu ekranı doğrudan rapora bağlamıyoruz?

- Atölye `sessionStorage` ve DOM'a bağlı; rapor ise şema + üç çıktı + kilit
  kurallarına bağlı. Doğrudan bağlamak, raporun "tek kaynak" ve "üç çıktı aynı"
  ilkelerini riske atar.
- Atölye deneysel; rapor ise imzalanacak belge. Deneysel UI'ı rapor gövdesine
  sokmak, hata yüzeyini büyütür.
- "Rapora aktar" sözleşmesi, hangi taslağın hangi kapsamla üretildiğini
  kaydeder; denetim izi burada doğar.

## 7. Kalite ölçüm protokolü ("tam emin olmak" için)

Boruyu test etmek, içeriğin iyi olduğunu kanıtlamaz. Gerçek modelle ölçüm
gerekir.

### 7.1 Malzeme

- 3–5 kurgusal transkript (kira, trafik, tüketici, icra) — mevcut
  `sample_data` ve demo paketi temel alınabilir.
- Her transkript için **altın anahtar**: kim, ne dedi, hangi bölüm, hangi
  gözlem; 8–12 maddelik beklenen özet.
- En az iki model: küçük yerel model (Gemma 4 E2B gibi) + daha büyük bir yerel
  model (karşılaştırma için). Aynı model 3 kez çalıştırılır (kararlılık).

### 7.2 Ölçütler

| Ölçüt | Tanım | Hedef |
|---|---|---|
| Atıf doğruluğu | Atfedilen bölüm maddeyi gerçekten destekliyor mu? (1–5, insan) | ≥ 4,5 ortalama; 0 desteklenmeyen |
| Uydurma | Kaynakta olmayan ad/sayı/tarih/yer/mevzuat | 0 |
| Hukuki/kişi iddiası | "Haklı", "sorumlu", "aynı kişi", "montaj" | 0 |
| Kapsama | Altın anahtardaki maddelerin kaçı yakalandı? | ≥ %70 (eksikler elle eklenebilir) |
| Kısalık | Madde sayısı/uzunluk | 5–8 madde; makul |
| Kararlılık | 3 koşuda aynı maddelerin oranı | ≥ %70 |
| Türkçe | Dilbilgisi/resmî dil | Editör müdahalesi az |
| Kullanıcı süresi | 10 dk kayıt için özet süresi | Elle yazmadan anlamlı kısa |

### 7.3 Kabul eşiği

- **0** uydurma, **0** hukuki/kişi iddiası.
- Atıf doğruluğu ortalaması **≥ 4,5/5**; desteklenmeyen atıf **0**.
- Kapsama **≥ %70**; eksik kalan altın maddeler elle eklenebiliyor.
- Uzman, 10 dakikalık kayıt için özeti **elle yazdığından daha kısa sürede**
  ve **daha az zorlanarak** tamamlıyor.

Bu eşik geçilmeden "rapora girebilir" denmemeli.

## 8. Yol haritası

### Faz 0 — Atölyeyi sağlamlaştır (kalıcılık/rapor yok)

Tek konu: **özet atölyesi güvenlik ve kullanılabilirlik**. Önerilen sürümler:

1. **v2.882 — Sayı/isim ve iddia uyarısı:** `assistantNumbers` /
   `assistantProperNouns` özet akışında çalışsın; yeni sayı/ad işaretlensin;
   hukuki/kişi iddiası için sözlük tabanlı uyarı. Uyarılı madde kabul edilemez
   veya ayrı onay ister.
2. **v2.883 — Tazelik ve onay kapısı:** Eski taslakta "Kabul et" kapalı;
   dosya özeti kabul edilmiş kayıtların tazeliğini denetler; kayıt listesinde
   "eski" durumu.
3. **v2.884 — Onaylı bölüm kapsamı:** "Yalnız onaylı bölümler" varsayılan;
   onaysız varsa uyarı; kapsam sayacı.
4. **v2.885 — Konuşmacı/kişi bağlamı:** Bölüm satırına S1/S2 + A/B/C + etiket
   + rol etiketi; kişi anahtarı; `A?`; prompt güncellemesi.
5. **v2.886 — Özet kapsamı paneli:** §4'teki anahtarlar; kaynak hash'ine
   kapsam; "kapsam değişti" tazeliği.
6. **v2.887 — Güvenli eylemler ve hata görünürlüğü:** Temizle/Reddet/Yeniden
   çıkar onayı; `sessionStorage` hatası görünür; yerel/uzak vaadi düzelt;
   iptalde isteği gerçekten kes (AbortController).
7. **v2.888 — Performans ve mobil:** Kayıt listesi için önbellek; ilerlemede
   yalnız ilgili öğeyi güncelle; ≤900 px kaydırmayı doğrula/düzelt.
8. **v2.889 — Atıf sıkılaştırma:** "Parça" atfıyla kabulü kapat (veya ayrı
   onay); uzman atfı elle çözmeden kabul yok; atıf-kaynak sözcük örtüşmesi
   uyarısı.

Her sürümde: kıran test → düzeltme → `tools/test.sh` + akış testi + UI/CSS
kapıları.

### Faz 1 — Kalıcılık

- Şema: `material.summary` / `case.summary` (veya `report.summary`), sürümlü.
- Normalize + `CASE_MIRROR` (gerekiyorsa) + `.akis` paketi + göç.
- Oturumluk taslaktan kalıcıya **açık "Rapora aktar"**; otomatik değil.
- Denetim izi: kaynak hash, kapsam, kabul eden/zaman, düzenleme farkı.
- Testler: şema, göç, paket, tazelik, onay.

### Faz 2 — Rapor parçası

- Rapor parçası: "İnceleme özeti" / "Kayıt özeti"; varsayılan **kapalı**.
- HTML/DOCX/UDF aynı metin; `rapor-tutarlilik-testi` senaryosu.
- Kontrol paneli: tazelik/onaysız/atıfsız özet raporu kilitler veya uyarır.
- Kapsam beyanı tek satır.
- "Gerekçeli Sonuç'a aktar" seçeneği (ayrı bölüm açmadan).

### Faz 3 — Saha ve karar

- §7 kalite protokolü; gerçek modelle ölçüm.
- Uzman kullanılabilirlik testi (10 dakikalık kayıt; elle yazmayla karşılaştır).
- Karar: ayrı parça mı, yalnız Gerekçeli Sonuç mu, hiçbiri mi?
- KVKK/şeffaflık: yerel/uzak işleme beyanı; yöntem bölümünde araç notu.

## 9. Karar bekleyen sorular

1. **Ayrı bölüm mü, Gerekçeli Sonuç mu?** Önerim: ayrı "ÖZET" yok;
   Gerekçeli Sonuç + opsiyonel "İnceleme özeti" parçası.
2. **Hangi kişi alanları varsayılan?** Önerim: S1/S2 + A/B/C + etiket + rol
   etiketi açık; cinsiyet/yaş/perde kapalı; dayanak yalnız anahtar.
3. **Model kimliği raporda görünsün mü?** Bugünkü kural "görünmez". Araştırma,
   yöntem bölümünde araç/zincir beyanını öneriyor. Bu, ürün kuralı olarak
   yeniden kararlaştırılmalı.
4. **Onaysız bölüm özetlenebilir mi?** Keşifte evet; rapora aktarımda hayır.
5. **Otomatik/parça atfı kabul edilsin mi?** Keşifte uyarıyla evet; rapora
   aktarımda hayır (açık atıf şart).
6. **Tek model mi, çapraz model mi?** NIST "algoritmik monokültür" uyarısı;
   en azından ikinci bir modelle örnek denetim düşünülmeli.
7. **Dosya özeti K1 mi, KAYIT-01 mi?** Rapor dili KAYIT-01; özet de onu
   kullanmalı veya K1 = KAYIT-01 anahtarı vermeli.
8. **Soru bağı zorunlu mu?** Rapora girecek özet için evet; keşif taslağı için
   opsiyonel.

## 10. Kaynaklar

- Bilirkişilik Daire Başkanlığı — rapor şablonları:
  <https://bilirkisilik.adalet.gov.tr/Home/SayfaDetay/bilirkisi-rapor-sablonlari14032022105509>
- Bilirkişilerin Uyacağı Rehber İlkeler ve Bilirkişi Raporlarında Bulunması
  Gereken Standartlar:
  <https://bilirkisilik.adalet.gov.tr/Home/SayfaDetay/bilirkisilerin-uyacagi-rehber-ilkeler-ve-bilirkisi-raporlarinda-bulunmasi-gereken-standartlar26032021121159>
- 6754 sayılı Bilirkişilik Kanunu:
  <https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6754&MevzuatTur=1&MevzuatTertip=5>
- Bilirkişilik Yönetmeliği:
  <https://www.resmigazete.gov.tr/eskiler/2017/08/20170803-2.htm>
- Bilirkişilik Temel ve Alt Uzmanlık Alanları (56.11 / 56.12):
  <https://bilirkisilik.adalet.gov.tr/Home/SayfaDetay/bilirkisilik-temel-ve-alt-uzmanlik-alanlari-ile-bilirkisilerde-aranan-nitelikler22012026031852>
- NIST AI Risk Management Framework 1.0:
  <https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf>
- NIST AI 600-1 — Generative AI Profile:
  <https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf>
- ENFSI FSAA WG — best practice manuals:
  <https://enfsi.eu/about-enfsi/structure/working-groups/documents-page/documents/best-practice-manuals/>
- 6698 sayılı KVKK:
  <https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6698&MevzuatTur=1&MevzuatTertip=5>
