// Yerel metin yardımcısı — saf istemci yardımcıları (v2.741).
//
// KURAL: Bu modül DOM'a dokunmaz. Ağ yalnız `testLocalAssistantConnection`
// içinde ve enjekte edilebilir `fetchImpl` ile kullanılır. Bu sürümde METİN
// GÖNDERİLMEZ; yalnız model listesi isteği (GET) yapılır. Sohbet isteği/
// yanıtı S4 için hazırdır ama bu sürümde çağrılmaz.

export const LA_PROVIDER_DEFS = Object.freeze({
  off: Object.freeze({ id: 'off', label: 'Kapalı', kind: 'off', baseUrl: '', modelsPath: '' }),
  ollama: Object.freeze({
    id: 'ollama',
    label: 'Ollama',
    kind: 'ollama',
    baseUrl: 'http://localhost:11434',
    modelsPath: '/api/tags'
  }),
  openai: Object.freeze({
    id: 'openai',
    label: 'OpenAI uyumlu',
    kind: 'openai',
    baseUrl: 'http://localhost:8080',
    modelsPath: '/v1/models'
  })
});

export const LA_PROVIDER_IDS = Object.freeze(Object.keys(LA_PROVIDER_DEFS));

export const LA_COMMON_ENDPOINTS = Object.freeze([
  Object.freeze({ id: 'llamawin', label: 'Llama Windows · 9931', provider: 'openai', baseUrl: 'http://localhost:9931' }),
  Object.freeze({ id: 'jan', label: 'Jan · 1337', provider: 'openai', baseUrl: 'http://localhost:1337' }),
  Object.freeze({ id: 'ollama', label: 'Ollama · 11434', provider: 'ollama', baseUrl: 'http://localhost:11434' }),
  Object.freeze({ id: 'llamacpp', label: 'llama.cpp · 8080', provider: 'openai', baseUrl: 'http://localhost:8080' }),
  Object.freeze({ id: 'lmstudio', label: 'LM Studio · 1234', provider: 'openai', baseUrl: 'http://localhost:1234' }),
  Object.freeze({ id: 'vllm', label: 'vLLM · 8000', provider: 'openai', baseUrl: 'http://localhost:8000' })
]);

export const DEFAULT_LOCAL_ASSISTANT = Object.freeze({
  provider: 'off',
  baseUrl: '',
  model: '',
  timeoutSec: 30,
  maxTokens: 1024,
  temperature: 0.2,
  localOnly: true,
  confirmEach: true
});

function clampNumber(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

// Kullanıcı ayarını güvenli/tek biçime getirir. API anahtarı BURADA YOKTUR;
// anahtar yalnız oturum belleğinde tutulur.
export function normalizeLocalAssistantConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const provider = LA_PROVIDER_IDS.includes(String(src.provider)) ? String(src.provider) : 'off';
  const def = LA_PROVIDER_DEFS[provider];
  const baseUrl = provider === 'off' ? '' : String(src.baseUrl || def.baseUrl || '').trim();
  const temperature = Math.round(clampNumber(src.temperature, 0, 2, DEFAULT_LOCAL_ASSISTANT.temperature) * 10) / 10;
  return {
    provider,
    baseUrl,
    model: String(src.model || '').trim(),
    timeoutSec: Math.round(clampNumber(src.timeoutSec, 1, 120, DEFAULT_LOCAL_ASSISTANT.timeoutSec)),
    maxTokens: Math.round(clampNumber(src.maxTokens, 32, 4096, DEFAULT_LOCAL_ASSISTANT.maxTokens)),
    temperature,
    localOnly: src.localOnly !== false,
    confirmEach: src.confirmEach !== false
  };
}

