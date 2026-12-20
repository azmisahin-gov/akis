# Deşifre Gösterim Standardı — Plan

> **Durum:** Plan aşaması. Bu belge, deşifrede **yarım kalan kelime**, **tekrar**
> ve **kendini düzeltme** gibi konuşma olaylarının nasıl yazılacağını tek
> standarda bağlar. Uygulama ve rapor metni değişikliği kullanıcı onayı ister.
> Uygulama sırası: [`UYGULAMA_SIRASI_PLANI.md`](UYGULAMA_SIRASI_PLANI.md) → **S2**.
> **Durum (2026-12-14): v2.740’ta uygulandı ve yayınlandı.** Öneriler kabul edildi:
> `…` tek karakter, `çu-` tiresi bitişik, `[kesik]` cümle/ifade için, köşeli
> parantez sistemi korunur, rapor anahtarı tam sözlük, eski metinler toplu
> değiştirilmez.

## 1. Bugünkü durum

- Hızlı etiketlerde **`[kesik]`** var: “Kelime veya cümle yarım kaldı.”
- **`[anlaşılmaz]`**, **`[şüpheli]`**, **`[tahmin]`** gibi anlaşılırlık etiketleri var.
- Raporda **“Deşifre gösterim anahtarı”** (`notationKey`) bölümü var; metin
  işaretleri `QUICK_TAG_DEFS`, gözlem işaretleri `OBS_DEFS` üzerinden üretilir.
- **Eksik:** kelime düzeyinde yarım kalma (`çu-`), durak/tamamlanmamış düşünce
  (`…`), tekrar ve kendini düzeltme için açık, tek biçimli bir kural yok.
  `[kesik]` etiketi kelimeyi **tahmin etmeden** korumak için yeterli değil;
  ayrıca `[kesik]` cümle/ifade için de kullanılıyor.

## 2. Önerilen standard

| Olay | Yazım | Kural |
|---|---|---|
| Kelimeye başlayıp bırakma | `çu-` | Duyulan ses dizisi yazılır, kelime **tamamlanmaz**. Tahmin yok. |
| Hece/ek yarıda kesilme | `çuu-`, `çuuğ-` | Gerçekten duyulan sesler korunur; uydurma tamamlama yok. |
| Duraksama / tamamlanmamış düşünce | `…` | Üç nokta; **içerik atlaması değildir**. Atlama ayrıca belirtilir. |
| Tekrar | `ben, ben` | Duyulduğu gibi yazılır; silinmez, “düzeltilmez”. |
| Kendini düzeltme | `şey, kıyafeti` | İlk ifade de kalır; ikinci ifade de yazılır. Aradaki ses/durak korunur. |
| Anlaşılmıyor | `[anlaşılmaz]` | Mevcut etiket; kelime uydurulmaz. |
| Duyulmuyor | `[duyulmuyor]` | Mevcut etiket; ses yok/çok kısık. |
| Konuşma dışı davranış | `[gülüşme]`, `[öksürük]`… | Mevcut gözlem/etiket sistemi; ayrı parantez biçimi icat edilmez. |
| Cümle/ifade kesilmesi | `[kesik]` | Mevcut etiket; kelime düzeyinde `çu-` tercih edilir. |

### Örnek

Duyulan:

> “Ben, yani ben, ben sen istediğinde ben çu- çuuğ- kıyafeti çıkardım, astım.”

Yazım:

> “Ben, yani ben, ben sen istediğinde ben çu- çuuğ- kıyafeti çıkardım, astım.”

Kurallar:
- `çu-` ve `çuuğ-` **olduğu gibi** kalır; “çıkardım” diye tamamlanmaz.
- Tekrarlar (`ben, ben`) silinmez.
- Kendini düzeltme (`şey, kıyafeti`) iki parça hâlinde korunur.
- Ses duyulmuyorsa `[anlaşılmaz]`; tahmin yürütülmez.

## 3. Nerede gösterilecek?

1. **Deşifre metni:** işaretler metnin içinde görünür.
2. **Rapor “Deşifre gösterim anahtarı”:** yeni işaretler bu tabloya eklenir.
3. **Üç çıktı (HTML/DOCX/UDF):** aynı anahtar ve aynı satırlar.
4. **Yardım:** “Hızlı etiketler” ve “Deşifre gösterim anahtarı” bölümlerinde
   kısa örnek.

## 4. Teknik tasar

- Yeni **`NOTATION_DEFS`** (tek kaynak): `code`, `label`, `hint`, `example`,
  `reportHint`. `QUICK_TAG_DEFS`’ten ayrı tutulur; çünkü `çu-` bir “etiket”
  değil, metin yazım kuralıdır.
- `notationKey` tablosu `NOTATION_DEFS` + `QUICK_TAG_DEFS` + `OBS_DEFS`’ten
  üretilir. Kopya metin yok.
- Hızlı etiket menüsüne **“Yarım kelime (-)”** ve **“Duraksama (…)”** gibi
  metin ekleme düğmeleri eklenebilir; bunlar imleç konumuna yazılır.
- Otomatik tamamlama/tahmin **yok**. `çu-` yazımı kullanıcı tarafından yapılır.
- Rapor anahtarında “yalnız kullanılan işaretler” filtresi ayrı bir karar;
  varsayılan tam sözlük kalabilir (tanımsız işaret bırakmamak için).

## 5. Aşamalar

