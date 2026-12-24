---
article_id: "article_732fb7f6-659a-4863-b98b-eb0dd05dcef0"
slug: "surecler-ve-is-parcaciklari"
source_hash: sha256:32863bfbd2f2de0f39c7d4a427387e89428b784f63dcd3291e76cffab4c0a966
approved_at: 2026-12-24
explains: ["süreç", "adres uzayı", "bağlam anahtarı", "iş parçacığı", "yarış koşulu"]
relies_on: ["çekirdek", "yığın"]
---

Çalışan bir program, belleği kopyalanmadan durdurulup sonra kaldığı yerden sürdürülebilir, çünkü durumunun ötekilerce ezilecek tek parçası işlemcideki yazmaçlardır. Yazmaç, işlemcinin içinde, komutların doğrudan okuyup yazdığı az sayıda saklama yeridir. İşlemcide tek takım bulunur ve sıradaki program aynı yerlere kendi değerlerini yazar.

Çalışan programa süreç denir. Kullanabildiği belleğe adres uzayı denir ve her sürecinki ayrıdır: iki süreç aynı adresi kullansa da farklı yerlere gider. Durdurulan sürecin belleği bu yüzden olduğu gibi bekler. Açık dosyalarının listesi de zaten işletim sisteminin çekirdeğinde durur. Çekirdek yalnız yazmaçları saklar, öteki sürecinkileri geri koyar ve onun adres uzayına geçer; bu işe **bağlam anahtarı** denir. Saklanan yazmaçlardan biri sıradaki komutun adresini tuttuğu için süreç kesildiği komuttan sürer ve durdurulduğunu fark etmez.

Geçişin kazancı, işlemciyi bekleyenden alıp ilerleyebilecek olana vermektir. Bir süreç ya çalışıyordur, ya hazırdır ve yalnız sırasını bekliyordur, ya da engellenmiştir: diskin cevabı gibi bir olay gelmeden, işlemci verilse bile ilerleyemez. Bir süreç 3 birim hesap yapıp 3 birim diski beklesin, sonra 2 birim daha hesap yapsın; ötekinin 5 birimlik hesabı olsun. Geçiş yapılmazsa işlemci 3 birim boş durur ve ikisi 13 birimde biter. Yapılırsa 10 birimde, yani toplam hesap kadar sürede biter. Geçişin bedeli de vardır: süreçlerin verisi işlemcinin yanındaki hızlı belleğe birlikte sığmıyorsa sıradaki süreç kendininkini yeniden getirtir ve yavaş başlar.

İş parçacığı, aynı sürecin içindeki ayrı bir akıştır. Yazmaçları ve fonksiyon çağrılarının durduğu yığını kendinindir; kod, global veri ve açık dosyalar ortaktır. Böylece bir program diski beklerken başka iş yapabilir ya da işini birkaç işlemciye bölebilir. Karşılığında, durdurulanın belleğine kimsenin dokunamayacağı güvencesi biter.

Ortak bir sayaç 50 olsun. Onu artırmak üç adımdır: değeri yazmaca oku, bir ekle, belleğe yaz. Birinci iş parçacığı 51'i hesaplayıp yazamadan durdurulsun. İkincisi bellekte hâlâ 50 görür ve 51 yazar. Birinci dönünce yazmacındaki 51'i yazar; iki artırma sayacı yalnız bir artırmıştır. Yazmaçlar kusursuz geri konmuştur, ama bellek arada değiştiği için taşıdıkları değer eskimiştir. Sonucun adımların zamanlamasına böyle bağlı kalmasına **yarış koşulu** denir. İstenen, bu üç adımın ötekilere tek adım gibi görünmesidir: biri bitirmeden başkası sayaca dokunmamalıdır.

Yarış için kesilmek şart değildir. İki işlemcide iki iş parçacığı aynı anda 50'yi okuyup ikisi de 51 yazabilir. Artırmayı tek komuta sığdırmak da yetmez, çünkü sıradan bir komut da içinde önce okur, sonra yazar. Tehlike yalnız ortak olan ve en az birinin yazdığı veridedir. İş parçacıkları aynı tabloyu yalnız okuyorsa ya da her biri kendi toplamını tutuyorsa, durdururken yazmaçları saklamak yine yeterlidir.
