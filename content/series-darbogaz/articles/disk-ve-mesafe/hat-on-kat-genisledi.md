---
article_id: article_10f6382c-cf17-41e9-9eb1-1cd160f28ac0
title: "Hat On Kat Genişledi: Sayfa Ne Kadar Hızlanır?"
slug: hat-on-kat-genisledi
category: disk-ve-mesafe
level: intermediate
reading_order: 25
summary: "Sunucu işini 3 ms'de bitiriyor, uzaktaki müşteri sayfayı 670 ms'de alıyor. Ağ ekibi hattı on kat genişletmeyi öneriyor. İmzadan önce, eldeki birkaç sayıyla yeni süreyi hesaplayabilir misin?"
tags:
  - performans
  - ag
  - http
  - web-sayfasi
content_hash: sha256:4333e706107b26d81fd5688b74eeee9929647a4ef128179049256e40502fcc2a
classification_version: 1
classification_batch: 8
---
## İmza bekleyen teklif

Ağ ekibi senden bir onay bekliyor. ABD'nin doğusundaki müşteriye giden yolun en dar yeri saniyede 100 megabit taşıyor, bunu 1 gigabite çıkaracaklar. Gerekçe, o müşterinin yavaş açılan sayfası: son baytı ona 670 ms'de varıyor.

Sunucuda aranacak bir şey kalmadı. Yavaş sorguyu düzelttin, İstanbul'daki sunucu işini 3 ms'de bitiriyor. Sayfa tek dosya, sıkıştırılmış hâliyle 150 KB, yanında başka istek yok. Müşterinin tarayıcısı her açılışta sıfırdan, TCP üzerinden TLS 1.3 ile bağlanıyor; 670 ms'ye adres çözümü dahil değil. Ping 110 ms. O dar yer en yoğun saatte bile onda birine kadar dolmuyor, kayıp paket de yok.

Sayfa, sunucu ve güzergâh aynı kalacak, yalnız hat on kat genişleyecek. İmzalamadan önce bir sayı söyle: yeni hatta son bayt kaç milisaniyede varır?

Onaylasan da geri çevirsen de gerekçen sorulacak: 670 ms'nin ne kadarı değişiyor?

## 670 ms'nin dökümü

Hesap bugünkü süreyi 667 ms buluyor, ölçülenden 3 ms eksik. Yeni hatta 663 ms veriyor; on katlık genişleme 4 ms kazandırır.

Genişleyen hat yalnız baytları hatta koyma süresini kısaltır. 150 KB 1,2 megabit eder; saniyede 100 megabit taşıyan hat bunu 12 ms'de, 1 gigabitlik hat 1,2 ms'de geçirir. Hat boş olduğu için kazanç aradaki 11 ms'yi aşamaz; kalan süreyi neyin doldurduğunu bilmeden de yeni sayıyı 659 ile 670 arasına koyabilirdin. On katlık hızlanma, sayfa gelirken hep dolu duran bir hatta olur. Bizimki 667 ms'nin yaklaşık 12 ms'sinde dolu.

"Hızlı hat" sözü iki ayrı sayıyı birbirine karıştırıyor. Hattın bir saniyede kaç bit taşıdığına **bant genişliği** (bandwidth), tek bir bitin bir uçtan ötekine kaç milisaniyede vardığına **gecikme** (latency) denir. Teklif ilkini on kat artırıyor. İkincisi yerinde kalıyor; ping, onun gidip gelmiş hâlidir ve yeni hatta da 110 ms okunur.

Bu sayfa o 110 ms'yi altı kez bekliyor (Şekil 1). Tarayıcı önce bağlanmak istediğini yazar ve yanıtını bekler; TCP'nin kuruluşu bir gidiş dönüş, kısaca bir tur ister. TLS 1.3 şifreleme anahtarları için bir tur daha ekler. Üçüncü turda istek gider, sunucu 3 ms sonra yanıta başlar. Ama 150 KB'ın hepsini birden yollamaz, çünkü aradaki yolun ne kadar taşıyabildiğini bilmiyor. 1.460 baytlık 10 parça gönderip onay bekler. Onaylar gelince 20, sonra 40, en son da kalan 33 parçayı yollar.

