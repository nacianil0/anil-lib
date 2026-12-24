---
article_id: article_7e8d9083-1f91-435f-9c2e-790dcf8f1efb
title: "Yükü Dağıtmak İçin Bütün Kuyrukları Bilmek Gerekir mi?"
slug: yuku-dagitmak-icin-butun-kuyruklari-bilmek-gerekir-mi
category: yuk-ve-kuyruk
level: intermediate
reading_order: 18
summary: "Bin boş sunucuya bin istek dağıtılacak ve kod incelemesinde iki seçenek bekliyor. En yüklü sunucuda kaç istek birikeceğini kodu çalıştırmadan söyleyeceksin; sonra aynı seçim, sunucuların yükünü ortak bir tablodan okuyan bir dağıtıcı için yeniden sorulacak."
tags:
  - performans
  - yuk-dengeleme
  - kuyruk
  - olasilik
content_hash: sha256:c5c6f36552927924b83031e0e95dd64ccf158e047eca7527c1b3628625f9d2a3
classification_version: 1
classification_batch: 7
---
## İncelemede bekleyen iki seçenek

Servisi bin özdeş sunucuya çıkardınız, hepsi şu anda boş. Gelen isteğin hangisine gideceği bir kod incelemesinde bekliyor. Kodu birbirinden habersiz yüzlerce web uygulaması kullanacak; aralarında ortak bir sıra tutmuyorlar.

```csharp
int A() => Random.Shared.Next(1000);

int B()
{
    int s = Random.Shared.Next(1000), j = Random.Shared.Next(999);
    if (j >= s) j++;                    // ikinci aday hep farklı
    return Sor(j) < Sor(s) ? j : s;     // Sor: sunucunun o anda taşıdığı istek sayısı
}
```

A sunucuyu rastgele seçiyor. B rastgele iki aday seçiyor, ikisine de kaç istek taşıdığını soruyor ve isteği daha boş olana veriyor. Karşılaştırmak için yapay bir an kur: 1.000 eşit istek art arda geliyor, bir istek yerleşmeden sıradakinin yeri seçilmiyor, sonuncusu yerleşene kadar da hiçbiri bitmiyor. İki seçenekte de sunucu başına ortalama bir istek düşüyor.

Biri kodun altına "Neden bin sunucunun hepsine sormuyoruz?" yazmış. Ona ne diyeceğin iki sayıya bağlı: en yüklü sunucuda A ile kaç istek birikir, B ile kaç?

Ortalama iki seçenekte de aynı; soru, en kalabalık sunucunun ondan ne kadar uzağa düştüğü. B her istekte iki soru fazladan soruyor ve bin sunucunun 998'ini yine görmüyor. O iki sorunun masrafına değip değmediğini de bu iki sayı söyleyecek.

## Bin istek yerleşince

En yüklü sunucu A'da ortalama 5,5, B'de 3 istek taşır. Düzeni 2.000 kez benzettik; B, koşuların 1.990'ında tam 3'te kaldı, kalan onunda 4'e çıktı.

A'dan başla. Ortalamanın bir istek olması, her sunucuya bir istek düşeceği anlamına gelmiyor. Tek bir sunucuyu izle: her istek onu 0,999 olasılıkla ıskalar. Yirmi servisli sayfada 0,99'u yirmi kez kendisiyle çarpmıştık; burada 0,999'u bin kez çarparsın ve 0,37 bulursun. Bin sunucunun 368'i, yani %37'si boş kalır; istekler öteki 632'sine biner. Orada da üst üste düşerler: ortalama 264 sunucu en az iki, 80'i en az üç, 19'u en az dört istek taşır. Beş ve üstünü 3,7, altı ve üstünü 0,6 sunucu taşıdığı için en yüklüsü çoğu koşuda 5'te ya da 6'da kalır.

