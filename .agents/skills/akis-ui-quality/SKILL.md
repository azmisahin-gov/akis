---
name: akis-ui-quality
description: AKİS arayüzü, responsive düzen, kullanılabilirlik, erişilebilirlik, mobil davranış ve UI regresyonu üzerinde çalışırken kullanılır.
triggers:
  - UI
  - arayüz
  - kullanılabilirlik
  - responsive
  - mobil
  - CSS
  - erişilebilirlik
  - ekran düzeni
---

# AKİS UI kalite becerisi

## İşe başlamadan önce

- `AGENTS.md` ve `docs/AGENT_2_DEVIR.md` dosyalarını oku.
- `docs/SAYFA_DUZENI_PLANI.md`, `docs/UI_DENETIMI.md`, `docs/REGRESYON_KAPISI.md` ve gerektiğinde `docs/KULLANICI_AKISI_DENETIMI.md` dosyalarını incele.
- İlgili görünüm kaydını, komut kaydını, durum modelini ve CSS yükleme sırasını belirle.
- Mevcut davranışı görmeden genel CSS temizliği veya geniş kapsamlı yeniden düzenleme yapma.

## Temel UI kuralları

- Sığmayan içerik kırpılmaz; öğeler sarar veya kontrollü biçimde kaydırılır. `overflow:hidden` ile bilgi kesilmez.
- Sessiz hata yoktur. Kaydetme, içe aktarma, dışa aktarma veya silme başarısızsa kullanıcı nedeni ve sonraki eylemi görür.
- Klavye, düğme/menü ve dokunma yolları korunur; sürükle-bırak tek erişim yolu olamaz.
- Odak görünürlüğü, erişilebilir isimler, doğru semantik ve dokunma hedefleri denetlenir.
- Yeni sekme/panel sabit yükseklikle içerik saklamaz. Taşma gerçek içerik yüksekliğiyle ölçülür.
- `scrollIntoView` genel çözüm değildir; `AGENTS.md` içinde kayıtlı iki mevcut istisna dışında yeni kullanım eklenmez.
- Yazı yazma/klavye yolunda pahalı yeniden hesaplama yapılmaz; performans araçlarıyla ölçülür.
- Ölü CSS yalnız `tools/css-borcu.mjs` ve kayıtlı ekran karşılaştırmalarıyla kanıtlandıktan sonra silinir.

## Doğrulama

Değişiklik kapsamına göre şu kontrolleri çalıştır:

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --statik
node tools/ui-denetim.mjs --kati
```

UI denetimindeki kayıtlı genişlikler: 1440, 1024, 720, 414, 390 ve 360 px. Gerçek tarayıcıda ekran görüntüsü ve kullanıcı akışı kontrolü; statik DOM denetiminden ayrı kanıttır.

- Önce ilgili davranışı testte yakala; düzeltmeden önce regresyon testinin gerçekten kaldığını doğrula.
- Sonra değişikliği uygula ve tüm ilgili kapıları yeniden çalıştır.
- Gerçek Chromium/tarayıcı erişimi yoksa piksel düzeyinde veya gerçek etkileşim doğrulaması yaptığını söyleme.
- Gerçek iPhone/Android kabulü gerekiyorsa masaüstü ölçümünü cihaz testi yerine gösterme; kullanıcı cihaz doğrulamasını bekleyen madde olarak raporla.

## Kapsam kontrolü

Bir UI düzeltmesi rapor metnini, kalıcı veri şemasını veya HTML/DOCX/UDF üretimini etkiliyorsa UI işi olarak sınırlı kalmaz; ilgili veri/rapor testleri de zorunludur. Bir sürümde bir ana konu kuralı korunur.
