---
article_id: article_a8ba5966-f811-496e-872e-ab6832679b7c
title: "Performans Mühendisliği: Dikkati Hızlandırmak"
slug: performans-muhendisligi-dikkati-hizlandirmak
category: models-and-training
level: advanced
reading_order: 108
summary: "Aynı kartta, aynı sonucu veren iki programdan biri neden kat kat hızlı biter? Kartın içinde zamanı neyin harcadığını ve dikkat hesabının, matematiği değişmeden, çipten çipe yeniden yazılarak nasıl hızlandığını gösterir."
tags:
  - cekirdek-muhendisligi
  - bellek-erisimi
  - islem-birlestirme
  - karma-duyarlik
  - kullanim-orani
content_hash: sha256:3559ed320e4b03732733f137f8ecaf18458e389d07de3c9348f448b1727401e9
classification_version: 1
classification_batch: 26
revised_at: "2026-12-24"
revision_note: "Yüzde 10 daha az işlemin en çok 6 puan kazandırdığı yanlıştı: kazanç 6 ile 45 puan arasında. Bellek kullanım veriminin ters yazılan tanımı ve birleştirme örneği de düzeltildi."
---
## Kartın içinde kalan kayıp

Bir dil modelinin tek bir katmanında iki adım neredeyse aynı süreyi alıyor: softmax 453 mikrosaniye, geniş bir matris çarpımı olan doğrusal katman 451. Oysa softmax'ın gerektirdiği işlem ötekininkinin **171'de biri**. Süreyi işlem sayısı belirleseydi softmax üç mikrosaniye bile sürmezdi.

Böyle adımların bedeli bütün koşuda görünür. 107\. makaledeki tabloda modelin hiç bölünmediği en küçük koşu bile tepe hızın yüzde 44'ünde kalıyordu; trilyon parametreli koşuda oran yüzde 52'ydi. Kaybın bir payı kartların birbirini beklemesinden gelir. Ama bölünmemiş bir model de yarıdan fazlasını kaybediyorsa kaybın büyük bir payı **kartın içindedir** ve modeli kartlara bölmek onu gidermez.

## Bir FLOP bir zaman birimi değildir

8\. makaleden beri hesabı FLOP ile sayıyoruz: GPT-3'ün eğitimi 3,14×10²³ işlem. Bu sayı ne kadar iş yapılacağını doğru söyler. Süreye çevirirken ise her işlemin aynı süreyi aldığını varsayarız ve kart bu varsayımı doğrulamıyor.

Andrei Ivanov, Nikoli Dryden, Tal Ben-Nun, Shigang Li ve Torsten Hoefler'in MLSys 2021'de sunduğu çalışma bunu ölçüyor. BERT-large adlı dil modelinin tek bir katmanını bir V100 kartında, 512 token'lık sekiz örnekle ileri ve geri çalıştırıyor; her işlem sınıfının işlemden ve süreden aldığı payı ayrı ayrı çıkarıyor. Baştaki iki süre de oradan.

| İşlem sınıfı | İşlemin yüzdesi | Sürenin yüzdesi |
|---|---|---|
| Matris çarpımları | %99,80 | %61,0 |
| İstatistiksel normalleştirme | %0,17 | %25,5 |
| Öge bazlı işlemler | %0,03 | %13,5 |

İkinci satır softmax ile katman normalleştirmesidir: ikisi de önce bir dizi sayıdan ortak bir değer çıkarır, sonra onu sayıların her birine uygular. Satırın süresinin beşte üçünü softmax tek başına tutuyor. Üçüncü satır her sayıyı tek başına işleyen adımlardır: sapma ekleme, aktivasyon fonksiyonu, artık bağlantının toplanması ve seyreltme (dropout), yani eğitimde bazı sayıları rastgele sıfırlama.

Matris çarpımı **dışındaki** işlemler toplamın yüzde 0,20'si, ama sürenin yüzde 39'u. Birim işlem başına düşen süreyi oranlarsak bu işlemler yaklaşık **319 kat** pahalı çıkar: (39 ÷ 0,20) ÷ (61 ÷ 99,80) = 195 ÷ 0,611 (kendi hesabımız).

