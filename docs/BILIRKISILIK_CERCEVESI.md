# Bilirkişilik çerçevesi ve 56.12 uzmanlık alanı

Bu belge, AKİS'in hangi hukuki ve mesleki çerçeve içinde çalıştığını ve raporun
hangi sınırları korumak zorunda olduğunu kaydeder. Amaç, uygulamanın ürettiği
belgenin bilirkişilik mevzuatına uygun bir **teknik** belge olmasını sağlamak;
hukuki değerlendirme üretmemek.

> **Doğrulama notu (v2.492).** 56.12 alan kodu ve adı, Adalet Bakanlığı
> Bilirkişilik Daire Başkanlığı’nın resmî listesinden doğrulandı:
> “**56.12 SES KAYITLARININ METİN HALİNE DÖNÜŞTÜRÜLMESİ (YARGI
> MERCİLERİNCE SES VE GÖRÜNTÜ BİLİŞİM SİSTEMİNİN KULLANILMASI HARİÇ)**”.
> Aynı listede **56.11 Adli Ses ve Görüntü İnceleme ve Çözümlemeleri** ve
> **18.06 Görüntü, Ses, Sinyal, Grafik İşleme ve Analizi** ayrı alanlardır.
> Kod numaraları sürümden sürüme değişebilir (60.14 / 58.14 / 56.12); kesin
> kayıt, bölge kurulunun güncel sicilidir.
> Kaynak: <https://bilirkisilik.adalet.gov.tr/Resimler/SayfaDokuman/20251229165728294Bilirki%C5%9Filik%20Temel%20ve%20Alt%20Uzmanl%C4%B1k%20Alanlar%C4%B1%20ile%20Bilirki%C5%9Filerde%20Aranan%20Nitelikler.pdf>

> **Uyum matrisi:** 32 ilkenin AKİS’te karşılanma durumu
> [`BAKANLIK_UYUM_MATRISI.md`](BAKANLIK_UYUM_MATRISI.md) dosyasındadır.

## Dayanak mevzuat (adlar)

| Mevzuat | İlgili olduğu konu |
|---|---|
| 6100 sayılı Hukuk Muhakemeleri Kanunu | Bilirkişiliğe ilişkin usul hükümleri (bilirkişinin görevlendirilmesi, raporun kapsamı, süre) |
| 5271 sayılı Ceza Muhakemesi Kanunu | Ceza muhakemesinde bilirkişilik |
| 6754 sayılı Bilirkişilik Kanunu | Bilirkişilik mesleğinin çerçevesi, sicil, uzmanlık alanları, etik ilkeler |
| Bilirkişilik Yönetmeliği | Uzmanlık alanları listesi, başvuru ve sicil işlemleri, rapor düzeni |
| Bilirkişilik Asgari Ücret Tarifesi | Ücretlendirme (rapor içeriğini etkilemez) |

## Doğrulanmış usul atıfları

| Atıf | Ne için | Nerede kullanılır |
|---|---|---|
| 6754 m. 3/6 | Sorun ve inceleme konusunun kapsamı/sınırları açıkça belirtilmeden görevlendirme yapılamaz | Kapsam netleştirme yazısı |
| Yönetmelik m. 51 | İnceleme konusu ve cevaplanması gereken sorular yazılı bildirilir | Kapsam netleştirme yazısı |
| Yönetmelik m. 11/2 ve 53/1 | Alan dışı görevi en geç bir hafta içinde mercie bildirme | Kapsam dışı bildirim yazısı + Kapsam kartı |
| Yönetmelik m. 48/62 | Uyarma veya bir yıla kadar geçici listeden çıkarma | Kapsam kartı bilgi notu (rapora girmez) |

**Rapor metni mevzuat maddesi yazmaz.** Raporun hukuki dayanak bölümü kanun
adlarını genel çerçeve olarak anar; madde numarası yazmaz. Kapsam yazıları
yalnız yukarıdaki doğrulanmış usul maddelerine atıf yapar.

## Uzmanlık alanı

Varsayılan alan kodu `REPORT_TEXT.defaultField` ve `freshCase().expertField`
üzerinden gelir: **56.12 — Ses kayıtlarının metin hâline dönüştürülmesi**.

Kurallar:

- Alan kodu **tek kaynaktan** okunur. Kapak üst satırı ve Word üst bilgisi
  sabit sayı yazmaz; `expertFieldShort(c)` dosyada girilen değeri gösterir.
- Kod yanlışsa rapor yanlıştır. Bilirkişi, kendi sicilindeki alan kodu ile
  uygulamadaki varsayılan kodu **karşılaştırmakla** yükümlüdür. Uygulama bunu
  kendiliğinden doğrulayamaz.
- Alan adı resmî listedeki yazımla birebir olmalıdır; kısaltma veya serbest
  çeviri kullanılmaz.

## 56.12 / 56.11 / 18.06 sınırı

