# Yerel Yardımcı — Genel Kullanım Planı

> **Durum:** Aşama A (v2.744), **B (v2.745)**, giriş yolları (v2.746),
> Llama Windows adresi (v2.747), **C (v2.748)** ve **soru cevabı (v2.749)**
> tamamlandı; uzun metinler v2.750'de parçalanıyor. Uyarılar farkta işaretlenir
> ve tek tek onaylanır. Terim tutarlılığı deterministik Aa panelinde; seçmeli
> özet v2.751'de model olmadan yapıldı; komut paleti/mobil alt sayfa/sayaç
> v2.752'de tamamlandı. Sıradaki: kullanıcı kararı (V1/Hâkim özeti).

## 1. İlkeler

- **Yerel ve kapalı.** Yalnız `localhost`/özel ağ; genel internet adresi
  varsayılan reddedilir. API anahtarı saklanmaz.
- **Öneri ≠ karar.** Model yalnız taslak/öneri üretir; kullanıcı kabul etmeden
  hiçbir metin alanına yazılmaz. Otomatik uygulama, toplu değiştirme ve
  “AI onayladı” yoktur.
- **Önizleme → gönder → fark → kabul/ret.** Her kullanımda aynı akış.
- **Delil günlüğüne AI/model bilgisi yazılmaz.** Yardımcı bir taslak aracıdır;
  delil günlüğü yalnız delile etki eden işlemleri taşır. Kabul edilen metin
  normal metin düzenlemesi olarak geçmişe/geri almaya girer.
- **Tam metin ve anahtar günlüğe girmez.** Tanılama gerekirse yalnız oturumluk,
  üst veri içeren ve kullanıcı tarafından temizlenebilen bir sayaç tutulabilir;
  varsayılan **günlük yok**.
- **İkinci göz modunda kapalı.** Öneriyi dosya sorumlusu uygular.
- **Rapor bilirkişi adına yazılır.** Öneri kabul edilse bile rapora uygulama/
  model adı, “AI düzeltti” gibi bir künye girmez.

## 2. Bugünkü durum (v2.752)

- Ayarlar → **Yardımcı**: Ollama/OpenAI uyumlu sağlayıcı, adres, model,
  isteğe bağlı anahtar; hazır adresler; bağlantı testi; model otomatik doldurma.
- Deşifrede **seçili metin** için öneri tek ortak pencerede: önizleme, fark,
  kabul/ret. Görev kaydı `assets/assistant-tasks.js`; satır içi bant kaldırıldı.
- Giriş yolları: metin kutusu düğmesi, kelime sağ tık/uzun bas menüsü, bölüm ⋮
  menüsü, Ctrl+Shift+Y. Seçim yoksa kelime veya bölümün tamamı gönderilir.
- Rapor bölüm düzenleyicide yöntem/sınırlılık/sonuç alanlarında aynı pencere;
  istem yeni bilgi/ölçüm/iddia eklemeyi yasaklar.
- Soru cevabı: soru + bağlı dayanak bölümleri gönderilir; fark mevcut cevaba
  göre. Kaynakta olmayan sayı/ad farkta işaretlenir, her uyarı tek tek onaylanır.
- Uzun metinler (4000+) paragraf/cümle sınırından parçalanır; parça arası
  boşluk/yeni satır korunur; 24000 üstünde kısaltma uyarısı verilir.
- Seçmeli özet: en çok 3 cümle, model yok, salt okunur; terim tutarlılığı
  deterministik Aa panelinde.
- Komut paleti (Ctrl+K), mobil alt sayfa, oturumluk sayaç (metin/anahtar yok).
- **Otomatik token yeniden denemesi:** boş içerik + `finish_reason=length`
  gelirse 2048, gerekirse 4096 token ile yeniden dener; başarılı sınırı saklar.
- **Düşünme (reasoning) algılama:** `reasoning_content` düzeltilmiş metin
  sayılmaz; boş içerikte açıklayıcı hata verilir.
- **Delil günlüğü:** S4 artık `m.log` içine AI/model kaydı yazmaz.

## 3. Hedef mimari

### 3.1 Görev kaydı (tek kaynak)

