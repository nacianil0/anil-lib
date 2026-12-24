---
article_id: "article_4f9db8cb-eb3f-4cf1-b2b3-3fedeb0de6f2"
slug: "tek-tek-mi-yuzer-yuzer-mi"
source_hash: sha256:672ccd6aa252720adb10ae988265f79d8f533729abbb0a1372637693efac4dcf
approved_at: 2026-12-24
explains: ["sabit ve değişken bedel", "grup kesinleştirme", "uyarlamalı yığın"]
relies_on: ["gidiş dönüş"]
---

Yazma başına ödenen bedel kaç kayıt taşıdığına bakmıyorsa kayıtları birlikte yazmak programı hızlandırır; tek bir kaydın daha erken yazılıp yazılmayacağı ise yığını doldurmak için onu ne kadar beklettiğine bağlıdır.

Bir program iki deponun hareketlerini diske yazıyor. Her deponun kendi kuyruğu, kendi diski ve tek yazıcısı var. Yazma başına 5 ms sabit, kayıt başına 0,1 ms değişken bedel ödeniyor. Büyük depodan saniyede 300, küçüğünden 20 kayıt geliyor, kayıtlar bugün birer birer yazılıyor. Biri, yüz kayıt birikmeden yazmamayı öneriyor. Böylece bir kayıt iki depoda da daha çabuk mu yazılır?

Programın tavanı 34 katına, saniyede 196'dan 6.667 kayda çıkar. Yüz kat olmaz, çünkü 5 ms yüze bölünürken 0,1 ms her kayıtta yeniden ödenir. Büyük depoda gelen, yazılandan çoktu; her saniye 104 kayıt geride kalıyor, bir saatin sonunda gelen 32 dakika bekliyordu. Yığınla kuyruk birikmez, geriye ortalama 180 ms kalır; çoğu, yüzün dolmasını beklemektir. Küçük depoda ise silinecek kuyruk yoktu. 5,4 ms'de yazılan kayıt artık ortalama 2,5 saniye sürer. Yüzü beklemek ancak sıra, yüzün dolmasından uzun bekletiyorsa kazandırır; burada bunun için tek tek yazan programın %99 dolu olması gerekiyor.

Yığın, kimse beklemeden de oluşur. Yazıcı boşaldığı anda kuyrukta ne varsa hemen alsın. Büyük depoda bir yazma sürerken çoğu kez bir iki kayıt gelir, sonraki yazma onları birlikte götürür ve kayıt ortalama 7,5 ms'de yazılır. Küçük depoda yazmalar tek kayıtlık, süre 5,4 ms kalır. Yük saniyede 5.000'e çıkarsa yığın kendiliğinden 50'ye büyür; gelen kayıt süren yazmanın ortalama yarısını bekler, kendi 10 ms'lik yazmasıyla 15 ms'de biter. Bu yola uyarlamalı yığın denir.

Veritabanında sabit bedelin biri gidiş dönüş, öteki commit'te günlüğün diske yazılmasıdır; kayıtları tek komutta göndermek yalnız birincisini böler. Aynı makinedeki bir SQL Server'da ikisinden birini silmek hızı en çok 2,2 katına, ikisini birden silmek iki koşuda 11 ve 13 katına çıkardı; veritabanı uzaktaysa gidiş dönüşün payı büyür. Aynı anda commit eden bağlantıların günlük kayıtlarını veritabanı da tek yazmada diske indirebilir; buna grup kesinleştirme denir.

Yığına bir üst sınır koy; sınır kadar kayıt yazılırken gelenler onun belirgin altında kalsın. Saniyede 5.000 kayıtta 50 yetmez: 10 ms'lik yazma sürerken 50 kayıt daha gelir, pay kalmaz. Çok büyüğü de zarar verebilir. Kayıtların %1'i bozuksa ve tek bozuk kayıt yığını düşürüp hepsini tek tek yeniden yazdırıyorsa yüzlük yığınların %63'ü düşer, tavan saniyede 296'ya iner. Onluk yığında tavan 920 dolayındadır.

Kuralın dayanağı, sabit bedelin büyük olmasıdır. Commit 0,1 ms, kayıt başına hesap 5 ms ise bölüşülecek pek bir şey yoktur. Birlikte yazılan ilk kayıt ikincinin hesabını da bekler ve yazıcı tıkanmaya yakın değilse süre uzar; orada kayıt başına işi hızlandırırsın. E-posta gibi geri alınamayan bir işte yarıda düşen yığın yeniden denenince ilk gidenler ikinci kez gider, bu yüzden sonucu kayıt başına tut. Kaydı kimse beklemiyorsa ve her yazmaya para ödüyorsan beklemek doğru seçimdir; yanına bir süre sınırı da koy.
