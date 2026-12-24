---
article_id: article_1bc01092-4bf4-45a1-b988-21c19516d4d1
title: "Senkronizasyon: Kilit, Semafor ve Monitör"
slug: senkronizasyon-kilit-semafor-ve-monitor
category: operating-systems
level: advanced
reading_order: 29
summary: "İki iş parçacığı kilidi aynı anda boş görürse ne olur? Doğru bir kilidin hangi sözleri verdiğini, sırasını bekleyenin dönmesi mi uyuması mı gerektiğini ve semafor ile koşul değişkeninin kilidin yetmediği yerde ne yaptığını gösterir."
tags:
  - kritik-kesim
  - kilit
  - semafor
  - kosul-degiskeni
  - test-and-set
content_hash: sha256:63334e9f964d30f9785ded7657fc0677407e367f904c35912a0eda0da8eb122a
classification_version: 1
classification_batch: 9
revised_at: "2026-12-24"
revision_note: "Düzeltildi: sıradan okuma ve yazmayla da kilit kurulabilir, yetmeyen tek bir bayraktır. Uyumak açlığı tek başına bitirmez. Semaforun, kilidin tersine, sahibi yoktur."
---
## Kilidin ne söz verdiği

İki iş parçacığı aynı sayacı artırıyor. Kodda tek satır olan `sayac++` için işlemci üç komut yürütür: değeri oku, bir ekle, geri yaz. Sayaç 50 iken ikisi de 50 okursa ikisi de 51 yazar ve artırmalardan biri kaybolur. Tek işlemcide buna, üç komutun **ortasına** giren bir kesme yol açar. İki işlemcide kesme bile gerekmez; ikisi 50'yi aynı anda okur. Sayacı artıran parça bir **kritik kesimdir (critical section)**: aynı anda yalnız bir iş parçacığının çalıştırması gereken kod.

Eşzamanlı kod okurken doğru zihinsel duruş şudur: **çizelgeleyiciyi kötü niyetli varsay.** Kendine, iş parçacıklarını mümkün olan en uygunsuz anlarda kesen bir düşman gibi davran. Belirli bir kesme sırasının olasılığı düşük olabilir; bir çözümü çürütmek için o sıranın **mümkün** olması yeter.

Doğruluk makalesinin dili burada birebir işe yarıyor. Bir kilit, korunan bir değişmez sözü verir: *her an kritik kesimde en fazla bir iş parçacığı vardır.* Sözü çürütmek için onu bozan tek bir yürütme izi yeter. Doğru olduğunu göstermek içinse hiçbir adımın onu bozamadığını göstermen gerekir.

## Problemin üç koşulu

Problemi ilk kez formüle eden Dijkstra'dır. 1965 tarihli ders notlarında çözümden şunları ister: her an en fazla bir süreç kritik kesiminde olsun; kritik kesiminin **iyice dışında** duran bir süreci durdurmak ötekilerin özgürlüğünü hiçbir biçimde kısıtlamasın; birden fazla süreç girmek üzereyse, hangisinin önce gireceği kararı, süreçlere hangi sonlu hızları verirsen ver, **sonsuza ertelenemesin**. Bir de yasak koyar: çözüm, süreçlerin göreli hızları hakkında hiçbir şey varsayamaz.

Silberschatz'ın ders kitabı bu isteği üç adlı koşula ayırır. İlk ikisi Dijkstra'nın maddelerini karşılar, üçüncüsü onun listesinde yoktur.

**Karşılıklı dışlama (mutual exclusion).** Herhangi bir anda süreçlerden **en fazla biri** kritik kesiminde olabilir.

**İlerleme (progress).** Kritik kesim boşken ve girmek isteyenler varken, içeri kimin gireceği kararına yalnızca girmek isteyenler katılır ve bu karar sonsuza ertelenemez. İki basit tasarım bunu iki ayrı yerden bozar:

- *Katı sıra.* Bir `sira` değişkeni kimin gireceğini söylesin, çıkan sırayı ötekine versin. 1 girip çıktığında sıra 2'dedir. 2 bir daha girmek istemezse 1 sonsuza kadar bekler: dışarıda duran biri onu durdurmuştur.
- *İki istek bayrağı.* Herkes önce "istiyorum" bayrağını kaldırsın, sonra ötekinin bayrağının inmesini beklesin. İkisi aynı anda kaldırırsa "önce sen, hayır önce sen" diye sonsuza kadar takılırlar.

Dikkat: bu koşul **birinin** gireceğini söyler, **senin** gireceğini değil.

**Sınırlı bekleme (bounded waiting).** Bir süreç girmek istediğini bildirdikten sonra, isteği karşılanana kadar ötekilerin kritik kesime kaç kez girebileceğinin bir üst sınırı vardır. İlerleme kararın verileceğini garanti eder, ama her kararda aynı şanssız süreç dışarıda kalabilir; buna **açlık (starvation)** denir. Sınırlı bekleme açlığı ilerlemeyle birlikte önler: içeri mutlaka biri girer, seni de en çok belli sayıda kişi geçer. Tek başına yetmez. İki istek bayrağında bayrağını kaldırmış olanı kimse geçemez, yani bekleme sınırlıdır, ama ikisi de içeri giremez.

## Kilit bir değişkendir

