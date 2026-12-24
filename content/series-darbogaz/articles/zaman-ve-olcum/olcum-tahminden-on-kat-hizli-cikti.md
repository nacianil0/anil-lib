---
article_id: article_d9d8fff8-1d53-4ebf-bbdc-8a26ec734662
title: "Ölçüm Tahminden On Kat Hızlı Çıktı: Sevinmeli misin?"
slug: olcum-tahminden-on-kat-hizli-cikti
category: zaman-ve-olcum
level: intermediate
reading_order: 5
summary: "Kâğıttaki hesap fatura başına 2 ms diyor, yazdığın deneme programı 0,2 ms gösteriyor. Bir milyon faturalık gece işi yarım saat mi sürecek, birkaç dakika mı?"
tags:
  - performans
  - olcum
  - toplu-is
  - benchmark
content_hash: sha256:3e6a3b5240429b347cdf86d9f470a46ceed8214028a6b0ac4590a47f95d85698
classification_version: 1
classification_batch: 3
---
## Bir milyon tur, 0,2 ms

Gece çalışacak bir iş bir milyon faturayı işleyecek. Her faturanın kalemlerindeki ürün adlarını, ürün listendeki en yakın adlarla eşleştiriyor. Veri önceden belleğe alındığı için diski ya da ağı beklemiyor. Listenin ve adların uzunluğuna bakıp kalem başına 0,1 ms işlemci süresi hesapladın. Faturalarda ortalama yirmi kalem olduğuna göre bir fatura kâğıtta 2 ms, bir milyonu 33 dakika eder.

Bu hesabı sınamak için, işin çalışacağı makinede, Release derlemesiyle şu programı çalıştırdın:

```csharp
var kayit = File.ReadAllBytes("ornek-fatura.json");
var saat = Stopwatch.StartNew();
for (var i = 0; i < 1_000_000; i++)
    eslestirici.Isle(kayit);
Console.WriteLine(saat.Elapsed.TotalMilliseconds / 1_000_000);
```

Program hatasız bitti, 200 saniye sürdü ve ekrana 0,2 yazdı. Bu sayı geçerliyse gece işi de 33 dakika yerine 3 dakika 20 saniyede biter. Sence ekrandaki 0,2, kâğıttaki 2'nin yanlış olduğunu gösteriyor mu?

Gösteriyorsa kâğıttaki çarpanlardan en az biri, kalem başına 0,1 ms ya da ortalama yirmi kalem, olduğundan büyük. Göstermiyorsa bir milyon turluk bir ölçümün neden on kat küçük çıktığı açıkta kalır; ona karşı elinde yalnız kâğıttaki çarpma var.

## Kâğıt ve saat

0,2, kâğıttaki 2'nin yanlış olduğunu göstermiyor; doğru olduğunu da göstermiyor. Nedeni ilk satırda: program bir milyon turun hepsinde aynı dosyayı, denemek için elle yazılmış tek bir faturayı işliyor. Farkın neden on kat olduğu ise programdan okunmaz, dosyayı açman gerekir; içinden iki kalem çıkıyor. Kâğıttaki hesabı bu faturayla yaparsan 2 × 0,1 = 0,2 ms bulursun. Saatin gösterdiği de bu.

Bir faturanın süresi, istediği adım sayısı ile bir adımın bedelinin çarpımıdır; burada adım, tek bir kalemin eşleştirilmesi. Deneme çarpanlardan birini sınadı ve kalem başına 0,1 ms tuttu. Öteki çarpana, ortalama yirmi kaleme hiç dokunmadı. Örnek faturada elli kalem olsaydı ekranda 5 ms görecek, bu kez hesabını iki buçuk kat iyimser sanacaktın. Gece işinin süresi iki durumda da aynı kalırdı.

![Yatay eksen faturadaki kalem sayısı, dikey eksen fatura başına süre. Kalem başına 0,1 ms çizgisinin üzerinde iki nokta: 2 kalemlik örnek fatura 0,2 ms, 20 kalemlik ortalama fatura 2 ms.](assets/iki-sayinin-yeri.svg "Şekil 1 — İki sayının yeri")

Şekil 1'de iki sayı aynı çizginin üzerinde duruyor. Çelişki, ikisini de aynı faturanın süresi sanınca doğuyor.

