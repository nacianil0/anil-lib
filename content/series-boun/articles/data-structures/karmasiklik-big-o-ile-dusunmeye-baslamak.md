---
article_id: article_bf7d6b36-de5b-4525-8028-4b3a1253cee7
title: "Karmaşıklık: Big-O ile Düşünmeye Başlamak"
slug: karmasiklik-big-o-ile-dusunmeye-baslamak
category: data-structures
level: intermediate
reading_order: 9
summary: "Bir çözümün pahalı olup olmadığını, hangi bilgisayarda çalışacağını bilmeden ve süre tutmadan nasıl söylersin? Yazı adım saymayı, büyüme sınıflarını karşılaştırmayı ve Big-O'nun neyi söyleyip neyi dışarıda bıraktığını gösteriyor."
revised_at: "2026-12-24"
revision_note: "Sabit çarpanları atan RAM modeli değil, Big-O gösterimidir. Diskin bellekten kaç kat yavaş olduğu da düzeltildi: dönen diskte yaklaşık yüz bin, SSD'de birkaç yüz kat."
tags:
  - karmasiklik
  - big-o
  - ram-modeli
  - buyume-siniflari
  - en-kotu-durum
content_hash: sha256:f5b8e183f4c5cfd64a2c8bc91e723b2e479fa61cddcde1a82ae471a9021f702c
classification_version: 1
classification_batch: 2
---
## "Kaç saniye sürüyor" neden yanlış soru

Bir milyon kayıtta aynı değer iki kez geçiyor mu? Bunu iki yoldan arayabilirsin. Birinci çözüm her kaydı öbürlerinin hepsiyle karşılaştırır. İkincisi önce kayıtları sıralar, eş değerler böylece yan yana gelir, sonra yalnız komşulara bakar. Hangisinin daha pahalı olduğunu, ikisini de yazmadan ve hangi makinede çalışacaklarını bilmeden söyleyebilir misin?

Bir algoritmanın maliyetini ölçmenin en akla yatkın yolu çalıştırıp süre tutmaktır, ama tek bir süre algoritmayla birlikte ortamı da ölçer. Süre; işlemcine, derleyicine, o an açık olan diğer programlara, önbelleğin durumuna ve dilin çalışma zamanına bağlıdır. Birinci çözümün çift döngüsünü bu yazı için iki dilde çalıştırdım: 1.000 kayıtta Python'daki süre Node.js'tekinin yaklaşık elli katıydı. Yine de iki dilde de kayıt sayısını 500'den 1.000'e çıkarmak süreyi benzer biçimde, dört ile beş kat arasında artırdı.

Artışın benzer kalmasının bir nedeni var. Daha hızlı bir makine ya da başka bir dil her adımın fiyatını değiştirir, yani süreyi yaklaşık olarak, girdinin boyutuna bağlı olmayan bir sayıyla çarpar. Aynı ortamda ölçtüğün iki süreyi birbirine böldüğünde bu sayı sadeleşir, geriye işin kaç katına çıktığı kalır. Doğru soru bu yüzden şudur: **girdi büyüdükçe iş miktarı nasıl büyüyor?** Cevabı donanımdan bağımsızdır, üstelik kodu çalıştırmadan, kâğıt üzerinde de bulunur.

Bu artışın makineden ne kadar baskın olduğunu baştaki iki çözümde gör. Her adım saniyenin milyarda birini alsın ve kayıt sayısına n diyelim. Bütün ikililere bakmak n(n − 1) / 2, yani yaklaşık 5 × 10¹¹ adım tutar: 500 saniye, sekiz dakikadan biraz fazla. İyi bir sıralama ise n log₂n dolayında adım atar. log₂n, n'yi 1'e inene kadar kaç kez ikiye böleceğini söyler: 8 → 4 → 2 → 1 üç bölmedir, log₂8 = 3; bir milyon için sonuç yaklaşık 20'dir. İkinci çözüm böylece 2 × 10⁷ adımda, saniyenin yüzde ikisinde biter; komşulara bakmanın eklediği bir milyon adım sonucu değiştirmez.

