---
article_id: article_e91d685b-44cf-4eda-8374-cdbcf3fafce1
title: "Birincil Anahtarı GUID Yaptın: Eklemeler Neden Yavaşladı?"
slug: birincil-anahtari-guid-yaptin
category: disk-ve-mesafe
level: intermediate
reading_order: 22
summary: "Bir servis iki tabloya aynı boyda satırlar ekliyor. Birinin anahtarı artan sayı, ötekininki rastgele GUID; yalnız biri hafta hafta yavaşlıyor. Nedeni, sunucuya bağlanmadan, birkaç sayıyla kâğıt üstünde bulunabiliyor."
tags:
  - performans
  - sql-server
  - veritabani
  - guid
content_hash: sha256:e90806dd5644871b72b7467ba3de564fea795bdef77eb6a8cb774e749308e64c
classification_version: 1
classification_batch: 8
---
## On haftalık izleme kaydı

Bir servis iki tabloya biner satırlık yığınlarla kayıt ekliyor. İzleme ekranında, bir yığının ortalama kaç milisaniye sürdüğü hafta hafta duruyor. Birinci tabloda süre on haftadır 4 ile 8 ms arasında oynuyor. İkincisinde ilk hafta 13 ms'ydi, onuncu haftada 60 ms oldu.

İki tablonun işi de satırları da aynı görünüyor. Satır 200 bayt, sayfa 8 KB, bir sayfaya 40 satır sığıyor; ikisi de birincil anahtarına göre kümelenmiş, başka indeksleri yok. Her birine haftada 150.000 satır giriyor. Tek bağlantı yazıyor; sorgulayan, güncelleyen, silen yok. Fark anahtarda: birinci tablonunki artan bir `bigint`, ikincininki uygulamanın `Guid.NewGuid()` ile verdiği değer. GUID 8 bayt daha uzun, ama o tablonun öteki sütunu 8 bayt kısa. Sunucunun belleğinde her tablonun yaklaşık 165 MB'lık sayfası durabiliyor.

Onuncu haftada iki tablo da 1.350.000 satırdan 1.500.000 satıra çıktı. Veritabanı, veri dosyasından kaç sayfa *okuduğunu* da sayıyor. O sayaca bakmadan iki tablo için birer sayı söyle: bu 150.000 satır eklenirken diskten kaç sayfa okundu?

Küsurat önemli değil, sayının büyüklüğü yeter.

## Veri dosyasının sayacı

`bigint` tablosu için 1 sayfa okundu, GUID tablosu için 96.600. Haftalar kurgu, sayılar ölçüm: aynı satırları bir dizüstünde SQL Server'a ekledik, her 150.000 satırı bir hafta saydık, belleği de bilerek kıstık. İki sayaç da yukarıdaki süreler de üç tekrarın ortancası. GUID tablosunun sayacı tekrarlarda 95.599 ile 99.197 arasında kaldı.

Sıfıra yakın dediysen birinci tabloda haklısın. SQL Server, aksini söylemedikçe birincil anahtarı kümelenmiş kurar; satırlar, anahtar sırasıyla dizilmiş sayfalarda durur. Yeni numara hep en büyük olduğu için yeni satır hep sondaki sayfaya gider. Sayfa dolunca boş bir yenisi açılır, onun diskte okunacak bir içeriği yoktur. Tablo onuncu haftada 293 MB'a vardı, 165 MB'lık yere sığmıyordu. Bellekten çıkan sayfalar eskilerdi ve ekleme onlara dönmediği için sayaç yerinde kaldı.

Rastgele bir GUID ise sona gitmez. Yeni satır, kendinden küçük değerle büyük değerin arasına girmek zorundadır ve o ara tablonun herhangi bir sayfasında olabilir. Sayfada başka satırlar da durduğu için SQL Server onu önce belleğe getirir, yeni satırı araya koyar, sonra değişmiş hâliyle diske yazar. "Ekleme okumaz" sezgisi yeni açılan sayfa için doğru. İçinde satır bulunan bir sayfaya ekleme yapmak, o sayfa bellekte yoksa, okumakla başlar.

