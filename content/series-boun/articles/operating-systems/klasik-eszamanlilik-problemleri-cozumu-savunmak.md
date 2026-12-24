---
article_id: article_52ac6ec5-db5f-4042-831a-5cbad0b4901e
title: "Klasik Eşzamanlılık Problemleri: Çözümü Savunmak"
slug: klasik-eszamanlilik-problemleri-cozumu-savunmak
category: operating-systems
level: advanced
reading_order: 30
summary: "Paylaşılan her şeye kilit altında dokunan, hiçbir veriyi bozmayan bir program neden yine de donabilir? Yazı, eşzamanlı bir çözümü savunurken hangi iki sözü verdiğini ve her birini nasıl göstereceğini üç klasik problem üzerinde anlatıyor."
tags:
  - uretici-tuketici
  - okuyucu-yazar
  - yemek-yiyen-filozoflar
  - guvenlik-ve-canlilik
  - kilitlenme
content_hash: sha256:305941865561581df55bd3fc1acf211d89ead8ef52081a3be298bb3471328e4f
classification_version: 1
classification_batch: 9
revised_at: "2026-12-24"
revision_note: "Filozoflarda ters sıranın neden yettiği, açlığın hangi çözümde kaldığı ve kilit tutarak beklemenin ne zaman kilitlediği düzeltildi; kilitlenmenin yokluğu güvenlik özelliği olarak ayrıldı."
---
## Neyi ispatlamaya çalışıyoruz?

Tek hücreli bir tampona bir iş parçacığı veri koyuyor, iki iş parçacığı oradan veri alıyor. Paylaşılan her değişkene kilit altında dokunuluyor; hiçbir öğe kaybolmuyor, hiçbiri iki kez alınmıyor. Program bir süre çalışıyor, sonra üçü de uyuyor ve bir daha kimse uyanmıyor. Demek ki "veri bozulmuyor" demek, bu programın doğru olduğunu göstermeye yetmiyor.

Eşzamanlı bir programın doğruluğu iki ayrı türden özelliğe bölünür. **Güvenlik özelliği (safety property)** "kötü bir şey asla olmaz" der. **Canlılık özelliği (liveness property)** "iyi bir şey eninde sonunda olur" der. Hangisinin bozulduğunu izden anlarsın. Güvenlik ihlalini sonlu bir iz gösterir: iz, kötü şeyin olduğu anda biter. Canlılık ihlalinde böyle tek bir an yoktur; beklenen şeyin bundan sonra hiç gelmeyeceğini göstermen gerekir.

İkisi bu yüzden farklı yollarla ispatlanır. Güvenliği bir **değişmezle** gösterirsin: başta doğrudur, hiçbir adım onu bozmaz, öyleyse kötü duruma hiçbir anda varılmaz. Canlılığı **azalan bir ölçüyle** gösterirsin: bekleyenin önündeki iş azalır ve sonsuza kadar azalamaz. İkinci ispat bir varsayım ister: hazır olan iş parçacığı eninde sonunda çalıştırılır. Buna **adil çizelgeleme (fair scheduling)** denir. Çizelgeleyici birini hiç çalıştırmazsa, yazdığın hiçbir kod ona sıra geleceğini garanti edemez.

Bu ayrım, doğruluk makalesinde kurduğumuz ikilinin genellemesidir. Tek süreçli bir programın **kısmi doğruluğu** bir güvenlik özelliğidir: doğru girdiyle başlayan program yanlış bir cevapla duramaz. Programın **sonlanacağı** iddiası ise bir canlılık özelliğidir. Eşzamanlılıkta karşılıklı dışlama ve "kaybolan artırma yok" güvenliktir. "İsteyen varsa sonunda biri girer" ve "isteyen herkes sonunda girer" canlılıktır; ikincisine **açlıksızlık (starvation freedom)** denir.

**Kilitlenme (deadlock)** iki söze birden dokunur. Bir gruptaki her iş parçacığı, yalnız gruptakilerden birinin yapabileceği bir şeyi bekliyorsa grup kilitlenmiştir. Bu kötü bir durumdur ve ona hiç varılmadığı, öteki güvenlik özellikleri gibi, durumlara bakarak gösterilir. Varılırsa o gruptan kimse bir daha ilerleyemez, yani canlılık da bozulur. Tersi geçerli değildir: kilitlenmenin olmaması, herkese sıra geleceğini göstermez.

Buradaki "güvenlik", bir sistemin saldırıya dayanıklılığı anlamındaki güvenlik değildir; sözcük teknik bir sınıf adıdır ve İngilizce karşılığı *safety*'dir.

Bir çözümü savunmak, iki soruya ayrı ayrı cevap vermek demektir: **hangi kötü şey olamaz** ve **hangi iyi şeyin olacağını, hangi varsayımla garanti edebiliyorum**.