Kayıp olmadıkça her turda gönderdiğini ikiye katlayıp yolu böyle yoklamaya **yavaş başlangıç** (slow start), onay beklemeden yollayabildiği miktara da pencere denir. Standart, ilk pencere için en çok 10 parça önerir (RFC 6928); daha büyüğüyle başlayan sunucular da var.

![Solda müşteri, sağda sunucu; zaman aşağı doğru akıyor. Altı tur var: bağlantı, şifreleme, sonra 10, 20, 40 ve 33 parça. Hattın dolu olduğu anlar 1,2, 2,4, 4,8 ve 4,0 ms'lik ince şeritler. Son bayt 667 ms'de varıyor, aradaki sürede hat boş.](assets/alti-tur.svg "Şekil 1 — 667 ms boyunca hattan geçenler")

Hesap şöyle toplanıyor:

```text
turlar        6 × 110 ms                           660 ms
sunucu                                               3 ms
hatta koyma   son 33 parça, 100 megabitlik hatta     4 ms
                                                   667 ms
```

Bütün baytları hatta koymak 12 ms tutuyordu, burada 4 ms'si görünüyor. İlk 70 parça hatta konurken zaten onay bekleniyordu, o 8 ms turların içinde kaldı. 1 gigabitte son satır 0,4 ms'ye iner, üsttekiler aynı kalır.

İlk pencerenin 10 olduğunu açılışta söylememiştik; 667'yi bulmak için o gerekiyor, imza için gerekmiyor. Pencere için sekiz ayrı varsayım denedik, geniş hattın kazancı hepsinde 2 ile 7 ms arasında kaldı.

Sipariş sayfasının 430 sorgusunu kodda sayabiliyordun. Burada kodda tek istek var; altı turun beşini bağlantının kuruluşu ve yavaş başlangıç ekliyor.

Ağ ekibi 110 ms'yi de kısaltabilir mi? Fiber üzerinden en çok dörtte birini. İstanbul ile Kuzey Virginia arası kuş uçuşu 8.417 km; ışık fiberde saniyede 200.000 km dolayında yol aldığı için yalnız gidip gelmesi 84 ms tutar. Kalan 26 ms kablonun dolambacından ve yoldaki cihazlardan gelir. Bant daha kolay artıyor; Patterson'ın (2004) derlediği geçmişte o iki katına çıkarken gecikme en çok 1,2 ile 1,4 kat iyileşmişti.

## Aynı sayfanın altı hâli

Süreyi üç terime ayırınca bir öneriyi denemeden tartabilirsin: tur sayısı çarpı bir turun süresi, sunucunun işi, bayt bölü bant. Bu sayfada 660, 3 ve 12 ms. Önce en büyüğüne bakarsın; burada o, turlar. Üçünün toplamı 675 eder, 667'yi turların içinde kalan 8 ms kadar aşar. İletim ile turlar birbirine yakınsa bu fazlalık büyür, orada toplam yerine aşağıdaki programı kullan.

Eski hat 1 megabit olsaydı 150 KB'ın iletimi 1.200 ms tutar, turların 660 ms'sini geçerdi. O sayfada teklif haklı çıkar, süre 1.571 ms'den 706 ms'ye inerdi. 100 megabitte ise işe yarayan değişiklikler başka:

| Değişiklik | Turlar | Son bayt |
|---|---|---|
| Hiçbiri | 6 × 110 ms | 667 ms |
| Hat on kat geniş | 6 × 110 ms | 663 ms |
| Bağlantı açık ama bir süredir boşta | 4 × 110 ms | 447 ms |
| Sayfa dörtte bire inmiş, 37,5 KB | 4 × 110 ms | 445 ms |
| Bağlantı açık, az önce bu boyda bir yanıt taşımış | 1 × 110 ms | 125 ms |
| Sayfanın kopyası müşteriye 11 ms uzakta | 6 × 11 ms | 73 ms |

Açık bağlantı kuruluşun iki turunu siler. Az önce aynı boyda bir yanıt taşıdıysa penceresi de büyümüştür, 103 parça tek turda gider. Boş beklediyse standart, pencereyi baştan başlatmayı önerir (RFC 5681); Linux'ta bunu kapatan bir ayar var.