![Üstte artan bigint tablosu: 14 sayfanın 8'i bellekte, on satırın hepsi bellekteki son sayfaya gidiyor. Altta rastgele GUID tablosu: 20 sayfanın 8'i bellekte, on satır on ayrı sayfaya gidiyor; 4 sayfa zaten bellekte, 6 sayfa diskten okunacak.](assets/on-satir-iki-anahtar.svg "Şekil 1 — Aynı on satır, iki anahtar")

Şekil 1'deki oranlar onuncu haftanınki: bellekte ikisinin de aynı sayıda sayfası var. Art arda gelen yazmaların az sayıda sayfada toplanmasına **yazma yerelliği** (write locality) denir. `bigint` tablosunda bir yığının 1.000 satırı 25 sayfayı doldurur, GUID tablosunda bine yakın ayrı sayfaya dokunur. Birkaç bin dediysen büyük olasılıkla 150.000'i 40'a böldün. O bölme, satırların sayfaları sırayla doldurduğunu varsayar; rastgele anahtarda neredeyse her satır kendi sayfasını ister. Dağınık bağlı listede de buna benzer bir israf vardı: döngü tek bir sayı için 64 baytlık önbellek satırının tamamını bekliyordu. Burada 200 baytlık satır, 8 KB'lık sayfayı bekliyor.

Alttaki tablonun sayfası da daha çok. Rastgele satır dolu bir sayfaya denk gelince SQL Server, yer açmak için oradaki satırların yaklaşık yarısını yeni bir sayfaya taşır. Buna **sayfa bölünmesi** (page split) denir. Bölünen sayfalar yarı boş başlayıp yeniden dolduğu için sayfalar ortalama %69 doluydu; 40 yerine 27,5 satır taşıyorlardı. Aynı 1,5 milyon satır `bigint` tablosunda 37.512, GUID tablosunda 54.485 sayfa tuttu, yani 1,45 kat yer.

## Aynı hafta, kâğıt üstünde

Okunacak sayfayı iki çarpan belirliyor. Biri, yığının dokunduğu ayrı sayfa sayısı. Öteki, dokunulan sayfanın bellekte bulunmama olasılığı, yani ıska oranı. Rastgele anahtar hiçbir sayfayı kayırmaz, bu yüzden ıska oranı tablonun bellekte olmayan payına eşittir. Onuncu haftanın ortasındaki tabloyu al:

```text
tablodaki sayfa    1.425.000 satır / 27,5 = 51.800
bellekteki sayfa   165 MB / 8 KB = 21.120, tablonun %41'i
ıska oranı         %59
ayrı sayfa         yığın başına 990 (1.000 satırın 10 kadarı, başka
                   bir satırın zaten istediği sayfaya düşer)
okunan             990 × %59 = 584; haftada 150 yığın, 87.600
```

Ölçülen 96.600 bunun %10 üstünde; farkın nedenini bilmiyoruz.

Hesap, okumanın neden sonradan başladığını da gösteriyor. Bellekteki 21.120 sayfa, sayfada 27,5 satırla 580.000 satır eder. Tablo bundan küçükken bütün sayfaları bellektedir ve ıska oranı sıfırdır. Aştıktan sonra oran tabloyla birlikte büyür: aynı bellekle 3 milyon satırda %81 olur, satır başına okuma bire yaklaşır. Şekil 2'de on haftanın sayacı bu hesabın yanında duruyor. `bigint` tablosu da 845.000 satırda belleği aşıyor, ama onun okuması başlamıyor.

