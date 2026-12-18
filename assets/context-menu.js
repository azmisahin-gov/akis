// AKİS bağlam menüsü — SAF karar modülü (DOM yok).
//
// NEDEN: Tarayıcının kendi sağ tık ve seçim menüleri (Edge "mini menü",
// "Explain", "Ask Copilot", "Bing'de ara"; Chrome'un yapay zekâ öğeleri)
// seçili metni tek tıkla buluta gönderebilir. Bilirkişi deşifresi buluta
// gönderilmez; bu yüzden okuma yüzeylerinde sağ tık AKİS'e geçer.
//
// SINIR: Tarayıcı arayüzü sayfadan kapatılamaz. Seçimde kendiliğinden açılan
// mini menü yalnız tarayıcı ayarı/ilkesiyle kapanır (bkz.
// docs/TARAYICI_MENULERI.md). Bu modül yalnız SAĞ TIK kararını verir.
//
// Yazı alanlarında (input/textarea/select/contentEditable) tarayıcı menüsü
// KALIR: yapıştırma, yazım önerisi ve geri alma oradan gelir.

// `img`: delil görsellerinde "Resmi farklı kaydet" tarayıcıda kalır.
export const CTX_NATIVE_SELECTOR =
  'input, textarea, select, img, [contenteditable=""], [contenteditable="true"], [data-native-menu]';

// Eylemler TEK KAYNAK: etiket ve ipucu burada; çizim ve çalıştırma app.js'te.
export const CTX_ACTION_DEFS = Object.freeze([
  { id: 'copy', label: 'Kopyala', hint: 'Seçili metni panoya kopyalar.' },
  { id: 'copyTime', label: 'Saat kodunu kopyala', hint: 'Seçili saat kodunu (ss:dd:ss) panoya kopyalar.' },
  { id: 'copyLink', label: 'Bağlantıyı kopyala', hint: 'Bağlantının adresini panoya kopyalar.' },
  { id: 'openLink', label: 'Bağlantıyı yeni sekmede aç', hint: 'Bağlantıyı yeni sekmede açar.' },
  { id: 'clearSelection', label: 'Seçimi bırak', hint: 'Metin seçimini kaldırır; sayfa kaymaz.' },
  { id: 'browserHelp', label: 'Tarayıcı menüleri…', hint: 'Tarayıcının kendi yapay zekâ menülerini kapatma yolu.' }
]);

export function ctxActionById(id) {
  return CTX_ACTION_DEFS.find((a) => a.id === id) || null;
}

// Seçim özeti: menü başlığında kaç kelime/karakter gittiğini söyler.
export function ctxSelectionSummary(text) {
  const s = String(text == null ? '' : text)
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return { empty: true, chars: 0, words: 0 };
  return { empty: false, chars: s.length, words: s.split(' ').length };
}

// Saat kodu: "01:23" veya "01:02:03". Dakika/saniye 00–59 olmalı.
export function ctxLooksLikeTimecode(text) {
  return /^\d{1,3}:[0-5]\d(:[0-5]\d)?$/.test(String(text == null ? '' : text).trim());
}

// Karar: yerel menü mü, tarayıcı menüsü mü?
// `inField`  : hedef yazı alanı (tarayıcı menüsü gerekli)
// `nativeFlag`: hedef açıkça tarayıcı menüsü istiyor ([data-native-menu])
// `shiftKey` : kullanıcı Shift+sağ tık ile tarayıcı menüsünü çağırdı
// `enabled`  : kullanıcı ayarı (Ayarlar → Görünüm → Bağlam menüsü)
export function ctxMenuPlan({
  enabled = true,
  shiftKey = false,
  inField = false,
  nativeFlag = false,
  selectionText = '',
  linkHref = ''
} = {}) {
  const selection = ctxSelectionSummary(selectionText);
  if (!enabled) return { native: true, reason: 'off', actions: [], selection };
  if (shiftKey) return { native: true, reason: 'shift', actions: [], selection };
  if (inField || nativeFlag) return { native: true, reason: 'field', actions: [], selection };

  const actions = [];
  if (!selection.empty) actions.push('copy');
  if (!selection.empty && ctxLooksLikeTimecode(selectionText)) actions.push('copyTime');
  if (String(linkHref || '').trim()) {
    actions.push('copyLink');
    actions.push('openLink');
  }
  if (!selection.empty) actions.push('clearSelection');
  actions.push('browserHelp');
  return { native: false, reason: 'akis', actions, selection };
}