Şimdi birinci çözüme bin kat hızlı bir makine ver, ikincisi eskisinde kalsın. Birincinin süresi yarım saniyeye iner, hâlâ 25 kat geridedir. Kayıt sayısı on milyona çıkınca birinci 50 saniye, ikinci 0,23 saniye sürer ve fark 215 kata açılır. Kayıt azaldıkça tersi olur: 30.000 dolayında ikisi eşitlenir, daha azında hızlı makinedeki çözüm önce biter. Donanım eşitliğin kurulduğu boyu ileri iter ama ortadan kaldırmaz.

## RAM modeli: neyi sayıyoruz

Adım saymak için önce neyin bir adım olduğunu belirlemek gerekir. Standart varsayım kümesine **RAM modeli (Random Access Machine, rastgele erişimli makine)** denir. Buradaki RAM, bilgisayarındaki bellek değil, bir hesaplama modelinin adıdır. "Rastgele erişim" de rastlantıyla ilgili değildir: istediğin hücreye, öncekileri gezmeden doğrudan gidersin. Şekil 1 modelin neyi bir adım saydığını ve neyi dışarıda bıraktığını gösteriyor.

![Solda "Tek işlemci, komutlar sırayla" yazan kutu, sağda yedi hücrelik bellek; aralarında iki yönlü "oku / yaz" oku. İlk ve son hücre vurgulu, altında "ilk hücre de son hücre de 1 adım" yazıyor. Alttaki kutulardan ilki "Bir adım sayar": tek sözcüğe sığan sayılarla toplama, çarpma, karşılaştırma, atama; bir dizi elemanına erişim. İkincisi "Görmezden gelir": önbellek, ana bellek ve disk arasındaki fiyat farkı; aynı anda çalışan başka programlar ve işlemciler.](assets/ram-modeli.svg "Şekil 1 — RAM modeli: neyi sayar, neyi görmezden gelir")

Modelin varsayımları üçtür. Makinede yalnız senin programın çalışır ve komutlar birer birer, paralellik olmadan yürür. Tek sözcüğe (yaygın işlemcilerde 64 bit) sığan sayılarla toplama, çarpma, karşılaştırma, atama ve bir dizi elemanına erişim gibi temel işlemler sabit maliyetlidir. Bellekteki her hücreye erişim aynı maliyettedir; ilk hücre ile milyonuncu hücre arasında fark yoktur.

Bu varsayımların hiçbiri gerçek donanımda tam olarak doğru değildir ve bunu bilerek kullanıyoruz. Gerçek makinede önbellekte olan bir veri, ana bellekte olandan onlarca kat hızlı gelir. Dönen diskten gelen veri ise ana belleğe göre yaklaşık yüz bin kat, katı hâl diskinden (SSD) gelen birkaç yüz kat geç gelir.

Yanlış varsayımlarla yapılan sayım yine de işe yarar, çünkü bu farkların bir tavanı vardır. Verin bellekte duruyorsa ve en pahalı erişim en ucuzundan diyelim en çok yüz kat pahalıysa, gerçek süre iki sınırın arasında kalır: her adımı en ucuz fiyattan sayınca bulduğun süre ile her adımı en pahalısından sayınca bulduğun süre. İki sınır da adım sayısının sabit bir katıdır, dolayısıyla süre de adım sayısı gibi büyür. Baştaki örnekte olduğu gibi bir çözüm öbüründen 25.000 kat az adım atıyorsa yüz katlık belirsizlik sıralamayı bozmaz. Modelin kurduğu şey, **algoritmalar arasında adil ve taşınabilir bir karşılaştırmadır**.

Bu rahatlık iki yerde biter. İki çözümün adım sayısı aynı biçimde büyüyorsa hangisinin daha hızlı olduğunu adım sayısındaki sabit çarpan ile bellek erişimlerinin gerçek fiyatı belirler; onu ölçmeden bilemezsin. Veri belleğe sığmayıp diske taşındığında da yüz bin katlık fark bir yana bırakılamaz. Dosya sistemlerinde ve disk tabanlı arama yapılarında model bu yüzden bilinçli olarak değiştirilir.