B'nin ilk basamakları A'nınkine benzer, sonra yığın birden tükenir. Dördüncü isteğe bak. Bir sunucunun onu alabilmesi için iki adayın da en az üç istek taşıması gerekir; biri daha boş olsa istek oraya giderdi. Dağıtım bittiğinde bile sunucuların yalnız binde 9'u bu durumdadır. İki adayın birden bu azınlıktan çıkma olasılığı 0,009 × 0,009, yani yüz binde 8 eder. Bin isteğin hepsi bu olasılıkla karşılaşsa 0,08 sunucu çıkardı. Oysa ilk istekler gelirken üç istek taşıyan sunucu hiç yok, pay binde 9'u ancak sonda buluyor. Gerçek sayı bu yüzden daha da küçük, 0,006. A'da aynı basamağa çıkmak için tek adayın üç taşıması yetiyor; son istekte bunun olasılığı %8.

![Ortada istek sayısı, iki yanda 1.000 sunucudan kaçının en az o kadar istek taşıdığı. A, rastgele: 1 için 632, 2 için 264, 3 için 80, 4 için 19, 5 için 3,7, 6 için 0,6. B, iki aday: 762, 229, 9 ve 0,006; daha yukarısı boş.](assets/iki-yigin.svg "Şekil 1 — Aynı bin istek, iki yığın")

Şekil 1'de sağdaki her basamağın payı, en çok altındaki basamağın payının karesi kadar olabilir. Sunucu ve istek sayısını bir milyona çıkarırsan paylar yerinde kalır, çünkü sunucu başına yine bir istek düşer. B'de en az dört istek taşıyanların payı milyonda 6'dır; bir milyon sunucuda 6 sunucu eder, bir kez daha karesi alınınca beşinci basamağa çıkan kalmaz. Benzetimde en yüklü sunucu yirmi koşunun hepsinde 4 istek taşıdı. A'da hesap 8,8 veriyor.

İkinci adayın bu etkisine **iki seçeneğin gücü** (the power of two choices) denir. İspatı da var: sunucu ve istek sayısı birlikte büyürken en yüksek yük, güncel sayaçlı iki adayda çok büyük olasılıkla rastgeledekinden çok daha yavaş büyür (Azar vd., 1994).

## İstekler gelip giderken

Gerçek serviste istekler yerleşip beklemez; gelir, işlenir ve gider. Şimdi 100 sunucu al. Her biri aynı anda tek iş yapıyor, gelen istek sunucunun kendi sırasına giriyor. Bir iş ortalama 10 ms, kimi kısa kimi uzun; istekler düzensiz aralıklarla geliyor ve sunucular %90 dolu.

A'da her sunucu kendi sırasıyla kalır ve tek sunucunun bekleme eğrisi burada da geçerlidir: 10 / (1 − 0,9) = 100 ms. İstek, yanındaki sunucu boş dursa da kendi sırasını bekler. B'nin ortalaması ise 26 ms. İki hesabı aynı biçimde yazınca farkın nereden geldiği görünüyor:

```text
rastgele    10 × (1 + 0,9  + 0,9² + 0,9³  + 0,9⁴  + …) = 100 ms
iki aday    10 × (1 + 0,9² + 0,9⁶ + 0,9¹⁴ + 0,9³⁰ + …) =  26 ms
```

Parantezdeki terimler sırayla, gelen isteğin önünde en az sıfır, bir, iki, üç iş bulma olasılığı; bulduğu her iş ona ortalama 10 ms ekler. Rastgele dağıtımda önünde en az bir iş bulma olasılığı 0,9'dur. İki adayda ikisinin birden dolu olması gerekir, bu da 0,9² eder. Sonraki basamaklarda da iki adayın birden o kadar yüklü olması aranır, kare buradan gelir. Gelen iş sunucuların bitirebileceğinin 0,9'u olduğu için her terim, bir öncekinin karesinin ayrıca 0,9² katıdır. Kare üssü ikiye katlar, 0,9² ona iki ekler: 2, 6, 14, 30. Terimler bu yüzden çabucak biter (Mitzenmacher, 2001). Doluluğu 0,8 yaparsan 50 ve 19,5 ms bulursun. İkinci satır çok sayıda sunucu için geçerlidir; 100 sunuculu benzetimimiz rastgelede 99, iki adayda 26 ms verdi.

