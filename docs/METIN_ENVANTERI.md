# Metin Envanteri (uygulamadaki tüm belge metinleri)

**Üretildiği uygulama sürümü:** v2.947 (kaynaktan okunur)

Bu dosya **koddaki güncel metinleri** tek yerde toplar. Amacı hukuk danışmanlığı ve
denetimde “hangi metin, hangi belgede, hangi koşulda, kim düzenleyebilir” sorusunu
yanıtlamaktır. **Elle düzenlenmez:** `node tools/metin-envanteri.mjs` ile üretilir;
`surum-testi` güncelliğini denetler.

**Ana ilke:** Rapor, yazılımın çalışma biçimini değil **bilirkişinin yaptığı incelemeyi**
anlatır. Teknik terimler ana anlatımın zorunlu dili değildir; gerekli teknik bilgi
ölçüsünde ve gerektiğinde verilir.

## 1) Ekranda nerede?

| Ne | Yol |
|---|---|
| Kendi varsayılan metinlerim (9 metin) | Üst bar **⚙ Ayarlar** → **“Kendi varsayılan metinlerim”** |
| Bir dosyada yöntem/sınırlılık/sonuç | **Rapor** → belgede bölüme tıkla → **Bölüm düzenle** |
| Kayıtlı metinlerim (tıkla-dolsun) | Aynı panelde, alanın altındaki **“Kayıtlı metinlerim (N)”** |
| Tarafsızlık beyanı | **Rapor → Kontrol** → **“Künye: tarafsızlığı etkileyebilecek hâl beyanı”** |
| Bölüm başlıkları / sıra | **Rapor** sol iskelet: kalem · ↑↓ · aç/kapa |
| Üst yazı metni | **Rapor → Üst yazı** sekmesi |

> **Tek düzenleme yeri (v2.345):** Yöntem, sınırlılık ve sonuç metinleri **yalnız**
> Rapor görünümünde düzenlenir; İnceleme görünümünde yalnız yönlendirme vardır.

## 2) Düzenlenebilirlik ayrımı

| Katman | Ne | Nerede |
|---|---|---|
| Kod varsayılanı | Uygulamanın kendi metni | `assets/app.js` |
| Kullanıcı varsayılanı | Yeni dosyada ne gelsin | **Ayarlar** (yalnız bu tarayıcı) |
| Dosya metni | O dosyada yazılan | **Rapor → Bölüm düzenle** (dosyaya yazılır) |

Kod varsayılanı **dosyaya yazılmaz**; alan boşsa basılır. Eski dosyanın metni, varsayılan
değişince kendiliğinden değişmez.

## 3) Yöntem metni — `DEFAULT_METHOD`

- **Belge/bölüm:** Rapor · İnceleme yöntemi (s4)
- **Koşul:** Bölüm açık ve dosyada metin yoksa (varsayılan)
- **Düzenlenebilir:** Kod varsayılanı; **Ayarlar → Kendi varsayılan metinlerim**; dosya bazında **Rapor → Bölüm düzenle**.
- **Tür:** beyan/otomatik
- **Durum:** Aktif

> İnceleme yöntemi: İnceleme kapsamında tarafıma sunulan ses kayıtları ayrı ayrı dinlenmiştir. Her kayıt önce bütün olarak dinlenmiş, ardından konuşma sırasına göre bölümlere ayrılmıştır. Deşifre metni, duyulan konuşmaların zaman bilgileriyle birlikte yazılmasıyla oluşturulmuştur. Metin, ses kaydıyla karşılaştırılarak kontrol edilmiştir.
>
> İnceleme süreci: İnceleme, görevin ve materyallerin teslim alınmasıyla başlamıştır. Fizikî materyaller teslim tutanağına işlenmiş; zarf veya ambalaj açılırken içeriği sayılmış ve türlerine göre ayrılmıştır. Dijital ortamdaki dosyalar açılmış, dosya sayısı ve türleri belirlenmiş, incelemeye konu ses kayıtları ayrılmıştır. Dosyaların bütünlüğü, alındıkları andaki dijital özet değerleriyle karşılaştırılmıştır. Ses kayıtları dinlenerek ön deşifre metni oluşturulmuş; metin bölümlere ayrılmış ve konuşmacılar kayıt içinde etiketlenmiştir. Ardından deşifre metni ses kaydıyla karşılaştırılarak kontrol edilmiş, ölçümler yapılmış ve bulgular rapora işlenmiştir. Rapor, üst yazıyla birlikte teslim edilmiş; inceleme materyalleri teslim tutanağındaki kayıtla iade edilmiştir.
>
> Kayıtların incelenmesi ve bölümlendirme: Her kayıt, konuşmacı değişimleri ve konu geçişleri dikkate alınarak bölümlere ayrılmıştır. Bölüm sınırları konuşmanın doğru yerinden geçecek şekilde belirlenmiş; cümle ortasında kalan yerlerde bölüm gerekirse birleştirilmiş veya doğru sınırdan yeniden bölünmüştür. Her bölümün başlangıç ve bitiş zamanı kayda işlenmiştir. Amaç, mahkemenin konuşmayı kayıt üzerinde kolayca bulabilmesi ve okuyabilmesidir.
>
> Konuşmacılar ve üst üste konuşma: Konuşmacılar, kayıt içinde birbirinden ayırt edilmek amacıyla etiketlenmiştir; bu etiketler kimlik veya kişisel nitelik tespiti değildir. İki veya daha fazla kişinin aynı anda konuştuğu aralıklar ayrıca belirlenmiş; hangi konuşmacının hangi zaman aralığında duyulduğu gösterilmiştir. Üst üste konuşma, kimin ne zaman konuştuğunu gösteren bir bulgu olarak yazılmıştır. Arka planda duyulan başka konuşmalar, duyulabildiği ölçüde ayrıca belirtilmiş; duyulmayan içerik tahminle tamamlanmamıştır.
>
> Kontrol, okunabilirlik ve teslim: Oluşturulan metin, ilgili ses kaydı dinlenerek karşılaştırılmış; yanlış veya eksik duyulan sözler düzeltilmiş, konuşmacı ayrımları ve zaman bilgileri kontrol edilmiştir. Anlaşılmayan, belirsiz veya üst üste gelen bölümler gizlenmemiş; ilgili yerde açıkça işaretlenmiştir. Bölüm sınırları ve zaman sırası gözden geçirilmiş; aynı terim ve konuşmacı etiketleri rapor boyunca aynı anlamda kullanılmıştır. Rapor, mahkemenin ve tarafların ek açıklama istemeden okuyabileceği düzende hazırlanmıştır. Orijinal kayıtlar değiştirilmeden korunmuş; teslim ve iade bilgileri ilgili bölümde gösterilmiştir.
>
> Bilimsel dayanak: Yöntem, ses kaydının doğrudan dinlenmesine ve zaman damgalı deşifrenin kayıtla karşılaştırılmasına dayanır. Konuşmacı etiketleri yalnızca kayıt içinde ayırt etme amacı taşır; kimlik tespiti değildir. Anlaşılmayan veya belirsiz bölümler gizlenmez; seçim yapılmadığında belirsizlik açıkça yazılır. Tek bir ön deşifre metnine dayanılmaz; insan kontrolü esastır.
>
> Teknik dayanak: Ses dosyalarının teknik özellikleri, orijinalin korunması ve SHA-256 doğrulaması ilgili bölümlerde gösterilmiştir. SHA-256, dosyanın içeriğinden üretilen ve o dosyaya özgü uzun bir dijital kontrol değeridir; dosyanın içeriğinde tek bir değişiklik olsa bile bu değer değişir. Bu değer tek başına dosyanın özgün olduğunu kanıtlamaz; yalnız inceleme öncesi ve sonrası karşılaştırmaya yarar. İlk aşamada oluşturulan metin bir ön deşifre metnidir; nihai metin, dinleme ve sesle karşılaştırma ile doğrulanır. Ölçüm yapılmayan değer yazılmaz; ölçüm varsa yöntemi ve sınırı ilgili bölümde belirtilir.

## 4) Katalog metinleri (rapora/üst yazıya giren cümleler)

