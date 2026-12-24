---
article_id: article_8f8aabe8-a41a-4f75-b02f-62c8ae0ebf0c
title: "Diziler, Bağlı Listeler, Yığın ve Kuyruk"
slug: diziler-bagli-listeler-yigin-ve-kuyruk
category: data-structures
level: intermediate
reading_order: 10
summary: "Aynı işi dizi de bağlı liste de görür, ama farklı fiyata. Yazı bu fiyatın bellekteki düzenden nasıl çıktığını, dolunca büyüyen bir dizinin sona eklemeyi neden ucuz tuttuğunu ve yığın ile kuyruğun hangi düzenin üstüne kurulduğunu gösterir."
tags:
  - dizi
  - bagli-liste
  - yigin
  - kuyruk
  - amortize-maliyet
content_hash: sha256:bb087f2ff9c9e1bc6a79d62411c1119f7f343df6d5771379fc1a7657e8806ff5
classification_version: 1
classification_batch: 3
revised_at: "2026-12-24"
revision_note: "Amortize maliyetin tanımı düzeldi: söz, boş yapıdan başlayan işlemlerin toplamı içindir. Yığın ve kuyruğu ucuzlatan dar arayüz değil, bellek düzenidir. Sabit silme için düğüm elde olmalıdır."
---
## Arayüz bir söz, temsil bir faturadır

Bir yazıcının sırasını kuruyorsun: işler sona ekleniyor, baştan alınıyor. Bunu bir diziyle de bağlı listeyle de kurabilirsin ve ikisi de işleri doğru sırada verir. Ama yüz bin iş beklerken düz bir dizide baştaki işi almak, kalan 99.999 işi birer hücre öne kaydırır; bağlı listede yalnız "ilk iş hangisi" bilgisi değişir. Bu yüzden her veri yapısına aynı soruyu soracaksın: **bu yapı neyi ucuzlatmak için neyi pahalılaştırıyor?**

Bir veri yapısı tartışmasının iki katmanı vardır: **arayüz (interface)** hangi işlemlerin desteklendiğini söyler, **temsil (representation)** o işlemlerin nasıl gerçekleştirildiğini söyler. "Sona ekle, baştan çıkar" bir arayüzdür; bunu dizi üstünde de bağlı liste üstünde de gerçekleştirebilirsin, ama iki gerçekleştirme aynı sözü farklı fiyata tutar. Ders kitapları yalnız arayüzüyle tanımlanan yapıya **soyut veri tipi (abstract data type, ADT)** der. Yığın ve kuyruk birer soyut veri tipidir; dizi ve bağlı liste onları gerçekleştirmenin iki yoludur.

"Hangi veri yapısını kullanırdın?" sorusunun iyi cevabı bir yapı adıyla başlamaz; hangi işlemlerin sık, hangilerinin seyrek olduğunu saymakla başlar. Fiyat listesi ancak ondan sonra anlam kazanır.

## Dizi: indis bir fonksiyondur

Dışarıdan bakınca **dizi (array)** bir fonksiyondur: 0'dan n − 1'e kadar her indise tam bir eleman karşılık gelir. Ama bağlı listenin de i'inci elemanı vardır, yani aynı fonksiyonu o da verir. Diziyi dizi yapan, elemanın yerini aramadan hesaplayabilmendir.

Hesabı mümkün kılan şey bellek düzenidir. Dizi elemanları bellekte **bitişik (contiguous)** durur ve hepsi aynı boyuttadır. Bu yüzden i'inci elemanın adresi tek bir çarpma ve bir toplamayla bulunur: taban adres artı i çarpı eleman boyutu. Hesabın süresi i'nin büyüklüğüne bağlı değildir; ilk eleman ile milyonuncu eleman aynı fiyata gelir. RAM modelinin "her hücreye erişim aynı maliyettedir" varsayımı burada doğrudan nakde çevrilir ve indisle okuma ile indise yazma sabit zamanlı olur.

