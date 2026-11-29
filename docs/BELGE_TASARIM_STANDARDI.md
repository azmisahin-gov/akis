# AKİS — Kurumsal Belge Tasarım Standardı (v2.411)

Bu belge, AKİS'in **56.12 ve diğer uzmanlık raporları** için **kurumsal varsayılan
belge tasarımını** tanımlar. Mevzuatın zorunlu kıldığı tek tip şablon değildir;
bilirkişinin kullandığı varsayılan görsel dildir. **İçerik, bölüm sırası ve
hesaplar değişmez.**

## 1. Üst bilgi

A4 dikey, tüm sayfalarda (yalnız **ana rapor**):

- Sol: `BİLİRKİŞİ RAPORU` (rapor türü başlığı).
- Sağ: `RAPOR NO: {rapor numarası}` (ör. `R-2026-A1B2C3`; yoksa boş).
- Orta: boş. İnce gri ayırıcı çizgi. 8–9 punto, koyu gri. Logo/ürün adı/sürüm yok.
- **Dosya No üst bilgide YOKTUR (v2.410).** Mahkemenin dosya numarası kapakta ve
  künyede durur.

DOCX: `header1.xml` (2 sütun, `BFC7CF` çizgi). HTML yazdırma: `@page { @top-left/@top-right }`.

## 2. Alt bilgi

- Sol: `RAPOR TARİHİ: {gg.aa.yyyy}` (dosyadaki rapor tarihinden; yoksa boş).
- Sağ: `Sayfa {PAGE} / {NUMPAGES}` — **gerçek** sayfa numarası; ilk sayfa 1.
- Orta: boş. 8–9 punto, koyu gri, ince çizgi.
- **56.12 uzmanlık alanı alt bilgide YOKTUR (v2.410).** Uzmanlık alanı kapakta
  ve künyede durur.

DOCX: `PAGE`/`NUMPAGES` alanları + `w:pgNumType w:start="1"`.
HTML yazdırma: `counter(page)` / `counter(pages)` (Chrome/Edge 131+; uydurma yok).
UDF: **şemada doğrulanmış üst/alt bilgi ve sayfa numarası alanı yok**; statik metinle
taklit edilmez. UYAP editöründe gerçek sonuç kontrol edilmelidir.

**Tek kaynak:** `reportChrome(c)` — dört köşenin metni buradan gelir. Ekran üst
şeridi ve belge sonu alt şeridi aynı değeri gösterir; yazdırmada akış şeritleri
gizlenir, köşeleri `@page` yazar. **Üst yazı** kendi standardını korur
(`Dosya No` · `ÜST YAZI` · uzmanlık · sayfa).

## 3. Kapak

**v2.411 — ayrı kapak başlık bloğu YOKTUR.** Rapor, dört köşe üst bilgi ve
`RAPOR KÜNYESİ` bölümüyle başlar. Eski `T.C.` · mahkeme · `ADLİ VE
KRİMİNALİSTİK İNCELEMELER` · `BİLİRKİŞİ RAPORU` · uzmanlık · parantezli not
bloğu basılmaz. Bu bilgiler kaybolmaz: rapor türü ve rapor no üst bilgide;
mahkeme, dosya no, uzmanlık alanı ve tarafsızlık beyanı künyede durur.

## 4. Rapor künyesi

İki sütunlu sade yerleşim (varsayılan): kısa alanlar eşleşir, uzun alanlar tam
genişlikte (etiket üstte, değer altta). Etiket küçük/gri/büyük harf; değer koyu.
Dikey bölme, renkli hücre, kart, yuvarlatılmış köşe, gölge yok.

- Eşleşenler: dosya no/görevlendirme tarihi · görevlendiren merci/rapor tarihi ·
  bilirkişi adı/sicil no · davacı/davalı · dava tarihi/inceleme tarihi ·
  verilen süre/son teslim tarihi.
- Tam genişlik: vekiller, dava konusu, uzmanlık alanı, tarafsızlık beyanı ve
  eşleşmeyen diğer alanlar.
- Boş alan satır üretmez; mevcut künye bilgilerinin hiçbiri kaybolmaz.
- "İncelemenin konusu" §1'de tek yerde kalır (v2.354 kuralı); künyede yinelenmez.

## 5. Tablolar ve bölüm başlıkları

- Bölüm başlığı: arka plansız, kalın, ince alt çizgi; sol vurgu çubuğu yok.
- Tablo (varsayılan **nötr gri**): açık gri başlık, koyu kalın başlık metni,
  ince açık gri çizgiler, beyaz gövde. Koyu mavi büyük dolgu yok.
- Durum metinleri (Onaylandı/Anlaşılmadı/Belirsiz okuma) görünür kalır; anlam
  renge bağlı değildir.

## 6. Kullanıcı tercihleri (Rapor → Ayarlar → Biçim)

| Tercih | Varsayılan | Alternatif |
|---|---|---|
| Künye düzeni | İki sütunlu sade | Klasik tablo |
| Tablo görünümü | Nötr gri | Koyu mavi (klasik) |

Tercihler yalnız **görsel**dir; içerik, denetim durumları ve hesaplar değişmez.
`case.report.format.coverFields` / `tableTheme` alanında saklanır.

## 7. Dürüst sınırlar

- **UDF** üst/alt bilgi ve sayfa numarası: şemada doğrulanmış alan yok; eklenmedi.
- **HTML yazdırma** sayfa numarası `@page` margin box'larına dayanır (Chrome/Edge).
  Desteklemeyen tarayıcıda numara görünmez; uygulama **uydurma numara yazmaz**.
- DOCX/HTML/UDF sayfa kırılımları aynı olmak zorunda değildir; bilgi hiyerarşisi
  ve görünüm dili ortaktır.
