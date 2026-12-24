---
article_id: article_9eddc8ae-eab4-485e-b9d9-e4b2e73635f4
title: "Sanal Bellek: Talep Sayfalama ve Değiştirme"
slug: sanal-bellek-talep-sayfalama-ve-degistirme
category: operating-systems
level: advanced
reading_order: 33
summary: "Programların ayırdığı sayfalar belleğe sığmadığında bir bölümü diskte bekler. Yer açmak gerektiğinde hangisini çıkarırsın, seçiminin iyi olup olmadığını nasıl ölçersin ve bunu her erişimde kayıt tutmadan nasıl yaparsın?"
tags:
  - sanal-bellek
  - sayfa-hatasi
  - talep-sayfalama
  - degistirme-ilkeleri
  - thrashing
content_hash: sha256:dbac0069ee6fc68f2a5bac36841568aaf6a61bd05cad80a077dd93cfb31ee88a
classification_version: 1
classification_batch: 10
revised_at: "2026-12-24"
revision_note: "Dayanılabilir ıska oranı 10 ms'lik diskte yüzde bir değil, milyonda bir dolayında; x86'da yasak adres de sayfa hatası doğurur, ayrımı işletim sistemi yapar."
---
## Adres uzayı belleğe sığmazsa

Bilgisayarında 8 GB bellek takılı, açık programların ayırdığı sayfaların toplamı 12 GB. Yine de hepsi çalışıyor. Bu nasıl olabilir?

İki toplamı ayırınca olur. Süreçlerin **ayırdığı** sayfalar belleğe sığmıyor, ama kısa bir sürede **dokundukları** sayfalar çok daha az: hata kolları nadiren çalışır, açılışta okunan ayarlara bir daha bakılmaz. Dokunulmayan sayfalar diskte bekleyebilir. Programın adres uzayını fiziksel belleğin boyundan ayıran bu düzene **sanal bellek (virtual memory)** denir. Sayfa sürecindir; o an bellekte olması gerekmez.

Diskte sayfalar için ayrılan yerin adı **takas alanıdır (swap space)**; işletim sistemi oraya sayfa sayfa yazar, oradan sayfa sayfa okur. Yer gerektiğinde bir süredir dokunulmamış bir sayfa çıkarılır ve içeriği değişmişse önce takas alanına yazılır. Diskte aynısı zaten duran sayfa yazılmadan bırakılır; programın kodu örneğin kendi dosyasındadır. Böylece sınır belleğin kendisi olmaktan çıkar, kabaca bellek ile takas alanının toplamı olur.

## Bulunma biti ve sayfa hatası

Bir sayfanın bellekte olup olmadığını donanım, sayfa tablosu girdisindeki **bulunma bitinden (present bit)** anlar. Bit 1 ise çeviri her zamanki gibi yürür. Bit 0 ise sayfa o an bellekte değildir. Kopyası takas alanında ya da programın dosyasında olabilir. Yeni ayrılan bir sayfanın ise henüz hiçbir yerde kopyası yoktur: ilk dokunuşta işletim sistemi sıfırlanmış bir çerçeve verir ve disk çalışmaz.

Bit 0 iken yapılan erişim **sayfa hatası (page fault)** doğurur. Donanım çeviriyi tamamlayamaz ve denetimi işletim sistemine bırakır. Program bunu istemediği için olay bir istisnadır; tuzak sözcüğünü geniş anlamda kullanan kaynaklar buna da tuzak der. Sistem çağrısından farkı dönüşte görünür. Orada sıradaki komuta geçilir, burada **aynı komut baştan çalışır**. Sayfa artık bellekte olduğu için komut bu kez tamamlanır ve program hiçbir şey fark etmez.

Denetimi alan koda **sayfa hatası işleyicisi (page-fault handler)** denir. İşi, Şekil 1'de kesik çizgiyle ayrılan bölümdür ve sırası şudur:

