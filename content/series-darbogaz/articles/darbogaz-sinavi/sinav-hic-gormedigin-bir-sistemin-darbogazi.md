---
article_id: article_a9bfb081-7f02-4582-8f5f-be8b7b3961c3
title: "Sınav: Hiç Görmediğin Bir Sistemin Darboğazı"
slug: sinav-hic-gormedigin-bir-sistemin-darbogazi
category: darbogaz-sinavi
level: intermediate
reading_order: 30
summary: "İlk kez göreceğin bir sistemin dosyası, üç öneri ve dört görev. Yanında yalnız beş soruluk föy, kâğıt ve hesap makinesi var. Cevaplarını yazdıktan sonra kâğıdını bir cetvelle kendin puanlayacaksın."
tags:
  - performans
  - kapasite
  - kaba-hesap
  - sinav
content_hash: sha256:b2ef967bba36763df6098476e1c20aa57bc7bec155c86729d0d4e1b92c134790
classification_version: 1
classification_batch: 10
---
## Başlamadan önce

Şimdiye kadar hangi hesabın gerektiğini az çok biliyordun; önündeki ekran, sorgu ya da kod seni ona götürüyordu. Aşağıda ilk kez göreceğin bir sistemin dosyası ve ardından dört görev var. Hangi araca uzanacağına sen karar vereceksin.

Kâğıt, hesap makinesi ve beş soruluk Teknoloji Föyü yeter; iş 40-60 dakika sürüyor. Çözüm de kâğıdını puanlayacağın cetvel de çizginin altında.

## Dosya

Bir hava tahmin merkezinin araştırmacıları, hesaplarını eski hava verileriyle çalıştırıyor; veriler merkezin arşivinde duruyor. Arşivi yöneten ekibin gelecek yıl tek bir iyileştirmeye bütçesi, önünde üç öneri var. Karar yarınki toplantıda verilecek ve o zamana kadar sistemde deneme yapılamıyor. Elindeki tek şey bu dosya.

Dosya gerçek bir merkezin arşivinden yola çıktı. Yıldızsız sayılar, yuvarlanmış olarak, merkezin farklı yıllarda yayımladığı kayıtlardan ve cihazların belgelerinden geliyor; yıldızlıları biz varsaydık. İşleyişi de sadeleştirdik: gerçek merkezde disk birkaç katmanlı, cihazlar birkaç kuşaktan ve bir kaset bir takılışta birden çok isteğe yetebiliyor. Hesap yaparken dosyadaki hâlini doğru kabul et.

**İş nasıl yürüyor.** Bir araştırma işi arşive 30 isteği\* birden gönderir, hepsinin cevabını alınca hesaba başlar. İstek önce katalogda aranır; katalog, hangi verinin hangi dosyanın neresinde durduğunu bilir. Veri diskteyse oradan gönderilir, değilse teypten, yani raflardaki kasetlere sarılı manyetik banttan okunur.

Teyp istekleri geliş sırasıyla işlenir, her biri için bir kaset takılır\*. Robot kol kaseti raftan sürücüye getirir. Sürücü onu okumaya hazırlar, bandı aranan yere sarar, istenen parçayı okuyup gönderir, bandı başa sarar ve kaseti çıkarır. Kol kaseti rafına götürür, sonra sürücüye sıradakini getirir.

**Yük:**

- Günde 1,2 milyon\* istek gelir, hepsini araştırma işleri gönderir\*. Her gün art arda üç saat\* boyunca, saatlik istek sayısı günün ortalamasının 1,9 katına\* çıkar; geri kalanlar öteki saatlere eşit dağılır\*.
- İsteklerin %97,8'i diskten karşılanır; bu pay gün boyunca aynıdır\*.
- Diskten gelen cevap ortalama 75 MB, teypten gelen 320 MB'dir.

**Sistemin parçaları:**

