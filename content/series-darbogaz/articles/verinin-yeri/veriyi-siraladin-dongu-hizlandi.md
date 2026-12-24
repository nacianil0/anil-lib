---
article_id: article_67f7d9a7-8875-4e16-be04-f811aff7a805
title: "Veriyi Sıraladın, Döngü Hızlandı: İşlemci Neyi Biliyordu?"
slug: veriyi-siraladin-dongu-hizlandi
category: verinin-yeri
level: intermediate
reading_order: 11
summary: "Aynı 32.768 sayı, aynı döngü, aynı toplam. Dizi önceden sıralanınca süre kısaldı; yapılan toplama da okunan bayt da değişmedi. Kaç milisaniyeye indiğini önce sen söylüyor, sonra farkın nereden geldiğini arıyorsun."
tags:
  - performans
  - islemci
  - dotnet
  - dizi
content_hash: sha256:b92b71c8f2b2b1898d4daa38d8e6b4c4911500fb6b73bbee0a9530d4acf78fb2
classification_version: 1
classification_batch: 5
---
## Saatten önceki satır

Bir ödeme servisinin en sıcak döngüsü, risk puanı yüksek ödemelerin puanlarını topluyor:

```csharp
static long YuksekPuanlar(int[] puan)
{
    long toplam = 0;
    for (int i = 0; i < puan.Length; i++)
        if (puan[i] >= 128) toplam += puan[i];
    return toplam;
}
```

Puanlar 0 ile 255 arasında, her değer eşit olasılıkla çıkıyor, dizide gelişigüzel duruyorlar. Ekipten biri metodu ayrı bir programa alıp aynı 32.768 puanlık diziyle 5.000 kez çağırdı. Kod C#, .NET 10 ile iyileştirme açık derlenmiş, tek iş parçacığında çalışıyor. Ölçüm 531 ms sürdü.

Programda aynı dizinin bir de sıralı kopyası vardı, puanların yüzdeliklerini bulmak için hazırlanmıştı. 5.000 çağrıyı onunla da yineledi; kopyayı sıralamanın süresi ölçüme girmiyor. İki dizide de değerler, eşiği geçen puan sayısı ve toplam aynı. İkisi de 128 KB ve baştan sona okunuyor. Süre yine de kısaldı. Sence kaç milisaniyeye indi ve aradaki süre nereye gidiyordu?

Yapılan işin listesini çıkarsan iki koşuyu birbirinden ayıramazsın. Değişen yalnız puanların geliş sırası.

## Bir puana düşen süre

70 ms'ye indi, döngü 7,6 kat hızlandı. İki süreyi de puan başına ölçtüğümüz sürelerden hesapladık: üç ayrı süreç, her birinde 40 tur, ortancaların ortancası. Oran süreçten sürece 6,3 ile 9,0 arasında değişti.

5.000 geçişte 163,84 milyon puana bakılıyor; 531 ms'yi buna bölünce puan başına 3,24 nanosaniye çıkar. Yan yana duran on milyon sayıyı toplarken ise sayı başına yarım nanosaniye yetmişti. Sıralı dizide de puan başına 0,43 ns kalıyor, döngünün kendi işi bu kadar. Karışık dizi her puanda 2,8 ns'yi başka bir şeye harcıyor.

Fazlalık bellekten gelemez: 128 KB çekirdeğin kendi önbelleğine sığar ve iki dizi de aynı düzenle okunur. "Aynı iş yapılıyor" diyen toplamaları ve baytları doğru saymıştı. Yanlış olan, işlemcinin bir satırı bitirip ötekine öyle geçtiği varsayımıydı.

İşlemci komutları üst üste bindirir. `puan[i] >= 128` sorusunun cevabı, soru işlemciye girdikten birçok çevrim sonra belli olur. Her puanda bu cevap beklenseydi süre o kadar uzardı; oysa sıralı dizide puan başına bir iki çevrim yetiyor, çünkü cevap gelmeden sonraki puanlara da başlanıyor.

