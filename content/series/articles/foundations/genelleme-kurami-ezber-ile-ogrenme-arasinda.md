---
article_id: article_8b41d7e0-32c6-4f95-a1d3-5e7c9082ab64
title: "Genelleme Kuramı: Ezber ile Öğrenme Arasında"
slug: genelleme-kurami-ezber-ile-ogrenme-arasinda
category: foundations
level: advanced
reading_order: 96
summary: "Aynı ağ hem gerçek hem rastgele dağıtılmış etiketleri sıfır hatayla öğrenebiliyor. Yeni bir örnekteki hatanın nereden geldiğini küçük hesaplarla ayırıyor, hangi modelin genelleyeceğini neden modelin büyüklüğüne bakarak söyleyemediğimizi gösteriyor."
tags:
  - genelleme
  - yanlilik-oynaklik
  - cift-inis
  - ezber
  - duzenlilestirme
content_hash: sha256:a78ea33184e1c21d81414ed23ab14cdeac99eee5484ef0b9a4aa4e7f8844649c
classification_version: 1
classification_batch: 23
revised_at: "2026-12-24"
revision_note: "Hatanın üçe bölünmesi çapraz entropide de geçerli; kayıp basit çözümü kendiliğinden seçmiyor; keskinlik genellemeyi güvenle öngörmüyor. Çift inişin nedeni hesaplanmış eğriyle gösterildi."
---
## Azalttığımız sayı, umursadığımız sayı değil

Bir ağı 50.000 etiketli görüntüyle eğittin ve eğitim hatası sıfıra indi. Ağ görüntüleri tanımayı mı öğrendi, yoksa 50.000 cevabı mı ezberledi? Eğitim hatasına bakarak bilemezsin. Aynı ağ, etiketleri zarla dağıtılmış aynı görüntülerde de sıfıra inebiliyor.

Eğitim kaybı elimizdeki örneklerden hesaplanır; 94\. makalenin diliyle, onların ampirik dağılımına göre. Umursadığımız ise aynı kaynaktan gelecek, daha görmediğimiz bir örnekteki hatadır. 95\. makalenin eniyileyicileri ne kadar iyi çalışırsa çalışsın, küçülttükleri birincisidir. Yeni örnekteki hatadan eğitim hatasını çıkarınca kalan farka **genelleme açığı** (generalization gap) denir.

Açık, eğitim hatasının ne kadar iyimser olduğunu söyler; yeni örnekteki hata ise modelin ne kadar işe yaradığını. Birazdan açığı sıfır olan bir modelin en kötü tahmini yaptığını göreceğiz. Hangi modelin iyi olduğu sorusunda cevap, hangi cetveli seçtiğine bağlı.

## Hatanın üç parçası

Aynı kaynaktan yeniden yeniden eğitim kümesi çektiğini, modeli her seferinde baştan eğittiğini ve hep aynı girdiyi sorduğunu düşün. Tahminler her seferinde biraz değişir. **Yanlılık** (bias), bu tahminlerin ortalamasının gerçek değerden ne kadar uzak olduğudur; model ilişkiyi kuramayacak kadar katıysa büyür. **Oynaklık** (variance), tahminlerin kendi ortalamaları çevresinde ne kadar dağıldığıdır; model eldeki örneklerin gürültüsünü kovalıyorsa büyür. **İndirgenemez hata** ise yeni ölçümün kendi gürültüsüdür ve 2\. makalede gördüğümüz gibi hiçbir model onu azaltamaz. Stuart Geman, Elie Bienenstock ve René Doursat'ın 1992'de sinir ağlarına taşıdığı sonuca göre, karesel kayıpta yeni örnekteki beklenen hata yanlılığın karesi, oynaklık ve indirgenemez hatanın toplamına **tam olarak** eşittir.

Elle görelim. Gerçek değeri 2,0 olan bir büyüklüğü tek bir ölçümle kestireceksin. Ölçüm eşit olasılıkla 0,5, 2 ya da 3,5 çıkıyor: ortalaması doğru, gürültüsünün varyansı 1,5. Tahminin, ölçümün c katı olsun. c = 0,5 seçersen üç olası tahmin 0,25, 1 ve 1,75'tir. Gerçek değere uzaklıklarının kareleri 3,0625, 1 ve 0,0625 eder, ortalamaları 1,375.

Aynı sayıya parçalardan da varılır. Tahminlerin ortalaması 1'dir, yani gerçeği 1 kaçırır; yanlılığın karesi 1. Bu ortalamanın çevresindeki varyans 0,375. Toplam yine 1,375. Bunun bir rastlantı olmamasının nedeni, tahminlerin kendi ortalamalarından sapmalarının artı ve eksi birbirini götürmesidir; kare açılınca çıkan çapraz terim sıfırlanır, geriye iki kare kalır.

