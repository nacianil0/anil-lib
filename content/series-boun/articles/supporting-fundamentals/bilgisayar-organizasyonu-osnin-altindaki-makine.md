---
article_id: article_10e5a169-82f9-49ef-8b2d-296c2f49149e
title: "Bilgisayar Organizasyonu: OS'nin Altındaki Makine"
slug: bilgisayar-organizasyonu-osnin-altindaki-makine
category: supporting-fundamentals
level: advanced
reading_order: 37
summary: "Aynı sayıda toplama yapan iki döngüden biri, yalnız veriyi başka sırayla gezdiği için birkaç kat geç bitebilir. Bu yazı farkın donanımda nereden doğduğunu ve koda bakarak nasıl hesaplanacağını gösterir."
tags:
  - bilgisayar-organizasyonu
  - bellek-hiyerarsisi
  - onbellek
  - boru-hatti
  - ram-modeli
content_hash: sha256:5da73a9c0289e9cf56e8d58ccd72547c41d5a01dd2b4bbacb8113b5a667847ee
classification_version: 1
classification_batch: 12
revised_at: "2026-12-24"
revision_note: "Çakışma ıskası boş yerle değil eşlemeyle tanımlandı; bağlam anahtarının çevrim olarak sabit kaldığı yanlıştı, iki ölçüm arasında artmış. Gerçek dışı isabet tablosu iki döngüyle değişti."
---
## Soyutlamanın altına inmek

1000 × 1000'lik bir matrisin sayılarını toplayan iki döngü yazalım. Matris, C'de olduğu gibi satır satır saklansın: bir satırın sayıları bellekte yan yana durur, ardından sonraki satır gelir.

```c
/* satır satır */
for (i = 0; i < 1000; i++)
    for (j = 0; j < 1000; j++)
        toplam += A[i][j];

/* sütun sütun */
for (j = 0; j < 1000; j++)
    for (i = 0; i < 1000; i++)
        toplam += A[i][j];
```

İkisi de bir milyon sayı okur ve bir milyon toplama yapar. Karmaşıklık makalesindeki RAM modeli her bellek erişimini aynı fiyattan saydığı için ikisine de aynı maliyeti biçer. Gerçek bir makinede ise yalnız gezme sırası yüzünden aralarında birkaç kat fark çıkabilir.

**Bellek erişimleri neden aynı fiyatta değil, fark ne kadar ve bir döngünün payına düşeni koda bakarak nasıl hesaplarsın?**

## Neden bir hiyerarşi var

Cevap iki yerde: bellek hücresinin türünde ve belleğin büyüklüğünde. Hücre iki ayrı biçimde kurulabilir.

**Statik bellek (static RAM, SRAM)** hücresi altı transistörden, yani elektrikle açılıp kapanan altı küçük anahtardan oluşur. Değeri, çıkışı kendi girişine dönen bir devre tutar. Hücre seçildiği anda değeri okunur, durumunu da kendiliğinden korur.

**Dinamik bellek (dynamic RAM, DRAM)** hücresi ise tek bir transistör ve elektrik yükü tutan tek bir kondansatörden ibarettir. Değer bu yükte durur. Okumak için hücre seçilir ve kondansatörün yeterince boşalması beklenir; bu bekleme dinamik belleğin ne kadar hızlanabileceğini doğrudan sınırlar. Üstelik yük sızdığı için hücrenin düzenli olarak **tazelenmesi (refresh)** gerekir.

Altı transistörle bir transistör arasındaki fark, aynı silikon alanına kaç bit sığdığının farkıdır. Hızlı hücre bu yüzden pahalıdır, ucuz olan ise yavaştır.

Hücrenin türü tek başına yetmez. Aynı tür hücreden yapılmış iki bellekten onlarca kilobaytlık olanı, bir iki megabaytlık olandan birkaç kat çabuk cevap verir, çünkü büyük bir bellekte sinyalin gideceği tel daha uzundur. Yani parası olan da hem büyük hem hızlı tek bir bellek yapamaz; yapabildiği, küçük ve hızlı bir belleği büyük ve yavaş olanın önüne koymaktır. Bu küçük belleğe **önbellek (cache)** denir. Bellekten son gelen verinin kopyasını işlemcinin yanında tutar ve neyin duracağını donanım seçer. Genellikle birkaç kat hâlinde dizilir: işlemciye en yakın ve en küçük olana L1 (level 1), arkasındaki daha büyük ve daha yavaş olana L2 denir.

