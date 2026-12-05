# Agent 2 — AKİS Devralma Kaydı

> **Not:** Bu belge Agent 2'nin **v2.546 devralma** kaydıdır (tarihsel). **Güncel ürün durumu v2.595** ve son işler için `docs/DEVIR_NOTU.md` → “SON DURUM” bölümüne bakın.

**Devir tarihi:** 2026-12-04  
**Devralınan ürün sürümü:** v2.546  
**Devralınan ana commit:** `ae50f3b2bf64eae972f4a31f5526e7e97dc147a8`  
**Ana dal:** `main`  
**Mevcut güvenli kopya:** `v2/546` (ana dal ile aynı commit)

Bu belge, AKİS üzerinde OpenHands ile yürütülen çalışmanın ikinci bir ajan tarafından sürdürülebilmesi için hazırlanmıştır. Amaç, önceki ajanın yerine geçtiğini iddia etmek değil; proje sahibinin kabul ettiği ürün kurallarını, test disiplinini ve Git çalışma biçimini başka bir ajan ortamında da tekrarlanabilir kılmaktır.

## 1. Agent 2'nin çalışma kimliği

Agent 2; GPT-6 tabanlı ChatGPT çalışma oturumudur. Bu oturumda GitHub deposunu okuyup inceleyebilir, dosya içeriklerini güncelleyebilir, Git nesneleri ve dalları oluşturabilir ve değişiklikleri GitHub üzerinde kaydedebilir. Kullanılabilen terminal, tarayıcı ve yerel cihaz imkânları oturumun bağlı çalışma ortamına göre değişir.

**Önemli sınır:** Bir komut gerçekten çalıştırılmadıkça testin geçtiği söylenmez. GitHub dosyalarını okumak, test betiğinin içeriğini incelemek veya önceki commit mesajındaki test sayılarını görmek; testleri bu oturumda çalıştırmakla aynı şey değildir. Yerel Chromium, Windows uygulaması, iPhone veya Android cihazı doğrudan kullanılamıyorsa ilgili doğrulama `ÇALIŞTIRILMADI` veya `KULLANICI DOĞRULAMASI GEREKİYOR` olarak raporlanır.

## 2. OpenHands'in açık kaynak yapısından alınan uyumluluk

İnceleme sırasında şu açık depolar kontrol edilmiştir:

