# DENETİM ÖRNEĞİ — 2026/214 E.

Bu klasör, AKİS'in uçtan uca ürettiği bir **bilirkişi raporu dosyasını** bağımsız
denetçilerin inceleyebileceği biçimde bir araya getirir. Amaç, çıktıların
**gerçek bir dosyada kullanılabilir olup olmadığını** hukuki, teknik, mahkeme ve
kurum bakış açılarıyla sınamaktır.

> **Bu dosya kurgusaldır.** Mahkeme, dosya numarası, kişiler, olay ve beyanlar
> gerçek değildir. Fiziksel USB/CD ortamı **gerçekten takılmamıştır**; edinim
> prosedürü ve zinciri simüle edilmiştir. Ses dosyaları gerçek WAV'dır; SHA-256
> özetleri, ölçümler ve üç çıktı (HTML/DOCX/UDF) bu dosyalardan üretilmiştir.
> Bu paket bir mahkemeye **gerçek rapor** olarak sunulmak için değil, denetim ve
> eğitim amacıyla hazırlanmıştır.

## Neden bu dosya var?

Mevcut `sample_data/cases.json` ve demo paketinde edinim (delil paketi), disk
envanteri, ölçüm, işlem günlüğü ve bütünlük kaydı birlikte bulunmuyordu. Bu
dosya, **delil paketi → edinim → inceleme → rapor → üst yazı/ekler** zincirini
tek bir tutarlı kurguda gösterir.

## Ne gerçek, ne simüle?

| Öğe | Durum |
|---|---|
| `ses/*.wav` | **Gerçek** WAV dosyaları (TTS ile üretilmiş sentetik konuşma) |
| SHA-256 özetleri, dosya boyutu/süresi | **Gerçek** (dosyalardan hesaplanır) |
| Ses düzeyi, kırpılma, sessizlik, perde | **Gerçek** (uygulamanın ölçüm fonksiyonlarıyla hesaplanır) |
| `delil_usb.zip` / `delil_cd.zip` | **Gerçek** ZIP; içinde gerçek WAV + `delil.json` + `disk.json` |
| USB / CD / mühürlü zarf | **Simüle** fiziksel ortam kaydı |
| Edinim işlemi (write-blocker, kopyalama) | **Simüle** prosedür; raporda kayıt olarak yer alır |
| Mahkeme, kişiler, beyanlar | **Kurgusal** |
| Üç çıktı (HTML/DOCX/UDF) | **Gerçek** üretim; aynı dosyadan üretilmiştir |

## Nasıl açılır?

1. <https://azmisahin-gov.github.io/akis/> adresini açın.
2. **Paketten yükle** → `dava.akis`.
3. Rapor ekranında **UDF indir** / **Word (.docx)** / yazdır ile çıktıları alın.
4. Delil paketini denemek için: **Dosya → Delilden yükle** → `delil_usb.zip`
   (ardından `delil_cd.zip`). Paketler aynı dosyaya iki ayrı ortam olarak eklenir.

## Klasör haritası

| Yol | Ne |
|---|---|
| `dava.akis` | Uygulamaya yüklenecek dosya (case.json + sesler) |
| `case.json` | Normalleştirilmiş dosya verisi (denetçi için okunabilir) |
| `ses/` | Üç gerçek WAV |
| `belgeler/dizi_pusulasi.pdf` | Kurgusal dizi pusulası |
| `delil_usb.zip` / `delil_cd.zip` | Edinim paketleri (delil.json + disk.json + WAV) |
| `delil_paketi_acik/` | Paketlerin açılmış hâli |
| `beklenen_ciktilar/` | HTML/DOCX/UDF, üst yazı, üç tutanak, belge paketi |
| `denetim/` | Denetim bilgi formu, senaryo matrisi, rol rehberleri, doğrulama |
| `varyantlar/` | Eksik veri, eski şema, bozuk zincir, kurum, bağlanmamış etiket |

## V2 düzeltmeleri

İlk PDF denetimindeki bulgular `V2_DEGISIKLIKLER.md` dosyasında tek tek
kapatıldı. Yeniden denetim talimatı `denetim/05_DENETIM_TALIMATI.md`, öz denetim
özeti `denetim/06_V2_DENETIM_SONUCU.md` dosyasındadır.

**İmza notu:** PDF çıktısı imzasız örnek nüshadır; ıslak/e-imza asıl nüshada
aranır. Uygulama e-imza üretmez.

**Tarih notu:** Dosya adlarındaki `2026-12-01`, paketin üretim/indirme tarihidir;
rapor tarihi **26.11.2026**’dır.

## Doğrulama

```bash
bash sample_data/denetim/2026-214/denetim/dogrula.sh
```

Bu betik:

- `hash_manifest.json` ile tüm dosyaların SHA-256 özetini karşılaştırır,
- `dava.akis` içindeki `case.json` ve ses girdilerini denetler,
- `delil_usb.zip` / `delil_cd.zip` içindeki `delil.json` / `disk.json` ve ses
  özetlerini doğrular,
- üç çıktıda (HTML/DOCX/UDF) beklenen ana metinlerin bulunduğunu,
- rapor gövdesinde “sentetik/gerçek dava değildir” gibi denetim dışı ibare
  **bulunmadığını**,
- işlem günlüğü zincirinin doğruluğunu,
- varyantların (eksik veri, eski şema, bozuk zincir, kurum, bağlanmamış etiket,
  zaman sorunu) beklenen davranışı verdiğini denetler.

## Denetçiye not

- Rapor gövdesi **gerçek bir bilirkişi raporu diliyle** yazılmıştır; örnek
  olduğu bilgisi bu README ve `denetim/00_DENETIM_BILGI_FORMU.md` dosyasındadır.
- Hukuki kabul edilebilirlik kararı mahkemeye aittir; bu dosya yalnız raporun
  yapısını, izlenebilirliğini ve teknik tutarlılığını sınar.
- Gerçek bir dosyada kullanılacak rapor için gerçek delil, gerçek zincir ve
  bilirkişinin kendi imzası gerekir.

## Üretim

```bash
node tools/denetim-ornek-uret.mjs
```

Uygulama sürümü: **v2.462** · Örnek sürümü: **v2.1** (üçüncü tur düzeltmeleri) · Üretim: 2026-12-01
