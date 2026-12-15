# Kalan İşler — v2.772 sonrası

> **Durum:** Sürüm **v2.772** (canlı version.json doğrulandı). Bu belge yalnız **yapılmayan / doğrulanmayan /
> karar bekleyen** işleri listeler.

## 0. Bu turda tamamlananlar

- **v2.772:** Konuşmacı zaman grafiğinde Konuşmacı Kodu/Etiketi ve Kişi Kodu/Etiketi ayrı açılıp kapatılır; uzun kişi başlıkları “Kişi Anahtarı / Kişi Kodu / Kişi Etiketi” olarak kısaldı; grafik notu seçime uyar.
- **v2.771:** Bulgular ve kayıt konuşmacı tablolarında KİŞİ KODU ve KİŞİ ETİKETİ ayrı sütunlar; konuşmacı zaman grafiğinde kişi kodu parantez içinde. S1/S2 kayıt içi, A/B/C dosya geneli kişi; mevcut sıra korunur.
- **v2.770:** Bulgular deşifre tablosuna KİŞİ (A/B/C) sütunu eklendi; kayıt içi S1/S2 ve ETİKET korunur. Kişi bağı yoksa —, belirsizse A?; sütun kapatılabilir; eski dosyalarda ETİKET’ten sonra gelir.
- **v2.769:** Ses seviyesi bölümü yeni dosyada kapalı; ölçüm saklanır. Kırpılma varsa Kontrol panelinde uyarı + tek tıkla aç; Sınırlılıklarda kısa uyarı korunur.
- **v2.768:** Hazır düzen tek listede: Dengeli/Sade/Tam seçimi + Uygula + Varsayılana dön + Geçerli (Dengeli/Sade/Tam/Varsayılan/Özel) etiketi. Eski iki düğme kaldırıldı; veri silinmez, Ctrl+Z.
- **v2.767:** Deşifre gösterim dili sadeleşti: [anlaşılmıyor], [kısmen anlaşılmıyor], [eşzamanlı konuşma], [yüksek sesle]; [şüpheli]/[tahmin]/[küfür]/[bağırma]/[gülüşme]/[öksürük] kaldırıldı. Yarım kelime tire (-) ile; A/B/C ve ? anahtara eklendi, K1/K2 kaldırıldı; zaman kodu [SS:DD:SS.mmm] tanımlandı. Tanımsız [etiket] rapor çıktısını kilitler.
- **v2.766:** Belirsiz okuma notuna bölüm numarası eklendi: “B003 · zaman — iki okuma (seçilen)”; deşifre tablosundaki NO/BÖLÜM NO ile eşleşir.
- **v2.765:** “Ses kayıtlarının çözümlenmesi” başlığı düzenlenir; kişi anahtarı bağımsız ana parça (giriş kapalıyken de çıkar, ↑/↓ ile sıralanır); yeni dosyalarda Bulgular “Alt başlıklı”; varsayılan kayıt alt parça sırası: özet → bilgi → teknik uyarılar → konuşmacı → zaman grafiği → deşifre → belirsiz okuma notları.
- **v2.764:** Bulgular ayarları ağaç düzeni: Görünüm → Bölüm parçaları → Kayıtlar → Kayıt alt parçaları (girintili) → Sütun sırası/başlığı. “Kayıt blokları” → “Kayıtlar”; “İncelenemeyen kayıtlar” → “Çözümlenemeyen kayıtlar”. Bulgular giriş metni düzenlenebilir; varsayılan metin + kayıtlı metin + yerel yardımcı (yalnız yazım/resmî dil).
- **v2.763:** Rapor metni yalnız nihai bulgular: uygulama/ayar dili yok; eksik incelemede çıktı kilitli + “İnceleme bölümüne git”; “yeniden dinlenecek/bekliyor/makine taslağı” cümleleri raporda yok; kayıt inceleme özeti nihai; dosya geneli kişi anahtarı; belirsiz okuma notları ayrı parça; “Teknik uyarılar”.
- **v2.762:** Rapor ayarları “Sütunlar” sekmesi; sütun paneli açık, Bulgular tablosu en üstte; “Bulgular bölüm ayarlarını aç” kısayolu; “Sırayı sıfırla / Genişlikleri sıfırla / Tümünü varsayılana döndür”; NO sütununun 27% + kalın ilk-sütun kuralı ezildi; Bulgular ayarları başlıklara ayrıldı.
- **v2.761:** Sütun sırası düzeltmesi: eski dosyalarda saklı varsayılan sıra bir kez NO başa çekilir (özel sıra korunur); çipler tablodaki gerçek sırayı izler; “Sütun başlıkları · genişlik · sıra” düğmesi Rapor ayarları → Sütunlar sekmesini açar.
- **v2.760:** Bulgular deşifre tablosu sütun düzeni: NO başlığı ve ilk sıra, B001 biçimi, Bulgular’a özel kısa zaman (varsayılan), sütun sırası/başlığı paneli kısayolu.
- **v2.759:** Bulgular’da kayıt düzeyi görünürlük (“Bu kaydı Bulgular’da göster”); boş kayıt başlığı ve 0 bayt numara boşluğu giderildi; kayıt kontrol özeti durumları tek tek yazar, onaylayan ada çevrilir; boş deşifre hücresi “—”.
- **v2.758:** Bulgular’a tablo yoğunluğu (Rapor varsayılanı/Rahat/Sıkı); yalnız Bulgular tabloları.
- **v2.757:** Bulgular’a isteğe bağlı BÖLÜM NO sütunu; kapalıyken genişlikler değişmez.
- **v2.756:** Bulgular’a kişi anahtarı + kayıt kontrol özeti (okuma metninden); yeni dosyada açık, eskide kapalı.
- **v2.755:** Bulgular’da kayıt kayıt başlık/sıra + alt başlıklı gösterim; tek “Kayıt bloğu” düzenleyicisi.
- **v2.754:** Bulgular’da kayıt kayıt parça görünürlüğü; seçili kaydın alt parçaları ayrı açılır/kapanır; üç çıktı aynı.
- **v2.753:** Numarasız RAPOR ÖZETİ; yalnız sayı/durum/bölüm işareti, yöntem/sınırlılık/sonuç metnini okumaz, model kullanmaz.
- **v2.752:** Komut paleti (Ctrl+K), mobil alt sayfa, oturumluk yardımcı sayacı.
- **v2.751:** Seçmeli kısa özet (en çok 3 cümle, model yok, salt okunur); terim tutarlılığı deterministik Aa panelinde.
- **v2.750:** Uzun metinler (4000+) paragraf/cümle sınırından parçalanır; parça sayısı önizlemede, birleştirme farkta; ayırıcılar korunur.
- **v2.749:** Uyarılar tek tek onaylanır; kaynakta olmayan sayı/ad farkta işaretlenir. Soru cevabı yardımcısı (dayanaklarla) eklendi.
- **v2.748:** Rapor yöntem/sınırlılık/sonuç alanlarında yerel yardımcı; önizleme → Gönder → fark → kabul/ret; yeni bilgi/ölçüm/iddia yasağı.
- **v2.747:** Llama Windows 9931 hazır adresi; sistem tepsisi uygulaması `llama serve` yönetir, varsayılan port 9931.
- **v2.746:** Yardımcıya üç giriş: kelime sağ tık/uzun bas menüsü, bölüm ⋮ menüsü ve Ctrl+Shift+Y. Seçim varsa seçim, yoksa kelime/bölüm gönderilir; önizleme ve kabul/ret aynı.
- **v2.745:** Ortak Yardımcı penceresi + `assets/assistant-tasks.js` görev kaydı; deşifre düzeltme akışı çekirdeğe taşındı. Satır içi bant kaldırıldı; önizleme → Gönder → fark → kabul/ret korunur.
- **v2.744:** Yerel yardımcı otomatik token retry (1024→2048→4096), reasoning algılama, zaman aşımı 30 sn; **delil günlüğüne AI/model kaydı kaldırıldı**. Genel kullanım planı: `docs/YEREL_YARDIMCI_GENEL_PLANI.md`.
- **v2.743:** Yerel yardımcı seçili metin önerisi: önizleme → Gönder → fark → kabul/ret; yeni sayı/özel ad uyarısı; günlükte yalnız üst veri/hash.
- **v2.742:** Yerel yardımcı hazır adres düğmeleri (Ollama/llama.cpp/LM Studio/vLLM) + bağlantı testinde model listesi ve boş model alanına otomatik ilk model.
- **v2.741:** Yerel metin yardımcısı ayarı (Ayarlar → Yardımcı) + bağlantı testi; yalnız model listesi, metin göndermez; genel adres reddi; anahtar kaydedilmez.
- **v2.740:** Deşifre yazım işaretleri (`çu-`, `çuuğ-`, `…`, tekrar, kendini düzeltme); etiket menüsünde yazım işaretleri; rapor anahtarı beş tablo; tanımsız etiket uyarısı.
- **v2.739:** Kelime menüsü: sağ tık/uzun bas (dinlet, A–B, zamanı kopyala, etiket, not) + düzenleme odağı korunur; Shift+F10; `review-layer.css` sürüm zincirine alındı.
- **v2.704:** Yardım + erişilebilirlik: Inspector/Esc/modlar/katmanlar, aria-keyshortcuts, spek role=img, `docs/ERISILEBILIRLIK.md`.
- **v2.703:** Mobil mini oynatıcı: süre + ince ilerleme; çubuk sarar; `aria-valuetext`; hareket azaltmada geçiş kapalı.
- **v2.702:** Klavye modları (Serbest/Oku/Düzenle/Zaman/İncele) + 500 bölüm performans ölçümü; tam sanallaştırma gerekmedi.
- **v2.701:** Aktif satırda kompakt zaman (Başlangıç/Süre/Bitiş); hassas sınır “Zaman / dalga” altında; `auto-follow` yalnız otomatik geçişte.
- **v2.700:** Tek zaman ekseni: Dalga/Spek/Konuşmacı katmanları aynı eksende; spek varsayılan kapalı ve talep üzerine; Ölçümler’deki ikinci spektrogram kaldırıldı; dalga masaüstünde görünür.
- **v2.699:** Inspector çekmecesi: Konuşmacılar, Ölçümler, Görsel bağlam ve Kayıt bilgileri üst sekmelerden çıkıp sağdan açılan çekmeceye taşındı. Varsayılan kapalı; düğme/I açar, Esc kapatır, Tab çekmecede döner; metin daralmaz; 760 px altında alt sayfa.
- **v2.696:** Okuma metni görünümü: etiket şeması, hizalama, yoğunluk, bölüm no ve rapor profili; HTML/DOCX/UDF aynı.
- **v2.695:** Zor etiketler: sözünü kesme + fısıltı; zor vaka testi (4 ses, aynı S1 farklı kişi).
- **v2.694:** Rapor okuma metni mahkeme okumasına geçti: A/B/C, kişi anahtarı, rol/gözlem etiketleri; HTML/DOCX/UDF aynı. Ayrıntılı tablo Kanıt tablosu olarak korundu.
- **v2.693:** Okuma metni + konuşmacı etiketleme dikey dilimi: A/B/C kişi bağı, `match`/`roleTag`, etiketleme sihirbazı, mahkeme okuması/resmî transcript ekranı ve dosya geneli anahtar. Rapor çıktısı değişmedi.
- **v2.692:** Fizikî dosya formu yazarken sayfa kaymaz; belge kopyaları Excel alır.
- **v2.684:** Görsel belge kopyası en çok 1600 px/JPEG; UDF görsel genişliği hücreye sığar (taşma/üst üste binme bitti).
- **v2.683:** Teslim penceresi geniş/iki sütun; kontrol listesi sürekli görünür; özet sayıları; sade ZIP adı.
- **v2.682:** Tek çıktı: “Belgeler ve Teslim” penceresi, tek ZIP; bireysel çıktı düğmeleri kaldırıldı.
- **v2.681:** Rapor yerleşimi: bölüm listesi soldan çekmece, rapor tam genişlikte, önizleme çubuğu yapışkan, çıktı düğmesi sabit.
- **v2.680:** Tek çıktı modeli: üst yazı ve rapor aynı “Çıktılar” penceresinde; üst yazıdaki 4 ayrı çıktı düğmesi kaldırıldı.
- **v2.679:** Rapor iskeleti sadeleşti: satır başına tek “⋯” menüsü, tek “Düzen” menüsü, tek “Kontrol” düğmesi; bölüm düzenleyici modal değil (rapor kaydırılabilir).
- **v2.678:** Rapor ekranında tek çıktı yeri: “Çıktılar” penceresi. UDF birincil; Word/PDF yardımcı; tam rapor ve birleşik çıktı gelişmiş.
- **v2.677:** Rapor ekranı teslim çıktısı netleşti — Rapor UDF (EK-1) + Üst yazı UDF birincil; DOCX yardımcı; tam rapor teslim dosyası değil.
- **v2.676:** Kapak sırası panelden gelir; merci/başlık dahil tüm alanlar üç çıktıda aynı sırada. Künye görünümünde tablo/bilirkişi sırası da panelden.
- **v2.675:** UDF görselleri UYAP 5.4.20 yapısına çekildi (U+00B8 yer tutucu, gövde Alignment yok, hücre `<space>`); rapor metni değişmedi.
- **v2.674:** Hazırlık satırları doğru bölüme gider — konuşmacısız / anlamlı metin yok / anlaşılmadı / seviye / 0 bayt; 0 bayt yanlış pozitifi düzeltildi; rapor metni değişmedi.
- **v2.668–v2.670:** Görsel bağlam — delil paketinden resim, video karesi, kaynak/
  zaman/SHA-256, isteğe bağlı rapor bölümü, iki sütunlu çalışma alanı, görsel
  boyutu ve künye alanları.
