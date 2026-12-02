# Kullanıcı Akışı Uygulama Planı (v2.517–v2.521)

> **Amaç:** `docs/KULLANICI_AKISI_DENETIMI.md` teşhisini, başka bir oturumda
> doğrudan uygulanabilecek adımlara çevirmek. Bu belge **uygulama sözleşmesi**dir:
> hangi fonksiyon, hangi dosya, hangi test, hangi kabul ölçütü.
>
> **DURUM (2026-12-02):** **v2.517–v2.520 uygulandı.** v2.519: Dosya sekmeleri ve arayüz düzeltmeleri. **v2.520: görev akışı ve yönlendirme** (bu belgenin §5’i). `akis-denetimi --kati` 0, `ui-denetim` 0, akış testi 35/35, testler yeşil. Sıradaki iş **v2.521 regresyon kapısı** (bu belgenin §7’si; kullanıcı onayına tabi).
>
> **Sürüm eşlemesi:** Bu belgedeki §5 başlığı yazıldığında “v2.519” deniyordu; uygulanan sürüm **v2.520** oldu. Plan §6 (görsel sadeleştirme) aday olarak bekler; sıradaki sürüm §7’deki regresyon kapısıdır.
>
> **Kural:** Tek sürüm = tek konu. v2.517 bitmeden v2.518’e geçilmez.
> Rapor metinleri ve üç çıktı (HTML/DOCX/UDF) eşitliği değişmez.

---

## 0. Yeni oturumun ilk komutları

```bash
bash tools/test.sh
node tools/akis-denetimi.mjs --kati     # v2.517 hedefi: 0 bulgu
node tools/ui-denetim.mjs --statik
```

- `akis-denetimi --kati` bugün **17 bulgu** verir (E:6, U:11). Bu, v2.517’nin
  gerekçesidir; hedef **0**.
- `ui-denetim` 24 hücrede 0 bulgu; `test.sh` yeşil olmalı.
- Önce `docs/KULLANICI_AKISI_DENETIMI.md` §1–§3, sonra bu belge okunur.

---

## 1. Mevcut taban (2026-12-02, v2.516)

Temiz Chromium profili, sıfır veri:

| # | Kimlik | Önem | Bulgu |
|---|---|---|---|
| 1 | `s0-case-select` | E | Seçicide “— Yeni dosya —” (boş dosya dosya gibi) |
| 2 | `s0-dava-kb` | E | Üst şeritte “Dava: 2 KB” |
| 3 | `s0-report-date` | U | Özet’te “Rapor tarihi” |
| 4 | `s0-open-date` | U | Özet’te “Dosya açılışı” |
| 5 | `s0-blocking` | U | Özet’te “Engelleyen 5” |
| 6 | `s0-expert` | U | Özet’te “Uzman 4” |
| 7 | `s0-advisory` | U | Özet’te “Öneri 4” |
| 8 | `s0-missing` | U | Süreç’te “Eksik: 4” |
| 9 | `s0-block` | U | Süreç’te “Engel: 5” |
| 10 | `s0-case-id` | U | Dosya’da “Yeni inceleme dosyası #6njwor” |
| 11 | `s0-report-no` | E | Sıfır veriyle “RAPOR NO: R-2026-…” |
| 12 | `s0-export` | E | Sıfır veriyle UDF/DOCX etkin |
| 13 | `s0-queue` | E | Ayarlar → Model’de “Tüm kayıtları çözümle” |
| 14 | `s0-texts` | U | Ayarlar’da “Rapor metinleri” bağlantısı |
| 15 | `s0-filemenu` | E | Dosya menüsünde paket/birleştirme etkin |
| 16 | `s0-notebook` | U | “Çalışma notları” dosya kapsamlı ama global duruyor |
| 17 | `s0-undo` | U | “Geri al” genel yığın; kapsamı belirsiz |

Araç: `tools/akis-denetimi.mjs`. JSON: `.agent_tmp/akis-denetimi.json`
(depoya girmez). Ekran görüntüleri: `.agent_tmp/akis-denetimi/`.

---

## 2. Hedef durum modeli (uygulama sözleşmesi)

### 2.1 Durumlar

```js
// c = currentCase(); null olabilir.
function caseState(c) {
  if (!c) return 'none';
  if (isEmptyCase(c)) return 'draft';
  if (!identityComplete(c)) return 'draft';   // mahkeme, dosya no, bilirkişi, konu
  if (!(c.materials || []).length) return 'identity';
  if (!(c.materials || []).some((m) => (m.segments || []).length)) return 'evidence';
  if (!hasReviewedSegment(c)) return 'review';
  if (reportReadiness(c).blocking > 0) return 'report';
  return 'delivered';
}
```

