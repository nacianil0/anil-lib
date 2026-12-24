---
article_id: article_bf8cb75d-4f94-439d-8d0e-7d700f759400
title: "İndeks Var, Veritabanı Neden Tabloyu Baştan Sona Okuyor?"
slug: indeks-var-veritabani-neden-tabloyu-bastan-sona-okuyor
category: disk-ve-mesafe
level: intermediate
reading_order: 23
summary: "Kampanya raporu için indeks ekledin; küçük kampanyada kullanılıyor, büyüğünde veritabanı tabloyu baştan sona okuyor. Kararın nerede döndüğünü sorguyu çalıştırmadan bulacak, aynı hesabı kendi tablonda sınayacaksın."
tags:
  - performans
  - veritabani
  - indeks
  - sorgu-plani
content_hash: sha256:3897929292013ee77a869f466f76ec651e4299926e22c475e902d2a0141251e0
classification_version: 1
classification_batch: 8
---
## İndeksten sonra da yavaş

Kampanya raporu yavaştı; sipariş tablosuna, kampanya koduna göre bir indeks ekledin. Rapor hâlâ yavaş. Planlara bakınca küçük bir kampanyada SQL Server'ın indeksi kullandığını görüyorsun. Büyük bir kampanyada ise indeks yerinde dururken tabloyu baştan sona okuyor.

Tabloda bir milyon sipariş var. SQL Server satırları 8 KB'lık sayfalarda tutuyor; bir sayfaya 40 sipariş sığıyor, tablo 25.000 sayfa ediyor. Bir kampanyanın siparişleri yan yana durmuyor, bütün tabloya dağılmış. Rapor, kampanyanın bütün siparişlerini bulup tutarlarını topluyor. Tutar indekste yok.

Akla ilk gelen nedenler burada yok: istatistikler güncel, kolonu saran bir fonksiyon yok, kampanya kodu sorguya sabit yazıldığı için her kampanya kendi planını alıyor. Şimdi bir kampanyanın yavaş yavaş büyüdüğünü düşün. SQL Server indeksi ne zaman bırakır, siparişler tablonun kabaca %30'unu bulunca mı, %10'unu mu, yoksa %1'ini mi?

İndeksle okunan 100.000 siparişlik bir kampanyada geri kalan 900.000 satıra hiç bakılmaz; indeksin işi de bu, gereksiz satırları elemek. SQL Server yine de bir yerden sonra bundan vazgeçiyor.

## Planın tarttığı iki yol

SQL Server, kampanya tablonun %1'ine varmadan indeksi bırakır. Aynı büyüklükte, uydurma bir tabloda kampanyayı adım adım büyüttük; 2025 sürümü 6.800 siparişlik kampanyada indeksi kullandı, 7.200 siparişlikte taramaya geçti. Bir milyon satırda bu %0,7 dolayı eder.

Bir koşulun satırların ne kadarını bıraktığına **seçicilik** (selectivity) denir. Seçiciliği %0,7 olan koşul satırların %99,3'ünü eliyor, böyle bir koşulda indeksten vazgeçmek tuhaf görünüyor, çünkü elenen satırlara bakıyoruz. Maliyeti ise kalan satırların tutarı için okunacak sayfalar belirliyor.

İndekste bir kampanyanın kayıtları yan yana durduğu için hepsini bulmak ucuzdur. Kayıtta kampanya kodunun yanında satırın tablodaki yeri yazar; bu tabloda o yer siparişin kimliğidir, yani kümeleme anahtarı. Tutar yazmadığı için SQL Server her sipariş için bir de tabloya gider. Bu gidişe **satır araması** (key lookup) denir. 430 küçük sorgu gönderen sipariş sayfasında uygulama ile veritabanı arasında gidilip geliniyordu; burada uygulama tek sorgu gönderiyor, gidip gelme indeksle tablo arasında.

Siparişler dağınık olduğundan sıradaki tutar çoğu zaman başka bir sayfadadır. Sayfanın bir parçası okunamaz, 8 KB'nın tamamı gelir ve içindeki 40 siparişten biri işe yarar. Bellekteki dağınık listede de böyleydi, gelen 64 baytın içinden tek sayı kullanılıyordu. Tarama her sayfaya bir kez uğrar ve içindeki 40 siparişin hepsine bakar. Kampanyada yüz sipariş de olsa yarım milyon da olsa 25.000 sayfa okur.

![Üstte indeks: kampanyanın kayıtları yan yana. Dört kayıttan çıkan oklar, altta tablonun birbirinden uzak dört sayfasına gidiyor. Sayfaların altındaki tek ok taramayı gösteriyor: 25.000 sayfanın hepsi, birer kez. En altta bir sayfa: 40 sipariş, aranan 1.](assets/iki-yol.svg "Şekil 1 — Aynı kampanyaya giden iki yol")

