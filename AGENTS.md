# AKİS — Depo Notları (ajanlar için)

Bu dosya AKİS deposunda çalışan ajanlar için **kısa ve güncel** bağlam sağlar.
Tarihsel oturum notlarının tamamı `docs/ARSIV/AGENTS_TAM_GECMISI.md` dosyasındadır.
Buraya yalnız **bugün geçerli** durum, değişmez kurallar ve dosya haritası yazılır.
Amaç: her konuşmaya taşınan bağlamı küçük tutmak.

## DURUM

| | |
|---|---|
| Sürüm | **v2.706** (`assets/app.js` → `APP_VERSION`) |
| Testler | `bash tools/test.sh` → **4468 birim + 612 şema** + rapor/sürüm/duzen/tasarım yeşil; akış testi `node tools/akis-akis-testi.mjs` **245/245**; `ui-denetim --kati` **96 hücre 0** |
| Git | `main` = `origin/main` |
| Canlı | <https://azmisahin-gov.github.io/akis/> → `version.json` = **2.706** (doğrulandı) |
| Açık konu | **v2.706 İnceleme 3 sütun (yayınlandı) (solda kayıtlar, ortada oyuncu + deşifre, sağda bölüm düzenleme) + video sesle senkron sabit kare monitörü.** **v2.705 İnceleme çalışma alanı profesyonel düzen (tek metin yüzeyi, tam genişlik, oyuncu kartı, bölüm dizini + aktif kart, gruplu araç çubuğu; yeni `assets/review-layer.css`).** **Sıradaki: gerçek cihaz doğrulaması (iPhone/Android PWA, VoiceOver/TalkBack); denetim kaydı `docs/ERISILEBILIRLIK.md`.** **v2.704 yardım + erişilebilirlik cilası (aria-keyshortcuts, spek role=img, denetim kaydı)**; **v2.703 mobil mini oynatıcı (süre + ince ilerleme; çubuk sarar; aria-valuetext; hareket azaltma)**; **v2.702 klavye modları (Serbest/Oku/Düzenle/Zaman/İncele; 500 bölüm ölçümü 616 ms, sanallaştırma gerekmedi)**; **v2.701 aktif satırda kompakt zaman (Başlangıç/Süre/Bitiş) + auto-follow ayrımı (canlı vurgu araç çubuğunu soluklaştırmaz)**; **v2.700 tek zaman ekseni katmanları (Dalga/Spek/Konuşmacı aynı eksende; spek varsayılan kapalı; Ölçümler’de tekrar yok; dalga masaüstünde görünür)**; **v2.699 Inspector çekmecesi (Konuşmacılar/Ölçümler/Görsel bağlam/Kayıt bilgileri sağdan biner; I/Esc/Tab; metin daralmaz; mobil alt sayfa)**; **v2.698 deşifre ekranı 1. aşama: tek metin yüzeyi (sağ panel kaldırıldı, satır içi editör, zaman/dalga kapalı, canlı vurgu + kelimeye tıkla-git)**; **v2.697 fizikî dosya kapatma alanları + tarih gösterimi + iki USB paket ayrımı + mükerrer bildirimi**; **v2.696 okuma metni görünümü (A/B/C · S1/S2 · Konuşmacı 1/2, hizalama, yoğunluk, B no, profil)**; **v2.695 zor etiketler (sözünü kesme + fısıltı) ve zor vaka testi**; **v2.694 rapor okuma metni (A/B/C + kişi anahtarı + rol/gözlem etiketleri; HTML/DOCX/UDF aynı)**; **v2.693 okuma metni + konuşmacı etiketleme (A/B/C, belirsiz ?, rol etiketi, anahtar; rapor çıktısı değişmedi)**; **v2.692 fizikî form kaydırma düzeltmesi + belge kopyaları Excel**; **v2.689 rapor metinleri: envanter ad kuralı ayara bağlı, mükerrer özeti/yöntem/sonuç sadeleşti, görsel bağlam kısaldı**; **v2.688 envanter özeti aç/kapat + mükerrer sütun eşleme/taşma düzeltmesi + sade teknik açıklama**; **v2.687 dosya teknik envanteri özetli, numaralı ve kaynaklı (özet tablo + dijital ortam tür/model/seri + #001 + tarih kaynağı)**; **v2.686 mükerrer dosya tespiti grup bazlı (rol + tam SHA-256 + teknik açıklama + delil zinciri sınırı)**; **v2.685 zaman çakışması rapor çıktısını kilitler (kayıt/bölüm listeli uyarı + doğru bölüme git + ekran-only balon)**; **v2.684 görsel belge kopyası 1600 px/JPEG + UDF görsel genişliği hücreye sığar**; **v2.683 teslim penceresi iki sütun**; **v2.682 tek çıktı: “Belgeler ve Teslim”**; **v2.681 rapor yerleşimi**; **v2.680 tek çıktı modeli**; **v2.679 rapor iskeleti sadeleşti**; **v2.678 tek çıktı yeri**; **v2.677 teslim çıktısı netleşti**; **v2.676 kapak sırası panelden gelir (merci/başlık dahil)**; **v2.675 UDF görsel yer tutucusu (U+00B8) + hücre `<space>`**; **v2.674 hazırlık satırları doğru bölüme gider (konuşmacısız / anlamlı metin yok / 0 bayt / seviye)**; **v2.673 kapak/künye ortak alanlar + hizalama; mükerrer tablo sadeleşmesi; delil görselleri tek liste**; **Bölüm turu tamamlandı** (#4→#27, v2.437–v2.461). **v2.463 belge tazeliği**; **v2.464 tüm bölümler açık**; **v2.465 maddi unsurlar hiyerarşisi**; **v2.466 aynı cihaz tek kayıt**; **v2.467 kalem ↔ ortam bağı**; **v2.468 Deliller kaynakları**; **v2.469 kaynak özeti**; **v2.470 UYAP kaynak akışı**; **v2.471 deşifre alanı üstte**; **v2.472 üst şerit kaldırıldı**; **v2.473 rapor hazırlığı eksikleri + “git” gezinmesi**; **v2.474 çözümleme uyarı türleri + rapor dili**; **v2.475 kapsam boşluğu gezinmesi**; **v2.476 “Bölüm ekle” etiketi**; **v2.477 sonuç ve kontrol özeti dili**; **v2.478 maddi unsurlar/fizikî teslim + dijital ortam tablosu**; **v2.479 kurum profili ve üst yazı dili**; **v2.480 yöntem metni + hazırlık maddesi**; **v2.481 yöntem üç alt başlık + veriye dayalı taslak**; **v2.482 dosya zamanları + 0 bayt yerleşimi**; **v2.483 okuma metni okunabilirliği**; **v2.484 kapsam sınırları + hukuki dayanak + ağaç**; **v2.485 ağaç kısa kök + monospace**; **v2.486 bilirkişi süreç haritası görünümü**; **v2.487 süreç haritası kaydırma + eski dosya düzeltmesi**; **v2.488 arşivli dosya çalışma dosyası olmaz**; **v2.489 edinim paketi ilerlemesi**; **v2.490 kapsam ve sınırlılık**; **v2.491 kapsam yazıları**; **v2.492 risk ve mevzuat izi**; **v2.493 kapsam yazısı önizleme ve kayıt**; **v2.494 ön envanter/tespit tutanağı**; **v2.495 USB VID/PID (VendorCo/etiket boşluğu)**; **v2.496 edinme aracı 1.5 (sağlam başlatma)**; **v2.497 edinme aracı 1.6 (kendini yükseltir, hata penceresi)**; **v2.498 Edinim 0.2 native indirme (1.6 yedek)**; **v2.499 Edinim 0.2.2 USB VID/PID**. **v2.506 Depolama/platform adaptörü** (tamamlandı); **v2.507 UI envanteri ve ölçümü**; **v2.508 kabuk/gezinme**; **v2.509 formlar**; **v2.510 İnceleme dar ekran**; **v2.511 tablo başlıkları**; **v2.512 katmanlar**; **v2.513 geri bildirim**; **v2.514 erişilebilirlik** (tamamlandı: en küçük yazı 12 px, dokunma hedefi 24 px); **v2.515 performans ve CSS borcu** (tamamlandı: 500 bölümde tuş başına 0,0 ms, kaydırma −98%, rapor −66%; 599 ölü CSS kanıtla silindi); **v2.516 UI regresyon kapısı** (24 hücre 0 bulgu; **kullanıcı onayı alındı, kapı kapandı**); **v2.517 durum modeli ve ilk açılış** (S0 karşılama, durum/çıktı kapıları, etiket birliği); **v2.518 bilgi mimarisi ve tek ev** (Ayarlar sadeleşti, toplu çözümleme İnceleme’de, notlar Dosya’da, işlem geçmişi durum çubuğunda, örnekler Yardım’da; ray duruma göre); **v2.519 Dosya sekmeleri ve arayüz düzeltmeleri** (Ayarlar sızıntısı bitti, Dosya dokuz bölüm sekmeli, işlem geçmişi boşken nedenini söyler, Yardım örnekleri en üstte); **v2.520 görev akışı** (süreç “ŞİMDİ” kartı `nextStep`ten, rapor kapısında tek birincil eylem); **v2.521 sayfa başlığı kartı kaldırıldı** (İnceleme/Rapor düzeni eski hâlinde); **v2.522 genişletilmiş kapı** (64 hücre, 0 bulgu); **v2.523 görsel sadeleştirme** (tek satır kabuk, Dosya ilk sekme tek ekran, boş durum yönlendirmeleri); **v2.524 dar ekran başlıkları** (360’ta başlık eylemleri alt satırda, sürüm bildirimi kaydırılır); **v2.525 dosya adı dikey kırılması**; **v2.526 inceleme doğruluğu** (kapsam paneli itmez, %100’de “Kontrol tamam”, çözümlenemeyen kayıt tablosu); **v2.527 mükerrer kayıt raporu** (aynı SHA-256 tablosu, “Mükerrer” rozeti, hazırlıkta muafiyet); **v2.528 Bakanlık yazıları** (dört ayrı UDF/DOCX); **v2.529 alan denetimi** (künye ve yazı alanları ayrı eksik listesi); **v2.530 Bakanlık uyum matrisi** (32 ilke: 21/5/6); **v2.531 mükerrer kayıt otomatik**; **v2.532 bölümlü mükerrerler** (tek kayıt; raporda tekrarlanmaz); **v2.533 kalan usul yazıları** (Bakanlık yazıları 7; uyum 24/2/6); **v2.534 Yazılar merkezi**; **v2.535 UDF aralık/punto hizası** (SpaceAbove/SpaceBelow + 0.08; başlık puntoları DOCX ile aynı). **UI denetimi 0 bulgu.** **Kullanıcı akışı:** v2.517–v2.567 tamamlandı; parça turu TAMAM; sıradaki aday **gerçek cihaz doğrulaması**. **v2.595:** rapor zaman çizelgesi tablosu kaldırıldı. **v2.594:** odak modu + zaman imleci. **v2.593:** raporda konuşmacı zaman çizelgesi. **v2.592:** konuşmacı renkli zaman çizelgesi. **v2.591:** filtre çipleri ikon. **v2.590:** dinleme şeridi ikonları + belirgin L/R. **v2.589:** kanal bazlı dalga + ikon düğmeler. **v2.588:** dar ekranda kanal açılır listesi. **v2.587:** stereo mid/side dinleme. **v2.586:** kanal bazlı spektrogram. **v2.585:** O tuşu üst üste konuşma. **v2.584:** hızlı konuşmacı düğmeleri dar ekranda sarar. **v2.583:** tek tıkla konuşmacı atama. **v2.582:** uyarılar sayfayı itmiyor. **v2.581:** UDF sayfalama + kapak alanı. **v2.580:** soru alanında odak korunuyor. **v2.579:** üst yazı + rapor tek UDF. **v2.578:** üst yazı + rapor tek DOCX. **v2.577:** tam rapor tek dosya. **v2.576:** dosya adında rapor no + 85/13 notu. **v2.575:** arayüzde kısa bölüm adları. **v2.574:** zaman kodu biçimi. **v2.573:** seviye ve hukuki dayanak metni sadeleşti. **v2.572:** dengeli rapor düzeni. **v2.571:** teslim tutanağı üç parça. **v2.570:** envanterde takma ad birliği + mükerrer parçası. **v2.569:** görevlendirme metni + paragraflar. **v2.568:** kapak hizası + UDF tablo çerçevesi. **v2.567:** künye alanları tek tek. **v2.566:** kapak alanları tek tek. **v2.565:** kalan bölümler de parçalı. **v2.564:** Bulgular parçaları. **v2.563:** konuşmacılar/muhafaza/ambalaj parçaları. **v2.562:** altı tablo bölümünde parçalar. **v2.561:** bütünlük+seviye parçaları. **v2.560:** parça sütunları/sıra/numara; eski sütun paneli kaldırıldı. **v2.559:** envanter 6 parça; eski sütun paneli kapalı. **v2.558:** sol ağaç kaldırıldı; ayarlar sağ çekmecede; alt numara ana numaraya uyar. **v2.557:** bölüm ağacı + sütun çipleri. **v2.556:** Görevlendirme alt bölümleri (parça aç/kapat, Birleşik/Alt başlıklı). **v2.555:** cevaplar boş davranışı (soru yoksa gizli, açıkça açılınca not). **v2.554:** profil dışa/içe aktarma (yalnız düzen, dava verisi yok). **v2.553:** bağımsız inceleme nüshası (kimliksiz yapı+dil; tam anonimleştirme değil). **v2.552:** “Sade envanter” düğmesi; SHA/kanal/örnekleme ana rapordan gizlenir, veri korunur. **v2.551:** teknik sınırlılık taslağı terimi tek cümleyle açıklar (yalnız ölçülen). **v2.550:** KAYIT-01… kayda sabit (aliasSeq); deşifre ekranı rapordaki ad kuralını kullanır. **v2.549:** Rapor → Bölümler’de “Taslakları hazırla”; boş dolar, dolu onay ister. **v2.548:** Rapor → Bölümler’de “Sade rapor (9 bölüm)” hazır düzeni; teknik bölümler kapanır, veri silinmez. **v2.547:** yöntem/sonuç taslakları tamamlanmamış incelemeyi tamamlanmış gibi yazmaz. **v2.546:** Bakanlık usul kontrolü 7 madde (rapora girmez). **v2.537 gezinme:** hash rotası, geri/ileri, derin bağlantı, yenilemede yer koruma. **v2.536 mobil yerleşim:** iç kırpma, alt menü örtüşmesi, boş alt menü, 44 px hedef ve 16 px giriş kapatıldı; `ui-denetim` 6 genişlik (96 hücre). Teşhis `docs/KULLANICI_AKISI_DENETIMI.md`; uygulama `docs/KULLANICI_AKISI_UYGULAMA_PLANI.md`. **Tauri ertelendi.** Plan `docs/SAYFA_DUZENI_PLANI.md`. **v2.596:** deşifre alanında canlı konuşmacı şeridi, üst üste göstergesi ve ortam sesi filtresi; plan `docs/CANLI_GOZLEM_PLANI.md`. **v2.597:** raporda konuşmacı–metin zaman grafiği (varsayılan kapalı, üç çıktı aynı). **v2.598:** UDF’te grafik görünürlüğü (hücrede kod + blok özeti + tam çerçeve). **v2.599:** grafikte “Üst üste” satırı (S1+S2) + aralık özeti. **v2.600:** grafik geniş tablo yerine 60 karakterlik monospace çubuk şerit. **v2.601:** grafik PNG görsel; HTML/DOCX/UDF aynı, UDF’de `<image>`. **v2.602:** grafik yalnız görsel; kod+zaman PNG içinde, ek metin yok. **v2.603:** yazılar küçüldü; üstte legend, altta tek satır not. **v2.604:** grafik üstünde KOD | ETİKET tablosu. **v2.605:** satır etiketi görselde (“S1 KİRACI”); ayrı tablo yok. **v2.606:** etiket aynen (büyük harfe çevrilmez); küçük harf desteği. **v2.607:** atanmamış konuşmacı satırı grafikte. **v2.608:** Bulgular 8 blok alt parçası + kompakt ayarlar. **v2.609:** Bulgular ayarları hiyerarşik (kayıt bloğu grubu). **v2.610:** bölüm listesi kompakt + sayfa kaydırma. **v2.611:** detay paneli tam ekran (⤢/Esc). **v2.612:** konuşmacı şeridinde tıkla/sürükle. **v2.613:** kaydırınca liste/detay/şerit senkron; S1/S2 etiketi. **v2.614:** telefon zili ayrı gözlem (`phoneRing`) + `[telefon zili]`; menü açıklamaları; GÖZLEM sütunu kapalı notu. **v2.615:** bölüm sonunda rAF ile hassas duruş; 0,01/0,05/0,1 sn adımlı hassas sınır; canlı hedef. **v2.616:** detay odağında etiket/gözlem menüleri tıklanabilir (backdrop + uyarı şeridi katmanı). **v2.617:** tüm konuşmacı atamalarını temizle; bölme eski atamayı taşımaz. **v2.618:** rapor bölümlerinde tek durum rozeti; güvenli toplu aç/kapat; tam rapor kapsam onayı. **v2.619:** tek çıktı menüsü; kapsam etiketleri; menü kapalı başlar. **v2.620:** rapor önizlemesi ekrana sığar; görünür Sürekli/Sayfalı + sayfa gezinme. **v2.621:** bölüm düzenleyici Durum/İçerik/Tablolar; “neden görünmüyor” tek cümle. **v2.622:** kontrol modu yapıyı kilitler; belge araçları tek menüde. **v2.623:** belge yapısı (Üst yazı → EK-1 → EK-2…) tek pencerede; “Rapora al”. **v2.624:** rapor önizlemesinde yakınlaştırma (%75–%200; yalnız ekran, yazdırma/üç çıktı değişmez). **v2.625:** üst yazıda da yakınlaştırma; çubuk etkin belgeye bağlı (üst yazıda rapora özgü kontroller gizli). **v2.626:** gerçek yakınlaştırma (kâğıt büyür, düzen sabit, yatay kaydırılır); “Sığdır” kaldırıldı. **v2.627:** üst yazı önizlemesi sahaya yayılır (dar 920 px kutu kaldırıldı); raporla aynı zoom. **v2.628:** sabit iskelet kendi içinde kayar; 28 bölümün tamamı erişilir. **v2.629:** mükerrer kayıt bütünlüğü — GRUP tablosu, hash normalizasyonu, otomatik birleştirme kaldırıldı, silme güvenliği. **v2.630:** mükerrerler inceleme dışı (hazırlık yalnız birincili sayar); liste varsayılan gizli; elle birleştirme (boş → kat, bölümlü → koru). **v2.631:** doğrulama/teslim kontrolü de mükerreri saymaz; kontrol maddesi birincil kaydı açar; mükerrer detayında uyarı. **v2.632:** GÖZLEM sütunu kapalıyken “kapalıdır” notu kaldırıldı. **v2.633:** sınırlılıklar sade dilde; nötr ölçüm satırları ve 56.12 tekrarı kaldırıldı. **v2.634:** eski dosyalarda da 56.12 kapsam paragrafı kapatıldı (kayıt göçü). **v2.635:** 56.12 tam adı raporda tek yerde; görevlendirme notu kodu tekrarlamaz. **v2.636:** eski dosyada açık kalmış “Kapsam paragrafları” bir kez kapatılır (parça şeması göçü). **v2.637:** isteğe bağlı kapsam paragrafı da 56.12 kodunu tekrarlamaz. **v2.638:** zaman sütunu içeriğe göre genişler. **v2.639:** v2.638'in fazla genişliği düzeltildi. **v2.640:** zaman sütununun sabit yüzdesi kaldırıldı; deşifre başlıkları KOD · ETİKET · DURUM. **v2.641:** imza bloğunun altı alanı tek tek aç/kapat. **v2.642:** kapak/künyede görevlendirme tarihi, verilen süre, rapor tarihi (aç/kapat); kurum adı büyük harf. **v2.643:** imza yöntemi (ıslak/e-imza) + “e-imza ile imzalanmıştır” satırı; aç/kapat. **v2.643:** imza yöntemi (ıslak/e-imza) + “e-imza ile imzalanmıştır” satırı; aç/kapat. **v2.644:** edilgen yöntem metni; paragraflar iki yana yaslı + girintili. **v2.645:** önizleme çubuğu sabit; belge araçları menüsü görünür alana konumlanır. **v2.645:** önizleme çubuğu sabit; belge araçları menüsü görünür alana konumlanır. **v2.646:** üst/alt yazı köşeleri (sol üst, sağ üst, sol alt) veri veya serbest metinle özelleştirilebilir. **v2.647:** deşifre sütun dengesi — zaman dar, ETİKET geniş; başlık “ZAMAN”. **v2.648:** ikinci kapak görünümü (klasik / künye tablosu). **v2.649:** yöntem üç alt parça. **v2.650:** sütun genişliği elle (%) — boş otomatik; sıfırla. **v2.651:** künye sırası panelden gelir; alan başlıkları büyük harf. **v2.652:** yöntemde “otomatik çözümleme” terimi kaldırıldı; mükerrer envanterde. **v2.653:** yöntem yedi paragraf, uçtan uca; üst üste konuşma + mükerrer + kontrol/teslim; sonuç sürece atıf. **v2.654:** sade dil teknik terimler tablosu; sınırlılıklarda ek rapor/itiraz usul notu. **v2.655:** rapor metinlerinden uygulama dili (GÖZLEM sütunu, Gözlem işaretle, açıkken) temizlendi. **v2.657:** okuma metni kompakt (başlık+metin aynı satır); düzen/kod/etiket/zaman seçilebilir. **v2.658:** “Rapora giren içerik” kaldırıldı; okuma/metadata/yöntem ayarları bölüm düzenleyicide; sütun sırası ← →. **v2.659:** okuma metni ayarları yalnız bölüm düzenleyicide; başlık alanları parça (aç/kapat + sıra). **v2.667:** kısa taslak düğmesi. **v2.666:** hukuki atıf denetimi (disiplin/e-imza). **v2.665:** dizin ağacı tür özeti + sağa yaslı sütun + tarih çipleri. **v2.664:** dizin ağacı özeti + ayrıntı aç/kapat. **v2.663:** konuşmacı grafiği DOCX’te sayfaya sığar. **v2.662:** süre birimli + kontrol edilmemiş bölümde rapor kilidi. **v2.661:** üst üste konuşma ile sınır hatası ayrıldı (bilinçli ⇄ / gerçek ⚠; hızlı onay engellenmez). **v2.660:** rapor metinleri veriden üretilir (yöntem iş akışı + toplam süre/boyut; mükerrer paragrafı yalnız varsa; sınırlılıkta çakışma/tekrar/üst üste ayrı; sonuç toparlayıcı; hukuki dayanak dört parça; bulgular adları + parça sırası; envanterde dosya tarihi sütunları varsayılan kapalı). **Sıradaki aday gerçek cihaz doğrulaması.** **Devir: `docs/DEVIR_NOTU.md` · yeni oturum: `docs/YENI_OTURUM_TALIMATI.md`** |

## Hızlı doğrulama (her oturum başı)

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
git log --oneline -3; git status --short
curl -s https://azmisahin-gov.github.io/akis/version.json
```

## Repo haritası

| Yol | Ne |
|---|---|
| `index.html` | Tek sayfa iskeleti (modül `app.js`; `?v=` sürümlü) |
| `assets/app.js` | Uygulama mantığı (durum, çözümleme, rapor üretimi) |
| `assets/views.js` | Görünüm kaydı: ray etiketi/ikon/sıra/grup, sayfa başlığı (DOM yok) |
| `assets/icons.js` | Tek kaynaklı inline SVG ikon seti (ray/araç/eylem) |
| `service-worker.js` · `manifest.json` | PWA/çevrimdışı kabuk; SW sürümü `APP_VERSION` ile artar |
| `assets/commands.js` | Komut kaydı: eylem kimliği/etiket/kısayol/DOM hedefi (DOM yok) |
| `assets/help-content.js` | Yardım penceresi metni; yalnız **güncel** davranış (tarihçe arşivde) |
| `assets/schema.js` | Saf şema/normalize/merge; DOM yok; test aynı dosyayı kullanır |
| `assets/report-model.js` | Saf rapor modeli (sıra/numara/revizyon karşılaştırma) |
| `assets/tokens.css` · `app.css` · `shell.css` · `reading-layer.css` | Tema/kabuk/okuma katmanı (yükleme sırası önemli) |
| `templates/BOS.udf` | UDF üretiminin temeli (ikili dosya) |
| `sample_data/` | Kurgusal test verisi + demo `.akis` |
| `docs/` | Güncel planlar, standartlar, mimari; tarihsel arşiv `docs/ARSIV/` (yeni oturumda okunmaz) |
| `tools/` | `test.sh` + `*.mjs` testleri; UI ölçümü `tools/ui-denetim.mjs` (+ taban), performans `tools/performans-testi.mjs`, CSS borcu `tools/css-borcu.mjs` |
| `.agents/skills/` · `.openhands/microagents/repo.md` | Agent 2 ve OpenHands uyumlu, konuya göre yüklenen proje becerileri; eski V0 repo ajanı için kısa uyumluluk köprüsü |

## Değişmez ürün kuralları

- Python/Node **ürün çalışma zamanı değildir**; uygulama tarayıcıda çalışır (GitHub Pages, `main` kökü).
- **Rapor bilirkişi adına yazılır.** Çıktıda uygulama adı/sürümü geçmez.
- **Üç çıktı (HTML/DOCX/UDF) aynı metni** üretir (`rapor-tutarlilik-testi`).
- **Rapor tek gövdedir:** rapor içi ek katmanı yoktur; ayrı belge ekleri üst yazıdadır (EK-1 rapor, EK-2…).
- **Ölçülmeyen değer yazılmaz**; ölçüm yoksa satır yok, boş alan "—" ile uydurulmaz.
- **E-imza üretilmez, UYAP'a gönderim yapılmaz.** UYAP alındısı/imzalı UDF beyandır.
- **Orijinal ses değiştirilmez.** Kontrol edilmeyen deşifre onaylı gösterilmez.
- **Ağır ML işleri** (kaynak ayrıştırma, konuşmacı kimlik tespiti, montaj tespiti) yapılmış gibi gösterilmez.
- **Mevzuat atfı doğrulanmadan** rapora yazılmaz; uygulama uydurma künye üretmez.
- **Kırpma yasak:** sığmayan öğe sarar; `overflow:hidden` ile sessiz kesme olmaz.
- **Zaman çakışması çıktıyı kilitler:** aynı konuşmacının gerçek zaman çakışması (bilinçli üst üste konuşma hariç) giderilmeden rapor yazdırılamaz, EK-1/tam/birleşik rapor ve belge ZIP’i üretilemez; uyarı hangi kayıt/bölüm olduğunu söyler ve oraya götürür.
- **Sessiz hata yasak:** yazma/silme/aktarma başarısızsa kullanıcı görür (`role=alert`) ve ne yapacağını bilir.
- **Kök dizin = yayın:** köke rapor/medya koymayın; çıktılar `.gitignore`'da.

## Değişmez teknik kurallar

- **Tek kaynak:** bölüm/ek tanımı, numara, TOC, tablo sütunları, rapor metinleri tek yerden gelir.
- **Kod ≠ etiket:** durum/rol/cinsiyet/ortam kodları ASCII sabit; Türkçe metin `*_LABEL`den türetilir. Karşılaştırma **kodla** yapılır.
- **Bölüm anahtarları anlamlıdır** (`assignment`, `findings`…); eski `s1…s6`/`kapak`/`toc` alias ile okunur.
- **Kimlik:** dosya/kayıt/bölüm/soru/konuşmacı `id` taşır. **Referans id ile** kurulur (`segment.speakerId`, `question.evidence[].segmentId`); ad/indeks ile değil.
- **Kullanıcının yazdığı her şey dosya verisidir:** yeni alan eklerken `isEmptyCase` + normalize + çıktı birlikte güncellenir.
- **Düz alan ↔ iç içe alan** yazımı `CASE_MIRROR` ile eşlenir; yoksa yazma sessizce kaybolur.
- **Bölüm alanı değişikliği `input` olayıyla** işlenir (sentetik testte `input` da gönder).
- **`scrollIntoView` genel olarak kullanılmaz** (üst kapları kaydırır); kaydırma mutlak hesaplanır. İki bilinçli istisna: dar ekranda (≤900 px) bölüm detayına getirme (`revealSegDetail`) ve `block:'nearest'` ile kapsama/konuşmacı paneli. Yeni kullanım eklenmez.
- **Modül importları sürümlüdür:** `./schema.js?v=${APP_VERSION}`; yeni modülde aynı desen.
- **Rapor kâğıdı `contentEditable` değildir;** düzenleme model alanlarını yazan panelde olur (üç çıktı eşitliği).
- **Yeni sekme/panel:** yükseklik dayatmayın; kırpmayı `scrollHeight > clientHeight` ile ölçün.
- **Ölçüm şemaları sürümlenir** (`LEVELS_SCHEMA`, `SILENCE_SCHEMA`…); eski kayıt atılır, yeniden ölçülür.
- **Gömülü metadata okuyucusu sürümlenir** (`EMBEDDED_READER`); okuyucu iyileşince `embedded.reader` eski kayıtlar bir kez yeniden okunur.
- **Beyan ≠ etiket:** `origin.recordingAt/recordingDevice` kullanıcı beyanıdır; `origin.embedded` dosya etiketidir. Etiket beyana **otomatik yazılmaz**.
- **Sürükle-bırak tek yol değildir:** düğme/menü/klavye yedeği korunur.
- **Yazarken ağır iş tuş yolunda yapılmaz:** özet/satır tazelemesi 200–250 ms geciktirilir, kaydırma kare başına işlenir; metin alanı anında tepki verir (`tools/performans-testi.mjs`).
- **Ölü CSS kanıtla silinir:** `tools/css-borcu.mjs`; çözümleme haritası ve 24 ekran görüntüsü aynı olmadan silme yok.

## v3 veri şeması (özet)

v3 veri şeması `assets/schema.js` içindedir; tarayıcıya bağımlı değildir.
- **Kimlik:** her varlık `id` taşır. **Referans id ile** kurulur; indeks/ad ile bağlanmaz.
- **Kod ≠ etiket:** kodlar ASCII (`pending`, `approved`, `inaudible`, `relisten`…); etiket `STATUS_LABEL`/`REVIEW_LABEL`den gelir.
- **Kalıcı ≠ geçici:** `uiTab`, `activeSeg`, `progress`, `playbackRate` oturumluktur; şemaya yazılmaz.
- **Delil günlüğü** yalnız `logEvent()`/`logEntry()` ile yazılır (hash zinciri).
- **Genişletme:** bilinmeyen alan korunur; `normalizeCase()` eksik alanı tamamlar.

## Çalışma disiplini

1. **Tek konu, tek sürüm.** Konu bitmeden ikincisine geçilmez.
2. **Önce kıran test, sonra düzeltme.** Test, düzeltme yokken KALMALI.
3. **Ölç, tahmin etme.** DOM/IndexedDB/gerçek ses davranışı gerçek Chromium'da tıklanır.
4. **Sürümü birlikte artır:** `APP_VERSION` + `CHANGELOG.md` başlığı + `docs/YOL_HARITASI.md` + `index.html` beş `?v=` (dört çekirdek + shell.css) + `version.json`.
5. **Push doğrulanmadan iş bitmiş sayılmaz:** `git ls-remote` + Pages `built` + canlı `version.json`.
6. Commit mesajları **Türkçe**.
7. **Kullanıcıya ne kazandığını/kaybettiğini yaz** (CHANGELOG "KULLANICI NE GÖRECEK" + yardım ekranı + gerekirse sürüm notu).

## Sürüm şeması

Biçim `MAJOR.MINOR`. **Güncel sürüm: v2.706.**

Tek kaynak `assets/app.js` → `APP_VERSION`. Arayüz etiketi oradan yazılır.
Her güncellemede dört yer birlikte: `APP_VERSION`, `CHANGELOG.md` yeni `## vX.Y`,
`docs/YOL_HARITASI.md`, `index.html` `?v=` parametreleri (+ `version.json`).

## Belge hijyeni (ÖNEMLİ)

- **`AGENTS.md` append-only günlük DEĞİLDİR.** Yeni oturum notlarını buraya eklemeyin; bu dosya kısa kalmalıdır (hedef: < 300 satır).
- Oturum geçmişi/ayrıntı `docs/ARSIV/AGENTS_TAM_GECMISI.md` dosyasına yazılır.
- `CHANGELOG.md` ve `docs/YOL_HARITASI.md` yalnız **son ~40 sürümü** tutar; eskiler `docs/ARSIV/` altındadır.
- Uygulama içi `VERSION_NOTICES` de **son 40 sürüm + kritik v2.87** ile sınırlıdır; eskiler `docs/ARSIV/SURUM_NOTLARI_ARSIV.md` içindedir.
- Bu kural, ajan bağlamının (her konuşmaya giren metin) şişmesini önler.

## Ayrıntı nerede?

| Konu | Belge |
|---|---|
| Tüm tarihsel oturum notları / eski kurallar | `docs/ARSIV/AGENTS_TAM_GECMISI.md` |
| Sürüm geçmişi (tam) | `CHANGELOG.md` + `docs/ARSIV/CHANGELOG_ARSIV.md` |
| Yol haritası (tam) | `docs/YOL_HARITASI.md` + `docs/ARSIV/YOL_HARITASI_ARSIV.md` |
| Özellik envanteri | `docs/OZELLIKLER.md` |
| Mimari | `docs/MIMARI.md` |
| Rapor metinleri envanteri | `docs/METIN_ENVANTERI.md` |
| Rapor anlaşılabilirliği / ses gömme araştırması | `docs/ARASTIRMA_RAPOR_ANLASILABILIRLIK.md` |
| Çalışma standartları | `docs/STANDARTLAR.md` |
| Alan sistemi | `docs/ALAN_SISTEMI.md` |
| Bilirkişilik çerçevesi | `docs/BILIRKISILIK_CERCEVESI.md` |
| Bakanlık 32 ilke uyum matrisi | `docs/BAKANLIK_UYUM_MATRISI.md` |
| Tarihsel planlar (okunmaz) | `docs/ARSIV/OKUBENI.md` |
| Gelecek planı | `docs/GELECEK_PLANI.md` |
| Görsel/video bağlam planı | `docs/GORSEL_VIDEO_DELIL_PLANI.md` |
| Kalan işler listesi | `docs/KALAN_ISLER.md` |
| Rapor bölümleri iyileştirme planı (v2.426+) | `docs/RAPOR_BOLUMLERI_PLANI.md` |
| Web UI sağlamlaştırma planı (Tauri ertelendi) | `docs/SAYFA_DUZENI_PLANI.md` |
| UI denetimi / bulgular | `docs/UI_DENETIMI.md` |
| Rapor bölümleri analizi, öncelik ve kararlar | `docs/RAPOR_BOLUM_ANALIZI.md` |
| Rapor ekranı değerlendirmesi ve sadeleştirme planı (v2.618+) | `docs/RAPOR_EKRANI_DEGERLENDIRME.md` |
| **Agent 2 devir kaydı** | `docs/AGENT_2_DEVIR.md` — yetenek/sınır, OpenHands uyumluluğu ve v2.546 başlangıç noktası |
| **Devir notu (yeni oturum ilk talimatı)** | `docs/DEVIR_NOTU.md` |
| **Edinim (native edinme aracı)** | [azmisahin-gov/edinim](https://github.com/azmisahin-gov/edinim) · v0.2.2 · devir: `docs/DEVIR_NOTU.md` |
| **Yerel ajan ortamı (Agent Canvas + DeepSeek)** | `docs/YEREL_KURULUM.md` |
