---
article_id: "article_431a796e-732b-4c24-98e9-4c4a966ca75f"
slug: "asimptotik-analiz-tanimlar-ve-ispatli-karsilastirma"
source_hash: sha256:caa88e39ac5bd0131f2c3ad5679cdba6dcc81ca35b10f7009c06556f533c3f49
approved_at: 2026-12-24
explains: ["alt sınır", "sıkı sınır"]
relies_on: ["big-o", "sabit çarpan", "en kötü durum"]
---

"Bu iş en çok n² gibi büyür" sözü, ancak iki sayıyı baştan verebiliyorsan bir şey söyler: maliyet n²'nin kaç katını aşmayacak ve bu hangi girdiden sonra geçerli olacak. Büyüme hızına üst sınır koyan Big-O gösteriminin tanımı da budur. Bir sabit kat ve bir eşik seçersin; eşikten sonraki her n'de maliyet o katı aşmamalıdır.

İki sayı girdiden önce, bir kez seçilir. Katı her n için yeniden seçebilseydin n² bile "n gibi büyüyor" sayılırdı, çünkü kat yerine n yazardın ve n² ≤ n · n hep tutardı. Her maliyete uyan bir iddia da n ile n²'yi ayıramaz.

İspatlamak, bu iki sayıyı göstermektir. Bir algoritma 3n² + 100n + 10 adım atsın. n en az 1 iken 100n, 100n²'yi aşmaz; 10 da 10n²'yi aşmaz. Toplam en çok 113n² eder, yani kat 113 ve eşik 1 iddiayı ispatlar. Daha küçük bir kat istersen küçük terimlerin ezilmesini beklersin: n en az 10 iken 100n en çok 10n², 10 da en çok n² eder ve 14 kat yeter. n = 9'da henüz yetmez, 1.153 adım 1.134'ü aşar. Tutan tek bir ikili yeter, en iyisini aramazsın.

Çürütmek tersini ister. Hangi kat ve eşik verilirse verilsin, eşikten sonra onu aşan bir girdi bulursun. Biri n²'nin n gibi büyüdüğünü söyleyip kat olarak 100, eşik olarak 3 verirse n = 101'i gösterirsin: 10.201, 10.100'den büyüktür. Daha büyük bir kat ya da eşik de onu kurtarmaz. n² ≤ kat · n eşitsizliğini n'ye bölünce n ≤ kat kalır ve n, sabit her sayıyı eninde sonunda aşar.

Big-O yalnız üstten tutar. Hiç büyümeyen bir maliyet de en çok n² gibi büyür; "en az O(n²)" demek bu yüzden boştur. Alttan tutan iddiaya **alt sınır** denir ve Ω ile yazılır: maliyet, eşikten sonra n²'nin seçtiğin pozitif bir katının altına inmez. Örnekteki maliyet 3n²'nin altına hiç inmiyor. İki sınır birlikte tutunca **sıkı sınır** olur ve Θ ile yazılır; 3n² + 100n + 10, Θ(n²)'dir.

İki maliyeti karşılaştırmanın kısa yolu, birini ötekine bölmektir. Örnekteki maliyetin n²'ye oranı 3'e iner, yani bir yerden sonra 1,5 ile 6 arasında kalır. Bunlar aradığın alt ve üst katlardır; oran hangi pozitif sayıya yaklaşırsa yaklaşsın böyle iki kat bulunur ve iki maliyet aynı hızda büyür. Oran sıfıra iniyorsa bölünen daha yavaş büyür. İnip çıkıyorsa bu yol cevap vermeyebilir, tanıma dönersin.

Büyüme sınıfı, küçük girdide kimin daha az iş yaptığını söylemez. 1000n, n²'den yavaş büyür, ama n = 100'de biri 100.000, öteki 10.000 adımdır; sıra ancak n = 1000'de değişir. O noktayı bulmak için iki maliyetin kendi sabitlerini bilmen ya da ölçmen gerekir. "O(n²)" hangi girdilerden söz ettiğini de söylemez. Eklemeli sıralamanın karşılaştırma sayısı sıralı dizide n gibi, ters sıralı dizide n² gibi büyür. Bu yüzden önce durumu, sonra sınırı yazarsın: "en kötü durumda Θ(n²)".