Çağrıyı tarayıcı yerine kendi servisin yapıyorsa bağlantıyı açık tutmak için ya tek bir `HttpClient`'ı yeniden kullan ya da istemciyi `IHttpClientFactory`'den al. Her istekte `new HttpClient()` yazıp kapatırsan bağlantı havuzu da onunla kapanır. .NET 10'da gerçek `HttpClient` ve TLS ile, uzaklığı, bandı ve pencerenin büyümesini taklit ederek denedik: kuruluş TLS 1.3 ile iki, TLS 1.2 ile üç tur ekledi, aynı istemcinin hemen ardından yolladığı istek bunları beklemedi.

Sayfayı küçültmek bayttan çok tur kazandırıyor: 37,5 KB, 10 ve 16 parçada biter.

Yakındaki kopya tur sayısını değiştirmiyor, her turu onda bire indiriyor. Bedeli bayatlık: asıl sayfa değiştikten sonra kopya bir süre eskisini gösterir. Bir veriyi bellekte tutmaya karar verirken baktığın ölçü burada da işe yarar; iki okumanın arasında eskiyen kopya hiçbir yolculuğu önlemez. Fiyat listesi gibi az değişip çok okunan sayfada kopya tut.

Müşterinin kendi hesap özeti ortak bir kopyaya konmaz. Orada 11 ms uzağa yalnız bir aktarıcı koyabilirsin. Müşteri altı kısa turu onunla yapar, 66 ms. Aktarıcı, açık tuttuğu ve penceresi büyümüş bağlantıdan İstanbul'a bir kez gidip gelir, 113 ms. Son parçalarla birlikte 183 ms eder ve veri her seferinde İstanbul'dan gelir. Uzak bağlantı boşta kalmışsa İstanbul parçaları dört uzun tura yayar, 440 ms. Aktarıcı geleni beklemeden ilettiği için bu kez kısa turların yalnız üçü araya girer, 33 ms; sunucunun işi ve son parçalarla 480 ms eder.

Turları kodun da çoğaltabilir. React bileşenlerin, her biri öncekinin yanıtını bekleyen beş küçük çağrı yapıyorsa açık bağlantıda bile 5 × 113 = 565 ms geçer. Sunucu beşini tek istekte yaparsa 110 + 15 = 125 ms.

## Gece yedeği

Ağ ekibi teklifi geri çekmiyor; hattı gece yedeği için de istiyorlar. Her gece 1 GB'lık tek bir dosya aynı yoldan gidiyor ve 28,5 dakika sürüyor. O saatte hat boş, kayıp yok, iki uçtaki diskler 1 gigabite yetişiyor. Dosya, sayfanın altı bin katından büyük. Hat 1 gigabite çıkınca yedek kaç dakika sürer?

Hat da uzaklık da sayfadakiyle aynı, değişen yalnız gönderilenin boyu.

Yine 28,5 dakika sürer. 1 GB 8 gigabit eder, 100 megabitlik hattan 80 saniyede geçer. 28,5 dakika süren aktarım ise saniyede 4,7 megabit akıtıyor, hattın yirmide birini bile doldurmuyor. Büyük dosyada süreyi çoğu zaman bant belirler; bu yedek ise elindeki bandı kullanmıyor.

Soruda söylemediğimiz neden, pencerenin dar olması. Gönderen, onay gelene kadar en çok alıcının ayırdığı yer kadar veri yollayabilir. TCP'nin pencere ölçekleme seçeneği kapalıysa bu yer 64 KB'ı geçemez (RFC 7323); yedeği alan eski cihazda seçenek kapalı. 44 parça gidiyor, 110 ms onay bekleniyor, 44 parça daha gidiyor. 1 GB bu hızla 15.567 tur eder, 110 ms ile çarpınca 28,5 dakika.

