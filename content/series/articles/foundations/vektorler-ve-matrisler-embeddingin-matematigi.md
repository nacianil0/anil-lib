---
article_id: article_db2ab73f-494b-438c-abe1-a116931e1cf8
title: "Vektörler ve Matrisler: Embedding'in Matematiği"
slug: vektorler-ve-matrisler-embeddingin-matematigi
category: foundations
level: advanced
reading_order: 91
summary: "Kral eksi erkek artı kadın hesabı neden bir anlam taşıyabiliyor, iki kelimeye benzer derken hangi ölçüye güveniyoruz? Yazı embedding'i küçük sayılarla, elle izlenen hesaplarla vektör, matris ve üç benzerlik ölçüsü üzerinden kuruyor."
tags:
  - vektor-uzayi
  - dogrusal-donusum
  - kosinus-benzerligi
  - esyonsuzluk
  - matris-ayristirmasi
content_hash: sha256:6a8e782ca0d7d5d2c874bf72d4b79bfa0557c63bca1061d0faa594c94ed4fda4
classification_version: 1
classification_batch: 22
revised_at: "2026-12-24"
revision_note: "Eski metin kosinüsten rastgele çiftlerin ortalamasını çıkarmayı yeterli sayıyordu; bu, sırayı düzeltmez. Embedding farkının neden anlam taşıdığı da yanlış açıklanmıştı."
---
## Sayı listesi mi, uzaydaki yön mü

4\. makalede "kral"ın embedding'inden "erkek"inkini çıkarıp "kadın"ınkini ekleyince "kraliçe"nin yakınına düşmüş, aradaki farka da "kraliyet yönü" demiştik. Elimizdekiler sonuçta birer sayı listesi. Telefon numaralarını da çıkarabilirsin, ama iki numaranın farkının bir şey söylediğini kimse düşünmez. Embedding'de neyin başka olduğu, çıkarma işleminin kendisine bakınca görünmüyor.

"Yakın" sözü de göründüğü kadar açık değil. GPT-2'nin son katmanında rastgele seçilmiş iki kelime, tam benzerliğin 1 sayıldığı bir ölçekte ortalama 0,885 alır; bu sayıya bakan biri neredeyse her kelimeyi birbirine benzer sanır. Demek iki şeyi ayrı ayrı sormak gerekiyor: embedding'lerin farkı neden bir anlam taşır, "benzer" derken hangi ölçüye ne kadar güvenebiliriz?

## Bir uzayı uzay yapan iki işlem

**Vektör uzayı** (vector space), öğelerini birbiriyle toplayabildiğin ve bir sayıyla çarpabildiğin bir kümedir. Sonuç her seferinde yine kümenin içinde kalmalı, işlemler de sayılardan bildiğin kurallara uymalıdır; kuralların tam listesi Sheldon Axler'in ders kitabında, 1B bölümündedir. Üç sayılık bütün listeler böyle bir uzay kurar: ikisini bileşen bileşen toplarsan yine üç sayılık bir liste çıkar.

Çıkarma bu iki işlemden doğar. Kral − erkek, krala erkeğin −1 katını eklemektir. Elle kurulmuş üç boyutlu bir örnekte görelim: kral (0,8; 0,2; 0,9), erkek (0,7; 0,1; 0,1), kadın (0,1; 0,8; 0,1). Fark (0,1; 0,1; 0,8) çıkar, yani neredeyse yalnız üçüncü eksen boyunca uzanan bir ok. Bu ok da uzayın bir öğesi olduğu için onu kadına ekleyebilirsin: (0,1 + 0,1; 0,1 + 0,8; 0,8 + 0,1) = (0,2; 0,9; 0,9).

Vardığın yer bir kelime değil, uzayda bir noktadır. Hesabın cevabı, soruda geçen kelimeler elendikten sonra bu noktaya en yakın duran kelimedir; "kraliçe" (0,2; 0,9; 0,8) olsaydı cevap o olurdu. "En yakın" derken bir ölçü kullandık; onu iki işlemin hiçbiri vermedi.

