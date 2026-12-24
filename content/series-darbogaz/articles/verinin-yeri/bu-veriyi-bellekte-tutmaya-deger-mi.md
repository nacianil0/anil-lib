---
article_id: article_2a577589-f315-4b03-99c4-a2016cd99753
title: "Bu Veriyi Bellekte Tutmaya Değer mi?"
slug: bu-veriyi-bellekte-tutmaya-deger-mi
category: verinin-yeri
level: intermediate
reading_order: 9
summary: "Sunucuya 64 GiB bellek ekleme teklifi ve faturandaki iki birim fiyat önünde. Bir sayfa bellekteki yerini hak etmek için ne sıklıkta okunmalı, aynı sayfa başka bir depoda dursaydı ne derdin?"
tags:
  - performans
  - onbellek
  - maliyet
  - bulut
content_hash: sha256:4796d4ec2f2eecb21182de44ea155f7872a2ecbbfa952ed8313e0725d903e4f4
classification_version: 1
classification_batch: 5
---
## Faturadaki iki satır

Önünde, veritabanı sunucusunun belleğini 64 GiB'tan 128 GiB'a çıkarma teklifi var; farkı ayda 184 dolar. İşlemci rahat, kullanıcılar yanıt süresinden memnun; teklifin tek gerekçesi disk faturası. Şimdiki bellek dolu, veri bulutta bir SSD'de duruyor. Uygulama dağınık kayıtlar istediği için her okuma oradan 8 KB'lık tek bir sayfa getiriyor. Diskin hızı faturada ayrı bir satır: saniyede bir okuma daha yapabilme hakkı ayda 0,005 dolar. Bu hakların ücretsiz payını çoktan aştın; bellek okumayı azaltırsa o kadar az hak alırsın.

Bellekte duran bir sayfa, önlediği disk okumalarıyla yerinin parasını çıkarmalı. Bunun için en az ne sıklıkta okunmalı: saniyede bire mi yakın, beş dakikada bire mi, dört saatte bire mi?

Uygulamanın kayıtlarını düşün: kimini gün boyu birileri açıyor, kimi sabah iki kez açılıp unutuluyor, kimine ayda bir uğranıyor. Seçeceğin aralık, hangilerinin sayfası bellekte kalacak, hangileri her seferinde diskten okunacak, onu belirliyor.

## Bir sayfanın bedeli

Beş dakikaya en yakın: 228 saniye.

184 doları 64'e bölersen 1 GiB'ın aylık bedeli 2,875 dolar çıkar. 1 GiB'ta 8 KB'lık 131.072 sayfa var, sayfa başına ayda 0,0000219 dolar düşer. Bu, sayfanın **yer kirasıdır** (storage rent) ve sayfa bir kez bile okunmasa işler. Diskte ödediğin ise **erişim ücretidir** (access cost): ne kadar sık okuyorsan o kadar çok hız hakkı alırsın. Sayfanın diskteki yeri için ödediğin para iki durumda da aynı kaldığından hesaba girmez.

Saniyede bir okunan sayfayı bellekte tutarsan ayda 0,005 dolarlık hakka ihtiyacın kalmaz; bu, sayfanın kirasının 228 katıdır. On saniyede bir okunan sayfada kazanç kiranın 23 katına iner, 228 saniyede bir okunanda kiraya eşitlenir. İki seçeneğin aynı paraya geldiği bu yere **başabaş noktası** (break-even point) denir. Daha sık okunan sayfayı tutar, daha seyrek okunanı diskte bırakırsın.

Saniyede bir diyen, 184 dolara bakıp belleği pahalı buluyor. Dört saat diyen, belleğin yıllardır ucuzladığını biliyor ama okumanın da ucuzladığını gözden kaçırıyor; aralığı iki fiyatın oranı belirliyor. Veri sabit diskte dursaydı üç seçeneğin en yakını dört saat olurdu. Orada 4 KB'lık bir parça için 1980'lerin fiyatlarıyla 100 saniye çıkan aralık, 2018 fiyatlarıyla dört saate uzamıştı, çünkü bellek okumadan çok daha fazla ucuzlamıştı. Okuması çok daha ucuz olan SATA SSD'de ise aynı yılın fiyatlarıyla beş dakikaydı (Appuswamy ve ark., 2019).