- **v2.671–v2.672:** Delil görselleri tek listede; ilgili kayıt seçimi; Deliller
  sayfası kaydırma düzeltmesi.
- **v2.673:** Kapak/künye ortak alanları + başlık/içerik hizası; mükerrer
  tablosunda aynı ad + SHA-256 paket tekrarının kaldırılması; genel görsel
  açıklaması.

## 0b. Sıradaki uygulama sırası (2026-12-14, kullanıcı onayına tabi)

Ayrıntılı sıra, kapsam ve kabul kapıları:
[`UYGULAMA_SIRASI_PLANI.md`](UYGULAMA_SIRASI_PLANI.md).

1. ~~**S1 — Kelime eylemleri + düzenleme odağı**~~ — **v2.739'da yapıldı.**
2. ~~**S2 — Deşifre gösterim standardı**~~ — **v2.740'da yapıldı.**
3. ~~**V1 — Saha doğrulama penceresi**~~ — **kullanıcı 2026-12-14'te gerçek cihazda çalıştığını bildirdi; ayrıntılı pencere gerekmiyor.**
4. ~~**S3 — Yerel yardımcı ayar + bağlantı testi**~~ — **v2.741'de yapıldı.**
5. ~~**S4 — Seçili metin önerisi + diff + kabul/ret**~~ — **v2.743'te yapıldı; v2.744'te otomatik token/temiz günlük.**
6. ~~**Genel yardımcı çekirdeği (v2.745)**~~ — **yapıldı:** görev kaydı + ortak pencere.
7. ~~**Rapor görevleri (v2.748)**~~ — **yapıldı.**
8. ~~**Soru cevabı (v2.749)**~~ — **yapıldı.**
9. ~~**Terim tutarlılığı ve seçmeli özet (v2.751)**~~ — **yapıldı.**
10. ~~**E kalanları (v2.752)**~~ — **yapıldı.**
11. ~~**Hâkim özeti (RAPOR ÖZETİ)**~~ — **v2.753'te yapıldı.**
12. ~~**V1 gerçek cihaz saha doğrulaması**~~ — **kullanıcı doğruladı (2026-12-14): çalışıyor, sorun yok.**
13. **S5 — Tarayıcı içi küçük model pilotu** — önceki ölçüm olumsuz; yeni
   model/donanım kanıtı olmadan açılmaz.

