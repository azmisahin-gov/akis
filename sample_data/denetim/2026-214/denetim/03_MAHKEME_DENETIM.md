# MAHKEME DENETİM REHBERİ

**Denetçi rolü:** Mahkeme kalemi / hâkim / zabıt kâtibi bakışı  
**Hedef:** Raporun kâğıt üzerinde okunabilir, eksiksiz, çelişkisiz ve imzalı
olduğunu; üç çıktının aynı belgeyi verdiğini değerlendirmek.

> Sonuç sütununa **Geçti / Kaldı / Gerekçe** yazın. “Kaldı” için sayfa/paragraf
> belirtin.

| # | Kontrol | Beklenen | Sonuç |
|---|---|---|---|
| M1 | Kapak | Mahkeme, dosya no, rapor no, konu, ilgi, inceleme/rapor tarihi, bilirkişi | |
| M2 | İçindekiler | Numaralı bölümler gövde sırasıyla; kapak/içindekiler/imza listede yok | |
| M3 | Künye | Mahkeme, dosya no, rapor no, dava konusu, taraf/vekil, inceleme tarihi | |
| M4 | Numaralar | 1’den 25’e kesintisiz; kapak/içindekiler/imza numarasız | |
| M5 | Başlıklar | Başlık ile içerik uyumlu; “KÜNYE” ile “GÖREVLENDİRME” ayrı | |
| M6 | Boş bölüm | Boş/“veri yok” bölüm yok; her bölüm gerçek veri taşıyor | |
| M7 | Çelişki | Tarih, taraf, tutar, mühür ve dosya no çelişmiyor | |
| M8 | Tutar | Yalnız kayıtta geçen “üç bin lira” beyanı var; toplam/hesap uydurulmamış | |
| M9 | Tarih | Görev 20.10.2026 → inceleme 10.11.2026 → rapor 26.11.2026 | |
| M10 | “Cuma” | Takvim tarihine çevrilmemiş; “cuma günü” beyan olarak yazılı | |
| M11 | Tablolar | Uzun hücreler sarıyor; sütunlar okunaklı; sessiz kırpma yok | |
| M12 | Hash | SHA-256 tam ve tek satırda; eksik/kesik hash yok | |
| M13 | Sayfa | Bölümler arası sayfa kırılması makul; boş sayfa yok | |
| M14 | İmza | Ad, unvan, sicil, uzmanlık, tarafsızlık beyanı, rapor tarihi | |
| M15 | Üst yazı | Muhatap, konu, ilgi, gövde, imza; T.C. yalnız üst yazıda | |
| M16 | Ekler | EK-1 rapor; EK-2 dizi pusulası özeti; ayrı tutanaklar | |
| M17 | Üç çıktı | HTML/DOCX/UDF aynı metni veriyor; UDF UYAP'a uygun | |
| M18 | Dil | Resmî, sade, birinci tekil şahıs; gereksiz teknik jargon yok | |
| M19 | Kişisel veri | Gereksiz TCKN/adres/telefon yok | |
| M20 | Bütünlük | Dosya adları ve ek numaraları tutarlı; aynı içerik iki yerde değil | |
| M21 | İade | 4/4 materyal iade edildi; dış zarf M-4; dizi pusulası iade | |
| M22 | Zaman/kapsam | “ZAMAN VE KAPSAM NOTU” zaman kodlarını ve çakışmayı gösterir | |

## Mahkeme denetiminde özellikle bakılacak üç nokta

1. **Kapak–künye–gövde aynı dosyayı mı anlatıyor?** Mahkeme adı, dosya no,
   taraflar ve tarihler üç yerde de aynı olmalı.
2. **Numara ile içerik uyuyor mu?** İçindekilerdeki 25 satır, gövdedeki 25
   numaralı başlıkla birebir eşleşmeli.
3. **İmza ve tarih var mı?** Rapor tarihi, inceleme tarihinden sonra olmalı;
   imza bloğu bilirkişi bilgilerini taşımalı.

## Nasıl okunur?

- `beklenen_ciktilar/rapor.html` → ekranda/PDF’te okuma.
- `beklenen_ciktilar/rapor.docx` → Word’de sayfa düzeni.
- `beklenen_ciktilar/rapor.udf` → UYAP ortamı.
- `beklenen_ciktilar/ust_yazi.*` → üst yazı.
- `beklenen_ciktilar/tutanak_*.{udf,docx}` → ayrı tutanaklar.
