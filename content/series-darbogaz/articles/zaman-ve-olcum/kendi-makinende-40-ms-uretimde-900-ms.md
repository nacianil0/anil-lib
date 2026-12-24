---
article_id: article_72d864f2-e54d-4d1b-90af-2b97ef837e5b
title: "Kendi Makinende 40 ms, Üretimde 900 ms: Program Neyi Bekliyor?"
slug: kendi-makinende-40-ms-uretimde-900-ms
category: zaman-ve-olcum
level: intermediate
reading_order: 2
summary: "Aynı kod, aynı veri: sayfa senin makinende 40 ms, daha güçlü üretim sunucusunda 900 ms sürüyor. Aradaki süre nereye gidiyor ve masadaki üç öneri onun ne kadarını geri getirir?"
tags:
  - performans
  - sql-sorgusu
  - ef-core
  - uretim-ortami
  - olcum
content_hash: sha256:c5837a1a1e1b73d04f53b7701a3f4bc959694ef7c16a5641b109f44f5866d82a
classification_version: 1
classification_batch: 0
---
## 143 sipariş, 900 ms

Siparişler sayfası bir günün siparişlerini listeliyor, bugün 143 tane var. Arkasındaki kod kısa:

```csharp
var siparisler = await db.Siparisler.Where(s => s.Gun == gun).ToListAsync();
foreach (var s in siparisler)
{
    s.Musteri    = await db.Musteriler.FirstAsync(m => m.Id == s.MusteriId);
    s.Kalemler   = await db.Kalemler.Where(k => k.SiparisId == s.Id).ToListAsync();
    s.Hareketler = await db.Hareketler.Where(h => h.SiparisId == s.Id).ToListAsync();
}
```

Önce liste, sonra her sipariş için müşteri, kalemler ve kargo hareketleri: 1 + 143 × 3 = 430 sorgu, hepsi art arda. Liste dışında her biri birkaç satır döndürüyor. Kendi makinende veritabanı uygulamanın yanında duruyor ve sunucu tarafı sayfayı 40 ms'de hazırlıyor. Üretimde uygulama daha güçlü bir sunucuda, veritabanı başka bir makinede. Aynı kod ve aynı veri orada 900 ms sürüyor.

İki süre de sunucuda ölçüldü, tarayıcının payı yok. O sırada iki makineyi de senden başka kullanan yoktu ve uygulama saatlerdir ayaktaydı. İşlemci göstergesi iki makinede de %3'ü geçmedi.

