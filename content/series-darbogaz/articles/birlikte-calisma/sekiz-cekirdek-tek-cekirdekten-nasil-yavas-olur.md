---
article_id: article_6e8187da-ce50-4223-a832-014cbeed66ed
title: "Sekiz Çekirdek Tek Çekirdekten Nasıl Yavaş Olur?"
slug: sekiz-cekirdek-tek-cekirdekten-nasil-yavas-olur
category: birlikte-calisma
level: intermediate
reading_order: 12
summary: "Sekiz iş parçacığı, sekiz ayrı sayaç; `lock` yok, toplam iş aynı. Tek iş parçacığı sekiz milyon artırımı 43 milisaniyede bitiriyor. Sekizi birlikte kaç milisaniyede bitirir, yeni sürüm yayında kalsın mı?"
tags:
  - performans
  - is-parcacigi
  - cok-cekirdek
  - dotnet
content_hash: sha256:955ab8cd4dd41e6f80015789a34c9aab73ef4a842f7295b1bfb48fa6e0ce6c7a
classification_version: 1
classification_batch: 6
---
## Sekize bölünen sayım

Geçiş kontrol sisteminin kayıtlarını sayan iş dün gece değişti. Önceden sekiz milyon kaydı tek iş parçacığı sayıyordu. Şimdi sekiz iş parçacığı var; her biri bir milyon kayıt alıyor ve yalnız kendi sayacını artırıyor. Ekip bu sabah yeni sürümün kalıp kalmayacağına karar verecek.

Önce yalnız saymanın süresini görmek istediğin için kaydı okuyup ayıklayan kısmı şimdilik çıkardın; döngüde artırımdan başka iş yok. `lock`, disk, ağ da yok. Sayaçlar sekiz elemanlı bir `long` dizisinde, dizinin ilk elemanı 64'ün katı bir adreste. Canlıda bir izleme ekranı sayaçları arada okuyup sıfırladığından eski sürüm de yenisi de `Interlocked.Increment` ile artırıyor; ölçerken ekran kapalı. Makine x86. Sekiz iş parçacığı sekiz ayrı çekirdekte çalışıyor, onları başlatmak süreye girmiyor.

Tek iş parçacığı sekiz milyon artırımı 43 milisaniyede bitiriyor. Sekizi birlikte kaç milisaniyede bitirir?

43'ün sekizde biri 5,4 eder; bu çıkarsa çekirdekler birbirini hiç etkilemiyor. 5,4 ile 43 arası bölmenin kazandırdığını ama sekiz kat kazandırmadığını, 43 dolayı hiç kazandırmadığını, 43'ün üstü zarar ettirdiğini gösterir. Yalnız bu süreye bakılsa ilk iki durumda yeni sürüm kalır, son ikisinde eskisine dönülürdü.

## Ölçülen süre

115 milisaniye sürüyor, tek iş parçacığının 2,7 katı. Bu bir ortanca; üç ayrı çalıştırmada oran 2,5 ile 2,9 arasında kaldı. (Ölçülen koşular iki milyon artırımlıktı, süreleri dörtle çarptık.)

Çekirdeklerin paylaştığı şey bir önbellek satırı. Sekiz `long` 64 bayt eder. Dizi 64'ün katı bir adreste başladığı için sekiz sayaç tam bir satıra oturuyor. Bir diziyi baştan sona gezerken satır işine yarıyordu, bellekten bir kez gelip on altı `int`'i birden getiriyordu. Orada tek bir çekirdek okuyordu, burada sekiz çekirdek yazıyor.

