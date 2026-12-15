> **Güncel (2026-12-15): v2.772 canlı.** Bu dosyadaki ayrıntılı geçmiş v2.758 civarındandır. Güncel durum, sıradaki iş ve ertelenenler için **`docs/DEVIR_NOTU.md`** ve **`docs/KALAN_ISLER.md`** esastır. Bu oturum kapandı; yeni oturumda önce `AGENTS.md`, `docs/DEVIR_NOTU.md`, `docs/KALAN_ISLER.md` okunur.

# Yeni Oturum Talimatı — v2.758

> **Durum (v2.744):** İnceleme çalışma alanı profesyonel düzen turu tamamlandı (tek metin yüzeyi, tam genişlik, oyuncu kartı, bölüm dizini + aktif kart, gruplu araç çubuğu; yeni `assets/review-layer.css`). Deşifre 1. ve 2. aşama ile **3. aşama (3A klavye modları + ölçüm, 3B mobil mini oynatıcı, 3C yardım + erişilebilirlik)** tamamlandı. **v2.714:** konuşmacı renk noktaları üç temada ≥3:1, şerit çubukları tam opak, sepya ikincil metin AA, yardım yinelenen paragrafı kaldırıldı. **v2.715:** satırdaki konuşmacı adı tıklanabilir süzgeç; filtre çipleri ikon + kısa ad + sayı; “⋯” menüsündeki hız tekrarı kaldırıldı; yardım penceresi kaydırılan gövdeye alındı. **v2.716:** ana dalgada imleç zamanı. **v2.717:** fazladan sınır düğmeleri kaldırıldı; ana dalgada sınır sürükleme; “⋮ → Çoğalt (üst üste)”. **v2.718:** “Kontrol %” ve “Kapsam %” ayrıldı; boşluk beyanı. **v2.719:** Sorular Dosya → 10; İnceleme'de Sorular/Yöntem sekmeleri kaldırıldı. **v2.720:** yardım sayfası içindekiler + arama + üç çizim. **v2.721:** rapor kapak/künye varsayılanları + erken teslim; yardım paragraf genişliği tam. **v2.722:** erken teslim UYAP gönderim tarihine göre; kapak/künye “varsayılana dön”; Dosya sırası. **v2.723:** zoom sonrası bölüme gitme + sınır tutamaçları. **v2.724:** yavaş dinleme 0,1×–2×, “↺ 2 sn” (R), “⇄↑/⇄↓” öteki konuşmacı. **v2.725:** bölüm düzenlemedeki ayrı “Zaman / dalga” paneli ve manuel Başlangıç/Süre/Bitiş girişleri kaldırıldı; hassas sınır ve A–B ana eksendeki “Sınır” panelinde. **v2.726:** spektrogram viridis renk ölçeği + göreli dB; aktif sınır mavi/diğerleri sarı; A–B saydam bandı; sınır değişiklikleri ana dalga ve spektrogramda eş zamanlı. **v2.727:** zaman ekseni sürüklenebilir (84–360 px, çift tık sıfırlama); spek açıkken konuşmacı şeridi/dalga açılınca tuval yatayda şişmez. **v2.728:** sol/sağ panel genişlikleri sürüklenebilir; zoom’da çalarken imleç takibi (H); filtreler ikon-only ve canlı; kapsam belirgin; “Kontrol” tekrarı kaldırıldı; araçlar “⋯” menüsünden çıktı. **v2.729:** yumuşak imleç takibi (%65, dalga 30 fps, spek 10 fps); geniş spek önbelleği, kayma sırasında FFT yok. **v2.730:** spek + dalga birlikte açıkken dalga yarı saydam; spek renkleri daha görünür. **v2.731:** deşifre listesinde kelime vurgusu + kelimeye tıklama; tek tık konum, çift tık kelimeyi dinlet, Alt+tık A–B; Alt+←/→ kelime gezinmesi; vurgu yalnız listede. **v2.732:** liste yoğunluğu Akış/Dizin (tercih hatırlanır) + canlı satır takibi (elle kaydırmaya saygılı). **v2.733:** dinleme modu (Dinle/L) sağ düzenleme panelini katlar, liste genişler; aynı metin iki yerde görünmez. **v2.734:** “Ses: hazır” yalnız sorun varsa görünür; model çıktısı tek düğme + kapatılabilir kutu; durum satırı “Bölüm durumu”. **v2.735:** yardımda tüm kısayollar (F/G/O/D/L/Alt+ok/Alt+Enter) + durum çipleri ve model çıktısı açıklaması. **v2.736:** model farkı metnin altında otomatik katlanabilir blok; metin alanı dikey büyütülebilir. **v2.737:** alt kısayol listesi yardımla eşitlendi; eksik kısayol testle korunuyor. **v2.738:** oynatma metin odağını bırakır; F8 güvenli oynat/durdur; yerel metin yardımcısı planı. **v2.739:** kelimeye sağ tık/uzun bas menüsü (dinlet, A–B, zaman, etiket, not) + düzenleme odağı korunur. **v2.740:** deşifre yazım işaretleri (`çu-`, `çuuğ-`, `…`, tekrar, kendini düzeltme) + rapor anahtarı beş tablo. **v2.741:** Ayarlar → Yardımcı yerel sunucu bağlantı testi (metin göndermez). **v2.742:** hazır adresler + model otomatik doldurma. **v2.743:** seçili metin önerisi + fark + kabul/ret; otomatik uygulama yok. **v2.744:** otomatik token retry; delil günlüğüne AI kaydı yok; genel yardımcı planı. **v2.745:** tek ortak yardımcı penceresi + görev kaydı. **v2.746:** yardımcıya kelime menüsü, bölüm ⋮ menüsü ve Ctrl+Shift+Y girişleri. **v2.747:** Llama Windows 9931 hazır adresi. **v2.748:** rapor yöntem/sınırlılık/sonuç alanlarında yerel yardımcı. **v2.749:** uyarılar tek tek onaylanır; soru cevabı yardımcısı. **v2.750:** uzun metinler parçalara bölünür. **v2.751:** seçmeli kısa özet (model yok). **v2.752:** komut paleti, mobil alt sayfa, oturum sayacı. **v2.753:** numarasız RAPOR ÖZETİ. **v2.754:** Bulgular’da kayıt kayıt görünürlük. **v2.755:** başlık/sıra/alt başlıklı gösterim. **v2.756:** kişi anahtarı + kayıt kontrol özeti. **v2.757:** isteğe bağlı BÖLÜM NO sütunu. **v2.758:** Bulgular tablo yoğunluğu. **V1 kullanıcı kararıyla atlandı.** Sıradaki: **aday 2 — hazır düzen sadeleştirmesi**; plan [`YEREL_YARDIMCI_GENEL_PLANI.md`](YEREL_YARDIMCI_GENEL_PLANI.md).

