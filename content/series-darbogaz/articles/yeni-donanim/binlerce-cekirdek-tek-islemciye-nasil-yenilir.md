---
article_id: article_73ae407e-ea05-4c1d-972c-eafe35d2493e
title: "Binlerce Çekirdek Tek İşlemciye Nasıl Yenilir?"
slug: binlerce-cekirdek-tek-islemciye-nasil-yenilir
category: yeni-donanim
level: intermediate
reading_order: 26
summary: "Binlerce çekirdekli ekran kartı, küçük bir fiyat hesabında tek işlemci çekirdeğinin gerisinde kaldı. Ekipten gelen yeni öneri, istekleri birleştirip karta tek seferde göndermek. Öneri, kaç satırdan sonra işe yarar?"
tags:
  - performans
  - ekran-karti
  - paralellik
  - toplu-is
content_hash: sha256:a06e352fe47cf00c3e60802b7631223cc68b2f4289268d01916e159ff0324f94
classification_version: 1
classification_batch: 9
---
## Boş duran kart

Teklif servisin her istekte 1.000 satırın yeni fiyatını hesaplıyor; satır başına iş birkaç çarpma. Sunucuda kimsenin kullanmadığı bir ekran kartı var. Ekipten biri hesabı ona taşıyıp iki sürümü de ölçmüş: tek işlemci çekirdeği 1.000 satırı 2 mikrosaniyede (µs) bitiriyor, binlerce çekirdekli kart 53 mikrosaniyede.

Kartın 50 mikrosaniyesi satır sayısına bağlı değil, tek satır göndersen de ödüyorsun. Kalan 3'ü satırla doğru orantılı ve üç işi kapsıyor: satırları karta götürmek, hesaplamak, sonucu geri getirmek. İşlemcinin süresi de satırla orantılı. Veri her seferinde işlemcinin belleğinden çıkıyor, sonuç oraya dönüyor; bir gönderim bitmeden sonraki başlamıyor.

Aynı kişinin yeni önerisi, istekleri biriktirip karta tek seferde göndermek. Kod, kart ve aradaki yol aynı kalacak. Kart bu yolla öne geçer mi, geçerse tek gönderimde aşağı yukarı kaç satırdan sonra?

Sabit 50 mikrosaniye ne kadar çok satıra bölünürse satır başına o kadar az düşer; öneriyi getiren buna güveniyor. İstekleri biriktirmek de ekibe zor gelmiyor.

## Dört sayıyla hesap

Kart hiçbir zaman öne geçmez. İşlemci 1.000 satırı 2 µs'de bitirdiğine göre bir satır ona 2 nanosaniyeye (ns, mikrosaniyenin binde biri) mal oluyor. Kartın satırla büyüyen 3 µs'si de satır başına 3 ns eder. Gönderime bir satır eklediğinde işlemcinin süresi 2 ns, kartınki 3 ns uzar ve ara biraz daha açılır. 1.000 satırda aradaki fark 51 µs'ydi. 25.000 satırda işlemci 50 µs, kart 50 + 75 = 125 µs sürer; fark 75 µs olur.

25.000 bulduysan büyük olasılıkla 50 µs'yi 2 ns'ye böldün. Sabit bedeli doğru yakaladın; gönderim büyüdükçe satırlara yayılıp küçülür. Kayıtları yüzer yüzer yazmayı hızlandıran da buydu. Ama orada tek tek yazan da yüzer yazan da kayıt başına aynı değişken bedeli ödüyordu. Burada iki tarafın değişken bedeli farklı ve kartınki daha büyük: 50 µs hiç olmasaydı bile geriye 2 ns'ye karşı 3 ns kalırdı.

