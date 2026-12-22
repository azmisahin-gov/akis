/**
 * Sayfa düzeni testi (v2.500).
 *
 * NEDEN: Gezinme etiketleri, sırası ve üst başlık üç ayrı yerde tutuluyordu
 * (index.html, switchView sabit tablosu, CSS sınıfları). Bir görünüm eklenince
 * diğer ikisi sessizce eskiyordu. Bu test, ray ile görünüm kaydını ve komut
 * kimliklerini birbirine bağlar.
 *
 * Çalıştırma: node tools/duzen-testi.mjs
 * Çıkış kodu 0 = tutarlı, 1 = sapma var.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VIEWS, VIEW_GROUP_ORDER, viewById } from '../assets/views.js';
import { COMMANDS, commandById, WORD_ACTIONS, wordActionById } from '../assets/commands.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

let failures = 0;
function check(label, ok, detail = '') {
  if (!ok) failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${detail ? '  → ' + detail : ''}`);
}

const html = read('index.html');
const app = read('assets/app.js');

console.log('== Sayfa düzeni / görünüm kaydı ==\n');

// 1) Görünüm kaydı tutarlı.
const ids = VIEWS.map((v) => v.id);
check('görünüm kimlikleri benzersiz', new Set(ids).size === ids.length, ids.join(', '));
check('her görünümün etiketi var', VIEWS.every((v) => v.label && v.label.trim()), '');
check('her görünümün başlığı var', VIEWS.every((v) => v.title && v.title.trim()), '');
check('her görünümün çizim fonksiyonu var', VIEWS.every((v) => v.render && v.render.trim()), '');
check(
  'görünüm grupları tanımlı',
  VIEWS.every((v) => VIEW_GROUP_ORDER.includes(v.group)),
  VIEWS.map((v) => `${v.id}:${v.group}`).join(', ')
);
const orders = VIEWS.map((v) => v.order);
check('görünüm sıraları benzersiz', new Set(orders).size === orders.length, orders.join(', '));
check('viewById bilinmeyen görünümde null döner', viewById('yok') === null);

// 2) Her görünümün DOM kabı var; her DOM kabının kaydı var.
const viewIds = [...html.matchAll(/<section class="view[^"]*" id="view-([^"]+)"/g)].map((m) => m[1]);
check('DOM görünüm sayısı = kayıt sayısı', viewIds.length === VIEWS.length, `${viewIds.length}/${VIEWS.length}`);
const domIdOf = (v) => v.domId || `view-${v.id}`;
for (const id of viewIds) check(`DOM görünümü kayıtlı: ${id}`, VIEWS.some((v) => domIdOf(v) === `view-${id}`));
for (const v of VIEWS) check(`kayıt için DOM kabı var: ${v.id}`, html.includes(`id="${domIdOf(v)}"`));

// 3) Ray düğmeleri kayıtla aynı.
const navButtons = [...html.matchAll(/<button class="nav-item[^"]*"[^>]*data-view="([^"]+)"[^>]*>/g)];
const navIds = navButtons.map((m) => m[1]);
check('ray düğmesi sayısı = kayıt sayısı', navIds.length === VIEWS.length, `${navIds.length}/${VIEWS.length}`);
check('ray kimlikleri benzersiz', new Set(navIds).size === navIds.length, navIds.join(', '));
for (const id of ids) check(`rayda görünüm var: ${id}`, navIds.includes(id));
for (const id of navIds) check(`ray görünümü kayıtlı: ${id}`, !!viewById(id));
for (const [tag, id] of navButtons.map((m) => [m[0], m[1]])) {
  check(`ray düğmesi komuta bağlı: ${id}`, tag.includes(`data-command="view.${id}"`));
}
check('eski Dosya kancası korunur', html.includes('id="navCase"'));
check('Deliller sayacı korunur', html.includes('id="audioCount"'));

// 4) Komut kaydı tutarlı.
const cids = COMMANDS.map((c) => c.id);
check('komut kimlikleri benzersiz', new Set(cids).size === cids.length, cids.join(', '));
check('her komutun etiketi var', COMMANDS.every((c) => c.label && c.label.trim()));
check('her komutun grubu var', COMMANDS.every((c) => c.group && c.group.trim()));
check('commandById bilinmeyen komutta null döner', commandById('yok') === null);
for (const c of COMMANDS) {
  const sel = c.selector || '';
  const ok = c.handler
    ? true
    : sel.startsWith('#')
      ? html.includes(`id="${sel.slice(1)}"`)
      : sel.startsWith('[data-view="')
        ? html.includes(sel.replace('[', '').replace(']', ''))
        : false;
  check(`komut hedefi DOM'da var: ${c.id}`, ok, sel);
}
const viewCommands = COMMANDS.filter((c) => c.view);
check('her görünüm için görünüm komutu var', viewCommands.length === VIEWS.length, `${viewCommands.length}/${VIEWS.length}`);
for (const v of VIEWS) check(`komut var: view.${v.id}`, cids.includes(`view.${v.id}`));

// 4a) Kelime eylemleri tek kaynak (v2.739): menü etiketleri app.js'te kopyalanmaz.
const wids = WORD_ACTIONS.map((a) => a.id);
check('kelime eylem kimlikleri benzersiz', new Set(wids).size === wids.length, wids.join(', '));
check('her kelime eyleminin etiketi var', WORD_ACTIONS.every((a) => a.label && a.label.trim()));
check('her kelime eyleminin ipucu var', WORD_ACTIONS.every((a) => a.hint && a.hint.trim()));
check('kelime eylemlerinde altı yol var', WORD_ACTIONS.length === 6, String(WORD_ACTIONS.length));
for (const id of ['word.play', 'word.loop', 'word.copyTime', 'word.tag', 'word.note', 'word.assist']) {
  check(`kelime eylemi kayıtlı: ${id}`, wids.includes(id));
}
check('wordActionById bilinmeyen eylemde null döner', wordActionById('yok') === null);
check('kelime menüsü kayıttan üretilir', /WORD_ACTIONS\.map/.test(app));

// 4b) Tek Dosya menüsü (v2.501): eylemler tek kapta, üst şeritte dağınık değil.
const fileMenuStart = html.indexOf('id="fileMenu"');
check('Dosya menüsü kabı var', fileMenuStart > -1);
check('Dosya menüsü düğmesi var', html.includes('id="fileMenuBtn"'));
check('menü düğmesi açılır menüyü bildirir', /id="fileMenuBtn"[^>]*aria-haspopup="menu"/.test(html) && /id="fileMenuBtn"[^>]*aria-controls="fileMenu"/.test(html));
for (const id of ['newCaseBtn', 'importProjectBtn', 'exportProjectBtn', 'mergeProjectBtn', 'archiveBtn']) {
  const pos = html.indexOf(`id="${id}"`);
  check(`dosya eylemi menüde: ${id}`, pos > fileMenuStart && pos < html.indexOf('</header>'));
}
const topActions = html.slice(html.indexOf('class="top-actions"'), html.indexOf('</div>', html.indexOf('class="top-actions"')));
check('üst şeritte dağınık paket düğmesi yok', !/id="(importProjectBtn|exportProjectBtn|mergeProjectBtn|newCaseBtn|archiveBtn)"/.test(topActions));
check('menü klavye/aç-kapat kodu var', /function setFileMenu\(/.test(app) && /function toggleFileMenu\(/.test(app) && /ArrowDown/.test(app));
check('menü dışarı tıklama ve Esc ile kapanır', /file-menu-wrap[\s\S]{0,120}setFileMenu\(false\)/.test(app) && /Escape[\s\S]{0,120}setFileMenu\(false\)/.test(app));
check('menü stili var', /\.file-menu\s*\{/.test(read('assets/shell.css')) && /\.file-menu\[hidden\]\s*\{\s*display:\s*none/.test(read('assets/shell.css')));

// 4c) Dosya formu tek evde (v2.502): çekmece yok, kapsam Dosya'da.
check('eski dosya çekmecesi kaldırıldı', !/id="caseDrawer"/.test(html));
check('dosya formu şablonu var', html.includes('id="caseFormTemplate"') && html.includes('id="caseForm"'));
check('form şablonu sayfaya klonlanır', /caseFormTemplate[\s\S]{0,500}cloneNode\(true\)/.test(app));
check('kapsam alanı yalnız Dosya formunda', (html.match(/id="assignmentScope"/g) || []).length === 1 && html.indexOf('id="assignmentScope"') > html.indexOf('id="caseForm"'));
check('İnceleme kapsam sekmesi taşımaz', !/data-qtab="scope"/.test(html) && !/data-qpane="scope"/.test(html));
check('kapsam düzenleme Dosya alanına gider', /\[data-scope-edit\][\s\S]{0,220}focusCaseField\('#assignmentScope'\)/.test(app));
check('Dosya bölüm navı var', /class="case-section-nav"/.test(app) && /data-case-section/.test(app));

// 4d) Deliller kaynakları tek evde (v2.503): diyalog yok, kaynaklar sayfada.
check('eski kaynak diyaloğu kaldırıldı', !/id="sourcesDialog"/.test(html) && !/id="closeSources"/.test(html));
check(
  'kaynak paneli Deliller sayfasında',
  /id="view-evidence"[\s\S]*id="sourcesPanel"[\s\S]*id="sourceSummary"/.test(html)
);
// v2.504 — İnceleme deşifre çalışma alanıdır; Deliller yalnız kaynak/envanter.
const evidenceBlock = html.slice(html.indexOf('id="view-evidence"'), html.indexOf('id="view-audio"'));
const reviewBlock = html.slice(html.indexOf('id="view-audio"'), html.indexOf('id="view-report"'));
check(
  'Deliller kayıt listesi ve deşifre taşımaz',
  evidenceBlock.length > 0 && !/id="audioList"|id="audioDetail"|id="questionsList"/.test(evidenceBlock)
);
check(
  'İnceleme kayıt listesi + deşifre taşır',
  reviewBlock.length > 0 && /id="audioList"/.test(reviewBlock) && /id="audioDetail"/.test(reviewBlock)
);
check('İnceleme soruları taşımaz (v2.719: Dosya → Sorular)', !/id="questionsList"/.test(reviewBlock));
check(
  'Dosya formu soruları taşır',
  /id="caseFormTemplate"[\s\S]*id="questionsList"/.test(html) && /id="case-sec-10"/.test(html)
);
check(
  'İnceleme tek çalışma alanıdır (sekme yok)',
  !/class="review-tabs"/.test(reviewBlock) && !/data-review-tab="questions"/.test(reviewBlock) && /id="reviewFocusBtn"/.test(reviewBlock)
);
check(
  'kaynak kartları sayfada',
  /id="sourcesPanel"[\s\S]*DİĞER KAYNAK/.test(html) &&
    /id="sourcesPanel"[\s\S]*id="uyapImportBtn"/.test(html) &&
    /id="sourcesPanel"[\s\S]*id="importDelilBtn"/.test(html)
);
check('envanter kaynak panelinde', /id="sourcesPanel"[\s\S]*id="delilInventory"/.test(html));
check('kaynak özeti panel başlığında', html.includes('id="sourcesPanelSummary"'));
check('kaynak diyaloğu açan düğme kalmadı', !/id="openSourcesBtn"/.test(html) && !/openSourcesBtn/.test(app));
check('kaynaklar sayfası diyalog açmaz', !/sourcesDialogClose/.test(app) && !/sourcesDialog/.test(app));
check('kaynak özeti paneli besler', /function renderSourceSummary\(\)[\s\S]{0,400}sourcesPanelSummary/.test(app));

// 4e) Rapor araç çubuğu grupları (v2.505): Belge / Kontrol / Çıktı.
const reportToolbarBlock = html.slice(html.indexOf('class="report-toolbar"'), html.indexOf('id="reportFullbar"'));
check(
  'rapor araç çubuğu üç grup taşır',
  ['Belge', 'Kontrol', 'Teslim'].every((label) => reportToolbarBlock.includes(`>${label}</span>`)) &&
    (reportToolbarBlock.match(/class="report-group"/g) || []).length === 3
);
for (const id of [
  'reportDocs',
  'reportOutlineBtn',
  'reportSettingsBtn',
  'reportModeBtn',
  'reportStatus',
  'reportDueChip',
  'deliveryOpenBtn'
]) {
  check(`rapor düğmesi grupta: ${id}`, reportToolbarBlock.includes(`id="${id}"`));
}
check('belge eylemleri ayrı kapta', html.includes('id="reportDocActions"'));
check('çıktı grubu ayrı kapta', html.includes('id="reportOutputGroup"'));
// v2.682 — TEK ÇIKTI: "Belgeler ve Teslim" penceresi; tek ZIP.
const deliveryDialog = (html.match(/<dialog id="deliveryDialog"[\s\S]*?<\/dialog>/) || [''])[0];
const outGroup = (reportToolbarBlock.match(/id="reportToolbarActions"[\s\S]*?<\/div>/) || [''])[0];
check('teslim grubu tek düğme', (outGroup.match(/<button/g) || []).length === 1 && /id="deliveryOpenBtn"/.test(outGroup));
check('tek teslim penceresi var', /id="deliveryDialog"/.test(html) && !/id="outputDialog"/.test(html));
check('teslim penceresi belge seti + ZIP taşır', /id="deliveryDocs"/.test(deliveryDialog) && /id="deliveryZipBtn"/.test(deliveryDialog));
check('teslim penceresi UYAP alındısı taşır', /id="uyapAt"/.test(deliveryDialog) && /id="deliveryChecklist"/.test(deliveryDialog));
check('bireysel çıktı düğmesi kalmadı', !/id="downloadUdfBtn"/.test(html) && !/id="downloadDocxBtn"/.test(html) && !/id="reportPrintBtn2"/.test(html) && !/id="downloadCombinedUdfBtn"/.test(html));
check('maskeli paylaşım kopyası düğmesi var', html.includes('id="reportShareCopyBtn"'));
check('ZIP iki biçimi yazar', /UDF \(UYAP\) ve DOCX \(Word kopyası\)/.test(deliveryDialog));
check('üst yazı çıktısı rapor ekranında değil', !/letterUdfQuickBtn/.test(html));
check(
  'üst yazıda belge/kontrol gizlenir, çıktı kalır',
  /toggle\('#reportDocActions', !isLetter\)/.test(app) &&
    /toggle\('#reportControlGroup', !isLetter\)/.test(app) &&
    !/toggle\('#reportOutputGroup', !isLetter\)/.test(app)
);
check('Rehber ray başlığı var', /rail-caption[^>]*>Rehber</.test(html) && /rail-caption/.test(app));
check('Süreç rehber grubunda', /rail-caption[\s\S]{0,200}data-view="process"/.test(html));

// 4f) Depolama/platform adaptörü (v2.506): tek kapı, doğrudan erişim yok.
check('depolama adaptörü sürümlü import', /from '\.\/storage\/index\.js\?v=/.test(app));
check('platform adaptörü sürümlü import', /from '\.\/platform\/index\.js\?v=/.test(app));
check('app.js doğrudan indexedDB açmaz', !/indexedDB\.open/.test(app));
check('durum yazımı storage.writeState kullanır', /persistPayloadFor\(appState\)[\s\S]{0,700}storage\.writeState\(/.test(app));
check('blob yazımı storage.putAsset kullanır', /async function storeBlob[\s\S]{0,160}storage\.putAsset/.test(app));
check('indirme platform.downloadBlob kullanır', /function downloadBlob[\s\S]{0,160}platform\.downloadBlob/.test(app));
check('pano platform.clipboardWrite kullanır', /platform\.clipboardWrite/.test(app));
check('kota storage.estimate kullanır', /storage\.estimate\(\)/.test(app));
check('adaptör testi var', fs.existsSync(path.join(ROOT, 'tools/adaptor-testi.mjs')));
check('adaptör testi koşuya bağlı', /adaptor-testi\.mjs/.test(read('tools/test.sh')));


// 4g) Kabuk ve gezinme sağlamlaştırma (v2.508).
check('ray düğmesi aktif görünümü aria-current ile bildirir', /aria-current="page"/.test(app));
check(
  'switchView aria-current günceller',
  /nav-item\[data-view\][\s\S]{0,320}aria-current/.test(app)
);
check(
  'index.html başlangıç rayında aria-current var',
  /data-view="overview"[^>]*aria-current="page"/.test(html)
);

// 4h) Formlar ve veri girişi (v2.509).
const noType = [...html.matchAll(/<button\b[^>]*>/g)].filter((m) => !/\btype=/.test(m[0]));
check('tüm düğmelerde type var', noType.length === 0, `${noType.length} düğme: ${noType.slice(0, 3).map((m) => m[0].slice(0, 40)).join(' · ')}`);
check(
  'rapor bölüm onay kutusu etiketli',
  /data-report-section="\$\{esc\(key\)\}"[^>]*aria-label/.test(app)
);
check(
  'kişi alanları etiketli',
  /aria-label="Kişi kodu"/.test(app) && /aria-label="Etiket"/.test(app) && /aria-label="Yaş aralığı"/.test(app)
);
const layerCss = read('assets/reading-layer.css');
check(
  'Dosya sayfası masaüstünde kaydırılır',
  /@media \(min-width: 901px\)[\s\S]{0,400}#view-case\s*\{[^}]*overflow-y:\s*auto/.test(layerCss)
);
check(
  'ekip ızgarası daralabilir',
  /#teamList\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/.test(layerCss)
);

// 4i) Tablo erişilebilirliği (v2.511).
const thsNoScope = [...app.matchAll(/<th\b[^>]*>/g)].filter((m) => !/\bscope=/.test(m[0]));
check('tablo başlıklarında scope var', thsNoScope.length === 0, `${thsNoScope.length} başlık`);

// 4j) Katmanlar: çekmece rolü, odak tuzağı, Esc, kaydırma kilidi (v2.512).
const drawerIds = ['settingsDrawer', 'notebookDrawer', 'reportSide', 'letterSide', 'reportSectionEditor'];
for (const id of drawerIds) {
  const tag = (html.match(new RegExp(`<aside[^>]*id="${id}"[^>]*>`)) || [''])[0];
  check(`çekmece role=dialog: ${id}`, /role="dialog"/.test(tag));
  check(`çekmece aria-modal: ${id}`, /aria-modal="true"/.test(tag));
  check(`çekmece adı: ${id}`, /aria-label="[^"]+"/.test(tag));
}
check('çekmece katman denetleyicisi var', /function openDrawerLayer\(/.test(app) && /function closeDrawerLayer\(/.test(app));
check('çekmece kapatıcıları tek kayıtta', /const DRAWER_CLOSERS = \{/.test(app));
check('Esc ve Tab çekmecede yakalanır', /activeDrawer[\s\S]{0,400}e\.key === 'Tab'/.test(app));
check('katman kaydırma kilidi sınıfı', /layer-open/.test(app) && /body\.layer-open/.test(read('assets/reading-layer.css')));
check('ana alan kaydırma kilidi satır içi', /layerBodyLock[\s\S]{0,900}setProperty\('overflow'/.test(app));
check('ilerleme penceresi Esc ile kapanabilir', !/delilProgressDialog'\)\?\.addEventListener\('cancel', \(e\) => e\.preventDefault\(\)\)/.test(app));

// 4k) Geri bildirim ve dayanıklılık (v2.513).
check('depolama şeridinde yeniden dene var', /id="storageRetry"/.test(app) && /storageRetry[\s\S]{0,160}persistNow\(\)/.test(app));
check('kayıt hatası şeridinde yeniden dene var', /id="saveFailureRetry"/.test(app) && /saveFailureRetry[\s\S]{0,160}persistNow\(\)/.test(app));
check('depolama şeridi role=alert', /storageBanner[\s\S]{0,600}setAttribute\('role', 'alert'\)/.test(app));
check('kayıt hatası şeridi role=alert', /saveFailureBanner[\s\S]{0,900}setAttribute\('role', 'alert'\)/.test(app));
check('paket yükleme hatası görünür', /Paketten yükleme başarısız/.test(app));
check('delil paketi hatası görünür', /Delil paketi yüklenemedi/.test(app));

// 4l) TEK EV MATRİSİ (v2.518): her iş tek yerde; dosya kapsamlı eylemler
// üst şeritten çıkar, kendi görünümüne taşınır.
const sectionOf = (id) => {
  const start = html.indexOf(`id="${id}"`);
  if (start < 0) return '';
  const next = html.indexOf('<section class="view', start + 1);
  return html.slice(start, next > -1 ? next : html.length);
};
const topbarHtml = (html.match(/<header class="topbar">[\s\S]*?<\/header>/) || [''])[0];
const statusbarHtml = (html.match(/<footer class="statusbar"[\s\S]*?<\/footer>/) || [''])[0];
const settingsHtml = (html.match(/<aside class="drawer" id="settingsDrawer"[\s\S]*?<\/aside>/) || [''])[0];
const reportHtml = sectionOf('view-report');
const caseHtml = sectionOf('view-case');
const reviewHtml = sectionOf('view-audio');
const overviewHtml = sectionOf('view-overview');
const helpContent = read('assets/help-content.js');
check('toplu çözümleme İnceleme’de', /id="startQueueBtn"/.test(reviewHtml) && !/id="startQueueBtn"/.test(settingsHtml));
check('rapor metinleri Rapor’da', /id="openTextsBtn"/.test(reportHtml) && !/id="openTextsBtn"/.test(settingsHtml));
check('Ayarlar metin bağlantısı taşımaz', !/id="settingsTextsRow"/.test(html) && !/id="settingsTextCount"/.test(html));
check('not defteri Dosya’da', /id="notebookBtn"/.test(caseHtml) && !/id="notebookBtn"/.test(topbarHtml));
check('işlem geçmişi üst şeritte değil', !/id="undoBtn"/.test(topbarHtml) && /id="undoBtn"/.test(statusbarHtml));
check('örnek dosyalar Yardım’da', !/id="loadSamplesBtn"/.test(overviewHtml) && /id="loadSamplesBtn"/.test(helpContent));
check('durum çubuğu model göstergesi taşımaz', !/id="sbModel"/.test(html));
check('Ayarlar dört sekme', (html.match(/data-settings-tab="/g) || []).length === 4);
check('Ayarlar yardımcı bölümü', /data-settings-section="assistant"/.test(html) && /id="laProvider"/.test(html));

// 4m) v2.518/v2.519 — Ayarlar bölümleri kesin ayrılır; Dosya sayfası sekmeli.
check('Ayarlar sekmeleri display sızmasını kapatır', /function applySettingsTab[\s\S]{0,500}setHidden\(/.test(app));
check('Dosya bölümleri sekmeli', /function initCaseSectionTabs/.test(app) && /\.case-section-btn\.is-on/.test(read('assets/shell.css')));
check('Yardım örnek düğmesi kart olarak biçimlenir', /#helpDialog \.help-sample-btn/.test(read('assets/shell.css')));

// 5) switchView sabit etiket/numara tablosu kullanmaz.
check('switchView görünüm kaydını kullanır', /const view = viewById\(name\)/.test(app));
check('switchView sabit etiket tablosu taşımaz', !/const labels = \{\s*overview:/.test(app));
check('üst şeritte sabit 0N / AKİS numarası yok', !/`0\$\{\['overview'/.test(app));
check('bölüm tanıtımlarında sabit 0N / numarası yok', !/class="eyebrow">0\d \/ (DOSYA|İNCELEME|RAPORLAMA)/.test(html));
check('ray VIEWS kaydından çizilir', /function renderRail\(\)[\s\S]{0,400}VIEWS\.filter/.test(app));
check('ray düğmeleri data-command taşır', /data-command="view\.\$\{v\.id\}"/.test(app));

// 6) Kabuk katmanı ve yükleme sırası.
check('shell.css var', fs.existsSync(path.join(ROOT, 'assets/shell.css')));
const iTokens = html.indexOf('tokens.css');
const iApp = html.indexOf('app.css');
const iShell = html.indexOf('shell.css');
const iLayer = html.indexOf('reading-layer.css');
check('tokens → app → shell → reading-layer sırası', iTokens > -1 && iTokens < iApp && iApp < iShell && iShell < iLayer);

// 7) Yinelenen DOM kimliği yok (form alanı sessizce iki yere bağlanmasın).
const domIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const dup = domIds.filter((id, i) => domIds.indexOf(id) !== i);
check('index.html yinelenen kimlik taşımaz', dup.length === 0, [...new Set(dup)].join(', '));

console.log(`\n== Sonuç: ${failures === 0 ? 'TÜM KONTROLLER GEÇTİ' : `${failures} kaldı`} ==`);
process.exit(failures ? 1 : 0);
