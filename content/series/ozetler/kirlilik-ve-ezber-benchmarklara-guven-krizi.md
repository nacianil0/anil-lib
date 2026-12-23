---
article_id: "article_20a41c7c-eab6-469f-aace-89ab44fc0d6e"
slug: "kirlilik-ve-ezber-benchmarklara-guven-krizi"
source_hash: sha256:23884eb734c0f2e8cb93ab96cb9ea17b9c721ad37068fd923dc4a0a9679de7c4
approved_at: 2026-12-24
explains: ["kirlilik", "ezber", "test görevine eğitim"]
relies_on: ["model", "eğitim"]
---

Bir modelin sınav puanı, sorulmamış benzer sorularda ne yapacağını haber verdiği için değerlidir; model soruları önceden görüp ezberlediyse puan bunu haber veremez. Sınav sorularının eğitim verisine karışmasına **kirlilik** denir.

1.000 soruluk bir sınav düşün. Model bu türden soruların %60'ını kendi başına çözüyor, ama sınavın 300 sorusunu eğitimde cevabıyla görüp ezberlemiş. O 300'ü doğru yapar, kalan 700'ün %60'ını, yani 420'sini de çözer ve %72 alır. Aradaki 12 puan, 300 sorunun içinde ezber olmasa yanlış yapacağı 120 sorudan gelir. Hiç görmediği sorularda başarısı yine %60'tır.

Ezber, modelin eğitimde gördüğü bir örneği olduğu gibi saklamasıdır ve tek başına kusur sayılmaz. Nadir bir hastalığın kitaptaki tek vakasını hatırlayan öğrenci, aynı hastalıkla gelen yeni hastayı tanır. Sınav sorusu ise ölçmek için sorulur: ona verilen cevaba bakıp sorulmamış binlerce soru hakkında sonuç çıkarırsın. Ezberlediği soruya model, benzerlerini çözebilse de çözemese de doğru cevap verir. O cevaba bakarak hangisi olduğunu anlayamazsın.

İlk akla gelen önlem, soruları eğitim metninde aramaktır. Sözcük sözcük arama birebir kopyayı bulur, başka sözcüklerle yazılmış ya da çevrilmiş soruyu kaçırır. Uç bir deneyde bir bilgi sınavının soruları böyle bir aramaya takılmayacak biçimde yeniden yazılıp modele 16 kez okutuldu; puanı %54,8'den %85,9'a çıktı. Aramanın bulduğu soru da puanı yükseltmemiş olabilir, çünkü model onu ezberlememiş ya da zaten çözebiliyor olabilir.

Bu yüzden puanın kendisini sınarsın: aynı zorlukta, hiçbir yerde yayımlanmamış sorular yazar, aynı modele sorarsın. Örnekteki model orada %60 dolayına iner. Buna şişme demek için iki koşul gerekir. Yeni sorular daha zor olmamalıdır; bunu iki sınavı insanlara çözdürerek denetlersin. Düşüş, iki sınavda başka sorular sorulduğu için şansla çıkabilecek farktan da büyük olmalıdır. Hata payı denen bu fark hesaplanabilir: 1.000'er soruda 4 puan dolayındadır ve 12 puan onu rahatça aşar. Sınav kısaldıkça pay büyür. Kendi işine model seçerken soruları kendin yazar ve yayımlamazsın, çünkü yayımlanan soru sonraki modellerin verisine girebilir.

Düşüş, puanın neden şiştiğini söylemez. Geliştirici modelin birçok sürümünden bu sınavda en yüksek puanı alanı seçtiyse, hiçbir soru sızmadan da puan biraz şişer. Öne geçen biraz da şanslı olandır ve o şans yeni sorularda sürmez. Puanın düşmemesi de modelin sınavı görmediğini kanıtlamaz. Bu türden soruların %95'ini zaten çözen bir model aynı 300 soruyu ezberlese yalnız 15 soru kazanır. 1,5 puanlık bu şişme hata payında kaybolur.

Bir model, sınavın sorularını hiç görmeden aynı türden pek çok soruyla da eğitilmiş olabilir. Buna **test görevine eğitim** denir. Model o işi gerçekten öğrenmiştir, yeni sorularda da düşmez. Aynı türe az çalışmış bir modelin yanında daha yetenekli görünür, oysa fark çalışma miktarından gelebilir. Bunu ayırmak için ikisi de aynı örneklerle, puanları artık yükselmeyene kadar eğitilip yeniden ölçülür; böylece aralarında çalışma farkı kalmaz. Fark sürerse başka bir neden vardır. Kapanırsa nedeni çalışma miktarı olabilir, ama ikisi de neredeyse bütün soruları çözüyorsa gerçek fark da görünmez.
