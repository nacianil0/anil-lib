---
article_id: article_8b2ff31e-92cf-4c36-b4b0-ff9359c6ad2f
title: "İşlemci %5, İstekler Sırada: Boş Sistem Nasıl Dolar?"
slug: islemci-yuzde-5-istekler-sirada
category: birlikte-calisma
level: intermediate
reading_order: 16
summary: "Sipariş sunucusunun ekranında işlemci %5 görünüyor, sırada bekleyen istekler ise artıyor. Sunucunun saniyede en çok kaç istek bitireceğini çalıştırmadan söyleyecek, aynı hesabı kendi sistemindeki bir uç için de kuracaksın."
tags:
  - performans
  - kapasite
  - is-hacmi
  - yanit-suresi
content_hash: sha256:045d71615e5a40878c7bf77a13a67888f99b69422d5a7815057997856b4e7ae3
classification_version: 1
classification_batch: 6
---
## Ekrandaki iki satır

Sipariş sunucusunun izleme ekranında iki satır yan yana duruyor. Biri işlemcinin %5 çalıştığını yazıyor. Öteki sırada bekleyen istekleri sayıyor ve o sayı artıyor.

Sunucu tek, sekiz çekirdekli. Ekip iş parçacığı sayısını ayar dosyasında 200'e sabitlemiş; alt sınır da üst sınır da bu. Her istek bir iş parçacığı alıyor ve yanıt dönene kadar bırakmıyor. İstek başına 4 ms işlemci işi var, gerisi kargo servisine yapılan tek bir çağrı. Ekip kargo şirketine sormuş: çağrı her seferinde 2 saniye sürüyor, yük artınca uzamıyor, gönderilenlerin hepsi kabul ediliyor. Sunucuda çağrı sayısını kısan başka bir ayar yok; önbellek ve zaman aşımı da kurulmamış. İstekler gün boyu geliyor, sıra hiç boşalmıyor.

Ekip ikinci bir sunucu istemeden önce sana soruyor: bu sunucu saniyede ortalama en çok kaç istek bitirir? Onlara bir sayı ve o sayının nereden çıktığını söyleyeceksin.

Hangi satıra inandığın sayını değiştirir. İşlemciye bakan, sunucunun çok daha fazlasını kaldıracağını düşünür ve sırayı oluşturan arızayı aramaya başlar. Sıraya bakan, sunucunun dolduğunu söyler; o zaman da %5'in yanlış ölçüldüğünden kuşkulanır.

## Saniyede kaç istek?

En çok 100 istek bitirir. Ekrandaki iki satır da doğru.

Bir iş parçacığı isteği aldıktan sonra 2 saniye boyunca başkasını alamaz, yani saniyede yarım istek bitirir. 200'ü yan yana saniyede 100 istek eder. (4 ms'yi de katıp 99,8 bulduysan sen de haklısın.) İşlemcinin hızı bu hesapta hiç geçmedi. 100 isteğin işlemci işi her saniye 100 × 4 ms = 400 ms tutar; bu, bir çekirdeğin 0,4'ü, sekiz çekirdeğin %5'idir. Saniyede 100'den fazla istek geldikçe sıra uzar, işlemci yine %5'te kalır.

2.000 dediysen sekiz çekirdeği 4 ms'ye böldün. O sayı işlemcinin tavanı ve doğru, ama istekler oraya varamıyor. Kargo servisini bekleyen iş parçacığı işlemciyi bırakır, isteği bırakmaz. İşlemci yeni isteği çalıştırmaya hazırdır, onu alacak iş parçacığı yoktur. Art arda 430 sorgu gönderen sipariş sayfasında da işlemciler boş görünüyordu; oradaki bekleme bir sayfayı uzatıyordu, buradaki sonraki isteğin yerini de tutuyor.

