---
article_id: article_9ac293eb-c829-43f1-8eb0-ea9599e0ad6e
title: "%80 Doluluk: Geriye %20 Pay mı Kaldı?"
slug: yuzde-80-doluluk-geriye-yuzde-20-pay-mi-kaldi
category: yuk-ve-kuyruk
level: intermediate
reading_order: 17
summary: "Kupon doğrulayan serviste işlemci %80 dolu, ortalama yanıt 50 ms. Kampanya haftasında %10 fazla istek gelecek. Yeni yanıt süresini kâğıtta bulacak, bu hesabın hangi servislerde geçmediğini de göreceksin."
tags:
  - performans
  - kapasite
  - doluluk
  - yanit-suresi
content_hash: sha256:2153f50bff59ab788d46088cfd797571717736b949326fb8773e903f6f27703d
classification_version: 1
classification_batch: 7
---
## Kampanya haftası için bir soru

Kampanya öncesi kapasite toplantısındasın. Konu, ödeme adımında kupon kodlarını doğrulayan servis. Tek işlemcide çalışıyor, istekleri geliş sırasıyla ve teker teker işliyor. Bir istek ortalama 10 ms iş istiyor; kimi kısa, kimi uzun. İstekler birbirinden habersiz binlerce müşteriden, düzensiz aralıklarla geliyor. Ekrandaki grafikte işlemci gün boyu düz bir çizgi gibi %80 dolu, ortalama yanıt süresi 50 ms.

Kampanya haftası boyunca yükün %10 artması bekleniyor: bugün 100 istek gelen sürede 110 istek gelecek, isteklerin türü değişmeyecek. Masadakilerden biri grafiği gösteriyor: "%20 payımız var, bunun yarısını bile kullanmayacağız."

Doluluk %88 olacak. Ortalama yanıt süresi kaç milisaniye olur? Plana geçen yılla karşılaştırma da girecek, ama o günlerin yanıt süreleri kayıtta durmuyor, yalnız doluluklar var: servis sakin bir günü baştan sona %50, kampanyanın en yoğun gününü baştan sona %90 dolu geçirmiş. Servis de isteklerin türü de o günden beri aynı. O iki günün ortalama yanıt süreleri arasında kaç kat fark vardı?

Sunucu 110 isteğe de yetişecek, işler birikip kalmayacak. Toplantıyı yöneten yine de plana iki sayı yazmak istiyor.

## Grafikteki %20

Ortalama yanıt süresi 83 ms olur. Geçen yılın %50 dolu gününde 20, %90 dolu gününde 100 ms'ydi; arada 5 kat var. İşin kendisi her birinde ortalama 10 ms. Büyüyen, sırada geçen süre.

**Doluluk** (utilization), sunucunun meşgul olduğu sürenin payıdır. %80 dolu bir sunucu her saniyenin ortalama 200 ms'sinde boş durur, ama istekler o boşluklara göre gelmez. Şekil 1'de sekiz istek 100 ms içinde geliyor ve her biri 10 ms sürüyor. İki satırda da sunucu 80 ms çalışıp 20 ms boş duruyor. Üstte istekler eşit aralıkla geldiği için kimse beklemiyor, altta kümelenince istek başına ortalama 9 ms bekleniyor. Alttaki sunucu üçüncü istekten sonra 15 ms boş kalıyor; bu süreyi ne az önce bekleyenlere geri verebilir ne de az sonra gelecekler için saklayabilir.

![Yatay eksen 100 ms. Eşit aralıkla gelen sekiz isteğin hiçbiri beklemiyor. Kümelenerek gelen aynı sekiz istek ortalama 9 ms bekliyor. İki satırda da sunucu 80 ms dolu, 20 ms boş.](assets/ayni-sekiz-istek.svg "Şekil 1 — Aynı sekiz istek, iki geliş")

Sıra, boş payın hızıyla kısalır. Sunucunun önünde 100 ms'lik iş birikmiş olsun. Sunucu her saniye bir saniyelik iş bitirir, ama %80 dolulukta aynı saniyede arkaya ortalama 0,8 saniyelik yeni iş eklenir. Sıra saniyede 0,2 saniye kısalır ve tümüyle boşalması yarım saniye sürer. %88 dolulukta saniyede yalnız 0,12 saniye kısalır; aynı sıranın boşalması 0,83 saniyeyi bulur.

