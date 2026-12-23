---
article_id: "article_96a66445-c969-40f3-b704-df7bf7012ef6"
slug: "embeddinglerin-donusu-anlamsal-arama"
source_hash: sha256:491bd6f82429e4e41db1f7c0de95f0e6a230bb8e00d9b2ddf42d1fa56e58656f
approved_at: 2026-12-24
explains: ["anlamsal arama", "sözcük eşleşmesi", "yeniden sıralama"]
relies_on: ["model", "eğitim", "vektör", "embedding", "bağlam penceresi"]
---

Milyonlarca belge içinde bir sorunun cevabını soru geldiği anda bulabilmek için belgeleri soru gelmeden okuyup saklamak gerekir; bunun bedeli, her belgenin kendisine ne sorulacağı bilinmeden özetlenmesidir.

Çoğu kez en isabetli yol, soruyla belgeyi birlikte modele okutmaktır; model belgeye o sorunun gözüyle bakar. Ama her soruda bütün belgeler baştan okunur: 2019'un güçlü bir ekran kartıyla 21 milyon paragrafta tek soru yaklaşık 27 saat sürer.

**Anlamsal arama** bu işi ikiye böler. Her belge önceden, tek başına bir vektöre, yani anlam haritasında bir noktaya çevrilir ve saklanır. Soru gelince yalnız o çevrilir ve en yakın noktalar getirilir. Yakınlık anlam taşısın diye soruları ve belgeleri çeviren modeller birlikte eğitilir: doğru soru–belge çiftleri birbirine yaklaştırılır, yanlışlar uzaklaştırılır. Böylece "kötü adam kim?" sorusu, içinde "kötü adam" geçmeyen ama "zalim Sauron" diyen belgeyi bulabilir.

Bedeli küçük bir sınavda görelim. Kırk altı belgenin her biri bir kişinin sevdiği kırk beş şeyi sayıyor; soru "Kuokkaları (küçük bir keseli hayvan) kim sever?" ve doğru cevap iki kişi. Soru önceden bilinmediği için kişinin tek noktası kırk beş soruya birden yakın durmak zorundadır; aranan ayrıntı ötekilerin arasında silikleşebilir. Belgeyi tek noktaya çeviren modellerin en iyisi doğru belgelerin %54,3'ünü ilk iki sıraya getirebildi. Sorudaki kelimeleri belgelerde arayan eski yöntem, sözcük eşleşmesi, %97,8'ini getirdi. Belgelerdeki adlar eş anlamlılarıyla değiştirilince sözcük eşleşmesi yeni adı tanımadığı için %10,6'ya, zaten zorlanan model de %12,8'e düştü.

Oysa silikleşme burada kaçınılmaz değildi. Sevilen her şeye 1.024 sayılık rastgele bir vektör veren, belgeyi bunların toplamı, soruyu aranan şeyin vektörü yapan eğitimsiz bir düzen, sınavın ilk hâlinde %99,4 aldı; demek ki o kadar bilgi tek noktaya sığıyor. Eğitilmiş modellerin bu yeri neden iyi kullanamadığı Aralık 2026 itibarıyla tartışmalı.

İki yöntem farklı sorularda yanıldığı için sistemler çoğu zaman ikisinin puanını birleştirir. Bu bazen kazandırır, bazen iyi olanı aşağı çeker. Ardından yeniden sıralama gelir: ucuz arama yüz kadar aday getirir, pahalı model yalnız bunları soruyla birlikte okuyup dizer. 27 saatlik iş yarım saniyeye iner. Ama ilk aşamanın kaçırdığı belge geri gelmez ve sistem bunu haber vermez. Kaçanları görmek ve hangi puana ne kadar yer vereceğini seçmek için, cevabının yerini bildiğin sorularla kendi belgelerinde ölçersin.

Belgeler azsa ve modelin bir kerede okuyabildiği pencereye rahatça sığıyorsa bu düzene gerek kalmayabilir: kırk altı belgeyi birden okuyan bir model bütün soruları doğru cevapladı. Aradığın şey bir ürün kodu ya da nadir bir adsa, sözcük eşleşmesi daha güvenilir bir başlangıçtır.