## Adım saymak

Girdi boyutuna (input size) n diyoruz; ne olduğunu her zaman açıkça söylemek gerekir, çünkü aynı problemde farklı seçimler farklı cevaplar verir. Adım sayısının n'ye bağlı büyümesine **zaman karmaşıklığı (time complexity)**, kullanılan ek belleğin aynı biçimdeki büyümesine **yer karmaşıklığı (space complexity)** denir. Kodun zor anlaşılmasıyla ilgisi yoktur.

**Tek döngü.** n elemanlı bir dizide en büyük elemanı bulmak için diziyi bir kez gezersin. Döngü n − 1 karşılaştırma yapar, her adımda sabit sayıda işlem vardır. n büyüdükçe n − 1 ile n arasındaki fark önemsizleşir; toplam maliyet n ile doğru orantılıdır: **doğrusal (linear)**.

**Yarıya bölen döngü.** Sıralı bir dizide ikili arama (binary search) ortadaki elemana bakar. Aradığın o değilse iki yarıdan birini bütünüyle atarsın: dizi sıralı olduğu için aradığın değer daha küçükse sağda, daha büyükse solda olamaz. Kaç bakışın yettiğini tersten say. Bir bakış 1 elemana yeter. İki bakış 3 elemana yeter, çünkü ortadakini eledikten sonra elinde tek elemanlı bir yarı kalır. Üç bakış 7 elemana, k bakış 2ᵏ − 1 elemana yeter. Bir milyon elemanlı sıralı dizide en fazla 20 karşılaştırma bu yüzden yeter: 2²⁰ − 1 = 1.048.575. Eleman sayısını ikiye katlamak yalnız bir bakış ekler; maliyet yaklaşık log₂n'dir, **logaritmik (logarithmic)** büyür.

Gerçek kod bu parçaların karışımıdır. Aşağıdaki parça önce dizideki en büyük elemanı bulur, sonra aynı değeri taşıyan ikilileri sayar:

```python
en_buyuk = a[0]
for i in range(1, n):
    if a[i] > en_buyuk:
        en_buyuk = a[i]

es_ikili = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] == a[j]:
            es_ikili += 1
```

**Problem.** n dizinin eleman sayısı. Çift döngünün içindeki karşılaştırma kaç kez çalışır ve bütün parçanın maliyeti nasıl büyür?

**Strateji.** İç döngünün her dış turda kaç kez döndüğünü yaz ve topla. Sonra ilk döngünün işini ekle.

**Adımlar.** Dış döngünün ilk turunda iç döngü n − 1 kez, ikinci turunda n − 2 kez döner ve bu böyle azalarak sürer; son turda hiç dönmez. Toplam (n − 1) + (n − 2) + ⋯ + 1'dir. Tümevarım makalesinde ispatladığımız 1 + 2 + ⋯ + n = n(n + 1) / 2 formülünde n yerine n − 1 koyunca n(n − 1) / 2 çıkar. Bin elemanlı bir dizide bu 499.500 karşılaştırma eder. Kabaca n²/2 olduğu için maliyet **karesel (quadratic)** büyür; girdi iki katına çıkınca iş dört katına çıkar. İlk döngü aynı dizide 999 karşılaştırma yapar, toplamın binde ikisi. n büyüdükçe bu pay daha da küçülür, bütün parçanın büyümesini çift döngü belirler.

**Savunma.** Aynı sayıyı ikinci bir yoldan üretelim: iç satır tam olarak i < j koşulunu sağlayan (i, j) ikilileri için çalışır, yani n elemanlı bir kümenin ikili alt kümeleri kadar çalışır. Sayma makalesinden bu sayının C(n, 2) = n(n − 1) / 2 olduğunu biliyoruz. İki sayım birbirine dayanmadığı için aynı yere çıkmaları sonucu sağlamlaştırır.

