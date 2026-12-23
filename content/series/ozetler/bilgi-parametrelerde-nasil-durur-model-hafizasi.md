---
article_id: "article_cca9681e-46dc-4113-8aea-5deeffcab68b"
slug: "bilgi-parametrelerde-nasil-durur-model-hafizasi"
source_hash: sha256:6e8e6450875b8cab8026da0120d64eda503824f392604bb5d9521e7ac5b3b913
approved_at: 2026-12-24
explains: ["model düzenleme", "bit"]
relies_on: ["dil modeli", "eğitim", "parametre", "katman", "vektör"]
---

Dil modeli bir olguyu açıp okuyacağı bir kayıt olarak saklamaz; olgu, okunan isme birlikte tepki veren çok sayıda ağırlığın, yani eğitimde ayarlanmış sayının katkılarından toplanır. "Türkiye'nin başkenti" istemini düşün. Model "Türkiye"yi okuyunca birçok katmanda bazı ağırlık satırları bu isme tepki verir. Her satırın işi iki parçadır: hangi girdide tepki vereceği ve tepki verince vektöre ne ekleyeceği. Böylece ismin vektörüne Ankara, lira, Karadeniz eklenir. Bunlar istemde yoktu, eğitim sırasında ağırlıklara yazılmıştı. Ardından gelen "başkenti" sözü, hangisinin cevaba taşınacağını belirler.

Cevap bir toplam olduğu için bilginin nereden geçtiği ile nereden değiştirilebileceği iki ayrı sorudur. Araştırmacılar ilkini ölçmek için ismin vektörünü gürültüyle bozdu, doğru cevap zayıfladı. Sonra bozulmamış okumada katmanların eklediğini geri koydular. Tek bir katmanınki çoğu zaman neredeyse hiçbir şeyi geri getirmedi, ortadaki on katmanınki birlikte belirgin bir bölümünü getirdi: bilgi katmanlara bölünmüştü. Ardından **model düzenlemeyi**, yani bir olguyu modeli baştan eğitmeden ağırlıklara küçük bir ek yaparak değiştirmeyi denediler. Orta katmanlarda işe yaradı, ama denedikleri öteki katmanların neredeyse hepsinde de yaradı. "Ankara"nın puanı üç katmandan 2 + 3 + 1 = 6 diye biriksin, en yakın rakip 4'te dursun. En çok ekleyen ortadakine hiç dokunmadan birincininkini −1'e çekersen toplam 3'e iner, rakip öne geçer. Düzeltmenin tutacağı yer bu yüzden denenerek bulunur.

Ağırlıklarda yer sınırlıdır. Bit, bir evet/hayır sorusunun cevabıdır ve görece küçük modellerle yapılan deneylerde parametre başına en çok iki ile dört arasında bit sığdı. Yaklaşık 200 başkentten birini seçmek yedi sekiz bit ettiğine göre, böyle bir cevap birkaç parametrelik yer tutar. Büyük bir modelin okuduğu metin ise bu yerin yüz katı dolayındadır, olduğu gibi saklanamaz. Yer dolunca aynı bitleri tek bir paragrafa değil, yazım kuralı gibi pek çok metinde işe yarayan bir örüntüye ayırmak tahmin hatasını daha çok düşürür; ezber bu yüzden geriler. On binlerce kez yinelenen bir cümle yine de kelimesi kelimesine kalabilir, çünkü onu saklamak geçtiği her yerde işe yarar. Yer darlığı örüntü öğrenmenin tek nedeni değildir, büyük modeller yer varken de öğrenir.

Yazılmış bilgi her yönden çağrılamaz. Eğitim modele hep sıradaki sözü tahmin ettirir; "A, B'dir" cümlesi A'dan B'ye giden yolu kurar, B'den A'ya gideni kurmaz. GPT-4, ünlünün ebeveynini doğru bildiği 1573 çiftin yalnız üçte birinde ebeveynden çocuğa gidebildi. Bu yüzden model bir soruyu bilemediğinde soruyu çevirip sor. Ters yönden doğru cevap geliyorsa bilgi oradadır, sorulan yönden yolu yoktur. Hiçbir yönden gelmiyorsa büyük olasılıkla hiç yazılmamış, çok seyrek görülmüş ya da yanlış yazılmıştır.

Bu sınırlar yalnız ağırlıktan çağrılan bilgi için geçerli. Bilgi istemde yazıyorsa model onu çağırmaz, önündeki metinden okur. Uydurma olgularla yapılan denemede aynı cümle isteme konunca ters soru da neredeyse hep doğru cevaplandı. Türkiye ile Ankara gibi iki sırayla da bolca yazılmış olgularda ise yön sınırı zaten görünmez.