## Üretici-tüketici: sınırlı tampon

Üretici-tüketici (producer-consumer) probleminde bir ya da daha çok **üretici** iş parçacığı veri üretip bir tampona koyar, bir ya da daha çok **tüketici** onları alıp işler. Tampon **sonludur** ve bu yüzden problemin öteki adı **sınırlı tampondur (bounded buffer)**.

Çok iş parçacıklı bir web sunucusunda üretici gelen istekleri bir iş kuyruğuna koyar, tüketiciler onları işler. Kabuğa `grep foo dosya.txt | wc -l` yazdığında da aynı şey olur. `|` işareti (boru, pipe) soldaki programın çıktısını sağdakine girdi yapar ve ikisi eşzamanlı koşar. Aradaki yer çekirdekte tutulan sınırlı bir tampondur: dolunca `grep`, boşalınca `wc` bekler.

Tampon, kuyruk konusunda gördüğümüz **dairesel tampondur (circular buffer)**: sabit boyutlu bir dizi, bir koyma indisi, bir alma indisi; dizinin sonuna gelen indis modülo ile başa döner. İki indis eşitken tampon boş da olabilir, dolu da; bunu ayıran bir doluluk sayacı tutulur. İki bekleme koşulu da o sayaçla yazılır (Şekil 1'in üst kısmı): üretici `sayaç == MAX` iken, tüketici `sayaç == 0` iken bekler.

Doğru çözüme üç denemeyle varalım, sonra aynı işi semaforla kuralım.

**Adım 1: yalnız kilit.** `koy` ve `al` yordamları diziyi, indisleri ve sayacı değiştirir; bu yüzden kritik kesimdir ve kilit gerekir. Tamponu dolu bulan üretici kilidi tutarak beklerse tampon hiç boşalmaz, çünkü tüketici de aynı kilidi ister. Kilidi bırakıp yeniden denerse program doğru çalışır, ama bekleyen iş parçacığı işlemciyi boşuna yakar. İstediğimiz, kilidi bırakıp uyumak ve durum değişince uyandırılmaktır. Koşul değişkeni (condition variable) bunu yapar: `bekle` (wait) kilidi bırakıp çağıranı uyutur, uyanan kilidi geri alarak döner; `bildir` (signal) uyuyanlardan birini uyandırır.

**Adım 2: `if` değil, `while`.** Koşulu `if` ile denetlersen program şu sırada bozulur: bir tüketici tampon boş olduğu için uyur; üretici bir öğe koyup bildirim yapar ve tüketiciyi **hazır** yapar, ama tüketici henüz çalışmaz; araya ikinci bir tüketici girip tek öğeyi alır; ilk tüketici sonunda çalışınca boş tampondan almaya kalkar. Olmaması gereken oldu: bu bir güvenlik ihlalidir ve onu bu sonlu iz gösterir. Sebep, senkronizasyon makalesinde adlandırdığımız Mesa semantiğidir: bildirim yalnız "durum değişmiş olabilir" ipucudur. Düzeltme tek kelimeliktir. `while` ile uyanan, koşulu kilit altında yeniden denetler ve yanlış bulursa yeniden uyur.

**Adım 3: tek koşul değişkeni yetmez.** `while` ile bile, herkes aynı koşul değişkeninde uyuyorsa bildirim **yanlış tarafa** gidebilir. Bir üretici, iki tüketici ve tek hücreli bir tampon (MAX = 1) al. İki tüketici de tamponu boş bulup uyur. Üretici bir öğe koyar ve tüketicilerden birini uyandırır; ikinci öğeye yer olmadığı için kendisi de uyur. Uyanan tüketici öğeyi alır ve bildirir, ama bildirim üretici yerine öteki tüketiciye gider. Öğeyi alan başa döner, tamponu boş görür, uyur. Yeni uyanan da boş görür, uyur. Tampon boş ve **üçü de uykudadır**.

Girişteki program buydu. Hiçbir veri bozulmadı, ama bundan sonra hiçbir şey olmayacak: üçü de ancak içlerinden birinin yapabileceği bir bildirimi bekliyor, yani kilitlendiler. Tek üretici ve tek tüketiciyle bu hata çıkmaz, çünkü bekleyen hep karşı taraftır; iki iş parçacığıyla denenip doğru sanılan kod, üçüncüsü eklenince donabilir.

Çözüm, bildirimi yönlendirmektir. İki koşul değişkeni tutulur: üreticiler `yer_var` üzerinde uyur ve `öğe_var`ı bildirir, tüketiciler `öğe_var` üzerinde uyur ve `yer_var`ı bildirir. Böylece tüketicinin bildirimi yalnız üreticilerin uyuduğu kuyruğa gider:

```
üretici:                       tüketici:
  kilitle(mutex);                kilitle(mutex);
  while (sayaç == MAX)           while (sayaç == 0)
      bekle(yer_var, mutex);         bekle(öğe_var, mutex);
  koy(i);                        x = al();
  bildir(öğe_var);               bildir(yer_var);
  bırak(mutex);                  bırak(mutex);
```

Bu kodu iki soruyla savunalım. **Kötü şey neden olamaz?** Değişmez, 0 ≤ `sayaç` ≤ MAX'tır. `while`dan çıkan iş parçacığı kilidi tutar ve koşulu o anda doğru bulmuştur; kilit onda olduğu için araya kimse giremez. Bu yüzden `koy` yalnız yer varken, `al` yalnız öğe varken çalışır.

**İyi şey neden olur?** Tüketici yalnız sayaç 0 iken uyur ve sayacı 0'dan 1'e çıkaran üretici, uyuyan varsa bir tüketiciyi uyandırır. Demek ki kilit bırakıldığında tamponda öğe varsa tüketicilerin hepsi uyuyor olamaz. Uyanık tüketici gecikirse üretici en çok boş yer sayısı kadar öğe koyabilir; bu sayı her koyuşta bir azalır. Sıfıra indiğinde kilidi alan üretici uyur, ilerleyebilecek tek taraf tüketicidir. Adil çizelgelemede öyleyse sonunda bir tüketici öğeyi alır. Üreticiler için de aynı ispat, boş yer yerine öğe sayısıyla yürür.

Söz burada biter. `bildir`in uyuyanlardan hangisini uyandıracağı belli olmadığı için bir tüketici her seferinde atlanabilir. Bu kod "sonunda biri alır" der, "her tüketici sonunda alır" demez.

**Adım 4: aynı işi semaforla kur, sonra sırayı boz.** Kaynak sayan genel semafor bu problem için icat edilmişti. `boş_yer` MAX ile, `hazır_öğe` 0 ile başlatılan iki genel semafordur. Üçüncüsü, `mutex`, 1 ile başlatılan ikili semafordur. `P` semaforun değerini bir azaltır, değer sıfırsa bekletir; `V` bir artırır.

```
üretici:                       tüketici:
  P(boş_yer);                    P(hazır_öğe);
  P(mutex);                      P(mutex);
  koy(i);                        x = al();
  V(mutex);                      V(mutex);
  V(hazır_öğe);                  V(boş_yer);
```

Burada `while` yoktur, çünkü semafor sayar. Kimse uyumuyorken yapılan `bildir` kaybolur, `V` ise değerde birikir. `hazır_öğe`nin değeri alınmayı bekleyen öğe sayısıdır; `P(hazır_öğe)`den geçen tüketici kendine bir öğe ayırmış olur ve araya giren biri onu kapamaz.

Şimdi tek bir şeyi değiştirelim: kilidi **en dışa** alalım. Üretici önce `P(mutex)` sonra `P(boş_yer)`, tüketici önce `P(mutex)` sonra `P(hazır_öğe)` yapsın; `V(mutex)` de en sona insin. Tüketici kilidi alır, tampon boş olduğu için `hazır_öğe`de bekler ve **kilidi tutmaya devam eder**. Üretici gelir, ilk iş olarak kilidi ister ve bekler. Tüketici üreticinin koyacağı öğeyi, üretici tüketicinin tuttuğu kilidi bekliyor: kilitlendiler. Aynası da mümkündür: tampon doluyken üretici kilidi tutup `boş_yer`i bekler, tüketici kilidi bekler.

Koşul değişkenli kodda da kilit en dıştaydı ve sorun çıkmadı. Fark, uyuyanın kilide ne yaptığındadır. `bekle` uyurken kilidi bırakır. `P(hazır_öğe)` ise kilitten habersizdir; uyuyan, kilidi de yanında götürür. Kural şudur: **beklerken, seni uyandıracak olanın ihtiyaç duyduğu şeyi tutma.** Dijkstra aynı farkı 1965'te, sınırsız tamponlu hâl için okura alıştırma olarak bırakmıştı: üreticideki iki V işleminin sırası önemsizdir, tüketicideki iki P işleminin sırası ise esastır. Nedeni, artırmanın kimseyi bekletmemesi, azaltmanın bekletebilmesidir.

İki sıralamanın erişilebilir durumlarını küçük bir programla taradım. **Erişilebilir durum (reachable state)**, başlangıçtan, iş parçacıklarının adımlarını herhangi bir sırayla atarak varılabilen durumdur. Kilit içteyken 10 durumun hiçbirinde iki taraf birden beklemiyor; kilit en dıştayken 12 durumun ikisi, yukarıdaki iki kilitlenmedir. Modelde bir üretici ve bir tüketici sonsuz döngüde çalışır, MAX = 1'dir, `koy` ve `al` birer adımdır; durum, iki program sayacı ile üç semaforun değeridir. Bütün durumlara bakmak **bu boydaki** program için ispattır. Daha çok iş parçacığı ya da daha büyük tampon için yukarıdaki gibi genel bir gerekçe gerekir.

![Üst yarıda dört hücreli dairesel tampon, MAX = 4 ve sayaç = 2: ilk iki hücre dolu, son ikisi boş; al indisi birinci, koy indisi üçüncü hücrede, kesik ok sondan başa döner. Üretici sayaç == MAX iken, tüketici sayaç == 0 iken bekler. Altta tek koşul değişkeni ve MAX = 1 ile donmanın yedi adımı: T1 uyur; T2 uyur; Ü koyar ve T1'i uyandırır; Ü dolu görüp uyur; T1 alır ama T2'yi uyandırır; T1 boş görüp uyur; T2 boş görüp uyur. Son satırda üçü de uykuda. En altta semaforda kilit en dıştayken: tüketici kilidi tutarak hazır_öğe'yi bekler, üretici kilidi bekler](assets/sinirli-tampon.svg "Şekil 1 — Sınırlı tampon ve onu donduran iki hata")

## Birini mi uyandırmalı, hepsini mi?

Üretici-tüketicide bildirimi doğru tarafa yönlendirmek için ikinci bir koşul değişkeni kullandık. Bazen bu mümkün değildir.

Örnek, çok iş parçacıklı bir bellek ayırıcıdır. Ortak sayaç boştaki bayt sayısını tutar; `ayır(boyut)` yeterli yer yoksa bekler, `serbest_bırak(boyut)` sayacı artırıp bildirim yapar. Boşta hiç yer yokken bir iş parçacığı 100 bayt, bir başkası 10 bayt ister; ikisi de uyur. Üçüncü bir iş parçacığı 50 bayt serbest bırakır ve bildirim yapar. Uyanması gereken, 10 bayt bekleyendir. Ama `bildir` kimin neyi beklediğini bilmez ve 100 bayt bekleyeni uyandırabilir. O, yerin yetmediğini görür ve yeniden uyur. 10 bayt isteyen ise 50 bayt boş dururken uyumayı sürdürür; bir daha bildirim gelmezse hiç uyanmaz.

Burada kuyruğu ikiye bölmek işe yaramaz. Üretici-tüketicide bir kuyruktaki herkes aynı eşiği bekler, hangisi uyanırsa uyansın işini yapabilir. Bellek ayırıcıda bekleme koşulu bir eşik değil bir **parametredir**: 50 bayt, 10 isteyene yeter, 100 isteyene yetmez. Çözüm, bekleyenlerin **hepsini** uyandırmaktır (broadcast). Uyanan herkes koşulunu `while` içinde yeniden denetler; koşulu sağlanmayanlar geri uyur. Bu desene **kapsayıcı koşul (covering condition)** denir.

Hepsini uyandırmak, doğru kişinin uyuyakalmasını önler; veriyi koruyan yine `while`dır. `if` ile yazılmış bir üretici-tüketicide hepsini uyandırmak, tek öğeyi birden çok tüketiciye aldırmaya kalkar. Hepsini uyandırmanın bedeli boşuna uyanmalardır. Programın yalnız hepsini uyandırınca çalışıyorsa ve bekleyenler aynı koşulu bekliyorsa, büyük ihtimalle bildirim yanlış kuyruğa gidiyordur ve sen o hatayı örtüyorsundur.

Bir iş parçacığı, beklediği koşul sağlanmadan da uyanabilir. Buna **sahte uyanma (spurious wakeup)** denir: POSIX'te tek bir bildirim birden çok iş parçacığını uyandırabilir, Java'da iş parçacığı hiç bildirim olmadan uyanabilir. `while` ikisine karşı da korur.

## Okuyucu-yazar: paylaşımı gevşetmek

İkinci problem farklı bir şeyi sınar: karşılıklı dışlama her zaman gerekli midir?

Paylaşılan bir listede iki tür işlem düşün: ekleme yapısını değiştirir, arama yalnız okur. Hiçbir ekleme sürmüyorsa çok sayıda aramanın **aynı anda** yürümesinde bir sakınca yoktur. Bu gözlemi kurala çeviren yapıya **okuyucu-yazar kilidi (reader-writer lock)** denir: aynı anda ya bir yazar vardır ya da istediğin kadar okuyucu.

Semaforlarla kurulumu tek bir numaraya dayanır: ilk okuyucu kapıyı bütün okuyucular adına tutar, son okuyucu bırakır. `yazma_kilidi` ve `kilit`, 1 ile başlayan iki semafordur; `kilit` yalnız `okuyucu_sayısı`nı korur.

```
okuyucu:                       yazar:
  P(kilit);                      P(yazma_kilidi);
  okuyucu_sayısı += 1;           yaz();
  if (okuyucu_sayısı == 1)       V(yazma_kilidi);
      P(yazma_kilidi);
  V(kilit);
  oku();
  P(kilit);
  okuyucu_sayısı -= 1;
  if (okuyucu_sayısı == 0)
      V(yazma_kilidi);
  V(kilit);
```

İlk okuyucu, `yazma_kilidi`ni beklerken `kilit`i bırakmaz. Bıraksaydı ikinci okuyucu sayacı 2 yapar, `yazma_kilidi`ne hiç bakmadan geçer ve yazar içerideyken okumaya başlardı. Tutarak beklemek burada kilitlenme üretmez, çünkü okuyucuyu uyandıracak olan içerideki yazardır ve yazar çıkarken `kilit`e dokunmaz. Üretici-tüketicideki kural aynen geçerlidir.

`yazma_kilidi`, adına rağmen bir semafor olmak zorundadır. Onu ilk okuyucu alır, son okuyucu bırakır; ikisi ayrı iş parçacıkları olabilir. Sıradan bir kilidi ise yalnız onu alan bırakabilir.

Güvenlik iki parçadır: yazar içerideyken ne bir okuyucu ne de ikinci bir yazar girer. Değişmez şudur: `yazma_kilidi` her an ya boştadır, ya tek bir yazarındır, ya da içerideki okuyucu grubunundur.

Canlılık tarafında ise açık bir kusur vardır: **okuyucular yazarı aç bırakabilir (starvation).** Biri çıkmadan ötekinin girdiği bir okuyucu akışında sayaç sıfıra hiç inmez ve bekleyen yazar hiç giremez. Bu kilitlenme değildir. Okumalar sürer, veri de sağlamdır; yalnız yazara sıra gelmez.

Kusuru bir semafor daha giderir. 1 ile başlayan bir `turnike` ekle. Yazar önce `P(turnike)`, sonra `P(yazma_kilidi)` yapar; yazınca ikisini de bırakır. Okuyucu ise her şeyden önce `P(turnike); V(turnike)` yapar, yani turnikeden geçer ve onu tutmaz. Şimdi yazarın gireceğini ispatlayabilirsin. Yazar turnikeyi tutarken yeni okuyucu geçemez. Turnikeyi geçmiş ama henüz çıkmamış okuyucuların sayısı azalan ölçüdür: artamaz, her çıkışta bir azalır. En geç sıfıra indiğinde `yazma_kilidi` yazara kalır. İspat üç şeye yaslanır: her okuma biter, çizelgeleyici adildir ve semafor aynı bekleyeni hep atlamaz. Bunun yerine yazarlara her zaman öncelik verirsen kusur yer değiştirir; arkası kesilmeyen yazarlar okuyucuları aç bırakır.

Okuyucu-yazar kilidi sıradan bir kilitten daha yavaş da kalabilir. Turnikesiz hâlinde bile her okuma en az dört semafor işlemi yapar, sıradan kilitte iki. Okunan iş kısaysa birlikte okumanın kazancı bu farkı karşılamayabilir; önce sıradan kilidi ölç.

## Yemek yiyen filozoflar: döngüyü kırmak

Üçüncü problem (dining philosophers) Dijkstra'ya aittir. Beş filozof yuvarlak bir masada oturur; her komşu çiftin arasında bir çatal vardır, yani toplam beş çatal. Filozofların hayatı düşünmek ile yemek arasında gider gelir; yemek için **iki çatal** gerekir, solundaki ve sağındaki. Pi'nin solundaki çatala i, sağındakine i + 1 diyelim; P4'ün sağındaki çatal 0'dır. Görev, çatal alma ve bırakma yordamlarını kilitlenme olmadan, kimse aç kalmadan ve eşzamanlılığı mümkün olduğunca yüksek tutarak yazmaktır.

En doğal deneme her çatala bir ikili semafor koymak ve önce solu, sonra sağı almaktır. Bu çözüm basit **ve bozuktur**: beşi de acıkıp her biri, sağdakine uzanmadan önce solundakini kaparsa grup sonsuza kadar donar. Dijkstra bu duruma **ölümcül kucaklaşma (deadly embrace)** adını vermişti; bugünkü adı kilitlenmedir. Bu sıra seyrek denk gelir. Bu çözümü Python'da, kişi başı 2.000 öğünle denedim: varsayılan ayarla 60 koşunun hiçbiri donmadı. İş parçacıkları arasındaki geçiş aralığını 500'de birine indirince aynı kod 60 koşunun 53'ünde dondu; bu sayı her denemede değişir. Sorunsuz biten bir deneme bu yüzden savunma sayılmaz.

Donmanın nedenini görmek için bekleyen her filozoftan, beklediği çatalı tutana bir ok çiz. Buna **beklenenler grafı (wait-for graph)** denir. Donmuş masada her ok, kendisi de bekleyen birine varır. P0, P1'in tuttuğu ortak çatalı bekliyor olsun. P1'in beklediği çatal o zaman öteki yanındadır ve onu P2 tutar. Zincir geri dönemez, hep aynı yönde ilerler ve ancak masanın çevresini dolanınca bir **döngü** olarak kapanır. Demek ki masa yalnız **beşi de birer çatal tutarken** donar (Şekil 2, sol).

Şimdi filozoflardan yalnız biri, diyelim P4, çatalları **ters sırada** alsın: önce 0, sonra 4. P0'ın ilk istediği çatal da 0'dır. Biri alır, öteki eli boş bekler. Beşi birden çatal tutamadığı için döngü kapanamaz. En kötü anda ilk dördü birer çatal tutar ve P4 bekler; o zaman 4 numaralı çatal boştadır, P3 onu alıp yer ve kalkınca P2'nin önünü açar (Şekil 2, sağ).

Beş filozofun bütün erişilebilir durumlarını tarayınca aynı sonuç çıkıyor. Modelde her filozof üç durumdan birindedir: düşünüyor ya da ilk çatalını bekliyor, ilk çatalını tutup ikincisini bekliyor, yiyor; yedikten sonra iki çatalı birlikte bırakır. Herkes önce solunu alırsa **82 erişilebilir durum** vardır ve biri donmuş masadır. P4 ters sıradaysa erişilebilir **70 durumun hiçbirinde** tıkanma yoktur. Tarama açlığa bakmaz, çünkü model düşünen ile ilk çatalını bekleyeni ayırmaz.

![Yan yana iki masa; P0'dan P4'e beş filozof saat yönünde dizili, oklar bekleyenden çatalı tutana gidiyor. Solda herkes önce solunu alır: P0'dan P1'e, P1'den P2'ye, P2'den P3'e, P3'ten P4'e ve P4'ten P0'a beş ok döngüyü kapatır; her biri solunu tutar, sağını bekler. Altında: 82 durumun biri kilitlenme. Sağda vurgulu P4 önce sağını alır: eli boştur ve 0 numaralı çatal için P0'ı bekler. P0'dan P3'e oklar aynıdır, ama P3'ten ok çıkmaz; P3 ile P4 arasındaki 4 numaralı çatal boştadır, P3 onu alıp yer. Altında: 70 durumun hiçbirinde kilitlenme yok](assets/filozoflar-dongusu.svg "Şekil 2 — Biri ters sıradaysa beşi birden çatal tutamaz, bekleme döngüsü kapanamaz")

Başka bir çözüm önerisini de aynı soruyla sınarsın: beşi birden birer çatal tutabiliyor mu? Masaya aynı anda en çok dört kişi oturursa tutamaz; dördü de birer çatal kapsa bile beşinci çatal boştadır ve komşusu onu alıp yer. İki çatal **tek bir bölünmez işlemle** alınırsa da tutamaz, çünkü kimse tek çatalla beklemez.

Dijkstra'nın 1971'de verdiği çözüm bu son yoldadır. Her filozofun bir durumu (düşünüyor / **aç** / yiyor) ve bir özel semaforu vardır; durumları tek bir `mutex` korur. Acıkan filozof "aç" yazar. İki komşusu da yemiyorsa "yiyor" olur, yoksa `mutex`i bırakıp kendi semaforunda, çatal tutmadan uyur. Kalkan filozof iki komşusunu sınar ve yiyebilecek olanı uyandırır. Kimse çatal tutarak beklemediği için kilitlenme olmaz. Ama açlık olabilir: soldaki kalkmadan sağdaki, sağdaki kalkmadan soldaki oturursa ortadaki filozofun iki çatalı hiç birlikte boşalmaz. Dijkstra bunu kendisi de yazar ve düzeltmek için "çok aç" gibi bir ara durum gerektiğini söyler.

Ters sıra bu kusuru taşımaz. Filozof aldığı ilk çatalı bırakmaz ve her çatalın tek bir rakibi vardır. Semafor, bırakılan çatalı bekleyene veriyorsa kimse aç kalmaz; araya girilebiliyorsa hızlı bir komşu çatalı hep önce kapabilir. Bedelini üçüncü hedefte öder. Beş çatal ve yiyen başına iki çatalla aynı anda en çok **iki** kişi yiyebilir, ama ters sırada beşi de açken tek kişinin yediği bir an vardır: P2 yer, P0 ile P1 birer çatal tutup bekler, P3 ile P4 eli boş bekler, 4 numaralı çatal boş durur. Dijkstra'nın çözümünde böyle bir anda iki kişi yer.

Kilitlenme ile açlık bu yüzden ayrı hesaplardır. Kilitlenmede birbirini bekleyenlerin hiçbiri bir daha ilerleyemez. Açlıkta bekleyenin önü açılabilir, ama sıra her seferinde başkasına gider. Açlıksızlık kilitlenmesizliği de içerir, ama kilitlenmesizliği sağlamak açlıksızlığı sağlamaz.

## Üç problem, tek tablo

| Problem | Güvenlik özelliği | İstenen ilerleme | Anlatılan çözüm veriyor mu? |
|---|---|---|---|
| Üretici-tüketici, iki koşul değişkeni | Dolu tampona koyma, boş tampondan alma yok; herkesin uyuduğu durum yok | Öğe varken biri alır, yer varken biri koyar; ayrıca herkese sıra gelir | İlki evet. İkincisi hayır: `bildir` hep aynı kişiyi atlayabilir |
| Okuyucu-yazar | Yazar içerideyken başka kimse yok | Yazar sonunda girer | Turnikesiz hayır, turnikeyle evet |
| Filozoflar, ters sıra | İki komşu aynı anda yemez; masa donmaz | Aç olan sonunda yer | Bırakılan çatal bekleyene veriliyorsa evet |

Son sütundaki her "evet", hazır olan iş parçacığının eninde sonunda çalıştırıldığını, semaforlu satırlarda ayrıca aynı bekleyenin hep atlanmadığını varsayar.

**Her söz tek başına bedavadır.** Hiç kimseyi hiçbir yere sokmayan bir çözüm bütün güvenlik özelliklerini sağlar ve hiçbir işe yaramaz. Kilitleri ve beklemeleri silen bir çözüm de kimseyi bekletmez, ama veriyi bozar. Zor olan ikisini aynı programda tutmaktır.

## Mülakatta nasıl görünür

Bu konuyu bildiğini tek bir iş gösterir: kodda küçük bir değişiklik yapıldığında hangi sözün bozulduğunu bulmak. Bozulan söz için bir iz, korunan söz için bir gerekçe yazarsın. Aşağıdaki üç değişikliği önce kendin dene.

**Semaforlu çözümde yalnız tüketicinin iki P'si yer değiştirsin.** Güvenlik korunur, ilerleme bozulur. Tampon boşken tüketici `mutex`i alır ve `hazır_öğe`de bekler; üretici `boş_yer`den geçer, `mutex`te kalır. Kilit en dıştayken görülen iki kilitlenmeden yalnız biri kalmıştır. Dolu tamponda üretici `mutex`e varmadan `boş_yer`de bekler, tüketicinin önü açıktır.

**Tek koşul değişkeni kalsın, `while` dursun, ama her `bildir` hepsini uyandırsın.** İki söz de tutulur. `while` boş tampondan almayı engeller. Her koyma ve alma herkesi uyandırdığı için ilerleyebilecek biri uyuyakalmaz. Bedeli boşuna uyanmalardır.

**Çift numaralı filozoflar önce solunu, tek numaralılar önce sağını alsın.** Kilitlenme olmaz. Donmak için beşi de birer çatal tutmalı, yani beşinin ilk istediği çatal farklı olmalıdır. Oysa P1 ile P2'nin ilk istediği çatal aynıdır: 2 numara. Aynı gerekçe genelleşir: masada hem önce solunu hem önce sağını alan en az birer kişi varsa, yan yana iki filozof ilk olarak aynı çatala uzanır.

### Sırada ne var

Masada neden, ilk istenen çatalın iki komşuda ortak olmasıydı. Kaynaklar ve alınma sıraları değişince kilitlenmenin hangi koşullarda doğduğunu ve nasıl önlendiğini kilitlenme makalesi kuruyor.

## Kaynakça

- Lamport, L. *Proving the Correctness of Multiprocess Programs*, IEEE Transactions on Software Engineering, cilt SE-3, sayı 2, Mart 1977, s. 125–143. Güvenlik ve canlılık özelliklerinin tanımı ve ayrı tekniklerle ispatlanması; tek süreçli programda kısmi doğruluğun güvenlik, sonlanmanın canlılık örneği olması; üretici ile tüketicinin hiç durmadığının (gönderilen ve alınan ileti sayısı sınırsız büyür) canlılık özelliği olarak ispatlanması. [Bağlantı](https://lamport.azurewebsites.net/pubs/proving.pdf)
- Alpern, B. & Schneider, F. B. *Defining Liveness*, Information Processing Letters, cilt 21, 1985, s. 181–185. Güvenlik ispatının değişmezliğe, canlılık ispatının iyi sıralamaya (azalan ölçüye) dayanması; kilitlenmesizliğin güvenlik, açlıksızlığın canlılık örnekleri arasında sayılması. [Bağlantı](https://www.cs.cornell.edu/fbs/publications/DefLiveness.pdf)
- Owicki, S. & Lamport, L. *Proving Liveness Properties of Concurrent Programs*, ACM Transactions on Programming Languages and Systems, cilt 4, sayı 3, Temmuz 1982, s. 455–495. Canlılık ispatında adil çizelgeleme varsayımının yeri; canlılık ispatından önce genellikle güvenlik özelliklerinin ispatlanması; kilitlenmenin yokluğunun, kötü bir duruma varılmaması olduğu için güvenlik sayılması. [Bağlantı](https://lamport.azurewebsites.net/pubs/liveness.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 30: Condition Variables, sürüm 1.10. Web sunucusu ve `grep | wc` örnekleri; `if` hatası, tek koşul değişkeninin üç iş parçacığını birden uyutması ve iki koşul değişkenine geçiş; 100, 10 ve 50 baytlık bellek ayırıcı örneğiyle kapsayıcı koşul; genel semaforun bu problem için icat edilmesi. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf)
- Dijkstra, E. W. *Cooperating Sequential Processes* (EWD 123), Technological University Eindhoven, 1965. Üretici-tüketicinin semaforlarla çözümü: §4.1'de sınırsız tampon ve V ile P sıraları üzerine okura bırakılan iki alıştırma, §4.3'te üçüncü semaforla sınırlı tampon. [Bağlantı](https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html)
- The Open Group. *POSIX.1-2024*, `pthread_cond_signal`. Bildirimin bekleyenlerden en az birini uyandırması ve sahte uyanma. [Bağlantı](https://pubs.opengroup.org/onlinepubs/9799919799/functions/pthread_cond_signal.html)
- Oracle. *Java SE 21 API*, `java.lang.Object`, `wait`. Bildirim olmadan uyanma ve koşulun döngüde denetlenmesi. [Bağlantı](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 31: Semaphores, sürüm 1.10. Sınırlı tamponda kilit en dıştayken doğan kilitlenme; okuyucu-yazar kilidinin kurulumu, yazarı aç bırakabilmesi ve ek yükü; filozoflarda tek kişinin sırasını ters çevirme. Kitap bu son çözümü Dijkstra'ya bağlar; Dijkstra'nın 1971 metnindeki çözüm ise durum değişkenli olandır. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf)
- The Open Group. *POSIX.1-2024*, `pthread_mutex_lock`. Kilidi, onu almamış bir iş parçacığının bırakmasının hata ya da tanımsız davranış olması. [Bağlantı](https://pubs.opengroup.org/onlinepubs/9799919799/functions/pthread_mutex_lock.html)
- Downey, A. B. *The Little Book of Semaphores*, sürüm 2.2.2, 2016. §4.3.5'te turnikeli okuyucu-yazar çözümü, §4.3.7'de yazar öncelikli çözüm; §4.5.4'te en az bir solak ve bir sağlak bulunan masada kilitlenmenin ve açlığın olanaksız olması. [Bağlantı](https://greenteapress.com/semaphores/LittleBookOfSemaphores.pdf)
- Dijkstra, E. W. *Hierarchical Ordering of Sequential Processes* (EWD 310; Acta Informatica 1, 1971). Filozoflar probleminin özgün kuruluşu; önce solu sonra sağı alan çözümün reddi; iki çatalı tek işlemde alma seçeneği; durum değişkenli çözüm, açlığa açık kalması ve "çok aç" durumuyla düzeltilebilmesi. [Bağlantı](https://www.cs.utexas.edu/~EWD/transcriptions/EWD03xx/EWD310.html)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts*. Konunun ders kitabındaki yeri dokuzuncu baskıda 5.6–5.8 (Semaphores, Classic Problems of Synchronization, Monitors), onuncu baskıda 7.1'dir. Canlılık onuncu baskıda 6.8'de ayrı bir başlıktır; dokuzuncu baskının içindekiler tablosunda böyle bir başlık yoktur. [Dokuzuncu baskı](https://www.os-book.com/OS9/toc-dir/toc.pdf), [onuncu baskı](https://www.os-book.com/OS10/toc-dir/toc.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE322 — Operating Systems*. Ders tanımındaki "process synchronization, critical section problem" konuları; erişim 23 Aralık 2026. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe322/)
