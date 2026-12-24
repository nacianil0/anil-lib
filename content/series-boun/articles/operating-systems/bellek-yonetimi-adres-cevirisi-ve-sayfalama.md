---
article_id: article_370107f0-5edb-4333-a0b2-9eca323aba8a
title: "Bellek Yönetimi: Adres Çevirisi ve Sayfalama"
slug: bellek-yonetimi-adres-cevirisi-ve-sayfalama
category: operating-systems
level: advanced
reading_order: 32
summary: "Aynı anda çalışan programların hepsi belleğin sıfırdan başladığını ve yalnız kendisine ait olduğunu sanır. Donanım bu sanıyı her erişimde nasıl ayakta tutar ve bunun için ne kadar yer, ne kadar zaman harcar?"
tags:
  - adres-uzayi
  - adres-cevirisi
  - sayfalama
  - sayfa-tablosu
  - tlb
content_hash: sha256:787d9abaf7b7ed73702c2aef3d9b74ba5593b21700e1fbf05a21c02e8e79080b
classification_version: 1
classification_batch: 10
revised_at: "2026-12-24"
revision_note: "Dış parçalanmayı bölütleme başlatmaz, farklı boylar başlatır. Üç düzeyli tablo TLB'siz iki değil dört kat yavaştır. TLB'nin ve çok düzeyli tablonun işe yaramadığı durumlar eklendi."
---
## Sıfırdan başladığını sanan program

Aynı anda çalışan iki program da bir değişkenini 3000 numaralı adrese yazıyor. Sonra ikisi de kendi yazdığını geri okuyor; biri ötekinin değerini bozmuyor. Oysa bellekte tek bir 3000 numaralı bayt var.

Bu mümkün, çünkü programın kullandığı adres verinin bellekteki yeri değildir. Programın kullandığına **sanal adres (virtual address)**, verinin gerçekten durduğu yere **fiziksel adres (physical address)** denir. Her süreç 0'dan başlayan kendi **adres uzayını (address space)** görür: kod, heap, yığın ve aradaki boşluk. Bu uzayın fiziksel bellekte nereye konduğunu ve komşusunda başka süreçlerin durduğunu bilmez.

İşletim sistemi bu yanılsamayı kurarken üç şeyi birden ister. Program belleğin paylaşıldığını fark etmemelidir (**saydamlık**). Düzenek programı belirgin biçimde yavaşlatmamalı ve kendisi çok bellek harcamamalıdır (**verimlilik**). Bir süreç başka bir sürecin ya da çekirdeğin belleğini okuyup yazamamalıdır (**koruma**).

Aşağıdaki düzenlerin hepsinde aynı süreci yerleştireceğiz. Adres uzayı 16KB; kod 0'dan, heap 4KB'den başlıyor, yığın en üstten aşağı iniyor ve her biri 1KB tutuyor. Bu süreci belleğe ne kadar büyük parçalar hâlinde koyarsan o kadar çok yer boşa gider; parçaları küçülttükçe de hangi parçanın nerede olduğunu yazan kayıt büyür.

## Taban ve sınır: en ucuz yanılsama

En basit düzen iki yazmaç ister: **taban (base)** ve **sınır (bounds)**. İşletim sistemi süreci fiziksel bellekte boş bir yere yükler ve taban yazmacına o yerin başlangıç adresini yazar. Bundan sonra donanım her bellek erişiminde tek bir toplama yapar:

```
fiziksel adres = sanal adres + taban
```

Sürecimiz 32KB'den başlayarak yerleştirilmiş olsun. Program sayacı 128 olduğunda donanım komutu 128 + 32768 = 32896 adresinden getirir; program 15KB'deki yığın değişkenine eriştiğinde erişim 47KB'ye gider. Adresin çalışma anında dönüştürülmesine **adres çevirisi (address translation)**, bunu yapan devreye **bellek yönetim birimi (memory management unit, MMU)** denir. İşletim sistemi süreci başka bir yere kopyalayıp yalnız tabanı değiştirebildiği için tekniğin bir adı da **devingen yeniden yerleştirmedir (dynamic relocation)**.

Korumayı sınır yazmacı sağlar. Donanım önce 0 ≤ sanal adres < sınır koşuluna bakar. Koşul tutmazsa bir istisna doğurur, denetim işletim sistemine geçer ve süreç genellikle sonlandırılır. Adres uzayı 4KB olan ve 16KB'ye yerleştirilmiş başka bir süreçte sanal 0 fiziksel 16KB'ye, 1KB → 17KB'ye, 3000 → 19384'e çevrilir. Son geçerli adres 4095'tir. 4096 hatadır, çünkü 16384 + 4096 = 20480 artık komşunun ilk baytıdır; 4400 de aynı nedenle hatadır.

