---
article_id: article_8b402a30-5d8c-43c1-8b85-c61950e09a28
title: "Ağaçlar ve İkili Arama Ağaçları"
slug: agaclar-ve-ikili-arama-agaclari
category: data-structures
level: intermediate
reading_order: 11
summary: "Sıralı dizinin hızlı aramasıyla bağlı listenin ucuz eklemesi tek bir yapıda birleşebilir mi? İkili arama ağacını koşulundan başlayarak kurar, işlemlerin bedelini neyin belirlediğini ispatlarla ve aynı anahtarlardan çıkan iki farklı ağaçla gösterir."
tags:
  - ikili-agac
  - ikili-arama-agaci
  - degismez
  - yukseklik
  - sirali-dolasma
content_hash: sha256:bfa0e206ac288c2dbf7a5ad1577a69d45e79a0da68954c89aa94e30e8d31c689
classification_version: 1
classification_batch: 3
revised_at: "2026-12-24"
revision_note: "Yüksekliğin üst sınırı yok diyorduk; var: n − 1. Ardıl da her zaman sağ alt ağaçta değildir: sağ çocuğu olmayan düğümün ardılı, varsa bir atasıdır."
---
## Bir hücre doğrusal kalmıştı

Elinde sürekli değişen bir kayıt kümesi var: kayıt ekleniyor, siliniyor, durmadan aranıyor. Sıralı dizide arama logaritmik sürer, ama her ekleme arkasındakileri kaydırır. Bağlı listede kaydırma yoktur, buna karşılık ikili arama da yoktur. Hangisini seçersen seç, maliyet tablosunda bir hücre doğrusal kalıyor.

İkili arama ağacının fikri şudur: sıralı dizinin **her karşılaştırmada bir tarafı tümüyle eleme** yeteneğini, bağlı listenin **işaretçi değiştirerek yapı değiştirme** esnekliğiyle aynı yapıda birleştirmek. Bunu bir **değişmez (invariant)** kurarak yapar. Değişmez, her işlem bittiğinde yeniden doğru olması gereken koşuldur; ağaç sürekli değişir, koşul korunur. Arama ona güvendiği için bir tarafa hiç bakmaz, ekleme ve silme de o güveni bozmadan bitmek zorundadır. Elenen tarafın ne kadar büyük olduğunu ise değişmez söylemez, ağacın biçimi belirler.

## İkili ağacın dili

Graflar ve ağaçlar makalesinde ağaç, bağlı ve döngüsüz bir graftı. Veri yapısı olarak kullanabilmek için o tanıma tek bir şey eklenir: düğümlerden biri **kök (root)** seçilir. Kök seçmek kenarlara yön verir; her düğümün kök tarafındaki komşusu **ebeveyni (parent)**, diğer komşuları **çocuklarıdır (children)**. Çocuğu olmayan düğüm **yapraktır (leaf)**. Grafta yaprak, derecesi 1 olan düğümdü; burada ölçü çocuk olduğu için tek çocuklu bir kök, derecesi 1 olsa da yaprak sayılmaz.

**İkili ağaçta (binary tree)** her düğümün en fazla iki çocuğu olur ve bu iki çocuk birbirinden ayırt edilir: **sol çocuk** ve **sağ çocuk**. Tek çocuğu olan bir düğümde o çocuğun solda mı sağda mı durduğu yapının anlamını değiştirir. Aynı yapı özyinelemeli olarak da tanımlanır: bir ikili ağaç ya boştur ya da bir kök ile iki ikili ağaçtan, **sol ve sağ alt ağaçtan (subtree)** oluşur. Aşağıdaki tümevarımlar bu tanımın üstünde yürüyecek.

Bir düğüm en az üç şey taşır: bir öğe, sol çocuğun işaretçisi ve sağ çocuğun işaretçisi. Öğenin karşılaştırmada kullanılan parçasına **anahtar (key)** denir. Kimi gerçekleştirme ebeveyn işaretçisini de tutar; yukarı yürümek kolaylaşır, karşılığında her değişiklikte bir işaretçi daha güncellenir.

