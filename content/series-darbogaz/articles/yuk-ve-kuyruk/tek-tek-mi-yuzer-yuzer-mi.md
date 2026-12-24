---
article_id: article_4f9db8cb-eb3f-4cf1-b2b3-3fedeb0de6f2
title: "Tek Tek mi, Yüzer Yüzer mi?"
slug: tek-tek-mi-yuzer-yuzer-mi
category: yuk-ve-kuyruk
level: intermediate
reading_order: 21
summary: "Aynı program iki deponun kayıtlarını diske birer birer yazıyor. Öneri, yüzünü toplayıp tek seferde yazmak. Programın hızı ne olur, bir kaydın yazılması ne kadar sürer? Önce kâğıtta bulacak, sonra aynı hesabı kendi yazıcına uygulayacaksın."
tags:
  - performans
  - kuyruk
  - transaction
  - toplu-is
content_hash: sha256:672ccd6aa252720adb10ae988265f79d8f533729abbb0a1372637693efac4dcf
classification_version: 1
classification_batch: 7
---
## İki depo, iki kuyruk

Aynı program iki deponun sipariş hareketlerini diske yazıyor. Her deponun kendi kuyruğu ve kendi diski var. Kayıtlar düzensiz aralıklarla geliyor: büyük depodan saniyede ortalama 300, küçüğünden 20. Hareketlerin sırası bozulmasın diye depo başına programın tek kopyası çalışıyor, kayıtları kuyruktan birer birer alıp yazıyor. Kalıcı bir yazma, içinde kaç kayıt olursa olsun 5 ms tutuyor; her kayıt buna 0,1 ms ekliyor.

Ekipten biri yeni bir sürüm öneriyor. Program yüz kayıt birikmesini bekleyecek, yüzünü tek seferde yazacak. Yüz dolmadan yazma yok.

Yeni sürüm saniyede en çok kaç kayıt yazabilir, bugünkünün kaç katını? İki depo da güne boş kuyrukla başladı. Büyük ve küçük depoda, bir saatin sonunda gelen bir kaydın kuyruğa girişinden diske yazılışına kadar bugün kabaca ne kadar geçiyor, yeni sürümde ne kadar geçer?

Yeni sürüm kaydı biriktirirken bekletecek, yazarken de hızlanacak; süre için hangisinin ağır bastığını tartman gerekiyor.

## Bir saatin sonunda

Hız 34 katına, saniyede 196 kayıttan 6.667'ye çıkar. Büyük depoda bir saatin sonunda gelen kayıt bugün yaklaşık 32 dakikada, yeni sürümde ortalama 180 ms'de yazılır. Küçük depoda ise bugün ortalama 5,4 ms süren iş 2,5 saniyeye uzar.

```text
tek kayıt    5 + 0,1         =  5,1 ms    1.000 / 5,1        =   196 kayıt/s
yüz kayıt    5 + 100 × 0,1   = 15 ms      100 × 1.000 / 15   = 6.667 kayıt/s
```

Yazma başına bir kez ödenen 5 ms ile her kayıtta yeniden ödenen 0,1 ms'ye **sabit ve değişken bedel** (fixed and variable cost) denir. Yüz kayıtlık yığında (batch) sabit bedel yüze bölünür, değişken bedel bölünmez. Yüz kat dediysen ikincisini atladın. Yüzlük yığında kayıt başına yalnız 0,05 ms sabit bedel kaldığından daha büyüğü az şey kazandırır: bin kayıtlık yığın saniyede 9.524 yazar, yüzlüğün 1,43 katı. 0,1 ms orada durdukça hiçbir yığın saniyede 10.000'e varamaz.

Büyük depoda bugün gelen, yazılandan çok. Saniyede 300 − 196 = 104 kayıt kuyrukta kalıyor. Bir saatin sonunda gelen kayıt önünde 374.000 kayıt buluyor; saniyede 196 hızla erimeleri 32 dakika. Yeni sürümde kuyruk birikmez, geriye yığının dolması kalır. İlk gelen kayıt 99 geliş aralığı bekler, yüzüncüsü hiç beklemez; ortalama 49,5 aralıktır. Saniyede 300 kayıtta aralık ortalama 3,3 ms, dolma 165 ms, yazmanın 15 ms'siyle toplam 180 ms.

