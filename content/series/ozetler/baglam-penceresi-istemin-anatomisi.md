---
article_id: "article_913d5536-ba0f-404e-843f-92d216e77535"
slug: "baglam-penceresi-istemin-anatomisi"
source_hash: sha256:5a4de0730b296d38404ffe95d11b8b8d679d5d7cd6d0fc35f0ce91ea6d62d11a
approved_at: 2026-12-24
explains: ["istem", "bağlam penceresi", "sistem istemi"]
relies_on: ["dil modeli", "token", "eğitim", "dikkat"]
---

Bir dil modeli, sohbetin hakkında yalnız o anda önüne konan metni bilir. İki çağrı arasında hiçbir şey saklamaz. Üçüncü sorunu yazdığında ilk soruyu, kendi cevaplarını ve aradaki her şeyi baştan okur; geçmişi her seferinde uygulama ekler. Sohbetin hafızası o metnin kendisidir.

Bir çağrıda modele okutulan metnin tamamına **istem** denir. Bir internet şirketinin destek asistanını düşün. İstemin en başında, modelin nasıl davranacağını söyleyen sistem istemi durur; 33 token, yani modelin okuduğu 33 metin parçası tutsun. Kullanıcı 16 token'la internetinin koptuğunu yazar. Model 37 token'la modemi yeniden başlatmasını, sonra ışığın rengini söylemesini ister. Kullanıcı 13 token'la döner: "Bunu yaptım, ışık hâlâ kırmızı." Model ilk cevaba başlarken 33 + 16 = 49, ikincisine başlarken 49 + 37 + 13 = 99 token okur. Okunan metin iki katına çıkmıştır, çünkü ilk tur da yeniden önündedir.

Eklenen belgeler ve yazılmakta olan cevap da aynı diziye girer. Parçaların arasında duvar yoktur, yalnız işaretler vardır; model talimatı belgeden, eğitimde edindiği bir alışkanlıkla ayırır. Bu dizinin alabileceği en büyük uzunluk **bağlam penceresidir**. Onu üç şey sınırlar: model, önlem alınmazsa eğitimde gördüğünden uzun dizilerde bozulur; her token'ı öbürleriyle karşılaştıran dikkat hesabı uzunluğun karesiyle büyür; her token bellekte yer tutar. Pencere büyütülebilir, bedeli eğitim, hesap ve bellektir.

Metin sığmayınca model kendiliğinden bir şey atmaz. Diziyi hazırlayan uygulama eski turları çıkarır, özetler ya da yalnız ilgili parçaları seçer. Destek sohbetinin ilk turu çıkarılırsa model "Bunu yaptım" sözünü konuşmanın başı sanır ve bir şeyin eksildiğini sana söyleyemez. "Model unuttu" dediğin an çoğu zaman budur; modelin kendisinde değişen bir şey yoktur.

İlan edilen boy, modelin okuyabildiği üst sınırdır. İyi kullanabildiği boy çoğu zaman daha kısadır; çünkü metin uzadıkça gereken bilgiyi bulmak zorlaşır. 2024'teki bir deneyde, cevabı metindeki iki bilgiyi birleştirmeye bağlı doğru-yanlış soruları 250 token'dan 3.000 token'a uzatıldı. Metin o iki bilginin kopyalarıyla uzatılınca beş modelin ortalama doğruluğu 0,90'dan 0,87'ye indi. İlgisiz metinle uzatılınca 0,63'e düştü; yazı tura atan 0,50 alırdı. Uzunluk iki durumda da aynıydı, ama ikincisinde gereken bilgi bir yığının içinde aranıyordu. Yirmi belgeli başka bir deneyde, soruya benzeyip cevabı taşımayan belgeler rastgele belgelerden daha çok zarar verdi; doğru belge ortalarda kaldığında da doğruluk uçtakinden düşük çıktı.

Bu yüzden pencereye gerekmeyeni koymaz, önemli olanı ortaya gömmezsin. Gereken belgenin tamamı fazlalık sayılmaz. Kendi işindeki sınırı bulmak için cevabını bildiğin soruları, gerçekte araya girecek türden metinle uzatır ve doğruluğun nerede düştüğüne bakarsın.

Düşüşün boyu modele ve göreve göre değişir. İş zaten kısa bir metinle çözülüyorsa ya da kullandığın model o işte uzunluktan ve bilginin yerinden etkilenmiyorsa, metni kısaltmak ve önemli bilgiyi uçlara taşımak cevabı daha doğru yapmaz. Modelin yalnız önündeki diziyi gördüğü ise o zaman da geçerlidir.
