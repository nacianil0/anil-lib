---
article_id: "article_51ebdfb2-c3bf-4234-8987-37cc20a81cd8"
slug: "gunde-on-milyon-kayit-kac-sunucu-ister"
source_hash: sha256:ae7238a84e138ad8b211166ee4fe86c6bc23bb49fb479efad4cd098c690470f7
approved_at: 2026-12-24
explains: ["birim maliyet", "büyüklük mertebesi", "tepe/ortalama oranı"]
relies_on: ["iş ve bekleme"]
---

Henüz yazılmamış bir sistemin kaç makine isteyeceğini, kayıtların geliş hızını bir kaydın harcadığı kaynakla çarparak tahmin edersin; bu tahmine ne kadar güvenebileceğini de sonucun makinenin tavanına, yani kaldırabileceği en yüksek hıza uzaklığı söyler.

Günde 10 milyon kayıt işleyecek bir sistem için, her biri sekiz çekirdekli on iki makine öneriliyor. Bir kaydın ortalama 2 ms işlemci süresi isteyeceği öngörülüyor, kayıtlar güne eşit yayılıyor. On milyon, on ikiyi haklı gösterecek kadar büyük duruyor. Peki bir saniyeye kaç kayıt düşer ve onları işlemek o saniyenin ne kadarını alır?

Günde 86.400 saniye olduğundan saniyeye 116 kayıt düşer. Bir kaydın harcadığı miktara birim maliyet denir, burada 2 ms. İkisinin çarpımı her saniye 0,23 saniyelik iş eder. Bir çekirdek saniyede bir saniyelik iş yapabildiğinden tek makine yeter ve ancak %3'ü dolar. Öngörü on kat yanılsa ihtiyaç 2,3 çekirdeğe çıkar, makine sayısı değişmez. Önerilen 96 çekirdek ile 0,23 arasında iki büyüklük mertebesinden, yani on katlık iki basamaktan fazla fark var; bu yüzden 2 ms ölçülmemişken de karar verebiliyorsun.

Aynı kayıtlar gece 02.00 ile 03.00 arasına sıkışsın ve geldikçe işlenmeleri gereksin. En yoğun andaki hızın ortalamaya oranı, yani tepe/ortalama oranı 24'e çıkar. Saniyeye 2.778 kayıt düşer, kâğıtta 5,6 çekirdek eder ve tek makine %30 boş görünür. Oysa 2 ms boş makinenin sayısıydı. Çekirdeklerin hepsi birden çalışınca hızları düşer, aynı çekirdeği paylaşan iki iş birbirini yavaşlatır; kayıt pahalanır. Sekiz çekirdekli bir dizüstünde tavanı, kâğıttaki 4.000 yerine (sekiz çekirdek, her biri 500) saniyede 3.100-3.200 kayıt ölçtük; istenen hız bunun onda dokuzu. Kayıt 2 yerine 2,5 ms isterse tavan 2.500 dolayına iner ve makine yetişemez. Kayıt gerçekten 2 ms dolayında çıkarsa iki makine ya da kaynak sistemin gönderimi iki saate yayması yeter; o tavan bizim dizüstünün olduğu için, satın almadan önce kaydı kendi makinende denersin.

Kayıtlar öğlene kadar bekleyebiliyorsa on milyon kez 2 ms, yani 20.000 saniyelik iş, tek çekirdekte beş buçuk saatte biter, ama milyonlarca kayda bekleme yeri gerekir.

Kendi hesabında eldeki çekirdeği gereken çekirdeğe böl. Bu oran iyimserdir; dolu makinede kaydın pahalanmasını da başka programların aldığı payı da görmez. Bu yüzden oranı üçe bölüyoruz; bu payı biz seçtik, her işe yeteceği kesin değil. Çıkan sayı öngörünün yanılabileceği kattan büyükse karar kâğıtta verilmiştir: günün hızında 8 / 0,23 = 35 eder, üçe bölünce 11'in üstünde kalır ve on katlık bir yanılmayı karşılar. Küçükse önce kaydın gerçek maliyetini, yine dar çıkarsa tavanı ölç.

Çarpma beklemeye de uygulanır. Güne yayılan akışta her kayıt bir dış servisin yanıtını 1 saniye bekliyorsa 116 × 1 = 116 kayıt aynı anda bekler. Bekleyen program çalışmadığı için işlemci ihtiyacı neredeyse aynı kalır, ama kayıtları tek tek işleyen program on milyon kez 1 saniye bekler ve günün işini 116 günde bitirir. Program bir kayıt beklerken ötekilere geçmelidir.

Hesap, birim maliyetin kayıt sayısı arttıkça aynı kaldığını varsayar. Her yeni kaydı önceki kayıtların listesinde arayan bir programda liste uzadıkça kayıt başına iş de büyür: on kat kayıt, yüz kat karşılaştırma demektir. Orada kâğıttaki boşluğa güvenemezsin. Kayıtlar sırayla işlenecekse de makine eklemek hızı artırmaz; kayıt başına 2 ms ile tek sıra saniyede 500'de kalır.
