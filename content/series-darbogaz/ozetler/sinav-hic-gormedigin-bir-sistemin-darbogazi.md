---
article_id: "article_a9bfb081-7f02-4582-8f5f-be8b7b3961c3"
slug: "sinav-hic-gormedigin-bir-sistemin-darbogazi"
source_hash: sha256:b2ef967bba36763df6098476e1c20aa57bc7bec155c86729d0d4e1b92c134790
approved_at: 2026-12-24
explains: []
relies_on: []
---

Tanımadığın bir sistemin hızını, en yoğun saatte gelen işi her kaynağın tavanıyla aynı birimde karşılaştırarak tahmin edersin; tavanı ilk aşılan kaynak hızı belirler, ötekileri büyütmek onun önündeki sırayı kısaltmaz.

Kurgusal bir indirme servisinden günde 48.000 dosya indiriliyor, her biri 60 MB. Yoğun saatte ortalama saatin dört katı istek geliyor. Hat saniyede 100 MB taşıyor, kullanıcıların bağlantısı saniyede 5 MB alıyor. Dört çekirdekli sunucu indirme başına yarım saniye işlemci harcıyor ve aynı anda en çok 200 indirme sürdürebiliyor. Bu servis yoğun saate yetişir mi, yetişmezse hangi parçası yüzünden?

Teknoloji Föyü bu hesabı beş soruya böler, her cevap bir sonrakinde kullanılır. İlk soru iş birimini ve sayısını ister, çünkü bütün tavanlar o birimle yazılacak: birim bir indirme, ortalama saatte 2.000, yoğun saatte 8.000. İkincisi bir işin taşıdığı veriyi ve gidiş dönüşlerini sorar; iş sayısıyla çarpınca yolun yükünü verir. Üçüncüsü içeride kaç işe yer olduğudur. Hat yetiştiği sürece 60 MB'lık indirme 60 / 5 = 12 saniye sürer, aynı anda 8.000 × 12 / 3.600 = 27 yer dolar. Dördüncü soruda tavanları yan yana yazarsın. Hat saatte 100 × 3.600 / 60 = 6.000 indirme geçirir, işlemci 4 × 3.600 / 0,5 = 28.800'e yeter. Demek ki 8.000 indirme hattı %133, işlemciyi %28 doldurur; servis yetişmez, nedeni de hattır. İndirmeler bu yüzden uzayıp birikir ve 200 yerin hepsi dolar, ama yerleri artırmak hattı genişletmez.

En pahalı yanılgı daha ilk soruda yapılır. Günün ortalamasıyla hesaplayan, hattı %33 dolu görür ve sorunu hiç fark etmez. İkincisi, tavanı kullanıcının beklediği süreyle hesaplamaktır. Kaynak, kullanıcı cevabını aldıktan sonra da o iş için dolu kalabilir; tavanı bu dolu süre belirler. Üçüncüsü, önerileri kendi parçalarını kaç kat hızlandırdıklarına göre sıralamaktır. İki kat çekirdek bu serviste hattın tavanını oynatmaz. Dosyaları sıkıştırıp 30 MB'ye indirmek tavanı 12.000'e çıkarır, hat %67 dolar. Her öneriden sonra tavanları yeniden yaz, çünkü en dolu kaynak artık başka biri olabilir.

Beşinci soru, hangi sayıyı görürsen yanıldığını kabul edeceğini sorar. Saatte 360.000 MB taşıyan hatta 8.000 indirmenin sığması için indirme başına 45 MB gerekir. Yoğun saatte ölçtüğün ortalama bunun altındaysa hat yetişiyordur, teşhisin yanlıştır. Bu değeri ölçmeden önce yazarsın; sonra seçersen gördüğün sayıya uydurursun. Bir kaynağın işi ne kadar tuttuğunu ölçüyorsan boş durduğu süreyi katma, yoksa rahatça yetişen kaynak da sınırdaymış gibi görünür.

Kâğıt her zaman karar veremez. Bir kaynak %85, öteki %88 doluysa girdilerden birinin %4 yanlış olması sırayı çevirir; o zaman ikisini de ölçersin. İşler birbirinin kilidini bekliyorsa, zaman aşımına uğrayan istekler yeniden gönderiliyorsa ya da bir işin süresi yük arttıkça uzuyorsa, sakin saatte ölçülmüş süreden çıkan tavan gerçektekinden yüksektir. Böyle bir sistemde süreyi yoğun saatte ölçüp hesabı onunla kurarsın.