İki ölçü tanımlıyoruz. Bir düğümün **derinliği (depth)**, o düğümden köke giden yolun uzunluğudur; kökün derinliği sıfırdır. Bir düğümün **yüksekliği (height)**, o düğümü kök kabul eden alt ağaçtaki en büyük derinliktir; yaprakların yüksekliği sıfırdır. Ağacın yüksekliği, kökün yüksekliğidir ve h ile gösterilir. Boş ağacın yüksekliğini −1 sayarız; böylece bir düğümün yüksekliği, yaprakta da tek çocuklu düğümde de, iki alt ağacının yüksekliklerinin büyüğünden bir fazla çıkar.

Bu iki ölçü hedefimizi tek cümlede yazmamızı sağlar: **işlemleri h ile orantılı zamanda yapmak ve h'yi log n mertebesinde tutmak.**

İkili ağacın kendiliğinden bir **sıralı dolaşması (in-order traversal)** vardır. Bir düğümde önce sol alt ağacı dolaş, sonra düğümün kendisini yaz, sonra sağ alt ağacı dolaş. Her düğüm için sabit iş yapıldığından dolaşma n düğümde toplam doğrusal zaman alır. Adındaki "sıralı" yalnız gezme düzenini anlatır. Anahtarların artarak çıkması ayrı bir iddiadır ve herhangi bir ikili ağaçta doğru olması gerekmez; onu değişmez sağlayacak.

## Değişmez ve neden yerel denetim yetmez

**İkili arama ağacı (binary search tree)**, üzerine tek bir koşul eklenmiş bir ikili ağaçtır. Sezgisel hâli: her düğümün solunda ondan küçük, sağında ondan büyük anahtarlar durur.

Formal hâli daha dikkatlidir. Her x düğümü için: x'in **sol alt ağacındaki her** düğümün anahtarı x'in anahtarından küçüktür ve x'in **sağ alt ağacındaki her** düğümün anahtarı x'in anahtarından büyüktür. Koşul, çocuklar hakkında değil, bütün alt ağaç hakkındadır. Bu makalede anahtarların farklı olduğunu varsayıyoruz. Eşit anahtar gelince kimi gerçekleştirme onu almaz, kimi eski kaydın değerini günceller, kimi eşitliği bir ya da iki tarafta kabul eder; son durumda dolaşma kesin artan değil, azalmayan olur.

Yalnız çocuklara bakan daha zayıf bir koşulun neyi bozduğunu dört düğümle görebilirsin: kök 10, sol çocuğu 5, sağ çocuğu 15 ve 15'in sol çocuğu 8 (Şekil 1, sağda). Her düğüm kendi çocuklarına bakıldığında kuralı sağlıyor gibidir; 5 küçüktür, 15 büyüktür, 8 de 15'ten küçüktür. Şimdi bu ağaçta 8'i ara. 8, 10'dan küçük olduğu için sola, 5'e gelirsin. 5'ten büyük olduğu için sağa dönersin, orası boştur. Arama "yok" der, oysa 8 ağaçta, kökün **sağ** alt ağacında duruyor.

Arama kökte sağ tarafı bakmadan eledi. Bunu güvenle yapabilmesi için, aranan anahtarın o tarafın hiçbir katında bulunamayacağını bilmesi gerekir. Yalnız çocuklar için verilen söz, elenen tarafın ilk düğümünden ötesini kapsamaz; değişmezin bütün alt ağaç hakkında olması bu yüzden zorunludur.

Değişmezin kazandırdığı ikinci şey şu teoremdir: bir ikili ağaç ikili arama ağacıysa, sıralı dolaşması anahtarları artan sırada verir. İspat, tümevarım makalesinde kurduğumuz **yapısal tümevarımın** doğrudan bir uygulamasıdır. Taban durum boş ağaçtır; boş çıktıda sırayı bozacak bir şey yoktur. Tümevarım adımında kökü x olan bir ikili arama ağacı alırız. Koşul her düğüm için söylendiğinden x'in iki alt ağacı da ikili arama ağacıdır; hipotez ikisine de uygulanır ve çıktıları artar. Dolaşma bu ikisini x'in etrafında birleştirir; değişmez soldaki her anahtarın x'ten küçük, sağdaki her anahtarın x'ten büyük olduğunu söylediği için birleştirilmiş dizi de artar.

Tersi de doğrudur, ama ayrı bir gerekçe ister. Dolaşma her x için sol alt ağacın tamamını x'ten önce, sağ alt ağacın tamamını x'ten sonra yazar. Çıktı kesin artıyorsa soldakilerin hepsi x'ten küçük, sağdakilerin hepsi x'ten büyüktür; bu da değişmezin kendisidir.