## 1. Ürün / özellik olarak yapılmayanlar

| Öncelik | İş | Durum | Not |
|---|---|---|---|
| **P0** | **Okuma metni + konuşmacı etiketleme** | v2.693–v2.696 tamamlandı | `docs/OKUMA_METNI_DEVIR.md`; okuma metni planı tamamlandı. |
| **P0** | **Gerçek cihaz doğrulaması** | **Kullanıcı doğruladı (2026-12-14)** | iPhone/Android üzerinde çalıştığını bildirdi; sorun yok. Ayrıntılı V1 kontrol listesi ayrıca yapılmadı. |
| **P0** | **Belge sayfası görüntüsü** | Yapılmadı | PDF/Word/Excel sayfasını görsel bağlama ekleme. Şu an yalnız **resim dosyası** ve **video karesi** var; belge sayfası yok. Plan: v2.675. |
| **P0** | **EK-N + gerçek UYAP/print doğrulaması** | Kısmi | Bölümü mevcut “belge ekine taşı” ile EK-N’ye taşıma var; görsellerin EK-N’de ve **gerçek UYAP Editör**’de görünümü kullanıcı doğrulaması bekliyor. **V1-3.** |
| **P1** | **Bulgular ayarları** | **Tamam (v2.755–v2.756)** | Kayıt kayıt görünürlük/başlık/sıra + alt başlık; kişi anahtarı ve kontrol özeti. Tablo yoğunluğu da yapıldı. |
| **P1** | **Hazır düzen sadeleştirmesi** | **Tamam (v2.768)** | Tek liste (Dengeli/Sade/Tam) + Uygula + Varsayılana dön + Geçerli (Dengeli/Sade/Tam/Varsayılan/Özel) etiketi. 3+1 seçildi. |
| **P1** | **Ses seviyesi bölümü varsayılanı** | **Tamam (v2.769)** | Yeni dosyada kapalı; kırpılma varsa Kontrol panelinde uyarı + tek tıkla aç. Ölçüm saklanır. |
| **P2** | **Kamuya açık anonim özet** | Yapılmadı | Ayrı çıktı; güçlü redaksiyon; açık etiket; hukuki teyit. **Düzen ≠ anonimleştirme.** |
| **P2** | **Tablo/sütun tam özelleştirme** | Kısmi | Genişlik ve sıra altyapısı var; sürükle-bırak sıra, profil saklama ve üç çıktıda birebir uygulama kalan işler. |
| **P1** | **Deşifre gösterim standardı** | **v2.740 yapıldı** | `çu-`, `çuuğ-`, `…`, tekrar, kendini düzeltme; rapor anahtarı beş tablo, üç çıktıda aynı. |
| **P2** | **LLM yerel yazı yardımcısı** | **S3 + S4 yapıldı (v2.741–v2.743)** | Ayar, hazır adresler, seçili metin önerisi + fark + kabul/ret. Otomatik uygulama yok. |
| **P2** | **Delil Tier 2 (tam DD imajı)** | Öneri | Tier 1 mantıksal kopya var; tam imaj/silinmiş veri yok. Kurgusal USB’de test şartıyla. |
| **P3** | **Tauri / masaüstü** | Ertelendi | Web UI turu kapandı; masaüstü çalışması şimdilik yapılmayacak. |

