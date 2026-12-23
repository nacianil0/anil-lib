---
article_id: article_82d5dc14-e5af-46cf-8d49-08c01632e40e
title: "Görüntü ve Video Üretimi: Difüzyona Giriş"
slug: goruntu-ve-video-uretimi-difuzyona-giris
category: multimodal-and-future
level: intermediate
reading_order: 83
summary: "Rastgele gürültüden bir resim nasıl çıkar? Bu yazı, ağa yalnız eklenen gürültüyü bulmayı öğretmenin neden yettiğini, üretimin bedelinin nerede ödendiğini ve sonucu ölçen tek sayının neyi göremediğini gösteriyor."
tags:
  - difuzyon
  - goruntu-uretimi
  - video-uretimi
  - kilavuzluk
  - ornekleyici
content_hash: sha256:a685a02da7370e158b877376066842c7ed8c3d3a74307a67e4d738adbbc47525
classification_version: 1
classification_batch: 20
revised_at: "2026-12-24"
revision_note: "Dört yanlış düzeldi: taslağın neden bulanık olduğu, az adımın yalnız örnekleyiciye bağlı sanılması, kılavuzluğun sıcaklıkla bir tutulması, eğitim resimlerinin hangi modellerden çıkarıldığı."
---
## Ters yöndeki soru

Dil modeli bir metni token token yazar; her seçim diziye eklenir ve geri alınmaz (10\. makale). Son iki makalede model görüntüyü ve sesi okuyordu, şimdi bir görüntüyü ya da videoyu **üretecek**. Aynı yol burada da kurulabilir: resmi parçalara böl, parça parça yazdır. Görüntü tarafında baskın aile ise uzun süre başka bir yerden geldi ve fikri şu: resmi parça parça yazmaya çalışma. Bütün tuvali birden, kötü bir hâlde üret, sonra defalarca düzelt.

Buradaki "kötü hâl", her pikseli rastgele seçilmiş bir karıncalanmadır. Bir ağa böyle bir tuvalden kedi çıkarmayı öğretmek istediğinde önce veri eksiktir: hangi karıncalanmanın hangi kediye dönüşmesi gerektiğini kimse bilmez. Eğitim için gereken doğru cevap nereden gelecek?

## Bozmak tasarımdır, geri getirmek öğrenilir

Doğru cevabı kendin hazırlarsın. Temiz bir resmi alıp gürültüyle bozarsan hangi gürültüyü eklediğini bilirsin; ağa soracağın sorunun cevabı elindedir. Fikrin ilk hâli Jascha Sohl-Dickstein ve arkadaşlarının ICML 2015'te sunduğu çalışmada duruyor ve bugün **difüzyon** (diffusion) adıyla biliniyor. Kurulum iki yönlü. **İleri yön** veriyi adım adım bozar: her adımda görüntüye küçük bir miktar Gauss gürültüsü eklenir, yeterince adım sonra geriye yapısı olmayan bir gürültüden başka bir şey kalmaz. **Geri yön** bu bozulmayı tersine çevirmeyi öğrenir.

Gauss gürültüsü, her piksel için ayrı çekilen rastgele bir sayıdır; çoğu 0'a yakındır, büyükleri seyrektir. Hangi adımda ne kadar ekleneceğini söyleyen gürültü çizelgesini biz seçiyoruz. Çizelge de eğitimle ayarlanabilirdi, 2015'teki çalışma bunu denemişti; elle seçilen sabit bir çizelge de yetiyor.

Eğitimi kolaylaştıran ikinci özellik, temiz resimden istediğin adımdaki bozuk resme tek hamlede gidebilmek. Birbirinden bağımsız Gauss gürültülerinin toplamı yine bir Gauss gürültüsüdür, bu yüzden üst üste eklenen yüzlerce küçük gürültü tek bir büyük gürültüye denktir. Bozuk görüntü, temiz görüntünün küçültülmüş bir kopyası ile ölçeklenmiş bir gürültünün toplamı olur. Sembolle, her piksel için:

`x_t = a · x_0 + b · ε`

Burada `x_0` temiz pikselin değeri, `ε` ortalaması 0 ve varyansı 1 olan Gauss gürültüsünden çekilmiş bir sayı, `a` ile `b` ise çizelgeden hesaplanan iki katsayıdır. Varyans, sayıların ortalamadan ne kadar yayıldığını ölçer: sapmaların karelerinin ortalamasıdır. Varyans 1 iken çekilen sayıların yaklaşık üçte ikisi −1 ile 1 arasına düşer. Bir sayıyı 0,5 ile çarpmak varyansını dörtte birine indirir, bağımsız iki şey toplanınca da varyansları toplanır. Temiz piksellerin varyansı da 1 dolayındaysa, katsayıların kareleri toplamını 1 tutmak (`a² + b² = 1`) gürültü eklendikçe resmin ölçeğini korur.

`a²`'ye **sinyal payı** diyelim: o adımda resmin ne kadarının hâlâ temiz görüntüden geldiğinin ölçüsü. Adımlar ilerledikçe sinyal payı 1'den 0'a iner. Kaynakta `a` katsayısı `√ᾱ_t` diye yazılır; okurken aynı nesne olduğunu bilmek yeter. Sinyal payının 0,25'e düştüğü adımda `a = 0,5`, `b = √0,75 ≈ 0,87`'dir; varyansı 1 olan bir resimde yayılımın artık dörtte biri temiz resimden, dörtte üçü gürültüden gelir.

