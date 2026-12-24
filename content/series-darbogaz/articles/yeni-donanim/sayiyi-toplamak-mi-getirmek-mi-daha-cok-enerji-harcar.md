---
article_id: article_c5173616-53b4-4fb2-a936-dec91f3efc2f
title: "Sayıyı Toplamak mı, Getirmek mi Daha Çok Enerji Harcar?"
slug: sayiyi-toplamak-mi-getirmek-mi-daha-cok-enerji-harcar
category: yeni-donanim
level: intermediate
reading_order: 28
summary: "Barındırma faturasında elektrik ayrı bir satır olmuş. Bellekteki uzun bir diziyi toplarken enerji nereye gidiyor? İki tahmin yap, dökümü gör, sonra bir özel çip teklifinin bedelini çıkarıp çıkarmadığını kendi sayılarınla hesapla."
tags:
  - performans
  - enerji
  - donanim
  - maliyet
content_hash: sha256:21cad5db75d34ceae9a7b541ee42060e44a65a7a693dece3e7248e27c7bd485e
classification_version: 1
classification_batch: 9
---
## Faturanın ikinci satırı

Barındırma faturası bu ay ilk kez iki satır gelmiş: sunucular ve tükettikleri elektrik. İkinci satırda senin de bir işin var. Rapor sunucusu, önbelleğe sığmayan uzun bir diziyi ana bellekten okuyup topluyor. Sayılar 32 bitlik tam sayı, art arda duruyorlar ve hiçbiri atlanmıyor. Saniyede 5 milyar sayı, yani 20 GB veri geçiyor.

Böyle bir işin süresini nasıl bulacağını biliyorsun. Elektrik satırı başka bir şey soruyor: enerji nereye gidiyor? Tek bir sayıyı izle; ana bellekten geliyor, sonra toplama ekleniyor. Elimizdeki kalem kalem enerji dökümü 45 nanometrelik, komutları sırayla işleyen basit bir işlemciden. Şimdilik sunucudakinin yerine onu koy ve boşta çekilen gücü bir kenara bırak; sonucun bugünün işlemcisine ne kadar taşındığına sonra bakarsın.

Sayıyı getirmek, yani bitlerini ana bellekten işlemciye taşımak ile onu toplayan devreyi bir kez çalıştırmak arasında hangisi daha çok enerji harcar? Fark kabaca kaç kattır: 1, 10, 100, 1.000 ya da 10.000? Sayılar yan yana geldiği için getirmenin yalnız bu sayıya düşen payını al. Devrenin yerine toplama komutunun tamamını koyarsan, yani komutun okunmasını, çözülmesini ve yönetilmesini de sayarsan bu kez hangisi, kaç kat?

Raporu ucuzlatmaya nereden başlayacağını bu iki oran söyleyecek: daha az işlem yapmaktan mı, daha az bayt okumaktan mı? Hesap yaparken ısınan işlemciye bakan ilkini seçer, verinin yolda geçirdiği süreye bakan ikincisini. Ama ne sıcaklık ne süre enerjinin hangi kaleme gittiğini gösterir.

## Bir sayının dökümü

İkisinde de getirmek pahalı: devrenin on bin katı dolayında, komutun on katı dolayında.

Horowitz (2014) 45 nanometrelik yongalar için kaba değerler yayımladı. Birimi pikojul, joule'ün trilyonda biri. 32 bitlik tam sayı toplayan devre bir kez çalışınca 0,1 pJ harcıyor. Ana bellekten 64 bit okumak 1.300 ile 2.600 pJ arasında. Bu 64 bitte iki sayı var ve rapor ikisini de kullanıyor, o yüzden sayı başına yarısı düşer:

```text
getirmek           650 - 1.300 pJ
toplama devresi    0,1 pJ            getirmek bunun 6.500 - 13.000 katı
toplama komutu     70 pJ             getirmek bunun 9 - 19 katı
```

