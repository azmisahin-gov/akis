/**
 * Çoklu sekme YAZMA HAKKI testi (v2.898).
 *
 * NEDEN: v2.84'ten beri ikinci sekme açılınca ilk sekme yazmayı bırakıyordu;
 * ama ikinci sekme kapanınca hak GERİ GELMİYORDU. Kullanıcı bir süre daha
 * çalışıyor, ekranda onaylı görüyor, sonra yenileyince emeği yok oluyordu
 * (v2.898'de canlı Chromium'da yeniden üretildi). Kural artık:
 *   - hak bırakılırken yeni sekme "sahip" olur,
 *   - sahip sekme kapanınca (release) veya sessizce ölürse (ping/timeout)
 *     hak BEKLEYEN sekmeye döner,
 *   - iki sekme aynı anda hak iddia ederse kimlik sırası belirler (tek yazıcı).
 *
 * Modül DOM'a dokunmaz (`assets/tab-guard.js`); bu test aynı dosyayı kullanır.
 * Kablolama (app.js/CSS/yardım) ayrıca kaynak üzerinden denetlenir.
 *
 * Çalıştırma:  node tools/sekme-hakki-testi.mjs
 * Çıkış kodu 0 = tüm testler geçti, 1 = en az bir test kaldı.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let pass = 0;
const fails = [];
function eq(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++;
  else fails.push(`${name} — beklenen: ${JSON.stringify(want)} · gelen: ${JSON.stringify(got)}`);
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${name}${ok ? '' : ` — beklenen ${JSON.stringify(want)}, gelen ${JSON.stringify(got)}`}`);
}

const modPath = path.join(ROOT, 'assets/tab-guard.js');
if (!fs.existsSync(modPath)) {
  console.log('KALDI  assets/tab-guard.js yok — çoklu sekme yazma hakkı modülü eksik.');
  process.exit(1);
}
const { createTabGuard, TAB_CHANNEL_NAME, TAB_TAKEOVER_MS } = await import(modPath);

// --- Durum makinesi ---------------------------------------------------------
{
  const g = createTabGuard({ id: 'a' });
  eq('başlangıç: yazıcı', g.isWriter(), true);
  eq('kanal adı sabit', TAB_CHANNEL_NAME, 'akis.tab');
  eq('açılış iletisi claim', g.announce(), { type: 'claim', id: 'a' });
  eq('kendi claim’i yok sayılır', g.receive({ type: 'claim', id: 'a' }), null);
  eq('kendi claim’inden sonra yazıcı', g.isWriter(), true);
}
{
  const g = createTabGuard({ id: 'a' });
  const r = g.receive({ type: 'claim', id: 'b' });
  eq('başka sekme claim: değişti', !!r && r.changed, true);
  eq('başka sekme claim: yazıcılık düştü', g.isWriter(), false);
  eq('yazıcı değilken gelen claim yok sayılır', g.receive({ type: 'claim', id: 'c' }), null);
  const back = g.receive({ type: 'release', id: 'b' });
  eq('release: hak geri geldi', !!back && back.changed && g.isWriter(), true);
  eq('yazıcıyken gelen release yok sayılır', g.receive({ type: 'release', id: 'b' }), null);
  eq('yazıcı kalır', g.isWriter(), true);
}
{
  const g = createTabGuard({ id: 'a' });
  eq('yazıcı unload: release yayını', g.unload(), { type: 'release', id: 'a' });
  g.receive({ type: 'claim', id: 'b' });
  eq('bekleyen unload: yayın yok', g.unload(), null);
}
{
  const g = createTabGuard({ id: 'a' });
  eq('yazıcı ping’e alive yanıtı', g.receive({ type: 'ping', id: 'b' }), { reply: { type: 'alive', id: 'a' } });
  g.receive({ type: 'claim', id: 'b' });
  eq('bekleyen sekme ping’e yanıt vermez', g.receive({ type: 'ping', id: 'b' }), null);
}

// --- Yoklama ve devralma ----------------------------------------------------
{
  const g = createTabGuard({ id: 'a' });
  g.receive({ type: 'claim', id: 'b' });
  const p = g.tick(0);
  eq('bekleyen ilk tick: ping', !!p && p.ping && p.ping.type, 'ping');
  eq('bekleyen ikinci tick: beklemede', g.tick(1), null);
  const late = g.tick(TAB_TAKEOVER_MS + 1);
  eq('süre aşımı: yazıcı oldu', !!late && late.changed && g.isWriter(), true);
  eq('süre aşımı: devralma claim’i', !!late && late.claim && late.claim.takeover, true);
}
{
  const g = createTabGuard({ id: 'a' });
  g.receive({ type: 'claim', id: 'b' });
  g.tick(0);
  eq('alive geldi: ping beklemesi bitti', g.receive({ type: 'alive', id: 'b' }), null);
  eq('alive sonrası süre aşımı yok', g.tick(TAB_TAKEOVER_MS + 1)?.changed ?? false, false);
  eq('alive sonrası hâlâ beklemede', g.isWriter(), false);
}
{
  // İki bekleyen aynı anda süre aşımına düşerse kimlik sırası küçük olan kazanır.
  const low = createTabGuard({ id: 'a' });
  const high = createTabGuard({ id: 'z' });
  low.receive({ type: 'claim', id: 'z' });
  high.receive({ type: 'claim', id: 'a' });
  low.tick(0);
  high.tick(0);
  const lo = low.tick(TAB_TAKEOVER_MS + 1);
  const hi = high.tick(TAB_TAKEOVER_MS + 1);
  const loDrop = low.receive(hi.claim);
  const hiDrop = high.receive(lo.claim);
  eq('eşzamanlı devralma: küçük kimlik yazıcı', low.isWriter() && !high.isWriter(), true);
  eq('eşzamanlı devralma: büyük kimlik çekilir', !!hiDrop && hiDrop.changed && !hiDrop.writer, true);
  eq('eşzamanlı devralma: küçük kimlik kendi claim’ini yok sayar', loDrop, null);
}
{
  const g = createTabGuard({ id: 'a' });
  g.receive({ type: 'claim', id: 'b' });
  const r = g.resume();
  eq('bfcache dönüşü: claim', !!r && r.type, 'claim');
  eq('bfcache dönüşü: yazıcı', g.isWriter(), true);
}

// --- Bozuk girdi ------------------------------------------------------------
{
  const g = createTabGuard({ id: 'a' });
  eq('null ileti yok sayılır', g.receive(null), null);
  eq('boş ileti yok sayılır', g.receive({}), null);
  eq('bilinmeyen tür yok sayılır', g.receive({ type: 'x', id: 'b' }), null);
  eq('kimliksiz claim yok sayılır', g.receive({ type: 'claim' }), null);
  eq('bozuk girdiden sonra yazıcı', g.isWriter(), true);
}

// --- Kablolama (kaynak denetimi) -------------------------------------------
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'assets/reading-layer.css'), 'utf8');
const help = fs.readFileSync(path.join(ROOT, 'assets/help-content.js'), 'utf8');
eq('app.js modülü sürümlü içe alır', /from '\.\/tab-guard\.js\?v=[0-9.]+'/.test(app), true);
eq('app.js sahip korumasını modüle bağlar', /createTabGuard\(/.test(app), true);
eq('app.js kapanışta hak bırakır', /tabGuard\.unload\(\)/.test(app), true);
eq('app.js yoklama zamanlayıcısı var', /tabGuard\.tick\(/.test(app), true);
eq('app.js hak kaybı şeridi var', /function showTabLockBanner\(/.test(app), true);
eq('şerit ekran okuyucuya kesintili duyurulur', /tabLockBanner[\s\S]{0,400}'alert'/.test(app), true);
eq('yazma reddi sessiz değil', /if \(!tabWriteGuard\(\)\) \{[\s\S]{0,200}showTabLockBanner\(\)/.test(app), true);
eq('dar ekranda yalnız sağlıklı gösterge gizlenir', /#saveState:not\(\.danger\)/.test(css), true);
eq('yardım metni hakkın geri geldiğini yazar', /yazma hakk[ıi][\s\S]{0,80}(geri|kendiliğinden)/i.test(help), true);

console.log(`\n== Sonuç: ${pass} geçti, ${fails.length} kaldı ==`);
if (fails.length) {
  console.log('== SEKME HAKKI TESTİ KALDI ==');
  process.exit(1);
}
console.log('== SEKME HAKKI TESTİ GEÇTİ ==');
