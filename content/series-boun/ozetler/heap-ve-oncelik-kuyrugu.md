---
article_id: "article_83b44d0c-556d-42ed-8dd4-3bafbefa52a3"
slug: "heap-ve-oncelik-kuyrugu"
source_hash: sha256:a3c35bcb1abaae779c3b14577e082cd5df7fe452fa5f76a56a3dc895f89543d8
approved_at: 2026-12-24
explains: ["heap", "öncelik kuyruğu"]
relies_on: ["ikili arama ağacı", "dizi", "düğüm", "yaprak", "yükseklik", "denge", "en kötü durum"]
---

Durmadan yalnız en küçük öğeyi istiyorsan öğelerin hepsini sıralı tutman gerekmez; onları bir ağaca dizip hiçbir ebeveynin çocuğundan büyük olmamasını sağlaman yeter. Kök çocuklarından, onlar da kendi çocuklarından büyük değilse en küçük hep köktedir.

Öğe ekleyip her seferinde en küçüğü çeken bu arayüze **öncelik kuyruğu** denir. Sırasız dizide eklemek kolaydır, ama en küçüğü bulmak için bütün diziyi tararsın. Sıralı dizide en küçük hazırdır, ama yeni öğeye yer açmak için ötekileri kaydırırsın. **Heap** ikisinin arasında durur: ebeveyn ile çocuğu sıraya koyar, kardeşler hakkında bir şey söylemez.

Bu gevşeklik ağacın şeklini seçme özgürlüğü verir. Seviyeleri soldan sağa boşluksuz doldurursan ağaç alçak kalır; bir milyon öğede kökten en alta 19 adım vardır. Düğümleri bu sırayla yazınca ağaç düz bir dizi olur: hücreleri 0'dan numaralarsan i numaralı hücrenin çocukları 2i + 1 ve 2i + 2'dedir, bağ saklamak gerekmez. Küçükleri sola, büyükleri sağa koyan arama ağacı bu şekle zor uyar: 1'den 7'ye kadar sayılar tek biçimde yerleşir, 8 gelince kök 4'ten 5'e döner ve yedisi de yer değiştirir. Heap kuralı yalnız ebeveyn ile çocuğu bağlar; bu yüzden bir değişiklikten sonra kökle yaprak arasındaki tek bir yolu düzeltmek yeter.

[1, 3, 2, 7, 4, 9, 5] bir heap'tir. Yeni gelen 0'ı sona koyar, ebeveyninden küçük olduğu sürece yukarı taşırsın: 7, 3 ve 1'le yer değiştirip köke çıkar. Baştaki heap'ten 1'i almak için sondaki 5'i köke getirir, aşağı indirirsin. Çocukları 3 ve 2'dir; küçüğüyle, 2'yle yer değiştirir. 3 yukarı çıksaydı altındaki 2'den büyük bir ebeveyn olurdu. 5'in yeni yerinde tek çocuğu 9'dur, orada durur. İki işlem de en çok ağacın yüksekliği kadar adım atar.

Hazır diziyi heap yapmak öğeleri tek tek eklemekten ucuzdur. Düğümleri sondan başlayıp sırayla aşağı indir. En çok yarısı bir adım inebilir, dörtte biri ikinci adımı, sekizde biri üçüncüyü atabilir. Yarım, çeyrek, sekizde bir diye giden toplam, en kötü girdide bile öğe sayısından az kalır. Tek tek eklenen öğelerin her biri en kötü girdide köke kadar çıkar; çoğu köke yaklaşık log n adım uzakta olduğu için toplam n log n'ye büyür.

Bir milyon öğeden en küçük onunu istiyorsan kurma ile on kısa iniş yeter. Hepsini çekersen sıralama yapmış olur, n log n ödersin.

En küçükten başka bir şey istediğinde bu düzen yardım etmez. Aynı heap'te 6'yı ara: kökteki 1'den büyüktür, ama solda mı sağda mı olduğunu kural söylemez. Yedi düğümün yedisine de bakarsın. Bir sayının ardından geleni, iki değer arasındakileri ya da en büyüğü bulmak da aynı nedenle ucuzlamaz. Bunlar sık isteniyorsa tam sırayı koruyup alçak kalan dengeli bir arama ağacı gerekir.