Bir milyon tur, 0,2'yi yalnız daha inandırıcı gösteriyor. Tekrar, turdan tura değişen hatayı eritir: araya giren başka bir programı, saatin küçük sapmalarını. Her turda aynı kalan bir yanlışı ise bir milyon kez yineler. Georges ve arkadaşlarına göre bu ikinci türü denetlemek deneyi yapana düşer, yoksa titiz bir istatistik bile yanlış sonuca götürebilir (2007).

Buna benzer bir programı uydurma faturalarla ölçtük; kalem sayıları 1 ile 200 arasında, ortalamaları yirmi dolayındaydı. Hep aynı üç kalemlik faturayla kayıt başına 0,25 ms, 500 farklı faturayla 2,4 ms sürdü (on bir tekrarın ortancası). Benzer bir ayrılık kâğıtta da çıkıyor: yuvarlak 0,1 ms yerine her adın kendi uzunluğunu kullanınca hesap ilki için 0,24, ikincisi için 1,87 ms verdi. İkisi de ölçümün altında kaldı, ama fark, ölçülen sürenin dörtte birini bulmadı.

`Isle` satırına takılmış da olabilirsin: dönen sonucu kimse kullanmıyor, derleyici işi atmıştır. Kuşku yerinde, ama buradaki on katın nedeni o değil. Derleyici, dışarıda iz bırakmadığını görebildiği bir hesabı çıkarabilir; buna **silinen iş** (dead code elimination) denir ve BenchmarkDotNet'in belgesi bu yüzden sonucu kullanmanı ister. Buradaki iş bütünüyle silinse bir tur bir nanosaniyenin altında biterdi, oysa 200.000 nanosaniye sürüyor.

Bir bölümünün silinip silinmediğini anlamak için sonucu kullanıp yeniden ölçersin. Bizim fatura programında süre neredeyse değişmedi. İki nokta arasındaki mesafeyi hesaplayan küçük bir yöntemde ise sonuç kullanılınca tur 19 nanosaniye, atılınca 0,25 nanosaniye sürdü (yine on bir tekrarın ortancası); üretilen makine kodunda yalnız boş döngü kalmıştı.

Ölçtüğün program, kâğıtta hesapladığın işi yapmıyorsa o hesabı sınamış olmaz. Aynı işi yapması için üç şey yerinde olmalı:

- Kayıtlar gerçekte geleceklere benzemeli.
- Dönen sonucun içeriği okunmalı. LINQ'in `Select` ile kurduğu dizi okunmadıkça hiçbir kalemi eşleştirmez, onu bir değişkene almak da işi başlatmaz.
- Kayıt sayısına bölünce çıkan sayı gerçekten bir kaydın süresi olmalı. Faturaları on altı iş parçacığına dağıtıp geçen süreyi fatura sayısına bölersen, on altısı yan yana ilerlediği için birini olduğundan ucuz görürsün.

Üçü de yerindeyse ve fark duruyorsa hesabını değiştir; sevineceğin durum bu. Eşleştirici daha önce gördüğü adların sonucunu saklıyorsa farklı faturalarla da kâğıttakinden hızlı çıkabilir. Gece işinde de saklayacaksa ölçüm haklıdır, kâğıtta her kalemi baştan eşleştirilecek saydığın yer yanlıştır.

## Binde bir

Örnek faturanın yerine geçen ayın faturalarından rastgele 200 tanesini koy ve ortalamalarını al. En kısa süreye bakma; o, en kolay faturanın süresidir, gece işi ise hepsinin toplamı. 200 bizim önerimiz.

Böyle bir seçimde kimi zaman uzun, kimi zaman kısa faturalar fazla çıkar ve ortalama gerçeğinden sapar. Ne kadar sapacağını faturaların birbirinden ne kadar farklı olduğu belirler. Denememizde sürelerin standart sapması, yani ortalamadan tipik uzaklığı, ortalamanın 1,22 katıydı. 200 faturanın ortalaması tek bir faturadan √200 kat az oynar: 1,22 / √200 = %8,6. Yirmi seçimin aşağı yukarı on dokuzunda sapma bunun iki katını, %17'yi geçmez. Fatura sayısı karekökün içinde durduğu için sapmayı yarıya indirmek dört kat fatura ister. Süre kalem sayısıyla orantılıysa 1,22'nin yerine kendi faturalarından bulduğun oranı koyabilirsin: kalem sayılarının standart sapmasını ortalamalarına böl. Bütün faturalar aynı boydaysa bir tanesi bile yeter.

