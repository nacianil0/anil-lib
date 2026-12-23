---
article_id: article_e97ef8ba-1ea2-4ffd-9c0d-53c0df68ba95
title: "Sinir Ağları: Katmanların İçinde Ne Oluyor?"
slug: sinir-aglari-katmanlarin-icinde-ne-oluyor
category: foundations
level: beginner
reading_order: 3
summary: "Tek bir doğrunun yetmediği yerde yerine ne konur ve doğru cevabı hiç görmeyen ara birimler nasıl eğitilir? Nöronu, katmanı, aktivasyonu ve geriye yayılımı küçük sayılarla elde kurar."
tags:
  - sinir-aglari
  - aktivasyon
  - geriye-yayilim
  - temsil-ogrenimi
  - derin-ogrenme
content_hash: sha256:029599f85489993f2a3a691aaa7eaf8efbb900f862334af4e881a57f7122fe1b
classification_version: 1
classification_batch: 0
revised_at: "2026-12-23"
revision_note: "Düzeltildi: ağırlık payının yönünde değil tersi yönünde güncellenir; paylar yol boyunca çarpılır, yollar birleşince toplanır. XOR'un tek çizgiyle neden çözülemediği de doğru gerekçesiyle anlatıldı."
---
## Doğrunun duvarı

Üç ev düşün: 100, 200 ve 300 metrekare; fiyatları 2, 4 ve 7 milyon lira. 2\. makalede bu evlere tek bir doğru uydurmuştuk: fiyat = w × büyüklük. w = 2 ilk iki evi tam tutturuyor, üçüncüde 1 milyon lira eksik kalıyordu; üçünü birden tutturan bir w yoktu. Doğrunun eğimi her yerde aynıdır, bu fiyatlar ise 200 metrekareden sonra hızlanıyor.

Görüntüde durum daha ağırdır. Doğrusal bir model her piksele, öbür pikseller ne olursa olsun aynı ağırlığı verir. Oysa aynı pikselin parlaması bir fotoğrafta kedinin gözüne, ötekinde duvardaki ışığa işaret eder; anlamı çevresine bağlıdır.

Tek doğru yetmiyorsa yerine ne koyarız ve onu yine aynı döngüyle, kaybı ölçüp parametreleri azar azar oynatarak nasıl eğitiriz? Bu yazının cevabı, tarihi 1943'e uzanan sinir ağı (neural network): küçük hesap birimlerini katman katman üst üste dizmek.

## Tek nöronun anatomisi

Sinir ağının yapı taşı küçük bir hesap birimidir: nöron (neuron). Bir nöron üç şey yapar. Girdilerinin her birini kendi ağırlığıyla çarpar; çarpımları toplar ve üstüne sapma (bias) denen sabit bir sayı ekler; son olarak bu toplamı aktivasyon (activation) denen bir fonksiyondan geçirir. Bu fonksiyonun verdiği sayıya da nöronun aktivasyonu denir: "aktivasyonu yüksek" demek, nöron o girdiye büyük bir sayı verdi demektir. Şekil 1 akışı gösteriyor.

![Bir yapay nöronun bileşenleri: girdiler ağırlıklarla çarpılıp toplanır, sapma eklenir ve sonuç aktivasyon fonksiyonundan geçerek çıktıyı üretir](assets/noron-anatomisi.svg "Şekil 1 — Tek nöronun anatomisi")

Küçük bir sayısal örnekle izleyelim. Girdiler x₁ = 2 ve x₂ = 1 olsun; ağırlıklar w₁ = 0,5 ve w₂ = −1, sapma b = 1. Toplam: 2 × 0,5 + 1 × (−1) + 1 = 1. En eski aktivasyon bir eşikti: toplam sıfırı aşarsa nöron "1" der, aşmazsa "0". Burada 1 &gt; 0 olduğundan çıktı 1. Ağırlıklar ve sapma, 2. makaledeki parametrelerdir: bir nöronu "ayarlamak", bu sayıları değiştirmek demek.

Sapma, nöronun ne kadar toplamdan sonra 1 diyeceğini ayarlar. Tartılı toplam + b > 0 demek, tartılı toplam −b'yi aşsın demektir. Sapma −1,5 olsaydı aynı nöron, tartılı toplamı 1,5'i geçmeden 1 demezdi. Sapma hiç olmasaydı karar yeri hep 0'da kalır, nöron onu kaydıramazdı.

Warren McCulloch ile Walter Pitts 1943'te nöronu bir eşik birimi olarak modelledi ve bu birimlerden kurulan ağların mantık işlemlerini hesaplayabildiğini gösterdi. Onların nöronunda sayısal ağırlık yoktu: yeterli sayıda girişi açıksa ve onu susturan bir giriş yoksa çalışıyordu, bağlantıları da değişmiyordu. Yani öğrenmiyordu. Frank Rosenblatt'ın 1958'de tanıttığı perceptron, ağırlıklarını örneklere bakarak değiştiren nöronu getirdi. Mark I adlı makinesinde ağırlıklar, motorlarla çevrilen ayar düğmeleriydi (potansiyometre); öğrenme, kelimenin gerçek anlamıyla düğmelerin dönmesiydi.

## Aktivasyon: üst üste doğrular yine doğrudur