Süreç bu yazmaçları kendisi değiştirebilseydi tabanı komşusunun başlangıcına ayarlar ve onun belleğini okurdu. Bu yüzden onları değiştiren komutlar **ayrıcalıklı komutlardır**, yalnız çekirdek kipinde çalışır.

Çeviri ucuzdur: bir toplama, bir karşılaştırma. Pahalı olan yerdir, çünkü adres uzayının **tamamı** bitişik olarak bellekte durmak zorundadır. Sürecimiz 3KB kullanır ama 16KB kaplar; aradaki 13KB boş bekler. Ayrılan birimin içinde kalan bu israfa **iç parçalanma (internal fragmentation)** denir.

İsraf dışarıda da çıkabilir. Bütün adres uzayları aynı boydaysa bellek eşit yuvalara bölünür ve biten sürecin yerine yenisi tam oturur. Boylar farklıysa biten her süreç kendi boyunda bir delik bırakır ve sıradaki süreç o deliğe sığmayabilir.

## Bölütleme: parçaları ayrı ayrı yerleştir

Boş ortayı bellekte tutmamak için süreç başına tek bir taban–sınır çifti yerine her mantıksal parçaya bir çift verilir. Bu parçalara **bölüt (segment)** denir; alışılmış üçü kod, heap ve yığındır. Her bölüt ayrı bir yere konur, aradaki boşluk hiç yerleştirilmez. Sürecimiz artık 16KB değil 3KB tutar.

Kod 32KB'ye, heap 34KB'ye yerleşmiş olsun. Sanal adres 100 koddadır: 100 + 32KB = 32868. Sanal adres 4200 ise heap'tedir, ama 34KB'ye doğrudan eklenemez, çünkü heap sanal 4KB'den başlar. Önce **bölüt içindeki ofset** bulunur, 4200 − 4096 = 104; sonra taban ona eklenir, 34KB + 104 = 34920. 4200'ün tamamını ekleseydin 39016 bulur, 1KB'lik heap'in çok dışına çıkardın.

Donanım aynı ofsete çıkarma yapmadan ulaşır. 16KB'lik uzayda adres 14 bittir ve 4200 ikilik tabanda 01 000001101000 diye yazılır: üst iki bit bölütü (heap) seçer, kalan on iki bit 104'tür. Sınır denetimi de doğrudan ofset üzerinde yapılır. Yığın aşağı doğru büyüdüğü için onun tabanı bölgenin üst ucudur ve donanım adresi bu uçtan geriye doğru hesaplar.

Bölüt sınırının dışına düşen erişim yine bir istisna doğurur (kaynaklar buna tuzak, trap da der). C programcısının tanıdığı **bölütleme hatası (segmentation fault)** adı buradan gelir; adres uzayı artık bölütlere ayrılmasa bile ad kalmıştır.

Bizim sürecin üç bölütü de 1KB, ama genelde bölütlerin boyu hem birbirinden hem programdan programa farklıdır. Delikler bu yüzden artık kaçınılmazdır. Bellekte üç ayrı yerde 8KB'lik boşluk kaldığını düşün: toplam 24KB boştur, ama 20KB'lik bir bölüt hiçbirine sığmaz. Toplam yer yettiği hâlde bitişik yer bulunamamasına **dış parçalanma (external fragmentation)** denir.

Deliği akıllıca seçmek sorunu yalnız erteler. Boşluklar sırayla 10, 30 ve 20KB, istek 15KB olsun. İlk uyan (first-fit), yeten ilk boşluğu, yani 30'u böler. En iyi uyan (best-fit), yetenlerin en küçüğünü, 20'yi seçer ve geriye 5KB'lik bir kırıntı bırakır. En kötü uyan (worst-fit), kalan parça işe yarasın diye en büyüğünü böler. Kural hangisi olursa olsun, farklı boyda istekler geldikçe işe yaramayan kırıntılar birikir. Sıkıştırma (compaction) delikleri birleştirir, ama bunun için süreçleri durdurup belleklerini kopyalamak gerekir.

Taban ve sınırdaki eski sorun da küçülerek sürer: büyük ama **seyrek (sparse)** kullanılan bir heap tek bölütse kullanılmayan kısmı yine bellekte durur.