Toplam sürenin yarısı seyrek ve çok ağır kayıtlardan geliyorsa 200 tanesi yetmez. Bin kayıttan 999'u 1 ms, biri 1.000 ms sürsün; ortalama 2 ms eder. Rastgele seçtiğin 200 kaydın hiçbiri o ağır kayıt değilse saat 1 ms gösterir. Yirmi servisli sayfada en az bir yavaş çağrıya rastlama olasılığını hesaplamıştın, burada hiç rastlamama olasılığı gerekiyor: 0,999^200 = 0,82. Yani beş denemenin dördünde hesabını iki kat kötümser sanırsın.

Bu yüzden kayıtları önce boyuna göre sırala: kalem sayısı, dosya büyüklüğü, işi ne büyütüyorsa. Ötekilerden kat kat büyük kayıtlar varsa kaç tane olduklarını say, onları 200'ün dışında tutup ayrı ölç; yoksa aralarına düşen bir tanesi iki kez sayılır. Sonra iki grubun ortalamasını, bütün kayıtlar içindeki paylarıyla çarpıp topla. Burada 0,999 × 1 + 0,001 × 1.000, yine 2 ms eder. Ağır kayıt binde birse bir milyon kayıtta 1.000 tane vardır; yalnız onunu ölçtüysen de payları binde birdir. Ağırlığı boyundan belli olmayan bir kaydı yakalamak için ise 3.000 kayıt gerekir; ona hiç rastlamama olasılığı ancak o zaman %5'e iner.

## On tur

Baştaki programa dön, iki kalemlik faturası da yerinde kalsın. Yalnız iki yerdeki `1_000_000`'u `10` yap ve programı yeniden başlat. Ekrandaki sayı 0,2'nin altına mı iner, üstüne mi çıkar, aynı mı kalır?

Her tur aynı iki kalemi eşleştirdiği ve toplam tur sayısına bölündüğü için "aynı kalır" makul bir cevap. Sayı değişiyorsa ilk on tur sonrakilere benzemiyor demektir.

Sayı 0,2'nin üstüne çıkar. .NET, yazdığın yöntemi ilk çağrıldığında makine koduna çevirir; sık çağrıldığını görünce arka planda daha hızlı bir hâlini hazırlar (Toub, 2022). İlk turlar bu çevirinin süresini de taşır, üstelik henüz hızlanmamış kodla çalışır. Sürenin henüz oturmadığı bu bölüme **ısınma** (warmup) denir. Denememizde yeni açılan programın ilk on faturası ortalama 4,7 ms sürdü; aynı üç kalemlik fatura birkaç yüz tur sonra 0,28 ms'ye oturdu (on bir ayrı süreç, ortanca). Ekranda 2'nin üstünde böyle bir sayı görseydin hesabını bu kez iyimser sanacaktın.

Isınma süreyi uzattığı için on kat hızlı çıkan bir sonucu açıklamaz. Bir milyon faturaya bölününce de kaybolur; gece işini ölçerken saati başlatmadan önce programa birkaç yüz başka fatura işletir, onu dışarıda bırakırsın. On fatura işleyip kapanan bir komut satırı aracında ise kullanıcı ısınmayı da bekler. Orada ısınmayı atma, her seferinde yeni bir süreç açıp açılıştan kapanışa kadar ölç.

## Sunucu bir saniye durunca

Gece işi faturaları sırayla alıyor, biri bitmeden öteki başlamıyor. Bir web hizmetinde istekler birbirini beklemez ve ölçerken onları nasıl gönderdiğin sonucu değiştirir.

Hizmete 8 saniye boyunca 10 ms'de bir istek gelsin, her biri 2 ms'de yanıt alsın. Ortalarda sunucu tam bir saniye dursun, sonra birikenleri hemen yanıtlasın. Yük aracın bir isteğin yanıtını almadan sonrakini göndermiyorsa o saniyeyi tek bir istekle geçirir. Kaydında 700 hızlı istek ve bir tane 1.000 ms'lik istek kalır. Yavaşların payı %1'in altında olduğu için 99. yüzdelik, yani yüz isteğin 99'unun aşmadığı süre, 2 ms çıkar.

