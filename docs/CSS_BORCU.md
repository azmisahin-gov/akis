# CSS Borcu — Ölçüm, Kanıt ve Plan

Bu belge, stil katmanının **ölçülmüş** borcunu ve temizliğin hangi kanıtla
yapıldığını kaydeder. Borç artarsa `tasarim-testi` **[8]** kalır.

## Ölçüm (v2.515 — güncel)

Sayılar `node tools/tasarim-testi.mjs` çıktısındaki `ölçüm:` satırından ve
`node tools/css-borcu.mjs` çıktısından alınır. Belge ile test çelişirse **test
doğrudur**; ikisi birlikte güncellenir.

| Ölçüm | v2.514 | v2.515 |
|---|---|---|
| `assets/app.css` kural sayısı | 995 | **884** |
| `assets/reading-layer.css` kural sayısı | 1845 | **1837** |
| `!important` — app.css | 26 | **18** |
| `!important` — reading-layer (ekran) | 55 | **41** |
| `!important` — reading-layer (yazdırma) | 6 | **6** |
| `.main-area` tanımı (iki dosya) | 15 | **7** |
| Ölü bildirim — reading-layer içi (nöbetçi tanımı) | 60 | **35** |
| Ölü bildirim — app.css → reading-layer (nöbetçi tanımı) | 500 | **12** |
| Katı ölü bildirim — app.css (`css-borcu` tanımı) | 569 | **0** |
| Katı ölü bildirim — reading-layer (`css-borcu` tanımı) | 30 | **0** |

> **İki tanım vardır.** Nöbetçi (`tasarim-testi`) seçici grubunu tek tek
> sayar; bu yüzden bir grupta yalnız bir seçici için ölü olan bildirim de
> sayılır. `css-borcu` daha katıdır: bir bildirim ancak **tüm** seçiciler için
> ölüyse silinir. Kalan 35 + 12, tam da bu kısmi gruplardır; bilinçli olarak
> **dokunulmadı**.

## v2.515 — kanıtlı temizlik

`tools/css-borcu.mjs` ile **599 ölü bildirim** silindi:
`app.css` 91.926 → 79.470 bayt (−12.456), `reading-layer.css` 233.050 →
232.169 bayt (−881).

Silme keyfî değildir. Araç iki kanıt ister ve ikisi de geçmeden dosya yazmaz:

1. **Çözümleme haritası:** `(seçici, özellik, medya/supports bağlamı)` için
   kazanan değer; silmeden önce ve sonra **birebir aynı**. v2.515'te
   `tokens + app + shell + reading-layer` yükleme sırası üzerinde **171.519
   anahtar** karşılaştırıldı; fark **0**.
2. **Kural bütünlüğü:** silme sonrası CSS yeniden ayrıştırılır; seçici, bağlam
   ve kalan bildirimler beklenen kümeyle aynıdır. Katı ölü sayısı **0**.

Ek kanıt: temizlik öncesi/sonrası `tools/ui-denetim.mjs --ekran` ile alınan
**24 ekran görüntüsünün 24'ü bayt bayt aynıdır** (6 görünüm × 4 genişlik).
Yani görünür tasarım değişmedi.

### Neden v2.408'de yayınlanmamıştı, şimdi neden güvenli?

v2.408 denemesi kendi ayrıştırıcısıyla metni yeniden üretti; sonuç haritası
4.284 → 26.494 anahtara çıktı (yapı bozuldu). v2.515 aracı farklı çalışır:

- Metin **yeniden üretilmez**; yalnız bildirimlerin **bayt aralıkları** kesilir.
- Yorum, string, `url(...)`, parantez ve `@media`/`@supports`/`@keyframes`
  iç içeliği konum takibiyle korunur.
- Gruplu seçicide bildirim **tüm seçiciler için** ölü değilse silinmez.
- Aynı kural içindeki tekrarlar (`color:red;color:blue`) hesaba katılır.
- Tarayıcının ayrıştırmada atacağı değerler (`var(--x)16` gibi) "kazanan"
  sayılmaz; şüphede temkinli davranılır.
- Yükleme sırası (shell dâhil) ve medya bağlamı birlikte değerlendirilir.

## Neden önemli

Bu deponun tekrar eden hata sınıfı: **bir düzeltme başka bir paneli bozuyor**
(v2.120 → v2.121 → v2.129). Kök neden, aynı seçicinin onlarca kez yeniden
tanımlanması ve `!important` yarışı. Temizlik, "hangi kural kazanıyor" sorusunu
izlenebilir hâle getirdi; `.main-area` 15 tanımdan 7'ye indi.

## Nöbetçi (v2.138 · eşikler v2.515)

`tools/tasarim-testi.mjs` **[8]** her koşuda şunları ölçer ve eşiği aşarsa
kalır:

- app.css `!important` ≤ 18
- reading-layer ekran `!important` ≤ 41
- yazdırma `!important` ≤ 6
- reading-layer içi ölü bildirim ≤ 35
- app.css → reading-layer ölü bildirim ≤ 12
- `.main-area` tanımı ≤ 7
- `css-borcu` katı tanımı: app.css ve reading-layer ölü bildirim = 0

Kanıt: `css-borcu` katı tanımına yeni bir ölü bildirim eklendi → test **KALDI**;
geri alındı → geçti.

## Kalan iş (elle, küçük)

Kalan 35 + 12 bildirim, gruplu seçicilerde **yalnız bir seçici** için ölüdür
(ör. `.a, .b { ... }` ve sonra yalnız `.a { ... }`). Bunları silmek için
bildirimi gruptan çıkarıp yeni bir kurala taşımak gerekir; görünür davranış
riski nedeniyle bu turda yapılmadı. Sıradaki aday aynı yöntemle, tek seçici
ailesi ve ekran görüntüsü kanıtıyla ele alınmalıdır.

## Temizlik yapılırsa

1. **Tek seferde tek seçici ailesi**.
2. `node tools/css-borcu.mjs` (kontrol) → `--yaz` (kanıt + yazma).
3. Gerçek tarayıcıda **ekran görüntüsü parmak izi**: 24 hücre bayt bayt aynı
   olmalı.
4. `bash tools/test.sh` yeşil olmalı.
5. Eşikleri **düşür** (borç azaldıysa nöbetçi bunu yansıtmalı).
6. Kullanıcıya görünür değişiklik yoksa sürüm notunda "görünür değişiklik yok"
   yazılır; sessizce geçilmez.
