---
article_id: article_7a3177b1-fb80-448c-90db-cd30b8c337a2
title: "Hesap Veriye Giderse Hangi Sonuçların Çöker?"
slug: hesap-veriye-giderse-hangi-sonuclarin-coker
category: yeni-donanim
level: intermediate
reading_order: 29
summary: "Bir satın alma notu, veritabanı taramasını on kat hızlandıran bir bellek istiyor. Elinde bir tablo, üç hız ve üç sorgu var. İmzadan önce her sorgunun yeni süresini kâğıt üzerinde bulabilir misin?"
tags:
  - performans
  - bellek
  - veritabani
  - donanim
  - kaba-hesap
content_hash: sha256:1dd6fc034ce490c79acb3ab24c970d67fc0b10daa8761e1e91a7ce173dc2f830
classification_version: 1
classification_batch: 9
---
## İmza bekleyen not

Ekipten bir satın alma notu geldi, altında senin imzanın yeri boş. İstenen, yeni bir bellek: modüllerinin içinde, yanlarındaki veriyi kendileri işleyebilen çipler var. Not, "Veritabanı taramasını on kat hızlandırıyor. Üç ağır sorgumuzun üçü de tarama, alalım" diye bitiyor.

Ekindeki sayılar şöyle. Sipariş tablosu 100 GB, bir satırı 200 bayt, tamamı bellekte. Bugün işlemci tabloyu saniyede 100 GB hızla okuyor. Yeni bellekte tablo bin çipe eşit dağılmış duracak. Her çip kendi satırlarını okuyor, onları süzebiliyor ve toplayabiliyor; bini birlikte saniyede 1.000 GB tarıyor. Tarama bitince sonuç işlemciye geliyor. Yeni bellekten işlemciye giden her veri gibi o da saniyede 20 GB hızla taşınıyor.

Birinci sorgu binde bir satırı, ikincisi satırların %90'ını olduğu gibi getiriyor. Üçüncüsü bütün satırlardan 81 ilin toplam tutarını çıkarıyor. Bugün üçü de tabloyu baştan sona okuyor ve birer saniye sürüyor. Ekteki deneme de süreyi bu üç hızın belirlediğini gösteriyor. Tablo yeni belleğe taşındıktan sonra her sorgu kaç saniye sürer?

## Üç sorgunun hesabı

Birinci sorgu 0,105 saniyeye iner, ikincisi 4,6 saniyeye çıkar, üçüncüsü 0,1 saniyede biter. Not iki sorguda haklı, birinde ters yönde yanılıyor.

Bugünkü bir saniyeyi yol dolduruyor. İşlemci bir satırı eleyebilmek için önce onu bellekten getirmek zorunda. 100 GB'ın tamamı yoldan geçiyor, sonunda kaç satır kaldığı süreyi değiştirmiyor. Yeni bellekte satıra yanındaki çip bakıyor ve elenen satır yola hiç çıkmıyor. Hesabı böyle verinin durduğu yerde yapmaya **bellek içinde işlem** (processing-in-memory) denir. Kalan satırlar işlemciye bugünkünden beş kat dar bir yoldan geliyor. Tek bölmelik hesap ikiye çıkıyor:

```text
bugün    okunan / 100
yeni     taranan / 1.000 + yoldan geçen / 20
```

| Sorgu | Tarama | Yoldan geçen | Yol | Yeni süre |
|---|---:|---:|---:|---:|
| Binde biri | 0,1 s | 0,1 GB | 0,005 s | 0,105 s |
| %90'ı | 0,1 s | 90 GB | 4,5 s | 4,6 s |
| 81 ilin toplamı | 0,1 s | 1,3 MB | 0,00006 s | 0,1 s |

Üçüncü sorguda her çip kendi satırlarından 81 ara toplam çıkarıyor, işlemci bunları birleştiriyor. İl numarası ile toplam 16 bayt tutarsa bin çipten 1,3 MB gelir.

0,1 dediysen on katı sorgunun tamamına yaydın; on kat hızlanan yalnız tarama. 5 dediysen dar yolu gördün, ama çipte elenen ve toplanan satırları da oradan geçirdin.

