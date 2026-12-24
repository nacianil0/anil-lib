---
article_id: article_2f9959b9-de97-41ea-a38d-0a501e6b5dba
title: "İsabet Oranı %99'dan %98'e İndi: Veritabanı Ne Gördü?"
slug: isabet-orani-yuzde-99-dan-yuzde-98-e-indi
category: verinin-yeri
level: intermediate
reading_order: 8
summary: "Önbelleğin isabet oranı bir puan oynadı, gelen okuma sayısı aynı kaldı. Arkadaki veritabanı bu haftayı nasıl geçirdi? Önce sayını söyle, sonra aynı sistemin önbelleğini en yoğun saatte boşaltıp yeniden tahmin et."
tags:
  - performans
  - onbellek
  - veritabani
  - isabet-orani
content_hash: sha256:2ad9b22734c167dbcccb87900e2895252dbfffbd7ce00547cca29761902059a9
classification_version: 1
classification_batch: 5
---
## Pazartesi sabahı, iki oran

Pazartesi sabahı bir ürün kataloğunun gösterge paneline bakıyorsun. Servis her ürünü önce önbellekte arıyor; bulamazsa veritabanına tek bir sorgu gönderip sonucu önbelleğe yazıyor. Geçen hafta en yoğun saatte saniyede 50.000 okuma geldi ve önbellek bunların tam %99'unu karşıladı. Bu hafta aynı saatte okuma sayısı yine 50.000, isabet oranı tam %98.

Ekipten biri veritabanı tarafında ne değiştiğini soruyor. Bu veritabanı yalnız kataloğa çalışıyor, sorguların hepsi de aynı ağırlıkta. Ona yazmadan önce aklından bir sayı geçir: veritabanına saniyede gelen sorgu geçen haftaya göre yüzde kaç değişti?

Panelde iki haftanın arasında bir puan var, okuma sayısı da yerinde duruyor. Veritabanındaki değişim de o kadar küçükse grafiğinde iki haftayı birbirinden ayıramazsın. Yüzde on ya da yirmiyse eğrinin kaydığını dikkatli bakınca seçersin, bundan büyükse ilk bakışta görürsün.

## Elli bin okumanın yolu

İki katına çıktı, yani %100 arttı. Geçen hafta 50.000 okumanın %1'i, 500'ü veritabanına gidiyordu; bu hafta %2'si, 1.000'i gidiyor.

Önbellekte bulunan okuma orada biter ve veritabanına hiç uğramaz. Arkaya yalnız bulunamayanlar geçer. Bunların bütün okumalar içindeki payına **ıska oranı** (miss ratio) denir ve isabet oranıyla toplamı %100 eder. Panelde 99'dan 98'e inen sayı, veritabanı için 1'den 2'ye çıktı. Yüzde bir, önbellekten dönen okumalar için doğru cevaptı: onlar 49.500'den 49.000'e indi. Şekil 1'de yer değiştiren 500 okumanın iki yanda ne kadar yer tuttuğu görünüyor.

![İki hafta, ikisinde de saniyede 50.000 okuma. Geçen hafta %99 isabet: önbellekte bulunan 49.500, veritabanına giden 500. Bu hafta %98 isabet: önbellekte bulunan 49.000, veritabanına giden 1.000. Uzun çubuklar neredeyse aynı; veritabanına giden parçalar 25 kat geniş çizilince ikincisi birincinin iki katı.](assets/elli-bin-okuma.svg "Şekil 1 — Aynı 50.000 okumanın iki haftadaki yolu")

Bu değişikliği yanıt süresinin grafiği de pek göstermez. Önbelleğe bakmak 0,5 ms sürüyor, bulamayınca veritabanı buna 5 ms ekliyor olsun. Ortalama okuma 0,5 + 0,01 × 5 = 0,55 ms'den 0,5 + 0,02 × 5 = 0,60 ms'ye çıkar, %9 uzar. Ana belleğe giden okumaların payını süresiyle çarptığın hesap burada da tutuyor ve okumayı bekleyen için doğru sonucu veriyor. Veritabanına düşen işi bulmak için aynı payı saniyedeki okuma sayısıyla çarparsın.