Jonathan Ho ve arkadaşlarının NeurIPS 2020'de sunduğu çalışma bu çerçeveyi çalışır hâle getiren sadeleştirmeyi yaptı: ağ, **eklenmiş olan gürültüyü** tahmin ediyor. Eğitim döngüsü şu: bir eğitim görüntüsü al, rastgele bir adım numarası seç, o adıma karşılık gelen gürültüyü ekle, modele bozuk görüntüyü ve adım numarasını ver, "hangi gürültüyü ekledim" diye sor. Kayıp, gerçek gürültü ile tahmin edilen gürültü arasındaki ortalama karesel hata; 2\. makalede kurduğumuz kaybın burada, başka bir soruya bağlanmış hâli. Çalışmada bin adım var ve her adımda eklenen gürültünün varyansı 0,0001'den 0,02'ye doğrusal olarak artıyor. Bu çizelgeyle sinyal payı yaklaşık 368. adımda 0,25'e, son adımda 0,00004'e iniyor (kendi hesabımız).

![İki satırlı akış şeması. Üst satır ileri yön, soldan sağa dört kutu: temiz görüntü, azıcık gürültülü, çok gürültülü, saf gürültü. Altında iki not: gürültü çizelgesini biz seçeriz, burada bilinmeyen yoktur; sıfırıncı adımdan herhangi bir adıma tek hamlede gidilir. Alt satır geri yön, aynı kutular sağdan sola izlenir. Altında üç not: her adımda ağ eklenmiş olan gürültüyü tahmin eder; kayıp, gerçek gürültü ile tahmin arasındaki ortalama karesel hatadır; adım numarası ağa girdi olur, tek ağ bütün gürültü düzeylerini öğrenir. En altta sayısal örnek: sinyal payı 0,25 iken görüntünün katsayısı 0,5, gürültününki yaklaşık 0,87, kareleri toplamı 1.](assets/bozmak-ve-geri-getirmek.svg "Şekil 1 — İleri yön tasarımdır, geri yön öğrenilir")

Şekil 1'de geri yönün bütün oklarını aynı ağ taşıyor; bin düzey için bin ayrı ağ gerekmiyor. Tek bir ağ, bin farklı zorluk derecesindeki aynı soruyu cevaplıyor: "Bu düzeyde, bu resme hangi gürültü karışmış?" Gürültü düzeyi ağa girdi olarak verildiği için ağ hangi zorlukta çalıştığını biliyor.

### Gürültüyü bilen, resmi de bilir

Bizim istediğimiz resim, ağın tahmin ettiği ise gürültü. Yukarıdaki denklem ikisini birbirine bağlar: `x_t` elimizde, `a` ile `b` çizelgeden biliniyor; bilinmeyen yalnızca `x_0` ile `ε`. Birini bilen ötekini bulur: `x_0 = (x_t − b · ε) / a`. Gürültüyü tahmin eden bir ağ, temiz resmin bir taslağını da vermiş olur.

Tek bir piksel üzerinde izleyelim; sayılar açıklama amaçlı, kendi seçimimiz. Temiz pikselin değeri `x_0 = 0,8`, çekilen gürültü `ε = −0,4`, sinyal payı 0,25 (yani `a = 0,5`, `b ≈ 0,87`). Bozuk piksel: `0,5 × 0,8 + 0,87 × (−0,4) = 0,40 − 0,35 = 0,05`. Ağ yalnızca bu 0,05'i ve adım numarasını görüyor. Gürültüyü tam bilseydi `(0,05 + 0,87 × 0,4) / 0,5 ≈ 0,80` ile temiz değeri geri bulurdu. Biraz yanılıp `−0,3` derse kestirimi `(0,05 + 0,26) / 0,5 ≈ 0,62` olur.

Şimdi bir tur atalım. Elimizde iki tahmin var: temiz değer için 0,62, gürültü için −0,3. İkisini aynı formüle, bu kez daha az gürültülü bir düzeyin katsayılarıyla koyarız. Yeni düzeyin sinyal payı 0,50 olsun; `a` da `b` de yaklaşık 0,71'dir ve yeni piksel `0,71 × 0,62 + 0,71 × (−0,3) ≈ 0,23` çıkar. Ağ sonraki turda bu daha az gürültülü 0,23'e bakıp yeni bir tahmin yapar. Üretim bu turun tekrarıdır: her pikseli Gauss gürültüsünden çekilmiş bir tuvalle başlar, her turda temiz resmin taslağı çıkarılır ve tuval biraz daha az gürültülü bir düzeye taşınır. Turların kaç tane olacağını ve nasıl atılacağını belirleyen yönteme **örnekleyici** (sampler) deniyor.

İlk taslakta durulamaz ve bunun nedeni ağın yetersizliği değildir. Temiz pikselin yalnız 0,8 ya da −0,8 olabildiği, ikisinin eşit sıklıkta görüldüğü bir dünya düşün. Sinyal payı 0,25 iken eldeki 0,05'e iki yoldan gelinir: temiz değer 0,8 ve gürültü −0,40, ya da temiz değer −0,8 ve gürültü 0,52. İki gürültü de sık rastlanan boydadır, bu yüzden iki olasılık birbirine çok yakın çıkar: 0,51 ve 0,49. Karesel hatayı en küçük yapan cevap, değerlerin bu olasılıklarla tartılmış ortalamasıdır: `0,51 × 0,8 + 0,49 × (−0,8) ≈ 0,02`. Kusursuz bir ağ da bunu söyler, oysa bu dünyada 0,02 diye bir piksel yok. Resimde bunun karşılığı bulanıklıktır: aynı gürültülü tuvale uyan farklı yüzlerin ortalaması bulanık bir yüzdür.