Her metin için belge/bölüm, koşul, düzenlenebilirlik, tür ve **durum** yazılır.
Durum sütunu, metnin kaynakta gerçekten çağrılıp çağrılmadığını gösterir. “Kullanılmıyor” damgası yalnız doğrudan veya dolaylı çağrısı bulunmayan metne verilir; silmeden önce doğrulanır.

### Kapsam, sorular, yöntem, sonuç

**`defaultScope`**

- **Belge/bölüm:** Rapor · Kapsam, sorular, yöntem, sonuç
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Görevlendirme bilgisi, inceleme konusu ve kapsam/sınır bilgisi girilmemiştir.

**`s5Intro`**

- **Belge/bölüm:** Rapor · Kapsam, sorular, yöntem, sonuç
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Her kayıt için kayıt bilgisi, o kayıtta konuşanlar, varsa uyarılar ve zaman damgalı deşifre tablosu verilir. Bu açıklama her kayıtta yinelenmez. Aynı içeriği taşıyan mükerrer kayıtlar ayrıca gösterilir ve bir kez değerlendirilir; üst üste konuşmalar kimin ne zaman konuştuğunu göstermek üzere ayrıştırılır.

**`answersIntro`**

- **Belge/bölüm:** Rapor · Kapsam, sorular, yöntem, sonuç
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Görevlendirme kararındaki sorular, sorulma sırası korunarak aşağıda cevaplanmıştır. Her cevap, ilgili kayıt ve zaman aralığıyla ilişkilendirilir; cevaplanamayan sorunun nedeni açıkça yazılır. Sorular metni değiştirilmeden aktarılır.

**`limitsIntro`**

- **Belge/bölüm:** Rapor · Kapsam, sorular, yöntem, sonuç
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu bölümde yalnızca incelemeyi gerçekten zorlaştıran durumlar yazılmıştır. Sınırlılık; kaydın kendisinden veya inceleme koşullarından kaynaklanan ve sonucu etkileyebilecek durumdur (ör. gürültü, anlaşılmayan bölüm, kesinti). Ölçülmeyen bir değer yazılmaz; duyulmayan söz tahminle tamamlanmaz.

**`defaultLimitations`**

- **Belge/bölüm:** Rapor · Kapsam, sorular, yöntem, sonuç
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod varsayılanı; **Ayarlar → Kendi varsayılan metinlerim** ile kullanıcı varsayılanı olur; dosya bazında **Rapor → Bölüm düzenle**.
- **Tür:** beyan/otomatik
- **Durum:** Aktif

> İnceleme sırasında karşılaşılan sınırlılıklar, ilgili kayıt ve zaman aralığıyla birlikte aşağıda yazılmıştır.

**`defaultConclusion`**

- **Belge/bölüm:** Rapor · Kapsam, sorular, yöntem, sonuç
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod varsayılanı; **Ayarlar → Kendi varsayılan metinlerim**; dosya bazında **Rapor → Bölüm düzenle**.
- **Tür:** beyan/otomatik
- **Durum:** Aktif

> Sonuç, yalnızca inceleme kapsamında tespit edilen ve gerekçelendirilen teknik bulgulara dayanılarak tarafımca yazılır. Bu sonuç; hangi materyalin incelendiğini, hangi işlemlerin yapıldığını, hangi bulgulara ulaşıldığını ve incelemenin hangi teknik sınırlar içinde değerlendirilmesi gerektiğini birlikte açıklar. Bu raporda konuşmacı kimliği, montaj veya değişiklik tespiti ve hukuki nitelendirme değerlendirilmemiştir.

### Envanter ve kayıtlar

**`defaultInventoryIntro`**

- **Belge/bölüm:** Rapor · Envanter ve kayıtlar
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bilirkişiden gözlemlenmesi ve incelenmesi istenen maddi unsurlar ile teslim alınan fizikî materyaller aşağıdadır.

**`inventoryNote`**

- **Belge/bölüm:** Rapor · Envanter ve kayıtlar
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Envanterdeki biçim, kanal ve örnekleme hızı bilgileri dosya konteynerinden okunmuştur; SHA-256 özeti ise dosyanın hesaplama anındaki dijital özetidir. Dosya tarihleri dosya sisteminden okunan gözlemlerdir; kayıt zamanı değildir ve kopyalama ile değişebilir. Bu bilgiler tek başına kaydın gerçekliğini, kayıt tarihini, kayıt tarihçesini veya montaj yapılıp yapılmadığını doğrulamaz.

**`videoAudioNote`**

- **Belge/bölüm:** Rapor · Envanter ve kayıtlar
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kesitteki video dosyalarından yalnızca ses kanalı çözümlenmiştir; görüntü incelenmemiştir.

### Konuşmacı

**`speakerIntro`**

- **Belge/bölüm:** Rapor · Konuşmacı
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kayıtta konuşan kişiler, tarafımca verilen etiketlere göre aşağıda listelenmiştir. Etiketler ve öznitelikler tarafımca yapılan beyana dayanır; konuşmacı kimliği kendiliğinden tespit edilmemiştir. Perde değeri hesaplanan bir tahmindir ve kayıt koşullarına bağlıdır.

**`speakerFootnote`**

- **Belge/bölüm:** Rapor · Konuşmacı
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Süre (dk:sn), ilgili konuşmacının bölümlerinin toplamı; ilk duyulma–son duyulma, kayıtta duyulduğu zaman aralığıdır. Ölçülmeyen değer “—” olarak yazılır.

**`speakerMethodNote`**

- **Belge/bölüm:** Rapor · Konuşmacı
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Konuşmacı etiketlerinin ilk taslağında yazılım desteğinden yararlanıldıysa bu yalnızca ön gruplama içindir; nihai konuşmacı etiketleri tarafımca yapılan değerlendirmenin ürünüdür. Bu yöntem konuşmacı kimlik tespiti değildir.

**`speakerCodeNote`**

- **Belge/bölüm:** Rapor · Konuşmacı
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Konuşmacı Kodu (S1, S2…) yalnız o kayıtta geçerlidir; her kayıtta S1’den başlar. Kişi Kodu (A/B/C) aynı kişinin birden çok kayıttaki eşleştirmesidir; bu eşleştirme tarafımca yapılan değerlendirmedir ve kimlik tespiti değildir. Eşleşme belirsizse “?” yazılır.

**`speakerCodeConflict`**

- **Belge/bölüm:** Rapor · Konuşmacı
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Aynı konuşmacı kodu (ör. S1) birden çok kişiye verilmiştir. Bu durumda kod, hangi bölümün kime ait olduğunu göstermez.

### Köken, edinme, metadata

**`originIntro`**

- **Belge/bölüm:** Rapor · Köken, edinme, metadata
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kayıtların hangi ortamdan geldiği, kim tarafından ve ne zaman teslim edildiği aşağıda gösterilmiştir. Bu bilgiler tarafımca yapılan beyana ve teslim tutanağına dayanır; ortam türü kendiliğinden tespit edilmemiştir.

**`originFileTimeNote`**

- **Belge/bölüm:** Rapor · Köken, edinme, metadata
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Ortamdaki dosya zamanları (oluşturulma/değiştirilme/erişim) yalnız edinme sırasında okunan gözlemlerdir; kayıt zamanı değildir. Kopyalama, dosya sistemi ve saat dilimi bu değerleri değiştirebilir. Kayıt cihazı ve kayıt tarihi yalnız beyan varsa yazılır; yoksa “bilinmiyor” yazar.

**`acqIntro`**

- **Belge/bölüm:** Rapor · Köken, edinme, metadata
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Aşağıdaki bilgiler, delilin alındığı dijital ortamdan edinme aracıyla çıkarılan tutanağa dayanır. “Delil ortamı” kaydın alındığı disk/USB/SD karttır; kayıt cihazı değildir (kayıt cihazı ve tarihi yalnız beyan varsa “Kayıt kökeni” tablosunda yazar). Cihaz bilgisi tutanaktaki beyandır; cihaz bu ortamda okunmaz. Dosya özetleri (SHA-256, dosyanın dijital parmak izi) hesaplanabildiği ölçüde yeniden hesaplanarak karşılaştırılır. “Doğrulandı” yalnız özet tutuyorsa yazılır; özet yoksa veya hesaplanamazsa “Doğrulanamadı” yazılır.

**`embeddedIntro`**