Hesabın **yapılabilmesi** buraya kadar yalnız tanımın sonucu. Gerçek kelimelerde ne sıklıkla tuttuğunu 4\. makalede ölçümlerle görmüştük; burada sorulan, farkın nasıl olup da **anlamlı** olabildiği. Bunu görmek için aynı hesabı token numaralarıyla dene: "kral" 15.213, "erkek" 8.222, "kadın" 9.674 olsun. 15.213 − 8.222 + 9.674 = 16.665 eder ve sözlükte bu numarada bir parça vardır, ama o parçanın krallıkla ilgisi ancak rastlantıdır. Erkekten kralı çıkarırsan −6.991 bulursun; böyle bir token yoktur, yani numaralar bir uzay bile kurmaz.

Numarayı embedding'den ayıran nedir? Numaraları baştan dağıt, tablonun satırlarını da aynı sırayla yeniden diz: model aynı tahminleri verir. Numara yalnız hangi satırın açılacağını söylüyordu, büyüklüğünün hiçbir hesapta payı yoktu. Satırların içindeki sayıları karıştırırsan tahminler bozulur, çünkü hesaba giren onlardır ve eğitim onları kaybı azaltacak biçimde ayarlamıştır.

Bu ayarın farka nasıl anlam kattığı, 4\. makaledeki Skip-gram'da açıkça görülür. Skip-gram ortadaki kelimeden çevresindekileri tahmin eder ve iki tablo öğrenir. Birinde kelimelerin kendi vektörleri durur, öbüründe aynı kelimelerin başkalarının yanında, yani **bağlam** olarak geçerken kullanılan vektörleri. Eğitim, kelime vektörü ile bağlam vektörünün nokta çarpımını (bileşenleri eşleştirip çarp, topla) ikisinin birlikte geçme eğilimine çeker: birlikte geçmeye ne kadar yatkınlarsa çarpım o kadar büyür. Nokta çarpım farkın üzerine dağıldığı için şu eşitlik de tutar:

(kral − erkek) · taht = kral · taht − erkek · taht

"Taht" kralın yanında erkeğin yanındakinden çok daha sık geçer, sağ taraf büyük bir artı çıkar. "Ekmek" ikisinin yanında da benzer sıklıkta geçiyorsa aynı işlem sıfıra yakın bir sayı verir. Fark vektörü böylece iki kelimenin hangi bağlamlarda ayrıştığını taşır. Kraliçe de kadından aynı bağlamlarda ve aynı ölçüde ayrışıyorsa, kraliçe − kadın farkı her bağlamla aynı çarpımı vermek zorundadır; bağlamlar yeterince çeşitliyse bunu ancak aynı ok yapabilir. "Kraliyet yönü" budur. Metindeki ayrışma bu kadar düzenli değilse oklar da paralel olmaz, hesap yapılır ama bir şey söylemez.

Şekil 1 bir vektörün iki okunuşunu yan yana koyuyor. Liste olarak okuyunca iş saklamak ve taşımaktır; donanım yalnız bunu görür (89\. makaledeki bayt trafiği). Ok olarak okuyunca toplam ve fark sorulabilir hâle gelir.

![İki panel aynı üç sayıyı gösteriyor: 0,2; 0,9; 0,9. Solda koordinat listesi: sayılar alt alta, yanında kaç bayt tutuyor, bellekten nasıl okunur, karta nasıl iletilir soruları. Sağda uzayda ok: aynı sayılar üç eksenli bir çizimde başlangıçtan çıkan bir ok. Yanında iki ayrı başlık var. İki işlemle gelenler: topla, katını al, farkı al. Ölçü seçilince gelenler: uzunluk, açı, uzaklık. Altta: Toplama ve sayıyla çarpma farkı tanımlar; uzunluk ile açı için ayrıca bir ölçü gerekir.](assets/ayni-vektorun-iki-okunusu.svg "Şekil 1 — Aynı üç sayı, iki ayrı soru kümesi")