![Yatay eksen tablodaki satır, dikey eksen 150.000 satır eklenirken okunan sayfa. GUID tablosu 580 bin satır dolayında belleği aşıyor ve okuma başlıyor, 1,5 milyon satırda 96.600'e çıkıyor; ölçüm noktaları hesap çizgisinin biraz üstünde. bigint tablosu da belleği aşıyor, okuması sıfırda kalıyor.](assets/on-haftada-okunan-sayfa.svg "Şekil 2 — On hafta boyunca okunan sayfa")

Biner satır göndermek bu bedeli bölmüyor. Yığın, bir kez ödenen sabit bedeli, yani gidiş dönüşü ve günlüğün diske yazılmasını bin satıra paylaştırıyordu. Sayfa okuması ise neredeyse her satırla yeniden geliyor; binlik yığında satır başına 0,64 okuma düştü. Okunan sayfa değiştiği için diske geri de yazılıyor. Onuncu haftada GUID tablosu için 95.851, `bigint` tablosu için 3.530 sayfa yazıldı.

Yığın süreleri de okumanın başladığı yerde artıyor: ilk üç hafta 13 ms dolayında, dördüncüde 17, beşincide 28 ms. 60 ms'ye çıkışta okumanın ve yazmanın payını ayrı ayrı ölçmedik. Hesap da sayfayı sayar, süreyi diskin belirler. Haftada 150 yığın alan bu serviste 60 ms'yi bekleyen kimse yoksa bir şey yapman gerekmez. En yoğun anda saniyede 5.000 satır alan bir tabloda aynı oran, 5.000 × 0,64, saniyede 3.200 okuma ve bir o kadar da yazma demek. Diskin bunu sürdüremiyorsa iki çarpandan birini küçülteceksin.

## GUID kalacaksa

Suçu GUID'in 16 baytında aradıysan bunu da denedik. Aynı tabloyu bu kez EF Core'un SQL Server için kullandığı üreticiyle doldurduk; onun verdiği her GUID, SQL Server'ın sırasında öncekinden büyüktür. Anahtar yine 16 bayttı, onuncu haftada 18 sayfa okundu.

EF Core bu sıralı değeri, boş bıraktığın GUID anahtara kendisi verir. Sınıfın kurucusunda `Id = Guid.NewGuid()` yazıyorsan senin verdiğin değeri kullanır ve eklemeler yeniden dağılır. `Guid.CreateVersion7()` da SQL Server'da okumayı azaltmıyor. Bu GUID'in başı zaman damgasıdır, ama SQL Server `uniqueidentifier` değerlerini karşılaştırırken önce son altı bayta bakar ve orası rastgeledir. Aşağıdaki programla bir milyon satır eklerken `Guid.NewGuid()` kadar sayfa okuttu.

Tablonun tamamı belleğe sığıyorsa ve ileride de sığacaksa `Guid.NewGuid()` kalabilir. Aynı tabloyu daha geniş bir bellek sınırıyla doldurunca hiç sayfa okunmadı (tek koşu). Karşılığında 1,45 kat yer kaplar, 1,56 kat günlük yazar. Eklemeler de daha uzun sürer. İlk üç haftada, tablo daha belleğe sığarken, `bigint` tablosundakinin üç tekrarda 1,3 ile 3,3 katı sürdüler.

Bazen değerin rastgele olması istenir, çünkü kimlik dışarıya veriliyordur ve sıradakinin tahmin edilmemesi gerekir. Microsoft, sıralı değer üreten `NEWSEQUENTIALID()` için gizlilik gerekiyorsa kullanmayın diyor. O zaman satırları artan bir `bigint`'e göre kümele, rastgele GUID'i ayrı bir benzersiz indekse koy. Eklemeler o indekste yine dağılır, ama indekste satırın tamamı yok, kayıt 28 bayt. Denemede bu indeks 8.132 sayfa tuttu; GUID'e göre kümelenmiş tablo 54.485 sayfaydı. İndeks belleğe sığdı ve onuncu haftada 59 sayfa okundu (tek koşu).

Bu düzen günlüğü azaltmaz. Onuncu haftada GUID'e göre kümelenmiş tablo 76 MB, bu düzen 103 MB günlük yazdı; günlüğü yedekleyen ya da başka sunucuya taşıyan bir sistemde bunu hesaba katarsın. Dar indeks de büyüdükçe belleği aşar. 165 MB'ın tamamı ona kalsa 3,9 milyon kayıtta taşardı (21.120 / 8.132 × 1,5 milyon).

## 150.000 satır birden gelince

Satırlar toplu geliyorsa dokunulan ayrı sayfayı, anahtarı değiştirmeden de azaltabilirsin. Onuncu haftanın 150.000 satırını tek yığında, anahtara göre sıralatarak ekledik; 96.600 yerine 37.348 sayfa okundu, 2,6 kat az (tek koşu). GUID'ler yine rastgeleydi. Bu kez 150.000 satır 51.800 sayfaya birden dağılıyor, sayfa başına ortalama üç satır düşüyordu. Sıralı gidince aynı sayfanın satırları art arda gelir ve sayfayı bir kez okumak yeter. Kaç ayrı sayfaya dokunulduğu da hesaplanır. Rastgele n satır P sayfaya dağılırken belli bir sayfaya hiç satır düşmeme olasılığı yaklaşık e^(−n/P)'dir, geriye P × (1 − e^(−n/P)) sayfa kalır. Binlik yığının 990 sayfası da bu formülden çıkar. 150.000 satır için 49.000 sayfa eder, %59'u 29.000 okumadır; ölçüm bunun %29 üstünde.

Yığını biraz büyütmek yetmez. Aynı hesapla 10.000 satırlık bir yığın 9.100 ayrı sayfaya dokunur, satır başına okuma binlik yığına göre yalnız %8 azalır. Belirgin kazanç, yığındaki satır sayısı tablonun sayfa sayısına yaklaşınca başlar.

Kayıtlar gün boyu azar azar geliyor, anahtar rastgele kalmak zorunda ve ayrı indeks de belleğe sığmıyorsa biriktirme işini başka bir depoya bırakabilirsin. RocksDB gibi depoların kullandığı **LSM ağacı** (LSM-tree) yeni satırı ait olduğu sayfaya hemen götürmez. Bellekte biriktirir, sıralı parçalar hâlinde diske yazar, parçaları arka planda birleştirir (O'Neil vd., 1996). Karşılığında, aranan satır için birden çok parçaya bakmak gerekebilir, birleştirme de aynı satırları yeniden yazar. Yazma okumadan çok fazlaysa bu takas işine yarar, okuma ağır basıyorsa satırları yerinde tutan düzende kal.

## On altı işlemcili sunucuda

Buraya kadar tek bağlantı yazıyordu ve az sayfaya dokunmak hep kazandırdı. Artan anahtarlı tabloya onlarca bağlantı birden ekleme yaparsa hepsinin satırı aynı sayfaya gider; o sayfayı aynı anda yalnız biri değiştirebilir. Sekiz iş parçacığı aynı önbellek satırındaki sayaçlara yazarken de böyle sıraya girmişti. Bizim tek bağlantılı denememizde çıkmayan bu çekişme, Microsoft'a göre genellikle 16 ve üstü işlemcili sunucularda görülüyor; bekleme türü `PAGELATCH_EX`.

Rastgele GUID eklemeleri dağıtır ve bu beklemeyi azaltır. Microsoft onu yine de önermiyor: anahtar geniş, bölünme sık, sayfalar seyrek dolu. Önce indeksin `OPTIMIZE_FOR_SEQUENTIAL_KEY` seçeneğini aç (SQL Server 2019 ve sonrası). Yetmezse anahtarın başına, numaranın 16'ya bölümünden kalanı koy. Eklemeler o zaman 16 ayrı yere gider. Sayfa hesabını buna da uygula: 16 sayfa 128 KB eder, hepsi bellekte kalır. Yazanlar birbirinden ayrılır, diskten okuma yine gerekmez.

## Kendi tablolarında

Önce hesabı boş bir veritabanında sına. .NET 10 SDK ve SQL Server LocalDB gerekir; `sqllocaldb info` örnek adlarını listeliyorsa LocalDB kuruludur. Yoksa bu adımı atlayıp aşağıdaki sorguya geçebilirsin. Programı `anahtar.cs` adıyla kaydedip `dotnet run anahtar.cs` ile çalıştır. Dört ayrı anahtarla birer milyon satır ekler ve son 100.000 satırda kaç sayfa okunduğunu sayar. Kendi LocalDB örneğini açar, bitince siler; işteki veritabanlarına bağlanmaz. Çalışırken geçici klasörde 1 GB yer kullanır. Yarıda kesersen önce `sqllocaldb stop anahtar-denemesi -k`, sonra `sqllocaldb delete anahtar-denemesi` yaz ve geçici klasörde adı `anahtar` ile başlayan dizini sil.

Çalıştırmadan önce `Guid.NewGuid` satırı için bir sayı bul. Son 100.000 satırın ortasında tabloda 950.000 satır, yani 34.500 sayfa vardır; bellekte yine 21.120 sayfa olacağını varsay.

```csharp
#:package Microsoft.Data.SqlClient@6.*
#:package Microsoft.EntityFrameworkCore@10.*
#:property PublishAot=false
// Kendi LocalDB örneğini açar, bitince siler. İş sunucusunda koşma: bellek sınırı bütün örneği etkiler.
using System.Data;
using System.Diagnostics;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore.ValueGeneration;

const string Ornek = "anahtar-denemesi";
const int Satir = 1_000_000, Yigin = 1_000;
var klasor = Directory.CreateTempSubdirectory("anahtar").FullName;
var ef = new SequentialGuidValueGenerator();
long sayac = 0;

LocalDb("create");
try
{
    using (var ayar = Ac("master"))
        Calistir(ayar, "EXEC sp_configure 'show advanced options', 1; RECONFIGURE; EXEC sp_configure 'max server memory', 320; RECONFIGURE;");
    LocalDb("stop");               // sınır baştan geçerli olsun; sıradaki bağlantı örneği yeniden açar
    using var ana = Ac("master");
    Console.WriteLine($"{"anahtar",-16}{"ilk ms/yığın",14}{"son ms/yığın",14}{"son okunan",12}{"tablodaki",12}{"bellekteki",12}");
    Dene(ana, "artan bigint", "bigint", 185, () => ++sayac);
    Dene(ana, "Guid.NewGuid", "uniqueidentifier", 177, () => Guid.NewGuid());
    Dene(ana, "CreateVersion7", "uniqueidentifier", 177, () => Guid.CreateVersion7());
    Dene(ana, "EF Core sıralı", "uniqueidentifier", 177, () => ef.Next(null!));
}
finally { LocalDb("stop", "-k"); LocalDb("delete"); Directory.Delete(klasor, true); }

void Dene(SqlConnection ana, string ad, string tip, int dolgu, Func<object> uret)
{
    Calistir(ana, $@"CREATE DATABASE Deneme ON (NAME=d, FILENAME='{klasor}\d.mdf', SIZE=512MB) LOG ON (NAME=l, FILENAME='{klasor}\d.ldf', SIZE=512MB)");
    using (var db = Ac("Deneme"))
    {
        Calistir(db, $@"CREATE TABLE T (Id {tip} PRIMARY KEY CLUSTERED, Dolgu binary({dolgu}) NOT NULL);
                        CREATE TYPE Satirlar AS TABLE (Id {tip}, Dolgu binary({dolgu}));");
        var tablo = new DataTable { Columns = { { "Id", uret().GetType() }, { "Dolgu", typeof(byte[]) } } };
        using var ekle = new SqlCommand("INSERT INTO T SELECT * FROM @s", db) { CommandTimeout = 0 };
        ekle.Parameters.Add(new("@s", SqlDbType.Structured) { TypeName = "Satirlar", Value = tablo });

        var ms = new double[10];   // tablonun her onda birinde bir yığının ortalama süresi
        long once = 0;
        for (int n = 0; n < Satir; n += Yigin)
        {
            if (n == Satir / 10 * 9) once = Say(db, "num_of_bytes_read / 8192 FROM sys.dm_io_virtual_file_stats(DB_ID(), 1)");
            tablo.Clear();
            for (int i = 0; i < Yigin; i++) tablo.Rows.Add(uret(), new byte[dolgu]);
            var saat = Stopwatch.StartNew();
            ekle.ExecuteNonQuery();
            ms[n / (Satir / 10)] += saat.Elapsed.TotalMilliseconds / (Satir / 10 / Yigin);
        }

        long okunan = Say(db, "num_of_bytes_read / 8192 FROM sys.dm_io_virtual_file_stats(DB_ID(), 1)") - once;
        long tabloda = Say(db, "SUM(in_row_data_page_count) FROM sys.dm_db_partition_stats WHERE object_id = OBJECT_ID('T')");
        long bellekte = Say(db, "COUNT_BIG(*) FROM sys.dm_os_buffer_descriptors WHERE database_id = DB_ID()");
        Console.WriteLine($"{ad,-16}{ms[0],14:N1}{ms[9],14:N1}{okunan,12:N0}{tabloda,12:N0}{bellekte,12:N0}");
    }
    Calistir(ana, "ALTER DATABASE Deneme SET SINGLE_USER WITH ROLLBACK IMMEDIATE; DROP DATABASE Deneme;");
}

SqlConnection Ac(string vt) { var c = new SqlConnection($@"Server=(localdb)\{Ornek};Integrated Security=true;Encrypt=false;Pooling=false;Database={vt}"); c.Open(); return c; }
void Calistir(SqlConnection c, string s) { using var k = new SqlCommand(s, c) { CommandTimeout = 0 }; k.ExecuteNonQuery(); }
long Say(SqlConnection c, string s) { using var k = new SqlCommand("SELECT " + s, c) { CommandTimeout = 0 }; return (long)k.ExecuteScalar()!; }
void LocalDb(string komut, string ek = "") { using var p = Process.Start(new ProcessStartInfo("sqllocaldb", $"{komut} {Ornek} {ek}") { RedirectStandardOutput = true })!; p.WaitForExit(); }
```

Hesap 38.000 dolayında bir sayı verir: ıska oranı %39, satırların neredeyse hepsi ayrı bir sayfada. Bizim tek koşumuzda `Guid.NewGuid` 32.989, `CreateVersion7` 34.227 sayfa okuttu; artan `bigint` ile EF Core'un sıralı GUID'i sıfırda kaldı. Hesap fazla söylemişti, çünkü programın son sütununa göre `Guid.NewGuid` tablosunun bellekte 21.120 yerine 23.546 sayfası vardı. Bu sayıyla ıska oranı %32'ye, okuma 31.000'e iner; ölçüm onun biraz üstünde. Kendi hesabını da kendi son sütununla yinele. Süre sütunları, makinede o sırada başka ne çalıştığına göre çok oynar. Program bizde üç dakika sürdü.

Sonra kendi veritabanına geç. Aşağıdaki sorgu hiçbir şey yazmaz; anahtarı GUID ile başlayan indeksleri, boylarını ve o anda bellekte duran kısımlarını listeler. Son sütun sunucu izni ister: SQL Server 2022 ve sonrasında `VIEW SERVER PERFORMANCE STATE`, daha eskilerde `VIEW SERVER STATE`. Belleği çok büyük bir sunucuda sorgu uzun sürebilir.

```sql
-- Salt okunur. Anahtarı GUID ile başlayan indeksler: kaç satır, kaç MB, ne kadarı şu an bellekte?
WITH bellek AS (
    SELECT allocation_unit_id, COUNT_BIG(*) AS sayfa
    FROM sys.dm_os_buffer_descriptors
    WHERE database_id = DB_ID()
    GROUP BY allocation_unit_id)
SELECT t.name AS tablo, i.name AS indeks, i.type_desc AS tur, d.definition AS varsayilan,
       SUM(p.rows) AS satir, SUM(a.used_pages) / 128 AS MB
       , SUM(m.sayfa) / 128 AS bellekteki_MB   -- iznin yoksa bu satırı, bellek tanımını ve son JOIN'i çıkar
FROM sys.indexes i
JOIN sys.tables t ON t.object_id = i.object_id
JOIN sys.index_columns ic ON ic.object_id = i.object_id AND ic.index_id = i.index_id AND ic.key_ordinal = 1
JOIN sys.columns c ON c.object_id = ic.object_id AND c.column_id = ic.column_id AND c.system_type_id = 36
LEFT JOIN sys.default_constraints d ON d.object_id = c.default_object_id
JOIN sys.partitions p ON p.object_id = i.object_id AND p.index_id = i.index_id
JOIN sys.allocation_units a ON a.container_id = p.hobt_id AND a.type = 1
LEFT JOIN bellek m ON m.allocation_unit_id = a.allocation_unit_id
GROUP BY t.name, i.name, i.type_desc, d.definition
ORDER BY MB DESC;
```

`varsayilan` sütunundaki işlev yalnız kod o sütuna kendisi değer vermiyorsa çalışır: `newid()` rastgele, `newsequentialid()` sıralı değer üretir. Sütun boşsa değeri kod veriyordur ya da senin tanımı görme iznin (`VIEW DEFINITION`) yoktur. `newid()` görmediğin her satır için kodda `Guid.NewGuid()` ve `Guid.CreateVersion7()` ara; ikisi de SQL Server'da dağınık eklenir.

Rastgele olduğunu gördüğün indekste ıska oranı 1 − bellekteki_MB / MB'dir. İznin yoksa ve indeks sunucunun belleğinden büyükse oranın en az 1 − sunucu belleği / MB olduğunu bilirsin. Saniyede eklenen satır için, sorgunun bellek kısmı çıkarılmış hâlini en yoğun saatte bir dakika arayla iki kez çalıştır, `satir` farkını 60'a böl. İkisinin çarpımı saniyedeki okumadır, bir o kadar da yazma ekle. (Yığındaki satır sayısı indeksin sayfa sayısından çok küçükse her satırı bir ayrı sayfa sayabilirsin.) Diskin sınırı, bulutta seçtiğin disk katmanının belgesinde IOPS adıyla yazar; kendi sunucunda onu diski yönetenlere sorarsın.

Sonuç bugün küçük çıkabilir; bizim kayıtta da ilk üç hafta bir şey görünmüyordu. Çıktıyı sakla ve sorguyu bir hafta sonra yinele. MB sütununun haftalık artışı, indeksin belleğe ne zaman sığmayacağını gösterir.

Bu iki tabloyu kimse sorgulamıyordu. Bir gün üstlerinde yavaş bir rapor çalışır ve okumayı hızlandırmak için, süzdüğü sütuna bir indeks eklersin. Rapor yine yavaştır. Veritabanı yeni indeksi neden görmezden geliyor?

## Kaynakça

- Davis, K., Peabody, B. & Leach, P. (2024). *Universally Unique IDentifiers (UUIDs)*. RFC 9562, 5.7. [Bağlantı](https://www.rfc-editor.org/rfc/rfc9562).
- Microsoft (2025). *Generated Values*, EF Core. 27 Mayıs 2025. [Bağlantı](https://learn.microsoft.com/en-us/ef/core/modeling/generated-properties).
- Microsoft (2026). *Comparing GUID and uniqueidentifier values*. 27 Ağustos 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/connect/ado-net/sql/compare-guid-uniqueidentifier-values).
- Microsoft (2026). *Index Architecture and Design Guide*. 14 Eylül 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide).
- Microsoft (2026). *NEWSEQUENTIALID (Transact-SQL)*. 23 Haziran 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/t-sql/functions/newsequentialid-transact-sql).
- Microsoft (2026). *Resolve PAGELATCH_EX Contention in SQL Server*. 13 Kasım 2026. [Bağlantı](https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-pagelatch-ex-contention).
- Microsoft (2026). *Specify Fill Factor for an Index*. 2 Kasım 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/indexes/specify-fill-factor-for-an-index).
- O'Neil, P., Cheng, E., Gawlick, D. & O'Neil, E. (1996). *The Log-Structured Merge-Tree (LSM-Tree)*. Acta Informatica 33(4), s. 351-385. [doi:10.1007/s002360050048](https://doi.org/10.1007/s002360050048).
- RocksDB (2023). *RocksDB Overview*, proje wikisi. 18 Temmuz 2023. [Bağlantı](https://github.com/facebook/rocksdb/wiki/RocksDB-Overview).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (16 mantıksal işlemci), Windows 11 (26200), .NET 10.0.13 (SDK 10.0.402), SQL Server 2025 LocalDB (17.0.4025.3). On haftalık deneme: 1,5 milyon satır, biner satırlık yığın, tek bağlantı, FULL kurtarma, 512 MB sunucu bellek sınırı, üç tekrar, sıra her tekrarda ters; işlemci yükü önce %11, sonra %16. Sığan bellek GUID tablolarında 159-166 MB ölçüldü. `bigint` tablosunun ilk tekrarında sınır hemen devreye girmedi ve sayfaları bellekte kaldı; öteki iki tekrarda 160 MB dolayındaydı ve onuncu haftada 1 ile 4 sayfa okundu. Tek koşuluk denemeler (1.200 MB sınırı, ayrı indeks, 50.000'lik yığınlarla doldurulmuş tabloya tek yığın) makine başka işlerle doluyken yapıldı; onlardan yalnız sayfa ve günlük sayıları kullanıldı. "Kendi tablolarında" bölümündeki program (`anahtar.cs`) 320 MB sınırıyla bir kez koştu. LSM ağacı, çok bağlantılı ekleme ve çareleri denenmedi.
