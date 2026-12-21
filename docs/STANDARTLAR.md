# Çalışma Standartları

Bu belge, bilirkişinin günlük çalışmasında **tutarlılık** sağlamak için
kullandığı iç standartları tanımlar. Hukuki bir zorunluluk değildir; ekibin
kendi çalışma disiplinidir. Değiştirilecekse burada güncellenir ve sürüm notuna
yazılır.

## 1. Terimler

| Terim | Anlamı | Nerede kullanılır |
|---|---|---|
| **Bölüm** | Zaman damgalı tek kayıt satırı (teknik adı `segment`) | Arayüz + rapor |
| **Zaman penceresi** | ASR'nin 30 sn'lik teknik dilimi | Yalnız teknik açıklama |
| **Paragraf / okuma metni** | Bölümlerden türetilen, salt-okunur okuma biçimi | Görünüm + (ileride) rapor |
| **Ayrıntılı (zaman damgalı) bölüm tablosu** | Kanıt | Rapor |

Kullanıcıya ve rapora "pencere" denmez. "Granüler" yerine **"ayrıntılı /
satır satır"** denir.

## 2. Bölüm uzunluğu standardı

- Hedef: **1–3 cümle veya ~15–30 sn**.
- Tek konuşmacılı uzun monologda üst sınır **~30–45 sn**.
- **Konuşmacı değişiminde** bölüm kesilir.
- **Uzun duraklama (>1–2 sn)** veya konu değişiminde bölüm kesilir.
- **5 dakikalık tek satır yasaktır.** Zaman damgası anlamsızlaşır.
- Yöntem bölümünde bir kez yazılır: *"Bölümler, konuşmacı değişimi ve uzun
  duraklamalar esas alınarak 1–3 cümlelik parçalara ayrılmıştır."*

## 3. Birleştirme ve bölme

- Birleştirme yalnız **komşu** ve **aynı konuşmacı** bölümler arasında yapılır
  (kod farklı konuşmacıyı engeller).
- Birleştirme, modelin cümleyi ortadan böldüğü durumlarda **doğru** araçtır.
- Birleşen bölüm tek satır olur; aradaki cümle zamanı kaybolur. Bu yüzden aşırı
  birleştirme yapılmaz.
- Bölme, metni kesim noktasına göre paylaştırır; `asrText` de paylaştırılır.

## 4. Paragraf görünümü (salt okunur)

- **¶** düğmesi paragraf **görünümü** açar; bölümleri **değiştirmez**.
- Aynı konuşmacının ardışık bölümleri okuma paragrafı olarak gruplanır.
- Kanıt tablosu ve cümle zamanları aynen kalır.
- Görünümde konuşmacı, zaman aralığı, bölüm sayısı ve metin görünür.
- "Panoya kopyala" yalnız okuma metnini kopyalar; kayda yazmaz.
- **Eski yıkıcı "Paragraf oluştur" kaldırıldı.** Veriyi değiştiren bir paragraf
  işlemi yoktur.

## 5. Konuşmacı

- Uygulama **konuşmacı kimliği tespiti (diarization) yapmaz.** Etiketleri uzman
  girer.
- Kodlar (`S1`, `S2`…) **kayıt başınadır**. 1. dosyadaki S1 ile 2. dosyadaki
  S1 aynı kişi **değildir** (aksi belirtilmedikçe).
- Aynı kişi birden çok kayıtta geçiyorsa **aynı etiket adı** kullanılır ve
  rapora not düşülür: *"S1 (1. ve 2. kayıt) aynı kişi olduğu uzman kanaatidir;
  kimlik tespiti yapılmamıştır."*
- Perde ölçümü **tahmindir**; kimlik kanıtı değildir. Kayıtlar arası perde
  karşılaştırması rapora kesin kimlik olarak yazılmaz.
- Müzik, gürültü, telefon sesi **konuşmacı değildir**; gözlem/etiket olarak
  yazılır.

## 6. Gözlemler ve hızlı etiketler

