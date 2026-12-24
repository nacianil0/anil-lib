---
article_id: article_94eba351-9920-4578-86f0-c44467c56b11
title: "İşlem Sayısı Aynı, Süre Aynı mı?"
slug: islem-sayisi-ayni-sure-ayni-mi
category: verinin-yeri
level: intermediate
reading_order: 6
summary: "İki döngü aynı on milyon sayıyı topluyor, biri diziden, öteki bağlı listeden. Gözden geçirmedeki yorum kısa: ikisi de O(n), fark etmez. Profil çıktısını açmadan iki sürenin oranını söyleyebilir misin?"
tags:
  - performans
  - veri-yapilari
  - dizi
  - bagli-liste
content_hash: sha256:9233201b6ea7497cd88adaafe2f47a26cb4551eec9d048e09e8469dacf2c0e0a
classification_version: 1
classification_batch: 4
---
## Gözden geçirmedeki yorum

Bir servis on milyon işlem puanını bellekte tutuyor ve rapor her istendiğinde toplamlarını alıyor. Puanlar bir `LinkedList<int>` içinde, 480 MB yer kaplıyor. Liste haftalardır eklene çıkarıla büyüdüğü için art arda gelen düğümler belleğin ilgisiz yerlerine düşmüş. Bir ekip arkadaşın aynı puanları 40 MB'lık bir `int[]` içinde tutan ikinci bir sürüm yazdı. Değişikliğin altında şu yorum duruyor: "İki döngü de O(n), ikisi de on milyon toplama yapıyor. Süre için uğraşmaya değmez."

İki döngü de tek iş parçacığında çalışıyor ve veriyi baştan sona bir kez geziyor. İşlemci saniyede birkaç milyar basit işlem yapıyor, içindeki en büyük önbellek 24 MB; önbellekte olmayan bir veri ana bellekten yaklaşık 100 nanosaniyede geliyor. Profil çıktısını açmadan söyle, iki süre arasında kaç kat fark çıkar? Yok denecek kadar az mı, 2 mi, 20 mi, 200 mü?

Yorum haklıysa süreler birbirine yakın çıkar; iki veri de önbelleğe sığmadığına göre her sayı zaten ana bellekten gelecek. Liste döngüsü toplamanın yanında bir de sonraki düğüme geçiyor, bu da 2 katı akla getiriyor. Taşınan baytlar ise on iki kat ayrılıyor, 480'e 40 MB; 20 diyen buna dayanabilir. 200 için bunların dışında bir neden gerekir.

## On milyon toplama

Fark 200 kata yakın, uzun süren de liste: hesapta dizi 5 milisaniyede, liste 1 saniyede toplanıyor. Cevap, açılışta yazmayan bir bilgiye, verinin ana bellekten işlemciye nasıl taşındığına dayanıyor.

Günde on milyon kaydın kaç sunucu isteyeceğini bulurken kayıt sayısını birim maliyetle, yani bir kaydın harcadığı süreyle çarpmıştın. Buradaki iki döngüde ilk çarpan aynı, on milyon; ayrılan, birim maliyet. Saniyede birkaç milyar işlem yapan bu işlemcide toplamanın kendisine yarım nanosaniye verelim. Kalan süre, toplanacak sayının gelmesini beklemekle geçer.

Ana bellekten dört baytlık bir `int` istediğinde yalnız o dört bayt gelmez. Bugünkü x86 işlemcilerinde bellek 64 baytlık parçalar hâlinde taşınır (Intel, 2026) ve bu parçaya **önbellek satırı** (cache line) denir. Dizide sayılar yan yana durduğundan bir satır on altısını birden getirir; ana belleğe tek gidiş dönüş, buna sefer diyelim, on altı toplamaya yeter. İki süreyi birbirine yakın bekleyen, dizideki her sayıya da ayrı bir sefer saymıştı. Listede her düğüm, sayının yanında komşu düğümlerin adreslerini ve .NET'in kendi kayıtlarını tutar, 48 bayt kaplar. Gelen satırda döngünün işine yarayan tek bir sayı ile sonraki düğümün adresi vardır.

![Bellekten gelen 64 baytlık parçalar. Dizide parçanın içinde yan yana 16 sayı var. Dağınık listede 48 baytlık düğümün içinde 1 sayı ve sonraki düğümün adresi var; adresten çıkan ok, belleğin başka bir yerindeki ikinci düğüme gidiyor.](assets/gelen-64-bayt.svg "Şekil 1 — Gelen 64 baytın içi")