Soruda söylememiştik, .NET 10 bu `if`'i makine koduna bir atlama olarak yazıyor. Sonraki komutlara başlamak için o atlamadan nereye gidileceğini bilmek gerekir: toplama mı yapılacak, üstünden mi geçilecek? İşlemci bunu, o `if`'in önceki cevaplarına bakarak kestirir. Buna **dallanma tahmini** (branch prediction) denir. Seçtiği yolu, doğru olduğu belli olmadan yürütmesine de **tahmini çalıştırma** (speculative execution) denir. Cevap gelince tahmin tuttuysa yapılanlar geçerli sayılır. Tutmadıysa o yolda başlanan her şey atılır, doğru yol baştan doldurulur. Arada yitirilen süre **yanlış tahminin bedelidir** (misprediction penalty).

![Beş puanın zaman içindeki işi, iki durumda. Tahmin tuttuğunda her puana öncekinin cevabı beklenirken başlanıyor, beşi üst üste ilerliyor. İlk tahmin tutmadığında 2., 3., 4. ve 5. puan için başlanan iş atılıyor; dördüne cevap geldikten sonra baştan başlanıyor ve beşi daha geç bitiyor.](assets/bes-puan.svg "Şekil 1 — Aynı beş puan, iki durum; kutuların boyu şematik")

Şekil 1'in alttaki çiziminde 2. puanın işi de atılıyor. `if` ne derse desin sıra ona gelecekti, yine de kurtulmuyor: işlemci, yanlış seçtiği yolda başlattığı her şeyi siler.

Sıralı dizide `if` önce 16 bin kadar "hayır", ardından 16 bin kadar "evet" der. İşlemci puanları bilmiyordu. O `if`'in az önce ne dediğini biliyordu ve sıradaki cevap neredeyse hep aynı çıktı; bir geçişte yalnız dizinin başında ve cevabın döndüğü yerde birkaç kez yanılır. Karışık dizide ise önceki cevaplar sıradakini haber vermez, tahminlerin yarıya yakını tutmaz.

Puanların yarısında yanılmak puan başına 2,8 ns eklediyse bir yanılma 5,6 ns tutar. Yanılmaları sayaçla saymadık, bu sayıyı süreden çıkardık; onu Agner Fog'un ölçümüyle sınayabiliriz. Bizim işlemcinin ailesi bir yanlış tahminde 16 ile 20 çevrim yitiriyor. Saat hızı 2,3 ile 4,6 GHz arasında değiştiği için bu, en az 16 / 4,6 = 3,5, en çok 20 / 2,3 = 8,7 ns demektir. 5,6 ikisinin arasında.

## Puanları bir kez daha dizince

Aynı 32.768 puanı bu kez bir küçük, bir büyük diye diz: 17, 203, 88, 140, 5, 231… Eşiği geçenler yine yarısı. 5.000 geçiş 531 ms'ye mi yakın sürer, 70'e mi?

`if` artık her puanda cevap değiştiriyor; sıralı dizide koca bir geçişte bir kez değiştirmişti. Sonuç, işlemcinin geriye bakarken neyi hatırladığına bağlı: yalnız son cevabı mı, birkaçını birden mi?

67 ms sürüyor, sıralı dizinin yanında. "Evet"ten sonra hep "hayır" geliyor ve son birkaç cevaba bakan biri sıradakini bilir. Yeh ve Patt'in 1992'de incelediği tahminci böyle çalışır: son cevapların dizilişini tutar, daha önce o dizilişin ardından ne geldiğine bakar. Bugünkü Intel tahmincisinin yapısı yayımlanmış değil; dönüşümlü dizi, onun da yalnız son cevabı yinelemediğini gösteriyor.

Döngü, `if`'in sıradaki cevabı öncekilerden okunabildiği zaman hızlanıyor. Sıralamak bunu sağlamanın yollarından biri.

