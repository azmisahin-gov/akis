# SENARYO MATRİSİ — 2026/214 E.

Bu tablo, örnek dosyada hangi uygulama özelliğinin nerede göründüğünü ve
denetçinin neyi kontrol edeceğini gösterir.

| # | Özellik | Dosyada nerede | Raporda / çıktıda nerede | Beklenen |
|---|---|---|---|---|
| 1 | Künye / taraflar / bilirkişi | `case.json` → `court`, `fileNo`, `parties`, `expert` | Kapak, 1. KÜNYE, imza | Mahkeme, dosya no, taraf adları, bilirkişi ve sicil doğru |
| 2 | Görevlendirme | `assignmentDate`, `assignmentScope`, `examinationSubject` | 2. bölüm | Tarih, teknik konu, kapsam ayrı paragraflar |
| 3 | Sorular | `questions[]` (5) | 3. bölüm, 16. CEVAPLAR | 5 soru; 5 cevaplı (cevapsız senaryo varyantta) |
| 4 | Maddi unsurlar | `physicalFile`, `disks[]` | 4. bölüm | Fizikî dosya, USB, zarf, CD, SD; ağaç; 4/4 iade |
| 5 | Yöntem | `report.methodText` | 5. bölüm | 3 paragraf; bilimsel/teknik dayanak |
| 6 | Köken / teslim | `materials[].origin` | 6. bölüm | USB/CD, teslim eden/tarih/yer, dosya zamanları |
| 7 | Zarf / ambalaj | `physicalFile.openedAt/closedAt` | 7. bölüm | Açma/kapatma, mühür M-1/M-2 → M-4 |
| 8 | Gömülü bilgiler | `origin.embedded` | 8. bölüm | 2 kayıtta WAV INFO; 3. kayıtta yok |
| 9 | Delil edinme | `origin.acquisition` + `delil_usb/cd.zip` | 9. bölüm | USB write-blocker **evet**, CD **hayır**; hash doğrulandı |
| 10 | Bütünlük | `materials[].sha256`, `log[]` | 10. bölüm | SHA-256, Doğrulandı, zincir doğrulandı |
| 11 | Bulgular / deşifre | `segments[]` (19) | 11. bölüm | 3 kayıt; onaylı/belirsiz/anlaşılmadı; gözlemler; çakışma yok (ana) |
| 12 | Okuma metni | `readingGroupsFor` | 12. bölüm | Kayıt bazında okunabilir metin |
| 13 | Konuşmacılar | `speakers[]`, `materials[].speakers` | 13. bölüm | K1 ve K2 üç kayıtta; bağsız etiket varyantta; perde |
| 14 | Konuşmacı süreleri | `speakerDurationRows` | 14. bölüm | Süre, ilk–son duyulma |
| 15 | Ses seviyesi | `materials[].levels` | 15. bölüm | Tepe/RMS/kırpılma/gürültü/SNR |
| 16 | Cevaplar | `questions[].answer`, `evidence[]` | 16. bölüm | Cevap + dayanak + cevapsız gerekçesi |
| 17 | Sınırlılıklar | `report.limitationsText`, `limitsMeasuredLines` | 17. bölüm | Ölçülen satırlar + çakışma/56.11 metni |
| 18 | Serbest bloklar | `report.blocks[b1,b2]` | 18. TEKNİK NOT · 19. ZAMAN VE KAPSAM NOTU | İki kullanıcı bloğu numaralı |
| 19 | Sonuç | `report.conclusionText` | 19. bölüm | 3 paragraf; hukuki değerlendirme yok |
| 20 | Teknik ortam | `report.tech` | 20. bölüm | 7 alan dolu |
| 21 | Teslim/iade | `physicalFile` | 21. bölüm | Teslim, materyal, iade tabloları |
| 22 | Dosya envanteri | `disks[].files` | 22. bölüm | Ağaç + teknik tablo |
| 23 | Muhafaza günlüğü | `log[]`, `caseChronologyRows` | 23. bölüm | Kronoloji + materyal günlüğü |
| 24 | Gösterim anahtarı | `recordSectionDefs.notationKey` | 24. bölüm | 3 tablo |
| 25 | Hukuki dayanak | `annexLegalText` | 25. bölüm | Hukuki görüş yok; künye yok |
| 26 | İmza | `expertName`, `registryNo`, `impartiality` | İmza bloğu | Ad, unvan, sicil, uzmanlık, tarafsızlık |
| 27 | Üst yazı | `letter` | `ust_yazi.*` | Muhatap, konu, ilgi, imza |
| 28 | Ekler | `letterAnnexes` | EK-1 + EK-2 | EK-1 rapor; EK-2 dizi pusulası özeti |
| 29 | Ayrı tutanaklar | `physicalTutanakCase` | `tutanak_*` | Teslim, iade, zarf açma |
| 30 | Belge paketi | `buildDocumentsZip` | `belge_paketi.zip` | UDF + DOCX + manifest |

## Kenar durumları (varyantlar)

| Varyant | Ne sınar |
|---|---|
| `eksik_veri` | Boş kayıt/soru/fizikî dosya: boş bölüm çizilmez, numara boşluğu kalmaz |
| `eski_sema` | Eski seviye şeması ve hash’siz günlük: ölçüm düşer, “eski kayıt” yazar |
| `bozuk_zincir` | Günlük kurcalanması: “ZİNCİR KIRIK” görünür |
| `kurum` | Kurum profili: REFERANS NO, TALEP EDEN/İLGİLİ, T.C. yok |
| `baglanmamis_etiket` | Bağlanmamış konuşmacı etiketi + cevapsız soru |
| `zaman_sorunu` | Çakışan bölüm sınırı: zaman sorunu bildirilir |

## Üç çıktı eşitliği

Aynı ana metinler `rapor.html`, `rapor.docx` ve `rapor.udf` içinde birebir
aranır. `denetim/dogrula.sh` bunu otomatik yapar.
