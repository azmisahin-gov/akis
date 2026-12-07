# Görsel / Video / Belge Bağlamı — Nihai Plan

> **Durum: v2.670’te uygulandı** (delil resimleri + kayıt videosu karesi + boyut/künye denetimi). Belge sayfası (v2.671) ve EK-N cilası (v2.672) bekliyor. Tarih: 2026-12-07.
> Bu belge, `docs/GORSEL_VIDEO_DELIL_NOTU.md` düşünce notunun karara bağlanmış
> uygulama planıdır. Kesin hukuki görüş değildir; mevzuat/standart künyesi
> doğrulanmadan rapora ve ürüne yazılmaz.

## 0. Kısa karar

1. **Ana raporun üstüne “görsel + ses” konmaz.** Rapor kâğıt çıktıdır; UDF/DOCX
   içinde çalışan ses güvenilir değildir ve üç çıktı eşitliği bozulur.
2. Görsel bağlam **isteğe bağlı bir rapor bölümü** olarak eklenir; **varsayılan
   kapalıdır**. Bölüm anahtarı: `visualContext`.
3. Aynı bölüm, mevcut **“bölümü belge ekine taşı”** özelliğiyle **EK-N**’ye
   taşınabilir. Yeni bir ek türü açılmaz; `letterAnnexes` içindeki `sections`
   türü kullanılır. Böylece “bölüm mü, ek mi?” sorusunun cevabı:
   **tek uygulama = bölüm; kullanıcı isterse mevcut özellikle EK-N’ye taşır.**
4. Ses kaydı rapora gömülmez; raporda **kaynak dosya + SHA-256 + zaman aralığı**
   yazılır. Ses zaten delil paketindedir.
5. Görüntü içeriği **incelenmez**. Kişi, nesne, olay, kimlik, montaj veya
   manipülasyon değerlendirmesi yapılmaz. Bölüm metni bunu açıkça söyler.
6. Görüntü değerlendirmesi isteniyorsa **56.11 / 18.06 uzmanı** veya merciden
   **yazılı kapsam netleştirmesi** gerekir. 56.12 raporu buna dönüştürülmez.
7. Otomatik kare alma ve otomatik rapora ekleme yoktur. Her görsel açık kullanıcı
   eylemiyle eklenir; rapora girmesi ayrıca açılır.
8. İlk uygulama **delil paketindeki resim + video karesi** ile sınırlıdır. PDF/Word/Excel
   sayfa görüntüsü ikinci aşamadır.

## 1. Kapsam ve sınırlar

### 1.1 56.12 sınırı

- 56.12: ses kayıtlarının metin hâline dönüştürülmesi.
- 56.11: adli ses ve görüntü inceleme/çözümlemeleri.
- 18.06: görüntü, ses, sinyal, grafik işleme ve analizi.
- Video dosyalarından yalnız **ses kanalı** çözümlenir; resimler yalnız
  envanterde listelenir. Mevcut rapor da bunu yazar:
  - `videoAudioNote`: “... yalnızca ses kanalı çözümlenmiştir; görüntü
    incelenmemiştir.”
  - `scopeVideoNote`: “... görüntü akışı incelenmemiştir.”
  - `scopeImageNote`: resimlerin görsel içerikleri incelenmemiştir.
- Görsel bağlam bölümü açılırsa bu cümleler **çelişki üretmeyecek** biçimde
  koşullu güncellenir: “görüntü içeriği teknik incelemeye tabi tutulmamıştır;
  yalnız bağlam kareleri alınmıştır.”

### 1.2 Yetki ve usul

- Görevlendirmede video/görüntü açıkça yoksa bilirkişi kendi kendine kapsam
  genişletmez; merciden yazılı netleştirme ister.
- 6754 m. 3/6 ve Bilirkişilik Yönetmeliği m. 51: kapsam ve sorular yazılı olmalı.
- Yönetmelik m. 11/2 ve 53/1: iş uzmanlık alanına girmiyorsa en geç bir hafta
  içinde mercie bildirim.
- SEGBİS kaydı varsa 56.12 tanımındaki istisna nedeniyle kapsam merciden
  netleştirilir.