Her çekirdeğin birkaç çevrimde yanıt veren kendi küçük önbelleği var. Aynı satırın kopyası bunların birkaçında birden durabilir, ama biri değişince ötekiler eskir. Donanım eski değerin okunmasını şöyle önlüyor: yazacak çekirdek önce satırı tek başına alır, öteki çekirdeklerdeki kopyalar geçersiz olur (Drepper, 2007). Kopyaları birbiriyle uyumlu tutan bu düzene **önbellek tutarlılığı** (cache coherence), bir satıra o an yalnız tek çekirdeğin yazabilmesine **satır sahipliği** (line ownership) denir. Sahiplik baytlara bölünmez. Üçüncü çekirdek yalnız üçüncü sayacı artıracak olsa da satırın tamamını alır; öteki yedisi, kendi sayaçları için satırın gelmesini bekler.

Süreyi bununla hesaplayabilirsin. Tek iş parçacığı bir artırıma 43 milisaniyenin sekiz milyonda birini, 5,4 nanosaniyeyi harcıyordu; satır hep ondaydı. Sekizi birlikteyken satır yaklaşık 40 nanosaniyede bir el değiştiriyor ve her sahip, satırı kaptırana kadar ortanca 2,3 artırım yapabiliyor. 40 / 2,3, artırım başına 17 nanosaniye eder; sekiz milyon artırım 140 milisaniye sürer. İki sayı ayrı bir denemeden, 115'i tam tutturması beklenmez. Artırımlar eski sürümde de birbiri ardınca yapılıyordu. Yenisinde de öyle, üstüne bir de satırın yolu eklendi.

![Aynı on altı kutuluk iş üç düzende. Tek iş parçacığı 43 ms sürüyor. Sekiz iş parçacığı tek satırda 115 ms: aynı anda bir çekirdek artırıyor, sonra satır yola çıkıyor ve hepsi bekliyor. Sekiz ayrı satırda sekiz çekirdek birlikte artırıyor ve iş 8 ms sürüyor.](assets/ayni-is-uc-duzen.svg "Şekil 1 — Aynı on altı kutu, üç süre")

Şekil 1'in ortasındaki düzende kutular uzamadı, aralarına yol girdi. Alttaki düzende sayaçları 128 bayt arayla dizip aynı döngüyü yeniden koştuk (64 bayt da ayırmaya yetiyor, ikisi yakın çıktı). Sekiz iş parçacığı bu kez 8 milisaniyede bitirdi. 5,4'e neden inmediğini araştırmadık. `Interlocked.Increment`'in pahalı bir komut olması da yavaşlığı açıklamıyor, üç düzende de aynı komut çalıştı.

Programda kimsenin paylaşmadığı verinin, aynı satıra düştüğü için donanımda paylaşılmasına **yanlış paylaşım** (false sharing) denir (Bolosky ve Scott, 1993). 5,4 milisaniye diyen kodu doğru okudu, ortak değişken gerçekten yok. Atladığı şey, çekirdeklerin veriyi değişken değişken değil, satır satır paylaşması.

## Tek sayılık değişiklik

Kodda tek bir sayı değişsin, dizi 32 bayt ileriden başlasın. Sayaçlar yine yan yana, komut aynı, her iş parçacığı yine kendi çekirdeğinde. 115 milisaniye kaça gider?

Sayaçların birbirine uzaklığı aynı kaldı, süre hiç oynamayabilir. Dizi artık bir yerine iki satıra dokunuyor; bu, beklemeyi ikiye katlıyor da olabilir, ikiye bölüyor da.

Yarıya yakın iner. Satır sınırı dizinin ortasından geçer, dört sayaç bir satırda, dördü ötekinde kalır. İki satırın aynı anda iki ayrı sahibi olabilir ve her birine artırımların yarısı düşer. Kâğıtta süre yarıya iner. Ayrı bir denemenin altmış koşusunda 0,58 katına indi; 115 için bu 67 milisaniye eder. Kalabalık satırın payına bakarak başka kaydırmaları da hesaplayabilirsin. Şekil 2'deki gibi 8 bayt kaydırınca sayaçlar 7 ve 1 diye ayrılır, süre 7/8'e iner; ölçüm de 0,88 verdi.

