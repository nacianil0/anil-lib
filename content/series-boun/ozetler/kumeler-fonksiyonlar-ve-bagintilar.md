---
article_id: "article_e191a849-82e5-42ea-9ea6-9d15a88398fe"
slug: "kumeler-fonksiyonlar-ve-bagintilar"
source_hash: sha256:a69999546ccb1a7159ece35c53ba09074c42efff243f05749a7126bf29d1f97c
approved_at: 2026-12-24
explains: ["küme", "fonksiyon", "birebir", "örten", "denklik bağıntısı", "parçalanış", "kısmi sıra"]
relies_on: []
---

Bir eşlemeyi geri çevirip çeviremeyeceğini formülüne bakarak bilemezsin; hangi kümeden hangi kümeye gittiğini de bilmen gerekir. **Küme**, sırasız ve tekrarsız bir nesne topluluğudur. **Fonksiyon** ise birinci kümenin her elemanına ikinciden tam olarak bir eleman bağlar.

Anahtarları kovalara dağıtan bir hash fonksiyonu düşün. İki anahtar aynı kovaya düşebilir, yani fonksiyon birebir olmayabilir; o zaman kova numarasından anahtara dönemezsin, çünkü iki aday vardır. Boş kalan bir kova da varsa fonksiyon örten değildir ve o kovadan geriye gidecek bir anahtar bulunmaz. Birebirlik dönüşün tek sonuç vermesini, örtenlik hiçbir çıktının karşılıksız kalmamasını sağlar. Geri çevirmek için ikisi birlikte hem gerekir hem yeter. İkisi de kümelere bağlıdır: x², bütün gerçel sayılarda 2 ile −2'yi aynı yere götürür ve −1'i hiç üretmez; girdileri ve çıktıları negatif olmayan sayılarla sınırlarsan geri çevrilir, tersi kareköktür.

Aynı kovalar bir ilişki de kurar: "bu iki anahtar aynı kovaya düşüyor." Bu ilişki bütün anahtarları örtüşmeyen gruplara böler, çünkü üç koşulu sağlar. Her anahtar kendisiyle ilişkilidir (yansımalı), böylece kimse grupsuz kalmaz. İlişki iki yönlüdür (simetrik). Bir de zincirlenir: x ile y, y ile z ilişkiliyse x ile z de ilişkilidir (geçişli). İki grubun tek bir ortak elemanı olsa simetri ve geçişlilik o eleman üzerinden iki grubun bütün üyelerini birbirine bağlardı. Bu yüzden iki grup ya aynıdır ya da hiç ortak elemanı yoktur. Üç koşulu sağlayan ilişkiye **denklik bağıntısı**, çıkan bölünmeye parçalanış denir.

Koşullardan biri eksikse bu sonuç düşer. Tam sayılarda "farkı en çok 1" zincirlenmez: 0 ile 1, 1 ile 2 ilişkilidir ama 0 ile 2 değildir. 1'in ilişkili oldukları {0, 1, 2}, 2'ninkiler {1, 2, 3}; örtüşürler ama aynı değildirler, yani ortada grup yoktur.

Öteki iki koşulu koruyup simetrinin yerine iki farklı elemanın karşılıklı ilişkili olmamasını koyarsan ilişki gruplamaz, sıralar: ikisinden en çok biri ötekinden önce gelebilir. Buna kısmi sıra denir, çünkü bazı çiftleri karşılaştırmadan bırakabilir: birbirini beklemeyen iki derleme işi hangi sırayla yapılırsa yapılsın doğrudur. Yalnız doğrudan bağımlılıkları yazan liste ise henüz sıra değildir. c b'yi, b a'yı bekliyorsa c'nin a'yı da beklediği ancak zinciri izleyince çıkar; zincir başladığı işe geri dönüyorsa işler birbirinden önce gelmek zorunda kalır ve hiçbir sıra kurulamaz.
