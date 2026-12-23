---
article_id: "article_ad607086-8637-40fd-a240-bd9d5c23aba1"
slug: "sonraki-kelimeyi-tahmin-etmek-dil-modelinin-dogusu"
source_hash: sha256:0f73f399e9635d18d5bbd476b61928630c40aa858937c7ba2a7b97fff2f08ecf
approved_at: 2026-12-24
explains: ["dil modeli", "bigram", "perplexity"]
relies_on: ["token", "sinir ağı", "vektör", "eğitim"]
---

Bir metni sürdürmek, buraya kadar yazılanlardan sonra hangi parçanın ne kadar olası olduğunu bilmeyi gerektirir; bunu yalnız görülmüş dizileri sayarak öğrenemezsin, kelimelerin birbirine benzerliğini de öğrenmen gerekir. Bu olasılıkları hesaplayan modele **dil modeli** denir. "Bugün hava çok" yazdığında tek bir cevap söylemez; "güzel"e büyük, "mikroskop"a çok küçük bir pay ayırır. Bu parçalara token denir; burada her kelimeyi bir token say. Payların toplamı 1'dir. Paylara göre bir token çekip metne ekler ve hesabı uzayan metinle yinelersen model yazı yazar. Yazılan token'ların paylarını çarparsan metnin bütününe düşen olasılığı bulursun.

Payları bulmanın en yalın yolu saymaktır. Elindeki metinlerde "çok"tan sonra üç kez "güzel", iki kez "sıcak" geldiyse paylar %60 ve %40 olur. Yalnız son kelimeye bakan bu modele **bigram** denir. "Hava çok" ile "çorba çok" ona aynı görünür, çorbaya da en çok "güzel"i yakıştırır.

Son iki kelimeye bakan model "çorba çok"un ardından gelenleri ayrı sayar, çorba kurtulur. Ama bu kez metinlerde hiç geçmemiş "deniz çok sıcak" sıfır alır ve çarpımdaki tek sıfır bütün cümleyi sıfırlar. Daha çok metin toplamak buna yetişmez: yüz bin kelimelik sözlükte, geçmişe eklenen her kelime olası dizilerin sayısını yüz bin katına çıkarır. Görülmemiş her diziye eşit, küçük bir pay vermek sıfırı kaldırır, ama "deniz çok sıcak"ı "deniz çok mikroskop"la bir tutar. Sayım, denizin havaya benzediğini bilmez.

Sinir ağı bunu öğrenir. Her kelimeye bir vektör, yani bir sayı listesi verir ve payları son birkaç kelimenin vektörlerinden hesaplar. Eğitimde metnin gerçek devamı bellidir; ona az pay verildiyse ağ da vektörler de o payı büyütecek yönde düzeltilir. Başka cümlelerde havanın da denizin de ardından "ısındı", "soğudu" geliyorsa iki vektör de bu kelimelere yüksek pay verdiren sayılara doğru gider, sonunda birbirine benzer. Ağın hesabında sıçrama yoktur, girdi az değişince çıktı da az değişir. Bu yüzden "hava çok"tan sonra "sıcak"ın payını büyüten düzeltme, "deniz çok"tan sonraki payını da büyütür.

Benzerlik ancak kelime eğitimde geçtiyse öğrenilir. "Lodos" hiç geçmediyse vektörü rastgele başladığı yerde kalır, ardından gelen paylara da rastlantı karışır.

Büyük dil modelleri de sıradaki token'ı tahmin etmek için eğitilir. "17 + 25 =" diye giden metni sürdürmek toplamayı bilmek ister; metinler böyle işlerle dolu olduğu için bu hedefin modeli onları bir ölçüde öğrenmeye ittiği düşünülüyor. Bigram ise yalnız "=" işaretini gördüğü için toplamayı öğrenemez.

İki modelden hangisinin daha iyi tahmin ettiğini **perplexity** ile ölçersin. İkisine de eğitimde görmedikleri aynı metni verir, gerçekten gelen token'lara ayırdıkları paylara bakarsın. Model her adımda gelen token'a yirmide bir pay verdiyse perplexity 20'dir: metin onu, eşit olasılıklı 20 seçenek arasında kalmış kadar şaşırtmıştır. Paylar adımdan adıma değişiyorsa hesap, çarpımı aynı bırakan tek bir ortak payla yapılır. Düşük olan iyidir; kendinden emin ama yanılan model yüksek alır. Metin ya da onu token'lara bölme biçimi değişince sayı da değişir, karşılaştırma geçersiz olur. Düşük perplexity her işin iyi yapıldığını da göstermez; test metninde çeviri az yer tutuyorsa oradaki zayıflık sayıya pek yansımaz.
