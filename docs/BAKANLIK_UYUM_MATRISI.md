# Bakanlık Rehber İlkeleri — AKİS Uyum Matrisi

> **Kaynak:** Adalet Bakanlığı Bilirkişilik Daire Başkanlığı,
> “Bilirkişilerin Uyacağı Rehber İlkeler ve Bilirkişi Raporlarında Bulunması
> Gereken Standartlar” (yayımlanan 32 ilke).
> **Durum (2026-12-03):** v2.546 itibarıyla değerlendirildi.
>
> **Durum kodları:**
> - **Karşılanıyor:** Uygulama ilkeyi doğrudan destekliyor; kanıt yeri yazılı.
> - **Kısmi:** Uygulama destekliyor; ayrı akış/yazı veya kullanıcı doğrulaması eksik.
> - **Uygulama dışı:** İlke bilirkişinin kişisel usul davranışıdır; uygulamanın
>   ürettiği belgeyle karşılanmaz (ör. keşif, taraf görüşmesi). Bu bir yazılım
>   eksikliği değildir.

## 1. Uyum matrisi

| # | İlke (kısa) | Durum | Kanıt / yer | Not |
|---|---|---|---|---|
| 1 | Uzmanlık alanında bilgi/beceri; doğru alan seçimi | Kısmi | 56.12 alan kilidi; kapsam kartı; sicil no ve alan hazırlık denetimi | Sicil no boşsa rapor hazırlığı **engellenir**; dış kayıt doğrulaması kullanıcıdadır |
| 2 | Alan dışıysa en geç bir hafta içinde bildirim | Karşılanıyor | Kapsam dışı bildirimi; “bir hafta” metni | Yazı UDF/DOCX |
| 3 | Tereddütte kapsamı merciden yazılı isteme | Karşılanıyor | Kapsam netleştirme talebi | 6754 m. 3/6, Yön. m. 51 |
| 4 | Görevlendirme/kapsam/soruların usulüne uygun istenmesi | Karşılanıyor | Bakanlık yazıları → Görevlendirme/kapsam/soru talebi (v2.533) | 6754 m. 3/6, Yön. m. 51 |
| 5 | Yetki çevresindeki görevleri kabul yükümlülüğü | Uygulama dışı | — | Kişisel usul |
| 6 | UYAP üzerinden dosya inceleme yetkisi isteme | Karşılanıyor | Bakanlık yazıları → UYAP erişim talebi (v2.533) | Fizikî teslim sayılmaz |
| 7 | Tüm sorulara cevap verecek şekilde rapor | Karşılanıyor | Sorular + cevapsız uyarısı + cevap gerekçesi | Hazırlık denetimi |
| 8 | Başka uzman gerekiyorsa mercie başvuru | Karşılanıyor | Kapsam dışı bildirim ve uzman talebi | Alan yönlendirmesi |
| 9 | Alan dışı konuda belirleme/görüş açıklamama | Karşılanıyor | Kapsam uyarıları; rapor dili | Görüntü/resim dışı |
| 10 | Görev sınırı; iddia/savunmayı yorumlamama | Karşılanıyor | Rapor kapsamı ve sonuç dili | Hukuki değerlendirme yok |
| 11 | Taraflara mercie onayla başvurma | Uygulama dışı | — | Kişisel usul |
| 12 | Taraf/vekil/üçüncü kişiyle dosya hakkında iletişim kurmama | Uygulama dışı | — | Kişisel usul |
| 13 | Somut ve özel nedenleri bilimsel verilere uygun gösterme | Karşılanıyor | Yöntem, bulgular, gerekçeli sonuç | Üç çıktı eşitliği |
| 14 | Ölçümü bizzat yapma; taraf ölçümünü esas almama | Karşılanıyor | Ölçüm panelleri; otomatik ölçüm | Uzman doğrular |
| 15 | Takdiri değerlendirme yapmama | Karşılanıyor | Rapor dili ve uyarılar | Hâkime bırakılır |
| 16 | Hukuki nitelendirme yapmama | Karşılanıyor | Kapsam ve sonuç metinleri | Açık sınır |
| 17 | Yalnız delilleri değerlendirerek görüş vermeme | Karşılanıyor | Teknik inceleme; hukuki değerlendirme dili uyarısı; rapor sınır metni | Uyarı yöntem/sınırlılık/sonuç metninde; nihai sınır uzmanda |
| 18 | Biçim, üslup, dil; Türkçe karşılıklar | Karşılanıyor | Okuma katmanı, Türkçe etiketler | 12 px alt sınır |
| 19 | Uzman görüşlerini özel/teknik yönden değerlendirme | Karşılanıyor | Bakanlık yazıları → Uzman görüşü değerlendirmesi (v2.528) | İstenirse |
| 20 | İncelenen tüm belgeleri denetime elverişli yansıtma | Karşılanıyor | Envanter, dosya teknik envanteri, bulgular | SHA-256 |
| 21 | Eksik belgeleri merciden isteme | Karşılanıyor | Bakanlık yazıları → Eksik belge talebi (v2.533) | Belge listesi + gerekçe |
| 22 | Kısa, öz ve açık rapor | Karşılanıyor | 27 bölüm, tekrar denetimi | — |
| 23 | Paragraf ve ayrı başlıklara bölme | Karşılanıyor | Bölüm iskeleti | Numara türetilir |
| 24 | Soruları sorulma sırasına göre eksiksiz cevaplama | Karşılanıyor | Sorular bölümü | Cevapsız uyarısı |
| 25 | Keşif öncesi hazırlık ve zaman planı | Uygulama dışı | — | Kişisel usul |
| 26 | Keşif yeri/lojistiği ve araç-gereç | Uygulama dışı | — | Kişisel usul |
| 27 | Süresinde teslim; gecikme varsa ek süre talebi | Karşılanıyor | Son teslim/gecikme uyarısı + Süre uzatım talebi (v2.528) | Süre bitiminden önce |
| 28 | Gecikme sebebini bildirme | Karşılanıyor | Gecikme uyarısı + süre uzatım gerekçesi | — |
| 29 | Önceki raporlarla çelişkiyi gerekçelendirme | Karşılanıyor | Bakanlık yazıları → Önceki rapor çelişkisi (v2.528) | Katıldığı/ayrıldığı noktalar |
| 30 | Ek raporu gerekçeye uygun düzenleme | Karşılanıyor | Bakanlık yazıları → Ek rapor (v2.528) | Önceki rapora atıf |
| 31 | Sonuçların gerekçesini açıklama | Karşılanıyor | Gerekçeli sonuç bölümü | “Neden/niçin” sorusu bırakmaz |
| 32 | Kurul hâlinde muhalefet/ayrı rapor | Uygulama dışı | — | Tek bilirkişi akışı |

