// Platform adaptörü — dosya indirme, pano, dış bağlantı ve bildirim için TEK kapı.
//
// Bugün: tarayıcı (Blob + `<a download>`, Clipboard API, window.open).
// Yarın: masaüstü (Tauri dialog/fs/clipboard/notification) aynı API'yi uygular.
// Çağıran kod `platform.*` kullanır; sayfalara doğrudan `<a>`/`<input>` gömülmez.

export function createPlatform(env = {}) {
  const doc = env.document || (typeof document !== 'undefined' ? document : null);
  const nav = env.navigator || (typeof navigator !== 'undefined' ? navigator : null);
  const win = env.window || (typeof window !== 'undefined' ? window : null);
  const urlApi = env.URL || (typeof URL !== 'undefined' ? URL : null);

  function anchorDownload(href, name, revoke) {
    if (!doc || typeof doc.createElement !== 'function') {
      throw new Error('İndirme bu ortamda desteklenmiyor');
    }
    const a = doc.createElement('a');
    a.href = href;
    a.download = name;
    a.rel = 'noopener';
    if (doc.body && typeof doc.body.appendChild === 'function') doc.body.appendChild(a);
    a.click();
    if (typeof a.remove === 'function') a.remove();
    if (revoke && urlApi && typeof urlApi.revokeObjectURL === 'function') {
      setTimeout(() => urlApi.revokeObjectURL(href), 3000);
    }
  }

  return {
    isDesktop: false,

    // Blob'u dosya olarak indirir. Nesne URL'si kısa süre sonra serbest bırakılır.
    downloadBlob(blob, name) {
      if (!urlApi || typeof urlApi.createObjectURL !== 'function') {
        throw new Error('İndirme bu ortamda desteklenmiyor');
      }
      anchorDownload(urlApi.createObjectURL(blob), name, true);
    },

    // Doğrudan bir adresi indirir (ör. GitHub Release zip'i).
    downloadUrl(href, name) {
      anchorDownload(href, name, false);
    },

    // Panoya yazar. API yoksa açık hata verir; çağıran kullanıcıya söyler.
    async clipboardWrite(text) {
      if (!nav || !nav.clipboard || typeof nav.clipboard.writeText !== 'function') {
        throw new Error('pano yok');
      }
      return nav.clipboard.writeText(text);
    },

    // Bildirim: tarayıcıda `akis:notify` olayı yayınlanır; uygulama bunu
    // kendi toast'ına bağlar. Masaüstünde native bildirime eşlenir.
    notify(message, opts = {}) {
      const urgent = !!opts.urgent;
      if (win && typeof win.dispatchEvent === 'function' && typeof win.CustomEvent === 'function') {
        win.dispatchEvent(new win.CustomEvent('akis:notify', { detail: { message, urgent } }));
      }
    },

    openExternal(href) {
      if (win && typeof win.open === 'function') win.open(href, '_blank', 'noopener');
    },

    // Tarayıcı dosya seçicisi. Masaüstünde native dialog'a eşlenir.
    pickFiles({ accept = '', multiple = false } = {}) {
      if (!doc || typeof doc.createElement !== 'function') {
        return Promise.reject(new Error('Dosya seçici bu ortamda desteklenmiyor'));
      }
      return new Promise((resolve) => {
        const input = doc.createElement('input');
        input.type = 'file';
        input.accept = accept;
        input.multiple = !!multiple;
        input.style.display = 'none';
        if (doc.body && typeof doc.body.appendChild === 'function') doc.body.appendChild(input);
        input.addEventListener('change', () => {
          const files = Array.from(input.files || []);
          if (typeof input.remove === 'function') input.remove();
          resolve(files);
        });
        input.click();
      });
    },

    // Dosyayı okur (metin/ikili ayrımı çağıranın işidir).
    readFile(file) {
      if (!file) return Promise.reject(new Error('Dosya yok'));
      if (typeof file.arrayBuffer === 'function') return file.arrayBuffer();
      return Promise.reject(new Error('Dosya okunamadı'));
    }
  };
}