Bedeli aynı düzenin kendisidir. Diziye ortadan bir eleman eklemek istersen, arkasındaki bütün elemanları bir hücre sağa kaydırmak zorundasın; başa ekleme en kötü hâldir ve n kaydırma yapar. Sonda boş hücre yoksa önce daha büyük bir yer ayırıp elemanları oraya kopyalarsın. Ortadan silince de açılan boşluğu kapatmak için arkadakiler sola kayar. Yani dizi, konumsal erişimi ucuzlatmak için yapısal değişikliği pahalılaştırır.

Dizi ayrıca programın gördüğü adreslerde tek parça yer ister. Boş yerler küçük parçalara bölünmüşse toplamları yetse de dizi sığmaz. Fiziksel bellekte bitişik olması gerekmez; işletim sistemi o parçayı dağınık yerlerden kurabilir.

Şekil 1'de x5'in adresi tek hesapla çıkar: 1000 + 5 × 4 = 1020. Alttaki listede x3 için böyle bir hesap yoktur; adresi yalnız x2'nin düğümünde yazar.

![Üstte 1000'den 1028'e dörder artan adreslerde yan yana sekiz dolu hücre, x0'dan x7'ye, ve 1032'de boş bir hücre. x5 vurgulu; adresi 1000 + 5 × 4 = 1020 diye hesaplanmış. 4. indise ekleme için x4, x5, x6 ve x7'nin altındaki oklar birer hücre sağa gidiyor. Altta bağlı liste: baş 2040'ı gösteriyor; 2040'taki x0 düğümünde 1360, 1360'taki x1'de 3112, 3112'deki x2'de 1784 yazıyor, 1784'teki x3'ün sonraki alanı boş. Oklar baştan x3'e düğümleri bu sırayla bağlıyor. En altta başa eklemenin üç ataması yazılı](assets/dizi-ve-bagli-liste.svg "Şekil 1 — Bitişik dizi ile dağınık bağlı listenin bellek düzeni")

## Bağlı liste: bitişikliği bırakmak

**Bağlı liste (linked list)**, bitişiklik varsayımını terk eder. Her eleman kendi **düğümünde (node)** saklanır ve düğüm, sıradaki düğümün adresini tutan bir **işaretçi (pointer)** taşır. Yapı, ilk düğümü gösteren tek bir **baş (head)** işaretçisiyle tutulur; son düğümün sonraki alanı boştur (null) ve yürüyüş orada biter.

Kazanç yapısal değişikliktedir. Başa eklemek için elemanı yeni bir düğüme koyar, düğümün sonraki alanına eski başı yazar, en son başı yeni düğüme çevirirsin: üç atama, sabit maliyet. Sırası önemlidir; önce başı değiştirirsen eski listenin adresi kaybolur. Baştan silmek de sabittir. Elindeki düğümün adresini zaten biliyorsan ondan sonraya ekleme de sabittir; kaydırma diye bir şey yoktur, çünkü kaydırılacak bitişik komşu yoktur.

Bedeli erişimdedir. i'inci elemana gitmek için baştan başlayıp i kez ilerlemek zorundasın; indis aritmetiği yoktur, çünkü düğümlerin adresleri arasında hesaplanabilir bir ilişki yoktur. Bu yüzden konumsal erişim doğrusaldır. Sırasız bir listede arama da doğrusaldır, ama dikkat: sırasız bir **dizide** arama da doğrusaldır. Sırasız veride bağlı listenin dizi karşısında kaybettiği şey arama değil, konumsal erişimdir.

Her düğüm için fazladan işaretçi yeri ödersin. Düğümler bellekte dağınıksa baştan sona yürümek de gerçek makinede pahalılaşır: işlemci bir hücreyi okurken komşularını da yakınındaki küçük ve hızlı belleğe, **önbelleğe (cache)** getirir. Dizide sıradaki eleman çoğu zaman orada hazırdır, dağınık düğümde değildir. İki tarama da doğrusaldır; bu fark, RAM modelinin dışarıda bıraktığı sabit çarpandadır ve veri önbelleğe sığmayınca büyür.

Silmenin de bir koşulu var. Tek yönlü listede bir düğümü bağdan çıkarmak için **önceki** düğüme ihtiyacın vardır, çünkü değişecek işaretçi ondadır. Her düğümün hem sonrakini hem öncekini tuttuğu **çift yönlü bağlı liste (doubly linked list)** bunu düğüm başına bir işaretçi daha ödeyerek çözer.

Seçim ölçütü buradan çıkar. Konumla erişiyor ya da baştan sona tarıyorsan diziyi seçersin. Elinde tuttuğun düğümlerin yanına ekliyor, o düğümleri çıkarıyorsan çift yönlü bağlı listeyi. Yalnız uçlarla çalışan bir iş ikinci işaretçiyi gerektirmez; dizi bile yetebilir.

## Dinamik dizi ve amortize maliyet

Dizi sabit zamanlı erişim verir ama boyutu sabittir. Sona ekleme yapabilmek için her seferinde bir hücre daha büyük bir dizi ayırıp bütün elemanları kopyalarsak, n ekleme için 1 + 2 + ⋯ + (n − 1) kopyalama, yani karesel bir maliyet öderiz. Bin eklemede bu 499.500 kopya eder.

**Dinamik dizi (dynamic array)** önden yer ayırır. Artık iki sayı vardır: **kapasite** ayırdığın hücre sayısıdır, n bunların dolu olanı. Dizi dolduğunda kapasiteyi bir artırmak yerine **katlarsın**, tipik olarak ikiye.

Hesabı bir kere elle yapalım. Kapasite 1'den başlasın ve her dolduğunda ikiye katlansın. Bin kez sona ekleme yaparsan büyütmeler kapasite 1, 2, 4, …, 512 iken olur ve kopyalanan toplam eleman sayısı 1 + 2 + 4 + ⋯ + 512 = 1.023'tür. Bin eklemenin toplam maliyeti bin yazma adımı artı 1.023 kopyalama adımıdır, yani işlem başına üç adımın altında.

Aynı sınır her n için geçerlidir. Dizi ancak doluyken büyür, bu yüzden son kopya en çok n − 1 eleman taşır. Ondan önceki kopyaların toplamı da son kopyadan küçüktür: 1 + 2 + 4 + 8, 16'dan bir eksiktir. İkisi birlikte 2n'in altında kalır.

Toplamı tutan bir denge vardır. Her kopya öncekinin iki katıdır, ama iki kopya arasına sığan ekleme sayısı da iki katına çıkar. Kapasite 512'den 1.024'e geçince 512 yeni eleman sığar; sıradaki kopya 1.024 eleman taşır. Yeni eleman başına iki kopya düşer, bir de kendi yazması: üç adım.

Bunu sağlayan ikinin kendisi değil, büyümenin o anki boyla orantılı olmasıdır. Her dolduğunda yarısı kadar büyütürsen işlem başına pay dört adım dolayında durur. Her dolduğunda sabit yüz hücre eklersen durmaz: yüz bin eklemede işlem başına yaklaşık beş yüz kopya düşer, bir milyonda beş bin.

Şekil 2 ilk on yedi eklemeyi gösteriyor. On altıncıda ortalama 31/16 ≈ 1,94'tür, çünkü dizi yeni dolmuş, on altı elemanlık kopya henüz yapılmamıştır. On yedinci ekleme on altı kopyalama tetikleyince ortalama 48/17 ≈ 2,82'ye çıkar, ama hiçbir n için üçe ulaşmaz.

![On yedi sona eklemenin tek tek maliyetini gösteren çubuklar. 2., 3., 5., 9. ve 17. eklemelerin çubukları yüksek: 2, 3, 5, 9 ve 17 adım; ötekiler birer adım. Yüksek çubukların arası giderek açılıyor. 3 adım yüksekliğindeki kesikli yatay çizginin üstünde "işlem başına sınır: 3 adım" yazıyor. Alttaki kutuda iki ortalama var: ilk 16 ekleme 31 adım, ortalama 1,94; ilk 17 ekleme 48 adım, ortalama 2,82. Kutunun son satırı, kopyaların toplamı hep 2n'den az olduğu için ortalamanın 3'e ulaşmadığını söylüyor](assets/amortize-buyutme.svg "Şekil 2 — Dinamik dizi büyütmesinde tek işlem maliyeti ile amortize maliyet")

Buna **amortize (amortized)** sabit zaman denir. Boş bir yapıdan başla ve art arda k işlem yap. Hangi sırayla yaparsan yap toplam maliyet en fazla k · T(n) ise işlemin amortize maliyeti T(n)'dir; n, yapının bu sırada ulaştığı en büyük boydur. Garanti tek işleme değil, hepsinin toplamına verilir. Boş yapıdan başlama koşulu da bundandır: eline on altı hücresi dolu bir dizi verilirse ilk ekleme tek başına 17 adım sürer. O kopyanın karşılığını, diziyi dolduran ucuz eklemeler önceden ödemişti.

Toplam süreye bakıyorsan bu söz yeter. Her işlemin tek tek kısa sürmesi gerekiyorsa yetmez: yukarıdaki dizide 1.025. ekleme tek başına 1.024 kopya yapar, bir milyon elemanlık dolu bir dizide bu bir milyon kopyadır. Ses çalan bir programda böyle bir ekleme sesi kesebilir; orada kapasiteyi baştan ayırırsın.

**Amortize maliyet ile ortalama durum aynı şey değildir.** Ortalama durum bir **olasılık dağılımı** varsayar: girdiler şu dağılımdan gelirse beklenen maliyet budur. Amortize maliyet hiçbir olasılık varsayımı yapmaz; işlemler en kötü sırayla gelse bile geçerli bir **muhasebe** sonucudur. Şanssız bir kullanıcı ortalamanın dışına düşebilir, ama amortize garantiyi delemez.

Eleman sildikçe diziyi ne zaman küçülteceksin? Doluluk oranı yarıya düştüğü anda yarıya indirirsen, tam sınırda ekleme ve silmeyi dönüşümlü yapan bir kullanıcı her adımda bütün diziyi kopyalatır ve amortize garanti çöker: 8 kapasiteli dolu dizide bir ekleme 8 elemanı kopyalayıp kapasiteyi 16'ya çıkarır, ardından gelen silme doluluğu 8/16'ya, yani tam yarıya indirir ve 8 elemanı kopyalayıp kapasiteyi 8'e düşürür; dizi yine doludur ve sıradaki ekleme aynı kopyalamayı tekrarlar.

Standart çözüm iki eşiği ayırmaktır: eleman sayısı kapasitenin dörtte birine düşünce kapasiteyi yarıya indir. 16 hücrede 4 eleman kaldığında 8 hücreye geçersin ve dizi yarı dolu olur. Buradan yeniden büyümek için 5 ekleme, yeniden küçülmek için 2 silme gerekir. Boy büyüdükçe bu pay da aynı oranda büyür; iki pahalı adımın arasına hep boyla orantılı sayıda ucuz adım girer.

## Yığın ve kuyruk: arayüzü kısıtlamak

Yığın ve kuyruk yeni bir bellek düzeni getirmez; var olan düzenlerin üzerine **kısıtlanmış bir arayüz** koyar. Yığın erişimi tek bir uca, kuyruk iki uca (birinden ekleme, ötekinden alma) indirger. Kısıtın kazancı, sıranın korunmasıdır: yığını kullanan kod ortadan eleman çekemez, düzeni bozamaz. Ucuzluk ise temsilden gelir; aynı dar arayüzü yanlış düzenin üstüne kurarsan işlemler doğrusal kalır.

**Yığın (stack)** son giren ilk çıkar (last in, first out, LIFO) kuralıyla çalışır: yalnızca sona ekler ve yalnızca sondan alırsın. Dinamik dizi üzerinde gerçekleştirildiğinde iki işlem de amortize sabit zamanlıdır, çünkü sonda kaydırılacak kimse yoktur.

Yığın, en son açılan işin önce kapanması gereken yerde lazım olur. `([)]` ifadesinde her parantez türünden bir açılan, bir kapanan var, ama ifade bozuk; saymak bunu yakalamaz. Soldan sağa okurken açılanları yığına koy: önce `(`, sonra `[`. Üçüncü karakter `)` geldiğinde tepede `[` durur, ikisi eşleşmez ve hata orada görülür. İç içe fonksiyon çağrıları da böyledir: son çağrılan önce biter, bu yüzden çağrıların yerel bilgisi bir **çağrı yığınında (call stack)** tutulur. Karmaşıklık makalesinde özyinelemenin bellekte tuttuğu yeri sayarken kastedilen bu yığındı.

Türkçede *yığın* sözcüğü hem *stack* hem de *heap* için kullanılabiliyor; stack için *yığıt* diyenler de var. Bu seride **yığın = stack**'tir; öncelik kuyruğunu gerçekleştiren ağaç yapısının adı **heap** olarak kalır. Program İngilizce yürüdüğü için soruda bu adlarla karşılaşabilirsin; ikisini İngilizcesiyle de ayırt et.

**Kuyruk (queue)** ilk giren ilk çıkar (first in, first out, FIFO) kuralıyla çalışır: sona ekler, baştan alırsın. Düz bir dizi üzerinde baştan almak kalan bütün elemanları kaydırmak demektir ve doğrusal maliyet doğurur. Python'da bu tuzak hazır bekler: `list`, adına rağmen bir dinamik dizidir; `append` ve sondan `pop` ucuzdur, `pop(0)` ise geri kalan her elemanı kaydırır. Orada kuyruk için `collections.deque` kullanılır.

Kaydırmadan almanın yaygın bir yolu, baş ve son işaretçileri tutulan bağlı listedir. Yeni gelen son düğümün arkasına bağlanır, alma baştan yapılır; ikisi de birkaç atamadır. Tersini kurarsan tek yönlü listede her alma, sondan bir önceki düğümü bulmak için baştan yürür.

Öteki yol **dairesel tampondur (circular buffer)**. Diziyi kaydırmak yerine baş indisini bir ilerletirsin; alma sabit olur, ama önde boşalan hücreler birikir ve son indisi dizinin ucuna dayanır. O hücreleri yeniden kullanmak için ucu başa bağlarsın: `son = (son + 1) mod kapasite`, baş için de aynısı. Dört hücreli bir tampona A, B, C ekle, ikisini al, sonra D ile E'yi ekle. D son hücreye yazılır, son indisi 0'a döner ve E, çoktan alınmış A'nın hücresine girer. Hücrelerde sırayla E, B, C, D durur, ama baş 2'yi gösterdiği için alma sırası C, D, E olur. Baş ile son eşitken tampon boş da dolu da olabilir; ikisini ayırmak için eleman sayısını ayrıca tutarsın.

Boş hücre varken tamponun iki işlemi de sabit zamanlıdır. Dolunca ya yeni elemanı reddedersin ya da diziyi büyütürsün; büyütürsen ekleme amortize sabit olur.

Geliş sırasına göre çalışan bir işletim sistemi zamanlayıcısı, hazır süreçleri böyle bir kuyrukta bekletir. Sırayı öncelik belirliyorsa ilk giren ilk çıkar kuralı yetmez.

**Problem.** Elinde yalnızca yığın var: sona ekleyebiliyor ve sondan alabiliyorsun. Bunlarla ilk giren ilk çıkar davranışı gösteren bir kuyruk kur ve işlem başına maliyeti savun.

**Strateji.** Girişi ve çıkışı ayır: bir yığın yalnızca gelenleri toplasın, diğeri yalnızca gidenleri versin. Sırayı ters çevirme işini seyrek yap ve sonucunu tekrar tekrar kullan.

**Adımlar.** İki yığın tut, giriş ve çıkış. Kuyruğa ekleme, giriş yığınına eklemektir. Kuyruktan alma, çıkış yığını boş değilse doğrudan ondan almaktır; boşsa önce giriş yığınındaki bütün elemanlar tek tek alınıp çıkış yığınına konur, sonra çıkıştan alınır. İkisi de boşsa kuyruk boştur. Bir yığından alıp diğerine koymak sırayı ters çevirdiği için en eski eleman çıkışın tepesine gelir ve ilk giren ilk çıkar kuralı sağlanır.

**Savunma.** Tek bir alma işlemi doğrusal olabilir, çünkü aktarma girişteki bütün elemanlara dokunur. Ama her eleman hayatı boyunca en fazla dört işlem görür: girişe konur, girişten alınır, çıkışa konur, çıkıştan alınır. Boş başlayan kuyruğa n eleman eklendiyse toplam maliyet 4n'i geçmez; en az n işlem yapıldığına göre işlem başına en çok dört adım düşer, yani maliyet amortize sabittir. Bu, dinamik dizideki muhasebenin aynısıdır.

Aktarmanın tek koşulu, çıkış yığınının boş olmasıdır. Çıkışta hâlâ eski elemanlar varken aktarma yapılırsa daha yeni elemanlar onların üstüne biner ve bir sonraki alma işlemi en eskiyi değil daha yeni bir elemanı verir. Küçük bir izlemeyle: 1 ve 2 eklenir, ilk alma aktarma yapıp 1'i verir ve çıkışta 2 kalır; sonra 3 eklenir. Çıkış boşalmadan aktarma yapılırsa 3 çıkışın tepesine biner ve sıradaki alma 2 yerine 3'ü verir. Yani bu kural bir maliyet ayrıntısı değil, ilk giren ilk çıkar davranışının doğruluk koşuludur.

## Dört yapının maliyet tablosu

Aşağıdaki tabloda maliyetler **en kötü durum** için verilmiştir; dinamik dizinin sondaki iki işlemi amortizedir ve öyle işaretlenmiştir. n saklanan eleman sayısıdır. "Dizi" sütunu, kapasitesi hep n'e eşit tutulan bir diziyi anlatır; orada her ekleme ve silme yeni bir dizi ayırıp kopyalamak demektir. "Yeri bilinen eleman", dizide indisi, listede düğümü elinde olan elemandır.

| İşlem | Dizi | Dinamik dizi | Bağlı liste (baş işaretçili) | Çift yönlü liste (baş ve son işaretçili) |
|---|---|---|---|---|
| indisle erişim | 1 | 1 | n | n |
| sırasız arama | n | n | n | n |
| başa ekleme ve baştan silme | n | n | 1 | 1 |
| sona ekleme | n | 1 (amortize) | n | 1 |
| sondan silme | n | 1 (amortize) | n | 1 |
| yeri bilinen elemandan sonra ekleme | n | n | 1 | 1 |
| yeri bilinen elemanı silme | n | n | n | 1 |
| ek bellek | yok | boş hücreler | düğüm başına bir işaretçi | düğüm başına iki işaretçi |

Büyütmeden hemen sonra dinamik dizinin kapasitesi eleman sayısının en çok iki katıdır. Sildikçe oran artar; dörtte birde küçültüyorsan dört katını, yani boş hücreler 3n'i geçmez. Hiç küçültmüyorsan sınır yoktur.

Yığın ve kuyruk bu tabloda ayrı bir sütun değildir, çünkü ayrı bir temsil değildir: yığın dinamik dizi üstünde amortize sabit, kuyruk baş ve son işaretçili bağlı liste ya da boş hücresi olan dairesel tampon üstünde sabit zamanlı çalışır.

Tablodan çıkan tek cümlelik kural şudur: **dizi konumu, bağlı liste yapıyı ucuzlatır.** Aradığın şey "kaçıncı eleman" ise dizi, "şu düğümün yanına" ise bağlı liste kazanır. Sırasız aramayı hiçbiri ucuzlatmaz. Diziyi sıralı tutarsan ikili arama çalışır, ama bu kez her ekleme kaydırma ister; ikisini birden ucuzlatmak için elemanları başka bir düzende tutmak gerekir.

## Mülakatta nasıl görünür

Bir yapı adı tek başına gerekçe taşımaz; yazılı kâğıtta da doktora sözlüsünde de seçimin nedenini cevabın içinde senin kurman gerekir. Önce ihtiyaç duyulan işlemleri say ve hangisinin sık olduğunu belirt. Sonra yapıyı seç ve seçimi tek bir maliyet hücresine dayandır. Ardından vazgeçtiğin şeyi yaz; yazılıda "neden öteki değil?" diye soran olmayacağı için bunu sen söylemelisin. En sonda ek bellek maliyetini ekle.

"Son yüz işlemi geri alınabilir tutmam gerekiyor" isteğinde geri alma en son işlemi ister; bu yığın davranışıdır. Ama "son yüz" sözü, 101. işlemde en eskisini düşürmeni de ister ve yığın alttan düşüremez. Yüz hücrelik dairesel tamponda yeni işlem en eskisinin üstüne yazılır, geri alma en son yazılandan geriye gider; ikisi de sabit zamanlıdır. Sınır olmasaydı dinamik dizi üstünde bir yığın yeterdi.

"Listenin ortasından sık sık eleman çıkarıyorum ve çıkaracağım elemanın düğümü zaten elimde" isteği çift yönlü bağlı listedir, çünkü orada silme sabit zamanlıdır; aynı işi sırayı koruyarak dizi üstünde yapmak her silmede kaydırma demektir. Elinde düğüm yerine yalnız değer varsa önce onu araman gerekir ve listenin üstünlüğü kalmaz. Sıra önemli değilse dizi de yeter: son elemanı silinenin yerine taşırsın.

Üç şeyi kâğıtta dene. En çok iki yüz işlik bir yazıcı sırası için yapı seç ve gerekçeni yaz; üst sınır belli olduğu için dairesel tampon iyi bir cevaptır. Kapasitesi 1 olan boş bir dinamik diziye yirmi ekleme yapıp kopyaları say; 1 + 2 + 4 + 8 + 16 = 31 bulmalısın. Son olarak n eklemede toplam kopyanın neden 2n'den az kaldığını, son kopyanın boyundan başlayarak ispatla.

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 2: Data Structures — arayüz ile temsil ayrımı; dizi, bağlı liste ve dinamik dizi için işlem başına en kötü durum tablosu; amortize maliyetin tanımı ("k işlem en fazla k·T(n) maliyet çıkarıyorsa işlemin amortize maliyeti T(n)'dir"); sona eklemenin amortize sabit oluşu ve küçültme eşiğinin büyütme eşiğinden ayrılması. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- Microsoft Learn. *Virtual Address Spaces* — ardışık sanal adreslerin fiziksel bellekte dağınık sayfalara karşılık gelebilmesi. [Bağlantı](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/virtual-address-spaces)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 10. bölüm (Elementary Data Structures — diziler, yığınlar, kuyruklar ve bağlı listeler) ve 16. bölüm (Amortized Analysis — dinamik tabloların amortize analizi). MIT Press, 2022. [Bağlantı](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 1.3 (Stacks and Queues — bağlı liste ve boyutlandırılan dizi gerçekleştirmeleri, dörtte bir dolulukta küçültme, dairesel dizide kuyruk, "Queue with two stacks" alıştırması) ve 1.4 (Analysis of Algorithms — boş yapıdan başlayan işlemler için amortize sınır). Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/home/)
- Python Software Foundation. *The Python Tutorial*, Data Structures — listenin başından alma ve başına eklemenin öteki elemanları kaydırdığı için yavaş olması ve kuyruk için `collections.deque`. [Bağlantı](https://docs.python.org/3/tutorial/datastructures.html)
- Python Software Foundation. *Design and History FAQ* — CPython listelerinin bağlı liste değil, değişken uzunlukta dizi olması. [Bağlantı](https://docs.python.org/3/faq/design.html)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *M.Sc. Program* — yazılı bilimsel sınavın ileri konuları arasında "Data Structures and Algorithms" (erişim 23 Aralık 2026). [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE250 — Data Structures and Algorithms* (katalog tanımı "Search Structures" ve "Complexity" başlıklarını içerir). [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe250/)
