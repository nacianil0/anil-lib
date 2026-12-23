---
article_id: "article_ffb7fe2e-37b4-4cbd-a1de-01044c11886e"
slug: "metin-uretimi-ornekleme-sicaklik-ve-olasiliklar"
source_hash: sha256:1f66fa14f5e2e38f627ffcf4e442b04622ff88c3bb32685827fdecbe842b10e4
approved_at: 2026-12-23
explains: ["örnekleme", "sıcaklık", "açgözlü seçim", "top-k", "top-p"]
relies_on: ["dil modeli", "token", "eğitim"]
---

Dil modeli metin yazmaz; verilen metnin ardından gelebilecek her token'a, yani her kelimeye ya da kelime parçasına, bir pay verir. Metni bir döngü üretir: paylardan bir token seçilir, metne eklenir ve model uzamış metinle yeniden çalıştırılır. Seçilen token geri alınmaz, sonraki bütün paylar ona göre hesaplanır. Bu yüzden seçme kuralı, modele hiç dokunmadan metnin karakterini değiştirir. Döngü kendiliğinden durmaz; bir uzunluk sınırı ya da öteki token'lar gibi seçilen özel bir bitiş işareti gerekir.

"Bugün hava çok" cümlesinde "güzel" %31, "sıcak" %22, "soğuk" %18, "yağmurlu" %9 pay alsın. En güvenli görünen kural her adımda en büyük payı almaktır; buna açgözlü seçim denir. Oysa model insanların bu cümleyi nasıl sürdürdüğünü kusursuz öğrenmiş olsa bile, yüz kişiden 69'u "güzel"den başka bir şey yazardı. Açgözlü seçim yüz seferin yüzünde "güzel" der. Uzun metinde bu sapma her adımda yinelenir. Üstelik bir kez yazılan ifadenin payı yükselir ve ifade yeniden seçilir; model bunu büyük olasılıkla eğitim metinlerindeki tekrarlardan öğrenmiştir. GPT-2 adlı modelle böyle yazılan uzun metinlerin yaklaşık dörtte üçü aynı ifadeyi yineleyerek tıkandı; insan metinlerinde bu oran binde üçtü.

Öteki yol **örnekleme**, yani payları oranında çekiliş yapmaktır. "güzel" yüz seferin yaklaşık 31'inde gelir. Aynı soruya farklı cevaplar almanın başlıca nedeni budur: ilk farklı kelimeden sonra iki metin ayrı yollara gider. Bedeli, dört kelimenin dışında kalan %20'den gelir. Bu pay, dağılımın kuyruğu denen on binlerce kelimeye bölünmüştür; beş çekilişten biri oraya düşer. Model o devamları eğitimde neredeyse hiç görmediği için paylarını iyi bilmez. Oradan gelen aykırı bir kelime metne girince sonraki adımlar da tuhaf bir cümleyi sürdürür.

**Sıcaklık** çekilişten önce payların arasını açar ya da kapatır. Sıcaklık T ise her payın 1/T kuvveti alınır, sonra toplam yeniden 1'e getirilir. "güzel" "sıcak"ın 1,41 katıdır; T = 0,5 iken payların karesi alınır ve fark 2 kata açılır, T = 1,5 iken 1,26 kata iner. Sıra hiç değişmez. T sıfıra yaklaştıkça açgözlü seçime varırsın, 1'in üstüne çıktıkça küçük paylar büyür. Kuyrukta onlardan on binlerce vardır ve toplamları "güzel"i geçebilir; yüksek sıcaklıkta metin bu yüzden saçmalar.

Sıcaklık kuyruğu inceltebilir, silemez. Kesme kuralları siler ve kalan payları yeniden ölçekler. Top-k her adımda aynı sayıda aday tutar. Top-p ise payları büyükten küçüğe toplar ve toplam p'ye ulaşınca durur. "Türkiye'nin başkenti" cümlesinde Ankara %92 alıyorsa p = 0,9 tek adayda durur, hava cümlesinde birçok adayı içeride bırakır. k = 3 olsaydı Ankara'nın yanında iki yanlış şehir de kalırdı.

Açgözlü seçimin tekrara saplanması uzun ve açık uçlu metinlerde ölçüldü. Başkent sorusu gibi cevabı belirli kısa bir işte tek aday açık ara öndedir ve onu almak iyi bir karardır; çekilişe, hikâye gibi birçok iyi devamı olan metinlerde ihtiyacın olur.

Bu ayarların hiçbiri hangi adayın doğru olduğunu bilmez. Model bir soruda yanlış cevaba %55, doğru cevaba %35 vermişse sıcaklığı düşürmek yanlışı %70'e, sonra neredeyse %100'e çıkarır. Sıra değişmediği için doğru cevap hiçbir ayarda öne geçmez.
