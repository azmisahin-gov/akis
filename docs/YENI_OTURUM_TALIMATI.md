# Yeni Oturum Talimatı — v2.517

> **DURUM (2026-12-02):** Bu talimat **uygulandı**. v2.517 ve v2.518 tamamlandı; sıradaki iş için `docs/DEVIR_NOTU.md` ve `docs/KULLANICI_AKISI_UYGULAMA_PLANI.md` §5.

> Bu dosya, sıfırdan açılan yeni bir oturumun **ilk okuma sırasını** ve
> **v2.517 kapsamını** tanımlar. Yeni oturum bu dosyayı görmeden ürün koduna
> dokunmamalıdır.

## 1. Okuma sırası (sıfırdan)

1. `AGENTS.md` — depo kuralları, sürüm, çalışma disiplini (otomatik yüklenir).
2. `docs/DEVIR_NOTU.md` — devir durumu ve son sürümler.
3. `docs/KULLANICI_AKISI_DENETIMI.md` — teşhis, durum modeli, hedef akış.
4. `docs/KULLANICI_AKISI_UYGULAMA_PLANI.md` — dosya/fonksiyon/test sözleşmesi.
5. `docs/CSS_BORCU.md`, `docs/PERFORMANS.md` — yalnız gerekiyorsa.

## 2. İlk doğrulama (kod değiştirmeden)

```bash
bash tools/test.sh
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --statik
```

- `test.sh`: **3447 birim + 583 şema** + rapor/sürüm/düzen/tasarım yeşil.
- `akis-denetimi --kati`: bugün **17 bulgu** (E:6, U:11). Bu, v2.517’nin
  gerekçesidir; hedef **0**. Bulgular `docs/KULLANICI_AKISI_DENETIMI.md` §1’de.
- `ui-denetim --statik`: 0 bulgu.

## 3. Kullanıcı kararları (v2.517 için varsayılan)

Kullanıcı “önerilen varsayımlarla başla” derse aşağıdakiler geçerlidir:

1. İlk açılış **karşılama ekranı** (doğrudan form değil).
2. Dosya oluşturma **“Kaydet ve devam et”** ile açık adım.
3. **Süreç** ana rehber; ayrı iş alanı değil.
4. Rapor çıktısı hazırlık engeli varken **kapalı**; “Taslak indir” isteğe bağlı.
5. Örnek dosyalar **Yardım → Örnekler** altında.
6. Çalışma notları **dosya kapsamlı** (“Dosya notları”).
7. Standart sözcük **“Dosya”**; “Dava” yalnız hukuki bağlamda.

Kullanıcı bu varsayımları değiştirirse önce bu dosya ve plan güncellenir.

## 4. v2.517 kapsamı (tek sürüm, tek konu)

- `loadState` boş depoda **dosya oluşturmaz** (`cases: []`, `activeCaseId: null`).
- `ensureActiveCase` kaldırılır; **`createCase()`** yalnız açık “Yeni dosya”
  eyleminde çalışır.
- `freshCase` rapor tarihi/no yazmaz; `status:'draft'`.
- `caseState`, `identityComplete`, `hasReviewedSegment`, `caseGate`, `nextStep`
  saf fonksiyonları eklenir; görünümler kapıyı tek yerden okur.
- S0 karşılama: Yeni dosya / Paketten yükle / Son dosyalar. Dosya kapsamlı
  sayaç, teslim, hazırlık, rapor no, çıktı **görünmez**.
- Dosya seçici: “Dosya seçilmedi” + ayrı “Yeni dosya oluştur”.
- Etiketler: “Dava: …” → “Depolama: …”; “— Yeni dosya —” → “Dosya seçilmedi”;
  “Yeni inceleme dosyası #id” → “Taslak dosya”; “Dosya ▾” → “Dosya işlemleri ▾”;
  “Çalışma notları” → “Dosya notları”; “Geri al” → “İşlem geçmişi”.
- Dosya menüsü: S0’da yalnız “Yeni dosya” + “Paketten yükle”; paket/birleştir/
  arşiv dosya verisi oluşunca açılır.
- Rapor/çıktı: `reportReadiness(c).blocking > 0` ise UDF/DOCX kapalı; gerekçe
  görünür.
- Testler: yeni saf fonksiyonlar + `akis-denetimi --kati` **0** +
  `ui-denetim` 0 + `rapor-tutarlilik` değişmeden.

## 5. Yapılmayacaklar

- Rapor metinlerini, bölüm sırasını, üç çıktıyı değiştirmek.
- `schema.js` veri modelini değiştirmek.
- v2.517 bitmeden v2.518’e geçmek.
- Testler yeşil olmadan commit/push.
- Kullanıcı onayı olmadan görünür tasarımda büyük yön değişikliği.

## 6. Bitmiş sayılma ölçütü

```bash
bash tools/test.sh                       # yeşil
node tools/akis-denetimi.mjs --kati      # 0 bulgu
node tools/ui-denetim.mjs --statik       # 0 bulgu
```

- Temiz profilde ilk ekran **dosya dashboard’u değil**, karşılama.
- “Dava: 2 KB”, “Rapor tarihi”, “Engelleyen 5”, “RAPOR NO”, “— Yeni dosya —”
  dosya yokken **görünmüyor**.
- Sürüm zinciri: `APP_VERSION`, `CHANGELOG`, `docs/YOL_HARITASI.md`,
  `index.html` beş `?v=`, `version.json`, `AGENTS.md`, `DEVIR_NOTU`.
- Commit (Türkçe) + push + canlı `version.json` doğrulaması.