Kullanıcılar ise duruş sırasında da gelmeyi sürdürür. 800 isteğin 100'ü duruşa rastlar; ilki 1.000 ms bekler, sonraki 990, sonuncusu 10. 99. yüzdeliği bulmak için en uzun sekiz süreyi, yani 800'ün %1'ini ayırırsın. Sıradaki dokuzuncu istek, ilkinden sekiz adım sonra gelmiştir ve 1.000 − 8 × 10 = 920 ms beklemiştir.

![Sunucunun durduğu bir saniye. Yanıtı bekleyen araçta tek bir istek 1.000 ms bekliyor. Takvime uyan araçta 100 istek bekliyor; süreleri 1.000 ms'den başlayıp duruşun sonuna doğru kısalıyor.](assets/bir-saniyelik-durus.svg "Şekil 2 — Bir saniyelik duruş, iki araç")

Şekil 2'deki iki araç aynı sunucuyu ölçüyor. Üstteki, sunucu yavaşlayınca istek göndermeyi de bıraktığı için en kötü anları kaydına almıyor. Buna **eşgüdümlü atlama** (coordinated omission) denir; Türkçesi bizim önerimiz. İstekler gerçekte birbirini beklemiyorsa yük aracını takvime göre gönderen türden seç ve süreyi, isteğin gönderilmesi gereken andan başlat. wrk2 böyle çalışır. Hangi aracın doğru olduğuna gerçek işin akışına bakarak karar verirsin (Schroeder vd., 2006); tek sıra yürüyen gece işinde yanıtı beklemek doğrudur.

## Kararın döndüğü sayı

Ölçüme ne kadar özeneceğin, kararının hangi sayıda değiştiğine bağlı. Daha önce yaptığın iki hesabı yeni sayılarla ele al ve ikisinde de tahminini çürütebilecek ölçümü ara.

Bir sayfa on servisi aynı anda çağırıp hepsini bekliyor. Her serviste çağrıların %99'u 40 ms, %1'i 1.040 ms sürüyor, yani ortalama 50 ms. Servisler birbirinden bağımsız yavaşlıyor, sayfanın kendi işi yok denecek kadar az. Sence sayfa ortalama kaç ms'de açılır? Bu tahmini sınamak için servislerden birini mi ölçersin, sayfayı mı? Servisin süresi izleme ekranında hazır duruyor, sayfanınkini toplamak iş ister.

On çağrının onunun da hızlı olma olasılığı 0,99^10 = 0,904. Açılışların kalan %9,6'sı yavaş bir çağrıyı bekler ve ortalama 40 + 0,096 × 1.000 = 136 ms olur. Tek bir servisi istediğin kadar özenle ölç, 50 ms bulursun. Bu sonuç, sayfaya 136 diyenle 50 diyeni ayırmaz, çünkü ikisi de servisin 50 ms sürdüğünü zaten kabul ediyor. Sayfanın kendisini ölç. 136 dolayında çıkarsa hesabın ayakta kalır. 50 dolayında çıkarsa servisler büyük olasılıkla birlikte yavaşlıyordur; o zaman açılışların yalnız %1'i yavaş kalır, 40 + 0,01 × 1.000 = 50 ms eder. Yavaş açılışlar seyrek olduğundan birkaç yüz açılış gerekir.

İkinci hesapta günde 3 milyon bağımsız kayıt geliyor, kâğıtta her biri 5 ms işlemci istiyor. Güne eşit yayılınca saniyeye 35 kayıt düşer, 5 ms ile 0,17 çekirdek eder. Kayıt on kat pahalı çıkıp 50 ms istese 1,7 çekirdek yeter; burada kaba bir ölçüm işini görür. Aynı kayıtların hepsi yarım saatte gelip o sürede bitecekse sekiz çekirdekli bir makine yeter mi, 5 ms'yi ölçerken ne kadar yanılabilirsin?

Yarım saatte hız saniyede 1.667 kayda, ihtiyaç 8,3 çekirdeğe çıkar ve makine yetmez. Karar kâğıtta 8 × 1.800 s / 3.000.000 = 4,8 ms'de dönüyor, 5 ms'nin yalnız %4 altında.

Denememizdeki faturalarda 200 tanenin ortalaması %17 sapabiliyordu; bu kayıtların süreleri de öyle dağılıyorsa 200 tanesi 4,8 ile 5'i ayıramaz. Üstelik kaydı 4,7 ms ölçsen de tek makineye güvenemezsin; o sayı boş makineden gelir, dolu makinede kayıt pahalanıyordu. Tek kaydı daha özenle ölçmek yerine dolu makinenin saniyede kaç kayıt bitirdiğini ölç ve istenen 1.667 ile karşılaştır.

İki hesapta da aynı şeyi aradın: tahminini hangi ölçüm çürütür? Bu soru, bir sistemin hızını çalıştırmadan tahmin etmek için seri boyunca dolduracağın beş soruluk Teknoloji Föyü'nün bir satırı; onu kendi işindeki bir sistem için şimdi doldur. Gece işininki şöyle:

| | Gece işi |
|---|---|
| Tahmin | Fatura başına 2 ms, tek iş parçacığında 33 dakika |
| Sınır | İşe bir saat ayrıldı: 3.600 s / 1.000.000 = 3,6 ms |
| Ölçüm | Geçen aydan, kat kat uzun olanlar dışında rastgele 200 faturanın ortalaması. Kat kat uzunlar varsa rastgele on tanesi ayrı ölçülüyor, iki ortalama aydaki paylarıyla toplanıyor. Sonuç dosyaya yazılıyor, ısınma dışarıda |
| Çürüten sonuç | 3,6 ms'nin üstündeyse iş bir saate sığmaz. 1 ms'nin altında ya da 4 ms'nin üstündeyse kâğıttaki hesap yanlıştır |

1 ile 4, tahminin yarısı ile iki katı; 200 faturanın %17'lik oynaması bunun içinde kalsın diye bu kadar geniş tuttuk. 3,8 ms ölçersen hesabın yanlış sayılmaz, ama iş büyük olasılıkla bir saate sığmaz; sınıra bu kadar yakın bir sonuçta karardan önce daha çok fatura ölç. Kendi satırını yazınca tahminin yerine sınırın hemen ötesindeki bir sayıyı koyup hesabı baştan yap: gece işinde 3,7 ms, 62 dakika eder ve bir saate sığmaz. Karar değişmiyorsa sınırı yanlış bulmuşsundur. Sonra, tahminin yanlış olsaydı aynı ölçümün başka bir sayı gösterip göstermeyeceğine bak. Baştaki program bu sınamadan geçemez: faturalarda ortalama yirmi yerine kırk kalem olsaydı da ekrana 0,2 yazardı.

## Dört biçimde aynı iş

O satırdaki ölçümü BenchmarkDotNet ile kurabilirsin; ısınmayı ayırır, her denemeyi ayrı süreçte koşar. Dönüş türü `void` olan denemede sonuç atılır, değer döndüren denemede araç sonucu kullanır. Kayıtların gerçeğe benzeyip benzemediğini bilemez, onu sen seçersin.

Boş bir klasörde `dotnet new console -n Olcum`, `cd Olcum`, `dotnet add package BenchmarkDotNet` komutlarını çalıştır, `Program.cs`'nin içini şununla değiştir:

```csharp
using BenchmarkDotNet.Attributes;
using BenchmarkDotNet.Configs;
using BenchmarkDotNet.Jobs;
using BenchmarkDotNet.Running;

// DontEnforcePowerPlan: araç, Windows'un güç planını koşu boyunca değiştirmesin.
BenchmarkRunner.Run<Olcum>(DefaultConfig.Instance.AddJob(Job.Default.DontEnforcePowerPlan()));

public class Olcum
{
    const int N = 1000;                                  // farklı kayıt sayısı
    readonly string ornek = "1250;400";                  // elle yazılmış iki kalemlik fatura
    string[] faturalar = [];                             // 1 ile 200 arasında kalemi olan faturalar
    (double Ana, double Oran, int Ay)[] borclar = [];

    [GlobalSetup]
    public void Hazirla()
    {
        var r = new Random(1);
        faturalar = [.. Enumerable.Range(0, N).Select(_ => string.Join(';',
            Enumerable.Range(0, (int)(2 / (0.01 + r.NextDouble()))).Select(_ => r.Next(100, 9999))))];
        borclar = [.. Enumerable.Range(0, N).Select(_ =>
            ((double)r.Next(1000, 90000), r.Next(1, 40) / 1000.0, r.Next(1, 36)))];
    }

    static int Toplam(string fatura) => fatura.Split(';').Sum(int.Parse);
    static double Faizli((double Ana, double Oran, int Ay) b) => b.Ana * Math.Pow(1 + b.Oran, b.Ay);

    // Birinci iş: metin hâlindeki faturanın toplamı
    [Benchmark] public void Toplam_Ayni_Atilan() => Toplam(ornek);
    [Benchmark] public int Toplam_Ayni_Kullanilan() => Toplam(ornek);
    [Benchmark(OperationsPerInvoke = N)]
    public void Toplam_Farkli_Atilan() { foreach (var f in faturalar) Toplam(f); }
    [Benchmark(OperationsPerInvoke = N)]
    public long Toplam_Farkli_Kullanilan() { long t = 0; foreach (var f in faturalar) t += Toplam(f); return t; }

    // İkinci iş: borcun faiziyle birlikte tutarı
    [Benchmark] public void Faizli_Ayni_Atilan() => Faizli(borclar[0]);
    [Benchmark] public double Faizli_Ayni_Kullanilan() => Faizli(borclar[0]);
    [Benchmark(OperationsPerInvoke = N)]
    public void Faizli_Farkli_Atilan() { foreach (var b in borclar) Faizli(b); }
    [Benchmark(OperationsPerInvoke = N)]
    public double Faizli_Farkli_Kullanilan() { double t = 0; foreach (var b in borclar) t += Faizli(b); return t; }
}
```

1. Çalıştırmadan önce iki işin dörder sayısından hangilerinin birbirine yakın çıkacağını yaz.
2. `dotnet run -c Release` ile çalıştır. Araç bizim dolu makinemizde 4 ile 15 dakika arasında sürdü; örnek, hazırlığıyla birlikte yarım saate sığar, kendi yöntemini koymak ayrıca zaman ister. Sonuç tablosunun `Mean` sütununda aynı işin dört satırını birbiriyle karşılaştır ve iki kattan küçük ayrılıklara anlam yükleme.
3. Kendi yöntemini `Toplam`'ın yerine koy, `Faizli` denemelerini sil. Yöntem başka bir projedeyse o projeyi `dotnet add reference` ile ekle, yöntemin istediği nesneleri `Hazirla` içinde kur. Yöntem sayı döndürmüyorsa sonucunun içeriğini okuyup bir sayıya indir; `async` ise denemelerin dönüş türünü `async Task` ve `async Task<long>` yap, içlerinde `await` kullan.
4. `ornek`'e testlerde kullandığın kaydı, `Hazirla` içinde `faturalar`'a rastgele 200 gerçek kaydı koy ve `N`'yi 200 yap. Kayıtlar SQL Server'daysa 200 anahtarı `TOP (200)` ve `ORDER BY NEWID()` ile seç, gövdeleri sonra o anahtarlarla getir; sıralama yazmazsan gelen satırlar rastgele seçilmiş olmaz. Seçim bütün tabloyu okuyup sıraladığı için canlı veritabanında değil, bir kopyasında çalıştır. Kaydın metin değilse iki alanın türünü de değiştir. Kayıtları dosyadan okuyorsan tam yolunu yaz, çünkü araç denemeyi başka bir klasörde çalıştırır. Kat kat büyük kayıtların varsa onları `faturalar`'a koyma; içlerinden rastgele on tanesine ayrı bir dizi ve `OperationsPerInvoke` değeri 10 olan ayrı bir deneme aç, iki `Mean`'i paylarıyla topla.
5. Araç yöntemini binlerce kez çağırır. Yazan, ileti gönderen ya da ücretli bir işin yalnız hesap yapan kısmını ölç; EF Core ile okuduğu veri varsa onu `Hazirla` içinde belleğe al. Önceki sonuçları saklayan bir yöntem 200 kaydı bir kez dolaştıktan sonra hazır cevabı döndürür; saklananı deneme yönteminin ilk satırında boşalt.
6. `Mean`'i kâğıttaki sayıyla karşılaştırmadan önce birimini çevir; bir milyon nanosaniye 1 ms eder. Tablodaki, geçen süredir. Yöntem bir şey bekliyorsa ya da işi iş parçacıklarına dağıtıyorsa onu kâğıttaki işlemci süresiyle karşılaştırma.

Bizim ölçtüğümüz ortalamalar, nanosaniye olarak:

| İş | Aynı, atılan | Aynı, kullanılan | Farklı, atılan | Farklı, kullanılan |
|---|---|---|---|---|
| Faturanın toplamı | 140 | 105 | 374 | 320 |
| Faizli tutar | 0,06 | 34 | 0,38 | 36 |

Faturanın toplamında süreyi kayıt, faizli tutarda sonucun kullanılması değiştiriyor. Farklı faturalarda ortalama dokuz kalem var, elle yazılanda iki; kalem sayısına göre dört buçuk kat beklersin. Süre bu koşuda üç kat dolayında ayrıldı, denemeyi yinelediğimizde beş kat dolayına da çıktı. 140 ile 105'in sırası da yinelemede tersine döndü. İki katlık payı bu yüzden koyduk.

Pay, 1 nanosaniyenin altındaki sayılara uygulanmaz. 0,06 ile 0,38'in ikisinde de iş silinmiş; geriye boş döngü ile aracın sıfırdan ayıramadığı bir artık kalmış, aralarındaki altı kat bir şey anlatmıyor. Kendi yönteminde aynı ve farklı kayıt ayrılıyorsa önce denemene koyduğun kayıtlara, atılan ve kullanılan sonuç ayrılıyorsa silinen işe bak.

Ölçüm düzeneğini düzelttin. Bu kez aynı sayıda işlem yapan iki döngü çok farklı sürüyor. Süreyi işlem sayısı belirlemiyorsa ne belirliyor?

## Kaynakça

- BenchmarkDotNet (2025). *Good Practices*. Sürüm 0.15.8. [Bağlantı](https://benchmarkdotnet.org/articles/guides/good-practices.html).
- Georges, A., Buytaert, D. & Eeckhout, L. (2007). *Statistically Rigorous Java Performance Evaluation*. OOPSLA '07, s. 57-76. [doi:10.1145/1297027.1297033](https://doi.org/10.1145/1297027.1297033).
- Microsoft (2026). *NEWID (Transact-SQL)*, "Query random data with the NEWID() function" örneği. [Bağlantı](https://learn.microsoft.com/en-us/sql/t-sql/functions/newid-transact-sql).
- Schroeder, B., Wierman, A. & Harchol-Balter, M. (2006). *Open Versus Closed: A Cautionary Tale*. NSDI '06, s. 239-252. [PDF](https://www.usenix.org/legacy/event/nsdi06/tech/full_papers/schroeder/schroeder.pdf).
- Tene, G. *wrk2*, README. [Bağlantı](https://github.com/giltene/wrk2).
- Toub, S. (2022). *Performance Improvements in .NET 7*, "On-Stack Replacement" bölümü. .NET Blog. [Bağlantı](https://devblogs.microsoft.com/dotnet/performance_improvements_in_net_7/).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci), 32 GB bellek, Windows 11 Enterprise 10.0.26200, .NET SDK 10.0.402, çalışma zamanı 10.0.13, Release derleme. Veriler uydurmadır. Fatura (`Olcum.exe d1`), mesafe (`d3c`) ve yeni açılan süreç (`d5`) denemeleri 11'er tekrar, değerler ortanca; ilk on faturanın 4,7 ms'sinde sürecin açılışı yok. %17'lik sapma, 2.000 faturanın ayrı ayrı ölçülen sürelerinden (`d2`) hesaplandı. Makine başka işlerle paylaşıldı; yükün ortancası sırasıyla %18, %12, %36 ve %20, yükü sınırı aşan ölçümler süreye bakılmadan yinelendi. Dört biçimli denemenin tablodaki sayıları BenchmarkDotNet 0.15.8'in dolu makinede 12 dakika süren bir koşusundan; 4 ile 15 dakika ve beş kat dolayındaki ayrılık, aynı makinedeki öteki koşulardan.
