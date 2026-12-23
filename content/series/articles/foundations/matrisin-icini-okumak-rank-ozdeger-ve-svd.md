---
article_id: article_213d3970-cd5e-4300-9c48-576d86ef732b
title: "Matrisin İçini Okumak: Rank, Özdeğer ve SVD"
slug: matrisin-icini-okumak-rank-ozdeger-ve-svd
category: foundations
level: advanced
reading_order: 92
summary: "Bir matrisin kaç sayı taşıdığı ile kaç yönde iş yaptığı ayrı sorulardır. Yazı, bir matrisin hangi yönü ne kadar gerdiğini okumayı, zayıf yönleri atmanın matriste ve modelde neye mal olduğunu küçük örnekler ve ölçümlerle gösteriyor."
tags:
  - rank
  - tekil-deger
  - ozdeger
  - dusuk-rank
  - matris-sikistirma
content_hash: sha256:4f560e15b3820f07f10eebc31ec9cc4d60a7e64571972e18415d0b6e1f33b3a7
classification_version: 1
classification_batch: 22
revised_at: "2026-12-24"
revision_note: "Elipsin eksenlerinin neden dik durduğu ve aynı kesmenin bir modeli bozarken başka bir sınavda puanı artırmasının açıklaması düzeltildi; en iyi yaklaşıklığın gerekçesi eklendi."
---
## Dokuz sayı, iki yön

Şu üç satırlı matrisi al: birinci satır (1; 0; 1), ikinci satır (0; 1; 1), üçüncü satır (1; 1; 2). Dokuz sayı var. Ama üçüncü satır, ilk ikisinin toplamıdır ve yeni hiçbir bilgi taşımaz. Aynı şey sütunlar için de geçerli: üçüncü sütun, ilk iki sütunun toplamıdır.

91\. makalede bir matrisin sütunlarının, taban vektörlerinin nereye gittiğini söylediğini görmüştük. Her çıktı sütunların bir karışımıdır; burada üçüncü sütun yeni bir yön eklemediği için üç boyutlu girdilerin hepsi tek bir düzleme düşer. Bir matrisin boyutu kaç satır kaç sütun taşıdığını söyler; gerçekte **kaç bağımsız yönde** iş yaptığını ikinci bir sayı söyler.

Birbirinin katları ve toplamları olarak yazılamayan vektörlere **doğrusal bağımsız** denir. Bir matrisin **rankı**, bağımsız sütunlarının (aynı sayıya eşit olarak: bağımsız satırlarının) sayısıdır. Bu matrisin rankı 2. 19\. makaledeki LoRA güncellemesinin rankı da aynı sayıdır: kaç yönde değişime izin verildiğini söyler.

![Üç satırlı ve üç sütunlu bir matris: birinci satır 1, 0, 1; ikinci satır 0, 1, 1; üçüncü satır 1, 1, 2. Üçüncü satır ile üçüncü sütun renkle ayrılmıştır. Sağında iki bağımlılık yazılıdır: üçüncü satır birinci ile ikincinin toplamıdır; üçüncü sütun da birinci ile ikincinin toplamıdır. Altta iki kutu vardır. Sol kutu boyut: üç çarpı üç, dokuz sayı. Sağ kutu rank: iki, yani iki bağımsız yön. En altta bir not: matris, üçe iki ve ikiye üç iki ince parçanın çarpımıdır; bu parçalar 12 sayı tutar, kazanç büyük matriste başlar.](assets/dokuz-sayi-iki-yon.svg "Şekil 1 — Boyut ile rank aynı şey değildir")

Şekil 1'in altındaki 12 sayı buradan geliyor: rankın küçük olması, matrisi iki ince parçanın çarpımı olarak yazmaya izin verir. Birinci parça bağımsız iki sütunu tutar: satırları (1; 0), (0; 1) ve (1; 1). İkinci parça her sütunun bu ikisinden ne kadar aldığını tutar: satırları (1; 0; 1) ve (0; 1; 1). Çarpımları baştaki matristir. Satır satır okuyunca, üç satırın da ikinci parçanın iki satırından karıldığı görülür; satırları saymanın sütunları saymakla aynı sonucu vermesi bundandır.

