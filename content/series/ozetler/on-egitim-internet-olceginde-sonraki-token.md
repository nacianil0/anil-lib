---
article_id: "article_6938db00-d07b-4b21-82ea-31f95a10d443"
slug: "on-egitim-internet-olceginde-sonraki-token"
source_hash: sha256:4f5d133b746a58767deb2ec343c1c83fa891031082ab48b6d5fc32a05b41e70a
approved_at: 2026-12-24
explains: ["ön eğitim", "temel model", "flop"]
relies_on: ["dil modeli", "token", "parametre", "kayıp", "nedensel maske", "aşırı öğrenme"]
---

Bir dil modelini eğitmek için kimsenin cevap yazması gerekmez, çünkü her metin kendi cevap anahtarını taşır: bir kelimeden önce gelenler soru, o kelimenin kendisi cevaptır. Rastgele ayarlarla başlayan modelin bu yolla, dev bir metin yığınında eğitilmesine **ön eğitim** denir.

"Bugün hava çok güzel olduğu için parka gittik" cümlesini al. Kelimeleri token, yani modelin okuduğu parçalar sayarsan cümle sekiz soru ve sekiz hazır cevap verir; ilk soruda model yalnız metnin başladığını bilir. "Bugün hava çok" sorusunda model olası her devama bir pay ayırır. "Güzel"e az pay verdiyse kaybı, yani hatasının ölçüsü büyük çıkar ve parametreleri, yani ayarlanabilir sayıları, o payı artıracak yönde oynatılır. Bir evin fiyatını tahmin etmeyi öğrenen küçük modelin döngüsü de buydu; değişen, cevabı yazan insanın ortadan kalkmasıdır.

Model cümleyi bir kez okur ve sekiz tahmini birden yapar; her konum yalnız kendinden öncekileri görebildiği için hiçbiri kendi cevabına bakamaz. Parametreler de her tahminden sonra oynamaz. Milyonlarca tahminin hatası ortalanır, tek bir güncelleme çıkar; böylece tek cümlenin rastlantısı silikleşir, çoğunun paylaştığı düzen kalır. Meta'nın en büyük Llama 3 modeli 15,6 trilyon tahmin yaptı ama yaklaşık 1,15 milyon kez güncellendi.

Etiket bedava olunca kıt olan iki şey kalır. Biri işe yarar metindir. Webden çıkarılan yazının çoğu menü, hata iletisi ve tekrardır; altmış bin kez yinelenen bir cümle de modeli ezbere iter. Neyin atılacağını söyleyen nesnel bir ölçü olmadığından kurallar deneyle sınanır. Bir denemede süzülmüş küme, sekiz kat büyük ama daha az süzülmüş kümeyi geçti. Başka birinde ise tekrarları en sıkı biçimde silmek daha gevşek silmekten kötü sonuç verdi, çünkü kalan metinde kötü sayfaların payı büyümüştü. İyi metin azsa birkaç kez okutulabilir, ama her turda kazanç azalır ve ezber payı büyür.

Kıt olan öteki şey hesaptır. Birimi **FLOP**, ondalıklı iki sayının bir kez toplanması ya da çarpılmasıdır. Tahmin yaparken her parametre her token için kabaca iki işlem yapar: bir çarpma, bir toplama. Ardından hatayı geriye taşıyıp her parametrenin ondaki payını bulmak bunun iki katını, dört işlem daha ister. Toplam, yaklaşık 6 × parametre sayısı × token sayısı olur. 175 milyar parametreli GPT-3, 300 milyar token okudu; çarpım yaklaşık 3 × 10²³ işlem eder. Token'ı ya da parametreyi iki katına çıkarmak faturayı da iki katına çıkarır. Kural yalnız işlem sayar, süreyi vermez: Llama 3'te hesabı yapan işlemciler tepe hızlarının ancak yüzde 38–43'üyle çalışabildi.

Koşunun sonunda kalan şeye **temel model** denir. Verilen metinden sonra ne gelebileceğini iyi bilir, çünkü hatasını azaltmanın yolu dilin düzenini ve metinlerde geçen olguları parametrelerine işlemekti. Hangi devamın doğru ya da istenen olduğunu ise bu hedeften öğrenemez. Webde sık yinelenen yanlış bir bilgiyi sürdürmek de hatasını düşürür. Bir isteği yerine getirmenin mi yoksa geri çevirmenin mi gerektiği sıradaki kelimede yazmaz; onu öğretmek ayrı bir eğitim aşaması ister.