Peki küçük bir hızlı bellek nasıl büyük bir hızlı bellek gibi davranabilir? Cevap, bellek yönetimi makalesinde TLB'yi işe yarar kılan **yerelliktir (locality)**. Zamansal yerellik, az önce kullanılan verinin yakında yine kullanılacağını söyler; uzamsal yerellik, bir adrese erişen programın komşu adreslere de erişeceğini. İkisi de programların gözlenmiş bir huyudur, bir teorem değil; bütün hiyerarşi bu huy üzerine bahis oynar.

Bahsin kazancını saymak için bir birim gerekiyor. İşlemci işini bir saatin vuruşlarıyla yapar; iki vuruş arasına **saat çevrimi (clock cycle)**, kısaca çevrim denir. (Graflardaki çevrimle yalnız adı ortaktır.) 3 GHz'lik bir işlemcide bir çevrim, nanosaniyenin üçte biridir.

Ulrich Drepper'ın 2007 tarihli bellek incelemesindeki hesapta ana bellek erişimi 200, önbellek erişimi 15 çevrimdir. Yüz veri ögesine yüzer kez erişen bir kod, önbelleksiz 10.000 × 200 = 2.000.000 çevrim harcar. Önbellekle her ögenin ilk erişimi **ıskadır (miss)**, yani veri önbellekte bulunamaz ve bellekten gelir: 100 × 200 = 20.000. Kalan 9.900 erişim **isabettir (hit)**: 9.900 × 15 = 148.500. Toplam 168.500 çevrim eder ve süre yaklaşık on ikide bire iner. Kazanç zamansal yerellikten gelir; her ögeye bir kez dokunulsaydı bu hesapta hiç kazanç olmazdı.

## Hiyerarşinin sayıları

Şekil 1 katmanları erişim maliyetlerine göre logaritmik bir eksene diziyor. Eksende her aralık on kattır, bu yüzden katmanlar arasındaki uzaklık doğrudan kaç mertebe fark olduğunu gösterir.

![Logaritmik bir çevrim ekseni, 1'den 10⁸'e; her aralık on kat. Soldan sağa altı nokta: yazmaç 1 çevrim, 1 KB'ın altı; L1 veri önbelleği 3 çevrim, onlarca KB; L2 önbelleği 14 çevrim, birkaç MB; ana bellek 240 çevrim, GB mertebesi; SSD 10⁵ çevrim dolayı; dönen disk 3 × 10⁷ çevrim, TB mertebesi. İlk dört nokta solda sıkışık, dönen disk sağ uçta. Eksenin altındaki ayraçlar yazmaçtan belleğe yaklaşık 2,5, bellekten SSD'ye 2,5–3, bellekten dönen diske yaklaşık 5 mertebe gösteriyor. Notlar: ilk dört sayı bir Pentium M için üreticinin verdiği değerler; SSD 25–75 mikrosaniye, dönen disk 10 milisaniye, 3 GHz saatle çevrildi; bugünkü işlemcilerin çoğunda L2 ile bellek arasında bir de L3 var.](assets/bellek-hiyerarsisi-katmanlari.svg "Şekil 1 — Katmanlar arasındaki fark mertebe cinsindendir: yazmaçtan ana belleğe iki buçuk, ana bellekten SSD'ye üçe yakın, dönen diske beş")

İlk dört sayı, Drepper'ın bir Pentium M için aktardığı yaklaşık üretici değerleridir. Yazmaç, işlemcinin içinde, komutların doğrudan kullandığı birkaç değerlik yerdir. Bugünkü işlemcilerin çoğunda L2 ile bellek arasında, işlemci çekirdeklerinin paylaştığı bir L3 daha bulunur; 2024'te tanıtılan Zen 5'te sekiz çekirdeğe 32 MB'a kadar düşer.

Sayılar 2007'nindir, ama yazmaç ile ana bellek arasındaki iki buçuk mertebe Aralık 2026 itibarıyla da geçerli: 3 GHz'de 240 çevrim 80 nanosaniye eder, 2024'ün bir masaüstü işlemcisinde ölçülen bellek gecikmesi ise 70 nanosaniyenin biraz üstündedir. Depolama tarafı değişti. Ana bellekten dönen diske beş mertebe vardır, SSD'ye üçe yakın.

Drepper bir de ölçüm verir. Başka bir işlemcide, veriyi rastgele sırayla değiştiren bir döngünün öge başına süresi, veri L1'e sığdığı sürece 10 çevrimin altında kalır; L2'ye taşınca 28'e, L2 de yetmeyince 480'e sıçrar. Bunlar bir iş yükünün ortalamasıdır, tek erişimi veren şekildeki sayılarla kıyaslanmaz. Yine de bir şeyi gösterirler: veri önbelleğe sığıyorsa rastgele gezmek de ucuzdur. Pahalı olan, önbellekten büyük bir veride rastgele gezmektir.

