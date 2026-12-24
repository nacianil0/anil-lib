---
article_id: "article_9ac293eb-c829-43f1-8eb0-ea9599e0ad6e"
slug: "yuzde-80-doluluk-geriye-yuzde-20-pay-mi-kaldi"
source_hash: sha256:2153f50bff59ab788d46088cfd797571717736b949326fb8773e903f6f27703d
approved_at: 2026-12-24
explains: ["doluluk", "değişkenlik", "bekleme eğrisi"]
relies_on: ["tepe/ortalama oranı"]
---

İstekler düzensiz geliyorsa sunucunun önünde biriken işi ancak boş kalan zaman eritebilir; bu yüzden bekleme, doluluğun ne kadar arttığından çok boş payın ne kadar küçüldüğüne bağlıdır.

Bir kupon servisi istekleri geliş sırasıyla, birer birer işliyor. İstek başına ortalama 10 ms iş var, işlemci bütün gün %80 dolu ve yanıt ortalama 50 ms sürüyor. Kampanya haftasında aynı türden %10 fazla istek gelecek, yani doluluk %88 olacak. Bugün bile isteğin 40 ms'si iş dışında bir yerde geçiyor. Yük %10 artınca o parçaya ne olur?

O 40 ms sırada geçiyor. Doluluk, sunucunun çalışarak geçirdiği sürenin payıdır; %80 ise her saniyenin beşte biri boştur. Depoda kalan yakıtı sonra kullanabilirsin, bu boşluğu kullanamazsın: kimse gelmezse geçip gider, az sonra üç istek art arda gelince ikisi yine bekler. Sunucunun önünde 100 ms'lik iş biriktiğini düşün. Sunucu saniyede bir saniyelik iş bitirir, %80 dolulukta o saniyede arkaya 0,8 saniyelik yeni iş eklenir. Sıra saniyede 0,2 saniye kısalır ve yarım saniyede boşalır. %88'de 0,12 saniye kısalır, boşalması 0,83 saniye sürer. Kampanyada sırayı uzatan istekler 1,1 kat sık gelir, her birinin arkasındakilere etkisi de 1,67 kat uzun sürer. Ortalama sıra bu ikisinin çarpımıyla büyüdüğü için bekleme 1,83 katına, 73 ms'ye çıkar; 10 ms'lik işle yanıt 83 ms olur. Orantı kursaydın 55 ms derdin.

İstekleri tek sıradan tek sunucuyla işleyen kendi servisinde, yanıttan işi çıkarıp bugünkü beklemeyi bul ve onu doluluğun boş paya oranına böl. Burada 40 / (0,80 / 0,20) = 10 ms çıkar. Başka bir dolulukta aynı oranı yeniden kurup bu sayıyla çarparsan beklemeyi bulursun: %50'de 10, %90'da 90 ms. İşin süresini ekleyince yanıt 20 ve 100 ms olur; yük 1,8 kat artarken yanıt 5 kat uzar. Doluluğa karşı çizilen bu çizgiye bekleme eğrisi denir. Tersinden okuyunca payını verir: ortalama yanıt 100 ms'yi geçmesin diyorsan en çok %90 dolabilirsin, yani yük bugünkünden en fazla %12,5 artabilir.

Bulduğun katsayıyı iş süresiyle birlikte değişkenlik, yani gelişlerin ve iş sürelerinin ortalamalarından ne kadar saptığı belirler. Burada iş süresine eşit çıktı; işlerin hepsi aynı uzunlukta olsaydı 5 ms olur, bekleme yarıya inerdi. Gelişler de eşit aralıklı olsaydı her iş bir sonraki istek gelmeden biterdi ve %95 dolu bir sunucuda bile kimse beklemezdi. Yükün dört katını tek sıradan alan dört sunucu da aynı dolulukta daha az bekletir, çünkü bir istek ancak dördü birden doluyken sıraya girer. %95 dolulukta yanıt, tek sunucudaki 200 ms yerine hesapla 55 ms olur; tek sunucu için bulduğun katsayıyı oraya taşıyamazsın.

Hesap, yükün düz olduğunu varsayar. İşlerinin hepsi 10 ms süren başka bir servis de ekranda %80 doluluk ve 50 ms yanıt gösterebilir, ama bu %80, iki buçuk dakikada bir yer değiştiren %67,5 ile %92,5'in ortalaması olabilir. Yük %10 artınca yoğun yarı %101,75'e çıkar. Orada birikeni eritecek pay hiç kalmaz ve sıra yarının sonuna kadar uzar. Hesap 83 ms derken benzetimde ortalama 978 ms çıktı. En yoğun dilimin ortalamaya oranı, yani tepe/ortalama oranı yalnız 1,16'ydı. Yük düz değilse hesabı en yoğun dilimin kendi sayılarıyla yap. O dilim artışla birlikte %100'ü geçiyorsa kapasiteyi ona göre seçer ya da yükün bir kısmını sakin zamana kaydırırsın.
