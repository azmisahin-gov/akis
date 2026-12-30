# Rapor Asgari Yapı Analizi — 56.12 için bölüm, parça, piramit ve ayar karmaşıklığı

> **Durum:** v2.962 · 2026-12-30 · **Kod değişmedi.** Bu belge yalnız okuma,
> ölçüm ve değerlendirmedir.
>
> **Kapsam:** `#view-report`, `REPORT_SECTION_DEFS`, `REPORT_SECTION_PARTS`,
> `REPORT_COLUMN_TABLES`, hazır düzenler, bölüm ayarları ve üç çıktı
> (HTML/PDF, DOCX, UDF).
>
> **Yasal not:** Bu belge hukuki görüş değildir. Dayanak, depoda belgelenen
> Bilirkişilik Yönetmeliği rapor içeriği listesi, Bakanlığın 32 Rehber İlkesi
> ve 56.12 uzmanlık alanı tanımıdır. Mahkemenin görevlendirmesi ve bölge
> kurulunun güncel sicili esastır. Resmî 56.12 şablonu bu ortamda
> doğrulanmamıştır; bkz. bölüm 14.
>
> **Bağlayıcı değildir:** Bu belge bir değerlendirme ve öneri metnidir.
> Uygulama sırası, varsayılan değişikliği veya sürüm kararı ayrıca onaylanır.
> Buradaki hiçbir öneri, onaylanmadan kod veya ürün davranışı değiştirmez.

---

## 0. Cevap — yönetici özeti

**Tek cümle:** Bugünkü varsayılan rapor **22 bölüm** açık; 56.12'nin yasal
asgarisi **7 bölüm** (fizikî materyal varsa 8). Yani sorun “yanlış bölüm
koymak” değil, **varsayılanın azami olması**: 29 bölüm, 133 parça ve 141
sütunun **%85'i** yeni dosyada açık geliyor. Kullanıcı eklemek için değil,
**çıkarmak için** uğraşıyor.

Beş sonuç:

1. **Yasal olarak kalması gereken 7 bölüm var:** Künye · Görevlendirme ·
   Yöntem · Bulgular · Cevaplar · Gerekçeli Sonuç · İmza. Bunlar Yönetmelik
   rapor içeriği listesinin 11 unsurunu karşılıyor.
2. **Mesleki olarak 2 bölüm daha gerekli:** Sınırlılıklar ve Kayıt kökeni.
   Bunlarla asgari **9** olur. “Savunulabilir çekirdek” budur.
3. **9 bölüm koşullu:** Sorular, maddi unsurlar, konuşmacılar, gösterim
   anahtarı, zarf/ambalaj, delil edinme, teslim/iade, envanter, muhafaza
   günlüğü. Görev veya veri varsa gerekir; yoksa ana raporda yeri yok.