## 1b. Araştırma — rapor anlaşılabilirliği (2026-12-09)

Ayrıntı: [`ARASTIRMA_RAPOR_ANLASILABILIRLIK.md`](ARASTIRMA_RAPOR_ANLASILABILIRLIK.md)

- **Hâkim özeti (P1 aday):** 1 sayfa, veriden üretilen, yeni iddia eklemeyen
  özet; “bu rapor neyi kapsar / neyi kapsamaz”.
- **Bulgular’a ROL sütunu veya metin işareti (P1 aday):** `[Ç]`, `[T]`, `[A]`
  gibi; renk/ikon değil.
- **Transkripsiyon işaretleri anahtarı (P1/P2):** üst üste, kesme, fısıltı,
  telefon, çocuk, arka plan, anlaşılmıyor.
- **Gri tonlama / siyah-beyaz testi (P2):** renk tek başına anlam taşımasın.
- **Ses gömme kararı:** UDF’ye ses gömülmez; PDF/A-3 yalnız özel talep ve
  mahkeme doğrulaması varsa. Varsayılan: ses ayrı delil + SHA-256 + zincir.

## 1c. v2.767–v2.772’den ertelenen gösterim/yardımcı işleri (kayıt altında)

> Bu maddeler v2.767 kapsamına alınmadı; unutulmaması için burada tutulur.
> Her biri ayrı sürüm/karar gerektirir; hiçbiri sessizce uygulanmaz.

