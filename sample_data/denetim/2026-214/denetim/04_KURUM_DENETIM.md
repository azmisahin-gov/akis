# KURUM DENETİM REHBERİ

**Denetçi rolü:** Mahkeme dışı kurum/kuruluş temsilcisi veya iç denetçi  
**Hedef:** Aynı çekirdek verinin `kurum` profilinde doğru etiketlerle, T.C.
olmadan ve mahkeme diliyle karışmadan üretildiğini doğrulamak.

**Varyant:** `varyantlar/kurum/dava.akis`  
**Üst yazı:** `varyantlar/kurum/` içindeki paketle üretilir; ana örnekteki
`ust_yazi.*` mahkeme içindir.

| # | Kontrol | Beklenen | Sonuç |
|---|---|---|---|
| K1 | Belge adı | **TEKNİK İNCELEME RAPORU** (BİLİRKİŞİ RAPORU değil) | |
| K2 | Merci etiketi | **KURUM / KURULUŞ** | |
| K3 | Dosya etiketi | **REFERANS NO** (DOSYA NO değil) | |
| K4 | Konu etiketi | **İNCELEME KONUSU** | |
| K5 | Taraflar | **TALEP EDEN** / **İLGİLİ** (DAVACI/DAVALI değil) | |
| K6 | Görevlendirme | **TALEP, İNCELEMENİN KONUSU VE SINIRLARI** | |
| K7 | Görevlendirme cümlesi | “Talep: … tarihli yazı ile yapılmıştır.” | |
| K8 | T.C. | Rapor ve üst yazıda **T.C. yok** | |
| K9 | Üst yazı muhatabı | **ÖRNEK KURUMA** | |
| K10 | Aynı veri | Aynı 3 kayıt, 19 segment, 5 soru, 2 disk, 4 fizikî materyal | |
| K11 | Üç çıktı | HTML/DOCX/UDF aynı metni verir | |
| K12 | Karışma | Mahkeme dosyasına özgü “DAVACI/DAVALI/DOSYA NO” ifadesi yok | |

## Neden ayrı varyant?

`kurum` profili aynı rapor motorunu kullanır; yalnız etiketler ve belge adı
değişir. Bu varyant, etiketlerin veriye karışmadığını ve mahkeme dosyasıyla
karışmadığını sınamak içindir.

## Nasıl açılır?

1. <https://azmisahin-gov.github.io/akis/> → **Paketten yükle** →
   `varyantlar/kurum/dava.akis`.
2. Rapor ekranında belge adı ve künye etiketlerini kontrol edin.
3. Üst yazı sekmesinde muhatabı ve T.C. yokluğunu kontrol edin.

## Not

Kurum adı, referans numarası ve kişiler kurgusaldır. Gerçek bir kuruma
gönderilecek rapor için gerçek kurum bilgisi ve bilirkişinin imzası gerekir.