Şekil 1'deki iki yolu karşılaştırmak için siparişlerin tablodaki yüzdesi gerekmez, sayısı yeter. Her sipariş bir sayfa okutuyorsa 25.000 siparişlik kampanyada iki yol da 25.000 sayfa okur. Bu, tablonun %2,5'i eder. Üç seçeneğe takılmayıp %2-3 dolayını bulduysan hesabın yerinde; 1979'da System R'ın plan seçicisi de belleğe sığmayan bir tabloda dağınık her satıra bir sayfa okuması yazıyordu (Selinger vd., 1979).

Denemede çıkan 7.000 bunun çok altında, çünkü sayfalar aynı fiyata gelmiyor. Tarama sayfaları sırayla ister; SQL Server yan yana duran 64 sayfayı tek okumada alabilir. Satır aramalarının sayfaları da önden istenir, ama dağınık oldukları için böyle toplanamazlar. Denediğimiz planlarda dağınık bir sayfanın maliyeti, taramadaki bir sayfanın 4,2 katı yazılmıştı. Bu katsayıyı SQL Server'ın belgelerinde bulamadık, planın içindeki sayılardan çıkardık. 25.000'i 4,2'ye bölünce eşitlik 5.950 siparişe iner.

Bu kez nokta biraz fazla aşağıda, çünkü hâlâ her siparişe ayrı bir sayfa sayıyoruz. Planın maliyetinde aynı sayfaya ikinci gidiş yeni bir okuma sayılmıyor. 7.000 sipariş 25.000 sayfaya rastgele dağılınca bazıları aynı sayfaya denk gelir, geriye yaklaşık 6.100 farklı sayfa kalır. (Bir sayfadaki 40 siparişin hiçbirinin bu kampanyadan olmama olasılığı 0,993⁴⁰, yani %75,5; kalan %24,5, 25.000 sayfanın 6.100 kadarı eder.) 6.100'ü 4,2 ile çarpınca 25.600 dolayında bir maliyet çıkar, taramanın 25.000 sayfası da buna çok yakın. Kalan küçük fark, iki yolun satırlara tek tek bakmak için ayırdığı işlemci payından gelir. İki maliyetin eşitlendiği satır sayısına planın geçiş noktası diyelim. Altında indeks, üstünde tarama seçilir.