Hattın hiç boş kalmaması için yolda ne kadar veri olmalı? İlk parçanın onayı 110 ms sonra gelir. Bu sürede 100 megabitlik hatta 11 megabit, yani 1,375 MB konabilir; buna **bant ile gecikmenin çarpımı** (bandwidth-delay product) denir. 64 KB'lık pencere bunun yirmide birine varmıyor. Açılıştaki sayfanın tamamı da ancak %11'i, hepsini bir kerede yollasan bile hat dolmazdı.

Pencere yeterince büyürse yedek 100 megabitte 83 saniyeye iner; 80 saniyenin üstüne her parçanın 40 baytlık başlığı ve ilk turlar ekleniyor. Hattı ondan sonra genişletirsen 9,5 saniyeye iner, 8,7 kat hızlanır. Geniş hatta çarpım 13,75 MB'a çıktığı için pencerenin de ona göre büyümesi gerekir.

![İki ekseni de logaritmik grafik: yatayda gönderilen boy, düşeyde süre. 100 megabit ile 1 gigabitin çizgileri sayfanın boyunda ve 1,375 MB dolayında üst üste, sonra ayrılıyor; 1 GB'ta 83 s ve 9,5 s. 64 KB pencerenin çizgisi 1 GB'ta 28,5 dakikaya çıkıyor.](assets/boy-ve-hat.svg "Şekil 2 — Aynı yolda boy büyüdükçe süre")

Şekil 2'de iki hattın çizgisi çarpımın çevresine kadar üst üste gidiyor. 15 MB'ta geniş hat 1,52 kat, 1 GB'ta 8,7 kat kazandırıyor. 64 KB'lık pencerenin çizgisi ise iki hatta da aynı.

Büyük bir aktarımda bu yüzden üçüncü terime iki hızdan küçüğünü yaz: hattın hızı ve pencerenin izin verdiği hız. İkincisi, bir turda giden miktar bölü turun süresidir; burada 64 KB / 110 ms, saniyede 4,7 megabit. En büyük terim yine üçüncüsü çıkar, onu kısaltacak olan da pencere olur. Küçük sayfada bu düzeltme gerekmez, pencerenin etkisini orada tur sayısı taşıyor.

Yolda kayıp varsa üçüncü bir tavan daha var, o zaman üçünün en küçüğünü yaz. On binde bir parça kaybolsa, her kayıpta hızını yarıya indiren klasik TCP'yle tek bir aktarım iki hatta da saniyede 10 megabiti aşamaz (RFC 3819).

## En yoğun saniye

Sayfanın hesabı açılıştaki bir cümleye yaslanıyor: hat en yoğun saatte bile onda birine kadar dolmuyor. Dolu hatta parçalar sırada bekler ve bu bekleme her tura eklenir. Sıra 200 ms tutsaydı bir tur 310 ms, sayfa 6 × 310 + 7 = 1.867 ms sürerdi. En büyük terim yine turlar, ama turu uzatan bu kez hattın kendisi. Genişletmek o sırayı eritirse süre 663 ms'ye iner, teklifi de imzalarsın. Bu yüzden ping'e hattın en yoğun olduğu anda bak.

Doluluğu ölçmeden de kestirebilirsin. Bir sistemin hızını çalıştırmadan tahmin etmek için seri boyunca doldurduğun beş soruluk Teknoloji Föyü'nde boş kalan soru bunun için: iş birimi ne, günde ve en yoğun anda kaç tane? Gündüz hattı yalnız müşteri portalı kullanıyorsa satır şöyle dolar (sayılar kurgusal):

| | Müşteri portalı |
|---|---|
| İş birimi | Bir sayfa açılışı, 150 KB ya da 1,2 megabit |
| Günde | 120.000 açılış, saniyede ortalama 1,4 |
| En yoğun saat | Günün %20'si, 24.000 açılış, saniyede 6,7 |
| En yoğun saniye | 20 açılış |

Bu sayılarla hat günün ortalamasında %1,7, en yoğun saatte %8, en yoğun saniyede %24 dolu. Ağ ekibinin "onda biri" saatlik sayıdan geliyor. Sırayı oluşturacak olan ise kalabalık saniyeler; portalda onlarda bile hattın dörtte üçü boş. O saniyede 83 sayfa açılsaydı 100 megabit dolar, genişletmek ilk seçenek olurdu.