Buradaki temel alışkanlık, kodun satır sayısına değil **döngülerin yapısına** bakmaktır: kaç kez dönüyor, her dönüşte kaç iş var, döngü değişkeni nasıl ilerliyor. Art arda gelen işler toplanır, iç içe olanlar çarpılır; bunlar sayma makalesindeki toplama ve çarpma kurallarıdır. İç döngünün tur sayısı dış tura göre değişiyorsa çarpmak yerine, yukarıdaki gibi, turları tek tek toplarsın. Gövdesi sabit iş yapan ve birer birer artan bir döngü doğrusal, her adımda ikiye bölen bir döngü logaritmik, iç içe iki doğrusal döngü kareseldir.

## Büyüme sınıfları

Farklı büyüme sınıflarının arasındaki mesafeyi sayılar gösterir.

| Büyüme | n = 10 | n = 100 | n = 1000 | Tipik örnek |
|---|---|---|---|---|
| log₂n | ~3,3 | ~6,6 | ~10 | ikili arama |
| n | 10 | 100 | 1.000 | dizide tek geçiş |
| n log₂n | ~33 | ~664 | ~9.966 | verimli sıralama |
| n² | 100 | 10.000 | 1.000.000 | bütün ikililer |
| 2ⁿ | 1.024 | ~1,27 × 10³⁰ | ~1,07 × 10³⁰¹ | bütün alt kümeler |
| n! | 3.628.800 | ~9,33 × 10¹⁵⁷ | ~4,02 × 10²⁵⁶⁷ | n öğenin bütün dizilişleri (permütasyon) |

Saniyede bir milyar adım atan bir makine, 2ⁿ adım isteyen bir işi bir saniyede en çok 29 eleman için bitirir. Makineyi bin kat hızlandırırsan bir saniyeye kaç eleman sığar? Tahminini yaptıktan sonra Şekil 2'ye bak.

![Bir saniyede bitirilebilen en büyük n, saniyede 10⁹ adım atan makine ve bin kat hızlısı için. n log₂n satırında 39,6 milyondan 28,8 milyara, n² satırında 31.622'den 1.000.000'a çıkıyor. 2ⁿ satırında 29'dan 39'a, n! satırında 12'den 14'e çıkıyor; bu iki satırda noktalar neredeyse üst üste. Yatay eksende n her çizgide bin katına çıkıyor.](assets/buyume-siniflari.svg "Şekil 2 — Bin kat hızlı makine bir saniyeye kaç eleman daha sığdırır?")

Üstel (exponential) büyümede girdiye eklenen her eleman işi ikiye katlar. 2¹⁰ yaklaşık 1.000 olduğu için bin kat hız on elemanda tükenir. n²'de aynı hız n'yi yaklaşık 32 katına çıkarır, çünkü 32'nin karesi 1.000 dolayındadır; n log₂n'de kazanç 700 katı aşar. "Daha hızlı bilgisayar alalım" cevabı bu yüzden karesel bir çözümü bir süre idare eder, üstel bir çözümü kurtarmaz.

Karesel bir çözüm her zaman kötü de değildir. n bin olsaydı baştaki çift döngü yarım milisaniyede biterdi. Yetip yetmediğini n'nin nereye kadar büyüyeceği ve sonucu ne kadar bekleyebileceğin belirler.

## Big-O gösteriminin sezgisi

Şimdiye kadar iki şeyi ayrı ayrı yaptık: RAM modeli neyin bir adım olduğunu söyledi, sayım da adımların tam sayısını verdi, örneğin n(n − 1) / 2. Bu sayının yalnız büyüme biçimini saklamanın standart yolu **Big-O gösterimidir**. Sezgisel okuması şudur: f(n) = O(g(n)), "yeterince büyük n'den sonra f, g'nin sabit bir katını aşmaz" demektir. Yani Big-O bir **üst sınırdır (upper bound)** ve iki şeyi bilerek atar: sabit çarpanları (constant factor) ve küçük girdilerdeki istisnaları.