Kartın 3 ns'si nereye gidiyor? Örnekteki satır 12 bayt tutuyor (tutar, oran, ürün numarası), sonucu 4 bayt. Kartın belleği işlemcininkinden ayrı olduğu için her satırın bu 16 baytı karta gidip gelmek zorunda. Bir dizüstünde benzer bir hesabı parçalarına ayırdığımızda satır süresinin hesaba düşen payı 0,1 ns çıktı. Açılıştaki karta uygularsan 3 ns'nin 2,9'u taşımadır. Binlerce çekirdek ancak kalan 0,1 ns'yi kısaltabilir. Hesabı sıfır sürede yapsalar satır yine 2,9 ns tutar, işlemcininkinden uzun. Üretimde 900 ms süren sipariş sayfasında işlemciler sorguların yolunu bekliyordu; kartın çekirdekleri de sürenin çoğunda satırların yolunu bekliyor. Onların hızı ancak hesabın toplamdaki payı kadar işe yarar, o pay da burada otuzda bir.

"Binlerce çekirdek" sözü de yanıltıyor, çünkü iki yerde aynı şeyi anlatmıyor. NVIDIA'nın kendi kılavuzuna göre işlemci çekirdekleri az sayıda iş parçacığının her birini kısa sürede bitirmek için, kart ise çok sayıda hafif iş parçacığını birlikte yürütüp toplamda çok iş çıkarmak için tasarlanır (NVIDIA, 2026a). Birincisine **gecikme odaklı işlemci** (latency-oriented processor), ikincisine **iş hacmi odaklı işlemci** (throughput-oriented processor) denir. Karttaki bir çekirdekten tek bir satırı işlemci çekirdeğinden çabuk bitirmesini bekleyemezsin; kartın işi, çok satırı birlikte yürütmek.

## Aynı satırlar, on iki ay

Teklif ekranı artık her satır için on iki aylık ödeme planını da istiyor. Karta yine 12 bayt gidiyor, yine 4 bayt dönüyor, ama hesap kalan tutarı ay ay yürütüyor. İşlemcide bir satır 2 yerine 12 ns sürüyor. Kartta ise yine 3 ns, sabit bedel de 50 µs: taşınan bayt değişmedi, eklenen turlar da aynı başlatmanın içinde, binlerce satırda yan yana yürüdüğü için toplam sürede görünmüyor. Bu kez kaç satır?

50.000 ns'yi 12'ye bölersen 4.167 bulursun. O boyda işlemci 50 µs'de bitirir, kart 62,5 µs'de; kartın satır başına harcadığı 3 ns yine unutulmuş olur. Karta geçen her satır sana 12 değil 9 ns kazandırıyor. Sabit bedelin kaç satırda ödeneceğini bu fark söyler:

```text
başabaş = kartın sabit bedeli / (işlemcinin satır süresi - kartın satır süresi)

12 aylık hesap   50.000 / (12 - 3) = 5.556 satır    iki tarafta da 67 µs
kolay hesap      50.000 / (2 - 3)                   bölen eksi, başabaş yok
```

Bir hesabı işlemciden alıp başka bir aygıta vermeye boşaltma denir. Vermenin kendini ödemeye başladığı iş büyüklüğü de **boşaltma başabaşı** (offload break-even). Bölen sıfır ya da eksiyse böyle bir büyüklük yoktur, satır eklemek işe yaramaz. Bölen artıysa kazanç da sınırsız büyümez: sabit bedel eridikçe kartın üstünlüğü 12 / 3'e, yani 4 kata yaklaşır, onu geçmez.

![Yatay eksen satır sayısı, dikey eksen süre. Kart iki hesapta da 50 µs'den başlayıp 25.000 satırda 125 µs'ye çıkıyor. İşlemci aynı boyda kolay hesapta 50, 12 aylık hesapta 300 µs sürüyor. 12 aylık hesabın çizgisi kartınkini 5.556 satırda kesiyor, kolay hesabınki kesmiyor.](assets/uc-dogru.svg "Şekil 1 — Satır sayısı büyürken üç süre")

Şekil 1'de sabit bedel, kart çizgisinin başladığı yükseklik; satır süreleri çizgilerin eğimi. Kolay hesabın çizgisi kartınkinden daha yatık olduğu için sağa gittikçe ondan uzaklaşıyor.

