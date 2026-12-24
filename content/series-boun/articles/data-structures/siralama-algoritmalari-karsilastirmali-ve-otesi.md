---
article_id: article_4b599b29-da33-4aac-9e36-113cf9039942
title: "Sıralama Algoritmaları: Karşılaştırmalı ve Ötesi"
slug: siralama-algoritmalari-karsilastirmali-ve-otesi
category: data-structures
level: advanced
reading_order: 15
summary: "Aynı hızda büyüyen iki sıralama yönteminden hangisini, neye bakarak seçersin? Beş klasik yöntem, büyüme sınıfının göstermediği farklarıyla karşılaştırılıyor; karşılaştırarak ne kadar hızlanılabileceği ve anahtar tam sayı olunca neyin değiştiği gösteriliyor."
tags:
  - siralama
  - mergesort
  - quicksort
  - kararlilik
  - radix-sort
content_hash: sha256:49d67f4454fb086cc300fe35a076f97e7032efe8777c4e7bf4a622e4b7e1578e
classification_version: 1
classification_batch: 4
revised_at: "2026-12-24"
revision_note: "Alt sınırın yalnız karşılaştırmalı yöntemler ve en kötü girdi için geçerli olduğu yazıldı. Rastgele eksenin, eşit anahtar çoksa hızlı sıralamayı tek başına korumadığı eklendi."
---
## Sıralama neden hâlâ konuşuluyor

Bir milyon sipariş tarihe göre dizili duruyor. Kullanıcı müşteri sütununa tıklıyor ve liste müşteriye göre yeniden sıralanıyor. Her müşterinin kendi siparişleri hâlâ tarih sırasında mı? Elindeki iki yöntem de işi n log n mertebesinde bitirebilir; biri bu soruya her zaman evet der, öbürü söz veremez. Karmaşıklık sınıfına bakınca bu fark görünmez.

Problemi net yazalım. Girdi n **kayıttır**. Her kayıt bir **anahtar (key)**, yani sıralarken bakılan değer, bir de yanında başka bilgi taşır: müşteriye göre sıralarken anahtar müşteri adıdır, tarih ve tutar onunla birlikte taşınır. Çıktı, aynı kayıtların anahtarları azalmayan sırada dizilmiş hâlidir; yani girdinin sıralı bir **permütasyonu**. Hız dışında iki özellik seçimi belirler:

- **Yerinde (in-place)** çalışma: algoritma girdinin dışında yalnız sabit miktarda bellek kullanır. Sonucu girdinin üzerine yazmak buna yetmez; yazarken ikinci bir dizi kullanan yöntem yerinde değildir.
- **Kararlılık (stability)**: eşit anahtarlı iki kayıt çıktıda, girdideki göreli sıralarını korur. Bunu her girdide yapan yönteme kararlı (stable) denir.

İkisi de n log n ifadesinden okunmaz: **iki algoritma aynı karmaşıklık sınıfında olabilir ve yine de birbirinin yerine geçemez.**

Aşağıdaki izlerde yalnız anahtarlar yazılı; 1a ve 1b, anahtarı 1 olan iki ayrı kayıttır.

## İki karesel taban

**Seçmeli sıralama (selection sort).** Henüz sıralanmamış baş kısmın en büyüğünü bul, o kısmın son elemanıyla yerini değiştir, kısmı bir kısalt. [3, 4, 1, 2] dizisinde önce 4, sonra 3 yerine geçer: [3, 2, 1, 4], [1, 2, 3, 4]. Doğruluğu tümevarımla iki satırda kurulur: sıralı bir dizinin sonunda en büyük elemanlardan biri durur ve algoritma oraya onu koyar; kalan baş kısım da tümevarımla sıralanır.

En büyüğü bulmak ilk turda n − 1 karşılaştırma ister, sonra n − 2, en sonda 1. Toplam n(n − 1)/2 eder ve Θ(n²) diye yazılır: Θ, sabit çarpan dışında hem üstten hem alttan karesel demektir; O yalnız üstten, Ω yalnız alttan sınırlar. n elemanın maliyetine T(n) dersen aynı toplam T(n) = T(n − 1) + Θ(n) yinelemesidir. Bu sayı **girdiden bağımsızdır**: dizi zaten sıralı olsa da aynı karşılaştırmalar yapılır. Buna karşılık yer değiştirme sayısı en çok n − 1'dir; kaydı taşımanın çok pahalı olduğu yerde tek avantajı budur.

