---
article_id: article_5ccf1449-97fe-45dd-a94e-22955b50f637
title: "Olasılığın Dili: Dağılımlar, Beklenti ve En Büyük Olabilirlik"
slug: olasiligin-dili-dagilimlar-beklenti-ve-en-buyuk-olabilirlik
category: foundations
level: advanced
reading_order: 93
summary: "Dil modeli eğitilirken küçültülen kayıp, doğru token'ın olasılığının logaritmasından çıkar. Neden bu sayı? Yazı cevabı on atışlık bir parayla kuruyor, softmax'ın neden üstel aldığını gösteriyor ve az denemeden ölçülen bir oranın nerede yanılttığını hesaplıyor."
tags:
  - olasilik-dagilimi
  - beklenti
  - en-buyuk-olabilirlik
  - softmax
  - yansiz-tahminci
content_hash: sha256:6d2774be6060307c53d6b0cc8091c7d438c8d625fc9acc066534190e310950e5
classification_version: 1
classification_batch: 22
revised_at: "2026-12-24"
revision_note: "Üç yanlış düzeltildi: çoğunluk oyu ortalamaya değil en olası cevaba yaklaşır; soru başına deneme artınca yanlılık azalır; sıcaklık ölçeklemenin tek sayıyla yetmesi hesaptan değil ölçümden gelir."
---
## Vektörden dağılıma

Bir dil modeli sıradaki token için üç adaya 0,66, 0,24 ve 0,10 veriyor; metinde birinci aday geliyor. Eğitim bu tahmine kaç ceza yazmalı? Payın 1'den uzaklığı 0,34, onun karesi 0,12. Dil modellerinin eğitiminde ikisi de kullanılmaz: doğru token'ın payının doğal logaritması alınır, işareti çevrilir ve ceza 0,42 olur. Bu sayının nereden geldiği, modelin çıktısının nasıl bir nesne olduğuna bağlı.

Modelin son matris çarpımı sözlükteki her token'a bir ham skor verir; 7\. makaleden beri bunlara logit diyoruz. Softmax skorları paylara çevirir. Ortaya çıkan liste bir **olasılık dağılımıdır** (probability distribution): olası her sonuca sıfırdan küçük olmayan bir sayı atar ve atadığı sayıların toplamı tam olarak 1'dir. Tanım bu iki koşuldan ibaret. Softmax da onları sağlayan yollardan yalnızca biri.

Koşullar, sayının ne dediğini söylemez. 0,66 şu demektir: aynı bağlamdan yüz kez token çekersen bu aday yaklaşık 66 kez gelir. Bağlam değişince liste de değişir; 5\. makaledeki tabloda "çok"tan sonrası ile "hava"dan sonrası ayrı satırlardı. Dil modeli tek bir dağılım tutmaz, her bağlama bir dağılım veren bir kuraldır.

## Beklenti: seride hep kullandığımız kelimenin tanımı

Bir dağılımın **beklentisi** (expectation), her sonucun değerinin o sonucun olasılığıyla çarpılıp toplanmasıdır. Yani ağırlıkları olasılıklar olan bir ortalama. Christopher Bishop'un ders kitabı da 1.2.2 bölümünde (s. 19) böyle tanımlar.

60\. makalede ilk doğru cevaba kadar beklenen deneme sayısını 1 bölü *R* almıştık; o da bu toplamın sonucudur. Her deneme 0,5 olasılıkla tutuyorsa iş 0,5 olasılıkla bir, 0,25 olasılıkla iki, 0,125 olasılıkla üç deneme sürer: 1 × 0,5 + 2 × 0,25 + 3 × 0,125 + … = 2, yani 1 bölü 0,5.

Şimdi modele yirmi soru soralım; ilk onunda cevabına 0,9 olasılık versin, sonraki onunda 0,6. Doğru cevaba 1, yanlışa 0 yaz. Güveni yerindeyse ilk gruptaki tek bir sorunun beklentisi 1 × 0,9 + 0 × 0,1 = 0,9'dur. Hiçbir soru 0,9 kez doğru çıkmaz; beklenti tek seferde gerçekleşmesi gereken bir sonuç değil, çok tekrarın ortalamasıdır. Yirmi soruda beklentiler toplanır: 10 × 0,9 + 10 × 0,6 = 15 doğru.

