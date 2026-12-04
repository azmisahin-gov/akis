---
name: akis-project-context
description: AKİS 56.12 ses kaydı inceleme ve bilirkişi iş akışında proje bağlamı, veri/rapor kuralları ve oturum devri için kullanılır.
triggers:
  - AKİS
  - 56.12
  - bilirkişi
  - ses kaydı inceleme
  - deşifre
  - UYAP UDF
---

# AKİS proje bağlamı

Bu beceri AKİS deposunda çalışırken proje bağlamını ve ürünün değişmezlerini uygular.

## Oturum başlangıcı

1. `AGENTS.md` dosyasını oku; çalışma kuralları ve güncel kaynak budur.
2. `docs/AGENT_2_DEVIR.md`, `docs/DEVIR_NOTU.md` ve `docs/YENI_OTURUM_TALIMATI.md` dosyalarını oku.
3. `assets/app.js` içindeki `APP_VERSION`, `version.json`, `main` dalı ve en son commit'i karşılaştır. Belgelerdeki sürümü körü körüne doğru kabul etme.
4. Göreve göre mimari, alan sistemi, UI denetimi, rapor standardı veya kalite belgesini oku.
5. `docs/ARSIV/` içeriğini varsayılan olarak açma; yalnız güncel bir kararın geçmişini bulmak gerektiğinde kullan.

## Ürünün sınırları

- AKİS, 56.12 — ses kayıtlarının metin hâline dönüştürülmesi iş akışına yönelik tarayıcı uygulamasıdır.
- Otomatik deşifre makine taslağıdır; uzman kontrolü ve onayının yerine geçmez.
- Uygulama hukuki kanaat, suç değerlendirmesi, konuşmacı biyometrik kimliği, kayıt orijinalliği veya montaj/deepfake hükmü üretmez.
- E-imza üretmez ve UYAP'a gönderim yapmaz.
- Orijinal ses değiştirilmez. Gerçek dava/kişi/ses/transkript verisi test veya model denemelerinde kullanılmaz; yalnız sentetik veri kullanılır.
- Ölçülmeyen değer yazılmaz. Kaynağı doğrulanmayan mevzuat atfı veya teknik iddia eklenmez.

## Veri ve rapor değişmezleri

- HTML, DOCX ve UDF aynı kanonik rapor modelinden tutarlı metin üretmelidir.
- Kalıcı veri alanı ekleme/değiştirme; şema, normalize/merge, eski kayıt uyumluluğu, `isEmptyCase`, yedek/içe aktarma ve rapor çıktılarıyla birlikte ele alınır.
- Alanlar ve varlıklar isim veya dizi sırasıyla değil, kalıcı kimliklerle bağlanır.
- Kod değerleri ile Türkçe görünen etiketler birbirinden ayrıdır; karşılaştırma kodla yapılır.
- Yazma, saklama, aktarma ve geri yükleme hataları kullanıcıdan gizlenmez.

## Çalışma biçimi

- Tek sürüm = tek konu.
- Önce mevcut sistemi ve testleri anla; sonra en küçük güvenli değişikliği yap.
- Kullanıcı kapsamı veya görünür deneyimi onaylamadıysa yeni ürün davranışı tasarlama.
- Proje sahibinin doğrudan `main` üzerinde çalışma ve sürüm sonrası `v2/<sürüm>` güvenli kopyası oluşturma tercihini koru. Varsayılan olarak feature branch, PR, tag veya issue label oluşturma.
- Geçmişi yeniden yazma, force push yapma veya güvenli dalı silme.
- Test sonucu yalnız gerçekten çalıştırıldığında PASS olarak bildirilir.

İlgili ayrıntılar: `akis-ui-quality`, `akis-release` ve `akis-code-review` becerileri.
