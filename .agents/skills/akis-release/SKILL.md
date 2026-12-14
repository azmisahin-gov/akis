---
name: akis-release
description: AKİS uygulama sürümü, CHANGELOG, yol haritası, sürüm parametreleri, GitHub Pages yayını ve güvenli geri dönüş işlemleri için kullanılır.
triggers:
  - sürüm
  - yayın
  - release
  - APP_VERSION
  - CHANGELOG
  - GitHub Pages
  - geri dönüş
---

# AKİS sürüm ve yayın becerisi

## Ön koşul

- `AGENTS.md`, `docs/AGENT_2_DEVIR.md` ve `docs/YENI_OTURUM_TALIMATI.md` dosyalarını oku.
- Güncel sürümü `assets/app.js` içindeki `APP_VERSION` ve `version.json` üzerinden doğrula.
- `git status` ve son commit kontrol edilmeden dosya yazma.
- Yalnız dokümantasyon/ajan talimatı değişikliği için ürün sürümü artırma. Ürün kodu veya kullanıcıya dönük davranış değişikliği yoksa sahte release üretme.

## Proje sahibinin yayın yöntemi

- Proje sahibi AKİS'te doğrudan `main` üzerinde çalışmayı ve GitHub Pages'in bu daldan otomatik yayınlanmasını tercih eder.
- Varsayılan olarak feature branch, Pull Request, issue label veya tag oluşturma.
- Ürün sürümü tamamlanıp kabul edildikten sonra, proje sahibinin mevcut yöntemiyle `v2/<sürüm>` biçiminde aynı son commit'e işaret eden güvenli kopya dalı oluştur.
- `main` veya güvenli kopya üzerinde force push, geçmiş yeniden yazma ya da dal silme yapma.
- Geri dönüş gerektiğinde hedef commit ve aradaki değişiklikleri karşılaştır; güvenli, izlenebilir geri alma öner. Yıkıcı ref hareketi için açık kullanıcı izni olmadan işlem yapma.

## Sürüm zinciri

Yeni bir ürün sürümünde aşağıdaki noktaları birlikte güncelle ve test et:

1. `assets/app.js` içindeki `APP_VERSION` — tek sürüm kaynağı.
2. `CHANGELOG.md` — yeni sürüm, değişiklik ve **KULLANICI NE GÖRECEK** bölümü.
3. `docs/YOL_HARITASI.md` — güncel sürüm ve kapsam.
4. `index.html` — altı `?v=` parametresi (beş CSS + app.js).
5. `version.json` — dağıtılan sürüm.
6. `AGENTS.md`, `docs/DEVIR_NOTU.md` ve `docs/YENI_OTURUM_TALIMATI.md` — güncel devir durumu.

Sürüm tek bir konu olmalıdır. Başka bir özellik veya kapsam dışı temizlik ekleme.

## Doğrulama kapısı

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --kati
git log --oneline -3
git status --short
git ls-remote origin main
curl -s https://azmisahin-gov.github.io/akis/version.json
```

- Önce yerel testlerin sonucunu kaydet; başarılı olmayan testi başarılı diye sunma.
- Commit/push sonrasında GitHub Pages dağıtımının güncel commit için başarılı olduğunu kontrol et.
- Canlı `version.json` yeni sürüme eşleşmeden yayın tamamlandı deme.
- Yalnız eski commit veya eski workflow sonucu yeni commit'in doğrulaması değildir.
- Test/CI/Pages komutları bu çalışma ortamında çalıştırılamıyorsa kullanıcıya tam olarak hangilerinin çalıştırılmadığını bildir ve tamamlanmayı bekleyen kapı olarak bırak.
