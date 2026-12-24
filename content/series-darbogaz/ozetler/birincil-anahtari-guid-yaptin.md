---
article_id: "article_e91d685b-44cf-4eda-8374-cdbcf3fafce1"
slug: "birincil-anahtari-guid-yaptin"
source_hash: sha256:e90806dd5644871b72b7467ba3de564fea795bdef77eb6a8cb774e749308e64c
approved_at: 2026-12-24
explains: ["sayfa bölünmesi", "yazma yerelliği", "LSM ağacı"]
relies_on: ["ıska oranı", "önbellek satırı"]
---

Satırları anahtar sırasıyla tutan bir tabloda eklemenin bedelini, art arda gelen satırların kaç ayrı sayfaya düştüğü ve bu sayfaların bellekte olup olmadığı belirler.

Bir servis iki tabloya biner satırlık yığınlarla kayıt ekliyor. Satırlar 200 bayt, sayfalar 8 KB. Tabloların birinde anahtar artan bir sayı, ötekinde uygulamanın verdiği rastgele GUID. Bellekte her tablonun 165 MB'lık sayfası durabiliyor, kimse sorgu çalıştırmıyor. Tablolar 1.350.000 satırdan 1.500.000 satıra çıkarken diskten kaç sayfa okunur? Ekleme yazma işi olduğuna göre hiç mi?

SQL Server'daki denemede artan anahtar için 1, GUID için 96.600 sayfa okundu. Artan anahtarda yeni satır hep sondaki sayfaya gider, o dolunca boş bir yenisi açılır. Tablo belleğe sığmasa da eski sayfalara dönen olmaz. Yazmaların böyle az sayıda sayfada toplanmasına yazma yerelliği denir. Rastgele GUID'in yeri ise tablodaki iki değerin arasıdır ve herhangi bir sayfaya düşebilir. O sayfada başka satırlar durduğu için, yeni satır araya konmadan önce sayfanın belleğe gelmesi gerekir.

Sayı kâğıtta da çıkar. Dolu bir sayfaya satır gelince veritabanı oradaki satırların yaklaşık yarısını yeni bir sayfaya taşır. Sayfa bölünmesi denen bu işten sonra sayfalar yarı boş başlayıp yeniden dolar; GUID tablosunda ortalama %69 doluydular. 1.425.000 satır böylece 51.800 sayfa tutar. Bellekteki 21.120 sayfa bunun %41'idir; aranan sayfanın bellekte bulunmama olasılığı, yani ıska oranı %59 olur. Bin satırın ancak 10 kadarı, yığındaki başka bir satırın zaten istediği sayfaya düşer; dokunulan 990 sayfanın 584'ü diskten gelir. 150 yığında 87.600 eder, ölçüm bunun %10 üstünde çıktı. Aynı hesaba göre tablo 580.000 satıra kadar belleğe sığar ve okuma gerekmez. Denemede de okuma o sıralarda başladı, yığınların süresi onunla birlikte uzadı. Biner biner göndermek de kurtarmaz, çünkü neredeyse her satır ayrı bir sayfa ister.

Suç GUID'in uzunluğunda olsaydı SQL Server'ın sıralamasında hep artan GUID'ler de okuturdu; onlarla 18 sayfa okundu. EF Core, boş bıraktığın GUID anahtara böyle bir değer verir. `Guid.NewGuid()` yazarsan rastgeleye dönersin; `Guid.CreateVersion7()` da zamanla başladığı hâlde o sıralamada dağınık kalır. Kendi tablona küçük yığınlarla ekliyorsan ıska oranını saniyede eklenen satırla çarp, diskinin kaldırabildiği okuma sayısıyla karşılaştır. Disk kaldırıyorsa ya da tablo belleğe sığıyor ve sığmaya devam edecekse rastgele anahtar kalabilir; yalnız daha çok yer kaplar ve işlem günlüğüne daha çok yazar. Değer dışarıya verildiği için rastgele olmak zorundaysa satırları artan sayıya göre dizip GUID'i ayrı bir indekse koyarsın; satırın tamamını taşımayan bu dar indeks belleğe çok daha uzun süre sığar.

Satırlar toplu geliyorsa hepsini tek yığında, anahtara göre sıralayıp eklemek de okumayı azaltır. Aynı sayfaya düşen satırlar art arda geldiği için sayfa bir kez okunur; 150.000 satırda, tek koşuda, okuma 2,6 kat azaldı. LSM ağacı bu biriktirmeyi deponun kendisine yaptırır: yeni satırları bellekte toplar, sıralı parçalar hâlinde yazar, parçaları arka planda birleştirir. Karşılığında okurken birden çok parçaya bakmak gerekebilir, birleştirme de aynı satırları yeniden yazar. Yazma okumadan çok fazlaysa, anahtar rastgele kalmak zorundaysa ve ayrı indeks de belleğe sığmıyorsa seçilir.

Az sayfaya dokunmak her zaman iyi değildir. Onlarca bağlantı artan anahtarlı tabloya birden eklerse hepsi aynı sayfayı bekleyebilir; sekiz çekirdeğin aynı önbellek satırına yazarken sıraya girmesi gibi. Biz bunu denemedik; Microsoft'a göre genellikle on altı ve üstü işlemcili sunucularda görülür. Önce indeksin `OPTIMIZE_FOR_SEQUENTIAL_KEY` seçeneğini açarsın. Yetmezse anahtarın başına numaranın 16'ya bölümünden kalanı koyarsın; eklemeler tablonun tamamına yayılmadan 16 sayfaya bölünür ve o sayfalar bellekte kalır.