50.000 okumada bir puan hep 500 sorgu ekler; bunun arkadaki yükü kaç katına çıkardığı, önceki ıska oranına bağlı. İsabet %90'dan %89'a inseydi sorgular 5.000'den 5.500'e çıkar, %10 artardı. %99,9'dan %98,9'a inseydi 50 sorgu 550 olurdu, on bir katı. Bu iki uca yakın önbellekler gerçekte de var: Facebook'un 2013'te yayımladığı dört havuzun ıska oranları %0,053 ile %7,85 arasında (Nishtala ve ark., 2013).

Oranın bir puan oynaması için bir şeyin bozulması gerekmiyor. Belli bir sürede gerçekten okunan kayıtların tümüne **çalışma kümesi** (working set) denir; katalogda 500.000 ürün varsa ve okumalar bunlara eşit dağılıyorsa birkaç dakikanın çalışma kümesi ürünlerin hepsidir. Eşit dağılımı hesap sade kalsın diye seçtik. Önbellek, az önce okunan ürün birazdan yeniden okunduğu için işe yarar, ama yalnız belleğine sığanları tutabilir. 495.000 ürün sığıyorsa her 100 okumanın 99'u orada bulunur. Geçen haftadan sonra çıkan sürümün ürün kaydına bir alan eklediğini, kaydı da %1 büyüttüğünü düşün. Artık 490.000 dolayında ürün sığar ve isabet oranı %98'e iner.

## Önbellek boş açılınca

Veritabanının tavanı saniyede 2.000 sorguysa bu haftanın 1.000 sorgusu kimseyi rahatsız etmez. Aynı sistemde önbellek sunucusunun en yoğun saatte yeniden başladığını düşün. İçi boş, okumalar yine 500.000 ürüne eşit dağılarak saniyede 50.000 geliyor. Önbelleğin boş açılıp dolana kadar geçirdiği bu döneme **soğuk başlangıç** (cold start) denir. Servis veritabanına saniyede 2.000'den fazla sorgu göndermiyor, fazlasını hemen geri çeviriyor. Geri çevrilen okuma yeniden denenmiyor, önbelleğe yazılan ürün de bu arada düşmüyor. İlk anda saniyede kaç sorgu istenir, istenen sorgu ne kadar sonra 2.000'e iner?

Süre için elinde iki hız var: okumalar saniyede 50.000 geliyor, veritabanı saniyede 2.000 sorgu bitiriyor. Önbellek ilk hızla doluyorsa kesintiyi çoğu kullanıcı fark etmeden atlatırsın, ikinci hızla doluyorsa süre yirmi beş katına çıkar. İkisinin arasında bir yer de akla yakın, çünkü önbellek doldukça veritabanından istenen azalıyor.

İlk anda 50.000 sorgu istenir, çünkü hiçbir okuma aradığını önbellekte bulamıyor. Bu, %99'luk haftanın 500 sorgusunun yüz katı, veritabanının bitirebildiğinin yirmi beş katı. İstenen sorgunun 2.000'e inmesi ise dört dakika sürer. 500.000 ürünü saniyede 50.000 okumaya bölen on saniye bulur ve gelen her okumanın önbelleğe bir ürün koyduğunu varsaymış olur. Oysa önbelleğe yazılan ürün veritabanından dönüyor ve oradan saniyede yalnız 2.000 ürün geliyor. 240 saniyede 480.000 ürün dolar. Kalan 20.000 ürün, bütün ürünlerin %4'ü olduğu için okumaların da %4'ünü çeker; bu, saniyede 2.000 sorgu eder ve veritabanı yetişir.

