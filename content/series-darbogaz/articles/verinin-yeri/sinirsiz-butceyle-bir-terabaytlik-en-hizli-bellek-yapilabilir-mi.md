---
article_id: article_a8b818b9-700f-46d5-be6e-75c8b781cd3a
title: "Sınırsız Bütçeyle Bir Terabaytlık En Hızlı Bellek Yapılabilir mi?"
slug: sinirsiz-butceyle-bir-terabaytlik-en-hizli-bellek-yapilabilir-mi
category: verinin-yeri
level: intermediate
reading_order: 7
summary: "Bütçe sınırsız, fabrika emrinde. Bir terabaytlık belleği, çekirdeğin içindeki 48 KB'lık önbellek kadar hızlı yapabilir misin? Önce cevabını ver, sonra hesabı birlikte kuralım."
tags:
  - performans
  - bellek
  - onbellek
  - donanim
content_hash: sha256:b062c098d10a701bd13abdc3d0627b6f44ea8edb06563fef2ed2badb95959586
classification_version: 1
classification_batch: 4
---
## Kapasite toplantısındaki soru

Sistemin verisi bir terabaytı bulmuş, kapasite toplantısında yeni makineler konuşuluyor. Biri soruyor: "Hepsini neden işlemcinin önbelleği kadar hızlı bir yerde tutmuyoruz?" Eldeki çekirdek 4 GHz'te çalışıyor, bir çevrimi çeyrek nanosaniye sürüyor. İçindeki 48 KB'lık önbellekten bir değeri 5 çevrimde, yani 1,25 nanosaniyede alıyor.

Biri fiyatı hatırlatınca soran vazgeçmiyor: bütçe sınırsız olsun, bir çip fabrikası da bizim için çalışsın. Bugün üretilebilen bellek hücrelerinden ve tellerden istediğin kadar alıp yan yana da, bugünkü yöntemlerle üst üste de dizebilirsin. Buna karşılık tek bir çekirdek, terabaytın hangi adresini isterse istesin yanıtı yine 5 çevrimde alacak. Okumaları önceden yola çıkaramıyorsun; dağınık bir bağlı listeyi gezerken olduğu gibi, sıradaki adres gelen yanıtın içinden çıkıyor. Böyle bir bellek yapılır mı? Yapılırsa paranın çoğu nereye gider, yapılmazsa onu ne durdurur?

"Evet" diyen, bu hücrenin zaten her işlemcide üretildiğine güveniyor. Bir terabayt, 48 KB'lık parçadan yirmi milyon tane daha demek ve bütçe sınırsızsa bu bir sipariş adedi. "Hayır" diyen, böyle bir bellek mümkün olsa birinin çoktan yapmış olacağını düşünebilir. Ama bugüne kadar yapılmamış olması, pahalı oluşuyla da açıklanır.

## Fabrikaya verilen sipariş

Bugünün hücresi ve teliyle yapılamaz. Telin 5 çevrimde gidip dönebildiği alana, tek bir levhada ve en iyimser hesapla bir gigabayt dolayında bellek sığıyor, istenenin binde biri. Üst üste dizmek de aradaki farkı kapatmıyor. Hesap, açılışta yazmayan bilgilere dayanıyor; başlıcaları hızlı hücrenin kapladığı yer ve sinyalin telde ne kadar sürede ilerlediği.

"Evet" diyen, hızı hücrenin özelliği saymıştı. Fiyat gerçekten böyle işler; hücre başına ödersin, yirmi milyon parça yirmi milyon kat tutar. 1,25 nanosaniye ise çekirdeğin bellekteki bir göze sorup yanıtı geri almasının süresi. İçinde üç iş var: doğru gözü seçmek, gözü okumak, yolu gidip gelmek.