## AMAT bir kat yukarı çıkıyor

Önbellek tek tek baytları tutmaz. Bellekle arasındaki alışveriş birimine **önbellek satırı (cache line)** denir ve bugünkü x86-64 işlemcilerde 64 bayttır. Bu, uzamsal yerellik üzerine oynanmış bir bahistir: bir bayt istendiğinde altmış dört bayt getirilir, çünkü komşuların da isteneceği varsayılır. Satır daha büyük olsaydı komşudan daha çok kazanırdın, ama her ıskada daha çok veri taşınır ve önbelleğe daha az satır sığardı.

Şimdi iki döngüye dönelim. Sayılar 8 baytlık, önbellek 32 KB olsun; hesap kolay kalsın diye önce tek kat önbellek varsayalım.

- **Satır satır:** bir önbellek satırına sekiz sayı sığar. İlki ıskadır, getirdiği satırda yanındaki yedi sayı da bulunduğu için sonraki yedi erişim isabettir. Iska oranı 1/8.
- **Sütun sütun:** yan sayı yine aynı önbellek satırındadır, ama ona sıra gelene kadar matrisin 1000 satırından birer önbellek satırı, yani 64.000 bayt gelmiştir. 32 KB'lık önbellek ilkini çoktan atmıştır. Her erişim ıskadır.

Ortalamayı sanal bellek makalesindeki ölçüt, ortalama bellek erişim süresi (AMAT) verir: AMAT = isabet süresi + ıska olasılığı × ıska cezası. Orada üst kat bellek, alt kat diskti; burada üst kat önbellek, alt kat bellek. İsabet süresi her erişimde ödenir, çünkü işlemci verinin orada olmadığını ancak bakınca öğrenir.

- Satır satır: 3 + 1/8 × 240 = **33 çevrim**
- Sütun sütun: 3 + 1 × 240 = **243 çevrim**

Toplama sayısı aynı kalırken erişim başına ortalama 7,4 katına çıktı. Matris 50 × 50 olsaydı bütünü 20.000 bayt tutar, önbelleğe sığardı; sütun sütun gezerken de gelen önbellek satırı yerinde durur, iki döngü de 33 çevrimde kalırdı. Koda bakarken sorulacak soru budur: getirdiğin önbellek satırına yeniden dokunana kadar araya, toplamı önbelleğe sığmayan başka önbellek satırları giriyor mu?

### İkinci kat eklenince

Gerçek makinede L1'in arkasında L2 vardır. Bin erişim sayalım: L1 bunların yüzde 95'ini, L2 de kendisine gelenlerin yüzde 90'ını karşılasın.

- 950 erişim L1'de biter, 3'er çevrim.
- 50'si L1'i ıskalar ve L2'ye sorar. 45'i orada biter: 3 + 14 = 17 çevrim.
- 5'i belleğe iner: 3 + 14 + 240 = 257 çevrim.

Toplam 2.850 + 765 + 1.285 = 4.900, ortalama 4,9 çevrim. Aynı sayımı formüle dökünce bir ıskanın cezasının (miss penalty), alttaki katın kendi ortalaması olduğu görünür:

```
AMAT = T_L1 + P_ıska(L1) × ( T_L2 + P_ıska(L2) × T_bellek )
     = 3    + 0,05       × ( 14   + 0,10       × 240 )      = 4,9
```

L3 eklemek istersen T_bellek'in yerine L3'ün ortalamasını yazarsın. İkinci oran bütün erişimlerin değil, L1'i ıskalayanların içindeki orandır.

Döngüleri 1 MB'lık bir L2 ile yeniden hesaplayalım. Sütun gezerken araya giren 64.000 bayt L2'ye sığar, dolayısıyla L1'in ıskaladığı sekiz erişimden yedisi satırını L2'de bulur. Matris 20.000 × 20.000 olunca araya giren satırlar 1,28 MB tutar ve L2 de yetmez.

| Matris | Satır satır | Sütun sütun |
|---|---|---|
| 50 × 50 | 34,75 | 34,75 |
| 1000 × 1000 | 3 + 1/8 × (14 + 240) = 34,75 | 3 + 14 + 1/8 × 240 = 47 |
| 20.000 × 20.000 | 34,75 | 3 + 14 + 240 = 257 |

