# Yeni Oturum Talimatı — v2.520

> Bu dosya sıfırdan açılan oturumun **ilk talimatıdır**. Önce oku; sonra koda dokun.
> **Durum (2026-12-02):** v2.517, v2.518 ve v2.519 tamamlandı. Sıradaki iş **v2.520 — Görev akışı ve yönlendirme**.
> Kullanıcı v2.520 için açık onay vermediyse **önce onay al**.

## 1. Okuma sırası

1. `AGENTS.md` — depo kuralları, sürüm, çalışma disiplini (otomatik yüklenir).
2. `docs/DEVIR_NOTU.md` — devir durumu, son sürümler, açık noktalar.
3. `docs/KULLANICI_AKISI_UYGULAMA_PLANI.md` **§5** — v2.520 sözleşmesi.
4. `docs/KULLANICI_AKISI_DENETIMI.md` **§4–§6** — hedef uçtan uca akış ve ekran bulguları.
5. `docs/SAYFA_DUZENI_PLANI.md` — yalnız gerekiyorsa.

## 2. İlk doğrulama (kod değiştirmeden)

```bash
bash tools/test.sh
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --statik
node tools/ui-denetim.mjs          # isteğe bağlı: 24 hücre
git log --oneline -3; git status --short
curl -s https://azmisahin-gov.github.io/akis/version.json
```

Beklenen: **3504 birim + 583 şema** yeşil; `akis-denetimi --kati` **0**; `ui-denetim --statik` **0**; canlı `version.json` **2.519**.

## 3. v2.520 kapsamı (plan §5)

- **`nextStep(c)` kartı:** Özet, Dosya, Deliller, İnceleme ve Rapor başlıklarında görünür; tek kaynak `nextStep` olur.
- **Dosya oluşturma:** tek form + **“Kaydet ve devam et”**; kaydettikten sonra Deliller’e yönlendirir (v2.517’de temel var; akışı doğrula ve tamamla).
- **Süreç haritası:** “ŞİMDİ” kartı `nextStep` ile aynı kaynaktan gelir; tıklama yalnız ilgili ekrana **bağlantı** verir, form açmaz.
- **Boş durumlar:** her ekranda **tek birincil eylem** + neden.
- **Akış testi:** `tools/akis-akis-testi.mjs`; temiz profilde S0 → künye → delil → inceleme → rapor → teslim adımlarını yürütür.
- **Tıklama yolu hedefi:** dosya oluşturma ≤ 3, delil ekleme ≤ 2, incelemeye başlama ≤ 3.

## 4. Değişmezler

- Rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF) ve `assets/schema.js` **değişmez**.
- **Tek sürüm = tek konu**; v2.520 bitmeden v2.521’e geçilmez.
- **Önce kıran test**, sonra düzeltme; testler yeşil olmadan commit/push yok.
- **Sürüm zinciri:** `APP_VERSION`, `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `index.html` beş `?v=`, `version.json`, `AGENTS.md`, `docs/DEVIR_NOTU.md`.
- Commit mesajları **Türkçe**; push sonrası **canlı `version.json`** doğrulanır.
- Kullanıcı onayı olmadan görünür tasarımda büyük yön değişikliği yapılmaz.

## 5. v2.519’da kapanan kullanıcı geri bildirimleri

- **Ayarlar:** Görünüm/Model/Depolama sekmeleri artık kesin ayrılır (`setHidden`); model paneli sızmıyor.
- **Dosya sayfası:** dokuz bölüm **sekmeli**; sayfa ~735 px; Kapsam kartı Kapsam sekmesinde.
- **İşlem geçmişi:** boşken de tıklanabilir; neden ve tutulan işlem türleri yazılı; gerçek işlemde (ör. not silme) çalıştığı doğrulandı.
- **Yardım → Örnekler:** en üstte, kart görünümünde.
- **Dosya notları:** çekmece padding’i, ekleme kartı, çerçeveli metin alanı düzeltildi.
- **Depolama:** `loadState` yalnız gerçek değişiklikte yazar; sayfa yenileme depolamayı büyütmez. Eski stale IndexedDB sayfaları zararsızdır; **site verilerini temizlemeden önce paket alın**.

## 6. Bitmiş sayılma ölçütü

```bash
bash tools/test.sh                       # yeşil
node tools/akis-denetimi.mjs --kati      # 0 bulgu
node tools/ui-denetim.mjs --statik       # 0 bulgu
node tools/ui-denetim.mjs                # 24 hücre 0 bulgu
```

- Akış testi yeşil; her adımda tek birincil düğme ve “sıradaki adım” görünür.
- Üç çıktı ve rapor metinleri değişmemiş.
- Sürüm zinciri güncel; commit + push + canlı `version.json` doğrulanmış.