| # | İş | Neden ertelendi? | Karar / kabul |
|---|---|---|---|
| 1 | **Yalnız kullanılan işaretler** anahtarı | Tam sözlük kısa raporda uzun; v2.767’de tanımsız etiket kilidi geldi. | Varsayılan “yalnız kullanılan” mı, “tam sözlük” mü? |
| 2 | **Metin etiketi ↔ gözlem işareti tekrarı** | Aynı olay iki katmanda görünebiliyor. | Hangi katman ne zaman; hangisi kaldırılacak? |
| 3 | **Duraklama / tamamlanmamış ifade / teknik kesinti** ayrımı | `…` iki durumu kapsıyor; `[kesinti]` teknik kopma. | `…` yeterli mi; ayrı işaret gerekli mi? |
| 4 | **Lehçe / yabancı dil / tercüme** kuralları | Duyulan biçim korunuyor; tercüme ayrı işlem. | Yazılı kural + sınırlılık metni. |
| 5 | **ASR kör dinleme / ikinci uzman kontrolü** | Yalnız uygulama/UI iş akışı; **rapora ASR girmeyecek.** | İlk dinleme ASR’siz mi; ikinci kontrol zorunlu mu? |
| 6 | **EK-N — Jeffersonian teknik ek** | Ana raporda Jeffersonian yok; isteğe bağlı ayrı EK-N. | Hangi işaretler (`↑`, `↓`, `::`, `(1.2)`…), hangi durumda? |
| 7 | **Konuşmacılar tablosunu ikiye ayırma** | Tablo hem A/B/C kişileri hem S1/S2 kayıt konuşmacılarını karıştırıyor; başlıklar KOD/ETİKET kaldı. | “Kişiler” (A/B/C) + “Kayıt Konuşmacıları” (S1/S2) olarak ayır; başlıklar Kişi Kodu/Etiketi ve Konuşmacı Kodu/Etiketi olsun. |
| 8 | **Kişi Anahtarı’nın otomatik gizlenmesi** | Kişi sütunları/grafik etiketleri kapalıyken anahtar hâlâ görünebilir. | Kişi bilgisi hiçbir yerde görünmüyorsa anahtarı otomatik kapat; okuma metni açıksa açık kalsın. |

