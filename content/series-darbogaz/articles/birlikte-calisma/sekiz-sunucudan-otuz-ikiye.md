---
article_id: article_2291c9e3-0e58-48b8-9d9b-3fc3d205d854
title: "Sekiz Sunucudan Otuz İkiye: İş Hacmi Ne Olur?"
slug: sekiz-sunucudan-otuz-ikiye
category: birlikte-calisma
level: intermediate
reading_order: 14
summary: "Bir, iki, dört ve sekiz sunucuyla yapılmış bir yük testi, yanında da otuz iki sunucu isteyen bir büyütme planı var. Planı onaylamadan önce, elindeki dört sayıdan beşincisini tahmin edebilir misin?"
tags:
  - performans
  - olcekleme
  - yuk-testi
  - kapasite
content_hash: sha256:f4a4b13e05d1171967d3d519b03427d9fc7b4ca7b31beb8dacda35a9f8c72148
classification_version: 1
classification_batch: 6
---
## Planın ekindeki dört satır

Kampanya haftası için hazırlanan planda stok servisi sekiz sunucudan otuz ikiye çıkıyor. Gelen isteklerin çoğu bir üründen kaç tane kaldığını soruyor. Cevap için veritabanına gidilmiyor, bütün adetler her sunucunun kendi belleğinde duruyor. Planın ekinde bir yük testi var:

| Sunucu | İstek/s |
|---|---|
| 1 | 1.000 |
| 2 | 1.887 |
| 4 | 3.306 |
| 8 | 4.908 |

İsteklerin yüzde biri satış ve bir adedi değiştiriyor. Satışı alan sunucu, bütün ürünler için ortak olan tek kilidi alıyor ve kaydını 5 ms'de veritabanına yazıyor. Sonra yeni adedi öteki sunuculara sırayla bildiriyor; her birinin onayı 0,5 ms sürüyor. Son onay gelince kilidi bırakıyor, böylece sıradaki satış başlarken eski adetle kalmış sunucu olmuyor. Yalnız okuyan istekler kilidi beklemiyor.

Yük aracı basit bir betik, tur tur ilerliyor. Her sunucuya 100 istek veriyor, sonuncusu satış; hepsi bitirince yeni tura geçiyor. Sunucu kendi isteklerini tek tek işliyor, gelen haberi almak onu oyalamıyor.

32 sunuculu denemede makineler, istek karışımı ve yük aracı aynı kalacak; ekip veritabanında da ağda da yeterince yer olduğunu doğrulamış. Planı onaylayacak kişi tabloda olmayan satırı soruyor: 32 sunucuyla saniyede kaç istek?

İlk ikiye katlama %89 kazandırmış, sonraki %75, sonuncusu %48. Önünde iki katlama daha var, sekizden on altıya, on altıdan otuz ikiye.

## Kâğıtta bir tur

Hesap 4.261 veriyor, sekiz sunucunun yaptığından %13 az. Servisi de sayılarını da bu örnek için kurduk; beşinci satırı ölçemeyiz, ama verilenler onu hesaplamaya yetiyor.

Bir turun ne kadar sürdüğünü bul. Tek sunucu saniyede 1.000 istek işliyorsa 100 isteğini 100 ms'de bitirir. Bunun 5 ms'si kilidin içinde, 95 ms'si dışında geçer. Dışarıdaki 95 ms'yi bütün sunucular aynı anda yaşar, yeni sunucu onu uzatmaz. Sonra hepsi birlikte kilide gelir ve içeri tek tek girer. İçerideki sunucu kaydını yazar, ardından ötekilerin her birinden onay bekler.

| | 8 sunucu | 32 sunucu |
|---|---|---|
| Kilit dışındaki iş | 95 ms | 95 ms |
| Kayıtlar | 8 × 5 = 40 ms | 32 × 5 = 160 ms |
| Onaylar | 8 × 7 × 0,5 = 28 ms | 32 × 31 × 0,5 = 496 ms |
| Turun süresi | 163 ms | 751 ms |
| Turda biten istek | 800 | 3.200 |
| İstek/s | 4.908 | 4.261 |

2 ve 4 sunucu için aynı toplamayı yaparsan yük testinin öteki satırları çıkar.