Bin istekli düzende B için A'nın yarısını söylediysen sonuca yaklaşmıştın. Ama kazancı sorulan sunucu sayısı belirleseydi üçüncü aday da benzerini getirirdi; 26'yı ancak 20'ye indiriyor.

İncelemedeki yorumun cevabı da burada. Her istekte sunucuların hepsine sorup en boşa gidersen ortalama 11 ms olur ve bunun 10'u işin kendisidir. Güncel bilginin tamamı iki adaydan iyidir. Karşılığında saniyede 9.000 istek gelen bu düzende B'nin 18.000 sorusu 900.000'e çıkar.

Fark bu kadar büyük, çünkü sunucu aynı anda tek iş yapıyor. Her sunucu on altı işi yan yana yürütüyorsa uzun bir iş arkasındakileri durdurmaz: aynı %90 dolulukta rastgele dağıtım 14, iki aday 10 ms verir. Böyle bir serviste A'da kalabilirsin.

## Sayaçların yazıldığı tablo

Yorumun sahibi soru sayısını düşüren bir öneriyle dönüyor. Sunucular taşıdıkları istek sayısını ortak bir tabloya yazacak, hepsi aynı anda ve 50 ms'de bir. Dağıtan uygulama sunuculara soru sormayacak, tabloyu okuyacak; tek okumada yüz sunucunun yüzünü de görecek.

Düzen aynı: 100 sunucu, %90 doluluk, ortalama 10 ms'lik işler, birbirinden habersiz uygulamalar. Gönderdiği isteği tabloya ekleyen yok; bir satır, sunucusu yeniden yazana kadar aynı sayıyı gösteriyor. Eşit görünen sunucular arasında seçim rastgele. Sayaçlar her an güncelken ortalama yanıt rastgelede 99, iki adayda 26, en boşa gidende 11 ms'ydi. Bu tabloyla üç sayı ne olur, en kısa yanıtı hangi kural verir?

Rastgele dağıtan tabloya bakmadığı için 99'da kalır. Ötekiler için 50 ms, beş iş süresi demek. Tablo bu sürede boşla doluyu hâlâ ayırıyorsa sıra değişmez, yalnız sayılar büyür. İki kural da aynı eski sayıları okuduğu için birbirine yaklaşabilir de.

Beş koşunun ortancasında iki aday 40, rastgele 99, en boşa giden 119 ms verdi. Tablonun tamamını okuyan kural, tabloya hiç bakmayanın gerisine düştü.

Saniyede 9.000 istek gelirken 50 ms'ye 450 istek düşer. Benzetimde tablo yenilendiğinde 18 dolayında sunucu boş görünüyordu ve sonraki yenilemeye kadar bütün istekler onlara gitti: sunucu başına 25 istek, 250 ms'lik iş. O sırada kalan 82 sunucu sırasını eritti, bir bölümü boşaldı; sonraki tabloda kalabalık onlara yöneldi. Sayılar yazıldıkları anda doğruydu, ama yüzlerce uygulama aynı sayıya bakıp aynı yere gitti ve gittiklerini kimse görmedi. Buna **bayat bilgi ve sürü davranışı** (stale information, herd behavior) denir.

İki adayda bu kalabalık toplanamaz. Yüz sunucudan biri isteklerin ancak %2'sinde aday olur; 450 istekte ortalama 9 eder. Tabloda ne kadar boş görünürse görünsün, payına ortalamada bundan fazlası düşmez. Sunucu aynı 50 ms'de 5 iş bitirir. Geriye kalan 4 dolayında iş sonraki tabloda görünür ve istekler başka sunuculara döner.

![Yatay eksen tablonun kaç ms'de bir yenilendiği (1-1.000), dikey eksen ortalama yanıt (10-1.000 ms); ikisi de logaritmik. Rastgele, 100 ms dolayında düz çizgi. En boşa giden en altta başlar, 5 ms dolayında iki adayı, 50 ms'den önce rastgeleyi geçer, 200 ms'den sonra 1.000'i aşar. İki aday yavaş yükselir, 360 ms dolayında rastgeleyi geçer.](assets/tablo-eskidikce.svg "Şekil 2 — Tablo seyrek yenilendikçe üç kural")