1. **Adres sürecin mi?** Değilse süreç sonlandırılır.
2. **Boş çerçeve var mı?** Yoksa bir kurban (victim) seçilir. Kurbanın girdisinde bulunma biti 0 yapılır, TLB'deki çevirisi silinir ve içeriği değişmişse diske yazılır. Eski çeviri kalsaydı, eski sahibi artık başkasının olan çerçeveyi kendi sayfası sanıp kullanmayı sürdürürdü.
3. **Sayfa getirilir.** Diskteki yeri çoğu zaman girdinin kendisinde yazılıdır: sayfa bellekte olmadığına göre çerçeve numarasının alanı boştur. Okuma sürerken süreç engellenmiş durumdadır, işlemci hazır bir sürece verilir.
4. **Girdi güncellenir.** Yeni çerçevenin numarası yazılır, bulunma biti 1 yapılır.
5. **Aynı komut baştan çalıştırılır.**

İlk sorunun nedeni, donanımın iki durumu ayırt edememesidir. x86'da girdide tek bit vardır; 0 olması sayfanın diskte beklediğini de, adresin sürece hiç verilmediğini de gösterebilir. Ders kitabının geçerli–geçersiz biti (valid–invalid bit) de böyledir. Geçerlilik ile bulunmayı iki ayrı bitte tutan modeller de vardır. Tek bitte ayrımı işletim sistemi yapar, çünkü sürece hangi adres aralıklarını verdiğini kendi kayıtlarında tutar. Bu yüzden sayfa hatası tek başına yasak erişim anlamına gelmez. Adı "hata" olsa da çoğu kez izinli bir erişimin ıskasıdır.

Bu işi neden donanım yapmıyor? TLB ıskasını x86 gibi işlemcilerde donanım kendisi çözer, çünkü orada iş birkaç bellek okumasıdır. Sayfa hatasında ise donanımın takas alanını ve disk sürücüsünü tanıması gerekirdi. Üstelik hızlanmanın bir faydası olmazdı: disk o kadar yavaştır ki yazılımın ek yükü onun yanında görünmez.

![Yukarıdan aşağıya akış şeması. Komut bir adrese erişir. TLB'de çeviri var mı: evetse belleğe eriş. Hayırsa bulunma biti 1 mi: evetse TLB'ye yaz, eriş. Hayırsa sayfa hatası olur ve kesik çizgili işletim sistemi alanına girilir. Adres sürecin mi: hayırsa süreci sonlandır. Evetse boş çerçeve var mı: evetse sayfayı getir, tablo girdisini yaz; hayırsa önce kurban seç, değişmişse yaz, sonra aynı kutuya geç. Bu kutudan çıkan ok en baştaki kutuya döner, yanında aynı komut baştan çalışır yazar](assets/sayfa-hatasi-akisi.svg "Şekil 1 — Bir erişimin dört yolu: TLB isabeti, tablo isabeti, sayfayı getirip baştan deneme ya da sonlandırma")

## Bellek doluysa: değiştirme ve ölçüt

Kurbanı seçen kurala **değiştirme ilkesi (replacement policy)** denir. İlkeleri karşılaştırmadan önce, çizelgelemede yaptığımız gibi, ölçütü koymak gerekir: neye göre daha iyi?

Fiziksel bellek, adres uzaylarındaki bütün sayfaların bir bölümünü tutan bir **önbellektir**. Aranan sayfa bellekteyse isabet, değilse ıska olur. Iskaların bedelini tek sayıda toplayan ölçüt **ortalama bellek erişim süresidir (average memory access time, AMAT)**:

```
AMAT = T_bellek + P_ıska × T_disk
```

Bellek süresi her durumda ödenir, çünkü ıskada da sayfa geldikten sonra belleğe erişirsin. Ders kitabı aynı ölçüte etkin erişim süresi (effective access time) der ve bellek süresini 1 − P_ıska ile çarpar; ıska seyrekken fark önemsizdir.

