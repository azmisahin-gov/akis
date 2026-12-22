/**
 * Paylaşım gizliliği (gizli kopya) testleri.
 *
 * NEDEN: Kullanıcı sayfayı kopyalayıp paylaştığında kişisel verilerin
 * gitmemesi güvenlik iddiasıdır. İddia ölçülmeden bırakılamaz. Bu betik saf
 * maskeleme modülünü sınar; DOM ve ağ gerekmez.
 *
 * Çalıştırma:  node tools/gizlilik-testi.mjs
 * Çıkış kodu 0 = tüm testler geçti, 1 = en az bir test kaldı.
 */
import {
  privacyMaskEntries,
  maskShareText,
  privacyCopyPayload,
  shareCopyText,
  isTckn
} from '../assets/privacy.js';

let failures = 0;
function check(label, ok, detail = '') {
  if (!ok) failures++;
  console.log(`${ok ? 'GEÇTİ' : 'KALDI'}  ${label}${detail ? '  → ' + detail : ''}`);
}
function eq(label, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  check(label, ok, ok ? '' : `beklenen ${JSON.stringify(want)} · gelen ${JSON.stringify(got)}`);
}

const CASE = {
  parties: {
    plaintiff: 'Ahmet Yılmaz',
    plaintiffCounsel: 'Av. Zeynep Kaya',
    defendant: 'Mehmet Demir',
    defendantCounsel: ''
  },
  expert: { name: 'Dr. Ayşe Öztürk', registryNo: '12345' },
  court: 'İstanbul 1. Asliye Hukuk Mahkemesi',
  fileNo: '2026/214',
  team: [{ name: 'Ali Veli', institution: 'Adli Tıp Kurumu' }],
  materials: [
    { id: 'm1', fileName: 'ahmet gorusme.mp3' },
    { id: 'm2', fileName: 'mehmet kayit.m4a' }
  ]
};
const RECORD_PAIRS = [
  ['ahmet gorusme.mp3', 'KAYIT-01'],
  ['mehmet kayit.m4a', 'KAYIT-02']
];

console.log('== Gizli kopya: maskeleme testleri ==\n');

// 1) Deterministik sözlük
const e1 = privacyMaskEntries(CASE, { recordPairs: RECORD_PAIRS });
const e2 = privacyMaskEntries(CASE, { recordPairs: RECORD_PAIRS });
eq('sözlük deterministik (aynı kayıt → aynı sözlük)', e1, e2);
const alias = (v) => (e1.find((x) => x.value === v) || {}).alias;
eq('taraf → K1', alias('Ahmet Yılmaz'), 'K1');
eq('vekil → K2', alias('Av. Zeynep Kaya'), 'K2');
eq('karşı taraf → K3', alias('Mehmet Demir'), 'K3');
eq('bilirkişi → B1', alias('Dr. Ayşe Öztürk'), 'B1');
eq('mahkeme → MAHKEME-1', alias('İstanbul 1. Asliye Hukuk Mahkemesi'), 'MAHKEME-1');
eq('dosya no → DOSYA-1', alias('2026/214'), 'DOSYA-1');
eq('ekip üyesi → E1', alias('Ali Veli'), 'E1');
eq('kurum → KURUM-1', alias('Adli Tıp Kurumu'), 'KURUM-1');
eq('kayıt adı → KAYIT-01', alias('ahmet gorusme.mp3'), 'KAYIT-01');

// 2) Adlar ve yapısal kimlikler
const text = [
  'Ahmet Yılmaz (0532 123 45 67) ile Mehmet Demir görüştü.',
  'TCKN 10000000146, IBAN TR33 0006 1005 1978 6457 8413 26.',
  'E-posta: ahmet@example.com. Mahkeme: İstanbul 1. Asliye Hukuk Mahkemesi.',
  'Dosya 2026/214 · Kayıt: ahmet gorusme.mp3 · Kod: S1 / KAYIT-01.'
].join('\n');
const masked = maskShareText(text, e1);
check('kişi adı maskelendi', !masked.includes('Ahmet Yılmaz') && masked.includes('K1'));
check('karşı taraf maskelendi', !masked.includes('Mehmet Demir') && masked.includes('K3'));
check('telefon maskelendi', !masked.includes('0532 123 45 67') && masked.includes('0*** *** ** **'));
check('sabit hat maskelendi', !maskShareText('Sabit 0212 123 45 67', e1).includes('0212 123 45 67'));
check('TCKN maskelendi', !masked.includes('10000000146') && masked.includes('***********'));
check('IBAN maskelendi', !masked.includes('TR33 0006') && masked.includes('TR**'));
check('e-posta maskelendi', !masked.includes('ahmet@example.com') && masked.includes('[e-posta gizlendi]'));
check('mahkeme maskelendi', !masked.includes('İstanbul 1. Asliye') && masked.includes('MAHKEME-1'));
check('dosya no maskelendi', !masked.includes('2026/214') && masked.includes('DOSYA-1'));
check('kayıt adı maskelendi', !masked.includes('ahmet gorusme.mp3') && masked.includes('KAYIT-01'));
check('kodlar korunur (S1)', masked.includes('S1'));
check('takma ad korunur (KAYIT-01)', masked.includes('KAYIT-01'));