Sınavda 12 doğru sayman, modelin kendine fazla güvendiği kuşkusunu uyandırır ama hüküm vermeye yetmez. Güveni kusursuz ayarlanmış bir model de, sorular birbirinden bağımsızsa, böyle sınavların yaklaşık yüzde 9'unda 12 ya da daha az doğru çıkarır (kendi hesabımız).

Toplamın tutması da yetmez. 0,9 dediği on soruda 6, 0,6 dediği on soruda 9 doğru çıksın: toplam yine 15, oysa model birinci grupta 0,30 fazla, ikincide 0,30 az güvenli. Bu yüzden 65\. makalede ölçtüğümüz kalibrasyon, güvenin gerçekleşen oranla her düzeyde ayrı ayrı tutmasını ister. Chuan Guo ve arkadaşlarının ICML 2017'de sunduğu çalışmadaki beklenen kalibrasyon hatası da cevapları önce güven düzeyine göre öbeklere ayırır, her öbekte modelin ortalama güveni ile gerçekleşen doğruluk oranı arasındaki farkın mutlak değerini alır, öbek büyüklüğüne göre ağırlıklandırıp toplar; bu sınavda 0,30 bulur. Adındaki "beklenen", bu ağırlıklı ortalamadır.

![İki panel. Solda dağılım, üç yatay çubuk: 1. aday 0,659, 2. aday 0,242, 3. aday 0,099; altında toplam = 1 yazar. Sağda 1. adayın görülme payı, çekiliş sayısına göre çizilmiş bir çizgi. Yatay eksende 1, 10, 100 ve 1.000 çekiliş, düşey eksende 0 ile 1 arası pay var. Kesikli yatay çizgi beklentiyi, 0,659'u gösterir. Çizgi tek çekilişte 0'dan başlar, 10 çekilişte 0,90'a çıkar, 100'de 0,69, 1.000'de 0,642 olur; dalgalanma küçülür ve çizgi beklentiye yaklaşır. Altta iki not: 1. aday gelince 1, gelmeyince 0 yazılır, ortalaması görülme payıdır; çizgi, kendi yaptığımız 1.000 çekilişlik tek bir örnek koşudur.](assets/dagilimin-uc-okunusu.svg "Şekil 1 — Dağılım, beklenti, çekiliş")

Şekil 1'de birinci aday gelince 1, gelmeyince 0 yazılıyor; beklenti, adayın olasılığına eşit. İlk çekiliş 0 verdi ve tek başına dağılım hakkında neredeyse hiçbir şey söylemedi. Bin çekilişin ortalaması ise 0,642'ye geldi. Çekiliş arttıkça her adayın görülme payı kendi olasılığına yaklaşır. 36\. makaledeki çoğunluk oyu bu payların en büyüğünü okur; bu yüzden modelin en olası cevabı doğruysa oylar çoğaldıkça doğruya yaklaşır, yanlışsa yanlışı kesinleştirir.

## Kaybın nereden geldiği

Model bir dağılım veriyorsa, gerçekleşen sonuç karşısında ona sorulacak soru şudur: bunu ne kadar olası saymıştın? Olanı baştan daha olası sayan ayar, olanı daha iyi açıklar. **En büyük olabilirlik** (maximum likelihood) ilkesi bunu kurala çevirir: elindeki veriyi en olası kılan parametreleri seç.

On atışta yedi tura gelen bir parayla yapalım. Turanın olasılığına p diyelim. Atışlar bağımsız olduğu için olasılıkları çarpılır; yedi tura ile üç yazıyı gördüğün sırayla görme olasılığı p⁷ × (1 − p)³ olur. Birkaç değer deneyelim:

| p | dizinin olasılığı | doğal logaritması |
|---|---|---|
| 0,5 | 0,000977 | −6,931 |
| 0,6 | 0,001792 | −6,325 |
| 0,7 | 0,002224 | −6,109 |
| 0,8 | 0,001678 | −6,390 |

En büyüğü 0,7'de; bu ayar, gördüğün diziyi 0,5'ten 2,28 kat olası kılıyor. Atışlar her satırda aynı, değişen yalnız p. Bu yüzden ikinci sütun p'nin olasılığı değildir: "paranın 0,7'lik olma olasılığı 0,002" diye okunamaz; onu hesaplamak için hangi paraların baştan daha yaygın olduğunu da bilmen gerekirdi. Sütun, her p'nin eldeki veriyi ne kadar olası kıldığını söyler; buna p'nin **olabilirliği** (likelihood) denir.

Logaritma sütunu iki işe yarıyor. Büyük sayının logaritması da büyük olduğu için tepe yine 0,7'de. Çarpım da toplama dönüyor: 7 × ln p + 3 × ln(1 − p). Toplamın türevini alıp sıfıra eşitle: 7 bölü p eşittir 3 bölü (1 − p), yani 7 − 7p = 3p, yani p = 0,7. Sezginin verdiği "gözlenen oran", ilkenin de tek cevabı. 5\. makalede üç "güzel", iki "sıcak" görüp "çok"tan sonraki "güzel"e 3/5 verirken aynı ilkeyi uygulamıştık.

Metinde her token öncekilere bağlıdır, ama 5\. makaledeki zincir kuralı yine bir çarpım verir: metnin olasılığı, her token'a kendi bağlamında verilen olasılıkların çarpımıdır. Model üç token'a 0,2, 0,5 ve 0,1 vermişse metne 0,2 × 0,5 × 0,1 = 0,01 vermiştir. Metin uzadıkça bu çarpım bilgisayarın sıfırdan ayıramayacağı kadar küçülür. Eksi logaritmalar ise toplanır: 1,609 + 0,693 + 2,303 = 4,605. Token sayısına bölünce 1,535 çıkar ve 9\. makalede eğrilerini okuduğumuz dil modeli kaybı budur. Eksi işareti en büyüğü aramayı en küçüğü aramaya çevirir, bölme farklı uzunluktaki metinleri karşılaştırılabilir yapar; ikisi de hangi ayarın en iyi olduğunu değiştirmez.

2\. makaledeki ortalama karesel hata başka bir sayıydı ama aynı ilkeden çıkar. Çıktı ev fiyatı gibi tek bir sayıysa ve ölçümlerin gerçek değerin çevresinde çan eğrisi gibi dağıldığını varsayıyorsan, veriyi en olası kılan ayar karesel hatayı en küçük yapandır. Çünkü çan eğrisinin yüksekliğinin logaritması, merkezden uzaklığın karesiyle orantılı olarak düşer; logaritmaları toplayınca geriye karelerin toplamı kalır (Bishop, 1.2.5). Çıktı, içinden token çekilen bir dağılımsa veriyi en olası kılan ayar, eksi logaritmayı en küçük yapandır.

Kareyi paylara da uygulayabilirdik; para örneğinde o da 0,7'yi seçerdi. Fark, model emin olup yanılınca açılır. Doğru token'a 0,01 verilmişse karesel ceza 0,980, 0,001 verilmişse 0,998'dir: model doğruyu on kat daha az olası saymış, ceza neredeyse oynamamıştır. Eksi logaritma aynı yerde 4,605'ten 6,908'e çıkar ve pay sıfıra inerken sınırsız büyür.

İlkenin kusurunu da aynı parada görebiliriz. Üç atış yapıp üçünde de tura gelseydi, en büyük olabilirlik p'yi 1 seçerdi: gördüğü veriyi en olası kılan değer bu. Ama o model artık yazının olasılığını **sıfır** sayar ve tek bir yazı gördüğünde bütün dizinin olabilirliği sıfıra düşer. Sayım tabanlı dil modellerinde eğitim metninde hiç geçmemiş bir ikilinin başına gelen budur; Dan Jurafsky ve James Martin'in ders kitabı bu yüzden payın bir kısmını görülmemiş olaylara ayırır (3.6 bölümü). Böyle bir pay ayırmak ya da veriden önce bir oran varsaymak, ilkeye yeni bir bilgi eklemektir ve başka bir sayı seçtirir.

Softmax hiçbir payı tam sıfır yapmaz, ama aynı baskı sinir ağında da sürer. Üç turanın olabilirliği p 0,9 iken 0,729, 0,99 iken 0,970'tir; p 1'e yaklaştıkça artmaya devam eder. Doğru tahmin ettiği örneklerde bile ağın kaybı daha emin oldukça düşer. Guo ve arkadaşları 65\. makaledeki aşırı güveni bu itişe bağlıyor. Kusur, 2\. makaledeki aşırı öğrenmeyle aynı aileden: sonlu veriyi en iyi açıklayan parametre, veriyi üreten süreci en iyi açıklayan parametre olmak zorunda değildir.

## Softmax neden üstel bir işlev

Skorları toplamı 1 olan sayılara çevirmenin sonsuz yolu varken neden üstel alıp bölüyoruz? Negatif skorları pozitife çevirmek yetseydi başka işlevler de iş görürdü.

Aritmetiği bir kez sonuna kadar götürelim. Üç aday ve logit'leri 2,0 · 1,0 · 0,1 olsun. Üstelleri: 7,389 · 2,718 · 1,105. Toplamları yaklaşık 11,21. Her birini toplama böl: 0,659 · 0,242 · 0,099. Toplam 1.

![Beş sütunlu bir tablo: adım, 1. aday, 2. aday, 3. aday, toplam. Logit satırı: 2,0, 1,0 ve 0,1. Üstelini al: 7,389, 2,718 ve 1,105, toplam 11,21. Toplama böl: 0,659, 0,242 ve 0,099, toplam 1. Çizginin altında üç karşılaştırma satırı var. Hepsine 10 ekle: yine 0,659, 0,242 ve 0,099. Sıcaklık 0,5: 0,864, 0,117 ve 0,019. Sıcaklık 2: 0,502, 0,304 ve 0,194. Altta üç not: hepsine aynı sayıyı eklemek payları değiştirmez, softmax yalnız farklara bakar; sıcaklık logit'leri kendisine böler, farkları büyütür ya da küçültür; sayılar üç logit'ten hesaplandı.](assets/softmaxin-uc-adimi.svg "Şekil 2 — Üstelini al, topla, böl")

Şimdi üstel almadan, skorları doğrudan toplamlarına böl: 0,645 · 0,323 · 0,032. Bu da bir dağılım. Üç skora da 10 ekleyip yeniden böl: 0,363 · 0,332 · 0,305. Adayların arasındaki farklar aynı kaldı, paylar neredeyse eşitlendi. Softmax'ta ise 12,0 · 11,0 · 10,1 yine 0,659 · 0,242 · 0,099 verir, çünkü her üstel aynı e¹⁰ çarpanını kazanır ve çarpan bölmede sadeleşir.

Neden ikinci davranışı isteyelim? Bir logit, birçok küçük katkının toplamıdır. Bütün adaylara aynı puanı ekleyen bir ipucu hiçbirini kayırmaz, payları da oynatmamalı. Tek bir adaya 1 puan ekleyen ipucu ise, skorlar nerede olursa olsun, o adayın ötekilere oranını aynı katla büyütmeli. Eşit artışları eşit katlara çeviren sürekli işlev üsteldir. Tabanı e seçince 1 puanın karşılığı 2,718 kattır; başka bir taban seçmek, bütün logit'leri ortak bir sayıyla çarpmakla aynı şeydir.

Demek ki tek bir logit'in mutlak değeri hiçbir şey söylemez; anlamlı olan logit'ler arasındaki farklardır. Gerçeklemeler bundan yararlanır: e¹⁰⁰⁰ bilgisayarın tutamayacağı kadar büyük olduğu için önce en büyük logit'i hepsinden çıkarır, sonra üstel alırlar. Paylar değişmez.

Sıcaklık da farklar üzerinde çalışır. Şekil 2'de logit'leri 0,5'e bölmek farkları ikiye katlıyor ve birinci adayın ikinciye oranını 2,72'den 7,39'a çıkarıyor; 2'ye bölmek farkları yarıya indiriyor. 65\. makaledeki sıcaklık ölçeklemede tek bir sayının yetmesi ise bu hesaptan çıkmaz, ölçümle bulundu: Guo ve arkadaşlarının denediği, her sınıfa ayrı çarpan tanıyan yöntem de neredeyse aynı tek çarpana vardı.

Üstele başka bir yoldan da varılır. Sonuçların 1, 2 ve 3 olduğunu, ortalamanın 2,5 çıkması gerektiğini bil; başka hiçbir şey bilme. 0,25 · 0 · 0,75 bu koşulu sağlar ama kimsenin söylemediği bir şeyi ekler: 2 hiç gelmez. Koşulu sağlayanlar içinde en yayvanı, yani **en az ek varsayım yapanı** 0,116 · 0,268 · 0,616'dır (kendi hesabımız). Komşu payların oranı iki adımda da 2,30; bu yine üstel biçimdir. Adam Berger, Stephen Della Pietra ve Vincent Della Pietra'nın 1996 tarihli çalışması ilkeyi dil işlemeye uyguladı ve koşullar veriden alındığında bu dağılımın, aynı biçimdeki dağılımlar arasında veriyi en olası kılanla çakıştığını gösterdi.

Üstel ile logaritma yan yana gelince eğitim de sadeleşir. Doğru token birinciyse kayıp, −z₁ artı üstellerin toplamının logaritmasıdır; z₁ onun logit'i. İlk parçanın z₁'e göre türevi −1, ikincisininki birinci adayın payıdır. Kaybın logit'lere göre türevi böylece şuna iner: **tahmin edilen olasılık eksi gözlenen değer.** Gözlenen değer gelen token için 1, ötekiler için 0'dır. Yukarıdaki üç adayda birinci logit'in gradyanı 0,659 − 1 = −0,341, ikincininki 0,242, üçüncününki 0,099. Üç sayının toplamı sıfır: birine verilen pay ötekilerden alınır.

Model her örnekte yalnız 0 ya da 1 görür, yine de 0,7 gibi bir payı öğrenir. Paranın on atışında tura logit'ine gelen itmeleri topla: yedi kez p − 1, üç kez p, toplam 10p − 7. Bu toplam p = 0,7'de sıfırlanır ve itmeler birbirini götürür. Kareyle eğitseydik en büyük yanılgıda itme sönerdi: doğru token'ın payı 0,01 iken gradyan −0,99 yerine −0,0196 olur, elli kat zayıf.

2\. makalede gradyan inişini "hatayı azaltacak yönde it" diye kurmuştuk. Buradaki hata, modelin verdiği olasılık ile gerçekte olanın farkıdır.

## Dağılımı okumanın iki ayrı yolu

Elinde bir dağılım varken sorabileceğin iki ayrı soru var ve ikisi farklı cevap verebilir: "en olası sonuç hangisi" ve "bu dağılımdan çekilen tipik bir sonuç neye benzer".

Turası 0,7 olan parayı on kez at. En olası tek dizi on turadır, çünkü her atışta tura daha olasıdır. Olasılığı 0,7¹⁰ = 0,028; on atışı yüz kez yinelesen yaklaşık 97'sinde en az bir yazı görürsün. Yedi turalı belirli bir dizi on turadan daha az olasıdır (0,0022), ama öyle 120 dizi var ve toplamları 0,267 eder. Bir dağılımın en yüksek olasılıklı sonucuna **mod** denir; mod, tipik bir örnek olmak zorunda değildir. Tek adımda bir adayın payı 0,9 ise ikisi çakışır. Adım sayısı arttıkça ayrılırlar.

Metin çok adımlıdır. Yirmi token'lık bir dizi üretirken her adımda en olası adayın payının 0,4 olduğunu varsayalım. Hep onu seçerek kurulan dizinin olasılığı 0,4²⁰, yani yaklaşık 1,1 × 10⁻⁸: çekilişlerin yüz milyonda birinde çıkar. (Bu küçük hesap açıklama amaçlı; gerçek bir modelde adım olasılıkları eşit değildir.) 10\. makalede Ari Holtzman ve arkadaşlarının ölçümünde bunun izi vardı: her adımda en olasıyı seçerek üretilen metin tekrara düşüyordu ve perplexity'si 1,50'ydi, insan metnininki 12,38. Olasılıklara göre, hiç kesmeden çekilen metninki ise 22,73, insanınkinin de üstünde.

Bu son fazlalığı John Hewitt, Christopher Manning ve Percy Liang'ın EMNLP 2022 bulgularında yayımlanan çalışması kayba bağlıyor. Kayıp, gerçekleşen token'a sıfıra yakın pay verilmesini çok ağır cezalandırır; model de olmayacak adaylara küçük bir pay bırakarak kendini korur. Eğitimde işe yarayan bu pay, üretimde arada bir yanlış token'ın çekilmesine yol açar. Bu okumaya göre 10\. makaledeki top-k ve çekirdek örnekleme, kuyruğu keserek o payı geri alır.

En olası diziyi bulmak, modelin en olası saydığı cevabı bulmak da değildir. Model "Ankara" cevabını üç ayrı cümleyle 0,15'er, "İstanbul"u tek cümleyle 0,20 olasılıkla yazıyor olsun. En olası dizi İstanbul der; cevapların toplamına bakarsan Ankara 0,45 ile öndedir. 36\. makalede ışın araması büyüdükçe başarının düşmesi, oylamanınkinin yükselmesi bu ayrımla açıklanıyordu.

Dağılımın biçimini değiştirmek her ölçütte iz bırakmaz. Matthew Renze ve Erhan Guven'in EMNLP 2024 bulgularında yayımlanan çalışması, dokuz modelin çoktan seçmeli sorulardaki doğruluğunda sıcaklık 0,0 ile 1,0 arasındayken **istatistiksel olarak anlamlı** bir fark bulmadı. Aralığın 1,6'ya uzatıldığı tek modelde ise doğruluk 1,0'dan sonra düştü ve 1,6 dolayında sıfıra indi.

## Kestirim ile gerçeğin arası

Bir model bir soruyu 200 denemede 20 kez çözdü. On deneme hakkı olsa en az birinde çözme olasılığı kaç? 33\. makalede formülü kurmuştuk: tek denemede çözme olasılığı p ise 1 − (1 − p)ᵏ. p için 0,1, k için 10 koyunca 0,6513 çıkıyor. Ama orada p **verilmiş** bir olasılıktı ve formül doğrudur. Buradaki 0,1 ölçüldü; aynı modelle 200 deneme daha yapsan 17 ya da 24 başarı sayabilirdin.

Ölçülen oranı formüle koymak bir **tahmincidir** (estimator), yani her örneklemden bir sayı çıkaran hesap kuralı; burada tahmin eden model değil, formül. Mark Chen ve arkadaşlarının Codex çalışması başka bir kural kullanıyor: 200 denemeden 10 tanesini seçmenin bütün yolları içinde, hiç doğru içermeyenlerin oranını 1'den çıkar. Aynı 20 başarıdan bu kez 0,6602 çıkıyor.

![İki tahmincinin aynı örneklemde verdiği sayıları karşılaştıran bir tablo. Üstte kurulum yazılıdır: toplam deneme sayısı 200, doğru sayısı 20, yani gözlenen oran 0,1. Sütunlar deneme sayısı k, yerine koyma hesabı ve yansız tahminci. Satırlar: k eşittir 1 için 0,1000 ve 0,1000; k eşittir 5 için 0,4095 ve 0,4128; k eşittir 10 için 0,6513 ve 0,6602; k eşittir 50 için 0,9948 ve 0,9977. Altta iki kayıt vardır: birincisi, iki sütun k eşittir 1'de çakışır ve arada ayrışır; ikincisi, fark yuvarlama değil tanım farkıdır, çünkü yerine koyma hesabı gözlenen oranı gerçek olasılık sayar. En altta sayıların kaynağın kurulumundan elle hesaplandığı yazılıdır.](assets/iki-tahminci.svg "Şekil 3 — Aynı örneklem, iki ayrı sayı")

Şekil 3 iki kuralı dört ayrı k için yan yana koyuyor; "yansız tahminci" sütunu Codex kuralıdır. k 50'de fark silinmiş gibi görünür; hiç çözememe olasılıklarına bakarsan (0,0052 ile 0,0023) biri öbürünün iki katından fazladır.

Bu tablo hangi kuralın haklı olduğunu söylemez. p gerçekten 0,1 ise doğru cevap 0,6513'tür ve yerine koyma bu örneklemde onu tutturmuştur. Bir kuralı yargılamak için bütün olası örneklemlerdeki ortalamasına, yani beklentisine bakmak gerekir. p 0,1 iken 200 denemede 0, 1, 2 ve daha çok başarı çıkma olasılıklarıyla ağırlıklandırınca yerine koymanın beklentisi 0,6426, Codex kuralınınki 0,6513 oluyor (kendi hesabımız). Aynı deney sonsuz kez tekrarlansaydı ortalamada doğru değeri verecek tahminciye yansız denir; ortalamada kaçırılan pay **yanlılıktır** (bias). Yerine koyma, kapsamayı ortalamada olduğundan düşük gösterir.

2\. makalede oynaklıkla birlikte andığımız yanlılık budur. İngilizcesi aynı olan öbür ikisiyle karışmasın: 3\. makaledeki **sapma** bir nöronun sabit terimi, 45 ve 73'teki yanlılık hakem modelin konum ya da uzunluk kayırmasıydı.

200 denemede bu yanlılık küçük: 0,0087. Aynı modeli soru başına 10 denemeyle ölçersen yerine koymanın beklentisi 0,494'e iner. Ölçümlerin 0,349'unda hiç başarı çıkmaz ve kural 0 der; ortalamanın tutması için kalan 0,651'in hepsinde 1 demesi gerekirdi, oysa tek başarıda 0,651 der. Model değişmedi, deneme sayısı değişti. Daha çok soruyu ortalamak sonucun oynamasını azaltır, yanlılığı azaltmaz; soru başına daha çok deneme ikisini de azaltır. İki modelin kapsama puanını karşılaştırmadan önce soru başına deneme sayısı ve hesap kuralı aynı mı, ona bak.

Dağılım, beklenti ve kestirim farklı biçimde yanıltır. Dağılım gerçeğe uymayabilir, beklenti tek bir koşuda gerçekleşmeyebilir, kestirim ise örnekler doğru dağılımdan gelse bile sistematik biçimde sapabilir.

## Kaynakça

- Bishop, C. M. (2006). *Pattern Recognition and Machine Learning*. Springer; beklenti 1.2.2 (s. 19), karesel hatanın en büyük olabilirlikten türetilişi 1.2.5 (s. 29), softmax'ta kaybın ağırlıklara göre türevi 4.3.4 (s. 209). [Bağlantı](https://www.microsoft.com/en-us/research/publication/pattern-recognition-machine-learning/)
- Guo, C., Pleiss, G., Sun, Y. & Weinberger, K. Q. (2017). *On Calibration of Modern Neural Networks*. ICML 2017. [Bağlantı](https://proceedings.mlr.press/v70/guo17a.html)
- Jurafsky, D. & Martin, J. H. (2026). *N-gram Language Models*, bölüm 3 (yumuşatma 3.6). *Speech and Language Processing*, 3. baskı taslağı, 19 Ağustos 2026. [Bağlantı](https://web.stanford.edu/~jurafsky/slp3/)
- Berger, A. L., Della Pietra, S. A. & Della Pietra, V. J. (1996). *A Maximum Entropy Approach to Natural Language Processing*. Computational Linguistics 22(1), 39–71. [Bağlantı](https://aclanthology.org/J96-1002/)
- Holtzman, A., Buys, J., Du, L., Forbes, M. & Choi, Y. (2020). *The Curious Case of Neural Text Degeneration*. ICLR 2020. [Bağlantı](https://openreview.net/forum?id=rygGQyrFvH)
- Hewitt, J., Manning, C. D. & Liang, P. (2022). *Truncation Sampling as Language Model Desmoothing*. EMNLP 2022 Findings. [Bağlantı](https://aclanthology.org/2022.findings-emnlp.249/)
- Renze, M. & Guven, E. (2024). *The Effect of Sampling Temperature on Problem Solving in Large Language Models*. EMNLP 2024 Findings. [Bağlantı](https://aclanthology.org/2024.findings-emnlp.432/)
- Chen, M., Tworek, J., Jun, H., Yuan, Q., Pinto, H. P. de O. ve ark. (2021). *Evaluating Large Language Models Trained on Code*. OpenAI teknik raporu (hakemli değil). [Bağlantı](https://arxiv.org/abs/2107.03374)