Şekil 1'deki paylaşımla dizide sayı başına 100 / 16 + 0,5 = 6,75 ns, listede 100 + 0,5 = 100,5 ns düşer. Oran 15 dolayındadır; hesabı burada bırakan 20 der. Dizinin bu kazancı, bir yeri okuyan döngünün az sonra yanını da okumasına dayanıyor; bu özelliğe **uzamsal yerellik** (spatial locality) denir.

Dizi, sayı başına düşen o 100 / 16 = 6,25 nanosaniyeyi de beklemez. Döngü birkaç satırı sırayla okuyunca işlemci devamını kestirir ve sıradaki satırları, döngü istemeden yola çıkarır (Intel, 2026). Buna **ön getirme** (prefetching) denir. Her sefer yine 100 ns sürer. Bir satırın on altı toplaması 8 ns tutar; 100 / 8, yani on üç kadar satır aynı anda yoldaysa bekleme bütünüyle önceki sayılar toplanırken geçer. Geriye sayı başına toplamanın yarım nanosaniyesi kalır ve on milyon sayı 5 milisaniyede biter.

Liste bundan yararlanamaz. Düğümler dağınık olduğundan adreslerinde işlemcinin kestirebileceği bir düzen yok (Drepper, 2007). Sıradaki adres de henüz gelmemiş satırın içinde yazılı (Luk ve Mowry, 1996), bu yüzden bir sefer bitmeden sonraki başlayamaz. Veritabanına 430 sorguyu tek tek gönderen, her seferinde yanıtı bekleyen bir sipariş sayfası da böyle bekler. On milyon sefer uç uca dizilince 10.000.000 × 100,5 ns, yaklaşık 1 saniye eder; 100,5 / 0,5 = 201.

![Aynı 400 nanosaniyede iki döngü. Dizide seferler üst üste biniyor, toplama hiç durmuyor ve 800 sayı toplanıyor; her beşinci sefer çizili. Dağınık listede dört sefer uç uca diziliyor ve 4 sayı toplanıyor.](assets/dort-yuz-nanosaniye.svg "Şekil 2 — Aynı 400 nanosaniye")

Şekil 2'deki iki döngü için de O(n) doğru, toplama sayısı da yorumdaki gibi aynı. O(n), adım sayısının öğe sayısıyla orantılı büyüdüğünü söyler; bir adımın kaç nanosaniye tuttuğu orada yazmaz.

Denememizde dizi sayı başına 0,48, dağınık liste 140 ns sürdü (21 turun ortancası). Dizinin süresine 6,25 nanosaniyelik bir bekleme sığmaz; satırlar gerçekten üst üste yoldaymış. Her turda iki süreyi birbirine böldük; oranların ortancası 299, en küçüğü 238, en büyüğü 372. Başka bir makinede bu sayılar değişir, o yüzden farkı yüzlerce kat diye anacağız. Düğümleri bütünüyle karıştırmıştık; gerçek bir liste daha az dağılmışsa oran da küçülür. Ölçülen 140, hesaptaki 100,5'in üstünde. Düğümlerin bir bölümü iki satıra yayılıyor; veri bu kadar geniş bir alana dağılınca işlemci, adreslerin bellekteki gerçek yerini bulmak için de bekleyebiliyor (Drepper, 2007). İkisinin payını ölçmedik.

Listenin döngüsü sayı başına 12, dizininki 5 komut çalıştırıyor; fark buradan da gelebilirdi. Ayırmak için aynı denemede, düğümleri art arda oluşturulmuş ikinci bir listeyi aynı metotla gezdik. .NET art arda oluşturulan nesneleri yan yana koyar (Microsoft, 2025a), adresler böylece düzenli ilerler. Komutlar ve düğüm sayısı aynı kaldı, süre 4,6 ns'ye, dağınık listenin otuzda birine indi. Dizinin hâlâ on katı dolayında; bunda sayı başına 4 yerine 48 bayt taşımanın ve daha çok komut çalıştırmanın payı olabilir.

Açılıştaki değişikliği baştan kurduğu bir listeyle deneyen biri bu yüzden yüzlerce kat yerine on kat dolayında bir fark görür. Deneme verisinin gerçeğe benzemesi yalnız sayıların değil, düğümlerin bellekteki yerinin de benzemesini gerektirir.

