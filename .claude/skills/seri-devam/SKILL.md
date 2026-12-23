---
name: seri-devam
description: Ertelenmiş bir yazı serisinin elden geçirilmesini kaldığı yerden sürdürür. Kullanıcı "BOUN serisine devam et" ya da "Güven Sınırı serisine devam et" dediğinde kullan; başka zaman kullanma.
---

# Seriye kaldığı yerden devam et

1. Serinin devam kaydını baştan sona oku: BOUN için `docs/seri-boun/DEVAM.md`, Güven Sınırı için
   `docs/seri-guvenlik/DEVAM.md` (o da ortak yol için BOUN kaydına gönderir). Kayıt yoksa checkout eskidir:
   `git fetch origin`, sonra `git show origin/main:docs/seri-boun/DEVAM.md`.
2. Kayıttaki durum tablosunu gerçek dosyalarla uzlaştır:
   `python -X utf8 tools/series/ozet-akisi/devam.py boun` (ya da `guvenlik`).
3. Kaydın **İlk adım** bölümünden başla. Haritalar, terim defteri ve yazar notları hazır; seriyi yeniden
   okutma.
4. Yazım, bağımsız okur sınaması ve denetim Workflow aracıyla yürür; bu, işin tarifinin parçasıdır.
5. Biten her gruptan sonra kaydı güncelle (`al.py` tabloyu kendisi yeniler; karar, tutmayan yol ve yeni kusur
   elle yazılır).

Kullanıcı istemeden çalıştırma ve zamanlama.
