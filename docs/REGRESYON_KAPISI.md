# UI Regresyon Kapıları — v2.516 / v2.522 / v2.523 / v2.524 / v2.525

> **Amaç:** Web UI sağlamlaştırma turunun (v2.507–v2.515) ürünü **tek kapıdan**
> geçirmek. Bu belge bir özellik sürümü değildir; **ölçüm ve onay kaydıdır**.
> v2.516'da görünür ürün davranışı değişmez.
>
> **Kapı durumu: KAPANDI** — kullanıcı onayı alındı (2026-12-02).
>
> **v2.522 eki:** Ölçüm açık+koyu temaya ve S0/taslak durumlarına genişletildi;
> ayrıntı §0. **v2.523 eki:** Üst şerit ≤70 px ve durum çubuğu ≤40 px kapısı eklendi;
> dört genişlikte tek satır doğrulandı. v2.516 kaydı aşağıda tarihsel olarak korunur.

## 0. v2.522 — Genişletilmiş kapı (KAPANDI)

| # | Ölçüt | Sonuç |
|---|---|---|
| 1 | `bash tools/test.sh` | **GEÇTİ** — 3504 birim + 583 şema + rapor/sürüm/düzen/tasarım |
| 2 | Akış testi | **GEÇTİ** — `akis-akis-testi` 28/28 |
| 3 | Açık tema, dolu dosya | **GEÇTİ** — 24 hücre (6 görünüm × 4 genişlik) 0 bulgu |
| 4 | Koyu tema, dolu dosya | **GEÇTİ** — 24 hücre 0 bulgu |
| 5 | S0 (dosya yok) | **GEÇTİ** — Özet + Süreç × 4 genişlik = 8 hücre 0 bulgu |
| 6 | Taslak (künye eksik) | **GEÇTİ** — Özet + Dosya × 4 genişlik = 8 hücre 0 bulgu |
| 7 | Klavye | **GEÇTİ** — 40 Tab, 25 benzersiz durak, 0 odak göstergesiz |
| 8 | Katmanlar | **GEÇTİ** — 16 diyalog + 5 çekmece, 0 sorun |
| 9 | Geri bildirim | **GEÇTİ** — depolama hatası, yeniden dene, geçersiz paket, boş durumlar |
| 10 | Erişilebilirlik | **GEÇTİ** — 12 px altı yazı 0, 24 px altı hedef 0, adsız kontrol 0 |
| 11 | Üç çıktı / `schema.js` | **DEĞİŞMEDİ** — `rapor-tutarlilik-testi` yeşil |
| 12 | Sürüm zinciri + canlı | **GEÇTİ** — v2.522; Pages `built`, canlı `version.json` doğrulandı |

**Toplam: 64 hücre, E:0 · U:0 · İ:0.** Görünür ürün davranışı değişmedi.

**v2.523 ek ölçüm:** üst şerit 60 px (1440/1024/720/360), durum çubuğu 25/28/34/34 px; Dosya ilk sekme 803/668/770/942 px (kap 803/668/770/643). Kapı geçti.