Yeni bir donanımın hesapta değiştirdiği satıra **değişen maliyet terimi** (changed cost term) diyelim. Burada taramanın böleni 100'den 1.000'e çıktı, yanına da bir yol terimi eklendi; not yalnız birincisini anlatıyor. İkinci sorguda 4,6 saniyenin 4,5'i artık yolda geçiyor. Çipler iki kat daha hızlansa süre ancak 4,55'e iner. Sorguyu sınırlayan kaynak ortadan kalkmadı, taramadan yola geçti. Buna **yer değiştiren darboğaz** (shifting bottleneck) deniyor. Sipariş ekranında kargo ücreti kısalınca da açılışı yandaki kol belirlemeye başlamıştı.

İki belleğin eşitlendiği yeri 0,1 + x / 20 = 1 verir. x 18 GB, taranan verinin %18'i. Bugün tabloyu baştan sona okuyan bir sorgu yoldan bundan azını geçiriyorsa hızlanır, fazlasını geçiriyorsa yavaşlar. %18 bu üç hıza ait; hızlar değişince aynı denklemi yeniden çözersin.

![Yatay eksen yoldan geçen veri, dikey eksen süre. Bugünkü bellek hep 1 saniye. Yeni bellek 0,1 saniyeden başlayıp düz bir çizgiyle yükseliyor, 18 GB'ta bugünküyle kesişiyor. Binde biri ve 81 toplam 0,1 saniyede, satırların %90'ı 4,6 saniyede.](assets/iki-bellek.svg "Şekil 1 — Aynı tablo, iki bellek")

Şekil 1'de eğik çizginin dikliğini dar yol, başladığı yüksekliği tarama belirliyor. İki süreyi topladık, çünkü sonuç tarama bitince yola çıkıyor. Çipler satırları taradıkça gönderseydi iki iş üst üste biner, talep tahmini programındaki gibi uzun süren kalırdı: ikinci sorgu 4,5 saniye, sınır %20.

## Müşteriyle eşleştirmek

Notta olmayan dördüncü bir sorgun daha var. Müşterinin bölgesi ayrı bir tabloda duruyor; o tablo 10 GB, satırı yine 200 bayt. Sorgu her siparişi müşterisiyle eşleştirip bölgelerin toplam tutarını çıkarıyor, sonuç birkaç satır. Bugün iki tablo da baştan sona okunuyor: 110 GB, 1,1 saniye. Yeni bellekte ikisinin satırları da çiplere rastgele dağıtılacak. Çipler arasında yol yok, biri ötekinin verisini göremiyor. Eşleştirme işinin kendisini, nerede yapılırsa yapılsın, sıfır say. Dördüncü sorgu hızlanır mı?

Bir çipteki siparişin müşterisi neredeyse her zaman başka bir çipte duruyor ve ikisi ancak işlemcide buluşabiliyor. Sonuç birkaç satır da olsa, eşleşecek veri önce dar yoldan geçecek. Ne kadarının geçeceğini soruda söylemedik ve cevap ona göre değişiyor. İki tablonun bütün satırları giderse yoldan 110 GB geçer. Süre 0,11 + 5,5 = 5,61 saniye olur, bugünkünün 5,1 katı. Oysa toplam için satırın hepsi gerekmiyor: siparişten müşteri numarası ile tutar, müşteriden numara ile bölge yeter. Satır başına 16 bayttan 550 milyon satır 8,8 GB eder, taranan verinin %8'i. Süre 0,11 + 0,44 = 0,55 saniyeye, bugünkünün yarısına iner.

Satırları yola hiç çıkarmamak da mümkün. Tabloları rastgele değil müşteri numarasına göre dağıtırsan her sipariş müşterisinin yanına düşer. Her çip bölge toplamlarını kendisi çıkarır, yoldan yalnız onlar geçer ve sorgu 0,11 saniyede biter.