Bir işi bir kez yapmaya giden bu miktara **işlem başına enerji** (energy per operation) denir. Toplama devresi küçüktür ve toplayacağı sayılar hemen yanında hazırdır. Ana bellek ise başka bir yongada. Bitler oradan devre kartındaki hatla geliyor ve bu hat bit başına 20 pJ'den fazla harcıyor; 32 bit için en az 640 pJ.

Toplamayı seçtiysen ısınan işlemci seni büsbütün yanıltmadı. İşlemci gerçekten harcıyor, ama toplamaya değil. 70 pJ'nin 25'i komutu önbellekten okumaya, 6'sı yazmaçlara gidiyor, kalanın neredeyse hepsi denetime. Toplamanın kendisi bunun 700'de biri; Şekil 1'de sağ uçtaki ince çizgi kadar.

![Üstte aynı ölçekte iki çubuk: sayıyı getirmek 650-1.300 pJ, toplama komutu 70 pJ. Altta aynı komut büyütülmüş: komutu okumak 25, yazmaçlar 6, kalanı denetim. Toplama devresinin 0,1 pJ'si büyütülmüş çubuğun sağ ucunda ince bir çizgi.](assets/bir-sayinin-enerjisi.svg "Şekil 1 — Bir sayının enerjisi, aynı ölçekte")

64 bit için yazılan 1.300 pJ yalnız hattın giriş çıkış enerjisi (Jouppi ve ark., 2021). Belleğin geri kalanı eklenirse getirmek daha da pahalılaşır. Yongalar da 45 nanometrede kalmadı. Aynı makalenin tablosunda 7 nanometreye inen toplama devresi 3,3 kat ucuzluyor, DDR bellekte 64 bitin giriş çıkış enerjisi 1.300 pJ'de kalıyor; devreyle arasındaki fark 45 nanometredekinden büyük. Komutun tamamı için o tabloda bir değer yok. Bugünün büyük çekirdekleri komut başına çok farklı harcayabilir, bu yüzden 9 ile 19 kat yalnız buradaki basit işlemci için geçerli.

## Derleyicinin yazdığı döngü

Şimdiye kadar sayı başına tek bir komut saydık. `int` dizisini `int` bir toplama ekleyen düz C# döngüsünün makine kodunu döktük, dört komut çıktı:

```text
add  eax, dword ptr [rcx]    sayıyı oku ve topla
add  rcx, 4                  sıradaki adrese geç
dec  edx                     kalan sayıyı bir azalt
jne  döngünün başı           bitmediyse başa dön
```

Enerjiyi ölçmedik, yalnız komutları saydık; her birini 70 pJ saymak kaba bir model. Böylece dört komut 280 pJ, getirmekle birlikte sayı başına 930 pJ eder.

Rapor için iki öneri geldiğini düşün. Birincisi, yalnız bu toplamayı yapan özel bir çip; komut okumuyor, çözmüyor, dördünü de ortadan kaldırıyor. İkincisi, değerler sığdığı için diziyi `int` yerine 16 bitlik `short` yapmak. Bellekten gelen bayt yarıya iniyor, ama derleyici her sayıyı toplama eklemeden önce 32 bite genişletiyor ve döngüye beşinci bir komut giriyor (bu döngüyü de döktük). Hangisi sayı başına daha çok enerji siler? Elindeki sayılar ikisini de hesaplamaya yetiyor.

Getirmenin alt ucunda neredeyse başa başlar. Çip 280'i siler, 650 yerinde kalır. `short` 650'nin yarısı olan 325'i siler, fazladan komutla 70 ekler; net 255. Üst uçta, getirmek sayı başına 1.300 pJ iken çip yine 280 siler, `short` 650 − 70 = 580. Eşitlik 700 pJ'de; getirmek bunu geçince dizinin türünü değiştirmek, çip tasarlamaktan çok kazandırır. Alt uçta en büyük kalem getirmek; yine de çip, sildiği pikojulle az farkla önde.

Çipin sınırını da silemediği kalem koyar. 930'un %30'u gidince kazanç 1 / 0,70 = 1,43 katta durur. Sipariş ekranında hızlanan sorguya üst sınırı koyan hesap da buydu: silebildiğin en çok o parçanın kendisi.

Faturaya dönersen bu raporun kendisi küçük. Saniyede 5 milyar sayıda getirmek 3,25 W, dört komut 1,4 W çeker. Rapor bir ay hiç durmasa bile getirmenin payı 2,3 kWh, üst uçta 4,7 kWh olur. Tek bir rapor için ne çip tasarlanır ne dizinin türüyle uğraşılır. Aynı oranlar, yılda milyonlar harcanan bir işte karar değiştirir.

## Kırk komutluk bir döngü

Rapor her sayıyı bir kez toplayıp bırakıyor. Şimdi her sayıdan bir puan çıkaran bir iş düşün. Sayı başına on işlem yapıyor; sabitleri okumak, karşılaştırmak ve dallanmak da sayılınca işlem başına yine dört, toplam kırk komut koştuğunu varsay. Getirmek yine bir kez 650 pJ, komutlar 40 × 70 = 2.800 pJ. On işlemin hepsi tam sayı toplama olmayacağı için özel devreye işlem başına 0,9 pJ, yani kayan noktalı bir toplamanın enerjisini yaz; çipte 650 + 9 kalır. Kazanç 1,43 kattan 5,24 kata çıkar.

![Aynı ölçekte dört çubuk. Sayı başına 4 komutta işlemci toplam 930, özel devre 650 pJ harcıyor: 1,43 kat. Sayı başına 40 komutta işlemci toplam 3.450, özel devre 659 pJ harcıyor: 5,24 kat. Getirmek dört çubukta da aynı.](assets/ayni-devre-iki-is.svg "Şekil 2 — Aynı ölçekte iki iş, işlemcide ve özel devrede")

Şekil 2'de iki işin özel devre çubukları neredeyse aynı boyda; değişen, işlemcinin komutlara harcadığı. Sayı başına yüz işlemde, yani dört yüz komutta aynı hesap 38,7 kat verir. Bunlar ideal bir devrenin kâğıttaki sayıları, getirmek üst uçtaysa 5,24 kat da 3,13'e iner. Çatı çizgisinde hızın sınırını koyan oran, yani bellekten gelen bayt başına yapılan işlem, enerjide de kazancın sınırını koyuyor.

Kendi işinde sayı başına koşan komutu 70 ile çarpıp getirmenin yanına yaz. İkisi 650 pJ'de 9,3, 1.300 pJ'de 18,6 komutta eşitlenir. Dokuz ve daha az komutta büyük kalem getirmektir, on dokuz ve daha çoğunda komutlar; arada bu döküm karar vermeye yetmez. Raporun dört komutu altta, puan işinin kırk komutu üstte kalıyor. Verinin ana bellekten gelmesi tek başına bir şey söylemez: metni sayıya çevirmek gibi sayı başına yirmi komut isteyen bir işte komutlar 1.400 pJ tutar ve üst uçtaki getirmeyi bile geçer.

Bu eşikler ana bellekten art arda okunan 32 bitlik sayılar için. Dizi 32 KB'lık önbelleğe sığıyorsa bir okuma 20 pJ harcar, tek bir komuttan az; orada kısacağın yer komutlardır. Değerleri dağınık okuyor ve 64 baytlık her satırdan tek sayı kullanıyorsan o sayı için sekiz tane 64 bitlik parçanın hepsi gelir, en az 8 × 1.300 = 10.400 pJ. Raporda çipin sildiği 280 bunun yanında kaybolur. Önce birlikte okuduğun değerleri yan yana yerleştirirsin.

## Yüz watt

Komut yükünü silmek için uğraşmak yerine yeni işlemciyi beklemek bir zamanlar işe yarıyordu, çünkü saat her kuşakta hızlanıyordu. Bu artış 2000'lerin başında durdu.

Bir devreyi bir kez çalıştırmak, devrenin boyuyla ve gerilimin karesiyle orantılı enerji ister. Eskiden transistör küçülürken gerilim de aynı oranda düşerdi. İkisi de 0,7'ye inince bu enerji 0,7 × 0,7² = 0,34'e iner. Güç, bu enerjinin saniyedeki çalışma sayısıyla çarpımıdır; devre 1,4 kat hızlı çalışsa bile 0,34 × 1,4 ile yarıya düşer. Yarı yer kapladığı için aynı alana iki tane sığar ve alan başına güç değişmez (Dennard ve ark., 1974). Gerilim düşmeyi bırakınca enerji ancak 0,7'ye iner ve hızlanan saat bu kazancı geri alır. Devre eski gücünü çeker, aynı alanda ise artık ondan iki tane vardır: alan başına güç iki katına çıkar.

Ucuz bir soğutucu, ofiste katlanılacak bir fan sesiyle 100 W dolayında ısı uzaklaştırabiliyor. Saat artışını bu sınır ile yavaşlayan gerilim düşüşü birlikte durdurdu (Horowitz, 2014). Sınırın adı **güç duvarı** (power wall).

Güç, saniyede yapılan işlem ile işlem başına enerjinin çarpımıdır. Komutu 70 pJ olan bir işlemci 100 W'ta saniyede 1,43 trilyon komutu geçemez ve çekirdek sayısı bunu değiştirmez. Daha fazlası için aynı işi daha az enerjiyle bitirmek gerekir. Üreticiler önce çekirdek ekledi, ardından tek bir işe göre çizilmiş özel devrelere yöneldi.

Komut yükü özel devreye varmadan da azalır. LINQ'in `Sum()` yöntemi rapordaki gibi bir `int` dizisini, birkaç sayıyı birden toplayan geniş komutlarla (SIMD) işliyor; 32 sayı için 25 komut saydık. Geniş bir komutun kaç pikojul harcadığını bilmediğimiz için bu sayımdan enerji çıkaramıyoruz. Video kodlamayı inceleyen bir çalışma üç yolu aynı dört işlemcili yongayla karşılaştırıyor (Hameed ve ark., 2010; 2011). Geniş komutlar ve benzeri genel amaçlı iyileştirmeler enerjiyi 7 kat azaltıyor. İşlemcide işlem birimleri dışındaki her şeyi silebilseydin 20 kat azalırdı. Özel devre ise 500 kat az harcıyor; orada hesabın kendisi de getirilen her veriyi birçok kez kullanacak biçimde yeniden kurulmuş.

## Teklifin bedeli

Az enerji harcayan çipin önce tasarlanması gerekir. Kurgusal bir teklif al. Bir işe yılda 8 milyon harcıyorsun, harcamanın %90'ı hızlanacak bölümde. Çip o bölümün maliyetini beşte bire indirecek ve üç yıl kullanılacak. Tasarım ile geçiş bir kez 10 milyon tutuyor.

```text
yılda silinen     8 × 0,90 × (1 − 1/5) = 5,76 milyon
üç yılda          5,76 × 3 = 17,28
net               17,28 − 10 = 7,28
```

Çip bedelini 10 / 5,76 = 1,7 yılda çıkarıyor. Tek bir işe göre yapılmış donanımın bedelini çıkardığı bu noktaya **özelleşmenin başabaşı** (specialization break-even) denir. Bellekte tutulan sayfa yerinin kirasını zamanla ödüyordu, okunmaz olunca onu çıkarıp kirayı kesebilirdin. Çipin bedelini ise baştan ödüyorsun ve iş azalınca geri alamıyorsun.

Üç değişikliği ayrı ayrı düşün: iş dörtte bire iniyor, algoritma 1,5 yılda değişip çipi işe yaramaz bırakıyor ya da hızlanan bölümün payı %90 yerine %30 çıkıyor. Hangisinde kararın değişirdi?

| Değişen | Net, milyon | Yeni seçim |
|---|---:|---|
| İş dörtte bire iniyor | −5,68 | Genel amaçlı işlemcide kal |
| Algoritma 1,5 yılda değişiyor | −1,36 | Genel amaçlı ya da yeniden programlanabilen donanım |
| Hızlanan pay %30 | −4,24 | İşin başka bölümleri de taşınamıyorsa vazgeç |

Üçünde de değişir. Son satırda daha iyi bir çip aramak boşuna: bedava çalışanı bile en çok 8 × 0,30 × 3 = 7,2 milyon siler, bedel 10.

"Beş kat" dendiğinde neyin ölçüldüğünü de sor. Google'ın ilk TPU'su, altı uygulamanın geometrik ortalamasında, watt başına dönemin sunucu işlemcisinin 41 katı iş yaptı. Çipi besleyen ana sunucunun gücü de sayılınca bu 17 kata indi (Jouppi ve ark., 2017). Formüldeki kazanç iş başına toplam maliyetin kazancıdır, sunucusu, elektriği ve bakımıyla. Yeni donanım gelince eski sunucuları kapatmıyorsan fatura küçülmez.

## Kendi teklifinle

Aynı hesabı işinde konuşulan bir hızlandırmayla yap: ekran kartına taşınacak bir hesap, geniş komutlarla yeniden yazılacak bir döngü, kiralanacak bir hızlandırıcı. Çip tasarlamıyorsan bedel, geliştirme ve geçiş emeğindir; ömür de kodun büyük bir değişiklik görmeden yaşayacağı süre. Aşağıdaki program yalnız hesap yapar, sistemine dokunmaz. .NET 10 SDK ile, boş bir klasöre `teklif.cs` adıyla kaydet. Üç adım yarım saat tutar, çoğu sayıları faturadan bulmaya gider.

```csharp
#:property PublishAot=false
// 1) Para. İlk satıra kendi sayılarını yaz; bedel ile harcama aynı para biriminde olsun.
double bedel = 10;   // bir kez ödenen: geliştirme, geçiş, doğrulama
(string Ad, double Harcama, double Pay, double Kazanc, double Omur)[] teklifler =
[
    ("Temel teklif",              8, 0.90, 5, 3),
    ("İş dörtte bire iner",       2, 0.90, 5, 3),
    ("Algoritma 1,5 yıl yaşar",   8, 0.90, 5, 1.5),
    ("Hızlanan pay %30",          8, 0.30, 5, 3),
    ("%30, bedava çalışan çip",   8, 0.30, double.PositiveInfinity, 3),
];
Console.WriteLine($"{"",-26}{"Net",8}{"Başabaş, yıl",14}{"Gereken harcama",17}");
foreach (var t in teklifler)
{
    double silinen = t.Pay * (1 - 1 / t.Kazanc);   // yıllık harcamanın silinen payı
    double net = t.Harcama * silinen * t.Omur - bedel;
    Console.WriteLine($"{t.Ad,-26}{net,8:F2}{bedel / (t.Harcama * silinen),14:F1}{bedel / (silinen * t.Omur),17:F2}");
}

// 2) Enerji: 45 nm, pikojul, ana bellekten getirilen 32 bitlik sayı başına.
double getirme = 650, komut = 70, devre = 0.9;
double komutSayisi = 4;   // bir işlem için koşan komut
Console.WriteLine($"\n{"İşlem",6}{"Getirme",10}{"Komutlar",10}{"Özel devreyle kazanç",22}");
foreach (int k in new[] { 1, 10, 100 })   // getirilen sayı başına işlem
{
    double komutlar = k * komutSayisi * komut;
    Console.WriteLine($"{k,6}{getirme,10:F0}{komutlar,10:F0}{(getirme + komutlar) / (getirme + k * devre),22:F2}");
}
```

1. Seçtiğin öneri için bedeli, yıllık harcamayı, payı, kazancı ve ömrü yaz. Harcama, sunucu ve elektrik satırlarından bu işe düşen kısımdır; sunucuyu başka işler de kullanıyorsa işlemci süresindeki payıyla çarp. Hızlanan pay, o kısmın içinde gerçekten taşınacak bölümün payı. Kazanç için elinde yalnız satıcının sayısı varsa bir satıra onu, bir satıra da çok daha kötümser bir sayı koy.
2. Çalıştırmadan önce netin artı mı eksi mi çıkacağını ve kaçıncı yılda başa baş geleceğini söyle.
3. Programı önce olduğu gibi, `dotnet run teklif.cs` ile çalıştır; Net sütununun ilk dört satırı yukarıdaki hesapla ve tabloyla aynı çıkmalı. Sonra `Temel teklif` satırına kendi sayılarını, öteki satırlara bunların değişmiş hâllerini yaz ve yeniden çalıştır. Son sütun, netin sıfır olduğu yıllık harcamadır. Seninki buna yakınsa kararı en az güvendiğin sayı verir; önce onu ölç.

İkinci tablo faturanı vermez, basit bir işlemcinin kaba dökümüne göre özel bir devrenin en çok kaç kat kazandırabileceğini gösterir. Onu kendi döngünle denemek istersen `komutSayisi`'nı ve sayı başına işlemi değiştirirsin. Komutları saymak için döngüyü bir yönteme ayır ve döngünün durduğu programı PowerShell'de şöyle çalıştır:

```powershell
$env:DOTNET_TieredCompilation = "0"
$env:DOTNET_JitDisasm = "*YontemAdi*"
dotnet run -c Release
```

.NET o yöntemin makine kodunu konsola döker. Döngünün etiketinden o etikete dönen atlamaya kadar, atlama da içinde olmak üzere komutları say; raporun döngüsünde yukarıdaki dört satır çıkıyordu. Satırlarda `ymm` ya da `zmm` geçiyorsa derleyici geniş komut kullanmıştır, onları 70 ile çarpma.

Bu hesap da bugüne kadarki bütün hesapların gibi "veri bellekte, hesap işlemcide" diyor. Bu varsayım kalkarsa?

## Kaynakça

- Dennard, R. H., Gaensslen, F. H., Yu, H.-N., Rideout, V. L., Bassous, E. & LeBlanc, A. R. (1974). *Design of Ion-Implanted MOSFET's with Very Small Physical Dimensions*. IEEE Journal of Solid-State Circuits 9(5), s. 256-268. [doi:10.1109/JSSC.1974.1050511](https://doi.org/10.1109/JSSC.1974.1050511).
- Hameed, R. ve ark. (2010). *Understanding Sources of Inefficiency in General-Purpose Chips*. ISCA '10, s. 37-47. [doi:10.1145/1815961.1815968](https://doi.org/10.1145/1815961.1815968).
- Hameed, R. ve ark. (2011). *Understanding Sources of Inefficiency in General-Purpose Chips*. Communications of the ACM 54(10), s. 85-93. [doi:10.1145/2001269.2001291](https://doi.org/10.1145/2001269.2001291). Aynı çalışmanın dergi hâli.
- Horowitz, M. (2014). *Computing's Energy Problem (and What We Can Do About It)*. ISSCC 2014, s. 10-14, Şekil 1.1.9. [doi:10.1109/ISSCC.2014.6757323](https://doi.org/10.1109/ISSCC.2014.6757323).
- Jouppi, N. P. ve ark. (2017). *In-Datacenter Performance Analysis of a Tensor Processing Unit*. ISCA '17, s. 1-12. [doi:10.1145/3079856.3080246](https://doi.org/10.1145/3079856.3080246).
- Jouppi, N. P. ve ark. (2021). *Ten Lessons From Three Generations Shaped Google's TPUv4i*. ISCA 2021, s. 1-14, Tablo 2. [doi:10.1109/ISCA52012.2021.00010](https://doi.org/10.1109/ISCA52012.2021.00010).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H, Windows 11 (26200), .NET SDK 10.0.402, çalışma zamanı 10.0.13, Release derlemesi. Üç yöntemin makine kodu `DOTNET_TieredCompilation=0` ve `DOTNET_JitDisasm` ile döküldü, iç döngülerin komutları sayıldı: `int[]` toplayan düz döngüde sayı başına 4, `short[]` toplayanda 5, `int[]` üzerinde `Sum()` yönteminde 32 sayıda 25. Süre ve enerji ölçülmedi; makinede başka işler çalışıyordu (işlemci yükü %83), sayım bundan etkilenmez.