Kararlı değildir. [2, 1a, 1b] dizisinde 2 sona giderken yerine 1b gelir ve sonuç [1b, 1a, 2] olur. 1b, eşiti olan 1a'nın önüne ikisi hiç karşılaştırılmadan geçti.

**Eklemeli sıralama (insertion sort).** Baş kısım sıralı dursun. Hemen ardındaki elemanı al, kendinden büyük komşularını tek tek geçerek sola kaydır. Aynı [3, 4, 1, 2] dizisinde 4 yerinde kalır, 1 iki komşusunu geçer ve [1, 3, 4, 2] olur, 2 de iki komşusunu geçer ve [1, 2, 3, 4] çıkar. Toplam dört yer değiştirme oldu, çünkü başta dört çift ters duruyordu: 3 ile 1, 3 ile 2, 4 ile 1, 4 ile 2. Komşu iki elemanın yerini değiştirmek tam olarak bir ters çifti düzeltir.

Ters sıralı dizide n(n − 1)/2 çiftin hepsi terstir ve iş Θ(n²) olur; en kötü durum budur. Dizi neredeyse sıralıysa düzeltilecek az çift vardır ve algoritma doğrusala yaklaşır. Yerinde çalışır. Kararlıdır da: eleman, komşusundan **kesin** küçük olmadıkça onu geçmez, bu yüzden eşitler sıralarını korur.

Küçük dizilerde sabitleri o kadar küçüktür ki gerçek kütüphaneler, büyük algoritmaların özyinelemesini küçük parçalarda kesip eklemeli sıralamaya devreder. Go'nun kütüphanesi bunu 12 elemana inen parçalarda yapar.

İki algoritmanın da karesel olması tesadüf değil. Heap makalesindeki kalıbı hatırla: hepsini bir yapıya koy, sonra n kez en uçtakini al. Seçmeli sıralama bunu sırasız diziyle yapar; koymak ucuz, en büyüğü almak doğrusaldır. Eklemeli sıralama sıralı diziyle yapar; almak ucuz, araya koymak doğrusaldır. İkisinde de doğrusal olan işlem n kez yapıldığı için toplam karesel çıkar.

## Böl ve yönet: birleştirmeli sıralama

**Birleştirmeli sıralama (merge sort)** farklı bir fikirden gelir: diziyi ikiye böl, iki yarıyı özyinelemeli olarak sırala, sonra **birleştir**. Problemi küçük parçalara bölüp bütünün çözümünü parçaların çözümünden kurmaya böl ve yönet (divide and conquer) denir.

Bütün iş birleştirmede. İki sıralı diziyi tek bir sıralı diziye çevirmek için iki parmak yürütürsün: her adımda iki parmağın gösterdiği elemanlardan küçük olanı çıktıya yaz ve o parmağı ilerlet. Doğruluğu tümevarımla gelir: çıktının sıradaki hücresine yazılacak eleman, iki dizinin henüz yazılmamış kalan kısımlarının en küçüğüdür; iki kalan kısım da sıralı olduğu için o eleman mutlaka ikisinin başındaki elemanlardan biridir. Şekil 1'de parmaklar 5 ile 9'da duruyor; 6 ile 7'ye bakmadan sıradaki hücreye 5 yazılır. Her adım bir hücre doldurduğu için n elemanlı birleştirme Θ(n) sürer.

Algoritmanın bütünü de buradan doğrulanır. İki yarı diziden daha kısadır, güçlü tümevarımla ikisi de doğru sıralanır; birleştirme de iki sıralı diziden doğru sonucu kurar.

![Üstte iki sıralı yarı: solda 1, 5, 6, 7, sağda 2, 3, 4, 9. Yazılmış hücreler soluk. Üçgen işaretçiler soldaki 5'i ve sağdaki 9'u gösteriyor; ikisinden de birleşik dizinin soru işaretli hücresine kesikli ok iniyor. Birleşik dizide 1, 2, 3, 4 yazılı, sonraki üç hücre boş. Altında her adımda iki parmağın gösterdiğinin küçüğünün yazıldığı, eşitlikte soldakinin tercih edildiği ve kararlılığın buradan geldiği yazıyor. En altta özyineleme ağacı: n boyunda bir çubuk, n/2 boyunda iki çubuk, n/4 boyunda dört çubuk. Sağında her seviyede toplam işin n, birleştirme yapılan seviye sayısının log₂ n, toplamın n · log₂ n olduğu yazıyor](assets/birlestirme-adimi.svg "Şekil 1 — Birleştirme adımı ve özyineleme ağacı: her seviyede n iş, log n birleştirme seviyesi")