Küçük depoda silinecek bir kuyruk yok. Yazıcı zamanın %10'unda meşgul; kayıt onu çoğu zaman boş bulup 5,1 ms'de yazılıyor, arada bir öndekini beklediği için ortalama 5,4 oluyor. Yeni sürümde geliş aralığı 50 ms, 49,5 aralık 2.475 ms.

Bir kaydın süresi üç parça: yığının dolmasını beklemek, öndekileri beklemek, yazılmak. Öneri birinciyi ekleyip ikinciyi siliyor. Küçük depoda bekletmek ağır bastı, büyük depoda hızlanmak.

İki deponun arasında sonuç dönüyor. Saniyede 190 kayıtta tek tek yazan program %96,9 dolu, bekleme eğrisi iyice dikleşmiş. Eşit uzunluktaki işlerde eğrinin katsayısı işin yarısıdır, burada 2,55 ms. Bekleme 2,55 × 0,969 / 0,031 = 80, yazmayla birlikte 85 ms. Aynı yükte yüzü beklemek ortalama 276 ms sürer. İkisi ancak saniyede 194 kayıtta, %99 dolulukta eşitlenir. Tek tek yazan program yetişemez hâle gelmek üzere değilse yüzü beklemek yalnız zaman kaybettiriyor.

34 kat, kurgudaki iki bedelden çıkıyor. Bir dizüstünün diskine 200 baytlık kayıtları, her yığından sonra diske zorlayarak yazınca yüzlük yığın 97 kat hızlı çıktı (yedi turun ortancası), çünkü orada kayıt başına bedel ölçülemeyecek kadar küçüktü.

## İkinci öneri

Ekipten bir başkası eşiği kaldırmak istiyor. Yazıcı işini bitirdiği anda kuyrukta ne varsa, en çok yüz kayıt olmak üzere, hemen alıp birlikte yazsın; kuyruk boşsa gelen ilk kaydı tek başına yazsın. Büyük depoda bir yazmaya ortalama kaç kayıt düşer, bir kaydın yazılması ne kadar sürer?

Yığını eşik garanti ediyordu. O kalkınca program bugünkü gibi birer birer yazmaya dönebilir; o zaman hız 196'ya iner, kuyruk yeniden uzar. Uzayan kuyruk yığınları yüze kadar büyütebilir de; o zaman ilk önerinin 180 ms'sine yaklaşırsın.

Bir yazmaya ortalama 1,8 kayıt düşer ve bir kayıt ortalama 7,5 ms'de yazılır. Küçük depoda yazmalar tek kayıtlık, süre bugünkü 5,4 ms.

Kayıtlar yazıcı meşgulken birikiyor. Büyük depoda bir yazma sürerken ortalama 1,55 kayıt gelir, yazıcı boşalınca hepsini birden alır. Yazmaların beşte birinde hiç kayıt gelmez; o zaman sıradaki ilk kayıt tek başına yazılır ve ortalama 1,8'e yaklaşır. Saniyede 300 kayıt böylece 170 dolayında yazma eder. Her biri 5,2 ms sürdüğü için yazıcı zamanın %88'inde meşgul. Gelen kayıt süren yazmanın ortalama yarısını bekler, bu 2,6 ms'nin %88'i, 2,3 ms eder; kendi yazmasıyla toplam 7,5 olur.

