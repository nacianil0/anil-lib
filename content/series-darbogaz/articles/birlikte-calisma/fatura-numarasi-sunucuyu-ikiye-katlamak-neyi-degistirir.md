---
article_id: article_028a7a74-55f7-40c6-b0e7-cbcbcf969c7d
title: "Fatura Numarası: Sunucuyu İkiye Katlamak Neyi Değiştirir?"
slug: fatura-numarasi-sunucuyu-ikiye-katlamak-neyi-degistirir
category: birlikte-calisma
level: intermediate
reading_order: 13
summary: "Yük testinde fatura servisinin önündeki kuyruk hiç boşalmıyor, rapor dört uygulama sunucusunu sekize çıkarmayı öneriyor. Satın almayı onaylayacak kişi raporda olmayan iki sayıyı soruyor: saniyede en çok kaç fatura kesilecek, bir fatura ne kadar sürecek?"
tags:
  - performans
  - kapasite
  - transaction
  - fatura-numarasi
content_hash: sha256:d45c313bbd06484795011b975dce984a0afc8aaf0c5054479e96d7d769cd7470
classification_version: 1
classification_batch: 6
---
## Yük testi raporu

Önünde fatura servisinin yük testi raporu var. Servis dört uygulama sunucusunda çalışıyor, her sunucu aynı anda sekiz faturayla uğraşıyor. Önlerindeki kuyruk test boyunca hiç boşalmamış. Raporun önerisi dört sunucu daha almak.

İş kuralı kısa: numara tek seride, birer birer, boşluksuz ilerleyecek. Bu yüzden son numara veritabanında tek bir satırda duruyor. Her fatura kendi transaction'ında o satırı bir artırıyor, kalan işini yapıyor ve commit ediyor. Rapora göre satırın kilidi, commit dahil, 8 ms tutuluyor; fatura başına bunun dışında kayda değer bir iş yok. Veritabanının işlemcisi de diski de test boyunca neredeyse boş kalmış.

Yeni sunucular da sekizer fatura taşıyacak, 8 ms değişmeyecek. Satın almayı onaylayacak yönetici, raporda olmayan iki sayıyı sana soruyor. Sekiz sunucuyla saniyede en çok kaç fatura kesilecek? Bir fatura, sunucunun onu ele aldığı andan bittiği ana kadar ortalama kaç milisaniye sürecek?

Raporu yazan ekip, sunucuyla birlikte hızın da ikiye katlanacağını, faturaların bugünkü süresinde kesileceğini düşünüyor. Yönetici bunu, imzadan önce raporu yazmamış birinden de duymak istiyor.

## Sekiz sunucunun bir saniyesi

Saniyede en çok 125 fatura kesersin; dört sunucuyla da 125 kesiyordun. Öteki sayı değişir, bir faturanın süresi 256 ms'den 512 ms'ye çıkar.

Satırı artıran transaction commit edene kadar ikinci fatura numara alamaz. Alsaydı kural bozulabilirdi: birincisi 41'i, ikincisi 42'yi almışken birincisi geri alınsa 41 hiç kesilmez, seride boşluk kalırdı. Bu yüzden faturalar 8 ms'lik dilimler hâlinde arka arkaya dizilir ve bir saniyeye 1.000 / 8 = 125 dilim sığar. Sunucu sayısı bu bölmenin hiçbir yerinde geçmiyor.

İşin böyle, aynı anda yalnız birinin yürütebildiği parçasına **sıralı bölüm** (serial section) denir. Kilidin alındığı andan bırakıldığı ana kadar geçen süre de **kilit tutma süresi** (lock hold time), burada 8 ms. Günde on milyon kaydı kâğıtta işlerken aynı bölmeyi yapmıştın: kayıtlar sırayla işlenecekse kayıt başına 2 ms, kaç makine alırsan al saniyede 500 eder.

İkinci sayı da aynı dilimlerden çıkar. Sekiz sunucu içeride 64 fatura tutar. Yeni alınan fatura önünde 63 fatura bulur, kendi dilimiyle birlikte 64 × 8 = 512 ms sürer. Dört sunucuda bu 32 × 8 = 256 ms'ydi. Yeni sunucular dışarıdaki kuyruktan otuz iki fatura alıp kilidin önüne taşıdı. Birikmiş bin faturanın sonuncusu iki durumda da sekizinci saniyede biter.