// localhost / loopback / özel ağ / link-local. Genel internet adresi DEĞİLDİR.
export function isPrivateHost(host) {
  const h = String(host == null ? '' : host)
    .trim()
    .toLowerCase()
    .replace(/^\[|\]$/g, '')
    .replace(/\.$/, '');
  if (!h) return false;
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local')) return true;
  if (h === 'host.docker.internal') return true;
  if (h === '::1' || h === '0:0:0:0:0:0:0:1') return true;
  if (/^f[cd][0-9a-f]{0,2}:/.test(h)) return true; // IPv6 ULA fc00::/7
  if (/^fe[89ab][0-9a-f]?:/.test(h)) return true; // IPv6 link-local
  const m = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return false;
  const a = Number(m[1]);
  const b = Number(m[2]);
  if ([a, b, Number(m[3]), Number(m[4])].some((x) => x > 255)) return false;
  if (a === 10 || a === 127) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 169 && b === 254) return true;
  return false;
}

export function validateLocalEndpoint(rawUrl, { localOnly = true } = {}) {
  const text = String(rawUrl == null ? '' : rawUrl).trim();
  if (!text) return { ok: false, reason: 'Sunucu adresi boş. Örnek: http://localhost:11434' };
  let url;
  try {
    url = new URL(text);
  } catch (e) {
    return { ok: false, reason: 'Adres geçerli bir URL değil. Örnek: http://localhost:11434' };
  }
  if (!/^https?:$/.test(url.protocol)) {
    return { ok: false, reason: 'Yalnız http:// veya https:// adresleri kullanılabilir.' };
  }
  if (url.username || url.password) {
    return { ok: false, reason: 'Adres içine kullanıcı adı/parola yazılmaz; API anahtarı ayrı alandır.' };
  }
  if (url.search || url.hash) {
    return { ok: false, reason: 'Adres yalnız sunucu kökü olmalı; yol, sorgu veya çapa eklemeyin.' };
  }
  if (localOnly && !isPrivateHost(url.hostname)) {
    return {
      ok: false,
      reason: 'Genel internet adresi reddedildi. Yalnız localhost veya özel ağ adresi kullanılabilir; istisna için “Yalnız yerel/özel ağ” kutusunu kapatın.'
    };
  }
  return { ok: true, url: url.toString().replace(/\/+$/, '') };
}

