---
article_id: "article_60582af1-e07e-48e6-871d-829f774ebca3"
slug: "dunya-modelleri-metnin-otesinde-anlamak"
source_hash: sha256:619a90bd2bb65e50318da10e04ed5c98a84c5b68080daab87f4955779e0ac20e
approved_at: 2026-12-24
explains: ["dünya modeli"]
relies_on: ["model", "eğitim", "pekiştirmeli öğrenme"]
---

Bir modelin söylediği her adım geçerli olabilir, bulunduğu yer içinden okunabilir ve model yine de o adımların geçtiği dünyayı yanlış kurmuş olabilir.

Manhattan'daki yolculukları yalnız çıkış, varış ve ardından gelen yönler olarak görmüş bir model düşün. Sıradaki yönü tahmin etmeyi öğreniyor; ona harita gösterilmiyor. Dizilerin ardındaki şehri içinde kurduysa buna örtük bir **dünya modeli** denir. Pekiştirmeli öğrenmede aynı ad ayrı bir parçaya verilir: durumu ve eylemi alır, sonraki durumu açıkça söyler, sen de bunu gerçekle karşılaştırırsın. Bizim modelimiz yalnız sıradaki yönü söylüyor; içinde harita olduğu bir varsayımdır, dolaylı yoldan sınanması gerekir.

Söylediği dönüşün geçerli olması bunu göstermez. Hamlelerin çoğu zaten geçerli olabilir. Taşların sütunlara yığıldığı çok yüksek bir tahtada hamle ancak sütun doluysa geçersizdir; tahtaya bakmayan biri de neredeyse hep geçerli oynar. Üstelik farklı iki durum bir süre aynı görünebilir. Aynı sütunda bir tahtanın yedi, ötekinin üç boş yeri varsa ilk üç taş ikisine de sığar, fark dördüncüde çıkar. Durum, bundan sonra neler olabileceğinin özetidir. Bu yüzden modelin onu doğru kurup kurmadığı tek adımda değil, birkaç adımlık devamlarda görünür.

Buradan iki soru çıkar. Aynı varışa giderken aynı kavşağa çıkan iki farklı yolun ardından model aynı devamları kabul ediyor mu? Farklı durumlara varan yolları birbirinden ayırıyor mu? İkisi birlikte sorulmalı: her geçmişi aynı sayan model birinciden, her geçmişi ayrı sayan ikinciden geçebilir. İkisinden de geçen, dünyayı doğru yerlerinden bölmüştür.

Manhattan rotalarıyla eğitilen modeller sıradaki dönüşte neredeyse tam puan aldı, bulundukları kavşak da içlerinden yüzde 90'ın üstünde doğru okundu. Bilginin içeride bulunması, modelin yönleri ona göre seçtiğini göstermez. Nitekim aynı duruma varan yolları aynı saymada en iyileri 1 üzerinden 0,50'de kaldı ve onun yazdığı yönlerden çizilen haritada olmayan sokaklar çıktı.

Bunun bedeli yoldan çıkınca görünüyor. Her hamlede yüzde 1 olasılıkla başka bir geçerli dönüşe zorlanınca, yalnız en kısa yolları görmüş modelin hedefe varma oranı 0,99'dan 0,69'a düştü. Olası neden şu: sapma, modeli bir kavşağa alışılmadık bir geçmişle getirir. Geçmişi "şu an neredeyim, nereye gidiyorum" bilgisine indirgeyemeyen model orayı tanımaz. Amaçsız yürüyüşlerle eğitilen model 0,99'da kaldı, ama bu, haritasının doğru olduğunu göstermez: daha büyüktü, çok daha fazla yolculuk görmüştü ve dolambaçlı geçmişlere eğitimden alışıktı.

Aynı yol başka dizilerde de işler. Bir sipariş programının işlem kayıtlarıyla eğitilmiş bir modeli sınarken, siparişi aynı hâle getiren iki farklı işlem sırası bulur, modelin ikisinden sonra aynı işlemlere izin verip vermediğine bakarsın.

Bunun için hangi geçmişlerin aynı duruma vardığını bilmen gerekir. Şehirde bunu harita, oyunda kurallar söyler. Bir sohbette ise neyin durum sayılacağı bile belli değildir, orada bu sınav kurulamaz. Sınavdan geçmek de sözcüklerin dünyadaki karşılığını anlamak demek değildir; ölçülen, yalnız dizilerin ardındaki durumdur.
