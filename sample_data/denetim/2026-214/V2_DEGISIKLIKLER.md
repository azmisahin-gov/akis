# V2 DÜZELTMELERİ — 2026/214 E.

Bu dosya, ilk PDF denetiminde (ChatGPT) bulunan sorunlara karşı yapılan
düzeltmeleri ve her düzeltmenin kanıtını gösterir.

| # | İlk denetim bulgusu | V2 durumu | Kanıt |
|---|---|---|---|
| 1 | Kayıt-03, CD’den 10:10’da edinilmeden önce 09:35’te metadata okunmuş ve 09:30’da dosyaya eklenmiş görünüyordu. | **Düzeltildi.** `m3.addedAt = 10:10`; metadata okuma `10:11`; günlük sırası edinim → SHA → metadata. | `case.json` → `materials[m3].addedAt`, `origin.embedded.readAt`, `log[]`; `dogrula.sh` “m3 dosyaya ekleme = CD edinimi” ve “m3 metadata okuma edinimden sonra”. |
| 2 | İade tablosunda 0/4 iade; USB/CD/zarf “Durum/mühür değişti”; dizi pusulası “İade edilmedi”; kapatma notu “iade edildi” diyordu. | **Düzeltildi.** Dizi pusulası `returned:true`; materyallerin kendi mühürleri korunarak iade işaretlendi; dış zarf M-4 ile yeniden mühürlendi. Tablo “İade edildi” der. | `case.json` → `physicalFile.items[]`; `dogrula.sh` “tüm fizikî materyaller iade edildi”. |
| 3 | Kayıt-02’deki “Ev sahibi” (116 Hz) K2 ile eşleştirilmemiş; eşleştirme yöntemi açıklanmamış. | **Düzeltildi.** `m2-sp2.personId = p2`; yöntem ve sınırlılık metnine eşleştirme yöntemi ve “56.11 kimlik tespiti değildir” eklendi. | `case.json` → `materials[m2].speakers`, `report.methodText`, `report.limitationsText`; `dogrula.sh` “m2 S2 kişiye bağlı” ve “yöntem 56.11 ayrımını yazıyor”. |
| 4 | Kayıt-03’te 00:03.087–00:03.137 arasında 50 ms çakışma; Kayıt-02’de üst üste konuşma; kapsam boşlukları ve zaman sorunları zaman kodlarıyla gösterilmiyordu. | **Düzeltildi (ana dosya).** Kayıt-03 sınırı 00:03.137’de bitişik; üst üste konuşmada yalnız baskın konuşmacının sözü yazıldığı açıklandı; “ZAMAN VE KAPSAM NOTU” eklendi. Çakışma senaryosu `varyantlar/zaman_sorunu` içinde korunur. | `case.json` → `m3-s2.start`, `report.blocks[b2]`, `report.limitationsText`; `dogrula.sh` “m3 zaman çakışması yok”. |
| 5 | 5. soru “cevap girilmemiştir” deyip ardından “fatura yok” diyordu; 214 sayfalık dosyanın hangi belgelerine dayanıldığı yazmıyordu. | **Düzeltildi.** 5. soru artık cevaplı: “Fizikî dosyanın 214 sayfası 11.11.2026’da gözden geçirilmiş; fatura/hesap dökümüne rastlanmamıştır.” Cevapsız soru senaryosu `varyantlar/baglanmamis_etiket` içinde korunur. | `case.json` → `questions[q5].answer`; `dogrula.sh` “tüm sorular cevaplı” ve “5. soru dosya taramasına dayanıyor”. |
| 6 | Yöntem bilimsel olarak yeterince ayrıntılı değildi: yazılım, perde aralığı, çakışma yönetimi, konuşmacı eşleştirme yöntemi. | **Düzeltildi.** Yöntem metnine 10 ms zaman çözünürlüğü, 20 ms sessizlik penceresi, 200 ms perde penceresi, otokorelasyon, write-blocker, çakışma ve 56.11 sınırı eklendi. | `case.json` → `report.methodText`; `dogrula.sh` “yöntem perde penceresini yazıyor”. |
| 7 | PDF’de yalnız “İmza” etiketi var; e-imza yok. | **Rapor gövdesi değişmedi; paket notu eklendi.** PDF imzasız örnek nüshadır; ıslak/e-imza asıl nüshada aranır. Uygulama e-imza üretmez. | `OKUBENI.md`, `denetim/00_DENETIM_BILGI_FORMU.md`. |
| 8 | 56.12 uzmanlık alanı ile konuşmacı eşleştirmesi (56.11) sınırı ayrılmamıştı. | **Düzeltildi.** Yöntem ve sınırlılıklarda “adli ses kimliklendirmesi (56.11) değildir; kimlik tespiti yapılmamıştır” yazar. | `report.methodText`, `report.limitationsText`; `dogrula.sh` “yöntem 56.11 ayrımını yazıyor”. |
| 9 | Dizi pusulası teslim edildiği hâlde “İade edilmedi” görünüyordu. | **Düzeltildi.** `pf4.returned:true`; iade özeti 4/4. | `case.json` → `physicalFile.items[pf4]`; `dogrula.sh`. |
| 10 | “Şüpheli bölüm hangisi?” sorusu yanıtsızdı. | **Düzeltildi.** Kayıt 3’ün ilk bölümü (00:00:00.100–00:00:03.137) perde ölçümünde şüpheli; kimlik değerlendirmesinde kullanılmadı. | `report.limitationsText`; `dogrula.sh` “şüpheli olarak işaretlenmiştir”. |
| 11 | Kronoloji tablosu “tarih sırasıyla” diyordu ama karışık saat dilimleri (bazı +03:00, bazı yerel) nedeniyle sıra bozuluyordu. | **Düzeltildi.** Tüm fizikî/kronoloji zamanları +03:00; tablo artık 09:00 → 09:30 → 10:10 → 12.11 → 24.11 sırasında. | `case.json` → `physicalFile.*At`, `caseChronologyRows`; `birim` “kronoloji teslim < edinim” ve “kronoloji edinim < iade”. |