// 3) Türkçe büyük/küçük harf ve sözcük sınırı
const upper = maskShareText('AHMET YILMAZ ve Ahmet Yılmaz', e1);
check('Türkçe büyük harf eşleşir', !upper.includes('AHMET YILMAZ') && !upper.includes('Ahmet Yılmaz'));
const boundary = maskShareText('Ali Veli geldi; Aliler gelmedi.', e1);
check('uzun ad tek parça maskelenir', boundary.includes('E1 geldi'));
check('sözcük içi eşleşmez (Aliler korunur)', boundary.includes('Aliler'));
const shortAlias = privacyMaskEntries({ parties: { plaintiff: 'Ali' } });
check('kısa ad sözcük olarak maskelenir', maskShareText('Ali geldi', shortAlias).includes('K1'));
check('kısa ad başka sözcüğün içinde değişmez', maskShareText('Aliler geldi', shortAlias).includes('Aliler'));

// 4) Idempotent + değişiklik yoksa dokunma
const twice = maskShareText(masked, e1);
eq('iki kez maskeleme aynı sonucu verir', twice, masked);
eq('değişiklik yoksa payload null', privacyCopyPayload('Merhaba dünya', e1), null);
const payload = privacyCopyPayload('Ahmet Yılmaz', e1);
check('payload metni maskeli', payload && payload.text === 'K1');
check('payload HTML kaçışlı', payload && payload.html.includes('<pre') && !payload.html.includes('<script'));

// 5) TCKN sağlaması
check('geçerli TCKN', isTckn('10000000146'));
check('geçersiz TCKN maskelenmez', !isTckn('12345678901'));
check('rastgele 11 hane maskeleme yapmaz', maskShareText('12345678901', e1).includes('12345678901'));

// 6) Kısa rakam değeri yıl sanılmasın
const yearCase = privacyMaskEntries({ expert: { registryNo: '2026' } });
check('4 haneli sicil sözlüğe girmez', yearCase.length === 0);
check('yıl metni bozulmaz', maskShareText('2026 yılında', yearCase).includes('2026'));

// 7) Tanınmayan özel ad maskelenmez (dürüst sınır)
const unknown = maskShareText('Tanık Serkan konuştu.', e1);
check('tanınmayan özel ad korunur (sınır belgelenir)', unknown.includes('Serkan'));

// 8) Tarih ve sayılar korunur
const numbers = maskShareText('Bugün 22.12.2026 · 26 sa 55 dk · 101 bölüm', e1);
eq('tarih ve sayılar değişmez', numbers, 'Bugün 22.12.2026 · 26 sa 55 dk · 101 bölüm');

// 9) Paylaşım için kopyala: mod kapalı olsa da maskeler + başlık taşır.
const share = shareCopyText('Ahmet Yılmaz 0532 123 45 67', e1);
check('paylaşım metni başlık taşır', share.startsWith('[Paylaşım kopyası — kişisel veriler maskelendi]'));
check('paylaşım metni adı maskeler', share.includes('K1') && !share.includes('Ahmet Yılmaz'));
check('paylaşım metni telefonu maskeler', share.includes('0*** *** ** **'));
eq('boş paylaşım metni boş döner', shareCopyText('   ', e1), '');

console.log(`\n== Sonuç: ${failures === 0 ? 'tüm testler geçti' : failures + ' test kaldı'} ==`);
process.exit(failures === 0 ? 0 : 1);