- **Belge/bölüm:** Rapor · Köken, edinme, metadata
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Aşağıdaki değerler ses dosyasına gömülü metadata bilgilerinden okunmuştur. Bu bilgiler dosyanın kendi kaydından gelir; kaynağı ve doğruluğu ayrıca doğrulanmadıkça cihaz tarafından doğrulanmış beyan olarak kabul edilmez ve tek başına kayıt zamanı kanıtı sayılmaz. Kısaca: metadata, dosyanın içine kaydedilmiş cihaz/tarih gibi bilgilerdir; bu bilgiler dosya etiketidir, doğrulanmış cihaz beyanı değildir.

### Ölçümler (seviye)

**`levelIntro`**

- **Belge/bölüm:** Rapor · Ölçümler (seviye)
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Aşağıdaki değerler, kayıtların örneklerinden ölçülen düzey değerleridir; kalibre edilmiş ses basınç düzeyi (dB SPL) ölçümü değildir. Tepe ve RMS dBFS (0 dBFS = tam ölçek) cinsindendir; gürültü tabanı ve sinyal/gürültü oranı kısa pencerelerin RMS dağılımından okunur. Değerler yalnız düzey ve kırpılma durumunu gösterir; kaydın içeriğini veya güvenilirliğini tek başına kanıtlamaz. Bu ölçümler deşifreye destek verisidir; ayrı bir akustik/teknik bilirkişilik değerlendirmesi, kalibre edilmiş dB SPL ölçümü, kayıt zinciri analizi veya montaj tespiti değildir. Bu tablodaki terimlerin sade açıklaması “Deşifre gösterim anahtarı” bölümündeki “Teknik terimler” tablosundadır.

### Bütünlük kaydı

**`integrityIntro`**

- **Belge/bölüm:** Rapor · Bütünlük kaydı
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Orijinal dosya üzerine yazılmamıştır; inceleme, dosyanın değiştirilmeyen kopyası üzerinde yürütülmüştür. Dinleme yardımcıları (hız, filtre, kanal seçimi) kaydı değiştirmez ve deşifre metnini etkilemez. Aşağıdaki SHA-256 özetleri (dosyanın dijital parmak izi), hesaplandıkları andaki içerikle karşılaştırma yapılmasına yarar.

**`integrityNote`**

- **Belge/bölüm:** Rapor · Bütünlük kaydı
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> İşlem günlüğü, bu inceleme ortamında kaydedilen işlemlerin mevcut kayıtlar arasındaki tutarlılığını denetlemeye yardımcı olur. Bu kontrol tek başına kayıtların sonradan değiştirilemediğini veya işlemlerin belirtilen kişi ve zamanda gerçekleştiğini kanıtlamaz. Hesaplanan dosya özetleri ve doğrulama durumları ayrıca gösterilir. Özet hesaplanmadıysa “hesaplanmadı” yazılır; eski (hash taşımayan) günlük kayıtları “eski kayıt” olarak işaretlenir.

### Dayanak ve teknik ortam

**`annexLegalText`**

- **Belge/bölüm:** Rapor · Dayanak ve teknik ortam
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kapsam: Bu rapor, 56.12 (Ses Kayıtlarının Metin Haline Dönüştürülmesi) uzmanlık alanı kapsamında hazırlanmıştır. Bu bölüm, raporun hangi genel çerçeve içinde hazırlandığını göstermek amacıyla verilmiştir. Somut dosyada uygulanacak usul hükümleri, yargı kolu ve görevlendirme kararına göre değişebilir.
>
> Genel çerçeve: 6754 sayılı Bilirkişilik Kanunu ve yürürlükteki Bilirkişilik Yönetmeliği; 5271 sayılı Ceza Muhakemesi Kanunu; 6100 sayılı Hukuk Muhakemeleri Kanunu; 6698 sayılı Kişisel Verilerin Korunması Kanunu; 5237 sayılı Türk Ceza Kanunu. Somut dosyada uygulanabilir maddeler görevlendiren merci tarafından değerlendirilir; bu sayım hukuki nitelendirme değildir.
>
> Teknik standartlar: Kullanılan uluslararası teknik rehber veya laboratuvar standardı varsa tam adı, sürüm/tarihi ve hangi yönteme dayanak yapıldığı yöntem bölümünde belirtilir. Kullanılmayan standart rapora yazılmaz.
>
> Görev ve yorum sınırı: Bu bölüm hukuki görüş veya hukuki nitelendirme değildir; uygulanacak hükümler görevlendiren merci tarafından belirlenir. Bilirkişi, görevlendirme kapsamı dışında hukuki değerlendirme yapmaz.

**`techIntro`**

- **Belge/bölüm:** Rapor · Dayanak ve teknik ortam
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> İncelemenin yürütüldüğü iş istasyonu, yazılım ve dinleme donanımı aşağıda tarafımca yapılan beyana göre gösterilmiştir. Boş alan rapora "—" olarak yazılır; uydurulmaz. Teknik terimlerin sade açıklaması “Deşifre gösterim anahtarı” bölümündedir.

**`techNote`**

- **Belge/bölüm:** Rapor · Dayanak ve teknik ortam
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Teknik araçların adı ve sürümü yalnız fiilen kullanıldığı ölçüde yazılır; aracın dosyayı açabilmesi tek başına bilimsel doğrulama değildir.

### Okuma metni

**`readingIntro`**

- **Belge/bölüm:** Rapor · Okuma metni
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Aşağıdaki okuma metni, aynı konuşmacının ardışık bölümlerinden türetilmiş salt okunur bir metindir. Konuşmacı adı her blokta bir kez yazılır; onaylı bölümlerde ayrıca durum etiketi basılmaz. Zaman damgalı ayrıntı, kontrol durumu ve bölüm tablosu Bulgular bölümündedir. Kısaca: bu bölüm, konuşmayı konuşmacı sırasına göre okunabilir bir metin olarak verir; kanıt tablosunun yerini almaz.

### Teslim kontrolü / tarafsızlık

**`deliveryCheckNote`**

- **Belge/bölüm:** Rapor · Teslim kontrolü / tarafsızlık
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu tablo, teslimden önce gözden geçirilecek bir kontrol listesidir; satırlar elle işaretlenmez, durum burada yazılıdır. Lejant: ✓ tamam · ✗ eksik · i bilgi. "Eksik" satırının teslimden önce gözden geçirilmesi önerilir. "Bilgi" satırı eksik DEĞİLDİR: alan isteğe bağlıdır ya da ölçüm yapılamamıştır. Güvenli elektronik imza ile oluşturulan belge ayrıca fizikî olarak gönderilmez ve belge örneği aranmaz (HMK m. 445/2; Bilirkişilik Yönetmeliği m. 85/13); somut merci işleyişi esastır.

**`impartialityHint`**

- **Belge/bölüm:** Rapor · Teslim kontrolü / tarafsızlık
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (panel ipucu).
- **Tür:** arayüz
- **Durum:** Aktif

> Bu alan taahhüt değil BEYANdır: tarafsızlığı/bağımsızlığı etkileyebilecek bir hâl yoksa “engel bulunmadığı”, varsa açıklama ve bildirilen merci yazılır. Boş bırakılırsa rapora satır basılmaz.

**`impartialityTemplate`**

- **Belge/bölüm:** Rapor · Teslim kontrolü / tarafsızlık
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti; beyan alanındaki **“Engel bulunmadığını yaz”** düğmesi yazar.
- **Tür:** beyan
- **Durum:** Aktif

> Tarafsızlığı ve bağımsızlığı etkileyebilecek bir hâl bulunmamaktadır.

### Uyarılar

**`warnLanguage`**

- **Belge/bölüm:** Rapor · Uyarılar
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> En az bir kaydın deşifresinde dil tutarsızlığı olasılığı bulundu.

**`warnHallucination`**

- **Belge/bölüm:** Rapor · Uyarılar
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bazı bölümlerde konuşma içeriğini güvenilir biçimde belirlemeye elverişli olmayan metinler bulunmaktadır. Bu bölümler ses kaydı üzerinden ayrıca değerlendirilmelidir. Duyulmayan veya anlaşılamayan içerik tahmin yoluyla tamamlanmamıştır.

### Fizikî dosya (tutanak metinleri)

**`physicalAnnexEmpty`**

