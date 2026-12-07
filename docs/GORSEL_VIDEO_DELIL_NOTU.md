# Görsel / Video / Belge Delilleri — Düşünce Notu

> **Durum: v2.671’de uygulandı** — delil görselleri tek listede; ilgili kayıt seçimi; rapora ekleme. Belge sayfası ve EK-N cilası sonraki adımlar.
> Tarih: 2026-12-07. Uygulama kararı ve sürüm sırası
> [`GORSEL_VIDEO_DELIL_PLANI.md`](GORSEL_VIDEO_DELIL_PLANI.md) dosyasındadır.
> Bu not, planın gerekçesini ve araştırma başlangıç noktalarını tutar. Buradaki
> hiçbir cümle hukuki görüş değildir. Mevzuat/standart künyesi
> **doğrulanmadan** rapora ve ürüne yazılmaz.

## 1. Neden bu not?

Gerçek uygulamada mahkemeler USB/flash içeriğini “çözümleme” için
gönderebiliyor. Flash içinde yalnız ses değil; **video, resim, PDF, Excel**
gibi dosyalar da çıkabiliyor. Bazı 56.12 bilirkişileri deşifreyle birlikte
**zaman damgalı video karesi veya görsel** paylaşıyor. Mahkeme bunu açıkça
istemese de örnekler var.

Kullanıcının sorusu üçe ayrılıyor:

1. İnceleme sırasında videoyu/görseli/belgeyi **görebilmeli miyim?**
2. Bunu **rapora** koymalı mıyım; nereye?
3. **Gerekten** koymalı mıyım; yoksa mevcut sınır (yalnız ses) doğru mu?

Bu not, bu üç soruyu **araştırmaya açık** bırakır.

## 2. Temel ayrım: çalışma ortamı ≠ rapor

- **Çalışma ortamı:** Bilirkişinin işini yaparken kullandığı görüntüleyici,
  oynatıcı, kare alma, not alma araçları. Rapor metnini değiştirmez.
- **Rapor:** Mahkemeye sunulan hukuki belge. Buraya giren her görsel,
  “görüntü de incelendi” izlenimi doğurabilir.

Bu ayrım netleşmeden “görsel ekleyelim mi?” sorusu doğru cevaplanamaz.

## 3. İlk seçenekler (henüz karar YOK)

| # | Seçenek | Kapsam | Risk |
|---|---|---|---|
| A | Deşifre ekranına **medya görüntüleyici** (video/görsel/PDF) + “kare al” (çalışma notu) | Yalnız çalışma ortamı; rapor değişmez | Düşük |
| B | Üst yazıya **ayrı ek**: “Görsel kayıtlar (bilgi amaçlı)” | Rapor dışı ek; varsayılan kapalı; uyarılı | Orta |
| C | **Belge görüntüleyici** (PDF/Excel) | Çalışma ortamı; belge içeriği yorumlanmaz | Orta (Excel ayrı iş) |
| D | **Değişiklik yok**; mevcut “yalnız ses” sınırı korunur | — | En düşük |

## 4. Araştırılacak sorular

### 4.1 Mevzuat ve uzmanlık sınırı
- 56.12 alanının resmî tanımı nedir? 56.11 ve 18.06 ile sınırı nasıl çizilir?
- Bakanlık Bilirkişilik Daire Başkanlığı’nın yayınlarında bu konuda ne yazıyor?
- Bilirkişilik Yönetmeliği ve ilgili HMK/CMK hükümleri uzmanlık dışı işi nasıl
  düzenler (iade, ek rapor, başka uzmandan görüş)?
- Bir 56.12 raporunda **video karesi / görsel / belge görseli** bulunabilir mi?
  Hangi koşulda, hangi uyarıyla?
- Mahkeme “çözümleme” derken yalnız sesi mi kastediyor? Görevlendirme metni
  nasıl yorumlanır; açık olmayan hâlde ne yapılır?