Uzunluk ve açı ise iki işlemle gelmez. (1; 1) ile (1; −1) birbirine diktir. İlk ekseni metre yerine desimetreyle yazarsan aynı iki ok (10; 1) ve (10; −1) olur: toplama ve çıkarma eskisi gibi sürer, ama sayılardan hesapladığın açı 90 dereceden yaklaşık 11 dereceye iner. Hangi eksenin ne kadar sayılacağına ayrıca karar vermen gerekir ve benzerlik ölçülerinin birden çok olmasının nedeni de budur.

## Matris: bir dönüşümün yazılı hâli

Bir vektörü en yalın parçalarına ayırmakla başlayalım. x = (3; 1; 2) şöyle yazılabilir: 3 · (1; 0; 0) + 1 · (0; 1; 0) + 2 · (0; 0; 1). Uzaydaki her vektörü tek bir biçimde karışımı olarak yazabildiğin böyle bir vektör takımına **taban** (basis) denir.

**Doğrusal dönüşüm** (linear transformation), iki işlemi koruyan bir eşlemedir: iki vektörün toplamı, gittikleri yerlerin toplamına gider; bir vektörün üç katı da gittiği yerin üç katına. Bu iki koşul dönüşüme pek seçenek bırakmaz. x, taban vektörlerinin 3, 1 ve 2 ile karışımıysa x'in gittiği yer de onların gittiği yerlerin 3, 1 ve 2 ile karışımı olmak zorundadır. Bir doğrusal dönüşümü tanımak için bütün vektörlerde ne yaptığını bilmen gerekmez; taban vektörlerini nereye götürdüğünü bilmen yeter.

Matris bu bilginin tablosudur: her sütunu, bir taban vektörünün gittiği yer. İki satır ve üç sütunlu bir M matrisi düşün; sütunları (1; 0), (0; 2) ve (−1; 1) olsun. Üç boyutlu bir vektörü iki boyuta indirir. x'i geçirelim: 3 · (1; 0) + 1 · (0; 2) + 2 · (−1; 1) = (3; 0) + (0; 2) + (−2; 2) = (1; 4). Çarpımın yaptığı iş bir cümleye sığar: **girdinin bileşenleri, sütunların ne kadar karışacağını belirleyen ağırlıklardır.**

Aynı sonuca satır satır çarparak da varırsın. Birinci satır (1; 0; −1) ile x'in nokta çarpımı 3 − 2 = 1, ikinci satır (0; 2; 1) ile 2 + 2 = 4. Elle hesaplarken bu yol daha kısadır; matrisin ne yaptığını ise sütunlar söyler. Şekil 2'de iki okuma aynı sayılarla yan yana duruyor.

![Üstte iki satır ve üç sütunlu M matrisi: birinci satır 1, 0, −1; ikinci satır 0, 2, 1. Sütunların altında sütun 1, sütun 2, sütun 3 yazıyor. Yanında girdi x = (3; 1; 2) ve üç boyuttan iki boyuta notu. Altta iki okuma yan yana. Solda satır okuması: (1; 0; −1) · x = 3 − 2 = 1 ve (0; 2; 1) · x = 2 + 2 = 4, sonuç (1; 4). Sağda sütun okuması: 3·(1; 0) + 1·(0; 2) + 2·(−1; 1), sonuç yine (1; 4). En altta: Sütunlar taban vektörlerinin gittiği yer, girdinin bileşenleri karışım ağırlıklarıdır.](assets/matrisin-sutunlari.svg "Şekil 2 — Sütunlar taban vektörlerinin gittiği yerdir")

4\. makalede bir token'ın vektörünü tablodan satır okuyarak buluyorduk. Bu da bir matris çarpımıdır. Sözlükte dört token, her vektörde üç sayı olsun ve her token'ın vektörünü bir sütuna yazalım: üç satırlı, dört sütunlu bir matris. İkinci token'ı okumak, (0; 1; 0; 0) vektörünü bu matristen geçirmektir. Yalnız bir bileşeni 1, kalanı 0 olan bu vektöre **tek-sıcak** (one-hot) denir. Az önceki kurala göre ağırlıklar 0, 1, 0, 0'dır; karışımdan geriye yalnız ikinci sütun, yani o token'ın embedding'i kalır.

