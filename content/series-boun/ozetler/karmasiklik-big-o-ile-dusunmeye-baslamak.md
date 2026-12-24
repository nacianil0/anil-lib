---
article_id: "article_bf7d6b36-de5b-4525-8028-4b3a1253cee7"
slug: "karmasiklik-big-o-ile-dusunmeye-baslamak"
source_hash: sha256:f5b8e183f4c5cfd64a2c8bc91e723b2e479fa61cddcde1a82ae471a9021f702c
approved_at: 2026-12-24
explains: ["big-o", "en kötü durum", "sabit çarpan"]
relies_on: []
---

Bir çözümün pahalı olup olmadığını kaç saniye sürdüğünden değil, girdi büyürken attığı adım sayısının nasıl arttığından anlarsın. Daha hızlı bir makine ya da başka bir dil her adımın fiyatını değiştirir, yani süreyi kabaca, girdinin boyutuna bağlı olmayan bir sayıyla çarpar. Saniyeler değişir ama girdi ikiye katlanınca işin kaç katına çıktığı aynı kalır. Bu yüzden iki çözümü hangi bilgisayarda çalışacaklarını bilmeden karşılaştırabilirsin.

Bir milyon kayıtta aynı değerin iki kez geçip geçmediğini aradığını düşün. Önce n'nin ne olduğunu söyle: burada kayıt sayısı. Sonra tekrar eden işi, yani karşılaştırmaları say. Birinci çözüm bütün ikililere bakar: ilk kaydı kalan n − 1 kayıtla, ikinciyi kalan n − 2 kayıtla karşılaştırır ve toplam n(n − 1)/2 adım atar. n ikiye katlanınca iş yaklaşık dört katına çıkar. İkinci çözüm önce kayıtları sıralar; eş değerler yan yana geldiği için komşulara bakmak yeter. İyi bir sıralama n log₂n dolayında adım atar. log₂n, n'yi 1'e inene kadar kaç kez ikiye böleceğini söyler ve bir milyon için yaklaşık 20'dir.

Saniyede bir milyar adım atan bir makinede birincisi 5 × 10¹¹ adımla sekiz dakikadan uzun, ikincisi 2 × 10⁷ adımla saniyenin yüzde ikisi kadar sürer. Birinciye bin kat hızlı bir makine verirsen yarım saniyeye iner, yine 25 kat geride kalır. Kayıt sayısı on katına çıkınca birincinin işi yüz katına, ikincininki yaklaşık on iki katına çıkar ve fark 215 kata açılır. Hızlı makine birinci çözümü ancak yaklaşık 30.000 kaydın altında öne geçirir.

Bu artış **Big-O** ile yazılır. n(n − 1)/2 için yazdığın O(n²), n yeterince büyüdükten sonra adım sayısının n²'nin sabit bir katını aşmadığını söyler. İfadenin açılımı n²/2 − n/2'dir; n büyüdükçe payı önemsizleşen n/2 atılır. ½ gibi bir **sabit çarpan** da atılır, çünkü makineyi değiştirmek süreyi böyle bir sayıyla çarpar. Big-O bir üst sınırdır; n adım atan bir çözüme O(n²) demek de yanlış olmaz, yalnız az şey söyler. Başka bir kodda da art arda gelen işleri toplarsın. İç döngü her turda aynı sayıda dönüyorsa tur sayılarını çarpar, yukarıdaki gibi değişiyorsa turları tek tek toplarsın; sonunda en hızlı büyüyeni bırakırsın.

Aynı boyuttaki iki girdi farklı sayıda adım isteyebilir. Sırasız bir listede bir değer ararsan ilk bakışta da bulabilirsin, n kaydın hepsine bakman da gerekebilir. Bu yüzden hangi girdilerden söz ettiğini ayrıca söylersin. Çoğunlukla **en kötü durum** seçilir, çünkü her girdi için geçerli bir garanti verir. Ortalama ise girdilerin nasıl dağıldığını varsayar; gerçek girdiler buna uymuyorsa geçerli olmaz. Big-O bu seçimden sonra gelir: bu aramanın en iyi durumu O(1), yani n'den bağımsız, en kötü durumu O(n)'dir.

Artışın biçimi, elindeki girdide hangi çözümün daha hızlı olduğunu her zaman söylemez. 100n, n²'den yavaş büyür; ama n = 50 iken 100n adım atan çözüm 5.000, n² adım atan 2.500 adımda biter. Girdin bu kadar küçükse ya da iki çözüm aynı biçimde büyüyorsa ikisini kendi verinle çalıştırıp süre tut.