> Bu dosya sıfırdan açılan oturumun **ilk talimatıdır**. Önce oku; sonra koda dokun.
> **Durum (2026-12-10):** v2.517–v2.698 tamamlandı. **v2.698 deşifre ekranı tek metin yüzeyi.** **v2.697 fizikî dosya kapatma + tarih + iki USB + mükerrer bildirimi.** **v2.684 görsel belge kopyası + UDF yerleşimi.** **v2.673 kapak/künye ortak alanlar + hizalama; mükerrer tablo sadeleşmesi.** Parça turu TAMAM; deşifre alanında canlı gözlem (v2.596), raporda konuşmacı–metin zaman grafiği (v2.597), UDF görünürlük düzeltmesi (v2.598) üst üste satırı (v2.599) çubuk grafik (v2.600), PNG görsel (v2.601) sade grafik (v2.602) yazı standardı (v2.603) KOD/ETİKET tablosu (v2.604) satır etiketleri (v2.605) etiket aynen gösterimi (v2.606) atanmamış satır (v2.607) Bulgular alt parçaları (v2.608) hiyerarşik ayarlar (v2.609) kompakt bölüm listesi (v2.610) detay odağı (v2.611) zaman çizelgesinde konum (v2.612) ve konum senkronu (v2.613) ve telefon zili ayrımı (v2.614) ve hassas duruş/ince sınır (v2.615) ve detay odağı menü düzeltmesi (v2.616) ve konuşmacı atama temizliği (v2.617) ve rapor tek durum rozeti (v2.618) ve tek çıktı menüsü (v2.619) ve önizleme sığdırma (v2.620) ve bölüm düzenleyici üç bölüm (v2.621) ve kontrol modu kilidi (v2.622), belge yapısı (v2.623) rapor önizlemesinde yakınlaştırma (v2.624) üst yazıda da yakınlaştırma (v2.625) gerçek yakınlaştırma (v2.626) üst yazının sahaya yayılması (v2.627) iskelet listesinin kaydırılması (v2.628) mükerrer kayıt bütünlüğü (v2.629) mükerrerlerin inceleme dışı sayılması (v2.630) kontrolden tamamen çıkarılması (v2.631) GÖZLEM kapalı notunun kaldırılması (v2.632) sınırlılık metinlerinin sadeleştirilmesi (v2.633) 56.12 kapsam tekrarının kaldırılması (v2.634) tam adın tek yere indirilmesi (v2.635) eski dosya parça göçü (v2.636) ve kapsam paragrafının kodu tekrarlamaması (v2.637) eklendi. Sıradaki **aday**: **okuma metni + konuşmacı etiketleme** (v2.692); ayrıntı [`OKUMA_METNI_DEVIR.md`](OKUMA_METNI_DEVIR.md). Gerçek cihaz doğrulaması ayrı ve sonraki adaydır.
> Kullanıcı yeni bir sürüm için açık onay vermediyse **önce onay al**.
>
> **Son iş özeti (v2.596–v2.623):** Deşifrede canlı konuşmacı şeridi + ortam sesi filtresi; raporda konuşmacı–metin zaman grafiği (PNG; HTML/DOCX/UDF aynı, UDF `<image>`); Bulgular 8 alt parça + hiyerarşik/kompakt ayarlar; detay odağı (⤢/Esc); konuşmacı şeridinde tıkla/sürükle; kaydırınca liste/detay/şerit/süre **anlık senkron**; S1/S2 etiketi ilk bölüme. Ayrıntı: `docs/DEVIR_NOTU.md` → “SON DURUM”.