Bu yüzden silinen işlem sayısı kazanılan süreyi söylemez. İşlemlerin yüzde 10'unu silen iki değişiklik düşün ve her sınıfın süresi, işlemi kadar kısalsın. Birinci değişiklik hepsini matris çarpımından siliyor: süre 10 × 61 ÷ 99,8 = 6,1 puan kısalır. İkincisi önce matris dışındaki yüzde 0,2'nin tamamını, sonra matristen 9,8'i siliyor: 39 + 6 = 45 puan. Silinen işlem aynı, kazanç yedi kat farklı. Şekil 1 nedenini gösteriyor: çubuğun ucunda seçilemeyen dilim, sürenin beşte ikisine yayılıyor.

![Üst üste iki yatay yüzde çubuğu. Üstteki işlemin payı: matris çarpımı yüzde 99,80 ile çubuğun neredeyse tamamını kaplar; matris dışındaki işlemler yüzde 0,20'dir ve sağ uçta görünmeyecek kadar incedir. Alttaki sürenin payı: matris çarpımı yüzde 61,0, softmax ve normalleştirme yüzde 25,5, öge bazlı işlemler yüzde 13,5. İki kesikli çizgi ince dilimi alttaki iki bölmeye bağlar: binde iki, sürenin yüzde 39'una yayılıyor. Altta: birim işlem başına yaklaşık 319 kat, yani 4 çarpı 80; 4 koşturan birimden gelir, 80'in başlıca nedeni bellek beklemektir. Kayıt: ölçüm BERT-large'ın bir katmanı ve V100 kartı; yüzdeler Ivanov ve arkadaşlarından, bölmeler kendi hesabımız.](assets/islem-sinifi-ve-sure.svg "Şekil 1 — İşlemlerin binde ikisi, sürenin yüzde 39'u")

Farkın iki kaynağı var. Birincisi **bellek erişimi**. Doğrusal katman kart belleğiyle çip arasında 25 milyon sayı taşıyor ve 34,4 milyar işlem yapıyor; sayılar 16 bitlik olduğundan taşınan bayt başına 683 işlem düşüyor. Getirdiği her sayıyı yüzlerce çarpmada yeniden kullanıyor. Softmax ise 134 milyon sayı taşıyor, yani 5,3 kat çok; bayt başına gereken işlem bir bile değil, 0,75. Bu oran 89\. makaledeki işlem yoğunluğu. V100'ün sırt noktası, saniyede 125 trilyon işlem bölü 900 milyar bayt, 139'dur: doğrusal katman onun sağında kalıp çipi çalıştırıyor, softmax çok solunda kalıp çipi bekletiyor. Aynı çalışmaya göre BERT eğitiminde sürenin yüzde 37'si böyle bellek bekleyen işlemlerde geçiyor.

İkincisi **koşturan birim**. Çipte matris çarpımına ayrılmış özel birimler var; onlara uymayan iş daha yavaş genel birimlerde yürüyor. V100'de matris birimleri saniyede 125, genel birimler 31,4 trilyon işleme çıkabiliyor: fark 4 kat. 319 yaklaşık 4 × 80 ettiğine göre geriye kalan 80 katın başlıca nedeni beklemedir. Matris çarpımları kendi tepe hızının yarısını biraz aşarken öteki işlemler kendi tepelerinin yüzde birine ulaşmıyor (kendi hesabımız). Yapılacak işin sırası buradan çıkar: önce bekleme giderilir, birim farkı ancak ondan sonra görünür.

Bu çabanın bir tavanı da var. Matris dışındaki her şey sıfır sürede bitseydi adım 1 ÷ 0,61 = 1,64 kat hızlanırdı. Daha ötesi, matris çarpımını da hızlandırmayı ister.

## Çekirdek: karta gönderilen tek bir program