Şekil 2'de önde giden kural iki kez değişiyor. Tablo 5 ms'den sık yenileniyorsa en boşa giden önde, sonra 360 ms dolayına kadar iki aday. Daha seyrek yenilemede iki adayın geriye bıraktığı iş de büyüyor: 360 ms boyunca boş görünen bir sunucu ortalamada 65'e kadar istek alıyor, 36'sını bitiriyor ve sırasında 29'a yakın iş birikebiliyor. Rastgele dağıtan tabloya bakmadığı için bundan etkilenmiyor ve öne geçiyor.

Denediğimiz öteki düzenlerde de önde giden bu sırayla değişti, ama eşikler oynadı. %80 dolulukta ikincisi 184 ms'ye indi. En büyük fark, her sunucu on altı işi yan yana yürütünce çıktı: 5 ms'lik tablo bile en boşa gideni 132 ms'ye çıkardı, iki aday 11, rastgele 14 ms'de kaldı. Aynı dolulukta bu sunuculara on altı kat istek gelir, 5 ms'de 45 yerine 720. Tablodaki en küçük sayı ise üç dolayında sunucudadır ve isteklerin hepsi onlara gider. İki aday da rastgeleye 26 ms dolayında yenildi. Bu yüzden 5 ile 360'ı kendi servisine taşıma; oradaki eşiği sondaki programla bulabilirsin.

## Kaç kopya dağıtıyor?

Tabloyu yanıltıcı yapan, gönderilen isteğin tabloda görünmemesiydi. Bütün istekler tek bir vekil sunucudan, yani isteği karşılayıp arkadakilerden birine ileten YARP ya da nginx gibi bir programdan geçiyorsa bu eksik kapanır: vekil gönderdiği isteği kendi tablosuna hemen ekler. Benzetimde sunucular sayaçlarını saniyede bir yenilerken bile en boşa giden 44, iki aday 49 ms verdi (üç koşunun ortancası). Eklemeden, en boşa giden 10 saniyeyi aşıyordu.

İşler birbirine eşitse tek vekile sayaç da gerekmez. İstekleri sunuculara sırayla dağıtmak 10,1 ms verir, güncel sayaçlı iki aday 17,8. İşlerin %99'u 5, %1'i 505 ms sürüyorsa sıra 1.120 ms'ye çıkar, çünkü sırası gelen istek uzun işin arkasına da gönderilir; en boşa giden 15 ms'de kalır.

Vekil birkaç kopya çalışıyorsa her kopya yalnız kendi gönderdiklerini görür. YARP 2.3.0 böyle sayıyor. Politika yazmazsan `PowerOfTwoChoices`, yani B çalışır. `LeastRequests` en boşu arar, ama eşitlikte listenin önündeki sunucuda kalır. Tek kopyada bunun zararı yok. On kopyada her birinin sayacında birçok sunucu boş görünür ve kopyalar listenin başındaki aynı sunuculara yönelir.

YARP'ı çalıştırmadık, kurallarını kodundan okuyup benzettik. On kopya ve aynı yüz sunucuyla `LeastRequests` 87, iki aday 42 ms verdi; `LeastRequests` eşitliği rastgele bozsaydı 36 verirdi. İki üç kopyada bu hâliyle de öndeydi. Kopya çoksa varsayılana dokunma.

## Kaydı tutan sunucu

Üç kural da bir işin her sunucuda aynı sürdüğünü varsayıyor. Sunucular müşterinin fiyat listesini kendi belleğinde tutuyorsa öyle olmaz. Liste bellekteyse iş 10, değilse 60 ms sürsün; her sunucuya saniyede 80 istek gelsin ve sunucu yine tek tek çalışsın. Listeyi bellekte bulma oranı, yani isabet %99 iken ortalama iş 0,99 × 10 + 0,01 × 60 = 10,5 ms, doluluk 80 × 10,5 ms = %84 olur. İstekleri yalnız yüke bakarak dağıtırsan aynı müşteri bütün sunucuları dolaşır, her sunucu herkesin listesini tutmaya çalışır. İsabet %95'e inerse ortalama iş 12,5 ms'ye, doluluk %100'e çıkar. Yükü daha dengeli dağıtmak bunu düzeltmez, isabeti yükselten bir dağıtım düzeltebilir.

