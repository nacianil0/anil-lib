---
article_id: article_c1788472-a396-467d-81bf-3ddcbaf52d50
title: "Bütün İstekler Bir Anda Durdu: Duraklamayı Uzatan Ne?"
slug: butun-istekler-bir-anda-durdu
category: verinin-yeri
level: intermediate
reading_order: 10
summary: "Belleğinde beş milyon kayıt tutan bir servis birkaç dakikada bir bütünüyle duruyor. Masada iki öneri var: daha az geçici nesne üretmek ya da daha çok bellek vermek. Ölçmeden önce hangisinin neyi değiştireceğini hesaplıyorsun."
tags:
  - performans
  - dotnet
  - cop-toplama
  - bellek
content_hash: sha256:e04697ced583b1d1a3c0dfc47b6d20514ccc44f39dd35f794e3a122023684fb1
classification_version: 1
classification_batch: 5
---
## Günlükteki boşluk

Saniyede 400 istek alan fiyat servisinin günlüğünde aynı boşluk tekrarlanıyor: yarım saniye boyunca tek satır yazılmıyor, ardından bekleyen 200 istek birden yanıtlanıyor. Bu, saatte 18 kez oluyor.

Servis beş milyon fiyat kaydını kendi belleğinde tutuyor, toplam 1 GB. Bir fiyat değişince kayıt için yeni bir nesne yaratıyor, eskisi çöpe dönüyor; belleğe böyle saniyede 5 MB yeni kayıt giriyor. Her istek ayrıca, kendisi bitmeden ölen geçici nesneler üretiyor. Çöp toplayıcının sınırı 2 GB ve durdurarak çalışacak biçimde ayarlı: bellek yeni kayıtlarla dolup sınıra varınca bütün iş parçacıkları duruyor, çöp bir seferde toplanıyor, uygulama kaldığı yerden sürüyor. Günlükteki boşluk o ara.

İki öneri var. İlki, isteklerin ürettiği geçici nesneleri yarıya indirmek. Öteki, tutulan kayıt sayısını artırmadan sınırı 4 GB'a çıkarmak. Tek bir boşluğun süresini hangisi kısaltır, ikisi de mi, yoksa hiçbiri mi? Sınır 4 GB olunca saatteki 18 boşluk kaç olur?

Saniyede 400 istek epey çöp üretir, çöp azalırsa toplama da çabuk bitebilir. Yer bol olunca toplayıcıya her seferinde daha az iş düşebilir, ama 4 GB'ı toplamak 2 GB'ı toplamaktan uzun da sürebilir.

## Toplayıcının yolu

Boşluğu ikisi de kısaltmaz. 4 GB'ta saatte 6 boşluk görürsün, her biri en az bugünkü kadar sürer. Süreyle ilgili cevap, açılışta yazmayan bir bilgiye, toplayıcının belleği nasıl gezdiğine dayanıyor.

Toplayıcı işe çöpü arayarak başlamaz. Çalışan metotların değişkenlerinden ve statik alanlardan yola çıkar, oradaki başvuruların gösterdiği nesnelere gider, onların içindeki başvurularla sürdürür ve ulaştığı her nesneyi işaretler. Ulaşamadığı nesneyi artık hiçbir kod kullanamaz; çöp odur. Ulaşılabilen nesnelerin tümüne **canlı küme** (live set) denir. Beş milyon kaydın hepsi bu kümededir ve belleğin tamamının toplandığı her seferde, yani her tam toplamada yeniden gezilir. İsteklerin çalışma kümesi, yani son dakikalarda gerçekten okunan kayıtlar, bunun küçük bir bölümü olabilir. Toplayıcı bir haftadır okunmayan kayda da uğrar.

Bu iş sürerken bütün iş parçacıklarının beklemesine **duraklama** (stop-the-world pause) denir. Boş bir .NET 10 programında, ortada atılacak hiç çöp yokken tam toplama istedik. Canlı nesne 100 binden 1 milyona, oradan 5 milyona çıkınca duraklama 2 ms'den 16'ya ve 77'ye uzadı (beş koşunun ortancası).

