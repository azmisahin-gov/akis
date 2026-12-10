# Performans — Ölçüm ve Sonuç (v2.515)

> Bu belge **ölçüm** kaydıdır. "Hızlandı" iddiası buradaki sayılarla
> desteklenir. Ölçüm aracı: `tools/performans-testi.mjs`.

## Nasıl ölçülüyor?

Araç, uygulama açılmadan **500 bölümlü kurgusal bir dosyayı** IndexedDB'ye
tohumlar (ilk kayıt 500 bölüm, ayrıca 9 kayıt × 20 bölüm) ve gerçek Chromium'da
1440×900'de şunları ölçer:

| Ölçüm | Ne ölçer |
|---|---|
| İnceleme listesi açılışı | `İnceleme` görünümüne geçişten 500 satırın DOM'a girmesine |
| Deşifre tuş başına | Metin alanına `input` olayı gönderildiğinde **eşzamanlı** iş |
| Dosya formu tuş başına | `#court` alanına `input` olayında eşzamanlı iş |
| Özet tazelenme gecikmesi | Son tuştan `#overviewCase` ilk değişene kadar |
| Kaydırma olayı | Bölüm listesinde 200 `scroll` olayının eşzamanlı işi |
| Rapor ilk/ikinci çizim | `Rapor` görünümüne geçişte eşzamanlı çizim |
| DOM düğümü | Toplam öğe sayısı (aynı kalmalı) |

Komut:

```bash
node tools/performans-testi.mjs --json .agent_tmp/perf.json
node tools/performans-testi.mjs --karsilastir .agent_tmp/perf-once.json
node tools/performans-testi.mjs --profil        # rapor çizimi CPU profili
```

## Sonuç (v2.515)

Aynı makinede, aynı dosyayla, değişiklik öncesi/sonrası:

| Ölçüm | v2.514 | v2.515 | Değişim |
|---|---:|---:|---:|
| İnceleme listesi açılışı | 504 ms | 535 ms | ~aynı (ilk çizim) |
| Deşifre tuş başına medyan | 25,6 ms | **0,0 ms** | **−100%** |
| Deşifre tuş başına p95 | 42,0 ms | **0,1 ms** | **−100%** |
| Dosya formu tuş başına medyan | 30,4 ms | **0,1 ms** | **−100%** |
| Dosya formu tuş başına p95 | 40,6 ms | **0,3 ms** | **−99%** |
| Özet tazelenme gecikmesi | 798 ms | 229 ms | **−71%** |
| Kaydırma olayı medyan | 0,30 ms | **0,00 ms** | **−100%** |
| Kaydırma 200 olay toplam | 52,7 ms | **0,7 ms** | **−98%** |
| Rapor ilk çizim | 2004 ms | **692 ms** | **−65%** |
| Rapor ikinci çizim | 1877 ms | **559 ms** | **−70%** |
| DOM düğümü | 25.624 | 25.624 | değişmedi |

Özet tazelenmesi artık tuş yolunda **değildir**: son tuştan 200 ms sonra bir
kez çalışır. "229 ms" bu bilinçli gecikmeyi içerir; kullanıcı yazarken beklemez.

## Ne değişti?

1. **Dosya formu:** her tuşta tüm özet (KPI, iş yükü, teslim paneli, durum
   çubuğu, kapsam kartı) yeniden çiziliyordu. Artık 200 ms sonra bir kez.
2. **Deşifre:** her tuşta bölüm satırı yeniden kuruluyor ve vurgu katmanı için
   yerleşim ölçülüyordu. Satır tazelemesi 250 ms'lik tek zamanlayıcıya katıldı;
   yazarken yerleşim ölçülmüyor.
3. **Kaydırma:** her `scroll` olayında menü taraması yapılıyordu. Artık kare
   başına bir kez; açık menü yoksa hiç yazma yok.
4. **Rapor:** `Rapor` görünümü açılırken `renderReport` **iki kez** çağrılıyordu
   (`switchView` + `setReportDoc`). Tek çağrıya indirildi.
5. **Zaman kodu:** `secondsFromTimecode` / `parseTimecodeStrict` rapor boyunca
   aynı metinleri binlerce kez ayrıştırıyordu. Sınırlı (4096) saf önbellek
   eklendi; değer değişmedi.

## Doğrulama

- Deşifre satırı 250 ms sonra tazelenir: ölçüm aracı yazılan metnin satır
  önizlemesine ve rozetin "Bekliyor"a döndüğünü doğrular.
- Dosya özeti 200 ms sonra tazelenir: `#overviewCase` yeni mahkeme adını taşır.
- `bash tools/test.sh` yeşil; `tools/ui-denetim.mjs` 24 hücrede 0 bulgu.
- Rapor üç çıktı eşitliği değişmedi (`rapor-tutarlilik-testi`).

## Bilinen sınır

Rapor çizimi 500 bölümlü dosyada hâlâ ~0,6–0,7 sn'dir. Profil, sürenin büyük
kısmının **yerleşim ölçümlerinde** (`getBoundingClientRect`) ve 500 satırlık
belgenin kurulumunda geçtiğini gösterir. Bu bir kerelik görünüm geçişidir;
tuş başına akıcılığı etkilemez. Daha ileri iyileştirme, sayfa kılavuzlarını
çizimden sonraki boşta zamana taşımayı ve rapor bloklarını parçalı çizmeyi
gerektirir; bu turun kapsamı dışındadır.

## 400+ bölüm ölçümü (v2.702)

Deşifre 3. aşaması “önce ölç” kuralı gereği 500 bölümlü kurgusal dosyada
yeniden ölçüldü (1440×900, gerçek Chromium):

| Ölçüm | Sonuç |
|---|---:|
| İnceleme listesi açılışı | 616 ms |
| Deşifre tuş başına medyan / p95 | 0,00 / 0,20 ms |
| Kaydırma 200 olay toplam | 0,90 ms |
| Kaydırma toplam + kare | 82,30 ms |
| Rapor ilk / ikinci çizim | 756 / 676 ms |
| DOM düğümü | 26 987 |

**Karar:** Açılış 616 ms tek seferliktir; tuş ve kaydırma bütçesi uygundur.
Tam sanallaştırma **gerekmedi**. Uzun listede yanlış tuş riski klavye modlarıyla
(v2.702) azaltıldı. Sayılar makineye bağlıdır; karşılaştırma için
`node tools/performans-testi.mjs --karsilastir` kullanılır.
