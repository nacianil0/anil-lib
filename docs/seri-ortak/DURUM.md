# Öğretici özet ve tam metin: yazı bazında durum

Bağlam sıkışınca ya da yeni bir oturum açılınca sıra şudur: `git status`, bu dosya,
`node tools/series/ozet-durum.cjs` (kaydı gerçek dosyalarla uzlaştırır), sıradaki yazı. Yarım kalan
yazı bitmiş sayılmaz. Kurallar: [STANDART.md](STANDART.md).

- **Başlangıç commit'i:** `3fdb1384cbc0f9f22c5bd9c39173b1b9c68314f9` (`main`, 2026-11-13). Okur
  verisinin yer denemesi (eski gövdeden üretilen konum ve vurgular) bu commit'e göre yapılır.
- **Dal:** `feature/ozet-okuma`. Commit ve push yalnız bu dalda; `main`'e birleştirme kullanıcıda.
- **Envanter (2026-12-23):** AI 118, BOUN 41, Güven Sınırı 10; toplam 169. Güven Sınırı 11 ve 12 başka
  bir oturumda yazılıyor; `main`'e girerlerse onların da özeti gerekir.
- **Sıra:** örnek grup (AI 5, AI 15, AI 94, AI 72, BOUN 1, Güven Sınırı 5), sonra AI, BOUN ve Güven
  Sınırı okuma sırasıyla, en çok on yazılık gruplarla. Örnek gruptaki özetler sıraları gelince yeniden
  okunur.

## Sayım

<!-- sayim -->
| Seri | Toplam | Okunan | Tam metni düzenlenen | Özeti doğrulanan | Biten | Kalan |
|---|---|---|---|---|---|---|
| AI | 118 | 0 | 0 | 0 | 0 | 118 |
| BOUN | 41 | 0 | 0 | 0 | 0 | 41 |
| GS | 10 | 0 | 0 | 0 | 0 | 10 |
| **Hepsi** | 169 | 0 | 0 | 0 | 0 | 169 |

Sıradaki yazı: AI: AI 1 · tahmin-makinesi-yapay-zekaya-ilk-bakis · BOUN: BOUN 1 · bilimsel-mulakat-ne-bekleniyor-bu-seri-nasil-calisiyor · GS: GS 1 · owasp-top-10-2025-i-okumak
<!-- /sayim -->

## Sıradaki somut adım

Okuyucunun iki görünümü ve veri korumaları; ardından örnek grup.

## Nasıl okunur

- **Fikir:** yazının savunduğu düşünce. **Geçersiz kılan:** onu geçersiz kılan koşul.
- **Durum** altı işi ayrı gösterir: okundu · tam metin düzenlendi (ya da "yerinde": okundu, değişiklik
  gerekmedi) · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok (ya da tarihi).
- **Yazan:** tam metnin bugünkü hâlini ve özeti yazan model.
- **Not:** düzeltilen olgu, açılan kaynak, yeniden yapılan hesap, düzeltilen gönderme.

## Yazılar

## Hangi terim hangi özette açıklandı

Özet dosyalarındaki `explains` alanından üretilir; `check-series-ozet.cjs` açıklanmadan kullanılan bir
terimin daha önceki bir özette bulunduğunu denetler.

<!-- terimler -->
Henüz özet yok.
<!-- /terimler -->