Gözlem düğmeleri (15, v2.767): **gürültü · eşzamanlı konuşma · sözünü kesme ·
fısıltı · anlaşılmıyor · duyulmuyor · müzik · telefon · telefon zili · sessizlik ·
kesinti · yankı · uzaktan/zayıf · bozuk ses · dil değişimi**. Tümü **“Gözlem
işaretle” panelindedir**; etkin işaretler alt şeritte **çip** olarak görünür ve
çipe tıklayınca kaldırılır. Gözlem işaretleri raporun **GÖZLEM** sütununa ve
EK-5’e yazılır.

Hızlı etiketler **metne** girer; gözlem işaretleri **raporun GÖZLEM sütununa**.
İkisi farklı işe yarar, biri diğerinin yerine geçmez.

### 6.1 Üç ayrı şey: duyulmuyor · anlaşılmıyor · Anlaşılmadı

| Durum | Anlamı | Doğru yer |
|---|---|---|
| **Duyulmuyor** | Ses yok/çok kısık; kayıtta **işitilmiyor** | **Gözlem işareti** (teknik) |
| **Anlaşılmıyor** | Ses **duyuluyor** ama güvenilir biçimde çözümlenemiyor | **Gözlem işareti** “anlaşılmıyor” |
| **Kısmen anlaşılmıyor** | İfadenin bir bölümü duyuluyor, belirli bir bölümü çözümlenemiyor | Metin içi etiket + gerekirse gözlem |
| **Anlaşılmadı** | Bölümün **kontrol durumu**: dinlendi, metin doğrulanamadı | Kontrol durumu (klavye `2`) |
| **`[sessizlik]`** | Gerçekten konuşma yok (ortam sessiz) | Metin içi etiket + gözlem “sessizlik” |

**`[belirsiz]` diye hızlı etiket YOKTUR.** “Belirsiz” bir **kontrol durumudur**
(Belirsiz okuma, klavye `4`). Tek kelime belirsizliğinde **Belirsiz okuma**
(iki okuma + seçilen) kullanılır; hiç çözümlenemiyorsa `[anlaşılmıyor]`, bir
bölümü çözümlenemiyorsa `[kısmen anlaşılmıyor]`.

### 6.2 Hızlı etiket sözlüğü (v2.767)

**Anlaşılırlık (5):** `[duyulmuyor]`, `[anlaşılmıyor]`, `[kısmen anlaşılmıyor]`,
`[kesik]`, `[bozuk ses]`

**Ortam / teknik (10):** `[gürültü]`, `[eşzamanlı konuşma]`, `[yankı]`,
`[kesinti]`, `[sessizlik]`, `[müzik/ses]`, `[telefon zili]`, `[mikrofon teması]`,
`[rüzgar]`, `[trafik/araç]`

**Konuşma biçimi (12):** `[telefon]`, `[uzaktan konuşma]`, `[fısıltı]`,
`[yüksek sesle]`, `[gülme]`, `[gülerek]`, `[öksürme]`, `[ağlama]`,
`[ağlayarak]`, `[alkış]`, `[karşı taraf]`, `[dil değişimi]`

**Doğrulama notu (4):** `[isim belirsiz]`, `[yer belirsiz]`,
`[rakam belirsiz]`, `[tarih belirsiz]`