Bir hızlandırıcıda hesap, **çekirdek** (kernel) denen birimler hâlinde koşar: karta gönderilen ve çipin binlerce işlem birimi üzerinde aynı anda çalışan tek bir program. Her çekirdek girdisini kart belleğinden okur, işini yapar, sonucunu kart belleğine geri yazar. (10\. makaledeki örnekleme kuralı, 97\. makaledeki fonksiyon ve 26\. makaledeki işlem birimi de çekirdek adını taşır; buradaki bir programdır.)

İleri beslemeli katmanın sonunda üç küçük adım art arda gelir: sapma eklenir, seyreltme uygulanır, artık bağlantı toplanır. Her biri ayrı çekirdekse ara sonuç her seferinde kart belleğine yazılır ve sonraki çekirdek onu oradan geri okur. Oysa yapılan aritmetik, tek bir gidiş gelişle bitebilecek kadar azdır. Çözümün adı **birleştirme** (fusion): art arda gelen işlemleri tek bir çekirdeğe koymak, böylece ara sonuç kart belleğine hiç inmez, çipin içindeki hızlı bellekte kalır. Ara sonucun tamamının oraya sığması gerekmez: bu adımlarda her sayı ötekileri beklemeden üç işlemden de geçip yazılır, çipte her an yalnız küçük bir parça durur.

GPT-3'ün ölçüleriyle sayalım. Bir katmanın aktivasyon dizisi, 2.048 token'lık tek örnekte 2.048 × 12.288 = 25,2 milyon sayıdır ve 16 bitte 50,3 MB tutar. Bu dizinin bir kez okunması ya da yazılması bir tur olsun. Sapma ekleme diziyi okur ve yazar: 2 tur. Seyreltme de 2. Toplama iki dizi okuyup birini yazar: 3. Ayrı ayrı 7 tur, 352 MB. Tek çekirdekte iki okuma ve bir yazma yeter: 3 tur, 151 MB. 106\. makaledeki kartın saniyede 1,5 TB'lık bandıyla ilki 235, ikincisi 101 mikrosaniye sürer (Şekil 2, kendi hesabımız).

![Beş satırlı, üç sütunlu bir tablo ve altında iki kutu. Başlık: sapma, seyreltme ve toplama, GPT-3 ölçüleri, tek örnek, tek katman. Sütunlar: ölçü, ayrı çekirdekler, birleştirilmiş. Çekirdek sayısı 3 ve 1. Kart belleği turu 7 ve 3. Taşınan bayt 352 MB ve 151 MB. 1,5 TB/s bantta süre, vurgulu, 235 ve 101 mikrosaniye. Yapılan işlem sayısı iki sütunda aynı. Turlar kutusu: ayrıyken 2 + 2 + 3, birleşince iki okuma ve bir yazma. Sınır kutusu: bekleyen ara sonuç çipe sığmalıdır; geri geçişin isteyeceği ara değer yine kart belleğine yazılır. Kayıt: sayılar kendi hesabımız.](assets/cekirdegin-gidis-gelisi.svg "Şekil 2 — Aynı aritmetik, farklı sayıda tur")

Fark katman başına 134 mikrosaniye, doksan altı katmanda 12,9 milisaniye. Bu zincir tek başına az kazandırır: aynı örneğin ileri ve geri geçişi, kart başına saniyede 135 trilyon işlemle, 15,9 kart-saniye tutar ve 12,9 milisaniye bunun binde biri bile değildir. Asıl trafik dikkattedir. Aynı ölçülerde her token'ın her token'a verdiği skorları tutan dikkat matrisi 96 baş × 2.048² sayı, yani 805 MB eder; aktivasyon dizisinin on altı katı. Skorları ölçekleme, maskeleme ve softmax ayrı çekirdeklerse bu matris üç kez gidip gelir.

