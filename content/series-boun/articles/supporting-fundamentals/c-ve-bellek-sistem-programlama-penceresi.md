---
article_id: article_0a3ffcc2-e270-476a-bcb0-d9af6912c388
title: "C ve Bellek: Sistem Programlama Penceresi"
slug: c-ve-bellek-sistem-programlama-penceresi
category: supporting-fundamentals
level: advanced
reading_order: 38
summary: "C'de elindeki adres, oraya yazıp yazamayacağını, onu izlemenin kaça mal olduğunu ve ne zamana kadar geçerli kaldığını söylemez. Yazı bu üç cevabın nerede durduğunu, gigabaytlık bir sürecin de neden kopyalanmadan çoğaltılabildiğini gösteriyor."
tags:
  - c-dili
  - adres-uzayi
  - isaretci
  - malloc
  - fork
content_hash: sha256:1db07da6841d51a91852bd21f556350a52a68569b4c9c71bb3020935b10e45cf
classification_version: 1
classification_batch: 12
revised_at: "2026-12-24"
revision_note: "Bağlı listeyi yavaşlatanın işaretçi değil saçılma olduğu, yığının tek sayfa olmadığı ve exec'in eski kodun üzerine yazmadığı düzeltildi; adres uzayı şekli yenilendi."
---
## Kavramın programcıdaki karşılığı

`char *s = "abc"; s[0] = 'X';` satırını derleyici kabul eder. Linux'ta çalıştırdığında program o satırda durur ve ekranda "Segmentation fault" yazar. Adres geçerli, komut sıradan bir yazma; yine de yazma gerçekleşmez.

C'de elindeki işaretçi (pointer) yalnızca bir adrestir. Adres sana üç şeyi söylemez: oraya yazabilir misin, onu izlemek kaça mal olur, ne zamana kadar geçerli? Yüksek seviyeli bir dilde bu soruları dil senin yerine çözer. C'de cevaplar adresin dışında durur ve onları senin bilmen gerekir. `fork`'un gigabaytlık bir süreci belleğini kopyalamadan çoğaltabilmesi de ilk sorunun cevabına dayanır.

Yanlış cevabın bedeli de değişir: en iyi ihtimalle program o satırda durur, en kötüsünde hiçbir şey olmaz ve yanlış sonuç üretir.

## Bir sürecin adres uzayı düzeni

Adres uzayı, sürecin adresleyebildiği bellektir. Sayfa tablosu onu sayfa sayfa fiziksel belleğe bağlar ve her girdide, o sayfaya ne yapılabileceğini söyleyen izin bitleri tutar. Şekil 1 aynı bölgeleri iki sistemde gösteriyor: MIT'nin ders için yazdığı küçük Unix benzeri sistem xv6 ve Linux.

