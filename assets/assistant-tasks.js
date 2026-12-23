// Yerel yardımcı görev kaydı — saf tanımlar (v2.813).
//
// KURAL: Bu modül DOM'a ve ağa dokunmaz. Görev metni, sınır ve istem üretimi
// TEK yerde durur; arayüz (`assets/app.js`) yalnız akışı yönetir. Yeni bir
// kullanım eklenirken buraya bir görev tanımı yazılır; kopya istem üretilmez.
//
// Öneri ≠ karar: bu modül hiçbir metni hedefe yazmaz; yalnız gönderilecek
// iletileri ve sayı/özel ad uyarılarını üretir.

export const ASSISTANT_MAX_CHARS = 4000;

// Özet boyutu — bilirkişi seçer. Sayı sabit değildir; sistem istemine buradan
// girer. "Kısa" keşif, "Eksiksiz" denetime elverişli özet içindir.
export const SUMMARY_BULLET_PRESETS = Object.freeze({
  short: Object.freeze({ id: 'short', min: 3, max: 5, label: 'Kısa (3–5 madde)' }),
  balanced: Object.freeze({ id: 'balanced', min: 5, max: 8, label: 'Dengeli (5–8 madde)' }),
  full: Object.freeze({ id: 'full', min: 8, max: 30, label: 'Eksiksiz (8–30 madde)' })
});
export const SUMMARY_BULLET_MODE_IDS = Object.freeze(Object.keys(SUMMARY_BULLET_PRESETS));
export const SUMMARY_BULLET_DEFAULT = 'balanced';

export function normalizeSummaryBulletMode(raw) {
  const v = String(raw == null ? '' : raw);
  return SUMMARY_BULLET_MODE_IDS.includes(v) ? v : SUMMARY_BULLET_DEFAULT;
}

export function summaryBulletRange(context) {
  const c = context && typeof context === 'object' ? context : {};
  const preset = SUMMARY_BULLET_PRESETS[SUMMARY_BULLET_DEFAULT];
  let min = Math.round(Number(c.minBullets));
  let max = Math.round(Number(c.maxBullets));
  if (!Number.isFinite(min) || min < 1) min = preset.min;
  if (!Number.isFinite(max) || max < min) max = Math.max(min, preset.max);
  min = Math.max(1, Math.min(30, min));
  max = Math.max(min, Math.min(40, max));
  return { min, max };
}

function summaryMapSystem(min, max) {
  return `Sen bir Türkçe bilirkişi asistanısın. Yalnız verilen bölüm notlarına dayanarak ${min}–${max} maddelik tarafsız bir özet çıkar. Her maddeye, dayandığı bölümün numarasını [B012] biçiminde ekle. Kaynakta olmayan ad, sayı, tarih, yer, mevzuat veya yorum ekleme. Duyulmayan/boş bölümü tahminle tamamlama. Belirsizliği "belirsiz" diye yaz. Kişi anahtarını yalnız verildiği gibi kullan; yeni kimlik, ad, yakınlık veya rol çıkarma. Eşleşme belirsizse "A?" yaz. Etiket yoksa etiket uydurma. Verilen onay durumu ve eşleştirme etiketini aynen kullan; kendin çıkarım yapma. "Aynı kişi", "ses eşleşmesi", "montaj" gibi iddialar kurma. Her maddede kim söylediyse onu yaz; bilinmiyorsa "konuşmacı belirtilmedi" yaz. Kapsamda verilmeyen alanı (cinsiyet, yaş, perde, hukuki rol) ekleme. Yanıtı yalnız şu biçimde ver; her satır "- metin [B012] [B034]" olsun. Açıklama, başlık, JSON veya ek metin yazma.\nÖrnek:\n- Kiracı kira artışını kabul etmiyor. [B012]\n- Ev sahibi tahliye ihtarı göndermiş. [B018]`;
}

function summaryReduceSystem(min, max) {
  return `Sen bir Türkçe bilirkişi asistanısın. Verilen parça maddelerini ${min}–${max} maddelik tek bir kayıt özetinde birleştir. Tekrarları at; anlamı koru. Her maddede en az bir [B012] atfı bulunsun. Kaynakta olmayan ad, sayı, tarih, yer, mevzuat veya yorum ekleme. Kişi anahtarını yalnız verildiği gibi kullan; yeni kimlik, ad, yakınlık veya rol çıkarma. Eşleşme belirsizse "A?" yaz. Etiket yoksa etiket uydurma. "Aynı kişi", "ses eşleşmesi", "montaj" gibi iddialar kurma. Yanıtı yalnız "- metin [B012]" biçiminde ver; başlık/açıklama yazma.\nÖrnek:\n- Kiracı kira artışını kabul etmiyor. [B012]`;
}

function summaryCaseSystem(min, max) {
  return `Sen bir Türkçe bilirkişi asistanısın. Verilen kabul edilmiş kayıt özetlerini ${min}–${max} maddelik tek bir dosya özetinde birleştir. Her maddede yalnız o maddenin dayandığı kayıt kodunu [K1] biçiminde yaz; madde gerçekten birden çok kayda dayanıyorsa en çok iki kayıt kodu yaz. Aynı kaynağı iki kez yazma. Kaynakta olmayan ad, sayı, tarih, yer, mevzuat veya hukuki değerlendirme ekleme. Kişi anahtarını yalnız verildiği gibi kullan; yeni kimlik, ad, yakınlık veya rol çıkarma. "Aynı kişi", "ses eşleşmesi", "montaj" gibi iddialar kurma. Yanıtı yalnız "- metin [K1]" biçiminde ver; başlık/açıklama yazma.\nÖrnek:\n- Kira uyuşmazlığı öne çıkıyor. [K1]`;
}

