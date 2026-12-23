---
article_id: "article_7846ed23-12b4-4966-8f47-d78e0670e3fd"
slug: "uzun-baglam-pencereyi-buyutmenin-bedeli"
source_hash: sha256:be08fd07f04e1d996fd636299436b191b9cf563b3188c4cf27dde76a756223ed
approved_at: 2026-12-24
explains: ["esnetme", "pozisyon enterpolasyonu", "yarn"]
relies_on: ["dil modeli", "bağlam penceresi", "token", "dikkat", "perplexity", "eğitim"]
---

Bir dil modelinin penceresini sonradan büyütmek, yani esnetmek, uzak token'ları modelin bildiği mesafelere sıkıştırmakla olur; aynı işlem komşu token'ları da birbirine yaklaştırdığı için model kısa metinleri okurken bir şey kaybedebilir.

Dikkat, iki token'a verdiği skorda aralarındaki mesafeyi de hesaba katar. Bu mesafe, farklı hızda dönen kolların açılarıyla kodlanır; saatteki gibi hızlı kollar yakını, yavaş kollar uzağı ayırt eder. 4.096 token'la eğitilmiş bir modelde en hızlı kol, komşu iki token arasında 57 derece döner ve eğitimde bütün açılardan defalarca geçer. En yavaş kol ise metnin bir ucundan öbürüne ancak 27 dereceye gelir. Aynı modele 32.768 token verirsen yavaş kol 217 dereceye varır. Model o açılarda ne yapacağını hiç öğrenmemiştir ve skorlar bozulur. Uzaktaki ilgisiz bir token çok yüksek skor alabilir ve dikkat payları hep aynı bütünden dağıtıldığından yakındaki doğru token'ın payı da erir. Bu yüzden model yalnız uzağı kaçırmaz, metni toptan okuyamaz olur.

**Pozisyon enterpolasyonu** bütün konum numaralarını sekize böler. Yavaş kol 27 dereceye geri döner, ama hızlı kolun komşular arasındaki farkı da 7 dereceye iner. Model bu yeni ölçeğe kısa bir ek eğitimle alışır. Oran her girdiye uygulandığı için üç cümlelik bir soruda da komşular sıkışık görünür. Hangi kelimenin önce geldiğini okumak zorlaşır. Kayıp göreve göre değişir ve oranla büyür: kısa bir paragrafı okuyup evet ya da hayır denen, söz sırasının önemli olabildiği bir sınavda, bir modelin penceresi 4 kat büyüyünce 2,9, 16 kat büyüyünce 11,4 puan gidiyor.

Hızlı kol eğitimde bütün açılardan geçmişti; onu sıkıştırmak gerekmiyordu. **YaRN** adlı yöntem yavaş kolları sıkıştırır, hızlılara dokunmaz ve kaybın önemli bir bölümünü önler. Sıkıştırma yalnız uzun girdide açılırsa kısa sorular bu sıkışmayı görmez. Model yeni uzunlukta çok daha uzun eğitilirse kayıp kapanabilir; o zaman bedeli eğitim faturasında ödersin. Bu yolların hiçbiri hesabı ucuzlatmaz: pencere sekiz kat büyüyünce karşılaştırılacak token ikilisi altmış dört katına çıkar.

Esnetilmiş model uzun metni okuyabildiği hâlde ondan yararlanamayabilir. 128.000 token'a esnetilmiş bir modelde metin 8.000'den 128.000'e uzadıkça perplexity, yani sıradaki token'ı tahmin ederkenki şaşkınlık, 3,56'dan 2,37'ye iniyor. Metindeki bilgiyi bulup kullanma puanı ise aynı uzamada 100 üzerinden 67,5'ten 13,9'a düşüyor. Tahmine çoğu zaman yakındaki cümleler yeter; görev, çok gerideki belirli bir bilgiyi ister. Esnetilmiş bir modele güvenmeden önce onu kendi işinde, hem kısa hem uzun girdilerle dene. Girdilerin asıl pencereye sığıyorsa esnetmek sana bir şey kazandırmaz.
