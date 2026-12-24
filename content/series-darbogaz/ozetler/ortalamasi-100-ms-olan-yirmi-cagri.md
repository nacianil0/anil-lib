---
article_id: "article_9c4ef2dd-362d-422b-a3d6-18c150fbd687"
slug: "ortalamasi-100-ms-olan-yirmi-cagri"
source_hash: sha256:ebfb14ad1acb8d172ffd6b3dc3f9971bf5fe4ba06788b86b3146da917ebff87b
approved_at: 2026-12-24
explains: ["dağılım", "yüzdelik", "kuyruk gecikmesi", "yedek istek"]
relies_on: []
---

Birçok servisi aynı anda çağırıp hepsini bekleyen bir sayfa, en son gelen cevap kadar sürer; bu yüzden tek bir serviste seyrek görülen yavaşlık, sayfada sık görülür.

Bir özet sayfası yirmi servise birden istek gönderiyor. Her serviste yüz çağrıdan 99'u 80 ms, biri 2.080 ms sürüyor, yani ortalama 100 ms. Servisler birbirinden bağımsız yavaşlıyor. Süreler toplanmadığına göre sayfa da ortalama 100 ms'de mi açılır? Karar vermeden önce yüz açılışın kaçına yavaş bir çağrı düşeceğini düşün.

Yüz açılışta 2.000 çağrı yapılır ve bunların 20'si yavaştır. Birkaçı aynı açılışa rastladığından yaklaşık 18 açılış yavaş kalır. İçinde bir yavaş çağrı da olsa üç de olsa o açılış 2.080 ms sürer, çünkü hepsi aynı anda beklenir. Tam hesapta yirmi çağrının birden hızlı olma olasılığı, 0,99'un yirmi kez kendisiyle çarpımı, yani 0,818'dir; kalan %18,2 yavaş açılışların payıdır. Ortalama 80 + 0,182 × 2.000 = 444 ms eder. Süreleri bizim ayarladığımız yirmi servisle 452 ms ölçtük. 100 ms cevabı, her çağrısı 100 ms süren servislerde doğru olurdu; ortalamaya bakarak iki durumu ayıramazsın.

Ayırmak için sürelerin dağılımına, yani hangi sürenin ne sıklıkta görüldüğüne bakarsın. Yüzdelik bunu tek sayıyla söyler: 90. yüzdelik, ölçümlerin en az %90'ının aşmadığı en kısa süredir. Tek serviste bu 80 ms'dir. Sayfada 80 ms'lik açılışlar %82'de bittiği için 2.080 ms olur. Dağılımın seyrek ve uzun ucundan gelen yavaşlığa kuyruk gecikmesi denir.

Sayfanın 444 ms'si iki parçadır: bir kez ödenen 80 ms'lik tipik süre ve yavaş çağrıların getirdiği 364 ms. Tipik süreyi 40 ms'ye indirirsen sayfa 404 ms olur, yavaş çağrıların payını %1'den %0,5'e indirirsen yavaş açılışlar %9,5'e, sayfa 271 ms'ye iner. Kendi sayfanda iki parçayı hesapla, büyük olandan başla. Yavaş çağrı 2.000 yerine 200 ms ekleseydi parçalar 80 ve 36 ms olur, tipik süre öne geçerdi. Yavaş çağrı yine 2.000 ms eklerken çağrılar sırayla yapılsaydı da büyük parça tipik süre olurdu: 20 × 80 = 1.600 ms'ye karşı, yavaş çağrılardan gelen 400 ms.

Yavaş çağrıyı beklemeyebilirsin de. 200 ms'de gelmeyen cevabın yerini boş bırakırsan açılışların %18'inde bir parça eksik görünür, ama hiçbiri 200 ms'yi geçmez. Eksik kabul edilmiyorsa 150 ms'de dönmeyen çağrı için servisin başka bir örneğine yedek istek gönderip ilk gelen cevabı kullanabilirsin. Yavaş açılışların neredeyse hepsi 150 + 80 = 230 ms'de biter, istek sayısı %1 artar. Bunun için isteğin iki kez çalışması zararsız olmalı, yavaşlık da isteğin kendisinden gelmemeli.

Bu sayılar servislerin ayrı ayrı yavaşlamasına dayanıyor. Yirmisi de aynı veritabanını bekliyor ve onunla birlikte yavaşlıyorsa yavaş çağrılar aynı açılışta toplanır, açılışların yalnız %1'i yavaş kalır ve sayfanın ortalaması 100 ms olur. Orada büyük parça yine tipik süredir; seyrek gelen 2 saniyelik açılışları azaltmak istiyorsan tek tek servislere değil, ortak veritabanına bakarsın.
