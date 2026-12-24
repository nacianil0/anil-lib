---
article_id: article_fe3deee8-df80-4e54-be55-cc8ad74ac9b2
title: "CPU Zamanlama: Ölçütler, Kurallar ve Geri Besleme"
slug: cpu-zamanlama-olcutler-kurallar-ve-geri-besleme
category: operating-systems
level: advanced
reading_order: 28
summary: "Hazırda beş süreç, tek işlemci: sıra kimde? Aynı küçük iş kümesini farklı kurallarla sıralayıp her kuralın hangi ölçütte kazandığını, hangisinde kaybettiğini ve işlerin süresini bilmeyen bir çekirdeğin kararını neye dayandırdığını gösteriyor."
tags:
  - cpu-zamanlama
  - donus-suresi
  - tepki-suresi
  - round-robin
  - geri-besleme-kuyrugu
content_hash: sha256:6d84792e88430bf438b090240a66ae29ee68db8b31792e93476b4fb5d9dc380e
classification_version: 1
classification_batch: 9
revised_at: "2026-12-24"
revision_note: "Round-robin dönüş süresini her zaman bozmaz: 100/10/10'da FCFS'ten iyidir. Etkileşimli işi üst kuyrukta tutan, öncelik yükseltmesidir. Sıralı listede pahalı olan, işi geri koymaktır."
---
## Hazır kümesinden hangisi?

Hazır kümesinde beş süreç varken zamanlayıcı kesmesi geliyor, çekirdek denetimi geri alıyor — sonra? Beşinden **hangisini** çalıştıracak?