// Görevler. `target` hedef alanın veri yoludur; `guard` uygulanacak koruma
// türüdür. Bugün yalnız `numbers-names` vardır: kaynakta olmayan sayı veya
// özel ad öneride geçerse kullanıcı açıkça onaylamadan kabul edilemez.
export const ASSISTANT_TASKS = Object.freeze([
  Object.freeze({
    id: 'transcript.correct',
    label: 'Deşifre metnini düzelt',
    purpose: 'Yalnız yazım ve noktalama; sözcük silme, ekleme veya tamamlama yok.',
    maxChars: ASSISTANT_MAX_CHARS,
    target: 'segment.text',
    guard: 'numbers-names',
    preserve: 'verbatim',
    chunk: true,
    systemPrompt:
      'Sen bir Türkçe deşifre düzeltme asistanısın. Yalnız yazım, noktalama, büyük/küçük harf ve bitişik/ayrı yazımı düzelt. Kaynakta duyulan hiçbir sözcüğü silme; kaynakta olmayan hiçbir sözcük veya bağlaç (da/de, ya da, ki, ise) ekleme. Sözcük sırasını değiştirme. Yarım kalan kelimeleri (ör. "ka-") tamamlama; tekrarları (ör. "bizde bizde") ve dolgu/başlangıç seslerini (ör. "E-", "şey") silme. Anlamı değiştirme, özetleme veya yorumlama. Duyulmayan ya da yarım kalan kelimeleri tamamlama. Yanıt olarak yalnız düzeltilmiş metni ver.',
    buildUser(source) {
      return `Aşağıdaki deşifre metnini yalnız yazım, noktalama, büyük/küçük harf ve bitişik/ayrı yazım için düzelt. Kaynakta olan hiçbir sözcüğü silme; kaynakta olmayan sözcük veya bağlaç ekleme. Sözcük sırasını değiştirme. "ka-" gibi yarım kelimeleri tamamlama; tekrarları ve "E-", "şey" gibi dolgu/başlangıç seslerini silme. Yanıt olarak yalnız düzeltilmiş metni ver.\n\n${source}`;
    }
  }),
  Object.freeze({
    id: 'report.method',
    label: 'İnceleme yöntemi metnini düzelt',
    purpose: 'Yazım, noktalama, akıcılık ve resmî yazışma dili; yeni bilgi eklenmez.',
    maxChars: ASSISTANT_MAX_CHARS,
    target: 'report.methodText',
    guard: 'numbers-names',
    preserve: 'words',
    chunk: true,
    systemPrompt:
      'Sen bir Türkçe bilirkişi raporu düzeltme asistanısın. Yalnız yazım, noktalama, akıcılık ve resmî yazışma dilini düzelt. Yeni bilgi, ölçüm, tarih, ad, mevzuat künyesi veya iddia ekleme. Anlamı değiştirme, özetleme veya yorumlama. Yanıt olarak yalnız düzeltilmiş metni ver.',
    buildUser(source) {
      return `Aşağıdaki bilirkişi raporu yöntem metnini yalnız yazım, noktalama, akıcılık ve resmî yazışma dili için düzelt. Yeni bilgi, ölçüm, tarih, ad veya mevzuat künyesi ekleme. Yanıt olarak yalnız düzeltilmiş metni ver.\n\n${source}`;
    }
  }),
  Object.freeze({
    id: 'report.limitations',
    label: 'Teknik sınırlılık metnini düzelt',
    purpose: 'Yazım, noktalama ve akıcılık; ölçülmeyen değer eklenmez.',
    maxChars: ASSISTANT_MAX_CHARS,
    target: 'report.limitationsText',
    guard: 'numbers-names',
    preserve: 'words',
    chunk: true,
    systemPrompt:
      'Sen bir Türkçe bilirkişi raporu düzeltme asistanısın. Yalnız yazım, noktalama ve akıcılığı düzelt. Ölçülmeyen değer, yeni sınırlılık, tarih, ad veya mevzuat künyesi ekleme. Anlamı değiştirme, özetleme veya yorumlama. Yanıt olarak yalnız düzeltilmiş metni ver.',
    buildUser(source) {
      return `Aşağıdaki bilirkişi raporu teknik sınırlılık metnini yalnız yazım, noktalama ve akıcılık için düzelt. Ölçülmeyen değer veya yeni sınırlılık ekleme. Yanıt olarak yalnız düzeltilmiş metni ver.\n\n${source}`;
    }
  }),
  Object.freeze({
    id: 'question.answer',
    label: 'Soru cevabı taslağı',
    purpose: 'Yalnız bağlı dayanak bölümlerine dayanır; yeni bilgi eklemez.',
    maxChars: 6000,
    target: 'question.answer',
    guard: 'numbers-names',
    preserve: 'none',
    systemPrompt:
      'Sen bir Türkçe bilirkişi raporu asistanısın. Yalnız verilen soruya ve dayanak bölümlerine dayanarak teknik bir cevap taslağı yaz. Dayanakta olmayan bilgi, ölçüm, tarih, ad, mevzuat künyesi veya iddia ekleme. Dayanak yetersizse bunu açıkça yaz. Yanıt olarak yalnız cevap metnini ver.',
    buildUser(source) {
      return `Aşağıdaki soruyu yalnız verilen dayanak bölümlerine dayanarak teknik bir cevap taslağı olarak yanıtla. Dayanakta olmayan bilgi, ölçüm, tarih, ad veya mevzuat künyesi ekleme. Dayanak yetersizse bunu açıkça yaz. Yanıt olarak yalnız cevap metnini ver.\n\n${source}`;
    }
  }),
  Object.freeze({
    id: 'report.conclusion',
    label: 'Sonuç metnini düzelt',
    purpose: 'Yazım, noktalama ve akıcılık; yeni iddia eklenmez.',
    maxChars: ASSISTANT_MAX_CHARS,
    target: 'report.conclusionText',
    guard: 'numbers-names',
    preserve: 'words',
    chunk: true,
    systemPrompt:
      'Sen bir Türkçe bilirkişi raporu düzeltme asistanısın. Yalnız yazım, noktalama ve akıcılığı düzelt. Yeni iddia, ölçüm, hukuki değerlendirme, tarih, ad veya mevzuat künyesi ekleme. Sonucu güçlendirme veya zayıflatma. Yanıt olarak yalnız düzeltilmiş metni ver.',
    buildUser(source) {
      return `Aşağıdaki bilirkişi raporu sonuç ve kanaat metnini yalnız yazım, noktalama ve akıcılık için düzelt. Yeni iddia, ölçüm veya hukuki değerlendirme ekleme. Yanıt olarak yalnız düzeltilmiş metni ver.\n\n${source}`;
    }
  }),
  Object.freeze({
    id: 'report.findingsIntro',
    label: 'Bulgular giriş metnini düzelt',
    purpose: 'Yazım, noktalama, akıcılık ve resmî dil; yeni bilgi eklenmez.',
    maxChars: ASSISTANT_MAX_CHARS,
    target: 'report.findingsIntroText',
    guard: 'numbers-names',
    preserve: 'words',
    chunk: true,
    systemPrompt:
      'Sen bir Türkçe bilirkişi raporu düzeltme asistanısın. Yalnız yazım, noktalama, akıcılık ve resmî yazışma dilini düzelt. Yeni bilgi, ölçüm, tarih, ad, mevzuat künyesi veya iddia ekleme. Uygulama/ayar/ekran/düğme gibi ifade ekleme. Anlamı değiştirme, özetleme veya yorumlama. Yanıt olarak yalnız düzeltilmiş metni ver.',
    buildUser(source) {
      return `Aşağıdaki bilirkişi raporu Bulgular giriş metnini yalnız yazım, noktalama, akıcılık ve resmî yazışma dili için düzelt. Yeni bilgi, ölçüm, tarih, ad, mevzuat künyesi, iddia veya uygulama/ayar/ekran/düğme ifadesi ekleme. Yanıt olarak yalnız düzeltilmiş metni ver.\n\n${source}`;
    }
  }),
  // v2.876 — DENEYSEL ÖZET TASLAĞI. Rapora otomatik girmez; yalnız öneri
  // üretir. Her madde bölüm numarası ([B012]) taşımak zorundadır.
  Object.freeze({
    id: 'summary.record.map',
    label: 'Kayıt özeti — parça',
    purpose: 'Bölüm notlarından atıflı, tarafsız taslak maddeler; yeni bilgi eklenmez.',
    maxChars: ASSISTANT_MAX_CHARS,
    target: 'summary.record',
    guard: 'numbers-names',
    preserve: 'none',
    chunk: false,
    systemPrompt: summaryMapSystem(5, 8),
    buildSystem(context) {
      const { min, max } = summaryBulletRange(context);
      return summaryMapSystem(min, max);
    },
    buildUser(source, context) {
      const name = String((context && context.recordName) || '—');
      const key = String((context && context.personKey) || '');
      const scope = String((context && context.scopeNote) || '');
      const { min, max } = summaryBulletRange(context);
      return (
        `Kayıt: ${name}\n` +
        (key ? `${key}\n` : '') +
        (scope ? `${scope}\n` : '') +
        `\nBölüm notları:\n${source}\n\nYalnız yukarıdaki bölümlere dayan. ${min}–${max} madde üret. Her satır "- metin [B012]" biçiminde olsun; satır sonunda en az bir [Bxxx] atfı bulunsun. Kaynakta olmayan bilgi ekleme.`
      );
    }
  }),
  Object.freeze({
    id: 'summary.record.reduce',
    label: 'Kayıt özeti — birleştir',
    purpose: 'Parça maddelerini seçilen sayıda birleştirir; atıflar korunur.',
    maxChars: 12000,
    target: 'summary.record',
    guard: 'numbers-names',
    preserve: 'none',
    chunk: false,
    systemPrompt: summaryReduceSystem(5, 8),
    buildSystem(context) {
      const { min, max } = summaryBulletRange(context);
      return summaryReduceSystem(min, max);
    },
    buildUser(source, context) {
      const name = String((context && context.recordName) || '—');
      const key = String((context && context.personKey) || '');
      const scope = String((context && context.scopeNote) || '');
      const { min, max } = summaryBulletRange(context);
      return (
        `Kayıt: ${name}\n` +
        (key ? `${key}\n` : '') +
        (scope ? `${scope}\n` : '') +
        `\nParça maddeleri:\n${source}\n\nBunları ${min}–${max} maddede birleştir. Her satırda en az bir [Bxxx] atfı kalsın. Yeni bilgi ekleme.`
      );
    }
  }),
  Object.freeze({
    id: 'summary.case',
    label: 'Dosya özeti — kayıt özetlerinden',
    purpose: 'Kabul edilmiş kayıt özetlerini seçilen sayıda birleştirir; kayıt kodu atfı korunur.',
    maxChars: 12000,
    target: 'summary.case',
    guard: 'numbers-names',
    preserve: 'none',
    chunk: false,
    systemPrompt: summaryCaseSystem(5, 8),
    buildSystem(context) {
      const { min, max } = summaryBulletRange(context);
      return summaryCaseSystem(min, max);
    },
    buildUser(source, context) {
      const scope = String((context && context.scopeNote) || '');
      const count = String((context && context.recordCountNote) || '');
      const { min, max } = summaryBulletRange(context);
      return (
        (count ? `${count}\n` : '') +
        (scope ? `${scope}\n` : '') +
        `\nKabul edilmiş kayıt özetleri:\n${source}\n\nBunları ${min}–${max} maddede birleştir. Her satırda yalnız o maddenin dayandığı kayıt kodunu yaz; kaynakta hangi K bloğundaysa onu kullan. Birden çok kayıt gerçekten gerekiyorsa en çok iki K kodu yaz. Aynı kaynağı iki kez yazma. Yeni bilgi ekleme.`
      );
    }
  })
]);