![Ortak eksen 0-64 ms, her satır içeride bir fatura yeri, koyu dilimler kilidin tutulduğu 8 ms. İçeride 4 fatura varken biri 32 ms, 8 fatura varken 64 ms sürüyor. İki çizimde de koyu dilim sayısı aynı, ince bekleme çizgileri 8 faturada daha uzun.](assets/kilidin-onundeki-sira.svg "Şekil 1 — Aynı kilidin önünde 4 ve 8 fatura")

Şekil 1 aynı düzeni 32 ve 64 yerine 4 ve 8 faturayla çiziyor. Her satır içeride bir yer; fatura bitince yerine kuyruktan yenisi giriyor. Satırlar iki katına çıkınca koyu dilimler çoğalmıyor, iki çizimde de 64 ms'de sekiz fatura bitiyor. Uzayan, ince çizgiyle gösterilen bekleme.

250 dediysen sunucuların birbirinden bağımsız çalıştığını varsaydın. Ortak bir satırı değiştirmeyen servislerde bu çoğu zaman tutar. 8 ms de yanıltıyor, çünkü tek faturanın gecikmesi gibi okununca kısa geliyor. O 8 ms boyunca içerideki öteki 63 fatura duruyor.

Bölme doğruysa aynı anda tek fatura kesmek bile 125'e yeter. Bunu SQL Server'da denedik. Kalan işin yerine 8 ms'lik yapay bir bekleme koyduk; öteki adımlarla birlikte kilit 9 ms'ye yakın tutuldu, bu da kâğıtta saniyede 112 fatura eder. Aynı anda tek fatura kesen program da on altı fatura kesen program da saniyede 110 fatura bitirdi (ikişer saniyelik beş koşunun ortancası). Bir faturanın süresi ise 9 ms'den 143 ms'ye, yaklaşık on altı katına çıktı.

## Bir rapor daha

İkinci rapor iade faturalarını kesen servisin. Sayacı yine tek satır, kilidi yine 8 ms. Bu serviste her fatura, numarayı almadan önce başka servislerden müşteri ve vergi bilgisi topluyor; toplaması 56 ms sürüyor. Program tek iş parçacıklı, bir sunucu aynı anda tek fatura kesiyor. Öneri burada da dört sunucudan sekize çıkmak, kenardaki bir not on altıyı da soruyor. Sekizde ve on altıda saniyede en çok kaç fatura beklersin?

Sayaç da kilidin 8 ms'si de ilk rapordakiyle aynı; oradaki cevap burada da geçerliyse iki öneri de düşer. Öneriyi yazan sekizde iki kat, notu düşen on altıda dört kat fatura umuyor.

Sekiz sunucu hızı en çok iki katına, 62,5'ten 125'e çıkarır. On altı sunucu da 125'i geçemez.

Bir sunucu bir faturayı 56 + 8 = 64 ms'de bitirir, saniyede 15,6 eder. Dördü birlikte en çok 62,5 fatura keser. Bunun için kilit her saniyenin 62,5 × 8 = 500 ms'sinde tutulur, kalan yarısında boştur. Şekil 2'deki kesik çizgili yer o boşluk; eklenen dört sunucu en çok orayı doldurabilir. On altı sunucu kendi hâlinde 250 fatura keserdi, ama bir saniyeye 250 tane 8 ms sığmaz.

