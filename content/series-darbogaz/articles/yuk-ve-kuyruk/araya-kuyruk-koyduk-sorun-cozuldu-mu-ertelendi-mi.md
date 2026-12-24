---
article_id: article_25f56e17-b2eb-4c46-8d58-488c0f1eb3a8
title: "Araya Kuyruk Koyduk: Sorun Çözüldü mü, Ertelendi mi?"
slug: araya-kuyruk-koyduk-sorun-cozuldu-mu-ertelendi-mi
category: yuk-ve-kuyruk
level: intermediate
reading_order: 20
summary: "Yoğun saatte hata veren bildirim servisinin önüne bir kuyruk kondu. Giriş hızı, çıkış hızı ve kapasite belli. Kuyruğun ne zaman dolacağını, içeri giren son bildirimin ne kadar bekleyeceğini ve kapasiteyi ikiye katlamanın neyi değiştireceğini kâğıtta bulabilir misin?"
tags:
  - performans
  - kuyruk
  - kapasite
  - mesajlasma
content_hash: sha256:23dc4774d7f92b04639d661156f02104562dc66d3124d07ad35913b0cad61ea6
classification_version: 1
classification_batch: 7
---
## Tasarım notunun son cümlesi

Bildirim servisi yoğun saatlerde hata veriyordu. Ekip, bildirim isteyen uygulamalarla servisin arasına bir mesaj kuyruğu koydu. Uygulama isteğini kuyruğa bırakıp işine dönüyor, bildirimi öbür uçtaki tüketiciler gönderiyor. Tasarım notu "Eşzamansız yaptık, artık ölçeklenir" diye bitiyor.

Notta üç sayı var. Kuyruğa saniyede 1.100 bildirim geliyor. Tüketiciler her bildirimi gönderip "gönderildi" kaydını diske yazıyor; hep birlikte, hiç boş kalmadan saniyede 1.000 bildirim bitiriyorlar, sıra uzayınca da yavaşlamıyorlar. Kuyrukta en çok 1 milyon bildirim durabiliyor; yer yoksa yeni gelen reddediliyor, uygulama da onu bir daha göndermiyor. Bildirimler geliş sırasıyla işleniyor.

Kuyruk bu sabah 09.00'da boş başladı ve iki hız da gün boyu aynı kalıyor. Sence kuyruk ne zaman dolar? İçeri girebilen son bildirim, sırası gelene kadar ne kadar bekler?

Giriş ile çıkış birbirine yakın, kuyruk ise bir milyonluk; buna bakıp yerin günlerce yeteceğini düşünebilirsin. Yetmiyorsa kuyruk dolduğu anda uygulamalar yeniden ret almaya başlar. Bekleme için saniyelerden saatlere kadar her süre akla yatkın: saniyeleri kimse fark etmez, saatler sürerse "siparişin yola çıktı" bildirimi paketten sonra gelir.

## Saat dokuzda boş kuyruk

Kuyruk 2 saat 47 dakikada, saat 11.47'ye doğru dolar. O anda içeri giren bildirim yaklaşık 17 dakika bekler.

```text
kuyrukta kalan   1.100 − 1.000     = 100 bildirim/s
dolma            1.000.000 / 100   = 10.000 s
bekleme          1.000.000 / 1.000 = 1.000 s
```

Aynı bir milyonu iki ayrı sayıya bölüyorsun. Dolmayı girişle çıkışın farkı belirler, çünkü kuyrukta kalan odur. Beklemeyi çıkışın kendisi belirler: son girenin önünde bir milyon bildirim var, tüketiciler bunları saniyede 1.000 eritiyor, arkadan gelenler onu geciktirmiyor. Bekleme için de 10.000 saniye dediysen farka bölmüşsündür. Yerin günlerce yeteceği duygusu da saniyede 100'ün küçük görünmesinden gelir; bir saatte 360.000 eder.

Sipariş sunucusunda içerideki iş sayısını, hızla içeride geçen süreyi çarparak bulmuştun. Little yasası burada tersinden işe yarıyor: içeride duranı biliyorsun, çıkış hızına bölünce süreyi buluyorsun.

Bekleme 11.47'de başlamıyor. Kuyrukta her on dakikada 60.000 bildirim birikiyor, bu da beklemeyi bir dakika uzatıyor; saat 10.00'da giren bildirim 6 dakika sonra gönderiliyor. Kuyruk dolana kadar tek bir ret olmadığı için, yalnız hata sayacına bakan ekip o sırada sorunu çözülmüş sanır.