const TASKS_BY_ID = new Map(ASSISTANT_TASKS.map((t) => [t.id, t]));

export function assistantTaskById(id) {
  return TASKS_BY_ID.get(String(id == null ? '' : id)) || null;
}

export function assistantTaskIds() {
  return ASSISTANT_TASKS.map((t) => t.id);
}

// Modele gidecek iletiler. Kaynak boş veya görev sınırından uzunsa istek
// kurulmaz; kullanıcı nedeni görür.
export function buildAssistantMessages(taskId, source, context = {}, { allowLong = false } = {}) {
  const task = assistantTaskById(taskId);
  if (!task) return { ok: false, error: 'Bilinmeyen yardımcı görevi.' };
  const text = String(source == null ? '' : source);
  if (!text.trim()) return { ok: false, error: 'Gönderilecek metin boş.' };
  if (!allowLong && text.length > task.maxChars) {
    return {
      ok: false,
      error: `Metin çok uzun (${text.length} karakter). En çok ${task.maxChars} karakter gönderilebilir.`
    };
  }
  const ctx = context || {};
  const system = typeof task.buildSystem === 'function' ? task.buildSystem(ctx) : task.systemPrompt;
  return {
    ok: true,
    task,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: task.buildUser(text, ctx) }
    ]
  };
}