Aynı piksel, aynı gürültüyle, sinyal payı 0,81 olan düzeyde `0,9 × 0,8 + 0,44 × (−0,4) ≈ 0,55` olurdu ve en iyi tahmin 0,78'e çıkardı. Çünkü 0,55'e −0,8'den gelmek için 2,9 gibi çok seyrek bir gürültü gerekir. Gürültü azaldıkça olasılıklardan biri ağır basar, taslak keskinleşir. İlk turlar kaba hatları belirler, ayrıntı sonrakilere kalır.

Tek hamleye izin vermeyen ikinci neden, temiz resme dönerken `a`'ya bölmemiz. Sinyal azaldıkça aynı hata büyür: gürültü tahminindeki 0,1'lik bir yanılgı temiz piksele sinyal payı 0,81'de 0,05, 0,25'te 0,17, 0,01'de 1,0 olarak yansır. Sinyal sıfırsa gürültüyü bilmek resim hakkında hiçbir şey söylemez. Çok adımda erken bir yanlışı sonraki turlar düzeltir; birkaç adımda buna yer kalmaz. Az adımda üretmeyi hedefleyen yöntemler bu yüzden ağa başka bir şey tahmin ettirir: temiz resmin kendisini ya da resim ile gürültünün bir karışımını.

Özgün örnekleyici her turda bir de taze gürültü ekler: yeni tuvali tek tepeli bir Gauss dağılımından çeker. Bu, adım küçükse doğrudur. İki değerli dünyada 0,05'ten bir hamlede temize yakın bir düzeye atlarsan sonuç ya 0,8'in ya −0,8'in yakınındadır; tek tepe ikisini birden anlatamaz. Biraz daha az gürültülü bir düzeye geçmek ise 0,05'in çevresinde küçük bir kaymadır ve tek tepe yeter. Özgün düzenin adımları bu yüzden küçük ve çok sayıdadır.

## Bedel adım sayısıdır

Tek bir görüntü için ağ bin kez çalıştırılıyor ve adımlar birbirini beklemek zorunda. Bu yönüyle iş, 26\. makaledeki adım adım üretime benziyor. Çipi bekleten ise farklı: orada her token için bütün ağırlıklar bellekten yeniden okunuyordu; burada ağırlıklar her okunduğunda bütün tuval birden işlenir, bu yüzden hızı ön dolumdaki gibi hesap sınırlar. Ucuzlatmanın iki yolu da buradan çıkar: daha az adım atmak ya da her adımın hesabını küçültmek.

Jiaming Song ve arkadaşlarının ICLR 2021'de sunduğu çalışma bu bedeli **modeli yeniden eğitmeden** düşürdü. Gözlem şu: ağ eğitilirken resim rastgele bir düzeye tek hamlede götürülüyordu. Eğitim hedefi her düzeydeki bozuk resmin nasıl dağıldığına bağlıdır; düzeylerin birbirine nasıl bağlandığı hedefe girmez. O hâlde aynı ağ, düzeylerin yalnız bir bölümünde de çalıştırılabilir.

Önerdikleri belirlenimci örnekleyici, yukarıdaki piksel turunu taze gürültü eklemeden yapar. 0,62 ve −0,3 ile sinyal payı 0,50 olan düzeye geçmiştik; aynı iki sayıyla payı 0,81 olana da geçilir: `0,9 × 0,62 + 0,44 × (−0,3) ≈ 0,43`. Formül ne kadar uzağa gittiğini sormuyor. Küçük adım şartı, her turda zar atan ve zarı tek tepeli bir dağılımdan çeken örnekleyici içindi. Burada zar yalnız en başta, tuval çekilirken atılır: aynı başlangıç gürültüsü hep aynı resme gider, yeni resim isteyen yeni gürültü çeker. Uzun adım yine de bedava değildir, çünkü tuval henüz bulanık olan bir taslağa güvenerek daha uzağa taşınır.

Şekil 2 aynı ağı iki örnekleyiciyle çalıştırıyor. Sonucu ölçen sayı FID: üretilen görüntüler kümesi ile gerçek görüntüler kümesi arasındaki uzaklık; küçük olan iyidir. Veri CIFAR-10, yani 32×32 piksellik küçük resimler.

![İki sütunlu tablo; satırlar örnekleme adım sayısı 10, 20, 50, 100 ve 1000. Sütunlar CIFAR-10 üzerinde FID değeri; birinci sütun rastgeleliği açık olan özgün örnekleyici, ikinci sütun rastgeleliği kapatan belirlenimci örnekleyici. Değerler sırasıyla 367,43 ve 13,36; 133,37 ve 6,84; 32,72 ve 4,67; 9,99 ve 4,16; 3,17 ve 4,04. Tablonun altında üç kayıt: iki sütun aynı eğitilmiş modeli kullanır, fark yalnızca örnekleyicidir; düşük FID iyidir; ve bin adımda özgün örnekleyici öne geçerken elli adımda arada yedi kattan fazla fark vardır.](assets/adim-sayisi-ve-orneklendirici.svg "Şekil 2 — Aynı model, iki örnekleyici: adım sayısının bedeli")

Her satırda iki sayıyı yan yana oku. Bin adımda iki örnekleyici birbirine yakın, özgün olan bir tık önde. Elli adımda ise arada yedi kattan fazla fark var. Ağ aynı, ağırlıklar aynı, atlanan düzeyler de aynı; değişen, her adımdan sonra resme taze gürültü eklenip eklenmediği.

