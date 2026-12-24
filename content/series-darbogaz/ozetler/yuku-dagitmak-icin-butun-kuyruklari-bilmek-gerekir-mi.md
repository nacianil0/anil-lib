---
article_id: "article_7e8d9083-1f91-435f-9c2e-790dcf8f1efb"
slug: "yuku-dagitmak-icin-butun-kuyruklari-bilmek-gerekir-mi"
source_hash: sha256:c5c6f36552927924b83031e0e95dd64ccf158e047eca7527c1b3628625f9d2a3
approved_at: 2026-12-24
explains: ["iki seçeneğin gücü", "bayat bilgi ve sürü davranışı", "yakınlık"]
relies_on: ["doluluk", "bekleme eğrisi"]
---

İstekleri sunuculara dağıtırken hepsinin sırasını bilmen gerekmez; elindeki sayılar güncelse rastgele iki sunucuya bakıp daha boş olanını seçmek, yığılmanın büyük bölümünü önler.

Bin boş sunucu ve art arda gelen bin istek düşün. Bir istek yerleşince sıradaki geliyor, sonuncusu yerleşene kadar hiçbiri bitmiyor. Sunucu başına ortalama bir istek düşüyor. Sunucuyu her istek için rastgele seçersen en yüklüsünde kaç istek birikir? Rastgele iki aday seçip isteği daha boş olana verirsen kaç?

Benzetimde ilk kural ortalama 5,5, ikincisi 3 verdi. Rastgele seçimde bir istek belli bir sunucuyu 0,999 olasılıkla ıskalar; bu sayı bin kez kendisiyle çarpılınca 0,37 eder. Yani sunucuların %37'si boş kalır, istekler ötekilerde üst üste biner. İki adayda bir sunucunun dördüncü isteği alması için iki adayın da en az üç istek taşıması gerekir. Hesaba göre dağıtım bittiğinde bile sunucuların binde 9'u böyledir. İkisinin birden aday çıkma olasılığı 0,009 × 0,009, yani yüz binde 8'dir ve bin istekte neredeyse hiç görülmez. Küçük bir payın her basamakta yeniden karesi alındığı için yığın çabuk tükenir. Buna iki seçeneğin gücü denir.

İstekler gelip giderken de aynı kare çalışır. Aynı anda tek iş yapan 100 sunucu %90 dolu, işler ortalama 10 ms olsun. Rastgele dağıtımda her sunucu kendi sırasıyla kalır ve ortalama yanıt, tek sunucunun bekleme eğrisindeki gibi 10 / (1 − 0,9) = 100 ms olur. İki adayla 26 ms'ye iner, çünkü isteğin beklemesi için iki adayın birden dolu olması gerekir. Üçüncü aday bunu ancak 20'ye indirir. Hepsine sorup en boşa gitmek 11 ms verir, ama her istekte yüz soru ister. Sunucu aynı anda on altı iş yapabiliyorsa fark kapanır: rastgele 14, iki aday 10 ms.

Şimdi sunucular yüklerini 50 ms'de bir ortak tabloya yazsın, birbirinden habersiz uygulamalar da yalnız tabloya baksın. En boşa giden 119 ms'ye çıkar ve 99 ms'de kalan rastgelenin gerisine düşer; iki aday 40 ms verir. Bu düzende 50 ms'de 450 istek gelir. Herkes aynı sayıyı okur, ötekilerin gönderdiğini görmez ve isteklerin hepsi, benzetimde boş görünen 18 kadar sunucuya yığılır. Buna bayat bilgi ve sürü davranışı denir. İki adayda bir sunucu 450 isteğin ortalama 9'unda aday olur, payı bunu aşmaz. Yine de 9, sunucunun aynı sürede bitirdiği 5 işten fazladır. Tablo seyrek yenilendikçe bu fazlalık birikir ve bu düzende 360 ms'den sonra iki aday da rastgeleye yenilir. Eşik, doluluğa ve sunucunun aynı anda kaç iş yaptığına göre değişir. Bütün istekleri tek bir program dağıtıyor ve gönderdiğini tabloya kendisi ekliyorsa sürü oluşmaz, en boşa gitmek yeniden iyi seçimdir.

Sunucu müşterinin verisini belleğinde tutuyorsa bir iş her sunucuda aynı sürmez. Veri bellekteyken iş 10, değilken 60 ms sürsün, sunucuya saniyede 80 istek gelsin. İstekler dolaştığı için bellekte bulma oranı %99'dan %95'e inerse ortalama iş 10,5'ten 12,5 ms'ye, doluluk %84'ten %100'e çıkar. Böyle bir serviste aynı müşteriyi hep aynı sunucuya gönderirsin; bunun adı yakınlık. Karşılığında dağıtım sıralara bakmaz ve çok istek gönderen tek bir müşteri, sunucusunu doldurabilir.