`assets/assistant-tasks.js` (DOM'suz, test edilebilir):

```js
{
  id: 'transcript.correct',
  label: 'Deşifre metnini düzelt',
  purpose: 'Yazım, noktalama ve akıcılık; anlam değişmez.',
  maxChars: 4000,
  systemPrompt: '...',
  buildUser(source, context) { return '...'; },
  target: 'segment.text' | 'report.part' | 'question.answer' | 'summary',
  guard: 'numbers-names'
}
```

Görevler:

| Görev | Kaynak | Hedef | Not |
|---|---|---|---|
| `transcript.correct` | Seçili deşifre metni | Bölüm metni | Bugünkü akış |
| `report.method` | Rapor yöntem alanı/kanıt özeti | Yöntem metni | Yeni metin uydurmaz; yalnız düzenler |
| `report.limitations` | Sınırlılık alanı | Sınırlılık metni | Ölçülmeyen değer eklemez |
| `report.conclusion` | Sonuç alanı | Sonuç metni | Yeni iddia eklemez |
| `question.answer` | Soru + ilgili bölüm kanıtı | Soru cevabı | Kanıtsız cümle üretirse gösterilmez |
| `term.consistency` | Seçili metin/terim listesi | Öneri listesi | Otomatik değiştirmez |
| `summary.extractive` | Bölüm metni | Kısa özet | Yeni cümle yazmaz; seçmeli |

### 3.2 Ortak akış

`openAssistantTask(taskId, context)`:

1. Kaynağı ve hedefi doğrular (seçim var mı, hedef kilitli mi).
2. Önizleme: gönderilecek metin, sağlayıcı/model, amaç.
3. Kullanıcı **Gönder** der; istek yalnız seçili metni taşır.
4. Yanıt: fark + sayı/isim uyarısı.
5. **Kabul et / Reddet**. Kabul, hedefe normal düzenleme olarak yazılır;
   geri alınabilir. Ret hiçbir şeyi değiştirmez.
6. Delil günlüğüne AI kaydı yazılmaz.

### 3.3 Ortak arayüz

- Tek bir **Yardımcı** penceresi/paneli; deşifre bandı yerine her yerde
  kullanılabilen ortak bileşen.
- Açma yolları:
  - Metin alanı araç çubuğunda **Yardımcı** düğmesi.
  - Sağ tık/uzun bas menüsünde **Yerel yardımcı**.
  - Komut paleti/klavye kısayolu (çakışma denetimiyle; ör. `Ctrl+Shift+Y`).
- Mobilde alt sayfa; masaüstünde sağ panel/modal. Kırpma yok.
- Seçim yoksa düğme pasif veya “önce metin seçin” uyarısı.
- Hedef alan kilitliyse (onaylı rapor vb.) öneri gösterilir ama uygulanmaz.

## 4. Aşamalar

| Aşama | İçerik | Çıktı |
|---|---|---|
| **A (v2.744, yapıldı)** | Otomatik token yeniden denemesi, reasoning algılama, delil günlüğünden AI kaydının kaldırılması | Güvenilir istek + temiz günlük |
| **B (v2.745, yapıldı)** | `assistant-tasks.js` görev kaydı + ortak Yardımcı penceresi; deşifre akışını buraya taşı | Her metin alanından açılabilen çekirdek |
| **C (v2.748, yapıldı)** | Rapor yöntem/sınırlılık/sonuç görevleri + fark/kabul | Rapor alanlarında ilk genel kullanım |
| **D (tamam, v2.749–v2.751)** | Soru cevabı, uzun metin, seçmeli özet; terim tutarlılığı deterministik Aa | Çok amaçlı kullanım |
| **E (kısmi, v2.746)** | Klavye kısayolu (Ctrl+Shift+Y), kelime ve bölüm menüsü girişleri yapıldı; komut paleti, mobil alt sayfa ve ölçüm kaldı | Günlük kullanım kolaylığı |

## 5. Güvenlik ve gizlilik

- Yalnız yerel/özel ağ; genel adres reddi.
- Her istekte gönderilecek metin önizlemesi ve açık onay.
- API anahtarı oturum belleğinde; `localStorage`/günlük/paket dışında.
- Tam metin günlüğe yazılmaz; delil günlüğüne AI/model bilgisi yazılmaz.
- Sayı/isim koruması: kaynakta olmayan sayı/özel ad uyarısı ve açık onay.
- Rapor alanlarında yeni iddia/ölçüm uydurma yasağı; yalnız düzenleme.

## 6. Karar bekleyenler

1. İlk genel kullanım hangi rapor alanı? (öneri: yöntem)
2. Genel kısayol hangisi? (öneri: `Ctrl+Shift+Y`; çakışma testi)
3. Ortak arayüz modal mı, sağ panel mi? (öneri: masaüstü sağ panel, mobil alt sayfa)
4. Oturumluk tanılama sayacı tutulsun mu? (öneri: varsayılan yok; isteğe bağlı)
5. Rapor alanı kilitliyken öneri gösterilsin mi? (öneri: göster, uygulama kapalı)

## 7. Test ve kabul

- **Birim:** görev kaydı, istem üretimi, sayı/isim koruması, hedef eşleme.
- **Akış:** her hedefte önizleme → gönder → fark → kabul/ret; ret metni
  değiştirmez; kabul geri alınır.
- **Gizlilik:** onay olmadan istek yok; günlükte tam metin/anahtar/AI kaydı yok.
- **Rapor:** kabul edilen metin üç çıktıda aynı; reddedilen metin görünmez.
- **UI:** 6 genişlik, klavye, odak, kırpma yok; `ui-denetim --kati` 0.

## 8. Riskler

- Model uydurması; koruma yalnız sayı/isim yakalar, anlam kaymasını yakalamaz.
- Reasoning modelleri tokenı düşünmeye harcayabilir; otomatik retry ve
  “düşünmeyen instruct model” önerisi korunur.
- Uzun metinlerde 4000 karakter sınırı; parçalama sonraki aşama.
- Rapor metinlerinde üslup tutarlılığı; kullanıcı kabulü ve üç çıktı testi.