Bellek erişimi 100 nanosaniye, dönen bir diskten rastgele okuma 10 milisaniye olsun ve her ıska diske gitsin. İsabet yüzde 90 ise AMAT = 100 ns + 0,1 × 10 ms = 1,0001 ms ≈ **1 milisaniye**. İsabet yüzde 99,9'a çıkarsa AMAT = 100 ns + 0,001 × 10 ms = **10,1 mikrosaniye**. Yüz kat hızlandık, ama belleğin kendisi 0,1 mikrosaniyedir: binde bir ıskayla bile ortalama erişim belleğin **101 katı** sürüyor.

Soruyu tersinden çöz. En çok yüzde 10 yavaşlamaya razıysan ıskalara ayırabileceğin süre 10 ns'dir. P_ıska × 10 ms ≤ 10 ns olmalı; ıska oranı **milyonda biri** geçemez. Önceki yazıda TLB'nin yüzde 99 isabeti erişimi yalnız yüzde 3 yavaşlatıyordu. Burada aynı yüzde 99, erişimi bin kat yavaşlatır, çünkü ıskanın bedeli birkaç bellek okuması yerine bir disk okumasıdır.

Milyonda bir, dönen diskin sayısıdır. Sayfayı 100 mikrosaniyede okuyan bir flaş aygıtta binde bir ıska ortalamayı 200 ns'ye, belleğin iki katına çıkarır; yüzde 10'luk sınır da on binde bire gevşer. Aygıt ne olursa olsun hesap aynıdır: razı olduğun ek süreyi, bir ıskanın süresine böl.

## Optimal, FIFO, LRU

Bir ilkeyi değerlendirmek için yanına en iyisini koyarız. **Optimal ilke**, en geç istenecek sayfayı atar. Geleceği bilmediğimiz için uygulanamaz, ama ölçü çubuğudur: "ilkem yüzde 80 isabet veriyor" tek başına bir şey söylemez, "optimal yüzde 82 veriyor" ile birlikte söyler.

Üç çerçeve ve şu diziyi al: 0, 1, 2, 0, 1, 3, 0, 3, 1, 2, 1. Bir sayfaya ilk erişim hangi ilkeyi kullanırsan kullan ıskadır, çünkü sayfa daha önce hiç gelmemiştir. Buna **zorunlu ıska (compulsory miss)** denir. Dizide dört farklı sayfa olduğu için hiçbir değiştirme ilkesi dörtten az ıska yapamaz.

İlk karar altıncı erişimde, 3 istenince gerekir. Bellekte 0, 1 ve 2 var; sırayla yedinci, dokuzuncu ve onuncu erişimde istenecekler. 0'ı atan, bedelini hemen sonraki erişimde öder. 2'yi atan onuncu erişime kadar bir şey ödemez.

En geç isteneni atmanın hiçbir zaman zarar etmediği aynı düşünceyle ispatlanır. Bir plan, en geç istenecek x yerine y'yi atıyor olsun. Sen x'i at, kalan kararlarda planı izle; iki bellek yalnız bir sayfada ayrılır, onda x, sende y vardır. Plan sonradan x'i atarsa sen de y'yi atarsın ve bellekler eşitlenir. Önce y istenirse plan ıska öder, sen ödemezsin; onun attığı sayfayı atıp x'i getirsen bile en çok aynı bedelle aynı duruma gelirsin. Tersi, yani önce x'in istenmesi olamaz, çünkü x en geç istenendir. Takası ilk ayrılıktan başlayıp her kararda yinelersen en iyi plan bile, ıskası artmadan optimal ilkeye dönüşür; demek ki hiçbir plan ondan az ıska yapamaz. Açgözlü algoritmalardaki değişim argümanı budur.

**FIFO (first in, first out)** en eski geleni atar. Altıncı erişimde bu 0'dır, çünkü ilk o gelmişti. Oysa 0'a iki erişim önce yeniden dokunulmuştu ve bir sonraki istek yine 0'dır. FIFO sayfanın yaşını bilir, önemini bilmez.