## Sayfalama: her şeyi eşit boya böl

Delikleri doğuran, parçaların farklı boyda olmasıydı. **Sayfalama (paging)** bütün parçaları aynı boyda keser. Adres uzayı sabit boyutlu **sayfalara (page)**, fiziksel bellek aynı boyutta **sayfa çerçevelerine (page frame)** bölünür ve her sayfa her boş çerçeveye uyar.

Az önceki üç boşluğa 4KB'lik çerçevelerle bak: altı boş çerçeve eder, 20KB'lik istek beşini alır, yan yana olmaları gerekmez. Süreçlere yer ayırırken dış parçalanma kalmaz, çünkü istenen her zaman tek tek çerçevelerdir. Bizim süreç 1KB'lik sayfalarla 0, 4 ve 15 numaralı sayfaları kullanır, yani yine 3KB tutar; üç sayfanın hangi çerçevelere düştüğü önemsizdir.

Bunun karşılığında her sayfanın hangi çerçevede durduğu bir yere yazılmalıdır. Bu kayda **sayfa tablosu (page table)** denir. Her sürecin kendi 0 numaralı sayfası vardır ve bunlar ayrı çerçevelerdedir; ortak bir tabloda ikisi aynı satıra düşerdi. Bu yüzden tablo süreç başınadır. Donanım tablonun başlangıç adresini bir taban yazmacından okur; süreç değişince çekirdek bu yazmacı da değiştirir.

Sanal adresin üst bitleri **sanal sayfa numarası (virtual page number, VPN)**, alt bitleri sayfa içindeki **ofsettir (offset)**. Donanım VPN'i tabloya indis olarak verir ve **fiziksel çerçeve numarasını (physical frame number, PFN)** okur. Ofset ise hiç çevrilmez: sayfa çerçeveye bütün hâlinde konur, bu yüzden sayfanın 5. baytı çerçevenin de 5. baytıdır.

Küçük ama tam bir örnek alalım: 64 baytlık bir adres uzayı, 16 baytlık sayfalar ve sekiz çerçevelik, yani 128 baytlık bir fiziksel bellek. Sanal adres 6 bittir. 16 = 2⁴ olduğu için alttaki 4 bit ofset, üstteki 2 bit VPN'dir. Sanal adres 21 ikilik tabanda 010101'dir: VPN = 01 = 1, ofset = 0101 = 5. Tablo sanal sayfa 1'i çerçeve 7'ye eşliyorsa fiziksel adres 7 × 16 + 5 = 117 olur (Şekil 1).

Donanım burada çarpma ve toplama bile yapmaz. Çerçeveler sayfa boyutunun katlarından başlar ve sayfa boyutu ikinin kuvvetidir; çerçeve numarasının bitlerini ofsetin önüne yazmak yeter. 111 ile 0101 yan yana gelince 1110101, yani 117 çıkar. Gerçek sistemlerde yaygın olan 4KB'lik sayfada ise 4096 = 2¹² olduğu için ofset 12 bittir.