**Dil değişimi ne değildir (v2.854):** Türkçeye yerleşmiş selamlama ve kalıp
sözler (`selamünaleyküm`, `aleykümselam`, `alo` gibi; TDK'de madde) **dil
değişimi sayılmaz**. Dil değişimi, konuşmacının gerçekten başka bir dil veya
anlaşılması güç bir lehçeye geçmesidir. Bir sözün **Arapça/Fransızca kökenli**
olması da dil değişimi değildir: ölçüt köken değil, sözün Türkçede yerleşik
olup olmadığıdır.

**Yazım kuralı (v2.855):** Deşifre **verbatim**tir; duyulan söz olduğu gibi
yazılır. **Ağız/şive söyleyişi standart Türkçeye çevrilmez:** `gidiyom` →
`gidiyom`, `yapacam` → `yapacam`, `gelcem` → `gelcem`. "Ortografik" burada
**Türk alfabesi ve yazı işaretlerinin** kullanılması demektir; IPA/phonetik
alfabe kullanılmaz. TDK yazımı, söylenen sözcüğün **yerleşik yazılı biçimi**
için geçerlidir (ör. `selamünaleyküm` tek kelime); söylenişi değiştirmek için
değil. Duyulan biçim TDK biçiminden farklıysa **duyulan biçim** yazılır.

**Rapor anahtarı (EK-5):** “Metin işaretleri” tablosu menüdeki **31 etiketten**
(`QUICK_TAG_DEFS`), “Gözlem işaretleri” tablosu **15 bayraktan** (`OBS_DEFS`)
üretilir; anahtar ile menü ayrışmaz.

**Gözlem işaretleri:** 15 gözlem kavramı **hem Etiket menüsünde** (metne
eklenir) **hem “Gözlem işaretle” panelinde** (rapora işaret olur) bulunur.
Etiket metni, gözlem işareti raporun GÖZLEM sütununu değiştirir; ikisi ayrı
katmandır.

**Telefon ayrımı (v2.614):** **telefon zili** ortamda çalan telefondur;
görüşme değildir, arayan/aranan bilinmez. **telefon görüşmesi** odadaki kişinin
telefonla konuşmasıdır. Zil anında insanlar da konuşuyorsa ayrıca **eşzamanlı
konuşma** işareti konur. Zil sesi **müzik/ses efekti değildir**. GÖZLEM sütunu
kapalıysa gözlem işaretleri raporda görünmez; metinde kalması gereken olay
`[telefon zili]` gibi metin etiketiyle yazılır.

**Kural:** Etiket **imlecin olduğu yere** eklenir (v2.239); bir kelimeyi
seçtiyseniz seçimin yerine yazılır. `label` ve metne giren değer **aynıdır**
(v2.313’te eşitlendi). Menü **gruplu ve aranabilir**; “son kullanılan” 5 etiket
üstte görünür (kayda yazılmaz).

**Hukuki yorum etiketi yoktur:** `[tehdit]`, `[ikrar]`, `[hakaret]`, `[suç]`,
`[montaj]` gibi etiketler **önerilmez**; bunlar hukuki/teknik değerlendirmedir.
Bilirkişi ifadeyi **birebir alıntılar** ve yorumunu rapor metninde yazar.

### 6.3 Örnekler

- **Uzaktan gelen kadın sesi:** `[uzaktan konuşma]` + gerekirse gözlem
  **“yankı”**/“gürültü”/“anlaşılmayan” + konuşmacı notu *“uzak/mesafeli”*.
- **Kayıtta kopma:** gözlem **“kesinti”**; içeriğin eksik olabileceği
  zaman aralığıyla birlikte yazılır.
- **Telefon görüşmesi:** `[telefon]`; karşı tarafın sesi duyuluyorsa
  `[karşı taraf]` ile işaretlenir, duyulmuyorsa not düşülür.
- **Sessizlik:** `[sessizlik]` etiketi + “Sessizlik ölç” sonucu.
- **Duyulmuyor:** `[duyulmuyor]`; bölümün tamamı işitilmiyorsa ayrıca kontrol
  durumu **Anlaşılmadı** seçilir.

## 7. Rapor yöntemi (dürüst ve doğrulanabilir)

- Kullanılan ASR aracı açıkça yazılır: **yerel, açık kaynak Whisper tabanlı
  otomatik konuşma tanıma modeli** ve **model adı/sürümü**.
- **Konuşmacı ayrıştırma** veya **kaynak ayırma** yapılmadığı yazılır.
- Uygulamanın adı, sürümü veya varlığı rapora **girmez**; belge bilirkişi
  adına yazılır.
- Otomatik çıktının uzman tarafından dinlenerek doğrulandığı belirtilir.
- Doğrulanmamış iddia yazılmaz; ölçülmeyen büyüklük tabloya girmez.

## 8. Deterministik kurallar ve ML

**Deterministik (kural tabanlı, tekrarlanabilir):**
- Zaman kodu biçimi ve doğrulaması
- Bölme/birleştirme sınırları
- Kapsam ve zaman sorunu denetimi
- Sessizlik/seviye/perde ölçümü (DSP)
- Rapor tablolarının üretimi

**ML (model tabanlı, doğrulanması gerekir):**
- Konuşma tanıma (Whisper)
- Hiçbiri otomatik onay değildir; uzman doğrular.

**Yapılmayanlar:** konuşmacı kimlik tespiti, kaynak ayrıştırma, montaj tespiti.
Bunlar ayrı eğitilmiş modeller gerektirir; yapılmış gibi gösterilmez.

## 9. Geri alma ve yedek

- Geri alma **20 işlem** ile sınırlıdır ve **bellek içidir**.
- **Sayfa yenileme / tarayıcı kapanışı geri alma geçmişini siler.**
- Riskli toplu işlemden (yeniden çözümleme, paketten yükleme, birleştirme)
  önce **paket** alınır.
- Arşivleme veriyi silmez; kalıcı silme iki onay ister.

## 10. LLM kullanımı

- Ham ses veya ham metin LLM'e **verilmez** (uydurma ve veri koruma riski).
- LLM yalnız **doğrulanmış** metinde yardımcı olabilir: biçimlendirme, taslak
  gruplama, başlık önerisi.
- LLM çıktısı **taslaktır**; bilirkişi onayı olmadan rapora girmez.
- Yerel/çevrimdışı model tercih edilir; ses ve metin dışarı çıkmaz.
- LLM'in önerdiği her değişiklik orijinal metinle karşılaştırılır.

## 11. Değişiklik yönetimi

- Bu standartlardan biri değişirse `CHANGELOG.md` ve `AGENTS.md` güncellenir.
- Standart, kodda bir sabitle korunuyorsa (ör. `ASR_WINDOW_SECONDS`), sabit ve
  belge birlikte değiştirilir.

## 12. Karar rehberi: eşzamanlı konuşma · belirsiz · tek kelime · birleştir/böl

Bu bölüm, çalışırken en çok kararsız kalınan durumlar için **iç çalışma
rehberidir** (hukuki zorunluluk değil). Temel ayrım:

| Kavram | Tek mi / çoklu mu | Anlamı |
|---|---|---|
| **Kontrol durumu** | tek (bölüm başına) | Bilirkişinin kararı: Onaylandı · Anlaşılmadı · Yeniden dinle · Belirsiz okuma · Çözümlendi (makine) · Kontrol bekliyor |
| **Gözlem işareti** | çoklu olabilir | Ortam/içerik notu: gürültü · eşzamanlı konuşma · anlaşılmıyor · müzik · telefon · sessizlik |
| **Hızlı etiket** | metin içinde | Metne yazılan `[...]` ifadesi (imleç konumuna eklenir) |

**"Onaylandı" ne demektir?** = *"Bu bölümü dinledim ve metni (anlaşılmayan
kısımlar metinde `[anlaşılmıyor]` olarak işaretli kalmak üzere) doğruladım."*
Körü körüne "doğru" demek değildir; belirsizliği gizlemez. **"Çözümlendi"
(makine)** ise onay DEĞİLDİR; dinlenmesi ve onaylanması gerekir.

