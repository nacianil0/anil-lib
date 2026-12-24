---
article_id: "article_325cc537-6231-4bb1-9cc0-8bae9daabe8c"
slug: "olasilik-ve-istatistik-mulakat-icin-cekirdek"
source_hash: sha256:eb76e577437b1bd8ef33820760ab4de3c8dee77a9a08e83a105cd30c3a1972b2
approved_at: 2026-12-24
explains: ["dağılım", "koşullu olasılık", "beklenen değer", "varyans"]
relies_on: ["hash tablosu", "rastgeleleştirilmiş algoritma"]
---

Bir ortalama, hangi durumun ne sıklıkta geldiği söylenmeden bir şey anlatmaz. 100 öğelik bir listede baştan sona arıyorsun. Her öğe eşit sıklıkta aranıyorsa ortalama 50,5 öğeye bakarsın. Aramaların yüzde 90'ı ilk on öğeye eşit dağılıyor, kalanı öteki doksana eşit dağılıyorsa ortalama 10,5'e iner. Kod aynı, değişen sıklıklar. Olası değerlerin ve her birinin olasılığının bu listesine **dağılım** denir.

Bir olasılık da elindeki bilgiye bağlıdır. Yeni bir şey öğrenince ona uymayan sonuçları atar, kalanların payını toplamları yine 1 edecek biçimde büyütürsün; bulduğun koşullu olasılıktır. Binde bir görülen bir hastalığın testi hastaların da sağlıklıların da yüzde 99'unda doğru sonuç versin. Taranan yüz bin kişide 100 hasta vardır, 99'u pozitif çıkar; 99.900 sağlıklının yüzde 1'i, yani 999 kişi de yanlışlıkla pozitif çıkar. Hasta birinin pozitif çıkma olasılığı yüzde 99, pozitif çıkan birinin hasta olma olasılığı ise 99/1.098, yaklaşık yüzde 9'dur. Hastalık, testin yanlış alarmından on kat seyrek olduğu için pozitiflerin çoğu sağlıklıdır.

Değerleri olasılıklarıyla çarpıp toplarsan **beklenen değeri** bulursun; deneyi çok yinelediğinde ortalaman ona yaklaşır. Bir parayı 100 kez at ve turaları say. Soruyu 100 parçaya böl: bu atış tura mı? Her parça 1 ya da 0 verir, beklentisi 1/2'dir, toplam 50 eder. Parçaların birbirini etkileyip etkilemediğini sormadın, çünkü yaptığın bir toplamı ikiye ayırmaktır: her sonuçta iki sayıyı toplayıp olasılıkla çarpmak ile ikisini ayrı ayrı çarpıp sonra toplamak aynı şeyi verir.

Bu yüzden bir parayı bir kez atıp sonucu 100 kez saydığında da ortalama 50 çıkar, ama sayı hep 0 ya da 100'dür. Ayrı ayrı 100 atışta ise sonuç yüzde 99,8 olasılıkla 35 ile 65 arasına düşer, çünkü bağımsız atışların fazlası ile eksiği birbirini büyük ölçüde götürür. Kopyalar hep birlikte aynı yana sapar. Bu farkı, ortalamadan uzaklığın karesinin ortalaması olan varyans gösterir: kopyalarda 50² = 2.500, bağımsız atışlarda tek atışın 1/4'lük varyansı 100 kez toplandığı için 25.

"Ortalamada hızlı" denen bir algoritmaya da aynı iki soruyu sorarsın. Rastgele olan ne? Girdiyse, girdiyi seçen biri ortalamayı bozabilir. Algoritma kararını kendi yazı turasıyla veriyorsa girdiyi seçen kişi atışı göremez; hesapta girdi hakkında bir şey varsaymadıysan beklenti kötü girdiler için de geçerlidir. Süre ortalamadan ne kadar sapar? Maliyet çok sayıda küçük ve bağımsız parçadan oluşuyorsa az. Çoğu, boyunu şansın belirlediği birkaç adımdan geliyorsa girdi büyüse de sapma oranının küçülmesini bekleyemezsin.

Hesap, varsaydığın dağılım kadar doğrudur. Hash tablosunda anahtarların hücrelere eşit olasılıkla düştüğünü varsayarsın; yerleştirme kuralını bilen biri hepsi aynı hücreye düşen anahtarlar seçerse ortalaman geçersizdir. Yüzde 9 da rastgele taranan kişinin cevabıdır. Belirtisi olduğu için test yaptıranların yüzde 10'u hastaysa yüz binde 9.900 gerçek pozitife 900 yanlış alarm düşer ve cevap yüzde 91,7 olur.