Bu yazım yer de kazandırabilir. Satır sayısı m, sütun sayısı n olan bir matris m çarpı n sayı tutar. Aynı matrisi rank r'lik iki ince parça olarak saklarsan r çarpı (m artı n) sayı tutarsın. İkincisi ancak r, m çarpı n bölü (m artı n) değerinden küçükse ucuzdur. Örneğimizde eşik 9 bölü 6, yani 1,5; rank 2 olduğu için iki parça 12 sayı eder ve kazanç yoktur. Kare matriste eşik boyutun yarısıdır: 4.096 × 4.096'lık bir matriste kazanç, rank 2.048'in altına inince başlar.

## Özdeğer ile tekil değer aynı şey değil

Rank yalnız sayar ve bu sayım kırılgandır. Örneğimizdeki son 2'yi 2,01 yap: üçüncü satır artık ilk ikisinin toplamı olmaz, matris neredeyse aynı kaldığı hâlde rank 3'e çıkar. İşe yarar bir ölçü, her yönün ne kadar gerildiğini de söylemelidir. Bunun için adları birbirine benzeyen iki cetvel var.

Bir kare matris için **özvektör** (eigenvector), dönüşümden geçince kendi doğrultusundan çıkmayan, sıfırdan farklı bir vektördür; uzayabilir, kısalabilir, ters dönebilir ya da sıfıra inebilir. Kaç katına çıktığını söyleyen sayıya **özdeğer** (eigenvalue) denir; ters dönüyorsa bu sayı eksidir. Örnek: A matrisi birinci satırı (3; 1), ikinci satırı (1; 3) olsun. (1; 1) vektörünü geçir: (3 + 1; 1 + 3) = (4; 4), yani aynı yön, dört katı. Demek ki (1; 1) bir özvektör ve özdeğeri 4. (1; −1) vektörünü geçir: (3 − 1; 1 − 3) = (2; −2), yani özdeğeri 2.

Bu soru yalnız kare matriste sorulabilir, çünkü doğrultuları karşılaştırmak için girdi ile çıktının aynı uzayda olması gerekir. Karede bile cevabı olmayabilir: düzlemi 90 derece döndüren bir matris her vektörü kendi doğrultusundan çıkarır.

**Tekil değer** (singular value, σ ile gösterilir) başka bir soruyu cevaplar: dönüşüm, birim uzunluktaki vektörleri en çok ne kadar gerdiriyor, sonra ona dik yönde ne kadar? Yön korunması şart değil. Bu yüzden tekil değerler kare olmayanlar dahil her matris için tanımlıdır ve hep sıfır ya da pozitiftir.

Farkı gösteren en temiz örnek şu: birinci satırı (0; 2), ikinci satırı (0; 0) olan B matrisi. B'yi iki kez uygularsan her vektör sıfıra gider. Bir özvektör her uygulamada özdeğeri kadar katlanacağına göre, iki özdeğer de sıfır olmak zorundadır. Bunu "hiçbir şey yapmıyor" diye okumak yanlış olur: B, (0; 1) vektörünü (2; 0)'a taşır, yani uzunluğunu iki katına çıkarır. Tekil değerleri 2 ve 0'dır. En büyük tekil değer, uzunluğu 1 olan bir vektörün ulaşabileceği en büyük çıktı uzunluğudur; sıfırdan büyükse matris bir iş yapıyordur.

İki cetvelin farkını en iyi, bir matrisin birim çemberi nereye götürdüğüne bakarak görürsün. Çemberin üzerindeki her nokta uzunluğu 1 olan bir vektördür; matristen geçen bütün bu vektörlerin uçları yeni bir şekil çizer. Tekil değerler o şeklin yarı eksenleridir.