Tablodaki hesap benimdir. Üç boyda da iki döngünün komut sayısı aynıdır; fark, bir satırın yeniden istenene kadar hangi katta kalabildiğinden doğar.

Bu sayılar erişim başına ortalamadır, programın ne kadar yavaşlayacağını söylemez. İşlemci beklerken başka komutlar yürütebilir, sırayla gezilen veriyi istenmeden getirebilir; komutların hepsi belleğe de gitmez. Farkın yönünü ölçüm doğrular. Drepper 1000 × 1000'lik iki matrisi çarparken ikinci matrisi sütun sütun gezince 16,8 milyar çevrim ölçmüş. O matrisin satırlarıyla sütunlarını yer değiştirip aynı çarpmaları satır satır yapınca süre, kopyalama dahil, 3,9 milyara inmiş: 4,3 kat. Büyük veride erişim sırası bu yüzden bir uygulama ayrıntısı değil, bir tasarım kararıdır.

## Önbellek adresi nasıl böler

Buraya kadar bir satırın, yer olduğu sürece önbellekte kaldığını varsaydık. Oysa gelen satır her yere konamaz.

Adres üç parçaya bölünür. En alttaki bitler satır içindeki **konumdur (offset)**; 64 baytlık satır için 6 bit. Ortadaki bitler, yani indis, satırın önbellekte nereye düşebileceğini seçer. Kalan üst bitler **etiket (tag)** olur ve satırla birlikte saklanır, çünkü aynı yere düşebilen pek çok adres vardır ve hangisinin durduğu ayırt edilmelidir.

İndis neden en üstten değil de konumun hemen üstünden alınır? Bellekte yan yana duran satırlar düşük bitlerde ayrılır, böylece farklı yerlere düşerler. Üst bitler kullanılsaydı bir dizinin bütün satırları aynı yere yığılırdı.

Asıl tasarım kararı ortadaki alanın kaç bit olduğudur. İki uç ve aralarında bir uzlaşma vardır.

**Tam çağrışımlı (fully associative)** önbellekte ortadaki alan sıfır bittir: her satır her yere düşebilir. Esnekliğin bedeli, her satır için bir karşılaştırıcı gerekmesidir. 4 MB'lık ve 64 baytlık satırları olan bir önbellek 65.536 satır tutar; hepsinin etiketine aynı anda bakmak 65.536 karşılaştırıcı ister, sırayla bakmak ise çok uzun sürer. Bu yüzden tam çağrışımlılık küçük yapılarda kullanılır.

**Doğrudan eşlemeli (direct-mapped)** önbellekte her adresin gidebileceği tek bir yer vardır. Aynı örnekte adresin 6'dan 21'e kadarki 16 biti satırı doğrudan seçer. Tek karşılaştırıcı yeter, hızlıdır, ucuzdur. Kırılganlığı şudur: aynı yere düşen iki blok, önbelleğin geri kalanı tamamen boşken bile birbirini atar. (Blok, belleğin satır boyunda bir parçasıdır.)

**Kümeli çağrışımlı (set-associative)** önbellek ikisinin ortasıdır. Satırlar **önbellek kümelerine (cache set)** ayrılır; adres bir kümeyi seçer, küme içindeki birkaç yerden herhangi biri kullanılabilir ve o kümenin etiketleri aynı anda karşılaştırılır. Blok numarası küme sayısına bölününce aynı kalanı veren bloklar aynı kümeye düşer. Aynı 4 MB'lık önbellek 8 yollu kurulursa 8.192 küme olur ve kümeyi seçmek 13 bit ister.

Bu düzende bir adresi bölelim: 0x12345678. En alttaki 6 bit konumu verir, 56. Sonraki 13 bit kümeyi, 4.441. Kalanı etikettir, 0x246. Yarım megabayt ilerideki 0x123C5678'in konumu ve kümesi aynıdır, yalnız etiketi 0x247 olur. Etiket saklanmasaydı donanım bu ikisini ayıramazdı.

Şekil 2 üç düzeni aynı erişim dizisi üzerinde karşılaştırıyor: blok 3, 11, 3, 11.