## Toplamayı başka türlü yazmak

Ölçüm programı aynı diziyi 5.000 kez okudu. Serviste ise her dizi yeni geliyor, bir kez toplanıp bırakılıyor; orada sıralama da sürenin içindedir. Sıralamak puan başına 37 ns tuttu, her geçişte 2,8 ns kazandırıyor. `if`'e dokunmazsan kendini ancak 14. geçişte öder. Tek geçiş için hesaplayınca karışık diziyi olduğu gibi toplamak 0,11 ms, önce sıralamak 1,2 ms eder.

Tek yol kalırsa tahmin edilecek bir şey de kalmaz. Döngünün içini her puanda aynı komutları çalıştıracak biçimde yaz:

```csharp
int x = puan[i];
toplam += x & ~((x - 128) >> 31);
```

x 128'den küçükse x − 128 eksidir; 31 bit sağa kaydırınca her biti 1 olan −1 kalır, tersi 0'dır, toplama 0 eklenir. Değilse kaydırma 0 verir, tersinin her biti 1'dir, x olduğu gibi eklenir. Çıkarma `int`'e sığdığı sürece doğrudur. Buna maske diyelim. Karışık dizide puan başına 0,63, sıralıda 0,59 ns sürdü; dizinin sırası neredeyse önemini yitirdi. Tek geçiş 0,02 ms'ye iniyor, servisin seçeceği yazım bu. Dizi bellekte kalıp hep yeniden okunsaydı sıralamak daha da hızlı olurdu: sıralı dizideki `if`, maskeden puan başına 0,63 − 0,43 = 0,20 ns kısa. Sıralamanın 37 nanosaniyesi bu farkla iki yüze yakın geçişte ödenir.

`puan[i] >= 128 ? puan[i] : 0` yazmak aynı sonucu vermedi, süre `if`'inkiyle aynı kaldı. .NET 10'un derleyicisi döngü içindeki dallanmayı bilerek yerinde bırakıyor. Kaynak kodundaki nota göre onu kaldırmak bazı döngüleri belirgin yavaşlatabiliyor; bizimkinde ise maske karışık dizide öndeydi. gcc ise iyileştirme açıkken bu dönüşümü kendisi dener. Aynı döngüyü C ile yazan biri iki dizide de aynı süreyi görürse şaşırma.

## Eşiği geçenlerin payı

Maske, hiç yanılmayan bir `if`'e göre her puanda 0,20 ns fazla iş yapar. `if`'in fazlası yalnız yanıldığında gelir, yanılma başına 5,6 ns. İkisi 0,20 / 5,6 = %3,6 yanılmada eşitlenir. Tek toplamalı bu döngüde bundan sık yanılan `if`'i maskeye çevirirsin, seyrek yanılanı bırakırsın. Üç süreçte ayrı ayrı hesaplayınca sınır %2,8 ile %4,0 arasında çıktı. Senin makinende başka olur.

Bu sınırı ayrı bir denemede de aradık. Karışık dizide eşiği geçen puanların payını sıfırdan yüze çıkardık, her pay için iki yazımı da ölçtük (üç süreç, ortanca).

![Karışık dizide puan başına süre, eşiği geçen puanların payına göre. if'in süresi iki uçta 1 nanosaniyenin altında, pay %50 iken 3,43 ile tepede. Maske her payda 1 nanosaniyenin altında, düz bir çizgi; %50'de 0,66. İki çizgi iki uca yakın yerde kesişiyor.](assets/paya-gore-sure.svg "Şekil 2 — Eşiği geçenlerin payı değişince iki yazımın süresi; noktalar ölçüm")

