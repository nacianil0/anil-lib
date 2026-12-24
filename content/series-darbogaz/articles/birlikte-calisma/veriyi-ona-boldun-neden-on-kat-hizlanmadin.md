---
article_id: article_79e70758-b62e-4114-938f-e27267d8b523
title: "Veriyi Ona Böldün, Neden On Kat Hızlanmadın?"
slug: veriyi-ona-boldun-neden-on-kat-hizlanmadin
category: birlikte-calisma
level: intermediate
reading_order: 15
summary: "On saatlik gece hesabı için toplantıda tek öneri var: veriyi müşterilere göre on makineye bölmek. Elinde bugünkü sürenin müşterilere dökümü duruyor. Hesabın kaç saatte biteceğini makineler alınmadan söyleyecek, aynı dökümü kendi tablondan çıkaracaksın."
tags:
  - performans
  - bolumleme
  - toplu-is
  - kapasite
content_hash: sha256:340c5903cfe0794f49e82665e280d829c5bc36779301e9da7fa01e4129663e0d
classification_version: 1
classification_batch: 6
---
## Toplantının tek önerisi

Toplantının gündemi gece çalışan maliyet hesabı. Bugün tek makinede on saat sürüyor; program müşterileri sırayla, birer birer hesaplıyor. Masada tek öneri var: veriyi müşteri numarasına göre on parçaya bölmek, her parçayı ayrı bir makineye vermek. Makineler bugünkünün aynısı olacak, her biri yalnız kendi parçasıyla çalışacak. Stok adetlerini birbirine bildiren sunucuların tersine, bunların konuşması gerekmiyor. Öneriyi getiren küçük bir deneme de yapmış: bölmek ve birleştirmek birkaç saniye tutuyor, bir kaydın hesabı küçük parçada hızlanmıyor.

Toplantıya gelmeden on saatin dökümünü çıkardın. Sürenin %40'ı tek bir müşteriye gidiyor ve bugünkü program bir müşterinin hesabını makineler arasında bölemiyor. Kalan %60 binlerce küçük müşterinin. Öneri onları on makineye eşit dağıtıyor; büyük müşteriyi alan makineye de küçüklerden aynı pay düşecek. Hesap, bütün müşteriler bitince bitmiş sayılıyor.

Toplantıyı yöneten sana dönüp iki sayı istiyor: hesap on makineyle kaç saat sürer, bütçeyi zorlayıp yüz makine alsak kaç saat? Küçük müşteriler yüz makineye de eşit dağılacak.

Öneriyi getirenin sayısı bir saat, çünkü on saatlik işi on makine paylaşıyor. Aynı fikirdeysen sipariş bugün verilebilir. Başka bir sayı söyleyeceksen nereden çıktığını da soracaklar. Yüz makine için vereceğin cevap ayrı bir satın alma kararı: süre ilk sayının onda birine inecekse doksan makine daha tartışılır, ilk sayıya yakın kalacaksa konu kapanır.

## On saat, on makine

On makineyle 4,6 saat sürer, yüz makineyle 4,06 saat. İş ilkinde 2,17 kat hızlanır, ikincisinde 2,46 kat.

On saatin 4 saati büyük müşterinin, 6 saati küçüklerin. Küçükler on makineye bölününce her birine 0,6 saat, yani 36 dakika düşer. Büyük müşteri bu makinelerden birine gittiği için orada 4 + 0,6 = 4,6 saatlik iş birikir. Öteki dokuzu 36 dakikada bitirir ve hesabın %87'si boyunca bekler. Makinelere dağıtılan bir işin süresi, en yavaş adımının süresidir (DeWitt ve Gray, 1992).

Makine sayısını yüze çıkarınca küçüklerin 0,6 saati 0,06'ya iner, büyük müşterinin 4 saati yerinde durur. Bin makine de alsan süre 4 saatin altına inmez; 10 / 4 = 2,5 kat, bu öneriyle yaklaşabileceğin tavandır. Fatura numarası satırındaki kilidin süresi gibi, bu 4 saat de makine ekleyince kısalmıyor.

Dört saat dediysen büyük müşteriyi doğru gördün, makinesine küçüklerden de 36 dakika düştüğünü atladın. Süreyi en büyük müşteri değil, en yüklü makine belirliyor. Bir saat diyen hesap ise on parçanın eşit olduğunu varsayıyor.

