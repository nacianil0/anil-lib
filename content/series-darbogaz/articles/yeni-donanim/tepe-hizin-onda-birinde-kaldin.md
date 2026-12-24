---
article_id: article_32adf69f-a765-4f32-894f-a7a4ff8ea4c3
title: "Tepe Hızın Onda Birinde Kaldın: Daha Hızlı Çip İşe Yarar mı?"
slug: tepe-hizin-onda-birinde-kaldin
category: yeni-donanim
level: intermediate
reading_order: 27
summary: "Program, sunucunun belgesinde yazan hızın onda birinde çalışıyor. Satıcı iki kat hızlı bir işlemci öneriyor. Yeni süreyi, makineyi görmeden kâğıt üzerinde bulabilir misin?"
tags:
  - performans
  - islemci
  - kapasite
  - kaba-hesap
content_hash: sha256:9ecf68ca1d38a59c5de3131d1a9b0f387872d3536b0c9549709af36c443f8abe
classification_version: 1
classification_batch: 9
---
## Belgedeki hız ve kronometre

Talep tahmini ekibinin programı 40 GB satış geçmişini bellekte tutuyor ve onu 30 senaryonun her biri için baştan sona okuyor. Geçmişte 10 milyar sayı var, her biri 4 bayt. Program her sayıyı, senaryonun o haftaya verdiği ağırlıkla çarpıp ürünün tahminine ekliyor; sayı başına bir çarpma, bir toplama. Ağırlıklar ile tahminler verinin yanında yok denecek kadar az yer tutuyor. Bütün çekirdekler çalışıyor ve hesap 60 saniye sürüyor.

Sunucunun belgesinde, bu boydaki sayılar için saniyede 100 milyar işlem yazıyor. Program 10 milyarda kalmış. Ekip bellekten işlemciye veri taşıyan yolun hızını, yani bellek bant genişliğini de ayrıca ölçmüş: bütün çekirdekler hesap yapmadan yalnız okuyunca saniyede 20 GB geliyor.

Satıcı aynı ana karta takılan, tepe hızı iki kat bir işlemci öneriyor: belgesinde saniyede 200 milyar işlem yazıyor. Önbelleğin boyu, bellek modülleri ve yolun ölçülen hızı aynı kalacak, programa da dokunulmayacak. Teklif imzaya gitmeden sana soruyorlar: yeni işlemciyle hesap kaç saniyede biter?

Ekip bu sayıda anlaşamıyor. Belgedeki hız iki katına çıktığı için 30 saniye bekleyen de var, 60 saniyenin yalnız bir bölümü hesap olduğundan sürenin 30 ile 60 arasında bir yerde kalacağını söyleyen de. Bir başkası, program bugün de belgedeki hıza çıkamadığı için sürenin yerinde sayacağını düşünüyor.

## Bir geçişin hesabı

Yine 60 saniyede biter.

Tek bir senaryoyu al. 40 GB bellekten gelecek; yol saniyede 20 GB taşıdığından bu 2 saniye sürer. Bu arada 10 milyar sayının her biriyle iki işlem yapılacak, toplam 20 milyar; saniyede 100 milyarla 0,2 saniye eder. İki iş üst üste biner, çünkü veri sırayla okunuyor ve işlemci eldeki parçayı hesaplarken sıradaki parça yola çıkmış oluyor. Geçişi uzun süren iş bitirir:

```text
         taşıma         hesap             geçiş
bugün    40/20 = 2 s    20/100 = 0,2 s    2 s
yeni     40/20 = 2 s    20/200 = 0,1 s    2 s
```

Yeni işlemci 0,2 saniyeyi 0,1'e indirir, veri yine 2 saniyede gelir; otuz geçiş 60 saniye eder. Yolun dolu olduğu açılıştaki sayılardan da çıkıyor: 60 saniyede 1.200 GB okuyan program saniyede 20 GB çekiyor, yolun ölçülen hızı da bu. Çekirdekler bu sırada boş görünmez. İşletim sistemi, bellekten veri bekleyen iş parçacığını da çalışıyor sayar (Gregg, 2017); izleme ekranında işlemci dolu durur.