Buradaki fiyatlar AWS'nin 24 Aralık 2026'daki listesinden. Belleği başka iki sunucu çiftinin farkından fiyatlayınca 256 ve 311 saniye bulduk; sayı oynuyor ama beş dakika dolayında kalıyor. Senin faturanda iki fiyattan biri değişince aralığı yeniden hesaplarsın.

228 saniye, sayfanın art arda iki okumasının arasıdır; saatlik ortalamayı onun yerine koyarsan yanılabilirsin. En yoğun saatte 10 kez okunan bir sayfanın ortalama aralığı altı dakikadır ve hesap "tutma" der. On okumanın hepsi aynı dakikaya düşüyorsa sayfayı ilkinde belleğe alır, sonuncusundan 228 saniye sonra bırakırsın. Sayfa bellekte beş dakikadan az kalır ve dokuz okumayı önler. Başabaş noktasında bir okumanın parası 228 saniyelik kiraya eşitti; önlenen dokuz okuma 34 dakikalık kirayı karşılar ve tutmak kazandırır.

Hangi sayfanın ne sıklıkta okunduğunu bilmediğin için teklifi sayfa sayfa tartamazsın; birim maliyeti sayıyla çarpar, çıkanı tavanla karşılaştırırsın. Bir GiB'ın 2,875 dolarlık kirasını karşılaması için saniyede 575 okumayı önlemesi gerekir, 64 GiB'ın 36.800 okumayı. Teklifte yazmayan bir sınır var: bu sunucu sürekli yükte diske saniyede en çok 20.000 okuma gönderebiliyor. Yeni bellek bunların hepsini önlese, sen de diskin hız hakkını o kadar azaltsan ayda en çok 100 dolar geri alırsın. 184 dolarlık bu teklifi imzalamazsın.

## Son gigabayt

Teklifi geri çevirmek, belleği hiç büyütmemek anlamına gelmiyor. Bellek sık okunan sayfaları içeride tutabiliyorsa, eklediğin her GiB bir öncekinin aldıklarından daha seyrek okunan sayfalara gider. Nerede duracağına karar verirken belleğin bütününün kazandırdığına değil, **son GiB'ın getirisine** (marginal benefit) bakarsın.

Sayılarını bizim uydurduğumuz ayrı bir örnek alalım. Veri 64 GiB, bellek boşken diskten saniyede 20.000 sayfa okunuyor. Toplam bunu tutsun diye en çok okunan sayfaya saniyede 1.211 okuma verdik; ikincisi bunun yarısı, üçüncüsü üçte biri, bininci sayfa binde biri kadar okunuyor. Bininci sayfaya saniyede 1,2 okuma düşer, iki okumasının arası 0,8 saniyedir. Sıra kaç katına çıkarsa bu ara da o kadar uzar; 1.211 × 228, yani 276.000 dolayındaki sayfada 228 saniyedir. İlk 276.000 sayfa 2,1 GiB yer tutar; bellekle diske ödediğinin toplamı orada en azdır.

Aşağı yukarı aynı yeri belleği GiB GiB büyüterek de bulursun. Her GiB'a 131.072 sayfa sığdığından ikinci GiB'a 131.073. sayfadan 262.144. sayfaya kadar olanlar girer. 1.211'i her sayfanın sırasına bölüp çıkanları toplayınca saniyede 839 okuma çıkar ve gereken 575'i geçer. Üçüncü GiB'ın toplamı 491'de kalır. Bu hesap belleğin en sık okunan sayfaları hiç şaşmadan tuttuğunu varsayar. Gerçekte araya giren büyük bir tarama onları dışarı atabilir; o zaman aynı okumaları önlemek için daha çok bellek gerekir ve bunu ancak ölçerek görürsün.

![Bellekte tutulan veri 0 GiB'tan 64 GiB'a çıkarken ayda ödenen toplam. Hiçbiri: 100 dolar. 2,1 GiB: 27 dolar, en alçak nokta. 32 GiB: 96 dolar. Hepsi: 184 dolar. Düz çizgi bellek kirası; onunla toplam arasındaki şerit diske ödenen.](assets/toplam-fatura.svg "Şekil 1 — Uydurma örnekte bellek büyüdükçe ayda ödenen toplam; eğri hesaptan çizildi")