Buradan iki doğru denetim yöntemi çıkar. İlkinde kökten aşağı inerken her düğüme bir **aralık** taşırsın: kök için aralık sınırsızdır, sola inerken üst sınır düğümün anahtarı olur, sağa inerken alt sınır düğümün anahtarı olur, öbür sınır olduğu gibi kalır. Her düğümün anahtarı kendi aralığının içinde kalmalıdır. Az önceki ağaçta 10'dan sağa inince aralık (10, ∞), 15'ten sola inince (10, 15) olur ve 8 dışarıda kalır. Onu yakalayan, kökten beri taşınan 10'dur. Öbür sınırı her adımda sıfırlayan bir kod yine yalnız ebeveyne bakmış olur ve bu ağacı geçerli sayar.

İkinci ve eşit derecede geçerli yöntem, sıralı dolaşmayı yapıp çıktının kesin artan olduğunu kontrol etmektir. Aynı ağaç 5, 10, 8, 15 verir; 10'dan sonra 8 geldiği için koşul sağlanmıyordur. İki denetim de n düğümde doğrusal zaman alır.

![Solda geçerli bir ikili arama ağacı: kök 10, çocukları 5 ve 15, yapraklar 2, 7, 12 ve 18. 5'e inen dalda (−∞, 10), 15'e inen dalda (10, ∞), 7'ye inen dalda (5, 10) aralığı yazıyor; sıralı dolaşma 2, 5, 7, 10, 12, 15, 18. Sağda yerel denetimi geçen ama geçersiz ağaç: kök 10, çocukları 5 ve 15, 15'in solunda vurgulanmış 8 ve olması gereken aralık (10, 15). 8'i arayan yol 10'dan 5'e, oradan 5'in sağındaki boş yere iniyor ve 8'e hiç uğramıyor; sıralı dolaşma 5, 10, 8, 15 artmıyor](assets/bst-degismezi.svg "Şekil 1 — İkili arama ağacı değişmezi ve yerel denetimin yakalayamadığı ihlal")

## Arama, ekleme ve silme

**Arama** değişmezin doğrudan sonucudur. Kökten başla; aranan anahtar düğümünkine eşitse buldun, küçükse sola, büyükse sağa in. Boş bir yere düşersen anahtar ağaçta yoktur: elediğin tarafların hiçbirinde olamayacağını değişmez garanti eder. Bir düğümde "küçük mü, eşit mi, büyük mü" diye sormayı tek karşılaştırma sayarsak en fazla h + 1 karşılaştırma yaparsın; en kötü durumda maliyet h ile orantılıdır. Aynı yürüyüşle **en küçük** anahtar sürekli sola inerek, **en büyük** anahtar sürekli sağa inerek bulunur.

**Ekleme** başarısız bir aramadır. Yeni anahtarı ararsın; yürüyüş boş bir yere düştüğünde yeni düğümü tam oraya yaprak olarak asarsın. Anahtarı yolda bulursan eklenecek bir düğüm yoktur. Yürüyüş boyunca geçtiğin her düğümde doğru tarafa indiğin için değişmez kendiliğinden korunur. Maliyet yine h ile orantılıdır.

Bir anahtarın **ardılı (in-order successor)**, sıralı dolaşmada ondan hemen sonra gelen anahtardır; hemen önce gelene **öncül (predecessor)** denir. Düğümün sağ çocuğu varsa ardılı sağ alt ağacın en küçüğüdür, çünkü dolaşma düğümü yazınca sağ alt ağaca geçer ve oradan ilk onu yazar. Sağ çocuğu yoksa ardıl yukarıdadır: düğümü sol alt ağacında bulunduran en yakın ata. Şekil 1'in solundaki ağaçta 10'un ardılı 12, 7'nin ardılı 10'dur; 18'in ardılı yoktur. Ebeveyn işaretçisi tutmuyorsan o atayı yine bulursun: anahtarı kökten ararken son kez sola döndüğün düğümdür. 7'yi ararken yalnız 10'da sola dönersin. Öncül için sol ile sağın, en küçük ile en büyüğün yerini değiştir: 10'un öncülü, sol alt ağacının en büyüğü olan 7'dir. Ardıl da öncül de tek yol izlenerek bulunur, maliyetleri en kötü durumda h ile orantılıdır.

**Silme**, koparılan düğümün bıraktığı tek boşluğa kaç alt ağacın sığması gerektiğine göre üç duruma ayrılır. Silinecek düğüm yapraksa doğrudan koparılır. Tek çocuğu varsa o çocuk, altındakilerle birlikte düğümün yerine geçer; bu anahtarlar üstteki her düğümün zaten aynı tarafında olduğu için sıra bozulmaz. İki çocuğu varsa düğüm doğrudan koparılamaz, çünkü yerine iki alt ağacı birden koyacak tek bir yer yoktur. Çözüm, düğümün yerine ardılının anahtarını yazmak ve ardılın eski düğümünü silmektir.

Şekil 1'in solundaki ağaçta dene. Önce 13'ü ekle; 10'dan sağa, 15'ten sola, 12'den sağa inip 12'nin sağına oturur. Şimdi 10'u sil. Sağ alt ağacın en küçüğü 12 köke çıkar, 12'nin boşalan yerine tek çocuğu 13 geçer. Dolaşma 2, 5, 7, 12, 13, 15, 18 olur ve hâlâ artar.

Ardılın anahtarı silinecek anahtardan büyük olduğu için sol alt ağaçtaki her anahtardan büyüktür; sağ alt ağacın en küçüğü olduğu için de sağda kalan her anahtardan küçüktür. Üstteki düğümlerin koşulu da değişmez, çünkü yukarı çıkan anahtar zaten aynı alt ağaçtan geldi. Ardından ardılın eski düğümü silinir ve burada iş kolaydır: sol çocuğu olamaz, olsaydı o çocuk ondan küçük olur, sağ alt ağacın en küçüğü o sayılırdı. Dolayısıyla ikinci silme mutlaka birinci ya da ikinci duruma düşer. Toplam maliyet yine h ile orantılıdır.

İkili arama ağacı arama, ekleme, silme, ardıl ve öncülün beşini de aynı ölçüye, h'ye bağlar; sıralı dolaşma ise her düğüme bir kez dokunduğu için doğrusal zamanda **artan çıktı** verir. Bütün mesele artık tek bir soruya indi: **h ne kadar?**

## Yükseklik: h ile n arasındaki gerçek ilişki

Sıralı dizide ikili arama ortayı kendisi seçer, bu yüzden kalan iki parça hep hemen hemen eşittir. Eklemeyle kurulan ağaçta ise bir bölgenin nereden bölüneceğini, oraya ilk gelen anahtar belirler; o anahtar bölgenin ucunda da olabilir. O zaman bir taraf boş kalır; arama dolu tarafa indiğinde yalnız baktığın düğümü elemiş olursun.

Yüksekliğin alt sınırı yapısal tümevarımla ispatlanır: yüksekliği h olan bir ikili ağaç en fazla 2^(h+1) − 1 düğüm taşır. Taban durum boş ağaçtır; yüksekliği −1, düğüm sayısı 2^0 − 1 = 0. Tek düğümde de h sıfırdır ve 2^1 − 1 = 1 tutar. Adımda, yüksekliği h olan bir ağacın kökünün iki alt ağacının yüksekliği en fazla h − 1'dir, her birinde en fazla 2^h − 1 düğüm vardır, dolayısıyla düğüm sayısı en fazla 1 + 2(2^h − 1) = 2^(h+1) − 1 olur. Buradan n ≤ 2^(h+1) − 1, yani h ≥ log₂(n + 1) − 1 çıkar. h tam sayı olduğu için sağ taraf yukarı yuvarlanır: h ≥ ⌈log₂(n + 1)⌉ − 1. Burada ⌈x⌉, x'ten küçük olmayan en küçük tam sayıdır. Daha az kat yetmez, çünkü her kat bir üsttekinin en çok iki katı düğüm alır.

Üst sınır da var, ama işe yaramıyor: h en çok n − 1'dir. Kökten en derindeki yaprağa giden yolda h + 1 farklı düğüm bulunur; ağaçta n düğüm olduğuna göre h + 1 ≤ n. Bu sınıra ulaşmak kolaydır. Anahtarları artan sırada eklersen her yeni anahtar her zaman sağa gider ve ağaç tek dallı bir zincire dönüşür; h = n − 1 olur. O zincir, düğüm başına fazladan bir işaretçi taşıyan bir bağlı listedir ve arama yine doğrusaldır. Değişmez zincirde de eksiksiz sağlanır. Garanti ettiği şey aramanın doğru cevap vermesidir; yüksekliğin logaritmik kalması bundan çıkmaz.

Bu kötü durum kurgusal değildir: anahtar tarih ya da artan bir kimlik numarasıysa veri zaten sıralı gelir. Şekil 2 aynı yedi anahtarı iki farklı sırayla ekliyor. İkisinde de 7'yi ara: her karşılaştırmadan önce kalan aday sayısı solda 7, 3, 1 diye, sağda 7, 6, 5, 4, 3, 2, 1 diye iner.

![Solda yedi anahtarın 4, 2, 6, 1, 3, 5, 7 sırasıyla eklenmesinden çıkan üç katlı ağaç: yükseklik 2, en kötü arama 3 karşılaştırma. Altındaki notta bir milyon anahtar dengeli dursaydı yüksekliğin 19, en kötü aramanın 20 karşılaştırma olacağı yazıyor. Sağda aynı anahtarların 1'den 7'ye artan sırada eklenmesinden çıkan, hep sağa inen tek dallı zincir: yükseklik 6, en kötü arama 7 karşılaştırma. Altındaki nota göre sıralı girdide yükseklik n − 1](assets/bst-yukseklik.svg "Şekil 2 — Aynı anahtarlar, iki ekleme sırası: dengeli ağaç ve zincir")

Bir milyon anahtar yüksekliği mümkün olan en küçük ağaçta dursaydı yükseklik ⌈log₂(10⁶ + 1)⌉ − 1 = 19 olurdu: 18 yükseklikte en çok 2¹⁹ − 1 = 524.287 düğüm sığar, 19'da ise 2²⁰ − 1 = 1.048.575. En kötü arama yirmi karşılaştırma yapar. Aynı bir milyon anahtar sıralı gelirse yükseklik 999.999 olur ve en kötü arama bir milyon karşılaştırma yapar. Veri yapısı, kod ve değişmez aynıdır; aradaki fark elli bin kattır.

Anahtarlar **rastgele bir sırayla** gelir ve ağaç yalnız eklemeyle kurulursa ortalama iyidir. Sedgewick ve Wayne'e göre bir arama ortalama yaklaşık 2 ln n karşılaştırma yapar; ln n, log₂n'nin 0,693 katı olduğu için bu 1,39 log₂n demektir. Bu bir **ortalama durum** iddiasıdır ve bir dağılım varsayımına dayanır. Girdinin sırasını sen seçmiyorsan o varsayımı savunamazsın. Araya silme girince de sonuç kendiliğinden taşınmaz: iki çocuklu silmede hep ardılı almak, düğümü her seferinde sağ alt ağaçtan eksiltir. Sedgewick ve Wayne bu seçimin bakışımsız olduğunu ve kimi uygulamada başarımı düşürebileceğini not eder. Soru en kötü durumu istiyorsa "ortalamada logaritmik" cevap değildir; ortalamayı istiyorsa varsayımını da yazman gerekir.

**Problem.** Artan sırada verilmiş n farklı anahtardan, yüksekliği mümkün olan en küçük ikili arama ağacını kur ve maliyetini savun.

**Strateji.** Değişmez, kökün solunda küçükleri sağında büyükleri ister. Sıralı bir dizide ortadaki eleman kalanları boyları en fazla bir farklı iki parçaya böler; iki parçada aynı işi tekrarlarsın.

**Adımlar.** Dizinin ortadaki elemanını kök yap. Sol yarıdan aynı yöntemle sol alt ağacı, sağ yarıdan sağ alt ağacı özyinelemeli olarak kur; boş parça boş ağaç verir. Parçaları kopyalama, başlangıç ve bitiş indisiyle göster. O zaman her çağrı sabit iş yapar ve her eleman tam bir kez düğüme dönüştüğü için toplam kurulum maliyeti doğrusaldır. Yarıları her çağrıda kopyalayan kod n log n mertebesinde iş yapar.

**Savunma.** İki yön ister. Daha küçüğü olamaz: bu bölümde h ≥ ⌈log₂(n + 1)⌉ − 1 olduğunu ispatladık. Kurulum bu değeri aşmaz da: k = ⌈log₂(n + 1)⌉ dersen n ≤ 2^k − 1 olur. Ortadaki eleman çıkınca en çok 2^k − 2 eleman kalır, parçaların her birine en çok 2^(k−1) − 1 düşer. Her katta k bir azalır, k sıfıra inince parça boştur; ağaçta en çok k kat, yani en çok k − 1 yükseklik vardır. İki sınır aynı sayıda buluşur.

Bu yöntem ağacı **bir kez** dengeler. 1'den 7'ye kadar anahtarlarla kurduğun ağacın yüksekliği 2'dir. Ardından sırayla 8, 9, 10 ve 11 gelirse 7'nin sağında bir kuyruk oluşur ve yükseklik 6'ya çıkar, oysa on bir anahtara 3 yeter. Ekleme yeni düğümü her zaman yaprak olarak asar ve hiçbir yerde yüksekliğe bakmaz. Yüksekliğin işlemler boyunca korunması ayrı bir mekanizma ister.

Ek belleğin h'ye bağlı olup olmadığı işleme göre değişir. Arama ve ekleme tek bir yol izler ve geri dönmez; döngüyle yazarsan sabit ek bellek yeter. Özyinelemeli sıralı dolaşma ise sol alt ağacı bitirince düğüme geri dönmek zorundadır, bu yüzden çağrı yığınında h ile orantılı yer tutar. Zincirleşmiş bir ağaçta bu doğrusal ek bellektir ve büyük girdilerde yığını taşırabilir.

## Mülakatta nasıl görünür

"İkili arama ağacında arama kaç adım sürer?" sorusunu kâğıtta da doktora sözlüsünde de önce h ile cevapla: en kötü durumda h + 1 düğüme bakılır, yani O(h). Sonra h'nin ne olduğunu yaz. Denge verilmemişse h, n − 1 olabilir ve en kötü durum doğrusaldır; ağaç dengeli tutuluyorsa O(log n) olur. Koşulsuz yazılmış "O(log n)" yanlıştır ve kâğıtta onu düzelttirecek ikinci bir soru gelmez.

**Problem.** Kök 40, sol çocuğu 20, sağ çocuğu 60. 20'nin tek çocuğu sağdaki 30. 30'un sol çocuğu 25, sağ çocuğu 45. Bu ağaç bir ikili arama ağacı mı? Çizip her düğümün yanına aralığını yazmadan devam etme.

**Çözüm.** Değil. Aralıklar 20 için (−∞, 40), 60 için (40, ∞), 30 için (20, 40), 25 için (20, 30), 45 için (30, 40) çıkar; 45 aralığının dışındadır. Ebeveyni 30'a ve onun ebeveyni 20'ye göre doğru yerde durur, onu yakalayan üç kat yukarıdaki 40'tır. Sıralı dolaşma da aynı yerde kırılır: 20, 25, 30, 45, 40, 60. Aralık denetimi altı satıra sığar ve geçerli(kök, −∞, ∞) diye çağrılır:

```
1  geçerli(d, alt, üst)
2      if d boş
3          return doğru
4      if d.anahtar <= alt or d.anahtar >= üst
5          return yanlış
6      return geçerli(d.sol, alt, d.anahtar) and geçerli(d.sağ, d.anahtar, üst)
```

Her düğüm en çok bir kez ziyaret edilir ve sabit iş ister, maliyet doğrusaldır. Doğruluğunun gerekçesi altıncı satırdadır: değişmezi bozan her durum bir düğüm ile atalarından biri arasındadır ve bir düğüme gelen aralık, atalarının ondan istediği bütün sınırları birlikte taşır.

### Sırada ne var

İşlemleri h'ye bağladık, h'yi ise anahtarların geliş sırasına bıraktık. Anahtarlar hangi sırayla gelirse gelsin h'yi logaritmik tutmak, üstelik bunu her eklemede ağacı baştan kurmadan yapmak mümkün mü?

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 6: Binary Trees I — derinlik ve yükseklik tanımları, dolaşma sırası, ardılın iki durumu ve işlemlerin yükseklikle orantılı maliyeti. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/376714cc85c6c784d90eec9c575ec027_MIT6_006S20_lec6.pdf)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 12. bölüm (Binary Search Trees — tanım, sorgular, ekleme ve silme). MIT Press, 2022. [Bağlantı](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 3.2 (Binary Search Trees — rastgele sırada eklenen n anahtarda arama başına ortalama ~2 ln n karşılaştırma, en kötü durumun yükseklikle orantısı ve silmede ardıl seçiminin bakışımsızlığı). Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/32bst/)
