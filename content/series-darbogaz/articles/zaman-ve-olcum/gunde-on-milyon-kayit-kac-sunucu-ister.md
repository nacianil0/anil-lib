---
article_id: article_51ebdfb2-c3bf-4234-8987-37cc20a81cd8
title: "Günde On Milyon Kayıt Kaç Sunucu İster?"
slug: gunde-on-milyon-kayit-kac-sunucu-ister
category: zaman-ve-olcum
level: intermediate
reading_order: 4
summary: "Henüz yazılmamış bir sistem için on iki makine öneriliyor: günde 10 milyon kayıt, kayıt başına 2 KB veri ve 2 ms işlemci süresi. Kaç makine gerektiğini ve işlemcilerin ne kadar dolacağını program yazılmadan, kâğıtta bulacaksın; sonra tek bir koşul değişecek."
tags:
  - performans
  - kapasite
  - toplu-is
  - kaba-hesap
content_hash: sha256:ae7238a84e138ad8b211166ee4fe86c6bc23bb49fb479efad4cd098c690470f7
classification_version: 1
classification_batch: 2
---
## Toplantıdaki on iki makine

Henüz yazılmamış bir sistemin bütçe toplantısındasın. Öneri on iki sunuculu bir küme; makineler birbirinin aynı, her birinde sekiz çekirdek var. Gerekçe satırında "günde 10 milyon kayıt" yazıyor.

Ekip iki öngörü daha eklemiş. Bir kayıt 2 KB tutacak, onu işlemek ortalama 2 ms işlemci süresi isteyecek. Ortada ölçülecek bir program olmadığı için ikisi de tahmin; şimdilik doğru kabul et. Kayıtların güne aşağı yukarı eşit yayılacağını, hiçbirinin ötekini beklemeyeceğini de söylüyorlar. Eski kayıtların saklanması ve bozulan makinenin yedeği başka bir toplantıya bırakılmış.

Sıra sana geliyor: gelen kaydı işlemek için kaç makine gerekir, işlemcileri ne kadar dolu olur? Kâğıda uzanmadan önce ikisi için de birer sayı söyle.

On iki doğruysa makineler gün boyu doluya yakın çalışır. Fazlaysa boş kapasiteye para verilir, azsa kayıtlar ilk günden birikmeye başlar. "Program yazılmadan bilinmez" de diyebilirsin, ama bütçe bugün soruluyor; o zaman hangi sayı belli olsa karar verebileceğini söylemen gerekir.

## Kâğıttaki hesap

Bir makine yeter ve sekiz çekirdeğinin %3'ü dolar. Elindeki sunuculardan birinde bu kadar boş yer varsa yenisi bile gerekmez.

Bir günde 86.400 saniye var. On milyon kaydı bu süreye bölünce saniyeye 116 kayıt düşer. Sonra tek bir kaydın harcadığı ne varsa bu hızla çarparsın:

```text
hız        10.000.000 / 86.400 = 116 kayıt/s
işlemci    116 × 2 ms = 232 ms, yani her saniye 0,23 saniyelik iş
veri       116 × 2 KB = 232 KB/s, günde 20 GB
```

Bir çekirdek saniyede en çok bir saniyelik iş yapar. 0,23 saniyelik iş onun dörtte birinden azını, sekiz çekirdekli makinenin %3'ünü doldurur. Veri tarafı daha da boş: 1 Gbit/s'lik bir hat bunun beş yüz katından fazlasını taşır. Toplantıda kâğıda bile gerek kalmaz. Günü 100.000 saniye sayarsan saniyede 100 kayıt ve 0,2 çekirdek bulursun; sonuç %14 düşük çıkar, karar aynı kalır.

Tek bir kaydın harcadığı miktara **birim maliyet** (unit cost) denir. Burada iki tane var, 2 ms işlemci ve 2 KB veri. On iki ya da daha fazlasını söylediysen büyük olasılıkla on milyondan yola çıktın. Sayı gerçekten büyük, ama bir günün saniyeleri de çok; bölünce geriye üç basamaklı bir hız kalıyor.