![Üstte bir adres çubuğu üç parçaya bölünmüş: etiket, vurgulu küme indisi ve konum. Altında sekiz yuvalı üç önbellek düzeni, erişim sırası blok 3, 11, 3, 11. Doğrudan eşlemeli: 3 mod 8 ile 11 mod 8 ikisi de 3; yalnız 3 numaralı yuva dolu, içinde blok 11 var. Sonuç ıska, ıska, ıska, ıska; son ikisi çakışma ıskası, çünkü yedi yuva boşken ikisinin de gidebileceği yuva tek. İki yollu kümeli çağrışımlı: dört küme, 3 mod 4 ile 11 mod 4 ikisi de 3; küme 3'ün iki yuvasında blok 3 ve blok 11 yan yana. Sonuç ıska, ıska, isabet, isabet. Tam çağrışımlı: tek küme, iki blok ilk iki yuvada; sonuç aynı, bedeli sekiz yuva için sekiz karşılaştırıcı.](assets/onbellek-eslemesi.svg "Şekil 2 — Aynı dört erişim, üç eşleme düzeni: çakışma nereden çıkar")

Doğrudan eşlemeli düzende dört erişim de ıskadır, ama son ikisi ilk ikisinden farklıdır. İlk ikisi hiçbir düzende önlenemezdi: bir bloğa ilk erişim, önbellek boş da olsa dolu da olsa ıskadır. Buna **zorunlu ıska (compulsory miss)** denir. Son ikisi öteki iki düzende isabet oldu.

Daha önce gelmiş bir bloğun ıskasını sınıflamak için tek soru yeter: aynı boyda, ama her bloğun her yere konabildiği bir önbellek bu erişimde isabet eder miydi? Ederse suç eşlemenindir, buna **çakışma ıskası (conflict miss)** denir. Etmezse kullanılan veri önbelleğe sığmıyordur, buna **kapasite ıskası (capacity miss)** denir. Boş yer aramak yanıltır, çünkü çalışan bir önbellek neredeyse hep doludur ve dolu önbellekte de çakışma olur.

İşletim sisteminin bellekte tuttuğu sayfalar da bir önbellek gibi çalışır, ama onu donanım değil yazılım yönetir ve orada çakışma ıskası **yoktur**: o önbellek tam çağrışımlıdır, bir sayfa fiziksel bellekte herhangi bir çerçeveye konabilir.

## Komut yürütme ve zamanın denklemi

Bir işlemcinin bir komutu işlemesi üç adımdır: getir, çöz, yürüt. Bunu yapan donanımın iki yarısı vardır. Yazmaçlar değeri tutar ve yalnız saatin vuruşunda değişir. İki vuruş arasında kapılar yeni değeri hesaplar; çıkışı yalnız o anki girdiye bağlı olan bu yarıya **birleşimsel devre (combinational circuit)** denir. Cebirsel yapılar makalesinde sadeleştirdiğimiz Boolean ifadeleri burada çalışır. Bir ifadeyi iki terim kısaltmak o devrede daha az kapı demektir; gecikme ise devrenin derinliğine bağlıdır ve her kısaltmada azalmaz. Çevrim, en derin yolun sonucu yazmaca yetişecek kadar uzun olmak zorundadır.

Programın süresi üç sayının çarpımıdır; birimleri yazınca komutlar ve çevrimler sadeleşir:

```
süre          komut       çevrim       süre
------  =  ---------- × ---------- × --------
program     program      komut        çevrim
```

Yani **süre = komut sayısı × komut başına çevrim (cycles per instruction, CPI) × saat çevrimi süresi.** Çarpanlardan biri iyileşirken öteki bozulabilir. Saat frekansını yükseltmek çevrim süresini kısaltır, ama bellek gecikmesi nanosaniye cinsinden sabit kaldığı için CPI'yi yükseltir: 80 nanosaniyelik bekleme 1 GHz'de 80, 3 GHz'de 240 çevrimdir.

"Daha hızlı işlemci aldım, program neden aynı oranda hızlanmadı?" sorusunu sayıyla cevaplayalım. Hiç beklemeyen bir komut 1 çevrim sürsün, komutların yüzde 2'si belleğe insin.

- 1 GHz: CPI = 1 + 0,02 × 80 = 2,6. Çevrim 1 ns, komut başına 2,6 ns.
- 3 GHz: CPI = 1 + 0,02 × 240 = 5,8. Çevrim 1/3 ns, komut başına 1,93 ns.

Saat üç kat, program 1,34 kat hızlandı. Komut başına düşen 0,02 × 80 = 1,6 nanosaniyelik bekleme hiçbir saatle kısalmaz; kısalan yalnız 1 nanosaniyelik hesaptır.

**Boru hattı (pipeline)** komutları arka arkaya dizmek yerine aşamalarda örtüştürür: biri çözülürken öteki getirilir. Beş aşamalı bir işte yüz komutu tek tek bitirmek 500 çevrim sürer. Her çevrimde bir yenisini başlatırsan ilki 5 çevrimde, kalan 99'u birer çevrim arayla biter: 104. Kazanç tek bir komutun süresinde değildir, her komut yine bütün aşamalardan geçer; birim zamanda biten komut sayısındadır (throughput).

Örtüşme, bellek beklemesinin dışında iki yerde daha bozulur. Bir komut öncekinin sonucunu bekliyorsa arada boşluk kalır. Bir `if` geldiğinde ise sıradaki komutun hangisi olduğu, koşul hesaplanana kadar belli değildir. İşlemci beklemek yerine tahmin eder ve o yoldan devam eder; buna dal kestirimi (branch prediction) denir. Tahmin yanlış çıkarsa (branch misprediction) o yolda hazırlananlar atılır.

Bellek maliyeti iki algoritma arasındaki seçimi de değiştirir. A, n² işlem yapsın ve hepsini L1'de bulsun (3 çevrim); B, 20n işlem yapsın ama her birinde ana belleğe insin (3 + 240 = 243 çevrim). RAM modelinde n² ile 20n karşılaştırılır ve iki maliyetin eşitlendiği girdi boyu, yani **kesişim noktası**, n = 20'dir. Çevrim cinsinden 3n² ile 4.860n karşılaştırılır ve kesişim n = 1.620'ye kayar. B'nin sabiti A'nınkine göre seksen bir kat büyümüş, büyüme sırası aynı kalmıştır. "Hangisini kullanayım?" sorusunun cevabı 20 < n < 1.620 aralığında tersine döner: RAM modeli orada B'yi seçer, bu maliyetlerle A kazanır.

1.620 uç durumdur. B veriyi sırayla gezip sekiz erişimde bir ıska yapsaydı işlem başına 33 çevrim öderdi ve kesişim 20 × 33 / 3 = 220 olurdu. Erişim düzeni sınırın yerini belirler; girdi sınırı çok aşınca yine yavaş büyüyen kazanır.

## Üç eski borç

**TLB bir önbellektir.** Bellek yönetimi makalesinde son adres çevirilerini tutan yapı olarak gördüğümüz TLB'ye aynı hesap uyar; yalnız satırı bir sayfanın çevirisidir ve ıska cezası tek bir bellek erişimi değil, sayfa tablosunun her düzeyi için bir erişimdir.

**Sayfa boyutunun iki yönlü takası.** Bellek yönetimi makalesinde büyük sayfanın iç parçalanmayı artırdığını söylemiştik; şimdi öteki yönü sayabiliriz. Bir TLB'nin kapsadığı bellek miktarı (TLB coverage, TLB reach), girdi sayısı çarpı sayfa boyutudur. 64 girdilik bir TLB, 4 KB'lık sayfalarla 256 KB kapsar; aynı TLB 2 MB'lık sayfalarla 128 MB kapsar, yani beş yüz on iki kat. Bedeli iç parçalanmadır: bir bölgenin son sayfası ortalama yarı boş kalır ve 2 MB'lık sayfada bu yarım sayfa 1 MB demektir; ayrıca her sayfa hatası 4 KB yerine 2 MB'lık bir sayfayı hazırlamak zorundadır.

Yönü iş yükü belirler. Girişteki 1000 × 1000'lik matriste bir satır 8.000 bayttır; sütun gezen döngü her adımda yeni bir 4 KB'lık sayfaya düşer ve 64 girdi bin sayfaya yetmez. 2 MB'lık sayfada 8 MB'lık matrisin tamamı dört beş girdiye sığar. Bugünkü işlemciler en yakın TLB'nin arkasına binlerce girdilik, daha yavaş bir ikincisini koyar, ama 4.096 girdi de 4 KB'lık sayfayla ancak 16 MB eder. Drepper, 512 MB'lık veride rastgele gezmeyi 2 MB'lık sayfalarla yüzde 38 daha hızlı ölçmüş. Küçük ve dağınık bölgeler kullanan bir programa ise küçük sayfa daha uygundur.

**Bağlam anahtarı neden saatle aynı oranda ucuzlamayabilir?** Süreçler makalesindeki iki ölçüme göre bağlam anahtarı 1996'da 200 MHz'de 6 mikrosaniye, yani 1.200 çevrim; 2007'de 2 GHz'de 3,8 mikrosaniye, yani 7.600 çevrim sürüyordu. Bu iki ölçüm arasında saat on kat hızlanırken geçiş 1,6 kat hızlanmış, çevrim olarak pahalanmış. Makineler ve yöntemler farklı olduğu için karşılaştırma kabadır. Süreçler makalesinin OSTEP kitabından aktardığı değer, 2–3 GHz'de 1 mikrosaniyenin altı, saate daha iyi uyar. Oran makineye ve işe göre değişir.

John Ousterhout işletim sisteminin donanıma göre geri kaldığını daha 1990'da ölçmüştü. 2,8 kat hızlı bir makinede boş bir sistem çağrısı 1,4 kat hızlanır (207 mikrosaniyeden 148'e), iki süreç arasında bir baytın gidip gelmesi ise neredeyse hiç: 3,66 milisaniyeden 3,52'ye. Ousterhout bağlam anahtarındaki geriliğe iyi bir açıklaması olmadığını yazar.