- **Belge/bölüm:** Ek/tutanak belgesi · Fizikî dosya (tutanak metinleri)
- **Koşul:** Ek/tutanak açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif · tutanak/ek belgesi

> Fizikî dosya teslim ve iade kaydı girilmemiştir. Dosya yalnız elektronik (UYAP) erişimle incelendiyse bu bölüm boş kalır; bu bir eksiklik değildir.

**`physicalIntro`**

- **Belge/bölüm:** Ek/tutanak belgesi · Fizikî dosya (tutanak metinleri)
- **Koşul:** Ek/tutanak açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif · tutanak/ek belgesi

> Aşağıdaki kayıt, tarafıma fizikî olarak teslim edilen dava dosyası ve materyaller ile inceleme sonunda yapılan iadeyi gösterir. Dosya içeriği tek tek sayılmadıysa bu durum açıkça yazılır; sayılmadığı hâlde sayılmış gibi gösterilmez. Materyallerin içeriği bu bölümün kapsamı dışındadır.

**`physicalMissingWarning`**

- **Belge/bölüm:** Ek/tutanak belgesi · Fizikî dosya (tutanak metinleri)
- **Koşul:** Ek/tutanak açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif · tutanak/ek belgesi

> UYARI: Teslim alınan materyallerden biri veya birkaçı iade edilmemiş olarak kayıtlıdır. İade işlemi tamamlanmış sayılmaz.

**`physicalNoIndexWarning`**

- **Belge/bölüm:** Ek/tutanak belgesi · Fizikî dosya (tutanak metinleri)
- **Koşul:** Ek/tutanak açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif · tutanak/ek belgesi

> Dizi pusulası teslim edilmediği kaydedilmiştir. Dosya içeriği tarafımca tek tek sayılmamıştır. Mahkemece ayrıca sayım yapılıp yapılmadığı bu kayıttan anlaşılamamaktadır.

**`physicalSignatureNote`**

- **Belge/bölüm:** Ek/tutanak belgesi · Fizikî dosya (tutanak metinleri)
- **Koşul:** Ek/tutanak açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif · tutanak/ek belgesi

> İmza, nüsha sayısı ve teslim yöntemi ilgili merciin yerleşik işleyişine ve somut işlem koşullarına göre belirlenir. Elektronik imza üretilmez; imzalı nüshanın taranmış kopyası dosyaya eklenebilir.

### Diğer uzun metinler

**`readingSceneIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti; **Rapor → Bölüm ayarları → OKUMA METNİ → Giriş** kapatılabilir.
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Sahne düzeni, aynı okuma metnini konuşma turları hâlinde verir: konuşmacı, zaman, süre, aralar ve gözlem etiketleri. Köşeli parantezli etiketler uzman gözlemidir; söz değildir. Yeni bir bulgu üretmez; Deşifre tablosunun yerini almaz.

**`summaryNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu özet yalnız raporun okunmasını kolaylaştırır; tespit ve kanaat ilgili bölümlerdedir.

**`summaryScopePointer`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Raporun kapsamı ve yapılmayan incelemeler ilgili sınırlılık bölümünde yazılıdır.

**`inventoryPointer`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Dijital ortamların içeriği, ilgili kayıtları, dizin ağacı ve dosyaların biçim, boyut, süre, kanal, örnekleme hızı ile SHA-256 bilgileri ayrı “Dosya teknik envanteri” bölümündedir.

**`diskSummaryHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> ORTAM · TÜR · ÜRETİCİ / MODEL · SERİ NO · DOSYA · BOYUT · İLGİLİ KAYIT

**`diskSummaryNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Ortam türü ve üretici/model bilgisi edinim paketinin beyanıdır. Bazı cihazlar “VendorCo ProductCode” gibi yer tutucu ad bildirir; bu bilgi doğrulanmamıştır ve tek başına cihaz kimliği kanıtı değildir. Dosya sayısı ve toplam boyut kaynak envanterinden hesaplanır. Eşleşen fizikî kalemin etiket, seri ve kapasite bilgileri Maddi unsurlar bölümündedir.

**`packagingPointer`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Zarf açma/sayım bilgisi ayrı zarf/ambalaj tutanağı bölümündedir.

**`inventoryTreeNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Ağaç, delil paketindeki kaynak dizin yapısını gösterir. Ses ve video dosyaları raporda takma adla (KAYIT-01…) yazılır; ses dışı dosyalar özgün adıyla kalır. Aynı adlı dosyalar ayrı envanter kayıtlarıdır ve #001 gibi benzersiz sıra numarasıyla ayırt edilir; ad benzerliği mükerrerlik kanıtı değildir, SHA-256 karşılaştırması ayrı bölümdedir. Tarihler varsa dosya sisteminden okunur; kayıt zamanı değildir ve kopyalamayla değişebilir; saat dilimi ayrıca doğrulanmamıştır.

**`inventoryTreeLegend`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Açıklama: ■ dijital ortam (tür · model · dosya sayısı · boyut) · ├─ klasör (dosya sayısı) · └─ dosya · #001 envanter sıra no · [S] ses · [V] video · [R] resim · [D] diğer · Oluşturulma/Değiştirilme: dosya sisteminden okunan tarihler (kayıt zamanı değildir; kopyalamayla değişebilir).

**`inventoryTreeEmpty`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Dizin ağacı yok: kayıtlar delil paketi dışında (elle) eklendiği için kaynak dizin yapısı bulunmuyor.

**`fileInventoryIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> İncelemeye sunulan dijital dosyaların özeti, dizin ağacı ve teknik özellikleri aşağıda gösterilmiştir. Özet sayıları kaynak envanterindeki dosya listesinden hesaplanır; mükerrer dosya değerlendirmesi ayrı bölümde yapılır. Ses ve video dosyaları raporda takma adla (KAYIT-01…) yazılır; ses dışı dosyalar özgün adıyla kalır. Kısaca: bu tablo, hangi dosyanın ne kadar yer kapladığını ve teknik özelliklerini gösterir.

**`custodyLogIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu inceleme ortamında kaydedilen işlemlerin günlüğü aşağıdadır.

**`chronologyIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Teslim, açma, edinim, çözümleme ve iade olayları tarih sırasıyla aşağıdadır. Yalnız kayıtlı tarih/saatler yazılır; eksik zaman “—” görünür.

**`packagingIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Fizikî dosya veya materyalin zarfı/ambalajı aşağıdaki bilgilerle açılmış ve kapatılmıştır. Yalnız girilen bilgi basılır; boş alan “—” görünür, uydurma yapılmaz.

**`packagingIntroOpen`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Fizikî dosya veya materyalin zarfı/ambalajı aşağıdaki bilgilerle açılmıştır. Yalnız girilen bilgi basılır; boş alan “—” görünür, uydurma yapılmaz.

**`packagingIntroClose`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Fizikî dosya veya materyalin zarfı/ambalajı aşağıdaki bilgilerle kapatılmıştır. Yalnız girilen bilgi basılır; boş alan “—” görünür, uydurma yapılmaz.

**`packagingNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Açma ve kapatma kaydı, materyalin inceleme sırasında hangi ambalajda olduğunu ve hangi mühürle kapatıldığını gösterir. Yeni mühür numarası eski mührün yerine geçer; ikisi de kayıtta korunur.

**`packagingItemHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> SIRA · TÜR · MARKA / ETİKET · MÜHÜR / AMBALAJ · AÇILDI · KAPATILDI · KAPATAN · YENİ MÜHÜR · NOT

**`notationKeyIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Raporda kullanılan konuşmacı kodları, metin işaretleri, deşifre yazım kuralları, gözlem işaretleri ve teknik terimlerin sade açıklamaları aşağıdadır. Bu deşifre, kayıtta işitilebilen konuşmanın ortografik (yazı diliyle) ayrıntılı verbatim aktarımıdır; Jeffersonian konuşma çözümlemesi transkripti değildir. Tekrarlar, yarım kalan sözler, durak ve kendini düzeltmeler duyulduğu gibi korunur; daha önce söylenmiş bir söz olduğu gibi yinelendiğinde tırnak içinde (“…”) gösterilir ve bu, sözün o anda söylendiği anlamına gelmez; duyulmayan söz tahminle tamamlanmaz. Zaman kodları kayıt başlangıcına göre [SS:DD:SS.mmm] biçimindedir. Deşifre metni kaynak ses kaydının yerine geçmez; özellikle belirsiz bölümler, gösterilen zaman aralıkları esas alınarak kaynak kayıtla birlikte değerlendirilmelidir. Görevlendiren merciin özel gösterim talimatı varsa o talimat önceliklidir. Metin işaretleri ve yazım kuralları deşifre metninin içinde görünür; gözlem işaretleri ilgili bölümün yanında yazılır. Teknik terimlerin sade açıklaması bu bölümdeki “Teknik terimler” tablosundadır.