### 1.3 Kişisel veri

- Karelerde yüz, plaka, belge, ekran, ev/ofis görüntüsü kişisel veri olabilir.
- Amaçla sınırlılık, veri minimizasyonu, saklama/güvenlik ve gerekirse
  maskeleme gerekir. Uygulamada otomatik maskeleme yoktur.
- Maskeleme yapılırsa görselde ve raporda açıkça yazılır; sessiz değiştirme
  yapılmaz.

### 1.4 Delil bütünlüğü

- Orijinal video/resim/belge **değiştirilmez**.
- Kare/sayfa görüntüsü **türetilmiş** kayıttır; kaynak dosya SHA-256’sı, kare
  zamanı/sayfa no, kare alma yöntemi ve karenin SHA-256’sı kaydedilir.
- Rapora girecek görselde kaynak hash’i veya kare hash’i yoksa **rapora
  alınmaz**; sessizce eklenmez.

## 2. Ürün kararı: bölüm mü, ek mi?

**Karar: yeni isteğe bağlı bölüm + mevcut ek taşıma.**

- Yeni bölüm: `visualContext`
- Başlık: `KAYIT ORTAMINA İLİŞKİN GÖRSEL BAĞLAM`
- Kısa etiket: `Görsel bağlam`
- Varsayılan: **kapalı** (`def: false`)
- Grup: `evidence`
- Sıra: `integrity` ile `findings` arasında (kaynak/bütünlük bilgisinden sonra,
  deşifre bulgularından önce). Kullanıcı sırayı değiştirebilir.
- Numara: açıkken türetilir; kapalıyken numara tüketmez.
- “Sade rapor” ve “Dengeli rapor” hazır düzenlerinde **kapalı** kalır; “Tam
  rapor”da kullanıcı açıkça açarsa girer.
- Bölüm, mevcut “Rapora al / EK-N’ye taşı” mekanizmasıyla belge ekine taşınabilir.
  Taşınınca raporda çizilmez; yalnız EK-N’de bulunur (tek sahip kuralı).

Bu karar, “her kaydın üst bölümüne görsel” isteğini şu şekilde karşılar: bölüm
içinde **her kayıt için ayrı alt blok** açılır; görseller o kaydın bloğunun
başında gösterilir. Ana raporun en üstüne ayrı bir görsel katmanı eklenmez.

## 3. Veri modeli

### 3.1 Yeni alan

`case.visuals[]` — dosya düzeyinde türetilmiş görsel kayıtları:

| Alan | Tip | Açıklama |
|---|---|---|
| `id` | string | Kalıcı kimlik |
| `materialId` | string | Görselin bağlandığı kayıt (KAYIT-xx); boşsa “Genel” |
| `sourceMaterialId` | string | Görselin alındığı dosya (video/resim/belge) |
| `kind` | kod | `video-frame` · `image` · `document-page` |
| `sourceFileName` | string | Kaynak dosya adı |
| `sourceSha256` | string | Kaynak dosyanın SHA-256’sı |
| `atSec` | number | Video karesi zamanı (sn); diğerlerinde boş |
| `pageNo` | number | Belge sayfası; diğerlerinde boş |
| `mimeType` | string | Görsel türü |
| `width` / `height` | number | Görsel ölçüsü |
| `sizeBytes` | number | Görsel boyutu |
| `sha256` | string | Türetilmiş görselin SHA-256’sı |
| `method` | string | Kare alma / sayfa görüntüsü yöntemi |
| `capturedAt` | ISO string | Alma zamanı |
| `capturedBy` | string | Alan kişi (oturumdaki editör) |
| `caption` | string | Kısa açıklama; rapora girer |
| `redacted` | boolean | Maskeleme uygulandı mı |
| `redactionNote` | string | Maskeleme notu |
| `includeInReport` | boolean | Rapora girsin mi; **varsayılan false** |
| `order` | number | Kayıt içi sıra |

### 3.2 Normalize ve göç

- `emptyCase()` → `visuals: []`
- `normalizeCase()` → `visuals` dizisini `normalizeVisual()` ile temizler;
  bilinmeyen alan korunur.
