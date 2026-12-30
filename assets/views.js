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
    route: 'ozet',
    label: 'Özet',
    title: 'Genel görünüm',
    eyebrow: 'ÇALIŞMA ALANI',
    icon: 'overview',
    group: 'work',
    order: 10,
    render: 'renderOverview'
  }),
  Object.freeze({
    id: 'case',
    route: 'dosya',
    label: 'Dosya',
    title: 'Dosya bilgileri',
    eyebrow: 'DOSYA / AKİS',
    icon: 'case',
    group: 'work',
    order: 20,
    navId: 'navCase',
    render: 'renderCasePage'
  }),
  Object.freeze({
    // v2.504 — Deliller yalnız kaynak/envanter sayfasıdır.
    id: 'evidence',
    route: 'deliller',
    label: 'Deliller',
    title: 'Delil kaynakları ve envanter',
    eyebrow: 'DELİLLER / AKİS',
    icon: 'evidence',
    group: 'work',
    order: 30,
    badge: 'audioCount',
    render: 'renderEvidencePage'
  }),
  Object.freeze({
    // v2.504 — İnceleme = deşifre çalışma alanı (kayıt listesi + deşifre +
    // sorular). DOM kabuğu `view-audio` kimliğini korur: deşifre yerleşiminin
    // tek kaynağı `#view-audio` CSS kapsamıdır.
    id: 'review',
    route: 'inceleme',
    label: 'İnceleme',
    title: 'İnceleme ve deşifre',
    eyebrow: 'İNCELEME / AKİS',
    icon: 'review',
    group: 'work',
    order: 40,
    domId: 'view-audio',
    render: 'renderReviewPage'
  }),
  Object.freeze({
    // v2.887 — Özet atölyesi AYRI SAYFA: raporun içinde popup değil; kendi
    // kaydırması, rotası ve kapısı var. Taslak rapora/şemaya yazılmaz.
    id: 'atolye',
    route: 'atolye',
    label: 'Atölye',
    title: 'Özet atölyesi',
    eyebrow: 'ATÖLYE / DENEYSEL',
    icon: 'atolye',
    group: 'work',
    order: 42,
    render: 'renderAtolyePage'
  }),
  Object.freeze({
    // v2.851 — İş yükü AYRI SAYFA: Özet kısa kalır, ölçüm/tahmin kendi
    // sayfasında derinleşir. Özet'te yalnız dört sayılık mini özet ve bağlantı var.
    id: 'workload',
    route: 'is-yuku',
    label: 'İş yükü',
    title: 'İş yükü ve tamamlanma tahmini',
    eyebrow: 'İŞ YÜKÜ / AKİS',
    icon: 'clock',
    group: 'work',
    order: 45,
    render: 'renderWorkloadPage'
  }),
  Object.freeze({
    id: 'report',
    route: 'rapor',
    label: 'Rapor',
    title: 'Rapor oluştur',
    eyebrow: 'RAPORLAMA / AKİS',
    icon: 'report',
    group: 'work',
    order: 50,
    render: 'renderReport'
  }),
  Object.freeze({
    // v2.965 — DENETİM: açık dosyanın verisinden kişisel veri içermeyen
    // tanı raporu üretir; kullanıcı bunu geliştiriciye gönderebilir.
    id: 'diagnostics',
    route: 'denetim',
    label: 'Denetim',
    title: 'Denetim ve tanı raporu',
    eyebrow: 'DENETİM / AKİS',
    icon: 'shield',
    group: 'work',
    order: 55,
    render: 'renderDiagnosticsPage'
  }),
  Object.freeze({
    id: 'process',
    route: 'surec',
    label: 'Süreç',
    title: 'Bilirkişi süreç haritası',
    eyebrow: 'SÜREÇ HARİTASI / AKİS',
    icon: 'process',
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
