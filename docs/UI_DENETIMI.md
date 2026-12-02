# UI Denetimi — Web Sürümü

> **Durum:** **Şablon / v2.507 başlangıcı.** Henüz ölçüm doldurulmadı.
> v2.507’de gerçek Chromium ölçümleri ve `tools/ui-denetim.mjs` çıktısıyla
> doldurulacak. Bu belge **tek kayıt**tır: bulgu, kanıt, önem ve durum burada.
>
> **Kapsam:** Mevcut web sürümünün tüm UI bileşenleri. Rapor metinleri, üç
> çıktı eşitliği ve veri şeması değişmez.
>
> **Kapsam dışı:** Tauri/masaüstü çalışması (ertelendi).

## 1. Önem tanımı

| Kod | Anlam | Örnek |
|---|---|---|
| **E** | Engelleyen | Düğme görünmüyor, veri kaybı, odak tuzağı, sessiz hata |
| **U** | Uzman kararı gerekir | Etiket belirsiz, klavye akışı bozuk, kırpma riski |
| **İ** | İyileştirme | Hizalama, boşluk, tutarsız ikon, küçük dokunma hedefi |

## 2. Görünüm envanteri

Her satır v2.507’de doldurulur: durum **— / açık / düzeltildi / kabul**.
Ölçüm sütunları: 1440, 1024, 720, 360 (✓ = kırpma yok, ✗ = kırpma/taşma var).

| # | Görünüm / bileşen | 1440 | 1024 | 720 | 360 | Klavye | Ekran okuyucu | Durum | Not |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Kabuk: ray + üst şerit + durum çubuğu | — | — | — | — | — | — | — | |
| 2 | Özet | — | — | — | — | — | — | — | |
| 3 | Dosya: künye/taraflar/görev | — | — | — | — | — | — | — | |
| 4 | Dosya: bilirkişi/ekip/kişiler | — | — | — | — | — | — | — | |
| 5 | Dosya: kapsam + fizikî dosya + arşiv | — | — | — | — | — | — | — | |
| 6 | Deliller: kaynak kartları | — | — | — | — | — | — | — | |
| 7 | Deliller: envanter + edinim/bütünlük | — | — | — | — | — | — | — | |
| 8 | İnceleme: kayıt listesi + oynatıcı | — | — | — | — | — | — | — | |
| 9 | İnceleme: deşifre editörü + bölüm listesi | — | — | — | — | — | — | — | |
| 10 | İnceleme: konuşmacılar + ölçümler | — | — | — | — | — | — | — | |
| 11 | İnceleme: sorular | — | — | — | — | — | — | — | |
| 12 | Rapor: araç çubuğu + iskelet | — | — | — | — | — | — | — | |
| 13 | Rapor: A4 önizleme + bölüm düzenleyici | — | — | — | — | — | — | — | |
| 14 | Rapor: ayarlar + revizyon | — | — | — | — | — | — | — | |
| 15 | Üst yazı + teslim | — | — | — | — | — | — | — | |
| 16 | Süreç haritası | — | — | — | — | — | — | — | |
| 17 | Diyaloglar (17) | — | — | — | — | — | — | — | |
| 18 | Çekmeceler + menüler | — | — | — | — | — | — | — | |
| 19 | Toast / uyarı / ilerleme | — | — | — | — | — | — | — | |
| 20 | Boş / yükleniyor / hata durumları | — | — | — | — | — | — | — | |

## 3. Ölçüm yöntemi

Her görünüm için:

1. **Kırpma:** `scrollHeight > clientHeight` olan kaplar; yatay taşma
   (`scrollWidth > clientWidth`); kesilen düğme/etiket.
2. **Klavye:** Tab/Shift+Tab sırası; Enter/Esc; ok tuşları; odak görünür;
   odak tuzağı yalnız diyalog/çekmecede.
3. **Ekran okuyucu:** `nav`/`main`/`dialog` adları; `aria-label`,
   `aria-current`, `aria-live`, `role=alert`; ikon-only düğmede etiket.
4. **Durumlar:** boş, yükleniyor, hata, dolu; her birinde mesaj ve sonraki adım.
5. **Tema:** açık, koyu, sepya; kontrast; `prefers-reduced-motion`.
6. **Görsel:** önce/sonra ekran görüntüsü.

## 4. Açık bulgular

| # | Bulgu | Önem | Kanıt (dosya/ölçüm) | Öneri | Durum |
|---|---|---|---|---|---|
| — | Henüz ölçüm yapılmadı. | — | — | v2.507’de doldurulacak. | — |

## 5. Kapanan bulgular

| # | Bulgu | Sürüm | Kanıt |
|---|---|---|---|
| — | — | — | — |

## 6. Doğrulama komutları

```bash
bash tools/test.sh
node tools/ui-denetim.mjs        # v2.507'de eklenecek
```

Gerçek Chromium ölçümü statik aracın yerine geçmez; her sürümde en az
1440×900, 1024×768, 720×900 ve 360×800 genişlikleri denenir.
