---
article_id: article_6fb91bf1-b15c-4294-ace0-a8572e17fb51
title: "Dün 40 ms, Bugün 40 Saniye: Kod Aynıysa Ne Değişti?"
slug: dun-40-ms-bugun-40-saniye
category: disk-ve-mesafe
level: intermediate
reading_order: 24
summary: "Aynı rapor bir müşteride 40 ms, ötekinde 40 saniye sürüyor; kod, indeks ve sunucu aynı. Elindeki birkaç sayıyla büyük raporun süresini kendin tahmin edecek, sonra tahminini kendi veritabanında sınayacaksın."
tags:
  - performans
  - veritabani
  - sql-server
  - kaba-hesap
content_hash: sha256:d89e9f22c6e6774f3b44be7fd4e6166986b2657017a5ad97b17d5740f7be5918
classification_version: 1
classification_batch: 8
---
## İki müşteri, aynı rapor

Bir rapor, seçtiğin müşterinin hareketlerini toplayıp ekrana iki sayı yazıyor: hareket sayısı ve toplam tutar. Dün 1.000 hareketi olan bir müşteride 40 ms sürdü. Bugün 1 milyon hareketi olan bir müşteride 40 saniye sürüyor.

Ekip ilk akla gelenlere bakmış. Arada sürüm çıkmadı, sunucu yeniden başlamadı, tablo büyümedi; kilit ya da sırada bekleyen iş yok. Raporu yineleyince iki süre de değişmiyor. Geriye tablonun kendisi kalıyor. İçinde 50 milyon satır var ve belleğe sığmıyor, yani veri her seferinde diskten geliyor. Müşteri numarasında bir indeks var, ama tutar o indekste değil. Hareketler geliş sırasıyla yazıldığı için bir müşterinin satırları tablonun her yanına dağılmış. Bu tabloyu baştan sona okuyan bir sorgu aynı sunucuda 2 saniye sürüyor.

Ekipten biri "bin kat satır, bin kat süre" diyor, bir başkası bir şeyin bozulduğunu düşünüyor. İndekslere, sorgu metnine ve donanıma dokunmadan büyük müşterinin raporu kabaca kaç saniye sürmeli?

Çarpma 40 saniyeyi tutturuyor, bozulan bir şeyin izine de rastlanmamış. İkisinden hangisinin haklı olduğu, bu rapordan beklenmesi gereken süreye bağlı.

## Satır başına düşen süre

Kabaca 2 saniye. 40 saniye bir arızadan gelmiyor, raporun bugün gittiği yolun süresi. 40 ms'yi 1.000 satıra bölersen satır başına 40 mikrosaniye düşer, 1 milyon satır da 40 saniye eder. Tahminden on kat hızlı çıkan fatura denemesi, saatin hesaptaki işi ölçmediğini göstermişti. Burada hesap saatle tutuyor, demek iki rapor da aynı işi yaptı: müşterinin satırlarını indeksten buldu, tutarı almak için her satırda tabloya ayrıca uğradı. Büyük müşteride yapılması gerekenin bu iş olup olmadığını çarpma söylemez.

Aynı sonuca götüren ikinci yol tarama, yani tabloyu baştan sona okumak. O yolda kaç satır eşleşirse eşleşsin her sayfa bir kez okunur ve rapor 2 saniye sürer. Satır satır gidilen ilk yola indeks yolu diyelim. İki sürenin eşitlendiği geçiş noktası eldeki sayılardan çıkıyor: 2 saniye / 40 mikrosaniye = 50.000 satır, tablonun binde biri. Dünkü müşteri bunun ellide birinde, bugünkü yirmi katında (Şekil 1). "Bin kat satır, bin kat süre" diyen çarpmada yanılmadı, indeks yolunu tek yol saydı.

![İki ekseni de logaritmik grafik: yatayda eşleşen satır, düşeyde süre. İndeks yolu satır başına 40 µs ile 1.000 satırda 40 ms, 1 milyon satırda 40 s sürüyor. Tarama her yerde 2 s. Çizgiler 50.000 satırda, geçiş noktasında kesişiyor; dünkü müşteride tarama 50 kat, bugünkü müşteride indeks yolu 20 kat uzun.](assets/iki-yolun-suresi.svg "Şekil 1 — Müşteri büyüdükçe iki yolun süresi")

