# Deşifre Alanında Canlı Gözlem ve Raporda Konuşmacı–Metin Grafiği Planı

> **Durum:** v2.596 ile başlar. Aşama 1 arayüz, Aşama 2 rapor çıktısıdır.
> Aşama 2 için ayrı sürüm ve ayrı onay gerekir (rapor metni/çıktısı değişir).
> Grafik kararlarının ayrıntısı: `docs/BULGULAR_ZAMAN_GRAFIK_PLANI.md`.

## Amaç (kullanıcı tanımı)

Deşifre alanında:

1. konuşmaları, sesleri, müzikleri ve ortam seslerini daha iyi anlamak,
2. üst üste konuşmaları daha iyi ayırt etmek,
3. ayrıştırılan konuşmacıları **anlık** olarak deşifre alanında gözlemlemek,
4. aynı bilgiyi raporda, konuşmaların arasında **görsel grafik** olarak desteklemek
   (kullanıcı önerisi: Bulgular'daki konuşmacılar ile deşifre arasında).

## Aşama 1 — v2.596: Deşifre alanında canlı gözlem (arayüz)

| # | İş | Ölçüt |
|---|---|---|
| 1 | **Canlı konuşmacı şeridi** (dalga + zaman çizelgesinin altında) | Oynatma sırasında o an konuşan konuşmacı(lar) kodu, adı ve rengiyle görünür; konuşma yoksa “konuşma yok” yazar |
| 2 | **Üst üste göstergesi** | Aynı anda iki veya daha fazla bölüm varsa şeritte “üst üste · N konuşmacı” yazar; iki konuşmacı da listelenir |
| 3 | **Listede canlı satır** | O an çalan bölüm(ler) listede işaretlenir; çakışan satırlar ayrı çerçeveyle ayrılır |
| 4 | **Zaman çizelgesinde çakışma bandı** | Zaman damgalarından hesaplanan çakışma aralıkları kırmızı bantla gösterilir; elle `[üst üste]` gözleminden ayrıdır |
| 5 | **Ortam sesi filtresi** | `[müzik/ses]`, `[gürültü]`, `[yankı]`, `[sessizlik]`, `[rüzgar]`, `[trafik/araç]`, `[mikrofon teması]` etiketli bölümler tek çiple süzülür |

**Sınır:** Kaynak ayrıştırma (konuşmayı müzikten ayırma) yapılmaz. Çakışma,
bölümlerin **zaman damgalarından** hesaplanır; ses analizi değildir. Konuşmacı
etiketleri uzman tarafından verilir; otomatik kimlik tespiti yoktur.

**Varsayılan:** Canlı şerit her zaman görünür (ayrı bir aç/kapat yok); oynatma
yokken “Oynatınca konuşmacılar burada görünür” yazar.

## Aşama 2 — v2.597: Raporda konuşmacı–metin zaman grafiği (TAMAMLANDI)

`docs/BULGULAR_ZAMAN_GRAFIK_PLANI.md` kararları uygulandı:

- Yer: Bulgular → kayıt bloğu, konuşmacı özetinden sonra, deşifre tablosundan önce.
- Bölüm parçası (`findings.timeline`); **varsayılan kapalı** (`defaultOff`).
- Zaman dilimi 5 sn; sütun sayısı **120** ile sınırlı (belge genişliği). Aşılırsa
  adım büyür ve “grafik ölçeklendi” notu yazılır.
- **Üç çıktıda da aynı renkli hücre tablosu** kullanılır (HTML/DOCX/UDF):
  metin, satır etiketleri, zaman ekseni ve dolu hücre sayısı birebir aynıdır.
  HTML'de hücreler CSS arka planı, DOCX/UDF'te hücre dolgusu ile renklendirilir.
- Zaman ekseni **metin** olarak verilir (“Zaman ekseni: 00:00:00 – 00:00:20 ·
  her sütun 5 sn.”). 120 sütunda hücre başına saat yazmak okunmaz; HTML'de her
  dolu hücrenin tam aralığı `title` ipucundadır.
- Üst üste: aynı sütunda iki satır dolu. Renk tek başına anlam taşımaz; S1/S2
  satır etiketinde yazılır.
- Konuşmacısı belirtilmemiş bölümler grafiğe girmez; sayısı not olarak yazılır.
- **v2.598 düzeltmesi:** UDF’te tablo vardı ama hücreler boştu; renk göstermeyen
  görüntüleyicide “boş tablo” görünüyordu. Artık dolu hücrelerde S1/S2 kodu,
  tam çerçeve ve “Konuşmacı blokları” özeti vardır. HTML/DOCX/UDF metni aynıdır.
- **v2.599 eklemesi:** Üst üste konuşma ayrı “Üst üste” satırında S1+S2
  olarak yazılır; altında “Üst üste aralıkları” özeti bulunur. UDF şablonunda
  görsel/resim öğesi yoktur; bu yüzden çakışma renkten bağımsız metinle gösterilir.
- **v2.600 değişikliği:** Geniş renkli hücre tablosu kaldırıldı; yerine 60
  karakterlik **monospace çubuk şerit** geldi (`#` konuşma, `X` üst üste).
  Grafik 3–5 satır sürer, raporu aşağı kaydırmaz; üç çıktı aynı satırları gösterir.
- **v2.601 değişikliği:** Çubuk şerit yerine **PNG görsel** üretilir; HTML,
  DOCX ve UDF aynı görseli gömer. UDF görsel yapısı `udf-js` projesindeki
  doğrulanmış `<image imageData>` + U+FFFC yapısıdır.
- **v2.602 sadeleştirmesi:** Ek metinler kaldırıldı. Konuşmacı kodu ve zaman
  etiketleri PNG’nin içine çizilir; üst üste konuşma iki rengin çakışmasıyla
  görünür. Rapor metninde yalnız bölüm başlığı kalır.
- **v2.603:** Görsel içi yazılar belge standardına yaklaştırıldı (960 px).
  Üstte “S1 – Ali · S2 – Veli” legendı, altta tek satır kısa not vardır.
- **v2.604:** Legend yerine **KOD | ETİKET** tablosu (S1/Ali, S2/Veli)
  grafiğin üstünde; görsel içi yazılar 1200 px ile daha küçük.
- **v2.605:** Ayrı tablo kaldırıldı. Satır etiketi (“S1 KİRACI”) doğrudan
  görselin içinde; Türkçe büyük harf bitmap yazı tipi eklendi.
- **v2.606:** Etiket büyük harfe çevrilmez; ad etiketteki gibi görünür.
  Küçük harf ve Türkçe karakterler (ç ğ ı i ö ş ü) bitmap yazı tipine eklendi.
- **v2.607:** Konuşmacısı belirtilmemiş bölümler “Konuşmacı belirtilmedi”
  satırında; listede olmayan etiket (ör. “Tanık”) aynen kendi satırında gösterilir.
- **v2.608:** Bulgular 8 blok alt parçasına ayrıldı (giriş, kayıtlar, kayıt bilgisi,
  konuşmacı tablosu, grafik, uyarılar, deşifre, incelenmeyen). Ayar satırları kompaktlaştı.
- **v2.609:** Ayarlar hiyerarşik: bölüm düzeyi + “Kayıt bloğu (tekrar eder)”
  grubu; tablo sütunları ilgili parçanın altında.
- **v2.610:** Bölüm listesi onay kutuları 16 px görünür (hedef 24 px);
  iskeletin iç kaydırması kaldırıldı, sayfa kaydırma çalışır.
- **v2.611:** Deşifre detayı için tam ekran “detay odağı” (⤢/Esc).
  Sol liste/sekme/üst şerit gizlenir; dalga + konuşmacı şeridi + metin kalır.
- **v2.612:** Konuşmacı zaman çizelgesinde tıkla/sürükle ile konum; ←/→ 5 sn,
  Home/End; sürüklemede çalma duraklar, bırakınca sürer.
- **v2.613:** Kaydırma sonrası sol liste, detay, konuşmacı şeridi ve süre
  senkron; S1/S2 etiketine tıklayınca ilk bölüme gider.

## Kabul ölçütleri

- `bash tools/test.sh` yeşil; yeni saf fonksiyonlar birim testli.
- Akış testi ve `akis-denetimi --kati`, `ui-denetim --kati` sonuçları bozulmaz.
- Kırpma yok; dar ekranda şerit sarar; `aria-live` yalnız konuşmacı değişince yazar.
- Üç çıktı (Aşama 2): aynı dilim sayısı ve aynı konuşmacı etiketleri.

## Açık sorular (Aşama 2)

- Zaman dilimi kullanıcıya açılsın mı?
- Uzun kayıtta dilim üst sınırı kaç olsun (öneri: 240)?
- Grafik her kayıt için mi, tüm dosya için tek mi?