Onun yolu aynı müşteriyi hep aynı sunucuya göndermektir; adı **yakınlık** (affinity). nginx'te `hash … consistent` bunu yapar ve sunucu eklendiğinde anahtarların yalnız az bir bölümünün yerini değiştirir. Bedeli, kuralın kuyruklara bakmamasıdır: en çok istek gönderen müşteri bir sunucuyu tek başına doldurabilir. Seçmeden önce aynı çarpmayı iki kez yap. Yakınlık için en yüklü sunucunun istek sayısını, yüke göre dağıtım için düşecek isabeti koy. Doluluğu belirgin biçimde düşük olanı al; yakın çıkıyorlarsa yüke göre dağıt, çünkü aynı dolulukta sıralara bakan kural daha az bekletir.

## Kendi yükünle

Aşağıdaki program, uydurma yükle ya da kendi günlüğünle üç kuralı karşılaştırır. .NET 10 SDK ile, boş bir klasörde `yuk.cs` adıyla kaydet. İlk üç adım yarım saat tutar; sonrası, günlüğünü iki sütuna indirmenin ne kadar süreceğine bağlı.

```csharp
// dotnet run yuk.cs                        uydurma yük: 100 sunucu, %90 doluluk, ortalama 10 ms iş
// dotnet run yuk.cs -- istekler.csv 20 8   kendi günlüğün: 20 sunucu, her biri aynı anda 8 iş yapıyor
using System.Globalization;

const double doluluk = 0.9, isMs = 10;
int sunucu = args.Length > 1 ? int.Parse(args[1]) : 100;
int isci = args.Length > 2 ? int.Parse(args[2]) : 1;
var istekler = args.Length > 0 ? Oku(args[0]) : Uret(1_000_000);
double birim = args.Length > 0 ? istekler.Average(x => x.Is) : isMs;
double olculen = istekler.Sum(x => x.Is) / ((istekler[^1].Gelis - istekler[0].Gelis) * sunucu * isci);

Console.WriteLine($"{istekler.Length:N0} istek, {sunucu} sunucu, doluluk {olculen:P0}; ortalama yanıt süresi (ms)");
Console.WriteLine($"{"yenileme",14}{"rastgele",12}{"iki aday",12}{"en boşu",12}");
foreach (double kat in new[] { 0, 0.1, 0.5, 1, 5, 20, 100 }) // tablo kaç iş süresinde bir yenileniyor
    Console.WriteLine($"{kat * birim,11:N0} ms{Kos(1, kat * birim),12:N1}{Kos(2, kat * birim),12:N1}{Kos(sunucu, kat * birim),12:N1}");

// aday: 1 rastgele, 2 iki aday, daha çoğu tablonun tamamı
double Kos(int aday, double yenileme)
{
    var r = new Random(18);
    var gercek = new int[sunucu];                          // sunucunun taşıdığı istek
    var tablo = yenileme == 0 ? gercek : new int[sunucu];  // dağıtanın gördüğü
    var bosalir = new double[sunucu, isci];                // her işçi ne zaman boşalacak
    var bitisler = new PriorityQueue<int, double>();
    double sonraki = yenileme, toplam = 0;
    int isinma = istekler.Length / 10;                     // ilk %10 sayılmıyor
    for (int n = 0; n < istekler.Length; n++)
    {
        var (gelis, sure) = istekler[n];
        while (yenileme > 0 && sonraki <= gelis) { Bitir(sonraki); gercek.CopyTo(tablo, 0); sonraki += yenileme; }
        Bitir(gelis);
        int s = r.Next(sunucu);
        if (aday == 2) { int j = r.Next(sunucu - 1); if (j >= s) j++; if (tablo[j] < tablo[s]) s = j; }
        else if (aday > 2)
        {
            int esit = 1; s = 0;                           // eşitler arasından rastgele biri
            for (int j = 1; j < sunucu; j++)
                if (tablo[j] < tablo[s]) { s = j; esit = 1; }
                else if (tablo[j] == tablo[s] && r.Next(++esit) == 0) s = j;
        }
        gercek[s]++;
        int i = 0;                                         // sunucuda ilk boşalacak işçi
        for (int k = 1; k < isci; k++) if (bosalir[s, k] < bosalir[s, i]) i = k;
        bosalir[s, i] = Math.Max(bosalir[s, i], gelis) + sure;
        bitisler.Enqueue(s, bosalir[s, i]);
        if (n >= isinma) toplam += bosalir[s, i] - gelis;
    }
    return toplam / (istekler.Length - isinma);

    void Bitir(double an) { while (bitisler.TryPeek(out int s, out double b) && b <= an) { bitisler.Dequeue(); gercek[s]--; } }
}

(double Gelis, double Is)[] Uret(int adet)
{
    var r = new Random(1); double t = 0;
    double Rastgele(double ortalama) => -ortalama * Math.Log(1 - r.NextDouble());
    return [.. Enumerable.Range(0, adet).Select(_ => (t += Rastgele(isMs / (doluluk * sunucu * isci)), Rastgele(isMs)))];
}

// Her satır "geliş_ms;iş_ms", ondalık ayırıcı nokta, başlık satırı yok
(double Gelis, double Is)[] Oku(string dosya) => [.. File.ReadLines(dosya).Select(x => x.Split(';'))
    .Select(p => (double.Parse(p[0], CultureInfo.InvariantCulture), double.Parse(p[1], CultureInfo.InvariantCulture)))
    .OrderBy(x => x.Item1)];
```