![Ortak eksen 0-64 ms, her satır bir sunucu: 56 ms kilit dışı iş, 8 ms kilit. 4 sunucu 64 ms'de 4 fatura bitiriyor, kilit 32 ms tutuluyor, 32 ms boş. 8 sunucu aynı sürede 8 fatura bitiriyor, kilit hiç boş kalmıyor.](assets/kilidin-bos-yarisi.svg "Şekil 2 — İkinci serviste kilidin 64 milisaniyesi")

Demek ki iki üst sınır var ve küçük olan geçerli:

```text
kilit       1.000 / tutma süresi
servis      aynı anda kesilen fatura × 1.000 / (kilit dışındaki iş + tutma süresi)
```

İlk raporda kilidin dışında iş yoktu. İkinci satıra içerideki 32 faturayı koyarsan 32 × 1.000 / 8 = 4.000 çıkar. Küçük olan 125'tir, sınır en baştan beri kilitteydi.

İkinci satır sunucuları değil, aynı anda kesilen faturaları sayar. İade servisinin 56 ms'si başka servisleri beklemekle geçiyor, yani program bir fatura beklerken ötekine geçecek biçimde yazılabilir. Eldeki dört sunucu ikişer fatura yürütürse üst sınır, sunucu almadan da 125 olur.

Kendi servisinin hangi rapora benzediğini bir çarpma gösterir: o satırdan saniyede geçen fatura × tutma süresi. İlk raporda 125 × 8 = 1.000 ms, kilit hiç boş değil; yeni sunucu ancak bu süreyi kısaltırsa işe yarar. İkincide 500 ms, eklenecek faturaya yer var.

Sipariş ekranını hızlandırırken bir parçayı sıfıra indirip kalan süreye bakmıştın. Aynı hesabı burada yap. Sunucu ekleyerek ancak 56 ms'yi paylaştırabilirsin; onu sıfıra indir, 64 ms'den geriye 8 ms kalır, 64 / 8 = 8 kat. Sıralı bölümün payı 1/8 ise hiçbir sunucu sayısı tek sunucunun 8 katından fazlasını veremez. On altı sunucu için bulduğumuz 125 de tek sunucunun tam 8 katı. Amdahl da 1967'de aynı yoldan gitmişti: programların veri yönetimine harcadığı ve sırayla yürüyor görünen iş, ulaşılabilecek iş hacmine bir üst sınır koyuyordu.

## Sekiz milisaniyenin içi

İlk rapora dön. Tavanı tutma süresi belirlediğine göre onu kısaltmak sunucu almaktan iyidir.

SQL Server bir satırı değiştirirken aldığı kilidi, yalıtım düzeyi ne olursa olsun, transaction bitene dek bırakmaz. Sayacı artırdıktan sonra yaptığın her iş bu süreye girer, commit'in günlüğü diske yazması da. Numaraya bakmayan işleri sayacın önüne al:

```sql
BEGIN TRANSACTION;
-- vergi, toplam, müşteri denetimi: numaraya bakmayan bütün işler
UPDATE dbo.Sayac SET @no = Son = Son + 1 WHERE Seri = 1;  -- kilit alındı
INSERT dbo.Fatura (Seri, No, Tutar, Kesildi) VALUES (1, @no, @tutar, SYSDATETIME());
COMMIT;                                                   -- kilit bırakıldı
```

8 ms'nin 6'sı böyle işlerse kilit 2 ms tutulur ve tavan 500'e çıkar. Azure SQL Database'de hep açık, SQL Server 2025'te isteğe bağlı olan iyileştirilmiş kilitleme (optimized locking) satırın kilidini erken bırakır, ama aynı satırı değiştirecek olan yine ilk transaction'ın bitmesini bekler; hesap değişmez. Bunu belgesinden aktarıyoruz, denemedik.

EF Core'da da sıra aynı. Transaction'ı `BeginTransaction` ile kendin açar, numarayı aşağıdaki satırla hazırlıktan sonra alırsın; ardından faturayı ekleyip `SaveChanges` ve `Commit` çağırırsın.

```csharp
int no = db.Database.SqlQuery<int>(
    $"UPDATE dbo.Sayac SET Son += 1 OUTPUT inserted.Son AS Value WHERE Seri = 1").AsEnumerable().Single();
```

Bazen numara önce gelmek zorundadır, çünkü belgenin içinde yazar ve belge imzalanacaktır. İmza servisinin yanıtını kilidi tutarak beklersen ve bu 800 ms sürerse tavan saniyede 1,25 faturaya iner. Numarayı fatura kaydıyla birlikte commit et. İmzalamayı ve göndermeyi ondan sonra yap; başarısız olurlarsa aynı numarayla yeniden dene.

Tutma süresini sunucunun kendisi uzatıyorsa karar döner. Sayaç artırıldıktan sonraki hesapları dolu bir sunucu yapıyorsa fatura, kilidi elinde tutarken işlemci sırası bekler. Süre bu yüzden 12 ms'ye çıkmışsa ve yükü bölmek onu 8'e indiriyorsa tavan 83'ten 125'e çıkar, yeni sunucu bu kez işe yarar.

## Muhasebeye sorulacak üç soru

Önce kaç fatura gerektiğini hesapla. Günde 100.000 fatura kesiyorsun, en yoğun an da ortalamanın yirmi katı olsun (bu oranı örnek için biz seçtik). Tepede saniyede 23 fatura gerekir; 125'lik sayaç buna yeter, dokunma. Günde 500.000 faturada tepe 116'ya çıkar. 125'in altında, ama kilit 8 yerine 9 ms tutulursa tavan 111'e iner ve yetişmezsin.

İşlerin sırasını düzelttin ve tavan hâlâ yetmiyorsa geriye kural kalır. "Tek seri, boşluksuz" sözü veritabanında tek bir satıra dönüşmüştü; söz değişirse tavan da değişir. Hızlanmak için kodu değil kuralı değiştirmeye **performans aracı olarak iş kuralı** (business rule as a performance lever) diyelim. Aşağıdaki tabloda bir numara veren kilit yine 8 ms tutuluyor; yüz numarayı birden veren transaction için 10 ms varsaydık.

| Kural ne diyor? | Sayaca ne olur? | Saniyede en çok |
|---|---|---|
| Tek seri, boşluksuz | tek satır | 125 |
| Her şubenin kendi serisi var | sekiz satır, faturalar eşit dağılıyor | 1.000 |
| Her şubenin kendi serisi var | sekiz satır, faturaların yarısı bir şubede | 250 |
| Numara sonradan verilebilir | tek satır, bir transaction 100 numara veriyor | 10.000 |
| Boşluk olabilir | sayaç satırı kalkıyor | bu hesap sınır koymaz |

Önce serinin bölünüp bölünemeyeceğini sor. Kanun faturaların sıra numarasıyla birbirini izlemesini istiyor, ama şube ve kısımların ayrı sıra kullanmasına izin veriyor; adla ya da özel işaretle ayrılmaları şart. e-Faturada bu ayrımı numaranın başındaki birim kodu yapar, her kodun sırası kendi içinde yürür. Gelir İdaresi bazı kodları yasaklayabildiği için kodları muhasebeyle birlikte seç.

Seriyi bölmenin ne kazandıracağını seri sayısından okuma. Faturaların yarısını kesen şubenin satırı yine saniyede 125'te kalır. Bu 125 toplamın yarısı olduğuna göre toplam 250'yi geçemez. Tavanı en yoğun serinin payı belirler: 125'i o paya böl. Denememizde faturaları sekiz seriye eşit dağıttık. Aynı anda on altı fatura keserken tek seride 110 olan hız 802'ye çıktı (koşular 668 ile 913 arasında). Kilit bu kez 9,75 ms tutulmuştu, o süreyle kâğıtta 820 eder.

Sonra numaranın fatura kesilirken hemen görünmesi gerekip gerekmediğini sor. Gerekmiyorsa faturayı numarasız kaydedersin, tek bir görev bekleyenleri toplu numaralar. Görev yüz faturanın birikmesini beklemesin; saniyede 23 fatura gelirken bu 4 saniyeden uzun sürer, kaç tane varsa onu alsın. Bedeli, numaranın gecikmesi ve görev durursa hiç gelmemesi.

Boşluğu kabul edebiliyorsan sayaç satırına hiç gerek kalmaz. Kanunun boşluğa ne dediğini biz yorumlamıyoruz, fatura için cevabı muhasebe versin; sipariş ya da talep numarası için kararı ürünün sahibi verebilir. SQL Server'ın dizi nesnesi (sequence) numarayı transaction'ın dışında üretir, bir fatura ötekinin commit'ini beklemez. Denememizde aynı anda tek fatura keserken saniyede 109, on altı fatura keserken 1.602 ölçtük (koşular 1.534 ile 1.818 arasında). Karşılığında geri alınan transaction'ın numarası yanar, `IDENTITY` de aynı şeyi yapar.

Raporun öneri satırına artık başka bir şey yazılır: numara transaction'ın sonunda alınsın, yetmezse muhasebeye serinin şubelere bölünüp bölünemeyeceği sorulsun.

## Kendi sayacınla

İki raporu da kendi makinende kurabilirsin. .NET 10 SDK ve SQL Server LocalDB ister; `sqllocaldb info` kurulu örnekleri listeler. Örneğinin adı `MSSQLLocalDB` değilse onu üçüncü değer olarak ver: `8 0 ornek-adi`. Programı boş bir klasöre `fatura-kilidi.cs` adıyla kaydet; `tempdb`'de küçük bir tablo açar, bitince siler.

```csharp
#:package Microsoft.Data.SqlClient@7.1.2
#:property PublishAot=false
// dotnet run fatura-kilidi.cs [kilit altında ms] [kilitten önce ms] [LocalDB örneği]
using System.Diagnostics;
using Microsoft.Data.SqlClient;

int kilitte = args.Length > 0 ? int.Parse(args[0]) : 8;
int once = args.Length > 1 ? int.Parse(args[1]) : 0;
string ornek = args.Length > 2 ? args[2] : "MSSQLLocalDB";
string bag = $@"Server=(localdb)\{ornek};Database=tempdb;Integrated Security=true;Encrypt=false";

using var ana = new SqlConnection(bag);
ana.Open();
object? Sql(string s) => new SqlCommand(s, ana).ExecuteScalar();
Sql("DROP TABLE IF EXISTS dbo.DenemeSayac; CREATE TABLE dbo.DenemeSayac (Seri int PRIMARY KEY, Son int NOT NULL); INSERT dbo.DenemeSayac VALUES (1, 0);");

Console.WriteLine("istemci  olculen/s  hesap/s  once ms  tutma ms  fatura ms");
foreach (int n in new[] { 1, 2, 4, 8, 16 })
{
    var olcum = new List<(double once, double tutma, double hepsi)>();
    var saat = Stopwatch.StartNew();
    var isler = Enumerable.Range(0, n).Select(_ => new Thread(() =>
    {
        using var b = new SqlConnection(bag);
        b.Open();
        while (saat.ElapsedMilliseconds < 3000)
        {
            long t0 = Stopwatch.GetTimestamp();
            if (once > 0) Thread.Sleep(once);                    // kilitten önceki iş
            double o = Stopwatch.GetElapsedTime(t0).TotalMilliseconds;
            using var tx = b.BeginTransaction();
            new SqlCommand("UPDATE dbo.DenemeSayac SET Son += 1 WHERE Seri = 1", b, tx).ExecuteNonQuery();
            long t1 = Stopwatch.GetTimestamp();                  // kilit bizde
            // Sleep(2) Windows'ta 15 ms sürebilir; kilidi tek kişi tuttuğu için dönerek bekliyoruz
            while (Stopwatch.GetElapsedTime(t1).TotalMilliseconds < kilitte) Thread.SpinWait(50);
            tx.Commit();                                         // kilit bırakıldı
            var sonuc = (o, Stopwatch.GetElapsedTime(t1).TotalMilliseconds, Stopwatch.GetElapsedTime(t0).TotalMilliseconds);
            lock (olcum) olcum.Add(sonuc);
        }
    })).ToList();
    isler.ForEach(t => t.Start());
    isler.ForEach(t => t.Join());
    double hiz = olcum.Count / saat.Elapsed.TotalSeconds;
    double onceMs = olcum.Average(x => x.once), tutma = olcum.Average(x => x.tutma);
    double hesap = Math.Min(1000 / tutma, n * 1000 / (onceMs + tutma));
    Console.WriteLine($"{n,7} {hiz,10:F0} {hesap,8:F0} {onceMs,8:F1} {tutma,9:F1} {olcum.Average(x => x.hepsi),10:F1}");
}
Sql("DROP TABLE dbo.DenemeSayac;");
```

```bash
dotnet run fatura-kilidi.cs 8
dotnet run fatura-kilidi.cs 8 56
dotnet run fatura-kilidi.cs 2
```

Her istemci aynı anda tek fatura keser. Komutları çalıştırmadan önce 1, 8 ve 16 istemci için beklediğin hızı yaz; her komut on beş saniye dolayında sürer. Sonucu 125 ile değil `hesap/s` sütunuyla karşılaştır. O sütun iki üst sınırın küçüğü, ekrandaki `once ms` ve `tutma ms` değerlerinden hesaplanıyor. İkisi de istediğinden biraz uzun çıkar: commit tutma süresine eklenir, Windows da 56 ms'lik uykuyu uzatır (bizde 64 ms dolayına). Makinen başka işlerle doluysa ölçülen hız hesabın belirgin biçimde altında kalabilir; sen hızın kaç istemciden sonra artmayı bıraktığına bak.

Sonra kendi sisteminde herkesin değiştirdiği bir satır bul: bir numara, bir bakiye, bir stok adedi. Saati, o satırı değiştiren komut *döndüğünde* başlat, commit dönünce durdur; tutma süresi bu. Komuttan önce başlatırsan kilidin önünde beklediğin süreyi de sayarsın. İlk raporun sekiz sunucusunda 8 yerine 512 ms ölçer, tavanı saniyede 2 fatura sanırdın. Deneme ortamında birkaç işlem ilk tahmini verir, ısınma payı taşıyan ilkini sayma; canlının ağı ve diski farklıysa süreyi orada da günlüğe yazdır.

En yoğun saniyede o satırdan kaç işlem geçtiğini kayıtların zamanından sayabilirsin. Sorgu yalnız okur, ama zaman sütununda dizin yoksa bütün tabloyu tarar; canlının bir kopyasında ya da sakin bir saatte çalıştır. Tablo, sütun ve tarihi kendine göre değiştir:

```sql
SELECT TOP (1) COUNT(*) AS Adet
FROM dbo.Fatura
WHERE Seri = 1 AND Kesildi >= '2026-12-01'
GROUP BY CONVERT(datetime2(0), Kesildi)
ORDER BY COUNT(*) DESC;
```

Adedi tutma süresiyle çarp. 1.000 ms'ye yakınsa kilit o saniyede doluydu, önce tutma süresine ve kurala bak; çok altındaysa hızını sınırlayan henüz bu satır değil. Buraya kadarı yarım saate sığar. Canlı sayaçta yük denemesi yapma; numara tüketir, gerçek faturaları bekletir.

Aynı günlüğe kilidin dışındaki işi de yazdırırsan sıralı payı bulursun: tutma süresini ikisinin toplamına bölersin, komutun içinde kilidi beklerken geçen süreyi hiçbirine katmazsın. Diyelim 1/8 çıktı, sunucuları birer birer artırıp hızı yeniden ölçtün. Hesabına göre 16 sunucuda 8 kat hızlanmalıydın, eğri öyle gitmiyor. Hesap neyi atladı?

## Kaynakça

- Amdahl, G. M. (1967). *Validity of the single processor approach to achieving large scale computing capabilities*. AFIPS Conference Proceedings 30, s. 483-485. [doi:10.1145/1465482.1465560](https://doi.org/10.1145/1465482.1465560).
- 213 sayılı Vergi Usul Kanunu, m. 231/1. [Metin](https://www.mevzuat.gov.tr/MevzuatMetin/1.4.213.pdf).
- Gelir İdaresi Başkanlığı. *509 Sıra No.lu Vergi Usul Kanunu Genel Tebliği*, güncel metin, V.4 Belge Numarası. [Metin](https://ebelge.gib.gov.tr/dosyalar/tebligler/Dipnotlu_Guncel_Sekli_ile_509_Sira_No%27lu_VUK_Genel_Tebligi.pdf).
- Microsoft (2026). *Transaction locking and row versioning guide*. 2 Kasım 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide).
- Microsoft (2026). *Optimized locking*. 20 Ekim 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/performance/optimized-locking).
- Microsoft (2022). *Control transaction durability*. 11 Kasım 2022. [Bağlantı](https://learn.microsoft.com/en-us/sql/relational-databases/logs/control-transaction-durability).
- Microsoft (2025). *CREATE SEQUENCE*. 18 Kasım 2025. [Bağlantı](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-sequence-transact-sql).
- Microsoft (2025). *IDENTITY (Property)*. 30 Ekim 2025. [Bağlantı](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql-identity-property).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (16 mantıksal işlemci), Windows 11 Enterprise 10.0.26200, SQL Server 2025 LocalDB (17.0.4025.3, Express), .NET 10.0.13, Microsoft.Data.SqlClient 7.1.2. Komut `dotnet run Numara.cs tam`; her düzen ikişer saniyelik beş koşu, seçenekler dönüşümlü, ortanca. İstemciler veritabanıyla aynı makinede ve yüksek öncelikte çalıştı, arada ağ yoktu; 8 ms'lik iş yapay bir beklemeydi. Makinede başka programlar da çalışıyordu, işlemci yükü başta %54, sonda %74'tü (birer okuma). "Kendi sayacınla" programı aynı makinede birkaç kez koşuldu; `once ms` değeri makinenin sakin olduğu son iki koşudan. Entity Framework Core 10.0.0 ile yalnız numara alma sırası denendi, hız ölçülmedi.
