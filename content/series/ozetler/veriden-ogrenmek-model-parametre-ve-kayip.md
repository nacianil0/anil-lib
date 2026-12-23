---
article_id: "article_51824a21-d8fe-4db1-bd4a-5b79e21f721d"
slug: "veriden-ogrenmek-model-parametre-ve-kayip"
source_hash: sha256:d7ad8b41d6465aada9a15eeb60a5fd2620038cd5f5d18bc7d7ca3f7014145980
approved_at: 2026-12-23
explains: ["parametre", "kayıp", "gradyan inişi", "öğrenme oranı", "genelleme", "aşırı öğrenme", "test kümesi"]
relies_on: ["model", "eğitim"]
---

Bir modelin öğrenmesi, yaptığı yanlışı tek bir sayıya indirip içindeki ayarlanabilir sayıları o sayı küçülecek yönde azar azar oynatmaktır. Başarısı ise bu sayıdan değil, hiç görmediği örneklerdeki hatasından okunur.

Üç ev düşün: büyüklükleri 1, 2 ve 3 (yüz metrekare), fiyatları 2, 4 ve 7 (milyon lira). Modelin "fiyat = w × büyüklük" desin. w, veriye bakılarak ayarlanacak sayıdır; böyle sayılara **parametre** denir. Onu hangi yöne çevireceğini bilmek için önce o anki ayarın ne kadar kötü olduğunu ölçmelisin. Farkları toplamak işe yaramaz, çünkü fazla tahminle eksik tahmin birbirini götürür. Her evde farkın karesini alıp ortalarsan işaret silinir, büyük hata daha ağır sayılır. Çıkan sayı **kayıptır**: w = 0'da 23, w = 2'de 0,33, w = 3'te 3. Kaybı w'ye göre çizersen, dibi 2,21 dolayında olan bir çanak çıkar. Tek bir orantı üç evi birden tutturamadığı için dipte bile kayıp sıfır değildir.

Tek parametrede bütün değerleri deneyip dibi bulabilirsin. Her yeni parametre denenecek birleşimleri katladığı için milyonlarcasında bu yol kapanır. Ama durduğun yerde w'yi azıcık oynatıp kaybın hangi yöne, ne hızla azaldığını ölçebilirsin. Bu hız eğimdir; parametre çoksa her birinin kendi eğimi olur. Gradyan inişi, azalan yöne "öğrenme oranı × eğim" kadar adım atar ve bunu yineler. Öğrenme oranı senin seçtiğin bir çarpandır. w = 0'da kaybın azalma hızı 20,67'dir; öğrenme oranı 0,05 ise ilk adım w'yi 0,05 × 20,67 = 1,03'e, sonrakiler 1,58'e ve 1,88'e götürür. Adımlar kendiliğinden kısalır, çünkü dibe yaklaştıkça eğim azalır.

Öğrenme oranını 0,25 yaparsan kayıp 23'ten 40,8'e, oradan 72,4'e çıkar. Yön yine doğrudur, ama adım dibin üstünden aşıp karşı yamaçta daha yüksek bir yere düşer; orada eğim daha büyük olduğundan sonraki adım daha da uzar. Çanak ne kadar dikse, dipten uzaklaştıkça eğim o kadar hızlı büyür; dik bir çanak bu yüzden daha küçük bir öğrenme oranı ister.

Kayıp düzenli azalsa bile azalan, eldeki evlerin kaybıdır. Senin istediğin ise genelleme, yani modelin görmediği evlerde de doğru çalışması. Ölçümlerde her zaman rastlantı payı, yani gürültü bulunur; yeterince esnek bir model bu payı da kopyalayabilir. Gürültülü on noktanın hepsinden tam geçen bir eğri çizdiğimizde eldeki hatası sıfır oldu, yüz yeni noktadaki hatası 0,35 çıktı. Noktaları tam tutturamayan daha sade bir eğri yeni noktalarda 0,28'de kaldı. Eldeki hata düşerken yeni örneklerdeki hatanın yükselmesine **aşırı öğrenme** denir. Fazla katı bir model ise iki yerde de kötüdür. Gürültünün kendisini hiçbir model önceden bilemez, bu yüzden en iyi modelin de yeni örneklerde bir hatası kalır.

Eğitim kaybı bu farkı gösteremez; onu ancak eğitime hiç katılmamış örnekler, yani test kümesi gösterir. Modeli o örneklere bakarak seçersen hatası olduğundan küçük görünür, çünkü o örneklere şansla uyanı seçmiş olabilirsin; seçim için ayrı bir küme tutulur. Test kümesindeki ölçüm de yalnız yeni örnekler aynı kaynaktan geldikçe geçerlidir. İstanbul evleriyle eğitilip İstanbul evleriyle sınanan modelin hatası düşük çıkabilir, ama bu sonuç Ankara'daki fiyatlar için bir şey söylemez.
