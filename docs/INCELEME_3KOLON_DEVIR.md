# İnceleme 3 Sütun — Devir ve Çözüm Kaydı

> **Durum:** v2.706 canlıya alınmadı. Kullanıcının bildirdiği regresyonlar
> **v2.707**'de giderildi ve 3 sütunlu çalışma masası yayınlandı.
> v2.706 dönemindeki ayrıntılı tanı listesi `main` dalındaki önceki sürümde
> ve `CHANGELOG.md` içinde korunur. Bu dosya **güncel** durumu anlatır.

> **v2.723 ek:** Zoom sonrası bölüme tıklayınca görünüm o ana kayar; sınır tutamacı geniş, 14 px yakalama, “Başlangıç/Bitiş” etiketi.
>
> **v2.722 ek:** Erken teslim UYAP gönderim tarihine göre (yoksa rapor tarihi); kapak/künye “varsayılana dön”; Dosya sırası Künye → Taraflar → Görev → Kapsam → Sorular → Bilirkişi → Ekip → Kişiler → Fizikî dosya → Arşiv.
>
> **v2.721 ek:** Kapak/künye varsayılanları (kapakta 8 alan, künyede mahkeme/dosya/konu/dava tarihi/taraflar/görevlendirme/süre/erken teslim); erken teslim “rapor tarihine göre”; yardım paragraf genişliği tam.
>
> **v2.720 ek:** Yardım sayfası içindekiler + arama + üç çizim; pencere 1080 px; dar ekranda içindekiler gizli.
>
> **v2.719 ek:** Sorular Dosya → 10; İnceleme'de Sorular/Yöntem sekmeleri kaldırıldı; üst düğmeler sadeleşti; eski rotalar `#/dosya/sorular`a yönlenir.
>
> **v2.718 ek:** “Kontrol %” ve “Kapsam %” ayrıldı; kapsam panelinde boşluk beyanı; rapor dinlenmiş/dinlenmemiş ayrımını yazar.
>
> **v2.717 ek:** Fazladan sınır düğmeleri kaldırıldı; ana dalgada sınır sürükleme (canlı); “⋮ → Çoğalt (üst üste)”.
>
> **v2.716 ek:** Ana dalgada imleç zamanı.
>
> **v2.715 ek:** Satırdaki konuşmacı adı tıklanabilir süzgeç; filtre çipleri ikon + kısa ad + sayı (`aria-pressed`); “⋯” menüsündeki hız tekrarı kaldırıldı; yardım penceresi kaydırılan gövdeye alındı (820 px).
>
> **v2.714 ek:** Konuşmacı renk noktaları üç temada ≥3:1 (en düşük 3.54:1); şerit çubukları tam opak; rapor PNG paleti değişmedi. Sepya ikincil metin AA. Yardım “Hızlı çalışma ritmi” yinelenen paragrafı kaldırıldı.
>
> **v2.713 ek:** Konuşmacı renkleri (rozet + lejant), görünür Kapsam, otomatik geçişte mavi+altın; rapor boşluğu “bölümlenmemiş aralık”.
>
> **v2.712 ek:** Seçili bölüm mavi çerçeve, çalınan bölüm altın sol çizgi (renk anahtarı); kapsam boşluğu Öncekine/Sonrakine ekle; metin/onay/ölçüm değişmez; arayüzde “bölüm”.
>
> **v2.711 ek:** Konuşmacı değişikliği anında; satıra tıkla → bölüm başına; numaralı bölüm şeridi; HIZ seçicisi; Boşluk her yerde oynat/durdur; üst üste konuşma O + Sınır.
>
> **v2.710 ek:** Bölme netliği (✂ Böl / S / menü = imleçteki bölüm), B = A–B döngü bitişi, Sınır düğmesi hassas sınır düzenleyicisi, spek açıkken konuşmacı şeridi açık zemin, dar ekranda liste 60vh.
>
> **v2.709 ek:** Zaman ekseni kaydırma (“↔”/Shift/sürükle, yatay tekerlek), Ctrl/Cmd+tekerlek zoom; tıklama oynatmaz; deşifre metni tam genişlikte; spektrogram açıklaması; dalga-spek-şerit aynı genişlik.
>
> **v2.708 ek (2026-12-11):** Uzun kayıt OOM giderildi. Spektrogram kayıt
> açılırken otomatik hesaplanmaz; dalga, kanal dalgası ve spek tek 8 kHz
> çözümlemeyi paylaşır (30 dk stereo RSS ~3,9 GB → ~1,5 GB). Ölçümler uzun
> kayıtta 16 kHz ile yapılır ve panelde örnekleme oranı yazılır. Dalga +
> spektrogram aynı alanda üst üste; 1×/2×/4× zaman yakınlaştırma; frekans
> etiketleri. Video monitörü oyuncunun sağında, büyük ve akışta; sürükle,
> boyutlandır, sabitle; kare al.

