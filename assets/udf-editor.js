// AKİS → UDF-JS editör aktarımı.
// Belge tarayıcıdan çıkmaz: aynı kaynakta localStorage, farklı kaynakta URL parçası kullanılır.
// Sözleşme: UDF-JS editörü `?importFile=<anahtar>` (base64 UDF) ve `#udffile=<base64url>` kabul eder.

export const DEFAULT_EDITOR_URL = 'https://azmisahin-gov.github.io/udf-js/editor/';

// localStorage tarayıcıda ~5 MB; base64 %33 büyür. Güvenli sınırlar:
const STORAGE_LIMIT = 3_500_000;
const HASH_LIMIT = 1_200_000;

export function bytesToBase64(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function toBase64Url(base64) {
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Taşıma planı. Döner: { mode: 'storage'|'hash'|'too-large', url?, key?, payload? }
 * `sameOrigin` yalnızca localStorage yolunu açar (tarayıcı kuralı).
 */
export function planHandoff({ bytes, fileName, sameOrigin, editorUrl }) {
  const base = editorUrl || DEFAULT_EDITOR_URL;
  const name = fileName || 'rapor.udf';
  const base64 = bytesToBase64(bytes);
  if (sameOrigin && base64.length <= STORAGE_LIMIT) {
    const key = 'udf-js:handoff-file:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    return {
      mode: 'storage',
      key,
      payload: JSON.stringify({ fileName: name, data: base64 }),
      url: base + '?importFile=' + encodeURIComponent(key)
    };
  }
  if (base64.length <= HASH_LIMIT) {
    return { mode: 'hash', url: base + '#udffile=' + toBase64Url(base64) };
  }
  return { mode: 'too-large' };
}

/**
 * Belgeyi editörde açar. Döner: { ok, mode, reason? }
 * `openWindow` test için değiştirilebilir.
 *
 * NOT: `window.open(url, '_blank', 'noopener')` tarayıcıda **null** döndürür
 * (window handle verilmez). Bu yüzden açmayı "noopener"sız yapıp `opener`ı elle
 * null'a çekiyoruz; aksi halde açılan sekme "engellendi" sanılıp UDF indirilir.
 */
function openBlank(url) {
  const win = window.open(url, '_blank');
  if (!win) return null;
  try {
    win.opener = null;
  } catch (cause) {
    /* çapraz kaynakta yazılamaz; sekme yine açılmıştır */
  }
  return win;
}

export function openInUdfEditor({ bytes, fileName, sameOrigin, editorUrl, openWindow, storage }) {
  const plan = planHandoff({ bytes, fileName, sameOrigin, editorUrl });
  if (plan.mode === 'too-large') return { ok: false, mode: plan.mode, reason: 'too-large' };
  const win = openWindow || openBlank;
  try {
    if (plan.mode === 'storage') (storage || window.localStorage).setItem(plan.key, plan.payload);
  } catch (cause) {
    return { ok: false, mode: plan.mode, reason: 'storage-failed' };
  }
  const opened = win(plan.url);
  if (!opened) return { ok: false, mode: plan.mode, reason: 'popup-blocked' };
  return { ok: true, mode: plan.mode };
}