Aktivasyonu atsak ne kaybederiz? "Doğrusal nöronları" üst üste bağlayıp görelim. İlk katmanda iki nöron olsun: y₁ = 2x + 1 ve y₂ = 3x − 2. İkinci katmandaki nöron bunları tartıp toplasın: z = 4y₁ − y₂ + 5. Yerine koyunca: z = 4(2x + 1) − (3x − 2) + 5 = 8x + 4 − 3x + 2 + 5 = 5x + 11. İki katman, dört ağırlık, üç sapma ve sonuç yine tek bir doğru.

Bu bir rastlantı değil. Burada doğrusal (linear), grafiği düz çizgi olan demek; bir doğrunun çıktısını başka bir doğruya verince eğimler çarpılıp toplanır, sabitler birleşir ve geriye yine tek eğimle tek sabit kalır. Katman sayısı yüz, parametre sayısı milyonlarca olsa da değişmez: aktivasyon yoksa bütün katmanlar tek bir doğruya, çok girdide tek bir düzleme sadeleşir. Aktivasyonun görevi bu doğrusallığı kırmaktır; nöronun çıkışını büker.

Bükmenin ne kazandırdığını en sade örneğinde görelim. ReLU (rectified linear unit) denen fonksiyon, girdi negatifse 0, değilse girdinin kendisini verir; grafiği tek köşeli bir çizgidir. Büyüklüğü yüz metrekare, fiyatı milyon lira olarak yazıp üç eve dönelim: fiyat = 2x + ReLU(x − 2). Sonuçlar 2, 4 ve 6 + 1 = 7; üç ev de tuttu. İkinci terim, sapması −2 olan bir nöron: 200 metrekareye kadar susar, sonra araya girip eğimi 2'den 3'e çıkarır. (Büyüklük artı olduğu için 2x de 2 × ReLU(x) demektir, yani toplam iki nöron var.)

Bir nöron daha ekleyip çıktısını −2,5 ile tartarsan eğim 300 metrekareden sonra 3'ten 0,5'e iner ve fiyatın artışı yavaşlar. Sapma kırığın yerini, nöronun çıktısını tartan ağırlık eğimin ne kadar değişeceğini belirler. Her nöron eğriye bir kırık ekleyebilir; yeterince kırık, kıvrılan bir ilişkiyi istediğin kadar yakından izler. Eldeki noktaları tam tutturmanın iyi model demek olmadığı ise burada da geçerli: 2. makaledeki ezberci eğri de bütün noktalardan geçiyordu.

Kırığı elle koymak kolay; doğru yerini veriden bulmak için bükmenin bir özelliği daha olmalı. Gradyan inişi, "bu parametreyi birazcık oynatırsam kayıp ne kadar değişir?" sorusuyla yol alır. Cevap olan sayı 2. makaledeki eğimdir; bütün parametrelerin eğimleri yan yana yazılınca adı gradyan (gradient) olur. Sert eşik bu soruya işe yarar bir cevap veremez: eşiğin uzağındaki küçük dokunuşlar çıktıyı hiç değiştirmez, tam eşikteki küçücük bir dokunuş ise onu 0'dan 1'e atlatır, açık/kapalı bir anahtar gibi.

Uzun süre kullanılan çözüm sigmoid'di: her girdiyi 0 ile 1 arasına yumuşakça sıkıştıran S biçimli bir eğri. Sigmoid bir dimmer düğmesi gibidir: her küçük dokunuşun küçük ve ölçülebilir bir etkisi vardır. (Benzetme, Michael Nielsen'in 2015 tarihli kitabındaki gerekçeden uyarlandı.) Yalnız dimmerin işi ışığı kısmaktır, sigmoid'in asıl işi doğrusallığı kırmaktır; dokunuşa cevap vermesi de onu öğrenebilir kılar. Üç bükmeyi yan yana koyalım:

| toplam | eşik | sigmoid | sigmoid'in eğimi | ReLU | ReLU'nun eğimi |
|---|---|---|---|---|---|
| −10 | 0 | 0,00005 | 0,00005 | 0 | 0 |
| −2 | 0 | 0,12 | 0,105 | 0 | 0 |
| 0 | 0 | 0,50 | 0,25 | 0 | köşe |
| 2 | 1 | 0,88 | 0,105 | 2 | 1 |
| 10 | 1 | 0,99995 | 0,00005 | 10 | 1 |

Sigmoid'in bedeli ilk ve son satırda. Toplamı çok büyük artı ya da çok büyük eksi olan bir nöron eğrinin düz ucuna "doyar": toplamı 0'dan 0,1'e çıkarmak çıktıyı 0,025 artırır, 10'dan 10,1'e çıkarmak yalnız 0,000004. Orada ağırlığı oynatmak neredeyse hiçbir şeyi değiştirmediği için nöron neredeyse hiç öğrenmez.

ReLU'nun pozitif tarafında eğim hep 1'dir: toplam ne kadar büyürse büyüsün, küçük bir oynama çıktıya aynen geçer. Bedeli negatif taraftadır. Orada eğim 0'dır; bütün örneklerde negatifte kalan bir nöronun ağırlıkları hiç değişmez. Sıfırdaki köşe ise pratikte sorun çıkarmaz, yazılım o tek noktada iki yandaki eğimlerden birini kullanır.