Gelen her istek sırayı biraz uzatır, sıra boşalana kadar gelenler de bu uzamayı bekler. Kampanyada istekler 1,1 kat sık gelecek. Boş pay %20'den %12'ye indiği için her uzamanın etkisi de 1,67 kat uzun sürecek. Sipariş sunucusunda içerideki iş sayısını, geliş hızını içeride geçen süreyle çarparak bulmuştun (Little yasası). Ortalama sıra da aynı biçimde, uzamaların sıklığı ile süresinin çarpımıyla büyür. Bekleme bu yüzden 1,1 × 0,20 / 0,12 = 1,83 kat büyür: 40 ms'den 73 ms'ye. İşin 10 ms'sini ekleyince 83 ms eder. Aynı hesap her doluluk için yapılabilir:

```text
bekleme = k × doluluk / (1 − doluluk)

bugün   40 = k × 0,80 / 0,20       k = 10 ms
%88     10 × 0,88 / 0,12 = 73      yanıt 10 + 73 =  83 ms
%50     10 × 0,50 / 0,50 = 10      yanıt 10 + 10 =  20 ms
%90     10 × 0,90 / 0,10 = 90      yanıt 10 + 90 = 100 ms
```

Buradaki k, servis yarı doluyken beklenen ortalama süredir. Onu işin uzunluğu ile gelişlerin ve işlerin düzensizliği belirler. Bu düzensizliği ayrıca ölçmen gerekmedi, çünkü k'yi ekrandaki üç sayıdan buldun. Tek sunucuda, düz bir yükte ve birbirinden habersiz müşterilerin rastgele gelişinde formül kesindir, başka gelişlerde yaklaşık (Whitt ve You, 2019).

![Yatay eksen doluluk, dikey eksen ortalama yanıt süresi. Eğri %50'de 20, %80'de 50, %88'de 83, %90'da 100, %95'te 200 ms. Orantı kuran kesikli düz çizgi %88'de 55 ms veriyor.](assets/kupon-servisinin-egrisi.svg "Şekil 2 — Kupon servisinin bekleme eğrisi")

Şekil 2'deki çizgiye **bekleme eğrisi** (waiting curve) deniyor. %50'den %90'a giderken yük 1,8 kat artıyor, boş pay beşte birine iniyor. Bekleme bu yüzden 9 kat, işin sabit 10 ms'sini de içeren yanıt 5 kat büyüyor. %99'da yanıt 1.000 ms'ye varır, sıranın o boya gelmesi dakikalar alır.

55 ms'yi söyleyen, yükün artışını hesaba katıp boş payın küçülmesini atlıyor; aynı yolla iki eski gün arasında da 1,8 kat bulurdu. Doluluk grafiği depo göstergesine benziyor. Ama depoda kalan yakıtı sonra kullanabilirsin, sunucunun boş geçen saniyesini kullanamazsın. 100 ms ise %90 doluluğun yanıtı; %80'in %10'u on değil, sekiz puan.

Hesabı iki yoldan sınadık. Dört milyon istekli benzetimde ortalama yanıt %80 dolulukta 50,0, %88'de 83,3 ms çıktı. Gerçek bir .NET iş parçacığına da ortalaması 1 ms olan yapay işlerle, %80 ve %90 dolulukta on ikişer saniyelik birer koşu yaptırdık. Ölçülen ortalama yanıt, aynı istek listesi için hesaplanandan en çok 0,03 ms ayrıldı. HTTP ve veritabanı yükünü denemedik.

## Toplantıda söyleyeceğin sayı

Yalnız sunucunun tavanına bakarsan yük %25 artabilir (100 / 80), ama doluluk %100'e yaklaştıkça bekleme sınırsız büyür. Bu yüzden ortalama yanıta bir sınır koy, diyelim 100 ms. İşten sonra beklemeye 90 ms kalır ve formülü tersten okursun:

```text
en yüksek doluluk = bekleme sınırı / (bekleme sınırı + k) = 90 / (90 + 10) = %90
yük               0,90 / 0,80 = 1,125, yani en çok %12,5 fazla
```

%10'luk kampanya sığıyor, geriye çok az yer kalıyor. Artış %10 yerine %15 çıkarsa doluluk %92, ortalama yanıt 125 ms olur. Pazarlamanın öngörüsü birkaç puan şaşabiliyorsa ya ikinci sunucuyu iste ya da işi kısalt. Her isteğin işi onda bir kısalıp ortalama 9 ms'ye inerse kampanyadaki doluluk %79'a, k de 9 ms'ye iner; yanıt 43 ms olur, bugünkünden de kısa.

Sınır çoğu zaman yüzdelikle konur: "isteklerin %99'u 100 ms'de bitsin". Benzetimdeki karışımda, yani istekler rastgele gelip işlerin çoğu kısa, azı uzunken, yanıtın 99. yüzdeliği ortalamasının yaklaşık 4,6 katıdır. Kupon servisi böyleyse bugünkü değer 50 × 4,6 = 230 ms, yani bu sınır kampanyadan önce de tutmuyor. Tutması için ortalama yanıtın 100 / 4,6 = 21,7 ms'ye inmesi gerekir. Beklemeye 11,7 ms kalır ve en yüksek doluluk 11,7 / 21,7 = %54 çıkar. Başka bir karışımda 4,6 değişir; aşağıdaki program kendi kaydından iki sayıyı da hesaplar.

Hesaba, önce dolan kaynağın doluluğunu koy. Sipariş sunucusunda işlemci %5 doluyken istekler sırada bekliyordu, çünkü dolan iş parçacıklarıydı. Orada işlemcinin %5'ini yazsan k'yi çok büyük bulur, yük %10 artınca beklemenin de ancak %11 kadar uzayacağını sanırdın.

## Aynı %80, başka servisler

k'nin büyüklüğünü iş süresiyle birlikte **değişkenlik** (variability) belirler: gelişlerin ve iş sürelerinin kendi ortalamalarından ne kadar saptığı. Benzetimde önce birini, sonra ikisini düzene soktuk. İş her satırda ortalama 10 ms, sayılar ortalama yanıt:

| Gelişler | İşler | %80 | %90 | %95 |
|---|---|---|---|---|
| rastgele | çoğu kısa, azı uzun | 50 ms | 100 ms | 198 ms |
| rastgele | hepsi 10 ms | 30 ms | 55 ms | 104 ms |
| eşit aralıkla | çoğu kısa, azı uzun | 27 ms | 52 ms | 103 ms |
| eşit aralıkla | hepsi 10 ms | 10 ms | 10 ms | 10 ms |

Eşit boydaki işleri kendi zamanlayıcınla eşit aralıkla gönderiyorsan %95 doluluk seçebilirsin: her iş bir sonraki istek gelmeden biter, sıra hiç oluşmaz (Harchol-Balter, 2024). Araya 100 ms'lik bir takılma girerse sıra, %5'lik payla ancak iki saniyede erir. Yalnız gelişler düzenliyse sınıra pay bırak; üçüncü satırda %80'deki 27 ms'den k'yi bulup %95'e geçsen 91 ms çıkar, benzetim 103 diyor.

Kupon servisinde gelişleri müşteriler belirliyor, sen işlere dokunabilirsin. Ortalama 10 ms kalırken hepsi aynı uzunlukta olsaydı k 5 ms'ye iner, 100 ms sınırına %94,7 dolulukta varırdın; yük %12,5 yerine %18 artabilirdi. Bu yüzden önce en uzun süren istekleri kısalt: ortalama iş de değişkenlik de düşer.

Servisin işlemci sayısından çok isteği aynı anda yürütüyorsa bu kazancın değişkenlikten gelen kısmı kaybolur. İşlemci zamanı bölüşüldüğü için kısa istek zaten uzun isteğin bitmesini beklemez. Bölüşme eşitse ortalama yanıtı işlerin dağılımı değil, ortalaması belirler (Scully vd., 2020). Tek işlemcili kupon servisi böyle çalışsaydı kampanyadaki 83 ms değişmezdi; onu düşürmek için ortalama işi azaltman gerekirdi.