Otuz iki sunucu bir turda dört kat iş bitiriyor, ama tur 4,6 kat uzun sürüyor. Uzatan iki ayrı bedel var. Kayıtlar için sıra beklemeye **çekişme** (contention) denir: kilidi herkes ister, içerideki iş tek tek yürür. Sunucular dört katına çıkınca bu parça da dört katına çıktı. Onaylar ise **eşgüdüm bedeli** (coherency), yani sunucuların elindeki bilgiyi aynı tutmak için harcanan süre. O parça 28 ms'den 496 ms'ye, yaklaşık 18 katına çıktı. Her yeni sunucu kendi satışında bütün ötekilerden onay bekliyor, üstelik ötekilerin her satışına bir onay daha ekliyor. Onayları silersen tur 255 ms'ye iner ve servis saniyede 12.500 isteği geçer. Eğriyi aşağı çeviren, onaylar.

6.000'in üstünü söylediysen kazancın küçülerek süreceğini, 5.000'i söylediysen tavanın yerinde duracağını varsaydın. İkisinde de eklenen sunucu en kötü ihtimalle boşa gider. Fatura numarası veren serviste bu doğruydu. Numara satırı, kaç sunucu olursa olsun her faturada 8 ms kilitli kalıyordu; saniyede 125 faturalık tavan yeni sunucuyla yükselmiyordu, inmiyordu da. Buradaki kilidin süresi sunucu sayısına bağlı. Sekiz sunucuda bir satış onu 8,5 ms tutuyor, otuz ikide 20,5 ms.

## Yüz isteğin süresi

Plan otuz iki yerine kaç sunucu istemeliydi? Turun süresini sunucu sayısına bölersen servisin her yüz isteğe harcadığı süre çıkar. N sunucuda bunun üç parçası var: kilit dışındaki iş 95 / N ms, kayıt 5 ms, onaylar 0,5 × (N − 1) ms.

Yeni sunucu ilk parçayı küçültür, ortadakine dokunmaz, sonuncuyu her seferinde yarım milisaniye büyütür. 13'ten 14'e geçerken ilk parça 0,52 ms kısalır, az farkla kazanırsın. 14'ten 15'e yalnız 0,45 ms kısalır ve büyüyen yarım milisaniyeyi karşılamaz. Eğrinin **tepe noktası** (peak) bu yüzden 14 sunucudadır: 256 ms'lik turda 1.400 istek biter, saniyede 5.469. Ondan sonra eklenen her sunucu servisi biraz daha yavaşlatır.