| Parça | Bilinenler |
|---|---|
| Katalog | Yoğun saatlerde sunucuların işlemcisi %88\* dolu; bir arama, sırada bekleme dahil, 0,5 saniye\* |
| Disk | 1 PB; ağla birlikte saniyede en çok 5 GB\* gönderebiliyor; buradan karşılanan istek yoğun saatlerde de 3 saniyede\* biter |
| Raflar | 23.000 kasette 38 PB veri; takılan kasetlerin %80'i bunların %20'sinden |
| Robot kollar | 24 kol\*; raftan sürücüye ya da sürücüden rafa bir taşıma, kolun boş gidişi dahil, 11 saniye\* |
| Teyp sürücüleri | 74 sürücü\*; okumaya hazırlama 13 saniye, aranan yere sarma ortalama 50 saniye, okuma hızı saniyede 252 MB, başa sarma ortalama 50 saniye\*, kaseti çıkarma 23 saniye |

**Öneriler:**

**A. İstekleri kasete göre toplamak.** Her teyp isteği işlenmeden önce beş dakika bekletilir; bu sürede aynı kasetten istenenler tek takılışta okunur. Geçen ayın günlükleriyle yapılan benzetimde takılan kaset sayısı, yoğun saatlerde de, %40\* azaldı. Donanım almadan, iki kişinin üç aylık\* çalışmasıyla yapılır.

**B. Kataloğu büyütmek.** Katalog sunucularının sayısı iki katına çıkar, doluluk %88'den %44'e\* iner. Sunucular bir ayda\* devreye girer; bedeli, elektrikle birlikte, C'nin yarısıdır\*.

**C. Diski büyütmek.** 1 PB disk daha alınır; bedeli disklerin fiyatı ve elektriğidir. Aynı günlüklerle yapılan benzetimde diskten karşılanan isteklerin payı, yoğun saatlerde de, %97,8'den %98,5'e\* çıktı.

## Dört görev

1. **Tahmin et.** Arşiv en yoğun saatlerde, saatte kaç işin verisini tamamlar? Üç yoğun saatin sonunda başlayan iki iş düşün: birinin bütün verisi diskte, ötekinin bir parçası teypte. Her biri verisini ne kadar bekler?
2. **Darboğazı göster.** Hangi kaynak önce doluyor? Cevabını öteki kaynaklarla, sayıyla karşılaştır.
3. **Önerileri sırala.** Ekibe hangi sırayla önerirdin, neden?
4. **Çürüt.** Sistemde tek bir şey ölçebilecek olsan neyi, ne zaman ölçerdin? Hangi değer tahminini yanlış çıkarır?

## Burada dur ve yaz

Föyün beş satırı ile dört cevabının yeri aşağıda. Formu kopyalaman gerekmez; beş satırı da dört cevabı da numarasıyla yazman yeter. Dosyada bulamadığın bir şeyi varsaydıysan, sayısını kullandığın yerin yanına yaz.

```text
FÖY

İş birimi ne,
günde ve en yoğun anda kaç tane?



İş birimi başına kaç bayt taşınıyor,
kaç gidiş dönüş var?



Aynı anda içeride kaç iş olabilir?



Hangi kaynak önce dolar, tavan ne?



Bu tahmini hangi ölçüm çürütür?



CEVAPLAR

1. saatte ............ iş
   üç saatin sonunda başlayan iş
     verisi diskteyse  ............ bekler
     bir parçası teypteyse ........ bekler

2. önce dolan ............
   ötekiler ............

3. ...... , ...... , ......
   çünkü ............

4. ölçeceğim ............
   beni haksız çıkaran değer ............
```

Dört cevabı da kâğıda yazmadan çizginin altına inme.

---

## Çözüm yolu

Kâğıdını yanına al, adım adım karşılaştır. Satırlar yuvarlandı; seninkiler son basamakta ayrılabilir.

### Birinci görev

Önce yoğun saatte ne geldiğini bul. Günlük sayıyı 24'e bölünce ortalama saat çıkar, 1,9 ile çarpınca yoğun saat. İsteklerin %97,8'i diskten karşılandığına göre teybe %2,2'si gider.

```text
ortalama saat   1.200.000 / 24   = 50.000 istek
yoğun saat      50.000 × 1,9     = 95.000 istek
başlayan iş     95.000 / 30      =  3.167 iş
teybe giden     95.000 × 0,022   =  2.090 istek
```

Sırada bu 2.090 isteğin sürücülere sığıp sığmadığı var, bunun için bir isteğin sürücüyü ne kadar tuttuğunu bilmen gerekiyor. Veri yola çıkınca sürücü boşalmaz; bant başa sarılacak, kaset çıkarılıp rafına dönecek, sonra yenisi gelecek. Yedi adımı topla:

```text
kasetin gelişi          11
hazırlama               13
aranan yere sarma       50
okuma    320 / 252 =     1,3
başa sarma              50
çıkarma                 23
kasetin rafa dönüşü     11
                     -------
toplam                 159,3 saniye
```

![Soldan sağa 159 saniyelik tek bir çubuk, yedi parça: 11, 13, 50, 1,3, 50, 23 ve 11 saniye. Üstteki çizgi isteğin sahibinin beklediği ilk 75 saniyeyi, alttaki 159 saniyenin tamamını kaplıyor. Vurgulu dar parça 1,3 saniyelik okuma.](assets/bir-istek-iki-sure.svg "Şekil 1 — Bir istek, iki süre")

Şekil 1'deki iki çizgi iki ayrı soruya cevap veriyor. İsteği gönderen iş ilk 75 saniyeyi bekler, veri gelince işine döner. Sürücü 84 saniye daha doludur. Sürücülerin saatte kaç isteğe yetiştiğini uzun olan süre belirler:

```text
sürücülerin bir saati   74 × 3.600        = 266.400 saniye
tavan                   266.400 / 159,3   =   1.672 istek
her saat yetişmeyen     2.090 − 1.672     =     418 istek
yetişen pay             1.672 / 2.090     =    0,80
```

Görevin ilk sorusu saatte kaç işin verisini tamamladığıydı. Bir iş, 30 cevabın sonuncusunu bekliyor. Teyp istekleri işlere rastgele dağılıyorsa, 30 isteğin hiçbirinin teybe düşmeme olasılığı 0,978'in 30. kuvvetidir, 0,513. Kalan 0,487 en az bir kaset bekler. İstekler geliş sırasıyla işlendiği için teybe uğrayan işlerin de %80'i yetişir.

```text
yalnız diske uğrayan    3.167 × 0,513   = 1.625 iş
teybe uğrayan           3.167 × 0,487   = 1.542 iş
teybe uğrayıp biten     1.542 × 0,80    = 1.234 iş
saatte biten            1.625 + 1.234   = 2.859 iş
```

İlk cevap bu: saatte başlayan 3.167 işten yaklaşık 2.860'ı. Görevin ikinci sorusu, üç saatin sonunda başlayan iki işin bekleyişiydi. Verisi diskte olan iş arama ve okuma kadar bekler. Bir parçası teypte olanın önünde ise üç saatte biriken kuyruk vardır:

```text
verisi diskte olan iş        0,5 + 3        = 3,5 saniye
kuyruk yokken teypli iş      0,5 + 75,3     = 76 saniye
üç saatin sonunda kuyruk     3 × 418        = 1.254 istek
önündekilerin bitmesi        1.254 / 1.672  = 0,75 saat, 45 dakika
kuyruğun sonundaki iş        45 dk + 76 s   = 46 dakika
```

Yoğunluğun başında gelen teypli iş 76 saniye, sonunda gelen 46 dakika bekliyor; üç saatin ortalaması 24 dakika.

Görev sormuyordu, ama toplantıda sorulur: kuyruk ertesi güne kalıyor mu? Sakin saatlerin boş yerine bak.

```text
günde teybe giden       1.200.000 × 0,022     = 26.400 istek
yoğun üç saatte         3 × 2.090             =  6.270 istek
sakin bir saatte        (26.400 − 6.270) / 21 =    959 istek
sürücülerin boş yeri    1.672 − 959           =    713 istek
kuyruğun erimesi        1.254 / 713           =   1,76 saat
```

Kalmıyor, yoğunluk bittikten bir saat 45 dakika sonra eriyor. Her gün yeniden kurulan bir geçici dalga bu.

### İkinci görev

Parçaları karşılaştırmak için hepsini aynı ölçüye çevir: yoğun saatte gereken, bölü tavan. Sürücülerin iki sayısı yukarıda hazır. Kollarla diskin hesabı şöyle:

