---
article_id: article_51824a21-d8fe-4db1-bd4a-5b79e21f721d
title: "Veriden Öğrenmek: Model, Parametre ve Kayıp"
slug: veriden-ogrenmek-model-parametre-ve-kayip
category: foundations
level: beginner
reading_order: 2
summary: "Üç evin fiyatından yola çıkarak bir modelin ayarlanabilir sayılarının neye bakılarak ve nasıl değiştirildiğini elle hesaplar; adım fazla büyürse ne olduğunu ve eldeki örneklerde iyi görünen modele neden hemen güvenilmeyeceğini gösterir."
tags:
  - parametre
  - kayip-fonksiyonu
  - gradyan-inisi
  - genelleme
  - asiri-ogrenme
content_hash: sha256:d7ad8b41d6465aada9a15eeb60a5fd2620038cd5f5d18bc7d7ca3f7014145980
classification_version: 1
classification_batch: 0
revised_at: "2026-12-23"
revision_note: "Üç evde kalan 0,119 hatanın veriden değil modelin katılığından geldiği düzeltildi; rastgele örnekli inişin sayıları ve test hatasının tabanı yeniden hesaplandı."
---
## Düğmeleri kim çeviriyor?

Elinde üç evin büyüklüğü ve satış fiyatı var, dördüncü evin fiyatını kestirmek istiyorsun. "Fiyat, büyüklüğün w katıdır" diye bir kural yazabilirsin, ama kural w'nin kaç olduğunu söylemez; onu üç eve bakarak bulman gerekir.

Veriden öğrenmek bu aramadır. Model, içinde ayarlanabilir sayılar taşıyan bir fonksiyondur; öğrenmek de bu sayıları örneklere bakarak ayarlamaktır. Fonksiyonun biçimini tasarımcı seçer, sayıları veri seçer.

Peki bu düğmeleri kim çeviriyor, neye göre çeviriyor, ne zaman durmaya karar veriyor? Cevabın üç parçası var: ayarın ne kadar yanlış olduğunu tek sayıyla söyleyen kayıp fonksiyonu, o sayıyı adım adım küçülten gradyan inişi ve bulunan ayarın yeni örneklerde de işe yaraması demek olan genelleme. Bir dil modelinin internet ölçeğindeki eğitimi de, telefonundaki minik bir sınıflandırıcının eğitimi de, birazdan üç ev üzerinde elle çalıştıracağımız döngüyle yapılır.

## Tek düğmeli bir model

Üç evin büyüklüğünü 100 metrekare biriminde, fiyatını milyon lira biriminde yazalım:

| büyüklük (100 m²) | fiyat (milyon TL) |
|---|---|
| 1 | 2 |
| 2 | 4 |
| 3 | 7 |

Modelimiz fiyat = w × büyüklük olsun: her 100 metrekareye aynı bedeli biçen tek bir orantı. Sabit bir terim de ekleyebilirdik, model üç eve daha iyi de uyardı. Eklemiyoruz, çünkü çevrilecek tek bir düğme kalınca mekanizmanın tamamını elle izleyebiliriz.

O düğmenin adı **parametre** (parameter). Girdiyle çarpılan parametreye **ağırlık** (weight) da denir; bizim w'miz böyle bir sayı. Eklemediğimiz sabit terim de bir parametre olurdu, ama ağırlık olmazdı. Gündelik kullanımda bu ayrım gevşer ve bir modelin bütün parametrelerine ağırlık dendiği olur. Modern bir dil modelinin adındaki "7 milyar parametre", eğitimin ayarlamasına izin verilen sayıların adedidir. Bizde bu sayı 1.

Model burada bir ilişkiyi "anlamıyor". Emlak piyasası hakkında bir kanaati yok; eğitim, birazdan tanımlayacağımız tek bir sayıyı küçültmek için w'yi oynatır, o kadar. "Anlama", ortaya çıkan sayılara bizim yüklediğimiz bir yorumdur.

## Yanlışlığı tek sayıya indirgemek

w'yi hangi yöne çevireceğimizi bilmek için önce "bu ayar ne kadar kötü?" sorusuna bir sayıyla cevap vermeliyiz. Akla ilk gelen yol, her evde tahminle gerçek fiyatın farkını alıp farkları toplamak. Ama artılar eksileri götürür: w = 13/6 iken farklar +0,167, +0,333 ve −0,5 olur. Hiçbir ev tutmamıştır, toplam yine de sıfırdır. Farkın karesini almak bu sorunu çözer, çünkü kare işareti siler. Adrien-Marie Legendre 1805'te, birbirini tutmayan ölçümlerden tek bir cevap çıkarmak için bu yolu önermiş ve yönteme en küçük kareler adını vermişti.

