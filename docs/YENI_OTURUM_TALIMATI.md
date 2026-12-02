# Yeni Oturum Talimatı — v2.521

> Bu dosya sıfırdan açılan oturumun **ilk talimatıdır**. Önce oku; sonra koda dokun.
> **Durum (2026-12-02):** v2.517, v2.518, v2.519 ve **v2.520** tamamlandı. Sıradaki iş **v2.521 — Regresyon kapısı**.
> Kullanıcı v2.521 için açık onay vermediyse **önce onay al**.

## 1. Okuma sırası

1. `AGENTS.md` — depo kuralları, sürüm, çalışma disiplini (otomatik yüklenir).
2. `docs/DEVIR_NOTU.md` — devir durumu, son sürümler, açık noktalar.
3. `docs/KULLANICI_AKISI_UYGULAMA_PLANI.md` **§7** — v2.521 sözleşmesi.
4. `docs/KULLANICI_AKISI_DENETIMI.md` **§4–§6** — hedef uçtan uca akış ve ekran bulguları.
5. `docs/SAYFA_DUZENI_PLANI.md` — yalnız gerekiyorsa.

## 2. İlk doğrulama (kod değiştirmeden)

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --statik
node tools/ui-denetim.mjs          # isteğe bağlı: 24 hücre
git log --oneline -3; git status --short
curl -s https://azmisahin-gov.github.io/akis/version.json
```

Beklenen: **3510 birim + 583 şema** yeşil; akış testi **35/35**; `akis-denetimi --kati` **0**; `ui-denetim --statik` **0**; canlı `version.json` **2.520**.

## 3. v2.521 kapsamı (plan §7)

- **24 hücre × klavye × tema × durumlar:** 1440/1024/720/360; açık/koyu tema; S0, taslak, künye, delil, inceleme, rapor.
- **Kapılar:** `bash tools/test.sh`, `akis-denetimi --kati` 0, `ui-denetim` 24 hücre 0, `akis-akis-testi` 35/35, `rapor-tutarlilik` değişmeden.
- **Ekran görüntüleri:** `.agent_tmp/` altında; depoya girmez.
- **Kullanıcı onayı**; sürüm notu + devir notu.

## 4. Değişmezler

- Rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF) ve `assets/schema.js` **değişmez**.
- **Tek sürüm = tek konu**; v2.521 bitmeden v2.522’ye geçilmez.
- **Önce kıran test**, sonra düzeltme; testler yeşil olmadan commit/push yok.
- **Sürüm zinciri:** `APP_VERSION`, `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `index.html` beş `?v=`, `version.json`, `AGENTS.md`, `docs/DEVIR_NOTU.md`.
- Commit mesajları **Türkçe**; push sonrası **canlı `version.json`** doğrulanır.
- Kullanıcı onayı olmadan görünür tasarımda büyük yön değişikliği yapılmaz.

## 5. v2.520’de kapanan işler

- **Sıradaki adım kartı:** Özet, Dosya, Deliller, İnceleme ve Rapor başlıklarında; metin/hedef/neden `nextStep`ten. Kart yalnız ilgili ekrana bağlantı verir, form açmaz.
- **Süreç haritası:** “ŞİMDİ” kartı aynı kaynaktan beslenir; erken “TAMAM” kaldırıldı.
- **Rapor kapısı:** gerekçe + tek birincil eylem.
- **Akış testi:** `tools/akis-akis-testi.mjs`; temiz profilde S0 → künye → delil → inceleme → rapor → teslim; tıklama bütçesi ölçülür.
- **S0 notu:** Dosya yokken Özet’te ayrı kart çizilmez; karşılama ekranı zaten tek birincil eylemi ve nedeni taşır.

## 6. Bitmiş sayılma ölçütü

```bash
bash tools/test.sh                       # yeşil
node tools/akis-akis-testi.mjs           # 35/35
node tools/akis-denetimi.mjs --kati      # 0 bulgu
node tools/ui-denetim.mjs --statik       # 0 bulgu
node tools/ui-denetim.mjs                # 24 hücre 0 bulgu
```

- Üç çıktı ve rapor metinleri değişmemiş.
- Sürüm zinciri güncel; commit + push + canlı `version.json` doğrulanmış.