Bir algoritma n² + 100n + 10 adım atsın. n = 10 iken 1.110 adımın 1.000'i 100n'den gelir, n² yalnız 100 adımdır. n = 10.000 iken toplamın yüzde doksan dokuzu n²'dir. n 101'e ulaştıktan sonra toplam, n²'nin iki katını hiç aşmaz. Tarifteki "yeterince büyük n" burada 101, "sabit kat" da 2'dir; demek ki n² + 100n + 10 = O(n²).

Örnekteki gibi düşük dereceli terimler düşer. Sabit çarpanlar da düşer: 100n² de n²/2 de O(n²)'dir. Onları atabilmemizin nedeni ilk bölümdeki nedenle aynı: makineyi ya da dili değiştirmek süreyi zaten böyle bir sayıyla çarpıyor. Logaritmanın tabanı da aynı yolla kaybolur, çünkü log₂n = 3,32 · log₁₀n'dir ve aradaki çarpan sabittir. Karşılaştırma sayısını verirken ise tabanı 2 al: ikili arama bir milyon elemanda en çok 20 kez bakar, 6 değil.

Ve Big-O yalnızca üst sınır verir: n = O(n²) doğrudur, ama bu n'in karesel olduğu anlamına gelmez, yalnızca kareselden daha hızlı büyümediğini söyler. "Bu algoritma O(n²)" cümlesi bu yüzden doğru olup yine de az şey söyleyebilir. Söylenmek istenen genellikle maliyetin hem üstten hem alttan karesel olduğudur. Bunun için Θ (teta) yazılır: çift döngü Θ(n²)'dir, ona O(n³) demek de doğru ama zayıf olurdu. Bu üst sınır, alt sınır ile sıkı sınır ayrımının formal tanımları asimptotik analiz makalesinde kurulacak.

Big-O kaç saniye süreceğini söylemez; n büyürken maliyetin hangi eğrinin sabit bir katını aşmayacağını söyler. "O(n) saniye" ile "O(n) dakika" bu yüzden aynı iddiadır: aradaki 60 da atılan sabitlerdendir. İkisi de "maliyet en fazla n ile doğru orantılı büyür" der.

## En kötü, en iyi, ortalama durum

Aynı algoritma aynı boyuttaki farklı girdilerde farklı sayıda adım atabilir. Bu yüzden önce hangi girdilerden söz ettiğini, yani **durumu** seçersin. Bu seçim sana n'ye bağlı bir adım sayısı verir. Big-O ondan sonra gelir ve o sayıya üst sınır koyar. İkisi ayrı kararlardır: Big-O "en kötü durum" demek değildir, en iyi durumun da Big-O'su vardır.

Sırasız bir dizide doğrusal arama (linear search) yapalım. **En iyi durumda (best case)** aranan eleman ilk sıradadır ve tek karşılaştırma yeter: O(1), yani sabit maliyet. **En kötü durumda (worst case)** eleman sondadır ya da hiç yoktur ve n karşılaştırma gerekir: O(n). **Ortalama durum (average case)** için elemanın dizide bulunduğunu ve her konumun eşit olasılıkla mümkün olduğunu varsayalım. Eleman birinci sıradaysa 1, ikinci sıradaysa 2, sonuncu sıradaysa n karşılaştırma yaparsın; bunların ortalaması (1 + 2 + ⋯ + n) / n = (n + 1) / 2'dir.

Şimdi varsayımı boz: aramaların yarısında eleman dizide hiç olmasın. O aramaların her biri n karşılaştırma ister, ortalama da ½ · (n + 1) / 2 + ½ · n = (3n + 1) / 4 olur. Bin elemanda 500,5 yerine 750,25. Algoritma aynı kaldı, yalnız hangi aramaların ne sıklıkta geldiği değişti.

Varsayılan olarak **en kötü durum** kullanılır ve gerekçesi mühendisliktir: en kötü durum bir **garantidir**. Bir sistemin gecikme bütçesi varsa, ortalamanın iyi olması yetmez; kötü günde ne olacağını bilmen gerekir. Ayrıca en kötü durum çoğu zaman hesaplanması en kolay olandır, çünkü girdi dağılımı hakkında varsayım gerektirmez.