11.47'den sonra bekleme artık uzamaz, çünkü kuyruk büyüyemez. Fazla gelen kapıda kalır: saniyede 100 bildirim, gelenlerin %9,1'i, reddedilir. Kuyruk hiç konmasaydı ve servis yetişemediğini hemen geri çevirseydi yine saniyede 100'ünü çevirirdi. Tüketiciler bu akışta zaten hiç boş kalmıyor, kuyruk onlara fazladan iş bitirtemez. Notun haklı olduğu yer başka: uygulama artık tüketicinin o anki hızını beklemiyor. Tüketicinin bir günde bitirebildiği iş ise eşzamansız olunca artmadı.

## İki milyonluk öneri

Ekipten biri kapasiteyi 2 milyona çıkarmayı öneriyor. Hızlar aynı, kuyruk yine 09.00'da boş başlıyor. Dolma saati, son girenin beklemesi ve kuyruk dolduktan sonra saniyede reddedilen bildirim sayısı bununla nasıl değişir?

Öneriyi yapan, retlerin yer bitince başladığına bakıyor: yer artarsa ret azalır. Doğruysa dört milyonluk kuyruk daha da az reddeder, yeterince büyüğü hiç reddetmez. Bekleme için bir şey söylemiyor; daha ferah bir kuyruk da düşünebilirsin, daha uzun bir sıra da.

Kuyruk 14.33'te dolar, son giren 33 dakika bekler, ret yine saniyede 100'dür. Yukarıdaki iki bölmede bölünen sayı iki katına çıktı, bölenler yerinde kaldı: 2.000.000 / 100 = 20.000 saniye, 2.000.000 / 1.000 = 2.000 saniye. Ret ise giriş eksi çıkış; o hesapta kapasite hiç geçmiyor.

Büyük kuyruğun reddi önlediği bir aralık var: 11.47 ile 14.33 arasında hiç reddetmez. O aralıkta fazladan aldığı bir milyon bildirim sırada durur, tüketiciler yine saniyede 1.000 bitirir ve 14.33'ten sonra ret aynı hızla başlar.