Özgün örnekleyiciyi az adımda çökerten de o gürültü. Tablodaki sürüm, ekleyeceği miktarı iki düzey arasındaki farka göre seçer. Sinyal payı 0,50'den 0,51'e geçerken yeni düzeyin öngördüğü gürültü varyansı 0,49'dur, resimdeki de 0,49. Pay 0,50'den 0,98'e atladığında düzey 0,02 der, resimde ise yine 0,49 vardır (kaynağın formülüyle kendi hesabımız). Ağ yalnız düzeyin söylediği kadar gürültü arar, fazlası resimde kalır.

Farkın büyüklüğü bu yüzden sürüme bağlı. Tablodaki, Ho ve arkadaşlarının CIFAR-10 örnekleri için kullandığı büyük varyanslı sürümdür. Aynı çalışmanın ölçtüğü öbür varyans seçimi, resimdeki toplam gürültüyü yeni düzeyin öngördüğüne eşit tutar; elli adımda 8,01 alır ve fark 1,7 kata iner. Bu sürüm bin adımda da 4,73 ile belirlenimcinin gerisindedir.

Buradan iki ayrı sonuç çıkar. Kaç adım atacağına eğitim bittikten sonra, üretirken karar verirsin. Az adımla ne kadar iyi sonuç alacağın ise iki şeye bağlıdır: adımları nasıl attığına ve ağa. Belirlenimci örnekleyici bile 100 adımda 4,16 alırken 10 adımda 13,36'ya geriliyor. Daha aşağı inmek için ağı buna göre eğitmek gerekir.

İlk yaygın yol damıtma (distillation) oldu. Tim Salimans ve Jonathan Ho'nun ICLR 2022'de sunduğu çalışma, öğretmen modelin iki adımını öğrenciye tek adımda öğretiyor ve bunu tekrarlıyor: her turda adım sayısı yarıya iniyor. Az adım burada bulanıklık getirmek zorunda değil: aynı tuvale birçok resim uyar, ama öğretmen o tuvalden zar atmadan ilerlediği için tek bir sonuca varır. Öğrenci ortalamayı değil bu sonucu öğrenir. CIFAR-10'da dört adımda 3,0 FID bildiriyorlar. Tek adımda bu yöntem 8,34, Yang Song ve arkadaşlarının ICML 2023'te sunduğu yöntem 3,55 alıyor; ikisi aynı tabloda ölçülmüş. Öğretmen şart da değil: Zhengyang Geng ve arkadaşlarının 2025'te sıfırdan eğittiği bir model, ImageNet 256×256'da tek adımda 3,43 alıyor; veri kümesi başka olduğu için bu sayı CIFAR-10'dakilerle karşılaştırılmaz.

## Maliyeti uzayda ödemek

İkinci bedel ağın **neyin üzerinde** çalıştığından geliyor. Robin Rombach ve arkadaşlarının CVPR 2022'de sunduğu çalışma, piksel uzayındaki difüzyonun faturasını açılışında yazıyor: eğitilmiş bir modelden elli bin örnek üretmek, veri merkezi sınıfı tek bir ekran kartında (A100) yaklaşık beş gün alıyor.

Çalışmanın hamlesi, difüzyonu küçültülmüş bir resim üzerinde yürütmek. Bunun için önce bir **otokodlayıcı** (autoencoder) eğitiliyor. Kodlayıcısı resmi küçük bir sayı ızgarasına indiriyor, çözücüsü o ızgaradan resmi geri açıyor. Bu ızgaraya gizil (latent) deniyor; difüzyonun bütün adımları orada atılıyor, çözücü en sonda bir kez çalışıyor. İndirgeme çarpanı kenar uzunluğunu böler: 8 çarpanıyla 256×256 piksellik resim 32×32'lik bir ızgaraya iner ve ağ her adımda 64 kat az konuma bakar. Bu kadar küçültmenin göze az görünmesinin nedeni, bir resimdeki bilginin çoğunun gözün seçemediği ince ayrıntıya gitmesidir. O ayrıntıyı bir kez atmak, her adımda yeniden işlemekten ucuzdur.

İndirgeme çarpanı bir tasarım değişkeni ve çalışma onu tarıyor: çarpan 1 (yani piksel uzayı) eğitimi çok yavaşlatıyor, çarpan 32 fazla şey siliyor, 4 ile 16 arası verimlilik ile sadakat arasında iyi bir denge kuruyor, en kaliteli sonuçlar 4 ve 8'de. Sıkıştırma her yerde aynı soruyu soruyor: neyi atmaya razısın?

Her adımda çalışan ağ da değişti. Difüzyon modelleri uzun süre U-Net adı verilen evrişimli bir omurga kullandı. Evrişim yalnız komşu konumlara bakar; yakın piksellerin birbiriyle ilgili olduğu varsayımı ağın yapısına gömülüdür. William Peebles ve Saining Xie'nin ICCV 2023'te sunduğu çalışma bu omurgayı 7\. makalenin mimarisiyle değiştirdi: gizil ızgara yamalara bölünüp bir Transformer'a diziliyor. Varsayımın **zorunlu olmadığı** görüldü. Omurganın hesabı arttıkça FID düşüyor; bir geçişi 118,6 Gflop tutan en büyük sürüm, ImageNet 256×256'da o günün en iyisi olan 2,27'ye ulaşıyor. Bu sayı, sonraki bölümde anlatılan kılavuzlukla alınmış.