Pay küçükken işlemci hep "hayır" bekler ve o pay kadar yanılır. Puanların %2'si eşiği geçerken `if` 0,59, maske 0,63 ns sürdü; %5'te 0,90'a 0,69 oldu, sıra değişti. Hesap %5'teki `if` için 0,43 + 0,05 × 5,6 = 0,71 ns veriyordu, maskeyle neredeyse eşit. Ölçülen süre üç süreçte 0,68 ile 1,06 arasında oynadı, maske üçünde de daha kısaydı. Sınıra bu kadar yakınken hesap seçimi yapmaya yetmez, iki yazımı da ölçersin. Bin kayıttan birini reddeden bir doğrulama `if`'i ise sınırın çok altında, ona dokunmazsın.

Şekil 2'de eğrinin %50'den sonra inmesi, hesaba geçenlerin payını değil yanılmaların payını koyman gerektiğini gösteriyor. Puanların %75'i eşiği geçen karışık bir dizide hep "evet" beklemek dörtte üç tutar, yanılma %25'tir: 0,43 + 0,25 × 5,6 = 1,83 ns. Ölçtüğümüz 1,84, maske 0,62. Dönüşümlü dizide geçenler %50'ydi ama yanılma sıfıra yakındı; `if` orada 0,41 ns ile maskeyi geçer.

Maske, `if`'in içindeki işi eşiği geçmeyen puanlar için de yapar. Toplamadan önce puanın üssünü alan (`Math.Pow`) bir gövdeyle sıralı dizide `if` 15,5 ns sürdü (ayrı program, tek süreç, ortanca). Puanların yarısı eşiği geçtiğine göre bir üs almak 30 ns kadar tutuyor. Maske bunu öteki yarı için de alınca puan başına 15 ns ekler, yanılmalardan kurtulmak ise yalnız 3 ns kazandırır. Karışık dizide `if` 18,4, maske 30,2 ns sürdü, orada `if` kalır. Diziyi sıralamak da süreyi 18,4'ten ancak 15,5'e indirdi; 7,6 kat, bütün işi bir toplama olan döngünün oranıydı. Gövde kayıt yazıyor ya da ileti gönderiyorsa her öğede çalıştırmak yanlış sonuç verir, süreye hiç bakmazsın.

Karışık dizinin bütün fazlası bir milyon puanda 2,8 ms eder. Puanlar her istekte veritabanından geliyorsa önce o sorguya bakarsın.

## Listenin ikinci sayfası

Kullanıcı listenin ilk sayfasına bakarken ikincisini önceden çekmek de cevabı beklemeden işe başlamaktır. Oraya geçerse vakit kazandırırsın, geçmezse yaptığın iş boşa gider. Kazanmayı beklediğin süre boşa gidenin bedelinden büyükse önden başlarsın.

Bu bedel, hiç başlamamaya göre hesaplanır. Döngüdeki 5,6 ns öyle bir sayı değildi, tutmayan tahminin tutandan ne kadar uzun sürdüğünü gösteriyordu. Kocher ve arkadaşlarının (2019) anlattığı durumda koşul, ana bellekten gelecek bir değere bağlı. İşlemci önden başlamasa o değeri yüzlerce çevrim boş bekleyebilirdi. Yanlış yolda ilerlediğinde yitirdiği süre de bu bekleyişe yakındır, yani hiç başlamamaya göre pek bir şey yitirmez. Orada yarı yarıya tutan bir tahmin bile beklemekten iyi olmalı (bunu ölçmedik). Önceden çekilen sayfa ise veritabanına gerçek bir sorgu ekler. Kullanıcıların onda biri ikinci sayfaya geçiyorsa on sorgunun dokuzu boşa gider. Veritabanı boşsa göze alırsın, tavanına yakınsa o dokuz sorgu öteki istekleri bekletir.

Önden başlattığın iş kayıt değiştirmemeli. Çektiğin sayfa "görüntülendi" sayacını artırıyorsa kullanıcının hiç açmadığı liste açılmış görünür. Yalnız okuyan iş de iz bırakabilir: işlemci yanlış yolda değiştirdiği yazmaçları geri alır, o yolda önbelleğe getirdiği satır orada kalır. Spectre saldırısı, kurban programın gizli verisini bu izden okudu. Önceden çektiğin sayfayı ortak bir önbelleğe koyuyorsan oradan okuyan herkes için yetkiyi yine denetlersin.