```text
bir kaset için kol   11 + 11              = 22 saniye
kolların tavanı      24 × 3.600 / 22      = 3.927 kaset
saniyede istek       95.000 / 3.600       = 26,4
diskten saniyede     26,4 × 0,978 × 75    = 1.936 MB
teypten saniyede     26,4 × 0,022 × 320   =   186 MB
okuma hızı toplamı   74 × 252             = 18.648 MB
```

| Parça | Gereken | Tavan | Doluluk |
|---|---|---|---|
| Teyp sürücüleri, saatte | 2.090 istek | 1.672 istek | **%125** |
| Katalog | dosyada verilmiş | dosyada verilmiş | %88 |
| Robot kollar, saatte | 2.090 kaset | 3.927 kaset | %53 |
| Disk ve ağ, saniyede | 2,1 GB | 5 GB | %42 |
| Sürücülerin okuma hızı, saniyede | 186 MB | 18.648 MB | %1 |

Darboğaz sürücüler, çünkü yalnız onların tavanı aşılıyor. Kolun iki taşımasını sürücünün süresine katmadıysan 137 saniye ve %108 bulmuşsundur; darboğaz yine sürücülerdir.

Katalog dosyadaki tek hazır doluluk olduğu için göze önce o çarpar. Aramalar orada gerçekten bekliyor, ama bekleme dahil yarım saniye sürüyorlar ve katalog yükün tamamını geçiriyor. Tavanı 95.000 / 0,88, yani saatte 108.000 istek.

Tablonun ilk ve son satırı aynı cihazları anlatıyor. Sürücü 159 saniyenin 1,3 saniyesinde okuyor, kalanında kaset taşınıyor ve bant sarılıyor. Saniyede kaç MB okunduğunu gösteren bir ekran bu yüzden tıkanmış sürücüleri %1 dolu gösterir.

### Üçüncü görev

Ekibin neye öncelik verdiği dosyada yazmıyor. Aşağıda ölçüt, bir parçası teypte olan işin bekleyişi.

Diski büyütmek (C) diskin karşıladığı payı 0,7 puan artırıyor. Sürücüler o payı değil kalanı görüyor, kalan da %2,2'den %1,5'e iniyor.

```text
teybe giden        95.000 × 0,015    = 1.425 istek
sürücü doluluğu    1.425 / 1.672     = %85
```

Teybe uğrayan iş 76 saniye bekler. %85 dolulukta da ara sıra kuyruk olur, ama 74 sürücü aynı kuyruktan beslendiği için bekleyişe birkaç saniye eklenir; onu saymadık. Teybe hiç uğramayan iş de çoğalır: uğrayanların payı %49'dan %36'ya düşer.

Kasete göre toplamak (A) takılan kaseti azaltır, okunacak isteği azaltmaz. Aynı kasetteki ikinci istek için bandın yeniden sarılacağını varsaydık; okumayla birlikte 51,3 saniye.

```text
takılan kaset      2.090 × 0,60       =   1.254
aynı takılışta ek  2.090 − 1.254      =     836 istek
takılanlar         1.254 × 159,3      = 199.762 saniye
ekler              836 × 51,3         =  42.887 saniye
toplam             199.762 + 42.887   = 242.649 saniye
sürücü doluluğu    242.649 / 266.400  = %91
```

Ek sarmayı saymadıysan %75 bulmuşsundur. İki hesapta da üç saatlik birikme kalkar, ama her teyp isteği beş dakika bekletildiği için iş 5 dakika + 76 saniyede, yani 6,3 dakikada başlar. Verisi aynı takılışta ikinci sırada okunan iş 51 saniye daha bekler. Bekletme sakin saatlerde de sürer.

Kataloğu büyütmek (B) sürücülere dokunmaz, doluluk %125'te kalır. Aramanın tamamı 0,5 saniye olduğundan bir işe en çok yarım saniye kazandırırsın.

| Öneri | Sürücüler | Teypli iş, yoğunluğun sonunda | Teypli iş, sakin saatte |
|---|---|---|---|
| C | %85 | 1,3 dakika | 1,3 dakika |
| A | %91 | 6-7 dakika | 6-7 dakika |
| B | %125 | 46 dakika | 1,3 dakika |

Bekleyişe göre sıra C, A, B. İki koşulda A öne geçer.

