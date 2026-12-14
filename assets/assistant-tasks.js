// Yerel yardımcı görev kaydı — saf tanımlar (v2.758).
//
// KURAL: Bu modül DOM'a ve ağa dokunmaz. Görev metni, sınır ve istem üretimi
// TEK yerde durur; arayüz (`assets/app.js`) yalnız akışı yönetir. Yeni bir
// kullanım eklenirken buraya bir görev tanımı yazılır; kopya istem üretilmez.
//
// Öneri ≠ karar: bu modül hiçbir metni hedefe yazmaz; yalnız gönderilecek
// iletileri ve sayı/özel ad uyarılarını üretir.

export const ASSISTANT_MAX_CHARS = 4000;

// Görevler. `target` hedef alanın veri yoludur; `guard` uygulanacak koruma
// türüdür. Bugün yalnız `numbers-names` vardır: kaynakta olmayan sayı veya
// özel ad öneride geçerse kullanıcı açıkça onaylamadan kabul edilemez.
export const ASSISTANT_TASKS = Object.freeze([
  Object.freeze({
    id: 'transcript.correct',
    label: 'Deşifre metnini düzelt',
    purpose: 'Yazım, noktalama ve akıcılık; anlam değişmez.',
    maxChars: ASSISTANT_MAX_CHARS,
    target: 'segment.text',
    guard: 'numbers-names',
    chunk: true,
    systemPrompt:
      'Sen bir Türkçe deşifre düzeltme asistanısın. Yalnız yazım, noktalama ve akıcılığı düzelt. Anlamı değiştirme, yeni bilgi ekleme, özetleme veya yorumlama. Duyulmayan ya da yarım kalan kelimeleri tamamlama. Yanıt olarak yalnız düzeltilmiş metni ver.',
    buildUser(source) {
      return `Aşağıdaki metni yalnız yazım, noktalama ve akıcılık için düzelt. Yanıt olarak yalnız düzeltilmiş metni ver.\n\n${source}`;
    }
  }),
  Object.freeze({
    id: 'report.method',
    label: 'İnceleme yöntemi metnini düzelt',
    purpose: 'Yazım, noktalama, akıcılık ve resmî yazışma dili; yeni bilgi eklenmez.',
    maxChars: ASSISTANT_MAX_CHARS,
    target: 'report.methodText',
    guard: 'numbers-names',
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
    chunk: true,
    systemPrompt:
      'Sen bir Türkçe bilirkişi raporu düzeltme asistanısın. Yalnız yazım, noktalama, akıcılık ve resmî yazışma dilini düzelt. Yeni bilgi, ölçüm, tarih, ad, mevzuat künyesi veya iddia ekleme. Uygulama/ayar/ekran/düğme gibi ifade ekleme. Anlamı değiştirme, özetleme veya yorumlama. Yanıt olarak yalnız düzeltilmiş metni ver.',
    buildUser(source) {
      return `Aşağıdaki bilirkişi raporu Bulgular giriş metnini yalnız yazım, noktalama, akıcılık ve resmî yazışma dili için düzelt. Yeni bilgi, ölçüm, tarih, ad, mevzuat künyesi, iddia veya uygulama/ayar/ekran/düğme ifadesi ekleme. Yanıt olarak yalnız düzeltilmiş metni ver.\n\n${source}`;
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
  return {
    ok: true,
    task,
    messages: [
      { role: 'system', content: task.systemPrompt },
      { role: 'user', content: task.buildUser(text, context || {}) }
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
  const srcNames = assistantProperNouns(source);
  const names = [...assistantProperNouns(suggestion)].filter((n) => !srcNames.has(n));
  return { numbers, names };
}

// Kaynakta olmayan sayı veya özel ad uyarısı. Anlam kaymasını yakalamaz;
// kullanıcı yine de farkı görüp kabul/ret kararını verir.
export function assistantGuardWarnings(source, suggestion) {
  const warnings = [];
  const { numbers, names } = assistantGuardTokens(source, suggestion);
  if (numbers.length) warnings.push(`Kaynakta olmayan sayı: ${numbers.join(', ')}`);
  if (names.length) warnings.push(`Kaynakta olmayan özel ad: ${names.join(', ')}`);
  return warnings;
}