Maliyet yinelemesi T(n) = 2T(n/2) + Θ(n)'dir: iki yarı ve bir birleştirme. Çözümü özyineleme ağacıyla görülür. Sekiz elemanda en üstte 8 hücre yazan bir birleştirme vardır, altında 4'er hücre yazan iki, onun altında 2'şer hücre yazan dört birleştirme. Her satır 8 hücre yazar ve üç satır vardır: 8 × 3 = 24. Genel durumda da parçalar kısaldıkça sayıları aynı oranda artar, bu yüzden her seviyenin toplamı n kalır. Parça boyunu n'den 1'e indirmek log₂ n yarılama ister. Çarpım Θ(n log n)'dir.

Birleştirmeli sıralamanın iki ayırt edici özelliği vardır. Birincisi, bu sınır **her girdide** geçerlidir, çünkü bölme elemanlara bakmadan ortadan yapılır. İkincisi ve asıl bedeli: birleştirme için ayrı bir dizi gerekir, yani **Θ(n) ek bellek** ister. Çıktıyı girdinin üzerine yazsaydın henüz okumadığın elemanları ezerdin. Yerinde birleştirme yapan çözümler vardır ama dikkate değer ölçüde karmaşıktır. Buna karşılık kararlıdır, yeter ki iki parmak eşitlikte soldakini yazsın.

## Hızlı sıralama: ortalamada en hızlı, en kötüde karesel

**Hızlı sıralama (quicksort)** da böl ve yönettir ama işi tersine yapar: birleştirmeli sıralama ucuz böler ve pahalı birleştirir, hızlı sıralama pahalı böler ve hiç birleştirmez.

Bölme işleminin adı **ayırmadır (partition)**. Bir eleman **eksen (pivot)** seçilir ve dizi yeniden düzenlenir; öyle ki eksen kendi nihai konumuna oturur, solunda ondan büyük hiçbir eleman kalmaz, sağında ondan küçük hiçbir eleman kalmaz. Bunu yine iki parmakla, bu kez iki uçtan yürüyerek yaparsın. Sol parmak eksenden küçükleri, sağ parmak eksenden büyükleri geçer; ikisi de durunca gösterdikleri elemanların yerini değiştirirsin.

[5, 8, 2, 9, 3, 7] dizisinde eksen baştaki 5 olsun. Sol parmak 8'de, sağ parmak 3'te durur; yer değiştirirler: [5, 3, 2, 9, 8, 7]. Sonra sol parmak 9'da, sağ parmak 2'de durur. Parmaklar birbirini geçtiği için tarama biter ve eksen, sağ parmağın gösterdiği 2 ile yer değiştirir: [2, 3, 5, 9, 8, 7]. 5 artık son yerindedir. İki parmak birlikte diziyi bir kez taradığı için iş Θ(n)'dir; iki indis dışında bellek gerekmez.

Kalan [2, 3] ve [9, 8, 7] ayrı ayrı özyinelemeyle sıralanır. Birleştirme adımı yoktur, çünkü soldaki hiçbir eleman sağdakilerden büyük değildir.

Maliyet, ayırmanın ne kadar dengeli olduğuna bağlıdır. En iyi durumda her ayırma diziyi tam ortadan böler ve yineleme T(n) = 2T(n/2) + Θ(n) olur; birleştirmeli sıralamanın aynısı, Θ(n log n). En kötü durumda eksen, parçanın en küçüğü ya da en büyüğüdür: bir yan boş kalır, öbür yanda n − 1 eleman vardır. Yineleme T(n) = T(n − 1) + Θ(n) olur, yani **Θ(n²)**. Bunu kurmak kolaydır: 1, 2, 3, 4, 5 dizisinde hep ilk elemanı eksen seç. Eksenle kalanları karşılaştırmak 4 + 3 + 2 + 1 = 10 karşılaştırma ister, seçmeli sıralamadaki kadar.

Arada bir gelen kötü bölme neden her şeyi karesele çekmez? Önce hiç düzelmeyen bir dengesizliğe bak: eksen diziyi her seferinde 1'e 9 oranında bölsün. Büyük parça her adımda onda dokuza iner ve bir milyon elemandan bire yaklaşık 131 adımda varır; tam ortadan bölmede 20 adım olurdu. Her seviyede en çok n iş yapıldığından toplam n log n mertebesinde kalır, yalnız sabit çarpan büyür. Rastgele bir eksen on seferin yaklaşık sekizinde bundan daha dengeli böler. Kalan ikisinde parça hiç küçülmese bile yalnız bir seviye boşa gider; bu, bir elemanın geçtiği seviye sayısını ortalamada en çok dörtte bir artırır (1/0,8 = 1,25) ve mertebeyi değiştirmez. Farklı anahtarların n! dizilişi eşit olasılıklı sayılınca ortalama karşılaştırma sayısı yaklaşık 2n ln n, yani 1,39 · n log₂ n çıkar. İki uçtan yürüyen ayırmada yer değiştirme sayısı bunun yaklaşık altıda biridir.