**`emptyRecordNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> İncelemeye konu kayıt dosyası boş (0 bayt) olup okunabilir ses verisi içermemektedir; bu kayıt bakımından deşifre ve teknik ölçüm oluşturulamamıştır.

**`unreadableRecordNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kayıt çözümlenemedi (bozuk veya okunamayan ses verisi); bu kayıt bakımından deşifre ve teknik ölçüm oluşturulamamıştır. Dosya envanterde ve bütünlük kaydında korunmuştur.

**`unreadableModelNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Çözümleme modeli yüklenemediği için kayıt incelenemedi; dosya envanterde ve bütünlük kaydında korunmuştur.

**`decodeFailedNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kayıt dosyasındaki ses verisi teknik olarak okunamamıştır; bu kayıt bakımından deşifre ve teknik ölçüm oluşturulamamıştır.

**`modelFailedNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Çözümleme bu kayıt için yürütülememiştir; deşifre oluşturulmamıştır. Kayıt, ses üzerinden ayrıca değerlendirilmelidir.

**`partialTextNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kaydın bazı bölümlerinde güvenilir konuşma metni elde edilememiştir; bu bölümler ses kaydı üzerinden ayrıca değerlendirilmelidir. Anlaşılamayan içerik tahminle tamamlanmamıştır.

**`noSpeechNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kayıtta güvenilir biçimde belirlenebilen konuşma içeriği bulunmamaktadır; kayıt ses üzerinden ayrıca değerlendirilmelidir.

**`windowsFailedNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kaydın bazı aralıklarında çözümleme tamamlanamamıştır; bu aralıklar ses kaydı üzerinden ayrıca dinlenmelidir.

**`genericAnalysisNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu kayıtta çözümleme tamamlanamamış veya metin güvenilir biçimde elde edilememiştir; kayıt ses üzerinden ayrıca değerlendirilmelidir.

**`videoAudioNoteVisual`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kesitteki video dosyalarından yalnızca ses kanalı çözümlenmiştir; görüntü içeriği teknik incelemeye tabi tutulmamıştır. Bağlam amacıyla alınan kareler ilgili bölümde veya ekte gösterilmiştir.

**`scopeVideoNoteVisual`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Video dosyalarından yalnızca ses kanalı çözümlenmiş ve metne dönüştürülmüştür; görüntü içeriği teknik incelemeye tabi tutulmamıştır. Bağlam amacıyla alınan kareler ilgili bölümde veya ekte gösterilmiştir.

**`scopeImageNoteVisualSuffix`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bazı resimler yalnızca bağlam amacıyla gösterilmiştir; görsel içerik incelemesi yapılmamıştır.

**`visualContextIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu bölüm, inceleme konusu ses kayıtlarının alındığı ortamın bağlamını göstermek amacıyla, video içeriği bulunan kayıtlardan alınan temsilî kareleri içerir. Kareler; kaynak dosya adı, kare zamanı, kare alma yöntemi ve SHA-256 özetleriyle birlikte verilmiştir. Bu kareler üzerinden kişi, nesne, olay, kimlik veya montaj değerlendirmesi yapılmamıştır; görüntü içeriği 56.12 kapsamında teknik incelemeye tabi tutulmamıştır.

**`visualContextNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Görseller yalnızca bağlam içindir; delil değerlendirmesi değildir. Orijinal video/resim/belge dosyaları değiştirilmemiştir. Rapor dosyasını küçük tutmak için görsellerin belge kopyası en çok 1600 piksel ve JPEG olarak küçültülebilir; asıl dosya delil paketinde korunur.

**`visualContextGeneralNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu görseller belirli bir ses kaydına bağlanmamıştır; dosya bağlamı için eklenmiştir.

**`scopeIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu rapor, dosyaya teslim edilen dijital ortamdaki ses kayıtlarının metne dönüştürülmesine ilişkindir. Görüntü ve resim dosyalarının görsel içerik incelemesi bu raporun kapsamı dışındadır.

**`scopeVideoNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Video dosyalarından yalnızca ses kanalı çözümlenmiş ve metne dönüştürülmüştür; görüntü akışı incelenmemiştir.

**`scopeImageNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Teslim edilen dijital ortam içerisindeki resim ve görüntü dosyaları, dosya envanterinin oluşturulması amacıyla dosya adı, uzantı ve boyut bilgileriyle listelenmiştir. Bu dosyaların görsel içerikleri; kişi veya nesne tespiti, görüntü iyileştirme, montaj ya da manipülasyon yönünden incelenmemiştir. Bu rapor kapsamında söz konusu dosyalar hakkında görsel içerik değerlendirmesi yapılmamıştır.

**`scopeOtherNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Ses kaydı dışındaki diğer dosyalar yalnız dosya envanterinde listelenmiştir; bu dosyaların içeriği incelenmemiştir.

**`unexaminedNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu tablo yalnız dosya envanterini ve inceleme durumunu gösterir; görsel içerik değerlendirmesi değildir.

**`sha256IntegrityNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Hesaplanan SHA-256 özetleri dosya bütünlüğünün izlenmesine yönelik teknik kayıtlardır; tek başına dosyanın özgünlüğünü veya değiştirilmemiş olduğunu kanıtlamaz.

**`scopeWarning`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Görevlendirme metninde görüntü/resim incelemesine işaret eden ifadeler var. Bu iş 56.12 kapsamı dışında olabilir; 56.11/18.06 uzmanı gerekebilir.

**`scopeRiskSummary`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Alan dışı iş kabulü disiplin yaptırımına yol açabilir (6754 sayılı Kanun m. 13; Yönetmelik m. 48/62). Ayrıntı: “Risk ve mevzuat notları”.

**`scopeDisciplineNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Alan dışı iş kabulü disiplin yaptırımına yol açabilir: 6754 sayılı Bilirkişilik Kanunu m. 13 ve Bilirkişilik Yönetmeliği m. 48/62 uyarınca uyarma veya bir yıla kadar geçici listeden çıkarma uygulanabilir. Resmî örnek: İstanbul Bilirkişilik Bölge Kurulu 2020/17 (60.14 alanında kayıtlı bilirkişinin 60.03 alanında rapor düzenlemesi).

**`scopeRegistryNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kendi sicil kaydınızdaki alan kodunu ve adını doğrulayın. Alan kodları sürümden sürüme değişebilir (60.14 / 58.14 / 56.12 gibi); varsayılan alan kodu 56.12’dir. Kesin kayıt, bölge kurulunuzun güncel listesidir.

**`scopeSegbisNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Alan adındaki “yargı mercilerince ses ve görüntü bilişim sisteminin kullanılması hariç” ibaresi, SEGBİS kullanımına ilişkin işleri dışarıda bırakır. Somut görevlendirmede SEGBİS kaydı varsa kapsamı merciden yazılı olarak netleştirin.

**`scopeWeekNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Görev uzmanlık alanınıza girmiyorsa, Bilirkişilik Yönetmeliği m. 11/2 ve 53/1 uyarınca en geç bir hafta içinde görevlendiren mercie yazılı bildirim yapın.

**`assignmentScopeInterpretation`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Görevlendirme metninde görüntü/resim incelemesine işaret eden ifadeler bulunmakla birlikte, bu rapor yalnız ses kayıtlarının metne dönüştürülmesine ilişkindir; görüntü ve resim dosyalarının görsel içerik incelemesi yapılmamıştır.

**`assignmentScopeInterpretationMedia`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Dosyada video/resim dosyaları bulunmakla birlikte, bu rapor yalnız ses kayıtlarının metne dönüştürülmesine ilişkindir; görüntü ve resim dosyalarının görsel içerik incelemesi yapılmamıştır.

