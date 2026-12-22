// AKİS — paylaşım gizliliği (v2.868).
//
// NEDEN: Kullanıcı bir sayfayı kopyalayıp yapay zekâya verdiğinde kişisel
// veriler de gidiyordu. CSS ile gizlemek YETMEZ: bulanık metnin panoya giden
// hâli orijinaldir (Chromium'da ölçüldü). Bu modül metni GERÇEKTEN değiştirir;
// DOM'a, kayda ve rapora dokunmaz. Saf fonksiyonlar olduğu için test edilir.
//
// SINIR (dürüstçe): Bilinen kişi/kurum adları ve yapısal kimlikler (telefon,
// TCKN, IBAN, e-posta) maskelenir. Deşifre metnindeki TANINMAYAN özel adlar
// sözlükle yakalanamaz; ağır ML/NER yapılmış gibi gösterilmez.

const WORD_CHAR = /[0-9A-Za-zÇĞİÖŞÜçğıöşü]/;
const DIGITS_ONLY = /^\d+$/;

// Türkçe küçük harfe çevirirken uzunluğu KORUR. Bazı ortamlarda 'İ' iki kod
// birimine açılır; o zaman eşleşme konumu orijinal metinle kayar ve yanlış
// yerde kesim yapılır. Uzunluk değişirse karakter olduğu gibi bırakılır.
function trLowerPreserve(s) {
  let out = '';
  for (const ch of String(s)) {
    const l = ch.toLocaleLowerCase('tr');
    out += l.length === ch.length ? l : ch;
  }
  return out;
}

function normalizeValue(v) {
  return String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
}

function addEntry(list, seen, value, alias, kind, minLen) {
  const v = normalizeValue(value);
  if (!v) return;
  // Yalnız rakamdan oluşan kısa değer (ör. sicil "2026") yıl/sayı sanılabilir;
  // her yerde değiştirmek metni bozar. Bu yüzden rakam-only için eşik yüksek.
  const need = DIGITS_ONLY.test(v) ? Math.max(minLen, 5) : minLen;
  if (v.length < need) return;
  const key = trLowerPreserve(v);
  if (seen.has(key)) return;
  seen.set(key, alias);
  list.push({ value: v, alias, kind });
}

/**
 * Kayıttan deterministik maskeleme sözlüğü üretir.
 * Aynı kayıt her zaman aynı takma adı verir; böylece kopyada kişiler arasındaki
 * ilişki korunur (K1, K2…). Sıra rol tabanlıdır, rastgele değildir.
 */
export function privacyMaskEntries(c, opts = {}) {
  const list = [];
  const seen = new Map();
  const minLen = Number.isFinite(opts.minLen) ? Math.max(1, opts.minLen) : 3;
  const add = (v, alias, kind) => addEntry(list, seen, v, alias, kind, minLen);
  const cc = c || {};
  const parties = cc.parties || {};
  add(parties.plaintiff, 'K1', 'person');
  add(parties.plaintiffCounsel, 'K2', 'person');
  add(parties.defendant, 'K3', 'person');
  add(parties.defendantCounsel, 'K4', 'person');
  const expert = cc.expert || {};
  add(expert.name, 'B1', 'person');
  add(expert.registryNo, 'SİCİL-1', 'id');
  add(cc.court, 'MAHKEME-1', 'org');
  add(cc.fileNo, 'DOSYA-1', 'file');
  (Array.isArray(cc.team) ? cc.team : []).forEach((t, i) => {
    add(t && t.name, `E${i + 1}`, 'person');
    add(t && t.institution, `KURUM-${i + 1}`, 'org');
  });
  (Array.isArray(opts.recordPairs) ? opts.recordPairs : []).forEach((p) => {
    if (Array.isArray(p) && p.length >= 2) add(p[0], p[1], 'record');
  });
  // Uzun değer önce: "Ali Veli" varken "Ali" onun içini kesmesin.
  list.sort((a, b) => b.value.length - a.value.length || a.alias.localeCompare(b.alias));
  return list;
}