| Aşama | İçerik | Not |
|---|---|---|
| **A** | `NOTATION_DEFS` + yardım + rapor anahtarı | Metin değişmez; yalnız sözlük |
| **B** | Hızlı ekleme düğmeleri (`-`, `…`) | İmleç konumuna |
| **C** | Rapor üç çıktı testi + “tanımsız işaret yok” denetimi | HTML/DOCX/UDF |
| **D** | Kullanıcı standardı onayı | Örnekli kör okuma |

## 6. Test ve kabul

- `NOTATION_DEFS` her satırı `notationKey` tablosunda görünür.
- `çu-`, `çuuğ-`, `…`, tekrar ve kendini düzeltme örnekleri üç çıktıda aynı.
- Metinde geçen her `[...]` etiketi anahtarda tanımlı; tanımsız işaret uyarısı.
- Otomatik tamamlama yok; `çu-` metni olduğu gibi korunur.
- Rapor metni dışında (HTML/DOCX/UDF) fark yok.

## 7. Kararlar (2026-12-14, uygulandı)

> **Karar:** 1) `…` tek karakter. 2) `çu-` tiresi bitişik. 3) `[kesik]` cümle/
> ifade için kalır; kelime için `çu-`. 4) Konuşma dışı davranış mevcut `[ ]`
> sistemiyle. 5) Rapor anahtarı varsayılan tam sözlük. 6) Standart yeni yazıma
> uygulanır; eski metin toplu değiştirilmez.

1. `…` mi, `...` mi? (öneri: tek karakter `…`)
2. `çu-` yazımında tire öncesi boşluk var mı? (öneri: yok: `çu-`)
3. `[kesik]` kelime düzeyinde kalsın mı, yalnız cümle/ifade için mi kullanılsın?
4. Konuşma dışı davranış `[gülüşme]` mi, `(gülerek)` mi? (öneri: mevcut `[ ]` sistemi)
5. Rapor anahtarı tam sözlük mü, yalnız kullanılan işaretler mi?
6. Bu standart tüm dosyalara mı, yalnız yeni dosyalara mı uygulanacak?

## 8. v2.767 sonrası açık kalanlar

Aşağıdaki maddeler v2.767 kapsamına alınmadı; karar ve uygulama için açıktır.
Ayrıntı ve durum: [`KALAN_ISLER.md`](KALAN_ISLER.md) §1c.

- Yalnız kullanılan işaretler anahtarı (tam sözlük yerine kısa anahtar).
- Metin etiketi ile gözlem işareti tekrarının azaltılması.
- Duraklama / tamamlanmamış ifade / teknik kesinti ayrımı.
- Lehçe / yabancı dil / tercüme kuralları.
- ASR kör dinleme / ikinci uzman kontrolü (yalnız uygulama/UI; rapora ASR girmez).
- EK-N — Jeffersonian teknik ek (isteğe bağlı, ana rapordan ayrı).

## 9. Dağınık cümle ve yardımcı denetimi (2026-12-19, v2.813)

- **Ayrı gözlem etiketi eklenmez.** Dağınık, tekrarlı veya kendini düzelten
  uzun cümle bir “konuşma olayı” değil, deşifre yazımıdır; `-`, `…` ve
  duyulduğu gibi tekrar yazımıyla gösterilir. Etiket yalnız ses/ortam olayı
  (gürültü, eşzamanlı konuşma, telefon vb.) içindir. Hukuki yorum etiketi de
  yoktur.
- **Yardımcı önerisi sözcük silemez/ekleyemez.** `transcript.correct` görevi
  `preserve: 'verbatim'` ile çalışır: silinen/eklenen sözcük, eklenen bağlaç,
  tamamlanan yarım kelime, silinen tekrar ve sıra değişikliği ayrı uyarıdır;
  her uyarı tek tek onaylanmadan öneri uygulanmaz.
- **Örnek:** “E- Sena … ka- karı … bizde bizde …” cümlesinde yardımcının
  “E-”yi silmesi, “ka-”yı “karı” diye tamamlaması, bir “bizde”yi ve bir “var”ı
  silmesi, “da” eklemesi uyarı verir.

## 10. Aktarılan söz (2026-12-20, v2.823)

- **Ayrı gözlem etiketi eklenmez.** Daha önce söylenmiş bir sözün olduğu gibi
  yinelenmesi bir konuşma olayı değil, deşifre yazımıdır; `NOTATION_DEFS` içinde
  `“ ”` kuralı olarak tanımlanır. `[aktarım]` gibi bir etiket yoktur.
- Tırnak **zaman** farkını gösterir, muhatap farkını değil: söz aynı görüşmede
  veya daha önce söylenmiş olabilir; kendi sözü de karşı tarafın sözü de olabilir.
- **Şu ana ait soru ve istek cümleleri tırnaklanmaz**; dolaylı anlatımda
  (“kabul etti dedi” gibi söz yinelenmiyorsa) tırnak kullanılmaz.
- Alıntı satır ortasında başlayıp bitebildiği için **segment bayrağı yoktur**;
  yazım metnin içindedir. Birden çok satıra yayılırsa her satırda yeniden açılır;
  satırlar birlikte tek söz sayılır.
- **Dengesiz tırnak uyarısı** kayıt düzeyinde hesaplanır (alıntı satırlar
  arasına yayılabilir); çıktıyı kilitlemez, otomatik düzeltme yapmaz. Düz tırnak
  (`"`) çift sayılmalıdır; açılış/kapanış eşleşmezse uyarı üretilir.
- Rapor anahtarı `NOTATION_DEFS`ten üretilir; HTML/DOCX/UDF aynı satırı basar.
