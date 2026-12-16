// AKİS — spektrogram FFT işçisi (v2.782).
// Ana iş parçacığı yalnız sesi çözer ve örnekleri gönderir; FFT burada çalışır.
// Algoritma `assets/app.js` içindeki `fftMagnitude` ile aynıdır. Worker sınırı
// olduğu için ayrı dosyada tutulur; çıktı aynı dB verisidir.
function fftMagnitude(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wr = Math.cos(ang);
    const wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cwr = 1;
      let cwi = 0;
      const half = len >> 1;
      for (let k = 0; k < half; k++) {
        const ur = re[i + k];
        const ui = im[i + k];
        const vr = re[i + k + half] * cwr - im[i + k + half] * cwi;
        const vi = re[i + k + half] * cwi + im[i + k + half] * cwr;
        re[i + k] = ur + vr;
        im[i + k] = ui + vi;
        re[i + k + half] = ur - vr;
        im[i + k + half] = ui - vi;
        const nwr = cwr * wr - cwi * wi;
        cwi = cwr * wi + cwi * wr;
        cwr = nwr;
      }
    }
  }
  const mag = new Float32Array(n);
  for (let i = 0; i < n; i++) mag[i] = Math.sqrt(re[i] * re[i] + im[i] * im[i]);
  return mag;
}

self.onmessage = (e) => {
  const msg = e.data || {};
  const id = msg.id;
  try {
    const samples = msg.samples;
    const sampleRate = Number(msg.sampleRate) || 16000;
    const cols = Math.max(1, Math.floor(Number(msg.cols) || 1));
    const fftSize = Math.max(64, Math.floor(Number(msg.fftSize) || 512));
    const n = samples.length;
    const bins = fftSize >> 1;
    const hop = Math.max(1, Math.floor((n - fftSize) / Math.max(1, cols - 1)));
    const out = new Float32Array(cols * bins);
    const re = new Float32Array(fftSize);
    const im = new Float32Array(fftSize);
    const hann = new Float32Array(fftSize);
    for (let i = 0; i < fftSize; i++) hann[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (fftSize - 1));
    let maxDb = -Infinity;
    let minDb = Infinity;
    for (let x = 0; x < cols; x++) {
      const start = x * hop;
      for (let i = 0; i < fftSize; i++) {
        const idx = start + i;
        re[i] = (idx < n ? samples[idx] : 0) * hann[i];
        im[i] = 0;
      }
      const mag = fftMagnitude(re, im);
      for (let b = 0; b < bins; b++) {
        const db = 20 * Math.log10(mag[b] + 1e-6);
        out[x * bins + b] = db;
        if (db > maxDb) maxDb = db;
        if (db < minDb) minDb = db;
      }
    }
    self.postMessage(
      {
        id,
        ok: true,
        cols,
        bins,
        data: out,
        minDb,
        maxDb,
        fftSize,
        sampleRate,
        duration: n / sampleRate
      },
      [out.buffer]
    );
  } catch (err) {
    self.postMessage({ id, ok: false, error: String((err && err.message) || err) });
  }
};
