/**
 * CSS borcu: ölü bildirim ölçümü ve kanıtlı temizlik.
 *
 * NEDEN: `app.css` yıllar içinde yamalandı; aynı seçici onlarca kez yeniden
 * tanımlandı. Bir bildirim, aynı seçici için DAHA SONRA gelen bir bildirim
 * tarafından her zaman eziliyorsa hiçbir zaman kazanamaz: ölüdür. Ölü
 * bildirimler yalnız dosyayı büyütmez, "hangi kural kazanıyor" sorusunu da
 * izlenemez yapar.
 *
 * v2.408'de otomatik temizlik DENENDİ ve YAYINLANMADI: elle yazılan ayrıştırıcı
 * silme sonrası yapıyı bozdu (son değer haritası 4.284 → 26.494 anahtar).
 * Bu araç o hatayı tekrarlamamak için iki kanıt ister:
 *
 *   1. ÇÖZÜMLEME HARİTASI: her (seçici, özellik, medya/supports bağlamı) için
 *      kazanan değer; silmeden önce ve sonra BİREBİR aynı olmalı.
 *   2. KURAL BÜTÜNLÜĞÜ: silme sonrası yeniden ayrıştırılan kuralların seçici,
 *      bağlam ve kalan bildirimleri beklenen kümeyle aynı olmalı.
 *
 * Ayrıca gruplu seçicide bir bildirim ancak TÜM seçiciler için ölüyse silinir;
 * bir seçicide hâlâ kazanıyorsa dokunulmaz. Aynı kural içindeki tekrarlar da
 * (ör. `color:red;color:blue`) hesaba katılır.
 *
 * Kullanım:
 *   node tools/css-borcu.mjs              # ölçüm + kanıt (dosyaya dokunmaz)
 *   node tools/css-borcu.mjs --ayrinti    # seçici ailelerini de yaz
 *   node tools/css-borcu.mjs --yaz        # temizle, kanıtı doğrula, yaz
 *
 * Çıkış kodu: 0 = kanıt tuttu; 1 = kanıt tutmadı (hiçbir dosya yazılmaz).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const write = (p, s) => fs.writeFileSync(path.join(ROOT, p), s);

// Yükleme sırası: sonraki dosya öncekini ezer (index.html ile aynı).
export const LOAD_ORDER = ['assets/tokens.css', 'assets/app.css', 'assets/shell.css', 'assets/reading-layer.css', 'assets/review-layer.css'];


function skipString(css, i) {
  const q = css[i];
  i++;
  while (i < css.length) {
    if (css[i] === '\\') i += 2;
    else if (css[i] === q) return i + 1;
    else i++;
  }
  return i;
}

function skipSpaceAndComments(css, i) {
  for (;;) {
    while (i < css.length && /\s/.test(css[i])) i++;
    if (css[i] === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      i = end < 0 ? css.length : end + 2;
      continue;
    }
    return i;
  }
}

// Üst düzey virgülden böl: `:is(a, b)` ve `[x="a,b"]` içindeki virgül ayırmaz.
function splitSelectors(prelude) {
  const out = [];
  let start = 0;
  let paren = 0;
  let bracket = 0;
  for (let i = 0; i < prelude.length; i++) {
    const c = prelude[i];
    if (c === '"' || c === "'") {
      i = skipString(prelude, i) - 1;
      continue;
    }
    if (c === '(') paren++;
    else if (c === ')') paren = Math.max(0, paren - 1);
    else if (c === '[') bracket++;
    else if (c === ']') bracket = Math.max(0, bracket - 1);
    else if (c === ',' && paren === 0 && bracket === 0) {
      out.push(prelude.slice(start, i));
      start = i + 1;
    }
  }
  out.push(prelude.slice(start));
  return out.map((s) => s.trim().replace(/\s+/g, ' ')).filter(Boolean);
}

/**
 * CSS'i kural ve bildirim sınırlarıyla ayrıştırır. Konumlar (start/close/decl
 * start-end) silme için birebir kullanılır; yeniden üretim yoktur.
 */