Kodda tablo satır satır tutulur ve tek-sıcak vektör soldan çarpılır, çıkan üç sayı aynıdır. Program sıfırlarla çarpmaya uğraşmaz, doğrudan satırı okur; arama, bu çarpımın kısa yoludur. Tablo bir matris olduğu için onu başka bir matrisle de çarpabilirsin; son bölümdeki sonuç buna dayanıyor.

Dönüşüm dili, 3\. makalede iki katmanı 5x + 11'e indiren hesabı da genelleştirir. Ardışık iki doğrusal dönüşüm yine doğrusal bir dönüşümdür ve matrisi, iki matrisin çarpımıdır. Katmanlardaki sapma (oradaki 11) her adıma sabit bir kaydırma ekler; kaydırmalar da tek bir kaydırmada toplanır. Yalnız ağırlık ve sapmadan oluşan yüz katman, bu yüzden tek katmanın yaptığından fazlasını yapamaz. Derinlik, aradaki aktivasyon bu toplanmayı bozduğu için işe yarar.

## Benzerliğin üç cetveli

6\. makaleden beri iki vektörün benzerliğini nokta çarpımla ölçüyoruz. Eşleştirip çarpıp toplamak neden benzerliği ölçsün? a = (3; 4) ile b = (10; 0) vektörlerini al: a · b = 3 · 10 + 4 · 0 = 30. b yatay eksende uzandığı için hesaba a'nın yalnız yatay parçası girdi, yani a'nın b üzerine düşen gölgesi olan 3. a'nın kendi uzunluğu √(9 + 16) = 5'tir. Gölgenin bu uzunluğa oranı, 3 ÷ 5 = 0,6, aradaki açının kosinüsüdür; oklar aynı yöne bakarken 1, birbirine dikken 0, zıt yönlerdeyken −1 olur. Demek ki

a · b = 5 × 10 × 0,6 = 30.

Eşitlik her çift için geçerlidir. İki oku birlikte döndürmek ne uzunluklarını ne açılarını ne de nokta çarpımlarını değiştirir, dolayısıyla birini her zaman yatay eksene yatırabilirsin. Nokta çarpım iki ayrı bilgiyi tek sayıda birleştirir: **ne kadar büyükler** ve **ne kadar aynı yöne bakıyorlar**. Kosinüs 1'i aşamadığı için nokta çarpım da uzunlukların çarpımını aşamaz; eşitlik yalnız iki ok aynı yöne bakınca olur.

Bir vektörün uzunluğuna **norm** denir ve bileşenlerin kareleri toplamının kareköküdür. (7\. makaledeki katman normalleştirme bir işlemdi, norm ise bir sayıdır.) Nokta çarpımı iki norma bölersen geriye yalnız açı kalır; bu sayının adı **kosinüs benzerliği** (cosine similarity). Üçüncü cetvel olan Öklit uzaklığı iki okun uçları arasını ölçer: bileşen farklarının kareleri toplamının karekökü.

Şimdi a = (3; 4) için üç aday olsun: b = (10; 0), c = (2; 2), d = (4; 3).

- **Nokta çarpım:** b 30, c 3 · 2 + 4 · 2 = 14, d 24. Kazanan b.
- **Kosinüs:** b 30 ÷ (5 × 10) = 0,600; c 14 ÷ (5 × 2,828) = 0,990; d 24 ÷ (5 × 5) = 0,960. Kazanan c.
- **Öklit uzaklığı:** b için farklar 7 ve 4, uzaklık 8,06; c için 1 ve 2, uzaklık 2,24; d için 1 ve 1, uzaklık 1,41. Kazanan d.

Şekil 3'te uzaklıklar, a'nın ucundan çıkan kesikli çizgilerdir.