Kendi dizüstümüzde de sıra böyle çıktı. On iki aylık hesabın 1.000 satırı işlemcide 8,9, kartta 31 µs sürdü. 5.000 satırda 44'e 42 ile başa baş geldiler, 1 milyon satırda kart 9,4 ms'ye 2,0 ms ile öndeydi (en az 21 tekrarın ortancaları). Kolay hesabın 1 milyon satırını kart yine 2,0 ms'de bitirdi; eklenen turlar onun süresini uzatmamıştı. İşlemci aynı işi 1,2 ms'de yaptı.

Kolay hesapta kart 4 milyon satırda da gerideydi, ama satır dört katına çıkınca işlemcinin süresi 6,6, kartınki 4,5 katına çıktı. Kart 1 milyonda %70 dolayında daha uzun sürerken burada %15 daha uzun sürdü. Satır süresi büyük gönderimde sabit kalmayabiliyor. Açılıştaki "hiçbir zaman", 2 ve 3 ns her boyda aynı kaldığı için doğru; iki sayı birbirine bu kadar yakınsa kendi boyunda ölçmeden bunu söyleme.

## Saniyede iki yüz istek

Şimdi toplu gönderim önerisine dön. Servise saniyede 200 istek eşit aralıklarla geliyor ve her biri 1.000 satırın on iki aylık planını istiyor. Altı istek 6.000 satır eder, başabaşın üstünde. Öneriyi bu kez kabul eder misin?

Kabul edersen her altı istek karta birlikte gider. Reddedersen her istek bugünkü gibi tek başına, işlemcide hesaplanır.

Öneri bu hesapla da tutmuyor. 6.000 satırı işlemci 72, kart 68 µs'de bitirir; altı isteğin toplam kazancı 4 µs. İstekler ise 5 ms arayla geliyor, yani altıncısı geldiğinde birincisi 25 ms'dir bekliyordur. İşlemci o isteği geldiği anda alsa 12 µs'de bitirirdi. Başabaş, satırlar elindeyken hangi tarafın önce bitireceğini söyler. Satırların toplanmasını beklemek o hesapta yok.

O 25 ms boyunca kart da boş duruyor. 50 µs'lik sabit bedel, art arda iş alan bir karttan çıkmıştı. Dizüstümüzdeki kart beklemeden çalışırken 1.000 satırı 46 µs'de bitirdi; her gönderimden önce 20 ms boş bırakınca 266, 100 ms bırakınca 841 µs sürdü (41 tekrarın ortancası, makine o sırada başka işlerle doluydu). Nedenini ölçmedik. 266'dan bin satırın 3 µs'sini düşüp kalanı açılıştaki kartın sabit bedeli yerine koyarsan başabaş 263.000 / 9, yani 29.000 satırı geçer. Otuz istek biriktirmen gerekir; bu 145 ms alır ve kart o arada daha da uzun boş kalır.

Kazanılacak şey de baştan küçüktü. Saniyede gelen 200 isteğin toplamı işlemcide 200 × 12 µs = 2,4 ms, tek bir çekirdeğin binde 2,4'ü. Kart, satırların zaten hazır durduğu büyük işlere uyar. Bir milyon satırlık fiyat listesinin ödeme planlarını baştan çıkarırken kimse birikmeyi beklemez; aynı sayılarla işlemci 12 ms, kart 3 ms harcar.

## Bir milyon satırlık liste

O 12 ms'ye de hemen güvenme. 12 ns, satırları birer birer dolaşan sade bir döngünün süresiydi. İşlemci çekirdeği tek komutla birkaç sayıyı birden de işleyebilir; bunlara vektör komutları denir. .NET'te `Vector256` sekiz `float`'ı birlikte çarpar. 12 ns sekize bölünürse 1,5 ns kalır, kartın 3 ns'sinden küçük; kartta hiçbir şey değişmeden başabaş ortadan kalkar. Sade döngüyü sekiz boş çekirdeğe kusursuz bölebilsen de aynı 1,5 ns'ye inersin.