## İkinci tur (bağımsız denetim) düzeltmeleri

| # | İkinci tur bulgusu | V2 durumu | Kanıt |
|---|---|---|---|
| R1 | 10.11.2026 teslim/açma tutanakları 24.11.2026 iade durumunu taşıyordu. | **Düzeltildi (v2.462).** Teslim/açma tutanaklarında İADE sütunu yok; iade yalnız iade tutanağında ve ana raporun teslim/iade bölümünde. | `physicalTutanakItemTable(c,false)`; `birim` “teslim tutanağında İADE sütunu YOK”. |
| R2 | Aynı M-4 mührü USB, zarf ve CD’ye ayrı ayrı yazılmış; iade tutanağında M-4 yoktu. | **Düzeltildi.** Materyallerin kendi mühürleri korunur (`newSeal` boş); dış zarf M-4 yalnız packaging ve iade tablosunda. | `physicalReturnRows` “Yeni mühür / ambalaj no”; `case.json` `physicalFile.items[].newSeal=''`. |
| R3 | Perde değerleri konuşmacı eşleştirmesini desteklemiyor; K3 perde belirsiz. | **Açıkça sınırlandı.** Perde kimlik/eşleştirme kanıtı sayılmadı; K1’de iki konuşmacı arasındaki 1,7 Hz farkın ayrıştırıcı olmadığı yazıldı. | `report.limitationsText`, `speakers[p2].notes`. |
| R4 | Gürültü tabanı 0 / SNR “sonsuz”; K3 dar bant; spektrogram beyanı. | **Açıklandı.** Dijital sıfır oranı, “sonsuz” SNR’nin akustik gürültü yokluğu olmadığı, K3’ün dar bant olduğu yazıldı; spektrogram beyanı kaldırıldı. | `report.limitationsText`; `spectrogramReviewed=false`. |
| R5 | Üst yazı ilgi tarihi 10.11, rapor 20.10; erişim zamanları edinimden önce; dosya adı tarihi açıklanmamış. | **Düzeltildi.** `assignment.date=20.10.2026`; erişim zamanları 09:30/10:10; README’de üretim tarihi notu. | `case.json assignment.date`, `origin.fileTimes.accessedAt`; `OKUBENI.md`. |


## Üçüncü tur (URL/ChatGPT denetimi) düzeltmeleri

| # | Üçüncü tur bulgusu | V2 durumu | Kanıt |
|---|---|---|---|
| F-01 | `assignment.scope` “iki ses kaydı” diyor; dosyada üç kayıt var. | **Düzeltildi.** `assignment.scope = assignmentScope`; kapsam metni kayıt sayısı uydurmuyor. | `case.json assignment.scope`; `dogrula.sh` “görevlendirme kapsamı tek kaynak” ve “kapsam metni kayıt sayısı uydurmuyor”. |
| F-02 | `assignment.date=20.10.2026`, `assignment.dueDate=10.12.2026`, üst düzey `dueDate=30.11.2026`; 30 gün süre hiçbirini açıklamıyor. | **Düzeltildi.** Tek kaynak: görev 20.10.2026, süre **60 gün**, son teslim **19.12.2026**; rapor 26.11.2026 son teslimden önce. | `case.json assignment.date/dueDate/durationDays`, `dueDate`, `assignmentDurationDays`; `dogrula.sh` “son tarih tek kaynak” ve “rapor tarihi son teslimden önce”. |

## İlk denetimde “0 / 4 iade” görünmesinin nedeni

İki ayrı sorun birleşmişti:

1. Dizi pusulası gerçekten `returned:false` idi.
2. İade edilen USB/CD/zarf için “İADE” sütunu yalnız **“Durum/mühür değişti”** yazıyordu; “İade edildi” demiyordu. Okuyan kişi bunu “iade edilmedi” sanıyordu.

V2’de dizi pusulası iade edildi; materyallerin kendi mühürleri korunarak iade işaretlendi; dış zarfın M-4 ile yeniden mühürlendiği packaging bölümünde ayrıca yazıyor. Böylece tablo “İade edildi” der, mühür değişikliği kaybolmaz.

## Yeniden denetim

- Talimat: `denetim/05_DENETIM_TALIMATI.md`
- Otomatik kontrol: `denetim/dogrula.sh`
- V2 öz denetim özeti: `denetim/06_V2_DENETIM_SONUCU.md`