Kazanç ölçülmüş de. Deepak Narayanan ve arkadaşlarının SC 2021 çalışması, dikkattekiler dahil bu küçük adımları birleştirmenin etkisini ayırıyor: 175 milyar parametreli modelde kart başına verim 113'ten 135 teraFLOP/s'ye çıkıyor, yüzde 19; 530 milyarlık modelde 133'ten 148'e, yüzde 11. Çalışma farkı açıklamıyor, ama yönü beklenen yön. Modelin genişliği, yani token başına taşınan sayı, 12.288'den 20.480'e çıkıyor; ağırlıkla yapılan matris çarpımının işi genişliğin karesiyle, küçük adımlarınki en çok genişliğin kendisiyle büyüyor. Model genişledikçe küçük adımların süredeki payı azalır. Baştaki yüzde 39 da genişliği 1.024 olan bir modelin sayısıdır, her model için geçmez.

Ivanov ve arkadaşları küçük zincire normalleştirmeyi de katıyor: dört adım ayrı ayrı 172, tek çekirdekte 101 mikrosaniye. Bütün katmanda taşınan veri yüzde 22,91 azalıyor ve katman 1,30, BERT eğitiminin tamamı 1,19 kat hızlanıyor. Bu 1,30'un hepsi birleştirmeden gelmiyor. Taşınan veriyi benzer oranda azaltan hazır bir derleyici aynı katmanda 1,09 katta kalıyor; yazarlar aradaki farkı iki şeye bağlıyor: sorgu, anahtar ve değer çarpımlarını tek çarpımda toplamak ve verinin bellekte **hangi düzende** durduğu.

Düzen şu yüzden önemli: kart belleği tek sayı vermez, 32 baytlık bitişik bir parça verir. 16 bitte bu, yan yana duran 16 sayıdır. Matrisin satırları bellekte art arda dizilmişse bir satırı okurken gelen her sayı işe yarar. Aynı matris sütun sütun dizilmişse satırın iki komşu sayısı birbirinden uzakta durur; en kötü durumda her parçadan tek sayı kullanılır ve on altı kat çok bayt taşınır. Çalışmada aynı matris çarpımı, yalnız boyutların bellekteki sırası değiştirilerek yüzde 52'ye varan oranda hızlanıyor.

Aynı çalışma sonucunu elle eniyilenmiş bir uygulamayla da karşılaştırıyor ve aradaki fark 1,08 kat. Yani kazancın büyük kısmını uzmanlar zaten almış durumda; sistematik yöntemin getirdiği şey o son dilim ve aynı işi her yeni model için elle yapmak zorunda kalmamak.

Birleştirmenin sınırı, bekleyen ara sonucun çipe sığmasıdır. Katman normalleştirmesi ortalamayı bilmeden ilk sayıyı bile düzeltemez, ama beklettiği şey tek bir token'ın vektörüdür: GPT-3'te 24 KB. A100'de çipin içindeki hızlı bellek 108 öbeğe dağılmıştır ve her öbeğe 192 KB düşer. Vektör sığar; ortalamayı almak ve uygulamak tek çekirdekte iki döngüyle biter. Eğitimin ikinci bir sınırı var: geri geçişin isteyeceği ara değer, çekirdekler birleşse de kart belleğine yazılır.

## İki cetvel: kullanım oranı ve bellek kullanım verimi

Dikkatin girdisine sapma ekleyen çekirdek, koştuğu birimlerin tepe hızının yalnız yüzde 0,5'ine ulaşıyor. Kötü mü yazılmış? 106\. makaledeki kullanım oranından, yani ulaşılan hızın tepe hıza oranından, bu anlaşılmaz. Taşıdığı bayt başına bir işlem bile yapmayan bir adımda o oran her durumda düşük çıkar, çünkü çip zamanının neredeyse tamamını veri bekleyerek geçirir.

