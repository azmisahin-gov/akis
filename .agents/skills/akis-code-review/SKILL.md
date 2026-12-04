---
name: akis-code-review
description: AKİS üzerinde yapılan kod ve dokümantasyon değişikliklerini uygulamadan bağımsız, salt okunur kalite ve regresyon incelemesinden geçirmek için kullanılır.
triggers:
  - kod incelemesi
  - code review
  - değişiklikleri denetle
  - regresyon kontrolü
  - son kontrol
---

# AKİS bağımsız değişiklik incelemesi

Bu beceri inceleme sırasında kodu değiştirmez. Amaç, mevcut değişikliği kabul kriterleri ve gerçek kanıtla denetlemektir.

## İnceleme hedefini sabitle

- Depo, dal, mevcut HEAD commit'i ve çalışma ağacını doğrula.
- Değişen dosyaların tam listesini ve diff'i oku.
- `AGENTS.md`, ilgili skill dosyası, devir notu ve ilgili mimari/test belgelerini dikkate al.
- Kullanıcı isteğinin kapsamını ve önceki kabul kararlarını belirle.

## Sistem akışıyla incele

İlgili oldukları ölçüde şu başlıklara bak:

- Veri sahipliği ve tek kaynak; alanların UI, normalize, kalıcılık, içe/dışa aktarma ve rapor tüketicilerine eksiksiz taşınması.
- Eski `.akis` dosyaları ve varsayılan/eksik alanlarla geriye dönük uyumluluk.
- HTML, DOCX ve UDF çıktılarının metin ve yapı tutarlılığı.
- Hata, iptal, tekrar deneme, boş durum ve bozuk veri davranışı.
- Klavye/dokunma, erişilebilirlik, dar ekran, taşma, odak ve uzun içerik.
- Güvenlik, gerçek vaka verisinin dışarı çıkmaması, kaynak sesin değişmemesi ve doğrulanmamış iddialar.

## Bulgu standardı

Bir bulgu ancak şu üç unsuru birlikte taşıyorsa raporlanır:

1. Mevcut değişiklikte gerçekten bulunan somut hata veya kural ihlali.
2. Etkilenen kullanıcı, veri, çıktı, güvenlik sınırı veya kabul ölçütü.
3. Dosya, kod yolu, test veya çalıştırılmış kanıtla desteklenen gerekçe.

Tercih, biçim veya varsayımsal risk tek başına hata değildir. Bulgu yoksa "kanıtlanmış maddi bulgu yok" de; yapay eleştiri üretme. Test isteniyorsa testin hangi davranışı doğruladığını açıkla.

## Son rapor

- **Kritik / Yüksek / Orta / Düşük** önem sırasıyla yalnız kanıtlanmış bulguları yaz.
- Her bulguya dosya/yol ve mümkünse satır ekle.
- Geçen, kalan ve hiç çalıştırılmayan testleri ayrı göster.
- Kod değiştirmeden önceki ve sonraki davranışa ilişkin kanıtı ayır.
- Gerçek cihaz, Chromium veya canlı Pages kanıtı yoksa bu sınırı açıkça belirt.