Benim açıklamam, geçişte hesabın az, bellek işinin çok olmasıdır. Eski sürecin yazmaçları belleğe yazılır, yenisininkiler okunur, ardından yeni süreç verisini önbellekte bulamayıp ilk erişimlerinde alt katlara iner. İkinci kısmın ağırlığı ölçülmüştür: 1996'daki 6 mikrosaniye, veriye dokunmayan iki süreç içindi; her biri 32 KB gezen sekiz süreçte geçiş 101 mikrosaniyeye çıkar. Böyle bir işin süresi, CPI hesabındaki 1,6 nanosaniye gibi saatle kısalmaz; saat hızlandıkça aynı bekleme daha çok çevrim eder.

Yeni bellekler bunu pek değiştirmedi. Yıllar içinde asıl artan, bant genişliğidir (bandwidth), yani saniyede taşınan bayt sayısı; aynı anda daha çok bayt taşıyarak büyütülebilir. İlk baytın gelme süresi, yani gecikme (latency), pek kısalmadı, çünkü kondansatörün boşalmasını ve sinyalin yolunu beklemek işlemcinin saatiyle hızlanmaz. Az veriyi çok yerden toplayan geçiş de bu gecikmeye takılır.

## Mülakatta nasıl görünür

Bilgisayar organizasyonu yazılı sınavın konu listesinde ayrı bir başlık değildir. Saat, yazmaç ve birleşimsel devre sayısal tasarımın konusudur; bellek hesabı ise bir algoritmanın ya da işletim sistemi kararının gerekçesini yazarken işe yarar. Aşağıdaki üç problemde çözüme bakmadan önce sonucu kestirmeyi dene.

