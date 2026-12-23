---
article_id: "article_168d4dce-361f-446a-aa37-c876fd5203dc"
slug: "dogrulama-modelin-cevabini-kontrol-etmek"
source_hash: sha256:14c61431c3c935c754b32df6d1bd8c9291140f57a75ade4360c8b24f040d4ad9
approved_at: 2026-12-24
explains: ["öz-düzeltme", "yanlış kabul", "yanlış ret"]
relies_on: ["doğrulayıcı", "model", "eğitim", "etiket"]
---

Elindeki yüz cevabın içinde doğrusunun da bulunması, onu verebileceğin anlamına gelmez. Birinin doğruyu yanlıştan ayırması gerekir ve bu ayırmanın değeri, ayıranın doğruluğu nereden bildiğine bağlıdır.

En sağlam kaynak, kuralı çalıştıran bir programdır. Bir haritada komşu bölgeler ayrı renkte mi diye bakmak için doğru boyamayı önceden bilmek gerekmez. Böyle bir program yazılamıyorsa ayırma bir modele öğretilebilir. Bir model, cevabı bilinen sorulara yüzer çözüm yazar. Cevap anahtarı her çözümün sonucuna bakıp doğru ya da yanlış der. İkinci bir model bu etiketleri tahmin etmeyi öğrenir ve adaylara puan veren **doğrulayıcı** olur. Anahtarı olan sorularda öğrendiğini, anahtarı olmayan yeni soruya taşır.

Öğrenilmiş doğrulayıcı ara sıra yanılır. Diyelim ki bin adaydan birine, yanlış olduğu hâlde, bütün doğrulardan yüksek puan veriyor. On adayın içinde öyle birinin bulunma ihtimali %1, 3.200 adayın içinde %96'dır ve en yüksek puanlıyı almak onu almak demektir. Aday eklemek başta kazandırır, çünkü doğru cevabın havuza girme ihtimali de artar; doğru cevap neredeyse hep havuzda olunca geriye yalnız bu tuzak kalır. Ölçülen bir düzende başarı 400 adaya kadar arttı, sonra düştü. Tek bir en yüksek puanlı yerine, en üstteki birkaç adayın en çok birleştiği cevap seçilince düşüş kayboldu; tek başına duran bir yanlış bu oylamayı kazanamaz.

Modelin kendi cevabını gözden geçirip yeniden yazmasına **öz-düzeltme** denir. GPT-4, 200 ilkokul matematiği sorusunun 191'ini ilk denemede doğru yaptı. Ardından iki tur, cevabındaki sorunları bulup yeniden yazması istendi. Üç yanlışı düzeltti, on altı doğruyu bozdu: 178. Doğru cevaplara dokunması cevap anahtarıyla engellenince dört yanlış düzeldi, hiçbir doğru bozulmadı: 195. Bu ikinci düzen gerçekte kurulamaz, çünkü anahtarın varsa modele sormazsın. Ama eksik parçayı gösterir: model düzeltmeyi iki durumda da neredeyse aynı ölçüde becerdi, hangi cevaba dokunmaması gerektiğini bilemedi.

Bilememesinin nedeni, bir matematik çözümünün doğruluğunun ona bakarak görülmemesidir. Hesabı yeniden yapmak gerekir. Model bu kez başka bir sonuç bulsa da, dışarıdan bir doğruluk bilgisi gelmedikçe hangisine güveneceğini bilemez: hatayı arayan da üreten de aynıdır.

Bir denetçi iki ayrı biçimde yanılır: yanlışı onaylar (yanlış kabul) ya da doğruyu geri çevirir (yanlış ret). Tek bir doğruluk yüzdesi ikisini gizler. Harita boyamada GPT-4'ün kararlarının %72'si doğruydu, çünkü gösterilen boyamaların çoğu zaten yanlıştı ve model önüne gelen hemen her boyamayı reddediyordu. Doğruların %4'ünü, yanlışların yaklaşık %7'sini kabul etti, yani "doğru" demesi bir şey söylemiyordu. Güvenmeden önce bu iki oranı, denetleyeceğin cevapların üstünde ölç: işe yarayan denetçi, doğruları yanlışlardan belirgin biçimde daha sık kabul eder.

Modelin kendi denetimi de, denetim sorusu üretimden farklı ve modelin güvenle yapabildiği daha kolay bir soruysa kazandırabilir. Bir modele belli bir kentte doğmuş siyasetçiler saydırılınca adların yalnız %17'si doğru çıktı; aynı adların nerede doğduğu tek tek sorulunca cevapların %70'i doğruydu. Öz-denetim ölçümleri bunun için eğitilmemiş 2023 modelleriyle yapıldı; eğitilenlerde sonuç değişebiliyor. İyi bir özet ya da iyi bir öneri gibi, doğrusunu ne bir programın ne bir anahtarın söyleyebildiği işlerde ise cevap anahtarından öğrenen bir doğrulayıcı hiç kurulamaz.