**LRU (least recently used)** en uzun süredir dokunulmayanı atar: 2'yi. 2 ancak dört erişim sonra istenir. LRU'nun dayanağı **yerellik ilkesidir (principle of locality)**: az önce kullanılan sayfa büyük olasılıkla yakında yine kullanılır. Bu, programlarda gözlenen bir eğilimdir, güvence vermez.

Dizinin sonunda optimal ve LRU 6 isabet (yüzde 54,5), FIFO 4 isabet (yüzde 36,4) yapar. Optimalin beş ıskasının dördü zorunluydu. LRU'nun optimale yetişmesi bu diziye özgüdür; dizi farkı göstermek için seçilmiştir. Şekil 2'de altıncı sütunda, üç ilkenin ilk kez ayrıldığı yere bak.

![Üç çerçeveyle 0, 1, 2, 0, 1, 3, 0, 3, 1, 2, 1 dizisinin çizelgesi. Her erişim bir sütun; sütunda o erişimden sonra bellekte olan sayfalar, en altta sıradaki kurban, boyalı sütun isabet. Vurgulu altıncı sütunda 3 istenir: optimal ve LRU 2'yi, FIFO 0'ı atar. Optimal 6 isabet, atılanlar 2 ve 0. FIFO 4 isabet, atılanlar 0, 1, 2 ve 3. LRU 6 isabet, atılanlar 2 ve 0](assets/degistirme-karsilastirmasi.svg "Şekil 2 — Aynı dizi, üç ilke: FIFO sayfanın önemini değil yaşını bilir")

Kâğıtta doldurduğun bir çizelgeyi şu Python işleviyle denetleyebilirsin. `bellek` listesinin başındaki sayfa sıradaki kurbandır:

```
def iska(dizi, cerceve, ilke):
    bellek, say = [], 0
    for s in dizi:
        if s in bellek:
            if ilke == "LRU":
                bellek.remove(s)
                bellek.append(s)
            continue
        say += 1
        if len(bellek) == cerceve:
            bellek.pop(0)
        bellek.append(s)
    return say
```

İki ilkeyi ayıran, isabetteki `if` bloğudur: LRU, dokunulan sayfanın yaşını sıfırlayan bir FIFO'dur.

Belleği büyütmek ıskayı azaltmalı, değil mi? FIFO'da **artırabilir**. 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 dizisinde FIFO üç çerçeveyle 9, **dört çerçeveyle 10** ıska yapar. 5'in yüklendiği ana bak. Üç çerçevede 1, 2 ve 5; dört çerçevede 2, 3, 4 ve 5 durur. Sıradaki istek 1'dir ve büyük bellekte yoktur. Büyük bellekte 1'e az önce dokunulmuş, bu bir isabet olmuştu. FIFO'da isabet yaşı yenilemediği için 1 en eski kaldı ve atıldı. Küçük bellekte ise 1 daha önce atılıp yeniden yüklendiği için gençti. Buna **Belady anomalisi (Belady's anomaly)** denir.

LRU'da anomali olamaz ve ispatı kısadır. Sayfaları son dokunulma sırasına diz. Bu liste yalnız erişim dizisine bağlıdır, belleğin kaç çerçeve olduğunu bilmez. Üç çerçeveli LRU listenin ilk üçünü, dört çerçeveli ilk dördünü tutar. Küçük bellekteki her sayfa büyükte de vardır; küçükte isabet olan her erişim büyükte de isabettir. Buna **kapsama özelliği (stack property)** denir. "Stack" bu listenin adıdır, ama yalnız tepesinden işlem gören yığından farklıdır: ortadaki bir sayfaya dokununca o sayfa en üste taşınır.

Aynı dizide LRU üç çerçevede 10, dört çerçevede 8 ıska yapar. Üç çerçevedeki 10, FIFO'nun 9'undan kötüdür. LRU'nun güvencesi, bellek büyüyünce bozulmamaktır; her dizide kazanmak değil.