![Aynı başlangıçtan çıkan dört ok. a = (3; 4) sabit; b = (10; 0) uzun ve yatay, c = (2; 2) kısa ve a'ya yakın yönde, d = (4; 3) a'nın hemen yanında bitiyor. a'nın ucundan ötekilerin ucuna kesikli çizgiler: b'ye 8,06, c'ye 2,24, d'ye 1,41. Alttaki tablo sırasıyla uzunluk, nokta çarpım, kosinüs ve Öklit uzaklığını veriyor. b: 10; 30; 0,600; 8,06. c: 2,828; 14; 0,990; 2,24. d: 5; 24; 0,960; 1,41. Öne çıkan: nokta çarpımda uzun olan b, kosinüste yönü en yakın c, Öklit uzaklığında ucu en yakın d. Bütün uzunluklar 1 ise üç sütunda da c.](assets/uc-cetvel-iki-siralama.svg "Şekil 3 — Aynı adaylar, üç cetvel, üç ayrı kazanan")

b yana baktığı hâlde uzunluğuyla öne geçti; c kısalığı yüzünden nokta çarpımda sona düştü, yönü sayesinde kosinüste başa çıktı. Üç cetvel de doğru hesapladı, sordukları soru ayrıydı: nokta çarpım "büyük ve aynı yönde" arar, kosinüs "yalnızca aynı yönde". 29\. makaledeki anlamsal arama nokta çarpım kullanıyordu; boylar eşitlenmemişse orada belge vektörünün uzunluğu da sıralamaya girer.

Uzunluklar eşitlenince bu ayrılık kalkar. Her vektörü normuna bölüp uzunluğunu 1 yap. Kosinüs nokta çarpımın kendisi olur. Uzaklığın karesi, fark vektörünün kendisiyle nokta çarpımıdır; açınca |a|² + |b|² − 2 a · b, uzunluklar 1 olduğu için de 2 − 2 a · b kalır. Nokta çarpım büyüdükçe uzaklık küçüldüğünden **üç cetvel aynı sırayı verir**. Bizim adaylarda nokta çarpım 0,600, 0,990 ve 0,960'a, uzaklığın karesi 0,800, 0,020 ve 0,080'e döner: ikisinde de c birinci, d ikinci, b üçüncü. 43\. makalede tam taramada nokta çarpım, sıkıştırılmış dizinde karesel uzaklık kullanmıştık; ikisinin aynı komşuyu bulması bu koşula bağlıdır. 39\. makalede kosinüs ile nokta çarpımın aynı sayıyı vermesi için aranan koşul da buydu.

Uzunluklar farklıysa hangi cetvel? Cevabı modelin eğitimi verir, çünkü eğitim yalnız kendi kullandığı sayıyı denetler. Bir öneri modelinde iki ürünün vektörleri (1; 1) ve (1; −1), kullanıcınınki (2; 3) olsun. Model beğeniyi nokta çarpımla tahmin ediyor: 5 ve −1. Ürünlerin ilk bileşenini 10'la çarp, kullanıcınınkini 10'a böl. Ürünler (10; 1) ve (10; −1), kullanıcı (0,2; 3) oldu; tahminler yine 5 ve −1. Modelin gözünde hiçbir şey değişmedi, ama iki ürünün kosinüsü 0'dan 0,980'e çıktı. Harald Steck ve arkadaşları aynı serbestliği 2024'te, çözümü kâğıt üstünde yazılabilen basit modellerde gösterdi. Ağırlıkları küçük tutan cezanın bir biçiminde aynı tahminlerden başka başka kosinüsler çıkabiliyor; öbür biçiminde çözüm belli, ama kosinüsün kaç olacağını cezanın kendisi belirliyor.

Buradan çıkan kural yalın: model hangi ölçüyle eğitildiyse onunla ara. Sentence Transformers belgeleri de (Aralık 2026) nokta çarpımla eğitilmiş modellerinin nokta çarpımla kullanılmasını ister.

## Uzayın gerçek biçimi

Cetveli seçtin, iki kelimenin kosinüsü 0,9 çıktı. Bu yüksek mi? Vektörler her yöne dengeli dağılsaydı, evet: 768 boyutta rastgele iki yönün kosinüsü 0 çevresinde, tipik olarak 0,04'ten az sapmayla kalır, 0,9 olağanüstü olurdu. Ölçülen uzaylar çoğu kez böyle değil. William Timkey ile Marten van Schijndel'in 2021'deki ölçümünde rastgele iki kelime word2vec'te ortalama 0,13, GPT-2'nin son katmanında 0,885 alıyor. GPT-2'nin o katmanında 0,9, sıradan bir çiftin skorudur.