![İki panelli geometrik şekil. Sol panelde A matrisi, satırları 3 1 ve 1 3: kesikli birim çember, eksenleri çapraz duran bir elipse dönüşür; uzun yarı ekseni 4 ve (1; 1) yönünde, kısa yarı ekseni 2 ve (1; −1) yönünde. Yarı eksenler tekil değerler 4 ve 2; aynı eksenler özvektörler, özdeğerler de 4 ve 2. Sağ panelde B matrisi, satırları 0 2 ve 0 0: çember yatay eksende −2'den 2'ye uzanan bir doğru parçasına ezilir; (0; 1) vektörü (2; 0)'a gider. Tekil değerler 2 ve 0, özdeğerler 0 ve 0. Altta kayıt: tekil değerler birim çemberin gittiği şeklin yarı eksenleridir; çizim ölçekli ve iki matristen hesaplanmıştır.](assets/ozdeger-tekil-deger.svg "Şekil 2 — Tekil değerler çemberin gittiği şeklin yarı eksenleridir")

Şekil 2'de A çemberi, eksenleri (1; 1) ve (1; −1) yönünde duran bir elipse çevirir; yarı eksenlerin uzunlukları 4 ve 2, yani tekil değerler. Elipsin eksenleri hangi matrisi alırsan al birbirine diktir. A'da fazladan olan, özvektörlerin de bu eksenlerin üstüne düşmesidir. Nedeni A'nın **simetrik** olması, yani köşegenin iki yanındaki sayıların eşit olmasıdır: simetrik matrislerin özdeğerleri hep gerçektir ve özvektörleri birbirine diktir. Özdeğerlerin hiçbiri eksi de değilse iki cetvel aynı sayıları verir.

Simetri bozulunca bu çakışma kalkar. B çemberi −2 ile 2 arasında bir doğru parçasına ezer: yarı eksenler 2 ve 0. Özdeğerler bu gerdirmeyi göremez, çünkü B'nin doğrultusunu koruduğu tek yön (1; 0)'dır ve B onu sıfıra götürür.

İki cetvelin çakıştığı durum veri çözümlemesinde sık çıkar. Dört noktan olsun: (3; 3), (−3; −3), (1; −1), (−1; 1). Ortalamaları sıfır. **Kovaryans matrisi**nin her sayısı, iki koordinatın çarpımının nokta başına ortalamasıdır: birinci koordinatın kendisiyle (9 + 9 + 1 + 1) ÷ 4 = 5, ikinciyle (9 + 9 − 1 − 1) ÷ 4 = 4. Matrisin satırları (5; 4) ve (4; 5) olur; özvektörleri yine (1; 1) ve (1; −1), özdeğerleri 9 ve 1. Noktalara dönüp bakınca aynı sayılar çıkar: (1; 1) yönündeki iki noktanın merkeze uzaklığının karesi 18'dir, (18 + 18) ÷ 4 = 9; öbür yönde (2 + 2) ÷ 4 = 1.

Genelde de böyledir. Ortalaması çıkarılmış verinin kovaryans matrisi simetriktir; özvektörleri verinin en çok yayıldığı yönleri, özdeğerleri de o yönlerdeki yayılım miktarını verir. Birkaç baskın yönü tutup gerisini atmaya **temel bileşen çözümlemesi** (principal component analysis, PCA) denir. Aynı miktarlar, noktaları satır satır yazınca çıkan matrisin tekil değerlerinden de okunur: 6 ve 2, yani 36 ÷ 4 = 9 ve 4 ÷ 4 = 1. O matrisin en çok ve en az gerdiği yönler de yine (1; 1) ve (1; −1)'dir.

## Bir matrisin en iyi küçük hâli

**Tekil değer ayrışımı** (singular value decomposition, SVD) her matrisi üç adıma ayırır: bir dönme, eksenler boyunca bir gerdirme ve bir dönme daha (dönmelerden birine aynalama da karışabilir). Gerdirme miktarları tekil değerlerdir; büyükten küçüğe dizilen bu listeye **spektrum** denir. Şekil 2'deki elips tam bu üç adımla çizilir: çemberi döndür (çember döndürülünce değişmez), eksenler boyunca 4 ve 2 kat gerdir, sonra oluşan elipsi çapraz konuma döndür.

Aynı ayrışım bir toplam olarak da yazılır. Toplamdaki her parçanın bir girdi yönü, bir çıktı yönü ve bir tekil değeri vardır; bu iki yöne tekil vektör denir. Parça, girdide kendi yönünden ne kadar bulunduğuna bakar, bulduğunu tekil değer katına çıkarır ve çıktı yönünde verir. Bir çıktı yönü ile bir girdi yönünün böyle çarpılmasına **dış çarpım** denir ve sonucun rankı 1'dir.

A'nın iki parçası var. Birim uzunluktaki (1; 1) yönünün iki sayısı da 1/√2'dir; ikisinin çarpımı 1/2, tekil değerle çarpılınca 4 × 1/2 = 2 eder. İlk parça bu yüzden bütün sayıları 2 olan matristir: birinci satır (2; 2), ikinci satır (2; 2). Aynı hesap (1; −1) yönünde ve 2 ile yapılınca ikinci parçanın satırları (1; −1) ve (−1; 1) çıkar. İkisinin toplamı A'dır.

Sıfırdan farklı her tekil değere bir parça düşer, dolayısıyla bunların sayısı rankın kendisidir. Baştaki üç satırlı matrisin tekil değerleri 3, 1 ve 0'dır; iki parça, rank 2. Sondaki 2'yi 2,01 yapınca liste 3,0067; 1; 0,0033 olur. Sayım 3'e çıktı ama üçüncü yön neredeyse hiç gerilmiyor. Gerçek ağırlık matrislerinde "düşük rank" dendiğinde çoğu kez kastedilen budur: birkaç tekil değerin yanında geri kalanların ihmal edilecek kadar küçük kalması. Tekil değerler birbirine yakınsa atılacak zayıf yön yoktur.

Şimdi A'nın büyük parçasını tutup küçüğünü atalım. Kalan matris yine 2×2'dir ama tek yönde çalışır. Yaptığımız hata, attığımız parçanın kendisidir: satırları (1; −1) ve (−1; 1). Bir matrisin bütün sayılarının karelerini toplayıp karekökünü alan ölçüye **Frobenius normu** denir; hata matrisinin Frobenius normu dört tane 1'in karekökü, yani 2. Attığımız tekil değer de 2'ydi.

Rankı 1 olan başka bir matris daha yakın olabilir miydi? İki boyutlu girdiden tek yönde çıktı üreten her matris, en az bir girdi yönünü sıfıra götürür. A ise birim uzunluktaki hiçbir vektörü 2 katından az germez. O hâlde sıfırlanan yönde ikisi arasındaki fark en az 2'dir ve bizim matrisimiz bu sınıra ulaşıyor. Büyük matrislerde düşünce aynı: r + 1 bağımsız yön, r yönlü bir çıktıya sığmaz. Bu yüzden r yönle çalışan her matris, asıl matrisin en çok gerdiği r + 1 yönün bir karışımını sıfıra götürür. Asıl matris o karışımı en az, atılanların en büyüğü kadar gerer; hata da bundan küçük olamaz.

Teorem şunu söyler: **rankı en çok r olan matrisler içinde asıl matrise en yakın olan, en büyük r tekil değerin parçalarını tutup gerisini atarak elde edilir ve yapılan hatayı atılan tekil değerler belirler.** Çoğunlukla Carl Eckart ile Gale Young'ın 1936 tarihli çalışmasının adıyla anılır; G. W. Stewart'ın tarihçesine göre ilk kuran 1907'de Erhard Schmidt'tir.

Hatanın tam olarak hangi sayıya eşit olduğu, onu hangi cetvelle ölçtüğüne bağlı. Hata matrisinin bir birim vektörü en çok ne kadar uzattığına bakan cetvelde (spektral norm) hata, atılan tekil değerlerin **en büyüğüdür**. Frobenius normunda ise atılan **bütün** tekil değerlerin karelerinin toplamının kareköküdür. Örneğimizde yalnızca bir tekil değer attığımız için iki cetvel aynı sayıyı veriyor: 2. Tekil değerleri 5, 3 ve 1 olan bir matrisi rank 1'e indirseydin, spektral hata 3, Frobenius hatası ise karekök (9 + 1), yani yaklaşık 3,16 olurdu.

![Üç kutulu bir hesap şeması: birinci kutu, öbür ikisinin toplamıdır. Birinci kutuda A matrisi: satırları 3, 1 ve 1, 3; tekil değerleri 4 ve 2. İkinci kutuda tutulan parça, yani en iyi rank-1 hâli: bütün sayıları 2; Frobenius normu 4, birinci tekil değer. Üçüncü kutuda atılan parça, yani hata: satırları 1, eksi 1 ve eksi 1, 1; Frobenius normu 2, ikinci tekil değer. Altta iki satır: A'nın Frobenius normunun karesi 16 artı 4, yani 20; tutulan payın oranı 16 bölü 20, yani yüzde 80. En altta kural: en büyük tekil değerler tutulur, gerisi atılır; Frobenius hatası, atılan bütün tekil değerlerin karelerinin toplamının kareköküdür.](assets/kesmenin-bedeli.svg "Şekil 3 — Atılan tekil değerler, yapılan hatayı belirler")

Şekil 3'teki son hesap, ne kadarını tuttuğunu söyler. A'nın sayılarının kareleri toplamı 20'dir ve tekil değerlerin kareleri toplamına eşittir (16 artı 4), çünkü ayrışımdaki dönmeler uzunlukları değiştirmez. Tuttuğumuz pay 16 bölü 20, yani yüzde 80. Bu pay matrisin ne kadarını koruduğunu ölçer. Korunan parçanın bir işe yarayıp yaramadığı ayrı sorudur: 91\. makalede en baskın birkaç yönü atmak, kelime başına tek vektör tutan tablolarda temsilleri az da olsa iyileştiriyordu.

Bazen atmanın kendisi amaçtır. Scott Deerwester ve arkadaşlarının 1990'da yayımladığı çalışma, satırlarına kelimeleri, sütunlarına belgeleri koyduğu dev bir matrisi 50 ile 100 arası yöne indiriyordu. Neden işe yaradığını altı belgelik bir örnekte görebilirsin. İki belgede "araba" ile "motor", iki belgede "otomobil" ile "motor", iki belgede "çiçek" ile "toprak" geçsin. Hesaplayınca tekil değerler 2,45; 2 ve 1,41 çıkıyor. En büyük ikisini tutunca "araba" ile "otomobil" satırları birbirinin aynısı oluyor, çünkü atılan üçüncü yön tam bu ikisinin farkını taşıyor. Artık "araba" araması, içinde bu kelime hiç geçmeyen "otomobil" belgelerini de bulur; 42\. makaledeki sözcük eşleşmesi onları göremezdi. Aynı örnek bedeli de gösterir: iki kelimenin farkını soran bir işte cevap, atılan yöndeydi.

## Ağırlıklar gerçekten düşük ranklı mı

Sinir ağlarının ağırlık matrisleri gerçekten az sayıda yönde mi çalışıyor? Burada iki soru birbirine karışır: ağırlığın kendisi mi düşük ranklı, yoksa bir görev için ağırlıkta gereken **değişim** mi?

Ağırlığın kendisi için küçük ağlardan umut verici bir işaret var. Misha Denil ve arkadaşları 2013'te, her gizli birimin ağırlıklarından birkaçı verilince geri kalanının tahmin edilebildiğini gösterdi; en iyi durumda ağırlıkların yüzde 95'inden fazlası hiç öğrenilmeden tahmin edilebiliyor ve doğruluk düşmüyordu. Birkaç ağırlıktan gerisi çıkıyorsa, matris iki ince parçanın çarpımı gibi davranıyor demektir.

Büyük dil modellerinde tablo değişiyor. Dan Biderman ve arkadaşları, Llama-2-7B'nin 4.096 × 4.096'lık bir sorgu matrisinde, Şekil 3'te hesapladığımız payı yüzde 90'a çıkarmak için yaklaşık 2.000 yön gerektiğini ölçtü. Saklama eşiği 2.048'di; 2.000 yön tutmak yalnız yüzde 2 dolayında yer kazandırır (kendi hesabım). Charles Martin ile Michael Mahoney de büyük görüntü modelleri ile döneminin dil modellerinde spektrumun **ağır kuyruklu** olduğunu buldu: tekil değerler belli bir büyüklükte kesilmiyor, giderek seyrelerek çok büyük değerlere kadar uzanıyor. Küçük ve eski ağlarda sinyal ile gürültü arasında bir sınır görülürken, büyüklerde "şu tekil değerden sonrası gürültüdür" denebilecek bir yer yok.

Bir görevin istediği değişim ise çoğu kez az yönle karşılanabiliyor. LoRA'yı kuran Edward Hu ve arkadaşları, GPT-3 için rank 8 ve rank 64 ile ayrı ayrı öğrenilen güncellemeleri karşılaştırdı: en güçlü yönleri örtüşüyor, ötekiler örtüşmüyor. Yazarlar rank 1'in bile iyi iş görmesini buna bağlıyor ve geri kalan yönlerin büyük bölümünün gürültü olabileceğini düşünüyor.

19\. makaledeki içsel boyut, RoBERTa-Large için 207, bu ölçümlerle karıştırılmamalı. O sayı bir matrisin rankı değildir; modelin bütün parametrelerinin uzayında kaç rastgele yönde arama yapmanın yettiğini söyler. Satırları (t; 0) ve (0; t) olan bir güncellemede aranan tek sayı t'dir, ama t sıfır değilse rank 2'dir.

Az yönün yetmesi, eğitimin az yön kullanacağı anlamına da gelmez. 19\. makalede gördüğümüz gibi, serbest bırakılan tam ince ayarın yarattığı değişimin rankı tipik LoRA yapılandırmalarından on ila yüz kat yüksekti. Böyle bir değişimi düşük ranklı adımlarla biriktirmek mümkün, çünkü iki matrisin toplamının rankı **her birinden büyük olabilir**. Satırları (1; 0) ve (0; 0) olan matrisle satırları (0; 0) ve (0; 1) olanı topla: iki rank-1 parçadan rank 2 çıkar. İkincinin satırları (3; 0) ve (0; 0) olsaydı iki parça aynı yöne bakardı ve toplamın rankı 1'de kalırdı.

Vladislav Lialin ve arkadaşlarının ReLoRA'sı bunu bir eğitim yöntemine çeviriyor: önce bir süre sıradan eğitim yap, sonra düşük ranklı bir güncellemeyi eğit, ana ağırlığa ekle ve sıfırdan yenisini başlat. 1,3 milyar parametreye kadar dil modellerinde sıradan eğitimle karşılaştırılabilir sonuç veriyor, kart başına 5,5 gigabayta kadar bellek kazandırıyor, model boyutuna ve donanıma göre eğitimi yüzde 9 ile 40 arasında hızlandırıyor. En büyük modeldeki en iyi koşuda sıradan eğitim evresi, adımların üçte birini kaplıyor.

## En iyi yaklaşıklık en iyi model değildir

Eckart–Young teoremi "en iyi" derken belirli bir şeyi kastediyor: **matrisin kendisine** en yakın düşük ranklı matris. Ama bir ağırlık matrisi kendi başına bir amaç değil; gelen girdileri işe yarar çıktılara çevirmek için orada.

A'ya (10; −10) girdisini ver: (20; −20) çıkar. En iyi rank-1 hâli, yani bütün sayıları 2 olan matris, aynı girdiye (0; 0) verir. Attığımız küçük parça ise (20; −20) verir, yani cevabın tamamını o taşıyordu. Matrise en yakın kopya, bu girdinin cevabını tümüyle sildi.

Bir yönü atmanın çıktıdaki bedelini iki şey belirler: o yönün tekil değeri ve girdilerin ne kadarının oradan geldiği. Girdiler her yöne eşit yayılıyorsa ikinci etken her yönde aynıdır ve matrise en yakın kopya çıktıya da en yakın olur. Girdiler birkaç yönde yığılıyorsa iki "en iyi" ayrılabilir; 91\. makalede birkaç boyutun ötekilerden kat kat büyük değerler taşıyabildiğini görmüştük. Teoremin en iyisi, modelin en iyisi olmak zorunda değil.

Xin Wang ve arkadaşlarının çalışması farkı ölçüyor. LLaMA 2-7B'yi yüzde 20 küçültüyorlar. Bu oran göründüğünden serttir: 4.096 × 4.096'lık bir matriste r × 8.192 çarpımının toplamın yüzde 80'ine inmesi için r 1.638 olmalı, yani yönlerin yüzde 60'ı gitmeli. Modelin WikiText-2 üzerindeki perplexity'si 5,47. Yalnız tekil değerin büyüklüğüne bakan kesme bunu **18.192**'ye çıkarıyor. Bu modelin sözlüğünde 32 bin token var; hepsine eşit olasılık veren, hiçbir şey bilmeyen bir model 32.000 alırdı.

Aynı oranda, her matrisi kesmeden önce o katmana gelen girdilerin yayılımına göre yeniden ölçekleyince perplexity 8,50'de kalıyor. Yine en küçük tekil değerler atılıyor, ama artık girdiyi de hesaba katan bir cetvelde. Kesmeden sonra ağırlıklar da güncellenince sayı 7,73'e iniyor. Farkın neredeyse tamamı, neyin küçük sayılacağını belirleyen cetvelden geliyor.

Pratyusha Sharma, Jordan Ash ve Dipendra Misra ise en küçük tekil değerli yönleri atmanın (kaynaktaki adıyla yüksek dereceli bileşenler) puanı artırabildiğini buluyor. CounterFact, bir kişinin ana dili gibi tek tek olguları farklı ifadelerle soran bir küme. GPT-J'nin ilk tahmini burada yüzde 13,1 oranında doğru; tek bir matriste yapılan en iyi kesmeden sonra bu oran yüzde 24,0. Birkaç katmandaki kesmeler birleştirilince 29,2'ye çıkıyor (kaynak bu sayıyı ilk on tahmin diye anıyor, ama artışı 24,0'a göre hesaplıyor). Yeniden eğitim yok; buna karşılık nereyi ne kadar keseceğini bulmak için o görevin etiketli örneklerinde arama yapılıyor.

Aynı işlem birinde modeli çökertiyor, öbüründe puanı artırıyor. Bu bir çelişki değil, çünkü iki deney üç yerde ayrılıyor. Ölçülen şey farklı: ilki genel metni tahmin etme başarısına, ikincisi tek bir olgu sınavına bakıyor; GPT-J'nin genel metindeki perplexity'si bu kesmelerle iyileşmiyor, 4,8'den 5,0'a kadar kötüleşiyor. Kesilen yer farklı: birinde her matris, öbüründe aranarak bulunmuş birkaç matris. Seçimin ölçütü de farklı: biri yalnız tekil değere, öbürü sınavın sonucuna bakıyor. Sharma ve arkadaşları artışı, küçük yönlerde biriken gürültünün silinmesiyle yorumluyor. Hangi yönlerin atılabileceğini tekil değerin kendisi söylemiyor; onu görev üzerinde deneyerek buluyorlar.

## Rankın mimarideki yeri

Dikkat başlarının boyutu küçük kalınca bazı dikkat örüntüleri hiç üretilemez. En uç hâli düşün: baş boyutu 1, üç token. Her token'ın anahtarı tek bir sayı, sorgusu da tek bir sayıdır ve skor ikisinin çarpımıdır. Sorgu artıysa en yüksek skoru en büyük anahtar, eksiyse en küçük anahtar alır; ortadaki anahtarın sahibi hiçbir zaman öne çıkamaz. "Her token kendine baksın" örüntüsü bile bu başla kurulamaz.

Genelde skor tablosu, d genişliğindeki sorgularla d genişliğindeki anahtarların çarpımıdır, bu yüzden rankı d'yi aşamaz. Srinadh Bhojanapalli ve arkadaşları, baş boyutu dizi uzunluğunun altına düştüğünde üretilemeyen örüntüler olduğunu kanıtlıyor ve buna **rank darboğazı** diyor. Uygulamada çoğu zaman durum budur: 7 milyar parametreli LLaMA'da 4.096'lık boyut 32 başa bölünür, baş başına 128 kalır; diziler ise binlerce token'a uzayabilir.

7\. makalede, yalnız dikkatten kurulu bir yığında bütün token'ların birbirine yaklaştığını görmüştük. Rank dilinde bunun adı çöküştür: Yihe Dong ve arkadaşlarına göre çıktı, bütün satırları aynı olan bir matrise, yani rankı 1 olan bir matrise gider. Her katman token'ların ağırlıklı ortalamasını aldığı için farklar silinir. Silinme giderek hızlanır, çünkü token'lar benzeştikçe hepsi neredeyse aynı ağırlıklarla ortalama almaya başlar: kalan fark her katmanda kabaca küpü alınarak küçülür. 0,1 olan fark bir katman sonra 0,001, ondan sonraki katmanda 0,000000001 olur. Artık bağlantı bu çöküşü önler, ileri beslemeli katman da yavaşlatır.

Son olarak rank bir düzenleme aracı da olabilir. Kevin Meng ve arkadaşlarının 18\. makalede tanıştığımız çalışması, bir olguyu değiştirmek için ileri beslemeli katmanın ikinci matrisine **rank-1** bir güncelleme, yani tek bir dış çarpım ekliyor. Dış çarpımın girdi yönü olgunun anahtarı, çıktı yönü yazılacak düzeltmedir. Bu okuma 18\. makaledekine yakındır ama aynısı değildir: orada birinci matrisin her satırı ayrı bir anahtardı, burada ikinci matrisin bütünü tek bir bellek sayılıyor. Rank 1, müdahalenin tek bir yönde yazdığını söyler. Kaç girdiyi etkilediğini söylemez; anahtara benzeyen her girdi, benzediği ölçüde düzeltmeden pay alır.

Rank bu yazıda üç işe yaradı: bir **saklama bütçesi**, bir **ifade sınırı** (dikkat başlarının darboğazı ve tekdüzeleşen token'lar) ve bir **müdahale genişliği** (olgu düzenleme). Bir çalışmada "düşük rank" sözünü görünce hangisinin kastedildiğini, bir de ağırlığın kendisinden mi yoksa ondaki değişimden mi söz edildiğini sor.

## Kaynakça

- Axler, S. (2024). *Linear Algebra Done Right* (4. baskı). Springer, açık erişim; özdeğerler 5A (s. 133), tekil değer ayrışımı 7E (s. 270–279) ve sonuçları 7F (s. 280). [Bağlantı](https://linear.axler.net/)
- Bishop, C. M. (2006). *Pattern Recognition and Machine Learning*. Springer; temel bileşen çözümlemesi 12.1 (s. 561–570). [Bağlantı](https://www.microsoft.com/en-us/research/publication/pattern-recognition-machine-learning/)
- Eckart, C. & Young, G. (1936). *The Approximation of One Matrix by Another of Lower Rank*. Psychometrika 1(3), 211–218. [Bağlantı](https://doi.org/10.1007/BF02288367)
- Stewart, G. W. (1993). *On the Early History of the Singular Value Decomposition*. SIAM Review 35(4), 551–566. [Bağlantı](https://doi.org/10.1137/1035134)
- Deerwester, S., Dumais, S. T., Furnas, G. W., Landauer, T. K. & Harshman, R. (1990). *Indexing by Latent Semantic Analysis*. Journal of the American Society for Information Science 41(6), 391–407. [Bağlantı](https://doi.org/10.1002/%28SICI%291097-4571%28199009%2941%3A6%3C391%3A%3AAID-ASI1%3E3.0.CO%3B2-9)
- Denil, M., Shakibi, B., Dinh, L., Ranzato, M. & de Freitas, N. (2013). *Predicting Parameters in Deep Learning*. NeurIPS 2013. [Bağlantı](https://papers.nips.cc/paper_files/paper/2013/hash/7fec306d1e665bc9c748b5d2b99a6e97-Abstract.html)
- Biderman, D., Portes, J., Gonzalez Ortiz, J. J. ve ark. (2024). *LoRA Learns Less and Forgets Less*. Transactions on Machine Learning Research. [Bağlantı](https://openreview.net/forum?id=aloEru2qCG)
- Martin, C. H. & Mahoney, M. W. (2021). *Implicit Self-Regularization in Deep Neural Networks: Evidence from Random Matrix Theory and Implications for Learning*. Journal of Machine Learning Research 22(165), 1–73. [Bağlantı](https://www.jmlr.org/papers/v22/20-410.html)
- Hu, E. J., Shen, Y., Wallis, P., Allen-Zhu, Z., Li, Y., Wang, S., Wang, L. & Chen, W. (2022). *LoRA: Low-Rank Adaptation of Large Language Models*. ICLR 2022. [Bağlantı](https://openreview.net/forum?id=nZeVKeeFYf9)
- Aghajanyan, A., Gupta, S. & Zettlemoyer, L. (2021). *Intrinsic Dimensionality Explains the Effectiveness of Language Model Fine-Tuning*. ACL-IJCNLP 2021. [Bağlantı](https://aclanthology.org/2021.acl-long.568/)
- Lialin, V., Muckatira, S., Shivagunde, N. & Rumshisky, A. (2024). *ReLoRA: High-Rank Training Through Low-Rank Updates*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=DLJznSp6X3)
- Wang, X., Zheng, Y., Wan, Z. & Zhang, M. (2025). *SVD-LLM: Truncation-aware Singular Value Decomposition for Large Language Model Compression*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=LNYIUouhdt)
- Touvron, H. ve ark. (2023). *Llama 2: Open Foundation and Fine-Tuned Chat Models*. Meta teknik raporu, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2307.09288)
- Sharma, P., Ash, J. T. & Misra, D. (2024). *The Truth is in There: Improving Reasoning in Language Models with Layer-Selective Rank Reduction*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/4c2092ec0b1370cce3fb5965ab255fae-Abstract-Conference.html)
- Bhojanapalli, S., Yun, C., Rawat, A. S., Reddi, S. & Kumar, S. (2020). *Low-Rank Bottleneck in Multi-head Attention Models*. ICML 2020. [Bağlantı](https://proceedings.mlr.press/v119/bhojanapalli20a.html)
- Touvron, H. ve ark. (2023). *LLaMA: Open and Efficient Foundation Language Models*. Meta AI teknik raporu, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2302.13971)
- Dong, Y., Cordonnier, J.-B. & Loukas, A. (2021). *Attention is not all you need: pure attention loses rank doubly exponentially with depth*. ICML 2021. [Bağlantı](https://proceedings.mlr.press/v139/dong21a.html)
- Meng, K., Bau, D., Andonian, A. & Belinkov, Y. (2022). *Locating and Editing Factual Associations in GPT*. NeurIPS 2022. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/6f1d43d5a82a37e89b0665b33bf3a182-Abstract-Conference.html)