![Yatay eksen 4'ten 32'ye sunucu sayısı, dikey eksen yüz isteğe düşen ms. Kilit dışındaki iş azalıyor, kayıt 5 ms'de sabit, onaylar artıyor. Toplam 8 sunucuda 20,4, 14 sunucuda 18,3, 32 sunucuda 23,5 ms; azalan ve artan çizgi 14 dolayında kesişiyor.](assets/yuz-istege-dusen-sure.svg "Şekil 1 — Yüz isteğe düşen süre")

Şekil 1'de azalan çizgiyle artan çizgi 14 dolayında kesişiyor, toplam da en küçük değerini orada alıyor. Yük aracı böyle tur tur çalıştıkça bu yeri tek işlemde bulursun: bir satışa düşen kilit dışındaki işi bir onayın süresine böl, karekökünü al. √(95 / 0,5) = 13,8. Kaydın 5 ms'si bu işleme girmez; tepeyi alçaltır ama yerini değiştirmez.

Bu yük testinde sunucu ekleyerek alabileceğinin hepsi bu kadar: sekizden on dörde çıkınca sunucu %75, iş %11 artıyor. 10 sunucu bile 5.263'e, tepenin %96'sına varıyor.

Müşteriler tur tur gelmez. Satışlar rastgele anlara dağılınca sunucular kilide hep birlikte yığılmaz. Bu durum için yaptığımız kuyruk hesabında sekiz sunucu 7.200 dolayında istek işliyor, tepe 12 sunucu dolayına geliyor, otuz iki sunucu ise yine sekizin altına, 5.000'den aşağıya iniyor. Karekök orada tutmaz. Gerçek trafikte, isteklerin nasıl geldiğine bakmayan bir tavan hesaplarsın; servis o sayıyı geçemez, altında kalabilir.

## Aynı düzen tek makinede

Kâğıttaki inişi tek makinede de aradık. Sunucu yerine iş parçacığı, haber yerine öteki iş parçacıklarının belleğine yazma koyduk. Ağ yok, istekler boş bir hesap; sayılar bu yüzden çok büyük. Haberler ortak kilidin içinde gönderilirken 8 iş parçacığı saniyede 1.551 bin istek bitirdi, 16 iş parçacığı 893 bin. Aynı haberler kilitsiz gönderilince sayı 8'den 16'ya geçerken 1.902 binden 2.085 bine çıktı. Hepsi 11 koşunun ortancası. On altı iş parçacığı sekiz çekirdeği paylaşıyordu, ama bu iki düzende de böyleydi.

Yan yana duran sekiz sayacı artıran çekirdekler, aynı önbellek satırının sahipliğini birbirinden alıp duruyordu. Burada her haber böyle bir el değiştirme istiyor, kilidi tutan da hepsini arka arkaya bekliyor. Ayrı bir denemede kilidi yerinde bırakıp içindeki haber sayısını yedide sabitledik ve her turda 16 iş parçacığının yaptığı işi 8'inkine böldük. Makine başka işlerle doluydu, sonuçlar çok oynadı; yine de 15 turun ortancasında bu oran 1,01 çıktı. Haber sayısı iş parçacığıyla büyüyünce 0,55'e indi.

Bu denemeler 14'ü ya da 4.261'i doğrulamaz. Kilidin içindeki iş katılanlarla birlikte uzadığında toplamın azalabildiğini gösterir. Boyd-Wickizer ve arkadaşları (2012) daha sert bir inişi 48 çekirdekli bir makinede, Linux çekirdeğinde ölçtü. Bir deneme programı 9 çekirdekte tek çekirdeğin 4,7 katına çıkıyor, 48 çekirdekte tek çekirdeğin %35'ine iniyordu. Nedeni, el değiştirmesi bekleyen çekirdek sayısıyla uzayan bir kilitti.

## Aynı satırlar, üç hesap

Sıralı payı yük testinin her satırından ayrı ayrı bulabilirsin. 8 sunucu tam kat hızlansaydı 8.000 istek işlerdi. 4.908'de kaldığına göre tur 8.000 / 4.908 = 1,63 kat uzamış, 100 ms yerine 163 ms sürmüş. Fazladan 0,63'ü sonradan eklenen yedi sunucuya bölersen her birine %9 düşer. Aynı hesap 4 sunucuda %7, 2 sunucuda %6 verir. 2 ve 4 sunucuya bakıp payı %6,5'te sabit sayan biri 16 sunucudan 8 kat dolayında hızlanma bekler. Bu serviste 5,4 kat çıkar, çünkü pay her sunucuyla büyüyor.

Pay başka nedenle de büyür. Saniyede 5.000 istekte dolan bir veritabanı da onu büyütür, ama orada eğri inmez, düz kalır.

![Yatay eksen sunucu sayısı, dikey eksen saniyede istek. Tablodaki dört sayının yakınından üç eğri geçiyor. 32 sunucuda sıralı pay sabitse 8.818, sabit tavan varsa 4.975, kilidin tarifiyle 4.261.](assets/dort-sayi-uc-egri.svg "Şekil 2 — Aynı dört sayı, üç hesap")

Şekil 2'deki sabit pay eğrisi tablodaki sayılardan en çok %3,5, sabit tavan eğrisi en çok %4,1 uzaklaşıyor. Yük testini yarın yinelesen sonuçlar bu kadar oynayabilir. Otuz iki sunucuda ise iki uç arasında saniyede 4.500'den fazla istek var. Hangisinin geçerli olduğunu kilidin içinde ne yapıldığı belirledi, onu da tablodan okuyamazdın.

## Plana yazılacak hesap

Bu planı otuz iki sunucu kiralamadan durdurabilirsin. Hedeflenen sayıda ortak kilidin istek başına kaç ms tutulacağını yaz. Burada bir satış kilidi 20,5 ms tutuyor ve yüz istekten biri satış, yani istek başına 0,205 ms. Kilitte aynı anda tek satış bulunduğu için servis, istekler nasıl gelirse gelsin, saniyede 1.000 / 0,205 = 4.878 isteği geçemez. Bugün 4.908 ölçülmüş.

Bulduğun tavan bugünkü ölçümü %10'dan fazla geçmiyorsa sunucu ekleme. %10'u biz seçtik; daha küçük bir farkı yük testindeki oynamadan ayırmak zor. Geçiyorsa bu hesap "ekle" demez, yalnız engel çıkarmaz. 24 sunucunun tavanı 6.061, bugünkünden %23 yüksek; tur hesabı yine de 4.888 veriyor. Orada makineleri almadan önce ara sayıları ölç.

Kilidi kısaltırsan aynı plan onaylanabilir. Haberler bir döngüde tek tek `await` ediliyorsa hepsini birlikte gönder, `Task.WhenAll` ile bekle. Göndermenin kendisi zaman almaz, bütün onaylar da 0,5 ms'de dönerse kilit 32 sunucuda 5,5 ms tutulur; tur hesabı 11.800 dolayına çıkar. Süreyi artık en yavaş onay belirler; her satışta en yavaşı 2 ms sürerse sonuç 10.000 dolayında kalır.

Ekrandaki adedin kısa süre eski kalmasına izin varsa haber kilit bırakıldıktan sonra da gidebilir. Onayı yine bekleyen sunucu bu kez yalnız kendini bekletir ve sonuç yine 11.800 dolayındadır. Karşılığında iki şeyi değiştirmen gerekir. Satış, adede kendi belleğinden bakmamalı, veritabanındaki kaydı "sıfırdan büyükse bir azalt" diye değiştirmeli; yoksa son ürünü iki sunucu birden satar. Haberler de ters sırayla varabilir, her adede bir sürüm numarası koyup eski numaralıyı atarsın.

Satış yüzde bir yerine binde birse kilide hiç dokunmadan da sunucu eklemek işe yarar. Otuz iki sunucunun tavanı 48.780'e çıkar. Tur bu kez sunucu başına 1.000 istektir: kilit dışında 950 ms, kilitte 32 × 20,5 = 656 ms. 32.000 istek 1,6 saniyede biter, saniyede 20.000'e yakın.

## Kendi yük testinle

Kodda böyle bir kilit bulduysan çekişmeyi ve eşgüdümü ölçümlerden de ayırabilirsin. Bizim serviste sıralı pay düzgün büyüyor: 0,05 + 0,005 × sunucu sayısı. 0,05, tek sunucunun 100 ms'lik turunda 5 ms'lik kaydın yeri; 0,005 ise yarım milisaniyelik bir onayın. Gunther'in (2008) genel eğrisi de bu iki katsayıyla kurulur. Şu program ölçtüğün paylardan bir doğru geçirip ikisini bulur, sonra tepeyi ve hedefteki iş hacmini hesaplar. .NET 10 SDK ile, boş bir klasörde `tepe.cs` adıyla kaydet.

```csharp
// dotnet run tepe.cs                                      yukarıdaki dört ölçüm, 32 sunucu
// dotnet run tepe.cs -- 1:820 2:1540 4:2600 8:3700 16     kendi ölçümün; ":" içermeyen sayı hedeftir
using System.Globalization;
if (args.Length == 0) args = ["1:1000", "2:1887", "4:3306", "8:4908", "32"];
var olc = args.Where(a => a.Contains(':')).Select(a => a.Split(':'))
    .ToDictionary(p => int.Parse(p[0]), p => double.Parse(p[1], CultureInfo.InvariantCulture));
var hedefler = args.Where(a => !a.Contains(':')).ToArray();
if (!olc.ContainsKey(1) || olc.Count < 3 || hedefler.Length != 1)
{ Console.WriteLine("1 sunucu, en az iki başka ölçüm ve tek hedef ver: 1:820 2:1540 4:2600 16"); return; }
int hedef = int.Parse(hedefler[0]); double x1 = olc[1];
var pay = olc.Where(o => o.Key > 1).OrderBy(o => o.Key)
    .Select(o => (n: (double)o.Key, p: (o.Key * x1 / o.Value - 1) / (o.Key - 1))).ToArray();
foreach (var (n, p) in pay) Console.WriteLine($"{n,3} sunucu  kayıp payı %{100 * p:F1}");
Yaz("Bütün noktalar", pay);
if (pay.Length > 2) foreach (var (n, _) in pay) Yaz($"{n} sunucusuz", pay.Where(q => q.n != n).ToArray());

void Yaz(string ad, (double n, double p)[] v)
{   // kayıp payı = çekişme + eşgüdüm * n doğrusu
    double mn = v.Average(q => q.n), mp = v.Average(q => q.p);
    double b = v.Sum(q => (q.n - mn) * (q.p - mp)) / v.Sum(q => (q.n - mn) * (q.n - mn)), a = mp - b * mn;
    double x = x1 * hedef / (1 + a * (hedef - 1) + b * hedef * (hedef - 1));
    string tepe = b > 0 && a < 1 ? $"tepe {Math.Sqrt((1 - a) / b):F1}" : "tepe yok";
    Console.WriteLine($"{ad,-16} çekişme {a:F4}  eşgüdüm {b:F5}  {tepe}  {hedef} sunucuda {x:F0}");
}
```

1. Programı önce olduğu gibi, `dotnet run tepe.cs` ile çalıştır. Kayıp payı dediği, her satırdan bulduğun sıralı pay: %6, %7, %9. Tepe 13,8 çıkar, 32 sunucu için 4.253; 4.261'den farkı tablodaki yuvarlamadan. Son üç satır, ölçümlerden birini atıp aynı hesabı yineler.
2. Sayıları gerçek bir testte oynayacakları kadar oynat: `dotnet run tepe.cs -- 1:1000 2:1950 4:3300 8:5000 32`. Hiçbiri %3,5'ten fazla değişmedi, tahmin 3.017'ye indi; birer ölçüm atılınca da 1.407 ile 4.962 arasında geziyor. Ölçtüğün aralığın dışını eğriden okumak öngörüdür; kendi satırların böyle dağılırsa ona güvenme, ara sayıları ölç.
3. Servisini deneme ortamında 1, 2, 4 ve 8 kopyayla çalıştır. Her birinde yükü, iş hacmi artmayana kadar yükselt; ölçümü birkaç kez yineleyip ortancayı al. E-posta ve ödeme uçlarını sahte alıcıya bağla, yükü üreten makinenin dolmadığına bak. Sonuçları programa ver, hedefi 16 yap. Çıkan sayıyı yazdıktan sonra 16 kopyayı ölç. "Tepe yok" çıkarsa pay ölçtüğün aralıkta büyümemiştir.
4. O kadar kopya açamıyorsan yalnız tavanı hesapla. Ortak bir kilidin ya da transaction'ın içinde öteki kopyalara giden bir çağrı ara. Varsa kilidi aldıktan sonra geçen iki süreyi `Stopwatch` ile ayrı ayrı ölç: tek bir kopyanın onayı ve geri kalan sabit iş. Onaylar tek tek bekleniyorsa hedeflenen sayıda kilit, sabit iş + (kopya − 1) × onay kadar tutulur; birlikte bekleniyorsa sabit iş + en yavaş onay kadar. Bunu kilidi alan isteklerin payıyla çarp, 1.000'i sonuca böl, bugünkü iş hacmiyle karşılaştır.

İlk iki adımla tavan hesabı yarım saate sığar. Üçüncü adımın süresi, hazır bir yük testin olup olmadığına bağlı.

Onayı dört kat hızlandırmak tepeyi dört kat öteye taşımaz. Aynı yük aracında √(95 / 0,125) = 27,6 çıkar; tepe 28 sunucuya, ancak iki katına gider. Onaylar tek tek beklendikçe eğri bir yerde yine döner. Konuştukça yavaşlıyorlarsa sunucuları hiç konuşturmamayı da deneyebilirsin: veriyi böler, her ürünün adedini tek bir sunucuya verirsin. Diyelim veriyi on sunucuya paylaştırdın. On parça, on kat hız eder mi?

## Kaynakça

- Boyd-Wickizer, S., Kaashoek, M. F., Morris, R. & Zeldovich, N. (2012). *Non-scalable locks are dangerous*. Linux Symposium, Ottawa, s. 2-3. [PDF](https://people.csail.mit.edu/nickolai/papers/boyd-wickizer-locks.pdf).
- Gunther, N. J. (2008). *A General Theory of Computational Scalability Based on Rational Functions*. arXiv:0808.1431v2. [Bağlantı](https://arxiv.org/abs/0808.1431).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (8 çekirdek, 16 mantıksal işlemci), Windows 11 (10.0.26200), .NET SDK 10.0.402, çalışma zamanı 10.0.13. Haberin kilitli ve kilitsiz gönderildiği deneme `dotnet run -c Release deney.cs -- 600 11` ile, düzenler dönüşümlü, 600 ms'lik 11'er koşu; işlemci yükü başlarken %23, bitince %30. Kilitli düzende koşular 8 iş parçacığında 1.132-1.738 bin, 16'da 722-1.184 bin istek/s arasındaydı. Haberin yedide sabitlendiği ayrı deneme `dotnet run -c Release karsi.cs -- 300 15` ile, 300 ms'lik 15'er koşu; bittikten sonraki yük %90. Aynı turdaki 16 ve 8 iş parçacığı koşularının oranı sabit haberde ortanca 1,01 (0,65-1,91), aynı denemede haber büyüyünce 0,55 (0,22-1,27). Ağ ve birden çok sunucu denenmedi; stok servisinin bütün sayıları hesaptır.