![Sanal adres 21'in fiziksel adres 117'ye çevrilişi, üç satırda. Üstte 6 bitlik sanal adres 010101: vurgulu ilk iki bit sayfa numarası (VPN), kalan dört bit ofset; yanında 64 bayt, 4 sayfa yazıyor. Ortada dört satırlık sayfa tablosu: 0'dan 3'e, 1'den 7'ye, 2'den 5'e, 3'ten 2'ye; VPN'den gelen ok tabloya giriyor, 1'den 7'ye satırı vurgulu. Altta 7 bitlik fiziksel adres 1110101: ilk üç bit çerçeve numarası, son dört bit ofset; yanında 128 bayt, 8 çerçeve yazıyor. Ofset bitlerinden aşağı düz bir ok iniyor: ofset çevrilmez, aynen kopyalanır. En altta 7 × 16 + 5 = 117; sayfa da çerçeve de 16 bayttır](assets/adres-cevirisi.svg "Şekil 1 — Sanal adres ikiye ayrılır: numara çevrilir, ofset olduğu gibi kalır")

En basit sayfa tablosu, hash makalesindeki **doğrudan erişim dizisidir**: VPN dizinin indisidir ve çeviri tek bir okumadır. Bedeli de orada gördüğümüz bedeldir. Dizi, sürecin kullandığı sayfa sayısı kadar değil, olası sayfa sayısı kadar satır ister.

Tablonun satırına **sayfa tablosu girdisi (page-table entry, PTE)** denir ve içinde çerçeve numarasından fazlası vardır. **Geçerlilik biti (valid bit)** o sayfanın kullanılıp kullanılmadığını söyler. Adres uzayının boş ortasındaki sayfalar geçersiz işaretlenir ve onlara hiç çerçeve ayrılmaz; program böyle bir sayfaya erişirse donanım istisna doğurur ve işletim sistemi süreci genellikle sonlandırır. **Koruma bitleri (protection bits)** sayfanın okunabilir, yazılabilir ya da çalıştırılabilir olduğunu belirtir; izin verilmeyen erişim de istisnayla biter. Aynı girdide bulunma (present), kirlilik (dirty) ve kullanım (reference) bitleri de durur; onlar belleğin yetmediği durum içindir.

Sınır yazmacının işini artık tablo görür. Süreç yalnız sanal adres kullanabilir ve tablosunda yazmayan bir çerçeveye götüren hiçbir sanal adresi yoktur. Tabloyu da yerini tutan yazmacı da yalnız çekirdek değiştirebilir. Çekirdek isterse iki sürecin tablosuna aynı çerçeveyi yazar; ortak bir kitaplığın kodu bellekte böyle tek kopya durur.

İç parçalanma ise bitmez. Her bölgenin (kod, heap, yığın) son sayfası yarım kalabilir; bölge başına kayıp bir sayfadan azdır. Sürecimizi 1KB yerine 4KB'lik sayfalarla yerleştirirsen üç bölge üç sayfa, yani 12KB tutar ve bunun 9KB'si boş kalır.

## Tablo çok büyük: çok düzeyli sayfa tablosu

32 bitlik bir adres uzayı ve 4KB'lik sayfalar düşün: ofset 12 bit, VPN 20 bittir, yani süreç başına 2²⁰, yaklaşık bir milyon girdi vardır. Her girdi 4 bayt tutsa tablo **4MB** eder; 100 süreç çalışıyorsa yalnız çeviri için **400MB** gerekir. 48 bitlik adres uzayında 8 baytlık girdilerle aynı tablo süreç başına 512GB olurdu. Böyle bir tablo MMU'ya sığmaz; bellekte durur, işlemcide yalnız başlangıç adresi tutulur.

İsraf, tablonun **çoğunun geçersiz** olmasındadır: boş ortanın her sayfası için bir girdi tutulur ve hepsi aynı şeyi söyler. Graf makalesinde seyrek bir grafın matrisi de neredeyse bütünüyle sıfır saklıyordu ve çare yalnız var olan kenarları tutmaktı. Burada da tabloyu sayfa boyutunda parçalara böler ve **içinde hiç geçerli girdi olmayan parçaya yer ayırmayız**.

Hangi parçanın nerede olduğunu yeni bir sayfa tutar: **sayfa dizini (page directory)**. Dizin girdisi ya parçanın yerini gösterir ya da "bu aralıkta geçerli sayfa yok" der. Dizinden parçalara dallanan bu ağaca **çok düzeyli sayfa tablosu (multi-level page table)** denir. Parçaların tam bir sayfa boyunda olması ayrıca yerleştirmeyi kolaylaştırır: her parça boş herhangi bir çerçeveye konur, 4MB'lik bitişik yer aranmaz.

Kazancı küçük bir örnekte sayalım: 16KB'lik bir adres uzayı, 64 baytlık sayfalar. Tek parça duran **lineer tablo (linear page table)** 256 girdi tutar; girdi başına 4 bayttan 1024 bayt, yani 16 sayfa eder. Süreç yalnız en baştaki birkaç sayfayı (kod ve heap) ve en sondaki ikisini (yığın) kullanıyorsa bu 16 parçanın ikisinde geçerli girdi vardır. İki düzeyli yapı **3 sayfa** ayırır: bir dizin, iki parça, toplam 192 bayt (Şekil 2).

![İki panelli şema. Sol panel 256 girdilik lineer tabloyu on altı üst üste hücreyle çiziyor: yalnızca tablo sayfası 0 ve tablo sayfası 15 geçerli, aradaki 14 sayfa geçersiz, ama hepsi ayrılır: 16 sayfa = 1024 bayt. Sağ panel iki düzeyli tabloyu çiziyor, dizin artı iki parça, 3 sayfa. Bir sayfa tutan sayfa dizininin yalnızca ilk ve son hücresi vurgulu; ilkinden çıkan ok tablo sayfası 0'a, sonuncusundan çıkan ok tablo sayfası 15'e gidiyor. Aradaki not: geçersiz dizin girdisi için hiç sayfa ayrılmaz. Alt satırlar: lineer yapı 1024 bayt, iki düzeyli yapı 192 bayt, beş kattan fazla tasarruf; bedeli çeviri için bir yerine iki bellek okuması, RISC-V Sv39'da üç düzey, üç okuma](assets/cok-duzeyli-tablo.svg "Şekil 2 — Tabloyu ağaca çevirmek: geçersiz parçaya hiç yer ayrılmaz")

Bir adres bu ağaçtan şöyle geçer. Yığındaki 16256 adresi 14 bitle 1111 1110 000000'dır. İlk dört bit dizinin 15. girdisini seçer; orada son parçanın yeri yazar. Sonraki dört bit o parçanın 14. girdisini seçer; orada çerçeve numarası yazar. Son altı bit ofsettir. Çerçeve 55 ise fiziksel adres 55 × 64 + 0 = 3520'dir. Yer kazancı böylece zamanla ödenir: çeviri tek okumayla değil, **düzey sayısı kadar** okumayla yapılır.

Aynı hesap 32 bitlik örnekte daha çok kazandırır. Orada bir parça 1024 girdi tutar ve 1024 × 4KB = 4MB'lik adres aralığını karşılar. Kod ile heap ilk 4MB'ye, yığın son 4MB'ye sığıyorsa tablo 4MB yerine 12KB tutar: bir dizin, iki parça.

Kazanç, az sayfa kullanmaktan değil, boşluğun büyük parçalar hâlinde durmasından gelir. 16KB'lik örnekte 16 sayfa kullanan iki süreç düşün. Birinin sayfaları tek bir parçaya düşüyorsa tablosu 2 sayfadır. Ötekinin sayfaları serpilmişse ve her parçaya bir tane düşüyorsa 16 parçanın hepsi ayrılır; dizinle birlikte 17 sayfa eder, lineer tablodan bir fazla.

Düzey sayısını, bir sayfaya kaç girdi sığdığı belirler. 32 bitte girdi 4 bayttır, 4KB'lik sayfaya 1024 = 2¹⁰ girdi sığar; 20 bitlik VPN iki düzeye bölünür. xv6'nın koştuğu RISC-V Sv39 kipinde sanal adresin alt 39 biti kullanılır ve girdi 8 bayttır. Sayfaya 512 = 2⁹ girdi sığdığı için bir düzey 9 bit harcar; 12 bit ofsetten kalan 27 bit üç düzey ister. Adres uzayının yalnız başındaki birkaç sayfayı kullanan bir programda üst dizinin 511 girdisi geçersizdir; 511 ara dizin ve onların altındaki 511 × 512 alt dizin hiç ayrılmaz. Karşılığında işlemci her çeviride üç girdi okur. x86-64 aynı yolla 48 biti dört düzeyde karşılar.

## Erişim çok yavaş: TLB

Tablo bellekte durduğu için lineer tabloda her veri erişimi iki, üç düzeyli tabloda dört bellek erişimi eder. Çare bir **önbellektir (cache)**: az önce kullanılanı elinin altında tutan küçük ve hızlı bir saklama yeri.

MMU'nun içinde son çevirileri saklayan küçük bir donanım yapısı vardır: **adres çevirisi önbelleği (translation-lookaside buffer, TLB)**. Donanım VPN'i önce orada arar. Çeviri oradaysa (**isabet, TLB hit**) tabloya hiç bakılmaz. Orada değilse (**ıska, TLB miss**) tablo gezilir, bulunan çeviri TLB'ye konur, yer yoksa eskilerden biri atılır ve komut yeniden denenir. Asıl kayıt hep tablodur; TLB onun küçük bir kısmının kopyasını tutar.

Iskada tabloyu x86, Arm ve RISC-V'de donanım kendisi gezer; buna **donanım yönetimli TLB (hardware-managed TLB)** denir. MIPS gibi bazı işlemcilerde donanım yalnız istisna doğurur, tabloyu gezmek işletim sistemine kalır.

Bu kadar küçük bir yapının yetmesi, programların belleğe gelişigüzel dokunmamasındandır. Bu alışkanlığa **yerellik (locality)** denir ve iki biçimi vardır. Program az önce kullandığı bir adresi çoğu kez yakında yine kullanır: **zamansal yerellik (temporal locality)**. Bir adresten sonra da çoğu kez yakınındakine geçer: **uzamsal yerellik (spatial locality)**.

İkisini on elemanlık bir dizide sayalım: 16 baytlık sayfalar, 4 baytlık tamsayılar, dizi sanal adres 100'den başlıyor. 6 × 16 = 96 olduğu için 100, sayfasının içinde ofset 4'e düşer; ilk sayfaya üç, sonrakine dört, sonuncusuna üç eleman sığar. Diziyi sırayla gezince ıska, isabet, isabet, ıska, isabet, isabet, isabet, ıska, isabet, isabet olur: yüzde 70 isabet. Elemanlar aynı sayfada komşu olduğu için yalnız sayfanın ilk elemanı ıska yapar. Program aynı diziyi yeniden gezerse ve çeviriler hâlâ TLB'deyse hepsi isabet eder. Gerçek boyda oran büyür: 4KB'lik sayfaya 1024 tamsayı sığar, sıralı tarama sayfa başına tek ıska yapar ve isabet **yüzde 99,9** olur (hesap; ölçüm değil).

Bunun kazancını, bütün bellek erişimlerini eşit süreli sayan basit bir hesapla görebilirsin. İsabette bir erişim vardır, verinin kendisi. Iskada buna düzey sayısı kadar tablo okuması eklenir:

```
ortalama erişim = 1 + ıska oranı × düzey sayısı
```

Üç düzeyli tabloda TLB olmasa her veri erişimi 4 bellek erişimi ederdi. Yüzde 99 isabet bunu 1 + 0,01 × 3 = 1,03'e, yüzde 99,9 isabet 1,003'e indirir.

Aynı hesap TLB'nin ne zaman yetmediğini de gösterir. 4 baytlık tamsayılardan 1024 × 1024'lük bir matris satır satır saklansın; 4KB'lik sayfayla her satır tam bir sayfadır. Satır satır gezersen sayfa başına bir ıska alırsın. Sütun sütun gezersen her adımda sayfa değişir ve aynı sayfaya ancak 1024 adım sonra dönersin; 64 girdilik bir TLB o çeviriyi çoktan atmıştır. Okunan sayılar aynıdır, ama artık her erişim ıskadır ve ortalama yeniden 4'e çıkar.

Bir TLB'nin aynı anda karşılayabildiği bellek, girdi sayısı × sayfa boyutudur; buna TLB kapsamı (TLB coverage) denir. 64 girdi 4KB'lik sayfalarla 256KB eder, matris ise 4MB'dir. Güncel işlemciler bu yüzden arkaya daha büyük bir ikinci düzey koyar: Arm'ın Cortex-A76'sında birinci düzey veri için 48, ikinci düzey 1280 çeviri tutar. İkinci düzey bu matrisin 1024 sayfasını taşır; kenarı 2048'e çıkarınca tarama aynı sayfaya dönmeden önce 2048 ayrı sayfaya dokunur ve o da yetmez.

## Bağlam anahtarı TLB'yi ne yapar?

TLB'deki çeviriler **yalnız o an koşan süreç için** anlamlıdır. P1'in 10 numaralı sanal sayfası çerçeve 100'e, P2'ninki çerçeve 170'e eşleniyorsa ve iki çeviri de TLB'de duruyorsa donanım 10 numaralı sayfa sorulduğunda hangisini vereceğini bilemez. Yanlışını verirse P2, P1'in belleğini okur; koruma çöker.

Birinci çözüm, bağlam anahtarında TLB'yi **boşaltmaktır**. Donanım yönetimli TLB'lerin bir kısmı, tablonun taban yazmacı değişince bunu kendiliğinden yapar; RISC-V'de ayrı bir komut gerekir. Sonuç doğrudur ama her süreç işe kendi kod ve veri sayfaları için baştan ıska yiyerek başlar.

İkinci çözüm, her TLB girdisine kimin çevirisi olduğunu söyleyen bir numara eklemektir: **adres uzayı tanımlayıcısı (address space identifier, ASID)**. İki sürecin çevirileri TLB'de birlikte durabilir, çünkü donanım yalnız o anki numarayı taşıyan girdiye bakar. Bağlam anahtarında TLB boşaltılmaz; çekirdek sıradaki sürecin tablo adresini ve ASID'ini yazar. Numara süreç kimliğinden kısadır; Sv39'da en çok 16 bit tutar.

Aynı sürecin iş parçacıkları tek bir sayfa tablosunu kullanır. Aralarında geçerken tablo değişmez, TLB'deki çeviriler de geçerli kalır. İş parçacığı geçişinin süreç geçişinden ucuz olmasının somut bir nedeni budur.

## Mülakatta nasıl görünür

Bu konuyu tek bir beceri taşır: adresin bitlerini bölmek ve her parçanın hangi yapıya indis olduğunu söylemek. Aşağıdaki dört soruyu bu yazı için kurdum; önce kâğıtta çöz, sonra cevaba bak.

**Çevir.** Sayfa 1KB, sürecin 4 numaralı sayfası 7. çerçevede. Sanal adres 4200 nereye gider?

4200 = 4 × 1024 + 104. Sayfa numarası 4, ofset 104; fiziksel adres 7 × 1024 + 104 = 7272. Bölütlemede 104'ü heap'in 34KB'lik tabanına eklemiştik, burada 7. çerçevenin başına ekledik. İki düzende de yanlış aynıdır: 4200'ün tamamını eklemek.

**Say.** 32 bit adres, 4KB sayfa, 4 baytlık girdi. Süreç adres uzayının ilk 8MB'sini ve son 4MB'sini kullanıyor. İki düzeyli tablo ne kadar yer tutar, bir TLB ıskası kaç okuma ekler?

Bir parça 4MB'lik aralığı karşılar; ilk 8MB iki, son 4MB bir parça ister. Dizinle birlikte 4 sayfa, 16KB eder; lineer tablo 4MB'dir. Iska iki okuma ekler: dizin ve parça.

**İspatla.** Dizini tek sayfaya sığan iki düzeyli bir tablo, N parçalık lineer tablodan ancak ve ancak en az iki parça bütünüyle boşsa küçüktür.

Dolu parça sayısı k olsun. İki düzeyli yapı 1 + k, lineer yapı N sayfa tutar. 1 + k < N eşitsizliği k ≤ N − 2 ile aynıdır, yani boş parça sayısı N − k en az 2'dir. Tek boş parçada iki yapı eşittir; hiç boş parça yoksa dizin fazladan yüktür.

**Açıkla.** Sayfa boyutu neden 1KB ya da 16KB değil de çoğunlukla 4KB?

Sayfa büyüdükçe tablo kısalır ve TLB kapsamı artar, ama her bölgenin son sayfasındaki israf büyür. 1MB'lik tek bir bölge, 8 baytlık girdi ve son sayfada ortalama yarım sayfa boşluk varsayalım. 1KB'lik sayfada 1024 girdi 8192 bayt, boşluk 512 bayt, toplam 8704 bayttır. 4KB'de 2048 + 2048 = 4096, 16KB'de 512 + 8192 = 8704 bayt eder. İki uç da pahalıdır; bölge büyüdükçe en ucuz boy da büyür.

Bu hesap yalnız yeri sayar, TLB'yi saymaz. İşlemcilerin 4KB'nin yanında 2MB gibi büyük sayfalar sunmasının asıl nedeni ise TLB'dir: tek girdi 2MB'lik yeri karşılar, 64 girdinin kapsamı 256KB'den 128MB'ye çıkar. 4KB'nin yerinde kalmasının bir nedeni de uyumluluktur: RISC-V belirtimi bu boyu, var olan düşük düzeyli yazılımın taşınmasını kolaylaştıracağı için seçtiğini yazar.

Bölümün CMPE322 tanımı sayfalama ile bölütlemeyi adıyla sayar. Silberschatz'ın kitabından çalışıyorsan konu onuncu baskıda 9., dokuzuncu baskıda 8. bölümdür.

### Sırada ne var

Buraya kadar adres uzayının tamamının fiziksel belleğe sığdığını varsaydık. Sığmazsa ne olur?

## Kaynakça

- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 13: The Abstraction: Address Spaces — adres uzayının çalışan programın bellek görüntüsü olarak tanımı ve 16KB'lik örnek düzen (heap artan, yığın azalan adreslere doğru büyür; bu bir uzlaşımdır); sanallaştırmanın üç hedefi: saydamlık, verimlilik ve koruma. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 15: Mechanism: Address Translation — taban ve sınır düzeneği; 32KB'ye yerleştirilen 16KB'lik süreç (128 → 32896, 15KB → 47KB) ve 16KB'ye yerleştirilen 4KB'lik süreç (3000 → 19384, 4400 hata); sınıra eşit adresin de geçersiz sayılması; bütün adres uzaylarının aynı boyda olduğu varsayımı; yazmaçları değiştiren komutların ayrıcalıklı olması. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-mechanism.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 16: Segmentation — bölüt başına taban–sınır çifti; kodu 32KB'de, heap'i 34KB'de olan yerleşim ve 100 → 32868, 4200 → 34920 çevirileri (kaynakta kod 2KB, heap 3KB'dir; burada bölüt boyları 1KB alındı); bölütün üst bitlerle seçilmesi; yığının geriye büyümesi; bölütleme hatası adının kökeni; toplam 24KB boşken 20KB'lik isteğin karşılanamaması; seyrek heap sorunu. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-segmentation.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 17: Free-Space Management — ilk, en iyi ve en kötü uyan kurallarının 10, 30 ve 20 birimlik boşluklarda 15 birimlik istekle karşılaştırılması. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 18: Paging: Introduction — sayfa ve çerçeve tanımları; 64 baytlık adres uzayı ve 128 baytlık fiziksel bellekle 21 → 117 çevirisi; süreç başına sayfa tablosu, geçerlilik biti, koruma bitleri ve öteki girdi bitleri; geçersiz sayfaya erişimin işletim sistemine geçmesi; 2²⁰ girdi × 4 bayt = 4MB ve 100 süreçte 400MB hesabı. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 20: Paging: Smaller Tables — sayfa dizini ve çok düzeyli tablo; 16KB'lik adres uzayı ve 64 baytlık sayfalarla on altı sayfa yerine üç sayfa ayrılması; 16256 (0x3F80) adresinin çerçeve 55 üzerinden 3520'ye (0xDC0) çevrilmesi; yer kazancının zamanla ödenmesi; birden çok sayfa boyu sunmanın asıl nedeninin TLB'nin yükünü azaltmak olması. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-smalltables.pdf)
- Cox, R., Kaashoek, F. & Morris, R. *xv6: a simple, Unix-like teaching operating system* (RISC-V sürümü, 5. sürüm), Chapter 3: Page tables — Sv39 kipinde sanal adresin alt 39 bitinin kullanılması, üç düzeyli ağaç, 512 girdilik tablo sayfası; yalnız ilk birkaç sayfası kullanılan bir programda 511 ara dizin ile 511 × 512 alt dizinin ayrılmaması; her çeviride üç girdi okunması. MIT 6.1810, 2025. [Bağlantı](https://pdos.csail.mit.edu/6.828/2025/xv6/book-riscv-rev5.pdf)
- Linux çekirdek belgeleri. *5-level paging* — dört düzeyli x86-64 sayfalamasının 256 TiB (2⁴⁸ bayt) sanal adres uzayıyla sınırlı olması. Aralık 2026'da bakıldı. [Bağlantı](https://docs.kernel.org/arch/x86/x86_64/5level-paging.html)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 19: Paging: Faster Translations (TLBs) — isabet ve ıska akışı; on elemanlı dizide yüzde 70 isabet; ikinci turdaki isabetin TLB'nin yeterince büyük olmasına bağlanması; iki yerellik türü; donanım ve işletim sistemi yönetimli TLB'ler; P1 ile P2'nin 10 numaralı sayfaları, TLB'yi boşaltma ve ASID; TLB kapsamı. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf)
- Arm. *Arm Cortex-A76 Core Technical Reference Manual* — veri için 48 girdilik tam çağrışımlı birinci düzey, 1280 girdilik 5 yollu ikinci düzey TLB; tabloyu gezen donanım. [Bağlantı](https://documentation-service.arm.com/static/602fa9141e2cbd4091013c48)
- RISC-V International. *The RISC-V Instruction Set Manual, Volume II: Privileged Architecture*, "Supervisor-Level ISA" — ASID ile tablo adresinin aynı yazmaçta birlikte değişmesi, Sv39'da ASID'in en çok 16 bit olması; çevirilerin SFENCE.VMA komutuyla geçersiz kılınması; 4KB'lik sayfa boyunun seçilme gerekçesi ve daha büyük sayfalar. Aralık 2026'da bakıldı. [Bağlantı](https://github.com/riscv/riscv-isa-manual/blob/main/src/priv/supervisor.adoc)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE322 — Operating Systems* — katalog tanımındaki "memory management, swapping, multiple partitions. Paging, segmentation" ifadesi; Aralık 2026'da bakıldı. Boğaziçi Üniversitesi. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe322/)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts* — Main Memory bölümü onuncu baskıda 9., dokuzuncu baskıda 8. sıradadır; içindekiler tablolarından doğrulandı. John Wiley & Sons. [Bağlantı](https://www.os-book.com/OS10/toc-dir/toc.pdf)
