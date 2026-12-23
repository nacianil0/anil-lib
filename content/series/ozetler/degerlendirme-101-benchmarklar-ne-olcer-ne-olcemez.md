---
article_id: "article_6ad715f2-4c0e-435d-a210-406a82ebb0c5"
slug: "degerlendirme-101-benchmarklar-ne-olcer-ne-olcemez"
source_hash: sha256:592ebada0a4920bf0c582fd1b5785252b10d9bf93bb9ef264018d0977a1b3a65
approved_at: 2026-12-24
explains: ["benchmark", "standart hata"]
relies_on: ["model", "token"]
---

Bir modelin sınav puanı yalnız modeli anlatmaz; soruların, cevap anahtarının, sorma ve okuma biçiminin ve şansın izini de taşır. İki puan ancak bu düzen ikisinde de aynıysa ve aradaki fark şansın oynatabileceğinden büyükse modelleri karşılaştırır.

Bir tabloda A modeli 71,2, B modeli 70,8 almış olsun. İkisine de aynı **benchmark** verilmiş, yani soruları ve cevap anahtarı sabitlenmiş bir sınav. Sabit olan bu kadardır. Sorunun modele hangi sözcüklerle yazılacağını ve cevabın nasıl okunacağını ölçümü yapan seçer.

Bu seçim sırayı değiştirebilir. Şıklı bir sınavda modelin yazdığı harfi okuyabilirsin; her şıkkın metnine verdiği olasılıkları karşılaştırıp en yükseğini cevap da sayabilirsin. Aynı sorularda LLaMA-65B adlı model ilk yolla 63,7, soruyu da birkaç sözcük farklı soran ikinciyle 48,8 aldı. Falcon-40B'nin puanları 57,1 ve 52,7'ydi. İkisi aynı kadar düşseydi sıra korunurdu. Biri 15, öbürü 4 puan düştüğü için öne geçen değişti. Sorunun yazılışı tek başına da puanı oynatır. Model metni token denen parçalar hâlinde görür; senin için önemsiz bir boşluk onun gördüğü diziyi, dolayısıyla cevabın olasılığını değiştirir, üstelik her modelde farklı miktarda.

Anahtarın kendisi de yanlış olabilir. Çok kullanılan bilgi sınavı MMLU'da soruların yaklaşık %6,5'i hatalı; virolojide incelenenlerin ise %57'si hatalı çıktı. Böyle bir konuda puan büyük ölçüde anahtarın bozukluğunu ölçer. Bu kusurlar daha çok soru sormakla geçmez, çünkü puanı her seferinde aynı yana çekerler.

A ile B'nin sınavında düzenin kusursuz olduğunu varsay. Geriye soruların şansı kalır. Sınav 500 soruluksa 0,4 puan iki soru demektir. Oysa ortalama %71 bilen tek bir model, başka 500 soruda tipik olarak on soru yukarı ya da aşağı oynar, çünkü bilmedikleri bir çekilişte az, öbüründe çok çıkar. Bu tipik oynamaya **standart hata** denir; burada 2 puandır. Şansla kazanılan ve kaybedilen sorular birbirini kısmen götürdüğü için soru sayısı arttıkça küçülür, ama yavaş: yarıya inmesi dört kat soru ister. Eşit güçte iki model bile 500 soruyu çoğu kez en az iki soru farkla bitirir. Bu tablodan A'nın daha iyi olduğu çıkmaz.

Puan sırasını olduğu gibi okuyabileceğin durum da var: iki modele aynı sorular aynı sözcüklerle sorulmuş, cevaplar aynı kuralla okunmuş, anahtar denetlenmiş ve fark standart hatanın kat kat üstünde. Yaklaşık 14 bin soruluk bir sınavda standart hata yarım puanın altındadır, bu yüzden aynı düzende ölçülmüş dört puanlık fark şansla açıklanamaz. Sonuç yine yalnız sınavın ölçtüğü iş için geçer. Dört şıktan birini seçmekte önde olan model, ihtiyacın olan mektubu kötü yazabilir. Mektubun anahtarı olmadığından orada insanlara iki cevaptan hangisini yeğlediklerini sormak gerekir; o puan da doğruluğu değil, beğeniyi ölçer.