- `normalizeVisual()` → kimlik yoksa üretir; `includeInReport` varsayılan false;
  `redacted` varsayılan false; hash’ler normalize edilir.
- `isEmptyCase()` → yalnız görsel kaydı olan dosya **boş sayılmaz**.
- `mergeCases()` → `id` ile birleştirir; aynı id’de farklı `sha256`, `caption`
  veya `sourceSha256` sessizce ezilmez; `conflicts[]` olarak bildirilir.
- `SCHEMA_VERSION` gerekmedikçe artırılmaz; alan isteğe bağlı ve geriye uyumlu.
- Eski `.akis` dosyalarında `visuals` yoksa boş dizi olur; veri kaybı olmaz.

### 3.3 Depolama ve paket

- Görsel blob’ları `storage` adaptörü üzerinden IndexedDB’de tutulur.
- `.akis` paketine `visuals/<id>.<ext>` olarak girer; `case.json` içinde künye
  bulunur.
- Paket manifestine görselin SHA-256’sı ve boyutu yazılır.
- Görsel silinirse blob ve künye birlikte silinir; işlem günlüğüne yazılır.
- Depolama hatası sessiz kalmaz; kullanıcı “Yeniden dene” görür.

### 3.4 İşlem günlüğü

`logEvent(m, 'Görsel bağlam eklendi', ...)` benzeri kayıtlar; kaynak dosya,
zaman/sayfa, kare hash’i ve kim tarafından eklendiği yazılır. Görsel silme ve
rapora dahil etme değişikliği de günlüğe girer.

## 4. Çalışma ortamı — v2.670

Amaç: bilirkişi inceleme sırasında videoyu/resmi görebilsin, kare alabilsin;
**rapor değişmesin**.

### 4.1 Arayüz

- Deliller / İnceleme ekranında seçili kayıt için **medya görüntüleyici**.
- Video: oynat/duraklat, zaman çubuğu, geçerli zaman kodu.
- **“Kare al”** düğmesi: geçerli andaki kareyi PNG olarak yakalar.
- **Delil paketindeki resimler**: “Bu kayda ekle” ile bağlanır.
- Önizleme + açıklama alanı + “Rapora ekle” anahtarı (varsayılan kapalı).
- Maskeleme uyarısı: yüz/plaka/belge görünüyorsa kullanıcıya hatırlatma.
- Görsel listesi: küçük resim, kaynak, zaman, hash kısa gösterimi, sil.
- Klavye ve dokunma yolları; sürükle-bırak tek yol değil.

### 4.2 Teknik

- Video `blob:` URL ile `<video>` içinde açılır; tüm dosya belleğe alınmaz.
- Kare: `canvas.drawImage(video, ...)` → `canvas.toBlob('image/png')`.
- Görsel: `createImageBitmap` ile ölçü okunur; blob saklanır.
- SHA-256: `crypto.subtle.digest`; hata olursa kayıt yapılmaz.
- Desteklenmeyen codec: açık hata + “ekran görüntüsü/resim dosyası ekle” önerisi.
- Ağır iş yazma yolunda yapılmaz; kare alma açık kullanıcı eylemindedir.
- Otomatik kare alma, otomatik rapora ekleme, otomatik maskeleme yok.

### 4.3 Rapor değişmezliği

- v2.670’te `REPORT_TEXT`, bölüm sırası, üç çıktı ve `schema.js` rapor üretimi
  değişmez; yalnız çalışma ortamı ve veri modeli eklenir.
- `rapor-tutarlilik-testi` değişmeden yeşil kalmalıdır.

## 5. Rapor bölümü — v2.670

### 5.1 Bölüm tanımı

```js
{ key: 'visualContext', def: false, group: 'evidence',
  title: 'KAYIT ORTAMINA İLİŞKİN GÖRSEL BAĞLAM' }
```

- `REPORT_SECTION_DEFS` ve `REPORT_BODY_ORDER` içine eklenir.
- `REPORT_SECTION_KEYS` otomatik güncellenir.
- `REPORT_TEXT.visualContextIntro` eklenir.
- `renderReport`, `docxXml`, `udfDocument` aynı bölüm modelini kullanır.

