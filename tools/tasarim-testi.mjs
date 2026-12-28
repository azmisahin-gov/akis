/**
 * Tasarım tutarlılık kontrolü.
 *
 * NEDEN: Bilirkişi bu ekranda saatlerce deşifre yazıyor. Punto ve kontrast
 * keyfî seçilemez; ölçülebilir olmalı. Bu betik, tasarım kararlarını
 * varsayım değil ÖLÇÜM olarak denetler:
 *
 *   1. Renk kontrastı — üç temada da her metin rengi WCAG AA (≥4.5:1).
 *   2. Punto alt sınırı — hiçbir kural 11px'in altında metin tanımlamaz.
 *   3. Token disiplini — okuma katmanında ham metin rengi (#hex) kalmaz.
 *   4. Yükleme sırası — tokens → app → reading-layer (katman en sonda).
 *   5. Tema bütünlüğü — her tema aynı token kümesini tanımlar.
 *
 * Çalıştırma:  node tools/tasarim-testi.mjs
 * Çıkış kodu 0 = tüm kontroller geçti, 1 = en az bir sapma var.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCss, deadDeclarations, LOAD_ORDER } from './css-borcu.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

let failures = 0;
function check(label, ok, detail = '') {
  if (!ok) failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${detail ? '  → ' + detail : ''}`);
}

// --- WCAG hesapları -------------------------------------------------------
function rgb(hex) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
}
function luminance(hex) {
  const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = rgb(hex).map(f);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// --- CSS ayrıştırma yardımcıları -----------------------------------------
// Bir tema bloğunun içindeki --token: değer; çiftlerini toplar.
function themeTokens(css, selector) {
  const out = {};
  // Seçiciyi (virgülle ayrılmış olabilir) regex'e çevir.
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`${esc}\\s*\\{([^}]*)\\}`, 'g');
  let m;
  while ((m = re.exec(css))) {
    for (const decl of m[1].split(';')) {
      const d = decl.match(/--([\w-]+)\s*:\s*([^;]+)/);
      if (d) out[d[1].trim()] = d[2].trim();
    }
  }
  return out;
}

console.log('== Tasarım tutarlılık kontrolü ==\n');

const tokens = read('assets/tokens.css');
const appCss = read('assets/app.css');
const layer = read('assets/reading-layer.css');
const html = read('index.html');

// --- 1. Kontrast ----------------------------------------------------------
console.log('[1] Renk kontrastı (WCAG AA ≥ 4.5)');
const themes = {
  light: themeTokens(tokens, "html[data-theme='light']"),
  dark: themeTokens(tokens, "html[data-theme='dark']"),
  sepia: themeTokens(tokens, "html[data-theme='sepia']")
};
// Açık tema `:root` ile birlikte tanımlanır; oradan da topla.
const rootTokens = themeTokens(tokens, 'html:root');
const lightMerged = { ...rootTokens, ...themes.light };
themes.light = lightMerged;

const TEXT_TOKENS = ['ink', 'ink-2', 'ink-3', 'accent', 'gold', 'green', 'red'];
for (const [name, t] of Object.entries(themes)) {
  check(`${name}: zemin tokenları var`, !!t.surface && !!t.bg, t.surface ? '' : 'surface yok');
  for (const tok of TEXT_TOKENS) {
    const fg = t[tok];
    if (!fg || !fg.startsWith('#')) {
      check(`${name}: --${tok} tanımlı`, false, fg || 'yok');
      continue;
    }
    const onSurface = contrast(fg, t.surface);
    const onBg = contrast(fg, t.bg);
    const worst = Math.min(onSurface, onBg);
    check(
      `${name}: --${tok} AA`,
      worst >= 4.5,
      `${worst.toFixed(2)}:1 (surface ${onSurface.toFixed(2)}, bg ${onBg.toFixed(2)})`
    );
  }
}

// Rapor kâğıdı: koyu temada bile okunur kalmalı.
const paperDark = themeTokens(tokens, "[data-theme='dark']");
const paperBlock = tokens.slice(tokens.indexOf('Rapor kâğıdı'));
const darkPaper = {};
for (const d of paperBlock.matchAll(/--paper(-[\w]+)?\s*:\s*(#[0-9a-fA-F]{3,6})/g)) {
  darkPaper[d[1] || ''] = d[2];
}
console.log('\n[1b] Rapor kâğıdı kontrastı');
if (darkPaper[''] && darkPaper['-ink']) {
  const c = contrast(darkPaper['-ink'], darkPaper['']);
  check('koyu temada kâğıt metni AA', c >= 4.5, `${c.toFixed(2)}:1`);
  const c2 = contrast(darkPaper['-muted'] || darkPaper['-ink'], darkPaper['']);
  check('koyu temada kâğıt ikincil metni AA', c2 >= 4.5, `${c2.toFixed(2)}:1`);
} else {
  check('koyu tema kâğıt tokenları bulundu', false);
}

// --- 1c. Token kontrast matrisi (v2.714) ---------------------------------
// İlk kontrol yalnız `surface`/`bg` üzerinde 7 metin tokenını denetliyordu.
// Rozet/çip gibi yumuşak zeminlerde (accent-soft, gold-soft…) ve ray
// üzerindeki ikincil metinde karşıtlık ölçülmüyordu. Bu blok, gerçekte
// birlikte kullanılan çiftleri WCAG AA'ya (≥4.5) bağlar.
console.log('\n[1c] Token kontrast matrisi (metin + yumuşak zemin + ray)');
{
  const CONTRAST_PAIRS = [
    ['ink', 'surface'], ['ink', 'bg'], ['ink', 'surface-2'], ['ink', 'surface-3'], ['ink', 'surface-sunken'],
    ['ink-2', 'surface-2'], ['ink-2', 'surface-3'],
    ['ink-3', 'surface'], ['ink-3', 'surface-2'], ['ink-3', 'surface-3'], ['ink-3', 'surface-sunken'],
    ['accent', 'accent-soft'], ['accent-ink', 'accent'],
    ['gold', 'gold-soft'], ['green', 'green-soft'], ['red', 'red-soft'],
    ['rail-ink', 'rail-bg'], ['rail-ink', 'rail-bg-2'],
    ['rail-ink-dim', 'rail-bg'], ['rail-ink-dim', 'rail-bg-2']
  ];
  for (const [name, t] of Object.entries(themes)) {
    for (const [fg, bg] of CONTRAST_PAIRS) {
      const F = t[fg];
      const B = t[bg];
      if (!F || !B || !F.startsWith('#') || !B.startsWith('#')) {
        check(`${name}: --${fg} / --${bg} token var`, false, `${F || 'yok'} / ${B || 'yok'}`);
        continue;
      }
      const c = contrast(F, B);
      check(`${name}: --${fg} / --${bg} AA`, c >= 4.5, `${c.toFixed(2)}:1`);
    }
  }
}

// --- 1d. Konuşmacı renk noktaları (v2.714) --------------------------------
// Konuşmacı rengi 8 px nokta ve zaman şeridi çubuğuyla gösterilir. Metin
// değildir; WCAG 1.4.11 gereği komşu zemine karşı ≥3:1 olmalı. Eski paletin
// turuncu (#c9903f) ve turkuaz (#4aa3a3) açık/sepya temada 3:1 altında
// kalıyordu; S3/S6 rengi görülemiyordu. Şerit çubukları %82 saydamdı; bu da
// karışımı açık zemine yaklaştırıp karşıtlığı düşürüyordu.
console.log('\n[1d] Konuşmacı renk noktaları (metin dışı ≥ 3:1)');
{
  const appJs = read('assets/app.js');
  const uiPalette = appJs.match(/const SPEAKER_UI_COLORS = \[([^\]]+)\]/);
  if (!uiPalette) {
    check('SPEAKER_UI_COLORS tanımlı', false, 'konuşmacı UI paleti yok');
  } else {
    const cols = [...uiPalette[1].matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0]);
    check('konuşmacı UI paleti 12 renk', cols.length === 12, String(cols.length));
    for (const [name, t] of Object.entries(themes)) {
      for (const bgName of ['surface', 'surface-2']) {
        const bg = t[bgName];
        if (!bg || !bg.startsWith('#')) continue;
        const worst = Math.min(...cols.map((c) => contrast(c, bg)));
        check(
          `${name}: konuşmacı noktaları --${bgName} üzerinde ≥3:1`,
          worst >= 3,
          `en düşük ${worst.toFixed(2)}:1`
        );
      }
    }
  }
  const tlStart = appJs.indexOf('function drawSpeakerTimeline');
  const tlNext = appJs.indexOf('\nfunction ', tlStart + 10);
  const tlSrc = appJs.slice(tlStart, tlNext > 0 ? tlNext : tlStart + 6000);
  check('zaman şeridi UI paletini kullanır', /SPEAKER_UI_COLORS/.test(tlSrc));
  check(
    'zaman şeridi çubukları tam opak (karışım karşıtlığı düşürmüyor)',
    !/globalAlpha = 0\.82/.test(tlSrc) && /globalAlpha = 1/.test(tlSrc)
  );
  check(
    'satır rozeti UI paletini kullanır',
    /const spkColor = [^\n]*SPEAKER_UI_COLORS/.test(appJs)
  );
  check(
    'rapor grafiği metin matrisi (görsel değil)',
    /function speakerGraphModel[\s\S]{0,6000}tableRows/.test(appJs) && !/function speakerGraphPng/.test(appJs)
  );
}

// --- 2. Punto alt sınırı -------------------------------------------------
// Okuma katmanı en sonda yüklendiği için onun tanımladığı punto geçerlidir.
// app.css'te kalan küçük değerler sorun değil; sorun, katmanın da küçük
// değer tanımlamasıdır.
console.log('\n[2] Punto alt sınırı (okuma katmanı ≥ 11px)');
const layerFontSizes = [...layer.matchAll(/font-size:\s*([0-9.]+)px/g)].map((m) => Number(m[1]));
const tooSmall = layerFontSizes.filter((v) => v < 11);
check(
  `okuma katmanında 11px altı punto yok (${layerFontSizes.length} tanım)`,
  tooSmall.length === 0,
  tooSmall.length ? `küçük: ${[...new Set(tooSmall)].join(', ')}px` : ''
);
check('okuma katmanı punto değişkeni kullanıyor', /var\(--fs-/.test(layer));
// Taban ölçek 11px'in altına inmemeli.
const scaleMin = [...tokens.matchAll(/--fs-[\w]+\s*:\s*([0-9.]+)px/g)].map((m) => Number(m[1]));
check(
  'punto ölçeğinin en küçük kademesi ≥ 11px',
  scaleMin.length > 0 && Math.min(...scaleMin) >= 11,
  `en küçük ${Math.min(...scaleMin)}px`
);
// Yazı boyutu küçültme seçeneği yok: yalnız büyütme var (okunabilirlik).
check(
  'yazı boyutu yalnız büyütülebilir (küçültme seçeneği yok)',
  !/data-fontscale='small'/.test(tokens)
);

// --- 2b. app.css punto kaçakları (v2.104) --------------------------------
// GERÇEK HATA: v2.103'e kadar bu bölüm yalnız `reading-layer.css`'e bakıyordu.
// Oysa app.css'te 11px altı punto tanımlayan 19 seçici reading-layer
// tarafından EZİLMİYORDU; gerçek tarayıcıda ölçüldü: sürüm etiketi 7px,
// .eyebrow 8px, .split-n 8px, .info-i 9px, .subtle-pill 10px… Yani "hiçbir
// metin 11px altında olamaz" kuralı ekranda TUTMUYORDU; test bunu göremediği
// için sessizce geçiyordu.
// KURAL: app.css'te tanımlanan her küçük punto, reading-layer'da karşılık
// bulan bir ezme kuralına sahip olmalı. Aksi hâlde son kullanıcı küçük punto görür.
console.log('\n[2b] app.css punto kaçakları (okuma katmanı eziyor mu)');
{
  const appRules = [...appCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
  const layerSelectors = new Set();
  for (const r of [...layer.matchAll(/([^{}]+)\{([^{}]*)\}/g)]) {
    for (const s of r[1].split(',')) layerSelectors.add(s.trim().replace(/\s+/g, ' '));
  }
  // Eşleştirme KATI olmalı. v2.104'te gevşek eşleştirme (son bileşen yeter)
  // yanlış negatif verdi: `.notice-box b` seçicisi, okuma katmanındaki herhangi
  // bir `b` kuralıyla "kapsandı" sanıldı ve 10px metin ekranda kaldı.
  // Kural: okuma katmanında ya TAM seçici bulunmalı, ya da seçicinin TÜM
  // sınıf/id bileşenlerini taşıyan bir kural (ör. `.notice-box p`) olmalı.
  // Jenerik etiket (`b`, `span`, `small`) tek başına kapsam sayılmaz.
  const classesOf = (sel) => (sel.match(/[.#][\w-]+/g) || []);
  const covered = (sel) => {
    if (layerSelectors.has(sel)) return true;
    const mine = classesOf(sel);
    if (!mine.length) return false; // düz etiket: tam eşleşme yoksa kapsanmış sayılmaz
    for (const ls of layerSelectors) {
      const theirs = classesOf(ls);
      if (mine.every((c) => theirs.includes(c))) return true;
    }
    return false;
  };
  const leaks = [];
  for (const r of appRules) {
    const decl = r[2];
    const sizes = [...decl.matchAll(/font-size:\s*([0-9.]+)px/g)].map((m) => Number(m[1]));
    const sh = [...decl.matchAll(/font:\s*[^;]*?([0-9.]+)px/g)].map((m) => Number(m[1]));
    if (![...sizes, ...sh].some((v) => v < 11)) continue;
    for (const raw of r[1].split(',')) {
      const sel = raw.trim().replace(/\s+/g, ' ');
      // Yorum/artık CSS parçalarını atla (seçici gibi görünmeyenler).
      if (!/^[.#\[a-zA-Z*:]/.test(sel) || sel.includes('/*')) continue;
      if (!covered(sel)) leaks.push(sel);
    }
  }
  const unique = [...new Set(leaks)];
  check(
    `app.css'teki 11px altı kural okuma katmanınca eziliyor (kaçak yok)`,
    unique.length === 0,
    unique.length ? `${unique.length} kaçak: ${unique.slice(0, 8).join(', ')}${unique.length > 8 ? '…' : ''}` : ''
  );
}

// --- 2c. Başlık sessizce kesilmez (v2.105) ------------------------------
// GERÇEK HATA: `#pageTitle` 5 görünümün hepsinde kesiliyordu (ölçüldü):
//   "Genel görünüm" 164px içerik / 95px kutu · "İnceleme ve sorular" 211/95
// Sebep: `.top-actions` `flex:none` ile 922px yer kaplıyor, `.top-title`'e
// 95px kalıyor ve `overflow:hidden` + `text-overflow:ellipsis` yazıyı
// SESSİZCE kırpıyordu. AGENTS.md kuralı: sığmayan öğe sessizce kesilmez.
// Bu test yapısal güvence verir; asıl kanıt tarayıcı ölçümüdür
// (scrollWidth <= clientWidth).
console.log('\n[2c] Başlık sessizce kesilmez (üst bar yerleşimi)');
{
  // Üst bar sarmalı (wrap) olmalı: sığmayan eylem alt satıra geçer.
  const topbarRule = [...appCss.matchAll(/\.topbar\s*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  const layerTopbar = [...layer.matchAll(/\.topbar\s*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  const both = topbarRule + ';' + layerTopbar;
  check(
    'üst bar sarmalı (flex-wrap: wrap) — sığmayan eylem kesilmez',
    /flex-wrap:\s*wrap/.test(both),
    /flex-wrap:\s*wrap/.test(both) ? '' : 'üst bar tek satıra zorlanıyor; başlık ezilir'
  );
  // Başlık kabı esnemeli; sabit genişlikte kalmamalı.
  const titleRule = [...layer.matchAll(/\.top-title\s*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  check(
    '.top-title esnemez (flex: 0 0 auto) — başlık sıkıştırılmaz',
    /flex:\s*0\s+0\s+auto/.test(titleRule) || /flex:\s*none/.test(titleRule),
    titleRule.trim().slice(0, 60)
  );
  // Başlıkta kırpma yerine görünür kalsın.
  const h1Rules = [...layer.matchAll(/([^{}]*#?pageTitle[^{}]*|\.top-title h1[^{}]*)\{([^}]*)\}/g)];
  const h1Decl = h1Rules.map((m) => m[2]).join(';');
  check(
    'başlık overflow:hidden ile kırpılmıyor',
    !/overflow:\s*hidden/.test(h1Decl) || /overflow:\s*visible/.test(h1Decl),
    h1Decl.trim().slice(0, 70)
  );
  // Depolama göstergesi tek satırda kalmalı (304px'lik metin başlığı eziyordu).
  const usageRule = [...layer.matchAll(/#usageState[^{}]*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  check(
    'depolama göstergesi tek satır (nowrap)',
    /white-space:\s*nowrap/.test(usageRule),
    usageRule.trim().slice(0, 60)
  );
  // KENDİ KURALIMI İHLAL ETMEYİN: `max-width` + `text-overflow: ellipsis`
  // birleşimi metni KIRPAR (v2.105'te 201px → 152px). Üst bar sarabildiği için
  // kırpmaya gerek yok. Kırpma, "sessiz kesme" yasağının ihlalidir.
  check(
    'depolama göstergesi kırpılmıyor (max-width/text-overflow yok)',
    !/max-width/.test(usageRule) && !/text-overflow/.test(usageRule),
    usageRule.trim().slice(0, 60)
  );
}

// --- 2d. Liste yüksekliği kabı AŞMAZ (v2.120) ---------------------------
// GERÇEK HATA: 82 bölümlü kayıtta kullanıcı "78'e kadar görüyorum, 79 yarım"
// dedi. ÖLÇÜM (gerçek Chromium):
//   .seg-list      : height 497px  (max-height: 62vh)
//   .seg-workspace : height 360px  overflow: hidden   ← KIRPAN
//   Fark 137px ≈ 3,8 bölüm kırpılıyordu.
// KÖK NEDEN: reading-layer.css'te `.seg-list{max-height:62vh !important}`
// vardı; ama onu SARAN `.seg-workspace` daha kısaydı ve `overflow:hidden`
// olduğu için listenin altı sessizce KESİLİYORDU.
// KURAL: liste yüksekliği kabına uyar (`height:100%`), kaptan uzun olamaz.
// Kırpma kararı kullanıcıya görünür olmalı (kaydırma), sessiz kesme yasak.
console.log('\n[2d] Liste yüksekliği kabı aşmıyor');
{
  // Yorumları çıkar: yorum metninde geçen "overflow:hidden" yanlış pozitif verir.
  const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
  // @media bloklarını çıkar: dar ekranda listenin kısa olması MAKULDÜR
  // (dikey alan yok). Kural yalnız MASAÜSTÜ yerleşimi için geçerlidir.
  const stripMedia = (css) => css.replace(/@media[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
  const base = stripMedia(stripComments(layer));

  // v2.121 — GERÇEK KURAL (v2.120'deki ifade yanlıştı):
  // `max-height: Nvh` KENDİ BAŞINA zararsızdır; zararlı olan, KABIN daha kısa
  // olup `overflow:hidden` ile çocuğu kırpmasıdır. Bu yüzden ölçüt:
  // (a) liste kendi içinde kayabilmeli (overflow-y auto/scroll),
  // (b) kabı KIRPMAMALI (seg-workspace overflow:hidden yasak),
  // (c) sabit `height:100%` ile kaba bağlanmamalı (kap kısalırsa taşar).
  const listRules = [...base.matchAll(/#view-audio \.seg-list\s*\{([^}]*)\}/g)].map((m) => m[1]);
  const allList = listRules.join(';');
  check(
    'seg-list kendi içinde kayabiliyor (overflow-y auto/scroll)',
    /overflow-y:\s*(auto|scroll)/.test(allList),
    allList.trim().slice(0, 70)
  );
  check(
    'seg-list sabit height:100% ile kaba bağlanmıyor (kap kısalırsa taşar)',
    !/height:\s*100%/.test(allList),
    /height:\s*100%/.test(allList) ? 'height:100% → kap kısalınca taşma/kırpılma' : ''
  );
  // `.seg-workspace` çocuğu kırpmamalı: ya görünür ya kaydırmalı.
  const wsRules = [...base.matchAll(/#view-audio \.seg-workspace\s*\{([^}]*)\}/g)].map((m) => m[1]);
  const allWs = wsRules.join(';');
  check(
    'seg-workspace sessizce kırpmıyor (overflow hidden yok)',
    !/overflow:\s*hidden/.test(allWs),
    /overflow:\s*hidden/.test(allWs) ? 'overflow:hidden → çocuk sessizce kesilir' : ''
  );
}

// --- 2e. Sağ panel (bölüm detayı) kendi içinde kaymaz (v2.121) -----------
// GERÇEK HATA (v2.120 yan etkisi): `.seg-workspace { height:100% }` verilince
// `.seg-detail` 351px'e indi ama içeriği 547px → SAĞ PANELDE KAYDIRMA ÇUBUĞU
// çıktı. Kullanıcı: "sağ taraftaki segment detay kısmına kaydırma çubuğu gelmiş,
// o neden geldi? ... detay çok önemli, orası."
// KURAL: detay paneli kendi içinde kaydırmaz; içeriği kadar uzar ve
// dıştaki tek kaydırma (.seg-list veya sayfa) kullanılır.
console.log('\n[2e] Sağ panel kendi içinde kaymıyor');
{
  const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
  const stripMedia = (css) => css.replace(/@media[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
  const base = stripMedia(stripComments(layer));
  const detailRules = [...base.matchAll(/#view-audio \.seg-detail\s*\{([^}]*)\}/g)].map((m) => m[1]);
  const allDetail = detailRules.join(';');
  // v2.139 — KARAR GÜNCELLENDİ: kısa listelerde panel kaydırmaz (v2.121).
  // Uzun listede (362 bölüm) panel ekrandan uzun olursa, görünür kalabilmek
  // için KENDİ İÇİNDE kayar; ama yalnız `max-height` ile SINIRLI olarak.
  // Sınırsız `overflow-y:auto` (sabit yükseklik) hâlâ yasak.
  const scrollsInside = /overflow-y:\s*(auto|scroll)/.test(allDetail);
  check(
    'seg-detail kaydırıyorsa yüksekliği SINIRLI (max-height var)',
    !scrollsInside || /max-height:\s*[^;]+/.test(allDetail),
    scrollsInside ? allDetail.trim().slice(0, 120) : ''
  );
  check(
    'seg-detail yüksekliği sabitlenmiyor (içeriği kadar uzar)',
    !/height:\s*(100%|[0-9.]+px)\s*(!important)?/.test(allDetail.replace(/min-height[^;]*;/g, '')),
    allDetail.trim().slice(0, 80)
  );
}

// --- 2n. Uzun listede detay görünür kalır (v2.139) ------------------------
// ÖLÇÜM (v2.138, 362 bölüm): listede %45'e kaydırıp 181. bölüme tıklayınca
// detay "Bölüm 181 / 362" olarak GÜNCELLENİYOR ama blok −5.899 px'te
// (ekranın 5,9 bin px üstünde) kalıyordu; editör görünmüyordu. Tıklama
// "hiçbir şey olmadı" gibi hissediliyordu (iki modda da).
// KURAL: detay paneli yapışkan (sticky) ve ekran yüksekliğiyle sınırlı.
console.log('\n[2n] Uzun listede detay görünür kalır (v2.139)');
{
  const rl = read('assets/reading-layer.css');
  const stickyRule = (rl.match(/#view-audio \.seg-detail\s*\{[^}]*\}/g) || []).find((r) => /position:\s*sticky/.test(r)) || '';
  check('detay paneli yapışkan (position: sticky)', /position:\s*sticky/.test(stickyRule), stickyRule.slice(0, 80));
  check('yapışma noktası tanımlı (top)', /top:\s*[0-9]+px/.test(stickyRule));
  check('yükseklik ekranla sınırlı (max-height)', /max-height:\s*calc\(100vh/.test(stickyRule));
}

// --- 2o. Masaüstü kabuğu: sabit çerçeve, paneller kendi kaydırır (v2.140) --
// ÖLÇÜM (v2.139, 362 bölüm): ses görünümü TEK sayfa olarak 14.156 px; tüm
// bölümler aynı kaydırmada akıyor. Masaüstü uygulaması böyle çalışmaz.
// KURAL (≥901 px): kabuk sabit (html/body/main-area taşmaz), kayıt sütunu +
// bölüm listesi + düzenleme paneli kendi içinde kayar; durum çubuğu sabittir.
// ≤900 px: eski tek-kaydırma davranışı (dar ekran yedeği) korunur.
console.log('\n[2o] Masaüstü kabuğu: sabit çerçeve, paneller kendi kaydırır (v2.140)');
{
  const rl = read('assets/reading-layer.css');
  // Yorumlar çıkarılır: yorum içindeki `{...}` örneği regex'i bozuyordu.
  const rlNoComments = rl.replace(/\/\*[\s\S]*?\*\//g, '');
  const i = rlNoComments.indexOf('@media (min-width: 901px)');
  const block = i >= 0 ? rlNoComments.slice(i, i + 8000) : '';
  check('masaüstü kabuğu tanımlı (≥901 px)', i >= 0);
  check('ana alan taşmıyor (kabuk sabit)', /\.main-area\s*\{[^}]*overflow:\s*hidden\s*!important/.test(block));
  check(
    'ses görünümü üç bölmeli ızgara',
    /#view-audio\.active(?:\[[^\]]*\])?\s*\{[^}]*display:\s*grid[^}]*grid-template-columns:\s*240px\s+minmax\(0,\s*1fr\)/.test(block)
  );
  check('bölüm listesi kendi içinde kayar', /#view-audio \.seg-list\s*\{[^}]*overflow-y:\s*auto\s*!important/.test(block));
  check(
    'düzenleme paneli kendi içinde kayar (yapışkan değil)',
    /#view-audio \.seg-detail\s*\{[^}]*position:\s*static[^}]*overflow-y:\s*auto/.test(block)
  );
  check('oynatıcı şeridinde dalga gizlenmez (v2.700 katman)', !/#view-audio \.listen-strip \.wave-canvas\s*\{[^}]*display:\s*none/.test(block));
}

// --- 2p. Çalışma modu TAMAMEN kaldırıldı (v2.142) --------------------------
// Kayıtlar sürekli solda olduğu için çalışma modu, "← Kayıt listesine dön" ve
// "⛶ Çalışma modu" düğmesi tamamen kaldırıldı (kullanıcı: "o buton gereksiz
// olmuş, kaldıralım"). Dar ekranda da ayrı mod yok; liste her zaman görünür.
console.log('\n[2p] Çalışma modu tamamen kaldırıldı (v2.142)');
{
  const html = read('index.html');
  const js = read('assets/app.js');
  check('çalışma çubuğu HTML\'den kaldırıldı', !/id="workspaceBar"/.test(html));
  check('çalışma modu düğmesi HTML\'den kaldırıldı', !/id="workspaceBtn"/.test(html));
  check('çalışma modu mantığı kaldırıldı (setWorkspace yok)', !/function setWorkspace\b/.test(js));
  check('ws-mode sınıfı artık kullanılmıyor', !/ws-mode/.test(js));
}

// --- 2q. Kayıt sütunu: başlık görünür, liste tek kaydırma (v2.142) ---------
// Kullanıcı devtools'ta gördü: kayıt sütununun başlığı ("9 kayıt") gizliydi ve
// liste kendi içinde ayrıca kayıyordu. 100 kayıtta iki kaydırma çubuğu olur.
console.log('\n[2q] Kayıt sütunu: başlık görünür, liste tek kaydırma (v2.142)');
{
  const rl = read('assets/reading-layer.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const i = rl.indexOf('@media (min-width: 901px)');
  const block = i >= 0 ? rl.slice(i, i + 9000) : '';
  check(
    'kayıt sütunu başlığı görünür',
    /#view-audio > \.panel:not\(\.detail-panel\) \.panel-heading\s*\{[^}]*display:\s*flex/.test(block)
  );
  check(
    'kayıt listesi DİKEY ve sütunla birlikte kayar',
    /#view-audio > \.panel:not\(\.detail-panel\) \.audio-list\s*\{[^}]*display:\s*grid[^}]*max-height:\s*none[^}]*overflow:\s*visible/.test(
      rl
    )
  );
}

// --- 2r. Detay paneli kırpmıyor: alt içerik erişilebilir (v2.143) ---------
// Kullanıcı: "sd-left diye bir şey görüyorum; sd-meta'nın yarısı görünmüyor,
// ondan sonrası yok." ÖLÇÜM: panel 385 px, içerik 795 px; v2.129'un
// `overflow: visible !important` kuralı panelin kaydırmasını eziyordu →
// içerik `.seg-workspace`in `overflow:hidden`ı tarafından KIRPILIYORDU.
// KURAL (≥901 px): detay paneli kendi içinde kayar; alt içerik erişilebilir.
console.log('\n[2r] Detay paneli kırpmıyor (v2.143)');
{
  const rl = read('assets/reading-layer.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const i = rl.indexOf('@media (min-width: 901px)');
  const block = i >= 0 ? rl.slice(i, i + 9000) : '';
  check(
    'masaüstünde detay paneli kendi içinde kayar',
    /#view-audio \.seg-detail\s*\{[^}]*overflow-y:\s*auto\s*!important/.test(block)
  );
  check(
    'panel yüksekliği sabit değil (max-height: none)',
    /#view-audio \.seg-detail\s*\{[^}]*max-height:\s*none/.test(block)
  );
}

// --- 2s. Canlı vurgu metin kutusunun İÇİNDE (v2.188) ----------------------
// KULLANICI: "vurguyu text box içinde yaptır." Ayrı `.sd-follow` şeridi
// kaldırıldı; okunan kelime textarea'nın arkasındaki saydam `.sd-hl`
// katmanında vurgulanır. Metin tek yerde kalır, ~48 px dikey yer kazanılır.
console.log('\n[2s] Canlı vurgu metin kutusunun içinde (v2.188)');
{
  const rl = read('assets/reading-layer.css');
  const js = read('assets/app.js');
  check('vurgu katmanı .sd-hl çizilir', /class="sd-hl"/.test(js));
  check('vurgu katmanı mutlak konumlu', /#view-audio \.sd-hl\s*\{[^}]*position:\s*absolute/.test(rl));
  check('vurgu kelimesi arka planla işaretlenir', /\.sd-hl \.hl-word\s*\{[^}]*background/.test(rl));
  check('eski ayrı şerit kaldırıldı', !/class="sd-follow"/.test(js) && !/#view-audio \.sd-follow\s*\{/.test(rl));
  check('kelime konumu saf fonksiyonla bulunur', /function karaokeCharSpans\(/.test(js));
  check('katman hazırlığı metin kutusunu hedefler', /ensureFollowStrip[\s\S]{0,220}sd-ta-wrap/.test(js));
}

// --- 2s2. Liste kelime vurgusu ve tıklama (v2.731) ------------------------
console.log('\n[2s2] Liste kelime vurgusu (v2.731)');
{
  const js = read('assets/app.js');
  const rl = read('assets/review-layer.css');
  const html = read('index.html');
  const i0 = js.indexOf('function segItemHtml');
  const i1 = js.indexOf('\nfunction ', i0 + 10);
  const rowFn = js.slice(i0, i1 > 0 ? i1 : i0 + 5000);
  const m0 = js.indexOf('function markTextFollow');
  const m1 = js.indexOf('\nfunction ', m0 + 10);
  const markFn = js.slice(m0, m1 > 0 ? m1 : m0 + 4000);
  check('satır kelime spanı üretir', /segWordHtml\(s\)/.test(rowFn));
  check('kelime tıklama verisi', /data-word-index/.test(js) && /data-word-exact/.test(js));
  check('canlı kelime sınıfı', /\.seg-word\.is-word/.test(rl));
  check('geçmiş kelime sınıfı', /\.seg-word\.is-past/.test(rl));
  check('yaklaşık kelime işareti', /is-approx/.test(js) && /seg-item\.is-live \.seg-word\.is-approx/.test(rl));
  check('model farkı rozeti eylemsiz', /<span class="badge model"/.test(js) && !/data-model-open/.test(js));
  check('kelime tıklama çift tık/Alt', /e\.detail >= 2/.test(js) && /e\.altKey/.test(js));
  check('kelime gezinme kısayolu', /e\.altKey && \(e\.key === 'ArrowLeft'/.test(js));
  check('vurgu listeyi hedefler', /seg-list/.test(markFn) && !/sd-ta-wrap/.test(markFn));
  check('kelime dinletme penceresi', /function playWordWindow/.test(js) && /wordWindowRange/.test(js));
  check('liste yoğunluğu düğmesi', /data-seg-density-toggle/.test(js));
  check('liste yoğunluğu D kısayolu', /e\.key === 'd' \|\| e\.key === 'D'/.test(js));
  check('dizin tek satır, taşarsa …', /\.seg-list\.is-index \.seg-item \.seg-text-preview\s*\{[^}]*text-overflow:\s*ellipsis/.test(rl));
  check('canlı satır takibi kullanıcı kaydırmasına saygılı', /function bindSegListFollow/.test(js) && /__userScrollAt/.test(js));
  check('dinleme modu düğmesi', /id="reviewListenBtn"/.test(html));
  check('dinleme modu paneli gizler', /body\.listen-mode #view-audio > \.panel\.segment-panel\s*\{[^}]*display:\s*none/.test(rl));
  check('dinleme modu iki sütun', /body\.listen-mode #view-audio\.active\[data-review-tab\]\s*\{[^}]*grid-template-columns/.test(rl));
  check('dinleme modu L kısayolu', /e\.key === 'l' \|\| e\.key === 'L'/.test(js));
  check('alt kısayol listesi tam', /F<\/kbd> otomatik geçiş/.test(js) && /G<\/kbd> vurgu/.test(js) && /O<\/kbd> eşzamanlı konuşma/.test(js) && /D<\/kbd> yoğunluk/.test(js) && /L<\/kbd> dinleme/.test(js) && /H<\/kbd> imleç/.test(js));
  const help = read('assets/help-content.js');
  check('yardım kısayol listesi tam', /<b>F<\/b> otomatik bölüm geçişi/.test(help) && /<b>G<\/b> canlı kelime vurgusu/.test(help) && /<b>O<\/b> eşzamanlı konuşma işaretle/.test(help) && /<b>D<\/b> liste yoğunluğu/.test(help) && /<b>L<\/b> dinleme modu/.test(help) && /<b>Alt\+←<\/b>/.test(help));
  check('oynatma metin odağını bırakır', /function releaseEditorFocus/.test(js) && /function playWholeRecording\(m\) \{\s*releaseEditorFocus\(m\)/.test(js) && /function playSegmentRange\(card, m, s, index[^)]*\) \{\s*releaseEditorFocus\(m\)/.test(js));
  check('F8 her yerden oynatır', /e\.key === 'F8'/.test(js));
  check('metin alanı F8 ipucu', /F8 oynatır/.test(js));
}

// --- 2s3. Yerel yardımcı giriş yolları (v2.746) --------------------------
console.log('\n[2s3] Yerel yardımcı giriş yolları (v2.746)');
{
  const js = read('assets/app.js');
  const cmds = read('assets/commands.js');
  const help = read('assets/help-content.js');
  const html = read('index.html');
  check('kelime menüsünde yerel yardımcı', /id:\s*'word\.assist'/.test(cmds) && /case 'word\.assist'/.test(js));
  check('bölüm menüsünde yerel yardımcı', /data-assistant-seg/.test(js));
  check('Ctrl+Shift+Y kısayolu', /e\.shiftKey[\s\S]{0,120}'y'/.test(js));
  check('yardım kısayolu Ctrl+Shift+Y', /Ctrl\+Shift\+Y/.test(help));
  check('alt kısayol listesi Ctrl+Shift+Y', /Ctrl<\/kbd>\+<kbd>Shift<\/kbd>\+<kbd>Y<\/kbd>/.test(js));
  check('seçim/kelime/bölüm kaynağı saf fonksiyon', /assistantSourceFromRange/.test(js) && /assistantSourceFromSelection/.test(js));
  const tasks = read('assets/assistant-tasks.js');
  check('rapor görevleri kayıtlı', /report\.method/.test(tasks) && /report\.limitations/.test(tasks) && /report\.conclusion/.test(tasks));
  check('rapor alanında yardımcı düğmesi', /data-rse-assist/.test(js) && /REPORT_FIELD_ASSISTANT/.test(js));
  check('soru cevabında yardımcı düğmesi', /data-q-assist/.test(js) && /openAssistantForQuestion/.test(js));
  check('soru görevi kayıtlı', /question\.answer/.test(tasks));
  check('uyarılar tek tek onaylanır', /data-assistant-ack="\$\{i\}"/.test(js) && /acks\.every/.test(js));
  check('kaynakta olmayan token farkta işaretlenir', /assistantGuardTokens/.test(js) && /mark class="sa-guard"/.test(js));
  check('metin bütünlüğü denetimi bağlı', /assistantReviewWarnings/.test(js) && /assistantChangeTokens/.test(js) && /preserve: 'verbatim'/.test(tasks));
  check('silinen sözcük farkta işaretlenir', /is-guard/.test(js));
  const rl = read('assets/review-layer.css');
  const rd = read('assets/reading-layer.css');
  check('uyarı işareti stili', /\.sa-guard-box/.test(rl) && /mark\.sa-guard/.test(rl) && /is-risk/.test(rl));
  check('silinen sözcük ve temiz not stili', /\.sa-del\.is-guard/.test(rl) && /\.sa-clean/.test(rl));
  check('anlaşılmadı çipi etiket-only metinde çıkmaz', /segReview\(s\) === 'inaudible' && !isHallucination\(s\.text\) && hasMeaningfulTranscript\(s\.text\)/.test(js));
  check('sınır önerisi paneli bağlı', /data-boundary-open/.test(js) && /boundarySuggestions/.test(js) && /renderBoundaryPanel/.test(js));
  check('sınır önerisi otomatik uygulanmaz', /data-bnd-apply/.test(js) && /data-bnd-skip/.test(js) && /boundaryDismissed/.test(js));
  check('sınır önerisi stili', /\.boundary-panel/.test(rd) && /\.bnd-item/.test(rd) && /\.bnd-conf/.test(rd));
  check('sınır önerisi satırda görünür', /has-boundary/.test(js) && /badge bnd/.test(js) && /data-bnd-focus/.test(js));
  check('sınır önerisi animasyonu', /bndPulse/.test(rl) && /prefers-reduced-motion/.test(rl));
  check('filtre ve araç ikonları güçlendirildi', /\.filter-chip\.icon-chip \.icon \{ width: 18px/.test(rl) && /\.seg-tool:hover \{ background: var\(--accent-soft\)/.test(rl));
  check('sınır filtresi kayıtlı', /\['boundary', 'Sınır önerisi'/.test(js) && /boundary: 0/.test(js) && /filter === 'boundary'/.test(js));
  check('metin yüksekliği hatırlanır', /TRANSCRIPT_HEIGHT_KEY/.test(js) && /applyTranscriptHeightPref/.test(js) && /data-ta-height-reset/.test(js));
  check('inspector bölüm panelinin üstünde', /\.audio-inspector \{[^}]*z-index: 1300/.test(rd) && /\.inspector-backdrop \{[^}]*z-index: 1299/.test(rd));
  check('uzun metin parçalanır', /assistantTextChunks/.test(js) && /joinAssistantChunks/.test(js) && /parçaya/.test(js) && /chunkNote/.test(js));
  check('seçmeli özet düğmesi', /data-segment-summary/.test(js) && /extractiveSummary/.test(js));
  check('özet model kullanmaz', /function openSegmentSummary/.test(js) && !/function openSegmentSummary[\s\S]{0,800}openAssistantTask/.test(js));
  check('özet penceresi', /id="summaryDialog"/.test(html) && /id="summaryBody"/.test(html));
  check('komut paleti', /id="commandPalette"/.test(html) && /id="commandList"/.test(html) && /searchCommands/.test(js));
  check('Ctrl+K komut paleti', /e\.key === 'k' \|\| e\.key === 'K'/.test(js));
  check('komut paleti kayıttan çizilir', /searchCommands\(query\)/.test(js) && /data-command-pick/.test(js));
  check('oturum sayacı', /id="laMetrics"/.test(html) && /assistantMetrics/.test(js) && /laMetricsReset/.test(html));
  check('mobil alt sayfa', /@media \(max-width: 760px\)[\s\S]{0,400}\.assistant-dialog/.test(rl));
  const schema = read('assets/schema.js');
  check('rapor özeti bölümü', /key: 'summary'[^\n]*title: 'RAPOR ÖZETİ'/.test(schema) && /key: 'summary'[^\n]*unnumbered: true/.test(schema));
  check('özet üç çıktıda', (js.match(/summary: \(\) =>/g) || []).length >= 3 && /reportSummaryLines/.test(js));
  const sumStart = js.indexOf('function reportSummaryLines');
  const sumEnd = js.indexOf('function reportBlockRenders', sumStart);
  const sumFn = js.slice(sumStart, sumEnd > 0 ? sumEnd : sumStart + 4000);
  check('özet yöntem/sınırlılık/sonuç metnini okumaz', !/methodText|limitationsText|conclusionText/.test(sumFn));
  check('kayıt kayıt bulgu ayarı', /recordPartsEditorHtml/.test(js) && /data-record-part-src/.test(js) && /normalizeRecordParts/.test(js));
  check('kayıt kayıt üç çıktıda', (js.match(/P\(cd\.key, m\.id\)/g) || []).length >= 3);
  check('kayıt kayıt başlık/sıra', /data-record-part-title/.test(js) && /data-record-part-move/.test(js) && /recordPartTitles/.test(js) && /recordPartOrder/.test(js));
  check('bulgular alt başlıklı gösterim', /reportPartMode\(c, 'findings'\) === 'headed'/.test(js) && /findingsChildTitle/.test(js));
  const readingCss = read('assets/reading-layer.css');
  check('bulgular yoğunluk ayarı', /data-findings-density/.test(js) && /function findingsDensity/.test(js) && /\.paper-table\.is-compact/.test(readingCss));
  check('bulgular yoğunluğu üç çıktıda', (js.match(/density: findingsDensity\(c\)/g) || []).length >= 4);
}

// --- 2t. Listede bitiş zamanı iki satır (v2.152) ---------------------------
// Kullanıcı: "listedeki saat başlangıç mı bitiş mi belli değil." KURAL: zaman
// hücresi iki satır (başlangıç / → bitiş), ms biçimi korunur, KESME YOK.
console.log('\n[2t] Listede başlangıç–bitiş YAN YANA (v2.152 → v2.186)');
{
  const rl = read('assets/reading-layer.css');
  const js = read('assets/app.js');
  check('zaman hücresi TEK satır (flex row)', /#view-audio \.seg-item \.seg-time\s*\{[^}]*flex-direction:\s*row/.test(rl));
  check('başlangıç sınıfı taşınır', /class="seg-start"/.test(js));
  check('bitiş sınıfı taşınır', /class="seg-end"/.test(js));
  check('tire ayırıcı var', /class="seg-dash"/.test(js));
  // v2.186: listede KISA saat (ms YOK); ms DETAYDA düzenlenebilir kalır.
  // v2.834 — kısa bölümde milisaniye de yazılır; süre yine KAYITTAN gelir
  // (uydurulmaz). `listTimeParts` yalnız biçimi seçer, değeri değiştirmez.
  check(
    'bitiş zamanı kayıttan yazılır (kısa biçim)',
    /seg-end">\$\{esc\(tp\.end\)\}/.test(js) && /function listTimeParts\(s\)[\s\S]{0,500}secondsFromTimecode/.test(js)
  );
  check('bölüm detayında zaman girişi yok', !/data-key="start"[^>]*value="\$\{esc\(s\.start/.test(js));
  check('sınır paneli milisaniyeli zaman yazar', /timecode\(secondsFromTimecode\(s\.start\)\)/.test(js));
  check('zaman hücresinde kesme (ellipsis) yok', !/#view-audio \.seg-time\s*\{[^}]*text-overflow/.test(rl));
  check('zaman sütunu kısa saate göre (132px)', /#view-audio \.seg-item\s*\{[^}]*grid-template-columns:\s*26px 132px/.test(rl));
}

// --- 2u. Detay paneli sıkıştırma (v2.153) --------------------------------
// ÖLÇÜM (v2.152): panel 577 px, içerik 795 px; sd-meta ve gözlem düğmeleri
// ekran dışında. Sıkıştırma metin alanını ve analiz kutusunu KORUR.
console.log('\n[2u] Detay paneli sıkıştırma (v2.153)');
{
  const rl = read('assets/reading-layer.css');
  const js = read('assets/app.js');
  // v2.180: konuşmacı/kontrol başlığın altına taşındı; yerleşim grid değil
  // FLEX satır (niyet aynı: tek satır, sığmazsa sarar).
  check('konuşmacı/kontrol tek satır (flex)', /#view-audio \.sd-meta\s*\{[^}]*display:\s*flex[^}]*flex-wrap:\s*wrap/.test(rl));
  // v2.725: bölüm içi kompakt zaman girişleri kaldırıldı. Zaman listede ve
  // ana eksende; hassas sınır ana eksendeki “Sınır” panelinde.
  check('kompakt zaman girişleri kaldırıldı', !/class="sd-times sd-times-compact"/.test(js));
  check('dalga üstü ikinci zaman şeridi kaldırıldı', !/sd-times-overlay/.test(js) && !/sd-times-overlay/.test(rl));
  const iBoundary = js.indexOf('data-boundary-panel=');
  check('sınır paneli var ve kapalı', iBoundary > 0 && /data-boundary-panel="[^"]*"[^>]*hidden/.test(js));
  check('sınır paneli zamanları önce yazar', (() => {
    // v2.874 — panele “Sınıra git” ve “Sınır ±1 sn” düğmeleri eklendi; sıra
    // korunur (zamanlar → adım → A–B), pencere bu yüzden genişletildi.
    const b = js.slice(iBoundary, iBoundary + 2600);
    const t = b.indexOf('data-boundary-times');
    const n = b.indexOf('data-nudge-step');
    const l = b.indexOf('data-loop-a');
    return t > 0 && n > t && l > n;
  })());
  // v2.177: ikincil araçlar artık SATIR MENÜSÜNDE (⋮). Katlama kaldırıldı;
  // aynı işler kaybolmadı, satır menüsüne taşındı.
  check('ikincil araçlar satır menüsünde (⋮)', /data-seg-menu="/.test(js));
  check('menü aynı işleri taşır (birleştir/böl/çözümle/sil)',
    /data-merge-next/.test(js) && /data-split-seg/.test(js) && /data-retranscribe-seg/.test(js) && /data-delete-seg/.test(js));
  check('detayda katlama kalmadı', !/<details class="sd-more">/.test(js));
  // v2.191: metin kutusu kalan yüksekliği alır; taban 160 px, kendi içinde kayar.
  check('metin alanı ~3 satır tabanı', /#view-audio \.seg-detail \.sd-text \.sd-editor \.sd-ta-wrap textarea\s*\{[^}]*min-height:\s*calc\(3 \* 1\.7em \+ 16px\)/.test(rl));
  check('metin alanı 11 px altına inmiyor', !/sd-text textarea[^}]*font-size:\s*(?:[0-9]|10)px/.test(rl));
}

// --- 2v. Tek panel, iki bölge (v2.154) -----------------------------------
// ÖLÇÜM (v2.153): detayda 38 kontrol; 16'sı kaydırmadan görünmüyordu.
// KURAL: sabit başlıkta günlük iş (gezinme, dinle, ONAYLA, teknik anahtarı),
// metin alanı kalan yüksekliği alır, teknik bölüm istenince açılır.
console.log('\n[2v] Tek panel, iki bölge (v2.154)');
{
  const js = read('assets/app.js');
  const rl = read('assets/reading-layer.css');
  // v2.186: "✓ Onayla" düğmesi başlıktan kaldırıldı (Kontrol seçicisi + Enter
  // aynı işi yapar). Eylem GÖRÜNÜR kalır: satır menüsünde "✓ Onayla".
  check('onay eylemi satır menüsünde', /role="menuitem" data-approve-seg="\$\{index\}"/.test(js));
  check('onay eylemi Enter ile de çalışır', /approveActiveSegment/.test(js));
  // v2.725: Bölüm içi ayrı “Zaman / dalga” paneli kaldırıldı. Hassas sınır
  // ve A–B döngüsü ana zaman eksenindeki “Sınır” panelinde.
  check('bölüm içi teknik panel kaldırıldı', !/class="sd-left sd-tech"/.test(js) && !/data-tech-toggle/.test(js));
  check('bölüm içi zaman girişleri kaldırıldı', !/class="sd-times sd-times-compact"/.test(js));
  check('ana eksende sınır paneli var', /data-boundary-panel=/.test(js));
  check('sınır paneli varsayılan kapalı', /data-boundary-panel="[^"]*"[^>]*hidden/.test(js));
  check('sınır paneli ana eksende (dalga öncesi)', js.indexOf('data-boundary-panel=') > 0 && js.indexOf('data-boundary-panel=') < js.indexOf('class="wave-stack"'));
  check('alt eylem satırı kaldırıldı (.sd-actions yok)', !/class="sd-actions"/.test(js));
  check('metin kutusu kalan yüksekliği alır (flex:1)', /#view-audio \.seg-detail \.sd-text \.sd-editor\s*\{[^}]*flex:\s*1 1 auto/.test(rl));
  check('metin alanı kalan yüksekliği alır (flex:1)', /#view-audio \.seg-detail \.sd-text \.sd-editor \.sd-ta-wrap textarea\s*\{[^}]*flex:\s*1 1 auto/.test(rl));
}

// --- 2w. Dar ekranda yinelenen başlık gizlenir (v2.159) -------------------
// ÖLÇÜM (v2.158, 900 px): "Ses kayıtları" (sayfa) + "MATERYAL LİSTESİ / Ses
// kayıtları" + "SEÇİLİ KAYIT / <dosya adı>" + karttaki dosya adı → tek kayıt
// için 4 başlık. Dar ekranda detay paneli başlığı GİZLENİR (kart kendi adını
// ve eylemlerini taşır); masaüstünde başlık korunur.
console.log('\n[2w] Dar ekranda yinelenen başlık gizlenir (v2.159)');
{
  const rl = read('assets/reading-layer.css');
  check('dar ekranda detay başlığı gizli', /@media \(max-width: 900px\)[\s\S]{0,600}detail-panel > \.panel-heading\s*\{\s*display:\s*none/.test(rl));
  check('masaüstünde başlık korunur', !/@media \(min-width: 901px\)[\s\S]{0,600}detail-panel > \.panel-heading\s*\{\s*display:\s*none/.test(rl));
}

// --- 2x. Kozmetik düzen: boş alan yok, hiyerarşi var (v2.160) -------------
// ÖLÇÜM (v2.159): genel bakışta iş akışı kartı ~290 px boş alan taşıyordu;
// istatistik kartları düz metindi. KURAL: kart içeriği kadar uzar, sayı
// hiyerarşisi vardır, dar ekranda kartlar birbirinin üstüne binmez.
console.log('\n[2x] Kozmetik düzen: boş alan yok, hiyerarşi var (v2.160)');
{
  const rl = read('assets/reading-layer.css');
  check('genel bakış kartları içeriğe göre hizalanır', /#view-overview \.content-grid\s*\{[^}]*align-items:\s*start/.test(rl));
  check('kart alanı büyümez (boşluk yok)', /#view-overview \.content-grid\s*\{[^}]*flex-grow:\s*0/.test(rl));
  check('kart alanı kısalmaz (üst üste binmez)', /#view-overview \.content-grid\s*\{[^}]*flex-shrink:\s*0/.test(rl));
  check('istatistik kartında ikon yuvası var', /#view-overview \.stat-card::before\s*\{/.test(rl));
  check('sayı hiyerarşisi (30 px token)', /#view-overview \.stat-card > strong\s*\{[^}]*font-size:\s*var\(--fs-3xl\)/.test(rl));
  check('sıradaki adım açıklaması görünür', /\.flow-next-main small\s*\{[^}]*font-size/.test(rl));
  // v2.853 — Belge sayfaları kayar; İş yükü de dâhil (alt kısmı görünmeli).
  check(
    'iş yükü sayfası kayar',
    /#view-workload\.active[\s\S]{0,200}overflow-y:\s*auto/.test(rl) && /#view-overview\s*\{\s*overflow-y:\s*auto/.test(read('assets/app.css'))
  );
  check('sorular metni ölçülü ve ortalı', /#view-audio \.split-body textarea\s*\{[^}]*margin-inline:\s*auto/.test(rl));
  check('yeni bölümde ham hex yok', !/v2\.160[\s\S]*?#[0-9a-fA-F]{3,6}/.test(rl));
}

// --- 2y. Punto ölçeği ve tema özgüllüğü (v2.161/v2.162) -------------------
// BULGU: tema blokları `[data-theme=…]` (0,1,0) idi; app.css `:root` da
// (0,1,0) ve sonra yüklendiği için 7 ortak token HER temada açık değeri
// alıyordu (koyu temada başlıklar okunamıyordu). Ayrıca punto ölçeği token
// değildi: app.css 13 farklı punto kullanıyor, okuma katmanında ham px kalıyordu.
console.log('\n[2y] Punto ölçeği ve tema özgüllüğü (v2.161/v2.162)');
{
  const rl = read('assets/reading-layer.css');
  const tok = read('assets/tokens.css');
  // Tema seçicileri app.css :root'tan daha özgül olmalı.
  for (const th of ['light', 'dark', 'sepia']) {
    check(`${th}: tema seçicisi özgül (html[…])`, new RegExp(`html\\[data-theme='${th}'\\]`).test(tok));
  }
  // app.css'in kendi adları temaya bağlı.
  for (const legacy of ['--navy', '--blue', '--muted', '--pale']) {
    check(`${legacy} temaya bağlı`, new RegExp(`${legacy}: var\\(--`).test(tok));
  }
  // Ölçek: artan sıra ve 11 px taban.
  const fs = (name) => {
    const m = tok.match(new RegExp(`--fs-${name}:\\s*([0-9.]+)px`));
    return m ? Number(m[1]) : null;
  };
  const order = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];
  const vals = order.map(fs);
  check('punto ölçeği eksiksiz', vals.every((v) => v != null), vals.join('/'));
  check('punto ölçeği artan', vals.every((v, i) => i === 0 || v > vals[i - 1]), vals.join('/'));
  check('en küçük punto 12 px', vals[0] === 12, String(vals[0]));
  // Okuma katmanında ham punto kalmadı (tek kaynak).
  check('okuma katmanında ham font-size yok', !/font-size:\s*\d+px/.test(rl));
  // Büyütme kademeleri tabanın altına inmez.
  const large = tok.match(/\[data-fontscale='large'\]\s*\{([^}]*)\}/)[1];
  const xlarge = tok.match(/\[data-fontscale='xlarge'\]\s*\{([^}]*)\}/)[1];
  const minOf = (blk) => Math.min(...[...blk.matchAll(/--fs-[\w]+:\s*([0-9.]+)px/g)].map((m) => Number(m[1])));
  check('büyük yazı tabanı düşürmez', minOf(large) >= 12, String(minOf(large)));
  check('çok büyük yazı tabanı düşürmez', minOf(xlarge) >= 13, String(minOf(xlarge)));
}

// --- 2z. Tema tam uygulama (v2.162) ---------------------------------------
// ÖLÇÜM: app.css'te 151 sabit background ve onlarca sabit metin rengi vardı;
// koyu temada sorular paneli BEYAZ, "▶ Çal" 1.16:1, bölüm metni 1.67:1,
// rozetler açık çipte kalıyordu. KURAL: yüzey/metin rengi token'dan gelir.
console.log('\n[2z] Tema tam uygulama (v2.162)');
{
  const rl = read('assets/reading-layer.css');
  const js = read('assets/app.js');
  const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, ' ');
  // paper/print dışında saf beyaz zemin kalmadı.
  const uiRules = [...strip(appCss).matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter((m) => !/paper|print/i.test(m[1]));
  const white = uiRules.filter((m) => /background(?:-color)?\s*:\s*#fff(?:fff)?\b/i.test(m[2]));
  check('paper/print dışında #fff zemin yok', white.length === 0, white.slice(0, 3).map((m) => m[1].trim().slice(0, 30)).join(' | '));
  // Rozet/uç yüzeyleri token'a bağlı.
  for (const hex of ['#e8f5ef', '#fdf3f3', '#fff4e3', '#f1eefb', '#f7fafc', '#edf3f8']) {
    check(`${hex} token'a çevrildi`, !new RegExp('background[^;}]*' + hex, 'i').test(strip(appCss)));
  }
  // Dolu düğmeler tema accent'i kullanır.
  check('oynat düğmesi accent kullanır', /\.main-play\{[^}]*background:var\(--accent\)/.test(appCss));
  check('split numarası accent kullanır', /\.split-no\{background:var\(--accent\)/.test(appCss));
  // Tuval renkleri token'dan okunur ve tema değişince yeniden çizilir.
  check('tuval renkleri token\'dan', /function themeVar\(/.test(js) && /themeVar\('--surface-2'/.test(js));
  check('tema değişince tuval tazelenir', /__segWaveRedraw\?\.\(\)/.test(js));
}

// --- 2aa. Durum renkleri tek anlam (v2.163) -------------------------------
// BULGU (kullanıcı gözlemi): "seg-tool play-main siyah zemin/mavi yazı",
// "mini-button follow-btn on kahverengi zemin/beyaz yazı". Ölçüm: `.play-main`
// 1.1:1, `#view-audio .follow-btn.on` altın zemin + koyu yazı (3.03:1).
// KURAL: altın yalnız UYARI/GÖZLEM; açık (on) durumu accent-soft; birincil
// eylem accent. Durum rengi ham hex olamaz.
console.log('\n[2aa] Durum renkleri tek anlam (v2.163)');
{
  const ac = read('assets/app.css') + '\n' + read('assets/review-layer.css');
  const rl = read('assets/reading-layer.css');
  const rules = [...(ac + '\n' + rl).matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .map((m) => ({ sel: m[1].replace(/\s+/g, ' ').trim(), body: m[2] }))
    .filter((r) => /(^|[\s,])\.(on|is-active)\b/.test(r.sel) || /:(hover|focus)/.test(r.sel) === false && /\.on\b/.test(r.sel));
  const goldBg = rules.filter((r) => /background[^;]*var\(--gold\)/.test(r.body));
  check('açık durumda altın zemin yok', goldBg.length === 0, goldBg.slice(0, 2).map((r) => r.sel).join(' | '));
  const hexBg = rules.filter((r) => /background[^;]*#[0-9a-fA-F]{3,6}/.test(r.body));
  check('açık durumda ham hex zemin yok', hexBg.length === 0, hexBg.slice(0, 2).map((r) => r.sel).join(' | '));
  check('takip düğmesi açıkken accent-soft', /#view-audio \.follow-btn\.on\s*\{[^}]*background:\s*var\(--accent-soft\)/.test(ac));
  check('dinle düğmesi çalarken yeşil', /#view-audio \.play-main\.on\s*\{[^}]*background:\s*var\(--green\)/.test(ac));
  check('seg-tool açıkken accent-soft', /\.seg-tool\.on[^{]*\{[^}]*background: var\(--accent-soft\)/.test(rl));
  check('birincil mini-button dolu accent', /\.mini-button\.primary \{[^}]*background: var\(--accent\)/.test(rl));
}

// --- 2f. Vurgu katmanı metrik değiştirmiyor (v2.188) ---------------------
// KURAL: vurgu katmanı textarea ile AYNI puntoda, satır aralığında ve dolguda
// olmalı; yoksa kelime metnin üstünde kayar. Vurgu yalnız ARKA PLANLA yapılır
// (kalın/dolgu satır sonlarını kaydırır).
console.log('\n[2f] Vurgu katmanı metrik değiştirmiyor (v2.188)');
{
  const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
  const stripMedia = (css) => css.replace(/@media[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
  const base = stripMedia(stripComments(layer));
  const ta = [...base.matchAll(/#view-audio \.seg-detail \.sd-text \.sd-editor \.sd-ta-wrap textarea\s*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  const hl = [...base.matchAll(/#view-audio \.sd-hl\s*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  check('textarea dolgusu tanımlı', /padding:\s*8px 10px/.test(ta));
  check('vurgu katmanı aynı dolguyu taşır', /padding:\s*8px 10px/.test(hl), hl.trim().slice(0, 80));
  check('textarea aynı puntoyu taşır', /font-size:\s*var\(--fs-sm\)/.test(ta));
  check('vurgu katmanı aynı puntoyu taşır', /font-size:\s*var\(--fs-sm\)/.test(hl));
  check('vurgu katmanı aynı satır aralığını taşır', /line-height:\s*1\.7/.test(hl));
  const word = [...base.matchAll(/#view-audio \.sd-hl \.hl-word\s*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  check('aktif kelime kalınlaştırmıyor (metrik sabit)', !/font-weight/.test(word), word.trim().slice(0, 80));
  check('aktif kelime dolgu eklemiyor (metrik sabit)', !/(^|;)\s*padding/.test(word), word.trim().slice(0, 80));
  check('aktif kelime arka planla vurgulanıyor', /background/.test(word));
}

// --- 2g. Analiz kutusu: katmanlı, sabit yükseklik (v2.128) ----------------
// KURAL: dalga + spektrogram AYNI kutuda; kutu 160px SABİT; mod değişince
// yerleşim zıplamaz. Tam genişlik-altı düzen (v2.126) GERİ GELMEMELİ.
console.log('\n[2g] Analiz kutusu: katmanlı, sabit yükseklik');
{
  const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
  const stripMedia = (css) => css.replace(/@media[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
  const base = stripMedia(stripComments(layer));
  const wrap = [...base.matchAll(/#view-audio \.sd-canvas-wrap\s*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  check('analiz kutusu sabit 160px', /height:\s*160px/.test(wrap), wrap.trim().slice(0, 80));
  check('analiz kutusu konumlandırma kabı', /position:\s*relative/.test(wrap));
  check('mode-wave: dalga 160px', /\.mode-wave \.sd-wave-canvas\s*\{[^}]*height:\s*160px/.test(base));
  check('mode-spec: spek 160px', /\.mode-spec \.sd-spec-canvas\s*\{[^}]*height:\s*160px/.test(base));
  check('mode-both: dalga 48px', /\.mode-both \.sd-wave-canvas\s*\{[^}]*height:\s*48px/.test(base));
  check('mode-both: spek 112px', /\.mode-both \.sd-spec-canvas\s*\{[^}]*height:\s*112px/.test(base));
  check('mode-both: spek dalganın altında (top 48)', /\.mode-both \.sd-spec-canvas\s*\{[^}]*top:\s*48px/.test(base));
  check(
    'kaplama spek ile aynı yerde',
    /\.mode-both \.sd-spec-overlay\s*\{[^}]*top:\s*48px[^}]*height:\s*112px/.test(base)
  );
  check('kaplama tıklamayı engellemez', /\.sd-spec-overlay\s*\{[^}]*pointer-events:\s*none/.test(base));
  check('spek tuvali mutlak (aynı kutuda)', /\.sd-spec-canvas\s*\{[^}]*position:\s*absolute/.test(base));
  check('tam genişlik-altı düzen GERİ GELMEDİ', !/\.sd-body\.spec-mode/.test(base));
}

// --- 2h. Yerleşim: metin listeye bitişik, kontroller solda (v2.127) -------
// ÖLÇÜM (v2.126, 1440px): liste sağ 591, metin sol 952 → 361 px boşluk;
// oynat düğmesi x 1290 → listeden 699 px. Metin SOLA, kontroller SOLA.
console.log('\n[2h] Yerleşim: metin listeye bitişik, kontroller solda');
{
  const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
  const stripMedia = (css) => css.replace(/@media[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
  const base = stripMedia(stripComments(layer));
  const body = [...base.matchAll(/#view-audio \.sd-body\s*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  check('gövde metin sütunuyla başlar (1fr önce)', /grid-template-columns:\s*minmax\(0,\s*1fr\)\s+minmax\(280px,\s*42%\)/.test(body), body.trim().slice(0, 100));
  check('metin sütunu görsel olarak solda (order 1)', /#view-audio \.sd-right\s*\{[^}]*order:\s*1/.test(base));
  check('teknik sütun görsel olarak sağda (order 2)', /#view-audio \.sd-left\s*\{[^}]*order:\s*2/.test(base));
  const head = [...base.matchAll(/#view-audio \.sd-head\s*\{([^}]*)\}/g)].map((m) => m[1]).join(';');
  check('başlık kontrolleri sola yaslar', /justify-content:\s*flex-start/.test(head), head.trim().slice(0, 80));
}

// --- 2i. Ses görünümü: tek kaydırma, iç içe kaydırma yok (v2.129) ---------
// ÖLÇÜM (v2.128): html/body overflow:hidden + #audioDetail visible +
// .seg-list 612px > .seg-workspace 285px → liste kabı taşıyor, kbd-fold ve
// .sd-actions listenin üstüne biniyor, alt içerik erişilemiyordu.
console.log('\n[2i] Ses görünümü: tek kaydırma (v2.129)');
{
  const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
  const stripMedia = (css) => css.replace(/@media[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
  const base = stripMedia(stripComments(layer));
  check('ana alan kaydırılır', /\.main-area\s*\{[^}]*overflow-y:\s*auto\s*!important/.test(base));
  check('detay paneli iç kaydırma yapmaz', /#view-audio #audioDetail\s*\{[^}]*overflow:\s*visible\s*!important/.test(base));
  check(
    'liste iç kaydırma yapmaz',
    /#view-audio \.seg-list\s*\{[^}]*height:\s*auto\s*!important[^}]*max-height:\s*none\s*!important[^}]*overflow:\s*visible\s*!important/.test(base)
  );
}

// --- 2j. Bölüm rozeti: durum HER ZAMAN görünür (v2.130) ---------------------
// ÖLÇÜM (v2.129): `#view-audio .seg-badges{max-width:96px;overflow:hidden}`.
// Durum rozeti DOM'da EN SONDA olduğu için hiç görünmüyordu (sağ kenar 656 >
// kap 582). Satırda yalnız "Öncelik: Düşü…" görünüyordu; bilirkişi onay
// durumunu listede göremiyordu.
console.log('\n[2j] Bölüm rozeti: durum her zaman görünür (v2.130)');
{
  const rl = read('assets/reading-layer.css');
  const appJs = read('assets/app.js');
  const badgeRules = [...rl.matchAll(/#view-audio \.seg-badges[^{]*\{[^}]*\}/g)].map((m) => m[0]);
  // Kötü kural `app.css`te (max-width:96px + overflow:hidden). Okuma katmanı
  // onu AÇIKÇA ezmeli; "kural yok" yeterli değil (eski katman hâlâ yürürlükte).
  check(
    'rozet kabi sabit dar değil (max-width: none ile ezilir)',
    badgeRules.some((r) => /max-width:\s*none/.test(r))
  );
  check(
    'rozet kabi taşmayı gizlemiyor (overflow: visible ile ezilir)',
    badgeRules.some((r) => /overflow:\s*visible/.test(r))
  );
  check('rozetler sığmazsa sarar (flex-wrap: wrap)', badgeRules.some((r) => /flex-wrap:\s*wrap/.test(r)));

  const inner = (appJs.match(/<span class="seg-badges">([^`]*)<\/span>/) || [])[1] || '';
  // v2.186: rozetler SAĞA yaslanır; DURUM rozeti en sağdadır (kullanıcı:
  // "st-approved kısmını sağa yasasan daha düzgün olmaz mı?"). Kırpma yok,
  // sarma var; sağ kenardaki rozet her zaman görünür.
  check(
    'durum rozeti EN SAĞDA',
    inner.includes('${state}') && inner.lastIndexOf('${state}') > inner.indexOf('${spk}')
  );
  check(
    'rozetler sağa yaslı',
    badgeRules.some((r) => /justify-content:\s*flex-end/.test(r))
  );
  check(
    'dar ekranda rozetler metnin altına iner',
    /@media[^{]*max-width:\s*1200px[\s\S]{0,400}grid-column:\s*3/.test(rl)
  );
}

// --- 2k. Görünüm kutusu içerikle büyür (v2.131) ----------------------------
// ÖLÇÜM (v2.130, 60 bölüm, 1440×900):
//   #view-audio kutusu 635 px · içerik 2582 px · flex: 1 1 auto
//   → yapışkan çalışma çubuğu 635 px sonra bırakıyor (scroll 700'de top −42)
//   → durum çubuğu içeriğin ÜSTÜNE biniyor (2 satır) ve tıklamayı yutuyor
//     (elementFromPoint → .sb-item)
// KURAL: görünüm kutusu yükseklik dayatmaz; içeriği kadar uzar. Kaydırma
// .main-area'da kalır, çubuk tüm listeyi kapsar, durum çubuğu içeriğin ALTINDA.
console.log('\n[2k] Görünüm kutusu içerikle büyür (v2.131)');
{
  const rl = read('assets/reading-layer.css');
  check(
    'ses görünümü kutusu içerikle büyür (flex: 0 0 auto)',
    /#view-audio\.active\s*\{[^}]*flex:\s*0\s+0\s+auto/.test(rl)
  );
  check('ses görünümü iç kaydırma yapmaz', /#view-audio\.active\s*\{[^}]*overflow:\s*visible/.test(rl));
}

// --- 2l. Durum çubuğu kesmez (v2.133) --------------------------------------
// ÖLÇÜM (v2.132, 60 bölüm):
//   1440 px'te tüm öğeler sığıyor (273+38+53+280+102+246).
//   1100 px'te 6 öğenin 6'sı da kırpılıyor (ör. sbCase 241/273,
//   sbCheckWrap 248/280); 900 px'te 5 öğe + çalışma çubuğu başlığı.
// KURAL: durum çubuğu öğesi ellipsis ile KESİLMEZ; sığmayan öğe alt satıra
// iner (bar yüksekliği içerikle büyür). Çalışma çubuğu başlığı tek satır
// kalabilir ama tam ad `title` ipucunda bulunmalıdır.
console.log('\n[2l] Durum çubuğu kesmez (v2.133)');
{
  const appCss = read('assets/app.css');
  const appJs = read('assets/app.js');
  // v2.858 — Kural artık HER genişlikte geçerli (1440'ta da 6/6 öğe
  // kırpılıyordu); medya bloğunda değil temel kuralda aranır.
  check('durum çubuğu her genişlikte sarar (flex-wrap)', /\.statusbar\{[^}]*flex-wrap:\s*wrap/.test(appCss));
  check('durum çubuğu yüksekliği içerikle büyür', /\.statusbar\{[^}]*height:\s*auto/.test(appCss));
  check(
    'durum çubuğu öğeleri kesilmez (normal + visible + clip)',
    /\.sb-item\{[^}]*white-space:\s*normal[^}]*overflow:\s*visible[^}]*text-overflow:\s*clip/.test(appCss)
  );
}

// --- 2m. Rapor kâğıdı dar ekranda kırpılmıyor (v2.137) ---------------------
// ÖLÇÜM (v2.136): #view-report overflow-x:hidden. 760 px'te kâğıt 678 px,
// görünüm 642 px → 26 px sessiz kesme; 600 px'te 40 px. KURAL: dar ekranda
// iç boşluk azalır ve tablo hücreleri SARAR; kâğıdın sağ kenarı görünür kalır.
console.log('\n[2m] Rapor kâğıdı dar ekranda kırpılmıyor (v2.137)');
{
  const rl = read('assets/reading-layer.css');
  const blocks = [...rl.matchAll(/@media \(max-width: 900px\) \{[\s\S]{0,600}?\n\}/g)].map((m) => m[0]);
  const block = blocks.find((b) => /report-paper/.test(b)) || '';
  check('dar ekranda rapor iç boşluğu azalır', /#view-report \.report-paper\s*\{[^}]*padding:/.test(block));
  check(
    'tablo hücreleri sarar (overflow-wrap: anywhere)',
    /\.paper-table th,[\s\S]{0,100}\.paper-table td\s*\{[^}]*overflow-wrap:\s*anywhere/.test(block)
  );
}

// --- 3. Token disiplini --------------------------------------------------
// Okuma katmanı metin rengini ham hex ile yazmamalı.
console.log('\n[3] Token disiplini');
const layerColorHex = [...layer.matchAll(/^\s*color:\s*(#[0-9a-fA-F]{3,6})/gm)];
check(
  'okuma katmanında ham `color: #hex` yok',
  layerColorHex.length === 0,
  layerColorHex.length ? `${layerColorHex.length} yerde` : ''
);
// Ham hex yalnız tema tanımında (tokens.css) bulunmalı.
const layerBgHex = [...layer.matchAll(/^\s*background(?:-color)?:\s*(#[0-9a-fA-F]{3,6})/gm)];
check(
  'okuma katmanında ham `background: #hex` yok',
  layerBgHex.length === 0,
  layerBgHex.length ? `${layerBgHex.length} yerde` : ''
);

// --- 4. Yükleme sırası ---------------------------------------------------
console.log('\n[4] Stil yükleme sırası');
const iTokens = html.indexOf('tokens.css');
const iApp = html.indexOf('app.css');
const iLayer = html.indexOf('reading-layer.css');
const iReview = html.indexOf('review-layer.css');
check('tokens.css bağlı', iTokens > -1);
check('reading-layer.css bağlı', iLayer > -1);
check('tokens.css app.css ten önce', iTokens > -1 && iApp > -1 && iTokens < iApp);
check('okuma katmanı en sonda (yamaları ezer)', iLayer > iApp);
check('review-layer.css bağlı', iReview > -1);
check('inceleme katmanı okuma katmanından sonra', iReview > iLayer);

// --- 4b. Simge (favicon) -------------------------------------------------
// Denetim (v2.135): tarayıcı /favicon.ico istiyor, 404 dönüyordu. Simge
// tanımlanmamışsa sekmede kırık/boş simge görünür.
console.log('\n[4b] Simge (favicon)');
{
  const iconLink = html.match(/<link[^>]+rel="icon"[^>]*>/);
  check('index.html simge bağlantısı taşıyor', !!iconLink);
  const href = iconLink && (iconLink[0].match(/href="([^"]+)"/) || [])[1];
  check('simge dosyası var', !!href && fs.existsSync(path.join(ROOT, href)), href || 'href yok');
  check(
    'kök favicon.ico da var (tarayıcı varsayılan isteği)',
    fs.existsSync(path.join(ROOT, 'favicon.ico'))
  );
}

// --- 5. Tema bütünlüğü ---------------------------------------------------
console.log('\n[5] Tema bütünlüğü');
for (const name of ['light', 'dark', 'sepia']) {
  const t = themes[name];
  const missing = ['bg', 'surface', 'ink', 'ink-2', 'ink-3', 'line', 'accent'].filter((k) => !t[k]);
  check(`${name} teması tam`, missing.length === 0, missing.join(', '));
}
// FOUC önlemi: satır içi betik ilk boyamadan önce temayı yazmalı.
check('FOUC önleyici satır içi betik var', /dataset\.theme/.test(html) && html.indexOf('dataset.theme') < html.indexOf('app.css'));
// Tema tercihleri JS tarafında da tanımlı.
const js = read('assets/app.js');
for (const key of ['akis.theme', 'akis.density', 'akis.fontscale']) {
  check(`tercih anahtarı ${key} hem HTML hem JS'te`, html.includes(key) && js.includes(key));
}

// --- 6. Erişilebilirlik --------------------------------------------------
console.log('\n[6] Erişilebilirlik');
check('hareket azaltma tercihi destekleniyor', /prefers-reduced-motion/.test(tokens));
check('yüksek karşıtlık tercihi destekleniyor', /prefers-contrast/.test(tokens));
check('odak halkası tanımlı', /--focus-ring/.test(tokens) && /:focus-visible/.test(layer));
check('tema seçenekleri radiogroup', /role="radiogroup"/.test(js) && /aria-checked/.test(js));
// v2.135 — canlı bölgeler: bildirim ve sürüm notu ekran okuyucuya duyurulur.
check('bildirim (toast) canlı bölge', /id="toast"[^>]*role="status"[^>]*aria-live="polite"/.test(html));
check('sürüm notu canlı bölge', /id="versionNotice"[^>]*role="status"[^>]*aria-live="polite"/.test(html));
// Uyarılar yalnız renkle anlatılmamalı: metin + kenarlık da var.
check('uyarı kutuları kenarlık + metin taşıyor', /\.warn-box[\s\S]{0,200}border:/.test(layer));

// --- v2.82 — Yerleşim: kesilen öğe olmamalı --------------------------------
// Kullanıcı: "son değişikliklerde bazı görsel sorunlar olmuş."
// Üç gerçek hata vardı; hepsi CSS seçici/taşma sınıfındandı.
console.log('\n[Yerleşim] Taşma ve seçici sızıntısı');
{
  const rl = read('assets/reading-layer.css');

  // 1) .sd-field > span, .sd-spk-pick sarmalayıcısını ezmemeli.
  const fieldSpan = rl.match(/#view-audio \.sd-field > span[^{]*\{[^}]*\}/g) || [];
  const leaky = fieldSpan.filter((r) => !/:not\(\.sd-spk-pick\)/.test(r));
  check('sd-field span kuralı .sd-spk-pick\'i dışlar', leaky.length === 0, leaky.join(' | '));

  // 2) Araç çubuğu ve dalga çubuğu kesmemeli (nowrap + hidden yasak).
  const compact = rl.match(/#view-audio \.compact-bar \{[^}]*\}/g) || [];
  const nowrap = compact.filter((r) => /nowrap/.test(r) && /overflow:\s*hidden/.test(r));
  check('compact-bar öğe kesmiyor (nowrap+hidden yok)', nowrap.length === 0, nowrap.join(' | '));
  check('compact-bar alt satıra inebiliyor', compact.some((r) => /flex-wrap:\s*wrap/.test(r)));

  // Dalga çubuğu: v2.82'de tek satır + GİZLİ yatay kaydırma vardı; ölçüm
  // (v2.190): 1100 px'te araç satırı 470 px, kap 372 px → "Dalga/Spek/İkisi"
  // düğmeleri görünmüyordu. Görünmez kaydırma sessiz kesmedir. Artık SARAR.
  const waveBar = rl.match(/#view-audio \.sd-wave-bar \{[^}]*\}/g) || [];
  // v2.282: ipucu title'a, imleç/zoom/Sığdır tuval kaplamasına taşındı;
  // çubuk TEK satır. Kural: yatay GİZLİ kaydırma yok, taşan düğme SARAR.
  check('sd-wave-bar tek satır (grid değil)', waveBar.length > 0 && waveBar.every((r) => !/display:\s*grid/.test(r)), waveBar.join(' | '));
  check('sd-wave-bar gizli yatay kaydırma yok', !/#view-audio \.sd-wave-bar \{[^}]*overflow-x:\s*auto/.test(rl));
  check(
    'araç satırı sığmayan düğmeyi SARAR (kesmez)',
    /sd-wave-tools \{[^}]*flex-wrap:\s*wrap/.test(rl) &&
      /sd-wave-tools \{[^}]*overflow:\s*visible/.test(rl) &&
      /sd-wave-tools > \* \{[^}]*flex:\s*0 0 auto/.test(rl)
  );
  check('analiz görünümü düğmeleri birlikte kalır', /sd-view-modes \{[^}]*flex-wrap:\s*nowrap/.test(rl));

  // 3) Toplu onay düğmesi onay ailesinde (yeşil) görünmeli.
  check('toplu onay düğmesi yeşil ailede', /\[data-bulk-approve\][^{]*\{[^}]*var\(--green\)/.test(rl));
}

console.log('\n[2ab] Künye: zorunlu alanlar ilk ekranda (v2.164)');
{
  // Ölçüm (v2.163): formda 17 alan, ilk ekranda 8; zorunlu #expertName
  // 454 px, #subject 166 px aşağıdaydı. Zorunlu alanlar İSTEĞE BAĞLI
  // alanlardan önce gelmeli; aksi hâlde yeni dosya açan kullanıcı künyeyi
  // tamamlamak için formu kaydırmak zorunda kalır.
  const start = html.indexOf('id="caseForm"');
  const drawer = html.slice(start, html.indexOf('</template>', start));
  const pos = (id) => drawer.indexOf('id="' + id + '"');
  const required = ['reportType', 'court', 'fileNo', 'expertName', 'subject'];
  const optional = [
    'assignmentDate', 'assignmentDurationDays', 'dueDate',
    'plaintiff', 'plaintiffCounsel', 'defendant', 'defendantCounsel',
    'caseDate', 'inspectionDate', 'registryNo', 'expertField', 'reportDate',
    'addTeamBtn', 'archiveCaseBtn'
  ];
  check('dosya formunda beş zorunlu alan var', required.every((id) => pos(id) >= 0));
  const lastRequired = Math.max(...required.map(pos));
  const firstOptional = Math.min(...optional.map(pos).filter((p) => p >= 0));
  check(
    'zorunlu alanların tümü isteğe bağlı alanlardan ÖNCE',
    lastRequired < firstOptional,
    `son zorunlu ${lastRequired} < ilk isteğe bağlı ${firstOptional}`
  );
  const firstRequired = Math.min(...required.map(pos));
  check(
    'zorunlu blok "Zorunlu bilgiler" başlığı altında',
    /Zorunlu bilgiler/i.test(drawer.slice(0, firstRequired))
  );
}

console.log('\n[2ac] Dar ekranda bölüm işlemleri erişilebilir (v2.165)');
{
  // Ölçüm (v2.164, 900 px, 10 bölüm): bölüm listesi 554–1290 px arasında,
  // "✓ Onayla" düğmesi y=1313 → ekranın 413 px ALTINDA. Dar ekranda liste
  // uzadıkça onay/dinle erişilemez oluyordu. Çözüm: kartın içinde, aynı
  // işleyicileri kullanan yapışkan bir çubuk (yeni mantık YOK).
  const js = read('assets/app.js');
  const rl = read('assets/reading-layer.css');
  const cardStart = js.indexOf('function materialCardHtml');
  const cardEnd = js.indexOf('\nfunction ', cardStart + 10);
  const cardFn = js.slice(cardStart, cardEnd > 0 ? cardEnd : cardStart + 40000);
  check('kart içinde dar ekran çubuğu çiziliyor', /narrowBarHtml\(m\)/.test(cardFn) && /data-narrow-bar/.test(js));
  check('çubuk aynı işleyicileri kullanır (data-approve-seg / data-seg-nav / data-play-active)',
    /data-narrow-bar/.test(js) && /data-approve-seg="\$\{i\}"/.test(js) && /data-seg-nav="prev"/.test(js) && /data-play-active="1"/.test(js));
  check('çubuk yalnız bölüm varsa çizilir', /narrowBarHtml/.test(js) && /segs\.length\s*\?\s*''|!segs\.length\)\s*return ''/.test(js));

  const baseRule = rl.match(/(^|\n)\.narrow-bar\s*\{([^}]*)\}/);
  check('çubuk varsayılan olarak gizli (masaüstü değişmez)',
    !!baseRule && /display:\s*none/.test(baseRule[2]), baseRule ? baseRule[2].trim() : 'kural yok');

  // ≤900 px bloklarından birinde .narrow-bar görünür + yapışkan olmalı.
  let okNarrow = false;
  let re = /@media\s*\(max-width:\s*900px\)/g;
  let m;
  while ((m = re.exec(rl))) {
    const chunk = rl.slice(m.index, m.index + 6000);
    const rule = chunk.match(/\.narrow-bar\s*\{([^}]*)\}/);
    if (rule && /display:\s*flex/.test(rule[1]) && /position:\s*sticky/.test(rule[1])) { okNarrow = true; break; }
  }
  check('≤900 px çubuk görünür ve yapışkan', okNarrow);

  // Bildirim çubuğun üstünde kalmalı: toast bottom = status-h + çubuğun
  // GERÇEK yüksekliği + 12px. v2.199: sabit 66 px, çubuk 360 px'te iki satıra
  // sarınca yetmiyordu; yükseklik JS ile `--narrow-bar-h`'a yazılır.
  let toastClear = false;
  let re2 = /@media\s*\(max-width:\s*900px\)/g;
  let m2;
  while ((m2 = re2.exec(rl))) {
    const chunk = rl.slice(m2.index, m2.index + 6000);
    const rule = chunk.match(/\.toast\s*\{([^}]*)\}/);
    if (rule && /--narrow-bar-h/.test(rule[1]) && /bottom:\s*calc\(/.test(rule[1])) { toastClear = true; break; }
  }
  check('≤900 px bildirim yapışkan çubuğun üstünde', toastClear);
  check('çubuk yüksekliği CSS değişkenine yazılıyor', /--narrow-bar-h/.test(js) && /function syncNarrowBarHeight/.test(js));
}

console.log('\n[2ad] Künye her görünümden erişilir (v2.167)');
{
  // Ölçüm (v2.166): Ses görünümünden künyeyi açmak **4 tık + 2 görünüm
  // değişimi** (Ses→Özet→aç→kapat→Ses). Üst barda dosya seçici vardı ama
  // künye düğmesi yoktu; bilgi yalnız Genel görünümden erişilebiliyordu.
  // KURAL: dosya künyesi her görünümden TEK tıkla açılır ve görünüm değişmez.
  const js = read('assets/app.js');
  const csStart = html.indexOf('class="case-switcher"');
  const switcher = html.slice(csStart, html.indexOf('</div>', csStart));
  check('üst barda künye düğmesi var', /id="caseInfoBtn"/.test(switcher));
  check('künye düğmesi erişilebilir ad taşır', /id="caseInfoBtn"[^>]*aria-label="[^"]+"/.test(html));
  check('düğme Dosya sayfasını açar',
    /#caseInfoBtn[\s\S]{0,200}switchView\('case'\)/.test(js));
}

console.log('\n[2ae] Dar ekranda düzenleme alanı görünür alana gelir (v2.168)');
{
  // ÖLÇÜM (v2.167, 900×900, 100 bölüm): liste 7.224 px, metin alanı listenin
  // 7.349 px altında; satıra dokununca metin ekranda DEĞİL. Masaüstünde ise
  // metin listenin yanında (107 px) — kaydırma gerekmez ve zıplama olmamalı.
  // KURAL: ≤900 px'te bölüm değişince düzenleme alanı görünür alana gelir;
  // ≥901 px'te HİÇ kaydırma yapılmaz.
  const js = read('assets/app.js');
  check('revealSegDetail tanımlı', /function revealSegDetail\(/.test(js));
  const fn = js.slice(js.indexOf('function revealSegDetail('), js.indexOf('function revealSegDetail(') + 700);
  check('yalnız ≤900 px\'te çalışır', /innerWidth\s*>\s*900\)\s*return|innerWidth\s*<=\s*900/.test(fn));
  check('düzenleme alanını görünür alana getirir', /scrollIntoView\(/.test(fn));
  const focus = js.slice(js.indexOf('function focusSegmentRow('), js.indexOf('function focusSegmentRow(') + 900);
  check('satıra tıklayınca çağrılır', /revealSegDetail\(/.test(focus));
  const nav = js.slice(js.indexOf('function navSegment('), js.indexOf('function navSegment(') + 1400);
  check('önceki/sonraki ile çağrılır', /revealSegDetail\(/.test(nav));
  const appr = js.slice(js.indexOf('function approveActiveSegment('), js.indexOf('function approveActiveSegment(') + 3000);
  check('onaydan sonra çağrılır', /revealSegDetail\(/.test(appr));
}

console.log('\n[2af] Rapor kâğıdı: punto alt sınırı ve belge fontu (v2.169)');
{
  // Ölçüm (v2.168, gerçek Chromium): raporda 137 metin düğümü 11px, 1 tanesi
  // **8px** (SHA-256 hücresi, satır içi stil) — okunması en kritik dize.
  // Kâğıt da belge fontu yerine arayüz fontuyla (Segoe UI) çiziliyordu:
  // reading-layer `.report-paper { font-family: var(--font-ui) }`, app.css'in
  // Arial'ini eziyordu.
  const js = read('assets/app.js');
  const inlineSizes = [...js.matchAll(/font-size:\s*([0-9.]+)px/g)].map((m) => Number(m[1]));
  check('app.js içinde 11px altı satır içi punto yok', inlineSizes.every((v) => v >= 11), inlineSizes.join(',') || 'yok');
  const tok = read('assets/tokens.css');
  check('--paper-font token olarak tanımlı', /--paper-font\s*:/.test(tok));
  const fontVal = (tok.match(/--paper-font\s*:\s*([^;]+);/) || [])[1] || '';
  check('kâğıt fontu belge fontu (Arial/Times)', /Arial|Times|Georgia/i.test(fontVal), fontVal.trim());
  const rl2 = read('assets/reading-layer.css');
  const paperRule = rl2.match(/(^|\n)\.report-paper\s*\{([^}]*)\}/);
  check("kâğıt kendi font token'ını kullanır", !!paperRule && /font-family:\s*var\(--paper-font\)/.test(paperRule[2]));
  check('kâğıt arayüz fontu kullanmaz', !(paperRule && /var\(--font-ui\)/.test(paperRule[2])));
  // v2.393: sınıf artık `paperTable` hücre sınıfıyla verilir (satır içi stil yok).
  check('SHA hücresi sınıf taşır (satır içi stil yok)', /'paper-hash'/.test(js) && /cellClass/.test(js));
  check('paper-hash 11px tabanlı', /\.paper-hash\s*\{[^}]*font-size:\s*var\(--fs-2xs\)/.test(rl2));
}

console.log('\n[2ag] Ölü seg-* sınıfları geri gelmez (v2.170)');
{
  // Ölçüm (v2.169): bu sınıflar app.js'te ÜRETİLMİYOR, index.html'de yok,
  // malzemeli sayfada DOM sayısı 0; buna rağmen reading-layer'da 18 kural
  // vardı (v2.62'de sd-* yapısına geçilince etkisiz kalmışlardı). Silindi.
  // Geri gelirse test kalır.
  const rl3 = read('assets/reading-layer.css');
  const js3 = read('assets/app.js');
  const DEAD = ['seg-meta-row', 'seg-times', 'seg-text-wrap', 'seg-actions', 'seg-obs-row', 'seg-ops-row'];
  for (const cls of DEAD) {
    check(`reading-layer'da .${cls} kuralı yok`, !rl3.includes('.' + cls));
    check(`app.js .${cls} sınıfını üretmiyor`, !new RegExp('class="[^"]*' + cls).test(js3));
  }
}

console.log('\n[2ah] Rapor önizlemesi kırpılmıyor (v2.172)');
{
  // ÖLÇÜM (v2.171, 100 bölüm, 1440×900): #view-report 804 px; üstteki
  // bölüm tanıtımı (63) + araç çubuğu (38) + hazırlık kartı (303) + uyarı (56)
  // + çıktı notu (77) = 537 px alıyor, kâğıda 196 px kalıyordu. Kâğıdın
  // içeriği 6.452 px → rapor, 196 px'lik bir kutuda kaydırılıyordu.
  // KURAL: rapor görünümü TEK kaydırma; kâğıt kendi içinde kırpılmaz.
  const rl4 = read('assets/reading-layer.css');
  const viewRule = rl4.match(/#view-report[^{]*\{([^}]*)\}/g) || [];
  const scrolls = viewRule.some((r) => /overflow-y:\s*auto/.test(r));
  check('rapor görünümü kendi içinde kayar (overflow-y:auto)', scrolls);
  // app.css'teki `#view-report #reportPreview { flex:1 1 auto }` (2,0,0)
  // eziliyor; bu yüzden kural id seçicisiyle yazılır.
  const paperRules = [...rl4.matchAll(/#view-report #reportPreview\s*\{([^}]*)\}/g)].map((m) => m[1]);
  check('kâğıt küçülmez (flex: 0 0 auto)', paperRules.some((r) => /flex:\s*0 0 auto/.test(r)));
  check('kâğıt kendi içinde kırpılmaz (overflow: visible)', paperRules.some((r) => /overflow:\s*visible/.test(r)));
  const toolbarRule = (rl4.match(/#view-report \.report-toolbar\s*\{([^}]*)\}/) || [])[1] || '';
  check('araç çubuğu yapışkan (indirme erişilebilir)', /position:\s*sticky/.test(toolbarRule), toolbarRule.trim());
}

console.log('\n[2ai] Tek durum satırı her zaman görünür (v2.184)');
{
  // KULLANICI KURALI: "gizli bir şey olmasın, yeri dursun, ne işe yaradığı
  // ekranda yazsın." Üç ayrı şerit (ses yok · notlar · model ipucu) tek
  // satırda toplandı; satır KOŞULSUZ çizilir ve en az "Ses: …" çipi taşır.
  const js5 = read('assets/app.js');
  const rl5 = read('assets/reading-layer.css');
  const start5 = js5.indexOf('function segDetailHtml');
  const end5 = js5.indexOf('\nfunction ', start5 + 10);
  const body5 = js5.slice(start5, end5 > 0 ? end5 : start5 + 30000);
  check('durum satırı KOŞULSUZ çizilir', /\$\{statusRowHtml\(m, s, i\)\}/.test(body5));
  check('eski üç şerit kaldırıldı', !/sd-audio-state|sd-notes|asr-hint/.test(body5));
  check('satırda "Ses:" çipi var', /data-status-audio[\s\S]{0,140}Ses:/.test(js5));
  check('ses hazırsa çip gizlenir', /chip\.style\.display = ok \? 'none' : ''/.test(js5));
  check('durum satırı yüksekliği sabit', /#view-audio \.sd-status\s*\{[^}]*min-height:\s*[0-9]+px/.test(rl5));
  const sync5 = js5.slice(js5.indexOf('function syncSegDetailInPlace'), js5.indexOf('function syncSegDetailInPlace') + 9000);
  check('bölüm değişince de tazelenir', /refreshAudioState\(m\)/.test(sync5));
  check('ilk çizimde de tazelenir', /function renderSegments\([\s\S]{0,8000}refreshAudioState\(m\)/.test(js5));
}
console.log('\n[2aj] Sürükle-bırak birleştirme güvenli (v2.178)');
{
  // KURAL: sürükleme bir HIZLANDIRICIDIR (klavye M ve satır menüsü korunur),
  // yalnız TUTAMAKTAN başlar, yalnız KOMŞU satıra bırakılır ve filtre
  // "Tümü" değilse KAPALIDIR (filtreli listede komşu görünen satırlar
  // gerçekte komşu olmayabilir).
  const js6 = read('assets/app.js');
  const rl6 = read('assets/reading-layer.css');
  check('satırda sürükleme tutamağı var', /data-seg-drag="/.test(js6));
  check('tutamak draggable', /class="seg-drag" draggable="true"/.test(js6));
  check('dragstart yalnız tutamakta', /closest\('\[data-seg-drag\]'\)/.test(js6));
  check('filtre kilidi var', /segFilter\(m\) !== 'all'/.test(js6) && /yalnız "Tümü" filtresinde/.test(js6));
  check('yalnız komşu hedef', /Math\.abs\(i - segDrag\.index\) === 1/.test(js6));
  check('bırakma mevcut birleştirmeyi çağırır', /drop[\s\S]{0,600}mergeSegmentWithNext\(m, base\)/.test(js6));
  check('bırakma hedefi görsel', /\.seg-item\.drop-merge\s*\{/.test(rl6));
  // Klavye ve menü yolu KORUNUR (sürükleme tek yol olmamalı).
  check('klavye yolu korunur (M)', /LOOP_KEYS|'m'/.test(js6) && /mergeSegmentWithNext/.test(js6));
  check('menü yolu korunur', /data-merge-next/.test(js6));
}

console.log('\n[2al] Metin kutusu: tek kutu, saydam alan, vurgu arkada (v2.188)');
{
  // v2.188: ayrı vurgu şeridi kaldırıldı. Metin alanı kendi içinde KAYMAZ
  // (içeriği kadar büyür) ki arkadaki vurgu katmanı hizada kalsın.
  const rl7 = read('assets/reading-layer.css');
  check('metin alanı saydam (vurgu arkadan görünür)', /\.sd-ta-wrap textarea\s*\{[^}]*background:\s*transparent/.test(rl7));
  check('metin alanı kendi içinde kayar (vurgu eşlenir)', /\.sd-ta-wrap textarea\s*\{[^}]*overflow-y:\s*auto/.test(rl7));
  check('metin alanı ~3 satır tabanı (v2.317)', /\.sd-ta-wrap textarea\s*\{[^}]*min-height:\s*calc\(3 \* 1\.7em \+ 16px\)/.test(rl7));
  check('236 px tabanı kaldırıldı (panel kaymaz)', !/\.sd-body\s*\{[^}]*min-height:\s*236px/.test(rl7) && !/\.sd-right\s*\{[^}]*min-height:\s*236px/.test(rl7));
}

console.log('\n[2am] Konuşmacı/kontrol/gözlem her zaman görünür (v2.180 → v2.188)');
{
  // v2.188: gözlem işaretleri (rapora aktarılır) metin kutusunun ALT SOLUNDA;
  // hızlı ekle menüsü ALT SAĞINDA; model çıktısı ÜST SAĞINDA.
  const js8 = read('assets/app.js');
  const i0 = js8.indexOf('function segDetailHtml');
  const i1 = js8.indexOf('\nfunction ', i0 + 10);
  const body8 = js8.slice(i0, i1 > 0 ? i1 : i0 + 30000);
  const iMeta = body8.indexOf('class="sd-meta"');
  const iEditor = body8.indexOf('class="sd-editor"');
  const iBottom = body8.indexOf('class="sd-editor-bottom"');
  const iObs = body8.indexOf('class="sd-obs"');
  const iQuick = body8.indexOf('class="sd-quick"');
  const iAsr = body8.indexOf('class="sd-editor-top"');
  check('konuşmacı/kontrol var', iMeta > 0);
  check('bölüm içi teknik panel yok', body8.indexOf('sd-left sd-tech') < 0);
  check('metin kutusu tek kutu', iEditor > 0);
  check('gözlem kutunun ALT bölgesinde', iObs > iBottom, `obs=${iObs} bottom=${iBottom}`);
  check('gözlem hızlı ekle ile aynı alt şeritte', iObs > iBottom && iQuick > iBottom, `obs=${iObs} quick=${iQuick}`);
  check('model çıktısı kutunun ÜST bölgesinde', iAsr > 0 && iAsr < iEditor + 400, `asr=${iAsr} editor=${iEditor}`);
}

console.log("\n[2an] ASR farkı metnin altında, otomatik (v2.736)");
{
  // v2.736 — Ayrı "Model çıktısı" düğmesi/popover'ı kaldırıldı. Fark varsa
  // deşifre metninin ALTINDA tek, katlanabilir blok açılır.
  const js9 = read('assets/app.js');
  const rl9 = read('assets/reading-layer.css');
  const rl9r = read('assets/review-layer.css');
  const iTopFn = js9.indexOf('function editorTopHtml');
  const iTopEnd = js9.indexOf('\nfunction ', iTopFn + 10);
  const topFn9 = js9.slice(iTopFn, iTopEnd > 0 ? iTopEnd : iTopFn + 3000);
  check('üst şeritte model çıktısı düğmesi yok', iTopFn > 0 && !/asrPopoverHtml/.test(topFn9));
  check('ASR farkı metin altında çizilir', /\$\{asrDiffHtml\(m, s, i\)\}/.test(js9));
  check('ASR bloğu otomatik açık', /<details class="sd-asr-diff" open>/.test(js9));
  check('ASR bloğu ham çıktıyı gösterir', /class="sd-asr-text"/.test(js9));
  check('ASR farkı kelime işaretleri', /class="asr-add"/.test(js9));
  check('eski popover kaldırıldı', !/sd-asr-pop/.test(js9) && !/data-asr-toggle/.test(js9) && !/data-asr-close/.test(js9));
  check('eski katlanır blok kaldırıldı', !/class="asr-compare"/.test(js9) && !/\.asr-compare\s*\{/.test(rl9));
  check('model farkı durum çipinde (eylemsiz)', /st-chip info[^>]*>Model çıktısı farklı</.test(js9));
  check('durum çipinde açma eylemi yok', !/data-asr-open/.test(js9));
  check('model rozeti eylemsiz', /<span class="badge model"/.test(js9) && !/data-model-open/.test(js9));
  check('metin alanı dikey boyutlandırılabilir', /#view-audio \.seg-detail \.sd-text \.sd-editor \.sd-ta-wrap textarea\s*\{[^}]*resize:\s*vertical/.test(rl9r));
  // v2.337: öncelik rozeti LİSTEDEN kaldırıldı (v2.186), DURUM satırında
  // yaşıyor. Eskiden bu kontrol yalnız `function segPriorityBadge` varlığına
  // bakıyordu; ölü kodu "korunmuş" sayıyordu. Artık görünen yeri sınanır.
  check('öncelik çipi detay durum satırında', /st-chip info[^>]*title="İnceleme önceliği:[\s\S]{0,120}Öncelik: \$\{label\}/.test(js9));
}

console.log("\n[2ao] Başlıkta birleşik işlem satırı (v2.183)");
{
  // ÖLÇÜM (v2.182, 1440×900): başlıkta 3 düğme (Onayla/Yeniden dinle/
  // Anlaşılmadı) + hemen altında AYNI işleri yapan Kontrol seçicisi vardı;
  // üst bölge 76 px (1440) / 78 px (900). Artık 42 px / 42 px.
  const jsA = read('assets/app.js');
  const i0 = jsA.indexOf('function segDetailHtml');
  const i1 = jsA.indexOf('\nfunction ', i0 + 10);
  const bodyA = jsA.slice(i0, i1 > 0 ? i1 : i0 + 30000);
  check('Yeniden dinle/Anlaşılmadı düğmeleri kaldırıldı', !/data-review-set="\$\{i\}\|(yeniden|anlasilmadi)"/.test(bodyA));
  // v2.186: onay düğmesi başlıktan kalktı; eylem satır menüsünde (data-approve-seg).
  check('onay eylemi menüde tanımlı', /role="menuitem" data-approve-seg="\$\{index\}"/.test(jsA));
  const iHead = bodyA.indexOf('class="sd-head"');
  const iSpk = bodyA.indexOf('data-key="speaker"');
  const iRev = bodyA.indexOf('data-key="review"');
  check('konuşmacı başlıkta', iSpk > iHead, `head=${iHead} spk=${iSpk}`);
  check('kontrol başlıkta', iRev > iHead, `head=${iHead} rev=${iRev}`);
  // v2.188: Profil alanı KALDIRILDI; "Henüz çözümlenmedi" DURUM satırına taşındı.
  check('profil alanı kaldırıldı', !/sd-profile/.test(bodyA));
  const statusFnA = jsA.slice(jsA.indexOf('function statusRowHtml'), jsA.indexOf('\nfunction ', jsA.indexOf('function statusRowHtml') + 10));
  check('"Henüz çözümlenmedi" durum satırında', /Henüz çözümlenmedi/.test(statusFnA));
  check('boş meta çizilmez (yalnız belirsiz okumada)', /\$\{rev === 'ambiguous'[\s\S]{0,140}sd-meta/.test(bodyA));
}

console.log('\n[2ap] Bölüm listesi: metin önizlemesi (v2.193)');
{
  // v2.185 metni listeden kaldırmıştı; birleştirme/bölmede satırlar ayırt
  // edilemiyordu. v2.193: TEK satır önizleme geri geldi; tam metin ipucunda.
  const jsB = read('assets/app.js');
  const rlB = read('assets/reading-layer.css');
  const i0 = jsB.indexOf('function segItemHtml');
  const i1 = jsB.indexOf('\nfunction ', i0 + 10);
  const rowFn = jsB.slice(i0, i1 > 0 ? i1 : i0 + 4000);
  check('satırda metin ÖNİZLEMESİ var', /class="seg-text-preview/.test(rowFn));
  check('tam metin satır ipucunda', /title="\$\{esc\(\(s\.text/.test(rowFn));
  check('ızgara iki satır (bilgi + metin)', /#view-audio \.seg-item\s*\{[^}]*grid-template-areas:\s*"no time badges"\s*"text text text"/.test(rlB));
  check('önizleme tek satır, taşarsa …', /\.seg-text-preview\s*\{[^}]*text-overflow:\s*ellipsis/.test(rlB));
  check('rozetler SAĞA hizalanır (durum en sağda)', /#view-audio \.seg-item \.seg-badges\s*\{[^}]*justify-content:\s*flex-end/.test(rlB));
  // Rozet görünürlüğü korunur (v2.130 kuralı): kırpma yok.
  check('rozet kutusu kırpmaz (v2.130 korunuyor)', /#view-audio \.seg-badges\s*\{[^}]*overflow:\s*visible/.test(rlB));
}

// --- 8. CSS borcu: ölçüm ve nöbetçi ---------------------------------------
// NEDEN: app.css tarihsel yamalarla büyüdü (tek satır minify, çok sayıda
// !important, aynı seçicinin onlarca kez yeniden tanımlanması). Otomatik
// temizlik DENENDİ ve YAYINLANMADI: kendi ayrıştırıcımızla üretilen kanıt
// (son değer haritası) tutmadı; kanıtsız 500 bildirim silmek "bir düzeltme
// başka paneli bozar" sınıfını üretir. Bu bölüm borcu ÖLÇER ve ARTIRAN
// değişikliği durdurur. Ayrıntı: docs/CSS_BORCU.md.
console.log('\n[2aq] Dalga çubuğu: menüler görünür, metinle çakışmaz (v2.190)');
{
  // ÖLÇÜM (v2.190, 1440): metin alanı 349–751, dalga çubuğu 595'te başlıyordu
  // → METİN, dalga araçlarının ÜSTÜNE taşıyordu. Ayrıca 1100 px'te araç satırı
  // 470 px, kap 372 px; "Dalga/Spek/İkisi" görünmüyordu (gizli yatay kaydırma).
  // KURAL: gövde kalan yüksekliği alır; metin KENDİ İÇİNDE kayar (panel kaymaz,
  // dalga görünür kalır). Araç satırı sığmayınca SARAR.
  const rl = read('assets/reading-layer.css');
  const rv = read('assets/review-layer.css');
  const js = read('assets/app.js');
  check('gövde kalan yüksekliği alır (flex:1, min-height:0)', /#view-audio \.seg-detail \.sd-body \{[^}]*flex:\s*1 1 auto[^}]*min-height:\s*0/.test(rl));
  // v2.218: sağ sütun esner AMA içeriğinden aşağı inmez (min-height:auto).
  // `min-height:0` panel kısalınca metin alanını analiz kutusunun üstüne
  // bindiriyordu (ölçüldü). Ezme değil, .seg-detail kaydırır.
  check(
    'sağ sütun esner ama içeriğinden aşağı inmez (min-height:auto)',
    /#view-audio \.seg-detail \.sd-right \{[^}]*flex:\s*1 1 auto[^}]*min-height:\s*auto/.test(rl)
  );
  check('metin sütunu kalan yüksekliği alır', /#view-audio \.seg-detail \.sd-right \.sd-text \{[^}]*flex:\s*1 1 auto/.test(rl));
  check('metin alanı kendi içinde kayar (panel kaymaz)', /\.sd-ta-wrap textarea\s*\{[^}]*overflow-y:\s*auto/.test(rl));
  check('satır içi yükseklik dayatılmıyor', !/ta\.style\.height\s*=\s*['"]auto['"]/.test(js));
  // v2.725: dalga ipucu ve sınır düzenleme ana zaman ekseninde.
  check('ana dalga sınır ipucunu taşır', /class="wave-canvas"[^>]*title="[^"]*Aktif bölümün başlangıç\/bitiş çizgisine yakın sürükleyin/.test(js));
  check('sınır paneli sarar (gizli kaydırma yok)', /\.tl-boundary\s*\{[^}]*flex-wrap:\s*wrap/.test(rv));
}

console.log('\n[2ar] Konuşmacı silme ve kullanılmayanları temizleme (v2.192)');
{
  // KULLANICI: "Bölümde konuşmacı seçilmedi yapıyorum ama raporda ve ses
  // dosyasında yine görünüyor; silemiyor muyuz?" Kök: kayıt silinmiyordu ve
  // rapor tüm kayıtları listeliyordu. Artık Sil + Temizle var, rapor filtreler.
  const js = read('assets/app.js');
  check('kart başlığında Sil düğmesi var', /data-del-spk="\$\{esc\(m\.id\)\}\|\$\{esc\(s\.id\)\}"/.test(js));
  check('kullanılmayanları temizle düğmesi var', /data-clean-spk="\$\{esc\(m\.id\)\}"/.test(js));
  check('rapor atanmamış konuşmacıyı atlar', /if \(!segs\.length\) continue;/.test(js));
  check('silme bölüm atamalarını temizler', /function removeSpeaker[\s\S]{0,700}speakerId = ''/.test(js));
  check('atanmış bölüm sayısı isim VE kimlikle bulunur', /function speakerSegments[\s\S]{0,400}sg\.speakerId === id/.test(js));
}

console.log('\n[2as] Birleştirme/bölme sonrası kaydırma korunur (v2.193)');
{
  // KULLANICI: "Birleştirme yaptıktan sonra sayfa başa geliyor." Kök:
  // renderSegments listeyi yeniden kuruyor, scrollTop sıfırlanıyordu.
  const js = read('assets/app.js');
  check('kaydırma yakalanır', /function captureSegScroll\(m\)/.test(js));
  check('kaydırma geri yüklenir', /function restoreSegScroll\(m, st, focusIndex\)/.test(js));
  check('birleştirme kaydırmayı korur', /function mergeSegmentWithNext[\s\S]{0,5000}captureSegScroll\(m\)[\s\S]{0,400}restoreSegScroll\(m, scroll, index\)/.test(js));
  check('bölme kaydırmayı korur', /function splitSegmentAt[\s\S]{0,3500}captureSegScroll\(m\)[\s\S]{0,300}restoreSegScroll\(m, scroll, index \+ 1\)/.test(js));
  check('scrollIntoView kullanılmıyor (sayfayı kaydırıyordu)', !/item\.scrollIntoView/.test(js));
}

console.log('\n[2as2] Liste yeniden çiziminde kaydırma merkezî korunur (v2.773)');
{
  // KULLANICI: "Çoğalt yaparken sayfa yenilenmesin; uzun bölümlerde nerede
  // kaldığımı bulamıyorum." Kök: renderSegments/renderSegList listeyi yeniden
  // kuruyor, scrollTop sıfırlanıyordu. Koruma artık tek yerden yapılır.
  const js = read('assets/app.js');
  check('renderSegments kaydırmayı yakalar', /function renderSegments\(m, card\)[\s\S]{0,900}captureSegScroll\(m\)/.test(js));
  check('renderSegments kaydırmayı geri yükler', /function renderSegments\(m, card\)[\s\S]{0,12000}restoreSegScroll\(m, scroll/.test(js));
  check('renderSegList kaydırmayı korur', /function renderSegList\(m\)[\s\S]{0,300}captureSegScroll\(m\)[\s\S]{0,700}restoreSegScroll/.test(js));
  check('çoğaltma merkezî çizimi kullanır', /function duplicateSegment[\s\S]{0,1200}renderSegments\(m, card\)/.test(js));
}


console.log('\n[2as3] Sıradaki iş yardımcısı (v2.774)');
{
  // KULLANICI: "Uygulama her yerde otomatik yardım ve yönlendirme yapsın;
  // karar gerektiğinde yol göstersin." Yardımcı yeni ölçüm/tahmin üretmez;
  // var olan işaretleri sıralı iş listesine çevirir.
  const js = read('assets/app.js');
  const css = read('assets/review-layer.css');
  check('iş listesi tek kaynaktan üretilir', /function nextWorkItems\(m\)/.test(js));
  check('zaman çakışması iş olarak görünür', /function nextWorkItems\(m\)[\s\S]{0,1800}'time'/.test(js));
  check('konuşmacı eksikliği iş olarak görünür', /function nextWorkItems\(m\)[\s\S]{0,4000}'noSpeaker'/.test(js));
  check('eşzamanlı gözlem önerisi var', /'overlapObs'/.test(js));
  check('git ve toplu işaretle düğmeleri var', /data-nw-go=/.test(js) && /data-nw-apply=/.test(js));
  check('gözlem çipi metni değiştirmez', /data-obs="\$\{i\}\|overlap"/.test(js) && /data-obs="\$\{i\}\|inaudible"/.test(js));
  check('konuşmacı seç çipi var', /data-focus-spk=/.test(js));
  check('gözlem uygulaması metni değiştirmez', /function applyNextWork[\s\S]{0,6000}metin ve onay değişmedi/.test(js));
  check('araç çubuğu düğmesi diyalogu açar', /data-next-work-open="1"/.test(js) && /function openNextWorkDialog\(m\)/.test(js));
  check('diyalog kırpmaz, sarar', /#nextWorkDialog \.nw-item\s*\{[^}]*flex-wrap:\s*wrap/.test(css));
  check('diyalog işareti index.html içinde', /id="nextWorkDialog"/.test(read('index.html')) && /id="nextWorkBody"/.test(read('index.html')));
  check('durum çubuğu sıradaki işi gösterir', /id="sbNextWork"/.test(read('index.html')) && /#sbNextWork/.test(js));
  check('diyalog kendi tıklamasını işler', /#nextWorkDialog'\)\?\.addEventListener\('click'/.test(js));
}

console.log('\n[2as4] Dinleme ve bölme yardımcıları (v2.774)');
{
  const js = read('assets/app.js');
  check('sessizlikten böl saf fonksiyonu var', /function findSilenceCuts\(/.test(js));
  check('sessizlikten böl menüde', /data-split-silence=/.test(js));
  check('böl ve dinlet menüde', /data-split-play=/.test(js));
  check('sessizlikten böl onay ister', /async function splitAtSilence[\s\S]{0,3000}askConfirm\(/.test(js));
  check('böl ve dinlet yeni bölümü çalar', /function splitAndPlay[\s\S]{0,1200}playSegmentRange\(/.test(js));
  check('A–B bölüm preset', /data-loop-seg/.test(js));
  check('sıradaki iş sessizlik ölçümü', /'silenceHigh'/.test(js));
  check('sıradaki iş etiket önerisi', /'tagMissing'/.test(js));
  check('sıradaki iş ölçüm uyarısı', /'levelsIssue'/.test(js));
}

console.log('\n[2as4b] Sınır çalışma modu (v2.874)');
{
  const js = read('assets/app.js');
  check('sınır modu panel görünürlüğünden okunur', /function boundaryModeIndex\(m\)[\s\S]{0,400}panel\.hidden\) return -1/.test(js));
  check('oynatma sınır modunda seçimi değiştirmez', /function syncPlaybackPosition\(m, t\)[\s\S]{0,900}boundaryModeIndex\(m\) < 0 && m\.activeSeg !== idx/.test(js));
  check('otomatik geçiş sınır modunda seçimi değiştirmez', /function followTick\(\)[\s\S]{0,1600}boundaryModeIndex\(m\) < 0 && m\.activeSeg !== idx/.test(js));
  check('imleç takibi sınır modunda görünümü kaydırmaz', /function smoothFollowPlayhead[\s\S]{0,700}boundaryModeIndex\(m\) >= 0\) return/.test(js));
  check('yakınlaştırma odak sınıra çapalanır', /function zoomTimeline[\s\S]{0,900}boundaryFocusSec\(m\)/.test(js));
  check('sınır merkezli yakınlaştırma saf fonksiyon', /function zoomedTimelineView\(/.test(js));
  check('sınıra git düğmesi var', /data-bnd-show="1"/.test(js) && /function showBoundaryInView\(/.test(js));
  check('sınır çevresi döngüsü var', /data-loop-boundary/.test(js) && /function playBoundaryWindow\(/.test(js));
  check('sınır çevresi bölüm sınırını değiştirmez', /function playBoundaryWindow[\s\S]{0,1600}setLoopPoint\(m, 'a'[\s\S]{0,200}setLoopPoint\(m, 'b'/.test(js));
  check('panel sınır modunu yazar', /\(sabit\)/.test(js) && /Sınır modu:/.test(js));
  check('sınır modu yardımda anlatılır', /Sınır modu:/.test(read('assets/help-content.js')));
  check('panel düğmeleri sarar', /\.tl-boundary\s*\{[^}]*flex-wrap:\s*wrap/.test(read('assets/review-layer.css')));
}

console.log('\n[2as4c] Sınırı sessizliğe oturtma (v2.875)');
{
  const js = read('assets/app.js');
  check('sessizlik çapası saf fonksiyonu var', /function findSilenceAnchor\(/.test(js));
  check('sınır sessizliğe oturtma düğmesi var', /data-bnd-snap="1"/.test(js));
  check('sessizliğe oturtma onay ister', /async function snapBoundaryToSilence[\s\S]{0,2600}askConfirm\(/.test(js));
  check('onaydan önce sınır değişmez', /snapBoundaryToSilence[\s\S]{0,3400}if \(!ok\) return false;[\s\S]{0,300}snapshotForUndo/.test(js));
  check('ölçüm öneri olduğunu söyler', /Ses ölçümü yalnız öneridir/.test(js));
  check('uygulama delil günlüğüne yazılır', /Sınır sessizliğe oturtuldu/.test(js));
  check('sınır sessizliğe oturtma yardımda', /sessizliğe oturt/i.test(read('assets/help-content.js')));
}

console.log('\n[2as4d] Deneysel özet taslağı (v2.876)');
{
  const js = read('assets/app.js');
  const html = read('index.html');
  const css = read('assets/review-layer.css');
  check(
    'özet atölyesi ayrı sayfa (popup değil)',
    /<section class="view" id="view-atolye">/.test(html) &&
      /id="summaryWorkspace"/.test(html) &&
      /class="summary-workspace"/.test(html) &&
      !/<dialog id="summaryWorkspace"/.test(html)
  );
  check('özet atölyesi kayıt listesi ve kaynak paneli', /id="summaryRecordList"/.test(html) && /id="summarySource"/.test(html));
  check('özet atölyesi rayda ve eylem düğmesi var', /data-view="atolye"/.test(html) && /id="summaryStartBtn"/.test(html));
  check('rapor ekranı atölye kısayolu taşımaz', !/id="reportExperimentalBtn"/.test(html));
  check('özet bölüm notu üretir', /function summarySectionLines\(/.test(js) && /segmentNoLabel\(i \+ 1\)/.test(js));
  check('özet parçalama ve atıf doğrulaması var', /function summaryChunkLines\(/.test(js) && /function parseSummaryBullets\(/.test(js));
  check('özet taslağı oturumluk saklanır', /SUMMARY_STORE_PREFIX/.test(js) && /sessionStorage\.setItem\(key/.test(js));
  check('özet rapora/şemaya yazılmaz', !/c\.summaryDraft|report\.summaryDraft/.test(js) && !/summaryDraft/.test(read('assets/schema.js')));
  check('özet onay ister', /async function startRecordSummary[\s\S]{0,2200}askConfirm\(/.test(js));
  check('özet doğrulama ve düzenleme var', /data-sum-verify/.test(js) && /data-sum-edit=/.test(js));
  check('özet panoya kopyalama var', /data-sum-copy="record"/.test(js) && /function summaryRecordMarkdown/.test(js));
  check('özet panoya kopyalama gizliliğe uyar', /privacyCopyPref\(\)/.test(js) && /maskShareText\(/.test(js) && /privacyEntriesFor\(/.test(js));
  check('toplu özet var', /id="summaryBatchBtn"/.test(html) && /async function startBatchSummary/.test(js));
  check('kabul doğrulama kapısı', /summaryAllReady\(r\.bullets\)/.test(js) && /summaryAllReady\(d\.case\.bullets\)/.test(js));
  check('özet yerel yardımcıyı kullanır', /summary\.record\.map/.test(js) && /requestAssistantText\(/.test(js));
  check('özet kapsam paneli var', /id="summaryScopePanel"/.test(html) && /data-sum-scope/.test(html));
  check(
    'özet kapsamı sağ çekmecede',
    /id="summaryScopeDrawer"/.test(html) &&
      /id="summaryScopeBackdrop"/.test(html) &&
      /id="summaryScopeBtn"/.test(html) &&
      !/<details[^>]*id="summaryScopePanel"/.test(html)
  );
  check(
    'atölye kayıt/dosya mod seçici',
    /id="summaryMode"/.test(html) && /data-sum-mode="record"/.test(html) && /data-sum-mode="case"/.test(html)
  );
  const recordPanelHtml = html.slice(
    html.indexOf('<section class="sum-panel" id="summaryRecordPanel"'),
    html.indexOf('<section class="sum-panel" id="summaryCasePanel"')
  );
  const casePanelHtml = html.slice(
    html.indexOf('<section class="sum-panel" id="summaryCasePanel"'),
    html.indexOf('id="summarySource"')
  );
  check(
    'dosya özeti ayrı panelde',
    /id="summaryDraft"/.test(recordPanelHtml) &&
      !/id="summaryCaseDraft"/.test(recordPanelHtml) &&
      /id="summaryCaseDraft"/.test(casePanelHtml) &&
      /id="summaryCaseBtn"/.test(casePanelHtml)
  );
  check(
    'gönderilecek istem taslağın altında',
    recordPanelHtml.indexOf('id="summaryDraft"') > -1 &&
      recordPanelHtml.indexOf('id="summaryPayload"') > recordPanelHtml.indexOf('id="summaryDraft"')
  );
  check('özet kapsamı isteğe bağlı', /SUMMARY_SCOPE_DEFAULTS/.test(js) && /normalizeSummaryScope/.test(js) && /data-sum-scope-reset/.test(html));
  check('özet etiketleri ayrı', /data-sum-scope="speakerLabel"/.test(html) && /data-sum-scope="personLabel"/.test(html));
  check('özet ek kapsam alanları', /data-sum-scope="match"/.test(html) && /data-sum-scope="review"/.test(html) && /data-sum-scope="parentRow"/.test(html));
  check('özet tüm alanları aç', /data-sum-scope-all/.test(html) && /Tüm alanları aç/.test(html));
  check('özet gönderim önizlemesi', /id="summaryPayload"/.test(html) && /data-sum-copy-payload/.test(js) && /function summaryPayloadHtml/.test(js));
  check('özet tek istek seçeneği', /data-sum-scope="singleRequest"/.test(html) && /function summaryChunksFor/.test(js));
  check('özet tek istek sınırı ayarlanır', /id="summarySingleMaxChars"/.test(html) && /function summarySingleMaxChars/.test(js) && /function summarySetSingleMaxChars/.test(js));
  check('özet zaman aşımı ayarlanır', /id="summaryTimeoutSec"/.test(html) && /function summaryTimeoutSec/.test(js) && /function summarySetTimeoutSec/.test(js));
  check('özet canlı ölçüm ve bağlam', /id="summaryMetrics"/.test(html) && /id="summaryContextTokens"/.test(html) && /function summaryMetricsText/.test(js));
  check('özet kişi bağlamı taşır', /function summaryPersonKey/.test(js) && /personCode/.test(js) && /speakerCode/.test(js));
  check('özet uyarıları var', /function summaryBulletWarnings/.test(js) && /\.sum-warn/.test(css) && /data-sum-ack/.test(js));
  check('özet model adı göstermez', !/\$\{esc\(draft\.model/.test(js) && !/Yerel model: \$\{cfg\.model\}/.test(js));
  check('özet tazelik kapısı var', /summarySourceHash\(m, summaryScope\)/.test(js) && /summaryCaseSourceHash/.test(js));
  check('özet rapora girmez der', /Rapora girmez/.test(html) && /rapora girmez/.test(js));
  check('özet stili var', /\.summary-workspace/.test(css) && /\.sum-bullets/.test(css));
  // v2.890 — özet boyutu, dosya özeti istemi, bağlam uyarısı, anahtar saklama.
  check('özet boyutu seçilir', /id="summaryBulletMode"/.test(html) && /SUMMARY_BULLET_PRESETS/.test(js) && /function summaryBulletRange|summaryBulletRange/.test(js));
  check('özet boyutu isteme girer', /function summaryBulletContext/.test(js) && /buildSystem\(context\)/.test(read('assets/assistant-tasks.js')));
  check('özet bağlam tahmini var', /function summaryEstimateTokens/.test(js) && /function summaryContextFit/.test(js) && /function summaryContextNote/.test(js));
  check('özet kimlik uyarısı var', /function summaryScopeRiskNote/.test(js));
  check(
    'dosya özeti istemi görünür',
    /id="summaryCasePayload"/.test(html) &&
      /function summaryCasePayloadHtml/.test(js) &&
      /function summaryCasePromptText/.test(js) &&
      /data-sum-copy-case-payload/.test(js)
  );
  check('dosya özeti tek kaynaktan', /function summaryCaseSource/.test(js) && /summaryCaseSource\(c, d\)/.test(js));
  check(
    'API anahtarı isteğe bağlı saklanır',
    /id="laRememberKey"/.test(html) &&
      /LOCAL_ASSISTANT_KEY_STORE/.test(js) &&
      /LOCAL_ASSISTANT_REMEMBER_KEY/.test(js) &&
      /function persistAssistantKey/.test(js) &&
      /let localAssistantRememberKey = false/.test(js)
  );
  // v2.891 — bağlam penceresi algılama ve tek istek kararı.
  const la = read('assets/local-assistant.js');
  check('bağlamı algıla düğmesi var', /id="summaryDetectContextBtn"/.test(html) && /function detectSummaryContext/.test(js));
  check('bağlam penceresi sorgusu var', /function buildContextRequest/.test(la) && /function parseContextWindow/.test(la) && /function detectLocalAssistantContext/.test(la));
  check('bağlam algılama metin göndermez', /\/props/.test(la) && /\/api\/show/.test(la));
  check('tek istek varsayılan açık', /singleRequest:\s*true/.test(js));
  check('token tahmini 2 karakter/token', /SUMMARY_TOKEN_CHARS = 2;/.test(js));
  check('bağlam bilinince token sığmasına bakar', /function summarySingleEligible[\s\S]{0,700}fit\.fits/.test(js));
  // v2.892 — çalışma/eğitim bağlamı ayrımı ve %10 güvenli pay.
  check('güvenli bağlam payı var', /function summarySafeWindow/.test(js) && /summarySafeWindow\(win\)/.test(js));
  check('bağlam türü saklanır', /function summaryContextKind/.test(js) && /function summaryContextKindLabel/.test(js));
  check('bağlam türü çekmecede görünür', /id="summaryContextKind"/.test(html));
  check('özet başlarken bağlam tazelenir', /function summaryMaybeAutoDetectContext/.test(js) && /summaryMaybeAutoDetectContext\(cfg\)/.test(js));
  check('Ollama çalışma bağlamı okunur', /function buildRuntimeContextRequest/.test(la) && /function parseOllamaRuntimeContext/.test(la) && /\/api\/ps/.test(la));
  check('eğitim bağlamı ayrı etiketlenir', /kind:\s*'training'/.test(la) && /kind:\s*'runtime'/.test(la));
  // v2.893 — taslak sayfası ve dosya özeti ayrımı.
  check('taslak sayfası düzenli', /class="sum-sheet/.test(js) && /class="sum-actionbar/.test(js) && /class="sum-progressbar/.test(js));
  check('taslak ilerleme ve kabul ipucu', /data-sum-progress/.test(js) && /data-sum-accept-hint/.test(js));
  check('dosya özeti ayrı kaynak paneli', /function summaryCaseSourcePanelHtml/.test(js));
  check('mod seçici araç çubuğunda', html.indexOf('id="summaryMode"') > -1 && html.indexOf('id="summaryMode"') < html.indexOf('class="sum-ws-body"'));
  check('kabul edilmiş kayıt listesi', /summaryRecordsHeading/.test(html) && /data-sum-mode-switch/.test(js));
  check('kaynak başlığı moda göre', /summarySourceHeading/.test(html) && /summarySourceHeading/.test(js));
  // v2.894 — toplu doğrulama ve atıf etiketi uyarı temizliği.
  check('toplu doğrulama var', /function summaryApplyBulk/.test(js) && /function summaryBulkBarHtml/.test(js) && /data-sum-bulk/.test(js) && /data-sum-case-bulk/.test(js));
  check('atıf etiketi uyarı üretmez', /checkedText/.test(js) && /assistantGuardWarnings\(source, checkedText\)/.test(js));
  // v2.895 — okuma görünümü (çalışma notu; rapora girmez).
  check('okuma görünümü var', /id="summaryReadingDialog"/.test(html) && /function openSummaryReading/.test(js) && /function summaryReadingHtml/.test(js));
  check('okuma notu rapora girmez der', /ÇALIŞMA NOTU — RAPORA GİRMEZ/.test(js) && /reading-stamp/.test(css));
  check('okuma notu yazdırılır', /printing-summary/.test(js) && /body\.printing-summary/.test(css));
  check('okuma görünümü düğmesi', /id="summaryReadingBtn"/.test(html) && /data-sum-read/.test(js));
  // v2.897 — kabul et ve oku + rapor benzeri okuma yüzeyi.
  check('kabul et ve oku var', /data-sum-accept-read/.test(js) && /data-sum-case-accept-read/.test(js) && /id="summaryAcceptReadBtn"/.test(html) && /function acceptReadyAndRead/.test(js));
  check('okuma notu rapor gibi', /reading-sheet/.test(css) && /font: 13px\/1\.65 Arial/.test(css) && /text-align: justify/.test(css));
}

console.log('\n[2as5] Gözlem etiketi ve onaya hazır (v2.775)');
{
  const js = read('assets/app.js');
  const css = read('assets/review-layer.css');
  check('boş liste alanı doldurur', /\.seg-list\.is-empty/.test(css) && /syncSegListEmpty/.test(js));
  check('gözlem etiketi metne eklenir', /data-nw-apply=/.test(js) && /Metne ekle/.test(js));
  check('etiket uygulaması metni değiştirir', /Gözlem etiketleri metne eklendi/.test(js));
  check('etiket uygulaması onayı düşürür', /Gözlem etiketleri metne eklendi[\s\S]{0,500}Kontrol bekliyor/.test(js));
  check('onaya hazır işi var', /'ready'/.test(js) && /Onaya hazır bölüm/.test(js));
}

console.log('\n[2as6] Konuşmacı etiketi yeniden adlandırma (v2.778)');
{
  const js = read('assets/app.js');
  const css = read('assets/review-layer.css');
  check('bölüm listesi tam genişlik', /align-items:\s*stretch\s*!important/.test(css));
  check('konuşmacı süzgeci sessiz açılmaz', /Süzgeç: yalnız/.test(js));
  check('konuşmacı rengi satırda', /\.seg-item\.has-spk/.test(css));
  check('konuşmacı rozeti renkli', /\.badge\.spk\.spk-pick[\s\S]{0,500}color-mix/.test(css));
  check('yeniden adlandırma tek kaynak', /function renameSpeakerRecord\(/.test(js));
  check('bölüm referansı kimlik ve eski adla güncellenir', /renameSpeakerRecord[\s\S]{0,1200}sg\.speakerId === rec\.id/.test(js));
  check('konuşmacı süzgeci yeni ada taşınır', /uiSpkFilter === oldName/.test(js));
  check('boş etiket reddedilir', /Konuşmacı etiketi boş olamaz/.test(js));
  check('ensureSpeakers kimlikle çoğaltmaz', /byId\.has\(sg\.speakerId\)/.test(js));
  check('konuşmacı süzgeci çipi tazelenir', /function refreshSegChips[\s\S]{0,1600}spkFilterChipHtml\(m\)/.test(js));
}

console.log('\n[2as7] Konuşmacı paleti ve grafik satırı (v2.780)');
{
  const js = read('assets/app.js');
  const ui = (js.match(/const SPEAKER_UI_COLORS = \[([^\]]+)\]/) || [])[1] || '';
  const tl = (js.match(/const SPEAKER_TIMELINE_COLORS = \[([^\]]+)\]/) || [])[1] || '';
  check('arayüz paleti 12 renk', (ui.match(/#/g) || []).length >= 12);
  check('rapor grafiği paleti 12 renk', (tl.match(/#/g) || []).length >= 12);
  check('konuşmacı grafiği satırları sığar', /Math\.max\(4, Math\.floor\(\(h - 4\) \/ rows\)\)/.test(js));
  check('grafik yüksekliği büyütülmez', !/canvas\.style\.height = needH/.test(js));
}

console.log('\n[2as8] Spektrogram çizimi hızlandırıldı (v2.781)');
{
  const js = read('assets/app.js');
  check('spektrogram ImageData ile çizilir', /function ensureSpecFullImage[\s\S]{0,1600}createImageData/.test(js));
  check('spektrogram tam görüntüsü önbellekte', /__specFull/.test(js));
  check('piksel başına fillRect yok', !/fillRect\(x, y, 1, 1\)/.test(js));
  check('gizli dalga katmanı çizilmez', /if \(!canvas\.hidden\)/.test(js));
  check('spektrogram kaplaması kare başına', /function scheduleSpectrogramOverlay/.test(js));
}

console.log('\n[2as9] Spektrogram worker ve kalite modu (v2.782)');
{
  const js = read('assets/app.js');
  const worker = read('assets/spec-worker.js');
  check('spektrogram worker dosyası var', /self\.onmessage/.test(worker) && /fftMagnitude/.test(worker));
  check('app worker kullanır', /computeSpectrogramInWorker/.test(js) && /new Worker/.test(js));
  check('worker yedeği ana iş parçacığı', /computeSpectrogramFromSamples\(data, sr0, cols, fftSize\)/.test(js));
  check('üç kalite modu', /fast:/.test(js) && /balanced:/.test(js) && /precise:/.test(js));
  check('kalite seçici var', /data-spec-quality/.test(js));
  check('kalite önbellek anahtarı', /__specQuality/.test(js));
}

console.log('\n[2as10] WebGL ve konuşmacı renk şeridi (v2.783)');
{
  const js = read('assets/app.js');
  check('WebGL spektrogram yolu var', /function getSpecGL\(/.test(js) && /function drawSpecGL\(/.test(js));
  check('WebGL yedeği 2D çizim', /drawSpecGL[\s\S]{0,800}ctx\.drawImage\(full/.test(js));
  check('WebGL kullanımı bildirilir', /dataset\.specGL/.test(js));
  check('konuşmacı renk şeridi', /KONUŞMACI RENK ŞERİDİ/.test(js) && /SPEAKER_UI_COLORS\[idx/.test(js));
  check('şerit ses ayrıştırması değildir', /SES AYRIŞTIRMASI DEĞİLDİR/.test(js));
  check('spektrogramda konuşmacı önerisi düğmesi', /data-suggest-speakers-strip=/.test(js) && /autoAssignSpeakers\(mm\)/.test(js));
  check('F0 perde izi düğmesi', /data-pitch-track=/.test(js) && /function togglePitchTrack/.test(js));
  check('perde izi worker hesabı', /computePitchInWorker/.test(js) && /function pitchTrack/.test(read('assets/spec-worker.js')));
  check('perde izi çizilir', /PERDE \(F0\) İZİ/.test(js) && /ctx\.stroke\(path\)/.test(js));
  check('ses benzerliği öneri şeridi', /SES BENZERLİĞİ ÖNERİ ŞERİDİ/.test(js) && /data-voice-embed-strip/.test(js));
}

console.log('\n[2as11] Ses profili karşılaştırma (v2.787)');
{
  const js = read('assets/app.js');
  const html = read('index.html');
  check('karşılaştırma diyaloğu var', /id="voiceCompareDialog"/.test(html) && /id="voiceCompareBody"/.test(html));
  check('bölümde ses profili düğmesi', /data-voice-compare=/.test(js) && /function openVoiceCompare/.test(js));
  check('ortalama spektrum ve benzerlik', /function averageSpectrumDb/.test(js) && /function spectralSimilarity/.test(js));
  check('karşılaştırma canvas çizer', /function drawVoiceCompareSpectrum/.test(js) && /id="vcSpec"/.test(js));
  check('kimlik değil notu', /Kimlik tespiti değildir/.test(js));
}

console.log('\n[2at] Yeniden çözümleme tam sayfayı yeniden çizmez (v2.826)');
{
  // KULLANICI: "Yeniden çözümleme sırasında sayfa yenilenmiş gibi oluyor;
  // odağımı kaybediyorum. Yalnız ilgili yerleri güncelle."
  // Eski yol renderAudioList() çağırıyordu: oynatıcı, dalga ve metin alanı
  // baştan kuruluyordu.
  const js = read('assets/app.js');
  const segStart = js.indexOf('async function retranscribeSegment');
  const segEnd = js.indexOf('async function transcribe(', segStart);
  const body = segStart >= 0 && segEnd > segStart ? js.slice(segStart, segEnd) : '';
  check('yeniden çözümleme tam listeyi yeniden çizmez', !!body && !/renderAudioList\(/.test(body));
  check('yeniden çözümleme yalnız ilgili bölümü tazeler', /refreshSegAfterRetranscribe\(m, index\)/.test(body));
  check('hedefli tazeleme bölüm satırını günceller', /function refreshSegAfterRetranscribe[\s\S]{0,500}updateSegListItem\(m, index\)/.test(js));
  check('hedefli tazeleme filtre listesini korur', /function refreshSegAfterRetranscribe[\s\S]{0,500}renderSegList\(m\)/.test(js));
  check('yeniden çözümleme satırı vurgular', /refreshSegAfterRetranscribe[\s\S]{0,700}flashSegRow/.test(js));
  check(
    'bölüm silme tam listeyi yeniden çizmez',
    /dataset\.deleteSeg[\s\S]{0,700}refreshSegmentsAfterStructuralChange\(m\)/.test(js) &&
      !/dataset\.deleteSeg[\s\S]{0,700}renderAudioList\(/.test(js)
  );
  check(
    'önceki bölümler tam listeyi yeniden çizmez',
    /dataset\.restoreSegments[\s\S]{0,900}refreshSegmentsAfterStructuralChange/.test(js) &&
      !/dataset\.restoreSegments[\s\S]{0,900}renderAudioList\(/.test(js)
  );
  check(
    'arka plan metadata okuması tam listeyi yeniden çizmez',
    /async function backfillEmbedded[\s\S]{0,2000}refreshAudioStatusZone\(m\)/.test(js) &&
      !/async function backfillEmbedded[\s\S]{0,2000}renderAudioList\(/.test(js)
  );
}

console.log('\n[2au] Paragraf görünümü salt okunur (v2.195)');
{
  // KULLANICI: "Salt-okunur paragraf görünümü yapalım." Eski `paragraphize`
  // bölümleri değiştiriyordu; artık ¶ yalnız GÖRÜNÜM açar.
  const js = read('assets/app.js');
  const html = read('index.html');
  check('¶ düğmesi paragraf görünümünü açar', /data-paragraph="1" title="Paragraf görünümü \(salt okunur\)/.test(js));
  check('görünüm segmentlere dokunmaz', /function paragraphGroups\(segments\)/.test(js) && !/paragraphize\(/.test(js));
  check('görünüm diyaloğu var', /id="paragraphDialog"/.test(html) && /id="paragraphBody"/.test(html));
  check('salt okunur notu görünür', /Salt okunur: bölümleri değiştirmez/.test(js));
  check('önerilen bölüm uzunluğu yazılı', /1–3 cümle veya 15–30 sn/.test(js));
  check('telefon hızlı etiketi var', /\[telefon\]/.test(js));
}

console.log('\n[2av] Hızlı karar: Kontrol Dinle yanında + 1/2/3/4 (v2.196)');
{
  // KULLANICI: "Dinle → Kontrol → en sola dön" turu yavaş. Kontrol, Dinle'nin
  // yanına alındı ve 1/2/3/4 karar kısayolları eklendi.
  const js = read('assets/app.js');
  const helpHtml = read('assets/help-content.js');
  const i0 = js.indexOf('function segDetailHtml');
  const i1 = js.indexOf('\nfunction ', i0 + 10);
  const body = js.slice(i0, i1 > 0 ? i1 : i0 + 30000);
  const iPlay = body.indexOf('data-play-active');
  const iReview = body.indexOf('data-key="review"');
  const iSpk = body.indexOf('data-key="speaker"');
  check('Kontrol, Dinle\'nin yanında (önce konuşmacı)', iPlay > 0 && iReview > iPlay && iReview < iSpk, `play=${iPlay} review=${iReview} spk=${iSpk}`);
  check('1/2/3/4 karar kısayolları tanımlı', /'1': 'approved'/.test(js) && /'2': 'inaudible'/.test(js) && /'3': 'relisten'/.test(js) && /'4': 'ambiguous'/.test(js));
  check('karar tek kapıdan yazılır (applyReviewChoice)', /function applyReviewChoice[\s\S]{0,600}setSegReview\(s, code\)/.test(js));
  check('ikinci göz onaylayamaz (kısayolda da)', /function applyReviewChoice[\s\S]{0,300}isSecondEyesEditor/.test(js));
  check('klavye ipucu 1/2/3/4 taşır', /<kbd>1<\/kbd>\/<kbd>2<\/kbd>/.test(js));
  check('yardımda hızlı ritim bölümü var', /Hızlı çalışma ritmi/.test(helpHtml));
}

console.log('\n[8] CSS borcu (nöbetçi)');
{
  const appCss = read('assets/app.css');
  const layerCss = read('assets/reading-layer.css');

  function rulesOf(css) {
    const src = css.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));
    const rules = [];
    const media = [];
    const matchBrace = (open, end) => {
      let d = 1, j = open + 1;
      while (j < end) {
        if (src[j] === '{') d++;
        else if (src[j] === '}') { d--; if (!d) return j; }
        j++;
      }
      return end;
    };
    const walk = (start, end) => {
      let k = start, from = start;
      while (k < end) {
        if (src[k] === '{') {
          const prelude = src.slice(from, k).trim();
          const close = matchBrace(k, end);
          if (/^@(-webkit-)?keyframes\b/i.test(prelude)) { k = close + 1; from = k; continue; }
          if (prelude.startsWith('@')) {
            if (/^@media\b/i.test(prelude)) media.push(prelude);
            walk(k + 1, close);
            if (/^@media\b/i.test(prelude)) media.pop();
          } else {
            const decls = src.slice(k + 1, close).split(';').map((d) => d.trim()).filter(Boolean).map((d) => {
              const c = d.indexOf(':');
              return c < 0 ? null : { prop: d.slice(0, c).trim().toLowerCase(), important: /!important/i.test(d) };
            }).filter(Boolean);
            for (const sel of prelude.split(',')) rules.push({ selector: sel.trim().replace(/\s+/g, ' '), media: media.join(' && '), decls });
          }
          k = close + 1; from = k; continue;
        }
        k++;
      }
    };
    walk(0, src.length);
    return rules;
  }

  function deadCount(rules) {
    const last = new Map();
    let dead = 0;
    for (const r of rules) {
      for (const d of r.decls) {
        const key = r.selector + '|' + d.prop;
        const prev = last.get(key);
        if (prev && (r.media === '' || r.media === prev.media) && (!prev.important || d.important)) dead++;
        last.set(key, { media: r.media, important: d.important });
      }
    }
    return dead;
  }

  const appRules = rulesOf(appCss);
  const layerRules = rulesOf(layerCss);
  const layerUncond = new Map();
  for (const r of layerRules) {
    if (r.media) continue;
    for (const d of r.decls) layerUncond.set(r.selector + '|' + d.prop, d);
  }
  let cross = 0;
  for (const r of appRules) {
    for (const d of r.decls) {
      const later = layerUncond.get(r.selector + '|' + d.prop);
      if (later && (!d.important || later.important)) cross++;
    }
  }
  // Yorum içindeki "!important" kelimesi SAYILMAZ (v2.139'da yanlış pozitif üretti).
  const noComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
  // YAZDIRMA AYRI MEDYADIR (v2.362). `@media print` kuralları ekran CSS'ini
  // KAÇINILMAZ olarak ezer: satır içi `height`/`transform` ve ekran
  // `!important`'ını (ör. `.main-area{overflow-y:auto!important}`) yalnız
  // `!important` ile geçebilir. Bu yüzden borç sayaçları YALNIZ EKRAN medyasını
  // sayar; yazdırma için ayrı ve dar bir üst sınır vardır. Böylece "borç
  // artmaz" kuralı ekran için korunur, yazdırma da ölçülü kalır.
  const stripPrintMedia = (css) => {
    let out = '';
    let i = 0;
    for (;;) {
      const rest = css.slice(i);
      const m = rest.match(/@media\s+print\s*\{/);
      if (!m) {
        out += rest;
        break;
      }
      out += rest.slice(0, m.index);
      let j = i + m.index + m[0].length;
      let depth = 1;
      while (j < css.length && depth > 0) {
        if (css[j] === '{') depth++;
        else if (css[j] === '}') depth--;
        j++;
      }
      i = j;
    }
    return out;
  };
  const layerScreen = stripPrintMedia(layerCss);
  const impApp = (noComments(appCss).match(/!important/g) || []).length;
  const impLayer = (noComments(layerScreen).match(/!important/g) || []).length;
  const impPrint = (noComments(layerCss).match(/!important/g) || []).length - impLayer;
  const mainArea = (appCss.match(/\.main-area\s*\{/g) || []).length + (layerScreen.match(/\.main-area\s*\{/g) || []).length;
  console.log(`  ölçüm: app.css kural ${appRules.length} · reading-layer ${layerRules.length} · !important ${impApp}+${impLayer} (yazdırma ${impPrint}) · .main-area ${mainArea}`);
  console.log(`  ölü bildirim: reading-layer içi ${deadCount(layerRules)} · app.css→layer ${cross}`);

  // Nöbetçi eşikleri (v2.141 ölçümü: 26/70/98/507/15). Borç ARTARSA test
  // kalır; temizlik yapılırsa eşik DÜŞÜRÜLÜR. 97→98 ve 501→507: v2.139'un
  // v2.140 masaüstü kabuğu 7 zorunlu `!important` ekledi (v2.129'un
  // `!important` taşıyan taşma kurallarını ezmek için). !important sayacı
  // YORUMLARI saymaz (v2.139'da yanlış pozitif üretti).
  // v2.515 — kanıtlı temizlikten SONRAKİ ölçüm. Eşikler borç ARTARSA kalır;
  // borç azalırsa burada DÜŞÜRÜLÜR (nöbetçi gerçek durumu yansıtır).
  check('app.css !important sayısı artmadı (<=18)', impApp <= 18, String(impApp));
  check('reading-layer !important sayısı (ekran) artmadı (<=41)', impLayer <= 41, String(impLayer));
  check('yazdırma !important sınırlı (<=6)', impPrint <= 6, String(impPrint));
  check('reading-layer içi ölü bildirim artmadı (<=35)', deadCount(layerRules) <= 35, String(deadCount(layerRules)));
  check('app.css→reading-layer ölü bildirim artmadı (<=12)', cross <= 12, String(cross));
  check('.main-area tanımı artmadı (<=7)', mainArea <= 7, String(mainArea));

  // `tools/css-borcu.mjs` tanımı daha katıdır: bir bildirim ancak TÜM
  // seçiciler için ölüyse silinir. Temizlik sonrası bu sayı 0 olmalıdır;
  // yeni ölü bildirim eklenirse test burada kalır.
  const seq = LOAD_ORDER.map((f) => parseCss(read(f), f).rules);
  const appDead = deadDeclarations(seq.flat(), { onlyFile: 'assets/app.css' }).length;
  const layerDead = deadDeclarations(parseCss(read('assets/reading-layer.css'), 'assets/reading-layer.css').rules).length;
  check('css-borcu: app.css ölü bildirim yok', appDead === 0, String(appDead));
  check('css-borcu: reading-layer ölü bildirim yok', layerDead === 0, String(layerDead));
}

console.log('\n[2e0] Performans: gereksiz yeniden çizim (v2.515)');
{
  const js = read('assets/app.js');
  // 1) Dosya formu: her tuşta özet çizilmez; 200 ms sonra bir kez.
  const rcStart = js.indexOf('function readCaseForm()');
  const rcEnd = js.indexOf('\nlet overviewRefreshTimer', rcStart);
  const rcBody = js.slice(rcStart, rcEnd > rcStart ? rcEnd : rcStart + 2500);
  check('dosya formu özeti geciktirir', /function scheduleOverviewRefresh\(\)/.test(js) && /scheduleOverviewRefresh\(\);\s*\n\}/.test(js));
  check('dosya formu doğrudan renderOverview çağırmaz', rcStart > 0 && !/renderOverview\(\)/.test(rcBody));
  check('görünüm değişiminde bekleyen özet çizilir', /flushOverviewRefresh\(\);\s*\n\}/.test(js));
  check('özet tazelemesi raporu ikinci kez çizmez', !/function (scheduleOverviewRefresh|flushOverviewRefresh)\(\)[\s\S]{0,320}?renderReport\(\)/.test(js));
  // 2) Deşifre: satır tazelemesi de 250 ms'lik tek zamanlayıcıya katılır.
  check('satır tazelemesi geciktirilir', /function scheduleLightRefresh\(m, index = -1\)/.test(js) && /if \(idx >= 0\) updateSegListItem\(m, idx\)/.test(js));
  check('deşifre girişi satırı her tuşta çizmez', /scheduleLightRefresh\(m, Number\(el\.dataset\.seg\)\)/.test(js) && !/persist\(\);\s*\n\s*updateSegListItem\(m, Number\(el\.dataset\.seg\)\);/.test(js));
  check('deşifre yazarken yerleşim ölçülmez', /function syncTextEditor\(ta, measure = true\)/.test(js) && /syncTextEditor\(el, false\)/.test(js));
  // 3) Kaydırma: kare başına bir kez; açık menü yoksa hiç yazma yok.
  check('kaydırma olayı kare başına işlenir', /let scrollMenuFrame = 0;/.test(js) && /if \(scrollMenuFrame\) return;/.test(js) && /requestAnimationFrame\(\(\) => \{\s*scrollMenuFrame = 0;\s*closeFloatingMenus\(null\);/.test(js));
  check('açık menü yoksa kapatma iş yapmaz', /function closeFloatingMenus\(except\) \{[\s\S]{0,400}?if \(!except && !document\.querySelector\(/.test(js));
  // 4) Rapor görünümü TEK kez çizilir (`setReportDoc` zaten çağırır).
  check('rapor görünümü iki kez çizilmez', !/if \(name === 'report'\) \{\s*renderReport\(\);/.test(js) && /if \(name === 'report'\) \{[\s\S]{0,500}?setReportDoc\(reportDocMode\);/.test(js));
}

console.log('\n[2aw] Birleştirme adayı rozeti ve filtresi (v2.198)');
{
  const appJs = read('assets/app.js');
  const layerCss = read('assets/reading-layer.css');
  // Rozet yalnız işarettir; yıkıcı eylem tek tıkla olmaz. Renk token'lardan
  // gelmeli (ham hex yasak) ve durum tablosunun "açık/seçili" satırını kullanmalı.
  const candRule = layerCss.match(/#view-audio \.seg-item \.badge\.cand\s*\{([\s\S]*?)\}/);
  check('aday rozeti kuralı var (.badge.cand)', !!candRule);
  check('aday rozeti accent-soft zemin kullanıyor', !!candRule && /var\(--accent-soft\)/.test(candRule[1]));
  check('aday rozeti accent yazı kullanıyor', !!candRule && /color:\s*var\(--accent\)/.test(candRule[1]));
  check('aday rozeti ham hex taşımıyor', !!candRule && !/#[0-9a-f]{3,8}/i.test(candRule[1]));
  // Filtre anahtarı ve etiketi koddan gelmeli.
  check("SEG_FILTERS 'merge' anahtarını taşıyor", /\['merge', 'Birleştirme adayı'/.test(appJs));
  check('sayaç, filtre ve rozet aynı kaynağı kullanıyor',
    /mergeCandidateIndexes\(segs\)/.test(appJs) && /mergeCandidateAt\(m\.segments, i\)/.test(appJs));
  check('aday rozeti buton DEĞİL (yanlışlıkla birleştirmez)',
    /class="badge cand"/.test(appJs) && !/class="badge cand"[^>]*data-merge-next/.test(appJs));
}

console.log('\n[2ax] 5 tuşu: birleştirme adayı filtresi (v2.198 düzeltme)');
{
  const appJs = read('assets/app.js');
  const help = read('assets/help-content.js');
  // 5 KARAR değildir: yalnız görünüm filtresi. Veri değiştirmemeli.
  check("5 tuşu toggleMergeFilter çağırıyor", /e\.key === '5'[\s\S]{0,160}toggleMergeFilter/.test(appJs));
  check('toggleMergeFilter saf kararı kullanıyor', /nextMergeFilter\(segFilter\(m\), count\)/.test(appJs));
  check('aday yoksa filtre değişmiyor (saf fonksiyon)', /if \(!\(Number\(count\) > 0\)\) return current;/.test(appJs));
  check('yardım 5 tuşunu anıyor', /<b>5<\/b>/.test(help) && /5<\/b>[^<]{0,60}(birleştirme|aday)/i.test(help));
  check('yardım tanımsız 8 tuşu uydurmuyor', !/<b>8<\/b>/.test(help));
}

console.log('\n[2ay] Dar ekran karar çubuğu: Kontrol + sarma (v2.199)');
{
  const appJs = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const help = read('assets/help-content.js');
  // 900 px'te Dinle/Kontrol ekran dışındaydı (y=1631); çubuk artık Kontrol
  // seçicisini taşır ve sığmayan öğe SARAR (kırpma yasak).
  check('dar çubuk Kontrol seçicisi taşıyor', /class="narrow-review"[\s\S]{0,500}data-key="review"/.test(appJs));
  check('dar çubuk kısa etiketleri kullanıyor', /reviewSelectOptions\(rev, true\)/.test(appJs));
  check('seçenekler tek kaynaktan (reviewSelectOptions)', /function reviewSelectOptions\(rev, short\)/.test(appJs));
  check('çubuk sarar (kırpma yok)', /#view-audio \.narrow-bar \{[\s\S]{0,500}flex-wrap: wrap/.test(layer));
  check('karar tek kapıdan (applyReviewChoice)', /if \(el\.dataset\.key !== 'review'\) return;[\s\S]{0,1200}applyReviewChoice\(m, i, el\.value\)/.test(appJs));
  check('toast çubuğun gerçek yüksekliğini kullanıyor', /--narrow-bar-h/.test(layer) && /syncNarrowBarHeight/.test(appJs));
  check('yardım dar ekran çubuğunu anıyor', /<h3>Dar ekran \(≤900 px\)<\/h3>/.test(help));
}

console.log('\n[2az] Bölüm uzunluğu: 45 sn üstü uyarı (v2.200)');
{
  const appJs = read('assets/app.js');
  const help = read('assets/help-content.js');
  const mergeFn = appJs.slice(
    appJs.indexOf('function mergeSegmentWithNext'),
    appJs.indexOf('function paragraphGroups')
  );
  check('saf eşik fonksiyonu var', /function segmentLengthInfo\(seconds\)/.test(appJs) && /hardMaxSec:\s*45/.test(appJs));
  check('liste satırında ⏱ rozeti', /lenBadge/.test(appJs) && /Uzun bölüm:/.test(appJs));
  check('Durum satırında kalıcı çip', /Uzun bölüm \$\{esc\(len\.short\)\}/.test(appJs));
  check('birleştirme 45 sn uyarısını gösterir', /len\.level === 'long'/.test(mergeFn) && /showToast\(/.test(mergeFn));
  check('birleştirme 45 sn üstünde ENGELLEMEZ (koşullu çıkış yok)', !/if \(len\.level === 'long'\)/.test(mergeFn));
  check('rapor hazırlığında 45 sn maddesi', /'longSegments'/.test(appJs) && /45 sn üstü bölüm/.test(appJs));
  check('rapor uyarısında standart', /bölüm 45 sn üstünde/.test(appJs));
  check('yardım standardı anıyor', /45 sn|45 saniye/.test(help) && /1–3 cümle/.test(help));
}

console.log('\n[2ba] Rapor hazırlığı: zaman sayacı kayıt başına (v2.201)');
{
  const appJs = read('assets/app.js');
  const fn = appJs.slice(
    appJs.indexOf('function reportReadiness'),
    appJs.indexOf('function readinessRowsHtml')
  );
  // Kayıtların zaman çizgileri AYRIDIR; düzleştirilmiş sayım olmayan çakışma
  // üretiyordu. v2.685 — Sayaç TEK KAYNAKTAN (`timeConflictList`) gelir ve
  // "yer" sayar; aynı liste rapor uyarısını ve "git" gezinmesini besler.
  check('zaman sorunu tek kaynaktan toplanıyor', /timeConflictList\(c\)/.test(fn) && /timeConflictItems\.length/.test(fn));
  check('düzleştirilmiş zaman sayımı kaldırıldı', !/segmentTimeIssueIndexes\(segs\)\.size/.test(fn));
  check(
    'hazırlık maddesi time filtresine götürür',
    /'Zaman çakışması \(aynı konuşmacı\)'/.test(fn) && /'time'/.test(fn) && /reportOutputBlocked|timeConflictList/.test(appJs)
  );
}

console.log('\n[2b-c] Mükerrer dosya tespiti grup bazlı (v2.686)');
{
  const appJs = read('assets/app.js');
  const css = read('assets/reading-layer.css');
  check('grup başlığı üretilir', /Mükerrer Grup \$\{gi \+ 1\}/.test(appJs));
  check('rol sütunu ROL/DOSYA/SHA-256/DAYANAK', /duplicatesHeaders: \['ROL', 'DOSYA', 'SHA-256', 'DAYANAK'\]/.test(appJs));
  check('teknik açıklama kısa ve sade', /duplicatesTechnical: \[[\s\S]*?\]/.test(appJs));
  check('özet ek kopya + tekil içerik', /ek kopya dosya · \$\{contents\.size\} tekil içerik/.test(appJs));
  check('SHA hücresi kopyalanabilir', /\.dup-sha[\s\S]{0,200}user-select: all/.test(css));
  check('mükerrer tablosu sabit düzen', /\.report-paper \.dup-table \{[^}]*table-layout: fixed/.test(css));
  check('mükerrer hücresi satır kaydırır', /\.report-paper \.dup-table td \{[^}]*overflow-wrap: anywhere/.test(css));
  check('envanter özeti ayrı parça', /key: 'summary', label: 'Envanter özeti'/.test(read('assets/schema.js')));
}

console.log('\n[2bb] Raporda okuma metni (v2.202)');
{
  const appJs = read('assets/app.js');
  check('okuma metni tek kaynaktan (readingGroupsFor)', /function readingGroupsFor\(m\)/.test(appJs));
  check(
    'paragraf görünümü de aynı kaynağı kullanıyor',
    /function paragraphViewText\(m\)[\s\S]{0,220}readingGroupsFor\(m\)/.test(appJs)
  );
  check('okuma metni başlığı tek kaynak (schema)', /readingIntro:/.test(appJs) && /key: 'readingText'[\s\S]{0,120}title: 'OKUMA METNİ'/.test(read('assets/schema.js')));
  check(
    'HTML raporu okuma metnini ekliyor',
    // v2.234: okuma metni ayrı `reading` bloğunda (s5 içinde değil).
    // v2.694: üç çıktı tek `reportReadingModel(c)` modelini kullanır.
    /readingText:\s*\(\)\s*=>[\s\S]{0,700}(reportReadingModel\(c\)|readingGroupsFor\(m\))/.test(appJs)
  );
  const uses = (appJs.match(/reportReadingModel\(c\)/g) || []).length;
  check('üç çıktı da okuma metnini üretiyor', uses >= 3, String(uses));
  check('okuma metni salt okunur (paragraphize yok)', /function readingGroupsFor\(m\)[\s\S]{0,400}paragraphGroups/.test(appJs) && !/paragraphize\(/.test(appJs));
}

console.log('\n[2bc] Alan tanımlama: gözlem bayrakları tek kaynak (v2.203)');
{
  const appJs = read('assets/app.js');
  const schemaJs = read('assets/schema.js');
  const help = read('assets/help-content.js');
  const layer = read('assets/reading-layer.css');
  check('OBS_DEFS tek tanım noktası', /export const OBS_DEFS = \[/.test(schemaJs));
  check('türetilmiş sabitler defineOptions ile', /const OBS = defineOptions\(OBS_DEFS\)/.test(schemaJs));
  check('gözlem düğmeleri OBS_DEFS ten', /OBS_DEFS\.map\(/.test(appJs) && !/\['noise', 'gürültü'/.test(appJs));
  check('rapor etiketleri OBS_LABEL den', /obsLabels: OBS_LABEL/.test(appJs));
  check('yardım listesi dinamik', /id="obsHelpList"/.test(help) && /function renderObsHelp/.test(appJs));
  check('telefon ve sessizlik tanımlı', /key: 'phone'/.test(schemaJs) && /key: 'noSpeech'/.test(schemaJs));
  check('bilinmeyen anahtar normalize da korunur', /BİLİNMEYEN ANAHTAR KORUNUR/.test(schemaJs));
  check('mergeCases gözlemleri OR lar', /gözlem işaretleri birleşti/.test(schemaJs));
  // Dar ekranda düğme yığını metni ezmesin: tek "Gözlem" düğmesi + panel.
  check('gözlem menüsü var', /class="sd-obs-menu"/.test(appJs));
  check('gözlem satırı kaldırıldı', !/sd-obs-row/.test(appJs) && !/sd-obs-row/.test(layer));
  check('menü aynı düğmeleri kullanır (kopya mantık yok)', /activeObsCount/.test(appJs) && /Gözlem işaretle\$\{activeObsCount/.test(appJs));
}
console.log('\n[2bd] Alan tanımlama: sınıflandırma/rol seçenekleri (v2.204)');
{
  const appJs = read('assets/app.js');
  const schemaJs = read('assets/schema.js');
  check('defineOptions ek alanları taşır (byKey)', /byKey: Object\.fromEntries/.test(schemaJs));
  for (const name of ['CASE_STATUS', 'MATERIAL_STATUS', 'REVIEW', 'SPEAKER_ROLE', 'SPEAKER_GENDER', 'MEDIUM_TYPE', 'TEAM_ROLE']) {
    check(`${name}_DEFS tek kaynak`, new RegExp(`export const ${name}_DEFS = \\[`).test(schemaJs));
  }
  check('REVIEW_SHORT schema dan gelir', /export const REVIEW_SHORT = REVIEW_OPT\.short/.test(schemaJs));
  check('uygulamada kısa etiket kopyası yok', !/REVIEW_SHORT_LABEL/.test(appJs));
  check('rozet metni REVIEW_SHORT tan', /approved: \['done', REVIEW_SHORT\.approved\]/.test(appJs));
  check('filtre etiketleri REVIEW_LABEL den', /\['approved', REVIEW_LABEL\.approved\]/.test(appJs));
  check('rol yetkileri TEAM_ROLE_DEFS bayraklarından', /SECOND_EYES_ROLES = TEAM_ROLE_DEFS\.filter/.test(schemaJs) && /APPROVER_ROLES = TEAM_ROLE_DEFS\.filter/.test(schemaJs));
}
console.log('\n[2be] Dosyalar arası kişi kaydı (v2.205)');
{
  const appJs = read('assets/app.js');
  const schemaJs = read('assets/schema.js');
  check('emptyCase dosya geneli kişi taşır', /speakers: \[\], \/\/ emptyCaseSpeaker/.test(schemaJs));
  check('kişi kodu K1 üretilir', /assignCaseSpeakerCodes/.test(schemaJs) && /\^K\\d\+\$/.test(schemaJs));
  check('kayıt içi personId korunur', /personId: str\(s\.personId\)/.test(schemaJs));
  check('rapor kişiye göre gruplar', /linksByPerson/.test(appJs) && /emitted\.has\(pid\)/.test(appJs));
  check('kişi paneli dosya çekmecesinde', /data-add-case-person/.test(appJs) && /casePersonsPanel/.test(appJs) && /data-person-key/.test(appJs) && /data-spk-key="personId"/.test(appJs));
  check('kişi silme onay ister', /data-del-person/.test(appJs) && /Dosya geneli kişiyi sil/.test(appJs));
  check('birleştirme kişi/bağ çakışması', /kind: 'case-speaker'/.test(schemaJs) && /kind: 'speaker-person'/.test(schemaJs));
  check('rapor açıklaması tarafımca değerlendirme der', /bu eşleştirme tarafımca yapılan değerlendirmedir/.test(appJs));
}
console.log('\n[2bg] Delil paketi: yükleme, doğrulama, rapor (v2.208)');
{
  const appJs = read('assets/app.js');
  const html = read('index.html');
  const layer = read('assets/reading-layer.css');
  check('delil yükleme düğmesi ve girişi var', /id="importDelilBtn"/.test(html) && /id="importDelilInput"/.test(html));
  check('doğrulama penceresi var', /id="delilResultDialog"/.test(html) && /id="delilResultBody"/.test(html));
  check('kural: cihaz bilgisi beyandır', /edinme aracının beyanıdır/.test(html) || /edinme aracının beyanıdır/.test(appJs) || /edinme aracının beyanıdır/.test(read('assets/help-content.js')));
  check('paket içe aktarma ve şema doğrulama var', /async function importDelilPack/.test(appJs) && /function validateDelilPack/.test(appJs));
  check('hash doğrulaması verifyHashState kullanır', /function delilFileState\([\s\S]{0,120}verifyHashState/.test(appJs));
  check('içe aktarma delil günlüğüne yazar', /Delil paketinden alındı/.test(appJs) && /SHA-256 doğrulandı/.test(appJs));
  check('rapor üç çıktıda edinme satırı', (appJs.match(/acquisitionRows\(c\)/g) || []).length >= 3);
  check('delil tablosu sarar (kırpma yok)', /\.delil-table[\s\S]{0,500}overflow-wrap:\s*anywhere/.test(layer));
  check('delil stilinde ham hex yok', !/\.delil-[^{]*\{[^}]*#[0-9a-fA-F]{3,8}/.test(layer));
}

console.log('\n[2bg-2] Deliller kaynakları ve paket bağı (v2.468)');
{
  const appJs = read('assets/app.js');
  const html = read('index.html');
  check('Deliller sekmesi', /rail-label">Deliller/.test(html));
  check('Deliller sayfa başlığı', /id: 'evidence'[\s\S]{0,120}label: 'Deliller'/.test(read('assets/views.js')));
  check('UYAP kaynak düğmesi', /id="uyapImportBtn"/.test(html));
  check('diğer kaynak kartı', /DİĞER KAYNAK/.test(html));
  check('fizikî kalem paket düğmesi', /data-pf-item-delil=/.test(appJs));
  check('paket kaleme otomatik bağlanır', /linkPhysicalItemToDisk\(c, opts\.physicalItemId/.test(appJs));
  check('UYAP ortam türü', /key: 'uyap'/.test(read('assets/schema.js')));
  check('kaynak özeti kabı', /id="sourceSummary"/.test(html));
  check('kaynak paneli Deliller sayfasında', /id="view-evidence"[\s\S]*id="sourcesPanel"/.test(html));
  check('eski kaynak diyaloğu kaldırıldı', !/id="sourcesDialog"/.test(html) && !/id="closeSources"/.test(html));
  check('kayıt kaynağı etiketi', /Kaynak: \$\{esc\(materialSourceInfo/.test(appJs));
  check('iş akışı 2. adım UYAP', /Fizikî teslim \/ UYAP/.test(appJs));
}

console.log('\n[2bh] Delil teslim zinciri ve alet deneyimi (v2.212)');
{
  const appJs = read('assets/app.js');
  const html = read('index.html');
  check('alet metni tek kaynaktan', /function delilToolText\(/.test(appJs));
  check('araç adı ürün markası değil', /ToolName = 'Edinim'/.test(read('tools/edinme/edinme.ps1')));
  check('köken panelinde sicil alanı', /data-origin-key="deliveredByRegistry"/.test(appJs));
  check('köken panelinde teslim yeri alanı', /data-origin-key="deliveryPlace"/.test(appJs));
  check('teslim alma penceresinde sicil alanı', /id="intakeDeliveredByRegistry"/.test(html));
  check('teslim alma penceresinde yer alanı', /id="intakeDeliveryPlace"/.test(html));
  check('köken tablosu teslim yerini taşır', /'TESLİM YERİ'/.test(appJs));
  check('rapor cihaz hücresi sürücü harfi taşımaz', !/vols\.join/.test(appJs) && !/vols\.length \? vols/.test(appJs));
  check('alet indirme düğmesi var', /id="downloadToolBtn"/.test(html));
  check('yardım geçmişi v2.212 notunu saklar', /Son değişiklikler \(v2\.212\)/.test(read('docs/ARSIV/YARDIM_GECMISI.md')));
}

console.log('\n[2bi] Delil raporu sütunları ve Edinim aracı (v2.213)');
{
  const appJs = read('assets/app.js');
  const ps1 = read('tools/edinme/edinme.ps1');
  check(
    'envanter ayrı sütunlar',
    /inventoryHeaders: \[[\s\S]*?'DOSYA ADI',[\s\S]*?'OLUŞTURULMA TARİHİ',[\s\S]*?'DEĞİŞTİRİLME TARİHİ',[\s\S]*?'SHA-256'[\s\S]*?\]/.test(appJs)
  );
  check('envanter tek kaynak', /function inventoryRows\(/.test(appJs));
  check('köken tablosu kayıt cihazı/tarihi ayrı', /'KAYIT CİHAZI \(beyan\)', 'KAYIT TARİHİ \(beyan\)'\]/.test(appJs));
  check('edinme tablosu ortam/etiket ayrı', /'DELİL ORTAMI', 'ETİKET', 'SERİ NO'/.test(appJs));
  check('paket doğrulaması ayrı adlandırılır', /'PAKET DOĞRULAMASI'\]/.test(appJs));
  // v2.489 — Edinim paketi yüklenirken ilerleme görünür.
  check('edinim paketi ilerleme penceresi', /id="delilProgressDialog"/.test(html) && /id="delilProgPhase"/.test(html) && /id="delilProgBar"/.test(html) && /id="delilProgCount"/.test(html) && /id="delilProgFile"/.test(html));
  check('edinim paketi ilerlemesi koda bağlı', /function delilProgressSet/.test(appJs) && /delilProgressSet\('Dosyalar doğrulanıyor…'/.test(appJs) && /delilProgressSet\('Kayıtlar oluşturuluyor…'/.test(appJs));
  check('edinim paketi ilerleme stili', /\.delil-prog-spin/.test(layer) && /\.delil-prog-file/.test(layer));
  check('kalıcı edinme paneli var', /function acquisitionPanelHtml/.test(appJs) && /id="acq-panel-/.test(appJs));
  check('dosya zamanları tablosu var', /function originFileTimeRows/.test(appJs) && /fileTimeHeaders/.test(appJs));
  check('maddi unsurlar özet kullanır', /materialSummaryLines\(c\)/.test(appJs) && !/materialTreeLines\(c\)/.test(appJs));
  check('dizin ağacı envanter bölümünde', (appJs.match(/caseInventoryTreeLines\(c\)/g) || []).length >= 3);
  check('ses dosyası ağaçta takma adla', /inventoryDisplayName/.test(appJs) && /reportRecordNameByText/.test(appJs));
  check('tümünü aç ekleri kaldırır', /function setAllReportSections/.test(appJs) && /removeSectionsFromLetterAnnexes\(c\.letterAnnexes, REPORT_SECTION_KEYS\)/.test(appJs));
  check('tek ZIP tüm ekleri kapsar', /function buildDocumentsZip/.test(appJs) && /letterAnnexes/.test(appJs));
  check('fizikî durum sütunu', /FİZİKÎ DURUM/.test(appJs) && /condition: 'FİZİKÎ DURUM'/.test(read('assets/schema.js')));
  check('rapor künyesi mahkeme/dosya/taraflar', /function reportIdentityRows/.test(appJs) && /parties/.test(appJs));
  check('delil zinciri kronolojisi', /function caseChronologyRows/.test(appJs) && /chronologyHeading/.test(appJs));
  check('onay/kontrol özeti', /function reviewSummaryText/.test(appJs) && /İnceleme durumu/.test(appJs));
  check('edinme tablosunda write-blocker', /write-blocker: hayır/.test(appJs));
  check('açma/kapatma bölümü var', /packagingRecord/.test(read('assets/schema.js')) && /function packagingRootRows/.test(appJs));
  check('materyal disk bağı var', /diskId/.test(appJs) && /function linkedRecordNames/.test(appJs));
  check('materyal kapatma alanları var', /data-pf-item-key="closedAt"/.test(appJs) && /data-pf-item-key="newSeal"/.test(appJs) && /field\('Yeni mühür/.test(appJs));
  check(
    'sıradaki adım kartı + sekiz adımlı süreç',
    /id="flowNextTitle"/.test(html) && /id="flowNextBtn"/.test(html) && /function flowSteps/.test(appJs) && /PROCESS_STAGE_META/.test(appJs)
  );
  check('akış adımları veriden hesaplanır', /function renderFlowSteps/.test(appJs) && /data-flow-target/.test(appJs));
  check('hazırlık uyarıları: teknik/0 bayt/UYAP', /techEnv/.test(appJs) && /emptyFiles/.test(appJs) && /uyapReceipt/.test(appJs));
  check('akış ilerleme çubuğu', /id="flowProgress"/.test(html) && /id="flowProgressBar"/.test(html));
  check('akış ilerlemesi ve durum sınıfları', /\.flow-progress/.test(layer) && /\.flow-next\.is-blocked/.test(layer) && /\.pm-stage\.is-current/.test(layer));
  check(
    'akış renkleri token kullanır',
    /\.flow-progress\s*\{[^}]*var\(--/.test(layer) && !/\.flow-progress[^{]*\{[^}]*#[0-9a-fA-F]{3,8}/.test(layer)
  );
  check('akış erişilebilir ilerleme', /aria-valuenow/.test(html) && /aria-current/.test(appJs));
  // v2.486 — Bilirkişi süreç haritası: ayrı görünüm, 8 aşama, karar kapıları.
  check('süreç haritası ray girişi', /data-view="process"/.test(html) && /rail-label">Süreç</.test(html));
  check('süreç görünümü var', /id="view-process"/.test(html));
  check('süreç haritası gövdesi, başlığı ve ilerlemesi', /id="processBody"/.test(html) && /id="processHero"/.test(html) && /id="processProgress"/.test(html));
  check('süreç haritası aşamaları veriden üretilir', /PROCESS_STAGE_META/.test(appJs) && /function processMapStages/.test(appJs) && /function renderProcess/.test(appJs));
  check('süreç aşamaları yapılacak/çıktı/kapı taşır', /does:/.test(appJs) && /output:/.test(appJs) && /gate:/.test(appJs));
  check('süreç haritası rapora girmez der', /rapora girmez/.test(html));
  check('süreç haritası Özet panelinden açılır', /data-goto="process"/.test(html));
  check('süreç zaman çizgisi ve durum sınıfları', /\.pm-stage\.is-current/.test(layer) && /\.pm-stage\.is-done/.test(layer) && /\.pm-stage\.is-blocked/.test(layer));
  const pmCss = (layer.match(/\/\* v2\.486[\s\S]*/) || [''])[0];
  check('süreç CSS bloğu var', pmCss.length > 200);
  check('süreç renkleri token kullanır', /var\(--accent\)/.test(pmCss) && !/#[0-9a-fA-F]{3,8}/.test(pmCss));
  check('süreç kartları kırpmaz (overflow hidden yok)', !/\.pm-(stage|body|sum)[^{]*\{[^}]*overflow:\s*hidden/.test(pmCss));
  check('süreç görünümü kendi içinde kayar', /#view-process\s*\{[^}]*overflow-y:\s*auto/.test(layer));
  check('süreç öğeleri sıkışmaz', /#view-process\.active\s*>\s*\*\s*\{[^}]*flex:\s*0 0 auto/.test(layer));
  check('arşivli dosya aktif seçilmez', /function pickActiveCase/.test(appJs) && /function syncActiveCase/.test(appJs));
  // v2.490 — Kapsam ve sınırlılık.
  check('kapsam kartı ve sınırlar tablosu', /function scopePanelHtml/.test(appJs) && /scope-panel/.test(appJs) && /56\.11/.test(appJs) && /18\.06/.test(appJs));
  check('kapsam rapora girer', /scopeParagraphs\(c\)/.test(appJs) && /unexaminedTableModel\(c\)/.test(appJs) && /sha256IntegrityNote/.test(appJs));
  check('kapsam görüntü analizi iddiası yok', !/görüntü incelendi|video incelendi/i.test(appJs));
  check('kapsam tablosu kendi içinde sarar', /\.scope-table/.test(layer) && /\.scope-quote/.test(layer));
  // v2.491 — Kapsam yazıları (UDF/DOCX).
  check('kapsam yazıları merkezde', /data-hub-scope="\$\{kind\}"/.test(appJs) && /data-hub-scope-preview="\$\{kind\}"/.test(appJs));
  check('kapsam yazıları UDF/DOCX üretir', /docxDocument\(\{ case: temp, letter: true/.test(appJs) && /udfDocument\(\{ case: temp, letter: true/.test(appJs));
  check('kapsam yazısında ek başlığı yok', /m\.annexes\.length === 0/.test(appJs));
  // v2.492 — Risk/mevzuat notları.
  check('kapsam risk kutusu', /scopeRiskSummary/.test(appJs) && /\.scope-risk/.test(layer) && /48\/62/.test(appJs) && /SEGBİS/.test(appJs));
  check('kapsam risk notları yardımda', /Risk ve mevzuat/.test(appJs) && /bir hafta/.test(appJs));
  // v2.493 — Kapsam yazısı önizleme ve kayıt.
  check('kapsam yazısı önizleme penceresi', /id="scopeLetterPreviewDialog"/.test(html) && /id="scopeLetterPreviewBody"/.test(html) && /function openScopeLetterPreview/.test(appJs));
  check('kapsam yazısı önizle düğmesi', /data-hub-scope-preview=/.test(appJs) && /\.scope-letter-preview/.test(layer));
  check('kapsam yazısı kaydı', /addScopeLetterRecord/.test(appJs) && /scopeLetterRecordText/.test(appJs) && /\.scope-letter-rec/.test(layer));
  // v2.494 — Ön envanter / tespit tutanağı.
  check('ön envanter düğmesi ve modeli', /data-hub-pre-format/.test(appJs) && /function preInventoryModel/.test(appJs) && /function generatePreInventory/.test(appJs));
  check('ön envanter UDF/DOCX üretir', /preInventoryDocxXml/.test(appJs) && /preInventory: true/.test(appJs));
  check('ön envanter rapor değildir', /bilirkişi raporu değildir/i.test(appJs));
  check('kayıt cihazı/tarihi ayrı alan', /data-origin-key="recordingDevice"/.test(appJs) && /data-origin-key="recordingAt"/.test(appJs));
  check('edinme yöntemi cihaz alanına yazılmaz', !/deviceInfo: \[delilCopyTypeLabel/.test(appJs));
  check('alet adı Edinim', /ToolName = 'Edinim'/.test(ps1));
  check('alet sürümü 1.6', /ToolVersion = '1\.6'/.test(ps1));
  check('USB VID/PID okunur', /function Get-UsbVidPid/.test(ps1) && /DEVPKEY_Device_Parent/.test(ps1));
  check(
    'USB kimliği edinmeyi durdurmaz',
    /USB kimliği İSTEĞE BAĞLIDIR/.test(ps1) && !/Get-Command Get-PnpDevice/.test(ps1)
  );
  check(
    'eski araç sürümü tek kaynak (app ↔ ps1)',
    (() => {
      const v = (appJs.match(/const ACQ_TOOL_LEGACY_VERSION = '([^']+)'/) || [])[1] || '';
      return !!v && new RegExp("ToolVersion = '" + v.replace(/\./g, '\\.') + "'").test(ps1);
    })()
  );
  check('eski araç zip adı sürümlü', /akis-edinme-araci-\$\{ACQ_TOOL_LEGACY_VERSION\}\.zip/.test(appJs));
  check(
    'yeni native araç sürümü ve release bağlantısı',
    /const ACQ_TOOL_VERSION = '0\.2\.2'/.test(appJs) &&
      /releases\/latest\/download\/akis-edinim-win\.zip/.test(appJs)
  );
  check('eski araç yedek düğmesi var', /id="downloadLegacyToolBtn"/.test(html));
  check(
    'araç kendini yönetici olarak başlatır (yol boşlukları korunur)',
    /Start-Process powershell -Verb RunAs/.test(ps1) && /\[char\]34/.test(ps1) && /-File "%AKIS_PS1%"/.test(read('tools/edinme/BASLAT.bat'))
  );
  check('VID/PID doğrulanır, yoksa yazılmaz', /function delilUsbIdText/.test(appJs) && /\^\[0-9A-F\]\{4\}\$/.test(appJs));
  check('sürücü yolu normalize edilir', /function Normalize-DrivePath/.test(ps1));
  check('tek harf sürücü kabul edilir', /\^\[A-Za-z\]\$/.test(ps1));
  check('Türkçe konsol (UTF-8)', /chcp\.com 65001/.test(ps1));
  check('sihirbaz/sihirbaz adımı var', /EDİNİM|Edinim 1\.1/.test(ps1));
  // Windows PowerShell 5.1, BOM'suz UTF-8 dosyayı ANSI okur ve Türkçe bozulur.
  const raw = fs.readFileSync(path.join(ROOT, 'tools/edinme/edinme.ps1'));
  check('ps1 UTF-8 BOM taşır', raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf);
  // BOM kaybolursa cp1252'de "—" -> "”" olur ve PowerShell onu dize sınırı
  // sanıp sözdizimi hatası verir (v2.213'te canlıda yaşandı). Tipografik
  // karakter kullanmayız.
  check('ps1 tipografik tire içermez', !/\u2014/.test(ps1));
  check('ps1 akıllı tırnak içermez', !/[\u2018\u2019\u201c\u201d]/.test(ps1));
  check('zip BOM yardımcısı var', /function acquisitionToolFileContent\(/.test(appJs));
}

console.log('\n[2bj] Paket v2: kaynak dizin yapısı ve disk.json (v2.215)');
{
  const appJs = read('assets/app.js');
  const ps1 = read('tools/edinme/edinme.ps1');
  const html = read('index.html');
  const help = read('assets/help-content.js');
  const schema = read('assets/schema.js');
  check('paket yapısı icerik/ altında', /icerik\//.test(ps1) && /contentRoot/.test(ps1));
  check('relPath kaynak yolu (ses/ eklenmez)', /relPath\s*=\s*\$relPosix/.test(ps1) && !/relPath\s*=\s*\('ses\/'/.test(ps1));
  check('paket içi yol ayrı alan', /packagePath\s*=\s*\(\$contentRoot/.test(ps1));
  check('disk.json üretilir', /akis\.disk\.v1/.test(ps1) && /disk\.json/.test(ps1));
  check('varsayılan tüm dosyalar', /-AudioOnly/.test(ps1) && /-not \$AudioOnly/.test(ps1));
  check('uygulama disk.json okur', /function findDelilDiskPath/.test(appJs) && /function validateDiskDoc/.test(appJs));
  check('uygulama paket yolunu çözer', /function delilFilePath/.test(appJs));
  check('şema disk envanteri taşır', /disks: \[\]/.test(schema));
  check('yardım paket yapısını anar', /icerik\//.test(help) && /disk\.json/.test(help));
}

console.log('\n[2bk] Delil envanteri arayüzü (v2.216)');
{
  const appJs = read('assets/app.js');
  const html = read('index.html');
  const layer = read('assets/reading-layer.css');
  check('envanter bloğu HTML\'de', /id="delilInventory"/.test(html) && /id="delilInventoryBody"/.test(html));
  check('envanter çizimi tek kaynak', /function renderDelilInventory\(/.test(appJs) && /function inventoryTree\(/.test(appJs));
  check('ses satırı kaydı açar', /data-inv-material/.test(appJs) && /setActiveMaterial\(btn\.dataset\.invMaterial\)/.test(appJs));
  check('filtre ve paket seçimi', /id="invFilter"/.test(appJs) && /id="invPackSelect"/.test(appJs));
  check('envanter stili token kullanır', /\.di-tree[\s\S]{0,400}var\(--ink/.test(layer));
  check('envanter kırpmaz (sarar)', /\.di-name\s*\{[^}]*overflow-wrap:\s*anywhere/.test(layer));
  check('yardım envanteri anar', /Delil envanteri/.test(html));
}

console.log('\n[2bl] Gömülü metadata (cihaz beyanı) (v2.217)');
{
  const appJs = read('assets/app.js');
  const html = read('index.html');
  const layer = read('assets/reading-layer.css');
  check('rapor anahtarı var', /data-embedded-include/.test(appJs));
  check('anahtar varsayılan AÇIK', /includeEmbedded:\s*true/.test(read('assets/schema.js')));
  check('açık seçim işareti var', /embeddedExplicit:\s*false/.test(read('assets/schema.js')));
  check('ayrıştırıcılar tanımlı', /function parseId3v2/.test(appJs) && /function parseMp4Meta/.test(appJs) && /function parseWavMeta/.test(appJs) && /function parseFlacMeta/.test(appJs));
  check('köken panelinde okuma düğmesi', /data-read-embedded/.test(appJs));
  check('rapor bölümü tek kaynak', /function embeddedRows/.test(appJs) && /H\('embeddedInfo'\)/.test(appJs));
  check('gömülü stil token kullanır', /\.origin-embedded[\s\S]{0,200}var\(--ink-2/.test(layer));
  check('yardım gömülü metadata anar', /gömülü metadata/i.test(read('assets/help-content.js')));
}

console.log('\n[2bm] Masaüstü ızgarası: kaynaklar üstte, kayıt/detay altta (v2.503)');
{
  // v2.503 — "Kaynakları yönet" diyaloğu Deliller sayfasına gömüldü. Kaynak
  // paneli TAM GENİŞLİK 1. satırda; kayıt listesi (sol) ve detay (sağ) 2.
  // satırda kalır. Kaynak paneli kendi içinde kayar; hiçbir içerik kırpılmaz.
  const rl = read('assets/reading-layer.css').replace(/\/\*[\s\S]*?\*\//g, '');
  check(
    'üç satırlı ızgara (başlık + sekmeler + kayıt/detay)',
    /#view-audio\.active(?:\[[^\]]*\])?\s*\{[^}]*grid-template-rows:\s*auto\s+auto\s+minmax\(0,\s*1fr\)/.test(rl)
  );
  check(
    'kaynaklar Deliller sayfasında',
    /id="view-evidence"[\s\S]*id="sourcesPanel"[\s\S]*id="delilInventory"/.test(html)
  );
  check(
    'kaynak diyaloğu kaldırıldı',
    !/id="sourcesDialog"/.test(html) && !/id="openSourcesBtn"/.test(html)
  );
  check(
    'kaynak paneli kalan yüksekliği alır',
    /#view-evidence\.active\s*\{[^}]*display:\s*flex[^}]*flex-direction:\s*column/.test(rl)
  );
  check(
    'kayıt listesi 3. satırda',
    /#view-audio > \.panel:not\(\.detail-panel\)\s*\{[^}]*grid-row:\s*3/.test(rl)
  );
  check(
    'detay paneli 3. satırda (tam yükseklik)',
    /#view-audio > \.detail-panel\s*\{[^}]*grid-row:\s*3/.test(rl)
  );
  check(
    'kaynak paneli kırpma yok (görünüm kayar)',
    /#view-evidence\.active\s*\{[^}]*overflow-y:\s*auto/.test(rl) &&
      /#view-evidence > \.panel\.sources-panel\s*\{[^}]*flex:\s*0 0 auto[^}]*overflow:\s*auto/.test(rl)
  );
  check(
    'detay sağ sütunu içeriğinden aşağı inmez (örtüşme yok)',
    /#view-audio \.seg-detail \.sd-right\s*\{[^}]*min-height:\s*auto/.test(rl) &&
      !/#view-audio \.seg-detail \.sd-right\s*\{[^}]*min-height:\s*0\b/.test(rl)
  );
  check(
    'envanter panel diliyle uyumlu (radius + gölge token)',
    /\.delil-inventory\s*\{[^}]*border-radius:\s*var\(--r-lg\)[^}]*box-shadow:\s*var\(--shadow-sm\)/.test(rl)
  );
}

console.log('\n[2bn] Rapor bölümleri aç/kapa: parametrik rapor (v2.219)');
{
  // KULLANICI: "raporu tüm alanlarını yani bölümlerini seve seve açıp
  // kapatabileceğim; hepsini hazır tutalım ama bilirkişi isterse en az
  // bölüm yapısıyla sunabilsin; çok modüler/esnek olsun." KURAL: her bölüm
  // tek anahtarla açılır/kapanır; üç çıktı AYNI anahtarı onurlandırır.
  const html = read('index.html');
  const js = read('assets/app.js');
  const schema = read('assets/schema.js');
  const layer = read('assets/reading-layer.css');
  check('bölüm paneli HTML\'de', /id="reportSectionsBox"/.test(html) && /id="reportSections"/.test(html));
  check('bölüm tanımları şemada (tek kaynak)', /REPORT_SECTION_DEFS/.test(schema) && /emptyReportSections/.test(schema));
  check(
    'şema: normalize bölüm tercihini korur',
    /sections:\s*normalizeReportSections\(sectionsSrc\)/.test(schema)
  );
  check('çizim ve karar fonksiyonları var', /function renderReportSections\(/.test(js) && /function setReportSection\(/.test(js));
  check('bölüm durumu tek kapıdan okunur', /function reportSectionOn\(/.test(js));
  // Üç çıktı da aynı kapıyı kullanmalı.
  const onHelpers = (js.match(/const on = \(k\) => reportSectionOn\(c, k\);/g) || []).length;
  check('üç çıktı da reportSectionOn kullanır', onHelpers >= 3, `bulunan: ${onHelpers}`);
  // v2.227: gövde blokları TEK döngüde `on(key)` kapısından geçer; imza ve
  // okuma metni ayrı kapıdan. Anahtarın gerçekten tanımlı olduğu da sınanır.
  check(
    'gövde blokları açık/kapalı kapısından geçer',
    // Tek satır ya da çok satır (v2.258) — ölçüt DAVRANIŞ: reportBodyOrder döngüsü on(key)'den geçer.
    /for \(const key of reportBodyOrder\(c\)\)[\s\S]{0,200}?on\(key\)/.test(js)
  );
  for (const key of ['origin', 'readingText', 'levels', 'signature']) {
    check(`"${key}" bölümü tanımlı`, new RegExp(`['"]${key}['"]`).test(js));
  }
  check('bölüm paneli çizimi renderReport içinde', /renderReportSections\(c\);/.test(js));
  check('yeni stiller token kullanır (ham hex yok)', /\.rsec-item\s*\{[^}]*var\(--fs-xs\)[^}]*var\(--ink-2\)/.test(layer) && !/\.rsec-item\s*\{[^}]*#[0-9a-fA-F]{3,6}/.test(layer));
}

console.log('\n[2bo] Sayfalı önizleme: A4 ekran kılavuzu (v2.221)');
{
  // KULLANICI: "A4 yapısı muhtemelen olur; en temiz hâli verelim, parametreden
  // açarsa görünsün." KURAL: varsayılan kapalı; açınca A4 sayfa çizgileri ve
  // sayfa numarası; içerik kırpılmaz; yazdırmada kılavuz gizlenir.
  const html = read('index.html');
  const js = read('assets/app.js');
  const schema = read('assets/schema.js');
  const layer = read('assets/reading-layer.css');
  check('sayfalı önizleme anahtarı HTML\'de', /id="reportPageViewToggle"/.test(html));
  check('varsayılan KAPALI', /pageView:\s*false/.test(schema));
  check('normalize pageView tercihini korur', /pageView:\s*!!report\.pageView/.test(schema));
  check('kılavuz fonksiyonu tanımlı', /function renderPageGuides\(/.test(js));
  check('renderReport kılavuzu çağırır', /renderPageGuides\(\);/.test(js));
  check(
    'aç/kapa işleyicisi tek kapı',
    /reportPageViewToggle'\)\?\.addEventListener\('change'/.test(js) && /c\.report\.pageView = !!e\.target\.checked/.test(js)
  );
  check('kaplama stili token kullanır (ham hex yok)', /\.paper-pg-label\s*\{[^}]*var\(--paper-muted\)/.test(layer) && !/\.paper-pg-label\s*\{[^}]*#[0-9a-fA-F]{3,6}/.test(layer));
  check(
    'yazdırmada kılavuz gizlenir',
    /@media print[\s\S]*?\.paper-pageguides[^{}]*\{[^}]*display:\s*none/.test(layer)
  );
  check('içerik kırpılmıyor (kaplama pointer-events:none)', /\.paper-pageguides\s*\{[^}]*pointer-events:\s*none/.test(layer));
}

console.log('\n[2bp] Teknik ortam alanları: elle düzenlenir (v2.222)');
{
  const html = read('index.html');
  const js = read('assets/app.js');
  const schema = read('assets/schema.js');
  const layer = read('assets/reading-layer.css');
  check('teknik alan paneli HTML\'de', /id="reportTechBox"/.test(html) && /id="reportTechFields"/.test(html));
  check('şema: REPORT_TECH_KEYS + boş varsayılan', /REPORT_TECH_KEYS/.test(schema) && /tech:\s*emptyReportTech\(\)/.test(schema));
  check('şema: normalize tech', /tech:\s*normalizeReportTech\(report\.tech\)/.test(schema));
  check('bölüm anahtarı tech VARSAYILAN KAPALI', /\{ key: 'tech', def: false/.test(schema));
  check('çizim fonksiyonu tanımlı', /function renderReportTech\(/.test(js));
  check('renderReport teknik alanları çizer', /renderReportTech\(c\);/.test(js));
  check('girdi işleyicisi (yazarken odak kaybolmaz)', /reportTechFields'\)\?\.addEventListener\('input'/.test(js) && /reportTechFields'\)\?\.addEventListener\('change'/.test(js));
  check('üç çıktı da teknik bölümü basar', (js.match(/tech:\s*\(\)\s*=>/g) || []).length >= 3);
  check('panel stili token kullanır', /\.report-tech-box\s*\{[^}]*var\(--surface\)/.test(layer));
}

console.log('\n[2bq] Rapor profilleri: tanımlar korunur, düğmeler kaldırıldı (v2.286)');
{
  const js = read('assets/app.js');
  const schema = read('assets/schema.js');
  const layer = read('assets/reading-layer.css');
  check('profil tanımları + saf fonksiyon şemada (geri uyum)', /REPORT_PRESET_DEFS/.test(schema) && /reportSectionsForPreset/.test(schema));
  check('dört profil de tanımlı', /key: 'minimal'/.test(schema) && /key: 'standard'/.test(schema) && /key: 'full'/.test(schema) && /key: 'sablon'/.test(schema));
  check('56.12 sırası şemada korunur', /REPORT_SABLON_ORDER/.test(schema));
  // v2.286: kullanıcı "şablon yapısı olmasın" dedi; düğmeler kaldırıldı.
  // Tanımlar yalnız geri uyum ve testler için şemada kalır; otomatik uygulanmaz.
  check('panelde eski hazır düzen düğmesi YOK', !/<button[^>]*data-report-(dengeli|sade)="1"/.test(js));
  check('hazır düzen listesi var', /data-report-preset-select/.test(js));
  check('profil tıklama işleyicisi YOK', !/reportPresetLayout\(preset/.test(js));
  check('profil satırı stili kaldırıldı', !/\.rsec-presets\s*\{/.test(layer));
}

console.log('\n[2br] Yazdırma: yalnız rapor kâğıdı (v2.224)');
{
  // ÖLÇÜM (v2.223, print medya): #reportSectionsBox / #reportTechBox /
  // #reportReadiness "block", .report-toggle "flex" → yazdırmada UI panelleri
  // kâğıda basılıyordu. KURAL: yazdırmada yalnız rapor kâğıdı çıkar.
  const layer = read('assets/reading-layer.css');
  const printCss = [...layer.matchAll(/@media print\s*\{([\s\S]*?)\}/g)].map((m) => m[1]).join('\n');
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const sel of ['#reportSectionsBox', '#reportTechBox', '#reportReadiness', '.report-toggle', '.paper-pageguides']) {
    check(`${sel} yazdırmada gizli`, new RegExp(esc(sel) + '[^{}]*\\{[^}]*display:\\s*none').test(printCss));
  }
  // Temel .report-toggle kuralı (display:flex) yazdırma bloğundan ÖNCE olmalı;
  // aksi hâlde aynı özgüllükte sonra gelen kural gizlemeyi ezer.
  const baseToggle = layer.search(/\.report-toggle\s*\{[^}]*display:\s*flex/);
  check(
    'yazdırma bloğu temel .report-toggle tanımından sonra',
    baseToggle >= 0 && layer.lastIndexOf('@media print') > baseToggle
  );
}

console.log('\n[2bs] Künye ek alanları: ekler + tarafsızlık (v2.225)');
{
  const html = read('index.html');
  const js = read('assets/app.js');
  const schema = read('assets/schema.js');
  check('künye ek paneli HTML\'de', /id="reportKunyeBox"/.test(html) && /id="reportKunyeFields"/.test(html));
  check('şema: künye ek alanları boş varsayılan', /impartiality:\s*''/.test(schema) && !/annexList/.test(schema));
  check('şema: normalize künye alanları', /impartiality:\s*str\(report\.impartiality\)/.test(schema) && !/annexList/.test(schema));
  check('çizim fonksiyonu tanımlı', /function renderReportKunye\(/.test(js));
  check('renderReport künye alanlarını çizer', /renderReportKunye\(c\);/.test(js));
  check('girdi işleyicisi', /reportKunyeFields'\)\?\.addEventListener\('input'/.test(js) && /reportKunyeFields'\)\?\.addEventListener\('change'/.test(js));
  check('künye alanları büyük harf (üç çıktı aynı)', /RAPOR İÇİ EKLER/.test(js) && /TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI/.test(js));
}

console.log('\n[2by] Rapor çalışma modları + önem gruplu kontrol (v2.228)');
{
  const html = read('index.html');
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('tek kontrol düğmesi HTML\'de', /id="reportModeBtn"/.test(html) && !/id="reportModes"/.test(html) && !/id="reportCheckChip"/.test(html));
  check('mod fonksiyonları', /function setReportMode\(/.test(js) && /function applyReportMode\(/.test(js) && /function reportModePref\(/.test(js));
  check('önem haritası tek kaynak', /const READINESS_SEVERITY = \{/.test(js) && /function readinessSeverity\(/.test(js) && /function readinessSummary\(/.test(js));
  check('readiness maddesi severity taşır', /severity: readinessSeverity\(key\)/.test(js));
  check('gruplu gösterim', /ready-group ready-\$\{sev\}|ready-group/.test(js) && /Engelleyen eksikler/.test(js) && /Uzman kontrolü gerekli/.test(js));
  check('geniş uyarı sağ panele taşındı', html.indexOf('id="reportSide"') < html.indexOf('id="reportWarning"'));
  check(
    'sağ panel çekmece olarak açılır',
    /#reportSide\.drawer\.open/.test(layer) && /#reportSide\.drawer[\s\S]{0,120}position:\s*fixed/.test(layer)
  );
  const modeCss = layer.slice(layer.indexOf('/* v2.228 — Rapor çalışma modu'), layer.indexOf('/* Orta genişlik'));
  check('mod stilleri ham hex kullanmaz', modeCss.length > 0 && !/#[0-9a-fA-F]{3,6}\b/.test(modeCss));
  check('mod punto tabanı ≥11px (token)', !/font-size:\s*(?:[0-9]|10)px/.test(modeCss));
}

console.log('\n[2bz] Rapor iskeleti: arama + kategori + yalnız açık (v2.229)');
{
  const html = read('index.html');
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('arama kutusu HTML\'de', /id="reportSectionSearch"/.test(html));
  check('yalnız açık anahtarı HTML\'de', /id="reportOnlyOpen"/.test(html));
  check('kategori çipleri HTML\'de', /id="reportSectionCats"/.test(html) && /data-rsec-cat="main"/.test(html));
  check('kategori haritası + oturum durumu', /const REPORT_SECTION_CATEGORY = \{/.test(js) && /const reportOutlineState = \{/.test(js));
  check('filtre fonksiyonu + kullanım', /function reportOutlineMatch\(/.test(js) && /reportOutlineMatch\(c, key/.test(js));
  check('renderReportSections filtre uygular', /syncReportOutlineControls\(\);/.test(js) && /reportOutlineState\.cat/.test(js));
  check('olay işleyicileri', /reportSectionSearch'\)\?\.addEventListener\('input'/.test(js) && /reportOnlyOpen'\)\?\.addEventListener\('change'/.test(js) && /reportSectionCats'\)\?\.addEventListener\('click'/.test(js));
  const css = layer.slice(layer.indexOf('/* v2.229 — Rapor iskeleti'), layer.indexOf('/* Orta genişlik'));
  check('iskelet filtre stilleri ham hex kullanmaz', css.length > 0 && !/#[0-9a-fA-F]{3,6}\b/.test(css));
  check('iskelet filtre punto ≥11px (token)', !/font-size:\s*(?:[0-9]|10)px/.test(css));
}

console.log('\n[2ca] Tek kayıt durumu + dahil/kontrol (v2.230)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const html = read('index.html');
  check('reportRecordStatus tanımlı', /function reportRecordStatus\(/.test(js));
  check('durum çipi render', /report-status-chip \$\{rec\.tone\}/.test(js) && /report-status-detail/.test(js));
  check(
    'açık/kapalı sayacı',
    /\$\{openCount\} açık · \$\{closedCount\} kapalı/.test(js) && /arşivde/.test(js)
  );
  check('is-excluded sınıfı', /is-excluded/.test(js));
  check('dahil/kontrol açıklaması', /ready-concepts/.test(js) && /Dahil<\/b> = rapora girer/.test(js));
  check('body dataset view', /document\.body\.dataset\.view = name/.test(js));
  check('durum çipi tonları token', /\.report-status-chip\.blocked/.test(layer) && /\.report-status-chip\.review/.test(layer) && /\.report-status-chip\.ready/.test(layer));
  check('rapor görünümünde tekrar gizli', /body\[data-view="report"\] #sbSegmentsWrap/.test(layer) && /#sbCheckWrap/.test(layer));
  check('sbSegmentsWrap HTML\'de', /id="sbSegmentsWrap"/.test(html));
  const css = layer.slice(layer.indexOf('/* v2.230'), layer.indexOf('/* Orta genişlik'));
  check('v2.230 stilleri ham hex yok', css.length > 0 && !/#[0-9a-fA-F]{3,6}\b/.test(css));
  check('v2.230 punto ≥11px (token)', !/font-size:\s*(?:[0-9]|10)px/.test(css));
}

console.log('\n[2cb] Belge odaklı bölüm düzenleme (v2.231)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const html = read('index.html');
  check('bölüm düzenleyici HTML\'de', /id="reportSectionEditor"/.test(html) && /id="reportSectionEditorFields"/.test(html));
  check('belge blokları data-report-key ile sarılır', /data-report-key="\$\{esc\(key\)\}"/.test(js) && /paper-block/.test(js));
  check('düzenleyici fonksiyonları', /function setReportEditSection\(/.test(js) && /function renderReportSectionEditor\(/.test(js));
  check('serbest metin + yönlendirme', /function reportSectionEditableFields\(/.test(js) && /function reportSectionDerivedTarget\(/.test(js));
  check('belge tıklama işleyicisi', /reportPreview'\)\?\.addEventListener\('click'/.test(js));
  check('contentEditable KULLANILMAZ', !/contentEditable\s*=\s*true/.test(js));
  check('paper-block display:contents', /\.paper-block\s*\{\s*display:\s*contents/.test(layer));
  check('düzenleyici çekmece', /#reportSectionEditor\.drawer/.test(layer) && /\.report-editor/.test(layer));
  check('yazdırmada düzenleyici gizli', /\.report-editor,\s*\n\s*\.report-stage-bar\s*\{\s*display:\s*none/.test(layer));
  const css = layer.slice(layer.indexOf('/* v2.231'), layer.indexOf('/* Orta genişlik'));
  check('v2.231 stilleri ham hex yok', css.length > 0 && !/#[0-9a-fA-F]{3,6}\b/.test(css));
  check('v2.231 punto ≥11px (token)', !/font-size:\s*(?:[0-9]|10)px/.test(css));
}

console.log('\n[2cc] Tam A4 + tam ekran kontrolleri + sabit iskelet (v2.232)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const html = read('index.html');
  check('sığdır anahtarı kaldırıldı (v2.626)', !/id="reportFitToggle"/.test(html));
  check('çalışma alanı içeriği kadar uzar', /#view-report \.report-workspace\s*\{\s*flex:\s*0 0 auto;\s*height:\s*auto/.test(layer));
  check('tam ekran çubuğu sticky', /#reportFullbar\s*\{\s*position:\s*sticky;\s*top:\s*0/.test(layer));
  check('tam ekranda stage-bar gizlenmez', /body\.report-full \.report-stage-bar\s*\{\s*position:\s*sticky/.test(layer) && !/body\.report-full \.report-stage-bar\s*\{\s*display:\s*none/.test(layer));
  check('gerçek zoom fonksiyonları', /function reportFitWidth\(/.test(js) && /function applyReportFit\(/.test(js) && /function reportZoomStep\(/.test(js) && /function letterBaseWidthFor\(/.test(js) && !/function setReportFit\(/.test(js));
  const full = js.slice(js.indexOf('function setReportFull('), js.indexOf('function setReportFull(') + 700);
  check('tam ekran kaydırmayı sıfırlar (#view-report)', /#view-report/.test(full) && /scrollTop = 0/.test(full));
  const css = layer.slice(layer.indexOf('/* v2.232'), layer.indexOf('/* v2.231'));
  check('v2.232 stilleri ham hex yok', css.length > 0 && !/#[0-9a-fA-F]{3,6}\b/.test(css));
  check('v2.232 punto ≥11px (token)', !/font-size:\s*(?:[0-9]|10)px/.test(css));
}

console.log('\n[2cd] Rapor sayfa görüntüleyici (v2.233)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const html = read('index.html');
  check('sayfa penceresi HTML\'de', /id="reportPageWindow"/.test(html));
  check('sayfa gezinme HTML\'de', /id="reportPageNav"/.test(html) && /id="reportPagePrev"/.test(html) && /id="reportPageNext"/.test(html));
  check('sürekli anahtarı HTML\'de', /id="reportContinuousToggle"/.test(html));
  check('sayfa fonksiyonları', /function reportPageHeight\(/.test(js) && /function reportPageCountFor\(/.test(js) && /function applyReportPageView\(/.test(js) && /function setReportPage\(/.test(js) && /function setReportContinuous\(/.test(js) && /function syncReportToolbarHeight\(/.test(js));
  check('tanıtım rapor görünümünde gizli', /#view-report \.section-intro\s*\{\s*display:\s*none/.test(layer));
  check('stage-bar sabit çubuk', /\.report-stage-bar\s*\{[^}]*position:\s*sticky/.test(layer) && /top:\s*var\(--report-toolbar-h/.test(layer));
  check('sayfa penceresi kırpar', /\.report-page-window\s*\{[^}]*overflow:\s*hidden/.test(layer));
  check('sürekli mod penceresi', /data-page="continuous"\] \.report-page-window/.test(layer));
  check('tablolar sabit düzen + sarma', /#reportPreview \.paper-table\s*\{[^}]*table-layout:\s*fixed/.test(layer) && /#reportPreview \.paper-table th,[\s\S]{0,80}overflow-wrap:\s*anywhere/.test(layer));
  const css = layer.slice(layer.indexOf('/* v2.233'), layer.indexOf('/* v2.231'));
  check('v2.233 stilleri ham hex yok', css.length > 0 && !/#[0-9a-fA-F]{3,6}\b/.test(css));
  check('v2.233 punto ≥11px (token)', !/font-size:\s*(?:[0-9]|10)px/.test(css));
}

console.log('\n[2ce] Okuma metni bağımsız bölüm (v2.234)');
{
  const js = read('assets/app.js');
  const schema = read('assets/schema.js');
  check('reading gövde sırasında (s5 sonrası)', /REPORT_BODY_ORDER = \[[\s\S]*?'findings',[\s\S]*?'readingText'/.test(schema));
  // v2.261: göç tek kural — eksik anahtar kanonik komşusuna girer.
  check(
    'eski kayıt göçü: eksik bölüm kanonik komşusuna girer',
    /insertMissingInCanonicalOrder\(order, REPORT_BODY_ORDER\)/.test(schema)
  );
  check('iskelette reading alt çocuk DEĞİL', !/row\('reading',\s*\{\s*child:\s*true\s*\}\)/.test(js));
  check('üç çıktıda ayrı reading bloğu', (js.match(/readingText:\s*\(\)\s*=>/g) || []).length >= 3);
  check('reading koşullu blok', /case 'readingText':/.test(js) && /readingGroupsFor\(m\)\.length/.test(js));
  check('etiket bağımsız (5. bölüm içinde değil)', /function reportUiLabel[\s\S]{0,700}trSentenceCase\(reportSectionTitle/.test(js) && !/Okuma metni \(5\. bölüm içinde\)/.test(js));
}

console.log('\n[2cf] Rapor alanları: tablo sütunları (v2.235)');
{
  const js = read('assets/app.js');
  const schema = read('assets/schema.js');
  const html = read('index.html');
  const layer = read('assets/reading-layer.css');
  check('panel HTML\'de', /id="reportColumnsBox"/.test(html) && /id="reportColumnsFields"/.test(html));
  check(
    'şema: sütun tanımları tek kaynak',
    /REPORT_COLUMN_TABLES = \{/.test(schema) && /REPORT_COLUMN_LABELS = \{/.test(schema) && /function normalizeReportColumns/.test(schema) && /function emptyReportColumns/.test(schema)
  );
  check(
    'case.report.columns varsayılan + normalize',
    /columns: emptyReportColumns\(\)/.test(schema) && /normalizeReportColumns\(report\.columns\)/.test(schema) && /REPORT_COLUMN_DEFAULT_OFF/.test(schema)
  );
  check(
    'filtre + panel fonksiyonları',
    /function reportTableColumns\(/.test(js) && /function renderReportColumns\(/.test(js) && /function setReportColumn\(/.test(js)
  );
  check(
    'üç çıktı da filtreyi kullanır',
    ['inventory', 'origin', 'acquisition', 'levels'].every((t) => new RegExp(`reportTableColumns\\(c, '${t}'`).test(js))
  );
  check('revizyona dâhil', /columns: normalizeReportColumns\(r\.columns\)/.test(js) && /columns: 'Rapor alanları/.test(js));
  const css = layer.slice(layer.indexOf('/* v2.235'), layer.indexOf('/* v2.233'));
  check('v2.235 stilleri ham hex yok', css.length > 0 && !/#[0-9a-fA-F]{3,6}\b/.test(css));
}

console.log('\n[2cg] Kanıt tablosu sütunları (v2.236)');
{
  const js = read('assets/app.js');
  const schema = read('assets/schema.js');
  check('segments sütun tanımı (no ilk, kod+etiket ayrı)', /segments: \['segmentNo', 'time', 'parentRow', 'speakerCode', 'speakerLabel', 'personCode', 'personLabel', 'text', 'review', 'obs'\]/.test(schema));
  check('zaman+metin kilitli', /REPORT_COLUMN_LOCKED = \{ segments: \['time', 'text'\], duplicates: \['sha256'\] \}/.test(schema));
  check('kilit fonksiyonu', /function reportColumnLocked\(/.test(js));
  check('panel kilitli kutu ipucu', /Kanıt için zorunlu/.test(js));
  // v2.809 — Satır/sütun üretimi TEK KAYNAKTA toplandı; üç çıktı aynı
  // `segmentReportTable` modelini çizer (kopya kalmaz).
  check(
    'üç çıktı segments filtresi (tek kaynak)',
    /function segmentReportTable\(/.test(js) && (js.match(/segmentReportTable\(c, m\)/g) || []).length >= 3
  );
  check('EK-2 envanter filtresi', /reportTableColumns\(c, 'inventory', REPORT_TEXT\.inventoryHeaders, inventoryRows\(c\)\)/.test(js));
}


console.log('\n[2ch] Konuşmacı kodu güvenliği (v2.262)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('kod alanı salt-okunur (giriş yok)', !/data-spk-key="code"/.test(js));
  check('kod rozet olarak gösterilir', /class="spk-code"/.test(js));
  check('çakışma düzeltme düğmesi', /data-fix-spk-codes=/.test(js));
  check('düzeltme onay ister + geri alınabilir', /snapshotForUndo\('Konuşmacı kodları düzeltildi'\)/.test(js) && /askConfirm\(/.test(js));
  check('kod stili token kullanır', /\.spk-code\s*\{[^}]*var\(--surface-/.test(layer));
}


console.log('\n[2ci] Konuşmacı atama hızı (v2.263)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('örnek dinle düğmesi kartta', /data-sample-spk=/.test(js));
  check('tüm bölümleri dinle düğmesi kartta', /data-listen-spk=/.test(js));
  check('kart istatistiği (süre + ilk/son)', /fmtShort\(stat\.totalSec\)/.test(js) && /stat\.first/.test(js));
  check('hızlı işlem satırı sarar (kırpma yok)', /\.spk-actions\s*\{[^}]*flex-wrap:\s*wrap/.test(layer));
  check('elle çalma kuyruğu iptal eder', /if \(!restart\) stopSpeakerQueue\(\)/.test(js));
  check('durdur kuyruğu iptal eder', /function stopSegmentPlayback\(m\) \{\s*stopSpeakerQueue\(\)/.test(js));
}


console.log('\n[2cj] Konuşmacı doğrulandı kilidi (v2.264)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('kartta doğrulama anahtarı', /data-spk-verify=/.test(js));
  check('kilitli alanlar devre dışı', /const dis = ver \? ' disabled' : ''/.test(js));
  check('kilitliyken silme kapalı', /data-del-spk="\$\{esc\(m\.id\)\}\|\$\{esc\(s\.id\)\}"\$\{dis\}/.test(js));
  check('kilit görsel işareti (renk + metin)', /\.spk-card\.is-verified\s*\{[^}]*border-left/.test(layer));
  check('doğrulama etiketi token punto', /\.spk-verify\s*\{[^}]*font-size:\s*var\(--fs-/.test(layer));
}


console.log('\n[2ck] Konuşmacı ses tutarlılığı (v2.265)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('ölçüm düğmesi panelde', /data-voice-check=/.test(js));
  check('özet bloğu yalnız ölçümde', /const vc = m\.voiceCheck && m\.voiceCheck\.ok \? m\.voiceCheck : null/.test(js));
  check('işaretli bölüme git', /data-voice-goto=/.test(js));
  check('liste rozeti (⚠ ses)', /⚠ ses/.test(js));
  check('özet kutusu sarar (kırpma yok)', /\.vc-row\s*\{[^}]*flex-wrap:\s*wrap/.test(layer));
  check('özet punto token', /\.vc-txt\s*\{[^}]*font-size:\s*var\(--fs-/.test(layer));
  check('uyarı rengi token (altın)', /\.voice-check\s*\{[^}]*border-left:\s*3px solid var\(--gold\)/.test(layer));
}


console.log('\n[2cl] S/K ayrımı ve açıklamalar (v2.267)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('panel etiketi: Kayıt içi kod (S)', /Kayıt içi kod \(S\)/.test(js));
  check('panel etiketi: Dosyalar arası kişi (K)', /Dosyalar arası kişi \(K\)/.test(js));
  check('liste başı açıklama satırı', /class="spk-legend"/.test(js) && /Bu kaydın konuşmacıları/.test(js));
  check('rozet ipucu: bu kayda özgü kod', /bu kayda özgü kod/.test(js));
  check('açıklama satırı sarar', /\.spk-legend\s*\{[^}]*flex-wrap:\s*wrap/.test(layer));
  check('açıklama punto token', /\.spk-legend\s*\{[^}]*font-size:\s*var\(--fs-/.test(layer));
}


console.log('\n[2cm] Rapor netliği: süre tablosu + üç anahtar tablosu (v2.268)');
{
  const js = read('assets/app.js');
  check('süre tablosu ayrı bölüm', /function speakerDurationRows\(/.test(js) && /speakerDurations:\s*\(\)\s*=>/.test(js));
  check('ana tablo sade (süre/aralık taşımaz)', /^\s*g\.parts$/m.test(js));
  check('EK-5 üç tablo', /tables: \[/.test(js) && /Konuşmacı kodları/.test(js) && /Metin işaretleri/.test(js) && /Gözlem işaretleri/.test(js));
  check('gözlem tablosu OBS_DEFS ten', /OBS_DEFS\.map\(\(d\) => \[d\.label, d\.reportHint \|\| d\.hint\]\)/.test(js));
  check('üç çıktı tables destekler', (js.match(/b\.kind === 'tables'/g) || []).length >= 3);
  check('okuma metninde kayıt satırı', /spkLine:\s*materialSpeakerLine\(m\)/.test(js) && (js.match(/rec\.spkLine/g) || []).length >= 3);
}


console.log('\n[2cn] Analiz sekmesi düzeni: ölçüm çipleri + beyan taşındı (v2.269)');
{
  const js = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('ölçüm paneli kimliği', /id="measure-panel-/.test(js));
  check('tek düğme: Tüm ölçümleri yap', /data-measure-all=/.test(js) && /Tüm ölçümleri yap/.test(js));
  check('durum çipleri', /class="ms-chip/.test(js));
  check('spektrogram manuel işaretli', /manual: true/.test(js));
  // Beyanlar (köken/teslim) Dinleme sekmesinde DEĞİL, Kayıt bilgileri sekmesinde.
  const listen = js.slice(js.indexOf('data-pane="listen"'), js.indexOf('data-pane="record"'));
  // Şablonun SONUNDAKİ `${narrowBarHtml(m)}` işaretini kullan; fonksiyon
  // tanımı dosyanın daha ÖNÜNDE olabilir (ilk index yanlış keser).
  const record = js.slice(js.indexOf('data-pane="record"'), js.lastIndexOf('${narrowBarHtml(m)}'));
  check('köken Dinleme sekmesinde değil', !/origin-panel/.test(listen));
  check('köken Kayıt bilgileri sekmesinde', /origin-panel/.test(record));
  check('çip stili token kullanır', /\.ms-chip\s*\{[^}]*var\(--surface-2\)/.test(layer) && /\.ms-chip\s*\{[^}]*font-size:\s*var\(--fs-/.test(layer));
  check('çipler sarar (kırpma yok)', /\.ms-chips\s*\{[^}]*flex-wrap:\s*wrap/.test(layer));
}


console.log('\n[2cp] Yeni gözlem bayrakları tek kaynaktan (v2.272)');
{
  const js = read('assets/app.js');
  const html = read('index.html');
  const schema = read('assets/schema.js');
  check('bayrak tanımı yalnız şemada', /key: 'echo'/.test(schema) && /key: 'dropout'/.test(schema));
  check('uygulama etiket kopyası taşımaz', !/yankı \/ oda akustiği/.test(js) && !/kesinti \/ kopukluk/.test(js));
  check('düğmeler OBS_DEFS ten üretilir', /const obsAllBtns = OBS_DEFS\.map\(/.test(js) && /function activeObsChipsHtml\(/.test(js));
  check('yardım listesi OBS_DEFS ten doldurulur', /el\.innerHTML = OBS_DEFS\.map\(\(d\) => `<b>/.test(js));
  check('EK-5 gözlem tablosu OBS_DEFS ten', /OBS_DEFS\.map\(\(d\) => \[d\.label, d\.reportHint \|\| d\.hint\]\)/.test(js));
  check('index.html sabit gözlem etiketi taşımaz', !/kesinti \/ kopukluk/.test(html) && !/oda akustiği/.test(html));
}


console.log('\n[2cq] Kayıt bazında konuşmacı tablosu (v2.273)');
{
  const js = read('assets/app.js');
  check('tablo üreteci', /function materialSpeakerRows\(c, m\)/.test(js));
  check('üç çıktıda kullanılır', (js.match(/materialSpeakerRows\(c, m\)/g) || []).length >= 3);
  check('kişi sütunu koşullu', /if \(hasPerson\) \{\s*headers\.splice\(2, 0, 'KİŞİ KODU', 'KİŞİ ETİKETİ'\)/.test(js));
  check('S/K açıklaması tek paragrafta', !/Birden çok kayıtta aynı kişi olarak eşleştirilen konuşmacılar tek satırda gösterilir/.test(js));
}


console.log('\n[2cr] Kayıt adı kırpılmaz ve temaya bağlıdır (v2.277)');
{
  const layer = read('assets/reading-layer.css');
  // ÖLÇÜM (v2.276, gerçek Chromium): .mc-name 147 px kutu / 368 px içerik →
  // dosya adının %60'ı gizliydi (nowrap + ellipsis). Rengi de ham hex olduğu
  // için KOYU temada 1.38:1 (okunmuyor) idi.
  const nameBlock = (layer.match(/#view-audio \.mc-name\s*\{[^}]*\}/) || [''])[0];
  check('kayıt adı bloğu var', !!nameBlock);
  check('ad sarar (white-space normal)', /white-space:\s*normal/.test(nameBlock));
  check('kırpma kapalı (text-overflow clip)', /text-overflow:\s*clip/.test(nameBlock));
  check('uzun sözcük sarılır (overflow-wrap anywhere)', /overflow-wrap:\s*anywhere/.test(nameBlock));
  check('renk token ile (ham hex değil)', /color:\s*var\(--ink(-2|-3)?\)/.test(nameBlock));
  const topBlock = (layer.match(/#view-audio \.mc-top\s*\{[^}]*\}/) || [''])[0];
  check('çok satırda numara üstte hizalanır', /align-items:\s*flex-start/.test(topBlock));
}

console.log('\n[2cs] Kalan düşük kontrast metinler (v2.278)');
{
  const layer = read('assets/reading-layer.css');
  // ÖLÇÜM (v2.277, üç tema × dört görünüm, hesaplanan renk): yedi öğe AA altı
  // kaldı — hepsi app.css'te HAM HEX metin rengi taşıyordu.
  // Sorun: tema token'ı yerine sabit renk → koyu temada okunmuyor.
  const must = [
    ['klavye etiketi', /#view-audio \.kbd-hint b[\s\S]{0,80}color:\s*var\(--ink-2\)/],
    ['referans kutusu başlığı', /#view-audio \.reference-box summary[\s\S]{0,200}color:\s*var\(--ink-2\)/],
    ['referans kutusu kalın metni', /#view-audio \.reference-box b[\s\S]{0,80}color:\s*var\(--ink-2\)/],
    ['yükleme ipucu', /#view-audio \.upload-text[\s\S]{0,120}color:\s*var\(--ink-3\)/],
    ['soru sekmesi etiketi', /#view-audio \.split-item:not\(\.on\) b[\s\S]{0,80}color:\s*var\(--ink-2\)/],
    ['soru sekmesi açıklaması', /#view-audio \.split-item small[\s\S]{0,80}color:\s*var\(--ink-2\)/],
    ['soru sekmesi sayacı', /#view-audio \.split-n[\s\S]{0,80}color:\s*var\(--ink-2\)/],
    ['boş durum başlığı', /\.empty-state b[\s\S]{0,80}color:\s*var\(--ink-2\)/],
    ['dışa aktarma notu', /#view-report \.export-note b[\s\S]{0,80}color:\s*var\(--ink\)/]
  ];
  for (const [label, rx] of must) check(label + ' token rengi kullanır', rx.test(layer));
}
console.log('\n[2ct] Teslim tarihi paneli (v2.312)');
{
  const html = read('index.html');
  const appJs = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  // Panel ve göstergeler mevcut olmalı (JS kimlik arıyor; yoksa sessiz boş kalır).
  check('dashboard teslim paneli var', /id="deliveryPanel"/.test(html));
  check('durum çubuğunda teslim göstergesi var', /id="sbDue"/.test(html));
  check('rayda "Dosya" girişi var', /id="navCase"/.test(html));
  check('son teslim hesapla düğmesi var', /id="dueDateAutoBtn"/.test(html));
  check('rapor ekranı teslim çipi var', /id="reportDueChip"/.test(html));
  check('rapor teslim çipi her iki modda görünür (araç çubuğu)', /\.report-due-chip\s*\{/.test(layer));
  // Durum çubuğu kesmez: mevcut kural sarar; teslim öğesi de aynı davranışta.
  check('durum çubuğu teslimi kesmez (sarma kuralı)', /\.sb-item\{[^}]*white-space:\s*normal/.test(read('assets/app.css')));
  check('gecikme rengi token (ham hex değil)', /\.statusbar \.sb-item\.is-late\s*\{[^}]*color:\s*var\(--red\)/.test(layer));
  // Teslim paneli metni kesmez; uzun değer sarar.
  check('teslim değeri sarar (overflow-wrap)', /\.dl-item b\s*\{[^}]*overflow-wrap:\s*anywhere/.test(layer));
  check('teslim paneli ham hex taşımaz', !/\.dl-(chip|item|check-chip|notes|note-ok)[^{]*\{[^}]*#[0-9a-f]{3,8}/i.test(layer));
  // Punto tabanı: teslim CSS'i 11px altı ham punto yazmaz.
  check('teslim CSS ham font-size taşımaz', !/\.(dl-|report-due)[^{]*\{[^}]*font-size:\s*[0-9.]+px/i.test(layer));
  // Hesap tek kaynak: rapor ekranı ve durum çubuğu deliveryInfo kullanır.
  check('teslim hesabı tek kaynak (deliveryInfo)', (appJs.match(/deliveryInfo\(/g) || []).length >= 3);
}
console.log('\n[2cu] Hızlı etiket sözlüğü (v2.316)');
{
  const html = read('assets/help-content.js');
  const appJs = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const std = read('docs/STANDARTLAR.md');
  // Sözlük: 32 metin etiketi; gözlem işaretleri AYRI menüde.
  const tagCount = (appJs.match(/\{ text: '\[/g) || []).length;
  check('en az 30 hızlı etiket', tagCount >= 30, String(tagCount));
  check('label = text (tek biçim)', /label: t\.text/.test(appJs));
  check('anlaşılmıyor/kısmen anlaşılmıyor/kesik var', /\{ text: '\[anlaşılmıyor\]'/.test(appJs) && /\{ text: '\[kısmen anlaşılmıyor\]'/.test(appJs) && /\{ text: '\[kesik\]'/.test(appJs));
  check('dil şaklatması etiketi var', /\{ text: '\[dil şaklatması\]'/.test(appJs));
  check('fısıltı/yüksek sesle var', /\{ text: '\[fısıltı\]'/.test(appJs) && /\{ text: '\[yüksek sesle\]'/.test(appJs));
  check('[belirsiz] etiketi YOK (durumdur)', !/\{ text: '\[belirsiz\]'/.test(appJs));
  const qdefs = (appJs.match(/\{ text: '\[[^\]]+\]'/g) || []).join(' ');
  const obsAlso = ['duyulmuyor', 'anlaşılmıyor', 'gürültü', 'eşzamanlı konuşma', 'yankı', 'kesinti', 'telefon', 'müzik/ses'];
  check('gözlem etiketleri Etiket menüsünde de var', obsAlso.every((x) => qdefs.includes('[' + x + ']')));
  // Gruplu + aranabilir menü.
  check('menü gruplu üretilir (quickMenuHtml)', /function quickMenuHtml\(/.test(appJs) && /\$\{quickMenuHtml\(i(?:, [^)]*)?\)\}/.test(appJs));
  check('menüde yazım işaretleri grubu', /data-qt-group="notation"/.test(appJs) && /data-notation-insert=/.test(appJs));
  check('menüde arama kutusu', /class="qt-search"/.test(appJs));
  check('arama filtresi var', /function filterQuickMenu\(/.test(appJs));
  check('son kullanılan hatırlanır', /function rememberQuickTag\(/.test(appJs) && /rememberQuickTag\(text\)/.test(appJs));
  check('menü kaydırılır (kırpma yok)', /#view-audio \.sd-quick-menu \{[^}]*overflow-y:\s*auto/.test(layer));
  check('menü yüksekliği sınırlı', /#view-audio \.sd-quick-menu \{[^}]*max-height:\s*min\(/.test(layer));
  check('gizli etiket display:none', /\.sd-quick-menu \.quick-tag\[hidden\]\s*\{\s*display:\s*none/.test(layer));
  check('grup başlığı stili var', /\.qt-group-head\s*\{/.test(layer));
  check('hızlı etiket CSS ham hex taşımaz', !/\.qt-(search|group|recent|empty)[^{]*\{[^}]*#[0-9a-f]{3,8}/i.test(layer));
  check('hızlı etiket CSS ham font-size taşımaz', !/\.qt-(search|group|recent|empty)[^{]*\{[^}]*font-size:\s*[0-9.]+px/i.test(layer));
  // Standart + yardım.
  check('standart duyulmuyor/anlaşılmıyor ayrımını anar', /duyulmuyor/.test(std) && /anlaşılmıyor/.test(std));
  check('standart hukuki yorum etiketi yasağını anar', /Hukuki yorum etiketi yoktur/.test(std));
  check('EK-5 metin işaretleri QUICK_TAG_DEFS ten', /title: 'Metin işaretleri'[\s\S]{0,240}QUICK_TAG_DEFS\.map/.test(appJs));
  check('yardımda hızlı etiket bölümü var', /Hızlı etiketler \(metne ekleme\)/.test(html));
  check('yardımda duyulmuyor ayrımı var', /\[duyulmuyor\]/.test(html));
}
console.log('\n[2cx] Menü kırpılması ve alt şerit sırası (v2.316)');
{
  const appJs = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('etiket menüsü position:fixed', /#view-audio \.sd-quick-menu \{[^}]*position:\s*fixed/.test(layer));
  check('gözlem paneli position:fixed', /#view-audio \.sd-obs-menu > \.sd-obs \{[^}]*position:\s*fixed/.test(layer));
  check('menü z-index yüksek', /#view-audio \.sd-quick-menu \{[^}]*z-index:\s*1200/.test(layer) && /#view-audio \.sd-obs-menu > \.sd-obs \{[^}]*z-index:\s*1200/.test(layer));
  check('konum görünür alana oturtulur', /function placeFloatingMenu\(/.test(appJs) && /function closeFloatingMenus\(/.test(appJs));
  check('etiket menüsü açılınca konumlanır', /placeFloatingMenu\(menu, b, 'list'\)/.test(appJs));
  check('gözlem paneli açılınca konumlanır', /placeFloatingMenu\(panel, summary, 'right'\)/.test(appJs));
  check('kapatma kancaları (dış tıklama/kaydırma/boyut)', (appJs.match(/closeFloatingMenus\(/g) || []).length >= 5 && /addEventListener\(\s*'resize'/.test(appJs));
  check('solda Etiket, sağda Gözlem', /#view-audio \.sd-quick \{[^}]*order:\s*1[^}]*margin-right:\s*auto/.test(layer) && /#view-audio \.sd-obs-active \{[^}]*order:\s*2[^}]*margin-left:\s*auto/.test(layer) && /#view-audio \.sd-obs-menu \{[^}]*order:\s*3/.test(layer));
  check('düğme metni: Etiket ekle', />Etiket ekle<\/button>/.test(appJs));
  check('düğme metni: Gözlem işaretle', /Gözlem işaretle\$\{activeObsCount/.test(appJs));
  check('açıklama ipuçları var', /Gözlem işaretle — raporun GÖZLEM sütununa işaret ekler/.test(appJs) && /Etiket ekle — metne \[etiket\] ekler/.test(appJs));
}
console.log('\n[2cv] Yeni gözlem işaretleri (v2.314)');
{
  const schema = read('assets/schema.js');
  const app = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  for (const k of ['notAudible', 'distance', 'distortion', 'foreignLanguage'])
    check('OBS_DEFS anahtarı: ' + k, new RegExp(`key: '${k}'`).test(schema));
  check('etiket: duyulmuyor', /label: 'duyulmuyor \(ses yok\/kısık\)'/.test(schema));
  check('etiket: uzaktan/zayıf', /label: 'uzaktan\/zayıf konuşma'/.test(schema));
  check('etiket: bozuk ses', /label: 'bozuk ses \/ artefakt'/.test(schema));
  check('etiket: dil değişimi', /label: 'dil değişimi \(farklı dil\/lehçe\)'/.test(schema));
  check('gözlem düğmeleri OBS_DEFS ten', /OBS_DEFS\.map\(/.test(app));
  check('yardım listesi OBS_DEFS ten', /OBS_DEFS\.map\(\(d\) => `<b>/.test(app));
  check('EK-5 gözlem tablosu OBS_DEFS ten', /OBS_DEFS\.map\(\(d\) => \[d\.label, d\.reportHint \|\| d\.hint\]\)/.test(app));
  check('filtreler yeni anahtarları taşır', /notAudible/.test(app) && /foreignLanguage/.test(app));
  check('dar ekranda tek "Gözlem" paneli', /\.sd-obs-menu\s*\{/.test(layer));
  check('gözlem satırı kaldırıldı (tek panel)', !/OBS_PRIMARY_KEYS/.test(schema) && !/sd-obs-row/.test(app));
  check('etkin gözlem çipleri', /function activeObsChipsHtml\(/.test(app) && /activeObsChipsHtml\(ix, sg\)/.test(app));
  check('panel TÜM 12 bayrağı gösterir', /const obsAllBtns = OBS_DEFS\.map\(/.test(app));
  check('gözlem paneli her genişlikte görünür', /#view-audio \.sd-obs-menu \{\s*display: block/.test(layer));
  check('gözlem paneli kaydırılır', /\.sd-obs-menu > \.sd-obs \{[^}]*overflow-y: auto/.test(layer));
  check('tam etiket app.js e kopyalanmaz', !/duyulmuyor \(ses yok\/kısık\)/.test(app));
}
console.log('\n[2cw] Dosya sayfası (v2.315 / v2.502)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const shell = read('assets/shell.css');
  const sec = (html.match(/<section class="view" id="view-case">[\s\S]*?<\/section>/) || [''])[0];
  check('view-case bölümü var', !!sec);
  check('casePageBody var', /id="casePageBody"/.test(html));
  check('casePageStatus var', /id="casePageStatus"/.test(html));
  check('renderCasePage tanımlı', /function renderCasePage\(c\)/.test(app));
  check('switchView case sayfayı açar', /if \(name === 'case'\) \{[\s\S]{0,160}renderCasePage\(currentCase\(\)\)/.test(app));
  check('eski erken çekmece dalı yok', !/if \(name === 'case'\) \{\s*populateCaseForm\(\);\s*setCaseDrawer\(true\);\s*return;/.test(app));
  check('form şablonu var', /id="caseFormTemplate"/.test(html) && /id="caseForm"/.test(html));
  check('form şablonu sayfaya klonlanır', /caseFormTemplate[\s\S]{0,500}cloneNode\(true\)/.test(app));
  check('düzenle düğmesi Dosya sayfasına gider', /\[data-case-edit\][\s\S]{0,220}switchView\('case'\)/.test(app));
  check('kapsam düzenleme Dosya alanına gider', /\[data-scope-edit\][\s\S]{0,220}focusCaseField\('#assignmentScope'\)/.test(app));
  check('eksik satırı hedefli git', /data-case-goto/.test(app) && /\[data-case-goto\]/.test(app));
  check('teslim paneli tek kaynak', /function deliveryPanelHtml\(c\)/.test(app) && /deliveryPanelHtml\(c\)/.test(app));
  check('form kimliği çoğaltılmadı (court)', (html.match(/id="court"/g) || []).length === 1);
  check('kapsam alanı tek (assignmentScope)', (html.match(/id="assignmentScope"/g) || []).length === 1);
  check('statik view-case form kimliği taşımaz (şablon ayrı)', !!sec && !/id="(court|fileNo|expertName|subject|assignmentDate|dueDate)"/.test(sec));
  check('dosya formu CSS', /\.case-form\s*\{/.test(shell) && /\.case-section-nav\s*\{/.test(shell));
  check('kapsam kartı CSS', /#caseScopePanel\s*\{/.test(shell));
  check('dosya sayfası ham hex taşımaz', !/#view-case \.case-page-[^{]*\{[^}]*#[0-9a-f]{3,8}/i.test(layer));
  check('dosya sayfası ham font-size taşımaz', !/#view-case \.case-page-[^{]*\{[^}]*font-size:\s*[0-9.]+px/i.test(layer));
}

console.log('\n[2cy] Menü kapatma: backdrop + Kapat + native × (v2.318)');
{
  const app = read('assets/app.js');
  const html = read('index.html');
  const layer = read('assets/reading-layer.css');
  check('backdrop var', /id="sdPopBackdrop"/.test(html));
  check('backdrop CSS sabit katman', /#sdPopBackdrop\s*\{[^}]*position:\s*fixed/.test(layer));
  check('üst Kapat düğmesi', /data-quick-close=/.test(app) && /Kapat ×<\/button>/.test(app));
  check('alt Kapat düğmesi', /qt-foot[\s\S]{0,220}data-quick-close/.test(app));
  check('gözlem paneli Kapat', /data-obs-close=/.test(app));
  check('native arama × gizli', /::-webkit-search-cancel-button/.test(layer));
  check('açık tetikleyici durumu', /\[aria-expanded="true"\]/.test(layer));
  check('backdrop senkron', /function syncFloatingBackdrop/.test(app) && /sdPopBackdrop/.test(app));
}

console.log('\n[2cz] Görünür sürüm + tek tık yenile (v2.319)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  check('üst sürüm etiketi var', /id="topVersion"/.test(html));
  check('yenile düğmesi var', /id="reloadVersionBtn"/.test(html));
  check('yenile düğmesi ?t= ile yeniler', /reloadVersionBtn[\s\S]{0,500}searchParams\.set\('t'/.test(app) && /location\.replace/.test(app));
  check('üst sürüm APP_VERSION dan', /topVersion[\s\S]{0,160}APP_VERSION/.test(app));
  check('ilk sürüm denetimi hemen', /setTimeout\(check, 0\)/.test(html));
  check('denetim aralığı ≤30 sn', /CHECK_MS\s*=\s*30000/.test(html));
}

console.log('\n[2da] Dar ekranda metin kırpılmaz/taşmaz (v2.321)');
{
  const layer = read('assets/reading-layer.css');
  // ÖLÇÜM (v2.320, gerçek Chromium):
  //  • 600 px Ses görünümü: kayıt başlığındaki dosya adı kutusu 96 px, içerik
  //    170 px → adın %44'ü gizliydi (app.css `.audio-file-main b` nowrap+ellipsis).
  //  • 360 px Özet: "ÇÖZÜMLENEN" etiketi 36 px taşıp kart dışına çıkıyordu
  //    (kart sağı 169, metin 188); tek sözcük olduğu için sarılmıyordu.
  // Kural: kırpma yasak — sığmayan öğe SARAR (v2.130/v2.133/v2.277 dersi).
  const fileBlock = (layer.match(/#view-audio \.audio-file-main b\s*\{[^}]*\}/) || [''])[0];
  check('dosya adı bloğu var (ses görünümü)', !!fileBlock);
  check('dosya adı sarar (white-space normal)', /white-space:\s*normal/.test(fileBlock));
  check('dosya adı kırpılmaz (text-overflow clip)', /text-overflow:\s*clip/.test(fileBlock));
  check('uzun ad sarılır (overflow-wrap anywhere)', /overflow-wrap:\s*anywhere/.test(fileBlock));
  check('dosya adı taşmaz (overflow visible)', /overflow:\s*visible/.test(fileBlock));

  // Dar ekran: istatistik kartı ikonu üst satıra iner, etiket tam genişliği alır.
  const narrow = layer.slice(layer.indexOf('@media (max-width: 480px)'));
  check('dar ekran bloğu var (<=480px)', narrow.length > 0);
  const cardBlock = (narrow.match(/#view-overview \.stat-card\s*\{[^}]*\}/) || [''])[0];
  check('istatistik kartı tek sütun', /grid-template-columns:\s*minmax\(0,\s*1fr\)/.test(cardBlock));
  check('kart ikonu kendi satırında', /#view-overview \.stat-card::before\s*\{[^}]*grid-row:\s*auto/.test(narrow));
  check('etiket sığmazsa kırılır', /#view-overview \.stat-card > span\s*\{[^}]*overflow-wrap:\s*anywhere/.test(narrow));
}

console.log('\n[2db] Etiket menüsü: kapanır, listeye doğru açılır, metni korur (v2.322)');
{
  const app = read('assets/app.js');
  // ÖLÇÜM (v2.321, gerçek Chromium, gerçek fare):
  //  • Kapat: hidden=true ama inline `style.display='block'` kaldığı için
  //    computed display=block → menü EKRANDA KALIYOR ve metin alanını örtüyor.
  //  • Yerleşim: menü [762,131,380,470], metin alanı [756,517,619,87] → ÖRTÜŞME.
  //  • "Metni temizle": 'Konuşma metni burada [duyulmuyor] …' → '' (tüm metin gitti).
  //  • Etiket eklendikten sonra backdrop görünür kalıp sonraki tıklamayı yutuyordu.
  const noComments = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
  const appCode = noComments(app);
  const place = (appCode.match(/function placeFloatingMenu\([\s\S]*?\n\}/) || [''])[0];
  check('yerleşimde inline display YAZILMAZ', !!place && !/style\.display\s*=\s*'block'/.test(place));
  check('görünürlük hidden niteliğiyle', /menu\.hidden\s*=\s*false/.test(place));
  check('listeye doğru açılma kipi var', /align === 'list'/.test(place));
  check('sola açılır (tetikleyici solundan)', /r\.left - mw - gap/.test(place));
  check('dar ekranda metnin altına açılır', /top = r\.bottom \+ gap/.test(place));
  const closeFn = (app.match(/function closeQuickMenu\([\s\S]*?\n\}/) || [''])[0];
  check('tek yol kapatma yardımcısı var', !!closeFn);
  check('kapatma inline display temizler', /menu\.style\.display\s*=\s*''/.test(closeFn));
  check('tetikleyici listeye doğru açıyor', /placeFloatingMenu\(menu, b, 'list'\)/.test(app));
  check('Kapat düğmesi tek yolu kullanır', /closeQuickMenu\(close\.closest\('\.sd-quick-menu'\), true\)/.test(app));
  check('Esc tek yolu kullanır', /closeQuickMenu\(menu, true\)/.test(app));
  check('yeniden çizimde backdrop eşitlenir',
    /refreshNarrowBar\(m, root\.closest\('\.audio-card'\)\);[\s\S]{0,320}syncFloatingBackdrop\(\)/.test(app));
  check('temizleme saf fonksiyonu var', /function stripQuickTags\(text\)/.test(app));
  check('temizleme etiketleri kaldırır', /const res = stripQuickTags\(s\.text \|\| ''\)/.test(app));
  check('temizleme metni silmez (applyTextEdit boş değil)', !/applyTextEdit\(s, ''\)/.test(app));
  check('temizleme geri alınabilir (↶ kaydı)', /snapshotForUndo\('etiketler temizlendi'\)/.test(app));
  check('düğme "Etiketleri temizle" der', /Etiketleri temizle<\/button>/.test(app));
  check('"Metni temizle" düğmesi kalmadı', !/>Metni temizle</.test(app));
}

console.log('\n[2dc] Üst yazı sekmesi ve ayrı belge (v2.323)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  // Üst yazı AYRI belgedir; rapor onun EK-1'idir. Sekme + kâğıt + panel tek yerde.
  check('belge sekmeleri var', /id="reportDocs"/.test(html) && /data-report-doc="report"/.test(html) && /data-report-doc="letter"/.test(html));
  check('üst yazı kâğıdı var', /id="letterWindow"/.test(html) && /id="letterPreview"/.test(html));
  // v2.387 — alanlar SOL sütunda değil, SAĞ ÇEKMECEDE (rapor ayarları deseni).
  check('üst yazı alanları çekmecede', /id="letterSide"/.test(html) && /data-lside-section="fields"/.test(html) && /id="letterFields"/.test(html));
  check('eski sol sütun kaldırıldı', !/id="letterFieldsBox"/.test(html));
  check('belge ekleri paneli var', /id="letterSide"/.test(html) && /id="letterAnnexList"/.test(html));
  const letterBar = (html.match(/id="letterToolbarActions"[\s\S]*?<\/div>/) || [''])[0];
  check('üst yazıda ayrı çıktı düğmesi yok', /id="letterSettingsBtn"/.test(letterBar) && !/letterUdfBtn2/.test(letterBar) && !/letterOutputBtn/.test(letterBar));
  check('teslim düğmesi iki belgede ortak', /id="deliveryOpenBtn"/.test(html) && !/id="letterOutputBtn"/.test(html));
  check('üst yazı çıktıları tek pencerede', /id="deliveryDialog"/.test(html) && /id="deliveryDocs"/.test(html));
  check('üst yazı ayarları düğmesi', /id="letterSettingsBtn"/.test(html));
  check('rapor çıktı grubu kimlikli', /id="reportToolbarActions"/.test(html));
  // Tek kaynak: üç çıktı da letterModel()den beslenir.
  check('model tek kaynak', /function letterModel\(/.test(app) && /function letterPaperHtml\(/.test(app) && /function docxLetterXml\(/.test(app));
  check('UDF üst yazı kipi', /async function makeUdf\(opts = \{\}\)/.test(app) && /if \(letterMode\)/.test(app));
  check('DOCX üst yazı kipi', /async function makeDocx\(opts = \{\}\)/.test(app) && /docxLetterXml\(c\)/.test(app));
  check('dosya adı UstYazi_', /UstYazi_\$\{safeName/.test(app));
  check('çift indirme kaldırıldı (ZIP tek yol)', !/downloadLetterAndReport/.test(app) && !/letterBothBtn/.test(html));
  // Ek numarası şemadan türetilir (kopya numaralandırma yok).
  check('EK numarası şemadan', /letterAnnexNumbering\(/.test(app) && /export function letterAnnexNumbering/.test(read('assets/schema.js')));
  // Yerleşim: üst yazıda rapor iskeleti/denetim paneli gizlenir, belge ekleri görünür.
  check('rapor paneli gizlenir', /toggle\('#reportSectionsBox', !isLetter\)/.test(app) && /toggle\('#reportSide', !isLetter\)/.test(app));
  check('üst yazı çekmecesi (overlay)', /#letterSide\.drawer \{/.test(layer) && /#letterSide\.drawer\.open \{ transform: none; \}/.test(layer));
  // YAZDIRMA: üst yazı KENDİ @page'ini yazar (rapor başlığı/alt bilgisi YOK).
  check('üst yazı @page ayrı', /@page \{ size: A4 portrait; margin: \$\{m\.top\}mm/.test(app));
  check('uzun metin sarar (kırpma yok)', /\.letter-para \{[^}]*overflow-wrap: anywhere/.test(layer));
  check('kâğıt rengi temadan bağımsız', /\.letter-court \{[^}]*var\(--paper-ink\)/.test(layer));
  // Uygulama adı belgede geçmez (v2.83 kuralı) — metin sabitlerinde yok.
  const lt = (app.match(/const LETTER_TEXT = \{[\s\S]*?\n\};/) || [''])[0];
  check('LETTER_TEXT uygulama adı taşımaz', !!lt && !/AKİS/.test(lt));
}

console.log('\n[2dd] Belge ekleri: düzenleme ve tek kopya (v2.324)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const noComments = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
  const code = noComments(app);
  check('ek ekle düğmeleri (bölüm + serbest)', /data-letter-annex-add="sections"/.test(html) && /data-letter-annex-add="custom"/.test(html) && !/data-letter-annex-add="reportAnnex"/.test(html));
  check('ek düzenleyici var', /id="letterAnnexEditor"/.test(html));
  check('ek işlemleri tanımlı', /function addLetterAnnex\(/.test(code) && /function removeLetterAnnex\(/.test(code) && /function moveLetterAnnex\(/.test(code) && /function toggleLetterAnnexSection\(/.test(code) && /function exportLetterAnnex\(/.test(code));
  // TEK KOPYA: bölüm/ek raporda yeniden açılınca belge ekinden çıkar.
  check('bölüm açılınca ekten çıkar', /letterMovedSectionKeys\(c\.letterAnnexes\)\.has\(key\)/.test(code) && /removeSectionsFromLetterAnnexes/.test(code));
  check('eski rapor eki göç eder', /if \(kind === 'reportAnnex'\)/.test(read('assets/schema.js')) && /kind: 'sections', sections: \[k\]/.test(read('assets/schema.js')));
  check('rapor içi ek kavramı app kodunda yok', !/letterMovedAnnexKeys/.test(code) && !/removeAnnexKeyFromLetterAnnexes/.test(code));
  // EK BELGESİ: kapak/içindekiler/imza yok + kompakt akış.
  const annexFn = (code.match(/function annexDocumentCase\([\s\S]*?\n\}/) || [''])[0];
  check('ek belgesi: imza kapatılır', !!annexFn && /\['signature'\]/.test(annexFn));
  check('ek belgesi: kompakt akış', /__annexDoc = true/.test(annexFn));
  // Dışa aktarma geçici kopyayı kullanır (rapor kaydı değişmez).
  check('dışa aktarma opts.case kullanır', /const c = \(opts && opts\.case\) \|\| currentCase\(\);/.test(code));
  // `hidden` niteliği yazar display kuralınca ezilmez; üst yazı ızgarası 3 sütun.
  check('hidden niteliği korunur', /#view-report \[hidden\] \{ display: none; \}/.test(layer));
  check('üst yazı tek sütun (kâğıt tam genişlik)', /#view-report\[data-doc="letter"\] #reportWorkspace \{ grid-template-columns: minmax\(0, 1fr\); \}/.test(layer));
  check('ek listesi satırı sarar', /\.la-label \{[^}]*overflow-wrap: anywhere/.test(layer));
  check('ek düğmeleri var', /\.la-btn \{/.test(layer));
}

console.log('\n[2de] Belge paketi (ZIP) ve sayfa tahmini (v2.325)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  check('ZIP düğmesi (tek teslim penceresi)', /id="deliveryZipBtn"/.test(html));
  check('ZIP üreticisi var', /async function buildDocumentsZip\(/.test(app));
  check('belgeler.json manifesti', /schema: 'akis\.documents\.v2'/.test(app) && /zip\.file\('belgeler\.json'/.test(app));
  check('ZIP adında "Paket" yok', /Bilirkisi_Belge_Seti_/.test(app) && !/documentsZipName[\s\S]{0,200}Paket/.test(app));
  check('üreticiler blob döndürür', /async function udfDocument\(opts = \{\}\)/.test(app) && /async function docxDocument\(opts = \{\}\)/.test(app));
  check('makeUdf sarmalayıcı', /const out = await udfDocument\(opts\)/.test(app));
  // v2.387 — ek sayfa tahmini kaldırıldı; üst yazı kâğıdının GERÇEK sayfa
  // sayısı çekmece başlığında gösterilir (belge metnine yazılmaz).
  check('ek sayfa tahmini kaldırıldı', !/estimateDocumentPages/.test(app) && !/la-pages/.test(layer));
  check('üst yazı sayfa sayısı gerçek ölçüm', /function refreshLetterStatus\(/.test(app) && /reportPageCountFor\(paper\.scrollHeight/.test(app));
  check('üst yazı metninde sayfa dipnotu yok', !/pageCountNote\)\)/.test(app));
}

console.log('\n[2ee] Tek düz liste + 32 bölüm (v2.380 · v2.412)');
{
  const app = read('assets/app.js');
  const schema = read('assets/schema.js');
  check('23 bölüm tanımı', (schema.match(/\{ key: '[a-zA-Z0-9]+', def:/g) || []).length >= 23);
  check('EKLER/EK listesi tanımı YOK', !/key: 'annex'/.test(schema) && !/key: 's7'/.test(schema));
  check('grup anahtarı meta veri', /group: 'records'/.test(schema) && /group: 'close'/.test(schema));
  check('iskelette EK düğmesi YOK', !/data-report-place/.test(app) && !/data-rse-place/.test(app));
  check('Varsayılan düzen düğmesi YOK', !/data-report-default-layout/.test(app));
  check('geri alma raporu tazeler', /async function undoLast[\s\S]{0,2600}renderReport\(\)/.test(app));
}

console.log('\n[2ef] Sürükle-bırak gövde sırası (v2.380)');
{
  const app = read('assets/app.js');
  check('göreli taşıma var', /function moveSectionRelative\(/.test(app));
  check('drop çapraz tür YOK', !/bodyToAnnex/.test(app));
  check('EK taşıma düğmesi YOK', !/data-rse-place/.test(app) && !/data-report-place/.test(app));
}

console.log('\n[2eh] Tablo stili + yoğunluk (v2.372)');
{
  const app = read('assets/app.js');
  const schema = read('assets/schema.js');
  const layer = read('assets/reading-layer.css');
  check('biçim panelinde tablo çizgisi + yoğunluk', /data-fmt-table-style/.test(app) && /data-fmt-density/.test(app));
  check('şema sabitleri (grid/lines/plain)', /REPORT_TABLE_STYLES = \['grid', 'lines', 'plain'\]/.test(schema));
  check('CSS: lines/plain/compact kuralları', /\.report-paper\[data-table-style="lines"\]/.test(layer) && /\.report-paper\[data-table-style="plain"\]/.test(layer) && /\.report-paper\[data-density="compact"\]/.test(layer));
  check('DOCX tablo kenarlığı stile bağlı', /tstyle === 'plain'/.test(app) && /tstyle === 'lines'/.test(app));
}

console.log('\n[2ei] Sol iskelet daraltma (v2.373)');
{
  const app = read('assets/app.js');
  const html = read('index.html');
  const layer = read('assets/reading-layer.css');
  check('daraltma düğmesi HTML', /id="reportSkeletonToggle"/.test(html));
  check('daraltma fonksiyonu + tercih', /function applyReportSkeletonCollapsed\(/.test(app) && /akis\.reportSkeletonCollapsed/.test(app));
  check('düğme işleyicisi bağlı', /\$\('#reportSkeletonToggle'\)\?\.addEventListener\('click'/.test(app));
  check('CSS daraltma ızgarası (48px)', /\.report-workspace\.skeleton-collapsed\s*\{\s*grid-template-columns:\s*48px/.test(layer));
}

console.log('\n[2ej] İskelet tek düz liste (v2.377)');
{
  const app = read('assets/app.js');
  check('gövde listesi tüm bölümleri içerir (atlama yok)', !/if \(annexPlacementOf\(c, key\)\) continue;/.test(app));
  check('iç içe çocuk satırı YOK (annexChildRow kaldırıldı)', !/const annexChildRow =/.test(app));
  check('ekler yalnız başlık listesi (çocuk yok)', !/groupSecs\.forEach/.test(app) && !/for \(const sk of standalonePlaced\)/.test(app));
  check('yeni dosya hepsi açık (freshCase)', /sections: emptyReportSections\(Object\.fromEntries\(REPORT_SECTION_DEFS\.map\(\(d\) => \[d\.key, true\]\)\)\)/.test(app));
}


console.log('\n[2df] Ek satırı sayfa tahmininde taşmaz (v2.326)');
{
  const layer = read('assets/reading-layer.css');
  // ÖLÇÜM (v2.325, 1440 px): sayfa tahmini açılınca ek satırı 254 px kutu /
  // 257 px içerik → 3 px taşma; uzun ek adlarında sağ panel yapısı bozuluyordu.
  check('ek satırı sarar', /\.la-row \{[^}]*flex-wrap: wrap/.test(layer));
  check('araçlar alt satıra inebilir', /\.la-row \.la-tools \{[^}]*margin-left: auto/.test(layer));
}


console.log('\n[2dg] Fizikî dosya teslim ve iade (v2.330)');
{
  const html = read('index.html');
  const help = read('assets/help-content.js');
  const app = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const tokens = read('assets/tokens.css');
  // 1) Düzenleyici çekmecede, özet Dosya sayfasında; form kimliği ÇOĞALTILMAZ.
  check('çekmecede fizikî dosya formu', /id="physicalFileForm"/.test(html));
  check('form tek yerde (JS üretir)', /function renderPhysicalForm\(/.test(app));
  check('Dosya sayfasında özet panel', /function physicalPanelHtml\(/.test(app) && /physicalPanelHtml\(c\)/.test(app));
  // 2) Kırpma yasak: sığmayan öğe SARAR; gizli yatay kaydırma yok.
  check('panel eylemleri sarar', /\.physical-panel \.pf-actions \{[^}]*flex-wrap: wrap/.test(layer));
  check('materyal işaretleri sarar', /\.pf-item-flags \{[^}]*flex-wrap: wrap/.test(layer));
  check('tablo hücresi sarar', /\.physical-panel \.pf-table th,[\s\S]{0,120}overflow-wrap: anywhere/.test(layer));
  check('fizikî kurallarda gizli kesme yok', !/\.pf-[a-z-]+ \{[^}]*text-overflow: ellipsis/.test(layer));
  // 3) Metin rengi token'dan gelir (ham hex yasak).
  const physRules = layer.split('\n').filter((l) => /^\.pf-|^\.physical-panel/.test(l)).join('\n');
  check('fizikî kurallarda ham hex yok', !/#[0-9a-fA-F]{3,8}\b/.test(physRules), physRules.match(/#[0-9a-fA-F]{3,8}/)?.join(',') || '');
  check('durum renkleri token', /\.pf-ok \{[^}]*var\(--green\)/.test(layer) && /\.pf-bad \{[^}]*var\(--red\)/.test(layer) && /\.pf-warn \{[^}]*var\(--gold\)/.test(layer));
  // 4) Durum yalnız renkle anlatılmaz: metin de yazar.
  check('iade durumu METİN taşır', /physicalNotReturned:|physicalReturned:|physicalChanged:/.test(app));
  check('panelde uyarı metni var', /materyal İADE EDİLMEDİ/.test(app));
  // 5) Punto alt sınırı (≥11px): yeni kural ham px yazmaz, token kullanır.
  check('fizikî kurallarda punto token', /font-size: var\(--fs-(2xs|xs|sm)\)/.test(layer));
  check('fizikî kurallarda ham font-size px yok', !/\.pf-[a-z-]+ \{[^}]*font-size: \d+px/.test(layer));
  // 6) Erişilebilirlik: düğmeler ipucu taşır.
  check('tutanak düğmeleri ipuçlu', /data-pf-tutanak="handover:udf" title=/.test(app) && /data-pf-tutanak="return:udf" title=/.test(app));
  // 7) UYAP erişimi fizikî teslim sayılmaz — ekranda yazılı.
  check('UYAP ayrımı ekranda', /UYAP erişimi fizikî teslim sayılmaz/.test(html));
  // 8) E-imza iddiası yok.
  check('e-imza üretilmediği yazılı', /e-imza üretmez/.test(help) && /e-imza üretmez/i.test(app));
  // 9) Token bütünlüğü: kullanılan renk token'ları üç temada tanımlı.
  for (const t of ['--green', '--red', '--gold']) {
    check(`${t} tanımlı`, new RegExp(`\\${t}:`).test(tokens));
  }
  // 10) v2.402 — zarf açma alanları + metin ağacı yüzeyi.
  check('zarf açma alanları formda', /field\('Zarfın açıldığı tarih ve saat', 'root', 'openedAt'/.test(app) && /'root', 'openedBy'/.test(app) && /'root', 'witness'/.test(app) && /PHYSICAL_ROOT_KEYS/.test(app));
  check('zarf açma tutanağı düğmeleri ipuçlu', /data-pf-tutanak="opening:udf" title=/.test(app) && /data-pf-tutanak="opening:docx" title=/.test(app));
  check('materyal kapasitesi alanı', /data-pf-item-key="capacity"/.test(app));
  check('metin ağacı yatay kaydırmaz', /\.report-paper \.paper-tree \{[^}]*white-space: pre-wrap/.test(layer) && /\.report-paper \.paper-tree \{[^}]*overflow-wrap: anywhere/.test(layer));
  const treeRules = layer.split('\n').filter((l) => l.includes('.paper-tree')).join('\n');
  check('metin ağacı ham hex kullanmaz', !/#[0-9a-fA-F]{3,8}\b/.test(treeRules));
  check('metin ağacı metni korur (monospace)', /\.report-paper \.paper-tree \{[^}]*font-family:[^;]*mono/.test(layer));
  // 11) v2.404 — taslak oluşturma AÇIK eylem; dolu alan onay ister.
  check('taslak düğmesi var', /data-rse-draft="\$\{f\.field\}"/.test(app) || /data-rse-draft=/.test(app));
  check('taslak haritası üç alan', /const NARRATIVE_DRAFTS = \{[\s\S]{0,400}methodText:[\s\S]{0,400}conclusionText:/.test(app));
  check('taslak dolu alanda onay ister', /data-rse-draft[\s\S]{0,1200}askConfirm\(/.test(app));
}


console.log('\n[2dh] Belge paketi UDF + DOCX (v2.331)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  // 1) Düğme iki biçimi söyler (kullanıcı ne indireceğini bilir).
  check('ZIP düğmesi iki biçimi yazar', /UDF \(UYAP\) ve DOCX \(Word kopyası\)/.test(html));
  check('ZIP ipucu Word kopyasını söyler', /Word kopyası/.test(html));
  // 2) Üretici her belge için iki biçim çağırır.
  const fn = (app.match(/async function buildDocumentsZip\([^)]*\)[\s\S]*?\n\}/) || [''])[0];
  check('buildDocumentsZip bulundu', fn.length > 200);
  check('UDF ve DOCX birlikte üretilir', /udfDocument\(opts\)/.test(fn) && /docxDocument\(opts\)/.test(fn));
  check('biçim döngüsü iki değerli', /\['udf', 'docx'\]/.test(fn));
  check('manifestte biçim alanı', /format,/.test(fn) && /schema: 'akis\.documents\.v2'/.test(fn));
  check('hash algoritması yazılı', /hashAlgorithm: 'SHA-256'/.test(fn));
  check('manifest ürün sürümü taşımaz', !/appVersion: APP_VERSION/.test(fn) && /manifestVersion: 2/.test(fn));
  check('SHA256SUMS yazılır', /SHA256SUMS\.txt/.test(fn));
  check('eksik biçim sessiz geçmez', /çıktısı üretilemedi/.test(fn));
  // 3) FAIL-CLOSED hash: boş özet döndürmez.
  const hashFn = (app.match(/async function blobSha256Hex\(blob\)[\s\S]*?\n\}/) || [''])[0];
  check('hash hatası yükseltilir', /Belge paketi oluşturulmadı/.test(hashFn) && !/return '';/.test(hashFn));
  // 4) Yardım ekranı kullanıcıya söyler.
  check('yardım geçmişi v2.331 notunu saklar', /Belge paketi artık Word kopyalarını da içerir \(v2\.331\)/.test(read('docs/ARSIV/YARDIM_GECMISI.md')));
}

console.log('\n[2di] Ölü kod ve yardım metni tutarlılığı (v2.337)');
{
  const app = read('assets/app.js');
  // 1) LİSTEDE öncelik rozeti v2.186'da kaldırıldı; üreteci ölü koddur.
  //    Ölü üreteç kalırsa "rozet korunuyor" yanılgısı sürer (v2.115 dersi:
  //    "fonksiyon var" ≠ "fonksiyon kullanılıyor").
  check('listedeki öncelik rozeti üreteci kaldırıldı', !/function segPriorityBadge\s*\(/.test(app));
  check('liste satırı öncelik rozeti basmıyor', !/badge prio/.test(app));
  // 2) Sayfa sayısı: üst yazı kâğıdı GERÇEK yükseklikten ölçülür; ek tahmini yok.
  check('ölü letterPageCount kaldırıldı', !/function letterPageCount\s*\(/.test(app));
  check('üst yazı sayfa sayısı tek kaynaktan', /function refreshLetterStatus\s*\(/.test(app));
  // 3) Yardım metni geçmiş sürümün davranışını BUGÜN gibi anlatmaz.
  //    Yardım EKRANI index.html'de, sürüm notu app.js'tedir; İKİSİ de sınanır
  //    (v2.337'de ilk deneme yalnız app.js düzeltildi, ekran eski cümleyi
  //    göstermeye devam etti — ölçüldü).
  const helpText = read('assets/help-content.js').replace(/<[^>]+>/g, ' ');
  check('yardım metni (app.js) "listede rozet duruyor" demiyor', !/listedeki Öncelik rozeti duruyor/.test(app));
  check('yardım ekranı (index.html) "listede rozet duruyor" demiyor', !/listedeki\s+Öncelik\s+rozeti\s+duruyor/.test(helpText));
  check('öncelik bilgisi detayda gösterilir', /Öncelik: \$\{label\}/.test(app));
  check('yardım geçmişi rozetin taşındığını saklar', /Öncelik rozeti v2\.186'da detayın/.test(read('docs/ARSIV/YARDIM_GECMISI.md')));
  check('yardım geçmişi v2.337 notunu saklar', /Son değişiklikler \(v2\.337\)/.test(read('docs/ARSIV/YARDIM_GECMISI.md')));
}


console.log('\n[2dj] Açılış gecikme şeridi (v2.338)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const css = read('assets/reading-layer.css');
  check('gecikme şeridi HTML\'de', /id="dueNotice"/.test(html));
  check('şerit erişilebilir uyarı (role=alert)', /id="dueNotice"[^>]*role="alert"/.test(html));
  // Renk token'dan gelir; ham hex yazılmaz (koyu/sepya tema).
  const rule = (css.match(/\.due-notice \{[^}]*\}/) || [''])[0];
  check('şerit kuralı var', rule.length > 10);
  check('şerit rengi token', /var\(--red-soft\)/.test(rule) && !/#[0-9a-f]{3,8}/i.test(rule));
  // Sürüm şeridi init sırasında SONRADAN açılır; gecikme şeridi onun altına
  // yerleşmezse üst üste biner (v2.338'de gerçek Chromium'da ÖLÇÜLDÜ).
  check('konum sürüm şeridine göre ölçülür', /function positionDueNotice[\s\S]{0,400}versionNotice[\s\S]{0,200}getBoundingClientRect/.test(app));
  check('sürüm şeridi değişince yeniden konumlanır', /MutationObserver\(positionDueNotice\)/.test(app));
}


console.log('\n[2dk] Tarafsızlık beyanı paneli (v2.341)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const schema = read('assets/schema.js');
  const css = read('assets/reading-layer.css');
  // 1) Panel başlığı artık "ekler" demiyor (ek alanı yok; ekler otomatik).
  const kunyeSummary = (html.match(/id="reportKunyeBox"><summary>([^<]*)<\/summary>/) || [])[1] || '';
  check('panel başlığı ek alanı iddia etmiyor', kunyeSummary.length > 0 && !/ekler/i.test(kunyeSummary), kunyeSummary);
  check('panel başlığı beyanı söyler', /Künye: tarafsızlığı etkileyebilecek hâl beyanı/.test(html));
  // 2) Hazır metin YALNIZ açık eylemle: düğme + kaçış yok (dolu alan ezilmez).
  check('hazır beyan düğmesi var', /data-impartiality-fill/.test(app));
  check('dolu alan sessizce ezilmez', /data-impartiality-fill[\s\S]{0,600}trim\(\)[\s\S]{0,400}showToast/.test(app));
  // 3) Eski taahhüt metni kalmadı; etiket tek kaynaktan.
  check('eski taahhüt yer tutucusu kalktı', !/görüşler tarafsız ve bağımsız/.test(app));
  check('etiket tek kaynaktan', /impartialityHeading: 'TARAFSIZLIĞI ETKİLEYEBİLECEK HÂL BEYANI'/.test(app));
  check('kapak satırı sabit etiket taşımıyor', !/TARAFSIZLIK \/ BAĞIMSIZLIK BEYANI/.test(app));
  // 4) Varsayılan BOŞ: uygulama beyan uydurmaz.
  check('beyan varsayılan boş', /impartiality: ''/.test(schema));
  // 5) Düğme şeridi düzenli (kırpılma değil, satır).
  check('düğme şeridi biçimli', /\.rtech-actions\s*\{[^}]*display:\s*flex/.test(css));
}


console.log('\n[2dl] Varsayılan metinlerim paneli (v2.342)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const css = read('assets/reading-layer.css');
  check('ayarlarda varsayılan konağı var', /id="defaultsHost"/.test(html));
  check('metin alanları tanımlı', /data-default-field/.test(app) && /USER_DEFAULT_FIELDS = TEXT_DEFAULT_ITEMS\.map/.test(app));
  check('depo anahtarı yalnız tarayıcı', /USER_DEFAULTS_KEY = 'akis\.defaults'/.test(app));
  check('uygulama varsayılanını yükle düğmesi', /data-default-load/.test(app));
  check('sıfırlama onay ister', /data-defaults-reset[\s\S]{0,400}askConfirm/.test(app));
  check('beyan varsayılan kapsamında değil', !/USER_DEFAULT_FIELDS = \[[^\]]*impartiality/.test(app));
  check('panel beyanın kapsam dışı olduğunu söyler', /Tarafsızlık beyanı burada yoktur/.test(app));
  check('düzenleyicide varsayılan rozeti', /class="rse-badge"/.test(app) && /\.rse-field \.rse-badge/.test(css));
  check('düzenleyicide varsayılana dön', /data-rse-default-reset/.test(app));
  check('tema değişince panel yeniden çizilir', /renderBehaviorPanel\(\);\s*\n\s*renderAutoPrepPanel\(\);\s*\n\s*renderDefaultsPanel\(\);/.test(app));
}


console.log('\n[2dm] Kayıtlı metinlerim (v2.343)');
{
  const app = read('assets/app.js');
  const css = read('assets/reading-layer.css');
  check('kütüphane düğmeleri var', /data-lib-insert/.test(app) && /data-lib-del/.test(app) && /data-lib-save/.test(app));
  check('kayıt adı alanı var', /data-lib-label/.test(app));
  // Ekleme MEVCUT yazma yolunu kullanır: alana yazar + input olayı (ayrı model yolu yok).
  check('ekleme mevcut alan yolunu kullanır', /data-lib-insert[\s\S]{0,1200}data-rse-field[\s\S]{0,400}dispatchEvent\(new Event\('input'/.test(app));
  check('dolu alan sessizce ezilmez', /data-lib-insert[\s\S]{0,900}askConfirm/.test(app));
  check('silme onay ister', /data-lib-del[\s\S]{0,500}askConfirm/.test(app));
  check('kütüphane dosyaya yazılmaz (persist dışı)', !/persistPayloadFor[\s\S]{0,600}textLibrary/.test(app) && /TEXT_LIBRARY_KEY = 'akis\.textLibrary'/.test(app));
  check('liste düzeni sarar (kırpma yok)', /\.rse-lib-row\s*\{[^}]*flex-wrap:\s*wrap/.test(css) && /\.rse-lib-save\s*\{[^}]*flex-wrap:\s*wrap/.test(css));
  check('panel kapalı başlar', /<details class="rse-lib"/.test(app));
}


console.log('\n[2dn] Tek düzenleme yeri: yöntem/sınırlılık/sonuç (v2.345)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const css = read('assets/reading-layer.css');
  // 1) Çift düzenleme kaldırıldı: İnceleme görünümünde bu alanlar YOK.
  check('İnceleme görünümünde yöntem alanı yok', !/id="methodText"/.test(html));
  check('İnceleme görünümünde sınırlılık alanı yok', !/id="limitationsText"/.test(html));
  check('İnceleme görünümünde sonuç alanı yok', !/id="conclusionText"/.test(html));
  check('eski form okuyucusu bu alanları yazmıyor', !/\$\('#methodText'\)/.test(app) && !/c\.conclusionText = \$\('#conclusionText'\)/.test(app));
  // 2) Yönlendirme (v2.719): Yöntem alt sekmesi kaldırıldı; metinler yalnız
  // Rapor görünümünde düzenlenir. Dosya → Sorular bölümü bunu açıkça söyler.
  check('Yöntem alt sekmesi kaldırıldı', !/data-qtab="method"/.test(html) && !/data-qpane="method"/.test(html));
  check('Dosya/Sorular notu yöntemin yerini söyler', /Yöntem, sınırlılık ve sonuç metinleri Rapor görünümünde düzenlenir/.test(html));
  check('yönlendirme rapor görünümünü açar', /data-open-report-section[\s\S]{0,400}switchView\('report'\)[\s\S]{0,200}setReportEditSection/.test(app));
  // 3) Tek yazma yolu: rapor düzenleyicisi (mevcut testler de bunu korur).
  check('rapor düzenleyicisi tek yol', /data-rse-field/.test(app));
}


console.log('\n[2do] Metin envanteri üreticisi (v2.346)');
{
  const doc = read('docs/METIN_ENVANTERI.md');
  const tool = read('tools/metin-envanteri.mjs');
  const app = read('assets/app.js');
  const ver = (app.match(/const APP_VERSION = '([^']+)'/) || [])[1] || '';
  check('belge var ve boş değil', doc.length > 5000);
  check('[object Object] yok', !doc.includes('[object Object]'));
  check('sürüm APP_VERSION\'dan', ver && doc.includes('v' + ver));
  check('üretici sürümü koddan okuyor', /APP_VERSION/.test(tool) && !/v2\.344/.test(tool));
  check('nesne biçimleyici var', /fmtObject/.test(tool));
  check('gömülü metin taraması var', /literalTexts/.test(tool) && doc.includes('Gömülü metinler'));
  check('gömülü tabloda tür sütunu', /\| Üretici \| Satır \| Tür \|/.test(doc));
  check('kullanılmayan metin ayrımı var', doc.includes('Kullanılmıyor'));
  check('bölümler 1..9', [1,2,3,4,5,6,7,8,9].every((n) => doc.includes('## ' + n + ')')));
  check('danışman listesi düzeltildi', /kullanılan dayanakların künyesi/.test(doc) && !/mevzuat atfı içerir/.test(doc));
}


console.log('\n[2dp] Düzenlenebilir rapor metinleri paneli (v2.348)');
{
  const app = read('assets/app.js');
  const css = read('assets/reading-layer.css');
  const items = (app.match(/\{ key: '[A-Za-z]+', label: '[^']+'/g) || []).length;
  check('panel 15 metin listeler', items >= 15, String(items));
  check('global uyarı var', /bölümü açık olan tüm raporlarda kullanılır/i.test(app));
  check('hukuki metin uyarısı var', /Doğrulanmamış mevzuat maddesi veya standart künyesi eklemeyin/.test(app));
  check('tek metin sıfırlama var', /data-default-reset-one/.test(app));
  check('tarafsızlık textarea değil', !/data-default-field="impartiality"/.test(app));
  check('yer etiketi biçimli', /\.rtech-where\s*\{[^}]*color:/.test(css));
  check('panel iki grup (teknik katlanır)', /Ölçüm ve teknik açıklamalar/.test(app));
}

console.log('\n[2dq] Kompakt yükleme alanı ipucu kontrastı (v2.352)');
{
  // ÖLÇÜM (v2.352, gerçek Chromium + hesaplanan renk): `.upload-zone.compact small`
  // app.css'te HAM HEX (#9aa6b2) taşıyordu. Okuma katmanının `.upload-zone small`
  // token kuralı (0,1,1) bu kuraldan (0,2,1) DAHA ZAYIF olduğu için ezemiyordu:
  // açık temada 2.48:1, sepyada 2.30:1 (AA altı). Metin rengi token olmalı.
  const appCss = read('assets/app.css');
  const layer = read('assets/reading-layer.css');
  const decls = [
    ...(appCss.match(/\.upload-zone\.compact small\s*\{[^}]*\}/g) || []),
    ...(layer.match(/\.upload-zone\.compact small\s*\{[^}]*\}/g) || [])
  ];
  check('kompakt ipucu kuralı bulunur', decls.length > 0, `${decls.length} kural`);
  check(
    'kompakt ipucu token rengi kullanır',
    decls.some((d) => /color:\s*var\(--ink-3\)/.test(d)),
    decls.map((d) => d.slice(0, 70)).join(' | ')
  );
  check(
    'kompakt ipucu ham hex metin rengi taşımaz',
    decls.every((d) => !/(^|[;{\s])color:\s*#[0-9a-f]{3,8}/i.test(d)),
    decls.map((d) => d.slice(0, 70)).join(' | ')
  );
  // Hesaplanan kontrast: token üç temada da AA üstü olmalı (tema tablosu).
  for (const [name, t] of Object.entries(themes)) {
    const onSurface = contrast(t['ink-3'], t.surface);
    const onBg = contrast(t['ink-3'], t.bg);
    const worst = Math.min(onSurface, onBg);
    check(`${name}: kompakt ipucu AA`, worst >= 4.5, `${worst.toFixed(2)}:1`);
  }
}

console.log('\n[2dr] Konu alanları: dava konusu ve inceleme konusu (v2.354)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  check('formda inceleme konusu alanı var', /id="examinationSubject"/.test(html));
  check('etiket ne olduğunu söyler', /İnceleme konusu \(rapor gövdesi\)/.test(html));
  check('dava konusu alanı korunur', /id="subject"/.test(html));
  check('eski belirsiz terim kalktı', !/Görevlendirme \/ inceleme talebi/.test(html));
  check('görevlendirme kapsamı tek terim', /Görevlendirme metni \/ kapsam ve sınırlar/.test(html));
  check('alan forma bağlı (CASE_FIELDS)', /'examinationSubject'/.test(app));
}

console.log('\n[2ds] Çalışma notları çekmecesi (v2.356)');
{
  const html = read('index.html');
  const css = read('assets/reading-layer.css');
  const app = read('assets/app.js');
  const caseSection = html.slice(html.indexOf('id="view-case"'), html.indexOf('id="view-evidence"'));
  check('Dosya sayfasında not defteri düğmesi var', /id="notebookBtn"/.test(caseSection));
  check('not defteri üst şeritten çıktı', !/class="top-actions"[\s\S]{0,1800}id="notebookBtn"/.test(html));
  check('çekmece var', /id="notebookDrawer"/.test(html));
  check('giriş alanı + ekle düğmesi var', /id="notebookInput"/.test(html) && /id="notebookAdd"/.test(html));
  check('listede arama var', /id="notebookSearch"/.test(html));
  check('sınır ekranda yazılı', /rapora ve eklerine girmez/i.test(html));
  check('paket anahtarı var', /id="scopeExcludeNotes"/.test(html));
  check('not defteri CSS kuralı var', /\.nb-item\s*\{/.test(css));
  check('not defteri CSS ham hex taşımaz', !/\.nb-[a-z-]+[^{]*\{[^}]*#[0-9a-f]{3,8}/i.test(css));
  check('not defteri rapora bağlanmamış', !/renderReport[\s\S]{0,400}notebook/i.test(app));
  check('kısayol tanımlı (Alt+N)', /Alt\+N/.test(html));
  // Geri alma veriyi getirir; çekmece listesi de tazelenmeli (v2.356'da ölçüldü).
  check('geri alma not defterini tazeler', /async function undoLast[\s\S]{0,900}renderNotebook\(\)/.test(app));
}

console.log('\n[2dt] Notu bölüme bağlama (v2.358)');
{
  const html = read('index.html');
  const css = read('assets/reading-layer.css');
  const app = read('assets/app.js');
  check('bağlam anahtarı var', /id="notebookAnchor"/.test(html));
  check('bağlam etiketi var', /id="notebookAnchorLabel"/.test(html));
  check('bağlam satırı varsayılan gizli', /id="notebookAnchorRow" hidden/.test(html));
  check('Git düğmesi üretiliyor', /data-nb-goto/.test(app));
  check('bölüm satırında not rozeti var', /data-nb-seg=/.test(app));
  check('rozet sayacı tek kaynak', /notebooksForSegment\(/.test(app));
  check('Git deşifre görünümüne gider', /function notebookGoTo[\s\S]{0,400}switchView\('audio'\)/.test(app));
  check('bağlam stili token kullanır', /\.nb-anchor\s*\{[^}]*var\(--/.test(css));
}

console.log('\n[2du] Rapor özeti girişi düzenlenebilir (v2.359)');
{
  const app = read('assets/app.js');
  check('sabit metin doğrudan basılmıyor', !/REPORT_TEXT\.summaryIntro\b(?!:)/.test(app.replace(/summaryIntro:\s*\n?\s*'[^']*'/, '')));
}

console.log('\n[2dv] Ayarlar sekmeleri + metin penceresi (v2.360/v2.361)');
{
  const html = read('index.html');
  const css = read('assets/reading-layer.css');
  const app = read('assets/app.js');
  check('sekme çubuğu var', /id="settingsTabs"/.test(html));
  check('dört sekme var (Metinler ayrı pencere)', (html.match(/data-settings-tab="/g) || []).length === 4);
  check('bölümler etiketli (appearance/model/assistant/storage)', ['appearance', 'model', 'assistant', 'storage'].every((t) => new RegExp(`data-settings-section="${t}"`).test(html)));
  check('metinler sekmesi kalktı', !/data-settings-section="texts"/.test(html) && !/data-settings-tab="texts"/.test(html));
  const settingsSection = (html.match(/<aside class="drawer" id="settingsDrawer"[\s\S]*?<\/aside>/) || [''])[0];
  const rStart = html.indexOf('id="view-report"');
  const rNext = html.indexOf('<section class="view', rStart + 1);
  const reportSection = html.slice(rStart, rNext > -1 ? rNext : html.length);
  check('Ayarlar’da metin bağlantısı yok', !/id="settingsTextsRow"/.test(settingsSection) && !/id="openTextsBtn"/.test(settingsSection));
  check('metinler penceresi var', /id="textsDialog"/.test(html));
  check('varsayılan metinler pencerede', /id="textsDialog"[\s\S]{0,700}id="defaultsHost"/.test(html));
  check('rapor araç çubuğunda Metinler düğmesi', /id="openTextsBtn"/.test(reportSection));
  check('metin araması var (JS üretir)', /id="defaultsSearch"/.test(app));
  check('metinler katlanır madde', /\.dflt-item/.test(css) && /<details class="dflt-item"/.test(app));
  check('arama yalnız görünürlük süzer', /function filterDefaultsPanel[\s\S]{0,600}el\.hidden = !hit/.test(app));
  check('sekme tercihi saklanır', /akis\.settingsTab/.test(app));
  check('rapor metinleri penceresini açar', /#openTextsBtn'\)\.addEventListener\('click', openTextsDialog\)/.test(app));
  check('sekme stili token kullanır', /\.settings-tab\.is-active\s*\{[^}]*var\(--/.test(css));
}

console.log('\n[2dw] Yazdırma/PDF çok sayfalı çıktı (v2.362)');
{
  // ÖLÇÜM (v2.361, gerçek Chromium `Page.printToPDF`): kâğıt ~13.436 px (~11 A4)
  // ama çıktı **1 sayfa**. Kök: `body`, `.app-shell`, `.main-area`, `#view-report`
  // `height:900px; overflow:hidden` ile kilitliydi; yazdırma CSS'i bunları
  // sıfırlamıyordu. Bu test, yazdırmada hiçbir ata kutunun kırpmadığını denetler.
  const css = read('assets/reading-layer.css');
  const idx = css.indexOf('v2.362');
  const block = idx >= 0 ? css.slice(idx) : '';
  check('yazdırma düzeltme bloğu var (v2.362)', idx >= 0);
  check('yazdırma bloğu @media print içinde', /@media print\s*\{/.test(block));
  check(
    'html/body yüksekliği ve kaydırması sıfırlanır',
    /html,\s*body\s*\{[^}]*height:\s*auto[^}]*overflow:\s*visible/s.test(block)
  );
  check(
    'kabuk (.app-shell) yükseklik dayatmaz',
    /\.app-shell\s*\{[^}]*height:\s*auto[^}]*overflow:\s*visible/s.test(block)
  );
  check(
    '.main-area ekran !important kaydırmasını ezer',
    /\.main-area\s*\{[^}]*overflow:\s*visible\s*!important/s.test(block)
  );
  check('#view-report kırpmaz', /#view-report[^{]*\{[^}]*overflow:\s*visible/s.test(block));
  check(
    'sayfa penceresi yükseklik dayatmaz',
    /\.report-page-window\s*\{[^}]*height:\s*auto\s*!important[^}]*overflow:\s*visible/s.test(block)
  );
  check('kâğıdın transform değeri temizlenir', /#reportPreview[^{]*\{[^}]*transform:\s*none\s*!important/s.test(block));
  check('alt bilgi sabit konumdan çıkar', /\.paper-footer\s*\{[^}]*position:\s*static/s.test(block));
}

console.log('\n[2dx] Kapak sırası + yazdırma üst/alt bilgi (v2.363)');
{
  const html = read('index.html');
  const css = read('assets/reading-layer.css');
  const app = read('assets/app.js');
  const schema = read('assets/schema.js');
  // v2.411 — ayrı kapak başlık bloğu kaldırıldı; künye ilk ön bölüm.
  check('kapak satırları üreticisi yok', !/function coverLines\(c\)/.test(app) && !/coverLine\(/.test(app));
  check('kapak bloğu yok', !/paper-title/.test(app) && !/paper-court/.test(app) && !/paper-family/.test(app) && !/paper-expert\b/.test(app));
  check('ön bölüm yok', /REPORT_FRONT_KEYS = \[\]/.test(schema));
  check('uzmanlık alanı ayrıştırıcı var', /export function expertFieldParts/.test(schema));
  // Tarayıcı yazdırma iskeleti.
  check('yazdırma iskeleti tablosu var', /id="reportPrintChrome"/.test(html));
  check('iskelette thead/tfoot var', /<thead>[\s\S]{0,200}<tfoot>/.test(html));
  check('üst/alt bilgi konakları var', /id="printChromeHdr"/.test(html) && /id="printChromeFtr"/.test(html));
  check('ekranda iskelet gizli', /\.print-chrome > thead,[\s\S]{0,80}\.print-chrome > tfoot \{ display: none; \}/.test(css));
  // v2.410 — üst/alt bilgi akış iskeletinde DEĞİL, @page margin box'larında.
  check('yazdırmada üst bilgi @page kutusunda', /@top-left \{ content: \$\{cssStr\(chrome\.topLeft\)\}/.test(app) && /counter\(page\)/.test(app));
  check('yazdırmada alt bilgi @page kutusunda', /@bottom-right \{ content: "Sayfa " counter\(page\)/.test(app));
  check('akış iskeleti yazdırmada gizli', /\.print-chrome > thead,[\s\S]{0,120}\.print-chrome > tfoot \{ display: none; \}/.test(css));
  check('iskelet render çağrısı bağlı', /renderPrintChrome\(c\);/.test(app));
  // DOCX üst/alt bilgi: iki sütun + sayfa alanları.
  check('DOCX üst bilgi iki sütun tablo', /const chromeTable = \(cells, border\)/.test(app));
  check('DOCX üst sol rapor başlığı', /const chromeHdrLeft = letterMode \|\| preInventoryMode \? .* : chrome\.topLeft;/.test(app));
  check('DOCX üst sağ rapor no', /const chromeHdrRight = preInventoryMode \? 'ÖN ENVANTER' : letterMode \? 'ÜST YAZI' : chrome\.topRight;/.test(app));
  check('DOCX alt sol rapor tarihi', /const chromeFtrLeft = letterMode \|\| preInventoryMode \? chromeExpert : chrome\.bottomLeft;/.test(app));
  check('DOCX alt bilgi PAGE/NUMPAGES', /w:instr="PAGE"[\s\S]{0,200}w:instr="NUMPAGES"/.test(app));
  check('eski birleşik üst bilgi kalktı', !/BİLİRKİŞİ RAPORU\s+\|\s+UZMANLIK ALANI/.test(app));
}

console.log('\n[2dy] DOCX uyumluluk ayarları (v2.364)');
{
  const app = read('assets/app.js');
  check('settings.xml yazılır', /w\.file\(\s*'settings\.xml'/.test(app));
  check(
    'içerik türü kaydı var',
    /PartName="\/word\/settings\.xml" ContentType="application\/vnd\.openxmlformats-officedocument\.wordprocessingml\.settings\+xml"/.test(app)
  );
  check(
    'ilişki kaydı var (rId4 settings)',
    /Id="rId4" Type="http:\/\/schemas\.openxmlformats\.org\/officeDocument\/2006\/relationships\/settings" Target="settings\.xml"/.test(app)
  );
  check('uyumluluk modu 15', /w:name="compatibilityMode"[^>]*w:val="15"/.test(app));
  check('belge dili tr-TR', /w:themeFontLang w:val="tr-TR"/.test(app));
  // `w:updateFields` Word'de gereksiz uyarı üretir; kullanılmaz.
  check('updateFields kullanılmaz', !/<w:updateFields/.test(app));
}

console.log('\n[2dz] Rapor ayarları sekmeleri + tek alan yeri (v2.365)');
{
  const html = read('index.html');
  const css = read('assets/reading-layer.css');
  const app = read('assets/app.js');
  check('sekme çubuğu var', /id="reportSideTabs"/.test(html));
  check('dört sekme var (Ekler kaldırıldı)', (html.match(/data-rside-tab="/g) || []).length === 4);
  check('dört panel var (Ekler kaldırıldı)', (html.match(/data-rside-section="/g) || []).length === 4);
  check('sütun paneli (açık) başlar', /id="reportColumnsBox"[^>]*\bopen\b/.test(html) && /Sütun başlıkları · genişlik · sıra/.test(html));
  check('sütun aç/kapat bölüm çekmecesine yönlendirir', /Bölüm ayarları/.test(app) && /Sütun aç\/kapat artık/.test(app));
  check('iskelette alan listesi kalmadı', !/frontFieldsHtml/.test(app) && !/rsec-fields/.test(app));
  check('sekme durumu saklanır', /akis\.reportSideTab/.test(app) && /function applyReportSideTab/.test(app));
  check('render sırasında sekme uygulanır', /applyReportSideTab\(reportSideTabPref\(\)\)/.test(app));
  check('kâğıt tek sütun (bölüm çekmecesi)', /grid-template-columns: minmax\(0, 1fr\);/.test(css));
  check('mod sütun değiştirmez', !/#reportWorkspace\[data-mode="edit"\]\s*\{[^}]*grid-template-columns/.test(css));
  check('düzenleyici çekmece (v2.368)', /#reportSectionEditor\.drawer/.test(css));
  check('sekme stili token kullanır', /\.rside-tab\.is-active \{[^}]*var\(--accent/.test(css));
}

console.log('\n[2ea] İskelet gezinme + dar ekranda katlanır iskelet (v2.366)');
{
  const html = read('index.html');
  const css = read('assets/reading-layer.css');
  const app = read('assets/app.js');
  check('satır anahtarı taşır', /data-rsec-key="\$\{esc\(key\)\}"/.test(app));
  check('başlık gezinme düğmesi', /class="rsec-go" data-report-goto=/.test(app));
  check('düzenleme sırasında düğme yok', /const inner = editing/.test(app));
  check('bölüme git fonksiyonu', /function goToReportSection\(key\)/.test(app));
  check('belge kaydırma mutlak', /function scrollReportToKey\(key\)/.test(app));
  check('iskelet kaydırma mutlak', /function scrollSkeletonToKey\(key\)/.test(app));
  const nav = app.slice(app.indexOf('function scrollReportToKey'), app.indexOf('// ---- Rapor bölüm görünürlüğü'));
  check('gezinmede scrollIntoView yok', nav.length > 0 && !/scrollIntoView/.test(nav));
  check('bölüm listesi her genişlikte çekmece', /#reportSectionsBox\.drawer \{[\s\S]{0,260}position: fixed/.test(css));
  check('Bölümler düğmesi HTML\'de', /id="reportOutlineBtn"/.test(html));
  check('düğme ≤900 görünür', /\.report-outline-btn \{ display: inline-flex; align-items: center; \}/.test(css));
  check('aç/kapa işleyicisi', /#reportOutlineBtn'\)\?\.addEventListener\('click'/.test(app));
  check('seçimde iskelet tazelenir', /scrollSkeletonToKey\(b\.dataset\.reportKey\)/.test(app));
}

console.log('\n[2eb] Araç çubuğu sadeleşmesi + F kısayolu (v2.367)');
{
  const html = read('index.html');
  const css = read('assets/reading-layer.css');
  const app = read('assets/app.js');
  check('tek teslim düğmesi var', /id="deliveryOpenBtn"/.test(html) && !/id="reportOutputBtn"/.test(html));
  const outDlg = (html.match(/<dialog id="deliveryDialog"[\s\S]*?<\/dialog>/) || [''])[0];
  check('teslim penceresi var', /id="deliveryDialog"/.test(html) && !/id="outputDialog"/.test(html));
  check('belge seti + tek ZIP pencerede', /id="deliveryDocs"/.test(outDlg) && /id="deliveryZipBtn"/.test(outDlg));
  check('UYAP alındısı + kontrol pencerede', /id="uyapAt"/.test(outDlg) && /id="deliveryChecklist"/.test(outDlg));
  check('bireysel çıktı kalmadı', !/downloadUdfBtn/.test(html) && !/downloadDocxBtn/.test(html) && !/reportPrintBtn2/.test(html));
  check('teslim penceresi geniş', /\.delivery-dialog \{ width: min\(1040px/.test(css));
  check('teslim penceresi iki sütun', /\.delivery-grid \{[\s\S]{0,120}grid-template-columns: minmax\(0, 1\.35fr\)/.test(css));
  check('teslim kontrolü ayrı sütun', /\.delivery-check \{[\s\S]{0,80}border-left/.test(css));
  check('pencere kapatma düğmesi', /#closeDelivery'\)\?\.addEventListener\('click', closeDeliveryDialog\)/.test(app));
  check('durum ayrıntısı dar ekranda gizli', /\.report-status-detail \{ display: none; \}/.test(css));
  check('kontrol çipi kaldırıldı', !/reportCheckChip/.test(app) && !/reportCheckChip/.test(html));
  check('sayfa sayısı yaklaşık', /≈\$\{pages\} sayfa/.test(app));
  check('F rapor tam ekran', /setReportFull\(!document\.body\.classList\.contains\('report-full'\)\)/.test(app));
  check('iskelet grid izi daraltıldı', /\.report-skeleton \.report-sections,[\s\S]{0,80}grid-template-columns: minmax\(0, 1fr\)/.test(css));
}

console.log('\n[2ec] Sağ çekmece + stage bar kaldırıldı (v2.368)');
{
  const html = read('index.html');
  const css = read('assets/reading-layer.css');
  const app = read('assets/app.js');
  check('sağ panel çekmece', /class="report-side drawer" id="reportSide"/.test(html));
  check('düzenleyici çekmece', /class="report-editor drawer" id="reportSectionEditor"/.test(html));
  check('çekmece kapatma düğmesi', /id="closeReportSettings"/.test(html));
  check('ayarlar düğmesi', /id="reportSettingsBtn"/.test(html));
  check('çekmece karartması', /id="reportDrawerBackdrop"/.test(html));
  check('stage bar kaldırıldı', !/report-stage-bar/.test(html));
  const fieldsPanel = (html.match(/data-rside-section="fields"[\s\S]*?data-rside-section="format"/) || [''])[0];
  const formatPanel = (html.match(/data-rside-section="format"[\s\S]*?data-rside-section="revision"/) || [''])[0];
  check(
    'okuma metni ayarları bölüm düzenleyicide (Alanlar dışında)',
    !/id="reportReadingBox"/.test(fieldsPanel) && !/id="reportContentBox"/.test(html) && /data-reading-style/.test(read('assets/app.js')) && /readingText: \[/.test(read('assets/schema.js'))
  );
  check(
    'görünüm anahtarları Biçim sekmesinde',
    /id="reportViewBox"/.test(formatPanel) && /id="reportContinuousToggle"/.test(formatPanel) && /id="reportPageCount"/.test(formatPanel)
  );
  check('grid tek sütun', /grid-template-columns: minmax\(0, 1fr\);/.test(css));
  check(
    'çekmece sabit konum',
    /#reportSide\.drawer,[\s\S]{0,80}#reportSectionEditor\.drawer \{[\s\S]{0,260}position:\s*fixed/.test(css)
  );
  check('çekmece aç/kapa', /function setReportSettings\(open\)/.test(app) && /function setReportEditor\(open(?:, openerArg)?\)/.test(app));
  check('Esc çekmeceyi kapatır', /setReportSettings\(false\);\n        return;/.test(app));
  check('karartma kapatır', /#reportDrawerBackdrop'\)\?\.addEventListener\('click'/.test(app));
  check('yazdırmada çekmece gizli', /#reportSide\.drawer,[\s\S]{0,120}#reportDrawerBackdrop \{ display: none !important; \}/.test(css));
}


console.log('\n[2el] Rapor sayfa akışı: İÇİNDEKİLER + başlık/giriş/tablo birlikte (v2.383)');
{
  const app = read('assets/app.js');
  const css = read('assets/reading-layer.css');
  // KULLANICI BULGUSU (DOCX): İÇİNDEKİLER özetle birleşip 3 madde sonraki
  // sayfaya taşıyordu; başlık+giriş bir sayfada, tablo sonrakinde kalıyordu.
  check('DOCX: envanter girişi tabloyla kalır (keep)', /wP\(withRecordNameNote\(REPORT_TEXT\.fileInventoryIntro, c\), \{ keep: true \}\)/.test(app));
  check('DOCX: edinme girişi tabloyla kalır (keep)', /wP\(REPORT_TEXT\.acqIntro, \{ keep: true \}\)/.test(app));
  check('yazdırmada giriş+tablo birlikte', /\.report-paper \.paper-section > p:first-of-type \{ break-after: avoid;/.test(css));
  // Okuma metni kontrol durumu (v2.383): onaysız metin çıplak görünmez.
  check('okuma metni durum etiketi tek kaynak', /function readingStatusLabel\(s\)/.test(app));
  check('okuma metni durumu başlıkta', /· \$\{g\.status\}/.test(app));
  check('grup kontrol durumuna göre ayrılır', /cur\.speaker === spk && cur\.status === st/.test(app));
  check('kısa kayıt adı rapor tablosunda', /function speakerReportRows\(c\)/.test(app) && /function speakerRecordLegend\(c\)/.test(app));
}

console.log('\n[2em] Belge akışı: kısa bölümler akar, tablo notu tabloyla kalır (v2.384)');
{
  const app = read('assets/app.js');
  // KULLANICI BULGUSU: "tek paragraf kalan sayfa" + "son iki satır tek başına".
  check('zorunlu sayfa sonu yalnız s5/s6', /REPORT_PAGE_BREAK_KEYS = new Set\(\['findings', 'conclusion'\]\)/.test(app));
  check('s1–s4 zorunlu sayfa sonu DEĞİL', !/REPORT_PAGE_BREAK_KEYS = new Set\(\['assignment'/.test(app));
  check('tutanak zorunlu sayfa sonu DEĞİL', !/REPORT_PAGE_BREAK_KEYS = new Set\(\[[^\]]*handoverRecord/.test(app));
  check('paragraf bölünmez (keepLines)', /keepLines = false/.test(app) && /<w:keepLines\/>/.test(app));
  check('tablo son satırı nota bağlanır (keepLast)', /keepLast = false/.test(app) && /keep: keepLast && !isHead/.test(app));
  check('envanter notu tabloya bağlı', /recordBlockXml\(c, 'fileInventory', \{ noteAfter: true \}\)/.test(app));
  check('kanıt tablosu kısa durum + not', /function reviewTableText\(s\)/.test(app) && /function ambiguousTableModel\(m, format = null\)/.test(app));
  // v2.393: genişlikler tek ağırlık modelinden; metin sütunu en ağır.
  const schemaW = read('assets/schema.js');
  check(
    'kanıt tablosu sütunları dengeli (metin en ağır)',
    /segments: \{ segmentNo: \d+, time: \d+, parentRow: \d+, speakerCode: \d+, speakerLabel: \d+, personCode: \d+, personLabel: \d+, text: 30,/.test(schemaW) && /reportTableColumns\(c, 'segments'/.test(app)
  );
}

console.log('\n[2en] Her kayıt yeni sayfadan; DOCX XML doğrulanır (v2.385)');
{
  const app = read('assets/app.js');
  // KULLANICI BULGUSU: ikinci kaydın deşifre tablosu sayfa dibinde başlayınca
  // LibreOffice satırları düşürdü. Kayıt başlığı yeni sayfadan başlar.
  check('kayıt başlığı yeni sayfadan', /if \(!c\.__annexDoc && rendered > 0\) out \+= pageBreakPara;/.test(app));
  check('DOCX XML yazılmadan doğrulanır', /DOCX XML yapısı doğrulanamadı; çıktı oluşturulmadı/.test(app));
  check('kontrol karakterleri atılır (xesc)', /u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F/.test(app));
  check('UDF kayıt tablosu korunur (ek sayfa sonu yok)', !/if \(!compact && i > 0\) el\.push\(pageBreak\(\)\)/.test(app));
}

console.log('\n[2ep] Kurumsal belge tasarımı: üst/alt bilgi, künye, tema (v2.386)');
{
  const app = read('assets/app.js');
  const css = read('assets/reading-layer.css');
  // ÜST/ALT BİLGİ: gerçek sayfa kenarı (@page margin box). Uydurma numara yok.
  check('@page üst-sol rapor başlığı', /@top-left \{ content: \$\{cssStr\(chrome\.topLeft\)\}/.test(app));
  check('@page üst-sağ rapor no', /@top-right \{ content: \$\{cssStr\(chrome\.topRight\)\}/.test(app));
  check('@page alt-sol rapor tarihi', /@bottom-left \{ content: \$\{cssStr\(chrome\.bottomLeft\)\}/.test(app));
  check('@page alt-sağ gerçek sayfa', /@bottom-right \{ content: "Sayfa " counter\(page\) " \/ " counter\(pages\)/.test(app));
  check('dört köşe tek kaynaktan (reportChrome)', /function reportChrome\(c\)/.test(app) && /chromeReportNoLabel/.test(app) && /chromeReportDateLabel/.test(app));
  check('üst/alt bilgide Dosya No yok', !/@top-left \{ content: \$\{cssStr\(fileNo\)\}/.test(app));
  check('alt bilgide uzmanlık alanı yok', !/@bottom-left \{ content: \$\{cssStr\(expert\)\}/.test(app));
  check('üst/alt bilgi 8–9 pt koyu gri', /font: 9pt \$\{fontCss\}; color: #595959/.test(app) && /font: 8pt \$\{fontCss\}; color: #595959/.test(app));
  check('ince ayırıcı çizgi', /border-bottom: 0\.5pt solid #BFC7CF/.test(app));
  const pageBlock = (app.match(/@page \{ size: A4[\s\S]{0,900}/) || [''])[0];
  check('üst/alt bilgide ürün adı/sürüm yok', !/AKİS|APP_VERSION/.test(pageBlock));
  // KÜNYE: iki sütunlu sade grid; dikey bölme/renkli hücre yok.
  check('künye sade grid', /\.report-paper \.kunye-row \{[\s\S]{0,180}grid-template-columns/.test(css));
  check('künye uzun alan tam genişlik', /\.kunye-row\.kunye-wide \{ grid-template-columns: 1fr/.test(css));
  check('künye etiketi token rengi', /\.kunye-label \{[^}]*var\(--paper-muted\)/.test(css));
  check('künyede gölge/kart yok', !/\.paper-kunye[^{]*\{[^}]*(box-shadow|border-radius|background)/.test(css));
  // TABLO TEMASI: nötr varsayılan; koyu mavi yalnız klasik tercihte.
  check('nötr tablo başlığı açık gri', /\[data-table-theme="neutral"\] \.paper-table th \{[^}]*background: var\(--paper-band\)/.test(css));
  check('nötr tablo koyu mavi dolgu kullanmaz', /\[data-table-theme="neutral"\] \.paper-table th \{[^}]*color: var\(--paper-ink\)/.test(css));
  // KAPAK kaldırıldı (v2.411); tasarım tercihleri duruyor.
  check('kapak başlık sınıfları yok', !/paper-court/.test(app) && !/paper-type/.test(app));
  check('tablo teması panelde', /data-fmt-theme/.test(app));
  check('tablo teması kalıcı', /tableTheme: tableTheme \? tableTheme\.value : undefined/.test(app));
}
console.log('\n[2em] Bölüm arşivi (v2.389)');
{
  const app = read('assets/app.js');
  const schema = read('assets/schema.js');
  const layer = read('assets/reading-layer.css');
  check(
    'şemada arşiv alanı',
    /archived: \{\}/.test(schema) &&
      /export function normalizeReportArchived/.test(schema) &&
      /export function reportSectionArchived/.test(schema) &&
      /export const DEFAULT_ARCHIVED_SECTIONS/.test(schema)
  );
  check('arşiv her koşulda kapalı', /if \(reportSectionArchived\(c, (?:key|k)\)\) return false;/.test(app));
  check('arşiv profille açılmaz', /normalizeReportArchived\(c\.report\.archived\)\)\) c\.report\.sections\[k\] = false;/.test(app));
  check('arşiv revizyona girer', /archived: normalizeReportArchived\(r\.archived\)/.test(app));
  check('arşivli bölüm listeden çıkar', /if \(reportSectionArchived\(c, key\)\) continue;/.test(app));
  check('düzenleyicide arşive al', /data-rse-archive=/.test(app));
  check(
    'arşive al düğmesi CLICK ile (change değil)',
    /#reportSectionEditorFields'\)\?\.addEventListener\('click', async \(e\) => \{[\s\S]{0,1200}data-rse-archive/.test(app)
  );
  check('arşiv paneli + geri al', /data-report-unarchive=/.test(app) && /id="reportArchive"/.test(app));
  check('önerilen arşiv düğmesi', /data-report-archive-default=/.test(app) && /DEFAULT_ARCHIVED_SECTIONS\.length/.test(app));
  check('üst yazı ekinde arşiv seçilemez', /!reportSectionArchived\(c, k\)/.test(app));
  check('arşiv paneli CSS', /\.rsec-archive \{/.test(layer) && /\.rsec-archive-row \{/.test(layer));
  check('eski kilit UI kaldırıldı', !/rsec-never/.test(app) && !/rsec-never/.test(layer) && !/data-rse-exclude/.test(app));
  check('veri silinmez metni', /Veri SİLİNMEDİ/.test(app) || /veri SİLİNMEDİ/.test(app));
}
console.log('\n[2en] Bilirkişi unvanı (v2.391)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const schema = read('assets/schema.js');
  check('dosya formunda unvan alanı', /id="expertTitle"/.test(html) && /'expertTitle'/.test(app));
  check('şemada unvan alanı (boş = varsayılan)', /title: ''/.test(schema) && /defaultTitle: 'Bilirkişi'/.test(app));
  check('düz alan eşlemesi', /\['expertTitle', 'expert', 'title'\]/.test(app));
  check('raporda unvan kullanılır', /expertTitle \|\| REPORT_TEXT\.defaultTitle/.test(app));
  check('üst yazı unvanı dosyadan', /expertTitle \|\| LETTER_TEXT\.signerTitle/.test(app));
  check('üst yazı alanı unvanı gösterir', /placeholder: m\.signerTitle/.test(app));
}
console.log('\n[2eo] Rapor alanları: eksik 7 tablo (v2.392)');
{
  const schema = read('assets/schema.js');
  const app = read('assets/app.js');
  const tables = ['physicalItems', 'custodyLog', 'notationKey', 'embedded', 'integrity'];
  for (const t of tables) {
    check(`şema: ${t} sütun tanımı`, new RegExp(`${t}: \\[`).test(schema));
    check(`şema: ${t} görünen adı`, new RegExp(`${t}: '[^']+'`).test(schema));
  }
  check('blok süzgeci fonksiyonu', /function recordTableCols\(/.test(app));
  check('blok tabloları süzülür', /recordTableCols\(c, (t|sub|b)\)/.test(app));
  check('teslim materyalleri sütunlu', /columns: 'physicalItems'/.test(app));
  check('işlem günlüğü sütunlu', /columns: 'custodyLog'/.test(app));
  check('gösterim anahtarı sütunlu', /columns: 'notationKey'/.test(app));
  check(
    'gömülü/bütünlük üç çıktıda süzülür',
    ['embedded', 'integrity'].every((t) => (app.match(new RegExp(`reportTableColumns\\(c, '${t}'`, 'g')) || []).length >= 3)
  );
}
console.log('\n[2ep] Sütun genişliği tek model (v2.393)');
{
  const schema = read('assets/schema.js');
  const app = read('assets/app.js');
  check('şema: ağırlık tablosu', /export const REPORT_COLUMN_WEIGHTS = \{/.test(schema));
  check('şema: ağırlık → genişlik yardımcısı', /export function reportColumnWidths\(/.test(schema));
  check('şema: içerik uyarlamalı genişlik', /export function reportColumnWidthsFor\(/.test(schema) && /REPORT_TIME_COLUMNS/.test(schema));
  check('her tablonun ağırlığı var', /speakers: \{ code:/.test(schema) && /integrity: \{ name:/.test(schema) && /custodyLog: \{/.test(schema));
  check('app: tek modelden türetir', /REPORT_COLUMN_WEIGHTS\[table\]\s*\? reportColumnWidthsFor\(table, modelKeys, modelRows, 1000, fontKey\)/.test(app));
  check('app: zaman sütunu içeriğe oturur', /fit-time/.test(app) && /nowrap/.test(app));
  check('bölüm no varsayılan kapalı sütun', /segments: \['segmentNo', 'parentRow'\]/.test(schema) && /segmentNo: 'NO'/.test(schema) && /function segmentNoLabel\(/.test(schema));
  // v2.762 — Sütun sırası/başlığı paneli ve Bulgular kısayolu görünür.
  check('sütun sırası sıfırlama var', /data-rcol-order-reset/.test(js) && /data-rcol-all-reset/.test(js));
  check('Bulgular ayarı kısayolu var', /data-open-findings-settings/.test(js) && /data-open-findings-settings/.test(read('index.html')));
  check('eksik inceleme uyarısı gidilebilir', /firstUnreviewedTarget/.test(js) && /data-jump-unreviewed/.test(js));
  check('rapor ayarları sekmesi Sütunlar', /data-rside-tab="fields"[^>]*>Sütunlar</.test(read('index.html')));
  check('app: HTML colgroup', /function paperTable\(/.test(app) && /<colgroup>/.test(app));
  check('app: UDF columnSpans 510 ölçeği', /\(w \* 510\) \/ sum/.test(app));
  // Eski elle yazılmış DOCX/UDF genişlik dizileri KALDIRILDI (tek model).
  check('elle DOCX genişlik dizisi kalmadı', !/\[650, 1150, 1100, 1100, 1250, 1150, 1250, 2556\]/.test(app));
  check('elle UDF genişlik dizisi kalmadı', !/\[35, 58, 55, 58, 56, 56, 66, 126\]/.test(app));
}
console.log('\n[2eq] Çoklu bölüm eki (v2.394)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const schema = read('assets/schema.js');
  const layer = read('assets/reading-layer.css');
  check('grup penceresi var', /id="annexGroupDialog"/.test(html));
  check('grup adı alanı + öneri listesi', /id="annexGroupName"/.test(html) && /id="annexGroupNames"/.test(html));
  check('bölüm seçimi kutusu var', /id="annexGroupSections"/.test(html));
  check('oluştur/vazgeç düğmeleri', /id="annexGroupOk"/.test(html) && /id="annexGroupCancel"/.test(html));
  check('öneri adlar (grup dili)', /Kapsam ve Yöntem/.test(html) && /Delil ve Köken/.test(html) && /Tutanak ve Kayıtlar/.test(html));
  check('varsayılan gruplar düğmesi', /data-letter-default-groups/.test(html));
  check('bölüm tooltip grup önerisi', /Önerilen grup:/.test(app));
  check('varsayılan gruplar fonksiyonu', /function defaultSectionAnnexGroups\(/.test(app) && /function defaultLetterAnnexes\(/.test(app));
  check('yeni dosyada varsayılan grup yok (EK-1)', /c\.letterAnnexes = \[\{ id: 'la1', kind: 'report' \}\]/.test(app));
  check('otomatik Teknik Bilgiler kümesi kaldırıldı', !/LETTER_ANNEX_DEFAULT_SECTIONS/.test(app));
  check('çoklu ek: ekleme fonksiyonu async', /async function addLetterAnnex\(/.test(app));
  check('çoklu ek: grup sorar', /function askAnnexGroup\(/.test(app) && /await askAnnexGroup\(c\)/.test(app));
  check('tek sahip yardımcısı şemada', /export function letterSectionOwner\(/.test(schema));
  check('tek sahip app kullanır', /letterSectionOwner\(/.test(app) && /removeSectionsFromLetterAnnexes\(/.test(app));
  check('EK-1 rapor adı EK-01', /function reportFileNameBase\(/.test(app) && /EK-01_Bilirkisi_Raporu_/.test(app));
  check('grup listesi kaydırılır', /#annexGroupSections \{[^}]*max-height/.test(layer));
}
console.log('\n[2dj] Belgeler ve Teslim penceresi (v2.405)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  for (const id of ['deliveryDialog', 'deliveryOpenBtn', 'deliveryZipBtn', 'deliveryDocs', 'uyapAt', 'uyapPortalNo', 'signedUdfFile', 'signedUdfClear', 'deliveryChecklist', 'closeDelivery']) {
    check(`#${id} var`, new RegExp(`id="${id}"`).test(html));
  }
  check('belge seçimi kutuları', /data-delivery-doc=/.test(app));
  check('belge seti tek kaynak', /function deliveryDocuments\(/.test(app));
  check('paket manifesti yazılır', /zip\.file\('manifest\.json'/.test(app) && /MANIFEST\.sha256/.test(app));
  check('manifest saf üretici', /function packageManifestFor\(/.test(app));
  check('manifest kendi özetiyle mühürlenir', /manifestSumLine\(manifestHash\)/.test(app));
  check('durum sembolleri tek kaynak', /function deliveryStateSymbol\(/.test(app));
  check('otomatik denetim ifadesi kaldırıldı', !/otomatik denetimdir/.test(app));
  check('teslim penceresi kaydırılır', /\.delivery-dialog \.dialog-body \{[^}]*overflow-y: auto/.test(layer));
  check('teslim listesi punto token', /\.delivery-doc \{[^}]*font-size: var\(--fs-/.test(layer));
  check('teslim tablosu sarar', /\.delivery-table th,[\s\S]{0,160}overflow-wrap: anywhere/.test(layer));
  const delRules = layer.split('\n').filter((l) => /^\.delivery-|^\.dl-chip\.is-(bad|info)/.test(l)).join('\n');
  check('teslim kurallarında ham hex yok', !/#[0-9a-fA-F]{3,8}\b/.test(delRules));
  check('teslim kurallarında ellipsis yok', !/text-overflow: ellipsis/.test(delRules));
}
console.log('\n[2dk] Gizlilik ve çıktı kimliği (v2.406)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  check('kayıt takma adı üreticisi', /function reportRecordName\(/.test(app) && /KAYIT-\$\{String\(i \+ 1\)\.padStart\(2, '0'\)\}/.test(app));
  check('raporda takma ad varsayılan', /return !\(c && c\.report && c\.report\.anonRecords === false\)/.test(app));
  check('takma ad biçim seçeneği', /data-fmt-anon/.test(app) && /KAYIT-01 \(özgün ad gizli\)/.test(app));
  check('ASCII dosya adı', app.includes(".replace(/İ/g, 'I')") && app.includes('replace(/[^\\w\\-.]+/g'));
  check('PDF başlığı nötr', /function neutralDocumentTitle\(/.test(app) && /Bilirkişi Raporu – Dosya No:/.test(app));
  check('başlık rapor/üst yazıda uygulanır', /function renderReport\(\)[\s\S]{0,700}applyDocumentTitle\(c\)/.test(app) && /function renderLetter\(\)[\s\S]{0,200}applyDocumentTitle\(c\)/.test(app));
  check('yazdırmada nötr başlık', /beforeprint[\s\S]{0,160}applyDocumentTitle/.test(app));
  check('belgeler manifesti ürün sürümü taşımaz', /manifestVersion: 2/.test(app) && !/schema: 'akis\.documents\.v2'[\s\S]{0,200}appVersion: APP_VERSION/.test(app));
  check('paket manifesti eşleme taşır', /alias: `KAYIT-\$\{String\(i \+ 1\)\.padStart\(2, '0'\)\}`/.test(app));
}
console.log('\n[2dl] Doğrulama özeti (v2.416)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const layer = read('assets/reading-layer.css');
  const help = read('assets/help-content.js');
  check('kart HTML içinde', /id="verificationSummary"/.test(html));
  check('kart Kontrol sekmesinde', /data-rside-section="check"[\s\S]{0,400}id="verificationSummary"/.test(html));
  check('özet üreticisi var', /function verificationSummary\(/.test(app) && /function verificationSummaryHtml\(/.test(app));
  check('render bağlı', /function renderReportReadiness[\s\S]{0,200}renderVerificationSummary\(c\)/.test(app));
  check('bölüme git bağlı', /data-verify-material=/.test(app) && /function jumpToVerificationSegment\(/.test(app));
  check('kart token kullanır', /\.verify-card\s*\{[^}]*var\(--surface-2\)/.test(layer) && /\.verify-chip\s*\{[^}]*var\(--line\)/.test(layer));
  check('kartta ham hex yok', !/\.verify-[a-z-]+\s*\{[^}]*#[0-9a-fA-F]{3,8}/.test(layer));
  check('kartta kırpma yok', !/\.verify-[a-z-]+\s*\{[^}]*overflow:\s*hidden/.test(layer));
  const txt = (app.match(/const VERIFICATION_TEXT = \{[\s\S]*?\n\};/) || [''])[0];
  check('özet metninde yasaklı sözcük yok', txt.length > 100 && !/ASR|WER|doğruluk|hata oranı|puan|model/i.test(txt));
  check('yardım konusu var', /<h3>Doğrulama özeti<\/h3>/.test(help));
  const helpSec = (help.match(/<h3>Doğrulama özeti<\/h3>[\s\S]*?<\/p>/) || [''])[0];
  check('yardım metninde yasaklı sözcük yok', helpSec.length > 50 && !/ASR|WER|doğruluk|hata oranı|puan|model/i.test(helpSec));
}
console.log('\n[2dm] Çözümleme sonrası otomatik hazırlık (v2.417)');
{
  const html = read('index.html');
  const app = read('assets/app.js');
  const help = read('assets/help-content.js');
  check('otomatik ölçüm anahtarı var', /id="autoMeasureToggle"/.test(html));
  check('gömülü otomatik anahtarı var', /id="autoEmbeddedToggle"/.test(html));
  check('ön-atama anahtarı var', /id="autoSpeakerToggle"/.test(html));
  check('otomatik ölçüm üreteci var', /function autoMeasureMaterial\(/.test(app) && /function computeLevelsFromChannels\(/.test(app) && /function computePitchForSpeaker\(/.test(app));
  check('tercih üreteci var', /function autoMeasurePref\(/.test(app) && /function autoEmbeddedPref\(/.test(app) && /function autoSpeakersPref\(/.test(app));
  check('panel yeniden çizilir', /function renderAutoPrepPanel\(/.test(app) && /renderAutoPrepPanel\(\);/.test(app));
  check('çözümleme sonrası kanca var', /Otomatik ölçüm başarısız[\s\S]{0,200}autoMeasureMaterial/.test(app) || /autoMeasurePref\(\)[\s\S]{0,200}autoMeasureMaterial\(m\)/.test(app));
  check('hazırlık maddeleri var', /'Seviye ölçümü yapılmadı'/.test(app) && /'Gömülü bilgiler rapora dahil edilmedi'/.test(app));
  check('gömülü dahil et eylemi var', /action === 'embedInclude'/.test(app));
  check('yardım konusu var', /<h3>Çözümleme sonrası otomatik hazırlık<\/h3>/.test(help));
}

console.log('\n[2dn] Rapor araç çubuğu grupları (v2.505)');
{
  const shell = read('assets/shell.css');
  const html = read('index.html');
  check('grup kabı var', /class="report-toolbar-groups"/.test(html));
  check('grup başlığı görünür', /\.report-group-label\s*\{[^}]*text-transform:\s*uppercase/.test(shell));
  check('gruplar arasında ayırıcı', /\.report-group\s*\{[^}]*border-left:\s*1px solid var\(--line\)/.test(shell));
  check(
    'dar ekranda gruplar alt alta',
    /@media \(max-width: 900px\)[\s\S]{0,400}\.report-toolbar-groups\s*\{[^}]*flex-direction:\s*column/.test(shell)
  );
  check('belge eylemleri gizlenebilir', /\.report-doc-actions\[hidden\]\s*\{[^}]*display:\s*none/.test(shell));
  check('Rehber ray başlığı CSS', /\.rail-nav \.rail-caption\s*\{/.test(shell));
}

console.log('\n[2do] Dar ekran kabuğu ve odak halkası (v2.508)');
{
  const layer = read('assets/reading-layer.css');
  const versionRule = (layer.match(/\.rail \.version:focus-visible\s*\{[^}]*\}/) || [''])[0];
  check(
    'sürüm düğmesinde görünür odak halkası',
    /outline:\s*2px solid|box-shadow:\s*var\(--focus-ring\)/.test(versionRule),
    versionRule ? versionRule.split('\n').slice(-4).join(' ') : 'kural bulunamadı'
  );
  const marker = layer.indexOf('v2.508 — Dar ekran kabuğu');
  const mobile = marker > -1 ? layer.slice(marker, marker + 2200) : '';
  check('dar ekran kabuk bloğu var', marker > -1);
  check(
    'üst şerit dar ekranda sarar',
    /\.top-left\s*\{[^}]*flex-wrap:\s*wrap/.test(mobile) && /\.top-title h1\s*\{[^}]*white-space:\s*normal/.test(mobile)
  );
  check(
    'ray düğmeleri dar ekranda sığar',
    /\.rail \.nav-item\s*\{[^}]*width:\s*40px/.test(mobile) && /\.rail-btn\s*\{[^}]*width:\s*30px/.test(mobile)
  );
  check('ray navigasyonu yatay kaydırma güvenliği taşır', /\.rail-nav\s*\{[^}]*overflow-x:\s*auto/.test(mobile));
}

console.log('\n[2dp] Form yerleşimi ve dar ekran (v2.509)');
{
  const layer = read('assets/reading-layer.css');
  const marker = layer.indexOf('v2.509 — Form yerleşimi');
  const block = marker > -1 ? layer.slice(marker, marker + 1600) : '';
  check('form yerleşim bloğu var', marker > -1);
  check(
    'dar ekranda ekip alanları tek sütun',
    /@media \(max-width: 640px\)[\s\S]{0,500}#teamList \.team-card \.seg-row2\s*\{[^}]*grid-template-columns:\s*1fr/.test(block)
  );
  check(
    'ekip alanları taşmaz',
    /#teamList \.seg-field\s*\{[^}]*min-width:\s*0/.test(block) && /#teamList select,[\s\S]{0,80}max-width:\s*100%/.test(block)
  );
  check(
    'Dosya formu dar ekranda tek sütun',
    /#view-case \.seg-row2\s*\{[^}]*grid-template-columns:\s*1fr/.test(block) &&
      /#view-case select,[\s\S]{0,80}max-width:\s*100%/.test(block)
  );
}

console.log('\n[2dq] İnceleme dar ekran ve çip durumu (v2.510)');
{
  const layer = read('assets/reading-layer.css');
  const appcss = read('assets/app.css');
  const marker = layer.indexOf('v2.510 — İnceleme dar ekran');
  const block = marker > -1 ? layer.slice(marker, marker + 1800) : '';
  check('İnceleme dar ekran bloğu var', marker > -1);
  check(
    'kayıt başlığı eylemleri sarar',
    /#view-audio \.audio-card-top\s*\{[^}]*flex-wrap:\s*wrap/.test(block) &&
      /#view-audio \.audio-actions\s*\{[^}]*flex:\s*1 1 100%/.test(block)
  );
  check(
    'deşifre araç çubuğu sarar',
    /#view-audio \.compact-bar\s*\{[^}]*flex-wrap:\s*wrap/.test(block) &&
      /#view-audio \.compact-bar\s*\{[^}]*overflow:\s*visible/.test(block)
  );
  check(
    'araç çubuğu grupları tam satır',
    /#view-audio \.compact-bar \.group\s*\{[^}]*flex:\s*1 1 100%/.test(block) &&
      /#view-audio \.tb-more\s*\{[^}]*flex:\s*1 1 100%/.test(block)
  );
  check('kayıt sekmeleri sarar', /#view-audio \.card-tabs\s*\{[^}]*flex-wrap:\s*wrap/.test(block));
  const mcState = (appcss.match(/\.mc-state\s*\{[^}]*\}/) || [''])[0];
  check(
    'çip durumu kesilmez',
    /white-space:\s*normal/.test(mcState) && !/text-overflow:\s*ellipsis/.test(mcState),
    mcState
  );
}

console.log('\n[2ds] Görsel sadeleştirme (v2.523)');
{
  const html = read('index.html');
  const layer = read('assets/reading-layer.css');
  check('dava konusu tek satır giriş alanı', /<input[^>]*id="subject"/.test(html));
  check(
    'İnceleme boş durumu Deliller’e bağlantı verir',
    /id="audioList"[\s\S]{0,700}data-next-view="evidence"/.test(html)
  );
  check(
    'dar ekranda yedek durumu gizlenir',
    /@media \(max-width: 1200px\)[\s\S]{0,400}(?:#backupState|\[id="backupState"\])[^{]*\{[^}]*display:\s*none/.test(layer)
  );
  check(
    'sürüm bildirimi dar ekranda sarar',
    /@media \(max-width: 720px\)[\s\S]{0,500}\.version-notice[^{]*\{[^}]*flex-wrap:\s*wrap/.test(layer)
  );
  check(
    'bölüm başlığı eylemleri dar ekranda alt satıra iner',
    /@media \(max-width: 640px\)[\s\S]{0,500}\.section-intro[^{]*\{[^}]*flex-wrap:\s*wrap/.test(layer)
  );
  check(
    'karşılama eylemleri dar ekranda sarar',
    /@media \(max-width: 640px\)[\s\S]{0,500}\.welcome-row[^{]*\{[^}]*flex-wrap:\s*wrap/.test(layer)
  );
  check(
    'kaynak paneli başlığı dar ekranda sarar',
    /@media \(max-width: 640px\)[\s\S]{0,800}#view-evidence[^{]*\.panel-heading[^{]*\{[^}]*flex-wrap:\s*wrap/.test(layer)
  );
  check(
    'kapsam paneli listeyi itmez (absolute)',
    /\.coverage-panel\s*\{[^}]*position:\s*absolute/.test(layer) &&
      /#view-audio \.segments-root\s*\{[^}]*position:\s*relative/.test(layer)
  );
}

console.log('\n[2dr] Katman kaydırma kilidi (v2.512)');
{
  const layer = read('assets/reading-layer.css');
  check('gövde katman kilidi', /body\.layer-open\s*\{[^}]*overflow:\s*hidden/.test(layer));
}

console.log('\n[2dt] İnceleme araç çubuğu ve yardım penceresi (v2.715)');
{
  const appJs = read('assets/app.js');
  const help = read('assets/help-content.js');
  const shell = read('assets/shell.css');
  const layerCss = read('assets/review-layer.css');
  // Hız yalnız oynatıcıda: "⋯" menüsündeki tekrar kaldırıldı.
  check('araç menüsünde hız düğmesi yok (tekrar kaldırıldı)', !/data-seg-speed=/.test(appJs));
  check('oynatıcıda tek hız seçicisi var', /data-listen-speed/.test(appJs));
  // Filtre çipleri: ikon + kısa metin + sayı; durum aria-pressed ile bildirilir.
  check('filtre çiplerinde kısa metin var', /SEG_FILTER_SHORT/.test(appJs) && /class="lbl"/.test(appJs));
  check('filtre çipi aria-pressed bildirir', /data-seg-filter="\$\{k\}"[^>]*aria-pressed=/.test(appJs));
  check(
    'filtre çipi metni okunur renkte (AA)',
    /#view-audio \.filter-chip\.icon-chip \{[^}]*color:\s*var\(--ink\)/.test(layerCss)
  );
  check(
    'aktif filtre çipi dolu renkte',
    /#view-audio \.filter-chip\.icon-chip\.on \{[^}]*background:\s*var\(--accent\)/.test(layerCss)
  );
  // Konuşmacı rozeti tıklanabilir süzgeçtir.
  check('konuşmacı rozeti süzgeç düğmesi', /data-spk-pick=/.test(appJs) && /uiSpkFilter/.test(appJs));
  check('konuşmacı süzgeci listeyi süzer', /!segSpkFilter\(m\)/.test(appJs));
  check('konuşmacı süzgecini kaldırma çipi var', /data-spk-clear/.test(appJs));
  check('konuşmacı rozeti satırı açmaz', /!spkPickEl/.test(appJs));
  // Yardım penceresi: gövde tek kaydırılan kapta; başlık sabit.
  check('yardım gövdesi kaydırılan kapta', /<div class="dialog-body help-body">/.test(help));
  check(
    'yardım penceresi geniş ve kaydırılır',
    /#helpDialog\s*\{[^}]*width:\s*min\(1080px/.test(shell) &&
      /#helpDialog \.help-body\s*\{[^}]*overflow:\s*auto/.test(shell)
  );
}

console.log('\n[2du] Üst üste konuşma: sürükle + menüden çoğalt (v2.717)');
{
  const appJs = read('assets/app.js');
  const layerCss = read('assets/review-layer.css');
  check('ana dalgada imleç zamanı var', /class="wave-hover"/.test(appJs) && /wave-hover-time/.test(appJs));
  check(
    'imleç zamanı görünüm penceresine göre hesaplanır',
    /showHoverTime[\s\S]{0,700}timelineView\(m\)/.test(appJs)
  );
  // Fazladan düğmeler kaldırıldı; çoğaltma bölüm menüsünde.
  check('eski “imleçten sınır” düğmeleri kaldırıldı', !/data-boundary-now/.test(appJs));
  check('eski “üst üste kopya” düğmesi kaldırıldı', !/data-overlap-copy/.test(appJs));
  check('bölüm menüsünde çoğalt var', /data-duplicate-seg=/.test(appJs));
  check(
    'çoğalt aynı aralığı boş metinle kopyalar',
    /emptySegment\(\{\s*start:\s*s\.start,\s*end:\s*s\.end,\s*text:\s*''/.test(appJs)
  );
  check('çoğalt geri alınabilir', /snapshotForUndo\('bölüm çoğaltıldı'\)/.test(appJs));
  // Ana dalgada sınır sürükleme.
  check('aktif sınır yakalama var', /activeBoundaryAt/.test(appJs) && /wBoundary/.test(appJs));
  check('sınır sürüklemesi canlı uygulanır', /applyBoundaryDrag[\s\S]{0,900}timecode\(t\)/.test(appJs));
  check(
    'aktif sınır tutamaçları çizilir',
    /ctx\.roundRect\(x - gw \/ 2, gy, gw, gh/.test(appJs) && /__hoverBoundary/.test(appJs)
  );
  check('imleç zamanı üst katmanda', /\.wave-hover\s*\{[^}]*position:\s*absolute/.test(layerCss));
}

console.log('\n[2dv] Kapsam ve kontrol yüzdeleri ayrı (v2.718)');
{
  const appJs = read('assets/app.js');
  const schema = read('assets/schema.js');
  check('ilerleme etiketi “Kontrol %”', /Kontrol %\$\{pct\}/.test(appJs));
  check(
    'kapsam düğmesi boşluğun sessizlik olabileceğini açıklar',
    /Kapsam = kaydın bölüm içinde kalan süresi/.test(appJs)
  );
  check('kapsam panelinde boşluk beyanı düğmesi var', /data-gap-review=/.test(appJs));
  check('boşluk beyanını geri alma var', /data-gap-review-clear=/.test(appJs));
  check('boşluk beyanı imzaya bağlı', /coverageGapSignature/.test(appJs) && /gapReviewState/.test(appJs));
  check('gapReview şemada tanımlı', /gapReview/.test(schema));
  // v2.722 — Kapak/künye varsayılana dön ve Dosya bölüm sırası.
  check('kapak/künye varsayılana dön düğmesi', /data-part-reset=/.test(appJs) && /function resetReportParts/.test(appJs));
  const orderSrc = (appJs.match(/const CASE_SECTIONS = \[([\s\S]*?)\];/) || [])[1] || '';
  const order = [...orderSrc.matchAll(/'case-sec-\d+'/g)].map((m) => m[0]).join(',');
  check(
    'Dosya bölüm sırası mantıklı',
    order === "'case-sec-1','case-sec-3','case-sec-2','case-sec-7','case-sec-10','case-sec-4','case-sec-5','case-sec-6','case-sec-8','case-sec-9'",
    order
  );
}

console.log('\n[2dw] Yardım sayfası: içindekiler + arama + çizimler (v2.720)');
{
  const appJs = read('assets/app.js');
  const help = read('assets/help-content.js');
  const shell = read('assets/shell.css');
  check('içindekiler kabuğu kurulur', /function setupHelpDialog\(/.test(appJs) && /help-toc/.test(appJs));
  check('içindekiler h3 başlıklarından üretilir', /querySelectorAll\('h3'\)/.test(appJs) && /helpTarget/.test(appJs));
  check('yardım araması var', /id="helpSearch"/.test(appJs) && /applySearch/.test(appJs));
  check('bölüm sayısı canlı bildirilir', /helpSearchCount/.test(appJs) && /aria-live="polite"/.test(appJs));
  check('içindekiler kaydırması mutlak hesaplanır', /body\.scrollTop = Math\.max\(0, top\)/.test(appJs));
  check('yardımda scrollIntoView kullanılmaz', !/setupHelpDialog[\s\S]{0,4000}scrollIntoView/.test(appJs));
  check('çizimler erişilebilir SVG', (help.match(/class="help-diagram"[^>]*role="img"/g) || []).length >= 3 && /<title id="hfd1"/.test(help));
  check('içindekiler ve çizim stilleri var', /#helpDialog \.help-toc\s*\{/.test(shell) && /#helpDialog \.help-diagram\s*\{/.test(shell));
  check('dar ekranda içindekiler gizlenir', /@media \(max-width: 760px\)[\s\S]{0,200}\.help-toc\s*\{\s*display:\s*none/.test(shell));
}

console.log('\n[2dx] Alt+Ç: aktif bölümü yeniden çözümle (v2.829)');
{
  const appJs = read('assets/app.js');
  const help = read('assets/help-content.js');
  check(
    'Alt+Ç kısayolu tanımlı',
    /e\.altKey[\s\S]{0,160}e\.key === 'ç' \|\| e\.key === 'Ç'[\s\S]{0,300}retranscribeSegment/.test(appJs)
  );
  check('Alt+Ç tekrar basışta işi çoğaltmaz', /if \(!e\.repeat\) retranscribeSegment/.test(appJs));
  check('menü öğesi kısayolu bildirir', /data-retranscribe-seg="\$\{index\}" aria-keyshortcuts="Alt\+Ç"/.test(appJs));
  check('bölüm menüsü ipucunda Alt+Ç', /çözümle \(Alt\+Ç\)/.test(appJs));
  check('alt kısayol listesinde Alt+Ç', /<kbd>Alt<\/kbd>\+<kbd>Ç<\/kbd> bu bölümü çözümle/.test(appJs));
  check('yardımda Alt+Ç', /<b>Alt\+Ç<\/b> aktif bölümü yeniden çözümle/.test(help));
}

console.log('\n[2d2] Ctrl+Enter: metin alanından onayla ve sonrakine geç (v2.830)');
{
  const appJs = read('assets/app.js');
  const help = read('assets/help-content.js');
  check(
    'Ctrl+Enter kısayolu tanımlı',
    /\(e\.ctrlKey \|\| e\.metaKey\)[\s\S]{0,260}e\.key === 'Enter'[\s\S]{0,260}dataset\.key === 'text'[\s\S]{0,260}approveActiveSegment/.test(appJs)
  );
  check('Ctrl+Enter yalnız onay modlarında', /kbMode === 'free' \|\| kbMode === 'edit' \|\| kbMode === 'review'/.test(appJs));
  check('metin alanı ipucu Ctrl+Enter taşır', /Düzenleme · Ctrl\+Enter onayla · F8 oynat · Esc çık/.test(appJs));
  check('yardımda Ctrl+Enter', /<b>Ctrl\+Enter<\/b> metin alanındayken onayla ve sonrakine geç/.test(help));
}

console.log('\n[2d3] Ctrl+Alt+1…9: metin alanından konuşmacı ata (v2.831)');
{
  const appJs = read('assets/app.js');
  const help = read('assets/help-content.js');
  check(
    'Ctrl+Alt+1…9 kısayolu tanımlı',
    /e\.altKey[\s\S]{0,200}\/\^\[1-9\]\$\/[\s\S]{0,260}dataset\.key === 'text'[\s\S]{0,260}assignSpeakerHotkey/.test(appJs)
  );
  check('AltGraph koruması var', /getModifierState\('AltGraph'\)/.test(appJs));
  check('metin alanı ipucu konuşmacı atamasını yazar', /Konuşmacı atamak için Ctrl\+Alt\+1…9/.test(appJs));
  check('yardımda Ctrl+Alt+1…9', /<b>Ctrl\+Alt\+1…9<\/b> metin alanındayken konuşmacı ata/.test(help));
}

console.log('\n[2d4] Yeniden çözümleme onayı yalnız korunacak metinde (v2.832)');
{
  const appJs = read('assets/app.js');
  const help = read('assets/help-content.js');
  check('onay kararı saf fonksiyonda', /function retranscribeNeedsConfirm\(s\)/.test(appJs));
  check('yeniden çözümleme bu kararı kullanır', /if \(retranscribeNeedsConfirm\(s\)\)/.test(appJs));
  check('eski "metin varsa sor" koşulu kalmadı', !/if \(oldText\.trim\(\)\) \{\s*const ok = await askConfirm/.test(appJs));
  check('yardım makine metnini açıklar', /Metin yalnız makine çıktısı ve <b>Kontrol bekliyor<\/b> ise onay sorulmadan başlar/.test(help));
}

console.log('\n[2d5] Yeniden çözümleme sonrası metne odaklanma (v2.833)');
{
  const appJs = read('assets/app.js');
  const help = read('assets/help-content.js');
  check('Alt+Ç odak seçeneğini geçirir', /retranscribeSegment\(m\.id, idx, \{ focusText: true \}\)/.test(appJs));
  check('odak kararı saf fonksiyonda', /function shouldFocusTextAfterRetranscribe\(activeSeg, index, activeTag, dialogOpen\)/.test(appJs));
  check('odak sona yerleşir', /focusActiveTextarea\(m, \{ atEnd: true \}\)/.test(appJs));
  check('yardım odağı açıklar', /Alt\+Ç<\/b> ile başlatılan çözümleme bitince metin alanı odaklanır/.test(help));
}

console.log(`\n== Sonuç: ${failures === 0 ? 'TASARIM TUTARLI' : failures + ' SAPMA VAR'} ==`);
process.exit(failures === 0 ? 0 : 1);