// Metin aralığı seçimi. `selStart/selEnd` geçerli bir seçimse ve aralığı
// tamamen kapsıyorsa seçim, aksi hâlde verilen aralık gönderilir.
export function assistantSourceFromRange(text, rangeStart, rangeEnd, selStart, selEnd) {
  const src = String(text == null ? '' : text);
  const rs = Math.max(0, Math.min(src.length, Number.isInteger(rangeStart) ? rangeStart : 0));
  const re = Math.max(rs, Math.min(src.length, Number.isInteger(rangeEnd) ? rangeEnd : src.length));
  const hasSel =
    Number.isInteger(selStart) &&
    Number.isInteger(selEnd) &&
    selStart >= 0 &&
    selEnd > selStart &&
    selEnd <= src.length;
  if (hasSel && selStart <= rs && selEnd >= re) {
    return { start: selStart, end: selEnd, source: src.slice(selStart, selEnd), kind: 'selection' };
  }
  return { start: rs, end: re, source: src.slice(rs, re), kind: 'range' };
}

// Seçim varsa seçim, yoksa metnin tamamı.
export function assistantSourceFromSelection(text, selStart, selEnd) {
  const src = String(text == null ? '' : text);
  const hasSel =
    Number.isInteger(selStart) &&
    Number.isInteger(selEnd) &&
    selStart >= 0 &&
    selEnd > selStart &&
    selEnd <= src.length;
  if (hasSel) {
    return { start: selStart, end: selEnd, source: src.slice(selStart, selEnd), kind: 'selection' };
  }
  return { start: 0, end: src.length, source: src, kind: 'segment' };
}

// Uzun metni görev sınırına göre parçalara böler. Her parça `text` (gönderilen
// içerik) ve `sep` (parçadan SONRA gelen özgün boşluk/yeni satır) taşır.
// `joinAssistantChunks` bu ayırıcıları geri koyar; böylece model boşlukları
// kırpsa bile birleşim kaynak metnin yapısını korur.
export const ASSISTANT_HARD_MAX_CHARS = 24000;