"Bilinmez" diyenin haklı olduğu bir yer var, 2 ms'yi kimse ölçmedi. O zaman öngörüyü on kat büyütüp yeniden çarp. Kayıt 2 yerine 20 ms sürerse ihtiyaç 2,3 çekirdeğe çıkar, makine sayısı yine bir kalır. On katlık her basamağa **büyüklük mertebesi** (order of magnitude) denir. Önerideki 96 çekirdek ile kâğıttaki 0,23 arasında böyle iki basamaktan fazla var. İki seçenek birbirinden yüz kat uzaktayken hesabı inceltmek gerekmez (Bentley, 1984). Yazılmamış bir sistem hakkında ölçmeden söyleyebileceğin şey de bu: karar, öngörü on kat yanlış çıksa bile yerinde kalıyor.

2 ms'nin ortalama olması burada yetiyor. Yirmi servisin hepsini bekleyen sayfada ortalama yanıltıyordu, çünkü açılışı en yavaş çağrı bitiriyordu. Burada süreler toplanıyor. Kayıtların %99'u 1 ms, %1'i 101 ms sürse de ortalama 2 ms'dir ve on milyon kayıt yine 20.000 saniyelik iş eder. Aynı kayıtların ortancası 1 ms'dir; hesabı onunla yapsan işin yarısını gözden kaçırırdın.

Çarpmayı bir dizüstünde denedik. Kaydı, boş makinede 2 ms işlemci isteyecek biçimde kendimiz ayarladık, yani sınadığımız bu sayı değildi. Kayıtlar günün hızında gelirken program bir çekirdeğin dörtte birini harcadı: yedi koşunun ortancası 0,25, hesap 0,23.

## Aynı kayıtlar bir saatte

Toplantıda biri düzeltiyor. Kayıtlar güne yayılmıyormuş; kaynak sistem hepsini gece 02.00 ile 03.00 arasında, eşit bir akışla gönderecek ve her kaydın geldikçe işlenmesi isteniyor. Günlük sayı yine on milyon, kayıt yine ortalama 2 ms, makineler aynı. Bu kez kaç makine istersin?

Hız yirmi dört katına çıktı ve gelenleri biriktirip sonra işleyemezsin. Tek makinede kalacaksan onun ne kadar dolduğunu da söyle; artıracaksan ilk makineyi hangi sayının yetersiz bıraktığını göster.

İki makine iste. Hesap tek makine gösteriyor: on milyonu 3.600 saniyeye bölünce saniyeye 2.778 kayıt düşer, 2 ms ile çarpınca 5,6 çekirdek eder. "Bir" dediysen çarpman doğru, sekiz çekirdeğin %70'i dolu görünüyor. Ama o %30'luk boşluğun çoğu gerçekte yok.

Denemeyi yaptığımız dizüstünün de sekiz çekirdeği var. Başka işi yokken bu hıza yetişti (iki buçuk saniyelik yedi koşunun ortancası); bir saatin tamamını denemedik. Sonra tavanını aradık. Birer dakikalık dört koşuda saniyede 3.100-3.200 kayıttan fazlasını bitiremedi; 2.778 bunun onda dokuzu eder, yani makine yetişiyor ama sınırda.

Kâğıttaki tavan 4.000'di: sekiz çekirdek, her biri saniyede 500 kayıt. Aradaki farkı 2 ms açıklıyor; o sayı, boş makinede tek başına işlenen bir kaydın süresiydi. Çekirdeklerin hepsi birden çalışınca saat hızları düştü, aynı çekirdeği paylaşan iki iş parçacığı da birbirini yavaşlattı. Aynı kayıt pencerenin hızında 4 ms, tavana dayanınca 5 ms'ye yakın sürdü. Tavan yarıya inmedi, çünkü bu dizüstünde bir çekirdek iki iş parçacığını yan yana yürütüyor: aynı anda on altı kayıt işlenir, her biri 5 ms sürünce saniyede 3.200'ü biter.

Sınırda çalışmanın bedelini son deneme gösterdi. Bu programın yerine, yine 2 ms'ye ayarladığımız başka bir iş koyduk. Dolu makinede onun kaydı 5,6 ms istiyordu; 2.778 × 5,6 ms, on altı iş parçacığının hepsini doldurur. O sırada makinede başka programlar da çalıştığı için yer kalmadı: iki dakikada gelen her altı kayıttan biri, toplam 54.000 kayıt, geride kaldı.

