---
article_id: "article_8b41d7e0-32c6-4f95-a1d3-5e7c9082ab64"
slug: "genelleme-kurami-ezber-ile-ogrenme-arasinda"
source_hash: sha256:a78ea33184e1c21d81414ed23ab14cdeac99eee5484ef0b9a4aa4e7f8844649c
approved_at: 2026-12-24
explains: ["yanlılık", "oynaklık", "çift iniş"]
relies_on: ["model", "eğitim", "etiket"]
---

Eğitim hatasının sıfıra inmesi, modelin bir şey öğrendiğini göstermez. Model eldeki cevaplara onları üreten düzeni yakalayarak da uyabilir, rastlantılarını kopyalayarak da. Hangisini yaptığı ancak aynı kaynaktan gelen yeni örneklerde görünür.

En küçük örnekle başla. Gerçek değeri 2 olan bir şeyi, eşit sıklıkla 0,5, 2 ya da 3,5 gösteren bir aletle bir kez ölçtün. Bir sonraki ölçümü tahmin edeceksin. Gördüğün sayıyı aynen söylersen eğitim hatan sıfırdır, ama o ölçümün şansını da kopyalamış olursun: alet başka bir sayı gösterseydi tahminin de onunla birlikte kayardı. Tahminin, eldeki örnekler değişince ne kadar oynadığına **oynaklık** denir. Gördüğün sayıyı biraz küçültüp söylersen tahmin daha az oynar, buna karşılık ortalamada gerçeğin altında kalır. Bu kalıcı kaçırmaya **yanlılık** denir.

Hatayı farkın karesiyle ölçersen, yeni ölçümdeki ortalama hata üç parçanın toplamıdır: yanlılığın karesi, oynaklık ve yeni ölçümün kendi gürültüsü. Ölçümü aynen söylemek 0 + 1,5 + 1,5 = 3 eder. Bu örnekte en iyi sonucu veren çarpan 8/11'dir; onunla küçültüp söylemek 0,30 + 0,79 + 1,5 = 2,59 eder. Eğitim hatan artık sıfır değil, ama yeni ölçümdeki hatan düştü. Bunun nedeni, küçük bir kaçırmanın karesinin çok küçük olması, oynaklığın ise hemen azalmasıdır. Aşırıya kaçarsan kazanç biter: hep 0 dersen hiç oynamazsın, ama hata 4 + 0 + 1,5 = 5,5 olur. Büyük modellerde eğitim hatasına eklenen ve katsayılar büyüdükçe artan ceza da böyle bir küçültmedir. Dozunu, kenara ayrılmış örneklerde deneyerek seçersin. Örnek çoğaldıkça gürültü ortalamada eridiği için cezanın kazancı da azalır.

Bundan, model büyüdükçe daha çok rastlantı kopyalayacağı ve hep kötüleşeceği sonucunu çıkarmak kolaydır. Oysa büyüklük tek başına bir şey söylemiyor. Aynı görüntü ağı bir kez gerçek etiketlerle, bir kez rastgele dağıtılmış etiketlerle eğitildi ve ikisinde de sıfır eğitim hatasına indi. Yeni görüntülerde ilki yüzde 85,75, ikincisi yüzde 9,78 doğru bildi; on sınıfta rastgele tahmin de yüzde 10 tutturur.

Büyüklüğün etkisi düz bir çizgi de izlemez. Yirmi ölçüme yirmi katsayıyla uymaya çalışırsan ölçümlerin hepsini tutturan tek bir çözüm vardır. Bazı ölçümlerin girdileri neredeyse aynı, sonuçları ise gürültü yüzünden farklıdır. Küçük bir girdi farkından büyük bir sonuç farkı çıkarmak için katsayılar devleşir ve oynaklık patlar. İki yüz katsayıda ise ölçümleri tutturan çözüm sayısızdır. Aralarında aynı farkı çok sayıda küçük katsayıya bölüştürenler vardır; böyle birine inilirse oynaklık yeniden düşer. Hatanın bu tepeden sonra ikinci kez azalmasına **çift iniş** denir.

O zaman soru, tutan çözümlerden hangisine inildiğidir. "Birinci sayı artı ikincinin iki katı 5 etsin" koşulunu 1 ile 2 de sağlar, 1,8 ile 1,6 da. İkisinin de eğitim hatası sıfırdır. Yeni soru "birincinin iki katı artı ikinci" olunca ilki 4, öteki 5,2 der. Eğitim hatası aralarında seçim yapamaz. Seçimi, eğitimin nereden başladığı ve hangi adımlarla ilerlediği yapar. Eğitim koşul sağlanınca durur; aynı yordam sıfırdan yola çıkarsa birinciye, başka bir noktadan çıkarsa ikinciye varır.

Bütün hesap, yeni örneğin eski örneklerle aynı kaynaktan gelmesine dayanır. Bir hastanenin röntgenleriyle eğitip sınadığın modeli, cihazları farklı bir hastaneye götürürsen yanlılık da oynaklık da büyüyebilir ve eski sınav notun bunu haber vermez.