Yoldan başlayalım. Önbelleklerin yapıldığı hızlı hücrenin 2024'te tanıtılan en sık örneğinden bir milimetrekareye 38 milyon bit sığıyor (Moore, 2024). Bir terabayt sekiz trilyon bittir ve bu yoğunlukta 210.526 mm² tutar, kenarı 46 cm olan kare bir levha. Çekirdeği ortasına koysan köşesi 32 cm uzakta kalır.

Işık boşlukta 1,25 nanosaniyede 37,5 cm gider. Adres gidecek, değer dönecek; menzil bunun yarısı, 18,7 cm. Hiçbir sinyal ışığı geçemeyeceğine göre köşe 5 çevrime yetişmez ve "hayır, ışık hızı" diyen buraya kadar haklı. Ama üst üste dizmek serbestti. Yarıçapı 18,7 cm olan bir dairenin alanı 110.000 mm², üst üste iki daire 220.000 eder ve terabayt içine sığar. Işık hızı tek başına bu belleğe engel olmuyor.

Çipin içinde ise sinyal ince tellerden geçer. Uzun bir telde yol boyunca konan yükselticiler sinyali tazeler ve her milimetre 55 ile 80 pikosaniye arasında sürer (Ho ve ark., 2001). Işık aynı milimetreyi 3,3 pikosaniyede alır, yirmi kat dolayında hızlıdır. 1.250 pikosaniyenin yarısı gidişe düşer; 625'i 55'e ve 80'e bölünce menzil 11,4 ve 7,8 mm çıkar. Teller yalnız yatay ve dikey uzandığı için bu menzilin çevrelediği alan daire olmaz, köşesi üstünde duran bir kare olur: 2 × menzil², yani 260 ve 120 mm². Milimetrekareye 38 milyon bitle 1,2 ve 0,6 GB eder.

![Aynı ölçekte üç alan, çekirdek ortada. 1 TB hızlı bellek tek levhada kenarı 46 cm olan bir kare. Işığın 5 çevrimde gidip döndüğü daire 18,7 cm yarıçaplı ve karenin köşelerine ulaşmıyor. Telin 5 çevrimde gidip döndüğü alan ortada, menzili en çok 1,1 cm olan küçük bir leke.](assets/bes-cevrimin-menzili.svg "Şekil 1 — Bir terabayt ve 5 çevrimin menzili, aynı ölçekte")

Şekil 1'deki küçük lekeyi üst üste dizerek terabayta ulaşmak 800 ile 1.700 dolayında levha ister. Bu sayı da iyimser; gözü seçmeyi, okumayı ve levhalar arasındaki yolu bedava saydık, ısıyı hiç hesaba katmadık.

Bunların bedava olmadığı 48 KB'lık önbellekte görülüyor. Bu hücreyle kenarı onda bir milimetre olan bir kareye sığar ve içinde gidip gelmek 5 çevrimin yüzde biri kadar tutar, çekirdek yine de 5 çevrim bekler. Kalan süre seçmeye, okumaya ve önbelleğin kendi işlerine gider, sözgelimi istenen adresin onda olup olmadığına bakmaya; hangisinin ne kadar tuttuğunu ölçmedik. Terabaytta seçmek kısalmaz. Göz sayısı yirmi milyon katına çıkınca adres 24 bit kadar uzar ve her ek bit, kalan gözleri bir kez daha ikiye ayırmak demektir.

Intel'in bir başka çekirdeği, adresin önceki yanıttan çıktığı okumalarda 32 KB'lık önbelleğinden 3 çevrimde yanıt alabiliyor (Intel, 2026). Terabaytta seçmeye ve okumaya da bu kadarı yetse yola 2 çevrim kalır; telin menzili en çok 4,5 mm'ye, bir levhaya sığan bellek 0,2 GB'a iner. Terabayt artık en az 5.000 levha ister. Çekirdeğin altına da üstüne de dizsen hepsi, altta ve üstte 4,5'er olmak üzere 9 milimetreye sığmalı; levha başına 2 mikrometreden az yer düşer. Bugünün bellek yığınlarından biri 775 mikrometre yüksekliğinde (Kennedy, 2026); bunu on altı bellek katına ve bir taban katına bölünce kat başına kırk küsur mikrometre çıkıyor.