![Solda satırlar rastgele dağılmış: siparişler çip A'da, müşterileri çip B'de; iki çipten işlemciye kalın oklar iniyor. Bütün satır giderse 5,61, satırın 16 baytı giderse 0,55 saniye. Sağda her çipte siparişler müşterileriyle birlikte; ince oklarla yalnız toplamlar iniyor, 0,11 saniye.](assets/eslesme-nerede.svg "Şekil 2 — Aynı eşleştirme, iki yerleşim")

Sonucun boyu yetmiyor, yoldan geçen her baytı sayman gerekiyor. Yerleşim de bedelsiz değil. Bir tabloyu tek bir numaraya göre dağıtabilirsin; Şekil 2'nin sağındaki siparişleri ürünleriyle eşleştiren başka bir sorgu yine işlemciden geçer.

## Kurgu olmayan bir bellek

Buraya kadarki hızlar kurguydu. UPMEM'in gerçek modüllerinde her bellek bölümünün yanında küçük bir işlemci var. Bu birimler de birbirine doğrudan veri yollayamıyor, her şey ana işlemciden geçiyor (Gómez-Luna vd., 2021). Bir araştırma ekibi 2.048 birimi 16 çekirdekli bir sunucu işlemcisiyle yarıştırdı (Frouzakis vd., 2025). 8 GB veriden satırların %20'sini seçen iş, yalnız birimlerin çalıştığı süreye bakınca 4,5 kat hızlı çıktı. Verinin birimlere kopyalanması ile sonucun dönüşü eklenince işlemcinin gerisine düştü. Başka bir ekibin 128 GB'lık denemesinde de seçmenin süresinin %80'inden fazlası bu taşımaya gitti (Lee vd., 2025).

Aynı donanım, veritabanı kıyaslamalarında kullanılan beş TPC-H sorgusunun dördünde ise işlemciyi geçti. Beşinin ortalaması 3,9 kat ve bu sürelerde de kopyalama ile dönüş var; karşılarında ticari bir veritabanı değil PyArrow kitaplığı koşuyordu. Geride kalan, satırları süzüp tek bir toplam çıkaran sorguydu. Yazarlara göre süzmek küçük bir iş, veriyi birimlere taşımak kadar tutuyor. Öne geçen sorguların üçünde kazancı eşleştirmeye, birinde işlemciyi çok uğraştıran ara sonuçlara bağlıyorlar.

Demek ki önce bugünkü süreyi neyin doldurduğunu bilmen gerekiyor: yol mu, satır başına yapılan iş mi? Bizim üç sorguda bunu yol diye verdik. Bir dizüstünde SQL Server bellekteki bir tabloyu tek çekirdekle süzerken saniyede 2,5 GB ilerledi; tek çekirdek düz bir bellek bloğunu ise 11,2 GB hızla okuyabiliyordu (15'er koşunun ortancaları, makine başka işlerle doluydu). Yolda yer vardı, süreyi satır başına yapılan iş tutuyordu. Böyle bir sorguda yukarıdaki iki bölme kazancı vermez. Satıcıya çiplerin saniyede kaç satırı koşuldan geçirdiğini, kaç satırı eşleştirdiğini sorarsın.

## Nota yazılacak cevap

Notta "on kat", tablonun bugünkü okunuşuna göre. Aynı sorguları elindeki bellekte en iyi hâline getirip karşılaştırmayı yeniden yap.

Birinci sorgunun koşuluna göre sıralı ve bütün sütunları taşıyan bir indeks varsa işlemci 100 GB yerine 0,1 GB okur, sorgu 0,001 saniyede biter. Yeni bellek bunun yanında 105 kat yavaş. Üçüncü sorgu 200 baytın yalnız 16'sını, il ile tutarı kullanıyor. Satırları değil sütunları art arda saklarsan (SQL Server'da columnstore indeks) sıkıştırma hiç yapmadan bile 8 GB okunur, 0,08 saniye. Yeni bellekte de sütunları art arda saklarsan süre 0,008'e iner ve on kat geri gelir, ama artık 0,9 saniye değil 0,07 saniye kazandırıyordur.