## İki servis, bir ekran

Döngüde ilk bakışta saydığımız iki şey, 163,84 milyon karşılaştırma ve geçiş başına 128 KB, iki dizide de aynıydı; farkı yanılmalar açtı. Önbellek ve çöp toplama hesaplarında da neyi saydığın sonucu değiştiriyordu. İkisini yeni sayılarla bir daha kur.

Bir oturum servisi saniyede 12.000 isteği önce önbellekte arıyor, bulamadığı her biri için veritabanına bir sorgu gönderiyor. Veritabanı bu iş için saniyede en çok 200 sorgu kaldırıyor. İsabet oranı %99,5'ten %98'e indi. Veritabanı yetişir mi, isabet en az kaç olmalı?

Başka bir servis, belleği 6 GB ile sınırlı bir süreçte 4,5 GB kaydı canlı tutuyor. Saniyede 8 MB yeni kayıt giriyor, bir o kadarı eskiyor. Toplayıcısı yalnız sınır dolunca çalışıyor, istekleri durdurup bütün çöpü bir seferde topluyor. Sınırı 9 GB yaparsan duraklamalar ne kadar seyrelir, her birinin süresi ne olur?

İsabet bir buçuk puan düştü, sınır yarı yarıya büyüdü. Veritabanının yükü ile duraklamaların arası da bu oranlarda mı değişir?

Oturum servisinde ıska %0,5'ten %2'ye çıktı. Sorgu saniyede 60'tan 240'a, dört katına çıkar ve 200'lük tavanı aşar. 200, 12.000 isteğin %1,67'sidir; isabet %98,33'ün altına inmemeli. İkinci serviste boş yer 1,5 GB'tan 4,5 GB'a, üç katına çıkar. 1.536 MB'ı saniyede 8 MB 192 saniyede dolduruyordu, 4.608 MB'ı 576 saniyede doldurur; duraklama saatte 19 yerine 6 kez gelir. Süresi kısalmaz, çünkü gezilecek canlı kayıt yine 4,5 GB'tır. Her seferinde üç kat eski kayıt biriktiği için uzayabilir de. .NET'in toplayıcısı sınırı beklemeden de çalışabilir, orada aralıklar daha kısa çıkar.

Bir sistemin hızını çalıştırmadan tahmin etmek için sorduğun beş sorudan, yani Teknoloji Föyü'nden biri de şu: iş birimi başına kaç bayt taşınıyor, kaç gidiş dönüş var? Döngünün cevabı "geçiş başına 128 KB, veritabanına gidiş dönüş yok" olurdu. Aynı satırı, kendi işinde yavaşlığından yakınılan bir ekran için yaz. Kurgusal bir sipariş listesinde, saniyede 200 istekle, şöyle görünür:

| İstek başına | Değer | Saniyede | Nereden |
|---|---|---|---|
| Veritabanına gidiş dönüş | 3 sorgu, ikisi tek satırlık | 600 sorgu | Ölçüm: istek günlüğü |
| Veritabanından dönen | 50 satır × 400 bayt = 20 KB | 4 MB | Hesap: sütun boyları |
| Veritabanının okuduğu | 50 sayfa × 8.192 bayt = 410 KB | 82 MB, 10.000 sayfa | Varsayım: her satır ayrı sayfada |
| Tarayıcıya giden | 30 KB | 6 MB | Ölçüm: tarayıcının ağ sekmesi |

Tarayıcıya giden 6 MB, 1 Gbit'lik bir hattın saniyede taşıdığı 125 MB'ın %5'i kadar; hattı büyütmek bu ekranı belirgin hızlandırmaz. Veritabanının okuduğu, döndürdüğünün 20 katı. O sayfalar bellekte değilse diskten saniyede 10.000 dağınık okuma istenir; ilk bakacağın yer, 50 satırı daha az sayfada bir araya getiren bir indekstir. Sayfaların hepsi bellekteyse bu acele kalkar.