Kendi denememizde kazanç sekiz katı da geçti. Hesabı vektör komutlarıyla yazdık, veriyi sütun sütun dizdik ve sekizer sayılık dört grubu birlikte yürüttük. 1 milyon satır tek çekirdekte 12,1 yerine 0,8 ms sürdü, kart 2,5 ms'de kaldı (101 tekrarın ortancası, makine yine doluydu). Kazancın ne kadarının hangi değişiklikten geldiğini ayırmadık.

Kartın kaç kat hızlı olduğunu söyleyen bir sayı gördüğünde karşısında hangi kodun koştuğunu bu yüzden sor. Kartı 10 ile 1.000 kat arasında önde gösteren yayınların ardından Intel araştırmacıları iki tarafın da kodunu iyileştirip 14 hesabı ölçtü. Kart ortalama 2,5 kat öndeydi, iki hesapta işlemci kazandı; verinin taşınması bu sayının dışında (Lee vd., 2010).

Listenin nerede durduğu da sonucu değiştirir. Kolay hesabı aynı satırlarda on tur yineleyen ve yalnız son turun sonucunu isteyen bir iş düşün. Sade döngü satır başına 10 × 2 = 20 ns harcar. Karta satırlar bir kez gider, sonuç bir kez döner; 2,9 ns'lik taşıma tek sefer ödenir. Kart her turu ayrı başlatsın: bir tur satır başına 0,1 ns tutar, ilkinden sonraki her başlatma sabit bedele 10 µs ekler (bu sayıyı biz seçtik, dizüstündeki kartta 8 µs dolayındaydı). Kartın satır süresi 2,9 + 10 × 0,1 = 3,9 ns, sabit bedeli 50 + 9 × 10 = 140 µs olur. Başabaş 140.000 / 16,1, yani 8.696 satırdır. Tek turda hiç kazanamayan kart, bir milyon satırı işlemcinin 20 ms'sine karşı 4 ms'de bitirir.

Karşısında vektör komutlarıyla yazılmış bir döngü varsa 20 ns'nin yerine onun süresini koyup baştan hesaplarsın. Satırlar yalnız kartın belleğindeyse durum tersine döner: onları getirme bedelini işlemci öder ve kart ilk satırdan önde başlar.

Buraya kadar her satır aynı sayıda tur dönüyordu. Şimdi listede her otuz iki satırdan biri 2.048 tur, ötekiler 1 tur istesin. NVIDIA kartları satırları otuz ikilik gruplar hâlinde yürütür ve bir grup aynı anda tek bir ortak komut işler (NVIDIA, 2026b). Gruptaki satırlar farklı yollara girdiğinde kart bu yolları ayrı ayrı yürütür; kısa satırlar uzun olanın bitmesini bekler. Buna **dallanma ayrışması** (branch divergence) denir.

![Otuz ikişer satırlık dört grup, 128 satırın dördü ağır. Ağır satırlar yan yanayken bir grup 2.048 tur, öteki üçü 1 tur sürüyor. Ağır satırlar dağınıkken dört grubun dördü de 2.048 tur sürüyor.](assets/dort-agir-satir.svg "Şekil 2 — Aynı 128 satır, iki diziliş")

Şekil 2'de iki dizilişin toplam işi aynı, uzun süren grup sayısı farklı. Bir milyon satırda ağır olanların hepsi başa dizilirse grupların otuz ikide biri, yani %3'ü uzun sürer. Rastgele dağılırlarsa grupların %64'ünde en az bir ağır satır bulunur (`1 - (31/32)^32`) ve kartın döndürdüğü tur 20 katına çıkar. Satırları birer birer dolaşan döngünün tur sayısı dizilişe bağlı değildir.

