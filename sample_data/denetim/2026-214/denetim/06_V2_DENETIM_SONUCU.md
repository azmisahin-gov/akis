# V2 ÖZ DENETİM SONUCU

Bu dosya, ilk PDF denetimindeki bulguların V2’de kapatılıp kapatılmadığını
gösterir. Otomatik kanıt: `denetim/dogrula.sh`.

| # | İlk bulgu | V2 durumu | Otomatik kanıt |
|---|---|---|---|
| 1 | Kayıt-03 edinim/metadata kronolojisi | **Kapandı** | `m3 dosyaya ekleme = CD edinimi`; `m3 metadata okuma edinimden sonra` |
| 2 | İade tablosu 0/4 ve dizi pusulası | **Kapandı** | `tüm fizikî materyaller iade edildi`; raporda 4/4 “İade edildi” |
| 3 | K2 eşleştirmesi ve yöntem | **Kapandı** | `m2 S2 kişiye bağlı`; yöntemde 56.11 ayrımı |
| 4 | Kayıt-03 50 ms çakışma | **Kapandı (ana dosya)** | `m3 zaman çakışması yok`; çakışma `zaman_sorunu` varyantında |
| 5 | 5. soru “cevap girilmemiştir” | **Kapandı** | `tüm sorular cevaplı`; `5. soru dosya taramasına dayanıyor` |
| 6 | Yöntem ayrıntısı | **Kapandı** | `yöntem perde penceresini yazıyor`; 10/20/200 ms, otokorelasyon |
| 7 | İmza/e-imza | **Örnek sınırı** | PDF imzasız örnek nüshadır; asıl nüsha ıslak/e-imzalıdır |
| 8 | 56.11/56.12 ayrımı | **Kapandı** | Yöntem ve sınırlılıklarda “56.11 kimlik tespiti değildir” |
| 9 | 214 sayfalık dosya taraması | **Kapandı** | 5. soru cevabı 214 sayfa taramasına dayanıyor |
| 10 | Şüpheli bölüm hangisi? | **Kapandı** | Kayıt 3 ilk bölüm (00:00:00.100–00:00:03.137) şüpheli; kimlikte kullanılmadı |
| 11 | Kronoloji sırası | **Kapandı** | Tüm zamanlar +03:00; tablo 09:00 → 09:30 → 10:10 → 12.11 → 24.11 |

## Kapandı demek ne demek?

- İlgili alan `case.json` içinde düzeltildi.
- Üç çıktı (HTML/DOCX/UDF) yeniden üretildi.
- `dogrula.sh` ilgili kontrolü **GEÇTİ** verdi.
- `V2_DEGISIKLIKLER.md` her bulgu için dosya/alan kanıtı verir.


## İkinci tur (bağımsız denetim) sonucu

| Bulgu | Durum | Not |
|---|---|---|
| R1 geçmişe dönük iade | **Kapandı** | Teslim/açma tutanağında İADE sütunu yok (v2.462) |
| R2 mühür numarası | **Kapandı** | Dış zarf M-4 yalnız iade tablosunda; materyaller kendi mühründe |
| R3 perde/eşleştirme | **Sınırlandı** | Perde kimlik kanıtı değil; 1,7 Hz fark ayrıştırıcı değil |
| R4 gürültü/SNR/dar bant | **Açıklandı** | Dijital sıfır ve “sonsuz” SNR sınırı yazılı; K3 dar bant |
| R5 tarih/erişim/export | **Kapandı** | İlgi 20.10; erişim 09:30/10:10; üretim tarihi notu |


## Üçüncü tur (URL/ChatGPT) sonucu

| Bulgu | Durum | Not |
|---|---|---|
| F-01 kapsam “iki kayıt” ↔ üç kayıt | **Kapandı** | `assignment.scope = assignmentScope`; kayıt sayısı yazmıyor |
| F-02 çelişkili son tarihler | **Kapandı** | Görev 20.10, süre 60 gün, son teslim 19.12; rapor 26.11 |
| Fiziksel iade doğrulaması | **Sınır** | Simüle medya; gerçek iade tutanağı asıl nüshada |
| Konuşmacı eşleştirme | **Sınır** | Ses üzerinden bağımsız kimlik doğrulaması yapılmadı; 56.11 değil |

## Kapanmayan / örnek sınırı olan noktalar

1. **Fiziksel medya simülasyonu:** USB/CD gerçekten takılmadı; `delil.json` ve
   `physicalFile` kaydı simüledir. Bu, denetim formunda açıkça yazar.
2. **İmza:** PDF imzasız örnek nüshadır; uygulama e-imza üretmez. Asıl nüshada
   ıslak/e-imza aranır.
3. **Sesin niteliği:** Kayıtlar TTS ile üretilmiş sentetik konuşmadır; gerçek
   insan kaydı değildir. Amaç dosya/ölçüm/deşifre zincirini sınamaktır.
4. **Hukuki kabul edilebilirlik:** Karar mahkemeye aittir; bu dosya yalnız
   raporun yapısını ve denetlenebilirliğini sınar.
5. **56.11 kimliklendirme:** Rapor 56.12 kapsamında deşifre/teknik inceleme
   yapar; adli ses kimliklendirmesi yapmaz. Bu sınır raporda yazar.

## Yeniden denetim için

- Talimat: `denetim/05_DENETIM_TALIMATI.md`
- Otomatik kontrol: `denetim/dogrula.sh`
- Beklenen değerler: `denetim/BEKLENEN_SONUCLAR.json`
- Düzeltme günlüğü: `V2_DEGISIKLIKLER.md`
