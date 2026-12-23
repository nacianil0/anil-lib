---
article_id: "article_0d9a4d5a-7ca8-4d11-b60a-74f25dce3f86"
slug: "tahmin-makinesi-yapay-zekaya-ilk-bakis"
source_hash: sha256:57f22d1295a05e873a0b78805ca6caf4da6def6907d178a81ad7f36ec7ab20fd
approved_at: 2026-12-23
explains: ["model", "eğitim", "etiket", "tahmin"]
relies_on: []
---

Bir işin ne olduğunu bilip kuralını yazamıyorsan, bilgisayara kural yerine doğru cevabı bilinen örnekler verebilirsin. Spam ayırmak böyle bir iştir. Spam'i görünce tanırsın, ama "içinde bedava geçen ileti spamdir" diye yazdığın anda iş arkadaşının "yarınki eğitim bedava mı?" sorusu çöpe gider. Her istisna yeni bir kural ister ve liste bitmez.

Örneklerden öğrenecek şeyi, üstünde ayar düğmeleri olan bir kutu gibi düşün. Kutu üç ipucuna baksın: "bedava" geçiyor mu, "hemen tıkla" geçiyor mu, gönderen tanıdık mı? Cevap evetse ipucu 1, hayırsa 0 olur. Her ipucu kendi düğmesindeki sayıyla çarpılır, sonuçlar toplanır; toplam 0'dan büyükse kutu "spam" der. "Bedava" düğmesi 1, ötekiler 0 iken iş arkadaşının iletisi 1 puan alır ve spam olur. Tanıdık gönderen düğmesini −2'ye çevirirsen puanı −1'e iner, ileti kurtulur. "Hemen tıkla" düğmesini 2'ye çevirince yabancıdan gelen "hesabın askıya alındı, hemen tıkla" da yakalanır. Kural listesinde iş arkadaşın için ayrı bir madde gerekirdi. Burada ipuçları birlikte tartıldığından bu istisna bir düğmenin konumuna sığar.

Bu düğmeli kutuya **model**, her örneğin yanında duran doğru cevaba etiket, etiketleri tutturan düğme konumlarını aramaya eğitim denir. Üç düğmeyi elle çevirebilirsin; büyük modellerdeki milyonlarca düğme için bu aramayı bilgisayar yapar. Hangi ipuçlarına bakılacağını ve nasıl toplanacağını sen seçersin, sayılar örneklere göre ayarlanır. Bulunan kural da bu sayılardan ibarettir, burada 1, 2 ve −2.

Modelin bir girdiye verdiği çıktıya tahmin denir. Gelecekle ilgili olması gerekmez, eski bir fotoğrafa "kedi" demek de tahmindir. Aynı kalıp başka işlere de uyar. Evin metrekaresinden fiyatını çıkaran modelin çıktısı bir sayıdır. Yarım bir cümlenin sıradaki parçasını tahmin ettirir, her tahmini cümleye ekleyip yeniden sorarsan sistem yazı yazar; büyük dil modelleri böyle çalışır.

Eldeki örnekleri bilmek başarı sayılmaz, çünkü onları olduğu gibi ezberleyen bir kutu da hepsini bilir. Başarı, modelin hiç görmediği iletilerde ölçülür. Model orada, yeni girdi örneklere benzediği ölçüde işe yarar, çünkü düğmeleri yalnız o örneklere göre ayarlanmıştır. Bütün örnekleri temmuz günlerinden olan bir model ocak yağmurunu kötü tahmin eder. Üstelik uyarmaz, her girdiye olduğu gibi ona da bir çıktı verir. Eğitim bitince düğmeler kıpırdamadığından kendiliğinden düzelmez; ocak günlerini de örneklere katıp onu yeniden ayarlaman gerekir.

Yeni örnek de her zaman yetmez. Yabancı biri "b3dava telefon kazandın" yazınca üç ipucu da 0 olur ve düğmeleri nasıl çevirirsen çevir puan 0 kalır. Bu iletiyi örneklere eklesen bile kutu onu geçirir, çünkü baktığı yerlerde görecek bir şey yoktur. Yakalaması için yeni bir ipucu eklemen gerekir.

Tarifi belli, hesabı da kolay bir işte bunların hiçbiri gerekmez. Faturaya KDV eklemek için kuralı bir kez yazarsın ve her seferinde doğru sonucu alırsın.
