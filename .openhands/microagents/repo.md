# AKİS — OpenHands eski repo ajanı uyumluluk talimatı

Bu depo AKİS 56.12 ses kaydı inceleme uygulamasıdır. Bu dosya eski OpenHands V0 `.openhands/microagents/repo.md` yolu için kısa giriş kapısıdır.

Her görevde önce kökteki `AGENTS.md` dosyasını oku ve bağlayıcı proje kurallarını uygula. Yeni oturumda ayrıca şu belgeleri sırayla incele:

1. `docs/AGENT_2_DEVIR.md`
2. `docs/DEVIR_NOTU.md`
3. `docs/YENI_OTURUM_TALIMATI.md`

Göreve göre modern proje becerilerinden yararlan:

- `.agents/skills/akis-project-context/SKILL.md`
- `.agents/skills/akis-ui-quality/SKILL.md`
- `.agents/skills/akis-release/SKILL.md`
- `.agents/skills/akis-code-review/SKILL.md`

Kritik kurallar: tek sürüm tek konu; önce sistemi ve testleri anla; test sonucu gerçekten çalıştırılmadan PASS denmez; gerçek vaka/ses/transkript verisi bulut modele gönderilmez; HTML/DOCX/UDF tutarlılığı korunur.

Git düzeni proje sahibinin tercihidir: doğrudan `main` ve sürüm sonrası `v2/<sürüm>` güvenli kopyası. Varsayılan olarak feature branch, PR, tag veya issue label oluşturma. Force push veya geçmişi yeniden yazma.

Bu dosya özet köprüdür; sürüm, mimari ve ürün kararlarında `AGENTS.md` önceliklidir.