Aynı satırları, veri kartın üzerindeyken iki dizilişle de denedik. Rastgele dizilişte kartın süresi 20 değil 12,6 katına çıktı; süreyi yalnız tur sayısı belirlemiyor. Kart bu hâliyle bile sade döngüyle çalışan tek çekirdeğin 70 kat önündeydi, yani ayrışma kararı kendiliğinden çevirmez. Satırları göndermeden önce türüne göre sıralayabiliyorsan sırala, sonra kartın satır süresini yeniden ölçüp aynı bölmeyi yap.

## Kendi hesabınla

Başabaşı bulmak için iki tarafı ikişer boyda ölçmek yeter. Kartın 1 milyon ve 1.000 satırdaki süreleri arasındaki farkı 999.000'e bölersen satır süresini, 1.000 satırlık süreden bin satır süresini çıkarırsan sabit bedeli bulursun. Aşağıdaki program bunu kolay ve on iki aylık hesap için yapıyor, başabaşı tahmin ediyor, sonra tahminin dörtte birinde ve dört katında iki tarafı yarıştırıp kendini sınıyor. Ekran kartın yoksa açılıştaki 50 µs ve 3 ns ile yalnız hesabı yapar, sınama yapmaz. .NET 10 SDK ile, boş bir klasöre `kart.cs` adıyla kaydet; ilk çalıştırma ILGPU paketini nuget.org'dan indirir.

```csharp
#:package ILGPU@1.5.3
#:property PublishAot=false
#:property TieredCompilation=false
#:property Optimize=true
// Değiştireceğin yerler: en altta Satir ve Hesap, aşağıda girdi'yi dolduran satır. Hesap sayı alır, sayı döndürür; dosyaya, ağa, veritabanına dokunmaz.
using System.Diagnostics;
using ILGPU;
using ILGPU.Runtime;
using ILGPU.Runtime.Cuda;
using ILGPU.Runtime.OpenCL;

const int Az = 1_000, Cok = 1_000_000;
var girdi = new Satir[Cok]; var sonuc = new float[Cok];
var r = new Random(26);
for (int i = 0; i < Cok; i++)
    girdi[i] = new Satir { Tutar = 100 + r.NextSingle() * 900, Oran = 0.01f + r.NextSingle() * 0.03f };

using var ctx = Context.Create(b => b.Cuda().OpenCL());
var aygit = ctx.Devices.FirstOrDefault(d => d.AcceleratorType == AcceleratorType.Cuda) ?? ctx.Devices.FirstOrDefault();
using var kart = aygit?.CreateAccelerator(ctx);
var kod = kart?.LoadAutoGroupedStreamKernel<Index1D, ArrayView<Satir>, ArrayView<float>, int>(KartKodu);
using var kg = kart?.Allocate1D<Satir>(Cok); using var ks = kart?.Allocate1D<float>(Cok);

foreach (int ay in new[] { 1, 12 })
{
    double c1 = Sure(() => Islemci(Az, ay)), c = (Sure(() => Islemci(Cok, ay)) - c1) / (Cok - Az) * 1000;
    double sabit = 50, g = 3;                       // kart yoksa yazıdaki sayılar
    if (kart != null)
    {
        double k1 = Sure(() => Gonder(Az, ay));
        g = (Sure(() => Gonder(Cok, ay)) - k1) / (Cok - Az) * 1000; sabit = k1 - g * Az / 1000;
    }
    Console.WriteLine($"\n{ay} ay | {kart?.Name ?? "kart yok, örnek sayılar"}");
    Console.WriteLine($"  işlemci {c:F2} ns/satır | kart sabit {sabit:F0} µs, {g:F2} ns/satır");
    double n = c > g ? sabit * 1000 / (c - g) : double.PositiveInfinity;
    Console.WriteLine(c > g ? $"  tahmin: başabaş {n:N0} satır" : "  tahmin: başabaş yok");
    if (kart == null) continue;
    foreach (int m in new[] { (int)Math.Min(Cok, n / 4), (int)Math.Min(Cok, n * 4) }.Distinct())
        Console.WriteLine($"  sınama {m,9:N0} satır: işlemci {Sure(() => Islemci(m, ay)):F0} µs, kart {Sure(() => Gonder(m, ay)):F0} µs");
    Console.WriteLine($"  20 ms boş kalmış kart, {Az:N0} satır: {Sure(() => Gonder(Az, ay), 20):F0} µs");
}
void Islemci(int n, int ay) { for (int i = 0; i < n; i++) sonuc[i] = Is.Hesap(girdi[i], ay); }
// Bütün çekirdekler için üstteki satırın yerine koy:
// void Islemci(int n, int ay) => Parallel.ForEach(System.Collections.Concurrent.Partitioner.Create(0, n),
//     p => { for (int i = p.Item1; i < p.Item2; i++) sonuc[i] = Is.Hesap(girdi[i], ay); });
void Gonder(int n, int ay)
{
    kg!.View.SubView(0, n).CopyFromCPU(ref girdi[0], n);
    kod!(n, kg.View.SubView(0, n), ks!.View.SubView(0, n), ay);
    ks.View.SubView(0, n).CopyToCPU(ref sonuc[0], n);   // sonuç gelene kadar bekler
}
static void KartKodu(Index1D i, ArrayView<Satir> g, ArrayView<float> s, int ay) => s[i] = Is.Hesap(g[i], ay);
static double Sure(Action a, int bekle = 0)          // 51 koşunun ortancası, µs
{
    var t = new double[51];
    for (int k = -10; k < t.Length; k++)
    {
        if (bekle > 0) Thread.Sleep(bekle);
        long b = Stopwatch.GetTimestamp(); a();
        if (k >= 0) t[k] = Stopwatch.GetElapsedTime(b).TotalMicroseconds;
    }
    Array.Sort(t); return t[25];
}
public struct Satir { public float Tutar, Oran; public int Urun; }
public static class Is
{
    public static float Hesap(Satir s, int ay)
    {
        float kalan = s.Tutar;
        for (int a = 0; a < ay; a++) kalan = kalan * (1 + s.Oran) - s.Tutar * 0.02f;
        return kalan;
    }
}
```

