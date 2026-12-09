# Okuma Metni, Konuşmacı Etiketleme ve Rapor Sunumu — Devir

> **Durum:** **v2.693–v2.696 uygulandı.** Şema (`match`, `roleTag`, `courtCode`), etiketleme sihirbazı, okuma metni ekranı ve **rapor okuma metni** (A/B/C + kişi anahtarı + rol/gözlem etiketleri; HTML/DOCX/UDF aynı) tamamlandı. Zor etiketler (sözünü kesme + fısıltı) ve zor vaka testi de tamamlandı. Okuma metni görünümü (şema, hizalama, yoğunluk, bölüm no, profil) de tamamlandı; plan kapandı.

## 1. Kullanıcı hedefi ve kısıtları

Amaç: Mahkemenin “Bulgular” bölümünü daha iyi anlaması; bilirkişinin ise kişileri etiketlerken zorlanmaması.

Kısıtlar:
- Bilirkişiye **ek veri girmek yüklenmeyecek** (özellikle her bölüme konu/olay etiketi).
- **Cinsiyet, isim, kimlik tahmini** etiket olmayacak; yalnız gözlem/beyan varsa yazılacak.
- Aynı kişi birden çok kayıtta görünüyorsa **S1/K1 karışmamalı**.
- Üst üste konuşma, kesme, fısıltı, telefon, çocuk sesi, arka plan, anlaşılmazlık temsil edilecek.
- Çıktılar (HTML/DOCX/UDF) aynı metni üretecek.
- Gerçek dosya/ses/transkript buluta gönderilmeyecek; testler kurgusal olacak.
- Tek sürüm = tek konu; testler yeşil olmadan sonraki sürüm yok.

## 2. Bu oturumda üretilenler

Önizleme dosyaları (çalışma alanında, `.agent_tmp/` altında; depoya işlenmedi):
- `okuma-lab.html` — basit 2 kişilik okuma düzeni laboratuvarı.
- `okuma-lab-zor.html` — **zor vaka**: 4 kayıt, 4 ses, 34 bölüm; üst üste, kesme, fısıltı, telefon, çocuk, belirsiz eşleşme.
- `okuma-lab.css`, `data-zor.js`.
- `OKUMA_METNI_PLANI.md`, `OKUMA_METNI_ZOR_NOTLARI.md`, `NIHAI_UYGULAMA_PLANI.md`.

Bu oturumda sunucu: `python3 -m http.server 12000` (kapanırsa yeniden başlat).

## 3. Zor vaka bulgusu (kanıt)

4 kayıt, 4 ses:

| Kişi | KAYIT-01 | KAYIT-02 | KAYIT-03 | KAYIT-04 |
|---|---|---|---|---|
| A · yetişkin 1 | S1 | S1 | — | S2? |
| B · yetişkin 2 | S2 | S2 | S1 | — |
| C · çocuk | S3 | — | S2 | — |
| D · telefon/fısıltı | S4? | S3? | S3? | S1? |

Kritik: **KAYIT-01 S1 = A**, ama **KAYIT-03 S1 = B**. Bu nedenle mahkeme metninde S1/K1 yalnız başına kullanılmamalı. A/B/C/D dosya içinde sabit; başta “Bu dosyada A = …” anahtarı şart. A/B de başka dosyada başka kişi olabilir.

## 4. Önerilen model (mevcut şemayı büyüt, yeniden yazma)

Mevcut şemada zaten var:
- `case.speakers[]`: dosya geneli kişi (`K1`, `K2`), `label`, `role`, `gender`, `notes`.
- `material.speakers[]`: kayıt içi konuşmacı (`S1`, `S2`), `personId`.
- `segment.speakerId`: bölümün konuşmacısı (ad değil).
- `segment.obs`: gözlem bayrakları.

Eklenecek en az alan:
- `material.speakers[].match`: `confirmed | uncertain | none` (kayıtlar arası eşleştirme güveni).
- İsteğe bağlı `material.speakers[].roleTag`: `child | phone | background | none` (kimlik değil, gözlem).
- `gender` zorunlu değil; boş kalabilir. `unspecified` dışına zorlanmaz.
- Her bölüme ayrı “konu/olay” etiketi **eklenmeyecek**.

Mahkeme metni:
- A/B/C/D + `?` (belirsiz eşleşme).
- `[üst üste]`, `[sözünü kesti]`, `[fısıltı]`, `[telefon]`, `[çocuk sesi]`, `[arka plan]`, `[anlaşılmıyor]`.

Teknik ek:
- K1/S1 + B no + zaman + durum.

## 5. Etiketleme sihirbazı (bilirkişiyi yormayan akış)

1. Kayıt çözümlenir; ses kümeleri çıkar.
2. “Bu kayıtta kaç ses var?” — 2/3/4…
3. Her küme için 3–5 sn örnek dinlet; **A / B / C** ata.
4. “Bu ses önceki kayıttaki A ile aynı mı?” — Aynı / Farklı / Belirsiz.
5. “Rol etiketi gerekli mi?” — Çocuk / Telefon / Arka plan / Yok.
6. Önizleme: “Bu dosyada A = yetişkin 1; KAYIT-01 S1, KAYIT-02 S1…”
7. Onayla → tüm bölümlere dağıt; günlüğe yaz.