Çarpma yanlış değil; birim maliyeti o yükte ölçünce sonuç tutuyor (Lazowska vd., 1984). Yanlış çıkan, 2 ms'nin yük altında da 2 ms kalacağı varsayımı. Günün hızında makine neredeyse boş olduğu için bu varsayım göze batmamıştı. Buradaki süreleri kendi işine taşıma; dolu makinede kaydın kaç kat pahalanacağı işe ve makineye göre değişir.

![Yatay eksen saniyede kayıt. Güne yayılınca 116, bir saatte 2.778 kayıt geliyor. Aynı makinenin ölçülen tavanı 3.100-3.200, kâğıttaki tavanı 4.000; 2.778 ölçülen tavana yakın, 116 çok uzak.](assets/ayni-makine-iki-hiz.svg "Şekil 1 — Aynı makine, iki hız")

Karar için asıl bakacağın yer, Şekil 1'de çubuğun ucu ile ölçülen tavan arasındaki uzaklık. Tavanı istenen hıza böl. Günün hızında yaklaşık 27 çıkar; öngörü on kat yanılsa makine yine yeter. Pencerede 1,1 çıkar; kayıt 2 yerine 2,5 ms isterse tavan saniyede 2.500 kayda iner ve makine yetişmez. Kâğıttaki hesap o zaman bile işi tek makineye sığdırırdı: 2.778 × 2,5 ms, 6,9 çekirdek.

Tek makine ancak başka işi yoksa ve 2 ms tam tutarsa yetişiyor. Yükü ikiye bölersen her makineye saniyede 1.389 kayıt düşer. Bu, ölçtüğümüz tavanın yarısından az; makineler ancak kayıt iki kat pahalı çıkarsa yeniden sınıra gelir. Kaynak sistem gönderimi iki saate yayabiliyorsa aynı rahatlığı makine almadan bulursun. Toplantıda bunu koşuluyla söyle: iki makine, kayıt gerçekten 2 ms dolayında çıkarsa. O tavan bizim dizüstünün tavanı olduğu için, satın almadan önce kaydı işleyen kısmı yazıp kendi makinende denemek gerekir.

"Günde on milyon" cümlesi bu iki akışı birbirinden ayırmıyor. Ayıran sayı, en yoğun andaki hızın ortalama hıza oranı, yani **tepe/ortalama oranı** (peak-to-average ratio). İlk akışta 1 dolayındaydı, bunda 24. Kayıtlar bekleyemiyorsa makineyi tepedeki hıza göre seçersin; bu yüzden günlük sayıyı duyunca oranı da sor.

Kayıtlar bekleyebiliyorsa soru değişir. Sonuçlar öğlen 12.00'de okunacaksa gelenleri bir dosyaya ya da kuyruğa yaz, saat 02.00'de işlemeye başla. Toplam yine 20.000 saniyelik iş; tek bir çekirdek bunu 5 saat 33 dakikada, 07.33'te bitirir. Geldikçe işleyen program kayıtları iş parçacıklarına dağıtmak zorundaydı, burada tek iş parçacığı yeter. Karşılığında en kalabalık anda, saat 03.00'te, 8,2 milyon kayıt (16 GB) bir yerde bekler.

![Yatay eksen günün saati, dikey boy aynı anda çalışan çekirdek. Üç dikdörtgenin alanı aynı: güne yayılmış 24 saat × 0,23 çekirdek, geldikçe 1 saat × 5,6 çekirdek, bekleyerek 5,6 saat × 1 çekirdek.](assets/ayni-is-uc-takvim.svg "Şekil 2 — Kâğıtta aynı iş, üç takvim")

Şekil 2'de üç takvimin alanı, yani toplam iş aynı; süre kısaldıkça aynı anda çalışması gereken çekirdek artıyor. (Dolu makinede birim maliyet büyüdüğü için ortadaki, gerçekte kâğıttakinden geniş bir alan kaplar.) Toplam işi, kayıtların geldiği süreye değil bitmesi gereken süreye bölersin.

