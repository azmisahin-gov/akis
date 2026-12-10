/* AKİS · İnceleme 2.0 — prototip etkileşimi.
   Amaç: yeni yerleşimin çalışma hissini göstermek. Kalıcı veri yazmaz. */

const DURATION = 47.0;
const SPEAKERS = {
  S1: { name: 'Kiracı', color: '#2f6fed' },
  S2: { name: 'Ev sahibi', color: '#1f8a5b' },
};
const STATUS = {
  approved: { label: 'Onaylandı', cls: 'ok' },
  inaudible: { label: 'Anlaşılmadı', cls: 'warn' },
  relisten: { label: 'Yeniden dinle', cls: 'warn' },
  pending: { label: 'Bekliyor', cls: '' },
};
const segments = [
  { id: 1, start: 0, end: 7.2, speaker: 'S1', status: 'approved', text: 'Merhaba, geçen ay yatırdığım yirmi dört bin lira depozito ile ilgili konuşmak istiyorum.' },
  { id: 2, start: 7.9, end: 13.8, speaker: 'S2', status: 'pending', text: 'Evet, evi teslim aldığımda duvarlarda boya ihtiyacı vardı.' },
  { id: 3, start: 14.2, end: 18.2, speaker: 'S2', status: 'pending', text: 'Boya masrafını depozitodan düşeceğimi söylemiştim.' },
  { id: 4, start: 18.5, end: 24.8, speaker: 'S1', status: 'approved', text: 'Evi teslim ederken anahtarları verdim ve teslim tutanağını da imzaladık.' },
  { id: 5, start: 25.2, end: 31.4, speaker: 'S1', status: 'approved', text: 'Tutanakta duvarların temiz olduğu yazıyor.' },
  { id: 6, start: 31.8, end: 37.1, speaker: 'S2', status: 'approved', text: 'Tutanağı hatırlıyorum ama sonradan bir usta çağırdım. Faturayı bulursam sana göndereceğim.' },
  { id: 7, start: 37.5, end: 47.0, speaker: 'S1', status: 'approved', text: 'Faturayı ve hangi kalem için kesildiğini görmek istiyorum. Kalan tutarın da hesabıma iade edilmesini bekliyorum.' },
];

const RECORDS = {
  1: {
    title: 'KAYIT-01', kind: 'audio', icon: '♫',
    meta: 'audio/wav · 2.01 MB · 00:47 · Kaynak: USB flaş bellek',
    state: 'Kontrol sürüyor', stateCls: 'ok', counter: '5/7', badge: 'Kurgusal sentetik kayıt',
  },
  2: {
    title: 'KAYIT-02', kind: 'audio', icon: '♫',
    meta: 'audio/wav · 1.64 MB · 00:38 · Kaynak: USB flaş bellek',
    state: 'Kontrol tamam', stateCls: 'done', counter: '7/7', badge: 'Kurgusal sentetik kayıt',
  },
  3: {
    title: 'KAYIT-03', kind: 'audio', icon: '♫',
    meta: 'audio/wav · 1.55 MB · 00:36 · Kaynak: USB flaş bellek',
    state: 'İnceleme bekliyor', stateCls: '', counter: '0/7', badge: 'Kurgusal sentetik kayıt',
  },
  4: {
    title: 'KAYIT-04', kind: 'video', icon: '▣',
    meta: 'video/mp4 · 18.4 MB · 00:47 · Kaynak: USB flaş bellek',
    state: 'Video · ses incelemesi', stateCls: 'warn', counter: '3/7', badge: 'Video dosyası',
  },
};
const framesByRecord = { 1: [], 2: [], 3: [], 4: [] };