Şekil 1'de toplamın dibe inip yeniden yükseldiği görünüyor. Hiçbir sayfayı bellekte tutmazsan diske 100 dolar, hepsini tutarsan belleğe 184 dolar ödersin (ücretsiz okuma payını ikisinde de saymadık). Dipte toplam 27 dolar: 6 doları bellek, 21 doları diskte kalan okumalar. Hepsini tutmak bunun yedi katına yakın.

O dipte isabet oranı %79. 32 GiB'ta oran %96'ya çıkar, toplam da 96 dolara. Panelde ıska azalmış görünür, sen ayda 69 dolar fazla ödersin. İsabetin yükselmesi, eklediğin belleğin parasına değdiğini göstermiyor.

## Aynı sayfa nesne deposunda

Şimdi aynı 8 KB'lık sayfa bir nesne deposunda dursun; AWS'de bu S3. Depo hız hakkı satmıyor, her okumayı ayrı yazıyor: okuma başına 0,0000004 dolar. Depo sunucuyla aynı bölgede, aktarım için para ödemediğini varsay. Her istek yine tek bir sayfa getiriyor, belleğin fiyatı aynı. 228 saniyelik aralık burada uzar mı, kısalır mı, aşağı yukarı kaç kat?

Aralık kısalıyorsa, diskten gelirken bellekte tuttuğun sayfaların bir bölümünü burada bırakır, her seferinde depodan okursun. Uzuyorsa diskte bıraktıklarının bir bölümüne burada bellekte yer açarsın.

Uzar ve 13,3 saate çıkar, yani 210 katına. 0,0000004 dolar, 0,005 doların yanında hiç gibi duruyor. Biri tek bir okumanın fiyatı, öteki ay boyunca saniyede bir okumanın. 730 saatlik bir ayda saniyede bir okuma 2.628.000 okuma eder; nesne deposu bunlara 1,05 dolar yazar, disk 0,005 dolar. Kira değişmediği için aralık da ikisinin oranı kadar uzar. Depoyu saklama ücreti düşük diye seçtiysen o ücret burada hesaba girmez, sayfa bellekte dursa da onu ödersin. Şekil 2'de kira yerinde duruyor, okumanın çizgisi yukarı kayınca kesişme sağa gidiyor.

![Yatay eksen bir sayfanın iki okuması arasındaki süre, dikey eksen sayfa başına ayda ödenen; iki eksen de logaritmik. Yer kirası yatay bir çizgi. Okuma ücretleri süre uzadıkça iniyor: disk çizgisi kirayla 228 saniyede, nesne deposu çizgisi 13,3 saatte kesişiyor.](assets/kira-ve-okuma.svg "Şekil 2 — Aynı kira, iki okuma ücreti: başabaş noktası okumanın fiyatıyla yer değiştiriyor")

Ödeme biçimi, hangi okumaları sayacağını da değiştirir. Diskteki hız hakkını en yoğun saate göre alırsın. Yoğun saat gündüzse, yalnız gece okunan bir sayfayı bellekte tutmak bu hakkı küçültmez ve bir şey kazandırmaz; aralığa en yoğun saatte bakarsın. Nesne deposu her okumayı yazdığından orada günün bütün okumaları sayılır.

## Bir istek kaç sayfa getiriyor?

Tabloyu baştan sona okuyan bir rapor, tek tek gelen dağınık okumaların tersine yan yana duran sayfaları birlikte ister. Bizim diskin tarifesi 256 KiB'a kadar olan isteği tek okuma sayar, daha büyüğünü bu boyda parçalara böler. 256 KiB'lık istek 32 sayfa getirir: erişim ücretini bir kez, kirayı 32 kez ödersin. Aralık 228'in 32'de birine, 7,1 saniyeye iner. Diskin aktarım hızı için verilen ücretsiz payı da aştıysan saniyede 1 MiB'a ayda 0,04 dolar daha ödersin; aralık o zaman da 21 saniye dolayında kalır.

Bu farkı yerel bir SQL Server denemesinde istekleri sayarak gördük. 14.286 sayfalık tabloyu baştan sona okumak dört koşuda 284 ile 331 arasında istek tuttu. Dağınık bin satırı tek tek okurken bini biraz aşan istek gitti ve her istek bir sayfa getirdi; 228 saniye bu ikinci tür okuma içindir. Gece bir kez çalışan rapor için bellek almazsın.

Nesne deposu da ücreti istek başına yazar. Tek istekle 1 MB getiriyorsan aralık 13,3 saatin 128'de birine, 6,2 dakikaya iner.