ReLU'nun işe yaradığını deneyler gösterdi. Vinod Nair ve Geoffrey Hinton 2010'da onun bir model ailesinde sonuçları iyileştirdiğini, Xavier Glorot, Antoine Bordes ve Yoshua Bengio 2011'de derin ağlarda tanh'a (sigmoid'in −1 ile 1 arasına sıkıştıran akrabası) denk ya da ondan iyi çalıştığını ölçtü. Tek bir "en iyi aktivasyon" yok: Qwen3 dil modelleri, yumuşak bir bükmeyi ikinci bir tartılı toplamla çarpan SwiGLU'yu kullanıyor. Yine de öğrenmeye ReLU'dan başlamak doğru varsayılan seçimdir.

## Katmanlar: girdiyi yeniden tarif etmek

Tek nöron tek sayı verir. Daha fazlası için nöronları katman (layer) hâlinde yan yana dizer, katmanları da üst üste bindiririz: bir katmandaki her nöron aynı girdiye bakar ve kendi ağırlıklarıyla kendi çıktısını üretir; bu çıktılar demeti, yani katmanın aktivasyonları, bir sonraki katmanın girdisi olur. Demek ki her katman iki adımdır: önce girdileri ağırlıklarla tartıp toplar (doğrusal dönüşüm), sonra her sonucu büker (aktivasyon). Doğrusal olmayan ilişkileri öğrenebilmeyi ikinci adım sağlar; o olmasa katmanlar 5x + 11 örneğindeki gibi tek adıma inerdi. Çok katmanlı ağlara derin ağ denir; "derin" sözcüğü katman sayısından başka bir şeye işaret etmez.

Bir katman, girdisini olduğu gibi taşımaz; onu yeni bir dile çevirir ve ham sayıların yerine, görev için daha kullanışlı özellikleri anlatan sayılar koyar. Her katmanın çıktısı, girdinin yeni bir temsilidir (representation). Bu kavram serinin sonuna kadar peşimizden gelecek.

Çarpıp toplayan bir birim bir özelliği nasıl yakalar? 2 × 2 piksellik bir görüntü parçası al; parlak piksel 1, karanlık piksel 0 olsun. Nöron soldaki iki pikseli 1, sağdaki ikisini −1 ile tartsın; sapması −1, bükmesi ReLU olsun. Solu parlak, sağı karanlık parçada tartılı toplam 2, çıktı 1 olur. Parça baştan başa parlaksa artılarla eksiler birbirini götürür ve çıktı 0'dır; ters yönlü ve yatay geçişte de 0 çıkar. Ağırlıklar burada bir kalıp gibi çalışır: nöron, girdisi kalıba benzediğinde büyük sayı verir. Bu nöronun kalıbı, soldan sağa parlaktan karanlığa geçen bir kenardır.

Sonraki katman aynı işi kenar nöronlarının çıktıları üzerinde yapar: köşe, iki ayrı kenar nöronunun birlikte yüksek olduğu yerdir. Özelliklerin kademe kademe büyümesinin nedeni bu; her katman yalnız bir öncekinin bulduklarını birleştirebilir.

Görüntü ağlarında bu gidiş gözlenebildi. O ağlarda nöron resmin tamamına değil küçük bir parçasına bakar ve aynı ağırlıklar resmin her yerinde yeniden kullanılır; böylece kenar nerede olursa olsun yakalanır. Bu düzene evrişim (convolution) denir. Matthew Zeiler ve Rob Fergus, 2014'te yayımlanan çalışmalarında böyle bir ağın katmanlarının neye tepki verdiğini örnek görüntülerle gösterdi: ilk katman kenarlara ve renklere, ikincisi köşelere, üçüncüsü dokulara, dördüncüsü köpek yüzü ve kuş bacağı gibi parçalara, beşincisi bütün nesnelere. Şekil 2 bu gidişi daha az basamakla, temsilî olarak çiziyor.

![Soldan sağa dört kutuluk temsilî akış. Girdi (pikseller): açık ve koyu karelerden bir ızgara. İlk katmanlar, kenarlar: farklı yönlerde kısa çizgiler. Sonraki katmanlar, basit şekiller: daire, köşe ve yay. Çıktı, kavram: kedi yazan kutu. Altta dört kutuyu birleştiren şerit: her katman yeni bir temsil.](assets/temsil-katmanlari.svg "Şekil 2 — Katmanlar boyunca temsil dönüşümü, temsilî çizim")

Bu özellikleri kimse elle yazmadı; ağ onları veriden kademe kademe kendisi öğrendi. Buna temsil öğrenimi (representation learning) denir. Önemi, başarının büyük ölçüde temsile bağlı olmasından gelir; Yoshua Bengio, Aaron Courville ve Pascal Vincent'in 2013 tarihli derlemesi bu düşünce üzerine kuruludur. Aynı bilgi uygun sayılarla yazıldığında kolay, uygunsuz sayılarla yazıldığında zor bir soruya dönüşür.

Bu resmin iki sınırı var. Birincisi: kenar→şekil→nesne merdiveni, büyük görüntü ağlarında gözlenmiş sağlam bir bulgudur ama bir doğa yasası değildir; her ağda ve her görevde aynı tertiplikte tekrarlanacağının garantisi yok. İkincisi: "her nöron tek bir kavramı tanır" diye varsayamazsın. Birçok nöron anlaşılır tek bir şeye tepki verir, ama hepsi değil. Temsil dağıtık olabilir: bir kavram çok sayıda nörona yayılır ve tek bir nöron, birbiriyle ilgisiz birçok şeye tepki verebilir. Chris Olah ve arkadaşlarının 2020'de Distill dergisinde, erken aşama araştırma olarak yayımladığı inceleme ikisine de örnek verir. Bir görüntü ağındaki tek bir nöron hem kedi yüzlerine, hem araba önlerine, hem de kedi bacaklarına tepki veriyordu. Aynı ağda bir katman arabayı tek bir nöronda topluyor, sonraki katman bu bilgiyi asıl işi köpek tanımak gibi görünen birçok nörona dağıtıyordu.

## XOR duvarı ve ilk kış

Temsilin bir soruyu nasıl kolaylaştırdığı en küçük örnekte görülebilir. İki girdi var; yalnız biri 1 ise cevap 1, ikisi de 0 ya da ikisi de 1 ise cevap 0. Mantıkta buna XOR denir. Tek bir eşik nöronu bu kuralı uygulayabilir mi?

Nöron, toplamın tam sıfır olduğu yerde karar değiştirir. İki girdide bu yer düz bir çizgidir, örneğin x₁ + x₂ − 0,5 = 0. Çizginin bir yanında toplam artı, öbür yanında eksidir; ağırlıklar çizginin yönünü, sapma yerini belirler. Şimdi dört olası girdiyi bir karenin köşelerine yerleştir: (0,0) ile (1,1) köşeleri "0", (0,1) ile (1,0) köşeleri "1". Kalemi al ve "1" köşelerini "0" köşelerinden ayıran tek bir düz çizgi çizmeyi dene.

Çizemezsin. "1" köşelerini birleştiren köşegen ile "0" köşelerini birleştiren köşegen karenin tam ortasında kesişir. "1"ler çizginin bir yanında kalsaydı aralarındaki orta nokta da o yanda kalırdı; "0"lar için aynısı öbür yanda geçerli. Bir nokta iki yanda birden olamaz. Marvin Minsky ve Seymour Papert, 1969 tarihli *Perceptrons* kitabında bu türden sınırları kanıtladı; XOR, kanıtladıkları çok daha genel sınırların en küçük örneğidir.

Çözüm için girdi ile çıkışın arasına iki nöronluk bir gizli katman (hidden layer) koy. İki nöron da girdileri 1 ile tartar, yalnız sapmaları farklıdır. a nöronu x₁ + x₂ − 0,5 > 0 ise 1 der; sorduğu soru "girdilerden en az biri açık mı?" olur. b nöronu x₁ + x₂ − 1,5 > 0 ise 1 der: "ikisi birden açık mı?" Çıkış nöronu a'yı 1, b'yi −1 ile tartar, sapması −0,5'tir: "en az biri açık, ama ikisi birden değil."

| köşe | a | b | a − b − 0,5 | çıktı |
|---|---|---|---|---|
| (0,0) | 0 | 0 | −0,5 | 0 |
| (0,1) | 1 | 0 | 0,5 | 1 |
| (1,0) | 1 | 0 | 0,5 | 1 |
| (1,1) | 1 | 1 | −0,5 | 0 |

Ayırt etmek istediğimiz "1" durumlarının ikisi de aynı noktaya, a = 1, b = 0 noktasına düştü; artık tek bir düz çizgi yetiyor. Gizli katman koordinat sistemini yeniden çizdi, yani girdiye yeni bir temsil verdi. Bunu yapan eşiktir. Gizli nöronların eşiklerini kaldırıp toplamlarını olduğu gibi geçirirsen a − b dört köşede de 1 olur, çıkışın toplamı hep 0,5 çıkar ve ağ köşeleri ayırt edemez.

İki soruyu burada biz seçtik; 1969'da eksik olan da ara katman değil, onu veriden eğitmenin yoluydu. Rosenblatt'ın makinesinde bir ara katman vardı, ama bağlantıları rastgele kurulmuştu ve yalnız son ağırlıklar öğreniyordu. Dönemin öncülerinden Bernard Widrow, çok katmanlı ağları eğitmeyi defalarca deneyip başaramadıklarını ve alanı bu yüzden bıraktığını anlatır. İlk yapay zekâ kışını tek başına kitabın başlattığı sık söylenir; oysa kitap çıktığında araştırmacıların çoğu ayrılmış, kurallarla çalışan simgesel yapay zekâ öne geçmişti. Minsky ve Papert çok katlı sürümün de kısır kalacağını kanıtsız olarak tahmin etmişti. Teoremleri doğruydu, bu tahmin yanlış çıktı.

## Geriye yayılım: hatayı geriye pay etmek

Kayıp, ağın en sonunda, çıktı ile gerçek değer karşılaştırılınca hesaplanır. Ortadaki bir gizli nöronun çıktısını ise kimse "doğru cevapla" karşılaştırmaz; o yalnızca bir ara hesaptır. Ağırlıklarını hangi yönde oynatacağız?

Nöronun doğru cevabı bilmesi gerekmez. Gereken tek şey, onu birazcık oynatınca kaybın ne kadar değiştiğidir. Bu sayıya nöronun payı diyelim; her ağırlığın da böyle bir payı var. Sözcük burada bölüşme değil duyarlılık anlatıyor. Yenilen bir takımda her oyuncu için "biraz daha hızlı koşsaydı sonuç ne kadar değişirdi?" diye sorduğunu düşün: cevaplar toplanınca yenilgiyi vermez, bazıları eksi de çıkar. Geriye yayılım (backpropagation), ağdaki bütün payları çıkıştan girişe doğru, katman katman hesaplayan yöntemdir.

Dayandığı kural şu: art arda bağlı iki işlemden ilki oynamayı 3 katına, ikincisi 2 katına çıkarıyorsa toplam etki 6 kattır. Buna türevin zincir kuralı (chain rule) denir. Her işlem için yerel bir soru sorulur, "girdim birazcık oynasa çıktım ne kadar oynar?", ve kayıptan geriye yürürken bu yerel duyarlılıklar çarpılır.

Bunu en küçük zincirde sayılarla izleyelim. Girdi x = 2 olsun. İlk ağırlık w₁ = 0,5 ile çarpılınca z = 1 çıkar; ReLU pozitif sayıyı olduğu gibi geçirir, gizli nöronun çıktısı h = 1 olur. İkinci ağırlık w₂ = 3 ile çarpılınca tahmin çıkar, adına ŷ diyelim: ŷ = 3. Doğru cevap 2; kayıp da 2. makaledeki gibi hatanın karesi olsun: (3 − 2)² = 1. Kolay izlensin diye sapmaları sıfır aldık; fiyat gibi bir sayı tahmin ettiğimiz için çıkışta bükme de yok. Şekil 3'ün üst satırı bu ileri geçişi soldan sağa gösteriyor.

![Üst satırda ileri geçiş soldan sağa beş kutudur: x = 2, w₁ (0,5) ile çarpılıp z = 1, ReLU'dan geçip h = 1, w₂ (3) ile çarpılıp ŷ = 3 ve kayıp = 1. Alt satırda geri geçiş sağdan sola vurgulu kutulardır: kayıptan ŷ'nin payı 2 × (ŷ − 2) = 2, w₂ = 3 ile çarpılıp h'nin payı 6, ReLU için 1 ile çarpılıp z'nin payı 6. En altta iki ağırlığın payı durur: w₂'nin payı 2 × h = 2, w₁'in payı 6 × x = 12.](assets/geriye-yayilim-zinciri.svg "Şekil 3 — Paylar geriye doğru çarpılarak taşınır")

Şimdi sağdan sola dönüyoruz; alt satır bu dönüşü gösteriyor. Tahmini 0,001 artır: hata 1,001, karesi yaklaşık 1,002 olur, yani kayıp oynamanın iki katı kadar artar. Karesel kayıpta bu kat hep hatanın iki katıdır: 2 × (3 − 2) = 2. w₂ tahmine h ile çarpılarak girer, bu yüzden onu 0,001 oynatmak tahmini 0,001 × h kadar oynatır; payı 2 × h = 2 × 1 = 2'dir. Gizli nörona geçerken bu kez w₂ ile çarparız, çünkü h'deki küçük bir oynama tahmine üç katı olarak yansır: 2 × 3 = 6. ReLU'nun pozitif bölgesinde yerel duyarlılık 1'dir, sayı 6 olarak kalır. Son halka: w₁ zincire x ile çarpılarak girdiği için payı 6 × x = 6 × 2 = 12. w₁ doğru cevabı hiç görmedi, ama payının içinde hatanın izi var: 12 = 2 × hata (1) × 3 × 1 × 2. Tahmin doğru olsaydı bu pay 0 çıkar, w₁ yerinde kalırdı.

Sonucu kendin denetleyebilirsin: w₁'i 0,5'ten 0,501'e çıkarıp ileri geçişi yeniden yap. z = 1,002, ŷ = 3,006 ve kayıp (1,006)² ≈ 1,012 olur; kayıp 0,012 arttı, bunu 0,001'lik oynamaya bölünce 12 çıkar.

Pay, ağırlık artınca kaybın ne kadar arttığını söyler; kaybı azaltmak için ters yöne gitmek gerekir. Gradyan inişi her ağırlığı payının tersi yönünde, payıyla orantılı bir adımla oynatır. Öğrenme oranı 0,01 olsun: w₁ ← 0,5 − 0,01 × 12 = 0,38 ve w₂ ← 3 − 0,01 × 2 = 2,98. Yeni tahmin 2,98 × 0,38 × 2 ≈ 2,265, kayıp 1'den yaklaşık 0,070'e iner. Payı büyük olan ağırlık daha çok oynadı. z negatif olsaydı ReLU'nun yerel duyarlılığı 0 olur ve w₁'e hiç pay ulaşmazdı.

Bu zincirde kayba giden tek yol var. Gerçek bir ağda ise nöron sonraki katmanda birçok nöronu besler ve kaybı birkaç yoldan birden etkiler. O zaman yol boyunca çarpar, yollar birleşince toplarsın. h iki kola ayrılsın; kollar 3 ve −1 ile çarpılıp tahminde toplansın, tahminin payı da 2 olsun. h artınca bir kol tahmini 3 kat yukarı, öbürü 1 kat aşağı iter; h'nin payı 2 × 3 + 2 × (−1) = 4 eder.

w₁'in payını 0,001'lik denemeyle de bulduysak neden geriye yürüyoruz? Çünkü denemeyi her ağırlık için ayrı yapmak gerekir: 60 milyon ağırlıklı bir ağda tek bir güncelleme, ağı 60 milyon kez baştan çalıştırmak demektir. Geriye yürürken tahmine gelen 2 bir kez bulunur, hem w₂ hem h için kullanılır; h'ye gelen 6 da ondan önceki bütün ağırlıklar için. Ortak çarpanlar kayba yakın uçta durduğu için hesap oradan başlar. Böylece bütün payların maliyeti, tek bir ileri geçişinkiyle aynı mertebede kalır.

Uzun çarpımların bir sorunu var. Sigmoid'in eğimi en dik yerinde bile 0,25'tir. Ağırlıklar 1 dolayındaysa on katman geri giden bir yolda pay, 0,25'in on kez çarpılmasıyla yaklaşık milyonda bire iner ve ilk katmanlar neredeyse hiç öğrenmez. Ağırlıklar büyükse aynı çarpım bu kez katlanarak büyür. Birincisine sönen, ikincisine patlayan gradyan denir. Yoshua Bengio, Patrice Simard ve Paolo Frasconi 1994'te sorunu, bir diziyi adım adım okuyan tekrarlı ağlarda gösterdi: arada geçen adım arttıkça gradyanla öğrenmek zorlaşıyordu. Glorot ve Bengio 2010'da sigmoid'in derin ağlardaki bir başka kusurunu ölçtü: çıktısının ortalaması sıfırdan uzak olduğu için en üstteki gizli katmanı düz bölgeye itebiliyordu. ReLU'nun pozitif taraftaki eğimi 1 olduğundan çarpımı küçültmez, ama ağırlıkların etkisi kalır.

Yöntemi üne kavuşturan, David Rumelhart, Geoffrey Hinton ve Ronald Williams'ın 1986'da Nature'da yayımlanan makalesidir; matematiği daha eskidir. Ters yönde verimli türev hesabı 1970'te Finlandiyalı yüksek lisans öğrencisi Seppo Linnainmaa'nın tezinde yayımlanmıştı ve fikrin kökleri 1960'ların kontrol teorisine uzanır. (Bu tarihi derleyen Jürgen Schmidhuber, öncelik tartışmasının taraflarından biridir.) Rumelhart ve arkadaşlarının gösterdiği başkaydı: gradyanla eğitilen gizli katmanlar, kimse onlara ne olmaları gerektiğini söylemeden, işe yarar iç temsiller öğreniyordu. Sert eşiğin yerine eğimi olan bir bükme konunca, XOR'da elle seçtiğimiz iki soru gibi soruları ağ kendisi bulabiliyordu. Bugünkü derin öğrenme kütüphaneleri de her eğitim adımında bu yöntemi çalıştırır.

## Her fonksiyonu öğrenebilir mi?

Her nöron eğriye bir kırık ekleyebiliyorsa, yeterince nöronla her eğri izlenebilir mi? 1989'da George Cybenko ile ondan bağımsız olarak Kurt Hornik, Maxwell Stinchcombe ve Halbert White bunun kanıtını yayımladı. Bugün evrensel yaklaşıklık teoremi (universal approximation theorem) denen sonuca göre tek gizli katmanlı bir ağ, yeterince nöronla, sınırlı bir bölge üzerindeki (diyelim 0 ile 500 metrekare arası) her sürekli fonksiyonu istenen hassasiyette yaklaşıklayabilir. Koşul aradaki aktivasyondadır; sigmoid de ReLU da onu sağlar. Bükme yoksa nöron sayısı ne olursa olsun elde tek bir doğru kalır. Her bükme de yetmez: yalnız kare alan nöronların kaç tanesini toplarsan topla, sonuç en çok bir parabol olur.

"Sinir ağları her şeyi öğrenebilir" cümlesi bu teoremi dört yerden aşar. Birincisi, teorem yaklaşıklıktan söz eder, tam hesaplamadan değil: hatayı istediğin kadar küçültebilirsin ama genelde sıfırlayamazsın. İkincisi, hata yalnız sürekli ilişkilerde her noktada birden küçülür. Ani sıçrayan bir ilişkide sıçramanın çevresinde, istediğin kadar daraltabildiğin bir şerit kalır ve model orada yanılabilir.

Üçüncüsü, "yeterince nöron" çok büyük bir sayı olabilir. Girdilerin her birini 10 dilime bölersen tek girdide 10, iki girdide 100, on girdide on milyar parça çıkar; hatayı küçültmek için dilimleri inceltmek gerektikçe parça sayısı bu üsle büyür. Chinmay Hegde'nin ders notları, parçaları tek tek kuran iki gizli katmanlı bir ağ için aynı büyümeyi 1/ε^d diye yazar: ε göze aldığın ortalama hata, d girdi sayısıdır. Bu, parça parça kurmanın bedelidir; her ilişki bu kadar nöron istemez.

Dördüncüsü ve en önemlisi: bu bir varlık teoremidir. "Böyle ağırlıklar vardır" der; gradyan inişinin o ağırlıkları bulacağını da, bulunan ağın 2. makalede gördüğümüz anlamda yeni veriye genelleyeceğini de söylemez. XOR'da bile görülür: kuralı tam verebilen iki ReLU nöronlu ağı 1.000 ayrı rastgele başlangıçtan eğittiğimizde yalnız 215'i dört köşeyi de doğru öğrendi, ötekiler takılıp kaldı (kendi denememiz; ağırlıklar ortalaması 0, standart sapması 1 olan normal dağılımdan, sapmalar 0, öğrenme oranı 0,1, 5.000 adım; bu ayarlar değişince oran da değişir). Temsil edebilmek, öğrenebilmek demek değildir.

Tek gizli katman ilkece yetiyorsa neden üst üste katman diziyoruz? Çünkü yan yana nöronlar kırıkları toplar, üst üste katmanlar çarpabilir. 2 × ReLU(x) − 4 × ReLU(x − 0,5) işlemi 0 ile 1 arasını ortasından katlar: çıktı 0'dan 1'e tırmanır, sonra yeniden 0'a iner; iki düz parça. Çıktıyı aynı işlemden bir daha geçirirsen her parça yeniden katlanır ve dört parça olur. On kez üst üste, toplam 20 nöronla 1.024 parça elde edersin. Tek gizli katmanda ise her nöron en çok bir kırık ekler; aynı eğri en az 1.023 nöron ister.

Daha genel kanıtlar da var. Ronen Eldan ve Ohad Shamir 2016'da öyle fonksiyonlar kurdu ki iki gizli katmanlı, makul boyda bir ağ onları yaklaşık olarak hesaplıyor; tek gizli katmanla buna yaklaşmak için o katmana, girdi sayısıyla üstel artan sayıda nöron koymak gerekiyor. Kanıtın kapsamı dar: bu sonuçlar özel kurgulanmış fonksiyon aileleri içindir ve derinliğin gerçek dünya verisindeki başarısını ne ölçüde açıkladıkları tartışmalıdır. Deneyler de göreve göre değişir. Gregor Urban ve arkadaşları küçük görüntülerden oluşan CIFAR-10 kümesinde sığ ağlara derin bir ağı taklit ettirdi; birden çok evrişim katmanı olmayanlar ona yetişemedi. Aynı çalışma, daha önce başka işlerde sığ ağların bunu bazen başardığını da not eder.

## İkinci bahar: eski fikir, yeni yakıt

1986'nın ardından gelen ilgi 1990'ların ortasında yeniden azaldı: çok katmanlı ağları eğitmek zordu, yatırımcılara verilen büyük sözler tutulmamıştı ve başka öğrenme yöntemleri iyi sonuç veriyordu. Alan yine de durmadı. 1998'de yayımlanan bir evrişimli ağ sistemi günde birkaç milyon çek okuyordu; 2006'dan sonra da derin ağları eğitmenin yeni yolları bulundu. Şekil 4 bu iniş çıkışları gösteriyor.

![Yıllara göre orantılı zaman çizgisi: 1943 yapay nöron (fikir), 1958 perceptron (öğrenme), 1969 Perceptrons kitabı (eleştiri), 1986 geriye yayılım (yayılma), 2012 AlexNet (sıçrama). İki soluk bant ilginin düştüğü dönemleri gösterir: ilk kış, 1965–1985; durgunluk, 1995–2006. Altta "bantların sınırları yaklaşıktır" yazar.](assets/sinir-agi-tarihi.svg "Şekil 4 — Sinir ağlarının iniş ve çıkışları")

2012'de üç koşul aynı ağda buluştu. Birincisi veri: ImageNet yarışması 2010'dan beri her yıl 1000 sınıfa ayrılmış 1,2 milyon dolayında etiketli görüntü sunuyordu. İkincisi donanım: bir katmandaki nöronlar birbirini beklemez, hepsi aynı girdiyi okuyup kendi toplamını yapar; aynı küçük işi binlerce kez aynı anda yapabilen grafik işlemcileri (GPU) bu yüzden işe uyuyordu. Üçüncüsü, başta ReLU, eğitimi hızlandıran seçimlerdi.

Alex Krizhevsky, Ilya Sutskever ve Geoffrey Hinton'ın AlexNet adıyla anılan ağının yaklaşık 60 milyon parametresi vardı; iki oyuncu sınıfı ekran kartında (üçer gigabaytlık GTX 580) beş-altı günde eğitildi. Yarışmada model her görüntü için beş tahmin verir, doğru cevap beşinin arasında yoksa hata sayılır. Yalnız yarışma verisiyle eğitilmiş beş ağın ortalaması yüzde 16,4 hata yaptı; daha büyük bir veriyle ön eğitilmiş iki ağ da katılınca hata yüzde 15,3'e indi. İkinci sistem yüzde 26,2'de kaldı. Aynı makale ReLU'nun katkısını da ölçtü: küçük bir karşılaştırmada ReLU'lu ağ aynı eğitim hatası düzeyine, tanh kullanan eşdeğerinden altı kat hızlı ulaştı.

2012'de yeni bir öğrenme algoritması keşfedilmedi. Geriye yayılım 1970 ve 1986'nın, öğrenen ağırlık 1958'in, nöron 1943'ün fikriydi; değişen koşullardı.

### Sırada ne var

Elimizde sayıları katman katman yeni temsillere çeviren, ağırlıklarını da geriye yayılımla bulan bir ağ var. Ama yalnız sayı alıyor. Piksel de metrekare de zaten sayıdır, "kedi" kelimesi değil. Kelimeleri, anlamlarını kaybetmeden bu ağın işleyebileceği sayılara nasıl çeviririz?

## Kaynakça

- McCulloch, W. S. & Pitts, W. (1943). *A Logical Calculus of the Ideas Immanent in Nervous Activity*. Bulletin of Mathematical Biophysics. [Bağlantı](https://link.springer.com/article/10.1007/BF02478259)
- Rosenblatt, F. (1958). *The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain*. Psychological Review. [Bağlantı](https://doi.org/10.1037/h0042519)
- Olazaran, M. (1991). *A Historical Sociology of Neural Network Research*. Doktora tezi, University of Edinburgh. [Bağlantı](https://era.ed.ac.uk/handle/1842/20075)
- Nielsen, M. (2015). *Neural Networks and Deep Learning*. Çevrimiçi kitap; yazarı Kasım 2026'da yayından kaldırdı, adreste nedenini anlatan notu var. [Bağlantı](http://neuralnetworksanddeeplearning.com/)
- Goodfellow, I., Bengio, Y. & Courville, A. (2016). *Deep Learning*, 1. ve 6. bölümler. MIT Press; çevrimiçi sürümü ücretsiz. [Bağlantı](https://www.deeplearningbook.org/contents/mlp.html)
- Nair, V. & Hinton, G. E. (2010). *Rectified Linear Units Improve Restricted Boltzmann Machines*. ICML. [Bağlantı](https://icml.cc/Conferences/2010/papers/432.pdf)
- Glorot, X., Bordes, A. & Bengio, Y. (2011). *Deep Sparse Rectifier Neural Networks*. AISTATS, PMLR. [Bağlantı](https://proceedings.mlr.press/v15/glorot11a.html)
- Qwen Team (2025). *Qwen3 Technical Report*. arXiv:2505.09388. [Bağlantı](https://arxiv.org/abs/2505.09388)
- Shazeer, N. (2020). *GLU Variants Improve Transformer*. arXiv:2002.05202. [Bağlantı](https://arxiv.org/abs/2002.05202)
- Zeiler, M. D. & Fergus, R. (2014). *Visualizing and Understanding Convolutional Networks*. ECCV. [Bağlantı](https://cs.nyu.edu/~fergus/papers/zeilerECCV2014.pdf)
- Bengio, Y., Courville, A. & Vincent, P. (2013). *Representation Learning: A Review and New Perspectives*. IEEE TPAMI. [Bağlantı](https://dl.acm.org/doi/10.1109/tpami.2013.50)
- Olah, C., Cammarata, N., Schubert, L., Goh, G., Petrov, M. & Carter, S. (2020). *Zoom In: An Introduction to Circuits*. Distill. [Bağlantı](https://distill.pub/2020/circuits/zoom-in/)
- Minsky, M. & Papert, S. (2017 [1969]). *Perceptrons: An Introduction to Computational Geometry*. MIT Press (1988 genişletilmiş baskısının yeniden basımı). [Bağlantı](https://doi.org/10.7551/mitpress/11301.001.0001)
- Liu, Y. *The Perceptron Controversy*. Tarih denemesi (hakemli değil). [Bağlantı](https://yuxi.ml/essays/posts/perceptron-controversy/)
- Bengio, Y., Simard, P. & Frasconi, P. (1994). *Learning Long-Term Dependencies with Gradient Descent is Difficult*. IEEE Transactions on Neural Networks. [Bağlantı](https://pubmed.ncbi.nlm.nih.gov/18267787/)
- Glorot, X. & Bengio, Y. (2010). *Understanding the Difficulty of Training Deep Feedforward Neural Networks*. AISTATS, PMLR. [Bağlantı](https://proceedings.mlr.press/v9/glorot10a.html)
- Rumelhart, D. E., Hinton, G. E. & Williams, R. J. (1986). *Learning Representations by Back-Propagating Errors*. Nature. [Bağlantı](https://www.nature.com/articles/323533a0)
- Schmidhuber, J. *Who Invented Backpropagation?* IDSIA (araştırmacı sayfası, hakemli değil). [Bağlantı](https://people.idsia.ch/~juergen/who-invented-backpropagation.html)
- Cybenko, G. (1989). *Approximation by Superpositions of a Sigmoidal Function*. Mathematics of Control, Signals and Systems. [Bağlantı](https://link.springer.com/article/10.1007/BF02551274)
- Hornik, K., Stinchcombe, M. & White, H. (1989). *Multilayer Feedforward Networks are Universal Approximators*. Neural Networks. [Bağlantı](https://doi.org/10.1016/0893-6080%2889%2990020-8)
- Hegde, C. (2022). *Foundations of Deep Learning* ders notları, "Universal approximators". NYU Tandon. [Bağlantı](https://chinmayhegde.github.io/fodl/representation02/)
- Eldan, R. & Shamir, O. (2016). *The Power of Depth for Feedforward Neural Networks*. COLT, PMLR. [Bağlantı](http://proceedings.mlr.press/v49/eldan16.pdf)
- Urban, G. ve ark. (2016). *Do Deep Convolutional Nets Really Need to be Deep and Convolutional?* arXiv:1603.05691. [Bağlantı](https://arxiv.org/abs/1603.05691)
- LeCun, Y., Bottou, L., Bengio, Y. & Haffner, P. (1998). *Gradient-Based Learning Applied to Document Recognition*. Proceedings of the IEEE. [Bağlantı](https://doi.org/10.1109/5.726791)
- Russakovsky, O. ve ark. (2015). *ImageNet Large Scale Visual Recognition Challenge*. International Journal of Computer Vision. [Bağlantı](https://arxiv.org/abs/1409.0575)
- Krizhevsky, A., Sutskever, I. & Hinton, G. E. (2012). *ImageNet Classification with Deep Convolutional Neural Networks*. NeurIPS. [Bağlantı](https://papers.nips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html)
