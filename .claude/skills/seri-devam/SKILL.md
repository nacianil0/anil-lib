---
name: seri-devam
description: BOUN ya da Güven Sınırı serisinde kaldığı yeri bulur; seri bittiyse söyler, yarım iş varsa sürdürür. Kullanıcı "BOUN serisine devam et" ya da "Güven Sınırı serisine devam et" dediğinde kullan; başka zaman kullanma.
---

# Seriye kaldığı yerden devam et

1. Serinin devam kaydını baştan sona oku: BOUN için `docs/seri-boun/DEVAM.md`, Güven Sınırı için
   `docs/seri-guvenlik/DEVAM.md` (o da ortak yol için BOUN kaydına gönderir). Kayıt yoksa checkout eskidir:
   `git fetch origin`, sonra `git show origin/main:docs/seri-boun/DEVAM.md`.
2. Kayıttaki durum tablosunu gerçek dosyalarla uzlaştır:
   `python -X utf8 tools/series/ozet-akisi/devam.py boun` (ya da `guvenlik`).
3. Kayıt serinin bittiğini söylüyorsa (iki seri de 24 Aralık 2026'da bitti) dur: bunu kullanıcıya tek cümleyle söyle
   ve ne istediğini sor. Yeni yazı serinin `TRIGGER.md`'siyle, bir yazının düzeltilmesi kayıttaki adımlarla yürür.
   Haritalar, terim defteri ve yazar notları hazır; seriyi yeniden okutma.
4. Yazım, bağımsız okur sınaması ve denetim Workflow aracıyla yürür; bu, işin tarifinin parçasıdır.
5. Biten her gruptan sonra kaydı güncelle (`al.py` tabloyu kendisi yeniler; karar, tutmayan yol ve yeni kusur
   elle yazılır).

Kullanıcı istemeden çalıştırma ve zamanlama.