SQL Server'da yolu sorgu eniyileyicisi seçer. İlk planı kurarken yolları çalıştırıp yarıştırmaz; her birine okunacak sayfalardan ve işlemci işinden bir maliyet biçer, düşük olanı alır. Maliyet, eşleşecek satır sayısına bağlı; o sayı ise sorgu bitmeden bilinmiyor. Eniyileyici onun yerine bir **satır sayısı tahmini** (cardinality estimation) koyar. Tahmini istatistikten, yani kolondaki değerlerin daha önce çıkarılmış özetinden okur.

Açılışta söylenmeyen bilgi şu: rapor ilk kez küçük müşteriyle çağrılmıştı. Eniyileyici 1.000 satır bekledi, indeks yolunu seçti ve haklıydı. Plan kurmak da iş olduğundan SQL Server biten planı saklar, aynı deyim yeniden gelince onu kullanır. Müşteri numarası sorguya parametre olarak girdiği için deyim her müşteride aynıdır. Böylece ilk çağrıdaki değere göre kurulan plan sonraki değerlere de uygulanır; buna **parametreye göre saklanan plan** (parameter sniffing) denir. Bugün numara değişti ama hesap yeniden yapılmadı. Saklanan planı atıp ilk çağrıyı büyük müşteriyle yapsaydın, indekse ve sorguya dokunmadan 2 saniyeyi görürdün.

Bunu 2 milyon satırlık uydurma bir tabloda denedik; tablo 26.361 sayfa. Önce 1.000, sonra 1 milyon satırlık müşteriyi çağırınca büyük rapor 3.064.237 sayfa okudu. Bu sayı tablonun kendisinden kat kat büyük, çünkü aynı sayfaya her uğrayış yeniden sayılıyor; satır başına üç okuma düşüyor. Sırayı ters çevirince aynı rapor 26.361 sayfada bitti. Kod ve veri değişmemişti. Yordam yerine parametreli metin (`sp_executesql`) gönderdiğimizde de büyük müşteri indeks yolunda kaldı; EF Core'u ayrıca denemedik.

SQL Server 2022'den beri, uyumluluk düzeyi 160 ve üstündeyse, müşteri boyları çok farklı olduğunda aynı deyim için birden çok plan saklanabiliyor. Bizim tabloda bu özellik devreye girmedi; tek satırlık 2.000 müşteri ekleyince girdi ve büyük müşteri taramaya geçti. Sende devrede olduğunu varsaymadan sondaki listeye bak.

Sayfa sayısını süre gibi okuma. Süreleri aynı boyda ikinci bir tabloda ölçtük; tablo belleğe sığıyordu. Büyük müşteride indeks yolu taramanın 121 katı sayfa okudu ama 4,3 katı sürdü: 1.612 ms'ye karşı 371 ms (20 koşunun ortancası). Bellekteki bir sayfaya yeniden uğramak ucuz.

Ters sıranın bedelini küçük müşteri öder. Sunucu gece yeniden başlamış, sabah ilk raporu büyük müşteri açmışsa plan ona göre kurulur; 1.000 satırlık müşteri de 2 saniye, yani 50 kat uzun bekler.

## Birleşen müşteri kayıtları

Planı her çağrıda yeniden kurdurabilirsin. Sorgunun sonuna `OPTION (RECOMPILE)` eklersin; küçük müşteri indeks yoluyla, büyük müşteri taramayla gider. Karşılığında her çağrıda planlama süresi ödersin. Tek tabloluk sorgumuzda bu yaklaşık 1,9 ms tuttu. Bir büyük rapora 1.000 küçük rapor düşüyorsa bütün raporların toplam süresi 80 saniyeden 44 saniyeye iner. Büyük müşteride kazanılan 38 saniye 20.000 çağrının planlamasını karşılar; o müşteri daha seyrek geliyorsa onu ayrı bir yordama gönder, her yordam kendi planını saklar.

