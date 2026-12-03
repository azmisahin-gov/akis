# Yeni Oturum Talimatı — v2.526

> Bu dosya sıfırdan açılan oturumun **ilk talimatıdır**. Önce oku; sonra koda dokun.
> **Durum (2026-12-02):** v2.517–v2.525 tamamlandı. Sıradaki **aday**: **v2.526 — kullanıcı geri bildirimi**.
> Kullanıcı v2.526 için açık onay vermediyse **önce onay al**.

## 1. Okuma sırası

1. `AGENTS.md` — depo kuralları, sürüm, çalışma disiplini (otomatik yüklenir).
2. `docs/DEVIR_NOTU.md` — devir durumu, son sürümler, açık noktalar.
3. `docs/UI_DENETIMI.md` **§11–§13** ve `docs/REGRESYON_KAPISI.md` §0 — 64 hücre, dar ekran ve dikey metin kaydı.
4. `docs/KULLANICI_AKISI_UYGULAMA_PLANI.md` §6 — görsel sadeleştirme sözleşmesi.
5. `docs/SAYFA_DUZENI_PLANI.md` — yalnız gerekiyorsa.

## 2. İlk doğrulama (kod değiştirmeden)

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --statik
node tools/ui-denetim.mjs --kati    # 64 hücre: açık+koyu+S0+taslak + dikey metin
git log --oneline -3; git status --short
curl -s https://azmisahin-gov.github.io/akis/version.json
```

Beklenen: **3506 birim + 583 şema** yeşil; akış testi **28/28**; `akis-denetimi --kati` **0**; `ui-denetim --kati` **64 hücre 0**; canlı `version.json` **2.525**.

## 3. v2.526 kapsamı (onaya tabi)

- **Önce ölçüm:** kullanıcı geri bildirimi veya `ui-denetim` bulgusu yoksa görünür tasarım değiştirilmez.
- **Aday başlıklar:** kullanıcının bildirdiği ekran/akış sorunları; kalan form yoğunluğu; dar ekran ayrıntıları.
- **Kapı:** `ui-denetim --kati` 64 hücre 0; üst şerit ≤70 px, durum çubuğu ≤40 px, dikey metin 0; `akis-denetimi --kati` 0; akış 28/28; `rapor-tutarlilik` değişmeden.

## 4. Değişmezler

- Rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF) ve `assets/schema.js` **değişmez**.
- **Tek sürüm = tek konu**; v2.526 bitmeden v2.527’ye geçilmez.
- **Önce kıran test**, sonra düzeltme; testler yeşil olmadan commit/push yok.
- **Sürüm zinciri:** `APP_VERSION`, `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `index.html` beş `?v=`, `version.json`, `AGENTS.md`, `docs/DEVIR_NOTU.md`.
- Commit mesajları **Türkçe**; push sonrası **canlı `version.json`** doğrulanır.
- Kullanıcı onayı olmadan görünür tasarımda büyük yön değişikliği yapılmaz.

## 5. v2.520–v2.525’te kapanan işler

- **Görev akışı:** süreç “ŞİMDİ” kartı `nextStep`ten; rapor kapısında tek birincil eylem.
- **Kart kaldırıldı (v2.521):** sayfa başlıklarındaki “SIRADAKİ ADIM” kartı yok.
- **Genişletilmiş kapı (v2.522):** 64 hücre 0 bulgu.
- **Görsel sadeleştirme (v2.523):** üst şerit 60 px, durum çubuğu 25–34 px; Dosya ilk sekme 1440/1024/720’de tek ekran.
- **Dar ekran başlıkları (v2.524):** 360’ta başlık eylemleri alt satırda; sürüm bildirimi kaydırılır.
- **Dikey metin (v2.525):** 360’ta dosya adı harf harf kırılmıyor; `ui-denetim` dikey metin kapısı 0.
- **Akış testi:** `tools/akis-akis-testi.mjs`; 28 kontrol.

## 6. Bitmiş sayılma ölçütü

```bash
bash tools/test.sh                       # yeşil
node tools/akis-akis-testi.mjs           # 28/28
node tools/akis-denetimi.mjs --kati      # 0 bulgu
node tools/ui-denetim.mjs --kati         # 64 hücre 0 bulgu
node tools/ui-denetim.mjs --ekran        # ekran görüntüleri
```

- Üç çıktı ve rapor metinleri değişmemiş.
- Sürüm zinciri güncel; commit + push + canlı `version.json` doğrulanmış.
