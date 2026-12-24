---
article_id: article_78c42696-e072-43e7-8490-c871970576f2
title: "Kampanya Bitti, Yük Düştü: Sistem Kendine Gelir mi?"
slug: kampanya-bitti-yuk-dustu
category: yuk-ve-kuyruk
level: intermediate
reading_order: 19
summary: "Beş dakikalık bir kampanya sipariş servisinin kapasitesini aştı, sonra trafik olağan düzeyine döndü. Kapasite, istek sayısı ve istemcilerin ayarları elinde. Bir saat sonra grafikte ne görürsün?"
tags:
  - performans
  - kapasite
  - kuyruk
  - asiri-yuk
content_hash: sha256:0a9dfec1bf7e4500ced24dab1272b8a0ace3203be730f4e1e8d2d63b754a5b1d
classification_version: 1
classification_batch: 7
---
## Kampanya gecesinin kaydı

Geçen haftaki kampanyanın olay kaydını okuyorsun. Müşteriler sipariş servisine olağan bir akşamda saniyede 800 yeni istek başlatıyor. O gece saat 20.00'de bu sayı 1.500'e çıkmış, 20.05'te yeniden 800'e inmiş ve orada kalmış. Servis saniyede 1.000 istek işleyebiliyor, yoğunlukta da yavaşlamıyor.

Kaydın altında o gecenin ayarları var. Sırası gelmeyenler tek bir kuyrukta, geliş sırasıyla bekliyor; kuyruğa sınır konmamış, bellek de dolmamış. İstemci cevap için 1 saniye bekliyor. Cevap gelmezse denemeyi bırakıp hemen yenisini gönderiyor; ilkinden sonra en çok üç kez daha deniyor, sonra vazgeçiyor. Yinelenen denemeler 800'ün ve 1.500'ün içinde sayılmıyor.

Servis bırakılan denemeden haberdar olmuyor. Her deneme onun için aynı büyüklükte ayrı bir iş ve kapasitesi saniyede 1.000 deneme. Başka bir koruma yok; gece boyunca kimse sunucu eklememiş, ayar değiştirmemiş, servisi yeniden başlatmamış.

Kayıttaki grafik 20.05'te kesiliyor. Saat 21.05'te saniyede kaç istek süresi içinde cevap alıyordu, kuyrukta kaç deneme bekliyordu?

Kampanya bitmiş, yük olağan akşamdaki hâline dönmüş. Servisin o yükte saniyede 200 istek daha işleyecek yeri var, aradan da bir saat geçmiş.

## Saat 21.05'in grafiği

Süresi içinde cevap alan istek yok. Kuyrukta 9,4 milyon deneme var, o anda gelen denemenin önünde 157 dakikalık iş duruyor. Geceyi bu kurallarla bir benzetimde yürüttük: kampanyanın ilk üç saniyesinden sonra tek bir istek bile zamanında cevap alamadı.

Kampanyanın ilk saniyesinde 1.500 istek gelir, 1.000'i biter, kuyruk 500 uzar. İkinci saniyenin sonunda kuyrukta 1.000 deneme vardır ve yeni gelenin sırası 1 saniye sonra gelir. İstemcinin bekleme süresi de 1 saniye. Bundan sonra gelen her denemenin cevabı, istemcisi onu bıraktıktan sonra hazır olur. Servis bunu bilmediği için işi yine yapar. İstemci ise aynı isteği yeniden gönderir ve yeni deneme de aynı kuyruğun sonuna eklenir.