## İş yükü ilkeyi seçtirir

Küçük bir dizide iyi görünmek yetmez. Aşağıdaki ilk iki iş yükünün oranları kendi benzetimimden: 100 sayfa, 40 çerçeve, 10.000 erişim, 20 tekrarın ortalaması.

**Yerelliği olmayan iş yükünde** her sayfa her an eşit olasılıkla istenir. Bellekte hangi 40 sayfanın durduğu fark etmez, isabet yüzde 40'tır. LRU, FIFO ve kurbanı rastgele seçen ilke **aynı** sonucu verir: geçmiş gelecek hakkında bir şey söylemiyorsa ona bakmak kazandırmaz. Geleceği bilen optimal ise burada da yüzde 72 yapar.

**Seksen-yirmi iş yükünde** erişimlerin yüzde 80'i sayfaların yüzde 20'sine gider. Bu 20 sayfanın her biri ortalama 25 erişimde bir, ötekiler 400 erişimde bir istenir. LRU'da her dokunuş sayfayı listenin başına alır; sık istenen sayfa, 40 sayfalık listenin sonuna düşmeden çoğu zaman yeniden istenir. FIFO'da dokunuş bir şey değiştirmez, sık istenen sayfa da sırası gelince atılır. İsabet FIFO'da yüzde 75, LRU'da 84, optimalde 91 çıkar. 10 ms'lik diskle ortalama erişim FIFO'da 2,5, LRU'da 1,6 milisaniyedir. LRU açıkça öndedir, ama ikisi de belleğin on bin katından yavaştır. İlke, belleğe sığmayan bir iş yükünü iyileştirir, kurtarmaz.

**Döngüsel iş yükünde** 50 sayfa sırayla, sonra yine baştan istenir. 49 çerçeveyle LRU da FIFO da 10.000 erişimde **sıfır isabet** yapar. Yeni gelen her sayfa, en uzun süredir dokunulmayanı attırır; döngüde bir sonraki istek de odur. Rastgele seçimde kurban çoğu zaman daha geç istenecek bir sayfadır ve isabet yüzde 95,5'e çıkar. Elli çerçevede üçü de yüzde 99,5 yapar. Tek çerçeve eksikken geçmiş, her seferinde yanlış sayfayı gösteriyor.

Karmaşıklık yazısında ortalama durumun her zaman bir dağılım varsayımı taşıdığını görmüştük. LRU'nun üstünlüğü de bir teorem değil, iş yükü hakkında bir bahistir.

## LRU'yu gerçekten uygulamak: saat algoritması

Kusursuz LRU'nun sorunu, listeyi sayfa hatasında değil **her bellek erişiminde** güncellemek zorunda olmasıdır. Tek bir okumanın yanına birkaç işaretçi yazması eklenir. İşletim sistemi isabetleri görmez bile, çünkü isabette çeviriyi donanım tek başına yapar. Listeyi bırakıp donanıma her sayfanın son erişim zamanını yazdırsan, bu kez kurbanı bulmak için bütün sayfalara bakman gerekir. 4 GB bellekte 4 KB'lik sayfalardan bir milyon tane vardır; JavaScript'te düz bir döngüyle denediğimde bir milyon sayının en küçüğünü bulmak birkaç milisaniye sürdü. Bu, dönen diskin 10 ms'sine eklenen ağır bir yüktür; 100 mikrosaniyelik flaş aygıtta ise okumanın kendisinin on katını aşar.

Çare, daha az şey bilmeye razı olmaktır. Tam sıra yerine her sayfa için tek bir soru sorulur: son baktığımdan beri dokunuldu mu? Cevabı **kullanım biti (use bit; ders kitabında reference bit)** tutar. Sayfaya erişilince donanım biti 1 yapar, silmek işletim sisteminin işidir.

