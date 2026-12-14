# Yerel Metin Yardımcısı — Plan

> **Durum:** **3A (ayar + bağlantı testi) v2.741’de, hazır adresler/model
> otomatik doldurma v2.742’de, 3B (seçili metin önerisi + fark + kabul/ret)
> v2.743’te uygulandı; v2.744’te otomatik token retry + temiz günlük, v2.745’te tek ortak pencere + görev kaydı, v2.746’da kelime/bölüm menüsü ve Ctrl+Shift+Y eklendi.**
> Otomatik uygulama yok; genel kullanım planı
> `docs/YEREL_YARDIMCI_GENEL_PLANI.md`; 3C ve sonrası kullanıcı onayına tabidir. Amaç, deşifre ve rapor metinlerinde
> **yerel** bir dil modelinden yalnızca **öneri** almak; veriyi dışarı
> göndermemek ve hiçbir öneriyi otomatik uygulamamak.

## 1. İlkeler

- **Varsayılan kapalı.** Kullanıcı açmadıkça hiçbir model çağrısı yapılmaz.
- **Yerel öncelik.** Varsayılan sağlayıcı yalnız `localhost` / özel ağdır.
  Genel internete çıkacak bir adres kullanıcı açıkça onaylamadıkça reddedilir.
- **Öneri ≠ karar.** Model yalnız taslak/öneri üretir; bilirkişi kabul etmeden
  metne girmez. Rapora "AI düzeltti" gibi bir künye yazılmaz.
- **Tek kaynak.** Öneri, mevcut metin modeli (`segment.text`, rapor alanları)
  üzerinde diff olarak gösterilir; ikinci bir metin kopyası oluşturulmaz.
- **Delil günlüğü.** Hangi metin, hangi sağlayıcı/model, ne zaman, hangi
  öneri, kabul/ret — kaydedilir. API anahtarı ve tam metin günlüğe yazılmaz.
- **Ağır ML sessizce yapılmaz.** Tarayıcı içi model denemesi ayrı bir pilot
  aşamasıdır; cihaz yetmezse özellik görünür ama "bu cihazda çalışmıyor"
  der, çökmez.

## 2. İki seçenek

### A. Tarayıcı içi model (Whisper gibi)

Whisper zaten Transformers.js/ONNX ile tarayıcıda çalışıyor. Aynı yaklaşımla
küçük bir dil modeli de (Llama 3.2 1B, Gemma 3 1B, Qwen2.5 0.5B/1.5B,
Phi-3 mini) WebGPU/WASM üzerinde çalışabilir. Ancak:

- Model boyutu **0,5–2 GB+**; ilk indirme ve RAM/VRAM ihtiyacı yüksektir.
- WebGPU her cihazda yok; mobilde ve zayıf dizüstünde yavaş/kararsızdır.
- Türkçe hukuk metni kalitesi ölçülmeden "düzeltir" denemez.
- Model lisansı (Llama, Gemma) kurumsal dağıtımda ayrıca incelenmelidir.

**Öneri:** Tarayıcı içi model **deneysel ve isteğe bağlı** olmalı; varsayılan
yol olmamalı. İlk sürümde yalnız cihaz testi + "bu cihazda çalışır/çalışmaz"
göstergesi yapılmalı. Gerçek metinle pilot, gerçek cihazda ölçüldükten sonra.

### B. Yerel sunucu / sağlayıcı (önerilen varsayılan)

Kullanıcı kendi makinesinde çalışan bir sunucuya bağlanır. Uygulama yalnız
HTTP üzerinden konuşur; model uygulamanın içine gömülmez.

| Sağlayıcı | Tipik adres | Not |
|---|---|---|
| **Ollama** | `http://localhost:11434` | En kolay kurulum; `/api/chat` |
| **llama.cpp server** | `http://localhost:8080` | OpenAI uyumlu `/v1/chat/completions` |
| **LM Studio** | `http://localhost:1234` | OpenAI uyumlu yerel sunucu |
| **vLLM** | `http://localhost:8000` | OpenAI uyumlu; güçlü donanım |
| **text-generation-webui** | `http://localhost:5000` | OpenAI uyumlu API açık olmalı |
| **OpenAI uyumlu diğer** | kullanıcı girer | Adres + model adı |

Llama, Gemma, Qwen, Phi gibi modeller bu sunuculardan biriyle yerelde
çalıştırılabilir. Uygulama modeli indirmez; yalnız bağlanır.

## 3. Ayarlar (öneri)

**Ayarlar → Yerel metin yardımcısı**

- Sağlayıcı: `Ollama` · `OpenAI uyumlu` · `Kapalı`
- Sunucu adresi (varsayılan `http://localhost:...`)
- Model adı (ör. `llama3.2:3b`, `gemma3:1b`, `qwen2.5:1.5b`)
- API anahtarı (isteğe bağlı; yalnız yerel sunucu isterse)
- Zaman aşımı (sn), en çok üretilecek token, sıcaklık
- **Yalnız yerel/özel ağ** anahtarı (varsayılan açık)
- **Her istekte onay** anahtarı (varsayılan açık)
- **Bağlantıyı test et** düğmesi
- **Gönderilecek metni göster** (istek öncesi önizleme)