### Yeniden üretim

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/ui-denetim.mjs --ekran --json .agent_tmp/ui.json
node tools/akis-denetimi.mjs --kati
```

Ekran görüntüleri: ışık `v-w.png`, koyu `v-w-koyu.png`, durum `s0-…` / `taslak-…`.

## 1. Kapı ölçütleri

| # | Ölçüt | Durum |
|---|---|---|
| 1 | `bash tools/test.sh` yeşil | **GEÇTİ** — 3447 birim + 583 şema + rapor/sürüm/düzen/tasarım |
| 2 | Üç çıktı eşitliği (HTML/DOCX/UDF) | **GEÇTİ** — `rapor-tutarlilik-testi` değişmeden |
| 3 | 24 görünüm×genişlik hücresi | **GEÇTİ** — 0 taşma, 0 kırpma, 0 taşan öğe |
| 4 | Klavye-only | **GEÇTİ** — 40 Tab, 25 benzersiz durak, 0 odak göstergesiz |
| 5 | Katmanlar | **GEÇTİ** — 16 diyalog + 5 çekmece, 0 sorun |
| 6 | Geri bildirim | **GEÇTİ** — depolama hatası, yeniden dene, geçersiz paket, boş durumlar |
| 7 | Erişilebilirlik | **GEÇTİ** — 12 px altı yazı 0, 24 px altı hedef 0, adsız kontrol 0 |
| 8 | CSS borcu | **GEÇTİ** — 599 ölü bildirim kanıtla silindi; katı ölü 0 |
| 9 | Performans | **GEÇTİ** — 500 bölümde tuş başına 0,0 ms; kaydırma −98%; rapor −65% |
| 10 | Ekran görüntüleri | **GEÇTİ** — 24/24 hücre üretildi; temizlik öncesi/sonrası bayt bayt aynı |
| 11 | Sürüm zinciri | **GEÇTİ** — `APP_VERSION`, `index.html` beş `?v=`, `version.json`, CHANGELOG, YOL_HARITASI |
| 12 | **Kullanıcı onayı** | **GEÇTİ** — kullanıcı onayı alındı (2026-12-02) |
| 13 | Canlı yayın doğrulaması | **GEÇTİ** — Pages `built`; canlı `version.json` = **2.516**; `index.html` beş `?v=2.516` |

## 2. Ölçüm matrisi (24 hücre)

`tools/ui-denetim.mjs --ekran` ile dolu dosyada (`2026/214 E.`, 2 kayıt,
12 bölüm) ölçüldü. Her hücre: yatay taşma / kırpılan kap.

| Görünüm | 1440×900 | 1024×768 | 720×900 | 360×800 |
|---|---|---|---|---|
| Özet | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 |
| Dosya | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 |
| Deliller | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 |
| İnceleme | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 |
| Rapor | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 |
| Süreç | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 | ✓ 0/0 |

**Toplam bulgu: E:0 · U:0 · İ:0.**

## 3. Klavye, katman, geri bildirim

- **Klavye:** 40 `Tab`; 25 benzersiz durak; odak göstergesiz **0**; ekran dışı
  odak **0**. Sıra: ray → dosya seçici → düzenle → Dosya menüsü → sürüm →
  notlar → ayarlar → yardım → odak.
- **Katmanlar:** 16 diyalog + 5 çekmece; ad, ilk odak, 12 `Tab` tuzağı, `Esc`,
  geri odak, arka plan kaydırma kilidi. **Sorun 0.**
- **Geri bildirim:** Depolama yazımı bozuldu → şerit görünür, `role=alert`,
  “Yeniden dene” var; hata giderilince şerit kapanır. Geçersiz `.akis` paketi →
  `role=alert` uyarı, dosya girişi temiz. Altı görünümün boş durumu metin +
  eylem taşır.
- **Erişilebilirlik:** 12 px altı yazı **0**; 24×24 altı hedef **0**; adsız
  düğme/alan **0**; `th scope` eksik **0**.

## 4. CSS ve performans

- **CSS borcu:** `tools/css-borcu.mjs` 599 ölü bildirim sildi. Kanıt:
  `tokens + app + shell + reading-layer` çözümleme haritası **171.519 anahtar**
  aynı; katı ölü **0**; temizlik öncesi/sonrası **24/24 ekran bayt bayt aynı**.
  `!important` **26+55 → 18+41**, `.main-area` **15 → 7**.
- **Performans (500 bölüm):** deşifre tuş başına **25,6 → 0,0 ms**; dosya
  formu **30,4 → 0,1 ms**; kaydırma 200 olay **52,7 → 0,7 ms**; rapor ilk
  çizim **2004 → 692 ms**. Ayrıntı: `docs/PERFORMANS.md`.
- **Görünür değişiklik:** yok. v2.515 temizliği ve gecikmeli tazeleme
  kullanıcıya görünür bir düzen değişikliği getirmedi.

## 5. Nasıl yeniden üretilir?

```bash
bash tools/test.sh
node tools/ui-denetim.mjs --ekran --json .agent_tmp/ui.json
node tools/performans-testi.mjs --json .agent_tmp/perf.json
node tools/css-borcu.mjs
```

Ekran görüntüleri `.agent_tmp/ui-denetim/` altına yazılır (depoya girmez).
Karşılaştırma: aynı komutu iki kez çalıştırıp PNG dosyalarını `cmp` ile
karşılaştırın; tümü aynı olmalıdır.

## 6. Kullanıcı onayı (ONAYLANDI — 2026-12-02)

Aşağıdaki maddeler **kullanıcı tarafından onaylandı** (2026-12-02):

- [x] Görünümlerin dört genişlikteki düzeni kabul edilebilir.
- [x] Deşifre/dosya formunda gecikmeli tazeleme (200–250 ms) akıcılık için
      uygun; satır/özet sonradan güncelleniyor.
- [x] Rapor ilk açılış süresi (~0,7 sn, 500 bölüm) kabul edilebilir.
- [x] Görünür tasarımın v2.514 ile aynı kalması istenen sonuçtur.
- [x] Ekran görüntüleri (`--ekran`) incelendi; açık engelleyen sorun yok.

Onay alındı; bu kapı **kapandı**. v2.516 sürüm notu ve devir notu buna göre
güncellendi.

## 7. Bilinen sınırlar

- Gerçek ses çalma ve spektrogram, demo paketindeki ses blob'ları tohumlanmadığı
  için bu kapıda denenmedi (ekranda “Ses dosyası bulunamadı” bandı çıkar).
- Ekran okuyucu ölçümü erişilebilir ad/landmark düzeyindedir; gerçek ekran
  okuyucu oturumu ayrıca yapılmalıdır.
- Rapor çizimi 500 bölümde ~0,6–0,7 sn'dir; bu bir kerelik görünüm geçişidir.
