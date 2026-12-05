# Sıradaki Plan — v2.401 → v2.406
> **SIRADAKİ (v2.437):** `assignment` (#4) → `signature` (#27), sırayla ve atlamadan.
> Her bölüm: açık/kapalı/veri yok hâli, üç çıktı eşitliği, başlık, içerik, tekrar,
> sıra/numara, sayfa/tasarım, dil, test. **Yeni oturum ilk `docs/DEVIR_NOTU.md` okur.**
> Kararlar: `docs/RAPOR_BOLUM_ANALIZI.md` §8–§9.


> **DURUM: TAMAMLANDI (v2.406).** Altı adımın tamamı uygulandı ve yayına alındı:
> v2.401 belge kimliği · v2.402 zarf açma/maddi unsurlar · v2.403 terminoloji/dil ·
> v2.404 otomatik anlatım taslakları · v2.405 belgeler/teslim · v2.406 gizlilik ve
> çıktı kimliği. Ayrıntı ve ölçümler `CHANGELOG.md` ile `AGENTS.md` devir
> notlarındadır. Yeni iş için sıra yeniden belirlenecek.
>
> **v2.408 tamamlandı** (yardım ekranı ve belge tazeliği). **v2.409 tamamlandı**
> (rapor içi ek katmanı kaldırıldı). **v2.410 tamamlandı** (rapor sayfasının dört
> köşesi). **v2.411 tamamlandı** (rapor kapağı kaldırıldı). **v2.412 tamamlandı**
> (ön bilgi bölümleri kaldırıldı). **v2.413 tamamlandı** (sekiz tekrar bölüm
> kaldırıldı). **v2.414 tamamlandı** (temizlik, belge tazeliği ve ölü metin).
> **v2.415 tamamlandı** (WER kaldırıldı). **v2.416 tamamlandı** (Doğrulama
> Özeti). **v2.417 tamamlandı** (otomatik hazırlık). **v2.418 tamamlandı**
> (gömülü dosya bilgileri). **v2.419 tamamlandı** (delil edinme bilgisi ve
> tekrar temizliği). **Sıradaki konu: v2.420** — maddi unsurlar / dosya teknik
> envanteri / dizin ağacı tekrarının kaldırılması.

> **Not:** Bu belge v2.401–v2.406 turunun planıdır ve **kapandı**; yeni işler için yeni plan yazılır. Aşağıdaki bölümler tarihsel kayıttır.

> **Numara notu:** v2.395–v2.400 tarihsel olarak kullanılmış ve geri alınmıştır. Yeni işlerde bu numaralar kullanılmaz; **v2.401’den** devam edilir.

## Değişmez çalışma kuralları

1. Her sürüm **tek konu**; konu bitmeden sonrakine geçilmez.
2. Her sürümde `APP_VERSION` + CHANGELOG + `docs/YOL_HARITASI.md` + `index.html` `?v=` + `version.json` birlikte güncellenir.
3. `bash tools/test.sh` yeşil olmadan push edilmez; gerçek Chromium’da akış tıklanır.
4. Rapor **bilirkişi adına** yazılır; uygulama adı/sürümü çıktıda geçmez.
5. Üç çıktı (HTML/DOCX/UDF) aynı metni üretir (`rapor-tutarlilik-testi`).
6. Ölçülmeyen/uydurulmayan değer yazılmaz; boş alan satır üretmez.
7. Yeni özellik, mevcut tamamlanmış işi tekrar geliştirmez.

## v2.394’te tamamlananlar (tekrar açılmayacak)

- Çoklu bölüm eki (EK-2, EK-3, EK-4…); grup adı + bölüm seçimi dialogu.
- **Tek sahip:** bölüm ya raporda ya tek bir bölüm ekinde; ekler arası taşıma; ek silinince rapora dönüş.
- Yeni dosyada **varsayılan bölüm grupları** (Kapsam ve Yöntem, Delil ve Köken, Bulgular ve Deşifre, Ölçümler ve Konuşmacılar, Değerlendirme ve Sonuç, Tutanak ve Kayıtlar); arşivli bölüm girmez.
- **“Varsayılan gruplar”** düğmesi (mevcut dosya; onay + Ctrl+Z).
- **“Önerilen grup: …”** tooltip’i (rapor iskeleti + ek düzenleyici).
- **EK-01 rapor adı** tek indirme ve ZIP’te aynı: `EK-01_Bilirkisi_Raporu_<no>_<tarih>`.
- Testler: `birim [193]/[194]`, `tasarim [2eq]`, `rapor` Senaryo 47 EK-01.

---

## Öncelik sırası ve sürümler

| Sıra | Sürüm | Konu | Büyüklük | Neden bu sırada |
|---|---|---|---|---|
| 1 | **v2.401** | Belge kimliği ve künye tutarlılığı | Küçük-orta | Rapor numarası, sicil etiketi ve kapak/üst bilgi her belgeyi etkiler |
| 2 | **v2.402** | Fizikî materyal: zarf açma + materyal ağacı | Orta | Demo’daki eksik tutanak; fizikî/dijital ayrımını tamamlar |
| 3 | **v2.403** | Terminoloji, başlık ve dil birliği | Orta | Tüm rapor metinlerini tutarlı hâle getirir; sonraki otomatik metinlerin temeli |
| 4 | **v2.404** | Otomatik anlatım: kısa özet, yöntem, sınırlılık, sonuç taslağı | Büyük | Veriden taslak üretir; terminoloji oturduktan sonra yapılmalı |
| 5 | **v2.405** | Belgeler merkezi + UYAP alındısı + imzalı UDF hash + son kontrol | Orta-büyük | Teslim/arşiv zincirini kapatır; gerekirse 405a/405b |
| 6 | **v2.406** | Gizlilik ve çıktı kimliği | Küçük-orta | KAYIT-01, PDF Title, appVersion/ASCII |

---

## v2.401 — Belge kimliği ve künye tutarlılığı

**Birleşen kullanıcı notları:** rapor numarası · 56.12 sol alt · sağ üst dosya no · “Bilirkişilik Sicil No” / “Sicil No” tutarsızlığı.

**Kapsam:**
- `case.report.no` eklenir. Öneri: `R-<yıl>-<caseShortId>` (ör. `R-2026-A1B2C3`). İlk üretimde yazılır; her açılışta değişmez. Kullanıcı düzenleyebilir; elle değişiklik `noManual` ile korunur.
- **Dosya No** mahkemenin dosya numarası olarak kalır (üst bilgi/sol üst).
- **Rapor No** kapakta **Rapor Tarihi’nin altında** gösterilir.
- **56.12 sol altta kalır**; uzmanlık alanı kimliğidir, rapor numarası değildir. Sol alt kaldırılmaz.
- **QR yok.** Doğrulanabilir hash/manifest sayfası olmadan QR süs olur; sonraki karar.
- **“Bilirkişilik Sicil No:”** tek etiket; rapor imza bloğu, üst yazı ve tablolarda aynı.

**Kabul:** Üç çıktıda aynı rapor no; yenilemede değişmez; kapak/üst bilgi karışmaz; sicil etiketi her yerde aynı; `rapor` üç çıktıyı birlikte sınar.

---

## v2.402 — Fizikî materyal: zarf açma + materyal ağacı

**Birleşen kullanıcı notları:** zarf açma/materyal sayım tutanağı · “maddi unsurlar” bölümünün düz dosya listesi olması · materyal teslim/iade tutanağının veri kaynakları.

**Kapsam:**
- `physicalFile` içine `openedAt`, `openedBy`, `witness` alanları.
- **Zarf açma / materyal sayım tutanağı** ayrı UDF/DOCX; dosya adına tarih.
- “Bilirkişiden gözlemlenmesi istenen maddi unsurlar” bölümü **cihaz/ortam düzeyinde metin ağacı** olur:
  - USB/CD/DVD/harici disk etiketi, kapasite, seri no (varsa)
  - klasör/dosya ağacı
  - edinimde alınan tarih/boyut (varsa)
- Bu ağaç **teknik dosya envanteri tablosunun kopyası değildir**: biri “ne teslim edildi”, diğeri “hangi dijital dosya incelendi” sorusunu cevaplar.
- Materyal teslim/iade tutanağı yalnız `physicalFile` kaynağından üretilir; `origin` (ses kaydı kökeni) ile karışmaz.
- `DOSYA TEKNİK ENVANTERİ` giriş cümlesi resmî dile çekilir.

**Kabul:** Mevcut teslim/iade tutanakları bozulmaz; zarf tutanağı yalnız girilen gerçek bilgiyi basar; rapor ağacı ile envanter tablosu ayrı kalır; üç çıktı aynı.

---

## v2.403 — Terminoloji, başlık ve dil birliği (metin)

**Birleşen kullanıcı notları:** transkript/deşifre · süre birimi · ilk–son · uzman eşleştirmesi · bilirkişinin kendinden üçüncü kişi gibi bahsetmesi · görevlendirme/konu/sınırlar · soru yoksa ne yazılacağı · dosya envanteri girişi · hukuki/yöntemsel dayanaklar · kişisel veri metni.

**Kapsam:**
- **Tek terim: “Deşifre”.** Başlıklar `KAYIT BAZINDA BULGULAR VE DEŞİFRE`, `DEŞİFRE GÖSTERİM ANAHTARI`.
- **Süre biçimi:** `dk:sn` (ör. `03:12`); tablo başlığı “SÜRE (dk:sn)”.
- **“İlk–son”** → **“İLK DUYULMA – SON DUYULMA”**.
- **“Uzman eşleştirmesi”** → **“tarafımca yapılan eşleştirme”** / “elle eşleştirme”.
- **Dil:** tutarlı resmî çatı; “tarafımca incelenmiştir / tespit edilmiştir” gibi edilgen-kişisel; raporda “bilirkişi” diye üçüncü kişiden bahsetme.
- **Görevlendirme bölümü üç parça:** görevlendirme bilgisi · inceleme konusu · kapsam ve sınırlar. Boş alan uydurma cümle üretmez.
- **Soru yoksa:** “Görevlendirme yazısında bilirkişiye soru yöneltilmemiştir.” yazılır; boş başlık bırakılmaz.
- **Hukuki ve yöntemsel dayanaklar:** hukuki görüş değil, kullanılan yöntem/araç/dayanak açıklaması. Doğrulanmamış mevzuat/standart künyesi yazılmaz.
- **Kişisel veri metni:** “sunulmuştur; üçüncü kişilerle paylaşılmamalıdır; yetkili merci de paylaşmamalıdır” gibi tamamlanmış dil.
- **Ses seviyesi/kırpılma girişi:** dBFS, tepe, RMS, kırpılma, gürültü tabanı, SNR sade açıklanır; “tahmin” denmez; ölçülemeyen “ölçülemedi”.

**Kabul:** Aynı kavram her yerde aynı sözcükle; üç çıktı aynı metni verir; yeni terim uydurulmaz; `rapor` ve `birim` metin kontrolleri yeşil.

---

## v2.404 — Otomatik anlatım: kısa özet, yöntem, sınırlılık, sonuç taslağı

**Birleşen kullanıcı notları:** raporun kısa özeti · yöntem/bilimsel/teknik dayanak · anlaşılabilirlik ve teknik sınırlılıklar · gerekçeli sonuç · ses seviyesi anlatımı.

**Kapsam:**
- **Kısa özet** yapılandırılır: inceleme konusu · materyal · yöntem · temel bulgular (sayılar) · sınırlılık · sonuç başlığı. Bilirkişi düzenler; uydurma kanaat yok.
- **Yöntem** üç paragraf: yöntem · bilimsel dayanak · teknik dayanak; `DEFAULT_METHOD` bu yapıya çekilir.
- **Sınırlılıklar** ölçülen verilerden otomatik cümlelerle beslenir: seviye/kırpılma, sessizlik, WER, konuşmacı tutarlılığı, gömülü metadata; ölçüm yoksa satır yazılmaz.
- **Gerekçeli sonuç taslağı:** kayıt/bölüm sayıları, onay/belirsiz/anlaşılmadı dağılımı, ölçüm özetleri, sınırlılıklar. Bilirkişi düzenler; otomatik hukuki kanaat yok.
- **Ses seviyesi/kırpılma** tablosunun başlıkları ve kısa açıklaması sadeleşir.
- **Sınır:** özet ve sonuç **taslaktır**; bilirkişi onayı olmadan kesin hüküm gibi girmez.

> Kapsam büyürse: **v2.404a kısa özet + sonuç taslağı**, **v2.404b yöntem + sınırlılık + ölçüm dili**.

---

## v2.405 — Belgeler merkezi + UYAP alındısı + imzalı UDF hash + son kontrol

**Birleşen notlar:** “tek noktadan belge oluşturma” (diğer ajanın 8. maddesi) · UYAP alındı kaydı · imzalı UDF hash’i · `.akis` bütünlük manifesti · son kontrol listesi.

**Kapsam:**
- Tek **“Belgeler”** alanı: üst yazı · rapor · zarf açma · teslim · iade · serbest ekleri seçip UDF/DOCX/ZIP üretme.
- **UYAP alındısı:** tarih-saat, evrak türü, portal işlem/alındı no, gönderilen dosya.
- **İmzalı UDF SHA-256:** imza sonrası baytlar değiştiği için ayrı hash.
- **`.akis` bütünlük manifesti:** paket içine küçük manifest + paket özeti.
- **Son kontrol listesi:** “otomatik denetim” ifadesi kaldırılır; “teslimden önce gözden geçirilecek kontrol listesi” olur.
  - Durum: `✓` tamam, `✗` eksik, `i` bilgi; `aria-label`/lejant ile desteklenir.
  - Liste gerçekten neyi kontrol ettiği açısından denetlenir; olmayan kontrol “tamam” gösterilmez.

> Gerekirse: **v2.405a Belgeler merkezi**, **v2.405b alındı/hash/manifest/son kontrol**.

---

## v2.406 — Gizlilik ve çıktı kimliği

**Birleşen notlar:** raporda özgün dosya adları · PDF metadata’da ürün adı · `belgeler.json` içindeki `appVersion` · dosya adlarında ASCII/taşınabilirlik.

**Kapsam:**
- Raporda özgün dosya adı yerine **`KAYIT-01`** gibi takma ad; özgün adla eşleme kısıtlı manifestte.
- PDF **`Title`** nötr (“Bilirkişi Raporu – Dosya No…”); ürün adı metadata’ya düşmez.
- `belgeler.json` içindeki `appVersion`/gereksiz ürün kimliği gözden geçirilir.
- Dışa giden belgelerde ASCII dosya adı politikası netleşir.

**Kabul:** Raporda kişisel veri içeren dosya adı görünmez; PDF Title’da ürün adı yok; üç çıktı metni değişmez.

---

## Diğer ajanın 8 maddesi — kalanlar

| Madde | Durum | Plan |
|---|---|---|
| 1. Tutanak oluşturma | Teslim/iade var; zarf açma yok | **v2.402** |
| 2. Raporun otomatik oluşturulması | Zaten var | — |
| 3. Üst yazının otomatik oluşturulması | Zaten var | — |
| 4. Fizikî/dijital envanter ayrımı | Zaten var; rapor sunumu düz liste | **v2.402** (ağaç) |
| 5. Kontrol durumunun rapora yansıması | Büyük ölçüde var | **v2.403/406** (tutarlılık uyarısı) |
| 6. Varsayılan metinlerin akıllandırılması | Kısmen | **v2.404** |
| 7. 7 adımlı tek inceleme akışı | UX yeniden tasarımı; şart değil | **planda yok** |
| 8. Tek noktadan belge oluşturma | Parçalar var; merkez yok | **v2.405** |

## Karar bekleyenler

1. **Rapor No biçimi:** `R-2026-<caseShortId>` mi, yoksa yıllık sıra numarası mı? (Öneri: caseShortId; merkezi sayaç yok.)
2. **56.12 sol alt:** kalsın mı? (Öneri: kalsın; rapor no kapakta.)
3. **Kısa özet / gerekçeli sonuç:** otomatik **taslak** üretilsin mi? (Öneri: evet; bilirkişi düzenler.)
4. **Terim:** “Deşifre” mi, “Transkript” mi? (Öneri: Deşifre.)
5. **Son kontrol:** `✓` yalnız mı, `✓ + kısa etiket` mi? (Öneri: `✓` + lejant/aria-label.)

## Düşük öncelik / sonraki kuyruk

- UDF yatay tablo genişliğinin ölçeklenmesi.
- Gerçek A4 sayfa kırılması (şu an kılavuz).
- Video “yalnız ses” akışının gerçek mp4 ile uçtan uca denenmesi.
- 7 adımlı tek inceleme akışı (UX yeniden tasarımı; istenirse).
- Dosya adlarında ASCII, `belgeler.json` appVersion hijyeni (v2.406 içinde).

## Yeni oturumun ilk işi

1. `bash tools/test.sh` → yeşil.
2. `git log --oneline -3; git status --short`.
3. Bu belgeyi oku; **v2.401** ile başla.
4. Her sürümde tek konu; test + gerçek Chromium + push.
