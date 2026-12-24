---
article_id: "article_6a50cd2b-b728-4b06-9589-c3b1b0338783"
slug: "graf-algoritmalari-mst-ve-en-kisa-yollar"
source_hash: sha256:b47795f1dcb5165e1886fb80e93d50c97b95977b67d83c8f6b434bebac34f31e
approved_at: 2026-12-24
explains: ["minimum kapsayan ağaç", "gevşetme"]
relies_on: ["graf", "düğüm", "kenar", "döngü", "ağaç"]
---

En ucuz görünen adayı hemen seçip geri dönmemek, bütün noktaları birbirine bağlayan en ucuz ağı ararken güvenlidir; bir noktadan ötekilere en ucuz yolları ararken ise ancak hiçbir kenarın ağırlığı negatif değilse. Beş nokta arasında şu hatlar çekilebilsin: A–B 4, A–C 3, A–E 7, B–C 2, B–D 5, C–E 6, D–E 1. Hepsini bağlayan en hafif ağaç, yani **minimum kapsayan ağaç**, A–C, B–C, B–D ve D–E'den oluşur; toplamı 11'dir. Ama içinde A'dan E'ye C, B ve D'den dolaşıp 11 birimle gidersin. A'dan çıkan en ucuz yollar A–B, A–C, A–E ve E–D'yi kullanır; E'ye 7 ile varır ama toplam 15 birimlik hat ister.

En hafif ağaçta güvence şuradan gelir. Düğümleri, şimdiye dek seçtiğin kenarların hiçbiri karşıya geçmeyecek biçimde iki yakaya ayır; ağaç, yakaları en az bir köprüyle bağlamak zorundadır. Seçtiklerini içeren bir ağaç en hafif köprüyü kullanmıyorsa onu ekle: bir döngü kapanır ve karşıya bir köprüden daha geçer. O ikinci köprüyü çıkar; seçtiklerinden biri değildir, her şey bağlı kalır, toplam artmaz. Demek ki en hafif köprüyü almak kaybettirmez. Prim algoritması A'dan başlayan parçayı büyütür, dışarı çıkan en hafif kenarı alır. Kruskal kenarlara hafiften ağıra bakar, ayrı iki parçayı birleştireni alır. Gerekçe yalnız hangi kenarın daha hafif olduğunu kullandığı için negatif ağırlık burada sorun çıkarmaz.

Yol ararken aday tek bir kenarla değil, kaynaktan beri gelen toplamla tartılır. Her düğüm için bilinen en iyi uzaklığı tut. u'dan v'ye giden kenar daha iyisini gösteriyorsa v'nin değerini düşür ve kimden geldiğini yaz; bu işleme **gevşetme** denir. Dijkstra algoritması her adımda en küçük değerli düğümü kesinleştirir ve onun kenarlarını gevşetir. A'dan bakınca C 3, B 4, E 7 görünür ve C kesinleşir. C'ye başka yoldan gelmek önce B'ye ya da E'ye uğramayı gerektirir. Oraya varmak en az 4 tutar; kalan kenarlar negatif değilse toplam 3'ün altına inemez.

Negatif kenar bu nedeni ortadan kaldırır. Kenarlar tek yönlü olsun: s → a 1, s → b 2, b → a −2. Dijkstra a'yı 1 ile kesinleştirir, oysa b üzerinden 0'a gidilir. Oklar hiçbir yerde başladığı düğüme dönmüyorsa düğümleri okların sırasıyla birer kez işlemek yeter, çünkü sıra bir düğüme geldiğinde ona kenar gönderen bütün düğümler bitmiştir. Dönüyorsa Bellman-Ford en çok bir, sonra iki, sonra üç kenarlı en ucuz yolları hesaplar; her adımda bir öncekinin yollarına tek kenar ekler. n düğümde n − 1 adım yeter. Daha uzun bir yol bir düğüme ikinci kez uğrar; aradaki kapalı tur negatif değilse onu atmak yolu pahalılaştırmaz.

Kapalı turun toplamı negatifse, kaynaktan ona uğrayarak varılan düğümler için soru anlamını yitirir: her dolaşmada yol ucuzlar, en ucuzu yoktur. Cevap turun kendisidir. İki yönde geçilebilen tek bir negatif kenar bile gidip dönünce böyle bir turdur. Her kenara aynı sayıyı ekleyip negatiften kurtulmak en ucuz yolu değiştirebilir, çünkü çok kenarlı yol daha çok ceza yer. En hafif ağacı ise değiştirmez: aynı düğümleri bağlayan bütün ağaçların kenar sayısı eşittir.