**`inventoryHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> DOSYA ADI · DOSYA BİÇİMİ · DOSYA BOYUTU · SÜRE (sa:dk:sn) · SES KANALI · ÖRNEKLEME HIZI · OLUŞTURULMA TARİHİ · DEĞİŞTİRİLME TARİHİ · SHA-256

**`duplicatesTechnical`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Aynı SHA-256 değerine sahip dosyalar bayt düzeyinde birebir aynıdır. Her grupta bir dosya esas alınmış, diğerleri ek kopya sayılmıştır. Ek kopyalar ayrıca incelenmemiş; dosya adları ve varsa kendi kayıtları korunmuştur. · Farklı SHA-256 değeri, dosyaların içerik bakımından tamamen farklı olduğunu tek başına göstermez.

**`duplicatesNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu bölüm yalnız dosyaların aynı olduğunu gösteren teknik tespittir. Delillerin teslim alınma biçimini, delil zincirini veya hash işleminin güvenilirliğini tek başına kanıtlamaz; bu bilgiler ilgili bölümlerde ayrıca yazılıdır.

**`speakerHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> KİŞİ KODU · KİŞİ ETİKETİ · KAYITLAR · ROL · DAYANAK · CİNSİYET · YAŞ ARALIĞI · ÖLÇÜLEN PERDE · EŞLEŞTİRME

**`recordSpeakerHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> KONUŞMACI KODU · ETİKET · KAYIT · KİŞİ KODU · ROL · DAYANAK · BÖLÜM

**`obsLabels`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> noise: arka plan gürültüsü; overlap: eşzamanlı konuşma; interruption: sözünü kesme; whisper: fısıltı; inaudible: anlaşılmıyor bölüm; music: müzik/ses efekti; phone: telefon görüşmesi; phoneRing: telefon zili / çalma sesi; noSpeech: sessizlik (konuşma yok); echo: yankı / oda akustiği; dropout: kesinti / kopukluk; notAudible: duyulmuyor (ses yok/kısık); distance: uzaktan/zayıf konuşma; distortion: bozuk ses / artefakt; foreignLanguage: dil değişimi (farklı dil/lehçe)

**`segmentHeadersObs`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> NO · ZAMAN · İÇİNDE OLDUĞU SATIR · KOD · ETİKET · KİŞİ KODU · KİŞİ ETİKETİ · ÇÖZÜMLENEN KONUŞMA · DURUM · GÖZLEM

**`levelHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> KAYIT · TEPE (dBFS) · RMS (dBFS) · TEPE KIRPILMA · GÜRÜLTÜ TABANI · SİNYAL / GÜRÜLTÜ · EK ÖLÇÜMLER

**`originHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> KAYIT · ORTAM TÜRÜ · ORTAM ETİKETİ · TESLİM EDEN · TESLİM TARİHİ · TESLİM YERİ · KAYIT CİHAZI (beyan) · KAYIT TARİHİ (beyan)

**`acqHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> KAYIT · DELİL ORTAMI · ETİKET · SERİ NO · YÖNTEM · ARAÇ · OPERATÖR · ALINMA · PAKET DOĞRULAMASI

**`embeddedHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> KAYIT · KAYIT ZAMANI (beyan) · KODLAMA ZAMANI (beyan) · SÜRÜM (beyan) · YAZILIM (beyan) · KAYNAK

**`unlinkedSpeakerNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Deşifrede kullanılan konuşmacı etiketleri kişi kaydına bağlanmamış; bu bölüm yalnız kişi kaydına bağlı konuşmacıları listeler.

**`signatureMethodLabels`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> wet: Islak imza; electronic: E-imza (elektronik) — e-imza ile imzalanmıştır

**`warnDecode`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bazı kayıtlarda ses verisi teknik olarak okunamamıştır; bu kayıtlar bakımından deşifre oluşturulamamıştır.

**`warnModel`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bazı kayıtlarda çözümleme yürütülememiştir; bu kayıtlar ses üzerinden ayrıca değerlendirilmelidir.

**`warnWindows`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bazı kayıtlarda çözümleme tamamlanamayan aralıklar vardır; bu aralıklar ses üzerinden ayrıca dinlenmelidir.

**`procedureNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu rapor; incelemenin hangi materyaller üzerinde, hangi yöntemle ve hangi kontrollerle yapıldığını, hangi bulgulara ulaşıldığını ve bu bulguların hangi teknik sınırlar içinde değerlendirilmesi gerektiğini, teknik bilgisi olmayan bir kişinin de kendi başına okuyup anlayabileceği biçimde açıklar. İlgili merci veya taraf daha ayrıntılı teknik açıklama ya da ek rapor talep edebilir; böyle bir talep hâlinde inceleme ayrıntılandırılarak ayrıca sunulabilir. Bir tespite itiraz edilirse, itirazın hangi tespite ve hangi gerekçeye yönelik olduğunun açıkça belirtilmesi, itirazın sağlıklı değerlendirilmesine yardımcı olur.

**`speakerBasisNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> DAYANAK sütunu, konuşmacı etiketinin neye dayandığını söyler: uzman değerlendirmesi, konuşmada beyan, üçüncü kişinin hitabı, ses benzerliği ölçümü veya dosya bilgisi. Etiket tek başına kimlik tespiti değildir; eşleştirme uzman değerlendirmesidir.

**`speakerGraphLead`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti; **Bulgular → Bölüm ayarları → Konuşmacı zaman çizelgesi → Giriş cümlesi** ile açılıp kapatılır.
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Kim, ne zaman ve ne kadar konuştu? Bu çizelge, kayıttaki konuşma sıralarını tek bakışta gösterir; sözlerin içeriği deşifre tablosundadır.

**`speakerGraphNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod varsayılanı; **Bulgular → Bölüm ayarları → Konuşmacı zaman çizelgesi → Okuma açıklaması metni** ile dosya bazında düzenlenir.
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Her satır bir konuşmacıdır; her sütun eşit bir zaman aralığıdır. ■ o aralıkta en az bir konuşma olduğunu, · konuşma bulunmadığını gösterir. Aynı sütunda iki ■, bölüm kayıtlarında iki konuşmacının aynı anda göründüğünü belirtir.

**`speakerGraphImageNote`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod varsayılanı; **Bulgular → Bölüm ayarları → Konuşmacı zaman çizelgesi → Okuma açıklaması metni** ile dosya bazında düzenlenir.
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Her satır bir konuşmacıdır (S1, S2…). Dolu blok, o konuşmacının konuştuğu zaman aralığını; boşluk, konuşma bulunmayan aralığı gösterir. Aynı zaman aralığında iki satır doluysa, bölüm kayıtları o anda iki konuşmacıyı birlikte gösteriyor demektir. Alt eksen kayıt zamanıdır. Kesikli çerçeve eşzamanlı konuşmayı belirtir.

**`speakerGraphScope`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti; **Bulgular → Bölüm ayarları → Konuşmacı zaman çizelgesi → Kapsam notu** ile açılıp kapatılır.
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Bu çizelge yeni bir bulgu üretmez ve dinlemenin yerini almaz; bölüm kayıtlarındaki zaman damgalarının görsel özetidir. Konuşmacı kimliğini tespit etmez; ses analizi yapılmamıştır.

**`speakerDurationHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> KOD · ETİKET · KAYIT · BÖLÜM · SÜRE (dk:sn) · İLK DUYULMA – SON DUYULMA

**`materialTreeEmpty`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Fizikî materyal teslim kaydı bulunmamaktadır. Dosya yalnız elektronik (UYAP) erişimle incelendiyse bu bölüm boş kalır; bu bir eksiklik değildir. İncelenen dijital dosyalar “Dosya teknik envanteri” bölümünde listelenmiştir.

**`physicalOpeningIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Teslim alınan fizikî dosya ve/veya materyallerin zarfı aşağıdaki bilgilerle açılmış ve sayılmıştır. Yalnız girilen bilgi basılır; boş alan “—” olarak görünür ve uydurma yapılmaz.