C'nin payı dar. Sürücülerin tavanı olan 1.672 istek, yoğun saatteki 95.000'in %1,76'sıdır; diskin payı %98,24'e ulaşmazsa kuyruk sürer. Pay %98,15'te kalsaydı en son gelen iş C ile 10 dakika, A ile 6-7 dakika beklerdi.

Toplamayı yalnız sürücü bekleyen istekler varken çalıştırırsan A'nın sakin saatteki zararı kalkar. Yoğun saatte yine birkaç dakikalık kuyruk kalır, çünkü aynı kasetin istekleri ancak beklerken birikir. Donanım istemediği için A o hâliyle ilk sırayı alabilir.

C'den sonra en dolu parça %88 ile katalogdur, A'dan sonra da sürücülerin hemen ardından gelir. İstekler saatte 108.000'i geçerse katalog da yetişmez, B o zaman gerekir.

### Dördüncü görev

Teşhis tek bir sayıya dayanıyor: bir kaset sürücüyü 159 saniye tutuyor. Bu süre kaç olsaydı sonuç değişirdi?

```text
sürücüler tam %100 dolu    266.400 / 2.090   = 127 saniye
sürücüler %88 dolu         127 × 0,88        = 112 saniye
```

Yoğunluğun üçüncü saatinde, sürücünün bir kasete ayrılı kaldığı süreyi ölç: kolun o kaseti almaya gitmesinden aynı kasetin rafa dönmesine kadar. İki kaset arasında sürücünün boş durduğu süre sayılmaz. Onu da katarsan, sürücüler yetişirken sayaç 127 saniye dolayında kalır, ne kadar boş olurlarsa olsunlar altına inmez. Saatte takılan kaseti saymak da olur: tahmin 1.672, 2.090 dolayında çıkarsa sürücüler yetişiyordur.

Ortalama 127 saniyenin altındaysa sürücüler yetişiyordur, bekleyişi başka bir şey uzatıyordur. 112'nin altındaysa sürücüler katalogdan da boştur, en dolu parça katalogdur.

Kuyruğu saymak da olur. Üçüncü saatin sonunda sürücü bekleyen 1.254 istek tahmin ediyoruz; bekleyen yoksa teşhis yanlıştır. 140'tan az istek beş dakikadan kısa kuyruk demektir (1.672 × 5 / 60 = 139). O zaman A önerisi düşer, çünkü bekletme sildiği kuyruktan uzun sürer.

Sürücülerin doluluğu %100'ün belirgin altında çıkarsa o da teşhisi çürütür. %100 çıkarsa kuyruğun boyunu, yani A'nın işe yarayıp yaramayacağını söylemez. Okunan MB'den hiçbir şey öğrenemezsin; sürücüler yetişse de yetişmese de %1 dolayındadır. Eşiği ölçmeden önce yaz, sonradan seçilen eşiği çıkan sayıya uydurmak kolaydır.

### Föyün beş satırı

| Föyün satırı | Bu sistemde |
|---|---|
| İş birimi ne, günde ve en yoğun anda kaç tane? | Araştırma işi: günde 40.000, yoğun saatte 3.167. Sürücü için birim teyp isteği: yoğun saatte 2.090 |
| Kaç bayt taşınıyor, kaç gidiş dönüş var? | İş başına 30 × (0,978 × 75 + 0,022 × 320) = 2.412 MB; istekler birden gittiği için tek gidiş dönüş |
| Aynı anda içeride kaç iş olabilir? | Sürücülerde 74 istek; yoğun saate 2.090 × 159,3 / 3.600 = 92 sürücü gerekirdi |
| Hangi kaynak önce dolar, tavan ne? | Sürücüler, saatte 1.672 istek, %125 |
| Bu tahmini hangi ölçüm çürütür? | Üçüncü saatte bir kasetin sürücüyü tuttuğu süre 127 saniyenin altındaysa |

## Kabul edilen başka cevaplar

Dosya, teyp isteklerinin işlere nasıl dağıldığını söylemiyor; yukarıda rastgele dağılmış saydık. A'nın %40'ı ise yoğunlaşmaya işaret ediyor: beş dakikada 174 teyp isteği gelir ve bunlar 23.000 kasete eşit dağılsaydı aynı kasete düşen neredeyse olmazdı. İstekler aynı işlerde de toplanıyorsa ilk görevin iş sayısı değişir.

