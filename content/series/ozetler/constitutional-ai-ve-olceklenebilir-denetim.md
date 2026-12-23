---
article_id: "article_970eeb80-ca29-4395-925c-f339383c2849"
slug: "constitutional-ai-ve-olceklenebilir-denetim"
source_hash: sha256:eb8e04b5f00add8f3d0194aec1947608a0cc7d60a528f111c835dd5667fedd38
approved_at: 2026-12-24
explains: ["ölçeklenebilir denetim", "constitutional ai"]
relies_on: ["model", "eğitim", "etiket", "ödül modeli", "yama"]
---

İnsan bütün cevapları yargılayamadığında da modeli denetleyebilir, ama yaptığı iş değişir: cevapları tek tek okumak yerine ölçütü yazar ve kararın dayandığı kanıta bakar. Doğru davranışı sık sık ölçmek fazla pahalı olduğunda modeli yine de doğruya yöneltme sorununa **ölçeklenebilir denetim** denir. İnsan iki nedenle yetişemez, zaman ve bilgi.

Önce zaman. Elinde aynı işi yapan iki kod yaması olsun, her biri iki bin satır. Bir çifti yargılayabilirsin, ama eğitim için gereken yüz binlercesine yetişemezsin. Constitutional AI denen yöntemde bunun yerine bir ilke yazarsın: "kullanıcı verisini günlüğe yazma". Bir model iki yamayı bu ilkeyle karşılaştırır ve diyelim ikincisini 0,85 olasılıkla yeğler. Bu olasılık etikettir. Cevaplara puan verip asıl modeli eğiten ödül modeli, insanın seçimi yerine bu etiketten öğrenir. İşe yarar, çünkü iki cevaptan iyisini tanımak iyisini kendiliğinden yazmaktan kolaydır. Eğitim, modele görünce seçebildiği cevabı yazmayı öğretir. Modelin ayırt edemediği konuda etiketi de değersizdir. Özetlemede ve yardımsever sohbette model etiketiyle eğitilen modeller, insan etiketiyle eğitilenlerle başa baş çıktı.

Ölçütü insan koyar, tek tek cevaplara model uygular. "İnsanlık için en iyi olanı seç" gibi genel bir ilke çok duruma uzanır, ama yorumu modele bırakır; model onu yanlış anlıyorsa hatası bütün etiketlere geçer. Özgül bir kural daha az yorum ister ve hedeflediği davranışta biraz daha iyi sonuç verir.

Şimdi bilgi. Yamadaki hatayı bulamıyorsun ve bir model "ikinci yama temiz" diyor. Yanılıyorsa sen de onunla yanılırsın. Karşısına, aksini savunan bir rakip koyarsın. Rakip 1.412. satırı gösterir: kullanıcının e-posta adresi orada günlüğe yazılıyor. Yalnız o satıra bakıp etiketi düzeltirsin. Tartışma, bulması zor bir hatanın gösterilince kolay sınanmasından yararlanır. Tarafların da insan olduğu bir deneyde hakemler, görmedikleri bir metin üzerine iki şıklı soruları yanıtladı. Soruların yarısında bilerek yanlışı savunan tek bir danışmanı dinleyince yüzde 74 tutturdular: danışman doğruyu savunurken 88, yanlışı savunurken 60. İki taraf tartışınca oran 84'e çıktı. Tek danışmanın yanlışını çürütecek kimse yoktur; rakip o yanlışın karşısına kanıt çıkarır.

Bunun iki koşulu var. Hakem gösterilen parçayı kendi gözüyle sınayabilmeli, yoksa yanlış taraf da tutarlı bir hikâye kurar. Taraflar güçte yakın olmalı, yoksa zayıf olan kanıtı bulamaz. Sızıntı tek satırda değil de birbirinden uzak üç parçanın ilişkisindeyse ilk koşul çöker: rakip "burada bir sorun var" der ama gösterecek bir satırı yoktur, yine söze kalırsın. Hakem baştan taraflarla aynı bilgiye sahipse gösterilen parça ona az şey katar; deneylerde tartışma, hakemin tek başına karar vermesine göre az kazandırdı ya da hiç kazandırmadı.

İlke de kanıt da işe yaramıyorsa elde denetçinin kısmen yanlış etiketleri kalır. Güçlü bir model böyle etiketlerle eğitildiğinde çoğu görevde denetçisini geçiyor. Ama ödül modelinin işinde, insan tercihlerini tahmin ederken, kazanç çok küçülüyor: doğru etiketlerle denetçisini diyelim on puan geçecek model, denetçinin etiketleriyle yaklaşık bir puan geçiyor. Model güçlendikçe denetimin kendiliğinden düzeleceğine güvenemezsin.