## 2. Rapor standardı kontrolü

| Standart unsur | AKİS’te | Not |
|---|---|---|
| Bilirkişi kimliği, unvan, sicil | Var | İmza bloğu |
| Görevlendiren merci, dosya no | Var | Künye |
| İnceleme konusu ve kapsam | Var | Görevlendirme + kapsam |
| Cevaplanacak sorular | Var | Sorular bölümü |
| Yöntem ve bilimsel/teknik dayanak | Var | Yöntem bölümü |
| Ölçümler ve bulgular | Var | Ölçüm/bulgular |
| Gerekçeli sonuç | Var | Sonuç |
| Tarih, imza, ekler | Var | İmza + üst yazı ekleri |
| Kullanılan yöntem/araç | Kısmi | SHA-256 ve yöntem yazılır; dış araç beyanı için yöntem düzenleyicisinde ipucu var; **uygulama adı/sürümü bilinçli olarak yazılmaz** |

## 3. Bilinen boşluklar ve karar

1. **Sicil/uzmanlık doğrulaması (1):** Uygulama dış kaydı sorgulamaz; bu,
   bölge kurulu kaydıyla kullanıcı sorumluluğundadır. v2.545’te sicil no
   boşsa rapor hazırlığı **engellenir**, uzmanlık alanı boşsa **uzman
   kontrolü** istenir. Sicil alanının ipucu “bölge kurulu kaydından doğrulayın”
   der.
