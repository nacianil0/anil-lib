---
article_id: article_9c4ef2dd-362d-422b-a3d6-18c150fbd687
title: "Ortalaması 100 ms Olan Yirmi Çağrı: Sayfa Kaç ms'de Açılır?"
slug: ortalamasi-100-ms-olan-yirmi-cagri
category: zaman-ve-olcum
level: intermediate
reading_order: 3
summary: "İzleme ekranında yirmi servisin de ortalaması 100 ms, sayfa hepsini aynı anda çağırıyor. Önce ortalama açılış süresini tahmin edecek, sonra ekibin bir haftasını iki iyileştirmeden hangisine vereceğini seçeceksin."
tags:
  - performans
  - paralel-cagri
  - yanit-suresi
  - olcum
content_hash: sha256:ebfb14ad1acb8d172ffd6b3dc3f9971bf5fe4ba06788b86b3146da917ebff87b
classification_version: 1
classification_batch: 1
---
## Yirmi satırda aynı sayı

İzleme ekranında yirmi servis alt alta duruyor ve hepsinin yanında aynı sayı yazıyor: ortalama 100 ms. Yöneticilerin sabah açtığı özet sayfası bu yirmi servisten besleniyor. Sunucu yirmi isteği aynı anda gönderiyor, `Task.WhenAll` ile yirmi cevabın hepsini bekliyor, sonra sayfayı veriyor. Cevapları birleştirmek yok denecek kadar kısa sürüyor.

Satırlardan birini açıp yüz çağrının süresine bakıyorsun. Doksan dokuzu 80 ms sürmüş, biri 2.080 ms. Öteki satırlarda da aynı: her serviste çağrıların %99'u 80 ms, %1'i 2.080 ms sürüyor ve ortalama buradan 100 ms çıkıyor. (Gerçek süreler bu kadar düzgün olmaz; kâğıtta hesaplanabilsin diye ikiye indirdik.) Her servisin veritabanı ayrı. Birbirlerinden bağımsız çalışıyorlar, birinin yavaşlaması ötekileri etkilemiyor.

