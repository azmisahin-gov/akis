#!/usr/bin/env bash
# AKİS tüm testleri çalıştırır. Herhangi biri kalırsa çıkış kodu 1 olur.
#
# Kullanım:  bash tools/test.sh
set -u
cd "$(dirname "$0")/.."

fail=0
echo "### Hesaplama birim testleri ###"
node tools/birim-testleri.mjs || fail=1

echo
echo "### Depolama/platform adaptör testi ###"
node tools/adaptor-testi.mjs || fail=1

echo
echo "### Rapor tutarlılık testi ###"
node tools/rapor-tutarlilik-testi.mjs || fail=1

echo
echo "### Sürüm tutarlılık testi ###"
node tools/surum-testi.mjs || fail=1

echo
echo "### Bağlam menüsü karar testi ###"
node tools/baglam-menusu-testi.mjs || fail=1

echo
echo "### Çoklu sekme yazma hakkı testi ###"
node tools/sekme-hakki-testi.mjs || fail=1

echo
echo "### Paylaşım gizliliği testi ###"
node tools/gizlilik-testi.mjs || fail=1

echo
echo "### Sayfa düzeni testi ###"
node tools/duzen-testi.mjs || fail=1

echo
echo "### Tasarım tutarlılık testi ###"
node tools/tasarim-testi.mjs || fail=1

echo
echo "### Sınırlılık denetimi (salt okunur) ###"
node tools/sinirlilik-denetimi.mjs sample_data/demo/AKIS_Demo_Kurgusal.akis >/dev/null || fail=1

echo
echo "### Temel bilirkişi raporu (deneysel) testi ###"
node tools/temel-rapor-testi.mjs || fail=1

echo
echo "### Veri şeması testi ###"
node tools/sema-testi.mjs || fail=1

echo
if [ "$fail" -eq 0 ]; then
  echo "== TÜM TESTLER GEÇTİ =="
else
  echo "== BAZI TESTLER KALDI =="
fi
exit "$fail"