Bir ayarın yanlışlığını tek sayıya indiren böyle bir tanıma **kayıp fonksiyonu** (loss function), verdiği sayıya kısaca **kayıp** diyoruz. Bizimkinin tarifi şu: her örnek için modelin tahmini ile gerçek değer arasındaki farkı al, karesini al, bütün örneklerin ortalamasını al. Bu ölçüye ortalama karesel hata (mean squared error) denir. Üç evimiz için sembolle:

L(w) = (1/3) × [ (w×1 − 2)² + (w×2 − 4)² + (w×3 − 7)² ]

Sayı koyalım. w = 0 iken model her eve "sıfır lira" der; hatalar −2, −4, −7; kareleri 4, 16, 49; toplam 69; üçe bölünce **L(0) = 23**. w = 2 iken tahminler 2, 4, 6 olur; ilk iki ev tam tutar, üçüncüsünde 1 birim şaşarız; kayıp (0 + 0 + 1)/3 ≈ 0,333. w = 3 iken tahminler 3, 6, 9; hatalar 1, 2, 2; kayıp 9/3 = 3. Kayıp önce düştü, sonra yükseldi. Arada tek bir dip olduğunu formülün kendisi söyler. Kareleri açıp toplarsan şu çıkar:

L(w) = (14w² − 62w + 69) / 3

Buradaki 14, büyüklüklerin kareleri toplamıdır (1 + 4 + 9). 62, büyüklük × fiyat çarpımlarının toplamının iki katıdır: 2 × (2 + 8 + 21). w²'nin önündeki sayı artı olduğu için eğri iki yana doğru yükselen, tek dipli bir çanaktır.

Dipte kayıp sıfır mı? w = 2 ilk iki evi tam tutturur ama üçüncüsünü kaçırır. Üçüncüyü tam tutturan w = 7/3 ise ilk ikisini şaşırır; kaybı 0,185'tir, daha düşük ama yine sıfır değil. Üç nokta tek bir doğru üzerinde durmadığı için hiçbir ayar hepsini birden yakalayamaz. En düşük kayıp w* = 31/14 ≈ 2,214'te çıkar ve 0,119'dur. Kalan bu pay modelimizin katılığının izi: tek bir orantı üç evi birden tutturamıyor, daha esnek bir eğri tutturabilirdi.

31/14'ü hiçbir şey öğrenmeden, doğrudan bulduk: aw² + bw + c biçimindeki bir çanağın dibi w = −b/(2a) noktasındadır, bizde 62/28. O hâlde neden bir öğrenme algoritması kuruyoruz? Çünkü bu formül, kayıp karesel olduğu ve parametre tahmine yalnız çarpan olarak girdiği için var. Bir sinir ağında (neural network) bir parametrenin sonucu öbürünün girdisi olur; kayıp böyle düzgün açılmaz ve hazır bir formül kalmaz. Formülün bulunduğu modellerde bile parametre sayısı büyüdükçe çözümün hesabı hızla pahalanır. Geriye adım adım iyileştirmek kalıyor.

Karesini almak doğa yasası değil, bir seçim. Kare, büyük hataları orantısız cezalandırır: 10 birimlik hata, 1 birimlik hatanın 100 katına mal olur. Bu yüzden öbürlerine hiç benzemeyen tek bir örnek (aykırı örnek), w'yi kendine doğru çekebilir. Farkın karesi yerine mutlak değerini alsaydık bu çekiş zayıflardı. Kareyi savunmanın bir yolu, gürültü hakkında bir varsayım yapmaktır. Simon Prince'in ders kitabındaki türetmeye göre, ölçümlerin gerçek değerin iki yanına eşit dağıldığını, küçük sapmaların sık, büyüklerin çok seyrek olduğunu varsayarsan (normal dağılım), eldeki ölçümleri en olası kılan ayarı aramak ortalama karesel hatayı küçültmekle aynı şeye gelir. Farklı varsayımlar farklı kayıplar doğurur; hangi kaybı seçtiğin, modelin neyi önemseyeceğine dair bir karardır.

## Sisli vadide yokuş aşağı

Tek düğmede w'nin bütün değerlerini deneyip çanağı baştan sona çizebiliriz. Düğme çoğalınca bu yol kapanır: her düğme için 100 değer denesek iki düğmede 10.000, on düğmede 10²⁰ kayıp hesabı gerekir. Manzaranın tamamını görmeden, yalnız durduğu noktadaki bilgiyle ilerleyen bir yönteme ihtiyacımız var.