Tel sayıları 2001'de yapılmış bir öngörüden geliyor, bugünün telleri daha hızlı olabilir. Üç kat hızlı olsalar 2 çevrimin menzili en çok 13,6 mm'ye çıkar ve altlı üstlü 27 milimetreye kırk küsur mikrometrelik 600 kadar kat sığar. En geniş kat, çekirdeğin hizasındaki, 1,8 GB alır. Yukarı giden yol yana kalan paydan düştüğü için ötekiler uçlara doğru küçülür, katlar altlı üstlü iki piramit oluşturur. Bir piramit, aynı taban ve yükseklikteki kutunun üçte biri kadar yer tutar; toplam, 600 × 1,8 / 3 hesabıyla yine en çok 0,36 TB dolayında kalır.

Çip üstünde ışığa yaklaşan hatlar da tasarlandı, ama geniş ve kalın oldukları için sıradan tellerin yerini alamıyor, yalnız birkaç uzun yolu kısaltıyorlar. Onlarla tasarlanan 16 MB'lık bir önbellekte bile yanıt süresinin en az yarısı, 512 KB'lık bir parçanın içinde gözü bulup okumakla geçiyordu (Beckmann ve Wood, 2003).

Ana belleğin yongası milimetrekareye altı kat fazla bit sığdırıyor (TechInsights). Onun hücresini seçersen terabayt kenarı 18 cm olan bir kareye iner ve ışık köşesine 3,4 çevrimde gidip gelir. Ama o hücre yavaş okunur: gözün bulunduğu bölümü açmak 16 ns, içinden değeri almak 16 ns daha (Advantech, 2023). İkisi 128 çevrim eder, yol hesaba girmeden.

Parayla hücre eklersin, ama her yeni hücre eskilerin dışına dizilir. Kapasitesi dört kat artan bir levhada en uzak göz iki kat uzağa düşer. Üst üste dizmek bu artışı yavaşlatır. Belleği yalnız birkaç kat büyütmen gerekiyorsa doğru seçim de odur: AMD, çekirdeklerin paylaştığı önbelleği işlemcinin üstüne yerleştirdiği ek bellekle üçe katladığında, kendi açıklamasına göre gecikme yalnız 4 çevrim arttı (Moore, 2022).

Yarın hücre sıklaşırsa ya da tel hızlanırsa buradaki sayılar değişir. Aynı hücreyle yapılan büyük belleğin küçüğünden yavaş kalması değişmez. Bilardi ve arkadaşları (2007) bunu iki varsayımdan çıkarıyor: bir aygıtın en küçük bir boyu, sinyalin en yüksek bir hızı var. İkisi geçerli olduğu sürece her adrese aynı sabit sürede ulaşan ve istediğin kadar büyütebildiğin bir bellek kurulamaz.

## Ortalama bir okuma

Hızlı bellek küçük kalmak zorundaysa büyüğü onun arkasına koyarsın. Her biri öncekinden büyük ama daha yavaş olan belleklerin art arda dizilmesine **bellek hiyerarşisi** (memory hierarchy) denir. 5 çevrimi aldığımız Intel çipinde 48 KB'ın arkasında on kat büyük, 512 KB'lık ikinci bir önbellek var ve onun yanıtı 13 çevrimde geliyor (Intel, 2026). Arkasında çekirdeklerin paylaştığı birkaç megabayt, en arkada ana bellek duruyor.

Hiyerarşinin işe yaraması için programın az sonra isteyeceği değer küçük bellekte olmalı. İşlemci oraya az önce okunanları koyar, çünkü programlar az önce dokunduklarına kısa süre sonra yeniden dokunma eğilimindedir. Buna **zamansal yerellik** (temporal locality) denir. Denning'in (2005) anlattığı ölçümlerde programlar uzun süre verilerinin küçük bir bölümüyle uğraşıyor, kimse öyle planlamadığında bile. Bu bir gözlem; kendi programının da öyle davrandığını ayrıca göstermen gerekir.