### 12.1 Eşzamanlı konuşma (çakışan konuşmalar)

- **Gözlem işareti "eşzamanlı konuşma"** konur. Bu bir gözlemdir, kontrol durumu değildir.
- Metne **duyulan kelimeler yazılır**; ayırt edilemeyen yer `[anlaşılmıyor]` ile
  işaretlenir.
- Metni dinleyip doğruladıysanız kontrol durumu **Onaylandı** olur. "Onaylandı"
  ile "eşzamanlı konuşma" gözlemi **çelişmez**: metni doğrularsınız, çakışmayı gözlem
  olarak belirtirsiniz. (Yaygın hata: eşzamanlı konuşma diye onaylamamak. Onay, çakışmayı
  gizlemez; yalnız metni doğrular.)
- Çakışma nedeniyle metin güvenilir değilse **Belirsiz okuma** veya **Yeniden
  dinle** kullanın.
- **Ayrım:** "eşzamanlı konuşma" = konuşma **içeriğinin** çakışması (gözlem). "Zaman
  sorunu" = iki bölümün **sınırlarının** çakışması (zaman). İkisi farklıdır;
  ikisi de işaretlenebilir.

### 12.1.1 Ana konuşmacı susmadan araya giren söz (iç içe bölüm, v2.789 · sıra/hedef v2.834)

Kayıtta sık görülen durum: ana konuşmacı konuşmaya devam ederken diğer kişi
"hıhı", "evet", "tamam", "anladım" gibi kısa bir karşılık verir. Ana konuşmacı
**duraksamadığı** için ortada ikiye ayrılacak bir durak yoktur.