### 5.2 Bölüm içeriği

- Bölüm başında tek paragraf uyarı (`visualContextIntro`).
- **Görsel boyutu:** çok küçük dörtlü / küçük üçlü / orta ikili / büyük tek / tam sayfa; en-boy oranı korunur, kırpma yok. Tam sayfada her kare ayrı sayfaya alınır.
- **Gösterilecek bilgiler:** açıklama, kaynak, zaman/sayfa, yöntem, SHA-256, maskeleme notu tek tek açılıp kapatılır.
- Her kayıt için alt başlık: `KAYIT-01` + varsa etiket.
- Kayıt bloğunun başında görsel(ler); her görselde:
  - görsel,
  - açıklama,
  - kaynak dosya adı,
  - zaman kodu / sayfa no,
  - kaynak SHA-256 ve görsel SHA-256 (küçük, monospace),
  - yöntem,
  - maskeleme notu (varsa).
- Görseli olmayan kayıt için blok açılmaz.
- Hiç görsel yoksa bölüm çizilmez; “görsel yok” gibi uydurma satır yazılmaz.
- Bağlanmamış görseller “Genel” bloğunda gösterilir.

### 5.3 Metin

`visualContextIntro`:

> “Bu bölüm, inceleme konusu ses kayıtlarının alındığı ortamın bağlamını
> göstermek amacıyla, video içeriği bulunan kayıtlardan alınan temsilî kareleri
> içerir. Kareler; kaynak dosya adı, kaynak dosyanın SHA-256 özeti, kare zamanı,
> kare alma yöntemi ve karenin SHA-256 özetiyle birlikte verilmiştir. Bu kareler
> üzerinden kişi, nesne, olay, kimlik veya montaj değerlendirmesi yapılmamıştır;
> görüntü içeriği 56.12 kapsamında teknik incelemeye tabi tutulmamıştır.”

Ek not (koşullu):

> “Görseller yalnızca bağlam içindir; delil değerlendirmesi değildir. Orijinal
> video/resim/belge dosyaları değiştirilmemiştir.”

### 5.4 Koşullu mevcut metinler

- Görsel bağlam bölümü açıksa `videoAudioNote` ve `scopeVideoNote` şu şekilde
  güncellenir: “... görüntü içeriği teknik incelemeye tabi tutulmamıştır; yalnız
  bağlam kareleri alınmıştır.”
- `scopeImageNote` sonuna: “Bazı resimler yalnızca bağlam amacıyla gösterilmiştir;
  görsel içerik incelemesi yapılmamıştır.”
- Bölüm kapalıysa mevcut metinler aynen kalır.

### 5.5 Gerekçeli sonuç

- “Görsel eklenmiştir” cümlesi **gerekçeli sonuca yazılmaz**; bu bir yöntem/ek
  beyanıdır.
- Gerekirse yöntem veya ek bölümünde tek cümle:
  “Görsel bağlam kayıtları EK-N’de sunulmuştur; görüntü içeriği incelenmemiştir.”
- Sonuç, yalnız teknik bulguları ve gerekçeleri anlatır.

## 6. Belge sayfası — v2.671

- PDF/Word/Excel sayfası **görüntü olarak** eklenebilir; sayfa no zorunlu.
- Belgeden tek tek resim çıkarma önerilmez; bağlam kaybolur.
- PDF görüntüleme/rendering için ayrı bir görüntüleyici gerekir; v1’de yoksa
  kullanıcı sayfayı PNG olarak dışa aktarıp delil resmi olarak pakete ekler.
- Excel’i görüntüye çevirmek ayrı iştir; önce PDF’e dışa aktarma önerilir.
- Belge içeriği “incelenmiş” gibi sunulmaz; belge incelemesi ayrı uzmanlık alanıdır.

## 7. Ayrı ek (EK-N) — mevcut özellik (v2.670)

- Yeni `kind` gerekmez. `letterAnnexes` içindeki `sections` türü kullanılır.
- Bölüm EK-N’ye taşınınca:
  - raporda çizilmez,
  - yalnız EK-N belgesinde bulunur,
  - üst yazı ek listesinde görünür,
  - aynı içerik iki yerde basılmaz.