Öndeki küçük belleğin ne kadar işe yaradığını küçük bir programla ölçtük. Her okumanın sonrakinin yerini söylediği döngüde okuma başına süre, makine boşa yakınken 16 KB'lık dizide 1,4 ns, 1 GB'lık dizide 144 ile 148 ns çıktı (iki süreç, on beşer turun ortancası). Hesaplarda ikincisini 146 alacağız; makine başka işlerle doluyken aynı okuma 205 ile 310 ns sürdü. Sonra okumaların yüzde birini bilerek 1 GB'lık diziye, kalanını 16 KB'lığa yolladık. Hesap 0,99 × 1,4 + 0,01 × 146 = 2,8 ns diyor, ölçülen 2,9 ile 3,0. Bir gigabaytın tamamı 16 KB kadar hızlı olsaydı okuma yine 1,4 ns sürecekti. Fabrikadan istenen bellek bu programa okuma başına 1,5 ns dolayında kazandırırdı.

Uzağa giden okumaların payı yüzde ona çıkınca ortalama 17 ile 18 ns oldu; hesap 0,9 × 1,4 + 0,1 × 146 = 15,9 diyordu, ölçülen onun onda bir kadar üstünde. Bu kez yakındaki okumaları sıfıra indir. Hesaptan 1,3 ns eksilir, uzağın 14,6 nanosaniyesi olduğu gibi durur. Daha hızlı bir işlemci ve önbellek bu programa okuma başına en çok bu 1,3 nanosaniyeyi kazandırır. Wulf ve McKee (1995), işlemciyi hızlandırmanın artık programı hızlandırmadığı sınıra **bellek duvarı** (memory wall) dedi. İşlemciler bellekten hızlı geliştikçe programların, uzağa yalnız ilk kez dokunulan adresleri yollayan kusursuz bir önbellekle bile bu sınıra dayanacağını öne sürdüler.

## Toplantıya dönünce

Toplantıda sorulacak iki sayı var: okumaların ne kadarı uzağa gidiyor ve uzaktaki bir okuma sana kaç nanosaniyeye geliyor? İkisini birbiriyle ve bir isteğin yaptığı okuma sayısıyla çarparsan, uzaktaki belleği önbellek kadar hızlandırmanın o isteği en çok ne kadar kısaltacağını bulursun. Yüz bin okuma yapıp 20 ms süren bir istek düşün. Okumalarının yüzde biri uzağa gidiyorsa, 1 GB'ta ölçtüğümüz süreyle 100.000 × 0,01 × 146 ns, yani 0,15 ms eder; dolu makinedeki 310 nanosaniyeyle bile 0,31 ms. Bu istek için büyük belleğin hızına para verme. Sık dokunulan bölüm yakına sığdığı sürece sorun yok; onu küçük tutmanın bir yolu, sık okunan alanları ayrı bir diziye almak.

Yine 20 ms süren başka bir istek, yüz bin okumasını terabaytın her yerine eşit dağıtıyor olsun. Bir düğümden komşusuna atlayarak gezilen büyük bir ağda böyle olabilir. 24 MB'lık bir önbellek terabaytın yüz binde ikisini tutar, neredeyse her okuma uzağa gider. 1 GB'ta ölçtüğümüz 146 nanosaniyeyle çarpım 14,6 ms eder; terabayta dağılan okumanın bundan kısa sürmesini beklemeyiz. İstek süresinin dörtte üçüne yakınını uzağı beklerken geçiriyor, önündeki önbellek ona bir şey kazandırmıyor. Orada düğümlerin yerini değiştirirsin: birlikte gezilenler yan yana durursa bir önbellek satırı birkaçını birden getirir.