Döngü her sayıyı toplamak yerine onunla 10 mikrosaniyelik bir hesap yapsaydı birim maliyetler 10.000 ve 10.100 ns dolayında olurdu (hesabın beklemeyle üst üste binmediğini varsayıyoruz). Oran 1,01'dir. Orada listeyi diziye çevirmek %1 kazandırır, asıl kısaltılacak yer o 10 mikrosaniyedir.

## Üçüncü bir döngü

Dağınık listeyi iki şey yavaşlatıyor: her düğüm ayrı bir satırda ve her adres bir önceki düğümün içinde. Hangisi ne kadar tutuyor? Aynı düğümleri aynı karışık sırayla bir kez daha gez, ama bu kez adresleri önceden bir diziye yazılmış olsun:

```csharp
for (var d = liste.First; d != null; d = d.Next) toplam += d.Value;       // 140 ns
for (var i = 0; i < dugumler.Length; i++) toplam += dugumler[i].Value;    // ?
```

Hiçbir düğüm yerinden oynamadı, sıra da değişmedi. Sayı başına süre 140 ns dolayında mı kalır, dizideki gibi yarım nanosaniyeye mi iner, ikisinin arasında bir yerde mi durur?

Her düğüm yine ayrı bir satırda ve yerlerinde bir düzen yok; 140 diyen buna bakar. Yarım nanosaniye diyen ise döngünün artık bir diziyi baştan sona okumasına bakar.

Seferler üst üste biner. Süre 12 ns'ye, on ikide birine iniyor. Düğümleri bu kez de ön getirme yola çıkarmıyor, yerlerinde kestirilecek bir düzen yok. İşlemci bir düğümü beklerken döngünün sonraki turlarına da başlar; o turların adresleri dizide hazır olduğundan seferleri birlikte sürer (Intel, 2026). Dizinin 0,48 nanosaniyesi yine uzakta, çünkü gelen her satırdan tek bir sayı kullanılıyor.

Dağınık listede süreyi asıl uzatan, seferlerin art arda beklenmesiymiş. Listenin döngüsü düğümden birkaç alan daha okuyor, ama 48 bayt en çok iki satıra yayıldığından bu, sefer sayısını en çok iki katına çıkarır; süre ise on iki kat ayrıldı.

C#'ta bu üçüncü döngüyü sık yazarsın. `Siparis` bir sınıfsa `List<Siparis>` yan yana yalnız 8 baytlık adresleri tutar, siparişlerin kendisi belleğin başka yerlerindedir. Milyonlarca siparişin tek bir alanını topluyorsan ve siparişler denememizdeki düğümler kadar dağılmışsa kayıt başına ödediğin bu 12 ns'ye yakın olur; sayıları yan yana duran bir dizinin yirmi beş katı dolayında. Bir milyon siparişte 12 ms eder. Bu süre işinde gerçekten yer tutuyorsa alanı ayrı bir dizide tut. Karşılığında iki yeri birden güncel tutman gerekir.

## Değişikliği onaylamadan önce

Yorum süre konusunda yanıldı, ama onaydan önce bir soru kalıyor. Bu liste haftalardır eklene çıkarıla büyüyor ve dizi orada zayıf. `int[]` büyüyemez; yerine, altında dizi tutan `List<int>` kullanırsın ve ortasına bir sayı koyduğunda arkasındakilerin hepsi bir yer kayar. On milyon sayıyla yaptığımız ayrı bir denemede bu 0,9 ms sürdü (21 turun ortancası). Bağlı listede yeni sayının komşusu olacak düğüm elindeyse, örneğin onu bir sözlükte tutuyorsan, birkaç adresi değiştirmek yeter (Microsoft, 2025b); bu, bir mikrosaniyenin altında bitti.

Düğümü elinde tutmuyorsan liste, ekleyeceği yeri baştan yürüyerek arar. Düğümleri yan yana duran listede bile yarıya kadar yürüyüp eklemek 23 ms sürdü, dizideki kaydırmanın yirmi beş katı dolayında; dizi eklemede de öne geçer. Puanların sırası önemsizse de kaydırmadan kurtulursun: yeni puanı sona ekler, sildiğinin yerine sondakini koyarsın. İki durumda da değişikliği `List<int>` ile onayla.