| Durum | Koşul | Açık görünümler | Kilitli görünümler | Birincil eylem |
|---|---|---|---|---|
| `none` | `!c` | Başlangıç, Süreç, Ayarlar | Dosya, Deliller, İnceleme, Rapor | Yeni dosya / Paketten yükle |
| `draft` | künye eksik | Dosya | Deliller, İnceleme, Rapor | Künyeyi tamamla |
| `identity` | künye tamam, kayıt yok | Dosya, Deliller | İnceleme, Rapor | Delil ekle |
| `evidence` | kayıt var, bölüm yok | Deliller, İnceleme | Rapor | Çözümle / bölümle |
| `review` | bölüm var, onay yok | İnceleme | Rapor | Dinle ve kontrol et |
| `report` | onay var, hazırlık engeli var | Rapor | Çıktı | Hazırlığı tamamla |
| `delivered` | hazırlık engeli 0 | Rapor, Teslim, Arşiv | — | Teslim / arşiv |

### 2.2 Yardımcı fonksiyonlar (saf; test edilebilir)

```js
function identityComplete(c) {
  return !!(c && String(c.court || '').trim() && String(c.fileNo || '').trim() &&
            String(c.expertName || '').trim() && String(c.subject || '').trim());
}
function hasReviewedSegment(c) {
  return (c?.materials || []).some((m) => (m.segments || []).some((s) => isReviewed(s)));
}
function caseGate(view, c) {
  const st = caseState(c);
  // none/draft/identity/evidence/review/report/delivered → izin/gerekçe
  // döndürür; görünümler bu kapıyı tek yerden okur.
}
function nextStep(c) {
  // { view, label, reason } — S0’da 'Başlangıç', S1’de 'Dosya', …
}
```

**Kural:** Görünümler kendi kapılarını yazmaz; `caseGate` ve `nextStep` tek
kaynaktır.

---

## 3. v2.517 — Durum modeli ve ilk açılış

**Hedef:** Sıfır veriyle açılışta hiçbir dosya kapsamlı bilgi görünmez;
`akis-denetimi --kati` 0 bulgu.

### 3.1 `loadState` / `ensureActiveCase`

- `loadState`: depo boşsa **dosya oluşturma**. `appState = { cases: [], activeCaseId: null }`.
  Kurtarma kopyası varsa mevcut onay akışı korunur.
- `ensureActiveCase` kaldırılır veya yalnız `createCase()` için kullanılır.
  Çağrı yerleri `currentCase()` + `if (!c) return renderLanding()` ile değiştirilir.
- `createCase()`: `#newCaseBtn` ve “Yeni dosya” akışının tek kapısı. Boş taslak
  varsa onu yeniden kullanır; yoksa `freshCase()` ekler.
- `freshCase`: `report.date` ve `report.no` **yazılmaz**; `status:'draft'`.

### 3.2 Kabuk

- `renderCaseSelect`: görünür dosya yoksa tek seçenek **“Dosya seçilmedi”**
  (disabled) veya seçici gizlenir; “Yeni dosya” ayrı eylem.
- `renderStatusBar`: `!c` ise “Dosya seçilmedi” + model durumu; dosya kapsamlı
  sayaçlar gizlenir.
- `renderUsage`: “Dava: …” → **“Depolama: …”**; dosya yoksa yalnız model
  önbelleği veya boş.
- Üst şerit: “Dosya ▾” → **“Dosya işlemleri ▾”**; kalem simgesi “Dosyayı düzenle”
  etiketi alır veya Dosya menüsüne taşınır.
- `#exportProjectBtn`, `#mergeProjectBtn`, `#archiveBtn`: `caseState` ile
  pasifleştir; `title` nedenini söyler.
- `#downloadUdfBtn`, `#downloadDocxBtn`: `reportReadiness(c).blocking > 0` ise
  pasif; `title` “Önce engelleyen eksikleri giderin” der.

### 3.3 Görünümler

- `renderOverview`: `!c` → `renderLanding()` (karşılama + 3 eylem).
  `draft` → yalnız künye özeti + “Künyeyi tamamla”; teslim/hazırlık/süreç
  panelleri **çizilmez**.
- `renderEvidencePage`: `none/draft` → gerekçeli boş durum; `identity+` → mevcut.
- `renderReviewPage`: `none/draft/identity` → gerekçeli boş durum; `evidence+` → mevcut.
- `renderReport`: `none/draft/identity/evidence/review` → gerekçeli kilit;
  `report/delivered` → mevcut. Rapor no yalnız `identityComplete` ve rapor
  verisi varken üretilir.
- `renderProcess`: `none` → başlangıç rehberi (Eksik/Engel sayısı yok);
  `draft+` → mevcut ilerleme, dil “Gerekli/Hazırlık”.
- `renderCasePage`: `draft` → başlık **“Yeni dosya”**, birincil düğme
  **“Kaydet ve devam et”**; kaydettikten sonra “Dosya bilgileri”.
  `caseDisplayName` taslakta **“Taslak dosya”** (kimlik gizli).

