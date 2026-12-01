# DENETİM BİLGİ FORMU

| | |
|---|---|
| Dosya kodu | **DENETIM-2026-214** |
| Dava | 2026/214 E. · Kira ve depozito uyuşmazlığı |
| Mahkeme | Antalya 4. Asliye Hukuk Mahkemesi (kurgusal dosya) |
| Bilirkişi | Örnek Bilirkişi · 56.12 · B-1234 |
| Rapor tarihi | 26.11.2026 |
| Üretim sürümü | AKİS **v2.462** · örnek **v2.1** |
| Üretim | `node tools/denetim-ornek-uret.mjs` |
| Doğrulama | `bash denetim/dogrula.sh` |

## 1. Amaç

Bu dosya, AKİS'in ürettiği raporun **gerçek bir dosyada kullanılabilirliğini**
denetlemek için hazırlanmıştır. Denetçi; raporu, eklerini, delil paketini ve üç
çıktıyı (HTML/DOCX/UDF) bir bütün olarak inceler.

**Bu bir gerçek dava dosyası değildir.** Mahkeme, dosya numarası, kişiler, olay
ve beyanlar kurgusaldır. Fiziksel USB/CD ortamı gerçekten takılmamıştır; edinim
prosedürü ve zinciri simüle edilmiştir. Bu bilgi **rapor gövdesinde yer almaz**;
denetçi bu formdan ve `OKUBENI.md` dosyasından bilir.

## 2. Neyin gerçek, neyin simüle olduğu

| Öğe | Durum | Denetim notu |
|---|---|---|
| `ses/ses_01_kira_gorusmesi.wav` | Gerçek WAV | TTS ile üretilmiş sentetik konuşma; 47,705 sn |
| `ses/ses_02_teslim_kaydi.wav` | Gerçek WAV | TTS; 38,887 sn |
| `ses/ses_03_depozito_mesaji.wav` | Gerçek WAV | TTS; 24,768 sn |
| SHA-256 | Gerçek | `case.json`, `delil.json`, `hash_manifest.json` |
| Ses düzeyi / kırpılma / sessizlik / perde | Gerçek | Uygulamanın ölçüm fonksiyonlarıyla hesaplandı |
| `delil_usb.zip` / `delil_cd.zip` | Gerçek ZIP | İçinde gerçek WAV + `delil.json` + `disk.json` |
| USB / CD / mühürlü zarf | Simüle | `physicalFile` kaydı; cihaz takılmadı |
| Edinim (write-blocker, kopyalama) | Simüle | `delil.json` ve `origin.acquisition` |
| Mahkeme / kişiler / beyanlar | Kurgusal | Gerçek kişi veya dosya yok |
| PDF imza | Örnek sınırı | İmzasız örnek nüsha; asıl nüsha ıslak/e-imzalı |
| Dosya adı tarihi | Üretim tarihi | `2026-12-01` indirme/üretim tarihidir; rapor 26.11.2026 |

## 3. Dosya haritası

```
2026-214/
  OKUBENI.md
  dava.akis
  case.json
  ses/*.wav
  belgeler/dizi_pusulasi.pdf
  delil_usb.zip · delil_cd.zip
  delil_paketi_acik/...
  beklenen_ciktilar/
    rapor.html · rapor.docx · rapor.udf
    ust_yazi.html · ust_yazi.docx · ust_yazi.udf
    tutanak_teslim.* · tutanak_iade.* · tutanak_zarf_acma.*
    belge_paketi.zip
  denetim/
    00_DENETIM_BILGI_FORMU.md
    00_SENARYO_MATRISI.md
    01_HUKUKI_DENETIM.md
    02_TEKNIK_DENETIM.md
    03_MAHKEME_DENETIM.md
    04_KURUM_DENETIM.md
    BEKLENEN_SONUCLAR.json
    dogrula.sh
  varyantlar/
```

## 3b. V2 düzeltmeleri ve yeniden denetim

- Düzeltme günlüğü: `V2_DEGISIKLIKLER.md`
- Yeniden denetim talimatı: `denetim/05_DENETIM_TALIMATI.md`
- V2 öz denetim özeti: `denetim/06_V2_DENETIM_SONUCU.md`

## 4. Yeniden üretim

```bash
# Depo kökünde
node tools/denetim-ornek-uret.mjs
bash sample_data/denetim/2026-214/denetim/dogrula.sh
```

Üretici; WAV başlıklarını okur, SHA-256 hesaplar, uygulamanın ölçüm
fonksiyonlarını çalıştırır, `.akis` ve delil paketlerini yazar, üç çıktıyı üretir
ve `hash_manifest.json` dosyasını yeniler. Rastgele değer üretmez.

## 5. Denetçiye başlangıç

1. `OKUBENI.md` ve bu formu okuyun.
2. `denetim/00_SENARYO_MATRISI.md` ile hangi özelliğin nerede olduğunu görün.
3. `denetim/01_HUKUKI_DENETIM.md` → hukuki çerçeve.
4. `denetim/02_TEKNIK_DENETIM.md` → hash, paket, ölçüm, deşifre.
5. `denetim/03_MAHKEME_DENETIM.md` → künye, sıra, okunabilirlik, imza.
6. `denetim/04_KURUM_DENETIM.md` → kurum profili varyantı.
7. `bash denetim/dogrula.sh` → otomatik kontrol.
8. `varyantlar/` → eksik veri, eski şema, bozuk zincir, kurum, bağlanmamış etiket.

## 6. Sınırlar

- Bu dosya bir **denetim/eğitim** örneğidir; mahkemeye gerçek rapor olarak
  sunulmak üzere üretilmemiştir.
- Hash, dosyanın **iç tutarlılığını** gösterir; gerçek dünyadaki kökenini tek
  başına kanıtlamaz. Bu sınır raporun kendi metninde de dürüstçe yazar.
- Hukuki kabul edilebilirlik kararı mahkemeye aittir; bu dosya yalnız raporun
  yapısını, izlenebilirliğini ve teknik tutarlılığını sınar.
- Fiziksel medya simülasyonu, gerçek bir zincir kaydı yerine geçmez.