**`physicalHandoverIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Aşağıdaki kayıt, tarafıma fizikî olarak teslim edilen dava dosyası ve materyalleri gösterir. Dosya içeriği tek tek sayılmadıysa bu durum açıkça yazılır; sayılmadığı hâlde sayılmış gibi gösterilmez. Materyallerin içeriği bu bölümün kapsamı dışındadır.

**`physicalReturnIntro`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> Aşağıdaki kayıt, inceleme sonunda fizikî olarak iade edilen dava dosyası ve materyalleri gösterir. Dosya içeriği tek tek sayılmadıysa bu durum açıkça yazılır; sayılmadığı hâlde sayılmış gibi gösterilmez. Materyallerin içeriği bu bölümün kapsamı dışındadır.

**`physicalItemHeaders`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> SIRA · TÜR · MARKA / ETİKET · SERİ NO · MÜHÜR / AMBALAJ · FİZİKÎ DURUM · İLGİLİ KAYIT · İADE

**`physicalReturnPartial`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> İade kısmen kayıtlı: materyal bazında iade işaretlenmemiş kayıt var

**`physicalDocKinds`**

- **Belge/bölüm:** Rapor · Diğer uzun metinler
- **Koşul:** Bölüm açıksa
- **Düzenlenebilir:** Kod sabiti (dosya bazında düzenlenemez).
- **Tür:** otomatik açıklama
- **Durum:** Aktif

> index: Dizi pusulası; handover: Teslim tutanağı; return: İade tutanağı; opening: Zarf açma tutanağı; uyap: UYAP / elektronik belge; other: Diğer

## 5) Üst yazı metinleri (`LETTER_TEXT`)

**`subject`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Bilirkişi Raporunun Sunulması

**`closing`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Bilgilerinize arz ederim.

**`annexHeading`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Ek:

**`signerTitle`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Bilirkişi

**`registryLabel`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Bilirkişilik Sicil No:

**`fileNoLabel`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Dosya No:

**`subjectLabel`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Konu:

**`referenceLabel`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> İlgi:

**`reportAnnexLabel`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Bilirkişi Raporu

**`defaultSectionsLabel`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Bölüm eki

**`fallbackAnnexLabel`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> Ek

**`referenceFromAssignment`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> —

**`missing`**

- **Belge:** Üst yazı
- **Düzenlenebilir:** Metin alanları **Rapor → Üst yazı**
- **Tür:** otomatik/koşullu
- **Durum:** Aktif

> court: Mahkeme adı girilmedi — üst yazı yazılamaz.; fileNo: Dosya numarası girilmedi — üst yazı yazılamaz.; expert: Bilirkişi adı girilmedi — üst yazı yazılamaz.

## 6) Gömülü metinler (katalogda değil, üretici içinde)

Rapor/üst yazı/tutanak üreticilerinde **doğrudan yazılmış** cümleler; katalog
sabitlerinden gelmediği için gözden kaçabilir. Tarama bunu engeller.

| Üretici | Satır | Tür | Metin (kısaltıldı) |
|---|---|---|---|
| `letterDefaultBody` | 37222 | belge metni | Mahkemenizin dosyasında tarafıma tevdi edilen bilirkişilik görevi kapsamında hazırlanan bilirkişi raporu EK-1 olarak sunulmaktadır. |
| `letterDefaultBody` | 37226 | belge metni | İncelemeye ilişkin teknik destek belgeleri EK-2 ve devamındaki eklerde sunulmuştur. |
| `letterPaperHtml` | 37327 | belge metni | Bu alanları Dosya sayfasından tamamlayın; eksik bilgiyle üst yazı üretilmez. |
| `renderReport` | 38570 | parça (dinamik) | yerde aynı konuşmacının bölümleri zaman bakımından çakışıyor ( |
| `renderReport` | 38572 | belge metni | ); sınırlar düzeltilmeden rapor çıktısı kilitlidir. |
| `renderReport` | 38578 | belge metni | Teknik inceleme konusu girilmedi; görevlendirme bölümünde bu satır görünmez. |
| `renderReport` | 38580 | belge metni | Görevlendirme kapsamı ve sınırları girilmedi; raporda “Kapsam ve sınırlar” satırı görünmez. |
| `renderReport` | 38585 | belge metni | Teknik sınırlılıklar yazılmadı; bölüm varsayılan yer tutucu cümleyle yazılır. |
| `renderReport` | 38590 | belge metni | İnceleme yöntemi varsayılan metinle yazıldı; kendi yönteminizi doğrulayın. |
| `renderReport` | 38602 | parça (dinamik) | kayıt dosyası boş (0 bayt); bu kayıtlar bakımından deşifre oluşturulamaz. |
| `renderReport` | 38605 | parça (dinamik) | gün önce geçti; rapor gecikmeli teslim ediliyor. |
| `renderReport` | 38616 | parça (dinamik) | kaydın teslim bilgisi (ortam türü/teslim eden) girilmedi; raporda "—" olarak görünecek. |
| `renderReport` | 38622 | parça (dinamik) | kaydın delil günlüğünde zincir kırığı var; günlük sonradan değiştirilmiş olabilir. |
| `renderReport` | 38632 | parça (dinamik) | bölüm “Anlaşılmadı” olarak işaretli. Bu bölümlerde metin yazılmaması doğrudur; rapor bu bölümleri “anlaşılmadı” olarak yazar. |
| `renderReport` | 38653 | parça (dinamik) | onaylı deşifre bölümünde anlamlı metin yok (dolgu/boş). |
| `renderReport` | 38655 | parça (dinamik) | onaylı deşifre bölümünde model tekrarı olasılığı var; kaydı dinleyerek doğrulayın. |
| `renderReport` | 38663 | parça (dinamik) | önerilen 1–3 cümle veya 15–30 sn, üst sınır 45 sn. |
| `docxLetterXml` | 39670 | belge metni | Ön envanter hazır değil: mahkeme/merci, dosya no ve bilirkişi adı eksik. |
| `docxXml` | 40041 | belge metni | Konuşmacı Kodu: S1/S2 (kayıt içi). Kişi Kodu: A/B/C (dosya geneli). |
| `udfDocument` | 40740 | hata/arayüz | UDF oluşturma bileşeni yüklenemedi. Sayfayı yenileyip tekrar deneyin. |
| `udfDocument` | 40743 | hata/arayüz | Boş UYAP UDF şablonu bulunamadı. templates/BOS.udf dosyasını kontrol edin. |
| `udfDocument` | 40748 | belge metni | Boş UYAP UDF şablonunun sayfa veya stil tanımları okunamadı. |
| `udfDocument` | 41765 | hata/arayüz | UDF XML yapısı doğrulanamadı; çıktı oluşturulmadı. |
| `udfDocument` | 41780 | hata/arayüz | Ön envanter UDF oluşturuldu. UYAP Editöründe son görünümü kontrol edin. |
| `udfDocument` | 41782 | hata/arayüz | Üst yazı UDF oluşturuldu. UYAP Editöründe son görünümü kontrol edin. |
| `udfDocument` | 41783 | hata/arayüz | UDF raporu oluşturuldu. UYAP Editöründe son görünümü kontrol edin. |

## 7) Kısa etiket ve başlıklar (60 karakterden kısa)

Hukuki cümle değil; sütun adı/boş durum metni gibi **etiketler**.

| Anahtar | Değer |
|---|---|
| `synthetic` | KURGUSAL TEST MATERYALİDİR · RESMÎ BELGE DEĞİLDİR |
| `emptyFileNo` | — |
| `identityMissingNote` | Künyede zorunlu alan eksik: |
| `kunyeClosedWarning` | Künye bölümü kapalı: rapor mahkeme/dosya no taşımaz. |
| `noQuestionsText` | Mahkemece bilirkişiye soru yöneltilmemiştir. |
| `answersEmptyNote` | Cevaplanacak soru bulunmadığından bu bölüm boştur. |
| `defaultQuestion` | Soru metni girilmemiştir. |
| `defaultAnswer` | Bu soruya ilişkin cevap girilmemiştir. |
| `noAnswerText` | Bu soruya ilişkin cevap girilmemiştir. |
| `noAnswerReasonLabel` | Cevapsız kalma gerekçesi |
| `noAnswerReasonMissing` | gerekçe belirtilmedi. |
| `defaultBasis` | Belirtilmemiş |
| `defaultExpert` | BİLİRKİŞİ |
| `expertFieldHeading` | UZMANLIK ALANI |
| `defaultTitle` | Bilirkişi |
| `diskSummaryHeading` | Dijital ortam bilgisi |
| `inventoryTreeHeading` | DİZİN VE DOSYA YAPISI |
| `chronologyHeading` | DELİL ZİNCİRİ KRONOLOJİSİ |
| `chronologyHeaders` | ZAMAN · OLAY · YAPAN · KAYIT / BELGE · AYRINTI |
| `materialLogHeading` | KAYIT BAZINDA İŞLEM GÜNLÜĞÜ |
| `packagingItemHeading` | Materyal bazında açma / kapatma |
| `noMaterials` | İncelemeye sunulan ses kaydı bulunmamaktadır. |
| `segmentCountLabel` | Deşifre bölümü |
| `noTranscript` | Bu kayıt için deşifre metni oluşturulmamıştır. |
| `noTranscriptFailed` | Bu kayıt için deşifre metni oluşturulamamıştır. |
| `formatUnread` | Belirlenemedi |
| `unanalyzedHeading` | Çözümlenemeyen kayıtlar |
| `unanalyzedHeaders` | KAYIT · NEDEN |
| `visualContextGeneral` | Genel |
| `visualContextSourceLabel` | Kaynak |
| `visualContextTimeLabel` | Zaman |
| `visualContextPageLabel` | Sayfa |
| `visualContextMethodLabel` | Yöntem |
| `visualContextHashLabel` | SHA-256 |
| `visualContextRedactedNote` | Maskeleme uygulanmıştır. |
| `visualContextImageAlt` | Görsel bağlam karesi |
| `visualContextNoHash` | Kaynak veya görsel özeti yok; rapora alınmaz. |
| `unexaminedHeading` | İncelenmeyen dosyalar |
| `unexaminedHeaders` | DOSYA · TÜR · DURUM · GEREKÇE |
| `unexaminedMore` |  |
| `scopeLegalHeading` | Risk ve mevzuat notları |
| `noColumns` | Bu tablo için alan seçilmedi. |
| `duplicatesHeading` | MÜKERRER DOSYA TESPİTİ VE SHA-256 KARŞILAŞTIRMASI |
| `duplicatesHeaders` | ROL · DOSYA · SHA-256 · DAYANAK |
| `noSpeakerText` | Konuşmacı etiketi girilmemiştir. |
| `originUnknown` | bilinmiyor |
| `originEmpty` | — |
| `fileTimeHeading` | Ortamdan gözlenen dosya zamanları (kayıt zamanı değildir) |
| `fileTimeHeaders` | KAYIT · OLUŞTURULMA · DEĞİŞTİRİLME · ERİŞİM |
| `impartialityHeading` | TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI |
| `impartialityPlaceholder` | Engel bulunmadığı / varsa açıklama ve bildirilen merci |
| `deliveryCheckHeaders` | KONTROL · DURUM · AÇIKLAMA |
| `deliveryCheckStateOk` | Tamam |
| `deliveryCheckStateMissing` | Eksik |
| `deliveryCheckStateInfo` | Bilgi |
| `unassignedSpeaker` | Konuşmacı belirtilmedi |
| `emptySpeaker` | Belirtilmemiş |
| `timeDash` | — |
| `signatureLabel` | İmza |
| `signatureMethodHeading` | İMZA YÖNTEMİ |
| `registryNoLabel` | Bilirkişilik Sicil No |
| `chromeReportNoLabel` | RAPOR NO |
| `chromeReportDateLabel` | RAPOR TARİHİ |
| `evidenceWarningPrefix` | Değerlendirme notu: |
| `languageWarningPrefix` | Dil değerlendirmesi: |
| `warnMissingFields` | Mahkeme/merci, dosya numarası veya bilirkişi adı eksik. |
| `warnNoMaterials` | Rapora eklenecek ses kaydı bulunmuyor. |
| `warnPreReport` | Rapor öncesi kontrol: |
| `noInventoryRow` | İncelemeye sunulan ses kaydı bulunmamaktadır. |
| `annexNoLog` | Kayıtlı işlem günlüğü yok. |
| `annexNoInventory` | Teknik envanter kaydı yok. |
| `techEmpty` | Teknik ortam bilgisi girilmedi. |
| `limitsMeasuredPrefix` | Ölçülen sınırlılıklar: |
| `noLimitations` | İnceleme sırasında kayda geçirilmiş bir sınırlılık yoktur. |
| `integrityHeaders` | KAYIT · SHA-256 · DOĞRULAMA · DELİL GÜNLÜĞÜ |
| `integrityNoHash` | hesaplanmadı |
| `integrityNotVerified` | Doğrulanmadı |
| `speakerKeyPrefix` | Konuşmacı anahtarı |
| `speakerPersonsHeading` | KİŞİLER (DOSYA GENELİ) |
| `speakerRecordsHeading` | KAYIT KONUŞMACILARI (KAYIT İÇİ) |
| `recordSpeakersPrefix` | Bu kaydın konuşmacıları: |
| `recordSpeakersHeading` | Konuşmacılar (bu kayıt) |
| `recordTranscriptHeading` | Deşifre (zaman damgalı) |
| `speakerGraphHeading` | Konuşmacı zaman çizelgesi |
| `speakerGraphUnnamed` | Konuşmacı {n} |
| `speakerGraphEmpty` | Konuşmacı ve zaman bilgisi olmadığı için grafik çizilmedi. |
| `speakerVerifiedSuffix` | doğrulandı |
| `speakerRecordLegendPrefix` | KAYIT NUMARALARI |
| `ambiguousNotePrefix` | Belirsiz okumalar |
| `ambiguousChosenNone` | seçilmedi |
| `materialTreeTruncated` | … (daha fazla dosya var; tam liste delil paketindedir.) |
| `physicalOpeningTitle` | ZARF AÇMA VE MATERYAL SAYIM TUTANAĞI |
| `physicalOpeningHeading` | Zarf açma ve materyal sayımı |
| `physicalOpeningHeaders` | KONU · KAYIT |
| `physicalHandoverHeading` | Fizikî dosya teslimi |
| `physicalReturnHeading` | Fizikî dosya iadesi |
| `physicalItemsHeading` | Teslim alınan fizikî materyaller |
| `physicalHandoverHeaders` | KONU · KAYIT |
| `physicalReturnHeaders` | KONU · KAYIT |
| `physicalIndexUnknown` | Dizi pusulası durumu belirtilmedi |
| `physicalNoItems` | Ayrı fizikî materyal teslim alınmamıştır. |
| `physicalNotReturned` | İade edilmedi |
| `physicalReturned` | İade edildi |
| `physicalChanged` | Durum/mühür değişti |
| `physicalDocHeading` | Dosya belgeleri (taranmış / elektronik kopyalar) |

**Dinamik metinler (fonksiyon):** `unexaminedMore` — içerik veriye göre üretilir; kaynak kodu basılmaz.

## 8) Arayüz / yardım metinleri (rapora girmez)

Buton, ipucu, uyarı ve sürüm notları rapor metni değildir: `index.html` (yardım
penceresi) ve `assets/app.js` → `VERSION_NOTICES` içinde tutulur. Bu envanterin
kapsamı **belge çıktısıdır**.

## 9) Danışmana sorulacaklar

Aşağıdakiler **hukuki/etik beyan** niteliğinde; metin değişikliğinden önce netleşmeli:

1. `DEFAULT_METHOD` — yapılan/yapılmayan işi anlatan yöntem paragrafı.
2. `annexLegalText` — **kullanılan dayanakların künyesi**: metin, doğrulanmamış mevzuat/standart atfı kullanılmamasını söyler; danışmana soru, gerçekten kullanılan rehber/standart varsa tam künyesinin (başlık, sürüm, tarih) ne olacağıdır.
3. `impartialityTemplate` / beyan alanı — tarafsızlığı etkileyebilecek hâl.
4. `defaultLimitations`, `defaultConclusion` — sınırlılık ve sonuç çerçevesi.
5. `integrityNote` — işlem günlüğü ve hash iddialarının sınırı.
6. `deliveryCheckNote` — teslim kontrol listesinin “onay değildir” sınırı.
7. `techIntro`, `techNote` — teknik ortam ve araç künyesinin beyan sınırı.

> **Not:** Uygulama hukuki görüş üretmez; bu metinler bilirkişinin beyanı/teknik
> açıklamasıdır. Mevzuat maddesi ve uzmanlık alanı künyesi **doğrulanmadan** yazılmaz.