Yoğun sis basmış bir vadide dibe inmeye çalıştığını düşün. Manzarayı göremiyorsun ama ayağının altındaki eğimi hissedebiliyorsun; eğimin aşağı gösterdiği yöne bir adım atar, sonra tekrar yoklarsın. **Gradyan inişi** (gradient descent) bunun hesap hâlidir: bulunduğun noktada eğimi ölç, eğimin ters yönüne küçük bir adım at, tekrarla. Tek düğmede eğim tek bir sayıdır. Çok düğmede her düğmenin kendi eğimi olur; hepsinin birlikte oluşturduğu listeye gradyan denir.

"Ayağın altındaki eğim"in matematikteki adı türevdir (derivative): w'yi çok az oynattığında kaybın ne kadar ve hangi yönde değiştiğini söyleyen sayı. Türev bilmiyorsan bile bu sayıyı kendin ölçebilirsin. w = 0'da kayıp 23 idi. w'yi 0,001 artır ve kaybı yeniden hesapla: (1/3) × [(0,001 − 2)² + (0,002 − 4)² + (0,003 − 7)²] ≈ 22,97934. Kayıp 0,02066 azaldı; bunu adımın boyuna, 0,001'e bölünce eğim yaklaşık −20,66 çıkıyor. Yokladığın adımı küçülttükçe sonuç −20,667'ye yaklaşır; türev bu sınır değerdir. Türev kuralları aynı sayıyı, açtığımız L(w) formülünden her w için birden verir: dL/dw = (2/3) × (14w − 31). Dipte eğim sıfırdır; 14w = 31 yazınca yine 31/14 çıkar.

w = 0'da eğim **−20,667**. İşareti negatif, yani w'yi artırırsan kayıp azalır; öyleyse w'yi artır. Ne kadar? Adımın uzunluğunu belirleyen çarpana **öğrenme oranı** (learning rate) diyoruz ve α ile gösteriyoruz. Güncelleme kuralı önce sözle: yeni w, eski w eksi öğrenme oranı çarpı eğim. Sembolle: w ← w − α × (dL/dw).

α = 0,05 seçelim ve w = 0'dan başlayalım. İlk adım: 0 − 0,05 × (−20,667) = 1,033. Şekil 1 bu ilk turu gösteriyor.