// Tam sözcük eşleşmesi: "Ali" → "Aliler" içinde değişmez; "Ahmet'in" değişir.
function replaceWhole(text, value, alias) {
  const hay = trLowerPreserve(text);
  const needle = trLowerPreserve(value);
  if (!needle) return text;
  let out = '';
  let keep = 0;
  let from = 0;
  for (;;) {
    const at = hay.indexOf(needle, from);
    if (at < 0) {
      out += text.slice(keep);
      break;
    }
    const before = at > 0 ? text[at - 1] : '';
    const after = at + needle.length < text.length ? text[at + needle.length] : '';
    if ((before && WORD_CHAR.test(before)) || (after && WORD_CHAR.test(after))) {
      out += text.slice(keep, at + 1);
      keep = at + 1;
      from = at + 1;
      continue;
    }
    out += text.slice(keep, at) + alias;
    keep = at + needle.length;
    from = keep;
  }
  return out;
}

/** TCKN sağlaması: 11 hane + iki kontrol hanesi. Rastgele 11 haneyi maskelemez. */
export function isTckn(value) {
  const s = String(value == null ? '' : value);
  if (!/^[1-9]\d{10}$/.test(s)) return false;
  const d = s.split('').map(Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8];
  const even = d[1] + d[3] + d[5] + d[7];
  const tenth = (((odd * 7 - even) % 10) + 10) % 10;
  if (d[9] !== tenth) return false;
  return d[10] === d.slice(0, 10).reduce((a, b) => a + b, 0) % 10;
}

function maskStructured(text) {
  let out = String(text);
  out = out.replace(/\b[1-9]\d{10}\b/g, (m) => (isTckn(m) ? '***********' : m));
  out = out.replace(/\bTR\d{2}(?:[ ]?\d{4}){5}[ ]?\d{2}\b/gi, 'TR** **** **** **** **** **** **');
  out = out.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[e-posta gizlendi]');
  out = out.replace(
    /(?<!\d)(?:\+?90[\s.-]?)?0?5\d{2}[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}(?!\d)/g,
    '0*** *** ** **'
  );
  // Sabit hat: alan kodu 2–4 ile başlar. Mobil desenle çakışmaz.
  out = out.replace(
    /(?<!\d)(?:\+?90[\s.-]?)?0?[2-4]\d{2}[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}(?!\d)/g,
    '0*** *** ** **'
  );
  return out;
}

/** Metindeki bilinen adları ve yapısal kimlikleri maskeler. */
export function maskShareText(text, entries) {
  let out = String(text == null ? '' : text);
  if (!out) return '';
  const list = Array.isArray(entries) ? entries : [];
  for (const e of list) {
    if (!e || !e.value) continue;
    out = replaceWhole(out, e.value, e.alias);
  }
  return maskStructured(out);
}

export function escapeHtmlText(s) {
  return String(s == null ? '' : s).replace(
    /[&<>"']/g,
    (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]
  );
}

/**
 * "Paylaşım için kopyala" metni: her zaman maskelenir ve başlık taşır.
 * Mod kapalı olsa da kullanılır; niyeti dışarıya göndermek olan eylemde
 * maskeleme varsayılandır. Boş metinde boş dize döner.
 */
export function shareCopyText(raw, entries) {
  const body = String(raw == null ? '' : raw).replace(/\r/g, '').trim();
  if (!body) return '';
  return `[Paylaşım kopyası — kişisel veriler maskelendi]\n\n${maskShareText(body, entries)}`;
}

/**
 * Panoya yazılacak güvenli paket. Değişiklik yoksa null döner; böylece
 * tarayıcının varsayılan kopyası gereksiz yere bozulmaz.
 */
export function privacyCopyPayload(raw, entries) {
  const text = String(raw == null ? '' : raw);
  if (!text.trim()) return null;
  const masked = maskShareText(text, entries);
  if (masked === text) return null;
  return {
    text: masked,
    html: `<pre style="white-space:pre-wrap">${escapeHtmlText(masked)}</pre>`
  };
}