## Kullanıcı bekliyorsa

Diyelim ödeme ekranı her açılışta 200 dağınık sayfayı art arda okuyor, diskten bir sayfa 1 ms'de geliyor ve ekranın 100 ms içinde açılması gerekiyor. Okumalar tek başına 200 ms sürer; ekran saatte bir açılsa bile bu sayfaların en az yarısını bellekte tutarsın. Başabaş hesabı burada "tutma" der ve yanılır, çünkü bekleyen kullanıcının bedeli hesaba hiç girmedi. 200 sayfanın hepsinin kirası ayda yarım senti bulmuyor.

Okumalar diskin tavanına dayanıp beklemeye başladıysa da hesap yanılır: yeni hak satın almak diski hızlandırmıyorsa önlenen okuma 0,005 dolardan değerlidir. İki durumda da önce istediğin süreyi veren en küçük belleği bulursun. Üstüne ekleyeceğin her GiB için başabaş hesabına dönersin.

## Kendi faturanda

Aşağıdaki program yalnız bölme yapar, hiçbir yere bağlanmaz. `basabas.cs` adıyla kaydet, .NET 10 SDK ile `dotnet run basabas.cs` yaz; SDK'n daha eskiyse aynı kodu boş bir konsol projesinin `Program.cs` dosyasına koy.

```csharp
using System.Globalization;
CultureInfo.CurrentCulture = CultureInfo.GetCultureInfo("tr-TR");

double bellek = 2.875;      // 1 GiB belleğin aylık kirası, $
double okuma  = 0.005;      // saniyede bir okuma hakkının aylık ücreti, $
double mib    = 0;          // saniyede 1 MiB aktarım hakkının aylık ücreti, $; ücretsiz payı aşmadıysan 0
double istek  = 0.0000004;  // her okumayı ayrı yazan depoda tek okumanın ücreti, $

Yaz("dağınık 8 KB", 8192, 8192);
Yaz("tek istekle 32 sayfa", 32 * 8192, 32 * 8192);
Yaz("8 KB okunup 1 KB tutulan", 8192, 1024);

void Yaz(string ad, double okunan, double tutulan)
{
    double kira = bellek * tutulan / (1L << 30);              // tutulan parçanın aylık kirası
    double disk = (okuma + mib * okunan / (1 << 20)) / kira;  // saniye
    double depo = istek * 730 * 3600 / kira / 3600;           // saat
    double gib  = (1L << 30) / tutulan / disk;                // 1 GiB'ın önlemesi gereken okuma/sn
    Console.WriteLine($"{ad,-25} disk {disk,8:N1} sn   depo {depo,6:N1} saat   GiB başına {gib:N0}");
}
```

Buradaki fiyatlarla şunu yazar:

```text
dağınık 8 KB              disk    228,0 sn   depo   13,3 saat   GiB başına 575
tek istekle 32 sayfa      disk      7,1 sn   depo    0,4 saat   GiB başına 575
8 KB okunup 1 KB tutulan  disk  1.823,6 sn   depo  106,5 saat   GiB başına 575
```

Aşağıdaki sorgu diske giden okumayı ve yazmayı ölçer. Sunucudaki bütün veritabanlarının dosyalarını, `tempdb` ve log da içinde, birlikte sayar. Yalnız sayaçları okur ve beş dakika bekler; SQL Server 2022'den başlayarak `VIEW SERVER PERFORMANCE STATE`, daha eski sürümlerde `VIEW SERVER STATE` izni ister.

```sql
SET NOCOUNT ON;
DECLARE @o bigint, @ob bigint, @y bigint, @yb bigint, @t datetime2 = SYSUTCDATETIME();
SELECT @o = SUM(num_of_reads),  @ob = SUM(num_of_bytes_read),
       @y = SUM(num_of_writes), @yb = SUM(num_of_bytes_written)
FROM sys.dm_io_virtual_file_stats(NULL, NULL);

WAITFOR DELAY '00:05:00';

DECLARE @sn float = DATEDIFF_BIG(MILLISECOND, @t, SYSUTCDATETIME()) / 1000.0;
SELECT (SUM(num_of_reads) - @o) / @sn AS okuma_sn,
       (SUM(num_of_writes) - @y) / @sn AS yazma_sn,
       (SUM(num_of_bytes_read) - @ob) / 1048576.0 / @sn AS okuma_mib_sn,
       (SUM(num_of_bytes_written) - @yb) / 1048576.0 / @sn AS yazma_mib_sn,
       (SUM(num_of_bytes_read) - @ob) / 8192.0
         / NULLIF(SUM(num_of_reads) - @o, 0) AS okuma_basina_sayfa
FROM sys.dm_io_virtual_file_stats(NULL, NULL);
```

