---
article_id: "article_6c7e9e39-57a6-4e0a-8cad-89945c237fcf"
slug: "ozellikler-ve-superpozisyon-modelin-ic-dili"
source_hash: sha256:a683e5df3eb6b0d64a932beb824a66425b5ed4e4fc3c45ef049dbc13b696de65
approved_at: 2026-12-24
explains: ["özellik", "süperpozisyon", "seyrek otokodlayıcı"]
relies_on: ["model", "eğitim", "dil modeli", "aktivasyon", "vektör"]
---

Yaygın varsayıma göre bir dil modelinde anlamı taşıyan birim nöron değil yöndür; model, nadiren birlikte gelen özellikleri elindeki boyuttan daha çok sayıda yöne sığdırabilir. **Özellik**, modelin girdide hesaplayıp sonra kullanabildiği bir niteliktir: metnin Arapça olması gibi. Nöron ise aktivasyon vektöründeki tek bir sayı, yani bu vektörlerin uzayında bir eksendir. Özelliklerin yönleri eksenlere eğik durabilir; birkaçının aynı eksende payı varsa o nöron hepsine tepki verir. Tek bir nöronun kedi yüzüne, araba önüne ve kedi bacağına birlikte yanması böyle açıklanabilir.

İki boyutta tam dik iki yön vardır, bin boyutta bin. Açıların 90 dereceden biraz sapmasına izin verince çok daha fazlası sığar; buna **süperpozisyon** denir. Bedeli, bir özellik etkinken ötekilerin de biraz etkin okunmasıdır. İki boyuta beş ok koy, düzgün bir beşgenin köşelerine baksınlar. Yalnız birinci özellik 1 olsun. Her ok, birinciyle arasındaki açının kosinüsü kadar okunur: 72 derece uzaktaki iki komşu 0,31, karşıdaki ikisi −0,81. Her değerden 0,31 çıkarıp eksileri sıfırlarsan yalnız birinci kalır. Birinci sussun, iki komşusu birlikte 1 olsun. Birinci iki yandan 0,31 alıp 0,62 okunur, çıkarmadan sonra 0,31 kalır. Gerçekten etkin olan ikisi ise 144 derece ayrıdır; her biri 1 − 0,81 = 0,19 okunur ve silinir.

Sıkıştırma bu yüzden nadir özelliklerde kârlıdır. Bir özellik örneklerin onda birinde etkinse ona yön vermek o onda birde işe yarar; birbirinden bağımsız iki özelliğin çakışması ise yüzde birdir. Özellikler yüzde birde etkinse kazanç yüzde bire, çakışma on binde bire iner. Seyrekleştikçe bozulma, kazançtan hızlı azalır. Beşgeni kuran küçük model, özellikler hep etkin olduğunda yalnız en önemli ikisine dik birer yön verip kalanını bırakmıştı. Sıkıştırma gerçek dil modellerinde de ölçüldü.

Sıkışmış vektörü geri açmak aynı varsayıma dayanır. Birinci okun gösterdiği vektörü o ok tek başına kurar. İki komşusunun toplamı da aynı yöne bakar; ikisi yeterince büyütülünce aynı vektör çıkar. **Seyrek otokodlayıcı**, aktivasyonları olabildiğince az okla yeniden kurmayı öğrenen küçük bir ağdır; öğrendiği okların listesine sözlük denir. Özellikler nadirse az oklu açıklama doğruya yaklaşır. O iki komşu gerçekten birlikte etkinse aynı kural yanılır ve birinciyi gösterir.

Bulunan oka "Arapça" adını verebilmek az şey kanıtlar; hiç eğitilmemiş bir ağdan çıkan oklara da kolayca ad verilebiliyor. Üç soru açık kalır. Ok yalnız Arapça metinde mi yanıyor ve Arapça metinde hep yanıyor mu? Zorla büyütülünce çıktı o yönde oynuyor mu? Olağan bir girdide sıfırlanınca davranış bozuluyor mu? Modelin oka dayandığını sonuncusu gösterir, çünkü büyütmek oku modelin kendiliğinden üretmediği bir değere iter. Yalnız erkek profesör ve kadın hemşire biyografileriyle eğitilen bir sınıflandırıcı, mesleği cinsiyetten okumayı öğrenmişti. Kadın profesörlerle erkek hemşireler de sınava girince doğruluk, dört gruptan en kötüsünde yüzde 24,4'te kalıyordu. İnsanların bakıp meslekle ilgisiz bulduğu oklar sıfırlanınca 76,0'a çıktı; rastgele oklar sıfırlanınca hiç değişmedi.

Sözlük yine de modeldeki özelliklerin eksiksiz listesi sayılamaz. Başka bir rastgele başlangıçla eğitilince okların bir bölümü değişir. "S ile başlar" gibi genel bir ok, "short" sözcüğünün okunun içinde kaybolabilir, çünkü tek ok kullanmak iki oktan ucuzdur. Bazı özellikler de tek bir yöne hiç sığmaz: haftanın günleri modelde bir çember üstünde durur.