Rapor bir ay böyle çalışsın. Bir sabah iki müşteri kaydı birleştiriliyor: tabloda duran 200.000 eski hareketin müşteri numarası, daha önce hiç kullanılmamış bir numarayla değişiyor. Satırlar yerinden oynamıyor, hâlâ dağınıklar. İstatistik en son dün akşam yenilenmiş. Yeni numaranın raporunu açıyorsun, plan o anda kuruluyor. Bu rapor kaç saniye sürer?

Rapor taramayla giderse 2 saniye sürer. İndeks yolundan giderse 200.000 satırın her biri için 40 mikrosaniye öder. Planı kuran eniyileyici bu ikisinden birini seçecek.

8 saniye sürer. Eniyileyici plan kurarken tabloyu saymaz, dün akşamın istatistiğine bakar; yeni numara orada yok. Çok az satır bekleyip indeks yolunu seçer, rapor da 200.000 × 40 mikrosaniye öder. 2 saniye beklemek makul, çünkü plan bu müşteri için kuruluyor. Ama planı yeniden kurmak satırları yeniden saymak anlamına gelmiyor. İlk iki müşteride bu fark görünmüyordu; istatistik ikisinin satır sayısını da doğru biliyordu.

Aynı şeyi kendi tablomuzda 40.000 satırla yaptık. Eniyileyici 1 satır bekledi, rapor 120.073 sayfa okudu; istatistiği yenileyince 26.361 sayfaya indi. SQL Server istatistiği kendisi de yeniler, ama ancak değişiklikler bir eşiği aşınca. Büyük tablolarda eşik, satır sayısının 1.000 katının kareköküdür. 50 milyon satırda yaklaşık 224.000 değişiklik eder ve 200.000 bunun altında kalır.

## Rapora bir süre sözü verince

Müşterilere raporun en geç 5 saniyede geleceği söylenmiş olsun. Üç seçeneğin süresini en küçük ve en büyük müşteride, bir de tahminin tutmadığı durumda yan yana koyabilirsin:

| Seçim | 1.000 satır | 1 milyon satır | 200.000 satır, istatistikte yok | 1.000 küçük + 1 büyük rapor |
|---|---|---|---|---|
| Hep indeks yolu | 40 ms | 40 s | 8 s | 80 s |
| Her çağrıda yeni plan | 42 ms | 2 s | 8 s | 44 s |
| Hep tarama | 2 s | 2 s | 2 s | 2.002 s |

Hep indeks yolu büyük müşteride sözü bozar. Yeni plan iki müşteride de iyi, ama istatistiğin tanımadığı müşteride o da indeks yolunun süresine düşüyor. Tarama küçük müşteride en kötüsü; süresi ise hiçbir tahmine bağlı değil. Tahmin yanıldığında da süresi sınırlı kalan planı almaya **sağlam seçim** (robust plan choice) denir. `OPTION (OPTIMIZE FOR (@m = …))` planı, gelen değer ne olursa olsun, üç noktanın yerine yazdığın değere göre kurdurur; oraya büyük müşterinin numarasını yazarsan herkes taramayla gider.

İşlemci de `if`'in ne tarafa gideceğini tahmin edip yola çıkıyordu. Tahmin tutmazsa yaptığını atıp öteki yana dönüyor, her yanılma aşağı yukarı aynı bedeli ödetiyordu. Bu plan yola çıktıktan sonra dönmez; milyonuncu satırda da indeks yolundadır. Yanılmanın bedeli satırla büyüdüğü için tahminin ne sıklıkta tuttuğunu bilmek karar vermeye yetmiyor. Leis ve arkadaşları (2015) PostgreSQL'de bunun bir örneğini gösterdi: eniyileyici, her satır için öteki tabloyu baştan sona gezen indekssiz iç içe döngüyü seçebiliyordu. Tahmin tutunca kazancı çok küçük, tutmayınca kaybı çok büyüktü. Bu birleştirme türünü kapatınca 113 sorgudan zaman aşımına uğrayan kalmadı, hiçbiri de yavaşlamadı.

Bizim raporda sağlam seçimin bedelini son sütun gösteriyor: 1.001 rapor 44 yerine 2.002 saniye, yani 33 dakika okuma istiyor. Raporlar güne yayılıyorsa sunucu bunu kaldırır ve söz tutulur. Saniyede 3 küçük rapor geliyorsa durum değişir. Taramanın 2 saniyesi diskin bütün hızını kullanıyorsa sunucu iki saniyede tek bir tarama bitirir, o sürede altı rapor gelir. Raporlar birikir ve 5 saniyelik söz taramada da bozulur.