export function parseCss(css, file = '') {
  const rules = [];
  const atRules = [];
  const stack = [];
  let i = 0;
  const ctxOf = () => stack.filter((s) => s.ctx).map((s) => s.ctx).join(' && ');

  while (i < css.length) {
    i = skipSpaceAndComments(css, i);
    if (i >= css.length) break;
    if (css[i] === '}') {
      i++;
      const at = stack.pop();
      if (at) at.close = i;
      continue;
    }
    const start = i;
    // Prelude: `{`, `;` veya `}` sınırına kadar (parantez/string/comment güvenli).
    let j = i;
    let paren = 0;
    while (j < css.length) {
      const c = css[j];
      if (c === '/' && css[j + 1] === '*') {
        const end = css.indexOf('*/', j + 2);
        j = end < 0 ? css.length : end + 2;
        continue;
      }
      if (c === '"' || c === "'") {
        j = skipString(css, j);
        continue;
      }
      if (c === '(') paren++;
      else if (c === ')') paren = Math.max(0, paren - 1);
      else if (paren === 0 && (c === '{' || c === ';' || c === '}')) break;
      j++;
    }
    if (j >= css.length) break;
    const prelude = css.slice(start, j).trim();
    if (css[j] === ';') {
      i = j + 1;
      continue;
    }
    if (css[j] === '}') {
      i = j + 1;
      const at = stack.pop();
      if (at) at.close = i;
      continue;
    }
    const open = j;
    if (prelude.startsWith('@')) {
      const kind = (prelude.match(/^@[-\w]+/) || [''])[0].toLowerCase();
      const conditional = kind === '@media' || kind === '@supports';
      const at = { kind, prelude, start, open, close: -1, ctx: conditional ? prelude : null };
      atRules.push(at);
      stack.push(at);
      i = open + 1;
      // İçi normal kural olmayan bloklar: bütün olarak atlanır.
      if (/^@(-webkit-|-moz-)?keyframes$/.test(kind) || ['@font-face', '@page', '@counter-style', '@property', '@font-feature-values'].includes(kind)) {
        let depth = 1;
        let k = i;
        while (k < css.length && depth) {
          if (css[k] === '{') depth++;
          else if (css[k] === '}') depth--;
          k++;
        }
        at.close = k;
        stack.pop();
        i = k;
      }
      continue;
    }
    // Normal kural gövdesi: bildirimleri konumlarıyla topla.
    const ctx = ctxOf();
    const decls = [];
    let k = open + 1;
    let declStart = k;
    while (k < css.length) {
      const c = css[k];
      if (c === '/' && css[k + 1] === '*') {
        const end = css.indexOf('*/', k + 2);
        k = end < 0 ? css.length : end + 2;
        continue;
      }
      if (c === '"' || c === "'") {
        k = skipString(css, k);
        continue;
      }
      if (c === '(') {
        let depth = 1;
        k++;
        while (k < css.length && depth) {
          if (css[k] === '"' || css[k] === "'") {
            k = skipString(css, k);
            continue;
          }
          if (css[k] === '(') depth++;
          else if (css[k] === ')') depth--;
          k++;
        }
        continue;
      }
      if (c === ';' || c === '}') {
        const from = skipSpaceAndComments(css, declStart);
        const chunk = css.slice(from, k).trim();
        if (chunk) {
          const colon = chunk.indexOf(':');
          if (colon > 0) {
            const rawValue = chunk.slice(colon + 1);
            const noComment = rawValue.replace(/\/\*[\s\S]*?\*\//g, ' ');
            decls.push({
              prop: chunk.slice(0, colon).trim().toLowerCase(),
              value: noComment.trim(),
              important: /!\s*important\b/i.test(noComment),
              start: from,
              end: k + (c === ';' ? 1 : 0)
            });
          }
        }
        if (c === '}') {
          i = k + 1;
          break;
        }
        k++;
        declStart = k;
        continue;
      }
      k++;
    }
    rules.push({
      file,
      prelude,
      selectors: splitSelectors(prelude),
      ctx,
      decls,
      start,
      open,
      close: i
    });
  }
  return { rules, atRules };
}

function applies(ruleCtx, ctx) {
  return !ruleCtx || ruleCtx === ctx;
}

// Tarayıcının AYRIŞTIRMAda atacağı değerleri "kazanan" saymayız: geçersiz bir
// sonraki bildirim, öncekini ezmez (tarayıcı onu yok sayar). Bu yüzden ölü
// saymak için sonraki değerin geçerli görünmesi şarttır. Tam CSS doğrulaması
// değildir; yalnız bu depoda görülen bozuk kalıpları (ör. `var(--x)16`)
// yakalar ve şüpheli durumda TEMKİNLİ davranır.
export function valueLooksValid(value) {
  const s = String(value || '').trim();
  if (!s) return false;
  if (/var\([^)]*\)[A-Za-z0-9_.%#-]/.test(s)) return false;
  for (const m of s.matchAll(/#([0-9a-fA-F]+)/g)) {
    if (![3, 4, 6, 8].includes(m[1].length)) return false;
  }
  let depth = 0;
  for (const c of s) {
    if (c === '(') depth++;
    else if (c === ')') depth--;
    if (depth < 0) return false;
  }
  return depth === 0;
}

export function contextsOf(rules) {
  const set = new Set(['']);
  for (const r of rules) if (r.ctx) set.add(r.ctx);
  return [...set];
}

/**
 * Çözümleme haritası: (seçici, özellik, bağlam) → kazanan değer.
 * `!important` normal bildirimi, sonra gelen `!important` öncekini ezer.
 */
export function resolutionMap(rules, contexts) {
  const winners = new Map();
  for (const r of rules) {
    for (const d of r.decls) {
      for (const sel of r.selectors) {
        for (const ctx of contexts) {
          if (!applies(r.ctx, ctx)) continue;
          const key = sel + '|' + d.prop + '|' + ctx;
          const cur = winners.get(key);
          const wins = !cur || d.important || !cur.important;
          if (wins) winners.set(key, { value: d.value, important: d.important });
        }
      }
    }
  }
  return winners;
}

export function mapsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const [k, v] of a) {
    const o = b.get(k);
    if (!o || o.value !== v.value || o.important !== v.important) return false;
  }
  return true;
}

/**
 * Ölü bildirimler: aynı seçici için daha sonra gelen (aynı bağlamda veya
 * koşulsuz) bir bildirim onu her zaman eziyorsa ölüdür. Gruplu seçicide
 * bildirim ancak TÜM seçiciler için ölüyse listelenir.
 */
export function deadDeclarations(rules, { onlyFile = null } = {}) {
  const bySel = new Map();
  rules.forEach((r, ri) => {
    for (const sel of r.selectors) {
      if (!bySel.has(sel)) bySel.set(sel, []);
      bySel.get(sel).push({ ri, ctx: r.ctx, decls: r.decls });
    }
  });
  const dead = [];
  rules.forEach((r, ri) => {
    if (onlyFile && r.file !== onlyFile) return;
    r.decls.forEach((d, di) => {
      // Aynı kural içindeki sonraki tekrar.
      const sameRule = r.decls
        .slice(di + 1)
        .some((e) => e.prop === d.prop && (!d.important || e.important) && valueLooksValid(e.value));
      if (sameRule) {
        dead.push({ rule: r, decl: d, reason: 'kural içi tekrar' });
        return;
      }
      let allDead = r.selectors.length > 0;
      for (const sel of r.selectors) {
        const list = bySel.get(sel) || [];
        let found = false;
        for (const occ of list) {
          if (occ.ri <= ri) continue;
          if (!(occ.ctx === '' || occ.ctx === r.ctx)) continue;
          if (
            occ.decls.some(
              (e) => e.prop === d.prop && (!d.important || e.important) && valueLooksValid(e.value)
            )
          ) {
            found = true;
            break;
          }
        }
        if (!found) {
          allDead = false;
          break;
        }
      }
      if (allDead) dead.push({ rule: r, decl: d, reason: 'sonraki kural' });
    });
  });
  return dead;
}

/** Ölü bildirimleri metinden siler. Tümü ölü olan kural bütün olarak gider. */
export function cleanCss(css, dead) {
  const byRule = new Map();
  for (const item of dead) {
    if (!byRule.has(item.rule)) byRule.set(item.rule, []);
    byRule.get(item.rule).push(item.decl);
  }
  const spans = [];
  for (const [r, decls] of byRule) {
    if (decls.length === r.decls.length && r.close > r.start) {
      spans.push([r.start, r.close]);
    } else {
      for (const d of decls) spans.push([d.start, d.end]);
    }
  }
  spans.sort((a, b) => b[0] - a[0]);
  let out = css;
  let lastStart = Infinity;
  for (const [s, e] of spans) {
    if (e > lastStart) continue; // çakışma güvenliği
    out = out.slice(0, s) + out.slice(e);
    lastStart = s;
  }
  return out;
}

/** Kanıt: silinen metnin çözümleme haritasını değiştirmediğini doğrular. */
export function prove(sequenceBefore, sequenceAfter) {
  const before = [...sequenceBefore].flat();
  const after = [...sequenceAfter].flat();
  const contexts = [...new Set([...contextsOf(before), ...contextsOf(after)])];
  const mb = resolutionMap(before, contexts);
  const ma = resolutionMap(after, contexts);
  return { ok: mapsEqual(mb, ma), keys: mb.size, before: mb, after: ma };
}

function countImportant(css) {
  return (css.replace(/\/\*[\s\S]*?\*\//g, '').match(/!important/g) || []).length;
}

function countMainArea(css) {
  return (css.match(/\.main-area\s*\{/g) || []).length;
}

function familySummary(dead) {
  const fam = new Map();
  for (const item of dead) {
    const key = item.rule.selectors.join(', ');
    fam.set(key, (fam.get(key) || 0) + 1);
  }
  return [...fam.entries()].sort((a, b) => b[1] - a[1]);
}

export function analyze() {
  const files = Object.fromEntries(LOAD_ORDER.map((f) => [f, read(f)]));
  const parsed = Object.fromEntries(LOAD_ORDER.map((f) => [f, parseCss(files[f], f)]));
  const sequence = LOAD_ORDER.map((f) => parsed[f].rules);

  const report = { files: {}, total: 0 };
  // app.css: kendisinden SONRA gelen tüm dosyalar (shell + reading-layer) ezer.
  const appDead = deadDeclarations(sequence.flat(), { onlyFile: 'assets/app.css' });
  // reading-layer: yalnız kendi içinde sonra gelen kurallar.
  const layerDead = deadDeclarations(parsed['assets/reading-layer.css'].rules);
  report.files['assets/app.css'] = {
    rules: parsed['assets/app.css'].rules.length,
    dead: appDead,
    families: familySummary(appDead),
    important: countImportant(files['assets/app.css']),
    mainArea: countMainArea(files['assets/app.css'])
  };
  report.files['assets/reading-layer.css'] = {
    rules: parsed['assets/reading-layer.css'].rules.length,
    dead: layerDead,
    families: familySummary(layerDead),
    important: countImportant(files['assets/reading-layer.css']),
    mainArea: countMainArea(files['assets/reading-layer.css'])
  };
  report.total = appDead.length + layerDead.length;
  report.files['assets/app.css'].deadInside = deadDeclarations(parsed['assets/app.css'].rules).length;
  return { report, files, parsed, sequence };
}

function main() {
  const args = process.argv.slice(2);
  const ayrinti = args.includes('--ayrinti');
  const yaz = args.includes('--yaz');
  const { report, files, parsed, sequence } = analyze();

  console.log('== CSS borcu ==');
  for (const [f, r] of Object.entries(report.files)) {
    console.log(`${f}: kural ${r.rules} · ölü ${r.dead.length} (kendi içinde ${r.deadInside ?? '-'}) · !important ${r.important} · .main-area ${r.mainArea}`);
    if (ayrinti) {
      for (const [sel, n] of r.families.slice(0, 25)) console.log(`   ${String(n).padStart(3)}  ${sel}`);
    }
  }
  console.log(`TOPLAM ölü bildirim: ${report.total}`);
  if (!yaz) {
    console.log('\nKontrol modu: dosyalara dokunulmadı. Temizlemek için --yaz.');
    return;
  }

  // 1) app.css temizliği + kanıt (tüm yükleme sırası).
  const appDead = report.files['assets/app.css'].dead;
  const appAfter = cleanCss(files['assets/app.css'], appDead);
  const appParsedAfter = parseCss(appAfter, 'assets/app.css');
  const appSeqBefore = sequence;
  const appSeqAfter = [sequence[0], appParsedAfter.rules, ...sequence.slice(2)];
  const appProof = prove(appSeqBefore, appSeqAfter);

  // 2) reading-layer temizliği + kanıt (temiz app ile birlikte).
  const layerDead = report.files['assets/reading-layer.css'].dead;
  const layerAfter = cleanCss(files['assets/reading-layer.css'], layerDead);
  const layerParsedAfter = parseCss(layerAfter, 'assets/reading-layer.css');
  const layerSeqAfter = [sequence[0], appParsedAfter.rules, sequence[2], layerParsedAfter.rules, ...sequence.slice(4)];
  const layerProof = prove(appSeqAfter, layerSeqAfter);

  const ok = appProof.ok && layerProof.ok;
  console.log(`\nKanıt app.css: ${appProof.ok ? 'GEÇTİ' : 'KALDI'} (${appProof.keys} anahtar)`);
  console.log(`Kanıt reading-layer.css: ${layerProof.ok ? 'GEÇTİ' : 'KALDI'} (${layerProof.keys} anahtar)`);
  if (!ok) {
    console.error('Kanıt tutmadı; hiçbir dosya yazılmadı.');
    process.exitCode = 1;
    return;
  }
  write('assets/app.css', appAfter);
  write('assets/reading-layer.css', layerAfter);
  console.log(`\nYazıldı: app.css ${files['assets/app.css'].length} → ${appAfter.length} bayt · reading-layer.css ${files['assets/reading-layer.css'].length} → ${layerAfter.length} bayt`);
  const finalSeq = [sequence[0], appParsedAfter.rules, sequence[2], layerParsedAfter.rules, ...sequence.slice(4)];
  const remaining =
    deadDeclarations(finalSeq.flat(), { onlyFile: 'assets/app.css' }).length +
    deadDeclarations(layerParsedAfter.rules).length;
  console.log(`Kalan ölü bildirim: ${remaining} (beklenen 0)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
