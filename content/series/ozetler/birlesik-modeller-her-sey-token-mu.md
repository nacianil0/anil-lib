---
article_id: "article_04339cdc-e5a8-423a-b152-fe02b31222cc"
slug: "birlesik-modeller-her-sey-token-mu"
source_hash: sha256:348ece87fccbefdba83735f706598dc6225ed70a2567f022d94ad04cfd1d4362
approved_at: 2026-12-24
explains: ["görüntü kodu"]
relies_on: ["dil modeli", "sözlük", "vektör", "katman", "kayıp", "difüzyon"]
---

Dil modeline görüntü ürettirmek için görüntü parçalarına sözlükte numara verebilirsin, ama numara şart değildir; modele gereken, her konumda öğrenebileceği ve içinden çekiliş yapabileceği bir olasılık dağılımıdır.

Sorun son katmanda başlar. O katman yalnız sözlükteki satırlara puan verir ve birini seçer. Orada "yeşil bir yaprağın kenarı" diye bir satır yoktur. Görüntüyü vektörler olarak verirsen okur, ama listede yeri olmayanı üretemez.

Numara vermek için bir kodlayıcı görüntüyü küçük bir ızgaraya indirir ve her hücreyi birkaç sayıyla yazar. Hücre (0,7; 0,4) olsun. Öğrenilmiş bir defterde ona en yakın girdi 2 numaralı (0,5; 0,5) ise diziye yalnız "2" yazılır. Bu numara bir **görüntü kodudur**. Kodlar sözlüğe yeni satırlar olarak eklenince aynı model cümlenin ortasında onları da üretebilir, bir çözücü de resmi çizer.

İki bedeli var. Birincisi, kodlayıcının ve yuvarlamanın attığı ayrıntı geri gelmez; örnekte (0,2; −0,1) farkı gitti. Tabeladaki yazı atılanın içindeyse en iyi model de onu göremez. Defteri büyütmek yuvarlama hatasını küçültür, ama doğru kodu tahmin etmeyi zorlaştırır. İkincisi, dizi modeli bir sıra ister ve görüntünün kendi sırası yoktur. Satır satır üreten model resmin üstünü, altında ne olacağını bilmeden çizer.

Numaranın asıl kazandırdığı, hazır bir dağılımdı. Sonlu listede her seçeneğin bir olasılığı olur; kayıp da çekiliş de bu olasılıklardan çıkar. Listeyi kaldırıp doğrudan bir sayı istersen bunlar kaybolur: yarı yarıya siyah ya da beyaz olabilecek bir yer için kare hatası en küçük tek cevap gridir. Difüzyon dağılımı listesiz verir. Dil modeli her konum için bir ipucu çıkarır, küçük bir ağ o ipucuna bakıp parçayı gürültüden adım adım temizler. Kayıp, eğitimde parçaya eklenen gürültüyü tahmin etme hatasıdır. Her çekiliş başka bir gürültüden başladığı için aynı yerden bazen siyah, bazen beyaz çıkar; (0,7; 0,4) de yuvarlanmadan kalır.

Aynı boyda modellerle yapılan bir deney iki bedeli birlikte sınıyor. Satır satır üretimde kodların yerine yuvarlamasız eğitilmiş bir kodlayıcının vektörleri konunca çizilenlerin gerçek görüntülere uzaklığı 19,58'den ancak 19,23'e iniyor. Sıra rastgele olup hücreler birbirini iki yönde görebilince aynı değişiklik 8,75'i 3,43'e indiriyor. Benzer bir düzende, kodlar için eğitilmiş kodlayıcıda yuvarlamayı sonradan atlamak az kazandırdı; kazancın çoğu, yuvarlamasız eğitilmiş ve ayrıntıyı daha iyi koruyan kodlayıcıyla geldi.

Başka bir veri türünü modele katarken önce onu modelsiz kodlayıp geri çöz. Kaybolan, işin için önemsizse numara en kolay yoldur. Önemliyse daha ayrıntılı bir kodlayıcı dene; kayıp yuvarlamadan geliyorsa yuvarlamasız eğitilmiş birine geçip dağılımı numarasız öğret.

Kodlar hem ayrıntıyı koruyacak kadar zengin hem tahmin edilebilecek kadar düzenliyse numaradan vazgeçmek bir şey kazandırmayabilir. Aynı veri ve hesapla eğitilen iki modelden kod kullanan, istenen nesneleri doğru çizmede difüzyonla aynı düzeyde kaldı. Modelden yalnız metin çıkacaksa bu seçim gündeme gelmez, görüntüyü vektör olarak okutmak yeter.