- Test: bölüm hem raporda hem ekte görünmemeli; EK numarası bitişik olmalı.
- Kullanıcı isterse bölümü raporda bırakır; isterse EK-N’ye taşır. Karar bilirkişide.

## 8. Üç çıktı ve tasarım

- HTML: `<figure><img>` + `<figcaption>`.
- DOCX: görsel ilişkisi + açıklama; `docxGraphImage` desenine benzer.
- UDF: `<image imageData>`; konuşmacı grafiğinde kullanılan yol.
- Üç çıktıda **aynı görsel baytları** ve **aynı açıklama/kaynak metni**.
- Görsel kırpılmaz; genişliğe sığdırılır; gerekirse kendi sayfasına alınır.
- Alt metin/erişilebilir ad; yazdırmada `page-break-inside: avoid`.
- Küçük hash satırı 8–9 punto; açıklama 9–10 punto; gövde standardı bozulmaz.
- UDF/DOCX gerçek editörde görünürlük testi; başarısızsa sessizce atlanmaz,
  dışa aktarma durur ve neden görünür.

## 9. Testler ve kabul ölçütleri

### 9.1 Birim/şema

- `emptyCase` → `visuals: []`.
- `normalizeVisual` → varsayılanlar, hash normalizasyonu, bilinmeyen alan.
- `isEmptyCase` → yalnız görsel varken dosya boş değil.
- `mergeCases` → id ile birleşme; çakışma bildirimi.
- Yeni bölüm `REPORT_SECTION_DEFS`/`REPORT_BODY_ORDER` içinde; varsayılan kapalı.

### 9.2 Rapor tutarlılığı

- Bölüm kapalıyken üç çıktıda yok; numara boşluğu yok.
- Bölüm açıkken üç çıktıda aynı açıklama/kaynak metni ve aynı görsel.
- Görsel yokken bölüm çizilmez.
- Kaynak hash/kare hash yoksa rapora alınmaz.
- Bölüm EK-N’ye taşınınca raporda yok, ekte var.
- Görsel kırpılmıyor; sayfa taşması yok.

### 9.3 Akış/UI

- Video açılır, zaman çubuğu çalışır, “Kare al” görsel üretir.
- Delil resmi bağlama, video karesi alma, açıklama, silme, geri alma.
- Desteklenmeyen codec/depolama hatası görünür.
- Otomatik rapora ekleme yok; “Rapora ekle” varsayılan kapalı.
- 1440/1024/720/414/390/360 genişliklerde taşma/kırpma yok.
- Klavye ve dokunma yolları; odak görünürlüğü.