4. **5 bölüm ana raporda gereksiz veya tekrar:** Okuma metni (Bulgular'ın
   aynısı), Kapak (Künye'nin aynısı), İçindekiler (kısa raporda gereksiz),
   Rapor özeti (56.12'de yorum riski; Gerekçeli Sonuç özet işlevini görür),
   Görsel bağlam (56.12 kapsamı dışı).
5. **Karmaşıklığın ölçüsü:** 29 bölüm + 133 parça + 141 sütun = **303
   aç/kapat kararı**; bunların **259'u varsayılan açık**. Ayrıca 4 görünürlük
   kapısı, 4 hiyerarşi katmanı, 8 grup ve 5 tabloluk / 66 satırlık bir
   gösterim anahtarı var.

**Şimdi teslim edecekseniz kısa yol:** “Sade rapor” düzenini uygulayın;
**Sorular** bölümünü kapatın (Cevaplar soru metnini zaten basıyor);
**Kayıt kökeni** bölümünü açın. Yine 11 bölüm kalır, ama rapor delile daha
sağlam bağlanır. Fizikî materyal yoksa Teslim/İade, Zarf/Ambalaj ve Muhafaza
günlüğünü kapatın. İmza, sicil, rapor tarihi ve varsa SHA-256'yı kontrol edin.

---

## 1. Soru, kapsam ve yöntem

Kullanıcının sorusu beş ayrı düzeyi birlikte soruyor. Bu belge de beş düzeyi
ayrı ayrı ölçüyor:

| Düzey | Soru | Bu belgede |
|---|---|---|
| 1. Bölüm adları | Başlıklar doğru ve gerekli mi? | Bölüm 9 |
| 2. Bölümler | Hangi bölümler gerçekten gerekli? | Bölüm 4, 5 |
| 3. Bölüm piramidi | Grup, katman ve görünürlük kapıları gerekli mi? | Bölüm 8 |
| 4. Bölüm ayarları | Hangi ayarlar işe yarıyor, hangisi gürültü? | Bölüm 10 |
| 5. Bölüm içi parçalar | 133 parçanın kaçı taşıyıcı? | Bölüm 7 |

**Ölçüm yöntemi:**

1. `assets/schema.js` dışa aktarımları Node ile sayıldı: bölüm, parça, sütun,
   varsayılan açık/kapalı, grup, hazır düzen.
2. `assets/app.js` içindeki üretici ve panel yolları okundu: bölüm satırı,
   parça anahtarı, sütun çipi, hazır düzen menüsü, biçim ayarları.
3. Rakamlar bu oturumda yeniden üretildi; bkz. bölüm 16 “Ölçüm günlüğü”.
4. Yasal çerçeve yalnız depoda belgelenen kaynaklardan alındı:
   `docs/KAYNAK.md`, `docs/BAKANLIK_UYUM_MATRISI.md`,
   `docs/BILIRKISILIK_CERCEVESI.md`, `docs/OZET_ATOLYESI_DEGERLENDIRME.md`.

**Ölçülmeyen / doğrulanmayan:** Resmî 56.12 rapor şablonunun tam metni;
Yönetmelik madde numarası (depoda hem m.55/1 hem m.56/1 yazıyor). Bu iki nokta
bilinçli olarak açık bırakıldı; uydurulmadı.

---

## 2. Yasal asgari unsur → AKİS eşlemesi

Depoda `docs/KAYNAK.md` “Raporda bulunması gereken asgarî unsurlar” listesi
şöyledir. Sağ sütun, unsurun AKİS'te hangi bölüm/parça ile karşılandığını
gösterir.

| # | Yasal asgari unsur | AKİS'te karşılığı | Durum |
|---|---|---|---|
| 1 | Görevlendirmeyi yapan merci | `identity.merci` | Karşılanıyor |
| 2 | Dosya numarası | `identity.fileNo` + üst bilgi | Karşılanıyor |
| 3 | Yargılamanın tarafları | `identity.plaintiff/defendant` + vekiller | Karşılanıyor |
| 4 | Görevlendirme tarihi ve süresi | `identity.assignmentDate/assignmentDuration` | Karşılanıyor |
| 5 | İncelemenin konusu | `identity.subject` + `assignment.subject` | Karşılanıyor |
| 6 | Gözlemlenmesi/incelenmesi istenen maddi unsurlar | Fizikî materyal: `examinedItems`; yalnız ses dosyası: `findings` kayıt başlığı + `origin` | **Koşullu** |
| 7 | İnceleme yöntemi | `method` (`methodText`) | Karşılanıyor |
| 8 | Bilimsel ve teknik dayanaklar | `method.scientific` + `method.technical` | Karşılanıyor |
| 9 | Gerekçeli sonuç | `conclusion` | Karşılanıyor |
| 10 | Raporun düzenlenme tarihi | `identity.reportDate` + alt bilgi | Karşılanıyor |
| 11 | Bilirkişinin adı, unvanı, sicil no ve imzası | `signature` (+ künye kopyaları kapalı) | Karşılanıyor |
| — | Soruları sırayla ve eksiksiz cevaplama (Rehber m.24) | `answers` (soru metnini başlıkta taşır) | Karşılanıyor |

**Sonuç:** 11 yasal unsurun tamamı **7 bölümle** karşılanıyor:
`identity`, `assignment`, `method`, `findings`, `answers`, `conclusion`,
`signature`. 6. unsur fizikî materyal varsa `examinedItems` ekler; yalnız
dijital ses dosyası varsa kayıt başlığı ve köken yeterlidir.

> **Kritik ayrım:** “Maddi unsur” ses dosyasının kendisiyse, dosyanın adı,
> süresi, biçimi ve özeti `findings` + `origin` içinde var. Ama mahkeme bir
> USB/CD/klasör teslim ettiyse `examinedItems` **yasal olarak zorunlu** olur.
> Bu yüzden bu bölüm “gereksiz” değil, **koşullu zorunlu**dur.

---

## 3. Bugünkü yapı — ölçülen tablo

### 3.1 Sayılar

| Ölçü | Değer | Kaynak |
|---|---:|---|
| Bölüm | **29** | `REPORT_SECTION_DEFS` (schema.js:816) |
| Varsayılan açık bölüm | **22** | `def:true` sayımı |
| Varsayılan kapalı bölüm | **7** (kapak, içindekiler, rapor özeti, bütünlük, görsel bağlam, ses seviyesi, teknik ortam) | `def:false` |
| Bölüm grubu | **8** (scope, evidence, findings, measure, assess, detail, records, close) | `REPORT_SECTION_GROUPS` |
| Bölüm parçası (aç/kapat) | **133** (107 açık, 26 kapalı) | `REPORT_SECTION_PARTS` (schema.js:2328) |
| Tablo sütun kümesi | **21** | `REPORT_COLUMN_TABLES` (schema.js:1132) |
| Tablo sütunu (aç/kapat) | **141** (130 açık, 11 kapalı) | aynı |
| **Toplam aç/kapat kararı** | **303** | 29 + 133 + 141 |
| **Varsayılan açık karar** | **259 / 303 = %85** | 22 + 107 + 130 |
| Görünürlük kapısı | **4** (bölüm kutusu, arşiv, üst yazı eki, parça/veri) | `docs/RAPOR_EKRANI_DEGERLENDIRME.md` |
| Hiyerarşi katmanı | **4** (belge seti → bölüm → parça → kayıt) | bu belge, bölüm 8 |
| Gösterim anahtarı | **5 tablo / 66 satır** (3 kod + 32 metin işareti + 5 yazım kuralı + 12 gözlem + 14 teknik terim) | `app.js` notationKey |
| Biçim ayarı | **18+** (yazı tipi, punto, yön, tema, çizgi, yoğunluk, zaman, ad, 4 kenar, 3 köşe modu + 3 serbest metin) | `renderReportFormat` |
| Arayüzde görünen hazır düzen | **3** (Dengeli 15, Sade 11, Tam 29) | `app.js:33819` |
| Şemada tanımlı hazır düzen | **4** (Yalın 5, Standart, Tümü, 56.12) | `REPORT_PRESET_DEFS` |

### 3.2 Hazır düzenlerin gerçek içeriği

| Düzen | Bölüm | İçerik | Değerlendirme |
|---|---:|---|---|
| **Yalın (asgari)** | **5** | assignment, questions, findings, conclusion, signature | **Yasal tabanın altında.** Künye ve Yöntem yok; Cevaplar yok. Arayüzde gizli ama şemada duruyor. Kullanılmamalı veya düzeltilmeli. |
| **Sade** | **11** | identity, assignment, questions, examinedItems, fileInventory, method, findings, limits, answers, conclusion, signature | İyi bir mahkeme düzeni; ama Sorular + Cevaplar tekrarı var, Kayıt kökeni yok. |
| **Dengeli** | **15** | Sade + origin, packagingRecord, speakers, handoverRecord; readingText, notationKey, legalBasis, integrity, acquisition, custodyLog, tech, levels, speakerDurations yok | Mahkeme için makul; Sorular + Cevaplar tekrarı burada da var. |
| **Tam** | **29** | Bütün bölümler | Ana rapor değil, **teknik dosya/arşiv** düzeni. |
| **56.12 Ana Şablon** | **28** | Tam − Sorular | Arayüzde gizli; sıra listesi 21 bölüm taşıyor, eksikler kanonik yere ekleniyor. |

**Ölçülen çelişki:** `reportSectionsForPreset('standard')` yorumu “varsayılan 19
bölüm” diyor; gerçek varsayılan **22**. `REPORT_SECTION_DEFS.summary` yorumu
“yeni dosyada freshCase tüm bölümleri açtığı için açık gelir” diyor; gerçekte
`freshCase()` `emptyReportSections()` kullanıyor ve **Rapor özeti kapalı**
geliyor. Bu iki yanlış yorum, karmaşıklığın bakım maliyetini kanıtlıyor.

### 3.3 Bir bölümün kâğıda girmesi için dört kapı

| Kapı | Nerede | Ne yapar | Kullanıcı görür mü? |
|---|---|---|---|
| 1. Bölüm kutusu | `case.report.sections` | Bölümü açar/kapatır | Evet |
| 2. Arşiv | `case.report.archived` | Hiçbir koşulda çizdirmez | Kısmen |
| 3. Üst yazı eki | `case.letterAnnexes` | Bölümü rapordan çıkarır, EK'te tutar | Hayır (rozet yok) |
| 4. Parça/veri | `case.report.parts` + `reportBlockRenders` | Parçalar kapalıysa veya veri yoksa gövde çizilmez | Kısmen |

Kullanıcının “açık ama görünmüyor” veya “kapalı ama çıktıda var” gözlemi
çoğunlukla hata değil, bu dört kapının tek bir “durum” olarak
gösterilmemesidir. Bu, asgari yapı tartışmasından bağımsız bir **arayüz
borcu**dur.

---

## 4. Bölüm bölüm karar — 29 bölüm

**Karar kodları:**

- **Z** = Yasal zorunlu (Yönetmelik rapor içeriği / Rehber m.24).
- **M** = Mesleki zorunlu (savunulabilirlik; yasal listede yok ama onsuz rapor zayıf).
- **K** = Koşullu (görev veya veri varsa gerekir; yoksa ana raporda yeri yok).
- **O** = Opsiyonel / kanıt gücü / teknik derinlik.
- **T** = Tekrar, sunum veya 56.12 kapsamı dışı.

| # | Bölüm (anahtar) | Varsayılan | Karar | Dayanak | Kaldırılırsa / not |
|---:|---|---|---|---|---|
| 1 | **KÜNYE** (`identity`) | Açık | **Z** | Merci, dosya no, taraflar, görevlendirme tarihi/süresi, rapor tarihi | Mahkeme dosyayı eşleyemez; rapor şeklen kusurlu olur. |
| 2 | **GÖREVLENDİRME, İNCELEMENİN KONUSU VE SINIRLARI** (`assignment`) | Açık | **Z** | İnceleme konusu/kapsamı; 6754 m.3/6, Yön. m.51 | Görev sınırı belirsiz kalır; kapsam itirazına açık olur. |
| 3 | **İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR** (`method`) | Açık | **Z** | Yöntem + bilimsel/teknik dayanak | Sonuç dayanaksız kalır; Rehber m.13 karşılanmaz. |
| 4 | **KAYIT BAZINDA BULGULAR VE DEŞİFRE** (`findings`) | Açık | **Z** | İşin ürünü: zaman damgalı deşifre | Raporun konusu kalmaz; teslim edilecek metin olmaz. |
| 5 | **GÖREVLENDİRME SORULARINA CEVAPLAR** (`answers`) | Açık | **Z** | Rehber m.24; Yön. m.51/1(b) | Sorular cevapsız kalır; rapor eksik sayılır. |
| 6 | **GEREKÇELİ SONUÇ** (`conclusion`) | Açık | **Z** | Gerekçeli sonuç | Kanaat ve gerekçe yok; Rehber m.31 karşılanmaz. |
| 7 | **İMZA VE ALT BİLGİ** (`signature`) | Açık | **Z** | Ad, unvan, sicil no, imza | Rapor imzasız/sicilsiz kalır; UYAP'a gönderilemez. |
| 8 | **ANLAŞILABİLİRLİK VE TEKNİK SINIRLILIKLAR** (`limits`) | Açık | **M** | ISO 21043-5; Rehber m.13; “ölçülmeyen değer yazılmaz” | Duyulamayan/ölçülemeyen şeyler yazılmaz; rapor olduğundan güçlü görünür. |
| 9 | **KAYIT KÖKENİ VE TESLİM BİLGİLERİ** (`origin`) | Açık | **M** | Delili kayda bağlar; denetime elverişlilik | Deşifrenin hangi kayda ait olduğu zayıflar; delil zinciri kopar. |
| 10 | **BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR** (`questions`) | Açık | **K** | Rehber m.24 | **Cevaplar soru metnini zaten başlıkta basıyor** (app.js:39391). Ayrı bölüm yalnız “soru listesi aynen görünsün” isteniyorsa gerekir. |
| 11 | **BİLİRKİŞİDEN GÖZLEMLENMESİ VE İNCELENMESİ İSTENEN MADDİ UNSURLAR** (`examinedItems`) | Açık | **K** | Maddi unsurlar (Yön. listesi) | Fizikî USB/CD/klasör varsa **zorunlu**; yalnız ses dosyası varsa kayıt başlığı yeterli. |
| 12 | **KONUŞMACILAR** (`speakers`) | Açık | **K** | S1/S2 ve A/B/C kodlarının anlamı | Kodlar kullanılıyorsa gerekir; kimin konuştuğu okunamaz. Kod yoksa gereksiz. |
| 13 | **DEŞİFRE GÖSTERİM ANAHTARI** (`notationKey`) | Açık | **K** | İşaretlerin anlamı | Özel işaret kullanıldıysa gerekir; hiç işaret yoksa 66 satırlık yük. |
| 14 | **ZARF/AMBALAJ AÇMA, KAPATMA VE MÜHÜRLEME TUTANAĞI** (`packagingRecord`) | Açık | **K** | Ambalaj açıldıysa kanıt | Ambalaj açılmadıysa bölüm zaten veri yoksa düşer; ana raporda şişkinlik. |
| 15 | **DELİL EDİNME VE DOĞRULAMA** (`acquisition`) | Açık | **K** | Delil paketi varsa | Paket yoksa satır yok; paket varsa doğrulama izi gerekir. |
| 16 | **MATERYAL TESLİM VE İADE TUTANAĞI** (`handoverRecord`) | Açık | **K** | Fizikî teslim/iade varsa | Fizikî dosya yoksa anlamsız; varsa zincir kanıtı. |
| 17 | **DOSYA TEKNİK ENVANTERİ** (`fileInventory`) | Açık | **K** | Çok dosya / denetim / SHA-256 | Tek dosyada tekrar; çok dosyada denetimin omurgası. |
| 18 | **ZİNCİRLEME MUHAFAZA / İŞLEM GÜNLÜĞÜ** (`custodyLog`) | Açık | **K** | Delil zinciri kronolojisi | Kayıt yoksa zaten düşer; varsa inkâr edilemez zaman çizgisi. |
| 19 | **ORİJİNALİN KORUNMASI VE BÜTÜNLÜK KAYDI** (`integrity`) | Kapalı | **O** | SHA-256 + doğrulama + zincir | Kapatılırsa deşifre dosyaya hash ile bağlanmaz; itirazda zayıflık. |
| 20 | **DOSYAYA GÖMÜLÜ BİLGİLER (DOSYA ETİKETİ)** (`embeddedInfo`) | Açık | **O** | Dosyanın kendi etiketi (beyan) | Kanıt değil; yanlış okunursa “cihaz kanıtı” sanılır. |
| 21 | **TEKNİK ÖZELLİKLER VE İNCELEME ORTAMI** (`tech`) | Kapalı | **O** | Tekrarlanabilirlik | Kapatılırsa inceleme ortamı beyan edilmez; sonuç yine geçerli. |
| 22 | **KONUŞMACI SÜRELERİ** (`speakerDurations`) | Açık | **O** | Ölçüm; istenirse | “Kim ne kadar konuştu” istenmediyse gerekmez; 56.12'nin çekirdeği değil. |
| 23 | **SES SEVİYESİ VE KIRPILMA ÖLÇÜMÜ** (`levels`) | Kapalı | **O** | Ölçüm; 56.11'e yakın | İstenmediyse gerekmez; ölçüm iddiası teknik dosyada kalabilir. |
| 24 | **HUKUKİ VE YÖNTEMSEL DAYANAKLAR** (`legalBasis`) | Açık | **O** | Genel çerçeve | Yöntem bölümüyle “dayanak” örtüşmesi var; doğrulanmamış künye riski. |
| 25 | **OKUMA METNİ** (`readingText`) | Açık | **T** | Akıcı okuma | **Bulgular'daki aynı cümleleri tekrar basar.** Jüri okuması isteniyorsa yararlı; aksi hâlde tekrar. |
| 26 | **KAPAK** (`cover`) | Kapalı | **T** | Sunum | **Künye'nin alanlarını tekrar eder.** Kaynak Kitabı “zorunlu değil, önerilir” der. |
| 27 | **İÇİNDEKİLER** (`contents`) | Kapalı | **T** | Sunum | 8–10 sayfalık raporda gereksiz; uzun raporda yararlı. |
| 28 | **RAPOR ÖZETİ** (`summary`) | Kapalı | **T** | Okuma kılavuzu | **Gerekçeli Sonuç özet işlevini görür.** 56.12'de içerik özeti yorum riski taşır (OZET_ATOLYESI belgesi). |
| 29 | **KAYIT ORTAMINA İLİŞKİN GÖRSEL BAĞLAM** (`visualContext`) | Kapalı | **T** | Görsel bağlam | **56.12 görüntü içeriği incelemez**; kapsam genişletilmedikçe kapalı kalmalı. |

### 4.1 Karar dağılımı

| Karar | Bölüm sayısı | Bölümler |
|---|---:|---|
| Z — Yasal zorunlu | **7** | identity, assignment, method, findings, answers, conclusion, signature |
| M — Mesleki zorunlu | **2** | limits, origin |
| K — Koşullu | **9** | questions, examinedItems, speakers, notationKey, packagingRecord, acquisition, handoverRecord, fileInventory, custodyLog |
| O — Opsiyonel / kanıt gücü | **6** | integrity, embeddedInfo, tech, speakerDurations, levels, legalBasis |
| T — Tekrar / sunum / kapsam dışı | **5** | readingText, cover, contents, summary, visualContext |
| **Toplam** | **29** | |

### 4.2 “Gereksiz” olan tam olarak ne?

“Gereksiz” sözcüğü üç ayrı şeyi gizliyor. Ayırmak gerek:

1. **Yasal olarak gereksiz:** Hiçbir asgari listede olmayan bölümler. Bunların
   çoğu kanıt gücü veya okunabilirlik için yararlı; “gereksiz” demek doğru
   değil. Örnek: `integrity`, `tech`.
2. **Tekrar olduğu için gereksiz:** Aynı bilgiyi başka bölümde basanlar.
   Bunlar **ölçüldü**:
   - `questions` ↔ `answers`: `answers`, her soruyu `<h4>N.1. soru metni</h4>`
     olarak basıyor (app.js:39391). Ayrı soru listesi aynı metni ikinci kez
     yazar.
   - `readingText` ↔ `findings`: ikisi de aynı `segments` metnini basar;
     biri tablo, öteki paragraf.
   - `cover` ↔ `identity`: aynı mahkeme/dosya/taraf alanları.
   - `summary` ↔ `conclusion`: ikisi de “ne oldu, ne sonuç çıktı” der;
     `summary` yeni iddia ekleme riski taşır.
   - `limits.scopeNote` ↔ `assignment.scope`: 56.12 kapsam paragrafı iki
     yerde; bu yüzden `scopeNote` **varsayılan kapalı** yapılmış (doğru karar).
   - `identity.expertName/title/registryNo/expertField` ↔ `signature`: aynı
     kimlik; bu yüzden künyede **varsayılan kapalı** (doğru karar).
3. **Kapsam dışı olduğu için gereksiz:** `visualContext` (56.12 görüntü
   incelemez) ve ölçüm bölümleri (ses seviyesi, konuşmacı süresi) görev
   istemediyse. Bunlar 56.11'e yaklaşan iddialardır; ana raporda durmamalı.

**Cevap:** AKİS “yanlış bölüm” koymuyor; **aynı bilgiyi birden çok bölümde**
koyuyor ve **varsayılanı azami** tutuyor. Asıl gereksizlik tekrar ve
varsayılandır, bölümün kendisi değil.

---

## 5. “En az” ne olmalı — dört katman

Kullanıcının sorusu “olabilir değil, olmalı” olduğu için aşağıdaki katmanlar
**karar** olarak yazıldı. Her katman bir üsttekini kapsar.

### A. Yasal çekirdek — **7 bölüm** (+1 koşullu)

1. **Künye** — merci, dosya no, taraflar, görevlendirme tarihi/süresi, rapor
   tarihi.
2. **Görevlendirme** — inceleme konusu ve sınırları.
3. **Yöntem** — yöntem + bilimsel/teknik dayanak.
4. **Bulgular** — zaman damgalı deşifre.
5. **Cevaplar** — soruları sırayla ve eksiksiz cevaplama; soru metni başlıkta.
6. **Gerekçeli sonuç** — kanaat + gerekçe.
7. **İmza** — ad, unvan, sicil no, uzmanlık alanı, imza.

**+1 koşullu:** **Maddi unsurlar** — yalnız mahkeme fizikî bir USB/CD/klasör
teslim ettiyse. Yalnız dijital ses dosyası varsa kayıt başlığı ve köken
yeterlidir.

> **Bu 7 bölümün altına inilmemeli.** “Yalın (asgari)” hazır düzeni 5 bölüm
> ve içinde Künye/Yöntem/Cevaplar yok; o düzen yasal tabanın altındadır.

### B. Savunulabilir çekirdek — **9 bölüm**

A + **Sınırlılıklar** + **Kayıt kökeni**.

- **Sınırlılıklar** olmadan rapor, duyulamayanı/ölçülemeyeni yazmaz; ama
  okur “her şey duyuldu” sanabilir. ISO 21043-5 ve Rehber m.13 bunu ister.
- **Kayıt kökeni** olmadan deşifre, teslim edilen belirli kayda bağlanmaz;
  “hangi dosyanın metni bu?” sorusu cevapsız kalır.

**Bu, “ana rapor” için önerilen alt sınırdır.**

### C. Mahkeme okuması — **12–13 bölüm**

B + **Konuşmacılar** + **Gösterim anahtarı** (yalnız kullanılan işaretler) +
**Dosya envanteri** (veya en azından kayıt adı/biçim/süre/SHA-256 satırı).

- Konuşmacı kodu (S1/S2, A/B/C) kullanılıyorsa **Konuşmacılar** gerekir.
- Özel işaret kullanılıyorsa **Gösterim anahtarı** gerekir; kullanılmıyorsa
  66 satırlık sözlük yüktür.
- Çok dosya varsa **Envanter** denetimin omurgasıdır.

Fizikî materyal varsa **Maddi unsurlar** eklenir → 13. Hash/doğrulama
isteniyorsa **Bütünlük** eklenir → 14.

### D. Tam / teknik dosya — **29 bölüm**

Tam düzen ana rapor değil, **teknik dosya/arşiv** düzenidir. Ölçümler,
metadata, delil edinme, muhafaza günlüğü ve tam gösterim anahtarı burada
durur. Mahkemeye giden ana raporun bu kadar kalın olması gerekmez; ama dosyada
kalması gerekir. AKİS'in “gizle, silme” modeli bunu doğru destekliyor.

### 5.1 Karşılaştırma

| Katman | Bölüm | Neyi cevaplar? | Ne zaman? | Risk |
|---|---:|---|---|---|
| A. Yasal çekirdek | 7 (+1) | Kim, ne istedi, ne yaptım, ne duydum, cevap ne, kanaat ne, kim imzaladı? | Her 56.12 raporu | Sınırlılık ve köken zayıf; itirazda savunma güçlüğü |
| B. Savunulabilir çekirdek | 9 | A + “ne duyulamadı” + “hangi kayıt” | **Önerilen alt sınır** | Konuşmacı kodu varsa kod açıklaması eksik |
| C. Mahkeme okuması | 12–13 | B + kodlar + envanter | Çok dosya, konuşmacı kodu, uzun rapor | Gereksiz bölüm ekleme eğilimi |
| D. Tam / teknik dosya | 29 | Her şey | Arşiv, teknik inceleme, itiraz hazırlığı | Ana rapor olarak şişkinlik ve tekrar |

### 5.2 Hazır düzenlere yansıması (öneri)

| Düzen | Bugün | Olması gereken |
|---|---:|---:|
| Yalın (asgari) | 5 (yasal tabanın altında) | **7** (A katmanı) veya kaldırılmalı |
| Sade | 11 | **9** (B katmanı) veya 11'de kalıp Sorular'ı kapatıp Köken'i açmalı |
| Dengeli | 15 | **12** (C katmanı) |
| Tam | 29 | 29 (teknik dosya) |

---

## 6. “Biri eksik kalırsa sıkıntı olur mu?”

Kısa cevap: **Yasal çekirdeğin yedisinde evet, ciddi sıkıntı olur.** Diğerleri
“rapor geçersiz olur” değil, “rapor zayıflar” sonucunu doğurur.

| Bölüm | Eksikse ne olur? | Ölçü |
|---|---|---|
| **Künye** | Mahkeme dosyayı eşleyemez; taraf/vekil ve tarih bilgisi yok. | **Şeklen kusurlu**; iade riski |
| **Görevlendirme** | İnceleme konusu ve sınırı belirsiz; “bu işi yapmaya yetkili miydin?” sorusu açık. | **Şeklen kusurlu**; kapsam itirazı |
| **Yöntem** | Sonuç dayanaksız; “nasıl bu sonuca vardın?” sorusu cevapsız. | **Şeklen kusurlu**; Rehber m.13 |
| **Bulgular** | Deşifre yok; raporun teslim edecek içeriği yok. | **Raporun konusu yok** |
| **Cevaplar** | Sorular cevapsız; Rehber m.24 ve Yön. m.51/1(b) karşılanmaz. | **Eksik rapor** |
| **Gerekçeli sonuç** | Kanaat ve gerekçe yok; “neden/niçin” sorusu açık. | **Şeklen kusurlu**; Rehber m.31 |
| **İmza** | Ad/unvan/sicil/imza yok; UYAP gönderimi yapılamaz. | **Geçersiz belge** |
| Sınırlılıklar | Rapor olduğundan güçlü görünür; duyulamayan sessiz kalır. | **Zayıf savunma** (yasal eksik değil) |
| Kayıt kökeni | Deşifre belirli kayda bağlanmaz; “hangi dosya?” sorusu açık. | **Delil zinciri zayıf** |
| Sorular | Cevaplar soru metnini taşıyorsa sorun yok; taşımıyorsa sıra/aynen aktarma izi kaybolur. | **İz kaybı** |
| Maddi unsurlar | Fizikî materyal varsa “ne teslim alındı?” cevapsız. | **Yasal eksik (koşullu)** |
| Konuşmacılar | S1/S2 kodları açıklanmaz; kimin konuştuğu okunamaz. | **Anlaşılabilirlik** |
| Gösterim anahtarı | Özel işaretler açıklanmaz; metin eksik anlaşılır. | **Anlaşılabilirlik** |
| Envanter / bütünlük | Hash ve dosya listesi yok; itirazda “bu dosya aynı mı?” sorusu açık. | **Denetim zayıflığı** |
| Zarf/teslim/muhafaza | Ambalaj ve teslim zinciri kanıtlanmaz. | **Delil zinciri zayıf** |
| Teknik ortam | İnceleme ortamı beyan edilmez; tekrarlanabilirlik zayıflar. | **Tekrarlanabilirlik** |
| Ölçümler (süre/seviye) | Görev istemediyse sorun yok; istediyse cevapsız. | **Göreve bağlı** |
| Hukuki dayanak | Genel çerçeve eksilir; yöntem yine var. | **Sunum/çerçeve** |
| Okuma metni | Bulgular tablosu aynı metni taşır; işlev kaybı yok. | **Tekrar azalır** |
| Kapak/içindekiler/özet | Sunum eksilir; yasal unsur eksilmez. | **Sunum** |
| Görsel bağlam | 56.12 kapsamı zaten dışı; eksiklik değil. | **Kapsam korunur** |

**Sonuç:** “Biri eksik kalsa sıkıntı olur mu?” sorusunun cevabı bölüme göre
değişir. Ama **7 bölümün biri eksikse rapor şeklen kusurludur**; burada
“kullanıcı isterse” denemez. Diğerlerinde karar, görevin kapsamına ve itiraz
riskine göre verilir.

---

## 7. Bölüm içi parçalar — 133 parçanın kaçı taşıyıcı?

### 7.1 Parça sayısı bölüm bölüm

| Bölüm | Parça | Varsayılan kapalı | Değerlendirme |
|---|---:|---:|---|
| `identity` (Künye) | 20 | 7 | İyi tasarlanmış: yasal alanlar açık, tekrar eden uzman alanları kapalı. |
| `cover` (Kapak) | 20 | 12 | Künye'nin kopyası; 8 alan açık. Ana raporda kapalı kalmalı. |
| `findings` (Bulgular) | 12 | 4 | Çekirdek parçalar (kayıt bilgisi, deşifre, belirsiz okuma) taşıyıcı; `recordStatus`, `timeline`, `columnNotes`, `speakerKey` isteğe bağlı. |
| `readingText` (Okuma metni) | 10 | 2 | Bulgular'ın sütunlarını parça hâline getirmiş; tekrarın en görünür yeri. |
| `fileInventory` (Envanter) | 8 | 0 | Parçalar işlevsel; hepsi açık. |
| `signature` (İmza) | 7 | 0 | Yasal alanlar; hepsi açık ve doğru. |
| `limits` (Sınırlılıklar) | 5 | 1 | `scopeNote` kapalı (doğru); diğerleri taşıyıcı. |
| `assignment` (Görevlendirme) | 4 | 0 | Dört parça da taşıyıcı. |
| `speakers` (Konuşmacılar) | 4 | 0 | İki tablo + giriş + not; işlevsel. |
| `packagingRecord` | 4 | 0 | Ambalaj varsa dört parça da gerekli. |
| `handoverRecord` | 4 | 0 | Teslim varsa gerekli. |
| `legalBasis` | 4 | 0 | Dört parça; yöntemle örtüşen “çerçeve” parçası. |
| `method` (Yöntem) | 3 | 0 | Üç parça da yasal dayanağı karşılıyor. |
| `examinedItems` | 3 | 0 | Fizikî materyal varsa gerekli. |
| `integrity` | 3 | 0 | Giriş/tablo/not; sade. |
| `acquisition` | 3 | 0 | Giriş/tablo/dosya zamanları; sade. |
| `custodyLog` | 3 | 0 | Kronoloji + günlük; sade. |
| `tech` | 3 | 0 | Giriş/tablo/not; sade. |
| `origin` | 2 | 0 | Giriş + tablo; sade. |
| `embeddedInfo` | 2 | 0 | Giriş + tablo; sade. |
| `speakerDurations` | 2 | 0 | Tablo + not; sade. |
| `levels` | 2 | 0 | Giriş + tablo; sade. |
| `answers` | 2 | 0 | Giriş + cevaplar; sade. |
| `notationKey` | **2** | 0 | **Sorun:** 2 parça ama **5 tablo / 66 satır**. Tek bir “tablo” parçası; teknik terimleri ayrı kapatamıyorsunuz. |
| `questions` | 1 | 0 | Tek parça; azaltılacak bir şey yok. |

### 7.2 Taşıyıcı olmayan parçalar

Aşağıdakiler ana raporda **varsayılan kapalı** olmalı veya “Gelişmiş”e
taşınmalı:

| Parça | Neden taşıyıcı değil? |
|---|---|
| `identity.reportNo`, `inspectionDate`, `expertName/Title/RegistryNo/Field`, `notes` | İmza ve künye tarihi zaten var; uzman kimliği imzada. (Bugün kapalı — doğru.) |
| `cover.*` (12 alan) | Künye'nin kopyası. |
| `readingText.segmentNo`, `time`, `tags`, `status` | Ayrıntı Bulgular tablosunda; okuma metnini sade tutmak için kapalı. |
| `findings.recordStatus`, `timeline`, `columnNotes`, `speakerKey` | İsteğe bağlı özet/görsel; çekirdek deşifre değil. |
| `limits.scopeNote` | Görevlendirme kapsamıyla tekrar. (Bugün kapalı — doğru.) |
| `notationKey` teknik terimler tablosu | dBFS/RMS/SPL açıklamaları, ses seviyesi bölümü kapalıyken bile basılıyor; “ölçüm yapıldı” izlenimi verebilir. |

### 7.3 Parça gösterimi: “Birleşik” / “Alt başlıklı”

İki gösterim **aynı metni** üretir; yalnız başlık düzeni değişir. Bu bir
**biçim** kararıdır, içerik kararı değil. Ana raporda “Birleşik” varsayılan
kalmalı; “Alt başlıklı” uzun ve karmaşık bölümlerde (Bulgular, Yöntem,
Sınırlılıklar) yararlı. Ayar kalabilir, ama **basit modda gizlenmeli**.

### 7.4 Kayıt düzeyi parçalar

`findings` içinde her kayıt için 9 alt parça ayrıca açılıp kapatılabiliyor
(`recordParts`, `recordPartTitles`, `recordPartOrder`, `recordHidden`). Bu,
4. hiyerarşi katmanıdır. Güçlü bir özellik; ama bir raporda 10 kayıt varsa
**90 ayrı karar** demektir. Bu yüzden yalnız “Gelişmiş” modda görünmeli;
varsayılan, “tüm kayıtlar” olmalı.

---

## 8. Bölüm piramidi — dört katman, sekiz grup, dört kapı

### 8.1 Dört katman

| Katman | Ne? | Nerede? | Gerekli mi? | Karar |
|---|---|---|---|---|
| L0. Belge seti | Üst yazı → EK-1 rapor → EK-2… | `case.letterAnnexes` | **Evet.** Mahkeme tek belge değil, belge seti alır. | Kalmalı; ama “hangi bölüm hangi EK'te” tek bakışta görünmeli. |
| L1. Rapor iskeleti | 29 bölüm; aç/kapat, arşiv, EK sahipliği, sıra, numara | `case.report.sections/archived/layout` | **Evet.** Bölüm seçimi raporun kendisidir. | Kalmalı; **tek durum göstergesi** olmalı. |
| L2. Bölüm içeriği | 133 parça; gösterim; parça başlığı/sırası; sütunlar | `case.report.parts/partMode/columns` | **Kısmen.** Tekrarı kapatmak ve sütun seçmek için gerekli; her parça kullanıcıya görünmemeli. | **Temel / İleri** ayrımı. |
| L3. Kayıt düzeyi | Her materyal için 9 parça + başlık + sıra + gizleme | `case.report.recordParts/...` | **Hayır, çoğu rapor için değil.** Güçlü ama uzman işi. | Yalnız **Gelişmiş**; varsayılan “tüm kayıtlar”. |

**Değerlendirme:** Piramidin ilk iki katmanı ürünün çekirdeğidir. Üçüncü
katman “tekrarı kapatma” ve “sütun seçme” için gerçek bir ihtiyaç. Dördüncü
katman, bir raporun **her kaydı için ayrı düzen** kurma yeteneğidir; 10 kayıtta
90 karar üretir. Bu, “karmaşıklık” şikâyetinin en büyük kaynağıdır.

### 8.2 Sekiz grup ne işe yarıyor?

| Grup | Bölümler | Tutarlı mı? | Not |
|---|---|---|---|
| `scope` — Kapsam ve Yöntem | cover, contents, summary, identity, assignment, questions, examinedItems, method | **Hayır** | Kapak/içindekiler/özet “kapsam” değil; künye de ayrı işlev. 8 bölüm tek çatıda. |
| `evidence` — Delil ve Köken | origin, packagingRecord, embeddedInfo, acquisition, integrity, visualContext | **Kısmen** | Görsel bağlam 56.12 kapsamı dışı; metadata (embedded) kanıt değil. |
| `findings` — Bulgular ve Deşifre | findings, readingText | **Evet** | İkisi de aynı metni işler; tekrar da burada. |
| `measure` — Ölçümler ve Konuşmacılar | speakers, speakerDurations, levels | **Evet** | Üçü de ölçüm/atıf. |
| `assess` — Değerlendirme ve Sonuç | answers, limits, conclusion | **Evet** | Doğru. |
| `detail` — Teknik Ayrıntı | tech | **Tek öğe** | Grup olması anlamsız; `evidence` veya `records` içinde olabilir. |
| `records` — Tutanak ve Kayıtlar | handoverRecord, fileInventory, custodyLog, notationKey, legalBasis | **Hayır** | Teslim, envanter, zincir, gösterim anahtarı ve hukuki dayanak beş ayrı işlev. |
| `close` — Kapanış | signature | **Tek öğe** | Grup olması anlamsız; yapısal kapanış. |

**Sonuç:** 8 grubun 3'ü tutarlı, 2'si tek öğeli, 3'ü karışık. Gruplar
**kâğıda basılmıyor**; yalnız filtre çipi ve varsayılan EK grubu için
kullanılıyor. O hâlde kullanıcıya 8 kategori göstermenin bedeli, kazancından
büyük. Öneri: **4 grup** — Çekirdek (künye/görev/yöntem), Bulgular, Delil,
Ek (tutanak/anahtar/dayanak). Ya da hiç grup göstermemek; arama ve “yalnız
açık” filtresi yeter.

### 8.3 29 bölüm aslında 8 soru

Mahkeme raporu okurken 29 başlık değil, yaklaşık 8 soru sorar. Bölümler bu
soruların alt cevaplarıdır:

| # | Okuyucunun sorusu | Bu soruyu yanıtlayan bölümler | Bölüm sayısı |
|---|---|---|---:|
| 1 | Bu dosya nedir, kim gönderdi? | identity, cover, assignment | 3 |
| 2 | Bana ne soruldu? | questions | 1 |
| 3 | Ne teslim alındı, korundu mu? | origin, packagingRecord, embeddedInfo, acquisition, integrity, handoverRecord, fileInventory, custodyLog, examinedItems | 9 |
| 4 | Ne yaptın, neyi yapamadın? | method, tech, limits | 3 |
| 5 | Ne duydun? | findings, readingText, speakers, speakerDurations, levels | 5 |
| 6 | Sorularıma cevap ne? | answers | 1 |
| 7 | Kanaatin ne, neden? | conclusion, summary | 2 |
| 8 | İşaretler ne demek, kim imzaladı? | notationKey, legalBasis, signature | 3 |
| — | Sunum fazlalığı | contents, visualContext | 2 |
| **Toplam** | | | **29** |

Bu tablo, sadeleştirmenin hedefini gösteriyor: **8 soruya 29 bölümle değil,
12 bölümle cevap vermek mümkün.** Ama bu, 3. sorunun 9 bölümünü tek bir
“Delil zinciri” kompozit bölümüne indirmek demektir; büyük bir mimari değişiklik
ve üç çıktı testini birlikte etkiler. Kısa vadede yapılmamalı; orta vadede
hedef olmalı.

### 8.4 Dört kapı — asıl sorun

Piramidin kendisi değil, **dört kapının tek durum gibi görünmemesi** sorun.
Öneri:

- Her bölüm satırında **tek durum** yazsın: “Açık · 7 parça” / “Kapalı” /
  “Arşivde” / “EK-2'de” / “Veri yok”.
- “Kapalı” ile “EK'te” ayrı renk ve ayrı eylem olsun.
- “Tam rapor” ve “Üst yazı + rapor” çıktıları kapalı bölümleri açıyorsa,
  çıktı etiketi bunu söylesin.

Bu maddeler `docs/RAPOR_EKRANI_DEGERLENDIRME.md` ile aynı yöne bakıyor; bu
belge onları tekrar etmiyor, asgari yapı tartışmasına bağlıyor.

---

## 9. Bölüm adları — uzunluk değil, anlam örtüşmesi sorunu

### 9.1 Ölçülen uzunluklar

- En uzun başlık **64 karakter**: “BİLİRKİŞİDEN GÖZLEMLENMESİ VE İNCELENMESİ
  İSTENEN MADDİ UNSURLAR”.
- 39 karakter ve üzeri **7 başlık** var.
- 20 karakterin altında **5 başlık** var (KÜNYE, KAPAK, İMZA, İÇİNDEKİLER,
  RAPOR ÖZETİ).
- Arayüzde zaten kısa adlar var (`REPORT_SHORT_LABELS`): “Künye”, “Maddi
  unsurlar”, “Gömülü bilgiler”… Yani **uzunluk kullanıcıyı rahatsız etmiyor**;
  başlık ile kısa ad arasındaki fark yönetiliyor.

**Sonuç:** Sorun uzunluk değil. Sorun, **aynı kavramın birden çok başlıkta**
görünmesi.

### 9.2 Anlam örtüşmesi kümeleri

| Kavram | Başlıklar | Sorun | Öneri |
|---|---|---|---|
| **Kimlik** | KÜNYE · KAPAK · İMZA (ad/unvan/sicil) | Aynı alanlar üç yerde | Kapak varsayılan kapalı; künyede uzman alanları kapalı; imza tek sahip. |
| **Soru** | BİLİRKİŞİNİN CEVAPLAMASI GEREKEN SORULAR · GÖREVLENDİRME SORULARINA CEVAPLAR | Aynı soru metni iki kez | Ayrı “Sorular” varsayılan kapalı; cevaplar soru metnini taşısın. |
| **Metin** | KAYIT BAZINDA BULGULAR VE DEŞİFRE · OKUMA METNİ | Aynı segment metni iki kez | Biri seçilmeli; okuma metni isteğe bağlı. |
| **Köken/metadata** | KAYIT KÖKENİ VE TESLİM BİLGİLERİ · DOSYAYA GÖMÜLÜ BİLGİLER · DELİL EDİNME VE DOĞRULAMA | Aynı kayıt/ortam bilgisi üç başlıkta | Köken ana; metadata ve edinme isteğe bağlı/teknik dosya. |
| **Bütünlük/teslim** | ZARF/AMBALAJ… · MATERYAL TESLİM VE İADE… · ZİNCİRLEME MUHAFAZA… · ORİJİNALİN KORUNMASI… | Dört ayrı “delil zinciri” başlığı | Tek “Delil zinciri” kompozit bölümü (orta vadeli). |
| **Dayanak** | İNCELEME YÖNTEMİ, BİLİMSEL VE TEKNİK DAYANAKLAR · HUKUKİ VE YÖNTEMSEL DAYANAKLAR | İki “dayanak” | Hukuki olan “HUKUKİ ÇERÇEVE” olmalı veya Yöntem'e parça olmalı. |
| **Özet/sonuç** | RAPOR ÖZETİ · GEREKÇELİ SONUÇ · ANLAŞILABİLİRLİK VE TEKNİK SINIRLILIKLAR | Üç “sonuç” hissi | Özet kapalı; sınırlılık ayrı ve önce; sonuç tek. |
| **Ölçüm** | KONUŞMACILAR · KONUŞMACI SÜRELERİ · SES SEVİYESİ VE KIRPILMA ÖLÇÜMÜ | Üç ölçüm bölümü | Konuşmacı süreleri Konuşmacılar'a parça olabilir; seviye teknik dosyada. |

### 9.3 Somut ad önerileri (yalnız isteğe bağlı bölümlerde)

Yasal çekirdeğin 7 başlığı **korunmalı**; resmî örneğe yakınlık değerli.
Aşağıdakiler yalnız anlamı netleştirir:

| Bugün | Öneri | Gerekçe |
|---|---|---|
| İMZA VE ALT BİLGİ | **İMZA** | Alt bilgi zaten sayfa altında; bölümde alt bilgi yok. |
| HUKUKİ VE YÖNTEMSEL DAYANAKLAR | **HUKUKİ ÇERÇEVE** | Yöntem dayanağı `method` içinde; bu bölüm hukuki çerçeve. |
| DOSYAYA GÖMÜLÜ BİLGİLER (DOSYA ETİKETİ) | **DOSYA ETİKETİ (BEYAN)** | “Gömülü bilgi” teknik jargon; “etiket” ve “beyan” doğru. |
| ORİJİNALİN KORUNMASI VE BÜTÜNLÜK KAYDI | **BÜTÜNLÜK VE DOĞRULAMA** | “Orijinalin korunması” iddiası hash ile sınırlı; başlık iddiayı büyütmesin. |
| KAYIT BAZINDA BULGULAR VE DEŞİFRE | **BULGULAR VE DEŞİFRE** | “Kayıt bazında” zaten tablo yapısında. |

---

## 10. Bölüm ayarları — hangisi işe yarıyor, hangisi gürültü?

### 10.1 Ayar envanteri

| Ayar | Ne yapar | Kim için? | Karar |
|---|---|---|---|
| Bölüm aç/kapat | Bölümü üç çıktıdan çıkarır | Herkes | **Temel** |
| Başlık düzenleme | Resmî başlığı değiştirir | Deneyimli | **İleri** |
| Sıra (↑↓ / sürükle) | Bölüm sırası | Deneyimli | **İleri** |
| Arşiv | Bölümü listelerden ve çıktıdan çıkarır, veriyi saklar | Herkes | **Temel** (tek durum gösterilmeli) |
| Üst yazı ekine taşıma | Bölümü EK-2…'ye taşır | Deneyimli | **İleri** |
| Numaralandırma (1,2,3 · A,B,C · yok) | Başlık numarası | Kurum tercihi | **İleri**; varsayılan otomatik |
| Parça aç/kapat | Bölüm içi alt cevabı açar/kapatır | Deneyimli | **İleri** |
| Parça başlığı/sırası | Alt başlık metni ve sırası | Uzman | **Uzman** |
| Gösterim (Birleşik/Alt başlıklı) | Aynı metnin başlık düzeni | Uzman | **Uzman**; basit modda gizli |
| Sütun aç/kapat | Tablo sütunu | Deneyimli | **İleri** |
| Sütun başlığı/genişliği/sırası | Tablo biçimi | Uzman | **Uzman** |
| Bulgular yoğunluğu | Satır sıkılığı | Uzman | **Uzman** |
| Bulgular zaman biçimi | `00:01:05` / `01:05` | Uzman | **Uzman** |
| Konuşmacı hücresi (birleştir/yinele) | Görsel | Uzman | **Uzman** |
| Serbest metin + taslak + kayıtlı metin | Yöntem/sınırlılık/sonuç | Herkes | **Temel** (içerik) |
| Sayfa kırılması (yalnız Bulgular ve Sonuç) | Yeni sayfa | Kurum tercihi | **Uzman**; genişletilmeli mi? |
| Biçim (18+ ayar) | Yazı tipi, punto, yön, kenar, tema… | Kurum tercihi | **İleri**; “Resmî varsayılan”a dön kolay olmalı |

### 10.2 Değerlendirme

- **Temel** olması gereken yalnız 3 şey var: bölüm aç/kapat, arşiv, serbest
  metin. Kullanıcı raporu bunlarla teslim eder.
- **İleri** 6 ayar: başlık, sıra, EK'e taşıma, numaralandırma, parça aç/kapat,
  sütun aç/kapat.
- **Uzman** 9+ ayar: parça başlığı/sırası, gösterim, sütun başlığı/genişliği,
  yoğunluk, zaman biçimi, konuşmacı hücresi, kayıt düzeyi, biçim ayrıntıları.
- Bugünkü panelde üç düzey **aynı ekranda**. Bu, “hangi ayar raporu
  değiştirir?” sorusunu zorlaştırıyor. Öneri: panelde **“Temel / İleri /
  Uzman”** anahtarı; varsayılan **Temel**. Uzman seçimi dosyaya yazılmasın
  (oturumluk olsun) veya profil olarak kaydedilsin.

### 10.3 Biçim ayarlarının riski

Biçim ayarları metni değiştirmez; ama üç çıktıyı etkiler. 18+ ayarın her biri
“resmî görünüm” beklentisini bozabilir. Öneri:

- **“Resmî varsayılan”** adlı kilitli bir profil olsun (Times New Roman, 11–12
  pt, A4, 15 mm, gri tablo).
- Kullanıcı yalnız bu profilden sapma yaptığında “varsayılana dön” görünsün.
- UDF'te tablo kenarlığı UYAP şablonundan geldiği için, biçim panelinde bu
  sınır açıkça yazılsın (bugün yazıyor; korunmalı).

---

## 11. Neden bu kadar şişti? — kök nedenler

Bu bir “hatalı bölüm ekleme” hikâyesi değil. Altı koruma refleksi, zamanla
karmaşıklığa dönüşmüş:

1. **Her mahkeme talebi yeni bölüm oldu.** “Teslim tutanağı istendi” →
   `handoverRecord`; “ambalaj açıldı” → `packagingRecord`; “delil paketi
   geldi” → `acquisition`. Her talep tek başına doğru; ama hiçbiri diğeriyle
   birleştirilmedi.
2. **Her teknik ölçüm yeni bölüm oldu.** `speakerDurations`, `levels`,
   `integrity`… Bunlar 56.11'e yaklaşan ölçümlerdir; 56.12 transkripsiyon
   raporunda ana bölüm olmak zorunda değil.
3. **“Gizle, silme” doğru bir ilke; ama eklemeyi ucuzlattı.** Yeni bölüm
   eklemek veri kaybı riski taşımıyor, çünkü kapalı tutulabiliyor. Bu yüzden
   “bu bölümü hiç eklemeyelim” tartışması yapılmadı. **Emekliye ayırma
   (retirement) süreci yok.**
4. **Varsayılanı değiştirmemek için “azami açık” seçildi.** Eski raporların
   görünümü sessizce değişmesin diye her yeni bölüm varsayılan açık geldi.
   Doğru koruma; ama yeni dosya için yanlış varsayılan.
5. **Her bölüme parça ve sütun eklendi.** Önce bölüm vardı; sonra “parçalar”,
   sonra “sütun çipleri”, sonra “kayıt düzeyi”. Her katman tek başına
   anlaşılır; toplamı 303 karar.
6. **Dokümantasyon kodu takip edemiyor.** “Varsayılan 19 bölüm” yorumu
   (gerçek 22), “freshCase tüm bölümleri açar” yorumu (gerçek: rapor özeti
   kapalı), “Yalın 5” düzeninin yasal tabanın altında olması. Karmaşıklık,
   yorumların gerçeği anlatmasını da zorlaştırıyor.

**Bu nedenle çözüm “bölüm silmek” değil:** (a) yeni dosya varsayılanını
yalınlaştırmak, (b) tekrarı varsayılan kapalı yapmak, (c) ileri/uzman
ayarları gizlemek, (d) aynı okuyucu sorusunu yanıtlayan bölümleri orta vadede
birleştirmek.

---

## 12. Öneriler — sıra ve gerekçe

### 12.1 P0 — Bugün, kod değişmeden (teslim için)

1. **“Sade rapor” düzenini uygula.**
2. **Sorular** bölümünü kapat; **Cevaplar** soru metnini taşıyor.
3. **Kayıt kökeni** bölümünü aç.
4. Fizikî materyal yoksa **Teslim/İade**, **Zarf/Ambalaj**, **Muhafaza
   günlüğü** ve **Maddi unsurlar** bölümlerini kapat.
5. **Okuma metni** ile **Bulgular** aynı metni basıyorsa birini kapat
   (mahkeme tablo okumayı tercih ediyorsa Bulgular kalsın).
6. **Gösterim anahtarı**: özel işaret kullanmadıysan kapat; kullandıysan aç.
7. **Bütünlük**: dosyada SHA-256 varsa aç; yoksa en azından envanterde
   SHA-256 sütununu açık tut.
8. **Künye + İmza** kontrolü: merci, dosya no, taraflar, görevlendirme
   tarihi/süresi, rapor tarihi, ad, unvan, sicil no, uzmanlık alanı.
9. Düzeni **profil olarak kaydet**: “56.12 teslim düzeni”. Sonraki dosyalarda
   tek tıkla gelir.
10. Çıktıyı **UDF birincil**, DOCX/PDF kontrol olarak al; üç çıktıda aynı
    metin ve kırpılma yok kontrolü yap.

### 12.2 P1 — Sonraki sürümler (ürün)

| Öneri | Kazanç | Risk / not |
|---|---|---|
| **“Asgari (yasal) 7” hazır düzeni** ekle | Kullanıcı yasal tabanı tek tıkla kurar | Yeni düzen; veri değişmez |
| **“Yalın (asgari) 5” düzenini düzelt veya kaldır** | Yanlış asgari izlenimi biter | Arayüzde gizli; şemada duruyor |
| **Sade 11 → Sorular'ı kapat, Köken'i aç** | Aynı sayı, daha doğru kapsam | Mevcut “Sade” profili değişir; sürüm notu gerekir |
| **Yeni dosya varsayılanı 22 → 9 veya 12** | Rapor ilk açılışta yalın gelir | Eski dosyalar değişmez; yeni dosya görünümü değişir; kullanıcıya duyurulmalı |
| **Gösterim anahtarını kullanılan işaretlerle sınırla** | 66 satırlık yük kalkar; “ölçüm yapıldı” izlenimi azalır | Tam sözlük isteyen için “tam sözlük” parçası kalmalı |
| **Gösterim anahtarını parçalara böl** (kodlar / metin / yazım / gözlem / terim) | Teknik terimleri ayrı kapatma | Parça sayısı artar; “İleri”de görünmeli |
| **Temel / İleri / Uzman anahtarı** | Aynı ekranda 3 düzey kalmaz | Arayüz işi; varsayılan Temel |
| **Bölüm başına tek durum göstergesi** | “Açık ama görünmüyor” biter | Dört kapı tek rozete iner |
| **8 grup → 4 grup** | Filtre gürültüsü azalır | Gruplar kâğıda basılmıyor; düşük risk |
| **“Resmî varsayılan” biçim profili** | 18+ biçim ayarından kaçış | UDF sınırı korunmalı |
| **Yanlış kod yorumlarını düzelt** (19→22, freshCase) | Bakım borcu azalır | Kod davranışı değişmez |

### 12.3 P2 — Orta vadeli mimari

| Öneri | Ne kazanılır? | Neden şimdi değil? |
|---|---|---|
| **Delil zinciri kompozit bölümü** (origin + packaging + acquisition + integrity + handover + custody + fileInventory) | 7 bölüm → 1 bölüm + 7 parça | Üç çıktı, testler ve göç birlikte değişir |
| **Sorular + Cevaplar tek bölüm** | Tekrar biter | Bölüm anahtarı/göç gerekir |
| **Yöntem + Hukuki çerçeve tek bölüm** | “Dayanak” örtüşmesi biter | Metin sahipliği netleşmeli |
| **Konuşmacılar + Süreler tek bölüm** | Ölçüm dağınıklığı azalır | Tablo sütunları birleşir |
| **Bulgular + Okuma metni tek bölüm** | Aynı metin iki kez basılmaz | Tablo/paragraf gösterimi kararı gerekir |
| **Görev türüne göre otomatik yalınlaştırma** (56.12 transkripsiyon / 56.11 ölçüm) | Yanlış bölüm kümesi gelmez | Ürün kararı; kullanıcı onayı gerekir |
| **“Bölüm bütçesi” kuralı**: yeni bölüm ancak bir bölüm birleştirilerek eklenir | Karmaşıklık artışı durur | Süreç kuralı; kod değil |

### 12.4 Ne kazanılır? (ölçülecek hedefler)

| Gösterge | Bugün | Hedef (P1 sonrası) |
|---|---:|---:|
| Yeni dosyada açık bölüm | 22 | **9–12** |
| Varsayılan açık parça | 107 | **~40** (İleri'de kalan) |
| Varsayılan açık sütun | 130 | **~90** (uzman sütunları kapalı) |
| Kullanıcıya görünen hazır düzen | 3 (+2 gizli) | **4** (Asgari, Sade, Dengeli, Tam) |
| Gösterim anahtarı | 66 satır, her raporda | **kullanılan işaretler** + isteğe bağlı tam sözlük |
| Bölüm grubu | 8 | **4** |
| Tekrar eden metin | questions/answers, findings/readingText | **tek sahip** |

> Bu hedefler “daha az özellik” değil, **daha az varsayılan karmaşıklık**
> demektir. Veri ve yetenek korunur; yalnız görünür yüzey azalır.

---

## 13. Teslim öncesi 10 dakikalık kontrol listesi

- [ ] Düzen: Sade uygulandı; Sorular kapalı; Kayıt kökeni açık.
- [ ] Künye: merci, dosya no, taraflar, görevlendirme tarihi ve süresi dolu.
- [ ] Rapor tarihi doğru; alt bilgiyle aynı.
- [ ] Görevlendirme: konu ve kapsam yazılı; kapsam dışı bir iddia yok.
- [ ] Yöntem: metin dolu; bilimsel ve teknik dayanak parçaları açık.
- [ ] Bulgular: her kayıt için deşifre tamam; “anlaşılmadı” ve “belirsiz okuma”
      işaretleri görünür; onaylanmamış bölüm onaylı gösterilmiyor.
- [ ] Cevaplar: her soru cevaplı; cevapsızsa “cevap girilmedi + gerekçe”.
- [ ] Sınırlılıklar: ölçülen maddeler + açıklama; “sınırlılık yok” demiyor.
- [ ] Sonuç: kanaat + gerekçe; hukuki nitelendirme yok.
- [ ] İmza: ad, unvan, sicil no, uzmanlık alanı; imza yöntemi.
- [ ] Fizikî materyal varsa: Maddi unsurlar + Teslim/İade + Zarf/Ambalaj +
      Muhafaza günlüğü açık.
- [ ] SHA-256 / bütünlük: dosyada varsa açık; yoksa neden yok.
- [ ] Konuşmacı kodu kullanıldıysa: Konuşmacılar + Gösterim anahtarı açık.
- [ ] Tekrar: Okuma metni kapalı mı? Kapak/içindekiler/özet kapalı mı?
- [ ] Görsel bağlam kapalı (56.12 kapsamı dışı).
- [ ] Çıktı: UDF + DOCX/PDF; üç çıktıda aynı metin; sayfa taşması/kırpılma yok.
- [ ] Düzeni “56.12 teslim” profili olarak kaydet.

---

## 14. Karar bekleyen sorular ve analizin sınırları

1. **Resmî 56.12 şablonu doğrulanmadı.** Bu belge, Yönetmelik rapor içeriği
   listesi + 32 Rehber İlkesi + 56.12 alan tanımı üzerinden konuşuyor.
   Bölge kurulunun veya mahkemenin zorunlu bir şablonu varsa o esas alınır.
2. **Madde numarası çelişkisi:** `docs/KAYNAK.md` “m.56/1”,
   `docs/OZET_ATOLYESI_DEGERLENDIRME.md` “m.55/1” yazıyor. İçerik listesi
   aynı; numara teyit edilmeli. Rapor metnine madde numarası yazılmıyor;
   bu çelişki ürün metnini etkilemiyor, ama belgeyi etkiliyor.
3. **Mahkeme açıkça özet istediyse:** Ayrı “Rapor özeti” açmak yerine
   **Gerekçeli Sonuç** içinde soru soru vermek daha güvenli. 56.12'de içerik
   özeti yorum riski taşır.
4. **Fizikî materyal var mı?** Varsa `examinedItems` yasal olarak zorunlu;
   yoksa ana raporda gereksiz.
5. **Konuşmacı kimliği/atfı isteniyor mu?** S1/S2 kodları kullanılıyorsa
   `speakers` + `notationKey` gerekir; kimlik tespiti istenmiyorsa kodlar
   yalnız “aynı kişi” anlamında kalmalı.
6. **Ölçüm isteniyor mu?** Süre/seviye ölçümleri 56.12'nin doğal kapsamı
   değil; mahkeme istemediyse teknik dosyada kalmalı.
7. **Hash / delil zinciri isteniyor mu?** İtiraz riski yüksekse
   `integrity` + `fileInventory` açık tutulmalı; düşükse envanter yeterli.
8. **Kurum türü:** Mahkeme/savcılık/icra müdürlüğü etiketleri ve “görevlendirme”
   yerine “talep” gibi sözcükler `kurum` profiline göre değişir; bu analiz
   bölüm sayısını değiştirmez, başlık metnini değiştirir.

**Cevabı değiştirecek şey:** Resmî 56.12 şablonunun “şu bölümler zorunlu”
demesi veya mahkemenin ek bölüm istemesi. O zaman A katmanı 7'nin üstüne
çıkabilir; ama “22 varsayılan” yine gereksiz kalır.

---

## 15. Kaynaklar

**Depo içi:**

- `docs/KAYNAK.md` — rapor için zorunlu şablon yokluğu, asgarî unsurlar,
  önerilen sıra, UDF zorunluluğu.
- `docs/BAKANLIK_UYUM_MATRISI.md` — 32 Rehber İlkesi uyum matrisi.
- `docs/BILIRKISILIK_CERCEVESI.md` — 56.12 / 56.11 / 18.06 sınırı.
- `docs/OZET_ATOLYESI_DEGERLENDIRME.md` — “özet” bölümünün 56.12'de
  gereksizliği ve riski.
- `docs/ARASTIRMA_RAPOR_ANLASILABILIRLIK.md` — ISO 21043-5, ISO/IEC 17025,
  ENFSI, sade dil ilkeleri.
- `docs/RAPOR_BOLUM_ANALIZI.md` — bölüm bölüm eski analiz (v2.425).
- `docs/RAPOR_EKRANI_DEGERLENDIRME.md` — dört görünürlük kapısı ve ekran
  karmaşıklığı.

**Dış kaynaklar (depoda kayıtlı; bu oturumda yeniden doğrulanmadı):**

- Bilirkişilik Temel Eğitimi Kaynak Kitabı (15.05.2025).
- Bilirkişilerin Uyacağı Rehber İlkeler ve Bilirkişi Raporlarında Bulunması
  Gereken Standartlar.
- Bilirkişilik Temel ve Alt Uzmanlık Alanları listesi (56.12 tanımı).
- 6754 sayılı Bilirkişilik Kanunu; Bilirkişilik Yönetmeliği.
- ISO 21043-5:2025 (forensic reporting); ISO/IEC 17025:2017 (7.8);
  ISO 24495-1:2023 (plain language).

---

## 16. Ölçüm günlüğü

Bu belgedeki sayılar `assets/schema.js` (v2.962) dışa aktarımlarından
üretildi. Kullanılan ölçümler:

```text
REPORT_SECTION_DEFS.length                 = 29
def:true / def:false                       = 22 / 7
REPORT_SECTION_GROUPS.length               = 8
REPORT_SECTION_PARTS toplam parça          = 133
  defaultOff=true / false                  = 26 / 107
REPORT_COLUMN_TABLES tablo                 = 21
  toplam sütun                             = 141
  varsayılan kapalı sütun                  = 11
SADE_REPORT_SECTION_KEYS.length            = 11
DENGELI_REPORT_SECTION_KEYS.length         = 15
REPORT_SABLON_ORDER.length                 = 21 (görünürlük 28)
REPORT_SECTION_DEFS.length (Tam)           = 29
REPORT_MINIMAL_KEYS (şema içi)             = 5
notasyon tabloları                         = 5
notasyon satırları                         = 3 + 32 + 5 + 12 + 14 = 66
biçim ayarı (renderReportFormat)           = 18+
```

**Doğrulama notu:** Bu oturumda kod değişmedi; ürün davranışı ve üç çıktı
metni etkilenmedi. `bash tools/test.sh` çalıştırıldı: **5984 birim + 648 şema**
ve diğer paketler geçti (`== TÜM TESTLER GEÇTİ ==`). Akış testi
`node tools/akis-akis-testi.mjs` → **587/587**. Sayılar şema dışa
aktarımlarından okundu; UI sayımı için tarayıcı açılmadı (görsel ölçüm bu
belgenin kapsamı dışında).

---

## 17. Tek paragraflık cevap

**Gereksiz ve fazla olan şey bölümlerin kendisi değil, varsayılanın azami
olması ve aynı bilginin birden çok bölümde tekrar etmesidir.** 56.12 için
kalması gereken en az yapı **7 bölümdür** (Künye, Görevlendirme, Yöntem,
Bulgular, Cevaplar, Gerekçeli Sonuç, İmza); fizikî materyal varsa **8**.
Mesleki olarak savunulabilir alt sınır **9**dur (+ Sınırlılıklar, Kayıt
kökeni). Mahkeme okuması için **12–13** yeterlidir. Geri kalan 16–17 bölüm
koşullu, opsiyonel veya tekrardır; ana raporda değil, teknik dosyada ya da
istenirse durmalıdır. Bugünkü 22 bölümlük varsayılan, yasal asgarinin üç
katıdır; kullanıcıyı “eklemek” değil “çıkarmak” için uğraştırır. Çözüm bölüm
silmek değil; **yalın varsayılan, tekrarı kapalı başlatmak, ileri/uzman
ayarları gizlemek ve aynı okuyucu sorusunu yanıtlayan bölümleri orta vadede
birleştirmektir.**
