---
article_id: "article_8a7a07df-541b-4526-a51c-180047ba1dd3"
slug: "rag-degerlendirmesi-dogruluk-ve-kaynak-sadakati"
source_hash: sha256:20164fb0c133c517cad62b0debb76e66dc937ede9a13ec3f6919d1c83ab2adac
approved_at: 2026-12-24
explains: ["kaynak sadakati", "hakem model"]
relies_on: ["getirme", "istem", "dil modeli"]
---

Belge getirip cevap yazan bir sistem yanlış söylediğinde, "yüzde kaçı doğru" puanı hatanın nerede olduğunu gizler. Gereken belge hiç gelmemiş olabilir, model gelen belgeye aykırı yazmış olabilir ya da belgede bulunmayan bir şey eklemiştir. Üçü de tek sayıda "yanlış" görünür, oysa ilkinde aramayı, öbürlerinde modelin belgeyi nasıl kullandığını düzeltmek gerekir. Bu yüzden aynı cevaba üç ayrı soru sorulur.

Bir mağazada müşteri iade süresini soruyor. Önce getirilen belgeye bakarsın: soruyu cevaplamaya yetiyor mu? Belgede "İade süresi 14 gün, ürün kutusunda olmalı" yazıyor, yetiyor. Modelin cevabı şu: "14 gün; kutusuz ürün de olur; kargo ücretsiz." İkinci soruda cevabı kısa ifadelere böler ve her biri için belgeden çıkıp çıkmadığını sorarsın. İlki çıkıyor, ikincisi belgeyle çelişiyor, üçüncüsü belgede hiç yok. Belgeden çıkan ifadelerin payına **kaynak sadakati** denir; burada üçte birdir. İfade ifade bakmak, hangi cümlenin tutmadığını da gösterir.

Belgeye sadık bir cevap yine de yanlış olabilir. Mağaza süreyi 30 güne çıkarmış, sistemde eski sayfa kalmışsa "14 gün" ifadesi belgeden çıkar ama yanlıştır. Tersine, belge hiç gelmemişken model alışkanlıkla "14 gün" deyip tutturabilir; süre değiştiği gün aynı sistem yanılır. Üçüncü soru bu yüzden ayrıca gerekir: cevap doğru mu? İlk ikisine belgeyle cevaba bakarak karar verebilirsin, bunun için doğru cevabı başka yerden bilmen gerekir.

Belge eklemek her zaman kazandırmaz. Konuya değen ama cevabı taşımayan bir sayfa, modeli susacağı yerde konuşturabilir. Bir ölçümde getirme, yüz soruda "bilmiyorum" cevaplarını 27 azalttı; doğrular 10, yanlışlar 17 arttı. "Bilmiyorum" sıfır puansa sonucu yanlışa biçtiğin bedel belirler: burada bir yanlış, bir doğrunun kazandırdığının 10 ÷ 17'sinden, kabaca 0,6 katından fazlasını götürüyorsa belgesiz model daha iyidir.

Binlerce cevabı insan okuyamaz, kararı çoğu zaman başka bir dil modeli verir. Bu **hakem model** de yanılır ve daha çok cevap ölçmek yanılmasını silmez. Hiçbir yönü kayırmadan her on karardan birini ters çeviren bir hakem düşün. Yüz cevabın 90'ı sadıksa bunların 9'unu haksız yere eler, kalan 10'un birini haksız yere geçirir ve 82 bulur. Bir milyon cevapta da yüzde 82 bulur, çünkü haksız yere elenebilecek sadık cevaplar öbürlerinden dokuz kat fazladır.

Çare, hakemin kaymasını ölçmektir. Mağazanın 10.000 cevabında başka bir hakem sadık cevapların payını 0,78 bulsun. Aynı cevaplardan rastgele seçilmiş 200'üne insan da baksın; orada hakem 0,80, insan 0,72 desin. Hakem 0,08 fazla veriyor, büyük sayıdan bunu çıkarınca 0,70 kalır. Yalnız insanın 0,72'sini kullansaydın kayma olmazdı, ama 200 cevap azdır: başka 200 cevap seçilse sayı birkaç puan değişebilirdi. Hakem çoğu cevapta insanla uyuştuğu için 10.000 kararı bu oynamayı azaltır.

Bu düzeltme, insanın baktığı cevaplar rastgele seçilmediyse tutmaz; yalnız şikâyet gelen cevaplara bakmak başka bir kayma ölçer. Dil, konu ya da hakeme verilen istem değişince de kaymayı yeniden ölçmek gerekir.