Dosya ekibin ölçütünü de söylemiyor. Bekleyiş yerine parayı öne koyan, önerileri başka sıralar.

| Cevap | Nereden çıkar | Puanı |
|---|---|---|
| Saatte 3.150 iş | Teyp istekleri hep aynı işlerde: 3.167 × 0,978 = 3.097 iş hiç kaset beklemez, teybe bağlı işlerden 1.672 / 30 = 56'sı biter | Tam |
| Saatte 2.530 iş | İş başına 30 × 0,022 = 0,66 teyp isteği düşer, 1.672 / 0,66. Teybe uğramayan işleri de kuyrukta saydığı için düşük çıkar | Tam |
| Öneriler A, C, B | Diskin parası beş dakikadan ağır basıyor, ya da toplama yalnız kuyruk varken çalışıyor | Tam |
| Darboğaz katalog | Sarmalar 25'er saniye sayılmış: kaset başına 109 saniye, sürücüler %86 | İkinci görevden en çok 3, çünkü dosyadaki süreyi değiştiriyor. Orada doğru sıra C, B, A, üçüncü görevde tam puan alır |

Sürücünün dolu kaldığı süre 135 ile 165 saniye, tavan 1.600 ile 2.000 istek, kuyruğun sonundaki işin bekleyişi 15 ile 60 dakika arasındaysa sayın doğru yerde.

## Puan cetveli

Puanı sonuca değil, kâğıda yazdığın adımlara ver. Bir çarpmayı yanlış yapıp sonraki adımları o sayıyla doğru sürdürdüysen puan kaybetmezsin. Toplam 20 puan.

| Görev | Kâğıdında ara | Puan |
|---|---|---|
| 1 | Yükü en yoğun saat için, 1,9 ile çarparak hesapladın | 2 |
| 1 | %97,8'i teybe giden %2,2'ye çevirdin | 1 |
| 1 | Bir isteğin sürücüyü tuttuğu süreye yedi adımı da kattın (yalnız ilk 75 saniye 1 puan, yalnız okuma 0) | 2 |
| 1 | Sürücü sayısını bu süreye bölüp saatlik tavanı buldun | 1 |
| 1 | Biten iş sayısını, bir işin 30 isteğin hepsini beklediğini hesaba katarak buldun | 1 |
| 1 | Yetişmeyen isteklerin üç saatte biriktirdiği kuyruğu süreye çevirdin | 1 |
| 2 | Parçaları aynı ölçüyle karşılaştırdın (bir parça 1, iki parça 2, üç ve fazlası 3 puan) | 3 |
| 2 | Tavanı aşılan parçayı adıyla yazdın | 1 |
| 2 | %88'in neden önce dolmadığını yazdın | 1 |
| 3 | B'yi sona koydun ve en çok kaç saniye kazandıracağını yazdın (sayı yoksa 1 puan) | 2 |
| 3 | A ile C'yi, bir işin her birinde ne kadar bekleyeceğini ya da neye mal olduklarını karşılaştırıp ayırdın | 1 |
| 3 | Sakin saati, C'nin dar payını ya da sıradaki darboğazı hesaba kattın | 1 |
| 4 | Yoğun saatte şunlardan birini ölçtün: sürücünün bir kasete ayrılı kaldığı süre (boş durduğu süre hariç), saatte takılan kaset, bekleyen istek, sürücülerin doluluğu | 1 |
| 4 | Seni haksız çıkaran değeri sayıyla yazdın | 1 |
| 4 | O değer çıkarsa hangi parçanın öne geçeceğini ya da hangi önerinin düşeceğini yazdın | 1 |

15 ve üstündeysen doğrudan kendi sistemine geç. 9 ile 14 arasındaysan puan kaçırdığın satırı aşağıdaki tabloda bul, o konuyu yeniden oku. 8 ve altındaysan önce tepe/ortalama oranına ve havuza dön; öteki satırlar bu ikisine dayanıyor.

## Hangi yanlış hangi konuya götürür

