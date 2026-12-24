---
article_id: "article_ea3f03f4-8752-402b-8880-e9e6582737d0"
slug: "dengeli-arama-avlden-b-agacina"
source_hash: sha256:77088c7601caeddfd7084bbf497e1904f15bf4dc2df0436ccc936f558462d59c
approved_at: 2026-12-24
explains: ["denge", "dönüş", "b-ağacı"]
relies_on: ["ikili arama ağacı", "düğüm", "en kötü durum"]
---

Bir arama ağacının her düğümünde sol ve sağ yanın yüksekliğini en çok bir farklı tutar, bozulan yeri her ekleme ve silmeden sonra onarırsan, anahtarlar hangi sırayla gelirse gelsin arama kısa kalır. Kural olmadan 1, 2, 3 diye artan sırada gelen anahtarlar hep sağa asılır ve ağaç bir zincire döner; bir milyon anahtarda en kötü arama bir milyon karşılaştırma yapar.

Bu kurala **denge** denir. Her düğümün yalnız iki yanına bakar, yine de bütün ağacı kısa tutar. Nedenini görmek için tersini sor: h yüksekliğine, yani kökten en derin yaprağa h bağ inen bir ağaca, en az kaç düğümle çıkılır? Kökün bir yanının yüksekliği h − 1'dir; öbür yanı ondan en çok bir alçak olabildiği için en az h − 2'dir. Demek ki ağacın içinde, yüksekliği en az h − 2 olan iki ayrı ağaç durur. Yükseklik iki arttığında düğüm sayısı en az ikiye katlanır: h yüksekliği en az 2^(h/2) düğüm ister, n düğümlü ağacın yüksekliği 2 log₂ n'yi geçemez. Daha dikkatli sayınca bir milyon anahtarda en kötü yükseklik 27 çıkar.

Onarımın aracı dönüştür: bir çocuk ebeveyninin yerine çıkar, ebeveyn onun altına iner. Birkaç bağ değişir, anahtarların soldan sağa sırası bozulmaz. Boş ağaca 3, 1, 2 ekle. 3 kök olur, 1 onun soluna, 2 de 1'in sağına asılır. 3'ün solunda iki katlı bir zincir, sağında boşluk vardır; kural orada bozulur. 1'i doğrudan 3'ün yerine çıkarmak yetmez: 3, 1'in sağına iner, ikisinin arasındaki 2 onun soluna geçip yine en dipte kalır ve ağaç bu kez sağa yatar. Önce 2'yi 1'in, sonra 3'ün yerine çıkarırsan 2 kök olur, 1 ile 3 iki yanına yerleşir. Anahtarlar 3, 2, 1 diye gelseydi fazlalık ortada değil dış yanda olurdu ve tek dönüş yeterdi.

Bu iş ucuzdur, çünkü değişiklik yalnız o noktadan köke çıkan yoldaki düğümleri etkiler ve her düğüm kendi yüksekliğini saklar. Yolda her düğümde iki sayıyı karşılaştırır, gerekirse bir ya da iki dönüş yaparsın. Silmede onarım köke kadar sürebilir, ama yol logaritmik olduğundan toplam iş de logaritmik kalır.

Veri diske taşınınca saydığın şey değişir. Disk veriyi sabit boyutlu bloklar hâlinde okur ve seni bekleten, okunan blok sayısıdır. İkili ağaçta her adım yeni bir blok ister; bir milyar anahtarda bu, ağaç tam dengeli olsa bile otuz okumadır. **B-ağacı** her düğümü bir blok dolusu anahtarla doldurur. 99 anahtar sayı doğrusunu 100 aralığa ayırır; okunan her blok aramayı yüzde birine indirir. Kök dışındaki her düğümde en az 99 anahtar duruyorsa beş okuma yeter; altıncı seviye yirmi milyar anahtar isterdi. Bunu iki kural korur: bütün yapraklar aynı derinliktedir, kök dışında hiçbir düğüm 99 anahtarın altında kalamaz. Taşan düğüm ikiye bölünür, fazla boşalan komşusundan anahtar alır ya da onunla birleşir.

Veri ana bellekteyse ve karşılaştırma sayıyorsan B-ağacının kazancı kaybolur: doğru aralığı bulmak için her düğümün içinde de arama yaparsın, en kötü aramada toplam karşılaştırma tam dengeli ikili ağaçtakinin altına inmez. Dengelemenin kazancı da girdiye bağlıdır. Anahtarlar rastgele sırayla geliyorsa kuralsız ağaç da ortalamada kısa kalır ve denge aramayı ancak sabit bir kat hızlandırır.
