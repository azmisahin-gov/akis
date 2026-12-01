# TEKNİK DENETİM REHBERİ

**Denetçi rolü:** Ses/görüntü bilişim uzmanı, adli bilişimci, yazılım denetçisi  
**Hedef:** Dosyanın, hash’lerin, ölçümlerin, deşifrenin ve üç çıktının teknik
olarak tutarlı ve yeniden üretilebilir olduğunu doğrulamak.

> Sonuç sütununa **Geçti / Kaldı / Gerekçe** yazın. Her “Kaldı” için komut
> çıktısını veya dosya/satır bilgisini ekleyin.

## 0. Hızlı doğrulama

```bash
bash sample_data/denetim/2026-214/denetim/dogrula.sh
```

Bu betik hash manifestini, `.akis` paketini, delil paketlerini, işlem günlüğü
zincirini ve üç çıktıdaki ana metinleri denetler.

## 1. Dosya künyesi

| Kayıt | Süre | Örnekleme | Bit | Boyut | SHA-256 (ilk 12) |
|---|---|---|---|---|---|
| `ses_01_kira_gorusmesi.wav` | 47,705 sn | 22.050 Hz | 16 | 2.103.924 B | `8889ebf4a3c0` |
| `ses_02_teslim_kaydi.wav` | 38,887 sn | 22.050 Hz | 16 | 1.715.064 B | `759ffaa83a12` |
| `ses_03_depozito_mesaji.wav` | 24,768 sn | 24.000 Hz | 16 | 1.188.908 B | `285760bc0c66` |

Tam özetler `case.json`, `delil_*.zip` içindeki `delil.json` ve
`hash_manifest.json` dosyalarındadır. Üçü birbiriyle tutmalıdır.

## 2. Denetim maddeleri

| # | Kontrol | Beklenen | Sonuç |
|---|---|---|---|
| T1 | Hash manifest | Her dosyanın SHA-256 ve boyutu manifestle aynı | |
| T2 | `.akis` paketi | `case.json` + üç `audio/<id>_<ad>` girdisi; şema `mihenk.project.v1` | |
| T3 | Delil paketi | `delil.json` + `disk.json`; `akis.delil.v1` / `akis.disk.v1` | |
| T4 | Paket içi yol | `icerik/SN-001/DCIM/Voice/...` ve `icerik/CD-1/SES/...` | |
| T5 | Paket hash’i | `delil.json` içindeki SHA-256, gerçek dosyayla aynı | |
| T6 | Ses başlığı | WAV PCM; kanal/örnekleme/bit süreyle tutarlı | |
| T7 | Gömülü etiket | m1/m2 WAV INFO (ICRD/ISFT); m3’te yok | |
| T8 | Seviye ölçümü | m1/m2 tepe ≈ 0,0 dBFS; m3 ≈ -3,7 dBFS | |
| T9 | Kırpılma | Üç kayıtta da %0,000 (kırpılma örneği yok) | |
| T10 | Gürültü/SNR | Gürültü tabanı “sessizlik (0)”; SNR “sonsuz (sayısal sessizlik)” | |
| T11 | Sessizlik | Her segmentte `silence` nesnesi var; şema `SILENCE_SCHEMA` | |
| T12 | Perde | K1/K2 için `pitch`, `pitchSamples`, `pitchAt` dolu | |
| T13 | Ses tutarlılığı | `voiceCheck.ok=true`; üç kayıtta points/profiles var | |
| T14 | Deşifre | 19 segment; 17 onaylı, 1 belirsiz, 1 anlaşılmadı | |
| T15 | Belirsiz okuma | İki okuma ve seçim yazılı; sesle uyumlu | |
| T16 | Konuşmacı eşleştirme | K1 ve K2 üç kayıtta; bağsız etiket varyantta | |
| T17 | Soru dayanağı | 5 soru; 5 cevap; her cevapta segment bağı | |
| T18 | Günlük zinciri | Her materyalde 7 girdi; `verifyLogChain` **ok** | |
| T19 | Bütünlük | `lastVerify.state=verified`; SHA-256 raporda tam | |
| T20 | Üç çıktı | HTML/DOCX/UDF aynı ana metinleri taşır | |
| T21 | Kırpma | HTML tablo/hücrelerinde sessiz kesme yok; uzun hash sarar | |
| T22 | Yeniden üretim | `node tools/denetim-ornek-uret.mjs` aynı dosyaları üretir | |
| T23 | Kayıt-03 kronolojisi | `addedAt = acquiredAt = 10:10`; metadata 10:11 | |
| T24 | İade | 4/4 materyal “İade edildi”; dış zarf M-4 | |
| T25 | Zaman | Ana dosyada çakışma yok; çakışma `zaman_sorunu` varyantında | |

## 3. Ölçümlerin yeniden üretimi

Üretici, ölçümleri uygulamanın **kendi** fonksiyonlarıyla yapar:

- `computeLevelsFromChannels` → tepe/RMS/kırpılma/gürültü/SNR,
- `analyzeSilenceChannelAware` → segment sessizliği,
- `computePitchForSpeaker` → konuşmacı perde medyanı,
- `speakerVoiceProfiles` / `voiceOutliers` / `voiceChangeSuspects` → ses tutarlılığı.

Bu nedenle rapordaki değerler ile uygulamanın “Tüm ölçümleri yap” çıktısı
aynı kaynak formülleri kullanır.

## 4. Bilinen ve dürüst sınırlar

- Ses dosyaları TTS ile üretilmiş **sentetik konuşmadır**; gerçek bir insan
  kaydı değildir. Bu, sesin içeriğini değil, dosya/ölçüm/deşifre zincirini
  sınamak içindir.
- Fiziksel USB/CD gerçekten takılmamıştır; `delil.json` ve `origin.acquisition`
  simüle edilmiştir. Hash, dosyanın **iç tutarlılığını** gösterir; gerçek
  dünyadaki kökenini tek başına kanıtlamaz.
- Ana dosyada zaman çakışması yoktur; çakışma davranışı `varyantlar/zaman_sorunu`
  içinde ayrıca sınanır.
- “Sonsuz (sayısal sessizlik)” SNR değeri, gürültü tabanının tam sıfır olmasından
  kaynaklanır; bu bir hata değil, ölçümün doğal sonucudur.

## 5. Denetim çıktısı

Teknik denetim sonunda şu üç soruya yazılı cevap verin:

1. Dosya ve ölçümler **yeniden üretilebiliyor mu?**
2. Üç çıktı **aynı metni** mi veriyor?
3. Rapor, ölçülmeyen bir değeri **ölçülmüş gibi** gösteriyor mu?
