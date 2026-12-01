# Rapor Bölümleri İyileştirme Planı — v2.426 ve sonrası

> **Durum:** v2.425 sonrası **devir belgesi**. Bu dosya yeni oturumun ilk
> talimatıdır. Amaç, uygulamanın arayüz özelliklerini çoğaltmak değil;
> **raporun çıktısını** (HTML/PDF, DOCX, UDF) mahkeme için en iyi hâle
> getirmektir.
>
> **İlk oturumda kod değiştirilmez.** Önce 27 kaydın tamamı analiz edilir,
> bulgular `docs/RAPOR_BOLUM_ANALIZI.md` dosyasına yazılır ve kullanıcıya
> sunulur. Uygulama, kullanıcı onayından sonra **bölüm bölüm** yapılır.

## 0. Değişmez kurallar (her bölümde)

1. **Üç çıktı aynı metni üretir:** HTML önizleme, DOCX ve UDF. Biri değişirse
   üçü birlikte değişir; `tools/rapor-tutarlilik-testi.mjs` korur.
2. **Uydurma yok:** ölçülmeyen değer yazılmaz; veri yoksa satır yok veya “—”.
3. **Rapor bilirkişi adına yazılır:** uygulama adı/sürümü çıktıda geçmez.
4. **Mevzuat/standart künyesi doğrulanmadan yazılmaz.**
5. **Kırpma yok:** sığmayan öğe sarar; `overflow:hidden` ile sessiz kesme olmaz.
6. **Sessiz hata yok:** veri/çıktı üretilemezse neden görünür.
7. **Tek kaynak:** başlık, sütun, metin ve satır üreticisi tek yerden gelir.
8. **Bölüm parametriktir:** başlık düzenlenebilir, sütunlar açılıp kapanabilir,
   bölüm kapatılabilir; kapalı bölüm üç çıktıya da girmez.

## 1. Sunuş sırası — 27 bölüm

| # | Anahtar | Başlık | Grup |
|---|---|---|---|
| 1 | `cover` | Kapak (isteğe bağlı, numarasız) | Kapsam |
| 2 | `contents` | İçindekiler (isteğe bağlı, numarasız) | Kapsam |
| 3 | `identity` | Künye | Kapsam |
| 4 | `assignment` | Görevlendirme, incelemenin konusu ve sınırları | Kapsam |
| 5 | `questions` | Bilirkişinin cevaplaması gereken sorular | Kapsam |
| 6 | `examinedItems` | Bilirkişiden gözlemlenmesi ve incelenmesi istenen maddi unsurlar | Kapsam |
| 7 | `method` | İnceleme yöntemi, bilimsel ve teknik dayanaklar | Kapsam |
| 8 | `origin` | Kayıt kökeni ve teslim zinciri | Delil |
| 9 | `packagingRecord` | Zarf/ambalaj açma, kapatma ve mühürleme tutanağı | Delil |
| 10 | `embeddedInfo` | Dosyaya gömülü bilgiler (cihaz beyanı) | Delil |
| 11 | `acquisition` | Delil edinme ve doğrulama | Delil |
| 12 | `integrity` | Orijinalin korunması ve bütünlük kaydı | Delil |
| 13 | `findings` | Kayıt bazında bulgular ve deşifre | Bulgular |
| 14 | `readingText` | Okuma metni | Bulgular |
| 15 | `speakers` | Konuşmacılar | Ölçüm |
| 16 | `speakerDurations` | Konuşmacı süreleri | Ölçüm |
| 17 | `levels` | Ses seviyesi ve kırpılma ölçümü | Ölçüm |
| 18 | `answers` | Görevlendirme sorularına cevaplar | Değerlendirme |
| 19 | `limits` | Anlaşılabilirlik ve teknik sınırlılıklar | Değerlendirme |
| 20 | `conclusion` | Gerekçeli sonuç | Değerlendirme |
| 21 | `tech` | Teknik özellikler ve inceleme ortamı | Ayrıntı |
| 22 | `handoverRecord` | Materyal teslim ve iade tutanağı | Kayıtlar |
| 23 | `fileInventory` | Dosya teknik envanteri | Kayıtlar |
| 24 | `custodyLog` | Zincirleme muhafaza / işlem günlüğü | Kayıtlar |
| 25 | `notationKey` | Deşifre gösterim anahtarı | Kayıtlar |
| 26 | `legalBasis` | Hukuki ve yöntemsel dayanaklar | Kayıtlar |
| 27 | `signature` | İmza ve alt bilgi (numarasız, kapanış) | Kapanış |