## Kayıt başka bir servisi beklerken

Pencereyi bir yana bırak, kayıtlar yine güne yayılsın. Bu kez her kayıt için bir dış servise soru soruluyor ve yanıt 1 saniyede geliyor. İşlemci hesabı neredeyse yerinde kalır, çünkü program o saniyede çalışmıyor, bekliyor. Yavaş siparişler sayfasında da böyleydi: gidiş dönüşler sürerken işlemciler boş duruyordu. (Oradaki 2 ms yolda geçiyordu, buradaki 2 ms işlemcide.)

Aynı çarpmayı beklemeye uygula. Saniyede 116 kayıt × 1 saniye = 116; günün herhangi bir anında ortalama 116 kayıt yanıt bekliyor olmalı. Kayıtları tek tek işleyen program aynı anda yalnız birini bekletebildiği için günün işini 116 günde bitirir. Aynı programı on iki makineye kursan yine on güne yakın sürer. Programı değiştirirsen tek makine yetişir. Bir kayıt yanıt beklerken öteki kayıtların çağrıları da yola çıkmalı; döngüde her çağrıyı `await` ile beklemek buna yetmez, o da tek tek işler. Karşı servis bu kadar isteği birlikte kabul etmiyorsa hızı artık o belirler.

Aynı anda kaç kaydın bekleyebileceğine bir sınır koyacaksan 116 yazma. O bir ortalama ve kayıtlar saniyelere tam eşit dağılmaz, sınır bunun üstünde olmalı. Sınırı farkında olmadan da koymuş olabilirsin. Program dış servisi beklerken veritabanı bağlantısını açık tutuyorsa SqlClient'ın bağlantı havuzu araya girer: bir süreç, aynı bağlantı dizesiyle varsayılan olarak en çok 100 bağlantı açar. Her bağlantı bir kayda 1 saniye ayrılınca saniyede en çok 100 kayıt biter, 116 gelir; işlemci boş dururken her gün 1,36 milyon kayıt geride kalır. Bağlantıyı yanıt geldikten sonra açman yeter.

## Kararı değiştirecek dört bilgi

On iki sayısı, bildiğin kayıtlardan ve 2 ms'den çıkmıyor. Öneriyi yapana nereden geldiğini sor.

Kayıt başına iş 2 ms'den çok daha ağır olabilir. Her kayıt için ASP.NET Core Identity'nin parola özetini çıkardığını düşün. Tek iş parçacığında bir özet 65 ms dolayında sürdü (yedi koşunun ortancası). Aynı bir saatlik pencerede 2.778 × 65 ms, 181 çekirdek eder; önerideki 96 çekirdek kâğıtta bile yetmez.

On iki, arızaya karşı da istenmiş olabilir. Bir makine bozulunca işin durması kabul edilmiyorsa günün hızında bile en az iki makine alırsın; o sayıyı kayıtların çokluğu değil, arıza belirler.

Kayıtlar sırayla işlenmek zorundaysa makine eklemek işe yaramaz. Her kayıt öncekinin bitmesini beklediği için tek sıra saniyede 500 kayıtta kalır. Güne yayılan akışa bu yeter, bir saatlik pencereye on iki makineyle de yetmez. O zaman sıranın gerçekten nerede gerektiğine bakarsın: aynı müşterinin kayıtları sıra beklerken farklı müşterilerinki yan yana yürüyebilir.

Dördüncüsü, 2 ms'nin kayıtlar çoğalınca da 2 ms kalıp kalmadığı. Kaydın daha önce gelip gelmediğini, o gün gelenleri tuttuğu bir listeyi baştan sona gezerek denetleyen bir program düşün. Liste kayıtlarla büyür; on kat kayıt, yüz kat karşılaştırma demektir. Böyle bir işte 27 katlık boşluğa da güvenemezsin. Listeyi `HashSet` yaparsan kayıt başına iş aşağı yukarı sabit kalır ve çarpma yeniden geçerli olur.

## Kendi toplu işinle

