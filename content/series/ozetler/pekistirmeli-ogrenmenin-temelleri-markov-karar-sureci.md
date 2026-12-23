---
article_id: "article_b9c5e861-b1de-4dba-9b12-7841f1d929e1"
slug: "pekistirmeli-ogrenmenin-temelleri-markov-karar-sureci"
source_hash: sha256:a98964cf85e0caf3735f248124e11afe6de9bc4fc88eac86cf8cca5c7901529b
approved_at: 2026-12-24
explains: ["pekiştirmeli öğrenme", "markov karar süreci", "politika", "değer işlevi", "avantaj", "kredi atama"]
relies_on: ["model", "eğitim", "dil modeli", "token"]
---

Bir dil modeline doğru cevabı göstermeden, yalnız yazdığı cevabın ne kadar iyi olduğunu söyleyen bir sayıyla da öğretebilirsin; zor olan, en sonda gelen bu sayıyı hangi kararın hak ettiğini bulmaktır. Bu yolla öğrenmeye **pekiştirmeli öğrenme** denir. Sayı yalnız denenen yolu puanladığı için ara sıra başka yolları denemek de işin parçasıdır.

Problem dört parçayla yazılır: karar anında bilinmesi gerekenler (durum), seçilebilecekler (eylem), ardından gelen sayı (ödül) ve eylemin götürdüğü yeni durum (geçiş). Bu kalıbın adı **Markov karar süreci**. Tek koşulu, geleceği kestirmek için gereken her şeyin durumun içinde olmasıdır. Dil modelinde durum o ana kadar yazılmış metin, eylem sıradaki token, geçiş o token'ın metne eklenmesidir; ödül genellikle cevap bitince gelir. Hangi durumda hangi eylemin ne olasılıkla seçileceğini belirleyen kurala politika denir. Burada politika modelin kendisidir.

Bir soruya doğrudan cevap verince doğru çıkma olasılığı 0,5, önce bir ara adım yazınca 0,6 olsun. Doğru cevap 1 puan getiriyor, ara adımın kendisi 0. Yalnız hemen gelen ödüle bakan, ara adımı boşuna sayar. Oysa bir adımın iyiliği, ardından ortalama ne beklendiğiyle ölçülür. Değer işlevi bu beklentiyi verir: bu durumdan aynı politikayla devam edersen toplam ne kadar ödül toplarsın? Ara adımdan sonraki durumun değeri 0,6'dır. Model on denemenin yedisinde doğrudan cevap, üçünde ara adım yazıyorsa sorunun başındaki değer 0,7 × 0,5 + 0,3 × 0,6 = 0,53 eder.

Ara adım bu ortalamanın 0,07 üstünde, doğrudan cevap 0,03 altındadır. Avantaj denen bu fark eğitimin hem yönünü hem gücünü belirler: artıysa seçilen token'ların olasılığı artırılır, eksiyse azaltılır. İtişin gücünü ham puan belirleseydi 0 alan yanlış cevap hiç itilmez, hiçbir şey öğretmezdi. Bütün cevapların doğru çıktığı kolay bir soruda ise herkes 1 alır, avantaj sıfırdır ve öğrenilecek bir şey kalmaz.

Gerçek bir cevapta bu beklentiler hazır gelmez. Her token'dan sonraki durumun değerini kestirmek çoğunlukla ayrı bir model eğitmeyi gerektirir ve pahalıdır. Yaygın bir yol, cevabın bütünü için tek bir fark hesaplamaktır: cevabın kendi puanı eksi aynı soruya yazılan cevapların ortalaması. Bu sayı binlerce token'a aynen yazılır. On adımlık bir çözümün üçüncü adımı hatalı olsun, dördüncüsü hatayı şansla gidersin ve cevap doğru çıksın: hatalı adım da ödüllendirilir. Sonucun payını doğru karara yazma sorununun adı kredi atamadır. Çok sayıda çözüm birikince hata ayrışır, çünkü onu içeren çözümler daha sık yanlış biter. Birkaç cevapla modeli çok itmek ise şansı kalıcı yapabilir: terk edilen yol neredeyse bir daha denenmez, yanlış da düzelmez. PPO adlı yaygın yöntem bu nedenle her turda itişi sınırlar: bir token'ın olasılığı turun başındaki değerinden belli bir oranda uzaklaşınca daha fazla itmek kazanç getirmez.

Yanlış bir gerekçe sonucu hiç bozmuyorsa ne kadar çözüm biriktirirsen biriktir, yalnız sonuca bakan ödül onu göremez. Doğru cevap hiç örneklenmiyorsa bütün cevaplar 0 alır ve aralarında öğretecek bir fark oluşmaz. Karar için gereken bilgi durumda yoksa da hesap yanılır: kart oyununda gördüğün masa aynıyken doğru karar rakibin kapalı eline göre değişir.