Patrick Esser ve arkadaşlarının ICML 2024'te sunduğu çalışma ise ağın neyi tahmin ettiğini değiştirerek adım sayısına dönüyor. Öne çıkardıkları **doğrultulmuş akışta** (rectified flow) ara resim, temiz resimle gürültünün düz karışımıdır ve ağ ikisinin farkını, yani tuvalin gideceği yönü tahmin eder. Amaç gürültüden resme giden yolu düzleştirmek: düz yolda uzun adım atınca az sapılır. Öğrenilen yön, taslakta gördüğümüz gibi yine birçok olası resmin ortalaması olduğu için yol tam düz çıkmaz; adım sayısı azalır ama kendiliğinden bire inmez.

## Kılavuzluk: isteme ne kadar sıkı uyulacak

Buraya kadar anlattığımız düzende hangi resmin çıkacağını söyleyen bir şey yok. Metinden görüntü üretmek için metnin ağa girmesi gerekiyor. Gizil difüzyon çalışması bunu 81\. makaleden tanıdığımız **çapraz dikkatle** yapıyor: istem bir metin kodlayıcısından geçirilip bir dizi vektöre çevriliyor, omurganın ara katmanlarına çapraz dikkat blokları ekleniyor ve görüntünün her konumu üretilirken metnin ilgili parçalarına bakılıyor. 81'de bu bağ görüntüyü dil modeline taşıyordu; burada ters yönde, dili görüntü üreticisine bağlıyor. Esser ve arkadaşlarınınki gibi sonraki modellerin bir bölümü, metin ve görüntü token'larını tek diziye koyup ikisini birbirine baktırıyor.

Koşula ne kadar sıkı uyulacağı ayrı bir düğmedir. Prafulla Dhariwal ve Alex Nichol'un NeurIPS 2021'de sunduğu çalışma ayrı bir sınıflandırıcı eğitiyor ve örnekleme sırasında onun gradyanıyla üretimi istenen sınıfa doğru itiyor. Bunun yükü, sınıflandırıcının gürültülü resimlerde ayrıca eğitilmesi. Jonathan Ho ve Tim Salimans'ın çalışması sınıflandırıcıyı ortadan kaldırdı: modeli eğitirken koşulu bir olasılıkla düşür, böylece aynı ağ hem koşullu hem koşulsuz tahmin yapmayı öğrensin. Aynı gürültülü tuvale bakan bu iki tahminin farkı, koşulun tek başına kattığı şeydir. O farkı büyütmek, tuvali herhangi bir resim olmaktan uzağa, istenen şeye özgü olana iter:

`ε̃ = ε_koşulsuz + s · (ε_koşullu − ε_koşulsuz)`

`s = 1` düz koşullu tahmindir, `s = 1,5` farkın yarısı kadar daha öteye uzanır. Bir piksel için koşulsuz tahmin 0,2, koşullu tahmin 0,4 ise `s = 1,5` ile yönlendirilmiş tahmin `0,2 + 1,5 × 0,2 = 0,5` olur. İki tahmin de 0,2 ise sonuç her katsayıda 0,2'dir; koşul o pikseli etkilemiyorsa itecek bir şey yoktur. Yöntemin adı sınıflandırıcısız kılavuzluk (classifier-free guidance). Kaynak okurken bir ayrıntıya dikkat: yöntemi tanıtan çalışma aynı düğmeyi bir eksiğiyle yazar (`w = s − 1`, yani orada `w = 0` kılavuzluksuzdur); burada her yerde `s` kullanılıyor.

Bedeli de var: her adımda ağ iki kez çalışır. Bir görüntünün işi böylece üç çarpana ayrılır: adım sayısı, bir geçişin hesabı, adım başına geçiş sayısı. Peebles ve Xie'nin en büyük modelinde, çalışmanın kullandığı 250 adımla `250 × 118,6 × 2 = 59.300` Gflop eder (kendi çarpımımız). Örnekleyici birinci çarpanı, gizil ızgara ikinciyi, kılavuzluk üçüncüyü değiştirir.

10\. makaledeki sıcaklıkla ortak yanı, yaptığı takas: ikisi de çeşitlilikten verip tek tek örneklerin kalitesini artırır. Ho ve Salimans da kılavuzluğu düşük sıcaklıkla "aynı ruhta" bir yöntem diye tanıtıyor. İşleyişleri ise ayrı. Sıcaklık modelin verdiği olasılıkları sivriltir ve koşula bakmaz; kılavuzluk tahmini koşulsuz olandan uzağa iter. Difüzyonda örneklemeyi düşük sıcaklık gibi doğrudan kısmak da denendi, bulanık ve düşük kaliteli resimler verdi.

Takas ölçülmüş durumda. Şekil 3, Peebles ve Xie'nin omurga çalışmasındaki en büyük modelin üç kılavuzluk ayarını veriyor.

![Üç satırlı tablo; satırlar kılavuzluk katsayısı yok, 1,25 ve 1,50. Sütunlar FID (düşük iyi), kesinlik (sadakat) ve kapsama (çeşitlilik). Kılavuzluksuz 9,62, 0,67 ve 0,67; katsayı 1,25 ile 3,22, 0,76 ve 0,62; katsayı 1,50 ile 2,27, 0,83 ve 0,57. Altında iki not: üç satır aynı eğitilmiş modeldir, ölçüm ImageNet 256×256 üzerindedir; kesinlik yükselirken kapsama düşer. En altta aynı yöntemin başka bir modelde daha geniş taranması, ImageNet 64×64: katsayı 1, 1,1, 2 ve 5 iken FID 1,80, 1,55, 12,6 ve 26,22.](assets/kilavuzlugun-takasi.svg "Şekil 3 — Kılavuzluk katsayısı: sadakat yukarı, çeşitlilik aşağı")