Tabloyu taşımanın da bedeli var. 100 GB aynı dar yoldan 5 saniyede yüklenir. Birinci sorgu her çalıştığında 0,895 saniye kazandırdığına göre bunu altıncı çalıştırmada çıkarır. Tabloyu her seferinde yeniden yüklersen, süresini yolun doldurduğu böyle bir tarama 5,1 saniye sürer ve bedelini hiç çıkarmaz. İşlemciyi satır başına çok uğraştıran bir sorgu ise, öne geçen dört TPC-H sorgusu gibi, yüklemeye rağmen kazanabilir.

Taşınan tablonun eski hızı kalmaz; işlemci onu artık saniyede 20 GB'la okur. İkinci sorgu bir saniyede kalsın istiyorsan tablonun olağan bellekte ikinci bir kopyasını tutman gerekir. Tek satır okuyan istekler de aynı kopyayı isteyebilir, çünkü UPMEM'de birim çalışırken işlemci o bellek bölümüne giremiyor. Önerilen bellek de böyleyse böyle bir okuma 0,1 saniyelik taramanın bitmesini bekler; ikinci sorguda ardından gelen 4,5 saniyelik dönüş de aynı dar yolu doldurduğu için bekleme 4,6 saniyeye kadar uzayabilir.

Nota şimdilik şunu yazarsın: birinciye indeks, üçüncüye sütunlu saklama, ikinci olduğu yerde kalsın. Bellek, koşulu günden güne değiştiği için indeks kuramadığın sorgular çoğalırsa yeniden konuşulur. O sorguların da çok tarayıp yoldan az veri geçirmesi, tablonun da o bellekte kalması gerekir. SQL Server'ın böyle bir belleği kullanabildiğini doğrulayamadık, onu satıcıya sor.

## Önceki hesaplara dönünce

Bugüne kadarki hesaplarda okunan her bayt işlemciye giden yoldan geçiyordu. Çöken varsayım bu. Yolun hızını tavan sayan sonuçlar da onunla birlikte gidiyor: talep tahmini programında çatının eğik kısmını o yol çiziyordu. Veri çipte elenip toplanıyorsa bu tavan kalkar, yerine çiplerin kendi sınırları gelir.

Enerji dökümünde de değişen satır belli. Bir sayıyı ana bellekten getirmek 650 ile 1.300, bir komut 70 pJ'ydi. Alt ucu al: sayı başına dört komut koşan rapor 650 + 280 = 930 pJ harcar. Özel çip komutların 280'ini siler, kazanç 930 / 650 = 1,4 kat. Veriyi yola çıkarmayan bellek getirmenin 650'sini siler, kazanç 930 / 280 = 3,3 kat; ikisinin kendi harcamasını sıfır saydık. Sayı başına yirmi komutta toplam 2.050 olur ve sıra döner: özel çip 2.050 / 650 = 3,2, bellek 2.050 / 1.400 = 1,5 kat. Getirmek üst uca yaklaştıkça iki işte de çipin kazancı küçülür, belleğinki büyür.

Öteki sonuçlar yeni sayılarla yerinde duruyor. Birinci sorgunun bugünkü bir saniyesi 1,6 saniyelik bir raporun içinde olsun, kalan 0,6 saniyeyi işlemcideki sıralama tutsun. Rapor 0,6 + 0,105 = 0,705 saniyeye iner, 2,3 kat hızlanır; tarama hiç sürmeseydi bile 2,7 katı geçemezdi. Raporu uzaktan açan kullanıcının beklediği 110 ms'lik gidiş dönüşe de sunucunun belleği dokunamaz.

Little yasasından çıkan tavan da kalıyor. Çipler bir sorgunun sonucu gitmeden ötekine başlamıyorsa içeride hep tek sorgu bulunur ve birincisinden saniyede en çok 1 / 0,105 = 9,5 tane biter. Saniyede 12 tane gelirse sıra, iki yüz iş parçacığı dolan sipariş sunucusundaki gibi uzar.

## Aynı bütçeden iki istek

Notun altında, bellekle ilgisi olmayan iki satır daha var; onlara da hangi terimin değiştiğini sorabilirsin. Puanlama servisi bir ekran kartı istiyor. Bugün tek çekirdek bir satırı 5 ns'de puanlıyor. Kart her gönderimde 40 µs sabit süre, satır başına taşıma dahil 1 ns harcıyor. Gündüz gelen her istekte 4.000 satır hazır oluyor, gece 100.000 satırlık listeler işleniyor.

