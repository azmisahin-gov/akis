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
  share: Object.freeze({ label: 'Paylaşım', order: 15 }),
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
    id: 'view.evidence',
    label: 'Deliller',
    group: 'view',
    view: 'evidence',
    selector: '[data-view="evidence"]',
    shortcut: 'Alt+3'
  }),
  Object.freeze({
    id: 'view.review',
    label: 'İnceleme',
    group: 'view',
    view: 'review',
    selector: '[data-view="review"]',
    shortcut: 'Alt+4'
  }),
  Object.freeze({
    id: 'view.atolye',
    label: 'Atölye',
    group: 'view',
    view: 'atolye',
    selector: '[data-view="atolye"]'
  }),
  Object.freeze({
    id: 'view.workload',
    label: 'İş yükü',
    group: 'view',
    view: 'workload',
    selector: '[data-view="workload"]'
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
    id: 'view.diagnostics',
    label: 'Denetim',
    group: 'view',
    view: 'diagnostics',
    selector: '[data-view="diagnostics"]'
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
  }),
  Object.freeze({
    id: 'share.privacyToggle',
    label: 'Gizli kopya aç/kapat',
    group: 'share',
    selector: '#privacyCopyBtn'
  }),
  Object.freeze({
    id: 'share.copyMasked',
    label: 'Paylaşım için kopyala (kişisel veriler maskeli)',
    group: 'share',
    selector: '#shareCopyBtn'
  }),
  Object.freeze({
    id: 'share.curtain',
    label: 'Perdeyi göster (ekranı gizle)',
    group: 'share',
    selector: '#privacyCurtainBtn'
  }),
  Object.freeze({
    id: 'share.maskedView',
    label: 'Gizli görünümü aç (ekranı maskele)',
    group: 'share',
    handler: true
  })
]);

export function commandById(id) {
  return COMMANDS.find((c) => c.id === id) || null;
}

// Komut paleti süzgeci: etiket, kimlik ve grup adı üzerinde Türkçe küçük harf
// araması. Saf; DOM'a dokunmaz.
export function searchCommands(query) {
  const q = String(query == null ? '' : query).trim().toLocaleLowerCase('tr-TR');
  if (!q) return COMMANDS.slice();
  return COMMANDS.filter((c) => {
    const group = (COMMAND_GROUPS[c.group] && COMMAND_GROUPS[c.group].label) || '';
    return `${c.label} ${c.id} ${group} ${c.shortcut || ''}`.toLocaleLowerCase('tr-TR').includes(q);
  });
}

export function commandsInGroup(group) {
  return COMMANDS.filter((c) => c.group === group).sort((a, b) => a.id.localeCompare(b.id));
}

// KELİME EYLEMLERİ — deşifre listesindeki bir kelimeye sağ tık/uzun bas.
// Saf veri: DOM yok. Menü etiketleri app.js'te kopyalanmaz; test aynı listeyi
// okur. `needsTime` false olan eylemler kelime zamanı olmadan da çalışır.
export const WORD_ACTIONS = Object.freeze([
  Object.freeze({
    id: 'word.play',
    label: 'Kelimeyi dinlet',
    hint: 'Kelimenin çevresindeki kısa pencereyi çalar.',
    needsTime: true
  }),
  Object.freeze({
    id: 'word.loop',
    label: 'A–B döngüsü',
    hint: 'Kelimenin çevresinde A–B döngüsü kurar.',
    needsTime: true
  }),
  Object.freeze({
    id: 'word.copyTime',
    label: 'Zamanı kopyala',
    hint: 'Kelimenin başlangıç zamanını panoya kopyalar.',
    needsTime: true
  }),
  Object.freeze({
    id: 'word.tag',
    label: 'Etiket ekle',
    hint: 'İmleci kelimenin sonuna koyup hızlı etiket menüsünü açar.',
    needsTime: false
  }),
  Object.freeze({
    id: 'word.note',
    label: 'Not ekle',
    hint: 'Bu bölüme bağlı çalışma notunu açar.',
    needsTime: false
  }),
  Object.freeze({
    id: 'word.assist',
    label: 'Yerel yardımcı',
    hint: 'Seçim bu kelimeyi kapsıyorsa seçimi, yoksa yalnız bu kelimeyi yerel modele gönderir; kabul etmeden metne yazılmaz.',
    needsTime: false
  })
]);

export function wordActionById(id) {
  return WORD_ACTIONS.find((a) => a.id === id) || null;
}