**Kesinlik** (precision) üretilen örneklerin ne kadarının gerçek veri kümesinin bölgesine düştüğünü, yani sadakati ölçer. **Kapsama** (recall) gerçek verinin ne kadarının modelin ürettiği bölgeye düştüğünü, yani çeşitliliği ölçer; 45\. makaledeki bulma oranının görüntü tarafındaki karşılığıdır. Tuomas Kynkäänniemi ve arkadaşlarının NeurIPS 2019'da sunduğu bu iki ölçü ters yönde hareket ediyor: kesinlik 0,67'den 0,83'e çıkarken kapsama 0,67'den 0,57'ye iniyor.

FID bu üç satırda hep düşüyor, ama düğme daha çok çevrilince geri yükseliyor. Ho ve Salimans'ın ImageNet 64×64 modelinde katsayı 1; 1,1; 2 ve 5 iken FID sırasıyla 1,80; 1,55; 12,6 ve 26,22. Akla gelen kural, katsayıyı FID'in en küçük olduğu yere sabitlemek. Şekil 3 bunun neden yetmediğini gösteriyor: 1,25'ten 1,50'ye geçerken FID 3,22'den 2,27'ye iyileşiyor, kapsama ise 0,62'den 0,57'ye düşüyor. Bir ürün için "her istemde makul bir görsel" gerekiyorsa yüksek katsayı doğru olabilir; bir veri kümesi üretilecekse çeşitliliğin azalması o işi bozar. Bulunan ayar başka bir düzene de olduğu gibi taşınmaz: Ho ve Salimans'ta en düşük FID 64×64 modelde 1,1, 128×128 modelde (256 adımla) 1,3 katsayısında çıkıyor.

## Zaman ekseni girince

Videoda her kareyi ayrı ayrı güzel çizmek yetmez. Hareket kareden kareye tutarlı olmalı ve saniyelerce kare belleğe sığmalı.

Jonathan Ho ve arkadaşlarının NeurIPS 2022'de sunduğu çalışma görüntü omurgasını zamana genişletiyor ve dikkati ikiye ayırıyor: her konum önce kendi karesindeki konumlara, sonra aynı yerin öteki karelerdeki hâline bakıyor. Bu, her konumun bütün karelerin bütün konumlarına bakmasından çok daha az hesap ister. Andreas Blattmann ve arkadaşlarının CVPR 2023'te sunduğu çalışma daha ekonomik bir yol öneriyor: **eğitilmiş bir görüntü modelini al**, uzamsal katmanları dondur, araya zamansal katmanlar ekle ve onları eğit. Görüntü verisi video verisinden çok daha bol; bu düzen bol olanı olduğu gibi kullanır, az olanı kareler arasındaki harekete harcar. Gizil ızgaradan resme dönen çözücü de video verisiyle ayarlanıyor, yoksa karelerde titreme kalıyor.

Omer Bar-Tal ve arkadaşlarının SIGGRAPH Asia 2024'te sunduğu çalışma, o güne kadar yaygın olan bir tasarım kararını eleştiriyor: önce birbirinden uzak anahtar kareler üret, sonra ikinci bir modelle aralarını doldur. Yazarlara göre hızlı hareket seyrek karelerde belirsizleşir. Saniyede birkaç kareyle bakılan bir yürüyüşte hangi bacağın öne geçtiği belli olmaz; arayı dolduran model de dar bir zaman penceresine baktığı için bunu düzeltemez. Kendi modelleri her temizleme adımında 5 saniyelik videonun bütün karelerini birlikte işliyor. Bunu 128×128 gibi küçük bir çözünürlükte yapabiliyor; büyütme yine kısa zaman pencereleriyle yürüyor.

Sonraki büyük açık modeller belleği sıkıştırmayla rahatlattı. Weijie Kong ve arkadaşlarının Aralık 2024'te, Wan ekibinin Mart 2025'te yayımladığı modellerde otokodlayıcı videoyu zamanda da küçültüyor: zamanda 4, iki kenarda 8'er kat. `4 × 8 × 8`, konum sayısını yaklaşık 256 kat azaltır ve bütün kareler aynı adımda birlikte temizlenebilir.

## Cetvelin kendisi

Bu alanın en bilinen sayısı FID. Martin Heusel ve arkadaşlarının NeurIPS 2017'de tanıttığı ölçü, gerçek görüntülerin ve üretilen görüntülerin bir görüntü sınıflandırıcısının ara katmanındaki temsillerini alıp her iki kümeye birer Gauss uydurur, yani her kümeyi ortalamasına ve yayılımına indirger; sonra iki Gauss arasındaki uzaklığı verir.

Tek sayı, hangi kusurun olduğunu söylemez. Temsil tek boyutlu olsaydı FID, ortalamaların farkının karesi ile standart sapmaların (varyansın karekökü) farkının karesinin toplamı olurdu. Gerçek verinin ortalaması 0, standart sapması 1 olsun. Yeri doğru ama çeşitliliği yarıya inmiş bir model (0 ve 0,5) 0,25 alır. Çeşitliliği tam ama yanlış yerde duran bir model (0,5 ve 1) de 0,25 alır.

