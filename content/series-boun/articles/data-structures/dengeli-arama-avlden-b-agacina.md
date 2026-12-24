---
article_id: article_ea3f03f4-8752-402b-8880-e9e6582737d0
title: "Dengeli Arama: AVL'den B-Ağacına"
slug: dengeli-arama-avlden-b-agacina
category: data-structures
level: advanced
reading_order: 12
summary: "Anahtarlar hangi sırayla gelirse gelsin bir arama ağacı nasıl kısa kalır? Yazı, dönüş ve AVL dengesiyle bu garantiyi kurup ispatlar; sonra veri diske taşınınca neden başka bir ağaca, B-ağacına geçildiğini gösterir."
tags:
  - dengeli-agac
  - avl
  - donus
  - kirmizi-siyah-agac
  - b-agaci
content_hash: sha256:832369fbdb9250f1f025345041aab7b9f8489955db2fb1b6e281ace07ce0b6a6
classification_version: 1
classification_batch: 3
revised_at: "2026-12-24"
revision_note: "B-ağacında beş okumanın hangi düğüm doluluğunda garanti olduğu düzeltildi. Kırmızı-siyah ağacın kuralları yazıldı; AVL ile farkı artık silmedeki dönüş sayısı ve anahtarların geliş sırası."
---
## Yükseklik tesadüfe bırakılamaz

Sıralı gelen anahtarların kurduğu tek dallı zincir de kurala uygun bir ikili arama ağacıdır: her düğümün solunda küçükler, sağında büyükler durur. Değişmez yalnız sırayı korur, yükseklik hakkında hiçbir söz vermez. Oysa arama, ekleme ve silmenin maliyeti ağacın yüksekliği h ile orantılıdır; bir milyon anahtarda en kötü arama zincirde bir milyon, tam dengeli ağaçta yirmi karşılaştırma yapar.

Çözüm, değişmeze **ikinci bir koşul** ekleyip her değişiklikten sonra onu ucuza onarmaktır. İkinci koşulun adı **denge (balance)**, onarım aracının adı **dönüş (rotation)**. Dengeli arama ağacı (balanced search tree), anahtarlar hangi sırayla gelirse gelsin yüksekliği logaritmik kalan arama ağacıdır. Bu, **her girdi için** geçerli bir en kötü durum garantisidir (worst-case guarantee); bir ortalama durum iddiası değildir.

## Dönüş: yapıyı değiştir, sırayı koru

Bir arama ağacında yüksekliği düşürmek istiyoruz ama sıralı dolaşmayı bozmaya iznimiz yok, çünkü değişmez o dolaşmanın artan olmasıdır. İkisini birden yapan yerel işleme **dönüş (rotation)** denir.

Sağa dönüşü tarif edelim. Kökü x olan bir alt ağacın sol çocuğu y olsun. Dönüşten sonra y kök olur, x onun sağ çocuğu olur; y'nin eski sağ alt ağacı ise x'in sol alt ağacına geçer. Kodda üç atamadır: `y = x.sol`, `x.sol = y.sağ`, `y.sağ = x`; ardından x'in eski ebeveyni y'yi gösterir. Sola dönüş bunun tam simetriğidir ve ikisi birbirinin tersidir.

Dönüşün iki özelliği var. Birincisi: yalnızca sabit sayıda işaretçiyi yeniden bağlar, yani sabit zamanlıdır. İkincisi: sıralı dolaşma değişmez. Bunu görmek için dolaşmayı dönüşten önce ve sonra yazmak yeter; Şekil 1'deki iki şekilde de y'nin sol alt ağacı, sonra y, sonra ortadaki alt ağaç, sonra x, sonra x'in sağ alt ağacı sırası çıkar.

