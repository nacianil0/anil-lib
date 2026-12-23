---
article_id: "article_5ccf1449-97fe-45dd-a94e-22955b50f637"
slug: "olasiligin-dili-dagilimlar-beklenti-ve-en-buyuk-olabilirlik"
source_hash: sha256:6d2774be6060307c53d6b0cc8091c7d438c8d625fc9acc066534190e310950e5
approved_at: 2026-12-24
explains: ["olasılık dağılımı", "beklenti", "olabilirlik"]
relies_on: ["dil modeli", "token", "kayıp", "softmax"]
---

Dil modelini eğitmek, gerçekten yazılmış metni en olası kılan ayarları aramaktır; eğitimde küçültülen kayıp da modelin o metne verdiği olasılıktan çıkar.

Böyle olması modelin çıktısının türünden gelir. Model sıradaki token için tek bir cevap vermez, her adaya bir pay verir. Paylar sıfırdan küçük olmaz, toplamları 1 eder; böyle bir listeye olasılık dağılımı denir. 0,66'lık pay, aynı yerden yüz kez çekince o adayın yaklaşık 66 kez gelmesi demektir. Payları bildiren birine sorulacak soru, gerçekleşeni ne kadar olası saydığıdır. Olanı baştan daha olası sayan ayar, olanı daha iyi açıklar.

Bir parayı on kez at, yedi tura gelsin. Turanın olasılığı 0,5 ise atışların olasılıklarını çarpınca gördüğün sıralı dizi için 0,000977 çıkar; 0,7 ise 0,002224, yani 2,28 katı. 0,6 da 0,8 de 0,7'nin gerisinde kalır. Burada veri sabit, değişen ayardır. Bir ayarın eldeki veriyi ne kadar olası kıldığına o ayarın **olabilirliği** denir; bu, ayarın kendisinin doğru olma olasılığı değildir. Onu hesaplamak için hangi ayarların baştan daha akla yakın olduğunu da bilmen gerekirdi; elinde yalnız veri varsa veriyi en olası kılanı seçersin. Olabilirliği en büyük yapan 0,7, gördüğün orandır.

Metinde atışların yerini token'lar alır. Model art arda gelen üç token'a, her birine kendinden öncekileri gördükten sonra, 0,2, 0,5 ve 0,1 verdiyse bütün metne çarpımlarını, 0,01'i vermiştir. Uzun metinde bu çarpım hesaplanamayacak kadar küçülür. Doğal logaritma çarpımı toplamaya çevirir; büyük sayının logaritması da büyük olduğu için en iyi ayar yine aynı ayardır. İşareti çevirip token sayısına bölünce kayıp çıkar. Payın 1'e uzaklığının karesi de ceza olabilirdi, ama emin olup yanılan modele yumuşak davranır: doğru token'ın payı 0,01'den 0,001'e düşünce kare 0,980'den 0,998'e, eksi logaritma 4,605'ten 6,908'e çıkar ve büyümeyi sürdürür.

İlke, veri azken gördüğüne fazla güvenir. Üç atışın üçü de tura gelirse turanın olasılığını 1 seçer; sonra gelen tek bir yazı bütün diziyi imkânsız kılar. Dil modelinde ham skorları paylara çeviren softmax hiçbir payı tam sıfır yapmaz, ama modelin eğitimde gördüğü devamın payını 1'e yaklaştırmak kaybı düşürmeyi sürdürür ve model gereğinden emin olur.

Az denemeden ölçülen oranı gerçek olasılığın yerine koymak da yanıltır. Bir soruyu her denemede 0,1 olasılıkla çözen model, on denemenin onunda da 0,9¹⁰ = 0,349 olasılıkla başarısız olur; en az bir kez çözme olasılığı 0,651'dir. 0,1'i bilmiyorsan on deneme yapıp gördüğün oranı aynı hesaba koyarsın ve her ölçümde başka bir sayı bulursun. Bu kuralın bir yöne kayıp kaymadığını sayıların **beklentisi** söyler: olası her sonucun değerini olasılığıyla çarpıp toplarsın, çıkan şey çok tekrarın ortalamasıdır. Burada beklenti 0,494'tür: ölçümlerin 0,349'unda hiç başarı çıkmaz ve kural 0 der, kalanların hepsinde 1 demediği için de ortalama gerçeğin altında kalır. 200 denemeyle ölçersen 0,6426'ya çıkar. Formül doğrudur; geçmediği yer, içine az veriden ölçülmüş bir oranın girdiği hesaptır.