![Yatay eksen saat, dikey eksen kuyrukta bekleyen bildirim. İki çizgi 09.00'dan aynı eğimle çıkıyor. 1 milyonluk kuyruk 11.47'de düzleşiyor, bekleme 17 dakika; 2 milyonluk 14.33'te düzleşiyor, bekleme 33 dakika. İkisinde de ret saniyede 100.](assets/iki-kapasite.svg "Şekil 1 — Aynı akış, iki kapasite")

Şekil 1'de öneri, çizginin eğimini değiştirmeden yalnız düzleştiği yeri yukarı taşıyor.

Hesabı .NET'in bellek içi kuyruğunda (`Channel`), kapasiteyi ve süreleri binde bire indirerek denedik. 1.000 yerlik kuyruk 10,0 saniyede doldu, son iki saniyedeki ortanca bekleme 1,00 saniye oldu; 2.000 yerlikte 20,0 ve 2,00 saniye. İki koşu aynı sonucu verdi. İki hızı da saatle biz ayarladığımız için bu deneme bölmeleri sınar, bir tüketicinin ne kadar hızlı olabileceğini göstermez.

Kapasiteyi küçültünce de ret hızı aynı kalır. Bildirimin en çok bir dakika gecikmesini istiyorsan bir dakikada çıkabilecek kadar yer ver: 60 × 1.000 = 60.000. Bu kuyruk on dakikada dolar ve reddetmeye çok daha erken başlar, ama çıkış 1.000'in altına inmedikçe içeri aldığı hiçbir bildirimi bir dakikadan fazla bekletmez. En çok kaç iş alacağı baştan belli olan kuyruğa **sınırlı kuyruk** (bounded queue) denir; daha çoğuna yer olsa bile sınırı, işin ne kadar bekleyebileceğine göre koyarsın.

## Kampanya günü

Sipariş servisini çökerten kampanyanın yükünü bu kez bildirim kuyruğuna ver: beş dakika boyunca saniyede 1.500, sonra yine 800. Çıkış 1.000, kuyruk 1 milyonluk ve boş. Orada süresinde cevap alamayan istemci aynı isteği yeniden gönderdiği için kampanya bitince de sıra erimemişti. Burada uygulama bildirimi bir kez bırakıyor ve cevap beklemiyor.

Kampanya sürerken kuyruk saniyede 500 büyür, beş dakikada 150.000 bildirim birikir ve en uzun bekleyen 150 saniye bekler. Sonra giriş çıkışın altına iner. Tüketicilerin saniyede 200 bildirimlik boş zamanı vardır ve birikimi onunla eritirler: 150.000 / 200 = 750 saniye, yani 12,5 dakika.

Bu kez kuyruk iş kazandırdı. Kampanyanın başından sayınca ilk yirmi dakikada gelen 1.170.000 bildirimin hepsi gönderilir. Fazlasını kapıda geri çeviren kuyruksuz bir servis 1.020.000'ini gönderirdi; kampanyadan sonraki on beş dakikada saniyede 200'lük kapasitesi boş dururdu.

![İki panel, 20 dakika. Kampanya günü: 5 dakika giriş 1.500, çıkış 1.000; çizgiyi aşan 150.000 bildirim, girişin 800'e indiği sürede 17,5. dakikaya kadar çizginin altındaki boşluğa sığıyor. Nottaki akış: giriş 1.100, saniyede 100 fazla, çizginin altında boş zaman yok.](assets/iki-akis.svg "Şekil 2 — Aynı çıkış, iki giriş")

Şekil 2'nin üst yarısında işaretli iki alan birbirine eşit: kuyruk, çıkış çizgisini aşan işi çizginin altındaki boş zamana taşıyor. Alt yarıda taşıyacağı bir boşluk yok. Ardından boş zaman gelen fazlalığa **geçici dalga** (transient burst), nottaki gibi hiç bitmeyene **kalıcı fazlalık** (standing overload) denir. Nichols ve Jacobson da ağ tamponlarında eriyen kuyrukla erimeyeni ayırıyor (2012). Orada erimeyen kuyruğu fazla gelen paketler doğurmuyor; bağlantı hattın alabileceğinden çok paketi hep yolda tuttuğu için fazlası sürekli sırada kalıyor. Sonuç yine benziyor: hat zaten dolu olduğundan kuyruk yalnız gecikme ekliyor, iş hacmini artırmıyor.

Kalıcı fazlalık, dalgaya da yer bırakmaz. Nottaki kuyruk 11.47'den sonra hep dolu; öğleden sonra bir kampanyayla giriş 1.500'e çıkarsa ilk saniyeden başlayarak saniyede 500 bildirim reddedilir. Sürekli dolu duran ağ tamponlarında da böyle oluyor (Gettys ve Nichols, 2011).

## Nota eklenecek üç soru

Bir kuyruğun işe yarayıp yaramayacağını, fazlalık sürerken biriken işten anlarsın: girişle çıkışın farkı çarpı süre. Kampanyada bu 500 × 300 = 150.000'di.

1. Birikim kuyruğa sığıyor mu? 150.000, bir milyonluk yere sığıyor.
2. En uzun bekleme, işin süre sınırının altında mı? 150.000 / 1.000 = 150 saniye. "Siparişin yola çıktı" bildirimi on dakika bekleyebiliyorsa evet.
3. Birikim sonunda eriyor mu? Kampanya 20 dakikada bir yinelenirse 12,5 dakikalık boşalma araya sığar. 15 dakikada bir yinelenirse on dakikalık arada 120.000 bildirim erir, her turda 30.000 kalır; bu hiç bitmezse her kuyruk dolar. Sekiz kampanya sonra bitiyorsa birikim en çok 7 × 30.000 + 150.000 = 360.000'e çıkar, sonra erir; ilk iki soruyu bu kez o sayıyla sorarsın.

Üçüne de evet diyebiliyorsan kuyruk işini görür. Nottaki akışta üçünün de cevabı hayır, çünkü fazlalığın bittiği bir an yok.

Tek eksik yerse kapasiteyi büyüt. Hesap özeti gönderen bir akışa gündüz sekiz saat saniyede 1.300, gece 400 bildirim gelsin, özetin on iki saat içinde ulaşması yetsin. Bir milyonluk kuyruk 56 dakikada dolar. Saniyede 300 fazla, sekiz saatte 8,64 milyon eder; bu büyüklükte bir kuyruk gündüzün bütün fazlasını alır, en çok 2 saat 24 dakika bekletir ve gece dört saatte boşalır. Nottaki akışta işe yaramayan öneri burada doğru.

İkinci ya da üçüncü soruya hayır diyorsan kuyruğu büyütmek çözmez. Ya çıkışı artırırsın ya da **geri basınç** (backpressure) uygularsın: göndereni yavaşlatır ya da işini reddedip bunu ona bildirirsin. Diyelim kampanyada giriş kodu gönderiyorsun ve kod 30 saniyeden geç gelirse işe yaramıyor. 150 saniye fazla uzun. Gereken çıkışı, beklemeyi 30'a eşitleyerek bulursun: (1.500 − ç) × 300 / ç = 30, buradan ç = 450.000 / 330, yani en az 1.364. Oraya çıkamıyorsan 30.000 yer ver. Kuyruk bir dakikada dolar, kampanyanın kalan dört dakikasında 120.000 kod, dalgada gelenlerin %26,7'si reddedilir. İçeri alınanların hepsi zamanında ulaşır.

Reddi gören uygulama aynı bildirimi hemen yeniden gönderirse girişi büyütür ve sipariş servisindeki döngüyü yeniden kurabilir; beklemesi ya da vazgeçmesi gerekir. Reddetmek her iş için doğru da olmayabilir. Amazon, sipariş işleyen sistemlerinde sıra birikse de yeni siparişi almayı yeğlediğini, acil olanları öne aldığını anlatıyor (Yanacek). İşi kaybetmeyi göze alamıyorsan ve gönderen de yavaşlayamıyorsa geriye çıkışı artırmak kalır.

## Yer kalmayınca

Kuyruk dolunca kimin dışarıda kalacağını sen seçmezsen ürünün varsayılanı seçer. RabbitMQ'da (4.4) kuyruğa uzunluk sınırı koyduğunda varsayılan, en eski mesajı atmak ya da ayarlandıysa ölü mektup kuyruğuna göndermektir. Yeni geleni reddetmesini ayrıca istersin (`reject-publish`); ret de gönderene ancak yayıncı onayı (publisher confirms) açıksa ulaşır. Azure Service Bus ise yeni geleni hatayla geri çevirir.

.NET'in sınırlı `Channel`'ında varsayılan `Wait` kipidir: `WriteAsync` yer açılana kadar bekler, `TryWrite` `false` döner, yani gönderen kuyruğun dolduğunu öğrenir. `DropOldest` seçersen öğrenmez. Denememizde bu kipteki kuyruk 1.400 dolayında mesaj attı, `TryWrite` bir kez bile `false` dönmedi. Atılanları görmek için kanalı kurarken `itemDropped` işlevini vermen gerekir.

Bildirim ekrandaki anlık fiyatı güncelliyorsa eski fiyatı göndermenin anlamı kalmaz. Yine de atılacak olan kuyruğun en eskisi değil, aynı ürünün eski fiyatıdır; `DropOldest`, seyrek değişen bir ürünün tek güncel fiyatını da atabilir. Her ürüne sırada tek yer ver, yeni fiyatı eskisinin yerine yaz. 200 ürün varsa kuyruk 200'ü geçmez, saniyede 1.000 çıkarken hiçbiri 0,2 saniyeden fazla beklemez. Bunun için mesajın fiyatın kendisini taşıması gerekir; "5 lira artır" diyen bir mesajı ya da bir siparişi atamazsın.

## Kendi kuyruğunla

Hesabı işindeki bir kuyrukla sına. İzleme ekranına bakman yeter, canlı kuyruğa deneme mesajı basma. İlk dört adım kâğıtta, son ikisi şu programla; hepsi yarım saate sığar. Programı .NET 10 SDK ile, boş bir klasörde `kuyruk.cs` adıyla kaydet.

```csharp
// dotnet run kuyruk.cs -- <giriş/sn> <çıkış/sn> <kapasite> <süre sınırı sn>
using System.Diagnostics;
using System.Globalization;
using System.Threading.Channels;

double[] a = args.Length == 4
    ? args.Select(x => double.Parse(x, CultureInfo.InvariantCulture)).ToArray()
    : [1100, 1000, 1_000_000, 60];
CultureInfo.CurrentCulture = new CultureInfo("tr-TR");
var (giris, cikis, kap, sinir) = (a[0], a[1], a[2], a[3]);
Console.WriteLine(giris > cikis
    ? $"HESAP dolma {kap / (giris - cikis):N0} sn; içeri giren son mesajın beklemesi {kap / cikis:N0} sn"
    : "HESAP bu hızlarla kuyruk dolmaz");
Console.WriteLine($"HESAP {sinir:N0} sn sınırını aşmayan en büyük kuyruk {sinir * cikis:N0} mesaj");

Console.WriteLine("DENEME gerçek Channel<long>, 24 sn; iki hız da saatle ayarlanıyor (yapay)");
foreach (var s in await Task.WhenAll(
    Dene("1.000 yer, yeniyi reddet", 1000, BoundedChannelFullMode.Wait, _ => 1100),
    Dene("1.000 yer, en eskiyi at", 1000, BoundedChannelFullMode.DropOldest, _ => 1100),
    Dene("2.000 yer, yeniyi reddet", 2000, BoundedChannelFullMode.Wait, _ => 1100),
    Dene("2.000 yer, 2 sn 1.500, sonra 800", 2000, BoundedChannelFullMode.Wait, t => t < 2 ? 1500 : 800)))
    Console.WriteLine(s);

static async Task<string> Dene(string ad, int yer, BoundedChannelFullMode mod, Func<double, double> hiz)
{
    long atilan = 0, red = 0, islenen = 0;
    double ilk = -1, enUzun = 0, once = 0, gelen = 0, hak = 0;
    var son = new List<double>();
    var saat = Stopwatch.StartNew();
    void Tasti() { if (ilk < 0) ilk = saat.Elapsed.TotalSeconds; }
    var k = Channel.CreateBounded<long>(
        new BoundedChannelOptions(yer) { FullMode = mod }, _ => { atilan++; Tasti(); });
    while (once < 24)
    {
        await Task.Delay(1);
        double t = saat.Elapsed.TotalSeconds, dt = t - once; once = t;
        gelen += hiz(t) * dt; hak += 1000 * dt;   // bu adımda gelen mesaj ve işleme hakkı
        while (gelen >= 1 || hak >= 1)            // bir yaz, bir oku
        {
            if (gelen >= 1)
            {
                gelen--;
                if (!k.Writer.TryWrite(Stopwatch.GetTimestamp())) { red++; Tasti(); }
            }
            if (hak < 1) continue;
            if (!k.Reader.TryRead(out long yazildi)) { hak = 0; continue; }   // boş geçen süre birikmez
            hak--; islenen++;
            double w = Stopwatch.GetElapsedTime(yazildi).TotalSeconds;
            enUzun = Math.Max(enUzun, w);
            if (t > 22) son.Add(w);
        }
    }
    son.Sort();
    string tasma = ilk < 0 ? "yok" : $"{ilk:F1} sn";
    return $"  {ad,-33} ilk taşma {tasma,-8} bekleme: son 2 sn ortanca {son[son.Count / 2]:F2} sn, "
        + $"en uzun {enUzun:F2} sn; işlenen {islenen / 24.0:F0}/sn; reddedilen {red}; atılan {atilan}";
}
```

1. Yoğun saatteki girişi, yoğunluğun kaç saniye sürdüğünü, sonraki sakin girişi, bir sonraki yoğunluğa kadar geçen süreyi ve kapasiteyi yaz. Çıkışı kuyrukta iş beklerken oku; kuyruk boşken gördüğün çıkış, girişin kendisidir. Bir mesajın en çok ne kadar bekleyebileceği ekranda yazmaz. İşi isteyene sor, cevap gelene kadar kendi tahmininle ilerle.
2. Birikimi, en uzun beklemeyi ve boşalma süresini, yani birikim / (çıkış − sakin giriş) sonucunu bul; üç soruyu cevapla. Tüketici yeni sürüm kurulurken on dakika duruyorsa iki bekleme hesapla, büyüğünü al. Duruşun sonunda gelen, önündeki birikimin erimesini bekler: saniyede 800 gelirse 480.000 / 1.000 = 480 saniye. Duruşun başında gelen ise tüketicinin dönmesini, 600 saniye bekler. Tüketici durmayıp yalnız yavaşlıyorsa 600'ün yerine, birikimi o sıradaki girişe bölünce çıkan süreyi koy.
3. Aynı ekranda kuyruğun ulaştığı en uzun boyu ve en eski mesajın yaşını bul, hesabınla karşılaştır; yaş görünmüyorsa yalnız boya bak. Gerçek sayılar belirgin biçimde büyükse önce çıkıştan kuşkulan. Biz onu sabit aldık; uzayan bir kuyruğun tüketiciyi yavaşlatıp yavaşlatmadığını kalıcı bir mesaj kuyruğunda ölçmedik.
4. Yoğun ve sakin saatleri içeren bir günde kuyruğun en kısa olduğu ana bak. Boy sıfıra hiç yaklaşmıyorsa o gün erimeyen bir birikim taşıyorsun. Nichols ve Jacobson da ağdaki kalıcı kuyruğu, bir aralıktaki en kısa boya bakarak ayırıyor.
5. Programı `dotnet run kuyruk.cs -- 1100 1000 1000000 60` ile çalıştır. Dört sayı sırayla giriş, çıkış, kapasite ve saniye olarak süre sınırı; kendininkileri yaz. HESAP satırları fazlalık hiç bitmeseydi kuyruğun ne zaman dolacağını, son girenin ne kadar bekleyeceğini ve süre sınırına uyan en büyük kuyruğu verir.
6. DENEME satırları senin sayılarını kullanmaz, 24 saniye boyunca hep aynı dört kuyruğu dener. Çalıştırmadan önce dördüncüsü için iki tahmin yaz: çıkış saniyede 1.000 iken 2.000 yerlik kuyruğa iki saniye 1.500, sonra 800 gelirse kuyruk taşar mı, en uzun bekleme ne olur? Üçüncü satırda bekleme birincinin iki katı çıkmalı; aynı kalırsa buradaki hesap yanlıştır. İkinci satırda birinciden biraz kısadır, çünkü o kuyruk hem işlenerek hem atılarak saniyede 1.100 erir. İşlenen sayısı ilk üç satırda 1.000 çıkar; çıkışı programda biz sabitledik.

Şimdi tasarım notunun son cümlesini değiştirebilirsin: giriş bütün gün çıkıştan saniyede 100 fazla, giriş 1.000'in altına inmeden ya da çıkış 1.100'ün üstüne çıkmadan bu açık kapanmıyor. Girişi kısmak istemiyorsun, tüketici eklemeyi düşünüyorsun. Makineye bakınca işlemcinin boş, "gönderildi" kayıtlarını yazan diskin meşgul olduğunu görüyorsun. Diski değiştirmeden çıkışı ne kadar artırabilirsin?

## Kaynakça

- Gettys, J. & Nichols, K. (2011). *Bufferbloat: Dark Buffers in the Internet*. ACM Queue 9(11), s. 40-54. [doi:10.1145/2063166.2071893](https://doi.org/10.1145/2063166.2071893). Yazı 2012'de Communications of the ACM 55(1), s. 57-65'te de yayımlandı.
- Nichols, K. & Jacobson, V. (2012). *Controlling Queue Delay*. ACM Queue 10(5), s. 20-34. [doi:10.1145/2208917.2209336](https://doi.org/10.1145/2208917.2209336).
- Yanacek, D. *Avoiding insurmountable queue backlogs*. Amazon Builders' Library. [Bağlantı](https://builder.aws.com/content/3EuRcgkTP1MI0c7zM8W6HL3WIqA/avoiding-insurmountable-queue-backlogs).
- RabbitMQ. *Queue Length Limit*, sürüm 4.4. 24 Aralık 2026'da okundu. [Bağlantı](https://www.rabbitmq.com/docs/maxlength).
- Microsoft (2026). *Azure Service Bus quotas and limits*. 24 Aralık 2026'da okundu. [Bağlantı](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quotas).
- Microsoft (2026). *Channels*, .NET belgeleri. 24 Aralık 2026'da okundu. [Bağlantı](https://learn.microsoft.com/en-us/dotnet/core/extensions/channels).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H, Windows 11 (26200), .NET SDK 10.0.402, çalışma zamanı 10.0.13. Yukarıdaki programın deneme bölümü, `dotnet run kuyruk.cs -- 1100 1000 1000000 60`; 24 saniyelik iki koşu. Giriş ve çıkış hızlarını saat ayarlıyordu. Makine başka işlerle doluydu, işlemci yükü başta %100, sonda %68'di. Kalıcı bir mesaj kuyruğu çalıştırılmadı.