Öteki satır gece raporu için. Rapor önbelleğe sığmayan 200 GB'ı bellekten bir kez okuyor ve her baytla 2 işlem yapıyor. İşlemci saniyede 400 milyar işlem yapabiliyor, yol saniyede 50 GB taşıyor. Satıcı aynı paraya ister iki kat hızlı işlemci, ister iki kat geniş yol veriyor. Kart ne zaman işe yarar, rapor için hangisini alırsın?

Kart gündüz geride kalır, gece öne geçer. 4.000 satırı çekirdek 20 µs'de, kart 40 + 4 = 44 µs'de bitirir; 100.000 satırda 500'e karşı 140 µs. Kart satır başına 5 − 1 = 4 ns kazandırdığı için 40 µs'lik, yani 40.000 ns'lik bedel 10.000 satırda çıkar. 40.000'i 5'e bölmek 8.000 verir ve kartın kendi 1 ns'sini atlar.

Rapor için yolu alırsın. 400 milyar işlem 1 saniye, 200 GB'ın gelmesi 4 saniye tutuyor; ikisi üst üste bindiğinden rapor 4 saniye sürüyor. Hızlı işlemci 1'i 0,5'e indirir, rapor 4'te kalır. Geniş yol raporu 2 saniyeye indirir. Her baytla 2 yerine 16 işlem yapsaydı hesap 8 saniye tutardı ve bu kez işlemciyi alırdın.

## Sıradaki notlar için

Yeni bir donanım haberinde aynı iki şeyi ara: hangi terim değişiyor, hangisi yerinde kalıyor. CXL (Compute Express Link) belleği işlemciye ek bir bağlantı üzerinden takıyor ve sunucuya daha çok veri sığdırıyor. Meta'nın kendi ölçümünde bu bellek, yol %60 doluyken yerel bellekten %59 geç yanıt verdi (234 ns'ye karşı 372) ve bandı 10,7 kat dardı (Gholkar vd., 2026). Belleğe zaten sığan sipariş tablosunun taramasını hızlandırmaz; sığmadığı için diskten okunan bir tabloda işe yarayabilir.