Yönlerin böyle dengesiz dağılmasına **eşyönsüzlük** (anisotropy) denir. Kawin Ethayarajh 2019'da BERT, ELMo ve GPT-2'de, giriş dışındaki bütün katmanlarda temsillerin dar bir koniye sıkıştığını ölçmüştü. Koni her modelde yok: Anemily Machina ile Robert Mercer 2024'te 410 milyon parametre ve üstündeki Pythia modellerinin çok daha dengeli dağıldığını gösterdi. Bu yüzden bir skor, modeli ve katmanı söylenmeden yorumlanamaz.

Kosinüs açıyı burada da doğru ölçüyor; yanıltan, sayıyı tek başına okumak. Aynı soruya gelen sonuçları sıralıyorsan skorların yüksekten başlaması tek başına zarar vermez; her skordan aynı sayıyı çıkarsan bile sıra değişmez. "0,8'in üstü benzerdir" gibi bir eşik koyuyorsan durum başka: önce rastgele çiftlerin kaç aldığına bak, eşiği kendi etiketli örneklerinden seç.

Bazen sıranın kendisi de bozulur. Timkey ile van Schijndel, bağlamsal modellerde kosinüsü çoğu zaman bir ile üç **serseri boyutun** (rogue dimension) belirlediğini buldu. GPT-2 ile aynı dönemden bir dil modeli olan XLNet'in son katmanında 667 numaralı boyutun ortalama aktivasyonu 180,0; öteki 767 boyutun ortalaması −0,084, standart sapması 0,77. Nokta çarpıma her boyut iki değerin çarpımıyla girer. Bu sayılarla kaba bir hesap yaparsan tek boyuttan 180 × 180 = 32.400 gelir, öteki 767 boyutun toplamı ise 460 kadardır (767 × (0,77² + 0,084²)). Aynı şeyi iki boyutta görebilirsin: (180; 1) ile (180; −1) ikinci boyutta birbirinin zıddı, kosinüsleri yine 0,9999. Skor iki kelimeyi değil, o tek boyutu ölçmüş olur.

Model bu boyutlara aynı ölçüde dayanmıyor. Araştırmacılar boyutları tek tek kapatıp modelin tahmininin ne kadar değiştiğine baktı: GPT-2 ile XLNet'in son katmanında kosinüse hükmeden boyutların tahmindeki payı yok denecek kadar azdı. 27\. makalede birkaç dev boyutu sıfırlamanın büyük bir modeli bozduğunu görmüştük; orada aykırı değerler bütün katmanlara yayılmıştı, burada söz konusu olan yalnız son katman. Bir boyutun büyüklüğüne bakıp modeldeki önemini bilemezsin.

Neyi düzelteceğin, boyutun nasıl büyük olduğuna bağlı. Değeri herkeste aşağı yukarı aynıysa ortalama vektörü bütün vektörlerden çıkarmak yeter, ortak kayma gider. Kelimeden kelimeye çok oynuyorsa yetmez. Birinci boyutu kiminde 10, kiminde −10 olan bir uzay düşün: ortalama zaten 0'dır, çıkaracak bir şey yoktur, ama (10; 1; 1; 1) ile (−10; 1; 1; 1) üç boyutta aynı oldukları hâlde kosinüsleri −0,94 çıkar. Burada her boyuttan kendi ortalamasını çıkarıp kendi standart sapmasına bölmek gerekir; 34\. makalede ödüllere yapılan işlemin aynısıdır ve standartlaştırma diye anılır. Artık 10'luk boyut da 1'lik boyut da aynı ağırlıkta söz sahibidir. Bir boyutta ikisi birden de bulunabilir. GPT-2 ile XLNet'in son katmanındaki serseri boyutlar böyledir: ortalamaları büyüktür, değerleri de kelimeden kelimeye çok oynar; ortalama gidince oynaklık kalır. Timkey ile van Schijndel orada ortalamayı çıkarmanın işe yaramadığını, standartlaştırmanın ise BERT'in ilk katmanları dışında her yerde skorları insan yargısına yaklaştırdığını ölçtü.