Uzaktaki okumanın kaça geldiği, işlemcinin sıradaki adresleri önceden çıkarıp çıkaramadığına da bağlı. Bunu ayrı bir düzenekte, makine yine doluyken ölçtük; her adresin bir öncekinden çıktığı dağınık okuma orada 359 ns sürdü. Aynı gigabaytı sırayla gezince okuma başına 14 ns, birbirinden bağımsız sekiz dağınık geziyi birlikte yürütünce 41 ns çıktı (dokuz turun ortancası). Veriyi bir kez baştan sona tarayan bir rapor hiçbir yere ikinci kez dokunmaz, önbellekte tutulacak bir şeyi de yoktur; ona hızlı bellek almak yerine sırayı korursun. Dağınık ama birbirini beklemeyen aramalarda adresleri önceden bir dizide toplarsın; bağlı listenin düğümlerini adres dizisinden gezerken olduğu gibi beklemeler üst üste biner.

Bütün adreslere tek bir çekirdeğin ulaşması gerekmiyorsa bir terabayt hızlı bellek bugün de kurulabilir. Cerebras'ın 2024'te duyurduğu dev yongada 44 GB hızlı bellek 900.000 çekirdeğin arasında bölüştürülmüş, çekirdek başına 49 KB düşüyor (Cerebras, 2024). Bunlardan 23 tanesinde bir terabayt hızlı bellek olur. Hiçbir çekirdek onun tamamına 5 çevrimde ulaşamaz; başkasının parçasındaki değer ağ üzerinden gelir (Lie, 2023). İşi, her çekirdek çoğunlukla kendi parçasıyla uğraşacak biçimde bölebiliyorsan böyle bir makine seç. Sıradaki adres terabaytın herhangi bir yerinden çıkıyorsa bekleme bu kez ağda geçer.

## Kendi makinende sekiz boy

Aşağıdaki program açılıştaki gibi okuyor, her değer bir sonrakinin adresi. .NET 10 SDK ile çalışır; boş bir klasöre `erisim.cs` adıyla kaydet. Yalnız kendi ayırdığı diziye yazar, ama 1 GB bellek ister ve ortak önbelleği boşaltır, canlı sunucuda çalıştırma.

```csharp
#:property Optimize=true
#:property PublishAot=false
using System.Diagnostics;
using System.Runtime.CompilerServices;

List<int> boylar = [16, 256, 1024, 4096, 16384, 65536, 262144, 1048576];   // KB
foreach (string mb in args) boylar.Add(Math.Clamp(int.Parse(mb), 1, 4096) * 1024);
var rnd = new Random(7);
foreach (int kb in boylar)
{
    int n = kb * 16;                               // 64 baytlık satır sayısı
    var a = new int[n * 16];                       // 16 int = 64 bayt
    for (int i = 0; i < n; i++) a[i * 16] = i * 16;
    for (int i = n - 1; i > 0; i--)                // satırları tek bir kapalı tura karıştır
    {
        int j = rnd.Next(i);
        (a[i * 16], a[j * 16]) = (a[j * 16], a[i * 16]);
    }
    const int adim = 3_000_000;
    int p = Gez(a, 0, adim);                       // ısınma
    var sure = new List<double>();
    for (int t = 0; t < 7; t++)
    {
        long b = Stopwatch.GetTimestamp();
        p = Gez(a, p, adim);
        sure.Add(Stopwatch.GetElapsedTime(b).TotalNanoseconds / adim);
    }
    sure.Sort();
    Console.WriteLine($"{kb,9:N0} KB  {sure[3],7:F1} ns{(p < 0 ? "!" : "")}");
}

[MethodImpl(MethodImplOptions.NoInlining | MethodImplOptions.AggressiveOptimization)]
static int Gez(int[] a, int p, int adim)
{
    for (int i = 0; i < adim; i++) p = a[p];       // sonraki adres, okunan değerdir
    return p;
}
```

