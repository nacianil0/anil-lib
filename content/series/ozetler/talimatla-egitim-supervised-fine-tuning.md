---
article_id: "article_74b3baef-a0ec-400d-8fdf-75e2acfbe086"
slug: "talimatla-egitim-supervised-fine-tuning"
source_hash: sha256:7dfa02294260cf9ef5ef2ea23e94d5396a6869df2bdef6dcfa407cbd462c0729
approved_at: 2026-12-23
explains: ["denetimli ince ayar"]
relies_on: ["model", "token", "kayıp", "ön eğitim"]
---

Metin sürdürmeyi bilen bir modele talimat izlemeyi öğretmek için ona talimatları cevaplarıyla birlikte okutur, ama yalnız cevaptaki tahminlerini puanlarsın. Buna **denetimli ince ayar** denir. Öğrenme yöntemi ön eğitimdekiyle aynıdır: model her konumda sıradaki token'ı, yani metnin bir sonraki parçasını tahmin eder, yanıldıkça ayarları düzeltilir. Değişen, hangi tahminlerin sayıldığıdır.

Örnek çift şu olsun: "Şu cümleyi soruya çevir: Kedi uyudu." ve "Kedi uyudu mu?" Kelimeleri ve noktalama işaretlerini birer token say, sona da "cevap bitti" işaretini ekle. On üç token eder. İlk sekizi talimattır, model onları yalnız okur. Puan son beşinden gelir.

Talimat genellikle sayılmaz, çünkü kullanımda onu sen yazarsın; modelin işi cevabı üretmektir. Model talimatı okumayı yine de öğrenir. Cevabın her parçasını talimata bakarak tahmin eder ve yanıldığında, cevabı yazan ayarlarla birlikte talimatı okuyan ayarlar da düzeltilir. "Cevap bitti" işareti de puanlandığından nerede duracağını öğrenir.

Bu eğitim şaşırtıcı ölçüde az örnekle sonuç verebilir. Bir çalışmada, ön eğitimde 1,4 trilyon token okumuş bir modele asistan gibi cevap vermeyi öğretmeye bin örnek yetti. Nedeni yinelemedir. "Selam verme, doğrudan konuya gir" kuralı bin örneğin hepsinde aynıdır ve model bu tarzı ön eğitimden zaten tanır. Osmanlı vergi sisteminin yüzlerce olgusu ise ayrı ayrı öğrenilmek zorundadır; her biri bin örneğin en çok bir ikisinde geçer. Bu yüzden örnekler hangi biçimin seçileceğini öğretir, bilgi ise büyük ölçüde ön eğitimden gelir. Örnek toplarken de sayıdan önce cevapların kalitesine ve soruların çeşitliliğine bakılır.

İstediğin şey örnekle büyüyen bir beceriyse az örnek yetmez. Bir model matematik örnekleriyle eğitildiğinde biçimi ilk yüz örnekte neredeyse oturdu, akıl yürütme hataları ise örnek arttıkça azalmayı sürdürdü. Aynı model bin genel sohbet örneğiyle eğitilince matematik sorularının yüzde 14,7'sini, bin matematik örneğiyle eğitilince yüzde 46,5'ini çözdü. Aynı sorulara verilen cevapları karşılaştıran başka bir model ise çoğunlukla sohbetle eğitileni yeğledi. Düzgün biçim yanlışı gizleyebilir, bu yüzden doğruluk ayrıca ölçülür.

Bir sınır da puanlamanın kendisindedir. Kayıp, yani modelin düşürmeye çalıştığı hata puanı, yalnız yazılmış cevabın token'larına verilen olasılığa bakar. Elinde iki cevap ve "bu ötekinden iyi" yargısı varsa iyisini örnek diye gösterebilirsin. Model ötekini hiç görmez; neyden uzak duracağını ve aranın ne kadar açık olduğunu bu yolla öğrenemez.
