---
article_id: "article_74090ee6-e644-4abf-87cb-cf7434e9b8ef"
slug: "donanim-ekosistemi-gpudan-ozel-ciplere"
source_hash: sha256:a6cab333935a478279d743d121547a950bdb1b65f919f6403e710ec55d73d2a0
approved_at: 2026-12-24
explains: ["işlem yoğunluğu", "sırt noktası"]
relies_on: ["token", "dil modeli", "istem", "parametre", "anahtar-değer önbelleği", "bellek bant genişliği"]
---

Bir çipin bir işi ne hızda yapacağını kataloğundaki tepe hız tek başına söylemez; işin, bellekten taşınan her bayta kaç işlem düşürdüğüne de bakmak gerekir. Çip iki şeyi bekler: sayıların gelmesini ve çarpılmasını. Eldekileri çarparken sıradakileri getirtebildiği için süreyi bu iki işten uzun olanı belirler.

Karşılaştırılacak iki sayı var. **İşlem yoğunluğu** işin özelliğidir: taşınan bayt başına yapılan işlem. **Sırt noktası** çipin özelliğidir: tam hızda çalışmak için bayt başına istediği işlem, yani tepe hızı bölü belleğinin bant genişliği (saniyede taşıyabildiği bayt). İşin verdiği, çipin istediğinden azsa çip bekler.

Google'ın bir çipi saniyede 275 trilyon işlem yapıyor, belleğinden saniyede 1,2 trilyon bayt okuyor; bayt başına 229 işlem istiyor. Bu çipte bir dil modeli tek kişiye cevap yazarken her token için bütün ağırlıklarını, yani parametrelerini baştan okur. 16 bitlik bir ağırlık 2 bayttır ve bir çarpma ile bir toplamaya girer; okunan bayta yaklaşık 1 işlem düşer. Çip, tepe hızının en çok 229'da birine çıkar. Aynı okuma 32 isteğe birden kullanılırsa bayta 32 işlem düşer, sınır yedide bire yükselir. Model 2.000 token'lık bir istemi okurken ise ağırlıkları bütün token'lar için bir kez getirir; bayta 2.000 işlem düşer ve bellek onu bekletmez.

Nerede durduğun, neyin işe yarayacağını da söyler. Bekleyen işte işlemi yarıya indirmek süreyi değiştirmez; taşınan baytı azaltmak ya da okunanı daha çok isteğe paylaştırmak gerekir. Çarpmanın çok daha uzun sürdüğü işte yarı işlem, yarı süredir. Sayıları daraltmak iki yanda ayrı çalışır: 4 bitlik ağırlık her çipte daha çabuk taşınır, daha çabuk çarpılması için çipte o genişlikte çarpma birimi bulunmalıdır.

Bekleme giderek ağırlaştı. Yirmi yılda tepe hız yaklaşık 60.000 kat, bellek bant genişliği 100 kat arttı. Transistörler küçüldükçe çipin yüzeyine daha çok çarpma birimi sığdı; bayt ise çipin kenarındaki bağlantılardan geçmek zorunda ve onlar aynı hızla çoğalmadı. Model birden çok karta bölününce aynı karşılaştırma kartları bağlayan hat için de yapılır; hat bellekten yavaş olduğu için çip, oradan geçen her bayta daha çok işlem ister.

Özel çip hızını işin baştan belli olmasından alır. Genel amaçlı işlemci sıradaki adımı bilmediği için yerinin ve enerjisinin bir bölümünü tahmine harcar. Matris çarpımında hangi sayının hangisiyle çarpılacağı bellidir; özel çip tahmin donanımını atar, açılan yere on binlerce çarpma birimi ve çip içi bellek koyar. Dışarıdaki belleği yavaş kalırsa o da bekler: Google'ın ilk özel çipinde ölçülen altı uygulamanın dördü böyleydi.

Bu hesap çıkılabilecek en yüksek hızı verir, ölçülen altında kalır. Yalnız ağırlıkları sayınca fazla iyimserdir: 229 isteği toplamak yukarıdaki çipi doldurmaz, çünkü her konuşma kendi anahtar–değer önbelleğini, önceki token'lar için saklanan ara sonuçları da okutur. İstek eklendikçe işlemle birlikte bu okuma da büyür ve bayt başına işlem bir tavana takılır: 70 milyar parametreli bir modelde 8.000 token'lık konuşmalarla 61, yani istenen 229'un yüzde 27'si. Verinin tamamı çipin içindeki hızlı bellekte duruyorsa 229'un da anlamı kalmaz; sınırı o belleğin hızı çizer.