Kararı veren bileşenin adı **çizelgeleyici (scheduler)**, verdiği karara götüren kurala da **çizelgeleme ilkesi (scheduling policy)** denir. Bağlam anahtarı bir **düzenektir**: bir işten ötekine nasıl geçileceğini bilir. Hangisine geçileceğini ve onun ne kadar çalışacağını ise **ilke** söyler. (Zamanlama ile çizelgeleme aynı işin, *scheduling*'in iki Türkçe adıdır. Zamanlayıcı ise belirli aralıkla kesme üreten saattir.)

Bellekte hazır bekleyenlerden birini seçen bu karara **kısa vadeli zamanlama (short-term scheduling)** denir ve milisaniyeler içinde yinelenir. Hangi işin belleğe alınacağı (uzun vadeli, *long-term*) ve bellek sıkışınca hangisinin bir süre diske çıkarılacağı (orta vadeli, *medium-term*) ayrı kararlardır; burada konu yalnız birincisi.

## Ölçütü tanımlamadan karşılaştırma yapılamaz

Çizelgeleme literatürü, çalıştırılacak birime **iş (job)** der; bir süreç ya da bir iş parçacığı olabilir. Sistemdeki işlerin toplamına **iş yükü (workload)** denir ve bir ilkeyi savunmadan önce iş yükü hakkında ne varsaydığını söylemek zorundasın. Klasik anlatım beş varsayımla başlar ve hepsini tek tek gevşetir: (1) bütün işler aynı süre çalışır, (2) hepsi aynı anda gelir, (3) başlayan iş bitene kadar çalışır, (4) işler yalnızca işlemci kullanır, (5) her işin süresi önceden bilinir. Altıncısını da ekleyelim: tek işlemci vardır. Hiçbiri gerçekçi değildir; öğretici olan, her birini gevşettiğimizde hangi kuralın çöktüğüdür.

Kuralları iki ölçütle karşılaştıracağız. **Dönüş süresi (turnaround time)**, işin tamamlandığı an ile sisteme geldiği an arasındaki farktır:

T_dönüş = T_tamamlanma − T_geliş

**Tepki süresi (response time)** ise işin sisteme gelişi ile **ilk kez** çalıştırılışı arasındaki farktır:

T_tepki = T_ilk_çalışma − T_geliş

Birincisi bir toplu iş ölçütüdür: işin bitmesini bekleyen biri vardır. İkincisi bir etkileşim ölçütüdür: terminalde oturmuş, tuşa bastıktan sonra ekranda bir şey görmeyi bekleyen biri vardır. Tanım, işin çalışır çalışmaz ilk cevabını verdiğini varsayar.

Ders kitapları bir ölçüt daha kullanır. **Bekleme süresi (waiting time)**, işin hazır olduğu hâlde çalışamadığı toplam zamandır; giriş/çıkış yapmayan bir işte dönüş süresinden işin kendi süresini çıkarınca kalır. İşlerin kendi süreleri sıraya bağlı olmadığı için ortalama dönüşü en küçülten sıra ortalama beklemeyi de en küçültür. Bekleme ile tepki ise karışmasın: yarıda kesilen bir iş hemen başlamış, sonra uzun süre kenarda kalmış olabilir. Bir de **adalet (fairness)** vardır, yani işlemcinin işler arasında dengeli bölünmesi; başarımla sık sık çatışır.

Bu, karmaşıklık makalesindeki "n nedir?" disiplininin işletim sistemi karşılığıdır. Orada maliyeti nereden saydığını söylemeden karmaşıklık iddiası kuramıyordun; burada hangi ölçütü optimize ettiğini söylemeden "bu çizelgeleyici daha iyidir" diyemezsin.

## FCFS ve konvoy etkisi

En basit kural, kuyruğa ilk gireni ilk çalıştırmaktır: **FIFO** ya da **FCFS (First Come, First Served)**. Uygulaması iki satırdır ve eşit uzunluktaki işlerde iyi çalışır.

Birinci varsayımı bırakınca kırılır ve bunun için tek bir küçük girdi yeter. A işi 100 birim, B ve C onar birim sürsün ve üçü de t = 0'da gelsin; FCFS onları geliş sırasıyla çalıştırsın. Tamamlanma anları 100, 110 ve 120'dir, dolayısıyla ortalama dönüş süresi (100 + 110 + 120) / 3 = **110**'dur. Aynı üç işi kısa olanlardan başlayarak çalıştırsaydın tamamlanma anları 10, 20 ve 120 olacak, ortalama **50**'ye düşecekti. Aradaki fark iki kattan fazladır ve tek nedeni sıralamadır.

Bu tuzağın adı **konvoy etkisidir (convoy effect)**: kısa işler, kaynağı uzun süre tutan bir işin arkasında birikir. Marketteki tek kasa kuyruğunda önündeki kişinin üç dolu sepetle beklediğini gördüğündeki his budur.

## En kısa iş önce ve önkesmenin gerekliliği

Kural açık: kısa işi öne al. Bunun adı **SJF (Shortest Job First)**, yani en kısa iş önce kuralıdır ve yukarıdaki iş yükünde ortalama dönüş süresini 110'dan 50'ye indirir.

FCFS'i kıran girdi bir satırdı: önce uzun, sonra kısa. SJF'yi aynı yolla kırmayı dene; işler birlikte geliyorsa kıramazsın. Kısadan uzuna dizilmemiş her sırada, bir yerde uzun bir iş kısa bir işin hemen önünde durur. İkisinin yerini değiştir. Kısa iş, uzunun süresi kadar erken biter; uzun iş, kısanın süresi kadar geç biter; ötekilerin bitişi değişmez. Toplam küçülür. Öyleyse kısadan uzuna dizilmemiş hiçbir sıra en iyi olamaz. Bu, açgözlü algoritmalar makalesindeki değişim argümanıdır.

Şimdi ikinci varsayımı gevşetelim: işler herhangi bir anda gelebilsin. A, t = 0'da gelip 100 birim çalışsın; B ve C, t = 10'da gelip onar birim sürsün. Burada SJF ile kuralın yalın hâlini kastediyoruz ve o **önkesmesizdir (non-preemptive)**: başlayan işi bitirir. A çalışmaya başlamıştır, dolayısıyla B ve C onun bitmesini bekler; ortalama dönüş süresi 103,33 olur. Bu girdide SJF, FCFS ile birebir aynı çizelgeyi üretir — kural değişti ama sonuç değişmedi, çünkü kararın verildiği an geçmişti.

Eksik olan, kuralın kendisi değil, kararı **yeniden verebilme** yetkisidir. Üçüncü varsayımı da gevşetip çalışan bir işi durdurabilirsek kural şuna dönüşür: her yeni iş geldiğinde, kalan süresi en az olanı çalıştır. Adı **STCF (Shortest Time-to-Completion First)**, yani en kısa kalan süre önce kuralıdır ve **önkesmelidir (preemptive)**; ders kitaplarında **SRTF (shortest remaining time first)** ya da önkesmeli SJF diye geçer. Aynı iş yükünde A on birim çalışır, B ve C araya girip biter, sonra A kalan doksan birimini tamamlar; ortalama dönüş süresi **50**'ye düşer.

![İki panelli zaman çizelgesi. Solda dönüş süresi ölçütü: A t=0'da gelir, 100 birim sürer; B ve C t=10'da gelir, 10'ar birim sürer. FCFS ve SJF aynı çizelgeyi üretir: A, B, C; ortalama dönüş 103,3. Önkesmeli STCF'de A'nın 10 birimini B ve C izler, sonra A'nın kalanı gelir; ortalama dönüş 50. Sağda tepki süresi ölçütü: üç iş t=0'da gelir, her biri 5 birim. SJF: ortalama tepki 5, ortalama dönüş 10. Dilimi 1 birim olan round-robin A B C diye döner: ortalama tepki 1, ortalama dönüş 14. Alt satırlar: eşit işler round-robin'in en kötü hâlidir; birlikte gelen 100/10/10'da FCFS'in 110'unu yaklaşık 60'a indirir](assets/zamanlama-gantt.svg "Şekil 1 — Aynı işler, farklı kurallar: bir ölçütte kazanan kural ötekinde kaybeder")

Önkesme, son iki makalede kurduğumuz iki araç olmadan yapılamaz: işlemciyi geri alan zamanlayıcı kesmesi ve bir işten ötekine geçiren bağlam anahtarı. İşlemcide program varken çizelgeleyici çalışmaz, o yüzden karar anları sayılıdır: çalışan iş biter, giriş/çıkış beklemeye geçer, bir kesmeyle durdurulur ya da bekleyen bir iş hazır olur. Önkesmesiz kural yalnız ilk ikisinde seçer, çünkü işlemci zaten boşalmıştır. Önkesmeli kural öteki ikisinde de seçebilir. Çalışan işi durdurabilmek düzenektir; bu gücü ne zaman kullanacağın ilkenin parçasıdır. SJF ile STCF'yi ayıran da budur.

Modern çizelgeleyicilerin neredeyse hepsi önkesmelidir; işbirliğine dayalı yaklaşımın sonsuz döngüde çöktüğünü işletim sistemi makalesinde görmüştük. Bunun programcıya düşen bir bedeli vardır: kesme, süreçler makalesindeki paylaşılan sayacı artıran üç komutun arasına da düşebilir.

STCF, işler istedikleri anda gelse bile ortalama dönüş için en iyisidir. Hazır bekleyen iki işin bundan sonra alacağı işlemci parçalarını tek havuz say ve havuzu önce kalanı kısa olana ver. O iş, eskiden hangisi önce bitiyorduysa ondan geç bitmez, çünkü önce biten iş o ana kadar havuzdan en az kısanın kalanı kadar parça almıştır. Öteki de havuzun sonunda, yani en geç eski son bitişte tamamlanır. Demek ki bu değişim toplamı büyütmez. Şimdi herhangi bir çizelgeyi al ve değişimi, STCF'den ilk ayrıldığı anda yap: o anda artık STCF'nin seçtiği iş çalışır, ilk ayrılma noktası ileri kayar. Yineleye yineleye çizelge STCF'ye dönüşür ve toplam hiçbir adımda büyümemiştir. (Hazır iş varken boş bırakılmış bir an varsa onu doldurmak da hiçbir bitişi geciktirmez.)

İki ispatın yaslandığı koşullar aynıdır: tek işlemci, bilinen süreler ve ölçüt olarak ortalama dönüş (ya da bekleme). SJF ayrıca işlerin birlikte gelmesini, STCF ise yarıda kesmenin bedelsiz sayılmasını ister. Geçişin yediği zaman, kesmenin kazandıracağından çoksa çalışan işi bırakmak daha iyidir.

Ortalama küçülürken faturayı tek bir iş ödeyebilir. Hazırda hep daha kısa bir iş bulunuyorsa uzun olana hiç sıra gelmez. Buna **açlık (starvation)** denir: hazır bekleyen bir işin, önüne sürekli başkaları geçtiği için hiç çalışamaması. Dert SJF'ye özgü değildir. SJF, her işe bir öncelik verip en yükseğini çalıştıran **öncelikli zamanlamanın (priority scheduling)** özel bir hâlidir; orada öncelik kısalıktır. Genel çare, bekleyen işin önceliğini bekledikçe yükseltmektir, yani **yaşlandırma (aging)**.

## Tepki süresi başka bir kural seçtirir

Zaman paylaşımlı makineler ortaya çıkınca ikinci ölçüt doğdu. Terminalde oturan kullanıcı işinin ne zaman biteceğiyle değil, ekranın ne zaman kıpırdayacağıyla ilgilenir.

Üç iş de beşer birim sürsün ve hepsi t = 0'da gelsin. SJF onları sırayla çalıştırır; tepki süreleri 0, 5 ve 10, ortalaması **5**'tir. Alternatif kural şudur: her işi bir **zaman dilimi (time slice)** — bazen **zamanlama kuantumu (scheduling quantum)** — kadar çalıştır, sonra kuyruktaki sıradakine geç. Adı **round-robin (RR)**, yani sıra ile çalıştırmadır. Dilim bir birimken çizelge A B C A B C … olur; tepki süreleri 0, 1 ve 2, ortalaması **1**'dir.

Şimdi aynı çizelgeye öteki ölçütle bak. Round-robin altında A 13'te, B 14'te, C 15'te biter; ortalama dönüş süresi **14**'tür. SJF'de aynı sayı **10**'du. Burada FCFS de 10 verirdi; round-robin ondan da kötüdür.

Bundan "round-robin dönüş süresini bozar" sonucunu çıkarma. 100, 10 ve 10 birimlik işlere dönersen aynı kural, FCFS'in 110'unu yaklaşık 60'a indirir. Farkı görmek için hepsi birlikte gelen işlerden ikisini al ve birbirlerini toplam ne kadar beklettiklerine bak:

- SJF'de yalnız uzun olan bekler, kısanın süresi kadar.
- Dilimi çok küçük round-robin'de kısa iş biterken uzun da o kadar çalışmıştır. Kısa uzunu, uzun da kısayı kısanın süresi kadar bekler: SJF'nin iki katı.
- FCFS'te arkadaki, öndekinin süresi kadar bekler. Önde uzun iş varsa bedel büyüktür.

100/10/10'daki üç çiftin bekletmeleri SJF'de 10 + 10 + 10 = 30, round-robin'de 60, FCFS'te 100 + 100 + 10 = 210 eder. İşlerin kendi süreleri toplamı her kuralda 120'dir. Ortalama dönüş böylece 150 / 3 = 50, 180 / 3 = 60 ve 330 / 3 = 110 çıkar (kendi hesabım; dilim tam 1 birimken round-robin 59,67 verir).

Aynı sayım round-robin'e bir güvence de verir. Bekletmeler SJF'dekinin iki katıdır, işlerin kendi süreleri ise değişmez; demek ki ortalama dönüş SJF'nin iki katını aşamaz. Koşulları işlerin birlikte gelmesi, dilimin çok küçük olması ve geçişin bedelsiz sayılmasıdır. Aynı sayıda iş arasında bu sınıra en çok yaklaşanlar eşit uzunlukta olanlardır; 5/5/5 örneği o yüzden bu kadar kötü görünür.

Takas yine de gerçektir. İşlemciyi eşit bölen kural, birazdan bitecek kısa işi de uzunlarla paylaştırır ve bitişini geciktirir. Karşılığında kimse ilk çalışması için bütün bir uzun işi beklemez. Şekil 1'in sağ yarısı iki ölçütü aynı işler üzerinde yan yana koyuyor.

## Zaman dilimini küçültmenin bedeli

Dilim küçüldükçe tepki süresi iyileşir, ek yük büyür. Bir bağlam anahtarı 6 mikrosaniye sürsün; bu, 1996'da 200 MHz'lik bir makinede ölçülmüş bir değer. Dilim 10 ms ise saniyede en fazla 100 anahtar olur ve ek yük **%0,06**'dır — ihmal edilebilir. Dilim 1 ms'ye inerse ek yük **%0,6**, 100 mikrosaniyeye inerse **%5,7** olur. Anahtarın maliyeti sabit, dilim ise değişkendir; oran doğrudan bölmeden çıkar: her q'luk dilimin ardından s'lik bir anahtar ödendiği için ek yük s/(q + s)'dir, yani 6/(100 + 6) ≈ %5,7 (kaba s/q hesabı %6 verir; büyük dilimlerde iki hesap aynı yere yuvarlanır). Sabit bir maliyeti daha uzun bir işe yaymak, dinamik dizinin kopyalama maliyeti için yaptığımız **amortize etmedir**.

Daha yeni işlemcilerde geçiş kısalır, ama ne kadar kısaldığı ölçüme göre değişir. OSTEP kitabı 2–3 GHz'lik işlemcilerde 1 mikrosaniyenin altına inildiğini yazar; süreçler makalesindeki 2007 ölçümünde en ucuz geçiş 3,8 mikrosaniyeydi. 100 mikrosaniyelik dilimde ilki en çok %1, ikincisi yaklaşık %3,7 kaybettirir. Bu yüzdelerde bir bedel eksiktir. İşlemci, son kullandığı verileri yanında küçük ve hızlı bir bellekte, **önbellekte (cache)** tutar; sıradaki iş kendi verisini orada bulamazsa yavaş bellekten baştan getirir. Süreçler makalesindeki 1996 ölçümünde sekiz süreç 32'şer KB veriyle çalışınca geçiş 6'dan 101 mikrosaniyeye çıkmıştı.

Round-robin'in tepki süresi tavanı ise basit bir formüldür: N iş ve q dilimiyle en kötü durumda bir iş (N − 1)·q kadar bekler. Yüz iş ve 10 ms dilimle bu **990 ms** eder — kullanıcının fark ettiği bir gecikmedir. Dilim bu yüzden iki yandan sıkışır ve iki sınır da hesaplanır:

- Ek yük en çok %1 olsun: 6/(q + 6) ≤ 0,01, yani q en az 594 mikrosaniye.
- Yüz iş varken kimse ilk çalışması için 200 ms'den çok beklemesin: 99·q ≤ 200 ms, yani q en çok yaklaşık 2 ms.

0,6 ile 2 ms arasındaki her dilim iki hedefi de tutar. Beklemeyi 50 ms'ye çekersen üst sınır 0,5 ms'ye iner ve aralık kapanır. Artık dilimle oynayarak kurtulamazsın; ya iş sayısını ya hedeflerden birini değiştirirsin. Dilimin bir de donanımdan gelen alt sınırı vardır: zamanlayıcı kesmesinin aralığından ince olamaz.

## Giriş/çıkış ve gerçek iş yükü

Dördüncü varsayımı da gevşetelim: işler giriş/çıkış yapar. Bir iş diske istek gönderdiğinde işlemciyi kullanmaz, engellenmiş duruma geçer; çizelgeleyicinin orada bir kararı vardır. Standart yaklaşım, bir işin her **işlemci parçasını (CPU burst)** ayrı bir iş saymaktır.

A, aralarında 10 ms'lik disk beklemeleri olan beş tane 10 ms'lik parça çalıştırsın; B 50 ms boyunca yalnızca hesap yapsın. İkisini art arda koşturursan 90 + 50 = 140 ms sürer. A diski beklerken B'yi çalıştırmak yetmez: B bir kez başlayınca kesilmiyorsa A'nın sonraki parçası onun bitmesini bekler ve toplam 130 ms olur. A'nın diski bittiği anda B kesilirse ikisi iç içe geçer ve hepsi 100 ms'de biter. STCF bunu kendiliğinden yapar, çünkü A'nın 10 ms'lik parçası B'nin kalanından uzun değildir. Böylece işlemci ile disk **örtüşür**: işlemci hiç boş kalmaz, disk de zamanın %40'ında çalışır (kendi hesabım). Süreçler makalesinde çoklu programlamanın gerekçesi olarak anlattığımız kazanç, çizelgeleyicide bu kesme kararıyla gerçekleşir.

## Geleceği bilmeyen çizelgeleyici: geri besleme

Beşinci varsayım en kötüsüdür: işletim sistemi bir işin ne kadar süreceğini **bilmez**. O hâlde SJF'yi nasıl taklit edeceğiz? Cevap, kâhinliği tahminle değiştirmektir: geçmişe bak, geleceği kestir.

En doğrudan yol, işin bir sonraki işlemci parçasını öncekilerden tahmin etmektir. Ders kitaplarındaki **üstel ortalama (exponential averaging)**, son ölçülen parça ile eski tahmini ağırlıklı toplar. Ağırlıklar yarım yarımsa, eski tahmin 8 ms ve son parça 4 ms iken yeni tahmin 6 ms olur; eski ölçümlerin etkisi her adımda yarıya iner.

İkinci yol süre tahmin etmez, işi o ana kadar harcadığına göre sıralar. Bunu yapan klasik yapıya **çok seviyeli geri besleme kuyruğu (Multi-Level Feedback Queue, MLFQ)** denir. Farklı öncelik düzeylerinde birden çok kuyruk vardır; çalışmaya hazır her iş bunların tam birinde bekler. Kurallar beş tanedir:

1. Önceliği yüksek olan çalışır.
2. Öncelikleri eşit olanlar kendi aralarında round-robin ile çalışır.
3. Sisteme yeni giren iş **en yüksek** önceliğe konur.
4. Bir iş bulunduğu düzeydeki tahsisini (allotment) tükettiğinde — işlemciyi kaç kez bıraktığından bağımsız olarak — önceliği bir düşer.
5. Belirli bir S süresi geçtiğinde bütün işler en üst kuyruğa taşınır (priority boost).

Dilim ile tahsis ayrı şeylerdir. Dilim, sıra başkasına geçmeden bir seferde ne kadar çalışacağındır; tahsis, o düzeyde toplam ne kadar çalışabileceğin. Her seferinde 1 ms çalışıp işlemciyi bırakan bir iş, 10 ms'lik tahsisini on turda bitirir.

Üçüncü kural, cehaleti iyimserliğe çeviren adımdır: iş kısa **olabilir** varsayılır ve en yüksek öncelik verilir. Gerçekten kısaysa hemen biter ve SJF'ye benzer bir davranış elde edilir; uzunsa kuyrukları yavaşça iner ve kendini ele verir.

Bunu geç gelen kısa işlerle dene: A 100 birim ve t = 0'da, B ile C onar birim ve t = 10'da; üst kuyruğun dilimi ve tahsisi 10 birim olsun. A onuncu birimde tahsisini bitirip iner. B ile C üstte çalışıp 20 ve 30'da biter, A kalanını alt kuyruklarda tamamlayıp 120'de biter. Ortalama dönüş **50**'dir (Şekil 2): STCF'nin sonucu, hiçbir süre bilinmeden. Yöntemin sınırı da aynı yerde durur. B ile C 30'ar birim olsaydı onlar da tahsislerini aşıp inerdi; alt kuyrukların tahsisi 20 ve 40 birimken ortalama 100 çıkar, STCF ise 83,3 verirdi (kendi hesabım). Bunun nedeni, A'nın da orta kuyruğa yeni inmiş ve sırada önde olmasıdır: aynı kuyruğa inmiş uzun ve kısa işi çizelgeleyici ayıramaz. B ile C t = 30'da gelseydi A en alta inmiş olurdu; ikisi ortada biterek onun önüne geçer, ortalama 86,7'ye inerdi.

![İki panelli şema. Solda çok seviyeli geri besleme kuyruğunun beş kuralı, 3 ve 4 vurgulu: 1 önceliği yüksek olan çalışır; 2 öncelikler eşitse round-robin; 3 yeni iş en üst kuyruğa girer, kısa iş olabilir; 4 tahsis tükenince bir alt kuyruğa iner; 5 S süresinde bir herkes en üste taşınır. Sağda 0'dan 120'ye zaman ekseni ve tahsisi 10, 20, 40 olan üst, orta, alt kuyruk. A 0–10 arasında üstte çalışır ve iner; B 10–20, C 20–30 üstte çalışıp biter. A 30–50 ortada, 50–120 altta sürer. Ortalama dönüş 50, süreler bilinmeden. Alt not: kısa iş uzunla aynı kuyruğa inerse ayrılamaz](assets/mlfq-kurallar.svg "Şekil 2 — Kâhinlik yerine geri besleme: iş kendini davranışıyla ele verir")

Dördüncü ve beşinci kurallar birer yamadır ve ikisi de karşı örnekle doğmuştur. (Yalnızca ilk üç kural olsaydı kimse aşağı inmezdi ve herkes en üst kuyrukta round-robin ile dönerdi.) Dördüncü kuralın ilk hâli, işlemciyi tahsisi bitmeden bırakan işi yerinde tutuyor ve sayacını sıfırlıyordu. Amaç etkileşimli işi üstte tutmaktı: tuş bekleyen program az çalışır, sık bırakır. Bu hâli iki girdi kırar. Üst kuyrukta yeterince çok etkileşimli iş varsa alta inmiş uzun iş işlemciyi hiç göremez, yani açlığa düşer. Kötü niyetli bir program da tahsisinin %99'unu kullanıp gereksiz bir giriş/çıkış yaparak önceliğini sonsuza kadar koruyabilir, yani **çizelgeleyiciyi oynatabilir (gaming the scheduler)**.

Muhasebeyi düzeyde biriktirmek — "nasıl harcadığın değil, ne kadar harcadığın önemli" — oynatmayı kazançsız bırakır. Ama artık dürüst etkileşimli iş de biriktire biriktire iner. Açlık da tümüyle bitmez: üst kuyruğa durmadan yeni kısa işler geliyorsa uzun iş yine sıra bulamaz. Beşinci kural ikisini birden onarır. S'de bir herkes yukarı çıkar ve sayaçlar sıfırlanır. Uzun iş üstte en az bir dilim alır; S dolmadan tahsisini bitirmeyen etkileşimli iş ise hiç inmez. Hesap ağırlıklıyken etkileşimliye dönen bir iş de böyle yukarı taşınır.

S'yi hesaplayan bir formül yok. Çok büyük seçilirse uzun işler açlığa düşer, tahsisini doldurup inen etkileşimli iş de uzun süre aşağıda kalır. Çok küçük seçilirse kuyrukların anlamı kalmaz: herkes hep üsttedir ve etkileşimli iş uzun işlerin arasında sıra bekler.

Bu tür sayılara **büyücü sabitleri (voo-doo constants)** denir ve genellikle yöneticiye bırakılır. Somut bir örnek: Solaris'in zaman paylaşımı sınıfında varsayılan yapılandırma 60 kuyruk, en yüksek öncelikte 20 milisaniyeden başlayıp en düşükte birkaç yüz milisaniyeye çıkan dilimler ve yaklaşık saniyede bir öncelik yükseltmesi kullanır. Dilimin aşağı indikçe uzaması bilinçlidir: üstte toplanan kısa ve etkileşimli işler arasında hızla dönmek anlamlıdır, alttaki hesap ağırlıklı işlerde uzun dilim daha az anahtar demektir.

## Kuyruğu kim tutuyor?

İlke her geçişte yeniden çalışır; o hâlde "sıradaki kim?" sorusunun cevabı ucuz olmalıdır. Heap makalesinde öncelik kuyruğunu arayüz olarak tanımlamış ve ilkel gerçekleştirimlerin sınırını göstermiştik: sırasız dizide ekleme ucuz, en küçüğü çekmek pahalı; sıralı dizide tersi. Çizelgeleyicinin istediği de bu arayüzdür. MLFQ onu en ucuza getirir: aynı düzeydeki işler eşit sayıldığı için her düzeye sıradan bir kuyruk yeter, sona ekler ve baştan alırsın. Dolu en üst kuyruğu bulmak da iş sayısına değil, düzey sayısına bağlıdır.

Linux'un yıllarca kullandığı **Tümüyle Adil Çizelgeleyici (Completely Fair Scheduler, CFS)** farklı bir yol seçer. Amacı öncelik sırası değil, işlemciyi süreçler arasında paylarına göre bölmektir; bu yaklaşıma **oranlı paylaşım (proportional share)** denir. CFS her sürecin biriktirdiği **sanal çalışma zamanını (vruntime)** sayar ve her kararda vruntime'ı en küçük olanı, yani payına göre en geride kalanı çalıştırır. Linux 6.6'dan beri yerinde **EEVDF** var: payının gerisinde kalanlar arasından sanal son tarihi en erken olanı seçiyor. Sanal çalışma zamanı da süreçleri sıralı tutan ağaç da duruyor, ama 6.12 çekirdeğinde ağacın sırasını sanal son tarih belirliyor. Aşağıdaki dilim hesabı ile vruntime'a göre sıralı ağaç CFS'e, yani 6.5'e kadarki çekirdeklere ait.

CFS'te dilim dinamiktir: `sched_latency` denen tur süresi, çalışabilir süreç sayısına bölünür. Ders kitabının örnek değeri 48 ms'dir; dört süreç varsa dilim 12 ms olur. Süreç sayısı artınca dilim tehlikeli biçimde küçüleceği için bir alt sınır konur: `min_granularity`, örnekte 6 ms. (6.5 çekirdeğinin kendi varsayılanları daha küçüktür: tek işlemcide 6 ms ve 0,75 ms.) On süreçte hesap 4,8 ms verir ama alt sınır devreye girer ve dilim 6 ms olur; bunun sonucu, tam adaletin hedeflendiği turun 48 değil **60 ms** sürmesidir. (Kendi hesabım.)

Paylar eşit olmak zorunda değildir. Öncelik klasik Unix `nice` değeriyle verilir: −20 ile +19 arasında, varsayılanı 0. Küçük değer daha çok pay demektir; nice, sürecin ötekilere ne kadar yol verdiğini söyler. CFS her nice değerini bir ağırlığa eşler. İki süreçten birine nice −5 (ağırlık 3121), ötekine nice 0 (ağırlık 1024) verilirse birincinin payı 3121 / 4145 = **%75,3**, yani 48 ms'nin 36,1 ms'si olur.

Bu payı uzun dilim tek başına tutturamaz: birinci süreç 36,1 ms çalışınca vruntime'ı o kadar büyüseydi, öteki yetişene kadar art arda seçilir ve pay yarı yarıya dönerdi. CFS bu yüzden vruntime'ı ağırlıkla ters orantılı ilerletir. Birinci süreç 36,1 ms çalışınca sayacına 36,1 × 1024 / 3121 ≈ 11,9 ms yazılır; öteki 11,9 ms çalışınca 11,9 ms. Sayaçlar başa baş gider, seçim sırayla döner, pay korunur. Ağırlık tablosunda her nice adımı yaklaşık 1,25 katsayısına denk gelir. Beş adım bu yüzden nerede olursa olsun yaklaşık 1,25⁵ ≈ 3 kat eder: nice 5 (ağırlık 335) ile nice 10 (ağırlık 110) çiftinde de pay 335 / 445 = %75,28'dir.

Geriye en küçük vruntime'ı bulmak kalır. Süreçleri sıralı bir listede tutsan en küçüğü almak tek adım olurdu. Pahalı olan sonrasıdır: çalışan sürecin vruntime'ı büyür, onu yeni yerine koymak için listeyi taraman gerekir ve bu her dilimin sonunda yinelenir. CFS süreçleri vruntime'a göre bir **kırmızı-siyah ağaçta** tutar; ekleme ve silme logaritmik olur. Dört bin süreçte listeye geri koymak en kötü durumda dört bin adımdır; kırmızı-siyah ağacın yüksekliği en fazla 2·log₂(n + 1) olduğu için ağaç en kötü durumda da yirmi dört adımı geçmez, iyi dengelendiğinde yaklaşık on iki adımdır. Heap de en küçüğü verirdi; ağacın üstünlüğü, sıranın ortasındaki bir süreci de ek bir dizin tutmadan logaritmik sürede çıkarabilmektir (bu gerekçe benim çıkarımım).

Uykuya giden süreçler ağaçtan çıkarılır. Uyanınca sayaçları ağaçtaki en küçük değere çekilir; yoksa on saniye uyuyan bir süreç, uyanınca on saniye boyunca işlemciyi tek başına alırdı.

Süreleri bilen ya da bilmeyen, bu kuralların çoğu **aynı iskeleti** paylaşır: hazır kümesinden bir anahtara göre en iyisini seç, çalıştır, anahtarı güncelle. Graf algoritmaları makalesinde Prim ile Dijkstra'nın tek farkının kuyruğa konan anahtar olduğunu görmüştük. Burada iki soru vardır: neye bakıyorsun ve ne zaman yeniden bakıyorsun?

| Kural | Neye bakar? | Ne zaman yeniden seçer? |
|---|---|---|
| FCFS | geliş sırası | işlemci boşalınca |
| SJF | işin süresi | işlemci boşalınca |
| STCF | kalan süre | ayrıca yeni iş gelince |
| Round-robin | kuyruğa son giriş | ayrıca dilim dolunca |
| CFS | vruntime | ayrıca dilim dolunca ya da daha geride kalan biri uyanınca |

SJF ile STCF'yi asıl ayıran son sütundur: hiç başlamamış bir işin kalan süresi zaten kendi süresidir. 103,33 ile 50 arasındaki fark oradan gelir. FCFS ile round-robin de aynı kuyruğu kullanır: dilimi en uzun işten uzun seçersen round-robin FCFS olur.

## Çok işlemcide: yakınlık, denge ve "en fazla iki katı"

Tek işlemci varsayımını da bırakalım. İlk akla gelen çözüm, tek bir hazır kuyruğunu bütün işlemcilerin paylaşmasıdır. İki sorunu vardır. Birincisi ölçeklenmez: kuyruğa aynı anda yalnız bir işlemci dokunabilmelidir, işlemci sayısı arttıkça sırasını bekleyen de artar. İkincisi **önbellek yakınlığını (cache affinity)** bozar. Her işlemcinin kendi önbelleği vardır; bir süreç çalıştığı işlemcinin önbelleğinde durum biriktirir ve her seferinde başka bir işlemcide çalıştırılırsa bu durumu yeniden kurmak zorunda kalır.

Alternatif, işlemci başına bir kuyruk tutmaktır. Ölçeklenir ve yakınlığı kendiliğinden korur, ama yeni bir sorun doğurur: **yük dengesizliği (load imbalance)**. Bir kuyruk boşalırken öteki dolu kalabilir, hatta bir işlemci tümüyle boş dururken bir başkasında iki iş sırayla çalışabilir. Çözüm, işleri kuyruklar arasında **göçürmektir (migration)**; yaygın tekniğin adı **iş çalmadır (work stealing)**: az iş kalan kuyruk ara sıra bir başkasına bakar ve orası belirgin biçimde doluysa bir iş çalar. Ne kadar sık bakacağın yine bir takastır — çok sık bakmak ölçeklenmeyi bozar, seyrek bakmak dengesizliği büyütür.

Bir kuralın en iyi olduğunu gösteremiyorsan sorulacak soru, en iyiden en çok ne kadar uzaklaşabileceğidir. Alt sınırlar makalesinde bunun bir örneğini, **açgözlü çizelgeleyici teoremini** görmüştük: hazır iş varken hiçbir işlemciyi boş bırakmayan bir çizelgeleyici T_P ≤ T₁/P + T∞ süresini sağlar ve bu, **optimalin en fazla iki katıdır**. T₁ bütün işin toplam süresi, T∞ birbirini beklemek zorunda olan en uzun zincirdir. Buradaki işler birbirini beklemez, o yüzden T∞ en uzun işin süresine iner; işler baştan hazırsa sınır geçerlidir. İş çalma bu ideale yaklaşır ama birebir aynısı değildir: boşalan işlemci, çalacak iş ararken kısa bir süre boş kalabilir.

Teoremin ölçütüne dikkat et. Son işin ne zaman bittiğini sınırlar, ortalama dönüş ya da tepki için bir şey söylemez. Tek işlemcide 100/10/10'u FCFS de SJF de 120'de bitirir; ortalama dönüşleri yine 110 ve 50'dir. Buraya taşınan, **savunma biçimidir**. SJF için "şu varsayımlar altında optimaldir" dersin. Round-robin için "hiçbir süreyi bilmez, yine de birlikte gelen işlerde ve çok küçük dilimde SJF'nin ortalama dönüşünün iki katını aşmaz" dersin. Onun (N − 1)·q tavanı ise başka türden bir güvencedir: optimalden uzaklığı değil, en uzun tepkiyi milisaniyeyle verir.

## Mülakatta nasıl görünür

Bir zamanlama cevabını aynı üç adım taşır: çizelgeyi çiz, ortalamayı hesapla, seçimini bir ölçüte ve koşula bağla. Aşağıdaki iki soruyu bu yazı için hazırladım, çıkmış soru değiller.

**Çöz.** A 0'da gelir ve 8 birim sürer, B 1'de gelir ve 5 birim sürer, C 3'te gelir ve 2 birim sürer. FCFS, SJF ve SRTF için ortalama dönüş ve bekleme süresini bul.

| Kural | Çizelge | Dönüşler (A, B, C) | Ortalama dönüş | Ortalama bekleme |
|---|---|---|---|---|
| FCFS | A 0–8, B 8–13, C 13–15 | 8, 12, 12 | 10,67 | 5,67 |
| SJF | A 0–8, C 8–10, B 10–15 | 8, 14, 7 | 9,67 | 4,67 |
| SRTF | A 0–1, B 1–3, C 3–5, B 5–8, A 8–15 | 15, 7, 2 | 8 | 3 |

Bekleme, her satırda dönüşten (8 + 5 + 2) / 3 = 5 eksiktir. Dikkat isteyen an t = 3'tür: C'nin 2 birimi B'nin baştaki 5 birimiyle değil, **kalan** 3 birimiyle karşılaştırılır. Bu soruda ikisi de C'yi seçtirir. C 4 birim sürseydi seçim ayrılırdı: doğru karşılaştırma B'yi sürdürür, yanlışı onu keserdi.

**İspatla.** Birlikte gelen işlerde SJF'nin ortalama beklemeyi en küçülttüğünü göster ve koşulların nerede kullanıldığını söyle. İspat komşu iki işin yerini değiştirmektir. "Birlikte gelir" koşulu, öne aldığın kısa işin o anda gerçekten hazır olmasını sağlar; "süreler bilinir" koşulu hangisinin kısa olduğunu söyletir; "tek işlemci" koşulu da bir işin bitişini, önündekilerin toplamı yapar.

## Kaynakça

- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *M.Sc. Program* — işletim sistemleri, yazılı bilimsel sınavın ileri konularındandır; sayfanın bağladığı CMPE322 izlencesi (Aralık 2026 itibarıyla taslak) uzun, orta ve kısa vadeli zamanlamayı sayar. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/) · [İzlence](https://registration.bogazici.edu.tr/ais/course/7558)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, 7. bölüm (Scheduling: Introduction) — iş yükü ve beş varsayım; dönüş ve tepki süresi tanımları; FCFS, konvoy etkisi, SJF, STCF ve round-robin ile 110, 50, 103,33 ve 5/5/5 örnekleri; dilimin zamanlayıcı kesmesi aralığının katı olması; her işlemci parçasının ayrı iş sayılması. SJF ile STCF'nin en iyiliğini anar, ispatlamaz; buradaki ispatlar ve çift çift bekletme sayımı bu yazınındır. Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts*, onuncu baskı, 5. bölüm (CPU Scheduling) slaytları — bekleme süresi; çizelgeleme kararının verildiği dört an ve önkesmesiz kuralın bunlardan ikisinde seçmesi; SRTF adı; üstel ortalama ve ½ ağırlığı; öncelikli zamanlama, açlık ve yaşlandırma. [Bağlantı](https://www.os-book.com/OS10/slide-dir/PPTX-dir/ch5.pptx)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, 6. bölüm (Limited Direct Execution) — bağlam anahtarının 1996'da 200 MHz'lik P6'da yaklaşık 6 mikrosaniye, 2–3 GHz'lik işlemcilerde 1 mikrosaniyenin altında ölçülmesi. Ek yük yüzdeleri ve dilim aralığı bu sayılardan yapılmış kendi hesabımdır. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, 8. bölüm (Scheduling: The Multi-Level Feedback Queue) — beş kural; tahsis tanımı; dördüncü kuralın ilk hâli ve onu kıran açlık ile oynatma örnekleri; öncelik yükseltmesi ve S'nin iki yönlü sınırı; Solaris zaman paylaşımı sınıfının varsayılanları. Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, 9. bölüm (Scheduling: Proportional Share) — CFS'te vruntime ve en küçüğünün seçilmesi; 48 ms ve 6 ms örnek değerleri; nice ağırlıkları ve vruntime'ın ağırlıkla ters orantılı ilerlemesi; sıralı listeye geri koymanın O(n), ağaç işlemlerinin logaritmik olması; uyanan sürecin sayacı. Sürüm 1.20. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-lottery.pdf)
- The Linux Kernel Documentation. *EEVDF Scheduler* — 6.6 sürümüyle CFS'ten EEVDF'e geçilmesi; payının gerisinde kalan görevler arasından sanal son tarihi en erken olanın seçilmesi. [Bağlantı](https://docs.kernel.org/scheduler/sched-eevdf.html)
- Linux çekirdeği, 6.12 sürümü, `kernel/sched/fair.c` — `entity_before` işlevi: ağaçtaki sıranın sanal son tarihe göre kurulması. [Bağlantı](https://raw.githubusercontent.com/torvalds/linux/v6.12/kernel/sched/fair.c)
- Linux çekirdeği, 6.5 sürümü, `kernel/sched/fair.c` — `sched_latency` için 6 ms, `min_granularity` için 0,75 ms varsayılanı ve ikisinin işlemci sayısıyla ölçeklenmesi. Nice ağırlıkları ile adım başına 1,25 katsayısı aynı klasördeki `core.c` dosyasındadır. [Bağlantı](https://raw.githubusercontent.com/torvalds/linux/v6.5/kernel/sched/fair.c) · [core.c](https://raw.githubusercontent.com/torvalds/linux/v6.5/kernel/sched/core.c)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, 10. bölüm (Multiprocessor Scheduling) — önbellek yakınlığı; tek kuyruğun ölçeklenmemesi; işlemci başına kuyruk, yük dengesizliği, göçürme ve iş çalma. Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-multi.pdf)
