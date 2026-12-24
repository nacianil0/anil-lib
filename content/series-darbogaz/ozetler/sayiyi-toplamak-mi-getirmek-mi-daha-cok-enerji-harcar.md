---
article_id: "article_c5173616-53b4-4fb2-a936-dec91f3efc2f"
slug: "sayiyi-toplamak-mi-getirmek-mi-daha-cok-enerji-harcar"
source_hash: sha256:21cad5db75d34ceae9a7b541ee42060e44a65a7a693dece3e7248e27c7bd485e
approved_at: 2026-12-24
explains: ["işlem başına enerji", "güç duvarı", "özelleşmenin başabaşı"]
relies_on: ["üst sınır"]
---

Ana bellekteki sayıları tek tek işleyen bir döngüde enerjinin çok azı hesabın kendisine gider; gerisini veriyi getirmek ve komutları yönetmek harcar, bu yüzden bir hızlandırma önerisini bu ikisinden ne kadar sildiğine bakarak tartarsın.

Bir rapor sunucusu, önbelleğe sığmayan uzun bir dizideki 32 bitlik tam sayıları topluyor. Sayılar art arda duruyor ve hepsi kullanılıyor. Bir sayıyı ana bellekten getirmek, onu toplayan devreyi bir kez çalıştırmanın kaç katı enerji ister? Peki işlemcinin o toplama komutunu okuyup yönetmesini de sayarsan?

Elimizdeki kaba döküm eski ve basit bir işlemciden (45 nanometre, komutları sırayla işliyor). Toplama devresi bir kez çalışınca 0,1 pikojul harcıyor; pikojul, joule'ün trilyonda biri. Komutun tamamı, okunması ve yönetilmesiyle birlikte 70 pikojul. Getirmek ise 650 ile 1.300 pikojul arasında: devrenin on bin, komutun on katı dolayında. Devre küçüktür ve sayı yanındadır. Ana bellekten gelen bitler ise başka bir yongadan, devre kartındaki hattan geçer. Bir işi bir kez yapmaya giden bu miktara işlem başına enerji denir.

Düz bir C# döngüsü sayı başına dört komut koşuyor, yani 280 pikojul. Yalnız bu toplamayı yapan özel bir çip bu 280'i siler, getirmeye dokunamaz; getirmek 650 ise üst sınır 1,43 kattır. Değerler sığıyorsa sayıları 16 bitle saklamak getirmenin yarısını siler ama döngüye bir komut ekler. Net 255 pikojulle çipin biraz gerisinde kalır; getirmek 1.300 ise 580 silip öne geçer. Sayı başına kırk komut koşan bir işte komutlar 2.800 pikojule çıkar ve ideal bir çip, getirmek 650 ise 5 kattan fazla kazandırır. Kendi işinde sayı başına koşan komutu 70'le çarpıp getirmeyle karşılaştır: bu dökümde dokuz komuta kadar getirmek, on dokuzdan sonra komutlar ağır basar. Sayı 32 KB'lık önbellekten geliyorsa getirmek 20 pikojulü geçmez, komutları azaltmaya bakarsın. Bugünün büyük çekirdeğinde komutun payı farklı çıkabilir.

Üreticileri özel devrelere iten de işlem başına enerjidir. Bir devreyi çalıştırmanın enerjisi, gerilimi düştükçe azalır. Transistör küçülürken gerilim de düştüğü sürece aynı alana daha çok ve daha hızlı devre koymak gücü artırmıyordu. Gerilim düşmeyi bırakınca alan başına güç büyüdü ve saat artışı, ucuz ve sessiz bir hava soğutmanın kaldırdığı 100 watt dolayında durdu. Buna güç duvarı denir. Güç artamayınca daha çok iş, ancak aynı işi daha az enerjiyle yaparak biter.

Çipin tasarımı da bir kez para ister. Yılda 8 milyon harcadığın bir işin %90'ını beş kat ucuzlatan çip yılda 5,76 milyon siler ve 10 milyonluk bedelini 1,7 yılda çıkarır; bu noktaya özelleşmenin başabaşı denir. Üç yıl çalışırsa net 7,28 milyon kazandırır. İş dörtte bire inerse ya da algoritma 1,5 yılda değişip çipi boşa düşürürse bedel çıkmaz, genel amaçlı işlemcide kalırsın. Çip harcamanın yalnız %30'una dokunuyorsa bedava çalışsa bile üç yılda en çok 7,2 milyon siler, yine zarar edersin.
