---
article_id: "article_82f2ddf3-a9a1-438a-9e2f-105292d3b8c9"
slug: "tokenizerin-gucu-ve-tuzagi"
source_hash: sha256:bbf134c5bf2ca8ec54b8a8ac02e353f1e8cb602e2d5f75fb4224d34af84a5c2c
approved_at: 2026-12-24
explains: ["tokenizer", "sözlük", "hizasızlık"]
relies_on: ["dil modeli", "token", "eğitim"]
---

Dil modeli metni önceden belirlenmiş parçalar hâlinde alır, bir parça çoğu zaman birkaç harf ya da basamak taşır; işin gerektirdiği bilgi parçaların sınırlarına denk gelmiyorsa iş zorlaşır. Kesimi yapan araca **tokenizer** denir. Kullanabileceği parçaların listesi olan sözlük, model eğitilmeden önce kurulur. Her parça, yani her token, modele tek numara olarak ulaşır ve numara, parçanın içinde hangi harflerin ya da rakamların durduğunu söylemez. Metni harf harf vermek onları görünür kılardı ama diziyi birkaç kat uzatırdı; model her eleman için baştan sona çalıştığından hesap da artardı.

Toplamada bunun sonucu elle izlenebilir. GPT-4'ün tokenizer'ı bir sayıyı soldan başlayarak üçer basamaklık parçalara ayırır. 3742 + 1519 = 5261 işleminde toplananlar 374 ile 2 ve 151 ile 9, sonuç 526 ile 1 diye, hep birler basamağının solundan kesilir. 2 + 9 = 11'den 1 elde gelir, ilk parçalar 374 + 151 + 1 = 526 eder; sonucun ilk parçası da budur. 3742 + 8519'da toplananlar yine aynı yerden kesilir, ama sonuç bir basamak uzar: 12261, 122 ile 61 diye ayrılır. İlk parçaların toplamı 1226, sonucun ilk parçası ise 122'dir; 6 ikinci parçaya kaymıştır. Sonucun, toplananların ikisinden de farklı yerden kesilmesine **hizasızlık** diyelim. Artık parçaları toplamak yetmez, basamakları yeniden dağıtmak gerekir.

Kesim sağdan başlasaydı 3 ile 742 ve 8 ile 519'un sonucu 12 ile 261 olurdu. Fazla basamak başa eklenir, sağdaki kesim yeri oynamazdı. Bunu tokenizer'a dokunmadan, sayıları binlik ayracıyla yazarak elde edebilirsin, çünkü araya giren işaret rakam dizisini orada böler. Aynı tokenizer'ı kullanan GPT-3.5'in 2023'teki bir sürümü, 7–9 basamaklı sayılarla doksan toplamanın düz yazımda %75,6'sını, soru da cevap da virgülle ayrılınca %97,8'ini doğru yaptı. Virgül yerine # konunca kazanç sürdü, yani neden virgülün tanıdıklığı değildi. Aynı işaretler 374,2'deki gibi soldan sayılarak konunca girdi yine uzadı, kesim eski yerinde kaldı ve kazanç gelmedi. Geriye kesimin yeri kalıyor. Kazanç modelden modele değişir; kendi modelinde düz yazımı, ayracın hem soruda hem cevapta durduğu yazımla karşılaştır.

Başka bir işte de gereken bilginin parçanın içinde kalıp kalmadığına bak. GPT-4o, tırnak içindeki "arkadaşlarımla" kelimesini ark, adaş, ları ve mla diye alır; ş, ikinci parçanın içindedir. Kaçıncı harf olduğunu sormadan önce harfleri numaralayarak yazdır. Model parçaların harflerini eğitimde çoğunlukla öğrenir; yazdığı her harf ayrı bir parça olur ve yazım doğruysa cevap metnin içinde durur. Bu adım Türkçede sınanmadı, yazdığı harflere göz at.

Kesim fiyatı da belirler. Sözlük, kurulduğu metinde sık geçen parçalarla dolar; orada az yer tutan dilin kelimeleri daha kısa parçalara bölünür. İnsan Hakları Evrensel Bildirgesi'nin Türkçesi İngilizcesinden biraz kısa olduğu hâlde GPT-4'te onun iki katı token tutar, token başına ücretlendirilen hizmette de iki katına mal olur. Bu, modelin Türkçeyi kötü bildiğini göstermez; dildeki başarı, gördüğü Türkçe metnin miktarına da bağlıdır.

Her yanlış da kesimden gelmez. Kimi tokenizer'lar her rakamı ayrı parça yapar; orada hizasızlık oluşmaz, toplama yine yanlışsa neden başka yerdedir. "strawberry"de kaç r olduğunu saymak da parçaları açınca düzelmeyebiliyor: bir denemede harflerine ayrılmış kelimelerde sekiz modelin altısı daha kötü saydı. Bize göre zorluk, tekrar eden harfin hesabını tutmaktır; nedeni token'larda arayanlar da var.