const state = {
  record: 1,
  selectedId: 2,
  filter: 'all',
  search: '',
  playing: false,
  position: 0,
  speed: 1,
  zoom: 1,
  loop: false,
  layers: { wave: true, spek: false, speakers: true, video: true },
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
const fmtShort = (sec) => `${sec.toFixed(1).replace('.', ',')} sn`;

/* ---------- Transcript ---------- */
function filteredSegments() {
  return segments.filter((s) => {
    if (state.filter === 'pending' && s.status !== 'pending') return false;
    if (state.filter === 'approved' && s.status !== 'approved') return false;
    if (state.filter === 'issue' && s.status === 'approved') return false;
    if (state.search && !s.text.toLocaleLowerCase('tr').includes(state.search.toLocaleLowerCase('tr'))) return false;
    return true;
  });
}
function highlight(text) {
  if (!state.search) return esc(text);
  const i = text.toLocaleLowerCase('tr').indexOf(state.search.toLocaleLowerCase('tr'));
  if (i < 0) return esc(text);
  return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + state.search.length)) + '</mark>' + esc(text.slice(i + state.search.length));
}
function renderSegments() {
  const rows = filteredSegments();
  const host = $('#segments');
  if (!rows.length) {
    host.innerHTML = '<div class="empty-note">Bu filtreye uyan bölüm yok. Filtreyi “Tümü” yapın veya aramayı temizleyin.</div>';
    return;
  }
  host.innerHTML = rows
    .map((s) => {
      const sp = SPEAKERS[s.speaker] || { name: 'Belirsiz', color: '#8a9aac' };
      const st = STATUS[s.status] || STATUS.pending;
      return `<div class="seg-row ${s.id === state.selectedId ? 'is-on' : ''}" data-id="${s.id}" role="listitem" tabindex="0">
        <div class="seg-time"><b>${fmt(s.start)}</b>${fmt(s.end)}</div>
        <div class="seg-main">
          <div class="seg-top">
            <span class="seg-num">#${String(s.id).padStart(2, '0')}</span>
            <span class="speaker ${s.speaker === 'S2' ? 's2' : 's1'}"><i></i>${esc(s.speaker)} · ${esc(sp.name)}</span>
            ${s.status === 'approved' ? '<span class="badge ok">Onaylandı</span>' : '<span class="badge warn">Bekliyor</span>'}
          </div>
          <div class="seg-text">${highlight(s.text || '—')}</div>
        </div>
        <div class="seg-side">
          <span class="dur">${fmtShort(s.end - s.start)}</span>
          <span class="badge ${st.cls}">${st.label}</span>
        </div>
      </div>`;
    })
    .join('');
  $$('.seg-row').forEach((row) => {
    row.addEventListener('click', () => selectSegment(Number(row.dataset.id)));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); selectSegment(Number(row.dataset.id)); }
    });
  });
}