![Solda kökü x, sol çocuğu y olan bir alt ağaç; y'nin altında A ve B, x'in sağında C üçgenleriyle gösterilen alt ağaçlar var. Sağda sağa dönüşten sonraki hâl: y kök, sol çocuğu A, sağ çocuğu x ve x'in altında B ile C. İki ok dönüşün iki yönünü gösteriyor ve altta her iki şeklin de aynı sıralı dolaşmayı verdiği yazılı](assets/donus.svg "Şekil 1 — Sağa ve sola dönüş: şekil değişir, sıralı dolaşma değişmez")

Şekilde bir de derinliklere bak. Sağa dönüş A'yı bir kat yukarı, C'yi bir kat aşağı alır; B ise ebeveyn değiştirir ama olduğu derinlikte kalır. Fazla yükseklik A'daysa dönüş onu azaltır, yalnız B'deyse hiçbir işe yaramaz.

Dönüş yalnızca araçtır. Eksik olan, dönüşün ne zaman uygulanacağını söyleyen kuraldır.

## AVL: yükseklik dengesi

İlk dengeleme şeması AVL ağacıdır; adını 1962'de öneren Adelson-Velsky ve Landis'ten alır. Yükseklik dengesi (height balance) denen kuralı yereldir ve tek cümledir: **her düğümün sol ve sağ alt ağaçlarının yükseklikleri arasındaki fark en fazla birdir.** Sağ alt ağacın yüksekliğinden solunkini çıkarırsan düğümün **eğimini (skew)** bulursun; aynı sayı balance factor adıyla da geçer. Kural, eğimin yalnızca −1, 0 veya 1 olmasına izin verir.

Boş alt ağacın yüksekliği −1 sayılır. Yaprağın yüksekliği 0 olduğu için tek çocuğu yaprak olan bir düğümde fark 1'dir ve buna izin vardır; üç düğümlük bir zincirin kökünde ise fark 2 olur.

Bu yerel kural neden bütün ağacı kısa tutar? Yüksekliğin ne kadar büyüyebileceğini görmek için soruyu ters çevir: h yüksekliğine en az kaç düğümle çıkılır? **Verilen yüksekliği tutturan en seyrek ağaç** bile çok düğüm istiyorsa az düğümle yüksek ağaç kurulamaz. F(h), yükseklik dengesi sağlayan ve yüksekliği h olan bir ağacın taşıyabileceği en az düğüm sayısı olsun. Yüksekliği sıfır olan ağaç tek düğümdür, yani F(0) = 1; yüksekliği bir olan en seyrek ağaç kök ve tek çocuktan oluşur, yani F(1) = 2. Yüksekliği h olan bir ağaçta kökün alt ağaçlarından birinin yüksekliği h − 1 olmak zorundadır. Diğeri kural gereği h − 1 ya da h − 2 olabilir; en az düğüm istediğimiz için alçak olanı seçer, ikisini de kendi yüksekliklerinin en seyrek ağacı yaparız. Böylece h ≥ 2 için F(h) = 1 + F(h − 1) + F(h − 2) olur.

Şimdi kaba ama yeterli bir alt sınır alalım. F artan olduğu için F(h − 1) ≥ F(h − 2)'dir, dolayısıyla F(h) ≥ 2F(h − 2) yazabiliriz: yükseklik iki arttığında düğüm sayısı en az ikiye katlanır. Bunu F(0) = 1 ya da F(1) = 2'ye kadar tekrar uygulamak F(h) ≥ 2^(h/2) verir. Ağacımızda n düğüm varsa n ≥ F(h) ≥ 2^(h/2) olur ve iki tarafın logaritmasını alınca **h ≤ 2 log₂ n** çıkar: yükseklik dengesi, yüksekliğin logaritmik kalmasını garanti eder.

Sınır daha da sıkılaştırılabilir. İkiye katlama F(h − 1)'i F(h − 2)'ye eşit sayıyordu, oysa daha büyüktür. Karesi kendisinin bir fazlası olan sayıyı, yani altın oran φ ≈ 1,618'i al; tümevarımla F(h) ≥ φ^h çıkar. Taban: F(0) = 1 = φ⁰ ve F(1) = 2 > φ. Adım: F(h) > φ^(h − 1) + φ^(h − 2) = φ^(h − 2) · (φ + 1) = φ^h, çünkü φ + 1 = φ². Buradan h ≤ log_φ n olur ve log_φ 2 ≈ 1,4404 olduğundan bu, kabaca 1,44 log₂ n demektir.

Bir milyon anahtar için kaba sınır 2 log₂(10⁶) ≈ 39,9 der, sıkı sınır ≈ 28,7 der, gerçek en kötü değer ise 27'dir. Bu son sayı kendi hesabımdır: yineleme açılınca F(h) = Fib(h + 3) − 1 çıkar (Fib(1) = Fib(2) = 1 ile); F(27) = Fib(30) − 1 = 832.039 düğüm bir milyonun altında kalır, F(28) = Fib(31) − 1 = 1.346.268 ise aşar. Üçü de logaritmiktir; fark, Big-O'nun attığı sabit çarpandadır.

Onarım nasıl yapılır? Eklemede yeni bir yaprak asılır. Silmede yerinden çıkan düğüm sonunda hep bir yaprak ya da tek çocukludur; iki çocuklu bir anahtarı sildiğinde bu, yerine geçen ardıldır. Her iki durumda da yalnız bu noktadan köke çıkan yol üzerindeki düğümler, yani **ataları** etkilenir, çünkü öteki alt ağaçların içi hiç değişmemiştir. Köke doğru yürüyüş, silinen anahtarın durduğu yerden değil, çıkan düğümün eski yerinden başlar.

Yürüyüşün ucuz olması bir ayrıntıya bağlıdır: her düğüm kendi yüksekliğini saklar. Köke yürürken her atada yüksekliği 1 + çocuklarınkinin büyüğü diye yeniden yazar, eğimi iki sayının farkından okursun. Dönüşte yalnız iki düğümün yüksekliği yeniden hesaplanır: önce aşağı inen x'in, sonra yukarı çıkan y'nin. Yükseklik saklanmasaydı her atada bütün alt ağacı dolaşmak gerekirdi ve ekleme doğrusal zamana çıkardı.

Dengesi bozulan **en alttaki** atada durup orada onarım yaparsın. Eğimi ±2 olan bu düğümün altındaki her şey dengelidir ve bozulma **bir veya iki dönüşle** giderilir. Hangisi gerektiğini fazla yüksekliğin yeri söyler:

- Uzun taraftaki çocuk aynı yöne yatıksa fazlalık dıştaki alt ağaçtadır. Dönüş onu bir kat yukarı alır, tek dönüş yeter. Çocuğun eğimi 0 olduğunda da tek dönüş yeter; bu yalnız silmede görülür.
- Çocuk ters yöne yatıksa fazlalık ortadaki alt ağaçtadır ve dönüş onu yerinden oynatmaz. Bu duruma zikzak denir. Önce çocuğa ters yönde bir dönüş uygulayıp fazlalığı dışa geçirirsin, sonra asıl dönüşü yaparsın: çift dönüş (double rotation).

Dolu bir ağaçta dene. 50, 30, 70, 20, 40 sırasıyla eklenince 50 kök olur, 30 ile 70 çocukları, 20 ile 40 da 30'un çocuklarıdır. Şimdi 10 gelsin: 20'nin altına asılır, 50'nin eğimi −2'ye düşer. Çocuğu 30 da sola yatıktır, 50'de tek sağa dönüş yeter: 30 kök olur, solunda 20 ile altındaki 10, sağında 50 durur; 40 ile 70 de 50'nin çocukları olur. 40'ın ebeveyni 30'dan 50'ye geçmiş, derinliği aynı kalmıştır. 10 yerine 45 gelseydi fazlalık 40'ın altında, yani ortada olurdu. Tek dönüş 40 ile 45'i eski derinliğinde bırakır, 30'un eğimi bu kez +2 çıkardı. Önce 30'da sola, sonra 50'de sağa dönünce 40 kök olur, 30 ile 50 iki yanına yerleşir.

**Problem.** Boş bir AVL ağacına sırasıyla 3, 1, 2 anahtarlarını ekle. Ağaç nerede bozulur ve nasıl onarılır?

**Adımlar.** 3 kök olur, 1 onun sol çocuğu, 2 de 1'in sağ çocuğu olarak asılır. 2'nin eğimi 0, 1'in eğimi +1, 3'ün eğimi −2'dir: bozulma 3'te. 3 sola, çocuğu 1 sağa yatık; eğimler ters yönde, yani zikzak. Önce 1'de sola dönüş yapılır: 2 yukarı çıkar, 1 onun sol çocuğu olur ve ağaç 3 → 2 → 1 biçiminde tek yöne yatık bir zincire döner. Sonra 3'te sağa dönüş yapılır: 2 kök olur, 1 ile 3 onun çocukları olur ve bütün eğimler 0'a iner. Şekil 2 üç hâli yan yana gösteriyor.

![Üç panelli AVL onarımı. Solda 3, 1, 2 eklendikten sonraki ağaç: kök 3 eğimi eksi iki ile vurgulu, sol çocuğu 1 eğimi artı bir, 1'in sağ çocuğu 2 eğimi sıfır. Ortada 1'de sola dönüşten sonra: kök 3 yine eksi iki, sol çocuğu 2 eksi bir, 2'nin sol çocuğu 1; ağaç tek yöne yatık bir zincir. Sağda 3'te sağa dönüşten sonra: kök 2, çocukları 1 ve 3, bütün eğimler sıfır. Paneller arasında oklar var. Altta eğimin sağ alt ağaç yüksekliği eksi sol alt ağaç yüksekliği olduğu, zikzakta önce çocuğun döndürüldüğü ve yalnızca 3'te sağa dönüşün yetmeyeceği, çünkü 1 kök olup eğiminin artı iki olacağı yazıyor](assets/avl-zikzak.svg "Şekil 2 — Zikzak bozulma: önce çocukta, sonra bozulan düğümde dönüş")

**Savunma.** Her dönüş sıralı dolaşmayı korur, dolayısıyla üç hâlde de sıralı dolaşma 1, 2, 3'tür ve arama ağacı değişmezi hiç bozulmaz. Çift dönüşün neden gerektiğini tek dönüşü deneyerek görürsün: doğrudan 3'te sağa dönüş yapılsaydı 1 kök olur, 3 onun sağ çocuğu, 2 de 3'ün sol çocuğu olurdu; bu kez 1'in eğimi +2 çıkar ve bozulma yalnızca aynadaki yerine taşınmış olur. Anahtarlar 1, 2, 3 sırasıyla gelseydi bozulma tek yönlü olurdu ve 1'de tek bir sola dönüş yeterdi.

Ekleme ile silme burada ayrışır. Eklemede tek bir onarım yeter. Ekleme, bozulan düğümün uzun taraftaki çocuğunun yalnız bir yanını uzatır. Çocuğun yüksekliği bununla arttıysa uzayan yan artık ötekinden yüksektir, yani çocuğun eğimi 0 olamaz. En derin yer böylece tek bir alt ağaçta kalır; onarım onu bir kat yukarı alınca yükseklik bir azalır ve eklemenin getirdiği fazla geri alınır. Eğim 0 olsaydı ortadaki alt ağaç da en derine inerdi, dönüş onu yerinde bıraktığı için yükseklik azalmazdı. Yukarıdaki ağacın yüksekliği 10 gelmeden önce 2'ydi, bozukken 3 oldu, onarımdan sonra yeniden 2. Bu yüzden daha yukarıdaki atalar hiçbir şey fark etmez.

Silmede ise uzun yan baştan beri uzundur, kısalan öbür yandır. Onarım uzun yanı da kısaltınca alt ağacın yüksekliği eskisinin bir altına inebilir ve bu azalma bir üstteki atayı bozabilir. Kökü 2, solunda 1, sağında 4 ile çocukları 3 ve 5 olan ağaçtan 1'i sil. 2'nin eğimi +2 olur; 4'ün eğimi 0 olduğundan 2'de tek sola dönüş yeter ve yeni kök 4'ün yüksekliği yine 2'dir. Yükseklik değişmediği için yürüyüş burada biter. Şimdi on iki düğümlü bir ağaç al. Kök 8; solunda 5, onun çocukları 3 ve 7, 3'ün çocukları 2 ve 4, 2'nin solunda 1, 7'nin solunda 6; kökün sağında 11, onun çocukları 10 ve 12, 10'un solunda 9. 12 silinince 11'deki sağa dönüş o alt ağacın yüksekliğini 2'den 1'e indirir. Bu kez 8'in eğimi −2 olur ve orada ikinci bir dönüş gerekir. Durma kuralı buradan çıkar: bir atada, onarım gerekmişse onarımdan sonra, alt ağacın yüksekliği işlemden önceki değerindeyse dur; değilse bir üste geç. Yürüyüş gerekirse köke kadar sürer ve her seviyede bir veya iki dönüş yapılabilir.

Maliyet hesabı böylece kapanır. Atalar zinciri en fazla h uzunluğundadır ve silmede zincir boyunca birden çok dönüş gerekse bile her ata için sabit iş yapılır; h ise logaritmiktir. Sonuç: arama, ekleme ve silme **en kötü durumda** logaritmiktir.

## Aynı fikrin başka dengeleri

AVL tek şema değildir. Java koleksiyonlarında, C++ standart kütüphanesinin bazı gerçekleştirmelerinde ve Linux çekirdeğinde karşına **kırmızı-siyah ağaç (red-black tree)** çıkar. Yüksekliği saklayıp karşılaştırmaz; her düğüme bir renk verir ve üç kural koyar. Kök siyahtır. Kırmızı bir düğümün çocuğu kırmızı olamaz. Bir düğümden altındaki boş bağlara inen her yolda siyah düğüm sayısı aynıdır.

Yükseklik sınırı bu kurallardan iki adımda çıkar. Kökten boş bağa inen her yolda b siyah düğüm olsun. Hiçbir yol b düğümden önce bitemediği için ağacın ilk b seviyesi eksiksiz doludur; demek ki n ≥ 2^b − 1, yani b ≤ log₂(n + 1). İki kırmızı art arda gelemediği ve kök siyah olduğu için bir yolda siyahlar kadar kırmızı olabilir, daha fazlası olamaz: en uzun yol 2b düğümü geçmez. Böylece bir arama en çok 2 log₂(n + 1) düğüme uğrar ve kenar sayısıyla ölçülen yükseklik 2 log₂ n'yi aşmaz.

Renk kurallarının nereden geldiğini anlamanın en kolay yolu **2-3 ağacından (2-3 tree)** geçer. 2-3 ağacında iki tür düğüm bulunur: bir anahtar ve iki bağ taşıyan 2-düğümü, iki anahtar ve üç bağ taşıyan 3-düğümü. Ağaç aşağı doğru değil **yukarı** doğru büyür: yeni anahtar bir yaprağa eklenir, yaprak taşarsa ortadaki anahtar ebeveyne yükselir ve bu taşma zinciri gerekirse köke kadar çıkar. Kök bölündüğünde bütün yapraklar aynı anda bir seviye derinleşir, dolayısıyla **bütün yapraklar her zaman aynı derinliktedir**. N anahtarlı bir 2-3 ağacında arama ve ekleme bu yüzden en fazla log₂(N + 1) düğüm ziyaret eder. Bu sınırı kendim türettim: arama her seviyede bir düğüm ziyaret eder ve L seviyeli bir 2-3 ağacı en az anahtarı bütün düğümleri 2-düğümü olduğunda, yani 2^L − 1 tane taşır; N ≥ 2^L − 1 olduğundan L ≤ log₂(N + 1) çıkar.

Sedgewick ve Wayne'in sola yatık kırmızı-siyah ağacı (left-leaning red-black tree), 2-3 ağacının ikili ağaç kılığındaki hâlidir: bir 3-düğümü, aralarında sola yatık kırmızı bir bağ bulunan iki 2-düğümü olarak temsil edilir. Kırmızı bağ, ucundaki çocuğun kırmızı olması demektir; örneğin 20 ile 40'ı taşıyan 3-düğümü, solunda kırmızı 20 duran siyah 40 olur. "Her yolda aynı sayıda siyah" kuralı, bütün yaprakların aynı derinlikte olmasının ikili ağaca çevrilmiş yazımıdır. Genel kırmızı-siyah tanımı siyah bir düğümün iki kırmızı çocuğuna da izin verir; bu, üç anahtarlı bir 4-düğümüdür ve genel kırmızı-siyah ağacın karşılığı 2-3 değil, 2-4 ağacı diye de anılan 2-3-4 ağacıdır (2-3-4 tree).

İki şemadan AVL daha alçak kalır: sınırı 1,44 log₂ n, kırmızı-siyahınki 2 log₂ n. Eklemede ikisi de en çok iki dönüş yapar. Silmede kırmızı-siyah sabit sayıda dönüşle biter, köke kadar sürebilen iş yeniden boyamadır; AVL'de ise dönüşlerin kendisi köke kadar sürebilir. Hangisinin hızlı çalışacağı iş yüküne bağlıdır: Pfaff'ın deneylerinde girdi çoğunlukla rastgele olup arada sıralı parçalar geliyorsa kırmızı-siyah, eklemeler sık sık sıralı ve sonraki erişimler rastgeleyse AVL öne geçti. İkisi de en kötü durumda logaritmiktir.

## Model değişiyor: blok, disk ve B-ağacı

Şimdiye kadarki bütün hesap karmaşıklık makalesindeki RAM modeline dayanıyordu ve o modelin üç varsayımından biri şuydu: bellekteki her hücreye erişim aynı maliyettedir. Veri ana belleğe sığmayıp diskte durduğunda bu varsayım çöker ve hangi yapının önde olduğu tersine döner. Disk veriyi tek tek baytlar hâlinde değil, sabit boyutlu **bloklar (block)** hâlinde okur; bir bayt istesen de örneğin 4.096 baytlık bloğun tamamı gelir. Bu okuma ana belleğe erişmekten mertebelerce pahalıdır: Morin'in ölçtüğü bilgisayarda SSD bile ana bellekten 2.500 kattan fazla yavaştır.

Bu yüzden model değiştirilir. **Dış bellek modelinde (external memory model)** maliyet, yapılan işlem sayısıyla değil, **taşınan blok sayısıyla** ölçülür. Bloğun içindeki hesap, blok taşımanın yanında ihmal edilecek kadar ucuzdur. Model değişince soru da değişir: artık "kaç karşılaştırma yapıyorum?" değil, "kaç blok okuyorum?" diye soruyoruz.

Dengeli ikili ağaç bu ölçüde kötü bir yapıdır. Her düğüm bir anahtar taşır. Düğümler eklendikçe diskin ayrı yerlerine yazıldığından yolun her adımı yeni bir bloğa düşer ve bloğun geri kalanı boşa gider. Bir milyar anahtar tam dengeli bir ikili ağaçta dursa bile yükseklik ⌈log₂(10⁹ + 1)⌉ − 1 = 29, yani seviye sayısı otuzdur (2³⁰ − 1 ≈ 1,07 × 10⁹): tek bir arama otuz blok okuması ister.

Oysa üst üste duran yedi seviye yalnız 127 anahtardır ve anahtar başına 32 baytla 4.096 baytlık tek bloğa sığar. Ağacı böyle parçalara toplayabilseydin otuz seviye beş okumada geçilirdi. Zor olan, bu toplu düzeni ekleme ve silme sürerken korumaktır.

**B-ağacı (B-tree)** bunu yapar: her düğüme bir anahtar değil, bir bloğa sığacak kadar **çok** anahtar koyar. Bir anahtar sayı doğrusunu iki aralığa ayırır, 99 anahtar 100 aralığa; her aralığın bir çocuğu vardır. Anahtarları 20, 40 ve 60 olan bir düğümde 45'i ararken düğümü okur, 45'in 40 ile 60 arasına düştüğünü görür ve yalnız üçüncü çocuğun bloğunu okursun. Bir düğümün kaç çocuğa ayrıldığına **dallanma çarpanı (branching factor)** denir; ikili ağaçta en çok ikidir.

Tanım şöyle verilir: B ≥ 2 bir tam sayı olmak üzere bir B-ağacında bütün yapraklar aynı derinliktedir ve kök dışındaki her iç düğümün en az B, en fazla 2B çocuğu vardır; kökün iki çocuğu da olabilir. k çocuklu düğümde k − 1 anahtar durur; yaprağın çocuğu yoktur, ama kök olmayan her yaprak da en az B − 1, en fazla 2B − 1 anahtar taşır. Üst sınır düğümün bir bloğa sığmasını sağlar. Alt sınır ağacın seyrekleşmesini önler: o olmasa düğümler silmelerle iki çocuğa kadar boşalabilir, ağaç yeniden ikili ağaca benzerdi. Alt sınır sayesinde yükseklik B tabanında logaritmik kalır ve arama, ekleme, silme B tabanında logaritmik sayıda blok taşımasıyla biter.

İki sınır arasındaki pay onarımı ucuzlatır. B = 100 olsun; iki yüz çocuklu bir düğüme iki yüz birincisi gelince düğüm ikiye bölünür ve ortadaki anahtar ebeveyne çıkar. Kalan 101 ve 100 çocuklu iki düğüm sınırların içindedir. Silmede alt sınırın altına düşen düğüm komşusundan anahtar ödünç alır ya da onunla birleşir. 2-3 ağacında gördüğün yukarı büyümenin aynısıdır; B = 2 koyarsan 2-3-4 ağacını elde edersin.

Veritabanı indeksleri neden dengeli ikili ağaç değil de B-ağacı kullanır? İndeks, veritabanının bir satırı anahtarından bulmak için diskte tuttuğu arama yapısıdır; iç düzenini veritabanları makalesine bırakıp okuma sayısına bakalım. Blok, en dolu düğümde iki yüz çocuk alacak kadar büyük olsun, yani B = 100. O zaman kök dışındaki her iç düğümün en az yüz çocuğu, her yaprağın en az 99 anahtarı vardır. Bir milyar anahtar için log₁₀₀(10⁹) = 4,5'tir, yani ağaç en çok beş seviyedir: bir arama beş blok okur. Kontrolü yine en seyrek ağaçla yaparsın. Altı seviyeli bir ağaçta kökün en az iki çocuğu olur, altındaki düğümler de bu alt sınırları sağlar; ağaç en az 2 · 100⁵ − 1, yaklaşık yirmi milyar anahtar ister; bir milyar yetmez. Yüz, alt sınır yerine üst sınır olsaydı (B = 50) düğümler yarı dolu kalabilir, en kötü durum altı okumaya çıkardı.

Dengeli ikili ağaç aynı veri için otuz blok okuyordu. Altı kat fark, taban değişiminden gelir: ikili ağaç her adımda arama alanını ikiye, B-ağacı en az yüze böler. Karşılaştırma sayısında ise böyle bir kazanç yoktur. En dolu düğümde 199 anahtar durur, içlerinde ikili arama en çok 8 karşılaştırma yapar. Beş seviyeli ağaçta kökün her çocuğunun altında en az 100⁴ − 1 anahtar bulunduğundan bir milyar anahtarda kökün en çok on çocuğu olur ve orada 4 karşılaştırma yeter. Toplam 4 + 4 · 8 = 36'ya çıkabilir (kendi hesabım); tam dengeli ikili ağaçta en çok 30'dur. Büyük düğümün bedeli budur ve RAM modelinde iki ağaç da logaritmiktir. Üstelik kök ile çocukları en çok 201 bloktur ve 4.096 baytlık bloklarla 1 MB'tan az yer tutar; ana bellekte bekletilirse diske gerçekte üç kez gidilir. Şekil 3'te yolun kaç kutudan geçtiğine bak: okunan blok sayısı odur.

![Solda dengeli ikili ağaç: yedi düğümün her birinde tek anahtar var; altında her düğümün ayrı bir blok okuması olduğu, bloğun geri kalanının boşa gittiği ve bir milyar anahtar için yaklaşık otuz seviye, otuz blok yazıyor. Sağda B-ağacı: kökte 99 anahtar ve 100 aralık yazıyor. Altında birinci, ikinci ve yüzüncü çocuk var; sırasıyla k₁'den küçük, k₁ ile k₂ arası ve k₉₉'dan büyük anahtarları taşıyorlar. Her düğümün bir blokta durduğu, okunan her bloğun alanı yüze böldüğü ve bir milyar anahtar için en çok beş seviye, beş blok gerektiği belirtiliyor. En altta yüz tabanında on üzeri dokuzun logaritmasının 4,5 olduğu ve dallanma ikiden yüze çıkınca otuz okumanın beşe indiği yazılı](assets/b-agaci-blok.svg "Şekil 3 — Aynı veri, iki yapı: okunan blok sayısı")

Buradan çıkan asıl ders yapının kendisi değil, **modelin seçimidir**. Aynı problem, yani sıralı bir kümede arama, iki farklı maliyet modelinde iki farklı doğru cevap verir. Bir ağaç önerirken önce neyi saydığını yaz: karşılaştırmayı mı, okunan bloğu mu? "Peki veri belleğe sığmazsa?" sorusunun cevabı orada durur.

## Mülakatta nasıl görünür

Dengeli ağaç sorusunu ister yazılı kâğıdında ister doktora sözlüsünde çöz, savunman gereken cümle aynıdır: "Bu ağaç hiçbir girdide zincire dönmez." Önce kuralı yaz ve logaritmik yüksekliği en seyrek ağaçla ispatla. Sonra bir eklemeyi çiz, her düğümün yanına eğimini koy, dönüşü göster ve işi ata başına say. Veri belleğe sığmıyorsa artık blok saydığını açıkça belirt; B-ağacı ancak o cümleden sonra gerekçesini bulur.

Sık yapılan iki hataya dikkat. Birincisi, dengelemenin aramayı hızlandırdığını sanmak: dengeleme aramanın **garantisini** kurar; rastgele sırayla kurulmuş, ortalama davranışı zaten logaritmik olan bir ağacı ancak sabit bir çarpan kadar hızlandırır. İkincisi, B-ağacını "daha çok anahtar tutan ağaç" diye anlatmak: asıl mesele anahtar sayısı değil, düğüm boyutunun blok boyutuna eşitlenmesidir.

### Sırada ne var

Dengeli arama ağacı "bu anahtar burada mı ve komşuları kim?" sorusunu her girdide hızlı cevaplar. Bazı işler ise durmadan tek bir şey ister: "şu anda en küçüğü ver, sonra tekrar en küçüğü ver." Bunun için bütün sırayı korumak gerekir mi? Heap ve öncelik kuyruğu bu soruyla başlıyor.

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 7: Binary Trees II: AVL — dönüşün sabit sayıda işaretçiyi yeniden bağlaması ve dolaşma sırasını koruması; AVL özelliği (eğim −1, 0 veya 1); en seyrek ağaç yinelemesi F(h) = 1 + F(h−1) + F(h−2) ≥ 2F(h−2) ve buradan çıkan logaritmik yükseklik; bir veya iki dönüşle yerel onarım; yüksekliğin düğümde saklanıp sabit zamanda güncellenmesi; AVL'nin ilk dengeleme şeması olarak Adelson-Velsky ve Landis (1962) künyesi. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- Morin, P. *Open Data Structures*, 9. bölüm (Red-Black Trees) — kırmızı-siyah ağacın Java Collections Framework'te, C++ standart kütüphanesinin gerçekleştirmelerinde ve Linux çekirdeğinde kullanılması; 9.2'de renk kuralları ve iki kırmızı çocuklu siyah düğümün dört çocuklu bir 2-4 ağacı düğümüne karşılık gelmesi; 9.4'te AVL yüksekliğinin log_φ n ile sınırlanması. [Bağlantı](https://opendatastructures.org/ods-cpp/9_Red_Black_Trees.html)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 3.3 (Balanced Search Trees) — 2-düğümü ve 3-düğümü tanımları; 2-3 ağacının yukarı doğru büyümesi; 3-düğümünün sola yatık kırmızı bağla iki 2-düğümü olarak temsil edilmesi; kırmızı-siyah ağacın yüksekliğinin 2 log₂ n'yi aşmaması. Kaynak, 2-3 ağacındaki arama sınırını yuvarlayarak "en fazla log₂ N" diye verir; metindeki log₂(N + 1) tam değerdir (üç anahtarlı, iki seviyeli ağaçta 2'ye karşı 1,58). Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/33balanced/)
- Demaine, E. & Leiserson, C. *6.046J Introduction to Algorithms*, Lecture 10 ders dökümü — kırmızı-siyah ağaçta eklemenin en çok iki, silmenin sabit sayıda dönüş yapması. MIT OpenCourseWare, Güz 2005. [Bağlantı](https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-sma-5503-fall-2005/2beffab42b00fde947a65139fe436c09_O3hI9FdxFOM.pdf)
- Pfaff, B. *Performance Analysis of BSTs in System Software* (2004) — yirmi ağaç çeşidinin üç deneyle karşılaştırılması; seçimin girdinin sırasına ve sonraki erişim düzenine bağlı çıkması. [Bağlantı](https://benpfaff.org/papers/libavl.pdf)
- Morin, P. *Open Data Structures*, 14. bölüm (External Memory Searching) — dış bellek modeli, 4.096 baytlık blok ve ölçülen erişim süreleri; 14.2 (B-Trees) — B ≥ 2 için B-ağacı tanımı (bütün yapraklar aynı derinlikte, kök dışındaki her iç düğümün en az B en fazla 2B çocuğu, kök olmayan her yaprağın B − 1 ile 2B − 1 arasında anahtarı); bölme, ödünç alma ve birleştirme; B = 2 iken 2-4 ağacı; arama, ekleme, silmenin B tabanında logaritmik sayıda blok taşımasıyla bitmesi (Teorem 14.1). [Bağlantı](https://opendatastructures.org/ods-cpp/14_2_B_Trees.html)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE250 — Data Structures and Algorithms*, katalog tanımı ve ders izlencesi. Katalog tanımı "Search Structures" ve "File organization" başlıklarını içerir. Bölümün yüksek lisans sınavı sayfasının bağladığı izlencede ise (Aralık 2026 itibarıyla taslak) dengeli ağaç başlığı yalnız AVL'dir; kırmızı-siyah ağaç ve B-ağacı adıyla geçmez. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe250/) · [İzlence](https://registration.bogazici.edu.tr/ais/course/1336)
