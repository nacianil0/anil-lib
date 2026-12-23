---
article_id: "article_4e58c1b7-62da-4a39-b0f1-8c37e29d5a61"
slug: "bilimde-yapay-zeka-kesif-araci-olarak-llm"
source_hash: sha256:fd5753033b22b288ca8a2909e6b7c0d8ccf3d74a92dbeee6ca80c1b594d20da5
approved_at: 2026-12-24
explains: ["bilimsel aday", "yanlış çıkarabilen sınama", "rastgele örneklem"]
relies_on: ["model", "dil modeli"]
---

Modelin yeni bilimsel önerisi, onu yanlış çıkarabilecek bir sınamadan geçene kadar yalnızca bir adaydır.

Bir robotik laboratuvar düşün. Hesap yeni bir madde öneriyor. Robot tozu hazırlıyor, X ışını tutup atomların dizilişinden doğan deseni ölçüyor, desen öngörülene uyuyorsa "oldu" diyor. 2023'te böyle bir laboratuvar 17 günde 41 yeni madde bildirdi. Kimyacılar aynı desenlere başka bir soru sordu: bunlar zaten bilinen bir maddeye de uyuyor mu? Ürünlerden birinde öngörü nikel ile antimonu ayrı yerlere koyuyordu. Öyle olsaydı ışın, belli bir açıda güçlü biçimde yansıyacaktı. O yansıma yoktu. Desen, iki elementin aynı yerleri paylaştığı ve 2003'ten beri bilinen bir maddeye uyuyordu. Laboratuvarın yazarları da sonradan "yeni" sözünün yalnızca robotun sistemi için yeni demek olduğunu açıkladı.

Robotun sınaması hayır diyebiliyordu, ama "bu madde yeni" iddiasını yanlış çıkarabilecek bir soru sormuyordu. Bir ölçüm birden çok açıklamaya uyabilir; "beklediğime uyuyor mu" sorusuna gelen evet, öteki açıklamaları elemez. Bu yüzden sınama, iddia yanlışsa bunu gösterecek biçimde kurulmalı. Modelden bağımsız da olmalı. Desen öngörülen yapıya uymayınca araştırmacılar bazı ürünlerde elementlerin karıştığı bir yapıyla yeniden karşılaştırma yaptı ve sonucu yine başarı saydı. Ölçüt öneriyi kurtaracak biçimde esnetilirse yanlış öneri de sınavı geçer.

Böyle bir sınama aday sayısına da yetişmeli. Güçlü bir model daha iyi adaylar bulur, ama hangisinin doğru olduğu yine sınamayla anlaşılır. Başka bir çalışmada hesap 381 bin yeni madde öngördü. Robot günde yaklaşık 3,4 hedef deniyordu; bu hızla listenin tamamı 300 yıl kadar sürer.

Bunun üç çıkışı var. Sınamayı bir programa yazabiliyorsan aday sayısını istediğin kadar büyütebilirsin: program her adayı dener, dil modelinin uydurduğu yanlışlar orada düşer. Sınamayı insan yapıyorsa aday sayısını kısarsın. Düğümleri, yani iki ucu birleştirilmiş ipleri inceleyen matematikçiler modelden tek bir ipucu aldı: onları ayırt etmeye yarayan iki tür sayı birbirine bağlı olabilirdi. İlk sanıları büyük veri kümelerine uyduğu hâlde karşı örnekle düştü; düzeltilmişini kanıtladılar. Liste zaten çok uzunsa rastgele bir örneklem sınarsın. 100 kaydın yarısı tutarsa, seçimin rastlantı payıyla listenin kabaca yüzde 40 ile 60'ı tutuyor demektir. Bu oran, önündeki tek kaydın doğru olup olmadığını söylemez.

Sınama herkes için aynı ve hazırsa farkı modelin gücü yaratır. Proteinlerin üç boyutlu biçimini tahmin etme yarışmasında bütün yöntemler, sonucu gizlenmiş aynı deneylerle karşılaştırıldı. En iyisinin tipik hatası bir atomun eninden küçüktü, ikincininki bunun yaklaşık üç katıydı. Program da yalnız ona yazılan soruyu denetler; soru yanlış kurulduysa sınavı geçen cevap işe yaramaz. Üretme ile sınama maliyetini karşılaştırmak işin nerede tıkanacağını gösterir, ama hangi bilimin ne kadar ilerleyeceğini söylemez.