export function assistantTextChunks(text, maxChars) {
  const src = String(text == null ? '' : text);
  const max = Math.max(200, Math.min(ASSISTANT_HARD_MAX_CHARS, Number(maxChars) || ASSISTANT_MAX_CHARS));
  if (src.length <= max) return [{ text: src, sep: '' }];
  const out = [];
  let rest = src;
  while (rest.length > max) {
    let cut = -1;
    let sepLen = 0;
    const para = rest.lastIndexOf('\n\n', max);
    if (para >= 0 && para + 2 <= max && para >= max * 0.5) {
      cut = para;
      let j = para;
      while (j < rest.length && rest[j] === '\n') j++;
      sepLen = j - para;
    }
    if (cut < 0) {
      const window = rest.slice(0, max);
      const m = window.match(/[\s\S]*[.!?…](?=\s|$)/);
      if (m && m[0].length >= max * 0.5) {
        cut = m[0].length;
        let j = cut;
        while (j < rest.length && /\s/.test(rest[j])) j++;
        sepLen = j - cut;
      }
    }
    if (cut < 0) {
      const sp = rest.lastIndexOf(' ', max);
      if (sp > 0 && sp >= max * 0.5) {
        cut = sp;
        let j = sp;
        while (j < rest.length && /\s/.test(rest[j])) j++;
        sepLen = j - sp;
      }
    }
    if (cut <= 0) {
      cut = max;
      sepLen = 0;
    }
    out.push({ text: rest.slice(0, cut), sep: rest.slice(cut, cut + sepLen) });
    rest = rest.slice(cut + sepLen);
  }
  if (rest) out.push({ text: rest, sep: '' });
  return out;
}

export function splitAssistantText(text, maxChars) {
  return assistantTextChunks(text, maxChars).map((c) => c.text + c.sep);
}

export function joinAssistantChunks(chunks, suggestions) {
  return (chunks || [])
    .map((c, i) => {
      const s = Array.isArray(suggestions) ? suggestions[i] : null;
      return String(s == null ? c.text : s) + c.sep;
    })
    .join('');
}

// --- Seçmeli (extractive) özet — model kullanmaz -------------------------
// Yalnız metindeki cümleleri seçer; yeni cümle/kelime üretmez. Terminoloji
// tutarlılığı da deterministik `Aa` paneliyle yapılır; bu iki iş için yerel
// modele gönderim yoktur.
const SUMMARY_STOP = new Set([
  've', 'bir', 'bu', 'da', 'de', 'için', 'ile', 'mi', 'mu', 'ne', 'o', 'şu', 'çok',
  'daha', 'gibi', 'ama', 'fakat', 'ancak', 'ki', 'ise', 'olarak', 'olan', 'var',
  'yok', 'her', 'en', 'kadar', 'sonra', 'önce', 'üzerine', 'tarafından', 'şey'
]);

export function splitSummarySentences(text) {
  const src = String(text == null ? '' : text).replace(/\s+/g, ' ').trim();
  if (!src) return [];
  return (src.match(/[^.!?…]+[.!?…]+["'”’)]?|[^.!?…]+$/g) || [src])
    .map((x) => x.trim())
    .filter(Boolean);
}

function summaryTokens(text) {
  const words = String(text || '')
    .toLocaleLowerCase('tr-TR')
    .match(/[\p{L}\p{N}]+/gu) || [];
  return words.filter((w) => w.length > 1 && !SUMMARY_STOP.has(w));
}

// İlk `maxSentences` cümleyi içerik sözcüğü sıklığına göre seçer; seçilen
// cümleler ÖZGÜN SIRAYLA döner. Metin kısaysa tamamı döner.
export function extractiveSummary(text, maxSentences = 3) {
  const src = String(text == null ? '' : text).trim();
  if (!src) return '';
  const limit = Math.max(1, Number(maxSentences) || 3);
  const sentences = splitSummarySentences(src);
  if (!sentences.length) return '';
  if (sentences.length <= limit) return sentences.join(' ');
  const freq = new Map();
  for (const s of sentences) {
    for (const w of new Set(summaryTokens(s))) freq.set(w, (freq.get(w) || 0) + 1);
  }
  const scored = sentences.map((s, i) => {
    const toks = summaryTokens(s);
    const uniq = [...new Set(toks)];
    const score =
      uniq.reduce((a, w) => a + (freq.get(w) || 0), 0) / Math.sqrt(Math.max(1, toks.length)) +
      (i === 0 ? 0.35 : 0);
    return { s, i, score };
  });
  return scored
    .slice()
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.s)
    .join(' ');
}

export function cleanAssistantSuggestion(text) {
  let t = String(text == null ? '' : text).trim();
  t = t.replace(/^```[a-zA-Z0-9_-]*\s*/, '').replace(/\s*```$/, '');
  return t.trim();
}

export function assistantNumbers(text) {
  return new Set(String(text || '').match(/\d+(?:[.,]\d+)?/g) || []);
}

// Cümle başındaki büyük harf özel ad sayılmaz; yalnız metin içindeki büyük
// harfli kelimeler karşılaştırılır.
export function assistantProperNouns(text) {
  const src = String(text || '');
  const re = /[\p{L}]+/gu;
  const out = new Set();
  let m;
  while ((m = re.exec(src))) {
    const w = m[0];
    if (!/^[A-ZİIÇŞĞÜÖ]/.test(w) || w.length < 2) continue;
    const before = src.slice(0, m.index).trimEnd();
    const prev = before.slice(-1);
    if (!prev || /[.!?…]/.test(prev)) continue;
    out.add(w.toLocaleLowerCase('tr-TR'));
  }
  return out;
}

// Kaynakta olmayan sayı/özel adları ayrı listeler hâlinde döndürür. Arayüz
// bunları farkta işaretler ve her birini tek tek onaylatır.
export function assistantGuardTokens(source, suggestion) {
  const srcNums = assistantNumbers(source);
  const numbers = [...assistantNumbers(suggestion)].filter((n) => !srcNums.has(n));
  // Yalnız büyük harf düzeltmesi "yeni ad" sayılmaz: sözcük kaynakta varsa
  // ad eklenmemiştir. Cümle başındaki ad `assistantProperNouns` tarafından
  // sayılmadığı için sözcük kümesi de kontrol edilir.
  const srcNames = assistantProperNouns(source);
  const srcWords = new Set(tokenizeWords(source).map((t) => t.norm));
  const names = [...assistantProperNouns(suggestion)].filter((n) => !srcNames.has(n) && !srcWords.has(n));
  return { numbers, names };
}

// Kaynakta olmayan sayı veya özel ad uyarısı. Anlam kaymasını yakalamaz;
// kullanıcı yine de farkı görüp kabul/ret kararını verir.
export function assistantGuardWarnings(source, suggestion) {
  const warnings = [];
  const { numbers, names } = assistantGuardTokens(source, suggestion);
  if (numbers.length) warnings.push(`Kaynakta olmayan sayı: ${numbers.join(', ')}`);
  if (names.length) {
    const rawByNorm = new Map(tokenizeWords(suggestion).map((t) => [t.norm, t.raw]));
    warnings.push(`Kaynakta olmayan özel ad: ${names.map((n) => rawByNorm.get(normWord(n)) || n).join(', ')}`);
  }
  return warnings;
}

// --- Metin bütünlüğü denetimi (v2.813) -----------------------------------
// `assistantGuardWarnings` yalnız kaynakta olmayan sayı/özel adı yakalar.
// Deşifrede asıl risk sözcük silme/ekleme, yarım kelime tamamlama, tekrar
// silme ve sıra değişikliğidir. Bu katman farkı sözcük düzeyinde ölçer;
// hiçbir metni değiştirmez, yalnız uyarı ve işaret kümesi üretir.

const TR_FOLD_MAP = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };

function foldTr(text) {
  return String(text == null ? '' : text)
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıöşüâîû]/g, (ch) => TR_FOLD_MAP[ch] || ch);
}