Hesabı işindeki bir toplu işle sına: gece raporu, içe aktarma, bildirim gönderimi. Birim maliyeti şu program ölçer. .NET 10 SDK ile, boş bir klasörde `toplu-is.cs` adıyla kaydet. İlk beş adım yarım saat tutar; kendi işini koymanın ne kadar süreceği, onu projeden ne kadar kolay ayırabildiğine bağlı.

```csharp
#:property PublishAot=false
using System.Diagnostics;
using System.Text.Json;

// Kendi işini IceAktar'ın yerine koy; işlediği kayıt sayısını döndürsün.
static int IceAktar(List<byte[]> kayitlar)
{
    decimal toplam = 0;
    foreach (var k in kayitlar)
        toplam += JsonSerializer.Deserialize<Siparis>(k)!.Kalemler.Sum(x => x.Adet * x.Fiyat);
    Console.WriteLine($"toplam tutar {toplam:N2}");
    return kayitlar.Count;
}

// Örnek veri: 50.000 sipariş, her biri yaklaşık 2 KB
var r = new Random(1);
List<byte[]> ornek = [.. Enumerable.Range(0, 50_000).Select(i => JsonSerializer.SerializeToUtf8Bytes(new Siparis(i,
    [.. Enumerable.Range(0, 42).Select(_ => new Kalem($"Urun {r.Next(100_000, 999_999)}", r.Next(1, 10), r.Next(100, 99_999) / 100m))])))];

var islemci = Environment.CpuUsage.TotalTime;
var saat = Stopwatch.StartNew();
var n = IceAktar(ornek);
var gecenMs = saat.Elapsed.TotalMilliseconds / n;
var islemciMs = (Environment.CpuUsage.TotalTime - islemci).TotalMilliseconds / n;
Console.WriteLine($"{n:N0} kayıt; kayıt başına {islemciMs:N3} ms işlemci, {gecenMs:N3} ms geçen süre");

record Kalem(string Urun, int Adet, decimal Fiyat);
record Siparis(int Id, Kalem[] Kalemler);
```

1. Seçtiğin iş için üç sayı yaz: günde kaç kayıt geliyor, hepsi kaç saniyede bitmeli, bir kayıt kaç ms işlemci istiyor. Sonuncusunu ölçmeden yaz, yanına kaç kat yanılabileceğini ekle.
2. Kayıt sayısını saniyeye böl, kayıt başına ms ile çarp, 1.000'e böl; gereken çekirdeği bulursun. Sonra makinendeki çekirdek sayısını bu sayıya böl. Görev Yöneticisi iki sayı gösterir; mantıksal işlemciyi değil, çekirdeği al.
3. Bulduğun oran iyimserdir; dolu makinede kaydın pahalanmasını da başka programların aldığı payı da görmez. İkisi için oranı üçe böl. Bu payı biz seçtik, çünkü 2 ms'ye ayarladığımız üçüncü bir iş, başka programlarla paylaştığı makinede kâğıttaki tavanın ancak üçte birine ulaştı; her işe yeteceği kesin değil.
4. Üçe böldüğün sayı, öngörünün yanılabileceği kattan büyükse karar kâğıtta verilmiştir. Günün hızında oran 8 / 0,23, yani 35 dolayındaydı; üçe bölünce 11'in üstünde kalıyor, on kat yanılsan da makine yetiyor. Küçükse sonraki adımların sonucunu beklemeden makine isteme. Bir saatlik pencerede iki makinenin oranı 16 / 5,6 = 2,9'dur ve bu sınamayı geçmez; oradaki kararı ölçülen tavan verdi.
5. Programı önce olduğu gibi, `dotnet run toplu-is.cs` ile çalıştır. Örnek iş, 2 KB'lık bir siparişi JSON'dan okuyup kalemlerinin tutarını topluyor. Kaç ms işlemci istediğini çalıştırmadan önce yaz.
6. `IceAktar`'ın yerine kendi işini, `ornek`'in yerine kendi kayıtlarını koy; parametrenin türünü ona göre değiştir. İşin bir projedeyse dosyanın başına `#:project ../Proje/Proje.csproj` biçiminde yolunu ekle, `async` ise bitmesini `.GetAwaiter().GetResult()` ile bekle. Yazan ya da bildirim gönderen bir işi deneme ortamında çalıştır. İşlemci süresi birkaç saniyeyi bulacak kadar kayıt ver ve makinede ağır başka iş yokken çalıştır. İş veritabanına yazıyorsa veritabanının harcadığı işlemci bu sayının dışında kalır.
7. Oranı 6. adımda bulduğun ms ile yeniden hesapla ve yine üçe böl. 1'in altında kalıyorsa tavanı da ölç: `IceAktar(ornek)` çağrısını `Enumerable.Range(0, Environment.ProcessorCount).AsParallel().Sum(_ => IceAktar(ornek))` yap. Bu satır aynı kayıtları bütün işlemcilerde birden, işlemci sayısı kadar kez işler. İşin yazıyor ya da gönderiyorsa buraya yalnız hesap yapan kısmını koy; bir `DbContext`'i de kopyalar arasında paylaştırma. Çıkan geçen süreye 1.000'i bölersen makinenin bu işte saniyede kaç kayıt bitirebildiğini bulursun. Karar için onu istediğin hıza böl. Bizim pencerede tek makineyle 1,1 çıkmıştı: makine yetişiyor, başka işe pay kalmıyordu. İki makineyle 2,2 çıkıyordu. Bu oran kaydın pahalanmasını artık içerdiği için kalan pay yalnız makinedeki başka işler ve beklenmedik artış içindir.