## 1. Okuma sırası

1. `AGENTS.md` — depo kuralları, sürüm ve değişmez çalışma disiplini (otomatik yüklenir).
2. `docs/AGENT_2_DEVIR.md` — Agent 2'nin kapsamı, önceki incelemesi, çalışma yetenekleri ve açık sınırları.
3. `docs/DEVIR_NOTU.md` — son ürün durumu, tamamlanan işler ve devir bağlamı.
3b. `docs/DESIFRE_EKRANI_DEVIR.md` — deşifre ekranı 2. aşama devri: Inspector, tek zaman ekseni, kabul ölçütleri, riskler.
4. `docs/BAKANLIK_UYUM_MATRISI.md` — 32 ilke; kalan 2 kısmi ve 6 uygulama dışı madde.
5. `docs/BELGE_TASARIM_STANDARDI.md` §8 — UDF aralık/punto.
6. `docs/UI_DENETIMI.md` §17 ve `docs/REGRESYON_KAPISI.md` §0.
7. Görev UI ile ilgiliyse `.agents/skills/akis-ui-quality/SKILL.md`; sürüm/yayınla ilgiliyse `.agents/skills/akis-release/SKILL.md`; kod denetimi için `.agents/skills/akis-code-review/SKILL.md`.

## 2. İlk doğrulama (kod değiştirmeden)

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --statik
node tools/ui-denetim.mjs --kati    # 96 hücre (6 genişlik)
git log --oneline -3; git status --short
curl -s https://azmisahin-gov.github.io/akis/version.json
```

Beklenen: **4482 birim + 612 şema** yeşil; akış **246/246**; `akis-denetimi --kati` **0**; `ui-denetim --kati` **96 hücre 0**; canlı `version.json` **2.723** (doğrulandı).

## 3. Sıradaki iş (onaya tabi)

> Güncel kalan işler listesi: [`KALAN_ISLER.md`](KALAN_ISLER.md).
> Uygulama sırası ve kabul kapıları: [`UYGULAMA_SIRASI_PLANI.md`](UYGULAMA_SIRASI_PLANI.md).

- **Yardım + erişilebilirlik (v2.704):** yardım güncel; aria-keyshortcuts; spek role=img; `docs/ERISILEBILIRLIK.md` denetim kaydı.
- **Mobil mini oynatıcı (v2.703):** sabit çubukta süre + ince ilerleme; çubuk sarar; aria-valuetext; hareket azaltma.
- **Klavye modları (v2.702):** Serbest/Oku/Düzenle/Zaman/İncele; Oku karar ve bozma tuşlarını kapatır; 500 bölüm ölçümü kayda geçti.
- **Kompakt zaman (v2.701):** Başlangıç/Süre/Bitiş aktif satırda; hassas sınır “Zaman / dalga” altında; auto-follow yalnız otomatik geçişte.
- **Tek zaman ekseni (v2.700):** Dalga/Spek/Konuşmacı katmanları aynı eksende; spek varsayılan kapalı; Ölçümler’de tekrar yok; dalga masaüstünde görünür.
- **Inspector çekmecesi (v2.699):** Konuşmacılar/Ölçümler/Görsel bağlam/Kayıt bilgileri sağdan biner; varsayılan kapalı; I/Esc/Tab; metin daralmaz; mobil alt sayfa.
- **Görseller (v2.684):** Belge kopyası en çok 1600 px/JPEG; UDF görsel genişliği hücreye sığar.
- **Teslim penceresi (v2.683):** İki sütun; teslim kontrolü sürekli görünür; özet sayıları; sade ZIP adı.
- **Tek çıktı (v2.682):** “Belgeler ve Teslim” penceresi; seçili belgeler tek ZIP’te. Bireysel çıktı düğmeleri kaldırıldı.
- **Rapor yerleşimi (v2.681):** Bölüm listesi soldan çekmece; rapor tam genişlikte; önizleme çubuğu yapışkan; çıktı düğmesi iki belgede aynı yerde.
- **Tek çıktı modeli (v2.680):** Üst yazı ve rapor aynı “Çıktılar” penceresinde; üst yazıda 4 ayrı çıktı düğmesi kaldırıldı.
- **Rapor iskeleti (v2.679):** Satır başına tek “⋯” menüsü; iskelet altında tek “Düzen” menüsü; tek “Kontrol” düğmesi; bölüm düzenleyici modal değil (rapor kaydırılabilir).
- **Tek çıktı yeri (v2.678):** Rapor ekranında tek **Çıktılar** düğmesi; tüm çıktılar tek pencerede. UDF birincil; Word/PDF yardımcı; tam rapor ve birleşik gelişmiş.
- **Teslim çıktısı (v2.677):** Birincil **Rapor UDF (EK-1)** + **Üst yazı UDF**; diğerleri “Diğer çıktılar” menüsünde. DOCX yardımcı kopya; tam rapor teslim dosyası değil.
- **Kapak sırası (v2.676):** Paneldeki ↑/↓ sırası klasik kapakta merci/başlık dahil üç çıktıya yansır; künye görünümünde tablo ve bilirkişi satırları sıralıdır.
- **UDF görselleri (v2.675):** yer tutucu U+00B8; gövde görsel paragrafında Alignment yok; hücre içi görselden önce `<space>` ve girintiler. Rapor metni değişmedi.
- **Hazırlık satırları (v2.674):** “Konuşmacı atanmamış”, “Anlamlı metin yok”, “Anlaşılmadı”, “Seviye ölçümü” ve “0 bayt” satırları doğru bölümü/kaydı açar; 0 bayt yanlış pozitifi düzeltildi. Rapor metni ve üç çıktı değişmedi.
- **Kapak/künye + mükerrer (v2.673):** Ortak alanlar, aç/kapat + sıra, başlık/içerik hizası; mükerrer tablo sadeleşti. **Bilirkişi doğrulaması bekleniyor.** Belge sayfası v2.675 adayı.
- **Gerçek cihaz:** iPhone/Android’de PWA kurulumu, dokunma hedefleri, çevrimdışı açılış, uzun kayıt, oynatma/duraklat, odak modu, Bakanlık usul kontrolü.
- **Uyum denetimi:** Bakanlık matrisindeki kalan 2 kısmi ve 6 uygulama dışı maddeyi gözden geçir.
- **Kabul:** gerçek telefonda PWA açılır, çevrimdışı çalışır, uzun kayıtta dalga/oynatıcı çökmez; bulgular yazılı.
- **Kapı:** `ui-denetim --kati` 96 hücre 0; `akis-denetimi --kati` 0; akış **196/196**; `rapor-tutarlilik` değişmeden.
- **Bekletilen:** Bulgular ayarları (kullanıcı isteğiyle); kayıt kayıt özelleştirme aday.
- **Sonraki aday:** Gerçek cihaz doğrulaması (iPhone/Android PWA, dokunma, çevrimdışı, uzun kayıt).

## 4. Değişmezler

- Rapor metinleri, bölüm sırası, üç çıktı (HTML/DOCX/UDF) ve `assets/schema.js` **değişmez** (yeni alan gerekiyorsa şema + normalize + üç çıktı birlikte).
- **Tek sürüm = tek konu**; bir sürüm bitmeden sonrakine geçilmez.
- **Önce kıran test**, sonra düzeltme; testler yeşil olmadan commit/push yok.
- **Sürüm zinciri:** `APP_VERSION`, `CHANGELOG.md`, `docs/YOL_HARITASI.md`, `index.html` altı `?v=`, `version.json`, `AGENTS.md`, `docs/DEVIR_NOTU.md`.
- Commit mesajları **Türkçe**; push sonrası **canlı `version.json`** doğrulanır.
- Kullanıcı onayı olmadan görünür tasarımda büyük yön değişikliği yapılmaz.

## 5. v2.520–v2.637’te kapanan işler

- **Görev akışı:** süreç “ŞİMDİ” kartı `nextStep`ten; rapor kapısında tek birincil eylem.
- **Kart kaldırıldı (v2.521):** sayfa başlıklarındaki “SIRADAKİ ADIM” kartı yok.
- **Genişletilmiş kapı (v2.522):** 64 hücre 0.
- **Görsel sadeleştirme (v2.523):** tek satır kabuk; Dosya ilk sekme tek ekran.
- **Dar ekran (v2.524):** başlık eylemleri alt satırda; sürüm bildirimi kaydırılır.
- **Dikey metin (v2.525):** dosya adı harf harf kırılmıyor.
- **İnceleme doğruluğu (v2.526):** kapsam paneli itmez; %100’de “Kontrol tamam”; bozuk kayıt tablosu.
- **Mükerrer kayıt (v2.527–v2.532):** aynı SHA-256 tablosu; ikinci kayıt açılmaz; bölümlü kopya gizlenir/taşınır.
- **Bakanlık yazıları (v2.528, v2.533):** yedi ayrı belge; UDF/DOCX; rapora girmez.
- **Alan denetimi (v2.529):** künye ve yazı alanları ayrı eksik listesi.
- **Uyum matrisi (v2.530):** 32 ilke; 24 karşılanıyor, 2 kısmi, 6 uygulama dışı.
- **Yazılar merkezi (v2.534):** 10 satır tek listede; Dosya başlığından açılır.
- **UDF tipografi (v2.535):** SpaceAbove/SpaceBelow + 0.08; başlık puntoları DOCX ile aynı.
- **Mobil yerleşim (v2.536):** iç kırpma, alt menü örtüşmesi, boş alt menü, 44 px hedef, 16 px giriş; 96 hücre.
- **Gezinme kabuğu (v2.537):** hash rotası, geri/ileri, derin bağlantı, yenilemede yer; akış 49/49.
- **İkon + ipucu (v2.538):** `assets/icons.js` SVG set; `.info-i` dokunmada açılır; akış 55/55.
- **Mobil rapor (v2.539):** A4 yatay kaydırılır; sıkışmaz; akış 57/57.
- **Çevrimdışı (v2.540):** PWA + SW, persist, Wake Lock/Media Session; akış 63/63.
- **Bellek/paket (v2.541):** WAV blok okuma; 15 dk/120 MB dalga sınırı; paket boyutu uyarısı.
- **Oynatma durumu (v2.542):** tek kaynak; “Tüm kayıt”/“Bölümü dinle”; dar çubuk tek satır.
- **Odak modu (v2.543):** telefonda başlık/liste/araçlar katlanır; metin + çubuk kalır.
- **Uzun etiket (v2.544):** rozet/çip sarar; kart dışına taşmaz; stres denetimde.
- **Bakanlık uyumu (v2.545):** sicil zorunlu, uzmanlık alanı kontrolü, hukuki dil uyarısı, araç beyanı.
- **Bakanlık usul kontrolü (v2.546):** 7 maddelik kişisel usul listesi; rapora girmez, paketle taşınır.
- **Bölüm yönetimi (v2.547–v2.567):** sade rapor düzeni, tek tık taslaklar, takma ad sabitleme, sade envanter, bağımsız nüsha, profil aktarma; bölüm alt parçaları ve kapak/künye alanları sağ çekmeceden yönetilir.
- **Rapor çıktısı (v2.568–v2.579):** kapak hizası, teslim tutanağı üç parça, dengeli düzen, zaman kodu biçimi, kısa bölüm adları, tam rapor/üst yazı tek DOCX ve tek UDF.
- **İnceleme/dinleme (v2.580–v2.594):** soru alanında odak, UDF sayfalama, uyarı yerleşimi, tek tık konuşmacı atama, kanal bazlı dalga/spektrogram, stereo mid/side, dinleme şeridi, filtre çipleri, konuşmacı renkli zaman çizelgesi, odak modu + zaman imleci.
- **Rapor sadeleştirme (v2.595):** konuşmacı zaman çizelgesi tablosu kaldırıldı; arayüzdeki renkli çizelge ve imleç kaldı.
- **Canlı gözlem (v2.596):** deşifre alanında o an konuşan konuşmacı şeridi; üst üste göstergesi; listede canlı satır; zaman çizelgesinde çakışma bandı; “Ortam sesi” filtresi. Plan: `docs/CANLI_GOZLEM_PLANI.md`.
- **Rapor grafiği (v2.597):** Bulgular → kayıt bloğunda konuşmacı–metin zaman grafiği; varsayılan kapalı; üç çıktıda aynı satır/zaman ekseni/dolu hücre sayısı.
- **UDF görünürlüğü (v2.598):** dolu hücrelerde S1/S2 kodu, tam çerçeve ve “Konuşmacı blokları” özeti; renk göstermeyen görüntüleyicide de okunur.
- **Üst üste satırı (v2.599):** grafikte ayrı “Üst üste” satırı (S1+S2) ve “Üst üste aralıkları” özeti; renk gerekmez.
- **Çubuk grafik (v2.600):** geniş tablo yerine 60 karakterlik monospace şerit; `#` konuşma, `X` üst üste; raporu aşağı kaydırmaz.
- **PNG grafik (v2.601):** aynı görsel HTML/DOCX/UDF; UDF’de `<image imageData>`; tablo yok.
- **Sade grafik (v2.602):** kod ve zamanlar PNG içinde; ek metin yok; üst üste renklerle okunur.
- **Yazı standardı (v2.603):** görsel içi yazılar küçültüldü; üstte legend, altta tek satır not.
- **KOD/ETİKET (v2.604):** grafik üstünde KOD | ETİKET tablosu; görsel içi yazılar daha küçük.
- **Satır etiketleri (v2.605):** “S1 KİRACI” görselin içinde; ayrı tablo yok.
- **Etiket aynen (v2.606):** ad büyük harfe çevrilmez; küçük harf + Türkçe karakter.
- **Atanmamış satır (v2.607):** “Konuşmacı belirtilmedi” ve eşleşmeyen etiketler grafikte.
- **Bulgular alt parçaları (v2.608):** 8 parça ayrı aç/kapat; ayar satırları kompakt.
- **Bulgular hiyerarşisi (v2.609):** kayıt bloğu grubu + girinti; sütunlar tablo altında.
- **Kompakt bölüm listesi (v2.610):** 16 px kutular; bölüm listesi iç kaydırması kaldırıldı.
- **Detay odağı (v2.611):** deşifre detayı tam ekran; ⤢/Esc; dalga + konuşmacı şeridi kalır.
- **Zaman çizelgesi (v2.612):** tıkla/sürükle ile konum; ←/→ 5 sn; Home/End.
- **Konum senkronu (v2.613):** kaydırınca liste/detay/şerit/süre birlikte; S1/S2 etiketi ilk bölüme.
- **Telefon zili ayrımı (v2.614):** `phoneRing` gözlemi + `[telefon zili]` etiketi; menü açıklamaları; GÖZLEM sütunu kapalıysa rapor notu.
- **Hassas duruş + ince sınır (v2.615):** bölüm sonunda rAF ile tam duruş; 0,01/0,05/0,1 sn adımlı hassas sınır; canlı hedef.
- **Detay odağı menüleri (v2.616):** odak modunda etiket/gözlem menüleri tıklanabilir; backdrop + uyarı şeridi katmanı düzeltildi.
- **Konuşmacı atamalarını temizle (v2.617):** eski ad/kimlik/otomatik bayrak tek tıkla; bölme taşımaz.
- **Rapor tek durum rozeti (v2.618):** açık/kapalı/arşiv/EK/parçalar/veri yok; güvenli toplu aç/kapat.
- **Tek çıktı menüsü (v2.619):** birincil UDF + “Çıktı” menüsü; kapsam etiketleri.
- **Önizleme sığdırma (v2.620):** Sığdır + görünür Sürekli/Sayfalı + sayfa gezinme; mobilde yatay kaydırma yok.
- **Bölüm düzenleyici üç bölüm (v2.621):** Durum / İçerik / Tablolar; “neden görünmüyor” tek cümle.
- **Kontrol modu kilidi (v2.622):** yapı kilitli; belge araçları tek menüde.
- **Belge yapısı (v2.623):** Üst yazı → EK-1 → EK-2… tek pencerede; “Rapora al”.
- **Önizleme yakınlaştırma (v2.624):** − / % / + / Sıfırla (%75–%200); klavye + / − / 0; yalnız ekran, yazdırma ve üç çıktı değişmez.
- **Üst yazıda da yakınlaştırma (v2.625):** ortak tercih; çubuk etkin belgeye bağlı (üst yazıda rapora özgü kontroller gizli, sayfa sayısı üst yazıya ait).
- **Gerçek yakınlaştırma (v2.626):** kâğıt büyür, satır sonları/sayfa düzeni değişmez, %100 üstünde yatay kaydırılır; “Sığdır” kaldırıldı; “← yatay kaydırın →” ipucu.
- **Üst yazı sahaya yayılır (v2.627):** dar 920 px kutu kaldırıldı; üst yazı raporla aynı zoom davranışında.
- **Sabit iskelet kaydırılır (v2.628):** iskelet sticky kalır, listesi kendi içinde kayar; 28 bölümün tamamı erişilir.
- **Mükerrer kayıt bütünlüğü (v2.629):** GRUP tablosu + özet; hash normalizasyonu; birincil seçimi; otomatik birleştirme kaldırıldı; silme güvenliği.
- **Mükerrerler inceleme dışı (v2.630):** hazırlık yalnız birincili sayar; liste varsayılan gizli; elle birleştirme (boş → kat, bölümlü → koru).
- **Mükerrerler kontrolden çıktı (v2.631):** doğrulama/teslim kontrolü mükerreri saymaz; kontrol maddesi birincil kaydı açar; detayda uyarı.
- **GÖZLEM kapalı notu (v2.632):** sütun kapatılınca “kapalıdır” açıklaması yazılmaz.
- **Sınırlılıklar sade dil (v2.633):** yalnız işi zorlaştıran durumlar; nötr ölçüm satırları ve sonuçtaki ölçüm listesi kaldırıldı.
- **Kapsam tekrarı kapandı (v2.634):** 56.12 paragrafı sınırlılıklar bölümünde kapalı; eski dosyalar da göç eder.
- **56.12 tam adı tek yerde (v2.635):** künye + hukuki dayanak; görevlendirme notu kodu tekrarlamaz.
- **Kapsam parçası göçü (v2.636):** eski dosyada açık kalmış “Kapsam paragrafları” bir kez kapatılır.
- **Kapsam paragrafı kodu tekrarlamaz (v2.637):** alan yalnız künye + hukuki dayanakta; kapsam cümlesi kapsamı anlatır.
- **Akış testi:** `tools/akis-akis-testi.mjs`; 84 kontrol.
- **Görseller (v2.684):** Belge kopyası en çok 1600 px/JPEG; UDF görsel genişliği hücreye sığar.
- **Teslim penceresi (v2.683):** İki sütun; teslim kontrolü sürekli görünür; özet sayıları; sade ZIP adı.
- **Tek çıktı (v2.682):** “Belgeler ve Teslim” penceresi; seçili belgeler tek ZIP’te. Bireysel çıktı düğmeleri kaldırıldı.
- **Rapor yerleşimi (v2.681):** Bölüm listesi soldan çekmece; rapor tam genişlikte; önizleme çubuğu yapışkan; çıktı düğmesi iki belgede aynı yerde.
- **Tek çıktı modeli (v2.680):** Üst yazı ve rapor aynı “Çıktılar” penceresinde; üst yazıda 4 ayrı çıktı düğmesi kaldırıldı.
- **Rapor iskeleti (v2.679):** Satır başına tek “⋯” menüsü; iskelet altında tek “Düzen” menüsü; tek “Kontrol” düğmesi; bölüm düzenleyici modal değil (rapor kaydırılabilir).
- **Tek çıktı yeri (v2.678):** Rapor ekranında tek **Çıktılar** düğmesi; tüm çıktılar tek pencerede. UDF birincil; Word/PDF yardımcı; tam rapor ve birleşik gelişmiş.
- **Teslim çıktısı (v2.677):** Birincil **Rapor UDF (EK-1)** + **Üst yazı UDF**; diğerleri “Diğer çıktılar” menüsünde. DOCX yardımcı kopya; tam rapor teslim dosyası değil.
- **Kapak sırası (v2.676):** Paneldeki ↑/↓ sırası klasik kapakta merci/başlık dahil üç çıktıya yansır; künye görünümünde tablo ve bilirkişi satırları sıralıdır.
- **UDF görselleri (v2.675):** yer tutucu U+00B8; gövde görsel paragrafında Alignment yok; hücre içi görselden önce `<space>` ve girintiler. Rapor metni değişmedi.
- **Hazırlık satırları (v2.674):** “Konuşmacı atanmamış”, “Anlamlı metin yok”, “Anlaşılmadı”, “Seviye ölçümü” ve “0 bayt” satırları doğru bölümü/kaydı açar; 0 bayt yanlış pozitifi düzeltildi. Rapor metni ve üç çıktı değişmedi.
- **Kapak/künye + mükerrer (v2.673):** ortak alanlar; aç/kapat + sıra; başlık/içerik hizası; mükerrer tablo sadeleşti; EK-N; görüntü içeriği incelenmez.
- **Kısa taslak (v2.667):** yöntem/sınırlılık/sonuç için tek paragraf özet.
- **Hukuki atıf denetimi (v2.666):** disiplin 6754 m.13 + Yön. m.48/62; e-imza HMK m.445/2 + Yön. m.85/13.
- **Dizin ağacı kâğıt düzeni (v2.665):** tür özeti, [R]/[V]/[S]/[D], sağa yaslı sütun, tarih çipleri.
- **Dizin ağacı ayrıntıları (v2.664):** kökte özet, klasörde dosya sayısı; boyut/sayı/açıklama/süre aç/kapat.
- **Grafik DOCX sınırı (v2.663):** grafik metin alanına küçültülür; çerçeveli tabloda, boşluklarla.
- **Süre + rapor kilidi (v2.662):** toplam süre birimli; kontrol edilmemiş bölüm varken UDF/DOCX ve teslim kapalı.
- **Üst üste konuşma (v2.661):** farklı konuşmacıların bilinçli çakışması sınır hatası sayılmaz; aynı konuşmacı/yinelenme kontrol ister; ⇄/⚠; zaman filtresi yalnız gerçek sorunları sayar.
- **Rapor metinleri (v2.660):** yöntem iş akışı + süre/boyut; mükerrer yalnız varsa; sınırlılıkta çakışma/tekrar/üst üste ayrı; sonuç toparlayıcı; hukuki dört parça; bulgular adları + parça sırası; envanterde dosya tarihi sütunları (varsayılan kapalı).
- **Okuma metni ayarları (v2.659):** yalnız bölüm düzenleyicide; başlık alanları aç/kapat + ↑↓.
- **Rapor ayarları (v2.658):** “Rapora giren içerik” kaldırıldı; sütunlar ← → ile sıralanır.
- **Okuma metni kompakt (v2.657):** başlık+metin aynı satır; düzen, kod, etiket ve zaman ayrı seçilebilir.
- **Rapor dili (v2.655):** uygulama yönergeleri rapor metninden çıktı.
- **Varsayılan kapalı (v2.656):** CİNSİYET/YAŞ/PERDE sütunları; veri korunur, istenirse açılır.
- **Sade dil (v2.654):** teknik terimler tablosu; sınırlılıklarda ek rapor/itiraz usul notu.
- **Yöntem uçtan uca (v2.653):** yedi paragraf; bölümlendirme, üst üste konuşma, mükerrer, kontrol/teslim; sonuç sürece atıf.
- **Yöntem dili (v2.652):** “otomatik çözümleme” yerine “ön taslak/çözümleme”; mükerrer envanterde.
- **Künye sırası (v2.651):** paneldeki ↑/↓ çıktıya yansır; başlıklar büyük harf.
- **Yöntem alt parçaları (v2.649):** yöntem, bilimsel dayanak ve teknik dayanak ayrı aç/kapat.
- **Sütun genişliği (v2.650):** sütun başlıkları panelinde yüzde; boş otomatik; sıfırla.
- **İkinci kapak görünümü (v2.648):** klasik veya künye benzeri tablo.
- **Deşifre sütun dengesi (v2.647):** zaman sütunu dar, ETİKET geniş; başlık “ZAMAN”.
- **Üst/alt yazı (v2.646):** sol üst, sağ üst, sol alt için hazır veri veya serbest metin; sağ alt sayfa numarası.
- **Sabit önizleme (v2.645):** önizleme çubuğu üstte sabit; belge araçları menüsü kırpılmaz.
- **Sabit önizleme (v2.645):** önizleme çubuğu üstte sabit; belge araçları menüsü kırpılmaz.
- **Resmî yazışma düzeni (v2.644):** edilgen yöntem metni; iki yana yaslı + ilk satır girintili paragraflar.
- **İmza yöntemi (v2.643):** ıslak/e-imza seçimi; e-imzada “e-imza ile imzalanmıştır” satırı; aç/kapat.
- **İmza yöntemi (v2.643):** ıslak/e-imza seçimi; e-imzada “e-imza ile imzalanmıştır” satırı; aç/kapat.
- **Zaman sütunu (v2.638–v2.640):** sabit yüzde kaldırıldı; tarayıcı sütunu metne daraltır. Deşifre başlıkları KOD · ETİKET · DURUM.
- **İmza alanları (v2.641):** altı alan tek tek aç/kapat; sıra ve başlık düzenlenebilir.
- **Kapak/künye (v2.642):** görevlendirme tarihi, verilen süre, rapor tarihi; kurum adı büyük harf; aç/kapat.

## 6. Bitmiş sayılma ölçütü

```bash
bash tools/test.sh                       # yeşil
node tools/akis-akis-testi.mjs           # 247/247
node tools/akis-denetimi.mjs --kati      # 0 bulgu
node tools/ui-denetim.mjs --kati         # 96 hücre 0
node tools/ui-denetim.mjs --ekran        # ekran görüntüleri
```

- Üç çıktı ve rapor metinleri değişmemiş.
- Sürüm zinciri güncel; commit + push + canlı `version.json` doğrulanmış.
