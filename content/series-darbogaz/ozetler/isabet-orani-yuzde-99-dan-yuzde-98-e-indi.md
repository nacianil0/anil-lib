---
article_id: "article_2f9959b9-de97-41ea-a38d-0a501e6b5dba"
slug: "isabet-orani-yuzde-99-dan-yuzde-98-e-indi"
source_hash: sha256:2ad9b22734c167dbcccb87900e2895252dbfffbd7ce00547cca29761902059a9
approved_at: 2026-12-24
explains: ["ıska oranı", "çalışma kümesi", "soğuk başlangıç"]
relies_on: []
---

Bir veritabanına, önündeki önbellekten yalnız orada bulunamayan okumalar geçer; bu yüzden arkadaki yükü isabet oranı değil, saniyede kaç okumanın bulunamadığı belirler.

Saniyede 50.000 okuma alan bir ürün kataloğunda isabet oranı bir haftada %99'dan %98'e inmiş, okuma sayısı aynı kalmış. Veritabanı bu bir puanı ne kadar hisseder?

Geçen hafta okumaların %1'i, 500'ü veritabanına gidiyordu, bu hafta %2'si, 1.000'i gidiyor. Bulunamayan okumaların payına ıska oranı denir ve bu oran ikiye katlandığı için sorgu sayısı da %100 arttı. Yüzde bir diyen, önbellekten dönen okumalara bakıyor; onlar gerçekten 49.500'den 49.000'e indi. Sayfayı bekleyen de pek bir şey fark etmez: önbelleğe bakmak 0,5, veritabanına gitmek 5 ms daha sürüyorsa ortalama okuma 0,55'ten 0,60 ms'ye çıkar. Bu okuma sayısında bir puan hep 500 sorgu ekler. İsabet %90'dan %89'a inseydi bu %10 artış olurdu, %99,9'dan %98,9'a inseydi sorgular on bir katına çıkardı. Önbellek ne kadar iyiyse aynı 500 sorgu, arkadaki eski yükün o kadar büyük katıdır.

Oranın düşmesi için bir arıza da gerekmiyor. Belli bir sürede gerçekten okunan kayıtların tümüne çalışma kümesi denir. Okumalar 500.000 ürüne eşit dağılıyor ve önbelleğe 495.000'i sığıyorsa isabet %99'dur. Ürün kaydı %1 büyüyünce sığan ürün 490.000 dolayına, isabet %98'e iner.

Veritabanı saniyede en çok 2.000 sorgu bitirebiliyorsa, yani tavanı buysa, 1.000 sorgu acil değildir. Asıl tehlike, önbelleğin en yoğun saatte boş açılıp yeniden dolduğu dönemde, soğuk başlangıçtadır. İlk anda hiçbir okuma aradığını bulamaz ve veritabanından 50.000 sorgu istenir, tavanın yirmi beş katı. Saniyede 50.000 okuma 500.000 ürünü on saniyede doldurur gibi görünür. Oysa önbelleğe konacak her ürün veritabanından döner, oradan da saniyede ancak 2.000 ürün gelir. Okumalar eşit dağılıyor ve giren ürünler düşmüyorsa 240 saniyede 480.000 ürün dolar. Geriye kalan 20.000 ürün, bütün ürünlerin %4'ü olduğu için okumaların da %4'ünü, saniyede 2.000 sorguyu çeker ve veritabanı yetişir. Yetişilemeyen okumalar hemen geri çevriliyor ve yeniden denenmiyorsa ilk anda 50.000 okumanın 48.000'i geri çevrilir; bu sayı sıfıra düz indiği için dört dakikanın bütününde okumaların yarıya yakını karşılanmaz. Süreyi kısaltmak için önbelleği, aynı kayıtları tutan dolu bir kopyadan doldurursun. Okumalar tek bir üründe yığılıyorsa bekleyenleri tek sorguda birleştirirsin, dönen cevap hepsine yeter.

Kendi sisteminde veritabanının öteki işine, önbellekte bulunamayan okumaların getirdiğini aynı birimle ekle. Bunu bir kez bugünkü ıska oranıyla, bir kez de her okuma ıskalıyormuş gibi yap ve iki sonucu tavandan alçak bir sınırla karşılaştır; biz sınırı tavanın %70'ine koyduk. Veritabanının başka işi yokken 2.000'lik tavanda bugünkü yük sınırın altında, boş açılış üstünde kalır; önce boş açılışa hazırlanırsın. Tavan 1.100 olsaydı 1.000 sorgu 770'lik sınırı aşar, bir puanı bugün geri alman gerekirdi. Tavan 100.000 olsaydı boş önbellek bile veritabanını ancak yarı doldururdu ve ikisinin de acelesi olmazdı.

Puanı nasıl geri alacağın, kayıtların neden düştüğüne bağlı. Süreleri dolduğu için düşüyorlarsa daha uzun tutarsın; değişen fiyat da o kadar uzun süre eski görünebilir. Sığmadıkları için düşüyorlarsa süre bir şey değiştirmez, yer açman gerekir.

Bazen oran düşer, veritabanı bunu hiç görmez. İsabet %99 iken okumaların yarısı birkaç yüz üründe toplanıyorsa uygulama sunucusunun kendi belleğine eklenen küçük bir önbellek onları karşılar. Bunlar ortak önbellekte de bulunacaktı; oraya gelen okuma 25.000'e inerken bulunamayanlar 500 dolayında kalır. Oran %98 görünür ama yük değişmemiştir. Bu yüzden oranın yanında saniyede bulunamayan okuma sayısını da izlersin.