![Üstte sırada bekleyen istekler ve bir ok. Altında 200 kare: her iş parçacığında bir istek var, her biri 2 saniyede bir boşalıyor, saniyede 100 boş yer çıkıyor. En altta 8 çekirdek: ortalama 0,4'ü çalışıyor, %5.](assets/ayni-an-iki-gorunus.svg "Şekil 1 — Aynı an, iş parçacıklarından ve çekirdeklerden bakınca")

İş parçacıkları gibi sayısı sınırlı, bir iş için alınıp iş bitince geri verilen kaynaklara **havuz** (pool) denir. Şekil 1'deki iki grup kare iki ayrı şeyi sayıyor. Başlamış ama henüz bitmemiş işlerin sayısı **eşzamanlılık** (concurrency), aynı anda gerçekten çalışanların sayısı **paralellik** (parallelism). Bu sunucuda ilki 200, ikincisi ortalama 0,4.

Aynı hesabı tersinden de kurabilirsin. Rastgele bir anda sunucunun içine bak: orada son 2 saniyede girmiş istekler vardır, daha öncekiler çıkmıştır. Saniyede 100 istek girdiğine göre 100 × 2 = 200 istek görürsün. İstekler farklı sürüyorsa ortalamaları koyarsın:

```text
içerideki iş = saniyede biten iş × bir işin içeride geçirdiği süre
```

Üç sayı da uzun bir sürenin ortalamasıdır. Bu çarpımın adı **Little yasası** (Little's law). John Little 1961'de ispatladı; sürelerin nasıl dağıldığını ya da kimin önce alındığını bilmen gerekmiyor, sistemin o süre boyunca aynı düzende çalışması yetiyor. Günde on milyon kaydı hesaplarken herhangi bir anda 116 kaydın yanıt beklediğini de böyle bulmuştun.

İkisini bilince üçüncüsü çıkar. Sunucuya saniyede 120 istek geldiğini düşün. Hepsini yetiştirmek için içeride 120 × 2 = 240 istek bulunmalı, 200 iş parçacığı buna yetmez. Sıra saniyede 20 büyür ve bir dakikada 1.200 istek olur. İstekler geliş sırasıyla alınıyor ve kimse vazgeçmiyorsa o anda gelen istek 1.200 / 100 = 12 saniye bekler.

## Ekibin iki önerisi

120 istek için ekipten iki öneri geliyor. Biri iş parçacığı sayısını 400'e çıkarmak. Öteki kargo çağrısını eşzamansız (asynchronous) yapmak: `async` bir metot yanıtı `await` ile beklerken iş parçacığını geri verir, yanıt gelince boş bir iş parçacığı işi kaldığı yerden sürdürür.

400 iş parçacığı tavanı 400 / 2 = 200'e çıkarır. Ayarda alt sınırı da 400 yap, çünkü .NET alt sınırın üstündeki iş parçacıklarını hemen değil, talep sürdükçe ekler (Microsoft, 2022). İkinci bir sunucu da 200 iş parçacığı daha getirip aynı 200'e varır; işlemcisi %5'te duran bir makinen daha olur. Eşzamansız sürümde ise iş parçacığı sayısı hesaptan düşer. Zincirin bir yerinde `.Result` ya da `.Wait()` kaldıysa düşmez; o satır iş parçacığını yine tutar (Microsoft, 2025).

İkisini de 2 saniyelik yapay bir beklemeyle denedik. 400 istemcinin her biri yanıtını alınca yeni istek gönderdi. 200 iş parçacığı saniyede 99,3, 400 iş parçacığı 199,1 istek bitirdi (üç koşunun ortancası). Eşzamansız sürüm 197,1'e 40'tan az iş parçacığıyla vardı; içeride yine 400 istek bekliyordu. Onun da 200'de kalması istemcilerin sayısından: 2 saniyede birer istek gönderen 400 istemci saniyede 200 istek eder. Kargo çağrısı üç sürümde de 2 saniye sürdü. 200 iş parçacığında 4 saniye olan yanıt öteki ikisinde 2 saniyeye indi; kısalan, sırada geçen zamandı.

Şimdi açılıştaki koşullardan birini değiştir. Kargo servisi aynı anda en çok 50 çağrı işliyor, fazlasını kapısında bekletiyor. İşlediği çağrı yine 2 saniye sürüyor, zaman aşımı yine yok. Saniyede kaç istek biter: 200 iş parçacığıyla, 400 iş parçacığıyla, eşzamansız kodla? 200 iş parçacıklı sürümde bir istek içeride kaç saniye kalır?

Üçünde de 25 istek biter; ikinci sunucu da bunu değiştirmez. Kargo servisi de bir havuz: 50 yeri var, her çağrı bir yeri 2 saniye tutuyor, 50 / 2 = 25. Denememizde eşzamansız sürüm de 25'e indi. İçerideki süreyi Little yasası verir. 200 iş parçacığının hepsi dolu ve saniyede 25 istek bitiyor, demek ki bir istek içeride 200 / 25 = 8 saniye kalıyor; 2'si çağrının kendisi, 6'sı kargonun kapısı. 400 iş parçacığı aynı 25 isteği bu kez 16 saniye içeride tutar.

Bir istek yolda birkaç havuzdan geçer. Her birinin tavanını ayrı bul; sistem en küçüğünden hızlı çalışamaz.

```text
tavan = yer sayısı / bir işin o yeri tuttuğu ortalama süre

işlemci              8 / 0,004 s = 2.000 istek/s
iş parçacıkları    200 / 2 s     =   100 istek/s
kargo servisi       50 / 2 s     =    25 istek/s
```

Süreyi, yerin alındığı andan bırakıldığı ana kadar say; istek aynı havuza iki kez uğruyorsa ikisini topla. Kargonun kapısında bekleyen çağrı henüz yer almamıştır, bu yüzden kargo satırında 2 saniye duruyor. İş parçacığı ise kapıdaki 6 saniyede de tutulur. Bu sunucuyu kalabalık bir saatte ölçersen bir isteğin iş parçacığını 8 saniye tuttuğunu görür, o satırda da 200 / 8 = 25 bulursun. İki satır böyle eşitlenince süreyi neyin uzattığına bak: iş parçacıklarını kargonun kapısı oyalıyor, öyleyse sınır kargo servisi.

25'i yükseltmek için kargo servisine daha az çağrı göndermen gerekir. Yanıtların yarısını önbellekten verebiliyorsan saniyede 50 istek biter. Çağrıyı eşzamansız yapmak hızı artırmaz ama yine de işe yarar: 200 iş parçacığı kargonun kapısında beklemeyince aynı sunucunun kargoya uğramayan uçları çalışmaya devam eder. Karşılığında içerideki istek sayısını artık iş parçacıkları sınırlamaz, o sınırı kendin koyarsın.

İstek 4 ms yerine 400 ms işlemci işi isteseydi karar yine dönerdi. İşlemcinin tavanı 8 / 0,4 = 20'ye iner, en küçük o olur. O sunucuda iki öneri de boşa gider. İkisi de eşzamanlılığı büyütür, tavanı ise paralellik, yani aynı anda çalışabilen 8 çekirdek belirler. İşi azaltır ya da çekirdek eklersin.

## Siparişi veritabanına yazmak

Aynı sunucu siparişi SQL Server'a da yazıyor ve orada da bir havuz var. SqlClient bir süreçte, aynı bağlantı dizesiyle varsayılan olarak en çok 100 bağlantı açar. Hepsi kullanımdaysa istek bekler, beklemesi uzarsa istisna alır (Microsoft, 2026). Kod bağlantıyı kargo çağrısından önce açıp yanıttan sonra kapatıyorsa tavan 100 / 2 = 50'dir, iş parçacıklarınınkinin yarısı. Yanıt geldikten sonra açarsan bağlantı yalnız kısa bir sorgu boyunca tutulur ve sınır başka bir yere geçer.

Kodu değiştirmeden havuzu büyütmek de akla gelir. Bağlantılar dışarıyı beklerken veritabanı boş duruyorsa işe yarar. Veritabanı zaten bitirebileceği kadar iş bitiriyorsa yeni bağlantılardan gelen sorgular bu kez onun içinde bekler. Bunu SQL Server'da, okuyan bir sorguyu durmadan isteyen 500 istemciyle denedik. Havuz 50 iken saniyede 908 sorgu bitti ve bir sorgu veritabanında 55 ms geçirdi. Havuz 500 olunca hız 849'da kaldı, veritabanındaki süre 569 ms'ye çıktı (üç koşunun ortancası). Little yasası bunu baştan söylüyordu: on kat büyüyen havuz da doluyorsa içerideki iş on katına çıkar, hız artmıyorsa süre on kat dolayında uzamak zorunda. 55 ms'yi 500 bağlantıya taşıyıp saniyede 9.000 sorgu bekleyen, o süreyi içeride 50 sorgu varken ölçtüğünü unutmuş olur.

![Yatay eksen bir sorgunun baştan sona süresi, ms. Havuz 50, saniyede 908 sorgu: 494 ms havuz sırasında, 55 ms veritabanında. Havuz 500, saniyede 849 sorgu: 569 ms'nin tamamı veritabanında.](assets/sira-nerede.svg "Şekil 2 — Aynı 500 istemci, iki havuz boyu")

Şekil 2'de iki sorgunun toplam süresi birbirine yakın; sıra havuzun önünden veritabanının içine geçmiş.

İçerisi kalabalıklaşınca hız düşebilir de. Stok servisinde sunucular birbirini onay için bekletiyordu ve otuz iki sunucu sekizden az iş yapmıştı. Welsh ve arkadaşları 2001'de, C ile yazılmış bir Linux sunucusunda iş parçacıklarını çoğaltınca başka nedenlerle benzer bir düşüş ölçmüştü. Bizim ikinci denememizde her iş on bin satırdan birini güncelliyor, bir de hepsinin ortak kullandığı tabloya kayıt ekliyordu. 50 bağlantı, günün iki ayrı saatindeki altı turun altısında da 500 bağlantının önündeydi, ama fark %4 ile %49 arasında oynadı. Kendi işinde farkın ne kadar olacağını önceden bilemezsin; havuzu deneme ortamında küçükten büyüt, hızın artmayı bıraktığı boyda dur.

İş, elindeki bağlantıyı bırakmadan aynı havuzdan ikincisini istiyorsa tavan hesabı tutmaz. Açık bir transaction'ın içinden, aynı bağlantı dizesini kullanan ikinci bir `DbContext` ile günlük yazmak böyledir. Tek koşuluk bir denemede 10 bağlantılı havuzla 9 işçi sorunsuz çalıştı. 10 işçinin her biri bir bağlantı aldı, hepsi ikinciyi beklerken zaman aşımına düştü ve hiç iş bitmedi. Orada tek bağlantı kullan ya da aynı anda başlayan işi havuzdan az tut.

## Kendi makinende beş deneme

Havuz boyunun ne yaptığını kendi makinende, veritabanı kurmadan görebilirsin. Aşağıdaki programda 500 istemci, aynı anda 40 çağrı işleyen yapay bir servisi çağırıyor. Her çağrı 100 ms sürüyor, önündeki havuz 10'dan 500'e büyüyor. Çalıştırmadan önce 10, 20, 40, 100 ve 500 için saniyede kaç iş biteceğini ve bir işin toplam kaç ms süreceğini yaz. Programı boş bir klasöre `havuz.cs` adıyla kaydet; .NET 10 SDK yeter, `dotnet run havuz.cs` bir buçuk dakikada biter.

```csharp
// 500 istemci, önünde havuz olan bir servisi çağırıyor. Servis aynı anda 40 çağrı işliyor,
// her çağrı 100 ms sürüyor (yapay bekleme).
using System.Diagnostics;

const int istemci = 500, servisYeri = 40, isMs = 100;
Console.WriteLine("havuz   iş/s  havuz sırası ms  serviste ms  toplam ms  sayılan  çarpım");
foreach (int havuz in new[] { 10, 20, 40, 100, 500 })
{
    var kapi = new SemaphoreSlim(havuz);
    var servis = new SemaphoreSlim(servisYeri);
    long biten = 0, sira = 0, serviste = 0;
    int iceride = 0;
    bool olc = false, dur = false;

    async Task Istemci()
    {
        while (!Volatile.Read(ref dur))
        {
            long t0 = Stopwatch.GetTimestamp();
            await kapi.WaitAsync();                      // havuzdan yer al
            long t1 = Stopwatch.GetTimestamp();
            Interlocked.Increment(ref iceride);
            await servis.WaitAsync();                    // servisin kapısı
            await Task.Delay(isMs);
            servis.Release();
            Interlocked.Decrement(ref iceride);
            kapi.Release();
            long t2 = Stopwatch.GetTimestamp();
            if (!Volatile.Read(ref olc)) continue;
            Interlocked.Increment(ref biten);
            Interlocked.Add(ref sira, t1 - t0);
            Interlocked.Add(ref serviste, t2 - t1);
        }
    }

    var hepsi = Enumerable.Range(0, istemci).Select(_ => Istemci()).ToArray();
    await Task.Delay(8000);                              // sıra dengelensin
    Volatile.Write(ref olc, true);
    var saat = Stopwatch.StartNew();
    double toplam = 0;
    int bakis = 0;
    while (saat.Elapsed.TotalSeconds < 5)
    {
        await Task.Delay(20);
        toplam += Volatile.Read(ref iceride);            // içeridekileri say
        bakis++;
    }
    Volatile.Write(ref olc, false);
    double hiz = biten / saat.Elapsed.TotalSeconds, ms = 1000.0 / Stopwatch.Frequency / biten;
    Volatile.Write(ref dur, true);
    Console.WriteLine($"{havuz,5} {hiz,6:F0} {sira * ms,16:F0} {serviste * ms,12:F0} {(sira + serviste) * ms,10:F0} {toplam / bakis,8:F0} {hiz * serviste * ms / 1000,7:F0}");
    await Task.WhenAll(hepsi);
}
```

İki tahminini, yatay eksene havuz boyunu koyup çiz, programın sayılarını üstüne ekle. Kâğıtta hız, havuz ile 40'ın küçüğünün 0,1 saniyeye bölümüdür; toplam süre de 500'ün o hıza bölümü. Programın hızı biraz altta kalır, çünkü 100 ms'lik bekleme tam 100 ms sürmez. Bizde 107 ms sürdü ve 40 yer saniyede 400 yerine 40 / 0,107 = 374 iş verdi. "Sayılan" sütunu havuzun içindekileri birer birer saydı, "çarpım" sütunu hız ile servisteki süreyi çarptı; Little yasası tutuyorsa ikisi birbirine çok yakın çıkar. Bu servis kalabalıktan yavaşlamıyor, bu yüzden hızın düştüğünü görmezsin.

## Fatura ile gece hesabı, yeni sayılarla

Fatura numarasının kilidini tek yeri olan bir havuz gibi düşün. Numara yine tek seride ve boşluksuz ilerliyor, kilit bu kez commit dahil 5 ms tutuluyor, faturanın başka işi yok. Altı sunucunun her biri aynı anda beş fatura taşıyor ve kuyruk hiç boşalmıyor. Saniyede en çok kaç fatura kesilir, biri ortalama kaç ms sürer? Elindeki para ya altı sunucu daha almaya ya da 5 ms'nin 3'ünü kilidin dışına taşımaya yetiyor; hangisi?

Gece hesabı da değişmiş olsun. Tek makinede 12 saat sürüyor, sürenin %25'i hesabı bölünemeyen tek bir müşterinin. Kalan müşteriler, onun makinesi dahil, bütün makinelere eşit dağılıyor ve bölmenin bedeli yok. 8 makineyle kaç saat, 80 makineyle kaç saat sürer? Sabaha yetişmesi için 3,5 saatte bitmesi gerekiyorsa kaç makine alırsın?

Faturada kilidin tavanı 1 / 0,005 = 200. İçeride 6 × 5 = 30 fatura var, süre 30 / 200 = 150 ms. Geçen sefer bunu kilidin önündeki faturaları dizerek bulmuştun, şimdi bir bölme yetti. On iki sunucu 200'ü değiştirmez, içeridekileri 60'a, süreyi 300 ms'ye çıkarır. Kilit 2 ms'ye inerse tavan 1 / 0,002 = 500 olur ve bir fatura 30 / 500 = 60 ms sürer. Hız da süre de iyileştiği için parayı kilide ayırırsın.

Gece hesabında tavan işe yaramaz, çünkü iş sürekli akmıyor; başlıyor ve bitiyor. Soru "saniyede kaç" olmaktan çıkıp "en son hangi makine bitirir" oluyor. Büyük müşteri 3 saat, kalanlar 9 saat. 8 makinede 3 + 9/8 = 4,125 saat, 80 makinede 3 + 9/80 = 3,11 saat sürer; makine on katına çıkarken hızlanma 2,9 kattan 3,9 kata çıkar. 3,5 saat için küçüklere yarım saat kalır, 9 / 0,5 = 18 makine gerekir. Büyük müşteriyi bir makinede yalnız bırakabiliyorsan dört makine yeter: ötekilere üçer saat düşer ve hesap 3 saatte biter.

## Kendi sisteminden bir satır

Bir sistemin hızını çalıştırmadan tahmin etmek için sorduğun beş soruya Teknoloji Föyü demiştik. Bir satırı şunu soruyor: aynı anda içeride kaç iş olabilir? Onu kendi işinde, dışarıya çağrı yapan bir uç için doldur. Eşzamansız yazılmış, kurgusal bir kargo fiyatı ucuna en yoğun anda saniyede 90 istek geliyor ve onları iki sunucu karşılıyor:

| Havuz | Tutma süresi | Gereken yer | Var olan yer | Tavan |
|---|---|---|---|---|
| Dış fiyat servisi | 0,8 s (ölçüm) | 90 × 0,8 = 72 | 60 (sağlayıcının sınırı) | 60 / 0,8 = 75 istek/s |
| Bağlantı havuzu | 0,12 s (ölçüm) | 90 × 0,12 = 10,8 | 2 × 100 (ayar) | 200 / 0,12 = 1.667 istek/s |
| İşlemci | 0,004 s (ölçüm) | 90 × 0,004 = 0,36 | 2 × 8 çekirdek | 16 / 0,004 = 4.000 istek/s |

Yoğunluk sürdükçe her saniye 90 - 75 = 15 istek birikir. Bağlantı havuzunu büyütmek de sunucu eklemek de bunu değiştirmez; sağlayıcıdan yer istenir ya da çağrı azaltılır. "Gereken yer" bir ortalamadır; ayara olduğu gibi yazarsan kalabalık bir saniyede yetmez.

Kendi satırında 90'ın yerine en yoğun anda gelen isteği yaz. Biten isteği yazarsan eksik yer görünmez, çünkü dolu bir uçta biten istek tavanı aşamaz. Dış servisin süresini, kapısında kimsenin beklemediği bir saatten al; kalabalık saatteki süre kapıda bekleyeni de içerir ve tavanı olduğundan küçük gösterir. Öteki süreleri en yoğun saatten al. İşlemcininki günlükte yazmaz; işlemci yüzdesini çekirdek sayısıyla çarpıp saniyede biten isteğe böl. Sipariş sunucusunda 0,05 × 8 / 100 = 0,004 saniyeydi.

Hepsinde ortalamayı kullan, ortanca burada yanıltır. İsteklerin onda biri 20 saniye, kalanı 10 ms sürüyorsa ortanca 10 ms'dir ve 200 iş parçacığına saniyede 20.000 istek yazdırır; ortalama 2 saniyedir, tavan yine 100. Dış servisin kaç çağrıyı birlikte kabul ettiğini bilmiyorsan sağlayıcıya sor, yanıt gelene kadar yanına "varsayım" yaz. Süreler günlüğünde duruyorsa bu yarım saatlik bir iş, durmuyorsa önce onları yazdırman gerekir. Üretime yük bindirme.

Sonra satırı denetle. En yoğun dakikada saniyede kaç istek bittiğini, aynı dakikanın ortalama süresiyle çarp; o sırada içeride kaç iş olduğunu bulursun. Var olan yerin çok altındaysa sınırı başka havuzda ara. Yakınsa o havuz doludur, ama sınır o olmayabilir. Kargo servisi 50 çağrıyla sınırlıyken iş parçacıkları da doluydu, 25 × 8 = 200; onları kargonun kapısı oyalıyordu. Dış serviste çarpım var olan yeri aşıyorsa fazlası kapıda bekliyordur.

İş parçacığı sayısını sabitlemediysen var olan yer durmadan değişir. `dotnet-counters monitor -n UygulamaAdı` komutunda `dotnet.thread_pool.thread.count` satırını izle (.NET 8 ve öncesinde adı `ThreadPool Thread Count`): işlemci boşken bu sayı yavaş yavaş artıyorsa istekler iş parçacığı bekliyordur (Microsoft, 2022).

Diyelim satır sana iş parçacıklarını gösterdi, sipariş sunucusunda kargo çağrısını eşzamansız yaptın ve kargo servisi buna yetişiyor. Bekleyen sıra eridi, daha çok istek bittiği için işlemcinin satırı da %5'ten yukarı çıktı. Yer sayısını düzelttin, sistem artık işlemciyi kullanıyor. Kampanya için ne kadar payın kaldı?

## Kaynakça

- Little, J. D. C. (1961). *A Proof for the Queuing Formula: L = λW*. Operations Research 9(3), s. 383-387. [doi:10.1287/opre.9.3.383](https://doi.org/10.1287/opre.9.3.383).
- Welsh, M., Culler, D. & Brewer, E. (2001). *SEDA: An Architecture for Well-Conditioned, Scalable Internet Services*. SOSP, s. 230-243. [doi:10.1145/502034.502057](https://doi.org/10.1145/502034.502057).
- Microsoft (2025). *ASP.NET Core best practices*. 29 Aralık 2025. [Bağlantı](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/best-practices).
- Microsoft (2022). *Debug ThreadPool starvation*. 19 Nisan 2022. [Bağlantı](https://learn.microsoft.com/en-us/dotnet/core/diagnostics/debug-threadpool-starvation).
- Microsoft (2026). *SQL Server connection pooling with Microsoft.Data.SqlClient*. 2 Ekim 2026. [Bağlantı](https://learn.microsoft.com/en-us/sql/connect/ado-net/sql-server-connection-pooling).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci), Windows 11 (10.0.26200), .NET 10.0.13, SQL Server 2025 Express LocalDB (17.0.4025.3, 8 zamanlayıcı), Microsoft.Data.SqlClient 6.1.8. Üç tur, ikinci turda sıra ters; denemelerin yük ortancaları %7-59. İş parçacığı denemesi 5 saniye ısınma ve 4 saniye ölçüm, dış servis yapay bekleme. Veritabanı denemesi 3 ve 4 saniye, istemciler veritabanıyla aynı makinede, bağlantılar önceden açık; havuz sırası programın kapısında tutuldu. Okuyan sorguda havuz 10 ile ortanca 799 çıktı, 50 bağlantı turlarda onun 0,99-1,36 katıydı; 500 bağlantının 1,04-1,09 katıydı. Dağılan güncelleme iki oturumda ölçüldü: 50 ve 500 bağlantının ortancaları 12.241 ile 11.336 (yük %11-46, tur içi oran 1,04-1,34), daha önceki oturumda 10.025 ile 7.151 (yük %65-96, oran 1,40-1,49). Ayrı bir denemede SQL Server'ın bekleme sayaçları, bağlantı arttıkça işlerin ortak tablonun son sayfası için daha uzun beklediğini gösterdi. On satıra yığılan güncellemede havuz boyları arasında tutarlı fark çıkmadı. İç içe bağlantı denemesi SqlClient'ın kendi havuzuyla, 3 saniyelik bekleme sınırıyla bir kez koşuldu. ASP.NET Core ve gerçek ağ denenmedi.