> Sıra `REPORT_BODY_ORDER` ile verilir; kullanıcı `report.layout.order` ile
> değiştirebilir. Numaralar **açık** bölümlere göre türetilir; boşluk kalmaz.

## 2. Her bölüm için inceleme şablonu (10 soru)

Her bölüm için şu başlıklarla ölçüm yapılır ve tabloya yazılır:

1. **Amaç:** Mahkeme bu bölümden ne öğrenmeli? Tek cümle.
2. **Veri:** Hangi alanlardan üretiliyor? Tek kaynak mı? Hangi alan eksikse ne olur?
3. **Bugünkü çıktı:** HTML/DOCX/UDF aynı mı? Başlık, giriş, tablo, not?
4. **Boş/eksik:** Veri yoksa bölüm düşüyor mu, “—” mi yazıyor, yanlış izlenim mi?
5. **Özelleştirme:** Başlık, sütun, metin, sıra, kapatma; hangisi var/eksik?
6. **Otomasyon:** Hangi kısım **yalnız kayıtlı/ölçülmüş** veriden üretilebilir?
   Hangi kısım uzman kararı olarak kalmalı?
7. **Tablo/tasarım:** Sütunlar, genişlik, sarma, sayfa kırılması, tekrar eden
   başlık, uzun hücre, okunabilirlik.
8. **Mahkeme dili:** Terim tutarlılığı, kısaltma, sayı/tarih biçimi, atıf.
9. **Test:** Hangi test bu bölümü koruyacak? (`birim`, `rapor`, `tasarim`, `surum`)
10. **Kabul:** Ne görünce “tamam” denir? Ölçülebilir kabul cümlesi.

## 3. Çalışma akışı

1. **Analiz oturumu (kod yok):** 27 kaydı yukarıdaki 10 soruyla incele;
   `docs/RAPOR_BOLUM_ANALIZI.md` üret; öncelik ve risk listesi çıkar.
2. **Kullanıcıya sunum:** Bölüm bölüm öneri; hangi sırayla uygulanacağına karar.
3. **Uygulama:** **Tek bölüm = tek sürüm** (v2.426, v2.427…). Her sürümde:
   - önce kıran test,
   - sonra düzeltme,
   - üç çıktı eşitliği,
   - sürüm zinciri (`APP_VERSION`, `index.html`, `version.json`, CHANGELOG,
     YOL_HARITASI, AGENTS),
   - `bash tools/test.sh` yeşil,
   - commit + push + canlı doğrulama.
4. **Bölüm sırası:** 1 → 27 (kapak, içindekiler ve imza numarasız). Kullanıcı isterse bir bölümü atlar veya öne alır.
5. **Kapsam dışı:** UI süslemesi, yeni özellik çoğaltma. Odak: **rapor çıktısı**.

## 4. Bölüm bazlı ön notlar (analizde doğrulanacak)

- **s1:** Künye (mahkeme, dosya no, taraflar/vekiller) v2.422’de eklendi.
  Eksik alan uyarısı ve rapor türüne göre rol adları kontrol edilecek.
- **s2:** Sorular metni değiştirilmeden aktarılır; cevaplar ayrı bölümde.
  Soru yoksa bölüm çizilmez; fallback metni merci türüne göre.
- **s3:** Maddi unsurlar özeti; teslim/iade ve envanterle çapraz referans.
  Açma/kapatma ayrı bölümde; burada tekrar edilmemeli.
- **s4:** Yöntem üç paragraf (yöntem · bilimsel dayanak · teknik dayanak).
  Otomatik taslak yalnız ölçülen veriden; uzman düzenler.
- **origin:** Teslim zinciri; kayıt cihazı/tarihi **beyan**; dosya zamanları ayrı.
  Ortam etiketi model/seri tekrarı yok.
- **packagingRecord:** Açma/kapatma/yeniden mühürleme. Veri yoksa çizilmez;
  eski mühür ve yeni mühür ikisi de korunur.