1. Çalıştırmadan önce kartın satır süresini kâğıtta tahmin et. Örnekte 16 bayt 3 ns tutuyordu. Kendi satırının gidiş ve dönüşteki toplam baytını 3 / 16 ile çarp; 64 bayt gidip 16 bayt dönen satır 15 ns eder. İşlemcin bir satırı bundan çabuk bitiriyorsa başabaş çıkmasını bekleme. Karttaki hesap da uzun sürüyorsa bu tahmin iyimser kalır.
2. Programı olduğu gibi, `dotnet run kart.cs` ile üç kez çalıştır; makinede ağır başka iş olmasın. Kolay hesapta iki satır süresi birbirine yakın çıkarsa programın ne "yok" demesine ne de bastığı büyük başabaşa güven; sınama satırlarında kimin önde bitirdiğine bak. Makine doluyken bir koşumuzda işlemci 3,32, kart 3,69 ns çıktı; program "yok" dedi, ama 1 milyon satırda kart az farkla önde bitirdi. On iki aylık hesabın başabaşı koşudan koşuya 3.346 ile 10.811 arasında gezdi. Yine de her koşuda, tahminin dörtte birinde işlemci, dört katında kart öndeydi. Belleğini işlemciyle paylaşan tümleşik kartları denemedik.
3. `Satir`'ın alanlarını, `girdi`'yi dolduran satırı ve `Hesap`'ın içini kendi hesabınla değiştir. `Hesap` sayı alıp sayı döndürmeli; veritabanına, dosyaya ya da ağa dokunan bölümü dışarıda bırak. `Satir`'a yalnız sayı alanları koy, metin ve liste karta gitmez. `decimal` de kartta çalışmıyor. Para hesabını `double` ile yapacaksan programdaki bütün `float`'ları `double` yap ve sonucu eski kodunkiyle karşılaştır. `Math.Pow` gibi çağrılar kullanıyorsan başa `#:package ILGPU.Algorithms@1.5.3` ve `using ILGPU.Algorithms;` satırlarını, `Context.Create` zincirinin sonuna `.EnableAlgorithms()` ekle. Ölçüm `Hesap`'ı her satır için yüzlerce kez yinelediğinden içine yazan ya da gönderen bir iş koyma. `Optimize=true` satırı kalsın; o olmadan bizim kolay hesap 4.660 satırlık bir başabaş gösterdi.
4. Çıkan başabaşın yanına servisinden iki bilgi yaz: bir anda elinde gerçekten kaç satır hazır oluyor, kart iki gönderim arasında ne kadar boş kalıyor. Program, 20 ms boş bırakılmış kartın 1.000 satırlık süresini son satırda gösterir. Kart seyrek iş alacaksa bu süreden bin satır süresini düş, kalanı sabit bedel yerine koyup başabaşı yeniden hesapla. Hazır satır başabaşın altında kalıyorsa işlemcide kal. Kart önde çıkarsa işlemciye ikinci bir şans ver: `Islemci`'nin yerine altındaki yorumda duran hâlini koyup döngüyü bütün çekirdeklere dağıt, yeniden ölç. Kart yine öndeyse kodu ona taşımadan önce vektör komutlarını da dene; o iş yarım saatten uzun sürer.