1. Programdaki ilk iki fiyatı kendi faturandan ya da sağlayıcının fiyat sayfasından yaz. `bellek`, işlemcisi aynı iki sunucu boyunun aylık farkının GiB farkına bölümüdür.
2. Sorguyu en yoğun saatinde üç kez çalıştır, en yüksek sonucu al. `okuma_sn`'yi `okuma` fiyatıyla çarp. Bu çarpım iki durumda eksik kalır. Okuma başına 32'den çok sayfa geliyorsa disk isteği böler; `okuma_sn` yerine `okuma_mib_sn` × 4 yaz, çünkü 1 MiB'ta 256 KiB'lık dört parça var. Okuma ile yazmanın MiB toplamı ücretsiz payı aşıyorsa (bizde 125) aşan bölümün ücretini ekle, o ücreti programda `mib` satırına da yaz (bizde `0.04`).
3. Çıkan tutar, belleğin diskten kazandırabileceğinin aşağı yukarı en fazlasıdır. Eklemeyi düşündüğün belleğin kirasından küçükse ve kimse diski beklemiyorsa o bellek parasını çıkaramaz. Saniyede 12.000 dağınık okuma ölçtüysen tutar 60 dolardır: 64 GiB'ın 184 dolarına yetmez, 8 GiB'ın 23 dolarına yetebilir. Okuma ile yazmanın toplamı ücretsiz payların ikisini de aşmıyorsa (bizim diskte saniyede 3.000 istek ve 125 MiB) kazanç zaten sıfırdır.
4. Tutar kiradan büyükse henüz karar veremezsin. Belleği alabildiğin en küçük basamakla büyüt, çünkü büyük basamakta ilk GiB'ların kazancı sonuncuların zararını örter. Benzer yükte yeniden ölç ve tutarı yine hesapla. Tutardaki düşüş eklediğin belleğin kirasını geçiyorsa belleği tut, diskin hız hakkını da o kadar azalt; azaltmadan fatura düşmez, ücretsiz payın altına inen okuma da bir şey kazandırmaz. Düşüş kirayı geçmiyorsa ve kimse diski beklemiyorsa belleği geri ver. Sayfalar tek tek okunuyorsa aynı sınamayı okuma sayısıyla da yapabilirsin: eklediğin her GiB, programın ilk satırındaki "GiB başına" sayısı kadar okumayı her saniye önlemeli.

Bu adımlar tek sunucuyu ve hızı ayrı satılan bir diski anlatıyor. Disk hızı bir paketin içinde geliyorsa `okuma` için iki paketin fiyat farkını okuma farkına böl; önlediğin okuma küçük pakete inmeye yetmiyorsa kazanç yoktur. Aynı veriyi on sunucu ayrı ayrı bellekte tutuyorsa `bellek` fiyatını onla çarp, okumaları on sunucunun toplamından al, eklediğin GiB'ı ise tek sunucudaki kadar say.

Sunucu seninse `okuma` için diskin fiyatını saniyede yapabildiği okumaya böl, `bellek` için 1 GiB'ın satın alma fiyatını yaz; ikisini aynı süre kullanacaksan oran değişmez. Programdaki depo sütununa bakma. Önlediğin okuma seni yeni bir disk almaktan kurtarmıyorsa burada da kazanç yoktur.

Fiyatları önceden bulup ölçümü en yoğun saatine denk getirirsen bu iş yarım saat tutar. Belleği büyütüp yeniden ölçmek başka bir günün işidir.

## Sayfa yerine tek kayıt

Programın son satırında aralık yarım saate, 1.824 saniyeye çıkıyor. SQL Server tek bir satır istesen de 8 KB'lık sayfanın tamamını okur. Kayıt 1 KB ise ve komşularını kimse istemiyorsa, sayfayı bellekte tutmak yerine kaydı uygulamada tek başına tutarsın. Orada da 1 KB tutuyorsa aynı okumayı sekizde bir yerle önlemiş olursun. Nesne deposu 1 KB getiren okumaya da aynı ücreti yazdığından oradaki küçük bir kayıtta aralık 106 saate, yani dört günün üstüne çıkar. Kaydın önbellekteki ömrü iki okumanın arasından kısaysa bu hesap geçmez: kopya her seferinde eskimiş olur ve hiçbir okumayı önlemez.