1. Programı olduğu gibi, `dotnet run yuk.cs` ile çalıştır. Rastgele sayılar aynı tohumdan üretildiği için 200 ms satırında 99,8, 70,5 ve 608,6 görmelisin.
2. `doluluk`u 0,7 yap. Çalıştırmadan önce ilk satırın iki sayısını elle bul: rastgele için 10 / (1 − 0,7), iki aday için 10 × (1 + 0,7² + 0,7⁶ + 0,7¹⁴). Program ilk satırda 33,4 ve 16,1 verecek. Rastgele de bu kez 200 ms satırında iki adayın önüne geçecek; kendi yanıtı üçte birine indiği için onu geçmek daha zor.
3. `doluluk`u 0,9'a geri al ve `gercek[s]++;` satırının altına `if (yenileme > 0) tablo[s]++;` ekle. Dağıtan artık kendi gönderdiğini tabloda görüyor. Son satır 99,8, 49,5 ve 44,5 olur.
4. Eklediğin satırı çıkar. Kendi günlüğünden, satırları `1520.5;37.2` gibi `geliş_ms;iş_ms` olan bir dosya hazırla. İlk sayı isteğin, günlükteki ilk istekten kaç ms sonra geldiği; günlük bitiş anını yazıyorsa süreyi ondan çıkar. İkincisi işin sırada beklemeden sürdüğü süre; günlükte yalnız toplam süre varsa beklemenin az olduğu sakin bir saati al. Programa sunucu sayısını ve bir sunucunun aynı anda yürütebildiği iş sayısını ver. İşin çoğu işlemcide geçiyorsa bu, çekirdek sayısıdır; çoğu veritabanını bekleyerek geçiyorsa bekleyenleri sınırlayan sayıdır, örneğin bağlantı havuzunun boyu.
5. Programın yazdığı doluluk sakin saatte düşük çıkar. `Oku` içinde geliş anını 2'ye bölersen aynı istekler iki kat hızlı gelir; yoğun saatindeki doluluğa böyle yaklaş, %100'ün altında kal.
6. Kendi sayacının satırını bul. Tek vekil gönderdiklerini ve bitenleri kendisi sayıyorsa bu 0 ms satırıdır. Yükü her istekte sunuculara sorarak öğreniyorsan da bu satıra bak, ama kararı ilk iki sütun arasında ver; en boşu sütunu orada her istekte bütün sunuculara sormak demektir. Sayı bir izleme tablosundan geliyorsa tablonun yenilenme ayarına bak; o aralık satırlarda yoksa `foreach` listesine, iş süresinin katı olarak ekle. Sonra bugünkü kuralının o satırdaki sayısını satırın en küçüğüyle karşılaştır. Bugün sırayla dağıtıyorsan önce `int s = r.Next(sunucu);` satırını `int s = aday == 1 ? n % sunucu : r.Next(sunucu);` yap; ilk sütun artık sırayla dağıtmayı gösterir. Fark ortalama işinin yarısından azsa değiştirmek için bir neden görünmüyor, çoksa satırın en iyisine geç. Yarım işi biz seçtik: on altı işli sunucularda güncel sayaçla rastgelenin 4 ms'lik farkı bunun altında kalır, 5 ms'lik tabloda en boşa gidenin 121 ms'lik farkı üstünde. Birkaç kopyalı vekili bu program kurmuyor; ona en yakın deneme yukarıdaki on kopyalı düzen.