Bilirkişi her bölümde isim/cinsiyet düşünmez; yalnız sesi ayırır, emin değilse `?` der.

## 6. Okuma metni ve rapor

- Tek gruplama motorda: konuşmacı + durum + seçim.
- Görünümler yalnız sunum:
  - Konuşmacı blokları (karmaşık dosya için varsayılan aday).
  - Mahkeme okuması (sade paragraf; uyarı etiketleri kalır).
  - Resmî transcript (teknik ek; S1/S2).
  - İki sütun (okuma + kanıt izi; masaüstü/print).
  - Sade akış (ikincil; atıf zayıf).
- Üst üste satırlar ayrı; çözülemeyen yer `[anlaşılmıyor]`.
- Başta anahtar; sonda “ses asıl delildir, bu metin yardımcıdır” notu.
- Mahkeme nüshasında önce okuma metni, sonra “Kanıt tablosu”; düz tablo kaldırılmaz, görevi değişir.

## 7. Mevcut kodda başlangıç noktaları

- `assets/app.js` → `paragraphGroups`, `readingGroupsFor`, `readingHead`, `readingLayout`, `paragraphViewText`.
- `assets/app.js` → rapor `readingText` renderer’ları (HTML/DOCX/UDF) ve `findings` tabloları.
- `assets/schema.js` → `emptySpeaker`, `emptyCaseSpeaker`, `emptySegment`; `speakerId`, `personId` zaten var.
- Mevcut davranış: okuma metni konuşmacı + durum + seçim ile gruplanır; başlık parçaları aç/kapat; inline/stacked düzen.
- Mevcut raporda `readingText` bölümü ve `segmentHeadersObs` tablosu var; üç çıktı aynı metni üretmeli.

## 8. Sürüm sırası (aday)

1. **v2.692 — Şema + etiketleme sihirbazı + okuma metni ekranı.**
   - `match`, `roleTag` ekle; göç; sihirbaz; A/B/C; anahtar; günlük.
   - Rapor çıktısı değişmez.
2. **v2.693 — Rapor okuma metni + anahtar + üç çıktı.**
   - Mahkeme nüshası; düz tablo “Kanıt tablosu” eki.
   - HTML/DOCX/UDF eşitliği.
3. **v2.694 — Zor etiketler + zor vaka testleri.**
   - Üst üste, kesme, fısıltı, telefon, çocuk, arka plan, inaudible.
4. **v2.695 — Profiller/özelleştirme/print.**
   - Etiket şeması, zaman, B no, durum, hizalama, yoğunluk; rapor profili.

Her sürüm tek konu; `bash tools/test.sh`, `node tools/akis-akis-testi.mjs`, `node tools/akis-denetimi.mjs --kati`, `node tools/ui-denetim.mjs --kati` yeşil olmadan sonraki yok.

## 9. Zor vaka kabul testi

Kurgusal:
- 4 kayıt, 4 ses (A/B/C çocuk/D telefon-fısıltı).
- Üst üste, kesme, fısıltı, telefon, arka plan, gürültü.
- Kayıtlar arası kesin + belirsiz eşleşme.
- Aynı S1 farklı kayıtta farklı kişi.
- 0 bayt/bozuk, sessiz bölüm, uzun bölüm.
- Eski `.akis` göçü.

Görev testi (3 okuyucu):
1. Kim kimi kesti?
2. Telefondaki ses hangi kayıtta?
3. Çocuk hangi kayıtta?
4. Aynı kişi mi, nereden biliyorsun?
5. Bu ifade hangi bölümde?

## 10. Riskler ve açık kararlar

Riskler:
- Eski `S1/K1` verisinin göçü; `match` bilinmiyorsa `uncertain`.
- Üç çıktı eşitliği; UDF tablo/görsel kısıtları.
- Segment bölme/birleştirmede etiketlerin korunması.
- Tek liste UI değişikliği ayrı ve riskli; bu kapsama sokulmamalı.
- Gerçek 56.12/mahkeme alışkanlığı doğrulanmadan kesin standart ilan edilmemeli.

Açık kararlar:
- Mahkeme metninde varsayılan: A/B/C/D mi, Konuşmacı 1/2 mi?
- Varsayılan görünüm: bloklar mı, mahkeme okuması mı?
- Tek liste UI bu kapsama girecek mi? (Öneri: ayrı sürüm.)
- Kör dinleme ayrı proje mi? (Öneri: evet.)

## 11. Yeni oturumun ilk adımları

1. `AGENTS.md`, `docs/DEVIR_NOTU.md`, `docs/YENI_OTURUM_TALIMATI.md` oku.
2. `bash tools/test.sh` ve akış testini çalıştır; mevcut sürümü doğrula.
3. `okuma-lab-zor.html` önizlemesini aç; “Resmî transcript + Yerel S1” ile S1’in kaydığını, “Zor vaka · bloklar + A/B/C/D” ile çözümü gör.
4. Kullanıcıdan **v2.692 dikey dilimi** için onay al.
5. Yalnız şema + sihirbaz + okuma metni ekranını yap; rapora dokunma.
6. Testler yeşilse v2.693 rapor çıktısına geç.

> Not: Bu oturumda üretim kodu değişmedi. Bu belge bir plan/devir kaydıdır; sürüm numarası artırılmadı.