30 saniye, onda birde kalmayı programın değişmeyen bir özelliği sayınca çıkıyor. O pay iki sürenin oranı: 0,2 saniyelik hesap, 2 saniyelik geçiş. Belgedeki hız iki katına çıkınca hesap 0,1 saniyeye iner ve pay yirmide bire düşer. Programın kendi hızı saniyede 10 milyar işlemde kalır.

Arada bir sayı, örneğin 57 diyen, hesabın toplam 6 saniye tuttuğunu doğru buluyor ve yarısını siliyor. Taşıma ile hesap uç uca dizilseydi o 3 saniye gerçekten silinirdi. Burada ikisi aynı anda yürüyen iki kol. Sipariş ekranında kargo ücreti beklenirken yan koldaki sorguyu hızlandırmak açılışı öne çekmiyordu; bu programda kısa kol hesap.

Sürenin değişmeyeceğini söyleyen doğru sayıyı buldu, ama gerekçesi yetmiyor. Belgedeki hızın altında kalmak tek başına hızlı işlemcinin yaramayacağını göstermez; burada süreyi yerinde tutan, yolun dolu olması.

## Bayt başına kaç işlem

Geçişi tek tek hesaplamadan da aynı sonuca varabilirsin. Program 1.200 GB okuyup 600 milyar işlem yapıyor, gelen her bayta yarım işlem düşüyor. Bu orana **işlem yoğunluğu** (operational intensity) denir. Yalnız ana bellekten gelen bayt sayılır, önbellekten yeniden okunan sayılmaz (Williams vd., 2009).

Yol saniyede 20 GB getirdiğine göre yoğunluğu 0,5 olan program saniyede en çok 20 × 0,5 = 10 milyar işlem yapar. Yoğunluk 2 olsa bu sınır 40, 5 olsa 100 milyardır. Daha yoğun işlerde yol yetişir, bu kez işlemcinin tepesi aşılamaz. Ulaşılabilecek en yüksek hız ikisinin küçüğüdür. Bunu yoğunluğa karşı çizince önce yükselen, sonra düzleşen bir çizgi çıkar; adı **çatı çizgisi** (roofline).

