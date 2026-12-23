---
article_id: article_b7d892a3-a696-472a-840e-1ddf681246e0
title: "Dikkat Mekanizması: Bağlamı Tartmayı Öğrenmek"
slug: dikkat-mekanizmasi-baglami-tartmayi-ogrenmek
category: models-and-training
level: beginner
reading_order: 6
summary: "Bir kelimenin vektörü, içinde geçtiği cümleye göre nasıl değişir? Dikkat mekanizması sorgu, anahtar ve değer üzerinden kuruluyor, iki kısa cümlede elle hesaplanıyor; neyi göremediği de aynı örnekte sınanıyor."
tags:
  - dikkat-mekanizmasi
  - sorgu-anahtar-deger
  - softmax
  - baglamsal-temsil
  - oz-dikkat
content_hash: sha256:996f4da01b9b6508044e92dc9527513205da1d0a64c61785c6f662d92c8b4dc9
classification_version: 1
classification_batch: 1
revised_at: "2026-12-23"
revision_note: "Üç yanlış düzeldi: maskeli modelde \"yüz\"ün vektörü \"lira\" gelince düzeltilmez; nokta çarpım yalnız yönü değil uzunluğu da ölçer; sorgu, anahtar, değer ayrımı 2017'den eskidir."
---
## Aynı kelime, üç ayrı cümle

"Yüzüme baktı", "yüz lira verdim", "denizde yüz". Aynı yazılış ilkinde bir insanın yüzü, ikincisinde bir sayı, üçüncüsünde bir eylem. Dil modeli ise üçünde de "yüz" için aynı vektörle işe başlar, çünkü 4\. makalenin defterinde bu token'ın tek bir satırı var. Defterden çektiğin satır, kelimenin cümleye girmeden önceki hâlidir. Sonraki token'ı iyi tahmin etmek için bu yetmez: "yüz"den sonra ne geleceği, onun hangi "yüz" olduğuna bağlıdır.

Her anlama ayrı bir satır açmak sorunu çözmez. O zaman da hangi satırın çekileceğine karar vermek gerekir ve bu kararın bilgisi yine komşu kelimelerdedir. Öyleyse "yüz"ün vektörü, metnin o anda görülebilen kısmına bakılarak yeniden hesaplanmalı. Zor olan, hangi komşudan ne kadar alınacağıdır, çünkü belirleyici komşu her cümlede başkadır. Dikkat (attention), bu payları her kelime için ayrı hesaplar ve nasıl hesaplayacağını eğitimle öğrenir.

## Tek kâğıda sığmayan cümle

Fikir bir çeviri sisteminde doğdu. 2014'te sinir ağıyla çeviri yapmanın yaygın tarifinde iki ağ vardı. İlki kaynak cümleyi baştan sona okuyup tamamını sabit uzunlukta tek bir vektöre sıkıştırıyor, ikincisi çeviriyi o vektöre ve o ana kadar yazdığı kelimelere bakarak kelime kelime yazıyordu. Cümle üç kelime de olsa elli kelime de olsa aradaki vektörün boyu aynıydı.

Bir çevirmene uzun bir metni okuttuğunu, yalnız küçük bir kâğıda not almasına izin verdiğini, sonra metni elinden aldığını düşün. Çevirinin neresinde olursa olsun kaynaktan geriye o kâğıt kalmıştır ve metin uzadıkça kâğıda sığmayan şey artar.

Dzmitry Bahdanau, Kyunghyun Cho ve Yoshua Bengio 2015'te kâğıdı kaldırıp metni çevirmenin önünde açık bıraktı. Çeviriyi yazan ağ her adımda kaynak cümlenin **bütün** konumlarına yeniden bakar, her konuma bir ağırlık verir ve o adıma özel yeni bir bağlam vektörü hesaplar. Ağırlıkları, sistemin geri kalanıyla birlikte eğitilen küçük bir ağ üretiyordu; hangi kelimenin hangisine karşılık geldiğini ona kimse söylememişti. Yazarlar bu parçaya hizalama (alignment) modeli adını verdi. Hizalama, çevirideki bir kelimenin kaynaktaki hangi kelimeye denk düştüğüdür. Şekil 1'de iki düzen alt alta: üstte bütün adımlar aynı vektörden beslenir, altta her adım kendi tartısını yapar.