Birleştirmeli sıralama ise en çok n log₂ n karşılaştırma yapar, yani daha azını. Buna rağmen bellekte duran sayılarda çoğu zaman hızlı sıralama kazanır: iç döngüsü çok kısadır ve ikinci bir diziye kopyalamaz. Karşılaştırması pahalı kayıtlarda, örneğin uzun metinlerde, üstünlük az karşılaştırana geçer.

Ortalama hesabı girdinin karışık olduğunu varsayar, oysa veri zaten sıralı da gelebilir. Çaresi **diziyi önceden rastgele karıştırmak** ya da ekseni rastgele seçmektir. Anahtarlar farklıysa kötü durum artık girdinin bir özelliği olmaktan çıkar ve yalnızca kötü şansa bağlı kalır; hash makalesinde evrensel hash ailesiyle yaptığımız hamlenin aynısı. Ama en kötü durum **yok olmaz**, yalnızca olasılığı düşer.

Eşit anahtar çoksa rastgelelik tek başına korumaz. Bir milyon siparişi beş değerli "durum" alanına göre sıraladığını düşün. Ayırman eksene eşit olanların hepsini aynı yana atıyorsa, eksen nasıl seçilirse seçilsin eşitlerden oluşan parça her adımda yalnız bir eleman kısalır. Yukarıdaki kuralda iki parmak eşit elemanda da durur, böylece eşitler iki yana dağılır. Hepsi eşit 2.000 anahtarda saydım: eşitleri tek yana atan ayırma 1.999.000 karşılaştırma yapıyor, bu kural 19.786.

Java ve Go'nun kütüphaneleri şansa da güvenmez: bölmeler kötü gitmeye başlarsa kalan parçayı, en kötü durumda da n log n olan heapsort'la bitirirler. Karesel durum böylece tamamen kalkar. Bu sigortayı taşıyan hızlı sıralamaya introsort denir.

Belleği de sayalım: ayırma yerinde yapılır, ek bellek yalnızca özyineleme yığınıdır. Karmaşıklık makalesinden biliyoruz ki özyineleme derinliği doğrudan bellek maliyetidir; dengeli bölmelerde bu logaritmiktir, dengesiz bölmelerde doğrusal olabilir. Bunun standart çaresi, özyinelemeyle her zaman **kısa** parçaya inmek ve uzun parçayı döngüyle işlemektir: her özyinelemeli çağrı parçanın en fazla yarısını aldığı için derinlik en kötü durumda bile log₂ n'yi aşmaz, çalışma süresi karesel kalsa bile.

Hızlı sıralama kararlı değildir. [2a, 2b] dizisinde eksen 2a'dır; iki parmak da eşitinde, 2b'de durur, eksen onunla yer değiştirir ve sonuç [2b, 2a] olur.

## Heapsort: garanti ve yerinde, ama kararsız

Heap makalesinde kurduğumuz heap, "hepsini koy, n kez en uçtakini al" kalıbına takıldığında **heapsort** verir. Maliyet her girdide O(n log n)'dir; karşılaştırma sayısı da yer değiştirme sayısı da 2n log₂ n'nin altında kalır. İkinci bir dizi gerekmez: heap dizinin baş kısmında durur, çıkan en büyük eleman heap'in boşalttığı son hücreye yazılır.

Heapsort'un konumu tabloda tektir: **hem en kötü durumda n log n garantisi verir hem de yerinde çalışır.** Birleştirmeli sıralama garantiyi verir ama belleği ister; hızlı sıralama belleği istemez ama garantiyi vermez.

Karşılığında iki şey kaybeder. Kararlı değildir: [2a, 2b]'de kökteki 2a sona gider ve sıra bozulur. Bir de pratikte hızlı sıralamadan yavaştır, bunun iki nedeni var. Daha çok iş yapar: bir milyon karışık elemanda saydığımda hızlı sıralamanın 1,4 katı karşılaştırma yaptı. Ayrıca bellekte sıçrar: heap'te aşağı inen eleman 0, 1, 3, 7, 15 gibi gitgide uzaklaşan hücrelere uğrar, ayırma ise hücreleri sırayla okur.