Aynı dört boşluğu kendi sisteminden bir sayfa ya da uç nokta için doldur. Sayıları erişim günlüğünden al; en yoğun saniyeyi tahmin etme, kayıtları saniyeye göre grupla. Günlük sayıyı 86.400'e bölünce çıkan ortalama en yoğun saniyeden büyükse bir yeri yanlış saymışsındır. Sonra en yoğun saatte saniyeye düşen sayıyı (portalda 6,7) yanıtın megabit cinsinden boyuyla çarp, hattın hızına böl ve ağ izleme ekranında aynı saatin doluluğuyla karşılaştır. Ekran seninkinin birkaç katını gösteriyorsa hattı başka işler de kullanıyordur; sırayı o toplam belirler.

## Sunucunun payı

Üç terimin ortasındaki, bu sayfada 3 ms'ydi. Aynı müşteri portaldaki bir rapordan da yakınıyor. Raporun yanıtı 150 KB'tan küçük, demek yolda geçen süre 0,67 saniyeyi aşmıyor; sunucuda kaç saniye geçtiğini henüz bilmiyorsun.

Rapor, müşterinin hareketlerindeki tutarları topluyor. Tabloda 8 milyon satır var, 8 KB'lık bir veri sayfasına 20 satır sığıyor. Bu müşterinin 600.000 satırı tabloya dağılmış, tutar indekste yok, istatistik güncel. Plan ise 2.000 satırlık bir müşteriyle kurulup saklanmış. Sunucuda indeks yolu satır başına 25 mikrosaniye, tabloyu baştan sona okumak 3 saniye tutuyor. Müşteri şimdi kaç saniye bekliyor, plan yeniden kurulursa SQL Server hangi yolu seçer? Önce yakına bir aktarıcı mı koyardın, planı mı yenilerdin?

Saklanan plan indeks yolunda; 600.000 satır 15 saniye eder. Plan yenilenirken bu satırlar tablonun yalnız %7,5'i görünür, ama kararı yüzde vermiyordu. 8 milyon satır 400.000 veri sayfası tutar. Bunun dörtte biri ile üçte biri 100.000 ile 133.333 satırdır; 600.000 satır çok üstünde kaldığı için SQL Server tabloyu baştan sona okur ve rapor 3 saniyede biter. Sürelerden gidersen de aynı yere varırsın, 3 saniye / 25 mikrosaniye 120.000 satır eder.

Yeni plan 12 saniye kazandırır, aktarıcı en çok yarım saniye. Kalan 3 saniye de en büyük terim olduğu için ağdan önce kapsayan indekse bakarsın. Yeni planı saklatıp herkese verirsen 2.000 satırlık müşteri 50 ms yerine 3 saniye bekler; planı her çağrıda yeniden kurdurmak ikisini de korur.

## Kendi sayfanda

Aşağıdaki program parçaları tek tek hatta koyup onaylarını bekleyerek süreyi hesaplar, ağa çıkmaz. .NET 10 SDK ile boş bir klasörde `sure.cs` adıyla kaydedip `dotnet run sure.cs` ile çalıştır. Sayı vermezsen açılıştaki sayfayı alır.

```csharp
using System.Globalization;

// dotnet run sure.cs -- 150000 110 100 3   (bayt, ping ms, Mbit/sn, sunucu ms; ondalık için nokta)
double[] g = args.Length > 0
    ? [.. args.Select(a => double.Parse(a, NumberStyles.Float, CultureInfo.InvariantCulture))]
    : [150_000, 110, 100, 3];
double bayt = g[0], ping = g[1], mbit = g[2], sunucu = g[3];

Yaz("bugün", Sure(bayt, ping, mbit));
Yaz("on kat geniş hat", Sure(bayt, ping, mbit * 10));
Yaz("dörtte bir boy", Sure(bayt / 4, ping, mbit));
Yaz("açık bağlantı, boşta kalmış", Sure(bayt, ping, mbit, kurulum: 0));
Yaz("onda bir mesafe", Sure(bayt, ping / 10, mbit));

void Yaz(string ad, double ms) => Console.WriteLine($"{ad,-30}{ms,9:F0} ms");

// kurulum: TCP 1 + TLS 1.3 için 1 tur. pencere: onay beklemeden yollanan parça.
double Sure(double boy, double rtt, double hiz, int kurulum = 2, int pencere = 10)
{
    var onaylar = new Queue<double>();
    double hat = 0, parca = 1500 * 8 / (hiz * 1000);
    for (var kalan = Math.Ceiling(boy / 1460); kalan > 0; kalan--)
    {
        double an = hat;
        while (onaylar.Count > 0 && (onaylar.Peek() <= an || onaylar.Count >= pencere))
        {
            an = Math.Max(an, onaylar.Dequeue());
            pencere++;                       // her onay pencereyi bir parça açar
        }
        hat = an + parca;
        onaylar.Enqueue(hat + rtt);
    }
    return (kurulum + 1) * rtt + sunucu + hat;
}
```