Ivanov ve arkadaşları bellek tarafının cetvelini de kullanıyor: **bellek kullanım verimi** (memory usage efficiency). İki oranın çarpımıdır. Birincisi, hesabın taşımak **zorunda** olduğu en az baytın gerçekte taşınana oranı: 1 GB yeterken 2 GB taşıyan çekirdek 0,5 alır. İkincisi, ulaşılan bant genişliğinin tepe bant genişliğine oranı. O çekirdek bandı tam doldursa bile verimi 0,5 × 1, yani yüzde 50'dir. Bir hesabın en az kaç bayt taşımak zorunda olduğu sorusu Hong Jia-Wei ve H. T. Kung'un 1981'deki çalışmasına uzanıyor. Sapma ekleyen çekirdeğin bellek kullanım verimi 78: zorunlu olana yakın bayt taşıyor, bandın çoğunu dolduruyor ve hızlanacak az yeri kalmış.

Hangi cetvelin geçerli olduğunu da iki sayı birlikte söyler: büyük olan, çekirdeğin hangi sınıra dayandığını gösterir. Sapma ekleyende yüzde 0,5'e karşı 78, sınır bellek. Baştaki doğrusal katmanın iyileştirilmiş hâlinde yüzde 62'ye karşı 12, sınır hesap. Ne yapılacağı buna bağlıdır. Bellek bekleyen çekirdekte taşınan bayt azaltılır; birimini dolduran çekirdekte işlem ya da birimin boş geçen anı. Öteki tarafı azaltmak süreyi pek değiştirmez.

## Aynı algoritma, dört uygulama, üç çip

Dikkat hesabı iki sınıra da çarpar. İki matris çarpımı ile aralarındaki bir softmax'tan oluşur: sorgularla anahtarların çarpımı skorları verir, softmax skorları ağırlığa çevirir, ağırlıklar değerlerle çarpılıp toplanır. Softmax bir satırın toplamını bilmeden hiçbir ögeye son hâlini veremiyor, ikinci çarpım da onu bekliyor. Tek satır çipe sığar. Ama getirilen anahtarları bir satırda kullanıp atmak trafiği büyüttüğü için çip onlarca satırı birlikte işler; 64 satır, 2.048 token'da 256 KB eder, bir öbeğin 192 KB'ına sığmaz ve dizi uzadıkça büyür (kendi hesabımız). Bu yüzden iki çarpım ayrı çekirdeklere düşer ve aradaki dev matris kart belleğine yazılır.

25\. makaledeki FlashAttention bu düğümü satırı parça parça toplayarak çözüyor. Softmax her skorun üstelini satırın toplamına böler. Toplam bütün satır için tek bir sayı olduğundan, pay ile payda ayrı ayrı biriktirilebilir. Bir sorgu dört token'a baksın ve bunlar ikişerli iki blokta gelsin. İlk blokta skorların üstelleri 1 ve 2, değerler 10 ve 20: pay 1 × 10 + 2 × 20 = 50, payda 3. İkinci blokta üsteller 4 ve 1, değerler 30 ve 40: pay 50 + 120 + 40 = 210, payda 3 + 5 = 8. Sonuç 210 ÷ 8 = 26,25, satırı bir kerede hesaplamakla aynı. İlk sürüm her blokta o ana kadarki sonucu yine de bölüyor, yeni blok gelince yeniden ölçekliyordu; sonuç aynı, işlem fazlaydı.

İlk blok toplama girince skorları atılabilir. Bekleyen artık satırın kendisi değil, boyu dizi uzunluğuna bağlı olmayan iki toplamdır ve çipe sığarlar. (Satırın o ana kadarki en büyük skoru da tutulur: üstel taşmasın diye her skordan çıkarılır, daha büyüğü gelince eski toplamlar ona göre küçültülür.) Böylece iki çarpım ile softmax tek çekirdeğe giriyor ve ara matris kart belleğine **hiç yazılmıyor**.

Bu yeniden yazım işlemi azaltmıyor. GPT-2 ile yapılan ölçümde işlem yüzde 13 artıyor; kart belleğiyle alışveriş dokuzda bire, süre altıda bire yakın bir değere iniyor. İşlemdeki artış geri geçişten: onun istediği matris saklanmadığı için çipin içinde yeniden hesaplanır ve bu, matrisi kart belleğinden geri okumaktan ucuzdur.

