# Tarayıcı menüleri ve sağ tık (v2.790)

Bu belge, deşifre ekranında metin seçince veya sağ tıkta çıkan **tarayıcı
menülerini** açıklar: ne oldukları, veri riski, nasıl kapatıldıkları ve AKİS'in
bu konuda neyi kontrol ettiği.

## 1. Ne görüyorsunuz?

| Menü | Nerede çıkar | Sahibi |
|---|---|---|
| **Mini menü** (Copy · Search / “Bing'de ara” · Translate · Ask Copilot · **…**) | Metin **seçince** kendiliğinden | Microsoft Edge |
| **Sağ tık menüsü** (Explain · Ask Copilot / Ask Gemini · Translate · Search) | **Sağ tıkta** | Edge / Chrome |
| **Çift tık + menü** | Arayüz etiketi çift tıklandığında kelime seçilir; üstteki iki menüden biri açılır | Tarayıcı |

Bunlar uygulamanın kodu değildir. AKİS'in menüleri `.seg-menu` sınıfını taşır
(bölüm menüsü, kelime menüsü, AKİS bağlam menüsü); tarayıcı menüleri sayfanın
DOM'una girmez, tarayıcı arayüzü olarak çizilir.

**Veri riski:** “Ask Copilot”, “Explain”, “Bing'de ara” gibi bir öğeye
tıklarsanız **seçili metin Microsoft'a veya Google'a gönderilir**. Proje kuralı
gereği gerçek vaka deşifresi bulut modele gönderilmez; bu menü, kuralı tek
tıkla çiğnemenin yoludur.

## 2. Kapatma (kullanıcı)

**Edge — en hızlı yol:** metni seçin → mini menüdeki **…** (diğer eylemler) →
**Mini menüyü gizle**. Bu, profildeki ayarı kapatır.

**Edge — ayar:** `edge://settings/appearance` → **Show mini menu when selecting
text** / “Metin seçerken mini menüyü göster” anahtarını kapatın.

**Edge — sağ tık menüsündeki yapay zekâ öğeleri:** Edge ayarlarındaki Copilot/AI
bölümünden kapatılır; sürüme göre yer değişir. Chrome'da karşılığı
`chrome://settings/ai` ve kurumsal ilkelerdir.

## 3. Kapatma (kurumsal / yönetici)

Microsoft'un resmî ilkesi: **`QuickSearchShowMiniMenu`** —
“Enables Microsoft Edge mini menu”. Tanımsız bırakılırsa mini menü **açıktır**;
`0` yapılırsa seçimde menü çıkmaz.

- Kayıt defteri (makine, tüm profiller):
  `SOFTWARE\Policies\Microsoft\Edge` → `QuickSearchShowMiniMenu` = `0` (DWORD)
- Grup İlkesi: *Administrative Templates / Microsoft Edge → Enables Microsoft
  Edge mini menu = Disabled*
- macOS: tercih anahtarı `QuickSearchShowMiniMenu` = `false`

Kaynak: <https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/quicksearchshowminimenu>

> Not: Edge for Mac 143'te mini menü kaldırıldı; ilke orada geçersizdir.

## 4. AKİS ne yapıyor?

**Sayfa tarafından mini menü kapatılamaz.** Tarayıcı arayüzüdür; `preventDefault`
edilebilecek bir olay üretmez. Tek “çözüm” `user-select: none` ile seçimi tümden
öldürmek olurdu; deşifre düzeltmesini bitirir. Bu yüzden AKİS onu **kapatmaya
çalışmaz**, üç şey yapar:

1. **Sağ tıkı devralır.** `assets/context-menu.js` kararı verir; okuma
   yüzeylerinde AKİS menüsü açılır. Menüde buluta gönderen öğe yoktur.
2. **Kaçış kapısı bırakır.** `Shift + sağ tık` tarayıcı menüsünü açar. Yazı
   alanlarında (`input`, `textarea`, `select`, `contentEditable`) tarayıcı
   menüsü **her zaman** kullanılır: yapıştırma, yazım önerisi ve geri alma
   oradan gelir. `[data-native-menu]` taşıyan öğeler ve **görseller** (`img`)
   de tarayıcıya bırakılır: delil görselinde “Resmi farklı kaydet” kaybolmaz.
   Bağlantıda menü **Bağlantıyı kopyala** ve **Bağlantıyı yeni sekmede aç**
   sunar; “yeni sekmede aç” işlevi kaybolmaz.
3. **Ayar ve rehber verir.** Ayarlar → Görünüm → **Menü ve seçim**:
   “Sağ tıkta AKİS menüsü” (varsayılan açık) ve **Rehberi aç**.
   Yardım ekranında “Tarayıcı menüleri ve sağ tık” bölümü vardır.

Ayrıca arayüz yazısı (düğme, ray, sekme, çip, durum çubuğu) **seçilemez**;
çift tıklama kelime seçip tarayıcının seçim menüsünü açmaz.

## 5. Sınırlar

- **Kapatılamaz:** seçimde kendiliğinden açılan mini menü, tarayıcı ayarı veya
  ilkesi olmadan kapanmaz.
- **Kapatılmaz:** tarayıcı menüsünün tamamı; kullanıcı Shift ile her an açar.
- **Yapılmaz:** AKİS seçili metni hiçbir bulut sağlayıcısına göndermez. Yerel
  yardımcı yalnız kullanıcının tanımladığı yerel sunucuya gider
  (`assets/local-assistant.js` → `validateLocalEndpoint(..., { localOnly: true })`).
- **Yapılmaz:** tarayıcı menüsü öğeleri taklit edilmez; “Explain/Translate”
  gibi bulut eylemleri AKİS menüsüne eklenmez.

## 6. Doğrulama

```bash
node tools/baglam-menusu-testi.mjs   # karar fonksiyonu (35 kontrol)
bash tools/test.sh                   # tüm testler
```