![Bir öğrenme turu. Veri kutusu üç evi taşır. Büyüklükler 1, 2, 3 modele girer; w = 0 olan model 0, 0, 0 tahminlerini verir. Gerçek fiyatlar 2, 4, 7 ayrı bir okla doğrudan kayıp kutusuna gelir. Kayıp 23 çıkar. Eğim, eksi 20,667, güncelleme kutusuna gider; gradyan inişi yeni w'yi 1,033 yapar ve ok modele geri döner](assets/ogrenme-dongusu.svg "Şekil 1 — Öğrenme döngüsü")

Turu yineledikçe w, kayıp ve eğim şöyle ilerliyor:

| adım | w | kayıp | eğim |
|---|---|---|---|
| 0 | 0,000 | 23,000 | −20,667 |
| 1 | 1,033 | 6,627 | −11,022 |
| 2 | 1,584 | 1,970 | −5,879 |
| 3 | 1,878 | 0,646 | −3,135 |
| 4 | 2,035 | 0,269 | −1,672 |
| 12 | 2,213 | 0,119 | −0,011 |

Eğim kendiliğinden küçülüyor: −20,667'den −0,011'e. Kimse algoritmaya "dibe yaklaşınca yavaşla" demedi; dibe yaklaştıkça eğim sıfıra yaklaştığı için adımlar da kısalıyor. Algoritmanın freni kendi içinde. Bu freni karesel kayıp sağlıyor: farkın mutlak değerini alsaydık eğim, w = 2'ye gelene kadar hep −2 kalırdı.

On iki adım sonra 2,213'teyiz, 2,2143'e çok yakın ama tam üstünde değil. Bu öğrenme oranıyla her adım, dibe kalan uzaklığın yarısından biraz azını kapatıyor; uzaklık durmadan küçülüyor, sıfır olmuyor. Pratikte "yeterince yakın" bir yerde durursun. Şekil 2 ilk üç adımı eğrinin üstünde gösteriyor.

![Yatay ekseni w, düşey ekseni kayıp olan çanak biçimli eğri. İniş sol yamaçta w = 0 ve kayıp 23'ten başlar; birinci adımda kayıp 6,6'ya, ikinci adımda 2,0'a iner. Üçüncü adımın noktası dibe yakındır. Oklar her adımda kısalır. Eğrinin dibi en iyi w = 2,214 noktasındadır](assets/kayip-inisi.svg "Şekil 2 — Kayıp eğrisinde iniş")

Bizim kaybımız tek dipli bir çanak olduğu için eğimin sıfırlandığı yer aynı zamanda en iyi yerdir. Sinir ağlarında kayıp yüzeyi böyle değil; girintili çıkıntılı, çok sayıda dibi olan bir arazi. Orada vardığın yerin en iyi yer olduğuna dair bir güvence yoktur.

## Öğrenme oranının tavanı

Öğrenme oranını veri seçmez, eğitimi kuran kişi seçer. Stanford'un CS231n ders notları onu sinir ağı eğitiminin en önemli ve en baş ağrıtan ayarları arasında sayar. Küçük seçersen model doğru yöne gider ama çok yavaş ilerler. Büyük seçersen ne olur?

Aynı üç evle, aynı başlangıçtan, yalnızca α'yı 0,25 yapalım. Kayıp 23'ten başlıyor ve şöyle gidiyor: 40,8, sonra 72,4, dördüncü adımda 228,7, sekizinci adımda 2.283,1, on ikinci adımda **22.803,7**. Şekil 3'te görüldüğü gibi model hedefin üstünden atlıyor, karşı yamaca daha yükseğe düşüyor, orada eğim daha büyük olduğu için daha da uzun bir adımla geri atlıyor.

![Şekil 2'deki çanak, bu kez öğrenme oranı 0,25 ile. Sol yamaçta kayıp 23'ten başlayan ilk adım dibin üstünden atlayıp sağ yamaçta 40,8'e düşer. İkinci adım sol yamaçta 72,4'e, üçüncü adım sağ yamaçta 128,7'ye çıkar. Her ok bir öncekinden uzundur ve en iyi w = 2,214'ten daha uzağa varır](assets/buyuk-adim.svg "Şekil 3 — Fazla büyük adım")

Patlama sürerse sayılar bilgisayarın yazabileceği aralıktan taşar ve eğitim kaydında kayıp yerine NaN ("sayı değil") görünür. Gerçek bir eğitimde NaN'ın başka nedenleri de vardır, ama ilk bakılacak yerlerden biri öğrenme oranıdır.

α = 0,05 ile kayıp düzenli azalıyordu, α = 0,25 ile büyüyor; oysa adımın yönü iki durumda da aynı hesaptan geliyor. Bozulan yön değil, uzunluk. Her adım seni hedefe doğru götürür ama ne kadar götürdüğünü α belirler; α fazla büyükse hedefi geçip öte tarafa, üstelik başladığından daha uzağa düşersin.

Sınırın nerede olduğunu üç evde tam olarak görebiliriz, çünkü eğim uzaklıkla orantılı. Az önceki formülü dağıtınca eğim 9,333 × w − 20,667 olur; dipte (w* ≈ 2,214) sıfırdır ve dipten her bir birim uzaklaştıkça 9,333 artar. Bu 9,333 çanağın dikliğidir: w değiştikçe eğimin ne hızla değiştiğini söyler. Güncelleme adımı eğimin α katını çıkardığına göre, dibe olan uzaklığın α × 9,333 katını siler. Geriye kalan uzaklık, öncekinin (1 − α × 9,333) katıdır. Beş farklı α için bu çarpan ve 50 adımlık denemenin sonucu şöyle (yakınsamak hedefe giderek yaklaşmak, ıraksamak giderek uzaklaşmaktır):

| öğrenme oranı α | uzaklık çarpanı | sonuç |
|---|---|---|
| 0,05 | 0,533 | düzgün yakınsar |
| 0,10 | 0,067 | çok hızlı yakınsar |
| 0,20 | −0,867 | yakınsar ama salınarak |
| 0,2143 | −1,000 | kıl payı ıraksar |
| 0,25 | −1,333 | patlar |

Çarpan pozitifse w hedefe hep aynı taraftan yaklaşır; negatifse hedefin üstünden atlayıp öbür tarafa geçer. Atladığı yerdeki uzaklık başlangıçtakinden küçükse yine de yakınsar (0,20 satırı), büyükse her atlayışta biraz daha uzağa düşer (0,25 satırı). Sınır, çarpanın tam −1 olduğu yerdir: α × 9,333 = 2, yani **α = 2 / 9,333 = 3/14 ≈ 0,214**. Eğitim ancak bunun altında yakınsar. Tam 3/14'te w iki nokta arasında gidip gelir ve kayıp hep 23 kalır; tablodaki 0,2143 ise 3/14'ün kıl payı üstünde olduğu için çok yavaş uzaklaşır.

Burada iki tür sayı var. **Parametre**, veriden öğrenilen sayıdır: bizim w'miz. **Hiperparametre** (hyperparameter), öğrenmenin kendisini ayarlayan ve bu döngüyle öğrenilmeyen sayıdır: bizim α'mız.

α'yı sen seçersin, ama eşik verinin kendisine bağlı: çanağın dikliği 9,333 = (2/3) × 14 idi ve 14, ev büyüklüklerinin kareleri toplamıydı. Girdilerin ölçeği değişirse eşik de değişir; aynı öğrenme oranının her problemde çalışmamasının sebebi budur. Büyüklüğü 100 metrekare yerine metrekareyle yazsaydık 14'ün yerine 140.000 gelir, tavan on bin kat küçülürdü. Modelin iki girdisi çok farklı ölçekteyse tavanı büyük olanı koyar, küçük olanın düğmesi o minik adımla neredeyse yerinde sayar; pratikte girdiler bu yüzden benzer ölçeklere getirilir.

Büyük modellerde bu tavanı kapalı bir formülle hesaplayamazsın; arazinin dikliği yerden yere değiştiği için tavan eğitim boyunca aynı da kalmaz. İnsanlar bu yüzden öğrenme oranını deneyerek arar. Fazla uzun adımın neden patladığı ise orada da üç evdekiyle aynıdır.

## Üç örnek değil üç milyar

Şimdiye kadar her adımda üç evin üçüne birden baktık. Eğitim verisi üç milyar örnekse tek bir adım atmak için üç milyar tahmin yapıp üç milyar hata hesaplamak gerekir.

Çözüm, her adımda verinin tamamı yerine rastgele seçilmiş küçük bir parçasına bakmaktır. Bu parça tek bir örnek bile olabilir; pratikte onlarca ya da yüzlerce örneklik "mini yığınlar" (mini-batch) yaygındır. Yönteme **stokastik gradyan inişi** (stochastic gradient descent, SGD) denir; stokastik, rastgeleliğe dayanan demek. Küçük parçadan hesaplanan eğim gürültülüdür ama ortalamada doğrudur. w = 0'da evlerin tek tek eğimleri −4, −16 ve −42'dir; ortalamaları −20,667, yani üç eve birden bakınca bulduğumuz sayı.

Kazancı ve bedeli üç evde denedik. α yine 0,05, ama her adımda rastgele seçilen tek bir eve bakıyoruz. Böyle üç adım, üç eve birden bakan tek bir adımla aynı hesabı ister. O tek adım kaybı 6,627'ye indirmişti. Tek evli üç adımda 27 olası seçim var; 23'ü kaybı bunun altına indiriyor, çünkü aynı hesapla w'yi bir kez yerine üç kez düzeltmiş oluyoruz. Bedeli, sonucun şansa bağlı kalması: üç adımda da birinci ev çıkarsa kayıp 13,2'de kalıyor. Koşu uzayınca ikinci bir bedel görünüyor. w bir yere oturmuyor, 2,00 ile 2,33 arasında oynayıp duruyor, çünkü ilk iki ev onu 2'ye, üçüncüsü 7/3'e çekiyor.

Bu oynamayı söndürmek için adımı zamanla küçültürsün, ama yol tükenecek kadar hızlı değil. k. adımda α = 0,05/k² kullanırsan bütün adımların toplamı 0,083'ü geçmez; üç eve birden baksan bile w 1,35'te takılır, çünkü kalan adımlar dibe varmaya yetmez. α = 0,15/k ise daha yavaş azalır: toplamı sınırsız büyüdüğü için gidecek yol hiç tükenmez, tek tek adımlar küçüldüğü için de oynama söner. Denememizde 3.000 rastgele adım sonunda w, en iyi değere tipik olarak 0,002 kadar yakındı. Herbert Robbins ve Sutton Monro, yaklaşmayı güvenceye alan koşulu 1951'de verdi: adımların toplamı sonsuz, karelerinin toplamı sonlu olsun. Onların problemi, rastgele hatayla ölçülebilen bir fonksiyonun sıfır olduğu yeri bulmaktı. Bizde o fonksiyon eğimdir, sıfır olduğu yer de çanağın dibi. Büyük modellerin eğitiminde öğrenme oranını sona doğru küçültmenin sezgisi buradan gelir; küçültmenin biçimi ve hızı ise deneyle seçilir.

## Döngünün tamamı

Artık Şekil 1'deki her kutunun içini biliyoruz. Veri modele girer; model mevcut parametreleriyle bir tahmin üretir; kayıp fonksiyonu, tahminle gerçeği karşılaştırıp yanlışlığı tek bir sayıya indirger; güncelleme adımı, her parametrenin bu sayıyı ne yönde etkilediğini hesaplar ve parametreleri kaybı azaltacak yönde küçük bir miktar oynatır. Sonra baştan.

Bu döngü, bu serinin geri kalanında karşına çıkacak her modelin eğitiminin iskeletidir. Değişen şey kutuların içeriği olacak: veri üç ev yerine trilyonlarca kelime parçası, model tek bir çarpma yerine katmanlar hâlinde yüz milyarlarca sayı, kayıp ise ev fiyatı hatası yerine "bir sonraki kelimeyi ne kadar iyi tahmin ettin" ölçüsü. Döngünün şekli değişmeyecek.

## Ezberleyen öğrenci

Buraya kadar tek bir amacımız vardı: kaybı küçültmek. Ama küçülttüğümüz, elimizdeki evlerin kaybıydı. Oysa modelin asıl işi, henüz görmediği evlerin fiyatını kestirmek. Bir modelin eğitimde görmediği girdilerde de doğru çalışmasına **genelleme** (generalization) denir.

İkisi birbirinden ayrılabilir. Geçen yılın sınav kâğıdını cevaplarıyla birlikte ezberleyen öğrenci, geçen yılın sınavında tam not alır, bu yılkinde çakar. Öğrencinin niyeti, tembelliği, paniği vardır; modelin hiçbiri yoktur. Buradaki "ezber", parametrelerin eldeki örnekleri tek tek yeniden üretecek biçimde seçilmesi demektir. Bu yüzden modelde ezberi niyetten değil, ölçülebilir bir imzadan tanırız: eğitim verisindeki hata düşerken, görülmemiş veri üzerindeki hatanın yükselmesi.

Bunu ölçebilmek için veriyi baştan ayırırız. **Eğitim kümesi** üzerinde öğreniriz, kenara koyduğumuz **test kümesi** üzerinde dürüst bir ölçüm alırız. Ölçümün dürüst kalması bir disipline bağlıdır: test kümesine bakıp modelde değişiklik yaparsan, o küme artık test kümesi değildir. Birçok seçenek arasından test notu en iyi olanı seçince, o noktalara şansla iyi uyanı da seçmiş olabilirsin ve not olduğundan iyi görünür. Bu yüzden seçim yaparken tekrar tekrar bakılan küme ayrı tutulur ve doğrulama kümesi (validation set) diye anılır. Test notunun bir sınırı daha var: yalnız yeni örnekler aynı kaynaktan geldiği sürece söz verir. İstanbul evleriyle kurup İstanbul evleriyle sınadığın bir modelin Ankara'da ne yapacağını bu not söylemez.

Ezberi sayılarla görelim. Christopher Bishop'ın ders kitabındaki ünlü örneği kendi verimizle kurduk. Gerçek ilişki sin(2πx) eğrisi. 0 ile 1 arasında eşit aralıklı 10 noktada eğrinin değerini alıp üstüne rastgele gürültü ekledik. Gürültünün düzeyi 0,25: her ölçüm, gerçek eğriden tipik olarak bu kadar yukarıda ya da aşağıda (bu tipik uzaklığın adı standart sapma). Bu on eğitim noktasına polinomlar uyduruyoruz: tahmin = w₀ + w₁x + w₂x² + … Derece 1 düz bir doğrudur; derece arttıkça terimler, yani düğmeler çoğalır ve eğri daha çok kıvrılabilir. Düğmeler tahmine yine yalnız çarpan olarak girdiği için en iyi ayarları döngüyle değil, doğrudan formülle hesapladık. Hatayı, ortalama karesel hatanın karekökü olarak ölçüyoruz (böylece fiyat ya da yükseklik gibi orijinal birimlerde okunuyor) ve aynı ölçümü 100 taze test noktasında tekrarlıyoruz:

| polinom derecesi | parametre sayısı | eğitim hatası | test hatası |
|---|---|---|---|
| 0 | 1 | 0,5920 | 0,7400 |
| 1 | 2 | 0,4709 | 0,5563 |
| 3 | 4 | 0,1146 | **0,2754** |
| 6 | 7 | 0,0718 | 0,2773 |
| 9 | 10 | **0,0000** | 0,3462 |

Üstteki iki satırda iki hata da yüksek: düz bir doğru, dalgayı çizemeyecek kadar katı. Buna yetersiz öğrenme (underfitting) denir. Derece 3'te eğri dalganın biçimini yakalıyor ve iki hata birlikte düşüyor.

En alttaki satırda eğitim hatası sıfır, test hatası ise üçüncü dereceninkinden kötü. On nokta on denklem, on katsayı on bilinmeyen demektir; dokuzuncu derece bir polinom, x'leri farklı on noktadan her zaman tam geçer. Noktalar gürültüyü de taşıdığı için eğri ilişkiyi bulmak yerine gürültüyü de kopyalamış olur. Eğitim hatasının sıfırlanması, modelin iyi olduğunun değil, yeterince esnek olduğunun kanıtıdır. Buna **aşırı öğrenme** (overfitting) diyoruz. Şekil 4 bütün dereceleri yan yana koyuyor: esneklik arttıkça eğitim hatası düşmeyi sürdürür, test hatası önce düşer, sonra yükselir.

![Yatay ekseni 0'dan 9'a polinom derecesi, düşey ekseni hata olan ölçülmüş iki çizgi. Derece 0 ile 2 arasında iki hata da yüksektir; bu bölge "çok katı" diye etiketlidir. Derece 3'te ikisi de sert düşer. Test hatası 3 ile 7 arasında 0,28 dolayında, 0,25'teki kesikli gürültü düzeyi çizgisinin biraz üstünde kalır; 8 ve 9'da 0,35'e çıkar ve "gürültüyü kopyalıyor" diye etiketlidir. Eğitim hatası ise 9'da sıfıra iner](assets/asiri-ogrenme.svg "Şekil 4 — Eğitim hatası, test hatası ve aşırı öğrenme")

Tabloyu okurken iki şeye dikkat et. Bu tek bir rastgele çekiliş ve dokuzuncu dereceye şanslı gelmiş. Aynı deneyi 20.000 kez yineledik: dokuzuncu derecenin test hatasının ortancası yaklaşık 0,55, üçüncününki 0,29 çıktı. Derece 3 ile 6'nın farkı ise tek bir ölçümle ayırt edilemeyecek kadar küçük. İkincisi, dereceyi test sütununa bakarak seçersek bu yüz nokta doğrulama kümesine dönüşür; seçtiğimiz eğrinin gerçek notunu hiç bakmadığımız başka noktalar verir.

Aşırı öğrenmenin bir izi de parametrelerin kendisinde görünür. Dokuzuncu derece uyumun katsayıları arasında yaklaşık 29, −394, 2.685, −9.413 ve **16.888** gibi sayılar var. Bu dev katsayılar birbirini eğitim noktalarında tam götürür, aralarda götürmez ve eğri savrulur: son iki eğitim noktası −0,38 ve 0,06 iken eğri aralarında 0,53'e fırlıyor, gerçek eğri orada −0,20. Savrulmayı frenlemenin bir yolu, büyük katsayıyı pahalı yapmaktır. Küçülttüğümüz sayıya küçük bir ceza ekleriz: hataların kareleri toplamı + 10⁻⁶ × katsayıların kareleri toplamı. Bu minik ceza en büyük katsayıyı 16.888'den 32'ye, test hatasını 0,2778'e indiriyor, üstelik tek bir parametre silmeden. Bu fikrin adı düzenlileştirme (regularization).

Baştaki üçüncü sorunun cevabı da burada: ne zaman duracağını eğitim kaybı değil, doğrulama kümesi söyler. Katsayıları sıfırdan başlatan döngü onları adım adım büyütür. Önce dalganın kaba biçimini yakalar; gürültüyü kopyalayan dev katsayılara varması çok daha fazla adım ister. Bu yüzden doğrulama hatası düşmeyi bırakıp yükselmeye başladıysa eğitimi sürdürmek ezberi artırır. O noktada durmaya erken durdurma (early stopping) denir.

Tablodaki en iyi test hatası 0,2754, verideki gürültü 0,25. Bu yakınlık rastlantı değil. 200 metrekarelik iki evden biri 4, öbürü 6 milyona satılmışsa, yalnız büyüklüğe bakan hiçbir fonksiyon ikisine birden uyamaz; en iyisi 5 deyip ikisinde de 1 milyon şaşmaktır. Verinin içinde olmayan bilgiyi hiçbir model çıkaramaz; adil bir paranın hangi yüze geleceğini kusursuz bir model de ancak yarı yarıya bilir. Buna **indirgenemez hata** denir. Üç evde kalan 0,119 böyle bir hata değildi, daha esnek bir model onu silebilirdi. Çok sayıda yeni noktanın ortalamasında test hatası bu gürültü tabanının altına inemez. Yüz noktalık tek bir ölçüm ise şansla biraz altına düşebilir; aynı noktalarda gerçek eğrinin kendisi 0,245 alıyor.

Stuart Geman, Elie Bienenstock ve René Doursat 1992 tarihli incelemelerinde bu ayrımı sinir ağlarına taşıdı. Karesel kayıpta, eğitim verisi yeniden yeniden çekilseydi göreceğimiz ortalama test hatası üç parçaya ayrılır: modelin fazla katı olmasından gelen yanlılık, eldeki örneklere fazla bağlı kalmasından gelen oynaklık ve indirgenemez gürültü. Yazarlar, oynaklığı bastırmak için gereken veri gerçekçi olmayacak kadar çok olduğundan genel amaçlı sinir ağlarının zor problemlerde yetersiz kalacağını da öngörmüştü. Ayrım yerinde duruyor, bu beklenti tutmadı.

### İleri okuma notu: çift iniş

Şekil 4'teki yükseliş, model veriyi tam ezberleyecek kadar esnek olana dek sürer. Sonrası farklı olabilir. Mikhail Belkin, Daniel Hsu, Siyuan Ma ve Soumik Mandal'ın 2019'daki çalışması, model kapasitesi bu noktanın ötesine taşınınca test hatasının yeniden düşmeye başlayabildiğini gösterdi; bu desene "çift iniş" (double descent) adı verildi. Buna karşılık Alicia Curth, Alan Jeffares ve Mihaela van der Schaar'ın 2023'teki çalışması, klasik yöntemlerde gözlenen çift inişin büyük ölçüde yatay eksende neyin sayıldığına bağlı bir görüntü olduğunu savunuyor. Tartışma açık; 9\. makalede ölçek yasalarını konuşurken ona döneceğiz.

## Milyonlarca düğmeye ölçeklemek

Bir eksik kaldı. Tek düğmenin eğimini w'yi 0,001 oynatıp kaybı yeniden hesaplayarak ölçtük. Aynı yoklamayı 7 milyar düğmeli bir modelde yapmak, tek bir adım için 7 milyar ayrı kayıp hesabı ister. Neyse ki bütün düğmelerin eğimini tek seferde, birkaç tahmin hesabının maliyetine veren bir yöntem var. Adı **geriye yayılım** (backpropagation).

Geriye yayılım, gradyan inişinin alternatifi değildir. Geriye yayılım eğimi *hesaplar*, gradyan inişi o eğimi *kullanır*; ikisi farklı işler yapar ve ikisi de gereklidir.

### Sırada ne var

Tek bir doğru, kıvrılan bir ilişkiyi çizemiyor. Polinom kıvrılabiliyor, ama hangi terimlerin kullanılacağını (x, x², x³) baştan biz yazdık ve girdi çoğaldıkça terimler patlıyor: 100 girdili üçüncü derece bir polinomun 176.851 terimi olur. Kıvrımın biçimini de veriden öğrenen bir fonksiyonu nasıl kurarız ve onu yine bu döngüyle nasıl eğitiriz?

## Kaynakça

- Legendre, A.-M. (1805). *Nouvelles méthodes pour la détermination des orbites des comètes* (ek: en küçük kareler yöntemi). [Bağlantı](https://archive.org/details/bub_gb_FRcOAAAAQAAJ)
- Prince, S. J. D. (2023). *Understanding Deep Learning*. MIT Press (ücretsiz PDF). [Bağlantı](https://udlbook.github.io/udlbook/)
- Stanford CS231n. *Optimization: Stochastic Gradient Descent*. Ders notları (hakemli değil). [Bağlantı](https://cs231n.github.io/optimization-1/)
- Robbins, H. & Monro, S. (1951). *A Stochastic Approximation Method*. The Annals of Mathematical Statistics. [Bağlantı](https://projecteuclid.org/journals/annals-of-mathematical-statistics/volume-22/issue-3/A-Stochastic-Approximation-Method/10.1214/aoms/1177729586.full)
- Bishop, C. M. (2006). *Pattern Recognition and Machine Learning*. Springer (ücretsiz resmî PDF). [Bağlantı](https://www.microsoft.com/en-us/research/wp-content/uploads/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf)
- Geman, S., Bienenstock, E. & Doursat, R. (1992). *Neural Networks and the Bias/Variance Dilemma*. Neural Computation. [Bağlantı](https://direct.mit.edu/neco/article/4/1/1/5624/Neural-Networks-and-the-Bias-Variance-Dilemma)
- Belkin, M., Hsu, D., Ma, S. & Mandal, S. (2019). *Reconciling Modern Machine-Learning Practice and the Classical Bias–Variance Trade-off*. PNAS. [Bağlantı](https://www.pnas.org/doi/10.1073/pnas.1903070116)
- Curth, A., Jeffares, A. & van der Schaar, M. (2023). *A U-turn on Double Descent: Rethinking Parameter Counting in Statistical Learning*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/aec5e2847c5ae90f939ab786774856cc-Abstract-Conference.html)
- Baydin, A. G., Pearlmutter, B. A., Radul, A. A. & Siskind, J. M. (2018). *Automatic Differentiation in Machine Learning: a Survey*. Journal of Machine Learning Research. [Bağlantı](https://arxiv.org/abs/1502.05767)