export function joinBaseUrl(baseUrl, path) {
  const b = String(baseUrl == null ? '' : baseUrl).trim().replace(/\/+$/, '');
  let p = String(path == null ? '' : path);
  if (!b) return '';
  if (/\/v1$/i.test(b) && /^\/v1\//i.test(p)) p = p.slice(3);
  return `${b}/${p.replace(/^\/+/, '')}`;
}

function authHeaders(apiKey) {
  const headers = { Accept: 'application/json' };
  const key = String(apiKey == null ? '' : apiKey).trim();
  if (key) headers.Authorization = `Bearer ${key}`;
  return headers;
}

export function buildModelsRequest(config, apiKey = '') {
  const c = normalizeLocalAssistantConfig(config);
  if (c.provider === 'off') return { ok: false, error: 'Yerel yardımcı kapalı. Önce bir sağlayıcı seçin.' };
  const v = validateLocalEndpoint(c.baseUrl, { localOnly: c.localOnly });
  if (!v.ok) return { ok: false, error: v.reason };
  const def = LA_PROVIDER_DEFS[c.provider];
  return {
    ok: true,
    request: {
      url: joinBaseUrl(v.url, def.modelsPath),
      method: 'GET',
      headers: authHeaders(apiKey)
    }
  };
}

export function parseModelsResponse(provider, data) {
  const d = data && typeof data === 'object' ? data : {};
  if (provider === 'ollama') {
    const models = Array.isArray(d.models) ? d.models.map((m) => m && (m.name || m.model)).filter(Boolean) : [];
    return { ok: true, models };
  }
  if (provider === 'openai') {
    const models = Array.isArray(d.data) ? d.data.map((m) => m && m.id).filter(Boolean) : [];
    return { ok: true, models };
  }
  return { ok: false, error: 'Bilinmeyen sağlayıcı.', models: [] };
}

// Bağlam penceresi sorgusu — yalnız üst veri okur, metin göndermez.
// llama.cpp/Llama Windows `/props`, Ollama `/api/show` kullanır; OpenAI
// uyumlu sunucuda `/props` yoksa `/v1/models` yedeği denenir.
export function buildContextRequest(config, apiKey = '') {
  const c = normalizeLocalAssistantConfig(config);
  if (c.provider === 'off') return { ok: false, error: 'Yerel yardımcı kapalı. Önce bir sağlayıcı seçin.' };
  if (!c.model) return { ok: false, error: 'Model adı boş. Bağlam penceresi için model seçin.' };
  const v = validateLocalEndpoint(c.baseUrl, { localOnly: c.localOnly });
  if (!v.ok) return { ok: false, error: v.reason };
  const headers = authHeaders(apiKey);
  if (c.provider === 'ollama') {
    return {
      ok: true,
      request: {
        url: joinBaseUrl(v.url, '/api/show'),
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: { name: c.model }
      }
    };
  }
  return { ok: true, request: { url: joinBaseUrl(v.url, '/props'), method: 'GET', headers } };
}

export function parseContextWindow(provider, data) {
  const d = data && typeof data === 'object' ? data : {};
  if (provider === 'ollama') {
    const info = d.model_info && typeof d.model_info === 'object' ? d.model_info : {};
    for (const [k, v] of Object.entries(info)) {
      if (/\.context_length$/i.test(k) && Number(v) > 0) {
        return { ok: true, contextTokens: Math.round(Number(v)), source: k, kind: 'model' };
      }
    }
    for (const key of ['context_length', 'num_ctx']) {
      if (Number(d[key]) > 0) return { ok: true, contextTokens: Math.round(Number(d[key])), source: key, kind: 'model' };
    }
    return { ok: false, error: 'Ollama modeli bağlam uzunluğu bildirmedi.' };
  }
  // llama.cpp /props: çalışma anındaki slot bağlamı.
  const props = [
    d.default_generation_settings && d.default_generation_settings.n_ctx,
    d.n_ctx
  ];
  for (const v of props) {
    if (Number(v) > 0) return { ok: true, contextTokens: Math.round(Number(v)), source: 'props', kind: 'runtime' };
  }
  if (Number(d.context_length) > 0) {
    return { ok: true, contextTokens: Math.round(Number(d.context_length)), source: 'context_length', kind: 'runtime' };
  }
  if (Array.isArray(d.data)) {
    for (const m of d.data) {
      // llama.cpp `/v1/models`: context_length = istek başına kullanılabilir
      // çalışma penceresi; meta.n_ctx = slot bağlamı; meta.n_ctx_train = eğitim.
      if (Number(m && m.context_length) > 0) {
        return { ok: true, contextTokens: Math.round(Number(m.context_length)), source: 'models.context_length', kind: 'runtime' };
      }
      if (Number(m && m.meta && m.meta.n_ctx) > 0) {
        return { ok: true, contextTokens: Math.round(Number(m.meta.n_ctx)), source: 'models.n_ctx', kind: 'runtime' };
      }
      if (Number(m && m.meta && m.meta.n_ctx_train) > 0) {
        return { ok: true, contextTokens: Math.round(Number(m.meta.n_ctx_train)), source: 'models.n_ctx_train', kind: 'training' };
      }
    }
  }
  return { ok: false, error: 'Sunucu bağlam uzunluğu bildirmedi.' };
}

// Ollama: yüklü modelin çalışma bağlamı `/api/ps` içindedir.
export function buildRuntimeContextRequest(config, apiKey = '') {
  const c = normalizeLocalAssistantConfig(config);
  if (c.provider !== 'ollama') return { ok: false, error: 'Bu sağlayıcı için çalışma bağlamı uç noktası yok.' };
  const v = validateLocalEndpoint(c.baseUrl, { localOnly: c.localOnly });
  if (!v.ok) return { ok: false, error: v.reason };
  return { ok: true, request: { url: joinBaseUrl(v.url, '/api/ps'), method: 'GET', headers: authHeaders(apiKey) } };
}

export function parseOllamaRuntimeContext(data, model) {
  const list = data && Array.isArray(data.models) ? data.models : [];
  const name = String(model == null ? '' : model).toLowerCase();
  const hit = list.find((m) => String((m && (m.name || m.model)) || '').toLowerCase() === name) || list[0];
  const n = Number(hit && hit.context_length);
  return Number(n) > 0
    ? { ok: true, contextTokens: Math.round(n), source: 'api/ps', kind: 'runtime' }
    : { ok: false, error: 'Ollama yüklü model bağlamı bildirmedi.' };
}

export async function detectLocalAssistantContext(config, apiKey = '', { fetchImpl = globalThis.fetch, timeoutMs } = {}) {
  const c = normalizeLocalAssistantConfig(config);
  if (typeof fetchImpl !== 'function') return { ok: false, error: 'Bu ortamda ağ isteği yapılamıyor.' };
  const ms = Number.isFinite(timeoutMs) ? Math.max(1, timeoutMs) : c.timeoutSec * 1000;
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
  const tryFetch = async (req) => {
    const res = await fetchImpl(req.url, {
      method: req.method,
      headers: req.headers,
      body: req.body ? JSON.stringify(req.body) : undefined,
      signal: ctrl ? ctrl.signal : undefined,
      cache: 'no-store'
    });
    if (res && res.ok === false) return { ok: false, status: res.status };
    let data;
    try {
      data = await res.json();
    } catch (e) {
      return { ok: false, error: 'Sunucu JSON yanıtı vermedi.' };
    }
    return { ok: true, data };
  };
  try {
    // Ollama: önce yüklü modelin çalışma bağlamı (`/api/ps`), sonra model üst sınırı.
    if (c.provider === 'ollama') {
      const ps = buildRuntimeContextRequest(c, apiKey);
      if (ps.ok) {
        try {
          const out = await tryFetch(ps.request);
          if (out.ok) {
            const parsed = parseOllamaRuntimeContext(out.data, c.model);
            if (parsed.ok) return { ...parsed, provider: c.provider, url: ps.request.url };
          }
        } catch (e) {
          if (e && e.name === 'AbortError') return { ok: false, error: assistantErrorText(e, { provider: c.provider }) };
        }
      }
    }
    const built = buildContextRequest(c, apiKey);
    if (!built.ok) return { ok: false, error: built.error };
    let first = null;
    try {
      first = await tryFetch(built.request);
    } catch (e) {
      if (e && e.name === 'AbortError') return { ok: false, error: assistantErrorText(e, { provider: c.provider }) };
      first = { ok: false };
    }
    if (first.ok) {
      const parsed = parseContextWindow(c.provider, first.data);
      if (parsed.ok) return { ...parsed, provider: c.provider, url: built.request.url };
    }
    if (c.provider === 'openai') {
      const models = buildModelsRequest(c, apiKey);
      if (models.ok) {
        try {
          const second = await tryFetch(models.request);
          if (second.ok) {
            const parsed = parseContextWindow(c.provider, second.data);
            if (parsed.ok) return { ...parsed, provider: c.provider, url: models.request.url };
          }
        } catch (e) {}
      }
    }
    return { ok: false, error: 'Bağlam uzunluğu okunamadı. Sunucu bu bilgiyi vermiyor olabilir; değeri elle girin.' };
  } catch (e) {
    return { ok: false, error: assistantErrorText(e, { provider: c.provider }) };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export function buildChatRequest(config, apiKey, messages) {
  const c = normalizeLocalAssistantConfig(config);
  if (c.provider === 'off') return { ok: false, error: 'Yerel yardımcı kapalı. Önce bir sağlayıcı seçin.' };
  if (!c.model) return { ok: false, error: 'Model adı boş. Ayarlardan model adını girin.' };
  if (!Array.isArray(messages) || !messages.length) return { ok: false, error: 'Gönderilecek metin boş.' };
  const v = validateLocalEndpoint(c.baseUrl, { localOnly: c.localOnly });
  if (!v.ok) return { ok: false, error: v.reason };
  const headers = { ...authHeaders(apiKey), 'Content-Type': 'application/json' };
  if (c.provider === 'ollama') {
    return {
      ok: true,
      request: {
        url: joinBaseUrl(v.url, '/api/chat'),
        method: 'POST',
        headers,
        body: {
          model: c.model,
          messages,
          stream: false,
          options: { temperature: c.temperature, num_predict: c.maxTokens }
        }
      }
    };
  }
  return {
    ok: true,
    request: {
      url: joinBaseUrl(v.url, '/v1/chat/completions'),
      method: 'POST',
      headers,
      body: {
        model: c.model,
        messages,
        temperature: c.temperature,
        max_tokens: c.maxTokens,
        stream: false
      }
    }
  };
}

// Yanıtın ham üst verisi: bitiş nedeni, içerik ve varsa düşünme metni.
// `reasoning_content` ASLA düzeltilmiş metin sayılmaz; yalnız hata/retry
// kararında kullanılır.
export function assistantResponseMeta(provider, data) {
  const d = data && typeof data === 'object' ? data : {};
  if (provider === 'openai') {
    const c = d.choices && d.choices[0];
    const msg = (c && c.message) || {};
    const u = d.usage && typeof d.usage === 'object' ? d.usage : {};
    return {
      finish: String((c && c.finish_reason) || ''),
      content: typeof msg.content === 'string' ? msg.content : '',
      reasoning: typeof msg.reasoning_content === 'string' ? msg.reasoning_content : '',
      usage: {
        prompt_tokens: Number(u.prompt_tokens) || 0,
        completion_tokens: Number(u.completion_tokens) || 0,
        total_tokens: Number(u.total_tokens) || 0
      }
    };
  }
  if (provider === 'ollama') {
    const msg = d.message || {};
    const p = Number(d.prompt_eval_count) || 0;
    const c = Number(d.eval_count) || 0;
    return {
      finish: String(d.done_reason || d.finish_reason || ''),
      content: typeof msg.content === 'string' ? msg.content : '',
      reasoning: typeof msg.thinking === 'string' ? msg.thinking : typeof msg.reasoning_content === 'string' ? msg.reasoning_content : '',
      usage: { prompt_tokens: p, completion_tokens: c, total_tokens: p + c }
    };
  }
  return { finish: '', content: '', reasoning: '', usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 } };
}

// Boş içerik + length ise bir üst token sınırını önerir; 4096'da durur.
export function assistantRetryTokens(maxTokens) {
  const n = Number(maxTokens);
  if (!Number.isFinite(n) || n < 2048) return 2048;
  if (n < 4096) return 4096;
  return 0;
}

export function parseChatResponse(provider, data) {
  if (provider !== 'ollama' && provider !== 'openai') {
    return { ok: false, error: 'Bilinmeyen sağlayıcı.', text: '' };
  }
  const meta = assistantResponseMeta(provider, data);
  return meta.content.trim()
    ? { ok: true, text: meta.content }
    : { ok: false, error: 'Yanıtta metin yok.', text: '' };
}

export function assistantErrorText(err, { provider = '' } = {}) {
  const status = Number(err && err.status);
  if (err && err.name === 'AbortError') {
    return 'Zaman aşımı: yerel sunucu yanıt vermedi. Sunucunun açık olduğunu ve adresi doğru girdiğinizi kontrol edin.';
  }
  if (status === 401 || status === 403) {
    return `Sunucu yetki istedi (HTTP ${status}). API anahtarını veya sunucunun yetki ayarını kontrol edin.`;
  }
  if (status === 404) {
    return 'Adres bulunamadı (HTTP 404). Sunucu adresini ve sağlayıcı türünü kontrol edin.';
  }
  if (status) {
    return `Sunucu HTTP ${status} döndürdü. Yerel sunucunun çalıştığını ve model listesi iznini kontrol edin.`;
  }
  const msg = String((err && err.message) || err || '');
  if (/fetch|network|cors|failed|yüklenemedi/i.test(msg)) {
    const ollama =
      provider === 'ollama'
        ? ' Ollama için OLLAMA_ORIGINS ayarını bu sayfanın adresine açın.'
        : '';
    return `Sunucuya ulaşılamadı. Yerel sunucu açık mı? CORS / Private Network Access izni var mı?${ollama}`;
  }
  return `Bağlantı kurulamadı: ${msg || 'bilinmeyen hata'}`;
}

// Bazı yerel sunucular hata gövdesini hex olarak döndürür (Jan 502'de görüldü).
// Okunur metne çevrilmezse kullanıcı nedeni göremez.
function hexBodyToText(value) {
  const t = String(value == null ? '' : value).trim();
  if (t.length < 16 || t.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(t)) return '';
  const bytes = new Uint8Array(t.length / 2);
  for (let i = 0; i < bytes.length; i += 1) bytes[i] = parseInt(t.slice(i * 2, i * 2 + 2), 16);
  let text = '';
  try {
    text = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  } catch (e) {
    return '';
  }
  const printable = text.replace(/[^\t\n\r\x20-\x7e\u00a0-\uffff]/g, '');
  return printable.length >= text.length * 0.9 ? text : '';
}

function messageFromJsonBody(text) {
  const t = String(text == null ? '' : text).trim();
  if (!t.startsWith('{') && !t.startsWith('[')) return '';
  let data;
  try {
    data = JSON.parse(t);
  } catch (e) {
    return '';
  }
  const pick = (v) => (typeof v === 'string' && v.trim() ? v.trim() : '');
  if (Array.isArray(data)) {
    for (const item of data) {
      const found = pick(item && (item.message || item.error));
      if (found) return found;
    }
    return '';
  }
  if (!data || typeof data !== 'object') return '';
  const err = data.error;
  const direct = pick(err) || pick(data.message) || pick(data.detail) || pick(data.error_description);
  if (direct) return direct;
  if (err && typeof err === 'object') return pick(err.message) || pick(err.error) || pick(err.detail) || pick(err.type);
  return '';
}

// Sunucunun hata gövdesini kullanıcıya gösterilecek tek satıra çevirir.
export function serverErrorDetail(raw, { maxLength = 240 } = {}) {
  let text = String(raw == null ? '' : raw).trim();
  const decoded = hexBodyToText(text);
  if (decoded) text = decoded.trim();
  let msg = messageFromJsonBody(text);
  // Aktarım katmanı gövdesi: "... Body: {json}" — asıl neden iç JSON'dadır.
  const bodyAt = text.indexOf('Body:');
  if (bodyAt >= 0) {
    const inner = messageFromJsonBody(text.slice(bodyAt + 5).trim());
    if (inner) msg = inner;
  }
  if (!msg) msg = text;
  msg = msg.replace(/\s+/g, ' ').trim();
  const limit = Number(maxLength);
  if (limit > 0 && msg.length > limit) msg = `${msg.slice(0, limit - 1).trimEnd()}…`;
  return msg;
}

function modelKey(value) {
  return String(value == null ? '' : value).toLowerCase().replace(/[^a-z0-9]/g, '');
}

function editDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = row;
  }
  return prev[b.length];
}

