// Görünüm kaydı — ray, sayfa başlığı ve rota için TEK KAYNAK.
// Saf veri: DOM'a dokunmaz; tarayıcı ve testler aynı dosyayı okur.
//
// `group` ray bölümünü belirler: "work" çalışma alanları, "guide" rehber.
// `render` uygulamadaki çizim fonksiyonunun adıdır; kaydın gerçekten
// karşılığı olduğunu `tools/duzen-testi.mjs` denetler.
// `navId` yalnız eski test/kanca kimliğini korumak için taşınır.
// `badge` ray sayacının kimliğidir (Deliller → audioCount).

export const VIEW_GROUPS = Object.freeze({
  work: Object.freeze({ label: 'Çalışma alanları', order: 10 }),
  guide: Object.freeze({ label: 'Rehber', order: 90 })
});

export const VIEW_GROUP_ORDER = Object.freeze(['work', 'guide']);

export const VIEWS = Object.freeze([
  Object.freeze({
    id: 'overview',
    label: 'Özet',
    title: 'Genel görünüm',
    eyebrow: 'ÇALIŞMA ALANI',
    icon: '▦',
    group: 'work',
    order: 10,
    render: 'renderOverview'
  }),
  Object.freeze({
    id: 'case',
    label: 'Dosya',
    title: 'Dosya bilgileri',
    eyebrow: 'DOSYA / AKİS',
    icon: '▤',
    group: 'work',
    order: 20,
    navId: 'navCase',
    render: 'renderCasePage'
  }),
  Object.freeze({
    id: 'audio',
    label: 'Deliller',
    title: 'Deliller',
    eyebrow: 'DELİLLER / AKİS',
    icon: '◖',
    group: 'work',
    order: 30,
    badge: 'audioCount',
    render: 'renderAudioList'
  }),
  Object.freeze({
    id: 'questions',
    label: 'İnceleme',
    title: 'İnceleme ve sorular',
    eyebrow: 'İNCELEME / AKİS',
    icon: '☷',
    group: 'work',
    order: 40,
    render: 'populateQuestionsForm'
  }),
  Object.freeze({
    id: 'report',
    label: 'Rapor',
    title: 'Rapor oluştur',
    eyebrow: 'RAPORLAMA / AKİS',
    icon: '▧',
    group: 'work',
    order: 50,
    render: 'renderReport'
  }),
  Object.freeze({
    id: 'process',
    label: 'Süreç',
    title: 'Bilirkişi süreç haritası',
    eyebrow: 'SÜREÇ HARİTASI / AKİS',
    icon: '◈',
    group: 'guide',
    order: 90,
    render: 'renderProcess'
  })
]);

export function viewById(id) {
  return VIEWS.find((v) => v.id === id) || null;
}

export function viewsInGroup(group) {
  return VIEWS.filter((v) => v.group === group).sort((a, b) => a.order - b.order);
}
