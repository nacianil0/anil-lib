---
article_id: "article_82d5dc14-e5af-46cf-8d49-08c01632e40e"
slug: "goruntu-ve-video-uretimi-difuzyona-giris"
source_hash: sha256:a685a02da7370e158b877376066842c7ed8c3d3a74307a67e4d738adbbc47525
approved_at: 2026-12-24
explains: ["difüzyon", "kılavuzluk", "fid"]
relies_on: ["model", "eğitim", "sinir ağı", "istem"]
---

Bir ağa rastgele gürültüden resim çıkarmayı öğretebilmemizin nedeni, resmi bozan tarafın biz olmamızdır: temiz bir resme kendi çektiğimiz gürültüyü eklersek "hangi gürültüyü ekledim?" sorusunun doğru cevabı elimizde hazır durur. **Difüzyon** denen bu yöntemde ağ, soruyu her bozulma düzeyinde cevaplamayı öğrenir.

Gürültüyü bulmak resmi bulmaya yeter, çünkü ikisinin hangi oranda karıştığı bellidir. Temiz değeri 0,8 olan bir pikselin yarısını al, üstüne −0,4'lük bir gürültünün 0,87 katını ekle; sonuç 0,05 olur. Ağ yalnız 0,05'i ve iki katsayıyı belirleyen gürültü düzeyini görür. Gürültüyü doğru bulursa payını çıkarır, kalanı ikiyle çarpar ve 0,8'e döner.

Yine de iş tek hamlede bitmez, ağ kusursuz olsa bile. Temiz piksel yalnız 0,8 ya da −0,8 olsun, ikisi de eşit sıklıkta görülsün. İkisinden de sıradan bir gürültüyle 0,05'e gelinebilir. Hangisi olduğu bilinemeyince hatayı en küçük yapan cevap ikisinin ortasıdır, yani 0'a yakın bir sayı. Resimde bunun karşılığı bulanık bir taslaktır: aynı gürültülü tuvale uyan birçok resmin ortalaması. Bu yüzden üretim rastgele bir tuvalden turlarla ilerler. Her turda ağ taslağı çıkarır, tuval o taslağa doğru biraz daha az gürültülü bir düzeye taşınır. Gürültü azaldıkça olasılıklardan biri ağır basar, taslak keskinleşir.

Bedeli, ağın kaç kez ve ne büyüklükte bir tuval üzerinde çalıştığı belirler. Tur sayısı eğitimden sonra, üretirken seçilir, ama azaltmanın bir sınırı var: az tura elverişli bir yöntemle bile aynı ağ, 100 turda 4,16, 10 turda 13,36 FID alıyor (FID, üretilen resimler kümesinin gerçek resimlere uzaklığıdır; küçüğü iyidir). Bedeli düşürmenin öteki yolu tuvali küçültmektir. Resimdeki bilginin çoğu gözün seçemediği ayrıntı olduğundan, resim önce küçük bir sayı ızgarasına sıkıştırılır, turlar orada atılır, sonuç resme açılır.

İstenen resmi almak için ağ her turda iki tahmin yapar: biri istemi görerek, biri görmeden. Aradaki fark, istemin tek başına kattığı şeydir; onu büyütmek resmi isteme daha sıkı bağlar. **Kılavuzluk** denen bu düğme her turun işini iki katına çıkarır ve çok açılırsa resimler birbirine benzemeye başlar. Her isteme makul bir görsel arayana uyan ayar, çeşitli bir veri kümesi üretmek isteyene zarar verebilir. FID, kusurun gerçeğe benzemeyen resimler mi, birbirine benzeyen resimler mi olduğunu ayırmaz.

Gürültüyü bilmek, tuvalde resimden bir iz kaldığı sürece resmi bilmeye yeter. Saf gürültüde ne eklendiğini tam bilmek bile resim hakkında hiçbir şey söylemez; iz zayıfladıkça küçük bir tahmin hatası da resimde kat kat büyür. Çok turda bu hatayı sonraki turlar düzeltir, birkaç turda düzeltecek tur kalmaz. Az tur için ağ bu yüzden yeniden eğitilir: örneğin gürültünün yerine temiz resmi tahmin eder, hedefi de uyan resimlerin ortalaması yerine eski ağın aynı tuvalden turlarla vardığı tek sonuç olur.