![Kampanyanın ilk altı saniyesinde kapıya gelen deneme: 1.500, 1.500, 1.500, 3.000, 4.500, 6.000; ilk denemeler hep 1.500, artan kısım yinelenenler. 20.05 sonrasında 800'ü ilk, toplam 3.200 deneme geliyor. Kapasite çizgisi 1.000'de. Süresi içinde cevap alan istek ilk üç saniyede 1.000'er, sonra 0.](assets/kapiya-gelen-denemeler.svg "Şekil 1 — Kapıya gelen denemeler")

Şekil 1'de dördüncü saniyede ikinci denemeler, sonraki iki saniyede üçüncüler ve dördüncüler ekleniyor. Artık her istek kapıya dört iş olarak geliyor, saniyede 6.000 deneme. 20.05'te yeni istek 800'e iner, ama kuyruk uzun olduğu için onlar da dörder kez gelir ve kuyruk saniyede 2.200 uzamayı sürdürür. Saatin geri kalanı toplama işlemi:

```text
kampanyada gelen    3 × 1.500 + 3.000 + 4.500 + 295 × 6.000 = 1.782.000
kampanyada biten    300 × 1.000                             =   300.000
20.05'te kuyruk                                             = 1.482.000
sonraki bir saatte  (4 × 800 − 1.000) × 3.600               = 7.920.000
21.05'te kuyruk                                             ≈ 9,4 milyon
```

Bir isteğin kapıya kaç iş olarak geldiğine **büyütme çarpanı** (amplification factor) denir. Kuyruk kısayken 1'di, her deneme zaman aşımına uğrayınca 4 oldu.

800 diyen, kampanyanın birikimini doğru yerden hesaplıyor olabilir: saniyede 500'den beş dakikada 150.000 istek. Bu birikim 200'lük boşlukla on iki buçuk dakikada erirdi ve istemciler yeniden denemeseydi olan da buydu. Gözden kaçan, düşen sayının müşterilerin başlattığı istekler olması. Servisin kapısındaki sayı da düştü, ama 6.000'den 3.200'e; kapasitenin altına hiç inmedi. Olağan akşamda %80 dolu çalışan serviste tavana kadar yükün dörtte biri kadar pay görünür. O pay, her isteğin bir kez geldiği akşamın payıydı.

Servisin kendi sayacı bu tabloyu gizleyebilir. Biten denemeleri sayıyorsa 21.05'te saniyede 1.000 gösterir, olağan akşamdakinden fazla. Biten işten yalnız istemcisi hâlâ beklerken bitenleri ayırınca **faydalı iş hacmini** (goodput) bulursun; o saatte 1.000'in hiçbiri faydalı değil.

Aynı kuralları gerçek zamanda işleyen küçük bir .NET 10 programıyla da denedik; ağ yoktu, her iş 1 milisaniyelik yapay bir işti, dalga 5 saniye sürdü. Tek koşuda faydalı iş dördüncü saniyede sıfıra indi ve yük 800'e döndükten sonraki on beş saniyede geri gelmedi. Servis bu sırada saniyede yaklaşık 1.000 iş bitiriyordu.

## Bininci deneme

Aynı 800 isteğin kapıda 800 iş mi 3.200 iş mi olacağını o sırada kuyrukta ne kadar beklendiği belirliyor. Bekleme 1 saniyeyi geçmiyorsa istek bir kez gelir ve kuyruk kısalır. Geçiyorsa birkaç saniye içinde dörder kez gelmeye başlar ve kuyruk uzar, yani bekleme daha da artar. İki durumu ayıran sınır, servisin bir zaman aşımı boyunca bitirebildiği iştir: saniyede 1.000 × 1 saniye = 1.000 deneme.

![Yatay eksen kuyrukta bekleyen deneme, 0-2.000; dikey eksen saniyede gelen deneme. Kuyruk 1.000'den kısayken 800 deneme gelir ve kuyruk saniyede 200 kısalır; uzunken 3.200 gelir ve saniyede 2.200 uzar. Kapasite çizgisi 1.000, ikisinin arasında.](assets/kuyrugun-iki-yani.svg "Şekil 2 — Saniyede 800 yeni istek, kuyruğun iki yanı")

Kampanya, kuyruğu Şekil 2'nin solundan sağına taşıdı. Sınıra ikinci saniyenin sonunda gelindiği için beş dakikanın gerisi bir şeyi belirlemiyor: üç saniyelik bir kampanyayla da benzetimde bir saat sonraki faydalı iş sıfır. Saniyede 1.100 isteklik hafif bir dalga aynı sınıra on saniyede gelir. Zaman aşımı 1 yerine 10 saniye olsaydı sınır 10.000 denemeye çıkar, kampanya oraya yirminci saniyede varırdı.

Sınırı aşmak için istek sayısının artması da gerekmiyor. Üç kopyalı bir MongoDB kümesine saniyede 6.200 istek gelirken ana sunucunun işlemcisi 10 saniyeliğine %80 kısılmış. İstemciler 3 saniye bekliyor, dört kez daha deniyormuş. Faydalı iş 600'e inmiş ve 500 saniyelik deneme bitene kadar geri gelmemiş. Kısıntı 9 saniye sürünce küme toparlanmış (Huang vd., 2022).

Tetikleyen olay geçtiği hâlde başlattığı döngü yüzünden süren bu duruma **metastabil arıza** (metastable failure) denir. Bu arıza türünü tanımlayan yazarlar asıl nedeni tetikleyen olayda değil döngüde arıyor, çünkü aynı döngüyü başka bir olay da başlatabilir (Bronson vd., 2021). Yayımlanmış olay raporlarından derlenen 22 örneğin yarısından fazlasında döngüyü yeniden denemeler sürdürmüş (Huang vd., 2022).

Döngüyü kuran her zaman yeniden deneme olmuyor. Önbellek boş açılınca okumalar veritabanına yığılır. Uygulama cevap gelmeden vazgeçerse önbelleğe yazacak kimse kalmaz; önbellek boş kaldığı için veritabanının yükü de azalmaz (Bronson vd., 2021).

20.05'te nöbette olsaydın seçenekleri aynı hesap ayırırdı. Yeni isteklerin azalmasını beklersen dört katı 1.000'in altına inmeli, yani saniyede 250'den az istek gelmeli; 240'a inse bile 1.482.000 deneme saniyede 40 eriyerek on saatten uzun sürer. Sunucuları ikiye katlamak 2.000 eder, 3.200'e yetmez. Dörde katlamak 800'lük boşluk açar ve 31 dakika alır.

Akla en yakını servisi yeniden başlatıp kuyruğu boşaltmak, o da tek başına yetmiyor. Son bir saniyede gönderilmiş 6.000 denemenin istemcileri hâlâ bekliyor. Süreleri dolunca 1.500'ü vazgeçiyor, 4.500'ü yeniden gönderiyor. 800 yeni istekle birlikte ilk saniyede 5.300 deneme geliyor, 1.000'i bitiyor ve kuyruk yine sınırın öte yanına geçiyor. Benzetimde servis iki saniye içinde yeniden sustu. Kuyruğu boşaltırken istemcilerin hepsinde yeniden denemeyi de aynı anda kapatabilirsen servis hemen döner.

## Kaydın altındaki üç öneri

Ekip sonraki kampanya için kayda üç öneri eklemiş. İlki kuyruğu 2.000 denemede kesmek, ikincisi 500'de kesmek; sığmayan deneme hemen geri çevrilecek, istemci onu da 1 saniye sonra yineleyecek. Üçüncüsü kuyruğa dokunmuyor, istemcilerin yeniden denemelerini yeni isteklerin %10'uyla sınırlıyor. Geri çevirmenin servise bir şeye mal olmadığını varsay. Aynı kampanya bir daha gelecek ve bunlardan yalnız birini koyabileceksin. Hangisini seçerdin?

2.000'lik kuyruk kampanyada daha çok denemeyi içeri alır. 500'lük olan daha erken geri çevirmeye başlar. Yeniden denemeyi kısmak ise kapıdan kimseyi çevirmez. Seçimini iki an için ayrı ayrı dene: kampanyanın beş dakikası ve ondan sonrası.

500'ü seç. Kuyrukta en çok 500 deneme varken yeni gelen yarım saniye bekler, kabul edilen her iş zamanında biter ve bir daha gelmez. Benzetimde servis kampanya boyunca saniyede 1.000 faydalı iş çıkardı, 20.05'te hiç ara vermeden 800'e geçti. Gerçek zamanlı denemenin tek koşusunda da 500'lük sınır faydalı işi saniyede 1.000 dolayında tuttu. Bu, herkesin cevap aldığı anlamına gelmiyor: kampanyada her saniye 500 istek dört denemesinde de geri çevrilip vazgeçiyor.

2.000'lik kuyruk dolunca bekleme 2 saniyeye çıkıyor. Servis kabul ettiği her denemeyi geç bitiriyor, faydalı iş üçüncü saniyeden sonra sıfıra iniyor ve kampanya bitince de geri gelmiyor. Bu sınır yalnız belleği koruyor. Müşterinin cevap alabilmesi için kuyruk sınırı, kapasite ile zaman aşımının çarpımından küçük olmalı.

Yeniden denemeleri yeni isteklerin %10'uyla sınırlamak çarpanı 4'ten 1,1'e indirir; Google'ın güvenilirlik mühendisliği kitabı da istemciler için böyle bir bütçe anlatıyor (Forero Cuervo, 2016). Kampanyadan sonra 880 deneme gelir, bu 1.000'in altındadır ve kuyruk erir. Kampanya sırasında ise saniyede 1.650 gelir, sınırsız kuyruk 195.000 denemeye uzar ve ilk üç saniyeden sonra yine kimse zamanında cevap alamaz. Saniyede 120 eriyen birikim 27 dakika sürer. Yalnız istemcileri değiştirebiliyorsan bu üç öneriden sana kalan budur.

Yükü yalnız yeniden denemeler büyütüyorsa, üç öneriyi ayıran hesap başka servislerde de işine yarar. Dalga dışındaki yeni istek sayısını, bir isteğin en çok kaç deneme olabileceğiyle çarp; bütçe varsa 1,1 ile. Sonuç kapasitenin altındaysa dalganın bıraktığı kuyruk kendiliğinden erir, sana süresini hesaplamak kalır. Üstündeyse yeterince uzun bir dalga servisi çökük bırakabilir; o zaman kuyruğu kapasite × zaman aşımının altında kes. Olağan yük 950 olsaydı %10'luk bütçeyle bile 1.045 çıkardı ve kuyruk sınırı gerekirdi.

Denemelerin arasını gitgide açmak ilk akla gelen çarelerden, ama çarpımı değiştirmiyor. İstek yine dört kez geliyor, yalnız daha geç; benzetimde faydalı iş sıfırda kaldı.

500'lük sınır iki durumda beklediğini vermez. Birincisi kapasitenin düşmesi. Bir disk arızası kapasiteyi beş dakikalığına saniyede 400'e indirse 500 denemenin bitmesi 1,25 saniye tutar. Benzetimde faydalı iş o sürede saniyede ortalama 3'ün altına indi, ancak kapasite yerine gelince toparlandı; sınır 300 olunca 400'ün hepsi faydalı çıktı. Servisin arıza sırasında da cevap vermesini istiyorsan çarpıma o düşük kapasiteyi koy. İkincisi geri çevirmenin pahalı olması. Servis reddetmeden önce kimlik doğruluyor, gövdeyi okuyorsa ve bir ret bir işin onda dördüne mal oluyorsa, 3.200 denemeyi yalnız geri çevirmek 1.280 işlik kapasite ister; benzetimde servis dönmedi. Onda birine mal olunca döndü, ama kampanya sırasındaki faydalı iş 1.000'in çok altında kaldı. Reddi, istek üzerinde iş yapılmadan önceki en erken yere koy.

Bütün bunlar, yeni isteklerin servisin hâline bakmadan geldiği yerde geçerli. Servisi 900 ekranlı bir iç uygulama çağırsaydı ve her ekran cevabını beklerken yenisini istemeseydi, kuyruğa en çok 900 deneme girebilirdi. Kapasite 1.000'de kaldıkça bekleme 1 saniyeyi bulmaz, yeniden deneme başlamaz, sınır koyman da gerekmezdi. 1.100 ekran cevabı alır almaz yeniden istediğinde ise benzetim yine sıfıra indi.

## Kendi servisinin beş sayısı

Benzetimin tamamı aşağıda. .NET 10 SDK ile boş bir klasöre `toparlan.cs` adıyla kaydet, `dotnet run toparlan.cs` ile çalıştır. Ağa ve veritabanına dokunmaz, geceyi yalnız hesaplar.

```csharp
// dotnet run toparlan.cs  (.NET 10): benzetim; ağ, sunucu, veritabanı yok
const int Kapasite = 1000, Olagan = 800, Dalga = 1500;   // istek/s
const int DalgaSn = 300, SonraSn = 1800, Sabir = 1000;   // Sabir: zaman aşımı, ms

Console.WriteLine($"{"çare",-22}{"dalgada",9}{"en sonda",10}{"gelen/s",9}{"kuyruk",10}  toparlanma");
Kos("hiçbiri");
Kos("yeniden deneme yok", tekrar: 0);
Kos("bütçe: en çok %10", butce: 0.10);
Kos("kuyruk sınırı 500", sinir: 500);
Kos("kuyruk sınırı 2000", sinir: 2000);

void Kos(string ad, int tekrar = 3, int sinir = int.MaxValue, double butce = 1)
{
    int son = DalgaSn + SonraSn, sure = son * 1000, sonGelen = 0;
    var gelecek = new List<int>[sure + Sabir + 1];       // o anda yinelenecek denemeler
    var iyi = new int[son + 2];                          // saniye başına zamanında cevap
    double isMs = 1000.0 / Kapasite, bosalir = 0, birikim = 0, jeton = 0;
    for (int t = 0; t < sure; t++)
    {
        var gelen = gelecek[t] ?? []; gelecek[t] = null!;
        birikim += (t < DalgaSn * 1000 ? Dalga : Olagan) / 1000.0;
        for (; birikim >= 1 - 1e-9; birikim--) gelen.Add(0);
        if (t >= sure - 1000) sonGelen += gelen.Count;
        foreach (int kacinci in gelen)
        {
            if (kacinci == 0) jeton = Math.Min(jeton + butce, 100);
            double bekler = Math.Max(0, bosalir - t);    // önündeki işlerin süresi
            bool alinir = bekler < sinir * isMs;
            if (alinir) bosalir = Math.Max(bosalir, t) + isMs;   // geç kalacak iş de yapılır
            if (alinir && bekler + isMs <= Sabir) { iyi[Math.Min((int)bosalir / 1000, son)]++; continue; }
            if (kacinci >= tekrar || (butce < 1 && jeton < 1)) continue;
            if (butce < 1) jeton--;
            (gelecek[t + Sabir] ??= []).Add(kacinci + 1);
        }
    }
    int donus = son;
    while (donus > DalgaSn && iyi[donus - 1] >= Olagan * 0.99) donus--;
    Console.WriteLine($"{ad,-22}{iyi[..DalgaSn].Average(),9:F0}{iyi[(son - 60)..son].Average(),10:F0}{sonGelen,9}" +
        $"{Math.Max(0, bosalir - sure) / isMs,10:F0}  {(donus == son ? "yok" : $"{donus - DalgaSn} s")}");
}
```

```text
çare                    dalgada  en sonda  gelen/s    kuyruk  toparlanma
hiçbiri                      10         0     3200   5446203  yok
yeniden deneme yok           10       800      800         0  746 s
bütçe: en çok %10            10       800      800         0  1616 s
kuyruk sınırı 500          1000       800      800         0  0 s
kuyruk sınırı 2000           10         0     3200      1999  yok
```

`dalgada` ve `en sonda`, kampanya boyunca ve son dakikada saniyedeki ortalama faydalı iştir; 10, ilk üç saniyenin yaklaşık 3.000 cevabının 300 saniyeye bölünmüş hâli. Program kampanyadan sonraki yarım saati izliyor, tam saat için `SonraSn` değerini 3600 yap. 746 ve 1.616 saniye, kâğıtta bulacağın 750 ve 1.625'ten biraz kısa. Kuyrukta 1 saniyeden az iş kalınca cevaplar yeniden zamanında çıkıyor, program da servisi o anda toparlanmış sayıyor. Aşağıdaki adımlar yarım saate sığar.

1. `DalgaSn` değerini 2, sonra 3 yap; çalıştırmadan önce ilk satırın ne göstereceğini yaz. Sonuç beklediğinden farklı çıkarsa ikinci saniyenin sonunda kuyrukta kaç deneme olduğuna bak.
2. Dışarıdan istek alan bir servisini seç, beş sayısını yaz: yoğun ama olağan bir saatte saniyede kaç yeni istek geliyor, bir istek en çok kaç deneme oluyor, servis en kötü gününde saniyede kaç deneme bitiriyor, istemci kaç saniye bekliyor, kuyruk nerede kesiliyor. En kötü gün, kapasitenin düştüğü ama servisin yine de cevap vermesini istediğin gündür. Kapasiteyi bir yük testinin raporundan al; test yapılmadıysa onu ölçmek ayrı bir iş, şimdilik bir tahmin yazıp yanına işaret koy.
3. Deneme sayısını bütün katmanlarda ara. Ağ geçidi dört kez, arkasındaki servis de dört kez deniyorsa bir istek 16 işe çıkar. Öteki katman başka bir ekibinse şimdilik bildiğin sayıyı yaz. .NET'te `AddStandardResilienceHandler` kullanıyorsan yeniden denemeyi sen yazmamış olsan da vardır; belgesindeki varsayılan üç yeniden deneme ve deneme başına 10 saniyedir. Aynı işleyicide, hatalar %10'u bulunca çağrıları bir süre durduran bir devre kesici de var. Onu denemedik; hesabı o yokmuş gibi yap.
4. Kuralı kâğıtta uygula, sonra programın başındaki sabitleri değiştir. `Kapasite`'ye en kötü günün, `Olagan`'a olağan saatin sayısını, `Sabir`'a zaman aşımını milisaniye olarak yaz. `Dalga`, kapasite ile olağan yükten büyük olanın bir buçuk katı olsun, `DalgaSn` de yeniden 300. Dalga kuyruğu sınırın ötesine geçirmezse beş satır da "0 s" gösterir ve bir şey sınamış olmazsın; bu değerler, zaman aşımı 150 saniyenin altındayken sınırı aşar. Yeniden deneme sayısı `Kos` satırındaki `tekrar = 3` değeridir ve ilk denemeyi saymaz; 16 deneme çıkıyorsa 15 yaz. Son sütundaki "yok", servis yarım saat içinde dönmedi demektir. İlk satırda `gelen/s` kapasitenin altındaysa kuyruk yine de eriyordur; ne kadar süreceğini görmek için `SonraSn` değerini büyüt, örneğin 10800 yap. En kötü kapasite olağan yükten küçükse son sütun hep "yok" der, o zaman `en sonda` sütununun kapasiteye yaklaşıp yaklaşmadığına bak.
5. Kuyruk sınırın yoksa ya da çarpımın üstündeyse yeni sınırı `sinir` ile dene. Çarpımı yaparken zaman aşımından işin kendi süresini düş, çıkan çarpımın da yarısını al. Bu payı biz seçtik; örnekteki 500 de 1.000'in yarısıydı. ASP.NET Core'un eşzamanlılık sınırlayıcısında `PermitLimit` aynı anda işlenenleri, `QueueLimit` onların arkasında bekleyenleri sınırlar, fazlası geri çevrilir. Sınırlayıcı her sunucu kopyasında ayrı sayar, bu yüzden çarpıma tek bir kopyanın kapasitesini koy.

Hesabı denemek için üretimde dalga üretme, servis kendiliğinden dönmeyebilir. İstemci kopunca tetiklenen iptal belirtecini (`HttpContext.RequestAborted`) dinlemek de kuyruk sınırının yerini tutmuyor. Benzetimde servis bırakılmış denemeleri atladı, ama işler eşit uzunluktayken sıra hep süresi dolmak üzere olana geldi ve o da geç bitti; sınırsız kuyrukla servis yine dönmedi.

Servis sipariş yazıyorsa bir ayrıntı daha var. Bırakılan denemeler de işlendiği için aynı sipariş dört kez kaydedilebilir. İstemci her denemede aynı anahtarı göndermeli, servis o anahtarı daha önce gördüyse ikinci kaydı açmamalı.

O gece servisi 21.05'te de çökük tutan döngü, sınırsız bir kuyrukta dönüyordu. Öyleyse kuyruk ne zaman işe yarar?

## Kaynakça

- Bronson, N., Aghayev, A., Charapko, A. & Zhu, T. (2021). *Metastable Failures in Distributed Systems*. HotOS '21, s. 221-227. [doi:10.1145/3458336.3465286](https://doi.org/10.1145/3458336.3465286).
- Forero Cuervo, A. (2016). *Handling Overload*. Site Reliability Engineering, 21. bölüm. O'Reilly. [Bağlantı](https://sre.google/sre-book/handling-overload/).
- Huang, L., Magnusson, M., Muralikrishna, A. B., Estyak, S., Isaacs, R., Aghayev, A., Zhu, T. & Charapko, A. (2022). *Metastable Failures in the Wild*. OSDI '22, s. 73-90. [Bağlantı](https://www.usenix.org/conference/osdi22/presentation/huang-lexiang).
- Microsoft (2026). *Build resilient HTTP apps: Key development patterns*. 24 Şubat 2026. [Bağlantı](https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience).
- Microsoft (2026). *Rate limiting middleware in ASP.NET Core*. 3 Aralık 2026. [Bağlantı](https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit).
- Microsoft (2025). *Use HttpContext in ASP.NET Core*. 9 Temmuz 2025. [Bağlantı](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/use-http-context).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H, Windows 11 (10.0.26200), .NET SDK 10.0.402, çalışma zamanı 10.0.13. Gerçek zamanlı deneme: tek süreç, bir istemci ve bir işçi iş parçacığı, port açılmadı; düzen başına 20 saniyelik bir koşu (`dotnet run gercek.cs`). Makine başka işlerle meşguldü (işlemci yükü koşulardan önce %100, sonra %60); dalgasız denetim koşusu 20 saniye boyunca saniyede 800 faydalı iş verdi. Benzetim: `dotnet run toparlan.cs` ve aynı kuralların ayrıca yazılmış iki kopyası; istekler eşit aralıklarla gelir, sonuç makinenin yüküne bağlı değildir.