![Yatay eksen kampanyadaki sipariş sayısı, dikey eksen maliyet. Tarama 25.000'de düz bir çizgi. İndeksle okumanın iki hesabı var: her siparişe bir sayfa ve aynı fiyat sayılırsa taramayla 25.000 siparişte kesişiyor; dağınık sayfa 4,2 kat pahalı yazılıp aynı sayfa bir kez sayılırsa 7.000 dolayında.](assets/gecis-noktasi.svg "Şekil 2 — Aynı tabloda iki hesap, iki geçiş noktası")

Başka bir tablo için Şekil 2'yi yeniden çizmen gerekmez. Tripp (2009), SQL Server'da geçiş noktasını sayfa sayısının dörtte biri ile üçte biri arasında gösterir; burada 6.250 ile 8.333 satır eder. Dağınık sayfa dört kat dolayında pahalı yazılıyorsa alt ucun dörtte bir çıkması şaşırtmaz. Eşleşen satır bu aralığın altındaysa indeks, üstündeyse tarama bekle; aralığa yakınsa hesapla yetinme, plana bak.

Şimdi aynı 25.000 sayfada 2 KB'lık 100.000 sipariş dursun, sayfa başına dört. Denediğimizde geçiş 6.300 siparişte çıktı; 7.000'e yakın bir sayı, ama bu kez tablonun %6'sı. Satırların %2'si eşleştiğinde ilk tabloda tarama, burada indeks beklersin. Satırı bir sayfayı dolduracak kadar genişletince %25'e vardı; %30 diyenin aklındaki tablo buna yakın olabilir. Sayfaya yüz satır sığan tabloda kural hâlâ tutuyordu, daha dar satırlarda bozuldu. Sayfaya 337 satır sığan 2.968 sayfalık bir tabloda geçişin en geç sayfa sayısının üçte birinde, 990 satırda gelmesi gerekirdi; SQL Server indeksi 1.400 satıra kadar kullandı. Sayfa az, satır çok olunca taramanın satırlara bakmak için harcadığı işlemci maliyette büyük yer tutuyor.

## Tablonun tamamı bellekteyken

Dağınık sayfanın fazladan maliyeti, diskten ayrı ayrı okunmasından geliyordu. Oysa bu tablo 205 MB; gün boyu okunuyorsa sayfaları büyük olasılıkla zaten bellekte, çünkü sık okunan bir sayfa bellekteki yerinin kirasını çıkarır. Diyelim hepsi orada, rapor diskten tek sayfa okumuyor. SQL Server indeksi yine 7.000 siparişte mi bırakır? Kronometreyi sen tutsan iki yolun süresi kaç siparişte eşitlenir?

4,2 katın dayanağı diskti. O kalkınca planın noktası da sürelerin eşitlendiği nokta da 25.000 siparişe doğru kayabilir. Plan sorgudan önce seçilir, süre sorgu çalışırken ortaya çıkar; noktalardan yalnız biri kayıyor da olabilir. Belki ikisi de yerinde kalır, çünkü indeks yolu bellekte de her sipariş için tabloda ayrı bir arama yapıyor.

Plan yerinden oynamadı. Üç ayrı oranda denedik; SQL Server tablo bellekteyken de önbellek boşken de aynı yolu seçti. O sayfaların o anda bellekte olup olmadığına bakmadı, aynı maliyetleri yazdı. Süreler ise kaydı. Bir dizüstünde iki yolu da zorla seçtirip ölçtük. Tablodaki sayılar milisaniye; bellekteki süreler 21'er, önbellek boşaltıldıktan sonrakiler 7'şer koşunun ortancası:

| Eşleşen sipariş | Bellekte: indeks / tarama | Önbellek boşken: indeks / tarama |
|---|---|---|
| %0,5 | 16 / 79 | 151 / 181 |
| %0,7 | 22 / 74 | 206 / 182 |
| %2,5 | 63 / 79 | 509 / 182 |
| %5 | 111 / 84 | 730 / 195 |
| %20 | 533 / 111 | 1.490 / 217 |

Önbellek boşken iki yol %0,7 dolayında, SQL Server'ın geçtiği yerde eşitleniyor; sayfalar diskten gelirken yazdığı maliyet bizim makinede tutuyordu. Tablo bellekteyken indeks %2,5'te hâlâ önde, ama koşuların aralıkları iç içe geçiyor; %5'te geride kalıyor.

Aradaki noktayı bölerek bulursun. İndeks yolu bu iki satırda sipariş başına 2,2-2,5 mikrosaniye harcıyor (111 ms / 50.000 ve 63 ms / 25.000), tarama 80 ms dolayında kalıyor. 80 ms'yi sipariş başına süreye bölünce 32.000-36.000 sipariş, tablonun %3-4'ü çıkar. İki süre de bu makinenin ve bu tablonun; kendi tablonda ikisini de ölçüp aynı bölmeyi yaparsın.

Bellekteki tabloda, geçiş noktasının hemen üstünde kalan raporlar bu yüzden yavaş yoldan gidiyor; %0,7'de fark üç katı aşıyor. Sorguya ipucu yazıp indeksi zorlamak akla gelir. Kampanya büyüdüğünde bunun bedelini ödersin; %20'de tablo bellekteyken 111 yerine 533, önbellek boşken 217 yerine 1.490 ms. İpucunu, eşleşen satırın büyümeyeceğini bildiğin sorguya sakla.

Siparişlerin tabloda yan yana durması da maliyete girmiyor. Rapor kampanya yerine tarih aralığı isteseydi ve siparişler tabloya geliş sırasıyla yazılmış olsaydı, aralığa düşen 25.000 sipariş kırkar kırkar yalnız 625 sayfada dururdu. SQL Server yine %0,7 dolayında taramaya geçti. Önbellek boşken %2,5'lik aralıkta tarama 235, zorla kullandırdığımız indeks 130 ms sürdü (ayrı bir deneme, 11'er koşu). SQL Server'da raporların çoğu tarih aralığı istiyorsa tabloyu tarihe göre kümeleyebilirsin; o zaman satır aramasına gerek kalmaz, %20'lik bir aralık için yalnız 5.012 sayfa okunur. Tablonun tek bir sırası olduğundan kampanya raporuna bunun yararı olmaz.

## Açılıştaki rapor

Kampanyanın siparişleri dağınık kalacak, ama SQL Server tabloya yalnız tutar için gidiyor. Tutarı indekse koyarsan gitmesi gerekmez:

```sql
CREATE INDEX IX_Siparis_Kampanya
ON dbo.Siparis (KampanyaKodu) INCLUDE (Tutar)
WITH (DROP_EXISTING = ON);   -- açılıştaki indeksin yerine geçer
```