## Karşılaştırma tablosu

| Algoritma | En kötü durum | Ortalama durum | Ek bellek | Yerinde | Kararlı |
|---|---|---|---|---|---|
| Eklemeli sıralama | n² | n² | sabit | evet | evet |
| Seçmeli sıralama | n² | n² | sabit | evet | hayır |
| Birleştirmeli sıralama | n log n | n log n | n | hayır | evet |
| Hızlı sıralama | n² | n log n | log n (yığın; kısa parçaya önce inilirse) | evet (yığın hariç) | hayır |
| Heapsort | n log n | n log n | sabit | evet | hayır |

Tabloyu okuma biçimi şudur: son üç sütunun hiçbiri ilk iki sütundan türetilemez. Birleştirmeli sıralama ile heapsort aynı sınıftadır ve tamamen farklı takaslar sunar. Tablo girdinin biçimini de göstermez: neredeyse sıralı dizide eklemeli sıralama n adıma yaklaşırken seçmeli sıralama n²'de kalır.

**Kararlılık ne zaman önemli?** Eldeki sıranın bir anlamı varsa ve sıralayan kod onu bilmiyorsa. Şekil 2'de liste ada göre sıralı geliyor ve nota göre yeniden sıralanıyor. Notu 1 olan iki kişiden Boran, kararlı yöntemde önde kalır; her not içinde ad sırası durur ve iki geçişte iki ölçütlü bir sıralama elde edersin. Kararsız yöntem sırayı her seferinde bozmaz, ama bozabilir. Şekildeki çıktı, eşitlikte sağdakini seçen seçmeli sıralamanın gerçek sonucudur: önce Cem ile Deniz, sonra Ada ile Deniz yer değiştirir ve Deniz, Boran'ın önüne atlar.

![Yan yana üç sütun; her satırda bir ad, bir not ve solunda kaydın girdideki sıra numarası var. Solda ada göre sıralı girdi: 1 Ada 2, 2 Boran 1, 3 Cem 2, 4 Deniz 1. Ortada nota göre kararlı sıralama: 2 Boran 1, 4 Deniz 1, 1 Ada 2, 3 Cem 2; altında girdideki sıranın korunduğu yazıyor: 2, 4. Sağda kararsız bir çıktı: 4 Deniz 1, 2 Boran 1, 1 Ada 2, 3 Cem 2; altında sıranın bozulduğu yazıyor: 4, 2. Notu 1 olan Boran ile Deniz üç sütunda da vurgulu. En altta kararlı yöntemde her notun içinde ad sırasının kaldığı yazıyor](assets/kararlilik.svg "Şekil 2 — Kararlılık: eşit anahtarlı kayıtların göreli sırası korunur mu?")

İki ölçütü baştan biliyorsan kararlılığa muhtaç değilsin: önce nota, not eşitse ada bakan tek bir karşılaştırma, kararsız yöntemle de doğru sonucu verir. Eski ölçütü bilmiyorsan aynı hamleyi girdi sırasıyla yaparsın. Her kayda girdideki numarasını yazar, eşitlikte küçük numarayı öne alırsın; bedeli n numaralık ek bellektir.

## Alt sınır: n log n'in altına neden inilemez?

Hash makalesinde karar ağacı argümanını arama için kurmuştuk. Aynı argüman sıralamaya neredeyse hiç değiştirilmeden uygulanır ve bu kez çok daha yüksek bir alt sınır (lower bound) verir.

Anahtarları yalnız birbiriyle karşılaştıran bir yöntem, yani **karşılaştırmalı sıralama (comparison sort)**, girdiyi bu karşılaştırmaların cevaplarından tanır. Hangi elemanı nereye taşıyacağına da o cevaplara bakarak karar verir; dolayısıyla algoritma yine bir ikili karar ağacıdır. Çıktı hep aynı sıralı liste olduğuna göre neden çok sayıda yaprak gereksin? Çünkü farklı dizilişler farklı taşımalar ister. [1, 2] ile [2, 1] aynı cevapları alsaydı algoritma ikisinde de aynı taşımaları yapar ve en az birini sırasız bırakırdı. Anahtarlar farklıysa girdinin n! dizilişi vardır ve aynı gerekçe her ikili için geçerlidir: her diziliş ayrı bir yaprağa düşmelidir. Yani ağacın en az **n! yaprağı** olmalıdır.