## 2. Doğrulama bekleyenler

- **Yerel yardımcı gerçek sunucu — DOĞRULANDI (2026-12-14):** **Llama Windows** (Windows sistem tepsisi; `llama serve` sürecini yönetir; varsayılan port **9931**) · OpenAI uyumlu `http://localhost:9931` · 1 model · `ggml-org/gemma-4-E2B-it-GGUF:Q8_0`. Bağlantı testi gerçek sunucuda başarılı; metin gönderilmedi.
- **Gerçek delil paketiyle uçtan uca test:** 18 video + 8 resimli pakette
  resimlerin **Deliller → Delil görselleri** panelinde görünmesi, kayda
  bağlanması ve rapora girmesi.
- **Gerçek UYAP Editör:** konuşmacı grafiği ve görsel bağlam görsellerinin
  görünürlüğü, sayfa taşması, yazdırma kalitesi.
- **Gerçek cihaz:** kullanıcı 2026-12-14'te çalıştığını bildirdi; ayrıntılı kontrol listesi gerekmiyor.
- **Bakanlık 32 ilke:** 25 karşılanıyor, **1 kısmi** (sicil/uzmanlık alanının
  bölge kurulu kaydından doğrulanması), **6 uygulama dışı** (kişisel usul).
- **7 maddelik kişisel usul kontrolü:** rapora girmez; bilirkişi işaretler.
- **UYAP alındısı / e-imza:** uygulama üretmez; bilirkişi kendi yetkili
  ortamında tamamlar.