/* ---------- Inspector ---------- */
function selectedSegment() {
  return segments.find((s) => s.id === state.selectedId) || segments[0];
}
function renderInspector() {
  const s = selectedSegment();
  const idx = segments.indexOf(s);
  $('#inspTitle').textContent = `Bölüm ${idx + 1} / ${segments.length}`;
  $('#segText').value = s.text;
  $('#startIn').value = timecode(s.start);
  $('#endIn').value = timecode(s.end);
  $('#durOut').textContent = fmtShort(Math.max(0, s.end - s.start));
  $('#charCount').textContent = `${s.text.length} karakter`;
  $$('#statusGrid .status-btn').forEach((b) => b.classList.toggle('on', b.dataset.status === s.status));
  $$('#speakerPick .speaker-btn').forEach((b) => b.classList.toggle('on', b.dataset.speaker === s.speaker));
}
function currentRecord() {
  return RECORDS[state.record] || RECORDS[1];
}
function renderRecord() {
  const r = currentRecord();
  $('#recordTitle').textContent = r.title;
  $('#recordMeta').textContent = r.meta;
  const st = $('#recordState');
  st.textContent = r.state;
  st.className = `state ${r.stateCls}`;
  $('#recordCounter').textContent = r.counter;
  $('#recordBadge').textContent = r.badge;
  $('#fileIcon').textContent = r.icon;
  const isVideo = r.kind === 'video';
  if (!isVideo) $('#videoModal').hidden = true;
  $$('.record-card').forEach((c) => c.classList.toggle('is-on', Number(c.dataset.record) === state.record));
  $('#visualHint').textContent = isVideo
    ? 'Video karesi alınabilir. Görüntü içeriği incelenmez; kare yalnız bağlam ve delil kaydı içindir.'
    : 'Bu kayıt ses dosyasıdır; video karesi alınamaz. Görsel bağlam yalnız video kayıtlarında kullanılır.';
  $('#layerNote').textContent = isVideo
    ? 'Video görüntü katmanı; içerik incelenmez.'
    : 'Video katmanı yalnız video kayıtlarında açılır.';
  applyLayers();
  renderFrames();
}
function renderFrames() {
  const host = $('#frameList');
  const r = currentRecord();
  if (r.kind !== 'video') { host.innerHTML = ''; return; }
  const frames = framesByRecord[state.record] || [];
  if (!frames.length) {
    host.innerHTML = '<p class="hint">Henüz kare alınmadı. Kaydı istediğiniz ana getirin ve “Kare al”a basın.</p>';
    return;
  }
  host.innerHTML = frames
    .map((f, i) => `<div class="frame-card">
      <span class="frame-thumb" aria-hidden="true"></span>
      <span class="frame-meta"><b>${esc(f.time)}</b><small>Kare ${i + 1} · SHA-256 hesaplandı</small></span>
      <label><input type="checkbox" data-frame="${i}" ${f.include ? 'checked' : ''}> Rapora ekle</label>
    </div>`)
    .join('');
  $$('#frameList input[data-frame]').forEach((cb) => cb.addEventListener('change', (e) => {
    framesByRecord[state.record][Number(e.target.dataset.frame)].include = e.target.checked;
  }));
}
function selectRecord(id) {
  state.record = id;
  state.position = 0;
  renderRecord();
  updatePlayhead();
}
function timecode(sec) {
  const ms = Math.round(sec * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const rest = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(rest).padStart(3, '0')}`;
}
function selectSegment(id) {
  state.selectedId = id;
  renderSegments();
  renderInspector();
  const s = selectedSegment();
  state.position = s.start;
  updatePlayhead();
  const row = $(`.seg-row[data-id="${id}"]`);
  if (row) row.scrollIntoView({ block: 'nearest' });
}
function nextSegment(dir = 1) {
  const idx = segments.findIndex((s) => s.id === state.selectedId);
  const next = clamp(idx + dir, 0, segments.length - 1);
  selectSegment(segments[next].id);
}

/* ---------- Canvas ---------- */
const bars = Array.from({ length: 260 }, (_, i) => {
  const n = Math.abs(Math.sin(i * 0.19) * 0.55 + Math.sin(i * 0.47 + 1.2) * 0.3 + Math.sin(i * 1.13 + 0.4) * 0.15);
  return clamp(0.12 + n * 0.88, 0.1, 1);
});
function setupCanvas(canvas, cssHeight) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.floor(rect.width));
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(cssHeight * dpr);
  canvas.style.height = cssHeight + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h: cssHeight };
}
function drawWave() {
  const canvas = $('#wave');
  if (canvas.hidden) return;
  const { ctx, w, h } = setupCanvas(canvas, 92);
  ctx.clearRect(0, 0, w, h);
  // yatay kılavuz
  ctx.strokeStyle = '#e8edf3';
  ctx.lineWidth = 1;
  for (let y = 12; y < h; y += 20) {
    ctx.beginPath(); ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); ctx.stroke();
  }
  const mid = h / 2;
  const bw = Math.max(2, Math.floor(w / bars.length * 0.62));
  const gap = w / bars.length;
  ctx.fillStyle = '#224b70';
  bars.forEach((v, i) => {
    const bh = Math.max(2, v * (h - 14));
    const x = i * gap;
    ctx.globalAlpha = 0.55 + v * 0.45;
    ctx.fillRect(x, mid - bh / 2, bw, bh);
  });
  ctx.globalAlpha = 1;
  // playhead
  const x = (state.position / DURATION) * w;
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(x, 6, 4, 0, Math.PI * 2); ctx.fill();
}
function drawLanes() {
  const canvas = $('#lanes');
  if (canvas.hidden) return;
  const { ctx, w, h } = setupCanvas(canvas, 46);
  ctx.clearRect(0, 0, w, h);
  ctx.font = '600 9px "Cascadia Mono", Consolas, monospace';
  ctx.textBaseline = 'middle';
  const laneH = 18;
  const top = 4;
  const lanes = [
    { key: 'S1', y: top },
    { key: 'S2', y: top + laneH + 4 },
  ];
  ctx.strokeStyle = '#edf1f6';
  ctx.lineWidth = 1;
  lanes.forEach((l) => {
    ctx.fillStyle = '#8a9aac';
    ctx.fillText(l.key, 6, l.y + laneH / 2);
    ctx.strokeStyle = '#edf1f6';
    ctx.beginPath(); ctx.moveTo(24, l.y + laneH / 2 + .5); ctx.lineTo(w, l.y + laneH / 2 + .5); ctx.stroke();
  });
  segments.forEach((s) => {
    const lane = lanes.find((l) => l.key === s.speaker);
    if (!lane) return;
    const x = (s.start / DURATION) * (w - 28) + 24;
    const x2 = (s.end / DURATION) * (w - 28) + 24;
    ctx.fillStyle = SPEAKERS[s.speaker]?.color || '#8a9aac';
    ctx.globalAlpha = s.id === state.selectedId ? 0.95 : 0.45;
    roundRect(ctx, x, lane.y + 2, Math.max(3, x2 - x - 1), laneH - 4, 3);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}
function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, h / 2, w / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawSpec() {
  const canvas = $('#spec');
  if (canvas.hidden) return;
  const { ctx, w, h } = setupCanvas(canvas, 60);
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#14283f';
  ctx.fillRect(0, 0, w, h);
  const step = 3;
  for (let x = 0; x < w; x += step) {
    const v = Math.abs(Math.sin(x * 0.07) * 0.45 + Math.sin(x * 0.19 + 1) * 0.3 + Math.sin(x * 0.41) * 0.2);
    const bh = 4 + v * (h - 8);
    const hue = 190 + Math.sin(x * 0.05) * 40;
    ctx.fillStyle = `hsla(${hue}, 70%, ${35 + v * 30}%, .9)`;
    ctx.fillRect(x, h - bh, step - 1, bh);
  }
}
function paintVideoFrame(ctx, w, h) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#24394e');
  sky.addColorStop(.55, '#31495f');
  sky.addColorStop(1, '#1b2c3c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  const buildings = [
    [0.03, .30, .16, .48], [0.20, .42, .12, .36], [0.34, .24, .18, .54],
    [0.55, .36, .13, .42], [0.70, .20, .20, .58], [0.92, .34, .12, .44],
  ];
  ctx.fillStyle = '#3a5268';
  for (const [bx, by, bw, bh] of buildings) {
    ctx.fillRect(bx * w, by * h, bw * w, bh * h);
    ctx.fillStyle = 'rgba(255,255,255,.06)';
    for (let yy = by * h + 6; yy < (by + bh) * h - 6; yy += Math.max(6, h * 0.06)) {
      ctx.fillRect(bx * w + 4, yy, Math.max(1, bw * w - 8), 1);
    }
    ctx.fillStyle = '#3a5268';
  }
  ctx.fillStyle = '#28333e';
  ctx.fillRect(0, h * 0.72, w, h * 0.28);
  ctx.fillStyle = '#c9b15b';
  ctx.fillRect(0, h * 0.72, w, Math.max(1, h * 0.015));
  const t = state.position / DURATION;
  const carW = Math.max(18, w * 0.1);
  const carH = Math.max(10, h * 0.11);
  const carX = w * 0.08 + t * (w - w * 0.08 - carW - w * 0.05);
  ctx.fillStyle = 'rgba(0,0,0,.28)';
  ctx.beginPath();
  ctx.ellipse(carX + carW / 2, h * 0.88, carW * 0.55, Math.max(2, h * 0.03), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  roundRect(ctx, carX, h * 0.80, carW, carH, Math.max(2, h * 0.025));
  ctx.fill();
  ctx.fillStyle = '#1b2c3c';
  ctx.fillRect(carX + carW * 0.18, h * 0.80 - carH * 0.35, carW * 0.62, carH * 0.4);
  ctx.fillStyle = 'rgba(255,255,255,.9)';
  ctx.font = `600 ${Math.min(16, Math.max(9, h * 0.06))}px "Cascadia Mono", Consolas, monospace`;
  ctx.fillText(`KAMERA 04 · ${fmt(state.position)}`, Math.max(8, w * 0.035), h - Math.max(8, h * 0.07));
}
function drawFrameCanvas(canvas) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(rect.width * dpr);
  canvas.height = Math.floor(rect.height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  paintVideoFrame(ctx, rect.width, rect.height);
}
function drawVideoFrame() {
  const stage = $('#videoStage');
  const modal = $('#videoModal');
  const smallVisible = stage && !stage.hidden;
  const modalVisible = modal && !modal.hidden;
  if (!smallVisible && !modalVisible) return;
  if (smallVisible) drawFrameCanvas($('#videoCanvas'));
  if (modalVisible) {
    drawFrameCanvas($('#videoBig'));
    const mt = $('#modalTime');
    if (mt) mt.textContent = fmt(state.position);
  }
}
function applyLayers() {
  const isVideo = currentRecord().kind === 'video';
  const wave = $('#wave');
  const lanes = $('#lanes');
  const spec = $('#spec');
  const stage = $('#videoStage');
  const videoBtn = $('#videoLayerBtn');
  wave.hidden = !state.layers.wave;
  lanes.hidden = !state.layers.speakers;
  spec.hidden = !state.layers.spek;
  stage.hidden = !(isVideo && state.layers.video);
  if (stage.hidden) $('#videoModal').hidden = true;
  videoBtn.disabled = !isVideo;
  videoBtn.classList.toggle('is-on', isVideo && state.layers.video);
  $$('.layer-btn[data-layer]').forEach((b) => {
    const key = b.dataset.layer;
    if (key === 'video') return;
    b.classList.toggle('is-on', !!state.layers[key]);
  });
  requestAnimationFrame(() => {
    if (!wave.hidden) drawWave();
    if (!lanes.hidden) drawLanes();
    if (!spec.hidden) drawSpec();
    if (!stage.hidden) drawVideoFrame();
  });
}
function buildRuler() {
  const host = $('#ruler');
  host.innerHTML = '';
  for (let t = 0; t <= DURATION; t += 5) {
    const span = document.createElement('span');
    span.style.left = `${(t / DURATION) * 100}%`;
    span.textContent = fmt(t);
    host.appendChild(span);
  }
}
function updatePlayhead() {
  drawWave();
  const s = segments.find((x) => state.position >= x.start && state.position < x.end) || segments[segments.length - 1];
  $('#curTime').textContent = fmt(state.position);
  const vt = $('#videoTime');
  if (vt) vt.textContent = fmt(state.position);
  drawVideoFrame();
  if (s) {
    $('#liveSpk').textContent = s.speaker;
    $('#liveText').textContent = `${SPEAKERS[s.speaker]?.name || 'Konuşmacı'} konuşuyor`;
  }
}
function seekFromEvent(e) {
  const canvas = $('#wave');
  const rect = canvas.getBoundingClientRect();
  const x = clamp(e.clientX - rect.left, 0, rect.width);
  state.position = (x / rect.width) * DURATION;
  updatePlayhead();
}

/* ---------- Playback (simulated) ---------- */
let raf = null;
let last = 0;
function playLoop(ts) {
  if (!state.playing) return;
  if (!last) last = ts;
  const dt = (ts - last) / 1000;
  last = ts;
  state.position += dt * state.speed;
  if (state.position >= DURATION) {
    if (state.loop) state.position = 0;
    else { state.position = DURATION; pause(); }
  }
  updatePlayhead();
  raf = requestAnimationFrame(playLoop);
}
function play() {
  state.playing = true;
  last = 0;
  $('#playBtn').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  raf = requestAnimationFrame(playLoop);
}
function pause() {
  state.playing = false;
  if (raf) cancelAnimationFrame(raf);
  $('#playBtn').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
}
function togglePlay() { state.playing ? pause() : play(); }

/* ---------- Wire up ---------- */
function applyStatus(status) {
  const s = selectedSegment();
  s.status = status;
  renderSegments();
  renderInspector();
  updateCounts();
}
function updateCounts() {
  const approved = segments.filter((s) => s.status === 'approved').length;
  const pending = segments.filter((s) => s.status === 'pending').length;
  const pct = Math.round((approved / segments.length) * 100);
  const chips = $$('.chip');
  const byFilter = { all: segments.length, pending, approved, issue: segments.filter((s) => s.status === 'inaudible' || s.status === 'relisten').length };
  chips.forEach((c) => {
    const n = c.querySelector('b');
    if (n) n.textContent = byFilter[c.dataset.filter] ?? 0;
  });
  $('.progress i').style.width = pct + '%';
  $('.progress-wrap b').textContent = `%${pct}`;
  $('.transcript-foot span').textContent = `${segments.length} bölüm · ${approved} onaylı · ${pending} bekliyor`;
}

function init() {
  buildRuler();
  drawWave();
  drawLanes();
  renderSegments();
  renderInspector();
  renderRecord();
  updateCounts();

  $$('.record-card').forEach((c) => c.addEventListener('click', () => selectRecord(Number(c.dataset.record))));
  $$('.layer-btn[data-layer]').forEach((b) => b.addEventListener('click', () => {
    const key = b.dataset.layer;
    if (key === 'video' && currentRecord().kind !== 'video') return;
    state.layers[key] = !state.layers[key];
    applyLayers();
  }));
  const captureFrame = () => {
    if (currentRecord().kind !== 'video') return;
    framesByRecord[state.record].push({ time: fmt(state.position), include: true });
    renderFrames();
  };
  $('#captureFrame').addEventListener('click', captureFrame);
  $('#captureFrame2').addEventListener('click', captureFrame);
  $('#expandVideo').addEventListener('click', () => {
    if (currentRecord().kind !== 'video') return;
    $('#videoModal').hidden = false;
    drawVideoFrame();
  });
  $('#closeVideoModal').addEventListener('click', () => { $('#videoModal').hidden = true; });
  $('#videoModal').addEventListener('click', (e) => {
    if (e.target === $('#videoModal')) $('#videoModal').hidden = true;
  });

  $('#playBtn').addEventListener('click', togglePlay);
  $('#speedSel').addEventListener('change', (e) => {
    const map = { '0,75×': .75, '1×': 1, '1,25×': 1.25, '1,5×': 1.5, '2×': 2 };
    state.speed = map[e.target.value] || 1;
  });
  $('#loopBtn').addEventListener('click', (e) => {
    state.loop = !state.loop;
    e.currentTarget.classList.toggle('on', state.loop);
  });
  $('#zoomIn').addEventListener('click', () => {
    state.zoom = clamp(state.zoom + .25, 1, 2);
    $('#zoomLabel').textContent = `${state.zoom.toFixed(2).replace(/0$/, '').replace(/\.$/, '')}×`;
  });
  $('#zoomOut').addEventListener('click', () => {
    state.zoom = clamp(state.zoom - .25, 1, 2);
    $('#zoomLabel').textContent = `${state.zoom.toFixed(2).replace(/0$/, '').replace(/\.$/, '')}×`;
  });
  $('#wave').addEventListener('click', seekFromEvent);

  $$('.chip').forEach((c) => c.addEventListener('click', () => {
    state.filter = c.dataset.filter;
    $$('.chip').forEach((x) => x.classList.toggle('is-on', x === c));
    renderSegments();
  }));
  $('#searchInput').addEventListener('input', (e) => {
    state.search = e.target.value.trim();
    renderSegments();
  });
  $$('#statusGrid .status-btn').forEach((b) => b.addEventListener('click', () => applyStatus(b.dataset.status)));
  $$('#speakerPick .speaker-btn').forEach((b) => b.addEventListener('click', () => {
    selectedSegment().speaker = b.dataset.speaker;
    renderSegments();
    renderInspector();
    drawLanes();
  }));
  $('#prevSeg').addEventListener('click', () => nextSegment(-1));
  $('#nextSeg').addEventListener('click', () => nextSegment(1));
  $('#saveNext').addEventListener('click', () => {
    applyStatus('approved');
    nextSegment(1);
  });
  $('#segText').addEventListener('input', (e) => {
    const s = selectedSegment();
    s.text = e.target.value;
    $('#charCount').textContent = `${s.text.length} karakter`;
    renderSegments();
  });
  ['#startIn', '#endIn'].forEach((sel) => $(sel).addEventListener('change', () => {
    const s = selectedSegment();
    const parse = (v) => {
      const m = String(v).match(/(\d+):(\d+):(\d+)[.,](\d+)/);
      return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000 : s.start;
    };
    s.start = clamp(parse($('#startIn').value), 0, DURATION);
    s.end = clamp(parse($('#endIn').value), s.start + .1, DURATION);
    renderInspector();
    renderSegments();
    drawLanes();
  }));

  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); nextSegment(-1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); nextSegment(1); }
    else if (e.key === 'Enter') { e.preventDefault(); applyStatus('approved'); nextSegment(1); }
  });

  $('#dismissBanner').addEventListener('click', () => {
    $('.proto-banner').hidden = true;
    document.querySelector('.app').style.height = '100dvh';
  });
  window.addEventListener('resize', () => { drawWave(); drawLanes(); drawSpec(); drawVideoFrame(); });
}

document.addEventListener('DOMContentLoaded', init);