| Donanım | Değişen terim | Yerinde kalan | Elimizdeki kanıt | Fikrimizi ne değiştirir |
|---|---|---|---|---|
| Bellek içinde işlem | Taramanın hızı | Yoldan geçen veri, taramanın payı | Ölçülmüş, 2021-2025; tek ürün ailesi | Yükleme her seferinde ödendiği hâlde hızlanan, yalnız süzen bir sorgu |
| CXL ile eklenen bellek | Sığan veri | Uzak bellek geç yanıt verir | Ölçülmüş, 2026; Meta'nın kendi sunucuları | Yük altında yerel bellekle eşit gecikme |
| CXL ile sunucuların paylaştığı bellek | Belleğin hangi sunucuya ait olduğu | Uzak bellek geç yanıt verir | Haber, Aralık 2026; adı verilen tek sağlayıcı Alibaba Cloud (Tom's Hardware, 2026) | Bağımsız bir ekibin üretimde yaptığı ölçüm |
| Tek işe göre yapılmış çip | Komutların enerjisi | Veriyi getirmek, hızlanan pay | Ölçülmüş, 2017; Google'ın kendi çipi (Jouppi vd., 2017) | Bayt başına tek işlemli bir işte, taşınan veri azalmadan gelen büyük kazanç |

Son sütunda, hangi ölçümü görürsek yanıldığımızı kabul edeceğimiz yazıyor. Önüne gelen teklif için beşinci satırı kendin yazabilirsin.

## Kendi sorgularınla

Aşağıdaki iki dosya aynı hesabı SQL Server'ın kendi sayaçlarından yapıyor. SQL Server 2022 ya da sonrası gerekir, bu sürümlerin LocalDB'si yeter. `kur.sql` küçük bir deneme veritabanı doldurup dört sorguyu ikişer kez çalıştırır: satırların binde biri, %90'ı, bir toplama, bir eşleştirme.

```sql
SET NOCOUNT ON;
ALTER DATABASE CURRENT SET AUTO_CLOSE OFF;   -- LocalDB boşta kapanınca sayaçlar silinir
CREATE TABLE dbo.Musteri(Id int PRIMARY KEY, Bolge tinyint NOT NULL,
    Dolgu char(100) NOT NULL DEFAULT 'm');
CREATE TABLE dbo.Siparis(Id int PRIMARY KEY, MusteriId int NOT NULL, Durum smallint NOT NULL,
    Tutar money NOT NULL, Dolgu char(170) NOT NULL DEFAULT 's');
INSERT dbo.Musteri(Id, Bolge) SELECT value, value % 10 FROM GENERATE_SERIES(1, 20000);
INSERT dbo.Siparis(Id, MusteriId, Durum, Tutar)
SELECT value, value % 20000 + 1, value % 1000, value % 500 FROM GENERATE_SERIES(1, 500000);
GO
SELECT * FROM dbo.Siparis WHERE Durum = 7;
GO 2
SELECT * FROM dbo.Siparis WHERE Durum < 900;
GO 2
SELECT Durum % 10 AS G, SUM(Tutar) AS T FROM dbo.Siparis GROUP BY Durum % 10;
GO 2
SELECT m.Bolge, SUM(s.Tutar) AS T FROM dbo.Siparis s
JOIN dbo.Musteri m ON m.Id = s.MusteriId GROUP BY m.Bolge;
GO 2
```

`yolda-kac-bayt.sql` yalnız okur. Yakın zamanda çalışmış sorguların kaç bayt okuyup kaç bayt döndürdüğünü bulur, iki belleğin süresini birbirine böler.

```sql
SET QUOTED_IDENTIFIER ON;
GO
-- GB/s: bugünkü yol, yeni belleğin iç taraması, yeni bellekten işlemciye gelen yol
DECLARE @bugun float = 100, @ic float = 1000, @yol float = 20;
WITH XMLNAMESPACES (DEFAULT 'http://schemas.microsoft.com/sqlserver/2004/07/showplan'),
q AS (
  SELECT TOP (50) s.*, TRY_CAST(p.query_plan AS xml) AS [plan],
         SUBSTRING(t.text, s.statement_start_offset / 2 + 1, 60) AS sorgu
  FROM sys.dm_exec_query_stats s
  CROSS APPLY sys.dm_exec_sql_text(s.sql_handle) t
  CROSS APPLY sys.dm_exec_text_query_plan(s.plan_handle, s.statement_start_offset, s.statement_end_offset) p
  WHERE p.dbid = DB_ID() AND t.text NOT LIKE '%dm_exec_query_stats%'
  ORDER BY s.total_logical_reads DESC),
b AS (
  SELECT sorgu, execution_count AS kez, total_physical_reads AS diskten,
    total_elapsed_time / 1000.0 / execution_count AS sure,
    total_logical_reads * 8192.0 / execution_count AS okunan,
    1.0 * total_rows / execution_count
      * [plan].value('(//QueryPlan/RelOp/@AvgRowSize)[1]', 'float') AS sonuc,
    [plan].exist('//RelOp[contains(@LogicalOp, "Join")]') AS eslesme,
    [plan].exist('//RelOp[@PhysicalOp = "Nested Loops"]') AS dongu
  FROM q
  WHERE [plan].exist('//StmtSimple[@StatementType = "SELECT"]') = 1)
SELECT LEFT(sorgu, 46) AS sorgu, kez, diskten,
  CAST(okunan / 1e6 AS decimal(12,3)) AS okunan_MB, CAST(sonuc / 1e6 AS decimal(12,3)) AS sonuc_MB,
  CAST(sure AS decimal(12,1)) AS sure_ms, CAST(okunan / @bugun / 1e6 AS decimal(12,1)) AS yol_ms,
  CASE WHEN okunan >= 1e6 AND dongu = 0 AND eslesme = 0
       THEN CAST(okunan / @bugun / (okunan / @ic + sonuc / @yol) AS decimal(6,2)) END AS kac_kat,
  CASE WHEN okunan < 1e6 THEN N'zaten az okuyor'
       WHEN dongu = 1 THEN N'aynı sayfa çok kez sayılmış: planı aç'
       WHEN eslesme = 1 THEN N'yoldan ne geçeceğini kendin say'
       WHEN okunan / @bugun > okunan / @ic + sonuc / @yol THEN N'aday' ELSE N'yavaşlar' END AS karar
FROM b ORDER BY okunan DESC;
```

```text
sqlcmd -S "(localdb)\MSSQLLocalDB" -Q "CREATE DATABASE deneme"
sqlcmd -S "(localdb)\MSSQLLocalDB" -d deneme -i kur.sql -o nul -f 65001
sqlcmd -S "(localdb)\MSSQLLocalDB" -d deneme -i yolda-kac-bayt.sql -W -f 65001
sqlcmd -S "(localdb)\MSSQLLocalDB" -Q "DROP DATABASE deneme"
```

Son satırı işin bitince çalıştır; deneme veritabanı diskte yarım GB kadar yer tutuyor. Kâğıtta ilk üç sorgu için 9,5, 0,22 ve 10 kat bulursun. Bizde betik 9,54, 0,22 ve 10,00 yazdı; ilkinde dönen pay tam binde bir çıkmadığı için küsurat oynuyor. Eşleştirmede sayı vermez, çünkü yoldan neyin geçeceği SQL Server'ın sayaçlarında yazmaz.

1. İkinci dosyayı kendi veritabanında, uygulamanın bir süredir çalıştığı bir test sunucusunda koş. `VIEW SERVER PERFORMANCE STATE` izni ister (Microsoft, 2026). Sorguları yeniden çalıştırmaz, yalnız sayaçlarını okur; yine de planları açtığı için canlı sunucuda yoğun saatte koşma. `@bugun`'e, daha önce `cati.cs`'in ilk satırda "yol" diye yazdığı hızı koy; o programı da sunucu boşken çalıştır. Öteki ikisi tekliften gelir. Elinde teklif yoksa olduğu gibi bırak; o zaman `karar` sütununa değil, `sonuc_MB`'nin `okunan_MB`'ye oranına bak. Oran ne kadar küçükse sorgu yoldan o kadar az veri geçiriyordur.
2. `sure_ms` sorgunun ölçülen ortalama süresi, `yol_ms` okuduğu verinin bellek yolunda geçireceği süre. İlki ikincinin birkaç katıysa bugünkü süreyi yol belirlemiyordur, o sorgunun `kac_kat` sayısını kullanma. Çok satır döndüren sorguda `sure_ms`'e satırları istemciye yollamak da girer. Deneme tablosu küçük, 100 GB/s de kurgu olduğu için orada ikisi zaten tutmaz.
3. `diskten` sıfırdan büyükse veri bellekte değilmiş, o satırı geç. `sonuc_MB` planın tahmin ettiği satır genişliğinden geliyor, uzun metin sütunlarında yanılabilir. Toplama sorgularında betik yalnız sonucu sayar. Grup çoksa her çipin yollayacağı ara toplamları da ekle: grup sayısı × çip sayısı × 16 bayt, en çok okunan satır sayısı × 16 bayt. "Aynı sayfa çok kez sayılmış" satırına güvenme: döngüyle eşleştiren bir sorgu, 100 MB'lık tabloda 8.804 MB okumuş göründü.
4. "Aday" çıkan sorguya teklif aramadan önce uygun bir indeks ya da sütunlu saklama ile okunanın ne kadar azaldığına bak.

Listenin başındaki sorguyla Teknoloji Föyü'nün ilk iki satırını birlikte doldur. Kurgusal bir fatura raporunda şöyle görünürler:

| Föyün satırı | Fatura raporu |
|---|---|
| İş birimi ne, en yoğun anda kaç tane? | Bir rapor, dakikada 6 |
| İş birimi başına kaç bayt taşınıyor, kaç gidiş dönüş var? | Bellekten işlemciye 50 GB; sunucudan ekrana 0,1 GB, bir gidiş dönüş |

İki satırı çarpınca yolların ne kadar dolduğu çıkıyor. Dakikada 6 rapor bellek yolundan saniyede 5 GB geçirir; yol 25 GB taşıyorsa beşte biri dolar. Ağdan saniyede 0,01 GB geçer, 1,25 GB'lık hattın %1'i bile değil. Bellek yolu dakikada 30 raporda dolar, ağ çok daha sonra. Bugün yolun beşte dördü boşken alınacak yeni bellek tek bir raporu kısaltabilir, ama daha çok rapora yer açmak için gerekmez. Senin sayıların bir yolu %100'ün üstünde gösteriyorsa ya aynı sayfalar birden çok kez sayılmıştır ya da yoğun andaki sayıyı fazla almışsındır. Deneme tablolarıyla kendi listene bakmak yarım saat tutar; izin istemen gerekiyorsa onu önceden al.

Föyün beş satırını da artık en az bir kez doldurdun, ama her seferinde hangi satıra bakacağın baştan belliydi. Hesap föyün hazır. Kimse sana ipucu vermeden kullanabilir misin?

## Kaynakça

- Frouzakis, M. ve ark. (2025). *PIMDAL: Mitigating the Memory Bottleneck in Data Analytics using a Real Processing-in-Memory System*. Ön baskı. Şekil 24 ve 26. [arXiv:2504.01948](https://arxiv.org/abs/2504.01948).
- Gholkar, N. ve ark. (2026). *Vistara: Making CXL Real. Full Path From ASIC Design and OS Support to Hyperscale Deployment*. ISCA 2026, s. 703-717, Tablo IV. Üreticinin kendi ölçümü. [doi:10.1109/isca66397.2026.00061](https://doi.org/10.1109/isca66397.2026.00061).
- Gómez-Luna, J. ve ark. (2021). *Benchmarking a New Paradigm: An Experimental Analysis of a Real Processing-in-Memory Architecture*. Ön baskı. Bölüm 2.1. [arXiv:2105.03814](https://arxiv.org/abs/2105.03814).
- Jouppi, N. P. ve ark. (2017). *In-Datacenter Performance Analysis of a Tensor Processing Unit*. ISCA '17, s. 1-12. [doi:10.1145/3079856.3080246](https://doi.org/10.1145/3079856.3080246).
- Lee, I-T. ve ark. (2025). *PIM or CXL-PIM? Understanding Architectural Trade-offs Through Large-Scale Benchmarking*. Ön baskı. Şekil 2b, UPMEM'de 512 birime kadar. [arXiv:2511.14400](https://arxiv.org/abs/2511.14400).
- Microsoft (2026). *sys.dm_exec_query_stats (Transact-SQL)*. 2 Kasım 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/system-dynamic-management-views/sys-dm-exec-query-stats-transact-sql).
- Tom's Hardware (2026). *The CXL state of play in 2026*. 15 Aralık 2026. [Bağlantı](https://www.tomshardware.com/pc-components/dram/the-cxl-state-of-play-in-2026-ddr4-returns-to-servers-no-certified-switches-yet-and-memory-pooling-limited-to-one-confirmed-deployment).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek), Windows 11 (26200), SQL Server 2025 LocalDB (17.0.4025.3), Python 3.14.7. Süzme: 500.000 satırlık uydurma tablo, `MAXDOP 1`, 15 tekrar, ortanca 40,1 ms (35,3-45,2). Düz okuma: 800 MB'lık bellek bloğunda `bytes.find`, 15 tekrar, saniyede 4,6-12,6 GB. İşlemci yükü yaklaşık %67. Çok çekirdekli tarama ölçülmedi. "Kendi sorgularınla" bölümündeki katlar aynı LocalDB sürümünde, iki dosyanın yazıdaki hâliyle birer koşudan; 8.804 MB'lık okuma `INNER LOOP JOIN` ile zorlanan tek sorgudan. Bellek içinde işlem yapan bir donanım denenmedi.
