# Değişiklik Günlüğü

Bu dosya AKİS'in sürüm geçmişini özetler. Kayıtlar, uygulamanın geliştirme
sürecinde tutulan eski `VERSION.txt` dosyasından tekrarlar ayıklanarak
derlenmiştir. Önceki dosya tek bir sürüm başlığı altında yüzden fazla maddeyi
(yaklaşık 13'ü birebir tekrar) sıralıyordu; burada aynı bilgiler konuya göre
gruplanmıştır.

**Güncel sürüm: v2.982.** Sürüm numarası `MAJOR.MINOR` biçimindedir ve tek
kaynaktan gelir: `assets/app.js` içindeki `APP_VERSION`. Her güncellemede o
değer, bu dosyadaki yeni başlık ve `docs/YOL_HARITASI.md` birlikte artırılır.

Kayıtlar en yeniden en eskiye doğru sıralanır. Yol haritası:
[`docs/YOL_HARITASI.md`](docs/YOL_HARITASI.md).

> **v2.389'da YENİDEN YAPILDI.** Bu sürümdeki “hiç gösterme” satırı listede soluk
> kalıyordu; kullanıcı bölümün **çalışma listesinden çıkmasını** istedi. v2.389'da
> **Bölüm Arşivi** olarak yeniden yapıldı (aşağıdaki v2.389).

> **TARİHSEL (v2.394):** v2.394 yeniden uygulandı (çoklu bölüm eki). v2.395 ve
> v2.396–v2.400 **geri alındı**. Aşağıdaki eski v2.394–v2.400 başlıkları
> **tarihsel** kayıttır.

> Eski sürümler (v2.363 ve öncesi) `docs/ARSIV/CHANGELOG_ARSIV.md` dosyasındadır.

## v2.982 — Eşzamanlı: ayrı tablo kaldırıldı, ↳ açıklaması eklendi

### KULLANICI NE GÖRECEK
- **Ayrı “Eşzamanlı konuşmalar” (yan yana) tablosu kaldırıldı.** Okurken akışı
  bozuyor ve sayfayı gereksiz çoğaltıyordu; okurun satırları sırayla okurken
  çakışmayı görmesi gerekiyordu.
- **“Eşzamanlı bölümler: İç içe (↳ girintili)”** seçeneği korunur. Açıkken
  çakışan komşu satırın zamanına **↳** eklenir **ve** tablonun altına tek satır
  açıklama gelir: “↳ = bu satırın zamanı bir önceki bölümle çakışıyor (eşzamanlı
  konuşma).”
- Böylece okuyan kişi, okurken iki satırın neden aynı anda göründüğünü anlar;
  ayrı tablo ve fazladan sayfa yok. Üç çıktı aynı; veri değişmez.

### TEKNİK
- Şema: `report.simTable` kaldırıldı; yalnız `report.simNested` kaldı.
- `simultaneousTableModel`, `reportSimTable`, ilgili düğme/işleyici ve üç
  çıktıdaki tablo bloğu kaldırıldı.
- `simNested` açıkken transcript tablosunun altına tek satır `↳` açıklaması
  (HTML/DOCX/UDF) — yalnız o kayıtta çakışma varsa.
- Testler: yalnız iç içe (↳) kontrolleri kaldı.

## v2.981 — Eşzamanlı konuşma gösterimi (opsiyonel): iç içe + yan yana tablo

### KULLANICI NE GÖRECEK
- **Bulgular → Bölüm ayarları → Görünüm** altında iki yeni seçenek (ikisi de
  **varsayılan kapalı**; mevcut tablo aynen kalır):
  - **“Eşzamanlı bölümler: İç içe (↳ girintili)”** — zamanı çakışan (farklı
    konuşmacı) komşu satırın zamanına **↳** eklenir.
  - **“Eşzamanlı tablosu: Yan yana tablo ekle”** — her kaydın altına
    **“Eşzamanlı konuşmalar”** tablosu eklenir: **ÇAKIŞAN ARALIK · KONUŞMACI A ·
    KONUŞMACI B** (her çakışma çifti bir satır, yan yana).
- Eşzamanlı **ölçülen zaman çakışmasından** türer; elle “eşzamanlı” etiketi
  gerekmez. Üç çıktı (HTML/DOCX/UDF) aynı.
- Veri değişmez; yalnız görünüm.

### TEKNİK
- Şema: `report.simNested`, `report.simTable` (varsayılan false; normalize korur).
- `segmentReportTable`: `simNested` açıkken çakışan komşu satırın zaman hücresine
  ` ↳` eklenir (zaman hücresi her zaman görünür; sütun ayarından bağımsız).
- `simultaneousTableModel(c, m)`: ölçülen çakışma çiftlerinden yan yana tablo
  modeli; HTML/DOCX/UDF'te kayıt altında basılır (`simTable` açıkken).
- Bulgular düzenleyicisine iki seçim + işleyiciler.
- Birim testleri: varsayılan kapalı, ↳ yalnız çakışan satırda, yan yana tablo
  başlıkları/satır sayısı.

## v2.980 — Kapsama paneli düzeldi + eşzamanlı gözlem eşitleme

### KULLANICI NE GÖRECEK
- **Kapsama paneli başlığı ve “Kapat” düğmesi** artık kaydırınca da üstte
  kalır (yapışkan). Panel **her açılışta baştan başlar**; önce eski kaydırma
  yüzünden “6 boşluk” satırı ve Kapat görünmüyordu.
- **Boşluk beyanı netleşti:** beyan verilmişse “dinlenmiş; konuşma yok”,
  bölümler değiştiği için geçersizse “beyan geçersiz — yeniden verin”, hiç
  verilmemişse “beyan verin”. Tek tek **“Dinledim” işaretlerinin yalnız kişisel
  kontrol listesi** olduğu ve rapora yazılmadığı açıkça yazar.
- **Eşzamanlı gözlem eşitleme:** “Sıradaki iş”te iki tek tık —
  **“Eşzamanlı gözlem eksik”** (ölçülen zaman çakışması var, işaret yok) →
  *Tümünü işaretle*; **“Eşzamanlı işareti fazla”** (işaret var, zaman çakışması
  yok) → *Fazla işaretleri kaldır*. Böylece işaretler ölçümle uyuşur; 278 ve 36
  çelişkisi giderilir.
- Veri ve üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- CSS: `.coverage-panel .term-head` yapışkan başlık.
- `renderCoveragePanel`: taze açılışta `scrollTop = 0` (eski kaydırma korunmaz).
- Kapsama paneli: “Tüm kayıtlarda beyan ver” toplu düğmesi kaldırıldı; yerine
  geçersiz/hiç-verilmemiş ayrımı + “Dinledim = kişisel liste” notu.
- `nextWorkItems`: `overlapObs` (eksik) `warn`; yeni `overlapObsExtra` (fazla).
- `applyNextWork('overlapClear')`: ölçülen çakışması olmayan “eşzamanlı”
  işaretlerini kaldırır (yalnız kullanıcı eylemiyle; veri otomatik değişmez).
- Birim testleri: eksik/fazla sayımı ve fazla işaretlerin kaldırılması.

## v2.979 — Sınırlılık: kapsam dili + eşzamanlı yalnız ölçümle

### KULLANICI NE GÖRECEK
- **Kapsam cümlesi netleşti:** “Sesin, toplam süre üzerinden, %91 kadarı
  bölümlere ayrılmıştır; kalan %9 (800 aralık, toplam 09:54) …”. Kalan aralıklar
  için **beyan verildiyse** “dinlenmiş; bu aralıklarda konuşma bulunmadığı için
  ayrı bölüm oluşturulmamıştır”, **verilmediyse** “ayrıca değerlendirilmelidir”
  yazar. “Kontrol etmemişiz” izlenimi veren “tespit edilmemiştir” kalktı.
- **Eşzamanlı konuşma artık yalnız ölçümle yazılır:** “998 bölümde iki farklı
  konuşmacı aynı zaman aralığında konuşmuştur (zaman çakışması)…”. Manuel
  “eşzamanlı konuşma” gözlem işareti rapora karışmaz; **756/278/720/36 gibi
  ikili sayılar ve kesişim cümleleri kalktı**.
- **Tek tık beyan:** Kapsam panelinde **“Tüm kayıtlarda beyan ver”** — boşluğu
  olan tüm kayıtlara “boşlukları dinledim — konuşma yok” beyanını tek tıkla
  yazar (her kaydı tek tek dolaşmaya gerek yok).
- Veri ve üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- `limitsMeasuredLines`: kapsam cümlesine kalan yüzde (`gapSec/totalSec`) ve
  iki durumlu (beyanlı/beyansız) resmî dil; uygulama/panel dili YOK.
- `limitsMeasuredLines`: eşzamanlı blok yalnız `timeKinds.simultaneous`;
  `overlapObs` cümlesi ve kesişim ayrıntıları kaldırıldı.
- `limitationKinds`: eşzamanlı türü yalnız ölçümden.
- `setGapReviewAll`: tüm kayıtlara toplu boşluk beyanı; kapsam panelinde düğme.
- Testler: kapsam cümlesi, ölçüm-temelli eşzamanlı, gözlem cümlesinin
  yazılmaması.

## v2.978 — Kırpılma tek parça (aç/kapat, taşı)

### KULLANICI NE GÖRECEK
- Kırpılmayla ilgili her şey artık **tek “Kırpılma” parçasında**: ölçüm
  cümlesi + kayıt + ilk kırpılma anı + bölüm + nokta/örnek sayısı. Örnek:
  “1 kayıtta ses sinyalinde kırpılma tespit edilmiştir… Kırpılmanın ölçüldüğü
  kayıt: KAYIT-01 · ilk kırpılma 02:29 civarı · 5 ayrı nokta · toplam 19 örnek
  (≈0,001 sn).”
- Parça **varsayılan AÇIK**; kırpılma yoksa hiç çizilmez. **Kapatabilirsiniz**;
  “Bölüm ayarları”ndan **↑/↓** ile taşıyabilirsiniz (önceden kapalı olduğu için
  taşıma görünmüyordu).
- Kırpılma artık “Ölçülen sınırlılıklar” listesinde değil; tek yerde.
- Veri ve üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- `limitsMeasuredLines`: kırpılma satırı çıkarıldı.
- `clipLocationParagraphs`: özet cümle + kayıt + `timecode(clipFirstSec)` +
  bölüm + nokta sayısı + `clippedSamples/analysisRate` süresi.
- Şema: `limits.clipLocation` etiketi **“Kırpılma”**, `defaultOff` kaldırıldı
  (varsayılan açık). `after:'voiceNote'`.
- Birim + rapor tutarlılık testleri yeni parçaya göre güncellendi.

## v2.977 — Kırpılma konumu: hangi kayıt, hangi bölüm, hangi saniye

### KULLANICI NE GÖRECEK
- Seviye ölçümü artık kırpılmanın **ilk anını (saniye)** ve kaç ayrı noktada
  olduğunu kaydeder.
- **“Tepe kırpılma”** satırında zaman yazar: “%0,000 (19 örnek) · ilk 00:12:34
  civarı (3 nokta)”.
- **“Kırpılma konumu”** parçası açıldığında kayıt + ilk kırpılma anı + varsa
  içinde bulunduğu bölüm yazılır: “Kırpılmanın ölçüldüğü kayıt: KAYIT-01 · ilk
  kırpılma 00:12:34 civarı (bölüm 00:12:30–00:12:45).”
- **Eski ölçümlerde** zaman yoktur; Rapor → Kontrol’de **“Kırpılma zamanı
  ölçülmedi”** satırı çıkar. Seviye ölçümü → **“Tüm ölçümleri yap”** ile bir kez
  yenileyin; zaman rapora yazılır.
- Veri ve üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- `analyzeLevels`: kırpılma bölgeleri bir kez sayılır; `clipFirstSec`,
  `clipRegionCount`, `clipTimesSec` (ilk 30) döner. `analyzeChannelLevels` en
  kötü kanaldan bunları taşır; `m.levels`'e yazılır.
- `levelPanelHtml`: “Tepe kırpılma” satırına ilk an + nokta sayısı eklenir.
- `clipLocationParagraphs`: kayıt + `timecode(clipFirstSec,'player')` + kırpılma
  anını içeren bölüm (`shortClock`) yazılır; zaman yoksa “ölçümü yenileyin”.
- `reportReadiness`: `levelsClipTime` (advisory) — kırpılma var ama zaman yok.
- Birim testleri: sentetik kırpılma → ilk saniye/bölge sayısı; rapor metninde
  zaman + bölüm.

## v2.976 — Sınırlılık bölümü tipografisi tutarlı

### KULLANICI NE GÖRECEK
- Sınırlılıklar bölümündeki parçalar artık **aynı yapıda ve aynı yazı
  boyutunda**: her parça bir kalın etiket satırı (başlıklı modda h4), ardından
  gövde boyutunda içerik.
- **“Ölçülen sınırlılıklar” maddeleri** önce ekranda büyük (16px), çıktıda
  küçük ve italikti; artık üç çıktıda da gövde boyutunda, normal yazı.
- Giriş paragrafı da küçük/gri değil; diğer paragraflarla aynı boyutta.
- **“Kapsam paragrafları” → “Kapsam”** olarak sadeleştirildi.
- Veri ve metin değişmez; yalnız tipografi/gösterim tutarlılaştırıldı. Üç çıktı
  (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- HTML `limits` renderer: birleşik modda tüm parçalar kalın etiket satırı +
  gövde paragrafları; intro etiketsiz lead; maddeler `<ul class="paper-list">`.
- DOCX `limits`: maddeler `wP` varsayılan boyut (22 = 11pt), italik/gri kaldı;
  etiketler gövde boyu kalın; başlıklı modda h4 gövde boyu.
- UDF `limits`: maddeler varsayılan boyut (11pt), italik/gri kaldı; etiketler
  gövde boyu kalın; başlıklı modda h4 gövde boyu.
- CSS: `.report-paper .paper-list` (ve `li`) 11px kuralına eklendi; `.lim-label`
  boşluğu. Böylece ekran maddeleri paragraflarla aynı boyutta.
- Şema: `limits.scopeNote` etiketi `Kapsam`.

## v2.975 — Sınırlılık tutarlılığı (yinelenen sayı, gömülü bilgi, kırpılma konumu)

### KULLANICI NE GÖRECEK
- **Yinelenen sayı kalktı.** Metinsiz bölümlerin tamamı “anlaşılmadı” ise
  sınırlılıkta artık iki kez aynı sayı yazılmaz (“18 … 18” gibi). İkinci cümle
  yalnız “anlaşılmadı” **olmayan** (onaylı/belirsiz, gözden geçirilmeli) bölüm
  varsa çıkar.
- **Gömülü bilgi havada kalmaz.** “Dosyaya gömülü bilgi” sınırlılığı yalnız
  ilgili bölüm raporda görünürken yazılır; bölüm arşivliyse/kapalıysa anılmaz.
- **Kırpılma konumu otomatik.** “Kırpılma konumu” parçası açıldığında
  kırpılmanın ölçüldüğü kaydı **kendisi yazar** (ör. “Kırpılmanın ölçüldüğü
  kayıt: KAYIT-01.”); bölüm/zaman ayrıntısını isterseniz not alanına eklersiniz.
- **Denetim gizliliği.** Denetim’deki kırpılma bulgusu, özgün dosya adı modunda
  bile kaydı **takma adla** (KAYIT-01…) yazar; dosya adı sızmaz.
- Veri ve üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- `limitsMeasuredLines`: sessizlik/metinsiz cümlesi yalnız
  `silenceSegments - inaudibleSilenceBoth > 0` iken yazılır (yinelenme yok).
- `limitsMeasuredLines`: gömülü bilgi satırı `reportSectionOn(c,'embeddedInfo')`
  ile kapılanır.
- `clipLocationParagraphs`: ölçülen kırpılma olan kayıtları
  `reportRecordName` ile otomatik listeler; kullanıcı notu eklenir.
- `diagnosticModel`: `clippedRecords` bulgusu `reportRecordMap` ile **her zaman**
  takma ad kullanır (özgün ad modunda dosya adı sızmaz).
- Birim testleri: yinelenme yok, gömülü bilgi kapısı, kırpılma konumu otomatik
  kayıt adı, Denetim takma ad gizliliği.

## v2.974 — Kısa ses (öksürme, gülme) artık “problem” değil

### KULLANICI NE GÖRECEK
- **Kısa konuşma-dışı ses** bölümleri (öksürme, gülme, alkış, ağlama, dil
  şaklatması) veya “konuşma yok” gözlemi taşıyan bölümler artık **“onaylı ama
  metinsiz” problemi sayılmaz** ve **“anlaşılmadı” olarak da yazılmaz**;
  bilirkişi sesi duyup etiketlemiştir.
- Bu bölümler sınırlılıkta ayrı ve yumuşak bir cümleyle anılır: “N bölümde
  konuşma yoktur; yalnız ortam sesi veya sessizlik duyulmuştur. Bu bölümler
  deşifreye alınmamıştır.”
- **Konuşma duyulup anlaşılamayan** bölümler (`[duyulmuyor]`, `[anlaşılmıyor]`)
  ise “Anlaşılmadı” olarak işaretlenmelidir; uygulama bunları “onaylı ama
  metinsiz” olarak gösterir.
- Böylece 17/25 sayıları daha da netleşir: öksürme/dil şaklatması gibi bölümler
  “metinsiz problem” listesinden düşer, “konuşma yok” olarak anılır.
- Veri ve üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- `NON_SPEECH_SOUND_TAGS` (kısa ses etiketleri) + `segmentIsNoSpeech` (obs.noSpeech
  VEYA metin yalnız bu etiketlerden) eklendi.
- `narrativeFacts`: `noTextSegs` “konuşma yok” bölümlerini dışlar; yeni
  `noSpeechSegments` sayısı eklendi. `segBlankApproved` da bunları dışlar.
- `limitsMeasuredLines`: konuşma-yok bölümleri için ayrı yumuşak cümle.
- Birim testleri: öksürme “konuşma yok” sayılır, metinsiz/problem sayılmaz;
  `[duyulmuyor]` metinsiz kalır; sınırlılık cümlesi doğrulanır.

## v2.973 — Kırpılma konumu alanı ve yumuşak dil

### KULLANICI NE GÖRECEK
- **Kırpılma konumu alanı:** Sınırlılık bölümü düzenleyicisine isteğe bağlı
  **“Kırpılma konumu”** alanı eklendi. Bilirkişi “KAYIT-01 · 00:12:34 civarı
  tepe kırpılması” gibi konumu yazabilir.
- **Aç/kapa:** Bu not yalnız Sınırlılıklar → Bölüm ayarları → “Kırpılma konumu”
  açıkken rapora girer. Kapalıyken rapor yalnız **yumuşak ölçüm cümlesini**
  yazar; konum iddiası eklenmez.
- **Yumuşak dil:** “Ses, kayıt sırasında olması gerekenden yüksek olduğu için
  bozulmuştur” gibi nedensel/kesin cümle yerine “ses sinyalinde kırpılma (tepe
  taşması) tespit edilmiştir; … kısa süreli bozulma olabileceğini gösterir”
  yazılır. 56.12’yi tek başına bağlamaz.
- Veri ve üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- Yeni kullanıcı alanı `clippingNote` (düz ↔ iç içe `report.clippingNote`
  `CASE_MIRROR`), `isEmptyCase` ve normalize güncellendi.
- `REPORT_NARRATIVE_FIELDS.limits`: “Kırpılma konumu (isteğe bağlı)” metin alanı.
- `REPORT_SECTION_PARTS.limits`: `clipLocation` parçası (varsayılan kapalı,
  `after:'voiceNote'`); `limitsRenderGroups` `clipLocationParagraphs` ile basar.
- `limitsMeasuredLines`: kırpılma cümlesi yumuşatıldı (nedensel iddia kaldı).
- Varsayılanı olmayan alanlarda “VARSAYILAN METİN” rozeti artık çıkmaz.
- Birim + rapor tutarlılık testleri yeni metne ve parçaya göre güncellendi.

## v2.972 — Sınırlılıklar düzeni (ses notu ayrı, sıra düzenlenebilir)

### KULLANICI NE GÖRECEK
- **Ses tutarlılığı ölçüm notu** artık “Ölçülen sınırlılıklar” listesine
  karışmaz; ayrı bir parça olarak, ölçülen maddeler ve açıklamadan sonra
  yazılır (varsayılan kapalı).
- **Parça sırası çalışıyor:** Sınırlılıklar bölümü artık tanımlı sırayı ve
  sizin ↑/↓ sıranızı izler: giriş → ölçülen sınırlılıklar → açıklama → ses
  notu → kapsam paragrafları → **“Ek rapor ve itiraz” en altta**. Önce sabit
  sırayla basılıyordu; kapsam paragrafı ve ek rapor yanlış yerde çıkabiliyordu.
- “Ek rapor ve itiraz” metni gözden geçirildi; en altta ayrı parça başlığıyla
  yazılır.
- Veri ve üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- `limitsMeasuredLines`: ses tutarlılığı notu çıkarıldı (artık ölçülen madde
  değil).
- `limitsRenderGroups`: `voiceNote` ayrı grup olarak eklendi; gruplar
  `orderReportParts(c,'limits',…)` ile kullanıcı sırasına göre dizilir.
- `REPORT_SECTION_PARTS.limits`: `voiceNote` ölçülen/açıklamadan sonraya alındı
  (`after:'text'` göçü); `procedureNote` en sonda.
- Birim testleri: ses notunun ölçülen listede olmadığı, ayrı parça olarak
  yazıldığı ve tanımlı sıranın (ölçülen → açıklama → ses notu → ek rapor)
  doğru olduğu kontrol edilir.

## v2.971 — Denetim düzeltmeleri (kapak-merci, kırpılma kaydı, yöntem rozeti)

### KULLANICI NE GÖRECEK
- **Kapakta merci varsa uyarı çıkmaz.** Kapak bölümünde “Mahkeme / merci adı”
  açık ve dolu ise Denetim artık **“Künyede görevlendiren merci kapalı”**
  uyarısını göstermez; merci raporda vardır. (Uyarı yalnız merci hiçbir yerde
  yoksa çıkar.)
- **Kırpılma hangi kayıtta?** Denetim, kırpılma tespit edilen kaydı takma
  adıyla yazar: “Kırpılma tespit edilen kayıt: KAYIT-01”. Önce yalnız sayı
  vardı; hangi kayıt olduğu görünmüyordu.
- **Yöntem rozeti.** Yöntem alanı boşsa düzenleyicide “VARSAYILAN METİN” rozeti
  görünür; Rapor → Kontrol satırı artık “Ayrıntılı taslak” ile metni alana
  yazmayı söyler (dosyaya kaydolur). Ekstra yöntem metni yazmanız gerekmez.
- Veri ve üç çıktı (HTML/DOCX/UDF) değişmez; bu sürüm yalnız Denetim ve
  yönlendirme metinlerini düzeltir.

### TEKNİK
- `diagnosticModel`: `identityMerciOff` bulgusu yalnız merci hiçbir yerde yoksa
  çıkar (`cover` bölümü + `cover.court` parçası açık ve `court` dolu ise
  bastırılır).
- `diagnosticModel`: yeni `clippedRecords` bulgusu kırpılma olan kayıtların
  `reportRecordName` takma adlarını etiketinde taşır (`advisory`).
- `reportReadiness`: `method` açıklaması “Ayrıntılı taslak” eylemini anar.
- Birim testleri: kapak-merci bastırma (açık/kapalı iki durum) ve kırpılma
  kaydı adı (`KAYIT-01`) kontrolleri eklendi.

## v2.970 — Metinsiz bölüm tutarlılığı (17/25 kökü)

### KULLANICI NE GÖRECEK
- **17 ile 25 arasındaki fark artık bulunabilir.** “25 bölümde anlaşılabilir
  konuşma yok” sayısına giren ama “anlaşılmadı” işaretli olmayan bölümler
  (onaylı olup metni boş ya da yalnız `[anlaşılmıyor]` gibi bir etiketten
  oluşanlar) önceden hiçbir listede görünmüyordu. Artık **Rapor → Kontrol**
  panelinde **“Onaylı ama metinsiz bölüm (anlamlı söz yok)”** satırı çıkar;
  “git ›” ile yalnız o bölümler listelenir.
- Bu satır, sınırlılıktaki “metinsiz” sayısıyla **aynı kuralı** kullanır
  (`hasMeaningfulTranscript`). “Anlaşılmadı” satırı 17’yi, bu satır kalan 8’i
  gösterir; ikisi toplamı 25’tir.
- **Sınırlılık cümlesi sadeleşti:** “… bölümde anlaşılabilir bir konuşma tespit
  edilememiştir; bu bölümlerin metni boş ya da yalnız gösterim etiketi içerir.
  Bunlardan 17 tanesi ‘anlaşılmadı’ işaretli bölümlerdir; kalan 8 tanesi onaylı
  ya da belirsiz okumalı olup metninde anlamlı söz bulunmayan bölümlerdir ve
  bunların kararı gözden geçirilmelidir.”
- Veri değişmez; yalnız metin ve bulunabilirlik düzeltildi. Üç çıktı (HTML /
  DOCX / UDF) aynı metni üretir.

### TEKNİK
- `segBlankApproved`: `isHallucination` yerine `isHallucination ||
  !hasMeaningfulTranscript`. Onaylı ama yalnız etiket/boş metinli bölüm artık
  “metinsiz” sayılır (25 sayısıyla tek kural).
- Hazırlık satırı `blankText` etiketi ve açıklaması netleştirildi; “git ›”
  süzgeci (`blank`) aynı bölümleri seçer.
- `limitsMeasuredLines` sessizlik/metinsiz cümlesi yeniden yazıldı; 17/25
  ilişkisi ve “kararı gözden geçirilmelidir” eylemi açıkça yazılır.
- Birim testleri: yeni “onaylı `[anlaşılmıyor]` metinsiz” ve “hazırlıkta
  görünür” kontrolleri eklendi; sınırlılık cümlesi testi yeni metne göre
  güncellendi. `docs/METIN_ENVANTERI.md` yenilendi.

## v2.969 — 17/25 ayrımı ve ses tutarlılığı notu

### KULLANICI NE GÖRECEK
- **“17 bölümde konuşma duyulmuş, ancak söylenenler anlaşılamamıştır”** ile
  **“25 bölümde anlaşılabilir bir konuşma tespit edilememiştir”** ayrımı
  netleştirildi.
- 25 bölümün 17’si “sözleri anlaşılamayan” bölümlerle aynıdır; 8’inde konuşma
  duyulmamış veya anlamlı bir metin oluşmamıştır. Bu ilişki raporda açıkça
  yazılır.
- **Ses tutarlılığı ölçümü** artık varsayılan olarak sınırlılık listesine
  girmez. Otomatik perde ölçümü, bilirkişinin dinleyerek yaptığı konuşmacı
  etiketlemesinin yerine geçmez.
- İstenirse **Sınırlılıklar → Bölüm ayarları → “Ses tutarlılığı ölçüm notu”**
  açılarak teknik not eklenir: “Otomatik perde ölçümü … atanan konuşmacı
  profilinden sapma göstermiştir; bu ölçüm kimlik tespiti değildir.”
- **“1 saat 46 dakika 36 saniye'dir” → “36 saniyedir”** yazımı düzeltildi.

### SINIR
- Ses tutarlılığı ölçümü bir **uyarıdır**, kimlik tespiti değildir. Bilirkişi
  etiketlemesi esastır.
- Ölçüm notu kapalıyken 567 gibi sayılar ana raporun sınırlılık listesinde
  görünmez; Denetim sayfasında uzman uyarısı olarak kalır.

## v2.968 — Sınırlılık taslağı artık sayıları tekrarlamıyor

### KULLANICI NE GÖRECEK
- **“Ayrıntılı taslak”** ve **“Kısa taslak”**, Sınırlılık açıklaması alanına artık
  ölçülen sayıları kopyalamaz. Taslak, sınırlılık türlerini sade dille anar ve
  sayısal döküm için “Ölçülen sınırlılıklar” listesine atıf yapar.
- Sınırlılık alanında **ipucu** var: “Ölçülen sınırlılıklar aşağıda otomatik
  basılır; buraya aynı sayıları yazmayın.”
- Sarı “Sınırlılık açıklaması, ölçülen sınırlılık sayılarını içeriyor” uyarısı
  yalnız gerçek tekrar varsa çıkar. Eski metin silinmez; “Varsayılana dön” ile
  temizlenir.
- **Türkçe ek düzeltmesi:** “36'i” yerine “36 tanesi”, “720'i” yerine “720
  tanesi” gibi doğal ifadeler kullanılır.

### SINIR
- Ölçülen maddeler yalnız “Ölçülen sınırlılıklar” altında basılır; açıklama
  alanı isteğe bağlı yorum içindir.
- Eski dosyalardaki metin kendiliğinden değişmez; uyarı görünür, karar
  bilirkişinindir.

## v2.967 — Soru yok metni bilirkişi tarafından düzenlenebilir

### KULLANICI NE GÖRECEK
- **Sorular** bölümünde **“Soru yoksa yazılacak metin”** alanı var. Dosyada
  soru yoksa rapora bu metin yazılır.
- Varsayılan metin artık **“Mahkemece tarafıma soru yöneltilmemiştir.”**
  biçiminde. “bilirkişiye” yerine **“tarafıma”** kullanılır; merci türüne göre
  “Cumhuriyet Başsavcılığınca”, “İcra Müdürlüğünce”, “Kurumca” olur.
- Konu/kapsam girildiyse ikinci cümle eklenir: “İnceleme, görevlendirme
  yazısında belirtilen konu ve kapsam esas alınarak yapılmıştır.”
- Bilirkişi bu metni kendi gerekçesine göre **düzenleyebilir**. Alan boş
  bırakılırsa varsayılan metin yazılır; doldurulursa dosyaya kaydedilir.
- HTML/PDF, DOCX ve UDF aynı metni üretir.

### SINIR
- Özel metin dosyaya yazılır; “Varsayılana dön” ile boşaltılınca varsayılan
  metin geri gelir.
- Metin hukuki değerlendirme üretmez; yalnız “soru yöneltilmedi” beyanını
  bilirkişinin kendi diliyle yazmasını sağlar.

## v2.966 — Denetim raporu düzeltmeleri ve “Git” düğmesi

### KULLANICI NE GÖRECEK
- Denetim raporundaki **özet artık bulgu listesiyle aynı**: engelleyen / uzman /
  öneri sayıları `findings` listesinden hesaplanır. Önceki sürümde özet 4/4,
  liste 5/13 gibi çelişebiliyordu.
- **Saat/dakika parçaları ortak sayı sanılmaz.** `09:54` gibi sürelerdeki `09`
  ve `54`, “sınırlılık/sonuç tekrarı” uyarısına girmez.
- Denetim raporuna **“Metinsiz final bölüm”** toplamı eklendi; 20 anlaşılmadı /
  24 metinsiz / 15 kesişim gibi ayrım görünür.
- **Zorunlu parça/sütun kapalıysa ayrı bulgu** çıkar: künyede merci, imza
  satırı, konuşmacı sütunları + Konuşmacılar arşivi, fizikî materyal varken
  köken/teslim arşivi, gösterim işareti varken anahtar arşivi.
- Her bulgunun yanında **“Git”** düğmesi: ilgili dosya/inceleme/rapor alanına
  götürür. Düzeltme yeri aranmaz.
- Denetim sayfası salt okunur kalır; veri ve rapor metni değişmez.

### SINIR
- “Git” düğmesi yalnız ilgili yere götürür; ayarı kendiliğinden değiştirmez.
- Özet ve bulgular aynı kaynaktan gelse de denetim, hukuki değerlendirme değildir.

## v2.965 — Denetim ve tanı raporu

### KULLANICI NE GÖRECEK
- Sol menüde **Denetim** sayfası. Açık dosyanın verisinden otomatik tanı
  raporu üretir; ayrı “Oluştur” adımı yoktur.
- **Kişisel veri içermez:** mahkeme, dosya no, kişi adı, dosya adı, deşifre
  metni, soru metni, sonuç ve sınırlılık metni rapora girmez. Yalnız sayılar,
  kodlar ve ayar adları vardır.
- **Bulgular** engelleyen / uzman / öneri olarak gruplanır; veri özeti, kontrol
  durumu ve rapor yapısı ayrı tablolarda gösterilir.
- **Panoya kopyala**, **Markdown indir**, **JSON indir**, **Yenile**.
  Kullanıcı `.akis` dosyasını paylaşmadan denetim raporunu geliştiriciye
  gönderebilir.
- Salt okunur: dosya verisini, rapor metnini veya ayarları değiştirmez.

### SINIR
- Tanı, uygulamanın kendi denetim listelerini ve sayımlarını kullanır; hukuki
  değerlendirme değildir.
- Rapor kişisel veri içermediği için mahkemeye delil olarak sunulmaz; geliştirme
  ve hata ayıklama içindir.

## v2.964 — Sınırlılık ve sonuç tekrarı azaltıldı

### KULLANICI NE GÖRECEK
- **Sınırlılık açıklaması** ile **Ölçülen sınırlılıklar** aynı sayıları
  içeriyorsa rapor düzenleyicisinde görünür uyarı çıkar. Metin kendiliğinden
  silinmez; tekrarı kaldırma kararı bilirkişinindir.
- **Gerekçeli sonuç** artık anlaşılmadı, belirsiz okuma, kırpılma, sessizlik,
  ses farklılığı, kapsam, eşzamanlı konuşma gibi ölçümleri **sayıyla
  tekrarlamaz**. Sonuç, bu türlerin bulunduğunu söyler ve ayrıntı için
  “Anlaşılabilirlik ve Teknik Sınırlılıklar” bölümüne atıf yapar.
- **533 / 756 ilişkisi açıklanır:** zaman çakışması artık **benzersiz bölüm**
  sayısıdır; eşzamanlı gözlem işaretiyle kesişimi ve yalnız kalan bölüm sayısı
  yazılır. Aynı bölüm birden çok zaman sorununda geçse de bir kez sayılır.
- **20 / 24 ilişkisi açıklanır:** anlaşılmadı bölümleri ile anlaşılabilir
  konuşma tespit edilemeyen bölümlerin kesişimi veya alt küme durumu yazılır.
- **Kapsam yüzdesi** “toplam süre üzerinden” ifadesiyle verilir; 800 aralık ve
  09:54 toplamıyla birlikte okunur.
- **“Bölümlerin tamamı dinlendi”** yerine **“Deşifreye alınan bölümlerin
  tamamı dinlendi”** yazılır; sesin her saniyesinin deşifre edildiği izlenimi
  verilmez.
- **Deneysel raporda** sınırlılık ve sonuç metinleri aynı ölçüm sayılarını
  içeriyorsa kontrol kutusunda uyarı görünür.
- **Yeni salt okunur denetim aracı:** `node tools/sinirlilik-denetimi.mjs
  "dosya.akis"`; sayımları, kesişimleri, kapsamı ve metin tekrarını gösterir.
  Dosyayı değiştirmez, ağa çıkmaz.

### SINIR
- Uyarılar metni otomatik değiştirmez; bilirkişi karar verir.
- Ana raporun HTML/DOCX/UDF çıktıları aynı metni üretmeye devam eder.
- Ölçüm yoksa satır yoktur; uydurma değer yazılmaz.

## v2.963 — Atölye: Temel Bilirkişi Raporu (Deneysel)

### KULLANICI NE GÖRECEK
- **Atölye iki modlu:** “Temel Bilirkişi Raporu (Deneysel)” (varsayılan) ve
  “Özet atölyesi”. Özet atölyesinin verisi, taslağı ve davranışı değişmedi.
- **Rapor otomatik hazırlanır:** Açık dosyanın verisinden, ayar sormadan,
  bölüm seçtirmeden ve “Oluştur” düğmesi olmadan gelir.
- **Asgari unsur odaklı:** Künye (merci, dosya no, taraflar, görevlendirme
  tarihi/süresi, inceleme konusu), maddi unsurlar ve ses kayıtları, yöntem ve
  bilimsel/teknik dayanak, sorular-cevaplar, kayıt bazında deşifre, gerekçeli
  sonuç, rapor tarihi ve imza.
- **Eksik uydurulmaz:** Dosyada boş olan zorunlu alanlar **EKSİK** rozetiyle
  ve üstteki “Bilirkişi kontrolü gereken eksikler” kutusunda gösterilir.
- **Deşifre korunur:** Metin, konuşmacı ve zaman damgaları aynen yazılır;
  hukuki nitelendirme yapılmaz.
- **Yazdır / PDF:** Ayrı A4 yazdırma penceresi açılır. Ana raporun bölüm,
  parça, sütun ve arşiv ayarları bu ekranı etkilemez; dosya verisi değişmez.
- **Deneysel:** Ana rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez.

### SINIR
- Rapor, yalnız dosyadaki mevcut veriyi kullanır; boş alanı tamamlamaz.
- Resmî 56.12 şablonu doğrulanmadan “zorunlu şablon” iddiası yoktur; ekran
  Yönetmelikteki asgari unsurları esas alır.
- Ana raporun üç çıktısı ve mevcut davranışı değişmedi.

## v2.962 — Sınırlılıklar bölümü yeniden düzenlendi

### KULLANICI NE GÖRECEK
- **Giriş kısaldı:** “Sınırlılık, kaydın kendisinden veya inceleme
  koşullarından doğan ve sonucu etkileyebilecek durumdur. Aşağıda yalnız bu
  incelemede karşılaşılan sınırlılıklar yer alır…”
- **Sıra düzeldi:** önce **Ölçülen sınırlılıklar** (somut, madde madde),
  sonra **Sınırlılık açıklaması** (uzmanın kendi metni).
- **“Aşağıda yazılmıştır” gibi program kalıbı kaldırıldı.** Sınırlılık yoksa
  tek dürüst cümle yazılır: “İnceleme sırasında kayda geçirilmiş bir sınırlılık
  yoktur.”
- **“Raporun kullanımı ve ek rapor”** yerine kısa **“Ek rapor ve itiraz”**:
  “İlgili merci veya taraf daha ayrıntılı teknik açıklama ya da ek rapor talep
  edebilir. Bir tespite itiraz edilecekse, itirazın hangi tespite ve hangi
  gerekçeye yönelik olduğu belirtilmelidir.”
- **Yüzde eki hatası düzeldi:** “%50’i” → **“Sesin %50 kadarı bölümlenmiştir.”**
  (her sayıda doğru).
- Kısa sınırlılık taslağı cümle oldu: “İnceleme sırasında şu durumlar sonucu
  etkileyebilir: …”.

### TEKNİK
- `REPORT_SECTION_PARTS.limits` sırası: intro → measured → text → scopeNote →
  procedureNote; “Sınırlılık metni” → “Sınırlılık açıklaması”, “Raporun
  kullanımı ve ek rapor” → “Ek rapor ve itiraz”.
- `defaultLimitations` boş: yer tutucu cümle rapora girmiyor; `limitsParagraphs`
  ölçüm varsa boş, yoksa `noLimitations` döndürür.
- Hazırlık uyarısı yalnız hiç içerik yoksa ve **bilgi** düzeyinde.
- `%${pct}'i` kalıpları “%N kadarı” biçimine çevrildi (Türkçe ek uyumu).

## v2.961 — Sınırlılıklar bölümü gösterim şeklini izler

### KULLANICI NE GÖRECEK
- “Anlaşılabilirlik ve teknik sınırlılıklar” bölümü artık **Bölüm ayarları →
  gösterim şekli**ni izliyor.
- **Birleşik** gösterimde parça başlıkları **kalın**: “**Sınırlılık metni:**”,
  “**Ölçülen sınırlılıklar:**”, “**Raporun kullanımı ve ek rapor:**”.
- **Alt başlıklı** gösterimde parça başlıkları alt başlık olur; aynı sözcük
  cümlede ikinci kez yazılmaz.
- Parçalar tek tek açılıp kapatılır; kapatılan parça **çizilmez**.
- Giriş paragrafı sade kalır (etiket basılmaz); ölçülen sınırlılıklar madde
  listesi olarak yazılır.
- HTML/PDF, DOCX ve UDF aynı metni üretir.

### TEKNİK
- `limitsRenderGroups(c)`: parça + aç/kapat + gösterim şekli + alt başlık no +
  paragraflar/madde listesi tek modelde.
- Üç çıktı bu modeli kullanır; `limitsMeasuredPrefix` sabiti korunur.
- Test: birleşik kalın etiket (H), alt başlıklı h4, sözcük tekrarı yok,
  measured/procedureNote kapatma, üç çıktı eşitliği.

## v2.960 — Kayıt konuşmacı tablosuna ROL · DAYANAK · NOT

### KULLANICI NE GÖRECEK
- **“Konuşmacılar (bu kayıt)”** tablosunda yeni sütunlar:
  **ROL · DAYANAK · NOT**.
  - **ROL**: dosya türüne göre yazılır (Tanık, Davacı/Davalı, Şüpheli…).
  - **DAYANAK**: etiketin neye dayandığı (uzman değerlendirmesi, konuşmada
    beyan, üçüncü kişinin hitabı, ses benzerliği ölçümü, dosya bilgisi).
  - **NOT**: konuşmacı kartındaki serbest not.
- Boş alan **“—”** olur; uydurma yok. Sütunlar **Rapor alanları**ndan kapatılır;
  not sütunu uzun geliyorsa kapatabilirsiniz.
- Üç çıktı (HTML/PDF, DOCX, UDF) aynı tabloyu üretir.

### TEKNİK
- `materialSpeakers` sütun kümesi: `role`, `basis`, `notes` eklendi
  (code,label,personCode,personLabel,role,basis,chapters,duration,span,notes).
- `materialSpeakerRows`: rol `speakerRoleText` (unspecified → “—”),
  dayanak `SPEAKER_BASIS_LABEL` (none → “—”), not `sp.notes`.
- Span sütunu ağırlığı 26’ya çıkarıldı (yeni sütunlarla daralmasın).
- Test: başlık/anahtar listesi, hücre değerleri, üç çıktıda ROL/DAYANAK/NOT.

## v2.959 — Süre hücresi ve çizelge açıklaması

### KULLANICI NE GÖRECEK
- Konuşmacı süresi **1 saniyenin altındaysa “00:00” görünmez**; ondalık saniye
  yazılır: **“0,4 sn”**. 1 saniye ve üstü yine **dk:sn** (00:05).
- **Konuşmacı zaman çizelgesi açıklaması** yalnız **açık** etiketleri anar:
  - Konuşmacı kodu açık → “(S1, S2… · kişi kodu A/B/C)”
  - Kod kapalı, ad açık → “(adlarıyla · kişi kodu A/B/C)”
  - Yalnız kişi kodu açık → “(kişi kodu A/B/C)”
  - Hiçbiri açık değil → parantez yok.
- Elle yazılmış özel açıklama varsa **dokunulmaz**.

### TEKNİK
- `fmtDurationCell(sec)`: 0 → “—”, <1 sn → “0,4 sn”, ≥1 sn → `fmtShort` (dk:sn).
- `speakerDurationRows` iki dalda da bu biçimi kullanır.
- `reportTimelineNote(c, kind)`: `reportGraphLabels` durumuna göre parantez
  kurulur; özel `report.timelineNote` önceliklidir.
- `speakerFootnote`: 1 sn altı kuralı yazılı.
- Test: süre biçimleri (0,4 / 5 / 65 / 0) + açıklama dört durumu.

## v2.958 — Yöntem bölümü: kalın etiket ve alt başlıklı gösterim

### KULLANICI NE GÖRECEK
- “İnceleme yöntemi, bilimsel ve teknik dayanaklar” bölümü artık **Bölüm
  ayarları → gösterim şekli**ni izliyor.
- **Birleşik** gösterimde her paragrafın başlığı **kalın**: “**İnceleme
  yöntemi:**”, “**İnceleme süreci:**”, “**Bilimsel dayanak:**”,
  “**Teknik dayanak:**”…
- **Alt başlıklı** gösterimde parça başlıkları alt başlık olur (2.1, 2.2…);
  aynı sözcük cümlede ikinci kez yazılmaz.
- **Parçalar tek tek açılıp kapatılır**: bilimsel dayanak kapatılınca çizilmez,
  teknik dayanak açık kalır.
- HTML/PDF, DOCX ve UDF aynı metni üretir.

### TEKNİK
- `methodRenderGroups(c)`: parça tanımı + aç/kapat + gösterim şekli + alt başlık
  numarası + paragraf lead'i tek modelde toplanır.
- `methodLeadSplit`: paragrafın “Başlık:” önekini ayırır (kalın run / `<b>`).
- Üç çıktı bu modeli kullanır; `methodPartsOrdered` eski çağrılar için korunur.
- Test: birleşik kalın etiket (HTML/DOCX), alt başlıklı h4, sözcük tekrarı yok,
  parça kapatma.

## v2.957 — Bulgular: kayıt satırı ve giriş sadeleşti

### KULLANICI NE GÖRECEK
- Bulgularda kayıt başlık satırı kısaldı:
  “**Süre: 00:00:20 · Biçim: WAV · Bölüm: 2**”.
- Süre birimi ipucu (“sa:dk:sn”) tablo başlığında olduğu için satırda
  **yinelenmiyor**; “Deşifre bölümü” yerine **“Bölüm”** yazıyor.
- Bölüm girişindeki kendini anlatan cümle (“Bu açıklama her kayıtta
  yinelenmez”) kaldırıldı; metin daha kısa.
- Deşifre, kanıt tablosu, onay ve üç çıktı eşitliği **değişmedi**.

### TEKNİK
- `segmentCountLabel`: “Bölüm”.
- Kayıt satırı: `Süre: <fmtTime> · Biçim: … · Bölüm: N` (birim ipucu yok).
- `s5Intro`: meta cümle çıkarıldı.
- Test: rapor tutarlılık kayıt satırı birebir güncellendi.

## v2.956 — Maddi unsurlar artık tablo

### KULLANICI NE GÖRECEK
- “Bilirkişiden gözlemlenmesi ve incelenmesi istenen maddi unsurlar” bölümü
  satır satır metin yerine **tablo**: **SIRA · TÜR · MARKA / MODEL · ETİKET ·
  SERİ NO · KAPASİTE · MÜHÜR / AMBALAJ · FİZİKÎ DURUM**.
- Üstünde **“Fizikî dosya: 1 klasör/cilt · durumu: …”** satırı kalır.
- **Kapasite Türkçe biçimde** yazılır: “14688.00 MB” → **“14.688 MB”**.
- Sütunlar **Rapor alanları**ndan açılıp kapatılabilir; İLGİLİ KAYIT/İADE bu
  bölümde gösterilmez (tutanakta vardır).
- HTML/PDF, DOCX ve UDF **aynı tabloyu** üretir.

### TEKNİK
- `physicalItems` sütun kümesi: `code` (ETİKET) ve `capacity` (KAPASİTE)
  eklendi; başlıklar tek kaynak (`physicalItemHeaders` = `REPORT_COLUMN_LABELS`).
- `physicalItemRows` yeni sütun sırasını üretir; tutanak İADE sütununu düşürür.
- `examinedItems` üç çıktıda `reportTableColumns` + `physicalItemRows` ile tablo
  basar; `hideKeys` ile related/returned gizlenir.
- `physicalFileSummaryText(c)`: dosya satırı tek yerden.
- Test: sütun anahtarları, tutanak İADE indeksi, üç çıktıda başlık/değer.

## v2.955 — Cihaz etiketi ayrı ve tek: “Etiket / kod”

### KULLANICI NE GÖRECEK
- Maddi unsurlarda **“Marka / model”** ile **“Etiket / kod”** artık **ayrı
  alanlar**. Kod kısa olur: **USB-01**, **USB-02**. Aynı marka iki cihazı marka
  yazarak ayırt etmek zorunda kalmazsınız.
- Bu kod raporda kalemin yanında yazar (“SanDisk Cruzer · **etiket USB-01**”).
- **Kayıt kökeni → Ortam etiketi** aynı kodu kullanmalıdır; alan, dosyadaki
  kodları **öneri** olarak listeler.
- Kod boş bırakılırsa rapor eskisi gibi yazılır; mevcut dosyalar bozulmaz.
- Etiket eşleşmezse Rapor → Kontrol “Ortam etiketi eşleşmiyor” der (engellemez).

### TEKNİK
- Şema: `normalizePhysicalItem` → `code` alanı (kısa etiket/kod).
- Fizikî kalem formu: “Marka / model” + “Etiket / kod” (ayrı).
- Rapor: maddi unsurlar satırına `etiket <kod>`; fizikî kalem tablosunda
  “MARKA / ETİKET” hücresi `marka · etiket KOD`.
- `originLabelOptions()` kodları önce önerir; `originLabel` denetimi kodu da
  eşleşme havuzuna katar.

## v2.954 — Etiket eşleşmesi uyarısı gerçekten yakalıyor

### KULLANICI NE GÖRECEK
- Kökende yazılan ortam etiketi (ör. **FLASH-02**) maddi unsurlardaki kalem/cihaz
  etiketleriyle (ör. **USB-02**) eşleşmiyorsa **Rapor → Kontrol** artık
  **“Ortam etiketi eşleşmiyor”** uyarısı verir. Kalemle kayıt arasında bağ
  kurulmamış olsa da çalışır (v2.953’teki dar denetim bunu kaçırıyordu).
- “Ortam etiketi / seri no” alanı, dosyadaki **kalem ve cihaz etiketlerini
  öneri olarak listeler**; aynı etiketi seçmek için yeniden yazmanız gerekmez.
- Uyarı **engellemez**, **veriyi değiştirmez**; etiketi siz tek yaparsınız.

### TEKNİK
- `reportReadiness` → `originLabel`: köken `mediumLabel`, **tüm** fizikî kalem
  etiketleri + cihaz etiket/model/seri havuzunda aranır (Türkçe küçük/büyük harf
  duyarsız, alt dize eşleşmesi). Havuzda yoksa uyarı; bağlı kalem varsa ayrıca
  gösterilir.
- `originLabelOptions()`: köken panelinde `datalist` önerisi (kalem etiketleri +
  cihaz etiket/model).
- Test: birim (bağlı, bağsız, alt dize eşleşmesi).

## v2.953 — Köken bilgisi kime ait + etiket tutarsızlığı uyarısı

### KULLANICI NE GÖRECEK
- “Kayıt kökeni” girişi artık **bilirkişi beyanı** demiyor: bu bilgiler
  **dosyadaki teslim tutanağına, dizi pusulasına ve edinim kayıtlarına** dayanır;
  tarafımca ayrıca doğrulanmamıştır.
- Tablodaki **“(beyan)”** sütunları **dosyada bildirilen** bilgiyi gösterir;
  bilirkişinin beyanı değildir. Bu, giriş metninde açıkça yazılır.
- Aynı cihaz iki yerde farklı etiketle yazılmışsa (ör. kökende **FLASH-02**,
  maddi unsurlarda **USB-02**) **Rapor → Kontrol**’de “Ortam etiketi iki yerde
  farklı” uyarısı çıkar; hangi kayıt olduğunu söyler ve bölüme götürür.
- Uyarı **engellemez** ve **veriyi değiştirmez**; etiketi siz tek yaparsınız.

### TEKNİK
- `originIntro`: “tarafımca yapılan beyana” ifadesi kaldırıldı; kaynak dosya
  tutanağı/edinim kaydı olarak yazıldı. Üçüncü kişi (“bilirkişi tarafından”)
  kullanılmaz; rapor birinci kişi ağzını korur.
- `reportReadiness`: `originLabel` maddesi — köken `mediumLabel` ile bağlı
  fizikî kalem `label` karşılaştırılır (Türkçe küçük/büyük harf duyarsız).
- Test: birim (uyarı var/yok, atıf metni) + rapor tutarlılık (üç çıktıda aynı
  giriş metni).

## v2.952 — Köken tablosu aynı bilgiyi tekrarlamaz

### KULLANICI NE GÖRECEK
- “Kayıt kökeni ve teslim bilgileri” tablosunda **bütün kayıtlarda aynı olan
  sütunlar her satırda yinelenmez**. Ortak bilgi (teslim eden, teslim yeri,
  teslim tarihi, cihaz…) tablonun üstünde **tek satırda** yazar:
  “Bütün kayıtlarda ortak bilgi: TESLİM EDEN: K2 · TESLİM YERİ: …”.
- Tabloda **yalnız kayıttan kayda değişen sütunlar** ve her zaman **KAYIT**
  sütunu kalır. 7 kayıt aynı yerden geldiyse tablo 7 kez aynı satırı basmaz.
- Hangi kaydın hangi ortamdan/tarihten geldiği korunur; **veri değişmez**.
- Tek kayıt varsa sadeleştirme yapılmaz; tablo aynen kalır.
- HTML/PDF, DOCX ve UDF aynı satırı ve aynı tabloyu üretir.

### TEKNİK
- `originTableCondensed(t)`: sütun sütun “bütün satırlarda aynı mı?” ölçer;
  sabit sütunları `originCommonPrefix` satırına taşır, değişkenleri tabloda
  bırakır. Genişlikler sütunlarla birlikte süzülür; sütun sırası/görünürlüğü
  (`reportTableColumns`) önce uygulanır.
- Üç çıktıda aynı model kullanılır (HTML/DOCX/UDF).
- Test: birim (ortak sütun, değişen sütun, tek kayıt, tümü farklı) + rapor
  tutarlılık (üç çıktıda aynı ortak satır, değer tekrarı yok).

## v2.951 — Tek terim: “eşzamanlı konuşma”

### KULLANICI NE GÖRECEK
- Rapor ve ekran **tek terim** kullanıyor: **“eşzamanlı konuşma”**.
  Yöntem metni, sınırlılıklar, bulgular girişi, terim tablosu, süzgeç çipi,
  bölüm rozeti ve **O** kısayolu aynı sözcüğü söyler.
- Bulgularda “eşzamanlı”, yöntemde “üst üste” demesi bitti; etiketlerken hangi
  terimi kullanacağınız konusunda tereddüt kalmaz.
- Anlam değişmedi: eşzamanlı konuşma **sorun değil**, kimin ne zaman
  konuştuğunu gösteren bulgu olarak yazılır; bilinçli çakışma raporu kilitlemez.
- Eski dosyalar bozulmaz: “üst üste konuşma” yalnız eski metinlerin
  tanınmasında (göç) kalır.

### TEKNİK
- `DEFAULT_METHOD` / `DETAILED_METHOD`: “Konuşmacılar ve eşzamanlı konuşma”,
  “eşzamanlı bölümler”.
- `s5Intro` (bulgular girişi), ölçülen/kısa sınırlılık cümleleri, terim tablosu
  (`Eşzamanlı konuşma`), süzgeç/rozet/toast metinleri aynı terime çekildi.
- `PREV_DEFAULT_METHOD*`/`LEGACY_DEFAULT_METHOD` **değişmedi**: birebir
  karşılaştırmayla göç işareti olarak kullanılıyor.
- Test: yöntem metninde “üst üste konuşma” **yok**, “eşzamanlı konuşma” var;
  sınırlılık satırı eşzamanlı; üç çıktı eşitliği korunuyor.

## v2.950 — Yöntem metni dengeli gelir

### KULLANICI NE GÖRECEK
- **Varsayılan artık dengeli.** “İnceleme yöntemi” alanı boşsa rapora aynı
  **yedi başlık** (yöntem · süreç · bölümlendirme · konuşmacılar · kontrol ve
  teslim · bilimsel dayanak · teknik dayanak) **kısa paragraflarla** yazılır.
- **Uzun anlatım kaybolmadı:** “**Ayrıntılı taslak**” düğmesi eski uzun metni,
  “**Kısa taslak**” tek paragrafı verir. Böylece üç ayrı seviye oluştu:
  Kısa · Dengeli (varsayılan) · Ayrıntılı.
- Varsayılan ile ayrıntılı artık **aynı görünmez**; ayrıntılı metin belirgin
  biçimde uzundur.
- Mevcut dosyalarınızda **yazılı metin varsa değişmez**. “Varsayılana dön”
  dengeli metni geri getirir.
- **Dosya boyutları Türkçe ondalıkla** yazılır: “104.06 MB” → **“104,06 MB”**,
  “1.0 KB” → “1,0 KB”. Değer değişmez; yalnız yazım düzelir.

### TEKNİK
- `DETAILED_METHOD`: eski yedi paragraflık uzun metin (ayrıntılı taslak).
- `DEFAULT_METHOD`: aynı yedi başlıklı **dengeli** metin (varsayılan).
- `methodParagraphsFrom(template, c, shortProcess)`: ortak iskelet; veriye
  dayalı ölçek paragrafı, inceleme süreci, bilinçli üst üste konuşma notu ve
  mükerrer paragrafı aynı biçimde ekler. Dengeli metinde süreç paragrafı kısa
  (`methodProcessShortParagraph`).
- `methodDraftText` (Ayrıntılı) uzun metni, `methodDefaultParagraphs` dengeli
  metni üretir; `methodParagraphParts` varsayılanı dengeli okur.
- `fmtSize` ondalık ayırıcıyı virgüle çevirir (B/KB/MB); rapor, envanter ve
  yöntem metni aynı biçimi kullanır.
- Test: birim (yedi paragraf, uzunluk farkı, ölçüm sınırı cümlesi, Türkçe
  ondalık) + rapor tutarlılık (üç çıktıda aynı dengeli paragraflar).

## v2.949 — Maddi unsurlar: sade giriş, okunur kapasite

### KULLANICI NE GÖRECEK
- **Giriş cümlesi kısaldı:** bölüm başlığını tekrar eden uzun cümle yerine
  “Aşağıda teslim alınan fizikî materyaller yer alır.”
- Her kalemde **“seri no”** ve **“kapasite”** etiketi yazar:
  “… · seri no 04017c… · kapasite 14.688 MB · zarf içinde dosyaya zımbalı”.
- **Kapasite Türkçe sayı biçiminde:** “14688.00 MB” → **“14.688 MB”**,
  “1.54 GB” → **“1,54 GB”**. Değer değişmez, yalnız yazımı okunur olur.
- Fizikî dosya satırı “**durumu:**” der (önce “durum:”).
- HTML/PDF, DOCX ve UDF aynı metni üretir.

### TEKNİK
- `capacityText(v)`: `B/KB/MB/GB/TB` biçimli değeri Türkçe binlik/ondalık
  ayırıcıyla yazar; tanınmayan serbest metni **aynen** bırakır (uydurma yok).
  Tarayıcı yereline bağlı değildir (`trCount` + elle ondalık).
- `REPORT_TEXT.defaultInventoryIntro` sadeleşti; maddi unsurlar satırlarında
  “seri no”, “kapasite”, “durumu” etiketleri.
- Test: birim (kapasite biçimleri, etiketler, dosya durumu) + rapor tutarlılık
  (üç çıktıda aynı seri/kapasite metni).

## v2.948 — Soru sorulmadıysa incelemenin dayanağı da yazılır

### KULLANICI NE GÖRECEK
- Mahkeme soru yöneltmediyse rapor **iki cümle** yazar:
  “Mahkemece bilirkişiye soru yöneltilmemiştir. **İnceleme, görevlendirme
  yazısında belirtilen konu ve kapsam esas alınarak yapılmıştır.**”
- İkinci cümle **yalnız konu veya kapsam gerçekten girildiyse** yazılır;
  girilmediyse uydurma cümle basılmaz.
- Kurum dosyalarında “**talep yazısında** belirtilen…” denir; savcılık/icra
  dosyalarında ilk cümle kendi merciini söyler (“Cumhuriyet Başsavcılığınca…”).
- Bölüm varsayılan olarak **açıktır**; soru sorulmasa da açık bırakmak doğrudur:
  beyan raporda yer alır, sonradan “sorularımız cevaplanmadı” iddiasına karşı
  durur. Soru listesi sonradan eklenirse bölüm onları listeler; cevapsız soru
  varsa rapor çıktısı kilitlenir.
- Üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- `questionsFallbackText(c)`: merci türüne göre ilk cümle (v2.439) korunur;
  konu/kapsam varsa ikinci cümle eklenir. Kapsam dayanağı türden gelir
  (`scopeBasis`: “görevlendirme yazısında” / kurumda “talep yazısında”).
- Test: birim (kapsam var/yok, kurum, savcılık) + rapor tutarlılık (üç çıktıda
  aynı iki cümle).

## v2.947 — Görevlendirme bölümü tek biçimde yazılır

### KULLANICI NE GÖRECEK
- Görevlendirme bölümündeki **dört satırın etiketi artık aynı biçimde (kalın)**.
  Önce “Teknik inceleme konusu”, “Kapsam ve sınırlar”, “Kapsam değerlendirmesi”
  kalın; ilk satırdaki “Görevlendirme:” normal yazıyordu.
- **Metin değişmedi:** “Görevlendirme: 07.12.2026 tarihli yazı ile yapılmıştır.”
- Kurum dosyalarında etiket türden gelir: **“Talep:”**. Alt başlıklı gösterimde
  sözcük iki kez geçmez.
- HTML/PDF, DOCX ve UDF aynı metni üretir.

### TEKNİK
- `assignmentLeadText` yalnız çekirdek cümleyi üretir; terim cümleye gömülmez.
- `assignmentSectionParts` parça etiketini türden gelen terimle geçersiz kılar
  (mahkeme “Görevlendirme”, kurum “Talep”); `headLabel` de aynı terimi izler.
- Test: birim (etiket, alt başlık, kurum “Talep”), rapor tutarlılık (üç çıktıda
  aynı cümle + HTML’de kalın etiket). `checkShared` artık boşluk duyarsız
  karşılaştırır: HTML metni etiket sınırında satır sonu üretiyor.

## v2.946 — Künye: son teslim tarihi ve tarihli UDF

### KULLANICI NE GÖRECEK
- Künyeye **“Son teslim tarihi”** satırı eklendi (ör. 06.01.2027). Artık merci
  “30 gün verilmiş, 8 gün erken” cümlesini kendi doğrulayabiliyor.
- **“Erken teslim: 8 gün erken”** yerine sade dil: **“Teslim durumu: Süresinden
  8 gün önce”**. Geç teslimde “Süresinden 4 gün sonra”, tam gününde “Süresinde”.
- **“Rapor tarihi” künyede varsayılan açık.** Ölçülen kusur: UYAP’a giden UDF alt
  bilgi (footer) taşımadığı için, tarih künyede kapalıyken **UDF tamamen
  tarihsiz** kalıyordu (content.xml’de tarih 0 kez geçiyordu); HTML ve DOCX
  tarihi alt bilgide yazıyordu. Artık üç çıktı da tarihli.
- İki satırı istemezseniz **Rapor → Bölümler → Künye** ayarlarından kapatılır;
  kapakta da “Son teslim tarihi” parçası vardır (varsayılan kapalı).
- Mevcut dosyalarınız bozulmaz; veri değişmez.

### TEKNİK
- Şema: `identity` parçalarına `dueDate`, kapak parçalarına `dueDate`
  (`defaultOff`); `identity.reportDate` artık varsayılan açık; `earlyDelivery`
  etiketi “Teslim durumu”.
- `caseDueDate(c)` tek kaynak (elle girilen `assignment.dueDate` önce gelir);
  künye ve kapak aynı değeri kullanır.
- Değer biçimi sadeleşti: `Süresinden N gün önce` / `Süresinde` /
  `Süresinden N gün sonra`. Hesap değişmedi (UYAP gönderim tarihi varsa o,
  yoksa rapor tarihi esas).
- Test: birim (varsayılanlar, dört durum, etiket, son teslim değeri) + rapor
  tutarlılık (varsayılan ayarda **UDF’te tarih**, DOCX/UDF/HTML eşitliği).

## v2.945 — Rapor özeti merciin anlayacağı dille yazılır

### KULLANICI NE GÖRECEK
- Raporun başındaki **RAPOR ÖZETİ** artık kısa, düz cümlelerle yazılır; hukukçu
  olmayan bir okuyucu da ne denildiğini anlar.
- **“0 bölüm kontrol bekliyor” gibi ifadeler kalktı.** Sıfır olan sayı hiç
  yazılmaz; yalnız gerçekten var olan durum yazılır.
- **“Bölüm” bir kez açıklanır:** “Bölüm, kaydın bir zaman aralığıdır; bu sayede
  rapordaki her sözün kayıtta hangi anda geçtiği bulunabilir.”
- Her durum **kendi cümlesiyle** anlatılır: onaylı (dinlenip ses kaydıyla
  karşılaştırıldı), anlaşılmadı, belirsiz okuma, yeniden dinlenecek, makine
  çözümlemesi, henüz dinlenmemiş.
- Sayılar **binlik ayırıcıyla** yazılır (2584 → 2.584).
- Özet yine yöntem, sınırlılık ve sonuç metinlerini **tekrar etmez**; yeni iddia
  veya kanaat eklemez. HTML/DOCX/UDF aynı metni üretir.

### ÖRNEK (aynı veri, yeni metin)
- Önce: “Kayıtlarda 2584 bölüm oluşturulmuş; 2547 bölüm onaylı, 0 bölüm kontrol
  bekliyor, 37 bölüm anlaşılmadı/belirsiz.”
- Sonra: “Kayıtlar 2.584 bölüme ayrılmıştır. Bölüm, kaydın bir zaman aralığıdır…”
  · “Bilirkişi 2.584 bölümün 2.547 tanesini dinlemiş, metinlerini ses kaydıyla
  karşılaştırarak onaylamıştır.” · “37 bölümde ses anlaşılamamıştır. Bu bölümler
  raporda “anlaşılmadı” olarak işaretlenmiş, hangi kayıtta ve hangi saatte olduğu
  yazılmıştır.”

### TEKNİK
- `reportSummaryLines` yalnız sayı/durum üretmeye devam eder; yöntem, sınırlılık
  ve sonuç metinlerini okumaz (tasarım testi bu kuralı korur).
- Durum sayımı `segReview` kodlarıyla tek tek yapılır; `inaudible`, `ambiguous`,
  `relisten`, `machine`, `pending` ayrı cümle alır. Önceki metin `machine`
  durumunu “anlaşılmadı/belirsiz” içinde yutuyordu.
- `trCount` binlik ayırıcıyı tarayıcı yereline bağlı kalmadan üretir.
- Birim testleri: sıfır sayı yazılmadığı, her durumun kendi satırı olduğu ve
  binlik ayırıcı ölçülür. Akış testi özet kapısı yeni metne göre güncellendi.

## v2.944 — Kapak dikeyde ortalanabilir

### KULLANICI NE GÖRECEK
- Kapak düzenleyicisinde yeni **“Dikey hiza”** seçeneği var: **Üst / Orta / Alt**.
  Klasik ve künye görünümünün ikisinde de çalışır.
- **Orta** seçilince kapak içeriği ilk A4 sayfasının ortasına, **Alt** seçilince
  altına yerleşir; yatay hiza (sola/ortalı/sağa) bundan bağımsız kalır.
- **Varsayılan “Üst”tür**: seçmezseniz kapak bugünkü gibi görünür; mevcut
  raporlar değişmez.
- Üç çıktı da (HTML/PDF, DOCX, UDF) aynı dikey boşluğu kullanır. Boşluk metin
  değildir; rapor metni, bölümler ve içerik değişmez.

### TEKNİK
- Şema: `COVER_VALIGNS`, `COVER_VALIGN_LABEL`, `normalizeCoverVAlign`; rapor
  varsayılanı `coverVAlign:'top'`; `normalizeReport` alanı taşır.
- `coverVerticalGapPt`: sayfa yüksekliği (yön + marj) ve kapak içerik yüksekliği
  tahmininden üst boşluğu punto olarak hesaplar; üç çıktı aynı değeri kullanır.
- HTML `padding-top`, DOCX `w:spacing before`, UDF `SpaceAbove` ile uygular.
- Birim: 7 yeni kontrol; tutarlılık: Senaryo 118b (üst=boşluk yok, orta/alt
  boşluk ekler, metin değişmez).

## v2.943 — Fizikî iade satırı ne yapılacağını söyler

### KULLANICI NE GÖRECEK
- İki USB’yi **“İade edildi”** işaretlediyseniz ama **“Fizikî dosya iade
  edildi mi?”** alanı “Hayır” kaldıysa teslim satırı artık **“0 materyal iade
  edilmedi”** gibi yanıltıcı yazmaz. Şunu yazar: **“Materyaller iade edildi;
  ‘Fizikî dosya iade edildi mi?’ alanını ‘Evet, iade edildi’ yapın ve iade
  tarihini girin.”**
- O alan “Evet, iade edildi” yapılıp iade tarihi girilince satır **“Tamam”**
  olur; teslim listesindeki **“1 eksik”** kalkar.
- Veri, metin ve rapor çıktıları değişmez.

### TEKNİK
- `deliveryChecklistRows`: `physicalReturnComplete` false ama
  `counts.missing === 0` ise neden ve yapılacak iş yazılır.
- Birim: 3 yeni kontrol (Eksik + neden + Tamam).

## v2.942 — Teslim ekranı: üst yazı tarihi ve Bakanlık listesi

### KULLANICI NE GÖRECEK
- **Üst yazı tarihi** artık **rapor tarihini izler**. Paket ertesi gün açılsa da
  tarih eskimez; rapor tarihi 29.12 ise üst yazı da 29.12 olur. Tarihi **elle
  yazarsanız sabitlenir**; alanı boşaltırsanız yeniden rapor tarihine döner.
- **Bakanlık usul kontrolü** listesinde bir maddeyi işaretlediğinizde liste
  **kapanmaz**; açık kalır ve başlıktaki sayaç (0/7 → 1/7) yerinde güncellenir.
  Yedi maddeyi burada işaretlersiniz.
- Bu liste **kişisel usul kontrolüdür**: rapora, UDF/DOCX’e ve belge paketine
  **girmez**; dosya/paketle taşınır. Belgeleri indirme ekranında değil,
  **Rapor → Kontrol** panelinde işaretlenir.
- Veri, metin ve rapor çıktıları değişmez (üst yazı tarihi hariç).

### TEKNİK
- `letter.dateManual`: elle yazılan tarih sabit; yazılmayan tarih
  `report.date`/`reportDate`/bugünü izler. `letterDateValue()` tek kaynak.
- `renderLetter`: tarih boşsa bir kez yazma yerine rapor tarihine eşitler.
- `#ministryChecklist` change: tam yeniden çizim yerine yalnız sayaç güncellenir
  (`<details>` açık kalır).
- Birim: 6 yeni tarih testi; akış: liste açık kalma + sayaç (587/587).

## v2.941 — Dosya sayfasındaki şablon düğmeleri çalışır

### KULLANICI NE GÖRECEK
- **Dosya → “Bu dosyayı arşivle”** düğmesi yeniden çalışıyor: dosyayı arşive
  alır ve bildirim gösterir. Dosya ve ses kayıtları **silinmez**; Arşiv’den geri
  alınabilir.
- **Dosya → Ekip → “Ekip üyesi ekle”** düğmesi yeniden çalışıyor.
- **Dosya → Görev → “Süreye göre hesapla”** düğmesi son teslim tarihini yeniden
  hesaplıyor.
- Bu düğmeler form şablonundan **sonradan klonlandığı** için doğrudan dinleyici
  klonlamadan önce bağlanıyor ve ölü kalıyordu; artık tek delegasyonla çalışır.
  Veri, metin ve rapor çıktıları değişmez.

### TEKNİK
- `#casePageBody` tıklama delegasyonuna `#archiveCaseBtn`, `#addTeamBtn`,
  `#dueDateAutoBtn` eklendi; ölü doğrudan dinleyiciler kaldırıldı.
- `autoDueDateFromDuration()`: düğme işi tek işleve alındı (delegasyon + yedek).
- Akış testi: gerçek Chromium’da ekip ekleme, süreden son teslim ve arşivleme
  (584/584). Düzeltme geri alınınca üç kontrol de KALIYOR (kanıtlandı).

## v2.940 — Beyanlı sessiz kayıt teslimde “eksik” sayılmaz

### KULLANICI NE GÖRECEK
- Hiç bölümü olmayan bir kayıt (tamamen sessiz veya yalnız gürültü) için
  kapsam panelinde **“Boşlukları dinledim — konuşma yok”** beyanı verildiyse,
  **Belgeler ve Teslim → “Bölümlenmemiş kayıt”** satırı artık **“Eksik”**
  olmaz: **“Tamam”** olur ve “N kayıt dinlendi — konuşma yok beyanı” yazar.
- **Rapor → Kontrol** hazırlığında da bu kayıt için “Bölümlenmemiş kayıt”
  uyarısı çıkmaz. Beyan verilmemişse satır **“Eksik”** kalır; beyan otomatik
  üretilmez.
- “Bölümlenmemiş ses aralığı” satırıyla çelişki kalkar: aynı kayıt için iki
  satır da “Tamam” der. Veri, metin, onay ve rapor çıktıları değişmez.

### TEKNİK
- `materialUnsegmentedOpen`: bölümü olmayan kayıt, geçerli boşluk beyanı
  (`gapReviewState`) varsa açık sayılmaz.
- `deliveryChecklistRows`: “Bölümlenmemiş kayıt” satırı beyanlı kaydı “Tamam”
  gösterir; beyansız kayıt “Eksik” kalır. Kapsam satırı `matDurationSec` kullanır.
- `reportReadiness`: `noSegments` maddesi yalnız beyansız, bölümü olmayan
  kayıtları sayar.
- Birim testleri: beyanlı 0 bölümlü kayıt teslimde ve hazırlıkta tamam;
  beyansız kayıt eksik.

## v2.939 — Dinlenmiş boşluklar “eksik” sayılmaz

### KULLANICI NE GÖRECEK
- Kapsam panelinde **“Boşlukları dinledim — konuşma yok”** beyanı verildiyse
  bölümlenmemiş aralıklar **teslim kontrolünde “Eksik” olmaktan çıkar**:
  satır **“Tamam”** olur ve “N aralık dinlendi — konuşma yok beyanı” yazar.
- **İş yükü** bu aralıkları kalan iş saymaz. “Bölümlenmemiş 9 dk 55 sn dinleme”
  satırı kalan iş olarak görünmez; **“dinlenmiş aralık”** bilgi satırı olur ve
  süre tahminine iş olarak eklenmez.
- **“N bölüm Anlaşılmadı”** notu artık **uyarı sayılmaz**; “bilgi” olarak
  gösterilir. Bu bölümlerde metin yazılmaması doğrudur; rapor onları
  “anlaşılmadı” olarak yazar.
- Kapsam yüzdesi (%91) değişmez; kapsam gerçekten %100 değildir. Değişen,
  **kalan iş** ve **uyarı dili**dir.
- Veri, metin, onay ve rapor çıktıları değişmez.

### TEKNİK
- `materialRemaining`: `gapReviewState` geçerliyse `gapSec/gapCount=0`,
  `gapSecAll/gapCountAll` korunur (`gapDeclared`).
- `remainingWork`: `gapDeclaredSec/Count` ayrı toplanır.
- `caseWorkload`: `coverageGapsDeclared`, `coverageGapSecDeclared`.
- Teslim satırı ve iş yükü çipleri beyanı “dinlenmiş” olarak gösterir.
- `reportWarning`: `infos` dizisi; “Anlaşılmadı” notu uyarı sayısına girmez.
- Birim testleri: beyanlı boşluk kalan iş değil; teslimde “Tamam” (birim yeşil).

## v2.938 — Teslim listesi: rapor içeriği özeti + teslim paketi

### KULLANICI NE GÖRECEK
- **Belgeler ve Teslim → Teslim kontrolü iki katmana ayrıldı:**
  - **Rapor içeriği özeti** — künye, kayıt/bölüm, kontrol, konuşmacı, kapsam
    maddeleri. **Varsayılan kapalıdır**; başlıkta madde ve eksik sayısı yazar.
    Ayrıntı ve tek tek düzeltme **Rapor → Kontrol**’dedir.
  - **Teslim paketi** — SHA-256 doğrulaması, teslim/rapor tarihi, fizikî iade,
    UYAP alındısı, imzalı UDF, belge ZIP’i.
- Teslim listesinin başında **“Bu liste teslim paketini denetler; rapor içeriği
  ayrıdır”** açıklaması ve **Rapor → Kontrol** düğmesi vardır.
- Rapor kontrolünde **Belgeler ve Teslim** düğmesi vardır; iki taraf birbirine
  bağlanır.
- Kontroller **kaldırılmadı**; yalnız gruplandı. Sayılar ve çıktılar değişmez.

### TEKNİK
- `refreshDeliveryChecklist`: `CONTENT_LABELS` ile içerik/paket ayrımı;
  içerik `<details>` kapalı, paket tablosu açık.
- `#deliveryChecklist` için `data-delivery-check` delegasyonu.
- Rapor kontrolüne `data-open-delivery-from-readiness`.
- Akış testi: teslim listesinde kapsam notu, kapalı içerik özeti ve paket
  başlığı (581/581).

## v2.937 — Dosya kontrolü ile kayıt işleri ayrıldı

### KULLANICI NE GÖRECEK
- **“Sıradaki iş” artık yalnız açık kaydın işlerini listeler.** Pencere başlığı
  **“Bu kaydın işleri”**, üst etiket **“Sıradaki iş · yalnız bu kayıt”**dır.
- **Dosya geneli rapor engelleri her kayıtta tekrarlanmaz.** Durum çubuğunda ayrı
  **“Dosya kontrolü: N”** çipi vardır; tıklayınca Rapor → Kontrol paneli açılır.
  (1200 px altında çip gizlenir; aynı bağlantı Sıradaki iş penceresinin alt
  satırındadır, durum çubuğu ikinci satıra inmez.)
- Kayıt işleri listesinin altında yalnız **tek satır** kalır:
  “Dosya geneli rapor engeli: N · Rapor → Kontrol”.
- **Rapor kontrolü “Dosya geneli” olarak işaretlendi**; panelin başında
  **“İnceleme → Sıradaki iş”** bağlantısı vardır. Rapor hazır olmasa bile engelleri
  görmek için kontrol paneli açılır; kâğıt “Rapor henüz açılmadı” der.
- Böylece iki kontrol net ayrılır:
  **Dosya kontrolü = rapor çıktısını engelleyen dosya geneli işler**;
  **Sıradaki iş = bu kayıtta dinleme/düzeltme işleri**.
- Veri, metin, onay ve rapor çıktıları değişmez.

### TEKNİK
- `nextWorkReadinessHtml`: madde listesi yerine tek satır + `data-nw-report`.
- Durum çubuğuna `#sbFileGateWrap` / `#sbFileGate`; `#sbNextWork` yalnız kayıt işi.
- `openReportReadinessGate`: `switchView('report', { allowIncomplete: true })`;
  `renderReportGate` artık `renderReportReadiness` çağırır.
- Rapor kontrolüne `data-report-to-record-work` bağlantısı.
- Akış testi: kayıt listesinde dosya satırı yok, durum çipi ve rapor bağlantısı var;
  tanımsız etiket hedefi (580/580).

## v2.936 — Tanımsız etiket “git” gerçek bölümü gösterir

### KULLANICI NE GÖRECEK
- **“Tanımsız gösterim işareti” satırındaki “git” artık çalışır.** İlk tanımsız
  etiketin bulunduğu **kaydı** açar, o kaydı **“Tanımsız etiket”** süzgecine alır
  ve **bölümü seçer**. Hangi etiketin hangi kayıtta olduğu bildirimde yazar.
- **Süzgeç şeridine “Tanımsız etiket” çipi eklendi** (yalnız tanımsız etiket
  varsa görünür). Böylece “2 tanımsız işaret” nerede, tek bakışta bulunur.
- Eski hata: “git” etiket metnini (`[foo]`) süzgeç anahtarı sanıp **tüm
  kayıtlara** yazıyordu; liste her kayıtta boş kalıyordu. Artık geçerli süzgeç
  anahtarı kullanılır ve yalnız hedef kayda dokunulur.
- Aynı düzeltme **Rapor → Kontrol** satırında da geçerlidir.
- Metin, kayıt, onay ve rapor çıktıları değişmez.

### TEKNİK
- `reportReadiness` `unknownTags` filtresi `first.tag` yerine `'unknownTag'`.
- Yeni koşullu süzgeç `unknownTag`; `segCounts`/`segMatchesFilter` aynı kaynak.
- `goUnknownTagTarget()`: hedef kayıt + bölüm + süzgeç; `openReportReadinessGate`
  ve `applyReadinessRoute` bu yolu kullanır.
- Kullanılmayan `applyReadinessFilter` (tüm kayıtlara yazan) kaldırıldı.
- Akış testi: tanımsız etiket kapıda görünür, “git” bölümü gösterir (578/578).

## v2.935 — Boş süzgeç takılı kalmaz; dosya kapısı eksiksiz listelenir

### KULLANICI NE GÖRECEK
- **Sayısı sıfır olan süzgeç “Tümü”ye döner.** “Anlaşılmadı (durum)” gibi bir
  süzgeç boşken kayıt değiştirince listede takılı kalmaz; her kayıt kendi
  bölümleriyle açılır.
- Boş süzgece basılırsa liste boşalmaz: **neden boş olduğu** ve
  **“Anlaşılmıyor (metin)” süzgeci** söylenir.
- **“Dosya geneli · tüm kayıtlar” kapısı maddelerin tamamını gösterir.**
  “+1 dosya düzeyi madde daha” satırı kalktı; her satır Rapor → Kontrol’de
  ilgili maddeyi açar. Aynı sayının her kayıtta görünmesi normaldir: bu kapı
  dosya genelidir, kayda özel değildir.
- Kayıt işleri başlığı **“yalnız bu kayıt”** olarak kalır; alt not kapsamı yazar.
- Veri, metin, onay ve rapor çıktıları değişmez.

### TEKNİK
- `renderSegments`: koşullu olmayan süzgeçler de sayısı 0 ise `uiFilter='all'`.
- Süzgeç tıklamasında `segCounts` kontrolü; 0 ise uygulanmaz, açıklama gösterilir.
- `nextWorkReadinessHtml`: 5 satır sınırı ve “+N” notu kaldırıldı; tüm kapı
  satırları çizilir.
- Akış testi: kapı satır sayısı = başlıktaki sayı; boş süzgeç uygulanmaz;
  kayıt değişince süzgeç taşınmaz (576/576).

## v2.934 — “Anlaşılmadı” (durum) ile “Anlaşılmıyor” (metin) ayrıldı

### KULLANICI NE GÖRECEK
- Süzgeç şeridinde iki ayrı çip vardır: **“Anlaşılmadı (durum)”** yalnız kontrol
  durumu *Anlaşılmadı* olan bölümleri gösterir; **“Anlaşılmıyor (metin)”** metinde
  `[anlaşılmıyor]` veya `[kısmen anlaşılmıyor]` etiketi olan bölümleri gösterir.
  Böylece “etiketi koydum ama süzgeç boş” karışıklığı biter.
- Durum süzgeci boşsa **neden boş olduğunu** ve **“Anlaşılmıyor (metin)” süzgecine
  geç** düğmesini yazar; ters yönde de aynı.
- **Eski `[dil şaklatma]` yazımı da tanınır.** Menüde kanonik biçim
  **`[dil şaklatması]`** görünür; eski yazım tanımsız etiket sayılıp raporu
  kilitlemez.
- “Sıradaki iş” penceresinde kapsam netleşti: üstteki bölüm **“Dosya geneli ·
  tüm kayıtlar”**dır ve **aynı sayı her kayıtta görünür**; altındaki işler
  **“yalnız bu kayıt”**tır. Alt not bunu açıkça söyler.
- Veri, metin, onay ve rapor çıktıları değişmez.

### TEKNİK
- `segmentHasInaudibleText` + `inaudibleText` koşullu süzgeci; sayaç, çip ve
  filtre aynı kaynaktan (`segCounts` / `segMatchesFilter`).
- `inaudible` süzgeç etiketi “Anlaşılmadı (durum)” oldu; `REVIEW_LABEL` değişmedi.
- Boş süzgeç açıklaması ve süzgeçler arası geçiş düğmesi (`data-seg-filter`).
- `QUICK_TAG_ALIASES`: `[dil şaklatma]` → `[dil şaklatması]`; yalnız tanıma
  kümesinde, menüde değil.
- Akış testi: iki çip, metin süzgecinin bölümü göstermesi (574/574).

## v2.933 — Bakanlık usul kontrolü katlanır

### KULLANICI NE GÖRECEK
- Rapor → Kontrol panelindeki **yedi maddelik “Bakanlık usul kontrolü”** listesi
  artık **varsayılan kapalıdır**. Başlıkta **0/7** gibi tamamlanma sayısı görünür;
  liste tek tıkla açılır, işaretler korunur.
- Böylece kişisel usul listesi, **rapor engellerini ve doğrulama özetini** panelin
  altına itmez; kontrol paneli kısalır, rapor kâğıdına erişim kolaylaşır.
- Liste **rapora girmez**; dosya/paketle taşınır. Veri, metin ve çıktılar değişmez.

### TEKNİK
- `ministryChecklistHtml` → `<details class="mc-box">` + `<summary class="mc-head">`;
  sayı rozeti korunur. `data-ministry-check` kutuları DOM’da kalır.
- `.mc-box` katlanma stili; başlık 28 px dokunma yüksekliği.
- `drawerFocusables` kapalı `<details>` içindeki alanları atlar; Tab tuzağı
  görünmeyen kutuya atlamaz (UI denetimi: 0 bulgu).
- Akış testi: liste kapalı gelir, başlıktan açılır (571/571).

## v2.932 — Rapor kapısı “Sıradaki iş”te; kontrol uyarıları madde listesi

### KULLANICI NE GÖRECEK
- **Dosya geneli rapor engelleri artık iş akışında görünür.** “Sıradaki iş”
  penceresinin başında **“Dosya geneli · rapor kapısı”** bölümü vardır: engelleyen
  ve uzman kararı bekleyen maddeler sayılarıyla listelenir; satıra tıklamak
  Rapor → Kontrol’de o maddeyi açar, “Rapor → Kontrol” düğmesi paneli açar.
- **Durum çubuğu** kayıt bazlı iş kalmadıysa **“Rapor engeli: N”** yazar; tıklama
  doğrudan Kontrol panelini açar. Böylece “bölümler bitti ama rapor çıkmıyor”
  durumu sessiz kalmaz.
- **“Rapor öncesi kontrol” madde listesidir.** Uyarılar tek uzun paragraf yerine
  tek tek okunur; sayı rozeti kaç uyarı olduğunu söyler. “İnceleme bölümüne git”
  düğmesi korunur.
- Kontrol paneli **1440, 1024 ve 390 px** genişliklerde yatay taşmaz; uzun uyarı
  satırları sarar. Kayıt, metin, onay ve üç çıktı değişmez.

### TEKNİK
- `readinessGateBrief` + `nextWorkReadinessHtml`: `reportReadiness` tek kaynak;
  dosya düzeyi maddeler kayıt listesinin üstünde, en çok 5 satır + tam liste yolu.
- `openReportReadinessGate(key)`: rapor görünümü + Kontrol kipi; anahtar verilirse
  `data-ready-key` satırının kendi “git” davranışını çalıştırır.
- `readinessRowHtml` satırlarına `data-ready-key` eklendi.
- `#reportWarning` içeriği `rw-head` + `rw-list` olarak yapılandırıldı.
- Akış testi: Sıradaki iş kapısı, uyarı listesi ve 1440/1024/390 yatay taşma
  ölçümü (569/569).

## v2.931 — “Dil şaklatması” metin etiketi geri geldi

### KULLANICI NE GÖRECEK
- “Etiket ekle” menüsünde **Konuşma biçimi** grubuna **`[dil şaklatması]`**
  geri geldi. Dil şaklatması konuşma dışı ağız sesidir; öksürme, gülme ve
  alkış gibi duyulan ses olarak yazılır, yorum katılmaz.
- Eski dosyalarda metinde kalan `[dil şaklatması]` artık **tanımsız etiket
  değildir**; “bilinmeyen etiket” kilidi ve rapor anahtarı uyarısı üretmez.
- Rapor anahtarı (EK-5) etiketi açıklamasıyla listeler; yeni bir **gözlem
  işareti eklenmedi** (gözlem listesi 15’te kalır).
- Menü sayısı 31 → **32 metin etiketi**; kayıt, metin, onay ve çıktılar değişmez.

### TEKNİK
- `QUICK_TAG_DEFS` → `speech` grubuna `[dil şaklatması]`; `reportHint` “niyet
  veya duygu yorumu yapılmaz” sınırını yazar.
- EK-5 tablosu `QUICK_TAG_DEFS`ten üretildiği için ek kayıt gerekmedi.
- Sayı güncellemeleri: yardım, `docs/OZELLIKLER.md`, `docs/STANDARTLAR.md`;
  tasarım testine etiketin varlığı kapısı eklendi.

## v2.930 — Deşifre alanındaki “Kare al” doğru andan kare alır

### KULLANICI NE GÖRECEK
- **Deşifre alanındaki video monitöründe “Kare al” artık gerçekten görünen
  andan kare alır.** Önce Inspector’daki görsel bağlam oynatıcısı seçildiği
  için kare çoğu kez 0. saniyeden (siyah/boş) alınıyordu; alınan karenin
  zamanı da yanlış yazılıyordu.
- Kare alındıktan sonra **“Kare alındı: 00:00:02.499”** bildirimi ve monitörde
  kısa bir çerçeve görünür; görsel bağlam kaydındaki zaman, karenin gerçek
  anıdır.
- **Monitör büyütme:** “Büyüt” düğmesi veya monitöre **çift tık**
  monitörü ekranın ortasında geniş gösterir; ikinci tıklama satırına döndürür.
- **Boyutlandırma:** “Taşı” ile serbest bırakılan monitör köşeden veya
  **Ctrl+tekerlek** ile oranı korunarak büyütülüp küçültülür; konum/boyut bu
  tarayıcıda hatırlanır. Pencere küçülünce monitör ekran dışında kalmaz.
- Kayıt, metin, onay ve üç çıktı değişmez; yalnız ekran ve kare alma davranışı.

### TEKNİK
- `captureVideoFrame`: deşifre monitörü (`#review-video-*`) öncelikli;
  kayıt anı ses oynatıcısından (`#player-*`) okunur. Kare almadan önce
  `seeked` beklenir; `video.videoWidth`/`readyState` hazır değilse sessiz
  kare yerine açık uyarı verir.
- Görsel bağlam yöntemi “Deşifre oynatıcısında görünen andan kare alma”,
  Inspector yolu “Video oynatıcıda zaman koduna gidilerek kare alma” yazar.
- `videoFrameCaptureTarget`, `seekVideoFrame`, `waitVideoEvent` eklendi.
- Monitör: `Büyüt`/`Normal` (`data-video-large`), çift tık, Ctrl+tekerlek,
  pencere boyutu değişince yeniden sınırlama; `videoMonitorPref.large`.
- Akış testi: 4 sn’lik renkli WebM üretilir; 2,5. saniyede alınan karenin
  **mavi** ve zaman etiketinin 2,4–2,5 olduğu doğrulanır. Akış **564/564**.

## v2.929 — Seçim kutuları tam etiketi gösterir (kırpma yok)

> **Kullanıcı geri bildirimi.** Bölüm düzenlemedeki “Bölüm kararı” ve
> “Konuşmacı” seçimlerinde seçili yazının yaklaşık %85'i görünüyordu.

### KÖK NEDEN
Tarayıcı `<select>` metni kutuya sığmazsa **sessizce keser** (elips bile
koymaz). Sağ panel 270 px'e kadar daralabildiği, Windows yazı tipi Linux'tan
geniş olduğu ve konuşmacı etiketleri kullanıcı tarafından yazıldığı için
"tam sığar" varsayımı güvenilir değildi.

### KULLANICI NE GÖRECEK
- “Bölüm kararı” ve “Konuşmacı” seçimlerinde **seçili etiket sarar**; hiçbir
  genişlikte kesilmez. Uzun ad (“S1 · Konuşmacı 1 — …”) iki satıra iner.
- Kutu görünüşü ve davranışı aynı: tıklayınca liste açılır, klavye çalışır,
  ekran okuyucu aynı `<select>`i okur. Tam etiket ayrıca ipucunda (title).
- Oynatıcıdaki **Dinleme yardımcısı** seçimi de kırpılmaz; etiketleri
  kısaltıldı (“Kapalı”, “Konuşma odağı”, “Uğultu kes”, “Odağa + kapı”),
  tam açıklama (300 Hz–3,4 kHz vb.) ipucunda durur.
- Kayıt, metin, zaman ve rapor **değişmez**.

### TEKNİK
- `selectViewHtml()`: görünür yüzey `.sel-view` + şeffaf, üstte kalan
  `<select>` (tek denetim). `syncSelectView()` değişiklikte yüzeyi eşitler.
- Kırpma yasak kuralı: metin sarar; `text-transform: none` (etiket stilini
  miras almaz).
- Birim 5882 (+8); akış 558/558 (dar panelde sarma + tıklama hedefi gerçek
  Chromium'da ölçüldü); UI denetimi 0 bulgu.

## v2.928 — Konuşmacıyı tahmin et / benzerlik ölç: tanımsız ctx düzeltildi

> **Kullanıcı geri bildirimi.** Bölüm düzenlemede “ses benzerliğini tahmin et”
> düğmesine basınca **“ctx not found”** hatası alınıyordu; öneri hiç gelmiyordu.

### KÖK NEDEN
Ses ölçümleri `decodeAnalysisBuffer()` yardımcısına taşınmış, ama beş yerde
`await ctx.close()` satırı kalmıştı. Bu fonksiyonlarda `ctx` **tanımlı değil**;
satır çalışınca `ReferenceError: ctx is not defined` atılıyor ve akış
`catch`e düşüp “Tahmin başarısız” diyordu. AudioContext zaten çözme
yardımcısının içinde kapanıyor.

### ETKİLENEN DÜĞMELER (hepsi düzeldi)
- **≈?** bölümdeki “konuşmacıyı ses benzerliğiyle tahmin et”
- **Benzerlik ölç** ve **Konuşmacı öner** (gömme ölçümü)
- **Ses tutarlılığı** ölçümü
- **Perde (F0) ölçümü**
- **Bölüm sessizlik ölçümü**

### KULLANICI NE GÖRECEK
- Düğme modeli (WavLM-SV, ~101 MB, bir kez) indirir ve **öneri** verir:
  “≈ S2 · 0.91 · Uygula”. Kimlik tespiti değildir; “Uygula” demeden atama
  yapılmaz. Kayıt, metin ve rapor değişmez.

### TEKNİK
- 5 tanımsız `ctx.close()` kaldırıldı.
- Gerçek Chromium’da gerçek model indirilerek doğrulandı: **≈ S2 · 0.91**.
- Yeni birim testi: ölçüm fonksiyonlarında **tanımsız ctx yok** (modül düzeyi
  audio-graph `ctx`ini kullanan 5 fonksiyon bilinçli istisna). Birim 5874.
- Akış 555/555; UI denetimi 0 bulgu.

## v2.927 — Boşluk dinlemesi tam sınırda durur; Git düğmesi kalktı

> **Kullanıcı geri bildirimi.** Kapsam denetiminde boşluk dinlenirken sesin
> tam oturmadığından şüphelenildi. Ölçüm doğruladı: 5,000–7,971 sn boşlukta
> çalma **7,896** sn'de kesiliyordu (75 ms kuyruk dışarıda). Ayrıca kısa
> boşlukta "en az 4 sn" kuralı sesi sonraki bölüme taşıyordu.

### KULLANICI NE GÖRECEK
- **Dinle** boşluğun tamamını çalar ve **boşluğun tam sonunda** durur. Durma
  hedefi duvar saati değil **ses konumudur**; arama gecikmesi süreyi kısaltmaz,
  taşma da olmaz.
- **Bağlam** 1,2 sn önce/sonra çalar ve **+1,2 sn'de tam durur**; uzun
  boşlukta 15 sn'lik eski kesme kaldırıldı.
- **Ayrı "Git" düğmesi kaldırıldı:** Dinle ve Bağlam aynı zamanda o boşluğa
  gider ve komşu bölümü seçer. Bir tık daha az.
- Gezinmeyle açılan bölüm listede **en alta yapışmaz; göz hizasına (ortaya)**
  gelir. Kapsam paneli %62 yüksekliğe kadar açılır: ilk boşluğun
  Dinle/Bağlam düğmeleri artık katlanma çizgisinin altında kalmaz.
- Boşluk aralıkları zaten **tam** hesaplanıyordu (1 ms tolerans; uçlar bölüm
  zamanlarıyla aynı). Değişen şey çalmanın durduğu yerdir; kayıt, metin ve
  rapor değişmez.

### TEKNİK
- `playRangePreview` artık `player.__segStop.stopAt` + `armSegStop` kullanır
  (ses konumu); emniyet ağı hedefe varmadan kesmez.
- `focusCoverageGap()`: Dinle/Bağlam → komşu seçimi + boşluğa konum.
- `centeredScrollTop()` / `scrollListToItemCentered()`: açık gezinmede satır
  ortalanır; canlı takip minimal kaydırmayı korur.
- Akış testi 555/555 (gerçek boşluk dinleme + bağlam ölçümü); birim 5863; UI
  denetimi 0 bulgu.

## v2.926 — Dalgada tek tık bölümü seçer

> **Kullanıcı geri bildirimi.** "Dalga üzerinde iken seçemiyorum, yanlış yere
> alıyorum." Tıklama yalnız konuma gidiyordu; bölüm seçilmediği için yanlış
> bandın sınırı sürüklenebiliyordu.

### KULLANICI NE GÖRECEK
- Dalgada bir banda **tek tık**: konum oraya gider **ve o bölüm seçilir**;
  sağdaki düzenleme paneli, sınır tutamaçları ve satır vurgusu o bölüme geçer.
- Sınıra **14 px'den yakın** tıklama eskisi gibi **sınırı sürükler**.
- **Boşlukta** tıklama seçimi değiştirmez (yanlış seçim yapılmaz).
- **Sınır paneli açıkken** düzenlenen bölüm **sabit** kalır; tıklama seçimi
  değiştirmez (v2.874 kuralı korunur).
- Kayıt, metin, zaman ve rapor **değişmez**.

### TEKNİK
- `endWaveDrag` → `segmentIndexForWavePick()` (kapsayan en kısa bölüm).
- Akış testine gerçek fare tıklaması eklendi (551/551); sınır modu istisnası
  ayrıca sınanıyor. Birim 5854; UI denetimi 0 bulgu.

## v2.925 — Dalgada bant kimliği: konuşmacı rengi ve S1/S2

> **Kullanıcı geri bildirimi.** Dalgadaki şeffaf şerit her bölümde aynı renkti;
> "bu konuşma neredeydi, kim konuşuyordu?" sorusu dalgadan yanıtlanamıyordu ve
> yanlış bandın sınırı çekilebiliyordu.

### KULLANICI NE GÖRECEK
- Dalgadaki her bölüm bandının **sol kenarı konuşmacı rengindedir**; renk,
  alttaki konuşmacı şeridiyle aynı paletten gelir (S1 mavi, S2 yeşil…).
- Geniş bantta küçük **S1/S2** kodu yazar; renk tek başına anlam taşımaz.
- **Fareyle bandın üzerine gelince** zaman balonu “Bölüm 4 · S2 · 00:12.340”
  biçiminde kimlik verir ve bandın çerçevesi çizilir.
- **Konuşmacı atanmamış** bant nötr gridir; renk uydurulmaz. Bölüm görünümün
  solunu kesiyorsa ekran kenarına sahte sınır/kapak çizilmez.
- Kayıt, metin, zaman ve rapor **değişmez**; bu yalnız çizimdir.

### TEKNİK
- `waveBandSpeakerIndex()`, `speakerCodeOrRow()`, `segmentIndexForWavePick()`;
  bant rengi `SPEAKER_UI_COLORS` (konuşmacı şeridiyle tek palet).
- İç içe (eşzamanlı) bölümde seçim/hover **en kısa kapsayan** bölümdür.
- Birim testleri 5854 (+11); UI denetimi 0 bulgu.

## v2.924 — Oynatıcı anlık konumu milisaniyeli

> **Kullanıcı geri bildirimi.** Bölüm sınırı 0,01 sn adımla düzeltiliyor, ama
> oynatıcı yalnız saniyeyi gösteriyordu; "şu an hangi andayım?" sorusu ekrandan
> yanıtlanamıyordu. Sınır düzeltmesi (Bitiş +) çalışıyordu; eksik olan konumun
> görünmesiydi.

### KULLANICI NE GÖRECEK
- Oynatıcının yanındaki süre **anlık konumu milisaniyeyle** yazar:
  `00:12.340 / 03:20`. Toplam süre sade kalır; saatli kayıtta
  `1:03:56.660 / 1:03:56` biçimindedir.
- Canlı şeritteki konum da milisaniyelidir; dinlerken nerede olduğunuz görünür.
- Durdurup `Bitiş +` / `Başlangıç +` ile sınırı kaydırırken konum aynı ekranda
  okunur; `Sınır ±1 sn` ile kesilen kuyruğu doğrularsınız.
- **Kayıt, metin, zaman kodu verisi ve rapor değişmez.** Bu yalnız ekran
  göstergesidir; üç çıktı (HTML/DOCX/UDF) aynı metni üretmeye devam eder.

### TEKNİK
- `playTimeText()` ve `timecode(…, 'player')`: biçim tek kaynaktan gelir.
- Birim testleri 5843 (6 yeni: oynatıcı biçimi, saatli biçim, geçersiz değer).
- UI denetimi 6 genişlikte 0 bulgu (yatay taşma/kırpma yok).

## v2.923 — İş yükü ekranı netliği: aralık, kalan iş, son 7 gün hızı

> **Kullanıcı geri bildirimi.** Ekrandaki "Aralık 6 sa 37 dk – 52 sa 28 dk"
> anlaşılmıyordu; "Kalan iş (kayıt) · 7 kayıt" bitmiş kayıtlar varken yanlış
> okunuyordu; "Bugün dağıtımı" bugünkü fiili iş sanılıyordu. Sayılar doğruydu,
> **etiketler** belirsizdi.

### KULLANICI NE GÖRECEK
- **"Olası süre aralığı"** satırı: "6 sa 37 dk – 52 sa 28 dk · en hızlı/en yavaş
  gününüz". Altında tek cümle: kalan iş **en hızlı** gününüzle ne kadar, **en
  yavaş** gününüzle ne kadar sürer; iki günün hızı (1 dk ses → X/Y dk) yazılır.
  Ana tahmin ortalamayı kullanmaya devam eder.
- **"Son 7 gün hızı"** bilgi satırı: yalnız **bitmiş** günlerden ölçülür (bugün
  hariç); "1 dk ses → X dk · kalan iş ≈ Y" yazar. **Bitiş tarihini değiştirmez**;
  "son günlerde daha hızlı mıyım?" sorusunu yanıtlar.
- **"Kalan iş (kayıt)"** başlığı ayrımı yazar: "4 kayıtta kalan bölüm · 3 kayıtta
  yalnız aralık/çözümleme". Bitmiş kayıt, arada dinlenecek sessizlik yüzünden
  listede kalsa da "bitmemiş" gibi okunmaz.
- **"Bugünkü hedefin kayıtlara bölünmesi (fiili iş değil)"**: 82+35+9+1 = 127
  hedefin payıdır; bugün fiilen karara bağlanan sayı alt satırdadır (ör. 433).

### TEKNİK
- `completionEstimate` → `rangeRates` (günlerin en hızlı/en yavaş hızı).
- Yeni saf `recentWorkPace(pace, remaining, factor, today)`: son 7 gün, bugün
  hariç, en az 10 dk çalışma + 5 dk ses; bilgi tahmini üretir.
- `remainingListHtml` başlığı bölüm kalan / yalnız aralık kalan kayıtları ayırır.
- Veri, rapor ve üç çıktı değişmedi.
- Test: birim **5837** (11 yeni/3 güncel), şema 648, sekme 41, bağlam 35,
  gizlilik 42.

## v2.922 — Dosya kilidi: iş bitince salt okunur

> **Kullanıcı isteği.** "Yaptıklarımızı güvene alalım; işi bitirip kapatalım."
> Konuşmacı kartındaki "Doğrulandı (kilitle)" gibi bir kilit istendi. Basit bir
> onay kutusu yerine **dosya düzeyinde kilit** yapıldı: kilit yanlışlıkla
> düzenlemeyi durdurur, ama okumayı/dinlemeyi/raporu engellemez.

### KULLANICI NE GÖRECEK
- **Dosya işlemleri → 🔒 Dosyayı kilitle**. Basınca onay ister ve dosya
  **kilitli** olur: menü öğesi **🔓 Kilidi aç** olur, üstte sarı bir şerit çıkar.
- Kilitliyken **metin, bölüm, konuşmacı, zaman ve rapor ayarları değişmez**;
  bölüm paneli, dosya formu ve konuşmacı paneli salt okunur olur. Yazma
  tuşları (S böl, E eşzamanlı, M birleştir, 1–5 karar, Alt+1…9 atama,
  Ctrl+Enter onay, Ctrl+Z) çalışmaz; "Dosya kilitli" uyarısı çıkar.
- Kilitliyken **okuma, dinleme, filtre, rapor önizleme, yazdırma/PDF, paket
  oluşturma** çalışmaya devam eder.
- Yine de bir düğmeden yazma denenirse **hiçbir şey kaydedilmez**: dosya kilit
  anındaki hâline döner ve görünür uyarı çıkar. **Ctrl+Z de kilitli dosyayı
  değiştirmez.**
- **Kilidi aç** (Dosya işlemleri veya şerit) onay ister; onaylayınca düzenleme
  yeniden açılır. Kilit bilgisi (zaman, kim) dosyada saklanır; paketten açılan
  dosya kilitli gelir.
- **Sınır:** kilit şifre değildir; uygulama içi yanlışlığı durdurur. Kalıcı
  güvence **Paket oluştur** (.akis + SHA-256) ve düzenli yedektir.

### TEKNİK
- Şema: `normalizeLockInfo`; `case.lock` ve `material.lock` = `{at, by, note}`.
- `lockSignature` yalnız veriyi karşılaştırır; görünüm alanları (`uiTab`,
  `activeSeg`, `activeMaterialId`, `listenFilter`, `channelMode`,
  `playbackRate`, `updatedAt`, `progress`, `cancelRequested`, `__*`) dışlanır.
- **Tek kapı:** `persistNow` → `revertLockedCases`; kilitli dosya kilit anındaki
  JSON'a döndürülür ve `role=alert` uyarı verilir. Kilit tabanı yükleme,
  kilitleme ve geri almadan sonra tazelenir; görünüm alanları korunur.
- `renderCaseLockState`: üst çubuk düğmesi + şerit + `#caseForm`,
  `#segmentPanelBody`, `.audio-inspector` için `inert`; kayıt kartındaki
  çözümle/bölüm ekle/kaldır düğmeleri pasif.
- Klavye kapısı: `lockBlockedSegKey` (`onGlobalSegKey` içinde).
- Rapor tarihi otomatik tazelemesi kilitli dosyada çalışmaz.
- Test: birim **5826** (20 yeni), şema 648, sekme 41, bağlam 35, gizlilik 42.

## v2.921 — Üçüncü konuşmacı eklenebiliyor; geri alma uyarır ve döner

> **Kullanıcı bildirimi.** İki kişi konuşurken duyulan üçüncü ses
> (S3) eşzamanlı bölüm olarak **eklenemiyordu**: dosyada ikiden fazla
> konuşmacı varsa işlem “Konuşmacı uydurulmaz” diyerek duruyor ve seçim
> penceresi yoktu. Ayrıca konuşmacı eklerken basılan **Ctrl+Z**, yalnız son
> adımı değil dosyanın o anki anlık görüntüsünü geri yüklediği için o
> işlemden sonra verilen **tüm onayları** götürdü ve geri dönüş yolu yoktu.
> “Arka plan” rol etiketi de yalnız konuşmacı ekleme sihirbazında vardı;
> sonradan düzenlenemiyordu.

### KULLANICI NE GÖRECEK
- **Üçüncü (ve sonraki) ses eklendi:** “Eşzamanlı bölüm” (E) artık dosyada
  ikiden fazla konuşmacı varsa **kimin söylediğini sorar**. Seçeneklerde ana
  bölümün konuşmacısı yoktur; konuşmacı uydurulmaz. Aynı ana cümle altında
  iki karşılık (ör. S1 “evet” + S3 tek kelime) yan yana durabilir; üç kişi
  aynı anda konuşsa da rapor **kilitlenmez** (farklı konuşmacı = bilinçli üst
  üste).
- **Yanlış Ctrl+Z artık uyarır:** geri alma, o işlemden sonra verdiğiniz
  onayları da götürecekse **kaç bölüm onayının gideceği** yazılır ve onay
  istenir. “Vazgeç” hiçbir şeyi değiştirmez.
- **Geri almayı geri al:** Ctrl+Shift+Z veya İşlem geçmişi →
  “Geri almayı geri al”. Geri almadan önceki durum saklanır; yanlış geri
  alma tek adımda döner. (Sekme yenilenirse bu kopya kaybolur.)
- **“Rol etiketi” konuşmacı kartında:** Yok / Çocuk sesi / Telefon /
  **Arka plan**. Kimlik değildir; okuma görünümünde ve özet kaynağında
  görünür. Rapor tablosunda ayrı sütun değildir; raporda görünmesini
  istediğinizde konuşmacı **etiketini** yazın (ör. “Arka planda duyulan ses”).

### TEKNİK
- `addNestedSegment` artık `async`; `noSpeaker` nedeninde
  `simultaneousSpeakerChoices` + yeni `askPick` seçim penceresi açılır ve
  `insertSimultaneousSegment` seçilen konuşmacıyla yeniden çalışır. Aralık
  (A–B) yeniden kullanılır; ilk deneme veri değiştirmez.
- `undoStack` yanında `redoStack`: `snapshotForUndo` redo’yu geçersiz kılar;
  `undoLast` öncesinde `confirmUndoDrop` (yalnız kaybolacak onay varsa) ve
  `pushRedoForUndo`; `redoLast` aynı yolu kullanır (görünüm/kayıt/rapor
  tazelemesi tek yerde kalır).
- `approvedSegmentCount` yalnız insan onayını sayar (`isHumanApprovedReview`).
- Konuşmacı kartına `roleTag` seçimi; iki yazma yolunda da
  `normalizeSpeakerRoleTag`.
- CSS: `.pick-choices` / `.pick-choice`.
- Test: birim **5803** (16 yeni/2 güncel), şema 648, sekme 41, bağlam 35,
  gizlilik 42; tasarım/duzen/sürüm yeşil.

## v2.920 — Kapsam beyanı verildiyse mesaj net

> **Denetimde bulundu.** Tüm boşluklar dinlenip beyan verildiğinde panel hâlâ
> “Aşağıdaki toplu beyanı yalnız konuşma yoksa verin” diyordu; oysa toplu beyan
> **yukarıda** ve zaten verilmişti.

### KULLANICI NE GÖRECEK
- Beyan verildiyse: **“Beyan verildi; bölüm sınırı değişirse beyan geçersiz
  olur.”**
- Beyan verilmediyse ve tüm boşluklar “Dinledim” ise: **“Kalan yok; konuşma
  yoksa yukarıdaki toplu beyanı verebilirsiniz.”**
- “Aşağıdaki” ifadesi kaldırıldı (toplu beyan yukarıda).

### TEKNİK
- `coveragePanelHtml` boş liste mesajı `gapReviewState(...).reviewed` durumuna
  göre tek cümle üretir.
- Test: `tools/birim-testleri.mjs` → 5787 birim (3 yeni).

## v2.919 — WebGPU’da Large-v3-turbo önerilir; “Fısıltı” profili

> **Kullanıcı isteği.** Çözümlemede orta model yüklendi; Large varsayılan
> olmalıydı. Ayrıca fısıltılı çocuk sesi için profil soruldu.

### KULLANICI NE GÖRECEK
- **WebGPU varsa önerilen model: Large-v3-turbo.** Bu model bu ortamda
  **ölçülmedi**; ilk yükleme büyük (GPU ~1,54 GB), CPU’da yavaş olabilir.
- **Kayıtlı model seçiminiz varsa o korunur.** “Öneriyi uygula” düğmesi tek
  tıkla önerilen modeli (Large) seçer ve bu tarayıcıda hatırlar; yüklemek için
  “Modeli yükle”ye basın.
- Çözümleme profillerine **“Fısıltı / çok kısık (ipucu)”** eklendi. Bu **ayrı
  model değildir**; yalnız bağlam istemi ekler. Duyulmayan sözü uydurmaz;
  metni kayıttan doğrulayın. Anlaşılmayan yerde `[anlaşılmıyor]` / “Anlaşılmadı”
  kullanın.

### TEKNİK
- `recommendModel('webgpu')` → `whisper-large-v3-turbo`; gerekçe “ölçülmedi”
  uyarısını taşır. CPU’da küçük model önerisi korunur.
- `ASR_PROFILES` + `whisper` (yalnız `prompt`; dil/görev kilidi aynı).
- `#applyRecommendedModel` düğmesi seçimi kaydeder.
- Test: `tools/birim-testleri.mjs` → 5784 birim (7 yeni/güncel).

## v2.918 — Her boşlukta “Dinledim”; liste hafifliyor

> **Kullanıcı sorusu.** Boşlukları tek tek dinliyoruz; dinlediklerim listede
> kalmaya devam ediyor. En sondaki “Boşlukları dinledim — konuşma yok”a mı
> basmalıyız, yoksa her boşluk için “dinledim” mi olmalı?

### KULLANICI NE GÖRECEK
- Her boşluk satırında **Dinledim** düğmesi: basınca o boşluk **“Dinlendi ✓”**
  olur ve varsayılan **Kalan** süzgecinden düşer; liste hafifler.
- Üstte **“N dinlendi · M kalan”** ve **Kalan / Tümü** süzgeci.
- **Tümü** ile işaretliler soluk görünür; işaret geri alınabilir.
- Bu işaret **yalnız bu tarayıcıda** tutulur; **rapora “konuşma yok” yazmaz**,
  pakete girmez.
- **“Boşlukları dinledim — konuşma yok”** ise **gerçek beyandır**: kayda yazılır,
  raporu bağlar. Yalnız kalan boşluklar gerçekten sessizse **en sonda** kullanın;
  basınca tüm boşluklar “dinlendi” işaretlenir.

### ÖNERİLEN AKIŞ
1. Boşlukta **Dinle** (ses var mı?) → ses yoksa **Dinledim**.
2. Ses varsa **Bağlam** (kime ait?) → **Öncekine/Sonrakine ekle** veya
   **Bölüm ekle**. Boşluk kapandığı için listeden düşer.
3. Kalan boşluklar bitince, gerçekten sessizse **en sonda** toplu beyanı ver.

### TEKNİK
- `akis.gapListened` = `{ "caseId|materialId": ["a-b", ...] }` (tarayıcı);
  dosya/başına 500, toplam 50.
- `gapKey`, `gapListenedFor`, `setGapListened`; panelde sayaç, süzgeç,
  `data-gap-done`; `setGapReview(true)` tüm işaretleri koyar.
- Test: `tools/birim-testleri.mjs` → 5774 birim (8 yeni).

## v2.917 — Geri alma görünümü korur

> **Kullanıcı geri bildirimi.** Ctrl+Z tüm ses listesini yeniden kuruyor;
> aktif bölüm, liste kaydırması, kapsam paneli ve klavye odağı kayboluyordu.

### KULLANICI NE GÖRECEK
- Ctrl+Z sonrası **aynı bölümde**, **aynı kaydırma yerinde** ve **aynı odakta**
  kalırsınız (satır veya deşifre metni).
- Kapsam paneli açıksa **açık ve aynı kaydırma yerinde** kalır.
- Veri gerçekten geri alınır; yalnız **görünüm** korunur.

### TEKNİK
- `captureUndoView` / `restoreUndoView`: aktif kayıt, bölüm indeksi, liste/detay
  kaydırması, kapsam paneli (açık + scrollTop), odak (metin alanı veya odaklı
  satır indeksi `focusSeg`).
- Aktif kayıt değiştiyse önce o kayıt açılır, sonra görünüm geri konur.
- `restoreSegScroll(..., focusIdx)` odaklı satırı görünür tutar.
- Test: `tools/birim-testleri.mjs` → 5766 birim (4 yeni).

## v2.916 — “Git” kapsam panelindeki yerinizi korur

> **Kullanıcı geri bildirimi.** Kapsam panelinde aşağı kaydırıp bir boşlukta
> “Git” deyince panel yeniden çiziliyor ve **başa dönüyordu** (“yerimi
> kaybediyorum”).

### KULLANICI NE GÖRECEK
- Kapsam paneli **açık kalır** ve **kaydırma konumu korunur**. “Git” komşu
  bölümü seçer; panel aynı yerde durur.
- “Bölüm ekle / Öncekine ekle” sonrası da aynı (v2.912).
- Panel yalnız **Kapat**’a basınca kapanır.

### TEKNİK
- `renderSegments` liste HTML’ini değiştirmeden **önce** açık panelin
  `scrollTop` değerini `m.__coverageScroll`a alır; yeniden çizimde
  `renderCoveragePanel` bu değeri geri uygular.
- Test: `tools/birim-testleri.mjs` → 5762 birim (1 yeni).

## v2.915 — “Dinle” boşluğun tamamını çalar

> **Ayrıntı.** “Dinle” önizlemesi 4 saniyede kesiliyordu; 4 saniyeden uzun
> boşlukta sesin tamamı duyulmuyor, “gerçekten boşluk mu?” sorusu eksik
> kalıyordu.

### KULLANICI NE GÖRECEK
- **Dinle**: boşluğun **tamamını** çalar (en çok 30 sn). Ses yoksa gerçekten
  boşluktur; varsa duyulur.
- 30 sn’den uzun boşlukta **Bağlam** veya oynatıcıyı kullanın.
- **Bağlam**: 1,2 sn önce/sonra ile çalar (kime ait?).
- **Git**: komşu bölümü seçer.

### TEKNİK
- `covPlay` `maxMs` = boşluk süresi + 0,5 sn, 4–30 sn aralığında.
- Test: `tools/birim-testleri.mjs` → 5761 birim (2 yeni).

## v2.914 — Dinle yalnız boşluğu çalar, Bağlam komşularla

> **Kullanıcı geri bildirimi.** Bağlamlı dinleme (1,2 sn önce/sonra) “gerçekten
> boşluk mu?” sorusunu bulandırıyordu. İki ayrı ihtiyaç var: (1) bu aralıkta ses
> var mı, (2) ses kime ait.

### KULLANICI NE GÖRECEK
- **Dinle**: **yalnız boşluğu** çalar. Sessizse ses duyulmaz; konuşma varsa
  duyulur. “Gerçekten boşluk mu?” sorusunun cevabı budur.
- **Bağlam**: boşluğu **1,2 sn önce + 1,2 sn sonra** ile çalar. “Öncekinin
  devamı mı, sonrakinin başı mı?” sorusunun cevabı budur.
- **Git**: oynatıcıyı boşluğa getirir, komşu bölümü seçer, listeyi kaydırır.
- Satırda **önceki B012 · sonraki B013** yazar.

### ÖNERİLEN KULLANIM
1. **Dinle** → ses yoksa boşluk gerçektir; dokunma, en sonda beyan ver.
2. Ses varsa **Bağlam** → kime ait olduğunu duy.
3. Ona göre **Öncekine/Sonrakine ekle** veya **Bölüm ekle**.

### TEKNİK
- `covPlay` yalnız `[a,b]` aralığını çalar; `covContext` `coveragePlayRange`
  (1,2 sn ped) kullanır. `playRangePreview` bağlamda `maxMs: 15000`.
- Test: `tools/birim-testleri.mjs` → 5759 birim (3 yeni).

## v2.913 — Boşlukta komşu bölüm görünür, Dinle bağlamlı

> **Kullanıcı geri bildirimi.** Boşlukta yalnız “Dinle” denince ses çok ince
> kalıyor; “öncekinin devamı mı, sonrakinin başı mı?” anlaşılmıyordu. “Git” de
> bir yere gitmiyordu (boşlukta bölüm yok).

### KULLANICI NE GÖRECEK
- Her boşluk satırında **komşular** yazar: “önceki B012 · sonraki B013”
  (yoksa “önceki yok / sonraki yok”).
- **Dinle**: boşluğu **1,2 sn önce + 1,2 sn sonra** bağlamıyla çalar; böylece
  sesin kime/neye ait olduğu duyulur. (Kayıt sınırlarına kırpılır.)
- **Git**: oynatıcıyı boşluğun başına getirir, **komşu bölümü seçer**, listeyi
  oraya kaydırır ve “önceki/sonraki” özetini bildirir. Panel açık kalır.
- Karar yine sizde: **Öncekine ekle / Sonrakine ekle / Bölüm ekle** veya
  sessizse dokunmadan bırak.

### TEKNİK
- `coverageGapNeighbors`, `gapNeighborsText`, `coverageGapAt`,
  `coveragePlayRange` (saf; test edilir).
- `playRangePreview` isteğe bağlı `maxMs` alır (bağlamlı dinlemede 15 sn).
- `covGoto`: komşu seçimi + `goToSegment` + kaydırma; `covPlay`: bağlamlı aralık.
- CSS: `.cov-neighbors`.
- Test: `tools/birim-testleri.mjs` → 5756 birim (13 yeni).

## v2.912 — Kapsam paneli “Bölüm ekle” sonrası açık kalır

> **Kullanıcı akışı.** Boşlukları sırayla dinliyor, ses olan yerlere “Bölüm
> ekle” diyordu. Panel her eklemede kapanıyor; her boşluk için yeniden açmak
> gerekiyordu.

### KULLANICI NE GÖRECEK
- **Bölüm ekle** sonrası kapsama paneli **açık kalır**; boşluk listesi tazelenir
  ve kaldığınız yerden devam edersiniz. Panelin kaydırma konumu korunur.
- **Öncekine/Sonrakine ekle** için de aynı.
- Panel yalnız **Kapat**’a basınca veya kaydı değiştirince kapanır.
- Akış: **Dinle → karar → Bölüm ekle / Öncekine ekle → sonraki boşluk**.
  Sonda bir kez “Boşlukları dinledim — konuşma yok” dersiniz.

### TEKNİK
- Panel durumu oturumluk `m.__coverageOpen` / `m.__coverageScroll` ile taşınır
  (şemaya/pakete yazılmaz).
- `renderSegments` panel açıksa sonunda yeniden açar; `renderCoveragePanel`
  kaydırmayı korur.
- `covAdd` tıklama işleyicisindeki gereksiz `closeCoveragePanel` kaldırıldı.
- Test: `tools/birim-testleri.mjs` → 5743 birim (4 yeni statik kontrol).

## v2.911 — Boşluk bölümü konuşmacı uydurmaz; genişletme onayı düşürür

> **Kullanıcı akışı.** Kapsam boşluklarını dinleyip “Bölüm ekle” ile
> düzeltiyordu; bazı boşluklar önceki, bazıları sonraki konuşmacının sözüydü.
> “Bölüm ekle” yeni bölüme **önceki konuşmacıyı kendiliğinden** atıyordu.
> “Öncekine/Sonrakine ekle” ise zamanı genişletiyor ama **onayı düşürmüyordu**:
> deşifresi yazılmamış yeni sözler “Onaylandı” görünebiliyordu.

### KULLANICI NE GÖRECEK
- **Bölüm ekle:** yeni bölüm **konuşmacısız** doğar; bölüm seçilir, oynatıcı
  boşluğun başına gelir. Konuşmacıyı siz seçersiniz; “Konuşmacı atanmamış”
  işi sizi uyarır. Metni dinleyerek yazarsınız.
- **Öncekine/Sonrakine ekle:** boşluğun zamanı komşu bölüme katılır; o bölümün
  onayı **“Kontrol bekliyor”a düşer** (yeni aralıkta yazılmamış söz olabilir).
  Metin kendiliğinden değişmez; dinleyip yeni sözleri siz yazarsınız.
- Her iki işlem **geri alınabilir** ve delil günlüğüne yazılır.

### ÖNERİLEN SIRA (boşlukta)
1. **Dinle** (bölüm eklemeden).
2. Ses **önceki bölümün devamıysa** → “Öncekine ekle”; metni tamamla; yeniden onayla.
3. Ses **sonraki bölümün başıysa** → “Sonrakine ekle”; aynı.
4. **Ayrı kişi/ayrı sözse** → “Bölüm ekle”; konuşmacıyı seç, metni yaz.
5. **Sessizlikse** → dokunma; en sonda “Boşlukları dinledim — konuşma yok”.
   (Beyan, sonradan sınır değişirse geçersiz olur; yeniden verilir.)

### TEKNİK
- `addGapSegment`: otomatik `setSegmentSpeakerByName` kaldırıldı; `seekToSegmentStart`
  + `revealSegDetail`; `logEvent` eklendi.
- `extendCoverageGap`: onaylı bölümde `setSegReview(target,'pending')` +
  `__reviewDropped`; günlük ve toast nedeni söyler.
- Test: `tools/birim-testleri.mjs` → 5739 birim (4 yeni statik kontrol).

## v2.910 — Sessizlik uyarısı konuşan bölümü işaretlemez

> **Kullanıcı sorusu.** “Sessizlik oranı yüksek” denilen bölümde kişi telefonda
> konuşuyordu; ses vardı. Ölçüm mü yanlış, işaret mi?

### ÖLÇÜM NASIL YAPILIYOR
- Ses, **20 ms** pencerelere bölünür ve her pencerenin **RMS enerjisi** ölçülür.
- **Gürültü zemini** = alt %10, **konuşma düzeyi** = üst %5.
- Eşik: zemin ile konuşma düzeyi ayrışıyorsa `zemin + farkın %30'u`; ayrışmıyorsa
  tepe değerin yarısı (en az 0,002).
- **Sessizlik oranı** = eşiğin altında kalan pencere sayısı / toplam pencere.
- Bu bir **enerji tahminidir**, konuşma tanıma değildir. Kısık/telefon bantlı
  konuşma, uzun duraklar ve sıkıştırılmış ses “sessiz” görünebilir.

### DÜZELTME
- “Sessizlik oranı yüksek” uyarısı artık **yalnız metninde anlamlı söz olmayan**
  ve **ortam sesi etiketi taşımayan** bölümde çıkar. Konuşan bölümde çıkmaz;
  oraya “sessizlik” işaretlemek yanlış beyan olurdu.
- **Rapor:** “N bölümde anlaşılabilir konuşma tespit edilemedi / deşifre metni
  oluşmadı” satırı artık **sessizlik ölçümü olan her bölümü** değil, yalnız
  **karara bağlanmış ve anlamlı metni olmayan** bölümleri sayar. Konuşması olan
  bölüm bu cümleye girmez. (Önceki davranış yanlış beyan üretebiliyordu.)

### TEKNİK
- `silenceHigh`: `ratio>=0.6` + `!hasMeaningfulTranscript(text)` +
  `!segmentHasEnvSound(s)` + `review!=inaudible` + `!obs.noSpeech`.
- `narrativeFacts`: `silenceSegments` = `isFinalSegmentReview(s) &&
  !hasMeaningfulTranscript(s.text)`; `maxSilencePct` bu kümeden.
- Test: `tools/birim-testleri.mjs` → 5735 birim (8 yeni: konuşan/metinsiz/ortam/
  bekleyen; rapor cümlesi var-yok).

## v2.909 — Boşluk beyanı kapsam satırını kaldırır

> **Kullanıcı akışı.** Kapsam panelinde “Boşlukları dinledim — konuşma yok”
> dendikten sonra “Kapsam boşluğu” satırı listede kalıyordu; dosya bitmemiş
> gibi görünüyordu.

### KULLANICI NE GÖRECEK
- Boşluk beyanı **geçerliyse** (imza güncel) sıradaki iş listesindeki
  **Kapsam boşluğu** satırı **kaybolur**.
- Bölüm sınırı/metni değişirse beyan geçersiz olur; satır **geri gelir** ve
  yeniden dinleyip beyan vermeniz gerekir. (Bu, sessiz kabul değildir.)
- Beyan kapsama panelinde görünmeye devam eder; rapor “konuşma bulunmadı”
  cümlesini bu beyana dayandırır.

### TEKNİK
- `nextWorkItems` kapsam satırını `gapReviewState(m, cov).reviewed` ise
  üretmez. İmza `coverageGapSignature` ile bölüm sınırlarına bağlıdır.
- Test: `tools/birim-testleri.mjs` → 5727 birim (3 yeni: beyan yok/geçerli/
  eski imza).

## v2.908 — Metin etiketi denetimi dosya bazında gizlenir

> **Kullanıcı isteği.** “Gözlem var, metin etiketi yok” satırı 62 bölümle
> listede kalınca dosya bitmemiş gibi görünüyordu. Metne etiket yazmak zorunlu
> değil (gözlemler raporda ayrı yazılır); ama satırın da sürekli durması
> yanıltıcıydı.

### KULLANICI NE GÖRECEK
- “Gözlem var, metin etiketi yok” satırında artık **Geç** düğmesi vardır.
  Basınca bu denetim **yalnız o dosyada** gizlenir; liste temiz kalır.
- Gizliyken sıradaki iş penceresinde **“Metin etiketi denetimi bu dosyada
  gizli (N bölüm) — gözlemler raporda ayrı yazılır · Geri göster”** satırı
  durur; tek tıkla denetim geri gelir.
- **Metne ekle** isteyenler için duruyor; metin değişir, onay **“Kontrol
  bekliyor”a düşer**.
- Gizleme veriye, rapora, `.akis` paketine **yazılmaz**; yalnız bu tarayıcıda
  tutulur. Tarayıcı verisi temizlenirse sıfırlanır.

### TEKNİK
- `akis.textTagsHidden` = `{ [caseId]: true }`; dosya kimliği kullanılır,
  toplam 50 dosya ile sınırlanır, bozuk JSON güvenli.
- `nextWorkItems` bu dosyada `tagMissing` maddesini üretmez;
  `textTagsHiddenNote` geri göster satırını üretir.
- `hiddenTextTagsCount` gizli bölüm sayısını aynı kuralla sayar.
- Test: `tools/birim-testleri.mjs` → 5724 birim (11 yeni: gizleme, geri açma,
  gizli sayısı, liste maddesi, satır düğmeleri).

## v2.907 — Konuşma yoksa konuşmacı aranmaz

> **Kullanıcı sorusu.** Metni yalnız “[telefon zili]” olan, gözlemi “telefon”
> işaretli bölüm “Konuşmacı atanmamış” listesinde çıkıyordu. Oraya konuşmacı
> atamak **yanlış beyan** olurdu; zil bir kişinin sözü değildir.

### KULLANICI NE GÖRECEK
- Metni yalnız ortam etiketi olan bölümler (“[telefon zili]”, “[sessizlik]”,
  “[müzik/ses]”, “[gürültü]”, “[yankı]”…) artık **“Konuşmacı atanmamış”
  sayılmaz**.
- “Konuşma yok” (`noSpeech`) işaretli bölüm de konuşmacı istemez.
- Konuşma içeren bölümde (etiketi çıkarınca gerçek söz varsa) konuşmacı yine
  **zorunludur**.
- Raporda böyle bölümün konuşmacı hücresi **“—”** kalır; olay **Gözlem**
  sütununda yazılır (ör. “Telefon”). Uydurma konuşmacı yazılmaz.
- Sayaç, filtre, hazırlık satırı ve satır çipi **aynı ölçütü** kullanır.

### TEKNİK
- `segSpeakerMissing`: konuşmacı boş **ve** `obs.noSpeech` değil **ve**
  `hasMeaningfulTranscript(text)` doğruysa eksik sayılır. Etiketler
  `hasMeaningfulTranscriptRaw` içinde zaten çıkarılıyor.
- Test: `tools/birim-testleri.mjs` → 5713 birim (9 yeni: zil/sessizlik/boş/
  anlaşılmıyor istemez; gerçek söz ister; noSpeech istemez; sayaç).

## v2.906 — “Geç” artık hatırlanıyor, liste temiz kalıyor

> **Kullanıcı isteği.** Bilinçli olarak geçilen 4 sınır önerisi sayfa
> yenilenince geri geliyordu; liste sürekli “temizlenmiyor” gibi duruyordu.

### KULLANICI NE GÖRECEK
- Sınır önerisinde **Geç** artık **bu tarayıcıda hatırlanır**. Sayfayı
  yenileyince aynı öneri geri gelmez; sıradaki iş listesi temiz kalır.
- Diyaloglarda **“Gizlenen sınır önerisi: N · Geri göster”** satırı vardır;
  tek tıkla hepsi geri gelir. (Sıradaki iş penceresi ve sınır penceresi.)
- Gizleme **dosya bazlıdır**: başka dosyanın önerisini gizlemez.
- Veriye, rapora, `.akis` paketine **yazılmaz**; yalnız bu tarayıcının yerel
  deposunda tutulur. Tarayıcı verisi temizlenirse sıfırlanır.

### TEKNİK
- `akis.boundaryDismissed` = `{ [caseId]: [signature…] }`. Anahtar **dosya
  kimliği**dir; malzeme kimliği (m1) dosyalar arasında tekrar ettiği için
  kullanılmaz (tarayıcıda yakalandı).
- `boundaryDismissedFor` küçük bir önbellek kullanır; `saveBoundaryDismissed`
  dosya başına 200, toplam 50 dosya ile sınırlar; bozuk JSON çökmez.
- `restoreBoundaryDismissed` dosya kaydını siler ve açık yüzeyleri tazeler.
- Sınır imzası bölüm kimliğine bağlıdır; bölüm değişirse öneri kendiliğinden
  düşer, gizleme kaydı zarar vermez.
- Test: `tools/birim-testleri.mjs` → 5704 birim (10 yeni: kalıcı okuma, dosya
  bazlı anahtar, gizlenen sayısı, geri göster satırları, bozuk kayıt, sınır).

## v2.905 — “Durak bul” neden bölmediğini yazıyor

> **Canlı kullanım geri bildirimi.** Bölüm 75/126/216/293 için “BÖL” önerisi
> çıktı ama “Durak bul” deyince yalnız kısa bir uyarı yanıp söndü: “bu bölümde
> bölmeye uygun sessizlik yok”. Kullanıcı ne olduğunu anlamadı; bölümler ona
> zaten düzgün görünüyordu (“bu ne işe yarıyor?”).

### KULLANICI NE GÖRECEK
- “Durak bul” bölünemezse **neden** artık önerinin altında **kalıcı** yazar:
  - ses içinde en az **1,5 sn** (45 sn üstü bölümde 0,8 sn) sessizlik yok,
  - **bölmek zorunlu değil**; metindeki `[kısmen anlaşılmıyor]` etiketi olduğu
    gibi kalır ve rapora yazılır,
  - istersen imleci istediğin yere getirip satır menüsünden **“Böl ve dinlet”**
    kullan; ya da **“Geç”**.
- Ses dosyası bu tarayıcıda yoksa aynı yerde “Paketten yükle” denir.
- Diyalog girişinde ve düğme ipucunda ne olacağı yazar: **Durak bul** sessizlik
  arar; bulursa onay ister, bulamazsa bölmez. “Zayıf” = durak ölçülmedi.

### NEDEN BU ÖNERİ ÇIKIYOR
- Bölüm metninde **anlaşılmıyor** etiketi **ve** gerçek söz varsa, anlaşılmayan
  kısmın ayrı zaman aralığında görünmesi için bölme **önerilir**. Zorunlu
  değildir; durak yoksa kelime ortasından bölünmez. Karar bilirkişinindir.

### TEKNİK
- `splitAtSilence` artık durum döndürür (`no-silence`, `no-audio`, `cancelled`,
  `split`). `applyBoundarySuggestion` başarısızlığı `noteBoundaryIssue` ile açık
  diyalogdaki önerinin altına yazar (toast kaybolsa da kalır).
- `boundaryIssueNote(kind, minSil)` saf metin üretir; test edilir.
- Test: `tools/birim-testleri.mjs` → 5696 birim (10 yeni).

## v2.904 — Sınır önerisi ortada bir pencerede

> **Canlı kullanım hatası (devam).** Kısa ekranlı dizüstünde (1366×768 veya
> %125 ölçek) deşifre listesi alanı neredeyse **0 px** kalıyor. “Sınır önerisi”
> paneli listenin yanına konduğu için çapa ekran dışında kalıyor, panel
> görünmüyor ya da yalnız ince bir şerit görünüyordu. Satır “Sınır” rozeti de
> liste görünmediği için tıklanamıyordu. Kullanıcı: “hâlâ çalışmıyor, bir şey
> açılmıyor.”

### KULLANICI NE GÖRECEK
- **“Sınır önerisi” artık ekranın ortasında bir pencere.** Üç giriş de aynı
  pencereyi açar: satırdaki **Sınır** rozeti, sağdaki **“Sınır: Birleştir/Böl”**
  çipi ve **Sıradaki iş → Sınır önerisi → Git**.
- Her öneri kartında **Git / Birleştir (Böl) / Geç** görünür; pencere kendi
  içinde kayar, küçük ekranda da düğmeler ekranda kalır. **Esc** veya **×**
  kapatır.
- **Uygula** sonrası pencere açık kalır ve liste tazelenir (sıradaki öneri
  görünür). **Git** pencereyi kapatır, bölümü seçer ve oynatıcıyı sınıra
  getirir. **Geç** öneriyi yalnız bu oturumda gizler.
- **Kapsama paneli** de ekran dışına taşmayacak biçimde sınırlandı (çapa ekran
  dışında olsa bile görünür alana sıkıştırılır).

### TEKNİK
- Yeni `#boundaryDialog` (`index.html`) + `boundaryDialogHtml`,
  `openBoundaryDialog`, `closeBoundaryDialog`, `refreshBoundaryDialog`,
  `focusBoundaryDialogItem`, `refreshBoundarySurface`. Diyalog kendi tıklama
  işleyicisini taşır (`#view-audio` dışında olduğu için).
- Eski `#boundary-panel-*` ve `boundaryPanelHtml` yedek yol olarak korunur
  (diyalog yoksa panel açılır).
- `panelPlacement` görünür alana sıkıştırır: çapa ekran dışındaysa bile panel
  `margin…vh-margin` arasında kalır.
- Test: `tools/birim-testleri.mjs` → 5686 birim (13 yeni: diyalog içeriği,
  üç düğme, boş durum, çapa kırpma, giriş noktaları).

## v2.903 — Sınır önerisi / Kapsama paneli görünür yerde

> **Canlı kullanım hatası.** “Sıradaki iş → Sınır önerisi → Git” deyince panel
> açılıyordu ama araç çubuğunun **altında yer olmadığı için ekranın altına**
> taşıyordu. Kullanıcı yalnız ince bir şerit görüyor ya da hiçbir şey
> görmüyordu; “Git / Birleştir / Geç” düğmeleri erişilemiyordu. “Kapsam %…”
> panelinde de aynı hesap vardı: 1494 boşluklu kayıtta listenin altındaki
> “Boşlukları dinledim — konuşma yok” düğmesine ulaşılamıyordu.

### KULLANICI NE GÖRECEK
- “Sınır önerisi → Git” deyince panel **görünür**: alta sığmazsa **üstte**
  açılır; iki taraf da yetmezse görünür alanın tamamını kullanır ve kendi
  içinde kayar. “Git / Birleştir / Geç” düğmeleri ekranda kalır.
- Aynı düzeltme “Kapsam %…” panelinde: boşluk listesi uzun olsa da
  “Boşlukları dinledim — konuşma yok” düğmesine ulaşılır.
- Panel içeriği uzunsa (çok sayıda boşluk/öneri) panel ekran yüksekliğinin
  %45’ini aşmaz; içeriği kendi içinde kaydırırsınız.

### TEKNİK
- Yeni saf hesap `panelPlacement({ viewportH, btnTop, btnBottom, rootTop,
  contentH })` → `{ top, maxH }`. Sıra: alt → üst → görünür alanın tamamı.
  `placePanelNearButton` bu hesabı uygular; `positionCoveragePanel` ve
  `positionBoundaryPanel` aynı yolu kullanır (tek kaynak).
- Test: `tools/birim-testleri.mjs` → 5672 birim (11 yeni: alt/üst/tam alan,
  %45 sınırı, ölçüsüz durum).

## v2.902 — Sıradaki iş düğmeleri ve Rapor Kontrol çekmecesi

> **Gerçek kullanım hatası.** Kullanıcı “Sıradaki iş” listesinde “Tümünü
> işaretle / Metne ekle” düğmelerine basıyordu, hiçbir şey olmuyordu. Rapor →
> Kontrol çekmecesinden bir maddeye “git” deyince çekmece İnceleme ekranının
> üstünde kalıyor, görünmez perde tıklamayı kesiyordu (“ekran dondu, girmiyor”).

### KULLANICI NE GÖRECEK
- **Toplu düğmeler çalışıyor:** “Tümünü işaretle”, “Tümüne ekle”, “Metne ekle”
  gözlem işaretini/metin etiketini gerçekten yazar. Diyalog kapanmaz; liste
  yerinde tazelenir ve sayıların düştüğünü görürsünüz.
- **“Git” her ekrandan çalışır:** Rapor veya Özet ekranındayken de işin
  bulunduğu kaydı ve bölümü açar. Açılamazsa nedenini söyler (sessiz kalmaz).
- **Kontrol çekmecesi ekranı kilitlemez:** “git” ile başka ekrana geçince
  çekmece ve arkasındaki perde kapanır; İnceleme ekranı normal tıklanır.
- **Durum çubuğu tazelenir:** Kayıt değiştirince “Sıradaki iş” önceki kaydın
  sayısını göstermez; açık kaydın işini yazar.
- **Sıradaki iş listesi kaydı söyler:** Başlıkta “Sıradaki iş · KAYIT-02”;
  altında “Bu liste yalnız bu kaydı kapsar; dosyanın tamamı için Rapor →
  Kontrol” notu vardır.
- **“Bugün dağıtımı” yanlış okunmaz:** Çipler artık “Bugün dağıtımı · hedefin
  kayıtlara bölünmesi” başlığını taşır; ipucu “bugün fiilen yapılan değil”
  der. Bugün fiilen karara bağlanan sayı üstteki “138 / 92” toplamıdır.
- **Kapsam boşluğu gürültü yapmaz:** Karar bekleyen bölümlerden sonra gelir ve
  toplam boşluk süresini yazar (“6 aralık · toplam 9 sn”). Çoğu konuşma arası
  doğal duraktır; kapsama panelinde toplu “Boşlukları dinledim — konuşma yok”
  beyanı verilebilir.
- **İç içe bölüm korunur:** Üst üste yazılmış (iç içe) bölümün metni toplu
  etiketlemede değişmez; liste sayısı ile uygulanan sayı aynıdır.

### TEKNİK
- `nextWorkListHtml` artık `data-nw-apply` olarak MADDE anahtarını değil EYLEM
  anahtarını yazar (`overlap`, `inaudible`, `tags`). Önceki kod
  `overlapObs/tagMissing/inaudibleMismatch` yazıyordu; `applyNextWork` bu
  anahtarları tanımadığı için sessizce dönüyordu.
- `goNextWork` hedef ekranı kendisi açar: deşifre görünümü kapalıysa
  `switchView('audio')` + `renderAudioList()` beklenir; kart çizilemezse
  `role=alert` ile neden söylenir.
- `switchView` rapor dışına çıkarken `setReportSettings/setReportEditor/
  setReportSkeletonDrawer/setLetterSettings` çekmelerini kapatır. Bu
  setter'lar “zaten kapalı” durumda rapor modu tercihini `edit`e çekmez;
  düğme durumu ile çekmece durumu çelişmez.
- `setActiveMaterial` durum çubuğunu tazeler.
- `applyNextWork` iç içe çiftte (`nestedOverlapPair`) etiket/gözlem yazmaz.
- “Kapsam boşluğu” maddesi karar bekleyen bölümden sonra eklenir; ayrıntıda
  `workDurationText` ile toplam boşluk süresi yazar.
- Test: `tools/birim-testleri.mjs` → 5661 birim (yeni 20 kontrol: düğme
  anahtarı, iç içe bölüm koruması, çekmece kapanışı, liste tazeleme).

## v2.901 — Jan desteği: hazır adres, okunabilir sunucu hatası, model doğrulama

> **Gerçek vaka:** Jan'ın yerel API sunucusu (1337) hatalı model adına 502
> döndü ve gövdeye hex kodlanmış metin koydu. Uygulama yalnız "Sunucu HTTP 502
> döndü" diyordu; kullanıcı nedeni göremiyordu. Gövde çözülünce neden açıktı:
> `unknown engine route: Jan-v3.5-4B-Q4_K_X` (doğrusu `..._XL`).

### KULLANICI NE GÖRECEK
- Ayarlar → Yardımcı'da yeni hazır adres: **Jan · 1337** (OpenAI uyumlu).
- "Bağlantıyı test et" model adını sunucunun bildirdiği listeyle karşılaştırır.
  Yakın yazım farkı varsa adı düzeltir ve "Model adı düzeltildi: … → …" diye
  yazar; eşleşme yoksa sunucudaki modelleri listeler.
- Sunucu isteği reddederse mesaj artık nedeni taşır: HTTP kodu, sunucunun kendi
  hata metni ve mümkünse doğru model adı. Hex gövde, JSON `error.message` ve
  aktarım katmanının `Body:` içeriği okunur biçime çevrilir.
- Metin, anahtar veya model listesi yeni bir yere yazılmaz; liste oturumluk.

### TEKNİK
- `assets/local-assistant.js`: saf yardımcılar `serverErrorDetail` (hex + JSON +
  `Body:` çözümleme, 240 karakter sınırı), `matchAssistantModel` (tam,
  büyük/küçük harf ve yakın yazım; düzenleme uzaklığı ≤ 3 için öneri),
  `assistantServerErrorText` (401/403/404/400/422/5xx için ayrı metin + model
  önerisi). `LA_COMMON_ENDPOINTS` altı adres; `jan` = `http://localhost:1337`.
- `assets/app.js`: sohbet hatasında gövde okunur (`res.text()`); bağlantı
  testinde model doğrulanır, yakın yazım farkı düzeltilip bildirilir. Hata
  mesajı `role=alert` ile görünür (sessiz hata yok).
- Birim testleri: 31 yeni kontrol (hex gövde, JSON biçimleri, kırpma, model
  eşleştirme/öneri, hata metni, altı hazır adres).

## v2.900 — Onay yolu hızlandı (metin taraması önbelleği)

> **Ölçüm (gerçek Chromium, 900 bölüm × 2,4 KB metin):** tek onay 2.252 ms
> senkron işten **249 ms**'ye indi (~9 kat). Profil en pahalı iki fonksiyonu
> gösterdi: `looksLikeGarbage` ve `hasMeaningfulTranscript` onaydan sonra
> TÜM bölümler için yeniden çalışıyordu.

### KULLANICI NE GÖRECEK
- Onaydan sonra ekran artık saniyelerce kilitlenmiyor; bölüm rozetleri,
  sayaçlar ve Özet aynı anda tazeleniyor ama iş kısa sürüyor.
- Davranış değişmedi: onay, uyarı, rapor kapısı ve sayaçlar aynı sonucu verir.

### TEKNİK
- `assets/app.js`: `cachedTextScan(cache, text, fn)` — sonuç YALNIZ metne
  bağlı olduğu için güvenli önbellek. `looksLikeGarbage`,
  `hasMeaningfulTranscript`, `isHallucination` önbellekli sarmalayıcıya alındı;
  ham gövdeler `*Raw` olarak durur (test ham ile önbellekli sonucu karşılaştırır).
- Anahtarlar segment metinlerinin kendisidir; kopya üretilmez. Sınır
  `TEXT_SCAN_CACHE_LIMIT = 4000`; aşılınca tümden temizlenir (bellek sınırlı).
- Birim testleri: 11 yeni kontrol (ham/önbellekli eşitlik, çöp/etiket/normal
  metin, null girdi, sınır aşımı).

## v2.899 — Kayıt sağlığı ve kayıt maliyeti

> **Ölçüm:** gerçek dosya 7 kayıt · 2.579 bölüm · 1.920 günlük girdisi ·
> ~3,85 MB. Bölüm verisi toplamın ~%85'i, delil günlüğü ~%9. Her kayıt TÜM
> durumu yazar; 4 MB durumda kayıt ~115 ms iş + disk yazımı sürüyor.

### KULLANICI NE GÖRECEK
- **Son kayıt görünür:** üstteki kayıt yazısının ipucunda ve
  **Ayarlar → Depolama**'da "Son kayıt: 18:41:07 · 142 ms · 4,1 MB" yazar.
  Sayfa yenilense de kalır (yalnız bu tarayıcıda tutulur; rapora ve pakete girmez).
- **Yavaş kayıt uyarısı:** kayıt 500 ms'yi geçerse bir kez bildirim çıkar
  (5 dakikada en çok bir kez); sebebi ve nerede ayrıntı olduğu yazılır.
- **Büyük dosyada daha az yazma:** durum 2 MB'ı geçince yazma aralığı
  400 ms → 900 ms olur. Tuş yolu değişmez; kapanışta bekleyen yazma yine zorlanır.
- **Boyut ölçümü seyreltildi:** her kayıtta tam JSON üretilmiyor (4 MB'ta ~30 ms);
  gösterge 30 saniyelik tazelikle doğru kalır.

### TEKNİK
- `assets/app.js`: `persistDelayFor(bytes)`, `shouldMeasureBytes(lastAt, now, force)`,
  `measureSaveBytes(clean)`, `nowMs()`, `saveHealthText(h)`, `renderSaveHealth()`.
  Sabitler: `PERSIST_DELAY_MS=400`, `PERSIST_DELAY_LARGE_MS=900`,
  `LARGE_STATE_BYTES=2 MB`, `BYTES_MEASURE_MS=30000`, `SAVE_SLOW_MS=500`.
- Kayıt sağlığı `localStorage` anahtarı `akis.saveHealth` (şema dışı; dava
  verisine, rapora ve pakete girmez). Hata yolunda `ok:false` yazılır.
- `renderStorageDataSummary()` ilk satırı son kayıt bilgisidir (tek kaynak).
- Yardım metni: depolama paragrafında son kayıt bilgisi (boyut bütçesi içinde).
- Birim testleri: 17 yeni kontrol (yazma aralığı eşikleri, ölçüm seyreltme,
  sağlık metni biçimi ve bozuk girdi).

## v2.898 — Çoklu sekme: yazma hakkı geri geliyor

> **Canlı veri kaybı düzeltmesi.** v2.84'ten beri koruma tek yönlüydü: ikinci
> sekme açılınca ilk sekme yazmayı bırakıyor, ikinci sekme kapanınca **hak geri
> gelmiyordu**. Kullanıcı onaylamaya devam ediyor, ekranda "onaylandı" görüyor,
> hiçbir şey diske yazılmıyordu; 1200 px altı ekranda "kaydetmiyor" yazısı CSS
> ile gizlendiği için kayıp **sessizdi** (v2.898'de gerçek Chromium'da yeniden
> üretildi: 2. sekme kapandıktan sonra da onaylar diske yazılmadı).

### KULLANICI NE GÖRECEK
- **Yazma hakkı geri gelir:** ikinci AKİS sekmesini kapatınca ilk sekme birkaç
  saniye içinde yazmaya döner ve biriken değişiklikleri hemen kaydeder.
  Sekme çökerek kapanırsa (kapanış bildirimi gelmezse) yoklama hakkı devralır.
- **Kayıp sessiz değil:** yazma hakkı olmayan sekmede kapatılamayan uyarı şeridi
  çıkar; "Paket oluştur" ve "Sayfayı yenile" düğmeleri şerittedir. Şerit hak
  gelince kendiliğinden kaybolur, dar ekranda da görünür.
- **Üst göstergedeki uyarı gizlenmez:** 1200 px altında artık yalnız sağlıklı
  "Kayıt güncel" yazısı gizlenir; "BAŞKA SEKME AÇIK — kaydetmiyor" görünür kalır.
- Aynı anda iki sekme hak iddia ederse tek yazıcı kalır (kimlik sırası belirler);
  iki sekmenin aynı anda yazıp birbirinin işini ezmesi engellenir.

### TEKNİK
- Yeni `assets/tab-guard.js`: DOM'suz durum makinesi (claim / release / ping /
  alive / timeout / resume). `TAB_TAKEOVER_MS` = 3000, `TAB_PING_MS` = 1200.
- `assets/app.js`: `BroadcastChannel` kablolaması modüle bağlandı; `pagehide` →
  release, `pageshow(persisted)` → resume, 1 sn'lik yoklama, görünürlükte anında
  yoklama. `persistNow()` yazma hakkı yokken **sessizce dönmez**: şerit + durum
  yazısı gösterir. Hak geri gelince `persist({touch:false})` ile bekleyen iş yazılır.
- `assets/reading-layer.css`: `@media (max-width:1200px)` kuralı
  `#saveState:not(.danger)` oldu; `.storage-banner` artık `flex-wrap` ile sarar
  (390 px'de düğmeler alt satıra iner, yatay taşma 0).
- `assets/help-content.js`: çoklu sekme paragrafı yeni davranışı anlatır.
- Yeni test: `tools/sekme-hakki-testi.mjs` (41 kontrol: durum geçişleri,
  yoklama/devralma, eşzamanlı devralma, bozuk girdi, kablolama ve CSS).
  `tools/test.sh` içine eklendi. `tools/birim-testleri.mjs` import haritasına
  `tab-guard.js` eklendi.

## v2.897 — Atölye: kabul et ve oku + rapor gibi okuma

### KULLANICI NE GÖRECEK
- **Taslakta “Kabul et ve oku”:** tek tıkla özeti kabul eder ve okuma notunu
  açar. “Yalnız kabul et” ayrı düğme olarak durur.
- **Üst araç çubuğunda “Kabul et ve oku”:** hazır (doğrulanmış ve uyarıları
  işaretlenmiş) kayıt/dosya özetlerini tek onayla kabul eder ve **dosya okuma
  notunu** açar.
- **Okuma görünümü rapor kâğıdına benziyor:** beyaz sayfa, geniş kenar,
  Arial 13 px/1,65 satır aralığı, ortalanmış başlık, iki yana yaslı maddeler,
  bölüm altı çizgileri ve “ÇALIŞMA NOTU — RAPORA GİRMEZ” damgası.
- Yazdır ve panoya kopyala duruyor; rapora/HTML/DOCX/UDF/.akis’e yazmaz,
  oturumluktur.

### TEKNİK
- `acceptSummaryRecord(materialId, { read })`, `acceptSummaryCase({ read })`;
  `acceptReadyAndRead()` (hazır taslakları tek onayla kabul + dosya okuma).
- `data-sum-accept-read`, `data-sum-case-accept-read`, `#summaryAcceptReadBtn`.
- `.reading-sheet` rapor kâğıdı ölçülerine çekildi; `.reading-meta-section`.
- Test: birim **5.582**, şema **648**, akış **550/550**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0; CSS ölü 0.

## v2.896 — Atölye: önerilen kapsam ve tutarlı kişi etiketi

### KULLANICI NE GÖRECEK
- **Önerilen varsayılan:** dosya geneli kişi etiketi **açık**, kayıt içi
  konuşmacı etiketi **kapalı**, eşleştirme (A?) **açık**.
- Kapsam çekmecesinde “Önerilen kapsam” notu: kayıt içi etiket kimlik değildir;
  özet dosya geneli kişi etiketini kullanır.
- İki etiket birlikte açılırsa **“model iki etiketi karıştırabilir”** uyarısı
  görünür.
- **Dosya özeti istemi:** her maddede yalnız dayandığı K kaydı yazılır; en çok
  iki kayıt kodu; aynı kaynak iki kez yazılmaz.
- **Okuma notu:** kayıt başlığında “X onaylı, Y onaylı değil” bilgisi; arka
  arkaya yinelenen atıflar bir kez gösterilir.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez.

### TEKNİK
- `SUMMARY_SCOPE_DEFAULTS`: `speakerLabel: false`, `match: true`.
- `summaryScopeConflictNote()`; istem ve taslakta çakışma uyarısı.
- `summaryCaseSystem` / `summary.case` buildUser: K atfı yalnız kaynağıyla.
- `summaryReadingBulletsHtml`: yinelenen `[Bxxx]`/`[Kx]` temizliği;
  `summaryReadingScopeMeta`: onaylı/bekleyen sayısı.
- Test: birim **5.582**, şema **648**, akış **549/549**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0; CSS ölü 0.

## v2.895 — Atölye: okuma görünümü (çalışma notu)

### KULLANICI NE GÖRECEK
- Kabul edilmiş özetler için **okuma görünümü**:
  - Üst araç çubuğunda **“Dosyayı oku”**: dosya geneli değerlendirme +
    tüm kabul edilmiş kayıt özetleri.
  - Kayıt taslağında **“Bu kaydı oku”**.
  - Dosya özetinde **“Dosya okuma görünümü”**.
- Sade sayfa: başlık, kapsam, doğrulama sayısı ve atıflı maddeler.
- Her sayfada **“ÇALIŞMA NOTU — RAPORA GİRMEZ”** damgası.
- **Yazdır** çalışır; çıktı rapor değil, çalışma notudur.
- **Panoya kopyala** Gizli kopya moduna uyar.
- Bu görünüm rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine **yazmaz**;
  yalnız bu oturumda açılır. Amaç: bilirkişinin dosyayı kendi gözüyle okuması.

### TEKNİK
- `#summaryReadingDialog`; `summaryReadingHtml()`, `openSummaryReading()`,
  `summaryReadingCopy()`, `summaryPrintReading()`.
- `summaryReadingBtn` (araç çubuğu), `data-sum-read` (kayıt/dosya taslağı).
- `assets/review-layer.css`: `.reading-sheet`, `.reading-stamp`,
  `.reading-bullets`, `.reading-cite`; `body.printing-summary` yazdırma düzeni.
- Test: birim **5.577**, şema **648**, akış **549/549**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0; CSS ölü 0.

## v2.894 — Atölye: toplu doğrulama ve temiz uyarılar

### KULLANICI NE GÖRECEK
- Taslak sayfasında **“Toplu işlem”** çubuğu:
  - **Tümünü doğrula**
  - **Doğrulamayı geri al**
  - **Tüm uyarıları işaretle**
  - **Uyarı işaretlerini geri al**
- 19 maddelik özet tek tıkla doğrulanabilir; tek tek geri alınabilir.
  Toplu işlem yalnız kabul edilmemiş taslakta görünür.
- **Dosya özetindeki atıf etiketleri uyarı üretmez:** `[B114]`, `[B042]`
  gibi etiketler artık “kaynakta olmayan sayı” sayılmıyor. Uyarı yalnız
  gerçekten kaynakta olmayan sayı/ad ve hukuki/kişi iddiası için çıkıyor.
- Dosya özeti başlığı “Dosya özeti · Kabul edilmiş kayıt özetlerinden”
  biçiminde düzeltildi.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez.

### TEKNİK
- `summaryBulletWarnings`: sayı/ad denetiminden önce `[Bxxx]`/`[Kx]` atıf
  etiketleri metinden çıkarılır.
- `summaryApplyBulk()` ve `summaryBulkBarHtml()`; kayıt ve dosya özeti
  taslaklarında `data-sum-bulk` / `data-sum-case-bulk` eylemleri.
- `assets/review-layer.css`: `.sum-bulkbar`; dosya özeti başlık boşluğu.
- Test: birim **5.577**, şema **648**, akış **544/544**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0; CSS ölü 0.

## v2.893 — Atölye: taslak sayfası ve dosya özeti ayrı düzende

### KULLANICI NE GÖRECEK
- **Kayıt taslağı artık düzenli bir özet sayfası:** başlıkta durum, madde
  sayısı ve doğrulama ilerlemesi; maddeler numaralı kartlar hâlinde; atıflar,
  uyarılar ve “Uyarıyı gördüm” aynı kartta.
- **Doğrulama ilerleme çubuğu:** “%X doğrulandı” ve “Doğrulanan X/Y · Uyarı
  A/B”. Altta kabul için eksikler yazıyor: “Kabul için: 2 madde doğrulanmadı ·
  1 uyarı işaretlenmedi.”
- **Kabul et yalnız hazır olunca açılır;** pasif düğme soluk görünür. Kaynak
  değişmişse kabul kapalı kalır ve “Önce yeniden çıkarın” der.
- **Dosya özeti kayıtların içinde gibi durmuyor:** mod seçici üst araç
  çubuğunda. Dosya özeti modunda sol sütun **“Kabul edilmiş kayıtlar”** olur;
  yalnız K1, K2… kabul edilmiş özetleri listeler. Sağ sütun **“Dosya özeti
  kaynağı”**nı gösterir. Dosya özeti sayfası altın kenarlı ayrı bir sayfadır.
- **Boş durumlar:** “Henüz taslak yok”, “Kabul edilmiş kayıt yok” gibi
  yönlendirici kartlar ve doğrudan eylem düğmeleri.
- **Mobil:** tek sütuna iner; yatay taşma yoktur (akış testinde 390 px’te
  ölçülür).
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez.

### TEKNİK
- `summaryDraftHtml` / `summaryCaseDraftHtml`: `.sum-sheet`, `.sum-sheet-head`,
  `.sum-bullet`, `.sum-progressbar`, `.sum-actionbar`, `.sum-empty` düzeni.
  Eski test kancaları korunur (`data-sum-verify`, `data-sum-ack`,
  `data-sum-edit`, `data-sum-action`, `data-sum-copy`).
- `summaryRefreshVerifyUi`: ilerleme çubuğu, yüzde, kabul ipucu ve madde
  durum sınıfları canlı güncellenir; kaynak eskimişse kabul kapalı kalır.
- `summaryCaseSourcePanelHtml`; mod seçici araç çubuğuna taşındı;
  `summarySetModeUi` sol/sağ başlıkları ve notu moda göre yazar.
- `index.html`: `#summaryRecordsHeading`, `#summaryRecordsNote`,
  `#summarySourceHeading`; `#summaryMode` araç çubuğunda.
- `assets/review-layer.css`: yeni taslak sayfası stilleri; `.sum-bullet-tools`
  ve `.sum-draft-head` ölü kuralları kaldırıldı.
- Test: birim **5.571**, şema **648**, akış **538/538** (3 mobil kontrolü
  dâhil); tasarım/duzen yeşil; UI denetimi `--kati` 0; CSS ölü 0.

## v2.892 — Atölye: bağlam otomatik ve güvenli

### KULLANICI NE GÖRECEK
- Bağlam penceresi artık **çalışma bağlamı** ile **eğitim bağlamı** ayrımıyla
  okunur. Llama Windows/llama.cpp’de `/props` ve `/v1/models context_length`
  çalışma; `meta.n_ctx_train` eğitim sayılır. Ollama’da önce `/api/ps`
  (yüklü modelin çalışma bağlamı), sonra `/api/show` denenir.
- **Her kayıtta ayar yapmanız gerekmez:** özet başlarken değer yoksa veya
  yalnız eğitim/model üst sınırı varsa bağlam **kendiliğinden tazelenir**.
  Elle girdiğiniz değere dokunulmaz.
- Tek istek kararında pencerenin **%10’u güvenli pay** olarak bırakılır; model
  sınırın sonuna kadar zorlanmaz.
- Eğitim bağlamı kullanılıyorsa çekmecede ve istem notunda **uyarı** görünür:
  “çalışma bağlamı daha küçükse elle girin.”
- Kapsam çekmecesinde bağlamın türü ve güvenli pay görünür:
  “çalışma bağlamı · güvenli pay %10: 60.597 token”.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez.

### TEKNİK
- `assets/local-assistant.js`: `parseContextWindow()` `kind` döndürür
  (`runtime`/`training`/`model`); `buildRuntimeContextRequest()` ve
  `parseOllamaRuntimeContext()` (`/api/ps`) eklendi.
- `assets/app.js`: `akis.summaryContextKind`, `summaryContextKind()`,
  `summarySetContextKind()`, `summarySafeWindow()` (%90),
  `summaryContextKindLabel()`, `summaryMaybeAutoDetectContext()`. Özet ve toplu
  özet başlarken otomatik tazeleme; elle giriş `manual` olarak işaretlenir.
- `index.html`: `#summaryContextKind`; çekmecede tür ve güvenli pay notu.
- Test: birim **5.571**, şema **648**, akış **535/535**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0; CSS ölü 0.

## v2.891 — Atölye: bağlam penceresini algıla, tek isteği doğru seç

### KULLANICI NE GÖRECEK
- Kapsam çekmecesinde **“Bağlamı algıla”** düğmesi var. Llama Windows /
  llama.cpp (`/props`) veya Ollama (`/api/show`) modelin bağlam penceresini
  bildirir; uygulama bu değeri doldurur. Yalnız üst veri okunur, metin gitmez.
- Token tahmini Türkçe için **~2 karakter/token** olarak düzeltildi. 104.218
  karakterlik kayıt yaklaşık **52 bin token** sayılır; Llama Windows’un
  gösterdiği 52,53K ile uyumludur.
- **Bağlam penceresi bilindiğinde** tek istek kararı karakter sınırına değil
  token sığmasına göre verilir. 67.330 token pencerede 104.218 karakterlik
  kayıt **tek istek** olarak gider; Llama Windows’a elle yapıştırmakla aynı yol.
- Bağlam bilinmiyorsa eski **karakter sınırı** yedek olarak kullanılır.
- **“Tek istekte gönder” artık varsayılan açıktır.** Sığmazsa uygulama yine
  parçalı gönderir ve nedenini yazar.
- **“Eksiksiz” özet boyutu 8–30 maddeye** çıkarıldı; uzun kayıtta daha eksiksiz
  özet alınır. Kısa (3–5) ve Dengeli (5–8) değişmedi.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez.

### TEKNİK
- `assets/local-assistant.js`: `buildContextRequest()`, `parseContextWindow()`,
  `detectLocalAssistantContext()`. llama.cpp `/props` (`n_ctx`), Ollama
  `/api/show` (`model_info.*.context_length`), OpenAI uyumlu `/v1/models`
  yedeği (`meta.n_ctx_train`). Yalnız GET/POST üst veri; sohbet metni yok.
- `assets/app.js`: `SUMMARY_TOKEN_CHARS = 2`; `summarySingleEligible()` bağlam
  penceresi bilindiğinde `summaryContextFit().fits` kullanır; `singleRequest`
  varsayılanı `true`; `detectSummaryContext()` ve `#summaryDetectContextBtn`.
- `assets/assistant-tasks.js`: `full` özet boyutu `8–30`.
- `index.html`: `#summaryDetectContextBtn`; bağlam penceresi notu.
- Test: birim **5.558**, şema **648**, akış **533/533**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0; CSS ölü 0.

## v2.890 — Atölye: özet boyutu, dosya özeti istemi ve bağlam uyarısı

### KULLANICI NE GÖRECEK
- **Madde sayısı artık seçilir.** Kapsam çekmecesinde **“Özet boyutu”**:
  **Kısa (3–5)**, **Dengeli (5–8)** veya **Eksiksiz (8–15)**. Sistem istemi
  sabit “3–5” demez; seçilen sayı isteme yazılır. Uzun kayıtta daha eksiksiz
  özet isteyebilirsiniz.
- **Kapsam değişince istem anında güncellenir.** Konuşmacı/kişi kodu, etiket,
  onay durumu, rol etiketi açılıp kapandıkça “Gönderilecek metni göster” ve
  kişi anahtarı yeniden yazılır.
- **Kimlik uyarısı görünür.** Cinsiyet, yaş, perde veya hukuki rol açıksa
  istemde ve taslakta “kimlik çıkarımı riski” uyarısı çıkar; model bunları
  kimlik veya rol iddiası olarak kullanmamalıdır.
- **Dosya özeti de istemini gösterir.** “Gönderilecek metni göster” dosya
  özeti modunda da vardır: yalnız kabul edilmiş kayıt özetleri, K1/K2 atıfları
  ve her kaydın kişi anahtarı gönderilir; “Tam istemi kopyala” vardır.
- **Bağlam taşması uyarısı.** Metin, girdiğiniz bağlam penceresine sığmıyorsa
  “SIĞMIYOR” uyarısı çıkar; “Tek istekte gönder” seçili olsa bile parçalı
  gönderilir. Böylece model girdiyi sessizce kısaltmaz.
- **Eksik madde uyarısı.** Model seçilen en az madde sayısından az üretirse
  taslakta neden ve öneri yazılır (parçalı gönder / “Kısa” seç).
- **API anahtarı isteğe bağlı saklanır.** Varsayılan: oturum belleği. Ayarlar →
  Yardımcı’da **“API anahtarını bu tarayıcıda sakla”** işaretlenirse yıldızlı
  alanda tutulur; uyarı: şifreli değildir, ortak cihazda kullanmayın.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez.

### TEKNİK
- `assets/assistant-tasks.js`: `SUMMARY_BULLET_PRESETS`, `summaryBulletRange()`;
  `summary.record.map`, `summary.record.reduce`, `summary.case` artık
  `buildSystem(context)` ile sayıyı kapsamdan alır. `summary.case`
  `buildUser(source, context)` kapsam ve kayıt sayısı notunu taşır.
- `assets/app.js`: `summaryBulletMode/SetBulletMode/Context/PresetLabel`,
  `summaryEstimateTokens()`, `summaryContextFit()`, `summaryContextNote()`,
  `summaryScopeRiskNote()`; `summarySourceHash` ve `summaryCaseSourceHash`
  özet boyutunu da hash'ler. `summarySingleEligible()` bağlam penceresini
  denetler.
- Dosya özeti tek kaynak: `summaryCaseSource()`, `summaryCasePromptText()`,
  `summaryCasePayloadHtml()`; önizleme ile gerçek istek aynı kaynaktan.
- API anahtarı: `akis.localAssistantKey` + `akis.localAssistantRememberKey`;
  `loadAssistantKey()`, `persistAssistantKey()`; varsayılan kapalı.
- `index.html`: `#summaryBulletMode`, `#summaryCasePayload`, `#laRememberKey`.
- Test: birim **5.538**, şema **648**, akış **531/531**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0; CSS ölü 0.

## v2.889 — Atölye: kayıt ve dosya özeti ayrı modlarda

### KULLANICI NE GÖRECEK
- Atölye’nin ortasında **“Kayıt taslağı” / “Dosya özeti (N)”** mod seçici
  vardır.
- **Dosya özeti artık her kaydın altında görünmez.** Yalnız “Dosya özeti”
  modunda açılır; sekmedeki **N** kabul edilmiş kayıt sayısıdır.
- Kayıt listesine tıklayınca **kayıt moduna** dönülür. Dosya özetindeki
  **K1/K2** atfına tıklayınca o kaydın taslağı açılır.
- **“Gönderilecek metni göster”** taslağın altına, “Teknik ayrıntı” olarak
  alındı; varsayılan kapalıdır.
- “Seçili kaydı özetle” kayıt panelinin başında; “Tüm kayıtları özetle” ve
  “Temizle” üst araç çubuğunda kalır.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez;
  yalnız oturumluk.

### TEKNİK
- `summaryMode` (`record`/`case`), `summarySetModeUi()`; `#summaryMode`,
  `#summaryRecordPanel`, `#summaryCasePanel`, `#summaryCaseCount`,
  `#summaryRecordTitle`.
- Dosya özeti `#summaryCasePanel` içinde; kayıt özeti `#summaryRecordPanel`
  içinde. `data-sum-record` ve kayıt seçimi kayıt moduna döner.
- `#summaryPayload` kayıt panelinde taslağın altına taşındı; `.sum-case`
  kaldırıldı.
- Test: birim **5.508**, şema **648**, akış **518/518**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0; CSS ölü 0.

## v2.888 — Atölye: özet kapsamı sağ çekmecede

### KULLANICI NE GÖRECEK
- **Özet kapsamı artık sağdan açılan çekmecede.** Araç çubuğundaki
  **“Kapsam”** düğmesine basınca sağdan açılır; **sayfa aşağı itilmez**,
  taslak ve kaynak yerinde kalır.
- Çekmece **×**, **Esc** veya dışarı tıklamayla kapanır; odak “Kapsam”
  düğmesine döner.
- Kapsam özeti araç çubuğunda görünmeye devam eder (kaç onaylı/bekleyen,
  kaç parça, yardımcı hazır mı).
- Ayar değişince taslak yine **“eski”** olur; “Yeniden çıkar” gerekir.
  Kapsam yalnız modele giden bağlamı ve taslak rozetlerini değiştirir;
  veriyi silmez. Taslak rapora/.akis’e girmez.

### TEKNİK
- `#summaryScopeDrawer` + `#summaryScopeBackdrop`; `#summaryScopeBtn`,
  `#closeSummaryScope`; `#summaryScopePanel` artık çekmece gövdesi.
- `DRAWER_BACKDROP`/`DRAWER_CLOSERS` kaydı; `setSummaryScopeDrawer()`;
  `switchView` Atölye’den çıkınca çekmeceyi kapatır.
- `<details class="sum-scope-panel">` kaldırıldı; ölü CSS temizlendi.
- Test: birim **5.508**, şema **648**, akış **514/514**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0; CSS ölü 0.

## v2.887 — Atölye ayrı sayfa: rapor içinde popup değil

### KULLANICI NE GÖRECEK
- Özet atölyesi artık **sol menüde kendi sayfasında** (“Atölye”); raporun
  üstünde açılan popup değil. Kayıtlar, taslak ve kaynak sütunları tam sayfa
  yüksekliğinde çalışır; **alt kısım kırpılmaz**.
- Sayfa kendi içinde kayar; uzun taslakta **kaynak paneli masaüstünde yapışkan**
  kalır, atfa tıklayınca bölüm metni görünür kalır.
- Rapor ekranındaki **🧪 kısayolu kaldırıldı**. Atölye rapora bağlanmaz.
- **Atölye, en az bir metinli bölüm oluşunca** ray’da görünür. Daha önce
  görünmez; boş dosyada boş sayfa açılmaz.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez;
  yalnız oturumluk. “Rapora girmez” rozeti sayfada kalır.

### TEKNİK
- Yeni görünüm: `views.js` → `atolye` (rota `atolye`, sıra 42);
  `commands.js` → `view.atolye`; `icons.js` → `atolye`.
- `CASE_GATE_LEVEL.atolye = 4` (en az bir bölüm); `caseGateReason` dalı.
- `#summaryWorkspace` artık `<dialog>` değil `#view-atolye` içinde bölüm;
  `openSummaryWorkspace`/`closeSummaryWorkspace` kaldırıldı,
  `renderAtolyePage()` eklendi. `#reportExperimentalBtn` kaldırıldı.
- `#view-atolye.active` masaüstünde `overflow-y:auto`; yükseklik dayatması ve
  `::backdrop` kaldırıldı. Ray 7. görünümle 1024×768’de taşmasın diye kısa
  ekran kademesi eklendi.
- Test: birim **5.508**, şema **648**, akış **511/511**; tasarım/duzen yeşil;
  UI denetimi `--kati` 0 bulgu (Atölye 0px/0k, açık+koyu).

## v2.886 — Özet atölyesi: canlı süre, parça ve token ölçümü

### KULLANICI NE GÖRECEK
- Gönderim sırasında **süre**, **kayıt/parça**, **gönderilen karakter** canlı
  görünür.
- Yanıt geldikten sonra modelin bildirdiği **prompt/completion token** ve
  (isterseniz) **bağlam penceresi** oranı gösterilir:
  “Bağlam: 54.660 / 67.330”.
- Her kayıt **ayrı ve geçmişsiz istek**; toplu özet sırayla çalışır, önceki
  kaydın yanıtı yeni kayda eklenmez.
- Canlı token/prefill hızı sunucuya özgüdür; AKİS yalnız yanıt sonrası
  kullanımı gösterir.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez.

### TEKNİK
- `assistantResponseMeta` OpenAI `usage` ve Ollama `prompt_eval_count`/
  `eval_count` alanlarını okur.
- `summaryStartMetrics` / `summaryStopMetrics` / `summaryAddUsage`;
  `akis.summaryContextTokens` bağlam penceresi.
- `#summaryMetrics` canlı satır; `#summaryContextTokens` ayarı.
- Test: birim **5.508**, akış **510**; tasarım/duzen yeşil.

## v2.885 — Özet atölyesi: büyük istek zaman aşımı ve gruplu atıf

### KULLANICI NE GÖRECEK
- **İstek zaman aşımı ayarlanır:** varsayılan **120 sn**, 10–600 arası.
  97.913 karakterlik kayıt 30 sn’de kesilebiliyordu; artık 120 sn varsayılan.
- **Zaman aşımında neden açıkça yazılır:** “Sunucu 30 sn içinde yanıt vermedi;
  zaman aşımını artırın veya parçalı gönderin.” HTTP hatası da görünür.
- **Gruplu atıflar** (`[B015, B020]`, `[K1, K3]`) doğru okunur ve madde
  metninden temizlenir.
- Kapsam satırı tek istek seçiliyken **“tek istek (N parça yedek)”** der;
  gönderim sırasında **“yanıt bekleniyor (en çok X sn)”** görünür.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez.

### TEKNİK
- `summaryTimeoutSec` / `summarySetTimeoutSec`; değer
  `akis.summaryTimeoutSec` altında saklanır (10–600).
- `requestSummaryText` bu zaman aşımını kullanır; `requestAssistantText`
  zaman aşımı ve HTTP hatasını kullanıcıya söyler.
- `parseSummaryBullets` / `parseCaseSummaryBullets` gruplu atıf bloğunu tek
  parçada temizler; uyarı kaynağı bölüm etiketlerini de içerir.
- Test: birim **5.503**, akış **507**; tasarım/duzen yeşil.

## v2.884 — Özet atölyesi: tek istek sınırı ve kayıt başına temiz bağlam

### KULLANICI NE GÖRECEK
- **Tek istek sınırı ayarlanır:** 4.000–200.000 karakter arası; varsayılan
  24.000. Modeliniz büyük bağlamı kaldırıyorsa (ör. 37.140 karakterlik kayıt)
  sınırı yükseltip “Tek istekte gönder”i seçebilirsiniz.
- Gönderim önizlemesi **“X / Y karakter”** gösterir; sınır aşılırsa parçalı
  gönderileceğini söyler.
- **Manuel sohbet arayüzünde her kayıt için yeni bir sohbet/bağlam açın.**
  Önceki kaydın yanıtı yeni kayda karışmasın. Uygulamanın kendi istekleri her
  kayıt için ayrı ve geçmişsizdir.
- Taslak yine rapora, HTML/DOCX/UDF çıktısına ve `.akis` paketine girmez;
  yardımcı/model adı gösterilmez.

### TEKNİK
- `summarySingleMaxChars` / `summarySetSingleMaxChars`; değer
  `akis.summarySingleMaxChars` altında saklanır (4.000–200.000).
- `summarySingleEligible` ayarlanan sınırı kullanır; `summaryPayloadHtml`
  “X / Y karakter” ve taze bağlam notunu gösterir.
- Test: birim **5.495**, akış **505**; tasarım/duzen yeşil.

## v2.883 — Özet atölyesi: tam kapsam, gönderim önizlemesi, tek istek

### KULLANICI NE GÖRECEK
- **Konuşmacı etiketi (kayıt içi)** ve **kişi etiketi (dosya geneli)** artık
  ayrı seçilir; ikisi farklıysa satırda ikisi de görünür.
- **Eşleştirme** (Aynı kişi/Belirsiz), **onay durumu** (onaylı/bekliyor) ve
  **iç içe satır işareti** de isteğe bağlı kapsam alanlarıdır.
- **“Tüm alanları aç”** bütün kapsam alanlarını açar (cinsiyet/yaş/perde dâhil);
  “Varsayılana dön” geri alır.
- **“Gönderilecek metni göster”** tam istemi (sistem + kullanıcı) gösterir;
  “Tam istemi kopyala” panoya alır. Metni başka bir LLM’e elle aktarabilirsiniz.
- **“Tek istekte gönder”** metin 24.000 karaktere sığıyorsa tek istek yapar;
  sığmazsa kapalıdır. Parçalı gönderimde her parça ayrı gider; önizleme tam
  metni gösterir.
- Taslak hâlâ **rapora, HTML/DOCX/UDF çıktısına ve .akis paketine girmez**;
  yardımcı/model adı gösterilmez.

### TEKNİK
- `SUMMARY_SCOPE_DEFAULTS`: `speakerLabel`, `personLabel`, `match`, `review`,
  `parentRow`, `singleRequest` eklendi.
- `summaryPromptText` tam istemi üretir; `summaryPayloadHtml` gösterir;
  `summaryChunksFor` tek istek/parça seçimini yapar; `summarySingleEligible`
  24.000 karakter sınırını denetler.
- Test: birim **5.490**, akış **503**; tasarım/duzen yeşil.

## v2.882 — Özet atölyesi: kapsam seçimi, kişi bağlamı, uyarı ve tazelik

### KULLANICI NE GÖRECEK
- **“Özet kapsamı” paneli.** Bütün alanlar isteğe bağlı; bilirkişi seçer.
  Varsayılan: S1/S2, A/B/C kişi kodu, etiket, rol etiketi, zaman ve gözlem
  açık; cinsiyet/yaş/perde ve etiket dayanağı kapalı. “Varsayılana dön” vardır.
- **Keşifte onaysız bölümler de özetlenebilir.** “Yalnız onaylı bölümler”
  açılırsa yalnız onaylılar girer. Kapsam satırı kaç bölümün onaylı/bekleyen
  olduğunu söyler.
- **Özet “kim söyledi” bilgisini taşır.** Bölüm satırı `S1 · A · Kiracı`
  biçiminde; kişi anahtarı istemde verilir; belirsiz eşleşme `A?` olur.
- **Uyarılar.** Kaynakta olmayan sayı/ad ve hukuki/kişi iddiası işaretlenir;
  “Uyarıyı gördüm” işaretlenmeden “Kabul et” açılmaz.
- **Tazelik kapısı.** Kaynak veya kapsam değişince taslak “eski” olur;
  kabul kapalıdır; dosya özeti kabul edilmiş kayıtların tazeliğini denetler.
- **Güvenli eylemler.** Temizle, Reddet ve kabul edilmiş taslakta Yeniden
  çıkar onay ister. Oturumluk saklama başarısızsa kullanıcı görür.
- **Yardımcı/model adı gösterilmez.** Atölyede de model kimliği yazılmaz.
- Taslak hâlâ **rapora, HTML/DOCX/UDF çıktısına ve .akis paketine girmez**.

### TEKNİK
- `SUMMARY_SCOPE_DEFAULTS`, `normalizeSummaryScope`, `summaryScopeSig`,
  `summarySourceHash`, `summaryPersonKey`, `summaryBulletWarnings`,
  `summaryAllReady`, `summaryCaseSourceHash`.
- `summarySectionLines` kapsam + kişi bağlamı üretir; kaynak hash’i kapsamı
  içerir. `summaryStatsFor(..., { countOnly:true })` liste çizimini hızlandırır.
- Kabul kapısı `summaryAllReady` (doğrulama + uyarı onayı); tazelikte kapalı.
- Test: birim **5.484**, akış **497**; tasarım/duzen yeşil.

## v2.881 — Özet atölyesi: gizli kopya ve rapor künyesi

- **“Panoya kopyala” Gizli kopya moduna uyar.** Mod açıksa bilinen kişi/kurum
  adları, telefon, TCKN, IBAN ve e-posta maskelenir; **bilinmeyen özel adlar
  maskelenmez**. Ham metin için göz düğmesiyle Gizli kopyayı kapatın.
- Atölyede bu sınır yazar; kopya bildirimi maskelendiğini/ham olduğunu söyler.
- **Model bilgisi yalnız atölyede kalır.** Özet rapora terfi ederse metinde
  model/AI künyesi yer almaz; rapor bilirkişi adına yazılır.
- Test: birim **5.467**, akış **492**; tasarım/tasarım yeşil.

## v2.880 — Özet atölyesi: doğrulama, düzenleme, kopyalama, toplu özet

### KULLANICI NE GÖRECEK
- Her maddenin yanında **“Doğruladım”** kutusu; üstte **“Doğrulanan X/Y”**.
  **“Kabul et”** ancak tüm maddeler doğrulanınca açılır.
- **“Düzenle”** ile madde metni düzeltilir; değişen madde **yeniden doğrulama**
  ister (doğrulama sıfırlanır).
- **“Panoya kopyala”**: kayıt/dosya özetini Markdown olarak kopyalar. Taslak
  rapora girmez; kişisel veriler maskelenmez.
- **“Tüm kayıtları özetle”**: kayıtları sırayla işler; kabul edilmişleri atlar;
  ilerleme ve **İptal** sunar; bir kayıt başarısız olsa da devam eder.
- **Dosya özeti** için de doğrulama ve kabul kapısı vardır.

### TEKNİK
- Taslak şeması **version 2**: her madde `id`, `sectionIds`, `verified`;
  `sourceHash`; `summaryStoreRead` eski taslakları normalize eder. Kalıcılığa
  hazır (henüz `c.summaryDraft`/şema yok; oturumluk).
- `summaryAllVerified`, `summaryVerifiedCount`, `summaryRefreshVerifyUi`,
  `summaryRecordMarkdown`, `summaryCaseMarkdown`, `copySummaryText`.
- `runRecordSummary` + `startBatchSummary`; doğrulama kapısı
  `acceptSummaryRecord`/`acceptSummaryCase` içinde de zorunlu.
- Test: birim **5.467** (+6), akış **492** (+9); gerçek Chromium’da toplu özet,
  doğrulama kapısı, madde düzenleme, pano kopyası ve dosya özeti ölçüldü.
  UI 0, CSS ölü 0.

## v2.879 — Özet atölyesi: tam ekran çalışma alanı

### KULLANICI NE GÖRECEK
- Deneysel özet sağ çekmeceden çıktı. Rapor ekranındaki **🧪** artık
  **tam ekran “Özet Atölyesi”** açar.
- **Solda kayıt listesi**: her kaydın durumu (özet yok · taslak · kabul
  edildi · başarısız), bölüm sayısı.
- **Ortada taslak**: maddeler, atıflar, ham yanıt, kabul/red/yeniden çıkar.
- **Sağda kaynak paneli**: bir atfa tıklayınca bölüm metni, zamanı ve
  **“İncelemeye git”** görünür; atölye kapanmaz, doğrulama akışı bozulmaz.
- **Dosya özeti** aynı atölyede; kabul edilmiş kayıt özetlerinden üretilir.
- Taslak yine **rapora/HTML/DOCX/UDF’ye ve `.akis` paketine girmez**;
  yalnız oturumluk.

### TEKNİK
- `#summaryWorkspace` tam ekran `<dialog>`; sol kayıt listesi, orta taslak,
  sağ kaynak paneli. `summarySelectedId` ve `summaryFocus` ile seçim/atıf.
- Rapor ayarlarındaki “Deneysel” sekmesi kaldırıldı; giriş yalnız 🧪.
- Atıf tıklaması artık doğrudan incelemeye atlamaz; kaynağı sağda gösterir.
- Test: birim **5.461**, akış **483** (+2); gerçek Chromium’da atölye açılışı,
  kayıt listesi, kaynak paneli ve “raporda görünmez” ölçüldü. UI 0, CSS ölü 0.

## v2.878 — Deneysel özet: atıf artığı temizliği

- Küçük model `[B04` gibi **kapanmamış atıf** bırakırsa artık madde metninde
  kalmaz; atıf ayrıca gösterilir. `[K1` için de aynı.
- Test: birim **5.461** (+1), akış **481**; taslak yine rapora/`.akis`’e girmez.

## v2.877 — Deneysel özet: küçük model uyumu

### KULLANICI NE GÖRECEK
- Küçük yerel model atıf vermezse madde **atılmaz**: bölüm metniyle sözcük
  örtüşmesine göre **“otomatik”** atıf; eşleşme yoksa **“parça”** atfı
  (`B001–B015`) gösterilir. Atıfın türü maddede yazar.
- **Numaralı liste** (`1.`, `2)`) ve `[B12]`, `(B12)`, `B12`, `Bölüm 12`,
  `[12]` biçimleri okunur.
- Model hiç madde üretmezse **“Başarısız” taslağı** açılır; **ham model
  yanıtı** ve atıfsız maddeler görünür. “Yeniden çıkar” ile denenir; hata
  sessizce kaybolmaz.
- İstemde örnek çıktı vardır: `- Kiracı kira artışını kabul etmiyor. [B012]`.
- Taslak yine rapora/HTML/DOCX/UDF’ye ve `.akis` paketine girmez.

### TEKNİK
- `parseSummaryBullets`: numaralı liste, çok biçimli atıf, `summaryAutoCite`
  (sözcük örtüşmesi), `chunkLabels` yedeği, `citeLevel` (`explicit/auto/chunk`).
- `parseCaseSummaryBullets`: `[K1]`, `(K1)`, `K1`, `Kayıt 1`; kayıt özeti
  metniyle otomatik atıf; eşleşme yoksa “dosya geneli”.
- Başarısız taslak `status:'failed'` + `raw` + `dropped` olarak oturumda tutulur;
  ham yanıt `<details>` içinde gösterilir.
- Test: birim **5.460** (+6), akış **481**; sahte model **atıfsız numaralı liste**
  döndürerek otomatik/parça atıf yolu gerçek Chromium’da ölçüldü.

## v2.876 — Deneysel özet taslağı (rapora girmez)

### KULLANICI NE GÖRECEK
- Rapor ekranında **🧪** düğmesi veya **Rapor ayarları → Deneysel** sekmesi.
- Kayıt seçilir; kapsam (“N metinli bölüm · X karakter · P parça · model”)
  görünür. **Başlat** onay ister; metin bu cihazdan çıkmaz.
- Yerel model kaydı parça parça özetler; her madde **`[B012]`** biçiminde bölüm
  atfı taşır. Atıfsız madde gösterilmez; kaynakta olmayan sayı/isim uyarısı çıkar.
- **Kabul et / Reddet / Yeniden çıkar.** Kabul edilen kayıt özetlerinden
  **Dosya özeti** üretilir; her maddede `[K1]` kayıt atfı olur.
- **Taslak rapora girmez:** HTML/DOCX/UDF çıktısını değiştirmez; yalnız bu
  sekmede tutulur, sekme kapanınca silinir. Bilirkişi doğrulaması yoktur.

### TEKNİK
- `assistant-tasks.js`: `summary.record.map`, `summary.record.reduce`,
  `summary.case` (atıf zorunlu, yeni bilgi yasağı).
- `summarySectionLines`, `summaryChunkLines`, `parseSummaryBullets`,
  `parseCaseSummaryBullets`, `dedupeSummaryBullets`, `summaryHash`.
- `sessionStorage` (`akis.summaryDraft.<caseId>`); şema/rapor değişmez.
  `sourceHash` değişirse taslak “Kaynak değişti” olur.
- Test: birim **5.454** (+12), akış **481** (+8); gerçek Chromium’da sahte yerel
  uç nokta ile kayıt özeti, kabul, dosya özeti ve “raporda görünmez” ölçüldü.
  Şema 648; tasarım/duzen yeşil.

## v2.875 — Sınırı sessizliğe oturt (öneri + onay)

### KULLANICI NE GÖRECEK
- “Sınır” panelinde **⌁ Bitişi sessizliğe oturt** düğmesi var; odak
  başlangıçtaysa **⌁ Başlangıcı sessizliğe oturt** olur.
- Tıklayınca sınırın **±2,5 sn** çevresindeki en son sessizlik ölçülür.
  Öneri, ölçülen sessizlik aralığı ve kayma miktarı onay penceresinde yazar.
- **Onaylamadan sınır değişmez.** Onaylarsanız sınır sessizlik kenarına oturur;
  **Ctrl+Z** ile geri alınır.
- Uygun sessizlik yoksa sınır değişmez ve nedeni söylenir. Sınır zaten sessizlik
  kenarındaysa “değişiklik yapılmadı” denir.
- **Ses ölçümü yalnız öneridir; rapora yazılmaz.** Veri, onay ve üç çıktı
  (HTML/DOCX/UDF) değişmez.

### TEKNİK
- `findSilenceAnchor` saf fonksiyonu: sınırdan **önce başlayan** en son sessizlik
  koşusu seçilir; bitişte koşunun başı, başlangıçta koşunun sonu önerilir.
  Sınırdan sonra başlayan sessizlik aday değildir (bitiş ileri taşınmaz).
- `snapBoundaryToSilence`: `askConfirm` → onay → `snapshotForUndo` → sınır →
  `invalidateSegmentSilence` → `persist` → delil günlüğü.
- Test: birim **5.442** (+7), akış **473** (+5); gerçek Chromium’da onay
  penceresi, uygulama ve Ctrl+Z geri alma ölçüldü. Şema 648; UI 0, CSS ölü 0.

## v2.874 — Sınır çalışma modu: seçim kilitli, görünüm sabit

### KULLANICI NE GÖRECEK
- **“Sınır” paneli açıkken düzenlediğiniz bölüm sabittir.** Dinleme sonraki
  bölüme geçse de seçim, sağ panel ve sınır tutamaçları aynı bölümde kalır.
  Aynı çizgi artık farkında olmadan **sonraki bölümün başlangıcını kaydırmaz**.
- Sınır modunda **görünüm imleci izleyip kaymaz**; sınır çizgisi ekranda kalır.
- **+/−** ve Ctrl+tekerlek yakınlaştırması **odak sınırı** merkezde tutar.
  Sınır yine kaybolursa **⌖ Sınıra git** yakınlaştırmayı bozmadan geri getirir.
- **Sınır ±1 sn** odak sınırın çevresini döngüde dinletir; 0,1× hızda kelimenin
  bittiği yeri tekrar tekrar dinlemek içindir. **K** durdurur.
- Başka bölüme geçmek için listeden o satıra tıklayın; panel kapanınca eski
  takip davranışı geri döner.
- **Veri, ölçüm, onay ve üç çıktı (HTML/DOCX/UDF) değişmez.**

### TEKNİK
- `boundaryModeIndex`, `boundaryFocusSec`, `showBoundaryInView`,
  `playBoundaryWindow`. `syncPlaybackPosition` ve `followTick` sınır modunda
  `activeSeg` yazmaz; `smoothFollowPlayhead` sınır modunda ekseni kaydırmaz.
- `zoomedTimelineView` saf fonksiyonu çapa noktasının ekrandaki oranını korur;
  `zoomTimeline` sınır modunda oynatma imleci yerine odak sınıra çapalanır.
- Test: birim **5.435** (+10), akış **468** (+10), şema 648, tasarım/duzen/
  sürüm yeşil; gerçek Chromium’da seçim kilidi, zoom çapası ve “Sınıra git”
  ölçüldü.

## v2.873 — Gizli kopya varsayılan açık (güvenli varsayılan)

### KULLANICI NE GÖRECEK
- Sayfa açıldığında **Gizli kopya AÇIK** başlar. Hiçbir şey yapmadan
  **Ctrl+A → Ctrl+C** yapınca panoya **maskeli** metin gider.
- Sol altta **“Gizli kopya açık”** göstergesi görünür; raydaki göz düğmesi
  kırmızıdır.
- **Ham metin** gerekiyorsa göz düğmesini kapatın; o oturumda ham kopyalanır.
  Sayfa yenilenince güvenli varsayılan geri gelir.
- **“Paylaşım için kopyala”** her zaman maskeler; mod kapalı olsa da çalışır.
- **Sınır:** Tanınmayan özel adlar, adres ve plaka maskelenmez; rapor
  yazdırma/PDF bu moddan etkilenmez.

### TEKNİK
- `privacyCopyOn = true` (oturumluk; `localStorage`’a yazılmaz). Böylece
  kullanıcı hiçbir şey yapmadan kopyalasa da kişisel veri gitmez; ham metin
  isteyen bilinçli olarak kapatır.
- Test: birim **5.425**, gizlilik 42, şema 648, akış 458; UI denetimi 0
  bulgu, CSS ölü 0. Gerçek Chromium: hiçbir şey yapmadan Ctrl+A/Ctrl+C →
  `K1`/telefon maskeli; göz kapat → ham; yenile → yeniden açık.

## v2.872 — Maskeli paylaşım kopyası (yazdırma/PDF)

### KULLANICI NE GÖRECEK
- Rapor tam ekran önizlemesinde **“Maskeli paylaşım kopyası”** düğmesi.
- Tıklayınca ayrı bir yazdırma penceresi açılır; metin maskelidir (`K1`,
  telefon, TCKN, IBAN, e-posta). Belgede **“Kişisel veriler maskelenmiştir; bu
  belge resmî rapor değildir”** yazar.
- Tarayıcı yazdırma penceresinde **Hedef: PDF olarak kaydet** ile PDF alınır.
- **Resmî rapor, DOCX, UDF ve paket değişmez.** Bu yalnız paylaşım içindir.
- **Sınır:** Metin tabanlı kopyadır (raporun tam sayfa düzeni değil); tanınmayan
  özel adlar, adres ve plaka maskelenmez.

### TEKNİK
- `maskedSharePrintHtml(text)` saf üretici; `esc` ile HTML kaçışı yapar.
- `printMaskedShare()` ayrı pencereye yazar ve yazdırır; `exportGateInfo`
  kapısı korunur. Canlı DOM ve resmî çıktılar dokunulmaz.
- `#reportShareCopyBtn` rapor tam ekran çubuğunda.
- Test: birim **5.425**, gizlilik 42, şema 648, akış 458; UI denetimi 0
  bulgu, CSS ölü 0.

## v2.871 — Gizli görünüm: ekran için maskeli, salt-okunur kopya

### KULLANICI NE GÖRECEK
- **Ayarlar → Görünüm → Ekran gizliliği → “Gizli görünümü aç”** veya
  **Alt+Shift+M**: aktif sayfanın metni maskelenmiş hâlde tam ekran bir
  pencerede açılır. Arka plan opaktır; arkadaki uygulama görünmez.
- Adlar `K1`, `K2`…; telefon `0*** *** ** **`; TCKN, IBAN ve e-posta
  maskelenir. Aynı kişi her yerde aynı takma adı alır.
- **Kopyala** maskeli metni panoya verir; **Kapat** veya **Esc** pencereyi
  kapatır. Metin seçilebilir; ekran paylaşımı ve ekran görüntüsü için
  güvenli yüzeydir.
- **Canlı veri değişmez:** bu yalnız ekran yüzeyidir; kayıt, resmî rapor, DOCX
  ve UDF aynen kalır. Yazdırma için değildir.
- **Sınır:** Tanınmayan özel adlar, adres ve plaka maskelenmez; paylaşmadan
  önce metni gözden geçirin.

### TEKNİK
- `#privacyViewDialog` (`<dialog>`, `showModal()`, opak `::backdrop`),
  `openPrivacyView()` / `closePrivacyView()` / `copyPrivacyView()`.
- `privacyViewMaskedText()` = `maskShareText(shareTextForView(), entries)`.
  `shareTextForView()` görünür metni ve görünür form değerlerini toplar; canlı
  DOM’a dokunmaz.
- Komut paleti `share.maskedView` (handler tabanlı); ayar panelinde düğme;
  **Alt+Shift+M** kısayolu.
- Test: birim **5.420**, gizlilik 42, şema 648, akış 458; UI denetimi 0
  bulgu, CSS ölü 0.

## v2.870 — Perde: ekranı görenlere karşı tam ekran örtü

### KULLANICI NE GÖRECEK
- **Rayda kalkan düğmesi:** Perdeyi anında açar. Ekran tamamen opak bir
  örtüyle kapanır; arkadaki içerik okunamaz.
- **Esc** veya **“İçeriği göster”** perdeyi kapatır. Kısayol: **Alt+Shift+H**.
- **Otomatik perde (varsayılan açık):** Sekme gizlenince ve **5 dakika
  hareketsizlikte** perde kendiliğinden açılır. Ayarlar → Görünüm → **Ekran
  gizliliği** bölümünden kapatılabilir; “Perdeyi şimdi göster” düğmesi de var.
- Perde açıkken uygulama kabuğu **inert** ve **aria-hidden** olur; ekran
  okuyucu arkadaki içeriği okumaz. Kapanınca odak geldiğiniz yere döner.
- Perde açıkken **yazdırma içeriği sızdırmaz**: kâğıda yalnız perde metni
  gider. (Perde bir ekran örtüsüdür; resmî rapor yazdırması ayrı konudur.)
- **Sınır (dürüstçe):** Tarayıcı geliştirici araçlarına karşı koruma iddia
  edilmez. Ekran görüntüsü alınırsa görüntüde perde görünür; perde açılmadan
  alınan görüntü korunmaz.

### TEKNİK
- `shouldAutoCurtain({ enabled, hidden, idleMs, idleLimitMs })` saf karar;
  `visibilitychange` + 5 dk hareketsizlik zamanlayıcısı.
- `showPrivacyCurtain()` / `hidePrivacyCurtain()`: `.app-shell` üzerinde
  `inert` + `aria-hidden`; açan öğeye odak döner.
- `#privacyCurtain` opak tam ekran katman; `#privacyCurtainBtn` ray düğmesi;
  `#privacyCurtainShow` kapatma düğmesi. `body.curtain-open` yazdırma CSS’i
  içeriği gizler.
- Ayarlar paneli `screenPrivacyPanelHtml`; komut paleti `share.curtain`.
- Test: birim **5.417**, gizlilik 42, şema 648, akış 458; UI denetimi 0
  bulgu, CSS ölü 0.

## v2.869 — Gizli kopya oturumluk; üst şeritten paylaşım

### KULLANICI NE GÖRECEK
- **Rayda göz düğmesi:** Gizli kopyayı tek tıkla açar/kapatır. Açıkken
  düğme kırmızı olur ve “gizli” ikonuna döner; ekranın sol altındaki kalıcı
  gösterge de görünür.
- **Gizli kopya artık oturumluk:** Sayfa yenilenince kapanır. Böylece bir gün
  açık unutup kendi iç kopyanızı (rapora alıntı, not, Word) maskeleme riski
  kalkar.
- **Rayda “Paylaşım için kopyala”:** Aktif görünümün metnini **her zaman
  maskeleyerek** panoya verir; Gizli kopya kapalı olsa da çalışır. Metnin
  başında “Paylaşım kopyası — kişisel veriler maskelendi” başlığı olur.
- Paylaşım metni yalnız görünen yazıyı değil, **görünür form değerlerini** de
  içerir: mahkeme, dosya no, taraflar, bilirkişi, bölüm metni. Böylece Dosya ve
  İnceleme sayfaları da eksiksiz paylaşılır.
- Ayarlar → Görünüm → Paylaşım gizliliği panelinde de **Paylaşım için kopyala**
  düğmesi ve “bu oturum” açıklaması vardır.
- Komut paletine **Paylaşım** grubu geldi: “Gizli kopya aç/kapat” ve “Paylaşım
  için kopyala (kişisel veriler maskeli)”.
- v2.868’te kalmış **kalıcı tercih açılışta silinir**; eski ayar sürpriz yapmaz.

### TEKNİK
- `privacyCopyOn` artık **bellek içi** (oturumluk); `localStorage`’a yazılmaz,
  eski `akis.privacyCopy` anahtarı açılışta temizlenir.
- `assets/privacy.js` → `shareCopyText(raw, entries)`: her zaman maskeli paylaşım
  metni + başlık. Saf; test edilir.
- `shareTextForView()`: aktif görünümün klonundan görünür metni alır; form
  denetimleri klondan çıkarılır, değerleri etiketli satır olarak eklenir.
  Klonun kimlikleri silinir (DOM çakışması olmaz).
- `copyPlainText(text, { masked, toast })`: önceden maskelenmiş metni yeniden
  maskelemeden yazar; pano yoksa yedeğe düşer.
- `assets/icons.js` → `eye`, `eyeOff`, `copy`; `assets/commands.js` → `share`
  grubu ve iki komut. Ray düğmeleri `#privacyCopyBtn`, `#shareCopyBtn`.
- Test: birim **5.403**, gizlilik **42**, şema 648, akış 458; UI denetimi 0
  bulgu, CSS ölü 0.
- **Sınır değişmedi:** Tanınmayan özel adlar, adres ve plaka maskelenmez;
  rapor yazdırma/PDF bu moddan etkilenmez (mod açıkken uyarı görünür).

## v2.868 — Gizli kopya: paylaşırken kişisel veriler maskelenir

### KULLANICI NE GÖRECEK
- **Ayarlar → Görünüm → “Paylaşım gizliliği”** bölümüne **Gizli kopya** düğmesi
  geldi (varsayılan kapalı). Açıkken sayfadan kopyaladığınız metinde **bilinen
  kişi/kurum adları, telefon, TCKN, IBAN ve e-posta** maskelenir.
- Aynı kişi her yerde **aynı takma adı** alır (`K1`, `K2`…); böylece metni
  paylaştığınız kişi kişiler arasındaki ilişkiyi izleyebilir, gerçek adı görmez.
- Mod açıkken ekranın sol altında kalıcı **“Gizli kopya açık”** göstergesi
  durur; **Kapat** düğmesi modu kapatır.
- Uygulamanın kendi kopyalama düğmeleri de maskeler: iş yükü özeti, çalışma
  notu, kısa özet, okuma metni ve sağ tık **Kopyala**.
- İş yükü sayfasına **Gizli yazdır** düğmesi geldi: mahkeme, dosya no ve kayıt
  adlarını maskeleyerek tek sayfalık özet yazdırır; belge **resmî rapor
  değildir** uyarısını taşır.
- **Sınır (dürüstçe):** Deşifre metnindeki **tanınmayan özel adlar**, adres ve
  plaka maskelenmez; paylaşmadan önce metni gözden geçirin. Tarih ve sayılar
  korunur. Maskeli metin **kayda ve rapora yazılmaz**; yalnız panoya ve gizli
  yazdırmaya gider.
- **Rapor yazdırma/PDF bu moddan etkilenmez.** Mod açıkken rapor yazdırılırsa
  kullanıcı uyarılır; resmî rapor olduğu gibi yazdırılır. Maskeli rapor
  yazdırması ayrı bir sürümün konusudur.

### TEKNİK
- Yeni saf modül `assets/privacy.js`: rol tabanlı **deterministik** takma adlar
  (`K1…K4`, `B1`, `E1`, `MAHKEME-1`, `DOSYA-1`, `SİCİL-1`, `KAYIT-01`), Türkçe
  küçük harfte **uzunluk korumalı** eşleşme, tam sözcük sınırı, TCKN sağlaması,
  telefon/IBAN/e-posta desenleri.
- `copy` olayı belge düzeyinde yakalanır; `text/plain` **ve** `text/html`
  birlikte maskelenir. Değişiklik yoksa varsayılan kopya bozulmaz.
- **CSS ile gizleme kullanılmaz:** Chromium ölçümünde `filter:blur()` metni
  bulanık gösterirken panoya **orijinal** metin gidiyordu. Bu yüzden metin
  gerçekten değiştirilir.
- `workloadPrintHtml(c, { masked, mask })` ve `printWorkload(masked)`; kayıt
  adları rapordaki `KAYIT-nn` eşlemesiyle aynıdır.
- Test: yeni `tools/gizlilik-testi.mjs` (38 kontrol), birim testleri 5.391,
  şema 648. Gizli kopya ayarı `localStorage` (`akis.privacyCopy`) ile yalnız
  bu tarayıcıda saklanır.

## v2.867 — İş yükü ekranı: iki sütun, haftalık hız, en uzun bölümler, özet/yazdır

### KULLANICI NE GÖRECEK
- **İki sütun (≥1200 px):** solda karar + bugün + ölçüm + dayanak; sağda son 7
  gün, kalan iş, en uzun bölümler, dağılım. Dar ekranda tek sütun.
- **Son 7 gün grafiği:** günlük karar sayısı; süre yalnız ölçülen günlerde.
  Karar yoksa bölüm kaybolmaz, nedenini söyler.
- **En uzun kalan bölümler (ilk 10):** satıra basınca o bölüme gider.
- **Kısayol:** `I` inceleme, `K` kalan iş listesi.
- **Özeti kopyala:** panoya metin özeti (kalan iş, teslim, bugün, dağıtım).
- **Yazdır:** tek sayfalık özet belgesi (kayıt tablosu dâhil); uygulama kabuğu
  yazdırılmaz, açılır pencere engellenirse neden söylenir.
- **Geriye dönük tahmin:** “Ölçüm öncesi … · bugünkü hızla ≈ 12 sa (tahmin)”.

### TEKNİK
- `weeklyPace`/`weeklyPaceHtml`, `longestRemaining`/`longestRemainingHtml`,
  `workloadSummaryText`, `workloadShortcut`, `workloadPrintHtml`, `printWorkload`,
  `openSegmentTarget`; iki sütun `wl-main`/`wl-side`.
- Yazdırma ayrı belge: `@media print` bütçesi zorlanmadı; XSS kaçışı testte.
- Testler: birim 5375 (41 yeni), şema 648.

## v2.866 — Kayıt satırından işe gir; günlük hedef kayıtlara bölündü

### KULLANICI NE GÖRECEK
- **Kayıt satırı tıklanabilir:** “Aldatılmak.m4a.mp4” satırına basınca İnceleme
  açılır ve o kaydın **ilk kalan bölümüne** gider. Satır sonundaki **›** bunu
  gösterir; bölümü olmayan kayıtta kayıt açılır ve nedeni söylenir.
- **“Bugün dağıtımı”:** Bugünkü 101 bölüm kayıtlara bölünür
  (“Aldatılmak 41 · Serkan 3 37 · sena 1 18 …”). En büyük kalan payı alır;
  toplam hedefe tam eşittir. Bölümlenmemiş kayıt dağıtıma girmez.

### TEKNİK
- `openRemainingTarget(id)` + `firstRemainingIndex(m)`; tıklama belge düzeyinde
  `[data-open-remaining]` ile karşılanır; `goToSegmentWhenReady` ortak yol
  (çakışma “git”i de aynı yolu kullanır).
- `todaySplit(c, t)`: en büyük kalan yöntemi, tam sayı, hedefe eşit;
  `shortRecordName` çip adını kısaltır.
- `remainingListHtml`: satır `<button class="wl-rem-row">`, `aria-label`,
  `›` işareti.
- Testler: birim 5334 (11 yeni), şema 648.

## v2.865 — Ölçüm öncesi satırı tarihsiz kararlarda boş kalmaz

### KULLANICI NE GÖRECEK
- “Nasıl hesaplandı?” içindeki **Ölçüm öncesi** satırı, eski onayların tarihi
  yoksa “647 bölüm · **tarihi yok** · süresi ölçülmedi” yazar. Tarih varsa tek
  gün (“18.12.2026”) veya aralık (“17.12.2026 – 18.12.2026”).
- Önce tarih alanı boş kalıyordu: “647 bölüm ·  · süresi ölçülmedi”.

### TEKNİK
- `beforeWhen(pace)`: tarih yok → “tarihi yok”; tek gün/aralık biçimi.
- Testler: birim 5323 (3 yeni), şema 648.

## v2.864 — Kalan iş çubukları ilerlemeyi gösterir; ölçüm öncesi görünür

### KULLANICI NE GÖRECEK
- **Kayıt çubukları artık ilerleme:** dolu (yeşil) kısım karara bağlanmış
  bölüm, boş kısım kalan. Önce “kalan işin payı” doluyordu; 10 saatlik kayıt
  tamamlanmış gibi görünüyordu.
- Her satırda **“%31 tamamlandı · kalan 620 bölüm”**; fareyle üzerine gelince
  **son karar tarihi**.
- **“Ölçüm öncesi” satırı:** bu sistemden önce yapılan onayların süresi
  kaydedilmedi; ama sayısı ve tarihi görünür
  (“647 bölüm · 18.12.2026 · süresi ölçülmedi”).
- Karar kartında **“İncelemeye git →”** düğmesi.
- **Ölçüm yokken “≈ 0 dk” yazmaz:** “—” ve “süre tahmini için ölçüm gerekir”.
- 1–59 saniyelik süreler “0 dk” değil **“45 sn”**.

### NEDEN
- Çubuk rengi (mavi) ilerleme çubuğuyla aynıydı ve “kalan işin payı”nı
  gösteriyordu; en büyük kalan kayıt tam dolu görünüyordu.

### TEKNİK
- `materialRemaining`: `done`, `lastReviewDay`; `workPace`: `beforeCount`,
  `beforeFrom/To`; `remainingByMaterial`: `donePct`.
- `remainingListHtml`: `.wl-rem-done` ilerleme çubuğu, `aria-label`, satır
  ipucu; ölçüm yoksa `—`.
- `workDurationText`: <60 sn → “N sn”.
- Testler: birim 5320 (22 yeni), şema 648.

## v2.863 — Gün sınırı yerel saate göre; gün başı boş durumu

### KULLANICI NE GÖRECEK
- **Gece yarısından sonra yapılan onaylar “bugün” sayılır.** Karar zamanı
  dosyada UTC yazılıyor, gün kovası yerel gündü; Türkiye saatinde 00:00–03:00
  arası kararlar “dün”e düşüyordu. Artık yerel güne yazılıyor.
- **Gün başı:** “Bugün etkin çalışma ölçülmedi” yerine **“Bugün henüz
  çalışılmadı”**; sıfır ses satırı (“Karara bağlanan ses 0 dk”) gösterilmiyor.
- Yeni güne geçişte gördüğünüz sayılar doğru: gün 15’e indi, hedef 101’e
  düştü, bitiş 27.12’ye kaydı, kapasite “gün sürüyor”dan “ölçüldü”ye geçti.

### TEKNİK
- `localDayKey(iso)`: UTC damgayı yerel `YYYY-MM-DD`ye çevirir; `dateToday()`
  ile aynı takvimi kullanır.
- `inWorkWindow`, `workDayStats`, `workPace.dated`, `todayPlan` bu anahtarı
  kullanır (önce `slice(0,10)` UTC gününü alıyordu).
- Testler: birim 5299 (9 yeni), şema 648.

## v2.862 — Son teslim durumu doğru yazılır

### KULLANICI NE GÖRECEK
- **Tarih girilmemişse “Yetişiyor” denmez:** “Tarih girilmedi — ≈ 26 sa iş
  kaldı” yazar ve nedeni söyler. Tarih yokken yetişip yetişmediği hesaplanamaz.
- **Geçmiş tarih:** “Süre geçti” ve “Son teslim 3 gün önce geçti”. Önce
  “Son teslime -3 gün var” gibi eksi gün görünüyordu.
- **Teslim bugünse:** “Son teslim bugün”.
- Sayılar değişmedi; yalnız karar cümlesinin sözü düzeldi.

### TEKNİK
- `workVerdict`: `daysLeft == null` → nötr ton + “Tarih girilmedi”;
  `daysLeft < 0` → “Süre geçti”; `dueText()` eksi/ sıfır günü düzgün yazar.
- Testler: birim 5290 (8 yeni), şema 648.

## v2.861 — Bilgi ikonları: etikete yapışmıyor, ekran okuyucu adı var

### KULLANICI NE GÖRECEK
- Başlıklardaki ⓘ işareti artık metne yapışmıyor. Kopyalayınca
  “Okuma konforu**i**” değil, **“Okuma konforu”** çıkıyor.
- Her ⓘ ikonunun ekran okuyucu adı var (ipucunun ilk cümlesi) ve düğme
  rolünde. Ekran okuyucu “i” demiyor, ne olduğunu söylüyor.
- Görünüm ve ipuçları değişmedi.

### TEKNİK
- 22 `.info-i` (14 `app.js` + 8 `index.html`): eksik `role="button"` ve
  `aria-label` eklendi; ad ipucunun ilk cümlesinden üretildi.
- `.info-i` → `user-select:none` (kopyalama metne katmaz).
- Testler: birim 5279 (5 yeni), şema 648.

## v2.860 — Yazım birliği: “Yetişiyor — …” ve %39

### KULLANICI NE GÖRECEK
- İş yükü karar cümlesinde tire sözcüklere yapışmıyor:
  **“Yetişiyor — ≈ 26 sa 55 dk iş kaldı”** (önce “Yetişiyor—≈”).
- Yüzde işareti her yerde sayıdan **önce**: Özet’teki “KONTROL 39%” → “%39”;
  konuşmacı karşılaştırmasındaki “Spektral benzerlik 45%” → “%45”.
- “Bölümlenmemiş aralık” sayısı birim taşıyor: **1491 (adet)**.

### TEKNİK
- `#statChecked` ve `vc-sim` biçimi `%N`; karar cümlesinde `<b>` ile tire
  arasına boşluk. Sayıların anlamı değişmedi.
- Testler: birim 5274 (2 yeni), şema 648.

## v2.859 — Boşluk sesi dinleme süresi sayılır; bölümlenmemiş kayıt süre dışı

### KULLANICI NE GÖRECEK
- **Bölümlenmemiş aralıklar artık şişmiyor.** Karar hızı (1 dk sese 28 dk iş)
  boşluğa uygulanmıyor; boşluk **dinleme süresi (1×)** olarak ekleniyor. Canlı
  ekranda 1 dk 43 sn sessizlik “48 dk iş” görünüyordu; artık ~2 dk.
- **Hiç bölümlenmemiş kayıt süre tahminine girmiyor.** Böyle bir kayıtta karar
  yoktur; süre uydurulmaz. Karar cümlesinde ve kayıt listesinde
  “N kayıt bölümlenmedi (süre dışı)” yazar; satırda “önce bölümleme gerekir”.
- **Kayıt listesi doğru okunuyor:** “0 bölüm · 0 sn ses” yerine değerlerin
  KALAN olduğu yazıyor (“kalan 620 bölüm · 22 dk 50 sn ses · 6 dk 57 sn
  bölümlenmemiş”).
- **Dayanak satırı:** “Bölümlenmemiş ses … · dinleme (1×)” ve
  “bölümlenmemiş ses dinleme süresi olarak eklendi; karar süresiyle çarpılmaz”.

### NEDEN
- v2.857’de boşluk sesi kalan işe katıldı ama hız (RTF) ile çarpıldı. RTF,
  karar başına yazma/düzeltme yükünü içerir; sessizliğe uygulanınca 28 kat
  şişme oldu (canlı ölçüm: 1 dk 43 sn → 48 dk).

### TEKNİK
- `materialRemaining`: `total` (kayıttaki bölüm sayısı).
- `remainingWork`: `unsegmentedSec` / `unsegmentedCount` ayrı; `gapSec` yalnız
  bölümlenmiş kayıtların iç boşlukları.
- `completionEstimate`: `remainingSec = audioSec × RTF × factor + gapSec`
  (boşluk 1×). Aralık, günlük **ses** hızlarından üretilir (`workDayStats.audioSec`).
- `remainingByMaterial`: bölümlenmemiş kayıtta `estimateSec: null` (“süre dışı”).
- Testler: birim 5272 (14 yeni), şema 648.

## v2.858 — İş yükü sayfası: tek karar, tek başlık, çubuklar

### KULLANICI NE GÖRECEK
- **Sayfa tek soruyla açılıyor: “Yetişiyor musun?”** Yanıt tek cümle:
  *“Yetişiyor — ≈ 26 sa 55 dk iş kaldı”*. Altında son teslim, kaç günde
  biteceği ve günde ne kadar gerektiği yazıyor.
- **Bugünün hedefi aynı kartta.** Çubuk hedefi aşınca taşmıyor; hedef işareti
  geride kalıyor ve “%277 · hedefin 2,8 katı” görünüyor. “Bugün etkin çalışma”
  ile “Karara bağlanan ses” ayrı iki sayı olarak duruyor.
- **Ölçüm şeridi:** toplam ses, kayıt, bölüm, onay, kalan bölüm, kapsam —
  her biri kendi kartında.
- **“Nasıl hesaplandı?” katlanır bölümü:** hız, örneklem, aralık, günlük
  kapasite ve bölümlenmemiş ses. Üç uzun dipnot artık rakamların arasında
  değil; sayfa ilk bakışta okunuyor.
- **Kalan iş kayıt bazında oransal çubuklarla:** hangi kayıt ne kadar yer
  kaplıyor, altında bölüm sayısı ve ses süresi.
- **Kontrol dağılımı tek %100 çubuk + efsane:** %38 onay, %57 hiç dokunulmadı
  bir bakışta. Küçük paylar “%0” değil “<%1” yazıyor.
- **Sayfa başlığı üç kez yazılmıyor.** Her genişlikte tek görünür başlık var
  (dar ekranda sayfa başlığı, geniş ekranda üst şerit başlığı).
- **Durum çubuğu hiçbir genişlikte kesmiyor.** 1440 px’te 6/6 öğe kırpılıyordu
  (`sbCheck` 717→681 px); artık sığmayan öğe alt satıra iner. Çok dar ekranda
  yalnız vazgeçilebilir öğeler gizlenir; eksik dökümü kısa yazılır, tamamı
  ipucunda ve listede.
- **Model boyutları Türkçe ondalıkla:** “17,0 MB”, “1,51 GB”.

### TEKNİK
- `workDecisionHtml` / `workVerdict` / `controlDistributionHtml` /
  `remainingListHtml` eklendi; `todayPlanHtml` hedef işaretli çubuk yazar
  (`barPct` + `scale`).
- `workloadSummaryHtml`: yinelenen panel başlığı kaldırıldı; sıra karar →
  ölçüm → dayanak → kalan iş → dağılım → ayrıntı.
- “Bitti” kararı ölçüm yeterliliği beklemez (tamamlanmış dosya “ölçüm
  sürüyor” demiyordu).
- Durum çubuğu: `.statusbar` her genişlikte sarar; `.sb-item` artık
  `normal/visible/clip`; `≤640` px’te ses/bölüm/geri al/dosya adı gizlenir.
- CSS borcu 0 (ölçüm: `tools/css-borcu.mjs`); UI denetimi yeni bulgu 0.
- Testler: birim 5258 (22 yeni), şema 648, akış 458.

## v2.857 — İş yükü tahmini ölçüm penceresine bağlandı; boşluk sesi kalan işe girdi

### KULLANICI NE GÖRECEK
- **Tahmin artık kendi ölçümünüzle uyumlu.** Hız, yalnız etkin sürenin tutulduğu
  günlerde karara bağlanan bölümlerden hesaplanır. Böylece “5,4 sa çalıştım,
  318 bölüm bitirdim” derken sayfanın “8 sa 30 dk kaldı” demesi gibi çelişki
  kalkar; süre gerçekçi (daha uzun) çıkar.
- **Bölümlenmemiş ses de sayılıyor.** Bölümlerin arasında kalan aralıklar
  dinlenmeden dosya kapanmadığı için kalan süreye eklenir ve ayrı satırda
  yazar. Hiç bölümlenmemiş bir kayıt artık “bitti” sayılmaz.
- **“Bugün etkin çalışma” gerçek süreyi yazar**; yanında “Karara bağlanan ses”
  ayrı görünür. İki sayı artık birbirine karışmaz.
- **İlerleme yüzdesi 100’de kesilmez:** hedefin 2,8 katı yaptıysanız %278
  görürsünüz. Çubuk %100’de durur.
- **Aralık:** iki ve daha çok ölçüm günü varsa tahmin “6 sa – 11 sa” gibi aralık
  olarak verilir. Tek günde aralık uydurulmaz; “tek ölçüm günü” yazar.

### NEDEN
- v2.844’te hız, “etkin süre / dinlenmiş ses” olarak tanımlandı. Ancak payda
  bütün onayları, pay ise yalnız ölçüm başladıktan sonraki süreyi alıyordu.
  Ölçüm öncesi onayların süresi 0 sayıldığı için hız olduğundan küçük, tahmin
  iyimser çıkıyordu (gerçek ekranda 3 kat fark).
- Kalan iş yalnız bölüm sürelerini topluyordu; dosya süresinin %15’i (bölümler
  arası aralıklar) hesap dışıydı. Ürün kuralı bu aralıkların dinlenmesini
  istiyor.

### TEKNİK
- `workPace`: `workWindowStart` (ölçülen ilk gün) + `reviewedAt` penceresi;
  karar tarihi hiç olmayan eski dosyada pencere kurulamaz, `undated` ile
  bildirilir ve hız tüm onaylara göre hesaplanır.
- `materialRemaining` / `remainingWork`: `gapSec`, `gapCount`, `listenSec`;
  tahmin `listenSec` üzerinden. `remainingByMaterial` boşluk sesini de taşır.
- `completionEstimate`: `rangeSec` (günlük karar hızlarının en dar/en geniş
  değeri), “bitti” koşulu boşluk sesini de kapsar.
- `todayPlan`: `todayWorkSec` (`work.days`) + sınırsız `pct` + `barPct`.
- `matDurationSec`: `duration || durationSec` (v3 kanonu).
- Testler: birim 5236 (21 yeni), şema 648.

## v2.856 — İş yükü boş durumunda sıradaki adım düğmesi

### KULLANICI NE GÖRECEK
- Henüz ölçülecek veri yokken **“İş yükü”** sayfası artık yalnız nedeni
  yazmıyor; **sıradaki adıma götüren düğme** de var.
- Dosya yokken **“Yeni dosya oluştur”** ve **“Paketten yükle”**; künye
  eksikken **“Künyeyi tamamla”**; künye tamamsa **“Delil ekle”** görünür.
- Böylece boş sayfa bir çıkmaz olmaktan çıkar; kullanıcı nereden devam
  edeceğini tek tıkla görür.

### NEDEN
UI denetimi (`ui-denetim --kati`) İş yükü boş durumunda “sonraki adım düğmesi
yok” bulgusu verdi. Sayfa nedeni açıklıyordu ama eylem sunmuyordu.

### TEKNİK
- `workloadSummaryHtml` boş dalı `nextStep(c)` ile **tek kaynaktan** düğme
  üretir; metin/görünüm uygulamanın geri kalanıyla aynı kuraldan gelir.
- `.workload-panel .landing-actions` için dar kapsamlı aralık kuralı eklendi.
- `tools/ui-denetim.mjs` boş-durum taraması artık **pasif/gizli ray
  düğmelerini atlar**; erişilemeyen görünüm ölçülmez. Böylece “rapor” diye
  iş yükünün ölçülmesi yanlış pozitifi kalktı.
- Birim test altyapısı: sahte IndexedDB **her işleme ayrı `tx`** verir;
  eşzamanlı işlemlerin birbirinin tamamlanma işleyicisini ezmesi (ara sıra
  `deleteBlob` asılı kalması) giderildi. 8/8 ve 3/3 ardışık koşum kararlı.
- Birim testi: 7 yeni kontrol (dosya yok / boş taslak / künye tamam).
- Birim 5200 → **5207**; şema 648; akış 458.

## v2.855 — Yazım kuralı netleşti: duyulduğu gibi, TDK'ye çevrilmez

### KULLANICI NE GÖRECEK
- `gidiyom`, `yapacam`, `gelcem` gibi **ağız söyleyişleri duyulduğu gibi**
  yazılır; standart Türkçeye çevrilmez.
- **“Ortografik”** = Türk alfabesi ve yazı işaretleri; IPA/phonetik alfabe
  kullanılmaz. TDK yazımı yalnız sözcüğün **yerleşik yazılı biçimi** için
  geçerlidir (ör. `selamünaleyküm` tek kelime); söylenişi değiştirmek için değil.
- Bir sözün **Arapça/Fransızca kökenli** olması **dil değişimi değildir**:
  ölçüt köken değil, sözün Türkçede yerleşik olmasıdır.

### NEDEN
v2.854 notundaki “söyleyiş phonetik olarak yazılmaz” cümlesi “ağız standart
Türkçeye çevrilir” gibi anlaşılabiliyordu. Projenin kendi standardı verbatimdir:
`çu-`, `çuuğ-` örnekleri duyulan sesi korur; tekrar ve kendini düzeltme
silinmez. Kullanıcı haklı olarak itiraz etti.

### TEKNİK
- `docs/STANDARTLAR.md` §6.2 yazım kuralı eklendi; yardım metni “ağız
  duyulduğu gibi kalır”; v2.854 sürüm notu ve CHANGELOG cümlesi düzeltildi.
- Birim 5200, şema 648, akış 458.

## v2.854 — “Dil değişimi” işareti Türkçe kalıp sözleri kapsamaz

### KULLANICI NE GÖRECEK
- **Gözlem işareti “dil değişimi”** ve metin etiketi **[dil değişimi]**
  ipuçlarına sınır yazıldı: Türkçeye yerleşmiş selamlama ve kalıp sözler
  (`selamünaleyküm`, `aleykümselam`, `alo` gibi; TDK'de madde) bu işarete
  **girmez**.
- Raporun gösterim anahtarındaki “Gözlem işaretleri” satırı da aynı sınırı
  yazar.
- Yazım kuralı: **duyulduğu gibi** verbatim (Türk alfabesi); ağız söyleyişi
  standart Türkçeye çevrilmez.

### NEDEN
Kullanıcı örneği: “Selamun Aleyküm” satırları “dil değişimi (farklı dil/lehçe)”
olarak işaretlenmişti. Bu, raporun GÖZLEM sütununa ve gözlem sayacına yanlış bir
“dil değişimi” bulgusu yazıyordu. Aynı söz bir satırda işaretli, diğerinde
değildi.

### TEKNİK
- `OBS_DEFS.foreignLanguage` `hint` + `reportHint`; `[dil değişimi]` etiket
  ipucu; `docs/STANDARTLAR.md` §6.2 notu.
- Testler: gözlem ipucu, metin etiketi ipucu ve rapor anahtarı aynı sınırı
  taşımalı.
- Birim 5200, şema 648, akış 458.

## v2.853 — İş yükü sayfası kayar; bölüm sırası önem sırasına girdi

### KULLANICI NE GÖRECEK
- **İş yükü sayfası artık kayıyor.** Önceden uzun içerik kesiliyordu (kaydırma
  kuralı yalnız Özet'te vardı). “Kontrol dağılımı” ve “Ayrıntılı iş yükü” de
  erişilebilir.
- **Bölüm sırası önem sırasına göre:** Tamamlanma tahmini → Bugün → Ölçülen
  iş yükü → Kontrol dağılımı → Ayrıntılı iş yükü.
- Özet, Dosya, Deliller ve Süreç aynı kaydırma kuralını kullanır; **İnceleme**
  bölünmüş çalışma alanı olarak kendi panelleriyle kayar.

### NEDEN
Kullanıcı: “dashboard scroll yapılabiliyor ama iş yükü yapılmıyor; hangisi
doğru?” Tek kural: **belge sayfaları kayar, çalışma alanı iç panelleriyle
kayar.** İş yükü'nde kural eksikti.

### TEKNİK
- `#view-workload.active { overflow-y:auto; overflow-x:hidden;
  overscroll-behavior:contain; scrollbar-gutter:stable }`.
- `workloadSummaryHtml`: tahmin ve Bugün metriklerden ÖNCE; ölçümler “Ölçülen
  iş yükü” başlığı altında.
- Testler: tasarım (kaydırma kuralı) + akış (gerçek Chromium'da
  `overflowY === 'auto'`).
- Birim 5195, şema 648, akış 458.

## v2.852 — Özet ve İş yükü: tek büyük cevap + metrik kartları

### KULLANICI NE GÖRECEK
- **Özet:** Teslim paneli artık bir **hero**: “16 gün kaldı” büyük yazı,
  yanında son teslim tarihi; tarihler tek satırda; kontrol sayaçları altta.
- Dört sayaç kartı **bağlam** verir: “1687 kaldı”, “772 bölüm karara bağlandı”.
- **İş yükü özeti** çip yığını değil, dört **metrik kartı**: Kontrol, Kalan
  bölüm, Tahmini süre, Bugün; her birinin altında bağlam satırı.
- **İş yükü sayfası:** “Tahmini süre ≈ 3 sa 17 dk” büyük hero; yanında tahmini
  bitiş, ölçülen hız ve günlük kapasite; altında **Kalan iş (kayıt)** liste
  olarak. **Bugün** hero + ilerleme çubuğu.
- Sayılar artık çip değil: çipler yalnız durum/dağılım etiketi (Onaylandı,
  Anlaşılmadı, Belirsiz…).

### NEDEN
Kullanıcı: “neye bakacağımı şaşırıyorum; ne ne kadar önemli belli değil”.
Her sayı aynı görsel ağırlıktaydı. Artık sıra: **hero → metrikler → bölümler →
ayrıntı**.

### TEKNİK
- Yeni pano dili (yalnız Özet/İş yükü kapsamında): `.dash-hero`,
  `.dash-metric`, `.dash-metrics`, `.dash-bar`, `.dash-section`, `.dash-list`,
  `.dash-note`.
- `deliveryPanelHtml`, `workEstimateHtml`, `todayPlanHtml`, `workloadMiniHtml`,
  `workloadSummaryHtml` yeniden yazıldı.
- Stat kartlarına bağlam satırı (`#statSegmentsSub`, `#statCheckedSub`);
  “TOPLAM SÜRE” uzun değeri için `is-text` punto.
- Ölçülemeyen kapsam metrikte “—”, nedeni ipucunda.
- Birim 5195, şema 648, akış 457.

## v2.851 — İş yükü ayrı sayfa; Özet'te mini özet

### KULLANICI NE GÖRECEK
- Sol raya **İş yükü** sayfası eklendi: ölçülen iş yükü, tamamlanma tahmini,
  **Bugün**, kontrol dağılımı ve katlanır ayrıntılar bir arada.
- **Özet** kısaldı: yalnız dört sayılık **İş yükü özeti** (kontrol, kalan bölüm,
  tahmini süre, bugün) ve **İş yükü →** bağlantısı kalır.
- Tahmin yine yalnız bilirkişi ekranındadır; rapora yazılmaz.

### NEDEN
İş yükü paneli Özet'i uzatıyordu; ölçüm/tahmin ayrı bir çalışma alanı hak
ediyor, Özet ise "neredeyim, sırada ne var" sorusuna odaklanmalı.

### TEKNİK
- `views.js`: `workload` görünümü (rota `is-yuku`, sıra 45, ikon `clock`).
- `commands.js`: `view.workload` komutu (kısayol yok; Alt+6 Süreç'te kalır).
- `index.html`: yeni `#view-workload` bölümü + rayda düğme; `#workloadPanel`
  Özet'ten taşındı; `#workloadMini` eklendi.
- `renderWorkloadPage`, `workloadMiniHtml`, `renderWorkloadMini`.
- `OVERVIEW_DASHBOARD_SELECTORS`: `#workloadPanel` → `#workloadMini`.
- Birim 5195, şema 648, akış 457.

## v2.850 — Kontrol paneli katmanlı; Özet'e amaç satırı

### KULLANICI NE GÖRECEK
- Rapor ekranındaki Kontrol panelinde yalnız **Engelleyen eksikler** açık
  gelir; **Uzman kontrolü gerekli** ve **İyileştirme önerileri** başlık + sayı
  olarak katlanır (chevron). Tıklayınca açılır.
- Özet başlığının altında sabit amaç satırı: “Dosya, teslim, ilerleme ve iş
  yükü tek bakışta; ayrıntılar kendi sayfalarında.”

### NEDEN
Kontrol paneli uzundu; çıktıyı durduran maddeler öne çıkmalı, diğerleri
gürültü yapmamalı.

### TEKNİK
- `readinessRowsHtml`: engelleyen grup açık `div`; uzman/öneri `<details>`.
- CSS: katlanır başlık, chevron, odak halkası.
- `.welcome-purpose` (Özet amaç satırı).
- Birim 5189, şema 648, akış 457.

## v2.849 — Bugün: günlük hedef ve bugünkü ilerleme

### KULLANICI NE GÖRECEK
- İş yükü panelinde yeni **Bugün** bölümü:
  - **Bugün karara bağlanan** bölüm sayısı,
  - **Bugün etkin çalışma** süresi,
  - **Günlük hedef** (son teslimden otomatik),
  - **Bugünkü ilerleme %** ve **hedefe kalan**.
- Hedef = `(kalan + bugün bitirilen) / son teslime kalan gün`; gün içinde
  kaymaz, ilerleme yüzdesi anlamlı kalır.
- Son teslim tarihi yoksa hedef **üretilmez**, nedeni yazılır. Elle ayar yoktur.

### NEDEN
“Ne zaman bitiririm” sorusuna ek olarak “bugün ne yapmalıyım” sorusu.

### TEKNİK
- `todayPlan(c)` (saf): bugünkü kararlar `reviewedAt` tarihinden sayılır; hedef
  kalan günden hesaplanır.
- `todayPlanHtml(c)`: çipler + açıklama; iş yükü paneline eklendi.
- Birim 5182, şema 648, akış 457.

## v2.848 — Kayıt kartında kalan süre; iş yükü ayrıntısı katlanır

### KULLANICI NE GÖRECEK
- Her ses kaydının kartında, kontrol oranının yanında **≈ 35 dk** gibi kalan iş
  tahmini. Aynı ölçülen hızdan hesaplanır; yeterli ölçüm yoksa çip çıkmaz.
- Özet → İş yükü panelinde **karar sayıları açık** kalır (tahmin + kontrol
  dağılımı); emek, zorluk ve kapsam **“Ayrıntılı iş yükü”** başlığı altında
  katlanır. Tek tıkla açılır.
- Böylece Özet kısalır; önemli sayılar ilk bakışta görünür.

### TEKNİK
- `audioStatusZoneHtml`: kalan ses × RTF → `head-est` çipi.
- `workloadSummaryHtml`: emek/zorluk/kapsam `<details class="wl-details">`
  içinde; tahmin ve kontrol dağılımı açık.
- CSS: `.head-est`, `.wl-details` (token tabanlı; CSS borcu 0).
- Birim 5170, şema 648, akış 457.

## v2.847 — Bilgi mimarisi: Özet sadeleşti, Süreç tek harita

### KULLANICI NE GÖRECEK
- **Özet** artık yalnız “neredeyim, sırada ne var” sorusunu yanıtlar: teslim,
  dört sayaç, **Sıradaki adım** kartı (tek adım + ilerleme), iş yükü/tahmin,
  dosya özeti.
- Sekiz satırlık akış listesi **Özet'ten kaldırıldı**; tam harita (ne yapılır,
  çıktı, karar kapısı) **Süreç** sayfasında. Aynı bilgi iki yerde tekrarlanmıyor.
- **Hızlı erişim** gerçek kısayollar: Delil ekle · İncelemeye git · Rapora git.
  (Dosya düzenleme zaten sayfa başlığında var.)
- Sıradaki adım engelliyse kart **altın çerçeve** ile işaretlenir; **Aç →**
  düğmesi ilgili ekranı açar.

### NEDEN
Kullanıcı: “Süreç diye de bir sayfamız mı var, özet kısmında da var; hangisi
nerede görünmeli?” Aynı sekiz adım hem Özet'te hem Süreç'te vardı.

### TEKNİK
- `index.html`: `workflow-list` yerine `flowNext` kartı; hızlı erişim üç eylem.
- `renderFlowSteps`: yalnız sıradaki adımı doldurur (`PROCESS_STAGE_META`
  başlığı/açıklaması); tamamlanınca “Tüm adımlar tamam”.
- Kullanılmayan `.workflow-step` stilleri kaldırıldı; `.flow-progress` korundu;
  `.flow-next` eklendi. CSS borcu 0.
- Testler yeni yapıya göre güncellendi.
- Birim 5165, şema 648, akış 457.

## v2.846 — Tahmin: gün sürerken kapasite şişmiyor

### KULLANICI NE GÖRECEK
- Günlük kapasite **tamamlanmış günlerin** ortalamasından hesaplanır.
- Gün sürerken bugünün kısmi süresi kapasite sayılmaz; yalnız bugün varsa
  “bugünkü ölçüm 0,3 sa (gün sürüyor)” diye işaretlenir.
- Böylece sabah 15 dakika çalışınca bitiş tarihi yanlışlıkla haftalar sonrasına
  atılmaz. Tamamlanmış gün yoksa 4 saat varsayılan olarak kullanılır ve yazılır.

### NEDEN
v2.845'te günlük kapasite tüm günlerin ortalamasıydı; bugünün kısmi toplamı
ortalamayı aşağı çekip bitiş tarihini şişiriyordu.

### TEKNİK
- `measuredDailyHours`: önce bugünden önceki günler (≥10 dk) ortalanır; yoksa
  bugünkü ölçüm `partial: true`; hiçbiri yoksa `4 saat (varsayılan)`.
- Panel metni kısmi ölçümü “gün sürüyor” diye yazar.
- Birim 5165, şema 648, akış 457.

## v2.845 — Tahmin tamamen otomatik: günlük gereken süre ve kayıt bazında iş

### KULLANICI NE GÖRECEK
- **“Yetişmek için günde ≈ X yeter”** satırı: kalan iş, son teslime kalan güne
  bölünür ve ölçülen günlük kapasitenizle karşılaştırılır. Elle ayar yok.
- **“Kalan iş (kayıt)”** satırı: hangi ses kaydının ne kadar süreceği, uzun olan
  önce olacak şekilde yazılır (en çok 8 kayıt + “… +N kayıt”).
- Özet ekranı açıkken süre ölçümü kaydedildikçe **panel kendiliğinden tazelenir**
  (30 sn'de bir); sayfa yenilemek gerekmez.
- Tahmin yine yalnız bilirkişi ekranındadır; rapora yazılmaz.

### MATEMATİK (eklenen)
- `gereken günlük süre = kalan iş süresi / son teslime kalan gün`
  (son teslim bugünse kalan işin tamamı; geçmişse “gecikti”).
- `kayıt tahmini = kayıt kalan sesi × RTF × zorluk oranı`.

### TEKNİK
- `completionEstimate` → `requiredDailySec`.
- `remainingByMaterial(c, rtf, factor)`: kayıt bazında kalan iş, tahmini süreye
  göre azalan sıralı.
- `flushWorkTime`: Özet görünümü açıksa `renderWorkload(c)` çağırır.
- Birim 5162, şema 648, akış 457.

## v2.844 — Dashboard: ölçülen hıza göre tamamlanma tahmini

### KULLANICI NE GÖRECEK
- Özet → İş yükü panelinde yeni **Tamamlanma tahmini** bölümü:
  - **Ölçülen hız:** “1 dk ses → 2,3 dk çalışma”
  - **Kalan ses** ve **kalan bölüm**
  - **Tahmini süre:** “≈ 3 sa 17 dk”
  - **Tahmini bitiş:** “2 gün · 23.12.2026”
  - **Son teslime göre:** “16 gün var; bu hızla yetişir” veya “yetişmeyebilir”.
- Tahmin uydurma bir hızla değil **sizin ölçülen hızınızla** yapılır. Etkin
  çalışma süresi yalnız deşifre ekranında, sekme görünürken ve boşta sayılmadan
  ölçülür (son girdiden 120 sn geçtiyse ve ses çalmıyorsa işlemez).
- Yeterli ölçüm yoksa tahmin üretilmez; **eksiği yazar** (ör. “4 dk daha etkin
  çalışma · 3 dk daha dinlenmiş ses · 5 bölüm daha”).
- Bu bir **tahmindir**, garanti değildir ve **rapora yazılmaz** (şimdilik yalnız
  bilirkişi ekranında).

### MATEMATİK
- `hız (RTF) = etkin çalışma süresi / karara bağlanmış ses süresi`
- `tahmin = kalan ses × RTF × zorluk oranı`
- `zorluk oranı = kalan bölüm yoğunluğu / dinlenmiş bölüm yoğunluğu`
  (ses dakikasına düşen bölüm sayısı; 0,7–1,6 arasında sınırlı)
- `gün = ceil(tahmin / günlük kapasite)`; günlük kapasite ölçülen günlerin
  ortalaması, ölçüm yoksa 4 saat varsayılan.

### TEKNİK
- `work` alanı (şema + normalize): `{ activeSec, days, updatedAt }`.
- `initWorkTracking`: etkinlik dinleyicileri + 5 sn tick; 120 sn boşta eşiği;
  ses çalıyorsa etkin sayılır; 30 sn’de bir kaydedilir.
- `workPace`, `remainingWork`, `measuredDailyHours`, `completionEstimate`,
  `workDurationText`, `workEstimateHtml` (saf; test edilir).
- Birim 5155, şema 648, akış 457.

## v2.843 — Rapor tarihi bugünü izler; künye temiz

### KULLANICI NE GÖRECEK
- **Rapor ekranını açtığınızda rapor tarihi bugüne güncellenir.** Her gün elle
  tarih girmek gerekmez; künyedeki “erken teslim” ile ekrandaki “kalan gün” aynı
  güne bakar.
- Tarihi **elle yazarsanız sabitlenir**; otomatik güncelleme ezmez. Alanı
  boşaltırsanız yeniden bugünü izler.
- **UYAP'a gönderilmiş** ve **arşivli** dosyada tarih değişmez.
- Künyede artık **parantezli hesap açıklaması yok**: “28 gün erken” yazar.
  Dayanak ekranda (dashboard notu ve ipucu) açıklanır; mahkeme belgesi kendi
  hesabını anlatmaz.
- Tarih değiştiğinde tek bildirim çıkar: “Rapor tarihi: 21.12.2026”.

### NEDEN
Kullanıcı: “rapor tarihini elle girmek manuel iş; rapor ekranına giriyorsam rapor
alacağım demektir” ve “mahkemeye parantez içinde rapor tarihine göre demek saçma”.

### TEKNİK
- `report.dateManual` (şema + normalize); `syncReportDateToday(c)` (saf):
  elle sabitlenmiş, UYAP'a gönderilmiş ve arşivli dosya hariç bugüne çeker.
- `switchView('report')` → `syncReportDateOnOpen()`; değiştiyse persist + bildirim.
- `#reportDate` alanı elle düzenlenirse `dateManual` kurulur.
- Künye değeri sade; dayanak dashboard ipucu/notunda.
- Birim 5130, şema 648, akış 457.

## v2.842 — Teslim tarihleri: kalan gün ile erken teslim ayrıldı

### KULLANICI NE GÖRECEK
- Künyedeki **Erken teslim** satırı dayanağını yazar:
  `28 gün erken (rapor tarihine göre)` veya `… (UYAP gönderimine göre)`.
- Dashboard'da rapor tarihi eskimişse not çıkar: “Rapor tarihi 09.12.2026
  (12 gün önce). Künyedeki ‘erken teslim’ bu tarihe göre hesaplanır; raporu
  bugün teslim edecekseniz rapor tarihini güncelleyin.”
- Özet kartındaki **ÇÖZÜMLENEN** etiketi **BÖLÜM** oldu: 2470 metin bölümü
  sayısıdır; “Çözümlendi (makine)” ile karışmıyordu.
- “Kalan iş”, “Belirsiz” ve “Onay oranı” ipuçları yeni kurala göre yazıldı.

### NEDEN
Kullanıcı: dashboard “16 gün kaldı” derken künye “28 gün erken” diyordu; ikisi
çelişiyor gibi görünüyordu. Aslında farklı sorular: kalan gün **bugüne** göre
canlıdır; erken teslim **rapor tarihine** göre sabittir. Rapor tarihi 09.12'de
kaldığı için 28 çıkıyordu.

### TEKNİK
- `deliveryInfo` → `uyapDay` (erken teslimin dayanağı).
- `deliveryReportDateNote(info)` (saf): rapor tarihi eski + UYAP yoksa açıklama.
- `reportIdentityParts`: erken teslim değerine dayanak eki.
- `index.html`: özet kartı “ÇÖZÜMLENEN” → “BÖLÜM”.
- Birim 5125, şema 648, akış 457.

## v2.841 — Belirsiz okumalar hizalı mini tablo

### KULLANICI NE GÖRECEK
- Deşifre tablosunun altındaki “Belirsiz okumalar” notu artık tek satırda “·” ile
  zincirlenmiyor; **hizalı mini tablo** olarak basılıyor:
  `BÖLÜM · ZAMAN · 1. OKUMA · 2. OKUMA · SEÇİLEN`
- Her satır bir bölüm; iki okuma yan yana; seçim yoksa `seçilmedi`.
- Tablo yalnız belirsiz okuma varsa çıkar. HTML/DOCX/UDF aynı tabloyu basar.
- Değerler değişmedi; yalnız hizalandı.

### NEDEN
Kullanıcı: uzun okumalarda tek satırlık not okunmuyordu
(`… · … — … · …`). Belirsizlik gizlenmiyordu ama gözle karşılaştırmak zordu.

### TEKNİK
- `ambiguousSegmentNotes` → `ambiguousTableModel(m, format)`:
  `headers`, `rows`, `widths`, `timeCols`. Üç yazıcı aynı modeli kullanır.
- `REPORT_TEXT.ambiguousChosenNone = 'seçilmedi'`.
- Testler: birim testleri ve üç çıktı tutarlılığı (Senaryo 62) güncellendi.
- Birim 5120, şema 648, akış 457.

## v2.840 — Belirsiz okumada seçim zorunlu değil

### KULLANICI NE GÖRECEK
- “Belirsiz okuma” işaretlediğiniz bölümde **iki okumayı yazdıysanız** bölüm
  **tamam** sayılır: yüzde 100'e ulaşır, “Kontrol tamam” görünür.
- **“Seçilen” alanını doldurmak zorunlu değil.** Metne hangi okumayı yazdıysanız
  onu seçin; emin değilseniz boş bırakın — rapor `(seçilen: seçilmedi)` yazar.
- Hiç okuma yazmazsanız bölüm eksik kalır (“belirsiz okumada okuma girilmedi”).
- Rapor cümlesi duruma uyar: seçim varsa “seçilen okuma metne yazılmıştır”;
  seçim yoksa “iki okuma da yazılmış, hangisinin doğru olduğu kayıttan kesin
  olarak anlaşılamamıştır”.

### NEDEN
Kullanıcı: “bu belirsiz olanları da seçemedim; tek bir okuma vereceğim, belki
ikinci bir duyduğum belirsiz bir şey.” v2.837 seçimi koşul yapmıştı; seçemeyen
uzmanın dosyası kalıcı %99'da kalıyordu. Oysa v2.805 seçimi zorunlu kılmıyordu.
Artık ölçüt “okuma yazıldı mı”; seçim yalnız metinle durumu eşler.

### TEKNİK
- `isFinalSegmentReview` / `pendingBreakdown`: `ambiguous` → `reading1/2` veya
  `chosen` doluysa tamam; seçimsiz olan `ambiguousUnchosen` olarak ayrı sayılır.
- `narrativeFacts`, `narrativeReviewedCount`, `reviewStatusSentences`,
  `recordStatusText`, `limitsMeasuredLines`, `limitationsBriefText` aynı ölçütü
  kullanır; rapor cümlesi seçim durumuna göre değişir.
- Rapor kapısı: yalnız “okuma girilmedi” eksik sayılır; seçimsiz belirsiz okuma
  “uzman kontrolü” hatırlatmasıdır, çıktıyı kilitlemez.
- Birim 5119, şema 648, akış 457.

## v2.839 — Kilit cümlesi kapıyla aynı şeyi söyler

### KULLANICI NE GÖRECEK
- Eksik inceleme uyarısı artık **kilidin gerçek durumunu** söyler:
  - Kontrol bekleyen / yeniden dinlenecek / makine çıktısı varsa:
    “Rapor çıktısı kilitli.”
  - Yalnız **seçimsiz belirsiz okuma** kaldıysa: “Rapor çıktısı kilitli değil;
    bu bölümler raporda ‘seçilmedi’ olarak yazılır.”
- Böylece “kilitli” denip çıktı alınabilen ya da tersi durumlar olmaz.

### NEDEN
v2.838'de kilit cümlesi bütün eksiklerde aynıydı. Oysa seçimsiz belirsiz okuma
**uzman kontrolü** sayılır ve çıktıyı **kilitlemez** (v2.805: seçim zorunlu
değildir; rapora “seçilmedi” yazılır). Kilidi kuran: kontrol bekleyen, yeniden
dinlenecek, makine çıktısı ve zaman çakışması.

### TEKNİK
- `unreviewedWarningText(allSegs, target, { locked })`; çağıran
  `readinessSummary(reportReadiness(c)).blocking > 0` değerini verir.
- Testler: kilitli ve kilit yok cümleleri ayrı ayrı sınanır.
- Birim 5113, şema 648, akış 457.

## v2.838 — Rapor kilidi: kaç bölüm, hangi durumdan

### KULLANICI NE GÖRECEK
- “Rapor öncesi kontrol” satırı eksiği **türlere ayırır**:
  `1689 bölüm eksik: 1600 çözümlendi (makine) · 80 kontrol bekliyor ·
  9 belirsiz okumada seçim yok. İlk eksik: KAYIT-2 00:06:04.076 – 00:06:04.587 ·
  Belirsiz okuma (seçim yok). Rapor çıktısı kilitli.`
- Böylece kilit **tek bir bölümden sanılmaz**; hangi işin kaldığı görülür.
- “Belirsiz okuma” yerine **“belirsiz okumada seçim yok”** yazar: eksik olan
  durum değil, **seçimdir**.

### NEDEN
Kullanıcı bildirimi: “1689 bölümün incelemesi tamamlanmadı (… Belirsiz okuma:
"koyukları" / "oyukların" (seçilen: seçilmedi))”. Cümle tek bir bölümü örnek
gösterdiği için kilit o bölümden sanılıyordu; asıl neden 1689 bölümün henüz
karara bağlanmamış olmasıydı.

### TEKNİK
- `pendingSummaryText`: makine çıktısı “çözümlendi (makine)”, seçimsiz belirsiz
  okuma “belirsiz okumada seçim yok”.
- `unreviewedWarningText(allSegs, target)`: özet + “İlk eksik: …” + “Rapor
  çıktısı kilitli.” — saf fonksiyon, test edilir.
- `isReviewed` = `isFinalSegmentReview`: inceleme kuralı **tek kaynak**
  (sayaç, filtre, rapor kapısı ve rapor metni aynı yanıtı verir).
- Birim 5110, şema 648, akış 457.

## v2.837 — Belirsiz okuma ilerleme yüzdesini düşürmüyor

### KULLANICI NE GÖRECEK
- **Belirsiz okuma** işaretlediğiniz bölümde **okumayı seçtiyseniz** bölüm
  **denetlenmiş** sayılır ve ilerleme yüzdesine girer; yüzde **100'e** ulaşabilir.
- Seçim **yapmadıysanız** bölüm eksik kalır; yüzde düşük görünür ve rapor
  hazırlık listesinde “Belirsiz okumada seçim yok” olarak çıkar.
- Rapor yine **“Onaylandı” yazmaz**; `Belirsiz okuma: "…" / "…" (seçilen: …)`
  yazar. Onay ile kontrol ayrı şeylerdir.
- Üst bilgi ve ilerleme ipucu yeni tanımı söyler.

### NEDEN
Kullanıcı: “bunları belirsiz yapınca %99'a düşüyor.” Sayaç yalnız “Onaylandı” ve
“Anlaşılmadı”yı sayıyordu; oysa seçimi yapılmış belirsiz okuma rapor tarafında
(v2.763) zaten çözülmüş sayılıyordu. İki yer çelişiyordu: rapor “Bölümlerin
tamamı dinlenerek incelenmiştir” derken ekran %99'da kalıyordu. Bu, uzmanı
belirsizliği gizlemeye (Onaylandı demeye) itiyordu.

### TEKNİK
- `isReviewed`: `approved` · `inaudible` · (`ambiguous` **ve** `chosen` dolu).
- Ölçüt `pendingBreakdown` (v2.763) ve rapor `reviewStatusSentences` ile aynı.
- `isHumanApprovedReview` değişmedi: belirsiz okuma onay değildir.
- Yardım ekranındaki bozuk başlık (`</p>h3>…`) düzeltildi.
- Birim 5104, şema 648, akış 457.

## v2.836 — İsteğe bağlı “İÇİNDE OLDUĞU SATIR” sütunu

### KULLANICI NE GÖRECEK
- Rapor alanları → **Bulgular deşifre tablosu** sütunlarında yeni bir sütun:
  **İÇİNDE OLDUĞU SATIR**. **Varsayılan kapalı**; açmadıkça raporun görünümü
  ve genişliği değişmez.
- Açıldığında iç içe satırda ana satırın **zaman aralığını** yazar
  (ör. `00:00:10.000 – 00:00:20.000`), serbest satırda `—` koyar.
- **Kod (B012) değil aralık** yazılır: NO sütunu varsayılan kapalı olduğu için
  koda başvurmak okuyucuyu yanıltırdı.
- Kayıtta hiç iç içe satır yoksa sütun **açık olsa bile çizilmez**; boş sütun
  tabloyu daraltmaz.
- Sütunun sırası “Sütun sırası” panelinden değiştirilebilir, genişliği elle
  ayarlanabilir. Üç çıktı (HTML/DOCX/UDF) aynı sütunu basar.

### NEDEN
Ek rapor isteyen merciler “hangi satırın içinde” bilgisini satır bazında
görmek isteyebilir. Açıklama gösterim anahtarında var (v2.835); bu sütun
isteyene kanıtı satırında verir. Varsayılan kapalı olduğu için mevcut
raporların görünümü değişmez.

### TEKNİK
- Şema: `REPORT_COLUMN_TABLES.segments` → `parentRow` (ZAMAN’dan sonra);
  `REPORT_COLUMN_LABELS.segments.parentRow` = “İÇİNDE OLDUĞU SATIR”; ağırlık 14;
  `REPORT_COLUMN_DEFAULT_OFF.segments` = `['segmentNo', 'parentRow']`.
- `segmentReportTable` satırı 10 hücreye çıktı; `parentRow` hücresi ana satırın
  `tcRange` değeridir. `segmentHeadersObs` yedek başlık listesi güncellendi.
- `segmentHiddenColumns`: iç içe satır yoksa sütun gizlenir (kullanıcı ayarına
  dokunulmaz; satır eklenince kendiliğinden gelir).
- Sütun sırası göçü: yeni sütun listenin sonuna eklendiği için eski varsayılan
  sıra “özel sıra” sanılıyordu; göç artık sona eklenen yeni sütunları tanıyor.
- Birim 5098, şema 648, akış 457.

## v2.835 — Rapor: “iç içe satır” gösterim anahtarında sade dille

### KULLANICI NE GÖRECEK
- Raporun **Deşifre gösterim anahtarı** bölümünde, “Teknik terimler” tablosuna
  **İç içe satır** satırı eklendi: zaman aralığı başka bir satırın aralığının
  içinde kalan satırın ne demek olduğu sade dille yazılı.
- Metin: “Zaman aralığı başka bir satırın aralığının içinde kalan satır. O söz,
  aralığı kapsayan satırda konuşan kişi konuşurken söylenmiştir. Kapsayan satır
  bölünmemiş, sözü olduğu gibi bırakılmıştır; iki kişinin sözü ayrı satırlarda
  gösterilir.”
- Deşifre tablosunun **hücreleri, sütunları ve metni değişmedi**. Açıklama B
  numarası istemez (NO sütunu varsayılan kapalı).
- Üç çıktı (HTML/DOCX/UDF) aynı satırı basar.

### NEDEN
Kullanıcı: “baktıkları zaman aptal bile anlayabilmeli.” Tabloda bir satırın
zaman aralığı başka bir satırın içinde kalınca okuyucu “bu satır neden ayrı”
diye soruyordu. Açıklama GÖZLEM hücresine sığdırılsaydı sütun iki satır daha
uzayacak, tablo şişecekti; ayrı sütun ise çoğu satırda boş kalacaktı. Bu yüzden
açıklama raporun kendi sözlüğüne, tablo okunurken başvurulan yere yazıldı.
“Üstteki satır” denmedi: ikinci karşılığın ana satırı hemen üstünde olmayabilir.

### TEKNİK
- `recordSectionDefs().notationKey` → “Teknik terimler (sade açıklama)” tablosuna
  bir satır. HTML, DOCX ve UDF aynı modelden beslendiği için tek yerden üç çıktı.
- Tablo hücresi (`segObsText`) ve deşifre metni değişmedi; veri aynı kaldı.
- Birim 5091, şema 648, akış 457.

## v2.834 — Eşzamanlı bölüm: zaman sırası, aralıktan hedef, kenar toleransı

### KULLANICI NE GÖRECEK
- Ana konuşmacı susmadan araya giren karşılıkları **arka arkaya** ekleyebilirsiniz:
  A–B işaretle → **E** → metni yaz → sonraki karşılık için yine A–B işaretle → **E**.
  Satırı yeniden seçmek gerekmez; hedef, A–B aralığını **kapsayan ana bölümden**
  bulunur. Seçim başka satırda kalsa da işlem doğru yere gider.
- Karşılıklar **zaman sırasında** listelenir. Sonra eklediğiniz karşılık öncekinin
  önüne geçmez; bölüm numaraları (B012/B013) ve rapor sırası zamana göre kalır.
- İç içe satırlar listede **girintili** görünür ve `↳` rozeti taşır; ana satırda
  **⇥ N** rozeti kaç karşılık duyulduğunu söyler.
- Karşılık ana bölümün **ilk veya son kelimesinde** başlıyorsa (A tam bölüm başına
  düşerse) işlem artık durmaz: kenara değen aralık kabul edilir.
- Aralık bölümün dışına **0,1 sn'ye kadar** taşıyorsa ana bölümün sınırına çekilir
  ve bildirimde söylenir; daha büyük taşmada işlem durur ve **Böl (S)** önerilir.
- Ana bölümün tamamıyla **aynı aralık** reddedilir (aynı aralık iki satır olamaz).
- Ana bölüm bölünür veya birleştirilirse iç içe satırların bağı kopmaz; kapsayan
  satıra yeniden bağlanır.
- Ana bölümün metni, sınırları ve onayı yine korunur; deşifre metni, süre, onay ve
  rapor verisi değişmez.

### NEDEN
Kullanıcı bildirimi: “S1 konuşurken S2 kısa karşılık veriyor; iki karşılığı
işaretliyorum ama ikinci yaptığım sıra olarak öne geliyor, bazen ikincisini
yapamıyorum, bazen de aralık içinde olduğu hâlde ‘içinde olmalı’ uyarısı çıkıyor.”
Üç ayrı hata vardı: (1) yeni satır her zaman ana bölümün **hemen** ardına
ekleniyordu; (2) hedef **seçili** satırdan alınıyordu ve ilk eklemeden sonra seçim
yeni satıra geçtiği için ikinci işlem yanlış bölümü hedefliyordu; (3) ana bölümün
kenarına 0,02 sn içinde değen aralık “iç içe değil” sayılıp reddediliyordu.

### TEKNİK
- `insertSimultaneousSegment`: hedef `resolveSimultaneousParent` ile **aralıktan**
  bulunur (seçili satır aralıkla örtüşüyorsa öncelikli, değilse aralığı kapsayan en
  dış bölüm). `SIMULTANEOUS_EDGE_TOL = 0,1 sn`; taşma sınıra çekilir ve `clamped`
  olarak döner. Aynı aralık `sameRange` ile reddedilir. Satır, başlangıç zamanına
  göre yerleştirilir; ana bölüm kimliği `parentId` olarak yazılır.
- `nestedSegMap` (saf): `parentId` ile bağ, eski kayıtta zaman kapsamasından türetim;
  derinlik ve çocuk sayısı. Liste girintisi `--nest-depth` değişkeniyle.
- `splitSegmentAt` / `mergeSegmentWithNext`: çocuk bağları kapsayan yarıya/ birleşik
  satıra taşınır; kimlik boşa düşmez.
- `nestedOverlapPair`: `parentId` hızlı yolu (zaman kapsaması yedek).
- Şema: `segment.parentId` (boş = serbest satır). `emptySegment` + `normalizeSegment`
  birlikte; bilinmeyen alan kuralı bozulmaz.
- Eski düğme ipuçları ve bildirim “ana bölüm ikiye ayrıldı” diyordu; v2.789
  davranışına uyduruldu.
- Birim 5088, şema 648, akış 457.

## v2.833 — Yeniden çözümleme bitince metin alanına odaklan

### KULLANICI NE GÖRECEK
- **Alt+Ç** ile başlattığınız bölüm çözümlemesi bitince deşifre metni
  alanı **kendiliğinden odaklanır** ve imleç metnin sonuna gelir. Hemen
  yazmaya başlarsınız; fareyle metne tıklamak gerekmez.
- Odak başka bir yazma alanındaysa, bir pencere açıksa veya siz başka bir
  bölüme geçtiyseniz **odak çalınmaz**.
- Fare menüsünden (**⋮ → ↻ Bu aralığı çözümle**) başlatılan çözümlemede
  odak değişmez; mevcut davranış korunur.
- Deşifre, onay, ölçüm ve rapor verisi değişmez.

### NEDEN
Alt+Ç ve Ctrl+Enter ile akış klavyeye taşındı; kalan son fare adımı,
çözümleme bitince metin alanına tıklamaktı. Bu adım yalnız klavyeden
başlatılan çözümlemede kaldırıldı; fare kullanıcısının odağı korunur.

### TEKNİK
- `retranscribeSegment(materialId, index, opts)` üçüncü parametre aldı.
  Alt+Ç `{ focusText: true }` geçirir; menü yolu geçirmez.
- `shouldFocusTextAfterRetranscribe(activeSeg, index, activeTag, dialogOpen)`
  saf kararı eklendi. `focusActiveTextarea(m, { atEnd: true })` odağı verir
  ve imleci sona alır.
- Birim testine 9 karar, tasarım testine 4 statik kontrol eklendi.

## v2.832 — Yeniden çözümleme onayı yalnız korunacak metinde

### KULLANICI NE GÖRECEK
- `Alt+Ç` veya “↻ Bu aralığı çözümle” artık **her metin varken** onay
  sormuyor. Metin yalnız makine çıktısıysa ve durum **Kontrol bekliyor**
  ise iş doğrudan başlar; bir `Enter` daha kalkar.
- Onay yine şu durumlarda sorulur: metin **elle düzenlenmiş** (yazılmış /
  geçmişi var), **onaylanmış**, **anlaşılmadı / yeniden dinle / belirsiz
  okuma** kararı verilmiş veya **ikinci göz önerisi** var.
- Geri alma, ilerleme şeridi, hedefli tazeleme ve “önceki bölüm çözümlemesi
  tamamlanmadı” uyarısı aynen korunur. Deşifre, ölçüm ve rapor verisi
  değişmez.

### NEDEN
Sorunlu bölümde metin genellikle makine çıktısıdır ve “Kontrol bekliyor”
durumundadır. Bu metni yeniden çözümlemek için her seferinde onay sormak,
`Alt+Ç` kazancını geri alıyordu. Onay yalnız gerçekten korunacak metin
(insan eli değmiş veya insan kararı verilmiş) varsa gerekli.

### TEKNİK
- `retranscribeNeedsConfirm(s)` saf kararı eklendi: boş metin, yalnız makine
  metni, `pending`/`machine` durumu onay istemez; `textRev>0`, geçmiş,
  `proposal` ve insan kararları (`approved`, `inaudible`, `relisten`,
  `ambiguous`) onay ister.
- `retranscribeSegment` onay bloğu bu kararı kullanır; `oldText` yalnız
  metin geçmişine yazmak için kalır.
- Birim testine 12 karar, tasarım testine 4 statik kontrol eklendi. Akış
  testi değişmedi (elle düzenlenmiş metin örneği onay yolunu sınar).

## v2.831 — Metin alanından Ctrl+Alt+1…9 ile konuşmacı ata

### KULLANICI NE GÖRECEK
- Deşifre metni alanında yazarken **Ctrl+Alt+1…9** (Mac’te
  **Cmd+Alt+1…9**) aktif bölüme o sıradaki konuşmacıyı atar. Odak metin
  alanında kalır; yazmaya ara vermek gerekmez.
- Böylece “metinden çık → Alt+1/2 → metne geri dön” adımı kalkar.
  `Alt+1…9` metin alanında çalışmadığı için ayrı kombinasyon kullanılır.
- Yalnız deşifre metni alanında ve **Serbest / Düzenle / İncele**
  modlarında çalışır. **Oku** ve **Zaman** modlarında kapalıdır. AltGr
  karakterleriyle karışmaması için **AltGraph** durumu elenir.
- Atama anında liste ve detay yerinde güncellenir; ses yeniden
  çözümlenmez. Deşifre metni, onay ve rapor verisi değişmez.

### NEDEN
Ctrl+Enter onay adımını kaldırdı; kalan darboğaz konuşmacı atamasıydı.
Bilirkişi metni düzeltirken konuşmacıyı değiştirmek isterse önce metinden
çıkıyor, `Alt+1/2` basıyor ve geri dönüyordu. Ctrl+Alt+1…9 bu üç adımı tek
kombinasyona indirir.

### TEKNİK
- `handleSegKey` içinde **Ctrl/Cmd+Alt+1…9**, `dataset.key === 'text'` olan
  metin alanında `assignSpeakerHotkey(m, n-1)` çağırır. Mevcut atama yolu
  kullanılır; yeni veri yolu yoktur.
- `getModifierState('AltGraph')` ile AltGr elenir. Metin alanı `title`
  ipucu, yardım ekranı ve klavye listesi güncellendi.
- Tasarım testi kısayolun kapsamını ve AltGraph korumasını; akış testi
  gerçek Chromium’da atamayı ve odağın metinde kalmasını denetler.

## v2.830 — Metin alanından Ctrl+Enter ile onayla ve sonrakine geç

### KULLANICI NE GÖRECEK
- Deşifre metni alanında yazarken **Ctrl+Enter** (Mac’te **Cmd+Enter**)
  aktif bölümü onaylar ve sonraki bölüme geçer.
- Böylece “metni düzelt → satıra tıkla → 1’e bas → ↓’ye bas” yerine tek
  hareket yeter: **Ctrl+Enter**. Sorunsuz bölümde de `1` + `↓` yerine
  **Enter** onaylar ve ilerler.
- Kısayol yalnız deşifre metni alanında çalışır; **Oku** ve **Zaman**
  klavye modlarında karar üretmez. Metin değiştiyse durum yine **Kontrol
  bekliyor** olur; onay bilirkişinindir, ikinci göz kullanamaz.
- Metin alanının üst ipucu artık “Düzenleme · Ctrl+Enter onayla · F8 oynat ·
  Esc çık” yazar. Deşifre, ölçüm ve rapor verisi değişmez.

### NEDEN
Alt+Ç ile yeniden çözümleme fare menüsünden kurtuldu; kalan en yavaş adım
metni düzeltip onaylamaktı. Metin alanındayken `1` harf olarak yazılıyor,
kullanıcı önce satıra tıklamak veya Esc’ye basmak zorunda kalıyordu. Ctrl+Enter
bu iki adımı tek kısayola indirir ve onaydan sonra sıradaki bölüme geçer.

### TEKNİK
- `handleSegKey` içinde **Ctrl/Cmd+Enter**, `dataset.key === 'text'` olan
  metin alanında `approveActiveSegment(m)` çağırır. Serbest/Düzenle/İncele
  modlarında açıktır; Oku ve Zaman modlarında kapalıdır.
- Metin alanı ipucu ve yardım ekranı klavye listesi güncellendi.
- Tasarım testi kısayolun kapsamını ve ipucu metnini; akış testi gerçek
  Chromium’da onay ve bildirim yolunu denetler.

## v2.829 — Alt+Ç ile aktif bölümü yeniden çözümle

### KULLANICI NE GÖRECEK
- Bölüm satırını seçip **Alt+Ç** basınca, sağ tık/⋮ menüsündeki
  **“↻ Bu aralığı çözümle”** çalışır. Fareyle menü açıp öğe aramak gerekmez.
- Dinle → sorun varsa **Alt+Ç** → metni düzelt → **1** ile onayla akışındaki
  iki fare adımı kalkar. Onay sorusu, geri alma, alttaki ilerleme şeridi ve
  yalnız o bölümü tazeleme aynen korunur.
- Kısayol metin alanında yazarken çalışmaz; **Alt+1…9** gibi klavye moduna
  bağlıdır. Bölüm menüsü ipucunda ve yardım ekranındaki klavye listesinde
  görünür.
- Deşifre, onay, ölçüm ve rapor verisi değişmez.

### NEDEN
Bilirkişi akışı “dinle → onayla → aşağı geç; sorun varsa sağ tık → çözümle →
metni düzelt → onayla” biçiminde. Sorunlu bölümde her seferinde fareyle menü
açmak, 400+ bölümlü dosyada elle işlem yükünü artırıyordu. Alt+Ç, mevcut
menü eylemini klavyeye taşır; yeni bir veri yolu veya otomatik karar eklemez.

### TEKNİK
- `handleSegKey` içinde **Alt+Ç** (`e.key === 'ç' || e.key === 'Ç'`) aktif
  bölüm için `retranscribeSegment(m.id, idx)` çağırır; `e.repeat` ile tuş
  basılı tutulunca iş çoğalmaz.
- Menü öğesine `aria-keyshortcuts="Alt+Ç"`, bölüm ⋮ düğmesine ipucu, yardım
  ve alt klavye listesine satır eklendi.
- Tasarım testi yeni kısayolun tanımını, tekrar korumasını ve yardım/ipucu
  metinlerini denetler. Akış testi 453/453 (Alt+Ç onayı ve iptali gerçek Chromium’da).

## v2.828 — Son bölüme dönüş, metin alanı kayması ve yükseklik hatırlama

### KULLANICI NE GÖRECEK
- **Sürüm güncellemesi veya sekme yenilemesinden sonra** son çalıştığınız bölüm
  etkin kalır ve **liste doğrudan o bölüme kaydırılır**. Sayfa/liste başına
  dönmez; etkin satır görünür alanda açılır.
- **Deşifre metnine tıklayınca alan artık kaymaz.** “Düzenleme · F8 oynat ·
  Esc çık” ipucu için üst satırda **yer ayrılır**; ipucu görünür olduğunda
  metin alanı aşağı zıplamaz.
- **Metin alanı yüksekliği gerçekten hatırlanır.** Kulakçıktan ayarladığınız
  yükseklik bölüm değişince, yazarken ve sayfa yenilendikten sonra korunur.
  “Deşifre metni” etiketine **çift tık** yüksekliği sıfırlar.
- Deşifre, onay, ölçüm ve rapor verisi değişmez.

### NEDEN
- Açılışta etkin bölüm işaretleniyordu ama liste/ana alan o satıra
  kaydırılmıyordu.
- Düzenleme ipucu `display:none` ile gizlenip odakta görünür olunca üst satır
  yüksekliği değişiyor, metin alanı kayıyordu.
- `syncTextEditor` her çizimde/tuş vuruşunda satır içi yüksekliği siliyordu;
  bu yüzden kaydedilen yükseklik uygulanıyor gibi görünse de hemen
  kayboluyordu. Sabit yükseklik artık `data-ta-fixed` ile korunur.

## v2.827 — Bölüm silme ve arka plan güncellemeleri de sayfayı yenilemez

### KULLANICI NE GÖRECEK
- **Bölümü sil** artık tüm kayıt kartını/oynatıcıyı yeniden kurmaz. Yalnız
  bölüm listesi, sağ panel, durum bölgesi ve sayaçlar tazelenir; **oynatıcı,
  dalga ve oynatma konumu yerinde kalır**. “Bölüm N silindi. Ctrl+Z ile geri
  alınabilir.” bildirimi çıkar.
- **Önceki bölümleri geri yükle** de aynı şekilde yalnız bölüm listesini ve
  durumları tazeler; oynatıcı yeniden kurulmaz.
- **Arka planda gömülü metadata okuması** artık çalışırken tam kart çizmez;
  yalnız durum satırı ve açık “Kayıt kökeni” paneli güncellenir. Deşifre
  yazarken kendiliğinden sayfa yenilenmesi olmaz.
- **Bölme, birleştirme, çoğaltma ve toplu onay** sonrası kart başlığındaki
  kontrol oranı ve sol kayıt satırı da yerinde tazelenir; tam kart çizilmez.
- **Yeniden çözümleme** bitince değişen bölüm satırı kısa süre vurgulanır
  (hareket azaltma ayarında animasyon yok). Değişiklik sayfa yenilemeden
  fark edilir.
- Liste yeniden çizilse bile **seçili bölüm işareti** korunur.
- Deşifre, onay, ölçüm ve rapor verisi değişmez.

### NEDEN
Yeniden çözümleme v2.826’da hedefli hâle gelmişti; ancak **bölüm silme** ve
**önceki bölümleri geri yükleme** hâlâ `renderAudioList()` çağırıyordu. Aynı
şekilde arka plandaki gömülü metadata tamamlama da tam kart çiziyor, kullanıcı
çalışırken sayfa yenilenmiş gibi oluyordu. Bu yollar hedefli tazelemeye
alındı; `renderSegments` de kart başlığındaki kontrol oranını yerinde
güncelliyor.

## v2.826 — Bölüm yeniden çözümlemesi sayfayı yenilemez

### KULLANICI NE GÖRECEK
- Bir bölümü yeniden çözümlediğinizde **sayfa/liste baştan kurulmaz**.
  Yalnız o bölümün **satırı**, kaydın **durum bölgesi**, **filtre sayaçları**
  ve bölüm açıksa **detay paneli** güncellenir.
- **Oynatıcı, dalga formu, metin imleci ve kaydırma konumu yerinde kalır.**
  Ses çalıyorsa çalmaya devam eder; çözümleme bitince metin ve rozetler
  yerinde değişir.
- Filtre/süzgeç açıksa yalnız bölüm listesi (kaydırma korunarak) yeniden
  çizilir; oynatıcı ve metin alanı yine yeniden kurulmaz.
- Yeni metin yine **Kontrol bekliyor** durumuna döner; satırdaki metin,
  “model çıktısı farklı” işareti ve kontrol sayacı anında görünür.
- Deşifre, onay, ölçüm ve rapor verisi değişmez.

### NEDEN
Yeniden çözümleme bitince `renderAudioList()` çağrılıyordu. Bu fonksiyon
kayıt kartını, oynatıcıyı, dalga formunu ve bölüm listesini baştan kuruyordu.
Kullanıcı bunu “sayfa yenilendi” gibi görüyor, oynatma konumu/odağı
kayboluyordu. Artık yalnız değişen yerler tazeleniyor; tam çizim yalnız
filtreli listede ve o da oynatıcıya dokunmadan yapılıyor.

## v2.825 — Model önbelleği korunur, VRAM boşaltılabilir

### KULLANICI NE GÖRECEK
- **Uygulama güncellemesi indirilmiş modeli artık silmiyor.** Service worker
  yalnız eski AKİS kabuk önbelleklerini temizler; konuşma modelinin dosyaları
  `transformers-cache` içinde kalır. Sürüm güncellemesinden sonra model
  yeniden **indirilmez**.
- Model durumu artık iki şeyi ayırır: **“önbellekten yükleniyor”** (dosyalar
  hazır, indirme yok) ve **“indiriliyor”** (gerçekten ağdan geliyor). Dosyalar
  bittikten sonra **“model belleğe alınıyor”** aşaması görünür; bu, GPU/CPU
  oturumunun kurulduğu ve model büyüklüğüne göre sürebilen aşamadır.
- Ayarlar → Model → **Bellekten çıkar**: yüklü modeli bellekten/VRAM’den
  çıkarır. **İndirilmiş dosyalar silinmez**; yeniden çözümlemede önbellekten
  yüklenir. Çözümleme sürerken çıkarma engellenir.
- **Sekme arka plana geçince modeli bellekten çıkar (30 sn)** anahtarı
  eklendi (varsayılan kapalı). Açıksa başka uygulamaya geçince model VRAM’den
  çıkarılır; AKİS’e dönünce model önbellekten yeniden yüklenir. Böylece
  **6 GB VRAM**’de Large model ile llama.cpp/Gemma aynı anda zorlanmaz.
- Başarılı çalışma birimi/duyarlılık (ör. WebGPU · q4) hatırlanır; sonraki
  açılışta önce o denenir. Başarısız fp16 denemesi her seferinde
  tekrarlanmaz.
- Deşifre metni, onaylar, ölçümler ve rapor değişmez.

### NEDEN
Service worker’ın `activate` olayı **kendisi dışındaki bütün cache’leri**
siliyordu. Model dosyaları da ayrı bir cache’te (`transformers-cache`)
tutulduğu için her uygulama sürümünde siliniyor, bir sonraki çözümlemede model
yeniden indiriliyordu. Ayrıca arayüz önbellekten yüklemeyi de “indiriliyor”
diye yazdığı için kullanıcı her açılışta indirme olduğunu sanıyordu. Model
dosyaları önbellekte kalsa bile tarayıcı modeli her sayfa açılışında belleğe
alır; bu indirme değildir. Sınırlı VRAM’de llama.cpp/Gemma ile çakışmayı
önlemek için açık “Bellekten çıkar” düğmesi ve isteğe bağlı arka plan
çıkarma eklendi.

## v2.824 — Bölüm çözümlemesinde görünür ilerleme

### KULLANICI NE GÖRECEK
- Bir bölümü **sağ tık → “↻ Bu aralığı çözümle”** ile yeniden çözümlediğinizde
  iş artık **sessizce başlamaz**. Ekranın altında **kalıcı ilerleme şeridi**
  çıkar ve dört aşamayı yazar: **model hazırlanıyor · ses hazırlanıyor · metin
  üretiliyor · kaydediliyor**.
- Model indirilmesi gerekiyorsa **yüzde ve dosya sayısı** aynı şeritte görünür
  (`%42 · 3/7 dosya`). Böylece “model tekrar yükleniyor” görüntüsü açıklanır.
- Seçili model, yüklü modelden farklıysa **başlamadan önce** nedeni söylenir:
  “Seçili model (Orta) yüklü modelden (Küçük) farklı; önce seçili model
  yüklenecek.”
- Bölüm satırında **“çözümleniyor…”** rozeti çıkar; hangi bölümün işlendiği
  listede görünür.
- İş sürerken aynı bölüme **ikinci kez basmak işi bozmaz**; “zaten çözümleniyor”
  uyarısı verilir. Başka bir bölüm çalışıyorsa onun bitmesi beklenir.
- Şerit **Gizle** ile kapatılabilir; iş arka planda sürer ve sonuç bildirimle
  gelir.
- Sayfa iş sürerken yeniden yüklendiyse (çökme veya elle yenileme) sonraki
  açılışta **“Önceki bölüm çözümlemesi tamamlanmadı”** uyarısı çıkar.
- Metin, onay, ölçüm ve kayıt verisi değişmez; yalnız görünürlük ve çift
  başlatma koruması eklendi.

### NEDEN
Sağ tık menüsü tıklamadan hemen sonra kapandığı için eski kod “Çözümleniyor…”
yazısını **artık ekranda olmayan** düğmeye yazıyordu. Model indirmesi veya uzun
bölüm çözümlemesi sırasında kullanıcı hiçbir ilerleme görmüyor, işin başlamadığını
sanıp tekrar basıyordu. Tekrar basma aynı ASR hattında ikinci bir çözümleme
başlatıyordu. Artık iş durumu oturumluk tutulur, ekranın altındaki şeritte ve
bölüm satırında görünür; aynı anda tek iş çalışır.

## v2.823 — Aktarılan söz tırnakla gösterilir

### KULLANICI NE GÖRECEK
- Konuşmacı, daha önce söylenmiş bir sözü (kendi sözü de olabilir) olduğu gibi
  yinelediğinde deşifrede **tırnak içinde** görünür:
  `“Abi ben Cengiz’i seviyorum.”`
- Tırnak, sözün **şimdi söylendiği** anlamına gelmez. Sözün kime ait olduğu,
  alıntıyı çevreleyen **“dedim / dedin / dedi”** fiilinden okunur.
- **Şu ana ait soru ve istek cümleleri tırnaklanmaz.** Dolaylı anlatımda
  (“kabul etti dedi” gibi söz yinelenmiyorsa) tırnak kullanılmaz.
- Etiket menüsünde **“Aktarılan söz (“ ”)”** düğmesi var: seçili sözü tırnak
  içine alır; seçim yoksa imlece `“ ”` yazar, imleci tırnakların arasına bırakır.
- Alıntı birden çok satıra yayılırsa **her satırda tırnak yeniden açılır**;
  satırlar birlikte tek söz sayılır.
- Tırnak açılıp kapanmamışsa **Sıradaki iş** listesinde “Tırnak dengesiz”
  uyarısı çıkar. Uyarı çıktıyı **kilitlemez**; **otomatik düzeltme yapılmaz**.
- Raporun **Deşifre gösterim anahtarı** tablosuna yeni satır eklendi; HTML,
  DOCX ve UDF aynı kuralı basar.
- Veri, mevcut deşifre metinleri, onaylar ve ölçümler değişmez. Tırnak yazımı
  kullanıcıya bırakılır; eski metinler toplu değiştirilmez.

### NEDEN
Deşifrede çıplak yazılan bir alıntı, “bu söz burada, bu muhataba söylendi” diye
okunabiliyordu. Oysa konuşmacı çoğu zaman kendi eski sözünü veya karşı tarafın
başka bir anda söylediği sözü yineliyor. Tırnak, bu zaman farkını görünür kılar;
atıf yine duyulan aktarım fiilinden okunur, uygulama kimin söylediğini tahmin
etmez.

## v2.822 — OKUMA METNİ: deneysel “Sahne” düzeni

### KULLANICI NE GÖRECEK
- **Yeni bölüm yok.** Mevcut **OKUMA METNİ** bölümüne üçüncü bir düzen eklendi:
  **Sahne (blok blok)**.
- Varsayılan düzen değişmedi; raporlar kendiliğinden değişmez.
- İstersen **Rapor → Bölüm ayarları → OKUMA METNİ → Düzen → Sahne** seçersin.
- Sahne, aynı metni konuşma turları hâlinde verir:
  - Konuşmacı, zaman ve süre.
  - Turlar arası ara: `(1,2 sn ara)`.
  - Gözlem etiketleri: `[eşzamanlı]`, `[telefon zili]`, `[fısıltı]`.
  - Onaylanmamışsa durum: `[kontrol bekliyor]`.
- Beğenmezsen mevcut düzeni kullanırsın; tablo ve veri değişmez.
- Metin tabanlıdır: HTML/DOCX/UDF aynı metni basar; UYAP’ta görsel kaybı riski yok.

### TEKNİK
- `readingStyle` üçüncü değer: `scene`; normalize ve ayar seçicisi güncellendi.
- `readingScreenGroups(..., { splitGapSec })`: sahne düzeninde 1 sn üzeri ara
  yeni blok açar; diğer düzenlerde davranış aynı.
- `reportReadingModel` bloklara `durationText` ve `gapText` ekler; süre/ara
  bölüm zaman damgalarından hesaplanır, ölçüm değildir.
- HTML/DOCX/UDF aynı sahne bloğunu basar; `.reading-scene-*` stilleri eklendi.
- Test: birim 5015, rapor 1379, akış 451; yeni testler sahne düzeni, ara/süre,
  gözlem etiketi ve üç çıktı eşitliği.

## v2.821 — Konuşmacı zaman çizelgesi siyah-beyazda da okunur

### KULLANICI NE GÖRECEK
- Raporun Bulgular bölümündeki eski **“Konuşma sırası”** parçasının adı artık
  her yerde **“Konuşmacı zaman çizelgesi”**. Ekran, rapor başlığı, ayar ve
  yardım aynı adı kullanır.
- Açıklama renge bağlı değil: **“dolu blok”**, **“boşluk”** ve **“kesikli
  çerçeve”** yazar. Siyah-beyaz çıktıda da okunur; “renkli blok” veya “kırmızı
  çerçeve” ifadesi geçmez.
- Eşzamanlı konuşma artık **kesikli çerçeve** ile işaretlenir; renkli çıktıda
  da, siyah-beyazda da görünür.
- Bölümün metin alanları ayrı ayrı açılıp kapatılabilir: **Giriş cümlesi**,
  **Okuma açıklaması**, **Kapsam notu**, **Kişi anahtarı**.
- **Okuma açıklaması metni düzenlenebilir.** Boş bırakılırsa varsayılan metin
  yazılır; “↺ Varsayılan açıklama” ile geri dönülür.
- Bölüm yine **varsayılan kapalıdır**; istediğiniz kayıtta açabilir, istediğiniz
  alanı gizleyebilirsiniz. Veri silinmez.
- Kapsam notu açıkken çizelgenin **yeni bir bulgu üretmediği**, dinlemenin
  yerini almadığı ve konuşmacı kimliği tespiti olmadığı yazar.

### TEKNİK
- `REPORT_TEXT.speakerGraphHeading` = `Konuşmacı zaman çizelgesi`;
  `speakerGraphLead` ve `speakerGraphScope` eklendi.
- `speakerGraphImageNote` / `speakerGraphNote` renk adı taşımaz; “sessizlik”
  yerine “konuşma bulunmadığı” yazar.
- Rapor görselinde eşzamanlı çerçeve `#111` + `setLineDash([6,4])`; satır
  çizgileri koyulaştırıldı. Ekran şeridinde de kesikli çizgi.
- `c.report`: `graphLead`, `graphScope`, `graphLegend`, `timelineNote`
  alanları eklendi; normalize ve `freshCase` güncellendi. `timelineNote` dosya
  verisi sayılır (`isEmptyCase`).
- Bölüm ayarlarına metin anahtarları ve açıklama metni kutusu eklendi; üç çıktı
  (HTML/DOCX/UDF) aynı metni basar.
- Test: birim 5009, rapor 1371, akış 448/448; yeni testler ad, renk adı yasağı, aç/kapat,
  özel açıklama ve üç çıktı eşitliği.

## v2.820 — Süzgeç görünür, araç çubuğu okunur

### KULLANICI NE GÖRECEK
- Bölüm listesindeki **süzgeç çipleri artık yalnız ikon değil**: kısa ad ve
  sayı birlikte yazılır (Bekleyen 323, Onaylı 175, Zaman sorunu 2…).
- Bir süzgeç açıkken araç çubuğunun altında **kalıcı şerit** çıkar:
  “Süzgeç açık: konuşmacı S1 · Ahmet — 178 / 498 bölüm gösteriliyor” ve
  **Tümünü göster (498)** düğmesi. Liste neden kısaldı, tek bakışta anlaşılır.
- Konuşmacı süzgeci çipi **178/498** sayısını ve **×** işaretini taşır.
- Araç düğmeleri **Yoğunluk · Sıradaki · Paragraf · Terim** etiketleriyle
  yazılır; ikon tek başına kalmaz.
- Süzgeç ikonları anlam rengi taşır (onay yeşil, bekleyen altın, anlaşılmadı/
  zaman kırmızı); renk tek başına anlam taşımaz, metin de yazılır.
- ≤900 px'te etiketler yer kazanmak için gizlenir; süzgeç şeridi adı ve sayıyı
  yazmaya devam eder.
- Veri, metin, onay ve ölçüm değişmez; süzgeç yalnız görünürlüğü etkiler.

### TEKNİK
- `spkFilterChipHtml` sayı (`n/total`) ve ayrı `×` taşır.
- `segFilterLabel(m)` saf fonksiyon: durum ve konuşmacı süzgecini tek cümlede
  yazar; `syncSegFilterBanner` listeyi yeniden çizmeden şeridi tazeler.
- `data-seg-clear-filters` bütün süzgeçleri kaldırır (durum + konuşmacı).
- `review-layer.css`: `.lbl` görünür, `.n` rozet; anlam renkleri; ≤900 px'te
  etiketler gizlenir. `reading-layer.css`: pasif `seg-tool` metni `--ink`.
- Test: birim `segFilterLabel` (4), akış “filtre çipleri etiketli” + “süzgeç
  şeridi süzgeçle görünür”; tasarım kontrolü. Birim 4993, şema 637.

## v2.819 — Detay odağında bölüm paneli yanında

### KULLANICI NE GÖRECEK
- **⤢ Detayı tam ekran al** açıkken bölüm düzenle paneli bölüm listesinin
  **üstüne binmiyor**; sağda **ayrı sütun** olarak duruyor.
- Liste tam görünür; panel genişliği tutamaçla ayarlanır ve **hatırlanır**.
- Dar ekranda (≤900 px) panel **alt bölüme** iner; yine üstüne binmez.
- Konuşmacılar (Inspector) panelin üstünde açılmaya devam eder.
- Veri, metin, onay ve ölçüm değişmez.

### TEKNİK
- Detay odağı `display:grid`: `minmax(0,1fr) + var(--rv-right, …)`.
- Sabit (`position:fixed`) bölüm paneli kaldırıldı; grid sütunu oldu.
- `@media (max-width:900px)` → tek sütun, panel alt satır (46vh).
- Akış testi: panelin `position` değeri + `detailPanel.right ≤ segmentPanel.left`
  (üst üste binme yok). Birim 4987, akış 440/440, UI 0.

## v2.818 — Detay odağında Konuşmacılar üstte

### KULLANICI NE GÖRECEK
- **⤢ Detayı tam ekran al** açıkken **Konuşmacılar** (Inspector) açılırsa
  bölüm düzenle panelinin **üstünde** açılır; altında kalmaz.
- Konuşmacılar sekmesi ve kartları **tıklanabilir** olur.
- Görünüm dışında veri, metin, onay ve ölçüm değişmez.

### TEKNİK
- Detay odağındaki sabit bölüm paneli `z-index: 1195`; Inspector `100` idi ve
  altında kalıyordu. Inspector `1300`, karartma `1299` yapıldı.
- Test: akış testinde `getComputedStyle` z-index sırası + `elementFromPoint`
  ile tıklanabilirlik; tasarım kontrolü.
- Sürüm tüm yerlerde 2.818.

## v2.817 — Metin alanı yüksekliği hatırlanır; Sınır filtresi

### KULLANICI NE GÖRECEK
- Deşifre metni kutusunun sağ alt **kulakçığından** yükseklik ayarlanır;
  ölçü **hatırlanır**, sonraki bölümlerde ve oturumlarda uygulanır.
- Sıfırlamak için **“Deşifre metni”** etiketine **çift tıkla**.
- Araç çubuğunda **Sınır** filtresi çıkar; yalnız sınır önerisi olan satırları
  listeler.
- Satır rozeti, nabız ve panel odaklaması korunur; hiçbir öneri kendiliğinden
  uygulanmaz.

### TEKNİK
- `TRANSCRIPT_HEIGHT_KEY` (`akis.transcriptHeight`), `transcriptHeightPref`,
  `applyTranscriptHeightPref`, `bindTranscriptHeight`.
- Yükseklik `pointerup/mouseup/touchend/blur` sonrası ölçülür; `setProperty`
  ile uygulanır, `%60 vh` ile sınırlanır; `bindTranscriptHeightReset` etikete
  çift tıkla sıfırlar.
- `SEG_FILTERS` → `boundary`; `CONDITIONAL_FILTERS`, `SEG_FILTER_ICONS`,
  `SEG_FILTER_SHORT`, `segCounts`, `segMatchesFilter`, `navSegment` ve
  `revealSegDetail` güncellendi.
- Test: `[290d]` 8 kontrol, tasarım kontrolleri, akış 437/437, UI 0.

## v2.816 — Sınır önerisi satırda görünür

### KULLANICI NE GÖRECEK
- Böl/bitir önerisi olan satır listede **✂/⇄ Sınır** rozeti ve ince şeritle
  görünür; gözden kaçmaz.
- Rozete tıklayınca panel açılır ve **o öneriye odaklanır**.
- Satır aktifken rozet **bir kez nabız gibi parlar**; hareket azaltma açıksa
  animasyon çalışmaz.
- Bölüm durum satırında **Sınır: Böl / Birleştir** çipi vardır.
- Filtre ve araç çubuğu ikonları daha koyu, daha okunur; hover/odak durumu
  belirgin.
- Hiçbir öneri kendiliğinden uygulanmaz.

### TEKNİK
- `segItemHtml` sınır önerisi parametresi; `has-boundary`, `badge bnd`.
- `segListHtml` öneri eşlemesini bir kez hesaplar; `refreshSegItem` tek satırı
  tazeler.
- `workChipsHtml` → `bnd-chip`; `data-bnd-focus` + `focusBoundaryItem`
  (scrollTop ile mutlak kaydırma; `scrollIntoView` yok).
- CSS: satır işareti, rozet, `bndPulse`, `prefers-reduced-motion`; filtre ve
  araç ikonlarında kontrast artışı.
- Test: tasarım kontrolleri; UI denetimi 0 bulgu.

## v2.815 — Sınır önerisi: böl/bitir için gerekçeli öneri

### KULLANICI NE GÖRECEK
- **⚠ Sıradaki iş** listesinde **Sınır önerisi** satırı çıkar; **Git** paneli
  açar.
- Panel, bölme/birleştirme için **gerekçeli** öneri listeler: “45 sn üstü”,
  “30 sn üstü + durak”, “anlaşılmıyor etiketi + gerçek söz”, “aynı konuşmacıda
  kısa/kırık bölüm”.
- Her satırda **Git / Uygula / Geç** vardır; **hiçbiri kendiliğinden
  uygulanmaz**. “Geç” o öneriyi oturumda gizler.
- Bölme önerisinde **Durak bul** en az **0,8 sn** (45 sn üstü) veya **1,5 sn**
  (30 sn üstü) sessizliği arar ve onay ister.
- “Sıradaki iş” listesinde **Sınır önerisi** satırı görünür.
- Öneri yoksa panel bunu açıkça söyler; karar kullanıcıda kalır.

### TEKNİK
- `boundarySuggestions` (saf): süre, boşluk, konuşmacı, cümle sonu,
  `[anlaşılmıyor]` etiketi ve isteğe bağlı sessizlik kesimleriyle çalışır.
  Veriyi değiştirmez; konu/kimlik tespiti yapmaz.
- `BOUNDARY_RULES`, `hasIntelligibilityGap`, `boundarySuggestionKey`.
- `splitAtSilence` artık `minSilenceSec` parametresi alır; menüden gelen
  varsayılan 0,35 sn korunur, sınır önerisi daha güvenli eşik kullanır.
- `nextWorkItems` → `boundary` satırı; `goNextWork` paneli açar.
- Test: `[290c]` 15 kontrol, tasarım kontrolü, akış testinde panel açılır ve
  veri değişmez.

## v2.814 — Anlaşılmadı + [anlaşılmıyor] çelişmiyor

### KULLANICI NE GÖRECEK
- Durum `Anlaşılmadı` ve metin `[anlaşılmıyor]` iken sarı **“Anlaşılmadı ama
  metin dolu”** uyarısı artık çıkmıyor.
- Etiket, metin değil **anlaşılmadığının işaretidir**; gerçek söz varsa uyarı
  yine çıkar.
- Üç katman korunur: metin `[anlaşılmıyor]`, GÖZLEM `anlaşılmıyor`, DURUM
  `Anlaşılmadı`.

### TEKNİK
- `hasMeaningfulTranscript` eklendi: `[...]` ve `(...)` etiketleri ile
  noktalama ayıklanır; geriye harf/rakam kalmazsa metin “anlamlı söz” sayılmaz.
- `workChipsHtml` çipi `!isHallucination && hasMeaningfulTranscript` koşuluna
  bağlandı.
- Test: `[24b]` 9 kontrol; tasarım kontrolü.

## v2.813 — Yardımcı sözcük silemez, ekleyemez

### KULLANICI NE GÖRECEK
- Yerel yardımcı artık deşifrede **yalnız yazım ve noktalama** düzeltir.
- Kaynakta olan bir sözcük silinirse, kaynakta olmayan sözcük/bağlaç eklenirse,
  yarım kelime (`ka-`) tamamlanırsa, tekrar (`bizde bizde`) silinirse veya
  sözcük sırası değişirse öneri **doğrudan uygulanmaz**.
- Her değişiklik ayrı uyarı kutusudur; hepsi tek tek işaretlenmeden
  “Uyarılı öneriyi uygula” açılmaz.
- Silinen sözcük farkın içinde **kırmızı çerçeveyle** işaretlenir; eklenen
  sözcük sarı işaretlidir.
- Yalnız yazım/noktalama değiştiyse yeşil **“temiz”** notu çıkar.
- Örnek: “E- … ka- karı …” cümlesinde yardımcının “E-”yi silmesi, “ka-”yı
  “karı” diye tamamlaması ve “da” eklemesi artık uyarı verir.

### TEKNİK
- `assistant-tasks.js`: `preserve` modu (`verbatim` / `words` / `none`) ve
  `assistantPreservationAnalysis` eklendi. Sözcük karşılaştırması Türkçe
  küçük harf, kesme işareti ve diyakritik duyarsızdır; bitişik/ayrı yazım
  (`herşey` ↔ `her şey`) meşru yazım sayılır.
- `assistantReviewWarnings` sayı/özel ad uyarısını metin bütünlüğü uyarısıyla
  birleştirir; aynı sözcük iki kez sayılmaz.
- `assistantChangeTokens` fark ekranında eklenen/silinen/tamamlanan sözcük
  kümelerini üretir.
- İstemler sertleştirildi: sözcük silme/ekleme, bağlaç ekleme, yarım kelime
  tamamlama, tekrar/dolgu silme ve sıra değiştirme açıkça yasaklandı.
- Test: `[290b]` birim bloğu (21 kontrol), tasarım kontrolü ve akış testinde
  uzun metin sözcük değişimi uyarısı.

## v2.812 — Tur bandı tek renk ve görünür

### KULLANICI NE GÖRECEK
- Aynı konuşmacının turunu ayıran açık şerit artık **üç çıktıda da aynı ton**
  (`#EEF3F8`): HTML, DOCX ve UDF.
- Önce üçü ayrı ton kullanıyordu (HTML `#f6f8fb`, DOCX `FBFCFD`, UDF `F8FAFC`)
  ve ekranda neredeyse seçilemiyordu; şimdi tur sınırı bakınca görülüyor.
- Siyah-beyazda renk yine kaybolur; baskıda turu **birleşik hücrenin çerçevesi**
  gösterir.
- Veri, zaman aralıkları ve kararlar değişmez.

### TEKNİK
- `TURN_BAND_HEX` / `TURN_BAND_CSS` tek kaynak; üç yazıcı aynı değeri kullanır.
- `bands` verilmediğinde (ayar kapalı) eski satır bazlı şerit aynen korunur.
- Test: rapor Senaryo 123 — HTML 7×`background:#eef3f8`, DOCX 7×`w:fill="EEF3F8"`,
  UDF `udfSignedColor('EEF3F8')`; DOCX'te `FBFCFD` kalmaz.

## v2.811 — Birleşik konuşmacı hücresi dikey ortalı

### KULLANICI NE GÖRECEK
- Aynı konuşmacının birkaç satırını kapsayan **KOD/ETİKET hücresindeki ad
  bloğun ortasında** durur; üstte asılı kalmaz.
- Üç çıktı eşitlenir: Word zaten ortalıyordu, **HTML ve UDF üstteydi**.
- Sıradan hücreler **üstte** kalır; uzun deşifre metni ortada yüzmez.
- Veri, zaman aralıkları ve kararlar değişmez.

### TEKNİK
- HTML: birleşik hücreye satır içi `vertical-align:middle`.
- UDF: birleşik hücreye `align="vcenter"` (UYAP'ın dikey ortalama değeri);
  diğer hücreler `align="top"` kalır.
- DOCX: değişiklik yok (`w:vAlign center` zaten vardı).
- Test: rapor Senaryo 123 — 4 birleşik hücrede `vertical-align:middle`,
  UDF'te 4 `align="vcenter"`, diğerleri `align="top"`.

## v2.810 — Tablo şeridi satır başına değil tur başına

### KULLANICI NE GÖRECEK
- Aynı konuşmacının turu boyunca **bütün satırlar aynı arka planı** paylaşır.
  Birleşik konuşmacı hücresi, altındaki satırların değişen şeridiyle
  "yırtılmış" görünmez; blok tek parça okunur.
- Şerit satır başına değil **tur başına** döner; göz satır satır değil tur tur
  ilerler. Konuşmacı değiştiğinde şerit de değişir.
- Atanmamış satırlar kendi turunu oluşturur (birleşmez, şeridi kendi döner).
- "Konuşmacı hücresi: Her satırda yinele" seçilirse **eski satır bazlı şerit**
  geri gelir.
- Veri, zaman aralıkları ve kararlar değişmez.

### TEKNİK
- `applySpeakerSpans` artık `st.bands` (tur paritesi) ve `st.fills` üretir;
  şerit tur sınırında artar.
- HTML: satır içi `background` (CSS `nth-child` şeridini geçersiz kılar).
  DOCX: `wTable(..., { bands })`; UDF: `table(..., { bands })`.
- `bands` yoksa üç yazıcı eski satır bazlı şeride döner (ayar kapalıyken).
- Test: rapor Senaryo 123 — tur içinde tek arka plan, sonraki turda farklı,
  atanmamış satır kendi turunda; DOCX 7 bantlı hücre, UDF tur içinde tek dolgu.

## v2.809 — Konuşmacı hücresi tur boyunca birleşik

### KULLANICI NE GÖRECEK
- Deşifre tablosunda aynı konuşmacının ardışık satırlarında **KOD, ETİKET,
  KİŞİ KODU, KİŞİ ETİKETİ hücreleri tek hücrede birleşir**. Ad her cümlede
  yinelenmez; tablo tur tur okunur, satır sayısı kısalır.
- **Veri değişmez:** her cümle kendi satırında, kendi zaman aralığıyla ve kendi
  DURUM'uyla kalır. Belirsiz okuma satırı birleşmeyi bozmaz; kendi kararını taşır.
- **Atanmamış ("Belirtilmemiş") satırlar birleştirilmez**; iki ayrı kişi olabilir.
- İstemezseniz **Bulgular → Bölüm ayarları → Konuşmacı hücresi: Her satırda
  yinele** ile eski görünüme dönülür (varsayılan: birleştir).
- Üç çıktı da aynı: HTML'de `rowspan`, DOCX'te birleşik hücre, UDF'te `rowspan`.

### TEKNİK
- Tek kaynak: `segmentReportTable(c, m)`; HTML/DOCX/UDF'teki kopya satır üretimi
  kaldırıldı, üç çıktı aynı modeli çizer.
- `speakerSpanCounts` / `applySpeakerSpans`: kimlik `speakerId` ile kurulur; ada
  göre değil. Hücre modeli `{ t, span }` / `{ covered: true }`.
- `paperTable` (rowspan), `wTable` (`w:vMerge` restart/continue), UDF `table`
  (`rowspan`) aynı modeli tanır. UDF biçimi `udf-js` yazıcı/okuyucusuyla doğrulandı.
- Şema: `report.speakerSpan` (varsayılan `true`).
- Test: rapor 122 — Senaryo 122 (HTML 4×`rowspan="3"`, DOCX 4 restart + 8
  continue, UDF satır hücreleri 7/7/3/3, anahtar kapalıyken üç çıktıda span yok).

## v2.808 — Kapalı sütun notu isteğe bağlı ve kısa

### KULLANICI NE GÖRECEK
- **Tablo altındaki gözlem/durum notu artık varsayılan KAPALI.** İstemezseniz
  hiç çıkmaz; DURUM/GÖZLEM sütununu kapatmak raporu temiz bırakır.
- İsterseniz **Bulgular → Bölüm ayarları → Kapalı sütun notları** ile açın.
  Açıkken liste kısadır; bölüm kodları dökülmez:
  - `eşzamanlı konuşma: 60 bölüm (ilk B053, son B197)`
  - `sözünü kesme: 5 bölüm (ilk B115, son B198)`
  - `Anlaşılmadı: 3 bölüm (ilk B112, son B202)`
- Not yalnız **kapalı sütunun** verisini yazar; sütun açıksa bir şey yazmaz.
- Rapor alanları panelinde kısa uyarı: “DURUM/GÖZLEM kapatılırsa gözlemler
  raporda görünmez; not için Kapalı sütun notları.”
- Deşifre metni değişmez.

### TEKNİK
- Şema: `findings` kayıt parçası `columnNotes` (defaultOff).
- `segmentObsNotes` / `segmentStatusNotes`: tür → `n bölüm (ilk … son …)`.
- Üç çıktıda koşul: `P('columnNotes', m.id) && !reportColumnOn(...)`.
- Test: birim 4935 (parça sayısı 12), rapor 111b (varsayılan kapalı + açık).

## v2.807 — Kapalı sütun notu: tür bazında, yalnız gerçek gözlemler

### KULLANICI NE GÖRECEK
- **Gözlem notu artık tek satırda tür bazında özetlenir**, bölüm bölüm
  dökülmez:
  - `eşzamanlı konuşma (12): B053, B054, B058, …`
  - `sözünü kesme (3): B115, B139, B198`
  - `Durum notları — Anlaşılmadı (3): B112, B169, B202`
- **Gözlemi olmayan bölümler listelenmez.** Önceki sürümde boş gözlem “—”
  olarak her bölüm için yazılıyordu; asıl gürültü buydu, düzeltildi.
- Yalnız o kayıtta gerçekten işaretlenmiş gözlem/onay dışı durum varsa not
  çıkar; yoksa hiçbir şey yazılmaz.
- Sütun açıksa bu not yine çıkmaz (tekrar yok). Deşifre metni değişmez.

### TEKNİK
- `segmentObsNotes(m)` / `segmentStatusNotes(m)`: `Map<etiket, kod[]>` →
  `etiket (n): B001, B002…`. `segObsText` “—” değeri artık listeye girmez
  (`OBS_KEYS` doğrudan okunur).
- HTML/DOCX/UDF: başlık + satır satır not.
- Test: birim 4935 (tür bazında, gözlemsiz listelenmez), rapor 111b.

## v2.806 — Sütun kapalıyken gözlem/durum not olarak yazılır

### KULLANICI NE GÖRECEK
- **DURUM veya GÖZLEM sütununu kapatsanız da bilgi kaybolmaz.** O kayıtta
  gözlem varsa tablonun altında **“Gözlemler:”**, onay dışı durum varsa
  **“Durum notları:”** satırı çıkar:
  - `Gözlemler: B003 · 00:01:02.000 – 00:01:05.000 — eşzamanlı konuşma, sözünü kesme`
  - `Durum notları: B007 · … — Anlaşılmadı`
- **Deşifre metni DEĞİŞTİRİLMEZ.** Metnin başına/sonuna otomatik etiket
  eklenmez; deşifre uzmanın beyanıdır. Bilgi tablo altında, ayrı ve okunur
  biçimde verilir.
- Sütun açıkken bu not satırı **çıkmaz** (tekrar olmasın). Belirsiz okuma
  kendi notunda yazıldığı için “Durum notları”nda tekrarlanmaz.
- Üç çıktı (HTML/DOCX/UDF) aynı notları basar.

### TEKNİK
- `segmentObsNotes(m)` / `segmentStatusNotes(m)`: bölüm no + zaman + etiket.
- Transkript bloğunda `reportColumnOn(c,'segments','obs'/'review')` kapalıysa
  ve veri varsa not basılır (HTML `paper-muted`, DOCX `wP`, UDF `paragraph`).
- Test: birim 4934 (not üretimi), rapor senaryosu 111b (üç çıktı).

## v2.805 — Belirsiz okuma serbest, DURUM/GÖZLEM sütunu içeriğe uyar

### KULLANICI NE GÖRECEK
- **Belirsiz okumada seçim yapmak zorunlu değil.** İki okumayı yazıp
  “seçilmedi” bırakabilirsiniz; rapor **kilitlenmez**, notta
  `Belirsiz okuma: “babam” / “baban” (seçilmedi)` yazar. Uydurma seçim
  istenmez; belirsizlik gizlenmez.
- **Belirsiz okuma notu artık her durumda çıkar** (seçim olsa da olmasa da).
  Bu yüzden “işaretledim ama altında başlık yok” durumu bitti.
- **Durum “Onaylandı” iken belirsiz okuma paneli görünmez.** Okumalar kayıtta
  kalır; satırda “Belirsiz okumaya dön” düğmesi çıkar (tek tıkla geri alınır).
- **Deşifre listesinde gözlem rozetleri:** `eşz.` (eşzamanlı konuşma) ve
  `kesti` (sözünü kesme). Rapora gitmeden görünür; tamamı bölüm detayındadır.
- **DURUM ve GÖZLEM sütunları içerik yoksa çizilmez.** Bütün satırlar
  onaylıysa “Onaylandı” tekrarı yok; hiç gözlem yoksa boş GÖZLEM sütunu yok.
  Bir istisna (belirsiz/anlaşılmadı/yeniden) veya bir gözlem varsa sütun
  kendiliğinden gelir. Kullanıcı ayarına dokunulmaz; metin **otomatik
  değiştirilmez**.

### TEKNİK
- `pendingBreakdown`: seçimsiz belirsiz `total`a sayılır ama hazırlıkta
  `pending` engelinden düşülür (`b.total - b.ambiguous`); `ambiguous` uzman
  uyarısı kalır.
- `ambiguousSegmentNotes`: seçim koşulu kaldırıldı.
- Segment detayı: panel yalnız `review==='ambiguous'` iken; kayıt varsa
  `data-amb-restore` düğmesi (geri alınabilir).
- `segmentHiddenColumns(segs)` + `reportTableColumns(..., hideKeys)`: içerik
  yoksa `review`/`obs` sütunu atlanır (kimlik eşlemesi korunur).
- Liste rozetleri `obsBadges`.
- Test: birim 4931 (koşullu sütun, seçimsiz not), rapor sütun sayıları
  güncellendi.

## v2.804 — Konuşmacı kodu anahtarı gerçekten çalışıyor

### KULLANICI NE GÖRECEK
- **“Konuşmacı Kodu”nu kapatınca S1/S2 yazılmıyor.** Önceki sürümde kod
  kapatılsa bile etiket “S1”e geri düşüyordu; bu yüzden anahtar çalışmıyor
  gibi görünüyordu. Artık kod geri düşmesi yok.
- “Konuşmacı Etiketi” açık kaldığında yalnız ad yazılır (`Ali`); kişi bilgisi
  de açıksa `Ali — A` biçiminde birleşir.
- **Kod ve etiket ikisi de kapatılırsa satır etiketi boş kalır** (çubuklar
  yine görünür); başta boşluk/tire bırakılmaz.
- Aynı davranış görselde, tablo yedeğinde ve üç çıktıda geçerlidir.

### TEKNİK
- `speakerGraphModel` (labels + labelFor) ve `speakerTimelineImage` etiket
  üretiminde `|| code` / `|| name` geri düşmesi kaldırıldı.
- Kişi bilgisi varken başlık boşsa “— ” öneki üretilmez.
- Test: birim 4926 (kod kapatma, kod+etiket kapatma, yalnız kişi).

## v2.803 — Grafik açıklaması: yalnız grafiği anlatır, kapatılabilir

### KULLANICI NE GÖRECEK
- **Açıklama artık uygulamadan/ekrandan söz etmiyor.** “Görsel, İnceleme
  ekranındaki … aynısıdır” ifadesi kaldırıldı; raporu okuyan kişi yalnız
  grafiğin ne anlattığını görür:
  “Her satır bir konuşmacıdır. Renkli blok, o konuşmacının gösterilen zaman
  aralığında konuştuğunu; boşluk konuşma olmadığını gösterir. Kırmızı çerçeve
  üst üste konuşmayı belirtir. Alt eksen kayıt zamanıdır.”
- **Açıklamayı kapatabilirsiniz.** “Konuşma sırası” ayarında **“Grafiğin altına
  açıklama yaz”** anahtarı var (varsayılan açık). Kapatınca açıklama üç çıktıda
  da basılmaz; görsel ve kişi anahtarı kalır.
- Tablo yedeğindeki açıklama da yalnız ■/· dilini anlatır; uygulama/ekran
  ifadesi yoktur.

### TEKNİK
- `speakerGraphImageNote` nötr metne çevrildi; `speakerGraphNote` sonundaki
  “deşifre tablosundadır” ifadesi kaldırıldı.
- Şema: `report.graphNote` (varsayılan `true`) + normalize; `reportGraphNoteOn(c)`.
- HTML/DOCX/UDF açıklamayı bu anahtara göre basar.
- Ayar panelinde `data-graph-note` kutusu; değişiklik kayda yazılır.
- Test: birim 4924 (anahtar + şema), rapor 3 yeni kontrol (üç çıktıda kapalı).

## v2.802 — Rapor dilinden baskı/renk açıklaması çıkarıldı

### KULLANICI NE GÖRECEK
- **“Siyah-beyaz çıktıda da satırlar ayırt edilir” cümlesi kaldırıldı.** Rapor
  okuyan hâkim, savcı veya taraf için baskı türü/renk tartışması yersizdi;
  rapor artık baskı biçiminden söz etmiyor.
- Görselin altında yalnız **kişi anahtarı** kalır (`A = Koca (eş) · B = …`).
  Renk açıklaması yazılmaz; renk zaten görselin kendisindedir.
- Tablo yedeğinde de renk notu kaldırıldı; yalnız “■ konuşma, · sessizlik”
  açıklaması kalır (görsel üretilemeyen ortam için).

### TEKNİK
- `speakerGraphColorNote` ve `speakerGraphImageColorNote` metinleri silindi.
- `speakerGraphModel.legend` yalnız kişi kodlarını döndürür.
- HTML/DOCX/UDF anahtar satırı tek kaynaktan (`g.legend`) basılır.
- Test: birim 4921 (anahtar boş kontrolü güncellendi), rapor/şema/tasarım yeşil.

## v2.801 — Konuşma sırası: notlar ve etiketler görsele uyduruldu

### KULLANICI NE GÖRECEK
- **Alt açıklama artık görseli anlatıyor.** Eski metin matris/■ dilindeydi
  (“her sütun zaman aralığı, ■ …”). Görsel kullanıldığında açıklama:
  “Görsel, İnceleme ekranındaki konuşmacı şeridinin aynısıdır: her satır bir
  konuşmacı, renkli blok konuşulan zaman aralığı, alt eksen kayıt zamanıdır.
  Kırmızı çerçeve üst üste konuşmayı gösterir.”
- **“Grafik etiketleri” seçimleri artık GÖRSELE de uygulanıyor.** Konuşmacı
  kodu/etiketi ve kişi kodu/etiği kapatılınca görseldeki satır etiketi de
  kısalıyor (önceden yalnız tablo yedeğini etkiliyordu).
- Renk notu görselde “her konuşmacı kendi satırındadır, siyah-beyazda da
  satırlar ayırt edilir” biçiminde; tablo yedeğinde ■ uyarısı kalıyor.
- “Konuşma sırası” parçasının ipucu ve ayar metni görsele göre yazıldı.

### TEKNİK
- `speakerTimelineImage`: etiket `reportGraphLabels(c)` seçimlerine uyar
  (kod/ad/kişi kodu/kişi etiketi); hiçbiri açık değilse etiket çizilmez.
- Yeni metinler: `speakerGraphImageNote`, `speakerGraphImageColorNote`.
- HTML/DOCX/UDF not ve anahtar satırını `img` varlığına göre seçer.
- UDF’de `img` kapsamı düzeltildi (blok dışına taşındı).
- Test: birim 4921, rapor/şema/tasarım yeşil.

## v2.800 — Konuşma sırası: ekrandaki şeridin birebir görüntüsü

### KULLANICI NE GÖRECEK
- **İnceleme ekranındaki konuşmacı şeridi rapora girdi.** Tarayıcı, ekrandaki
  `spk-timeline` çizimini (aynı renkler, aynı kulvarlar, gerçek font) yüksek
  çözünürlükte çizip rapora **görüntü** olarak koyar; UDF/DOCX aynı görüntüyü
  gömer. Bitmap font yok.
- **Hangi konuşmacı görünsün:** “Konuşma sırası” ayarının altında **Görünen
  konuşmacılar** kutuları var. İşaretini kaldırdığınız konuşmacı **üç çıktıda
  da** çizilmez; veri silinmez, sonra geri açabilirsiniz.
- Renkler ekrandaki paletin aynısıdır; üst üste konuşma **kırmızı çerçeve** ile
  işaretlenir (ekranda olduğu gibi).
- Zaman ekseni 5 etiketle (başlangıç · çeyrekler · bitiş) verilir.
- Görüntü üretilemeyen ortamda (test/çevrimdışı kısıt) otomatik olarak
  **metin tabloya** düşer; içerik aynıdır.
- Varsayılan kapalı; Bulgular → Bölüm ayarları → Konuşma sırası.

### TEKNİK
- `speakerTimelineImage(c, m)`: canvas'a çizer (1400 px, satır 44 px, etiket
  sütunu 400 px, beyaz zemin, gerçek font), `toDataURL('image/png')` ile PNG
  üretir. Canvas yoksa `null` → metin tablo yedeği.
- HTML `<img class="spk-graph-img">`, DOCX `docxGraphImage`, UDF `addImage`.
- Şema: `report.timelineHidden` (konuşmacı kodları) + `normalizeTimelineHidden`;
  model ve görüntü bu süzgeci uygular.
- Ayar panelinde `data-timeline-hide` kutuları; değişiklik kayda yazılır ve
  rapor yeniden çizilir.
- Test: birim 4921 (süzgeç, HTML çizimi, kutular), rapor/şema yeşil.

## v2.799 — Konuşmacı kulvarları: ekrandaki şeridin aynısı

### KULLANICI NE GÖRECEK
- Liste/matris tartışması kapandı: **ekrandaki `spk-timeline` şeridinin aynısı**
  rapora girdi. Her **satır bir konuşmacı kulvarı**, her **sütun eşit zaman
  aralığı**; konuşulan aralık konuşmacının **rengiyle** dolar.
- Örnek (5 dakikalık kayıt):

  | KONUŞMACI | 00:00:00 | | | | 00:01:15 | | | | 00:02:30 | | | | 00:03:45 | | |
  |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
  | S1 · Koca (arayan) — A | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | · | · | · | · | ■ | ■ |
  | S2 · Ağabey (aranan) — B | · | ■ | ■ | · | · | ■ | ■ | · | · | · | ■ | ■ | ■ | ■ | ■ | · |

- **■** konuşma, **·** sessizlik. Aynı sütunda iki **■** = üst üste konuşma.
- **Renk yalnız kolaylık içindir:** ■ siyah-beyaz çıktıda da görünür (mahkeme
  fotokopisi/renksiz baskı).
- Satır etiketi: `S1 · Koca (arayan) — A`; altında kişi anahtarı.
- Üç çıktı aynı tabloyu basar (HTML renkli hücre, DOCX/UDF hücre dolgusu);
  görsel gömme yok.
- Varsayılan kapalı; Bulgular → Bölüm ayarları → Konuşma sırası.

### TEKNİK
- `speakerGraphModel`: satır=konuşmacı, 16 zaman kovası; `tableRows` (■/·),
  `fills` (konuşmacı rengi), `headers` (her 4. sütunda zaman), `widths`.
- `paperTable` artık `fills` matrisini destekler (HTML hücre arka planı);
  DOCX `wTable` ve UDF `table` mevcut `fills` desteğini kullanır.
- Kova hesabı düzeltildi (`b1` paydası); bitişik/üst üste aralıklar doğru
  işaretlenir.
- Test: birim 4916 (kulvar, renk, üst üste, kişi anahtarı), rapor senaryoları
  111/112/116/119 kulvar diline çevrildi.

## v2.798 — Konuşma sırası: deşifre listesi gibi

### KULLANICI NE GÖRECEK
- Matris (■/·) kaldırıldı. Yerine **konuşma sırası listesi** geldi; deşifre
  ekranındaki liste diliyle aynı:

  | ZAMAN | KONUŞMACI | SÜRE |
  |---|---|---|
  | 00:00:00–00:00:35 | S1 · Koca (arayan) — A | 00:35 |
  | 00:00:35–00:00:50 | S2 · Ağabey (aranan) — B | 00:15 |
  | 00:00:50–00:01:40 | S1 · Koca (arayan) — A | 00:50 |

- **Bitişik aynı konuşmacı tek satırda birleşir** (liste şişmez).
- **Üst üste konuşma** ayrı satırlarda görünür (zaman aralıkları çakışır).
- Altında **kişi anahtarı**: `A = Koca (eş) · B = Ağabey (kardeş)`.
- Bölüm/parça adı **“Konuşma sırası”** oldu (eski “Konuşmacı zaman
  çizelgesi”).
- Üç çıktı (HTML/DOCX/UDF) aynı tabloyu basar; görsel yok.
- **Varsayılan kapalı**; Bulgular → Bölüm ayarları → Konuşma sırası.

### TEKNİK
- `speakerGraphModel`: `headers ['ZAMAN','KONUŞMACI','SÜRE']`, `tableRows`
  (birleştirilmiş turlar), `widths [300,520,180]`, `legend` (A = etiket).
- Tur birleştirme: aynı konuşmacı ve `start ≤ önceki bitiş + 0,3 sn`.
- `speakerGraphNote` liste diline güncellendi; şema parça etiketi değişti.
- Test: birim 4916 (tur listesi, birleştirme, kişi anahtarı), rapor
  senaryoları 111/112/116/119 liste diline çevrildi.

## v2.797 — Konuşmacı zaman çizelgesi artık METİN tablo

### KULLANICI NE GÖRECEK
- **Grafik görseli kaldırıldı.** Yerine **zaman matrisi** geldi: gerçek metin,
  gerçek font, üç çıktıda da aynı. Bitmap font/piksel görünümü bitti.
- Tablo 16 eşit zaman aralığına bölünür; her satır bir aralıktır:

  | ZAMAN | S1 | S2 |
  |---|---|---|
  | 00:00:00–00:00:18 | ■ | · |
  | 00:00:18–00:00:37 | ■ | ■ |

  `■` o aralıkta konuşma, `·` sessizlik. Aynı satırda iki `■` **üst üste
  konuşma** demektir.
- **Anahtar satırı:** `S1 = Koca (arayan) — A · S2 = Ağabey (aranan) — B`.
  Hangi bilginin görüneceğini “Grafik etiketleri” onay kutuları belirler.
- UDF/DOCX’te aynı tablo; görsel gömme, medya dosyası ve font sorunu yok.
- Zaman çizelgesi **varsayılan kapalı** kalır.

### TEKNİK
- `speakerGraphModel`: `headers`, `tableRows`, `widths`, `legend` üretir;
  `image`/`lines`/`axisLabels` kaldırıldı.
- `speakerGraphPng` ve PNG yardımcıları silindi (ölü kod).
- HTML `paperTable`, DOCX `wTable`, UDF `table` ile aynı veriyi basar.
- `speakerGraphNote` matris diline güncellendi.
- Test: birim 4914 (grafik testleri matrise çevrildi), rapor senaryoları
  116/119 matrise çevrildi, tasarım denetimi “görsel değil” kontrolü.

## v2.796 — Zaman çizelgesi: yazı boyu, kişi satırı, ayar yeri

### KULLANICI NE GÖRECEK
- **Yazı artık gövde boyunda.** Önceki sürümde tuval daraltılırken harf ölçeği
  de büyütülmüştü; ekranda yazı fazla büyük görünüyordu. Artık görsel ~730 px
  ve yazı 12 px: sayfada gövde metniyle aynı boyda.
- **Kişi bilgisi görselin içinden çıktı.** Satır etiketi kısa kaldı
  (`S1 · Koca (arayan)`); kişi bağı görselin **altında metin** olarak yazılır:
  `Kişi bağı: S1 → A · Koca (eş); S2 → B · Ağabey (kardeş)`. Böylece etiket
  uzayıp yazı küçülmüyor, kişi bilgisi de keskin metin oluyor.
- **Etiket kesme güvenli:** 20 karakteri geçen etiket kelime sınırından kesilir;
  yarım parantez bırakılmaz.
- **Grafik etiketleri artık doğru yerde:** ayrı “Grafik etiketleri” kutusu
  kaldırıldı; onay kutuları **Konuşmacı zaman çizelgesi** parçasının altında.
  Aç/kapat, sıra ve etiket seçimi tek yerde.
- Zaman çizelgesi **varsayılan kapalı** kalır.

### TEKNİK
- `speakerGraphModel`: etiket yalnız kod + ad (≤20); `personLine` alanı eklendi.
- `speakerGraphPng`: `scale 2`, `plotW 460`, `rowH 28`, `axisH 20`; tuval
  ≤ ~730 px (sayfada ~12 px yazı).
- HTML/DOCX/UDF `personLine` satırını basar; `speakerGraphNote` sadeleşti.
- `reportGraphLabelsEditorHtml` çıktısı `reportPartsInlineHtml` içinde,
  `timeline` parçasının altında; `reportPartsEditorHtml` içindeki ayrı kutu
  kaldırıldı.
- Test: birim 4919 (4 güncellendi), şema 637, rapor/akış yeşil.

## v2.795 — Konuşmacı zaman çizelgesi okunur hâle geldi

### KULLANICI NE GÖRECEK
- **İç içe parantez bitti.** Grafikte kişi bilgisi açıkken etiket
  `S1 · Kiracı (A · Koca (eş))` gibi iç içe parantez üretiyordu. Artık
  `S1 · Kiracı — A · Koca (eş)`: kişi etiketinin kendi parantezi korunur,
  dışarıya parantez eklenmez.
- **Yazı büyüdü.** Görsel 1.600 pikselden ~820 piksele indirildi; A4’e
  küçültülünce yazı ~7 pikselden ~13 piksele çıktı. Etiketler en çok 18
  karakterde kesilir (`…`), böylece görsel genişleyip yazı küçülmez.
- **Adı netleşti:** “Konuşmacı–metin zaman grafiği” → **“Konuşmacı zaman
  çizelgesi”** (rapor parçası ve başlık).
- **Açıklama mahkeme diliyle:** “Her satır bir konuşmacıdır; renkli blok
  konuşulan zaman aralığını gösterir, alt eksen kayıt zamanıdır. Renk yalnız
  okumayı kolaylaştırır; siyah-beyazda da satırlar ayırt edilir. Süre ve
  ilk/son duyulma tablolarda yazılıdır.”
- Grafik **varsayılan kapalı** kalır; isterseniz Bulgular → Bölüm ayarlarından
  açarsınız. Kapatırsanız üç çıktıda da görünmez.

### TEKNİK
- `speakerGraphModel`: etiket `kod · ad — kişi kodu · kişi etiketi`; 18
  karakter sınırı. Parantez eklenmez.
- `speakerGraphPng`: `scale 2→3`, `plotW 1400→640`, `rowH 30→34`, `axisH 22→26`.
  Amaç: sayfaya küçültme oranını 0,38’den ~0,74’e çıkarmak.
- `REPORT_TEXT.speakerGraphHeading/speakerGraphNote` ve şema parça etiketi
  güncellendi.
- Test: birim 4918 (3 yeni: parantez yok, kişi etiketi tek parantez, genişlik
  aralığı), şema 637, akış 434/434.

## v2.794 — İki tablo ayrı açılır; notlar tek biçim

### KULLANICI NE GÖRECEK
- **Kayıt konuşmacıları tablosu artık ayrı açılıp kapanıyor.** Bölüm
  ayarlarında iki ayrı parça vardır: **Kişiler tablosu (A/B/C)** ve **Kayıt
  konuşmacıları tablosu (S1/S2)**. Her birinin sütun çipleri kendi altında
  görünür; birini kapatınca diğeri kalır.
- **Notlar maddeli liste değil.** Rapor önizlemesinde notlar madde imli ve
  büyük görünüyordu; DOCX/UDF ise düz paragraf basıyordu. Artık üç çıktı da
  aynı biçimde: “Notlar:” başlığı + her not tek paragraf.
- Konuşmacı tablosunun iki parçası da **Rapor alanları** panelinde ayrı
  listelenir; kapatılan tablo/sütun üç çıktıda da görünmez.

### TEKNİK
- Şema: `REPORT_SECTION_PARTS.speakers` içine `recordTable` parçası
  (`table: 'recordSpeakers'`) eklendi; `table` parçası yalnız kişileri basar.
- HTML/DOCX/UDF üçünde de tablo blokları kendi parça anahtarına bağlandı
  (`P('table')`, `P('recordTable')`); biri kapalıyken “tablo yok” uyarısı
  üretilmez.
- HTML notlar `<ul><li>` yerine `<p>` basar (DOCX/UDF ile aynı).
- Test: şema 637 (2 yeni), rapor tutarlılık 8 yeni kontrol (parça kapatma ×
  üç çıktı + not biçimi), birim 4914, akış 434/434.

## v2.793 — Konuşmacı tabloları ayrıldı: kişiler ve kayıt konuşmacıları

### KULLANICI NE GÖRECEK
- Raporda konuşmacı bölümü artık **iki tablo**:
  - **KİŞİLER (DOSYA GENELİ)** — `A/B/C`; sütunlar: KİŞİ KODU · KİŞİ ETİKETİ ·
    KAYITLAR · ROL · DAYANAK · CİNSİYET · YAŞ ARALIĞI · ÖLÇÜLEN PERDE ·
    **EŞLEŞTİRME** (hangi kayıtta hangi S koduyla konuştuğu).
  - **KAYIT KONUŞMACILARI (KAYIT İÇİ)** — `S1/S2`; sütunlar: KONUŞMACI KODU ·
    ETİKET · KAYIT · **KİŞİ KODU** · ROL · DAYANAK · BÖLÜM.
- Böylece **“KAYIT-02’deki S2 kim?”** sorusu tablodan tek bakışta okunur:
  KİŞİ KODU `A` ise o kişiye bağlıdır, `—` ise bağlı değildir.
- `KOD` sütununda `A` ile `S1` artık karışmaz; aynı etiketli iki `S2` satırı
  “mükerrer” gibi görünmez.
- **Her iki tablonun sütunları ayrı ayrı açılıp kapatılır** (Rapor alanları →
  Kişiler tablosu / Kayıt konuşmacıları tablosu). Kapatılan sütun üç çıktıda da
  görünmez.
- Konuşmacı anahtarı ve DAYANAK açıklaması değişmedi.

### TEKNİK
- Şema: yeni sütun tablosu `recordSpeakers` (kod, etiket, kayıt, kişi kodu, rol,
  dayanak, bölüm) + etiketler/ağırlıklar; `REPORT_SECTION_TABLES.speakers`
  iki tabloyu listeler.
- `speakerGroups` kişi satırına `person` işareti koyar; `speakerReportRows`
  yalnız kişiye bağlı grupları üretir; `recordSpeakerReportRows` her kaydın
  konuşmacılarını kişi koduyla listeler.
- Üç çıktı (HTML/DOCX/UDF) aynı iki tabloyu ve başlıkları basar; boş tablo
  başlığıyla çizilmez.
- Test: birim 4914, şema 635 (1 yeni), rapor tutarlılık 5 yeni kontrol,
  akış 434/434.

## v2.792 — Etiket alanı düzeltmeleri

### KULLANICI NE GÖRECEK
- **Etiket yazarken tamamen silinebiliyor.** Önceki sürümde alanı boşaltınca
  eski değer geri yazılıyor, **son harf silinemiyordu**. Artık yazarken alan boş
  kalabilir; **odaktan çıkınca** etiket boşsa eski değer geri konur ve neden
  olduğu söylenir. (Kişi etiketi alanında bu sorun yoktu; orada davranış aynı.)
- **Dayanak açıklaması düzeltildi.** “Kendisini ‘Arayan (eş)’ olarak tanıttığı
  duyulmuştur” gibi bozuk cümle kalktı. Açıklama artık dayanağı anlatır ve
  etiketi tırnak içinde alıntılar: “Arayan (eş)” etiketi, konuşmada kendisinin
  söylediği sözlere dayanmaktadır.
- **Sözlüğe konuşmada duyulan sıfatlar eklendi:** Koca · Karı · Ağabey · Abla.
- **Konuşmacı anahtarı** çift parantez yerine tire kullanır:
  `A = Arayan (eş) — uzman değerlendirmesi`.

### TEKNİK
- `speakerBasisSentence()` etiketi gramer yuvasına sokmaz; dayanağı anlatır.
- Boş etiket: `input` sırasında kayda yazılmaz (`namePending`), `focusout`’ta
  geri yüklenir. Sessiz veri kaybı yok.
- Akış testi 434 (2 yeni: yazarken silme, odak çıkışında geri dönme).

## v2.791 — Konuşmacı etiketi: hazır sözlük + dayanak

### KULLANICI NE GÖRECEK
- **Konuşmacı etiketi artık öneri listesi sunar:** Arayan · Aranan · Yüz yüze
  görüşen · Kayıt sahibi · Tercüman · Anons; yakınlık için Eş · Eski eş ·
  Kardeş · Anne · Baba · Çocuk · Kayın · Akraba · Komşu · Arkadaş · İşveren ·
  Çalışan · Avukat · Polis · Sağlık personeli; dava rolü için Davacı · Davalı ·
  Tanık · Üçüncü kişi; belirsizlik için Kimliği bilinmiyor · Birden çok kişi.
  Listeden seçebilir veya **kendi metninizi yazabilirsiniz** (öneri, zorunluluk
  değil).
- **Yeni alan: Etiket dayanağı.** “Arayan”, “Eş”, “Kardeş” gibi sıfatı neye
  dayandırdığınızı seçersiniz: uzman değerlendirmesi · konuşmada beyan ·
  üçüncü kişinin hitabı · ses benzerliği ölçümü · dosya bilgisi.
- **Rapor cümlesi bu seçimden üretilir:** “… olduğu değerlendirilmektedir”,
  “kendisini … olarak tanıttığı duyulmuştur”, “kendisine … diye hitap edildiği
  duyulmuştur” veya “ses benzerliği ölçümü bu etiketle uyumludur; kimlik tespiti
  değildir”. **Dayanak seçilmezse cümle üretilmez** — uydurma iddia yok.
- **Rapor tablosunda yeni DAYANAK sütunu** ve bölüm başında **Konuşmacı
  anahtarı** satırı: “A = Arayan (eş) — uzman değerlendirmesi”. Böylece mahkeme
  “A” kodunu tek başına okumaz. İkisi de **Rapor alanları** panelinden kapatılır.
- Konuşmacı ve kişi kartında **Dayanak açıklaması** önizlemesi vardır; dayanağı
  değiştirince açıklama anında güncellenir.
- Konuşmada geçen isim **etikete yazılmaz**; not alanına “beyan” olarak yazılır.
  Etiket tek başına kimlik tespiti değildir.

### TEKNİK
- Şema (tek kaynak): `SPEAKER_BASIS_DEFS` (kod ASCII + Türkçe etiket),
  `SPEAKER_LABEL_GROUPS` (hazır sözlük), `speakerBasisSentence()` (cümle
  üretici), `normalizeSpeakerBasis()`. `emptySpeaker` / `emptyCaseSpeaker` /
  `normalizeSpeaker` / `normalizeCaseSpeaker` alanı taşır; eski dosyada `none`.
- Konuşmacı tablosuna `basis` sütunu: `REPORT_COLUMN_TABLES`, `_LABELS`,
  `_WEIGHTS` birlikte güncellendi; kapatınca üç çıktıda da gizlenir.
- `speakerGroups` kişi satırında kişinin, kayıt satırında konuşmacının dayanağını
  taşır; kişide boşsa bağlı konuşmacının dayanağı kullanılır.
- Üç çıktı (HTML/DOCX/UDF) aynı açıklama + anahtar satırını basar
  (`speakerBasisNote`, `speakerBasisKeyText`).
- Test: şema 635 (23 yeni), rapor tutarlılık 5 yeni kontrol, akış 432
  (4 yeni: hazır liste, dayanak seçici, yazma, cümle önizlemesi).

## v2.790 — Sağ tık ve seçim: kontrol bizde

### KULLANICI NE GÖRECEK
- **Sağ tık artık AKİS menüsünü açar.** Menüde yalnız **Kopyala**, **Saat kodunu
  kopyala**, **Bağlantıyı kopyala**, **Seçimi bırak** ve **Tarayıcı menüleri…**
  vardır. Tarayıcının “Explain / Ask Copilot / Ask Gemini / Bing’de ara”
  öğeleri bu menüde **yoktur**; seçili metin tek tıkla buluta gitmez.
- **Tarayıcı menüsü kaybolmadı:** **Shift + sağ tık** ile açılır. **Yazı
  alanlarında** (deşifre metni, form alanları) her zaman tarayıcı menüsü açılır;
  yapıştırma, yazım önerisi ve geri alma bozulmaz.
- **Yeni ayar:** Ayarlar → Görünüm → **Menü ve seçim** bölümünde “Sağ tıkta AKİS
  menüsü” anahtarı (varsayılan açık) ve **Rehberi aç** düğmesi.
- **Yardım:** “Tarayıcı menüleri ve sağ tık” bölümü eklendi: metni seçince
  kendiliğinden açılan menünün tarayıcıya ait olduğu, tıklanınca metnin
  Microsoft/Google’a gittiği ve nasıl kapatılacağı yazar. Edge: seçim
  menüsündeki **…** → **Mini menüyü gizle**; ayarlarda **Görünüm → metin
  seçerken mini menüyü göster** anahtarı; kurumsal makinede
  `QuickSearchShowMiniMenu` ilkesi.
- Arayüz yazısı artık seçilemez: düğme ve etiket çift tıklaması tarayıcının
  seçim menüsünü açmaz.

### TEKNİK
- Yeni saf modül `assets/context-menu.js`: eylem kaydı (tek kaynak) ve
  `ctxMenuPlan()` kararı. DOM yok; sürümlü import (`?v=APP_VERSION`).
- `document` üzerinde **tek** `contextmenu` girişi. Deşifre listesi kendi
  menüsünü korur (v2.177/v2.739). Karar: yazı alanı · Shift · ayar kapalı →
  tarayıcı menüsü.
- Panoya yazma `navigator.clipboard`, yoksa `execCommand` yedeği; başarısızlık
  sessiz kalmaz (`role=alert`).
- Menü ekran içinde kalır (`clampSegMenuPosition`); ok tuşları, Home/End, Esc ve
  dışarı tıklama çalışır.
- Yardım bölümüne atlama `scrollIntoView` olmadan mutlak hesapla yapılır.
- Test: `tools/baglam-menusu-testi.mjs` (35 kontrol). `surum-testi` sürümlü
  import listesine `context-menu.js` eklendi.
- Yeni CSS dosyası yok; `index.html` içindeki altı `?v=` sayısı korunur.

## v2.789 — Eşzamanlı bölüm ana cümleyi bölmüyor

### KULLANICI NE GÖRECEK
- **Davranış değişti (kullanıcı geri bildirimi):** ana konuşmacı susmadan araya
  giren “hıhı / evet / tamam” karşılığı için **ana bölüm artık bölünmüyor**.
  Dinlerken `A`–`B` işaretlenir, `E`'ye basılır; araya **yalnız** diğer
  konuşmacının satırı eklenir. Üçüncü bölüm oluşmaz.
- Ana bölümün **metni, sınırları, kelime zamanlaması ve onayı** olduğu gibi
  korunur; yeniden onay gerekmez. Yalnız yeni satır “Kontrol bekliyor” olur.
- Kimin ne zaman konuştuğu **zaman sütunundan** okunur: ana satırın aralığı
  yeni satırın aralığını kapsar. Satır sırası başlangıç zamanına göredir.
- Yeni satıra **eşzamanlı konuşma** gözlemi otomatik yazılır; metne etiket
  eklenmez, iş listesi bu çift için uyarı üretmez, **rapor kilidi oluşmaz**.
- Aralık ana bölümün dışına taşıyorsa ya da bölümün başına/sonuna yapışıyorsa
  işlem durur ve **“Böl” (S)** önerilir (o durumda gerçek bir sınır vardır).
- Girişler değişmedi: Sınır panelindeki **⇥ Eşzamanlı bölüm (A–B)**, ⋮ menüsü,
  `E` tuşu. İşlem tek adımda geri alınır.

### TEKNİK
- `insertSimultaneousSegment`: ana bölümü bölme/klonlama kaldırıldı; tek
  `splice(index + 1, 0, nested)`. Ana bölüme `setSegReview`, kelime bölme ve
  `invalidateSpeakerPitchForSegment` uygulanmaz (veri değişmiyor).
- Yeni ret nedeni: `inside` (aralık bölümün kenarına yapışıyor). `outside`
  (dışına taşıyor) ayrı kaldı.
- `nestedOverlapPair` iki taraftan da eşi döndürür; iş listesi, satır çipi ve
  `segPriority` bu yapısal çiftte sessiz kalır.
- Birim testi `[98]` yeni davranışa göre yeniden yazıldı (50 kontrol): ana
  bölüm metni/sınırı/onayı/kimliği korunur, üçüncü bölüm oluşmaz, iki karşılık
  iki satır, kenara yapışan aralık reddi, ret nedenleri, iş listesi muafiyeti.

## v2.788 — Eşzamanlı bölüm (iç içe)

### KULLANICI NE GÖRECEK
- Ana konuşmacı **susmadan** araya giren “hıhı / evet / anladım / tamam” gibi
  karşılıklar artık ayrı konuşmacıya yazılabiliyor. Akış: dinlerken karşılığın
  başında **A**, bitiminde **B**, sonra **E**.
- Ana bölüm **tek noktadan** bölünür (kelime zamanlaması varsa kelime
  sınırından), araya yeni bölüm girer; **ana sözün iki yarısı da korunur**.
  Hiçbir kelime taşınmaz, hiçbir süre uydurulmaz.
- Yeni bölüme **eşzamanlı konuşma** gözlemi otomatik yazılır. Metne
  `[eşzamanlı konuşma]` etiketi eklenmez (sözler ayrılabildiği için gerekmez).
- İş listesi bu yapısal çift için “eşzamanlı gözlem eksik” ve “gözlem var, metin
  etiketi yok” uyarısı üretmez; kısa karşılık bölümleri öncelik listesini
  şişirmez.
- Çakışma **bilinçli üst üste** sayılır: **rapor çıktısını kilitlemez**; rapor
  bulgular metni durumu kendiliğinden yazar.
- Üç giriş: Sınır panelindeki **⇥ Eşzamanlı bölüm (A–B)** düğmesi, bölüm ⋮
  menüsü, **E** tuşu. İşlem tek adımda geri alınır.
- İşlem şu durumlarda **durur ve nedenini söyler**: A–B işaretli değil, aralık
  ana bölümün dışında (o zaman normal “Böl” doğrudur), dosyada iki tanımlı
  konuşmacı yok, ana bölümün konuşmacısı atanmamış, aralıkta aynı konuşmacının
  başka bölümü var (gerçek zaman çakışması).

### TEKNİK
- `insertSimultaneousSegment(m, index, { range, speaker, text })` —
  `noSegment · noRange · outside · range · noParentSpeaker · noSpeaker ·
  sameSpeaker · clash` nedenleriyle döner; başarıda tek `snapshotForUndo`.
- `nestedDefaultSpeaker` (yalnız tanımlı **iki** konuşmacı varsa öteki),
  `nestedOverlapPair` (yapısal iç içe çift), `addNestedSegment` (arayüz sarmalı).
- `nextWorkItems` 5 ve 11, satır çipi ve `segPriority` iç içe çiftte sessizleşir.
- Sınır paneli düğmesi `data-nested-now`, ⋮ menüsü `data-nested-seg`, tuş `E`
  (`kbBlockedKeys`: Oku/İncele modunda kapalı).
- Birim testine `[98]` (47 kontrol) eklendi: yerleşim/sıra, kelime sınırından
  bölme, ret nedenleri, aynı-konuşmacı çakışması, iş listesi muafiyeti.
- Yardım metni, `docs/STANDARTLAR.md` §12.1.1 ve özellik envanteri güncellendi.

## v2.787 — Ses profili karşılaştırma

### KULLANICI NE GÖRECEK
- Bölüm düzenlemede **Ses profili** düğmesi.
- İki bölüm seçilir; akustik özet yan yana gelir:
  **perde (F0 ortalama/aralık)**, **RMS/tepe**, **spektral bant**, **SNR**,
  **kırpılma** ve **ortalama spektrum** eğrisi.
- **Spektral benzerlik** yüzdesi tanımlayıcıdır; **kimlik veya aynı kişi
  kararı değildir**. Aynı kişi farklı cümlede düşük çıkabilir.
- **A/B bölümlerini dinlet** düğmeleri.
- Model gerekmez; ölçüm tarayıcıda yapılır.

### TEKNİK
- `averageSpectrumDb`, `voiceProfileFromSamples`, `spectralSimilarity` saf
  fonksiyonları eklendi.
- `openVoiceCompare`, `runVoiceCompare`, `drawVoiceCompareSpectrum`.
- `voiceCompareDialog` + A/B seçiciler + canvas; `data-voice-compare` düğmesi.
- Birim testine `[108e]` (8 kontrol), tasarım testine `[2as11]` (5 kontrol),
  akış testine diyalog kontrolleri eklendi (422/422).

## v2.786 — Ses benzerliği öneri şeridi

### KULLANICI NE GÖRECEK
- Spektrogram yardım satırında **Benzerlik ölç** düğmesi.
- Ses benzerliği modeli bölümleri **A/B/C** kümelerine ayırır.
- Spektrogramın **üstünde ince öneri şeridi** olarak görünür.
- **Atama değildir**, kimlik tespiti değildir; model indirebilir.
- **Konuşmacı öner** boş bölümlere S1/S2 ataması yapar; **Benzerlik ölç**
  yalnız kümeleri gösterir.
- Alt şerit uzmanın ataması, üst şerit öneridir.

### TEKNİK
- `data-voice-embed-strip` düğmesi `measureSpeakerEmbeddings(m)` çağırır.
- `drawSpectrogramOverlay`: `m.voiceEmbed.clusters` üst şerit olarak çizilir;
  renkler konuşmacı paletinden kaydırılmıştır.
- Akış testine düğme görünürlüğü kontrolü eklendi (418/418).

## v2.785 — Spektrogramda F0 perde izi

### KULLANICI NE GÖRECEK
- Spektrogram katmanlarında **F0** düğmesi.
- Konuşma perdesi (temel frekans) spektrogram üzerinde **beyaz çizgi** olarak
  görünür; hesaplama **Web Worker**'da yapılır.
- Yüksek/alçak perde farkı konuşmacıları ayırt etmeye yardımcı olabilir.
- **Kimlik tespiti değildir**; akustik göstergedir.
- Yalnız görünür aralık hesaplanır ve önbelleğe alınır; rapora yazılmaz.

### TEKNİK
- `spec-worker.js`: `pitchTrack` (kısa pencere otokorelasyon) + `type:'pitch'`.
- `computePitchInWorker`, `ensurePitchTrack`, `togglePitchTrack`.
- `drawSpectrogramOverlay`: F0 çizgisi (koyu dış çizgi + beyaz iç çizgi) ve
  “F0” etiketi.
- Görünüm değişince 250 ms gecikmeli yeniden hesap; önbellek aralığı
  görünümü kapsıyorsa tekrar hesaplanmaz.
- Akış testine F0 düğmesi ve nokta sayısı kontrolü eklendi (417/417).

## v2.784 — Spektrogramda konuşmacı önerisi düğmesi

### KULLANICI NE GÖRECEK
- Spektrogram yardım satırında **Konuşmacı öner** düğmesi.
- Boş bölümler için **anonim ses benzerliği** önerisi çalıştırır (S1, S2…).
- Model indirebilir; **kimlik tespiti değildir**, otomatik onay değildir.
- Öneriyi dinleyip düzeltirsiniz; Ctrl+Z ile geri alınır.
- Atama sonrası spektrogram altındaki renk şeridi önerilen konuşmacıları
  gösterir.

### TEKNİK
- `data-suggest-speakers-strip` düğmesi `autoAssignSpeakers(m)` çağırır.
- Akış testine düğme görünürlüğü kontrolü eklendi (415/415).

## v2.783 — Spektrogram WebGL ve konuşmacı renk şeridi

### KULLANICI NE GÖRECEK
- Spektrogram **WebGL** ile çizilir; yakınlaştırma/kaydırma GPU'da yapılır.
- WebGL yoksa **2D yedeği** aynı görüntüyü çizer; özellik kaybolmaz.
- Spektrogramın altında **konuşmacı renk şeridi**: uzmanın bölümlere yaptığı
  konuşmacı ataması. Renkler listedeki/lejanttaki renklerle aynıdır.
- Bu bir **ses ayrıştırması değildir**; kaynak ses değişmez, konuşmacılar
  sesten ayrılmaz. Yalnız zaman aralığı renklendirilir.
- Spektrogram yardım metni bunu açıkça söyler.

### TEKNİK
- `getSpecGL`/`drawSpecGL`: WebGL2 (yoksa WebGL1) doku + dörtgen; tam
  spektrogram görüntüsü bir kez dokuya yüklenir.
- WebGL yoksa `drawImage` ile 2D kırpma yedeği.
- `drawSpectrogramOverlay`: alt renk şeridi `SPEAKER_UI_COLORS` ile çizilir.
- Tasarım testine `[2as10]` (5 kontrol), akış testine WebGL yolu kontrolü
  eklendi (414/414).

## v2.782 — Spektrogram: Web Worker ve kalite modu

### KULLANICI NE GÖRECEK
- Spektrogram FFT'si **Web Worker**'da çalışır; uzun kayıtta arayüz donmaz.
- Worker yoksa/başarısızsa **ana iş parçacığı yedeği** devreye girer.
- **Spek** yanında **kalite seçici**:
  - **Hızlı** — FFT 256, daha az sütun (en akıcı),
  - **Dengeli** — FFT 512, orta (varsayılan),
  - **Hassas** — FFT 512, en çok sütun (en ayrıntılı).
- Tercih yalnız bu tarayıcıda saklanır; dosya verisine/rapora yazılmaz.
- **WebGL eklenmedi:** Çizim artık darboğaz değil; WebGL görsel/uyumluluk
  riski getirir. Gerekirse sonraki adım.

### TEKNİK
- `assets/spec-worker.js`: kendi kendine yeten FFT + spektrogram üretimi.
- `computeSpectrogramFromSamples` saf yedek; `computeSpectrogramInWorker`
  worker yolu; `computeSpectrogram` ikisini birleştirir.
- Worker URL sürümlü (`spec-worker.js?v=APP_VERSION`) ve service worker
  önbelleğinde.
- `SPEC_QUALITY` (fast/balanced/precise) + `specQualityPref`/`setSpecQualityPref`;
  önbellek `__specQuality` ile ayrılır.
- Birim testine `[108d]` (7 kontrol), tasarım testine `[2as9]` (6 kontrol),
  akış testine worker/kalite kontrolleri eklendi (413/413).

## v2.781 — Spektrogram çizimi hızlandırıldı

### KULLANICI NE GÖRECEK
- Spektrogram açıkken yakınlaştırma, kaydırma ve sınır sürükleme **daha akıcı**.
- Görüntü ve renkler **aynı**; yalnız çizim yolu değişti.
- Dalga gizliyken boşuna çizilmez; yalnız spektrogramla çalışmak hızlanır.
- Sınır sürüklemede spektrogram kaplaması kare başına bir kez yenilenir.

### TEKNİK
- `drawSpectrogramBase`: piksel başına `fillRect` (1200×96 = 115.200 çizim)
  yerine `createImageData` + `putImageData`.
- Tam spektrogram görüntüsü `canvas.__specFull` içinde bir kez üretilir;
  görünüm değişince yalnız `drawImage` ile kırpılır/ölçeklenir.
- `drawSegmentSpectrogram` da ImageData'ya çevrildi.
- `paint()` gizli dalga/şerit/zoom katmanlarını çizmez.
- `scheduleSpectrogramOverlay` ile kaplama `requestAnimationFrame` başına
  bir kez çizilir.
- Tasarım testine `[2as8]` (5 kontrol) eklendi.

## v2.780 — Konuşmacı paleti genişledi, grafik satırları sığar

### KULLANICI NE GÖRECEK
- Konuşmacı paleti **8 → 12 ayrı renk**. 6. konuşmacı artık yeşil değil,
  belirgin **mor-pembe** tondadır.
- Konuşmacı zaman grafiğinde satırlar sabit yükseklikte **konuşmacı sayısına
  göre incelir**; grafik kartı büyütüp kırpmaz.
- Satır inceyse grafikte yalnız **S1/S2 kodu** yazılır; tam ad listesi
  lejanttadır.
- **Rapor renk kullanmaz.** Raporda ayrım **S1/S2 kodu + etiket + Konuşmacılar
  tablosu** ile yapılır; siyah-beyaz baskıda aynı kalır.

### TEKNİK
- `SPEAKER_UI_COLORS` ve `SPEAKER_TIMELINE_COLORS` 12 renge çıkarıldı.
- `drawSpeakerTimeline` satır yüksekliğini `(h-4)/rows` ile hesaplar; canvas
  yüksekliği büyütülmez (1024 px kırpılması önlendi).
- Birim testine `[108c]` (3 palet kontrolü), tasarım testine `[2as7]`
  (4 kontrol) eklendi.

## v2.779 — Konuşmacılar renkle ayırt edilir

### KULLANICI NE GÖRECEK
- Bölüm listesinde konuşmacı artık **satırın sağ kenarındaki renkli şerit** ve
  **renkli konuşmacı rozeti** ile görünür.
- Rozet metni koyulaştı; renk noktası **10 px** oldu.
- Inspector’daki konuşmacı kartları kendi rengiyle işaretlenir.
- Aynı konuşmacı listede, lejantta ve zaman şeridinde **aynı rengi** taşır.
- Renk tek başına anlam taşımaz; **S1/S2 kodu ve ad** her zaman yazılıdır.

### TEKNİK
- `segItemHtml` satır köküne `has-spk` ve `--spk-color` ekler.
- `speakersPanelHtml` konuşmacı kartına `has-spk-color` ve `--spk-color` ekler.
- CSS: satır sağ kenarı, rozet arka planı/kenarı ve kart sol kenarı aynı
  değişkenden türetilir (`color-mix`; desteklenmezse eski yüzey rengi kalır).
- Akış testine renk kontrolleri eklendi (411/411).

## v2.778 — Konuşmacı etiketi değiştirince bölüm kaybolmuyor

### KULLANICI NE GÖRECEK
- Inspector’da konuşmacı etiketi değiştirilince bölümlerin kaybolması
  düzeltildi. Açık konuşmacı süzgeci varsa yeni etikete taşınır.
- **Kendiliğinden konuşmacı eklenmesi** düzeltildi: kimlikle bağlı bölüm için
  ikinci kayıt üretilmez.
- **Boş etiket kabul edilmez**; eski etiket korunur ve neden söylenir.
- Bölüm listesi çalışma alanının **tam genişliğini** alır (ölçüm: 471 → 671 px).
- Konuşmacı rozetine tıklayınca süzgeç **sessizce** açılmaz; ne olduğunu ve
  nasıl kaldırılacağını söyleyen uyarı çıkar. Konuşmacı rengi noktası büyütüldü.
- Metin, ses ve bölüm onayı değişmez.

### TEKNİK
- `renameSpeakerRecord` eklendi: ad/etiket, bölüm referansları (kimlik ve eski
  ad) ve `uiSpkFilter` tek yerden güncellenir.
- `ensureSpeakers` kimlikle bağlı bölümü ada göre çoğaltmaz (`byId`).
- İki `#view-audio` change işleyicisinde boş ad koruması eklendi.
- Birim testine `[108b]` (12 kontrol), tasarım testine `[2as6]` (7 kontrol)
  eklendi; akış testine liste genişliği ve etiket değişimi kontrolleri eklendi.
- Liste genişliği: `.segments-root > .seg-workspace { align-items: stretch }`.

## v2.777 — Boş bölüm listesi alanı doldurur

### KULLANICI NE GÖRECEK
- Henüz bölüm yokken deşifre listesi içeriği kadar kalıp altında boş alan
  bırakıyordu; **seg-list küçük geliyor** görüntüsü bundandı.
- Artık boş liste çalışma alanını doldurur; “Henüz bölüm yok” notu ortada durur.
- Bu kasıtlı bir tasarım değildi. Bölüm eklendiğinde görünüm değişmez.

### TEKNİK
- `syncSegListEmpty` eklendi; boş nota göre `.seg-list.is-empty` sınıfı kurulur.
- CSS: boş listede not `flex:1` ile alanı kaplar.
- Tasarım testine “boş liste alanı doldurur” kontrolü eklendi.

## v2.776 — Sıradaki iş: “Git” düğmesi düzeltildi

### KULLANICI NE GÖRECEK
- “Sıradaki iş” diyaloğundaki **Git** artık çalışıyor: diyalog kapanır ve
  ilgili bölüme gider.
- **Tümünü işaretle** ve **Metne ekle** düğmeleri de çalışıyor.
- Önceki sürümde düğme basılıyor ama hiçbir şey olmuyordu.

### TEKNİK
- Diyalog `#view-audio` dışında durduğu için `#view-audio` tıklama işleyicisi
  ona ulaşmıyordu. `#nextWorkDialog` kendi tıklama işleyicisini aldı.
- Akış testine “git diyaloğu kapatır” kontrolü eklendi (404/404).

## v2.775 — Gözlem etiketini metne ekleme ve onaya hazır önerisi

### KULLANICI NE GÖRECEK
- **Sıradaki iş** listesinde **Onaya hazır bölüm**: hızlı onay ölçütünü geçen
  bölümlerin sayısı. Onay yine dinleyerek verilir; otomatik onay yoktur.
- **Gözlem var, metin etiketi yok** işinde **Metne ekle** düğmesi:
  GÖZLEM sütunundaki **eşzamanlı** / **anlaşılmıyor** işaretini metne
  `[eşzamanlı konuşma]` / `[anlaşılmıyor]` olarak yazar.
- Metin değiştiği için bölümün onayı **Kontrol bekliyor**a düşer; yeniden
  dinlemeniz gerekir. İşlem geri alınabilir ve delil günlüğüne yazılır.

### TEKNİK
- `nextWorkItems` yeni `ready` işini üretir (`quickApproveTargets`).
- `tagMissing` işi `apply: 'tags'` taşır; `applyNextWork` etiketi metne ekler,
  `applyTextEdit` + `pushSegmentHistory` kullanır.
- Tasarım testine `[2as5]` (4 kontrol) eklendi.

## v2.774 — Dinleme ve bölme yardımcıları

### KULLANICI NE GÖRECEK
- Bölüm satırındaki **⋮** menüsünde **Sessizlikten böl**: bölüm içindeki en
  uzun sessizliği ölçer (en az 0,35 sn, kenarlardan 0,4 sn uzakta) ve
  **onayınızı alır**. Onaylamadan bölmez.
- Aynı menüde **Böl ve dinlet**: oynatma imlecinden böler ve yeni bölümü
  hemen çalar.
- **Sınır** panelinde **Bölüm** düğmesi: A–B aralığını aktif bölümün başı ve
  sonu yapar; sonra **🔁** ile döngüye alınır.
- **Sıradaki iş** listesine üç öneri eklendi:
  - **Sessizlik oranı yüksek** bölüm (ölçüm varsa),
  - **Gözlem var, metin etiketi yok** (GÖZLEM işareti var; metinde
    `[eşzamanlı konuşma]` / `[anlaşılmıyor]` yok),
  - **Ölçüm uyarısı** (kırpılma veya düşük SNR).
- Hiçbiri metni, konuşmacıyı veya onayı otomatik değiştirmez.

### TEKNİK
- `findSilenceCuts` saf fonksiyonu eklendi: 20 ms RMS pencerelerinden eşik
  altı koşuları, kenar ve süre kurallarıyla döndürür.
- `splitAtSilence` sesi çözer, en uzun sessizliği bulur, `askConfirm` ile
  onay alır ve `splitSegmentAt` çağırır.
- `splitAndPlay` böler ve yeni sağ bölümü `playSegmentRange` ile çalar.
- `nextWorkItems` üç yeni iş üretir: `silenceHigh`, `tagMissing`,
  `levelsIssue`.
- Birim testine `[7c-1b]` (5 kontrol), tasarım testine `[2as4]` (9 kontrol)
  eklendi.

## v2.773 — Deşifre akışı: kaydırma korunur, sıradaki iş gösterilir

### KULLANICI NE GÖRECEK
- **Çoğalt**, toplu işaretleme, öneri kabul/red ve konuşmacı işlemlerinden
  sonra deşifre listesi **başa dönmez**; kaldığınız yerde kalır. Uzun
  bölümlerde “nerede kaldım?” sorunu biter.
- Araç çubuğundaki **⚠** düğmesi ve durum çubuğu **Sıradaki iş** diyaloğunu
  açar. Diyalog en önemli işi ve tam listeyi gösterir:
  **zaman çakışması**, **konuşmacı atanmamış**, **onaylı ama metin boş**,
  **anlaşılmadı gözlemi eksik**, **eşzamanlı gözlem eksik**, **kapsam boşluğu**,
  **kontrol bekleyen bölüm**, **birleştirme adayı**, **uzun bölüm**.
- Her satırda **Git** vardır; sizi o işin ilk örneğine götürür.
- Zaman damgasından **kesin** bilinen iki iş tek tıkla uygulanır:
  **eşzamanlı gözlemi** ve **anlaşılmadı gözlemini** tüm uygun bölümlere ekleme.
  Metin, konuşmacı ataması ve onay kararı **otomatik yazılmaz**.
- Bölüm durum satırında tek tık çipleri: **Konuşmacı seç**,
  **Eşzamanlı gözlem ekle**, **Anlaşılmıyor gözlemi ekle**.
- **Anlaşılmadı ama metin dolu** uyuşmazlığı uyarı olarak görünür.

### TEKNİK
- `renderSegments` ve `renderSegList` kaydırmayı tek yerden yakalar/geri yükler
  (`captureSegScroll` / `restoreSegScroll`). Çoğaltma ve benzeri işlemler
  ayrıca kod taşımaz.
- `nextWorkItems` var olan tek kaynakları sıralı iş listesine çevirir;
  `nextWorkListHtml`, `openNextWorkDialog`, `closeNextWorkDialog`, `goNextWork`, `applyNextWork` eklendi.
- `workChipsHtml` tek tık çiplerini üretir; gözlem çipi mevcut `data-obs`
  yolunu kullanır, metni değiştirmez.
- Tasarım testine `[2as2]` ve `[2as3]` bölümleri eklendi.

## v2.772 — Grafik etiketleri ve kısa kişi adları

### KULLANICI NE GÖRECEK
- Konuşmacı zaman grafiğinde hangi bilgilerin görüneceğini seçebilirsiniz:
  **Konuşmacı Kodu**, **Konuşmacı Etiketi**, **Kişi Kodu**, **Kişi Etiketi**.
- Yer: **Bulgular → Tablolar · Bölüm ayarları → Grafik etiketleri**.
- Uzun başlıklar kısaldı: **Kişi Anahtarı**, **Kişi Kodu**, **Kişi Etiketi**.
- **Konuşmacı** = kayıt içi S1/S2; **Kişi** = dosya geneli A/B/C.
- Grafikte kişi etiketi kapalıysa grafik notu da kişi etiketinden söz etmez.

### TEKNİK
- `REPORT_GRAPH_LABEL_KEYS`, `REPORT_GRAPH_LABEL_LABELS`,
  `emptyReportGraphLabels`, `normalizeReportGraphLabels` eklendi.
- `report.graphLabels` yeni dosyada: konuşmacı kodu/etiketi ve kişi kodu açık,
  kişi etiketi kapalı.
- `speakerGraphModel(c, m)` etiketi seçime göre üretir; HTML/DOCX/UDF aynı.
- `speakerGraphNote` yalnız seçili kişi bilgisi varsa kişi kodundan söz eder.
- `speakerCodeNote`, “Kişi Anahtarı”, “Kişi Kodu”, “Kişi Etiketi” kısa
  terimlerine geçti.
- Testler: 4833 birim + 612 şema; akış 400/400; UI 0.

## v2.771 — Kişi kodu ve kişi etiketi ayrı

### KULLANICI NE GÖRECEK
- Bulgular deşifre tablosunda **KİŞİ KODU** ve **KİŞİ ETİKETİ** ayrı
  sütunlardır; ikisi de sütun çiplerinden açılıp kapatılabilir.
- Kayıt konuşmacı tablosunda da **KİŞİ KODU** ve **KİŞİ ETİKETİ** ayrı
  sütunlardır.
- **Konuşmacı zaman grafiğinde** kişi kodu parantez içinde görünür:
  `S1 Ali (A)`.
- **S1/S2** kayıt içi konuşmacı; **A/B/C** dosya geneli kişidir. Kişi bağı
  yoksa **—**, eşleşme belirsizse **A?** yazar.
- Eski dosyalarda yeni sütunlar **ETİKET’ten sonra** gelir; özel sütun sırası
  korunur.

### TEKNİK
- `REPORT_COLUMN_TABLES.segments`: `segmentNo, time, speakerCode,
  speakerLabel, personCode, personLabel, text, review, obs`.
- `REPORT_COLUMN_TABLES.materialSpeakers`: `code, label, personCode,
  personLabel, chapters, duration, span`.
- `REPORT_COLUMN_ORDER_SCHEMA = 4`; eski `speakerPerson` ve `person`
  anahtarları ikiye ayrılır, kullanıcı sırası korunur.
- `segSpeakerCells` `personCode` + `personLabel` üretir; `materialSpeakerRows`
  aynı ayrımı kullanır.
- `speakerGraphModel(c, m)` kişi kodunu etikete ekler; HTML/DOCX/UDF aynı.
- Terminoloji: **Konuşmacı** = kayıt içi S1/S2; **Kişi** = dosya geneli A/B/C.
- Testler: 4831 birim + 612 şema; akış 399/399; UI 0.

## v2.770 — Bulgular tablosunda KİŞİ (A/B/C)

### KULLANICI NE GÖRECEK
- Bulgular deşifre tablosuna **KİŞİ (A/B/C)** sütunu eklendi.
- Kayıt içi **S1/S2** kodu ve **ETİKET** korunur; yeni sütun aynı kişinin
  **dosyalar arası** kodunu gösterir.
- Kişi bağı yoksa **—**, eşleşme belirsizse **A?** yazar.
- Sütun **Rapor alanları → sütun çipleri**nden kapatılabilir.
- Eski dosyalarda yeni sütun **ETİKET’ten sonra** gelir; özel sütun sırası
  korunur.

### TEKNİK
- `REPORT_COLUMN_TABLES.segments` sırası: `segmentNo, time, speakerCode,
  speakerLabel, speakerPerson, text, review, obs`.
- `REPORT_COLUMN_LABELS.segments.speakerPerson = 'KİŞİ (A/B/C)'`.
- Ağırlık: `speakerPerson: 10`, `text: 34` (metin yine en ağır).
- `REPORT_COLUMN_ORDER_SCHEMA = 3`; eski sıralarda `speakerPerson` ETİKET’ten
  sonra yerleşir, kullanıcı sırası korunur.
- `segSpeakerCells(c, m, s)` artık `person` hücresini de üretir:
  `casePersonCourtCode` + belirsizde `?`; bağ yoksa `—`.
- HTML/DOCX/UDF aynı sütunu ve değeri üretir.
- Testler: 4825 birim + 612 şema; akış 399/399; UI 0.

## v2.769 — Ses seviyesi bölümü kapalı başlar

### KULLANICI NE GÖRECEK
- Yeni dosyada **“Ses seviyesi ve kırpılma ölçümü”** bölümü **kapalı**
  gelir; rapor kısalır.
- Ölçüm yine yapılır ve saklanır; bölüm istenirse tek tıkla açılır.
- **Kırpılma** tespit edilirse Kontrol panelinde **“Kırpılma var; ses seviyesi
  bölümü kapalı”** uyarısı çıkar; **bölümü aç** ile ayrıntı rapora girer.
- Raporun **Sınırlılıklar** bölümünde kısa kırpılma uyarısı yine yazılır.
- Mevcut dosyalarda açık/kapalı ayarı **korunur**; yalnız yeni dosyalar kapalı
  başlar.

### TEKNİK
- `REPORT_SECTION_DEFS.levels.def` → `false`.
- `REPORT_SECTION_DEFS` sırası ve diğer bölüm varsayılanları değişmedi.
- `reportReadiness` içine `levelsClipped` (advisory) eklendi: kırpılma varsa ve
  `levels` bölümü kapalıysa çalışma ekranında uyarı; `openLevels` eylemi
  bölümü açar.
- Sınırlılıklardaki mevcut kırpılma paragrafı korunur; rapor metni değişmez.
- Testler: 4823 birim + 612 şema; akış 399/399; UI 0.

## v2.768 — Hazır düzen tek listede

### KULLANICI NE GÖRECEK
- **Rapor → Bölümler → Düzen ▾ → Hazır düzen** artık tek liste:
  **Dengeli**, **Sade**, **Tam**.
- Düzeni seçip **Uygula** deyin; **Varsayılana dön** yeni dosya başlangıcına
  döner.
- Üstte **“Geçerli: Dengeli / Sade / Tam / Varsayılan / Özel”** etiketi
  hangi düzenin açık olduğunu söyler. Bölümleri elle değiştirdiyseniz
  **Özel** yazar.
- Veri **silinmez**; değişiklik **Ctrl+Z** ile geri alınır.

### TEKNİK
- `reportPresetStatus(c)` bölüm görünürlüğünü Sade/Dengeli/Tam/Varsayılan/Özel
  olarak sınıflar; sıra değişikliği etiketi bozmaz.
- `reportPresetSpec(key)` tek kaynak: bölüm haritası, sıra, sayı ve açıklama.
- `applyReportPreset(key)` onay → `snapshotForUndo` → bölüm/sıra → `persist` →
  `renderReport` akışını tek yerde yürütür. Eski `applyDengeliReport` /
  `applySadeReport` bu çekirdeğe bağlandı.
- Düzen araçlarında tek `<select data-report-preset-select>`, `Uygula`,
  `Varsayılana dön` ve `data-report-preset-status` eklendi; eski iki düğme
  kaldırıldı.
- `.rsec-preset-status` CSS'i eklendi; taşma/kırpma yok.
- Testler: 4817 birim + 612 şema; akış 399/399; UI 0.

## v2.767 — Deşifre gösterim dili sadeleşti

### KULLANICI NE GÖRECEK
- Deşifre etiketleri resmî örnek şablonla uyumlu, daha doğal terimlere geçti:
  **[anlaşılmıyor]**, **[kısmen anlaşılmıyor]**, **[eşzamanlı konuşma]**,
  **[yüksek sesle]**.
- **[şüpheli]**, **[tahmin]**, **[küfür]**, **[bağırma]**, **[gülüşme]**,
  **[öksürük]** kaldırıldı. Yerine **[gülme]**, **[gülerek]**, **[öksürme]**,
  **[ağlayarak]** geldi. Böylece konuşma dışı ses ile konuşma biçimi ayrılır.
- **Yarım kelime artık tire (`-`) ile gösterilir.** `çu-` / `çuuğ-` sembol
  değildir; yalnız “duyulan ses + tire” örneğidir. Rapor anahtarı bunu açıkça
  yazar.
- Gösterim anahtarına **A/B/C** dosya geneli kişi kodu ve **?** belirsiz
  eşleşme işareti eklendi. **K1/K2 kaldırıldı**; kayıt içi kod S1/S2’dir.
- Zaman kodu **[SS:DD:SS.mmm]** olarak tanımlandı; deşifre metni kaynak ses
  kaydının yerine geçmez, belirsiz bölümler kayıtla birlikte değerlendirilir.
- **Jeffersonian işaretleri ana raporda kullanılmaz.** Rapor, ortografik
  (yazı diliyle) ayrıntılı verbatim deşifredir. Ayrıntılı fonetik/etkileşimsel
  çözümleme gerekirse bu, ana metinden ayrı bir EK-N olarak ele alınır.
- Metinde **tanımsız [etiket]** varsa rapor çıktısı kilitlenir; hangi bölümde
  hangi işaretin tanımsız olduğu yazılır.
- Yardım ve belgelerde gözlem işareti sayısı **15**’e çekildi.

### TEKNİK
- `QUICK_TAG_DEFS` 31 etiketle yeniden düzenlendi; `[anlaşılmaz]` →
  `[anlaşılmıyor]`, `[üst üste]` → `[eşzamanlı konuşma]`, `[gülüşme]` →
  `[gülme]`, `[öksürük]` → `[öksürme]`. `[kısmen anlaşılmıyor]`,
  `[yüksek sesle]`, `[gülerek]`, `[ağlayarak]` eklendi.
- `NOTATION_DEFS` dört kurala indi: `-`, `…`, `Tekrar`, `Kendini düzeltme`.
  `-` tek semboldür; `çıka-` / `çuuğ-` yalnız `reportHint` örneğidir.
- `OBS_DEFS` `overlap` etiketi “eşzamanlı konuşma”, `inaudible` etiketi
  “anlaşılmıyor bölüm” oldu.
- `notationKey` konuşmacı tablosu S1/S2, A/B/C ve ? satırlarını taşır; zaman
  kodu `[SS:DD:SS.mmm]` teknik terimler tablosunda tanımlıdır.
- `speakerCodeNote` A/B/C’yi dosya geneli kişi kodu olarak açıklar; K1/K2
  rapordan kaldırıldı. Kişi panelindeki alan `courtCode` (A/B/C) yazar.
- `reportReadiness` içine `unknownTags` (blocking) eklendi; tüm bölüm metinleri
  `unknownBracketTags` ile taranır. `[bkz. 3]`, `[...]` yanlış pozitif üretmez.
- Testler: yeni etiketler, dört yazım kuralı, A/B/C/? anahtarı, tanımsız etiket
  kilidi ve 15 gözlem sayısı doğrulanır.

## v2.766 — Belirsiz okuma notuna bölüm numarası

### KULLANICI NE GÖRECEK
- Deşifre tablosunun altındaki **belirsiz okuma notları** artık bölüm numarasını
  da taşır: **“B003 · 00:00:20.000 – 00:00:27.000 — Belirsiz okuma: …”**.
- Böylece not, deşifre tablosundaki **NO/BÖLÜM NO** sütunuyla birebir eşleşir;
  mahkeme nottaki bölümü tabloda hemen bulur.
- Bölüm numarası tablodaki sırayla aynıdır (B001, B002…). Yalnız seçimi
  yapılmış belirsiz okumalar nota girer; seçimsiz belirsiz bölüm raporu
  kilitler ve uyarıda gösterilir.
- Üç çıktı (HTML/DOCX/UDF) aynı numarayı ve metni üretir.

### TEKNİK
- `ambiguousSegmentNotes()` her notu `segmentNoLabel(si + 1)` ile başlatır.
- Bölüm numarası biçimi tek kaynak: `segmentNoLabel()` (B001).
- Testler: birim 4805, şema 612, akış 395/395; notta B001 ve üç çıktı eşitliği.

## v2.765 — Bulgular: başlık, kişi anahtarı ve yeni dosya varsayılanları

### KULLANICI NE GÖRECEK
- **“Ses kayıtlarının çözümlenmesi” başlığı düzenlenebilir.** Ayarlardaki satırın
  **✎** alanından değiştirilir; giriş metni **İçerik → Bulgular giriş metni**nde
  düzenlenir.
- **Dosya geneli kişi anahtarı artık bağımsız ana parça.**
  - **Giriş kapalı olsa bile** çizilir.
  - **↑/↓ ile gerçekten sıralanır**; girişe bağlı değildir.
  - “Alt başlıklı/Birleşik” seçimi bu parçayı etkilemez.
  - Etiketi: **“Dosya geneli kişi anahtarı (tüm kayıtlar · A/B/C)”**.
- **Yeni dosyalarda Bulgular “Alt başlıklı” gelir.** Kayıt alt parçaları
  `9.1.1.1`, `9.1.1.2`… gibi numara alır; istenirse “Birleşik”e çevrilir.
- **Varsayılan kayıt alt parça sırası:**
  1. Kayıt inceleme özeti
  2. Kayıt bilgisi
  3. **Teknik uyarılar** (uyarı varsa)
  4. Konuşmacı tablosu
  5. Zaman grafiği (veri varsa)
  6. Deşifre tablosu
  7. Belirsiz okuma notları (seçilmişse)
- Teknik uyarılar deşifreden **önce** gelir; mahkeme, deşifrenin neden eksik
  olabileceğini metne geçmeden görür.
- Eski dosyalarda **özel sıra** varsa korunur; yoksa yeni varsayılan sıra
  uygulanır.
- Üç çıktı (HTML/DOCX/UDF) aynı başlık, sıra ve metni üretir.

### TEKNİK
- `reportSubHeadings()` → `s51No`; `findingsIntroHeading()` giriş başlığını
  parça başlığından (`reportPartLabel`) ve numaradan üretir.
- `speakerKey` üç üreticide **kendi dalında** çizilir; `intro` dalından çıkarıldı.
- `REPORT_SECTION_PARTS.findings` sırası: `recordStatus`, `recordMeta`,
  `warnings`, `recordSpeakers`, `timeline`, `transcript`, `ambiguousNotes`.
- `freshCase().report.partMode.findings = 'headed'`.
- Testler: birim 4804, şema 612, akış 395/395; kişi anahtarı bağımsızlığı,
  sıralanabilirlik, özel giriş başlığı ve varsayılan sıra.

## v2.764 — Bulgular yapısı: ana parça / alt parça net

### KULLANICI NE GÖRECEK
- Bulgular ayarları artık **ağaç gibi** okunur:
  **Görünüm → Bölüm parçaları → Kayıtlar → Kayıt alt parçaları → Sütun sırası
  ve başlığı**.
- **Kayıt alt parçaları “Kayıtlar” satırının hemen altında ve girintili**
  gösterilir; hangi parçanın kayda, hangisinin bölüme ait olduğu belirsiz
  kalmaz. Başlık: **“Kayıt alt parçaları — her kayıt için”**.
- **“Kayıt blokları” → “Kayıtlar”**; **“İncelenemeyen kayıtlar” →
  “Çözümlenemeyen kayıtlar”**. İkincisi **boş/okunamayan dosya** demektir;
  “inceleme bekleyen bölüm” değildir.
- **Bulgular giriş metni artık düzenlenebilir.** Varsayılan metin hazır gelir;
  uzman değiştirebilir, **“Kayıtlı metinlerim”**e kaydedebilir ve
  **“Yerel yardımcı”** ile yalnız yazım/noktalama/resmî dil düzeltmesi
  yaptırabilir. Yeni bilgi/ölçüm/iddia eklenmez.
- Parçaların **ne zaman çıkacağı** ayarlarda yazar:
  - **Kayıt inceleme özeti:** yalnız inceleme tamamlandığında; eksik varsa
    çıkmaz, rapor kilitlenir.
  - **Teknik uyarılar:** yalnız çözümlenemeyen/konuşma bulunmayan kayıt veya
    dil tutarsızlığı varsa.
  - **Belirsiz okuma notları:** yalnız iki okumalı bölüm varsa.
  - **Konuşmacı tablosu / zaman grafiği / deşifre:** ilgili veri varsa.
- Üç çıktı (HTML/DOCX/UDF) aynı metni üretir; veri/ölçüm/onay değişmez.

### TEKNİK
- `findingsIntroText` dosya alanı (CASE_MIRROR → `report.findingsIntroText`);
  boşsa `REPORT_TEXT.s5Intro` kullanılır. `TEXT_DEFAULT_ITEMS`,
  `REPORT_NARRATIVE_FIELDS.findings`, `REPORT_FIELD_ASSISTANT` ve
  `assistant-tasks.js` → `report.findingsIntro` eklendi.
- `reportPartsInlineHtml()` kayıt alt parçalarını `records` satırının altına
  yerleştirir; `.rse-part-group.is-record-under` ile girinti.
- Etiketler: “Kayıtlar”, “Kayıt alt parçaları”, “Çözümlenemeyen kayıtlar”;
  koşullu parçaların ipuçları schema `hint` alanında.
- Testler: birim 4800, şema 612, akış 395/395; giriş metni düzenleme ve
  yapı/etiket kapıları.

## v2.763 — Rapor dili: yalnız nihai bulgular

### KULLANICI NE GÖRECEK
- **Rapor metninde uygulama/ayar dili kalmaz.** “Bölüm ayarlarından
  değiştirilebilir”, “sekme”, “düğme”, “panel” gibi ifadeler rapora girmez.
- **İnceleme tamamlanmamışsa rapor çıktısı kilitlidir.** Rapor ekranında
  “N bölümün incelemesi tamamlanmadı (KAYIT-01 00:00:29 – 00:00:34 · Kontrol
  bekliyor)” uyarısı ve **“İnceleme bölümüne git ›”** düğmesi çıkar.
- Rapor gövdesinde **“yeniden dinlenmesi gerekmektedir”, “inceleme
  beklemektedir”, “otomatik çözümleme taslağı”** gibi ara durum cümleleri
  **yazılmaz**.
- **Kayıt inceleme özeti** yalnız nihai durumu yazar: bölüm sayısı, tamamının
  dinlenmiş olması, anlaşılmadı sayısı ve seçilmiş belirsiz okuma. “Son
  kontrol/metin değişikliği” gibi iç işlem bilgisi raporda yer almaz.
- **Dosya geneli kişi anahtarı (tüm kayıtlar)** etiketi netleşti; S1/S2’nin
  kayıt içi, A/B/C’nin dosya geneli olduğu yazılır.
- **Belirsiz okuma notları** ayrı bir kayıt parçası oldu; bölüm ayarlarından
  açılıp kapatılır. **Uyarılar** parçası **Teknik uyarılar** olarak
  adlandırıldı; çözümlenemeyen/konuşma bulunmayan kayıt ve dil tutarsızlığını
  gösterir.
- Sınırlılıklarda işlem/aksiyon cümleleri (“yeniden kontrol edilmelidir”,
  “bölünmesi önerilir”) kaldırıldı; yalnız nihai sınırlılıklar yazılır.

### TEKNİK
- `isFinalSegmentReview()`: onaylı + anlaşılmadı + seçilmiş belirsiz nihai
  sayılır; bekleyen/yeniden dinlenecek/makine taslağı/seçimsiz belirsiz
  raporu kilitler.
- `firstUnreviewedTarget()` ilk eksik bölümü ve sayıyı verir; rapor uyarısı
  `data-jump-unreviewed` düğmesiyle o bölüme gider.
- `pendingBreakdown()` `ambiguousChosen` alanı eklendi; seçilmiş belirsiz
  eksik sayılmaz. `reviewStatusSentences()` ve `recordStatusText()` yalnız
  nihai metin üretir; eksik incelemede boş döner.
- `limitsMeasuredLines()` işlem/aksiyon satırlarını üretmez; kapsam ve ses
  tutarlılığı cümleleri nihai tespit diline çevrildi.
- Bulgular kayıt parçalarına `ambiguousNotes` eklendi; üç üreticide koşullu
  basılır. Etiketler: “Dosya geneli kişi anahtarı”, “Kayıt inceleme özeti”,
  “Teknik uyarılar”.
- Testler: birim 4798, şema 612, akış 395/395; rapor tutarlılığında uygulama
  dili ve ara durum cümlesi yasağı.

## v2.762 — Bulgular: ayar yeri ve sütun düzeni netleşti

### KULLANICI NE GÖRECEK
- **Rapor ayarları → “Alanlar” sekmesinin adı “Sütunlar” oldu.** Sekme açılınca
  sütun paneli **açık** gelir; aradığınız sıra/başlık/genişlik hemen görünür.
- **Bulgular deşifre tablosu** sütun listesinin **en üstünde** durur.
- Sütunlar sekmesinin başında **“Bulgular ayarları”** kutusu ve
  **“Bulgular bölüm ayarlarını aç”** düğmesi vardır; kayıt blokları, tablo
  yoğunluğu ve zaman biçimi tek tıkla açılır.
- Her tablo için **“Sırayı sıfırla”** ve **“Genişlikleri sıfırla”**, en altta
  **“Tüm sıra ve genişlikleri varsayılana döndür”** düğmesi eklendi.
- **NO sütunu artık 27% genişlik ve kalın yazı almıyor.** Eski genel “ilk
  sütun = etiket sütunu” kuralı zaman tablolarına uygulanmıyordu; bu yüzden NO
  aşırı geniş görünüyordu. Artık içeriği kadar dar ve normal yazı.
- Bulgular bölüm ayarları başlıklara ayrıldı: **Görünüm · Bölüm parçaları ·
  Sütun sırası ve başlığı · Kayıt bloğu**. Neyin nerede olduğu tek bakışta
  görünür.
- Üç çıktı (HTML/DOCX/UDF) aynı sırayı ve genişliği kullanır; veri/ölçüm/onay
  değişmez.

### TEKNİK
- `.paper-table.fit-time td/th:first-child { width:auto; font-weight:normal }`
  ile app.css’teki genel 27% + kalın kuralı zaman tablolarında ezildi.
- `REPORT_COLUMN_TABLE_LABELS.segments` → **Bulgular deşifre tablosu**;
  `renderReportColumns()` tablo listesinde `segments` ilk sırada.
- `#reportColumnsBox` varsayılan **open**; `data-rcol-order-reset`,
  `data-rcol-all-reset` ve `data-open-findings-settings` eylemleri eklendi.
- Bulgular parça düzenleyicisine `Görünüm / Bölüm parçaları / Sütun sırası ve
  başlığı` başlıkları eklendi.
- Testler: birim 4793, şema 612, akış 394/394; NO sütunu genişlik oranı ve
  Bulgular ayarı geçişi gerçek Chromium’da ölçülür.

## v2.761 — Bulgular: sütun sırası düzeltmesi

### KULLANICI NE GÖRECEK
- **NO sütunu artık gerçekten ilk sırada.** v2.760 öncesinde kaydedilmiş
  dosyalarda sütun sırası eski varsayılanla (NO sonda) saklıydı; bu dosyalarda
  eski **varsayılan** sıra bir kez yeni sıraya çekilir. Kullanıcının kendi
  yaptığı **özel sıra korunur**.
- Bölüm ayarlarındaki sütun çipleri artık **tablodaki gerçek sırayı** gösterir;
  “NO ilk görünüp raporda son çıkma” çelişkisi biter.
- **“Sütun başlıkları · genişlik · sıra”** düğmesi artık Rapor ayarları
  çekmecesini **Alanlar** sekmesinde açar ve sütun panelini açar; sıra, başlık
  ve genişlik oradan değiştirilir.
- Üç çıktı (HTML/DOCX/UDF) aynı sırayı kullanır; veri, ölçüm ve onay değişmez.

### TEKNİK
- `report.columnOrderSchema` = 2; `migrateReportColumnOrder()` eski varsayılan
  `segments` sırasını (`time…segmentNo`) yeni sıraya (`segmentNo,time…`) çeker.
  Özel sıra eşleşmediği için korunur.
- `reportColumnChips()` `REPORT_COLUMN_TABLES` yerine `reportColumnOrderFor()`
  kullanır.
- Sütun paneli kısayolu `setReportSettings(true)` + `applyReportSideTab('fields')`
  çağırır; yalnız `<details>` açmak yetmiyordu.
- Testler: birim 4792, şema 612, akış 391/391; eski/özel sıra ve panel açılışı
  akış testinde doğrulanır.

## v2.760 — Bulgular: deşifre tablosu sütun düzeni

### KULLANICI NE GÖRECEK
- Deşifre tablosundaki **BÖLÜM NO** sütununun adı **NO** oldu ve sütun
  açıldığında **ilk sırada** gelir. Varsayılan kapalı kalır.
- Bölüm numaraları **B001, B002, B003…** biçiminde yazılır; sabit genişlik
  sayesinde hizalı görünür. Okuma metnindeki bölüm no da aynı biçimi kullanır.
- Bulgular deşifre tablosunun **zaman biçimi** seçilir: **Kısa (varsayılan)**,
  **Tam** veya **Rapor biçimini izle**. Kısa biçim milisaniyeyi korur
  (`00:06.000`) ve zaman sütununu daraltır; tablo metne daha fazla yer bırakır.
- Bulgular ayarlarındaki **“Sütun başlıkları · genişlik · sıra”** düğmesi
  sütun sırası, başlık ve genişlik panelini açar; sütunlar istenen sıraya
  taşınabilir, başlıkları değiştirilebilir.
- Üç çıktı (HTML/DOCX/UDF) aynı sütunları, aynı değerleri ve aynı zaman
  biçimini üretir; veri, ölçüm ve onay değişmez.

### TEKNİK
- `REPORT_COLUMN_TABLES.segments` → `['segmentNo','time','speakerCode',
  'speakerLabel','text','review','obs']`; `REPORT_COLUMN_LABELS.segments.segmentNo`
  → `NO`; `REPORT_COLUMN_WEIGHTS.segments` aynı sıraya çekildi.
- `segmentNoLabel(n)` tek biçim (`B001`); Bulgular tablosu ve okuma metni aynı
  işlevi kullanır.
- `report.findingsTimeFormat` (`short` | `full` | `auto`, varsayılan `short`);
  `tcRange(a, b, format)` ve `ambiguousSegmentNotes(m, format)` biçimi taşır.
- Üç üreticide satır sırası yeni sütun sırasına göre; `segmentNo` açıkken ilk
  sütun. Testler: birim 4789, şema 612, akış 389/389; rapor tutarlılığında
  B001 ve kısa zaman denetimi.

## v2.759 — Bulgular: kayıt düzeyi görünürlük ve özet doğruluğu

### KULLANICI NE GÖRECEK
- Bulgular → Tablolar · Bölüm ayarları → **Kayıt bloğu** içinde, seçili kayıt
  için **“Bu kaydı Bulgular’da göster”** anahtarı eklendi. Kapalıyken o kaydın
  başlığı ve parçaları raporda **hiç çizilmez**; veri silinmez, istendiğinde
  geri açılır.
- Hiçbir parçası çizilmeyen kayıt artık **boş başlık** bırakmaz.
- 0 bayt/okunamayan kayıt atlandığında **numara boşluğu oluşmaz**: kayıtlar
  çizilen sıraya göre 9.1.1, 9.1.2… numaralanır.
- **Kayıt kontrol özeti** durumları tek tek yazar: *onaylı · kontrol bekliyor ·
  anlaşılmadı · belirsiz okuma · yeniden dinlenecek · makine taslağı*.
  Onaylayan kişi ekip üyesi kimliğiyle değil, **adıyla** yazılır.
- Bulgular giriş metni güncel davranışı anlatır; parçaların görünürlüğü ve
  sırası bölüm ayarlarından değiştirilebilir.
- Deşifre tablosunda metni boş bölümün hücresi boş kalmaz; **“—”** yazılır.
- Üç çıktı (HTML/DOCX/UDF) aynı metni üretir; veri, ölçüm ve onay değişmez.

### TEKNİK
- `report.recordHidden` (materyal kimliği → true); `normalizeRecordHidden()`
  yalnız `true` değerlerini tutar. Profillere ve profil dışa aktarımına girmez.
- Kayıt başlığı üç üreticide **çizilen kayıt sayacı** ile numaralanır; içerik
  yoksa başlık basılmaz.
- `recordStatusText(c, m)` → `pendingBreakdown` ile ayrık sayılar; ekip üyesi
  kimliği `teamMemberName(c, id)` ile ada çevrilir. Eski tek argümanlı çağrı
  geriye dönük çalışır.
- Testler: birim 4779, şema 612, akış 386/386; rapor tutarlılığında 0 bayt/
  gizli kayıt/boş parça senaryosu; üç çıktı eşitliği.

## v2.758 — Bulgular: tablo yoğunluğu

### KULLANICI NE GÖRECEK
- **Bulgular → Tablolar · Bölüm ayarları → Tablo yoğunluğu** eklendi:
  **Rapor varsayılanı / Rahat / Sıkı**.
- Seçim yalnız **Bulgular’daki konuşmacı ve deşifre tablolarına** uygulanır;
  raporun diğer tabloları rapor biçimindeki yoğunluğu izler.
- **Sıkı** seçilince HTML’de tablo sınıfı, DOCX’te hücre iç boşluğu, UDF’te
  hücre boşluğu ve satır aralığı küçülür.
- Boş bırakılırsa rapor biçiminin yoğunluğu geçerlidir.
- Üç çıktı aynı metni korur; veri/ölçüm/onay değişmez.

### TEKNİK
- `report.findingsDensity` ('' | comfortable | compact); `findingsDensity(c)`
  boşsa rapor biçiminin yoğunluğunu döndürür.
- HTML `paperTable(..., { cls: 'paper-table is-compact' })`; CSS
  `.paper-table.is-compact`.
- DOCX `wTable(..., { density })`; UDF `table(..., { density })` hücre boşluğu
  ve satır aralığı.
- Testler: birim 4770, şema 612, akış 386/386; üç çıktı eşitliği.

## v2.757 — Bulgular: isteğe bağlı bölüm numarası sütunu

### KULLANICI NE GÖRECEK
- Bulgular deşifre tablosuna **BÖLÜM NO** sütunu eklendi.
- **Varsayılan kapalıdır**; sütun çiplerinden açılır. Açılınca her satır
  **1, 2, 3…** numarası taşır.
- Kapalıyken **mevcut tablo genişlikleri değişmez.**
- Üç çıktı (HTML/DOCX/UDF) aynı sütunu ve değeri üretir.
- Veri, onay, ölçüm ve rapor metni değişmez; yalnız izleme sütunu eklenir.

### TEKNİK
- `REPORT_COLUMN_TABLES.segments` → `segmentNo`; `REPORT_COLUMN_DEFAULT_OFF.segments`
  → `segmentNo`; başlık `BÖLÜM NO`.
- `REPORT_TEXT.segmentHeadersObs` yedinci başlık; üç üretici satıra `String(si+1)`
  ekler.
- `reportTableColumns` genişlik modeli: varsayılan kapalı ve kapalı sütunlar
  model dışında; kullanıcı tarafından kapatılan sütunlar eski davranışta olduğu
  gibi modelde kalır. Böylece yeni sütun kapalıyken genişlik kaymaz.
- Testler: birim 4767, şema 612, akış 383/383; üç çıktı eşitliği.

## v2.756 — Bulgular: kişi anahtarı ve kayıt kontrol özeti

### KULLANICI NE GÖRECEK
- **Okuma metnindeki kişi anahtarı Bulgular’a taşındı:** isteğe bağlı
  **“Kişi anahtarı (A/B/C)”** Bulgular girişinde görünür.
- Her kayda isteğe bağlı **“Kayıt kontrol özeti”** eklendi: bölüm sayısı,
  onaylı/bekleyen, anlaşılmadı/belirsiz, **son kontrol** ve **son metin
  değişikliği** (kim/ne zaman).
- İkisi de **yeni dosyalarda açık**, eski dosyalarda kapalıdır; bölüm
  ayarlarından açılıp kapatılır; başlık/sıra kayıt kayıt düzenlenir.
- **Okuma metni ayrı bir Bulgular kopyası değildir.** Aynı bölümlerden türeyen
  okuma görünümüdür; Bulgular kanıt/denetim tablosu olarak kalır.
- Üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- `findings` parçaları: `speakerKey` (üst düzey), `recordStatus` (kayıt alt
  parçası); `defaultOff: true`; `freshCase` yeni dosyada açar.
- `recordStatusText(m)`: sayı/onay/bekleyen/diğer + son `reviewedAt/By` + son
  `history.at/actor`; yalnız kayıtlı veri.
- HTML/DOCX/UDF bulgular girişi ve kayıt bloğu aynı parçaları basar.
- Testler: birim 4764, şema 612, akış 381/381; üç çıktı eşitliği.

## v2.755 — Bulgular: kayıt kayıt başlık, sıra ve alt başlıklı gösterim

### KULLANICI NE GÖRECEK
- Bulgular → Tablolar · Bölüm ayarları → **Kayıt bloğu** artık tek düzenleyici:
  **“Tüm kayıtlar (varsayılan)”** veya tek kayıt seçilir.
- Aynı satırlardan **parça aç/kapat**, **başlık düzenle** ve **sıra taşı**
  yapılır; kayıt seçilince yalnız o kayıt ezilir.
- **“Alt başlıklı” gösterim Bulgular’da da çalışır:** her kayıt parçası
  `5.1.1.1` gibi alt başlık alır.
- **“Bu kayıt için varsayılana dön”** görünürlük, başlık ve sırayı birlikte
  siler.
- Sütunlar tüm kayıtlar için ortaktır; kayıt kayıt sütun farkı yoktur.
- **“İncelenemeyen kayıtlar”** boş/okunamayan kayıtları anlatır; incelenmemiş
  kayıt demek değildir.
- Üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

### TEKNİK
- `report.recordPartTitles` ve `report.recordPartOrder`: materyal kimliği →
  parça başlığı/sırası; `normalizeRecordPartTitles/Order`.
- `recordPartOrderOf` genel alt parça sırasını devralır; kayıt özel sırası ezer.
- `reportPartLabel(..., materialId)` kayıt başlığını genel başlığın önüne alır.
- `findingsChildTitle` + `reportPartMode(c,'findings')==='headed'`; HTML/DOCX/UDF
  ortak.
- `speakerGraphHtml/Docx` başlık seçeneği; DOCX boşluk korunur.
- Testler: birim 4756, şema 612, akış 380/380; üç çıktı eşitliği.

## v2.754 — Bulgular: kayıt kayıt parça ayarı

### KULLANICI NE GÖRECEK
- **Rapor → Bulgular → Tablolar · Bölüm ayarları** içinde **Kayıt kayıt**
  bölümü eklendi.
- Önce kayıt seçilir (KAYIT-01, KAYIT-02…); yalnız o kaydın **kayıt bilgisi,
  konuşmacı tablosu, zaman grafiği, uyarılar ve deşifre tablosu** açılıp
  kapatılır.
- Diğer kayıtlar genel “Kayıt bloğu” varsayılanını kullanır.
- **“Bu kayıt için varsayılana dön”** özel ayarı siler.
- Seçim HTML/DOCX/UDF üçünde aynı uygulanır; veri silinmez.
- Parça başlığı ve sırası şimdilik **genel** ayardan gelir.

### TEKNİK
- `case.report.recordParts`: materyal kimliği → bulgu alt parçası → açık/kapalı.
- `normalizeRecordParts` (schema): yalnız `findings` kayıt alt parçaları; boş/
  bilinmeyen atılır. Profillere ve profil dışa aktarımına **girmez**.
- `reportPartOn(c, parent, key, materialId)`: kayıt özel ayarı genel ayarı ezer.
- HTML/DOCX/UDF bulgular döngüsü `P(cd.key, m.id)` ile kayıt bağlamını geçirir.
- Bölüm düzenleyicide kayıt seçici + parça kutuları + varsayılana dön.
- Testler: birim 4746, şema 612, akış 378/378; üç çıktı eşitliği.

## v2.753 — Rapor özeti: okuma kılavuzu

### KULLANICI NE GÖRECEK
- Raporun başına **numarasız “RAPOR ÖZETİ”** bölümü eklendi.
- **Yeni dosyalarda açık**, eski dosyalarda kapalıdır; Rapor → Bölümler’den
  açılıp kapatılır. Numara kaydırmaz.
- Özet yalnız **sayı, durum ve bölüm işareti** yazar: kaç kayıt, toplam süre,
  kaç bölüm, kaç onaylı/bekleyen, hangi bölümde ne var.
- **Yöntem, sınırlılık ve sonuç metinlerini okumaz**; onları tekrar etmez,
  yeni iddia/kanaat eklemez. Yerel model kullanılmaz.
- Veri yoksa bölüm çizilmez; eksik veri uydurulmaz.
- HTML/DOCX/UDF üçünde aynı metni üretir.

### TEKNİK
- `schema.js` → `summary` (def:false, unnumbered, `RAPOR ÖZETİ`).
- `reportSummaryLines()` / `reportSummaryHasData()`: yalnız sayı/durum/numara;
  `methodText`, `limitationsText`, `conclusionText` **okunmaz**.
- HTML/DOCX/UDF `summary` üreticileri; `reportBlockRenders` kapısı.
- `REPORT_TEXT.summaryNote` + `summaryScopePointer`.
- Testler: birim 4738, şema 612, akış 373/373; üç çıktı eşitliği.

## v2.752 — Komut paleti, mobil alt sayfa ve oturum sayacı

### KULLANICI NE GÖRECEK
- **Ctrl+K** (Cmd+K) **komut paleti**: komutları arar, ok tuşlarıyla gezer,
  Enter ile çalıştırır. Kaynak mevcut komut kaydıdır; etiket kopyası yok.
- Yardımcı ve özet pencereleri **760 px altında alt sayfa** olarak açılır;
  dar ekranda kırpılmaz.
- Ayarlar → Yardımcı bölümünde **oturumluk sayaç**: istek, parça, kabul, ret,
  uyarı, hata. **Metin ve anahtar tutulmaz**, kayda yazılmaz; sayfa kapanınca
  sıfırlanır. “Oturum sayacını sıfırla” ile elle temizlenir.
- Rapor/ölçüm/onay değişmez.

### TEKNİK
- `searchCommands()` (commands.js) saf süzgeç; palet `COMMANDS` kaydından çizilir.
- `runCommand` görünüm dışındaki komutları `selector` ile çalıştırır.
- `openCommandPalette` / `renderCommandPalette` / `setCommandPaletteIndex`;
  Ctrl/Cmd+K, açık diyalog varken açılmaz.
- `assistantMetrics` oturumluk sayaç; `renderAssistantMetrics`.
- `@media (max-width: 760px)` alt sayfa stilleri.
- Testler: birim 4725, şema 612, akış 371/371.

## v2.751 — Kısa özet: model yok, yalnız metindeki cümleler

### KULLANICI NE GÖRECEK
- Deşifre metninin üst şeridine **Özet** düğmesi eklendi.
- Seçili metin varsa ondan, yoksa bölümün tamamından **en çok 3 cümle** seçilir;
  **yeni cümle veya kelime üretilmez.**
- **Yerel modele hiçbir metin gönderilmez.** Özet salt okunur pencerede
  gösterilir; **Panoya kopyala** ile alınır.
- Terim yazım tutarlılığı da modelle değil, mevcut **Aa** paneliyle
  deterministik olarak bulunur; düzeltme yine sizin seçiminizle yapılır.
- Rapor, ölçüm, onay ve kayıt değişmez.

### TEKNİK
- `extractiveSummary()` / `splitSummarySentences()`: cümle seçimi, içerik
  sözcüğü sıklığı; özgün cümle sırası korunur; yeni metin üretilmez.
- `openSegmentSummary()`: seçim veya bölüm metni; `#summaryDialog` salt okunur;
  `Panoya kopyala`.
- Terim tutarlılığı için LLM görevi **bilerek eklenmedi**; mevcut deterministik
  `Aa` paneli tek yol.
- Testler: birim 4721, şema 612, akış 365/365.

## v2.750 — Uzun metinler parçalara bölünerek gönderilir

### KULLANICI NE GÖRECEK
- Yerel yardımcı **4000 karakterden uzun** deşifre/rapor metinlerini artık
  sessizce reddetmiyor; metin paragraf/cümle sınırlarından parçalara bölünür.
- Önizlemede **kaç parça** gönderileceği yazar; fark ekranında parçaların
  birleştirildiği belirtilir.
- Her parça ayrı yanıtlanır; yanıtlar aynı sırayla birleştirilir. Parçalar
  arasındaki boşluk/yeni satırlar korunur.
- **24000 karakter** üstünde metni kısaltma uyarısı verilir.
- Soru cevabı parçalanmaz; dayanaklar çok uzunsa azaltmanız istenir.
- Rapor/ölçüm/onay verisi değişmez; kabul edene kadar metne yazılmaz.

### TEKNİK
- `assistantTextChunks()` + `joinAssistantChunks()`: parça metni + özgün
  ayırıcı; birleşim kaynağın yapısını korur.
- `splitAssistantText()` geriye uyumlu sarmalayıcı.
- `openAssistantTask` → `chunkCount`; `sendAssistantTask` parça döngüsü;
  `requestAssistantText()` token retry'i parça başına uygular.
- `chunk: true` yalnız deşifre ve rapor görevlerinde; `question.answer` hariç.
- Testler: birim 4717, şema 612, akış 363/363.

## v2.749 — Uyarılar tek tek onaylanır; soru cevabı yardımcısı

### KULLANICI NE GÖRECEK
- Kaynakta olmayan sayı/özel ad artık farkın **içinde sarı işaretle** görünür.
- Tek bir “kabul” kutusu yok: **her uyarı ayrı kutudur**; hepsi işaretlenmeden
  **“Uyarılı öneriyi uygula”** açılmaz. Tek tıkla toplu onay olmaz.
- **Dosya → Cevaplanacak sorular** bölümünde her soruya **Yerel yardımcı
  (dayanaklarla)** eklendi: soru + bağlı dayanak bölümleri gönderilir.
- Öneri mevcut cevaba göre fark olarak gösterilir; kabul edene kadar cevaba
  yazılmaz. Dayanakta olmayan sayı/ad yine tek tek onay ister.
- Rapor/ölçüm/onay verisi değişmez; delil günlüğüne AI kaydı yazılmaz.

### TEKNİK
- `assistantGuardTokens()`: yeni sayı/özel ad listeleri; farkta `mark.sa-guard`.
- Uyarı kutusu: `data-assistant-ack="${i}"`; kabul yalnız tümü işaretliyken.
- `question.answer` görevi (hedef `question.answer`, 6000 karakter).
- `openAssistantForQuestion()`: `q.evidence` bölümlerinden zaman damgalı
  dayanak metni; fark `diffBase` = mevcut cevap.
- `openAssistantTask` → `diffBase` desteği; boş mevcut metinde tek sütun öneri.
- Testler: birim 4703, şema 612, akış 359/359.

## v2.748 — Yerel yardımcı rapor alanlarında: yöntem, sınırlılık, sonuç

### KULLANICI NE GÖRECEK
- Rapor görünümünde bölüm düzenleyicide **İnceleme yöntemi**, **Teknik
  sınırlılıklar** ve **Sonuç ve kanaat** alanlarında **Yerel yardımcı** düğmesi.
- Alandaki metin önce önizlemede görünür; **Gönder** demeden ağ isteği yok.
  Öneri fark olarak gösterilir; **kabul edene kadar alana yazılmaz**.
- Görev istemi yeni bilgi, ölçüm, tarih, ad, mevzuat künyesi veya iddia
  eklemeyi yasaklar; sayı/özel ad koruması ve açık onay korunur.
- Kabul edilen metin normal düzenleme olarak kaydedilir; üç çıktıya aynı girer.
  Delil günlüğüne AI/model kaydı yazılmaz.

### TEKNİK
- `assistant-tasks.js` → `report.method`, `report.limitations`,
  `report.conclusion` görevleri (hedef: `methodText`, `limitationsText`,
  `conclusionText`).
- `REPORT_FIELD_ASSISTANT` eşlemesi; bölüm düzenleyicide `data-rse-assist`.
- `openAssistantForReportField()`: alan metni, doğrulama, kabulde input olayı +
  rapor tazeleme.
- Testler: birim 4698, şema 612, akış 348/348.

## v2.747 — Llama Windows hazır adresi: 9931

### KULLANICI NE GÖRECEK
- Ayarlar → Yardımcı → hazır adreslere **Llama Windows · 9931** eklendi.
- Bu uygulama Windows sistem tepsisinde çalışır ve `llama serve` sürecini
  yönetir; varsayılan portu **9931**’dir.
- Adres `http://localhost:9931` olarak dolar; OpenAI uyumlu
  `/v1/models` ve `/v1/chat/completions` uç noktaları kullanılır.
- 8080 yalnız llama.cpp varsayılanıdır; o düğme yerinde kaldı.
- Bağlantı testi yine yalnız model listesini okur; metin göndermez.

### TEKNİK
- `LA_COMMON_ENDPOINTS` → `llamawin` (openai, `http://localhost:9931`).
- Ayar notu ve yardım metni güncellendi.
- Testler: birim 4692, şema 612, akış 346/346.

## v2.746 — Yerel yardımcıya üç yeni giriş: sağ tık, ⋮ menüsü, kısayol

### KULLANICI NE GÖRECEK
- Yerel yardımcı artık dört yerden açılır:
  - metin kutusunun üstündeki **Yerel yardımcı** düğmesi (seçim),
  - deşifre listesinde kelimeye **sağ tık / uzun bas** menüsünde **Yerel yardımcı**,
  - bölümün **⋮** menüsünde **Yerel yardımcı (seçim veya bölüm)**,
  - **Ctrl+Shift+Y** (Cmd+Shift+Y).
- Seçim varsa yalnız seçim; yoksa kelime veya bölümün tamamı gönderilir.
  Önizleme her zaman ne gideceğini gösterir; **Gönder** demeden ağ isteği yok.
- Pencere, fark ve kabul/ret akışı değişmedi. Düğme keşfedilebilirlik için
  yerinde kaldı.
- Rapor metni, ölçüm ve onay verisi değişmez.

### TEKNİK
- `commands.js` → `word.assist`; kelime menüsü kayıttan üretilir.
- Bölüm `⋮` menüsüne `data-assistant-seg` eklendi.
- `handleSegKey` → Ctrl/Cmd+Shift+Y; açık pencere varken çalışmaz.
- `assistant-tasks.js` → `assistantSourceFromRange` / `assistantSourceFromSelection`
  saf seçim/aralık çözümlemesi; birim testli.
- Yardım ve alt kısayol listeleri güncellendi; tasarım testi giriş yollarını
  denetler.
- Testler: birim 4691, şema 612, akış 346/346.

## v2.745 — Yerel yardımcı: tek ortak pencere ve görev kaydı

### KULLANICI NE GÖRECEK
- Yerel yardımcı artık deşifre satırının içinde açılmıyor; **tek ortak pencere**
  var. Pencere her metin alanından açılabilir; deşifre düzeltmesi bu çekirdeğe
  taşındı.
- Akış değişmedi: önce gönderilecek metin, sağlayıcı ve model görünür;
  **Gönder** demeden ağ isteği yapılmaz. Öneri fark olarak görünür;
  **kabul edene kadar metne yazılmaz.**
- Pencere Esc, × veya **Kapat** ile kapanır; kabul edilen metin normal metin
  düzenlemesi olarak geçmişe/geri almaya girer.
- Kaynakta olmayan sayı/özel ad uyarısı ve ikinci göz kilidi korunur.
- Rapor metni, ölçüm ve onay verisi değişmez.

### TEKNİK
- Yeni `assets/assistant-tasks.js`: DOM'suz görev kaydı (`id`, etiket, amaç,
  `maxChars`, hedef, koruma, sistem istemi, kullanıcı istemi) ve
  `buildAssistantMessages()`. İstem üretimi ile sayı/özel ad koruması app.js'ten
  buraya taşındı; kopya tanım kalmadı.
- `index.html` → `#assistantDialog`; app.js içinde ortak `openAssistantTask()`,
  `renderAssistantDialog()`, `sendAssistantTask()`, `acceptAssistantTask()` akışı.
- Eski satır içi `.seg-assistant` bandı, `assistantBandHtml` ve `m.__assistant`
  oturum durumu kaldırıldı. Yardımcı stilleri pencereye taşındı.
- Testler: birim 4682, şema 612, akış 340/340.

## v2.744 — Yerel yardımcı: otomatik token, temiz günlük

### KULLANICI NE GÖRECEK
- Varsayılan **en çok token 1024**; zaman aşımı **30 sn**.
- Yanıt boş kalır ve `finish_reason=length` gelirse uygulama otomatik olarak
  **2048**, gerekirse **4096** token ile yeniden dener; başarılı sınırı saklar.
- `reasoning_content` düzeltilmiş metin sayılmaz; boş içerikte “model düşünme
  içeriğinde kaldı” açıklaması görünür.
- **Önemli düzeltme:** yerel yardımcı artık **delil günlüğüne AI/model bilgisi
  yazmaz.** Yardımcı bir taslak aracıdır; kabul edilen metin normal metin
  düzenlemesi olarak geçmişe/geri almaya girer. Vaka günlüğü şişmez.
- Genel kullanım planı: `docs/YEREL_YARDIMCI_GENEL_PLANI.md`.

### TEKNİK
- `assistantResponseMeta()`: bitiş nedeni, içerik ve reasoning ayrılır.
- `assistantRetryTokens()`: 2048 → 4096; 4096'da durur.
- `sendAssistantRequest()` otomatik yeniden deneme döngüsü; başarılı token
  sınırı `akis.localAssistant` ayarına yazılır.
- S4'ten `assistantLog()`/`logEvent()` çağrıları kaldırıldı; delil günlüğüne
  AI kaydı yazılmaz. Tam metin/anahtar zaten yazılmıyordu.
- Test: **4670 birim + 612 şema**; akış **336/336**; `akis-denetimi --kati` 0;
  `ui-denetim --kati` 96 hücre 0; CSS ölü bildirim 0.

## v2.743 — Yerel yardımcı: seçili metin önerisi, fark, kabul/ret

### KULLANICI NE GÖRECEK
- Deşifrede bir metin seçip **“Yerel yardımcı”** düğmesine basın.
- Önce **gönderilecek metin, sağlayıcı ve model** gösterilir; **“Gönder”**
  demeden ağ isteği yapılmaz.
- Öneri **fark** olarak gösterilir (eklenen/çıkarılan). **Kabul edene kadar
  metne yazılmaz**; “Reddet” metni değiştirmez.
- Kaynakta olmayan **yeni sayı veya özel ad** varsa uyarı çıkar; kabul için
  “uyarıları gördüm” işareti gerekir.
- Kabul/ret ve öneri üst verisi **delil günlüğüne** yazılır; tam metin ve API
  anahtarı günlüğe girmez.
- Otomatik uygulama, toplu değiştirme veya “AI onayladı” yoktur. İkinci göz
  modunda öneri kapalıdır; öneriyi dosya sorumlusu uygular.
- Rapor/ölçüm/onay verisi kendiliğinden değişmez.

### TEKNİK
- `ASSISTANT_SYSTEM_PROMPT` / `assistantUserPrompt()`: yalnız yazım, noktalama
  ve akıcılık; anlam/yeni bilgi yasağı.
- `cleanAssistantSuggestion()` kod çitini temizler; `assistantGuardWarnings()`
  yeni sayı ve cümle ortası büyük harfli özel adı yakalar.
- Seçim `selectionStart/End` ile alınır; en çok 4000 karakter. Metin
  değişmişse gönderim/kabul reddedilir.
- `sendAssistantRequest()` `buildChatRequest` + `parseChatResponse` kullanır;
  yalnız seçim gönderilir, `AbortController` zaman aşımı vardır.
- `assistantBandHtml()` önizleme/yükleniyor/hata/fark durumlarını çizer;
  kabul `applyTextEdit` + `pushSegmentHistory` + `persist` ile yapılır.
- `assistantLog()` yalnız sağlayıcı/model, karakter sayısı, kısa SHA-256 ve
  karar yazar; tam metin/anahtar yok.
- Test: **4661 birim + 612 şema**; akış **333/333**; `akis-denetimi --kati` 0;
  `ui-denetim --kati` 96 hücre 0; CSS ölü bildirim 0.

## v2.742 — Yerel yardımcı: hazır adresler ve model otomatik doldurma

### KULLANICI NE GÖRECEK
- Ayarlar → Yardımcı panelinde **yaygın yerel sunucu adresleri** tek tıkla
  doldurulur: Ollama (11434), llama.cpp (8080), LM Studio (1234), vLLM (8000).
- “Bağlantıyı test et” model listesini alır; **model alanı boşsa ilk modeli
  otomatik yazar** ve ayarı saklar. Her seferinde model adı/port yazmak gerekmez.
- Model alanında açılır liste vardır; sunucudaki modeller arasından seçilebilir.
- Metin gönderilmez; yalnız model listesi okunur. Rapor/ölçüm/onay değişmez.

### TEKNİK
- `LA_COMMON_ENDPOINTS` (Ollama/llama.cpp/LM Studio/vLLM) tek kaynak; panel
  düğmeleri ve URL datalist buradan üretilir.
- Başarılı bağlantı testi `#laModelList` datalistini doldurur; model boşsa ilk
  model yazılır ve `akis.localAssistant` ayarına kaydedilir.
- Test: **4653 birim + 612 şema**; akış **324/324**; `akis-denetimi --kati` 0;
  `ui-denetim --kati` 96 hücre 0; CSS ölü bildirim 0.

## v2.741 — Yerel metin yardımcısı: ayar ve bağlantı testi

### KULLANICI NE GÖRECEK
- **Ayarlar → Yardımcı** sekmesi eklendi. Ollama veya OpenAI uyumlu yerel
  sunucu (llama.cpp, LM Studio, vLLM) adresi, model adı ve isteğe bağlı API
  anahtarı girilir.
- **Varsayılan kapalıdır.** Kullanıcı açmadan hiçbir ağ isteği yapılmaz.
- **Bağlantıyı test et** yalnız model listesini okur (`GET /api/tags` veya
  `GET /v1/models`). **Bu sürümde deşifre metni gönderilmez.**
- Genel internet adresleri varsayılan **reddedilir**; yalnız localhost/özel ağ
  kullanılır. İstisna kutusu kapatılırsa kullanıcı açıkça uyarılır.
- API anahtarı **kaydedilmez**; sekme kapanınca silinir. CORS / Private Network
  Access / zaman aşımı hataları anlaşılır mesajla görünür.
- “Varsayılana dön” ayarı ve oturum anahtarını temizler.
- Rapor, ölçüm ve onay verisi değişmez.

### TEKNİK
- Yeni `assets/local-assistant.js`: sağlayıcı ön ayarları, adres doğrulama,
  model listesi isteği/yanıtı, sohbet isteği/yanıtı (S4 için hazır), hata
  eşleme ve enjekte edilebilir `fetchImpl` ile bağlantı testi.
- Yerel/özel ağ denetimi: localhost, 127/8, ::1, 10/8, 172.16/12, 192.168/16,
  169.254/16, IPv6 ULA/link-local ve `.local`; genel adres reddi.
- `GET` dışında istek yok; bağlantı testi gövde göndermez. Sohbet isteği
  oluşturulabilir ama bu sürümde çağrılmaz.
- Ayarlar dört sekme: Görünüm · Model · Yardımcı · Depolama. Yeni panel
  `data-settings-section="assistant"`; ayar `akis.localAssistant` anahtarında,
  API anahtarı yalnız oturum belleğinde.
- `surum-testi` artık `local-assistant.js` importunun sürümlü olduğunu denetler.
- Test: **4648 birim + 612 şema**; akış **321/321**; `akis-denetimi --kati` 0;
  `ui-denetim --kati` 96 hücre 0; CSS ölü bildirim 0.

## v2.740 — Deşifre yazım işaretleri: yarım kelime, durak, tekrar

### KULLANICI NE GÖRECEK
- Deşifrede yarım kalan kelime, durak, tekrar ve kendini düzeltme için tek
  yazım standardı vardır: `çu-`, `çuuğ-`, `…`, `ben, ben`, `şey, kıyafeti`.
- “Etiket ekle” menüsünde **Yazım işaretleri** grubu: **Yarım kelime (-)** ve
  **Duraksama (…)** imlece doğrudan yazar. Otomatik tamamlama/tahmin yoktur;
  `çu-` yazımı kullanıcı tarafından yapılır.
- Raporun **Deşifre gösterim anahtarı** bölümüne **Yazım işaretleri** tablosu
  eklendi; örnekler HTML, DOCX ve UDF çıktısında aynıdır.
- Metinde tanımsız `[etiket]` varsa etiket menüsü uyarır. `[...]`, `[bkz. 3]`
  gibi alıntı/eksiltme köşeli parantezleri değiştirilmez.
- Eski metinler toplu dönüştürülmez; standart yeni yazımda geçerlidir.
- Ses, ölçüm, onay ve diğer rapor metinleri değişmez.

### TEKNİK
- `NOTATION_DEFS` (5 satır) tek kaynak: `çu-`, `çuuğ-`, `…`, tekrar, kendini
  düzeltme. `QUICK_TAG_DEFS`'ten ayrıdır; `[etiket]` değildir.
- `NOTATION_INSERTS` (2 düğme) + `insertNotationAt()` saf ekleme: boşluk
  eklemez, seçim varsa değiştirir, imleç yoksa sona ekler.
- `unknownBracketTags()`: yalnız küçük harfli sözcük etiketlerini denetler;
  `[bkz. 3]` ve `[...]` dokunulmaz. Etiket menüsünde `role="status"` uyarı.
- `notationKey` artık **beş tablo**: konuşmacı kodları, metin işaretleri,
  yazım işaretleri, gözlem işaretleri, teknik terimler. Satırlar tek kaynaktan
  üretilir; üç çıktı aynı tabloyu basar.
- `notationKeyIntro` yazım işaretlerini ve “otomatik tamamlama yok” kuralını
  anlatır. Yardım “Hızlı etiketler” bölümü güncellendi.
- Test: **4612 birim + 612 şema**; akış **310/310**; `akis-denetimi --kati` 0;
  `ui-denetim --kati` 96 hücre 0; CSS ölü bildirim 0.

## v2.739 — Kelime menüsü: dinlet, A–B, zaman, etiket, not

### KULLANICI NE GÖRECEK
- Deşifre listesindeki bir kelimeye **sağ tık** veya dokunmatikte **uzun bas**
  (500 ms) aynı menüyü açar: **Kelimeyi dinlet · A–B döngüsü · Zamanı kopyala ·
  Etiket ekle · Not ekle**.
- Menü klavyeden **Shift+F10** veya **Menü** tuşuyla da açılır; ok tuşları,
  Home/End ve **Esc** çalışır.
- **Etiket ekle** imleci kelimenin sonuna koyup mevcut hızlı etiket menüsünü
  açar; etiket metne o noktada girer.
- **Not ekle** mevcut çalışma defterini bölüm bağlantısı işaretli olarak açar;
  yeni not alanı/modeli yoktur.
- **Zamanı kopyala** kelimenin başlangıç zamanını panoya yazar; yaklaşık
  kelime zamanında “yaklaşık” bilgisi görünür.
- Metin alanında yazarken kelimeye tıklamak **imleci kaybettirmez**; oynatma
  yine metin odağını bırakır (v2.738). Metin alanı odaktayken küçük
  **“Düzenleme · F8 oynatır, Esc çıkar”** durumu görünür.
- Rapor metni, ölçüm, onay ve üç çıktı değişmez.

### TEKNİK
- `assets/commands.js`: DOM'suz `WORD_ACTIONS` (beş eylem) + `wordActionById`.
  Menü etiketleri app.js'te kopyalanmaz; `duzen-testi` tek kaynağı denetler.
- `assets/app.js`: `openWordMenu` / `closeWordMenu` / `runWordAction`; sağ tık
  ve uzun basma aynı menüyü açar. Konum `clampSegMenuPosition` ile görünür
  alana oturtulur; `role="menu"`, `role="menuitem"`, ok/Home/End/Esc.
- Uzun basma: `wordLongPressReached(elapsed, moved)` saf eşik yardımcısı
  (500 ms / 8 px); kaydırmayı engellemeyen pasif pointer dinleyicisi; menü
  açıldıysa ardından gelen sentetik tıklama yutulur.
- Düzenleme odağı: aynı bölümün textarea'sı odaktayken kelimeye `mousedown`
  varsayılanı iptal edilir; `editorTopHtml` içine yalnız `:focus-within` ile
  görünen düzenleme durumu eklendi.
- `segWordHtml`: kelime span'ları `tabindex="-1"` ile programatik odaklanabilir;
  Shift+F10/Menü tuşu kelime menüsünü açar.
- CSS: `.word-menu` başlığı/ölçüsü, kelime `:focus-visible` çerçevesi,
  `.sd-edit-state` durumu (`review-layer.css`, `reading-layer.css`).
- Yardım: kelime menüsü ve Shift+F10 anlatıldı; `docs/METIN_ENVANTERI.md`
  yeniden üretildi. `VERSION_NOTICES` 2.739 notu eklendi.
- Sürüm zinciri: `index.html` **altı** `?v=` (beş CSS + app.js) artık
  `surum-testi` tarafından denetleniyor; `review-layer.css` de kapsama alındı.
- Test: **4587 birim + 612 şema**; akış **308/308**; `akis-denetimi --kati` 0;
  `ui-denetim --kati` 96 hücre 0; CSS ölü bildirim 0.
- Akış testi: imleç takibi adımı önce zoomu sıfırlar ve eski bölüm durma
  hedefini temizler; kısa span/yeniden kullanılan oynatıcı yanlış kırmızı
  üretmez.

## v2.738 — Dinleme odağı: metinden çık, güvenle oynat

### KULLANICI NE GÖRECEK
- Metni düzelttikten sonra **▶** veya bölüm dinleme başlarken metin alanının
  odağı **otomatik bırakılır**; Boşluk artık metne yazmaz, kaydı oynatır/durdurur.
- Metin alanında yazarken güvenli oynat/durdur için **F8** eklendi.
- Metin alanının ipucunda ve yardımda “yazarken Boşluk harf ekler; dinlemek
  için Esc veya F8” yazar.
- Yerel metin yardımcısı için ayrıntılı plan eklendi:
  `docs/YEREL_METIN_YARDIMCISI_PLANI.md`.
- Veri, ölçüm ve rapor değişmez.

### TEKNİK
- `releaseEditorFocus(m)`: metin/input/select odağını bırakır, aktif satıra
  odaklanır. `playWholeRecording`, `playSegmentRange`, `playWordWindow` ve
  `toggleLoop` başında çağrılır.
- `F8` global oynat/durdur; `handleSegKey` içinde `typing` kapısından önce.
- Ana oynat düğmesi `aria-keyshortcuts="Space F8"` taşır; textarea ipucu
  güncellendi.
- Yerel yardımcı planı: Ollama, llama.cpp, LM Studio, vLLM, OpenAI uyumlu
  sağlayıcılar; tarayıcı içi model yalnız deneysel pilot; varsayılan kapalı,
  yalnız yerel ağ, öneri → diff → kabul/ret, günlük.
- Test: birim 4579 + şema 612; akış 297/297; UI 0; CSS 0.

## v2.737 — Alt kısayol listesi tamamlandı

### KULLANICI NE GÖRECEK
- İnceleme ekranının altındaki **Klavye kısayolları** listesine **F**
  (otomatik bölüm geçişi), **G** (canlı kelime vurgusu), **O** (üst üste
  işaretle), **D** (liste yoğunluğu), **L** (dinleme modu) ve **H** (oynatma
  imleci takibi) eklendi.
- Yardım ekranındaki liste ile alt liste artık aynı kısayolları gösteriyor.
- Uygulama davranışı, veri, ölçüm ve rapor değişmez.

### TEKNİK
- `renderSegments` alt kısayol metni tamamlandı.
- Tasarım testine “alt kısayol listesi tam” ve “yardım kısayol listesi tam”
  kapıları eklendi; yeni kısayol listeden sessizce düşemez.
- Test: birim 4579 + şema 612; akış 293/293; UI 0; CSS 0.

## v2.736 — Model farkı metnin altında; metin alanı büyütülebilir

### KULLANICI NE GÖRECEK
- Model çıktısı ayrı düğme/pencere yerine, fark varsa **deşifre metninin
  altında otomatik açılan** tek katlanabilir blokta görünür.
- Modelde olup sizde olmayan kelimeler **altın işaretli**; sizde olup modelde
  olmayanlar ayrı satırda yazılır. Blok başlığına tıklayınca kapanır.
- **Metin alanı sağ alt tutamaçtan dikey büyütülebilir**; uzun metin kırpılmaz.
- Ham çıktı değiştirilmez; rapora onayladığınız metin girer. Kayıt, onay,
  ölçüm ve rapor değişmez.

### TEKNİK
- `wordDiffTokens`: LCS tabanlı kelime farkı (400 kelimeye kadar; üstünde ham
  metin gösterilir). `asrDiffHtml`: `<details class="sd-asr-diff" open>` bloğu.
- `asrPopoverHtml` / `openAsrPopover` / popover stilleri kaldırıldı; model
  rozeti `span` oldu, eylem yok. Metin altında tek blok.
- Textarea `resize: vertical; max-height: 60vh; overflow:auto`; vurgu katmanı
  ResizeObserver ile eşlenir.
- Test: birim 4579 + şema 612; akış 293/293; UI 0; CSS 0.

## v2.735 — Yardım: tüm kısayollar ve durum çıktısı

### KULLANICI NE GÖRECEK
- Yardım → **Klavye kısayolları** listesi tamamlandı: **F** otomatik bölüm
  geçişi, **G** canlı kelime vurgusu, **O** üst üste işaretle, **D** liste
  yoğunluğu, **L** dinleme modu, **Alt+←/→** kelime gezinmesi ve **Alt+Enter**
  kelimeyi dinlet artık tek listede.
- **Hızlı çalışma ritmi** bölümüne kelime doğrulama tekniği eklendi.
- **Durum çipleri ve model çıktısı** bölümü eklendi: “Ses: hazır”, “Model
  çıktısı farklı” ve “Bölüm durumu”nun ne anlattığı açıklandı.
- Uygulama davranışı, veri, ölçüm ve rapor değişmez.

### TEKNİK
- Yalnız `assets/help-content.js` metinleri güncellendi; sürüm ve yardım
  başlıkları birlikte artırıldı.
- Test: birim 4573 + şema 612; akış 292/292; UI 0; CSS 0.

## v2.734 — Durum ve model çıktısı sadeleşti

### KULLANICI NE GÖRECEK
- **“Ses: hazır” çipi artık her bölümde görünmez.** Yalnız ses yoksa uyarı
  olarak çıkar. Böylece her bölümün ayrı sesi varmış izlenimi kalkar.
- Durum satırının adı **Bölüm durumu** oldu.
- **“Model çıktısı farklı” çipi yalnız bilgi verir**, tıklanmaz. Ham çıktı,
  metin kutusunun sağ üstündeki tek **Model çıktısı** düğmesiyle açılır.
- Model çıktısı kutusu dar panelde kırpılmaz; **Kapat ×**, **Esc** veya
  dışarı tıklama ile kapanır.
- Kayıt, deşifre metni, onay, ölçüm ve rapor değişmez.

### TEKNİK
- `statusRowHtml`: ses çipi `hidden` başlar; `refreshAudioState` ses hazırsa
  `display:none` yapar, yoksa uyarıyı gösterir.
- Model farkı çipi `button`/`data-asr-open` yerine bilgi `span`'ı oldu; tek
  eylem `data-asr-toggle`. `positionAsrPopover` kutuyu `position:fixed` ile
  görünür alana oturtur. `data-asr-close`, Esc ve dışarı tıklama kapatır.
- Test: birim 4573 + şema 612; akış 292/292; UI 0; CSS 0.

## v2.733 — Dinleme modu: sağ panel katlanır, liste genişler

### KULLANICI NE GÖRECEK
- İnceleme ekranında **Dinle** düğmesi veya **L** tuşu sağdaki bölüm
  düzenleme panelini katlar; deşifre listesi genişler.
- Böylece dinlerken aynı metin **aynı anda iki yerde görünmez**.
- Düzenlemek için aynı düğme (**Düzenle**) veya **L** ile panel geri açılır.
- Seçim bu tarayıcıda hatırlanır; dosya verisine/rapora yazılmaz.
- Kelime vurgusu, tıklama, Akış/Dizin yoğunluğu, onay, ölçüm ve rapor değişmez.

### TEKNİK
- `reviewListen` + `setReviewListen`: `body.listen-mode`, `akis.listenMode`.
- `#reviewListenBtn` düğmesi ve `L` kısayolu.
- `body.listen-mode #view-audio > .panel.segment-panel { display:none }`;
  901 px üstünde grid iki sütuna iner, orta sütun genişler.
- Test: birim 4573 + şema 612; akış 290/290; UI 0; CSS 0.

## v2.732 — Deşifre listesi yoğunluğu ve canlı satır takibi

### KULLANICI NE GÖRECEK
- Deşifre listesi iki yoğunlukta görüntülenir:
  - **Akış:** tam metin (varsayılan).
  - **Dizin:** tek satır; taşarsa `…` ile kısalır. Hızlı gezinme ve
    birleştirme/bölme sırasında satırları ayırt etmek için.
- Yoğunluk araç çubuğundaki ≡ düğmesi veya D tuşuyla seçilir; seçim bu tarayıcıda hatırlanır.
  Dosya verisine ve rapora yazılmaz.
- Çalınan satır seçiliyse liste onu görünür tutar. Listeyi elle kaydırdıysanız
  takip 5 saniye beklemede kalır; imleçle kavga etmez.
- Kelime vurgusu, tıklama, onay, ölçüm ve rapor değişmez.

### TEKNİK
- `SEG_DENSITIES` / `SEG_DENSITY_LABELS` / `segDensityPref` /
  `setSegDensity`: Akış-Dizin tercihi `akis.segDensity` anahtarında saklanır.
- `bindSegListFollow`: `wheel`, `pointerdown`, `touchstart`, `keydown` ile
  kullanıcı kaydırması işaretlenir; `refreshLiveStrip` yalnız seçili satır
  çalınıyorsa ve son 5 sn elle kaydırma yoksa `scrollListToItem` çağırır.
- `#seg-list.is-index` CSS: tek satır, `text-overflow: ellipsis`.
- Test: birim 4573 + şema 612; akış 285/285; UI 0; CSS 0.

## v2.731 — Deşifre listesinde kelime vurgusu ve kelimeye tıklama

### KULLANICI NE GÖRECEK
- Deşifre listesindeki **her kelime tıklanabilir**: tek tık kelimenin başına
  konumlanır, çift tık kelimeyi kısa bir pencereyle dinletir, Alt+tık kelime
  aralığını A–B döngüsüne alır.
- Çalarken **okunan kelime listede** altın arka planla vurgulanır; geçmiş
  kelimeler soluklaşır. Vurgu artık sağdaki düzenleme panelinde değil, çalınan
  satırdadır; aynı kelime iki yerde vurgulanmaz.
- Klavyeden **Alt+←/→** önceki/sonraki kelime, **Alt+Enter** geçerli kelimeyi
  dinletir.
- Model kelime zamanı vermediyse vurgu ve tıklama bölüm içi **oransal ve
  yaklaşık**tır; ipucunda “≈” ile belli edilir. Rapora kelime zamanı yazılmaz.
- Model çıktısı bilirkişi metninden farklıysa satırda **M** rozeti görünür;
  tıklayınca sağ paneldeki ham çıktı açılır. Metin birleştirilmez.
- Kayıt, deşifre metni, onay, ölçüm ve rapor değişmez.

### TEKNİK
- `segWordSpans` / `segWordHtml`: metni konum koruyarak kelime span'larına
  ayırır; `data-word-index`, `data-word-t`, `data-word-exact` taşır.
- `wordSeekTime` / `wordWindowRange`: tam (model `words`) veya oransal
  (yaklaşık) kelime zamanı; pencere bölüm sınırını aşmaz.
- `markTextFollow` artık `#seg-list` içindeki çalınan satırı hedefler; yalnız
  sınıf değişir, DOM yeniden yazılmaz. `refreshLiveStrip` ana oynatmada da
  kelime vurgusunu besler.
- `handleWordClick`, `playWordWindow`, `stepWord`, `playWordAtPlayhead`:
  tek tık/çift tık/Alt+tık ve Alt+ok kısayolları.
- Model farkı rozeti `data-model-open`; sağ panelde `openAsrPopover` açar.
- Test: birim + şema, akış, tasarım, UI ve performans testleri güncellendi.

## v2.730 — Spektrogram üstünde dalga daha yumuşak

### KULLANICI NE GÖRECEK
- Spektrogram + dalga birlikte açıkken dalga çizgileri **yarı saydam**.
- Spektrogram renkleri dalganın arkasından daha rahat görünür; dalga yine
  okunur kalır.
- Dalga tek başına açıkken görünüm değişmez.
- Kayıt, deşifre, onay, ölçüm ve rapor değişmez.

### TEKNİK
- `drawWave` `specOn` dal: halo `rgba(255,255,255,.34)`, çekirdek
  `rgba(8,18,30,.58)`. Spek kapalıyken mevcut mavi çizim korunur.
- Test: 4544 birim + 612 şema; akış 275/275; UI 0; CSS 0.

## v2.729 — Yumuşak imleç takibi: zoom’da görünüm doğal kayar

### KULLANICI NE GÖRECEK
- Zoom yapılmış zaman ekseninde çalarken görünüm **sıçramadan** kayar;
  oynatma imleci görünür alanın %65’inde tutulur.
- Dalga ~30 fps, spektrogram ~10 fps yenilenir; göz yormayan doğal bir kayma.
- **H** ile aç/kapat; duraklatınca kaydırma durur.
- Spektrogram kayma sırasında yeniden hesaplanmaz; görünür aralığın 2,5 katı
  bir kez hesaplanır, kaydıkça önbellekten dilim çizilir.
- Kayıt, deşifre, onay, ölçüm ve rapor değişmez.

### TEKNİK
- `startPlayheadFollow` / `smoothFollowPlayhead`: rAF döngüsü, %65 eşik,
  dalga 33 ms, spek 100 ms tazeleme; `play`/`pause`/`ended` ile başlar/durur.
- `drawSpectrogramBase(canvas, spec, view)`: geniş spektrogram önbelleğinden
  görünür dilimi çizer. `redrawSpectrogramView` yalnız dilim çizer.
- `toggleSpectrogram`: görünür aralığın 2,5 katını hesaplar; önbellek
  görünürü kapsıyorsa FFT çalışmaz. Yenileme toast’ları sessiz.
- Test: 4543 birim + 612 şema; akış 275/275; UI 0; CSS 0.

## v2.728 — Dinleme alanı: panel genişlikleri, imleç takibi, sade araç çubuğu

### KULLANICI NE GÖRECEK
- **Sol ve sağ paneller sürüklenebilir:** Kayıt listesi ve bölüm düzenleme
  paneli tutamaçla genişletilip daraltılır; çift tık varsayılana döner.
- **Oynatma imleci takibi:** Zoom yapılmış eksende çalarken görünüm imleci
  izler. **H** ile açılıp kapatılır; duraklatınca kaydırma durur.
- **Filtreler canlı ve sade:** Yalnız ikon + sayı; aktif çip dolu renkte.
  Etiketler ipucunda ve ekran okuyucuda korunur.
- **Kapsam belirgin:** Boşluk varsa altın, yoksa yeşil; soluk değil.
- **Tek ilerleme:** “Kontrol” kelimesi tekrarlanmaz; çubuk ve yüzde tek yerde.
  Bölüm panelindeki seçici **Bölüm kararı** olarak adlandırıldı.
- **Araçlar görünür:** Klavye modu, öncelik, paragraf ve terim düğmeleri “⋯”
  menüsünden çıkarıldı.
- Kayıt, deşifre, onay, ölçüm ve rapor değişmez.

### TEKNİK
- `panel-resizer`: sol 180–420 px, sağ 260–520 px; merkez en az 360 px;
  `akis.panelLeft` / `akis.panelRight` tercihleri.
- `keepPlayheadVisible`: çalarken imleç görünür pencerenin dışına çıkarsa
  `setTimelineView` ile %35 kaydırma; `followState.playhead` + H.
- Filtre çipleri `.lbl` gizli, aktif çip `--accent` dolgulu; kapsam
  `.coverage-tool` yeşil/altın.
- Test: 4542 birim + 612 şema; akış 274/274; UI 0; CSS 0.

## v2.727 — Dinleme alanı: sürüklenebilir zaman ekseni + tuval hizası

### KULLANICI NE GÖRECEK
- **Zaman ekseni artık sürüklenebilir:** Oynatıcı ile transkript arasındaki
  tutamaçla dalga/spektrogram/konuşmacı şeridine istediğiniz yüksekliği verin.
  Çift tık normal boyuta döner; tercih hatırlanır.
- **Tuval şişmesi giderildi:** Spektrogram açıkken konuşmacı şeridini veya
  dalgayı kapatıp açınca yazıların/çizgilerin yatayda büyümesi sorunu bitti.
  Dalga, bölüm şeridi, konuşmacı şeridi ve spektrogram aynı çizim genişliğini
  kullanır.
- “Büyüt” düğmesi kaldırıldı; yerine serbest sürükleme geldi.
- Kayıt, deşifre, onay, ölçüm ve rapor çıktıları değişmez.

### TEKNİK
- `fitTimelineCanvases`: gizli tuvalin 200 px'e düşmesini engeller; tüm
  katmanlar `.wave-layers` genişliğine hizalanır.
- `bindTimelineResizer`: `--timeline-h`, 84–360 px, çift tık sıfırlama,
  klavye Home/End/↑/↓, `akis.timelineHeight` tercihi.
- `setTimeLayer` / `toggleSpectrogram` / ResizeObserver: katman açılınca ve
  boyut değişince tuvalleri yeniden ölçer; spektrogram 180 ms gecikmeyle
  yeniden çizilir.
- Test: 4532 birim + 612 şema; akış 261/261; UI 0; CSS 0.

## v2.726 — Spektrogram netleşti + sınır senkronu + zaman ekseni büyütme

### KULLANICI NE GÖRECEK
- **Spektrogram renkleri standartlaştı:** Viridis ölçeği (koyu mor → teal →
  sarı). Renkler artık algısal olarak eşit adımlı ve renk körlüğünde okunur.
- **Renk ölçeği görünür:** “zayıf → güçlü” çubuğu ve göreli dB aralığı yazar.
  Renkler **dBFS değildir**; kayda göre görelidir.
- **Sınır çizgileri anlaşılır:** Spektrogramda **mavi** çizgi aktif bölümün
  sınırı, **sarı** çizgiler diğer bölümlerin sınırları, **beyaz** oynatma
  imlecidir.
- **A–B aralığı geri geldi:** A ve B seçilince arada saydam altın bant oluşur;
  ana dalgada ve spektrogramda görünür.
- **Eş zamanlı güncelleme:** Mouse ile sınır sürükleyince veya Sınır panelinde
  −/+ kullanınca bölüm listesi, sınır paneli, ana dalga ve spektrogram çizgileri
  birlikte güncellenir.
- **Zaman ekseni büyütme:** “Büyüt” düğmesi dalga/spektrogram/konuşmacı
  şeridine daha çok yer verir; transkript listesi o sırada kısalır. “Küçült” ile
  geri döner, tercih hatırlanır.
- Kayıt, deşifre, onay, ölçüm ve rapor çıktıları değişmez.

### TEKNİK
- `specColor`: viridis LUT; `SPEC_DYNAMIC_RANGE_DB = 70`; `specFloorDb`.
- `drawSpectrogramBase` + `drawSpectrogramOverlay`: ısı haritası önbelleklenir;
  sınır/A–B/oynatma değişince yalnız kaplama yeniden çizilir.
- `drawLoopBand`: ana dalga, stereo dalga ve spektrogramda A–B bandı.
- `applyBoundaryDrag` / `nudgeBoundary` / `refreshSegWave` /
  `syncPlaybackPosition`: `syncBoundaryPanel` + `redrawSpectrogramOverlay`.
- `timeline-large` sınıfı + `akis.timelineLarge` tercihi.
- Test: 4528 birim + 612 şema; akış 260/260; UI 0; CSS 0.

## v2.725 — Bölüm düzenleme sadeleşti: sınır ana eksende

### KULLANICI NE GÖRECEK
- **Ayrı “Zaman / dalga” paneli kaldırıldı.** Bölüm dalgası, spektrogram,
  zoom ve bölme ana zaman ekseninde zaten var; aynı işler iki yerde
  durmuyor.
- **Manuel Başlangıç / Süre / Bitiş girişleri kaldırıldı.** Bu değerler
  bölüm listesinde ve ana eksende görünür; bölüm düzenleme ekranı metne
  odaklanır.
- **Tek “Sınır” paneli:** Ana eksendeki **Sınır** düğmesi hassas sınırı
  (0,01 · 0,05 · 0,1 sn) ve **A–B döngüsünü** açar. Başlangıç/Bitiş
  değerleri panelde milisaniyeli okunur; kaydırma düğmeleriyle değiştirilir.
- **Metin alanı genişledi.** Bölüm düzenleme tek sütun; gereksiz alan ve
  düğme yığını yok.
- Kayıt, deşifre metni, onay, ölçüm ve rapor çıktıları değişmez.

### TEKNİK
- `segDetailHtml`: `.sd-left sd-tech`, `.sd-times-compact` ve
  `data-tech-toggle` kaldırıldı; `.sd-body-text` tek sütun.
- `tl-boundary` paneli: `data-boundary-panel`, `data-nudge-step`,
  `data-nudge="start|-"` / `data-nudge="end|+"`, `data-loop-a/b/toggle`.
- `syncBoundaryPanel(m)`: aktif bölümün milisaniyeli zamanlarını ve A–B
  göstergesini tazeler. `openActiveBoundary(m)` paneli açar/kapatır.
- `nudgeBoundary`: değişiklikten sonra ana dalgayı ve sınır panelini tazeler.
- Test: 4514 birim + 612 şema; akış 254/254; UI 0; CSS 0.

## v2.724 — Yavaş dinleme + iki konuşmacı arasında dönme

### KULLANICI NE GÖRECEK
- **Daha yavaş dinleme:** Oynatma hızı artık **0,1× · 0,15× · 0,2×** değerlerine
  kadar iner. İki konuşmacıyı ayırt ederken kayıt daha yavaş dinlenir.
- **Tek düğmeyle geri dönme:** Oynatıcıdaki **↺ 2 sn** son 2 saniyeyi geri sarıp
  tekrar çalar (**R**). Bölüm sınırına ve metne dokunmaz.
- **Öteki konuşmacıya gitme:** **⇄↑ / ⇄↓** düğmeleri öteki konuşmacının en yakın
  sözüne gider (**Shift+↑ / Shift+↓**). İki konuşmacı arasında karşılaştırma tek
  adımda yapılır.
- **İnce sarma:** **Shift+← / Shift+→** 1 saniye, **← / →** 5 saniye sarar.
- Hız yalnız dinlemeyi değiştirir; kayıt, deşifre metni, onay, ölçüm ve rapor
  değişmez.

### TEKNİK
- `PLAYBACK_SPEEDS`: `0.1, 0.15, 0.2, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2`.
- `replayLastSeconds(m, 2)`: imleci geri sarar, bölüm/A–B durma hedefini korur.
- `otherSpeakerIndex(segments, index, dir)`: kimlik (yoksa ad) ile farklı
  konuşmacının en yakın bölümünü bulur; atanmamış bölümleri atlar.
- `seekStepSeconds(shiftKey)`: 1 sn / 5 sn.
- Test: 4511 birim + 612 şema; akış 253/253; UI 96 hücre 0; CSS 0.

## v2.723 — Zoom sonrası bölüme gitme + sınır tutamaçları

### KULLANICI NE GÖRECEK
- **Zoom’da tıklama artık oraya götürür:** Yakınlaştırılmış zaman ekseninde
  bir bölüme/boşluğa tıklayınca görünüm o ana kayar; oynatma imleci görünmeyen
  bir noktada kalmaz.
- **Sınır tutamaçları daha kolay:** Başlangıç/bitiş tutamacı daha geniş çubuk
  oldu; yakalama alanı 14 px’e çıktı. Fare tutamacın üzerine gelince imleç
  değişir ve “Başlangıç/Bitiş” yazar.
- **Hangi sınır olduğu belli:** Üzerine gelince zaman etiketi
  “Başlangıç 00:12.345” / “Bitiş 00:12.345” olur; tutamaç büyür.
- Veri, ölçüm, onay, rapor metni ve üç çıktı değişmedi.

### TEKNİK
- `ensureTimelineShows(m, t)`: seçilen bölüm görünüm dışındaysa
  `setTimelineView` ile ortalar; `seekToSegmentStart` ve `seekPlayerTo` kullanır.
- Tutamaç yakalama 14 px; `m.__hoverBoundary` / `m.__boundaryDrag`;
  `setBoundaryCursor` canvas imlecini ve başlığı günceller; tutamaç geniş
  `roundRect` çubuk olarak çizilir.
- Test: 4482 birim + 612 şema; akış 246/246; UI 96 hücre 0; CSS 0.

## v2.722 — Erken teslim UYAP tarihine göre; varsayılana dön; Dosya sırası

### KULLANICI NE GÖRECEK
- **Erken teslim artık doğru tarihle:** UYAP alındısında gönderim tarihi varsa
  o, yoksa rapor tarihi esas alınır. Künyede kısa **“Erken teslim: 10 gün erken /
  Süresinde / X gün gecikmeli”** satırı yazılır.
- **Varsayılana dön:** Kapak ve Künye bölüm ayarlarında **“↺ Varsayılana dön”**
  düğmesi; alanların açık/kapalı seçimini varsayılana döndürür, başlık ve sıra
  korunur.
- **Dosya sayfası sırası:** Künye → Taraflar → Görev → Kapsam → Sorular →
  Bilirkişi → Ekip → Kişiler → Fizikî dosya → Arşiv. Sorular artık sonda değil,
  kapsamdan hemen sonra.
- Veri, ölçüm, onay ve üç çıktı aynı metni üretir.

### TEKNİK
- `reportIdentityParts` erken teslimde `uyapReceipt.at` → `reportDate` sırası;
  etiket “Erken teslim”.
- `resetReportParts(parent)` + `data-part-reset`; `CASE_SECTIONS` sırası ve
  şablon numaraları güncellendi.
- Test: 4482 birim + 612 şema; akış 246/246; UI 96 hücre 0; CSS 0.

## v2.721 — Rapor kapak/künye varsayılanları + erken teslim; yardım genişliği

### KULLANICI NE GÖRECEK
- **Kapak varsayılanı:** Yalnız **Rapor başlığı, İlgi, Görevlendirme Tarihi,
  İnceleme Tarihi, Rapor Tarihi, Rapor No, Bilirkişi Adı ve Sicil** açık; diğer
  alanlar kapalı. İstediğiniz an Bölüm ayarlarından açılır.
- **Künye varsayılanı:** **Mahkeme/Merci, Dosya No, Dava Konusu, Dava Tarihi,
  Davacı/Davacı Vekili, Davalı/Davalı Vekili, Görevlendirme Tarihi, Verilen Süre**
  ve **Erken Teslim** açık; diğerleri kapalı.
- **Erken teslim:** Son teslim ve rapor tarihi biliniyorsa künyede
  “Erken teslim (rapor tarihine göre): 10 gün erken / Süresinde / X gün
  gecikmeli” satırı yazılır. Tarih yoksa satır yazılmaz; değer uydurulmaz.
- **Yardım genişliği:** Paragraflardaki 72 karakter sınırı kaldırıldı; metin
  çizimlerle aynı genişlikte.
- Veri, ölçüm, onay ve üç çıktı aynı metni üretir.

### TEKNİK
- `REPORT_SECTION_PARTS.cover/identity` varsayılanları `defaultOff` ile
  güncellendi; `earlyDelivery` parçası eklendi.
- `reportIdentityParts` erken teslimi `deliveryInfo` (son teslim − rapor tarihi)
  ile hesaplar; etiket “rapor tarihine göre”.
- Yardım `#helpDialog .help-body p { max-width: none; }`.
- Test: 4481 birim + 612 şema; akış 246/246; UI 96 hücre 0; CSS 0.

## v2.720 — Yardım sayfası yeniden düzenlendi: içindekiler + arama + çizimler

### KULLANICI NE GÖRECEK
- Yardım penceresi artık **iki panelli**: solda **içindekiler**, sağda içerik.
  Bir başlığa tıklayınca o bölüme gider.
- **Arama** kutusu: yazdıkça yalnız eşleşen bölümler kalır; “N bölüm” sayısı
  görünür.
- **Üç çizim:** inceleme üç sütunu, zaman ekseni katmanları, rapor akışı
  (UDF/DOCX).
- Pencere genişletildi (1080 px); başlık sabit, gövde kaydırılır. Dar ekranda
  içindekiler gizlenir, arama kalır.
- İçerik metni değişmedi; yalnız yeni “Hızlı bakış” bölümü eklendi.

### TEKNİK
- `setupHelpDialog`: h3 başlıklarından içindekiler, arama, **mutlak kaydırma**
  (`scrollIntoView` kullanılmaz).
- `HELP_HTML` içine 3 erişilebilir SVG (`role="img"` + `<title>`).
- Yardım boyut sınırı 70 KB → 100 KB, bölüm sınırı 50 → 55.
- Test: 4473 birim + 612 şema; akış 246/246; UI 96 hücre 0; CSS 0.

## v2.719 — Bilgi mimarisi: Sorular Dosya'ya, Yöntem kaldırıldı, üst sekmeler sadeleşti

### KULLANICI NE GÖRECEK
- **Sorular artık Dosya'da:** Mahkemenin cevaplanacak soruları dosya düzeyindedir;
  İnceleme'nin üstündeki “Sorular” sekmesi kaldırıldı. Sorular **Dosya → 10 ·
  Cevaplanacak sorular** bölümünde yazılır; cevaplar raporda verilir.
- **“Yöntem ve değerlendirme” alt sekmesi kaldırıldı:** Yöntem, sınırlılık ve
  sonuç metinleri yalnız Rapor görünümünde düzenlenir; ikinci kopya yok.
- **Üst düğmeler sadeleşti:** İnceleme'de “Deşifre / Sorular” sekmeleri yok;
  yalnız tek çalışma alanı ve mobilde “Odak” düğmesi var.
- Eski bağlantılar kırılmaz: `#/inceleme/sorular` ve `#/questions` otomatik
  olarak `#/dosya/sorular`a gider.
- Veri, deşifre, onay, rapor metni ve üç çıktı değişmedi.

### TEKNİK
- Dosya formuna `case-sec-10` (Sorular) eklendi; `CASE_SECTIONS`, slug ve rota
  eşlemeleri güncellendi.
- İnceleme `review-tabs` ve `review-questions` DOM'u kaldırıldı; `setReviewTab`
  tek çalışma alanına indirildi.
- Soru girişleri `#casePageBody .case-questions` üzerinden delege edilir;
  `renderQuestions` kök yoksa sessizce çıkar.
- Test: 4473 birim + 612 şema; akış 246/246; UI 96 hücre 0; CSS 0.

## v2.718 — Kapsam ile kontrol yüzdesi ayrıldı; boşluk beyanı

### KULLANICI NE GÖRECEK
- **İki yüzde artık karışmıyor:** Araç çubuğundaki ilerleme **“Kontrol %X”**
  olarak yazılır; bu, var olan bölümlerin dinlenip onaylanma oranıdır.
  **“Kapsam %X · N boşluk”** ise kaydın bölüm içinde kalan süresidir; %100 olması
  zorunlu değildir (boşluk sessizlik olabilir).
- **Boşluk beyanı:** Kapsam panelinde **“Boşlukları dinledim — konuşma yok”**
  düğmesi var. İşaretlerseniz rapor “bölümlenmemiş aralıklar dinlenmiş; konuşma
  bulunmadığı için ayrı bölüm oluşturulmamıştır” der. İşaretlemezseniz “bu
  aralıklar ayrıca değerlendirilmelidir” der. Beyan **otomatik üretilmez**;
  boşluklar değişince geçersiz olur; geri alınabilir.
- **Rapor dili:** “1 dakika bölümlenmemiş aralık var” gibi program dili yerine,
  dinlenmiş/dinlenmemiş ayrımını açıkça söyleyen cümleler kullanılır.
- Veri, ölçüm, onay ve üç çıktı aynı metni üretir.

### TEKNİK
- `material.gapReview = { sig, at }` şemaya eklendi; normalize imza + zaman tutar.
- `coverageGapSignature` / `gapReviewState` / `setGapReview`; kapsam panelinde
  beyan ve geri alma; boşluk listesi değişince imza uyuşmaz.
- Rapor: `narrativeFacts` → `gapSec`, `gapsReviewed`; sınırlılık, yöntem ve sonuç
  cümleleri buna göre yazılır.
- Test: 4473 birim + 612 şema; akış 246/246; UI 96 hücre 0; CSS 0.

## v2.717 — Üst üste konuşma: sınırı sürükle, menüden çoğalt

### KULLANICI NE GÖRECEK
- **Fazla düğmeler kaldırıldı.** Bölüm zaman satırındaki “Başlangıç = imleç”,
  “Bitiş = imleç” ve “Üst üste kopya” düğmeleri artık yok.
- **Sınırı fareyle sürükleyin:** Ana dalgada aktif bölümün başlangıç/bitiş
  çizgisinde tutamaçlar var. Çizgiye yaklaşınca imleç değişir; sürükledikçe
  bölümün başı/sonu **anında** değişir, süre ve satır canlı güncellenir. Uzakta
  tıklama eskisi gibi yalnız konuma gider.
- **Çoğaltma bölüm menüsünde:** Satırın “⋮” menüsünde **“Çoğalt (üst üste)”**.
  Aynı zaman aralığında ikinci bölüm oluşur; konuşmacısını seçip sınırları
  sürüklersiniz. Kopya boş metin + “Kontrol bekliyor”; geri alınabilir.
- **İmleç zamanı** ana dalgada görünmeye devam eder.
- Veri, ölçüm, onay, rapor metni ve üç çıktı değişmedi.

### TEKNİK
- Kaldırıldı: `sd-time-actions`, `data-boundary-now`, `data-overlap-copy`,
  `setBoundaryToPlayhead`, `addOverlapSegment`.
- Eklendi: `duplicateSegment` + `data-duplicate-seg` menü öğesi; ana dalgada
  `activeBoundaryAt` / `applyBoundaryDrag` (10 px yakalama, 0,1 sn kuralı,
  canlı güncelleme, pointerup'ta kalıcılaştırma); `drawWave` aktif sınır
  tutamaçları.
- Test: tasarım testine v2.717 kapıları; 4468 birim + 612 şema; akış 246/246;
  UI 96 hücre 0; CSS 0.

## v2.716 — Üst üste konuşma hazırlığı pratikleşti

### KULLANICI NE GÖRECEK
- **İmleç zamanı ana dalgada:** Fareyi ana dalganın üzerinde gezdirince o
  noktanın zamanı (ör. `00:12.345`) küçük bir etikette görünür; bölüm
  düzenlemeye gidip geri dönmeniz gerekmez.
- **Tek tıkla sınır:** Aktif bölümün zaman satırında **“Başlangıç = imleç”** ve
  **“Bitiş = imleç”** düğmeleri var. Dalgada dinleyip imleci doğru ana getirin,
  düğmeye basın; elle saat yazmazsınız.
- **Üst üste kopya:** **“Üst üste kopya”** aktif bölümü imleçten itibaren ikinci
  konuşmacı için kopyalar. İki bölüm zaman bakımından üst üste biner; asıl bölüm
  bozulmaz. Kopya boş metinle ve “Kontrol bekliyor” olarak gelir; konuşmacıyı
  seçip “Yeniden çözümle” ile metni alırsınız. Geri alınabilir.
- Veri, ölçüm, onay, rapor metni ve üç çıktı değişmedi.

### TEKNİK
- `wave-hover` katmanı ana dalgada imleç zamanını görünüm penceresine göre
  gösterir; tıklama davranışı değişmez (yalnız konuma gider).
- `setBoundaryToPlayhead` + `addOverlapSegment`; `data-boundary-now`,
  `data-overlap-copy`; kopya `emptySegment` ile üretilir.
- Yeni düğmeler `nudgeBoundary` ile aynı 0,1 sn sınır kuralını uygular; sessizlik
  ve perde önbellekleri geçersizleştirilir.
- Test: tasarım testine v2.716 kapıları; 4468 birim + 612 şema; akış 246/246;
  UI 96 hücre 0; CSS 0.

## v2.715 — Konuşmacı seçilir, filtreler okunur, yardım penceresi düzeldi

### KULLANICI NE GÖRECEK
- **Konuşmacı seçilir:** Bölüm satırındaki renkli konuşmacı adına tıklayınca liste
  yalnız o konuşmacının bölümlerini gösterir. Aynı ada tekrar tıklayınca veya
  “Konuşmacı: … ×” çipinden süzgeç kalkar. Renk, zaman şeridindeki renkle aynı.
- **Filtreler okunur:** Geniş ekranda ve telefonda her filtre çipinde ikon + kısa
  ad + sayı görünür (Tümü, Bekleyen, Onaylı…). Dar masaüstünde (901–1279 px) yer
  kalsın diye yalnız ikon + sayı kalır; renk ve kenarlık belirginleşti, seçili çip
  mavidir.
- **“Ek araçlar” tekrarı bitti:** Hız yalnız oynatıcıdaki seçicide; “⋯”
  menüsünden kaldırıldı. Menüde klavye modu, öncelik, paragraf ve terimler kalır.
- **Yardım penceresi düzeldi:** Başlık sabit, gövde tek kaydırılan alan; pencere
  820 px genişlikte ve bölümler çizgiyle ayrılır. Artık taşmıyor.
- Veri, ölçüm, onay, rapor metni ve üç çıktı değişmedi.

### TEKNİK
- `segItemHtml`: konuşmacı rozeti `button[data-spk-pick]`; `m.uiSpkFilter`
  oturumluk süzgeç; `spkFilterChipHtml` kaldırma çipi; rozet tıklaması satırı açmaz.
- `segFilterChipsHtml`: `SEG_FILTER_SHORT` + `.lbl` + `aria-pressed`.
- `HELP_HTML`: gövde `.dialog-body.help-body` içine alındı; `#helpDialog`
  genişletildi ve `overflow:auto` ile kaydırılır.
- Araç menüsünden `data-seg-speed` düğmeleri kaldırıldı; hız `data-listen-speed`.
- Test: tasarım testine v2.715 kapıları eklendi; 4468 birim + 612 şema;
  akış 246/246; UI 96 hücre 0; CSS 0.

## v2.714 — Konuşmacı renkleri okunur; yardım metni tekrarı bitti

### KULLANICI NE GÖRECEK
- **S3 ve S6 renkleri artık görünür.** Konuşmacı noktası ve zaman şeridi
  renkleri açık, sepya ve koyu temada zeminle en az 3:1 karşıtlık taşır
  (önceden turuncu ve turkuaz açık/sepya temada soluk kalıyordu). Renk
  anahtarını gözle ayırt etmek kolaylaşır.
- **Yardım ekranındaki yinelenen “Önerilen sıra…” paragrafı kaldırıldı.**
  “Hızlı çalışma ritmi” bölümü bir kez okunur.
- **Sepya temada ikincil etiketler** biraz koyulaştı; en koyu zeminde de AA
  sınırında kalır.
- Veri, ölçüm, onay, rapor metni ve üç çıktı değişmedi.

### TEKNİK
- Yeni `SPEAKER_UI_COLORS` arayüz içindir (üç temanın `surface` ve
  `surface-2` zemininde en düşük 3.54:1). Rapor PNG grafiği beyaz kâğıt için
  mevcut `SPEAKER_TIMELINE_COLORS` paletini korur; çıktı değişmez.
- Zaman şeridi çubukları tam opak çizilir; %82 saydamlık açık zeminde
  karışımı seyreltiyordu.
- Sepya `--ink-3` `#6d5a42` → `#66533c`; en koyu zeminde 4.49:1 → 5.00:1.
- `tools/tasarim-testi.mjs`: token kontrast matrisi (yumuşak zeminler + ray)
  ve konuşmacı noktaları için ≥3:1 kapısı eklendi.
- `tools/surum-testi.mjs`: yardım metninde yinelenen uzun cümle kapısı eklendi.
- Test: 4468 birim + 612 şema; akış 246/246; UI 0; CSS 0.

## v2.713 — Konuşmacı renkleri, görünür Kapsam, seçili+çalınan

### KULLANICI NE GÖRECEK
- **Konuşmacı satırda okunur:** rozet artık “S1 · Kiracı”; yanındaki renk
  noktası konuşmacı şeridindeki renkle aynı. Lejantta da aynı renk noktaları var.
- **Kapsam bulunur:** “Kapsam %95 · 1 boşluk” düğmesi gizli “⋯” menüsünden çıktı,
  deşifre araç çubuğunda görünür. Boşluk listesi, Dinle/Git/Bölüm ekle ve
  Öncekine/Sonrakine ekle buradadır.
- **Seçili + çalınan:** otomatik geçiş açıkken seçili satır çalınıyorsa mavi
  çerçeve + altın zemin/çubuk birlikte görünür. Seçim mavi, çalınan altın kalır.
- **Raporda boşluk dili:** “Sesin %X’i bölümlendi; N yerde bölümlenmemiş aralık
  var (konuşma yok anlamına gelmez).” Doğal duraklama ile eksik bölümleme
  karıştırılmaz.
- Veri, ölçüm, onay ve üç çıktı değişmedi.

### TEKNİK
- `segItemHtml`: konuşmacı rengi `SPEAKER_TIMELINE_COLORS` sırasından; rozet
  `kod · ad` + `.spk-dot`. `speakerLegendHtml` aynı renk noktalarını taşır.
- `coverageButtonHtml` `.tb-more` içinden çıkarıldı; araç çubuğunda görünür.
- `.seg-item.is-live.is-active` altın zemin + mavi çerçeve; eski altın
  `border-left` !important eklendi; `body.auto-follow` seçim görünümü düzeltildi.
- Rapor kapsam satırı “bölümlenmemiş aralık” + “konuşma yok anlamına gelmez”.
- Test: 4468 birim + 612 şema; akış 246/246; UI 0; CSS 0. Chromium’da rozet
  “S1 · Kiracı” + renk noktası, lejant renkleri, görünür Kapsam düğmesi ve
  otomatik geçişte mavi+altın satır doğrulandı.

## v2.712 — Seçili ve çalınan bölüm ayrı; kapsam boşluğunu kapat

### KULLANICI NE GÖRECEK
- **İki çerçeve karışıklığı bitti.** Mavi çerçeve **seçili** (düzenlediğiniz)
  bölümdür; oynatma ilerledikçe **altın sol çizgi + açık altın zemin** çalınan
  bölümü gösterir. Seçim sizde kalır; ikisi farklı satır olabilir.
- **Renk anahtarı:** liste altındaki “Klavye kısayolları” satırında
  “Seçili bölüm / Çalınan bölüm” açıklaması görünür.
- **Kapsam boşlukları:** Kapsam düğmesi paneli her boşluğu listeler. Boşluk
  “konuşma yok” demek değildir; otomatik bölünmez. Her boşluk için **Dinle ·
  Git · Bölüm ekle**; uygun komşu varsa **Öncekine ekle** veya **Sonrakine
  ekle** ile boşluğun zamanı komşu bölüme katılır. **Metin, onay ve ölçüm
  değişmez**; işlem geri alınabilir.
- Kısa boşluk (ör. 1,2 sn) çoğu zaman doğal duraktır: dinleyin; konuşma yoksa
  bırakabilir veya komşuya ekleyebilirsiniz.
- Arayüzde artık “segment” değil **bölüm** denir.
- Veri, ölçüm, onay ve üç çıktı değişmedi.

### TEKNİK
- `.seg-item.is-live:not(.is-active)` altın sol çizgi + `--gold-soft`;
  `.is-active` mavi çerçeve kalır; ikisi aynı satırda altın nokta.
  Zaman sütununda ▶ işareti; `.seg-legend` renk anahtarı.
- `extendCoverageGap(id,a,b,side)`: boşluğu önceki bölümün sonuna veya sonraki
  bölümün başına katar; yalnız zaman değişir, `invalidateSegmentSilence` +
  `invalidateSpeakerPitchForSegment`; delil günlüğü + geri alma.
- Kapsam paneli: komşusu olmayan boşlukta ilgili düğme gizlenir; açıklama
  “Otomatik bölünmez” cümlesini korur.
- Help-content “segment listesi” → “bölüm listesi”; boyut sınırı korundu.
- Test: 4468 birim + 612 şema; akış 246/246; UI 0; CSS 0. Chromium’da mavi
  seçili + altın çalınan satır, renk anahtarı, 31.960–33.160 boşluğunun
  “Öncekine ekle” ile kapanması (metin değişmedi) doğrulandı.

## v2.711 — Konuşmacı anında, bölüm başına git, hız seçici, bölüm şeridi

### KULLANICI NE GÖRECEK
- **Konuşmacı değişikliği anında yansır:** sağ panelde konuşmacıyı değiştirince
  satır rozeti (S1/S2), konuşmacı şeridi ve lejant aynı anda güncellenir.
- **Bölüme tıkla → başına git:** listede bir satıra tıklayınca oynatıcı o
  bölümün başına konumlanır; ▶ ile oradan oynar. ↑/↓ de önceki/sonraki bölümün
  başına gider.
- **Bölüm şeridi:** dalganın altında numaralı bloklar (1, 2, 3…). Hangi bölüm
  nerede başlayıp bitiyor görünür; bloğa tıklayınca o bölüme ve başına gider.
  Üst üste konuşma işaretli bölüm kırmızı çerçeveyle görünür.
- **HIZ seçicisi geri geldi:** oynatıcı satırında 0,25×–2×. Hız yalnız dinlemeyi
  değiştirir; kaydı değiştirmez.
- **Boşluk her yerde oynat/durdur:** zoom/katman düğmesine bastıktan sonra da
  boşluk oynatır; düğme odağı bırakır, tekrar zoom yapmaz.
- **Üst üste konuşma:** ilgili bölümde O ile işaretleyin; bölüm şeridinde ve
  konuşmacı şeridinde kırmızı çerçeve/bant görünür. Sınırları Sınır ile düzeltin;
  farklı konuşmacıların bilinçli üst üste konuşması zaman hatası sayılmaz.
- Veri, ölçüm, onay ve üç çıktı değişmedi.

### TEKNİK
- `seekToSegmentStart(m, idx)`: satır tıklaması, ↑/↓ ve bölüm şeridi tıklaması
  oynatıcıyı bölüm başına konumlar; oynarken oynatmayı sürdürür.
- `drawSegStrip`: numaralı bölüm blokları; aktif bölüm vurgusu, `obs.overlap`
  kırmızı çerçeve; oynatma imleci. Tuvaller aynı genişliğe eşitlenir.
- Konuşmacı `input` işleyicisi: `updateSegListItem`, `syncSegDetailInPlace`,
  `__paintSpeakers`, `refreshSpeakerLegend`, `renderSpeakerSegmentTable` anında.
- `syncSpeedControls`: oynatıcı HIZ seçicisi + araç çubuğu hız düğmeleri tek
  kaynaktan senkron; `cycleSpeed` ve `data-seg-speed` de seçiciyi günceller.
- Boşluk: `typing` dışında her yerde oynat/durdur (menü/diyalog hariç);
  zoom/pan/katman/Böl/Sınır düğmeleri işlem sonrası `blur()`.
- Yardım: “Oynatıcı ve zaman ekseni” bölümü (hız, bölüm şeridi, bölme, zoom,
  spek, üst üste konuşma).
- Test: 4468 birim + 612 şema; akış 246/246; UI 0; CSS 0. Chromium’da hız 1.5×,
  satır tıklaması (6. sn), ▶ ile 6.77’den oynatma, konuşmacı S2→S1 anında,
  bölüm şeridi 669×18 ve tıklama (34. sn), zoom sonrası Boşluk (oynatır,
  zoom 2× kaldı) doğrulandı.

## v2.710 — Bölme netleşti, spektrogram konuşmacı şeridi, liste yüksekliği

### KULLANICI NE GÖRECEK
- **Bölme düğmesi oynatıcıda:** “✂ Böl”. İmleci istediğiniz ana getirin, Böl’e
  basın; “Bölüm N ikiye ayrıldı (00:12.400)” yazar. S tuşu ve bölüm menüsündeki
  “Oynatıcı konumundan böl” aynı işi yapar; imleç hangi bölümün içindeyse o
  bölüm bölünür.
- **B tuşu bölme değildir:** A–B dinleme döngüsünün bitişidir. Mesaj artık
  “B, A–B döngüsünün bitişidir; bölmek için S veya ✂ Böl” diyor. Klavye yardımı
  da S’yi gösteriyor (eski “B böl” yazısı düzeltildi).
- **“Sınır” düğmesi:** sağdaki “Zaman / dalga” hassas sınır düzenleyicisini
  açar ve görünür alana getirir; kesin başlangıç/bitiş ayarı orada kalır.
- **Spektrogram açıkken konuşmacı şeridi kapkara olmuyor;** açık zeminde,
  okunur etiketlerle kalıyor.
- **Dar ekranda liste kendi içinde kayar** (en çok 60vh); 60 bölümlü kayıtta
  sayfa 9.000 px’e uzamıyor.
- Oynatıcıda **KATMAN | zoom-kaydır | Böl-Sınır** grupları çizgiyle ayrıldı.
- Veri, ölçüm, onay ve üç çıktı değişmedi.

### TEKNİK
- `splitAtPlayhead(m)`: imleci içeren bölümü bulur, aktif yapar ve
  `splitSegmentAt` ile böler. S tuşu, ✂ Böl ve menü aynı yolu kullanır;
  `splitSegmentAtPlayer` kaldırıldı.
- `openActiveBoundary(m)`: teknik panel kapalıysa açar, `.sd-wave` alanına
  kaydırır (mutlak hesapla) ve 1,4 sn vurgular.
- `drawSpeakerTimeline`: spek açıkken şerit zemini artık `--surface-2`; koyu
  zemin yalnız dalga/spek alanında.
- ≤900 px `.seg-list { max-height: min(60vh,520px) !important; overflow-y:auto }`.
- Kbd yardımı: `S` böl, `A/B` döngü, `K` döngü; help-content’e ✂ Böl/Sınır notu.
- Test: 4468 birim + 612 şema; akış 246/246; UI 0; CSS 0. Chromium’da
  ✂ Böl (10. sn: 7→8 bölüm), S (25. sn: 8→9), B mesajı, Sınır (tech-open +
  scroll + vurgu), spek şerit zemini (234,240,245) ve 60 bölümlü listede
  390 px’te 506 px liste (9.000 px değil) doğrulandı.

## v2.709 — Zaman ekseni kullanımı: kaydırma, tam genişlik metin, tıklama

### KULLANICI NE GÖRECEK
- **Yakınlaştırdıktan sonra kaydırma:** “↔” düğmesi kaydırma modunu açar;
  sürükleyince zaman ekseni sağa/sola kayar. Shift basılı tutup sürüklemek her
  zaman kaydırır. Ctrl/Cmd + tekerlek imlecin olduğu yerde yakınlaştırır;
  yatay tekerlek kaydırır. “1×” tüm kaydı gösterir.
- **Tıklama artık oynatmıyor:** dalgaya/konuşmacı şeridine tıklamak yalnız
  konuma gider. Oynat/durdur: ▶ düğmesi veya Boşluk. Oynarken tıklama oynamayı
  sürdürür; duraklatılmışken tıklama duraklatılmış kalır.
- **Deşifre metni tam genişlikte:** her satırda üstte numara · zaman · rozetler,
  altta tam genişlik metin. Sağda boşluk kalmaz; metnin sol kenarı sabittir.
  Dar ekranda rozetler alt satıra iner; konuşmacı/⋮/tutamak geri gelir.
- **Spektrogram açıklaması:** panelin altında “yatay = zaman, dikey = frekans
  (20 Hz–4 kHz); parlak renk = o frekansta ses var; 4k tiz, 1k konuşma, 20 bas”
  yazar. Spek açıkken görünür.
- **Hizalama:** dalga, spek ve konuşmacı şeridi aynı tuval genişliğinde ve aynı
  yuvarlamayla çizilir; bölüm sınırları birebir hizalıdır.
- Veri, ölçüm, onay ve üç çıktı değişmedi.

### TEKNİK
- `m.__tlView {a,b}` görünümü; `panTo`, `zoomTimeline`, `setTimelineView`.
  Sürükleme 4 px eşiğinden sonra kaydırma/tarama olarak ayrılır.
- `data-tl-pan` düğmesi + `wave-layers.pan-mode`; Shift+sürükle her zaman
  kaydırır. Ctrl/Cmd+wheel zoom, yatay wheel pan (`passive:false`).
- Tıklama/sürükleme: `if (wasPlaying) play()` — tıklama oynatmayı başlatmaz.
- `drawWave`, `drawWaveSplit`, `drawSpeakerTimeline`: aynı `Math.round` x
  eşlemesi; `fitWave` konuşmacı tuvalinin genişliğini dalga tuvaline eşitler.
- Segment satırı: `grid-template-areas "no time badges" / "text text text"`;
  ≤1279 “no time / text text / badges badges”; eski “dar listede rozet gizle”
  kuralı geri alındı.
- `.tl-help` yalnız spek açıkken görünür; spek canvas `aria-label` açıklayıcı.
- Test: 4468 birim + 612 şema; akış 246/246; `ui-denetim --kati` 0; CSS 0.
  Tıklama-durumu, 4× zoom + pan (ruler 00:11 → 00:13), tam genişlik metin
  (635/657 px), dalga-şerit genişliği (669/669) gerçek Chromium’da doğrulandı.

## v2.708 — Uzun kayıt OOM düzeltmesi, katman yakınlaştırma, video monitörü

### KULLANICI NE GÖRECEK
- **Çözümlenmiş uzun kayda tıklayınca bellek taşması bitti.** 30 dk stereo
  kayıtta bellek ~3,9 GB’dan ~1,5 GB’a indi; kayıt açılır, ölçümler akıcı.
  Spektrogram kayıt açılırken otomatik hesaplanmaz; yalnız isteyince hesaplanır.
- **Uzun kayıtta ölçümler çalışır.** Seviye ölçümü 16 kHz ile yapılır ve panelde
  “16000 Hz örnekleme / Nyquist 8000 Hz” yazar; perde/tutarlılık/sessizlik 8 kHz
  ile ölçülür. Uydurma değer yok.
- **Dalga + spektrogram aynı alanda üst üste.** Spek arka plan, dalga ince
  çizgi; ikisi birlikte okunur. Konuşmacı şeridi aynı panelin altında.
- **Zaman ekseni yakınlaştırma:** 1×/2×/4×/8×… Dalga, spek, konuşmacı şeridi ve
  cetvel birlikte yakınlaşır; tıklama/sürükleme aynı ana gider. “1×” tüm kaydı
  gösterir.
- **Spektrograma frekans etiketleri** (4k/1k/20 Hz) ve oynatma imleci geldi.
- **Video monitörü** oyuncunun sağında, daha büyük (40%, en çok 380 px) ve
  akışta durur; dalgayı/şeridi örtmez. Videoyu tutup sürükleyince serbest kalır;
  köşeden boyutlanır; konum hatırlanır; “Sabitle” yerine döndürür. “Kare al”
  çalışır. Basit tıklama monitörü taşımaz.
- Kayıt listesi, deşifre satırları, sağ panel, rapor ve üç çıktı değişmedi.

### TEKNİK
- **Paylaşımlı analiz çözümlemesi:** `decodeAnalysisBuffer(blob, m, rate)` tek
  yuvalı önbellek + sıralı kuyruk. Dalga, kanal dalgası ve spektrogram 8 kHz’i
  paylaşır; ölçümler kısa kayıtta dosyanın hızını, uzun kayıtta 16 kHz’i kullanır
  (`analysisRateFor`). Önbellek anahtarı kayıt + boyut + süre + hızdır.
- **`computeSpectrogram` artık tam çözünürlükte çözmez** (30 dk stereo 44,1 kHz
  için 635 MB AudioBuffer + 635 MB kopya yerine ~57 MB). `computePeaks` ve
  `computeChannelPeaks` de aynı tamponu kullanır.
- **`setAnalysisMode(..., {computeSpec:false})`** kayıt açılışında spek
  hesaplamaz; spek yalnız teknik panel/“Spek” katmanı açılınca hesaplanır.
- **`audioTech` yalnız başlığı (1 MB) ve kısa örneği (512 KB) okur**;
  `audioDuration` tam çözümleme yerine `<audio>` metadata kullanır. İçe
  aktarmada uzun dosya için tam ArrayBuffer/AudioBuffer ayrılmaz.
- **Zaman ekseni görünümü:** `m.__tlView {a,b}`; `timelineView`, `setTimelineView`,
  `zoomTimeline`. `drawWave`, `drawWaveSplit`, `drawSpeakerTimeline`,
  `paintWaveRuler`, `drawSpectrogram`, tıklama/sürükleme ve playhead aynı
  pencereyi kullanır.
- **DOM:** `.wave-stack > .timeline-main (ruler + .wave-layers + .spk-timeline)`
  + video monitörü. Spek canvas `z-index:1`, dalga `z-index:2` (saydam zemin).
- **Video monitörü:** akışta sağda; `is-floating` iken `position:fixed`;
  sürükleme 4 px eşiğinden sonra başlar; boyut/konum `akis.videoMonitor.v1`.
- Test: 4468 birim + 612 şema; akış 246/246; `ui-denetim --kati` 0; CSS 0.
  Gerçek 30 dk stereo MP3 (OOM öncesi/sonrası RSS), 30 dk WAV, 2 dk MP4, WebM;
  zoom 4× ve tıklama eşlemesi; video taşıma/boyutlandırma/kare alma doğrulandı.

## v2.707 — İnceleme çalışma masası: 3 sütun düzeltmeleri + uzun kayıt belleği

### KULLANICI NE GÖRECEK
- **Oynatıcı artık tek satır ve yuvarlak oynat düğmesi.** Büyük oynat düğmesi
  elips oluyor, kontroller iki satıra sarıyordu. Oynat 48×48 yuvarlak; takip
  düğmeleri ikon olarak kaldı; dinleme yardımcısı aynı satırda.
- **Katmanlar dalgayı örtmüyor.** Dalga, konuşmacı şeridi ve video monitörü
  ayrı satırlarda; video düğmesi sıkışmıyor.
- **Tek zaman ekseni.** Dalganın üstüne saniye cetveli geldi; konuşmacı şeridi
  artık 0'dan başlıyor. Aynı saniye dalgada, şeritte ve video monitöründe aynı
  yatay konumda; tıklama/sürükleme aynı ana gidiyor.
- **Metnin sol kenarı sabit.** Bölüm değişince metin yatay kaymıyor; yalnız
  aktif satırın arka planı değişiyor. Rozet sütunu sabit genişlikte.
- **Sağ panelde alanlar zıplamıyor.** Durum etiketi değişince Başlangıç/Süre/
  Bitiş ve metin alanları yerinde kalıyor; odak ve panel kaydırması korunuyor.
- **Uzun kayıtta dalga çizilir.** 30–60 dakikalık sıkıştırılmış kayıtta
  “Dalga formu hesaplanmadı” yerine dalga görünür (görsel için 8 kHz yeterli).
- **Çözümleme belleği düştü.** Tam kayıt için ikinci kopya ayırma kaldırıldı;
  30 dakikalık kayıtta çözümleme akıcı, iptal sonrası bellek geri bırakılıyor.
- **Sol liste tek kaydırma.** Dosya kartları ile toplu çözümleme çakışmıyor;
  durum etiketi kısaltılmıyor, kartta sarıyor.
- **Video monitörü taşınır ve boyutlanır.** “Taşı” ile serbest bırakılır;
  tutamaktan sürüklenir, köşeden büyütülür; konum/boyut hatırlanır. “Kare al”
  çalışır. Görüntü içeriği incelenmez.
- **Araç çubuğu sadeleşti.** Filtre + ilerleme + hızlı onay görünür; hız,
  klavye modu, paragraf/terim/kapsam “⋯” menüsünde. Deşifre listesine daha çok
  satır sığar. 1024×768'de satırlar iki satıra açılır; metin tam genişlikte.
- Veri, ölçüm, onay ve üç çıktı (HTML/DOCX/UDF) değişmedi.

### TEKNİK
- **Sağ paneldeki sahte `.audio-card` kaldırıldı.** Kayıt kimliği tek yoldan
  çözülür: `materialIdFromEl(el)` (kart → `[data-transcribe]`, yoksa panelin
  `data-material-id` değeri). Sağ panelde oynatıcı/dalga her zaman merkezdeki
  gerçek karta bağlanır; yanlış kart seçimi ve çift dalga riski bitti.
- `refreshFollowButtons` ve `refreshPlayButtons` artık ikonu korur; metin
  yazmaz (düğme şişmesi bitti). `icons.js`'e `pause` eklendi.
- `renderSegDetail` odak + seçim + panel kaydırmasını korur; durum değişince
  alanlar zıplamaz.
- `drawSpeakerTimeline` çizim alanı 0…w (tam genişlik); etiketler tema uyumlu
  zeminle çubukların üstünde. `paintWaveRuler` saniye cetvelini çizer.
- Dalga/şerit tuvalleri CSS ölçüsüne eşitlenir (`fitCanvas` + `ResizeObserver`);
  çizim koordinatı = görünen piksel.
- `decodeForAsr`: mono kayıtta kanal dizisi doğrudan döner, çok kanallıda ilk
  kanal yerinde karıştırılır; tam uzunlukta ikinci Float32Array ayrılmaz.
  `computePeaks` kanallar üzerinden tepe okur (karışım dizisi yok). Uzun
  sıkıştırılmış kayıtta dalga 8 kHz ile 90 dakikaya kadar hesaplanır.
  ASR pencereleri arasında olay döngüsüne dönülür.
- Video monitörü: `data-video-grip`, `data-video-resize`, `data-video-float`;
  konum/boyut `localStorage` (`akis.videoMonitor.v1`) ile hatırlanır.
- Deşifre araç çubuğu tek satır + `tb-tools` menüsü; dışarı tıklama/Esc kapatır.
  Filtre çipleri ve kayıt kartları sarma ile taşmaz.
- Test: 4468 birim + 612 şema; akış 246/246; `ui-denetim --kati` 0; CSS borcu 0.
  Gerçek 30 dk WAV + 30 dk MP3 + 2 dk MP4 ve kaydedilmiş WebM ile doğrulandı.

## v2.706 — İnceleme çalışma alanı: 3 sütun + sağda bölüm düzenleme

### KULLANICI NE GÖRECEK
- **İnceleme ekranı üç sütun:** solda kayıtlar, ortada tek oynatıcı + deşifre
  listesi, sağda seçili bölümün düzenleyicisi. Aktif bölüm artık satırın içinde
  açılmıyor; metin, zaman, kontrol ve konuşmacı alanları sağda sabit duruyor.
  Bölüm değiştirince sayfa yerleşimi kaymıyor.
- **Sağ panelde düzenleme:** Kontrol, Konuşmacı, Başlangıç/Süre/Bitiş, deşifre
  metni, etiket ve gözlem araçları tek sütunda; her alan tam genişlikte.
- **Video ayrı oynatıcı değil:** video kaydında görüntü, sesle aynı zaman
  ekseninde sabit boyutlu bir kare monitörüdür. Tek oynat/durdur sesi ve videoyu
  birlikte yönetir. Video katmanı kapatılabilir; sayfa yerleşimi değişmez.
- **Kare al** video monitöründen çalışır; kare sağdaki **Görsel bağlam**
  listesine zaman damgasıyla eklenir. Görüntü içeriği incelenmez.
- Kayıt listesi, toplu çözümleme, Inspector, Sorular, rapor ve üç çıktı
  (HTML/DOCX/UDF) korunur. Veri ve ölçüm değişmez.

### TEKNİK
- `#reviewSegmentPanel` üçüncü sütun olarak eklendi; `segDetailHtml` artık
  satır içinde değil, `#segmentPanelBody` içinde çizilir. Aktif satır normal
  dizin satırı olarak kalır.
- Video katmanı: `data-time-layer="video"`, `#review-video-<id>` ve
  `data-time-layer` işleyicisi; ses `timeupdate/seeked/play/pause` olayları
  videoyu senkronlar. Kare alma mevcut `captureVideoFrame` akışını kullanır.
- Test: 4468 birim + 612 şema; akış 247/247; UI 0; CSS borcu 0.

## v2.705 — İnceleme çalışma alanı: profesyonel düzen

### KULLANICI NE GÖRECEK
- **Deşifre artık tek ve tam genişlikte bir metin yüzeyi.** Aktif bölümün
  düzenleyicisi 320 px'lik liste sütunundan taşıp sağdaki boş sütunun üzerine
  biniyordu; bu düzen hatası giderildi. Metin, zaman ve karar alanları aynı
  kartta, okunur genişlikte.
- **Oyuncu tek kart:** büyük oynat düğmesi, belirgin süre, etiketli takip
  düğmeleri (Otomatik geçiş / Canlı vurgu), dinleme yardımcısı ve kanal seçimi
  aynı satırda. Dalga ve konuşmacı şeridi aynı zaman ekseninde.
- **Bölüm satırları dizin gibi:** numara, zaman, konuşmacı/durum rozetleri ve
  metin önizlemesi. Aktif bölüm ayrı bir düzenleme kartı olur; altındaki
  bölümler kaydırmadan görünür.
- **Araç çubuğu gruplandı:** Hız, Filtre, Klavye, ilerleme ve araçlar ayrı
  kümelerde. Gizli ikon sayaçları yerine "Filtre" etiketi ve okunur düğmeler.
- **Gereksiz başlık tekrarı kaldırıldı:** Sayfa başlığı üst çubukta kalır;
  içeride "İNCELEME", "Deşifre" ve "Deşifre ve kontrol" başlıkları üst üste
  yazılmaz. Kayıt başlığı, durum ve eylemler tek satırda.
- **Dar ekranda korunur:** mobil mini oynatıcı, odak modu, Inspector çekmecesi
  ve 44 px dokunma hedefleri değişmez. Yeni katman yalnız yerleşim/tipografi
  getirir; veri, ölçüm ve üç çıktı (HTML/DOCX/UDF) aynı kalır.

### TEKNİK
- Yeni `assets/review-layer.css` yalnız `#view-audio` kapsamında çalışır ve
  `reading-layer.css`ten sonra yüklenir. Diğer sayfaların görünümü değişmez.
- CSS borcu kapısı yeni katmanı yükleme sırasına aldı; kanıtla temizlenen
  39 ölü bildirim `app.css`ten çıkarıldı (kalan ölü bildirim 0).
- `service-worker.js` çevrimdışı kabuğuna `review-layer.css` eklendi.
- Test: 4468 birim + 612 şema; akış 247/247; UI denetimi 0 bulgu; CSS borcu 0.

## v2.704 — Yardım ve erişilebilirlik cilası

### KULLANICI NE GÖRECEK
- **Yardım penceresi güncel:** Inspector (**I**), **Esc**, klavye modları
  (Serbest/Oku/Düzenle/Zaman/İncele) ve zaman katmanları (Dalga/Spek/Konuşmacı)
  tek yerde anlatılır.
- **Ekran okuyucu kısayolları:** Inspector `I`, kapatma `Escape`, takip
  düğmeleri `F`/`G` olarak bildirilir; spektrogram “görsel” olarak işaretlendi.
- **Erişilebilirlik denetim kaydı:** `docs/ERISILEBILIRLIK.md` — otomatik
  kapılar, karşılanan ölçütler, bilinçli sınırlar ve gerçek cihaz kontrol
  listesi. Rapor ve onay verisi değişmez.

### TEKNİK
- `help-content.js` kısayol paragrafı güncellendi.
- `aria-keyshortcuts` (I/Escape/F/G) ve spek tuvalinde `role="img"`.
- Test: birim [286], akışta yardım penceresi içeriği. Birim 4468,
  akış 247/247, UI 0, CSS 0.

## v2.703 — Mobil mini oynatıcı: süre ve ilerleme

### KULLANICI NE GÖRECEK
- Dar ekrandaki sabit eylem çubuğunda **geçen / toplam süre** ve **ince
  ilerleme çizgisi** görünür.
- Çubuk artık **sarar**: kontrol seçici sıkışmaz, düğmeler 24 px altına inmez.
- Konuşmacı zaman çizelgesi ekran okuyucuya **zaman metni** de bildirir
  (`aria-valuetext`).
- Hareket azaltma tercihinde ilerleme geçişi kapanır. Rapor ve onay verisi
  değişmez.

### TEKNİK
- `updateNarrowPlayback(m, t)` tek kaynak; `syncPlaybackPosition` ve dalga
  imleci (`ph`) besler.
- `narrowBarHtml` zaman + ilerleme düğümleri; dar ekranda `flex-wrap`.
- Test: birim [285], akışta 360 px mini oynatıcı zamanı/ilerlemesi ve çubuk
  kırpılmaması. Birim 4461, akış 244/244, UI 0, CSS 0.

## v2.702 — Klavye modları: Serbest · Oku · Düzenle · Zaman · İncele

### KULLANICI NE GÖRECEK
- **Klavye modu seçicisi** deşifre araç çubuğunda. Serbest mevcut davranıştır;
  hiçbir kısayol kapanmaz.
- **Oku:** yalnız gezinme ve dinleme. Bölme, birleştirme, üst üste ve 1–4
  karar tuşları kapalı; okurken yanlışlıkla veri değişmez.
- **Düzenle:** metin alanına odaklanır; harfler metne gider.
- **Zaman:** A/B, bölme, birleştirme, hız ve 5 sn gezinme açık.
- **İncele:** 1–4 karar ve Enter onay açık.
- Seçim oturumluktur; dosyaya yazılmaz. Rapor ve onay verisi değişmez.
- **400+ bölüm ölçümü kayda geçti:** 500 bölümde liste açılışı 616 ms, tuş
  başına 0,0 ms, DOM 26 987 düğüm. Tam sanallaştırma gerekmedi.

### TEKNİK
- `KB_MODES`, `KB_MODE_LABELS`, `kbBlockedKeys`, `setKbMode`,
  `focusActiveTextarea` tek kaynak; `handleSegKey` mod kapısıyla korunur.
- `data-kb-mode` seçicisi `renderSegments` araç çubuğunda; değişiklik
  oturumluk `kbMode` değişkenine yazılır.
- Test: birim [284], akışta Oku/İncele/Düzenle davranışı. Birim 4453,
  akış 240/240, UI 0, CSS 0.

## v2.701 — Aktif satırda kompakt zaman; sade takip

### KULLANICI NE GÖRECEK
- **Başlangıç / Süre / Bitiş** aktif satırda her zaman görünür; “Zaman / dalga”
  panelini açmak gerekmez. Tek kaynak; dalga üstündeki ikinci zaman şeridi
  kaldırıldı.
- **Hassas sınır** ve dalga/spektrogram “Zaman / dalga” altında kalır.
- **Otomatik bölüm geçişi** açıkken araç çubuğu soluklaşır ve aktif satır
  sadeleşir. **Canlı kelime vurgusu** tek başına açıkken bu soluklaşma olmaz.
- Rapor, kanıt, deşifre metni ve onay verisi değişmez.

### TEKNİK
- `.sd-times.sd-times-compact` gövdeden önce; `.sd-times-overlay` kaldırıldı.
- `editorTopHtml` zaman özeti kaldırıldı; zaman tek yerde.
- `body.auto-follow` yalnız `followState.autoAdvance` ile eklenir; eski
  `body.follow-on` soluklaştırma kuralları kaldırıldı.
- Test: birim [283], akışta kompakt zaman görünürlüğü, hassas sınırın kapalı
  panelde gizli kalması ve auto-follow sınıfı. Birim 4445, akış 236/236, UI 0,
  CSS 0.

## v2.700 — Tek zaman ekseni: Dalga · Spek · Konuşmacı

### KULLANICI NE GÖRECEK
- **Dinleme şeridinde katman düğmeleri:** Dalga, Spek, Konuşmacı. Üçü aynı
  zaman ekseninde alt alta hizalanır; her biri ayrı aç/kapat edilir.
- **Spektrogram varsayılan kapalı.** Açınca yalnız o kayıt için hesaplanır;
  aynı eksende dalganın altında görünür. Kanal seçimi (stereo) katman
  çubuğundadır.
- **Ölçümler panelindeki ikinci spektrogram kaldırıldı.** Aynı veri iki yerde
  çizilmez; Ölçümler yalnız seviye ve ölçüm panellerini taşır.
- **Dalga masaüstünde de görünür** (önceden gizleniyordu); katman düğmesiyle
  kapatılabilir. Rapor, kanıt, deşifre ve onay verisi değişmez.

### TEKNİK
- `materialCardHtml`: `time-layers` çubuğu + `wave-stack` (dalga ve şerit
  spektrogramı) aynı genişlikte; konuşmacı şeridi altta.
- `setTimeLayer` tek aç/kapat kaynağı; `toggleSpectrogram` şerit tuvaline çizer
  ve `__specData` önbelleğini paylaşır.
- `markSpectrogramReviewed` beyanı yalnız ilk açılışta günlüğe yazar; aç/kapat
  günlüğü çoğaltmaz.
- Ölçümler’deki `data-spec` / `spec-wrap` / `spec-canvas` kaldırıldı; kanal
  seçici `data-strip-spec-channel` oldu.
- Test: birim [282], akışta katman varsayılanları, spek aç/kapat, aynı eksen
  hizası ve Ölçümler’de tekrar olmaması. Birim 4434, akış 230/230, UI 0, CSS 0.

## v2.699 — Inspector çekmecesi: metin tam genişlikte

### KULLANICI NE GÖRECEK
- **Deşifre üstündeki dört sekme kalktı.** Konuşmacılar, Ölçümler, Görsel
  bağlam ve Kayıt bilgileri artık sağdan açılan **Inspector** çekmecesinde.
- **Metin yüzeyi daralmıyor.** Çekmece açılırken deşifre listesi aynı genişlikte
  kalır; çekmece sağın üzerine biner.
- **Varsayılan kapalı.** “Inspector” düğmesi veya **I** tuşu açar; **Esc**
  kapatır; Tab çekmece içinde döner; kapatınca odak düğmeye döner.
- **Dar ekranda alt sayfa** olur; yatay taşma yok.
- **Son sekme hatırlanır.** Çekmece kapatılıp açıldığında son kullanılan panel
  gelir. Rapor, kanıt, deşifre metni ve onay verisi değişmez.

### TEKNİK
- `materialCardHtml` üst sekme çubuğu yerine `work-toolbar` + `audio-inspector`
  çekmecesi üretir; dört `card-pane` çekmece içinde kalır.
- `setInspectorOpen`, `closeInspector`, `applyCardTab` ve
  `trapInspectorFocus` tek davranış kaynağıdır; `uiTab` son paneli taşır.
- `goToSegment` çekmeceyi kapatıp metne döner; çekmece durumu yeniden çizimde
  korunur.
- CSS: sağ overlay (z-index 100), arka plan katmanı, 760 px altında alt sayfa;
  odak modunda çekmece kullanılabilir kalır.
- Test: birim [281], akışta aç/kapat, genişlik korunumu, Tab tuzağı, I/Esc ve
  360 px alt sayfa ölçümü. Birim 4423, akış 223/223, UI denetimi 0 bulgu.

## v2.698 — Deşifre ekranı 1. aşama: tek metin yüzeyi

### KULLANICI NE GÖRECEK
- **Sağdaki kalıcı düzenleme paneli kaldırıldı.** Metin artık tam genişlikte;
  bir satıra tıklayınca yalnız o satır **yerinde** açılır. Diğer satırlar ince
  dizin olarak kalır.
- **Aynı metin iki kez görünmez.** Aktif satırın başlığı gizlenir; bölüm no,
  zaman, konuşmacı, kontrol ve metin tek kartta toplanır.
- **Dalga / spektrogram / hassas sınır** varsayılan kapalıdır; metin kutusunun
  sağ üstündeki **“Zaman / dalga”** düğmesiyle açılır. Üstteki genel dalga ve
  konuşmacı şeridi her zaman görünür.
- **Canlı kelime vurgusu varsayılan açık.** Oynatırken okunan kelime metnin
  içinde vurgulanır; metinde bir kelimeye tıklayınca oynatma o ana gider.
- **Odak modu** yalnız aktif satırı gösterir; satır içi editör kaybolmaz.
- **Dar ekranda** “Zaman / dalga” düğmesi alt satıra sarar; ekran dışına taşmaz.

### TEKNİK
- `segItemHtml` aktif satırın `seg-detail` içeriğini satırın içine yerleştirir;
  `renderSegments` kalıcı sağ sütunu üretmez.
- `setActiveSegment` detay DOM'unu yeni aktif satıra taşır; `updateSegListItem`
  satır tazelenirken editör DOM'unu korur (odak/imleç kaybolmaz).
- `editorTopHtml` tek kaynak: zaman özeti + “Zaman / dalga” + ASR düğmesi.
- `renderSegDetail` dalga/spek çizimini yalnız `tech-open` iken yapar.
- `karaokeWordAtChar` + `bindTextClickSeek`: metinde tıklanan kelimenin
  başlangıç saniyesine gider.
- `followState.liveHighlight` varsayılan `true`.
- `body.review-focus` yalnız aktif satırı gösterir; liste tamamen gizlenmez.
- Birim testleri: **4405**; akış testi: **209/209**; `ui-denetim --kati` 0 bulgu.

## v2.697 — Fizikî dosya kapatma, tarih gösterimi ve iki USB ayrımı

### KULLANICI NE GÖRECEK
- **Zarf açma/kapatma:** “Kapatıldığı tarih/saat”, kapatan, tanık, yeni mühür
  ve kapatma notu artık yazıldığı gibi kaydedilir. Önce bu alanlar formda
  görünüyor ama kayda geçmiyordu.
- **Tarihler:** Teslim/kayıt tarihi tam ISO (`2026-11-10T09:30:00+03:00`) veya
  `10.11.2026` gelse de rapor “Invalid Date” yazmaz; tarih alanı ve rapor aynı
  günü gösterir. Eski kayıtlar açılırken tarih `YYYY-MM-DD`ye normalize edilir.
- **İki USB:** Aynı marka/model ve boş seri taşıyan iki USB paketi, farklı
  dosyalar içeriyorsa artık ayrı dijital ortam olarak kalır. Aynı paket yeniden
  yüklenince kayıt çoğalmaz.
- **Uyarı:** İki fizikî kalem aynı dijital ortama bağlıysa Dosya → Fizikî dosya
  panelinde kontrol uyarısı çıkar; iki ayrı USB bekleniyorsa paketlerin
  birleşmiş olabileceğini söyler.
- **Mükerrer bildirimi:** Paket içinde atlanan mükerrer dosya için liste artık
  boşuna “Mükerrerleri göster / birleştir” düğmesi göstermez; kısa not ve
  Rapor → “Mükerrer dosya tespiti” yönlendirmesi vardır. Ayrı mükerrer kayıt
  varsa düğmeler görünür.

### TEKNİK
- `PHYSICAL_ROOT_KEYS` kapatma alanlarını da kapsar.
- `dateOnlyFromAny` (schema) ve `niceDate` ISO/tam zaman/DD.MM.YYYY kabul eder;
  çözülemeyen değer ham kalır, `Invalid Date` üretilmez.
- `delilPackKey` / `diskPackKey`: paket eşleştirme anahtarı cihaz künyesi +
  dosya listesini (ad, SHA-256, boyut) taşır. Eski `capturedAt + serial`
  anahtarı iki USB'yi birleştirebiliyordu.
- `duplicateNoticeModel.separateRecords` ayrı mükerrer kayıt ile atlanan dosyayı
  ayırır.
- Birim testleri: 4398 geçti (v2.697 için 25 yeni kontrol).

## v2.696 — Okuma metni görünümü: şema, hizalama, yoğunluk, profil

### KULLANICI NE GÖRECEK
- Rapor → Bölümler → **Okuma metni** → Görünüm'de dört ayar:
  - **Etiket şeması:** A/B/C · S1/S2 · Konuşmacı 1/2.
  - **Hizalama:** iki yana yaslı / sola yaslı.
  - **Yoğunluk:** rahat / sıkı.
  - **Bölüm no:** B1, B2… (varsayılan kapalı).
- Bu ayarlar **HTML, DOCX ve UDF** çıktısında aynı uygulanır; yazdırma
  ekranı da aynı görünümü kullanır.
- Rapor profiline kaydedilir; profil uygulanınca okuma görünümü de gelir.

### TEKNİK
- `c.report.readingScheme`, `readingAlign`, `readingDensity` eklendi.
- `normalizeReadingScheme/Align/Density` şema normalizasyonu.
- `reportReadingModel` şema/hizalama/yoğunluk taşır; üç çıktı tek model.
- `readingText` parçalarına `segmentNo` eklendi (B1…; varsayılan kapalı).
- Profil yakalama/uygulama ve `normalizeReportProfiles` yeni alanları taşır.

## v2.695 — Zor etiketler: kesme + fısıltı ve zor vaka testi

### KULLANICI NE GÖRECEK
- Gözlem menüsünde iki yeni işaret var: **sözünü kesme** ve **fısıltı**.
  Üst üste konuşma, telefon, çocuk sesi, arka plan ve anlaşılmazlıkla birlikte
  okuma metninde `[sözünü kesti]`, `[fısıltı]` gibi görünür.
- Zor vaka (4 ses; üst üste, kesme, fısıltı, telefon, çocuk, arka plan,
  anlaşılmaz; aynı S1 farklı kişi) otomatik testle doğrulanır.
- Rapor ve okuma metni etiketleri aynı kaynaktan (`OBS_DEFS`) gelir.

### TEKNİK
- `OBS_DEFS` 15 bayrak: `interruption` ve `whisper` eklendi.
- Okuma ekranı etiket listesi `OBS_DEFS` kısa adlarından türetilir.
- Zor vaka testi: A/B/C/S4, belirsiz `?`, rol/gözlem etiketleri ve anahtar.

## v2.694 — Rapor okuma metni: A/B/C + anahtar + üç çıktı

### KULLANICI NE GÖRECEK
- Raporun **Okuma metni** bölümü artık **mahkeme okuması** kullanır: A/B/C
  kişileri, belirsiz eşleşmede `?`, çocuk/telefon/arka plan ve gözlem
  etiketleri (`[üst üste]`, `[anlaşılmıyor]`…).
- Bölümün başında **“Bu dosyada A = … (KAYIT-01 S1, KAYIT-02 S1)…”** kişi
  anahtarı bir kez yazılır.
- Bağlanmamış sesler **S1** olarak görünür ve anahtarda “yalnız bu kayıt”
  diye işaretlenir; `?` yalnız **belirsiz eşleşme** için kullanılır.
- Ayrıntılı zaman damgalı tablo **Kanıt tablosu** olarak Bulgular bölümünde
  korunur.
- **HTML, DOCX ve UDF aynı metni** üretir.

### TEKNİK
- `reportReadingModel(c)` tek kaynak: anahtar + kayıt/grup başlıkları + metin.
  Üç çıktı bu modeli kullanır.
- `readingText` parçalarına **Kişi anahtarı** ve **Gözlem / rol etiketleri**
  eklendi (aç/kapat + sıra).
- `readingHead` `display` (A/B/C) ve `displayLabel` alanlarını destekler;
  eski `speakerCode`/`speakerName` grubu korunur.
- Bağsız konuşmacı `S1` olarak yazılır; belirsiz bağ `A?` olur.

## v2.693 — Okuma metni ve konuşmacı etiketleme (dikey dilim)

### KULLANICI NE GÖRECEK
- Konuşmacılar panelinde **Etiketleme sihirbazı** düğmesi var. Sesleri dosya
  geneli **A/B/C** kişilerine bağlar; **Aynı kişi / Belirsiz / Farklı** ve
  **çocuk sesi / telefon / arka plan** rol etiketini sorar. Yeni kişi tek
  adımda oluşturulur. Bu bir kimlik tespiti değildir; ses ve metin değişmez.
- **Okuma metni** ekranı iki görünüm sunar:
  - **Mahkeme okuması (A/B/C)**: belirsiz eşleşme `?` ile görünür.
  - **Resmî transcript (S1/S2)**: kayıt içi kod ve etiket.
- Okuma metninin başında **“Bu dosyada A = …; KAYIT-01 S1, KAYIT-02 S1…”**
  anahtarı vardır. Üst üste, anlaşılmıyor, telefon, çocuk sesi, arka plan gibi
  etiketler satır başında görünür.
- **Rapor çıktısı değişmedi**; bu ekran yalnız çalışma ve okuma içindir.

### TEKNİK
- `material.speakers[].match` (`none|confirmed|uncertain|different`) ve
  `roleTag` (`none|child|phone|background`) eklendi; eski kayıtta `personId`
  varsa `match` otomatik `uncertain` olur.
- `case.speakers[].courtCode` (A/B/C) eklendi; boşsa `code` kullanılır.
- `readingScreenGroups`, `readingScreenKeyRows`, `readingScreenText`,
  `readingTagsFor` saf yardımcıları; rapor çıktısı aynı kaldı.
- Etiketleme sihirbazı `personId` altyapısını kullanır; uygulama ve rol
  etiketi delil günlüğüne yazılır.

## v2.692 — Dosya formu yazarken kaymaz; belge kopyaları Excel alır

### KULLANICI NE GÖRECEK
- Dosya → Fizikî dosya bölümünde tarih veya materyal alanı yazarken sayfa artık
  başa sıçramıyor; imleç ve kaydırma yerinde kalıyor.
- “Zarf açma / materyal sayımı” ve “Fizikî materyaller” alanlarına yazarken form
  yeniden çizilmediği için tarih/saat ve metin girişi kesilmiyor.
- “Açıldı / incelendi” işaretlendiğinde kapatma alanları hemen görünür.
- “Belge / evrak kopyaları” artık PDF, Word ve Excel (xls/xlsx/csv) dosyalarını
  alır. Belge türünde “UYAP / elektronik belge” seçilebilir; boyut ve kısa SHA-256
  listede görünür. Dosyalar olduğu gibi saklanır; içerikleri incelenmez.

### TEKNİK
- `showCaseSection` kaydırmayı yalnız `{scroll:true}` ile yapar; yeniden çizim
  (`initCaseSectionTabs`) kaydırmaz.
- `physicalMutate` artık `renderCasePage` çağırmaz; serbest metin yazarken DOM
  yeniden kurulmaz.
- `setPhysicalItemFlag` `opened` için de formu tazeler.
- `savePhysicalDoc` SHA-256 hesaplar; `physicalDocKinds` ve normalize listesine
  `uyap` eklendi.

## v2.691 — Editörde düzenle: çift indirme düzeltildi

- “Editörde düzenle” belgeyi açarken ayrıca UDF indirmiyor. Neden: `window.open(url, '_blank', 'noopener')`
  tarayıcıda `null` döndürüyordu; kod bunu “açılır pencere engellendi” sayıp dosyayı indiriyordu.
  Artık sekme `noopener` olmadan açılıp `opener` elle `null` yapılıyor.
- Düğme simgeyle belirginleştirildi (✎). Resmî çıktı akışı değişmedi.

## v2.690 — Rapor editörde düzenlenebilir

### Rapor → UDF-JS düzenleyici

- Rapor ekranına **Editörde düzenle** düğmesi. Üretilen UDF (asıl çıktı) UDF-JS
  düzenleyicisinde düzenlenebilir belge olarak açılır; amaç UYAP öncesi son rötuştur.
- Taşıma cihazdan çıkmaz: aynı kaynakta `localStorage` (`?importFile=`), farklı
  kaynakta URL parçası (`#udffile=`). Ağ isteği yok.
- Belge çok büyükse, açılır pencere engellenirse veya aktarım başarısızsa UDF
  indirilir ve neden bildirilir. Resmî belge akışı (UDF indir → UYAP Editörü)
  değişmedi.

## v2.689 — Rapor metinleri: envanter ad kuralı, mükerrer ve görsel bağlam

**KULLANICI NE GÖRECEK:**
- **Dosya teknik envanteri metni artık dosyanın ad ayarına uyar.** “Raporda kayıt adları” **KAYIT-01…** iken metin “takma adla yazılır” der; **“Özgün dosya adı”** seçiliyken “Dosyalar raporda özgün adlarıyla yazılır” yazar. Böylece açıklama, tabloda görünen adla çelişmez.
- **Dizin ağacı notu:** “Tarihler **varsa** dosya sisteminden okunur” oldu; tarih yokken “okunur” denmez.
- **Mükerrer dosya bölümü özeti** “İnceleme sırasında tespit edilen 2 mükerrer grup · 3 ek kopya dosya · 15 tekil içerik” biçiminde başlar.
- **Yöntemdeki mükerrer paragrafı sadeleşti:** sayı ve grup dağılımı tekrarı kaldırıldı; yalnız tespit, birincil kayıt ve bölüme atıf yazar. Sayılar mükerrer bölümünde kalır.
- **Gerekçeli sonuç:** “Aynı dijital özet değerini (SHA-256) taşıyan N ek kopya dosya tespit edilmiş; bunlar birincil kayıtlarıyla birlikte değerlendirilmiş…” denir. Birden çok grupta “tek kayıt” denmez.
- **Görsel bağlam girişi kısaldı:** kareler kaynak dosya adı, kare zamanı, kare alma yöntemi ve SHA-256 özetleriyle birlikte verilir; “Genel” görseller notundaki gereksiz alt bilgi cümlesi kaldırıldı.
- Veri, bölüm sırası, hesaplar ve üç çıktı (HTML/DOCX/UDF) eşitliği değişmedi.

## v2.688 — Envanter özeti aç/kapat, mükerrer tablosu düzeldi

**KULLANICI NE GÖRECEK:**
- **Envanter özeti artık ayrı parça.** Rapor → Bölümler → Dosya teknik envanteri altında **“Envanter özeti”** açılıp kapatılabilir, sırası değiştirilebilir. Eski dosyalarda da girişten hemen sonra gelir.
- **Mükerrer tablosunda sütun karışması düzeldi.** ROL, DOSYA, SHA-256 ve DAYANAK sütunlarını tek tek açıp kapatınca artık **doğru sütun** gizlenir/görünür. Sütun sırası değiştirilse bile başlık, hücre ve genişlik aynı sütuna bağlı kalır.
- **Eski `GRUP` sütunu sırası `ROL`e taşınır.** Daha önce kaydedilmiş sütun sırası yüzünden rollerin sona düşmesi biter.
- **Mükerrer tablosu sayfadan taşmaz.** SHA-256 sütunu biraz daraltıldı, DAYANAK sütununa daha çok yer verildi; tablo sabit düzen kullanır ve uzun değerler satır kaydırır.
- **Teknik açıklama kısaldı ve sadeleşti.** Üç uzun paragraf yerine iki kısa paragraf ve kısa bir sınır notu var: aynı SHA-256 = birebir aynı dosya; farklı SHA-256 tek başına “tamamen farklı içerik” demek değildir; bu bölüm delil zincirini veya hash işleminin güvenilirliğini tek başına kanıtlamaz.
- Rapor metni, bölüm sırası ve üç çıktı içeriği bu düzeltmeler dışında değişmedi.

## v2.687 — Dosya teknik envanteri özetli, numaralı ve kaynaklı

**KULLANICI NE GÖRECEK:**
- **Dosya teknik envanteri** bölümünün başında **Envanter özeti** var: toplam dosya, toplam boyut, ses/video/resim/diğer dağılımı. Sayılar yalnız kaynak envanterindeki dosya listesinden hesaplanır; mükerrerlik değerlendirmesi ayrı bölümdedir.
- **Dijital ortam bilgisi** tablosu genişledi: **ORTAM · TÜR · ÜRETİCİ / MODEL · SERİ NO · DOSYA · BOYUT · İLGİLİ KAYIT**. Tür ve model yalnız paket beyanından okunur; bilinmeyen değer “Belirtilmedi” yazılır. “VendorCo ProductCode” gibi yer tutucu adların doğrulanmış cihaz kimliği olmadığı notta açıkça yazar.
- **Dizin ağacı** korundu; her dosya **#001** gibi benzersiz envanter numarası taşır. Aynı adlı dosyalar böylece birbirine karışmaz. Ağaç notu, ad benzerliğinin mükerrerlik kanıtı olmadığını ve SHA-256 karşılaştırmasının ayrı bölümde olduğunu söyler.
- **Dosya tarihleri** artık **“Oluşturulma:”** ve **“Değiştirilme:”** adlarıyla yazılır. Notta tarihlerin dosya sisteminden okunduğu, kayıt zamanı olmadığı, kopyalamayla değişebileceği ve saat diliminin ayrıca doğrulanmadığı belirtilir. Tarih yoksa satır üretilmez.
- **Ses/video dosyaları** raporda **KAYIT-xx takma adıyla** yazılmaya devam eder (gizlilik kuralı); ses dışı dosyalar özgün adıyla kalır. Bu ayrım ağaç notunda açıkça yazar.
- Dosya adları **kesilmez**; dar ekran ve PDF’te satır kaydırılır. Mükerrer dosyalar silinmez, otomatik birleştirilmez.

## v2.686 — Mükerrer dosya tespiti grup bazlı ve gerekçeli

**KULLANICI NE GÖRECEK:**
- Dosya envanterindeki mükerrer bölümü artık **tek büyük tablo değil, grup bazlı** yazılır: her grup kendi başlığı (“G1 – Mükerrer Grup 1”), kendi tablosu ve **tam SHA-256** değeriyle gösterilir.
- Tablo sütunları **ROL · DOSYA · SHA-256 · DAYANAK** oldu. **Birincil kayıt** ve **Ek kopya 1, 2…** rolleri ayrı yazılır; birincil satır “Esas alınan”, ek kopyalar “Birebir aynı” dayanağıyla görünür.
- Üstte **otomatik hesaplanan özet** var: “N mükerrer grup · M ek kopya dosya · K tekil içerik”. Sayılar yalnız gerçek dosya listesinden üretilir; SHA-256’sı olmayan dosya ayrıca söylenir.
- Bölüm sonunda **kısa teknik açıklama** vardır: aynı SHA-256’nın bayt düzeyinde aynılık anlamı, birincil/ek kopya yöntemi ve farklı SHA-256’nın tek başına “tamamen farklı içerik” demek olmadığı.
- Ayrıca **delil zinciri sınırı** yazılır: bu bölüm yalnız teknik tespittir; teslim alma biçimini, delil zincirini veya hash hesaplama aşamasının güvenilirliğini tek başına kanıtlamaz.
- Ek kopyalardan kendi deşifre bölümleri bulunanların kayıtları dosyaya bağlı kalır; aynı içerik rapora ikinci kez yazılmaz. Mükerrer dosyalar rapordan silinmez.
- SHA-256 hücresi **tam ve kopyalanabilir**; HTML’de tek satırda kırılmadan seçilebilir, DOCX/UDF’te tam metin olarak yazılır.
- Eski dosyalardaki `GRUP` sütunu tercihi `ROL` sütununa taşınır; kullanıcının kapattığı sütun sessizce geri açılmaz.

## v2.685 — Zaman çakışması rapor çıktısını kilitler

**KULLANICI NE GÖRECEK:**
- Aynı konuşmacının bölümleri zaman bakımından çakışıyorsa rapor **çıktıya gönderilemez**. Rapor ekranının üstünde **“⛔ Rapor çıktısı kilitli”** şeridi çıkar; hangi kayıtta (KAYIT-01…) hangi bölümlerin çakıştığı **tek tek yazılır**.
- Şeritteki **git ›** doğrudan o kaydın o bölümünü açar; zaman filtresi uygulanır, deşifre sekmesi açılır ve bölüm vurgulanır. Kontrol panelindeki “Zaman çakışması” satırı da artık aynı yere gider.
- Aynı uyarı **Sınırlılıklar bölümünde, metnin yazıldığı yerde** satır içi bir **balon** olarak görünür. Balon **yalnız ekrandadır**; yazdırmaya, PDF’e, DOCX’e ve UDF’e girmez.
- Çakışmalar giderilene kadar **PDF/yazdırma**, **EK-1 rapor indirme**, **tam rapor**, **üst yazı + rapor** ve **belge ZIP’i** kilitlidir. ZIP düğmesi pasiftir ve nedeni yazılıdır.
- Kontrol panelindeki satır **engelleyen eksik** grubuna geçti; sayı artık “yer” (çakışma olayı) sayar ve sınırlılık metnindeki “N yerde” ile aynı kaynaktan gelir.
- **Farklı konuşmacıların bilinçli üst üste konuşması** kilitlenmez; o bir sınır hatası değildir.
- Rapor metni, bölüm sırası ve üç çıktı içeriği değişmedi; eklenen uyarı çıktılara girmez.

## v2.684 — Görsel belge kopyası küçültüldü, UDF yerleşimi düzeldi

**KULLANICI NE GÖRECEK:**
- Rapora gömülen görseller artık **en çok 1600 piksel** ve **JPEG (kalite 0.82)** olarak küçültülür. **Depodaki asıl dosya ve ekrandaki önizleme değişmez**; yalnız UDF/DOCX belge kopyası küçülür.
- **UDF’de görseller artık hücreye sığar.** Dörtlü/üçlü/ikili/tek düzende görsel genişliği sütun genişliğini aşmaz; üst üste binme ve sayfanın sağına taşma biter. (4’lü 119, 3’lü 162, 2’li 247, tek 502 birim; tam sayfa 500.)
- **DOCX görsel uzantısı içerik türüyle uyumlu:** JPEG belge kopyası `graphN.jpg` olarak yazılır; `[Content_Types].xml` içinde `jpg/gif` tanımlıdır.
- Rapor notuna eklendi: “Belge kopyası en çok 1600 piksel ve JPEG olarak küçültülebilir; asıl dosya delil paketinde korunur.”
- Ölçüm (kurgusal 11,5 MB PNG): ZIP **≈1,95 MB**, rapor UDF **≈0,98 MB**, rapor DOCX **≈1,26 MB**; gömülen görsel **≈0,95 MB**. Asıl blob **11,5 MB** olarak değişmeden kaldı.
- Rapor metni, bölüm sırası ve üç çıktı içeriği (not dışında) **değişmedi**.

## v2.683 — Teslim penceresi: kontrol görünür, dosya adları sade

**KULLANICI NE GÖRECEK:**
- **Teslim penceresi genişledi (1040 px) ve iki sütun oldu.** Solda belge seti + UYAP alındısı + imzalı UDF; **sağda teslim kontrolü sürekli görünür** — artık ekranın altına kaydırmak gerekmez.
- Pencerenin üstünde **özet** var: “18 kontrol · 2 eksik · 12 tamam · 4 bilgi”.
- **Tek ZIP düğmesi pencerenin altında sabit**; hangi belgelerin paketleneceği ve neden kapalı olduğu görünür.
- Dar ekranda **kontrol listesi önce gelir**; ZIP düğmesi yine altta sabittir.
- **Dosya adları sadeleşti:**
  - ZIP: `Bilirkisi_Belge_Seti_<dosya no>_<rapor no>_<tarih>.zip` (saat yok)
  - Rapor: `EK-01_Bilirkisi_Raporu_<dosya no>_<rapor no>_<tarih>.udf/.docx`
  - Üst yazı: `UstYazi_<dosya no>_<tarih>.udf/.docx`
  - Ekler: `EK-02_<ek adı>_<dosya no>_<tarih>.udf/.docx`
  - Paket (`.akis`): `AKIS_Paket_<dosya no>_<tarih>_<saat>.akis` (kapsam ve zaman adda)
- Rapor metni, bölüm sırası ve üç çıktı içeriği **değişmedi**.

## v2.682 — Tek çıktı: “Belgeler ve Teslim” penceresi

**KULLANICI NE GÖRECEK:**
- Rapor ekranındaki **bireysel çıktı düğmeleri kaldırıldı**: Rapor UDF, Üst yazı UDF, Word, PDF, tam rapor, birleşik çıktı, “Çıktılar” penceresi.
- **Tek düğme: “Belgeler ve Teslim”.** Açılan pencerede:
  - **Belge seti** (üst yazı + rapor + EK-2…; istediğinizi seçin),
  - **UYAP alındısı** (tarih, evrak türü, portal no, dosya, not),
  - **İmzalı UDF** kaydı ve **teslim kontrolü**,
  - **tek bir “Seçili belgeleri ZIP indir”** düğmesi.
- ZIP’in içinde her belge **UDF (UYAP) ve DOCX (Word kopyası)** olarak, `belgeler.json` manifesti ve `SHA256SUMS.txt` ile birlikte iner. **Tek indirme, tek arşiv.**
- Rapor engelleyen eksik taşıyorsa veya üst yazı hazır değilse ZIP düğmesi **pasif** ve nedeni yazılı.
- Rapor metni, bölüm sırası ve üç çıktı içeriği **değişmedi**.

## v2.681 — Rapor yerleşimi: çekmece, yapışkan önizleme, sabit çıktı

**KULLANICI NE GÖRECEK:**
- **Önizleme çubuğu (Sürekli/Sayfalı · yakınlaştırma · sayfa gezinme) artık kaydırırken kaybolmuyor**; araç çubuğunun altında yapışık kalıyor.
- **Bölüm listesi soldan açılan bir çekmece oldu.** “Bölümler” düğmesiyle açılır; rapor **tam genişlikte ve ortada** kalır. Liste kendi içinde kayar; **altındaki “Düzen” araçları sabit** durur; bölüm seçilince çekmece kapanır.
- **“Çıktılar” düğmesi artık iki belgede de aynı yerde** (araç çubuğunun sağında). Üst yazıya geçince yeri değişmez.
- Üst yazıda ayrı çıktı düğmeleri yok; raporla aynı çıktı penceresi kullanılır.
- Rapor metni, bölüm sırası ve üç çıktı içeriği **değişmedi**.

## v2.680 — Tek çıktı modeli: üst yazı + rapor aynı pencerede

**KULLANICI NE GÖRECEK:**
- **Üst yazı ekranındaki 4 ayrı çıktı düğmesi kaldırıldı.** Artık orada da tek **“Çıktılar”** düğmesi var.
- Rapor ve üst yazı **aynı çıktı penceresini** kullanır:
  - **Teslim:** Rapor UDF (EK-1) · Üst yazı UDF · Belgeler / Teslim
  - **Yardımcı:** Rapor Word · Üst yazı Word · Rapor PDF · Üst yazı PDF
  - **Belge seti:** Tüm belgeler (ZIP; üst yazı + rapor + EK-2…)
  - **Gelişmiş:** Tam rapor · Üst yazı + rapor (tek UDF/DOCX)
- Her çıktının **ne işe yaradığı** satırın yanında yazar. Aynı çıktı iki ekranda iki farklı düğme olarak tekrarlanmaz.
- Üst yazı hazır değilse üst yazı çıktıları yine eksikleri söyler; rapor engelleyen eksik taşıyorsa teslim çıktıları kapalıdır.
- Rapor metni, bölüm sırası ve üç çıktı içeriği **değişmedi**.

## v2.679 — Rapor iskeleti sadeleşti

**KULLANICI NE GÖRECEK:**
- Bölüm listesinde her satırda **tek “⋯” menüsü** var: Düzenle · Yukarı · Aşağı. Eski **Düzenle + ↑ + ↓** düğmeleri kalktı.
- İskeletin altındaki 12 ayrı araç **tek “Düzen ▾” menüsünde** toplandı: hazır düzen, profiller, arşiv, tümünü aç/kapat ve belge araçları.
- **Tek “Kontrol” düğmesi**: paneli açar/kapatır; “⚠ Engelleri aç” çipi kaldırıldı. Panel açıkken yapı kilitli, kapanınca kilit kalkar.
- **Bölüm düzenleyici artık modal değil:** açıkken rapor **kaydırılabilir**; karartma ve kaydırma kilidi yok. Menü kendi içinde kayar; × veya Esc kapatır.
- **Üst yazı ekranında rapora ait Kontrol düğmesi görünmez.**
- Rapor metni, bölüm sırası ve üç çıktı içeriği **değişmedi**.

## v2.678 — Tek çıktı yeri: “Çıktılar” penceresi

**KULLANICI NE GÖRECEK:**
- Rapor ekranındaki çıktı kalabalığı kalktı. Araç çubuğunda **tek bir “Çıktılar”** düğmesi var.
- Düğme tek pencere açar; her çıktı **ne işe yaradığı yazılı** olarak listelenir:
  - **Teslim:** Rapor UDF (EK-1) · Belgeler / Teslim (belge seti ZIP + UYAP alındısı)
  - **Yardımcı:** Rapor Word (.docx) · PDF / Yazdır
  - **Gelişmiş (katlanır):** Tam rapor (UDF/DOCX) · Üst yazı + rapor (UDF/DOCX)
- Pencerenin başında tek cümle: **“UYAP’a UDF yüklenir. Rapor EK-1’dir; üst yazı kendi ekranındadır. DOCX yalnız yardımcı kopyadır.”**
- **Üst yazı çıktıları rapor ekranından kaldırıldı**; üst yazının kendi ekranındaki düğmeleri kullanılır. Aynı şey iki yerde tekrarlanmaz.
- Rapor engelleyen eksik taşıyorsa penceredeki UDF/Word düğmeleri pasif ve nedeni yazılıdır.
- Rapor metni, bölüm sırası ve üç çıktı içeriği **değişmedi**.

## v2.677 — Teslim çıktısı netleşti

**KULLANICI NE GÖRECEK:**
- Rapor ekranındaki çıktı düğmeleri sadeleşti. Birincil iki düğme:
  - **Rapor UDF (EK-1)** — UYAP’a yüklenecek rapor dosyası.
  - **Üst yazı UDF** — UYAP’a yüklenecek üst yazı (rapor onun EK-1’idir).
- Diğer tüm çıktılar **“Diğer çıktılar ▾”** menüsünde ve kapsamları yazılı:
  - **Tek dosya:** “Üst yazı + rapor (UDF)” — yalnız UYAP tek dosya istiyorsa.
  - **Yardımcı kopyalar:** Rapor Word (.docx), PDF / Yazdır. **DOCX UYAP’a yüklenmez.**
  - **Arşiv:** Tam rapor (UDF/DOCX) — kapalı/arşiv bölümleri de içerir; **teslim dosyası değildir.**
  - **Belge seti:** Belgeler / Teslim (ZIP + UYAP alındısı), Metinler, Tam ekran.
- Menünün başında tek cümlelik açıklama: **“UYAP’a UDF yüklenir. Üst yazı ayrı belgedir; rapor onun EK-1’idir. DOCX yalnız yardımcı kopyadır.”**
- **Üst yazı UDF** düğmesi üst yazı hazır değilse önce üst yazı sekmesine götürür ve eksik alanları söyler.
- Rapor metni, bölüm sırası ve üç çıktı içeriği **değişmedi**.

## v2.676 — Kapak sırası panelden gelir

**KULLANICI NE GÖRECEK:**
- Kapak alanlarının **↑/↓ sırası artık ekrana ve üç çıktıya** (HTML/DOCX/UDF) yansır.
- **Merci ve rapor başlığı da** sıranın parçasıdır; klasik kapakta bulundukları yerde kendi stilleriyle çizilir.
- **Bilirkişi adı/unvan/sicil/uzmanlık** satırları da panel sırasına göre yerleşir; artık hep en altta sabit değildir.
- **Künye görünümlü kapakta** tablo satırları ve bilirkişi satırları panel sırasını izler (merci/başlık üstte kalır).
- Varsayılan sıra **değişmedi**: merci → başlık → dosya no → … → bilirkişi alanları.
- Rapor metni, bölüm sırası ve künye (KÜNYE) davranışı değişmedi.

## v2.675 — UDF görselleri UYAP yapısına çekildi

**KULLANICI NE GÖRECEK:**
- UDF içindeki görseller (konuşmacı grafiği ve görsel bağlam) **UYAP Editör’ün beklediği yapıda** yazılır: görsel yer tutucusu artık **`¸` (U+00B8)**; eskiden `￼` (U+FFFC) yazılıyordu.
- **Gövde görseli** paragrafında `Alignment` özniteliği yoktur; **tablo hücresi içi görselden önce `<space>` düğümü** ve girintiler vardır.
- Görsel boyutları tam sayı ve 1–2000 aralığında sınırlandırılır.
- HTML ve DOCX çıktısı **değişmedi**; rapor metni ve bölüm sırası değişmedi. UDF’de görsellerin görünürlüğü **gerçek UYAP Editör’de** doğrulanmalıdır.

## v2.674 — Rapor hazırlığı satırları doğru bölümleri gösterir

**KULLANICI NE GÖRECEK:**
- Rapor → Kontrol panelindeki hazırlık satırlarında **“git ›” artık doğru bölümleri filtreler.**
- **“Konuşmacı atanmamış”** satırı yalnız konuşmacısı boş/“Belirtilmedi” bölümleri gösterir; listede **“Konuşmacı atanmamış”** çipi çıkar.
- **“Onaylı ama anlamlı metni olmayan”** satırı yalnız boş/dolgu metinli onaylı bölümleri gösterir; **“Anlamlı metin yok”** çipi çıkar.
- **“Anlaşılmadı”** satırı anlaşılmadı filtresini açar.
- **“Seviye ölçümü yapılmadı”** satırı ölçümü eksik kaydı seçer, “Dinle” sekmesini açar ve **“Tüm ölçümleri yap”** düğmesine odaklanır.
- **“0 bayt (boş/bozuk) kayıt”** satırı o kaydı seçer. Sayım düzeltildi: **boyutu dolu kayıt artık yanlışlıkla “0 bayt” sayılmaz** (eski ölçüt `sizeBytes === 0` idi).
- Filtre tüm kayıtlara uygulanır; mükerrer kayıt inceleme dışı olduğu için ona yazılmaz. Satır sayısı ile çip sayısı **aynı kaynaktan** gelir.
- Rapor metni, bölüm sırası ve üç çıktı (HTML/DOCX/UDF) **değişmedi**.

## v2.673 — Kapak/künye ortak alanlar, hizalama ve mükerrer sadeleşmesi

**KULLANICI NE GÖRECEK:**
- **Kapak ve künye aynı bilgileri taşır:** merci, dosya/rapor no, konu, tarih, taraflar/vekiller, görevlendirme tarihi ve süresi, inceleme/rapor tarihi, bilirkişi adı/unvanı/sicil/uzmanlık alanı.
- Her alan **hem kapakta hem künyede** tek tek açılıp kapatılır; sırası değiştirilebilir.
- **Başlık hizası** ve **içerik hizası** ayrı ayrı **sola / ortaya / sağa** yaslanabilir.
- **Mükerrer tablosu sadeleşti:** aynı ad + SHA-256 paket girdisi materyal olarak zaten varsa ikinci kez satır açmaz; yeniden yüklenen paket tabloyu şişirmez. Yalnız gerçekten ek kopya olan dosyalar kalır.
- **Genel görseller** için “belirli bir kayda bağlanmamıştır” açıklaması eklendi.

## v2.672 — Deliller sayfası kaydırma düzeltmesi

**KULLANICI NE GÖRECEK:**
- Deliller sayfasında **Kaynaklar** ve **Delil görselleri** panelleri birlikte kayar; sayfa kilitlenmez.
- Kaynak paneli iç kaydırma yapmaz; tek kaydırma görünümündedir.
- Delil görselleri paneli tek listede kalır; “İlgili kayıt”, “Rapora ekle”, maskeleme ve silme aynı yerdedir.

## v2.671 — Delil görselleri tek listede

**KULLANICI NE GÖRECEK:**
- Delil paketindeki tüm resimler ve video kareleri **Deliller → “Delil görselleri”** panelinde **tek listede** yönetilir.
- Her görselde **“İlgili kayıt”** seçilir (Genel veya KAYIT-01, KAYIT-02…), **“Rapora ekle”** açılır.
- İnceleme → kayıt → **Görsel bağlam** artık yalnız o kayda bağlı görselleri gösterir; tüm delil görselleri tekrar tekrar her kaydın altında görünmez.
- “İlgili kayıt” seçilmezse görsel raporda **“Genel”** altında görünür.
- Görsel silme **geri alınabilir**; işlem günlüğüne yazılır.
- Eski dosyada alınmamış resimler için **delil paketini bir kez yeniden yüklemek** yeterlidir; sonraki yüklemelerde otomatik gelir.

## v2.670 — Görsel bağlam: yerleşim, boyut ve künye denetimi

**KULLANICI NE GÖRECEK:**
- **Video kaynağı seçimi kaldırıldı.** Yalnız seçili kaydın kendi videosundan kare alınır; yanlış video seçme riski yok.
- **“Kare al” düğmesi videonun üstündedir**; dikey video sayfayı taşırmaz. Sağdaki “bu kayda bağlı görseller” listesi kendi içinde kayar.
- **Görsel boyutu** seçenekleri: **çok küçük dörtlü · küçük üçlü · orta ikili · büyük tek · tam sayfa**.
- **Gösterilecek bilgiler** tek tek açılıp kapatılır: açıklama, kaynak dosya, zaman/sayfa, yöntem, SHA-256, maskeleme notu.
- Görsellerin **en-boy oranı korunur**; hem ekranda hem kâğıt/DOCX/UDF çıktısında kırpma ve bozulma yoktur.
- Delil paketi = Edinim aracının ürettiği `.zip` (`delil.json` + `disk.json` + `icerik/…`); “Dosya teknik envanteri” yalnız rapordaki tablodur, resimler oradan eklenmez.

## v2.669 — Görsel bağlam: delil resimleri ve boyut seçimi

**KULLANICI NE GÖRECEK:**
- **Görsel bağlam artık delil paketinden gelen resimlerle çalışır.** Paket yüklenince resimler “Delil paketindeki resimler” listesinde görünür; **“Bu kayda ekle”** ile seçili kayda bağlanır.
- **Video kaynağı** açılır listesinden delil videosu seçilir; **“Kare al”** o andaki kareyi alır ve seçili kayda bağlar.
- Görsel bağlam sekmesi iki sütunludur: solda video/görsel sahne, sağda kareler ve künyeler. Dikey video sayfayı taşırmaz.
- **Rapor → Bölümler → Görsel bağlam** bölümünde **görsel boyutu** seçilir: **Küçük · üçlü**, **Orta · ikili**, **Büyük · tek**, **Tam sayfa · tek**. En-boy oranı korunur; kırpma yok.
- Delil resimleri ve görsel kareler `.akis` paketine girer; paketten geri yüklemede korunur.
- Görüntü içeriği incelenmez; kişi, nesne, olay, kimlik veya montaj değerlendirmesi yapılmaz. Ses kaydı UDF/DOCX içine gömülmez.

**KURAL:** Delil resmi yalnızca delil paketinden gelir; rastgele “görsel yükle” yolu kaldırıldı. Kaynak/görsel SHA-256’sı yoksa görsel rapora alınmaz.

## v2.668 — Görsel bağlam: video karesi ve görsel

**KULLANICI NE GÖRECEK:**
- İnceleme ekranındaki kayıt kartında **Görsel bağlam** sekmesi var. Video kaydında **“Kare al”**, ayrıca **“Görsel ekle”** ile PNG/JPG/WebP eklenir.
- Her görselde **kaynak dosya, zaman/sayfa, kare alma yöntemi ve SHA-256** kaydedilir. **“Rapora ekle”** varsayılan kapalıdır; açılmadan rapora girmez.
- Rapor → Bölümler’de **“Kayıt ortamına ilişkin görsel bağlam”** bölümü vardır; **varsayılan kapalıdır**. Açılırsa görseller kayıt bazında gösterilir; istenirse mevcut **“bölümü belge ekine taşı”** ile **EK-N**’ye taşınır.
- Bölüm metni açıkça söyler: **görüntü içeriği incelenmez**; kişi, nesne, olay, kimlik veya montaj değerlendirmesi yapılmaz. Ses kaydı UDF/DOCX içine gömülmez.
- Kaynak veya görsel SHA-256’sı yoksa görsel rapora alınmaz; sessiz ekleme yoktur.

**KURAL:** Görsel bağlam yalnızca ortam bağlamı içindir; 56.12 kapsamında görüntü incelemesi değildir. Görüntü değerlendirmesi gerekiyorsa 56.11/18.06 uzmanı veya merciden yazılı kapsam netleştirmesi gerekir. Üç çıktı (HTML/DOCX/UDF) aynı açıklama ve kaynak metnini üretir.

## v2.667 — Kısa taslak: en az bilgiyle özet

**KULLANICI NE GÖRECEK:**
- Yöntem, sınırlılıklar ve sonuç alanlarında artık iki düğme var: **“Ayrıntılı taslak”** ve **“Kısa taslak”**.
- **Kısa taslak** tek paragraftır: kapsam (kaç kayıt/bölüm) + kontrol durumu. Sonuçta “kimlik, montaj ve hukuki nitelendirme değerlendirilmemiştir” cümlesi vardır.
- Sınırlılıkta yalnız **ölçülen** kalemler kısa liste hâlinde yazılır; ölçüm yoksa “kayda geçirilmiş bir sınırlılık yoktur” der.
- Kontrol edilmemiş bölüm varsa kısa taslak bunu söyler ve **“rapor teslim edilmez”** cümlesini ekler.
- **Varsayılan metin** ve **ayrıntılı taslak** değişmedi; üçüncü seçenek olarak eklendi.

**KURAL:** Kısa taslak da ölçülmeyen değer yazmaz, olmayan bulguyu yazmaz, hukuki kanaat üretmez.

- **Test:** birim 4175; rapor tutarlılık, şema 597, akış 198, UI 0 bulgu.

## v2.666 — Hukuki atıf denetimi: disiplin ve e-imza notları

**KULLANICI NE GÖRECEK:**
- Disiplin risk notu artık **6754 sayılı Kanun m. 13 + Bilirkişilik Yönetmeliği m. 48/62** diyor.
- Teslim notu e-imza için **HMK m. 445/2 + Yönetmelik m. 85/13** diyor; “fiziki nüsha aranmayabilir” yerine **“belge örneği aranmaz”** yazıyor.
- Raporun **hukuki ve yöntemsel dayanaklar** bölümü değişmedi: genel çerçeve verir, hukuki görüş/nitelendirme içermez.

**ÖNEMLİ AYRIM (dış kaynaklarda sık karışıyor):**
- **6754 m. 13:** sicil ve listeden çıkarma; m. 13/2 alternatifi **uyarma** veya **bir yıla kadar geçici listeden çıkarma**.
- **6754 m. 14/6 (Yönetmelik m. 62/4):** sicil/liste kaydı olmayan “harici” bilirkişi hakkında **bilirkişilik yapmaktan yasaklama**. Bu, m. 13’ün yaptırımı değildir.
- **TCK m. 276:** kasten gerçeğe aykırı görüş → **3–7 yıl hapis**; teknik hata tek başına suç değildir.
- **HMK m. 285:** kast/ağır ihmal ile gerçeğe aykırı rapor hükme esas alınırsa zarar gören **Devlete** tazminat davası açar; Devlet bilirkişiye rücu eder.

- **Test:** birim 4162; rapor tutarlılık, şema 597, akış 198, UI 0 bulgu.

## v2.665 — Dizin ağacı kâğıtta düzenli: tür özeti, etiket ve sağa yaslı sütun

**KULLANICI NE GÖRECEK:**
- Kök satır **“26 dosya · 221.51 MB”**; hemen altında **“Türler: 8 resim · 18 video”** özeti.
- Her dosya satırında tür etiketi: **[R]** resim · **[V]** video · **[S]** ses · **[D]** diğer.
- Boyut/tarih/süre **sağa yaslı sütunda**; uzun adlarda tek boşlukla devam eder. Böylece düz liste kâğıtta tablo gibi okunur.
- Yeni ayrıntı çipleri: **Dosya türü** (açık), **Oluşturulma tarihi** (kapalı), **Değiştirilme tarihi** (kapalı). Toplam yedi çip.
- Tarihler **“O:02.11.2026 11:54 · D:03.11.2026 09:00”** biçiminde.

**NEDEN:** Düz 26 dosyalık liste, klasör yoksa ağaç gibi görünmüyordu. Tür özeti ve sağa yaslı değer sütunu, yapıyı bozmadan okunabilirliği artırır.

- **Test:** birim 4160; rapor tutarlılık, şema 597, akış 198, UI 0 bulgu.

## v2.664 — Dizin ağacı: ortam özeti, klasör sayısı ve aç/kapat ayrıntıları

**KULLANICI NE GÖRECEK:**
- Dizin ağacının kök satırı artık ortamın özetini taşır: **“24 dosya · 18 ses · 1.20 GB”**.
- Her klasörün yanında altındaki dosya sayısı yazar: **“SES/ (18 dosya)”**.
- **Bölüm ayarları → Ayrıntılar** altında dört çip: **Dosya boyutu · Dosya sayısı · Açıklama satırı · Ses süresi.** İstediğinizi açıp kapatırsınız.
- Varsayılan: dosya boyutu ve dosya sayısı **açık**; açıklama satırı ve ses süresi **kapalı**.
- Ağacın tamamı zaten **“Dizin ve dosya ağacı”** parçasından kapatılabilir.

**NEDEN BAŞKA ALAN EKLENMEDİ:** SHA-256, kanal, örnekleme hızı ve dosya tarihleri ağaca eklenmedi. Bunlar envanter tablosunda ve orada da aç/kapat var; ağaçta tekrarlanırsa yapı okunamaz hâle gelir. Ağacın işi **kaynak dizin yapısını** göstermektir.

- **Test:** birim 4151; rapor tutarlılık, şema 597, akış 198, UI 0 bulgu.

## v2.663 — Konuşmacı grafiği DOCX’te sayfaya sığar

**KULLANICI NE GÖRECEK:**
- DOCX çıktısında **“Konuşmacı–metin zaman grafiği” artık sayfa dışına taşmıyor.** Görsel, metin alanının genişliğine ve sayfanın kullanılabilir yüksekliğine göre orantılı küçültülür.
- Grafik **tek hücreli çerçeveli tablo** içinde durur: önceki ve sonraki alanla karışmaz, sınırı görünür.
- Başlıktan önce ve nottan sonra boşluk eklendi; tablo satırı sayfada bölünmez.
- **HTML önizleme ve UDF görünümü değişmedi** (orada sorun yoktu).

**KAYIP YOK:** Grafik içeriği, konuşmacılar, zaman ekseni ve üç çıktı metni aynıdır; yalnız DOCX yerleşimi düzelir.

- **Test:** birim 4136; rapor tutarlılık (yeni grafik sayfa sınırı senaryosu), şema 597, akış 198, UI 0 bulgu.

## v2.662 — Süre birimi ve kontrol edilmemiş bölümde rapor kilidi

**KULLANICI NE GÖRECEK:**
- Yöntem ve gerekçeli sonuçta toplam süre artık **birimli**: “16 dakika 27 saniye” (gerektiğinde “1 saat 5 dakika 3 saniye”).
- Kayıt bilgisi **“Süre: 00:16:27 (sa:dk:sn)”**, envanter başlığı **“SÜRE (sa:dk:sn)”**.
- “Kontrol edilmemiş bölümler ayrıca işaretlenmiştir” koşulsuz cümlesi kaldırıldı. Yöntem gerçeği yazar: tamamı dinlendiyse **“Bölümlerin tamamı dinlenerek kontrol edilmiştir.”**; eksik varsa **“X bölüm henüz dinlenmemiştir. Bu bölümler tamamlanmadan rapor teslim edilmez.”**
- **Kontrol edilmemiş bölüm varsa UDF/DOCX çıktısı ve rapor teslimi kapalıdır.** “Kontrol bekleyen”, “yeniden dinlenecek”, “makine taslağı” ve “seçimsiz belirsiz” bölümler engelleyicidir; rapor ancak bu bölümler dinlenip karara bağlandıktan sonra çıkar.

**KAYIP YOK:** Bölümler, metinler ve onaylar değişmez; yalnız süre gösterimi, yöntem dürüstlüğü ve teslim kapısı düzelir.

- **Test:** birim 4136; rapor tutarlılık, şema 597, akış 198, UI 0 bulgu.

## v2.661 — Üst üste konuşma ile zaman sınırı hatası ayrıldı

**KULLANICI NE GÖRECEK:** İki konuşmacı aynı anda konuştuğunda iki bölümün zaman aralıkları **bilerek** çakışır. Uygulama bunu artık sınır hatası saymıyor:
- **Farklı konuşmacıların çakışması:** “X bölümde iki farklı konuşmacı aynı zaman aralığında konuşmuştur. Duyulabildiği ölçüde her iki konuşmacının sözleri ayrı bölümlerde yazılmıştır; bu bölümlerin zaman aralıkları bilerek çakışır ve bu bir sınır hatası değildir.”
- **Aynı konuşmacının çakışması:** “sınırları yeniden kontrol edilmelidir.”
- **Aynı aralığın yinelenmesi:** “bölüm tekrarı olabilir.”
- Listede bilinçli çakışma **⇄** (mavi), gerçek zaman sorunu **⚠** (altın) ile gösterilir. “Zaman sorunları” filtresi ve sayacı yalnız gerçek sorunları sayar.
- **Hızlı onay**, bilinçli üst üste konuşmayı artık engellemez.
- Yöntem ve gerekçeli sonuç, bilinçli çakışmayı açıkça “hata değildir” diye yazar.

**KAYIP YOK:** Bölümler, metinler, onaylar ve süreler değişmez; yalnız sınıflandırma ve rapor dili düzelir.

- **Test:** birim 4134; rapor tutarlılık, şema 597, akış 198, UI 0 bulgu.

## v2.660 — Rapor metinleri veriden üretilir; bulgular ve hukuki dayanak netleşti

**KULLANICI NE GÖRECEK:** Rapor metinleri artık dosyadaki gerçek veriye göre yazılır ve olmayan bulguyu yazmaz:
- **İnceleme yöntemi** baştan sona iş akışıdır (görev/materyal teslimi → fizikî teslim ve sayım → dijital dosya sayımı → bütünlük → ön deşifre → bölümlendirme → konuşmacı/üst üste → kontrol → rapor → teslim/iade). İlk paragraf kayıt sayısı, bölüm sayısı, **toplam süre** ve **toplam boyut** taşır; video/resim varsa sınır yazılır.
- **Mükerrer kayıt paragrafı yalnız mükerrer varsa** ve sayıyla çıkar; yoksa hiç yazılmaz. Ayrıntı envanterdeki mükerrer tablosundadır.
- “Üst üste konuşma bir sorun olarak değil…” ifadesi kaldırıldı; yerine ne ölçüldüğü yazıldı.
- **SHA-256** sade dille açıklanır: dosyaya özgü dijital kontrol değeri; tek değişiklikte değişir; tek başına özgünlük kanıtı değildir.
- “Ön taslak” yerine **“ön deşifre metni”** kullanılır.
- **Sınırlılıklar** sadeleşti; **bölüm aralıklarının çakışması, bölüm tekrarı ve üst üste konuşma ayrı satırlardır** (aynı sayıda birleşmez).
- **Gerekçeli sonuç** tek akışta toparlar: ne incelendi, ne yapıldı, ne bulundu, hangi sınır var, neyin değerlendirilmediği (kimlik/montaj/hukuki nitelendirme).
- **Hukuki ve yöntemsel dayanaklar** dört parçaya ayrıldı (kapsam · genel çerçeve · teknik standartlar · görev/yorum sınırı); her parça aç/kapat ve düzenlenebilir.
- **Bulgular** ayarları: “İncelenmeyen dosyalar” adı ikiye ayrıldı → **Kapsam dışı dosyalar** (video/resim/diğer) ve **İncelenemeyen kayıtlar** (boş/okunamayan). Parça sırası artık üç çıktıya da yansır; “Kayıt bloğu” kutusu taşımada kaymaz.
- **Dosya teknik envanteri**: başlık **“Dizin ve dosya yapısı”**; dosya tablosuna **oluşturulma/değiştirilme tarihi** sütunları eklendi (varsayılan kapalı; açılabilir). Dosya tarihleri gözlemdir, kayıt zamanı değildir.

**KAYIP YOK:** Veri, ölçüm, deşifre, onay ve SHA-256 değişmez; kapatılan sütun/parça yalnız gösterimi kapatır.

- **Test:** birim 4125; rapor tutarlılık, şema 597, akış 198, UI denetimi 0 bulgu.

## v2.659 — Okuma metni ayarları yalnız bölümünde; başlık alanları blok

**KULLANICI NE GÖRECEK:** “Alanlar” sekmesindeki **Okuma metni görünümü** kaldırıldı. Okuma metni ayarları yalnızca **Okuma metni → Düzenle** ekranında:
- **Görünüm → Düzen:** Aynı satır (kompakt) / Alt alta.
- **Tablolar · Bölüm ayarları:** **Giriş**, **Okuma blokları**, **Konuşmacı kodu**, **Konuşmacı etiketi**, **Zaman aralığı** (varsayılan kapalı), **Bölüm sayısı**, **Durum** — her biri ayrı aç/kapat ve ↑↓ ile sıralanabilir (Bulgular’daki gibi).

“Alanlar” sekmesinde artık yalnız **Sütun başlıkları · genişlik · sıra**, **Teknik özellikler** ve **Künye beyanı** var.

- **Göç:** eski `readingTime` / kod / etiket bayrakları bir kez parçalara taşınır.
- **Üç çıktı:** aynı parça sırası ve görünürlüğü.
- **Test:** birim 4114.

## v2.658 — Rapor ayarları sadeleşti; sütunlar sıralanabilir

**KULLANICI NE GÖRECEK:** Anlamsız kalan **“Rapora giren içerik”** ara katmanı kaldırıldı. Seçenekler doğru yerlere taşındı:
- **Okuma metni** ayarları artık **Rapor → ⚙ → Alanlar** sekmesinde ve **Okuma metni → Düzenle** ekranında (iki yerde).
- **Gömülü metadata** anahtarı **Gömülü bilgiler → Düzenle** içinde.
- **Otomatik konuşmacı yöntem notu** anahtarı **Konuşmacılar → Düzenle** içinde.

Ayrıca **sütun sırası değiştirilebilir:** “Sütun başlıkları” panelinde her sütunun yanındaki **← →** ile sütun sola/sağa taşınır. Örneğin **zaman damgası** sütununu en öne alabilirsiniz. Sıra üç çıktıya (HTML/DOCX/UDF) uygulanır.

- **Veri:** silinmez; görünürlük, başlık, genişlik ve sıra ayrı ayrı yönetilir.
- **Test:** birim 4108 → **4114**.

## v2.657 — Okuma metni kompakt; zaman/kod/etiket seçilebilir

**KULLANICI NE GÖRECEK:** Okuma metninde konuşmacı başlığı ile metin artık **aynı satırda**: “S1 · Kiracı  Merhaba, …”. Böylece bölüm daha az yer kaplar ve daha okunaklı olur. Rapor → ⚙ → **Rapora giren içerik** bölümünde:
- **Okuma metni düzeni:** Aynı satır (kompakt) veya Alt alta (başlık + metin).
- **Konuşmacı kodu (S1)** ve **Konuşmacı etiketi** ayrı ayrı aç/kapat.
- **Zaman aralıkları** isteğe bağlı (mevcut kutu).

Üç çıktı (HTML/DOCX/UDF) aynı düzeni kullanır. Varsayılan **kompakt**tır.

- **Test:** birim 4100 → **4108**.

## v2.656 — Kişisel nitelik sütunları varsayılan kapalı; sade dil tanımları

**KULLANICI NE GÖRECEK:** Konuşmacı tablosundaki **CİNSİYET**, **YAŞ ARALIĞI** ve **ÖLÇÜLEN PERDE** sütunları artık **varsayılan kapalı**. Veri silinmez; istenirse “Rapor alanları”ndan açılır. Eski dosyalarda bu üç sütun bir kez kapatılır (sonradan açarsanız korunur). Böylece rapor metnindeki “kimlik veya kişisel nitelik tespiti değildir” ifadesiyle çelişki kalmaz.

**Sade dil tanımları:** Sınırlılıklar girişine “Sınırlılık nedir?” tanımı; metadata, SHA-256 (dijital parmak izi), okuma metni ve dosya envanteri girişlerine birer cümlelik “Kısaca:” açıklaması eklendi.

- **Varsayılan kapalı:** `speakers.gender`, `speakers.age`, `speakers.pitch`.
- **Göç:** `columnsSchema` yoksa bir kez kapatılır; `2` ise kullanıcı tercihi korunur.
- **Test:** birim 4086 → **4100**.

## v2.655 — Rapor metinlerinden uygulama dili temizlendi

**KULLANICI NE GÖRECEK:** Kâğıt çıktıyı okuyan kişi artık uygulamanın iç işleyişine dair ifade görmez. **Deşifre gösterim anahtarı** girişindeki “yalnız GÖZLEM sütunu açıkken görünür” ifadesi kaldırıldı; yerine “gözlem işaretleri ilgili bölümün yanında yazılır” dendi. İşaret açıklamalarındaki **“Gözlem işaretle → …”** ve **“GÖZLEM sütunu”** gibi uygulama yönergeleri rapor metninden çıkarıldı; arayüz ipuçları korunuyor (rapor için ayrı `reportHint`).

- **Rapor metni:** yalnız okurun gördüğü içerik; panel/sekme/düğme/sütun aç/kapat anlatılmaz.
- **Arayüz:** ipuçları eskisi gibi kalır; tek kaynak bozulmaz.
- **Test:** raporda “GÖZLEM sütunu / Gözlem işaretle / açıkken” yasak; birim 4082 → **4086**.

## v2.654 — Sade dil: teknik terimler sözlüğü + usul notu

**KULLANICI NE GÖRECEK:** **Deşifre gösterim anahtarı** bölümüne **“Teknik terimler (sade açıklama)”** tablosu eklendi: deşifre, zaman kodu, konuşmacı etiketi, üst üste konuşma, mükerrer kayıt, SHA-256, gömülü metadata, dBFS, RMS, kanal, örnekleme hızı, artefakt ve kalibre dB SPL — her biri bir iki cümleyle, herkesin anlayacağı dille. Ses seviyesi ve teknik ortam girişleri bu tabloya yönlendirir. Bulgular girişine mükerrer/üst üste konuşma açıklaması eklendi.

**Sınırlılıklara usul notu:** “Bu rapor … sade dille açıklar. Daha ayrıntılı teknik açıklama veya ek rapor talep edilebilir; itirazın hangi tespite ve gerekçeye yönelik olduğu açıkça belirtilmelidir.” Bu not bilirkişiyi ve tarafları korur; bölüm ayarlarından kapatılabilir.

- **Yer:** Deşifre gösterim anahtarı (4. tablo); sınırlılıklar → “Raporun kullanımı ve ek rapor”.
- **Üç çıktı:** HTML/DOCX/UDF aynı metni kullanır.
- **Test:** birim 4075 → **4082**.

## v2.653 — Yöntem uçtan uca, sade dille; sonuç süreci özetler

**KULLANICI NE GÖRECEK:** İnceleme yöntemi artık **yedi paragraflık, sade dilli, uçtan uca** bir metindir: kayıtların dinlenmesi, bölümlendirme, konuşmacı etiketleme, **üst üste konuşmanın ayrıştırılması** (sorun değil, kim ne zaman konuştu bulgusu), arka plan konuşmaları, **mükerrer kayıtların gruplanıp bir kez sayılması**, tekrar kontrol, okunabilirlik ve teslim. Gerekçeli sonuç taslağı da bu sürece açıkça atıf yapar.

- **Yöntem:** 7 paragraf; bölümlendirme, üst üste konuşma, mükerrer, kontrol/teslim başlıkları.
- **Sonuç:** “Bu tespitler; kayıtların dinlenmesi, deşifrenin sesle karşılaştırılması, bölümlendirme, konuşmacı etiketleme, üst üste konuşmaların ayrıştırılması ve mükerrer kayıtların ayıklanmasıyla ulaşılan bulgulara dayanmaktadır.”
- **Kimlik/cinsiyet:** Yöntemde kimlik veya kişisel nitelik tespiti yapılmadığı açıkça yazılır.
- **Test:** birim 4071 → **4075**.

## v2.652 — Yöntem dili: “otomatik çözümleme” terimi kaldırıldı

**KULLANICI NE GÖRECEK:** İnceleme yöntemi ve ilgili rapor metinlerinde **“otomatik çözümleme / otomatik çözümleme çıktısı”** yerine **“ön taslak”** ve **“çözümleme”** gibi nötr ifadeler kullanılır. **Mükerrer kayıtlar** yöntem bölümünde anılmaz; mükerrer bilgisi kendi tablosunda (dosya envanteri) kalır. Yöntem taslağı mükerrerleri zaten saymaz.

- **Dil:** “Otomatik çözümleme çıktısı yalnız taslak…” → “Ön taslak yalnızca yardımcı veri…”.
- **Hata/uyarı metinleri:** “Otomatik çözümleme yürütülemedi” → “Çözümleme yürütülemedi”.
- **Mükerrer:** yöntemde geçmez; envanter/mükerrer tablosunda kalır.
- **Test:** birim 4066 → **4071**.

## v2.651 — Künye sırası ve büyük harf başlıklar

**KULLANICI NE GÖRECEK:** Künye alanlarının **sırası artık bölüm ayarlarındaki ↑/↓ ile belirlenir** ve üç çıktıya aynen yansır. Varsayılan sıra önerilen düzene çekildi: **Mahkeme → Dosya no → Rapor no → Konu → Tarih → Taraflar/vekiller → Görevlendirme tarihi → Verilen süre → İnceleme tarihi → Rapor tarihi → Notlar**. Künye alan başlıkları **BÜYÜK HARF** yazılır.

- **Sıralama:** `report.partOrder.identity`; paneldeki sıra çıktıya yansır.
- **Büyük harf:** `MAHKEME`, `DOSYA NO`, `KONU`, `GÖREVLENDİRME TARİHİ`…
- **Kapak:** aynı sıralama desteği kapak satırlarına da uygulandı.
- **Test:** birim 4062 → **4066**.

## v2.650 — Sütun genişliği elle ayarlanabilir

**KULLANICI NE GÖRECEK:** Rapor → ⚙ → **Alanlar** → **Sütun başlıkları** panelinde her sütunun yanında **genişlik (%)** kutusu vardır. Boş bırakılan sütun otomatik genişler; 1–90 arası bir yüzde yazınca o sütun sabit pay alır. Her tablo için **Genişlikleri sıfırla** düğmesi vardır. Değişiklik üç çıktıya (HTML/DOCX/UDF) aynı oranla uygulanır; veri silinmez.

- **Zaman sütunu:** kullanıcı genişliği verirse içerik uyarlaması yerine bu değer geçerlidir.
- **Kayıt:** `report.columnWidths`; 1–100 dışı ve bilinmeyen anahtarlar atılır.
- **Test:** birim 4057 → **4062**.

## v2.649 — Yöntem üç alt parça; bölüm esnekliği

**KULLANICI NE GÖRECEK:** İnceleme yöntemi bölümü üç ayrı parçaya ayrıldı: **İnceleme yöntemi**, **Bilimsel dayanak**, **Teknik dayanak**. Her parça bölüm ayarlarından tek tek açılıp kapatılabilir ve sırası taşınabilir. Özel metniniz bu başlıkları kullanmıyorsa tüm paragraflar “İnceleme yöntemi” parçasında kalır.

- **Varsayılan:** üçü de açık (mevcut görünüm değişmez).
- **Üç çıktı:** HTML/yazdırma, DOCX ve UDF aynı parçaları kullanır.
- **Test:** birim 4052 → **4057**.

## v2.648 — İkinci kapak görünümü: künye tablosu

**KULLANICI NE GÖRECEK:** Kapak bölümünde **Kapak görünümü** seçilir: **Klasik (ortalanmış)** veya **Künye görünümü (tablo)**. Künye görünümü, kapak alanlarını künye gibi etiket/değer tablosu olarak basar; içerik aynıdır, yalnız görünüm değişir. Varsayılan klasik kalır.

- **Yer:** Rapor → Kapak → Düzenle → İçerik → Kapak görünümü.
- **Üç çıktı:** HTML/yazdırma, DOCX ve UDF aynı görünümü kullanır.
- **Test:** birim 4052 → **4052** (kapak görünümü testi eklendi).

## v2.647 — Deşifre sütun dengesi: zaman dar, ETİKET geniş

**KULLANICI NE GÖRECEK:** Deşifre tablosunda **ZAMAN** sütunu (eski adı “Zaman Aralığı”) içerik kadar dar kalır; **ETİKET** sütununa daha fazla yer verilir. Böylece konuşmacı etiketi sıkışmaz, zaman sütunu gereksiz yer kaplamaz.

- **Başlık:** `ZAMAN ARALIĞI → ZAMAN`.
- **Ağırlıklar:** `speakerCode 7→6`, `speakerLabel 9→12`, `text 42→39`; zaman içerik uyarlamalı.
- **Üç çıktı:** aynı ağırlık modeli (HTML/DOCX/UDF).
- **Test:** birim 4048; tasarım testi güncellendi.

## v2.646 — Üst/alt yazı köşeleri özelleştirilebilir

**KULLANICI NE GÖRECEK:** Rapor → ⚙ → **Biçim** panelinde **Sol üst**, **Sağ üst** ve **Sol alt** köşeler için ne yazılacağını seçebilirsiniz: **Otomatik (mevcut)**, **Kapalı**, **Serbest metin**, **Rapor başlığı**, **Mahkeme / kurum**, **Dosya no**, **Rapor no**, **Rapor tarihi**. Sağ alt köşe her zaman gerçek sayfa numarasıdır. Seçim ekran/yazdırma, Word ve UDF üst/alt bilgisine uygulanır.

- **Öneri:** Sağ üstte “Rapor no” yerine **Dosya no** göstermek için “Dosya no” seçin; kurum profilinde “Mahkeme / kurum” büyük harf gelir.
- **Serbest metin:** 200 karakter; yalnız “Serbest metin” seçilince basılır.
- **Kapalı:** köşe boş kalır (uydurma “—” yok).
- **Test:** birim 4039 → **4048**.

## v2.645 — Sabit önizleme çubuğu ve belge araçları menüsü

**KULLANICI NE GÖRECEK:** Rapor önizlemesinin üstündeki **Sürekli/Sayfalı · yakınlaştırma · sayfa gezinme** çubuğu artık sayfayla birlikte kaymaz; üstte sabit kalır. **Belge araçları** menüsü, kayan iskeletin içinde kırpılıp ekran dışına taşmıyor; açılınca görünür alana göre konumlanır, kaydırınca kapanır. İskelet sütunu geniş ekranda sabit kalır; telefonda “Bölümler” düğmesiyle açılır.

- **Önizleme çubuğu:** `position: sticky` (rapor sahnesi).
- **Belge araçları:** `position: fixed` + görünür alan hesabı; menü kırpılmaz.
- **İskelet:** >900 px sabit; telefonda tek sütun (mevcut davranış).
- **Test:** birim 4037 → **4039**.

## v2.645 — Sabit önizleme çubuğu ve belge araçları menüsü

**KULLANICI NE GÖRECEK:** Rapor önizlemesinin üstündeki **Sürekli/Sayfalı · yakınlaştırma · sayfa gezinme** çubuğu artık sayfayla birlikte kaymaz; üstte sabit kalır. **Belge araçları** menüsü, kayan iskeletin içinde kırpılıp ekran dışına taşmıyor; açılınca görünür alana göre konumlanır, kaydırınca kapanır. İskelet sütunu geniş ekranda sabit kalır; telefonda “Bölümler” düğmesiyle açılır.

- **Önizleme çubuğu:** `position: sticky` (rapor sahnesi).
- **Belge araçları:** `position: fixed` + görünür alan hesabı; menü kırpılmaz.
- **İskelet:** >900 px sabit; telefonda tek sütun (mevcut davranış).
- **Test:** birim 4037 → **4039**.

## v2.644 — Resmî yazışma dili ve paragraf düzeni

**KULLANICI NE GÖRECEK:** Varsayılan **İnceleme yöntemi** metni artık edilgen ve resmî yazışma diline uygundur (“dinledim/oluşturdum” yerine “dinlenmiştir/oluşturulmuştur”). Yöntem, sınırlılık, sonuç ve cevap paragrafları **iki yana yaslı** ve **ilk satırı girintili** basılır. Ekran/yazdırma, Word ve UDF aynı düzeni kullanır (UDF’te yaslama; girinti UDF şemasında yoksa uygulanmaz).

- **Dil:** birinci tekil şahıs varsayılan/taslaklardan kaldırıldı; eski varsayılan metinler yeni metne göç eder.
- **HTML/yazdırma:** `text-align: justify; text-indent: 1.25cm`; not satırları girintisiz.
- **DOCX:** `w:jc both` + `w:ind firstLine="709"` (1,25 cm).
- **UDF:** `Alignment="3"` (iki yana yaslı).
- **Test:** birim 4033 → **4037**.

## v2.643 — İmza yöntemi: ıslak / e-imza

**KULLANICI NE GÖRECEK:** İmza ve alt bilgi bölümünde **İmza yöntemi** seçilir: **Belirtilmedi / Islak imza / E-imza (elektronik)**. E-imza seçilirse imza bloğuna **“İMZA YÖNTEMİ: E-imza (elektronik) — e-imza ile imzalanmıştır”** satırı eklenir. Satır, bölüm ayarlarından ayrıca kapatılabilir; seçim yapılmazsa satır basılmaz. Üç çıktı (HTML/DOCX/UDF) aynı metni kullanır.

- **Yer:** Rapor → İmza ve alt bilgi → Düzenle → İçerik → İmza yöntemi.
- **Parça:** `İmza yöntemi` aç/kapat; sırası taşınabilir.
- **Uydurma yok:** seçim yoksa satır yok.
- **Test:** e-imza/ıslak/seçimsiz üç çıktıda doğrulanır.

## v2.643 — İmza yöntemi: ıslak / e-imza

**KULLANICI NE GÖRECEK:** İmza ve alt bilgi bölümünde **İmza yöntemi** seçilir: **Belirtilmedi / Islak imza / E-imza (elektronik)**. E-imza seçilirse imza bloğuna **“İMZA YÖNTEMİ: E-imza (elektronik) — e-imza ile imzalanmıştır”** satırı eklenir. Satır, bölüm ayarlarından ayrıca kapatılabilir; seçim yapılmazsa satır basılmaz. Üç çıktı (HTML/DOCX/UDF) aynı metni kullanır.

- **Yer:** Rapor → İmza ve alt bilgi → Düzenle → İçerik → İmza yöntemi.
- **Parça:** `İmza yöntemi` aç/kapat; sırası taşınabilir.
- **Uydurma yok:** seçim yoksa satır yok.
- **Test:** e-imza/ıslak/seçimsiz üç çıktıda doğrulanır.

## v2.642 — Kapak ve künyede tarih/süre; kurum adı büyük harf

**KULLANICI NE GÖRECEK:** Kapak ve künyeye **Görevlendirme tarihi**, **Verilen süre** ve (künyeye) **Rapor tarihi** eklendi. Her alan bölüm ayarlarından tek tek açılıp kapatılabilir; veri yoksa satır basılmaz. **Kurum/kuruluş** profilinde kurum adı artık **BÜYÜK HARF** yazılır; mahkeme adı girdiğiniz gibi kalır.

- **Kapak:** `GÖREVLENDİRME TARİHİ` ve `VERİLEN SÜRE` satırları; parça aç/kapat.
- **Künye:** `Görevlendirme tarihi`, `Verilen süre`, `Rapor tarihi`; parça aç/kapat.
- **Kurum:** `court` alanı `kurum` profilinde Türkçe büyük harfe çevrilir; “Mahkeme” etiketi rapordaki metindir, adı kullanıcı verisidir.
- **Test:** birim 4021 → **4033**; üç çıktı ve parça sayıları güncellendi.

## v2.641 — İmza alanları tek tek açılıp kapatılabilir

**KULLANICI NE GÖRECEK:** Rapor → **İmza ve alt bilgi** → **Düzenle** → **Tablolar · Bölüm ayarları** altında imza bloğunun her alanı ayrı onay kutusuyla açılıp kapatılabilir: **Bilirkişi adı, Unvan, Sicil no, Uzmanlık alanı, Tarafsızlık beyanı, İmza satırı**. Sırası ↑/↓ ile taşınır; başlığı ✎ ile değiştirilir. Üç çıktı (HTML/DOCX/UDF) aynı seçimi kullanır; veri silinmez.

- **Varsayılan:** hepsi açık (mevcut görünüm değişmez).
- **Uzmanlık alanı:** varsayılan metin rahatsız ediyorsa bu onay kutusuyla kapatılabilir; başlığı da değiştirilebilir.
- **Tümü kapalı:** imza satırları basılmaz; belge alt bilgisi (rapor tarihi) yerinde kalır.
- **Test:** üç çıktıda alan kapatma/açma ve tümü kapalı durumu.

## v2.640 — Zaman sütunu tam metin kadar; kısa başlıklar

**KULLANICI NE GÖRECEK:** Zaman sütununun sabit yüzdesi kaldırıldı; ekran önizlemesinde tarayıcı sütunu **tam metin genişliğine** daraltıyor. Deşifre tablosunun başlıkları kısaldı: **KOD**, **ETİKET**, **DURUM**. Böylece “ETİKET” sütunu daralmıyor ve başlıklar ortadan kırılmıyor. Başlıkları **Rapor ayarları → sütun başlıkları** panelinden yine değiştirebilirsiniz.

- **Zaman sütunu:** `<col>` genişliği verilmez; `nowrap` + auto yerleşim içeriğe daraltır. Dar ekranda (≤900 px) yüzdeye döner ve sarar; kırpma yok.
- **Kısa başlıklar:** `KONUŞMACI KODU → KOD`, `KONUŞMACI ETİKETİ → ETİKET`, `KONTROL DURUMU → DURUM`. `ZAMAN ARALIĞI`, `ÇÖZÜMLENEN KONUŞMA`, `GÖZLEM` aynı.
- **Üç çıktı:** HTML/DOCX/UDF aynı başlıkları ve aynı genişlik modelini kullanır; veri değişmez.
- **Test:** birim **4021**; üç çıktı ve sütun genişliği testleri güncellendi.

## v2.639 — Zaman sütunu tam metin kadar (v2.638 düzeltmesi)

**KULLANICI NE GÖRECEK:** v2.638'de zaman sütunu en kötü senaryoya (dar ekran + geniş yedek yazı tipi) göre fazla geniş bırakılmıştı; 1440 px'te bile metinden çok yer kaplıyordu. Artık genişlik, **seçili yazı tipine göre metnin gerçek boyundan** hesaplanır ve ekran önizlemesinde tarayıcı sütunu **içeriğe tam daraltır**. “00:00:00.000 – 00:00:06.000” tek satırda okunur; sütun metinden fazla yer kaplamaz. Kısa zaman biçiminde sütun daha da daralır. Aynı davranış ekran/yazdırma, Word ve UDF çıktısında geçerlidir.

- **Ölçüm (Chromium, demo dosyası):** 1440/1280/1024 px ve A4 yazdırmada zaman sütunu **196 px** (metin 175 px); tek satır. v2.638'de 244 px idi.
- **Dar ekran (≤900 px):** kırpma olmaması için sarma geri açılır.
- **Değişmez:** veri, rapor metni, sütun görünürlüğü ve diğer tabloların ağırlıkları aynı.
- **Test:** birim 4020 → **4021**.

## v2.638 — Zaman aralığı sütunu içeriğe göre genişler

**KULLANICI NE GÖRECEK:** Deşifre tablosundaki **Zaman Aralığı** sütunu ile konuşmacı tablolarındaki **İlk duyulma – Son duyulma** sütunu artık içindeki en uzun zaman aralığına göre genişler. “00:00:00.000 – 00:00:06.000” eskiden 92 px'lik sütunda **beş satıra** bölünüyordu; artık geniş ekranda **tek satırda** okunur. Aynı oran **üç çıktıya** (ekran/yazdırma, Word, UDF) uygulanır. Veri, rapor metni ve sütun görünürlüğü değişmez; çok dar ekranda sütun yine sarabilir.

- **Tek model:** `reportColumnWidthsFor` sütun ağırlığını satırdaki en uzun zaman metninden türetir; `REPORT_TIME_COLUMNS` hangi sütunların zaman olduğunu söyler. Diğer tabloların ağırlıkları ve `reportColumnWidths` (sabit model) aynı kalır.
- **Ölçüm (Chromium, demo dosyası):** 1440 px'te zaman sütunu 92 → 244 px, 5 satır → **1 satır**; 1280 px'te **1 satır**; 1024 px'te 2 satır (başlangıç/bitiş ayrı; rastgele kırılma yok). Yazdırma A4 ve DOCX/UDF aynı oranı taşır.
- **Test:** birim 4012 → **4020**.

## v2.637 — İsteğe bağlı kapsam paragrafı da 56.12 kodunu tekrarlamaz

**KULLANICI NE GÖRECEK:** Sınırlılıklar bölümünde “Kapsam paragrafları”nı açtığınızda ilk paragraf artık “Bu rapor, dosyaya teslim edilen dijital ortamdaki ses kayıtlarının metne dönüştürülmesine ilişkindir…” diye başlar; **“56.12 (Ses Kayıtlarının Metin Haline Dönüştürülmesi) uzmanlık alanı kapsamında” ifadesi burada tekrarlanmaz.** Video/resim/diğer dosya notları aynen kalır. Alan kodu ve adı künyede ve hukuki dayanakta **bir kez** yazar.

- **Kayıp yok:** kapsam cümlesi geçerli; kimlik ve hukuki dayanak yerinde.
- **Test:** isteğe bağlı kapsam paragrafları 56.12 kodu taşımaz; tam ad raporda **1 kez**.
- **Test:** birim 4010 → **4012**.

## v2.636 — Eski dosyada açık kalmış kapsam parçası bir kez kapatılır

**KULLANICI NE GÖRECEK:** “Anlaşılabilirlik ve teknik sınırlılıklar” bölümünün başında hâlâ “Bu rapor, 56.12 …” görüyorsanız nedeni dosyada bu parçanın **açık kayıtlı** olmasıydı. Yeni sürümde **parça şeması** işareti olmayan eski dosyalarda **Kapsam paragrafları bir kez kapatılır**; 56.12 tanımı bu bölümde tekrar etmez. Sonradan bilinçli olarak açarsanız tercihiniz korunur.

- **Göç:** `report.partsSchema` yoksa `limits.scopeNote=false`; işaret yazılır (2). Bir daha sıfırlanmaz.
- **Yeni dosyalar:** varsayılan kapalı (v2.634).
- **Test:** eski açık parça → kapalı; sonraki açma → korunur. Birim 4008 → **4010**.

## v2.635 — 56.12 tam adı raporda tek yerde

**KULLANICI NE GÖRECEK:** “56.12 (Ses Kayıtlarının Metin Haline Dönüştürülmesi) uzmanlık alanı kapsamında” ifadesi raporda **tek kez** geçer: künyedeki uzmanlık alanı alanı ve **hukuki ve yöntemsel dayanaklar** bölümündeki tek cümle. **Görevlendirme** bölümündeki görüntü/resim uyuşmazlığı notu artık alan kodunu **tekrarlamaz**; yalnız “bu rapor yalnız ses kayıtlarının metne dönüştürülmesine ilişkindir” der. Sınırlılıklar bölümündeki kapsam paragrafı zaten kapalı (v2.634).

- **Kalan yerler:** künye (kimlik alanı), hukuki dayanak (tek tanım), yöntem (56.11 sınırı), kapsam dışı yazıları (ayrı belge).
- **Test:** raporda tam ad **tam 1 kez** (HTML/DOCX/UDF); atama notu kod taşımaz.
- **Test:** birim 4004 → **4008**.

## v2.634 — Eski dosyalarda 56.12 kapsam paragrafı kapanır

**KULLANICI NE GÖRECEK:** “Anlaşılabilirlik ve teknik sınırlılıklar” bölümünün ilk paragrafı (“Bu rapor 56.12 … kapsamındadır”) **yeni ve eski dosyalarda artık varsayılan olarak görünmez**. Bu bilgi **Görevlendirme/Kapsam** ve **Hukuki ve yöntemsel dayanaklar** bölümlerinde zaten vardır; burada tekrar edilmez. İsteyen uzman bölüm ayarından **“Kapsam paragrafları”**nı açabilir.

- **Kayıt göçü:** eski dosyada `parts.limits.scope:true` kayıtlı olsa bile yeni `scopeNote` anahtarı **kapalı** başlar; eski kayıt sessizce açık kalmaz.
- **Tekrar analizi:** 56.12 ifadesi kalan yerlerde işlevlidir — görevlendirmede görüntü/resim uyuşmazlığı uyarısı, hukuki dayanakta alan tanımı, yöntemde 56.11 sınırı, kapsam dışı yazılarında mercie bildirim.
- **Tek kaynak:** kapsam paragrafı `scopeParagraphs`ten gelir; üç çıktı aynı metni kullanır.
- **Test:** birim 4002 → **4004**.

## v2.633 — Sınırlılıklar sade dilde; 56.12 tekrarı kaldırıldı

**KULLANICI NE GÖRECEK:** “Anlaşılabilirlik ve teknik sınırlılıklar” bölümü artık **yalnız işi zorlaştıran durumları** sade dille yazıyor: anlaşılamayan söz, iki okuma, otomatik taslak, ses bozulması (kırpılma varsa), konuşmasız bölüm, dosyaya gömülü bilgi, kapsam boşluğu, 0 bayt dosya, uzun/zaman sorunlu bölüm. **“Ses düzeyi ölçüldü” gibi nötr ölçüm satırları kaldırıldı**; ölçüm kendi bölümünde kalır. **56.12 kapsam paragrafı bu bölümde varsayılan kapalı** (atama/kapsam bölümünde zaten var) — tekrar yok. **Sonuç taslağındaki teknik ölçüm listesi** de kaldırıldı.

- **Sade dil:** “tepe kırpılma” yerine “ses çok yüksek olduğu için bozulma”; “sessizlik oranı” yerine “konuşma yok veya duyulamayacak kadar az”; “ses tutarlılığı” yerine “konuşmacının sesi diğerlerinden farklı”.
- **Ölçülmeyen yazılmaz:** kırpılma yoksa seviye satırı yok; ses tutarlılığı şüphesi yoksa satır yok.
- **Çelişki yok:** sınırlılık yoksa yalnız “kayda geçirilmiş bir sınırlılık yoktur” yazılır.
- **Üç çıktı:** HTML/DOCX/UDF aynı metni üretir.
- **Test:** birim 4001 → **4002**.

## v2.632 — GÖZLEM kapalı notu kaldırıldı

**KULLANICI NE GÖRECEK:** Kayıt bazında bulgularda **GÖZLEM sütunu kapatılınca** tablonun altına yazılan “GÖZLEM sütunu bu raporda kapalıdır…” açıklaması **kaldırıldı**. Sütun kapalıysa yalnız sütun basılmaz; ek açıklama çıkmaz. Üç çıktı (HTML/DOCX/UDF) aynı davranır.

- **Metin:** `obsColumnHiddenNote` ve `hiddenObsNote` kaldırıldı (ölü kod bırakılmadı).
- **Üç çıktı:** HTML/DOCX/UDF notu basmıyor; tutarlılık testi artık notun **YOKLUĞUNU** doğrular.
- **Test:** `rapor-tutarlilik` senaryo 114 güncellendi.

## v2.631 — Mükerrerler doğrulama ve kontrolden tamamen çıktı

**KULLANICI NE GÖRECEK:** Mükerrer kayıtlar artık **hiçbir kontrol sayımına** girmez: Doğrulama özeti, teslim kontrol listesi ve rapor hazırlığı yalnız **birincil kaydı** sayar. Kontrol panelindeki bir maddeye tıklayınca İnceleme **mükerrer kaydı değil birincil kaydı** açar. Mükerrer bir kaydı açarsanız üstte açık uyarı görürsünüz: **“Mükerrer · inceleme dışı; bu kaydın bölümleri rapora girmez”** + **Birincil kayda git**.

- **Doğrulama özeti / iş yükü:** mükerrer bölümleri sayılmaz.
- **Teslim kontrol listesi (EK-5):** “bölümlenmemiş kayıt” ve “konuşmacı atanmamış” maddeleri mükerreri saymaz.
- **Konuşmacı kodu çakışması:** yalnız birincil kayıtlarda aranır (kopyanın kodları sahte çakışma üretmez).
- **Rota:** kontrol maddesinden İnceleme’ye geçiş birincil kayda yönlenir.
- **Rapor:** mükerrer bölümleri gövdeye girmez (v2.629’dan beri).
- **Test:** birim 3995 → **4001**.

## v2.630 — Mükerrer kayıtlar inceleme dışı; elle birleştirme

**KULLANICI NE GÖRECEK:** Aynı SHA-256 taşıyan ikinci kayıt artık **“Kontrol bekliyor” sayılmaz**: hazırlık ve rapor durumu yalnız **birincil kaydı** esas alır; tamamlanmış dosya yeniden **%100** görünür. Mükerrer kayıtlar listede **varsayılan gizlidir**; “Mükerrerleri göster” ile açılır ve rozetleri **“Mükerrer · inceleme dışı”** olur. **“Mükerrerleri birleştir”** düğmesi **yalnız elle** çalışır: boş kopyayı birincile katar (adı korunur), birincil boşsa bölümleri taşır, **iki tarafta da bölüm varsa kaydı SİLMEZ**. Hiçbir dosya silinmez; işlem geri alınabilir ve delil günlüğüne yazılır.

- **Regresyon:** v2.629’da mükerrer kayıtlar görünür olunca yarım bölümleri hazırlık sayımına giriyordu; düzeltildi.
- **Liste:** varsayılan gizli + “Mükerrerleri göster”; etiket “N kayıt · M mükerrer”.
- **Temizlik planı:** boş → kaldır, birincil boş → taşı, iki tarafta bölüm → koru.
- **Güvenlik:** onay + geri alma anlık görüntüsü + delil günlüğü; otomatik silme yok.
- **Test:** birim 3981 → **3995**, akış 193 → **198**.

## v2.629 — Mükerrer kayıt bütünlüğü ve GRUP tablosu

**KULLANICI NE GÖRECEK:** Mükerrer tablosu artık **GRUP** sütunlu: aynı içerikli dosyalar tek grupta (**G1, G2…**), her dosyanın **kendi adı ve SHA-256 değeriyle** listelenir; birincil satır **“Birincil kayıt”** olarak işaretlenir. Tablonun üstünde **“N mükerrer grup · N mükerrer dosya · N farklı içerik · N dosyada SHA-256 yok”** özeti yazar. **Hiçbir kayıt otomatik silinmez/birleştirilmez**; mükerrer kayıtlar listede “Mükerrer” rozetiyle görünür. Birincil kayıt silinirse bağlı mükerrerler **bağımsız** hâle gelir (yetim kalmaz). SHA-256 sütunu mükerrer tablosunda **kilitlidir** (kapatılamaz).

- **Hash tek biçim:** SHA-256 trim + küçük harf; büyük harfli manifest hash’leri de doğrulanır ve mükerrer sayılır.
- **Birincil seçimi:** kopya kaydı listede önce gelse bile yeni dosya kopyaya değil **birincile** bağlanır (zincir oluşmaz).
- **DAYANAK doğru:** “Delil paketinde…” / “Aynı SHA-256 ile yeniden eklendi…” kaynağa göre yazılır.
- **Otomatik birleştirme kaldırıldı:** render sırasında veri değiştiren eski davranış kaldırıldı; delil günlüğü ve edinim izi korunur.
- **Sayılar:** rapor durumu “N kayıt · M mükerrer”; gövdede mükerrer bölümleri tekrarlanmaz.
- **Test:** birim 3972 → **3981**, akış 188 → **193**.

## v2.628 — Sabit iskelet kendi içinde kayar

**KULLANICI NE GÖRECEK:** Rapor iskeleti sabit kalır ama artık **kendi içinde kaydırılır**: 28 bölümün tamamı erişilir. Önceki durumda iskelet 2251 px boyunda sabitleniyor, ekranın altında kalan bölümler **hiç görünmüyordu**.

- **Kök neden:** `#view-report .report-skeleton { max-height: none; overflow: visible }` kuralı, `position: sticky` ile birlikte taşan içeriği erişilemez yapıyordu.
- **Çözüm:** görünür alan yüksekliği (`calc(100vh - 72px)`) + `overflow-y:auto`; ince ve kalıcı kaydırma oluğu.
- **Ölçüm (1440×900):** iskelet 828 px, içerik 2261 px; son bölüm kaydırınca görünür (1975 → 540).
- **Test:** akış 183 → **188**.

## v2.627 — Üst yazı önizlemesi sahaya yayılır

**KULLANICI NE GÖRECEK:** Üst yazı önizlemesi artık **920 px’lik dar bir kutuda değil**, rapor gibi **sahanın tamamında** görünür. %100’de A4 kâğıdı ortada; yakınlaştırınca kâğıt sahaya doğru büyür ve sahaya sığmazsa yatay kaydırılır. Rapor ve üst yazı aynı davranışta.

- **Kök neden:** `.letter-window` üzerindeki `max-width: 920px`, yakınlaştırmayı kendi kutusuna hapsediyordu; rapor penceresi sahaya yayıldığı için farklı görünüyordu.
- **Çözüm:** üst yazı penceresi `max-width: 100%` (sahaya yayılır); kâğıt yine en çok 900 px (A4 oranı).
- **Test:** akış 181 → **183** (pencere sahaya yayılır; %200’de yatay kaydırma).

## v2.626 — Gerçek yakınlaştırma: kâğıt büyür, yatay kaydırılır

**KULLANICI NE GÖRECEK:** Rapor ve üst yazı önizlemesinde **− / % / + / Sıfırla** artık kâğıdı **gerçekten büyütür**: satır sonları ve sayfa düzeni **değişmez**; kâğıt %100’de ekrana sığar, %125 ve üstünde pencereyi aşar ve **yatay kaydırılır** (PDF okuyucu gibi). %75’te küçülür. **“Sayfaya sığdır / Sığdır” anahtarı kaldırıldı**; etkisizdi ve yakınlaştırmayla karışıyordu. Çubukta %100 üstünde **“← yatay kaydırın →”** ipucu görünür. Üst yazıda zoom ortaktır; dar ekranda 680 px tabanı korunur.

- **Önceki davranış (v2.624–v2.625):** zoom genişliğe sığdırıp metni yeniden sarıyordu; tek sayfalık üst yazıda “sayfaya sığdır” gibi görünüyordu.
- **Sayfa matematiği:** yerel sayfa yüksekliği `rect.width / zoom` ile hesaplanır (iki belgede aynı); sayfa sayısı zoom’la değişmez.
- **Kaydırma:** rapor ve üst yazı pencereleri yatayda kaydırır (`overflow-x:auto`); kırpma yok.
- **Yazdırma:** zoom ve ekran genişliği yazdırmaya geçmez.
- **Test:** birim 3970 → **3972**, akış 176 → **181**.

## v2.625 — Üst yazıda da yakınlaştırma, çubuk etkin belgeye bağlı

**KULLANICI NE GÖRECEK:** Rapor ekranındaki **− / % / + / Sıfırla** artık **üst yazı** önizlemesinde de çalışır. Tercih iki belgede **ortaktır**: raporda %125 yapıp üst yazıya geçince üst yazı da %125 görünür. Üst yazıda **rapora özgü** kontroller (Sürekli/Sayfalı, Sığdır, sayfa gezinme) gizlenir; çubukta **üst yazının** yaklaşık sayfa sayısı yazar. Dar ekranda üst yazı **680 px tabanını** korur ve kendi kabında yatay kaydırılır; zoom metni büyütür, kâğıdı daraltmaz.

- **Belgeler ayrı, motor tek:** rapor ve üst yazı kendi biçimini/`@page`'ini korur; önizleme geometrisi (zoom, taban genişlik, sayfa yüksekliği) tek yerden yönetilir.
- **Sayfa matematiği:** üst yazıda `--letter-page-h` ve sayfa sayısı **yerel** birime çevrildi (`scrollHeight` yerel, `rect` görsel; görsel genişlik zoom'a bölünür).
- **Yazdırma:** iki kâğıtta da zoom ve ekran genişliği sıfırlanır; yazdırmadan sonra etkin belgenin geometrisi geri kurulur.
- **Test:** birim 3961 → **3970**, akış 155 → **176**.

## v2.624 — Rapor önizlemesinde yakınlaştırma

**KULLANICI NE GÖRECEK:** Rapor ekranındaki önizleme çubuğuna **− / % / + / Sıfırla** yakınlaştırma eklendi. Kâğıt **%75–%200** arasında adım adım büyür; yazı büyür, satırlar yeniden sarılır ve sayfa sayısı buna göre güncellenir. Kâğıt görünür genişliğe sığmaya devam eder; yatay kaydırma gerekmez. Yakınlaştırma yalnız **EKRAN** görünümüdür: rapor metni, HTML/DOCX/UDF çıktıları ve yazdırma değişmez. Tercih aygıtta saklanır. Klavye: **+ / − / 0** (giriş alanı dışında).

- **Ekran ≠ çıktı:** yakınlaştırma `--report-zoom` değişkeniyle yalnız önizlemeye uygulanır; `@media print` sıfırlar.
- **Sayfa matematiği:** `zoom` görsel ölçüyü büyütür, `scrollHeight` yerel kalır; sayfa yüksekliği yerel birimde hesaplanır, kaydırma zoom'a bölünür.
- **Sığdırma:** “Sığdır” açıkken kâğıdın yerel genişliği zoom'a bölünür; görsel genişlik sabit kalır.
- **Kırpma yok:** sayfa penceresi yatayda kaydırılabilir; dikeyde sayfalı görünüm korunur.
- **Yazdırma:** yazdırmadan önce sayfa kaydırması ve zoom sıfırlanır; sonra geri kurulur.
- **Test:** birim 3939 → **3961**, akış 129 → **155**.

## v2.623 — Belge yapısı tek bakışta

**KULLANICI NE GÖRECEK:** Rapor araç çubuğuna **Belge yapısı** düğmesi eklendi. **Üst yazı → EK-1 Rapor → EK-2…** zinciri tek pencerede görünür. Her bölüm ekinin içindeki bölümler listelenir; **Rapora al** ile bölüm ekinden çıkarılıp rapora alınır, ek boşalırsa kendiliğinden kalkar. EK-1 satırında açık/kapalı/arşiv/EK sayaçları yazar.

- **Model:** `reportStructureModel` tek kaynak; sayaçlar ve ek listesi aynı yerden.
- **Rapora al:** bölüm ekinden çıkar, rapora döner; ek boşalırsa kalkar.
- **Git:** “Üst yazıya git” / “Rapora git” belge sekmesini açar.
- **Test:** birim 3939/597; akış 129/129; denetimler 0.

## v2.622 — Kontrol modu kilitler, belge araçları tek menüde

**KULLANICI NE GÖRECEK:** “Kontrol paneli” açıkken rapor yapısı artık kilitlidir: bölüm aç/kapat, sıra, arşiv ve düzenleme yapılamaz; yanlışlıkla değişiklik önlenir. Düzenlemek için “Düzenle”ye geçin. “Taslakları hazırla”, “Sade envanter” ve “Bağımsız inceleme nüshası” görünürlük anahtarlarının yanından “Belge araçları” menüsüne taşındı.

- **Kontrol modu:** yapı eylemleri yakalama aşamasında durdurulur; gezinme/arama/çıktı serbest.
- **Belge araçları:** üç içerik aracı tek menüde; seçimde kapanır.
- **Not:** kontrol modunda yapı değiştirilmeye çalışılırsa görünür uyarı.
- **Test:** birim 3932/597; akış 126/126; denetimler 0.

## v2.621 — Bölüm düzenleyici üç bölüm

**KULLANICI NE GÖRECEK:** Bölüm düzenle çekmecesi artık üç bölümdür: **Durum**, **İçerik**, **Tablolar**. Durum satırı “Bu bölüm neden görünmüyor?” sorusunu tek cümlede yanıtlar; “Rapora al”, “Bölümü aç”, “Tüm parçaları aç” tek tıkla çalışır. İçerik serbest metin/taslak/kayıtlı metinleri, Tablolar parçalar ve sütunları taşır.

- **Durum:** arşiv/EK/kapalı/parçalar/veri yok; aynı `reportSectionStatus` kaynağı.
- **İçerik:** serbest metin, taslak, varsayılana dön, kayıtlı metinler.
- **Tablolar:** parçalar + sütun çipleri; sütun aç/kapat yalnız burada.
- **Test:** birim 3929/597; akış 119/119; denetimler 0.

## v2.620 — Rapor önizlemesi ekrana sığar

**KULLANICI NE GÖRECEK:** Rapor kâğıdı artık görünür genişliğe sığar; dar ekranda yatay kaydırma gerekmez. Kâğıdın üstünde **Sürekli / Sayfalı**, **Sığdır** ve **sayfa gezinmesi** olan bir önizleme çubuğu vardır. “Sayfalı” seçilince ‹ › ile sayfa gezinir. Sayfa sayısı yaklaşıktır; kesin A4 düzeni PDF/UDF’tedir.

- **Sığdır:** genişliğe göre; 320–900 px arası. Kapatınca gerçek genişlik ve yatay kaydırma.
- **Görünür gezinme:** ‹ Sayfa N/M › kâğıdın üstünde; sağ çekmecedeki kontrolle aynı durum.
- **Mobil:** 680 px min-width kaldırıldı; kâğıt 360 px'te sahaya sığar.
- **Etiket:** “≈N sayfa” (ekran sayfası); kesin A4 PDF/UDF'te.
- **Test:** birim 3924/597; akış 116/116; denetimler 0.

## v2.619 — Tek çıktı menüsü

**KULLANICI NE GÖRECEK:** Rapor ekranında artık **tek birincil düğme** var: “UDF indir (.udf)” (açık bölümler). Diğer tüm çıktılar **“Çıktı ▾”** menüsünde toplandı ve menü **kapalı** başlar. Menüde her grup kapsamını yazar: Rapor · açık bölümler, Tam rapor · kapalı/arşiv dahil, Üst yazı + tam rapor, Belge seti ve görünüm. PDF/Yazdır da menüdedir.

- **Sadeleşme:** Masaüstünde 8 düğme satıra yayılıyordu; artık 1 birincil + 1 menü.
- **Kapsam:** “Tam rapor” ve “Üst yazı + rapor” kapalı/arşiv bölümleri de içerir; onay ister.
- **Kapanma:** Menü seçimde, dışarı tıklamada ve Esc’te kapanır.
- **Test:** birim 3918/597; akış 106/106; denetimler 0.

## v2.618 — Rapor bölümlerinde tek durum

**KULLANICI NE GÖRECEK:** Rapor iskeletinde her bölümün tek durumu görünür: **açık, kapalı, arşivde, EK-2’de, parçalar kapalı, veri yok**. “EK-2’de · Rapora al” ve “Parçalar kapalı · Aç” rozetleri tek tıkla çözer. “Tümünü kapat” artık **imzayı açık bırakır**; “Tümünü aç” **gömülü metadata tercihini değiştirmez**. “Tam rapor” ve “Üst yazı + rapor” kapalı/arşiv bölümleri de içereceğini **önceden onaylatır**. Sade rapor sayısı dinamiktir.

- **Tek durum:** `reportSectionStatus` dört kapıyı (arşiv, EK, kapalı, parçalar/veri) tek rozete indirir.
- **EK sahipliği:** Üst yazı ekine taşınan bölüm artık “EK-2’de” rozetiyle görünür; tek tıkla rapora alınır.
- **Parçalar:** Tüm parçaları kapalı bölüm “Parçalar kapalı · Aç” rozetiyle görünür.
- **Güvenlik:** Tümünü kapat imzayı korur; Tümünü aç gömülü metadata’yı sessizce açmaz; tam rapor kapsamı onay ister.
- **Sade rapor:** Etiket `SADE_REPORT_SECTION_KEYS.length` ile dinamik.
- **Test:** birim 3918/597; akış 101/101; denetimler 0.

## v2.617 — Konuşmacı atamalarını temizle

**KULLANICI NE GÖRECEK:** Konuşmacılar panelinde **Tüm atamaları temizle** düğmesi var. Bölümlerde kalan eski konuşmacı adı, kimliği ve “otomatik” bayrağını birlikte kaldırır. Konuşmacı kartları, ses, metin ve ses ölçümü korunur. Böylece bölme sırasında eski konuşmacı yeni parçalara taşınmaz.

- **Neden:** Konuşmacı kartı silinse bile bazı bölümlerde eski `speaker`/`speakerId`/`speakerAuto` kalabiliyordu; bölme `{...s}` ile bu değeri kopyalıyordu.
- **Temizlik:** `clearSpeakerAssignments` üç alanı birlikte temizler; `removeSpeaker` ve bölme de otomatik bayrağı temizler.
- **Yeniden ayırma:** “Konuşmacıları önceden belirle (otomatik)” yalnız boş bölümlere anonim S1/S2 atar. “Yeniden ölç” atama yapmaz. Grup A/B ölçüm kümeleridir; “Ata” ile atanır.
- **Test:** birim 3907/597; akış 95/95; denetimler 0.

## v2.616 — Detay odağında etiket ve gözlem menüleri

**KULLANICI NE GÖRECEK:** Detay odak modunda (⤢) **Etiket ekle** ve **Gözlem işaretle** menüleri artık **tıklanabilir**. Menü açılınca üstteki uyarı şeritleri geri plana alınır; görünmez perde menüyle aynı katmana taşınır. Etiket ekleme, gözlem işaretleme ve menüyü kapatma odak modunda da çalışır.

- **Neden:** Odak modunda `#view-audio` `position:fixed; z-index:30` ile kendi yığın bağlamını kuruyordu. Body düzeyindeki backdrop (1190) ve uyarı şeritleri (90) bu bağlamın üstünde kalıp menüyü örtüyordu; `elementFromPoint` menü yerine perdeyi/şeridi döndürüyordu.
- **Düzeltme:** Backdrop `#view-audio` içine alındı; menü açıkken `body.sd-menu-open` ile `.storage-banner` geri plana alınıyor.
- **Test:** birim 3900/597; akış **95/95** (gerçek Chromium: odak modunda etiket ve gözlem menüleri tıklanabilir, ikisi de kapanır); denetimler 0.

## v2.615 — Bölüm sonunda hassas duruş + ince sınır ayarı

**KULLANICI NE GÖRECEK:** Bölümü dinlerken ses artık **bitiş noktasını geçmiyor**; oynatıcı tam sınırda duruyor. Dalganın altında **“Hassas sınır”** satırı var: adımı **0,01 / 0,05 / 0,1 sn** seçip **Başlangıç** ve **Bitiş**i tek tek kaydırabilirsiniz. Dinlerken sınırı değiştirirseniz durma noktası **anında** yeni sınıra uyar. A–B döngüsü de aynı hassas denetimi kullanır.

- **Neden:** `timeupdate` tarayıcıda ~4–10 Hz çalışıyordu; bölüm sonu 100–250 ms geçilebiliyordu. Durdurma artık `requestAnimationFrame` ile ~60 Hz denetleniyor ve konum tam sınıra çekiliyor.
- **Hassas sınır:** `0,01`, `0,05`, `0,1 sn` adım; `−`/`+` düğmeleri; karşı sınır sürüklenmez, en az 0,1 sn aralık korunur.
- **Canlı sınır:** Dalga/spektrogramda sınır sürüklenirken veya zaman alanı değiştirilirken çalan bölümün durma hedefi güncellenir.
- **Test:** birim 3898/597; akış **90/90** (gerçek Chromium: 1,00 sn'de durdu, 1,05 sn'yi aşmadı; hassas −/+ 0,01 sn uyguladı); denetimler 0.

## v2.614 — Telefon zili ayrı işaret

**KULLANICI NE GÖRECEK:** Telefon zili/çalma sesi artık **telefon görüşmesinden ayrı** bir gözlem işaretidir. “Gözlem işaretle” panelinde **zil sesi**, metin etiketlerinde **[telefon zili]** bulunur. Zil çalarken insanlar da konuşuyorsa ayrıca **üst üste** işareti konur. Etiket ve gözlem menülerinin başında **hangi katmanın ne yaptığını** söyleyen kısa açıklama görünür. Rapor **GÖZLEM sütunu kapalıysa** ve işaretli gözlem varsa bunu **not** olarak söyler; metinde kalması gereken olay için `[etiket]` kullanılır.

- **Yeni gözlem:** `phoneRing` — “telefon zili / çalma sesi”. Telefon görüşmesi (`phone`) ayrı kalır; zil sesi “müzik/ses efekti” sayılmaz.
- **Yeni metin etiketi:** `[telefon zili]` (Ortam/teknik). Etiket menüsü **31**, gözlem paneli **13** işaret.
- **Açıklamalar:** `phone`, `music`, `[telefon]`, `[karşı taraf]` ipuçları hangi durumda hangisinin seçileceğini yazar.
- **Menü başlıkları:** “Metin işareti deşifre metnine yazılır” / “Gözlem işareti GÖZLEM sütununa yazılır; sütun kapalıysa görünmez”.
- **Rapor:** GÖZLEM sütunu kapalı + işaretli gözlem varsa üç çıktıda (HTML/DOCX/UDF) aynı `obsColumnHiddenNote` satırı basılır. Gösterim anahtarı girişi metin/gözlem ayrımını söyler.
- **Test:** birim 3887/597; rapor tutarlılık 114 senaryo; şema 597; tasarım tutarlı.

## v2.613 — Kaydırınca her yer anında senkron

**KULLANICI NE GÖRECEK:** Dalga formu, bölüm dalgası/spektrogramı veya konuşmacı zaman çizelgesinde tıklayıp sürüklediğinizde **sol liste, sağ detay, konuşmacı zaman çizelgesi ve süre aynı anda** güncellenir. Aktif bölüm otomatik seçilir ve listeye kaydırılır. **S1/S2 etiketine tıklayınca** o konuşmacının ilk bölümüne gider.

- **Bölüm sınırı sürüklerken** liste satırı ve konuşmacı şeridi canlı tazelenir.
- **Takip modu açık olmasa da** çalışır; yalnız görünüm değişir, veri değişmez.
- **Test:** birim 3881/597; akış 84/84; denetimler 0; gerçek Chromium: şerit tıklaması listede aktif bölümü değiştirdi, S2 etiketi ilk bölüme götürdü, aria güncellendi.

## v2.612 — Konuşmacı zaman çizelgesinde tıkla/sürükle

**KULLANICI NE GÖRECEK:** İnceleme'de konuşmacı zaman çizelgesine **tıklayınca** kayıt o konuma gider ve çalar; **fareyle sağa/sola sürükleyince** konum ilerler/geri gelir. Dokunmatikte de çalışır. Odaktayken **←/→ 5 sn**, **Home/End** başa/sona.

- **Sürükleme:** çalma duraklar; bırakınca önceki duruma döner. Tek tık oynatır.
- **Erişilebilirlik:** `role=slider`, `aria-valuenow` güncellenir; imleç ew-resize; odak halkası.
- **Test:** birim 3881/597; akış **84/84** (zaman çizelgesi tıklaması dâhil); denetimler 0; gerçek Chromium tık/sürükle/klavye.

## v2.611 — Detay odağı

**KULLANICI NE GÖRECEK:** Deşifre detay panelinin başlığında **⤢** düğmesi var. Basınca panel **tam ekran** olur: sol kayıt listesi, sekmeler, sayfa başlığı, üst şerit ve durum çubuğu gizlenir; **dinleme şeridi (dalga + konuşmacı zaman çizelgesi) ve metin** kalır. Aktif bölüm, kaydırma ve oynatma korunur. Çıkış: aynı düğme (**⤡**) veya **Esc**.

- **Neden:** Detay paneli soldaki liste + sekmeler + üst şerit yüzünden daralıyordu; mevcut “Odak” yalnız menüyü gizliyor, yükseklik vermiyordu.
- **Mobil/masaüstü:** aynı davranış; `aria-pressed` ve çıkışta odak geri dönüşü.
- **Test:** birim 3881/597; akış **83/83** (detay odağı adımları dâhil); `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.610 — Bölümler sayfası: kompakt kutular ve sayfa kaydırma

**KULLANICI NE GÖRECEK:** Bölümler sayfasında onay kutuları artık **16 px görünür** (dokunma hedefi 24 px kalır); bölüm, parça ve sütun listeleri daha az yer kaplar. Bölüm listesinin iç kaydırması kaldırıldı; **tekerlek/parmak hareketi tüm sayfayı kaydırır**.

- **Neden:** Genel `input[type=checkbox]{24px}` kuralı bölüm listesindeki kutuları eziyordu; iskelet paneli kendi içinde kaydığı için sayfa kaydırılamıyordu.
- **Çözüm:** 24 px hedef + 4 px saydam çerçeve + 16 px görünen kutu; `#view-report .report-skeleton` iç kaydırması kaldırıldı.
- **Test:** birim 3881/597; akış 78/78; denetimler 0; gerçek Chromium: sayfa kaydırma + 24 px hedef/16 px görünüm.

## v2.609 — Bulgular ayarları hiyerarşik

**KULLANICI NE GÖRECEK:** Bulgular bölüm ayarları artık **hiyerarşik**: bölüm düzeyi (Giriş, Kayıt blokları, İncelenmeyen dosyalar) ve bunun altında **“Kayıt bloğu — her kayıt için tekrar eder”** grubu (Kayıt bilgisi, Konuşmacı tablosu + sütunları, Grafik, Uyarılar, Deşifre tablosu + sütunları). Grup başlığı ve girinti ile diğer bölümlerin “başlık → açıklama → tablo → sütunlar → not” düzenine uyar. Satırlar kompakt; ipuçları fareyle görünür.

- **Sütunlar:** tablo parçalarının altında çip olarak; aç/kapat üç çıktıda geçerli.
- **Test:** birim 3881/597; rapor Senaryo 113; akış 78/78; denetimler 0.

## v2.608 — Bulgular blok alt parçaları ve kompakt ayarlar

**KULLANICI NE GÖRECEK:** Bulgular bölümü artık **blok alt parçalarıyla** özelleştirilir: **Giriş · Kayıt blokları · Kayıt bilgisi · Konuşmacı tablosu · Konuşmacı–metin zaman grafiği · Uyarılar · Deşifre tablosu · İncelenmeyen dosyalar**. Her biri ayrı açılıp kapatılır; kapalı parça üç çıktıda da görünmez. Bölüm ayarlarındaki aç/kapa satırları küçültüldü: **14 px onay kutusu**, **20 px taşıma/düzenleme düğmeleri**; başlık alanı **✎** ile açılır. Böylece liste daha az yer kaplar.

- **Bulgular** blok yapısına uygun: alt parçalar her kayıt bloğunda geçerlidir.
- **Test:** birim 3876/597; rapor Senaryo 113 (deşifre/konuşmacı/kayıt bilgisi ayrı); akış 78/78; denetimler 0.

## v2.607 — Grafikte atanmamış konuşmacılar

**KULLANICI NE GÖRECEK:** Grafik artık **konuşmacısı belirtilmemiş bölümleri de** gösterir: ayrı satır **“Konuşmacı belirtilmedi”**. Konuşmacı listesinde olmayan bir etiket (ör. **“Tanık”**) varsa **aynen** kendi satırında görünür. Tablolarla aynı ilke: veri neyse o. Renk sırası satır sırasına göre devam eder.

- **Satır sırası:** önce tanımlı konuşmacılar, sonra bölümlerde geçen eşleşmeyen/boş etiketler.
- **Test:** birim 3876/597; rapor Senaryo 111–112; akış 78/78; denetimler 0.

## v2.606 — Etiket aynen görünür

**KULLANICI NE GÖRECEK:** Grafik satırındaki ad, etikete yazdığınız gibi görünür (“S1 Kiracı”, “S2 Ev sahibi”); otomatik büyük harfe çevrilmez. Küçük harf ve Türkçe karakterler (ç ğ ı i ö ş ü) görselde doğru çizilir. Diğer görünüm ve aç/kapat davranışı değişmez.

- **Neden:** v2.605'te adlar `toLocaleUpperCase('tr-TR')` ile büyütülüyordu; kullanıcı etiketi olduğu gibi görmek istedi.
- **Düzeltme:** Etiket aynen kullanılır; 5x9 bitmap yazı tipine küçük harf ve Türkçe küçük harfler eklendi.
- **Test:** birim 3873/597; rapor Senaryo 111–112; akış 78/78; denetimler 0.

## v2.605 — Grafikte satır etiketleri

**KULLANICI NE GÖRECEK:** Grafik satırlarının solunda **“S1 KİRACI”, “S2 EV SAHİBİ”** yazar; ayrı KOD/ETİKET tablosu yoktur. Yazılar 1574 piksel genişlikte yaklaşık **5–6 punto**. Adı olmayan konuşmacı **“S1 KONUŞMACI 1”** olarak yazılır. Türkçe büyük harfler (Ç Ğ İ Ö Ş Ü) görselde doğru çizilir. Grafik Bölüm ayarlarından açılıp kapatılır; HTML, DOCX ve UDF aynı görseli taşır.

- **Görsel:** satır etiketi + renkli çubuk + zaman ekseni; başka tablo yok.
- **Test:** birim 3873/597; rapor Senaryo 111–112; akış 78/78; denetimler 0.

## v2.604 — Grafikte KOD/ETİKET sütunları

**KULLANICI NE GÖRECEK:** Grafiğin üstünde **KOD | ETİKET** tablosu vardır (S1 / Ali, S2 / Veli). Görsel içindeki S1/S2 ve zaman yazıları bir kademe daha küçüldü (1200 piksel; yaklaşık 5–6 punto). Adı olmayan konuşmacı **“Konuşmacı 1”** olarak yazılır. Grafik Bölüm ayarlarından açılıp kapatılır; HTML, DOCX ve UDF aynı tabloyu ve görseli taşır.

- **Kod/etiket tablosu:** deşifre tablosundaki sütun düzeniyle aynı başlıklar.
- **Görsel:** yalnız kod + zaman; adlar tabloda tam (Türkçe karakterler korunur).
- **Test:** birim 3873/597; rapor Senaryo 111–112; akış 78/78; denetimler 0.

## v2.603 — Grafik yazıları belge standardında

**KULLANICI NE GÖRECEK:** Grafikteki **S1/S2 ve zaman yazıları küçüldü** (960 px genişlik; yaklaşık 7–8 punto). Görselin üstünde tek satır **“S1 – Ali · S2 – Veli”** legendı, altında tek satır **“Konuşmacı tablosu ile deşifre metninin zaman içindeki özetidir.”** notu var. Konuşmacı adı yoksa **“S1 – Konuşmacı 1”** yazılır. Grafik Bölüm ayarlarından açılıp kapatılır.

- **Görsel içi:** yalnız konuşmacı kodu ve zaman etiketleri; üst/alt metinler üç çıktıda aynı.
- **Sade:** “Satırlar/Konuşmacı blokları/Üst üste aralıkları” yok.
- **Test:** birim 3873/597; rapor Senaryo 111–112; akış 78/78; denetimler 0.

## v2.602 — Grafik sadeleşti: yalnız görsel

**KULLANICI NE GÖRECEK:** Grafik artık **yalnız PNG görsel**. Konuşmacı kodu (S1/S2) ve zaman etiketleri (00:00:00 / orta / bitiş) **görselin içinde**. Altında veya yanında “Satırlar”, “Konuşmacı blokları”, “Üst üste aralıkları” gibi ek yazı **yok**. Üst üste konuşma, iki rengin aynı zaman aralığında görünmesiyle kendiliğinden okunur.

- **Görsel:** 660 px geniş; konuşmacı satırları renkli çubuklar; zaman ekseni altta.
- **Üç çıktı:** HTML, DOCX ve UDF aynı PNG'yi gömer; UDF'de `<image imageData>`.
- **Başlık:** “Konuşmacı–metin zaman grafiği” bölüm parçası olarak kalır (kapatılabilir).
- **Sınır:** Ses analizi/kaynak ayrıştırma yok; yalnız zaman damgaları.
- **Test:** birim 3872/597; rapor tutarlılık Senaryo 111–112; akış 78/78; denetimler 0.

## v2.601 — Raporda grafik artık PNG görsel

**KULLANICI NE GÖRECEK:** “Konuşmacı–metin zaman grafiği” artık **gerçek bir PNG görsel**: renkli konuşmacı çubukları, üst üste satırı kırmızı. Görsel HTML önizlemede, DOCX'te ve UDF'de **aynı**; UDF'de `<image imageData="...">` olarak gömülür. Görsel 660 piksel geniş, 3–5 satır; raporu aşağı kaydırmaz. Yanında “Satırlar (üstten alta): …”, “Konuşmacı blokları” ve “Üst üste aralıkları” metinleri vardır.

- **UDF görsel yapısı:** `udf-js` projesindeki doğrulanmış `<image imageData startOffset length width height>` + U+FFFC yapısı kullanıldı (`https://github.com/azmisahin-gov/udf-js`).
- **DOCX:** PNG `word/media/graphN.png` olarak pakete yazılır, `document.xml.rels` ile bağlanır, `<w:drawing>` ile yerleştirilir.
- **HTML:** aynı PNG `data:image/png;base64` olarak gösterilir.
- **PNG üretimi:** canvas'a bağlı değil; saf JS indeksli PNG üretir. Node testleri bayt imzasını ve boyutu doğrular.
- **Sınır:** Ses analizi/kaynak ayrıştırma yok; görsel yalnız zaman damgalarından üretilir.
- **Test:** birim 3879/597; rapor tutarlılık Senaryo 111–112 (görsel + metin + DOCX medyası); akış 78/78; denetimler 0.
- **Gerçek Chromium:** iki grafik `<img>` yüklendi (naturalWidth 660), tablo yok, yükseklik ≤160 px.

## v2.600 — Grafik artık çubuk şerit

**KULLANICI NE GÖRECEK:** Raporda **“Konuşmacı–metin zaman grafiği”** artık geniş renkli tablo değil, **60 karakterlik monospace çubuk şerit**: her satır bir konuşmacı, `#` konuşmayı, `X` üst üste konuşmayı gösterir. Grafik 3–5 satır sürer, raporu aşağı kaydırmaz. HTML, DOCX ve UDF **aynı satırları** gösterir; UDF resim/SVG kabul etmediği için çizim metinle yapılır, böylece görüntüleyici farkı kalmaz.

- **Zaman ekseni:** altta başlangıç/orta/bitiş; “Her karakter yaklaşık X sn” notu.
- **Özetler:** “Konuşmacı blokları” ve “Üst üste aralıkları” satırları korunur.
- **Varsayılan kapalı:** Bölüm ayarlarından açılır.
- **Sınır:** Ses analizi/kaynak ayrıştırma yok; yalnız zaman damgaları. `X` işareti zaman çakışmasıdır, akustik tespit değildir.
- **Test:** birim 3873/597; rapor tutarlılık Senaryo 111–112; akış 78/78; denetimler 0.
- **Gerçek Chromium:** grafik `<pre>` çubuk şerit, tablo yok, yükseklik ≤120 px.

## v2.599 — Grafikte üst üste satırı

**KULLANICI NE GÖRECEK:** Konuşmacı–metin zaman grafiğinde üst üste konuşma artık ayrı bir **“Üst üste”** satırında **S1+S2** olarak yazılır; altında **“Üst üste aralıkları: 00:00:05–00:00:10 (S1+S2).”** özeti bulunur. Böylece renk gösteren veya göstermeyen her görüntüleyicide (UDF dâhil) çakışma okunur. Üst üste yoksa satır çizilmez. HTML, DOCX ve UDF aynı metni taşır.

- **Neden resim/SVG değil:** UDF şablonunda görsel/resim öğesi yoktur (yalnız metin, tablo, hücre dolgusu). Bu yüzden çakışma, renkten bağımsız **metinle** gösterilir.
- **Yer:** Grafik tablosunun son satırı + tablonun altındaki özet.
- **Test:** birim 3878/597; rapor tutarlılık Senaryo 112 (üç çıktı + üst üste hücresi); akış 78/78; denetimler 0.

## v2.598 — UDF'te konuşmacı grafiği görünürlüğü

**KULLANICI NE GÖRECEK:** UDF'de grafik artık **renge bağlı değil**: dolu hücrelerde **S1/S2 kodu** yazar, tablo **tam çerçeveli** çizilir ve tablonun altında **“Konuşmacı blokları: S1 · Ali 00:00:00–00:00:10 · …”** özeti bulunur. Böylece hücre dolgusunu göstermeyen UDF/DOCX görüntüleyicide de grafik okunur. HTML, DOCX ve UDF aynı metni taşır.

- **Neden:** UDF dosyasında tablo ve renkler vardı; ancak hücreler boştu ve dolgu göstermeyen görüntüleyicide “boş tablo” gibi kalıyordu (ölçüldü: `content.xml` içinde tablo 3 satır/15 hücre, hücre metni yok).
- **Düzeltme:** hücre metni (kısa grafikte her dolu hücrede kod, 40+ dilimde blok başında), blok özeti satırı ve UDF'te tablo stilinden bağımsız tam çerçeve.
- **Test:** birim 3873/597; rapor tutarlılık Senaryo 111 (blok özeti + UDF çerçevesi + dolu hücre); akış 78/78; denetimler 0.

## v2.597 — Raporda konuşmacı–metin zaman grafiği

**KULLANICI NE GÖRECEK:** Bulgular bölümünde her kayıt için **“Konuşmacı–metin zaman grafiği”** eklendi: konuşmacı başına satır ve zaman dilimlerine bölünmüş renkli hücreler. Aynı sütunda iki satır doluysa o aralıkta **üst üste konuşma** vardır. Grafik **varsayılan kapalı**; Rapor → Bölümler → Bulgular → Düzenle → Bölüm ayarları’ndan açılır. Zaman ekseni metin olarak yazılır (“Zaman ekseni: 00:00:00 – 00:00:20 · her sütun 5 sn.”); uzun kayıtta dilim büyür ve “grafik ölçeklendi” notu düşülür. HTML, DOCX ve UDF **aynı satırları, aynı zaman eksenini ve aynı dolu hücre sayısını** taşır.

- **Yer:** Bulgular → kayıt bloğu; konuşmacı özetinden sonra, deşifre tablosundan önce.
- **Sınır:** Ses analizi ve kaynak ayrıştırma yoktur; grafik yalnız bölüm zaman damgalarını kullanır. Renk tek başına anlam taşımaz; satır etiketinde S1/S2 kodu yazılır.
- **Ölçek:** Sütun sayısı belge genişliği için 120 ile sınırlı; aşılırsa adım 5 sn'nin katı olarak büyür.
- **Varsayılan kapalı:** `findings.timeline` parçası `defaultOff`; kayıtta değer yoksa şema varsayılanı geçerlidir.
- **Test:** birim 3870/597; rapor tutarlılık Senaryo 111 (üç çıktı + dolu hücre sayısı); akış 78/78; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.
- **Plan:** `docs/CANLI_GOZLEM_PLANI.md` (Aşama 1 + 2 tamamlandı).

## v2.596 — Deşifre alanında canlı konuşmacı şeridi

**KULLANICI NE GÖRECEK:** Kaydı oynatırken deşifre alanında **o an kimin konuştuğu** görünür: konuşmacı kodu (S1, S2…), adı ve rengi. Aynı anda iki bölüm çalışıyorsa şerit **“üst üste · N konuşmacı”** yazar; iki konuşmacı da listelenir. Çalınan bölüm(ler) listede iç çerçeveyle işaretlenir; zaman damgası çakışan satırlar kırmızı çerçeveyle ayrılır. Konuşmacı zaman çizelgesinin altında **zaman damgası çakışmalarını gösteren kırmızı bant** çıkar. Deşifre filtrelerine **“Ortam sesi”** çipi eklendi: `[müzik/ses]`, `[gürültü]`, `[yankı]`, `[sessizlik]`, `[rüzgar]`, `[trafik/araç]`, `[mikrofon teması]` etiketli bölümler tek tıkla bulunur.

- **Sınır:** Ses analizi, kaynak ayrıştırma ve otomatik konuşmacı kimlik tespiti yapılmaz; canlı şerit yalnız bölüm zaman damgalarını ve uzmanın verdiği konuşmacı etiketini kullanır.
- **Erişilebilirlik:** Şerit `role=status` ile yalnız konuşmacı değişince okunur; renk tek başına anlam taşımaz (S1/S2 yazılır).
- **Test:** birim 3850/597; akış 78/78; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.
- **Plan:** `docs/CANLI_GOZLEM_PLANI.md` (Aşama 2: raporda konuşmacı–metin zaman grafiği).

## v2.595 — Rapor zaman çizelgesi tablosu kaldırıldı

**KULLANICI NE GÖRECEK:** Rapora eklenen **konuşmacı zaman çizelgesi tablosu kaldırıldı**; raporu gereksiz şişiriyordu. Arayüzdeki renkli zaman çizelgesi ve oynatma imleci korunur. Asıl istek olan **Bulgular içindeki grafiksel konuşmacı–metin zaman çizelgesi** ayrıntılı bir plana devredildi: `docs/BULGULAR_ZAMAN_GRAFIK_PLANI.md`. Veri ve diğer çıktılar değişmez.

- **Kaldırılan:** `speakers.timeline` parçası ve `speakerTimeline` tablosu.
- **Korunan:** Arayüz zaman çizelgesi + imleç.
- **Devir:** `docs/BULGULAR_ZAMAN_GRAFIK_PLANI.md`.

## v2.594 — Odak modu düzeltmesi ve zaman imleci

**KULLANICI NE GÖRECEK:** Odak modunda deşifre alanının boş kalmasına yol açan gerileme düzeltildi. Konuşmacı zaman çizelgesinde oynatma imleci artık güvenli biçimde çizilir; zaman akarken konuşmacı şeridinde de görünür. Rapor zaman çizelgesi tablosu korunur; veri değişmez.

- **Düzeltme:** İmleç, zaman çizelgesi çiziminin içine alındı; ayrı canvas çizimi kaldırıldı.
- **Test:** akış 78/78; odak modu deşifre alanı görünür.

## v2.593 — Raporda konuşmacı zaman çizelgesi

**KULLANICI NE GÖRECEK:** Konuşmacılar bölümüne **“Konuşmacı zaman çizelgesi”** tablosu eklendi: kayıt, konuşmacı, başlangıç, bitiş, süre ve bölüm sayısı. Aynı konuşmacının ardışık bölümleri tek blokta gösterilir. Bölüm ayarlarından açılıp kapatılabilir, sütunları seçilebilir. Etiketler uzman tarafından verilir; kimlik tespiti değildir. Arayüzde zaman çizelgesine oynatma imleci ve tıklayarak konuma gitme eklendi.

- **Rapor:** `speakers.timeline` parçası; `speakerTimeline` tablosu.
- **UI:** Oynatma imleci + tıklayarak konum.
- **Sınır:** Etiket uzman beyanı; kimlik tespiti değil.

## v2.592 — Konuşmacı renkli zaman çizelgesi

**KULLANICI NE GÖRECEK:** Dalga formunun altında **konuşmacı zaman çizelgesi** eklendi. Her konuşmacı kendi satırında ve renginde görünür; S1, S2… etiketleri solda. Üst üste konuşma işaretli bölüm kırmızı çerçeveyle gösterilir. Etiketler uzman tarafından verilir; otomatik kimlik tespiti değildir. Veri değişmez.

- **Çizim:** `drawSpeakerTimeline`; satır = konuşmacı, renk = konuşmacı.
- **İşaret:** `obs.overlap` kırmızı çerçeve.
- **Not:** Otomatik kimlik/ayrıştırma değildir.

## v2.591 — Filtre çipleri ikon oldu

**KULLANICI NE GÖRECEK:** Deşifre araç çubuğundaki filtre çipleri artık ikon; sayaç rozeti yanında kalır. Her ikonun tam adı ve açıklaması ipucunda ve ekran okuyucu etiketinde. Böylece çubuk daha az yer kaplar, dar ekranda daha rahat kullanılır. Filtreleme davranışı ve veri değişmez.

- **UI:** `SEG_FILTER_ICONS`; `filter-chip icon-chip`.
- **Erişim:** `title` + `aria-label` tam etiket.

## v2.590 — Dinleme şeridi ikonları ve belirgin L/R

**KULLANICI NE GÖRECEK:** Dinleme şeridinde **“Tüm kayıt”** ve **“Kanallar”** düğmeleri artık ikon; anlamları ipucu ve ekran okuyucu etiketinde. Kanal dalga formunda **SOL** ve **SAĞ** etiketleri koyu zeminli olarak çizilir; bölüm gölgeleri altında kaybolmaz. Sol dalga üstte, sağ dalga altta görünür. Veri değişmez.

- **İkon:** `play`, `wave`; `icon-only`.
- **Dalga:** L/R etiketleri bölüm çiziminden sonra.

## v2.589 — Kanal bazlı dalga formu ve ikon düğmeler

**KULLANICI NE GÖRECEK:** Stereo kayıtta **“Kanallar”** düğmesi dalga formunu sol/sağ iki şerit olarak gösterir; sol üstte, sağ altta çizilir. Bölüm sınırları iki şeritte de görünür. **“Otomatik geçiş”** ve **“Canlı vurgu”** düğmeleri artık ikon; anlamları ipucu ve ekran okuyucu etiketinde. Böylece detayın üst şeridi daha az yer kaplar. Seçim yalnız görünümü değiştirir; veri değişmez.

- **Dalga:** `computeChannelPeaks` + `drawWaveSplit`; L/R ayrı.
- **İkon:** `icon-only`; `arrowDown` ve `review`.

## v2.588 — Dar ekranda kanal seçimi açılır liste

**KULLANICI NE GÖRECEK:** Dar ekranda kanal düğmeleri yerine tek bir **“Kanal”** açılır listesi görünür; Stereo, Sol, Sağ, Orta ve Yan seçenekleri aynıdır. Geniş ekranda düğmeler kalır. Böylece üst şerit sıkışmaz, dinleme alanı rahatlar. Seçim yalnız dinlemeyi değiştirir; veri değişmez.

- **UI:** `data-chan-select`; ≤900 px’te düğmeler gizlenir.
- **Test:** `ui-denetim --kati` 360 px 0.

## v2.587 — Stereo mid/side dinleme

**KULLANICI NE GÖRECEK:** Stereo kayıtlarda kanal seçimine **“Orta (mid)”** ve **“Yan (side)”** eklendi. Orta, sol+sağ toplamıdır; yan, sol−sağ farkıdır. İki kanalda farklı konuşan kişiler veya ortam sesleri varsa yan/orta dinlemek ayırt etmeyi kolaylaştırabilir. Seçim yalnız dinlemeyi değiştirir; kayıt, deşifre ve rapor verisi değişmez. Mono kayıtta seçim görünmez.

- **Graf:** splitter → sol/sağ + mid/side gain → merger.
- **UI:** `CHANNEL_MODES` iki yeni mod; dar ekranda sarar.

## v2.586 — Kanal bazlı spektrogram

**KULLANICI NE GÖRECEK:** Stereo kayıtlarda spektrogram artık **Miks / Sol / Sağ** olarak seçilebilir. Sol ve sağ kanal ayrı çizilir; konuşmacılar ayrı kanallardaysa ayırt etmek kolaylaşır. Seçim yalnız görünümü değiştirir; kayıt ve deşifre verisi değişmez. Mono kayıtta seçim görünmez.

- **Hesap:** `computeSpectrogram` `channel` seçeneği; miks ortalamadır.
- **UI:** Stereo kayıtta spektrogram başlığında kanal seçici.

## v2.585 — O tuşu: üst üste konuşma işareti

**KULLANICI NE GÖRECEK:** Dinlerken **O** tuşuna basınca aktif bölümün **“üst üste konuşma”** gözlemi açılır/kapanır. İşaret anında listede ve raporda görünür; ayrı menü açmak gerekmez. Dinleme şeridinde **“Alt+1…9 konuşmacı · O üst üste”** ipucu görünür. Kimlik tespiti değildir; gözlem uzman tarafından verilir.

- **Kısayol:** `O`; karar tuşlarından ve Alt+1…9’dan ayrı.
- **Veri:** `segment.obs.overlap`; mevcut gözlem kapısı.

## v2.584 — Hızlı konuşmacı düğmeleri dar ekranda sarar

**KULLANICI NE GÖRECEK:** Bölüm detayındaki S1/S2… hızlı atama düğmeleri 360 px gibi dar ekranlarda taşmaz; satıra sığmayınca alt satıra sarar. Masaüstü görünümü değişmez. Atama, veri ve diğer ekranlar aynı kalır.

- **CSS:** `.sd-spk-pick` ve `.sd-spk-quick` `flex-wrap: wrap`.
- **Test:** `ui-denetim --kati` 360 px dahil 0 bulgu.

## v2.583 — Tek tıkla konuşmacı atama

**KULLANICI NE GÖRECEK:** Bölüm detayında konuşmacı seçiminin yanında **S1, S2…** düğmeleri çıktı. Dinlerken bölümü seçip doğru konuşmacı düğmesine basınca atama yapılır; **Alt+1…9** kısayolu da aynı işi yapar. Atama anında listede ve detayda görünür, ses yeniden çözümlenmez. Kimlik tespiti değildir; etiket uzman tarafından verilir.

- **UI:** `data-assign-spk` / `data-assign-seg` düğmeleri.
- **Yol:** `assignSpeakerHotkey`; mevcut tek atama kapısı.
- **Test:** mevcut atama ve akış testleri.

## v2.582 — Uyarılar artık sayfayı itmiyor

**KULLANICI NE GÖRECEK:** Deşifre ve kayıt detayında birden çok uyarı varsa artık tek satırlık **“N uyarı”** özeti görünür; ayrıntıyı açınca tüm uyarılar okunur. Tek uyarı eskisi gibi tam kutu olarak kalır. Hiçbir uyarı gizlenmez; yalnız dikey yer kaplaması azalır. Metin, veri ve çıktılar değişmez.

- **UI:** `warnStackHtml`; tek uyarı kutu, çok uyarı `<details>` özeti.
- **CSS:** `.warn-stack` özet/liste düzeni.

## v2.581 — UDF sayfalama ve kapak alanı düzeltmesi

**KULLANICI NE GÖRECEK:** UDF çıktısındaki sayfa kırılması UYAP’ın beklediği boş `page-break` öğesiyle üretilir; kapak, içindekiler ve bulgular artık UYAP editöründe yeni sayfadan başlar. Birleşik/tam raporda “gösterilmez” yapılan kapak ve künye alanları artık gizli kalır; önceden kapak mercii yeniden çıkıyordu. Metin, veri ve diğer çıktılar değişmez.

- **UDF:** `<page-break/>`; paragraf sarmalı kaldırıldı.
- **Birleşik/tam rapor:** `fullReportCase` kullanıcı `parts` seçimlerini korur.
- **Test:** sayfa kırı sayımı ve kapak alanı gizliliği.

## v2.580 — Soru alanında odak korunuyor

**KULLANICI NE GÖRECEK:** **“Cevaplanacak sorular”** alanına tıklayınca odak artık kaybolmuyor. Soru listesi yeniden çizilse bile yazılan alan ve imleç konumu korunur; alana tıklayıp klavyeden yazabilirsiniz. Yazı alanına tıklama, soru ekleme/öneri gibi düğme işlemlerini tetiklemez. Veri ve diğer ekranlar değişmez.

- **Odak:** `renderQuestions` öncesi etkin alan + imleç saklanır, sonra geri yüklenir.
- **Tıklama:** `#questionsList` tıklama işleyicisi metin alanlarında hiçbir dala girmez.

## v2.579 — Üst yazı + rapor tek UDF

**KULLANICI NE GÖRECEK:** Rapor → ⋯ Diğer menüsüne **“Üst yazı + rapor (tek UDF)”** eklendi. Üst yazı ile bütün rapor bölümlerini tek UYAP belgesinde birleştirir; araya sayfa kırılması koyar. Rapor bölümlerinin metin konumları üst yazı metni kadar kaydırılır; UDF yapısı yazılmadan önce doğrulanır. UYAP’a ayrı ek yükleme gerekiyorsa bu dosya yerine ayrı belge setini kullanın.

- **UDF:** `udfCombinedBlob`; iki `content.xml` birleşir, `startOffset` kaydırılır, `<page-break>` eklenir.
- **Buton:** `downloadCombinedUdfBtn`.
- **Test:** rapor senaryo 110; üst yazı, KÜNYE, sayfa kırı.

## v2.578 — Üst yazı + rapor tek DOCX

**KULLANICI NE GÖRECEK:** Rapor → ⋯ Diğer menüsüne **“Üst yazı + rapor (tek DOCX)”** eklendi. Üst yazı ile bütün rapor bölümlerini tek Word dosyasında birleştirir; araya sayfa kırılması koyar. Üst yazı kendi 12 pt/15 mm biçimini, rapor kendi biçimini korur. UYAP’a ayrı ek yükleme gerekiyorsa bu dosya yerine ayrı belge setini kullanın. UDF birleşik çıktısı bu sürümde yoktur.

- **DOCX:** `docxCombinedXml`; üst yazı gövdesi + sayfa kırı + tam rapor gövdesi.
- **Buton:** `downloadCombinedDocxBtn`.
- **Test:** birleşik XML’de üst yazı, KÜNYE ve sayfa kırı.

## v2.577 — Tam rapor tek dosya

**KULLANICI NE GÖRECEK:** Rapor → ⋯ Diğer menüsüne **“Tam rapor (tek UDF)”** ve **“Tam rapor (tek DOCX)”** eklendi. Eklerde kalan bölümler dahil bütün bölümleri tek bir UDF veya DOCX içinde indirir. Üst yazıyı içermez; yalnız rapor gövdesidir. Arşivli bölümler ve kapatılmış parçalar bu çıktıda açılır; veri silinmez. Dosya adı `Tam_Rapor_<DosyaNo>_<RaporNo>_<Tarih>` olur.

- **Üretici:** `fullReportCase` + `makeFullReport`; mevcut UDF/DOCX üreticileri kullanılır.
- **Buton:** `downloadFullUdfBtn`, `downloadFullDocxBtn`.
- **Test:** tüm bölümler açık, arşiv/ek listesi boş, dosya adı.

## v2.576 — Dosya adında rapor no ve 85/13 notu

**KULLANICI NE GÖRECEK:** Rapor dosyasının adı artık hem mahkemenin dosya numarasını hem bilirkişinin rapor numarasını taşır: `EK-01_Bilirkisi_Raporu_<DosyaNo>_<RaporNo>_<Tarih>`. Rapor no yoksa yalnız dosya no ve tarih yazılır. **“Belgeler / Teslim”** kontrol listesine güvenli elektronik imza notu eklendi: güvenli elektronik imza ile imzalanan belgede ayrıca fiziki nüsha aranmayabilir (Bilirkişilik Yönetmeliği m. 85/13); somut merci işleyişi esastır. Metin, veri ve diğer çıktılar değişmez.

- **Ad:** `reportFileNameBase` dosya no + rapor no + tarih.
- **Not:** `deliveryCheckNote` 85/13 bilgi notu.
- **Test:** dosya adı ve teslim notu.

## v2.575 — Arayüzde kısa bölüm adları

**KULLANICI NE GÖRECEK:** Rapor iskeleti, arama ve dar ekran başlıklarında artık **kısa bölüm adları** kullanılır: “Bulgular”, “Maddi unsurlar”, “Envanter”, “Kayıt kökeni”, “Cevaplar”, “Sınırlılıklar” gibi. Raporun içindeki **resmî uzun başlıklar değişmez**. Kurum profilinde görevlendirme satırı **“Talep”** olur. Kullanıcı bir bölüm başlığını kendisi düzenlediyse her yerde kendi başlığı görünür. Rapor metni, veri ve üç çıktı değişmez.

- **Şema:** `REPORT_SHORT_LABELS`; yalnız arayüz etiketi, rapor başlığı değil.
- **UI:** `reportUiLabel` kısa adı kullanır; kurumda `assignment` → “Talep”.
- **Test:** kısa etiket ve özel başlık korunumu.

## v2.574 — Zaman kodu biçimi seçilebilir

**KULLANICI NE GÖRECEK:** Rapor → Ayarlar → Biçim panelinde **“Zaman kodu”** seçeneği eklendi. **“Tam”** mevcut biçimi korur: `00:03:56.660`. **“Kısa”** saat sıfırsa iki sıfırı atar: `03:56.660`; saat varsa `1:03:56.660` yazar. Seçim üç çıktıya (HTML/PDF, DOCX, UDF) uygulanır; deşifre tablosundaki başlangıç–bitiş aralığı aynı biçimi kullanır. Varsayılan “Tam”dır; mevcut dosyaların görünümü değişmez. Metin, veri ve hesaplar değişmez.

- **Şema:** `REPORT_TIME_FORMATS`, `REPORT_TIME_FORMAT_LABEL`; `report.format.timeFormat`.
- **Biçim:** `timecode(seconds, 'short')`; `tcRange` seçili biçimi kullanır.
- **Test:** birim tam/kısa/saatli biçim ve normalize.

## v2.573 — Ses seviyesi ve hukuki dayanak metni sadeleşti

**KULLANICI NE GÖRECEK:** **“Ses seviyesi ve kırpılma ölçümü”** açıklaması kısaldı; rapora giren **“Görevlendirme yalnız deşifre ile sınırlıysa bu bölüm kapatılabilir.”** talimatı metinden çıkarıldı. **“Hukuki ve yöntemsel dayanaklar”** bölümü beş paragraftan üç paragrafa indi: 56.12 kapsamı, genel kanun çerçevesi ve yalnız gerçekten kullanılan uluslararası standartlar. Savunmacı zorunluluk/tercih ayrımı ve ceza muhakemesi yorumu rapor metninden çıkarıldı. Ölçüm, veri ve diğer bölümler değişmez.

- **Seviye:** `levelIntro` kısaldı; dBFS/SPL sınırı ve “destek verisi” korunur; kullanıcı talimatı yok.
- **Dayanak:** `annexLegalText` üç paragraf; 56.12 ve genel kanunlar korunur; doğrulanmamış yorum yok.
- **Test:** birim metin testleri güncellendi; üç çıktı eşitliği korunur.

## v2.572 — Dengeli rapor düzeni

**KULLANICI NE GÖRECEK:** Rapor → Bölümler panelinde **“Dengeli rapor (15 bölüm)”** hazır düzeni eklendi. Künye, görevlendirme, sorular, maddi unsurlar, kayıt kökeni, zarf/ambalaj, yöntem, bulgular, konuşmacılar, cevaplar, sınırlılıklar, sonuç, materyal teslim, dosya envanteri ve imza açık kalır; yalnız teknik ölçüm, muhafaza günlüğü, gösterim anahtarı, hukuki dayanak, gömülü bilgi, delil edinme/bütünlük, okuma metni, konuşmacı süreleri ve teknik ortam bölümleri kapanır. Veri silinmez; Ctrl+Z ile geri alınır. **“Sade rapor (9 bölüm)”** seçeneği de yerinde durur.

- **Şema:** `DENGELI_REPORT_SECTION_KEYS`, `DENGELI_REPORT_ORDER`, `dengeliReportSections`.
- **UI:** `applyDengeliReport`; onay ister, geri alınabilir, veri silmez.
- **Test:** birim dengeli düzen açık/kapalı bölümleri ve sıra.

## v2.571 — Teslim tutanağı üç ayrı parça

**KULLANICI NE GÖRECEK:** **“Materyal teslim ve iade tutanağı”** bölümü artık üç tabloyu ayrı yönetir: **“Fizikî dosya teslimi”**, **“Teslim alınan materyaller”** ve **“Fizikî dosya iadesi”**. Bölüm ayarlarında her tabloyu tek tek açıp kapatabilir, materyal tablosunun sütunlarını seçebilirsiniz. Bir tabloyu kapatmak diğerlerini etkilemez; veri silinmez. Ayrı teslim/iade tutanağı belgesi kendi imza ve açma bloklarını aynen korur. Diğer bölümler ve üç çıktı değişmez.

- **Parçalar:** `REPORT_SECTION_PARTS.handoverRecord` → giriş / teslim / materyaller / iade.
- **Çıktı:** HTML/DOCX/UDF aynı parça süzgecini kullanır; ayrı tutanak `__tutanakKind` yolunda eski bloklarını korur.
- **Test:** rapor senaryo 102 parça aç/kapat; birim parça sayısı 4.

## v2.570 — Envanterde takma ad birliği ve mükerrer parçası

**KULLANICI NE GÖRECEK:** Dosya envanterinde takma ad artık her yerde aynı kurala uyar: **ses ve video kayıtları KAYIT-01, KAYIT-02…** olarak yazılır; **“İncelenmeyen dosyalar”** tablosundaki video satırı ve **“Mükerrer kayıtlar”** tablosundaki kopya da KAYIT-xx gösterir. Ses dışı dosyalar (PDF, DOC, resim) özgün adıyla kalır. **Mükerrer tablosu artık ayrı bir parçadır:** Bölüm ayarlarından kapatılabilir, sütunları (dosya, eşleşen kayıt, SHA-256, dayanak) tek tek seçilebilir. Özgün dosya adları rapora sızmaz; eşleme delil paketi manifestinde tutulur. Veri, hesaplar ve diğer bölümler değişmez.

- **Takma ad:** `inventoryDisplayName` disk dosyası, materyal ve mükerrer satırı için tek kural; `unexaminedRows` ve `duplicateReportModel` aynı işlevi kullanır.
- **Mükerrer parçası:** `REPORT_SECTION_PARTS.fileInventory` → `duplicates`; `REPORT_COLUMN_TABLES.duplicates` ve ağırlıkları eklendi. Eski `recordSectionDefs` mükerrer tablosunu tekrar basmaz.
- **Test:** rapor senaryo 109; birim envanter/mükerrer testleri güncellendi.

## v2.569 — Görevlendirme metni ve paragraflar

**KULLANICI NE GÖRECEK:** Görevlendirme bölümü **“Alt başlıklı”** gösterimdeyken başlık ile metin artık aynı sözcüğü tekrarlamaz: başlık **“Görevlendirme”**, altındaki cümle **“01.01.2026 tarihli yazı ile yapılmıştır.”** olur. Kapsam, inceleme konusu ve cevap metinlerinde boş satırla ayırdığınız paragraflar **HTML, DOCX ve UDF** çıktısında ayrı paragraf olarak korunur; metin düzleşmez. **“Kapsam yorumu”** parçasının adı **“Kapsam değerlendirmesi”** oldu. Veri, hesaplar ve diğer bölümler değişmez.

- **Görevlendirme:** `assignmentLeadText(c, { headed })`; alt başlıklı modda cümle başındaki etiket kaldırıldı.
- **Paragraf:** HTML `<p>`, DOCX ayrı `w:p`, UDF ayrı `paragraph`; `narrativeParagraphs` tek kaynak.
- **Etiket:** `REPORT_SECTION_PARTS.assignment.scopeNote` → “Kapsam değerlendirmesi”.
- **Test:** rapor senaryo 108 (alt başlık + çok paragraf); birim etiket testleri güncellendi.

## v2.568 — Kapak hizası ve UDF tablo çerçevesi

**KULLANICI NE GÖRECEK:** Kapaktaki dosya no, rapor no, konu ve tarih satırları artık ekranda da DOCX ve UDF ile aynı hizada, **ortalı** görünür. UDF çıktısında tablo çerçevesi raporun tablo stiline uyar: **Tam çerçeve** seçilirse dört kenar, **Yalnız yatay çizgi** seçilirse üst/alt çizgi, **Çizgisiz** seçilirse kenarlık olmadan basılır. Künye ve diğer tablolar UYAP editöründe DOCX’teki görünüme yaklaşır. Metin, veri ve hesaplar değişmez.

- **Kapak:** `.paper-cover-meta` `text-align:center`; HTML, DOCX ve UDF aynı hizada.
- **UDF tablo:** `borderSpec` bitmask düzeltildi (`grid=15`, `lines=5`, `plain=0`); hücreye `borderColor`, `borderWidth`, `borderStyle` eklendi. Önceki `borderSpec="3"` yalnız üst+sağ kenar üretiyordu.
- **Test:** rapor tutarlılık testine UDF stil ve kapak hizası kontrolleri eklendi.
- **Sınır:** Gerçek UYAP editöründe son görünüm ayrıca kontrol edilmelidir; UDF sayfa kırılması zaten üretiliyordu, değişmedi.

## v2.567 — Künye alanları tek tek

**KULLANICI NE GÖRECEK:** **Künyedeki her alan artık ayrı açılıp kapatılabilir:** mahkeme/merci, dosya no, rapor no, konu, tarih, taraf, vekil, karşı taraf, karşı taraf vekili, inceleme tarihi ve uyarı/notlar. **Sıra:** merci → **dosya no** → **rapor no** → konu → tarih → taraflar/vekiller → inceleme tarihi. Sağdaki **“Bölüm ayarları”**nda her alanın onay kutusu ve başlığı var; sırası taşınabilir. Üç çıktı aynı alanları kullanır; veri silinmez.

- **Şema:** `REPORT_SECTION_PARTS.identity` (11 alan); `reportIdentityParts` → anahtarlı satırlar.
- **Neden dosya no önce:** dosya no mahkemenin birincil referansıdır; rapor no bilirkişinin kendi numarasıdır. Bu yüzden dosya no önce gelir.
- **Test:** birim **3778** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.566 — Kapak alanları tek tek

**KULLANICI NE GÖRECEK:** **Kapaktaki her bilgi artık ayrı açılıp kapatılabilir:** Mahkeme/merci adı, rapor başlığı, dosya no, rapor no, konu, ilgi (görevlendirme), inceleme tarihi, rapor tarihi, bilirkişi adı, unvanı, sicil no ve uzmanlık alanı. Sağdaki **“Bölüm ayarları”**nda her alanın kendi onay kutusu ve başlığı var; sırası taşınabilir. Üç çıktı aynı alanları kullanır; veri silinmez.

- **Şema:** `REPORT_SECTION_PARTS.cover` (12 alan); `reportCoverModel` → `rowKeys` / `expertKeys`.
- **Çıktı:** HTML/DOCX/UDF her alanı `reportPartOn` ile süzer.
- **Test:** birim **3776** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.565 — Kalan bölümler de parçalı

**KULLANICI NE GÖRECEK:** Kalan bölümler de parçalara ayrıldı: **Kapak** (başlık bandı / kapak bilgileri / bilirkişi bloğu), **Künye** (tablo / uyarı ve notlar), **Sorular** (liste), **Cevaplar** (giriş / cevaplar), **Sınırlılıklar** (giriş / kapsam / metin / ölçülen), **Teknik ortam** (giriş / tablo / notlar), **Okuma metni** (giriş / bloklar), **Teslim tutanağı** (tablo). Her parça sağdaki **“Bölüm ayarları”**nda açılıp kapatılır, başlığı değiştirilir, sırası taşınır; tablo parçaları kendi sütun çipleriyle. Üç çıktı aynı parçaları kullanır; veri silinmez. **Parça turu tüm bölümlerde tamamlandı.**

- **Şema:** `REPORT_SECTION_PARTS` → cover(3), identity(2), questions(1), answers(2), limits(4), tech(3), readingText(2), handoverRecord(1).
- **Çıktı:** HTML/DOCX/UDF üreticileri `reportPartOn` ile süzer.
- **Test:** birim **3775** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.564 — Bulgular parçaları

**KULLANICI NE GÖRECEK:** **Bulgular** bölümü de parçalara ayrıldı: **Giriş** (alt başlık + inceleme durumu), **Kayıt blokları** (her kaydın konuşmacı/deşifre tablosu; kendi kanıt sütun çipleriyle) ve **İncelenmeyen dosyalar**. Parçalar sağdaki **“Bölüm ayarları”**nda açılıp kapatılır, başlığı değiştirilir, sırası taşınır. Üç çıktı (HTML/DOCX/UDF) aynı parçaları kullanır; veri silinmez.

- **Şema:** `REPORT_SECTION_PARTS.findings` (intro / records / unanalyzed); `records` → `segments` sütunları.
- **Çıktı:** üç üretici `reportPartOn` ile süzer.
- **Test:** birim **3763** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.563 — Konuşmacılar, muhafaza, ambalaj parçaları

**KULLANICI NE GÖRECEK:** **Konuşmacılar**, **Muhafaza günlüğü** ve **Ambalaj/zarf** bölümleri de parçalara ayrıldı. **Konuşmacılar:** Giriş · Konuşmacı tablosu · Notlar. **Muhafaza:** Giriş · Delil zinciri kronolojisi · İşlem günlüğü. **Ambalaj:** Giriş · Zarf/ambalaj bilgisi · Materyal kalemleri · Notlar. Her parça sağdaki **“Bölüm ayarları”**nda açılıp kapatılır, başlığı değiştirilir, sırası taşınır; tablo parçaları kendi sütun çipleriyle. Üç çıktı aynı parçaları kullanır, veri silinmez.

- **Şema:** `REPORT_SECTION_PARTS` → speakers(3), custodyLog(3), packagingRecord(4).
- **Çıktı:** HTML/DOCX/UDF üreticileri `reportPartOn` ile süzer.
- **Test:** birim **3758** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.562 — Altı tablo bölümünde parçalar

**KULLANICI NE GÖRECEK:** **Maddi unsurlar, Köken, Gömülü bilgi, Edinme, Konuşmacı süreleri ve Gösterim anahtarı** bölümleri de parçalara ayrıldı. Her parça sağdaki **“Bölüm ayarları”**nda açılıp kapatılır, başlığı değiştirilir, sırası taşınır; **tablo parçaları kendi sütun çipleriyle** gelir (Köken, Edinme + Dosya zamanları, Gömülü bilgi, Süre, Gösterim anahtarı). Üç çıktı (HTML/DOCX/UDF) aynı parçaları kullanır; veri silinmez.

- **Şema:** `REPORT_SECTION_PARTS` → examinedItems(3), origin(2), embeddedInfo(2), acquisition(3), speakerDurations(2), notationKey(2).
- **Çıktı:** üç üretici `reportPartOn` ile süzer; tablo parçaları kendi sütunlarına bağlı.
- **Test:** birim **3750** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.561 — Bütünlük ve seviye parçaları

**KULLANICI NE GÖRECEK:** **Bütünlük** ve **Ses Seviyesi** bölümleri de parçalara ayrıldı. **Bütünlük:** Giriş, **Bütünlük tablosu** (kendi SHA-256/doğrulama/günlük sütun çipleriyle), Notlar. **Seviye:** Giriş, **Ses seviyesi tablosu** (kendi sütun çipleriyle). Her parça sağdaki **“Bölüm ayarları”**nda açılıp kapatılır, sırası taşınır, başlığı değiştirilir; üç çıktı aynı parçaları kullanır, veri silinmez.

- **Şema:** `REPORT_SECTION_PARTS.integrity` (3) ve `.levels` (2); parça `table` bağları.
- **Çıktı:** HTML/DOCX/UDF üreticileri `reportPartOn` ile süzer; parça sütunları kendi altında.
- **Test:** birim **3738** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.560 — Parça sütunları, sıra ve numara

**KULLANICI NE GÖRECEK:** Bölüm ayarlarındaki **her alt parça** artık **kendi tablo sütunlarını, sırasını ve numarasını** yönetir. Dosya Teknik Envanteri’nde **“Dijital ortam özeti”**, **“İncelenmeyen dosyalar”** ve **“Dosya tablosu”** parçalarının **sütun çipleri kendi altında** görünür; **↑/↓** ile parçaların **sırası** değişir ve rapora yansır. **“Alt başlıklı”** gösterimde alt numara ana numaralandırmaya uyar (`1,2,3` → **7.1**; `A,B,C` → **G.1**; `Numarasız` → **yok**). **Rapor ayarlarındaki eski sütun paneli kaldırıldı**; her şey bölüm çekmecesinde.

- **Şema:** `REPORT_SECTION_PARTS[*].table`; `report.partOrder`; `diskSummary` ve `unexamined` sütun tabloları.
- **Çıktı:** Envanter üreticileri sıralı parçaları gezer; alt başlıklı kipte `N.x` üretir; HTML/DOCX/UDF aynı.
- **Temizlik:** `#reportColumnsBox` paneli kaldırıldı; sütun aç/kapat bölüm çekmecesinde.
- **Test:** birim **3731** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.559 — Envanter parçaları

**KULLANICI NE GÖRECEK:** **Dosya Teknik Envanteri** artık parçalara ayrıldı: **Giriş, Dijital ortam özeti, Dizin ve dosya ağacı, İncelenmeyen dosyalar, Dosya tablosu ve Notlar.** Her parçayı sağdaki **“Bölüm düzenle → Bölüm ayarları”** panelinden tek tek açıp kapatabilirsiniz; üç çıktı (HTML/DOCX/UDF) aynı parçaları kullanır, **veri silinmez**. Ayrıca **“Rapor ayarları”ndaki sütun paneli artık varsayılan kapalı** ve yalnız **sütun başlıklarını** düzenler; **sütun aç/kapat bölüm çekmecesindedir.**

- **Şema:** `REPORT_SECTION_PARTS.fileInventory` (6 parça).
- **Çıktı:** HTML/DOCX/UDF envanter üreticileri `reportPartOn` ile parçaları süzer.
- **Sadeleşme:** eski sütun paneli kapalı başlar; not bölüm çekmecesine yönlendirir.
- **Test:** birim **3724** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.558 — Ayarlar sağ çekmecede, numara düzeldi

**KULLANICI NE GÖRECEK:** **Sol bölüm listesindeki açılır ağaç kaldırıldı.** Bölüm ayarları artık **yalnız sağdaki “Bölüm düzenle” çekmecesinde**: **“Bölüm ayarları”** panelinde **parçalar** (aç/kapat, başlık, Birleşik/Alt başlıklı) ve **tablo sütun çipleri** birlikte görünür. **Alt bölüm numarası artık ana numaralandırmaya uyar:** `1,2,3` → **2.1**, `A,B,C` → **B.1**, `Numarasız` → **alt numara yok**. Sol liste eski sade hâline döndü; rapor içeriği ve veri değişmez.

- **Arayüz:** sol ağaç ve `reportPartsOpen` kaldırıldı; ayarlar sağ çekmecede.
- **Numara:** `assignmentRenderParts` ekran etiketini (`reportNumberLabelMap`) kullanır; `none` → alt numara yok.
- **Test:** birim **3718** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.557 — Bölüm ağacı ve sütun çipleri

**KULLANICI NE GÖRECEK:** **Rapor → Bölümler** listesinde her bölüm satırının başında **aç/kapa oku** var. Açınca o bölümün alt ayarları görünür: varsa **alt bölüm parçaları** (aç/kapat, başlık, Birleşik/Alt başlıklı) ve varsa **tablo sütunları çip olarak**. Sütun çipini kapatınca o sütun **üç çıktıda da** gizlenir; veri silinmez. Böylece tablo sütunları için ayrı “Rapor alanları”na gitmek gerekmez. Dar ekranda “Düzenle” ikona iner; başlık sıkışmaz. Varsayılan görünüm ve rapor içeriği değişmez.

- **Şema:** `REPORT_SECTION_TABLES` (bölüm → tablo) eşlemesi.
- **Arayüz:** satır oku → alt panel; parçalar + sütun çipleri; değişiklik anında rapora yansır.
- **Sütun:** mevcut `report.columns` modeli; kilitli sütunlar kapalı gösterilir.
- **Test:** birim **3715** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.556 — Alt bölümler (Görevlendirme)

**KULLANICI NE GÖRECEK:** **Rapor → Bölümler → Görevlendirme** bölümünü düzenlerken **“Alt bölümler (4)”** paneli çıkar. **Görevlendirme**, **İnceleme konusu**, **Kapsam ve sınırlar** ve **Kapsam yorumu** parçalarını **tek tek açıp kapatabilir**, **başlıklarını değiştirebilirsiniz**. **“Gösterim: Birleşik”** mevcut görünümü korur; **“Alt başlıklı”** seçilirse **2.1 / 2.2 / 2.3** olarak numaralanır. Varsayılan **Birleşik** olduğu için mevcut raporlar değişmez. Veri silinmez; düzen profillere ve dışa aktarıma da girer.

- **Şema:** `REPORT_SECTION_PARTS`, `report.parts`, `report.partMode`, `report.partTitles`; normalize + profil taşıma.
- **Davranış:** `assignmentSectionParts` parçaları filtreler; `assignmentRenderParts` alt başlık numarasını üretir; üç çıktı (HTML/DOCX/UDF) aynı listeyi kullanır.
- **Varsayılan:** Birleşik → çıktı değişmez. Alt başlıklı isteğe bağlı.
- **Test:** birim **3707** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.555 — Cevaplar boş davranışı

**KULLANICI NE GÖRECEK:** Dosyada **soru yoksa** “Görevlendirme sorularına cevaplar” bölümü **varsayılan olarak çizilmez** (boş bölüm gürültüsü olmaz). Bilirkişi bu bölümü **açıkça açarsa** uygulama artık sessizce gizlemez; **“Cevaplanacak soru bulunmadığından bu bölüm boştur.”** notunu yazar. Sorular bölümünde **“Mahkemece bilirkişiye soru yöneltilmemiştir.”** cümlesi korunur. Veri, ölçüm ve üç çıktı değişmez.

- **Şema:** `report.answersForce` (yalnız kullanıcı açıkça açınca).
- **Kural:** soru varsa çizilir; yoksa varsayılan gizli, açıkça açılınca dürüst not.
- **Test:** birim **3697** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.554 — Profil taşıma

**KULLANICI NE GÖRECEK:** **Rapor → Bölümler → Profiller** bölümünde **“Dışa aktar”** ve **“İçe aktar”** düğmeleri var. Bir bilirkişinin kaydettiği rapor düzenini (bölüm görünürlüğü, sıra, başlıklar, numara biçimi, tablo sütunları) **JSON** olarak dışa aktarıp **başka bir dosyada** içe aktarabilirsiniz. **Yalnız düzen taşınır**: dava bilgisi, ses, deşifre, kişi ve kanıt verisi **taşınmaz**. Geçersiz veya yabancı dosya reddedilir.

- **Şema:** `exportReportProfilePayload(profile)` ve `parseReportProfilePayload(text)`; yalnız bilinen düzen alanları okunur.
- **Davranış:** dışa aktarım JSON indirir; içe aktarım yeni kimlikle profil ekler; Ctrl+Z ile geri alınır.
- **Sınır:** Profil dosyası dava/kişi verisi taşımaz; yabancı JSON reddedilir.
- **Test:** birim **3693** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.553 — Bağımsız inceleme nüshası

**KULLANICI NE GÖRECEK:** **Rapor → Bölümler** panelinde **“Bağımsız inceleme nüshası”** düğmesi var. Resmî rapordan **ayrı**, **yapı ve dil incelemesi** için yeni sekmede yazdırılabilir bir nüsha açar. **Mahkeme, dosya no, taraflar, bilirkişi kimliği, kayıt adları, konuşmacı adları ve cihaz bilgisi çıkarılır.** Bu nüsha **TAM ANONİMLEŞTİRME DEĞİLDİR**; yöntem/sınırlılık/sonuç metinlerinde kişi adı geçebilir. Teknik doğrulama için **kaynak kayıt gerekir**; nüsha tek başına deşifreyi sesle doğrulamaz. Resmî rapor ve `.akis` paketi değişmez.

- **Fonksiyon:** `independentReviewModel(c)` (saf, kimliksiz yapı) + `independentReviewHtml(c)` (yazdırılabilir sayfa).
- **Çıkarılan:** kimlik, taraflar, kayıt adları (takma ad bile yazılmaz), konuşmacı adları, cihaz bilgisi, deşifre metni.
- **Korunan:** bölüm yapısı, ölçü sayıları, yöntem/sınırlılık/sonuç metinleri (dil incelemesi için).
- **Sınır:** Tam anonimleştirme iddia edilmez; uyarı sayfada görünür. Teknik doğrulama ayrı ve kontrollü kanaldır.
- **Test:** birim **3681** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.552 — Sade dosya envanteri

**KULLANICI NE GÖRECEK:** **Rapor → Bölümler** panelinde **“Sade envanter”** düğmesi var. Dosya teknik envanteri ana raporda yalnız **kayıt adı, biçim, boyut ve süre** gösterir; **SHA-256, ses kanalı ve örnekleme hızı** ana rapordan kaldırılır. Veri **SİLİNMEZ**: pakette kalır ve **“Rapor alanları”** panelinden sütunlar geri açılabilir. Üç çıktı (HTML/DOCX/UDF) aynı sütunları kullanır.

- **Şema:** `SADE_INVENTORY_HIDDEN = ['channels','sampleRate','sha256']`.
- **Davranış:** `applySadeInventory()` sütun görünürlüğünü kapatır; veri ve hesaplar değişmez; Ctrl+Z ile geri alınır.
- **Neden iki katman:** Mahkemeye sade tablo; tam teknik döküm istenirse sütunlar açılır, ayrıntı pakette/manifestte korunur.
- **Test:** birim **3665** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.551 — Sade dil

**KULLANICI NE GÖRECEK:** Teknik sınırlılık taslağı, kullandığı teknik terimi **ilk geçtiği yerde tek cümleyle** açıklar: “ses düzeyi”, “tepe kırpılma”, “sessizlik oranı”, “konuşmacı ses tutarlılığı”. Açıklama **yalnız o ölçüm gerçekten yapıldıysa** yazılır; uydurma açıklama yoktur. Ölçüm yoksa açıklama da yoktur. Rapor metni, ölçüm ve üç çıktı değişmez.

- **Fonksiyon:** `plainLanguageNote(c)` — yalnız ölçülen terimler için kısa açıklama.
- **Kullanım:** `limitationsDraftText` açıklamayı ölçüm satırlarının başına ekler.
- **Sınır:** Teknik terim uydurulmaz; ölçülmeyen değer için açıklama yazılmaz.
- **Test:** birim **3656** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.550 — Takma ad sabit, deşifre tutarlı

**KULLANICI NE GÖRECEK:** **KAYIT-01, KAYIT-02… takma adları artık kayda sabittir**: dosya eklense, silinse veya sıra değişse kalan kayıtların takma adı **kaymaz**. **Deşifre** ekranındaki kayıt listesi ve kayıt başlığı da **rapordaki ad kuralını** kullanır: rapor KAYIT-01 gösteriyorsa deşifre de aynı adı gösterir. Rapor → ⚙ → Biçim → **“Kayıt adları (rapor + deşifre)”** ile özgün ada tek yerden dönülür. Dosyanın gerçek adı, hash ve delil geçmişi **değişmez**.

- **Şema:** `material.aliasSeq` (kalıcı sıra); `assignAliasSeq()` mevcut sırayı korur, eksiklere boş numara verir; `normalizeCase` atar.
- **Rapor:** `reportRecordMap` aliasSeq varsa ondan üretir; yoksa sıra numarası (geri uyum).
- **Ekran:** deşifre kayıt çipi, kayıt başlığı ve kilit ekranı medya başlığı `reportRecordName` kullanır.
- **Test:** birim **3649** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.549 — Tek tık taslaklar

**KULLANICI NE GÖRECEK:** **Rapor → Bölümler** panelinde **“Taslakları hazırla”** düğmesi var. Yöntem, teknik sınırlılık ve gerekçeli sonuç taslaklarını ölçülen verilerden **tek seferde** hazırlar; her bölüm için ayrı düğmeye basmak gerekmez. **Boş alanlar doldurulur; dolu alan varsa tek onayla değiştirilir** (sessizce ezilmez). Taslaklar tamamlanmamış incelemeyi tamamlanmış gibi yazmaz (v2.547 kuralı). Veri, ölçüm ve üç çıktı değişmez.

- **Şema:** `narrativeDraftPlan(c)` saf plan (alan + metin + kayıtlı metin var mı).
- **Davranış:** `prepareAllDrafts()` boşları doldurur, dolular için tek onay ister; Ctrl+Z ile geri alınır.
- **Sınır:** Ölçüm yoksa sınırlılık taslağı üretilmez (ölçülmeyen değer yazılmaz). Nihai kanaat bilirkişiye aittir.
- **Test:** birim **3638** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.548 — Sade rapor düzeni

**KULLANICI NE GÖRECEK:** **Rapor → Bölümler** panelinde **“Hazır düzen: Sade rapor (9 bölüm)”** düğmesi var. Tek tıkla bilirkişi düzenine göre **künye, görevlendirme, sorular, maddi unsurlar, dosya envanteri, yöntem, bulgular, sınırlılıklar, soru cevapları ve gerekçeli sonuç** açılır; **teknik/ölçüm/tutanak bölümleri ana raporda kapatılır**. Veri **SİLİNMEZ**; Ctrl+Z ile geri alınır. Soru cevapları **korunur**. Düzeni profil olarak kaydedip başka dosyada kullanabilirsiniz.

- **Şema:** `SADE_REPORT_SECTION_KEYS` (11 bölüm) ve `SADE_REPORT_ORDER`; `sadeReportSections()` saf görünürlük haritası.
- **Davranış:** `applySadeReport()` bölüm görünürlüğü + sıra uygular; başlık, numara biçimi ve tablo alanları değişmez. Arşiv kilidi korunur.
- **Neden 11:** Bilirkişinin 9 başlığına **soru cevapları** (kaybolmasın) ve **imza** (Yönetmelik m.55) eklenir.
- **Test:** birim **3630** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.547 — Taslak metinleri dürüst

**KULLANICI NE GÖRECEK:** **Yöntem** ve **sonuç** taslakları artık tamamlanmamış incelemeyi tamamlanmış gibi yazmıyor. Kontrol bekleyen, yeniden dinlenecek veya yalnız otomatik çözümleme taslağı olan bölüm varsa taslak **“ayrı ayrı dinledim”** ya da **“tüm bölümler değerlendirildi”** demez; kaç bölümün dinlendiğini, kaç bölümün beklediğini yazar. Bölümlenmemiş kayıtta da dinleme iddiası kurulmaz. Veri, ölçüm ve üç çıktı değişmez.

- **Yöntem taslağı:** `methodDraftText` dinleme cümlesini gerçek kontrol durumundan kurar (`narrativeReviewedCount` = onaylı + anlaşılmadı). Tamamı dinlenmişse “ayrı ayrı dinledim”; eksikse “X bölüm dinlenerek incelenmiştir; Y bölüm henüz dinlenmemiştir”; bölüm yoksa “kayıtlar henüz bölümlere ayrılmamıştır”.
- **Sonuç taslağı:** Tamamlanmamış incelemede “M bölüm değerlendirilmiştir” yazılmaz; “M bölüm bulunmaktadır” + gerçek inceleme durumu yazılır.
- **Sınır:** Taslak yalnız ölçülen/gerçekleşen durumu yazar; hukuki kanaat üretmez, metni onaysız değiştirmez.
- **Yayın kapısı:** Ajan araç dizinleri (`.agents`, `.openhands`) kök beyaz listesine eklendi; ürün dosyası sayılmaz.
- **Test:** birim **3595** + şema **597**; akış **78/78**; `akis-denetimi --kati` 0; `ui-denetim --kati` 0.

## v2.546 — Bakanlık usul kontrolü

**KULLANICI NE GÖRECEK:** **Rapor → Kontrol** panelinde **“Bakanlık usul kontrolü”** listesi var. Yedi maddeyi bilirkişi işaretler; uygulama bu adımları **yapmaz**, yalnız hatırlatır. Liste **rapora girmez**; dosya/paketle taşınır.

- **Maddeler:** sicil/uzmanlık doğrulaması (1), yetki çevresi (5), mercie başvuru (11), taraf/vekil ile iletişim kurmama (12), keşif hazırlığı (25), keşif lojistiği (26), kurul/muhalefet (32).
- **Veri:** `ministryChecklist` şema/normalize/persist; işaretlenen liste boş dosya sayılmaz, paketle taşınır.
- **Sınır:** Checklist yazılım uyumu değildir; 32 ilke sayımı **25/1/6** kalır. #1’in kapanması bölge kurulu doğrulamasıyla olur.
- **Test:** birim **3581** + şema **597**; akış **78/78**; `ui-denetim --kati` 96 hücre 0.

## v2.545 — Bakanlık uyum sertleştirmesi

**KULLANICI NE GÖRECEK:** Bakanlık Rehber İlkeleri için üç somut adım. **(1)** Bilirkişilik **sicil no boşsa rapor hazırlığı engellenir**; uzmanlık alanı boşsa **uzman kontrolü** istenir; sicil alanı “bölge kurulu kaydından doğrulayın” der. **(2)** Yöntem, sınırlılık ve sonuç metinlerinde hukuki değerlendirme olarak okunabilecek ifadeler (suç, sorumlu, kusur, tazminat…) **uyarı** olarak gösterilir; rapor engellenmez, nihai sınır uzmandadır. **(3)** Yöntem düzenleyicisi kullandığınız dış araçları (ad + sürüm) yazmanızı söyler; uygulama adı/sürümü rapora yazılmaz. Veri, rapor metni ve üç çıktı değişmez.

- **Sicil/uzmanlık:** `registryNo` → engelleyen; `expertField` → uzman kontrolü; sicil alanı ipucu.
- **Hukuki dil:** `legalEvaluationHits` 12 ifade; kapsam kartı + rapor hazırlığı (`legalEval`, uzman).
- **Yöntem/araç:** yöntem düzenleyicisinde dış araç beyanı ipucu; uygulama kimliği yazılmaz.
- **Matris:** 25 karşılanıyor, 1 kısmi (sicil/alan dış doğrulaması), 6 uygulama dışı.
- **Test:** birim **3578**; akış **75/75**; `ui-denetim --kati` 96 hücre 0.

## v2.544 — Uzun etiketler karttan taşmaz

**KULLANICI NE GÖRECEK:** Deşifre bölüm listesinde **uzun konuşmacı/durum etiketi** artık ana beyaz kartın dışına çıkmıyor. Rozetler ve çipler en fazla kabı kadar genişler, sığmazsa **sarar**; metin gerekirse kırılır. **Kırpma yok.** Bölüm metni, durum satırı ve kayıt çipi de aynı kurala dâhil. Veri, rapor metni ve üç çıktı değişmez.

- **Rozet/çip:** `max-width:100%`, `white-space:normal`, `overflow-wrap:anywhere`.
- **Kapsayıcılar:** `.seg-item`, `.seg-badges`, `.seg-text-preview`, `.material-chip` için `min-width:0`.
- **Denetim:** `ui-denetim` 360 px’te uzun rozet/çip enjekte eder; `statik:uzun-etiket-tasma` bulgusu eklendi.
- **Test:** akış **75/75**; `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `assets/schema.js`, rapor metinleri, üç çıktı.

## v2.543 — Deşifre odak modu

**KULLANICI NE GÖRECEK:** Telefonda deşifre için **“Odak”** modu. Üstteki Odak düğmesi kayıt başlığını, sekmeleri, dinleme şeridini, bölüm listesini ve araç çubuğunu katlar; geriye **bölüm başlığı, konuşmacı seçici, metin ve tek satırlık alt çubuk** kalır. **“Çık”** ile liste geri gelir. Masaüstünde düğme görünmez, düzen değişmez. Veri, rapor metni ve üç çıktı değişmez.

- **Düğme:** `#reviewFocusBtn`; `body.review-focus` sınıfı; oturumluk (`sessionStorage`).
- **Odakta:** kayıt başlığı, sekmeler, dinleme şeridi, bölüm listesi, araç çubuğu, ayrıntı başlığı gizli; `sd-nav` ve yinelenen Kontrol seçicisi gizli; konuşmacı seçici kalır.
- **Test:** akış **75/75** (odak aç/kapa dâhil); `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `assets/schema.js`, rapor metinleri, üç çıktı.

## v2.542 — Deşifre oynatma durumu ve dar ekran çubuğu

**KULLANICI NE GÖRECEK:** **Deşifre çalışma alanında oynatma durumu artık tek kaynaktan.** Ana **“Tüm kayıt”** düğmesiyle duraklatınca alt menüdeki ve ayrıntıdaki düğmeler de **“Dinle”ye döner**; “Duraklat”ta kalmaz. Düğmeler kapsamı söyler: **“Tüm kayıt”**, **“Bölümü dinle”**; telefonda ikon. **Telefonda eylem çubuğu tek satıra indi**; ayrıntıdaki yinelenen oynat/durdur kaldırıldı. Veri, rapor metni ve üç çıktı değişmez.

- **Tek kaynak:** ana oynat duraklatması `segPlayback.playing=false` yapar; tüm düğmeler tazelenir.
- **Etiketler:** “Tüm kayıt” (ana), “Bölümü dinle” (ayrıntı), dar ekranda ▶/⏸.
- **Dar ekran çubuğu:** tek satır — ▶ ⏹ Kontrol ↑ ↓ ✓ 1/7; ayrıntıdaki oynat/durdur gizli.
- **Test:** akış **70/70** (oynatma durumu + tek satır çubuk dâhil); `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `assets/schema.js`, rapor metinleri, üç çıktı.

## v2.541 — Uzun kayıtta bellek ve paket sınırı

**KULLANICI NE GÖRECEK:** **Uzun kayıtlarda dalga formu artık belleği şişirmiyor.** WAV dosyaları blok blok okunur; tam dosya çözülmez. MP3/M4A gibi sıkıştırılmış kayıtlarda **15 dakikadan uzun veya 120 MB’tan büyük** dosyalarda dalga formu atlanır; oynatıcı ve bölüm sınırları çalışmaya devam eder. **Çok büyük delil paketleri** (mobilde 400 MB, masaüstünde 1,5 GB üstü) belleğe alınmadan önce açık uyarıyla durdurulur. Veri, rapor metni ve üç çıktı değişmez.

- **WAV:** `wavFormatFromHeader` + `pcmPeaksInto` + `computeWavPeaks`; 4 MB blok, tek blok bellekte.
- **Sıkıştırılmış:** 15 dk / 120 MB sınırı; aşılırsa dalga formu notu, oynatıcı çalışır.
- **Paket:** `packSizeLimit` / `packSizeGuard`; JSZip hatası açık mesajla bildirilir.
- **Test:** birim **3569**; akış **63/63**; `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `assets/schema.js`, rapor metinleri, üç çıktı (HTML/DOCX/UDF).

## v2.540 — Çevrimdışı, kalıcı depolama ve dinleme oturumu

**KULLANICI NE GÖRECEK:** Uygulama artık **çevrimdışı açılır** ve telefona **kurulabilir**. Service worker uygulama kabuğunu önbelleğe alır; ağ yokken de dosya açılır (tarayıcı verisi yerinde kalır). **Kalıcı depolama izni** istenir; Ayarlar → Depolama’da “açık/kapalı” görünür. Ses çalarken **ekran kilidi isteği (Wake Lock)** ve **kilit ekranı medya kontrolleri (Media Session)** devreye girer. Veri, rapor metni ve üç çıktı değişmez.

- **PWA:** `manifest.json`, `assets/icon-192.png`, `assets/icon-512.png`, `service-worker.js`; gezinme/`version.json` ağ öncelikli, statik varlıklar önbellek öncelikli.
- **Kalıcılık:** `navigator.storage.persist()`; depolama panelinde durum satırı.
- **Dinleme:** `wakeLock` + `mediaSession`; play/pause/seek/stop; ekran kilidinde oturum sürer.
- **Test:** akış **63/63** (PWA, SW, çevrimdışı açılış ve rota dâhil); `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `assets/schema.js`, rapor metinleri, üç çıktı (HTML/DOCX/UDF).

## v2.539 — Mobil rapor sunumu

**KULLANICI NE GÖRECEK:** **Telefonda A4 rapor artık 308 px’e sıkışmıyor.** Kâğıt yatay kaydırılabilir genişlikte kalır; tablo sütunları ve başlıklar okunur. Rapor ekranında **“A4 önizleme · yatay kaydırın · tam belge için UDF indir veya PDF”** ipucu görünür. Tam belge UDF/DOCX/PDF olarak iner; rapor metni ve üç çıktı değişmez.

- **Kâğıt:** `#reportPrintChrome` / `#reportPreview` mobilde `min-width: 680px`; pencere yatay kayar.
- **Üst yazı:** `#letterPreview` aynı kurala dâhil.
- **İpucu:** yalnız ≤640 px’te görünür; A4’ün küçültülmediğini ve tam belge yolunu söyler.
- **Test:** akışa 2 mobil rapor kontrolü eklendi (**57/57**); `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `schema.js`, rapor metinleri, üç çıktı.

## v2.538 — Anlamlı ikonlar ve dokunma ipucu

**KULLANICI NE GÖRECEK:** Alt menüdeki soyut işaretler yerine **anlamlı çizgi ikonlar** var: Özet ızgara, Dosya klasör, Deliller katman, İnceleme ses dalgası, Rapor belge, Süreç rota. İkonlar işletim sistemine göre değişmez; telefonda da görünür. “i” bilgi noktaları **masaüstünde fareyle, telefonda dokunarak** açılır; **Esc** ve dış tıklama kapatır. Bilgi yalnız ipucunda değildir; ekranda yazılıdır. Veri, rapor metni ve üç çıktı değişmedi.

- **Tek kaynak:** yeni `assets/icons.js` (inline SVG, `currentColor`); `views.js` ikon adları.
- **Ray:** 6 görünüm + 3 araç ikonu SVG; ASCII glif/emoji yok.
- **İpucu:** `.info-i` tıklama/Esc ile açılır-kapanır; “Rapor kontrolü” ve “Kapsam ve sınırlar” başlığına eklendi.
- **Test:** akışa 6 ikon/ipucu kontrolü eklendi (**55/55**); `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `assets/schema.js`, rapor metinleri, üç çıktı (HTML/DOCX/UDF).

## v2.537 — Gezinme kabuğu

**KULLANICI NE GÖRECEK:** **Adres çubuğu artık bulunduğunuz yeri gösterir.** `#/inceleme/sorular`, `#/dosya/gorev`, `#/rapor/ustyazi` gibi bağlantılar doğrudan o görünümü/sekme açar. **Tarayıcı geri/ileri tuşları** görünüm ve sekme arasında çalışır; **sayfayı yenileyince aynı yerde kalırsınız**. Bilinmeyen bağlantı **Özet’e düşer ve nedenini söyler**. Bağlantı yalnız görünüm/sekme taşır; dosya verisi, rapor metni ve üç çıktı değişmez.

- **Rota:** `views.js` → `route` (ozet/dosya/deliller/inceleme/rapor/surec); sekme adları `kunye…arsiv`, `desifre/sorular`, `rapor/ustyazi`.
- **Geri/ileri:** `history.pushState` + `popstate`/`hashchange`; rota kaynaklı çağrı hash'i yeniden yazmaz.
- **Yenileme:** hash varsa uygulanır; yoksa `sessionStorage` son rotası; yoksa Özet.
- **Bilinmeyen rota:** toast + `#/ozet`; sessiz kalmaz.
- **Test:** akış testine 10 rota kontrolü eklendi (**49/49**); `ui-denetim --kati` 96 hücre 0.
- **Değişmeyen:** `assets/schema.js`, rapor metinleri, üç çıktı (HTML/DOCX/UDF).

## v2.536 — Mobil yerleşim bütünlüğü

**KULLANICI NE GÖRECEK:** **Telefonda sağdan kesilen kartlar ve alt menünün altında kalan düğmeler düzeldi.** Özet’teki “Dosya akışı” ve Süreç’teki aşama kartları artık **sağdan taşmıyor**; durum rozetleri ve “Harita →” görünür. İnceleme’de **Dinle / Kontrol / Onayla** çubuğu sabit alt menünün **üstünde** duruyor; “Onayla”, “Yeniden çözümle” ve “+ Bölüm” erişilebilir. **Alt menüde ikonlar geri geldi:** dar ekranda etiketler gizlenince ikonlar da gizlenmişti; menü boş görünüyordu. Birincil düğmeler ve form alanları **44 px** dikey hedefe, giriş yazıları **16 px**’e çıkarıldı; iOS’ta alana dokununca sayfa büyümez. Masaüstü düzeni, rapor metinleri ve üç çıktı değişmedi.

- **Özet/Süreç:** `1fr` → `minmax(0, 1fr)`, panellerde `min-width: 0`, durum rozetlerinde sarma. 360 px’te 91/89 px taşma **0**.
- **İnceleme:** alt eylem çubuğu `position: fixed`, `bottom: calc(51px + safe-area + 8px)`; içerik `--narrow-bar-h` kadar alt boşlukla kayar.
- **Alt menü:** `.rail .nav-item .nav-icon` görünür; 641–900 px yan rayında da boş düğme kalmaz. 720 px’te 56 px rayda ikonlar görünür.
- **Dokunma/yazı:** birincil denetimler 44 px dikey hedef; `.field` alanları 44 px; girişler 16 px (iOS yakınlaştırması kapanır).
- **Denetim:** `ui-denetim` artık **1440/1024/720/414/390/360** (72 dolu + 24 durum = 96 hücre) ölçer; **iç kırpma**, **sabit alt menü örtüşmesi**, **44 px hedef**, **16 px giriş** ve **boş alt menü** denetimleri eklendi. `--kati` 0 bulgu.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF), `assets/schema.js`, delil formatı.
- **Testler:** `bash tools/test.sh` yeşil (3562 birim + 590 şema); akış 39/39; `ui-denetim --kati` 96 hücre 0.

## v2.535 — UDF aralık ve punto hizası

**KULLANICI NE GÖRECEK:** **UDF çıktılarında paragraf aralıkları artık fazla değil.** UDF, resmî Bakanlık UDF şablonuyla aynı öznitelikleri kullanır: **SpaceAbove/SpaceBelow** ve **LineSpacing=0.08**. Önceki `SpaceBefore/SpaceAfter` + `1.15` UYAP editöründe satır/paragraf aralığını şişiriyordu. **Bölüm puntoları DOCX ile aynı:** ana başlık **12 pt**, alt başlık **10 pt**, tablo hücresi **9 pt**, kapak başlığı **22 pt**, içindekiler **10.5 pt**. Üst yazı ve Bakanlık yazıları da aynı düzeltmeden yararlanır. Metin ve üç çıktı içeriği değişmedi.

- **UDF:** `paragraph`/`paragraphRuns` → `SpaceAbove`, `SpaceBelow`, `LineSpacing="0.08"`; tablo hücresi 0/0 + 0.08.
- **Punto:** UDF ana başlık 14→12, alt başlık 12→10, tablo 9.5→9, kapak 20→22, içindekiler 11→10.5.
- **Test:** rapor tutarlılık testine “Senaryo 1e — UDF tipografi hizası” eklendi; UDF/DOCX başlık puntosu ve aralık öznitelikleri doğrulanıyor.
- **Değişmeyen:** metin, bölüm sırası, üç çıktı içeriği, `assets/schema.js`.
- **Testler:** **3562 birim + 590 şema** yeşil; akış **39/39**; `akis-denetimi --kati` 0; `ui-denetim --kati` 64 hücre 0.

## v2.534 — Yazılar tek merkezde

**KULLANICI NE GÖRECEK:** **Dosya başlığındaki “📄 Yazılar” düğmesi** kapsam yazılarını, ön envanteri ve **yedi Bakanlık yazısını tek listede** açar. Her satırda **son oluşturma durumu** ve **Önizle / UDF / DOCX** düğmeleri vardır; Bakanlık yazıları için **Doldur** alanları açar. Kapsam kartındaki kapalı ayrıntılar kaldırıldı; yerine tek bağlantı geldi. Böylece bilirkişi yazıyı sekme içinde aramaz.

- **Merkez:** `lettersHubHtml` — 2 kapsam yazısı + 1 ön envanter + 7 Bakanlık yazısı = **10 satır**.
- **Erişim:** Dosya başlığı `#lettersBtn` ve Kapsam kartındaki “Yazılar…” bağlantısı.
- **Eylem:** kapsam/ön envanter doğrudan Önizle/UDF/DOCX; Bakanlık yazıları Doldur → alanlar → Önizle/UDF/DOCX.
- **Kapsam kartı:** yazı ayrıntıları kaldırıldı; kart kısaldı.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı, `assets/schema.js`.
- **Testler:** **3562 birim + 590 şema** yeşil; akış **39/39** (10 satır + 7 sekme dâhil); `akis-denetimi --kati` 0; `ui-denetim --kati` 64 hücre 0.

## v2.533 — Kalan usul yazıları

**KULLANICI NE GÖRECEK:** **Bakanlık yazıları yediye çıktı.** Süre uzatım, ek rapor, önceki rapor çelişkisi ve uzman görüşüne ek olarak **görevlendirme/kapsam/soru talebi**, **UYAP erişim talebi** ve **eksik belge talebi** eklendi. Her biri kendi alanlarıyla doldurulur, önizlenir ve **UDF/DOCX** indirilir. Yazılar ana rapora girmez; hukuki nitelendirme içermez. Uyum matrisinde **4, 6 ve 21. ilkeler** artık karşılanıyor.

- **Yeni yazılar:** `assignmentRequest`, `uyapAccess`, `missingDocuments`; şema + normalize + model + diyalog sekmeleri.
- **Görevlendirme talebi:** kapsam/sınır/soruların yazılı bildirilmesi; 6754 m. 3/6 ve Yön. m. 51.
- **UYAP talebi:** fizikî teslim olmadan inceleme yetkisi; “UYAP erişimi fizikî teslim sayılmaz” sınırı.
- **Eksik belge talebi:** belge listesi + gerekçe; belgeler gelinceye kadar ilgili kısım inceleme dışı.
- **Uyum matrisi:** 24 karşılanıyor, 2 kısmi, 6 uygulama dışı.
- **Testler:** **3560 birim + 590 şema** yeşil; akış **37/37**; `akis-denetimi --kati` 0; `ui-denetim --kati` 64 hücre 0.

## v2.532 — Bölümlü mükerrerler de gizlenir

**KULLANICI NE GÖRECEK:** Aynı SHA-256 taşıyan iki kayıt **bölümlü olsa bile İnceleme listesinde tek kayıt** görünür. Birincil, **“Kopya/copy” adı taşımayan** dosyadır. Birincil boşsa kopyanın bölümleri birincile **taşınır**; birincil doluysa kopya **gizli** tutulur ve raporda **bulgu olarak tekrarlanmaz**. Mükerrer tablosu iki dosya adını taşımaya devam eder. Böylece aynı sesi iki kez incelemeniz gerekmez.

- **Birincil seçimi:** `pickDuplicatePrimary` — kopya adı puanı, sonra eklenme zamanı; eşitlikte listedeki ilk kayıt.
- **Birleştirme:** bölümlü kopyanın bölümleri boş birincile taşınır; dolu birincilde kopya korunur (`duplicateOf`).
- **Liste:** tüm `duplicateOf` kayıtları gizlenir; bilgi kutusu iki adı ve “bölümlü kopya tekrarlanmaz” notunu taşır.
- **Rapor:** bulgular `duplicateOf` kayıtlarını atlar; mükerrer tablosu iki adı taşır; üç çıktı aynı.
- **Testler:** **3551 birim + 590 şema** yeşil; akış **37/37**; `akis-denetimi --kati` 0; `ui-denetim --kati` 64 hücre 0.

## v2.531 — Mükerrer kayıt otomatik

**KULLANICI NE GÖRECEK:** Aynı dosya (aynı **SHA-256**) ikinci kez yüklenirse **ikinci kayıt açılmaz**; dosya adı birincinin yanında **raporda** görünür. Eski sürümden kalan **boş mükerrer kayıtlar** İnceleme listesi açılınca **kendiliğinden birleştirilir**; bölümü/konuşmacısı olan kopya **korunur**. Liste başında **“Aynı SHA-256 taşıyan dosya”** bilgi kutusu çıkar. **Tekrar delil imajı almanız veya dosyayı yeniden yüklemeniz gerekmez**; SHA-256 birebir aynılığı gösterir. Farklı SHA-256 için otomatik benzerlik iddiası yoktur.

- **Yükleme:** `addAudioFiles` aynı hash’i görünce yeni kayıt açmaz; adı mevcut kaydın `duplicates` listesine ve işlem günlüğüne yazar; “N dosya aynı SHA-256…” bildirir.
- **Birleştirme:** `mergeDuplicateMaterials` yalnız bölümsüz/konuşmacısız kopyaları birleştirir; bölümlü kopyayı silmez.
- **Liste:** mükerrer kayıtlar ayrı satır olarak gösterilmez; bilgi kutusu ve “N mükerrer” etiketi kalır.
- **Rapor:** aynı SHA-256 tablosu iki dosya adını taşır; üç çıktıda aynı.
- **Testler:** **3547 birim + 590 şema** yeşil; akış **37/37** (ikinci yükleme + mükerrer bilgisi dâhil); `akis-denetimi --kati` 0; `ui-denetim --kati` 64 hücre 0.

## v2.530 — Bakanlık uyum matrisi

**KULLANICI NE GÖRECEK:** **Görünür ürün davranışı değişmedi.** Bakanlık “Rehber İlkeler”in **32 maddesi** tek tek değerlendirildi: **21’i doğrulanmış biçimde karşılanıyor**, **5’i kısmi**, **6’sı uygulama dışı**. Kanıt yerleri ve kalan boşluklar `docs/BAKANLIK_UYUM_MATRISI.md` dosyasında. Aynı SHA-256 **mükerrer tablosunun HTML/DOCX/UDF üç çıktıda aynı** göründüğü rapor tutarlılık testine eklendi.

- **Matris:** 32 ilke, durum kodu, kanıt/yer, not; ayrıca rapor standardı unsurları tablosu.
- **Kısmi:** alan/sicil doğrulaması, ayrı görevlendirme-kapsam-soru talep yazısı, UYAP erişim yazısı, eksik belge akışı, delil değerlendirme sınırı.
- **Uygulama dışı:** keşif, taraf görüşmesi, kurul muhalefeti gibi kişisel usul adımları.
- **Test:** rapor tutarlılık testine “Senaryo 1d — mükerrer kayıt” eklendi; başlık, dayanak, eşleşen kayıt ve not üç çıktıda doğrulanıyor.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı, `assets/schema.js`.
- **Testler:** **3542 birim + 590 şema** yeşil; akış **35/35**; `akis-denetimi --kati` 0; `ui-denetim --kati` 64 hücre 0.

## v2.529 — Bakanlık yazısı alan denetimi

**KULLANICI NE GÖRECEK:** Bakanlık yazısında **Önizle** veya **UDF/DOCX** düğmesine basınca eksikler artık tek tek söylenir. **Dosya künyesi** (mahkeme/merci, dosya no, bilirkişi) ile **yazının kendi zorunlu alanları** (ör. gerekçe) ayrı listelenir; eksik alan **kırmızı çerçeve** alır ve ilk eksik alana odaklanılır. Dolu künye yanlışlıkla “eksik” sayılmaz. Yazılar ana rapora girmez; hukuki nitelendirme içermez.

- **Ayrım:** `complianceMissing` künye (`where:header`) ve yazı (`where:letter`) eksiklerini ayrı döndürür; `complianceReady` bunu kullanır.
- **Görünürlük:** diyalogda `role=alert` eksik listesi; alanlarda `aria-invalid` + `.is-missing`.
- **Odak:** ilk eksik yazı alanına odaklanır; künye eksiği “Dosya künyesi” olarak yazılır.
- **Testler:** **3542 birim + 590 şema** yeşil; akış **35/35** (eksik alan kutusu ve dolu künye kontrolü dâhil); `akis-denetimi --kati` 0; `ui-denetim --kati` 64 hücre 0.

## v2.528 — Bakanlık yazıları

**KULLANICI NE GÖRECEK:** **Dosya → Kapsam ve sınırlar → “Bakanlık yazıları”** altında dört ayrı belge: **süre uzatım talebi**, **ek rapor**, **önceki rapor çelişkisi**, **uzman görüşü değerlendirmesi**. Her biri kendi alanlarıyla doldurulur, **önizlenir**, **UDF/DOCX** indirilir. Yazılar **ana rapora girmez**; mahkemeye ayrı belge olarak sunulur ve **hukuki nitelendirme içermez**. Süre uzatım talebi süre bitiminden önce ve gerekçesiyle verilir; önceki rapor çelişkisinde katıldığı/ayrıldığı noktalar ayrı yazılır.

- **Şema:** `compliance` dört bölüm; normalize + `isEmptyCase` birlikte güncellendi. Bilinmeyen alan korunur.
- **Model:** `complianceModel` dört yazı için konu/gövde üretir; `complianceCase` mevcut üst yazı hattını kullanır (`letter`, UDF/DOCX).
- **UI:** dinamik diyalog; dört sekme, alanlar, Önizle/UDF/DOCX, son oluşturma kaydı; kayıt `auditLog`a yazılır.
- **Sınır:** yazılar rapora girmez; hukuki görüş/takdir üretmez. Mevzuat künyesi uydurulmaz.
- **Testler:** **3538 birim + 590 şema** yeşil; akış **33/33**; `akis-denetimi --kati` 0; `ui-denetim --kati` 64 hücre 0.

## v2.527 — Mükerrer kayıt raporu

**KULLANICI NE GÖRECEK:** Aynı **SHA-256** taşıyan dosyalar raporda **“Mükerrer / aynı SHA-256 kayıtları”** tablosunda ilişkilendirilir: her iki dosya adı, eşleşen kayıt ve dayanak yazar. **Delil paketinde atlanan kopyanın adı kaybolmaz**; mevcut kayda mükerrer olarak işlenir. **Elle eklenen aynı içerikli dosya silinmez**; ayrı kayıt olarak tutulur, **“Mükerrer”** rozeti alır ve inceleme tamlığında ayrıca bölüm istemez. Farklı SHA-256 değerleri için **otomatik benzerlik iddiası yapılmaz**; böyle bir değerlendirme ancak uzman dinlemesiyle ve yöntemi yazılarak yapılabilir.

- **Şema:** `material.duplicateOf`, `duplicateNote`, `duplicates[]` normalize edilir; eski dosyalar bozulmaz.
- **Delil paketi:** aynı hash’li dosya yeni kayıt açmaz; adı/yolu mevcut kaydın `duplicates` listesine ve işlem günlüğüne yazılır.
- **Elle ekleme:** `linkDuplicateMaterial` aynı SHA-256’yı bulur, yeni kaydı birincisine bağlar; kayıt silinmez.
- **Rapor:** `duplicateReportModel` + “Dosya teknik envanteri” içinde blok tablo; HTML/DOCX/UDF aynı modelden üretilir.
- **Hazırlık:** mükerrer kayıt “Bölümlenmemiş kayıt” sayılmaz.
- **Testler:** **3523 birim + 586 şema** yeşil; akış **31/31**; `akis-denetimi --kati` 0; `ui-denetim --kati` 64 hücre 0.

## v2.526 — İnceleme doğruluğu düzeltmeleri

**KULLANICI NE GÖRECEK:** **Kapsama paneli artık bölüm listesini ve detayı aşağı itmiyor.** Araç çubuğunun altında açılır katman olarak gelir; “Kapat” düğmesi vardır, “Git” ve “Bölüm ekle” sonrası kendiliğinden kapanır. **Kayıt rozeti bölüm onaylarından türetilir:** “Kontrol sürüyor · %n”, tamamı onaylıysa **“Kontrol tamam”**; artık %100 iken “Kontrol bekliyor” yazmaz. **Çözümlenemeyen (0 bayt olmayan bozuk) kayıtlar** da “İncelenemeyen kayıtlar” tablosuna nedeniyle girer. Rapor metinleri ve üç çıktı aynı kaynaktan üretilir.

- **Kapsam paneli:** `position:absolute`, `max-height:45vh`, kendi içinde kayar; JS araç çubuğuna göre konumlar; `Kapat` ve işlem sonrası otomatik kapanma.
- **Rozet:** `materialStatusLabel` artık `m.status`u doğrudan basmaz; bölüm sayımlarından “Kontrol bekliyor / sürüyor / tamam” üretir. Onaydan sonra `refreshAudioStatusZone` ile liste ve başlık anında tazelenir.
- **Rapor dili:** “anlaşılmadı” da dinlenmiş sayılır; tamamı dinlendiyse “Bölümlerin tamamı dinlenerek incelenmiştir” + “N bölüm anlaşılmadı” yazılır.
- **Bozuk kayıt:** `unanalyzedRows` `error` durumunu da kapsar; model yükleme hatası ile çözümleme hatası ayrı neden metni taşır.
- **Testler:** **3513 birim + 583 şema** yeşil; akış testi **31/31**; `akis-denetimi --kati` **0**; `ui-denetim --kati` **64 hücre 0**.

## v2.525 — Dosya adı dikey kırılmıyor

**KULLANICI NE GÖRECEK:** **360 px’te İnceleme’de seçili kaydın dosya adı artık harf harf dikey kırılmıyor.** Ad ve durum rozetleri kendi satırlarına dağılır; ad okunur kalır. Ölçüm aracı **“dikey kırılan metin”** kapısı kazandı: 64 hücrede böyle bir kutu kalmadı. Rapor metinleri, bölüm sırası ve üç çıktı değişmedi.

- **CSS:** `@media (max-width: 640px)` altında `.audio-file-main` `flex: 1 1 70%`; durum rozetleri `flex: 0 0 auto`.
- **Araç:** `MEASURE_JS` dar (≤60 px) ve uzun (>80 px) metin kutularını `narrowText` olarak ölçer; ray bilinçli olarak hariç tutulur. Bulgu kimliği `olcum:*:dikey-metin`.
- **Testler:** **3506 birim + 583 şema** yeşil; akış testi **28/28**; `akis-denetimi --kati` **0**; `ui-denetim --kati` **64 hücre 0**.

## v2.524 — Dar ekranda başlık eylemleri

**KULLANICI NE GÖRECEK:** **360 px’te başlık düğmeleri artık dikey sıkışmıyor.** Deliller, İnceleme ve Dosya başlıklarındaki “İnceleme ve deşifre →”, “Deliller ve kaynaklar →”, “Dosya notları” düğmeleri başlığın altında kendi satırında durur. Özet’teki “Dosya bilgilerini düzenle” de alt satıra iner. Kaynak paneli özet çipi başlığa binmez. **Açılış sürüm bildirimi** dar ekranda düğmeyi sıkıştırmaz; gövde tam satır, eylemler alt satırda ve bildirim kaydırılır. Rapor metinleri, bölüm sırası ve üç çıktı değişmedi.

- **CSS:** `@media (max-width: 640px)` altında `.section-intro` ve `.welcome-row` sarar; eylemler tam satır; kaynak paneli başlığı sarar.
- **Sürüm bildirimi:** `@media (max-width: 720px)` altında `.version-notice` sarar, `max-height: 55vh` + `overflow-y: auto`.
- **Ölçüm aracı:** açılış sürüm bildirimi ölçüm/ekran görüntüsü öncesi kapatılır; 64 hücre temiz kalır.
- **Testler:** **3506 birim + 583 şema** yeşil; akış testi **28/28**; `akis-denetimi --kati` **0**; `ui-denetim --kati` **64 hücre 0**.

## v2.523 — Görsel sadeleştirme

**KULLANICI NE GÖRECEK:** **Üst şerit ve durum çubuğu dört genişlikte de tek satırda.** Dar ekranda yedek durumu, depolama ayrıntısı, işlem geçmişi ve sayaçlar öncelik sırasına göre gizlenir; depolama göstergesi **“Depolama %n”** olur, ayrıntı ipucunda ve **Ayarlar → Depolama**’da durur. **Dosya sayfasının ilk sekmesi** 1440/1024/720’de **tek ekrana sığar**; “Dava / inceleme konusu” tek satırlık alan oldu, iki sütunlu alanlar 720’de iki sütun kalır. **Boş kaynak özeti** ve **boş İnceleme listesi** nereden başlanacağını söyler (Delillere git düğmesi). Rapor metinleri, bölüm sırası ve üç çıktı değişmedi.

- **Kabuk:** `@media` kurallarıyla 1200/720/480 kademelerinde ikincil göstergeler gizlenir; üst şerit 60 px, durum çubuğu 25–34 px (tek satır). Sarma güvenlik ağı korunur.
- **Form:** `#subject` textarea → input; iki sütunlu form alanları 481–720 px arasında iki sütun.
- **Boş durumlar:** `sourceSummaryHtml` boşken yönlendirme cümlesi; İnceleme boş listesinde `data-next-view="evidence"` ile “Delillere git”.
- **Ölçüm:** `ui-denetim` üst şerit ≤70 px ve durum çubuğu ≤40 px kapısını ekler; 64 hücre 0 bulgu.
- **Testler:** **3506 birim + 583 şema** yeşil; akış testi **28/28**; `akis-denetimi --kati` **0**; `ui-denetim --kati` **64 hücre 0**.

## v2.522 — Genişletilmiş regresyon kapısı

**KULLANICI NE GÖRECEK:** **Görünür ürün davranışı değişmedi.** Arayüz artık **açık ve koyu temada** ayrı ayrı ölçülüyor: dolu dosyada 6 görünüm × 4 genişlik × 2 tema = **48 hücre**, ayrıca **dosya yok (S0)** ve **taslak** durumunda 8’er hücre → toplam **64 hücre**. Taşma, kırpma, kesik metin, küçük dokunma hedefi, adsız kontrol ve odak sorunu: **0 bulgu**. Rapor metinleri, bölüm sırası ve üç çıktı değişmedi.

- **Araç:** `tools/ui-denetim.mjs` içinde tek hücre ölçümü `measureCell`e alındı; ışık/koyu tema döngüsü, `seedCase` yardımcısı ve S0/taslak durum taraması eklendi. Koyu tema tablosu ve durum hücresi sayısı rapora yazılır.
- **Durum taraması:** S0’da Özet + Süreç; taslakta Özet + Dosya, dört genişlikte ölçülür. Kapalı görünümler ölçülmez (yanlış etiket olmasın).
- **Ekran görüntüleri:** `--ekran` ile ışık hücreleri `v-w.png`, koyu hücreleri `v-w-koyu.png`, durum hücreleri `s0-…` / `taslak-…` adıyla `.agent_tmp/ui-denetim/` altına yazılır.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF), `assets/schema.js`.
- **Testler:** **3504 birim + 583 şema** yeşil; akış testi **28/28**; `akis-denetimi --kati` **0 bulgu**; genişletilmiş UI denetimi **64 hücre 0 bulgu**.

## v2.521 — Sayfa başlığı kartı kaldırıldı

**KULLANICI NE GÖRECEK:** Özet, Dosya, Deliller, İnceleme ve Rapor başlıklarındaki **“SIRADAKİ ADIM” kartı kaldırıldı.** Kart özellikle **İnceleme** ve **Rapor** sayfalarının düzenini bozuyordu; sayfalar yeniden eski hâlinde. **Süreç haritasındaki “ŞİMDİ” kartı** sıradaki adımı göstermeye devam eder. **“Kaydet ve devam et”**, rapor kapısı ve durum kapıları korunur. Rapor metinleri, bölüm sırası ve üç çıktı değişmedi.

- **Kaldırılan:** `nextStepCardHtml`, kart yuvaları, `renderNextStepCards` çağrıları ve karta ait CSS. `.section-intro` eski flex düzenine döndü; İnceleme ızgarası ve Rapor araç çubuğu etkilenmez.
- **Korunan:** `nextStep` durum modeli, süreç haritası “ŞİMDİ” kartının aynı kaynaktan beslenmesi, rapor kapısında gerekçe + tek birincil eylem, `data-next-view` ile yalnız ekrana bağlantı.
- **Test:** `tools/akis-akis-testi.mjs` kart beklemeden akışı yürütür (S0 → künye → delil → inceleme → rapor → teslim) ve kartın hiçbir görünümde çizilmediğini doğrular. **28 kontrol yeşil.**
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF), `assets/schema.js`.
- **Testler:** **3504 birim + 583 şema** yeşil; akış testi **28/28**; `akis-denetimi --kati` **0 bulgu**; `ui-denetim` 24 hücre **0 bulgu**.

## v2.520 — Görev akışı ve yönlendirme

**KULLANICI NE GÖRECEK:** **Her ekranın başında “SIRADAKİ ADIM” kartı var.** Özet, Dosya, Deliller, İnceleme ve Rapor başlıklarında ne yapılacağını ve **neden** yapılacağını tek satırda söyler; **Git →** yalnız ilgili ekrana götürür, form açmaz. Bulunduğunuz ekran zaten sıradaki adamsa düğme yerine **“Bu ekranda”** yazar. **Süreç haritasındaki “ŞİMDİ” kartı** artık aynı kaynaktan beslenir; iki kart çelişmez. **“Kaydet ve devam et”** künyeyi kaydedip doğrudan **Deliller**’e geçirir; eksik varsa hangi bilginin gerektiğini söyler. **Rapor kapısı** artık gerekçeyle birlikte **tek birincil eylem** gösterir. Dosya yokken karşılama ekranındaki tek birincil eylem korunur; ayrı kart çizilmez. Rapor metinleri, bölüm sırası ve üç çıktı değişmedi.

- **`nextStep` tek kaynak:** `nextStepCardHtml(c, activeView)` metni, hedefi ve nedeni doğrudan `nextStep(c)`ten alır; kart kendi cümlesini yazmaz. Kart `data-next-view` ile yalnız görünüm değiştirir (delege dinleyici); form açmaz, veri yazmaz.
- **Kartın evi:** Özet, Dosya, Deliller ve İnceleme kartları `.section-intro` içine; Rapor kartı gizli başlık yerine görünümün ilk öğesine eklenir. Dar ekranda sarar; 360 px’te taşma yok. Yazdırmada görünmez.
- **Süreç haritası:** “ŞİMDİ” kartı `processHeroHtml` içinde `nextStep`ten beslenir; ayrı aşama hesabı kaldırıldı. Rapor hazır olsa da teslim/arşiv kapanmadığı için erken “TAMAM” gösterilmez.
- **Rapor kapısı:** `renderReportGate` gerekçe + tek birincil eylem (`nextStep`) basar; boş durumda düğmesiz kalmaz.
- **Akış testi:** `tools/akis-akis-testi.mjs` temiz profilde S0 → künye → delil → inceleme → rapor → teslim yolunu gerçek Chromium’da yürütür; kart etiketlerini, tek birincil eylemi ve tıklama bütçesini (dosya ≤3, delil ≤2, inceleme ≤3) ölçer. **35 kontrol yeşil.**
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF), `assets/schema.js`.
- **Testler:** **3510 birim + 583 şema** yeşil; akış testi **35/35**; `akis-denetimi --kati` **0 bulgu**; `ui-denetim` 24 hücre **0 bulgu**; `rapor-tutarlilik-testi` değişmeden geçti.

## v2.519 — Dosya sekmeleri ve arayüz düzeltmeleri

**KULLANICI NE GÖRECEK:** **Ayarlar sekmeleri artık birbirine karışmıyor:** Görünüm’de yalnız görünüm, Model’de yalnız model, Depolama’da yalnız depolama görünür. **Dosya sayfası** dokuz bölümü alt alta uzatmak yerine **sekmeli**: Künye · Görev · Taraflar · Bilirkişi · Ekip · Kişiler · Kapsam · Fizikî dosya · Arşiv; her sekme yalnız kendi alanlarını gösterir. **İşlem geçmişi** boşken de tıklanabilir; “geri alınacak işlem yok” der ve hangi işlemlerin tutulduğunu açıklar. **Yardım → Örnekler** artık en üstte ve kart görünümünde. **Dosya notları** çekmecesi ferahlatıldı (kenar boşluğu, kart, metin alanı).

- **Ayarlar:** `applySettingsTab` artık `setHidden` kullanır; `display:grid` kuralı `hidden`ı ezdiği için model paneli Görünüm/Depolama sekmelerine sızıyordu. Sızıntı bitti.
- **Dosya:** `initCaseSectionTabs` + `showCaseSection`; her bölüm tek grupta, nav sekme gibi çalışır. Kapsam kartı Kapsam grubuna taşındı. Sayfa yüksekliği ~735 px’e indi; dokuz bölüm alt alta değil.
- **İşlem geçmişi:** boşken `aria-disabled` ile pasif görünür ama tıklanabilir; panel nedeni ve tutulan işlem türlerini yazar. Dolu listede son 20 yıkıcı işlem ve “Son işlemi geri al” düğmesi vardır.
- **Yardım:** Örnek dosyalar bölümü en üste alındı; düz satır yerine `help-sample-btn` kartı.
- **Dosya notları:** çekmeceye 18 px kenar boşluğu; ekleme alanı ve notlar kart görünümünde; metin alanı çerçeveli.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF), `assets/schema.js`.
- **Testler:** **3504 birim + 583 şema** yeşil; `akis-denetimi --kati` **0 bulgu**; `ui-denetim` 24 hücre **0 bulgu**; `rapor-tutarlilik-testi` değişmeden geçti.

## v2.518 — Bilgi mimarisi ve tek ev

**KULLANICI NE GÖRECEK:** **Ayarlar sadeleşti:** yalnız **Görünüm · Model · Depolama**. “Rapor metinleri” bağlantısı Ayarlar’dan kalktı; metinler yalnız **Rapor araç çubuğunda**. **Toplu çözümleme** Ayarlar’dan **İnceleme**’ye taşındı (kayıt panelinde katlanır). **Dosya notları** üst şeritten **Dosya** sayfasına taşındı (Alt+N korunur). **Geri al** yerine durum çubuğunda **İşlem geçmişi (N)**: son **20 yıkıcı işlem** küçük panelde listelenir; boşken pasif ve nedeni yazılı. **Örnek dosyalar** Özet’ten çıkıp **Yardım → Örnekler**’e geldi. Üst şerit sadeleşti; durum çubuğundan **model göstergesi** kalktı (model Ayarlar’da). Dosya menüsü S0’da yalnız **Yeni dosya** + **Paketten yükle** gösterir. Ray ilerledikçe açılır: S0’da Başlangıç + Süreç; künye → Dosya; kayıt → Deliller; deşifre → İnceleme; onay → Rapor.

- **Tek ev matrisi:** Dosya künyesi → Dosya; delil kaynakları → Deliller; deşifre/ölçüm/sorular → İnceleme; rapor metinleri/çıktı → Rapor; model/depolama → Ayarlar; notlar → Dosya; işlem geçmişi → durum çubuğu; örnekler → Yardım.
- **Ayarlar:** `#settingsTextsRow` ve `#openTextsBtn` kaldırıldı; metinler Rapor’da (`#openTextsBtn`). Toplu çözümleme paneli `#view-audio` içine taşındı; `#startQueueBtn` kimliği korundu.
- **Notlar:** `#notebookBtn` Dosya sayfası başlığında; etiket “Dosya notları”; Alt+N dosya yokken gerekçe söyler.
- **İşlem geçmişi:** üst şeritten çıktı; durum çubuğunda `#undoBtn` + `#undoPanel`. Son 20 işlem listelenir; boşken düğme pasif ve nedeni yazılı; “Son işlemi geri al” düğmesi.
- **Üst şerit / durum çubuğu:** notlar ve geri al üst şeritten çıktı; durum çubuğundan model göstergesi kaldırıldı. Dosya kapsamlı bilgiler durum çubuğunda kaldı.
- **Dosya menüsü:** S0’da yalnız yeni/paketten yükle; paket/birleştir/arşiv dosya verisi oluşunca görünür.
- **Örnek dosyalar:** Özet hızlı erişiminden çıktı; Yardım → Örnekler.
- **Ray:** iş görünümleri duruma göre görünür (S0’da yalnız Özet + Süreç).
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF), `assets/schema.js` veri modeli.
- **Testler:** **3501 birim + 583 şema** yeşil; `akis-denetimi --kati` **0 bulgu**; `ui-denetim` 24 hücre **0 bulgu**; `rapor-tutarlilik-testi` değişmeden geçti.

## v2.517 — Durum modeli ve ilk açılış

**KULLANICI NE GÖRECEK:** Uygulama artık **dosya yokken boş bir dosya açmıyor**. İlk açılış bir **karşılama ekranıdır**: “Yeni dosya oluştur”, “Paketten yükle” ve varsa son dosyalar. Dosya seçicide “— Yeni dosya —” yerine **“Dosya seçilmedi”** yazar; üst şeritte **“Dava: … KB”** yerine **“Dosya: …” (gerçek veri)** görünür; tarayıcı tahmini ipucunda **“Depolama”** olarak yazar. Boş dosyada **rapor tarihi, rapor no, teslim, hazırlık ve sayaçlar görünmez**; UDF/DOCX indirme kapalıdır. Dosya açıldığında künye formu **“Yeni dosya”** başlığı ve **“Kaydet ve devam et”** ile açık adım olur; künye tamamlanmadan Deliller, İnceleme ve Rapor **gerekçeli olarak kilitlidir**. Etiketler tek anlama çekildi: **Dosya işlemleri**, **Dosya notları**, **İşlem geçmişi**.

- **Durum modeli (tek kaynak):** `caseState` (`none` → `draft` → `identity` → `evidence` → `review` → `report` → `delivered`), `caseGate`, `nextStep`, `identityComplete`, `hasReviewedSegment` saf fonksiyonları; görünümler kapıyı buradan okur.
- **İlk açılış:** `loadState` boş depoda dosya oluşturmaz (`cases: []`, `activeCaseId: null`); `createCase` yalnız açık “Yeni dosya” eyleminde çalışır ve boş taslağı yeniden kullanır.
- **Taslak dosya:** `freshCase` rapor tarihi/no yazmaz; `status:'draft'`. Rapor no yalnız künye tamamlanınca türetilir; taslakta ham kısa kimlik gizlenir (“Taslak dosya”).
- **Kapılar:** Dosya yokken Dosya/Deliller/İnceleme/Rapor ray düğmeleri pasif ve nedeni yazılı; Deliller ve İnceleme gerekçeli boş durum gösterir. Rapor çıktısı `reportReadiness` engeli > 0 iken kapalı; gerekçe görünür.
- **Süreç dili:** S0’da “Eksik/Engel” sayısı yok, “Başlangıç” rehberi var; S1+’da “Gerekli/Hazırlık” dili.
- **Etiketler:** “Dava” → “Dosya” (gerçek veri; “Depolama” yalnız tarayıcı tahmini), “Çalışma notları” → “Dosya notları”, “Geri al” → “İşlem geçmişi”, “Dosya ▾” → “Dosya işlemleri ▾” (dar ekranda kısalır), “Yeni inceleme dosyası #id” → “Taslak dosya”.
- **Yenileme:** Sayfa yenilendiğinde değişmeyen kayıt artık yeniden yazılmaz; IndexedDB’de eski sürümler birikmez ve **“Depolama” göstergesi şişmez**. (Ölçüm: 6 yenilemede 6 KB sabit.)
- **Gösterim:** Üst şeritte görünen sayı artık **gerçek dosya verisidir** (durum + ses + belge). Tarayıcının tahmini (eski yazma kopyaları dâhil) yalnız ipucunda ve **Ayarlar → Depolama** panelinde yazar; “3 KB dosya 29 KB göründü” yanılgısı bitti.
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF), `assets/schema.js` veri modeli.
- **Testler:** **3491 birim + 583 şema** yeşil; `akis-denetimi --kati` **0 bulgu**; `ui-denetim` 24 hücre **0 bulgu**; `rapor-tutarlilik-testi` değişmeden geçti.

## v2.516 — UI regresyon kapısı

**KULLANICI NE GÖRECEK:** **Görünür değişiklik yok.** Bu sürüm, web arayüzünün tamamını tek kapıdan geçirir: **24 görünüm×genişlik hücresinde** taşma, kırpma ve kesik metin yok; **16 diyalog + 5 çekmece** klavye ile kullanılabiliyor; en küçük yazı **12 px**, dokunma hedefi **24 px**; üç çıktı (HTML/DOCX/UDF) aynı metni üretiyor. Performans: 500 bölümlü dosyada tuş başına iş **0,0 ms**, kaydırma **−98%**, rapor ilk çizim **2004 → 692 ms**. 599 ölü CSS bildirimi kanıtla temizlendi. **Kullanıcı onayı alındı (2026-12-02); kapı kapandı** (`docs/REGRESYON_KAPISI.md`).

- **Tam matris:** 6 görünüm × 4 genişlik (1440×900, 1024×768, 720×900, 360×800); 0 bulgu (E:0, U:0, İ:0).
- **Klavye:** 40 `Tab`, 25 benzersiz durak, 0 odak göstergesiz, 0 ekran dışı odak.
- **Katmanlar:** 16 diyalog + 5 çekmece; ad, odak, Tab tuzağı, Esc, geri odak, arka plan kilidi — 0 sorun.
- **Geri bildirim:** depolama hatası + yeniden dene, geçersiz paket, altı boş durum — 0 sessiz hata.
- **Ekran görüntüleri:** 24/24 üretildi; CSS temizliği öncesi/sonrası bayt bayt aynı.
- **Üç çıktı:** `rapor-tutarlilik-testi` değişmeden geçti; rapor metinleri ve veri modeli değişmedi.
- **Kapı belgesi:** `docs/REGRESYON_KAPISI.md` (ölçütler, matris, yeniden üretim, kullanıcı onayı listesi).
- **Değişmeyen:** görünür tasarım, rapor metinleri, üç çıktı, veri modeli.

## v2.515 — Performans ve CSS borcu

**KULLANICI NE GÖRECEK:** **Deşifre yazarken ve dosya bilgilerini girerken ekran artık takılmıyor.** 500 bölümlü bir dosyada tuş başına iş **25,6 ms → 0,0 ms** (deşifre) ve **30,4 ms → 0,1 ms** (dosya formu) oldu; bölüm listesini kaydırmak **52,7 ms → 0,7 ms** düzeldi. **Rapor ilk açılışta iki kez çizilmiyor**: 2004 ms → **692 ms**. Yazdığınız satır ve özet, son tuştan 200–250 ms sonra **bir kez** tazelenir; yazarken bekletilmez. **Görünür tasarım değişmedi**: 24 ekran görüntüsü temizlik öncesiyle bayt bayt aynı. Rapor metinleri ve üç çıktı değişmez.

- **Dosya formu:** her tuşta tüm özet (KPI, iş yükü, teslim, durum çubuğu, kapsam kartı) yeniden çiziliyordu; artık 200 ms sonra bir kez (`scheduleOverviewRefresh`). Görünüm değişiminde bekleyen tazeleme hemen çalışır.
- **Deşifre:** her tuşta bölüm satırı yeniden kuruluyor ve vurgu katmanı için yerleşim ölçülüyordu; satır tazelemesi 250 ms'lik tek zamanlayıcıya katıldı, yazarken yerleşim ölçülmüyor. Tazelendiği ölçümle doğrulandı (satır önizlemesi + “Bekliyor” rozeti).
- **Kaydırma:** her `scroll` olayında menü taraması yapılıyordu; artık kare başına bir kez, açık menü yoksa hiç yazma yok.
- **Rapor:** `switchView` + `setReportDoc` aynı raporu iki kez çiziyordu; tek çağrıya indirildi.
- **Zaman kodu:** `secondsFromTimecode` / `parseTimecodeStrict` rapor boyunca aynı metni binlerce kez ayrıştırıyordu; sınırlı (4096) saf önbellek eklendi.
- **CSS borcu:** yeni `tools/css-borcu.mjs` 599 ölü bildirimi **kanıtla** sildi. Kanıt: `tokens + app + shell + reading-layer` çözümleme haritası **171.519 anahtar** aynı; katı ölü sayısı **0**; 24/24 ekran görüntüsü bayt bayt aynı. `!important` **26+55 → 18+41**, `.main-area` **15 → 7**, app.css **91.926 → 79.470 bayt**.
- **Nöbetçi:** `tasarim-testi` [8] eşikleri düşürüldü (18/41/6/35/12/7) ve `css-borcu` katı tanımı **0** olarak bağlandı; yeni [2e0] performans kontrolleri (gecikmeli tazeleme, kaydırma karesi, tek rapor çizimi, yerleşim ölçmeme) eklendi.
- **Araçlar:** `tools/performans-testi.mjs` (500 bölümlü gerçek Chromium ölçümü, `--karsilastir`, `--profil`), `tools/css-borcu.mjs` (kontrol/`--yaz` + kanıt).
- **Değişmeyen:** rapor metinleri, üç çıktı, veri modeli, görünür bilgi mimarisi; UI denetimi 24 hücrede **0 bulgu**.

## v2.514 — Erişilebilirlik ve tasarım tokenları

**KULLANICI NE GÖRECEK:** **En küçük yazı 12 px** oldu (11 px kalktı); etiketler, rozetler ve yardımcı metinler daha okunur. **Tüm düğmeler, form alanları ve onay kutuları en az 24×24 px**; küçük simge düğmelerine ve onay kutularına dokunmak kolaylaştı. **Durum çubuğu 1440 px'te tek satır** kalır (uzun teknik not dar ekranda gizlenir; Ayarlar ve yardım ekranında aynen durur), 1200 px altında sarar. **Dört genişlikte altı görünümde** taşma, kırpma, kesik metin, 12 px altı yazı ve 24 px altı dokunma hedefi **kalmadı**. Rapor metinleri ve üç çıktı değişmez.

- **F12 — yazı boyutu (İ):** `--fs-2xs` 11→**12 px**, `--fs-xs` 12→**13 px**; `app.css`/`shell.css` içindeki 180'e yakın ham 11 px bildirimi 12 px'e çekildi. `tasarim-testi` en küçük punto beklentisi 12'ye güncellendi.
- **F13 — dokunma hedefi (İ):** `button`, `select`, `summary`, metin alanları `min-height: 24px`; `button`, onay kutusu ve radyo `min-width: 24px`; yerleşik onay kutusu/radyo `width/height: 24px` (min-width tek başına yetmiyordu). Ölçüm: 24 px altı hedef **0**.
- **Durum çubuğu:** ≤1600 px'te uzun teknik not gizlenir (Ayarlar/yardımda durur); ≤1200 px'te çubuk sarar, bekleyen iş ayrıntısı Rapor → Kontrol'de kalır. Masaüstü kabuk kuralı (`.main-area` sabit, paneller kendi kaydırır) korundu.
- **Ölçüm:** 24 görünüm×genişlik hücresinde **0 bulgu** (E:0, U:0, İ:0). Bulgular 18 → **0**.
- **Nöbetçi:** `tasarim-testi` en küçük punto 12 px; `ui-denetim` 0 bulgu; taban boş (yeni bulgu = regresyon).
- **Değişmeyen:** rapor metinleri, üç çıktı, veri modeli, görünür bilgi mimarisi.

## v2.513 — Geri bildirim ve dayanıklılık

**KULLANICI NE GÖRECEK:** **Depolama dolu** veya **kayıt yazılamıyor** uyarılarında artık **“Yeniden dene”** düğmesi var. Sorun sürerken uyarı başarı gibi kapanmaz; yer açıp yeniden denediğinizde kayıt tamamlanır ve üst şeritte **“Kayıt güncel”** görünür. **Geçersiz paket** yüklediğinizde görünür uyarı çıkar ve dosya girişi temizlenir; aynı dosyayı yeniden seçebilirsiniz. **Altı görünümün boş durumu** ölçüldü: her biri neden ve sonraki adımı yazıyor. Görünür tasarım ve rapor çıktıları değişmez.

- **Yeniden deneme:** `#storageRetry` ve `#saveFailureRetry` → `persistNow()`. Hata sürerken şerit açık kalır; başarıda kapanır, `#saveState` “● Kayıt güncel” olur.
- **Geçersiz paket:** `role=alert` toast (“Paketten yükleme başarısız: …”), dosya girişi `value=''` ile temizlenir; yeniden deneme yolu açık.
- **Boş durum:** Özet 1567, Dosya 5421, Deliller 1022, İnceleme 416, Rapor 14756, Süreç 1842 karakter; her görünümde eylem düğmeleri var (15/79/6/3/181/9).
- **Araç:** `tools/ui-denetim.mjs` artık depolama hatasını (IndexedDB yazımını bozarak), yeniden denemeyi, geçersiz paketi ve boş durumları gerçek tarayıcıda sınar.
- **Nöbetçi:** `duzen-testi` 6 yeni kontrol (iki şeritte yeniden dene, `role=alert`, paket/delil hata metinleri).
- **Bulgular:** 18 İ korunur (E:0, U:0).

## v2.512 — Çekmeceler ve diyaloglar klavye ile

**KULLANICI NE GÖRECEK:** **Beş çekmece** (Ayarlar, Çalışma notları, Rapor ayarları, Üst yazı, Bölüm düzenle) artık gerçek birer iletişim kutusu gibi davranıyor: açılınca **odak içeri girer**, **Tab içeride döner**, **Esc kapatır** ve odak **açan düğmeye döner**; çekmece açıkken **arka plan kaymaz**. **16 diyalog** da ad, odak tuzağı, Esc, geri odak ve arka plan kilidi açısından ölçüldü; sorun kalmadı. **Paket yükleme ilerleme penceresi Esc ile kapatılabilir** (işlem arka planda sürer). Görünür tasarım, rapor metinleri ve üç çıktı değişmez.

- **Çekmece katmanı:** `openDrawerLayer` / `closeDrawerLayer`; odak içeri alınır (kapat düğmesi veya ilk alan), kapanınca açan düğmeye döner. Yeniden çizim düğümü değiştirse bile `data-report-edit` kimliğiyle geri odak.
- **Odak tuzağı + Esc:** yakalama fazında tek `keydown`: Tab baş/son arasında döner; Esc açık çekmeceyi kapatır, diğer Esc kısayolları iki kez çalışmaz.
- **Rol ve ad:** beş çekmeceye `role="dialog"` + `aria-modal="true"`; adları vardı.
- **Kaydırma kilidi:** `body.layer-open`; `.main-area` ve aktif görünüm satır içi `overflow:hidden !important` ile kilitlenir (CSS `!important` bütçesi artmaz), kapanınca eski değer geri gelir. Diyaloglar için `open` özniteliği izlenir.
- **İlerleme penceresi:** `cancel` engeli kaldırıldı; Esc pencereyi kapatır, içe aktarma sürer; not metni bunu söyler.
- **Araç:** `tools/ui-denetim.mjs` artık **16 diyalog + 5 çekmeceyi** tek tek açar; ad, odak, 12 Tab tuzağı, Esc, geri odak ve arka plan kaydırmasını ölçer.
- **Nöbetçi:** `duzen-testi` 15, `tasarim-testi` 1 yeni kontrol.
- **Bulgular:** 18 İ korunur; **katman sorunu 0** (E:0, U:0).

## v2.511 — Tablo başlıkları ve rapor yüzeyi

**KULLANICI NE GÖRECEK:** Rapor ve çalışma ekranlarındaki **tablolar ekran okuyucuda doğru okunuyor**: her sütun başlığı hangi sütuna ait olduğunu bildiriyor (`scope="col"`). Bu; rapor önizlemesi, deşifre bölüm tablosu, konuşmacı tablosu, delil doğrulama tablosu ve teslim kontrol tablosu için geçerli. **Görünür tasarım değişmez**; rapor metinleri ve üç çıktı (HTML/DOCX/UDF) aynı kalır. Rapor araç çubuğu, iskelet, A4 önizleme, bölüm düzenleyici, ayarlar, üst yazı ve teslim yüzeyleri dört genişlikte yeniden ölçüldü: taşma ve kırpma yok.

- **F14 — `th scope` (İ):** `assets/app.js` içindeki 22 `<th>` üretim noktasının tamamına `scope="col"` eklendi. Çalışma zamanında Rapor 101, İnceleme 8, Dosya 4, Deliller 4 `scope`'suz başlık → **0**.
- **Rapor yüzeyi:** Araç çubuğu grupları (Belge/Kontrol/Çıktı), iskelet, A4 önizleme, bölüm düzenleyici, ayarlar, üst yazı ve teslim ekranları 1440/1024/720/360'ta ölçüldü; yatay taşma/kırpma **0**.
- **Üç çıktı:** `rapor-tutarlilik-testi` değişmeden geçti (HTML/DOCX/UDF aynı metin); yazdırma/PDF kuralları değişmedi.
- **Nöbetçi:** `duzen-testi` "tablo başlıklarında scope var" kontrolü kazandı.
- **Bulgular:** 38 → **18** (E: 0, U: 0; kalan yalnız F12 yazı boyutu ve F13 dokunma hedefi).

## v2.510 — İnceleme dar ekran ve çip durumu

**KULLANICI NE GÖRECEK:** **360 px'te İnceleme sayfası artık taşmıyor.** Kayıt başlığındaki eylemler (Yeniden çözümle / ＋ Bölüm / Kaldır), kayıt sekmeleri (Deşifre · Konuşmacılar · Ölçümler · Kayıt bilgileri) ve deşifre araç çubuğu alt satıra sarıyor; hiçbir düğme ekran dışında kalmıyor. **Kayıt çipindeki durum metni kesilmiyor**: "İnceleme bekliyor" tam görünür (önceden "İnceleme bekli…" oluyordu). Dört genişlikte (1440/1024/720/360) **tüm görünümlerde yatay taşma ve kırpma yok**. Masaüstü düzeni, rapor metinleri ve üç çıktı değişmez.

- **F4 — 360 px İnceleme taşması (E):** `#view-audio .audio-card-top` `flex-wrap: wrap`, `.audio-actions` tam satır; `.card-tabs` sarar; `.compact-bar` `flex-wrap: wrap; overflow: visible`; araç çubuğu grupları tam satır ve kendi içinde sarar. Ölçüm: 360'ta taşan öğe 5 → **0**; `main-area` 360/360.
- **F10 — çip durumu kesmesi (U):** `.mc-state` `white-space: normal`, `overflow: visible`, `text-overflow: clip`, `overflow-wrap: anywhere`; `.mc-bottom` sarar. Ölçüm: kesik metin 4 → **0**; "İnceleme bekliyor" tam görünür.
- **Ölçüm sonucu:** 24 görünüm×genişlik hücresinin tamamı **✓** (0 px yatay taşma, 0 kırpma, 0 taşan öğe, 0 kesik metin). Kalan bulgular yalnız iyileştirme: 12 px altı yazı (F12), 24 px altı dokunma hedefi (F13), `th scope` (F14).
- **Nöbetçi:** `tasarim-testi` 6 yeni kontrol (kayıt başlığı sarma, araç çubuğu sarma, grup tam satır, sekme sarma, çip kesmemesi).
- **Bulgular:** 47 → **38** (E: 0, U: 0).

## v2.509 — Formlar ve veri girişi

**KULLANICI NE GÖRECEK:** **Dosya sayfası masaüstünde artık kaydırılıyor.** Formun altındaki **Kapsam**, **Fizikî dosya** ve **Arşiv** bölümlerine ulaşılabiliyor (önceden yalnız ilk ~800 px görünüyordu). **360 px'te Dosya formu tek sütuna** iniyor; ekip, kişi ve fizikî dosya alanları sağdan kesilmiyor. **Rapor bölüm onay kutuları** ve **Dosya kişi alanları** ekran okuyucuda adlarıyla okunuyor. Tüm düğmelerde `type="button"` var; form içinde yanlışlıkla sayfa yenilenmez. Masaüstü görünümü, rapor metinleri ve üç çıktı değişmez.

- **F1/F5 — Dosya kaydırma (E):** `#view-case` için masaüstünde (`min-width: 901px`) `overflow-y: auto; overscroll-behavior: contain`. Ölçüm: içerik 6419 px / kap 804 px, tekerlek kaydırıyor (`scrollReachable: true`); 1440/1024/720'de kırpma 0.
- **F3 — 360 px ekip alanları (E):** `#teamList` `grid-template-columns: minmax(0, 1fr)`; `.team-who`/`.team-card`/`.seg-row2`/`.seg-field` `min-width: 0`; `select`/`input` `max-width: 100%`; ≤640 px'te ekip ve **Dosya formu** `.seg-row2` tek sütun. Ölçüm: `#teamList` 304 px, alanlar 278 px — 360'a sığar; taşan öğe 0.
- **F6 — Rapor bölüm onay kutuları (U):** her onay kutusuna `aria-label` (bölüm başlığı). Ölçüm: etiketsiz kontrol 27 → 0.
- **F7 — Dosya kişi alanları (U):** iki kişi kartı üreticisinde kod/etiket/rol/cinsiyet/yaş/not alanlarına `aria-label`. Ölçüm: etiketsiz kontrol 4 → 0.
- **F11 — `button type` (İ):** `index.html` içindeki 72 düğmeye `type="button"` eklendi. Ölçüm: `type`'sız düğme 0.
- **Araç:** `tools/ui-denetim.mjs` artık `overflow:auto` ile kaydırılan uzun görünümleri de denetler (`viewScroll`/`mainScroll`); stil kaydırma diyorsa tekerlek denemesi gerekmez.
- **Nöbetçi:** `duzen-testi` 5, `tasarim-testi` 4 yeni kontrol. Bulgular 60 → 47.
- **Kalan:** İnceleme 360 araç taşması ve kayıt çipi kesmesi (F4/F10) → v2.510; `th scope` (F14) → v2.511; yazı/dokunma (F12/F13) → v2.514.

## v2.508 — Kabuk ve gezinme sağlamlaştırma

**KULLANICI NE GÖRECEK:** 360 px genişlikte (dar telefon) **üst şerit ve alt ray artık taşmıyor.** Yardım, odak modu ve ayarlar düğmeleri ekranda kalır; sayfa başlığı kesilmez, gerekirse alt satıra iner; ray düğmeleri daralır. Ekran okuyucu **aktif görünümü “geçerli sayfa”** olarak bildirir. **Sürüm düğmesinde klavye odak halkası** görünür (önceden yalnız renk değişiyordu). Masaüstü (1440/1024/720) görünümü değişmez; rapor metinleri, üç çıktı ve veri modeli değişmez.

- **F2 — 360 px kabuk taşması (E):** Ölçüm (v2.507): üst şerit 442 px, `main-area` `scrollWidth 442 / clientWidth 360`; `#helpBtn`, `#focusModeBtn`, `#topEyebrow` ekran dışında. Düzeltme: `reading-layer.css` sonuna dar ekran kabuk bloğu — `.top-left` sarar, `.top-title h1` `white-space: normal`, `.top-actions` tam satır; `.rail .nav-item` 40 px, `.rail-btn` 30 px; ≤380 px'te 34/28 px. `.rail-nav` yalnız güvenlik ağı olarak yatay kayar. Sonuç: ray 360 px'e tam sığar (262 + 88 + dolgu), `rail-nav` taşmaz, `main-area` 360/360.
- **F8 — `aria-current` (U):** `railButtonHtml` aktif görünüme `aria-current="page"` yazar; `switchView` her geçişte aktif düğmeye ekler, diğerlerinden kaldırır; `index.html` yedek rayında da vardır.
- **F9 — odak halkası (U):** `.rail .version:focus-visible` kuralındaki `outline: none` kaldırıldı; `outline: 2px solid var(--gold)` + `outline-offset: 2px`. Ölçüm: `noRing` 1 → 0.
- **Nöbetçi:** `duzen-testi` üç yeni kontrol (aria-current üretimi, `switchView` güncellemesi, index yedeği); `tasarim-testi` beş yeni kontrol (odak halkası, dar ekran kabuk bloğu, üst şerit sarma, ray ölçüleri, `rail-nav` kaydırma güvenliği).
- **Ölçüm (v2.508):** `node tools/ui-denetim.mjs` → 360 px'te Özet/Deliller/Rapor/Süreç temiz; kalan 360 taşmaları Dosya (F3) ve İnceleme (F4) içeriğidir → v2.509/v2.510. Bulgular 69 → 60.

## v2.507 — UI envanteri ve ölçümü

**KULLANICI NE GÖRECEK:** Görünür ekran değişmez; bu sürüm ölçüm sürümüdür. Arayüzün tamamı ilk kez gerçek tarayıcıda 1440, 1024, 720 ve 360 px genişlikte ölçüldü. Ölçüm üç engelleyen sorun buldu: (1) **Dosya sayfası masaüstünde kaydırılamıyor**, formun altındaki Kapsam, Fizikî dosya ve Arşiv bölümlerine ulaşılamıyor; (2) **360 px'te üst şerit taşıyor**, yardım ve odak düğmeleri ekran dışında kalıyor; (3) 360 px'te Dosya ekip alanları ve İnceleme araçları sağdan kesiliyor. Ayrıca Rapor bölüm onay kutularının 27'si ve Dosya kişi alanlarının 4'ü etiketsiz; aktif görünüm `aria-current` taşımıyor; sürüm düğmesinde odak halkası yok. Düzeltmeler v2.508–v2.516 aşamalarında yapılacak. Rapor metinleri ve üç çıktı değişmedi.

- **Araç:** `tools/ui-denetim.mjs` — statik denetim (yinelenen `id`, `button type`, etiketsiz alan, diyalog adı, `th scope`, pozitif `tabindex`, çift `data-command`, kırık `aria`, `scrollIntoView`) + gerçek Chromium (CDP) ölçümü. `--statik`, `--ekran`, `--json`, `--kati` seçenekleri.
- **Ölçüm:** Demo dosyası uygulama açılmadan IndexedDB'ye tohumlanır; her görünüm dört genişlikte açılır. Yatay taşma, sessiz kırpma, üç nokta ile kesilen metin, görünür alan dışına taşan öğe, 24 px altı hedef, 12 px altı yazı, etiketsiz kontrol, `scope`'suz `th` sayılır.
- **Erişilemezlik ayrımı:** `overflow:hidden` + taşma tek başına kırpma sayılmaz; tekerlek kaydırmıyorsa "erişilemez" (E) sayılır. Dosya sayfası bulgusu bu ayrımla ortaya çıktı.
- **Klavye:** 40 Tab → 25 durak; ekran dışı odak yok; `#helpDialog` adı, odak tuzağı, Esc ve geri odak doğru; `#appVersion` odak halkası eksik.
- **Rapor:** `docs/UI_DENETIMI.md` envanter (20 satır), 14 bulgu (F1–F14), ölçüm matrisi, klavye/katman/bütçe sonuçları ve v2.508+ önceliği.
- **Taban:** `tools/ui-denetim-taban.json` 69 bulgu kimliğini taşır; `--kati` yeni bulgu çıkarsa çıkış 1 verir (v2.516 regresyon kapısı).
- **Değişmeyen:** rapor metinleri, bölüm sırası, üç çıktı eşitliği, veri şeması, görünür tasarım.

## v2.506 — Depolama ve platform adaptörü

**KULLANICI NE GÖRECEK:** Görünür ekran değişmez. Dava verisi, ses dosyaları, dosya indirme, pano ve kota okuma artık tek adaptör katmanından geçer. Tarayıcıda tüm işlemler aynıdır: IndexedDB + localStorage göçü korunur, indirilen dosyalar aynı adla iner, pano ve bildirimler aynı çalışır.

- **Depolama:** `assets/storage/index.js` → `createStorage()`; `readState` (eski localStorage göçü dâhil), `writeState` (null = kaydı sil), `putAsset`/`getAsset`/`deleteAsset`, `estimate`. `app.js` artık doğrudan `indexedDB.open` çağırmaz; `readStoredState`, `persistNow`, `storeBlob`, `readBlob`, `deleteBlob`, `refreshUsage` adaptöre devreder.
- **Platform:** `assets/platform/index.js` → `createPlatform()`; `downloadBlob`, `downloadUrl`, `clipboardWrite`, `notify`, `openExternal`, `pickFiles`, `readFile`. `downloadBlob`, edinim aracı indirmeleri ve iki pano kopyalama yolu adaptöre bağlandı.
- **Göç:** localStorage’daki eski `mihenk.pro.cases.v1` kaydı ilk okumada IndexedDB’ye taşınır ve büyük kopya silinir. Boş taslak yazılmaz; `null` yazımı eski kaydı siler.
- **Test:** `tools/adaptor-testi.mjs` bellek içi backend ile göç/yazma/silme/hatayı ve platformun indirme/pano/bildirim yollarını sınar. `bash tools/test.sh` bu testi de koşar.
- **Değişmeyen:** veri modeli (`schema.js`), rapor metinleri, bölüm sırası, üç çıktı eşitliği.

## v2.505 — Rapor araç çubuğu grupları + Rehber rayı

**KULLANICI NE GÖRECEK:** Rapor ekranının üst araç çubuğu artık üç görünür gruba ayrıldı: **Belge** (Rapor/Üst yazı, Bölümler, Rapor ayarları), **Kontrol** (Düzenle/Kontrol, durum, teslim ve kontrol çipleri) ve **Çıktı** (UDF indir, Belgeler/Teslim, Metinler, Tam ekran, Word). Sol rayda **Rehber** başlığı görünür; Süreç maddesi bu grubun altında kalır. Düğme kimlikleri, olay bağları ve üç rapor çıktısı değişmez.

- **Gruplar:** `report-toolbar-groups` + üç `report-group` (Belge · Kontrol · Çıktı). Grup başlıkları `report-group-label` ile görünür; dar ekranda gruplar alt alta düşer.
- **Belge eylemleri:** `#reportDocActions` (Bölümler, Rapor ayarları) ayrı kapta. Üst yazı modunda `#reportDocActions` ve `#reportOutputGroup` birlikte gizlenir; `#reportToolbarActions` çıktı grubunun içinde kalır.
- **Ray:** `renderRail` rehber grubuna görünür `rail-caption` ekler; statik yedek ray da aynı başlığı taşır. ≤640 px’te başlık gizlenir, düğmeler yatay kalır.
- **Değişmeyen:** rapor metinleri, bölüm sırası, HTML/DOCX/UDF eşitliği, tüm düğme kimlikleri ve olay bağları.
- **Nöbetçi:** `duzen-testi` üç grubu, düğme kimliklerini ve üst yazı gizlemesini; `tasarim-testi` grup başlığı/ayırıcı/dar ekran ve Rehber başlığı stillerini denetler.

## v2.504 — İnceleme: deşifre çalışma alanı

**KULLANICI NE GÖRECEK:** Kayıt listesi ve deşifre editörü artık **İnceleme** sayfasında. İnceleme’nin iki sekmesi var: **Deşifre** (kayıt listesi, oynatıcı, dalga, bölüm listesi, konuşmacı/ölçüm sekmeleri) ve **Sorular** (görevlendirme sorularının cevapları). **Deliller** sayfası yalnız **kaynak ve envanter** sayfası olarak kaldı: fizikî materyal, dijital ortam, UYAP/elle dosya ekleme, edinim aracı, kaynak özeti ve delil envanteri. Kayıt eklemek için Deliller’e, dinlemek ve deşifreyi kontrol etmek için İnceleme’ye gidilir. Veri, deşifre ve üç rapor çıktısı değişmez.

- **Tek ev:** `#audioList` (kayıt listesi), `#audioDetail` (deşifre editörü), `#questionsList` ve soru kancaları `#view-audio` (İnceleme) kabuğuna taşındı; `#sourcesPanel` ve envanter `#view-evidence` (Deliller) kabuğunda kaldı. Hiçbir kimlik çoğaltılmadı.
- **Görünüm kaydı:** `views.js` → `evidence` (Deliller) ve `review` (İnceleme). İnceleme, deşifre yerleşiminin tek kaynağı olan `#view-audio` DOM kimliğini `domId` ile korur; `switchView` görünüm kaydını kullanır.
- **Geriye uyum:** `switchView('audio')` İnceleme’ye, `switchView('questions')` İnceleme + Sorular sekmesine düşer. Eski hazırlık satırları ve rapor “İlgili yeri aç” düğmeleri kırılmaz.
- **Gezinme:** “Ses kaydı yok” ve akışın 2./4. adımı Deliller’e; çözümleme, bölüm, konuşmacı, ölçüm ve soru maddeleri İnceleme’ye gider. Özet’teki “Delil / kayıt ekle” Deliller’i açar.
- **Yerleşim:** Masaüstünde İnceleme üç satırlı ızgara: başlık + sekmeler, kayıt listesi (sol) + deşifre çalışma alanı (sağ). Sorular sekmesi tam genişlik. Deliller’de kaynak paneli kalan yüksekliği alır ve kendi içinde kayar. Dar ekranda tek sütun.
- **Nöbetçi:** `duzen-testi` İnceleme’de kayıt/deşifre/sorular olduğunu ve Deliller’de olmadığını; `tasarim-testi` yeni ızgara satırlarını ve sekme stillerini; `birim` hazırlık hedeflerini denetler. `bash tools/test.sh` yeşil.

## v2.503 — Deliller: kaynaklar ve envanter tek sayfada

**KULLANICI NE GÖRECEK:** Deliller sayfasındaki **“Kaynakları yönet” diyaloğu kaldırıldı.** Fizikî materyal, dijital ortam, UYAP ve elle dosya ekleme, edinim aracı indirmesi, kaynak özeti ve **delil envanteri** artık sayfanın üstündeki **Kaynaklar** panelinde. Kayıt listesi ve seçili kaydın deşifre/ölçüm alanı panelin altında kalır. Kaynak paneli kendi içinde kayar; hiçbir düğme kırpılmaz. Veri, deşifre ve rapor çıktısı değişmez.

- **Tek ev:** `#sourcesDialog` ve `#openSourcesBtn` kaldırıldı; aynı kimlikler (`#sourceSummary`, `#delilInventory`, `#audioInput`, `#uyapImportBtn`, `#importDelilBtn`, `#downloadToolBtn`, `#importDelilInput`) `#sourcesPanel` içinde korunur. `sourcesDialogClose` çağrıları temizlendi.
- **Yerleşim:** Masaüstünde `grid-template-rows: auto minmax(0, 1fr)`; kaynak paneli tam genişlik 1. satır, kayıt listesi + detay 2. satır. Kaynak paneli `max-height: 42vh` + `overflow:auto` ile kendi içinde kayar.
- **Kaynak şeridi:** Diyalogda iki sütun sığıyordu; sayfada `auto-fit` + tam genişlik özet boş izleri çökertmiyordu. `assets/shell.css` içinde sabit iki eşit sütun; ≤720 px tek sütun.
- **Davranış:** Dosya seçme, sürükle-bırak, UYAP, delil paketi ve araç indirme aynı; paket fizikî kaleme otomatik bağlanır, aynı cihaz iki kez yazılmaz. Sessiz hata yok.
- **Nöbetçi:** `duzen-testi` diyaloğun kaldırıldığını ve panelin sayfada olduğunu; `tasarim-testi` ızgara satırlarını ve kırpmasız kaydırmayı; `birim` kaynak kancalarını ve kaynak özetini denetler.

## v2.502 — Dosya sayfası: form çekmeceden sayfaya

**KULLANICI NE GÖRECEK:** Dosya bilgileri artık sağdaki **dar çekmecede değil**, kendi sayfasında **tam genişlikte** düzenlenir. Sayfa üstündeki bölüm düğmeleriyle **Künye · Görev · Taraflar · Bilirkişi · Ekip · Kişiler · Kapsam · Fizikî dosya · Arşiv** bölümlerine gidilir. **Görevlendirme kapsamı İnceleme’den Dosya’ya** taşındı; İnceleme’de yalnız sorular ve yöntem yönlendirmesi kaldı. Dosya’daki teslim/eksik özetleri kaldırıldı; bunlar Özet ve Rapor kontrolünde. Veri, deşifre ve rapor çıktısı değişmez.

- **Form tek evde:** Eski `#caseDrawer` kaldırıldı; form `#caseFormTemplate` içinde tutulur ve Dosya sayfasına **bir kez** klonlanır. Böylece her tuş vuruşunda form yeniden çizilmez; odak korunur.
- **Bölüm navı:** `caseSectionNavHtml` + `scrollToCaseSection`; yapışkan nav, bölüm başlığını görünür alana getirir.
- **Kapsam:** `assignmentScope` artık `CASE_FIELDS` içinde; Dosya formunda düzenlenir. Kapsam kartı salt okunur özet + kapsam yazıları/risk notları olarak sayfanın altında kalır.
- **Tek kaynak:** Dosya formu için `populateCaseForm`/`readCaseForm` aynı alan kimliklerini kullanır; `#casePageBody` delegasyonu form olaylarını karşılar.
- **Eski kapılar:** `setCaseDrawer(true)` artık Dosya sayfasına yönlenir; künye, fizikî dosya, hazırlık “git” ve süreç adımları aynı sayfaya odaklanır.
- **İnceleme:** Kapsam sekmesi kaldırıldı; Cevaplanacak sorular (01) ve Yöntem (02) kaldı.
- **Nöbetçi:** `duzen-testi` ve `tasarim-testi`; çekmecesizlik, form şablonu, tek `assignmentScope`, bölüm navı ve kapsam odağını denetler.

## v2.501 — Tek Dosya menüsü

**KULLANICI NE GÖRECEK:** Üst şeritteki “Paketten yükle / Paket oluştur / Birleştir / Arşiv” düğmeleri tek **Dosya ▾** menüsünde toplandı. Dosya seçici ve künye (✎) düğmesi yerinde. Menü klavyeyle açılır, ok tuşlarıyla gezer, Esc ile kapanır; dışarı tıklama kapatır. İşlevler ve veri aynı; rapor çıktısı değişmez.

- **Menü:** `#fileMenuBtn` + `#fileMenu`; `aria-haspopup="menu"`, `aria-expanded`, `role="menu"/"menuitem"`.
- **Tek ev:** Yeni dosya, paketten yükle, paket oluştur, birleştir ve arşiv aynı kapta; üst şeritte dağınık paket düğmesi kalmadı.
- **Kimlik korunur:** `newCaseBtn`, `importProjectBtn`, `exportProjectBtn`, `mergeProjectBtn`, `archiveBtn` aynı kimlik ve olay bağlarıyla menüye taşındı; testler ve davranış değişmedi.
- **Klavye:** Enter/Space ile açılır; ArrowUp/Down/Home/End gezer; Esc kapatıp odağı düğmeye döndürür.
- **Stil:** `assets/shell.css` içinde `.file-menu*`; `hidden` durumunda çizilmez.
- **Nöbetçi:** `duzen-testi` menü kabını, eylemlerin menüde olduğunu, üst şeritte dağınık düğme kalmadığını ve klavye kodunu denetler.

## v2.500 — Görünüm ve komut kaydı

**KULLANICI NE GÖRECEK:** Ana gezinme artık tek kaynaktan geliyor. “Süreç” çalışma alanlarının altındaki **Rehber** grubuna taşındı; ray beş çalışma alanı + bir rehber olarak ayrıldı. Üst şeritteki `01 / AKIS`, `02 / AKIS` gibi sabit numaralar kalktı; sayfa adları sadeleşti. Görünür rapor çıktısı, veri ve üç çıktı eşitliği değişmedi.

- **Görünüm kaydı:** `assets/views.js`; ray etiketi, ikon, sıra, grup, sayfa başlığı ve üst etiket tek yerde. `renderRail()` rayı bu kayıttan çizer; `index.html` düğmeleri JS yüklenmezse yedektir.
- **Komut kaydı:** `assets/commands.js`; görünüm ve dosya eylemleri kimlik + etiket + kısayol + kararlı DOM hedefiyle tanımlı. Görünüm komutları tek tıklama yoluna bağlandı.
- **Numara düzeltmesi:** `switchView` sabit etiket/numara tablosu kaldırıldı; numara yalnız süreç aşamalarında (1–8) kaldı.
- **Kabuk katmanı:** `assets/shell.css`; ray grupları ve ayırıcı. Yükleme sırası tokens → app → shell → reading-layer.
- **Nöbetçi:** yeni `tools/duzen-testi.mjs` ray/görünüm/komut eşitliğini, yinelenen DOM kimliğini ve yükleme sırasını denetler. `surum-testi` yeni modül importlarını ve beş `?v=` parametresini de doğrular.
- **Sınır:** Sayfa içeriklerinin taşınması (Dosya formu, Deliller/İnceleme ayrımı) sonraki sürümlerdedir; bu sürüm yalnız kabuğu ve tek kaynağı kurar.

## v2.499 — Edinim 0.2.2 (USB VID/PID)

**KULLANICI NE GÖRECEK:** Native edinme aracı USB VID/PID bilgisini de okur (seri numarası eşleşmesiyle); okuyamazsa **boş bırakır**, uydurmaz. İndirme bağlantısı `latest` olduğu için “Edinim 0.2.2'yi indir” güncel paketi getirir; eski PowerShell 1.6 yedek düğmede durur.

- **Araç:** `azmisahin-gov/edinim` v0.2.2; SetupAPI ile USB VID/PID.
- **Rapor:** VID/PID varsa cihaz hücresinde `model · VID 0781 · PID 5567` görünür.
- **Sınır:** seri numarası bildirmeyen aygıtta VID/PID boş kalır; Tier 2 hâlâ yok.

## v2.498 — Edinim 0.2 (native) indirme

**KULLANICI NE GÖRECEK:** “Edinim 0.2'yi indir” düğmesi yeni **native** Windows aracını (`edinim.exe` + `BASLAT.bat`) GitHub Release'ten indirir. Eski PowerShell aracı **“Eski araç (1.6)”** düğmesinde yedek olarak durur. Yeni araç Tier 1 (mantıksal kopya) yapar; `delil.json` v1 uyumludur.

- **Yeni araç:** `azmisahin-gov/edinim` v0.2.1; sürücü seçimi, salt-okunur doğrulama, dosya kopyası, SHA-256, `delil.v2.json` + `delil.json` + `disk.json` + ZIP.
- **İndirme:** `releases/latest/download/akis-edinim-win.zip`; sürüm sabittir, araç yönetici iznini kendisi ister.
- **Yedek:** eski PowerShell 1.6 indirmesi korunur; yeni araç sorun çıkarırsa kullanılabilir.
- **Sınır:** yeni araç henüz Tier 2 (tam imaj) yapmaz; gerçek USB saha testi kullanıcıda.

## v2.497 — Edinme aracı 1.6 (kendini yükseltir, hata penceresi)

**KULLANICI NE GÖRECEK:** İndirilen zip artık sürümlüdür: `akis-edinme-araci-1.6.zip`. Araç yönetici iznini **kendisi** ister; boşluklu/parantezli klasör adları bozulmaz. Bir hata olursa pencere kapanmaz: **hata penceresi** çıkar ve masaüstüne `AKIS-Edinim-Hata-*.txt` yazılır. Başlangıç izi `%TEMP%\akis-edinim-baslatma.log` dosyasındadır.

- **Yükseltme:** `BASLAT.bat` normal pencerede başlatır; `edinme.ps1` yönetici değilse kendini `-File "<tam yol>"` ile yükseltir.
- **Görünürlük:** pencere başlığı ve banner sürümü gösterir; zip adı sürümlüdür (eski zip karışmaz).
- **Hata:** Windows Forms MessageBox + hata dosyası + `delil.log`; pencere kapanıp hata kaybolmaz.
- **Test:** Windows Server 2022 + Windows PowerShell 5.1 üzerinde ayrıştırma, simülasyon, boşluklu klasör ve hata yolu çalıştırıldı.
- **Sınır:** VID/PID okunamazsa edinme durmaz; kimlik boş kalır.

## v2.496 — Edinme aracı 1.5 (sağlam başlatma)

**KULLANICI NE GÖRECEK:** 1.4'te “Başlasın mı?” onayından sonra pencere kapanıyordu. 1.5'te USB kimliği okunamasa bile **edinme devam eder**; kimlik boş kalır. Bir hata olursa pencere kapanmaz: masaüstüne `AKIS-Edinim-Hata-*.txt` yazılır ve kapatmak için Enter beklenir.

- **Kök neden:** USB kimliği adımı 1.4'te edinmenin kritik yolundaydı; hata pencereyi kapatıyordu.
- **Araç:** `edinme.ps1` 1.5; kimlik okuma isteğe bağlı ve hataya dayanıklı.
- **Yol:** yalnız `Win32_DiskDrive` + USB üst öğe zinciri; `Get-Disk.Path` ve `Get-Command` kullanılmaz.
- **Hata görünürlüğü:** hata dosyası + Enter beklemesi; `delil.log` yine yazılır.
- **Sınır:** VID/PID okunamazsa rapor cihaz hücresinde görünmez; uydurulmaz.

## v2.495 — USB VID/PID

**KULLANICI NE GÖRECEK:** Bazı USB bellekler model olarak “VendorCo ProductCode” gibi yer tutucu ad bildirir; birim etiketi de boş olabilir. Edinim aracı artık cihazın USB kimliğini (VID/PID) okuyup pakete yazar. Raporun “Delil edinme ve doğrulama” tablosunda cihaz hücresi `VendorCo ProductCode · VID 0781 · PID 5567` biçiminde görünür. Kimlik okunamazsa **hiç yazılmaz**; uydurulmaz.

- **Araç:** `edinme.ps1` 1.4; VID/PID diskin USB üst öğesinden okunur, okunamazsa boş kalır.
- **Paket:** `delil.json` ve `disk.json` içinde `device.vid` / `device.pid` (dört haneli onaltılık).
- **Rapor:** cihaz hücresi model + VID/PID; etiket ve seri ayrı sütunlarda kalır; üç çıktı aynı metni üretir.
- **Panel:** “Delil edinme (paket beyanı)” panelinde ortam satırında görünür.
- **Sınır:** VID/PID cihaz modelini gösterir; tek başına adli kimlik kanıtı değildir. Etiket/seri okunamıyorsa “—” kalır.

## v2.494 — Ön envanter / tespit tutanağı

**KULLANICI NE GÖRECEK:** Dosya → Kapsam ve sınırlar → “Kapsam yazıları” içinde **Ön envanter / tespit tutanağı** satırı var. Belge; dosya türü, sayı, boyut ve SHA-256 listesini, incelenmeyen dosyaları ve **hangi uzmanlık alanlarının gerekebileceğini** gösterir. UDF/DOCX indirilir veya önizlenir. Belge **bilirkişi raporu değildir**; dosya içeriğinin adli değerlendirmesi yapılmamıştır.

- **Yönlendirme:** ses → 56.12; video ses → 56.12; video görüntü/resim → 56.11/18.06; diğer dijital veri → 18.07/56.20; belge → niteliğine göre. Kesin alan bölge kurulunun güncel listesine göre belirlenir.
- **Sınır:** envanter ≠ adli inceleme; SHA-256 bütünlük izidir; yönlendirme öneridir.
- **Kayıt:** oluşturma tarihi/biçimi Kapsam kartında ve işlem günlüğünde.

## v2.493 — Kapsam yazısı önizleme ve kayıt

**KULLANICI NE GÖRECEK:** Kapsam yazılarında **Önizle** düğmesi var; yazıyı UDF/DOCX indirmeden önce ekranda görürsünüz. Yazı oluşturulunca Kapsam kartında **“Son oluşturma: tarih · UDF/DOCX”** yazar. Kayıt dosyanın işlem günlüğüne de yazılır.

- **Önizleme:** yazı kâğıdı aynı üst yazı düzeninde açılır; çıktı üretmez.
- **Kayıt:** hangi yazı, hangi biçimde, ne zaman; son 20 kayıt dosyada.
- **Sınır:** kayıt rapora girmez; yazı hukuki görüş değildir.

## v2.492 — Risk ve mevzuat izi

**KULLANICI NE GÖRECEK:** Dosya → Kapsam ve sınırlar kartında **“Disiplin riski”** kutusu ve **“Risk ve mevzuat notları”** açılır. Alan dışı iş kabulünün disiplin yaptırımına yol açabileceği (Yönetmelik m. 48/62; resmî örnek 2020/17), kendi sicil/kodunun doğrulanması (60.14 / 58.14 / 56.12), **SEGBİS** dışlaması ve **bir hafta** içinde bildirim kuralı (m. 11/2 ve 53/1) yazar. Kapsam dışı bildirim yazısına bir hafta kuralı eklendi. Raporun görevlendirme bölümünde koşullu **kapsam yorumu** çıkar. `BILIRKISILIK_CERCEVESI.md` doğrulanmış resmî kaynaklarla güncellendi.

- **Kapsam kartı:** risk kutusu + mevzuat notları; rapora girmez.
- **Yazı:** kapsam dışı bildirimde bir hafta kuralı.
- **Rapor:** görev metninde görüntü/resim veya dosyada video/resim varsa kapsam yorumu.
- **Belge:** 56.12/56.11/18.06 sınırı, doğrulanmış usul atıfları ve kaynaklar.

## v2.491 — Kapsam yazıları: netleştirme ve kapsam dışı bildirim

**KULLANICI NE GÖRECEK:** Dosya → Kapsam ve sınırlar kartında “Kapsam yazıları (mahkemeye)” bölümü açıldı. İki yazı **UDF** veya **DOCX** indirilebilir: **Kapsam netleştirme talebi** ve **Kapsam dışı bildirim ve uzman talebi**. Görevlendirme metni yazıya aynen girer; 6754 m. 3/6 ve Yönetmelik m. 51’e dayanır. Yazılar rapora girmez; bilirkişi beyanıdır, hukuki görüş değildir.

- **Netleştirme:** ses mi, video ses kanalı mı/görüntü mü, resim içeriği mi? üç sorusu.
- **Kapsam dışı:** görüntü/resim için 56.11/18.06 uzmanı talebi.
- **Ek yok:** yazılarda rapor eki/EK-1 başlığı basılmaz.
- **Sınır:** üretim yalnız UDF/DOCX; UYAP gönderimi ve e-imza yok.

## v2.490 — Kapsam ve sınırlılık

**KULLANICI NE GÖRECEK:** Dosya sayfasına **Kapsam ve sınırlar** kartı geldi: ses/video/resim/diğer sayıları, görevlendirme metni (aynen), kapsam uyarısı ve **56.12 / 56.11 / 18.06** sınır tablosu. Rapor “Teknik sınırlılıklar” bölümüne **kapsam paragrafı**, “Dosya teknik envanteri”ne **İncelenmeyen dosyalar** tablosu, “Bütünlük” bölümüne **SHA-256 bütünlük notu** otomatik girer. Video için “yalnız ses kanalı çözümlendi; görüntü incelenmedi”, resimler için “içerik incelemesi yapılmadı” yazar.

- **Kapsam kartı:** sayılar + aynen görevlendirme metni + uyarı + sınır tablosu.
- **Uyarı:** “görüntü, resim, kişi/nesne tespiti, montaj” ifadeleri; engellemez, sınırı gösterir.
- **Rapor:** kapsam paragrafı + incelenmeyen dosyalar tablosu + SHA-256 notu; üç çıktı aynı.
- **Sınır:** görüntü/resim analizi eklenmez; hukuki nitelendirme yok.

## v2.489 — Edinim paketi yüklenirken ilerleme görünür

**KULLANICI NE GÖRECEK:** “Delil paketi yükle” artık sessiz çalışmıyor. Paket açılırken, manifesto okunurken, her dosyanın SHA-256 özeti hesaplanırken ve kayıtlar oluşturulurken bir **ilerleme penceresi** fazı, o anki dosyayı ve **n / N** sayacını gösterir. Yüzde çubuğu gerçek sayımdan gelir. İş bitince pencere kapanır ve doğrulama sonucu açılır.

- **Fazlar:** paket açılıyor · manifesto okunuyor · dosyalar doğrulanıyor · kayıtlar oluşturuluyor · kaydediliyor.
- **Gösterge:** faz metni, dönen halka, yüzde çubuğu, sayaç ve dosya adı; uydurma yüzde yok.
- **Davranış:** pencere iş sürerken Esc ile kapanmaz; hata olursa kapanır ve hata görünür.
- **Sınır:** doğrulama kuralları ve rapor metni değişmez.

## v2.488 — Arşivli dosya artık çalışma dosyası olmuyor

**KULLANICI NE GÖRECEK:** Bir dosyayı arşivledikten sonra Özet, Dosya, Deliller, Süreç ve Rapor ekranları artık o dosyanın verilerini göstermiyor. Depoda yalnız arşivli dosya kalsa bile uygulama boş bir çalışma alanı açar; arşivli veri “Arşiv (N)” penceresinde durur ve “Geri al” ile çalışma alanına döner.

- **Kök neden:** boş yeni dosya kayda yazılmadığı için yeniden açılışta depoda yalnız arşivli dosya kalıyor ve aktif dosya o oluyordu.
- **Düzeltme:** `pickActiveCase` yalnız görünür dosyayı seçer; görünür dosya yoksa `ensureActiveCase` boş çalışma alanı açar. Yükleme, geri alma, içe aktarma, birleştirme, test kaldırma ve kalıcı silme yolları aynı kurala bağlandı.
- **Sınır:** veri silinmez; arşivden geri alınca dosya yeniden aktif olur.

## v2.487 — Süreç haritası: kaydırma ve eski dosya düzeltmesi

**KULLANICI NE GÖRECEK:** Süreç sayfası artık ekrana sığmadığında **kendi içinde kayıyor**; 8. aşamaya kadar inilebiliyor. Yeni dosya açtığınızda veya eski dosyayı arşivlediğinizde harita **o anki dosyadan** yeniden çiziliyor; önceki dosyanın “2/8, Hazır, Üst yazı hazır” gibi durumları ekranda kalmıyor. Arşivli dosya hiçbir koşulda süreç haritasında gösterilmiyor.

- **Kaydırma:** `#view-process` kendi kaydırma alanıdır; öğeler sıkışmaz, alt aşamalar erişilir.
- **Eski dosya:** görünüm her açılışta yeniden çizilir; arşivli dosya atlanır.
- **Sınır:** veri, rapor ve üç çıktı değişmez; yalnız çalışma ekranı.

## v2.486 — Bilirkişi süreç haritası

**KULLANICI NE GÖRECEK:** Soldaki raya **Süreç** eklendi. Görevlendirme haberinden rapor teslimine kadar sekiz aşama tek sayfada görünüyor; her aşamada **ne yapılır**, **hangi belge doğar** ve **hangi kapıda durulur** yazıyor. Özet ekranındaki **Harita →** düğmesi de bu sayfayı açar. Üstteki **ŞİMDİ** kartı ilk tamamlanmamış aşamayı söyler ve tek tıkla ilgili ekrana götürür. Durumlar veriden hesaplanır; harita **rapora girmez**.

- **Yer:** ray → Süreç; Özet → “Harita →”.
- **Aşamalar:** künye/görev · fizikî teslim/UYAP · açma/sayım · delil edinme/bütünlük · çözümleme/kontrol · ölçüm/cevap/rapor · üst yazı/teslim · iade/arşiv.
- **Her aşama:** “Ne yapılır” listesi · çıktı belgesi · karar kapısı (dikkat).
- **Dikey şeritler:** zincirleme muhafaza · süre · gizlilik/KVKK · kalite kontrol.
- **Sınır:** çalışma rehberidir; rapora ve üç çıktıya girmez; durum `flowSteps`'ten gelir.

## v2.485 — Dizin ağacı: kısa kök ve monospace

**KULLANICI NE GÖRECEK:** Dosya teknik envanterindeki ağacın kök satırı kısaldı: **“■ Dijital ortam 1 · Kingston DataTraveler 2.0”**. Seri no, boyut, alınma tarihi ve fizikî kalem bağı yalnız üstteki **“Dijital ortamlar”** tablosunda kalır; ağaçta tekrar edilmez. Ağaç satırları DOCX ve UDF çıktısında **Courier New** ile yazılır; `├─`, `└─`, `│` dalları hizalı görünür.

- **Kök:** dijital ortam numarası + model/etiket; tam künye tabloda.
- **DOCX/UDF:** ağaç satırları monospace; HTML zaten monospace.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız gösterim.

## v2.484 — Kapsam sınırları, hukuki dayanak ve dosya ağacı

**KULLANICI NE GÖRECEK:** “Ses seviyesi ve kırpılma ölçümü” artık bunun **deşifre güvenilirliğine destek verisi** olduğunu, ayrı bir akustik/teknik bilirkişilik değerlendirmesi, kalibre edilmiş dB SPL ölçümü, kayıt zinciri analizi veya montaj tespiti olmadığını açıkça söyler; görevlendirme yalnız deşifre ise bölüm kapatılabilir. “Hukuki ve yöntemsel dayanaklar” bölümü boş bir savunma cümlesi yerine beş paragraflık bir çerçeve verir: genel kanunlar, resmî rehberler, 56.12 alt uzmanlık tanımı, zorunluluk/yöntemsel tercih ayrımı ve uluslararası standartların yalnız gerçekten kullanıldıysa künyesiyle yazılması. Dosya teknik envanterindeki dizin ağacı artık `├─`, `└─`, `│` bağlantılarıyla gerçek ağaç gibi görünür.

- **Düzey bölümü:** destek verisi; ayrı bilirkişilik/montaj/kalibre iddiası değil; isteğe bağlı kapatılabilir.
- **Hukuki dayanak:** 6754, 5271, 6100, 6698, 5237 sayılı kanunlar; Adalet Bakanlığı resmî rehberi ve alt uzmanlık listesi; KVKK özel nitelikli veri rehberi; hukuki nitelendirme yapılmaz.
- **Zorunluluk ayrımı:** temel yükümlülükler ile milisaniye zaman damgası, SHA-256, iki aşamalı dinleme, ikinci kişi kontrolü gibi yöntemsel tercihler ayrılır; yapılmayan iş yapılmış gibi yazılmaz.
- **Ağaç:** gerçek dallar; HTML’de monospace, DOCX/UDF’te okunur bağlantılar.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız metin/kapsam ve gösterim.

## v2.483 — Okuma metni daha okunaklı

**KULLANICI NE GÖRECEK:** “Okuma metni” artık her konuşmacı bloğunda “S1 · Kiracı · 1 bölüm · Onaylandı” gibi ayrıntıyı tekrarlamıyor. Blok başlığı sade: **konuşmacı adı**; 1’den çok bölüm varsa **“2 bölüm”**; yalnız onaylı değilse **“Anlaşılmadı / Belirsiz okuma / İnceleme bekliyor”** yazıyor. Onaylı bölümlerde durum etiketi basılmıyor. Zaman aralıkları isteğe bağlı: **Rapor → Ayarlar → Rapora giren içerik → “Okuma metninde zaman aralıkları”** (varsayılan kapalı). Ayrıntılı zaman/onay tablosu Bulgular bölümünde kalır.

- **Başlık:** konuşmacı + (isteğe bağlı zaman) + (1’den çoksa bölüm sayısı) + yalnız onaylı değilse durum.
- **Metin:** ayrı paragraf, satır aralığı ve iki yana yaslama; başlık/metin ayrı.
- **Ayar:** `report.readingTime`; üç çıktı aynı kuralı kullanır.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız okuma metni görünümü.

## v2.482 — Dosya zamanları edinmede; 0 bayt kayıt kompakt

**KULLANICI NE GÖRECEK:** “Ortamdan gözlenen dosya zamanları” tablosu artık **Kayıt kökeni** bölümünde değil, **Delil edinme ve doğrulama** bölümünde. Çünkü bu değerler edinme sırasında okunan gözlemlerdir; köken/teslim bilgisiyle karışmaz. Ayrıca 0 bayt/okunamayan kayıt, bulgularda boş bir “Süre · Biçim · Deşifre bölümü: 0” kaydı açmaz; bulguların sonunda **“İncelenemeyen kayıtlar”** tablosunda tek satır neden yazar. Kayıt yine Dosya teknik envanterinde ve teknik sınırlılıklarda görünür.

- **Dosya zamanları:** Delil edinme bölümünde; yalnız dosya zamanı varsa da bölüm çizilir.
- **0 bayt/okunamayan kayıt:** bulgularda tam kayıt bölümü yok; “İncelenemeyen kayıtlar” tablosunda KAYIT + neden.
- **Gizleme yok:** kayıt envanterde ve sınırlılıklarda kalır; yalnız gereksiz boş bölüm açmaz.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız gösterim yeri.

## v2.481 — Yöntem: yöntem · bilimsel dayanak · teknik dayanak

**KULLANICI NE GÖRECEK:** “İnceleme yöntemi, bilimsel ve teknik dayanaklar” başlığı artık üç parçayı da açıkça yanıtlar. Varsayılan metin üç alt başlıklıdır: **İnceleme yöntemi**, **Bilimsel dayanak**, **Teknik dayanak**. “Taslak oluştur” bu üç parçayı korur ve ilk paragrafa dosyadaki gerçek kayıt/bölüm sayısını yazar; uydurma ölçüm veya mevzuat künyesi eklemez.

- **Yöntem:** dinleme, zaman damgalı deşifre, konuşmacı etiketleme, insan kontrolü, tahmin yasağı.
- **Bilimsel dayanak:** doğrudan dinleme + kayıtla karşılaştırma; kimlik tespiti değildir; belirsizlik gizlenmez; tek otomatik çıktıya dayanılmaz.
- **Teknik dayanak:** teknik özellikler/orijinalin korunması/SHA-256 ilgili bölümlerde; otomatik çözümleme yalnız ön taslak; ölçülmeyen değer yazılmaz.
- **Taslak:** “2 ses kaydı ve 3 bölümü ayrı ayrı dinledim” gibi gerçek sayı; kayıt yoksa varsayılan metin.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız yöntem metni.

## v2.480 — Yöntem metni: daraltıldı ve varsayılan uyarısı

**KULLANICI NE GÖRECEK:** İnceleme yöntemi varsayılan metni artık yalnız yöntemi anlatır: dinleme, deşifre, konuşmacı etiketleme, kontrol ve tahmin yasağı. Dosya teknik özellikleri, orijinalin korunması ve SHA-256 için “ilgili bölümlerde gösterilmiştir” atfı verilir. Rapor hazırlığında “Varsayılan yöntem metni kullanılıyor” maddesi çıkar; yöntemi kendi incelemenize göre doğrulamanız/düzenlemeniz istenir. Eski varsayılan metni taşıyan dosyalar yeni metne bir kez çevrilir; bilirkişinin kendi yazdığı metne dokunulmaz.

- **Metin:** “ayrı ayrı dinledim / deşifre metnini oluşturdum”; yapılmamış işi yapılmış gibi söyleyen “kontrolü tamamlanmamış bölümleri belirttim” yerine **koşullu** “Kontrol edilmemiş bölüm varsa…”.
- **Atıf:** teknik özellik/orijinalin korunması/SHA-256 ilgili bölümlerde; yöntemde ayrıntı tekrarı yok.
- **Hazırlık:** `method` maddesi (uzman); “git” bölüm düzenleyiciyi açar.
- **Göç:** v2.474 varsayılanı `PREV_DEFAULT_METHOD_V2` ile yeni metne çevrilir.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız varsayılan metin ve denetim.

## v2.479 — Kurum profili ve üst yazı dili

**KULLANICI NE GÖRECEK:** Mahkeme dışı bir kurum/şirket için rapor hazırlarken üst yazı artık “Mahkemenizin…” demiyor; “Kurumunuzun talebi kapsamında hazırlanan teknik inceleme raporu EK-1 olarak sunulmaktadır.” yazıyor. Konu “Teknik İnceleme Raporunun Sunulması”, EK-1 etiketi “Teknik İnceleme Raporu”, ilgi satırı “Kurumunuzun … tarihli talep yazısı” olur. Künyede raporun sunulduğu kurum ile talep eden aynı ise aynı ad iki kez yazılmaz; tek satır + “Raporun sunulduğu kurum aynı zamanda talebi yapan taraftır.” notu düşülür.

- **Merci etiketi:** kurumda “Raporun Sunulacağı Kurum / Kuruluş”.
- **Eksik alan:** “Kurum / Kuruluş adı girilmedi”, “Referans numarası girilmedi”.
- **Muhatap:** nokta ile biten kısaltmada (A.Ş., Ltd. Şti.) otomatik yönelme eki yapılmaz; resmî makam satırı “Muhatap” alanına yazılır.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız etiket ve üst yazı metni.

## v2.478 — Maddi unsurlar: yalnız fizikî teslim; dijital içerik envanterde

**KULLANICI NE GÖRECEK:** “Bilirkişiden gözlemlenmesi ve incelenmesi istenen maddi unsurlar” bölümü artık yalnız **fizikî teslimi** anlatır: fizikî dosya ve kalem türü, etiket, seri no, kapasite, mühür, durum. Aynı seri/kapasitenin “edinim” satırında tekrarı bitti; dijital içerik ve `KAYIT-01…` bağları bu bölümden çıktı. Dijital ortamların içeriği, dosya/ses sayısı, boyutu ve ilgili kayıtları artık **Dosya teknik envanteri** bölümündeki “Dijital ortamlar” tablosunda gösterilir.

- **Maddi unsurlar:** fizikî dosya + kalem listesi; `→ edinim`, `→ içerik`, `→ ilgili kayıt` satırları yok.
- **Dosya teknik envanteri:** “Dijital ortamlar” tablosu (ORTAM · DOSYA · SES · BOYUT · İLGİLİ KAYIT); fizikî kalemle eşleşen ortamda model/seri tekrar edilmez, “fizikî kalem 1” atfı verilir.
- **Atıf:** Maddi unsurlar bölümünde dijital içerik ve kayıt bağının Dosya teknik envanteri bölümünde olduğu yazar.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız gösterim yeri ve tekrar.

## v2.477 — Gerekçeli sonuç ve kontrol özeti dili

**KULLANICI NE GÖRECEK:** Gerekçeli sonuç ve bulgular girişindeki “Bölümlerin 23 tanesi onaylanmış, 0 tanesi anlaşılmadı…” gibi makine dili kalktı. Artık yalnız gerçekleşen durumlar yazılır: “Bölümlerin tamamı dinlenerek incelenmiştir.” veya “21 bölüm dinlenerek incelenmiştir; 2 bölüm anlaşılmadı olarak işaretlenmiştir.” Otomatik çözümleme taslağı kalan bölümler ayrıca söylenir. Tam kapsamda “Ses kapsamı %100” yerine “Sesin tamamı bölümlere ayrılmıştır.” yazar.

- **Sıfır sayım yok:** “0 tanesi belirsiz” gibi ifadeler basılmaz.
- **Dil:** “onaylandı” yerine rapor bağlamında “dinlenerek incelenmiştir”; “kontrol bekliyor” yerine “inceleme beklemektedir”.
- **Makine taslağı:** `machine` durumundaki bölüm “otomatik çözümleme taslağı olup henüz incelenmemiştir” diye yazılır; “tamamı incelendi” yanılgısı biter.
- **Kapsam:** tam kapsamda doğal cümle; eksik kapsamda yüzde + aralık sayısı.
- **Kapanış:** “Bu tespitler, yukarıda açıklanan yöntem ve ölçümlere dayanmaktadır.”
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız rapor metni.

## v2.476 — Buton etiketi: “Bölüm ekle”

**KULLANICI NE GÖRECEK:** Kapsam boşluğu satırındaki ve sürüm notundaki “＋ Bölüm” etiketi **“Bölüm ekle”** oldu. Bazı yazı tiplerinde `＋` işareti kutu olarak görünüyordu; düz metin her yerde okunur. Davranış ve rapor değişmez.

- **Etiket:** kapsam paneli düğmesi + sürüm notu + belge metni.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez.

## v2.475 — Kapsam boşluğu: sessiz “Git” yok, isteğe bağlı bölüm

**KULLANICI NE GÖRECEK:** Deşifredeki “Kapsam %51 · 7 boşluk” panelinde her boşluk satırında artık **Git**, **Dinle** ve **Bölüm ekle** var. **Git** oynatıcıyı aralığın başına getirir; ses yüklenmemişse sessiz kalmaz, nedenini söyler. **Dinle** aralığın ilk 4 saniyesini (en az 0,6 sn) dinletip durur. **Bölüm ekle** yalnız sizin isteğinizle boş bir deşifre bölümü oluşturur; metin uydurulmaz, dinleyip siz yazarsınız veya `[sessizlik]` etiketlersiniz. Boşluklar otomatik bölünmez; “konuşma yok” sayılmaz.

- **Git:** hata durumunda `role=alert` bildirim; sessiz `false` yok.
- **Dinle:** 4 sn önizleme; oynatma engellenirse açıklama.
- **Bölüm:** aralık süreye göre kırpılır, sıralı eklenir, geri alınabilir (`Ctrl+Z`).
- **Rapor:** değişmez; kapsam toplamı ve bölümlenmemiş aralık sayısı aynı kalır.
- **Sınır:** Otomatik bölümleme YOK; boşluk “konuşma yok” demek değildir.

## v2.474 — Çözümleme uyarıları türlere ayrıldı; rapor dili resmîleşti

**KULLANICI NE GÖRECEK:** “Bazı bölümlerde konuşma içeriğini güvenilir biçimde belirlemeye elverişli olmayan metinler…” uyarısı artık her durumda çıkmaz. 0 bayt/bozuk dosyada “deşifre oluşturulamadı”, model yüklenemediğinde “otomatik çözümleme yürütülemedi”, dolgu/boş metinde “güvenilir konuşma metni elde edilemedi” ayrı ayrı söylenir. Rapor içindeki ham teknik hata cümleleri (“Çözümleme sırasında hata oluştu…”, İngilizce tarayıcı hatası) kaldırıldı; yerine bilirkişinin teknik tespiti gibi yazılmış resmî cümleler gelir.

- **Uyarı türü:** `warningKind` (`decode`, `model`, `filler`, `no-speech`, `no-text`, `windows`) kayda yazılır; eski kayıtlar `status`/`statusNote`tan sınıflanır.
- **Rapor dili:** “Değerlendirme notu:” ve “Dil değerlendirmesi:” etiketleri; 0 bayt, okunamayan dosya, model hatası, dolgu ve konuşma yok için ayrı resmî cümleler.
- **Biçim dürüstlüğü:** 0 bayt veya okunamayan dosyada “Biçim: AAC/WAV” iddia edilmez; “Belirlenemedi” yazılır. Envanter ve kayıt başlığı aynı kuralı kullanır.
- **“Henüz” kalktı:** okunamayan/boş kayıtta “henüz deşifre metni oluşturulmamıştır” denmez; “oluşturulamamıştır” yazılır.
- **Tekrar yok:** 0 bayt kayıtta `emptyRecordNote` ile decode uyarısı üst üste basılmaz.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız uyarı sınıflandırması ve rapor metni.

## v2.473 — Rapor hazırlığı eksikleri ve “git” gezinmesi

**KULLANICI NE GÖRECEK:** Rapor hazırlığı artık görevlendirme kapsamını/sınırlarını, teknik inceleme konusunu, cevapsız soruları, boş teknik sınırlılıkları, kapalı KÜNYE’yi ve kapalı kritik bölümleri de sayar. “Hazır” çipi ile rapor öncesi kontrol bandı aynı gerçeği söyler. Hazırlık satırlarındaki **git ›** artık boş sayfa açmaz: fizikî kalem/ortam satırları Dosya çekmecesini, teknik ortam Rapor Alanları’nı, UYAP alındısı Teslim penceresini, inceleme sorusu Sorular sekmesini açar.

- **Hazırlık:** `examinationSubject`, `assignmentScope`, `answers`, `limitations`, `identity`, `sections`, `language`, `hallucination`, `inaudible`, `blankText`, `repetition`, `reportDate`, `registryNo` maddeleri eklendi.
- **Önem:** kapalı KÜNYE **engelleyen**; kapsam, cevapsız soru, sınırlılık ve kapalı kritik bölüm **uzman**; tarih/sicil **öneri**.
- **Gezinme:** `physical` hedefi artık `view-case` + Dosya çekmecesi; `report` hedefleri ilgili çekmece/diyalog/bölüm düzenleyici; `questions` hedefi doğrudan Sorular sekmesi; `case` hedefleri alan odağı.
- **Bant:** rapor öncesi kontrol; teknik inceleme konusu, kapsam/sınırlar, sınırlılık yer tutucusu, kapalı kritik bölüm ve 0 bayt kayıt için de uyarır.
- **Sınır:** Veri, kanıt, deşifre ve onay değişmez; yalnız denetim ve gezinme.

## v2.472 — Üst kaynak şeridi kaldırıldı

**KULLANICI NE GÖRECEK:** Deliller sayfasındaki ayrı “DELİL KAYNAKLARI” şeridi kaldırıldı. **“Kaynaklar”** düğmesi artık **Kayıtlar** panelinin başlığında. Deşifre alanı sayfanın en üstünden başlar; ekstra bar yok. Düğmenin ipucunda fizikî kalem / dijital ortam / kayıt sayıları görünür.

- **Kaynaklar:** aynı diyalog; “Kaynaklar” düğmesiyle.
- **Sınır:** veri ve rapor değişmez.

## v2.471 — Deşifre alanı üstte: kaynaklar diyalogda

**KULLANICI NE GÖRECEK:** Deliller sayfası açılınca artık en üstte **kayıt listesi ve deşifre alanı** gelir. Fizikî materyal, dijital ortam, UYAP ve elle dosya işlemleri **“Kaynakları yönet”** diyaloğuna taşındı. Üstteki ince şerit `Fizikî kalem · Dijital ortam · Kayıt` sayılarını gösterir. Böylece en çok kullandığınız transkripsiyon alanı aşağı itilmez.

- **Kaynaklar:** diyalogda; paket yükleme, UYAP/elle ekleme, envanter ve kaynak özeti.
- **Deşifre:** sayfa açılışında tam yükseklikte.
- **Sınır:** veri ve rapor değişmez.

## v2.470 — İş akışı: fizikî teslim veya UYAP kaynağı

**KULLANICI NE GÖRECEK:** Dosya akışının 2. adımı **“Fizikî teslim / UYAP”** oldu. UYAP’tan kayıt eklediyseniz 2. adım “N UYAP kaydı” der; fizikî materyal yoksa 3. adım “Gerekmiyor (UYAP)”, 4. adım “UYAP erişimi” olur. Adım tıklaması UYAP-only dosyada Deliller’e gider. Fizikî teslim akışı değişmez.

- **İş akışı:** UYAP/elektronik erişim kaynak adımını tamamlar.
- **Adım 2:** “Fizikî teslim / UYAP”.
- **Sınır:** rapor metni ve üç çıktı değişmez; UYAP ortam türü köken tablosunda zaten görünür.

## v2.469 — Kaynak özeti ve kayıt kaynağı

**KULLANICI NE GÖRECEK:** Deliller görünümünde **kaynak özeti** şeridi: kaç fizikî kalem var (bağlı/bağsız), kaç dijital ortam var ve kayıtlar hangi kaynaktan geliyor. Seçili kaydın başlığında **Kaynak:** satırı (ör. “1. USB flaş bellek”, “UYAP / elektronik erişim”, “Kaynak belirtilmedi”) yazar. Böylece aynı cihazın nereden geldiği tek bakışta görünür.

- **Kaynak özeti:** fizikî kalem sayısı, bağlı/bağsız, dijital ortam sayısı, kayıt kaynağı dağılımı.
- **Kayıt başlığı:** seçili kaydın üst bilgisinde Kaynak satırı; kayıt çipinin ipucunda da kaynak.
- **Sınır:** rapor metni değişmedi; yalnız ekran özeti.

## v2.468 — Deliller: kaynak odaklı giriş, paket fizikî kaleme bağlanır

**KULLANICI NE GÖRECEK:** “Ses” sekmesinin adı **Deliller** oldu. Giriş iki kaynağa ayrıldı:
1. **Fizikî materyal** → USB/SD/zarf kartında “Delil paketini yükle ve bağla”. Paket o kaleme otomatik bağlanır; aynı cihaz iki kez yazılmaz.
2. **Diğer kaynak** → elle dosya, **UYAP / elektronik erişim**, e-posta veya fizikî kalem olmayan delil paketi. Kaynak türü ekleme sırasında sorulur ve raporda görünür.

- **Sekme/başlık:** “Ses” → “Deliller”; sayfa başlığı ve kayıt paneli buna göre.
- **Delil paketi:** birincil yol fizikî kalem kartı; diğer kaynakta yedek yol kaldı.
- **UYAP:** ortam türü “UYAP / elektronik erişim” eklendi; “UYAP’tan kayıt ekle” kaynak türünü ön seçer.
- **Aynı cihaz:** paket yüklenince `item.diskId` otomatik kurulur; boş etiket/seri/kapasite paketten dolar, kullanıcı değeri ezilmez.
- **Manuel yükleme:** kaldırılmadı; “Diğer kaynak” altında ikincil yol. Kaynak türü sorulur, köken boşsa rapor hazırlığı uyarır.
- **Sınır:** rapor metni ve üç çıktı değişmedi; mevcut dosyalar aynı veriyle okunur.

## v2.467 — Kalem ↔ dijital ortam bağı: iş akışı ve envanter doğrulaması

**KULLANICI NE GÖRECEK:** “Dosya teknik envanteri” bölümünde her dijital ortam artık hangi fizikî kaleme ait olduğunu yazar (`fizikî kalem: 1. USB flaş bellek`). İş akışının “Delil edinme” adımı, eşleşmemiş kalem/ortam varsa “N bağsız” der. Rapor hazırlığında iki öneri maddesi çıkar: “Fizikî kalemle eşleşmeyen dijital ortam” ve “Dijital ortamla eşleşmeyen fizikî kalem”. Bağ kurulunca maddeler düşer. Bunlar öneridir; raporu engellemez, uydurma cihaz yazmaz.

- **Envanter:** disk satırına fizikî kalem numarası ve adı eklenir.
- **İş akışı:** 4. adım “N ortam · M bağsız” gösterir.
- **Hazırlık:** iki öneri maddesi; hedef “Fizikî dosya”.
- **Sınır:** veri modeli ve diğer bölümler değişmedi.

## v2.466 — Aynı cihaz tek kayıt: fizikî kalem + edinim

**KULLANICI NE GÖRECEK:** Klasörde teslim alınan USB ile ondan alınan dijital kopya artık **iki ayrı cihaz gibi görünmez**. Raporda tek kayıt: `1. USB flaş bellek` altında `→ edinim: …`, onun altında içerik ve ilgili kayıtlar. Edinim yapılmamış kalemde “→ edinim: belirtilmedi” yazar; uydurma cihaz/özellik yazılmaz. Fizikî kalemle eşleşmeyen dijital ortam ayrı “Dijital ortam” bloğunda kalır ve “→ fizikî kalem: belirtilmedi” der.

- **Aynı cihaz:** `physicalFile.items[].diskId` ile bağlı ortam, kalemin altında tek kez yazılır; ikinci kez listelenmez.
- **Ortak ortam:** aynı dijital ortam birden çok kaleme bağlıysa kısa atıf verilir, ayrıntı ortam bloğunda kalır.
- **Sınır:** veri modeli ve giriş alanları değişmedi; mevcut dosyalar aynı veriyle doğru okunur.

## v2.465 — Maddi unsurlar: hiyerarşik ağaç ve dijital ortam kayıtları

**KULLANICI NE GÖRECEK:** “Maddi unsurlar” bölümü artık daha düzenli bir ağaç: **Fizikî dosya → kalemler → ilgili kayıtlar** ve **Dijital ortam → ortam → içerik + ilgili kayıtlar**. Dijital ortamın hangi kayıtlara (KAYIT-01…) karşılık geldiği artık yazıyor. Bağ kurulmamışsa “ilgili kayıt: belirtilmedi” der; kayıt adı uydurulmaz. Fizikî dosya teslim alınmadıysa ortam satırı boşluğa asılı kalmaz. Üç çıktı (HTML/DOCX/UDF) aynı metni üretir.

- **Hiyerarşi:** fizikî kalemler numaralı; dijital ortam ayrı başlık; içerik ve kayıtlar alt satır.
- **Dijital ortam kayıtları:** dosya bağları ve edinim `diskId` üzerinden kayıt adları (KAYIT-01…) listelenir.
- **Bağ yok hâli:** “→ ilgili kayıt: belirtilmedi”; sessiz boşluk ve uydurma ad yok.
- **Sınır:** veri kaynağı, ölçüm ve diğer bölümler değişmedi.

## v2.464 — Yeni dosyada tüm bölümler açık (varsayılan arşiv kaldırıldı)

**KULLANICI NE GÖRECEK:** Yeni bir dosya açtığınızda hiçbir bölüm artık arşivde gelmez; **27 bölümün tamamı açık ve ana raporda** başlar. Ses/metin transkripsiyon raporunda gereken delil edinme, bütünlük, gömülü bilgi, ölçüm, tutanak ve hukuki dayanak bölümleri de dahildir. Veri girilmemiş bölüm raporda çizilmez (nedeni iskelette yazar), böylece boş sayfa oluşmaz. İstemediğiniz bölümü yine tek tek “Bu bölümü arşive al” ile çıkarabilirsiniz.

- **Varsayılan arşiv:** `DEFAULT_ARCHIVED_SECTIONS` boşaltıldı; yeni dosyada arşiv yok.
- **Bölümler:** yeni dosyada tümü açık ve ana raporda; varsayılan belge eki grupları (EK-2…) artık kendiliğinden oluşmaz.
- **Çekirdek rapor düğmesi:** varsayılan arşiv olmadığı için arşiv panelinde gösterilmez.
- **Sınır:** mevcut dosyaların arşiv/yerleşimi DEĞİŞMEZ; rapor metni ve üç çıktı değişmez.

## v2.463 — Belge sayı ve liste tazeliği

**KULLANICI NE GÖRECEK:** Rapor bölüm sayısı ve listesi artık tüm belgelerde aynı: **27 kayıt** = 24 numaralı bölüm + 3 numarasız (kapak, içindekiler, imza). README, özellik envanteri, analiz ve plan belgelerindeki eski “23 bölüm”, “25 bölüm” ve künyesiz listeler düzeltildi. Uygulama davranışı, rapor metni ve üç çıktı **değişmez**.

- **README:** rapor bölüm listesi 27 kayda göre yenilendi; eksik **KÜNYE** eklendi.
- **OZELLIKLER:** “23 bölüm” listesi 27 kayda göre düzeltildi; v2.412 tarihçesindeki “künye/içindekiler kaldırıldı” notu güncel yapıyla çelişmeyecek biçimde işaretlendi.
- **Analiz/plan belgeleri:** “25 bölüm (24 gövde + imza)” ve “24 bölüm” ifadeleri güncel yapıya çekildi.
- **Sınır:** kod, rapor metni ve test davranışı değişmedi; `bash tools/test.sh` yeşil.

## v2.462 — Teslim/açma tutanağı geçmişe dönük iade göstermez

**KULLANICI NE GÖRECEK:** Ayrı **teslim** ve **zarf açma** tutanakları artık 24.11.2026 tarihli iade durumunu taşımaz; “İADE” sütunu yalnız **iade tutanağında** ve ana raporun teslim/iade bölümünde görünür. İade tablosuna “Yeni mühür / ambalaj no” satırı eklendi; dış zarfın M-4 mührü iade tutanağında okunur. Kronoloji girişi artık “rapor” olayını vaat etmez.

- **Tutanak:** `physicalTutanakItemTable(c, false)` teslim/açma tutanağında iade sütununu çıkarır.
- **İade:** `physicalReturnRows` yeni mühür satırını basar.
- **Dil:** kronoloji girişi yalnız gerçekten gösterilen olayları sayar.
- **Kanıt:** `birim` (3130), `rapor`, `sema`, `tasarim`, `surum` yeşil.
- **Sınır:** ana raporun teslim/iade bölümü ve diğer bölümler değişmez.

## v2.461 — İmza: DOCX varsayılan adı tek kaynak

**KULLANICI NE GÖRECEK:** İmza ve alt bilgi bölümünde DOCX çıktısındaki sabit “BİLİRKİŞİ” adı kaldırıldı; üç çıktı da artık aynı tek kaynaktan (varsayılan bilirkişi adı) besleniyor. Ad, unvan, sicil, uzmanlık alanı ve tarafsızlık beyanı üç çıktıda aynı; sicil yoksa “—” yazılır, uydurulmaz. Bölüm kapatılınca üç çıktıda da yok. Tarih alt bilgide kalır; imza bloğuna yer eklenmez.

- **Tek kaynak:** DOCX `REPORT_TEXT.defaultExpert` kullanır.
- **Kanıt:** `rapor` Senaryo 107 (alanlar, varsayılanlar, kapalı, DOCX literal).
- **Sınır:** imza alanları, tarih/yer kararı değişmez.
## v2.460 — Hukuki ve yöntemsel dayanaklar bölümü denetimi

**KULLANICI NE GÖRECEK:** Görünürde **hiçbir şey değişmez**. Hukuki ve yöntemsel dayanaklar bölümü denetlendi: metin üç çıktıda aynı; bölüm hukuki görüş içermediğini ve doğrulanmamış mevzuat künyesi kullanılmadığını açıkça söyler; kapalıyken üç çıktıda da yok.

- **Denetim:** `rapor` Senaryo 106 (metin, kapalı hâl, künye cümlesi).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.459 — Gösterim anahtarı bölümü denetimi

**KULLANICI NE GÖRECEK:** Görünürde **hiçbir şey değişmez**. Gösterim anahtarı denetlendi: konuşmacı kodları, metin işaretleri ve gözlem işaretleri tabloları üç çıktıda aynı; bölüm kapalıyken üç çıktıda da yok.

- **Denetim:** `rapor` Senaryo 105 (üç tablo, satırlar, kapalı hâl).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.458 — Muhafaza günlüğü: boş bölüm ve rapor tarihi satırı

**KULLANICI NE GÖRECEK:** Zincirleme muhafaza / işlem günlüğü bölümü artık veri yokken hiç çizilmez; nedeni iskelette yazar. Ayrıca günlükten “Rapor tarihi” satırı çıkarıldı: rapor tarihi bir delil işlemi değildir, künyede ve imza alt bilgisinde zaten yazar. Gerçek teslim/açma/edinme/çözümleme/iade olayları ve materyal günlüğü üç çıktıda aynı.

- **Boş bölüm:** `reportBlockRenders('custodyLog')` olay yoksa false.
- **Temizlik:** kronolojiden “Rapor tarihi” satırı kaldırıldı (delil işlemi değil).
- **Kanıt:** `rapor` Senaryo 104; Senaryo 54 güncellendi.
- **Sınır:** gerçek olaylar ve materyal günlüğü değişmez.
## v2.457 — Dosya envanteri: boş bölüm çizilmez

**KULLANICI NE GÖRECEK:** Dosya teknik envanteri bölümü artık veri yokken hiç çizilmez. Önce başlık ve “Teknik envanter kaydı yok.” cümlesi rapora gidiyordu; artık ne dosya ne dizin ağacı varsa bölüm düşer ve nedeni iskeletteki “veri yok” rozetinde yazar. Veri varsa dizin ağacı, teknik tablo ve not üç çıktıda aynı.

- **Boş bölüm:** `reportBlockRenders('fileInventory')` dosya/ağaç yoksa false; neden iskelette.
- **Kanıt:** `rapor` Senaryo 103; Senaryo 54 güncellendi.
- **Sınır:** veri varsa tablo/ağaç değişmez.
## v2.456 — Teslim/iade tutanağı bölümü denetimi

**KULLANICI NE GÖRECEK:** Görünürde **hiçbir şey değişmez**. Teslim/iade tutanağı bölümü denetlendi: teslim, materyal ve iade tabloları üç çıktıda aynı; fizikî kayıt yoksa bölüm çizilmez; kapalıyken üç çıktıda da yok. Başlık 56.12 şablonundaki “MATERYAL TESLİM VE İADE TUTANAĞI” olarak korunur; köken bölümü yeniden adlandırıldığı için karışma kalmadı.

- **Denetim:** `rapor` Senaryo 102 (tablolar, kapalı, veri yok, üç çıktı).
- **Karar:** başlık 56.12 şablonuyla aynı kalır; `origin` artık “KAYIT KÖKENİ VE TESLİM BİLGİLERİ”.
- **Sonuç:** ürün davranışı değişmedi.
## v2.455 — Teknik özellikler bölümü denetimi

**KULLANICI NE GÖRECEK:** Görünürde **hiçbir şey değişmez**. Teknik özellikler bölümü denetlendi: iş istasyonu, işletim sistemi, yazılım, araç ve ortam satırları üç çıktıda aynı; bölüm varsayılan kapalı; boşken tablo yerine tek dürüst cümle yazar.

- **Denetim:** `rapor` Senaryo 101 (satırlar, boş hâl, kapalı, numara).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.454 — Gerekçeli sonuç: üç çıktıda aynı paragraf yapısı

**KULLANICI NE GÖRECEK:** Gerekçeli sonuç bölümü üç çıktıda aynı paragraf yapısını veriyor: UYAP (UDF) çıktısı boş satırla ayrılan paragrafları artık HTML/Word gibi bölüyor. Bölüm kapatılınca üç çıktıda da yok. Varsayılan metin değişmez.

- **Paragraf:** UDF `narrativeLines` (HTML/DOCX ile aynı bölme).
- **Kanıt:** `rapor` Senaryo 100 (paragraf, varsayılan metin, kapalı hâl).
- **Sınır:** metin ve numara değişmez.
## v2.453 — Sınırlılıklar: paragraf, açık yok cümlesi, dosya etiketi

**KULLANICI NE GÖRECEK:** Sınırlılıklar bölümü üç çıktıda aynı paragraf yapısını veriyor; UYAP (UDF) çıktısı artık iç satır sonlarını ayrı paragraf saymıyor. Kullanıcı metni yoksa ve ölçülmüş sınırlılık da yoksa rapor bunu açıkça söyler: “İnceleme kayıtlarında ayrıca belirtilmiş bir teknik sınırlılık bulunmamaktadır.” Gömülü metadata satırı da artık “dosya etiketi” der.

- **Paragraf:** UDF `limitsParagraphs` (HTML/DOCX ile aynı bölme).
- **Yok cümlesi:** kullanıcı metni ve ölçüm yoksa açık cümle; kullanıcı varsayılanı korunur.
- **Dil:** gömülü metadata “dosya etiketi”.
- **Kanıt:** `rapor` Senaryo 99; Senaryo 72 güncellendi; `birim` gömülü etiket.
- **Sınır:** ölçülen satırlar ve numara değişmez.
## v2.452 — Cevaplar: üç çıktıda tek paragraf

**KULLANICI NE GÖRECEK:** Cevaplar bölümünde cevap metni artık üç çıktıda tek paragraf: UYAP (UDF) çıktısı iç satır sonlarını ayrı paragraf saymıyor. Cevapsız soru, gerekçe ve dayanak satırları değişmez. Bölüm kapalıyken üç çıktıda da yok; soru yoksa hiç çizilmez.

- **Paragraf:** UDF cevabı `paragraph` ile tek paragraf (HTML/DOCX ile aynı).
- **Kanıt:** `rapor` Senaryo 98 (cevap, gerekçe, dayanak, paragraf, kapalı, veri yok).
- **Sınır:** cevap metni ve numaralar değişmez.
## v2.451 — Ses seviyesi bölümü denetimi

**KULLANICI NE GÖRECEK:** Görünürde **hiçbir şey değişmez**. Ses seviyesi bölümü denetlendi: tepe/RMS, kırpılma oranı, gürültü tabanı, SNR ve ek ölçümler üç çıktıda aynı; eski şema ölçümü rapora girmez; ölçüm yokken bölüm çizilmez.

- **Denetim:** `rapor` Senaryo 97 (tablo, eski şema, kapalı, veri yok).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.450 — Konuşmacı süreleri bölümü denetimi

**KULLANICI NE GÖRECEK:** Görünürde **hiçbir şey değişmez**. Konuşmacı süreleri bölümü denetlendi: kod, etiket, kayıt, bölüm sayısı, süre ve ilk–son duyulma üç çıktıda aynı; süre sıfırsa “—” yazılır; bölüm kapalıyken veya süre satırı yokken çizilmez.

- **Denetim:** `rapor` Senaryo 96 (tablo, sıfır süre, kapalı, veri yok).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.449 — Konuşmacılar bölümü denetimi

**KULLANICI NE GÖRECEK:** Görünürde **hiçbir şey değişmez**. Konuşmacılar bölümü denetlendi: bağlı kişi, bağlanmamış etiket, kişi notları, kod çakışması, yöntem notu ve dipnot üç çıktıda aynı. Bölüm kapatılınca üç çıktıda da yok; konuşmacı yoksa tek açık cümle yazar.

- **Denetim:** `rapor` Senaryo 95 (kişi, bağsız etiket, notlar, yöntem notu, kapalı, veri yok).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.448 — Okuma metni: üç çıktıda aynı paragraf yapısı

**KULLANICI NE GÖRECEK:** Okuma metni üç çıktıda aynı paragraf yapısını veriyor: paragraf başlığı ve metin ayrı paragraftır; metin içindeki satır sonları tek paragrafı bölmez. Önce HTML başlık+metni tek paragrafta, UDF ise iç satır sonlarını ayrı paragraf sayıyordu. Bölüm kapalıyken üç çıktıda da yok; okuma grubu yoksa hiç çizilmez.

- **Paragraf:** HTML başlık/metin ayrı `<p>`; UDF grup metni tek paragraf.
- **Tek kaynak:** `readingGroupsFor` metni tek boşluklu paragrafa normalize eder.
- **Kanıt:** `rapor` Senaryo 94 (paragraf sayısı, kapalı, veri yok, üç çıktı).
- **Sınır:** metin, zaman aralığı ve konuşmacı etiketi değişmez.
## v2.447 — Bulgular bölümü denetimi

**KULLANICI NE GÖRECEK:** Kullanıcıya yansıyan bir değişiklik yok. Bulgular bölümü denetlendi: kayıt başlığı, süre/biçim satırı, konuşmacı tablosu, deşifre tablosu, dolgu/dil uyarıları ve belirsiz okuma notu üç çıktıda aynı. Bölüm kapatılınca üç çıktıda da yok; okuma metni bağımsız kalır. Kayıt yokken dürüst cümle yazar.

- **Denetim:** `rapor` Senaryo 93 (kapalı, veri yok, uyarılar, başlıklar, üç çıktı); Senaryo 75 (kayıt başlığı eşitliği).
- **Tekrar:** Okuma metni ayrı ve isteğe bağlı bölümdür; giriş cümlesi tekrarı açıklar (§8 kararı).
- **Sonuç:** ürün davranışı değişmedi; kapsam testi eklendi.
## v2.446 — Bütünlük bölümü denetimi

**KULLANICI NE GÖRECEK:** Kullanıcıya yansıyan bir değişiklik yok. Bütünlük bölümü (varsayılan kapalı) denetlendi: açıkken SHA-256, doğrulama ve delil günlüğü durumu üç çıktıda aynı; kapalıyken üç çıktıda da yok ve numara boşluğu kalmıyor; malzeme yokken bölüm çizilmiyor. Bu davranışı koruyan kapsam testi eklendi.

- **Denetim:** `rapor` Senaryo 92 (kapalı, açık, hash yok, günlük boş, malzeme yok, numara).
- **Sonuç:** ürün davranışı değişmedi; mevcut davranış testle sabitlendi.
- **Sınır:** rapor metni ve üç çıktı aynı.
## v2.445 — Delil edinme: write-blocker iddiası ve boş kayıt

**KULLANICI NE GÖRECEK:** Delil edinme tablosu artık write-blocker için yalnız bilinen durumu yazar: alan açıkça “evet” ise evet, açıkça “hayır” ise hayır; alan hiç yoksa write-blocker iddiası yazılmaz. Önce alan yokken “hayır” yazıyordu; bu, yapılmamış bir tespiti varmış gibi gösteriyordu. Ayrıca hiçbir gerçek alanı olmayan boş edinme kaydı bölüm açmaz.

- **Uydurma:** `hardwareWriteBlocker` yoksa “hayır” yazılmaz; bilinmiyorsa sessiz kalır.
- **Boş kayıt:** tüm alanlar boşsa satır/bölüm üretilmez.
- **Kanıt:** `rapor` Senaryo 91 (evet/hayır/bilinmiyor, boş kayıt, kapalı, veri yok, üç çıktı).
- **Sınır:** diğer sütunlar ve üç çıktı değişmez.
## v2.444 — Gömülü bilgiler: dosya etiketi

**KULLANICI NE GÖRECEK:** Dosyaya gömülü bilgiler bölümünün başlığı “DOSYAYA GÖMÜLÜ BİLGİLER (CİHAZ BEYANI)” yerine “(DOSYA ETİKETİ)” oldu. Bu değerler dosyanın kendi etiketidir; cihazın doğrulanmış beyanı değildir. Aynı terim düzenleme panelinde, ipuçlarında ve bildirimlerde de kullanılır. Bölüm yalnız siz açarsanız ve dosyada okunmuş etiket varsa girer; kapalıyken üç çıktıda da yoktur.

- **Ad:** `embeddedInfo` → “(DOSYA ETİKETİ)”.
- **Dil:** panel etiketi, ipucu ve bildirimler “dosya etiketi”.
- **Kanıt:** `rapor` Senaryo 90 (başlık, aç/kapa, veri yok, üç çıktı); `birim` “cihaz beyanı iddiası kalktı”.
- **Sınır:** okunan değerler ve tablo sütunları değişmez.
## v2.443 — Zarf/ambalaj giriş cümlesi kayda uyar

**KULLANICI NE GÖRECEK:** Zarf/ambalaj bölümünün giriş cümlesi artık kayda uyar: yalnız açma bilgisi varsa “kapatılmıştır” denmez, yalnız kapatma bilgisi varsa “açılmış” denmez. Böylece açılmamış bir zarf kapatılmış gibi veya kapatılmamış bir zarf kapatılmış gibi okunmaz. Bölüm kapatılınca üç çıktıda da yoktur; hiç kayıt yoksa bölüm hiç çizilmez ve numara boşluğu kalmaz.

- **Durum:** `packagingIntroText` açma/kapatma verisine göre üç cümleden birini seçer.
- **Kanıt:** `rapor` Senaryo 88 (kayıt, tablo, kapalı, veri yok) ve 89 (yalnız açma, yalnız kapatma).
- **Sınır:** tablolar, veriler ve üç çıktı değişmez; yalnız giriş cümlesi.
## v2.442 — Kayıt kökeni başlığı ve boş hâli

**KULLANICI NE GÖRECEK:** Kayıt kökeni bölümünün başlığı “KAYIT KÖKENİ VE TESLİM ZİNCİRİ” yerine “KAYIT KÖKENİ VE TESLİM BİLGİLERİ” oldu; böylece fizikî dosya teslim/iade tutanağıyla adı karışmaz. Bölümde yalnız gerçek teslim/ortam bilgisi gösterilir; hiç kayıt yoksa “aşağıda gösterilmiştir” denmez, tek dürüst cümle yazar. Kapalıyken üç çıktıda da yoktur, numara boşluğu kalmaz.

- **Ad:** `origin` başlığı → “KAYIT KÖKENİ VE TESLİM BİLGİLERİ”; tutanak başlığıyla çakışma bitti.
- **Boş hâl:** kayıt yoksa giriş ve dosya zamanı notu basılmaz; `noMaterials` yazar.
- **Kanıt:** `rapor` Senaryo 87 (başlık, tablo, dosya zamanı, kapalı hâl, veri yok); `birim` numaralı başlık; `sema`, `tasarim`, `surum` yeşil.
- **Sınır:** tablo sütunları/verileri ve üç çıktı değişmez; yalnız başlık ve boş hâl.
## v2.441 — Yöntem bölümü üç çıktıda aynı paragraf yapısında

**KULLANICI NE GÖRECEK:** Yöntem bölümü artık üç çıktıda aynı paragraf yapısını veriyor. Boş satırla ayrılan paragraflar HTML ve Word’de olduğu gibi UYAP (UDF) çıktısında da tek paragraf kalır; önce her satır ayrı paragraf oluyordu. Bölüm kapatılınca üç çıktıda da yoktur ve numara boşluğu kalmaz.

- **Paragraf:** UDF `narrativeLines` → `narrativeParagraphs` (HTML/DOCX ile aynı bölme).
- **Kanıt:** `rapor` Senaryo 86 (üç çıktıda paragraf sayısı, kapalı hâl, varsayılan metin).
- **Sınır:** metin, başlık ve numara değişmez; yalnız UDF paragraf yapısı.
## v2.440 — Maddi unsurlar: zarf açma tekrarı ve atıflar

**KULLANICI NE GÖRECEK:** Maddi unsurlar bölümü artık zarf açma/sayım bilgisini tekrar etmez; bu bilgi ayrı zarf/ambalaj tutanağı bölümündedir ve buraya yalnız atıf yazılır. “Dosya teknik envanteri” bölümü kapalıysa ona yapılan atıf da yazılmaz. Hiç fizikî/dijital materyal yoksa “aşağıdadır” denmez; tek dürüst cümle yazar. Üç çıktı aynı satırları basar.

- **Tekrar:** `materialSummaryLines` zarf açma satırını üretmez; `examinedItemsParts` yalnız bölüm çiziliyorsa atıf ekler.
- **Boş hâl:** ağaç yoksa giriş cümlesi basılmaz; `materialTreeEmpty` yazar.
- **Atıf:** dosya envanteri kapalıysa `inventoryPointer` yazılmaz.
- **Kanıt:** `rapor` Senaryo 70/85; `birim` maddi unsurlar özeti; `sema`, `tasarim`, `surum` yeşil.
- **Sınır:** ağaçtaki fizikî materyal/dijital ortam satırları ve üç çıktı değişmez.
- **Belge:** `docs/DEVIR_NOTU.md` kanonik tablo başlıkları şema ile eşitlendi; `surum-testi` artık eşitliği denetler.
## v2.439 — Soru yok cümlesi merci türüne göre

**KULLANICI NE GÖRECEK:** Dosyada soru yoksa rapor artık **soruyu yönelten makamı** doğru söyler: mahkemede “Mahkemece”, savcılıkta “Cumhuriyet Başsavcılığınca”, icra müdürlüğünde “İcra Müdürlüğünce”, kurumda “Kurumca bilirkişiye soru yöneltilmemiştir.” Önce her türde “Görevlendirme yazısında…” yazıyordu; kurum raporunda “görevlendirme” geçmesi yanlıştı.

- **Tek kaynak:** `questionsFallbackText` merci türünün `questionSource` alanını kullanır (ölü veri artık kullanılıyor).
- **Kanıt:** `rapor` Senaryo 84 (kurum/savcılık cümlesi üç çıktıda, soru listesi, kapalı hâl); `birim [10]` merci türüne göre cümle.
- **Sınır:** soru metinleri, cevaplar, numaralar ve üç çıktı değişmez; yalnız soru yok cümlesi.

## v2.438 — Görevlendirme bölümü başlığıyla aynı sırada

**KULLANICI NE GÖRECEK:** Görevlendirme bölümü artık **başlığının sırasını** izler: önce görevlendirme/talep yazısı, sonra **teknik inceleme konusu**, en son **kapsam ve sınırlar**. “İnceleme konusu” satırının adı “Teknik inceleme konusu” oldu; böylece KÜNYE’deki dava/inceleme konusuyla karışmaz. Bölüm kapatılınca üç çıktıda da görünmez ve numarada boşluk kalmaz. Veri yoksa uydurma değer yazılmaz; tek açık cümle yazar.

- **Sıra:** `assignmentSectionParts` başlıkla aynı sırada: görevlendirme → teknik inceleme konusu → kapsam ve sınırlar.
- **Ad:** “İnceleme konusu” → “Teknik inceleme konusu” (KÜNYE ile karışma biter).
- **Kanıt:** `rapor` Senaryo 83 (üç çıktıda etiket, sıra, kapalı hâl, veri yok hâli); Senaryo 55/71 güncellendi; `birim` görevlendirme parçaları.
- **Sınır:** veri alanları, üç çıktının metni ve numaralar değişmez; yalnız sıra ve etiket.

## v2.437 — Bölüm listesi tek kaynak: liste adı = sayfa başlığı

**KULLANICI NE GÖRECEK:** Rapor iskeletindeki bölüm listesi artık **sayfadaki başlığın aynısını** gösterir. Önceden bazı satırlar kısa adla (“Cevaplanacak sorular”, “Maddi unsurlar”, “Ses seviyesi ölçümü”), bazıları tam başlıkla (“KAPAK”) karışık görünüyordu; artık 27 bölümün tamamı aynı düzende ve sayfa başlığıyla aynı sözcüklerle yazılır. Kullanıcı bir başlığı kendisi düzenlediyse o başlık aynen korunur. Kurum profilinde liste “Talep, incelemenin konusu ve sınırları” der; sayfa da aynı başlığı taşır. Uzun başlıklar için iskelet sütunu genişletildi; metin kırpılmaz, sarar.

- **Tek kaynak:** statik `REPORT_UI_LABELS` listesi kaldırıldı. Liste adı `reportSectionTitle` + `trSentenceCase` ile türetilir; sayfa başlığı değişirse liste de değişir.
- **Kurum türü:** `kurum` profilinde liste artık “Görevlendirme…” değil, sayfadaki “Talep, incelemenin konusu ve sınırları” başlığını gösterir.
- **Düzen:** kısa ad uydurması yok; 27 bölüm aynı cümle biçiminde. Satır ipucu tam başlığı ve önerilen grubu gösterir.
- **Yerleşim:** iskelet sütunu `minmax(232px, 300px)`; uzun başlık 5 satır yerine 2–3 satırda sığar (kırpma yok).
- **Kanıt:** `birim [127b]` — 27 bölüm için liste adı = sayfa başlığı, tekrar yok, kurum ve özel başlık; `rapor`, `sema`, `tasarim`, `surum` yeşil.
- **Sınır:** rapor metni, başlıkları, numaraları ve üç çıktı değişmez; yalnız iskelet listesi.

## v2.436 — Bölüm anahtarları anlamlı adlara taşındı

**KULLANICI NE GÖRECEK:** Görünürde **hiçbir şey değişmez**; rapor metni, sıra ve numaralar aynıdır. İç adlandırma temizlendi: `s1…s6` → `assignment`, `questions`, `examinedItems`, `method`, `findings`, `conclusion`; `kapak` → `cover`, `toc` → `contents`.

- **Göç:** eski dosyalarda bölüm sırası, açık/kapalı durumu, düzenlenmiş başlıklar, arşiv ve **kayıtlı profiller** yeni anahtarlara taşınır (veri kaybı yok).
- **Alias:** `REPORT_KEY_ALIASES` tek yerde; `reportSectionOn`, `reportBlockRenders`, `reportSectionTitle`, `reportHeadingText`, arşiv sorgusu eski anahtarı da kabul eder.
- **Kanıt:** `sema` göç testi (10 kontrol, 581 şema); `birim` (3063), `rapor`, `tasarim`, `surum` yeşil.
- **Sınır:** belge metni/numarası değişmez; anahtarlar kullanıcıya görünmez.

## v2.435 — Sıra tek kaynak: içindekiler künyenin önünde

**KULLANICI NE GÖRECEK:** Bölüm sırası artık **tek yerden** geliyor: kanonik sunuş **kapak → İÇİNDEKİLER → KÜNYE → GÖREVLENDİRME…** İçindekiler, numaralı içeriğin **önünde** duruyor; iskelet listesi ile belge aynı sırayı gösteriyor. Ayrıca düzenleyicide eksik kalan “veriye git” hedefleri (**teslim tutanağı, bulgular, hukuki dayanak**) tamamlandı.

- **Sıra:** `REPORT_SECTION_DEFS` ile `REPORT_BODY_ORDER` artık aynı (tek kaynak).
- **Başlık testi:** `REPORT_TEXT.*Headers` ile `REPORT_COLUMN_LABELS` eşitliği testle korunur (`birim [90a]`).
- **Hedefler:** `packagingRecord → case`, `s5 → audio`, `legalBasis → case`.
- **Kanıt:** `birim` (3063), `sema` (571), `rapor`, `tasarim`, `surum` yeşil.
- **Sınır:** rapor içeriği/numaralar değişmez; eski dosyaların kullanıcı sırası korunur.

## v2.434 — İsteğe bağlı içindekiler sayfası

**KULLANICI NE GÖRECEK:** Rapor düzenine isteğe bağlı **İÇİNDEKİLER** sayfası eklendi; **varsayılan kapalı**. Açtığınızda kendi sayfasında ve **numarasız** basılır; bölümleri gövde sırasıyla listeler (**1. KÜNYE, 2. GÖREVLENDİRME…**), kendini ve kapağı listelemez. **Sayfa numarası yazılmaz** (DOCX/UDF’te alanla hesaplanır, UYAP’ta tutmayabilir). Kapalı bölüm listeden de düşer.

- **Yeni bölüm:** `toc`, `unnumbered: true`, `def: false`.
- **Tek kaynak:** `reportTocLines()`; HTML/DOCX/UDF aynı satırları basar.
- **Numaralandırma:** numarasız bölümler numarayı almaz **ve kaydırmaz** (özyineleme yok).
- **Ölü test düzeltildi:** `SEC_TITLE.toc` artık tanımlı; tutanak/ek belgelerinde “içindekiler kapalı” modelden doğrulanıyor.
- **Kanıt:** `rapor` Senaryo 82; `birim` (3048), `sema` (571), `tasarim`, `surum` yeşil.
- **Sınır:** yeni veri alanı yok; kanıt, deşifre ve onay değişmez.

## v2.433 — İsteğe bağlı kapak sayfası

**KULLANICI NE GÖRECEK:** Rapor düzenine isteğe bağlı **KAPAK** sayfası eklendi; **varsayılan kapalı**, mevcut görünüm değişmez. Açtığınızda **kendi sayfasında** ve **numarasız** basılır: merci (büyük harf), belge adı, dosya/referans no, rapor no, konu, ilgi yazısı, inceleme ve rapor tarihi, bilirkişi kimliği. Sabit “T.C.” satırı yoktur. Kapak açıkken gövde numaraları **kaymaz** (1. KÜNYE, 2. GÖREVLENDİRME…).

- **Yeni bölüm:** `kapak` (başlık **KAPAK**), `unnumbered: true`, `def: false`.
- **Tek kaynak:** `reportCoverModel()`; HTML/DOCX/UDF aynı satırları basar.
- **Sayfa:** kapaktan sonra kırılır (üç çıktıda bir kırı artar).
- **Kanıt:** `rapor` Senaryo 81; `birim` (3048), `sema` (571), `tasarim`, `surum` yeşil.
- **Sınır:** yeni veri alanı yok; kanıt, deşifre ve onay değişmez.

## v2.432 — Kurum profili: mahkeme dışı kurumlara rapor

**KULLANICI NE GÖRECEK:** Rapor türüne **“Kurum / Kuruluş (mahkeme dışı)”** eklendi. Bu profilde belge adı **TEKNİK İNCELEME RAPORU**, merci **Kurum / Kuruluş**, numara **REFERANS NO**, taraflar **TALEP EDEN / İLGİLİ**, konu **İNCELEME KONUSU**, tarih **OLAY TARİHİ** olur; görevlendirme cümlesi **“Talep: …”** diye başlar, bölüm başlığı **“TALEP, İNCELEMENİN KONUSU VE SINIRLARI”** olur. Üst yazıda **“T.C.” basılmaz**.

- **Tek kaynak:** `REPORT_TYPES.kurum` (etiketler, roller, belge adı, terim, bölüm başlığı).
- **Tür listesi:** `REPORT_TYPE` beş tür; form seçeneği eklendi.
- **Üst yazı:** `republic: false` → T.C. satırı üç çıktıda da basılmaz.
- **Kanıt:** `rapor` Senaryo 80; `birim` (3046), `sema` (571), `tasarim`, `surum` yeşil.
- **Sınır:** yeni veri alanı yok; kanıt, deşifre ve onay değişmez.

## v2.431 — Künye ayrı bölüm: rapor kimliğiyle başlıyor

**KULLANICI NE GÖRECEK:** Rapor artık **“1. KÜNYE”** ile başlıyor: mahkeme/merci, dosya no, **rapor no**, dava/soruşturma konusu, dava/suç/takip tarihi, taraflar ve vekilleri, inceleme tarihi. Dosya kimliği **kapatılabilir bir bölümün içinde değil**; “Görevlendirme…” bölümünü kapatsanız da künye kalır. Merci adı görevlendirme cümlesinde **artık tekrar etmez**. Boş alan satır olarak basılmaz; mahkeme veya dosya no boşsa künye içinde tek satır uyarı yazar. Künye kapatılırsa rapor öncesi kontrol uyarır.

- **Yeni bölüm:** `identity` (başlık **KÜNYE**), gövde sırasının başında, varsayılan açık; numara otomatik **1**.
- **Tek kaynak:** `reportIdentityRows()`; HTML/DOCX/UDF aynı satırları basar.
- **S1 sadeleşti:** yalnız görevlendirme · kapsam · inceleme konusu; kimlik tablosu ve eksik-alan uyarısı künyeye taşındı.
- **Numara kayması:** künye açıkken eski “1. GÖREVLENDİRME” → “2.”; kapatılırsa yeniden “1.” olur (boşluk yok).
- **Kanıt:** `rapor` Senaryo 79; `birim` (3046), `sema` (570), `tasarim`, `surum` yeşil.
- **Sınır:** kanıt, deşifre ve onay değişmez; yeni kullanıcı alanı eklenmedi.

## v2.430 — Künyede eksik alan raporun içinde görünür

**KULLANICI NE GÖRECEK:** Mahkeme/merci veya dosya numarası boşsa raporun **ilk bölümü** artık bunu tek satırla söyler: **“Künyede zorunlu alan eksik: Mahkeme, DOSYA NO.”** Etiketler rapor türüne göre yazılır (savcılıkta “Cumhuriyet Başsavcılığı / SORUŞTURMA NO”). Boş alan tabloya uydurma satır olarak eklenmez; eksikliği bu satır bildirir.

- **Tek kaynak:** `missingIdentityFields` / `missingIdentityText`; üç çıktı aynı satırı basar.
- **Rol adları:** tür-farkında künye (savcılık → ŞÜPHELİ) testle korunur.
- **Kanıt:** `rapor` Senaryo 78; `birim` (3042), `sema` (570), `tasarim`, `surum` yeşil.
- **Sınır:** uydurma satır yok; kanıt, deşifre ve onay değişmez.

## v2.429 — Bağlanmamış konuşmacı etiketi artık görünür

**KULLANICI NE GÖRECEK:** Deşifrede **“S1”** gibi bir konuşmacı etiketi geçtiği hâlde o etiket bir konuşmacı/kişi kaydına bağlanmamışsa rapor artık **“Konuşmacı etiketi girilmemiştir”** demiyor. Etiketleri açıkça yazar ve **kayıt bazındaki konuşmacı tablosunda** etiket, bölüm sayısı ve süresiyle görünür. Böylece aynı raporda “etiket yok” ile “S1” çelişmez.

- **Tek kaynak:** `unlinkedSpeakerLabels(m)` / `speakerUnlinkedText(c)`; üç çıktı aynı cümleyi basar.
- **Tablo:** atanmamış bölümler artık etikete göre gruplanır (`unassignedGroups`); “Konuşmacı belirtilmedi” yalnız gerçekten etiketsiz bölümlerde yazar.
- **Okuma metni:** kayıt konuşmacı satırı da etiketi gösterir.
- **Kanıt:** `rapor` Senaryo 77; `birim` (3042), `sema` (570), `tasarim`, `surum` yeşil.
- **Sınır:** kimlik tespiti yapılmaz; kanıt, deşifre ve onay değişmez.

## v2.428 — Cevapsız soru gerekçesiyle yazılır

**KULLANICI NE GÖRECEK:** Sorular panelinde yeni **“Cevap girilmediyse gerekçe”** alanı var. Cevabı boş bırakılan soru için rapor artık **“Bu soruya ilişkin cevap girilmemiştir.”** ve gerekçeyi yazar; **“henüz” ifadesi kullanılmaz**, gerekçe girilmemişse “gerekçe belirtilmedi.” denir. Cevapsız soru sayısı **rapor öncesi kontrolde** de görünür.

- **Tek ölçüt:** `questionAnswered(q)`; üç çıktı ve uyarı aynı işlevi kullanır (`answeredAnswerText`).
- **Yeni veri alanı:** `question.noAnswerReason` — normalize edilir, boş dosya ölçütüne girer (kaybolmaz).
- **Kanıt:** `rapor` Senaryo 76 (üç çıktı + uyarı + normalize); `birim` (3042), `sema` (570), `tasarim`, `surum` yeşil.
- **Sınır:** kanıt, deşifre ve onay değişmez; soru metni değiştirilmeden aktarılır.

## v2.427 — Kayıt başlığı üç çıktıda aynı; bozuk dosya açıkça yazar

**KULLANICI NE GÖRECEK:** Bulgular bölümündeki kayıt başlık satırı (“Süre · Biçim · Deşifre bölümü”) artık **HTML, Word ve UDF çıktısında birebir aynı**. 0 bayt (boş/bozuk) bir kayıt ise “henüz deşifre metni oluşturulmamıştır” demiyor: **“Bu kaydın dosyası 0 bayt (boş/bozuk); ses çözümlenemedi. Deşifre oluşturulamaz.”** yazıyor. Böylece teknik arıza, eksik iş gibi görünmez.

- **Tek kaynak:** `recordMetaText(m)` — üç üretici de bu satırı çağırır; ayırıcı/süre metni tek yerde.
- **0 bayt:** `REPORT_TEXT.emptyRecordNote`; bu durumda genel “henüz deşifre” cümlesi basılmaz.
- **Kanıt:** `rapor` Senaryo 75 (başlık satırı üç çıktıda birebir + 0 bayt metni); `birim` tek kaynak denetimi; `sema` (570), `tasarim`, `surum` yeşil.
- **Sınır:** kanıt, deşifre ve onay değişmez; yalnız metin/ifade düzeltildi.

## v2.426 — Teslim/iade tutanağı kendi içinde tutarlı

**KULLANICI NE GÖRECEK:** Fizikî dosya “iade edildi” işaretliyken materyaller tek tek işaretlenmemişse tutanak artık **“İade edildi” yazmıyor**. Özet satırı “İade kısmen kayıtlı: materyal bazında iade işaretlenmemiş kayıt var” der; eksik materyal uyarısı **yalnız bir kez** basılır. Böylece aynı tutanakta “İade edildi” ile “1 İADE EDİLMEDİ” yan yana gelmez. Fizikî dosya kaydı hiç yoksa “Materyal teslim ve iade tutanağı” bölümü **çizilmez** (boş başlık ve “kayıt girilmemiştir” cümlesi rapora girmez); nedeni rapor iskeletindeki “veri yok” rozetinde yazar. Ayrı teslim/açma/iade tutanakları değişmez.

- **Tek metin kaynağı:** `REPORT_TEXT.physicalReturnPartial`; iade özeti `physicalReturnComplete()` sonucundan türetilir. HTML/DOCX/UDF aynı satırı basar.
- **Tekrar kaldırıldı:** eksik uyarısı yalnız iade tablosunun “Uyarı” satırında; blok sonundaki ikinci paragraf kaldırıldı.
- **Boş bölüm kuralı:** `reportBlockRenders('handoverRecord')` → fizikî kayıt yoksa bölüm düşer; `reportBlockEmptyReason` nedeni söyler. Ayrı tutanak belgesi (`__tutanakKind`) her zaman çizilir.
- **Kanıt:** `rapor` Senaryo 46 (boş kayıt → bölüm yok) + 46b (kısmi iade → çelişki yok, uyarı bir kez); `birim` fizikî blok sırası ve tek uyarı; `sema` (570), `tasarim`, `surum` yeşil.
- **Sınır:** kanıt, deşifre, onay ve üç çıktının metni değişmez; yalnız tutanak ifadesi ve boş bölüm davranışı düzeltildi.

## v2.425 — Dosya akışı görsel zaman çizgisi

**KULLANICI NE GÖRECEK:** Özet ekranındaki 8 adımlı **Dosya akışı** artık görsel bir zaman çizgisi: adımları birbirine bağlayan dikey çizgi, üstte **ilerleme çubuğu** ve “3/8 tamam” sayacı. Tamamlanan adım **yeşil tik**, sıradaki adım **mavi vurgu**, eksik/engel olan adım **altın uyarı** ile işaretlenir. Durum yalnız renkle değil **metinle** de yazar. Panel yazdırılmaz ve rapora girmez.

- **Görsel:** `.flow-progress` + `.workflow-step.is-done/.is-current/.is-blocked`; renkler tasarım tokenlarından (`--green`, `--accent`, `--gold`), ham hex yok.
- **Erişilebilirlik:** ilerleme `role=progressbar` + `aria-valuenow`; sıradaki adım `aria-current="step"`.
- **Sınır:** dekoratif değil; adım metni ve durum metni her zaman görünür. Rapor çıktısı değişmez.
- **Testler:** `tasarim` akış çizgisi/ilerleme/durum sınıflarını ve token kullanımını denetler; `birim` 3039, `sema` 570, `rapor`/`surum` yeşil.
- **Sıradaki iş:** kullanıcı seçecek.

## v2.424 — Dosya akışı rehberi ve hazırlık uyarıları

**KULLANICI NE GÖRECEK:** Özet ekranındaki iş akışı artık **8 adımlı dosya akışıdır**: Künye ve görev → Fizikî dosya teslimi → Açma ve materyal sayımı → Delil edinme → Çözümleme ve kontrol → Rapor → Üst yazı ve teslim → Arşiv. Her adımın durumu **veriden** hesaplanır (“Teslim alındı”, “3 materyal”, “2 ortam”, “17 bölüm · 0 bekliyor”, “Hazır”, “Engel: 2”); adıma tıklayınca ilgili ekran/çekmece açılır. Rapor hazırlığında **teknik ortam boş**, **0 bayt kayıt** ve **UYAP alındısı yok** uyarıları görünür.

- **Akış paneli:** `flowSteps(c)` + `renderFlowSteps(c)`; tıklama sırası rapora yazılmaz, yalnız çalışma rehberidir.
- **Uyarılar:** `techEnv` (öneri), `emptyFiles` (uzman kontrolü; yalnız gerçekten 0 bayt), `uyapReceipt` (öneri).
- **Sınır:** panel rapora girmez; arşiv adımı dosyayı kendiliğinden kapatmaz, çekmecedeki arşivle düğmesini gösterir.
- **Testler:** `birim` **3029 → 3039**; `tasarim` 8 adımı ve uyarıları denetler. `sema`, `rapor`, `surum` yeşil.
- **Sıradaki iş:** kullanıcı seçecek (tasarımsal iyileştirmeler).

## v2.423 — Açma/kapatma tutanağı ve materyal bağı

**KULLANICI NE GÖRECEK:** Fizikî dosya veya materyalin zarfı/ambalajı açılırken ve **inceleme sonrası kapatılırken** tarih, kapatan, tanık ve yeni mühür no yazılabilir. Bu bilgiler raporda yeni **“Zarf/Ambalaj Açma, Kapatma ve Mühürleme Tutanağı”** bölümünde görünür; bölüm veri yoksa çizilmez, bilirkişi isterse kapatır. Fizikî materyal artık **dijital ortama** bağlanabilir: USB-01 → o ortamdaki **KAYIT-01, KAYIT-02…**; teslim tablosunda “İLGİLİ KAYIT” sütunu gerçek kayıt kodlarını gösterir. Kronolojiye açma/kapatma olayları da girer.

- **Yeni bölüm:** `packagingRecord`; kök açma/kapatma alanları + materyal bazında açıldı/kapatıldı/yeni mühür tablosu. Üç çıktıda aynı.
- **Veri:** `physicalFile` köküne `closedAt/closedBy/closedWitness/newSeal/closingNote`; materyale `diskId` ve aynı kapatma alanları. Eski dosyalar bozulmaz; eksik alan boş kalır.
- **Bağ:** `linkedRecordNames` önce `materialId`, sonra `diskId` üzerinden kayıtları çözer; aynı kayıt tekrar etmez.
- **Rapor:** “İLGİLİ KAYIT” sütunu KAYIT-01, KAYIT-02… yazar; maddi unsurlar özetinde “→ ilgili kayıt: …” görünür.
- **Sınır:** Yeni mühür no eski mührün yerine geçer; ikisi de kayıtta korunur. Açma/kapatma kaydı yoksa bölüm çizilmez; uydurma satır yok.
- **Testler:** `birim` **3023 → 3029**; `rapor` açma/kapatma ve materyal bağını üç çıktıda denetler. `sema`, `tasarim`, `surum` yeşil.
- **Sıradaki iş:** kullanıcı seçecek.

## v2.422 — Rapor künyesi ve delil zinciri görünür

**KULLANICI NE GÖRECEK:** Rapor artık **kendi künyesiyle** başlar: mahkeme/merci, dosya no ve taraflar ilk bölümde yazar; rapor üst yazıya bakmadan anlaşılır. “Zincirleme muhafaza / işlem günlüğü” bölümünün başında **delil zinciri kronolojisi** tablosu vardır: teslim, zarf/ambalaj açma, edinim, çözümleme, rapor, iade ve UYAP takdimi tarih sırasıyla görünür. Bulgular girişinde **kontrol/onay özeti** (kaç bölüm onaylandı, anlaşılmadı, belirsiz, yeniden dinlenecek) tek satırdır. Edinme tablosunda **write-blocker ve salt-okunur** bilgisi yazar.

- **Rapor künyesi:** `reportIdentityRows` mahkeme, dosya no, taraf/vekil satırlarını rapor türüne göre üretir; üç çıktıda aynıdır.
- **Kronoloji:** `caseChronologyRows` yalnız **kayıtlı** tarihlerden türetilir; eksik zaman “—” görünür, uydurma saat yazılmaz. Yalnız tarih verilen olay gün sonuna sıralanır.
- **Onay özeti:** `reviewSummaryText` bölüm onaylarını sayar; rapora girer, değerlendirme değildir.
- **Edinme:** YÖNTEM hücresi “Mantıksal kopya · write-blocker: hayır · salt-okunur” gibi tek hücrede okunur.
- **Değişmeyen sınır:** Kronoloji yeni kanıt üretmez; yalnız mevcut kayıtları sıralar. Kanıt, deşifre ve onay değişmez.
- **Testler:** `birim` **3011 → 3023**; `rapor` künye/kronoloji/write-blocker/onay özetini üç çıktıda denetler. `sema`, `tasarim`, `surum` yeşil.
- **Sıradaki iş:** açma/kapatma-mühürleme bölümü ve fizikî materyal ↔ çoklu kayıt bağı (v2.423).

## v2.421 — Uçtan uca denetim düzeltmeleri

**KULLANICI NE GÖRECEK:** “Tümünü aç” artık bölümleri **belge eklerinden çıkarır**; aynı içerik hem raporda hem EK-2… dosyalarında görünmez ve gömülü bilgiler de rapora katılır. Üst yazı **tek başına** indirilirken EK-2… varsa uyarı çıkar; “Tüm belgeler” ZIP’i önerilir. Dosya envanteri ağacında **video konteynerleri** de KAYIT-01… takma adıyla görünür. Fizikî materyal tablosundaki “TESLİM DURUMU” sütunu doğru adıyla **“FİZİKÎ DURUM”** olur. Sınırlılıklarda **0 bayt (boş/bozuk)** dosya ve **rapora dahil edilmeyen gömülü bilgi** açıkça yazar.

- **Tek sahip:** `Tümünü aç` bölümleri `letterAnnexes`ten çıkarır (`removeSectionsFromLetterAnnexes`); böylece üst yazı artık raporda da olan bölümleri “EK-2…” diye göstermez.
- **Gömülü bilgi:** `Tümünü aç` `report.includeEmbedded` ve `embeddedExplicit` değerlerini açar; bölüm boş kalmaz.
- **Üst yazı uyarısı:** Yalnız üst yazı UDF/DOCX indirilirken ek sayısı > 0 ise onay istenir; eksik ekle mahkemeye gönderim önlenir.
- **Envanter ağacı:** `inventoryDisplayName` önce `materialId` ile eşler; video dosyaları da takma ad alır. Ağaç ile teknik tablo aynı KAYIT kodunu gösterir.
- **Sınırlılık:** 0 bayt dosya “ses çözümlenemedi” olarak; gömülü bilgi rapora dahil edilmediyse bu açıkça yazılır.
- **Testler:** `birim` **2999 → 3011**; `tasarim` yeni kuralları denetler. `sema`, `rapor`, `surum` yeşil.
- **Kaynak:** Kullanıcının uçtan uca denemesindeki EK-01 ve Üst Yazı UDF çıktıları incelenerek bulundu.
- **Sıradaki iş:** kullanıcı seçecek.

## v2.420 — Maddi unsurlar özetler, dosya ağacı envanterde

**KULLANICI NE GÖRECEK:** “Bilirkişiden gözlemlenmesi ve incelenmesi istenen maddi unsurlar” bölümü artık **ne teslim alındığını** özetler (fizikî dosya, materyal kalemleri, dijital ortam ve **dosya sayısı**). Tam **dizin ve dosya ağacı** “Dosya teknik envanteri” bölümüne taşındı; **ses dışı dosyalar da** görünür ve boyutlarıyla listelenir. Ses dosyaları ağaçta raporda **takma adla** (KAYIT-01…) yazılır; özgün ad sızmaz.

- **Tekrar kaldırıldı:** Aynı ağaç artık iki bölümde basılmaz. Maddi unsurlar yalnız özet + “Dosya teknik envanteri”ne atıf verir.
- **Kapsam:** Envanter ağacı paketteki **tüm dosyaları** (ses + ses dışı) kaynak yolda ve boyutla gösterir; teknik tablo ses dosyalarının biçim/kanal/örnekleme/SHA-256 bilgisini taşır.
- **Gizlilik:** Ağaçtaki ses dosyaları `reportRecordNameByText` ile takma ada çevrilir; “Raporda kayıt adları” ayarına uyar.
- **Sınır:** Ağaç 80 satırda kesilirse “tam liste delil paketindedir” yazar; sessiz kesme yok. Paket dışı elle eklenen kayıtta “dizin ağacı yok” denir.
- **Sütun seçimi:** Maddi unsurlar özeti “Rapor alanları → Teslim/iade materyalleri” seçimine uymaya devam eder.
- **Testler:** `birim` **2995 → 2999** (özet/ağaç ayrımı, ses dışı dosya, takma ad, satır sınırı); `tasarim` ağacın envanterde olduğunu ve takma ad kullanımını denetler. `sema`, `rapor`, `surum` yeşil.
- **Sıradaki iş:** kullanıcı seçecek.

## v2.419 — Delil edinme bilgisi görünür, tekrarlar kalktı

**KULLANICI NE GÖRECEK:** Delil paketinden gelen edinme bilgisi artık **Kayıt bilgileri → Delil edinme (paket beyanı)** panelinde kalıcı olarak görünür: kaynak ortam (model/etiket/seri/kapasite), kopya türü, araç, write-blocker, operatör, alınma zamanı, paket doğrulaması, paket/dosya yolu ve **gözlenen dosya zamanları**. Rapor “Kayıt kökeni” tablosunda kayıt cihazı/tarihi **(beyan)** olarak işaretlenir; “Delil edinme” tablosunda kaynak ortam **DELİL ORTAMI** adını taşır ve doğrulama sütunu **PAKET DOĞRULAMASI** olur. Gözlenen dosya zamanları raporda ayrı tabloda gösterilir.

- **Tekrar kaldırıldı:** Paket ortam etiketi artık `etiket · model · seri` birleşimi değil, **yalnız etikettir**. Model ve seri yalnız “Delil edinme” tablosunda yazar; aynı değer iki tabloda tekrarlanmaz.
- **Kalıcı panel:** Yükleme sonucu penceresi kapandıktan sonra da edinme bilgisi görünür. Paket dışı elle eklenen kayıtta panel “edinme tutanağı yok” der (uydurma yok).
- **Dosya zamanları:** `origin.fileTimes` değerleri arayüzde ve raporda görünür; **kayıt zamanı değildir** uyarısı korunur. Tablo sütunları “Rapor alanları”ndan açılıp kapatılabilir.
- **Adlandırma:** “CİHAZ” → “DELİL ORTAMI” (kaynak disk/USB/SD; kayıt cihazı değildir). Kayıt cihazı/tarihi beyanı köken tablosunda kalır.
- **Değişmeyen sınır:** Cihaz bilgisi edinme tutanağının **beyanıdır**; uygulama cihazı okumaz. “Doğrulandı” yalnız SHA-256 özeti tutuyorsa yazılır. Kanıt, deşifre ve onaylar değişmez.
- **Testler:** `birim` **2990 → 2995** (etiket tek sahipliği, dosya zamanı satırları); `tasarim` yeni panel ve tablo adlarını denetler. `sema`, `rapor`, `surum` yeşil.
- **Sıradaki iş:** maddi unsurlar / dosya teknik envanteri / dizin ağacı tekrarının kaldırılması (v2.420).

## v2.418 — Gömülü dosya bilgileri okunuyor ve görünüyor

**KULLANICI NE GÖRECEK:** Ses dosyasının kendi etiketi (kayıt zamanı, kodlama zamanı, sürüm, yazılım) artık daha çok biçimde okunur ve varsayılan olarak rapora girer. **Kayıt bilgileri → Gömülü metadata** satırında “Okunmadı” ile “Okundu, dosyada yok” ayrı yazar; eski kayıtlarda etiket okunmamışsa dosya açılışında bir kez okunur ve işlem günlüğüne yazılır. Rapor → **Dosyaya gömülü bilgiler** bölümünde kayıt, kodlama ve sürüm tarihleri ayrı sütunlarda görünür. Okunan değerler **beyandır**; kayıt zamanı kanıtı değildir.

- **Okuyucu düzeltmeleri:** WAV’da ses verisinden **sonra** yazılmış `LIST-INFO`/`bext` (kuyruk taraması), boyutu `0`/`0xFFFFFFFF` olan **streaming WAV**, **RF64/BW64** başlığı; MP3 **ID3v2.2** (TYE/TDA/TIM/TSS) ve **ID3v2.3** tarih alanları (`TYER`/`TDAT`/`TIME`); ID3v2.4 `TDRC`/`TDEN`/`TDRL`/`TSSE` korunur.
- **Okuyucu sürümü:** `embedded.reader` alanı eklendi (`EMBEDDED_READER = 2`). Eski “boş” okumalar çözümleme sırasında ve dosya açılışında **bir kez** yeniden denenir; sessiz kalmaz, günlüğe yazılır.
- **Dürüst durum:** Arayüzde “Okunmadı — ‘Dosyadan oku’ ile okuyun” / “Okundu (WAV) — dosyada gömülü metadata bulunamadı” / “kayıt: … · okundu …” ayrımı yapılır. Konteyner **bayt imzasından** tanınır (uzantıya güvenilmez).
- **Rapor:** Bölüm varsayılan **açık**; `includeEmbedded` varsayılan **açık**, bilinçli kapatma `embeddedExplicit` ile korunur. Eski dosyalarda alan yoksa varsayılan uygulanır. Tablo **6 sütun**: KAYIT · KAYIT ZAMANI (beyan) · KODLAMA ZAMANI (beyan) · SÜRÜM (beyan) · YAZILIM (beyan) · KAYNAK. Önceden ayrıştırılıp rapora hiç girmeyen `encodingAt`/`releaseAt` artık görünür.
- **Tarih güvenliği:** RIFF INFO tarihi `2024:05:01` artık doğru ay olarak çözülür (`metaDateMs`); `Date.parse`’ın yanlış yorumu (2024-01-01) engellenir. Rapor tarihleri `DD.MM.YYYY[ SS:dd]` biçiminde basılır.
- **Değişmeyen sınır:** Gömülü etiket **doğrulanmış kayıt zamanı değildir**; dosya zamanı (gözlem) ile çelişki uyarısı aynı kuralla çalışır. Etiket, kullanıcı beyanı alanlarına **otomatik yazılmaz**. Kanıt, deşifre ve onaylar değişmez.
- **Testler:** `birim` **2989 → 2990**; WAV kuyruk/streaming, ID3v2.2/2.3, konteyner imzası, RIFF tarih çözümü, `includeEmbedded` göçü ve rapor sütunları sınanır. `sema`, `rapor`, `tasarim`, `surum` yeşil.
- **Sıradaki iş:** köken/edinme/gömülü bilgisinin tekrarını kaldırma ve edinme paneli (v2.419).

## v2.417 — Çözümleme sonrası otomatik hazırlık

**KULLANICI NE GÖRECEK:** Çözümleme bitince rapor için gerekli ölçümler kendiliğinden hazırlanır. **Ayarlar → Model → Otomatik ölçüm** açıkken seviye/kırpılma, gürültü tabanı, SNR, bölüm sessizliği ve konuşmacı varsa perde ölçülür. Ses **bir kez** çözülür; sonuç işlem günlüğüne yazılır. Hata olursa sessiz kalmaz; ölçüm panelinde ve günlükte görünür.

- **Otomatik ölçüm:** varsayılan **açık**; “Tüm ölçümleri yap” düğmesi yine duruyor.
- **Gömülü bilgiler:** dosyadan zaten okunuyordu; **rapora otomatik dahil et** anahtarı (varsayılan kapalı) veya rapor hazırlığındaki **tek tık** ile rapora girer.
- **Anonim konuşmacı ön-ataması:** varsayılan **kapalı**. Açılırsa boş bölümler S1/S2… gruplarına ayrılır; kimlik tespiti değildir; ilk seferde ~97 MB model indirir. Mevcut atamalar korunur.
- **Geçersizleştirme:** bölüm zamanı değişince sessizlik/perde, konuşmacı değişince perde sıfırlanır; eski ölçüm sessizce kullanılmaz.
- **Sınır:** spektrogram “incelendi” beyanı, bölüm onayı, sorular/cevaplar ve uzman metinleri otomatikleştirilmez.
- **Sıradaki iş:** kullanıcı seçecek (v2.418).

## v2.416 — Doğrulama özeti eklendi

**KULLANICI NE GÖRECEK:** Rapor → Kontrol sekmesinde yeni **Doğrulama Özeti** kartı var. Metinleri düzelttikten sonra hangi bölümlerde değişiklik yapıldığını, kaç bölümün değişmediğini, ilk metni olmayan bölümleri ve en çok değişen bölümleri gösterir. Terim yazım farkı, konuşmacı kodu çakışması, zaman sorunu ve kapsam tek bakışta görünür.

- **Bölüm durumu:** toplam bölüm · onaylı · kontrol bekleyen · belirsiz · anlaşılmadı.
- **Metin değişikliği:** değişiklik yapılan · değişmeyen · yalnız biçim değişti · ilk metin yok · metin yok.
- **En çok değişen bölümler:** değişen kelime sayısına göre ilk 5; tıklanınca ilgili bölüme gider.
- **Tutarlılık:** terim yazım farkı · konuşmacı kodu çakışması · zaman sorunu · kapsam ve bölümlenmemiş aralık.
- **Sınır:** rapora girmez; bir değerlendirme notu değildir. İlk metin yoksa karşılaştırma yapılamaz; yalnız son metin vardır.
- **Veri:** yeni kalıcı alan yok; mevcut bölüm metinleri ve ilk metin anlık karşılaştırılır.
- **Nöbetçi:** `birim`, `tasarim` ve `surum` testleri kartı, yasaklı sözcükleri ve belge/yardım kapsamını denetler.
- **Sıradaki iş:** kullanıcı seçecek (v2.417).

## v2.415 — Kelime hata oranı (WER) kaldırıldı

**KULLANICI NE GÖRECEK:** Rapor ve ses kartındaki **WER (kelime hata oranı)** ölçümü kaldırıldı. WER, otomatik çözümleme modelinin ham çıktısını bir referansa göre puanlayan bir yazılım testidir; 56.12 deşifre raporunun bulgusu değildir. Deşifreyi dinleyip düzelten ve onaylayan bilirkişidir; rapor bu doğrulamayı anlatır, model doğruluğu iddiası taşımaz.

- **Rapor:** “Kelime Hata Oranı Ölçümü (WER)” bölümü, WER tablosu ve sütunları kaldırıldı. Rapor **24 → 23 bölüm**; gövde sırası **23 → 22**; varsayılan arşiv **11 → 10**.
- **Arayüz:** Ses kartındaki “WER — çözümleme doğruluğu” paneli ve “WER (referans)” ölçüm çipi kaldırıldı. Ölçüm çipleri **5 → 4**; rapor alanları **14 → 13** tablo.
- **Otomatik taslak:** Sınırlılık/sonuç taslağındaki “kelime hata oranı hesaplandı” cümlesi kaldırıldı.
- **Korunan veri:** `asrText` (modelin ham çıktısı), `transcribedWithModel` ve `transcribedAt` delil şeffaflığı için korunur. `expectedText` / `referenceSegments` eski veri olarak saklanır; arayüzden kaldırılır. Eski dosyalar bozulmaz; WER anahtarı normalize sırasında düşer.
- **Gerekçe:** Bağımsız referans yoksa WER zaten ölçülemez; referans uzmanın kendi düzeltilmiş metniyse ölçüm döngüsel olur. Rapor, uzman doğrulamasını anlatır; yazılım benchmark’ı taşımaz.
- **Temizlik:** WER hesaplama/durum/panel fonksiyonları, metin anahtarları, CSS kuralları ve ilgili testler kaldırıldı. `surum-testi` WER bölümünün, tablo tanımının ve metin/fonksiyon adlarının geri gelmesini engeller.
- **Sıradaki iş:** kullanıcı seçecek (v2.416).

## v2.414 — Temizlik, belge tazeliği ve ölü metin

**KULLANICI NE GÖRECEK:** Raporun görünür içeriği **değişmedi**. Ayarlar →
“Kendi varsayılan metinlerim” panelindeki iki konum etiketi düzeltildi: kaldırılmış
“Ek” kavramı yerine **“Rapor · hukuki ve yöntemsel dayanaklar”** ve
**“Belgeler / Teslim · kontrol listesi”** yazıyor. Demo paketi 24 bölümlü güncel
yapıya çekildi; `OKUBENI.md` artık “EK-5” yerine **Belgeler / Teslim** diyor.

- **Ölü metin:** v2.411–v2.413'te kaldırılan kapak, künye, özet, inceleme özeti
  ve son kontrol listesinden kalan **28 `REPORT_TEXT` anahtarı** silindi
  (`rs*` grubu, `techHeading`, `speakerDurationHeading`, `deliveryCheckTitle`,
  `expertTitleHeading`, `reportNoLabel`, `fileMissing`, `defaultField`,
  `speakerVerifiedNote`, fizikî dosya başlıkları). Kaldırılan ASR tablosunun ölü
  `reportAsrRows` üreteci de silindi.
- **Metin envanteri:** `tools/metin-envanteri.mjs` artık `defaultTextFor('...')`
  ve alias haritaları gibi **dolaylı erişimi** sayar. Önceki sürüm 10 aktif
  metni yanlışlıkla “Kullanılmıyor” gösteriyordu. Kaynakta bulunmayan grup
  anahtarı artık testi kırar; 12 kaldırılmış anahtar gruptan çıkarıldı.
- **Belge tazeliği:** README'deki “dokuz ana bölüm / inceleme özeti” iddiası,
  OZELLIKLER'deki 19 bölüm ve kalite kontrolü satırları, DELIL_EDINME'deki
  v2.213 sürüm iddiası ve BILINEN_SORUNLAR'daki Prettier notu düzeltildi.
- **Düzen:** Yedi tarihsel plan `docs/ARSIV/` altına taşındı; `docs/ARSIV/OKUBENI.md`
  dizini eklendi. `AGENTS.md` yalnız güncel durumu gösterir.
- **Demo:** 36 → 24 bölüm; kaldırılmış bölüm anahtarları ve ölü `report.fields`
  verisi temizlendi; ses baytları değişmedi.
- **Sürüm notları:** `VERSION_NOTICES` 320 → 41 kayıt (son 40 + kritik v2.87).
  Eski 279 not `docs/ARSIV/SURUM_NOTLARI_ARSIV.md` dosyasına taşındı; pencere
  yalnız son 40 sürümü gösterir ve arşive yönlendirir. `app.js` ~147 KB küçüldü.
- **Nöbetçi:** `surum-testi` silinen 28 metin anahtarının geri gelmesini;
  `metin-envanteri` kaynakta olmayan grup anahtarını denetler.
- **Sıradaki iş:** kullanıcı seçecek (v2.415).

## v2.413 — Sekiz tekrar bölüm kaldırıldı

**KULLANICI NE GÖRECEK:** Raporu şişiren sekiz bölüm kaldırıldı: **inceleme
özeti (denetim kaydı) · kalite kontrolü · son kontrol listesi · görev alanı dışı
beyan · kişisel veri/gizlilik · ses iyileştirme · metne dönüştürme yöntemi ·
terim listesi**. Rapor **32 → 24 bölüm**. Veriler dosyada korunur; yalnız rapora
basılmaz. Teslim kontrolü **Belgeler / Teslim** penceresinde canlı durur.

- **Bölüm:** 8 tanım, gövde sırası, 56.12 şablon sırası ve önerilen arşivden kaldırıldı.
- **Üç çıktı:** HTML/DOCX/UDF üreticileri ve ilgili metinler kaldırıldı; ölü yardımcılar (`reviewSummaryRows`, `reportQcRows`, `renderReportQc`, `transcription` tablosu) temizlendi.
- **Ayarlar:** “Kalite kontrolü ek alanları” paneli kaldırıldı; imza bloğu ve tablo sütunları ayarı duruyor.
- **Göç:** Eski dosyalardaki `asr`/`enhance`/`qc`/`ek5` anahtarları artık bölüm üretmez; veri silinmez.
- **Nöbetçi:** `birim`, `sema`, `rapor`, `tasarim` testleri yeni 24 bölüme göre güncellendi.
- **Sıradaki iş:** kullanıcı seçecek (v2.414).

## v2.412 — Ön bilgi bölümleri kaldırıldı

**KULLANICI NE GÖRECEK:** Rapor künyesi, raporun kısa özeti ve içindekiler
bölümleri **tamamen kaldırıldı**. Rapor doğrudan **1. bölümle** (görevlendirme,
incelemenin konusu ve sınırları) başlıyor. Bilirkişi adı, unvanı, sicil no,
uzmanlık alanı ve tarafsızlık beyanı artık raporun sonundaki **imza bloğunda**;
rapor no ve tarih üst/alt bilgide. **Veri kaybı yok**, rapor kısaldı.

- **Bölüm:** `coverFields`, `summary`, `toc` tanımları ve `REPORT_FRONT_KEYS`
  kaldırıldı; bölüm sayısı **35 → 32**.
- **Üç çıktı:** HTML/DOCX/UDF ön bölüm üreticileri kaldırıldı; sentetik/demo
  uyarısı gövdenin başına taşındı.
- **Alan görünürlüğü:** `REPORT_FIELD_DEFS`, `normalizeReportFieldVisibility`,
  `reportFieldVisible` ve “Künye düzeni” biçim seçeneği kaldırıldı. Tablo
  sütunları ayarı duruyor.
- **İmza bloğu:** varsayılan açık; uzmanlık alanı ve tarafsızlık beyanı burada.
- **Nöbetçi:** `birim`, `sema`, `rapor` ve `tasarim` testleri yeni yapıya göre
  güncellendi.
- **Sıradaki iş:** kullanıcı seçecek (v2.413).

## v2.411 — Rapor kapağı kaldırıldı

**KULLANICI NE GÖRECEK:** Raporun başındaki büyük kapak bloğu (T.C. · mahkeme
adı · ADLİ VE KRİMİNALİSTİK İNCELEMELER · BİLİRKİŞİ RAPORU · 56.12 satırı ·
parantezli not) artık basılmıyor. Rapor doğrudan **dört köşe üst bilgi** ve
**rapor künyesi**yle başlıyor. Mahkeme, dosya no, taraflar, bilirkişi, sicil,
uzmanlık alanı, rapor no ve tarih **künyede korunuyor**; veri kaybı yok. Üst
bilgi `BİLİRKİŞİ RAPORU` + `RAPOR NO`yu taşımaya devam eder.

- **Bölüm:** `cover` tanımı, `REPORT_FRONT_KEYS` ve minimal preset kaydı
  kaldırıldı; ilk ön bölüm `coverFields` (RAPOR KÜNYESİ).
- **Üç çıktı:** HTML/DOCX/UDF kapak başlık üreticileri kaldırıldı;
  `coverLines`/`coverLine`/`trDative`/`REPORT_FAMILY_LINE` ölü kodu temizlendi.
- **Sentetik/demo uyarısı:** kapakla birlikte kaybolmasın diye künyenin başına
  taşındı (üç çıktıda).
- **Eksik dosya no metni:** “Kapak ve alt bilgi boş kalır” → “Künye ve alt bilgi
  boş kalır”.
- **Ek/tutanak:** künye/toc/imza kapatma listesi güncellendi; ekranda kapak
  şeridi zaten yok.
- **Nöbetçi:** `birim [132]` 35 bölüm; `rapor` Senaryo 1 kapak yok + künye var;
  `tasarim [2ee]/[2ep]` kapak üreticisi yok.
- **Sıradaki iş:** kullanıcı seçecek (v2.412).

## v2.410 — Rapor sayfasının dört köşesi yeniden planlandı

**KULLANICI NE GÖRECEK:** Raporun her sayfasında dört köşe artık şu düzende:
**sol üst BİLİRKİŞİ RAPORU · sağ üst RAPOR NO · sol alt RAPOR TARİHİ · sağ alt
Sayfa N / M**. Sol üstteki **Dosya No** ve sol alttaki **56.12 uzmanlık alanı**
kaldırıldı; bu bilgiler **kapakta ve künyede** durmaya devam eder (veri kaybı
yok). Ekranda üst şerit ve belge sonu alt şerit aynı metni gösterir; sayfa
numarası sayfalı önizlemede/çıktıda görünür. Yazdırma/PDF ve Word (.docx) aynı
dört köşeyi basar.

- **Tek kaynak:** `reportChrome(c)` — sol üst başlık, sağ üst rapor no, sol alt
  rapor tarihi. `@page` margin box'ları, DOCX `header1.xml`/`footer1.xml` ve
  ekran şeridi aynı değerleri okur; kopya metin yok.
- **Boş alan uydurulmaz:** rapor no veya tarih yoksa o köşe boş kalır; “—” ile
  doldurulmaz.
- **Ek/tutanak belgeleri:** ekran üst şeridi yalnız ana raporda çıkar; bölüm eki
  ve teslim/iade/zarf tutanaklarında kapak başlığı basılmaz (mevcut kural).
- **Üst yazı:** kendi standardı değişmedi (Dosya No / ÜST YAZI / uzmanlık /
  sayfa).
- **Nöbetçi:** `birim [201]` dört köşeyi ve boş alan kuralını; `rapor` Senaryo 64
  DOCX köşelerini; `tasarim [2ep]` `@page` köşelerini ve “Dosya No/uzmanlık yok”
  kuralını denetler.
- **Sıradaki iş:** kullanıcı seçecek (v2.411).

## v2.409 — Rapor içi ek katmanı kaldırıldı

**KULLANICI NE GÖRECEK:** Raporun sonunda ayrı “Rapor eki 1…N” katmanı artık
yok; tüm bölümler tek gövde listesinde. Eski dosyalar açılınca eke taşınmış
bölümler gövdeye döner; özel ek metinleri serbest blok olarak korunur (içerik
kaybı yok). Üst yazının **EK-1/EK-2…** belge ekleri aynen çalışır. “Künye
alanları” listesindeki ham `annexList` ve “Rapor içi ekler” ipucu kaldırıldı.

- **Veri modeli:** `REPORT_ANNEX_DEFS`, `annexPlacement`,
  `layout.annexes/annexOrder/annexMeta`, `reportAnnex*` üreticileri ve
  `annexList` alanı kaldırıldı.
- **Göç:** `normalizeCase` eski dosyada eke taşınmış bölümü gövdeye açar
  (arşivli ve üst yazı bölüm ekine ait olanlar hariç); `annexMeta` metnini
  `lx-*` serbest bloğuna taşır. İkinci açılışta tekrar üretmez.
- **Üç çıktı:** HTML/DOCX/UDF tek gövde döngüsü; “Rapor eki N.” ve EKLER
  sarmalayıcısı yok. `rapor-tutarlilik-testi` Senaryo 20b göçü üç çıktıda sınar.
- **Nöbetçi:** `surum-testi` kaldırılan adları/sabitleri; `sema-testi` göç
  kurallarını (gövde, arşiv, üst yazı sahibi, idempotent) denetler.
- **Yardım:** rapor içi ek anlatımı kaldırıldı; “Ekler” ve “Belge ekleri”
  ayrımı güncellendi.
- **Sıradaki iş:** v2.410 yeni konu seçimi.

## v2.408 — Yardım ekranı ve belge tazeliği

**KULLANICI NE GÖRECEK:** Yardım penceresi kısalır ve yalnız bugünkü davranışı
anlatır. 207 sürüm notu yardımdan çıkarıldı; geçmiş
`docs/ARSIV/YARDIM_GECMISI.md` dosyasında duruyor. “Rapor no”, “Dosya görünümü”
ve `[duyulmuyor]` / `[anlaşılmaz]` ayrımı yardımda korunur. Uygulamanın
çalışması, rapor ve üç çıktı değişmez.

- **Yardım içeriği `assets/help-content.js` modülüne taşındı.** `index.html`
  220 KB → 66 KB; yardım 155 KB’lik tek satırdan 44 KB’lik modüle indi.
  Pencere boş kabuk olarak açılır, içerik açılışta yazılır.
- **207 “Son değişiklikler (vX)” bölümü arşive taşındı:**
  `docs/ARSIV/YARDIM_GECMISI.md`. Yardımda sürüm etiketi kalmadı.
- **Çelişki giderildi:** aynı yardım metni bir yerde “Rapor içi ekler”i
  anlatıyor, başka yerde “Rapor içi ek kaldırıldı” diyordu; tarihçe ayrılınca
  güncel davranış tek anlatıma indi.
- **Eksilen güncel konular eklendi:** “Rapor no ve belge kimliği”, “Dosya
  görünümü”; gözlem ayrımı `[duyulmuyor]` / `[anlaşılmaz]` olarak yazıldı.
- **Nöbetçi:** `surum-testi` yardımda “Son değişiklikler”, `(vX.Y)` etiketi,
  50’den çok bölüm ve 70 KB üstü boyut ararsa kalır; `help-content.js` import
  sürümü `APP_VERSION` ile karşılaştırılır.
- **`docs/CSS_BORCU.md` ölçümle hizalandı:** 979 kural · 26+55+6 `!important`
  · 60/500 ölü bildirim · 15 `.main-area`; eşikler testle aynı.
- **`AGENTS.md` kural kayması düzeltildi:** `scrollIntoView` yasağı iki
  belgelenmiş istisnayla yazıldı; `app.js` tarifi Prettier biçimine çekildi.
- **Sıradaki iş:** v2.409 rapor eki (annex) katmanı kararı.

## v2.407 — Ölü kod, ölü metin ve belge tazeliği

**KULLANICI NE GÖRECEK:** Görünür hiçbir şey değişmez; rapor, ekran ve çıktılar
aynı çalışır. Bu sürüm yalnız **kullanılmayan kodu, kullanılmayan rapor
metinlerini ve eskimiş belge satırlarını** temizler. Amaç: ileride bir geliştirici
“çalışıyor sandığı” ölü bir yola bağlanmasın, danışmana gösterilen metin
envanterinde ölü metin görünmesin.

- **16 ölü fonksiyon silindi.** 10'u üretimde hiç çağrılmıyordu
  (`reportTypeLabel`, `moveReportAnnex`, `moveReportAnnexTo`,
  `toggleAnnexPlacement`, `applyPresentationPlacement`,
  `applyDefaultReportLayout`, `renderReportAnnexEditor`, `reportChecklistRows`,
  `limitsMeasuredText`, `letterSideTabPref`); 6'sı **yalnız testlerde**
  yaşıyordu (`addReportAnnex`, `removeReportAnnex`, `patchReportAnnexMeta`,
  `moveSectionIntoAnnex`, `unplaceAndReorder`, `expertFieldShort`). Testler
  canlı karşılıklara (gerçek çıktı/düzen) taşındı.
- **18 ölü `REPORT_TEXT` anahtarı silindi.** Bunların bir kısmı testlerde
  “beklenen metin” olarak duruyordu; başlık metinleri artık tek kaynaktan
  (`REPORT_SECTION_DEFS` → `SEC_TITLE`) okunuyor. Böylece aynı başlığın iki
  kopyası arasında sessiz kayma riski kalktı.
- **Belge tazeliği:** `docs/GELECEK_PLANI.md` gerçek sürümü gösterir;
  `docs/SIRADAKI_PLAN.md` içindeki “v2.394 canlıda” çelişkisi kaldırıldı.
- **Yeni nöbetçi:** `surum-testi` [13] silinen isimlerin geri gelmesini,
  [14] plan belgelerinin sürüm tazeliğini denetler.
- **Ertelendi:** rapor eki (annex) katmanının kaldırılması/göçü **v2.408**
  kararına bırakıldı; eski dosya verisi ve çıktı davranışı bu sürümde
  değiştirilmedi.

## v2.406 — Gizlilik ve çıktı kimliği

**KULLANICI NE GÖRECEK:** Raporda özgün dosya adı (kişi adı içerebilir) yerine
**KAYIT-01, KAYIT-02…** görünür; bu **varsayılandır**. Dosya adını raporda
görmek isterseniz **Rapor → ⚙ → Biçim → “Raporda kayıt adları”** alanından
“Özgün dosya adı”nı seçin. Eşleme raporda değil, **paket manifestinde**
(`manifest.json`) tutulur. **PDF başlığı nötrdür** (“Bilirkişi Raporu – Dosya
No: …”; üst yazıda “Üst Yazı – Dosya No: …”); uygulama adı/sürümü metadata’ya
düşmez. Dışa giden belge/paket adları **ASCII**’ye çevrilir. `belgeler.json` ve
paket manifestinde ürün sürümü yerine **biçim sürümü** yazılır.

- **Takma ad:** `reportRecordAliases`, `reportRecordMap`, `reportRecordName`,
  `reportRecordNameByText`, `aliasPitchText`. `case.report.anonRecords`
  (varsayılan açık). Rapor yolları: s5 başlıkları (HTML/DOCX/UDF), envanter,
  köken, gömülü, edinme, ASR, bütünlük, günlük, seviye, WER, konuşmacı
  tablosu/süreleri/perde, okuma metni, soru dayanağı, materyal ağacı, fizikî
  materyal ilişkisi. Veri fonksiyonları (`speakerRows`, `speakerDurationRows`,
  `speakerGroups`) **ham adı korur**; takma ad rapor sarmalayıcılarındadır.
- **Efsane:** takma ad açıkken tam ad eşlemesi (KAYIT NUMARALARI) yazılmaz.
- **PDF:** `neutralDocumentTitle` + `applyDocumentTitle`/`restoreAppDocumentTitle`;
  `renderReport`, `renderLetter`, `setReportDoc`, `switchView`, `beforeprint`.
- **Manifestler:** `belgeler.json` → `manifestVersion: 2` (appVersion yok);
  `akis.package.v1` → `manifestVersion: 1` + `materials[].alias/name/sha256`.
- **Dosya adı:** `safeName` ASCII katlama (İ/ı/Ğ/ğ/Ü/ü/Ş/ş/Ö/ö/Ç/ç).
- Test: `birim [200]`, `rapor` Senaryo 74, `tasarim [2dk]`.

## v2.405 — Belgeler merkezi ve teslim

**KULLANICI NE GÖRECEK:** Rapor ekranı → **⋯ Diğer → Belgeler / Teslim** tek
pencerede teslim hazırlığı: belge setini (üst yazı + ekler) seçip **UDF + DOCX**
ZIP indirme; **UYAP alındısı** (tarih/saat, evrak türü, portal işlem/alındı no,
gönderilen dosya, not); **imzalı UDF** dosyasının **SHA-256** özeti (cihazda
hesaplanır); **teslim kontrolü** listesi. Kontrol listesinde durum **✓ Tamam ·
✗ Eksik · i Bilgi** olarak sembol + sözcükle yazılır; **“otomatik denetim”**
ifadesi kaldırılmıştır. **`.akis`** paketinin içine `manifest.json` ve
`MANIFEST.sha256` eklenir. Uygulama portala göndermez, e-imza üretmez.

- **Şema:** `case.uyapReceipt` (at, docType, portalNo, fileName, note),
  `case.signedUdf` (name, sha256, at, note), `case.deliveryRecord`
  (lastZipAt, lastZipName). Normalize + birleştirme + önizleme taşır;
  `isEmptyCase` alındı/özeti veri sayar.
- **Kontrol listesi:** `deliveryStateSymbol`; EK-5 tablosunda ve pencerede
  `✓/✗/i` + sözcük. Yeni satırlar: UYAP alındısı, imzalı UDF SHA-256, belge
  paketi. “Bilgi” eksik değildir; kısmi alındı/geçersiz özet “Eksik”.
- **Belge seti:** `deliveryDocuments` (üst yazı + `letterAnnexNumbering`);
  `buildDocumentsZip({include})` seçimli; eski çağrı tümünü alır. ZIP üretilince
  `deliveryRecord` yazılır.
- **Paket manifesti:** `packageManifestFor` (saf) + `manifestSumLine` +
  `sha256HexOfText`; `manifest.json` ve `MANIFEST.sha256` pakete eklenir.
  Not defteri metni manifeste **girmez**; ses baytları yeniden hash’lenmez.
- **Pencere:** `#deliveryDialog`; belge seçimi oturumluktur; alındı/hash dosyaya
  yazılır. Kırpma yok: gövde kaydırılır, tablo sarar.
- Test: `birim [199]`, `rapor` Senaryo 73, `tasarim [2dj]`.

## v2.404 — Otomatik anlatım taslakları

**KULLANICI NE GÖRECEK:** **Kısa özet**, **İnceleme yöntemi**, **Teknik
sınırlılıklar** ve **Sonuç** alanlarında **“Taslak oluştur”** düğmesi vardır.
Düğme **ölçülen verilerden** metin üretir: inceleme konusu · materyal · yöntem ·
temel bulgular (sayılar) · sınırlılık · sonuç başlığı. **Yöntem üç paragraftır**
(yöntem · bilimsel dayanak · teknik dayanak). Taslak **kendiliğinden rapora
girmez**; yalnız açık tıklamayla alana yazılır; alanda kayıtlı metin varsa önce
**onay** istenir. **Otomatik hukuki kanaat üretilmez.** Sınırlılıklar bölümü
ölçümlerden otomatik beslenir; **ölçüm yoksa satır yazılmaz**. Kanıt ve onaylar
etkilenmez.

- **`narrativeFacts(c)`** (saf): materyal/bölüm, `segReview` dağılımı, süre,
  konuşmacı kodları, `LEVELS_SCHEMA` seviye/kırpılma, `SILENCE_SCHEMA` sessizlik,
  WER, `voiceCheck`, gömülü metadata, `segmentCoverage`, `segmentLengthInfo`,
  `segmentTimeIssueIndexes`.
- **`narrativeParagraphs(text)`** (saf): boş satır varsa oradan, yoksa satırlardan
  paragraf üretir; HTML `<p>`, DOCX/UDF ayrı paragraf (üçü aynı metin).
- **`limitsMeasuredLines(c)`**: yalnız gerçekleşmiş/ölçülmüş kalemler. Seviye,
  sessizlik, WER, konuşmacı tutarlılığı, gömülü metadata, kapsam, uzun bölüm,
  zaman sorunu, kontrol dağılımı. `limitsMeasuredText` geriye uyum için korunur.
- **Taslak üreticileri:** `summaryDraftText`, `methodDraftText`,
  `limitationsDraftText`, `conclusionDraftText`. Boş dosyada dürüst cümle.
- **Arayüz:** `NARRATIVE_DRAFTS` haritası + `data-rse-draft` düğmesi; dolu alanda
  `askConfirm`; yazınca `input` olayıyla kaydedilir, önizleme tazelenir.
- **`DEFAULT_METHOD`** üç paragrafa ayrıldı; `s4` üç çıktıda paragraflara bölünür.
- Test: `birim [198]`, `rapor` Senaryo 72, `tasarim [2dg]` (3 ek).

## v2.403 — Terminoloji, başlık ve dil birliği

**KULLANICI NE GÖRECEK:** Rapor artık tek terim kullanır: **Deşifre**. Bölüm
başlıkları **“KAYIT BAZINDA BULGULAR VE DEŞİFRE”** ve **“DEŞİFRE GÖSTERİM
ANAHTARI”**dır. Süreler **dk:sn** (ör. **03:12**), tablo başlığı **“SÜRE
(dk:sn)”**; konuşmacı aralığı **“İLK DUYULMA – SON DUYULMA”**. Dosyalar arası
kişi eşleştirmesi raporda **“tarafımca yapılan eşleştirme”** (ekranda **elle
eşleştirme**) olur. **Görevlendirme** bölümü üç parçadır: görevlendirme bilgisi ·
kapsam ve sınırlar · inceleme konusu; boş alan **uydurma cümle üretmez**. Soru
yoksa **“Görevlendirme yazısında bilirkişiye soru yöneltilmemiştir.”** yazılır.
Rapor kendi işini **birinci kişiyle** anlatır (“tarafımca”); üçüncü kişi
“bilirkişi tarafından” denmez. **Hukuki/yöntemsel dayanaklar** hukuki görüş
içermez. **Ses düzeyi** değerleri **ölçülür** (“tahmin” denmez) ve kalibre
edilmiş dB SPL ölçümü olmadığı yazılır. Kanıt, onay ve hesaplar değişmez.

- **Şema/başlıklar:** `s5` ve `notationKey` başlıkları; `REPORT_COLUMN_LABELS`
  `speakerDurations`/`materialSpeakers` süre ve aralık başlıkları.
- **Metinler (`REPORT_TEXT`):** `termsIntro`, `warnLanguage`, `speakerDurationHeaders`,
  `speakerFootnote`, `speakerCodeNote`, `speakerMethodNote`, `speakerVerifiedNote`,
  `scopeNoteText`, `defaultConclusion`, `annexLegalText`, `privacyText`,
  `physicalIntro`, `physicalNoIndexWarning`, `qcIntro`, `qcNote`, `techIntro`,
  `originIntro`, `speakerIntro`, `werIntro`, `levelIntro`, `materialTreeEmpty`;
  yeni `noQuestionsText`.
- **Görevlendirme:** `assignmentLeadText` + `assignmentSectionParts` (saf). HTML,
  DOCX ve UDF aynı parçaları basar.
- **Arayüz:** kişi panelinde “elle eşleştirme”; yardım ekranı ve OZELLIKLER yeni
  terimlerle.
- **Ölçülen hata (düzeltildi):** `reportNoFor` kısa kimlikteki `-` karakterini
  temizler; rapor no her zaman `R-<yıl>-<A-Z0-9…>` (birim testi 5 kez üst üste
  yeşil).
- **Test:** `birim [197]`, `rapor` Senaryo 71.

## v2.402 — Fizikî materyal: zarf açma ve maddi unsurlar ağacı

**KULLANICI NE GÖRECEK:** Fizikî dosya/mühürlü zarf teslim alındıysa **Dosya →
Fizikî dosya → Zarf açma / materyal sayımı** bölümüne açılma tarihi/saati,
**açan** ve **tanık** yazılır. Yeni **Zarf açma tutanağı (UDF/DOCX)** yalnız
girilen bilgiyi basar; boş alan “—” görünür. Materyale **kapasite/boyut** (ör.
32 GB) eklenebilir. Rapordaki **“Bilirkişiden gözlemlenmesi ve incelenmesi
istenen maddi unsurlar”** bölümü artık **cihaz/ortam düzeyinde metin ağacıdır**:
fizikî dosya, USB/CD/DVD/zarf etiketi, seri no, kapasite, mühür ve edinilen
dijital ortamın klasör/dosya ağacı. **Teknik dosya envanteri tablosu ayrı
kalır**; biri “ne teslim edildi”, diğeri “hangi dosya hangi teknik özellikte
incelendi” sorusunu cevaplar. Kapattığınız materyal sütunu (ör. seri no) ağaçta
da görünmez. Teslim/iade tutanakları değişmedi; kanıt ve onaylar etkilenmez.

- **Şema:** `physicalFile.openedAt/openedBy/witness/openingNote`; materyal
  `capacity`. `normalizePhysicalFile`/`normalizePhysicalItem` korur;
  `physicalFileActive` zarf açma alanlarını da veri sayar.
- **Tutanak:** `physicalTutanakTitle/Case/Blocks` içinde `opening` türü;
  `physicalOpeningRows` + `physicalSignatureTable('opening')` (AÇAN/TANIK).
  Dosya adı `Tutanak_ZarfAcma_<no>` (`physicalTutanakName`). Boş açma bilgisinde
  **onay** istenir; tutanak yine `—` ile dürüst kalır.
- **Ağaç:** `materialTreeLines` (saf) → `inventoryTreeLines` + `inventoryTree`.
  Kaynak yalnız `physicalFile` ve `case.disks`; uydurma satır yok. 80 satırlık
  sınırda `materialTreeTruncated` yazılır (sessiz kesme yok). `reportColumnOn(
  c,'physicalItems',…)` ile sütun seçimine uyar.
- **Rapor:** s3 üç çıktıda (HTML/DOCX/UDF) `materialTreeLines` kullanır; HTML
  `<pre class="paper-tree">` (monospace, `pre-wrap`, yatay kaydırma yok).
  Giriş cümleleri resmî dile çekildi (`defaultInventoryIntro`, `fileInventoryIntro`).
- **Arayüz:** çekmecede “Zarf açma / materyal sayımı” bölümü (`data-pf="root"`,
  beyaz liste `PHYSICAL_ROOT_KEYS`), materyal kartında kapasite alanı, panelde
  “Zarf açma” KPI'si ve zarf tutanağı düğmeleri (UDF/DOCX).
- **ÖLÇÜLEN HATA (düzeltildi):** yeni dosyada `handoverRecord` **varsayılan
  arşivde** olduğu için teslim/iade/zarf tutanakları **boş** üretiliyordu
  (tarayıcıda 524 baytlık boş UDF). `physicalTutanakCase` artık tutanak bölümünü
  arşivden çıkarır; üç tutanak da içerik taşır (ölçüm: zarf 1.894 · teslim 2.045
  bayt). `birim [196]` bu hatayı ayrıca sınar.
- **Test:** `birim [196]`, `rapor` Senaryo 70, `tasarim [2dg]` (6 ek).

## v2.401 — Belge kimliği ve künye tutarlılığı

**KULLANICI NE GÖRECEK:** Her dosyada artık **RAPOR NO** var (ör. `R-2026-A1B2C3`).
Kapakta **RAPOR TARİHİ'nin hemen altında** görünür; dosya numarasıyla (mahkemenin
numarası) karışmaz ve **56.12 uzmanlık kodu değildir**. Rapor no ilk üretimde
yazılır, her açılışta değişmez. **Dosya bilgileri → Bilirkişi künyesi → Rapor no**
alanından elle değiştirebilirsiniz; elle yazdığınız değer korunur. **Sicil
numarası** etiketi her yerde aynı: **Bilirkişilik Sicil No** (önce “Sicil No”,
“BİLİRKİŞİ SİCİL NO” gibi farklı yazımlar vardı). QR **yoktur**; doğrulanabilir
hash sayfası olmadan süs olurdu.

- `case.report.no` + `case.report.noManual` (schema). Biçim `R-<yıl>-<kısa kimlik>`;
  yıl dosya açılışından (`createdAt`, yoksa rapor tarihi, yoksa bu yıl). Biçim ve
  türetme `reportNoFor`/`reportNoYear` (app.js) — TEK KAYNAK.
- Yeni dosyada **ilk üretimde yazılır** (`freshCase`); mevcut dosyada `report.no`
  boşsa aynı değer türetilir (deterministik, kimlikten).
- **Kapak/künye:** `reportRows` içine `reportNo` satırı; `REPORT_FIELD_DEFS.coverFields`
  +20. alan; `KUNYE_PAIRS` ile **rapor tarihinin altında (sağ sütun)**. Üç çıktı
  (HTML/DOCX/UDF) aynı satırı basar.
- **Dosya bilgileri çekmecesi:** `#reportNo` alanı; `CASE_MIRROR` ile
  `reportNo ↔ report.no`. Elle değişiklik `noManual` yazar; otomatik üretim ezmez.
  Elle yazılan rapor no **dosyayı dolu sayar** (`isEmptyCase`); otomatik türetilen
  saymaz (hayalet dosya olmaz).
- **Sicil etiketi tek kaynak:** `REPORT_TEXT.registryNoLabel` → künye
  (`BİLİRKİŞİLİK SİCİL NO`), rapor imza bloğu ve DOCX/UDF (`Bilirkişilik Sicil No`),
  üst yazı (`Bilirkişilik Sicil No:`). `signatureRegistry` kaldırıldı.
- **Dosya no ↔ rapor no:** dosya numarası üst bilgide/sol üstte kalır; 56.12 sol
  altta kalır. Birleştirme/önizleme `report.no` taşır (sessiz ezme yok).
- **Test:** `birim [195]` (23 kontrol), `rapor` Senaryo 69 (üç çıktı aynı),
  `surum` kimlikleri (`#reportNo`). Önceki künye alanı sayısı 19 → **20**.

## v2.394 — Çoklu bölüm eki (yeniden uygulama)

**KULLANICI NE GÖRECEK:**
- Üst yazı → **Belge ekleri** → **＋ Bölüm eki** artık **yeni bir grup** açar. Grup adı sorulur; öneri olarak **Kapsam ve Yöntem · Delil ve Köken · Bulgular ve Deşifre · Ölçümler ve Konuşmacılar · Değerlendirme ve Sonuç · Teknik Ayrıntı · Tutanak ve Kayıtlar** gösterilir; kendi adınızı da yazabilirsiniz.
- Aynı bölüm listesinden seçim yapılır. **EK-2, EK-3, EK-4…** ayrı gruplar oluşturulabilir.
- **Yeni dosyada varsayılan gruplar:** Bölümler önerilen grup adlarıyla (Kapsam ve Yöntem, Delil ve Köken, Bulgular ve Deşifre, Ölçümler ve Konuşmacılar, Değerlendirme ve Sonuç, Tutanak ve Kayıtlar) **EK-2…** olarak hazırlanır; arşivli bölüm girmez. Gereksiz grup silinince bölümleri rapora döner. Mevcut dosyada **Varsayılan gruplar** düğmesi aynı kurulumu onayla yapar.
- **Grup önerisi tooltip'te:** Rapor iskeleti başlığında ve ek düzenleyicideki bölüm seçeneklerinde **“Önerilen grup: …”** yazar.
- **Tek sahip:** Bir bölüm ya raporda ya **tek bir** bölüm ekinde bulunur. Yeni eke alınınca diğer ekten çıkar; ekten çıkarılınca başka ekte değilse rapora döner; ek silinince bölümleri rapora döner.
- **Otomatik “Teknik Bilgiler” eki kaldırıldı.** Yeni dosyada bölümler önerilen gruplarla gelir; eski dosyadaki EK-2 korunur ve `×` ile kaldırılabilir.
- **EK-1 dosya adı birliği:** Rapor tek başına indirilince de `EK-01_Bilirkisi_Raporu_<no>_<tarih>` adını alır.

**NOT:** Bölümlerin rapordan çıkması ve üç çıktıda (HTML/DOCX/UDF) aynı EK içeriğinin üretilmesi korunur. Veri/kanıt silinmez.

## v2.395 — Kâğıttan ⚙: bölümden ilgili ayar grubuna atlama

**KULLANICI NE GÖRECEK:**
- Rapor kâğıdında, ayarı olan her bölümün başlığında **⚙** düğmesi. Basınca sağ **rapor ayarları** çekmecesi açılır ve **o bölümün ayar grubu** (künye alanları ya da tablo sütunları) kısa süre vurgulanır.
- Örn. "Kayıt bazında bulgular" başlığındaki ⚙ → **Alanlar** sekmesi → **Analiz / kanıt tablosu** sütunları. Künyedeki ⚙ → **Künye alanları**.
- ⚙ **yalnız ekranda**; yazdırma/PDF, Word (DOCX) ve UYAP (UDF) çıktısında görünmez.

**NOT:** Eşlemesi olmayan bölümlerde (ör. 1. kapsam) ⚙ çizilmez; boş düğme üretilmez.

## v2.394 (tarihsel, geri alındı) — Alan görünümü: Tablo · Düz liste · Yan yana

**KULLANICI NE GÖRECEK:**
- Rapor ayarları → **Biçim** → **Alan görünümü**. Künye alanları üç biçimde gösterilir: **Yan yana** (iki sütun, varsayılan), **Tablo** (kenarlıklı), **Düz liste** (her alan tek satır, tam genişlik).
- Seçim **ekran + yazdırma/PDF + Word (DOCX) + UYAP (UDF)** çıktısına uygulanır. Metin ve alanlar değişmez; yalnız yerleşim değişir. Boş alan satır üretmez.

**NOT:** Eski "Künye düzeni" tercihi (sade/klasik) korunur ve yeni üçlüye eşlenir (sade → yan yana, klasik → tablo).

## v2.393 — Sütun genişliği tek model (ağırlık)

**KULLANICI NE GÖRECEK:**
- Sütun genişlikleri artık **tek modelden** (göreli ağırlık) türetilir; ekran (HTML), Word (DOCX) ve UYAP (UDF) aynı oranı kullanır. Kanıt tablosunda **metin** sütunu her üç çıktıda da en geniş sütundur.
- Bir sütunu kapatınca kalan sütunlar aynı oranı korur.

**NOT:** HTML tabloları yüzde (`colgroup`), DOCX twip (10206), UDF `columnSpans` (≈510) birimine eşlenir. Elle yazılmış genişlik dizileri kaldırıldı.

## v2.392 — "Rapor alanları"nda eksik 7 tablo

**KULLANICI NE GÖRECEK:**
- Rapor ayarları → **Alanlar** listesine **yedi tablo** daha eklendi: **Teslim/iade materyalleri · İşlem günlüğü · Gösterim anahtarı · Son kontrol listesi · Gömülü bilgi · Bütünlük · ASR / çözümleme**.
- Her tablonun sütunlarını tek tek açıp kapatabilirsiniz; kapatılan sütun **üç çıktıda da** (HTML/DOCX/UDF) görünmez. Veri silinmez.

## v2.391 — Bilirkişi unvanı ayrı alan (rapor + üst yazı)

**KULLANICI NE GÖRECEK:**
- Dosya bilgileri → Bilirkişi künyesi → **Unvan** alanı (ör. “Bilirkişi”, “Doç. Dr.”). Boş bırakılırsa **“Bilirkişi”** yazılır.
- **Rapor imza bloğunda** adın altında artık **unvan** yazar; **uzmanlık alanı** künyede kalır (56.12 satırı).
- **Rapor künyesinde** “BİLİRKİŞİ UNVANI” satırı eklendi (alan görünürlüğünden kapatılabilir).
- **Üst yazı imza unvanı** boşsa dosyadaki unvanı kullanır; üst yazıda ayrıca değiştirilebilir.
- Eski dosyalarda unvan yoksa “Bilirkişi” görünür; mevcut veri değişmez.

**ÖLÇÜM (gerçek Chromium + CDP):** unvan “Doç. Dr.” → rapor imza bloğu + künye + üst yazı imza bloğu **üç çıktıda** aynı; boş unvan → “Bilirkişi”; JS hatası **0**. Testler **2904 birim + 565 şema** + rapor (66) + sürüm + tasarım yeşil.

## v2.390 — Arşive al düğmesi düzeltildi

**KULLANICI NE GÖRECEK:**
- Bölüm düzenleyicideki **“Bu bölümü arşive al”** düğmesi artık çalışıyor: onay sorar, bölümü **çalışma listesinden çıkarır** ve **Arşiv (N)** paneline taşır.
- Hata: düğme `change` olayına bağlıydı; düğme `click` üretir → tıklama sessizce hiçbir şey yapmıyordu (v2.389 canlıda ölçüldü).
- Veri silinmez; **Geri al** ile listeye döner.

**ÖLÇÜM (gerçek Chromium + CDP, canlı):** s5 “arşive al” → onay → s5 listede yok, **Arşiv (1)**; **Geri al** → listeye döndü; JS hatası **0**. Testler **2896 birim + 565 şema** + rapor/sürüm/tasarım yeşil.

## v2.389 — Bölüm arşivi: kullanılmayan bölümler listeden çıkar, geri alınabilir

**KULLANICI NE GÖRECEK:**
- Rapor iskeletinde kullanmadığınız bölümü **Düzenle → “Bu bölümü arşive al”** ile **çalışma listesinden çıkarırsınız**.
- Arşivdeki bölüm **raporda, üç çıktıda (HTML/DOCX/UDF) ve üst yazıda KULLANILMAZ**; yanlışlıkla hiçbir alana girmez.
- **Silme DEĞİLDİR:** ses, deşifre, ölçüm ve kanıt yerinde kalır.
- İskeletin altındaki **Arşiv (N)** panelinden **“Geri al”** ile listeye döner; bölüm **kapalı** başlar, açmak sizin kararınız.
- **Yeni dosyada** önerilen **20** teknik/ölçüm/tutanak bölümü arşivde başlar; **“Çekirdek raporu kur”** ile mevcut dosyanıza da uygulayabilirsiniz.
- **Profil uygulaması ve paket birleştirme arşivi AÇAMAZ.**
- Arşiv **paketle taşınır**, **yenilemede korunur**, **revizyona girer**.

**ÖNERİLEN ARŞİV (yeni dosya):** özet · metne dönüştürme yöntemi · gömülü bilgi · delil edinme · bütünlük · konuşmacı süreleri · WER · ses seviyesi · inceleme özeti · kapsam dışı beyanı · teknik özellikler · iyileştirme · terim listesi · kalite kontrolü · gizlilik · materyal tutanağı · işlem günlüğü · gösterim anahtarı · son kontrol listesi · hukuki dayanaklar.

**ÇEKİRDEK (listede kalan 16):** kapak · künye · içindekiler · 1 görevlendirme · 2 sorular · 3 maddi unsurlar · 4 yöntem · 5 kayıt kökeni · 6 bulgular/transkript · 7 okuma metni · 8 konuşmacılar · cevaplar · sınırlılıklar · gerekçeli sonuç · dosya envanteri · imza.

**ÖLÇÜM (gerçek Chromium + CDP, demo dosyası):** arşive alınan s5 **listede yok**, raporda yok; **Arşiv (1)** panelinde; **Geri al** → listeye döndü (kapalı); **Çekirdek raporu kur** → **20 bölüm arşive**, **16 çekirdek bölüm AÇIK** (rapor **13 bölüm**); **yenileme** ve **profil** arşivi açmadı; JS hatası **0**. Testler **2896 birim + 565 şema** + rapor (65) + sürüm + tasarım yeşil.

## v2.388 — Hiç gösterme: bölüm kalıcı olarak kapatılabilir

**KULLANICI NE GÖRECEK:**
- Rapor iskeletinde bir bölümü **“hiç gösterme”** olarak işaretleyebilirsiniz: satırdaki **Düzenle** → **“Bu bölümü hiç gösterme (kapalı, açılabilir)”**.
- Bölüm **hiçbir koşulda** rapora girmez: **profil uygulaması, varsayılan düzen veya paket birleştirme** onu **açamaz**.
- **Silme DEĞİLDİR:** ses, deşifre, ölçüm ve kanıt **yerinde kalır**; yalnız rapora basılmaz.
- İskelette satır **∅ hiç gösterme** rozetiyle soluk görünür. **Kutucuğu işaretleyince kilit kalkar ve bölüm açılır** (kapalı başlar; açmak sizin kararınız).
- Kilitli bölüm **numara tüketmez**, **içindekilere girmez**, “veri yok” uyarısı üretmez.
- Kilit **paketle taşınır**, **yenilemede korunur**, **revizyona girer** (geri yükleme kilidi geri getirir).

**ÖLÇÜM (gerçek Chromium + CDP, demo dosyası):** s5 “hiç gösterme” → raporda **yok**, satır `is-never` + rozet, kutucuk kapalı; **yenileme sonrası korundu**; s5 açık hâliyle kaydedilmiş **profil uygulandı → kilit açılmadı**; kutucuk işaretlenince bölüm **geri geldi**; JS hatası **0**. Testler **2873 birim + 565 şema** + rapor (Senaryo 65) + sürüm + tasarım yeşil.

## v2.387 — Üst yazı sıfırdan: kâğıt + çekmece, kendi yazdırma ayarı

**KULLANICI NE GÖRECEK:**
- **Üst yazı** sekmesi artık **tek A4 kâğıt** ve sağda **⚙ Üst yazı çekmecesi**: **Bilgiler** (yer, tarih, konu, muhatap, ilgi, imza, gövde) + **Belge ekleri**.
- Sol taraftaki dar form kaldırıldı; gövde metni geniş alanda yazılır.
- Kâğıt **A4 oranında**; çekmece başlığında **“Hazır · N sayfa”** yazar. Bir sayfayı aşarsa sayı gerçekten artar (ölçüldü: uzun gövde **2 sayfa**).
- **Yazdırma/PDF artık üst yazının kendi ayarıyla**: 15 mm kenar; **rapor başlığı, alt bilgisi ve sayfa numarası yok**. Önce üst yazıya rapor başlığı (“BİLİRKİŞİ RAPORU”) ve “Sayfa 1 / 1” basılıyordu; ayrıca ekrandaki A4 yüksekliği yazdırmada **ikinci boş sayfa** üretiyordu (PDF **2 → 1** sayfa).
- **Belge ekleri sadeleşti:** EK-1 rapor · **Bölüm eki** (raporun **istediğiniz** bölümlerini ayrı belgeye taşır) · **Serbest ek**. “Rapor içi ek” kaldırıldı: rapor içi ek kavramı v2.380'de kalkmıştı, ek eklenince içerik raporda da kalıyordu (**çift üretim**).
- **Tek kopya:** bölüm eke taşınınca raporda kapanır; raporda yeniden açılınca ekten çıkar.
- **Dosya adları:** `UstYazi_<no>_<tarih>.udf`, `EK-01_<ad>_<no>_<tarih>.udf`.
- **“Üst yazı + rapor (2 dosya)” kaldırıldı** (tarayıcı ikinci indirmeyi engelleyebiliyordu); tek ZIP düğmesi kaldı.

**GÖÇ:** Eski `reportAnnex` belge ekleri **bölüm ekine** çevrilir (`normalizeLetterAnnexes`); `normalizeCase` taşınan bölümü raporda kapatır. Ölü alanlar (`letter.enabled`, `showRegistry`, `showPageCounts`) kaldırıldı; üst yazı metni `isEmptyCase`'te veri sayılır.

**ÖLÇÜM (gerçek Chromium + CDP, 1440×900):** üst yazı kâğıdı **900×1273 px** (A4 oranı), çekmece **440 px**, kırpılan öğe **0**, yatay taşma **0**; yazdırma `@page` **15 mm**, PDF **1 sayfa**; rapora dönünce `@page` rapor başlığına döner ve ekine taşınan 8 bölüm raporda **kapalı** (metin de yok); **Esc** çekmeceyi kapatır; JS hatası **0**. Testler **2860 birim + 565 şema** + rapor/sürüm/tasarım yeşil.

## v2.386 — Kurumsal belge tasarımı

**KULLANICI NE GÖRECEK:**
- **Üst bilgi:** solda **Dosya No**, sağda **BİLİRKİŞİ RAPORU**; ince gri çizgi, 8–9 punto koyu gri. Dosya numarası **aynen** (E./Esas/K. korunur).
- **Alt bilgi:** solda **uzmanlık alanı** (dosyadaki alandan), sağda **gerçek “Sayfa N / M”**; ilk sayfa **1**.
- **Kapak:** mahkeme adı **kesme işareti olmadan** (`MAHKEMESİNE`); **BİLİRKİŞİ RAPORU** en belirgin başlık; kutu/bant/gölge yok.
- **Künye:** iki sütunlu sade yerleşim; renkli hücre, dikey bölme, kart yok; **bilgi kaybı yok**, boş alan uydurulmaz.
- **Tablolar:** varsayılan **nötr gri** (açık başlık, ince çizgi); koyu mavi dolgu yok.
- **Tercihler:** Rapor → Ayarlar → Biçim → **Künye düzeni** (sade/klasik) ve **Tablo görünümü** (nötr/koyu mavi). İçerik ve durumlar değişmez.
- **UDF:** üst/alt bilgi **eklenmedi** (şemada doğrulanmış alan yok); statik metinle taklit edilmez.

**ÖLÇÜM (gerçek Chromium + LibreOffice 25.2.3.2):** DOCX **16 sayfa**; üst bilgi `Dosya No: 2026/214 E.` + `BİLİRKİŞİ RAPORU`, alt bilgi `56.12 – …` + `Sayfa 1 / 16`; `pgNumType start=1`; künye kenarlıksız 4 sütun; nötr başlık dolgusu `EDF1F5` (85), koyu mavi dolgu **0**; klasik tercihte `1C426B`. HTML yazdırma **20 sayfa**, `Sayfa 1 / 20` … `Sayfa 20 / 20` (gerçek `counter(page)`), üst/alt bilgi `@page` margin box'larında; kapak kutusuz; tablo başlığı `rgb(246,248,251)`. UDF künye etiketleri ve nötr başlık dolgusu doğrulandı; üst/alt bilgi **yok**. Klasik tercih: HTML `rgb(22,50,79)`/beyaz, DOCX `1C426B`, UDF koyu mavi dolgu. Testler **2859 birim + 565 şema** + rapor (Senaryo 64) + sürüm + tasarım yeşil.

## v2.385 — Her kayıt yeni sayfada; deşifre tablosu satırları

**KULLANICI NE GÖRECEK:**
- **Her ses kaydı yeni sayfadan başlar.** Deşifre tablosu sayfa dibinde başlamaz; **ikinci kaydın beş satırının tamamı** görünür.
- **Tablo başlığı** sonraki sayfalarda **yinelenir**; satırlar bölünmez.
- **Bozuk/görünmez karakter** (ör. dikey sekme) DOCX’i açılamaz yapmaz: metin temizlenir, XML **yazılmadan önce doğrulanır**; doğrulanamazsa dosya indirilmez ve neden söylenir.
- UDF aynı kalır: ikinci kayıtta **5 veri satırı**, zorunlu sayfa sonu **5**.

**ÖLÇÜM (gerçek Chromium + LibreOffice 25.2.3.2):** 8.1.2 kaydı **sayfa başında**; tablo **6 satır** (başlık + 5 veri); dört cümlenin her biri PDF’te **2 kez** (Bölüm 8 tablosu + Bölüm 9 okuma metni). DOCX **16 / 20 sayfa** (değişmedi), UDF sayfa sonu **5** (değişmedi). Kontrol karakterli DOCX artık üretilmiyor (önce LibreOffice dönüştüremiyordu). Testler **2838 birim + 556 şema** + rapor (Senaryo 63) + sürüm + tasarım yeşil.

## v2.384 — Belge akışı: boş sayfa, tablo notu, kısa durum

**KULLANICI NE GÖRECEK:**
- **Tek paragraf kalan sayfa yok:** ilk dört bölüm ve materyal tutanağı artık kendi sayfalarını zorlamıyor; kısa bölümler aynı akışta. Örnek raporda **24 → 20 sayfa** (tam bölüm seti **20 → 16**).
- **Tablo notu tabloyla kalır:** tablo sonundaki açıklama **son satırla aynı sayfada**; paragraf **ikiye bölünmez** (“son iki satır tek başına” bitti).
- **Belirsiz okuma hücresi kısa:** kanıt tablosunda **“Belirsiz okuma”** yazar; iki okuma ve seçim tablonun altındaki **“Belirsiz okumalar”** notunda **tam** durur. Belirsizlik gizlenmez.
- İçindekiler kendi sayfasında; v2.383’ün tüm düzeltmeleri korunuyor.

**ÖLÇÜM (gerçek Chromium + LibreOffice 25.2.3.2, demo + uzun işlem günlüğü):** uzun günlüklü rapor **24 → 20 sayfa**, tam bölüm seti **20 → 16 sayfa**; **10 satırdan az sayfa 0** (önce 2 satırlık sayfa vardı). Belirsiz okuma hücresi **7 → 2 satır**; tablo altı notu 2 satır ve iki okumayı taşıyor. UDF zorunlu sayfa sonu **8 → 5**. Testler **2831 birim + 556 şema** + rapor (Senaryo 62) + sürüm + tasarım yeşil.

## v2.383 — Okuma metni durumu, konuşmacı tablosu, sayfa düzeni

**KULLANICI NE GÖRECEK:**
- **Okuma metninde kontrol durumu görünür:** her paragrafın yanında **Onaylandı · Anlaşılmadı · Belirsiz okuma (seçilen: …) · Kontrol bekliyor** yazar. Anlaşılmayan bölümün **metni silinmez**; ama artık **doğrulanmış ifade** gibi okunmaz.
- **Konuşmacı tablosu okunur:** uzun WAV adları yerine **Kayıt 1 / Kayıt 2**; tam adlar tablonun altında **KAYIT NUMARALARI** satırında. **Davacı/Davalı** ve sütun başlıkları **ortadan bölünmüyor**.
- **Word çıktısı:** **İÇİNDEKİLER kendi sayfasından** başlar (özetle birleşip taşmaz). Bölüm **başlığı + giriş cümlesi + tablo aynı sayfada** kalır (ör. “Dosya teknik envanteri”, kayıt başlıkları).
- **Tarih tutarlı:** son kontrol listesindeki “kalan gün” **rapor tarihine** göre hesaplanır; aynı raporda “13 gün / 14 gün” çelişkisi olmaz.
- Üç çıktı (**HTML · Word · UDF**) aynı metni üretir.

**ÖLÇÜM (gerçek Chromium + LibreOffice, demo paketi):** Okuma metni 00:00:34–00:00:40 satırı **“1 bölüm · Anlaşılmadı”** (metin korunuyor); belirsiz okuma **“Belirsiz okuma (seçilen: …)”**; konuşmacı tablosu **DAVACI/DAVALI** tek satır, **Kayıt 1/2**, efsane tam adları taşıyor. DOCX: **17 sayfa** (özet kapalı) / **18 sayfa** (özet açık); **İÇİNDEKİLER sayfa 2/3’te tek başına**; “DOSYA TEKNİK ENVANTERİ” başlık+giriş+tablo **aynı sayfada**; 6.1.2 kayıt başlığı tablosuyla birlikte. Kontrol listesi: **“10.12.2026 · rapor tarihinde 14 gün kaldı”** ve **“Rapor tarihi son teslimden 14 gün önce.”** UDF: `<page-break>` İÇİNDEKİLER’den hemen önce; ZWSP yalnız SHA-256 içinde (2). Kırpma/yatay taşma **0** (1440/1100/900/760/600). Testler **2822 birim + 556 şema** + rapor/sürüm/tasarım yeşil.

## v2.382 — Rapor içerik denetimi 2

**KULLANICI NE GÖRECEK:**
- **Konuşmacı rolleri** rapor türüne göre: hukukta **Davacı/Davalı**, cezada **Müşteki/Sanık**.
- **Anlaşılmadı** bölüm soru dayanağında **“kanıt olarak kullanılamaz”** notuyla görünür; **belirsiz okuma** dayanakta işaretlenir.
- Birden çok kayıtta konuşan kişi **süre tablosunda her kayıt için ayrı satır** ve **ayrı zaman aralığı** alır.
- Konuşmacı **notları tablo dışında**; KAYIT sütunu çok kayıtta **“N kayıt”** der.
- Word tablolarında **son sütun 5,3 mm’ye sıkışmaz**; **SHA-256** iki satırda okunur.
- **Kısa bölümler aynı sayfada akar** (örnek rapor **35 → 20 sayfa**), **boş sayfa yok**; özet tablosu bölünmez.
- **Demo verisi** bu kurallara göre güncellendi (belirsiz/anlaşılmadı kanıt, üst üste gözlemi).

**ÖLÇÜM (LibreOffice + gerçek Chromium):** eski DOCX **35 sayfa**, yeni **20 sayfa**, **boş sayfa 0**; konuşmacı tablosu son sütun **2506/3506 twip** (eski **300**), envanter SHA **3406 twip**; roller **DAVACI/DAVALI** (Müşteki/Şüpheli **0**); dayanakta **“Anlaşılmadı — kanıt olarak kullanılamaz”** var; K1 **iki satır** (00:00:47.700 ve 00:00:38.900). Testler **2801 birim + 556 şema** + rapor/sürüm/tasarım yeşil.

## v2.381 — Rapor içerik denetimi

**KULLANICI NE GÖRECEK:** Rapor içeriği denetlendi ve düzeltildi:
- Boş satırdan gelen **görünmez karakter** kaldırıldı.
- Tarih/saatler artık **“12.11.2026 10:20”** biçiminde (ASR ve işlem günlüğü).
- Konuşmacı notunda **“uzman eşleştirmesi” iki kez** yazılmıyor.
- **Kapsam beyanı** ile dosyalar arası kişi (K) eşleştirmesi **çelişmiyor**: K eşleştirmesi varsa bunun uzman kanaati olduğu yazılı.
- **Kontrol listesi** ifadeleri netleşti: “seçim bekleyen yok / belirsiz okuma seçildi” ve “her kayıtta en az bir bölüm var”.
- **Dosya envanteri yalnız “Dosya teknik envanteri” bölümünde**; “Maddi unsurlar” bölümü dosya adlarını listeler (tekrar yok).
- **Aynı sayılar 17/18/25’te üç kez** yazılmıyor; son kontrol listesindeki SAYISAL KONTROL tablosu kaldırıldı.
- Teknik ortam boşsa **tek satır**; 22/23/24 bölümlerine **kısa giriş**; dizi pusulası satırı düzeltildi.
- **Demo paketi** yeni 36 bölüm sırasına çekildi.

**ÖLÇÜM (gerçek Chromium):** ZWSP **0** · ISO tarih **0** · “DOSYA ADI” tablosu **1** · “SAYISAL KONTROL” **0** · JS hatası **0**; demo sırası s1→s2→s3→s4→metne dönüştürme→köken… Testler **2787 birim + 556 şema** + rapor/sürüm/tasarım yeşil.

## v2.380 — Rapor iskeleti sıfırdan: 36 düz bölüm

**KULLANICI NE GÖRECEK:** Rapor iskeleti **baştan yazıldı**. Artık **36 bölüm tek düz listede**: grup başlığı yok, "EK/EKLER" kavramı yok. Yeni dosyada **hepsi kapalı** başlar; istediğinizi açıp **↑↓ veya sürükle** ile sıralarsınız. Eski "ek" içerikleri (materyal teslim/iade tutanağı, dosya teknik envanteri, işlem günlüğü, transkript gösterim anahtarı, son kontrol listesi, hukuki dayanaklar) artık **normal bölüm** olarak listede. Üç çıktı (HTML/Word/UDF) aynı metni üretir. Eski dosyalar bozulmaz; açık bölümler korunur.

**ÖLÇÜM (gerçek Chromium, 1440×900):** iskelet **36 satır**, yeni dosya **0 açık**, "Tümünü aç" **36**, EK metni **0**, JS hatası **0**, 600 px yatay taşma **0**. Testler **2787 birim + 556 şema** + rapor/tasarım/sürüm yeşil.

## v2.379 — Liste ve panelde "EK" kaldırıldı

**KULLANICI NE GÖRECEK:** Rapor iskeletindeki **"EKLER"** ve **"EK LİSTESİ"** satırları kaldırıldı; liste artık yalnız **gerçek içerik bölümlerini (30 bölüm)** tek düz sırada gösterir. Sağ çekmecedeki **"Ekler"** sekmesi de kaldırıldı (Kontrol · Alanlar · Biçim · Revizyon kaldı). İskelette/panelde **"EK"** kavramı görünmez; her bölümü aç/kapa ve sırala.

**ÖLÇÜM (gerçek Chromium, temiz profil):** satır **30**, `annex`/`s7` **yok**, listede "EK" metni **yok**, çekmece sekmeleri **4** (Ekler yok), **JS 0**. Testler **2832 birim + 556 şema** + rapor/tasarım/sürüm yeşil.

## v2.378 — İskelet dümdüz tek liste

**KULLANICI NE GÖRECEK:** Rapor iskeleti **tek düz liste**. "Ön bölüm / Gövde / Ekler / İmza" grup başlıkları **yok**, EKLER başlık listesi **yok**, "EK-N" rozeti ve "ekte basılıyor" yazısı **yok**. Tüm bölümler alt alta; her satırda **aç/kapa · ↑↓ · Düzenle**. Hepsi **varsayılan kapalı**; neyi açıp kapatacağınızı ve sırasını siz belirlersiniz.

**Not:** Eke taşıma geçici olarak iskelette **yok** (rapor çıktısındaki EKLER aynen durur). İstenince geri eklenir.

**ÖLÇÜM (gerçek Chromium, temiz profil):** grup başlığı **0**, EK listesi **0**, satır **32** (düz), açık **0**, "EK-N" **yok**, rapor boş, JS **0**. Testler **2832 birim + 556 şema** + rapor/tasarım/sürüm yeşil.

## v2.377 — Tek düz liste + yeni dosya varsayılan kapalı

**KULLANICI NE GÖRECEK:**
- Rapor iskeleti artık **TEK DÜZ LİSTE**: her bölüm tek listede (ideal sırada). Eke taşınan bölüm aynı listede **“EK-N” çipiyle** görünür; **alt öğe/iç içe (nesting) YOK** — ek sıralarken "kaybolma" hatası kökten kalkar.
- **Yeni dosya: TÜM bölümler varsayılan KAPALI** başlar (rapor boş). İstediğinizi iskeletten açarsınız; istediğinizi **sürükleyip EKLER'e** taşırsınız (veya çekmecedeki düğme). Hepsi tek listede yukarı/aşağı taşınır.
- **Varsayılan düzen** düğmesi isterseniz önerilen bölüm setini topluca açar.

**DEĞİŞMEZ:** Mevcut dosyaların görünürlüğü KORUNUR (yalnız yeni dosya kapalı başlar). Kanıt/metin/onay değişmez. Rapor çıktısı (EKLER gruplu) aynı.

**ÖLÇÜM (gerçek Chromium):** yeni dosya 32 bölüm **0 açık**, rapor boş; demo + Varsayılan düzen → **32 satır, 0 iç içe çocuk**; ek ↑↓ → **satır ve metin uzunluğu değişmedi**; JS 0.

## v2.376 — "Eke atadım kayboldu" düzeltildi

**KULLANICI NE GÖRECEK:** Bir bölümü EKLER'e taşıdığınızda (çekmecedeki düğme veya sürükleme)
artık **iskelet otomatik olarak o satıra kayar** ve satır **kısa süre parlar**; taşınan
bölüm/ek **gözden kaybolmaz**. Ekleri ↑↓ ile sıralarken de taşınan ek **görünür kalır**.

**Not (ölçüm):** İçerik zaten kaybolmuyordu (rapor metni korunuyordu); sorun, tek başına eke
taşınan bölümün iskelet listesinin en altına düşüp **kaydırma yukarıdayken görünmemesiydi**.

**ÖLÇÜM (gerçek Chromium, demo):**
| | Sonuç |
|---|---|
| s5 → EKLER (çekmece) | satır **görünür**, **parladı**, kaydırma 2636 |
| ek sırala (↑↓) | taşınan ek **parladı** |
| rapor metni | korundu (≈20.0k karakter) |
| JS hatası | **0** |
| Testler | **2830 birim + 556 şema** + rapor/tasarim/sürüm yeşil |

## v2.375 — Sade iskelet: tıkla=seç, Düzenle=çekmece

**KULLANICI NE GÖRECEK:** Rapor iskeleti sadeleşti:
- Satırlardaki **EK / G / ✎** düğmeleri **kaldırıldı**. Her bölüm satırında **tek “Düzenle”** düğmesi var.
- **Satıra tıklayınca bölüm SEÇİLİR** (belgede vurgulanır ve o bölüme kaydırılır); **sağ çekmece
  KENDİLİĞİNDEN AÇILMAZ**. Çekmeceyi yalnız **“Düzenle”** düğmesi açar.
- Çekmecede artık **bölüm başlığı düzenleme** ve **“EKLER'e taşı / Gövdeye al”** vardır (satırdan
  kalkan işlevler buraya taşındı). Bölümü eke taşımanın öteki yolu **sürükle-bırak**.
- Sağ çekmece açılınca ekranın **karartması yumuşatıldı** (0.45 → 0.10; ekran artık kararmıyor).

**DEĞİŞMEZ:** Belge tıklaması (kâğıtta bir bölüme tıklama) hâlâ o bölümün düzenleyicisini açar.
Kanıt/metin/onay değişmez. Sürükle-bırak + çekmecedeki taşıma + aç/kapa + başlık düzenle korunur.

**ÖLÇÜM (gerçek Chromium, demo):**
| | Sonuç |
|---|---|
| Satırda EK/G/✎ düğmesi | **0** (yerine her satırda 1 “Düzenle”) |
| Satıra tıkla | çekmece **kapalı**, bölüm **seçili** |
| “Düzenle” | çekmece **açık**, başlık + “EKLER'e taşı” var |
| Karartma | **rgba(…,0.10)** |
| JS hatası | **0** |
| Testler | **2830 birim + 556 şema** + rapor/tasarım/sürüm yeşil |

## v2.374 — İskelet: eke taşınan bölüm tek konumda

**KULLANICI NE GÖRECEK:** Rapor iskeletinde **eke taşınmış bölüm artık GÖVDE listesinde
görünmüyor**; ilgili **ekin ALTINDA** (EK-7.1, EK-8.2… gibi) çocuk satır olarak duruyor.
Yani iskelet artık **raporla birebir**: bir bölüm **tek yerde** görünür. Gövdede kalan
bölümler gövdede; eke taşınanlar ekin altında.

- Eke taşınmış çocuk satırı **aç/kapa** (kutucuk), **başlık düzenle** (✎) ve **“G” (gövdeye
  geri al)** taşır. **Sürükleyip** gövdeye ya da başka eke taşınabilir.
- Gövdedeki bir bölümün **“EK”** düğmesi onu önerilen gruba taşır; taşınınca gövde
  listesinden çıkar, ekin altına gelir.
- Kendi ekine taşınmış (gruplanmamış) bölüm de ek satırı olarak listede görünür.

**DEĞİŞMEZ:** Kanıt/metin/onay değişmez; taşıma yalnız yerleşimdir. Sürükle-bırak + EK düğmesi
+ ↑↓ korunur. **Boş grup** iskelette normalde gizli, sürüklerken hedef olur.

**ÖLÇÜM (gerçek Chromium, demo + Öneri A):**
| | Sonuç |
|---|---|
| origin gövde listesinde | **YOK** (önceden vardı) |
| origin ek altında | **EK-7.1** olarak **VAR** |
| Çocuk satırlar | EK-7.1…EK-8.x (✎ + G) |
| Çocuk → gövdeye sürükle | **gövdeye döndü** (ek7 sayısı korundu) |
| JS hatası | **0** |
| Testler | **2830 birim + 556 şema** + rapor/tasarım/sürüm yeşil |

## v2.373 — Sol iskelet daraltma

**KULLANICI NE GÖRECEK:** Rapor iskeletinin başlığında **‹ / ›** düğmesi var. Basınca sol
sütun **48 px ince raya** iner; belge alanı genişler ve kâğıt ortalanır (A4 oranı korunur,
900 px). Tekrar basınca iskelet geri açılır. Tercih **tarayıcıda** saklanır (dosyaya yazılmaz),
sonraki açılışta korunur. Dar ekranda (≤900 px) zaten “Bölümler” düğmesi vardır; bu düğme
yalnız geniş ekranda (≥901 px) çalışır.

**ÖLÇÜM (gerçek Chromium 1440×900, demo):**
| | Sonuç |
|---|---|
| Önce | iskelet **232 px**, ızgara `232px 1090px` |
| Daralt | iskelet **48 px**, ızgara `48px 1274px`, taşma **0** |
| Kalıcılık | yenileme sonrası daraltılmış **korundu** |
| JS hatası | **0** |
| Testler | **2830 birim + 556 şema** + rapor/tasarım/sürüm yeşil |

## v2.372 — Tablo çizgisi ve yoğunluk

**KULLANICI NE GÖRECEK:** Rapor → ⚙ → **Biçim** sekmesinde iki yeni seçim:
- **Tablo çizgisi:** **Tam çerçeve** (grid) · **Yalnız yatay çizgi** (lines) · **Çizgisiz** (plain).
- **Yoğunluk:** **Rahat** · **Sıkı** (satır dolgusu/aralığı küçülür).

Bu ayarlar **ekran + yazdırma/PDF + Word (DOCX)** çıktısına uygulanır; **metin değişmez** (üç çıktı aynı metni verir). Yeni dosyada varsayılan **Yalnız yatay çizgi + Rahat**; **mevcut dosyaların görünümü korunur** (eksik alan → Tam çerçeve).

**DÜRÜST SINIR:** **UDF (UYAP) tablo kenarlığı UYAP şablonundan gelir**; tablo stili/yoğunluk UDF’e uygulanmaz (panelde yazar). UDF yalnız punto/marj/font/yön alır.

**ÖLÇÜM (gerçek Chromium, demo):**
| | Sonuç |
|---|---|
| Demo (eski dosya) başlangıç | **grid** (mevcut korundu) |
| lines seçilince | hücre `border-left` **1px → 0px**, alt çizgi kalır |
| compact seçilince | hücre dolgusu **8px → 3px** |
| JS hatası | **0** |
| DOCX (Scenario 59) | grid/lines/plain kenarlık XML’de ayrışır; metin aynı |
| Testler | **2827 birim + 556 şema** + rapor (Senaryo 59) + tasarım + sürüm yeşil |

## v2.371 — Sürükle-bırak: gövde ↔ ek

**KULLANICI NE GÖRECEK:** Rapor iskeletinde bölümleri **sürükleyerek** düzenleyin:
- Bir **gövde bölümünü EK başlığına** sürükleyin → o eke taşınır (EK-N.M olarak basılır).
  Sürüklerken **boş gruplar (EK-7…EK-10) görünür** olur ve bırakma hedefi olur.
- **EK'e taşınmış (rozetli)** bir bölümü **gövde listesine** bırakın → eke bağı kalkar (gövdeye döner) ve bıraktığınız yere sıralanır.
- Her taşıma **Ctrl+Z** ile geri alınır; açık bir bildirim ne olduğunu söyler.

**DEĞİŞMEZ:** Sürükleme **tek yol değildir**; **EK düğmesi** ve **↑↓** çalışmaya devam eder. Filtre/arama açıkken sürükleme **kapalıdır** (yanıltıcı komşuluk olmasın). Kanıt/metin/onay değişmez.

**ÖLÇÜM (gerçek Chromium, DragEvent):**
| | Sonuç |
|---|---|
| Gövde → boş grup EK-7 | ek7 **0→1**, **EK-7.1** görünür, iskelette EK-7 |
| EK'li → gövde (s2'ye) | ek7 **1→0**, içerik gövdeye döndü |
| JS hatası | **0** |
| Testler | **2819 birim + 556 şema** + rapor + tasarım + sürüm yeşil |

## v2.370 — "Varsayılan düzen" tek tık (başlangıç düzeni)

**KULLANICI NE GÖRECEK:** Rapor iskeletinin altında, **“Tümünü aç / Tümünü kapat”**
yanında **“Varsayılan düzen”** düğmesi var. Basınca rapor **başlangıç (Öneri A)
düzenine** döner: bölüm görünürlüğü, sıra, numara biçimi ve teknik bölümlerin
gruplu eklere (EK-7…EK-10) yerleşimi varsayılana gelir. **Başlık/etiket/tablo
alanları, özel ekler, serbest bloklar, kanıt ve onaylar DEĞİŞMEZ.** Onay ister;
**Ctrl+Z** ile geri alınır. Mevcut dosyalarınızın sırası **siz basmadıkça
değişmez**. Beğendiğiniz düzeni **“＋ Bu düzeni kaydet”** ile profil olarak
saklayabilir, başka dosyalarda uygulayabilirsiniz.

**DEĞİŞMEZ:** Varsayılan düzen yalnız **YERLEŞİMDİR**. Serbest bloklar EKLER'den
önce korunur; kapatılmış yerleşik ek tercihi ve özel ek (xN) korunur; kanıt/metin/
onay/özel başlık dokunulmaz.

**ÖLÇÜM (gerçek Chromium 1440×900, demo):**
| | Sonuç |
|---|---|
| Önce → Sonra | EK-7/EK-8: **0 → 1**; EK-7.1 var |
| Gövde | **1..9 + EKLER** (teknik bölümler eklere) |
| Geri alma | ↶ 2 → tıklayınca EK-7/EK-8: **1 → 0** |
| JS hatası | **0** |
| Testler | **2809 birim + 556 şema** + rapor + tasarım + sürüm yeşil |

## v2.369 — Teknik bölümler gruplu eklere taşındı (Öneri A)

**KULLANICI NE GÖRECEK:** Yeni dosyada rapor **daha okunaklı bir sırada** akar:
1 kapsam → 2 sorular → 3 maddi unsurlar → 4 yöntem → 5 bulgular/transkript →
6 cevaplar → 7 sınırlılıklar → 8 okuma metni → 9 inceleme özeti → 10 sonuç →
**11 EKLER**. Teknik/ölçüm bölümleri (köken, konuşmacılar, süreler, ölçümler,
teknik/beyanlar) artık gövdeyi kesmiyor; **EKLER** altında **gruplu** basılıyor:
**EK-7** kayıt kökeni/edinme/gömülü metadata · **EK-8** konuşmacılar/ölçümler/
inceleme özeti · **EK-9** teknik ortam/kalite/beyanlar · **EK-10** yardımcı
bilgiler. Her bölüm grup içinde **EK-N.1, EK-N.2…** alt başlığıyla görünür.

**ÖNEMLİ:** Bu yalnız **yeni** dosyada varsayılandır; **mevcut dosyaların sırası
değişmez** (veri/kanıt/onay korunur). Mevcut dosyaya uygulamak için Rapor →
⚙ → **Ekler** → **“Teknik bölümleri eklere taşı (Öneri A)”** düğmesi (onay ister,
**Ctrl+Z** ile geri alınır). Tek tek taşımak için her bölüm satırındaki **EK**
düğmesi, bölümü **önerilen gruba** taşır (G = gövdeye geri al).

**DEĞİŞMEZ KURALLAR (v2.369):**
- Bölüm **ya gövdede ya tek bir ekin içinde**; iki yerde olmaz.
- **Boş grup çizilmez** (içinde bölüm yoksa ek görünmez; numara boşluğu olmaz).
- Ek başlığı **“Rapor eki N.”**, grup içi alt başlık **“EK-N.M.”** (mevcut konvansiyon).
- **Üç çıktı aynı** başlık/sıra/numarayı üretir (`rapor` Senaryo 58).
- **Kanıt/metin/onay değişmez**; taşıma yalnız yerleşimdir.
- **Geri alma raporu tazeler** (ölçüldü: eskiden tazelenmiyordu).

**ÖLÇÜM (gerçek Chromium 1440×900, demo):**
| | Sonuç |
|---|---|
| Gövde | 1..3 · 4 yöntem · 5 bulgular · 6 cevaplar · 7 sınırlılıklar · 8 okuma · 9 özet · 10 sonuç · **11 EKLER** |
| EK-7 | tek başlık + **EK-7.1** köken (2 bölüm değil, 1 ek) |
| EK-8 | tek başlık + **EK-8.1** konuşmacılar · **EK-8.2** süreler |
| “Rapor eki 7.” sayısı | **1** (bölüm başına değil, grup başına) |
| Toplu düğme → Ctrl+Z | EK-7/EK-8: **0→1→0** (geri alındı) |
| Testler | **2798 birim + 556 şema** + rapor (Senaryo 58) + tasarım + sürüm yeşil |

## v2.368 — Rapor ayarları sağ çekmecede

**KULLANICI NE GÖRECEK:** Rapor ekranının sağ paneli artık **sağdan açılan
çekmecedir**. Araç çubuğundaki **⚙** açar; **×**, **Esc** veya karartma kapatır.
Bölüm düzenleyici de **aynı çekmecede** açılır. **Kâğıt genişliği değişmez.**
Üstteki ayrı **görünüm çubuğu kaldırıldı**: gömülü metadata + konuşmacı yöntem
notu → **Alanlar**; A4 / sığdır / sürekli / sayfa gezinme → **Biçim**.
**Sol iskelet sütun olarak kaldı** (gezinme sürekli kullanılıyor).

**ÖLÇÜM (gerçek Chromium):**

| | Sonuç |
|---|---|
| Kâğıt (1440) | **898 px — sabit** (çekmece aç/kapa, düzenleyici aç/kapa) |
| Izgara | `232px 1090px` (2 sütun; çekmece overlay) |
| Çekmece | **440 px**, sağ kenar 1440; karartma var |
| Araç çubuğu | **50 px** (tek satır; stage bar yok) |
| 600 px | kâğıt **534**, çekmece **440**, “Bölümler” görünür, taşma **0** |
| Tek-sayfa modu | `Sayfa 1 / 24`, gezinme + `≈24 sayfa` çekmecede |
| İçerik anahtarı | gömülü metadata **false → true** (kalıcı) |
| Yazdırma | çekmece/düzenleyici/karartma **gizli**, yalnız kâğıt |
| JS hatası | **0** |

**Yapılan:** `#reportSide` ve `#reportSectionEditor` `.drawer` sınıfına alındı
(sabit konum, 440 px, transform); `setReportSettings`/`setReportEditor`;
`#reportSettingsBtn`, `#closeReportSettings`, `#reportDrawerBackdrop`;
stage bar kaldırıldı; grid 2 sütun; durum ayrıntısı (alt çubukta var) araç
çubuğundan kaldırıldı. Test: `tasarim [2ec]` (14) + güncellenen çekmece testleri.

**DÜRÜST NOT:** Çekmece açıkken kâğıdın sağ kısmını **örter** (overlay); kapatınca
tam görünür. Bu, genişliği oynatmamak için bilinçli tercihtir.

## v2.367 — Rapor araç çubuğu sadeleşti

**KULLANICI NE GÖRECEK:** Rapor ekranının araç çubuğu **tek satıra** indi.
Birincil **UDF indir (.udf)** ve durum çipleri görünür; **Metinler · Tam ekran ·
Word (.docx)** geniş ekranda satır içinde, dar ekranda **⋯ Diğer** menüsünde.
“Kontrol bekliyor: 2” yanındaki ikinci sayı kaldırıldı; çip artık **“Kontrolü
aç”**. Rapor görünümünde **F** tam ekranı açar/kapatır. Sayfa sayısı **“≈”**.

**ÖLÇÜM (gerçek Chromium):**

| Genişlik | Araç çubuğu (önce → sonra) |
|---|---|
| 1440 | **89 → 50 px** (tek satır) |
| 900 | **122 → 83 px** |
| 600 | **212 → 124 px** |

| Diğer | Sonuç |
|---|---|
| ⋯ menü (600) | **190×129 px**, sağ kenar 564 < 600 → taşma yok |
| 1440 ikincil düğmeler | satır içi **görünür** (menü `open`) |
| Çip | “Kontrolü aç” (sayı tekrarı yok) |
| Sayfa sayısı | `A4 · ≈14 sayfa` + açıklama ipucu |
| İskelet yatay taşma | **220/220** (4 px taşma bitti) |
| F kısayolu | aç **true**, kapat **false** |
| JS hatası | **0** |

**Yapılan:** `#reportMore` (`<details>`) — geniş ekranda `display:contents`
(satır içi), ≤900 px’te açılır menü; `syncReportMoreMode`; F dalı; çip metni;
`≈` sayfa sayısı; `.report-sections/.rsec-group { grid-template-columns:
minmax(0,1fr) }` + `.rsec-item{min-width:0}`. Test: `tasarim [2eb]` (11).

## v2.366 — İskeletten bölüme gitme

**KULLANICI NE GÖRECEK:** Rapor iskeletinde bir **bölüm başlığına** tıklayınca
o bölüm **belgede açılır** ve iskelet o satıra kayar; yanındaki **kutucuk** yalnız
bölümü açar/kapatır. Belgede bir bölüme tıklayınca iskelet o satırı gösterir ve
satır **vurgulanır**. Dar ekranda (≤900 px) iskelet belgenin üstünde yığılmaz:
üstteki **Bölümler** düğmesi 50vh’lik kaydırmalı listeyi açar, bölüm seçilince
kapanır.

**ÖLÇÜM (gerçek Chromium):**

| | Sonuç |
|---|---|
| İskelet satırı | **32** (hepsi gezinme düğmesi + `data-rsec-key`) |
| Başlık tıklaması (1440) | belge **0 → 4.218 px**, iskelet **0 → 805 px**, satır seçili |
| Belge tıklaması | iskelet **805 → 1.286 px** (tıklanan satır görünür) |
| 900 px başlangıç | iskelet **gizli**, “Bölümler” görünür |
| 900 px açık | iskelet **450 px** (50vh), belge altta |
| Bölüm seçimi (900) | iskelet **kapanır**, belge **3.944 px**, düzenleyici alt şerit **286 px** |
| Yatay taşma / JS hatası | **0 / 0** |

**Yapılan:** iskelet satırı `data-rsec-key`; başlık `data-report-goto` düğmesi;
`goToReportSection` / `scrollReportToKey` / `scrollSkeletonToKey` (**mutlak**
kaydırma; `scrollIntoView` yok); `#reportOutlineBtn` + `.outline-open` ile dar
ekranda katlanır iskelet. Test: `tasarim [2ea]` (12).
