# AKİS — Kurumsal Belge Tasarım Standardı (v2.412)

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

## 3. Kapak ve ön bilgi

**v2.411–v2.412 — ayrı kapak, künye, kısa özet ve içindekiler YOKTUR.** Rapor
doğrudan **1. bölümle** (görevlendirme, incelemenin konusu ve sınırları) başlar.
Bilirkişi adı, unvanı, sicil no, uzmanlık alanı ve tarafsızlık beyanı **imza
bloğunda**; rapor no ve tarih üst/alt bilgide durur. Böylece bilgi kaybı olmaz.

## 4. Bilirkişi kimliği ve beyan (imza bloğu)

Raporun sonunda sağa yaslı imza bloğu: `Ad SOYADI` · unvan · `Bilirkişilik Sicil
No` · `UZMANLIK ALANI` · `TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI` (varsa) ·
`İmza`. Boş alan satır üretmez. İmza bloğu **varsayılan açıktır**; kullanıcı
kapatabilir.

## 5. Tablolar ve bölüm başlıkları

- Bölüm başlığı: arka plansız, kalın, ince alt çizgi; sol vurgu çubuğu yok.
- Tablo (varsayılan **nötr gri**): açık gri başlık, koyu kalın başlık metni,
  ince açık gri çizgiler, beyaz gövde. Koyu mavi büyük dolgu yok.
- Durum metinleri (Onaylandı/Anlaşılmadı/Belirsiz okuma) görünür kalır; anlam
  renge bağlı değildir.

## 6. Kullanıcı tercihleri (Rapor → Ayarlar → Biçim)

| Tercih | Varsayılan | Alternatif |
|---|---|---|
| Tablo görünümü | Nötr gri | Koyu mavi (klasik) |

Tercih yalnız **görsel**dir; içerik, denetim durumları ve hesaplar değişmez.
`case.report.format.tableTheme` alanında saklanır.

## 7. Dürüst sınırlar

- **UDF** üst/alt bilgi ve sayfa numarası: şemada doğrulanmış alan yok; eklenmedi.
- **HTML yazdırma** sayfa numarası `@page` margin box'larına dayanır (Chrome/Edge).
  Desteklemeyen tarayıcıda numara görünmez; uygulama **uydurma numara yazmaz**.
- DOCX/HTML/UDF sayfa kırılımları aynı olmak zorunda değildir; bilgi hiyerarşisi
  ve görünüm dili ortaktır.


## 8. UDF aralık ve punto (v2.535)

Resmî Bakanlık UDF şablonu paragraflarda `SpaceAbove` / `SpaceBelow` ve
`LineSpacing="0.08"` kullanır. AKİS UDF üretimi bu öznitelikleri kullanır;
`SpaceBefore/SpaceAfter` + `LineSpacing=1.15` UYAP editöründe fazla aralık
üretiyordu.

| Öğe | UDF | DOCX |
|---|---|---|
| Gövde | 11 pt | 11 pt |
| Ana bölüm başlığı | 12 pt | 12 pt (Heading1) |
| Alt başlık | 10 pt | 10 pt (Heading2) |
| Tablo hücresi | 9 pt | 9 pt |
| Kapak başlığı | 22 pt | 22 pt |
| İçindekiler | 10.5 pt | 10.5 pt |
| Satır aralığı | 0.08 (UDF ölçeği) | 1.25 satır |

Üst yazı ve Bakanlık yazıları aynı UDF paragraf üreticisini kullanır. UYAP
editöründe son görünüm yine kontrol edilmelidir; UDF sayfa kırılımı DOCX ile
birebir aynı olmak zorunda değildir.
