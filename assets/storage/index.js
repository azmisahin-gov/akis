// Depolama adaptörü — dava verisi ve ses/belge blob'ları için TEK kapı.
//
// Bugün: tarayıcıda IndexedDB (`state` + `audio` store'ları) ve eski
// localStorage kaydından göç. Yarın masaüstünde dosya/SQLite aynı API'yi
// uygular; `schema.js` değişmez.
//
// Saf veri değildir; DOM'a dokunmaz. Test, `createStorage`'a bellek içi
// `backend` vererek gerçek göç/yazma/silme yollarını sınar.

export const STORAGE_CONFIG = Object.freeze({
  dbName: 'mihenk-pro-assets',
  dbVersion: 2,
  stateStore: 'state',
  assetStore: 'audio',
  legacyKey: 'mihenk.pro.cases.v1',
  stateKey: 'mihenk.pro.cases.v1'
});

export function createIndexedDbBackend(config, env = {}) {
  const idb = env.indexedDB;
  let dbPromise;
  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!idb) {
        reject(new Error('IndexedDB bu ortamda yok'));
        return;
      }
      const r = idb.open(config.dbName, config.dbVersion);
      r.onupgradeneeded = () => {
        const db = r.result;
        if (!db.objectStoreNames.contains(config.assetStore)) {
          db.createObjectStore(config.assetStore, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(config.stateStore)) {
          db.createObjectStore(config.stateStore, { keyPath: 'key' });
        }
      };
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
    return dbPromise;
  }
  function write(store, fn) {
    return open().then(
      (db) =>
        new Promise((resolve, reject) => {
          const tx = db.transaction(store, 'readwrite');
          fn(tx.objectStore(store));
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => reject(tx.error);
        })
    );
  }
  function read(store, key) {
    return open().then(
      (db) =>
        new Promise((resolve, reject) => {
          const r = db.transaction(store, 'readonly').objectStore(store).get(key);
          r.onsuccess = () => resolve(r.result || null);
          r.onerror = () => reject(r.error);
        })
    );
  }
  return {
    open,
    getState: (key) => read(config.stateStore, key),
    putState: (key, value) => write(config.stateStore, (s) => s.put({ key, value })),
    deleteState: (key) => write(config.stateStore, (s) => s.delete(key)),
    putAsset: (key, blob) => write(config.assetStore, (s) => s.put({ key, blob })),
    getAsset: (key) => read(config.assetStore, key).then((rec) => (rec && rec.blob) || null),
    deleteAsset: (key) => write(config.assetStore, (s) => s.delete(key)),
    reset: () => {
      dbPromise = undefined;
    }
  };
}

export function createMemoryBackend(initial = {}) {
  const state = new Map(initial.state || []);
  const assets = new Map(initial.assets || []);
  const fail = Object.assign(
    { getState: false, putState: false, deleteState: false, putAsset: false, getAsset: false, deleteAsset: false },
    initial.fail || {}
  );
  const guard = (key) => {
    if (fail[key]) throw new Error('sahte depo hatası');
  };
  return {
    async getState(key) {
      guard('getState');
      return state.get(key) || null;
    },
    async putState(key, value) {
      guard('putState');
      state.set(key, { key, value });
      return true;
    },
    async deleteState(key) {
      guard('deleteState');
      state.delete(key);
      return true;
    },
    async putAsset(key, blob) {
      guard('putAsset');
      assets.set(key, blob);
      return true;
    },
    async getAsset(key) {
      guard('getAsset');
      return assets.get(key) || null;
    },
    async deleteAsset(key) {
      guard('deleteAsset');
      assets.delete(key);
      return true;
    },
    reset() {},
    _state: state,
    _assets: assets
  };
}

export function createStorage(options = {}) {
  const config = Object.assign({}, STORAGE_CONFIG, options.config || {});
  const env = options.env || {};
  const ls = env.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
  const backend =
    options.backend ||
    createIndexedDbBackend(config, {
      indexedDB: env.indexedDB || (typeof indexedDB !== 'undefined' ? indexedDB : null)
    });
  return {
    config,
    backend,
    // Eski localStorage kaydını IndexedDB'ye taşır. Taşındıktan sonra büyük
    // kopya SİLİNİR; böylece 5 MB sınırı geri gelmez.
    async readState() {
      try {
        const rec = await backend.getState(config.stateKey);
        if (rec && rec.value && Array.isArray(rec.value.cases)) {
          return { state: rec.value, migrated: false };
        }
      } catch (e) {
        console.warn('IndexedDB okunamadı, localStorage denenecek', e);
      }
      try {
        const raw = ls && ls.getItem(config.legacyKey);
        if (raw) {
          const st = JSON.parse(raw);
          if (st && Array.isArray(st.cases)) {
            if (ls && typeof ls.removeItem === 'function') ls.removeItem(config.legacyKey);
            return { state: st, migrated: true };
          }
        }
      } catch (e) {
        console.warn('localStorage kaydı okunamadı', e);
      }
      return { state: null, migrated: false };
    },
    // null = kayıt yok: boş taslak yazılmaz, varsa eski kayıt silinir.
    writeState(value) {
      return value == null ? backend.deleteState(config.stateKey) : backend.putState(config.stateKey, value);
    },
    async putAsset(key, blob) {
      try {
        await backend.putAsset(key, blob);
        return true;
      } catch (e) {
        console.warn('Ses dosyası kalıcı depoya yazılamadı', e);
        return false;
      }
    },
    async getAsset(key) {
      try {
        return await backend.getAsset(key);
      } catch (e) {
        return null;
      }
    },
    async deleteAsset(key) {
      try {
        await backend.deleteAsset(key);
        return true;
      } catch (e) {
        console.warn('Ses dosyası depodan silinemedi', e);
        return false;
      }
    },
    async estimate() {
      const nav = env.navigator || (typeof navigator !== 'undefined' ? navigator : null);
      if (!nav || !nav.storage || typeof nav.storage.estimate !== 'function') return null;
      try {
        return await nav.storage.estimate();
      } catch (e) {
        return null;
      }
    },
    _reset() {
      if (backend.reset) backend.reset();
    }
  };
}