Çöp toplayıcı adı, işin çöple birlikte büyüdüğünü düşündürüyor; ilk öneri bu yüzden çekici. Oysa isteklerin geçici nesneleri bu geziye hiç katılmıyor. Nesnelerin çoğu yaratıldıktan az sonra ölür; buna **kuşak varsayımı** (generational hypothesis) denir. .NET bu yüzden yeni nesneleri ayrı bir alanda tutar, o alan dolunca yalnız orayı toplar, sağ kalanları zamanla yaşlı alana taşır. Bu genç toplama da canlıdan yola çıkar; orada bulacağı, o an süren isteklerin nesneleriyle yeni yazılmış fiyat kayıtlarıdır. Geçici nesneleri yarıya indirirsen genç alan daha yavaş dolar ve genç toplamalar seyrekleşir. Beş milyon kaydı gezen tam toplama aynı kalır.

## Sınır 4 GB olunca

2 GB'ın 1 GB'ı canlı kayıtlarla dolu, yeni kayıtlara 1 GB kalıyor. Saniyede 5 MB'la bu yer 1.024 / 5, yaklaşık 205 saniyede dolar; saatte 3.600 / 205, 17,6 boşluk eder. Eklenen 2 GB'ın hepsi bu boş yere gider. 3 GB 614 saniyede dolar, saatte 5,9 boşluk. Sınır iki katına çıktı diye 18'i ikiye bölersen 9 bulursun. Oysa sayıyı, sınırdan canlı küme çıkınca kalan yer belirliyor, o da üç katına çıktı.

