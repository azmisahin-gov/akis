/**
 * Adaptör testi (v2.506).
 *
 * NEDEN: Depolama ve platform tek kapıdan geçer. Tarayıcı davranışı
 * değişmeden önce göç/yazma/silme ve indirme/pano yolları sınanır.
 *
 * Çalıştırma: node tools/adaptor-testi.mjs
 * Çıkış kodu 0 = tutarlı, 1 = sapma var.
 */
import { createStorage, createMemoryBackend, STORAGE_CONFIG } from '../assets/storage/index.js';
import { createPlatform } from '../assets/platform/index.js';

let failures = 0;
function eq(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${ok ? '' : `  → beklenen ${JSON.stringify(expected)}, bulunan ${JSON.stringify(actual)}`}`);
}

function makeLocalStorage(initial = {}) {
  const data = { ...initial };
  return {
    data,
    getItem(k) {
      return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null;
    },
    setItem(k, v) {
      data[k] = String(v);
    },
    removeItem(k) {
      delete data[k];
    }
  };
}

console.log('== Depolama adaptörü ==\n');
{
  const legacy = { cases: [{ id: 'c-legacy', fileNo: '2026/1' }] };
  const ls = makeLocalStorage({ [STORAGE_CONFIG.legacyKey]: JSON.stringify(legacy) });
  const backend = createMemoryBackend();
  const storage = createStorage({ backend, env: { localStorage: ls } });

  const migrated = await storage.readState();
  eq('eski localStorage kaydı okunur', migrated.state.cases[0].id, 'c-legacy');
  eq('göç işaretlenir', migrated.migrated, true);
  eq('göçten sonra büyük kopya silinir', ls.getItem(STORAGE_CONFIG.legacyKey), null);

  const fresh = { cases: [{ id: 'c-new' }] };
  eq('durum yazılır', await storage.writeState(fresh), true);
  const read = await storage.readState();
  eq('yazılan durum okunur', read.state.cases[0].id, 'c-new');
  eq('IndexedDB kaydı göç sayılmaz', read.migrated, false);

  eq('null durum kaydı siler', await storage.writeState(null), true);
  eq('silinen durum yok', await storage.readState(), { state: null, migrated: false });

  eq('blob yazılır', await storage.putAsset('k1', 'blob-1'), true);
  eq('blob okunur', await storage.getAsset('k1'), 'blob-1');
  eq('blob silinir', await storage.deleteAsset('k1'), true);
  eq('silinen blob yok', await storage.getAsset('k1'), null);

  const failBackend = createMemoryBackend({ fail: { putAsset: true, deleteAsset: true, putState: true } });
  const failStorage = createStorage({ backend: failBackend, env: { localStorage: ls } });
  eq('yazma hatası false döner', await failStorage.putAsset('k2', 'blob-2'), false);
  eq('silme hatası false döner', await failStorage.deleteAsset('k2'), false);
  let stateThrew = false;
  try {
    await failStorage.writeState({ cases: [] });
  } catch (e) {
    stateThrew = true;
  }
  eq('durum yazma hatası yukarı taşınır', stateThrew, true);

  const estStorage = createStorage({
    backend: createMemoryBackend(),
    env: { localStorage: ls, navigator: { storage: { estimate: async () => ({ usage: 5, quota: 10 }) } } }
  });
  eq('kota tarayıcıdan okunur', await estStorage.estimate(), { usage: 5, quota: 10 });
  const noEst = createStorage({ backend: createMemoryBackend(), env: { localStorage: ls, navigator: {} } });
  eq('kota yoksa null', await noEst.estimate(), null);
}

console.log('\n== Platform adaptörü ==\n');
{
  const anchors = [];
  const doc = {
    body: { appendChild() {} },
    createElement(tag) {
      const el = {
        tagName: tag,
        style: {},
        click() {
          el.clicked = true;
        },
        remove() {
          el.removed = true;
        },
        addEventListener() {}
      };
      anchors.push(el);
      return el;
    }
  };
  const revoked = [];
  const urlApi = {
    createObjectURL: () => 'blob:1',
    revokeObjectURL: (u) => revoked.push(u)
  };
  const clipboard = [];
  const nav = { clipboard: { writeText: async (t) => clipboard.push(t) } };
  const events = [];
  const opened = [];
  class CustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init && init.detail;
    }
  }
  const win = {
    CustomEvent,
    dispatchEvent: (e) => events.push(e),
    open: (href, target) => opened.push([href, target])
  };
  const platform = createPlatform({ document: doc, navigator: nav, window: win, URL: urlApi });

  platform.downloadBlob(new Blob(['x']), 'rapor.udf');
  await new Promise((r) => setTimeout(r, 3100));
  eq('blob indirmesi bağlantı kurar', anchors.length, 1);
  eq('indirme adı yazılır', anchors[0].download, 'rapor.udf');
  eq('bağlantı tıklanır', anchors[0].clicked, true);
  eq('nesne URL serbest bırakılır', revoked, ['blob:1']);

  platform.downloadUrl('https://example.test/a.zip', 'a.zip');
  eq('adres indirmesi bağlantı kurar', anchors.length, 2);
  eq('adres indirme adı', anchors[1].download, 'a.zip');
  eq('adres indirme tıklanır', anchors[1].clicked, true);

  await platform.clipboardWrite('metin');
  eq('pano yazılır', clipboard, ['metin']);
  let clipErr = '';
  const noClip = createPlatform({ document: doc, navigator: {}, window: win, URL: urlApi });
  try {
    await noClip.clipboardWrite('x');
  } catch (e) {
    clipErr = e.message;
  }
  eq('pano yoksa açık hata', clipErr, 'pano yok');

  platform.notify('bilgi', { urgent: true });
  eq('bildirim olayı yayınlanır', events.length, 1);
  eq('bildirim türü', events[0].type, 'akis:notify');
  eq('bildirim acil işareti', events[0].detail, { message: 'bilgi', urgent: true });

  platform.openExternal('https://example.test');
  eq('dış bağlantı yeni sekmede', opened, [['https://example.test', '_blank']]);
}

console.log(`\n== Sonuç: ${failures === 0 ? 'TÜM KONTROLLER GEÇTİ' : `${failures} kaldı`} ==`);
process.exit(failures ? 1 : 0);