O yükte küçük müşterileri 40 ms'lik indeks yoluna döndürmek, yani her çağrıda plan kurmak gerekir. Bu seçeneği eleyen 8 saniyeyi de kaynağında çözersin: müşteri numaralarını değiştiren iş, sonunda `UPDATE STATISTICS` çalıştırır ve eniyileyici 200.000 satırı görür. Satırlar aşağıdaki denemedeki genişlikteyse bu tablo yaklaşık 660.000 sayfa eder. Kampanya tablosundaki kurala göre geçiş bunun dörtte biri ile üçte biri arasında, yani 165.000 ile 220.000 satır arasındadır. 200.000 bu aralığa düştüğü için hesapla yetinme, plana bak. Eniyileyici taramayı seçtiyse 8 saniye 2'ye iner. Hâlâ indeks yolundaysa o numarayı, `OPTIMIZE FOR` ile taramaya sabitlediğin ayrı bir yordama gönder.

İki yükte de kural aynı: süre sözünü bozan seçenekleri ele, kalanlardan bütün raporların toplam süresi en küçük olanı al. Söz 60 saniye olsaydı üçü de kalır, 44 saniyeyle yeni plan kazanırdı.

## Söz 1 saniyeye inerse

Bu kez tablodaki üç seçenek de elenir, çünkü büyük müşteride hiçbiri 2 saniyenin altına inmiyor. Plan seçerek kazanacağın bir şey kalmadı; veritabanına daha kısa bir yol vermen gerekir. Tutarı da indekse eklersen, yani kapsayan indeks kurarsan, bir müşterinin satırları tutarlarıyla birlikte yan yana durur ve tabloya hiç uğranmaz. 1 milyon satır tablonun ellide biridir. Taramanın hızıyla okunursa 2 s / 50, kabaca 40 ms eder; hesap on kat yanlış çıksa bile söz tutulur.

Bizim tabloda bu indeksle küçük müşteri 7, büyük müşteri 2.849 sayfa okudu, ikisi de aynı planla. Planın kime göre saklandığı artık fark etmiyor, çünkü iki müşteri için de en iyi yol aynı. Karşılığında indeks büyür ve eklenen her harekette tutar bir kez daha yazılır.

## Kendi raporunda

50.000 satır bu örneğin sayısı. Senin sunucunda geçiş noktası diskin hızına, belleğe ve satırların dağınıklığına göre başka bir yerde çıkar. Eniyileyicinin maliyetle bulduğu nokta da sürelerinkiyle aynı olmayabilir, çünkü sayfaların o an bellekte olup olmadığına bakmaz. Bellekteki tablomuzda 10.000 satırlık müşterinin satır sayısını doğru bildi ve taramayı seçti; oysa tarama 143,9 ms, indeks yolu 27,5 ms sürüyordu. Bu yüzden yukarıdaki tabloyu kendi ölçtüğün sürelerle doldurman gerekir.

Önce olayı küçük bir tabloda gör. Aşağıdaki betiği SQL Server 2022 ya da sonrasında, atabileceğin yerel bir örnekte çalıştır; 400 MB kadar yer ister. Tablonun tamamı 26.361 sayfa. Her `EXEC`'ten önce kaç sayfa okunacağını yaz, sonra "logical reads" sayısına bak; indeks ve istatistik adımları da kendi okumalarını basar, onları atla.