İşler yine çoğu kısa, azı uzun olsun, ama tek bir sıradan dört işlemci beslensin ve yük de dört katına çıksın. Artık bir istek ancak dördü birden doluyken bekler. Hesap %80 dolulukta 17,5, %95'te 55 ms verir (formül: Technion, 2005), yani 100 ms sınırı için %95'e çıkabilirsin. Tek sunucunun formülü burada iyimser kalır: 17,5 ms'den k'yi bulup %95'e geçsen 46 ms çıkar.

## Aynı üç sayı

Başka bir ekibin ekranında da ortalama 10 ms iş, %80 doluluk ve 50 ms yanıt var, onların yükü de %10 artacak. k yine 10 ms çıkıyor, formül yine 83 ms diyor. Kapasiteyi bu sayıyla onaylar mısın, yoksa önce görmek istediğin bir şey var mı?

Üç saatlik yükü 40 kez koşturduğumuz benzetimde ortalama yanıt 978 ms çıktı. Bu serviste işlerin hepsi 10 ms, ama yük düz değil: 150 saniye %67,5, sonraki 150 saniye %92,5 doluyor ve %80 bu ikisinin ortalaması. Yük %10 artınca sakin yarı %74'e, yoğun yarı %101,75'e çıkıyor. Yoğun yarıda birikeni eritecek pay kalmıyor. Her saniye 17,5 ms'lik iş geride kalıyor, 150 saniyenin sonunda sıra 2,6 saniyeyi buluyor. Sakin yarı onu eritiyor, ama isteklerin yarıdan fazlası yoğun yarıda geliyor. Ortalama doluluk bu arada %88 görünüyor.

Bugünkü 40 ms'lik beklemenin yarısını dalga yapıyordu. Eşit boydaki işler düz bir %80 yükte 20 ms beklerdi, öteki 20 ms yoğun yarıdan geliyor; k ikisini ayıramadığı için hesap dalgayı göremedi. Yük düz değilse hesabı en yoğun dilimin kendi doluluğu ve kendi yanıt süresiyle yap. Burada yanıta bakmaya gerek bile kalmıyor: 92,5 × 1,10 = 101,75. Ya kapasiteyi o dilime göre seçersin ya da yükün bir kısmını sakin zamana kaydırırsın. Dalganın büyük olması da gerekmiyor, tepe/ortalama oranı burada yalnız 1,16.

Hangi grafiğe baktığın önemli. 150 saniyelik dalga dakikalık grafikte görünür, saatlik grafikte kaybolur. On saniyede bir yükselip alçalan yükü ise dakikalık grafik de düz gösterir. Kuşkun varsa grafik yerine isteklerin kaydını kullan.

## Kendi servisinle

Aşağıdaki program tek bir sırayı işletir. .NET 10 SDK ile, boş bir klasörde `bekleme.cs` adıyla kaydet. İlk iki adım yarım saat tutar; kendi kaydını hazırlamanın süresi, günlüğünde ne tuttuğuna bağlı.