**1. Matristeki sayılar 8 yerine 4 bayt olsaydı iki döngünün ortalaması ne olurdu?** Tek kat önbellek, 3 ve 240 çevrim, 1000 × 1000 matris.

Satır satır gezen döngüde önbellek satırına on altı sayı sığar ve ortalama 3 + 240/16 = 18 çevrime iner. Sütun sütun gezende hiçbir şey değişmez: araya yine 1000 önbellek satırı girer, yine 64.000 bayt eder, ortalama 243'te kalır. Veriyi küçültmek, getirdiği satırı kullanan koda yarar.

**2. Sekiz yuvalı, doğrudan eşlemeli bir önbellekte 0, 1, 2, 3, 4, 5, 6, 7, 0, 8, 0 bloklarına erişiliyor. Hangi erişim hangi türden ıskadır?**

İlk sekizi zorunlu ıskadır. Ardından gelen 0 isabettir. 8 ilk kez istendiği için zorunlu ıskadır; önbelleğin o sırada dolu olması türünü değiştirmez. 8 mod 8 = 0 olduğundan blok 0'ı atar ve son 0 ıska olur. En uzun süredir kullanılmayanı atan (LRU), tam çağrışımlı bir önbellek 8'e yer açmak için blok 1'i çıkarırdı ve son 0 isabet ederdi. Demek ki son ıska çakışmadır, üstelik sekiz yuvanın sekizi de doluyken.

**3. Hiç beklemeyen komut 1 çevrim, bellek 80 ns, komutların yüzde 2'si belleğe iniyor. 3 GHz'lik makinede saati iki katına çıkarmak mı, belleğe inen payı yarıya düşürmek mi daha çok kazandırır?**

Bugünkü süre komut başına 0,33 + 1,6 = 1,93 ns. Saat 6 GHz olursa 0,17 + 1,6 = 1,77 ns, yalnız 1,09 kat hızlanma. Pay yüzde 1'e inerse 0,33 + 0,8 = 1,13 ns, 1,71 kat. Sürenin büyük kısmı beklemeyse kazanç oradadır.

## Kaynakça