Her c için de hesap aynıdır. Tahminin ortalaması c × 2,0, yanlılık (c − 1) × 2,0, karesi 4 × (1 − c)². Ölçümü c ile çarpmak gürültüsünü de küçültür: oynaklık 1,5 × c².

![Üç eğrili bir grafik. Kurulum: gerçek değer 2,0, gürültü varyansı 1,5, tahminci ölçümü c katsayısıyla çarpar. Yatay eksen katsayı c, 0'dan 1,1'e; düşey eksen beklenen hata, 0'dan 4'e. Yanlılığın karesi c eşittir 0'da 4'ten başlayıp c eşittir 1'de sıfıra iner. Oynaklık sıfırdan başlayıp c eşittir 1'de 1,5'e çıkar; iki eğri c yaklaşık 0,62'de kesişir. Toplam eğrisi U biçimindedir: c eşittir 0'da 4,0, dibi c eşittir 0,7273'te 1,0909 ile vurgulanmıştır, c eşittir 1'deki yansız seçim 1,5000'dir. Altta kayıt: eğriler yanlılık kare eşittir 4 çarpı 1 eksi c'nin karesi ve oynaklık eşittir 1,5 çarpı c kare formüllerinden hesaplanmıştır; tahminde gürültünün kendisi, 1,5, her noktaya eklenir ve eğrilerin biçimini değiştirmez.](assets/yanlilik-oynaklik-takasi.svg "Şekil 1 — Yansız tahminci en iyi tahminci değildir")

Şekil 1'de c = 1, ölçümü olduğu gibi kullanmaktır. Bu tahminci **yansızdır**, ortalamada tam 2,0 der, ama gerçek değerden karesel uzaklığı ortalama 1,5000'dir. Dip c = 8/11 ≈ 0,7273'te: tahminciyi bilerek yanlı yapmak uzaklığı 1,0909'a, yüzde 27,3 aşağıya indiriyor. Yanlılığın bedeli 0,2975, oynaklıktan kazanılan 0,7066.

Kazancın kaynağı iki kalemin farklı hızla değişmesidir. c'yi 1'den biraz aşağı çekince yanlılık küçük bir sayıdır, karesi daha da küçüktür; oynaklık ise hemen düşer. c = 0,9'da bedel 0,04, kazanç 0,285. Küçültmeye devam ettikçe bedel hızlanır. c'yi azıcık değiştirmenin iki kalemdeki etkisi 8 × (1 − c) ve 3 × c'dir; dip, ikisinin eşitlendiği yerdedir: c = 4 ÷ (4 + 1,5) = 8/11. Fazlası zarar verir. c, 5/11'in altına inince toplam 1,5'i aşar ve yanlı tahminci yansızdan kötü olur.

Oranda gerçek değerin karesi olan 4, gürültü olan 1,5 ile yarışıyor. Gürültü büyüdükçe en iyi c küçülür, tahminci ölçüme daha az güvenir. Ölçüm çoğalınca tersi olur: on ölçümün ortalamasında gürültü 0,15'e iner, en iyi c 0,964'e çıkar ve yanlı olmanın kazancı yüzde 3,6'da kalır. Ama c'yi 8/11'de bırakırsan veri ne kadar artarsa artsın 0,2975 yerinde durur. Daha çok örnek oynaklığı düşürür, yanlılığı kendiliğinden gidermez.

Düzenlileştirmenin gerekçesi bu dipte. 2\. makalede kayba katsayıların karesiyle büyüyen küçük bir ceza eklemiştik ve test hatası 0,3462'den 0,2778'e inmişti. Aynı cezayı buraya koy: (w − ölçüm)² + λ × w² ifadesini en küçük yapan w, ölçüm ÷ (1 + λ) çıkar. Yani ceza eklemek ölçümü bir c ile çarpmaktır; λ = 0,375, c = 8/11 demektir. Burada dibi gerçek değeri bildiğimiz için bulabildik. Bilmediğimizde λ, doğrulama kümesinde denenerek seçilir.

Yeni bir ölçümü tahmin ederken Şekil 1'deki toplama o ölçümün kendi gürültüsü, 1,5 eklenir. Eğitim hatası ise tahminin eldeki ölçümden karesel uzaklığıdır. Ölçüm defalarca yinelenince ortalamalar şöyle çıkar:

| c | Eğitim hatası | Yeni ölçümdeki hata | Genelleme açığı |
|---|---|---|---|
| 1 | 0 | 3,00 | 3,00 |
| 8/11 | 0,41 | 2,59 | 2,18 |
| 0 | 5,50 | 5,50 | 0 |

Eğitim hatası sıfır olan ilk satır en iyi tahminci değil. Son satır her ölçüme 0 der; oynaklığı da açığı da sıfırdır ve en kötüsü odur. Açık bu örnekte 3 × c'dir: tahmin, gördüğü ölçümün gürültüsünü ne kadar taşıyorsa eğitim hatası o kadar iyimserdir. 1,5'lik pay ise her satırda durur, sıralamayı değiştirmez.

Aynı bölünme dil modellerinin çapraz entropisinde de tam tutar. Tek fark, ortalama tahminin olasılıkların logaritmaları üzerinden alınmasıdır. İki sonucun gerçek olasılıkları 0,8 ve 0,2 olsun; bir eğitim kümesinden çıkan model 0,9 ve 0,1, ötekinden çıkan 0,5 ve 0,5 desin. Ortalama çapraz entropi 0,893 bittir: 0,722'si verinin kendi belirsizliği, 0,010'u yanlılık, 0,161'i oynaklık. 94\. makalede modelin fazladan ödediği pay dediğimiz KL ıraksaması böylece ikiye ayrılır. Terimlerin böyle toplanmadığı yer, doğruluk gibi yalnız doğruyu ve yanlışı sayan ölçülerdir. Modelin çoğu zaman yanlış bildiği bir örnekte kararın oynaması ara sıra doğruyu buldurur; orada oynaklık hatayı azaltır.

## Klasik cevabın tutmadığı yer

Geman ve arkadaşları bu eşitliğin üstüne bir tahmin kurmuştu: kapasite büyüdükçe oynaklık artar, onu bastırmak gerçekçi olmayan miktarda veri ister, bu yüzden büyük ağlar zor problemlerde yetersiz kalır. Eşitlik her modelde geçerli. Tutmayan, bu tahmin oldu.

Chiyuan Zhang ve arkadaşları ICLR 2017'de sundukları çalışmada standart görüntü ağlarını iki kez eğitti: bir kez gerçek etiketlerle, bir kez etiketleri rastgele değiştirilmiş aynı veriyle. Mimari aynı, eniyileyici aynı, hiperparametreler aynı.

![Dört yatay çubuklu bir grafik. Ağ ve eniyileyici her çiftte aynı, yalnız etiketler değişiyor; veri CIFAR-10, sınıf sayısı on. Inception ağı gerçek etiketlerle yüzde 100,0 eğitim ve 85,75 test doğruluğu alıyor; rastgele etiketlerle eğitim yine 100,0, test 9,78. MLP 1x512 gerçek etiketlerle 100,0 ve 50,51; rastgele etiketlerle 99,34 ve 10,61. Kesikli dikey çizgi rastgele tahminin düzeyi olan yüzde 10'u gösteriyor; rastgele etiketli iki çubuk da bu çizgide bitiyor. Dört satırda da düzenlileştirme kullanılmamış.](assets/ayni-ag-iki-dunya.svg "Şekil 2 — Aynı sıfır eğitim hatası, iki farklı gerçek")

Şekil 2'de aynı Inception ağı, rastgele etiketli veriyi de yüzde 100 eğitim doğruluğuyla öğreniyor. Test doğruluğu ise 9,78, on sınıflı bir problemde rastgele tahminin düzeyi.

Bu sonuç eski bir güvenceyi boşa çıkarıyor. Vladimir Vapnik ile Alexey Chervonenkis'in 1971 tarihli çalışması, bir model ailesinin ne kadar farklı etiketlemeyi üretebildiğini sayan bir kapasite ölçüsü kurar ve eğitim hatasıyla gerçek hata arasındaki farkın, örnek sayısı büyüdükçe bu ölçüyle sınırlanan bir miktarın altında kaldığını gösterir. Yöntemin adı **düzgün yakınsama** (uniform convergence): sınır, ailedeki **bütün** modeller için aynı anda geçerli olmak zorundadır ve bu yüzden ailenin en kötü üyesine göre kurulur.

Aile ve örnek sayısı iki deneyde de aynı, dolayısıyla böyle bir sınır ikisine de aynı sayıyı verir. Oysa açık gerçek etiketlerde 100 − 85,75 = 14,25, rastgele etiketlerde 100 − 9,78 = 90,22 puan. Sınır ikincisinde de doğru olacaksa en az 90,22 olmalı. O zaman gerçek etiketlerle eğitilmiş ağ için söyleyebildiği, test doğruluğunun 9,78'den kötü olmayacağıdır; bunu rastgele tahmin de vaat eder. Test doğruluğundaki fark yaklaşık yetmiş altı puan ve yalnızca modele bakan bir sınır onu ilkece açıklayamaz. Farkı görebilecek ölçü, eğitimin aileden hangi modeli bulduğuna bakmalı.

Aileyi daraltmak yetmiyor. Vaishnavh Nagarajan ile Zico Kolter NeurIPS 2019'da, gradyan inişiyle eğitilen ve örnekten çok parametresi olan doğrusal sınıflandırıcılar kurdu. Aileyi yalnızca gradyan inişinin gerçekten ürettiği ve test hatası küçük olan modellere indirdiklerinde bile güvence boş kaldı. Kanıtlarına göre test hatası örneğin yüzde 1'in altındayken düzgün yakınsamanın verebildiği en iyi sınır yüzde 99'un üstündedir.

## U eğrisinin sağ yarısı

Oynaklığın patladığı bir yer gerçekten var, ama en büyük modelde değil, ortada. 2\. makaledeki dokuzuncu derece polinomun on katsayısı ve on noktası vardı. On denklem, on bilinmeyen: noktalardan geçen tek bir eğri var. O eğri noktaların gürültüsünü de tam üretmek zorunda ve bunu yaparken katsayılarından biri 16.888'e çıkmıştı. Modelin veriyi ancak ezberleyebildiği bu yere ezber eşiği diyelim.

Klasik resim eşiğin sağında hatanın büyümeyi sürdüreceğini söyler ve kapasiteye karşı bir U çizer. Mikhail Belkin ve arkadaşları 2019'da PNAS'ta, eşik aşılınca test hatasının yeniden düşebildiğini gösterdi. Desenin adı **çift iniş** (double descent).

Nedenini küçük bir hesapta üç kalemle görebiliriz. Elimizde 20 ölçüm var. Sonucu tek bir girdi belirliyor, katsayısı 2, gürültünün varyansı yine 1,5. Modele bunun yanına sonuçla ilgisi olmayan ve değeri çok az değişen girdiler ekliyoruz; ilk girdinin varyansı 1, eklenenlerinki 0,01. Eğitim hatasını en küçük yapan çözümü, birden çoksa katsayılarının kareleri toplamı en küçük olanı alıyoruz.

![Dört eğrili bir grafik: 20 ölçümle eğitilen, giderek büyüyen model. Yatay eksen modeldeki katsayı sayısı, 1'den 1.200'e, logaritmik; düşey eksen hata, 0'dan 10'a. Test hatası tek katsayıda 1,58'den başlar, ezber eşiği olan 20 katsayıya yaklaşırken grafiğin tepesinden çıkar, eşikten sonra iner; ikinci işaretli noktada 1,77'dir, 1.200'e doğru yeniden biraz yükselir. Oynaklık aynı biçimi 1,5 aşağıdan izler. Yanlılığın karesi 100 katsayıya kadar sıfıra yakındır, en sağda büyür. Eğitim hatası 20 katsayıda sıfıra iner ve orada kalır. Altta test hatasının üç kalemin toplamı olduğu, eğrilerin hesaplandığı ve çizimin 10'da kesildiği yazılıdır.](assets/ezber-esigi.svg "Şekil 3 — Ezber eşiğinde patlayan, ötesinde yeniden inen oynaklık")

Şekil 3'te tek katsayılı model 1,58 test hatası veriyor. Katsayı eklendikçe oynaklık artıyor ve eşikte sınırsız büyüyor. Nedeni iki ölçümle görülür. Sonuç yine ilk girdinin iki katı olsun; girdileri (1; 1) ve (1; 1,1) olan iki ölçüm gürültü yüzünden 2 ve 3 çıksın. İkisini de tutturan tek katsayı çifti (−8; 10)'dur. Girdiler arasındaki 0,1'lik farktan 1'lik sonuç farkı çıkarmak 10'luk bir katsayı ister, öteki katsayı da fazlasını geri götürmek için −8'e iner. Bu model (1; 0) girdisinde 2 yerine −8 der.

Eşiğin sağında gürültüyü uyduran çözüm sonsuz çokluktadır. Yeni girdiler, birbirine çok benzeyen ölçümleri ayırt etmenin başka yollarını getirir. En küçük çözüm yükü bunlara ince ince paylaştırır; hiçbir katsayı devleşmez, yeni bir girdide yarattıkları sapma küçük kalır. 201 katsayıda eğitim hatası hâlâ sıfır, oynaklık 0,24, test hatası 1,77. İkinci iniş birinciyi geçmek zorunda değil: burada en iyi model hâlâ tek katsayılı olan.

Zitong Yang ve arkadaşları 2020'de iki kalemi derin ağlarda ayrı ayrı ölçtü. Biçim benzer: ağ genişledikçe yanlılık düşüyor, oynaklık önce artıp sonra azalıyor.

Preetum Nakkiran ve arkadaşlarının ICLR 2020 çalışması aynı tepeyi üç ayrı ayarda buldu: ağı genişletirken, eğitimi uzatırken ve veri eklerken. Üçünü birleştiren büyüklüğe **etkin model karmaşıklığı** dediler: bir eğitim yordamının sıfıra yakın eğitim hatasıyla uydurabildiği en büyük örnek sayısı. Bu sayı mimarinin değil, yordamın tamamının özelliğidir. Uzun eğitmek onu artırır, düzenlileştirmek azaltır. Tepe, bu sayının eldeki örnek sayısına eşitlendiği yerde oluşuyor.

Veri eklemenin neden zarar verebildiği de buradan çıkıyor. Eşiğin sağındaki bir modele örnek ekledikçe eşik ona yaklaşır. Beş katmanlı bir evrişim ağında, eşik çevresindeki genişliklerde dört kat veri test hatasını düşürmedi; bir çeviri modelinde 4.000 cümleden 18.000'e çıkmak bazı boyutlarda hatayı yükseltti. Bunun koşulu, eğitimin sonuna kadar götürülmesi. Yazarlar en iyi yerde durdurulan eğitimde daha çok verinin zarar verdiği bir durum görmedi.

Tepe en belirgin biçimde etiketlere gürültü katılınca görünüyor, ama gürültüsüz düzeneklerde de ölçüldü. Büyük dil modellerinin ön eğitimi ise genellikle eşiğin solunda kalır: token sayısı modelin ezberleyebildiğinin çok üstündedir ve kayıp sıfıra yaklaşmaz.

Eğrinin kendisi de yanıltabilir. Alicia Curth ve arkadaşlarının NeurIPS 2023 çalışması, ağaçlar ve doğrusal regresyon gibi klasik yöntemlerde çift inişin yatay eksenden doğduğunu savunuyor. Ağaç örneğinde eksenin ilk yarısında tek bir ağacın yaprakları, ikinci yarısında ağaçların sayısı artıyor. İki ayar uç uca eklenince ikinci iniş beliriyor, ayrı çizilince klasik biçim geri geliyor. Şekil 3'teki gibi doğrusal modeller de bu itirazın içinde: eşiğin solunda eklenen her katsayı modele yeni bir serbestlik verir, sağında ise serbestlik örnek sayısında takılı kalır. Derin ağ ölçümleri itirazın dışında.

## Hangi çözüme indiğini eniyileyici seçiyor

Şekil 3'te en küçük çözümü biz seçtik. Gerçek eğitimde kaybı sıfırlayan sayısız çözümden birini kim seçiyor?

İki katsayılı, tek örnekli bir model al: girdi (1; 2), hedef 5. w₁ + 2 × w₂ = 5 olan her çift kaybı sıfırlar. Sıfırdan başlayan gradyan inişi (1; 2)'ye varır, çünkü her adımda gradyan girdinin yönündedir ve iki katsayı hep 1'e 2 oranında büyür. Aynı yordam (1; 0)'dan başlarsa (1,8; 1,6)'ya iner. Adam sıfırdan başlayınca iki katsayıyı eşit adımlarla büyütür ve (1,667; 1,667)'de durur. Üçünün de eğitim kaybı sıfır. Yeni bir girdi, (2; 1) geldiğinde sırasıyla 4, 5,2 ve 5 derler.

Kayıp bu üçü arasında tercih yapmaz. Modelin ne kadar karmaşık olduğunu da saymaz; rastgele etiketleri ezberleyen ağ aynı sıfırı alır. Tercihi eniyileyicinin adımları, başladığı nokta ve mimari birlikte yapar. Kayba yazılmamış bu tercihin adı **örtük düzenlileştirme** (implicit regularization).

En temiz kanıtı Daniel Soudry ve arkadaşları 2018'de JMLR'de verdi. İki sınıfı bir doğruyla ayrılabilen veride, üstel biçimli bir kayıpla çalışan gradyan inişi, kaybı sıfıra götüren sonsuz çoklukta ayırıcı arasından belirli birine yaklaşır: iki sınıfa olan en küçük uzaklığı en büyükleyen ayırıcıya. Bu özel durumda başlangıç ve adım boyu varılan yönü değiştirmez, Adam gibi uyarlamalı yöntemler değiştirir.

Derin ağda elimizde kanıt yerine ölçüm var ve orada başlangıç da önemli olabiliyor. Mohua Das ve arkadaşlarının 2026 tarihli ön baskısında bir ResNet-9, düşük öğrenme oranlı SGD ile her koşuda en az yüzde 99,5 eğitim doğruluğuna ulaştı. Test doğruluğu ise yalnızca başlangıç ağırlıklarının ölçeğine göre yaklaşık yüzde 85 ile 59 arasında değişti. Aynı fark Adam'la birkaç puana indi.

## Gürültüyü ezberlemek ne zaman zarar vermiyor

Gürültüyü ezberlemenin bir bedeli olmasını bekleriz; 2\. makaledeki tek çekilişte test hatası en iyi eğrininkinden dörtte bir fazlaydı. Şekil 3'ün sağında ise bedel neredeyse kayboluyor.

Peter Bartlett ve arkadaşları 2020'de PNAS'ta doğrusal regresyonda bunun ne zaman olduğunu tam olarak ayırdı. Koşul, girdilerin kovaryans matrisinin özdeğerlerinde. 92\. makalenin diliyle, büyük özdeğerli birkaç yönde girdi gerçekten değişir; küçük özdeğerli yönlerde neredeyse yerinde durur. Ezberlenen gürültü bu ikinci tür yönlere yazılırsa zararı küçüktür, çünkü oradaki yanlış katsayı yeni bir girdide hep küçük bir sayıyla çarpılır. Bunun için önemsiz yönlerin sayısı örnek sayısını **belirgin biçimde** aşmalı ki yük paylaşılsın.

İkinci bir koşul daha var: bu yönlerin toplam ağırlığı örnek sayısının yanında küçük kalmalı. Şekil 3'ün en sağı, aşılınca ne olduğunu gösteriyor. En küçük çözüm, gürültüyle birlikte asıl etkinin bir bölümünü de önemsiz yönlere dağıtır. 200 yönün toplam varyansı 200 × 0,01 = 2'dir; asıl katsayı kabaca 20 ÷ (20 + 2) ile çarpılıp 2'den 1,82'ye iner. Bu, Şekil 1'deki 4 ÷ (4 + 1,5) ile aynı biçimde bir küçültmedir: fazla boyut, kimse yazmadan ceza gibi davranır. 1.200 yönde toplam 12 olur, katsayı 1,25'e kadar ezilir ve bu kez yanlılık hatayı yeniden yükseltir.

Derin ağlarda ezber çoğu zaman bedava değil. Neil Mallinar ve arkadaşları 2022'de üç durum ayırdı: zararsız, ılımlı ve felaket. Eğitim hatası sıfıra inene kadar eğitilen derin ağlar ortadakine düştü; gürültü testte iz bırakıyor ama tahmini çökertmiyor. Erken durdurulanlar zararsız sınıftaydı. Kuramda iki katmanlı ağlar için zararsızlık koşulları 2022'den beri kanıtlanıyor. Alışıldık biçimde eğitilen derin ağlar için Aralık 2026 itibarıyla böyle bir sonuç bulamadık.

## Ezber bir kusur değil, bir bütçe kalemi

Eğitim kümesinde tek bir fotoğrafı olan nadir bir kuş türü düşün. Yanında da yanlış etiketlenmiş bir serçe fotoğrafı olsun. Eğitim sırasında ikisi aynı görünür: kurala uymayan, tek kalmış birer örnek. Yordam ikisini ayıramadığı için ya ikisini de ezberler ya da ikisini de atar. Atarsa o türden gelecek yeni fotoğrafı da kaçırır. Vitaly Feldman'ın 72\. makalede andığımız STOC 2020 kanıtının özü budur: nadir türlerin toplamda çok yer tuttuğu veride gürültüyü ezberlemek, nadir örneği kaçırmamanın bedelidir. Bütçenin gideri oynaklık, geliri nadir örnekler.

Feldman ile Chiyuan Zhang'ın NeurIPS 2020 çalışması bu geliri ölçtü. Verinin rastgele yüzde 70'iyle eğitilmiş 2.000 ImageNet modelinde, bir örneği gören modeller onu görmeyenlerden ne kadar daha sık biliyorsa, örneğin ezber değeri odur. Örneklerin yaklaşık yüzde 32'sinde bu değer 0,3'ün üstündeydi. Bunları eğitimden çıkarmak test doğruluğunu **3,4 puan**, aynı sayıda rastgele örneği çıkarmak 2,6 puan düşürdü. Ezberlenen örnekler ortalama bir örnekten daha yararlıydı.

Gelirin sınırı var. Binlerce serçe fotoğrafı arasındaki tek yanlış etiketi ezberlemek kimseye yaramaz, çünkü ona benzeyen yeni örnekler ötekilerden öğrenilir. Rastgele etiket deneyi bunun ucudur: her şey ezberlenmiş, gelir sıfır.

## Genellemeyi ölçen sayılar ne kadar iyi ölçüyor

Aileye bakan sınırlar yetmeyince eğitilmiş modelin kendisine bakan onlarca ölçü önerildi. Bazıları ağırlıkların büyüklüğüne, yani normlarına bakar. Keskinlik ölçüleri, 95\. makaledeki gibi, ağırlıklar biraz oynatılınca kaybın ne kadar arttığına bakar. PAC-Bayes sınırları bu sarsıntıya dayanıklılığı, çözümün başlangıçtan ne kadar uzaklaştığıyla birlikte hesaba katar.

Yiding Jiang ve arkadaşları ICLR 2020'de bunları sınadı. CIFAR-10 ve SVHN'de hiperparametreleri sistematik olarak değiştirip **10.000'den fazla** küçük evrişim ağı eğittiler, her biri için **40'tan fazla** ölçü hesapladılar ve ölçünün verdiği sıranın genelleme açığının sırasıyla ne kadar tuttuğuna baktılar. Keskinlik ve PAC-Bayes ölçüleri en iyi sonucu verdi.

Norm ölçülerinin birçoğu ise **ters yönde** çıktı. Bir matrisin girdisini en çok kaç kat uzatabildiğine spektral norm denir. Katmanların spektral normlarının çarpımına dayanan sınırın sıra ilişkisi −0,537'ydi: rastgele seçilen dört ağ çiftinin yaklaşık üçünde yanlış ağı işaret ediyordu. Çiftler yalnız derinlikte ayrılınca ilişki −0,908'e iniyordu.

Bu ölçü, test hatasına kuramsal bir **üst sınır** olarak türetilmişti ve matematiği doğru. Doğru bir sınır modelleri nasıl ters sıralar? Gerçek hataları 0,05 ve 0,10 olan iki ağ düşün; sınırlar sırasıyla 40 ve 12 desin. İkisi de doğrudur, çünkü gerçek hata ikisinde de sınırın altında. Sıraları ise terstir. Sınır geçerli olmak için gerçek hatanın üstünde durmak zorundadır, onunla birlikte artıp azalmak zorunda değildir. Burada olan da bu: normların çarpımı katman eklendikçe büyüyebilir, bu ağlarda ise derinleşmek açığı küçültmüştü.

İyi çıkan bir ilişkiye de temkinle bakmak gerekir. Öğrenme oranı hem ölçüyü hem genellemeyi değiştiriyorsa ikisi birlikte oynar, biri ötekini açıklamasa da. Yazarlar bu yüzden bir hiperparametreyi değiştirip kalanların hepsini sabit tuttu, ilişkiyi bu küçük gruplarda hesaplayıp ortaladı. Yalnız derinliği bilen, başka hiçbir şey bilmeyen bir ölçü düz hesapta 0,362 alıyor, bu hesapta 0,11'e düşüyordu.

Sonraki ölçümler bu temkini haklı çıkardı. Gintare Karolina Dziugaite ve arkadaşları aynı yıl, en zorlu koşullarda hiçbir ölçünün yazı turadan iyi olmadığını buldu. Maksym Andriushchenko ve arkadaşları 2023'te daha yeni düzeneklerde keskinliğin genellemeden çok öğrenme oranı gibi eğitim ayarlarını yansıttığını ölçtü. Ayrılmış bir test kümesinin yerini güvenle tutan bir sayı bilmiyoruz.

## Bütün bölümün altındaki varsayım

Test kümesi de ancak yeni örnekler eğitim verisiyle aynı kaynaktan geliyorsa söz verir. 79\. makalede bu bozulunca, yani dağılım kayınca ne olduğunu görmüştük: başka bir hastaneye geçince doğruluk yüzde 93,2'den 70,3'e iniyordu.

Yanlılık ile oynaklık o zaman ortadan kalkmaz, başka girdilerde hesaplanır ve çoğu kez büyür. Eğimi 2 olan bir doğruyu 20 örnekten kestirip 0,9 ile çarptığını düşün; gürültü 1,5 olsun. Test girdileri eğitimdekiler gibi yayılmışsa yanlılığın karesi 0,04, oynaklık 0,068'dir. Girdiler üç kat geniş yayılınca ikisi de dokuz katına, 0,36 ve 0,61'e çıkar. Eski test kümesindeki sayı bunu göstermez.

### Sırada ne var

Yanlılık, oynaklık ve ezber sinir ağlarına özgü değil; buradaki iki hesapta ağ yoktu. Bir sonraki makale aynı muhasebeyi sinir ağlarından eski ve hâlâ güçlü birer taban çizgisi olan yöntemlere uyguluyor.

## Kaynakça

- Geman, S., Bienenstock, E. & Doursat, R. (1992). *Neural Networks and the Bias/Variance Dilemma*. Neural Computation 4(1), 1–58. [Bağlantı](https://doi.org/10.1162/neco.1992.4.1.1)
- Pfau, D. (2013). *A Generalized Bias-Variance Decomposition for Bregman Divergences*. Çapraz entropideki ayrışımın kanıtı. [Bağlantı](http://davidpfau.com/assets/generalized_bvd_proof.pdf)
- Zhang, C., Bengio, S., Hardt, M., Recht, B. & Vinyals, O. (2017). *Understanding deep learning requires rethinking generalization*. ICLR 2017. [Bağlantı](https://openreview.net/forum?id=Sy8gdB9xx)
- Vapnik, V. N. & Chervonenkis, A. Y. (1971). *On the Uniform Convergence of Relative Frequencies of Events to Their Probabilities*. Theory of Probability and Its Applications 16(2), 264–280. [Bağlantı](https://doi.org/10.1137/1116025)
- Nagarajan, V. & Kolter, J. Z. (2019). *Uniform convergence may be unable to explain generalization in deep learning*. NeurIPS 2019. [Bağlantı](https://papers.nips.cc/paper_files/paper/2019/hash/05e97c207235d63ceb1db43c60db7bbb-Abstract.html)
- Belkin, M., Hsu, D., Ma, S. & Mandal, S. (2019). *Reconciling modern machine-learning practice and the classical bias–variance trade-off*. Proceedings of the National Academy of Sciences 116(32), 15849–15854. [Bağlantı](https://doi.org/10.1073/pnas.1903070116)
- Yang, Z., Yu, Y., You, C., Steinhardt, J. & Ma, Y. (2020). *Rethinking Bias-Variance Trade-off for Generalization of Neural Networks*. ICML 2020. [Bağlantı](https://arxiv.org/abs/2002.11328)
- Nakkiran, P., Kaplun, G., Bansal, Y., Yang, T., Barak, B. & Sutskever, I. (2020). *Deep Double Descent: Where Bigger Models and More Data Hurt*. ICLR 2020. [Bağlantı](https://openreview.net/forum?id=B1g5sA4twr)
- Curth, A., Jeffares, A. & van der Schaar, M. (2023). *A U-turn on Double Descent: Rethinking Parameter Counting in Statistical Learning*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/aec5e2847c5ae90f939ab786774856cc-Abstract-Conference.html)
- Soudry, D., Hoffer, E., Nacson, M. S., Gunasekar, S. & Srebro, N. (2018). *The Implicit Bias of Gradient Descent on Separable Data*. Journal of Machine Learning Research 19(70), 1–57. [Bağlantı](https://www.jmlr.org/papers/v19/18-188.html)
- Das, M., Beneventano, P., Dey, S., McKinley, G. H. & Poggio, T. (2026). *Do Deep Networks Forget Initialization? A Forgetting-Time View of Practical Inductive Bias*. Ön baskı. [Bağlantı](https://arxiv.org/abs/2605.29152)
- Bartlett, P. L., Long, P. M., Lugosi, G. & Tsigler, A. (2020). *Benign overfitting in linear regression*. Proceedings of the National Academy of Sciences 117(48), 30063–30070. [Bağlantı](https://doi.org/10.1073/pnas.1907378117)
- Mallinar, N., Simon, J. B., Abedsoltan, A., Pandit, P., Belkin, M. & Nakkiran, P. (2022). *Benign, Tempered, or Catastrophic: A Taxonomy of Overfitting*. NeurIPS 2022. [Bağlantı](https://arxiv.org/abs/2207.06569)
- Cao, Y., Chen, Z., Belkin, M. & Gu, Q. (2022). *Benign Overfitting in Two-layer Convolutional Neural Networks*. NeurIPS 2022. [Bağlantı](https://arxiv.org/abs/2202.06526)
- Feldman, V. (2020). *Does Learning Require Memorization? A Short Tale about a Long Tail*. STOC 2020. [Bağlantı](https://doi.org/10.1145/3357713.3384290)
- Feldman, V. & Zhang, C. (2020). *What Neural Networks Memorize and Why: Discovering the Long Tail via Influence Estimation*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/1e14bfe2714193e7af5abc64ecbd6b46-Abstract.html)
- Jiang, Y., Neyshabur, B., Mobahi, H., Krishnan, D. & Bengio, S. (2020). *Fantastic Generalization Measures and Where to Find Them*. ICLR 2020. [Bağlantı](https://openreview.net/forum?id=SJgIPJBFvH)
- Dziugaite, G. K., Drouin, A., Neal, B., Rajkumar, N., Caballero, E., Wang, L., Mitliagkas, I. & Roy, D. M. (2020). *In Search of Robust Measures of Generalization*. NeurIPS 2020. [Bağlantı](https://arxiv.org/abs/2010.11924)
- Andriushchenko, M., Croce, F., Müller, M., Hein, M. & Flammarion, N. (2023). *A Modern Look at the Relationship between Sharpness and Generalization*. ICML 2023. [Bağlantı](https://arxiv.org/abs/2302.07011)