## 4. Güvenlik ve gizlilik

- `localhost`, `127.0.0.1`, `::1` ve özel ağ adresleri serbest; genel internet
  adresleri varsayılan **reddedilir**. Kullanıcı açıkça onaylarsa uyarı gösterilir.
- Gerçek vaka metni, sesi veya kişisel verisi bulut modele gönderilmez.
- API anahtarı `localStorage`'da açık metin tutulmaz; oturum belleğinde tutulur
  veya kullanıcı her seferinde girer. Günlüğe yazılmaz.
- Her istekte "şu metin gönderilecek" önizlemesi ve onay vardır.
- Sağlayıcı hata verirse sessiz kalmaz; kullanıcıya nedenini söyler.
- Model lisansı ve kurumsal dağıtım koşulları kullanıcı sorumluluğundadır;
  uygulama model dağıtmaz.

## 5. Kullanım yerleri

1. **Seçili deşifre metni:** yazım/noktalama/akıcılık önerisi; diff olarak
   göster, kabul/ret.
2. **Terim tutarlılığı:** aynı kavramın farklı yazımları için öneri; mevcut
   `findTermInconsistencies` ile birlikte.
3. **Rapor taslağı:** yöntem/sınırlılık/sonuç için "taslak öner"; bilirkişi
   düzenler, kabul ederse metne girer.
4. **Soru cevabı taslağı:** yalnız ilgili bölüm kanıtıyla; kanıtsız cümle
   üretirse gösterilmez/reddedilir.
5. **Özet:** bölüm metninden kısa özet; rapora otomatik girmez.

Her yerde kural aynı: **öneri → diff → kabul/ret → günlük**. Otomatik uygulama,
toplu değiştirme veya "AI onayladı" yok.

## 6. Aşamalar

> **Sürüm numarası rezerve edilmez.** Bu aşamalar, uygulama sırasında
> [`UYGULAMA_SIRASI_PLANI.md`](UYGULAMA_SIRASI_PLANI.md) içindeki S1/S2 ve saha
> doğrulamasından sonra ele alınır; her aşama başlarken sürüm numarası atanır.

| Aşama | İçerik | Çıktı |
|---|---|---|
| **3A** | Ayar ekranı + sağlayıcı adaptörleri (Ollama, OpenAI uyumlu) + bağlantı testi | **v2.741 yapıldı**; yalnız bağlantı, metin yok |
| **3B** | Seçili metin için öneri + diff + kabul/ret + günlük | **v2.743 yapıldı** |
| **3C** | Terim tutarlılığı ve rapor taslağı önerileri | Rapor alanlarında |
| **3D** | Tarayıcı içi küçük model pilotu (WebGPU/WASM) | Deneysel, opt-in; **yalnız yeni model/donanım kanıtıyla** |
| **3E** | Ölçüm: Türkçe kalite, gecikme, bellek, cihaz uyumu | Karar raporu |

## 7. Test ve kabul

- **Birim:** adres doğrulama (localhost/özel ağ), sağlayıcı istek gövdesi,
  yanıt ayrıştırma, hata mesajları, diff üretimi.
- **Sahte sunucu:** gerçek ağ olmadan Ollama/OpenAI uyumlu yanıt; zaman aşımı
  ve hata yolları.
- **Güvenlik:** genel internet adresi reddi; anahtar günlüğe yazılmaz; istek
  önizlemesi olmadan gönderim yok.
- **UI:** dar ekran, klavye, odak tuzağı; kırpma yok; `ui-denetim --kati` 0.
- **Gerçek cihaz:** en az iki donanımda gecikme/bellek ölçümü; başarısızsa
  özellik "bu cihazda kullanılamıyor" der.
- **Gerçek yerel sunucu — DOĞRULANDI (2026-12-14):** OpenAI uyumlu ·
  `http://localhost:9931` · 1 model · `ggml-org/gemma-4-E2B-it-GGUF:Q8_0`.
  Bağlantı testi başarılı; metin gönderilmedi.

## 8. Açık sorular

- Hangi model ailesi ve lisansı kurumsal kullanım için uygun?
- Türkçe hukuk metninde kalite yeterli mi? (kör test gerekir)
- Tarayıcı içi model için WebGPU olmayan cihazlarda WASM yeterli mi?
- API anahtarı saklama biçimi: oturum belleği mi, kullanıcı her seferinde mi?
- Öneri günlüğü ne kadar süre tutulur; paket (.akis) içine girer mi?
- Rapor metnine "yerel yardımcı kullanıldı" beyanı gerekir mi? (öneri: hayır;
  yalnız kullanıcı kabul ettiği metin girer, yöntem metni kullanıcıya aittir.)