Kendi satırını üç yerden denetle. İstek başına değeri en yoğun saniyedeki istek sayısıyla çarpıp hattın ya da diskin tavanıyla karşılaştır. Okunan baytı dönene böl; kat kat büyükse ve sayfalar diskten geliyorsa önce indekse bakarsın. Sonra "varsayım" yazdığın değeri ölç: SQL Server'da `SET STATISTICS IO ON` okunan sayfa sayısını verir, indeksin ara sayfalarını da saydığı için bizim 50'mizden büyük çıkması olağandır. Karşılaştırdığın iki seçenekte bu satır aynı çıkıyorsa, döngüdeki gibi, onları ayıran sayıyı başka yerde ararsın.

## Kendi süzgecinle

Aşağıdaki programı `siralama.cs` adıyla kaydet, .NET 10 SDK ile `dotnet run siralama.cs` yaz. Bizde 8 ile 14 saniye arasında sürdü; dosyaya ya da ağa bir şey yazmaz. Çalıştırmadan önce altı satırdan hangilerinin birbirine yakın çıkacağını düşün.

```csharp
#:property Optimize=true
#:property PublishAot=false
using System.Diagnostics;
using System.Runtime.CompilerServices;

var r = new Random(1);
int[] karisik = Enumerable.Range(0, 32_768).Select(_ => r.Next(256)).ToArray();   // kendi verin buraya
int[] sirali = karisik.Order().ToArray();
int[] kucuk = karisik.Where(x => x < D.Esik).ToArray(), buyuk = karisik.Where(x => x >= D.Esik).ToArray();
int m = Math.Min(kucuk.Length, buyuk.Length);
int[] donusumlu = Enumerable.Range(0, m).SelectMany(i => new[] { kucuk[i], buyuk[i] })
    .Concat(kucuk.Skip(m)).Concat(buyuk.Skip(m)).ToArray();
int gecis = Math.Max(1, 163_840_000 / karisik.Length);

for (int i = 0; i < 300; i++)   // ısınma
{
    D.Kosullu(karisik); D.Uclu(karisik); D.Maske(karisik);
    if (i % 100 == 0) Thread.Sleep(200);   // arka plandaki derleme yetişsin
}
for (int t = 0; t < 3; t++)
{
    Olc("if,    karışık  ", D.Kosullu, karisik);
    Olc("if,    sıralı   ", D.Kosullu, sirali);
    Olc("if,    dönüşümlü", D.Kosullu, donusumlu);
    Olc("?:,    karışık  ", D.Uclu, karisik);
    Olc("maske, karışık  ", D.Maske, karisik);
    Olc("maske, sıralı   ", D.Maske, sirali);
}

void Olc(string ad, Func<int[], long> f, int[] v)
{
    long bas = Stopwatch.GetTimestamp(), toplam = 0;
    for (int i = 0; i < gecis; i++) toplam += f(v);
    double ms = Stopwatch.GetElapsedTime(bas).TotalMilliseconds;
    Console.WriteLine($"{ad} {ms,6:0} ms {ms * 1e6 / ((double)v.Length * gecis),6:0.00} ns/öğe  toplam {toplam}");
}

static class D
{
    public const int Esik = 128;

    [MethodImpl(MethodImplOptions.NoInlining)]
    public static long Kosullu(int[] a)
    { long t = 0; for (int i = 0; i < a.Length; i++) if (a[i] >= Esik) t += a[i]; return t; }

    [MethodImpl(MethodImplOptions.NoInlining)]
    public static long Uclu(int[] a)
    { long t = 0; for (int i = 0; i < a.Length; i++) t += a[i] >= Esik ? a[i] : 0; return t; }

    [MethodImpl(MethodImplOptions.NoInlining)]
    public static long Maske(int[] a)
    { long t = 0; for (int i = 0; i < a.Length; i++) { int x = a[i]; t += x & ~((x - Esik) >> 31); } return t; }
}
```