Bu karşılaştırmaların hepsinde gelen iş, sunucuların bitirebileceğinden azdı. Diyelim kuralını seçtin, dağıtım dengeli. Yük kapasiteyi beş dakikalığına aşarsa, altıncı dakikada her şey eskisi gibi olur mu?

## Kaynakça

- Azar, Y., Broder, A. Z., Karlin, A. R. & Upfal, E. (1994). *Balanced allocations (extended abstract)*. STOC '94, s. 593-602. [doi:10.1145/195058.195412](https://doi.org/10.1145/195058.195412). Okunan: yazarın sitesindeki tam sürüm, Teorem 1.
- Mitzenmacher, M. (2001). *The power of two choices in randomized load balancing*. IEEE Transactions on Parallel and Distributed Systems 12(10), s. 1094-1104. [doi:10.1109/71.963420](https://doi.org/10.1109/71.963420).
- Mitzenmacher, M. (2000). *How useful is old information?* IEEE Transactions on Parallel and Distributed Systems 11(1), s. 6-20. [doi:10.1109/71.824633](https://doi.org/10.1109/71.824633). S. 11, Şekil 2: 100 sunucu ve %90 dolulukta bu üç kuraldan önde gideni orada da iki kez değişiyor, iki aday rastgeleye 36 iş süresi dolayında yeniliyor.
- Microsoft (2025). *YARP Load Balancing*. 6 Şubat 2025. [Bağlantı](https://learn.microsoft.com/aspnet/core/fundamentals/servers/yarp/load-balancing). Kuralların kodu: [YARP 2.3.0](https://github.com/dotnet/yarp/tree/v2.3.0).
- nginx. *Module ngx_http_upstream_module*. [Bağlantı](https://nginx.org/en/docs/http/ngx_http_upstream_module.html). Okunma: 24 Aralık 2026.
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Süre ölçümü yok; hepsi tohumu sabit benzetim, makinenin yükü sonucu değiştirmez. Intel Core i7-11800H, Windows 11 (26200), .NET SDK 10.0.402 (çalışma zamanı 10.0.13), Python 3.14.7. Bin istekli düzen 2.000, bir milyonluk 20 koşu. Gelip giden istekler ve on kopyalı vekil beşer koşunun ortancası, koşu başına 600.000 istek; işlerin %1'i uzun olunca 3 milyon (`python -X utf8 hesap.py`). Kendi gönderdiğini ekleyen tek vekil, iki üç kopya ve on altı işli sunucuların güncel sayaçlı sonucu üçer koşu, en az 400.000 istek (`dotnet run karsi.cs`). On altı işli sunucuların tablolu sonuçları ve son bölümün sayıları bir milyon istekli tek koşu (`dotnet run yuk.cs`). Boş ya da en küçük görünen sunucu sayısı tek koşudaki yenilemelerin ortancası. Her koşunun ilk %10'u sayılmadı.