Müşteri numarası burada **bölümleme anahtarı** (partition key): kaydın hangi makineye gideceğini bu alan belirler. Numarayı karma (hash) işlevinden geçirmek müşterileri makinelere karıştırır, ama aynı numarayı taşıyan bütün kayıtlar yine aynı yere düşer. Yükün parçalara eşitsiz dağılmasına **yük çarpıklığı** (skew) denir; işi karma ile bölen her düzende görülebilir (DeWitt vd., 1992). Parça sayısını artırdığında küçülen, küçük müşterilerin parçalarıdır, büyük müşteri zaten tek parça. Satırları eşit bölmek de güvence vermez, çünkü bir müşterinin satırını hesaplamak ötekininkinden pahalı olabilir.

Yirmi servisi bekleyen sayfada da süreyi en geç gelen belirliyordu, ama hangi çağrının geç kalacağı her açılışta değişiyordu. Burada en geç bitecek makineyi hesap başlamadan dökümden okuyabiliyorsun.

## Karşı öneri

Dokuz makine bu kadar uzun bekliyorsa öneriyi sen yeniden yazabilirsin. Makineler aynı, büyük müşteri yine bölünmüyor; yalnız hangi müşterinin hangi makineye gideceğini artık sen seçiyorsun. Hesabı olabildiğince kısaltan en küçük makine sayısı kaç, o makinelerle kaç saat sürer?

On makineyi tutarsan her birine yetecek iş bulman gerekir. Daha azıyla yetinirsen çıkardıklarının işi kalanlara biner; tek makinede on saate dönersin.

Üç makine, 4 saat. Büyük müşteriyi bir makinede yalnız bırak, küçüklerin 6 saatini öteki ikisine üçer saat ver. Hesap on makineli öneriden 36 dakika, yüz makinelisinden de birkaç dakika kısa sürer (Şekil 1). İki makinenin yapabileceği en iyi şey on saati ortadan bölmek, yani 5 saat. Dördüncü makine küçükleri daha erken bitirir, 4 saate dokunamaz.

![Aynı saat ekseninde iki yerleşim. Üstte on makine: birinde büyük müşteri 4 saat ve küçükler 0,6 saat, öteki dokuzunda küçükler 0,6 saat; hesap 4,6 saat. Altta üç makine: birinde yalnız büyük müşteri 4 saat, öteki ikisinde küçükler 3 saat; hesap 4 saat.](assets/iki-yerlesim.svg "Şekil 1 — Aynı hesap, iki yerleşim")

Başka bir dökümde de aynı iki hesabı yaparsın. Hızlanma, 1 bölü en yüklü parçanın payıdır: on makineli öneride 1 / 0,46 = 2,17, üç makinede 1 / 0,40 = 2,5. En iyi yerleşimin bile geçemeyeceği tavan ise iki sayının küçüğüdür: makine sayısı ve 1 bölü en büyük müşterinin payı. En büyük müşteri %40 yerine %20 olsaydı on makinede tavan 5 olurdu; onun makinesine küçüklerden de eşit pay verseydin 1 / 0,28 = 3,57'de kalırdın.

İki hesap da bir kaydın işinin her parçada aynı sürdüğüne dayanıyor. Küçülen parçalar belleğe sığmaya başlarsa bu değişir. On makineli öneride bütün işler beşte bire inerse, büyük müşterininki dahil, 4,6 saat 0,92 saate düşer; bu 10,9 kat eder, makine sayısından bile fazla. Yalnız küçük müşterilerin işi ucuzlarsa süre 4 + 0,12 = 4,12 saat, hızlanma 2,43 kattır. Belleğin etkisini bu yüzden en yüklü parçada ölç.

Karmanın bu tavana ne kadar yaklaşacağı müşteri sayısına bağlı. Hepsi eşit 10.000 müşteriyi on makineye rastgele dağıtan bir benzetimde hızlanmanın ortancası 9,55 kat çıktı; orada karma yeter. Yüz eşit müşteride tavan yine 10, ortanca ise 6,67. Makine başına on müşteri beklersin, en kalabalık makineye düşenlerin ortancası on beş; 100 / 15 = 6,67. Müşterin azsa ya da birkaçı ötekilerden çok büyükse hangi müşterinin nereye gideceğini yüke bakarak bir eşleme tablosuna yaz.

## Yükü önceden bilmiyorsan

