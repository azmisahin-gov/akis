# Bulgular — Konuşmacı / Metin Zaman Grafiği Planı

> **Durum:** **v2.597'de uygulandı** (`docs/CANLI_GOZLEM_PLANI.md` Aşama 2).
> Bulgular → kayıt bloğunda “Konuşmacı–metin zaman grafiği” vardır; varsayılan
> kapalıdır, Bölüm ayarlarından açılır. Üç çıktıda (HTML/DOCX/UDF) aynı renkli
> hücre tablosu kullanılır. Aşağıdaki bölümler karar kaydıdır.
>
> **Amaç:** Mahkemenin, Bulgular bölümünde **konuşmacı şeritleri ile deşifre
> metninin zaman içinde nasıl kesiştiğini** tek bakışta görmesi. Satır satır
> tablo değil, **grafiksel** bir sunum.

## Neden tablo kaldırıldı?

- Tablo, her konuşmacı bloğu için ayrı satır üretiyordu; uzun kayıtta raporu
  gereksiz şişiriyordu.
- Kullanıcı niyeti tablo değil, **görsel zaman şeridi**ydi.
- Aynı bilgi Bulgular’daki kayıt blokları ve konuşmacı tablosunda zaten var.

## Hedef sunum

Bulgular bölümünde, **konuşmacı başlığı ile deşifre tablosu arasında**:

```
S1  ████████      ████████████        ██████
S2        ████████████      ██████████
    0:00      0:30      1:00      1:30
```

- Her konuşmacı bir şerit; renk konuşmacıya sabit.
- Üst üste konuşan aralıklar çapraz/çizgili desen.
- Zaman ekseni altta; kayıt süresi ve bölüm sınırları görünür.
- Deşifre metni hemen altında; okuyucu şeritten metne bakarak “kim, nerede”
  sorusunu yanıtlar.

## Çıktı gerçekleri (kritik)

| Çıktı | Grafik nasıl olabilir? |
|---|---|
| HTML/PDF | SVG veya CSS ile gerçek grafik; yazdırmada vektörel |
| DOCX | Tek satırlı çok hücreli tablo: her hücre bir zaman dilimi, dolgu rengi konuşmacı; üst üste için desen yok, ikinci satır |
| UDF | Aynı “zaman dilimi hücreleri” tablosu; UDF hücre dolgusu destekler, desen desteklemez |

**Sonuç:** Üç çıktıda ortak çalışan tek yaklaşım, **zaman dilimlerine bölünmüş
renkli hücre tablosu** (ör. 5 saniyelik dilimler). DOCX/UDF’te “grafik” bu
tablodur; HTML’de aynı veri SVG olarak çizilebilir. Üç çıktının **metni** aynı
kalır; görsel yöntem farklı olabilir.

## Tasarım kararları (uygulamadan önce)

1. **Yer:** Bulgular → kayıt bloğu içinde, konuşmacı özetinden sonra ve deşifre
   tablosundan önce. Bölüm parçası olarak aç/kapat.
2. **Varsayılan:** Kapalı. Raporu şişirmemek için kullanıcı açar.
3. **Zaman dilimi:** 5 sn / 10 sn / 1 sn seçilebilir; varsayılan 5 sn.
4. **Renk:** Konuşmacı kodu → sabit palet. Renk körlüğü için şerit üzerinde
   S1/S2 etiketi de yazılır; anlam yalnız renge bağlı olmaz.
5. **Üst üste:** Aynı dilimde iki konuşmacı varsa ikinci satır veya çapraz
   tarama. UDF’te desen yok; ikinci satır kullanılır.
6. **Boş aralık:** Gri/nötr; “konuşma yok” demek değildir, yalnız etiket yok.
7. **Uzun kayıt:** Dilim sayısı üst sınırı (ör. 240 hücre); aşılırsa “grafik
   ölçeklendi” notu.
8. **Erişilebilirlik:** Tablo başlığı ve `aria-label`; renk tek başına anlam
   taşımaz.

## Metin ve sınır

- Başlık: **“Konuşmacı–metin zaman grafiği”**.
- Not: “Konuşmacı etiketleri uzman tarafından verilmiştir; kimlik tespiti
  değildir. Grafik, etiketli bölümlerin zaman içindeki dağılımını gösterir.”
- Otomatik konuşmacı ayrıştırma/kimlik tespiti iddiası **yok**.
- Grafik, deşifre metninin yerine geçmez; yalnız görsel özettir.

## Uygulama sırası (öneri)

1. Saf veri modeli: `speakerTimelineSegments(c, stepSec)` → dilim dizisi.
2. HTML: SVG şerit + zaman ekseni.
3. DOCX/UDF: renkli hücre tablosu; aynı dilim verisi.
4. Bölüm parçası + varsayılan kapalı + sütun/ayar yok (grafik tek parça).
5. Test: üç çıktıda aynı dilim sayısı, aynı konuşmacı etiketleri; boş/tek
   konuşmacı/üst üste senaryoları.
6. Gerçek UYAP editöründe renkli hücre görünümü doğrulanır.

## Açık sorular

- Grafik her kayıt için mi, yoksa tüm dosya için tek mi?
- Zaman dilimi sabit mi, kullanıcı seçsin mi?
- Üst üste konuşmada ikinci satır mı, çapraz tarama mı?
- Uzun kayıtta dilim sayısı üst sınırı ne olsun?
- Grafik varsayılan kapalı mı kalsın?
