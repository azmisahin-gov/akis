# Bakanlık Rehber İlkeleri — AKİS Uyum Matrisi

> **Kaynak:** Adalet Bakanlığı Bilirkişilik Daire Başkanlığı,
> “Bilirkişilerin Uyacağı Rehber İlkeler ve Bilirkişi Raporlarında Bulunması
> Gereken Standartlar” (yayımlanan 32 ilke).
> **Durum (2026-12-02):** v2.530 itibarıyla değerlendirildi.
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
| 1 | Uzmanlık alanında bilgi/beceri; doğru alan seçimi | Kısmi | 56.12 alan kilidi; kapsam kartı | Sicil/alan doğrulaması kullanıcıdadır |
| 2 | Alan dışıysa en geç bir hafta içinde bildirim | Karşılanıyor | Kapsam dışı bildirimi; “bir hafta” metni | Yazı UDF/DOCX |
| 3 | Tereddütte kapsamı merciden yazılı isteme | Karşılanıyor | Kapsam netleştirme talebi | 6754 m. 3/6, Yön. m. 51 |
| 4 | Görevlendirme/kapsam/soruların usulüne uygun istenmesi | Kısmi | Kapsam netleştirme + Sorular | Ayrı “görevlendirme talebi” yazısı yok |
| 5 | Yetki çevresindeki görevleri kabul yükümlülüğü | Uygulama dışı | — | Kişisel usul |
| 6 | UYAP üzerinden dosya inceleme yetkisi isteme | Kısmi | UYAP kaynak türü | Ayrı erişim talep yazısı yok |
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
| 17 | Yalnız delilleri değerlendirerek görüş vermeme | Kısmi | Teknik inceleme + delil envanteri | Hukuki değerlendirme yok; sınır metinle |
| 18 | Biçim, üslup, dil; Türkçe karşılıklar | Karşılanıyor | Okuma katmanı, Türkçe etiketler | 12 px alt sınır |
| 19 | Uzman görüşlerini özel/teknik yönden değerlendirme | Karşılanıyor | Bakanlık yazıları → Uzman görüşü değerlendirmesi (v2.528) | İstenirse |
| 20 | İncelenen tüm belgeleri denetime elverişli yansıtma | Karşılanıyor | Envanter, dosya teknik envanteri, bulgular | SHA-256 |
| 21 | Eksik belgeleri merciden isteme | Kısmi | Kapsam yazıları | Ayrı belge talep akışı yok |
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
| Kullanılan yöntem/araç | Kısmi | SHA-256 ve yöntem yazılır; **uygulama adı/sürümü bilinçli olarak yazılmaz** |

## 3. Bilinen boşluklar ve karar

1. **Ayrı görevlendirme/kapsam/soru talep yazısı (4):** Kapsam netleştirme yazısı
   işlevi büyük ölçüde karşılıyor; ayrı şablon istenirse eklenebilir.
2. **UYAP erişim talep yazısı (6):** Uygulama UYAP kaynağını kabul ediyor;
   erişim talebi mercie yazılan ayrı bir usul yazısıdır.
3. **Eksik belge talep akışı (21):** Kapsam yazıları içinde ele alınabilir;
   ayrı şablon yok.
4. **Sicil/uzmanlık doğrulaması (1):** Uygulama kullanıcının sicilini
   doğrulamaz; bu, bölge kurulu kaydıyla kullanıcı sorumluluğundadır.
5. **Keşif, taraf görüşmesi, kurul (5, 11, 12, 25, 26, 32):** Uygulamanın
   ürettiği belgeyle karşılanmaz; bilirkişinin kişisel usulüdür.

## 4. Sonuç

- 32 ilkenin **21’i doğrudan karşılanıyor**, **5’i kısmi**, **6’sı uygulama dışı**.
- Kısmi olanların hiçbiri raporun teknik doğruluğunu bozmuyor; üçü ayrı yazı
  şablonu, biri kullanıcı sicil doğrulaması, biri delil değerlendirme sınırıdır.
- **Rapor metni hukuki değerlendirme üretmez; uygulama adı/sürümü raporda yer almaz.**