Üç makinelik yerleşim her müşterinin yükünü bilmeni istiyor, döküm ise geceden geceye değişir. Müşterileri makinelere önceden bağlamak yerine ortak bir kuyruğa koyabilirsin: işi biten makine sıradaki müşteriyi alır. Bunun için her makine her müşterinin verisine ulaşabilmeli. Veri tek bir SQL Server'da duruyorsa ulaşırlar, ama hepsi birden aynı sunucudan okur; buradaki hesaplar o sunucunun yetiştiğini varsayıyor. Tabloyu müşteriye göre bölümlemek bunu değiştirmez, çünkü SQL Server'da bölümlenmiş tablonun bütün bölümleri aynı veritabanındadır.

Kuyrukta iş oldukça hiçbir makine boş kalmadığından, 4 saate kendiliğinden varmayı bekleyebilirsin. Varıp varmayacağını büyük müşterinin kuyruktaki yeri belirler. En baştaysa bir makine 4 saat onunla uğraşır, öteki dokuzu küçükleri 40 dakikada bitirir; hesap 4 saat sürer. En sondaysa on makine önce küçükleri bitirir, 36. dakikada biri 4 saatlik işe başlar ve 4,6 saate geri dönersin.

Sıranın etkisini tek bir bilgisayarda, dört iş parçacığına işlemciyi oyalayan uydurma bir hesap dağıtarak denedik; işin %40'ı yine tek parçaydı. Dört işçiyle hesap, büyük parça baştayken 2,5 kat diyor. Sondayken küçüklerin 0,60'ı önce dörde bölünür, sonra tek işçi 0,40'ı bitirir: 1 / (0,15 + 0,40) = 1,82 kat. Dokuz koşunun ortancası 2,43 ve 1,80 çıktı. Makine başka işlerle doluydu; koşular dağınık olsa da iki düzenin sonuçları üst üste binmedi. Kuyruk kuruyorsan dün gece en uzun süren müşterileri başa al; küçüklerin sırası sonucu pek değiştirmez.

Makinelerden biri yavaşsa kuyruk ayrıca işe yarar. Yükü on makineye tam eşit böldüğünü, ama birinin yarı hızda çalıştığını düşün. En yüklü parçanın payı 0,10 olduğundan hesap 10 kat der. Yavaş makinenin bir saatlik payı iki saat sürer, gerçekte 5 kat olur; paylar makinenin hızını göstermiyor. Aynı iş bin küçük göreve bölünüp kuyruktan alınırsa yavaş makine ötekilerin yarısı kadar görev alır ve hızlanma, dokuz buçuk makineninkine yaklaşır.

Yavaş bir makinede kaldığı için bütün işi bekleten göreve **geride kalan görev** (straggler) denir. Google 2004'te, iş bitmeye yaklaşınca kalan görevlerin birer kopyasını başka makinelerde de başlatıp önce biteni kullanıyordu; bir sıralama böyle 891, kopyasız 1.283 saniye sürmüş (Dean ve Ghemawat, 2004). Yavaş servise yollanan yedek istekte olduğu gibi, işi baştan yapmak kalan süreyi beklemekten kısaysa kazanırsın. Büyük müşteride kısa değil: ötekiler 36. dakikada boşaldığında onun makinesinde 4 saatlik iş kalmıştır, müşteriyi başka yerde baştan hesaplamak da 4 saat sürer.

## Programı da değiştirebilirsen

Bu makinelerle 4 saatin altına inmek için büyük müşterinin kendisine dokunman gerekir. Kayıtları birbirinden bağımsız hesaplanabiliyorsa programı değiştirip anahtarına bir ek takarsın: 1 numaralı müşterinin kayıtları 1-0'dan 1-9'a on ayrı anahtara dağılır. Her makineye ondan 0,4 saat, küçüklerden 0,6 saat düşer. Hesap 1 saatte biter, 10 kat hızlanır.

Karşılığında o müşterinin toplamı on yerden okunur. Eki rastgele verdiysen tek bir siparişi ararken de on yere bakarsın; sipariş numarasından hesapladıysan doğru yere gidersin (DynamoDB belgesi).

Her parçada baştan yapılan bir iş varsa kazanç azalır. Büyük müşterinin 4 saatinin 2'si, kayıt sayısından bağımsız bir hazırlık olsun. Bu müşteriyi on makineye yayarsan onu da hazırlığı baştan yapar, kayıtlara giden öteki 2 saati paylaşır: küçüklerle birlikte 2 + 0,2 + 0,6 = 2,8 saat. Yedi makineye yayıp küçükleri kalan üçüne verirsen 2 + 2/7 = 2,29 saate iner; küçükler üç makinede 2 saatte bittiği için onu bekletmez. Bölmeden, üç makineyle 4 saatti; yedi makine daha sana 1,7 saat kazandırıyor.