Bekleme giderilince sıra birim farkına geliyor. FlashAttention bu hâliyle A100'ün tepe hızının ancak **yüzde 25 ile 40'ı** arasında çalışıyor. Aynı çipte iyi yazılmış bir matris çarpımı yüzde 80–90'a çıktığına göre arada kapatılacak büyük bir boşluk var.

İkinci uygulama, Tri Dao'nun ICLR 2024'te sunduğu FlashAttention-2, bu boşluğa üç yerden giriyor. İlki matris dışındaki işlem. Yeni sürüm bloklardaki o fazladan bölmeleri atıyor ve, yukarıdaki örnekte olduğu gibi, yalnız en sonda bölüyor. A100'de matris birimi 312, genel birimler 19,5 teraFLOP/s'ye çıktığı için genel birimlerden silinen her işlem **16 matris işlemi** kadar zaman kazandırabiliyor. İkinci değişiklik çipi dolu tutuyor: eskisi her dikkat başını 108 öbekten birine veriyordu, uzun dizide karta tek örnek sığdığında 16 başlı bir model 16 öbeği çalıştırıp ötekileri boş bırakıyordu. Yenisi diziyi de öbeklere bölüyor. Üçüncüsü öbeğin içiyle ilgili: eskiden öbekteki işçiler anahtarları bölüşüyor, sonra parça toplamları çipin içindeki ortak bellekte birleştiriyordu. Şimdi sorguları bölüşüyorlar; her satırı tek işçi bitiriyor ve birleştirme adımı kalkıyor.

Dikkat çekirdeği böylece iki kata yakın hızlanıyor ve tepe hızın **yüzde 50 ile 73'üne** ulaşıyor. Bütün eğitimdeki kazanç daha küçük, çünkü dikkat adımın yalnız bir parçası: 2,7 milyar parametreli bir modeli 8 kartta, 8 bin token'lık dizilerle eğitirken kart başına hız 175'ten 225 teraFLOP/s'ye çıkıyor, 1,3 kat. Bu koşunun kullanım oranı 225 ÷ 312 = 0,72, yani yüzde 72. Sayı, nedensel maskenin boşa çıkardığı dikkat işlemlerini de yapılmış sayıyor; onlar olmadan yaklaşık yüzde 60 eder (kendi hesabımız).

Sonra yeni bir çip geliyor: H100. FlashAttention-2 onda yalnız **yüzde 35** kullanım oranına ulaşıyor. Kod yavaşlamadı; aynı deneyde A100'de 203, H100'de 338 teraFLOP/s veriyor, yani 1,7 kat hızlı. Ama çipin tepe hızı 312'den 989'a, 3,2 kat çıktı ve eski kod yeni kapasitenin çoğunu kullanamıyor.

Jay Shah, Ganesh Bikshandi, Ying Zhang, Vijay Thakkar, Pradeep Ramani ve Tri Dao'nun NeurIPS 2024'te sunduğu FlashAttention-3 bu çip için yazıldı. Veri gelirken hesabı durdurmuyor, 8 bitlik sayılar için çipin donanım desteğini kullanıyor ve softmax'ı matris çarpımıyla iç içe yürütüyor. Sonuncusunun nedeni sayılarda görünür. H100'de softmax'ın üstelini hesaplayan ayrı birim, matris biriminden 256 kat yavaş. Her başın vektörü 128 sayılıkken bir üstele 512 matris işlemi düşüyor; üsteller bu yüzden çarpımın 256 ÷ 512 = yarısı kadar zaman istiyor. İkisi sırayla yapılırsa matris birimi sürenin üçte birinde boş durur. Bir bloğun softmax'ı bir sonraki bloğun çarpımıyla **aynı anda** yürütülünce bu boşluğun bir bölümü kapanıyor: yalnız bu değişikliğin kapatıldığı deneyde hız 661'den 582 teraFLOP/s'ye iniyor. Üç değişiklik birlikte 1,5 ile 2 kat hızlanma getiriyor: 16 bitte 740 teraFLOP/s ve **yüzde 75** kullanım oranı, 8 bitte saniyede 1,2 katrilyon işleme yakın.