1. Görev Yöneticisi'nin Performans sekmesinde, CPU altında L1, L2 ve L3 önbelleklerinin boyları yazar. L1 ile L2 bütün çekirdeklerin toplamıdır, çekirdek sayısına böl; L1'in bir bölümü de komutlara ayrılmıştır. 16 KB'tan 1 GB'a sekiz boyun her birine bir süre yaz.
2. `dotnet run erisim.cs` ile çalıştır. Başka işler de yapan makinemizde koşular yarım dakika dolayında sürdü; 16 KB 1,5 ile 2, 64 MB ve üstü 130 ile 230 ns arasında kaldı. Makinenin iyice dolu olduğu bir koşuda büyük boylar 520 ns'ye kadar çıktı. Sürenin sıçradığı boyları önbelleklerinin boylarıyla ve kendi yazdıklarınla karşılaştır. En çok oynayan satırlar bizde 4 ve 16 MB'tı; 24 MB'lık L3'ü öteki çekirdekler de kullanıyor.
3. Bellekte tuttuğun bir veriyi seç, sözgelimi uygulama açılırken doldurulan bir sözlüğü. Test ortamında, yüklemeden önce ve sonra `GC.GetTotalMemory(true)` farkı onun boyunu verir, kayıt sayısına bölersen bir kaydınkini bulursun. İstek günlüğünden hangi kaydın kaç kez istendiğini say. En çok istenenlerden, çekirdek başına düşen L2'ye sığacak kadarını sık istenen bölüm say; L3'ü başka çekirdekler de doldurduğu için ona güvenme. Program tam megabayt aldığından bu boyu yukarı yuvarla, bizde 1,25 MB'tan 2 çıkar. Geri kalan kayıtlara düşen istek payı, uzağa giden okumaların payına yakındır. Günlük yoksa ya da istenen kaydı yazmıyorsa payı 0,1 al; sonuç o zaman senin sistemini değil, bu varsayımı anlatır.
4. Sık istenen bölüm 2, bütünü 300 MB ise `dotnet run erisim.cs 2 300` yaz. Son iki satırı paylarıyla çarpıp topla, sonra bir isteğin yaptığı okuma sayısıyla çarp. Bir sözlük araması tek okumayla bitmez; sayıyı bilmiyorsan arama başına 10 okuma say. Bu 10'u biz seçtik, ölçmedik.

Bizde bir koşuda 2 MB 18, 300 MB 150 ns çıktı. Okumaların onda biri sık istenen bölümün dışına gitse ortalama 0,9 × 18 + 0,1 × 150 = 31 ns, bin okuma, yani yüz arama yapan bir istek için 31 mikrosaniye eder. Bunun 15'i uzaktan geliyor; büyük belleği hızlandırmak en çok o kadar kazandırır ve 20 ms süren bir istekte hissedilmez. Aynı anda çalışan istekler sık istenen bölümü önbellekten itebileceği için hesap iyimserdir. Çıkan süre isteğin gözle görülür bir bölümünü tutuyorsa hesapla yetinme, gerçek kodu ölç. Yarım saatin çoğu günlükten payı çıkarmaya gider.

İşlemci büyük ve yavaş belleğin önüne küçük ve hızlı bir kopya koyuyor. Sık istenen kayıtları veritabanının önündeki bir önbellekte tutarken donanımın yaptığını sen de yapıyorsun. O kopya aradığın kaydı biraz daha sık ıskalarsa arkadaki veritabanı ne görür?

## Kaynakça