Nesne deposundan okuduğun küçük kayıtların çoğu birkaç saatte bir yeniden isteniyor ve o kadar sürede eskimiyor; hesap bunlar için "bellekte tut" dedi. Uygulama sunucusunda boş bellek de vardı, milyonlarca nesneyi uygulamanın içine aldın. Bellek yetiyor; uygulama neden arada bir donuyor?

## Kaynakça

- Appuswamy, R., Graefe, G., Borovica-Gajic, R. & Ailamaki, A. (2019). *The Five-Minute Rule 30 Years Later and Its Impact on the Storage Hierarchy*. Communications of the ACM 62(11), s. 114-120. 2018 fiyatları Tablo 1'de; 1980'lerin fiyatlarıyla 4 KB için çıkan 100 saniye de bu makaleden. [DOI](https://doi.org/10.1145/3318163).
- AWS (2026). *Amazon EC2 On-Demand Pricing*. Bellek fiyatı m7i.4xlarge (64 GiB) ile r7i.4xlarge (128 GiB) arasındaki farktan: us-east-1, Linux, isteğe bağlı kullanım, ayda 730 saat, SQL Server lisansı hariç; 24 Aralık 2026 fiyatı. 256 saniye r8g ile m8g, 311 saniye m7i ile c7i farkından. [Bağlantı](https://aws.amazon.com/ec2/pricing/on-demand/).
- AWS (2026). *Amazon EBS pricing*; *General Purpose SSD volumes*; *I/O characteristics*. gp3 diskte saniyede 3.000 okuma ve 125 MiB ücretsiz; bir okuma en çok 256 KiB sayılıyor. Erişim: 24 Aralık 2026. [Fiyat](https://aws.amazon.com/ebs/pricing/), [diskler](https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html), [istek boyu](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-io-characteristics.html).
- AWS (2026). *Amazon EBS-optimized instance types*. İki sunucunun da sürekli tavanı saniyede 20.000 okuma ve yazma; günde en az bir kez, 30 dakika 40.000'e çıkabiliyor. [Bağlantı](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html).
- AWS (2026). *Amazon S3 pricing*. S3 Standard, us-east-1, GET isteği; 14 Aralık 2026 tarihli fiyat dosyası. [Bağlantı](https://aws.amazon.com/s3/pricing/).
- Gray, J. & Putzolu, F. (1986). *The 5 Minute Rule for Trading Memory for Disc Accesses and the 5 Byte Rule for Trading Memory for CPU Time*. Tandem Computers, Teknik Rapor 86.1. Bu hesabın ilk hâli; "beş dakika kuralı" adı, 1 KB'lık kayıt için çıkan 400 saniyeden geliyor. [PDF](https://dsf.berkeley.edu/cs286/papers/fiveminute-tr1986.pdf).
- Microsoft (2026). *Pages and extents architecture guide*. SQL Server'ın disk okuması sayfa düzeyindedir. [Bağlantı](https://learn.microsoft.com/sql/relational-databases/pages-and-extents-architecture-guide).
- Microsoft (2026). *sys.dm_io_virtual_file_stats*. Sayaçlar ve gereken izin. [Bağlantı](https://learn.microsoft.com/sql/relational-databases/system-dynamic-management-objects/sys-dm-io-virtual-file-stats-transact-sql).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H, Windows 11 Enterprise (26200), SQL Server 2025 LocalDB 17.0.4025.3, .NET SDK 10.0.402. Okuma denemesi 100.000 satırlık uydurma bir tabloda, satırda 1.000 baytlık bir sütunla, `sys.dm_io_virtual_file_stats` sayaçlarıyla yapıldı; her koşudan önce önbellek boşaltıldı. Makine başka işlerle doluydu; sayılan süre değil istektir. Şekil 1 ölçüm değil hesaptır: sık okunandan seyreğe dizilince r. sıradaki sayfa saniyede 1.211/r kez okunur, bellekteki sayfaların önlediği okuma bu sayıların toplamıdır.