En az L yapraklı bir ikili ağacın yüksekliği en az log₂ L'dir, çünkü her karşılaştırma ayırt edilebilen durum sayısını en çok ikiye katlar. Üç elemanda 3! = 6 diziliş vardır; iki karşılaştırma en çok 4 durumu ayırır, demek ki bazı girdilerde üçüncüsü gerekir. Genel olarak en kötü durumdaki karşılaştırma sayısı en az log₂(n!) çıkar. Son adım bu ifadeyi tanıdık bir sınıfa yerleştirmektir: n! çarpımının en büyük yarısındaki her çarpan en az n/2 olduğu için n! ≥ (n/2)^(n/2), dolayısıyla log₂(n!) ≥ (n/2)·log₂(n/2), yani **Ω(n log n)**. Sıkı hâli ve genel karar ağacı kuramı alt sınırlar makalesine ait.

Sonuç ağacın en uzun yolunu, yani en kötü girdiyi ölçer. Neredeyse sıralı bir dizi daha ucuza sıralanabilir: eklemeli sıralama sıralı diziyi n − 1 karşılaştırmada bitirir. Doğru cümle şudur: karşılaştırmalı hiçbir sıralama, **her** girdiyi n log n mertebesinin altında bitireceğini garanti edemez.

Birleştirmeli sıralama ile heapsort bu mertebeye ulaşır, yani en kötü durumda büyüme sınıfı daha iyileşemez. Sabit çarpan ise iyileşebilir: bir milyon elemanda log₂(n!) yaklaşık 18,5 milyondur; karışık bir dizide saydığımda birleştirmeli sıralama 18,7 milyon, heapsort 36,8 milyon karşılaştırma yaptı.

Bu aynı zamanda bir **model sonucudur**. "Hiçbir sıralama n log n'den hızlı olamaz" cümlesi, başına "en kötü durumda" koysan da yanlıştır: anahtarın içine bakabilen bir yöntem bu ağacın dışındadır.

## Modelin ötesi: sayma ve radix

Modeli terk edelim. Anahtarların {0, …, u − 1} aralığında tam sayı olduğunu varsayarsak, hash makalesindeki hamleyi tekrarlayabiliriz: anahtarı karşılaştırma malzemesi değil, **indis** olarak kullan.

**Sayma sıralaması (counting sort).** u hücrelik bir dizi aç ve her hücrede o anahtarı taşıyan kayıtları geliş sırasıyla, bir kuyrukta tut. Bütün kayıtları dağıt, sonra hücreleri indis sırasında gezerek kuyrukları boşalt. Hash tablosundaki zincirlemeye benzer, iki farkla: bir hücreye yalnız eşit anahtarlar düşer ve yeni kayıt sona eklenir. Başa ekleseydin eşitlerin sırası ters dönerdi; sona eklediğin sürece yöntem **kararlıdır**. Maliyet Θ(n + u)'dur: n kayıt dağıtılır, u hücre gezilir. u = O(n) ise bu doğrusaldır. Ek belleği de Θ(n + u)'dur.

Adı, kuyruk tutmayan yaygın sürümünden gelir. Her anahtardan kaç tane olduğunu say ve sayıları soldan sağa topla; her anahtarın çıktıda nereden başlayacağını bulursun. Kayıtları girdideki sırayla okuyup doğrudan yerlerine yazarsın.

**Radix sıralaması (radix sort).** u büyükse tek geçiş işe yaramaz: anahtarları bir trilyona kadar çıkan bir milyon kayıt için bir trilyon hücre gezersin. Ama anahtarı **basamaklara** ayırabilirsin. Basamak basamak sırala, **en anlamsız basamaktan en anlamlıya doğru**, ve her geçişte kararlı bir sıralama (sayma sıralaması) kullan.

Taban büyüdükçe geçiş sayısı azalır, ama her geçiş taban kadar hücre gezer. Aynı bir milyon kayıtta 10 tabanı 12 geçişte kabaca 12 milyon adım ister; bir milyon tabanı iki geçişte, ikisinde de bir milyon kayıt ve bir milyon hücre gezerek, 4 milyon. Taban n'yi aşmadıkça hücreler kayıtlardan çok olmaz, bu yüzden n iyi bir seçimdir. Anahtar o zaman k = a·n + b biçiminde iki basamaklı, genel olarak c = ⌈log_n u⌉ basamaklı bir sayı olur. Her geçiş Θ(n) sürer, toplam Θ(cn). c sabitse, yani u = O(n^c) ise, bu doğrusaldır.