## Ne yapıldı?

İnceleme ekranı üç sütundur: solda kayıtlar, ortada tek oynatıcı + zaman
katmanları + deşifre listesi, sağda seçili bölümün düzenleyicisi. Aktif bölüm
satır içinde açılmaz; sayfa yerleşimi kaymaz. Video ayrı oynatıcı değildir;
sesle aynı zaman ekseninde, taşınabilen ve boyutlanabilen bir kare monitörüdür.

## v2.707'de giderilen sorunlar

| # | Kullanıcı bildirimi | Çözüm |
|---|---|---|
| 1 | Oynatıcı/katman üst üste; oynat düğmesi elips | Oynat 48×48 yuvarlak (`min-width`), kontroller tek satır; takip düğmeleri ikon |
| 2 | Konuşmacı şeridi dalgayla hizasız | Şerit çizimi 0…w tam genişlik; etiketler çubuk üstünde; tıklama aynı ana gider |
| 3 | Katmanlar iç içe; video düğmesi sıkışık | Katmanlar ayrı satır; video monitörü ayrı satır (dalgayı örtmez) |
| 4 | “Dalga formu hesaplanamadı” | Uzun sıkıştırılmış kayıtta 8 kHz ile 90 dakikaya kadar dalga hesaplanır |
| 5 | Metin yatay kayıyor | Rozet sütunu sabit genişlik; metnin sol kenarı her satırda aynı |
| 6 | Sağ panelde alanlar zıplıyor | Durum satırına önceden yer; odak/seçim/panel kaydırması korunur |
| 7 | 30–60 dk çözümlemede OOM | `decodeForAsr` ek kopya ayırmaz; `computePeaks` karışım dizisi ayırmaz; pencereler arası yield |
| 8 | Sol listede kart/kuyruk çakışması | Tek kaydırma (liste), kuyruk sabit; kart genişliği sütuna uyar; etiket kısaltılmaz |
| 9 | Video karesi küçük | “Taşı” ile serbest; tutamaçtan sürükle, köşeden boyutlandır; konum hatırlanır |
| 10 | Okunabilirlik | Deşifre 14 px/1.6, sabit sol kenar, saniye cetveli, tema uyumlu şerit etiketleri |
| 11 | Prototip tutarsızlığı | 3 sütun, oyuncu düzeni, araç çubuğu ve bölüm satırı prototipe yaklaştırıldı |

## Kök neden

`renderReviewSegmentPanel()` sağ panel için ikinci bir `.audio-card` sarmalayıcısı
oluşturuyordu. Eski işleyiciler kaydı `closest('.audio-card')` ve
`querySelector('[data-transcribe]')` ile bulduğu için yanlış kart/oynatıcı
seçilebiliyordu. v2.707'de sahte kart kaldırıldı; kayıt kimliği
`materialIdFromEl(el)` ile tek yoldan çözülür (kart → `[data-transcribe]`,
yoksa panelin `data-material-id` değeri).

## Doğrulama

- `bash tools/test.sh` → 4468 birim + 612 şema, tüm kontroller yeşil.
- `node tools/akis-akis-testi.mjs` → 246/246.
- `node tools/ui-denetim.mjs --kati` → 0 bulgu.
- `node tools/css-borcu.mjs` → 0 ölü bildirim.
- Gerçek medya: 30 dk WAV, 30 dk MP3 (dalga + bellek), 2 dk MP4 ve kaydedilmiş
  WebM (senkron, taşıma, boyutlandırma, kare alma).

## Sıradaki

Gerçek cihaz doğrulaması (iPhone/Android PWA, VoiceOver/TalkBack); denetim
kaydı `docs/ERISILEBILIRLIK.md` §4.