![Önbellek boş açıldıktan sonra saniyede istenen sorgu. Tavan 2.000 iken istenen, 50.000'den başlayıp düz bir çizgiyle iner ve 240. saniyede tavana varır; çizginin altındaki büyük üçgen geri çevrilen okumalar, dipteki ince şerit veritabanının bitirdiği. Tavan olmasaydı istenen sorgu ilk bir dakikada sıfıra yaklaşırdı.](assets/bos-acilis.svg "Şekil 2 — Boş açılan önbelleğin arkasında ilk beş dakika; eğriler hesaptan çizildi")

Aynı koşulları saniye saniye sayan bir benzetimi bir kez çalıştırdık. Veritabanı 241. saniyede yetişti, o ana kadar gelen okumaların %48'i geri çevrildi. Bu payı Şekil 2'den de bulabilirsin: başta okumaların %96'sı geri çevriliyor, sonda hiçbiri, arada pay düz iniyor. Okumaların yarısını ürünlerin sekizde birine yolladığımız ikinci bir koşuda veritabanı 227. saniyede yetişti, geri çevrilen %31'e indi. Çok okunan ürünler erken dolduğu için geri çevrilen azalıyor. Sonda eksik kalanlar az okunan ürünler olduğundan veritabanı biraz erken yetişiyor; dolum yine saniyede 2.000 ürünle sürdüğü için süre pek kısalmıyor.

Süreyi kısaltmanın bir yolu, önbelleği veritabanından başka bir yerden doldurmaktır. Facebook boş açılan kümeyi, aynı verileri tutan dolu bir kümeden doldurduğunda tam kapasiteye birkaç gün yerine birkaç saatte döndüğünü yazıyor (Nishtala ve ark., 2013).

Okumalar tek bir üründe yığılıyorsa dolu bir kümeye de gerek kalmaz. 50.000 okumanın hepsi aynı ürünü istiyorsa veritabanından dönen tek cevap yeter, yeter ki ötekiler ilk sorguyu beklesin. .NET'te bu, seçtiğin sınıfa bağlı (Microsoft, 2026). Aynı anahtarı aynı anda isteyen 200 istekle denedik; 200 ms bekleyen yapay sorgu `MemoryCache` üzerindeki `GetOrCreateAsync` ile 200 kez, `HybridCache` ile bir kez çalıştı, üç turda da. `HybridCache` yalnız kendi örneğine gelen istekleri birleştirir; on uygulama sunucun varsa aynı ürün için on sorgu gidebilir. Okumaları 500.000 ürüne dağılan katalogda ise birleştirme az kazandırır, çünkü aynı ürünü aynı anda isteyen okuma azdır.

## Hangi işi öne alırsın?

İki durumda da aynı hesabı yaparsın: veritabanının öteki işine, önbellekte bulunamayan okumaların getirdiğini ekle. Bunu bir kez bugünkü ıska oranıyla, bir kez de ıska %100 iken yap. İkinci sayı boş açılışın ilk anıdır ve aynı kaydı bekleyen okumaların birleştirilmediğini varsayar. İki sonucu da tavandan alçak bir sınırla karşılaştır ki dalgalanmaya yer kalsın. Aşağıda sınırı tavanın %70'ine koyduk; payı biz seçtik. Okuma saniyede 50.000, veritabanının başka işi yok.

| Tavan, sorgu/sn | Sınır | %98 isabetle 1.000 | Boş açılışta 50.000 | Öne alınacak iş |
|---:|---:|---|---|---|
| 1.100 | 770 | aşıyor | aşıyor | Kaybettiğin puanı bugün geri al |
| 2.000 | 1.400 | altında | aşıyor | Boş açılışa hazırlan: istek sınırı, dolu bir kopyadan ısıtma |
| 100.000 | 70.000 | altında | altında | Acelesi yok; önbelleği kaldırmak bile tartışılır |

İlk satırda 1.000 sorgu tavanın altında kalıyor, ama onda bir artması tavana dayanması için yeter. Son satırda önbellek yalnız okumayı kısaltıyor. Google'ın SRE kitabı da bir servise önbellek eklerken bu ayrıma bakılmasını istiyor: servis beklenen yükü boş önbellekle taşıyabiliyor mu (Ulrich, 2016)?

Kaybettiğin puanı nasıl geri alacağın, kayıtların önbellekten neden düştüğüne bağlı. Süreleri dolduğu için düşüyorlarsa daha uzun tutarsın; bedeli, değişen fiyatın ekranda o kadar uzun süre eski hâliyle kalabilmesidir. Kaç saniyelik eski fiyatın kabul edileceğini hız hesabı söylemez, fiyattan sorumlu olana sorarsın. Kayıtlar sığmadıkları için düşüyorsa süreyi uzatmak bir şey değiştirmez.

Bazen oran düşer, veritabanı bunu hiç görmez. Bu kez isabet yine %99, ama okumaların yarısı birkaç yüz üründe toplanıyor olsun. Uygulama sunucularının kendi belleğine küçük bir önbellek daha eklediğinde o yarıyı artık bu önbellek karşılar. Bunlar ortak önbellekte de bulunacak okumalardı; bu yüzden ortak önbelleğe gelen okuma 25.000'e inerken bulunamayanlar 500 dolayında kalır. Oran %98 görünür, veritabanı önceki kadar iş yapar. Tersi de olur: oran %99'da kalırken okuma 100.000'e çıkarsa veritabanına 1.000 sorgu gider. Panelde oranın yanına saniyedeki ıska sayısını koyarsan ikisini de görürsün.

Baştaki %100, sorgu sayısındaki artıştı. Veritabanının başka işi de varsa toplamı, onu gerçekten dolduran birimle kurarsın. Yükünü bizim kurduğumuz küçük bir SQL Server denemesinde, önbelleğin bulamadığı 500 kaydın sorgularını iki tam tablo taramasıyla birlikte çalıştırdık. 502 sorgunun 500'ü ıskalardan geliyordu. SQL Server veriyi 8 KB'lık sayfalar hâlinde okur; okunan 7.390 sayfanın ise yalnız 1.500'ü bu sorgularındı, kalan 5.890'ını iki tarama okudu. Iskayı 1.000'e çıkardığımızda okunan sayfa 8.890 oldu, %20 arttı. Böyle bir veritabanının tavanını okuyabildiği sayfa belirliyorsa önce iki taramaya bakarsın.

## Kendi önbelleğinde

Aşağıdaki program boş açılışı saniye saniye sayar, hiçbir yere istek göndermez. `soguk.cs` adıyla kaydet, .NET 10 SDK ile `dotnet run soguk.cs` yaz.

```csharp
const int Istek = 50_000;          // önbelleğe saniyede gelen okuma
const int Kayit = 500_000;         // bu okumaların dağıldığı kayıt sayısı
const int Tavan = 2_000;           // veritabanının önbelleği doldurmaya ayırabildiği sorgu/sn
const int Omur = 990;              // kaydın önbellekte kaldığı süre, saniye; süre vermiyorsan 100_000
const double YariyiAlan = 0.5;     // okumaların yarısı kayıtların ne kadarına gidiyor: eşitse 0.5, sekizde birineyse 0.125

double us = Math.Log2(1 / YariyiAlan); // 0,5 üzeri us = YariyiAlan: çekilişlerin yarısı kayıtların bu payına düşer
int sure = Math.Clamp(Omur + 60, 300, 7_200);
int[] tavansiz = Doldur(int.MaxValue), tavanli = Doldur(Tavan);

Console.WriteLine($"saniye   tavansız   tavan {Tavan:N0}");
foreach (int s in new[] { 1, 10, 60, 120, 240, Omur - 10, Omur + 10 }.Where(s => s > 0 && s <= sure).Distinct().Order())
    Console.WriteLine($"{s,6} {tavansiz[s - 1],10:N0} {tavanli[s - 1],12:N0}");

int yetisti = Array.FindIndex(tavanli, x => x <= Tavan);
int son = yetisti < 0 ? sure : Math.Max(1, yetisti);
double geri = tavanli.Take(son).Sum(x => (double)Math.Max(0, x - Tavan)) / ((double)son * Istek);
Console.WriteLine(yetisti < 0 ? $"{sure} saniyede yetişemedi" : $"{yetisti + 1}. saniyede yetişti");
Console.WriteLine($"o ana kadar geri çevrilen okuma: %{100 * geri:F0}");

int[] Doldur(int tavan)
{
    var rnd = new Random(2);
    var biter = new int[Kayit];                             // kaydın ömrünün bittiği saniye
    var istenen = new int[sure];
    for (int s = 0; s < sure; s++)
        for (int i = 0; i < Istek; i++)
        {
            int k = (int)(Kayit * Math.Pow(rnd.NextDouble(), us));
            if (s < biter[k]) continue;                     // önbellekte bulundu
            if (++istenen[s] <= tavan) biter[k] = s + Omur; // tavanı aşan sorgu geri çevrilir
        }
    return istenen;
}
```

Bizim sayılarla son iki satır 241. saniyeyi ve %48'i söyler. Tavansız sütun ilk saniyede 47.575 gösterir; aynı saniyede ikinci kez istenen ürünler bulunduğu için 50.000'in biraz altındadır.

1. En yoğun saatinde önbelleğin kaç okumayı bulduğunu, kaçını bulamadığını al. Redis bunları `INFO stats` çıktısındaki `keyspace_hits` ve `keyspace_misses` ile sayar, `MemoryCache` ise `TrackStatistics` açıksa `GetCurrentStatistics()` ile. İkisi de baştan beri biriken sayılardır; on dakika arayla iki kez oku, farkları 600'e böl. `MemoryCache` her uygulama sunucusunda ayrı sayar, hepsini toplarsın. Aynı Redis'i başka işler de kullanıyorsa sayaç onları da içerir; o zaman okumaları önbelleğe baktığın, ıskaları veritabanına sorgu gönderdiğin yerde say.
2. Aynı on dakikada veritabanının yükünü de al. Sorguların ağırlığı birbirine yakınsa sorgu saymak yeter, değilse okunan sayfayı say. SQL Server'da ikisi de `sys.dm_os_performance_counters` görünümündedir: `Batch Requests/sec` ve `Page lookups/sec`. Adlarına karşın bunlar da birikir, yine farkı bölersin. Çıkan sayıdan bugünkü ıskaların payını düşünce öteki iş kalır. Sayfa sayıyorsan bu pay, ıska sayısı çarpı bir ıska sorgusunun okuduğu sayfadır. Sorgu başına sayfayı `sys.dm_exec_query_stats` görünümünde, `total_logical_reads` değerini `execution_count` değerine bölerek bulursun; bizim denemede 1.500 / 500, yani üçtü.
3. İki toplam kur: birinde öteki işe bugünkü ıskaları, ötekinde bütün okumaları ekle. Sayfa sayıyorsan ikisini de önce bir ıskanın okuduğu sayfayla çarp. Tavanı aynı birimle son yük testinden al, iki toplamı onun altında seçtiğin sınırla karşılaştır. Yük testin yoksa iki toplamı, veritabanının yavaşlamadan geçirdiği en yoğun saatin yüküyle karşılaştır. O yükün taşındığını bildiğin için ayrıca pay bırakman gerekmez; toplamlardan biri onu aşıyorsa tavanı ölçmeden karar verme.
4. Programın başındaki sayıları kendininkilerle değiştir. `Tavan`'a, toplam tavandan öteki işi çıkarınca kalanı yaz; sayfa saydıysan kalanı bir ıskanın okuduğu sayfaya böl. Yük testin yoksa bildiğin yükten çıkar, gerçek süre programınkinden kısa olabilir. `Kayit` için istek günlüğünden bir saatte okunan farklı kayıtları say. `YariyiAlan` için bu kayıtları okunma sayısına göre diz ve okumaların yarısına kaçta kaçıyla ulaştığına bak; sekizde biriyse 0.125 yaz. Günlük hangi kaydın okunduğunu tutmuyorsa ya da saymak uzun sürecekse kayıt sayısı yerine tablodaki satır sayısını al, 0.5'i değiştirme; süre o zaman gerçektekinden uzun çıkabilir. Önbelleğin `MemoryCache` ise ve sunucuların hepsi birlikte boş açılabiliyorsa, hangi yolla bulduysan bulduğun sayıyı sunucu sayısıyla çarpıp `Kayit`'a öyle yaz. Aynı kaydı her sunucu veritabanından ayrı yükler; bizim sayılarla veritabanı dört sunucuda 240 yerine 960 saniyede yetişir.
5. Çalıştırmadan önce süreyi kâğıtta bul: `Kayit / Tavan − Kayit / Istek`. Bizim sayılarla ürünlerin hepsi 250 saniyede dolar. Veritabanı son 20.000 ürünü beklemeden yetiştiği için onların 10 saniyesini düşersin, 240 kalır. Hesap okumaların eşit dağıldığını varsayar; denediğimiz yığılmalarda program biraz daha kısa süre gösterdi.

Program bütün kayıtların önbelleğe sığdığını varsayar; kayıtlar yalnız süreleri dolunca düşer. `Omur` için 990'ı, veritabanına geçen haftaki kadar sorgu gelsin diye seçtik. 990 saniye kalıp ortalama 10 saniye sonra yeniden istenen bir ürün 1.000 saniyede bir sorgu getirir; 500.000 ürün saniyede 500 sorgu eder. Kâğıttaki süre kendi kayıtlarının ömründen uzun çıkıyorsa ilk giren kayıtların süresi, veritabanı daha yetişmeden biter ve onları yeniden okuması gerekir; okumalar eşit dağılıyorsa hiç yetişemez. Bugün yetişiyorsa sayılardan biri yanlıştır ya da okumaların yığılıyordur.

Yarım saatin çoğu bu sayıları toplamaya gider, program saniyeler içinde biter. Çıkan süreyi ya da geri çevrilen payı göze alamıyorsan tablonun ikinci satırındaki hazırlığı yaparsın. Sayılarını sınamak için canlı önbelleği silme.

Programın çıktısında bir tehlike daha var. Tavansız sütun 60. saniyede 138'e, sonra sıfıra iniyor, ama 1.000. saniyede yeniden 18.445'e çıkıyor, çünkü birlikte dolan kayıtların süresi de birlikte bitiyor. Tavanlı sütun aynı saniyede 1.284'te kalıyor; orada kayıtlar dört dakikaya yayılarak doldu, süreleri de yayılarak bitiyor. Önbelleği topluca ısıtırken bütün kayıtlara aynı ömrü verirsen sen de bu dalgayı görürsün. Her kaydın ömrüne 0 ile 300 saniye arasında rastgele bir pay eklersen 500.000 kayıt 300 saniyeye yayılır, saniyeye 1.700 dolayında sorgu düşer; denememizde dalganın tepesi 1.783 oldu.

Baştaki katalogda ise ürünler süreleri dolduğu için düşmüyordu. Kayıtlar büyüdü ve 10.000 dolayında ürün önbelleğin dışında kaldı. 2.000'lik tavanla bunun acelesi yok, ama isabeti geri kazanmak istediğinde bellek ekleyeceksin. Nereye kadar değer?

## Kaynakça

- Microsoft (2026). *Cache in-memory in ASP.NET Core*. `GetOrCreateAsync` aynı anda ıskalayan her istek için sorguyu çalıştırır. [Bağlantı](https://learn.microsoft.com/aspnet/core/performance/caching/memory).
- Microsoft (2026). *HybridCache library in ASP.NET Core*. Aynı örnekte, aynı anahtar için tek sorgu. [Bağlantı](https://learn.microsoft.com/aspnet/core/performance/caching/hybrid).
- Microsoft (2026). *sys.dm_exec_query_stats*. `total_logical_reads` ve `execution_count` sütunları. [Bağlantı](https://learn.microsoft.com/sql/relational-databases/system-dynamic-management-views/sys-dm-exec-query-stats-transact-sql).
- Microsoft (2026). *sys.dm_os_performance_counters*. Saniyelik sayaçlar birikimlidir, hız iki okumanın farkından çıkar. [Bağlantı](https://learn.microsoft.com/sql/relational-databases/system-dynamic-management-views/sys-dm-os-performance-counters-transact-sql).
- Nishtala, R. ve ark. (2013). *Scaling Memcache at Facebook*. NSDI '13, s. 385-398. Havuzlar Tablo 2'de, boş kümenin doldurulması 4.3 başlığında. [PDF](https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf).
- Redis (2026). *INFO*. `keyspace_hits` ve `keyspace_misses` sayaçları. [Bağlantı](https://redis.io/docs/latest/commands/info/).
- Ulrich, M. (2016). *Addressing Cascading Failures*. Site Reliability Engineering, bölüm 22. O'Reilly. [Bağlantı](https://sre.google/sre-book/addressing-cascading-failures/).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 iş parçacığı), Windows 11 Enterprise 10.0.26200, .NET SDK 10.0.402, çalışma zamanı 10.0.13, HybridCache 10.11, EF Core 10.0.16, SQL Server 2025 LocalDB 17.0.4025.3. Boş açılış benzetimi son bölümdeki programdır; sabit tohumla, her ayar için birer koşu; rastgele ömür payı ayrı bir koşuda, süre uzatılarak denendi. Eşzamanlı istek denemesi üçer turla üç ayrı koşuda aynı sonucu verdi. Sayfa sayımı 100.000 satırlık uydurma bir tabloda, `sys.dm_exec_query_stats` ile üçer kez yapıldı; sayılar hep aynı çıktı. `MemoryCache` sayaçları küçük bir programla denendi; SQL Server'ın saniyelik sayaçları LocalDB'de boş döndüğü için belgeden alındı. Makine bir bölümünde başka işlerle doluydu; sonuçlar süre değil sayımdır.
