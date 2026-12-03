# Yeni Oturum Talimatı — v2.527

> Bu dosya sıfırdan açılan oturumun **ilk talimatıdır**. Önce oku; sonra koda dokun.
> **Durum (2026-12-02):** v2.517–v2.526 tamamlandı. Sıradaki **aday**: **v2.527 — mükerrer kayıt + Bakanlık şablonları**.
> Kullanıcı v2.527 için açık onay vermediyse **önce onay al**.

## 1. Okuma sırası

1. `AGENTS.md` — depo kuralları, sürüm, çalışma disiplini (otomatik yüklenir).
2. `docs/DEVIR_NOTU.md` — devir durumu, son sürümler, açık noktalar.
3. `docs/UI_DENETIMI.md` **§11–§14** ve `docs/REGRESYON_KAPISI.md` §0.
4. `docs/BILIRKISILIK_CERCEVESI.md` ve Bakanlık “Rehber İlkeler” (32 madde).
5. `docs/KULLANICI_AKISI_UYGULAMA_PLANI.md` §6.

## 2. İlk doğrulama (kod değiştirmeden)

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --statik
node tools/ui-denetim.mjs --kati    # 64 hücre + dikey metin
git log --oneline -3; git status --short
curl -s https://azmisahin-gov.github.io/akis/version.json
```

Beklenen: **3513 birim + 583 şema** yeşil; akış testi **31/31**; `akis-denetimi --kati` **0**; `ui-denetim --kati` **64 hücre 0**; canlı `version.json` **2.526**.

## 3. v2.527 kapsamı (onaya tabi)

- **Mükerrer kayıt:** aynı SHA-256 grubunu raporda göster; ikinci dosyayı “mükerrer” işaretle ve inceleme tamlığından düş; dosya adlarını kaybetme.
- **Benzer içerik:** otomatik “aynı” iddiası yok; yalnız uzman dinleme notu ve yöntem.
- **Bakanlık şablonları:** süre uzatım talebi, ek rapor, önceki rapor çelişkisi, uzman görüşü değerlendirmesi (en az iki tanesi).
- **Kapı:** `ui-denetim --kati` 64 hücre 0; `akis-denetimi --kati` 0; akış 31/31; `rapor-tutarlilik` değişmeden.

## 4. Değişmezler

- Rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF) ve `assets/schema.js` **değişmez** (yeni alan gerekiyorsa şema + normalize + üç çıktı birlikte).
- **Tek sürüm = tek konu**; v2.527 bitmeden v2.528’e geçilmez.
- **Önce kıran test**, sonra düzeltme; testler yeşil olmadan commit/push yok.
- **Sürüm zinciri:** `APP_VERSION`, `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `index.html` beş `?v=`, `version.json`, `AGENTS.md`, `docs/DEVIR_NOTU.md`.
- Commit mesajları **Türkçe**; push sonrası **canlı `version.json`** doğrulanır.
- Kullanıcı onayı olmadan görünür tasarımda büyük yön değişikliği yapılmaz.

## 5. v2.520–v2.526’da kapanan işler

- **Görev akışı:** süreç “ŞİMDİ” kartı `nextStep`ten; rapor kapısında tek birincil eylem.
- **Kart kaldırıldı (v2.521):** sayfa başlıklarındaki “SIRADAKİ ADIM” kartı yok.
- **Genişletilmiş kapı (v2.522):** 64 hücre 0.
- **Görsel sadeleştirme (v2.523):** tek satır kabuk; Dosya ilk sekme tek ekran.
- **Dar ekran (v2.524):** başlık eylemleri alt satırda; sürüm bildirimi kaydırılır.
- **Dikey metin (v2.525):** dosya adı harf harf kırılmıyor.
- **İnceleme doğruluğu (v2.526):** kapsam paneli itmez; %100’de “Kontrol tamam”; bozuk kayıt tablosu; rapor dili.
- **Akış testi:** `tools/akis-akis-testi.mjs`; 31 kontrol.

## 6. Bitmiş sayılma ölçütü

```bash
bash tools/test.sh                       # yeşil
node tools/akis-akis-testi.mjs           # 31/31
node tools/akis-denetimi.mjs --kati      # 0 bulgu
node tools/ui-denetim.mjs --kati         # 64 hücre 0
node tools/ui-denetim.mjs --ekran        # ekran görüntüleri
```

- Üç çıktı ve rapor metinleri değişmemiş.
- Sürüm zinciri güncel; commit + push + canlı `version.json` doğrulanmış.