- Drepper, U. *What Every Programmer Should Know About Memory*, Sürüm 1.0, Red Hat, 21 Kasım 2007 — statik ve dinamik hücrenin yapısı; büyük önbellekte tel gecikmesi; 200 ve 15 çevrimlik hesap; Pentium M için erişim tablosu (yazmaç ≤ 1, L1 yaklaşık 3, L2 yaklaşık 14, ana bellek yaklaşık 240 çevrim); rastgele değiştirme ölçümündeki üç düzey (10'un altı, 28, 480 çevrim); 64 baytlık satır, adresin bölünmesi ve 4 MB'lık önbellekte üç düzenin sayıları; 1000 × 1000 matris çarpımı ölçümü (Intel Core 2, 16.765.297.870 ve 3.922.373.010 çevrim); 2 MB'lık sayfayla rastgele gezme ölçümü. İki döngünün AMAT hesapları ve kesişim hesabı benimdir. [Bağlantı](https://people.freebsd.org/~lstewart/articles/cpumemory.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 44: Flash-based SSDs, Sürüm 1.10 — flaş sayfasını okuma süresi: hücre türüne göre 25, 50 ve yaklaşık 75 mikrosaniye. Çevrime çevirme benim hesabımdır (3 GHz). [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf)
- AMD, *Next Generation "Zen 5" Core*, Hot Chips 2024 sunumu — sekiz çekirdekli birimde 32 ya da 16 MB L3; çekirdek başına 1 MB L2; veri tarafında birinci düzeyde 96, ikinci düzeyde 4K girdilik TLB. [Bağlantı](https://www.hc2024.hotchips.org/assets/program/conference/day2/24_HC2024.AMD.Cohen.Subramony.final.pdf)
- Chips and Cheese, *AMD's Ryzen 9950X: Zen 5 on Desktop*, 2024 — DDR5-6000 ile 70 nanosaniyenin biraz üstünde bellek gecikmesi; DDR3-1333'lü Core i7-4770 ile aynı dolayda. [Bağlantı](https://chipsandcheese.com/p/amds-ryzen-9950x-zen-5-on-desktop)
- MIT 6.004 *Computation Structures* ders notları, Caches and the Memory Hierarchy — isabet süresinin her erişimde ödenmesi, AMAT'ın kat kat kurulması, indisin düşük bitlerden alınması ve çakışma ıskası. [Bağlantı](https://computationstructures.org/lectures/caches/caches.html)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 22: Beyond Physical Memory: Policies, Sürüm 1.10 — ıskaların üç türü, zorunlu ıskanın bir ögeye ilk başvuru olması ve işletim sisteminin sayfa önbelleğinde çakışma ıskasının bulunmaması. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf)
- MIT 6.004 *Computation Structures* ders notları, Pipelining the Beta — sürenin üç çarpanı, çevrimi devredeki en uzun yolun belirlemesi, komutların birbirini beklemesinin CPI'yi yükseltmesi ve yanlış tahminde geri dönülmesi. [Bağlantı](https://computationstructures.org/lectures/pbeta/pbeta.html)
- McVoy, L. & Staelin, C. *lmbench: Portable Tools for Performance Analysis*, USENIX 1996 — Tablo 10, Linux/i686: iki süreç ve 0 KB için 6, sekiz süreç ve 32 KB için 101 mikrosaniye. [Bağlantı](https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/mcvoy.pdf)
- Li, C., Ding, C. & Shen, K. *Quantifying The Cost of Context Switch*, ExpCS 2007 — 2,0 GHz'lik Intel Xeon'da ortalama doğrudan geçiş bedeli 3,8 mikrosaniye. [Bağlantı](https://www.usenix.org/legacy/events/expcs07/papers/2-li.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 6: Mechanism: Limited Direct Execution, Sürüm 1.10 — 2–3 GHz'lik işlemcilerde 1 mikrosaniyenin altındaki sonuçlar; makine adı ve ölçüm ayrıntısı verilmiyor. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf)
- Ousterhout, J. K. *Why Aren't Operating Systems Getting Faster As Fast as Hardware?*, USENIX Summer Conference, Haziran 1990 — Tablo 1–3, MicroVAX 2 ile IBM RT-APC: 0,9 ve 2,5 MIPS; boş sistem çağrısı 207 ve 148 mikrosaniye; iki süreç arasında gidiş geliş 3,66 ve 3,52 milisaniye. Yazar, bağlam anahtarının RISC makinelerinde yaklaşık iki kat pahalı kalmasına iyi bir açıklaması olmadığını söylüyor. [Bağlantı](https://web.stanford.edu/~ouster/cgi-bin/papers/osfaster.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü, yüksek lisans programı sayfası (erişim: 23 Aralık 2026) — yazılı bilimsel sınavın konu listesi. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