Bizde `if` karışık dizide sıralının 5 ile 10 katı sürdü, dönüşümlü dizi sıralının yanında kaldı. Makine başka işle doluyken süreler buradakilerin iki katını da geçti; sayıların kendisine değil oranlarına bak. `Optimize=true` satırını silme, onsuz derleyici iyileştirme yapmaz ve bütün satırlar uzar.

Merak edersen dallanmanın yerinde durduğunu üretilen makine kodunda da görebilirsin. PowerShell'de `$env:DOTNET_JitDisasm='Kosullu Uclu Maske'` yazıp programı yeniden çalıştır, her metodun `(Tier1)` bölümünde 128 ile karşılaştıran `cmp` satırını ara. İlk ikisinde altında bir `jl` ya da `jge` atlaması durur, maskede 128'le karşılaştırma hiç yoktur. Ayar, o PowerShell penceresini kapatınca kalkar.

Kendi işinden, bellekteki bir listeyi yalnız okuyan bir süzgeç seç. Listedeki sırayla her öğe için koşulun cevabını yaz, evet için 1, hayır için 0: `File.WriteAllLines("cevaplar.txt", liste.Select(x => kosul(x) ? "1" : "0"))`. İşlemci alanın değerini değil bu cevapları kestirmeye çalıştığı için koşulun eşikle karşılaştırma olması gerekmez. Bu satırı canlı servise değil, aynı listeyi yükleyen bir teste ya da konsol programına koy; dosya onun çalışma klasörüne düşer. Oradan alıp `siralama.cs`'yi çalıştıracağın klasöre taşı, `karisik`'i `File.ReadLines("cevaplar.txt").Select(int.Parse).ToArray()` ile doldur, `Esik`'i 1 yap. "karışık" satırları artık listenin kendi sırasını ölçer.

Koşul `&&` ile bağlı iki parçaysa her parça ayrı yanılabilir, onları ayrı koşularda dene. Birincinin cevabını bütün öğeler için yaz, ikincininkini yalnız birincisi tutan öğeler için; ikinci parça ancak o öğelerde sorulur.

Dosyada 30 binden az cevap varsa başka günlerin ya da isteklerin listelerini uç uca ekleyip oraya çıkar, aynı listeyi çoğaltma. İşlemci yinelenen kısa bir diziyi ezberler: karışık dizide `if` 2.048 öğede 0,86, 8.192'de 1,48, 32.768'de 3,36 ns sürdü (üç süreç, ortanca). Serviste her seferinde yeni gelen kısa listeyi ezberleyemez.

"if, karışık" satırından "if, sıralı" satırını çıkar; yanlış tahminler koşulun her soruluşuna kabaca bu kadar ekliyor. Farkı, koşulun serviste bir seferde kaç kez sorulduğuyla çarp. `&&`'in ikinci parçasında bu sayı listenin boyu kadar değil, birincisi tutan öğeler kadardır. Fark 3 ns, soruluş 50.000 ise 0,15 ms eder. Çıkan süre istekte hissedilmiyorsa süzgece dokunmazsın. Hissediliyorsa, `if`'in içindeki iş ucuzsa ve programda maske `if`'ten kısa sürdüyse maskeyi kendi kodunda, servisin .NET sürümüyle denersin; biz yalnız .NET 10'u ölçtük. Yarım saatin çoğu veriyi hazırlamaya gider.