// Model adı sunucudaki listeyle karşılaştırılır; yakın yazım farkında öneri verir.
export function matchAssistantModel(model, models) {
  const wanted = String(model == null ? '' : model).trim();
  const list = (Array.isArray(models) ? models : [])
    .map((m) => String(m == null ? '' : m).trim())
    .filter(Boolean);
  if (!list.length) return { ok: false, reason: 'unknown-list', model: '', suggestion: '', models: [] };
  if (!wanted) return { ok: false, reason: 'empty', model: '', suggestion: list[0], models: list };
  const exact = list.find((m) => m === wanted);
  if (exact) return { ok: true, reason: '', model: exact, suggestion: '', models: list };
  const sameIgnoreCase = list.find((m) => m.toLowerCase() === wanted.toLowerCase());
  if (sameIgnoreCase) return { ok: false, reason: 'case', model: '', suggestion: sameIgnoreCase, models: list };
  const target = modelKey(wanted);
  let best = '';
  let bestScore = Infinity;
  for (const m of list) {
    const score = editDistance(target, modelKey(m));
    if (score < bestScore) {
      bestScore = score;
      best = m;
    }
  }
  const suggestion = target && bestScore <= 3 ? best : '';
  return { ok: false, reason: 'missing', model: '', suggestion, models: list };
}

