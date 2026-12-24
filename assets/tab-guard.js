// Çoklu sekme YAZMA HAKKI — saf durum makinesi (DOM yok, tarayıcı API'si yok).
//
// NEDEN: Aynı dosya iki sekmede açıksa her sekme TÜM durumu yazar; son yazan
// diğerinin işini ezer. v2.84'te yeni sekme "sahip" oluyor, eski sekme yazmayı
// bırakıyordu. Ama bırakma TEK YÖNLÜYDÜ: ikinci sekme kapanınca hak geri
// gelmiyordu. Kullanıcı ekranda onaylamaya devam ediyor, hiçbir şey diske
// yazılmıyor, yenileyince emeği yok oluyordu (v2.898'de yeniden üretildi).
//
// Kural:
//   - Açılışta her sekme "claim" yayınlar; yazıcı olan bırakır (tek yazıcı).
//   - Sahip sekme kapanırken "release" yayınlar; bekleyen sekme hakkı ALIR.
//   - Sahip sessizce ölürse (çökme, süreç sonu, release yok) bekleyen sekme
//     "ping" atar; yanıt gelmezse süre aşımında hakkı DEVRALIR.
//   - İki sekme aynı anda devralırsa kimlik sırası (küçük olan) belirler;
//     böylece iki yazıcı oluşmaz.
//   - bfcache'ten dönüşte sayfa "resume" ile hakkı yeniden ister.

export const TAB_CHANNEL_NAME = 'akis.tab';
export const TAB_TAKEOVER_MS = 3000;
export const TAB_PING_MS = 1200;

export function createTabGuard(opts = {}) {
  const id = String(opts.id || '');
  const takeoverMs = Number.isFinite(opts.takeoverMs) ? Number(opts.takeoverMs) : TAB_TAKEOVER_MS;
  const pingMs = Number.isFinite(opts.pingMs) ? Number(opts.pingMs) : TAB_PING_MS;
  let writer = true;
  let pendingSince = null;
  let lastPingAt = -Infinity;

  const claim = (takeover) => (takeover ? { type: 'claim', id, takeover: true } : { type: 'claim', id });

  return {
    id,
    isWriter() {
      return writer;
    },
    announce() {
      return claim(false);
    },
    // bfcache'ten dönüş: sayfa bellekte geri geldi, hakkı yeniden ister.
    resume() {
      writer = true;
      pendingSince = null;
      lastPingAt = -Infinity;
      return claim(false);
    },
    // Kapanışta çağrılır: yalnız yazıcı bırakır.
    unload() {
      return writer ? { type: 'release', id } : null;
    },
    receive(msg) {
      const m = msg && typeof msg === 'object' ? msg : null;
      if (!m || typeof m.type !== 'string' || !m.id || String(m.id) === id) return null;
      if (m.type === 'claim') {
        if (!writer) {
          if (m.takeover) pendingSince = null;
          return null;
        }
        // Devralma yarışı: küçük kimlik kazanır, büyük olan çekilir.
        if (m.takeover && id < String(m.id)) return null;
        writer = false;
        pendingSince = null;
        return { changed: true, writer: false };
      }
      if (m.type === 'release') {
        if (writer) return null;
        writer = true;
        pendingSince = null;
        lastPingAt = -Infinity;
        return { changed: true, writer: true };
      }
      if (m.type === 'ping') {
        return writer ? { reply: { type: 'alive', id } } : null;
      }
      if (m.type === 'alive') {
        pendingSince = null;
        return null;
      }
      return null;
    },
    // Periyodik yoklama. Döner: {ping} | {changed, writer, reason, claim} | null
    tick(now = Date.now()) {
      if (writer) return null;
      if (pendingSince != null) {
        if (now - pendingSince < takeoverMs) return null;
        writer = true;
        pendingSince = null;
        lastPingAt = now;
        return { changed: true, writer: true, reason: 'timeout', claim: claim(true) };
      }
      if (now - lastPingAt < pingMs) return null;
      pendingSince = now;
      lastPingAt = now;
      return { ping: { type: 'ping', id } };
    }
  };
}