![Sekiz sayacın iki satıra dağılışı. Dizi satır başından başlayınca 8 + 0, süre 1 kat. 8 bayt ileriden başlayınca 7 + 1, süre 0,88 kat. 32 bayt ileriden başlayınca 4 + 4, süre 0,58 kat.](assets/sayaclar-iki-satirda.svg "Şekil 2 — Aynı dizi, üç başlangıç")

`new long[8]` yazdığında başlangıcı sen seçmiyorsun; dizi, satırın sekiz gözünden herhangi birinde başlayabilir. Aynı program bir çalıştırmada tek satıra, ötekinde ikiye düşebilir ve süre ortada bir neden yokken oynuyor gibi görünür.

## Sayımın yeni hâli

Diziyi kaydırmakla uğraşma. Her iş parçacığı toplamını yerel bir değişkende tutsun, diziye sonda bir kez yazsın.

```csharp
Parallel.For(0, 8, no =>
{
    long yerel = 0;
    foreach (var kayit in Pay(no))      // bu paya düşen bir milyon kayıt
        if (Sayilir(kayit)) yerel++;
    Interlocked.Add(ref sayac[no], yerel);   // bir milyon yazma yerine bir
});
```

Ekran ara değer istiyorsa her 1.000 kayıtta bir ekle, yazma sayısı binde bire iner. Karşılığında ekran en çok 8.000 kayıt geriden gelir, süreç çökerse birikmiş pay da kaybolur.

Her artırım anında görünmek zorundaysa sayaçları ayrı satırlara koyarsın. .NET 10 kendi kodunda bu aralığı x64'te 64, ARM64'te 128 bayt alıyor; 128 ikisine de yeter. Sayaç gerçekten tekse, yani bütün iş parçacıkları aynı toplamı artırıyorsa, çevresine boşluk koymak onu ayırmaz. O zaman sayacı parçalara böler, okurken toplarsın.

## Artırımdan başka iş de varsa

Şimdi çıkardığın kısmı geri koy; her iş parçacığı kaydı okuyup ayıkladığı için 150 nanosaniyede bir artırsın. Sayaçlar ayrı satırlardaysa her 150 nanosaniyede sekiz artırım biter. Tek satırdalarsa satır, sahibi sıradaki kaydı okurken başka çekirdeğe gider; her gelişinde tek artırım yapılır. Sekiz artırım 8 × 40, yani 320 nanosaniye tutar; bu, 150'nin 2,1 katı. Araya yapay bir hesap koyup denedik, 2,3 kat çıktı.

Sekiz iş parçacığı bu hâliyle de tekten hızlı. Tek iş parçacığı sekiz artırımı kâğıtta 1.200 nanosaniyede yapar, sekizi 320'de. Süre dörtte birine yaklaştığı için kayıp göze çarpmaz, ancak sekizde birini aradığında görünür. Ekip bu yüzden eski sürüme dönmesin; sekiz iş parçacığı kalsın, sayaçlar düzelsin.

Kendi döngünde de aynı bölmeyi yap: aynı satıra yazan iş parçacığı sayısı × 40 nanosaniye / bir iş parçacığının iki yazması arasındaki süre. Sonuç 1'i aşıyorsa satır yetişemiyor, toplamı yerelde biriktir ya da sayaçları ayır. 0,1'in altındaysa dokunma. Her adımında bir veritabanı çağrısı olan döngüde ara 1 milisaniyeyi bulur, sonuç 0,001'in altında kalır; orada açılan boşluk yalnız bellek harcar. Arada kalıyorsa iki hâli de ölç. Çıkan sayı her zaman kaybın katı olmaz; ara çok kısaysa sahip, boş döngüdeki gibi, her gelişinde birkaç artırım sığdırır ve kayıp daha küçük kalır. 40 bizim makinenin sayısı. 0,1'i, el değiştirme başka makinede birkaç kat uzun sürse de karar değişmesin diye biz seçtik.