// Sohbet isteği başarısız olduğunda gösterilecek okunur metin.
export function assistantServerErrorText({ status, detail = '', model = '', models = [], label = '' } = {}) {
  const s = Number(status);
  let reason = '';
  let next = '';
  if (s === 401 || s === 403) {
    reason = `Sunucu yetki istedi (HTTP ${s}).`;
    next = 'API anahtarını veya sunucunun yetki ayarını kontrol edin.';
  } else if (s === 404) {
    reason = 'Sunucu adresi ya da model bulunamadı (HTTP 404).';
    next = 'Adresi, sağlayıcı türünü ve model adını kontrol edin.';
  } else if (s === 400 || s === 422) {
    reason = `Sunucu isteği reddetti (HTTP ${s}).`;
    next = 'Model adını ve bağlam sınırını kontrol edin.';
  } else if (s >= 500) {
    reason = `Sunucu iç hatası verdi (HTTP ${s}).`;
    next = 'Yerel sunucunun günlüğüne bakın; model yüklü mü, bağlam penceresi yeterli mi?';
  } else if (s) {
    reason = `Sunucu HTTP ${s} döndürdü.`;
    next = 'Adresi, modeli ve bağlam sınırını kontrol edin.';
  } else {
    reason = 'Sunucuya ulaşılamadı.';
    next = 'Yerel sunucu açık mı? CORS / Private Network Access iznini kontrol edin.';
  }
  const parts = [`${label}${reason}`];
  const detailText = String(detail == null ? '' : detail).trim();
  if (detailText) parts.push(`Sunucu: ${/[.!?…]$/.test(detailText) ? detailText : `${detailText}.`}`);
  const check = matchAssistantModel(model, models);
  if (models && models.length && !check.ok) {
    const wanted = String(model == null ? '' : model).trim();
    if (!wanted) {
      parts.push(`Model alanı boş; sunucudaki modeller: ${check.models.slice(0, 5).join(', ')}.`);
    } else if (check.suggestion) {
      parts.push(`Model “${wanted}” sunucudaki listede yok; en yakın ad: ${check.suggestion}.`);
    } else {
      parts.push(`Model “${wanted}” sunucudaki listede yok; sunucudaki modeller: ${check.models.slice(0, 5).join(', ')}.`);
    }
  }
  parts.push(next);
  return parts.join(' ');
}