Geriye, düğümlerin elinde olduğu ve sıranın korunacağı durum kalıyor; orada raporda kazandığın süreyi eklemelerde kaybettiğinle karşılaştırırsın. Liste denememizdeki gibi bütünüyle dağılmışsa dizi her raporda (140 − 0,48) ns × 10 milyon, yani 1,4 saniye kazandırır. Ortaya yapılan her ekleme bunun 0,9 milisaniyesini geri alır; 1.400 / 0,9, yani 1.500 dolayında ekleme kazancı sıfırlar. Liste daha az dağılmışsa kazanç da bu sınır da küçülür. Düğümleri yan yana kalmış bir listede sınır 45 dolayında eklemeye iner, çünkü kazanç (4,6 − 0,48) ns × 10 milyon, yalnız 41 ms'dir.

Açılıştaki liste bütünüyle dağılmış hâle yakınsa ve iki rapor arasında ortasına birkaç yüz puan girip çıkıyorsa dizi yine kazanır. Binlercesi girip çıkıyorsa ve raporu isteyen 1,4 saniye bekleyebiliyorsa liste kalsın. Arada kalıyorsan sınırı kendi sayılarınla bul: servisteki toplamın süresini ölç, dizinin 5 milisaniyesini çıkar, kalanı `List<int>`'in ortasına bir eklemenin süresine böl. İki rapor arasındaki ekleme ve silmeler bu sayıdan azsa dizi kazandırır.

Rapor günde bir kez alınıyorsa süreden kazancın günde en çok 1,4 saniyedir. Değişikliği o zaman hız için değil, bellek için yaparsın: `List<int>` dolduğunda yerini ikiye katlar, yine de 480 MB yerine 80 MB dolayında tutar.

Öğe sayısı bine inerse iki fark da önemini yitirir. Ortaya ekleme `List<int>`'te de 100 ns'nin altına iniyor. Toplam için hesap 1.000 × 100 ns = 100 mikrosaniye der, ölçülen 1,3 mikrosaniye. Bin düğüm 48 KB tutar ve çekirdeğin en yakınındaki önbelleğe, bizim makinede 48 KB'lık olana, ucu ucuna sığar. Ana belleğe sefer yapılmayınca 100 ns de ödenmez. Dizi yine dört kat önde, ama fark toplam başına bir mikrosaniye. Saniyede bin rapor alınsa bile bir çekirdeğin binde biri eder; orada kodu hangisi daha okunaklı yapıyorsa onu seç.

Başka bir döngüde de hesabı şu sırayla kurabilirsin. Veri en yakın önbelleğe sığıyorsa sefer yoktur, fark birkaç katta kalır. Sığmıyorsa kaç seferin art arda bekleneceğini bul, 100 ns ile çarp ve öğe başına işi ekle:

- Adresler düzenli ilerliyorsa art arda beklenen sefer yok denecek kadar azdır. Taşınan bayt yine de bedava değildir; yan yana duran 48 baytlık düğümlerde hesap 0,5 ns der, biz 4,6 ölçtük. Öğelerin iriyse hesap az çıkabilir.
- Adresler dağınık ama önceden belliyse seferler üst üste biner ve her birinin küçük bir bölümü beklenir; bizde düğüm başına 12 ns.
- Her adres bir önceki dağınık düğümün içindeyse öğe sayısı kadar sefer art arda beklenir.

Öğe başına iş bir seferden yüz kat uzunsa verinin yerleşimiyle uğraşma. Veri en yakın önbelleğe sığmayıp 24 MB'lık olana sığıyorsa satırlar ana bellekten değil oradan, 100 nanosaniyeden kısa sürede gelir. Hesap o zaman fazla çıkar, ama dizi yine öndedir: 20.000 düğümlük dağınık listede düğüm başına 14 ns ölçtük. Bu, dokuz turda dizinin 16 ile 34 katı arasında kaldı, ortancası 22. Makine o sırada başka işlerle doluydu, sakinken denemedik.

## Aynı toplam, beş düzen

.NET 10 SDK ile çalışan bu tek dosya, yazıdaki dört düzeni ve `List<int>`'i ölçer. `kendin-dene.cs` adıyla kaydet. Baştaki `Optimize` satırı gerekli, çünkü `dotnet run` yalnız başına Debug derler.