**Saat algoritması (clock algorithm; ders kitabında second-chance)** sayfaları bir daireye dizer ve bir akrep birini gösterir. Kurban gerektiğinde akrebin gösterdiği sayfaya bakılır. Bit 1 ise silinir ve akrep ilerler. Bit 0 ise o sayfa atılır: akrep son uğradığından beri ona kimse dokunmamıştır.

0, 1, 2, 3, 1, 0, 1 dizisini üç çerçeveyle izle. Yeni yüklenen sayfanın biti 1'dir, çünkü komut baştan çalışınca ona dokunur.

1. 3 istendiğinde 0, 1 ve 2'nin bitleri 1'dir. Akrep üçünü de siler, başladığı yere döner ve 0'ı atar.
2. 1 istenir, isabettir ve biti yeniden 1 olur.
3. 0 istenir. Akrep 1'dedir; bitini silip geçer, biti 0 olan 2'yi atar.
4. 1 istenir ve bellektedir.

FIFO üçüncü adımda 1'i atar ve hemen ardından geri ister. Bu dizide saat ve LRU 2, FIFO 1 isabet yapar.

Birinci adım saatin zayıf yanını da gösteriyor. Bütün bitler 1 ise bit kimseyi ayırt edemez ve saat FIFO gibi davranır. Yukarıdaki on bir erişimlik dizide dört kurbanın dördü de FIFO'nunkiyle aynıdır, isabet de 4'te kalır. Tam sıra tutulmayınca kapsama özelliği de gider: Belady dizisinde saat üç çerçevede 9, dört çerçevede 10 ıska yapar.

Yine de tek bit çoğu işi görür. Seksen-yirmi benzetiminde saat yüzde 82 isabetle LRU'nun 84'üne yakın, FIFO'nun 75'inden uzaktır. Multics üzerinde 1960'ların sonunda yapılan bir ölçüm, sayfa başına tutulan geçmişi bit bit artırmış. Aynı komut kümesi geçmişsiz sürümde 3.628, tek bitle 1.659, dört bitle 1.598 sayfa hatası vermiş. Kazancın neredeyse tamamı ilk bitten gelmiş.

Kurbanın değişmiş olması ıskanın bedelini ikiye katlar: önce bir yazma, sonra bir okuma. Kurbanların yarısı değişmişse bir ıska ortalama 10 yerine 15 ms sürer. Donanım bunu ikinci bir bitle, **kirli bitle (dirty bit; ders kitabında modify bit)** bildirir. Saat bu biti de kullanacak biçimde genişletilebilir: önce hem dokunulmamış hem temiz bir sayfa arar, bulamazsa dokunulmamış ama kirli olana döner.

## Talep sayfalama ve çırpınma

Bir program açılırken hangi sayfalarına dokunacağını bilemezsin. **Talep sayfalama (demand paging)** bu yüzden işi gerçekten gerekene kadar erteler: sayfa ancak erişildiğinde getirilir, dokunulmayan sayfa ne disk ne çerçeve harcar. Bedeli, her ilk dokunuşun ıska olmasıdır. Bu zorunlu ıskaları değiştirme ilkesi azaltamaz; sayfayı istenmeden getiren **ön getirme (prefetching)** azaltabilir. Tahmin tutmazsa boşuna okur, belki işe yarar bir sayfayı da atarsın. Sırayla ilerleyen kodda bir sonraki sayfayı tahmin etmek makuldür.

Yer açmak da çoğu zaman son ana bırakılmaz. Boş çerçeve sayısı bir alt eşiğin altına düşünce arka planda bir iş parçacığı uyanır, üst eşiğe kadar yer açar ve yeniden uyur. Tek eşik olsaydı neredeyse her sayfada uyanması gerekirdi. Böylece sayfa hatası çoğu zaman hazır bir çerçeve bulur ve kirli sayfalar diske toplu yazılabilir.

