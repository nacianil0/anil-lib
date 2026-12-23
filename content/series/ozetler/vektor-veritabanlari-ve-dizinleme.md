---
article_id: "article_609bf004-a126-4a8c-8658-beea8f2a33f5"
slug: "vektor-veritabanlari-ve-dizinleme"
source_hash: sha256:ad964fa397623f541bd394b5859f13287e1f9339ebf69347962cdb38378e3afa
approved_at: 2026-12-24
explains: ["vektör veritabanı", "vektör dizini", "dizin bulma oranı"]
relies_on: ["vektör", "sorgu", "embedding", "getirme"]
---

Milyonlarca vektör arasında arama, en yakını kesinlikle bulma sözünden vazgeçince ucuzlar. Bir soruyu 21 milyon metin parçasının vektörleriyle tek tek karşılaştırmak kesin sonuç verir, ama her soruda 65 GB veri okutur. Daha az okumanın en doğrudan yolu, uzayı bölgelere ayırıp bazılarına hiç bakmamaktır. Bir bölgeyi güvenle atlaman için elindeki en iyi komşu, o bölgenin sınırından daha yakın olmalıdır. Uzaya düzgün dağılmış, yüzlerce boyutlu vektörlerde bu neredeyse hiç olmaz: her boyut iki vektörün arasını biraz daha açar, bir sınırı aşmak için ise birkaç boyutta biraz kaymak yeter. En yakın komşu bile uzakta, sınırlar sorgunun dibinde kalır.

Gerçek metinlerde komşuyu bulmak çoğu zaman çok daha kolaydır, çünkü anlamca yakın metinlerin vektörleri bir arada durur. Başka yerde daha yakını olmadığını kanıtlamak ise yine fazladan okuma ister. **Vektör dizini** bu kanıttan vazgeçip her soruda çok daha az veri okumayı sağlayan yapıdır. En kolay anlaşılan biçimi vektörleri önceden kümelere ayırır, soru gelince yalnızca merkezi soruya en yakın birkaç kümeyi açar.

Kaçırmanın nasıl olduğunu sayı doğrusunda gör. İki kümenin merkezi 0 ve 10, sorgu 4,9 olsun. Sorgu 0'ın kümesine düşer ve orada en yakın 3'ü bulur. Oysa 5,1 çok daha yakındır, ama sınırın öte yanında, 10'un kümesindedir. İkinci kümeyi de açarsan onu bulursun, karşılığında iki liste okursun. Ne kadar kaçıracağını, kaç küme açacağına karar vererek sen ayarlarsın. Kolay komşular ilk kümelerde, sona kalanlar uzak kümelere dağılmış olduğu için son birkaç komşu en pahalısıdır.

Dizinin tam taramanın bulacağı komşulardan kaçını yakaladığına dizin bulma oranı denir. Bu, cevabın kalitesi değildir, çünkü kaçan komşu soruyla ilgisiz de olabilir. Üç milyona yakın belgelik iki arşivde aynı ayarlı dizin, doğru belgeleri üst sıralara koyma puanını birinde yüzde 0,4, ötekinde 3,5 düşürdü. Dizinin payını görmek için aynı soruları bir kez tam taramayla, bir kez dizinle çalıştırırsın; aradaki fark dizinindir, kalanı metni vektöre çeviren modelin.

**Vektör veritabanı** dizinin yanına süzmeyi, eklemeyi, silmeyi ve makinelere bölmeyi koyar. Süzme dizini zorlar: yalnızca senin görebildiğin belgeler arasında arıyorsan ve bunlar binde birse, dizinin getirdiği en yakın adayların hepsi elenebilir. O zaman önce süzer, kalanı tek tek tararsın; 21 milyon parçanın binde biri yalnızca 21 bin vektördür.

On binlerce parçada ya da az sayıda soruda dizine hiç gerek yoktur; tam tarama yeter ve hiçbir şey kaçırmaz. Sorular belgelerden başka türden bir veriden geliyorsa da alıştığın ayara güvenemezsin. Sorgusu metin, belgesi görüntü olan bir ölçümde, öteki veri kümelerinde komşuların yüzde 90'ından çoğunu bulan dizin ancak yarısını bulabildi.