![İki yatay çubuk. Üstteki, senin makinendeki 40 ms'lik sayfa. Alttaki, üretimdeki 900 ms'lik sayfa; ilk 40 ms'si aynı tonla boyalı, kalanı boş ve soru işaretli.](assets/ayni-sayfa-iki-yer.svg "Şekil 1 — Aynı sayfa, iki yer")

Şekil 1'de alttaki çubuğun boş bölümü, üretimde eklenen süre. Onu 430 sorguya eşit paylaştırınca sorgu başına kaç ms düşüyor? Sence küçük bir sorgu o kadar süreyi nerede geçirir: işlemcide mi, diskte mi, ağda mı?

İşlemci dediysen %3 seni vazgeçirmesin. O yüzde bütün işlemcilerin ortalaması; 32 mantıksal işlemcili bir sunucuda bunlardan birini bütünüyle dolduran bir sayfa da %3,1 görünür. Ne kadar hesap yapıldığını, uygulama ile veritabanının bu sayfa için harcadığı işlemci süresinin toplamı söyler; o da iki yerde 40 ms dolayında. Disk de akla yatkın, çünkü kendi makinende aynı kayıtlar çoktan belleğe alınmış olabilir. Okuma sayacı ise iki yerde de yerinden oynamadı, veri üretimde de bellekteydi. Ağ dediysen de açıklaman gereken bir şey var: bir soru iki sunucu arasında göz açıp kapayana kadar gidip gelir, kayıp ise bir saniyeye yakın.

## Hesap ve ölçüm

(900 − 40) / 430 = 2. Sorgu başına 2 ms düşüyor ve o 2 ms ağda geçiyor. İşlemci ve disk ölçümle elendi. Ağa yapılan itiraz ise tek bir soru için doğruydu; bu sayfa aynı yolu 430 kez gidip geliyor.

Döngüdeki her `await` soruyu gönderir, yanıt gelmeden sonraki soruya geçmez. Soru öteki makineye gider, veritabanı birkaç satırı bellekten okur, yanıt aynı yoldan döner. Bu tura **gidiş dönüş** (round trip) denir. Senin makinende iki program yan yana olduğu için turun yolu yok denecek kadar kısa; geriye sorgu başına 40 / 430, yaklaşık 0,09 ms'lik iş kalıyor. Üretimde aynı işin üstüne her turda ortalama 2 ms yol biniyor. Turlar birbirini beklediğinden yollar toplanıyor: 430 × 2 = 860 ms yol, 40 ms iş, 900 ms sayfa.

![Aynı ölçekte iki zaman çizelgesi. Senin makinende üç sorgu 0,3 ms sürüyor, yol yok denecek kadar kısa. Üretimde aynı üç sorgu 6,3 ms sürüyor: soru gidiyor, yanıt dönüyor ve her gidiş dönüşte 2 ms yola karşılık 0,09 ms iş var. Uygulama da veritabanı da sürenin çoğunda bekliyor.](assets/uc-sorgunun-yolu.svg "Şekil 2 — Üç sorgu, aynı ölçekte iki yer")

Şekil 2 art arda üç sorguyu iki yerde aynı ölçekle çiziyor. (İşin iki taraf arasında, yolun gidişle dönüş arasında eşit bölünmesi temsilî.) Üretimdeki çizelgenin çoğunda kimse çalışmıyor: uygulama yanıtı bekliyor, veritabanı yanıtını çoktan göndermiş, sonraki soruyu bekliyor.

Programın işlemciyi kullandığı süreye **iş** (on-CPU), bir şeyin gelmesini beklediği süreye **bekleme** (off-CPU) diyelim (Gregg, 2017). İşler art arda yürüyorsa geçen süre ikisinin toplamıdır. İşlemci göstergesi yalnız işi sayar. Boş görünmesi programın beklediğini düşündürür ama neyi beklediğini göstermez; diski bekleyen bir sayfa da göstergeyi aynı ölçüde boş bırakırdı.

Baştaki sayılar yuvarlak. Hesap gerçek bir sayfada da tutuyor mu diye aynı türden, 430 sorguluk bir sayfa kurduk. Uzaktaki sunucu gerçek değildi; araya her soruyu 2 ms dolayında geciktiren yerel bir program koyduk. Bu programın bir gidiş dönüşe eklediği süre ortalama 1,98 ms ölçüldü.

| Sayfa | Aynı makinede | Hesap | Uzakta ölçülen |
|---|---|---|---|
| SqlCommand | 28 ms | 28 + 430 × 1,98 = 879 ms | 885 ms |
| EF Core | 62 ms | 62 + 430 × 1,98 = 913 ms | 934 ms |

Süreler dokuzar açılışın ortancası; aşağıdaki denemelerde de uzaklık böyle, yapay kuruldu. SqlCommand'lı sayfa aynı makinede 28 ms'nin 27'sini işlemcide geçirdi. Uzakta işlemci süresi 54 ms'ye çıktı, yine de sayfanın yalnız %6'sı etti. Hesap işi sabit sayıyor; bu artış, 851 ms yolun yanında sonucu bozmadı.

Bu beklemeyi gözden kaçırmak kolay, çünkü teker teker baktığın her yer düzgün. EF Core'lu sayfanın 976 ms süren bir açılışında 430 sorgudan 424'ü günlükte `(2ms)` göründü. Başka bir koşuda sayfa 1.081 ms sürerken SQL Server 430 sorgunun tamamına yalnız 26 ms saydı. Ağın hızı da olağandışı değil: Microsoft'un Azure'da, aynı bölgedeki ayrı veri merkezi grupları (availability zone) arasındaki gidiş dönüş için hedefi yaklaşık 2 ms'nin altı. Süre ağda geçiyor, ağa 430 kez çıkmaya karar veren ise kod. Liste için bir, listedeki her satır için birkaç sorgu daha atan bu örüntüye N+1 denir.

## Üç öneri, üç sayı

Sayfayı hızlandırmak için üç öneri var. Birincisi uygulamayı da veritabanını da işlemcisi iki kat hızlı sunuculara taşımak. İkincisi veritabanını yaklaştırıp gidiş dönüşü 1 ms'ye indirmek. Üçüncüsü aynı listeyi 430 yerine 3 sorguyla istemek. Her biri tek başına uygulansa 900 ms'lik sayfa kaç ms'ye iner? Üçüne de aklından birer sayı ver; sorgu azalsa da işin 40 ms'de kaldığını varsay.

Yeni sunucuların onayını almak en kolayı: koda dokunulmuyor ve elinde "iki kat" diye ölçülmüş bir oran var. Doğrudan sayfaya geçseydi 450 ms görürdün. İkinci öneri de bir şeyi ikiye bölüyor, kazancı da birincininkine yakın görünüyor. Üçüncüsünde oran çok daha büyük, 430'dan 3'e; ama kazanç sorgularla birlikte 143 kat mı büyür, yoksa bir yerde durur mu? Sipariş ekranında sorguyu iki kat hızlandırınca kazancı, sorgunun toplam süredeki payı sınırlamıştı. Şimdi de her öneri için aynı şeyi sor: 900 ms'nin hangi parçasına dokunuyor?

| Öneri | Hesap | Sayfa |
|---|---|---|
| İşlemciler iki kat hızlı | 40 / 2 + 430 × 2 | 880 ms |
| Gidiş dönüş 1 ms | 40 + 430 × 1 | 470 ms |
| 430 yerine 3 sorgu | 40 + 3 × 2 | 46 ms |

Yeni sunucular yalnız işi kısaltır, işin sayfadaki payı ise %4,4. 450 ms bekleyen, sayfanın tamamını iş saymış olur. İki makinenin işlemcisi de sonsuz hızlı olsa sayfa yine 860 ms sürer. (İki kat hızlı işlemciyi denemedik, 880 yalnız hesap.) Çekirdek sayısını artırmak da bir şey değiştirmez, çünkü soruları art arda soran bir sayfa ikinci çekirdeğe verecek iş bulamaz. Bunu tersinden denedik ve uygulamaya 16 mantıksal işlemciden yalnız birini bıraktık. Altı koşunun kiminde sayfa biraz uzadı, kiminde kısaldı; fark hiçbirinde 46 ms'yi geçmedi.

Öteki iki öneri beklemeye dokunuyor. Beklemeyi iki sayı belirler: kaç kez gidip geldiğin ve yolun her seferinde ortalama ne kadar sürdüğü. İkisi çarpıldığı için hangisini yarıya indirirsen indir bekleme yarıya iner. Kodun içinden değiştirebildiğin ise sayıdır, üstelik yarıya değil 430'dan 3'e. Kurduğumuz sayfada iki öneriyi de denedik. EF Core'la 927 ms süren sayfa, gidiş dönüş 1 ms'ye inince 511 ms'de, 430 yerine 3 sorgu gönderince 15 ms'de hazır oldu; ikinci bir koşu da yakın sonuç verdi. 15 ms hesaptaki 46'nın da altında; her sorgunun hazırlığı da iştir ve sorguyla birlikte o da azalır.

Kazancın azalan sorgulardan mı, azalan gidiş dönüşlerden mi geldiğini ayırmak için bir de sorgulara dokunmadan denedik. Bir liste sorgusunun ardından gelen 429 müşteri sorgusunu önce tek tek, sonra hepsini tek komutta gönderdik. Veritabanı iki durumda da aynı 430 sorguyu çalıştırıp aynı satırları döndürdü, sayfa 922 ms'den 11 ms'ye indi. Gidiş dönüş 430'dan 2'ye düşmüştü. Veritabanı yan taraftayken aynı değişiklik 24 ms'yi 6 ms'ye indiriyor; kazancın kalanı yoldan geliyor.

## Aynı liste, başka yollar

Baştaki döngünün üç sorguluk karşılığı EF Core'da şöyle yazılır:

```csharp
var siparisler = await db.Siparisler
    .Where(s => s.Gun == gun)
    .Include(s => s.Musteri)
    .Include(s => s.Kalemler)
    .Include(s => s.Hareketler)
    .AsSplitQuery()
    .ToListAsync();
```

Bu bölünmüş sorguda siparişler müşterileriyle birlikte bir gidişte, kalemler ve hareketler de birer ayrı gidişte gelir. `AsSplitQuery` satırını silersen hepsi tek sorguya iner, gidiş dönüş 1 olur. Bir gidiş dönüş üçten iyi görünüyor. Bunun nerede ters teptiğini görmek için daha küçük bir örnek al: 10 siparişi ve 10 notu olan bir müşteri kartı. Siparişler de notlar da karta bağlı, aralarında bir bağ yok. SQL ikisini tek bir sonuç tablosunda döndürürken her siparişi her notla eşler ve 10 × 10 = 100 satır üretir. Buna **kartezyen çoğalma** (cartesian explosion) denir. Bölünmüş sorgu kartı, siparişleri ve notları ayrı ayrı getirir: 1 + 10 + 10 = 21 satır, 3 gidiş dönüş.

![Aynı müşteri kartını istemenin iki yolu. Solda tek sorgu: 10 sipariş ile 10 not eşleşip 100 satırlık bir ızgara oluşturuyor, 1 gidiş dönüş. Sağda bölünmüş sorgu: 1 kart, 10 sipariş ve 10 not ayrı sıralarda, 21 satır, 3 gidiş dönüş.](assets/carpilan-satirlar.svg "Şekil 3 — Aynı müşteri kartı, iki istek")

Şekil 3'teki ızgara iki yönde birden büyür. 2 ms uzakta, 10'ar kayıtta tek sorgu 3, bölünmüş sorgu 6 ms sürdü. Kayıtlar 100'er olunca ızgara 10.000 satıra çıktı, bölünmüş sorgu 201 satırda kaldı; süreler 83 ve 8 ms oldu. O 83 ms yolda geçmiş olamaz, çünkü aynı makinede de 79 ms sürüyor. Tek sorgu beklemeyi kısaltırken işi büyütmüştü. Satır başına 380 bayt dolayında veri taşıyan bu kartta başabaş, koleksiyon başına 20 ile 28 kayıt arasındaydı. Satır genişledikçe eşik aşağı iniyor.

Koleksiyonların küçük kaldığını biliyorsan tek sorguda birleştir, büyüyorlarsa böl. Bu eşik yalnız satır çoğalmasını hesaba katıyor; veritabanı tek sorguyu pahalı bir yoldan da çalıştırabilir. Kurduğumuz siparişler sayfasında koleksiyonlar küçüktü, sipariş başına 4 kalem ve 3 hareket; yine de tek sorgu 40, bölünmüş sorgu 14 ms sürdü. SQL Server tek sorgu için hareket tablosunun bütün satırlarını okuyan bir plan seçmişti. Kararı vermeden ikisini de ölç.

Üçüncü yol, tek gidişte birden çok sonuç kümesi istemek: satır çoğalmaz, gidiş dönüş eklenmez. EF Core bölünmüş sorgunun parçalarını ayrı ayrı gönderdiği için bunu `SqlBatch` ya da Dapper'ın `QueryMultiple` yöntemiyle yaparsın.

Birleştirmek zorunda olmadığın yer de var. Veritabanı uygulamayla aynı süreçte çalışıyorsa çarpanlardan biri sıfıra yaklaşır. Aynı 430 sorgu SQLite'ta yalın sürücüyle 10, EF Core'la 37 ms sürdü; SQLite'ın belgesi de çok sayıda küçük sorguyu bu gerekçeyle savunuyor. Sorgular küçük ve indeksliyse orada döngüyü bırakabilirsin. Aynı makinedeki ayrı bir veritabanı sunucusu arada kalır: birkaç yüz küçük sorguyu taşır, ama sorgu sayısını 24 katına, 10.320'ye çıkarınca süre yalın sürücüyle 1, EF Core'la 2 saniyeyi buldu.

Sorguların kendisi ağırsa sırayı değiştir. İndeksi kaldırınca 430 sorgu aynı makinede 8,9 saniye sürdü; 2 ms uzaklık bunun üstüne 0,86 saniye ekler. Böyle bir sayfada önce indeksi koyar, gidiş dönüşleri sonra sayarsın.

## Kendi sayfanda

Aynı hesabı kendi yavaş sayfanla yarım saatte sınayabilirsin. İki veritabanında da aynı kayıtları gösteren bir sayfa seç. Uygulama kendi makinende kalsın, yalnız bağlantı dizesi değişsin: önce yereldeki, sonra uzaktaki test veritabanı. Sayfanın süresini ve gidiş dönüş sayısını, sayfanın controller'ına ya da endpoint'ine geçici olarak ekleyeceğin şu sayaç verir; `SayfayiHazirlaAsync` yerine sayfanın verisini toplayan kendi kodunu koy:

```csharp
var baglanti = (SqlConnection)db.Database.GetDbConnection();
baglanti.StatisticsEnabled = true;
baglanti.ResetStatistics();
var saat = Stopwatch.StartNew();
await SayfayiHazirlaAsync(db);
Console.WriteLine($"{saat.ElapsedMilliseconds} ms, {baglanti.RetrieveStatistics()["ServerRoundtrips"]} gidiş dönüş");
```

Sayaç yalnız bu bağlantıdan geçenleri sayar. Sayfan birden çok `DbContext` kullanıyorsa her birinin bağlantısını ayrı say, sonuçları topla.

Bir gidiş dönüşün ortalamasını `tur.cs` adıyla kaydedeceğin şu dosya ölçer (tek dosyayı böyle çalıştırmak .NET 10 SDK ister; daha eskisinde `#:` satırlarını silip kodu bu paketi eklediğin bir konsol projesine koy):

```csharp
#:package Microsoft.Data.SqlClient@6.1.8
#:property PublishAot=false
using System.Diagnostics;
using Microsoft.Data.SqlClient;

using var baglanti = new SqlConnection(args[0]);
baglanti.Open();
using var komut = new SqlCommand("SELECT 1", baglanti);
for (var i = 0; i < 100; i++) komut.ExecuteScalar();   // ısınma
var saat = Stopwatch.StartNew();
for (var i = 0; i < 1000; i++) komut.ExecuteScalar();
Console.WriteLine($"{saat.Elapsed.TotalMilliseconds / 1000:0.000} ms");
```

1. Bağlantı dizesi yerel veritabanını gösterirken sayfayı kırk kez yenile, çünkü ilk açılışlar olağandan uzun sürer. Sonraki beş açılışın ortanca süresini ve gidiş dönüş sayısını not et.
2. `dotnet run --file tur.cs -- "<bağlantı dizesi>"` komutunu bir kez yerel, bir kez test veritabanının dizesiyle çalıştır.
3. Testteki süreyi görmeden tahminini yaz: yerel süre + gidiş dönüş sayısı × iki ortalamanın farkı.
4. Bağlantı dizesini test veritabanına çevir ve ilk adımı, kırk yenilemeyle birlikte yinele. Gidiş dönüş sayısı yereldekinden farklıysa iki yerdeki veri büyük olasılıkla aynı değil; tahminini testteki sayıyla yeniden yap. Sonra ölçülen süreyi tahminin yanına koy.

Bizim düzeneğimizde ölçüm hesaptan sakin makinede en çok %7, dolu makinede en çok %17 saptı; gerçek bir ağda denemedik. Fark bundan belirgin biçimde büyükse hesabın bir koşulu bozulmuştur: çarpım, küçük sorgular art arda giderken geçer. O zaman diskten okumaya, sorgu planına, yanıtın boyuna ve kilitlere bak. 10,7 MB'lık tek bir yanıt, 100 Mbit/s'ye sınırladığımız hatta tek gidiş dönüşle 857 ms sürdü. Aynı makinedeki veritabanında 430 sorgudan biri, başka bir oturumun 880 ms tuttuğu kilidi bekleyince sayfa 910 ms'yi buldu. İkisinde de gidiş dönüş sayısını azaltmak sayfayı kurtarmaz.

Bu deneme hesabı sınar. Uzakta bir test veritabanın yoksa elinde yalnız tahmin kalır: gidiş dönüş sayısını 2 ms ile çarpıp yerel süreye ekle. Üretimdeki sayfayı hesaplamak için uzaklığı da üretimdeki uygulama sunucusundan ölçmen gerekir.

Tahminin tuttu ve sürenin çoğu çarpımdan geliyorsa ilk işin gidiş dönüşleri azaltmak. Geriye birbirini beklemeyen birkaç sorgu kaldığında onları aynı anda da gönderebilirsin; bir `DbContext` paralel işlem desteklemediği için her sorguya kendi bağlamını açarsın. Kurduğumuz sayfada kalan üç sorgu sırayla 15 ms sürüyordu, yani sorgu başına ortalama 5 ms. Üçünü aynı anda gönderince sayfa 5 ms'de değil, 7 ms'de hazır oldu. Gidiş dönüşleri azalttın, kalan çağrıları paralel yaptın. Sayfa neden hâlâ ortalama çağrı kadar hızlı değil?

## Kaynakça

- Gregg, B. (2017). *Off-CPU Analysis*. 27 Aralık 2017'de güncellenen sayfa. [Bağlantı](https://www.brendangregg.com/offcpuanalysis.html).
- Microsoft (2026). *What are Azure availability zones?* 8 Aralık 2026. [Bağlantı](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview).
- Microsoft (2026). *Troubleshoot slow-running queries in SQL Server*. 12 Ağustos 2026. Geçen süreyi işlemci süresi ile beklemenin toplamı olarak inceler. [Bağlantı](https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/troubleshoot-slow-running-queries).
- Microsoft (2026). *Single vs. Split Queries*. EF Core belgeleri, 14 Aralık 2026. [Bağlantı](https://learn.microsoft.com/en-us/ef/core/querying/single-split-queries).
- Microsoft (2026). *Provider statistics for SQL Server*. 24 Ağustos 2026. `ServerRoundtrips` sayacının tanımı. [Bağlantı](https://learn.microsoft.com/en-us/sql/connect/ado-net/sql/provider-statistics-sql-server).
- Microsoft (2026). *DbContext Lifetime, Configuration, and Initialization*. EF Core belgeleri, 10 Aralık 2026. [Bağlantı](https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/).
- SQLite (2025). *Many Small Queries Are Efficient In SQLite*. 31 Mayıs 2025. [Bağlantı](https://sqlite.org/np1queryprob.html).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H, 16 mantıksal işlemci, Windows 11; .NET 10.0.13, EF Core 10.0.16, Microsoft.Data.SqlClient 6.1.8, SQL Server 2025 LocalDB. Süreler 5 ile 11 arası tekrarın ortancası. Makinede başka işler de çalışıyordu; yük, yani bütün işlemcilerin ölçüm sırasındaki ortalama doluluğu, her koşunun yanında. İlk tablo: `Sayfa.exe d16`, %5-16. Öneriler: `Sayfa.exe d4`, %23. Tek komutta 429 sorgu: `bagimsiz.exe toplu`, %14. Tek, bölünmüş ve paralel sorgular: `Sayfa.exe d6`, %63. Müşteri kartı %48, başabaş aralığı altı koşudan. SQLite ve 10.320 sorgu %31. İndekssiz sorgular: `bagimsiz.exe indekssiz`, %44.
