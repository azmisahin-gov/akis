# Erişilebilirlik — Denetim Kaydı (v2.714)

> Bu belge **ne ölçüldü, ne ölçülmedi** ayrımını tutar. “Erişilebilir” iddiası
> yalnız buradaki maddelerle sınırlıdır.

## 1. Otomatik kapılar

| Kapı | Ne denetler | Sonuç |
|---|---|---|
| `node tools/ui-denetim.mjs --kati` | 6 genişlik × 2 tema = 96 hücre: adsız kontrol, 24/44 px hedef, kırpma, yatay taşma, odak halkası, diyalog odak tuzağı | **0 bulgu** |
| `node tools/tasarim-testi.mjs` | Üç temada token kontrast matrisi (metin + yumuşak zemin + ray) ve konuşmacı renk noktaları ≥3:1 | **yeşil** |
| `node tools/akis-akis-testi.mjs` | Inspector aç/kapat, Tab tuzağı, Esc, geri odak; mini oynatıcı; klavye modları; 360 px yerleşim | **246/246** |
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
- **Konuşmacı süzgeci (v2.715):** Satırdaki konuşmacı rozeti bir düğmedir
  (`aria-pressed`); yalnız o konuşmacının bölümlerini süzer. Filtre çipleri
  `aria-pressed` bildirir; dar masaüstünde metin gizlense de `aria-label` ve
  `title` tam adı taşır.
- **İmleç zamanı (v2.716):** Ana dalgadaki zaman etiketi `aria-hidden`'dır
  (sürekli okunmaz); aynı bilgi konuşmacı zaman çizelgesinin `aria-valuetext`
  değerinde ve oynatıcı süresinde erişilebilir. “Çoğalt (üst üste)” menü öğesi
  klavyeyle çalışır.
- **Sınır sürükleme (v2.717):** Ana dalgada aktif bölümün başlangıç/bitiş
  tutamacı fareyle sürüklenir; sınır 0,1 sn'den kısa olamaz. Alternatif klavye
  yolu korunur: hassas sınır düğmeleri ve Alt+tıkla.
- **Boşluk beyanı (v2.718):** Kapsam panelindeki “Boşlukları dinledim — konuşma
  yok” normal bir düğmedir (klavye ve ekran okuyucu ile çalışır). Beyan
  işaretlenmezse rapor “ayrıca değerlendirilmelidir” der; otomatik “dinlendi”
  iddiası üretilmez.
- **Sorular Dosya'da (v2.719):** Soru formu Dosya formunun 10. bölümündedir;
  `#/dosya/sorular` ile doğrudan açılır. İnceleme'de sekme olmadığı için klavye
  sırası kısalır; mobilde “Odak” düğmesi başlık eylemlerindedir.
- **Yardım gezinmesi (v2.720):** İçindekiler `nav` + bağlantılardır; arama
  `aria-label` ve canlı “N bölüm” bildirimi taşır. Çizimler `role="img"` ve
  `<title>` ile adlandırılır; figcaption metni de vardır. Dar ekranda içindekiler
  gizlenir, arama kalır.
- **Erken teslim (v2.721/v2.722):** Değer yalnız son teslim ve bir tarih
  (UYAP gönderim tarihi veya rapor tarihi) varsa hesaplanır. UYAP alındısındaki
  gönderim tarihi önceliklidir; yoksa rapor tarihi kullanılır. Tarih yoksa satır
  yazılmaz; uydurma gün sayısı üretilmez.
- **Varsayılana dön (v2.722):** Kapak/künye ayarlarındaki düğme yalnız
  açık/kapalı seçimini sıfırlar; kullanıcının başlık ve sıra tercihleri korunur.
- **Zoom ve tutamaç (v2.723):** Seçilen bölüm görünüm dışındaysa zaman ekseni
  oraya kayar. Tutamaç yakalama alanı 14 px; fare üzerine gelince imleç değişir,
  zaman etiketi “Başlangıç/Bitiş” öneki taşır. Alternatif klavye yolu korunur
  (hassas sınır düğmeleri, Alt+tıkla).

## 3. Bilinçli sınırlar

- **Renk kontrastı** (v2.714) üç temada token çiftleri ve konuşmacı renk
  noktaları için otomatik ölçülür (`tools/tasarim-testi.mjs`: metin AA ≥4.5,
  metin dışı ≥3:1). Ölçüm *token çiftleriyle* sınırlıdır; rastgele bir CSS
  kuralında ham renk kullanılırsa kapsam dışıdır. Yeni renk `tokens.css`
  üzerinden gelmeli ve çifti testte tanımlanmalıdır.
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
