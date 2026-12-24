---
article_id: "article_6e8187da-ce50-4223-a832-014cbeed66ed"
slug: "sekiz-cekirdek-tek-cekirdekten-nasil-yavas-olur"
source_hash: sha256:955ab8cd4dd41e6f80015789a34c9aab73ef4a842f7295b1bfb48fa6e0ce6c7a
approved_at: 2026-12-24
explains: ["önbellek tutarlılığı", "yanlış paylaşım", "satır sahipliği"]
relies_on: ["önbellek satırı"]
---

Birden çok çekirdek aynı önbellek satırına sık sık yazıyorsa, her biri kendi değişkenine dokunsa bile sırayla çalışır; çünkü bir satıra aynı anda yalnız bir çekirdek yazabilir.

Bir sayım sekiz iş parçacığına bölünmüş. Her iş parçacığı sekiz milyon artırımın bir milyonunu yapıyor ve yalnız kendi sayacına yazıyor. Sayaçlar yan yana duran sekiz `long`. Artırımlar `Interlocked.Increment` ile; `lock` yok, döngüde başka iş yok. Tek iş parçacığı aynı artırımları 43 milisaniyede bitiriyor. Sekizi, bunun sekizde birinde bitirir mi?

115 milisaniye sürüyor, tekin 2,7 katı. Bellek, çekirdeklerin önbelleklerine 64 baytlık satırlarla gelir; denemede dizi bir satırın başından başladığı için sekiz sayacın hepsi tek satırdaydı. Aynı satırın kopyası birkaç çekirdekte birden durabilir. Eskimiş bir kopya okunmasın diye donanım, yazacak çekirdeğe satırın tamamını verir ve öteki kopyaları geçersiz kılar. Bu düzene önbellek tutarlılığı, yazma hakkının o an tek çekirdekte olmasına satır sahipliği denir. Satır bizde yaklaşık 40 nanosaniyede bir el değiştirdi; alan çekirdek iki üç artırım yapıp onu kaptırıyor, satır yoldayken kimse artıramıyor. Tek iş parçacığı da artırımları birbiri ardınca yapıyordu, ama satır hep ondaydı. Sayaçları ayrı satırlara koyunca aynı komutlar 8 milisaniyede bitti. Programda kimsenin paylaşmadığı verinin, aynı satıra düştüğü için donanımda paylaşılmasına yanlış paylaşım denir.

Dizi satırın ortasından başlarsa dört sayaç bir satıra, dördü ötekine düşer. İki satırın iki ayrı sahibi olabildiğinden süre kâğıtta yarıya, ölçümde 0,58 katına iner. `new long[8]` yazınca dizinin nereden başlayacağını sen seçmezsin; aynı program iki çalıştırmada bu yüzden farklı sürebilir.

Çare, her iş parçacığının toplamını yerel bir değişkende tutup diziye sonda bir kez yazması. Ara değer gerekiyorsa 1.000 kayıtta bir eklersin; görünen toplam biraz geriden gelir, süreç çökerse birikmiş pay kaybolur. Her artırım anında görünecekse sayaçları ayrı satırlara koyarsın. Bütün iş parçacıkları gerçekten aynı sayacı artırıyorsa çevresine boşluk koymak yetmez, sayacı parçalara bölüp okurken toplarsın.

Gerçek döngüde artırımların arasına başka iş girer. Her iş parçacığı 150 nanosaniyede bir artırıyorsa ayrı satırlarda bu sürede sekiz artırım biter. Tek satırdaysa satır, sahibi araya giren işi yaparken başka çekirdeğe gider, bu yüzden her gelişinde tek artırım yapılır; sekizi 8 × 40, yani 320 nanosaniye tutar. Hesapta 2,1 kat; araya yapay iş koyunca 2,3 kat ölçtük. Tek iş parçacığı aynı sekiz artırımı 1.200 nanosaniyede yapacağından sekizi yine hızlı görünür ve kayıp göze çarpmaz.

Kendi döngünde de aynı satıra yazan iş parçacığı sayısını 40 nanosaniyeyle çarp, bir iş parçacığının iki yazması arasındaki süreye böl. Sonuç 1'i aşıyorsa satır yetişemiyordur, sayaçları ayır. 0,1'in altındaysa dokunma; her adımında veritabanına giden bir döngü oraya düşer. Arada iki hâli de ölç. 40 bizim makinenin sayısı, 0,1 de başka makineler için bıraktığımız pay.

Kimse yazmıyorsa veri yan yana durabilir, her çekirdek kendi kopyasından okur. Aynı satırda sık yazılan bir alan varsa okuyanlar da bekler, o alanı ayırırsın. Artırım düz `++` ise çekirdek, satırı beklerken yazmaları kısa bir süre kendi içinde tutabilir, belki bu yüzden ceza küçülür; yan yana sayaçlar o zaman bizde tekten bazen hızlı, bazen yavaş çıktı.