### 3.4 Etiketler

| Bugün | Hedef |
|---|---|
| “— Yeni dosya —” | “Dosya seçilmedi” |
| “Dava: …” | “Depolama: …” |
| “Rapor tarihi” (boşken) | gizli |
| “Rapor no R-…” (boşken) | gizli |
| “Engelleyen 5” (boşken) | “Başlamak için 5 bilgi” |
| “Eksik: 4” / “Engel: 5” | “Gerekli: 4” / “Hazırlık: 5” |
| “Yeni inceleme dosyası #id” | “Taslak dosya” |
| “Dosya ▾” | “Dosya işlemleri ▾” |
| “Çalışma notları” | “Dosya notları” |
| “Geri al” | “İşlem geçmişi” |

### 3.5 Testler (önce kıran test)

- `tools/birim-testleri.mjs`: `caseState`, `identityComplete`, `hasReviewedSegment`,
  `caseGate`, `nextStep`; `loadState` boş depoda dosya **oluşturmuyor**;
  `freshCase` rapor tarihi/no yazmıyor.
- `tools/akis-denetimi.mjs --kati` → **0**.
- `tools/ui-denetim.mjs --statik` → 0.
- `tools/rapor-tutarlilik-testi.mjs` → değişmeden geçer.
- Manuel: temiz profilde ilk ekran; “Dosya seçilmedi”; yeni dosya → künye →
  kaydet → delil → inceleme → rapor kapıları.

**Kabul:** Yukarıdaki 17 bulgu kapanır; ilk açılışta dosya kapsamlı tek bir
sayaç/rapor no/çıktı görünmez; `bash tools/test.sh` yeşil.

---

## 4. v2.518 — Bilgi mimarisi ve tek ev

**Hedef:** Genel ve dosya kapsamlı bilgi ayrılır; her işin tek evi olur.

- **Ayarlar:** yalnız Görünüm, Model, Depolama. “Rapor metinleri” bağlantısı
  kaldırılır (Rapor → Metinler’de kalır). Toplu çözümleme paneli Ayarlar’dan
  çıkar; `#view-audio` (İnceleme) içine taşınır. `#startQueueBtn` kimliği
  korunur (olay bağı değişmez).
- **Notlar:** `#notebookBtn` üst şeritten Dosya sayfası başlığına taşınır;
  etiket “Dosya notları”; Alt+N korunur.
- **Geri al:** “İşlem geçmişi” olur; son 20 yıkıcı işlem listesi küçük bir
  açılır panelde gösterilir; boşken pasif ve nedeni yazılı.
- **Üst şerit:** Dosya seçici + Dosya işlemleri + sayfa başlığı; global
  durum (kayıt, sürüm, ayarlar, yardım) sağda. Notlar ve geri al çıkar.
- **Durum çubuğu:** yalnız dosya kapsamlı (dosya no, teslim, kayıt/bölüm/
  denetim); model ve depolama Ayarlar’a.
- **Dosya menüsü:** duruma duyarlı; S0’da yalnız yeni/paketten yükle.
- **Örnek dosyalar:** Özet hızlı erişimden çıkar; **Yardım → Örnekler**.
- **Ray:** sıra akışa göre (Dosya → Deliller → İnceleme → Rapor); S0’da
  yalnız Başlangıç + Süreç + Ayarlar.

**Test:** `tools/duzen-testi.mjs` tek ev matrisi; `#startQueueBtn` yalnız
İnceleme’de; `#openTextsBtn` yalnız Rapor’da; `#notebookBtn` yalnız Dosya’da;
`akis-denetimi --kati` 0 kalır.

---

## 5. v2.520 — Görev akışı ve yönlendirme (TAMAMLANDI)

**Hedef:** Her ekranda “sıradaki adım” görünür; bilirkişi sırayı bilir.

- `nextStep(c)` kartı: Özet, Dosya, Deliller, İnceleme, Rapor başlıklarında.
- Dosya oluşturma: tek form + **“Kaydet ve devam et”**; kaydettikten sonra
  Deliller’e yönlendir.
- Süreç haritası: “ŞİMDİ” kartı `nextStep` ile aynı kaynaktan; tıklama
  yalnız ilgili ekrana **bağlantı** verir, form açmaz.
- Boş durumlar: tek birincil eylem + neden.
- **Akış testi:** `tools/akis-akis-testi.mjs` S0→S5 adımlarını temiz profilde
  yürür; her adımda birincil düğme görünür ve çalışır.
- **Tıklama yolu:** dosya oluşturma ≤ 3, delil ekleme ≤ 2, incelemeye başlama ≤ 3.

---

## 6. v2.520 — Görsel sadeleştirme

