---
article_id: "article_cfd02c46-3bbc-4e8b-a354-8015844789a5"
slug: "bol-ve-yonet-kazanc-nereden-gelir"
source_hash: sha256:43800bea5a95361b09ba1210855216e802c81323791d19552b49a7f7d7d35d03
approved_at: 2026-12-24
explains: ["böl ve yönet", "karatsuba yöntemi", "medyan"]
relies_on: []
---

Bir problemi parçalara bölmek işi kendiliğinden azaltmaz; kazanç, parçaların toplam işi bütünü doğrudan çözmekten az kaldığında ve cevapları birleştirmek bu farkı yemediğinde gelir. Problemi bölen, parçaları aynı yöntemle çözen ve cevapları birleştiren bu desenin adı **böl ve yönet**tir.

1.000 basamaklı iki sayıyı okuldaki gibi çarpmak, her basamak her basamakla çarpıldığı için 1.000.000 tek basamaklı çarpım ister. Sayıları ortadan bölersen dört parça çarpımı çıkar. 500 basamaklı bir çarpım işin yarısını değil dörtte birini, yani 250.000 çarpımı ister; dört tanesi yine 1.000.000 eder. Boyun küçülmesinden kazandığını parça sayısı geri alır. İşi yine n² ile büyüyen basit bir sıralamada ise bölünce yalnız iki parça çıkar; aynı hesap 2 × 1/4, yani yarım verir ve bölmek kazandırır.

Kazanmanın bir yolu daha az parça çıkarmaktır. 12|34 ile 56|78'i çarparken ortadaki basamaklar için 12 × 78 + 34 × 56 gerekir. Karatsuba yöntemi, bu iki çarpımın yalnız toplamının gerekmesinden yararlanır. (12 + 34) × (56 + 78) = 6.164'ten, zaten hesaplaman gereken 12 × 56 = 672 ile 34 × 78 = 2.652'yi çıkarırsan aradığın 2.840 kalır. Dört yerine üç çarpım yetince 1.000 basamakta iş 750.000'e, dörtte üçüne iner. Her parça da aynı biçimde bölündüğü için bu oran her seviyede yeniden çarpılır: 1.024 basamağı tek basamağa kadar bölersen 1.048.576 çarpım 59.049'a, yaklaşık 18'de birine düşer. Karşılığında toplamalar artar, o yüzden gerçek hızlanma 18 kattan epey küçüktür.

Bir başka yol daha küçük parça bırakmaktır. Sıralansa tam ortada duracak elemanı, yani medyanı ararken bir eleman seçer, ötekileri ondan küçükler ve büyükler diye ayırır, yalnız aradığının bulunduğu tarafa inersin. Ayıran elemanı beşerli grupların medyanlarının medyanı olarak seçersen grupların yaklaşık yarısında en az üç eleman ondan küçük, öteki yarısında en az üçü büyük çıkar; hangi tarafa inersen in, elemanların en az yaklaşık onda üçü elenir. Ayıranı bulmak beşte bir boyda, kalan tarafa inmek en çok yaklaşık onda yedi boyda iş çıkarır. Her seviyenin işi bir öncekinin yaklaşık onda dokuzunu geçmediği için toplam n ile orantılı kalır.

Son yol birleştirmeyi ucuzlatmaktır. Düzlemdeki noktaların çevresine gerilen lastiğin çizdiği çokgeni ararken, sol ve sağ yarının çokgenlerini üstten ve alttan bağlayan iki doğru gerekir. Bunları bütün nokta çiftlerini deneyerek ararsan toplam iş n² ile büyür. Çokgenlerin çevresinde, üst bağlantının iki yarının arasındaki yüksekliğini hep artıran, alttakininkini hep azaltan yönde yürürsen geri dönmezsin. Her seviyenin birleştirmesi n ile, log n seviyenin toplamı n log n ile büyür.

Aynı alt problem tekrar tekrar çıkıyorsa bölmek zarar bile verir. Her Fibonacci sayısını önceki ikisinin toplamı diye hesaplayan program, otuzuncuyu bulurken on beşinciyi 987 kez hesaplar. Birleştirme bütünü baştan çözmek kadar pahalıysa da emek boşa gider: iki yarının medyanını bilmek bütünün medyanını vermez, elemanlara yeniden bakmak da medyanı bölmeden aramak kadar iştir. Girdi küçükken ise çağrı açmanın sabit yükü kazancı aşar; bu yüzden kütüphaneler belli bir boyun altında bölmeyi bırakıp basit yönteme geçer.