Bütün bu düzen, ayrılanlar sığmasa da **dokunulanlar sığdığı** için işler. Dokunulanları saymanın yolu, bir sürecin son Δ erişimde dokunduğu farklı sayfalara bakmaktır; bu kümeye **çalışma kümesi (working set)** denir. On bir erişimlik dizide Δ = 4 iken küme dokuzuncu erişimde {0, 1, 3}, onuncuda {0, 1, 2, 3} olur: üç çerçeveye bir an sığar, bir an sığmaz. Δ'yı kısa tutarsan gereken sayfaları kaçırırsın, uzun tutarsan artık kullanılmayanları da sayarsın.

Süreçlerin çalışma kümelerinin toplamı belleği aşarsa **çırpınma (thrashing)** başlar: bir süreç için getirilen sayfa, ötekinin az sonra isteyeceği sayfayı attırır, o da geri isterken bir başkasınınkini. Çöküş birden gelir. 100 çerçeve olsun, her süreç kendi 20 sayfasında dönsün, işlemciyi sırayla 200'er erişimlik dilimlerle alsınlar ve kurbanı LRU seçsin. Beş süreç 5 × 20 = 100 sayfayla tam sığar; ilk yüklemeden sonra ıska olmaz. Altıncı eklenince her sürecin sayfaları, sıra öteki beşindeyken atılır. Dönen süreç 200 erişimin 20'sinde ıska yapar, yani yüzde 10. Ortalama erişim 0,1 mikrosaniyeden 1 milisaniyeye, on bin katına çıkar. Altıncı süreç yalnız kendini değil, herkesi yavaşlatır.

Belirtisi ilk bakışta terstir: bellek yetmezken işlemci boş durur, disk sürekli çalışır. Sayfa hatasında işlemciyi hazır bir sürece veriyorduk. Çırpınmada hazır süreç kalmaz, hepsi diski bekler. Boş işlemciyi görüp yeni süreç başlatan bir sistem durumu ağırlaştırır.

Çare, toplamı küçültmek ya da bellek eklemektir. **Kabul denetimi (admission control)** süreçlerin bir bölümünü bir süre bekletir ki kalanların çalışma kümeleri sığsın; örnekteki altı süreçten birini bekletmek öteki beşi tam hıza döndürür. Linux'un bellek yetersizliği katili (OOM killer) başka bir durum içindir: çekirdek, çalışmayı sürdürecek kadar yer açamayınca bir süreci sonlandırır. Çırpınan sistem ise yer açabilir, yalnız açtığı yeri hemen geri ister. Bu yüzden katil hiç devreye girmeden uzun süre çırpınabilir.

## Mülakatta nasıl görünür

Çizelge doldururken düzeneği üç soru toplar: çeviriyi kim yapar (donanım, TLB ve tablo), sayfa yoksa ne olur (istisna ve işleyici), yer yoksa kim çıkar (değiştirme ilkesi). Dört alıştırmayı bu yazı için seçtim; cevaba bakmadan çöz.

**Çizelge.** Üç çerçeveyle 0, 1, 0, 2, 3, 1 dizisinde FIFO ve LRU kaç isabet yapar?

3 istendiğinde bellekte 0, 1 ve 2 vardır. FIFO en eski 0'ı atar, son istek olan 1 bellektedir: 2 isabet. LRU, 0'a daha geç dokunulduğu için 1'i atar ve onu hemen geri ister: 1 isabet. Yakın geçmiş burada yanlış sayfayı göstermiştir.

**Hesap.** Bellek 200 ns, sayfa hatası 8 ms sürüyor. En çok yüzde 10 yavaşlama için ıska oranı ne olabilir?

Ek süre payı 20 ns'dir. 20 ns / 8 ms = 1/400.000: dört yüz bin erişimde en çok bir sayfa hatası.

**Teşhis.** İşlemci yüzde 15, disk yüzde 95 dolu. Daha hızlı işlemci mi, daha çok süreç mi, daha az süreç mi?