### 4.2 Raporun anlamı ve muhatabı
- Rapor kime yazılır: hâkim, taraf, kâtip, UYAP editörü? Her biri ne okur?
- Görsel eklemek raporun “teknik inceleme” niteliğini değiştirir mi?
- “Gördüm” ile “inceledim” ayrımı raporda nasıl yazılır?
- Görselin yanında hangi bilgi zorunlu olmalı: kaynak dosya, zaman kodu,
  kare alma yöntemi, SHA-256, uyarı?

### 4.3 Delil, veri ve KVKK
- Orijinal dosya, hash, zincirleme muhafaza ve kare alma yöntemi nasıl belgelenir?
- Yüz, belge, ekran görüntüsü gibi kişisel veriler için KVKK yükümlülükleri
  nelerdir? Saklama, paylaşım, rapora ekleme.
- Görselin UYAP UDF’e eklenmesi: `<image imageData>` desteği, boyut sınırı,
  editör uyumu, yazdırma kalitesi.
- DOCX/HTML’de görsel: dosya boyutu, üç çıktı eşitliği, erişilebilirlik.

### 4.4 Bakanlık 32 ilkesi
- Hangi ilkeler doğrudan ilgili? (kapsam, delil bütünlüğü, uzmanlık sınırı,
  raporun anlaşılırlığı, tarafsızlık)
- Uyum matrisindeki “kısmi” ve “uygulama dışı” maddeler bu konuyla kesişiyor mu?

### 4.5 Uluslararası standartlar (doğrulanacak)
- Adli ses/görüntü inceleme rehberleri, kare alma ve belgeleme yaklaşımı.
- **Doğrulanmadan rapora ve ürüne yazılmaz.**

## 5. Şimdilik yapılmayacaklar

- Yüz tanıma, kişi eşleştirme, olay/sahne analizi.
- Ana rapora otomatik görsel ekleme.
- Excel/PDF içeriğini “incelenmiş” gibi sunma.
- Doğrulanmamış mevzuat veya standart künyesi yazma.
- 56.12 dışına çıkan bir işi 56.12 raporu gibi gösterme.

## 6. Karar ölçütleri (araştırma sonunda)

1. Görevlendirme kapsamı yalnız ses mi, video/görsel de var mı?
2. Görsel “kaynağı göstermek” için mi, “görüntüyü değerlendirmek” için mi?
3. Ayrı ek iş akışına uyuyor mu?
4. Kişisel veri riski var mı; KVKK açısından ne gerekiyor?
5. Üç çıktı (HTML/DOCX/UDF) aynı içeriği koruyabiliyor mu?
6. Bakanlık/mevzuat bu tür bir eke izin veriyor mu; hangi uyarı şart?

## 7. Önerilen çalışma sırası (ileride)

1. **Kaynak araştırması:** Bakanlık, mevzuat, UYAP, meslek kuruluşları,
   güvenilir uluslararası rehberler. Kaynaklar not edilir; künye doğrulanır.
2. **Kısa karar notu:** “yapılabilir / yapılamaz / şu koşulla yapılabilir”.
3. **Ürün planı:** hangi katman (A/B/C/D), hangi ekran, hangi veri modeli.
4. **Kullanıcı onayı.**
5. **Uygulama:** tek konu, tek sürüm, testler ve canlı doğrulama.

## 8. Açık sorular (kullanıcıya)

- Görevlendirmede video/görsel açıkça geçiyor mu, yoksa yalnız “çözümleme” mi?
- Görsel, kaynağı göstermek için mi isteniyor; yoksa görüntü de değerlendirilecek mi?
- Ayrı ek belge sizin iş akışınıza uyar mı?
- Flash içinde çıkan PDF/Excel için “görüntüleme” yeterli mi, yoksa belge incelemesi
  de mi gerekiyor?

## 9. İlgili mevcut davranış (kod)

- Video dosyası yüklenince **yalnız ses kanalı** çözülür; görüntü incelenmez.
- Envanterde “Video — yalnız ses kanalı” yazar.
- Rapor, görüntü/resim incelemesinin 56.11/18.06 alanına girdiğini söyler.
- Görevlendirmede görüntü/resim geçerse kapsam uyarısı çıkar.
- Bu davranış **korunur**; bu not yalnız gelecekteki araştırma içindir.