Üçüncü bir yol, ortalamayı çıkardıktan sonra en baskın birkaç yönü de atmaktır. Jiaqi Mu ile Pramod Viswanath 2018'de bunun word2vec ve GloVe gibi, kelime başına tek vektör tutan tablolarda temsilleri küçük ama tutarlı biçimde iyileştirdiğini gösterdi: kelime benzerliğinde ortalama yüzde 1,7. GPT-2'nin son katmanında ise kaç yön atılırsa atılsın anlamlı bir kazanç çıkmadı.

Bir skora güvenmeden önce aynı modelin aynı katmanından bin rastgele çift al ve iki şeye bak. Ortalama skorları kaç? Bir boyutun ortalaması ya da yayılımı ötekilerden kat kat büyük mü? İlk cevap ilgisiz çiftlerin nerede durduğunu gösterir; eşiği onun üstünde, etiketli örneklerinle ararsın. İkincisi hangi düzeltmenin gerektiğini söyler.

## Aynı uzayın ikinci okunuşu

Kral − erkek farkına anlamını veren şey, kelime vektörü ile bağlam vektörünün nokta çarpımıydı. Bu çarpımların hepsini bir arada düşün: kelime tablosunu bağlam tablosuyla çarparsan her kelime ile her bağlam için bir sayı taşıyan dev bir tablo çıkar. Skip-gram bu tabloyu hiç yazmaz; iki küçük tabloyu, çarpımları ona yaklaşacak biçimde ayarlar. Bir matrisi daha küçük matrislerin çarpımı olarak yazmaya **matris ayrıştırması** (matrix factorization) denir. 19\. makaledeki LoRA da ağırlıklardaki değişimi iki küçük matrisin çarpımı olarak öğreniyordu.

Dev tabloda ne yazdığını Omer Levy ile Yoav Goldberg 2014'te buldu. Uydurma sayılarla izleyelim. "Taht" bütün bağlamların binde 1'i, kralın yanındakilerin ise yüzde 1'i olsun: kralın yanında, rastgele bir yerde geçeceğinden 10 kat sık geçiyor. Bu oranın logaritmasına **noktasal karşılıklı bilgi** (pointwise mutual information) denir; burada ln 10 ≈ 2,30. İki kelime birbirinden habersizse oran 1, logaritması 0 olur.

Bu sayının tabloya nasıl girdiği, Tomáš Mikolov ve arkadaşlarının 2013'te önerdiği negatif örneklemeden okunur. 4\. makalede gördüğün gibi model, metinde gerçekten yan yana geçen çifti sıklıklarına göre rastgele çekilen kelimelerle kurulmuş uydurma çiftlerden ayırmayı öğrenir. Her gerçek çiftin yanına 5 uydurma çift konuyorsa kral–taht çifti gerçeklerde, uydurmalardakinin 10 ÷ 5 = 2 katı görülür. Modelin kaybı, nokta çarpım bu oranın logaritmasına eşitken en küçüktür: ln 2 ≈ 0,69, yani 2,30 − ln 5. Demek ki tablonun her hücresinde noktasal karşılıklı bilgi, sabit bir miktar aşağı kaydırılmış hâliyle durur. Eşitlik, vektörlerin boyutu yeterince büyükse tam tutar; küçükse iki tablo dev tabloyu ancak yaklaşık kurar ve sık geçen çiftlere öncelik verir.

Aynı tabloya hiç sinir ağı eğitmeden, sayarak da varılabilir. Levy ile Goldberg bunu yaptı. Hiç birlikte geçmemiş çiftlerin oranı 0'dır, logaritması alınamaz. Yalnız onlara 0 yazılsa, az da olsa birlikte geçmiş ama eksi çıkmış çiftler hiç geçmemişlerden kötü görünürdü. Bu yüzden eksi hücrelerin hepsini sıfırladılar ("pozitif" sürüm), sonra tabloyu doğrudan ayrıştırdılar. Kelime benzerliği görevlerinde sonuç Skip-gram kadar iyiydi, analoji sorularında Skip-gram önde kaldı.

