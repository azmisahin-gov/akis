/**
 * Bağlam menüsü karar testi (v2.790).
 *
 * NEDEN: Tarayıcının kendi sağ tık / seçim menüleri (Edge "mini menü",
 * "Explain", "Ask Copilot", "Bing'de ara") seçili metni buluta gönderebilir.
 * AKİS okuma yüzeylerinde sağ tıkı devralır; yazı alanlarında tarayıcı menüsü
 * KALIR (yapıştırma, yazım önerisi). Bu karar saf fonksiyondadır ve burada
 * sınanır: yanlış karar, bilirkişinin deşifresini tek tıkla buluta gönderir.
 *
 * Çalıştırma: node tools/baglam-menusu-testi.mjs
 * Çıkış kodu 0 = tüm testler geçti, 1 = en az bir test kaldı.
 */
import {
  CTX_ACTION_DEFS,
  CTX_NATIVE_SELECTOR,
  ctxActionById,
  ctxLooksLikeTimecode,
  ctxMenuPlan,
  ctxSelectionSummary
} from '../assets/context-menu.js';

let failures = 0;
let passed = 0;
function eq(label, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) {
    passed++;
    return;
  }
  failures++;
  console.log(`KALDI  ${label}\n       beklenen: ${e}\n       gelen  : ${a}`);
}
function ok(label, cond, detail = '') {
  if (cond) {
    passed++;
    return;
  }
  failures++;
  console.log(`KALDI  ${label}${detail ? '  → ' + detail : ''}`);
}

console.log('== Bağlam menüsü karar testi ==\n');

// 1) Eylem kaydı tek kaynak ve eksiksiz.
const ids = CTX_ACTION_DEFS.map((a) => a.id);
eq('eylem kimlikleri benzersiz', new Set(ids).size, ids.length);
ok('her eylemin etiketi var', CTX_ACTION_DEFS.every((a) => a.label && a.label.trim()));
ok('her eylemin ipucu var', CTX_ACTION_DEFS.every((a) => a.hint && a.hint.trim()));
eq('kopyala eylemi var', ctxActionById('copy').label, 'Kopyala');
eq('bilinmeyen eylem null döner', ctxActionById('yok'), null);

// 2) Yerel menü kapsamı: yazı alanları tarayıcıya bırakılır.
for (const sel of ['input', 'textarea', 'select', 'img', '[contenteditable="true"]']) {
  ok(`yerel menü seçicisi ${sel} içeriyor`, CTX_NATIVE_SELECTOR.includes(sel));
}

// 3) Karar: yazı alanı / Shift / kapalı → tarayıcı menüsü.
eq('yazı alanında tarayıcı menüsü', ctxMenuPlan({ inField: true }), {
  native: true,
  reason: 'field',
  actions: [],
  selection: { empty: true, chars: 0, words: 0 }
});
eq('Shift ile tarayıcı menüsü', ctxMenuPlan({ shiftKey: true }), {
  native: true,
  reason: 'shift',
  actions: [],
  selection: { empty: true, chars: 0, words: 0 }
});
eq('ayar kapalıyken tarayıcı menüsü', ctxMenuPlan({ enabled: false }).reason, 'off');
ok('ayar kapalıyken eylem üretilmez', ctxMenuPlan({ enabled: false }).actions.length === 0);

// 4) Seçim yokken: yalnız yardım eylemi.
eq('seçimsiz menüde yalnız yardım', ctxMenuPlan({}).actions, ['browserHelp']);
eq('seçimsiz menü yerel', ctxMenuPlan({}).native, false);
eq('seçimsiz menü nedeni', ctxMenuPlan({}).reason, 'akis');

// 5) Seçim varken: kopyala + seçimi bırak + yardım.
const selPlan = ctxMenuPlan({ selectionText: 'merhaba dünya' });
eq('seçimde kopyala ilk sırada', selPlan.actions[0], 'copy');
ok('seçimde seçimi bırak var', selPlan.actions.includes('clearSelection'));
ok('seçimde yardım var', selPlan.actions.includes('browserHelp'));
eq('seçim özeti kelime sayısı', selPlan.selection.words, 2);
eq('seçim özeti karakter sayısı', selPlan.selection.chars, 13);

// 6) Saat kodu seçimi ayrı eylem açar.
ok('saat kodu tanınır', ctxLooksLikeTimecode('00:01:23'));
ok('kısa saat kodu tanınır', ctxLooksLikeTimecode('01:23'));
ok('saat olmayan tanınmaz', !ctxLooksLikeTimecode('12:99'));
ok('metin saat sayılmaz', !ctxLooksLikeTimecode('merhaba'));
ok('saat kodunda kopyala-saat var', ctxMenuPlan({ selectionText: '00:01:23' }).actions.includes('copyTime'));
ok('saat olmayan seçimde kopyala-saat yok', !ctxMenuPlan({ selectionText: 'merhaba' }).actions.includes('copyTime'));

// 7) Bağlantı eylemi.
ok('bağlantıda kopyala-bağlantı var', ctxMenuPlan({ linkHref: 'https://ornek.test/a' }).actions.includes('copyLink'));
ok('bağlantıda yeni sekme var', ctxMenuPlan({ linkHref: 'https://ornek.test/a' }).actions.includes('openLink'));
ok('boş bağlantı eylem açmaz', !ctxMenuPlan({ linkHref: '   ' }).actions.includes('copyLink'));

// 8) Seçim özeti boşlukta boş sayılır.
eq('boşluk seçimi boş', ctxSelectionSummary('   \n\t ').empty, true);
eq('null seçim boş', ctxSelectionSummary(null).empty, true);
eq('tek kelime sayısı', ctxSelectionSummary('  evet  ').words, 1);

// 9) Tarayıcıya bırakma bayrağı (özel alan) yerel menüyü kapatır.
eq('özel alan bayrağı tarayıcıya bırakır', ctxMenuPlan({ nativeFlag: true }).reason, 'field');

console.log(`\n${passed} geçti, ${failures} kaldı.`);
if (failures) {
  console.log('== BAĞLAM MENÜSÜ TESTİ KALDI ==');
  process.exit(1);
}
console.log('== BAĞLAM MENÜSÜ TESTİ GEÇTİ ==');