- **56.12** ses kayıtlarının **metne dönüştürülmesi** alanıdır; görüntü/resim
  içerik incelemesi bu alana girmez.
- **Video** dosyalarından yalnız **ses kanalı** çözümlenir; görüntü akışı
  incelenmez. Raporda “video incelendi” denmez.
- **Resim** dosyaları yalnız envanterde (ad, uzantı, boyut, SHA-256) listelenir;
  kişi/nesne/montaj/görüntü iyileştirme incelenmez.
- **56.11** Adli Ses ve Görüntü İnceleme ve Çözümlemeleri; **18.06** Görüntü,
  Ses, Sinyal, Grafik İşleme ve Analizi. Görüntü/resim incelemesi işin
  niteliğine göre bu alanlara girer.
- **SEGBİS:** Alan adındaki “yargı mercilerince ses ve görüntü bilişim
  sisteminin kullanılması hariç” ibaresi SEGBİS kullanımına ilişkin işleri
  dışarıda bırakır; somut görevlendirme merciden netleştirilir.
- **Envanter ≠ adli inceleme:** dosya adı/boyut/SHA-256 kaydı içerik incelemesi
  değildir. SHA-256 bütünlük izidir; tek başına özgünlük kanıtı değildir.

## Raporun sınırları (uygulama tarafından korunur)

1. **Rapor bilirkişi adına yazılır.** Uygulamanın adı, sürümü veya varlığı
   belgeye girmez. Bu ilke otomatik testle denetlenir.
2. **Yapılmayan işlem yazılmaz.** Ölçülmemiş büyüklük tabloya girmez;
   kontrol edilmemiş deşifre "onaylandı" sayılmaz.
3. **Hukuki değerlendirme üretilmez.** Uygulama kanaat yazmaz; sonuç bölümü
   bilirkişinin kendi metnidir.
4. **Kimlik ve montaj tespiti iddia edilmez.** Konuşmacı kimliği, sesin
   gerçekliği, montaj varlığı otomatik olarak tespit edilmez; ölçülen
   büyüklükler (perde, kanal korelasyonu, bant genişliği, kırpılma) yalnızca
   ölçüm olarak sunulur ve yorumu bilirkişiye bırakır.
5. **E-imza üretilmez, UYAP'a gönderim yapılmaz.** Belge indirilir; imza ve
   gönderim bilirkişinin kendi yetkili ortamında yapılır.
6. **Orijinal dosya değiştirilmez.** SHA-256 özeti hesaplanır ve doğrulanabilir;
   ölçümler dosyanın çalışma kopyası üzerinde yürütülür.
7. **56.12 sınırı korunur.** Görüntü/resim içerik incelemesi yapılmış gibi
   yazılmaz; video yalnız ses kanalıyla, resim yalnız envanterle temsil edilir.

## Bilirkişinin doğrulaması gerekenler (uygulama yapamaz)

- Uzmanlık alanı kodunun ve adının resmî listeye uygunluğu; kendi sicilindeki
  güncel kayıt (kod sürümleri: 60.14 / 58.14 / 56.12).
- Görevlendirme kapsamının ve süresinin ara karara uygunluğu.
- Görev uzmanlık alanına girmiyorsa **en geç bir hafta içinde** mercie yazılı
  bildirim (Yönetmelik m. 11/2 ve 53/1).
- SEGBİS kullanımına ilişkin işlerin kapsamı.
- Rapor tarihi, sicil numarası ve imza.
- Delil zinciri beyanının (kimden, ne zaman, hangi ortamdan teslim alındığı)
  doğruluğu — bu bilgiler uzman beyanına dayanır, uygulama tespit etmez.
- Ölçüm sonuçlarının yorumu ve teknik sınırlılıkların yazımı.

## Kaynak

- Resmî uzmanlık listesi (Adalet Bakanlığı Bilirkişilik Daire Başkanlığı):
  <https://bilirkisilik.adalet.gov.tr/Resimler/SayfaDokuman/20251229165728294Bilirki%C5%9Filik%20Temel%20ve%20Alt%20Uzmanl%C4%B1k%20Alanlar%C4%B1%20ile%20Bilirki%C5%9Filerde%20Aranan%20Nitelikler.pdf>
- Bilirkişilerin Uyacağı Rehber İlkeler:
  <https://rayp.adalet.gov.tr/resimler/494/dosya/bilirkisilerin-uyacagi-rehber-ilkeler-ve-bilirkisi-raporlarinda-bulunmasi-gereken-standartlar24-04-20265-22-pm.pdf>
- İstanbul Bilirkişilik Bölge Kurulu 2020/17 (alan dışı rapor):
  <https://bilirkisilik.adalet.gov.tr/Resimler/SayfaDokuman/10220210451172020-17.pdf>
- T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi: <https://www.mevzuat.gov.tr/>
- Adalet Bakanlığı Bilirkişilik Daire Başkanlığı: <https://bilirkisilik.adalet.gov.tr/>