- **embeddedInfo:** Dosya etiketi **beyan**; varsayılan açık; 6 sütun.
  Etiket, kullanıcı beyanına otomatik yazılmaz.
- **acquisition:** Kaynak ortam, yöntem, write-blocker/salt-okunur, operatör,
  paket doğrulaması. “Doğrulandı” yalnız SHA-256 tutuyorsa.
- **integrity:** SHA-256, doğrulama, zincir. Varsayılan kapalı; acquisition ile
  doğrulama tekrarı analiz edilecek.
- **s5:** Bulgular/deşifre; onay özeti; sütun seçimi; okuma metni ayrı.
  Bozuk/0 bayt kayıt açık hata ile.
- **readingText:** Okunabilirlik için ayrı; tekrar değil. Varsayılan/opsiyonel
  durumu kullanıcı kararı.
- **speakers / speakerDurations:** Bilinçli ayrı; bazı bilirkişiler paylaşmak
  istemiyor. Birleştirme önerisi **yapılmayacak**; sütun/okunabilirlik bakılır.
- **levels:** Ölçüm varsa; yoksa bölüm düşer. dBFS/dB SPL ayrımı korunur.
- **answers:** Soru-cevap-dayanak; cevapsız sorunun nedeni açık.
- **limits:** Yalnız ölçülmüş sınırlılık; 0 bayt, gömülü hariç, kapsam.
- **s6:** Gerekçeli sonuç; uzman yazar; otomatik taslak yalnız bulgu sayıları.
- **tech:** Boşsa uyarı; desktop uygulaması sonrası doldurulacak.
- **handoverRecord:** Teslim/iade; açma/kapatma ayrı bölümde; imza tablosu.
- **fileInventory:** Dizin ağacı + teknik tablo; ses dışı dosyalar; takma ad.
- **custodyLog:** Delil zinciri kronolojisi + kayıt bazında işlem günlüğü.
- **notationKey:** 18 metin etiketi + gözlem işaretleri; tek kaynak.
- **legalBasis:** Doğrulanmamış mevzuat/standart künyesi yok; metin özelleştirilebilir.
- **signature:** Ad, unvan, sicil, uzmanlık alanı; e-imza üretilmez.

## 5. “En iyi sunuş” için ortak hedefler

- Her bölümde **tek cümlelik giriş** + **net tablo** + **kaynak/sınır notu**.
- Aynı bilgi iki bölümde tekrar etmez; ederse biri özet/atıf olur.
- Uzun tablolar sayfa kırılmasında başlığı yineler; satır ortadan bölünmez.
- Tarih/sayı biçimi Türkçe ve tutarlı (`12.11.2026 10:20`, `1.234,5`).
- Boş hücre “—”; bölüm tümüyle boşsa çizilmez ve nedeni rapor kontrolünde yazar.
- Bölüm kapatıldığında üç çıktıda da yok; açıldığında veri yoksa “veri yok” nedeni.

## 6. Yeni oturumun ilk talimatı (kopyala-yapıştır)

> AKİS deposunda **rapor bölümleri analizine** başla. Kod değiştirme.
> `docs/RAPOR_BOLUMLERI_PLANI.md` dosyasını oku. 27 kaydı sunuş sırasıyla,
> her bölüm için 10 soruluk şablonla incele. Bulguları
> `docs/RAPOR_BOLUM_ANALIZI.md` dosyasına yaz: amaç, veri kaynağı, bugünkü üç
> çıktı, eksik/yanlış, özelleştirme, otomasyon, tablo/tasarım, mahkeme dili,
> test ve ölçülebilir kabul. Öncelik/risk listesi ve önerilen sürüm sırasını
> ekle. Sonra bana özet sun; uygulamaya henüz başlama.

## 7. Mevcut durum (devir anı)

- Sürüm: **v2.425** (`assets/app.js` → `APP_VERSION`)
- Testler: **3039 birim + 570 şema** + rapor/sürüm/tasarım yeşil
- Canlı: <https://azmisahin-gov.github.io/akis/> → `version.json` = **2.425**
- Son commit: `3ee0882` (dosya akışı görsel zaman çizgisi)
- Rapor: **26 gövde bölümü + imza = 27**; üç çıktı aynı metni üretir.
