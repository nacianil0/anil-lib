---
article_id: "article_10f6382c-cf17-41e9-9eb1-1cd160f28ac0"
slug: "hat-on-kat-genisledi"
source_hash: sha256:4333e706107b26d81fd5688b74eeee9929647a4ef128179049256e40502fcc2a
approved_at: 2026-12-24
explains: ["bant genişliği ile gecikme", "yavaş başlangıç", "bant ile gecikmenin çarpımı"]
relies_on: ["gidiş dönüş"]
---

Uzaktaki birine giden küçük bir sayfanın süresini, hattın saniyede ne kadar taşıdığından çok, yolun kaç kez gidilip gelindiği ve her seferin kaç milisaniye sürdüğü belirler.

ABD'nin doğusundaki bir müşteri, İstanbul'daki sunucudan gelen 150 KB'lık sayfayı 670 ms'de alıyor. Sunucu işini 3 ms'de bitiriyor, ping 110 ms. Yolun en dar yeri saniyede 100 megabit taşıyor; neredeyse boş, yolda veri de kaybolmuyor. Tarayıcı her seferinde yeni bir TLS 1.3 bağlantısı açıyor. Ağ ekibi hattı 1 gigabite çıkarırsa son bayt kaç milisaniyede varır?

663 ms dolayında; aynı hesap bugünü 667 ms bulduğu için kazanç 4 ms. 150 KB, bugünkü hattan 12 ms'de geçiyor ve genişleyen hat yalnız bu kısmı kısaltabilir. Bant genişliği hattın saniyede kaç bit taşıdığını, gecikme tek bir bitin karşıya ne kadar sürede vardığını söyler. Teklif ilkini artırıyor, sayfa ise ikincisini bekliyor. Bağlantının kurulması bir gidiş dönüş ister, şifreleme bir tane daha. Sonra sunucu, yolun ne kadar taşıyabildiğini bilmediği için 1.460 baytlık 10 parça yollayıp onay bekler; ardından 20, 40 ve kalan 33 parça gider. Kayıp olmadıkça her gidiş dönüşte gönderdiğini böyle ikiye katlamasına yavaş başlangıç denir. 110 ms altı kez beklenir, 660 ms eder. Bu uzaklıkta ışığın fiberde gidip gelmesi bile 84 ms tuttuğu için o 110'u da pek kısaltamazsın.

Bir öneriyi denemeden tartmak için üç sayı yaz: gidiş dönüş sayısı çarpı birinin süresi, sunucunun işi, bayt bölü bant. Burada 660, 3 ve 12 ms. Toplam 8 ms kadar fazla çıkar, çünkü ilk parçalar hatta konurken zaten onay bekleniyor. İşe yarayacak değişiklik en büyük sayıyı kısaltır. Açık duran ve az önce bu boyda bir yanıt taşımış bağlantıda tek gidiş dönüş yeter, sayfa 125 ms'de gelir. Müşteriye 11 ms uzaktaki bir kopya altı gidiş dönüşün her birini kısaltır ve 73 ms verir, karşılığında müşteri bazen eski sayfayı görür. Sunucuda 15 saniye süren bir raporda ise en büyük sayı ortadakidir, önce sorguya bakarsın.

Aynı yoldan giden 1 GB'lık yedekte üçüncü sayı 80 saniyeye çıkar ve bant öne geçer. Hattı genişletmek yine de ancak hat doluyorsa kazandırır. İlk onay 110 ms sonra gelir, bu sürede 100 megabitlik hatta 11 megabit, yani 1,375 MB sığar. Hattın hiç boş kalmaması için yolda bu kadar veri olmalı; buna bant ile gecikmenin çarpımı denir. Yedeği alan eski cihaz onay gelene kadar en çok 64 KB'a izin veriyorsa her 110 ms'de yalnız o kadarı gider, yedek iki hatta da 28,5 dakika sürer. Sınır kalkınca, başlıklar ve ilk gidiş dönüşler de eklenince 83 saniyeye, geniş hatta 9,5 saniyeye iner. Büyük bir aktarımda üçüncü sayıyı bu yüzden iki hızdan küçüğüyle hesapla: hattın hızı ve bu sınırın izin verdiği hız.

Küçük sayfada da hat doluysa karar değişir. Parçalar sırada 200 ms beklerse her gidiş dönüş 310 ms olur ve sayfa 1.867 ms sürer; hattı genişletmek o sırayı eritirse süre 663 ms'ye iner. Hattın dolup dolmadığını günlük ortalama göstermez. En yoğun saniyede kaç sayfa açıldığını say, sayfanın boyuyla çarp, hattın hızına böl; sonuç bire yaklaşıyorsa hat doluyordur.