- **Duraksadıysa** → normal **Böl** (`S`). Bölüm ikiye ayrılır, aralarında boşluk
  oluşur.
- **Duraksamadıysa** → **Eşzamanlı bölüm** (`E`): dinlerken karşılığın başında
  `A`, bitiminde `B` işaretlenir; `E` **ana bölümü bölmez**, araya başka
  konuşmacının bölümünü ekler. Ana bölümün metni, sınırları ve onayı
  **değişmez**; ana cümle tek parça kalır.

Kurallar:

- **Ana bölüm bölünmez.** Araya giren söz için ayrı satır açılır; ana satır
  olduğu gibi durur. Böylece olmayan bir durak icat edilmez ve gereksiz üçüncü
  bölüm oluşmaz.
- Satır sırası **başlangıç zamanına** göredir; ekleme sırasına göre değil. Aynı
  ana bölümdeki ikinci karşılık birincinin önüne geçmez; bölüm numaraları
  (B012/B013) ve rapor sırası zamana göre kalır. Ana satırın aralığı iç içe
  satırın aralığını kapsar; kimin ne zaman konuştuğu zaman sütunundan okunur.
- Liste ve rapor **girintiyle** gösterir: ana satırda `⇥ N` rozeti (kaç
  karşılık), karşılık satırında `↳`. Bağ **kimlikle** (`parentId`) kurulur;
  eski kayıtta kimlik yoksa zaman kapsamasından türetilir.
- Süre **A–B işaretinden** gelir; süre uydurulmaz. **Hedef seçim değil
  aralıktır:** A–B'yi kapsayan ana bölüm bulunur; seçim başka satırda kalsa da
  işlem doğru yere gider.
- **Kenara değen aralık kabul edilir** (karşılık ilk/son kelimede başlayabilir;
  iki kişi aynı anda başlayabilir). Aralık dışına **0,1 sn'ye kadar** taşma
  oynatma imleci hassasiyeti sayılır: ana bölümün sınırına **çekilir** ve
  kullanıcıya söylenir. Daha büyük taşmada işlem durur; sınır yanlışsa önce
  **Böl** (`S`) doğrudur.
- Aralık ana bölümün **tamamıyla aynıysa** işlem durur: aynı aralık iki satır
  olamaz (bu eşzamanlı bölüm değil, yinelenen bölümdür).
- Konuşmacı **seçilir**; dosyada tanımlı tam iki konuşmacı varsa ana bölümün
  dışındaki kişi önerilir. İkiden fazla aday varsa atama yapılmaz.
- Metni **uzman yazar**; kelime taşınmaz, model çıktısı iç içe bölüme kopyalanmaz.
  Ana bölümün metni ve kelime zamanlaması olduğu gibi kalır.
- Yeni bölüme **eşzamanlı konuşma** gözlemi otomatik yazılır. Metne
  `[eşzamanlı konuşma]` etiketi **eklenmez**: sözler ayrılabildiği için etiket
  gerekmez, metin verbatim kalır. Bu yapısal çift için "eşzamanlı gözlem eksik"
  ve "gözlem var, metin etiketi yok" uyarıları üretilmez.
- Çakışma `bilinçli üst üste` sayılır: **rapor çıktısını kilitlemez**. Rapor
  bulgular metni bu durumu kendiliğinden yazar.
- Yalnız **yeni satır** "Kontrol bekliyor" olur; ana bölümün onayı korunur
  (metni ve sınırları değişmedi). İşlem tek adımda geri alınır.
- Aynı konuşmacının aralıkta başka bölümü varsa (gerçek zaman çakışması) işlem
  durur; o çakışma raporu kilitler.

### 12.1.2 Rapor tarihi ve erken teslim (v2.843)

- **Rapor tarihi bugünü izler:** rapor ekranı açıldığında tarih bugüne çekilir.
  Böylece ekrandaki "kalan gün" (bugüne göre) ile künyedeki "erken teslim"
  (rapor tarihine veya UYAP gönderim tarihine göre) aynı güne bakar.
- Tarih **elle yazılırsa sabitlenir** (`report.dateManual`); otomatik güncelleme
  ezmez. Alan boşaltılırsa sabit kalkar.
