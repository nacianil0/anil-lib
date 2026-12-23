---
article_id: "article_40e6f7d4-4c6d-4ca2-bf54-77d31c5f2c09"
slug: "kucuk-ama-guclu-damitma-ve-kucuk-modeller"
source_hash: sha256:e4c29c90f9b6f821f1801002b83114eb70b0b4b19902da6ba52d5de647e967be
approved_at: 2026-12-24
explains: ["damıtma"]
relies_on: ["model", "eğitim", "test kümesi", "parametre", "sıcaklık", "dil modeli", "temel model"]
---

Büyük bir modelin cevabı, doğru cevabın tek başına söylediğinden fazlasını öğretir; küçük bir modeli bu cevapları hedef alarak eğitmeye **damıtma** denir.

El yazısı rakamları tanımayı öğreten olağan eğitimde hedef tek bir seçenektir: bu görüntü 2'dir. Görüntü 3'ü de andırsa 7'yi de andırsa hedef aynı kalır. Eğitilmiş büyük bir ağ ise bütün rakamlara olasılık dağıtır ve "bu bir 2, ama biraz 3'e benziyor" demiş olur. Küçük ağ bu dağılımı hedef alınca aynı örnekten, hangi yanlışın doğruya daha yakın olduğunu da öğrenir. Ölçülmüş bir deneyde küçük ağ, 10.000 test görüntüsünde yalnız doğru cevaplarla eğitilince 146 hata yapıyor. Hedefe büyük ağın olasılıkları da eklenince hata 74'e iniyor. Büyük ağın kendisi 67 hata yapıyor.

Öğretmen neredeyse kesin konuşuyorsa öbür seçeneklere verdiği olasılıklar sıfıra yapışır ve öğrenciye bir şey söylemez. O zaman eğitim sırasında sıcaklık, yani dağılımı yumuşatan ayar yükseltilir. Dil modellerinde buna genellikle gerek kalmaz; bir cümle zaten birçok biçimde sürebildiği için olasılıklar kendiliğinden yayılmıştır.

Öğretmen, öğrencinin en çok ne kadar öğrenebileceğini büyütmez. O sınırı öğrencinin boyu, yani parametre sayısı koyar. Rakam deneyindeki küçük ağ da büyümedi, aynı görüntülerden daha çok şey öğrendi. Öğretmenin yaptığı, öğrenciyi sınırına daha az veriyle yaklaştırmaktır. Bu yüzden kazanç veri ve hesap kısıtlıyken büyüktür; ikisi de bollaşınca doğrudan eğitim yetişir. Öğretmenin hesabı da bedavaya gelmez. Elinde öğretmen yoksa ve tek bir küçük model istiyorsan doğrudan eğitmek daha iyidir. Öğretmen zaten varsa ya da birkaç öğrenciye yarayacaksa damıtmak öne geçebilir. En güçlü öğretmen de en iyisi olmayabilir: küçük öğrenci onun ince ayrımlarının hepsini sığdıramaz, onları tutturmaya uğraştıkça doğru cevabı öğrenmekten kısar.

Öğretmenin olasılıklarına erişemiyorsan yalnız yazdığı metinle de damıtabilirsin. O zaman öğrenci, örneklerde yinelenen şeyi alır. Üslup her cevapta yinelenir ve kolay geçer. Bir olgu ise yalnız sorulduğu örnekte görünür. Yaklaşık 87.000 genel sohbetle eğitilen bir modelin olgu sorularındaki doğruluğu %17'den %10'a düştü; bilmediği konuda da emin cevap vermeye alışan model daha çok uydurur. Aynı öğretmenin bu tür sorular için ürettiği 6.000 örnek ise onu %22'ye çıkardı. Genel sohbetle eğitilen modeller insanlara yine de iyi göründü, çünkü akıcı ve emin üslup hatayı örtüyordu.

Adım adım yazılmış doğru çözümlerde yinelenen şey üslup değil, çalışma yoludur ve o da geçer. Böyle eğitilen bir model, temel modelin 128 denemede bile çözemediği bazı matematik sorularını çözebiliyor. Bu yolu kendi bulmadı, öğretmeninden aldı; öğretmenin örneklerde hiç göstermediği bir şeyi ondan öğrenemezdi.