2. **Delil değerlendirme sınırı (17):** Uygulama teknik inceleme yapar;
   delillerin hukuki değerlendirmesi hâkime aittir. v2.545’te yöntem,
   sınırlılık ve sonuç metinleri hukuki değerlendirme dili için taranır;
   uyarı kapsam kartında ve rapor hazırlığında görünür. Nihai sınır uzmandadır.
3. **Keşif, taraf görüşmesi, kurul (5, 11, 12, 25, 26, 32):** Uygulamanın
   ürettiği belgeyle karşılanmaz; bilirkişinin kişisel usulüdür. v2.546’da
   Rapor → Kontrol panelinde **7 maddelik hatırlatma listesi** vardır; liste
   rapora girmez, bilirkişi işaretler.
4. **v2.533 ile kapananlar:** ayrı görevlendirme/kapsam/soru talebi (4),
   UYAP erişim talebi (6), eksik belge talebi (21).

## 3b. v2.545 — Uyum sertleştirmesi

- **Sicil/uzmanlık:** `registryNo` boşsa **engelleyen**; `expertField` boşsa
  **uzman kontrolü**. Sicil alanı “bölge kurulu kaydından doğrulayın” der.
- **Hukuki değerlendirme dili:** `legalEvaluationHits` yöntem, sınırlılık ve
  sonuç metinlerinde 12 ifadeyi tarar (suç, sorumlu, kusur, ihmal, kabahat,
  hukuka aykırı, cezalandırma, tazminat, fail, mağdur, sanık, isnat). Kapsam
  kartında ve rapor hazırlığında **uzman uyarısı**; raporu engellemez.
- **Kullanılan araç:** Yöntem düzenleyicisinde “dış araçları (ad + sürüm)
  yazın; uygulama adı/sürümü rapora yazılmaz” ipucu.
- **Test:** birim **3578**; akış **75/75**; `ui-denetim --kati` 96 hücre 0.

## 3c. v2.546 — Kişisel usul kontrolü

Rapor → Kontrol panelinde **“Bakanlık usul kontrolü”** listesi vardır. Yedi madde
bilirkişi tarafından işaretlenir; uygulama bu adımları **yapmaz**, yalnız
hatırlatır. Liste **rapora girmez**; dosya/paketle taşınır.

| # | Madde | İlke |
|---|---|---|
| 1 | Sicil ve uzmanlık alanı bölge kurulu kaydından doğrulandı | 1 |
| 2 | Görev yetki çevresindeki işlerle sınırlandı; yetki dışı talep mercie bildirildi | 5 |
| 3 | Taraf/vekil talepleri mercie iletildi; doğrudan işlem yapılmadı | 11 |
| 4 | Taraf, vekil veya üçüncü kişiyle dosya hakkında iletişim kurulmadı | 12 |
| 5 | Keşif/inceleme öncesi hazırlık ve zaman planı yapıldı | 25 |
| 6 | Keşif yeri, lojistik ve araç-gereç hazırlığı kontrol edildi | 26 |
| 7 | Kurul hâlinde çalışıldıysa muhalefet/ayrı rapor gereği değerlendirildi | 32 |

**Sonuç:** Bu liste kişisel usul kanıtıdır, yazılım uyumu değildir. 32 ilke
sayımı değişmez: **25 karşılanıyor, 1 kısmi (sicil dış doğrulaması), 6 uygulama
dışı**. #1’in kapanması için bölge kurulu kaydının kullanıcı tarafından
doğrulanması gerekir.

## 4. Sonuç

- 32 ilkenin **25’i doğrudan karşılanıyor**, **1’i kısmi**, **6’sı uygulama dışı**.
- Kalan kısmi madde **sicil/uzmanlık doğrulamasıdır**; dış kayıt doğrulaması
  kullanıcıdadır. Uygulama sicil no ve alan verisini zorunlu kılar, dış kaydı
  sorgulamaz.
- Delil değerlendirme sınırı (17) artık **karşılanıyor**: teknik metinlerde
  hukuki değerlendirme dili uyarısı vardır; nihai sınır uzmandadır.
- **Rapor metni hukuki değerlendirme üretmez; uygulama adı/sürümü raporda yer almaz.**
- **v2.546:** Kişisel usul kontrolü 7 madde olarak Rapor → Kontrol panelinde;
  rapora girmez, dosya/paketle taşınır.