Hesap yalnız yazanları sayıyor. Kimse yazmıyorsa veri yan yana durabilir, her çekirdek kendi kopyasından okur. Aynı satırda sık yazılan bir alan varsa okuyanlar da satırın geri gelmesini bekler. Yedi çekirdek durmadan okurken sekizincisi komşu alana saniyede 5,6 milyon kez yazınca okumalar 2,2 kat sürdü. Çok okunan veriyle sık yazılan alanı ayrı satırlara koy.

## Kendi makinende

Şekil 1'in üç düzenini ve 32 baytlık kaydırmayı şu program ölçer. .NET 10 SDK ile, boş bir klasörde `sayac.cs` adıyla kaydet. İlk dört adım yarım saati geçmez.

```csharp
#:property Optimize=true
#:property PublishAot=false
using System.Diagnostics;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;

const int P = 8;                 // iş parçacığı: 2, 4 ya da 8; çekirdek sayını geçmesin
const long Toplam = 8_000_000;   // her sürümde aynı toplam artırım
const int Tur = 15;

long[] d = GC.AllocateArray<long>(256, pinned: true);   // çöp toplayıcı yerini değiştiremez
long adres = Marshal.UnsafeAddrOfPinnedArrayElement(d, 0);
int bas = (int)((64 - adres % 64) % 64 / 8);            // adresi 64'ün katı olan ilk eleman

(string Ad, int P, Func<int, int> Yer)[] surumler =
[
    ("tek iş parçacığı", 1, i => bas),
    ("yan yana", P, i => bas + i),
    ("kaydırılmış", P, i => bas + 8 - P / 2 + i),       // yarısı sonraki 64 bayta geçer
    ("128 bayt arayla", P, i => bas + 16 * i),
];

var ms = new double[surumler.Length, Tur + 1];
for (int tur = 0; tur <= Tur; tur++)                    // 0. tur ısınma; sürümler dönüşümlü koşar
    for (int s = 0; s < surumler.Length; s++)
        ms[s, tur] = Kos(surumler[s].P, surumler[s].Yer);

double Ortanca(int s) => Enumerable.Range(1, Tur).Select(t => ms[s, t]).Order().ElementAt(Tur / 2);
for (int s = 0; s < surumler.Length; s++)
    Console.WriteLine($"{surumler[s].Ad,-18}{Ortanca(s),7:F1} ms   tekin {Ortanca(s) / Ortanca(0):F2} katı");

double Kos(int p, Func<int, int> yer)
{
    Array.Clear(d);
    using var kapi = new Barrier(p + 1);
    var isler = Enumerable.Range(0, p).Select(i => new Thread(() =>
    {
        ref long sayac = ref d[yer(i)];
        kapi.SignalAndWait();
        Say(ref sayac, Toplam / p);
    })).ToArray();
    foreach (var t in isler) t.Start();
    while (kapi.ParticipantsRemaining > 1) Thread.Yield();   // hepsi hazır olsun
    long b = Stopwatch.GetTimestamp();
    kapi.SignalAndWait();
    foreach (var t in isler) t.Join();
    double sure = Stopwatch.GetElapsedTime(b).TotalMilliseconds;
    if (d.Sum() != Toplam) throw new Exception("sayım yanlış");
    return sure;
}

[MethodImpl(MethodImplOptions.AggressiveOptimization | MethodImplOptions.NoInlining)]
static void Say(ref long sayac, long n)
{
    for (long i = 0; i < n; i++) Interlocked.Increment(ref sayac);
}
```

