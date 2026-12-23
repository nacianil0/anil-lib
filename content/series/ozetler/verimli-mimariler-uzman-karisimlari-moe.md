---
article_id: "article_a22c61d9-5173-4fba-9d99-5cb178d0129e"
slug: "verimli-mimariler-uzman-karisimlari-moe"
source_hash: sha256:e3b3e90beb3b430bdf379f82f868ca349fc61644a90b82fb2c7ce9a0460914eb
approved_at: 2026-12-24
explains: ["uzmanlar karışımı", "kapı ağı"]
relies_on: ["parametre", "token", "kayıp", "dikkat", "katman", "ileri beslemeli katman", "blok"]
---

Bir dil modelinin ne kadar parametre taşıdığı ile her token için ne kadar hesap yaptığı birbirinden ayrılabilir. Olağan, yani yoğun bir modelde ikisi birlikte büyür: her token bütün parametrelerden geçer, modeli iki katına çıkarmak token başına işi de iki katına çıkarır. **Uzmanlar karışımı** bu bağı koparır.

Bağın koptuğu yer ileri beslemeli katmandır. Bloğun parametrelerinin çoğu oradadır ve katman bir bellek gibi çalışır: satırları belli örüntülere tepki verir. Bir token bu örüntülerin yalnız bir kısmına uyar, yoğun katman yine de hepsini hesaplar. Belleği parçalara ayırıp token'ı ona uyan parçalara gönderirsen çok şey saklar, az şey hesaplarsın. Katman her token'ı komşularına bakmadan işlediği için bu ayırma öteki token'ların oradaki hesabını bozmaz.

Mistral 7B, 7,2 milyar parametreli yoğun bir model. Aynı boyutlarla kurulan Mixtral'da ileri beslemeli katmanın yerini, her biri o katman kadar geniş ve kendi parametrelerini öğrenen sekiz uzman alır. Küçük bir kapı ağı her token için uzmanlara puan verir, en yüksek puanlı ikisi çalışır, çıktıları bu puanlara göre tartılıp toplanır. Katmanın parametresi sekiz, hesabı iki katına çıkar. Dikkat katmanları çoğalmadığı için modelin bütününde artış daha küçüktür: toplam 46,7 milyar (6,5 kat), token başına çalışan 12,9 milyar (1,8 kat).

Doğru parçayı seçmeyi de model öğrenmek zorundadır ve bu iş kendi hâline bırakılırsa bozulur. Yalnız seçilen uzman eğitilir; eğitilen iyileşir, iyileşen daha çok seçilir, geri kalanlar bir şey öğrenmeden yer kaplar. Bu yüzden yük dağıtılır. Kayba eklenen bir dengesizlik cezası iyi tahmin hedefiyle yarışır; uzman başına token sınırı konursa, seçtiği uzmanların hepsi dolu olan token o katmanı hiçbir uzmanın katkısını almadan geçer.

Token başına aynı işi yapacak boyda kurulan uzmanlı ve yoğun iki modelden uzmanlı olanı, ötekinin başarısına üçte bir token'la, yani üçte bir işlemle ulaştı. Süre ise ancak yarıya indi, farkı bellek yükü yedi. Hangi token'ın nereye gideceği önceden bilinmediği için bütün uzmanlar hazır bekler: Mixtral, parametre başına 16 bitle yaklaşık 93 GB yer ister, tek bir token için bunun dörtte birinden biraz fazlasını okur. Model kartlara bölünürse token'lar her katmanda uzmanlarının kartına gidip gelir. Bir uzmanı okumanın maliyetini de yalnız ona düşen token'lar paylaşır: aynı anda çok istek varsa pay küçülür, azsa kart birkaç token için okunan uzmanları bekler.

Kazancın sürmesi eğitimin uzunluğuna bağlıdır. Sekiz uzmandan ikisi seçiliyorsa bir uzman token'ların ortalama dörtte birini görür. Token sayısı sabitken uzman ekledikçe her birinin payı küçülür, fazladan parametre öğrenecek örnek bulamaz. Ters uçta, bellek sabit ve eğitim bütçesi ona göre çok büyükse uzmanların token sıkıntısı kalmaz, ama yoğun model aynı belleğe sığan parametrelerin hepsini her token için çalıştırır ve öne geçer. Her token'ın tek uzmana gittiği modellerle 24 GB'lık bir kart için yapılan hesapta en iyi düzen, 10²² işlemlik eğitimde dört uzman, on katı bütçede yoğun modeldi.