```sql
CREATE DATABASE PlanDenemesi;
GO
ALTER DATABASE PlanDenemesi SET RECOVERY SIMPLE;
ALTER DATABASE PlanDenemesi SET AUTO_CLOSE OFF;
GO
USE PlanDenemesi;
GO
SET NOCOUNT ON;
CREATE TABLE dbo.Hareket (Id int PRIMARY KEY, MusteriId int NOT NULL,
  Tutar decimal(10,2) NOT NULL, Aciklama char(80) NOT NULL);
-- müşteri 1: 1.000.000 satır; 2 ile 1001 arası: 1.000'er satır; hepsi dağınık
WITH k AS (SELECT CAST(value AS bigint) AS n FROM GENERATE_SERIES(0, 1999999)),
     r AS (SELECT n, n * 7919 % 2000000 AS r FROM k)
INSERT dbo.Hareket WITH (TABLOCK)
SELECT n, IIF(r < 1000000, 1, 2 + (r - 1000000) / 1000), n % 10000 / 100.0, 'x' FROM r;
CREATE INDEX IX_Musteri ON dbo.Hareket (MusteriId);
UPDATE STATISTICS dbo.Hareket WITH FULLSCAN;
GO
CREATE PROCEDURE dbo.Rapor @m int AS
  SELECT COUNT_BIG(*) AS satir, SUM(Tutar) AS toplam FROM dbo.Hareket WHERE MusteriId = @m;
GO
CREATE PROCEDURE dbo.RaporYeniPlan @m int AS
  SELECT COUNT_BIG(*) AS satir, SUM(Tutar) AS toplam FROM dbo.Hareket WHERE MusteriId = @m
  OPTION (RECOMPILE);
GO
SET STATISTICS IO ON;
-- 1. önce küçük, sonra büyük müşteri
EXEC dbo.Rapor 2;  EXEC dbo.Rapor 1;
-- 2. plan atılıyor; önce büyük, sonra küçük müşteri
EXEC sp_recompile 'dbo.Rapor';
EXEC dbo.Rapor 1;  EXEC dbo.Rapor 2;
-- 3. her çağrıda yeni plan
EXEC dbo.RaporYeniPlan 2;  EXEC dbo.RaporYeniPlan 1;
GO
-- 4. 40 küçük müşterinin 40.000 satırı, kullanılmamış bir numarada birleşiyor
UPDATE dbo.Hareket SET MusteriId = 5000 WHERE MusteriId BETWEEN 502 AND 541;
EXEC dbo.RaporYeniPlan 5000;
UPDATE STATISTICS dbo.Hareket;
EXEC dbo.RaporYeniPlan 5000;
GO
-- 5. tutar da indekste
CREATE INDEX IX_Kapsayan ON dbo.Hareket (MusteriId) INCLUDE (Tutar);
EXEC dbo.Rapor 2;  EXEC dbo.Rapor 1;
GO
USE master;
GO
DROP DATABASE PlanDenemesi;
```

Ardından kendi işine geç; tek bir rapor seçersen betikle birlikte yarım saate sığar. Şu sorgu yalnız okur, canlı sunucuda da koşabilirsin (`VIEW SERVER PERFORMANCE STATE` izni ister). Aynı planla çalışıp okuması çağrıdan çağrıya 100 kattan çok oynayan deyimleri listeler; 100'ü ve 1.000 sayfalık alt sınırı biz seçtik. Plan büyük müşteriye göre saklandıysa bütün çağrılar aynı sayıda sayfa okur ve bu liste onu göstermez. Küçük müşterisi yavaş olan bir raporu listede görmesen de adımlardan geçir.

```sql
SELECT TOP (10) s.execution_count, s.min_logical_reads, s.max_logical_reads,
  SUBSTRING(t.text, s.statement_start_offset / 2 + 1, 400) AS deyim
FROM sys.dm_exec_query_stats s CROSS APPLY sys.dm_exec_sql_text(s.sql_handle) t
WHERE s.max_logical_reads > 1000 AND s.max_logical_reads > 100 * s.min_logical_reads
ORDER BY s.max_logical_reads DESC;
```

Seçeceğin raporun sorgusunu test ortamında şu biçime getireceksin. `@m`'in değeri raporu alınan müşteriyi, ipucundaki sayı planın kime göre kurulacağını belirler; ikisini ayrı ayrı değiştirebilirsin:

```sql
SET STATISTICS IO, TIME ON;
DECLARE @m int = 1;               -- raporu alınan müşteri
SELECT COUNT_BIG(*) AS satir, SUM(Tutar) AS toplam FROM dbo.Hareket WHERE MusteriId = @m
OPTION (OPTIMIZE FOR (@m = 2));   -- plan bu müşteriye göre kurulur
```