![Yatay eksende milisaniye. Bir servisin yüz çağrısı birer nokta: 99 çağrı 80 ms'de üst üste, 1 çağrı 2.080 ms'de tek başına. Ortalama 100 ms'de işaretli.](assets/bir-servisin-yuz-cagrisi.svg "Şekil 1 — Bir servisin yüz çağrısı")

Şekil 1'deki her nokta bir çağrı. Özet sayfasını binlerce kez açsan, açılış sürelerinin ortalaması kaç ms çıkar?

100 için sağlam bir gerekçe var: istekler aynı anda yola çıkıyor, süreler birbirine eklenmiyor, ortalaması ötekilerden uzun bir servis de yok. O zaman izleme ekranındaki satırlar sayfayı da anlatıyor, sayfaya ayrı bir ölçüm koymana gerek kalmıyor. Başka bir sayı bulduysan farkın nereden geldiğini de söyleyebilmelisin, çünkü yirmi satırın hepsinde 100 yazıyor.

## Yirmi çağrı, bir sayfa

Ortalama 444 ms çıkar. Sayfa, yirmi cevabın sonuncusu gelince biter. İstekler aynı anda yola çıktığı için sonuncu, en uzun süren çağrıdır. Sipariş ekranında iki kol aynı anda yürürken çizim uzun kolu beklemişti; burada yirmi kol var ve hangisinin uzun olduğu açılıştan açılışa değişiyor. Çağrıların hepsi hızlıysa sayfa 80 ms'de açılır. Biri yavaşsa 2.080 ms sürer. İkisi yavaşsa yine 2.080 ms sürer, çünkü ikisi aynı anda beklenir. Ortalamayı bulmak için bu yüzden tek bir şeyi bilmen yeter: açılışların ne kadarında en az bir yavaş çağrı var?

Bunu kâğıtta sayabilirsin. Yüz açılış 2.000 çağrı eder, bunların 20'si yavaştır. Yirmisi de ayrı açılışa düşseydi yirmi yavaş açılış olur, ortalama 480 ms çıkardı. Servisler bağımsız olduğundan birkaçı aynı açılışa rastlar, yavaş açılışların sayısı 18 dolayında kalır. Şekil 2'de böyle yüz açılış var (yavaş çağrıların yerleri temsilî). Ortalamaları (82 × 80 + 18 × 2.080) / 100 = 440 ms.

![100 açılış küçük sayfalar hâlinde dizili, her birinde 20 çağrı var. 2.000 çağrının 20'si, yani %1'i yavaş. Bunlar 100 açılışın 18'ine düşüyor, iki açılışta ikişer yavaş çağrı var.](assets/yuz-acilis.svg "Şekil 2 — Çağrıların %1'i, açılışların %18'i")

Yuvarlamadan hesaplamak için tek çağrıdan başla. Bir çağrının hızlı olma olasılığı 0,99. Yirmisinin birden hızlı olma olasılığı, 0,99'un yirmi kez kendisiyle çarpımı, yani 0,818. Kalan 0,182 yavaş açılışların payı. Her açılış 80 ms sürer, yavaş olanlar buna 2.000 ms ekler:

```text
yavaş açılışların payı = 1 − 0,99^20 = 0,182
ortalama açılış        = 80 + 2.000 × 0,182 = 444 ms
```

Servis sayısını, yavaş çağrıların payını ya da eklediği süreyi değiştirip aynı iki satırı yeniden hesaplayabilirsin. Yüz serviste 1 − 0,99^100 = 0,634 eder: açılışların %63'ü yavaştır, ortalama 1.348 ms'ye çıkar.

100 diyen, sürelerin toplanmadığını doğru görmüş, sonra yirmi ortalamanın en uzununu almıştır. Sayfa ise her açılışta yirmi gerçek sürenin en uzununu bekler ve servis eklendikçe bunlardan birinin yavaş çıkma olasılığı büyür. Ortalama, seyrek çağrının 2.000 ms'sini yüz çağrıya yirmişer ms dağıttığı için bu olasılığı göstermez. Her çağrısı 100 ms süren bir servis de izleme ekranında aynı satırı doldurur, üstelik öyle yirmi servisle kurulan sayfa gerçekten 100 ms'de açılır. Satıra bakarak ikisini ayıramazsın.

Hesabı gerçek çağrılarla da sınadık. Yirmi küçük HTTP servisini aynı makinede yirmi ayrı süreç olarak çalıştırdık. İki süreyi ve %1'i biz koyduk; her servis yavaş kalıp kalmayacağına istek geldiğinde kendi karar verdi. 20.000 açılışın ortalaması 452 ms çıktı, 444'ten farkı bu kadar açılışta beklenen oynamanın içinde. Hiçbir açılış 200 ile 2.000 ms arasında bitmedi, yani ortalamaya yakın süren tek bir açılış bile yoktu.

## Süreleri sıraya dizmek

Böyle bir sayfayı anlamak için sürelerin nerelere, ne sıklıkta düştüğüne, yani dağılımına bakman gerekir. Süreleri kısadan uzuna diz. Sıranın %90'ına geldiğinde karşına çıkan süre **90. yüzdeliktir** (percentile, kısaca p90): ölçümlerin en az %90'ı o kadar ya da daha kısa sürmüştür. Ortanca da aynı sıranın ortasıdır, p50.

Tek bir serviste sıranın %99'unu 80 ms'lik çağrılar doldurur, servisin p90'ı 80 ms'dir. Sayfada 80 ms'lik açılışlar sıranın %82'sinde tükenir, sayfanın p90'ı 2.080 ms'dir. İzleme ekranındaki sütunu ortalamadan p90'a çevirirsen yirmi satır bu kez 80 gösterir, sayfanın yüz açılışından 18'i yine 2 saniye sürer.

Dağılımın bu seyrek ve uzun ucuna kuyruk, oradan gelen yavaşlığa **kuyruk gecikmesi** (tail latency) deniyor. Sözcük burada sırada beklemeyi anlatmaz; bir çağrı başka nedenlerle de yavaş kalabilir. Yüz açılıştan 99'u hızlı olsun istiyorsan yavaş açılışlara %1'lik bir pay kalır ve bu payı yirmi servis bölüşür. Paylar bu kadar küçükken iki yavaş çağrı aynı açılışa neredeyse hiç rastlamaz, düz bölmek yeter: %1 / 20 = %0,05. Her serviste iki bin çağrıdan en çok biri yavaş olabilir. Bu kadar seyrek bir yavaşlığı servislerin p90'ında göremezsin, kuyruğun daha ucuna bakman gerekir.

Jeffrey Dean ve Luiz André Barroso aynı etkiyi 2013'te, her isteğin çok sayıda sunucuya dağıldığı gerçek bir Google hizmetinde gösterdi. Rastgele seçilen tek bir sunucunun cevap süresinin ortancası 1 ms, hepsinin cevabını almanın ortancası 40 ms ölçülmüş. Makale kaç sunucu olduğunu söylemiyor.

## Ekibin bir haftası

Yirmi servisli sayfaya dönelim. Ekibin buna ayıracak bir haftası var ve iki iş öneriliyor. Biri bütün servislerde tipik süreyi, yani çağrıların %99'unun sürdüğü 80 ms'yi 40 ms'ye indirmek. Öteki yavaş çağrıların payını %1'den %0,5'e indirmek. Yavaş bir çağrı iki durumda da tipik süreden 2.000 ms uzun sürüyor. Hangisini seçersin? Çağrılar aynı anda değil de sırayla yapılsaydı seçimin değişir miydi?

İzleme ekranına bakarsan ilk öneri önde: her satır 100 ms'den 60 ms'ye iner, ikinci öneride ancak 90 ms'ye. İlk öneri üstelik her açılışa dokunuyor, öteki yüz çağrıdan yalnız birini ilgilendiriyor. İkinciyi savunmak için yavaş çağrıların sayfaya bugün kaça mal olduğunu, payları yarıya inince yavaş açılışların da yarıya inip inmediğini söyleyebilmelisin. Sıralı sayfada ise yirmi süre arka arkaya ödenir. İki sayfa ve iki öneri için dört süre yaz, kabaca olsun.

| Ortalama süre | Bugün | Tipik süre 40 ms | Yavaş pay %0,5 |
|---|---|---|---|
| Tek çağrı | 100 ms | 60 ms | 90 ms |
| Yirmi çağrı, sırayla | 2.000 ms | 1.200 ms | 1.800 ms |
| Yirmi çağrı, aynı anda | 444 ms | 404 ms | 271 ms |

Çağrıları aynı anda yapan sayfada yavaş çağrıları azaltmak %39, tipik süreyi yarıya indirmek %9 kazandırır. Sıralı sayfada seçim tersine döner: ilk öneri %40, ikincisi %10.

Nedenini görmek için sayfanın süresini ikiye ayır: tipik süreler ve yavaş çağrıların eklediği. Sırayla yapılan yirmi çağrının tipik süreleri 1.600 ms tutar. Yavaş çağrılar buna, çağrı başına ortalama 20 ms'den, 400 ms ekler. Süreler toplandığı için ortalamalar da toplanır ve izleme ekranındaki sıralama sayfada da geçer. Çağrıları aynı anda yapınca yirmi tipik süreden geriye tek bir 80 ms kalır. Yavaş çağrıların eklediği ise 400'den ancak 364 ms'ye düşer; bu küçük kazancı, aynı açılışa rastlayan yavaş çağrıların birlikte beklenmesi sağlar. Şekil 3 iki sayfayı aynı ölçekte çiziyor.

![Aynı ölçekte iki çubuk. Sırayla: tipik süreler 1.600, yavaş çağrıların eklediği 400, toplam 2.000 ms. Aynı anda: tipik süre 80, yavaş çağrıların eklediği 364, toplam 444 ms.](assets/sayfanin-iki-parcasi.svg "Şekil 3 — Aynı yirmi çağrı, sayfanın iki parçası")

Her öneri bu parçalardan yalnız birini aşağı yukarı yarıya indirir, bu yüzden büyük parçaya dokunan öne geçer. Yavaş çağrıların payı yarıya inince yavaş açılışlar da %18,2'den %9,5'e düşüyor.

Haftayı çağrı sayısına da harcayabilirsin. Gidiş dönüşleri azaltmak sıralı bir sayfada beklemeyi kısaltıyordu, burada yavaş bir çağrıya rastlama olasılığını düşürür. Yirmi çağrıyı beşe indirebiliyorsan ve her biri yine %1 olasılıkla yavaş kalıyorsa yavaş açılışların payı %4,9'a, ortalama 178 ms'ye iner. Arkada dörder servis çağıran beş uç yazmak bunu sağlamaz: sayfa yine yirmi servisin hepsini bekler, ortalama 444 ms'de kalır.

## Seçimi değiştiren koşullar

Yavaş çağrı 2.000 yerine 200 ms eklesin. Sayfa 80 + 36 = 116 ms sürer, artık büyük parça tipik süredir. Onu yarıya indirmek 76 ms, yavaş payı yarıya indirmek 99 ms verir.

Dönüm noktasını kendin bulabilirsin. Yirmi çağrıda ilk öneri hep 40 ms kazandırır. İkincisi yavaş açılışların payını %18,2'den %9,5'e, yani 8,7 puan indirir; kazancı, yavaş çağrının eklediği sürenin 0,087 katıdır. Eklenen süre 460 ms dolayındayken bu da 40 ms eder (0,087 × 460 ≈ 40). Yavaş çağrı bundan azını ekliyorsa tipik süreyle başla.

Az servis çağıran bir sayfada da tipik süre öne geçer. Üç çağrılı sayfa, yavaş çağrı yine 2.000 ms eklerken, 80 + 59 = 139 ms sürer; tipik süreyi kısaltmak dört çağrıya kadar önde kalır.

Hesap, servislerin bağımsız yavaşladığını varsayıyor. Yirmisi de aynı veritabanını bekliyor ve onunla birlikte yavaşlıyorsa yavaş çağrılar aynı açılışta toplanır. O zaman açılışların %18'i yerine %1'i yavaştır ve sayfanın ortalaması 80 + 2.000 × 0,01 = 100 ms olur. Baştaki 100 cevabı böyle bir sistemde doğru. Seçim de döner: tipik süreyi yarıya indirmek sayfayı 60 ms'ye, yavaş payı yarıya indirmek 90 ms'ye getirir. Arada bir gelen 2 saniyelik açılışları azaltmak istiyorsan tek tek servislere değil, ortak veritabanına bak.

Bazı sayfalarda yavaş çağrıyı beklemen de gerekmez. Sayfa bir parçası eksikken işe yarıyorsa süre sınırı koy. 200 ms'de gelmeyen cevabın yerini boş bırakırsan yavaş açılışlar 200 ms'de biter ve ortalama 102 ms'ye iner; karşılığında açılışların %18'inde bir parça görünmez. Buradaki 200'ü kendi servisine taşıma, çünkü bu örnekte 80 ile 2.080 arasında hiç çağrı yok. Süreleri yayılan bir serviste sınır çağrıların %5'ini kesiyorsa yirmi çağrılı sayfaların %64'ü eksik açılır (1 − 0,95^20).

Bütün parçalar gerekliyse geciken isteğin bir kopyasını servisin başka bir örneğine gönderir, ilk gelen cevabı kullanırsın. Buna **yedek istek** (hedged request) denir. Yedeği 150 ms sonra gönderdiğini düşün. O da 80 ms'de dönerse yavaş açılış 2.080 yerine 230 ms sürer. Yedek de, asıl çağrıdan bağımsız olarak, %1 olasılıkla yavaş kalır. İkisinin birden yavaş kalması on binde birdir (0,01 × 0,01), yirmi çağrıda bu açılışların %0,2'si eder ve onlar yine 2 saniyeyi bulur. Ortalama 80 + 0,18 × 150 ≈ 107 ms'ye iner, o seyrek açılışlar buna 4 ms kadar ekler. Yedek yalnız geciken çağrılar için gittiğinden istek sayısı %1 artar.

Yedek göndermenin iki koşulu var. İsteğin iki kez çalışması zararsız olmalı; bir raporu iki kez okuyabilirsin, bir ödemeyi iki kez alamazsın. Yavaşlık da isteğin kendisinden gelmemeli, çünkü ağır bir sorgu öteki örnekte de ağırdır.

## Kendi çağrılarınla

Şu program her satırda 20.000 açılış çekiyor. Çağrıları gerçekten beklemediği için iki saniye dolayında bitiyor. .NET 10 ile, boş bir klasörde `sayfa-suresi.cs` adıyla kaydet:

```csharp
// dotnet run sayfa-suresi.cs                yazıdaki çağrı: yüzde 99'u 80 ms, yüzde 1'i 2.080 ms
// dotnet run sayfa-suresi.cs sureler.txt    kendi çağrıların: her satırda bir süre (ms, ondalık ayırıcı nokta)
double[] cagri = args is [var dosya]
    ? [.. File.ReadLines(dosya).Where(s => s.Trim() != "").Select(s => double.Parse(s, System.Globalization.CultureInfo.InvariantCulture))]
    : [.. Enumerable.Repeat(80.0, 99), 2080.0];
Console.WriteLine($"tek çağrının ortalaması {cagri.Average():0.0} ms");
Console.WriteLine("çağrı  ortalama  ortanca      p90      p99");
foreach (var n in new[] { 1, 2, 5, 10, 20, 50, 100 })
{
    // 20.000 sayfa: her sayfa n çağrıyı aynı anda başlatır ve en son biteni bekler.
    var sayfa = Enumerable.Range(0, 20_000)
        .Select(_ => Enumerable.Range(0, n).Max(_ => cagri[Random.Shared.Next(cagri.Length)]))
        .Order().ToArray();
    Console.WriteLine($"{n,5} {sayfa.Average(),9:0} {sayfa[9_999],8:0} {sayfa[17_999],8:0} {sayfa[19_799],8:0}");
}
```

1. Çalıştırmadan önce üç sayı yaz: sayfadaki çağrı sayısı kaça çıkınca ortanca, p90 ve p99 ayrı ayrı 80 ms'den 2.080 ms'ye sıçrar?
2. `dotnet run sayfa-suresi.cs` komutunu çalıştır ve sıçramaların hangi satırlar arasında olduğuna bak. Kesin yeri 1 − 0,99^n hesabıyla bulabilirsin: p90, yavaş açılışların payı %10'u aştığında sıçrar. Ortancanın eşiği %50, p99'unki %1. Tek çağrıda yavaş pay tam %1 olduğundan ilk satırın p99'u koşudan koşuya değişir, ona takılma.
3. Kendi sisteminde birkaç servisi aynı anda çağıran, hem kendi süresi hem çağrılarının süresi zaten kaydedilen bir sayfa seç. Servislerin süreleri birbirine yakın olsun, çünkü program bütün süreleri tek bir torbadan çekiyor. Çağrı sürelerini uygulama günlüğünden ya da izleme aracından al. Her servisten yaklaşık eşit sayıda çağrı seçip hepsini alt alta `sureler.txt` dosyasına yaz, toplam birkaç bin satır olsun: %1'lik bir yavaşlık üç yüz satırda üç kez görünür, hesap o üç satırın şansına kalır. Sayfanın çağrı sayısını programdaki `1, 2, 5…` dizisine ekle, programı `dotnet run sayfa-suresi.cs sureler.txt` ile çalıştır ve o satırdaki ortalamayı, sayfanın aynı saatlerde ölçülen ortalamasıyla karşılaştır. Birkaç bin çağrıyla hesap yine de beşte bir oynayabilir, daha küçük bir farktan sonuç çıkarma.

Hesap ölçümden belirgin biçimde yüksekse yavaşlıklar birlikte geliyordur; servislerin ortak neyi beklediğini ara. Düşükse sayfanın kendi işi vardır ya da çağrılar aynı anda yola çıkamıyordur. Çağrıları sunucu yerine tarayıcı yapıyorsa ikincisi kolayca olur: tarayıcı, HTTP/1.1 ile aynı adrese altıdan çok bağlantı açmaz, yirmi isteğin on dördü sırada bekler. Yavaşlıkların hiç aynı açılışa düşmemesi de hesabı düşük bırakır, ama bu daha seyrek görülür.

Programa verdiğin süreler, izleme ekranındaki yirmi satır gibi, çalışan servislerden geldi. Henüz yazılmamış bir sistemin izleme ekranı yok, ölçemezsin. Ölçmeden onun hakkında ne söyleyebilirsin?

## Kaynakça

- Dean, J. & Barroso, L. A. (2013). *The Tail at Scale*. Communications of the ACM 56(2), s. 74-80. [doi:10.1145/2408776.2408794](https://doi.org/10.1145/2408776.2408794). Okunan kopya: [PDF](https://www.barroso.org/publications/TheTailAtScale.pdf).
- *Kendi ölçümlerimiz.* 24 Aralık 2026. Intel Core i7-11800H (16 mantıksal işlemci), Windows 11, .NET 10.0.13. Komut `YirmiSurec.exe sayfa acilis`, 20.000 açılış; servisler de sayfa da aynı makinede çalıştı, arada gerçek bir ağ yoktu. Makinede başka işler de çalışıyordu, yük %88'di. Aynı denemenin 6.000 açılışlık ikinci bir koşusunda ortalama 429 ms çıktı.