Sayının kendisi de kayıyor. Min Jin Chong ve David Forsyth'in CVPR 2020'de sunduğu çalışma FID'in **yanlı** olduğunu gösteriyor. Aynı kaynaktan çekilen iki küme bile tıpatıp aynı olmaz ve uzaklık eksi çıkamayacağı için fark hep artı yöne yazılır. Tek boyutlu örnekte denedik: ikisi de aynı dağılımdan çekilen 50'şer sayının FID'i ortalama 0,06, 500'er sayınınki 0,006 çıkıyor; olması gereken 0. Bu fazlalığın boyu modelden modele değişir. A modeli B modelinden yalnızca yanlılık terimi küçük olduğu için daha iyi görünebilir ve sabit sayıda örnekle ölçmek bunu düzeltmez. Sadeep Jayasumana ve arkadaşlarının CVPR 2024'te sunduğu çalışma ise temsillerin Gauss dağılmadığını ve FID'in insan değerlendiricilerle çeliştiği durumları gösteriyor.

FID'in hiç bakmadığı bir şey daha var: resim, istenen şey mi? Jack Hessel ve arkadaşlarının EMNLP 2021'de altyazı puanlamak için önerdiği ölçü, metin ile görüntüyü aynı uzaya koyan bir modelle ikisinin yakınlığını ölçer ve metinden görüntü üretiminde de kullanılır. Ama tek bir yakınlık sayısı, üç kedi istenip iki kedi çizildiğini söylemez. Dhruba Ghosh ve arkadaşlarının NeurIPS 2023'te sunduğu ölçüt bu denetimi nesne düzeyine indiriyor: üretilen görüntüde istenen nesneler var mı, sayıları doğru mu, renkleri ve konumsal ilişkileri isteme uyuyor mu? Bunları bir nesne bulucu otomatik denetleyebiliyor. Tony Lee ve arkadaşlarının NeurIPS 2023'te sunduğu değerlendirme, 16\. makalede modelleri birçok ölçüyle yan yana koyan düzenin görüntü hâli: 12 boyut, 62 senaryo, 26 model; hiçbir model bütün boyutlarda en iyi değil. 2025'te yayımlanan iki metinden görüntü modelinin (Qwen-Image ve Z-Image) teknik raporlarında FID hiç geçmiyor; ikisi de Ghosh ve arkadaşlarının ölçütünü ve insan oylarından çıkarılan bir sıralamayı veriyor.

Son olarak 72\. makalenin ezber sorusu bu ailede de karşımıza çıkıyor. Nicholas Carlini ve arkadaşlarının USENIX Security 2023'te sunduğu çalışma, herkese açık Stable Diffusion'dan, eğitim verisinde en çok yinelenen 350.000 görüntüyü deneyerek 109 eğitim resmini neredeyse aynen geri çıkarıyor. Küçük CIFAR-10 kümesinde kendi eğittikleri modellerden çıkardıkları 1.280, yani kümenin yüzde 2,5'i. Üreten bir model, ezberlediğini de üretebilir.

## Kaynakça