Ortalama durum her zaman bir dağılım varsayımı taşır. "Ortalamada hızlıdır" yazıyorsan yanına hangi girdilerin ortalaması olduğunu da yaz. Varsaydığın girdiler gelmiyorsa ortalama da geçerli değildir.

Bazı yapılarda tek bir işlem ara sıra pahalı olur ama uzun bir işlem dizisinin toplam maliyeti işlem başına ucuz kalır. Buna **amortize maliyet (amortized cost)** denir. Ortalama durumla karıştırılır, oysa girdilerin dağılımı hakkında hiçbir şey varsaymaz; hesabını dinamik dizilerde kuracağız.

## Sık yapılan hatalar

**Girdi boyutunu tanımlamamak.** "n nedir?" sorusunun cevabı her zaman söylenmelidir. Bir grafta n düğüm sayısı mı, kenar sayısı mı? Bir sayı üzerinde çalışan algoritmada n sayının kendisi mi, yoksa basamak sayısı mı? 1'den verilen sayıya kadar birer birer sayan döngü, sayının değerine göre doğrusaldır. Basamak sayısına göre ise üsteldir: bir basamak eklemek işi on katına çıkarır.

**Sabit çarpanları tamamen unutmak.** Sabitler düşer ama yok olmaz. Bir çözüm 100n, öbürü n² adım atsın. n 100'ün altındayken karesel çözüm daha az iş yapar: n = 50 iken o 2.500, 100n adım atan 5.000 adımda biter. Gerçek sıralama kütüphanelerinin küçük parçalarda basit yöntemlere geçmesi bu yüzdendir; GNU'nun C++ kütüphanesi 16 elemandan uzun olmayan parçaları daha fazla bölmez, eklemeli sıralamaya (insertion sort) bırakır. "Asimptotik olarak daha iyi (asymptotically better)", yani n yeterince büyüdükten sonra daha iyi olmak ile "bu girdide daha hızlı" olmak farklı şeylerdir. Girdi küçükse önce basit çözümü yazıp ölç, yetmezse karmaşığına geç.

**Döngü sayısını sınıf sanmak.** İç içe iki döngü her zaman karesel değildir. İç döngü sayacını her turda ikiye bölerek ilerliyorsa (n, n/2, n/4, …) her dış adımda yaklaşık log₂n kez döner ve toplam n log n olur. Dış döngü i'yi ikiye bölerek ilerliyor ve iç döngü i kez dönüyorsa toplam n + n/2 + n/4 + ⋯ < 2n, yani doğrusaldır. Tersi de olur: aşağıda tek döngü görünür, ama iş kareseldir.

```python
gorulen = []
for x in a:
    if x in gorulen:
        print(x)
    gorulen.append(x)
```

`x in gorulen` satırı listeyi baştan gezer. Değerlerin hepsi farklıysa sırayla 0, 1, 2, …, n − 1 karşılaştırma yapar; toplamı yine n(n − 1) / 2'dir. Sayarken döngünün kaç kez döndüğüne ve her dönüşte ne yaptığına bakılır, kaç tane döngü olduğuna değil.

**Bellek maliyetini atlamak.** Zaman karmaşıklığını yazıp yer karmaşıklığını yazmamak cevabı yarım bırakır. Kolay unutulan kalem özyinelemenin tuttuğu yerdir. Bir fonksiyon kendini çağırdığında yarım kalan çağrının değişkenleri bellekte bekler. Bu bekleme yerine çağrı yığını (call stack), her çağrının tuttuğu parçaya çerçeve (stack frame) denir. n elemanı özyinelemeyle toplarsan en içteki çağrıya varana kadar n çerçeve birden bekler; aynı işi yapan döngü tek bir toplam tutar. Özyineleme derinliği doğrudan bellek maliyetidir.