// Yalnız GET /api/tags veya GET /v1/models. Metin göndermez.
export async function testLocalAssistantConnection(config, apiKey = '', { fetchImpl = globalThis.fetch, timeoutMs } = {}) {
  const c = normalizeLocalAssistantConfig(config);
  const built = buildModelsRequest(c, apiKey);
  if (!built.ok) return { ok: false, error: built.error };
  if (typeof fetchImpl !== 'function') return { ok: false, error: 'Bu ortamda ağ isteği yapılamıyor.' };
  const ms = Number.isFinite(timeoutMs) ? Math.max(1, timeoutMs) : c.timeoutSec * 1000;
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
  try {
    const res = await fetchImpl(built.request.url, {
      method: 'GET',
      headers: built.request.headers,
      signal: ctrl ? ctrl.signal : undefined,
      cache: 'no-store'
    });
    if (res && res.ok === false) {
      return { ok: false, error: assistantErrorText({ status: res.status }, { provider: c.provider }) };
    }
    let data;
    try {
      data = await res.json();
    } catch (e) {
      return { ok: false, error: 'Sunucu JSON yanıtı vermedi. Adresin model listesi uç noktası olduğunu kontrol edin.' };
    }
    const parsed = parseModelsResponse(c.provider, data);
    if (!parsed.ok) return parsed;
    return { ok: true, models: parsed.models, url: built.request.url, provider: c.provider };
  } catch (e) {
    return { ok: false, error: assistantErrorText(e, { provider: c.provider }) };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