Eşikle karşılaştırma olmayan bir koşulda maskeyi `x & -(tur == 3 ? 1 : 0)` diye kurabilirsin: koşul tutunca −1, yani bütün bitleri 1 olan sayı, tutmayınca 0 çıkar. .NET 10 burada atlama üretmedi, karşılaştırmanın sonucunu doğrudan sayı olarak aldı. Koşulun iki parçasını tek maskeye sığdırınca atlama geri geldi; her parçaya kendi maskesini kurmak onu yine kaldırdı: `x & -(tur == 3 ? 1 : 0) & -(x >= 128 ? 1 : 0)`. O zaman ikinci parça da her öğede çalışır. Birincisi ikincisini koruyorsa, `x != null` gibi, `if` kalır.

Buraya kadar her şey tek çekirdekte oldu. 531 ms'lik döngüyü sekiz çekirdeğe bölersen sekiz kat hızlanıp 66 ms'ye iner mi?

## Kaynakça

- dotnet/runtime (2026). *ifconversion.cpp*, release/10.0. Dallanmayı kaldıran dönüşümün döngü içinde atlanması ve gerekçesi. Erişim: 24 Aralık 2026. [Bağlantı](https://github.com/dotnet/runtime/blob/release/10.0/src/coreclr/jit/ifconversion.cpp).
- Fog, A. (2026). *The Microarchitecture of Intel, AMD, and VIA CPUs*. Bölüm 12.4, Ice Lake ve Tiger Lake'te yanlış tahminin ölçülen bedeli. Güncelleme: 23 Mayıs 2026. [PDF](https://www.agner.org/optimize/microarchitecture.pdf).
- GCC. *Options That Control Optimization*, `-fif-conversion`. `-O1` ve üstünde açıktır; belge dönüşümün deneneceğini söyler, yapılacağını garanti etmez. Erişim: 24 Aralık 2026. [Bağlantı](https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html).
- Kocher, P. ve ark. (2019). *Spectre Attacks: Exploiting Speculative Execution*. IEEE S&P 2019, s. 1-19. Tahmini çalıştırmanın anlatımı girişte; oradaki örnekte koşul, bellekten gelecek bir değeri bekliyor. [DOI](https://doi.org/10.1109/SP.2019.00002).
- Yeh, T.-Y. & Patt, Y. N. (1992). *Alternative Implementations of Two-Level Adaptive Branch Prediction*. ISCA '92, s. 124-134. [DOI](https://doi.org/10.1145/139669.139709).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 iş parçacığı), Windows 11 Enterprise (26200), .NET SDK 10.0.402, çalışma zamanı 10.0.13, x64, Release. Üç süreç, seçenek başına sırayla dönen 40 tur, tur başına yaklaşık 30 ms; değerler üç ortancanın ortancası. İşlemci yükü %1 ile %54 arasında oynadı, ortalaması %27. En küçük sürelerde karışık ile sıralının oranı 8,9-9,0 çıktı. Sıralamanın 37 nanosaniyesi `Array.Sort` ile, 32.768 öğede. Dizi boyunu değiştiren deneme de aynı düzenle, üç süreçte 40 tur koştu. `Math.Pow` denemesi ayrı bir programla, tek süreçte 531 tur koştu, yükü kaydedilmedi; orada tek toplamalı karışık döngü 4,61 ns sürdü. Aynı programda 512 öğelik karışık bir dizi yinelenince öğe başına 0,80, 512 ayrı dizi sırayla okununca 5,04 ns ölçüldü. Okurun programı beş kez koştu, en az biri dolu makinede; cevapları dosyadan okuyan biçimi uydurma cevaplarla iki kez denendi. `-(koşul ? 1 : 0)` ile kurulan maske ayrı bir programda, bir eşik, bir eşitlik ve ikisi birlikte denendi; tek koşulda ve her parçaya ayrı maske kurulduğunda koşul için atlama üretilmedi, iki parça `&&` ya da `&` ile tek maskede birleşince üretildi. 5.000 geçişlik ve tek geçişlik süreler, öğe başına sürelerin çarpımıdır. Yanlış tahminler donanım sayacıyla sayılmadı. Puanlar, servisler ve sipariş ekranı kurgudur.