Sekiz bite inmenin hata bedeli de çekirdeğin içinde küçültülüyor. 27\. makalede gördüğümüz gibi hatayı büyüten, ötekilerden kat kat büyük birkaç sayıdır: ölçek onlara göre kurulunca küçükler ezilir. FlashAttention-3 sorgu ve anahtarı çarpımdan önce aynı rastgele döndürmeden geçirebiliyor. Döndürme aykırı değeri bütün boyutlara dağıtıyor, sorgu ile anahtarın çarpımını ise değiştirmiyor. Hata düz 8 bite göre **2,6 kat** düşüyor; döndürme kapatılınca kazanç kayboluyor. Aynı bit genişliğinde hatayı, sayıların çarpımdan önce nasıl hazırlandığı belirliyor. Ölçüm yapay sayılarla yapıldı; büyük bir eğitimin kalitesine etkisini çalışma açık bırakıyor.

Bir sonraki çipte, B200'de, denge yeniden değişti: matris birimi iki kattan fazla hızlandı, üstel birimi aynı kaldı ve üsteller artık çarpım kadar sürüyor. FlashAttention-3 bu çipte hiç çalışmıyor. Mart 2026'da yayımlanan FlashAttention-4 işi bu dengeye göre yeniden diziyor, üstellerin bir kısmını da genel birimlere yaptırıyor; kullanım oranı en çok yüzde 71'e varıyor (Şekil 3).

![Beş satırlı, beş sütunlu bir tablo ve altında bir kutu. Sütunlar: uygulama, çip, tepe hız, kullanım oranı, ne değişti. Birinci uygulama, A100, 312, yüzde 25–40: ara matris kart belleğine yazılmıyor. İkinci, A100, 312, yüzde 50–73: matris dışı işlem azaldı, dizi de bölündü. İkinci, H100, 989, yüzde 35, vurgulu: yalnız çip değişti. Üçüncü, H100, 989, yüzde 75: softmax ile çarpım aynı anda. Dördüncü, B200, 2.250, yüzde 71: üstelin bir kısmı genel birimlerde. Kutu: aynı deneyde ikinci uygulama A100'de 203, H100'de 338 teraFLOP/s; hız 1,7 kat, tepe 3,2 kat arttı. Kayıt: hızlar ve oranlar kaynaklardan, katlar kendi hesabımız.](assets/ayni-algoritma-uc-uygulama.svg "Şekil 3 — Tepe yükseldi, aynı kod ona yetişemedi")

Bir çekirdek bir makineyle yapılmış sözleşmedir ve makine değişince sözleşme yeniden yazılır.

## Çekirdeği kim yazar

Art arda gelen küçük adımları birleştirmeyi her model için elle yapmak sürdürülebilir değil; bu iş derleyicilere bırakılabiliyor. Jason Ansel ve arkadaşlarının ASPLOS 2024'te sunduğu PyTorch 2, model kodunu çalışırken yakalayıp bir hesap çizgesine çeviriyor, hangi işlemlerin birleşeceğine kendisi karar veriyor ve çekirdekleri üretiyor. A100'de 180'den fazla gerçek modelde geometrik ortalama kazanç, model bir kez ileri çalıştırıldığında 2,27, eğitimde 1,41 kat. En büyük pay birleştirmeden geliyor. Eğitimin daha az kazanmasını çalışma açıklamıyor; olası bir neden, geri geçişin isteyeceği ara değerlerin yine kart belleğine yazılması.

Dikkat için bu yetmiyor. Softmax'ı biriken iki toplama çevirmek bir birleştirme kararı değil, hesabın yeniden kurulmasıdır. Juechu Dong ve arkadaşlarının 2024'teki çalışması da birleşik dikkat çekirdeklerinin alışılmış derleyici yaklaşımına direndiğini yazıyor; çözümleri, derleyicinin kullanıcının parçasını elle yazılmış bir çekirdeğe yerleştirmesi. Aralık 2026 itibarıyla yeni çiplerin en hızlı dikkat çekirdeklerini uzmanlar yazıyor ya da kod yazan ajanlar deneye deneye buluyor: Mart 2026'da yayımlanan bir çalışmada ajanlar yedi günde, B200 için FlashAttention-4'ten yüzde 10,5'e kadar hızlı bir çekirdek çıkardı.