Sorgunun istediği bütün kolonları taşıyan indekse **kapsayan indeks** (covering index) denir. Satırların %5'i eşleşirken 50.000 kayıt yan yana 115 sayfaya sığdı, tarama aynı toplam için 25.000 sayfa okuyordu. Tablo bellekteyken süre 89 yerine 8 ms oldu (ayrı bir deneme, 21'er koşunun ortancası). Tabloya gidiş kalkınca geçiş noktası da kalktı; SQL Server satırların %90'ı eşleşirken de bu indeksi seçti.

Karşılığını yazarken ödersin. Sipariş eklenirken indekse artık daha geniş bir kayıt yazılır, tutar değişince indeks de güncellenir. Rapora yarın müşteri adı eklenirse satır araması geri gelir, geçiş noktası da onunla birlikte. Her yeni kolonu indekse eklersen bu kez tablonun ikinci bir kopyasını tutmaya yaklaşırsın. Siparişin bütün kolonlarını isteyen ve tablonun %20'siyle eşleşen bir raporda taramayı olduğu gibi bırak; dağınık satırlar için hızlı olan yol o.

Sorguyu EF Core yazıyorsa hangi kolonların istendiğine ayrıca bak. `Where(…).ToListAsync()` siparişin bütün kolonlarını ister. Tutarları C#'ta toplayan böyle bir sorguyu %5'lik kampanyada denedik; kapsayan indeks yerinde dururken yine bütün tablo okundu. `SumAsync(s => s.Tutar)` yazınca aynı toplam 115 sayfadan geldi.

## Kendi tablonda

İlk on beş dakikada geçiş noktasını uydurma bir tabloda ararsın, ikinci on beş dakikada kendi tablonunkini hesaplarsın. Aşağıdaki betiği SSMS'te aç. Yalnız `tempdb`'ye, yaklaşık 250 MB yazar; pencereyi kapatınca tablo silinir.

```sql
DROP TABLE IF EXISTS #Siparis;
CREATE TABLE #Siparis (
    Id       int IDENTITY PRIMARY KEY CLUSTERED,
    Kampanya int NOT NULL,
    Tutar    int NOT NULL,
    Aciklama char(178) NOT NULL);   -- satırın genişliğini bu belirler

INSERT #Siparis (Kampanya, Tutar, Aciklama)
SELECT TOP (1000000) ABS(CHECKSUM(NEWID()) % 10000), 1, ''
FROM sys.all_columns a CROSS JOIN sys.all_columns b;

CREATE INDEX IX_Kampanya ON #Siparis (Kampanya);
EXEC tempdb..sp_spaceused '#Siparis';
GO
SELECT SUM(Tutar) FROM #Siparis WHERE Kampanya < 50  OPTION (MAXDOP 1);
SELECT SUM(Tutar) FROM #Siparis WHERE Kampanya < 60  OPTION (MAXDOP 1);
SELECT SUM(Tutar) FROM #Siparis WHERE Kampanya < 70  OPTION (MAXDOP 1);
SELECT SUM(Tutar) FROM #Siparis WHERE Kampanya < 80  OPTION (MAXDOP 1);
SELECT SUM(Tutar) FROM #Siparis WHERE Kampanya < 100 OPTION (MAXDOP 1);
```