- Dosya formu: gereksiz textarea’lar, bölüm yoğunluğu, tek ekran hedefi.
- Üst şerit ve durum çubuğu: tek satır, taşma yok, dört genişlik.
- Deliller/İnceleme boş panelleri: yönlendirici boş durum.
- `ui-denetim` 24 hücre 0 bulgu; `tasarim-testi` yeşil.

---

## 7. v2.521 — Regresyon kapısı

- 24 hücre × klavye × tema × durumlar; ekran görüntüleri.
- `bash tools/test.sh`, `akis-denetimi --kati` 0, `ui-denetim` 0,
  `rapor-tutarlilik` değişmeden.
- Kullanıcı onayı; sürüm notu + devir notu.

---

## 8. Dosya / fonksiyon haritası

| Dosya | Değişecek yer |
|---|---|
| `assets/app.js` | `loadState`, `ensureActiveCase`/`createCase`, `freshCase`, `renderCaseSelect`, `renderStatusBar`, `renderUsage`, `renderOverview`, `renderCasePage`, `renderEvidencePage`, `renderReviewPage`, `renderReport`, `renderProcess`, `caseDisplayName`, `reportNoFor`, `reportReadiness`, `makeUdf`, `makeDocx`, `runQueue`, `setNotebookDrawer`, `undoLast` |
| `index.html` | Üst şerit, ray, durum çubuğu, Ayarlar sekmeleri, toplu çözümleme paneli, notlar düğmesi |
| `assets/views.js` | Görünüm sırası/etiketleri; S0’da görünürlük |
| `assets/commands.js` | Komut durumu (`when`) ve etiketler |
| `assets/schema.js` | **Değişmez** (mevcut `status`, `report.date` alanları yeterli) |
| `tools/akis-denetimi.mjs` | S0 kapısı; `--kati` hedefi 0 |
| `tools/birim-testleri.mjs` | Yeni saf fonksiyonlar + `loadState` davranışı |
| `tools/duzen-testi.mjs` | Tek ev matrisi |
| `tools/tasarim-testi.mjs` | Etiket/boş durum kontrolleri |
| `tools/ui-denetim.mjs` | 24 hücre; yeni S0 görünümü |

---

## 9. Riskler ve geri dönüş

| Risk | Azaltma |
|---|---|
| `ensureActiveCase` kaldırılınca çağrı yerleri kırılır | `currentCase()` + `caseGate`; her görünümde erken çıkış; birim testleri |
| Boş dosya artık kaydedilmez; eski boş dosyalar | Göç: `isEmptyCase` dosyalar yüklenirken atlanır veya “Taslak” olarak işaretlenir; veri kaybı yok |
| Rapor çıktısı kapanınca testler kırılır | Testlerde en az kimlikli dosya oluştur; çıktı kapısı testi ayrı |
| Ayarlar’dan kuyruk taşınınca olay bağı kopar | `#startQueueBtn` kimliği korunur; yalnız DOM yeri değişir |
| Notlar taşınınca Alt+N kırılır | `#notebookBtn` kimliği korunur |
| Görünür tasarım değişir | v2.517–v2.519’da görünür tasarım minimum; v2.520’de ölçülü |

---

## 10. Yeni oturum kontrol listesi

- [ ] `bash tools/test.sh` yeşil.
- [ ] `node tools/akis-denetimi.mjs --kati` → 17 bulgu (taban).
- [ ] `docs/KULLANICI_AKISI_DENETIMI.md` + bu plan okundu.
- [ ] v2.517 için **önce kıran testler** yazıldı.
- [ ] `caseState`/`caseGate`/`nextStep` saf fonksiyonları eklendi.
- [ ] `loadState` boş depoda dosya oluşturmuyor.
- [ ] S0 landing + kabuk temizliği.
- [ ] `akis-denetimi --kati` 0.
- [ ] `ui-denetim` 0; `rapor-tutarlilik` değişmedi.
- [ ] Sürüm zinciri (APP_VERSION, CHANGELOG, YOL, index 5 `?v=`, version.json).
- [ ] Commit + push + canlı doğrulama.
- [ ] v2.518’e geçmeden v2.517 kullanıcı onayı.

---

## 11. Karar bekleyen sorular (v2.517 öncesi)

1. İlk açılış karşılama ekranı mı, doğrudan yeni dosya formu mu?
2. Dosya oluşturma açık “Kaydet ve devam et” mi, otomatik taslak mı?
3. Süreç ana rehber mi, yardım altında ikincil mi?
4. Rapor çıktısı engel varken kapalı mı, “Taslak” onayıyla açık mı?
5. Örnek dosyalar Yardım altında mı?
6. Notlar dosya kapsamlı mı?
7. Standart sözcük “Dosya” mı?

Bu sorular yanıtlanmadan v2.517 uygulanmaz.
