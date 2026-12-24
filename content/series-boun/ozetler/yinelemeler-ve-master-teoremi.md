---
article_id: "article_b66ec8dc-ab87-4a3e-a513-10b6e7835522"
slug: "yinelemeler-ve-master-teoremi"
source_hash: sha256:3353df4914d38deee63cfe54cc144d35feff57da289840db4468e498ed0a2de8
approved_at: 2026-12-24
explains: ["yineleme bağıntısı", "master teoremi", "özyineleme ağacı"]
relies_on: ["özyineleme", "birleştirmeli sıralama"]
---

Kendini çağıran bir algoritmanın maliyetini, işin çağrı ağacının neresinde biriktiği belirler: en üstte, en alttaki parçalarda ya da her seviyede eşit.

Böyle bir maliyet kendi cinsinden yazılır. T(n) = a · T(n/b) + g(n) eşitliği, n boyundaki işin kendini a kez çağırdığını, her çağrıya n/b boyunda bir parça verdiğini ve çağrıların dışında g(n) kadar iş yaptığını söyler. Buna **yineleme bağıntısı** denir. Birleştirmeli sıralama diziyi ikiye böler, yarıları kendini çağırarak sıralar, sonra n elemanı birleştirir. Bağıntısı kabaca T(n) = 2T(n/2) + n olur.

Bağıntı, büyüme hızını doğrudan göstermez. Onu özyineleme ağacı olarak açıp her seviyedeki işi toplarsın. 8 elemanla başla, tek elemanlık parça da 1 birim iş yapsın. En üstte 8 birim iş var. Altında 4 elemanlık iki parça, onun altında 2 elemanlık dört parça, en altta tek elemanlık sekiz parça durur. Seviyeler 8, 8, 8, 8 eder, çünkü parça sayısı ikiye katlanırken boy yarıya iner. Maliyet, bir seviyenin işi çarpı seviye sayısıdır. n'i yarılaya yarılaya 1'e log₂ n adımda inildiği için sonuç n log n mertebesindedir.

Birleştirme n² iş isteseydi seviyeler 64, 32, 16, 8 olurdu. Her seviye 128'e kalan uzaklığın yarısını kapatır. Kaç seviye eklersen ekle toplam, en üstteki işin iki katını aşmaz ve maliyet n² mertebesinde kalır. Birleştirme n'de kalıp çağrı sayısı dörde çıksaydı seviyeler 8, 16, 32, 64 olurdu. Aynı toplamı bu kez alttan yukarı okursun, maliyeti en alttaki parçaların sayısı belirler.

**Master teoremi** bütün seviyeleri toplamak yerine iki ucu karşılaştırır. Üst uçtaki iş g(n)'dir. Alt uçtaki parça sayısı, her seviyede bir kez daha a ile çarpılarak n^(log_b a)'ya ulaşır. Parçalar yarılanırken bu, iki çağrıda n, dört çağrıda n² eder. Büyük olan uç sonucu verir. İkisi aynı mertebedeyse ya da üst uç yalnız bir logaritma çarpanı kadar büyükse seviyelerin çoğu en üsttekinin mertebesinde kalır, sonuç da g(n) çarpı log n olur. Bir ucun tek başına kazanması için aradaki fark n'in bir kuvveti kadar olmalıdır. Ancak o zaman seviyeler sabit bir oranla büyür ya da küçülür ve toplam, bir ucun sabit bir katında kalır. Üst uç kazanıyorsa alt seviyenin gerçekten sabit bir oranla küçüldüğüne ayrıca bakarsın; g bir polinomsa bu kendiliğinden sağlanır.

T(n) = 2T(n/2) + n/log₂ n iki hâle de uymaz, çünkü üst uç alttakinden yalnız bir logaritma çarpanı kadar küçüktür. Boy her yarılandığında logaritması 1 azalır, n = 2²⁰ iken seviyeler n/20, n/19, n/18 diye n'e kadar büyür. Ne eşittirler ne de aralarında sabit bir oran vardır. Teorem cevap vermez, toplamı kendin alırsın. Parçaların boyları birbirinden farklıysa, çağrı sayısı n'e göre değişiyorsa ya da boy bir çarpanla değil sabit bir miktarla küçülüyorsa da teorem geçmez.

Son durumda sonucu çağrı sayısı belirler. Hanoi kulelerinde n disk 2T(n − 1) + 1 hamle ister. Boy birer birer indiği için parça sayısı n − 1 kez ikiye katlanır ve sonuç 2ⁿ mertebesine çıkar. Boy yarılansaydı katlanma yalnız log₂ n kez olurdu. Tek çağrılı T(n − 1) + n ise bir zincirdir, 1'den n'e kadar olan sayıların toplamını, yani n² mertebesini verir.
