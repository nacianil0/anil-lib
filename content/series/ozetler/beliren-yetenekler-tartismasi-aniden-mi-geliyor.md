---
article_id: "article_52181264-3d26-49d0-9ec1-389114608a81"
slug: "beliren-yetenekler-tartismasi-aniden-mi-geliyor"
source_hash: sha256:c98955155e6dd48db6855fbcaf2839c951c4d0525920220cd3b39021f8ba5a9d
approved_at: 2026-12-24
explains: ["beliren yetenek"]
relies_on: ["model", "eğitim", "token", "kayıp", "ön eğitim"]
---

Bir beceri model büyüdükçe düzgün ilerlerken puanı uzun süre sıfırda kalıp birden fırlayabilir, çünkü puanlama kuralı ara ilerlemeyi göstermeyebilir. Küçük modellerde görülmeyip büyüklerde ortaya çıkan beceriye **beliren yetenek** denir. Böyle bir sıçrama görünce ilk iş, ne kadarının modelden, ne kadarının ölçme biçiminden geldiğini ayırmaktır.

Cevabı yirmi token (kelime ya da kelime parçası) süren bir soru düşün. Kural, cevabın tamamı doğruysa 1, değilse 0 versin. Token'ları birbirinden bağımsız sayarsak, yirmisinin birden doğru olma olasılığı yirmi olasılığın çarpımıdır. Token başına doğruluk 0,50'den 0,80'e çıkarken tam puan olasılığı ancak 0,01'e varır. Doğruluk 0,90 olunca 0,12'ye, 0,99 olunca 0,82'ye çıkar. Aynı cevapları doğru token oranıyla puanlasan düzgün bir rampa görürdün. Cevap üç token olsaydı uçurum oluşmazdı; 0,80 doğrulukta bile tam puan olasılığı 0,51 olurdu.

Çoktan seçmeli soruda bu çarpım yoktur ama not yine eşiklidir. Doğru şıkkın olasılığı büyüyen üç modelde 0,24, 0,27 ve 0,31 olsun, en güçlü yanlış şık 0,29'da dursun. Olasılık adım adım artar, not 0, 0, 1 olur. Soruların çoğunda not birbirine yakın model boylarında 1'e dönüyorsa sınavın eğrisi de sıçrar.

Az ölçüm de aynı görüntüyü verir. Binde bir başaran model yüz denemede çoğunlukla sıfır alır. Eğride yalnız birkaç model varsa dik ama düzgün bir yükseliş kopuk görünür.

Araştırmacılar bazı ünlü sıçramalarda modellere dokunmadan aynı cevapları kısmi puan veren bir kuralla yeniden puanladı ve sıçrama kayboldu. Bu, modelin ilerlemediğini göstermez; ilerleme gerçektir, ani oluşu kuraldan gelmiştir. Hangi kuralın doğru olduğu sorduğun şeye bağlıdır. Modelin ne öğrendiğini izliyorsan kısmi puana bakarsın. Kodun derlenip derlenmediğini soruyorsan ya hep ya hiç puan doğrudur, çünkü yarım çalışan kod işine yaramaz.

Ölçme biçimi her sıçramayı açıklamaz. Bir çalışma modelleri boylarına göre değil, ön eğitimde metni tahmin ederken ne kadar yanıldıklarına, yani kayıplarına göre dizdi. Dört şıklı bir konu sınavında doğru şıkka verilen ortalama olasılık, kayıp belli bir değere inene kadar 0,25'te, yani rastgele seçimin düzeyinde kaldı, sonra yükselmeye başladı. Olasılık eşikli bir ölçü değildir; sıçramayı yalnız not verme kuralı kursaydı bu sayının baştan beri artması gerekirdi. Yükselişin neden o kayıp değerinde başladığı henüz açıklanmadı. Kısmi puanla, yeterince soruyla ve çok sayıda modelle bakınca da başarı bir noktaya kadar tabanda bekliyorsa, nedeni modelde ararsın.

Adı konmuş bir görevin ne zaman geleceğini küçük modellerin eğrisini uzatarak kısmen kestirebilirsin. Hata görevden göreve çok değişir: bir çalışmanın dört tahmini, ölçülen başarıdan %0,05 ile %19 arasında saptı. Hangi yeni yeteneğin geleceği ise böyle kestirilemez, çünkü kimsenin ölçmediği bir görevin uzatılacak eğrisi yoktur.