Kayıtları tek tek işleyen bir işte 6. adımın geçen süresi işlemci süresinin birkaç katı çıkarsa kayıt bir şey bekliyordur. Hızı bu kez geçen süreyle çarp, aynı anda kaç kaydın içeride olması gerektiğini bulursun. İş kayıtları zaten aynı anda yürütüyorsa bu çarpma tutmaz; orada tek bir kaydın başından sonuna geçen süreyi ayrıca ölçmen gerekir.

Bitince kâğıda üç sayı yaz: kayıt başına öngördüğün ms, 6. adımda programın bulduğu ms, ikisinin oranı. Diyelim oran birden çok uzak. Hesabını küçük bir denemeyle sınadın, sonuç hesabına uymadı. Hangisine inanacaksın?

## Kaynakça

- Bentley, J. (1984). *Programming Pearls: The Back of the Envelope*. Communications of the ACM 27(3), s. 180-184. [doi:10.1145/357994.381168](https://doi.org/10.1145/357994.381168). Okunan kopya: [PDF](https://homes.cs.washington.edu/~reges/ballparking/bentley.pdf).
- Lazowska, E. D., Zahorjan, J., Graham, G. S. & Sevcik, K. C. (1984). *Quantitative System Performance*. Prentice-Hall, s. 42. [Bağlantı](https://homes.cs.washington.edu/~lazowska/qsp/).
- Microsoft (2026). *SQL Server connection pooling with Microsoft.Data.SqlClient*. 27 Ekim 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/connect/ado-net/sql-server-connection-pooling).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci), 32 GB bellek, Windows 11, .NET 10.0.13; dizüstü prizdeydi, ölçülen programlar normalin üstünde öncelikle çalıştı. Kayıtlar uydurma, 2 ms'lik iş ayarlanmıştı. Günün hızı 8 saniyelik (`calistir.ps1 -Yalniz d2`, yük %4), pencerenin hızı 2,5 saniyelik (`-Yalniz d4`) yedişer koşu; tavan bir dakikalık dört koşu (`-Yalniz d6`). Biriken 54.000 kayıt, 2 ms'ye ayarlanmış ikinci bir programın normal öncelikte 120 saniyelik tek koşusundan (`Denet akis 24 16 120 ikili`); o sırada başka süreçler 1-4 mantıksal işlemci kullanıyordu. Kâğıttaki tavanın üçte birinde kalan iş aynı programın JSON ayrıştıran işiydi: on altı iş parçacığıyla birer saniyelik koşuların ortancası saniyede 1.286 kayıt (428-1.663), makine başka süreçlerle paylaşılıyordu (`Denet doluluk`). Parola özeti: IdentityV3, 100.000 tur, tek iş parçacığı, yedi koşu (`-Yalniz d12`, yük %18). Bir saatin tamamı denenmedi.
