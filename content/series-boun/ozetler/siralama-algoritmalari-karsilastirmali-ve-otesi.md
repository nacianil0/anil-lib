---
article_id: "article_4b599b29-da33-4aac-9e36-113cf9039942"
slug: "siralama-algoritmalari-karsilastirmali-ve-otesi"
source_hash: sha256:49d67f4454fb086cc300fe35a076f97e7032efe8777c4e7bf4a622e4b7e1578e
approved_at: 2026-12-24
explains: ["birleştirmeli sıralama", "hızlı sıralama", "kararlılık", "eksen", "radix sıralaması"]
relies_on: ["heap", "en kötü durum", "dizi"]
---

İki sıralama yöntemi aynı hızda, n log n ile büyüyüp yine de birbirinin yerine geçmeyebilir. Ayıran üç soru var: en kötü girdide de bu sürede bitiyor mu, ikinci bir dizi istiyor mu, eşit değerli kayıtları geldikleri sırada bırakıyor mu? Sonuncusuna **kararlılık** denir.

Ada göre dizili bir liste düşün: Ada 2, Boran 1, Cem 2, Deniz 1. Bunu sayılara, yani notlara göre sırala. Kararlı yöntem Boran, Deniz, Ada, Cem verir. Kararsız yöntem Deniz'i Boran'ın önüne geçirebilir; not sırası doğrudur, ama ad sırası bozulur.

Birleştirmeli sıralama diziyi ikiye böler, yarıları aynı yolla sıralar, sonra birleştirir. İki sıralı yarıda kalanların en küçüğü birinin başındadır; hep iki başa bakıp küçüğünü yazarsın ve n eleman n adımda birleşir. n elemanı teke indirmek log₂ n yarılama ister. Her katta parçaların toplam işi n'dir; n log n buradan çıkar ve girdi ne olursa olsun değişmez. Eşitlikte soldakini yazdığı için kararlıdır. Bedeli ikinci dizidir.

Hızlı sıralama ikinci diziyi istemez. Eksen denen bir eleman seçer, küçükleri bir yanına, büyükleri öbür yanına geçirir; eksen yerine oturur, iki yan ayrı ayrı sıralanır. Bölmeler dengeliyse süre n log n'dir. Sıralı bir dizide hep ilk elemanı eksen seçersen bir yan her seferinde boş kalır ve iş n²'ye çıkar. Ekseni rastgele seçmek, değerler farklıysa, bunu ender bir şanssızlığa çevirir. Eşit değer çoksa eşitleri iki yana dağıtmak gerekir, yoksa yine bir yan boş kalır.

Heapsort, diziyi en büyüğü hep başta tutan bir heap'e çevirir ve en büyüğü art arda sona koyar. Her seferinde heap'i log n mertebesinde adımla onardığı için garantiyi verir, ikinci dizi istemez, ama bellekteki sayılarda çoğu zaman hızlı sıralamadan yavaştır. Hızlı sıralama da heapsort da eşitlerin sırasını bozabilir. Garanti ve sıra şartsa birleştirmeli, garanti şart ve bellek darsa heapsort seçilir.

Yalnız karşılaştıran hiçbir yöntem en kötü girdide n log n mertebesinin altına inemez, çünkü girdiyi evet-hayır cevaplarından tanır. İki farklı diziliş aynı cevapları verseydi aynı taşımalar yapılır, biri sırasız kalırdı. Demek ki n farklı elemanın n! dizilişinin hepsi ayırt edilmelidir. Her cevap ayırt edilebilen durum sayısını en çok ikiye katladığı için en kötü durumda en az log₂(n!) karşılaştırma gerekir. n!'in çarpanlarının yarısı en az n/2 olduğu için bu, n log n mertebesindedir. Neredeyse sıralı bir diziyi ise her yeni elemanı sola kaydırıp yerine koyarak n'ye yakın adımda bitirirsin.

Karşılaştırmayı bırakınca sınır da kalkar. Not 0 ile 100 arasında bir tam sayıysa her not için bir kutu açar, kayıtları geliş sırasıyla kutularına koyar, kutuları sırayla boşaltırsın. İş, kayıt ve kutu sayısının toplamı kadardır. Büyük sayılarda kutular çoğalmasın diye aynı işi en düşükten başlayarak basamak basamak yaparsın; buna radix sıralaması denir. Listede de ad düşük, not yüksek basamağın yerini tutuyordu. Son geçiş öncekilere üstün geldiği için en önemli basamak sona kalır, eşitlikte eski sıra korunsun diye de her geçiş kararlı olmalıdır.

Bu yol, değer tam sayıya çevrilemiyorsa kapalıdır. Sayılar kayıt sayısına göre çok uzunsa da kazandırmaz: 64 bitlik sayılar taşıyan 1.000 kayıt, 1.000 kutuyla 7 geçiş ve 14.000 adım ister; n log₂ n yaklaşık 10.000'dir.