function normWord(text) {
  return String(text == null ? '' : text)
    .replace(/[’']/g, '')
    .toLocaleLowerCase('tr-TR');
}

// Sözcük + isteğe bağlı yarım kalma işareti. `ka-` ve `E-` ayrıca işaretlenir;
// "karı-koca" gibi gerçek tireli birleşikler yarım sayılmaz.
function tokenizeWords(text) {
  const src = String(text == null ? '' : text);
  const out = [];
  const re = /(\p{L}[\p{L}\p{N}]*(?:['’]\p{L}[\p{L}\p{N}]*)*)(-)?/gu;
  let m;
  while ((m = re.exec(src)) !== null) {
    if (!m[0]) {
      re.lastIndex += 1;
      continue;
    }
    const raw = m[1];
    const after = src.slice(re.lastIndex, re.lastIndex + 1);
    const trunc = m[2] === '-' && !/\p{L}/u.test(after);
    out.push({ raw, norm: normWord(raw), fold: foldTr(raw), trunc });
  }
  return out;
}

function editDistance(a, b) {
  const s = String(a);
  const t = String(b);
  if (s === t) return 0;
  if (!s.length) return t.length;
  if (!t.length) return s.length;
  if (Math.abs(s.length - t.length) > 1) return 2;
  let prev = new Array(t.length + 1);
  let cur = new Array(t.length + 1);
  for (let j = 0; j <= t.length; j++) prev[j] = j;
  for (let i = 1; i <= s.length; i++) {
    cur[0] = i;
    for (let j = 1; j <= t.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (s[i - 1] === t[j - 1] ? 0 : 1));
    }
    const tmp = prev;
    prev = cur;
    cur = tmp;
  }
  return prev[t.length];
}

const LCS_CELL_LIMIT = 2000000;

function lcsLength(a, b) {
  const n = a.length;
  const m = b.length;
  if (!n || !m) return 0;
  if (n * m > LCS_CELL_LIMIT) return -1;
  let prev = new Uint16Array(m + 1);
  let cur = new Uint16Array(m + 1);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    }
    const tmp = prev;
    prev = cur;
    cur = tmp;
    cur.fill(0);
  }
  return prev[m];
}

function countBy(tokens, key) {
  const map = new Map();
  for (const t of tokens) map.set(t[key], (map.get(t[key]) || 0) + 1);
  return map;
}

function listRaw(words, max = 6) {
  const uniq = [...new Set(words)];
  const shown = uniq.slice(0, max).map((w) => `"${w}"`).join(', ');
  return uniq.length > max ? `${shown} … (+${uniq.length - max})` : shown;
}

const FILLER_WORDS = new Set(['e', 'ee', 'eee', 'ıı', 'ııı', 'mm', 'mmm', 'hı', 'hıh', 'ha', 'şey', 'yani', 'işte', 'efendim', 'öö']);
const CONNECTIVES = new Set(['da', 'de', 'ki', 'ise', 'ama', 'fakat', 'ancak', 'yani', 'işte', 'bile', 'dahi', 'sadece', 'üstelik', 'hatta', 'çünkü', 'eğer', 'keza', 'yalnız', 'lakin', 'oysa', 'halbuki']);

// İki metni sözcük düzeyinde karşılaştırır. `mode`:
//   verbatim — deşifre: tamamlama, dolgu, tekrar ve sıra da denetlenir.
//   words    — rapor metni: silme/ekleme/bağlaç denetlenir.
//   none     — üretken görev (soru cevabı): denetlenmez.
// `excludeAdded`/`excludeDeleted` sayı ve özel ad gibi başka uyarıya düşen
// sözcüklerin iki kez sayılmamasını sağlar.
export function assistantPreservationAnalysis(source, suggestion, { mode = 'verbatim', excludeAdded = null, excludeDeleted = null } = {}) {
  const empty = { warnings: [], added: new Set(), deleted: new Set(), completed: new Set(), orderChanged: false };
  if (mode === 'none') return empty;
  const srcText = String(source == null ? '' : source);
  const sugText = String(suggestion == null ? '' : suggestion);
  if (!srcText.trim() || !sugText.trim()) return empty;

  const src = tokenizeWords(srcText);
  const sug = tokenizeWords(sugText);
  if (!src.length || !sug.length) return empty;

  const srcCount = countBy(src, 'norm');
  const sugCount = countBy(sug, 'norm');

  const matchedSrc = new Array(src.length).fill(false);
  const matchedSug = new Array(sug.length).fill(false);
  const pool = new Map();
  sug.forEach((t, i) => {
    const arr = pool.get(t.norm) || [];
    arr.push(i);
    pool.set(t.norm, arr);
  });
  src.forEach((t, i) => {
    const arr = pool.get(t.norm);
    if (arr && arr.length) {
      const j = arr.shift();
      matchedSrc[i] = true;
      matchedSug[j] = true;
    }
  });

  const deleted = [];
  src.forEach((t, i) => {
    if (!matchedSrc[i]) deleted.push(t);
  });
  const added = [];
  sug.forEach((t, i) => {
    if (!matchedSug[i]) added.push(t);
  });

  const usedDel = new Set();
  const usedAdd = new Set();
  const completions = [];

  const takeAdded = (pred) => {
    for (let k = 0; k < added.length; k++) {
      if (!usedAdd.has(k) && pred(added[k])) return k;
    }
    return -1;
  };

  // 1) Yarım kelime tamamlama: kaynakta `ka-`, öneride `karı`. Tamamlayan
  // sözcük öneride başka bir kaynak sözcükle eşleşmiş olabilir; bu yüzden
  // yalnız "added" listesine değil, önerinin tamamına bakılır.
  deleted.forEach((d, di) => {
    // Tek harflik başlangıç ("E-") rastgele bir sözcükle eşleşmesin; o ayrı
    // "yarım kelime işareti silinmiş" uyarısına düşer.
    if (!d.trunc || d.norm.length < 2) return;
    const cand = sug.find((a) => a.norm.length > d.norm.length && a.norm.startsWith(d.norm));
    if (cand) {
      usedDel.add(di);
      completions.push({ from: `${d.raw}-`, to: cand.raw });
    }
  });

  // 2) Diyakritik farkı: kâr → kar gibi meşru yazım düzeltmesi.
  deleted.forEach((d, di) => {
    if (usedDel.has(di)) return;
    const k = takeAdded((a) => a.fold === d.fold);
    if (k >= 0) {
      usedDel.add(di);
      usedAdd.add(k);
    }
  });

  // 3) Bitişik/ayrı yazım: bir sözcük ikiye ayrılmış (herşey → her şey).
  deleted.forEach((d, di) => {
    if (usedDel.has(di)) return;
    for (let k = 0; k + 1 < added.length; k++) {
      if (usedAdd.has(k) || usedAdd.has(k + 1)) continue;
      if (added[k].norm + added[k + 1].norm === d.norm) {
        usedDel.add(di);
        usedAdd.add(k);
        usedAdd.add(k + 1);
        return;
      }
    }
  });

  // 4) Bitişik/ayrı yazım: iki sözcük birleşmiş (her şey → herşey).
  added.forEach((a, ai) => {
    if (usedAdd.has(ai)) return;
    for (let k = 0; k + 1 < deleted.length; k++) {
      if (usedDel.has(k) || usedDel.has(k + 1)) continue;
      if (deleted[k].norm + deleted[k + 1].norm === a.norm) {
        usedAdd.add(ai);
        usedDel.add(k);
        usedDel.add(k + 1);
        return;
      }
    }
  });

  // 5) Tek harf yazım düzeltmesi (yalnız uzun sözcüklerde).
  deleted.forEach((d, di) => {
    if (usedDel.has(di)) return;
    const k = takeAdded((a) => Math.min(a.norm.length, d.norm.length) >= 5 && editDistance(a.norm, d.norm) <= 1);
    if (k >= 0) {
      usedDel.add(di);
      usedAdd.add(k);
    }
  });

  const deletedWords = [];
  const truncatedDropped = [];
  const fillers = [];
  const repetitions = [];
  deleted.forEach((d, di) => {
    if (usedDel.has(di)) return;
    if (excludeDeleted && excludeDeleted.has(d.norm)) return;
    if (d.trunc) {
      truncatedDropped.push(`${d.raw}-`);
      return;
    }
    if (mode === 'verbatim' && FILLER_WORDS.has(d.norm)) {
      fillers.push(d.raw);
      return;
    }
    const sc = srcCount.get(d.norm) || 0;
    const uc = sugCount.get(d.norm) || 0;
    if (mode === 'verbatim' && sc >= 2 && uc >= 1) {
      repetitions.push({ word: d.raw, src: sc, sug: uc });
      return;
    }
    deletedWords.push(d.raw);
  });

  const addedWords = [];
  const connectives = [];
  added.forEach((a, ai) => {
    if (usedAdd.has(ai)) return;
    if (excludeAdded && excludeAdded.has(a.norm)) return;
    if (CONNECTIVES.has(a.norm)) {
      connectives.push(a.raw);
      return;
    }
    addedWords.push(a.raw);
  });

  const warnings = [];
  if (completions.length) {
    const shown = completions.slice(0, 3).map((c) => `"${c.from}" → "${c.to}"`).join(', ');
    warnings.push(`Yarım kelime tamamlanmış: ${shown}${completions.length > 3 ? ` … (+${completions.length - 3})` : ''}`);
  }
  if (truncatedDropped.length) warnings.push(`Yarım kelime işareti silinmiş: ${listRaw(truncatedDropped)}`);
  if (deletedWords.length) warnings.push(`Silinen sözcük: ${listRaw(deletedWords)}`);
  if (repetitions.length) {
    const shown = repetitions.slice(0, 3).map((r) => `"${r.word}" (kaynakta ${r.src}, öneride ${r.sug})`).join(', ');
    warnings.push(`Tekrar silinmiş: ${shown}${repetitions.length > 3 ? ` … (+${repetitions.length - 3})` : ''}`);
  }
  if (fillers.length) warnings.push(`Dolgu/başlangıç silinmiş: ${listRaw(fillers)}`);
  if (connectives.length) warnings.push(`Eklenen bağlaç: ${listRaw(connectives)}`);
  if (addedWords.length) warnings.push(`Eklenen sözcük: ${listRaw(addedWords)}`);

  let orderChanged = false;
  if (mode === 'verbatim') {
    let intersection = 0;
    for (const [w, c] of srcCount) intersection += Math.min(c, sugCount.get(w) || 0);
    const lcs = lcsLength(src.map((t) => t.norm), sug.map((t) => t.norm));
    if (lcs >= 0 && lcs < intersection) {
      orderChanged = true;
      warnings.push('Sözcük sırası değişmiş; kaynak sırası korunmalı.');
    }
  }

  const addedSet = new Set(added.filter((_a, ai) => !usedAdd.has(ai)).map((a) => a.norm));
  const deletedSet = new Set(deleted.filter((_d, di) => !usedDel.has(di)).map((d) => d.norm));
  const completedSet = new Set(completions.map((c) => normWord(c.from.replace(/-$/, ''))));

  return { warnings, added: addedSet, deleted: deletedSet, completed: completedSet, orderChanged };
}

export function assistantPreservationWarnings(source, suggestion, opts = {}) {
  return assistantPreservationAnalysis(source, suggestion, opts).warnings;
}

// Göreve göre birleşik uyarı: sayı/özel ad + metin bütünlüğü. Aynı sözcük
// iki uyarıya düşmez; sayı/ad değişimi yalnız kendi uyarısıyla bildirilir.
export function assistantReviewWarnings(source, suggestion, taskId) {
  const task = assistantTaskById(taskId);
  const mode = task && task.preserve ? task.preserve : 'words';
  const base = assistantGuardWarnings(source, suggestion);
  if (mode === 'none') return base;

  const srcNums = assistantNumbers(source);
  const sugNums = assistantNumbers(suggestion);
  const srcNames = assistantProperNouns(source);
  const { numbers, names } = assistantGuardTokens(source, suggestion);
  const excludeAdded = new Set([...numbers, ...names]);
  // Özel adlar ayrı uyarıyla bildirilir; sözcük listesinde iki kez görünmesin.
  const excludeDeleted = new Set([...srcNames].map((n) => normWord(n)));

  const strict = assistantPreservationWarnings(source, suggestion, { mode, excludeAdded, excludeDeleted });
  if (!numbers.length) {
    const gone = [...srcNums].filter((n) => !sugNums.has(n));
    if (gone.length) strict.push(`Silinen sayı: ${listRaw(gone)}`);
  }
  if (!names.length) {
    // Cümle başındaki büyük harf `assistantProperNouns` tarafından sayılmaz;
    // bu yüzden "silinen ad" karşılaştırması önerinin TÜM sözcükleriyle yapılır.
    const sugWords = new Set();
    for (const t of tokenizeWords(suggestion)) {
      sugWords.add(t.norm);
      for (const p of t.raw.split(/['’]/)) sugWords.add(normWord(p));
    }
    const sugNames = assistantProperNouns(suggestion);
    const rawByNorm = new Map();
    for (const t of tokenizeWords(source)) {
      rawByNorm.set(t.norm, t.raw);
      for (const p of t.raw.split(/['’]/)) rawByNorm.set(normWord(p), p);
    }
    const gone = [...srcNames]
      .filter((n) => !sugNames.has(n) && !sugWords.has(normWord(n)))
      .map((n) => rawByNorm.get(normWord(n)) || n);
    if (gone.length) strict.push(`Silinen özel ad: ${listRaw(gone)}`);
  }
  return [...base, ...strict];
}

// Fark ekranında işaretlenecek kümeler. `added`/`deleted` normalize sözcük
// taşır; arayüz farktaki ham sözcüğü aynı normalizasyonla eşler.
export function assistantChangeTokens(source, suggestion, taskId) {
  const task = assistantTaskById(taskId);
  const mode = task && task.preserve ? task.preserve : 'words';
  const { numbers, names } = assistantGuardTokens(source, suggestion);
  if (mode === 'none') {
    return { added: new Set(), deleted: new Set(), completed: new Set(), numbers: new Set(numbers), names: new Set(names) };
  }
  const a = assistantPreservationAnalysis(source, suggestion, { mode });
  return { added: a.added, deleted: a.deleted, completed: a.completed, numbers: new Set(numbers), names: new Set(names) };
}
