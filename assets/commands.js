// Komut kaydı — eylemlerin tek listesi.
//
// Amaç: aynı iş (yeni dosya, paket oluştur, arşiv…) menüde, üst şeritte,
// hızlı erişimde ve masaüstü menüsünde farklı etiketlerle çoğalmasın.
// UI yalnız `id` ile bağlanır; etiket ve kısayol buradan okunur.
//
// `selector` bugünkü kararlı DOM kancasıdır (v2.500). v2.501'de Dosya menüsü
// aynı kimlikleri kullanacak; böylece davranış kopyalanmaz.
// Saf veri: DOM'a ve app.js'e bağımlı değildir.

export const COMMAND_GROUPS = Object.freeze({
  view: Object.freeze({ label: 'Görünüm', order: 10 }),
  file: Object.freeze({ label: 'Dosya', order: 20 })
});

export const COMMANDS = Object.freeze([
  Object.freeze({
    id: 'view.overview',
    label: 'Özet',
    group: 'view',
    view: 'overview',
    selector: '[data-view="overview"]',
    shortcut: 'Alt+1'
  }),
  Object.freeze({
    id: 'view.case',
    label: 'Dosya',
    group: 'view',
    view: 'case',
    selector: '[data-view="case"]',
    shortcut: 'Alt+2'
  }),
  Object.freeze({
    id: 'view.audio',
    label: 'Deliller',
    group: 'view',
    view: 'audio',
    selector: '[data-view="audio"]',
    shortcut: 'Alt+3'
  }),
  Object.freeze({
    id: 'view.questions',
    label: 'İnceleme',
    group: 'view',
    view: 'questions',
    selector: '[data-view="questions"]',
    shortcut: 'Alt+4'
  }),
  Object.freeze({
    id: 'view.report',
    label: 'Rapor',
    group: 'view',
    view: 'report',
    selector: '[data-view="report"]',
    shortcut: 'Alt+5'
  }),
  Object.freeze({
    id: 'view.process',
    label: 'Süreç',
    group: 'view',
    view: 'process',
    selector: '[data-view="process"]',
    shortcut: 'Alt+6'
  }),
  Object.freeze({
    id: 'case.new',
    label: 'Yeni dosya',
    group: 'file',
    selector: '#newCaseBtn',
    shortcut: 'Ctrl+N'
  }),
  Object.freeze({
    id: 'case.import',
    label: 'Paketten yükle',
    group: 'file',
    selector: '#importProjectBtn',
    shortcut: 'Ctrl+O'
  }),
  Object.freeze({
    id: 'case.export',
    label: 'Paket oluştur',
    group: 'file',
    selector: '#exportProjectBtn',
    shortcut: 'Ctrl+Shift+S'
  }),
  Object.freeze({
    id: 'case.merge',
    label: 'Birleştir',
    group: 'file',
    selector: '#mergeProjectBtn'
  }),
  Object.freeze({
    id: 'case.archive',
    label: 'Arşiv',
    group: 'file',
    selector: '#archiveBtn'
  }),
  Object.freeze({
    id: 'case.edit',
    label: 'Dosya bilgileri',
    group: 'file',
    selector: '#caseInfoBtn'
  })
]);

export function commandById(id) {
  return COMMANDS.find((c) => c.id === id) || null;
}

export function commandsInGroup(group) {
  return COMMANDS.filter((c) => c.group === group).sort((a, b) => a.id.localeCompare(b.id));
}