Somut bir iz: [17, 3, 24, 22, 12] dizisini n = 5 tabanında sıralayalım (örnek MIT 6.006 dersinden). Basamaklara ayırınca 17 = (3, 2), 3 = (0, 3), 24 = (4, 4), 22 = (4, 2), 12 = (2, 2) olur. Önce düşük basamağa göre kararlı sıralama: düşük basamaklar sırasıyla 2, 3, 4, 2, 2 olduğu için sonuç 17, 22, 12, 3, 24 çıkar; düşük basamağı 2 olan üçü girdideki sırayı korur. Sonra yüksek basamağa göre kararlı sıralama: yüksek basamaklar şimdi 3, 4, 2, 0, 4 olduğu için sonuç 3, 12, 17, 22, 24 olur.

Son geçişte 22 ile 24'ün yüksek basamağı eşitti; doğru sıraya birinci geçiş karar vermişti. Kararlılık bunun için zorunludur: t geçişten sonra dizi, sayıların son t basamağına göre sıralıdır. Yeni geçiş bir üst basamağa bakar. O basamaklar farklıysa sırayı o belirler; eşitse öncekilerin kurduğu sıra kalmalıdır, kararsız bir sıralama bunu bozabilir.

Yönün nedeni başkadır: son geçiş bütün öncekilere üstün gelir, bu yüzden en çok söz hakkı olan basamak sona kalmalıdır. Şekil 2'de de önce ad, en son not sıralanmıştı. Aynı beş sayıyı yüksek basamaktan başlayıp yine kararlı geçişlerle sıralarsan önce 3, 12, 17, 24, 22, sonra 12, 17, 22, 3, 24 çıkar. 3, son sözü düşük basamak söylediği için 22'nin arkasına düştü.

Bu algoritmalar alt sınırı **ihlal etmiyor**, çünkü karşılaştırma modelinde değiller. Anahtarları kara kutu olarak görmüyorlar; içlerine bakıp aritmetik yapıyorlar. Karşılığında anahtarın tam sayı olmasını ya da tam sayıya çevrilebilmesini, u'nun n'nin sabit bir kuvvetini aşmamasını ve ek belleği isterler. Aralığın yalnız sınırlı olması yetmez. 64 bitlik anahtar taşıyan 1.000 kayıtta 7 geçiş gerekir; geçiş başına n kayıt ve n hücre sayarsan 14.000 adım eder, oysa n log₂ n yaklaşık 10.000'dir. Anahtar uzun, dizi kısaysa kazanç kalmaz.

## Mülakatta nasıl görünür

Bir sıralama sorusu dört satırlık bir savunma ister. Önce varsayımını yaz: boyut, anahtar tipi, bellekte mi diskte mi, neredeyse sıralı mı, eşit anahtar var mı. Sonra algoritmayı seç ve seçimi tek bir özelliğe dayandır. Sonra vazgeçtiğini kendin söyle. En sonda ek belleği ekle.

Bir soruda deneyelim. *Bir milyon sipariş tarihe göre dizili. Her siparişin beş değerli bir durum alanı var. Listeyi duruma göre sırala; aynı durumdaki siparişler tarih sırasında kalsın.*

Anahtar 0 ile 4 arasında bir tam sayıya çevrilebilir, yani u = 5. Sayma sıralaması seçilir: beş sayaç doldurulur, başlangıç yerleri bulunur, kayıtlar girdideki sırayla yerlerine yazılır. Maliyet Θ(n + 5), yani doğrusaldır; yöntem kararlı olduğu için tarih sırası kalır. Vazgeçilen, bir milyon kayıtlık ikinci dizidir.

*Peki yalnız sabit ek bellek varsa?* Sayma ve birleştirmeli sıralama elenir. Eklemeli sıralama yerinde ve kararlıdır, ama kareseldir: beş durum eşit sıklıkta ve karışıksa iki kaydın durumu onda dört olasılıkla ters sıradadır, bu da n²/2 çiftte kabaca n²/5, yani 200 milyar yer değiştirme eder. Seçmeli sıralama da kareseldir; hızlı sıralama log n'lik yığın ister ve garanti vermez. Heapsort kalır. Kararsızlığını karşılaştırma kapatır: önce duruma, eşitse tarihe, o da eşitse sipariş numarasına bak. İkisi de kayıtta zaten durduğu için ek bellek gerekmez. Vazgeçilen, doğrusal süredir.

Sık gelen kısıtlar ve karşılıkları:

- En kötü durumda garanti gerekiyor, ek bellek yok: heapsort.
- Eşitlerin sırası önemli ya da karşılaştırma pahalı: birleştirmeli sıralama. Java nesne dizilerinde böyle yapar.
- Bellekte duran sayılar, eşitlerin sırası önemsiz: kötü giderse heapsort'a geçen hızlı sıralama. Java sayı dizilerinde bunu kullanır.
- Veri neredeyse sıralı: eklemeli sıralama.
- Anahtarlar küçük tam sayılar: sayma ya da radix sıralaması.
- Veri belleğe sığmıyor: belleğe sığan parçaları tek tek sıralayıp diske yaz, sonra her parçadan yalnız sıradaki bloğu bellekte tutarak hepsini birlikte birleştir (dış sıralama, external sort).

Sık yapılan üç hata: "quicksort O(n log n)" deyip durumu belirtmemek; kararlılığı hiç anmamak; ve alt sınırı "karşılaştırmalı" ve "en kötü durumda" demeden ifade etmek.

### Sırada ne var

Şimdiye kadar öğeleri sakladık, aradık ve sıraya dizdik. Bir yol ağında ise asıl bilgi kimin kime bağlı olduğudur. Graf temsilleri makalesi bu bağlantıların bellekte nasıl tutulacağını soruyor.

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 3: Sorting ve Lecture 5: Linear Sorting — yerinde sıralamanın ve kararlılığın tanımı; seçmeli, eklemeli ve birleştirmeli sıralamanın tümevarımlı doğruluğu ve yinelemeleri; Şekil 1'deki birleştirme örneğinin sayıları; n! yapraktan alt sınır; sayma sıralamasının Θ(n + u), radix sıralamasının Θ(n + n·log_n u) maliyeti ve [17, 3, 24, 22, 12] örneği. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı. Addison-Wesley. 2.1 (Elementary Sorts) — eklemeli sıralamada yer değiştirme sayısının ters çift sayısına eşit olması. [Bağlantı](https://algs4.cs.princeton.edu/21elementary/) · 2.2 (Mergesort) — ek belleğin n ile orantılı olması, yerinde birleştirmenin karmaşıklığı ve karşılaştırmalı hiçbir sıralamanın log₂(n!)'den az karşılaştırmayı garanti edememesi. [Bağlantı](https://algs4.cs.princeton.edu/22mergesort/) · 2.3 (Quicksort) — iki uçtan yürüyen ayırma, farklı anahtarlarda ortalama 2n ln n karşılaştırma ve bunun altıda biri kadar yer değiştirme, rastgele karıştırma ve eşit anahtarda durmanın gereği. [Bağlantı](https://algs4.cs.princeton.edu/23quicksort/) · 2.4 (Priority Queues) — heapsort'un dizinin içinde çalışması ve 2n log₂ n sınırı. [Bağlantı](https://algs4.cs.princeton.edu/24pq/)
- Go standart kütüphanesi, `slices` paketi, `zsortordered.go` — 12 elemana inen parçalarda eklemeli sıralama ve çok sayıda dengesiz eksenden sonra heapsort'a geçiş (Aralık 2026'da bakıldı). [Bağlantı](https://raw.githubusercontent.com/golang/go/master/src/slices/zsortordered.go)
- OpenJDK, `DualPivotQuicksort.java` ve `Arrays.java` — sayı dizilerinde süre karesele kayarken heapsort'a geçen hızlı sıralama; nesne dizilerinde kararlı birleştirmeli sıralama (Aralık 2026'da bakıldı). [Hızlı sıralama](https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/DualPivotQuicksort.java) · [Diziler](https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/Arrays.java)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. Yüksek lisans sınavı sayfası ve bağladığı *CMPE250 — Data Structures and Algorithms* izlencesi. İzlence (Aralık 2026 itibarıyla taslak) 9. ve 10. haftayı sıralama algoritmalarına ayırır. [Sınav sayfası](https://cmpe.bogazici.edu.tr/graduate/ms-program/) · [İzlence](https://registration.bogazici.edu.tr/ais/course/1336)
- Weiss, M. A. *Data Structures and Algorithm Analysis in Java*, üçüncü baskı, 7. bölüm (Sorting) — izlencenin ders kitabı; bu yazıdaki yöntemlerin yanında Shellsort ve dış sıralama da burada. Pearson. [Bağlantı](https://www.pearson.com/en-us/subject-catalog/p/data-structures-and-algorithm-analysis-in-java/P200000003475/9780132576277)
