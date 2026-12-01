# YENİDEN DENETİM TALİMATI (KOPYALA-YAPIŞTIR)

Bu metni, raporu denetleyecek kişiye/modele **girdi paketiyle birlikte** verin.

---

## Denetçiye verilecek dosyalar

En az:

```
rapor.pdf
case.json
delil_usb.zip
delil_cd.zip
ses/*.wav
hash_manifest.json
denetim/dogrula.sh
denetim/00_SENARYO_MATRISI.md
denetim/01_HUKUKI_DENETIM.md
denetim/02_TEKNIK_DENETIM.md
denetim/03_MAHKEME_DENETIM.md
beklenen_ciktilar/rapor.html
beklenen_ciktilar/rapor.docx
beklenen_ciktilar/rapor.udf
```

İdeali: `sample_data/denetim/2026-214` klasörünün tamamı veya repo bağlantısı.
Tek başına PDF, yalnız **belge denetimi**dir; teknik doğrulama için kaynak veri
ve paketler gerekir.

## Denetim talimatı

> **Rol:** Bağımsız [hukukçu / adli ses uzmanı / mahkeme kalemi] denetçisi.
>
> **Görev:** Ekli bilirkişi raporunu, ekli kaynak veri ve delil paketleriyle
> karşılaştırarak denetle.
>
> **Önemli:** Bu dosya kurgusal bir **denetim örneğidir**. Mahkeme, kişiler ve
> olaylar gerçek değildir; fiziksel USB/CD simüledir; rapor gövdesi bilinçli
> olarak gerçek rapor diliyle yazılmıştır. **Örnek olmasını kusur sayma.**
> Veriyle desteklenmeyen iddiayı, çelişkiyi, eksik açıklamayı ve kapsam aşımını
> kusur say.
>
> **Önce çalıştır:** `bash denetim/dogrula.sh`
>
> **Sonra doğrula:**
> 1. `case.json` ile PDF’deki her sayı/tarih/isim tutuyor mu?
> 2. `hash_manifest.json` ve `delil_*.zip` hash’leri tutuyor mu?
> 3. Ses dosyaları ile deşifre metni uyuşuyor mu? (Dinle.)
> 4. Ölçümler (tepe/RMS/kırpılma/sessizlik/perde) yeniden üretilebiliyor mu?
> 5. HTML/DOCX/UDF aynı metni veriyor mu?
> 6. Teslim → edinim → inceleme → iade zinciri kronolojik mi?
> 7. Rapor görev sınırında mı; hukuki karar veriyor mu; 56.11/56.12 ayrımı doğru mu?
> 8. İmza/tarih/ekler mahkemeye uygun mu?
>
> **Kural:** Hukuki künye uydurma; HMK maddelerini ve 56.11/56.12 listesini
> doğrula. Her bulgu için: **önem (çok yüksek/yüksek/orta), yer (bölüm + sayfa),
> kanıt (alıntı/hash), beklenen, gerçek, öneri** yaz. “Örnek olması” ile “rapor
> kusuru”nu ayır.
>
> **Çıktı:** Markdown tablo + makine okunur JSON.

## Denetim çıktısı biçimi

| Alan | Açıklama |
|---|---|
| `id` | Kısa bulgu kimliği (ör. F-01) |
| `onem` | çok yüksek / yüksek / orta / düşük |
| `yer` | Bölüm adı + sayfa + alan (`case.json` yolu) |
| `kanit` | Alıntı, hash, zaman kodu |
| `beklenen` | Mevzuat/veri/rapor kuralına göre olması gereken |
| `gercek` | Raporda/veride bulunan |
| `oneri` | Düzeltme veya ek açıklama |
| `durum` | açık / düzeltildi / örnek sınırı |

## Örnek JSON

```json
{
  "id": "F-01",
  "onem": "çok yüksek",
  "yer": "Bölüm 23 · Kayıt-03 günlüğü · case.json#materials[m3].addedAt",
  "kanit": "addedAt=09:30, acquisition.acquiredAt=10:10",
  "beklenen": "Dosyaya ekleme, edinimden sonra olmalı",
  "gercek": "Ekleme edinimden önce",
  "oneri": "addedAt'i 10:10 yap; metadata okumayı 10:11'e al",
  "durum": "açık"
}
```