- **UYAP'a gönderilmiş** ve **arşivli** dosyada tarih değiştirilmez.
- Künyede parantezli hesap açıklaması yazılmaz; dayanak ekranda ve bu
  standartta açıklanır. Değer uydurulmaz; tarih yoksa satır çıkmaz.

### 12.2 Belirsiz okuma (iki olası kelime/cümle)

- İki okuma mümkünse (ör. "geldi" / "kaldı"): kontrol durumu **Belirsiz okuma**;
  **okuma 1** ve **okuma 2** yazılır, sonra **seçilen** okuma belirlenir.
- Bu bir **gözlem değil**, ayrı bir **durumdur**. Hızlı etiketlerde "belirsiz"
  yoktur; doğrusu Belirsiz okuma durumudur (klavyeden **4**).
- Raporda **gizlenmez**: `Belirsiz okuma: "okuma1" / "okuma2" (seçilen: …)`.
- **Sayaca etkisi (v2.840):** **iki okuma yazıldığında** bölüm denetlenmiş
  sayılır, ilerleme yüzdesine girer ve rapor "Bölümlerin tamamı dinlenerek
  incelenmiştir" diyebilir. **Seçim zorunlu değildir** (v2.805): metne hangi
  okuma yazıldıysa "Seçilen" onu gösterir; emin olunamıyorsa boş bırakılır ve
  rapor "seçilmedi" yazar. Okuma **hiç** yazılmadıysa bölüm eksiktir.
  Bu bir **onay değildir**: raporda "Onaylandı" değil "Belirsiz okuma" yazar.

### 12.3 Tek kelime kısmen anlaşılıyor / anlaşılmıyor bölümde tek kelimeler

- **İki olasılık varsa** → Belirsiz okuma (12.2).
- **Hiç anlaşılmıyorsa** → metne `[anlaşılmıyor]` + gözlem **"anlaşılmıyor"**.
- **Bölümün büyük kısmı anlaşılmıyorsa** → kontrol durumu **Anlaşılmadı**
  (+ gözlem "anlaşılmıyor"). Duyulan tek kelimeler **kanıt olarak metne**
  yazılabilir; bölüm statüsü yine "Anlaşılmadı"dır.
- **Yalnız o kelime eksik, gerisi dinlenip doğrulandıysa** → **Onaylandı**
  diyebilirsiniz; metinde `[anlaşılmıyor]` işareti kalır. "Onaylandı", anlaşılmayan
  kısmı gizlemek değil, kalanı doğrulamaktır.
- **Dürüstlük kuralı:** bölüm gerçekten anlaşılmıyorsa "Onaylandı" demek
  yanıltıcıdır; **Anlaşılmadı** daha doğrudur. Emin değilseniz **Yeniden dinle**.

### 12.4 Birleştir mi, böl mü?

- **Birleştir:** model cümleyi ortadan böldüyse (komşu + aynı konuşmacı).
  Birleştirme onayı "Kontrol bekliyor"a düşürür; birleştirdikten sonra dinleyip
  onaylayın.
- **Böl:** tek bölüm **45 sn** üstündeyse (hedef 1–3 cümle / 15–30 sn).
- **Eşzamanlı bölüm:** ana konuşmacı susmadan araya giren söz için (§12.1.1).
  Tek kelimelik karşılık yüzünden ana cümleyi bölmek gerekmez; karşılık kendi
  satırında durur.
- "İş" satırı (bölüm detayında) ve filtreler (**Birleştirme adayı**, **Uzun ·
  bölünmeli**, **Belirsiz okuma**, **Üst üste/Anlaşılmayan gözlem**) bu kararları
  tek tıkla bulmanızı sağlar.

### 12.5 Hızlı karar sırası (öneri)

1. Bölümü dinle (▶ / **Y**).
2. İki okuma varsa **Belirsiz** + seç (4).
3. Cümle ortadan bölünmüşse **Birleştir** (M / ⋮).
4. 45 sn üstündeyse **Böl** (S / ⋮).
5. Üst üste / gürültü / telefon gibi durumları **gözlem** olarak işaretle.
6. Metni doğruladıysan **Onayla** (1/Enter); anlaşılmıyorsa **Anlaşılmadı** (2);
   emin değilsen **Yeniden dinle** (3).