| Kâğıtta yazan | Konu | Yazı |
|---|---|---|
| Günün ortalaması 1.100 istek, sürücüler %66 dolu, yetiyor | Tepe/ortalama oranı | *Günde On Milyon Kayıt Kaç Sunucu İster?* |
| 0,7 puanlık artış önemsiz | Iska oranı | *İsabet Oranı %99'dan %98'e İndi* |
| Kaset başına 75 saniye, sürücüler %59 dolu | Little yasası ve havuz | *İşlemci %5, İstekler Sırada* |
| Kolların ya da diskin tavanı hiç hesaplanmamış | Yoldaki her havuzun tavanı | *İşlemci %5, İstekler Sırada* |
| Sürücüler hızının %1'inde, darboğaz olamaz | Bant genişliği ile gecikme | *Hat On Kat Genişledi* |
| İsteklerin %2'si teybe gidiyor, demek ki işlerin de %2'si etkilenir | En geç gelen cevabı beklemek | *Ortalaması 100 ms Olan Yirmi Çağrı* |
| Katalog %88, darboğaz o | Doluluk ve bekleme eğrisi | *%80 Doluluk* |
| Önce kataloğu büyütelim | Hızlanan parçanın payı | *Sorguyu İki Kat Hızlandırdın* |
| 46 dakika her gün biraz daha uzar | Geçici dalga ile kalıcı fazlalık | *Araya Kuyruk Koyduk* |
| A istekleri bekletiyor, elenir | Sabit bedel ve yığın | *Tek Tek mi, Yüzer Yüzer mi?* |
| C'den sonra sistem ne kadar yük gelse taşır | Yer değiştiren darboğaz | *Hesap Veriye Giderse Hangi Sonuçların Çöker?* |
| Ölçüm var, haksız çıkaran değer yok | Hesabı sınayan ölçüm | *Ölçüm Tahminden On Kat Hızlı Çıktı* |

## Föyü kendi sistemine götürmek

Kendi sisteminde dosyayı da sen yazacaksın. Kurgusal bir indirme servisinde föy şöyle dolar. İnsanlar günde 48.000 dosya indiriyor, yoğun saatte ortalamanın dört katı.

| Föyün satırı | İndirme servisi |
|---|---|
| İş birimi ne, günde ve en yoğun anda kaç tane? | Bir indirme; günde 48.000, ortalama saatte 2.000, yoğun saatte 8.000 |
| Kaç bayt taşınıyor, kaç gidiş dönüş var? | 60 MB, tek gidiş dönüş |
| Aynı anda içeride kaç iş olabilir? | En çok 200. Kullanıcının bağlantısı saniyede 5 MB alıyor; hat yetiştiği sürece indirme 60 / 5 = 12 saniye sürer, 8.000 × 12 / 3.600 = 27 yer dolar |
| Hangi kaynak önce dolar, tavan ne? | Hat: saniyede 100 MB, saatte 100 × 3.600 / 60 = 6.000 indirme, %133. İşlemci: 4 çekirdek, indirme başına 0,5 saniye, saatte 4 × 3.600 / 0,5 = 28.800, %28 |
| Bu tahmini hangi ölçüm çürütür? | Yoğun saatte indirme başına hattan geçen veri 360.000 / 8.000 = 45 MB'nin altındaysa hat yetişir |

Dördüncü satır üçüncüyü de değiştiriyor. Hat yetişmediği için indirmeler 12 saniyeden uzun sürer, birikir ve sonunda 200 yerin hepsi dolar. Ekranda yerlerin dolduğunu gören havuzu büyütmeyi önerebilir, ama sınırı koyan yine hattır.

Bu servise iki kat çekirdek almak da hattın tavanını oynatmaz. Dosyaları sıkıştırıp 30 MB'ye indirmek tavanı 12.000 indirmeye çıkarır, hat %67 dolar. Günün ortalamasına bakan ise hattı %33 dolu görür, hiçbirine gerek duymaz.

Hesabın karar veremediği yer de var. Sınavdaki sistemde C'den sonra sürücüler %85, katalog %88 doluydu; girdilerden biri %4 yanılsa öndeki değişir. Tavanlar bu kadar yakınsa ikisini de ölçmen gerekir. Kâğıttaki tavan üç durumda gerçektekinden yüksek çıkar: işler kilitte bekleşiyorsa, istemciler zaman aşımından sonra isteği yineliyorsa, yük arttıkça tek bir iş ağırlaşıyorsa. Boş sistemden aldığın süre orada tutmaz. Hesabı yoğun saatin süresiyle yeniden kur.

