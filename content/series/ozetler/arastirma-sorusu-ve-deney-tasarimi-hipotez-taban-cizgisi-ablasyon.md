---
article_id: "article_5e078b0d-9ce4-4b43-a3bb-64d740c34c74"
slug: "arastirma-sorusu-ve-deney-tasarimi-hipotez-taban-cizgisi-ablasyon"
source_hash: sha256:ae5278897f82ef87901b50cd3585bfeee041e9fac7dee0c2f6bab212a8c8def3
approved_at: 2026-12-24
explains: ["taban çizgisi", "arama bütçesi"]
relies_on: ["model", "sinir ağı", "kayıp", "dil modeli", "ablasyon"]
---

Bir deneyin vereceği cevabın büyük kısmı, sonuçlar görülmeden önce belirlenir. İddiayı hangi sonucun düşüreceği, kazancın neye göre ölçüleceği ve her yönteme kaç deneme hakkı tanınacağı baştan yazılmadıysa, çıkan fark yöntemi değil kurulumu gösteriyor olabilir.

Aynı duygu verisinde iki modeli karşılaştırdığını düşün. Biri kelimeleri sayıp her birine ağırlık veren sade bir sınıflandırıcı, öbürü yan yana gelen kelimelerde örüntü arayan bir sinir ağı. Her birini beş farklı ayarla eğitiyorsun. Sade modelin doğruluğu yüzde 39,8; 32,0; 38,8; 31,1 ve 39,5 çıkıyor. Sinir ağınınki 38,9; 26,1; 26,4; 40,5 ve 36,1. Tek deneme hakkın olsaydı bekleyeceğin sonuç ortalama olurdu ve sade model 36,2'ye 33,6 öne geçerdi. Beş denemenin en iyisini alınca sinir ağı 40,5'e 39,8 kazanıyor. Çünkü kötü sonuçları atıyorsun: sinir ağının ortalamasını düşüren 26'ların önemi kalmıyor, yarışı en üst değer belirliyor.

Bu deneme hakkına **arama bütçesi** denir ve sonucun parçasıdır. Sade modeli kendisiyle yarıştır: bir denemede beklenen sonuç 36,2, beş denemenin en iyisi 39,8. Yöntem hiç değişmeden 3,6 puan kazandı. Bir yöntemin kazancı da **taban çizgisine**, yani yanına koyduğun karşılaştırma yöntemine göre hesaplanır. Kendi yöntemine beş, taban çizgisine bir deneme verirsen aramanın getirdiği puanı yöntemin başarısı sanırsın. Taban çizgisini zayıf seçmek de aynı işi görür: bir dil modeli mimarisinde aynı küçük değişiklik, eğitimin sekizde birinde ölçülünce, güçlü bir taban çizgisinin kaybını 0,003, zayıf olanınkini 0,025 düşürmüştü.

"Yeni yöntemimiz daha iyi çalışacak" cümlesi bu yüzden sınanamaz; hangi sonuç çıkarsa çıksın ona uyan bir ölçü, bir rakip ya da bir deneme sayısı bulunur. Sınanabilir iddia ölçüyü, veriyi, taban çizgisini, deneme sayısını, ölçümün baştan kaç kez yineleneceğini, bir de hangi farkın altında vazgeçeceğini söyler. Bunları sonuca bakıp yazmak işe yaramaz. Eldeki veriye uysun diye seçilmiş bir iddiayı aynı veri yanlış çıkaramaz.

Fark çıktıysa nereden geldiğini aramak için ablasyon yaparsın: bir parçayı çıkarıp aynı ölçümü yinelersin. Tek tek çıkarmak yanıltabilir. Puanı 80 olan bir modelden A'yı çıkarınca 79, B'yi çıkarınca yine 79 kalıyorsa ikisi de gereksiz görünür. Oysa birbirlerini yedekliyor olabilirler: biri gidince öbürü onun işini üstlenir, ikisi birden gidince puan 70'e düşer. Bunu ancak ikisini birlikte çıkarıp ölçmek gösterir.

Henüz sınanacak bir iddian yokken, veriye bakıp fikir aradığın aşamada ölçüyü ve eşiği önceden sabitlemek yalnız görüşünü daraltır. Orada serbestçe bakar, bulduğun fikri yeni veriyle sınarsın. Baştan yazmak yanlış seçilmiş bir ölçüyü de düzeltmez, eşit deneme sayısı da karşılaştırmayı tek başına adil kılmaz: bir modelin denenecek ayarları eski deneyimle zaten daraltılmışsa on denemesi, öbürünün on denemesinden daha çok iş görür. Doğru kurulmuş bir deneyde bile aynı model her eğitimde biraz farklı puan alır; çıkan farkın bu oynamadan ayrılıp ayrılmadığı ayrıca sınanması gereken bir sorudur.