Ne kadar hazırlık olduğunu bölmeden önce öğrenebilirsin. Büyük müşteriyi kayıtlarının onda biriyle hesapla. Süre de onda birine, 0,4 saate iniyorsa hazırlık yok denecek kadar azdır, böl. Buradaki gibi 2,2 saatte kalıyorsa hazırlık her parçada yinelenecek demektir. O 2,2 saat, on parçaya böldüğünde her makinenin büyük müşteriye harcayacağı süredir; küçüklerin 0,6 saatini ekle, çıkan 2,8'i üç makinenin 4 saatiyle karşılaştır.

Kayıtlar tek bir transaction'da birlikte değişmek zorundaysa bölmek, on makineyi aynı değişiklikte uzlaştırmak demektir. Orada müşteriyi bütün bırakıp ona daha hızlı bir makine ver. Hesabını dört kat hızlı bitiren bir makinede 4 saat 1 saate iner, kalan 6 saati de bugünkü makinelerden altısı aynı sürede bitirir. Çok çekirdekli bir makine bu hızı ancak tek müşterinin hesabı çekirdeklere bölünebiliyorsa verir.

## Kendi tablondaki döküm

Aynı dökümü kendi işin için çıkarabilirsin. Günlüğünde müşteri başına harcanan süre varsa yarım saat yeter. Yoksa önce programa yazdır: müşteri başlarken bir `Stopwatch` başlat, biterken müşteri numarasını, başlama zamanını, süreyi ve satır sayısını kaydet, bir gece bekle. Geçen süre, program müşterileri birer birer hesaplıyorsa iş görür. Aynı anda birkaç müşteri hesaplanıyorsa her birinin işlemci süresini ya da okuduğu sayfa sayısını yaz.

Neye göre böleceksen (müşteri, şube, ürün) en büyüğünün yükteki payını ve on parçada kaç kat hızlanacağını önce kâğıtta tahmin et. Sorgu uydurma bir tabloyla hazır: bir müşterinin 300 ms'lik 2.000 işi, 900 müşterinin de 10 ms'lik 100'er işi var. SQL Server 2022 ya da sonrasını (uyumluluk düzeyi 160 ve üstü) ister, yalnız geçici tabloya yazar.

```sql
SET NOCOUNT ON;
CREATE TABLE #Is (MusteriId int NOT NULL, CpuMs int NOT NULL);
INSERT #Is SELECT 1, 300 FROM GENERATE_SERIES(1, 2000);
INSERT #Is SELECT m.value + 1, 10 FROM GENERATE_SERIES(1, 900) m CROSS JOIN GENERATE_SERIES(1, 100);

WITH Musteri AS (            -- kendi tablonda yalnız bu bölüm değişir
    SELECT MusteriId, COUNT_BIG(*) AS Satir, SUM(CAST(CpuMs AS bigint)) AS Yuk
    FROM #Is GROUP BY MusteriId
), Ozet AS (
    SELECT MusteriId, Satir, Yuk,
           CAST(SUBSTRING(HASHBYTES('SHA2_256', CAST(MusteriId AS varbinary(200))), 1, 4) AS bigint) AS Karma
    FROM Musteri
), Parca AS (
    SELECT n.N, o.Karma % n.N AS P, SUM(o.Satir) AS Satir, SUM(o.Yuk) AS Yuk, MAX(o.Yuk) AS EnBuyuk
    FROM Ozet o CROSS JOIN (VALUES (1),(2),(5),(10),(20),(50),(100)) n(N)
    GROUP BY n.N, o.Karma % n.N
)
SELECT N AS Parca,
       CAST(1.0 * SUM(Satir) / MAX(Satir) AS decimal(6,2)) AS SatiraGoreKat,
       CAST(1.0 * SUM(Yuk)   / MAX(Yuk)   AS decimal(6,2)) AS YukeGoreKat,
       CAST(LEAST(1.0 * N, 1.0 * SUM(Yuk) / MAX(EnBuyuk)) AS decimal(6,2)) AS Tavan
FROM Parca GROUP BY N ORDER BY N;
DROP TABLE #Is;
```

Uydurma tabloda üç satır şöyle çıkıyor:

| Parça | Satıra göre kat | Yüke göre kat | Tavan |
|---:|---:|---:|---:|
| 5 | 4,53 | 1,92 | 2,50 |
| 10 | 7,86 | 2,15 | 2,50 |
| 100 | 34,07 | 2,47 | 2,50 |