Bu emeğin karşılığı, süreyi neyin doldurduğuna bağlı. Model çok genişse ve zaman zaten geniş matris çarpımlarında geçiyorsa ya da kart öteki kartları bekliyorsa, daha iyi bir dikkat çekirdeği adımı pek kısaltmaz.

## Kaynakça

- Ivanov, A., Dryden, N., Ben-Nun, T., Li, S. & Hoefler, T. (2021). *Data Movement Is All You Need: A Case Study on Optimizing Transformers*. MLSys 2021. [Bağlantı](https://proceedings.mlsys.org/paper_files/paper/2021/hash/bc86e95606a6392f51f95a8de106728d-Abstract.html)
- NVIDIA (2020). *NVIDIA V100 Tensor Core GPU* (ürün belgesi). [Bağlantı](https://images.nvidia.com/content/technologies/volta/pdf/volta-v100-datasheet-update-us-1165301-r5.pdf)
- Narayanan, D., Shoeybi, M., Casper, J., LeGresley, P., Patwary, M., Korthikanti, V., Vainbrand, D., Kashinkunti, P., Bernauer, J., Catanzaro, B., Phanishayee, A. & Zaharia, M. (2021). *Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM*. SC 2021, s. 1–15. [Bağlantı](https://doi.org/10.1145/3458817.3476209)
- NVIDIA. *CUDA C++ Best Practices Guide*, §10.2.1 (bellek erişiminin 32 baytlık birimi). [Bağlantı](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html)
- Jia-Wei, H. & Kung, H. T. (1981). *I/O Complexity: The Red-Blue Pebble Game*. STOC 1981, s. 326–333. [Bağlantı](https://doi.org/10.1145/800076.802486)
- Dao, T., Fu, D. Y., Ermon, S., Rudra, A. & Ré, C. (2022). *FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness*. NeurIPS 2022. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/67d57c32e20fd0a7a302cb81d36e40d5-Abstract-Conference.html)
- Dao, T. (2024). *FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/98ed250b203d1ac6b24bbcf263e3d4a7-Abstract-Conference.html)
- Shah, J., Bikshandi, G., Zhang, Y., Thakkar, V., Ramani, P. & Dao, T. (2024). *FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/7ede97c3e082c6df10a8d6103a2eebd2-Abstract-Conference.html)
- Zadouri, T., Hoehnerbach, M., Shah, J., Liu, T., Thakkar, V. & Dao, T. (2026). *FlashAttention-4: Algorithm and Kernel Pipelining Co-Design for Asymmetric Hardware Scaling*. arXiv:2603.05451. [Bağlantı](https://arxiv.org/abs/2603.05451)
- Ansel, J., Yang, E., He, H., Gimelshein, N., Jain, A., Voznesensky, M., Bao, B., Bell, P., Berard, D., Burovski, E. ve ark. (2024). *PyTorch 2: Faster Machine Learning Through Dynamic Python Bytecode Transformation and Graph Compilation*. ASPLOS 2024, s. 929–947. [Bağlantı](https://doi.org/10.1145/3620665.3640366)
- Dong, J., Feng, B., Guessous, D., Liang, Y. & He, H. (2024). *Flex Attention: A Programming Model for Generating Optimized Attention Kernels*. arXiv:2412.05496. [Bağlantı](https://arxiv.org/abs/2412.05496)
- Chen, T., Ye, Z., Xu, B., Ye, Z., Liu, T., Hassani, A. ve ark. (2026). *AVO: Agentic Variation Operators for Autonomous Evolutionary Search*. arXiv:2603.24517. [Bağlantı](https://arxiv.org/abs/2603.24517)