1. Yalnız okuyan ve büyük bir tabloyu toplayan bir rapor seç. Listeden seçiyorsan en çok okuması tablonun sayfa sayısını (`sp_spaceused`'daki `data` / 8 KB) aşmalı; aşmıyorsa sorun yoktur, kapsayan indeksli bir rapor da bu listeye girer. En küçük ve en büyük müşterisinin kaç satırı olduğunu say.
2. İpucuna en küçük müşteriyi yaz, raporu birkaç bin satırlık bir müşteriyle çalıştır. Planlama "parse and compile time" satırında ayrı yazılır; sen "Execution Times" altındaki geçen süreyi satır sayısına böl, en büyük müşterinin satır sayısıyla çarp. İndeks yolunun oradaki süresini tahmin etmiş olursun. Bu tahmin genellikle yüksek çıkar, çünkü satırlar çoğaldıkça aynı sayfalara yeniden uğranır.
3. Şimdi en küçük ve en büyük müşteriyi, ipucuna bir küçüğü, bir büyüğü yazarak ölç. Dört koşu, tablonun ilk iki sütununu doldurur; yeni plan satırına her müşterinin kendi planındaki süresini, planlamayı ekleyerek yaz. Planlamayı ipucunu değiştirdikten sonraki ilk koşudan al; sonraki koşularda plan saklandığı için 0 ms görünür. Ctrl+M ile planı da aç; birinde "Key Lookup", ötekinde "Clustered Index Scan" görmelisin. İpucunu değiştirince plan değişmiyorsa bu raporda planın kime göre saklandığı önemli değil; başka bir rapor seç.
4. Üçüncü sütun için, istatistik yenilenmeden değişebilecek en çok satırı, yani eşiği, 2. adımdaki satır başına süreyle çarp. Son sütunu günlük çağrı sayılarınla hesapla, sonra süre sözünü bozan satırları ele.

Her süreyi birkaç koşunun ortancasından al. Test ortamında tablo belleğe sığıyor, üretimde sığmıyorsa indeks yolu olduğundan ucuz görünür; kararı, veri ve bellek boyu üretime yakın bir ortamda ver.

Bizim tabloda 1.000 satırlık müşterinin raporu, büyük müşterinin planından kurtulunca sunucuda 143 ms yerine 2,7 ms sürdü. Aynı düzeltmeyi kendi raporunda yaptığını, sonra uzaktaki bir müşteriye raporun ne kadar hızlandığını sorduğunu düşün. Planı düzelttin, sorgu sunucuda 3 ms. Uzaktaki müşteri neden hiç fark görmedi?

## Kaynakça

- Leis, V. ve ark. (2015). *How Good Are Query Optimizers, Really?* PVLDB 9(3), s. 204-215. [doi:10.14778/2850583.2850594](https://doi.org/10.14778/2850583.2850594).
- Microsoft (2026). *Query processing architecture guide*. 15 Ekim 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/query-processing-architecture-guide).
- Microsoft (2026). *Recompile a stored procedure*. 2 Kasım 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/stored-procedures/recompile-a-stored-procedure).
- Microsoft (2026). *Parameter Sensitive Plan optimization*. 28 Ekim 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/performance/parameter-sensitive-plan-optimization).
- Microsoft (2025). *Query hints (Transact-SQL)*. 3 Ekim 2025. [Bağlantı](https://learn.microsoft.com/en-us/sql/t-sql/queries/hints-transact-sql-query).
- Microsoft (2026). *Statistics*. 7 Aralık 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/statistics/statistics).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci), Windows 11 (10.0.26200), SQL Server 2025 Express LocalDB 17.0.4025.3, uyumluluk düzeyi 170. Uydurma 2 milyon satır, 26.361 sayfa. Sayfa sayıları yazıdaki betiği `sqlcmd` ile koşarak bulundu; tek satırlık 2.000 müşteri aynı tabloya ayrıca eklendi. Süreler aynı boyda, müşteri dağılımı biraz farklı ikinci bir tabloda, PowerShell'den koşulan yordamlarla (`kos.ps1`) ölçüldü: iki plan sabitlendi, veri bellekteydi, ilk tur atıldı, 20 tekrarın ortancası alındı. Planlama süresi 50 çağrılık 20 kümenin ortancası (4,5 ve 2,6 ms). İşlemci yükü koşu boyunca %6 ile %46 arasındaydı.