Büyük müşteri burada satırların %2,2'si, yükün %40'ı. Satırları sayan biri on parçadan 7,86 kat bekler, yük 2,15 verir. Kâğıttaki 2,17'nin biraz altında kalması karmadan: küçük müşteriler parçalara tam eşit düşmüyor. Sorgu süre ölçmez, yükün nereye düşeceğini sayar.

Kendi verinde `CREATE TABLE`, iki `INSERT` ve `DROP TABLE` satırlarını sil, `Musteri` bölümünün içini günlüğünden doldur. Günlüğün, müşteri başına bir satır yazan `dbo.IsGunlugu` tablosuysa şöyle olur:

```sql
    SELECT MusteriId, SUM(CAST(SatirSayisi AS bigint)) AS Satir, SUM(CAST(SureMs AS bigint)) AS Yuk
    FROM dbo.IsGunlugu
    WHERE Baslama >= '2026-12-23T20:00:00' AND Baslama < '2026-12-24T08:00:00'
    GROUP BY MusteriId
```

İş gece bir kez değil gün boyu çalışıyorsa tarih aralığına en yoğun saati koy. Sorgu günlüğü baştan sona tarayabilir, canlı veritabanı yerine bir kopyada çalıştır.

Yüke göre kat tavanın epey altındaysa önce yerleşimi düzelt: büyüğü ayır ya da eşleme tablosu yaz. Bu fark her zaman kapanmaz. On iki eşit şubeyi on makineye nasıl dağıtırsan dağıt birine iki şube düşer; tavan 10 iken 12 / 2 = 6 katta kalırsın. On birinci makine de bunu değiştirmez; on ikinciyi alınca her makineye bir şube düşer ve 12 kata çıkarsın. Tavanın kendisi istediğin hızın altındaysa onu neyin koyduğuna bak. Makine sayısına eşitse makine ekle. Makine sayısının altındaysa en büyük müşteri koymuştur; onu böl ya da ona hızlı makine ver.

Diyelim bunu yaptın, gece hesabında parçalar artık birbirine yakın sürüyor. Gündüz kullanıcı isteklerini karşılayan sunucularda da yükü eşitledin, hiçbirine ötekilerden fazla iş düşmüyor. İşlemciler boş, istekler yine de bekliyor. Boş bir işlemcinin önünde kuyruk nasıl oluşur?

## Kaynakça

- Amazon Web Services. *Using write sharding to distribute workloads evenly in your DynamoDB table*. DynamoDB belgesi. Erişim: 24 Aralık 2026. [Bağlantı](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html).
- Dean, J. & Ghemawat, S. (2004). *MapReduce: Simplified Data Processing on Large Clusters*. OSDI. Bölüm 3.6, 5.3 ve 5.4. [PDF](https://static.googleusercontent.com/media/research.google.com/en//archive/mapreduce-osdi04.pdf).
- DeWitt, D. J. & Gray, J. (1992). *Parallel Database Systems: The Future of High Performance Database Systems*. Communications of the ACM 35(6), s. 85-98. [PDF](https://pages.cs.wisc.edu/~dewitt/includes/paralleldb/cacm.pdf).
- DeWitt, D. J., Naughton, J. F., Schneider, D. A. & Seshadri, S. (1992). *Practical Skew Handling in Parallel Joins*. VLDB, s. 27-40. Okunan: Wisconsin Üniversitesi teknik raporu TR1098, s. 3. [Bağlantı](https://minds.wisc.edu/items/9e1b846e-6e92-4cc7-b30e-bc6991c31d8a).
- Microsoft. *Partitioned tables and indexes*. SQL Server belgesi. Erişim: 24 Aralık 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci), Windows 11 (10.0.26200). Kuyruktaki sıra: .NET 10.0.13, `dotnet run -c Release`, bir ısınma ve dokuz tekrar, düzenlerin sırası her turda kaydırıldı; hızlanma aynı turun tek iş parçacıklı koşusuna göre; büyük parça baştayken 2,05-2,67, sondayken 1,26-1,97. İşlemci yükü denemeden önce %100, sonra %43. Eşit müşterilerin rastgele dağıtımı Python benzetimidir: yüz müşteride 20.000, 10.000 müşteride 2.000 deneme. Örnek tablo: SQL Server 2025 LocalDB 17.0.4025.3, uyumluluk düzeyi 170; sonuç her koşuda aynıdır. On ayrı makine denenmedi, saatler hesaptır.