- Sohl-Dickstein, J., Weiss, E. A., Maheswaranathan, N. & Ganguli, S. (2015). *Deep Unsupervised Learning using Nonequilibrium Thermodynamics*. ICML 2015. [Bağlantı](https://proceedings.mlr.press/v37/sohl-dickstein15.html)
- Ho, J., Jain, A. & Abbeel, P. (2020). *Denoising Diffusion Probabilistic Models*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/4c5bcfec8584af0d967f1ab10179ca4b-Abstract.html)
- Song, J., Meng, C. & Ermon, S. (2021). *Denoising Diffusion Implicit Models*. ICLR 2021. [Bağlantı](https://arxiv.org/abs/2010.02502)
- Salimans, T. & Ho, J. (2022). *Progressive Distillation for Fast Sampling of Diffusion Models*. ICLR 2022. [Bağlantı](https://arxiv.org/abs/2202.00512)
- Song, Y., Dhariwal, P., Chen, M. & Sutskever, I. (2023). *Consistency Models*. ICML 2023. [Bağlantı](https://proceedings.mlr.press/v202/song23a.html)
- Geng, Z., Deng, M., Bai, X., Kolter, J. Z. & He, K. (2025). *Mean Flows for One-step Generative Modeling*. arXiv:2505.13447. [Bağlantı](https://arxiv.org/abs/2505.13447)
- Rombach, R., Blattmann, A., Lorenz, D., Esser, P. & Ommer, B. (2022). *High-Resolution Image Synthesis with Latent Diffusion Models*. IEEE/CVF CVPR 2022. [Bağlantı](https://openaccess.thecvf.com/content/CVPR2022/html/Rombach_High-Resolution_Image_Synthesis_With_Latent_Diffusion_Models_CVPR_2022_paper.html)
- Peebles, W. & Xie, S. (2023). *Scalable Diffusion Models with Transformers*. IEEE/CVF ICCV 2023. [Bağlantı](https://openaccess.thecvf.com/content/ICCV2023/html/Peebles_Scalable_Diffusion_Models_with_Transformers_ICCV_2023_paper.html)
- Esser, P., Kulal, S., Blattmann, A., Entezari, R., Müller, J., Saini, H., Levi, Y., Lorenz, D., Sauer, A., Boesel, F., Podell, D., Dockhorn, T., English, Z. & Rombach, R. (2024). *Scaling Rectified Flow Transformers for High-Resolution Image Synthesis*. ICML 2024. [Bağlantı](https://proceedings.mlr.press/v235/esser24a.html)
- Dhariwal, P. & Nichol, A. (2021). *Diffusion Models Beat GANs on Image Synthesis*. NeurIPS 2021. [Bağlantı](https://papers.nips.cc/paper_files/paper/2021/hash/49ad23d1ec9fa4bd8d77d02681df5cfa-Abstract.html)
- Ho, J. & Salimans, T. (2022). *Classifier-Free Diffusion Guidance*. NeurIPS 2021 Deep Generative Models çalıştayında kısa sürümü sunuldu; hakemli bir konferans bildirisi değildir. Okunan sürüm arXiv:2207.12598. [Bağlantı](https://arxiv.org/abs/2207.12598)
- Kynkäänniemi, T., Karras, T., Laine, S., Lehtinen, J. & Aila, T. (2019). *Improved Precision and Recall Metric for Assessing Generative Models*. NeurIPS 2019. [Bağlantı](https://arxiv.org/abs/1904.06991)
- Ho, J., Salimans, T., Gritsenko, A., Chan, W., Norouzi, M. & Fleet, D. J. (2022). *Video Diffusion Models*. NeurIPS 2022. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/39235c56aef13fb05a6adc95eb9d8d66-Abstract-Conference.html)
- Blattmann, A., Rombach, R., Ling, H., Dockhorn, T., Kim, S. W., Fidler, S. & Kreis, K. (2023). *Align Your Latents: High-Resolution Video Synthesis with Latent Diffusion Models*. IEEE/CVF CVPR 2023. [Bağlantı](https://openaccess.thecvf.com/content/CVPR2023/html/Blattmann_Align_Your_Latents_High-Resolution_Video_Synthesis_With_Latent_Diffusion_Models_CVPR_2023_paper.html)
- Bar-Tal, O., Chefer, H., Tov, O., Herrmann, C., Paiss, R., Zada, S., Ephrat, A., Hur, J., Liu, G., Raj, A., Li, Y., Rubinstein, M., Michaeli, T., Wang, O., Sun, D., Dekel, T. & Mosseri, I. (2024). *Lumiere: A Space-Time Diffusion Model for Video Generation*. SIGGRAPH Asia 2024 Conference Papers, s. 1–11. [Bağlantı](https://doi.org/10.1145/3680528.3687614)
- Kong, W., Tian, Q., Zhang, Z. ve ark. (2024). *HunyuanVideo: A Systematic Framework For Large Video Generative Models*. arXiv:2412.03603. [Bağlantı](https://arxiv.org/abs/2412.03603)
- Team Wan, Wang, A., Ai, B. ve ark. (2025). *Wan: Open and Advanced Large-Scale Video Generative Models*. arXiv:2503.20314. [Bağlantı](https://arxiv.org/abs/2503.20314)
- Heusel, M., Ramsauer, H., Unterthiner, T., Nessler, B. & Hochreiter, S. (2017). *GANs Trained by a Two Time-Scale Update Rule Converge to a Local Nash Equilibrium*. NeurIPS 2017. [Bağlantı](https://papers.nips.cc/paper_files/paper/2017/hash/8a1d694707eb0fefe65871369074926d-Abstract.html)
- Chong, M. J. & Forsyth, D. (2020). *Effectively Unbiased FID and Inception Score and Where to Find Them*. IEEE/CVF CVPR 2020. [Bağlantı](https://openaccess.thecvf.com/content_CVPR_2020/html/Chong_Effectively_Unbiased_FID_and_Inception_Score_and_Where_to_Find_CVPR_2020_paper.html)
- Jayasumana, S., Ramalingam, S., Veit, A., Glasner, D., Chakrabarti, A. & Kumar, S. (2024). *Rethinking FID: Towards a Better Evaluation Metric for Image Generation*. IEEE/CVF CVPR 2024. [Bağlantı](https://openaccess.thecvf.com/content/CVPR2024/html/Jayasumana_Rethinking_FID_Towards_a_Better_Evaluation_Metric_for_Image_Generation_CVPR_2024_paper.html)
- Hessel, J., Holtzman, A., Forbes, M., Le Bras, R. & Choi, Y. (2021). *CLIPScore: A Reference-free Evaluation Metric for Image Captioning*. EMNLP 2021. [Bağlantı](https://aclanthology.org/2021.emnlp-main.595/)
- Ghosh, D., Hajishirzi, H. & Schmidt, L. (2023). *GenEval: An Object-Focused Framework for Evaluating Text-to-Image Alignment*. NeurIPS 2023 Datasets and Benchmarks. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/a3bf71c7c63f0c3bcb7ff67c67b1e7b1-Abstract-Datasets_and_Benchmarks.html)
- Lee, T., Yasunaga, M., Meng, C., Mai, Y., Park, J. S., Gupta, A., Zhang, Y., Narayanan, D., Teufel, H. B., Bellagente, M., Kang, M., Park, T., Leskovec, J., Zhu, J.-Y., Fei-Fei, L., Wu, J., Ermon, S. & Liang, P. (2023). *Holistic Evaluation of Text-to-Image Models*. NeurIPS 2023 Datasets and Benchmarks. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/dd83eada2c3c74db3c7fe1c087513756-Abstract-Datasets_and_Benchmarks.html)
- Wu, C., Li, J., Zhou, J. ve ark. (2025). *Qwen-Image Technical Report*. arXiv:2508.02324. [Bağlantı](https://arxiv.org/abs/2508.02324)
- Image Team, Cai, H., Cao, S. ve ark. (2025). *Z-Image: An Efficient Image Generation Foundation Model with Single-Stream Diffusion Transformer*. arXiv:2511.22699. [Bağlantı](https://arxiv.org/abs/2511.22699)
- Carlini, N., Hayes, J., Nasr, M., Jagielski, M., Sehwag, V., Tramèr, F., Balle, B., Ippolito, D. & Wallace, E. (2023). *Extracting Training Data from Diffusion Models*. USENIX Security 2023. [Bağlantı](https://www.usenix.org/conference/usenixsecurity23/presentation/carlini)