1. Giriş istemeyen, yalnız okuyan bir sayfanı ya da uç noktanı seç ve şu satırı PowerShell'de birkaç kez çalıştır. Yalnız verdiğin adresi indirir, sayfanın çağırdığı öteki dosyaları indirmez. Süreler saniye cinsinden, isteğin başından o ana kadardır.

   ```text
   curl.exe -s --compressed -o NUL -w "dns %{time_namelookup} tcp %{time_connect} tls %{time_appconnect} ilk %{time_starttransfer} son %{time_total} bayt %{size_download}\n" https://...
   ```

2. `tcp − dns` bir turdur. `(ilk − tls) − (tcp − dns)` sunucunun işi, `son − ilk` gövdenin geri kalanıdır. Gerçek bir sitede bir koşumuz şunu bastı (binde bire yuvarlandı):

   ```text
   dns 0.008 tcp 0.046 tls 0.099 ilk 0.297 son 0.305 bayt 60375
   ```

   Tur 38 ms, sunucunun işi 160 ms, gövdenin kalanı 8 ms. `tls − tcp` 53 ms, bir turdan uzun, çünkü içinde sertifika denetimi de var; iki turu buluyorsa bağlantı TLS 1.2 olabilir, programda `kurulum = 3` yap.
3. Saniyeleri 1.000 ile çarpıp programa ms olarak ver: `dotnet run sure.cs -- 60375 38 100 160`. Üçüncü sayı en dar hattın hızı; bilmiyorsan 100 yaz, küçük sayfada sonucu az değiştirir (açılıştaki sayfa 10 megabitte 706, 1 gigabitte 663 ms). "Bugün" satırını `son − dns` ile karşılaştır. Bizde program 352, `curl` 297 ms verdi. Aradaki fark gövdede: 10 parçayla başlayan bir sunucu bu boyda iki tur daha beklerdi, burada gövde 8 ms'de bitti. Sunucu büyük olasılıkla daha geniş bir pencereyle başlıyor; `pencere = 50` yapınca program 279 ms buldu.
4. Şimdi ping yerine en uzaktaki müşterinin ping'ini koy ve "bugün" satırının kaç ms'ye çıkacağını çalıştırmadan yaz. Ping'i ondan isteyemiyorsan kuş uçuşu kilometreyi 100'e böl; bu, fiberin ms olarak alt sınırıdır, gerçeği daha uzun çıkar (açılıştaki yolda 84 yerine 110). Tarayıcının geliştirici araçlarındaki yavaşlatma ayarı bu denemenin yerini tutmaz, çünkü bağlantı katmanının üstünde çalışır ve tek tek turları taklit etmez (Meenan, 2016).
5. Üç terimi yan yana yaz, en büyüğünü işaretle. En yoğun saniyede hat doluya yakınsa ping'i o saatte yeniden al. Büyük bir dosya gönderiyorsan üçüncü terimi, dosyayı tek başına indirirken gördüğün hızla hesapla; pencerenin ve kaybın etkisi onun içindedir.

Program ve `curl` yarım saate rahat sığar. Erişim günlüğünü gruplamak, günlüğün nerede durduğuna göre ayrıca zaman isteyebilir.