```csharp
#:property Optimize=true
#:property TieredCompilation=false
#:property PublishAot=false
using System.Diagnostics;

int n = args.Length > 0 ? int.Parse(args[0]) : 10_000_000;
int[] dizi = Enumerable.Range(0, n).Select(i => i % 1000).ToArray();
List<int> liste = [.. dizi];
LinkedList<int> sirali = new(dizi);               // düğümler art arda oluşur

var dugumler = dizi.Select(x => new LinkedListNode<int>(x)).ToArray();
new Random(1).Shuffle(dugumler);                  // düğümlerin adresleri, karışık sırada
LinkedList<int> karisik = new();
foreach (var d in dugumler) karisik.AddLast(d);

long beklenen = dizi.Sum(x => (long)x);
int tekrar = Math.Max(1, 20_000_000 / n);         // küçük veride döngüyü uzat
(string Ad, Func<long> Topla)[] secenekler =
[
    ("int[]", () => { long t = 0; foreach (int x in dizi) t += x; return t; }),
    ("List<int>", () => { long t = 0; foreach (int x in liste) t += x; return t; }),
    ("LinkedList, sıralı", () => Yuru(sirali)),
    ("LinkedList, karışık", () => Yuru(karisik)),
    ("adresler dizide", () => { long t = 0; foreach (var d in dugumler) t += d.Value; return t; }),
];
double taban = 0;
foreach (var (ad, topla) in secenekler)
{
    var sureler = new List<double>();
    for (int tur = 0; tur < 6; tur++)             // ilk tur ısınma
    {
        long t = 0, bas = Stopwatch.GetTimestamp();
        for (int i = 0; i < tekrar; i++) t += topla();
        double ns = Stopwatch.GetElapsedTime(bas).TotalNanoseconds / ((double)n * tekrar);
        if (t != beklenen * tekrar) throw new Exception("toplam tutmadı");
        if (tur > 0) sureler.Add(ns);
    }
    double orta = sureler.Order().ElementAt(2);
    if (taban == 0) taban = orta;
    Console.WriteLine($"{ad,-22}{orta,9:F2} ns/öğe {orta / taban,7:F1} kat");
}

static long Yuru(LinkedList<int> l)
{
    long t = 0;
    for (var d = l.First; d != null; d = d.Next) t += d.Value;
    return t;
}
```

1. Çalıştırmadan önce, sefer hesabıyla beş satırın her birine bir süre yaz.
2. `dotnet run kendin-dene.cs` ile çalıştır. On milyon sayı 1,2 GB boş bellek ister; o kadar yoksa komutun sonuna `2000000` ekle. Bizim dolu makinemizde bir koşu bir dakikadan kısa sürdü; yarım saatin çoğu 4. adıma kalır. Karışık liste koşudan koşuya on milyon sayıda dizinin 235 ile 490, iki milyonda 175 ile 590 katı arasında oynadı; sıralı liste çoğu koşuda 8 ile 15 katı sürdü, `List<int>` çoğunda iki katı geçmedi. Seninkiler bu aralıkların biraz dışına düşebilir.
3. Komutu bu kez sonuna `100000` ekleyip yinele. Düğümler 4,8 MB tutar; 24 MB'a sığar, en yakın önbelleğe sığmaz. Karışık listenin süresi 1.000 ve 10 milyon öğedekinin arasında nereye düşer? Bizde 14 ile 23 ns arasında çıktı.
4. Kendi verini denemek için `int n` satırından `secenekler`'in sonuna kadar olan bölümü aşağıdakiyle değiştir, `Yuru`'yu sil. Sonra kodu kendi sınıfına uydur:
   - `Siparis` yerine sınıfını, `Adet` yerine `int` türünde bir alanını yaz. Alan boş geçilebiliyorsa `s.Adet` geçen üç yere `(s.Adet ?? 0)` koy.
   - `Yukle` yerine kayıtlarını dizi olarak belleğe alan yöntemi yaz. Yöntem `async` ise önüne `await` gelir.
   - Sınıf bir projedeyse dosyanın başına `#:project ../Proje/Proje.csproj` biçiminde yolunu, `using System.Diagnostics;` satırının altına da sınıfın ad alanını ekle. Projeye bağlanmak istemiyorsan sınıfı dosyanın en sonuna kopyala.