![Üstte dört kaynak token tek bir sabit uzunluklu bağlam vektöründe toplanır ve üç üretim adımı da aynı vektörden beslenir. Altta iki üretim adımının her biri dört token'ı kendi dikkat ağırlıklarıyla toplar: birinci adımda en kalın çizgi token 1'den, ikinci adımda token 3'ten gelir ve her adımın ayrı bir bağlam vektörü olur.](assets/sabit-vektor-darbogazi.svg "Şekil 1 — Tek özetten tartıma")

Pay dağıtmanın tek bir kelime seçmekten neden iyi olduğu küçük bir örnekte görünüyor. İngilizce "the man" Fransızcada "l'homme" olur. "The" tek başına "le", "la", "les" ya da "l'" diye çevrilebilir; hangisi olduğunu "man" belirler. Model o küçük kelimeyi yazarken ikisine birden pay verdi. Yalnız karşılığı olan "the"yı seçseydi doğru biçimi bulmak için gereken bilgi eksik kalırdı.

Sonuç BLEU ile ölçüldü: makine çevirisinin insan çevirileriyle ne kadar örtüştüğünü 0 ile 100 arasında tek bir sayıya indiren cetvel, yüksek olan iyidir. En çok elli kelimelik cümlelerle eğitilen iki sistemden kâğıtlı olan 17,82, dikkatli olan 26,75 aldı. Kâğıtlı sistemin başarısı cümle uzadıkça sert biçimde düştü, dikkatli olanınki elli kelimeyi aşan cümlelerde bile bozulmadı.

Bu sonucu iki kayıtla okumak gerekiyor. Yazarlar sabit uzunluklu vektörün darboğaz olduğunu kanıtlanmış bir sonuç gibi sunmaz, açıkça bir varsayım olarak yazar. O günün geleneksel çeviri yazılımı da hâlâ öndeydi: bütün cümlelerde 33,30 aldı, dikkatli sistemin en iyi sürümü 28,45'te kaldı. Dikkatli sistem yalnız, bütün kelimeleri sözlüğünde bulunan cümlelerde az farkla öne geçti.

Dikkatin 2017'de "Attention Is All You Need" makalesiyle icat edildiği sık söylenir. Oysa 2015 tarihli bu makale, çeviriyi yazan ağda bir dikkat mekanizması uyguladığını kendi sözüyle yazıyor. 2017'nin yeniliği yinelemeli yapıyı, yani metni kelime kelime okuyup her adımda bir öncekinin özetini devralan düzeni atmak ve token'lar arasında bilgi taşıma işini yalnız dikkate bırakmaktı.

## Sorgu, anahtar, değer: aynı satırın üç okunuşu

Çeviride soran, çevirinin o anki adımıydı; bakılanlar kaynak cümlenin kelimeleriydi. Aynı işlemi tek bir cümlenin kendisine uygula: soran da bakılanlar da o cümlenin token'ları olsun. Her token kendi adına sorar ve aldığı sonuç onun yeni vektörü olur. Buna öz-dikkat (self-attention) denir. "Yüz"ün "lira"ya ya da "denizde"ye bakabilmesini sağlayan budur.

Bunun için her token'ın vektöründen üç ayrı vektör çıkarılır. Sorgu (query) token'ın neyi aradığını, anahtar (key) kendini neyle tanıttığını, değer (value) ise sonuca ne kattığını taşır. Buradaki anahtar açıp kapanan bir düğme değil, arama yaparken baktığın etikettir.

Tek vektör üç işi birden göremez. "Yüz", anlamını kendine benzeyen bir kelimede değil, "lira"da bulur; aradığı şey ile kendini tanıttığı şey bu yüzden ayrı olmalı. Bulduran bilgi ile verilen bilgi de ayrıdır. "Lira"yı bulduran, parayla ilgili bir kelime olmasıdır; "yüz"e verdiği ise "burada bir miktarsın" bilgisidir.

Üç vektörü aynı satırdan üç ayrı dönüşüm üretir. Dönüşüm, 3\. makaledeki katmanın ilk yarısıdır: girdinin her sayısı öğrenilmiş ağırlıklarla çarpılıp toplanır, aktivasyon yoktur. Satır (3 ; 1) olsun. (1 ; −1) ağırlıkları ondan 3 − 1 = 2 çıkarır, (1 ; 1) ağırlıkları 3 + 1 = 4, (0 ; 1) ağırlıkları ise 1. Satır aynı kalır, onu okuyan ağırlıklar değiştiği için üç ayrı sayı çıkar. Gerçek bir modelde her dönüşüm böyle onlarca sayı üretir.

Kimin kimle karşılaştırılacağını formül belirler; "yüz"ün neyi arayacağını ve "lira"nın kendini neyle tanıtacağını eğitim öğrenir. Kimse modele "denizde"ye bak demez. Model sonraki token'a küçük bir olasılık verdiğinde kayıp büyür. "Denizde"ye daha çok pay vermek tahmini düzeltecekse gradyan inişi, sorgu ve anahtar dönüşümlerinin ağırlıklarını o payı artıracak yönde biraz değiştirir. Çok sayıda cümleden sonra "yüz"ün sorgusu ile "denizde"nin anahtarı birbirine uyar hâle gelir.

Mekanizmanın tamamı iki cümlede özetlenebilir. Her token'ın sorgusu, bütün token'ların anahtarlarıyla karşılaştırılıp birer uyum skoru üretir. Sonra bu skorlar toplamı 1 olan katsayılara çevrilir ve o token'ın yeni vektörü, kendisi dahil bütün token'ların değerlerinin bu katsayılarla alınmış ağırlıklı ortalaması olur. Tartım dediğimiz şey tam olarak budur: seçmek değil, pay dağıtmak. Örneklerimizde metin tek cümle olacak; gerçekte bakılan yer, modelin önündeki metnin tamamıdır ve işlem cümle ya da belge sınırı tanımaz.

Defterdeki satır bu sırada olduğu gibi kalır. Dikkat o metin için yeni bir vektör hesaplar; aynı token başka bir cümlede yine el değmemiş satırdan yola çıkar. Yeni vektörün eskisiyle nasıl birleştirildiği mimarinin işi, onu 7\. makale kuruyor.

Bu biçim tek seferde bulunmadı. Bahdanau'nun sisteminde skoru küçük bir ağ hesaplıyordu. Minh-Thang Luong, Hieu Pham ve Christopher Manning yine 2015'te daha sade skorları karşılaştırdı ve doğrudan nokta çarpım, denedikleri kurulumların bir bölümünde iyi çalıştı. Sorgu, anahtar ve değer ayrımı 2016'da Alexander Miller ve arkadaşlarının soru yanıtlayan ağlarında adıyla vardı. Ashish Vaswani ve arkadaşları 2017'de bu üçlüyü aşağıdaki hesapla birleştirip bütün bir mimarinin temeli yaptı.

## Skorları tartıya çeviren işlem

Sorgu ile anahtarın uyumunu ölçen işlem nokta çarpımdır (dot product): iki sayı listesini eleman eleman çarpıp sonuçları toplarsın. Sorguda büyük olan bir boyut anahtarda da büyükse çarpımları toplamı büyütür; ikisinden birinde sıfır olan boyut hiç sayılmaz. Aranan ile bulunan aynı boyutlarda örtüştükçe sayı artar. Birbirine dik iki vektör sıfır, ters yöne bakanlar negatif bir sayı verir. Sonuca yön kadar uzunluk da girer: sorguyla uyuşan bir anahtar uzadıkça sayı büyür. Çıkan sayıya skor diyelim.

Skor, pay olarak kullanılamaz. Payların iki özelliği olmalı: hiçbiri negatif olmasın ve toplamları 1 etsin. İkisi birlikte sağlanınca sonuç gerçek bir ortalama olur ve değerlerin arasında bir yerde kalır. Yalnız toplam yetmez. 3, −3 ve 1'in toplamı da 1'dir, ama 1, 2 ve 1 değerlerini bu katsayılarla toplarsan 3 − 6 + 1 = −2 çıkar; değerlerin hepsinden uzakta bir sayı.

Skorları doğrudan toplamlarına bölmek işe yaramaz, çünkü negatif skor negatif pay verir. Bunu çözen işlemin adı softmax. Önce her skorun üstelini alır, yani e adlı sabit sayının (yaklaşık 2,718) skor kadar kuvvetini hesaplar. Skor 2,5 ise sonuç 12,18, 1 ise 2,72, 0 ise 1, −1 ise 0,37 olur; skor ne kadar küçülürse küçülsün sonuç pozitif kalır. Sonra her üsteli, üstellerin toplamına böler. Üstel alma büyük skorları orantısız biçimde öne çıkarır: 2,5 ile 1 arasında 1,5 puan vardır, üstelleri arasında ise yaklaşık 4,5 kat. Sayıları pozitif yapmanın başka yolları da var; neden özellikle üstelin seçildiği 93\. makalenin sorusu.

Çıkan payların adı dikkat ağırlığı (attention weight). Bunlar dönüşümlerin öğrenilmiş ağırlıklarından farklıdır; saklanmaz, her metinde yeniden hesaplanır. Hiçbir anahtar sorguya uymasa bile 1'lik payın tamamı dağıtılır, yani dikkat "hiçbiri" diyemez. Paylar negatif olmadığı ve toplamları 1 ettiği için bir olasılık dağılımıdır. Bu dağılım, 5\. makaledeki sonraki token dağılımıyla **aynı matematiksel nesnedir ama aynı şey değildir**. Orada soru "sıradaki kelime ne olabilir" idi; burada soru "bu kelimeyi yeniden yazarken hangi komşuya ne kadar pay verilecek".

## "Yüz"ü elle hesaplayalım

İki cümle alalım, her biri üç parça: "serin denizde yüz" ve "cebimde yüz lira". Gerçek bir tokenizer bu kelimelerin çoğunu birkaç parçaya böler; mekanizmayı çıplak gözle görmek için burada her kelimeyi tek token sayıyoruz.

Sorgu ve anahtarlar dört boyutlu olsun. Boyutların anlamını biz atıyoruz, model böyle etiketlemez: su bağlamı, para bağlamı, eylem işareti, isim işareti. Değerler iki boyutlu olsun: birinci boyut "eylem" yönünde kanıt, ikinci boyut "miktar" yönünde kanıt. Gerçek bir modelde bu vektörlerin hepsi embedding satırının az önceki üç dönüşümden geçirilmesiyle çıkar; biz kalabalık olmasın diye doğrudan yazıyoruz.

| Token | Anahtar (4 boyut) | Değer (2 boyut) |
|---|---|---|
| serin | (2, 0, 0, 0) | (1, 0) |
| denizde | (5, 0, 0, 1) | (2, 0) |
| yüz | (1, 1, 1, 1) | (1, 1) |
| cebimde | (0, 2, 0, 1) | (0, 1) |
| lira | (0, 5, 0, 1) | (0, 2) |

"Yüz"ün sorgusu iki cümlede de **aynıdır**, çünkü aynı token'ın aynı embedding satırından üretilir. (Bu, ilk dikkat katmanı için geçerli; üst katmanlara giren vektör artık bağlamı da taşır.) Sorgumuz (1, 1, 0, 0) olsun; yani "ben su bağlamında mıyım, para bağlamında mıyım" diye soruyor. Son iki boyutu sormuyor, bu yüzden anahtarların oradaki sayıları skora girmeyecek. Başka bir token'ın sorgusu onlara bakabilirdi.

Birinci adımda sorgunun her anahtarla nokta çarpımını alıyoruz: birinci cümlede sorgu ile "serin" 1×2 + 1×0 + 0×0 + 0×0 = 2, "denizde" ile 1×5 = 5, "yüz" ile 1×1 + 1×1 = 2 veriyor. "Denizde"yi öne çıkaran, anahtarının su boyutundaki 5. İkinci cümlede aynı işlem "cebimde" için 2, "yüz" için 2 ve "lira" için 5 sonucunu veriyor; yani iki cümlede de aynı üç sayı, farklı token'lara dağılmış hâlde karşımıza çıkıyor.

İkinci adımda skorlar, anahtar boyutunun kareköküne bölünür; boyut 4 olduğu için bölen 2 ve elimizde birinci cümle için 1 · 2,5 · 1, ikinci cümle için 1 · 1 · 2,5 kalıyor. Bölmenin nedeni bölümün sonundaki notta.

Üçüncü adımda softmax devreye giriyor: gereken iki üstel 2,7183 ve 12,1825, birinci cümlenin toplamı ise 2,7183 + 12,1825 + 2,7183 = 17,6191. Ağırlıklar buradan çıkıyor: "serin" 2,7183 / 17,6191 = 0,154, "denizde" 12,1825 / 17,6191 = 0,691, "yüz" yine 0,154. (Üç basamağa yuvarladığımız için toplam 0,999 görünüyor; bu ve aşağıdaki son basamak farkları yuvarlama artığıdır.) İkinci cümlede aynı üç sayı başka token'lara düşüyor: "cebimde" 0,154, "yüz" 0,154, "lira" 0,691.

Dördüncü adımda değerlerin ağırlıklı ortalamasını alıyoruz. Birinci cümlede eylem boyutu 0,154×1 + 0,691×2 + 0,154×1 ≈ 1,691 veriyor. Miktar boyutu ise 0,154×0 + 0,691×0 + 0,154×1 = 0,154. Yani çıktı (1,691 ; 0,154). İkinci cümlede aynı iki sayı yer değiştiriyor: eylem boyutu 0,154, miktar boyutu 1,691, çıktı (0,154 ; 1,691).

Bu dört adımın alandaki adı ölçekli nokta çarpım dikkati (scaled dot-product attention). Şekil 2 onları birinci cümlenin sayılarıyla gösteriyor.

!["Serin denizde yüz" cümlesinde "yüz"ün hesabı. Üç token'ın girdi vektörlerinden üç ayrı dönüşümle "yüz"ün sorgusu, üç anahtar ve üç değer çıkar. Sorgu ile anahtarların nokta çarpımı 2, 5 ve 2 skorlarını verir; karekökle bölününce 1, 2,5 ve 1 olur. Softmax bunları serin 0,154, denizde 0,691, yüz 0,154 ağırlıklarına çevirir. Değerlerin bu ağırlıklarla alınmış ortalaması çıktıyı, (1,691 ; 0,154) vektörünü verir.](assets/dikkat-akisi.svg "Şekil 2 — Ölçekli nokta çarpım dikkatinin akışı")

Aynı token, aynı satır, aynı sorgu; çıktı ters yöne döndü, çünkü 0,691'lik pay başka bir komşuya düştü. "Yüz" yanında kimse yokken bütün payı kendine verir ve kendi değerinde, iki anlamın tam ortasındaki (1 ; 1) noktasında kalır. Şekil 3'te komşular onu bu noktadan neredeyse zıt iki yöne çekiyor. Dikkat mekanizması "yüz"ün iki anlamını hiçbir yerde sözlük olarak saklamıyor; komşularının değerlerini tartıp karıştırıyor, hepsi bu.

![Yatay ekseni eylem, dikey ekseni miktar olan düzlem. "Yüz" tek başınayken (1 ; 1) noktasında durur. Bu noktadan iki ok çıkar: "serin denizde yüz" onu sağ aşağıya, (1,691 ; 0,154) noktasına; "cebimde yüz lira" sol yukarıya, (0,154 ; 1,691) noktasına götürür.](assets/baglamsal-cikti.svg "Şekil 3 — Aynı token'ın iki bağlamdaki çıktısı")

Bu kadar kısa iki cümlede düz ortalama da yeterdi. Herkese üçte bir pay verirsen çıktılar (1,333 ; 0,333) ve (0,333 ; 1,333) olur, iki anlam yine ayrılır. Fark, cümle uzayınca ortaya çıkar. Birinci cümleye, sorguya hiç uymayan (skoru 0) ve iki anlamı eşit destekleyen (değeri (1, 1)) yirmi kelime ekle. Düz ortalamada "denizde"nin payı yirmi üçte bire iner ve "yüz" neredeyse ortada kalır: (1,043 ; 0,913). Dikkat aynı kalabalıkta "denizde"ye 0,324 pay verir ve çıktı (1,324 ; 0,604) olur. Sorgunun ve softmax'ın kazandırdığı, bu seçiciliktir.

Buraya kadar "yüz" cümlenin tamamını gördü. Metni soldan sağa yazan bir dil modelinde bu olmaz. Model sonraki token'ı tahmin etmeyi öğrenecekse, bir token'ı işlerken kendinden sonrakileri **görmemelidir**; yoksa tahmin edeceği cevabı önceden görmüş olur. Çözüm sade: yasak konumların skoru eksi sonsuz yapılır, üstel alma onları tam sıfıra indirir ve normalleştirme kalanlar üzerinden yapılır. Buna maskeleme (masking) denir.

"Serin denizde yüz"de "yüz" son sırada olduğu için maske bir şey değiştirmez. "Cebimde yüz lira"da ise "lira" kapanır: ağırlıklar 0,500 · 0,500 · 0, çıktı (0,500 ; 1,000) olur. "Yüz" miktar yönüne eğilimli ama kararsızdır ve öyle kalır; "lira" yazıldıktan sonra geri dönülüp düzeltilmez. Ayrımı, geriye bakınca hem "cebimde"yi hem "yüz"ü gören "lira"nın vektörü taşır. Bir sonraki token zaten "lira"nın bulunduğu yerden tahmin edileceği için bilgi, gerektiği yerdedir. Maskenin mimarideki yerini 7\. makalede kuracağız.

### İleri okuma notu: neden kareköke bölünüyor

Aynı skorları (2 · 5 · 2) bölmeden softmax'a verirsek ağırlıklar 0,045 · 0,909 · 0,045 çıkar; dağılım neredeyse tek bir token'a kilitlenir. Boyut büyüdükçe skorlar büyür ve kilitlenme artar, çünkü nokta çarpım boyut sayısı kadar çarpımın toplamıdır. Sorgu ve anahtarın sayıları sıfırın çevresinde rastgele dağılıyorsa bu çarpımların kimi artı, kimi eksi çıkar ve birbirini kısmen götürür. Toplanan terim sayısı dört katına çıktığında toplamın tipik büyüklüğü bu yüzden dört değil iki katına çıkar, yani karekökle büyür. Sayılar tipik olarak 1 kadar oynuyorsa skorlar boyut 4'te 2, boyut 64'te 8 kadar oynar. Kareköke bölünce ikisinde de 1 kadar oynar. Vaswani ve arkadaşlarının taban modelinde boyut 64, bölen 8'dir.

Bölmesek de paylar geçerli olurdu; zarar öğrenmede. Bir pay 1'e dayandığında skoru biraz oynatmak payı neredeyse değiştirmez, 3\. makaledeki sigmoid'in düz uçlarında olduğu gibi. Gradyan çok küçülür ve ağ bu skorlardan yavaş öğrenir. Vaswani ve arkadaşları bunu bir tahmin olarak yazar: boyut büyükken bölünmemiş nokta çarpımın geride kaldığı görülmüştü, onlar da nedeninin bu olduğunu düşünüyordu.

## Mesafenin ortadan kalktığı yer

Bir kelimenin vektörünü cümleye göre değiştiren ilk yöntem dikkat değildi. 5\. makaledeki yinelemeli ağlar da bunu yapıyordu, 4\. makaledeki ELMo onlardan biriydi. Orada bilgi adım adım, komşudan komşuya taşınır ve her adım yalnız bir öncekinin özetini devralır. Yüz token'lık bir metinde birinci token'ın bilgisi yüzüncü token'a ulaşana kadar doksan dokuz aktarmadan geçer. Her aktarmada biraz aşınabilir ve hiçbir aktarma bir öncekini beklemeden yapılamaz.

Öz-dikkatte yüzüncü token'ın sorgusu, birinci token'ın anahtarıyla doğrudan çarpılır; arada taşıyıcı yoktur. Metin ne kadar uzarsa uzasın iki konum arasındaki yol tek adımdır. Ne kadar pay alınacağını da aradaki uzaklık değil, sorgu ile anahtarın uyumu belirler.

Bunun bir bedeli var. Her token her token'a baktığı için skor sayısı dizinin karesiyle artar: 100 token'da 10.000, 1.000 token'da 1.000.000 skor. Vaswani ve arkadaşlarının karşılaştırmasında, dizinin uzunluğu vektörün boyunu aştığında yinelemeli katman ham işlem sayısı bakımından daha ucuza gelir. Öz-dikkatin koşulsuz üstünlüğü hesap miktarında değil, yolun kısalığındadır. Bu takasın mimariye ne kazandırdığı 7\. makalenin işi.

## Ağırlıklar modelin açıklaması mı?

Dikkat ağırlıklarını renk yoğunluğuyla çizip "model şuraya baktı" demek çok kolay ve çok yaygın. Oysa ağırlık, katkının yarısıdır; öbür yarısı değerdir. Örneğimizde "serin" ile "yüz" aynı payı aldı, 0,154. Ama "serin" miktar boyutuna hiçbir şey katmadı, çünkü değerinin o boyutu sıfırdı. Yalnız ağırlıkları gösteren bir çizimde bu iki kelime aynı görünür.

Sarthak Jain ve Byron Wallace 2019'da bu okumayı, yinelemeli ağ kullanan sınıflandırma ve soru-cevap modellerinde sınadı. Ağırlıkların sıralaması, bir kelimeyi azıcık oynatınca tahminin ne kadar değiştiğini ölçen sıralamayla çoğu zaman zayıf örtüştü. Üstelik birbirinden çok farklı ağırlıklar bulunabiliyor ve model yine neredeyse aynı tahmini üretiyordu.

Sarah Wiegreffe ve Yuval Pinter aynı yıl birinci bulguya katıldı, ikincisine itiraz etti: ağırlıklar öbür katmanlarla birlikte eğitilir, elle takılan bir dağılım o modelin hiç üretmeyeceği bir dağılım olabilir. Bazı veri kümelerinde ise bütün ağırlıkları eşit yapmanın öğrenilmiş dikkat kadar iyi sonuç verdiğini gösterdiler; orada zaten yorumlanacak bir şey yoktur. Cevabın bir bölümü de "açıklama"dan ne beklediğine bağlıdır: makul bir hikâye mi arıyorsun, yoksa modelin hesabına sadık bir neden mi?

Buradan bizim alacağımız şu: dikkat ağırlığı, modelin hesabının içindeki bir ara büyüklüktür. Teşhis ve hata ayıklama için değerlidir; "model buraya baktığı için böyle karar verdi" cümlesinin kanıtı değildir. Modelin içine bakmanın araçları 74–77. makalelerin konusu.

## Tartımın göremediği şey

Bu işlemin iki eksiği var. Birincisi sıra. Çıktı bir toplamdır ve toplamada sıra önemsizdir; dikkat bu yüzden kelimelerin hangi sırayla dizildiğini kendiliğinden bilmez. Kalemi al ve dene: birinci cümlede "serin" ile "denizde"nin yerini değiştir, yani "denizde serin yüz". Skorlar aynı üç çarpımdan çıkar ("denizde" 5, "serin" 2, "yüz" 2) ve ağırlıklar yine aynı token'lara yapışır: 0,691 · 0,154 · 0,154. "Yüz"ün çıktısı yine (1,691 ; 0,154).

Bu örnekte zararı yok, ama "yüz lira" ile "lira yüz" de maskesiz bir dikkat katmanı için ayırt edilemez. Maske sırayı kısmen ele verir, çünkü hangi komşunun görülebildiğini konum belirler. Yine de tek bir katman, gördüğü komşuların kendi aralarında nasıl dizildiğini bilemez: az önceki iki dizilişte "yüz" son sırada olduğu için maske de sonucu değiştirmezdi. Uygulamada sıra bilgisi bu yüzden ayrı bir sinyal olarak dışarıdan eklenir.

İkinci eksik, tek bir tartının olması. "Cebimde yüz lira"nın sonuna bir de "denizde" ekle ve maskeyi kaldır. "Lira" ile "denizde" aynı skoru, dolayısıyla aynı 0,409'luk payı alır; çıktı (0,909 ; 1,000) olur. İki güçlü ipucu birbirini dengeledi ve "yüz" yine ortada kaldı. İki ayrı soru sorabilseydik, yalnız suyu arayan (1, 0, 0, 0) sorgusu (1,643 ; 0,294), yalnız parayı arayan (0, 1, 0, 0) sorgusu (0,208 ; 1,637) verir, iki bilgi de ayrı ayrı elde kalırdı. Gerçek cümlelerde de aynı anda birden çok ilişki vardır: hangi kelime hangi fiilin öznesi, hangi zamir hangi ismi işaret ediyor. Tek bir ağırlık kümesi bunların hepsini tek bir ortalamada karıştırır. Çözümün adı çok başlı dikkat (multi-head attention): aynı anda birden çok tartım çalıştırmak.

7\. makale bu iki eksiği kapatıp tek işlemi, üst üste konabilen bir mimariye çeviriyor.

## Kaynakça

- Bahdanau, D., Cho, K. & Bengio, Y. (2015). *Neural Machine Translation by Jointly Learning to Align and Translate*. ICLR 2015 (arXiv:1409.0473). [Bağlantı](https://arxiv.org/abs/1409.0473)
- Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł. & Polosukhin, I. (2017). *Attention Is All You Need*. NeurIPS 2017 (arXiv:1706.03762). [Bağlantı](https://arxiv.org/abs/1706.03762)
- Luong, T., Pham, H. & Manning, C. D. (2015). *Effective Approaches to Attention-based Neural Machine Translation*. EMNLP 2015, s. 1412–1421. [Bağlantı](https://aclanthology.org/D15-1166/)
- Miller, A., Fisch, A., Dodge, J., Karimi, A.-H., Bordes, A. & Weston, J. (2016). *Key-Value Memory Networks for Directly Reading Documents*. EMNLP 2016, s. 1400–1409. [Bağlantı](https://aclanthology.org/D16-1147/)
- Jain, S. & Wallace, B. C. (2019). *Attention is not Explanation*. NAACL-HLT 2019, s. 3543–3556. [Bağlantı](https://aclanthology.org/N19-1357/)
- Wiegreffe, S. & Pinter, Y. (2019). *Attention is not not Explanation*. EMNLP-IJCNLP 2019, s. 11–20. [Bağlantı](https://aclanthology.org/D19-1002/)
