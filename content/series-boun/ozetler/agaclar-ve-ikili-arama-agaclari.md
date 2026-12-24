---
article_id: "article_8b402a30-5d8c-43c1-8b85-c61950e09a28"
slug: "agaclar-ve-ikili-arama-agaclari"
source_hash: sha256:8831cf50db0a7a89f7ff4e6b12546808c88a7a7d5a8964d04cd5089f4470e186
approved_at: 2026-12-24
explains: ["ikili arama ağacı", "yükseklik"]
relies_on: ["düğüm", "ağaç", "bağlı liste", "en kötü durum"]
---

Tek bir karşılaştırmayla adayların bir bölümünü bakmadan eleyebilmek için, elediğin yerde aradığının bulunamayacağından emin olman gerekir. Sıralı dizi bu güveni verir, ama araya eleman eklemek arkadakileri kaydırır. Her elemanı bir sonrakini gösteren bağlı listede ekleme ucuzdur, ama yerini bulmak için baştan yürürsün. **İkili arama ağacı** ikisini birleştirmeye çalışır. Her düğüm bir anahtar taşır ve en çok iki çocuğu olur; solundan aşağı inince karşılaşılan bütün anahtarlar ondan küçük, sağından inince karşılaşılanların hepsi büyüktür.

"Bütün" sözü aramanın gereğidir. En üstteki düğümden, kökten başlarsın; aradığın küçükse sola, büyükse sağa inersin, öbür tarafa bakmazsın. Kökü 10, solu 5, sağı 15, 15'in solu 8 olan bir ağaç düşün. Her çocuk ebeveynine göre doğru tarafta. 8'i ararsan 10'dan sola, 5'e gelir, 5'in sağını boş bulursun. Arama "yok" der, oysa 8 kökün sağında duruyor. Söz yalnız çocuklar için verilince, elenen tarafın alt katlarında aradığın anahtar kalabiliyor.

Bu yüzden bir ağacı denetlerken kökten inip her düğüme bir alt, bir üst sınır taşırsın. Sola dönünce üst sınır, sağa dönünce alt sınır o düğümün anahtarı olur, öbürü değişmez. 8'e vardığında sınırlar 10 ile 15'tir ve 8 dışarıda kalır. Her düğümün önce bütün solunu, sonra kendisini, sonra bütün sağını yazmak da aynı cevabı verir: çıktı yalnız koşul sağlanıyorsa kesin artar. Burada 5, 10, 8, 15 çıkar.

Ekleme, boş bir yere düşen aramadır; yeni düğüm oraya asılır. İki çocuklu bir düğüm silinince yerine sağ tarafındaki bütün anahtarların en küçüğü geçer, çünkü soldakilerin hepsinden büyük, sağda kalanların hepsinden küçüktür. Arama, ekleme ve silme kökten aşağı tek yol izler. En kötü bedelleri bu yüzden ağacın **yüksekliğiyle**, yani kökten en derindeki düğüme inen yolun kenar sayısıyla orantılıdır.

Koşul aramanın doğruluğunu sağlar, yüksekliğin küçük kalmasını sağlamaz. Her kat bir üsttekinin en çok iki katı düğüm alır: 1, 2, 4, 8… Toplam on dokuz katta 524.287, yirmi katta 1.048.575 eder. Bir milyon anahtar en az yirmi kat, yani 19 yükseklik ister; en kısa ağaçta arama yirmi karşılaştırmayı geçmez. Aynı anahtarlar artan sırada eklenirse her yenisi öncekinin sağına asılır, ağaç zincire döner ve en kötü arama bir milyon karşılaştırmaya çıkar. Zincirde de koşul sağlanır, ama sağa her inişte elenen taraf boştur. Biçimi anahtarların geliş sırası belirler.

Sıra rastgeleyse ve ağaç yalnız eklemeyle kuruluyorsa arama ortalamada logaritmik kalır. Rastgele sıra bir varsayımdır; anahtar tarih ya da artan bir numaraysa veri sıralı gelir. Bütün anahtarlar baştan sıralı hâlde elindeyse ortadakini kök yapıp iki yarıda aynı işi tekrarlayarak en kısa ağacı kurabilirsin. Sonradan gelen eklemeler o biçimi korumaz.