```csharp
Siparis[] asil = Yukle();
Siparis[] karisik = [.. asil];                    // yalnız adresler kopyalanır
new Random(1).Shuffle(karisik);
int[] adetler = asil.Select(s => s.Adet).ToArray();

int n = asil.Length;
long beklenen = adetler.Sum(x => (long)x);
int tekrar = Math.Max(1, 20_000_000 / n);
(string Ad, Func<long> Topla)[] secenekler =
[
    ("yalnız alan", () => { long t = 0; foreach (int x in adetler) t += x; return t; }),
    ("asıl sıra", () => { long t = 0; foreach (var s in asil) t += s.Adet; return t; }),
    ("karışık sıra", () => { long t = 0; foreach (var s in karisik) t += s.Adet; return t; }),
];
```

Kayıtları test veritabanından ya da bir dosyadan al, canlı serviste koşma. Kayıt sayısı canlıdakine yakın olsun; birkaç bin kayıt önbelleğe sığar ve canlıdaki farkı göstermez. EF Core kullanıyorsan `DbContext`'i bağlantı dizesiyle bu dosyada kendin kurman gerekir. Bu, yarım saati aşacaksa `Yukle()` yerine `Enumerable.Range(0, 1_000_000).Select(i => new Siparis { Adet = i % 100 }).ToArray()` yaz. Nesneler senin sınıfının boyunda olur, `yalnız alan` ile `karışık sıra` yine işine yarar; `asıl sıra` ise servisini değil, bu yeni kurulmuş nesneleri gösterir.

Okununca veritabanına giden bir alan seçersen belleği değil, sorguları ölçersin.

`yalnız alan`, o alanı ayrı bir diziye aldığında inebileceğin süredir. `asıl sıra` ile arasındaki farkı kayıt sayısıyla, sonra günde kaç kez topladığınla çarp; çıkan süre, ikinci bir diziyi güncel tutmaya değmiyorsa sınıfı olduğu gibi bırak. Yeni yüklenen kayıtlar bellekte yan yana düşebilir, canlı servistekiler ise zamanla dağılmış olabilir. `karışık sıra` bu dağılmanın üst ucunu gösterir.

Dizi hızlıydı, çünkü sıradaki satır döngüden önce işlemcinin yanına gelmişti. Bin düğümlük listede de 100 nanosaniye beklenmedi, veri zaten yakındaydı. Yakındaki bellek bu kadar hızlıysa neden bütün bellek öyle değil?

## Kaynakça

- Drepper, U. (2007). *What Every Programmer Should Know About Memory*. Sürüm 1.0, 3.3.2. [PDF](https://www.akkadia.org/drepper/cpumemory.pdf).
- Intel (2026). *Intel 64 and IA-32 Architectures Optimization Reference Manual*. 248966-051US, 3.6.5, 11.5.4 ve 12.1.3. [PDF](https://cdrdv2.intel.com/v1/dl/getContent/671488).
- Luk, C.-K. & Mowry, T. C. (1996). *Compiler-Based Prefetching for Recursive Data Structures*. ASPLOS VII, s. 222-233. [doi:10.1145/248209.237190](https://doi.org/10.1145/248209.237190).
- Microsoft (2025a). *Fundamentals of garbage collection*. [Bağlantı](https://learn.microsoft.com/dotnet/standard/garbage-collection/fundamentals).
- Microsoft (2025b). *LinkedList&lt;T&gt; Class*. [Bağlantı](https://learn.microsoft.com/dotnet/api/system.collections.generic.linkedlist-1).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci; çekirdek başına 48 KB, ortak 24 MB önbellek), 32 GB bellek (2400 MT/s), Windows 11 Enterprise 10.0.26200, .NET SDK 10.0.402, çalışma zamanı 10.0.13, Release derleme. On milyon öğelik toplam (`olcum.exe buyuk 10000000 7`) ve ekleme (`ekle 10000000 7`) 21'er, bin öğelik toplam (`kucuk 1000 15`) 45 tur; her biri üç ayrı süreçte koştu, ısınma turu atıldı, seçeneklerin sırası her turda kaydı, toplamlar her turda denetlendi, değerler ortanca. İşlemci yükü süreçlerin başında %3 ile %38 arasındaydı. 20.000 öğe (`kucuk 20000 9`) tek süreçte 9 tur, yük %85 dolayında; bin öğelik `List<int>`'e ve bağlı listede rastgele düğümlerin yanına ekleme de dolu makinede ölçüldü. Bir ekleme, eklenen düğüm hep aynı yerdeyse 38, rastgele seçiliyorsa 399 ns sürdü. Son bölümdeki aralıklar, aynı makine başka işlerle doluyken yapılan ayrı koşulardan.