### 9.4 Kapılar

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --kati
```

- Üç çıktı testi değişmeden yeşil.
- Yeni bölüm nedeniyle 27 → **28 kayıt** sayısı; README/OZELLIKLER/AGENTS/
  DEVIR/METIN_ENVANTERI ve `surum-testi` birlikte güncellenir.
- Gerçek UYAP Editör’de görsel görünürlüğü kullanıcı doğrulamasıdır; otomatik
  test bunu kanıtlamaz.

## 10. Sürüm sırası (öneri)

| Sürüm | İş | Rapor etkisi |
|---|---|---|
| **v2.670** | Delil resimleri + kayıt videosu karesi; iki sütun + kayar liste; boyut dörtlü/üçlü/ikili/tek/tam sayfa; künye alanları aç/kapat; paket taşıma | **Uygulandı** |
| **v2.671** | Belge sayfası görüntüsü (PDF/Word; Excel ayrı) | Yeni görsel türü |
| **v2.672** | EK-N cilası, gerçek UYAP/print doğrulaması, yardım/örnek | Ek çıktısı |

Her sürüm tek konu; kullanıcı onayı olmadan başlanmaz. Sürüm zinciri
(`APP_VERSION`, `CHANGELOG`, `YOL_HARITASI`, `index.html` beş `?v=`,
`version.json`, `AGENTS.md`, `DEVIR_NOTU`, `YENI_OTURUM_TALIMATI`) birlikte
güncellenir.

## 11. Bilirkişiye bırakılanlar

Uygulama karar vermez; yalnız araç ve uyarı verir:

- Görsel bağlam bölümünü açmak/açmamak.
- Bölümü raporda bırakmak veya EK-N’ye taşımak.
- Hangi kaydın hangi karesini seçmek; seçim ölçütü.
- Yüz/plaka/belge için maskeleme gerekip gerekmediği.
- Kareyi “bağlam” mı “delil” mi sayacağı.
- Görüntü değerlendirmesi için 56.11/18.06 uzmanı veya merciden kapsam
  netleştirmesi isteyip istemeyeceği.
- Raporda görselle ilgili yazılacak uzman cümlesi (uygulama metin üretmez).

## 12. Diğer açık konular — nihai öneri

| Öncelik | Konu | Karar/Öneri | Not |
|---|---|---|---|
| P0 | Görsel/video/belge bağlamı | Bu plan | Önce çalışma ortamı, sonra bölüm |
| P1 | Gerçek cihaz doğrulaması | iPhone/Android PWA, dokunma, çevrimdışı, uzun kayıt | Kabul kapısı ayrı |
| P2 | Hazır düzen sadeleştirmesi | Tek “Hazır düzen” listesi + Uygula + “Varsayılana dön” + “Düzen: Dengeli/Özel” etiketi | 3+1 mi, 2 mi kullanıcı kararı |
| P3 | Ses seviyesi bölümü | Destek ölçüm; **varsayılan kapalı** önerilir | Kullanıcı isterse açar |
| P4 | Kamuya açık anonim özet | Ayrı çıktı; güçlü redaksiyon; hukuki teyit | Düzen ≠ anonimleştirme |
| P5 | Bulgular ayarları | Kullanıcı isteğiyle bekletiliyor | Kayıt kayıt özelleştirme |
| P6 | Tablo/sütun tam özelleştirme | Kısmen yapıldı; kalan sürükle-bırak/profil | Ayrı sürüm |
| P7 | Tauri/masaüstü | Ertelendi | Web UI turu kapandı |

## 13. Riskler ve geri dönüş

- **Kapsam riski:** Görsel bölüm 56.12 dışına çıkabilir. Önlem: varsayılan kapalı,
  açık uyarı, görüntü değerlendirmesi yok, merciden kapsam netleştirmesi.
- **Delil riski:** Kare türetilmiş kayıttır. Önlem: kaynak hash + kare hash +
  zaman + yöntem; orijinal değişmez.
- **KVKK riski:** Yüz/plaka/belge. Önlem: uyarı, maskeleme notu, varsayılan
  rapora ekleme kapalı.
- **Teknik risk:** UDF/DOCX görsel uyumu. Önlem: PNG, ölçekleme, gerçek editör
  testi; başarısızsa dışa aktarma durur, sessiz atlama yok.
- **Geri dönüş:** Bölüm kapatılır; veri silinmez. Görsel bağlam özelliği
  kullanılmazsa mevcut “yalnız ses” davranışı aynen kalır.

## 14. Kaynaklar

- `docs/GORSEL_VIDEO_DELIL_NOTU.md` — düşünce notu ve seçenekler.
- `docs/BILIRKISILIK_CERCEVESI.md` — 56.12/56.11/18.06 sınırı, SEGBİS, rapor
  sınırları.
- `docs/DELIL_EDINME.md` — Tier 1, SHA-256, orijinalin korunması.
- `docs/UST_YAZI_STANDARDI.md` — EK-1/EK-2, `sections` ekleri, `file` türü
  desteğinin olmaması.
- `docs/BELGE_TASARIM_STANDARDI.md` — UDF/DOCX sayfa ve punto standardı.
- `docs/METIN_ENVANTERI.md` — `videoAudioNote`, `scopeVideoNote`,
  `scopeImageNote`.
- `docs/BAKANLIK_UYUM_MATRISI.md` — 32 ilke; özellikle #9, #10, #16, #17, #20.
- `docs/GELECEK_PLANI.md` — madde 10.