1. `GO` satırına kadar olan kısmı seçip çalıştır. Çıkan `data` değerini 8 KB'ye böl; bu, tablonun sayfa sayısıdır. Her kodda 100 kadar sipariş var, `Kampanya < 50` elli kodu birden, yani 5.000 kadar siparişi ister. Beş sorgudan hangisinde taramaya geçileceğini sayfa sayısından hesapla.
2. Aynı pencerede beş sorguyu seçip Ctrl+L'ye bas. Tahmini planlar açılır, sorgular çalışmaz. Key Lookup gördüğün planda indeks, Clustered Index Scan gördüğünde tarama seçilmiştir. Bizde 60'ta indeks, 80'de tarama vardı. 70 sınıra denk geliyor; veri her kuruluşta yeniden karıştığı için bazen indeks, bazen tarama çıktı.
3. `char(178)`'i `char(1950)`, `TOP (1000000)`'u `TOP (100000)` yapıp tabloyu yeniden kur. Sayfa sayısı değişmez, ama artık her kodda 10 kadar sipariş var. Geçişin hangi `Kampanya < x` değerine kayacağını hesapla, sorgulardaki sayıları onun altına ve üstüne yayıp bak. Bizde 625 ile 650 arasına kaydı.
4. Kendi veritabanında tek tablodan, tek koşulla satır çeken ve indeksi olduğu hâlde yavaş kalan bir sorgu seç. Eşleşen satırların hepsini okusun, içinde `TOP` ya da sayfalama olmasın. Sayfa sayısını `EXEC sp_spaceused 'dbo.TabloAdi'` ile, koşula uyan satırları `COUNT(*)` ile bul. Satır sayısı sayfa sayısının dörtte birinden azsa indeks, üçte birinden çoksa tarama bekle. Beklentini yazdıktan sonra Ctrl+L ile planı aç. Kümeleme anahtarı olmayan tabloda iki işlecin adı RID Lookup ve Table Scan olur. Tahmini plan sorguyu çalıştırmaz; `COUNT(*)` çalışır, canlı veritabanında onu sakin bir saate bırak.
5. Beklentin tutmadıysa önce sorguya bak. İstediği bütün kolonlar indekste olabilir, koşul kümeleme anahtarında olabilir, sayfaya yüzlerce satır sığıyor olabilir; bu üçünde dörtte bir kuralı geçmez. Paralel bir plan da noktayı kaydırabilir. Satır sayısı aralığa yakınsa sunucu ayarları da sonucu çevirir; SQL Server'a ayrılan belleği 1.400 MB'tan 700 MB'a indirdiğimizde geçiş %0,69'dan %0,89'a çıktı. Tabloda `nvarchar(max)` gibi uzun metinler varsa `data` onların ayrı sayfalarını da sayar, hesabın yüksek çıkar.

Sorgun geçiş noktasının üstünde kalıyor ve tablodan bir iki kolon istiyorsa onları `INCLUDE` ile ekleyen indeksi test veritabanında dene, okunan sayfayı `SET STATISTICS IO ON` ile karşılaştır.

4. adımda satırları sen saydın. SQL Server planı sorgu çalışmadan önce seçiyor; kampanyada kaç sipariş olduğunu o anda bilmiyor, tuttuğu istatistiklerden kestiriyor. 6.800 beklerse indeksi, 7.200 beklerse taramayı seçer. Demek karar, kaç satır geleceği tahminine bağlı. Tahmin yanılırsa ne olur?

## Kaynakça

- Microsoft (2026). *Index architecture and design guide*. SQL Server belgeleri, 14 Eylül 2026. İndeks kaydındaki satır yeri ve kapsayan indeks. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide).
- Microsoft (2026). *Logical and physical showplan operator reference*. SQL Server belgeleri, 20 Temmuz 2026. Key Lookup işlecinin tanımı. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/showplan-logical-and-physical-operators-reference).
- Microsoft (2026). *Query processing architecture guide*. SQL Server belgeleri, 15 Ekim 2026. Planın maliyetle ve istatistikten kestirilen satır sayısıyla seçilmesi. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/query-processing-architecture-guide).
- Microsoft (2026). *Read data pages in the Database Engine*. SQL Server belgeleri, 21 Ocak 2026. 64 sayfalık okuma ve satır aramalarında önden isteme. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/reading-pages).
- Microsoft (2026). *Efficient querying*. EF Core belgeleri, 2 Aralık 2026. Yalnız gereken kolonları istemek. [Bağlantı](https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying).
- Selinger, P. G., Astrahan, M. M., Chamberlin, D. D., Lorie, R. A. & Price, T. G. (1979). *Access Path Selection in a Relational Database Management System*. SIGMOD '79, s. 23-34. [doi:10.1145/582095.582099](https://doi.org/10.1145/582095.582099).
- Tripp, K. L. (2009). *The Tipping Point Query Answers*. SQLskills, 7 Haziran 2009. Uzman yazısı; paralel planların noktayı kaydırabildiğini de yazar. [Bağlantı](https://www.sqlskills.com/blogs/kimberly/the-tipping-point-query-answers/).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H, NVMe disk, Windows 11 Enterprise (26200), SQL Server 2025 Express LocalDB 17.0.4025.3, `MAXDOP 1`. Bir milyon satır, 25.000 sayfa, yapay veri; `sqlcmd -i deneme.sql`. İndeks ve tarama ipucuyla zorlandı. Bellekte 21, `DBCC DROPCLEANBUFFERS` sonrasında 7 koşunun ortancası; boşaltma diskin kendi önbelleğine dokunmaz. Koşu aralarında işlemci yükü %9-29'du. Tarih sırasındaki kolon ayrı bir koşuda, 11 tekrarla, işlemci %67 doluyken ölçüldü. Geçiş noktaları tahmini planlardan okundu. Sayfa sayısı ve plan için EF Core 10.0.16 ile tek koşu yapıldı, süresi ölçülmedi.