1. Görev Yöneticisi'nin Performans sekmesindeki CPU ekranında çekirdek sayına bak (mantıksal işlemciye değil) ve `P`'yi buna göre 2, 4 ya da 8 yap.
2. Çalıştırmadan önce son üç sürüm için "tekin kaç katı" sorusuna birer sayı yaz.
3. `dotnet run sayac.cs` ile çalıştır. Başka işlerle dolu makinemizde, `P` 8 iken, yan yana sürüm koşudan koşuya tekin 1,7-2,8 katı, kaydırılmış 0,8-1,7 katı, aralıklı 0,2-0,3 katı sürdü. En çok oynayan, tek iş parçacığının süresiydi. Kaydırılmışın süresini yan yananınkine bölmek daha kararlı bir sayı verir, bizde 0,6 dolayındaydı. `P` 4 iken de sıra değişmedi.
4. `Interlocked.Increment(ref sayac)` yerine `sayac++` yazıp yeniden dene. Yan yana sürüm yine aralıklıdan yavaş çıkar, tek iş parçacığından yavaş çıkması ise kesin değil. Bizde tekin yarı süresinde bittiği de oldu, %7 uzun sürdüğü de. Çekirdek düz yazmaları, satırı beklerken kısa bir süre kendi içinde tutabiliyor (Intel, 2026). Fark bundan olabilir, ölçmedik.
5. Kendi kodunda, `Parallel.For` ya da `Task` içinde `sonuc[no] += …` yazan bir döngü ara. Döngüyü tek iş parçacığıyla koş, geçen süreyi adım sayısına böl; iki yazmanın arasını bulursun. Aynı satıra `long` için en çok sekiz, `decimal` için dört yazan düşer. Hesap 0,1'i aşıyorsa toplamı yerel değişkene al ve iki sürümü aynı girdiyle ölç. Her adımında veritabanına yazan ya da ileti gönderen döngüyü bunun için yeniden koşma, onda hesap zaten 0,1'in çok altında kalır.

Geçiş sayımında ortak bir şey tutmak gerekmiyordu, sekiz ayrı toplam sonda toplanabildi. Çekirdekler sayarken artık hiçbir bellek satırını paylaşmıyor. Paylaşmayı iş kuralın istiyorsa ne yapacaksın?

## Kaynakça

- Bolosky, W. J. & Scott, M. L. (1993). *False Sharing and its Effect on Shared Memory Performance*. USENIX SEDMS IV, San Diego. [Metin](https://www.usenix.org/legacy/publications/library/proceedings/sedms4/full_papers/bolosky.txt).
- Drepper, U. (2007). *What Every Programmer Should Know About Memory*. 21 Kasım 2007, §3.3.4 ve §6.4.1. [PDF](https://people.freebsd.org/~lstewart/articles/cpumemory.pdf).
- Intel (2026). *Intel 64 and IA-32 Architectures Software Developer's Manual*, Cilt 3A, 253668-093US. Eylül 2026, §11.2.3.
- .NET (2025). *dotnet/runtime v10.0.0*. [Padding.cs](https://github.com/dotnet/runtime/blob/v10.0.0/src/libraries/System.Private.CoreLib/src/Internal/Padding.cs).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci), Windows 11 (10.0.26200), .NET SDK 10.0.402, çalışma zamanı 10.0.13, Release. Ana ölçüm (`kos.ps1`) üç süreçte ellişer tur: düzenler dönüşümlü, ilk tur atıldı, süreç önceliği yüksek, iş parçacıkları ayrı fiziksel çekirdeklere sabit. Koşu başına 2 milyon artırım, araya hesap konan koşuda 800 bin; sayılar süreç ortancalarının ortancası. Makine boş değildi, süreçler arasında okunan işlemci yükü %21-83. Kaydırma, el değiştirme ve komşu alanı okuma ölçümleri ayrı bir programın 60'ar turu, yük %54-90. El değiştirme süresi, sekiz iş parçacığının tek bir sayacı paylaştığı denemeden: artırım başına 18,7 ns × sahip başına 2,3 artırım = 43 ns. Metindeki `sayac.cs` aynı gün dolu makinede 8 ve 4 iş parçacığıyla koşuldu. AMD, ARM64 ve birden çok işlemcili makine denenmedi.