![Aynı kayıtlar için 21 dakikalık iki çizim; dikey eksen bellek. Canlı kayıtlar ikisinde de altta 1 GB yer tutuyor. Üstünde biriken eski kayıtlar sınıra varınca boşluk geliyor ve bellek yeniden 1 GB'a iniyor. Sınır 2 GB iken 6 boşluk var, sınır 4 GB iken 2 boşluk.](assets/iki-sinir.svg "Şekil 1 — Aynı kayıtlar, aynı giriş hızı, iki sınır; hesaptan çizildi")

Şekil 1'de canlı kayıtların şeridi iki sınırda da aynı yükseklikte. Toplayıcının her boşlukta gezeceği kayıtlar onlar; bellek büyüyünce azalmıyorlar.

Hesap, sınırın dolmasını bekleyen bir toplayıcı içindir ve .NET bu kadar beklemeyebilir. Bunu kayıtları aralıksız yenilenen, canlısı 54 MB tutan yapay bir önbelleğe 2.060 MB yeni kayıt yazarak denedik. Sınır 200 MB iken boş yer 146 MB'tır, 400 MB iken 346 MB; hesap 14 ve 6 toplama verir. .NET 33 ve 17 kez topladı (üç koşunun ortancası). Sayı hesabın iki üç katı çıktı, ama büyüyen sınırla o da azaldı ve toplam duraklama 7,8 saniyeden 4,4 saniyeye düştü. Servis için bulduğun 6'yı da böyle oku: .NET'te boşluk bundan sık gelebilir.

Tek tek boşluklar ise kısalmadı. Tam toplama ilk sınırda 0,25, ikincisinde 0,31 saniye sürdü. 54 MB canlı kayıt için bu uzun bir süre; aşağıda göreceğin gibi eskiyen kayıtlar da ona ekleniyor. İlk sınırda toplamaların çoğu tamdı, ikincisinde biri dışında hepsi gençti ve onlar da saniyenin dörtte birini buldu. Genç toplamanın işi, o alanda sağ kalan nesnelerle büyür. Bu denemede alanı hemen ölen geçici nesneler değil, bir bölümü yaşamayı sürdüren önbellek kayıtları dolduruyordu.

Boş yeri sınırın yükselmesi büyütüyor. Sınırı elle verdiysen makineye bellek takmak bu yüzden bir şey değiştirmez. Bellek kotası olan bir kapsayıcıda elle vermediysen .NET kotanın %75'ini sınır alır, kota büyüyünce sınır da büyür.

## Eskiyen kayıtlar

Şekil 1'de boşluk geldiğinde birikmiş eski kayıt üstte 1 GB, altta 3 GB. Bunlar, isteklerin geçici nesneleri gibi genç alanda ölmedi. Yaşlı alana geçtiler, yeni fiyat gelince orada, canlıların arasında öldüler. Toplayıcı işaretlemeyi bitirince yer açmak için yaşlı alanı baştan sona geçer, ölülerden kalan yerleri bulur, gerekirse canlıları bir araya iter. Bu adıma ölüler de süre ekler.

Beş milyon canlı nesnenin arasına beş milyon eski nesne serpince tam toplama 0,62 saniye sürdü (yirmi beş koşunun ortancası), açılıştaki yarım saniyeye yakın. Hiç çöp yokken 0,1 saniyenin altındaydı. O zaman .NET canlıları yerinden oynatmamıştı, bu kez bir araya itti. Farkın çoğunu bu taşımaya bağlıyoruz, adımları ayrı ayrı ölçmedik.

4 GB'ta iki toplama arasında üç kat eski kayıt birikir. Eski nesneyi 15 milyona çıkarınca taşınacak canlı aynı kaldı, toplayıcının baştan sona geçeceği nesne sayısı 10 milyondan 20 milyona çıktı; süre 0,87 saniyeye, 1,4 katına uzadı. Bizim nesneler 48 bayttı, fiyat kaydı 215 bayt dolayında; oranı servise ancak kaba bir tahmin için taşıyabilirsin. O tahminle yarım saniyelik boşluk 0,7 saniye olur.

Demek ki boşluğun süresini iki şey belirliyor: o toplamada gezilen canlı nesneler ve yaşlı alanda ölüp o ana kadar birikenler. İkinci öneriye ne diyeceğin de neden şikâyet ettiğine göre değişir. Boşluk üçte bire seyreldiği için, her biri üç katına çıkmadıkça saatlik toplam azalır; burada 17,6 × 0,5 = 8,8 saniyeden 5,9 × 0,7 = 4,1 saniyeye iner. Gün içinde geciken istek sayısını azaltmak istiyorsan sınırı büyütürsün. Çağıranlar 300 ms'de vazgeçiyorsa seyrelen boşluk da onlara uzun gelir, süreyi kısaltman gerekir.

## Yeni yere yeni kayıt

Sınır 4 GB oldu. Boş duran yeri gören bir arkadaşın 10 milyon arşiv kaydını da belleğe almak istiyor. Kayıtlar aynı boyda, canlı küme 3 GB'a çıkacak. Arşiv hiç değişmiyor, saniyede yine 5 MB yeni kayıt geliyor. Saatte kaç boşluk görürsün, her biri açılıştaki yarım saniyenin yanında ne kadar sürer?

Sınır açılıştakinin iki katı, kayıt üç katı, yenilenen veri aynı. Büyüyen sınıra bakınca saatte 6 boşluk beklenir, üç katına çıkan kayda bakınca 18'den fazlası.

Saatte yine 17,6 boşluk görürsün ve her biri iki katına yakın sürer. Boş yer 1 GB'a döndü, 205 saniyede doluyor; biriken eski kayıt da açılıştaki kadar. Gezilen canlı kayıt ise 5 milyondan 15 milyona çıktı. Aynı düzenekte beş milyon eski nesneyi 15 milyon canlının arasına serpince 0,62 saniyelik toplama 1,17 saniye, 1,9 katı sürdü. Bu oranla yarım saniye 0,95 saniyeye çıkar. Kayıt üç katına çıkınca sürenin de üç katına çıkmasını beklemek makul; hiç çöp yokken öyle de oldu, 0,08 saniyelik toplama 0,25 saniyeye çıktı. Arada eski kayıt varken süreyi yalnız canlılar belirlemiyor ve eskilerin sayısı bu denemede beş milyonda kaldı. Üç kat ile 1,9 kat arasındaki farkın tamamı bundan mı geliyor, ölçmedik. Boş duran belleğe alınan arşiv, hiç okunmasa bile bu serviste her boşluğu uzatır.

Aynı 2 GB, canlı küme 1,8 GB iken eklenseydi boş yer 0,2'den 2,2 GB'a, 11 katına çıkardı. Aynı 5 MB'la boşluk saatte 88'den 8'e inerdi. Sınıra dayanmış bir serviste ilk iş belleği ve sınırı büyütmektir; yeter ki eklenen yer boş kalsın.

## Kayıtların biçimi

Boşluğu kısaltmak için gezilecek nesneyi ve birikecek eski kaydı azaltırsın. Beş milyon kaydı ayrı ayrı nesneler yerine, içinde başvuru olmayan `struct`'lardan oluşan tek bir diziye koyduğumuzda hiç çöp yokken 77 ms süren tam toplama 0,2 ms'ye indi. Kaplanan yer yakındı, nesneler 267 MB, dizi 229 MB; farkı bayt değil, gezilecek nesne sayısı yarattı. Toplayıcı için bu dizi tek nesnedir ve içinde izlenecek başvuru yoktur.

Kayıtta bir `string` ya da başka bir sınıfa başvuru varsa toplayıcı onları yine tek tek izler. Metni sayısal bir koda çevirebiliyorsan çevir, çeviremiyorsan kazancın küçülür.

Fiyat değişince yeni nesne yaratmayıp dizideki yerin üstüne yazarsın; saniyedeki 5 MB ve onun biriktirdiği eski kayıtlar da ortadan kalkar. Karşılığında yazmayı sen korursun. C#, birkaç alanlı bir `struct`'ın tek adımda yazılacağını garanti etmez, o sırada okuyan iş parçacığı yarısı eski bir fiyat görebilir. Okumayla yazmayı bir kilitle ayırman gerekir.

## Toplayıcının ayarı

.NET tam toplamayı varsayılan olarak arka planda yapar: ayrı bir iş parçacığı yaşlı alanı gezerken istekler çoğu zaman çalışır. Açılıştaki servis bu ayarı kapatmıştı. Beş milyon canlı nesneyi, aralarında eski kayıt yokken iki türlü topladık. Durdurarak toplarken, sürekli nesne üreten bir iş parçacığının gördüğü en uzun boşluk 90 ms'ydi, arka planda 15 ms (beş koşunun ortancası). Bekleyen isteklerin pahalı, işlemcinin boş olduğu bir serviste kayıtların biçimini değiştirmeden önce bu ayara bakarsın.

Arka planda toplamak gezilecek nesneyi azaltmaz; toplayıcı bu geziyi istekler çalışırken yapar ve işlemciyi onlarla paylaşır. Bunun .NET'teki bedelini ölçmedik; OpenJDK 17'de kısa duraklamalı yeni toplayıcılar eskilerden belirgin biçimde pahalıya geldi, bazı uygulamalarda gecikmeyi de kötüleştirdi (Cai ve ark., 2022). Kimsenin yanıt beklemediği bir gece işinde kısa boşluk bir şey kazandırmaz; orada durduran toplama ve geniş bir sınır seçersin.

Ayar açıkken de boşluk görebilirsin. Genç toplamalar istekleri yine durdurur, makinenin belleği %90 dolunca .NET durduran tam toplamalara da yönelir.

Bütün bunlar belleği gezerek toplayan çalışma zamanları için geçerli. CPython çoğu nesneyi, onu gösteren başvuru sayısı sıfıra indiği anda bırakır.

## Kendi makinende

Aşağıdaki programı boş bir klasöre `duraklama.cs` adıyla kaydet, orada `dotnet run duraklama.cs -c Release` yaz; .NET 10 SDK gerekir, daha eskisi tek dosyayı böyle çalıştıramaz. On saniye kadar sürer, 355 MB'a kadar bellek kullanır, dosyaya ya da ağa bir şey yazmaz. Çalıştırmadan önce canlısı 1 milyon olan iki satırı düşün: geçici nesne 16 katına çıkınca iki sütun kaç kat değişir?

```csharp
#:property ConcurrentGarbageCollection=false
#:property ServerGarbageCollection=false
#:property PublishAot=false
#:property NoWarn=CS0649

Olc("ısınma", 100_000, 1_000_000, yaz: false);
Console.WriteLine($"{"durum",-36}{"tam toplama",14}{"genç sayısı",13}");
Olc("canlı 100 bin,  geçici 5 milyon", 100_000, 5_000_000);
Olc("canlı 1 milyon, geçici 5 milyon", 1_000_000, 5_000_000);
Olc("canlı 5 milyon, geçici 5 milyon", 5_000_000, 5_000_000);
Olc("canlı 1 milyon, geçici 80 milyon", 1_000_000, 80_000_000);
Olc("canlı 5 milyon, düz dizide", 5_000_000, 5_000_000, duz: true);

static void Olc(string ad, int canli, int gecici, bool yaz = true, bool duz = false)
{
    object kok = duz ? DoldurDuz(canli) : Doldur(canli);
    for (int i = 0; i < 3; i++) GC.Collect();          // canlılar yaşlı alana geçsin

    const int tekrar = 5;
    var tam = new double[tekrar];
    int genc = 0;
    for (int t = 0; t < tekrar; t++)
    {
        int once = GC.CollectionCount(0);
        for (int i = 0; i < gecici; i++) Son.Nesne = new Kayit { Id = i };   // bir sonraki adımda ölür
        genc += GC.CollectionCount(0) - once;

        var bas = GC.GetTotalPauseDuration();
        GC.Collect(2, GCCollectionMode.Forced, blocking: true);
        tam[t] = (GC.GetTotalPauseDuration() - bas).TotalMilliseconds;
    }
    Array.Sort(tam);
    if (yaz) Console.WriteLine($"{ad,-36}{tam[tekrar / 2],11:F1} ms{genc / tekrar,13}");
    GC.KeepAlive(kok);
}

static Kayit[] Doldur(int n)
{
    var d = new Kayit[n];
    for (int i = 0; i < n; i++) d[i] = new Kayit { Id = i };
    return d;
}

static Deger[] DoldurDuz(int n)
{
    var d = new Deger[n];
    for (int i = 0; i < n; i++) d[i].Id = i;
    return d;
}

sealed class Kayit { public long Id, A, B; public object? Bag; }   // 48 bayt
struct Deger { public long Id, A, B, C, D, E; }                    // 48 bayt, başvuru yok
static class Son { public static object? Nesne; }
```

On koşumuzun hepsinde genç toplama 19'dan 306'ya, 16 katına çıktı. Tam toplama 16 kat geçici nesneyle bazen uzadı, bazen kısaldı ve aynı koşunun iki satırı arasındaki fark hiç iki katı bulmadı; koşudan koşuya zaten 19 ile 57 ms arasında oynuyordu. Canlı sayısı değişince fark açık: 100 bin canlıda birkaç ms, 5 milyonda 100 ms dolayı ya da daha fazlası, aynı veri düz dizideyken 1 ms'nin altı. Süreler yukarıdaki ölçümlerle aynı çıkmaz, çünkü burada her toplamadan önce geçici nesne üretiliyor ve bütün satırlar aynı süreçte ölçülüyor.

Kendi kaydınla da denersin. `Kayit` ile `Deger`'de `Id` kalsın, öteki alanların yerine kaydınınkileri yaz; `Olc` çağrılarındaki ilk sayıya kayıt sayını ver. Metin alanı varsa hem `Doldur` hem `DoldurDuz` içinde her kayda ayrı bir metin üret, `$"ürün {i}"` gibi. Hepsi aynı `string`'i gösterirse toplayıcı tek metin gezer, alan boş kalırsa hiç gezmez; iki durumda da süre olduğundan kısa çıkar. Biz her kayda kısa bir metin koyunca düz dizi satırı 1 ms'nin altından 80 ms'nin üstüne çıktı.

Çıkan süre, servisin durdurarak yapacağı bir tam toplama için kaba bir alt tahmindir. Kayıtların yenileniyorsa yaşlı alandaki ölüler buna eklenir ve bizim denememizde olduğu gibi süreyi birkaç katına çıkarabilir; bu programda onlar yok. Servisin sunucu toplayıcısıyla (server GC) çalışıyorsa ikinci satırı `true` yap; genç toplamaların sayısı da 16 katlık oran da orada değişir. Yarım saat buna yeter.

Çalışan servisinde `GC.Collect()` çağırma, bütün istekleri durdurur. Onun yerine `GC.GetTotalPauseDuration()`, `GC.CollectionCount(0)` ve `GC.CollectionCount(2)` değerlerini dakikada bir günlüğe yaz; üçü de yalnız sayaç okur. Duraklamadaki artışı `GC.CollectionCount(0)`'daki artışa bölünce toplama başına duraklama çıkar, bu sayaç bütün toplamaları sayar. Uzun boşluk `GC.CollectionCount(2)`'nin arttığı dakikaya denk geliyorsa canlı kayıt sayısına ve biriken eskilere bak. Bu sayaç yerinde dururken geliyorsa genç toplamada sağ kalan nesnelere bak; önbelleğe sürekli yeni kayıt giriyorsa onlar çoğalır.

Fiyat servisinde kayıtları düz bir diziye çevirdin, duraklama kısaldı. Dizide 100 liranın üstündeki fiyatları birbirine ekleyen bir döngün de var. Diziyi fiyata göre sıralayınca o döngü de hızlandı. Gezdiği kayıtlar da yaptığı iş de aynıysa neden?

## Kaynakça

- Cai, Z., Blackburn, S. M., Bond, M. D. & Maas, M. (2022). *Distilling the Real Cost of Production Garbage Collectors*. ISPASS 2022, s. 46-57. OpenJDK 17'nin toplayıcıları. [DOI](https://doi.org/10.1109/ISPASS55109.2022.00005).
- Microsoft (2026). *Background garbage collection*. Arka plan toplama yalnız 2. kuşak içindir ve varsayılan olarak açıktır; 0 ve 1. kuşak toplamaları bütün iş parçacıklarını durdurur. [Bağlantı](https://learn.microsoft.com/dotnet/standard/garbage-collection/background-gc).
- Microsoft (2026). *Fundamentals of garbage collection*. Kökler, ulaşılamayan nesneler, sıkıştırma ve kuşaklar. [Bağlantı](https://learn.microsoft.com/dotnet/standard/garbage-collection/fundamentals).
- Microsoft (2026). *Runtime configuration options for garbage collection*. Sınır ayarı, kapsayıcıdaki %75 ve bellek doluluğu eşiği; 80 GB ve üstü bellekte bu eşik %90 ile %97 arasındadır. [Bağlantı](https://learn.microsoft.com/dotnet/core/runtime-config/garbage-collector).
- Microsoft (2026). *C# language specification: Variables*. 9.6, kullanıcı tanımlı türlerde okuma ve yazmanın tek adımda yapılacağı garanti edilmez. [Bağlantı](https://learn.microsoft.com/dotnet/csharp/language-reference/language-specification/variables).
- Python Software Foundation (2026). *CPython InternalDocs: Garbage collector design*. Başvuru sayımı ve döngüleri toplayan ek toplayıcı. [Bağlantı](https://github.com/python/cpython/blob/main/InternalDocs/garbage_collector.md).
- Ungar, D. (1984). *Generation Scavenging: A Non-disruptive High Performance Storage Reclamation Algorithm*. SDE 1, s. 157-167. Genç nesnelerin genç öldüğü ölçümler Berkeley Smalltalk'tan. [DOI](https://doi.org/10.1145/800020.808261).
- Wilson, P. R. (1992). *Uniprocessor Garbage Collection Techniques*. IWMM 92, s. 1-42. Canlıyla ve yığının bütünüyle büyüyen işler; boş yer büyüyünce toplamanın seyrelmesi. [DOI](https://doi.org/10.1007/BFb0017182).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H, 32 GB bellek, Windows 11 Enterprise (26200), .NET SDK 10.0.402, çalışma zamanı 10.0.13, iş istasyonu toplayıcısı. Canlı ve eski nesne denemelerinde, sınır denemesinde arka plan toplama kapalıydı. Nesneler 48 bayt, her koşu ayrı süreç, süre `GC.GetTotalPauseDuration` farkı, tam toplamalar `GC.Collect` ile istendi; sınır denemesinde toplamayı .NET kendisi başlattı. İşlemci yükü canlı nesne denemelerinde ortalama %29, sınır denemesinde %9. Eski nesne denemesi sonradan, ortalama %39 yükle ve sırası değiştirilerek 25 kez koştu. İki oranın her biri için ayrı ayrı, 25 koşunun 21'i şu aralıkta kaldı: 1,4 oranı 1,25-1,61, 1,9 oranı 1,63-2,20. Okurun programı on kez koştu, yükü kaydedilmedi; ilk beş koşuda düz dizinin içi boştu. Her kayda metin eklenen hâli dört kez koştu. Aynı program sunucu toplayıcısıyla yalnız bir kez, genç toplama sayısının değiştiğini görmek için koştu. Fiyat servisi kurgudur.