![İki dikey sütun, ikisinde de adresler aşağıdan yukarı artıyor ve en altta adres 0 yazıyor. Soldaki xv6 sütununda aşağıdan yukarı: kod (oku, çalıştır); veri (oku, yaz); kesik çizgili koruma sayfası (erişilemez); tek sayfalık yığın (oku, yaz); yukarı büyüyen heap (oku, yaz); eşlenmemiş boşluk. Sağdaki sadeleştirilmiş Linux sütununda aşağıdan yukarı: eşlenmemiş kısım; kod (oku, çalıştır); veri (oku, yaz); yukarı büyüyen heap (oku, yaz); eşlenmemiş boşluk; kesik çizgili koruma aralığı (erişilemez); en üstte aşağı büyüyen yığın (oku, yaz). Alttaki not: xv6'da yığının altında veri durur, koruma sayfası ikisinin arasına girer.](assets/adres-uzayi-duzeni.svg "Şekil 1 — Aynı bölgeler, aynı izinler, iki ayrı düzen")

**Kod** bölgesi (text segment) okunur ve çalıştırılır ama **yazılamaz**. **Veri, yığın ve heap** okunur ve yazılır ama çalıştırılamaz.

Kod yazılabilir olsaydı ne olurdu? **Null işaretçi**, hiçbir yeri göstermeyen işaretçidir ve alışılmış makinelerde değeri 0'dır. xv6'da kod tam 0 adresinden başlar. Yazılabilir olsaydı null'a yapılan bir yazma ilk komutları bozar, program bozuk komutlarla sürer ve hata, sebebinden çok uzakta patlardı. Linux daha da sakınır: adres uzayının en altını hiç eşlemez, null'dan okumak bile süreci sonlandırır. Baştaki `"abc"` de aynı korumaya çarptı; derleyici sabit metinleri yazmaya kapalı sayfalara koyar.

İşlemci izin verilmeyen erişimi yürütmez, bir **sayfa hatası (page fault)** doğurur. Sanal bellek makalesinde sayfa hatasının nedeni sayfanın o an bellekte olmamasıydı, burada iznin olmaması. İkisi de çekirdeğe aynı yoldan gelir ve ne yapılacağına çekirdek, o bölge için tuttuğu kayda bakarak karar verir. Erişim yasalsa eksiği giderir ve komut baştan çalıştırılır. Yasaksa süreci sonlandırır; ekranda gördüğün **bölütleme hatası (segmentation fault)** budur.

Verinin çalıştırılamaması ise saldırıya karşıdır. Hiçbir program bilerek kendi verisine atlamaz, ama girdiyi hazırlayan biri bunu ona yaptırabilir. Program dışarıdan gelen baytları yığındaki bir diziye okur. Dizi taşarsa bu baytlar fonksiyonun dönüş adresinin üstüne yazılabilir ve fonksiyon dönünce işlemci, saldırganın seçtiği adrese gider. Orası bir veri sayfasıysa daha ilk komutta sayfa hatası doğar. Önlem saldırıyı zorlaştırır, bitirmez: saldırgan programı kendi kodundaki bir yere de atlatabilir. Koruma, güvenlik ve Linux makalesindeki **en az ayrıcalık ilkesi** burada sayfa düzeyinde işler: her bölge yalnız işine yeten izni alır.

**Yığın (stack)** aşağı doğru büyür; her fonksiyon çağrısı yerel değişkenleri ve dönüş adresi için bir parça ekler. xv6 yığına tek bir sayfa verir. Linux'ta varsayılan sınır 8 MB'tır ve sayfalar kullanıldıkça eklenir. Yığının altında erişime kapalı bir **koruma sayfası (guard page)** durur. Sonsuz özyineleme ona basınca sayfa hatası doğar ve süreç, alttaki veriyi sessizce bozmadan durur. Koruma ancak taşma o sayfaya değerse işler: büyük bir yerel dizi tek sayfanın üstünden atlayabilir. Linux bu yüzden arada bir sayfa yerine 1 MB'lık bir aralık bırakır.

**Heap bölgesi** yukarı doğru büyür. Bir terim uyarısı gerekli: heap sözcüğü bu seride öncelik kuyruğu makalesinde bir **veri yapısının** adı olarak yerleşti; buradaki heap ise programın çalışırken istediği belleğin ayrıldığı **bölgedir**. İki kavramın ortak yanı yalnızca sözcüktür ve İngilizce kaynaklar ikisine de *heap* der. Yer ayırmaktan söz ediliyorsa bölge, en küçük ya da en büyük elemanı çekmekten söz ediliyorsa veri yapısı kastedilir.

İş parçacıkları kodu, heap bölgesini ve açık dosyaları paylaşır, **yığını paylaşmaz**; çünkü her birinin kendi çağrı zinciri vardır. Yine de yığınlarının arasında duvar yoktur: aynı adres uzayında durdukları için biri ötekinin yerel değişkenine adresiyle yazabilir. İki ayrı süreç bunu yapamaz.

## İşaretçinin gerçek maliyeti

İzin varsa işaretçiyi izleyebilirsin. Sıradaki soru bunun bedeli. Bir diziyi de bir bağlı listeyi de baştan sona gezmek n adımdır. İkisini ayıran, **çevrim cinsinden** sayımdır.

Önce yer. 64 bitlik bir makinede bir işaretçi 8 bayttır. Dört baytlık bir tam sayıyı ve sıradaki düğümün adresini tutan düğüm 12 bayt veri taşır ama 16 bayt yer kaplar: derleyici, 8 baytlık işaretçi 8'in katı bir adrese düşsün diye araya 4 bayt boşluk koyar. Buna **hizalama (alignment)** denir. Aynı sayı dizide 4 bayttır, yani bağlı liste dört kat yer kaplar.

Asıl fark yerde değil, trafikte. Önbellek satırı 64 bayttır ve bir satıra 16 tam sayı sığar. Bir diziyi baştan sona dolaşan kod, her 16 elemanda **bir** satır getirir; geri kalan 15 erişim birinci düzeyden gelir. Düğümleri bellekte dağılmış bir bağlı listeyi dolaşan kod ise her düğüm için **ayrı** bir satır getirir ve getirdiği satırın büyük kısmını kullanmaz.

Bir milyon tam sayı için hesabı yapalım; aritmetik benim, varsayımlarım da açık: her ıska ana belleğe iniyor, isabet 3 çevrim, ıska 240 çevrim, ön getirme yok. İki sayı önceki makaledeki tablodan, 2007 tarihli bir kaynağın Pentium M için verdiği değerlerden geliyor. Kendi makinende ikisi de farklı çıkar.

| Yapı | Iska sayısı | İsabet sayısı | Toplam çevrim |
|---|---|---|---|
| Dizi, baştan sona | 62.500 | 937.500 | 17.812.500 |
| Bağlı liste, dağınık | 1.000.000 | 0 | 240.000.000 |
| Bağlı liste, düğümler art arda | 250.000 | 750.000 | 62.250.000 |

Dağınık listenin diziye oranı 13,5. Asimptotik sınıf her iki dolaşmada da Θ(n)'dir; büyük O aynıdır, sabitler on üç kat farklıdır. Fark, bir ıskanın kaç elemana bölündüğünden gelir. Dizide on altı eleman paylaşır ve eleman başına (240 + 15 × 3) ÷ 16 ≈ 17,8 çevrim düşer; dağınık listede her eleman 240'ı tek başına öder. Eleman büyüdükçe fark kapanır. Bir satırı tek başına dolduran 64 baytlık elemanda dizi de her adımda ıskalar ve bu hesapta üstünlüğü kalmaz.

Son satır suçluyu ayırıyor. Orada da işaretçi izleniyor ama düğümler art arda durduğu için bir satırı dört düğüm paylaşıyor; düğüm başına bedel yaklaşık 62 çevrime, fark 3,5 kata iniyor. Pahalı olan işaretçi değil, düğümlerin saçılmış olmasıdır. Donanımın ön getirmesi farkı daha da açar: sıralı erişimde sıradaki satırı kod istemeden getirir, saçılmış düğümlerde ise izleyebileceği bir düzen bulamaz. Drepper 2007'de başka bir işlemcide, Pentium 4'te, önbelleğe sığmayan bir listeyi ölçtü: düğümler sıralı dizilince düğüm başına 9 çevrim, rastgele dizilince 450 çevrim ve üstü.

"Dizi mi, bağlı liste mi?" sorusunu bu yüzden iki adımda cevapla. Önce hangi işlemi yapacağına bak: araya ekleme mi, indisle erişim mi? Sonra yapıyı ne sıklıkla baştan sona gezeceğine ve düğümlerin bellekte nasıl duracağına. Liste gerekiyorsa düğümleri tek tek değil, tek bir büyük bloğun içinden art arda almak farkın çoğunu geri verir.

## Yığın mı, heap mi

Üçüncü soru adresin ne zamana kadar geçerli olduğuydu. Cevabı o yeri kimin ayırdığı belirler.

| Ne | Nerede durur | Ne zaman ayrılır | Ne zaman gider |
|---|---|---|---|
| Fonksiyon dışında ya da `static` ile tanımlanan değişken | veri bölgesi | program başlarken | program bitince |
| Fonksiyonun yerel değişkeni | yığın | fonksiyon çağrılınca | fonksiyon dönünce |
| `malloc` ile alınan yer | heap | istediğin anda | `free` dediğinde |

Bellekle ilgili her cevapta iki soru vardır: **kim ayırıyor** ve **kim serbest bırakıyor**. Yığında ikisi de derleyicidir; heap'te ikisi de programcıdır; sayfa düzeyinde ikisi de çekirdektir.

Derleyicinin yığındaki işi kısadır. Fonksiyonun başına yığın işaretçisini aşağı kaydıran, sonuna onu geri getiren komutları koyar; bu yüzden yığın belleğine **otomatik bellek** de denir. `malloc` ise uygun bir boş parça bulmak zorundadır, yığından yer almak bu yüzden daha ucuzdur. Geri almak silmek değildir: eski değer, sıradaki çağrı aynı baytların üstüne yazana kadar orada durur.

Klasik bir hata buradan çıkar. Aşağıdaki kodda `&x`, x'in adresidir. `int *x` böyle bir adresi tutan değişkeni tanımlar, `*x` ise o adresteki değerdir. `malloc(n)` heap'ten n bayt ayırıp adresini döndürür, yer yoksa NULL verir.

```c
int *bozuk(void) {
    int x = 42;
    return &x;          /* x dönüşte yok oluyor: sarkan işaretçi */
}

int *dogru(void) {
    int *x = malloc(sizeof(int));
    if (x == NULL) return NULL;
    *x = 42;
    return x;           /* çağıran free etmekle yükümlü */
}
```

`bozuk`, geri alınmış bir yerin adresini döndürür. Artık geçerli olmayan bir yeri gösteren işaretçiye **sarkan işaretçi (dangling pointer)** denir. Derleyici uyarır ama derler; sonrası ona kalmıştır. Denediğimde GCC 16.2 adres yerine NULL döndürdü ve program ilk kullanımda çöktü. GCC 4.8.5'te ise ilk okuma 42 verdi, araya bir `printf` girince aynı adresten başka bir değer okundu. Derlenmek doğruluk kanıtı değildir; bir kez çalışmak da değildir.

## free boyutu nereden biliyor

`free(void *ptr)` imzası bir boyut parametresi almaz. O hâlde kütüphane serbest bırakılacak bölgenin kaç bayt olduğunu nereden bilir?

Cevap, çoğu ayırıcının kullanıcıya verilen bloğun **hemen öncesine** küçük bir **başlık bloğu (header block)** koymasıdır. Başlıkta en azından bölgenin boyutu durur; bütünlük denetimi için sihirli bir sayı da bulunabilir. `free` çağrıldığında kütüphane işaretçiden başlığın boyutu kadar geri gider, sihirli sayı varsa onu doğrular ve boyutu okur.

Kullanıcı N bayt istediğinde kütüphane bu yüzden N baytlık bir boş parça aramaz, **N artı başlık boyutu** kadar bir parça arar. Dosya sistemleri makalesindeki meta veri gibi: veriyi izlemek de yer kaplar. Küçük isteklerde bu pay veriyi geçer. Linux'ta yaygın olan glibc 64 bitte 32 bayttan küçük parça vermez. Yukarıdaki 16 baytlık düğümleri tek tek `malloc` ile alırsan her biri 32 bayt tutar, dizideki 4 baytın sekiz katı.

Kütüphane yeri yuvarlayarak verir ve başlıklar blokların arasında durur. Aynı hata bu yüzden bazen hiç görünmez, bazen de başka bir satırda patlar. C bir dizginin uzunluğunu saklamaz; sonunu 0 değerli bir baytla işaretler ve `strlen` o baytı saymaz. Kopya için `strlen(s)` bayt ayıran kod bu yüzden bir bayt eksik ayırır. glibc ile denediğimde 5 harflik bir dizgide hiçbir şey olmadı: kütüphane 5 bayt isteyene 24 bayt kullanılabilir yer verdi, taşan sıfır boşluğa düştü. 24 harfte boşluk kalmadı. Aynı sıfır arkadaki bloğun başlığını bozdu, metin yine doğru yazıldı ve program ancak o ikinci blok serbest bırakılırken "free(): invalid pointer" deyip durdu.

*Operating Systems: Three Easy Pieces* yedi yaygın hata sayar ve yedisi de derlenir.

- **Ayırmayı unutmak.** Hedef işaretçiye yer ayırmadan `strcpy` çağırmak; sonuç genellikle bir bölütleme hatasıdır.
- **Yetersiz ayırmak.** Yukarıdaki eksik bayt. Taşan baytları dışarıdan gelen girdi belirliyorsa hata bir güvenlik açığına dönüşür (tampon taşması, *buffer overflow*).
- **İlklemeyi unutmak.** Ayrılan yeri doldurmadan okumak. Orada çoğu zaman programının kendisinin daha önce bıraktığı veri durur.
- **Serbest bırakmayı unutmak.** Bellek sızıntısı (memory leak). Uzun ömürlü programlarda ve işletim sisteminin kendisinde bu ciddi bir sorundur, çünkü sızıntı sonunda belleği tüketir. Çöp toplayan diller de kurtarmaz: bir başvuru duruyorsa hiçbir toplayıcı o bloğu geri almaz.
- **Erken serbest bırakmak.** Serbest bırakılan bloğu kullanmaya devam etmek; sarkan işaretçinin heap'teki hâli.
- **İki kez serbest bırakmak.** Aynı bloğu ikinci kez `free`'ye vermek (*double free*); davranış tanımsızdır, ayırıcının muhasebesi karışır ve program çoğu zaman çöker.
- **`free`'yi yanlış çağırmak.** `free`'ye `malloc`'tan gelmemiş bir değer vermek (*invalid free*); `free` adresin hemen önünde geçerli bir başlık olduğunu varsaydığı için sonuç tehlikelidir.

Derleyici bir kısmında uyarır, bu yüzden `-Wall` açık olsun. `-g -fsanitize=address` ile derlenen program ise serbest bırakılmış bir bloğa dokunduğu anda durur ve satırın numarasını söyler.

`malloc` ve `free` birer sistem çağrısı **değildir**, kütüphane çağrısıdır. Kütüphane, `brk`, `sbrk` ya da `mmap` ile çekirdekten toptan yer alır ve aldığı bu büyük parçaları küçük parçalar hâlinde dağıtır. `free` de bloğu çekirdeğe değil kütüphaneye geri verir; kütüphane onu sıradaki `malloc` için saklar. Bu yüzden `free`'den sonra sürecin kullandığı bellek çoğu zaman düşmez. Serbest bırakılmış bir bloğu okuyan programın çoğu zaman durmaması da bundandır: sayfa hâlâ sürecindir, donanım itiraz etmez. Okuduğun değere ise güvenemezsin. glibc `free` sırasında bloğun ilk baytlarına kendi kaydını yazabilir; blok başka bir `malloc`'a verilince de onun verisini okursun.

Kısa ömürlü bir program `free` çağırmadan çıkarsa bellek sızar mı? Sistemde **iki ayrı bellek yönetimi katmanı** vardır. Birincisi işletim sistemindedir ve süreçlere bellek dağıtıp süreç bitince geri alır; ikincisi sürecin içinde, heap bölgesindedir. Süreç öldüğünde çekirdek kod, yığın ve heap dahil bütün sayfalarını geri alır, yani hiçbir şey kaybolmaz. Buna rağmen alışkanlık olarak serbest bırakmak doğrudur, çünkü kısa ömürlü olduğunu sandığın kod uzun ömürlü bir programın içine taşınabilir.

## Süreç yaratmanın tuhaf arayüzü

Unix'te yeni bir program çalıştırmak için önce kendi sürecinin kopyasını yaratırsın, sonra o kopya kendini başka bir programa dönüştürür. İlk işi `fork`, ikincisini `exec` yapar.

`fork()` çağrıldığında işletim sistemi, çağıran sürecin **neredeyse birebir kopyasını** yaratır. Kopya `main`'den başlamaz; sanki kendisi `fork()` çağırmış gibi hayata gelir. Yani tek bir çağrı **iki kez döner**: ebeveyne çocuğun süreç kimliğini (process identifier, PID), çocuğa sıfır. Ebeveynin birçok çocuğu olabilir, yenisinin kimliğini ancak buradan öğrenir. Çocuğa ise 0 yeter: tek ebeveyni vardır ve onun kimliğini her an sorabilir.

```c
int x = 100;
int rc = fork();
if (rc < 0) {
    /* fork başarısız, çocuk yok */
} else if (rc == 0) {
    x = x + 1;
    printf("çocuk:   x=%d, adresi %p\n", x, (void *)&x);
} else {
    wait(NULL);     /* çocuğun bitmesini bekle */
    printf("ebeveyn: x=%d, adresi %p\n", x, (void *)&x);
}
```

Linux'ta bir çalıştırmanın çıktısı:

```text
çocuk:   x=101, adresi 0x7ffcb61e19b8
ebeveyn: x=100, adresi 0x7ffcb61e19b8
```

Ebeveyn, çocuk 101 yazdıktan sonra okuduğu hâlde 100 gördü. `fork`'un sözü budur: çocuk, belleğin o anki hâlinin ayrı bir kopyasını görür ve sonra birinin yazdığını öteki görmez. Adreslerin aynı olması bununla çelişmez. Yazdırılan adres sanaldır ve iki sürecin sayfa tabloları onu ayrı fiziksel yerlere bağlayabilir.

`wait()` ebeveyni çocuğun bitmesine kadar bekletir ve istersen çıkış kodunu verir. Süreçler makalesindeki zombi de burada temizlenir: biten çocuğun kaydı, ebeveyn sonucu sorana kadar durur. `wait` satırını silersen hangi satırın önce yazılacağı **belirsizdir**; tek işlemcili bir makinede bile çizelgeleyici karar verir. Sayılar ise değişmez, çünkü iki x ayrı bellektedir.

`exec()` büsbütün başka bir şey yapar. Verilen çalıştırılabilir dosyadan yeni bir bellek düzeni kurar: kod ve statik veri dosyadan gelir, heap ve yığın baştan kurulur. Hazır olunca süreci oraya geçirir ve eskisini bırakır. Yeni bir süreç **yaratmaz**; çalışan programı başka bir programa **dönüştürür**, süreç kimliği aynı kalır. Çağrıyı yapan kod artık bellekte olmadığı için dönülecek yer de yoktur: başarılı bir `exec` **hiç dönmez**. Dosya bulunamazsa eski düzen yerinde durur, `exec` −1 döndürür ve sıradaki satır çalışır.

İki çağrının ayrı olması kabuğun işine yarar. `ls > liste.txt` yazdığında kabuk özünde şunu yapar (`execv`, `exec` ailesinin bir üyesidir):

```c
if (fork() == 0) {
    close(1);
    open("liste.txt", O_CREAT | O_WRONLY | O_TRUNC, 0644);
    char *arg[] = { "ls", NULL };
    execv("/bin/ls", arg);
    _exit(127);     /* buraya ancak exec başarısızsa gelinir */
}
wait(NULL);
```

Kabuktan başlatılan süreçte üç dosya açık gelir: 0 girdi, 1 çıktı, 2 hata. `close(1)` deyince 1 boşalır. `open` boştaki en küçük numarayı verir; 0 dolu olduğu için bu 1'dir. Açık dosyalar `exec` boyunca açık kalır, `ls` çıktısını her zamanki gibi 1'e yazar ve dosyaya gittiğinden haberi olmaz. Çocuk, programı başlatmadan önce ortamını hazırlamıştır. `fork` ile `exec` tek bir çağrı olsaydı araya hiçbir satır girmez, bu tür her ayar için çağrıya yeni bir parametre gerekirdi.

## Kopyalarken yazma

`fork()` bir kopya yaratıyorsa, gigabaytlık bir sürecin çatallanması gigabaytlık bir kopyalama demek midir? Naif gerçekleştirim tam olarak bunu yapar: xv6'nın kendi `fork`'u, çocuk için fiziksel bellek ayırıp ebeveynin belleğini oraya kopyalar. Çocuk birazdan `exec` çağıracaksa bu işin neredeyse tamamı boşa gider.

Belleği olduğu gibi paylaşmak da olmaz: çocuk x'i 101 yapınca ebeveyn de 101 görür, `fork`'un sözü bozulurdu. Ama kimse yazmadığı sürece gerçek bir kopya ile paylaşılan sayfa birbirinden ayırt edilemez. Söz ilk yazmada bozulur. Çekirdeğin yalnız o anı yakalaması yeter ve bunu yapacak araç elindedir: sayfanın yazma izni.

Bu yönteme **yazarken kopyalama (copy-on-write)** denir. Başlıktaki yaygın ad işi ters söyler; kopyalarken yazılmaz, yazınca kopyalanır. `fork`, iki sürecin sayfa tablolarını aynı fiziksel sayfalara, yani aynı çerçevelere yöneltir ve yazılabilir sayfaları iki tabloda da **salt okunur** yapar. Okumalar serbesttir. Biri yazmaya kalkışınca şunlar olur:

1. İşlemci sayfa hatası doğurur ve denetim çekirdeğe geçer.
2. Çekirdek bölgenin kaydına bakar. Kayıtta yazma izni varsa izin yalnız paylaşım için kaldırılmıştır, sıradaki adıma geçilir. Kayıtta da yoksa, örneğin adres kod bölgesindeyse, süreç sonlandırılır.
3. Çekirdek yeni bir çerçeve ayırır, eskisinin içeriğini oraya kopyalar, yazan sürecin sayfa tablosundaki girdiyi kopyaya yöneltir ve yazma iznini açar.
4. Hatayı doğuran komut **baştan çalıştırılır**. Bu kez izin vardır, komut sorunsuz biter.

x'in durduğu sayfa için de böyle oldu. Sayfaya ilk yazan süreç kopyayı yaptırdı ve iki x o anda ayrı çerçevelere düştü; çocuğun 101'i bu yüzden ebeveynin 100'üne dokunmadı. Şekil 2 aynı olayı üç sayfalık bir süreçte, çocuk s1 sayfasına yazarken gösteriyor.

![Alt alta iki aşama. Her aşamada üstte ebeveynin s0, s1, s2 girdileri, ortada fiziksel sayfalar, altta çocuğun s0, s1, s2 girdileri var. Birinci aşama, fork'tan hemen sonra: iki tablo da P0, P1 ve P2'yi gösteriyor, her birinin yanında 2 yazıyor. Notlar: kopyalanan veri sayfası 0, yeni kurulan çocuğun sayfa tablosu, her iki tabloda da salt okunur. Arada adımlar yazılı: yazma, sayfa hatası, kopya, komutun baştan çalışması. İkinci aşama, çocuğun ilk yazmasından sonra: çocuğun s1 girdisinden kalın bir çizgi yeni P3 sayfasına gidiyor. Sayılar P0 2, P1 1, P2 2, P3 1. Notlar: ebeveyn s1 hâlâ salt okunur, kopyalanan veri sayfası 1, çocuk s1 oku ve yaz.](assets/kopyalarken-yazma.svg "Şekil 2 — Yazarken kopyalama: paylaşılan sayfalar, yazma hatası ve tek sayfalık kopya")

Her çerçeveyi kaç sayfa tablosunun gösterdiğini saymak gerekir, çünkü çerçeve ancak gösteren kalmayınca serbest bırakılabilir. Bu sayaç bir kopyayı da önler. Şekil 2'de şimdi ebeveyn s1'e yazsın. Girdisi hâlâ salt okunurdur, yine sayfa hatası doğar. Ama P1'i artık ondan başka gösteren yoktur, çocuk kendi kopyasına geçmiştir. Çekirdek hiçbir şey kopyalamaz, yalnız izni açar.

`fork` yine de bedava değildir. Veri sayfaları kopyalanmaz ama çocuğun kendi sayfa tablosu olmak zorundadır. 1 GiB bellekte 4 KiB'lık 262.144 sayfa vardır; girdi başına 8 baytla tablo yaklaşık 2 MiB eder, belleğin 512'de biri. Bedel süreçle birlikte büyür.

Kazanç, `fork`'tan sonra az yazılmasından gelir. `fork` ardından `exec` gelince çocuk yalnız birkaç sayfaya yazmış olur, gerisi hiç kopyalanmadan bırakılır. Program açısından sonuç gerçek kopyayla aynıdır, kodda tek satır değişmez. Bedel ise yazma arttıkça geri gelir. Redis'in yedek alması buna örnektir: çocuk belleği diske yazarken ana süreç yeni yazmaları kabul eder ve değişen her sayfa ikinci kez yer tutar. Bütün sayfalar değişirse bellek iki katına çıkar, üstüne sayfa başına bir sayfa hatası ödenir. Linux, ayarına göre bunu göze almayıp `fork`'u baştan reddedebilir. Göze alır da bellek biterse sorun sıradan bir atamada çıkar ve bir süreç sonlandırılır.

Bütün bunlar sayfa iznini denetleyen bir donanım ister. O donanım yoksa yanlış yazma da ilk yazma da yakalanamaz. Fikir ise sanal bellek makalesindeki talep sayfalamanın fikridir: orada sayfa ancak erişildiğinde getiriliyordu, burada ancak yazıldığında kopyalanıyor. İkisinde de tablodaki bir bit, işi sayfa hatasına kadar erteliyor.

## Mülakatta nasıl görünür

Yazılı sınavın konu listesinde sistem programlama ayrı bir başlık değil; adres uzayı, sayfa izni ve `fork` işletim sistemlerinin içinde kalıyor. Aşağıdaki iki soruyu kâğıtta çöz; doktora sözlüsünde aynı hesabı tahtada, gerekçesini söyleyerek kurarsın.

**Hesap.** 1 GiB bellek kullanan bir süreç `fork` çağırıyor; çocuk 10 ayrı sayfaya yazıp `exec` yapıyor. Sayfa 4 KiB, sayfa tablosu girdisi 8 bayt. Yazarken kopyalama yokken ve varken ne kadar veri kopyalanır?

Yokken 262.144 sayfanın hepsi, yani 1 GiB. Varken yalnız yazılan sayfalar: 10 × 4 KiB = 40 KiB. Çocuğun sayfa tablosu iki durumda da kurulur ve yaklaşık 2 MiB tutar. Yazarken kopyalamada bedelin büyüğü bu yüzden tablodadır.

**Çıktı.** Yukarıdaki programda `x = x + 1` satırını çocuğun dalından alıp `fork` ile `if` arasına koy. Ebeveyn ne yazar? 102 demek kolaydır, çünkü satır iki kez çalışır. Ama iki süreçte birer kez çalışır ve her biri kendi x'ini artırır: ikisi de 101 yazar.

İki soru da aynı ayrımlara dayanır. `fork` iş parçacığı değil süreç yaratır, bu yüzden x paylaşılmaz. `exec` ise süreç yaratmaz, var olan süreci dönüştürür.

## Kaynakça

- Cox, R., Kaashoek, F. & Morris, R. *xv6: a simple, Unix-like teaching operating system*, MIT 6.1810, 2026 çevrimiçi baskı (erişim: 24 Aralık 2026) — 3.6 ve 3.7: adres uzayının düzeni, bölge izinleri, tek sayfalık yığın ve koruma sayfası, `exec`'in yeni düzeni kurup eskisini ancak başarı kesinleşince bırakması. 5. bölüm: sayfa hatasının nedenleri ve yazarken kopyalama. 1.2: boştaki en küçük tanıtıcı kuralı ve çıktı yönlendirme. [Bağlantı](https://mit-pdos.github.io/xv6-riscv-book/)
- Linux çekirdeği — `mm/Kconfig` (en alttaki adreslerin kapalı tutulması), `include/uapi/linux/resource.h` (8 MB'lık varsayılan yığın sınırı) ve koruma aralığını 1 MB'a çıkaran 2017 değişikliği. [Bağlantı](https://github.com/torvalds/linux/commit/1be7107fbe18)
- Drepper, U. *What Every Programmer Should Know About Memory*, Sürüm 1.0, 21 Kasım 2007 — Pentium M'in 3 ve 240 çevrimlik erişim süreleri; 3.3.2: sıralı ve rastgele dizilmiş bağlı listenin gezilme ölçümleri. [Bağlantı](https://people.freebsd.org/~lstewart/articles/cpumemory.pdf)
- ISO/IEC JTC1/SC22/WG14. *N1570*, C11 taslağı — 6.2.4: saklama süreleri ve ömrü biten nesneyi gösteren işaretçi. [Bağlantı](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Sürüm 1.10 — 14. bölüm: otomatik bellek, yedi yaygın hata, iki bellek yönetimi katmanı, `malloc`'un kütüphane çağrısı olması. 17. bölüm: başlık bloğu ve N artı başlık boyutu kuralı. 5. bölüm: `fork`, `wait` ve `exec`. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/)
- GNU C Library. *Overview of Malloc* — en küçük parça boyutu, serbest bloğun içine yazılan kayıt ve `free`'nin belleği genellikle işletim sistemine geri vermemesi. [Bağlantı](https://sourceware.org/glibc/wiki/MallocInternals)
- Linux man-pages — `fork(2)`, `wait(2)` ve `execve(2)`: dönüş değerleri, ayrı bellek uzayları, zombi, başarılı `execve`'nin dönmemesi, `fork`'ta kalan bedelin sayfa tabloları olması. [Bağlantı](https://man7.org/linux/man-pages/man2/fork.2.html)
- Redis belgeleri, sık sorulan sorular — yedek alırken paylaşılan sayfalar ve `fork`'un reddedilmesi. [Bağlantı](https://redis.io/docs/latest/develop/get-started/faq/)
- Baumann, A., Appavoo, J., Krieger, O. & Roscoe, T. *A fork() in the road*, HotOS 2019 — paylaşılan sayfaya sonradan yapılan yazmanın bellek bulamaması. [Bağlantı](https://www.microsoft.com/en-us/research/wp-content/uploads/2019/04/fork-hotos19.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü, yüksek lisans programı sayfası (erişim: 23 Aralık 2026) — yazılı bilimsel sınavın konu listesi. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
