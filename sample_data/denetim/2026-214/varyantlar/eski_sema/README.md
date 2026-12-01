# Eski şema varyantı

Amaç: eski seviye şeması, hash’siz günlük ve eski gömülü okuyucu karşısında
raporun **uydurmadığını** göstermek.

Beklenen:
- Eski şemalı seviye ölçümü seviye tablosuna girmez (yeniden ölçüm gerekir).
- Günlük “Eski kayıt (hash yok)” olarak görünür; “doğrulandı” denmez.
- Gömülü bilgi satırı korunur; okuyucu sürümü nedeniyle yeniden okunabilir.
- Üç çıktı aynı metni verir.