Uzaktaki müşteride en çok kazandıran değişiklik, kopyayı ona yaklaştırmaktı; yol kısalınca bekleme de kısaldı. Sunucunun içinde yol zaten kısa. Orada, işlemcinin hemen yanında, ondan kat kat çok çekirdeği olan bir ekran kartı duruyor. Her işi ona versen olmaz mı?

## Kaynakça

- Patterson, D. (2004). *Why Latency Lags Bandwidth, and What It Means to Computing*. HPEC çağrılı konuşması, MIT Lincoln Laboratory. [PDF](https://archive.ll.mit.edu/HPEC/agendas/proc04/invited/patterson_keynote.pdf).
- Singla, A., Chandrasekaran, B., Godfrey, P. B. & Maggs, B. (2015). *Towards a Speed of Light Internet*. Işığın fiberdeki hızı. [arXiv:1505.03449](https://arxiv.org/abs/1505.03449).
- Meenan, P. (2016). *Testing with Realistic Networking Conditions*. Performance Calendar. [Bağlantı](https://calendar.perfplanet.com/2016/testing-with-realistic-networking-conditions/).
- Microsoft. *Guidelines for using HttpClient*. .NET belgeleri, erişim 24 Aralık 2026. İstemciyi yeniden kullanmak ve bağlantı havuzu. [Bağlantı](https://learn.microsoft.com/en-us/dotnet/fundamentals/networking/http/httpclient-guidelines).
- RFC 9293 (2022). *Transmission Control Protocol*. Bağlantının kuruluşu, bölüm 3.5. [Bağlantı](https://www.rfc-editor.org/rfc/rfc9293.html).
- RFC 8446 (2018). *TLS 1.3* ve RFC 5246 (2008). *TLS 1.2*. El sıkışmaların tur sayısı. [TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html), [TLS 1.2](https://www.rfc-editor.org/rfc/rfc5246.html).
- RFC 5681 (2009). *TCP Congestion Control*. Yavaş başlangıç, bölüm 3.1; boşta kalan bağlantı, bölüm 4.1. [Bağlantı](https://www.rfc-editor.org/rfc/rfc5681.html).
- RFC 6928 (2013). *Increasing TCP's Initial Window*. [Bağlantı](https://www.rfc-editor.org/rfc/rfc6928.html).
- RFC 7323 (2014). *TCP Extensions for High Performance*. Pencere ölçekleme. [Bağlantı](https://www.rfc-editor.org/rfc/rfc7323.html).
- RFC 3819 (2004). *Advice for Internet Subnetwork Designers*. Kaybın tek aktarıma koyduğu tavan, bölüm 8.5.1: hız en çok 0,93 × parça boyu / (tur × √kayıp payı). [Bağlantı](https://www.rfc-editor.org/rfc/rfc3819.html).
- RFC 9111 (2022). *HTTP Caching*. Kopyanın tazeliği ve kişiye özel yanıt. [Bağlantı](https://www.rfc-editor.org/rfc/rfc9111.html).
- Linux çekirdeği. *IP Sysctl*, `tcp_slow_start_after_idle`. Erişim 24 Aralık 2026. [Bağlantı](https://docs.kernel.org/networking/ip-sysctl.html).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H, Windows 11 (10.0.26200), .NET SDK 10.0.402, curl 8.21.0 (Schannel). Süre hesapları, iki ayrı programda yeniden kurulan parça parça modelden. Pencere varsayımları: ilk pencere 4, 10, 13 ve 42 parça; büyüme turda iki kat ya da, alıcı iki parçaya bir onay yolluyorsa, bir buçuk kat. `HttpClient` denemesi sanal saatle koştu; makinenin yükü sonucu değiştirmez, koşular aynı sonucu verdi. Gerçek site ölçümü: `curl.exe -s --tlsv1.3 --compressed -o NUL -w … https://www.rfc-editor.org/rfc/rfc5246.txt`, 60.375 bayt; metindeki satır, `--tlsv1.3` verilmeden yapılan tek koşudan. On ardışık koşunun ortancasında tur 41 ms, gövdenin kalanı 9 ms'ydi; işlemci bir okumada %68 doluydu. Tek ağ, tek site; büyük pencerenin sunucudan mı aradaki bir vekilden mi geldiği ayrılamadı.
