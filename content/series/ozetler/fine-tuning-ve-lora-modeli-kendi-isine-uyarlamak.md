---
article_id: "article_7c3c04c1-dc47-48e7-b31d-b37a94e6916b"
slug: "fine-tuning-ve-lora-modeli-kendi-isine-uyarlamak"
source_hash: sha256:9ff6062a220a67539c10746a00bae19736538ec0873ba45e50a9dfa9af431cc2
approved_at: 2026-12-24
explains: ["lora", "rank", "unutma"]
relies_on: ["model", "eğitim", "parametre", "token", "dil modeli", "ince ayar"]
---

Bir dil modelini kendi işine uyarlamak için bütün ağırlıklarını, yani eğitimle ayarlanmış milyarlarca sayısını yeniden yazman gerekmez: onları dondurur, yanlarına küçük bir ek koyar, yalnız o eki eğitirsin.

Bir hukuk bürosu, 7 milyar parametreli hazır bir modelin dilekçeleri kendi düzeninde yazmasını istesin. Bilinen yol ince ayardır, yani modeli büronun örnekleriyle bir kez daha eğitmek. Bütün ağırlıklar oynayacaksa eğitim her biri için bir düzeltme hesaplar, adım boyunu seçmek için de geçmişten birkaç sayı saklar. Bellek ihtiyacı böylece modelin kendi boyunun birkaç katına çıkar. İş bitince elinde modelin tam bir kopyası daha olur ve her yeni iş bir kopya daha ister.

**LoRA** her ağırlık matrisini olduğu gibi bırakır, değişimi iki ince matrisin çarpımı olarak öğrenir. 4.096'ya 4.096'lık bir matriste 16,8 milyon sayı vardır. Yanına konan ince matrislerin kısa kenarı 8 ise yalnız 2 × 4.096 × 8 = 65.536 sayı eğitilir, iş bitince saklanan da o kadardır. Donmuş ağırlıklar bellekte durmayı sürdürür; küçülen, eğitimin ek bellek yükü ile saklanan dosyadır.

O kısa kenarın adı **rank**tır ve değişimin kaç yönde olabileceğini söyler. En küçük hâlini düşün: rank 1, girdi de üç sayı olsun. İnce matrislerin biri girdiyi tek bir sayıya indirir; diyelim son iki sayısını toplar. Öteki, çıktıya hep aynı deseni, örneğin (1, 2, 0)'ı, o sayı kadar ekler. (0, 1, 0) girdisi de (0, 0, 1) girdisi de 1 verir, ikisi aynı düzeltmeyi alır. Eğitim toplama biçimini değiştirip birine çok, ötekine az ekletebilir, ama eklenen hep aynı desenin katıdır; ikisine ayrı desenler eklemek ikinci bir yön ister. Hangi yönlerin kullanılacağını eğitim bulur, kaç tane olacağını sen seçersin.

Az yönün çoğu zaman yetmesi, büyük olasılıkla modelin işin çoğunu zaten bilmesindendir. Büro modele yazmayı öğretmiyor, bildiğini belli bir düzende kullanmasını istiyor. Bu, ölçümlerde görülen bir eğilim; öğretilecek şey modelin bildiklerinden uzaklaştıkça zayıflıyor. Düz bir soruyu veritabanı sorgusuna çevirmeyi öğretirken matris başına tek yön yetti. Kod yazmayı öğretirken 16 yön, tam ince ayarın başarısının yüzde 72'sinde kaldı; ona ancak 256 yönle yetişildi.

Rankı baştan büyük tutmanın da bedeli var. Yön sayısı arttıkça ek yeni işi genellikle daha iyi öğrenir, ama modelin öteki işlerdeki başarısını daha çok geriletebilir; buna unutma denir. Bu yüzden ikisini birlikte sınarsın: yeni iş tutmuyorsa rankı büyütür, eski işler bozuluyorsa küçültürsün.

Öğretilecek şey çok büyükse ek dar gelir. Milyarlarca token'lık ham metinden yeni bir alan öğretirken 256 yön bile tam ince ayarın gerisinde kaldı. Büro dava dosyalarının içeriğini öğretmek isterse sorun yalnız rank da değildir. Rank sınırının olmadığı bir deneyde bile, belgelerin ham metniyle eğitilen modeller o belgelerle ilgili soruları eskisinden pek iyi cevaplayamadı. Aynı olguları on ayrı cümleyle yazmak biraz yardım etti, metni soru sorulurken modelin önüne koymak çok daha iyi sonuç verdi. Ağırlıklarına erişemediğin bir modele ise bu eki hiç takamazsın.
