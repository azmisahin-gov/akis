# Erişilebilirlik — Denetim Kaydı (v2.704)

> Bu belge **ne ölçüldü, ne ölçülmedi** ayrımını tutar. “Erişilebilir” iddiası
> yalnız buradaki maddelerle sınırlıdır.

## 1. Otomatik kapılar

| Kapı | Ne denetler | Sonuç |
|---|---|---|
| `node tools/ui-denetim.mjs --kati` | 6 genişlik × 2 tema = 96 hücre: adsız kontrol, 24/44 px hedef, kırpma, yatay taşma, odak halkası, diyalog odak tuzağı | **0 bulgu** |
| `node tools/akis-akis-testi.mjs` | Inspector aç/kapat, Tab tuzağı, Esc, geri odak; mini oynatıcı; klavye modları; 360 px yerleşim | **247/247** |
| `bash tools/test.sh` | `aria-keyshortcuts`, yardım metni, `prefers-reduced-motion`, `aria-valuetext` | yeşil |

## 2. Karşılanan ölçütler

- **Odak tuzağı:** Inspector açıkken Tab çekmece içinde döner; Esc kapatır ve
  odak açan düğmeye döner.
- **Ad:** Görünür her düğme/seçici/alanın erişilebilir adı var (ui-denetim).
- **Canlı bölge:** Konuşmacı şeridi `aria-live="polite"` ve `aria-atomic`;
  zaman sayacı `aria-hidden` (her saniye okunmaz). Spektrogram durumu
  `role="status"`.
- **Değer bildirimi:** Konuşmacı zaman çizelgesi `role="slider"` +
  `aria-valuenow` + `aria-valuetext` (zaman / toplam).
- **Kısayol bildirimi:** Inspector `aria-keyshortcuts="I"`, kapatma `Escape`,
  takip düğmeleri `F`/`G`.
- **Dokunma:** Birincil denetimler 44 px, yoğun satır araçları 24 px tabanında.
- **Hareket:** `prefers-reduced-motion: reduce` altında süreç/ilerleme
  geçişleri kapanır.
- **Klavye modları:** Oku modu yanlışlıkla bölme/onayı engeller; Düzenle metne
  odaklanır.

## 3. Bilinçli sınırlar

- **Renk kontrastı** otomatik ölçülmez; tema tokenları v2.514’te elle
  denetlendi. Yeni renk eklenirse `tokens.css` üzerinden gelir.
- **Kanvas içeriği** metne çevrilmez: dalga/spektrogram görseldir; aynı bilgi
  zaman çizelgesi (slider) ve metin listesinden erişilir.
- **Klavye modu isteğe bağlıdır;** varsayılan Serbest eski kısayolları korur.
- **Tam WCAG 2.2 AA denetimi yapılmadı.** Bu belge ürün içi kapıları kaydeder.

## 4. Gerçek cihaz kontrol listesi (kullanıcı)

- [ ] iPhone Safari: PWA kurulumu, çevrimdışı açılış, döndürme.
- [ ] Android Chrome: PWA kurulumu, çevrimdışı açılış.
- [ ] VoiceOver / TalkBack: Inspector aç/kapat, mod seçici, zaman alanları.
- [ ] Dokunma: mini oynatıcı düğmeleri, kaydırıcı, onay.
- [ ] Uzun kayıt (400+ bölüm): kaydırma, aktif satır, spek aç/kapat.
- [ ] Hareket azaltma açıkken geçişlerin durması.

Sonuçlar `docs/BILINEN_SORUNLAR.md` veya yeni bir sürüm notuna yazılır.