Bu tablo çırpınmaya uyar; önce sayfa hatası sayısına bakıp diskteki işin sayfalama olduğunu doğrula. Öyleyse daha az süreç ya da daha çok bellek gerekir. İşlemci zaten boş bekliyor, hızlısı bir şey değiştirmez; yeni süreç ise çalışma kümelerinin toplamını büyütür.

**İspat.** LRU'da bellek büyüyünce ıska neden artamaz ve aynı ispat saat için neden yürümez?

LRU kısmı kapsama özelliğidir. İspat, sayfaların sırasının yalnız erişim dizisine bağlı olmasına dayanır. Saatte bitleri akrep siler, akrep de yer gerektiğinde ilerler. Bitlerin ne zaman silindiği çerçeve sayısına bağlı olduğu için iki bellek aynı listenin parçalarını tutmaz.

### Sırada ne var

Disk burada yalnız sayfaların beklediği yerdi; makine kapanınca takas alanında ne kaldığı önemli değildi. Bir dosyayı kaydettiğinde ise yarın onu adıyla geri istersin. Diskte yalnız numaralı bloklar varken dosya nasıl bulunur?

## Kaynakça

- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 21: Beyond Physical Memory: Mechanisms — takas alanı; bulunma biti ve sayfa hatası; disk adresinin girdide saklanması; işleyicinin adımları ve komutun yeniden denenmesi; okuma sürerken sürecin engellenmesi; sayfa hatasını neden yazılımın işlediği; alt ve üst eşik. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 23: Complete Virtual Memory Systems — yeni ayrılan sayfanın ilk dokunuşta sıfırlanarak verilmesi (demand zeroing). Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-complete.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 18: Paging: Introduction — x86'da ayrı bir geçerlilik biti olmaması; P = 0 iken iki durumu işletim sisteminin ayırması. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts*, onuncu baskı, Virtual Memory bölümünün yazarlarca yayımlanan slaytları — geçerli–geçersiz bit; etkin erişim süresi ve 200 ns ile 8 ms'lik örnek; second-chance, reference bit ve modify bit adları; çalışma kümesi penceresi; çırpınmada boş işlemci. Bölüm onuncu baskıda 10., dokuzuncu baskıda 9. sıradadır. John Wiley & Sons. [Bağlantı](https://www.os-book.com/OS10/slide-dir/PPTX-dir/ch10.pptx)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 22: Beyond Physical Memory: Policies — AMAT formülü ve 100 ns ile 10 ms'lik örnek; optimal ilke; on bir erişimlik dizi ve isabet oranları; zorunlu ıska; Belady anomalisi ve kapsama özelliği; üç iş yükü; her erişimde kayıt ve bir milyon sayfayı tarama sorunu; saat algoritması, kirli bit, ön getirme, kabul denetimi. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf)
- Corbató, F. J. *A Paging Experiment with the Multics System* — sayfa başına k bitlik geçmiş; Tablo 2'de k = 0, 1 ve 4 için 3.628, 1.659 ve 1.598 sayfa hatası. MIT Press, 1969. [Bağlantı](https://multicians.org/paging-experiment.pdf)
- Denning, P. J. *Thrashing: Its Causes and Prevention* — çalışma kümesinin zaman penceresiyle tanımı; çırpınmanın bellek kıtlığını işlemci fazlasına çevirmesi ve hizmeti birden çökertebilmesi. AFIPS Fall Joint Computer Conference, 1968. [Bağlantı](https://denninginstitute.com/pjd/PUBS/thrashing-1968.pdf)
- Linux çekirdek belgeleri. *Memory Management: Concepts overview* — bellek yetersizliği katilinin, çekirdek yeterince bellek geri kazanamadığında çağrılması; 24 Aralık 2026'da bakıldı. The Linux Kernel Organization. [Bağlantı](https://raw.githubusercontent.com/torvalds/linux/master/Documentation/admin-guide/mm/concepts.rst)