Bir işin yerini ne kadar tuttuğunu ölçerken sayacı, yeri aldıktan sonra başlat ve bırakırken durdur. .NET'te örneği şu:

```csharp
var yer = new SemaphoreSlim(2);                       // kaynağın yer sayısı
var sureler = new ConcurrentBag<TimeSpan>();

async Task Olc(Func<Task> isiYap)
{
    await yer.WaitAsync();                            // sırada bekleme, ölçüme girmez
    var basla = Stopwatch.GetTimestamp();
    try { await isiYap(); }
    finally
    {
        sureler.Add(Stopwatch.GetElapsedTime(basla)); // yerin dolu kaldığı süre
        yer.Release();
    }
}
```

Veritabanında sayacı `OpenAsync` döndükten sonra başlat, bağlantıyı kapattığın satırda durdur; havuzdaki bekleyiş `OpenAsync`in içinde geçer. Bulduğun ortalamayı, yer sayısı × 3.600 / yoğun saatteki iş ile karşılaştır; üstündeyse o havuz yetişmiyordur.

Yarın hızı konuşulan bir sistem seç: yavaşladı denen bir ekran, gece uzayan bir iş ya da henüz yazılmamış bir servis. İzleme ekranını açmadan, yükü işin kendisinden tahmin ederek (kaç müşteri, kaç belge, günün hangi saati) beş satırı doldur. Beşinci satıra seni haksız çıkaracak sayıyı yaz, sonra git o sayıyı ölç.

## Kaynakça

Dosyadaki arşiv, Avrupa Orta Vadeli Hava Tahminleri Merkezi'ninkinden (ECMWF) yola çıktı. İsteklerin %2,2'sinin teybe uğraması ve cevapların boyu 2010-2014 istek günlüklerinden, 1,9 kat ise 2012-2013'te takılan kasetlerin sayısından geliyor (Grawinkel vd., 2015); bu oranı isteklere biz uyguladık. Hazırlama, aranan yere sarma, okuma ve çıkarma süreleri sürücünün kılavuzunda yazıyor (Oracle, 2016). Kılavuz başa sarma için yalnız en uzun süreyi, 97 saniyeyi veriyor; 50 saniyeyi biz varsaydık. Kol raftan sürücüye ortalama 11 saniyenin altında gidiyor (Oracle, 2022), dönüşü ve boş gidişi biz ekledik.

Bu hesaptan gerçek merkezin tıkandığı sonucu çıkmaz: 2016'da 74 sürücünün yanında 40 sürücü daha vardı (Fuentes vd., 2016) ve bir takılışa kabaca iki istek düşüyordu. Arşivi işletenler 2026'daki sunumlarında, isteklerin kaset takmayı azaltacak biçimde sıralanması gerektiğini yazmış (Brinette ve Fattibene, 2026).

- Brinette, P.-E. & Fattibene, E. (2026). *ECMWF Site Report*. Conférence Stockage de Masse, Lyon, Haziran 2026, slayt 11. [Bağlantı](https://indico.in2p3.fr/event/39256/).
- Fuentes, M., Villaume, S., Quintino, T. & Raoult, B. (2016). *MARS at ECMWF*. Second Workshop for MARS Administrators, 7-8 Mart 2016, slayt 7. [Bağlantı](https://www.ecmwf.int/sites/default/files/elibrary/2016/16238-mars-workshopmars-ecmwf.pdf).
- Grawinkel, M., Nagel, L., Mäsker, M., Padua, F., Brinkmann, A. & Sorth, L. (2015). *Analysis of the ECMWF Storage Landscape*. FAST '15, s. 15-27. [Bağlantı](https://www.usenix.org/conference/fast15/technical-sessions/presentation/grawinkel).
- Oracle (2016). *StorageTek T10000 Tape Drive Operator's Guide*, Ek E: Specifications. [Bağlantı](https://docs.oracle.com/cd/E48725_03/TTKOG/appendixe.htm).
- Oracle (2022). *StorageTek SL8500 Modular Library System*, veri sayfası, s. 4. [Bağlantı](https://oracle.com/au/a/ocom/docs/034341.pdf).