```csharp
// dotnet run bekleme.cs                 -> beş hazır senaryo (yarım dakika kadar)
// dotnet run bekleme.cs -- istek.csv 4  -> kendi kaydın, aynı sıradan beslenen 4 sunucuyla
// istek.csv: başlık satırı yok, her satır "varışMs;işMs", ondalık ayırıcı nokta
using System.Globalization;
CultureInfo.CurrentCulture = CultureInfo.InvariantCulture;
double[] doluluk = [0.50, 0.80, 0.88, 0.90, 0.95];

if (args.Length > 0)
{
    int c = args.Length > 1 ? int.Parse(args[1]) : 1;
    var kayit = File.ReadLines(args[0]).Select(s => s.Split(';'))
        .Select(p => (V: double.Parse(p[0]), S: double.Parse(p[1]))).OrderBy(x => x.V).ToArray();
    foreach (var yuk in new[] { 1.0, 1.1, 1.2, 1.3 })   // aynı işler, sıkıştırılmış geliş aralıkları
    {
        double d = kayit.Sum(x => x.S) * yuk / (kayit[^1].V - kayit[0].V) / c;
        var y = Kos(kayit.Select(x => ((x.V - kayit[0].V) / yuk, x.S)), c, 0);
        y.Sort();
        Console.WriteLine($"yük x{yuk:F1}  doluluk {d:P0}  ortalama {y.Average():F1} ms  %99'u {y[(int)(y.Count * 0.99)]:F0} ms içinde"
            + (d >= 1 ? "  (sıra kayıt boyunca büyüyor)" : ""));
    }
    return;
}

Console.WriteLine("ortalama yanıt (ms)          " + string.Join("", doluluk.Select(d => $"{d,8:P0}")));
Yaz("rastgele geliş, rastgele iş  ", true, true, 1);
Yaz("rastgele geliş, eşit iş      ", true, false, 1);
Yaz("düzenli geliş, rastgele iş   ", false, true, 1);
Yaz("düzenli geliş, eşit iş       ", false, false, 1);
Yaz("ilk satır, 4 sunucu, tek sıra", true, true, 4);

void Yaz(string ad, bool rGelis, bool rIs, int c) => Console.WriteLine(ad + string.Join("",
    doluluk.Select(d => $"{Kos(Uret(d, rGelis, rIs, c), c, 200_000).Average(),8:F1}")));

static IEnumerable<(double, double)> Uret(double d, bool rGelis, bool rIs, int c)
{
    var r = new Random(17); double t = 0, ara = 10 / (d * c);          // ortalama iş 10 ms
    double Rastgele(double ort) => -ort * Math.Log(1 - r.NextDouble()); // çoğu kısa, azı uzun
    for (int i = 0; i < 4_000_000; i++)
    {
        t += rGelis ? Rastgele(ara) : ara;
        yield return (t, rIs ? Rastgele(10) : 10);
    }
}

// Geliş sırasıyla; iş, en erken boşalan sunucuya gider. İlk "isinma" isteğin yanıtı alınmaz.
static List<double> Kos(IEnumerable<(double V, double S)> isler, int c, int isinma)
{
    var bos = new double[c]; var yanit = new List<double>(); int n = 0;
    foreach (var (v, s) in isler)
    {
        int j = 0; for (int i = 1; i < c; i++) if (bos[i] < bos[j]) j = i;
        bos[j] = Math.Max(v, bos[j]) + s;            // sunucunun boş geçen anı birikmez
        if (n++ >= isinma) yanit.Add(bos[j] - v);
    }
    return yanit;
}
```

1. Servisinden üç sayı al: ortalama iş süresi, önce dolan kaynağın doluluğu, ortalama yanıt. k = (yanıt − iş) × (1 − doluluk) / doluluk. Yük %10 artınca ortalama yanıtın ne olacağını ve koyduğun ortalama sınırına hangi dolulukta varacağını yaz.
2. Programı olduğu gibi, `dotnet run bekleme.cs` ile çalıştır. İlk dört satır yukarıdaki tabloyu, sonuncusu dört işlemcili servisi verir. `doluluk` dizisine 0.70 ve 0.85 ekleyip ilk satırda çıkacak iki sayıyı önce kâğıtta bulabilirsin.
3. En yoğun saatin isteklerini `istek.csv` dosyasına yaz. Her satırda iki sayı dursun, başka hiçbir bilgi girmesin: isteğin saatin başından kaç ms sonra geldiği ve kaç ms iş istediği. `14.6;3.1` satırı, 14,6. ms'de gelen 3,1 ms'lik bir istektir. Günlüğün isteğin bittiği anı tutuyorsa yanıt süresini çıkarıp geliş anını bul. İş yerine o saatte ölçtüğün yanıtı koyma, içinde bekleme de var. İşlemci süresini tutmuyorsan servisin en sakin saatindeki yanıt sürelerini al; birincisini ilk satıra, ikincisini ikinci satıra yazarak git. Sakin saatte istek daha az olduğu için liste erken biter; bitince başa dönüp aynı süreleri yeniden kullan. Hepsine ortalamayı yazarsan değişkenlik kaybolur.
4. `dotnet run bekleme.cs -- istek.csv 4` ile çalıştır. Sondaki sayı, aynı sıradan beslenen sunucu sayısıdır. İstekler zamanlarının çoğunu veritabanını bekleyerek geçiriyorsa sunucu yerine iş parçacığı ya da bağlantı sayısını, iş süresi yerine de o yerin tutulduğu süreyi yaz.
5. Önce `x1.0` satırına bak. Bugün ölçtüğün yanıta yakın değilse sayılardan biri yanlıştır ya da servisin böyle tek bir sıradan beslenmiyordur; bunu bulmadan ilerleme. Yakınsa `x1.1` satırındaki ortalamayı 1. adımdaki sayıyla karşılaştır. Tek sunucuda benzetim çok daha yüksek çıkarsa kayıtta dalga ara: yukarıdaki dalgayı üç ayrı yapay kayda yazıp denedik, formülün 83 ms'sine karşı üçünde de 850 ms'nin üstünde çıktı. Sunucu birden çoksa kâğıttaki sayı zaten iyimserdir, kararı benzetime göre ver. Sınırın yüzdelikle konduysa aynı satırdaki %99 değerini kullan.