- [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands): Agent Canvas arayüzü ve yerel çalışma ortamı.
- [OpenHands/software-agent-sdk](https://github.com/OpenHands/software-agent-sdk): Agent Server, ajanlar, araçlar, konuşmalar ve çalışma alanı yürütmesi.
- [OpenHands/extensions](https://github.com/OpenHands/extensions): paylaşılabilir skill kataloğu ve Markdown tabanlı beceriler.
- [OpenHands/OpenHands-Cloud](https://github.com/OpenHands/OpenHands-Cloud): Cloud dağıtımı ve Helm/Kubernetes altyapısı.

OpenHands'in güncel dokümantasyonunda proje becerileri için `.agents/skills/<beceri>/SKILL.md` yapısı kullanılır. Eski oturumlarla geriye dönük uyumluluk için `.openhands/skills/` ve `.openhands/microagents/` yolları da belgelenmiştir. AKİS'te oluşturulan yeni dosyalar bu açık Markdown düzenine göre yazılmıştır; OpenHands'in kodu veya özel çalıştırma altyapısı kopyalanmamıştır.

**Lisans notu:** `OpenHands/OpenHands` çekirdek deposu MIT lisanslıdır. `OpenHands/OpenHands-Cloud` deposunun README'si ise Polyform Free Trial License uyarısı içerir ve bunun OSI anlamında açık kaynak lisansı olmadığını açıkça söyler. Bu nedenle iki depoyu aynı lisans statüsünde değerlendirmeyin.

## 3. Devralınan AKİS durumu

| Öğe | 2026-12-04 incelemesindeki durum |
|---|---|
| `main` | `ae50f3b2bf64eae972f4a31f5526e7e97dc147a8` |
| Ürün sürümü | v2.546 |
| `version.json` | 2.546 |
| `v2/546` | `main` ile aynı commit |
| `v2/489` | Daha eski güvenli kopya |
| Açık Pull Request | İnceleme anında yok |
| Son Pages dağıtımı | 2026-12-03 tarihli v2.546 commit'i için başarılı |
| Sonraki ürün adayı | v2.547 — gerçek iPhone/Android cihaz doğrulaması |
| v2.547 izni | `docs/YENI_OTURUM_TALIMATI.md` uyarınca kullanıcı onayı gerekir |

Depo belgelerinde v2.546 için 3.581 birim testi, 597 şema testi, 78/78 akış testi ve 96 hücrelik sıfır bulgulu UI denetimi kaydı vardır. Bunlar önceki çalışma kaydındaki sonuçlardır; Agent 2 bu devralma oturumunda yerel test komutlarını çalıştırmış değildir.

## 4. Proje sahibinin Git ve yayın tercihi

Proje sahibi AKİS'te tek geliştiriciye uygun, pratik bir çalışma düzeni seçmiştir:

1. Geliştirme doğrudan `main` üzerinde yürütülür.
2. `main` GitHub Pages üzerinden canlıya yayınlanır.
3. Tamamlanan ürün sürümünün ardından, o sürümün son commit'inden `v2/<sürüm>` biçiminde güvenli bir dal kopyası tutulur.
4. Varsayılan olarak feature branch, Pull Request, etiket, issue label veya ek iş takip süreci oluşturulmaz.
5. Bu düzen proje sahibinin bilinçli tercihidir; Agent 2 kendi başına daha karmaşık bir Git sürecine geçirmez.

Bu kolaylık, kontrolsüz değişiklik izni değildir. Her değişiklikten önce son commit ve mevcut dal durumu doğrulanır. Başka bir ajan veya kullanıcı tarafından yapılmış, henüz incelenmemiş değişiklikler ezilmez. Force push, geçmişi yeniden yazma veya mevcut güvenli dalları silme yapılmaz.

## 5. Değişmez ürün ve mühendislik kuralları

- Tek sürüm = tek konu. Kapsam dışı bulgular ayrı kaydedilir.
- Önce mevcut davranışı, veri akışını ve yakın testleri anla; sonra kodu değiştir.
- Mümkün olduğunda önce kıran regresyon testi yaz; düzeltmeden sonra testin geçtiğini göster.
- HTML, DOCX ve UDF rapor metinlerinin eşitliği korunur.
- Kalıcı veri alanı değişiyorsa şema, normalize, eski dosya uyumluluğu, içe/dışa aktarma ve ilgili üç çıktı birlikte incelenir.
- Orijinal ses ve sentetik test verisi sınırları korunur. Gerçek dava, kişi, ses, transkript veya vaka verisi herhangi bir bulut modele/servise gönderilmez.
- Ölçülmeyen veya doğrulanmayan bilgi üretilmez. Hukuki/mevzuat atıfları birincil kaynakla doğrulanmadan uygulama metnine alınmaz.
- UI'da kırpma, sessiz hata ve yalnız sürükle-bırakla erişilebilen işlev oluşturulmaz.
- Kullanıcı onayı gerektiren görünür tasarım yönü, ürün kapsamı veya yeni cihaz kabulü kendiliğinden karara bağlanmaz.
- Dokümantasyon Türkçe tutulur; kaynak kod tanımlayıcıları ve standart adları gerektiğinde özgün biçimde korunur.

Ayrıntılı ve bağlayıcı kurallar `AGENTS.md` içindedir. Göreve uygun beceri dosyaları:

- `.agents/skills/akis-project-context/SKILL.md`
- `.agents/skills/akis-ui-quality/SKILL.md`
- `.agents/skills/akis-release/SKILL.md`
- `.agents/skills/akis-code-review/SKILL.md`

Eski OpenHands oturumları için kısa uyumluluk dosyası: `.openhands/microagents/repo.md`.

## 6. Sürüm çıkarma ve doğrulama kapısı

Ürün sürümü yalnızca uygulama veya kullanıcıya dönük bir davranış değişikliği gerçekten tamamlandığında artırılır. Yalnız ajan talimatı/dokümantasyon güncellemesi için `APP_VERSION` artırılmaz ve sahte ürün sürümü oluşturulmaz.

Ürün sürümü çıkarılacaksa en az şu zincir birlikte denetlenir:

- `assets/app.js` içindeki `APP_VERSION`
- `CHANGELOG.md` yeni sürüm girdisi
- `docs/YOL_HARITASI.md`
- `index.html` içindeki beş sürümlü `?v=` parametresi
- `version.json`
- `AGENTS.md`, `docs/DEVIR_NOTU.md` ve `docs/YENI_OTURUM_TALIMATI.md` içindeki güncel durum
- `bash tools/test.sh`
- `node tools/akis-akis-testi.mjs`
- `node tools/akis-denetimi.mjs --kati`
- `node tools/ui-denetim.mjs --kati`
- Yayından sonra GitHub Pages dağıtımının başarılı olması ve canlı `version.json` değerinin yeni sürümle eşleşmesi

Komutlar çalıştırılamadıysa sonuç açıkça belirtilir ve kullanıcıdan yerel doğrulama istenir. Eski bir CI veya önceki commit sonucu yeni commit'in testi olarak gösterilmez.

## 7. Bu devralma çalışmasında yapılanlar ve yapılmayanlar

**Yapılanlar:** AKİS'in kök ajan kuralları, devir notu, yeni oturum talimatı, yol haritası, README ve test giriş noktaları incelendi; Git dalları, açık PR durumu, son Pages dağıtımı ve canlı sürüm dosyası kontrol edildi. OpenHands'in çekirdek, SDK, Cloud ve Extensions depolarındaki rol ayrımları ve skill yapısı incelendi.

**Yapılmayanlar:** Uygulama kaynak kodu değiştirilmedi; uygulama sürümü artırılmadı; v2.547 uygulanmadı; gerçek tarayıcı/telefon testi yapılmadı; `tools/test.sh` bu oturumda çalıştırılmadı.

**Başlangıç kararı:** AKİS v2.546 korunur. Sonraki ürün işi v2.547 gerçek cihaz doğrulamasıdır; bu iş, proje sahibinin onayı ve gerçek cihazda kullanıcı doğrulaması olmadan tamamlanmış sayılmaz.