![Ortak eksen 0-60 ms. Çizgiler gelen kayıtlar, kutular yazmalar, kutudaki sayı yazmaya giren kayıt. Saniyede 20'de tek kutu, içinde 1. Saniyede 300'de kutular 1, 1, 1, 2, 3, 4, 1, 1, 2. Saniyede 1.000'de kutular bitişik ve 2 ile 12 arasında.](assets/altmis-milisaniye.svg "Şekil 1 — Aynı kural, üç yük")

Şekil 1'de (gelişler rastgele üretildi) bir öncekine bitişik duran kutu, önceki yazma sürerken gelenleri taşıyor. Yük arttıkça bir yazma süresine daha çok kayıt düşüyor, kimse ayarlamadan yığın büyüyor. Saniyede 5.000 kayıtta yığın 50 dolayında durur: 50 kayıtlık yazma 10 ms sürer, o sırada 50 kayıt daha gelir. Yarım yazma beklemek ve bir yazma, 5 + 10 = 15 ms.

O an birikmiş olanı alan bu yola **uyarlamalı yığın** (adaptive batching) denir. Kuralı şu: yazıcı boşalınca kuyrukta ne varsa, bir üst sınıra kadar hemen al; dolmasını bekleme.

![İki eksen de logaritmik: saniyede gelen kayıt ve ortalama süre. Yüz dolsun çizgisi küçük depoda 2,5 s, büyük depoda 180 ms, saniyede 5.000'de 25 ms. Birikeni al çizgisi aynı yerlerde 5,4, 7,5 ve 15 ms. Tek tek çizgisi büyük depoya varmadan dikleşip çıkıyor.](assets/uc-yol.svg "Şekil 2 — Üç yolun ortalama süresi")

Şekil 2'de birikeni alan çizgi benzetimden, öteki ikisi yukarıdaki hesaptan geliyor. O çizgi hafif yükte tek tek yazmaya yapışık, ağır yükte de yüzü beklemenin altında. Aynı diskte kurduğumuz gerçek bir kuyruk da böyle davrandı: saniyede 3.000 kayıtta birikeni almak 1,5, yüzü beklemek 20 ms dolayında sürdü, tek tek yazan yetişemedi.

Böyle bir yazıcının izleme ekranı yanıltır. Saniyede 1.000 kayıtta doluluk %100 görünür. Kupon servisinde bu, sıranın sınırsız uzaması demekti; burada yığın ortalama 5,5 kayda, süre 8,4 ms'ye çıkar ve yazıcı bu yükün altı katını da kaldırır. Payı görmek için doluluğa değil, yığının üst sınıra ne kadar yaklaştığına bak.

## Veritabanındaki 5 ms

Depolarda sabit bedel, kalıcı yazmanın 5 ms'siydi. Veritabanına yazarken onun yerini iki bedel alır, gidiş dönüş ve commit. SQL Server, gecikmeli dayanıklılığı açmadıysan, transaction commit ederken günlük kayıtlarını diske yazar (Microsoft, 2025a). Kayıtları tek komutta toplamak iki bedeli birden böler mi? Aynı makinedeki bir SQL Server'a tek bağlantıyla 200 baytlık satırlar yazdık; değerler yedi turun ortancası:

| Yüz `INSERT` nasıl gitti | Günlük yazması | Kayıt başına | Hız |
|---|---|---|---|
| ayrı komutlarla, transaction yok | 100 | 157 µs | 1 |
| tek komutta, transaction yok | 100 | 103 µs | 1,5 kat |
| ayrı komutlarla, tek transaction | 1 | 70 µs | 2,2 kat |
| tek komutta, tek transaction | 1 | 14 µs | 11 kat |

Transaction açmadığında her deyim kendi başına commit eder (Microsoft, 2025b); bu yüzden tek komutta göndermek günlük yazmalarını azaltmadı. Bir bedeli silince öteki yerinde kalıyor, asıl kazanç ikisi birden gidince geliyor. Son satır önceki bir koşuda 13 kattı. Veritabanı başka bir makinedeyse gidiş dönüşün payı büyür.

EF Core'da döngünün içinde `SaveChanges` çağırmak, kendin transaction açmadıysan, her kaydı ayrı commit eder. Kayıtları ekleyip sonda bir kez çağırırsan hepsi tek transaction'a girer; belgesine göre deyimler de birkaç gidişte toplanır (çalıştırmadık).

Birden çok bağlantı aynı anda commit ediyorsa veritabanı onların günlük kayıtlarını tek yazmada diske indirebilir; buna **grup kesinleştirme** (group commit) denir (DeWitt vd., 1984). Depo başına tek yazıcıda bunun faydası yok, aynı anda commit eden ikinci bir bağlantı bulunmuyor.

## Yüz sayısı

Üst sınırın yüz olması ilk öneriden kaldı. Önce yükü taşıması gerekir: sınır kadar kayıt yazılırken gelenler sınırın belirgin altında kalmalı. Yüz kayıt 15 ms'de yazılır, saniyede 5.000 gelirse o arada 75 kayıt birikir ve sığar. Sınır 50 olsaydı yazma 10 ms sürer, 50 kayıt gelirdi. Pay kalmadığı için düzensiz gelişte kuyruk durmadan uzardı; 51'de bile kayıt yüzü beklemek kadar, 26 ms sürüyor. Gelenlerin sınıra eşitlendiği sayının iki katını al. Bu payı biz seçtik; benzetimde saniyede 300, 1.000 ve 5.000 kayıtta yetti. Saniyede 5.000'in üstünde bu kural yüzden büyük bir sınır ister, 6.667'nin üstünde yüz hiç yetişemez; 10.000'in üstünde işi bölmen gerekir.

Gereğinden büyük sınır başkalarını bekletir. Fatura numarasının satırı gibi ortak bir satıra dokunan yığın, kilidi commit'e kadar bırakmaz: yüzlük yazma 15 ms, binlik 105 ms sürer.

Bozuk kayıtlar daha pahalıya patlar. Kayıtların %1'i yazılamıyor olsun; tek bozuk kayıt yığının tamamını geri aldırsın, program da kayıtları tek tek yeniden yazsın. Yüzlük bir yığında hiç bozuk çıkmama olasılığı 0,99'un yüzüncü kuvveti, %37. Kalan %63'te 15 ms boşa gider, üstüne yüz tek yazma, 510 ms eklenir. Yığın başına ortalama 15 + 0,634 × 510 = 338 ms, saniyede 296 kayıt eder. Yüzü bekleyen sürüm bu durumda büyük depoya da yetişemez.

Birikeni alan program orada küçük yığınlarla çalıştığı için yetişir. Ama beş saniye durup 1.500 kaydı birikmiş bulursa yığınları yüze, hızı aynı 296'ya varır; saniyede 300 gelirken birikimi eritecek payı kalmaz. Sınırı 10'a indirirsen on kayıtlık yığın %9,6 olasılıkla düşer ve yinelemesi 51 ms sürer. Yığın başına 6 + 0,096 × 51 = 10,9 ms, tavan saniyede 920 dolayı olur, aynı birikim üç saniyeden kısa sürede erir.

10 da hesaptan çıkıyor. Sınır n ise kayıt başına 5 / n ms sabit bedel düşer. Yığın kabaca 0,01 × n olasılıkla düştüğü ve o zaman her kayıt yeniden yazıldığı için yineleme kayıt başına 0,01 × n × 5,1 ms ekler. Toplam, ikisinin eşitlendiği yerde en küçüktür: n = 10 dolayında. Bozuklar binde bire inerse aynı eşitlik 31 verir. 920 yetmiyorsa düşen yığını tek tek yazmak yerine ikiye bölerek bozuğu ara ya da bozukları yığına girmeden ayıkla.

## Bedeller yer değişince

Commit 0,1 ms, kayıt başına hesap 5 ms sürsün; örneğin her kayıt için bir belge üretiliyor. Tek kayıt yine 5,1 ms, iki kayıt birlikte 10,1 ms sürer. Birincisi ikincisinin hesabını da bekler, bölüşülen bedel ise 0,1 ms'dir. Saniyede 98 kayıtta, yazıcı yarı doluyken, birikeni almak ortalama süreyi 7,7'den 8,5 ms'ye çıkarıyor. Hazır bekleyen kayıtları birlikte yazmak, sabit bedel kayıt başına bedelden büyükse onların ortalamasını kısaltır, küçükse uzatır. Yazıcı tıkanmak üzere değilse burada tek tek yaz ve kayıt başına hesabı hızlandır.

Beklemenin doğru olduğu iş de var. Her yazmaya para ödüyorsan ve kaydı kimse beklemiyorsa eşiği geri getir, yanına bir süre koy: yüz kayıt dolunca ya da ilk kayıttan 20 ms sonra, hangisi önce gelirse. Büyük depoda bu, saniyedeki yazmayı 170'ten 43'e indirir, kaydın süresini 7,5'ten 17 ms'ye çıkarır.

Yığının içindeki iş geri alınamıyorsa kural olduğu gibi uygulanmaz. Yüz e-postanın kırkı gittikten sonra program çökerse transaction geri alınır, e-postalar alınamaz; yığın yeniden denenince kırk müşteri aynı iletiyi ikinci kez alır. Sonucu kayıt başına tut. Kaydı kuyruktan commit'ten sonra sil ve yazmayı yinelenebilir yap; ikisinin arasında çöken program aynı kaydı bir daha alır.

## Kuyruğun arkasındaki servis

Birikeni alan sürümü, girişe yetişemeyen bir kuyruğa koyduğunu düşün. Saniyede 1.250 mesaj giriyor, tek tek yazan yazıcı 1.000'ini bitiriyor. 600.000 mesajlık yer sabah boştu; dolunca gelen reddediliyor ve geri dönmüyor. Kuyruk kaç dakikada doldu, içeri giren son mesaj ne kadar bekledi?

Saniyede 250 mesaj kalıyor: 600.000 / 250 = 2.400 saniye, 40 dakika. Son girenin önündekiler 600.000 / 1.000 = 600 saniyede, 10 dakikada erir. Yığınla çıkış saniyede 1.500'e varırsa dolu kuyruk saniyede 250 kısalır, 40 dakikada boşalır; sonra çıkış, girişle aynı 1.250 olur.

Yazılan mesajların %3'ü bir onay servisine gidiyor. Servis istekleri geliş sırasıyla, birer birer işliyor; iş ortalama 20 ms. Yığından önce saniyede 30 istekle %60 doluydu, ortalama yanıtı 50 ms'ydi. Kuyruk boşalınca aynı düzensizlikte %25 fazla istek alacak. Yanıtı ne olur?

Orantı 62,5 ms verir. Ama boş pay %40'tan %25'e iniyor. Eski bekleme 30 ms, katsayı 30 × 0,40 / 0,60 = 20 ms; yeni bekleme 20 × 0,75 / 0,25 = 60, yanıt 80 ms. Kuyruğun boşaldığı 40 dakikada ise servise saniyede 45 istek düşer, doluluk %90'a, yanıt 200 ms'ye çıkar. Servis bunu kaldıramıyorsa o süre boyunca yazıcının çıkışını sınırla.

## Önce hangisi dolar

Yazıcı hızlanınca sınırı başka bir kaynak koyabilir. Teknoloji Föyü'nün, yani bir sistemin hızını çalıştırmadan tahmin etmek için sorduğun beş sorunun dördüncüsü bunun için: hangi kaynak önce dolar, tavan ne? En yoğun anda saniyede 120 kayıt alan kurgusal bir iade servisinde:

| Kaynak | Aynı anda | Kayıt başına | Tavan | 120 kayıtta doluluk |
|---|---|---|---|---|
| İşlemci | 4 çekirdek | 2 ms | 4 × 1.000 / 2 = 2.000/s | %6 |
| Tek yazıcı | 1 yazma | 4 ms (3,9 sabit + 0,1) | 1.000 / 4 = 250/s | %48 |

Önce yazıcı dolar: yük 2,08 katına çıkınca saniyede 250 kayda dayanır. Birikeni en çok yirmişer yazan sürümde yirmi kayıt 3,9 + 2 = 5,9 ms sürer ve yazıcının tavanı 3.390'a çıkar. Artık önce işlemci dolar; servisin tavanı 2.000'dir ve yazıcıyı daha da hızlandırmak bunu değiştirmez.

Aynı tabloyu kendi sistemin için doldur. Her kaynağın yanına aynı anda kaç iş alabildiğini ve kaydın onu kaç ms tuttuğunu yaz; birincisini 1.000 ile çarpıp ikincisine böl, en küçük tavanı işaretle. Sonucu ekranda denetle: en yoğun andaki yükü tavana bölünce o kaynağın gösterdiği doluluğa yakın bir sayı çıkmalı. %48 bulduğun yazıcı %80 dolu görünüyorsa kayıt onu 4 ms'den uzun tutuyor ya da kaynağı başka bir iş de kullanıyor. Birikeni alan yazıcıda bu denetim çalışmaz, orada ortalama yığına bak.

## Kendi yazıcınla

Aşağıdaki program üç yolu senin iki bedelinle işletir. .NET 10 SDK ile, boş bir klasörde `yigin.cs` adıyla kaydet. İlk üç adım yarım saat tutar.

```csharp
// dotnet run yigin.cs              -> yazının sayıları (5 ms sabit, kayıt başına 0,1 ms)
// dotnet run yigin.cs -- 2 0.05    -> kendi iki bedelin, ms
// dotnet run yigin.cs -- disk      -> iki bedeli bu makinenin diskinde ölçer (geçici dosya açar, siler)
using System.Diagnostics;
using System.Globalization;

double a = 5, b = 0.1;
if (args is ["disk"]) (a, b) = Disk();
else if (args.Length == 2) (a, b) = (Sayi(args[0]), Sayi(args[1]));
CultureInfo.CurrentCulture = new CultureInfo("tr-TR");

Console.WriteLine($"sabit {a:F3} ms, kayıt başına {b:F4} ms");
foreach (int n in new[] { 1, 10, 100, 1000 })
    Console.WriteLine($"yığın {n,4}: {Hacim(n),9:N0} kayıt/s {Hacim(n) / Hacim(1),6:F1} kat");

Console.WriteLine("ortalama ms, gelişten kalıcı yazılana; ayraçta bir yazmaya düşen kayıt");
Console.WriteLine($"{"yük",9}{"tek tek",16}{"yüz dolsun",18}{"birikeni al",18}");
foreach (double oran in new[] { 0.1, 0.5, 0.97, 1.5, 5 })
{
    double yuk = oran * Hacim(1);
    Console.WriteLine($"{yuk,7:N0}/s{Dene(yuk, 1, 1),16}{Dene(yuk, 100, 100),18}{Dene(yuk, 1, 100),18}");
}

double Hacim(int n) => 1000 * n / (a + n * b);
static double Sayi(string s) => double.Parse(s.Replace(',', '.'), CultureInfo.InvariantCulture);

// Tek yazıcı. esik: yazmanın başlaması için gereken kayıt; sinir: bir yazmaya en çok kaç kayıt girer
string Dene(double yuk, int esik, int sinir)
{
    if (yuk >= Hacim(sinir)) return "kuyruk büyür";
    const int N = 200_000;
    var r = new Random(1);
    var gelis = new double[N];
    double t = 0, bos = 0, toplam = 0;
    for (int k = 0; k < N; k++) gelis[k] = t += -Math.Log(1 - r.NextDouble()) * 1000 / yuk;

    int i = 0, yazma = 0;
    while (i + esik <= N)
    {
        double basla = Math.Max(bos, gelis[i + esik - 1]);   // yazıcı boş ve eşik dolmuş
        int j = i;
        while (j < N && j - i < sinir && gelis[j] <= basla) j++;
        bos = basla + a + (j - i) * b;
        yazma++;
        for (; i < j; i++) toplam += bos - gelis[i];
    }
    return $"{toplam / i:N1} ({(double)i / yazma:F1})";
}

static (double, double) Disk()
{
    string yol = Path.Combine(Path.GetTempPath(), Path.GetRandomFileName());
    using var h = File.OpenHandle(yol, FileMode.CreateNew, FileAccess.Write, FileShare.None, FileOptions.DeleteOnClose);
    RandomAccess.Write(h, new byte[8 << 20], 0);
    RandomAccess.FlushToDisk(h);

    double Ortanca(int n)   // 200 baytlık n kaydı yazıp diske zorlamanın süresi
    {
        var veri = new byte[200 * n];
        var sure = new double[300];
        for (int k = 0; k < sure.Length; k++)
        {
            long bas = Stopwatch.GetTimestamp();
            RandomAccess.Write(h, veri, (long)(k % 8) * veri.Length);
            RandomAccess.FlushToDisk(h);
            sure[k] = Stopwatch.GetElapsedTime(bas).TotalMilliseconds;
        }
        Array.Sort(sure);
        return sure[sure.Length / 2];
    }

    Ortanca(1);   // ısınma
    double bir = Ortanca(1), bin = Ortanca(1000), kayit = Math.Max((bin - bir) / 999, 1e-5);
    return (bir - kayit, kayit);
}
```

1. Çalıştırmadan önce saniyede 980 kayıt için iki tahmin yaz: yüzün dolmasını beklemek ve birikeni almak ortalama kaç ms sürer? İkisini de yukarıdaki yoldan bulabilirsin.
2. `dotnet run yigin.cs` ile çalıştır, tahminlerini tablonun son satırıyla karşılaştır. Ayraçtaki sayı bir yazmaya düşen kayıttır. Saniyede 190 kayıtta tek tek yazmak 96 ms çıkar, hesap 85 diyordu; `Random(1)`'deki tohumu 1'den 8'e kadar değiştirince bu sayı 79 ile 109 arasında oynadı.
3. `dotnet run yigin.cs -- disk` ile iki bedeli kendi diskinde ölç. İlk satırdaki sabit bedeli 5 ms ile, yüzlük yığının kazancını 34 katla karşılaştır.
4. Kendi yazıcının iki bedelini test veritabanında ölç. Commit eden kodu bir ve yüz kayıtla, her seferinde tek transaction'da, otuzar kez çalıştır; ilk beşini ısınma say, kalanın ortancasını al. Değişken bedel (T100 − T1) / 99, sabit bedel T1'den bunun farkı. Yazının sayılarıyla (15 − 5,1) / 99 = 0,1 ms ve 5 ms. T100, T1'in yüz katına yakınsa önce kayıtların hâlâ ayrı ayrı commit edilip edilmediğine bak; edilmiyorsa değişken bedel ağır basıyordur. E-posta gönderen ya da dış servis çağıran bir işi bu denemede yineleme.
5. İki sayıyı programa ver: `dotnet run yigin.cs -- 2 0.05`. Sonra sınırı seç. En yoğun andaki yükü milisaniyede kayıt olarak yaz; gelenlerin sınıra eşitlendiği sayı, sabit × yük / (1 − değişken × yük). Saniyede 5.000 kayıtta 5 × 5 / (1 − 0,1 × 5) = 50. İki katını al, yukarı yuvarla; 1 çıkıyorsa bu yükte tek tek yazmak da yetişir. Bozuk kayıt yığını düşürüyorsa sınırı, bozukların oranından bulduğun sayının üstüne çıkarma.

Diyelim birikeni alan sürüm yayında ve hareketler veritabanında, türüne göre ayrı tablolara gidiyor. Program, yığın ve commit hepsinde aynı. Yığınlamak yazmayı hızlandırdı, ama tablolardan biri yine de gün geçtikçe yavaşlıyor. Ötekilerden farkı ne?

## Kaynakça

- DeWitt, D. J., Katz, R. H., Olken, F., Shapiro, L. D., Stonebraker, M. R. & Wood, D. (1984). *Implementation Techniques for Main Memory Database Systems*. SIGMOD '84, s. 1-8. [doi:10.1145/602259.602261](https://doi.org/10.1145/602259.602261). Yazarların kaba hesabı: günlük yazması 10 ms ise saniyede en çok 100 transaction, on transaction'ın kaydı aynı sayfaya sığarsa 1.000. Okunan: rapor sürümü UCB/ERL M84/5, bölüm 5.2, [PDF](https://www2.eecs.berkeley.edu/Pubs/TechRpts/1984/ERL-m-84-5.pdf).
- Microsoft (2025a). *SQL Server Transaction Log Architecture and Management Guide*. 28 Ağustos 2025. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-log-architecture-and-management-guide).
- Microsoft (2025b). *SET IMPLICIT_TRANSACTIONS*. 26 Kasım 2025. [Bağlantı](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-implicit-transactions-transact-sql).
- Microsoft. *EF Core: Using Transactions*, 19 Ağustos 2026, [bağlantı](https://learn.microsoft.com/en-us/ef/core/saving/transactions); *Efficient Updating*, 1 Aralık 2020, [bağlantı](https://learn.microsoft.com/en-us/ef/core/performance/efficient-updating).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci), Micron 2400 NVMe SSD, Windows 11 (10.0.26200), .NET 10.0.13, Microsoft.Data.SqlClient 7.1.2, SQL Server 2025 LocalDB CU3 (17.0.4025.3), SIMPLE kurtarma. Dosya ve SQL Server denemeleri: bir ısınma, 1,5 saniyelik yedi tur; ortanca işlemci yükü %23-27 ve %21-32. Dosyaya tek tek saniyede 1.140, yüzer yüzer 111.110 kayıt yazıldı; en yavaş turlar 129 ve 9.059'du. SQL Server'da tablo sırasıyla saniyede 6.370, 9.683, 14.266 ve 71.075 kayıt. Aynı günün daha dolu makinedeki ilk koşusunda dosyada 92 kat, SQL Server'da 1,6, 2,0 ve 13 kat çıkmıştı. İki deneme diske aynı yolla zorlamadığı için süreleri birbiriyle karşılaştırılmaz. Kuyruk denemesi: üç saniyelik üç tur, başlangıçta yük %71. Saniyede 3.000 kayıtta birikeni almak 1,4-1,5 ms, yüzü beklemek 18-21 ms; tek tek yazan, gelen 9.000 kaydın 3.300 kadarını yazabildi, onlar da ortalama 954-963 ms sürdü. Saniyede 100 kayıtta tek tek 1,0-1,7 ms, yüzü beklemek 454-559 ms; birikeni almak iki turda 1,2 ve 1,6, birinde 7,7 ms. Birikeni almanın süreleri, 20 ms'lik eşik ve 1.500 kayıtlık birikim benzetimden (rastgele geliş; süreler 60.000'er kayıtlık beş koşunun ortalaması, sınır denemelerinde 200.000'er kayıt); bozuk kayıtlı yığının tavanları hesaptan.