![Yatay eksen bayt başına işlem, dikey eksen saniyede milyar işlem, ikisi de logaritmik. Yolun izin verdiği eğik kısım iki işlemcide ortak. Düz kısım bugünkü işlemcide 100, yeni işlemcide 200; dirsekler 5 ve 10'da. Program 0,5 işlemde, 10 milyar hızla eğik kısmın üstünde duruyor.](assets/iki-islemci-tek-yol.svg "Şekil 1 — Yeni işlemci çatının yalnız düz kısmını kaldırıyor")

Şekil 1'de bugünkü çatı 5'te düzleşiyor, çünkü 100 / 20 = 5. Dirseğin solunda kalan iş **bellekle sınırlı** (memory-bound), sağında kalan **hesapla sınırlı** (compute-bound) sayılır. Yeni işlemci düz kısmı yukarı kaldırır ve dirseği 10'a iter; eğik kısım yola ait olduğu için yerinde kalır, programın noktası da onunla birlikte. Yoğunluğu 8 olan bir iş ise kazanırdı. Bugün 100 milyara takılıyor, yeni işlemcide yolun izin verdiği 160 milyara çıkar, yani 1,6 kat hızlanır. İki katın tamamı için yoğunluğun en az 10 olması gerekir.

Çatıyı öneren makale aynı soruyu iki gerçek işlemciyle, kâğıt üzerinde soruyor. Opteron X2 ile aynı yuvaya takılan X4'ün bellek kanalları aynı, X4'ün tepesi X2'ninkinin dört katını biraz aşıyor. Dirsek 1,0'dan 4,4'e kayıyor; modele göre yoğunluğu 1'i geçmeyen bir iş X4'e geçince hızlanmaz. Tepenin çok altında kalan kodun kötü yazılmış olması da gerekmiyor. Aynı makalede, çoğu elemanı sıfır olan bir matrisle çarpma yapan ve X4 için elden geçirilmiş bir kod saniyede 4,2 milyar işlemde kalıyor. Makinenin tepesi 74 milyar, kodun yoğunluğu 0,25.

Teklif servisindeki ekran kartının söz verilen hıza yaklaşamaması da buradan okunur. Uygun işte işlemciyi geçmişti, ama satır başına harcadığı 3 nanosaniyenin neredeyse tamamı veriyi götürüp getirmeye gidiyordu. Hesabı iki kat hızlı yapan bir kart o 3 nanosaniyeye neredeyse hiç dokunmaz.

## Dört çekirdek daha

Açılıştaki sayıları hesap kolay olsun diye biz seçtik. Modelin gerçek bir makinede tutup tutmadığına bir dizüstünde baktık. İki işlemcimiz olmadığı için hızlı işlemcinin yerine çekirdek sayısını 4'ten 8'e çıkardık; tepe böyle de yükselir, yol ortak kalır. Döngü 1 GB'lık bir diziyi okuyor, bayt başına kaç işlem yapacağını yarımdan 128'e kadar biz ayarlıyoruz.

![Dizüstünde dokuz yoğunlukta ölçülen hız, iki eksen de logaritmik. 4 ve 8 çekirdeğin noktaları solda üst üste, sağda ayrı duruyor: fark 0,5 işlemde 1,02 kat, 32 işlemde 1,48 kat. 8 çekirdeğin noktaları kesikli çizilen çatısını izliyor.](assets/dort-ve-sekiz-cekirdek.svg "Şekil 2 — Aynı yola dört çekirdek daha eklenince")

Şekil 2'deki her nokta 21 turun ortancası. Yarım işlemde dört çekirdek daha eklemek hızı 1,02 katına çıkardı, 32 işlemde 1,48 katına. İkincisi iki kata varmadı, çünkü bu makinede çekirdekler iki katına çıkınca tepe hızın kendisi de ancak 1,52 katına çıkıyor (nedenini ayrıca ölçmedik). Sekiz çekirdeğin noktaları kesikli çizdiğimiz çatıyı izledi, en çok dirseğin yanında, %14 geride kaldı. Başka işlerle dolu bir makinede yinelediğimizde iki oran da büyüdü; 32 işlemdeki yine daha büyüktü.

Sunucu sayısını artırma hesabında eklenen makineler ortak bir kilitte sıraya giriyor, her yeni makine kilidin tutulduğu süreyi de uzatıyordu; bu yüzden iş hacmi bir sayıdan sonra düşüyordu. Çekirdeklerin paylaştığı yolda böyle bir düşüş görmedik. Yarım işlemde dört çekirdek yolu zaten dolduruyor, eklenen dördüyle hız yerinde kalıyor.

## Ekipten iki öneri

Teklif beklerken masaya iki öneri daha geliyor. İlki sayıları 4 yerine 1 baytta tutmak; doğruluğun buna yettiğini denemişler. İkincisi okuma sırasını değiştirmek. Geçmişi önbelleğe sığan küçük parçalara bölecekler, bir parçayı getirince 30 senaryonun hepsini o parçada hesaplayıp sıradakine geçecekler. Senaryolar birbirinin sonucunu beklemediği için bu mümkün. Toplam işlem sayısı ikisinde de 600 milyar.

Önerileri ayrı ayrı düşün: her birinden sonra süre kaça iner, yeni işlemci hangisinden sonra bir şey kazandırır?

İkisi de yoldan geçen baytı azaltıyor, yani programın noktasını Şekil 1'de sağa götürüyor. 1 bayta inmek sayı başına taşınanı dörtte birine düşürür. Birlikte hesaplamak her sayıyı otuz kez yerine bir kez getirir. Noktanın iki durumda nerede duracağı bu katlardan çıkar.

| Program | Taşıma | Hesap | Süre | Yeni işlemciyle |
|---|---:|---:|---:|---:|
| Bugünkü | 60 s | 6 s | 60 s | 60 s |
| 1 baytlık sayılar | 15 s | 6 s | 15 s | 15 s |
| 30 senaryo birlikte | 2 s | 6 s | 6 s | 3 s |

1 baytlık sayılar süreyi dörtte bire indirir, ama işlemciye yer açmaz. Yoldan 1.200 yerine 300 GB geçer, yoğunluk 2'ye çıkar ve 5'teki dirseğin solunda kalır. Senaryolar birlikte yürüyünce geçmiş yoldan bir kez geçer: 40 GB, 2 saniye. 600 milyar işlem bayt başına 15 eder, bu da iki dirseğin sağında. Süreyi artık 6 saniyelik hesap belirlediği için iki kat hızlı işlemci onu 3 saniyeye indirir. Önce okuma sırasını değiştirirsin; 60 saniye, bir şey satın almadan 6'ya iner. Kalan 3 saniyelik kazanç teklifin fiyatına değiyorsa işlemciyi o zaman alırsın.

Tablodakiler en iyi durumun süreleri. Çatı üst sınır verir; hesabın 6 saniyede bitmesi için kodun belgedeki tepeye gerçekten çıkması gerekir. Tepeyi 1 baytlık sayılarda da 100 milyar saydık. Daha yüksek olsa dirsek sağa kayar, 15 saniye değişmezdi; onu taşıma belirliyor.

Okuma sırasını yine dizüstünde denedik. 1 GB'lık dizide sekiz hesap ayrı ayrı 287 ms, 256 KB'lık parçalarda birlikte 38 ms sürdü (21 turun ortancaları); sonuçlar bit bit aynıydı. Sekiz geçiş bire indiği için kazanç sekiz kata yaklaştı. Bu hesabın yoğunluğu birleşince bile 4'tü, sekiz çekirdeğin dirseği ise 19 dolayındaydı. Bellekle sınırlı kalan iş de taşıdığı bayt azalınca hızlanıyor.

Önerileri saniyedeki işlemle değil, süreyle karşılaştır. Bugünkü programa geçiş başına 20 yerine 200 milyar işlem yaptırırsan yoğunluk 5'e, hız 100 milyara çıkar, geçiş yine 2 saniye sürer. Eklenen işlemler sonuca bir şey katmıyorsa kazanç da yoktur.

## Teklife bakarken

Kendi programında işlemleri saymak zor olabilir. Daha kolay bir sayı var: programın bugün bellekten saniyede kaç bayt çektiği. Aynı program yeni makinede de aynı baytları taşır, iki kat hızlanacaksa saniyede iki kat veri çekmesi gerekir. Yeni makinedeki yolu bugünkü akışa bölünce çıkan oran bu yüzden kazancın bir tavanıdır: yol akışın 1,5 katını taşıyabiliyorsa program en çok 1,5 kat hızlanır. Öteki tavan işlemcinin kendi hız katı. Küçük olan geçerlidir.

Açılışta akış da yol da saniyede 20 GB; oran 1, kazanç yok. Satıcı aynı işlemciyi 1,5 kat hızlı bellekle getirirse yol 30 GB'a çıkar ve teklif değişir. Hesap 40 saniyede biter, 1,5 kat kazanırsın; bunu bellek getirir, işlemcinin iki katı yine görünmez. Senaryolar birlikte yürürken 6 saniyede 40 GB akar, saniyede 6,7 GB. Yol bunun üç katını taşıdığı için sınırı işlemcinin kendi iki katı koyar. Yeni işlemcinin önbelleği de büyüyorsa taşınan bayt azalabilir, akışı yeniden hesaplarsın. 40 GB'ı baştan sona dolaşan bu programda birkaç on megabaytlık önbelleği ikiye katlamak bir şey değiştirmez.

İki sayı da yalnız tavanı söyler. Yolda boş yer görünce hızlı işlemcinin işe yarayacağını henüz bilmiyorsun. Dizüstünde, iki ayrı denemede, tek iş parçacıklı birer döngü koştuk. İlki `for` ile yazılmış düz bir `float` toplamasıydı ve yolun %8'ini kullandı; derleyici bu döngüyü vektör komutlarına çevirmemişti, sayılar birer birer toplanıyordu. İkincisi bir zinciri izliyordu. Dağınık bir bağlı listede olduğu gibi, sıradaki adres bir önceki okumanın getirdiği verinin içinde yazılıydı; o da yolun yaklaşık %1'ini kullandı. İkisi de tepe hızın çok altında ve ikisinde de yol boş.

Aynı kodu önbelleğe sığan küçük bir veriyle koşunca ayrılıyorlar. Düz toplama hızlanmadı; onu tutan kendi komutlarıydı. Zincir otuz kat kadar hızlandı (makine doluydu, sayıyı kabaca al); onu tutan, her adımda gelmesini beklediği veriydi. Hızlı çekirdek düz toplamaya yarar, yine de önce döngüyü vektör komutlarıyla yazıp çekirdeklere bölersin, bunun için teklif gerekmez. Zincirde beklemeyi hızlı çekirdek kısaltmaz. Birbirinden bağımsız zincirler varsa onları boş çekirdeklere dağıtırsın, yoksa veriyi yan yana dizip sırayla okursun.

## Kendi hesabınla

Aşağıdaki program önce makinenin iki sınırını ölçer, sonra dört döngünün çatıdan okunan hızını ölçülenle yan yana basar. .NET 10 SDK ile, boş bir klasörde `cati.cs` adıyla kaydet, `dotnet run cati.cs` ile çalıştır. On saniye kadar sürer, 512 MB bellek kullanır ve bütün fiziksel çekirdekleri doldurur; üretim sunucusunda çalıştırma. Önce yoğunlukları elinle say: k çarp-toplada sayı başına 2k işlem ve 4 bayt, düz toplamada 1 işlem ve 4 bayt var.

```csharp
#:property Optimize=true
#:property PublishAot=false
// dotnet run cati.cs    512 MB bellek ve fiziksel çekirdek sayısı kadar iş parçacığı kullanır.
using System.Diagnostics;
using System.Numerics;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;

const int Buyuk = 1 << 27, Parca = 1 << 16;   // float sayısı: 512 MB ve 256 KB
int cekirdek = Math.Max(2, Environment.ProcessorCount / 2);
var dizi = new float[Buyuk];
Array.Fill(dizi, 1.25f);

// Makinenin iki sınırı
double yol = Olc(cekirdek, true, Oku), tepe = Olc(cekirdek, false, s => Hesapla(s, 64)) * 32;
Console.WriteLine($"{cekirdek} iş parçacığı: yol {yol:F0} GB/s, tepe {tepe:F0} milyar işlem/s, dirsek {tepe / yol:F1}\n");
Console.WriteLine("döngü            işlem/bayt  tahmin  ölçülen  yol dolu  küçük veride");
foreach (int k in new[] { 1, 8, 64 }) Yaz($"{k,2} çarp-topla", k / 2.0, cekirdek, s => Hesapla(s, k));
Yaz("düz for, 1 işp.", 0.25, 1, DuzTopla);

void Yaz(string ad, double y, int isp, Func<ReadOnlySpan<float>, float> f)
{
    double b = Olc(isp, true, f);
    Console.WriteLine($"{ad,-16} {y,10} {Math.Min(tepe, yol * y),7:F1} {b * y,8:F1} {b / yol,9:P0} {Olc(isp, false, f) * y,13:F1}");
}

// Saniyede okunan GB; beş koşunun ortancası
double Olc(int isp, bool bellekten, Func<ReadOnlySpan<float>, float> f)
{
    var h = new double[5];
    for (int t = 0; t < 5; t++)
    {
        long parca = 0, sira = 0, bas = Stopwatch.GetTimestamp();
        var ts = Enumerable.Range(0, isp).Select(w => new Thread(() =>
        {
            float cop = 0; long n = 0;
            while (Stopwatch.GetElapsedTime(bas).TotalMilliseconds < 150)
            {
                long p = bellekten ? Interlocked.Increment(ref sira) % (Buyuk / Parca) : w;
                cop += f(dizi.AsSpan((int)p * Parca, Parca)); n++;
            }
            Interlocked.Add(ref parca, n); GC.KeepAlive(cop);
        })).ToArray();
        foreach (var x in ts) x.Start();
        foreach (var x in ts) x.Join();
        h[t] = parca * (Parca * 4.0) / Stopwatch.GetElapsedTime(bas).TotalSeconds / 1e9;
    }
    Array.Sort(h); return h[2];
}

[MethodImpl(MethodImplOptions.AggressiveOptimization)]
static float Oku(ReadOnlySpan<float> s)
{
    Vector<int> a = default, b = default;
    var v = MemoryMarshal.Cast<float, Vector<int>>(s);
    for (int i = 0; i + 1 < v.Length; i += 2) { a ^= v[i]; b ^= v[i + 1]; }
    return Vector.Sum(a ^ b) & 1;
}

[MethodImpl(MethodImplOptions.AggressiveOptimization)]
static float Hesapla(ReadOnlySpan<float> s, int k)   // sayı başına k çarpma, k toplama
{
    Vector<float> c = new(0.5f), a0 = default, a1 = a0, a2 = a0, a3 = a0, a4 = a0, a5 = a0, a6 = a0, a7 = a0;
    var v = MemoryMarshal.Cast<float, Vector<float>>(s);
    for (int i = 0; i + 7 < v.Length; i += 8)
    {
        var x = v.Slice(i, 8);
        Vector<float> x0 = x[0], x1 = x[1], x2 = x[2], x3 = x[3], x4 = x[4], x5 = x[5], x6 = x[6], x7 = x[7];
        for (int j = 0; j < k; j++)
        {
            a0 = Vector.FusedMultiplyAdd(a0, c, x0); a1 = Vector.FusedMultiplyAdd(a1, c, x1); a2 = Vector.FusedMultiplyAdd(a2, c, x2); a3 = Vector.FusedMultiplyAdd(a3, c, x3);
            a4 = Vector.FusedMultiplyAdd(a4, c, x4); a5 = Vector.FusedMultiplyAdd(a5, c, x5); a6 = Vector.FusedMultiplyAdd(a6, c, x6); a7 = Vector.FusedMultiplyAdd(a7, c, x7);
        }
    }
    return Vector.Sum(a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7);
}

[MethodImpl(MethodImplOptions.AggressiveOptimization)]
static float DuzTopla(ReadOnlySpan<float> s)
{
    float t = 0;
    for (int i = 0; i < s.Length; i++) t += s[i];
    return t;
}
```

Bizde bu program, makine başka işlerle doluyken koştu; dirsek bu yüzden 19 değil 14,9 çıktı. Solunda kalan 1 ve 8 çarp-topla küçük veride hızlandı, çünkü orada veri yoldan gelmiyor. Sağındaki 64 çarp-topla az değişti. Düz toplama da solda, ama hızlanmadı; onu kendi komutları tutuyor. Makinede başka iş varsa sayılar iki yana da oynar: "yol dolu" %100'ü aşabilir, ölçülen hız tahminin epey altında kalabilir. O zaman makine boşken yinele. Tepe, bu kodun çıkabildiği tepedir; belgedekinden düşük olabilir. Program çekirdek başına iki mantıksal işlemci varsayıyor. Senin makinende bir taneyse `/ 2` bölümünü sil.

Sonra kendi işindeki bir hesaba geç. Hesap projeden ayrı çalışabiliyorsa yarım saat yeter.

1. Bellekteki büyük bir diziyi ya da listeyi baştan sona gezen bir hesap seç. Veritabanından okuyan, yazan ya da ileti gönderen bölümü dışarıda bırak. Veriyi bir kez belleğe al, yalnız hesabın süresini ölç. Hesap birkaç iş parçacığına bölünüyorsa öyle bırak, sonraki adımda hepsinin baytını toplarsın.
2. Bellekten gelen baytı say. Sınıf nesnelerinde okuduğun alanın boyu yetmez, onunla birlikte gelen önbellek satırının tamamını sayarsın: 64 baytlık nesnelerin 4 baytını okuyan döngü saniyede 1,25 GB kullanıyor görünürken yoldan 20 GB geçiyor olabilir. Nesne başına 64 bayttan başla, okuduğun alanlar başka satırlara ya da başka nesnelere yayılıyorsa her biri için 64 bayt daha ekle. Nesneler 64 bayttan küçükse ve bellekte art arda duruyorsa bu sayı fazla çıkar; o zaman nesnenin kendi boyunu say. Yazdığın satırı çoğunlukla iki kez say; önce okunur, sonra geri yazılır.
3. Baytı süreye böl, `cati.cs`'in ölçtüğü yolu bu akışa böl. Örneğin 10 milyon nesneyi 80 ms'de gezen bir hesap 0,64 GB taşır, akışı saniyede 8 GB'dır; yol 32 GB ise oran 4 çıkar. Aynı bellekle daha hızlı işlemci ya da daha çok çekirdek en çok bu kadar kazandırır. Oran 1'in belirgin altındaysa fazla bayt saymışsındır, büyük olasılıkla önbellekten geleni de.
4. Oran istediğin hızlanmadan küçükse taşınan baytı azalt: daha küçük tür, gereken alanı ayrı bir dizide tutmak, birkaç hesabı aynı geçişte yapmak.
5. Oran istediğin hızlanmadan büyükse aynı hesabı verinin önbelleğe sığan bir parçasında, toplam kayıt sayısı aynı kalana kadar yinele. İş parçacığı başına 256 KB al, 64 baytlık nesneden 4.000 kadar eder. Süre %20'den az kısalırsa sınır kodda ya da işlemcidedir; bu eşiği biz seçtik. Daha çok kısalırsa bellek bekleniyordur. O zaman önce işi boş çekirdeklere böl, çünkü sırayla okuyan tek iş parçacığı da yolu doldurmaya yetmeyebilir. Yetmezse veriyi sırayla okunacak biçimde diz.

Talep tahmini programında 60 saniyenin tamamını taşıma doldurdu, hesap onun içinde 6 saniye tuttu; süre olarak hesap ucuz, taşıma pahalıydı. Makine bu 60 saniye boyunca elektrik de harcıyor. Faturada da pahalı olan taşıma mı?

## Kaynakça

- Gregg, B. (2017). *CPU Utilization is Wrong*. 9 Mayıs 2017. [Bağlantı](https://www.brendangregg.com/blog/2017-05-09/cpu-utilization-is-wrong.html).
- Williams, S., Waterman, A. & Patterson, D. (2009). *Roofline: An Insightful Visual Performance Model for Multicore Architectures*. Communications of the ACM 52(4), s. 65-76. [doi:10.1145/1498765.1498785](https://doi.org/10.1145/1498765.1498785). Okunan yazar kopyası: [PDF](https://www.osti.gov/servlets/purl/1407078).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci, 24 MB L3), 2 × 16 GB 2400 MT/s bellek, Windows 11 Enterprise 10.0.26200, .NET SDK 10.0.402. Çekirdek ve parça denemeleri: `cati.exe <deneme> 21 200`; 21 tur, seçenekler dönüşümlü, iş parçacıkları ayrı çekirdeklere sabit, 256 bit vektör. Çekirdek denemesinde bir örnek 200 ms sürdü, makinenin yükü başta %14, sonda %23; parça denemesinde %2 ve %20. Sekiz çekirdekte yol saniyede 32,5 GB, tepe 613 milyar işlem. Dolu makinedeki kısa tekrarda yük %57-88, iki oran 1,18 ve 1,74. Zincir: ayrı program; 256 MB, 64 baytlık düğümler, dokuz tur, 120 ms, yük %55-94. Düz toplama ve "Kendi hesabınla" bölümündeki koşu: `dotnet run cati.cs`, beş koşunun ortancası, makine başka işlerle doluydu. Gerçek bir işlemci değişimi ve 1 baytlık sayılar denenmedi.
