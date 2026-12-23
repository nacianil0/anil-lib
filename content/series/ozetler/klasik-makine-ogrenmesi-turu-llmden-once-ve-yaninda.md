---
article_id: "article_5d9c2ab7-64f1-4e83-8b70-2c1fa9d6e05a"
slug: "klasik-makine-ogrenmesi-turu-llmden-once-ve-yaninda"
source_hash: sha256:7b0cb69931d5d2d644e4c85fc3e973ec5ffc0c2a2b7345a72b1875598a082d2b
approved_at: 2026-12-24
explains: ["en yakın komşu", "karar ağacı", "torbalama", "gradyan artırma", "döndürmeye göre değişmezlik"]
relies_on: ["model", "sinir ağı", "etiket", "transformer", "oynaklık"]
---

Bir öğrenme yöntemini öne geçiren, yeniliği değil, verinin biçimi hakkındaki varsayımının tutmasıdır. Eğitim örnekleri, görülmeyen bir örneğin etiketini tek başına belirlemez: aynı örneklerle bağdaşan sayısız kural vardır. Her yöntem bunların arasından bir varsayımla seçer. Varsayım tutarsa yanlış kuralların çoğu baştan elenir, az örnek yeter. Tutmazsa yöntem çoğu zaman yine öğrenir, ama çok daha fazla örnek harcar.

En sade hâli **en yakın komşudur**: hiçbir şey eğitmez, yeni örneğe ona en çok benzeyen eski örneğin etiketini verir. Bütün iş "yakın olan aynı etiketi taşır" varsayımına kalır. Geliri lira yerine bin lirayla yazınca en yakın kişi de cevap da değişebilir.

**Karar ağacı** başka bir şey varsayar: cevap, tek tek sütunlara konan eşiklerle bölünür. "Gelir 40 binden az mı?" gibi sorular sorar ve her seferinde sınıfları en iyi ayıran soruyu seçer. Tek ağaç, birkaç örnek değişince bambaşka çıkabilir. Bu yüzden yüzlercesi birlikte kullanılır: torbalama, verinin farklı örneklemlerinde yetişen ağaçların ortalamasını alıp bu oynaklığı azaltır; gradyan artırma her yeni ağacı öncekilerin kalan hatasına uydurur.

100 satırlık bir tablo düşün. Sınıfı tek bir sütundaki eşik belirliyor, yanında hiçbir şey anlatmayan 100 sütun var. Böyle bir denemede tek ağaç yüzde 99,5 doğruluğa ulaştı, küçük bir sinir ağı yüzde 74'te kaldı. Sonra tablo rastgele döndürüldü: her yeni sütun eskilerin geri çevrilebilir bir karışımı oldu, bilgi eksilmedi. Ağ yine yüzde 74'teydi, ağaç yüzde 55'e, neredeyse yazı turaya düştü.

Düz bir ağ girdileri ağırlıklarla çarpıp toplar. Veri döndürülünce aynı işi, onunla birlikte dönmüş ağırlıklar görür. Eğitim rastgele ağırlıklardan başlayıp hiçbir yönü kayırmadığı için onları da aynı kolaylıkla bulur. Bu **döndürmeye göre değişmezliğin** bir bedeli var: ağ hangi yönlerin gerçek sütun olduğunu bilmez, boş sütunları ayıklamak için örnek harcar. Ağaç her soruda tek sütuna baktığı için bu bilgiyi hazır getirir; sütunlar karışınca üstünlüğünü yitirir.

2022'de yaklaşık 10 bin satırlık gerçek tablolarda da benzeri görüldü. Ağaç toplulukları, her tabloda sıfırdan eğitilen ağların önündeydi; yalnız sayı içeren tablolar döndürülünce sıra tersine döndü. Çünkü "yaş" ve "gelir" ayrı ayrı anlamlıdır, karışımları çoğu zaman değildir.

Sütunun tek başına bir şey söylemediği yerde bu üstünlük kalmaz. Bir fotoğrafta anlam tek pikselde değil, komşu piksellerin deseninde durur. Ağaç, eğitimde gördüğü aralığın dışında da işe yaramaz: en büyüğü 100 metrekare olan evlerle eğitildiyse 500 metrekarelik eve bildiği en büyük evlerin fiyatını biçer. Rakip aynı bilgiyi başka yoldan edinince de fark kapanır. Çok sayıda yapay tabloda önceden eğitilmiş transformer'lar ve her sütunu ayrı çarpandan geçirip boş olanı kısabilen ağlar Aralık 2026 itibarıyla ağaçlarla yarışıyor, birçok tabloda onları geçiyor.

Yeni bir tabloda bu yüzden iki şeye bakılır: sütunlar tek başına anlam taşıyor mu ve denenen yöntem, iyi ayarlanmış bilinen bir yöntemi gerçekten geçiyor mu? İki aile arasındaki fark sık sık önemsizdir ya da ayarları biraz değiştirmenin kazandırdığından küçüktür.