Bu örnekte fazladan bellek bir şey kazandırmaz, iki çözüm de aynı sayıda adım atar. Bazen kazandırır. Tekrar eden değeri bütün ikililere bakarak ararsan ek belleğin birkaç sayaçtır, adımın kareseldir. Gördüklerini, "bunu gördüm mü?" sorusuna listeyi gezmeden, birkaç adımda cevap veren bir yapıda tutabilirsen n öğelik bellek harcar ve işi tek geçişe indirirsin. Zaman ile bellek arasındaki değiş tokuş böyle olur.

## Mülakatta nasıl görünür

Kâğıda "O(n²)" yazıp bıraktığında kimse sana "neden?" diye sormaz, puanlayan gördüğünü okur; doktoranın sözlüsünde ise aynı soru sorulabilir. İkisinde de çözümünün yanına yazdığın maliyet üç soruyu kendiliğinden karşılamalıdır: karmaşıklık ne, nereden geliyor, daha iyisi mümkün mü?

İyi bir cevabın yapısı sabittir. Önce girdi boyutunu tanımla. Sonra maliyeti nereden saydığını söyle: hangi döngü, kaç kez. Sonra sınıfı ver ve hangi durumu (en kötü mü, ortalama mı) kastettiğini belirt. En sonda bellek maliyetini ekle.

Eş ikilileri sayan çift döngü için bu kalıbın nasıl konuştuğunu görelim: "n dizinin eleman sayısı. İç döngü ilk turda n − 1, son turda 0 kez dönüyor; toplam iç işlem sayısı n(n − 1)/2, yani karesel mertebede. Bu en kötü durum değil, her durum: döngü girdiye bakmadan aynı sayıda dönüyor. Ek bellek sabit, çünkü yalnızca birkaç sayaç tutuyorum."

Üçüncü soru için bir cümle daha gerekir: "Daha iyisi var: önce sıralarım, eş değerler yan yana gelir. k kez geçen bir değer k(k − 1)/2 ikili verir; bunları ikilileri tek tek gezmeden toplarım ve iş n log n'e iner. Bütün ikilileri tek tek yazdırmam istenseydi karesel maliyetin altına inemezdim, çünkü n(n − 1)/2 satırın kendisi iş." Daha iyisini ararken yaptığın işin hepsi gerçekten gerekli mi diye bak.

### Sırada ne var

Bir dizinin i'inci elemanına ulaşmak RAM modelinde tek adımdır. Elemanlar belleğe dağılmışsa ve her biri yalnız bir sonrakinin yerini biliyorsa aynı eleman kaç adım uzaktadır? Diziyi, bağlı listeyi, yığını ve kuyruğu bu sayımla karşılaştıracağız.

## Kaynakça

- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 1.4 (Analysis of Algorithms): girdiyi ikiye katlayarak büyümeyi ölçmek, en kötü durum garantisi, girdi modeli. Princeton Üniversitesi. [Bağlantı](https://algs4.cs.princeton.edu/14analysis/)
- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, 1. ders: hesaplama modeli (Word-RAM) ile asimptotik gösterimin ayrı tanımları. MIT OpenCourseWare, 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec1/)
- Drepper, U. *What Every Programmer Should Know About Memory*, önbellek ile ana belleğin erişim süreleri. 2007. [Bağlantı](https://www.akkadia.org/drepper/cpumemory.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, 22. bölüm (bellek yaklaşık 100 ns, disk yaklaşık 10 ms) ve 44. bölüm (flaş okuma süreleri). [22. bölüm](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf), [44. bölüm](https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf)
- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (ders notları), 13.7 (Asymptotic Notation): Tanım 13.7.9 Big-O, Tanım 13.7.13 Theta. MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- GNU C++ Library (libstdc++), `bits/stl_algo.h`: `_S_threshold = 16`. [Bağlantı](https://github.com/gcc-mirror/gcc/blob/master/libstdc%2B%2B-v3/include/bits/stl_algo.h)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *M.S. Program*: yazılı bilim sınavının yapısı ve konuları (erişim Aralık 2026). [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