- Advantech (2023). *SQRAM SODIMM DDR5 5600 24GB (SQR-SD5N24G5K6M)*. Veri sayfası, sürüm 1.0: tRCD 16 ns, 46-45-45.
- Beckmann, B. M. & Wood, D. A. (2003). *TLC: Transmission Line Caches*. MICRO-36, s. 43-54. [PDF](https://research.cs.wisc.edu/multifacet/papers/micro03_tlc.pdf).
- Bilardi, G., Ekanadham, K. & Pattnaik, P. (2007). *On Approximating the Ideal Random Access Machine by Physical Machines*. IBM Araştırma Raporu RC24379.
- Cerebras (2024). *Cerebras Systems Unveils World's Fastest AI Chip with Whopping 4 Trillion Transistors*. 11 Mart 2024. [Bağlantı](https://www.cerebras.ai/press-release/cerebras-announces-third-generation-wafer-scale-engine).
- Denning, P. J. (2005). *The Locality Principle*. Communications of the ACM 48(7), s. 19-24. [doi:10.1145/1070838.1070856](https://doi.org/10.1145/1070838.1070856).
- Ho, R., Mai, K. W. & Horowitz, M. A. (2001). *The Future of Wires*. Proceedings of the IEEE 89(4), s. 490-504. [doi:10.1109/5.920580](https://doi.org/10.1109/5.920580). 0,18 mikrometreden 0,035 mikrometreye uzanan öngörü.
- Intel (2026). *Intel 64 and IA-32 Architectures Optimization Reference Manual*. 248966-051US, Tablo 2-9 (Ice Lake Client) ve 4.1 (Crestmont, 3 çevrim). [PDF](https://cdrdv2.intel.com/v1/dl/getContent/671488).
- Kennedy, P. (2026). *SK hynix HBM Packaging at Hot Chips 2026*. ServeTheHome, 23 Ağustos 2026. HBM4 parçasının yüksekliği 775 mikrometre; on altı katlı sürümü haberde onay aşamasında. On altı kata ve taban katına bölmek bizim hesabımız. [Bağlantı](https://www.servethehome.com/sk-hynix-hbm-packaging-at-hot-chips-2026/).
- Lie, S. (2023). *Cerebras Architecture Deep Dive*. 22 Mayıs 2023. Bir önceki kuşak levhayı anlatır. [Bağlantı](https://www.cerebras.ai/blog/cerebras-architecture-deep-dive-first-look-inside-the-hw-sw-co-design-for-deep-learning).
- Moore, S. K. (2022). *3 Ways 3D Chip Tech Is Upending Computing*. IEEE Spectrum. [Bağlantı](https://spectrum.ieee.org/amd-3d-stacking-intel-graphcore).
- Moore, S. K. (2024). *TSMC Lifts the Curtain on Nanosheet Transistors*. IEEE Spectrum. Yoğunluk, konuşmacının açıkladığı değerdir. [Bağlantı](https://spectrum.ieee.org/tsmc-n2).
- TechInsights. *Industry-leading DDR5 Technology*. Yonganın bit yoğunluğu milimetrekareye 0,241 Gbit. [Bağlantı](https://www.techinsights.com/blog/industry-leading-ddr5-technology).
- Wulf, W. A. & McKee, S. A. (1995). *Hitting the Memory Wall: Implications of the Obvious*. ACM SIGARCH Computer Architecture News 23(1), s. 20-24. [doi:10.1145/216585.216588](https://doi.org/10.1145/216585.216588).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek; çekirdek başına 48 KB ve 1,25 MB, ortak 24 MB önbellek), Windows 11 Enterprise 10.0.26200, .NET SDK 10.0.402, çalışma zamanı 10.0.13, tek iş parçacığı. 16 KB, 1 GB ve karışık okumalar (`basamak.exe 15`): iki süreç, süreç başına 15 tur, ortanca, işlemci yükü %7 ile %66 arasında; 1 GB değeri adres çevirmenin bedelini de içerir. Aynı program yük çoğunlukla %70'in üstündeyken dört süreç daha koştu, 205 ile 310 ns onlardan. Dağınık, sıralı ve sekiz gezili okuma (`dotnet run karsi.cs`): tek süreç, 9 tur, ortanca, yük başta %99, sonra %57. Son bölümdeki program başka işler sürerken beş kez, 7'şer tur koştu; 2 ve 300 MB'ın değerleri bunlardan birinden.