O öndeliğin nereden geldiğini, Ido Dagan'ın da katıldığı 2015 karşılaştırması gösterdi. Google'ın analoji kümesinde bütün iyileştirmeler kapalıyken Skip-gram 0,530, sayım tablosunun kendisi 0,491 alıyor. Yalnız analoji hesabında toplama yerine çarpma kullanınca sayım 0,650'ye çıkıp 0,552'de kalan Skip-gram'ı geçiyor. Her yönteme kendi en iyi ayarı verilince ikisi 0,679 ve 0,688'de buluşuyor. Fark her yerde kapanmıyor: aynı koşulda MSR analoji kümesinde sayım 0,535, Skip-gram 0,645. Yazarların vardığı sonuç, kazançların büyük bölümünün algoritmadan değil, tasarım ve ayar (hiperparametre) seçimlerinden geldiği ve bu seçimlerin eski sayım yöntemlerine de taşınabildiği.

Skip-gram'ın embedding tablosunu böylece daha büyük bir matrisin sıkıştırılmış hâli olarak görebiliyoruz. Bir Transformer'ın giriş tablosu için böyle bir eşitlik gösterilmiş değil, ama o da bir matris ve aynı soru ona da sorulabilir: bir matrisi "sıkıştırmak" ne demek, hangi bilgi kalıyor ve hangisi atılıyor?

## Kaynakça

- Axler, S. (2024). *Linear Algebra Done Right* (4. baskı). Springer, açık erişim; vektör uzayının tanımı 1B (s. 12), doğrusal dönüşümler 3A (s. 52), matrisler ve rank 3C (s. 69–79), iç çarpım ve norm 6A (s. 182). [Bağlantı](https://linear.axler.net/)
- Steck, H., Ekanadham, C. & Kallus, N. (2024). *Is Cosine-Similarity of Embeddings Really About Similarity?* WWW '24 Companion. [Bağlantı](https://doi.org/10.1145/3589335.3651526)
- Sentence Transformers (2026). *MSMARCO Models (Version 5)*, belge sayfası; bakılan tarih 23 Aralık 2026. [Bağlantı](https://www.sbert.net/docs/pretrained-models/msmarco-v5.html)
- Timkey, W. & van Schijndel, M. (2021). *All Bark and No Bite: Rogue Dimensions in Transformer Language Models Obscure Representational Quality*. EMNLP 2021. [Bağlantı](https://aclanthology.org/2021.emnlp-main.372/)
- Ethayarajh, K. (2019). *How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings*. EMNLP-IJCNLP 2019. [Bağlantı](https://aclanthology.org/D19-1006/)
- Machina, A. & Mercer, R. E. (2024). *Anisotropy is Not Inherent to Transformers*. NAACL 2024. [Bağlantı](https://aclanthology.org/2024.naacl-long.274/)
- Mu, J. & Viswanath, P. (2018). *All-but-the-Top: Simple and Effective Postprocessing for Word Representations*. ICLR 2018. [Bağlantı](https://openreview.net/forum?id=HkuGJ3kCb)
- Levy, O. & Goldberg, Y. (2014). *Neural Word Embedding as Implicit Matrix Factorization*. NeurIPS 2014. [Bağlantı](https://papers.nips.cc/paper_files/paper/2014/hash/b78666971ceae55a8e87efb7cbfd9ad4-Abstract.html)
- Mikolov, T., Sutskever, I., Chen, K., Corrado, G. & Dean, J. (2013). *Distributed Representations of Words and Phrases and their Compositionality*. NeurIPS 2013. [Bağlantı](https://papers.nips.cc/paper_files/paper/2013/hash/9aa42b31882ec039965f3c4923ce901b-Abstract.html)
- Levy, O., Goldberg, Y. & Dagan, I. (2015). *Improving Distributional Similarity with Lessons Learned from Word Embeddings*. Transactions of the ACL 3, 211–225. [Bağlantı](https://aclanthology.org/Q15-1016/)