Kilidin arayüzü iki işlemden ibarettir. `kilitle()` çağrısı kilidi almaya çalışır; kilit boştaysa çağıran onu alır ve kritik kesime girer, bu iş parçacığı artık kilidin **sahibidir**. Kilit tutuluyorsa çağrı **tamamlanmaz**: çağıran, kilit boşalana kadar bekler. `birak()` çağrısı kilidi serbest bırakır; bekleyen varsa biri onu alır.

Kilit değişkeninin kendisi yalnızca bir durum tutar: boş ya da tutulmuş. POSIX'te bu nesnenin adı **mutex**'tir (mutual exclusion'ın kısaltması). İçine sahibin kimliği veya bekleyenlerin kuyruğu da konabilir, ama bunlar kullanıcıdan gizlenir; veri yapıları makalesindeki arayüz ile temsil ayrımının aynısı.

Kilit veriyi kilitlemez, yalnız aynı kilidi isteyenleri bekletir. Bu yüzden koruma bir kurala dayanır: her paylaşılan veri parçasına bir kilit eşlenir ve o veriye erişen **her** kod yolu eşlenmiş kilidi tutar. Sayacı kilitsiz artıran tek bir satır bütün güvenceyi bozar: kilidi tutan 50 okumuşken o satır 51 yazar, kilidi tutan da kendi 51'ini onun üstüne yazar. Kurala uyulduğunda "kilit şu veriyi korur" denir. Anlamı şudur: veri, içeride biri çalışırken bir an tutarsız olabilir, ama kilit bırakılmadan önce onarılır. Kilidi alan herkes veriyi düzgün bulur.

Kilit ayrıca içeri girenin çıkacağına güvenir. Hata verip `birak()`a ulaşamayan ya da hiç bitmeyen kod kilidi bırakmaz ve ötekiler sonsuza kadar bekler; o zaman ne ilerleme kalır ne sınırlı bekleme. Bu yüzden kritik kesim kısa tutulur, içinde ağ ya da disk beklenmez ve kilit her çıkış yolunda bırakılır. Python'daki `with` ile Java'daki `finally` bu işe yarar.

Tek bir büyük kilit her şeyi koruyabilir; buna **kaba taneli (coarse-grained)** kilitleme denir. Farklı verileri farklı kilitlerle korumak, yani **ince taneli (fine-grained)** kilitleme, eşzamanlılığı artırır. Bedeli, bir iş parçacığının birden çok kilit tutmak zorunda kalabilmesidir. Biri A'yı tutup B'yi, öteki B'yi tutup A'yı beklerse ikisi de ilerleyemez; bu duruma **kilitlenme (deadlock)** denir.

## Birinci deneme: kesmeleri kapatmak

Tek işlemcili bir makinede en eski çözümlerden biri en kaba olanıdır: kritik kesime girerken kesmeleri kapat, çıkarken aç. Kesme yoksa önkesme de yoktur, dolayısıyla üç komutluk dizi bölünmez gibi çalışır.

Kullanıcı programı üç nedenle bunu kullanamaz. Birincisi, kesmeleri kapatmak **ayrıcalıklı bir komuttur**; onu herhangi bir programa açarsan açgözlü bir program işlemciyi süresiz tutabilir. İkincisi, **çok işlemcide yetmez**: başka bir işlemcide çalışan iş parçacığı senin kapattığın kesmelerden etkilenmez ve kritik kesime girer. Üçüncüsü, kesmeler uzun süre kapalı kalırsa **kaybolabilir**; diskin okuma isteğini bitirdiğini kaçıran çekirdek, bekleyen süreci uyandıramaz.

Çözümün yaşadığı yer **çekirdeğin kendi içidir**. Orada güven sorunu yoktur, çekirdek zaten ayrıcalıklıdır. Ama orada da kesmeleri kapatmak kilidin yerine geçmez, yanına gelir: kesmeleri kapatmak aynı işlemcideki kesme işleyicisini dışarıda tutar, öteki işlemcileri kilit bekletir.

İkisinin birlikte gerekmesinin nedeni şu izdir. Bir sistem çağrısı sayaç kilidini tutarken zamanlayıcı kesmesi gelir ve kesme işleyicisi aynı kilidi almaya çalışır. Kilit ancak kesilen kod devam ederse bırakılacaktır, ama o kod ancak işleyici tamamlanırsa devam edecektir. İşlemci kilitlenir. Bu yüzden kesme işleyicisinin de kullandığı bir çekirdek kilidini **kesmeler açıkken tutmak yasaktır**. xv6 öğretim çekirdeği daha da ihtiyatlı davranır: **herhangi bir** kilit alınırken o işlemcideki kesmeleri kapatır ve iç içe kritik kesimleri sayarak, sayaç sıfıra indiğinde en baştaki kesme durumunu geri yükler. Kesmeler kilit alınmadan **önce** kapatılmalıdır; yoksa kilidin tutulduğu ama kesmelerin açık olduğu kısa bir pencere kalır ve o pencereye düşen bir kesme aynı izi başlatır.

## İkinci deneme: bir bayrak

Donanımdan yardım almadan, sıradan okuma ve yazmalarla deneyelim. Bir bayrak değişkeni tutalım: 0 boş, 1 tutulmuş. `kilitle()` bayrağı okur, 1 ise dönerek bekler, 0 ise bayrağı 1 yapıp girer. `birak()` bayrağı 0 yapar.

Kötü niyetli çizelgeleyici bunu iki geçişle kırar. İş parçacığı 1 bayrağı okur ve 0 görür; tam bayrağı yazmadan kesilir. İş parçacığı 2 çalışır, bayrağı okur ve **yine 0 görür**; bayrağı 1 yapar ve kritik kesime girer. Sıra 1'e döndüğünde bayrak çoktan 1'dir, ama 1 ona yeniden bakmaz. Elinde hâlâ "boştu" bilgisi vardır: 1'in üstüne bir kez daha 1 yazar ve **o da girer**. İlk koşul, karşılıklı dışlama, bozuldu. Şekil 1'in sol paneli bu izi adım adım gösteriyor.

Kusur yalnız bu bayrağa özgü değildir. Önce bakıp sonra davranan her kod, arada gördüğünün değişmediğini varsayar. Bakmak iz bırakmadığı için öteki senin baktığını bilmez ve aynı şeyi görüp aynı kararı verir.

![İki panelli şema. Solda tek bayrağın bozuluşu, adım ve iki iş parçacığı sütunlu bir izdir. 1. adımda İş parçacığı 1, 2. adımda İş parçacığı 2 bayrağı okur ve ikisi de 0 görür. 3. adımda İş parçacığı 2 bayrağı 1 yapar. 4. adımda o kritik kesimdeyken İş parçacığı 1 de bayrağı 1 yapar. 5. adımda ikisi de vurgulu biçimde kritik kesimdedir. Sağda dört basamak: kesmeleri kapatmak yalnız bu işlemciyi durdurur; tek bayrakta karşılıklı dışlama yok; vurgulu test_and_set'te karşılıklı dışlama var, sınırlı bekleme yok; sıra kilidinde sınırlı bekleme de var. Altta üç koşul ve tarama sonucu: tek bayrakta 57 durumun 1'inde ihlal, test-and-set'te 23 durumda yok](assets/kilit-merdiveni.svg "Şekil 1 — Tek bayrakta ikisi de 0 görür; bakmakla almak tek adım olunca yalnız biri 0 görür")

Buradan "sıradan okuma ve yazmayla kilit kurulamaz" sonucu çıkmaz; yetmeyen **tek bir bayraktır**. İki iş parçacığı için yalnız okuma ve yazmayla çalışan çözümler vardır. İlkini Dekker buldu; Peterson'ın sade biçimi, ilerlemeyi bozan iki tasarımı birleştirir. Herkes önce isteğini bildirir, sonra sırayı ötekine verir:

```
istiyorum[ben] = 1;
sira = oteki;
while (istiyorum[oteki] && sira == oteki) ;   // bekle
// kritik kesim
istiyorum[ben] = 0;
```

İkisi birden girmek isterse `sira` tek bir değer tutar. Ona son yazan, önceliği ötekine vermiştir ve bekler; önce yazan girer. Öteki istemiyorsa bayrağı iniktir ve kimse boşuna beklemez.

Programlar yine de bunu kullanmaz. Bu biçim iki kişiliktir; Dijkstra aynı notlarda N kişi için de bir çözüm verir, ama onun değişken sayısı kişi sayısıyla birlikte artar. Ayrıca bugünün işlemcileri bellek erişimlerinin sırasını değiştirebilir: kendi isteğinin yazılması, ötekinin bayrağını okumandan sonraya kalırsa ikiniz de ötekini isteksiz görür ve girersiniz. Bunu önlemek için araya ayrı bir engel komutu koymak gerekir.

Bir de bekleme biçimi var. Bir değişkeni sürekli okuyarak beklemeye **meşgul bekleme** ya da **dönerek bekleme (spin-waiting)** denir ve bekleyen iş parçacığı bu sırada işlemciyi yakar.

## Donanımdan tek bir söz: test-and-set

Donanım, bakmakla almayı tek adımda yapan bir komut verirse tek bir bayrak yeter, hem de istenen sayıda iş parçacığı için. En basit biçimi **test-and-set** ya da atomik takas komutudur:

```
typedef struct { int bayrak; } kilit_t;   // 0 boş, 1 tutulmuş; 0 ile başlar

int test_and_set(int *adres, int yeni) {
    int eski = *adres;   // 1) eski değeri oku
    *adres = yeni;       // 2) yeni değeri yaz
    return eski;         // donanım bunların hepsini tek işlem olarak yapar
}

void kilitle(kilit_t *k) { while (test_and_set(&k->bayrak, 1) == 1) ; }
void birak(kilit_t *k)   { k->bayrak = 0; }
```

İlk işlevin gövdesi, komutun ne yaptığını anlatır. C'de böyle yazdığın bir işlev bölünmez değildir, satırlarının arasına yine girilebilir; gerçek kodda derleyicinin `__atomic_exchange_n` gibi bir işlevi kullanılır.

Kilit boşsa (`bayrak = 0`), `test_and_set` eski değer olarak 0 döndürür ve aynı anda bayrağı 1 yapar; çağıran döngüye takılmaz, girer. Kilit tutuluyorsa eski değer olarak 1 verir; çağıran döngüde kalıp dönerek bekler. Her denemede bayrağı 1 yapmaya devam eder ama zaten 1'dir, bir şey bozulmaz.

Neden iki kişi giremez? "İçeride en fazla bir kişi var" cümlesini adım adım izlemeye kalkarsan takılırsın: içeride biri varken bayrak 0 olsaydı cümle o an yine doğru olurdu, ama bir sonraki adımda ikinci kişi girerdi. Daha güçlü bir cümle gerekir: **bayrak, içeridekilerin sayısına eşittir.** Başta ikisi de 0'dır. Takas 0 döndürürse bayrak 0'dan 1'e çıkar ve içeri bir kişi girer. 1 döndürürse ikisi de değişmez. Çıkan, içerideki tek kişidir ve bayrağı 0 yapar; ikisi de 0'a iner. Hiçbir adım eşitliği bozmadığına ve bayrak en çok 1 olduğuna göre içeride en çok bir kişi vardır.

Önceki bölümdeki bayrakta eşitlik, 1'in üstüne ikinci kez 1 yazıldığı an bozulur: bayrak 1, içeride iki kişi. İki iş parçacığının bütün yürütme sıralarını kendim taradım. Sınama, kritik kesim ve bırakma ayrı adımlar sayılınca tek bayrakta erişilebilir **57 durumun** birinde ikisi birden kritik kesim adımındadır; okuma ile yazmayı birleştiren test-and-set'te **23 durum** vardır ve hiçbirinde bu olmaz.

Gerçek kilit komutları bir söz daha verir: kilidi tutarken yazdıkların, kilidi senden sonra alana görünür. Bu söz olmasa derleyici ya da işlemci sayacın yazılmasını kilit bırakıldıktan sonraya kaydırabilirdi. Yukarıdaki düz `k->bayrak = 0` ataması da bu yüzden gerçek kodda özel bir bırakma komutuyla yapılır.

Bu kilide **dönen kilit (spin lock)** denir. İnce ama kritik bir koşulu var: tek işlemcide çalışması için çizelgeleyicinin **önkesmeli** olması gerekir. Önkesme yoksa dönen iş parçacığı işlemciyi hiç bırakmaz ve kilidi tutan asla çalışamaz.

Donanımın verdiği tek ilkel bu değildir. **Karşılaştır-ve-değiştir (compare-and-swap)** bir adresteki değer beklenene eşitse yenisini yazar ve eski değeri döndürür. Test-and-set her durumda yazar; bu komut yalnız gördüğün değer hâlâ yerindeyse yazar. Sayacı 50 okuyup 51 yazmak istediğinde önce adreste hâlâ 50 olup olmadığına bakar. Araya biri girdiyse yazmaz, sen de yeniden okuyup denersin. Sayacı böylece hiç kilit almadan artırabilirsin; kilitsiz veri yapıları bu komutla kurulur.

**Getir-ve-ekle (fetch-and-add)** bir değeri atomik olarak artırıp eskisini döndürür ve bankadaki gibi numara dağıtan bir kilit kurmaya yarar: **sıra kilidi (ticket lock)**. Kilit iki sayaç tutar, dağıtılan bilet ve sıradaki numara:

```
benim = getir_ve_ekle(&k->bilet, 1);   // numara al
while (k->sira != benim) ;             // sıran gelene kadar bekle
// kritik kesim
k->sira = k->sira + 1;                 // sıradakini çağır
```

Üç kişi 0, 1 ve 2 numaralarını almış olsun, sıra 0'da. 0 çıkınca sıra 1 olur. 0 hemen geri gelirse 3 numarayı alır ve kimsenin önüne geçemez. N iş parçacığı varsa numaranı aldıktan sonra önüne en çok N − 1 kişi girer; her biri kilidi bırakıyorsa **sıran mutlaka gelir**. Basit dönen kilitte böyle bir sınır yoktur: aynı iş parçacığı çıkıp senden önce yeniden takas yapabilir, bunu istediği kadar yineleyebilir.

Bir tasarımı değerlendirirken üç koşulu ayrı ayrı sına. Buraya kadar görülenler, içeri girenin çıktığı varsayımıyla şöyle ayrılır:

| Tasarım | Karşılıklı dışlama | İlerleme | Sınırlı bekleme |
|---|---|---|---|
| Tek bayrak | yok | var | yok |
| Katı sıra (iki kişi) | var | yok | var |
| İki istek bayrağı | var | yok | var |
| Peterson (iki kişi) | var | var | var |
| Test-and-set | var | var | yok |
| Sıra kilidi | var | var | var |

## Dönmek mi, uyumak mı?

Kilit seni kesilmekten korumaz; sen dururken başkasının girmesini önler. Bu yüzden kilidi tutarken durdurulmak, bekleyen herkes için pahalıdır.

Bekleyenin önünde üç seçenek var; Şekil 2'nin sol paneli bunları gösteriyor. Bedellerini aynı durum için hesaplayalım (hesap benim): tek işlemcide 100 iş parçacığı aynı kilidi istiyor, kilidi tutan kritik kesimin içinde önkesilmiş, sıra round-robin ile dönüyor. Zaman dilimi 10 ms, bağlam anahtarı 6 µs olsun.

- **Dön.** Bekleyen, süreç durumlarından *çalışan* durumdadır. Geri kalan N − 1 iş parçacığının her biri **birer tam zaman dilimi boyunca dönüp** işlemciyi boşa harcar: 99 × 10 ms = 990 ms.
- **İşlemciyi bırak (yield).** Bekleyen *hazır* kuyruğuna döner. Sıra ona kilit hâlâ doluyken yine gelir; bakar, yine bırakır. Bir turun bedeli 99 × 6 µs = 594 µs'dir ve her turda yeniden ödenir. Açlık da sürer, çünkü kilit boşaldığında kimin önce bakacağı belli değildir.
- **Kuyrukta uyu.** Bekleyen *engellenmiş* durumdadır, kilit bırakılana kadar sıra ona hiç gelmez. Her bekleyen iki bağlam anahtarı öder, biri uyurken biri uyanırken: 12 µs. 99 bekleyen için toplam 1.188 µs eder. Bu, iki tur yield'in bedelidir, ama kaç tur geçerse geçsin artmaz.

Uyuyan kilit bekleyenleri bir kuyrukta tutar ve bırakan sıradakini uyandırır. Kuyruk da ortak veridir; onu, yalnız ekleme ve çıkarma sürerken tutulan küçük bir dönen kilit korur. Uzun bekleyiş uykuda geçer. Uyumak açlığı ise kendiliğinden bitirmez: uyandırılan kilidi yeniden yarışarak alıyorsa araya giren biri onu her seferinde geçebilir. Bırakan, kilidi hiç boşaltmadan kuyruğun başındakine devrederse kuyruktakini kimse geçemez.

Çok işlemcide hesap değişir, çünkü sen dönerken kilidi tutan başka bir işlemcide işini bitiriyor olabilir. **Kilidin bırakılmasına iki bağlam anahtarından az kaldıysa ve tutan başka bir işlemcide çalışıyorsa dön; değilse uyu.** Bu örnekte sınır 12 µs'dir. Tek işlemcide dönmek kazanmaz, çünkü sen dönerken kilidi tutan çalışamaz.

Kalan süreyi çoğu zaman bilemezsin. **İki fazlı kilit (two-phase lock)** bu yüzden önce bir süre döner, olmazsa uyur. Dönme süresini uyumanın bedeline, 12 µs'ye eşitle. Kilit bu sürede bırakılırsa hiç uyumadan alırsın. Bırakılmazsa 12 µs dönmeye, 12 µs uyumaya ödersin; hemen uyusaydın 12 öderdin. Yani en kötü durumda en iyi seçimin iki katını verirsin. Sınırı 6 µs'ye indirirsen kilit tam o an bırakıldığında 6 yerine 18 ödersin, üç katını. Her kilit böyle davranmaz: Aralık 2026 itibarıyla Linux çekirdeğinin mutex'i, kilidi tutan çalıştığı sürece döner, sonra uyur; GNU C kitaplığının olağan mutex'i ise kilidi alamazsa dönmeden çekirdekte bekler.

Uyumak, tek bayraktaki boşluğu geri getirir. Bir iş parçacığı "kilit tutuluyor" görüp kuyruğa eklendikten sonra, tam uyumadan önce kesilir. O arada kilit bırakılır ve uyandırma **kimseye ulaşmaz**, çünkü henüz uyuyan yoktur. Sonra o iş parçacığı uyur ve belki hiç uyanmaz. Bu yarışın adı **uyandırma/bekleme yarışıdır (wakeup/waiting race)**. Çaresi yine bakmakla davranmayı birleştirmektir, bu kez çekirdeğin yardımıyla. Linux'un `futex` çağrısı "değer hâlâ 1 ise beni uyut" der. Kilit arada bırakıldıysa değer değişmiştir ve çağrı uyutmadan döner; karşılaştırma ile uyuma tek işlemdir.

Çizelgeleyici önceliğe göre seçiyorsa kilit başka bir yerden de takılabilir. Tek işlemcide düşük öncelikli bir iş parçacığı kilidi alsın; yüksek öncelikli bir iş parçacığı aynı kilidi isteyip dönmeye başlasın. Çizelgeleyici her zaman yüksek önceliği seçtiği için düşük öncelikli olan hiç çalışamaz ve kilidi bırakamaz; sistem donar. Adı **öncelik tersine dönmesidir (priority inversion)**. Daha sinsi biçimi üç iş parçacıklıdır ve uyuyan kilitlerde de olur: yüksek öncelikli iş parçacığı kilidi bekleyip uyurken orta öncelikli bir iş parçacığı düşük öncelikliyi önkeser. Kilidi tutan çalışamadığı için yüksek öncelikli olan, kendisiyle hiç ilgisi olmayan orta öncelikli işin bitmesini bekler. 1997'de Mars Pathfinder aracında yaşanan buydu. Standart çözümü **öncelik kalıtımıdır (priority inheritance)**: kilidi bekleyen yüksek öncelikli iş parçacığı, kendi önceliğini kilidi tutana geçici olarak ödünç verir.

![İki panelli şema. Solda kilidi bekleyenin üç seçeneği: Dön, sistem çağrısı yok, tek işlemcide N−1 dilim boşa gider; İşlemciyi bırak, yani yield, hazır kuyruğuna döner ve sırası yine gelir, yüz iş parçacığında her tur 99 anahtar; vurgulu Kuyrukta uyu, kilit bırakılana kadar sıra gelmez, bekleyen başına iki bağlam anahtarı, kilit sıradakine devredilirse açlık da biter. Alt satır: tutan başka işlemcide çalışıyor ve iki anahtardan az kaldıysa dön, değilse uyu. Sağda semafor: V sayacı bölünmez biçimde 1 artırır, bekleyen varsa birini uyandırır; P sonuç negatif olmayacaksa 1 azaltır, olacaksa çağıran bekler. Başlangıç 1 kilit gibi, 0 sıralama, N havuz. Başka biçimde P önce azaltır, negatif değerin büyüklüğü bekleyen sayısıdır](assets/bekleme-ve-semafor.svg "Şekil 2 — Bekleyenin üç seçeneği ve aynı sayacın üç farklı işi")

## Semafor: bir sayaç, iki işlem

Kilit içeriye tek kişi alır. Dijkstra'nın önerdiği **semafor (semaphore)** daha geneldir, kaç kişinin daha geçebileceğini sayar: paylaşılan bir tam sayı ve onun üzerinde tanımlı iki bölünmez işlem.

**P geçmeyi dener.** Sonuç negatif olmayacaksa değeri bir azaltır; negatif olacaksa azaltma yapılmaz ve çağıran bekler. Değeri sıfır olan bir semafor üzerinde P çağıran süreç, bir başkası aynı semafora V yapana kadar devam edemez. **V yolu açar.** Değeri bir artırır; bekleyen varsa biri geçer. Modern isimleri `sem_wait` ve `sem_post`'tur; "aşağı" ve "yukarı" da denir.

İkisinin de bölünmez olması gerekir. P'de saymakla azaltmak ayrı adımlar olsaydı, değeri 1 gören iki kişi birden geçerdi; tek bayraktaki kusurun aynısı. V sıradan bir `S := S + 1` olsaydı iki süreç aynı değeri okuyup yazabilir, artışlardan biri kaybolurdu.

Birden çok bekleyen varsa hangisinin geçeceğini tanım söylemez. Sınırlı bekleme istiyorsan, kullandığın gerçekleştirimin bekleyenleri sırayla geçirdiğini ayrıca bilmen gerekir.

Dijkstra'nın tanımında değer hiç negatife inmez. OSTEP'in anlattığı öteki biçimde ise P önce azaltır, sonuç negatifse bekler; bu gerçekleştirimde faydalı bir değişmez vardır: **negatif değerin mutlak değeri, bekleyen süreç sayısıdır.**

Aynı sayı üç farklı iş görür (Şekil 2'nin sağ paneli). Farkı **başlangıç değeri** ile V'yi kimin çağırdığı yaratır.

**Bir ile başlat:** semafor kilit gibi kullanılır. `P` ile gir, `V` ile çık; ikinci süreç P'de bekler. Değeri yalnız 0 ya da 1 olabilen semafora **ikili semafor (binary semaphore)** denir. Ama semafor, kilidin bildiği bir şeyi bilmez: kim aldı? İçeride olmayan biri yanlışlıkla V yaparsa değer yeniden 1 olur ve ikinci kişi girer. Mutex'i ise alan bırakmak zorundadır. Öncelik kalıtımı da sahibin bilinmesine dayanır, yoksa önceliğin kime ödünç verileceği belli olmaz.

**Sıfır ile başlat:** semafor bir sıralama aracıdır. P'yi bekleyen, V'yi bitiren çağırır. Bekleyen önce gelirse sıfırda takılır ve V onu serbest bırakır. Bitiren önce gelirse V değeri 1 yapar, sonra gelen P hiç beklemeden geçer. Semafor olayı hatırladığı için iki sıra da doğru çalışır. Bir iş parçacığının ötekinin bitmesini beklemesinin (join) temel deseni budur.

**N ile başlat:** semafor bir kaynak havuzudur. En fazla N iş parçacığının aynı anda girmesine izin verirsin; N + 1'incisi bekler. Bellek yoğun bir bölgeye giren iş parçacığı sayısını sınırlamak bu kullanımın kanonik örneğidir; buna **kısma (throttling)** denir.

## Koşul değişkeni ve monitör

Kilit "başkası içeride" diye bekletir. Ama sık sık başka bir şey beklemek isteriz: tampona bir öğe gelene kadar, çocuk süreç bitene kadar, disk okuması tamamlanana kadar. Bunun aracına **koşul değişkeni (condition variable)** denir: koşul sağlanana kadar uyuyacak iş parçacıklarının girdiği bir kuyruk. İki işlemi vardır: `bekle()` çağıran uyur, `bildir()` bekleyenlerden birini uyandırır.

Adına bakıp koşulu onun tuttuğunu sanma; o yalnız bekleyenleri tutar. Kimse beklemezken gelen bildirim kaybolur, semafordaki gibi sayaçta birikmez. Bu yüzden "öğe var mı" bilgisi, kilidin koruduğu ayrı bir değişkende durur ve uyumadan önce ona bakılır.

`bekle()` çağrısının neden **kilidi de parametre olarak aldığı**, üç yanlış tasarımın kırıldığı yerde görünür.

*Kilitsiz bak, sonra uyu.* Bekleyen koşula bakar, sağlanmadığını görür. Uyumadan önce başka bir iş parçacığı koşulu sağlar ve uyandırma çağrısı yapar; ama henüz uyuyan kimse yoktur, dolayısıyla uyandırma **boşa gider**. Sonra bekleyen uyur ve zaten gerçekleşmiş bir olayı bekler; belki sonsuza kadar. Bu hatanın adı **kayıp uyandırmadır (lost wakeup)**.

*Kilidi tutarken uyu.* Bekleyen kilidi elinde tutarak uyur, uyandıracak olan ise koşulu değiştirmek için aynı kilidi bekler. İkisi de sonsuza kadar bekler.

*Kilidi bırak, sonra uyu.* Bekleyen kilidi bıraktığı an öteki kilidi alır, koşulu sağlar, bildirir ve çıkar. Bekleyen ondan sonra uyur. Uyandırma yine kayıptır; boşluk yalnız yer değiştirmiştir.

Doğru çözümde kilidi bırakmakla uyumak **tek bir bölünmez adımdır**. Bunun ne istediğini bildirenin gözünden oku: kilidi bıraktığın anda adın uyuyanlar kuyruğunda olmalı. Bildirecek olan, koşulu değiştirmek için kilidi almak zorundadır ve onu ancak sen bıraktıktan sonra alabilir; aldığında da seni kuyrukta bulur. Uyanınca `bekle` aynı kilidi geri alıp öyle döner, yoksa koşula yeniden bakman korumasız kalırdı. `bekle(koşul, kilit)` hangi kilidi bırakacağını ve hangisini geri alacağını böyle öğrenir.

Bir sayaç, bir kilit `k` ve bir koşul değişkeni `c` ile semaforun kendisi kurulabilir; parçaların yeri en iyi burada görünür:

```
P:  kilitle(k);
    while (deger == 0) bekle(c, k);
    deger = deger - 1;
    birak(k);

V:  kilitle(k);
    deger = deger + 1;
    bildir(c);
    birak(k);
```

Neden `while`? Uyandırma neredeyse bütün sistemlerde yalnızca bir **ipucudur**: "dünyanın durumu değişmiş olabilir". V değeri 1 yapıp seni uyandırır, ama sen kilidi geri alana kadar üçüncü biri P çağırıp o 1'i alabilir. `if` yazsaydın koşula yeniden bakmaz, 0'ı −1'e indirirdin. Bu yoruma **Mesa semantiği** denir; uyanan iş parçacığının hemen çalışacağını garanti eden **Hoare semantiği** daha güçlüdür ama gerçek sistemlerin neredeyse hiçbiri onu kullanmaz. POSIX, hiç bildirim gelmeden uyanmaya da izin verir (sahte uyanma, spurious wakeup). İkisine karşı da kural aynıdır: **koşulu `if` ile değil, `while` ile kontrol et.**

Üç aracın farkı yan yana şöyle görünür:

| Araç | Kimi bekletir | Sahibi var mı | Olayı hatırlar mı |
|---|---|---|---|
| Kilit | içeride biri varken girmek isteyeni | var, alan bırakır | tuttuğu olay yok |
| Semafor | değer sıfırken geçmek isteyeni | yok, V'yi herkes çağırabilir | evet, değerinde |
| Koşul değişkeni | `bekle` çağıranı, bildirim gelene kadar | yok, bir kilitle kullanılır | hayır |

Ortak veriyi korumak için kilit seç. Bir olayı haber vermek ya da kaynak saymak için semafor uygundur. Beklediğin şey "sayaç sıfırdan büyük mü" sorusuna sığmıyorsa kilitle birlikte koşul değişkeni kullan.

Kilit ile koşul değişkenlerinin bir arada paketlenmiş hâline **monitör (monitor)** denir: veri, onu koruyan kilit ve o veriyle ilgili beklemeleri taşıyan koşul değişkenleri tek bir yapıda durur. Monitörü elle kurulmuş bir kilit–koşul çiftinden ayıran şey, kilidin **programcıya bırakılmamasıdır**: monitörün her giriş yordamına girerken kilit dil ya da derleyici tarafından alınır, çıkarken bırakılır; bu yüzden kilidi almayı unutmak diye bir hata kalmaz.

Java'nın `synchronized`'ı monitöre yakındır ama bu son güvenceyi vermez. Kilidi sen alıp bırakmazsın, ama hangi yordamın korunacağını sen seçersin; işareti unuttuğun yordam aynı veriye kilitsiz ulaşır. Brinch Hansen 1999'da Java'nın bu yüzden monitör sayılamayacağını savundu.

## Mülakatta nasıl görünür

Araçların adını bilmek, sana verilen bir tasarımı savunmaya ya da çürütmeye yetmez. Elinle yapabilmen gereken iki iş var.

**Bozuk kilidin izini yazmak.** Peterson'ın ilk iki satırı yer değiştirsin: önce `sira = oteki`, sonra `istiyorum[ben] = 1`. Zararsız görünür, ama şu iz karşılıklı dışlamayı bozar. 1 numara `sira = 2` yazar ve kesilir. 2 numara `sira = 1` yazar, bayrağını kaldırır, 1'in bayrağı inik olduğu için girer. 1 numara döner, bayrağını kaldırır ve bakar: `sira` artık 2 değil 1'dir, o da girer. Doğru sırada bu olmazdı, çünkü 1 numara `sira`ya dokunduğunda bayrağı çoktan kalkmış olurdu.

**Doğruluğu bir değişmezle göstermek.** N ile başlayan semaforda "içeride en çok N kişi var" cümlesi tek başına korunmaz; "değer + içeridekiler = N" korunur. P değeri bir azaltıp içeridekileri bir artırır, V tersini yapar, toplam değişmez. Değer negatif olamadığına göre içeride en çok N kişi vardır. İspat V'yi yalnız içeridekilerin çağırdığını varsayar; dışarıdan gelen tek bir V toplamı N + 1 yapar.

### Sırada ne var

Üç aracı tanımak onlarla doğru program yazmaya yetmez: semaforla kurulan bir tampon, iki satırın yeri değişince kilitlenebilir. Sıradaki makale üretici-tüketici, okuyucu-yazar ve yemek yiyen filozoflar problemlerini çözüyor ve her çözümün neden doğru olduğunu savunuyor.

## Kaynakça

- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 28: Locks. "Kötü niyetli çizelgeleyici" bakışı; kilidin bir değişken olması ve sahibi; kesmeleri kapatmanın üç zaafı; tek bayrağı bozan iz; Dekker ve Peterson kutusu; test-and-set, karşılaştır-ve-değiştir, getir-ve-ekle ve sıra kilidi; N − 1 dilim ile 99 bağlam anahtarı örnekleri; kuyrukta uyuma, kilidin doğrudan devri, uyandırma/bekleme yarışı, iki fazlı kilit ve öncelik tersine dönmesi. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)
- Dijkstra, E. W. *Cooperating Sequential Processes* (EWD 123), Technological University Eindhoven, 1965. Kritik kesim probleminin koşulları ("stopping one process well outside its critical section may in no way restrict the freedom of the others"); katı sıra ve istek bayraklarının elenmesi, Dekker'in çözümü; P, V ve ikili semaforun tanımları. [Bağlantı](https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts*, onuncu baskı, Chapter 6: Synchronization Tools. Karşılıklı dışlama, ilerleme ve sınırlı bekleme adlarının kaynağı (6.2); bölümün resmî slaytlarından okundu. John Wiley & Sons. [Bağlantı](https://www.os-book.com/OS10/index.html)
- Cox, R., Kaashoek, F. & Morris, R. *xv6: a simple, Unix-like teaching operating system* (RISC-V sürümü), Chapter 6: Locking. Kilidin verinin değişmezini koruması; kesme işleyicisiyle paylaşılan kilit, kesmelerin kilitten önce kapatılması ve iç içe sayım (6.6); derleyici ile işlemcinin bellek sırasını değiştirmesi (6.7); uyuyan kilidin bir dönen kilitle korunması (6.8). MIT, 2024. [Bağlantı](https://pdos.csail.mit.edu/6.828/2024/xv6/book-riscv-rev4.pdf)
- The Linux Kernel Documentation. *Generic Mutex Subsystem*. Çekirdek mutex'inin, kilidi tutan çalıştığı sürece dönüp sonra uyuması. [Bağlantı](https://docs.kernel.org/locking/mutex-design.html)
- GNU C Library, `nptl/pthread_mutex_lock.c`. Olağan mutex'in dönmeden beklemesi; dönmenin yalnız `PTHREAD_MUTEX_ADAPTIVE_NP` türünde bulunması. [Bağlantı](https://raw.githubusercontent.com/bminor/glibc/master/nptl/pthread_mutex_lock.c)
- *futex(2)*, Linux man-pages. Değeri okuma, beklenenle karşılaştırma ve uyutmanın tek işlem olması. [Bağlantı](https://man7.org/linux/man-pages/man2/futex.2.html)
- Reeves, G. E. *What Really Happened on Mars?*, 1997. Mars Pathfinder yazılım ekibinden birinci elden anlatım: düşük, orta ve yüksek öncelikli görevler, düzeltmenin öncelik kalıtımını açmak olması. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/Citations/mars.html)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 31: Semaphores. P'nin önce azalttığı biçim ve negatif değerin anlamı; 1, 0 ve N ile başlatma; sıralamada iki geliş sırası; kısma; semaforun kilit ve koşul değişkeniyle kurulması. Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf)
- The Linux Kernel Documentation. *Lock types and their rules*. Semafor dışındaki kilitleri alanın bırakmak zorunda olması; semaforun sahibi olmadığı için öncelik kalıtımı verememesi. [Bağlantı](https://docs.kernel.org/locking/locktypes.html)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 30: Condition Variables. Koşul değişkeninin tanımı, yanında bir durum değişkeni gerektirmesi, Mesa ve Hoare semantiği, `while` kuralı. Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf)
- *pthread_cond_wait*, POSIX Programmer's Manual. Kilidi bırakmakla beklemenin bildirene göre bölünmez olması, dönüşte kilidin geri alınması ve sahte uyanma. [Bağlantı](https://man7.org/linux/man-pages/man3/pthread_cond_wait.3p.html)
- Gosling, J. ve diğerleri. *The Java Language Specification, Java SE 21 Edition*, 17.1. Her nesnenin monitörü; kilidi yalnız `synchronized` işaretli kodun kendiliğinden alması. Oracle. [Bağlantı](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html)
- Brinch Hansen, P. *Java's Insecure Parallelism*, 1999. Java'da korumanın öntanımlı olmaması. [Bağlantı](http://brinch-hansen.net/papers/1999b.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE322 — Operating Systems*. Katalog tanımındaki "process synchronization, critical section problem" ifadesi. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe322/)