Hesabı projeden kolay ayırabiliyorsan gerisi yarım saate sığar.

Diyelim aradığın işi buldun: satırlar kartın belleğinde hazır duruyor, hepsi aynı yoldan yürüyor. Uygun işi verdin, kart kazandı; ama söz verilen hızın yanına yaklaşamadı. Onu ne tutuyor?

## Kaynakça

- Lee, V. W., Kim, C., Chhugani, J. ve ark. (2010). *Debunking the 100X GPU vs. CPU Myth: An Evaluation of Throughput Computing on CPU and GPU*. ISCA '10. Karşılaştırılanlar NVIDIA GTX280 ile Intel Core i7-960; yazarlar Intel'den. [doi:10.1145/1815961.1816021](https://doi.org/10.1145/1815961.1816021).
- NVIDIA (2026a). *CUDA C++ Best Practices Guide*, sürüm 13.5, "Differences between Host and Device" ve "Branching and Divergence". 3 Aralık 2026. [Bağlantı](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/).
- NVIDIA (2026b). *CUDA Programming Guide*, "Advanced Kernel Programming". 31 Ekim 2026. [Bağlantı](https://docs.nvidia.com/cuda/cuda-programming-guide/03-advanced/advanced-kernel-programming.html).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek), NVIDIA RTX 3050 Laptop (sürücü 512.89), Windows 11 (10.0.26200), .NET 10.0.13, SDK 10.0.402, ILGPU 1.5.3. Satır 12 bayt gidiyor, 4 bayt dönüyor; kart belleği baştan ayrıldı. Satır sayısı, taşımasız hesap payı ve dallanma aynı koşudan (`kos.ps1`): 50.000 satıra kadar 301, 1.048.576 ve 4.194.304 satırda 21 tekrar; dallanmada 1.048.576 satır, işlemci 21, kart 201 tekrar; işlemci yükü önce %6, sırada %20. Boş bırakılan kart (41 tekrar) ve vektör komutları (101 tekrar, veri sütun sütun dizildi) ayrı bir programdan; yük önce %100, sonra %21. Başabaşın gezdiği aralık `kart.cs` programının on sekiz koşusundan; çoğunda makine doluydu. Karttaki 8 µs, veri kartın üzerindeyken 100 satırlık tek başlatmanın süresi (301 tekrar). Açılıştaki süreler kurgudur, bu ölçümlere yakın seçildi.