Program yalnız sayıları okur, hiçbir isteği yeniden göndermez. İsteklerin, cevap gecikse de gelmeyi sürdürdüğünü varsayar. Servisi on kişi kullanıyor ve hiçbiri cevabı almadan yenisini göndermiyorsa bekleme gelişleri de seyreltir; formül de program da beklemeyi olduğundan uzun gösterir (Schroeder vd., 2006).

Diyelim sonuç koyduğun sınırı aştı ve doluluğu düşürmek için ikinci bir sunucu ekledin. Birinde on istek beklerken öteki boş duruyor. Yükü kim, neye bakarak dağıtmalı?

## Kaynakça

- Harchol-Balter, M. (2024). *Introduction to Probability for Computing*. Cambridge University Press, s. 241, 516. [Bağlantı](https://www.cs.cmu.edu/~harchol/Probability/book.html).
- Schroeder, B., Wierman, A. & Harchol-Balter, M. (2006). *Open Versus Closed: A Cautionary Tale*. NSDI '06, s. 239-252. [Bağlantı](https://www.usenix.org/conference/nsdi-06/open-versus-closed-cautionary-tale).
- Scully, Z., Harchol-Balter, M. & Scheller-Wolf, A. (2020). *Simple Near-Optimal Scheduling for the M/G/1*. arXiv:1907.10792v3, s. 25. [Bağlantı](https://arxiv.org/abs/1907.10792).
- Technion (2005). *Multi-Server Queues*. Service Engineering ders notu, s. 21, 24. [PDF](https://serveng.technion.ac.il/files/Lectures/MultiServer.pdf).
- Whitt, W. & You, W. (2019). *The advantage of indices of dispersion in queueing approximations*. Operations Research Letters 47, s. 99-104. [doi:10.1016/j.orl.2019.01.001](https://doi.org/10.1016/j.orl.2019.01.001).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci), Windows 11, .NET SDK 10.0.402, çalışma zamanı 10.0.13. Tablo: yazıdaki program, senaryo başına 4 milyon istek, ilk 200.000'i sayılmadı, sabit tohum. Dalga: 978 ms, üçer saatlik yapay yükle 40 tekrarın ortalaması; 870-920 ms, 12 saatlik üç yapay kaydın yazıdaki programla sonucu. 99. yüzdeliğin 4,6 katı, %54 ve dört işlemcili servisin süreleri hesaptan; aynı programın 4 milyon istekli benzetimi %54 dolulukta 100, %80'de 229 ms'lik 99. yüzdelik, dört işlemciyle %80 ve %95'te 17,5 ve 54,1 ms ortalama yanıt verdi. Gerçek iş parçacığı: bir üretici, bir işleyici; iş, saat dolana kadar dönen döngü; yüksek öncelik, koşul başına bir koşu. %80 dolulukta ölçülen 5,35, hesaplanan 5,33 ms; %90'da 8,81 ve 8,78 ms. Makine başka işlerle %68-99 doluydu; bu, benzetimin sayılarını değiştirmez.