> Not: Bilirkişi daha önce aynı delil ZIP’ini bir kez yeniden yüklediyse ve
> “N resim alındı” gördüyse **tekrar yüklemesi gerekmez**. Resimler
> **Deliller → Delil görselleri** panelinde; ana kayıt listesinde değil.

## 3. Karar bekleyenler

1. ~~**Bulgular ayarları:** kayıt kayıt özelleştirme, başlık, sıra~~ — **v2.755'te tamamlandı.**
2. ~~**Hazır düzen:** 3+1 mi, yalnız Dengeli + Tam mı?~~ — **v2.768’de 3+1 olarak uygulandı.**
3. ~~**Ses seviyesi:** varsayılan kapalı mı, açık mı?~~ — **v2.769’da kapalı + kırpılma uyarısı olarak uygulandı.**
4. **Kamuya açık anonim özet:** ayrı çıktı olarak yapılsın mı?
5. **LLM:** yerel model kabul edilebilir mi; hangi kapsam?
6. **Delil Tier 2:** gerekli mi; donanım write-blocker alınacak mı?
7. **Tauri:** ne zaman, hangi kapsamda?

## 4. Teknik borç / bilinen sorunlar

- **UI önizleme ile DOCX/UDF görsel farkı:** içerik aynı; görsel/ölçü farkı
  ertelendi (`docs/BILINEN_SORUNLAR.md` §6).
- **UDF `U+200B`:** uzun SHA-256 satırlarında görünmez satır kırma karakteri;
  kopyala-yapıştırda metne sızabilir. Düşük öncelik.
- **`templates/BOS.udf` ikili dosya:** git geçmişinde okunamaz; kaynağı kullanıcı
  belgesi.
- **Prettier/biçim borcu:** `package.json` ve sabit Prettier sürümü yok; toplu
  biçimlendirme ayrı sürümde testlerle yapılmalı.
- **Denetim örneği varyant doğrulayıcısı:** `tools/denetim-varyant-dogrula.mjs`
  `app.js` içindeki `storage/platform` importlarını sıyamadığı için
  “app.js import sıyırma hatası” veriyor. Ürün testlerini etkilemiyor; araç
  onarılmalı.
- **Denetim örneği sürümü:** `sample_data/denetim/2026-214` v2.462 snapshot’ı;
  v2.673 üreticisiyle yeniden üretilmediği için güncel rapor görünümünü birebir
  temsil etmiyor olabilir.
- **500 bölümlü dosyada rapor ilk çizimi:** ~0,6–0,7 sn; bilinen performans
  sınırı. Tuş başına işlem akıcı.
- **Tarihsel plan metinleri:** `docs/GELECEK_PLANI.md` içindeki eski öncelik
  listeleri tarihsel; güncel sürüm v2.766.

## 5. Önerilen sıra (kullanıcı onayına tabi)

1. Bilirkişi doğrulaması: kapak/künye, mükerrer tablosu, delil görselleri.
2. **Belge sayfası görüntüsü** (PDF/Word/Excel) — v2.675 adayı.
3. **EK-N + gerçek UYAP/print** doğrulaması.
4. ~~**Gerçek cihaz** doğrulaması~~ — kullanıcı doğruladı (2026-12-14).
5. ~~**Bulgular ayarları**~~ — tamamlandı.
6. ~~**Hazır düzen sadeleştirmesi**~~ — **v2.768’de tamamlandı.**
7. ~~**Ses seviyesi varsayılanı**~~ — **v2.769’da tamamlandı.**
8. **Kamuya açık anonim özet** (hukuki teyit) — sıradaki karar.
9. **Tablo/sütun tam özelleştirme**.
10. **LLM / Tier 2 / Tauri** (uzun vade).
