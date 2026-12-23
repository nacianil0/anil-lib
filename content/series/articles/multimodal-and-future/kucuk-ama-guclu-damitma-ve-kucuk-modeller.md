---
article_id: article_40e6f7d4-4c6d-4ca2-bf54-77d31c5f2c09
title: "Küçük ama Güçlü: Damıtma ve Küçük Modeller"
slug: kucuk-ama-guclu-damitma-ve-kucuk-modeller
category: multimodal-and-future
level: intermediate
reading_order: 87
summary: "Küçük bir model, kendisinden çok büyük bir modelden neyi öğrenebilir, neyi öğrenemez? Damıtmanın nasıl çalıştığını, ne zaman doğrudan eğitmekten kârlı olduğunu ve öğretmenin yazdıklarıyla eğitilen bir modele nelerin geçtiğini ölçümlerle gösterir."
tags:
  - damitma
  - kucuk-modeller
  - budama
  - ogretmen-ogrenci
  - hesap-butcesi
content_hash: sha256:e4c29c90f9b6f821f1801002b83114eb70b0b4b19902da6ba52d5de647e967be
classification_version: 1
classification_batch: 21
revised_at: "2026-12-24"
revision_note: "Düzeltildi: öğrencinin tavanını öğretmen değil kendi boyu belirler; öğretmenin hesabı da sayılınca damıtma her zaman kârlı değildir; dil modellerinde olasılıkları yumuşatmak gerekmez."
---
## 86'nın bıraktığı üçüncü yol

Bir ağa el yazısı rakamları tanımayı öğretiyorsun ama eğitim örneklerinden bütün 3'leri çıkarıyorsun. Ağ hayatında hiç 3 görmüyor. Sınavda önüne gelen 3'lerin yine de büyük çoğunluğunu tanıyor. Bunu yapabilmesinin nedeni, doğru cevapların yanında daha büyük bir ağın cevaplarından da öğrenmiş olması.

Büyük bir modelin öğrendiğini küçük bir modele böyle aktarmaya **damıtma** (distillation) denir. Aynı kaliteyi daha az hesapla vermenin iki yolunu mimaride görmüştük: 85\. makalede her token'ı yalnız birkaç uzmana göndermek, 86\. makalede geçmişi dikkatten daha ucuza taşımak. Üçüncü yol yeni bir mimari gerektirmez, eğitimin hedefini değiştirir.

## Sert etiketin söylemedikleri

Bir sınıflandırma modelini olağan biçimde eğitirken hedef, doğru sınıfa 1, geri kalan her şeye 0 veren bir vektördür. Buna **sert etiket** diyelim. Elinde iki ayrı 2 görüntüsü olsun: birinin alt kuyruğu kıvrılmış, 3'ü andırıyor; öbürü dik ve köşeli, 7'yi andırıyor. Sert etiketleri aynıdır. Hangisinin neye benzediğini etiket söylemez.

Eğitilmiş büyük bir model ise söyler. Çıkışındaki softmax bütün sınıflara bir olasılık dağıtır. Birinci görüntüde 2'ye verilen, neredeyse 1 olan olasılığın yanında 3'e 10⁻⁶, 7'ye 10⁻⁹ düşebilir; ikinci görüntüde tersi olur. Modelin öğrendiği benzerlikler bu küçük sayılardadır. Sorun şu ki sayılar öğrencinin eğitim sinyalini neredeyse hiç etkilemeyecek kadar küçüktür.

Geoffrey Hinton, Oriol Vinyals ve Jeff Dean'in 2015 tarihli çalışması bunu 10\. makaledeki **sıcaklık** ile çözüyor. Softmax'tan önce logit'leri `T`'ye bölersen dağılım yumuşar ve küçük olasılıklar büyür. Öğretmenin yüksek sıcaklıkta ürettiği bu dağılıma **yumuşak etiket** (soft target) denir. Öğrenci aynı sıcaklıkta ona uymaya çalışır; eğitim bitince sıcaklık 1'e döner.

Ne değiştiğini küçük bir hesapla görelim. Öğretmenin logit'leri 6, 2 ve 0 olsun. `T = 1`'de olasılıklar 0,980 / 0,018 / 0,002 çıkar; `T = 4`'te 0,63 / 0,23 / 0,14. Henüz hiçbir şey bilmeyen öğrenci üç sınıfa da 0,333 veriyor. Eğitim, öğrencinin iki yanlış sınıfa verdiği olasılığı hedefle arasındaki fark ölçüsünde aşağı iter:

| Hedef | İkinci sınıftaki fark | Üçüncü sınıftaki fark |
|---|---|---|
| sert etiket | 0,333 | 0,333 |
| öğretmen, `T = 1` | 0,315 | 0,331 |
| öğretmen, `T = 4` | 0,102 | 0,193 |

Sert etiket iki yanlış sınıfa aynı davranır. `T = 1`'deki öğretmen de neredeyse öyle. `T = 4`'te üçüncü sınıf ikinciden yaklaşık iki kat güçlü itilir ve öğrenci hangi yanlışın daha az yanlış olduğunu öğrenir. Daha yüksek sıcaklık ise her öğrenciye yaramaz. `T` büyüdükçe öğrenci, öğretmenin çok düşük puan verdiği sınıflar arasındaki farkları da tutturmaya çalışır. Bu farkların bir bölümü bilgi, bir bölümü gürültü olabilir ve çok küçük bir öğrenci hepsine yetişemez. Aynı çalışmada, katmanlarında 300 ya da daha çok nöron bulunan öğrenciler 8'in üstündeki bütün sıcaklıklarda benzer sonuç verdi; 30 nöronlu öğrenciye en iyi gelen aralık 2,5 ile 4'tü. Bu yüzden `T` denenerek seçilir.

Sert ve yumuşak hedef birlikte kullanılacaksa yumuşak terim `T²` ile çarpılır. Sıcaklık arttıkça hem logit'e göre türev hem de iki dağılım arasındaki fark yaklaşık `1/T` oranında küçülür; ikisi birlikte `1/T²` eder. Çarpmazsan sıcaklığı yükselttiğin anda yumuşak hedefin sesi kısılır.

Yumuşatma, neredeyse kesin konuşan bir öğretmen için gerekir. Bir cümlenin devamı ise zaten birçok biçimde gelebilir; dil modelinin sonraki token dağılımı kendiliğinden yayıktır. Makine çevirisinde ve büyük dil modellerinde sıcaklığı deneyen iki çalışma da (Kim ve Rush; Busbridge ve arkadaşları) en iyi sonucu `T = 1`'de, yani hiç yumuşatma yapmadan alıyor.

Kazancın ölçüsü MNIST'te, 60.000 eğitim ve 10.000 test görüntüsünden oluşan el yazısı rakam kümesinde açık. İki gizli katmanı 1.200'er nöronlu, düzenlileştirilmiş büyük ağ testte 67 hata yapıyor. İki gizli katmanı 800'er nöronlu, düzenlileştirilmemiş küçük ağ 146 hata yapıyor. Aynı küçük ağ büyük ağın 20 sıcaklığındaki yumuşak etiketlerine de uymayı öğrendiğinde hata **74**'e iniyor. Hata yarıya, öğretmenle aradaki fark 79'dan 7'ye düşüyor. Büyük ağ, görüntülerin bir iki piksel kaydırılmış hâllerini de görmüştü, küçük ağ görmedi; kaydırmaya dayanıklılık da öğretmenin olasılıklarıyla geçti.

Baştaki deney aynı çalışmadan. Öğrencinin gördüğü örneklerden **bütün 3'ler siliniyor**. Öğrenci 206 hata yapıyor; bunların 133'ü, testteki 1.010 adet 3'te. Yani hiç görmediği sınıfın 877 örneğini, %86,8'ini zaten tanıyor. Kalan hataların çoğu bir çekingenlikten geliyor: son katmandaki sapma, bir sınıfın ne sıklıkla beklendiğini de taşır ve hiç 3 görmeyen öğrenci 3 beklememeyi öğrenmiştir. Yalnız bu sapma 3,5 artırılınca toplam hata 109'a, 3'lerdeki hata 14'e iniyor; 3'lerin %98,6'sı doğru. (3,5 değeri test kümesine bakılarak seçildiği için son sayı biraz iyimser.) Öğrenci 3'ün neye benzediğini öbür rakamların yumuşak etiketlerinden öğrenmiş: öğretmen 3'ü andıran kimi rakamlara, söz gelimi bazı 8'lere bakarken bu sınıfa da biraz olasılık vermişti.

Öğretmenin cevabını hedef yapmak 2015'ten eski bir fikir. Cristian Buciluă, Rich Caruana ve Alexandru Niculescu-Mizil 2006'da etiketsiz veriyi büyük bir model topluluğuna etiketletip bin kat küçük ve hızlı bir ağı ona yakın başarıya ulaştırmıştı. 2015'teki çalışma bu fikre sıcaklığı ekledi.

![Üç sütunlu tablo; sütunlar damıtmanın üç biçimi. Yumuşak etiket: aktarılan şey bütün sınıflara dağıtılan olasılık, gereken erişim çıkış dağılımı, bedeli öğretmenin her örnek için çalıştırılması, örnek sonuç MNIST'te 146 hatanın 74'e inmesi. Ara temsil: aktarılan şey ara katmanların aktivasyonları, erişim modelin içi, bedeli katmanları eşleyen ek izdüşüm, örnek sonuç yaklaşık 10 kat az parametreli öğrencinin öğretmenini geçmesi. Üretilen veri: aktarılan şey öğretmenin ürettiği metin, erişim yalnızca çıktı, bedeli üretim maliyeti ve verinin kalitesi, örnek sonuç AIME'de yüzde 47,0 yerine 72,6. Altta: üçünde de hedefi öğretmen verir; üretilen veri olasılıkları değil, öğretmenin seçtiği cevabı taşır.](assets/damitmanin-uc-aktarim-bicimi.svg "Şekil 1 — Aynı fonksiyon, üç ayrı örnekleme yeri")

Şekil 1'deki ayrımı pratikte erişim belirler. Yumuşak etiket öğretmenin çıkış dağılımını ister. Ara temsil modelin içini ister; Adriana Romero ve arkadaşlarının ICLR 2015'teki çalışması bunu ilk kuranlardan, TinyBERT gibi izleyicileri dikkat ağırlıklarını da eşliyor. Üretilen veri yalnızca çıktıyı ister, yani kapalı bir arayüzün ardındaki modelden bile alınabilir. Alınabilmesi, izin verildiği anlamına gelmez: Aralık 2026 itibarıyla Anthropic ve Google'ın arayüz koşulları, hizmetle rakip model geliştirmeyi yasaklıyor. Açık ağırlıklı bir öğretmende de 20\. makaledeki gibi lisansa bakmak gerekir.

Üretilen metin küçük olasılıkları taşımaz; o da bir sert etikettir, yalnız onu insan yerine öğretmen yazmıştır. Öyleyse neden işe yarıyor? Yoon Kim ve Alexander Rush'ın EMNLP 2016'daki makine çevirisi deneyi bir cevap veriyor. Bir cümle onlarca biçimde çevrilebilir ve insan çevirileri bu çeşitliliğin hepsini gösterir. Öğretmenin çıktısı ise her cümlede kendi tuttuğu tek yolu gösterir. Küçük öğrencinin bütün yolları değil, bu yolu öğrenmesi yeter. Öğrenci, öğretmeninden on kat hızlı çalışırken başarısını büyük ölçüde koruyor. Bu on kat iki kazancın çarpımı. Küçüklük tek başına yaklaşık 2,5 kat hızlandırıyor. Kalan yaklaşık 4 kat, öğretmenin beş aday çeviriyi yan yana izlemesinden, öğrenciye ise her adımda en olası sözcüğün yetmesinden geliyor.

Üç biçimde de öğrenci başkasının metni üzerinde eğitilir. Çalışırken ise kendi yazdığını sürdürmek zorundadır ve kendi hatasının ardından ne yapılacağını eğitimde hiç görmemiştir. Rishabh Agarwal ve arkadaşlarının ICLR 2024'teki çalışması bunu tersine çeviriyor: metni öğrenci yazar, öğretmen her token'a kendi dağılımıyla karşılık verir. Gemma 2 de ince ayar aşamasında bu düzeni kullanıyor.

## Aktarılan şey etiket değil, fonksiyon

Öğretmen, ona verdiğin her girdiye bir cevap üretir; etiketi olmayan, hatta uydurulmuş bir girdiye bile. Girdiden cevaba giden bu eşlemenin bütününe öğretmenin fonksiyonu diyelim. Damıtmada öğrencinin hedefi odur, eğitim örnekleri yalnız ondan alınmış noktalardır.

Jimmy Ba ve Rich Caruana'nın NeurIPS 2014'teki çalışması, bir konuşma tanıma görevinde tek gizli katmanlı sığ ağları derin bir ağın çıktısıyla eğitti. Sığ ağlar, doğrudan etiketlerle ulaşamadıkları doğruluğa, bazı durumlarda derin ağla aynı parametre sayısıyla ulaştı. O görevde sığ ağın eksiği kapasite değil, hedefti. Ama bu bir kural değil. Caruana'nın da yazarları arasında olduğu 2017 tarihli bir çalışma aynı şeyi CIFAR-10'da, on sınıflı küçük renkli görüntülerde sınadı. Hepsi yaklaşık 10 milyon parametreli damıtılmış öğrencilerden evrişimsiz, tek gizli katmanlı olan %69,5'te kaldı; dört evrişim katmanlı olan, yani görüntüyü küçük parçalar hâlinde tarayan ağ %92,6'ya çıktı. İyi hedef, yanlış hedefin zararını giderir; yapının eksiğini gideremez.

Lucas Beyer ve arkadaşlarının CVPR 2022'deki çalışması fonksiyon bakışından iki koşul çıkarıyor. Birincisi, öğretmen ile öğrenci **tam olarak aynı** görüntüyü görmeli. Alışıldık düzende öğretmenin cevabı bir kez hesaplanıp saklanır, öğrenci ise resmin rastgele kırpılmış bir hâlini görür. Kırpmada köpek dışarıda kaldıysa öğrenciye başka bir girdinin cevabı verilmiş olur. İkincisi sabır: bir fonksiyonu yakalamak için onu çok sayıda noktada karşılaştırmak gerekir. Yazarlar 9.600 epokla, 50 katmanlı yaygın bir görüntü ağı olan ResNet-50'yi ImageNet'te %82,8 doğruluğa çıkarıyor. Bu, çok daha büyük bir veriyle ön eğitilmiş aynı mimariden 4,4 puan yukarıda. Öğretmen tek başına %83,0 yapıyor; 82,8 için iki çözünürlükte çalışan iki öğretmenin ortalaması kullanılmış.

Tommaso Furlanello ve arkadaşlarının ICML 2018'deki çalışması öğrenciyi öğretmenle **aynı mimaride ve aynı boyutta** kuruyor. Yüz sınıflı CIFAR-100'de bir ağın hatası %18,25'ten %16,95'e iniyor; 10.000 test görüntüsünde 1.825 hata 1.695 oluyor. Öğrenci öğretmenini geçiyor. Tek koşunun payını da unutma: aynı öğrenci başka bir rastgele başlangıçla %17,61 vermiş. Denenen dört ağın dördünde de kazanç olması, tek bir sayıdan daha güvenilir bir işaret.

Hedef öğretmenin fonksiyonuysa öğrenci onu nasıl geçebilir? Tam bir kopya geçemezdi. Samuel Stanton ve arkadaşlarının NeurIPS 2021'deki çalışması kopyanın eksik kaldığını ölçüyor: öğrenci, öğretmeni tam olarak temsil edecek kapasitedeyken bile tahminleri belirgin biçimde ayrışıyor, çünkü eğitim o noktaya varamıyor. Yazarlar bu uyuma sadakat diyor; 31\. makaledeki, bir açıklamanın gerçek süreci temsil etmesi anlamındaki sadakatten ayrı bir şey. Öğretmen öğrenciyle aynı güçteyse uyum arttıkça öğrencinin test başarısı düşüyor. Öğretmen birkaç modellik bir topluluksa uyum arttıkça başarı da artıyor, damıtmanın asıl kullanımı da bu ikincisi.

Geriye kopya olmayan öğrencinin neden sert etiketle eğitilenden iyi olduğu kalıyor. Ba ve Caruana üç neden öneriyor: öğretmen hatalı etiketlerin bir bölümünü süzer, veriden öğrenilmesi güç bölgeleri sadeleştirir, emin olmadığı yerde bunu birden çok sınıfa olasılık vererek belli eder. Aynı boydaki öğrencinin öğretmenini hangi koşulda geçeceği ise tam olarak açıklanmış değil.

## Aynı bütçenin iki yolu

Küçük model istemenin nedeni çoğu zaman eğitim değil, kullanımdır. 9\. makalede adı geçen Nikhil Sardana ve arkadaşlarının örneğinde, ömrü boyunca 2 trilyon token üretecek 13 milyarlık bir model yerine 7 milyarlık bir model aynı kaliteye gelene dek daha uzun eğitiliyor. Eğitim pahalanıyor ama her token ucuzluyor; toplam hesap %17 düşüyor.

O küçük modeli elde etmenin iki yolu var: doğrudan uzun uzun eğitmek ya da bir öğretmenden damıtmak. Elinde öğretmen yoksa ve tek bir küçük model istiyorsan bütçeyi öğretmene bölme, doğrudan eğit. Öğretmen zaten varsa ya da birkaç öğrenciye yarayacaksa damıtma öne geçebilir.

Google DeepMind'ın 2024 tarihli Gemma 2 raporunda 2 milyarlık bir model 500 milyar token üzerinde iki biçimde eğitiliyor. Üç ölçütün ortalaması doğrudan eğitimde 60,3, 7 milyarlık bir öğretmenden damıtıldığında 67,7 (Şekil 2). Token sayısı aynı, hesap aynı değil. 8\. makaledeki kuralla eğitim kabaca 6 × parametre × token işlemdir: 6 × 2×10⁹ × 5×10¹¹ = 6×10²¹. Damıtmada öğretmen de her token için bir kez ileri çalışır; bu kabaca 2 × 7×10⁹ × 5×10¹¹ = 7×10²¹ işlem daha ekler. Kendi hesabımızla damıtma kolu 2,2 kat pahalı, öğretmenin kendi eğitimi de buna dahil değil. Öğretmen zaten eğitilmişse ve asıl derdin öğrencinin göreceği veriyse bu iyi bir alışveriş olabilir.

Dan Busbridge ve arkadaşlarının ICML 2025'teki çalışması soruyu ölçek yasasına çeviriyor: 143 milyon ile 12,6 milyar parametre arasında öğretmenler ve öğrenciler, 512 milyara kadar token. Üç sonuç çıkıyor.

Birincisi, veri ya da hesap yeterince bolsa damıtma doğrudan eğitimden daha düşük bir kayba götürmüyor. Neyin öğrenilebileceğini öğrencinin boyu belirler ve öğretmen bunu büyütmez. Öğretmen öğrenciyi, zaten ulaşabileceği iyi bir noktaya daha az veriyle yaklaştırır. Veri bollaştıkça doğrudan eğitim de oraya varır; üstelik onun hedefi gerçek metindir, öğretmenin kusurlarını taşımaz.

O zaman üretimde neden damıtılıyor? Çünkü bolluk uzakta. Gemma 2'nin küçük modelleri hesap-optimal sayının elli katından fazla token görmüştü; bu bile öğrenmenin bittiği yer değil. 9\. makalede gördüğün gibi hesap-optimal nokta bütçeyi bölmenin en iyi yeridir ve kayıp onun ötesinde de yavaşlayarak düşer.

İkincisi, damıtma şu iki koşul birlikte sağlanınca daha verimli: öğrenciye ayrılan hesap, öğrencinin boyuna bağlı bir eşiğin altında kalıyor ve öğretmen ya zaten var ya da tek bir damıtmanın ötesinde işe yarayacak.

Üçüncüsü **kapasite boşluğu** (capacity gap): öğretmen güçlendikçe öğrencinin kaybı önce düşüyor, bir noktadan sonra **yükseliyor**. Çalışma bunu 143 ve 198 milyonluk öğrencileri on ayrı boydaki öğretmenden damıtarak gösteriyor. Kazancın durması anlaşılır, kötüleşme şaşırtıcı. Jang Hyun Cho ve Bharath Hariharan'ın ICCV 2019'daki açıklaması şu: öğrencinin kapasitesi sınırlıdır ve izleyemeyeceği ayrıntıları tutturmaya harcadığını gerçek hedeften kısar. Seyed Iman Mirzadeh ve arkadaşları bir neden daha ekliyor: öğretmen güçlendikçe daha emin konuşur, yumuşak etiketi sertleşir ve taşıdığı bilgi azalır. Busbridge ve arkadaşlarına göre boşluğu yalnız boy farkı yaratmıyor; belirleyici olan öğretmenin ulaştığı kayıp. Küçük ama çok uzun eğitilmiş bir öğretmen de öğrenciye fazla gelebilir.

![İki bölmeli şekil. Üstte aynı token sayısında iki eğitimin sonuçları. 2 milyar parametreli model 500 milyar token gördüğünde üç ölçütün ortalaması doğrudan eğitimde 60,3, damıtmada 67,7; yüksek olan iyi. Doğrulama perplexity'si 200 milyonluk öğrencide 23'e karşı 21, 400 milyonlukta 19'a karşı 17, 1 milyarlıkta 17'ye karşı 15; düşük olan iyi. Damıtma kolunda öğretmenin hesabı ayrıca ödenir. Altta ölçek yasasının üç sonucu: veri ve hesap bolsa damıtma doğrudan eğitimi geçemez; damıtma, öğrencinin hesabı eşiğin altındaysa ve öğretmen zaten varsa ya da başka işe de yarayacaksa kazandırır; öğretmen güçlendikçe öğrencinin kaybı önce düşer, sonra yükselir.](assets/ayni-butcenin-iki-yolu.svg "Şekil 2 — Küçük modeli uzun eğitmek mi, damıtmak mı")

Boşluğa ne yapılacağı tartışmalı. Mirzadeh ve arkadaşlarının AAAI 2020'deki çalışması araya orta boy bir "öğretmen asistanı" koyuyor: önce ona, sonra ondan küçüğe damıtılıyor ve yazarlar kazanç ölçüyor. Cho ve Hariharan aynı zinciri başka ağlarda deniyor; büyükten ortaya, ortadan küçüğe gitmek, doğrudan ortadan küçüğe damıtmayı geçmiyor. Onların önerisi öğretmenin eğitimini de damıtmayı da erken kesmek, yani öğrencinin izleyebileceği bir öğretmenle yetinmek.

## Küçültmenin öbür ailesi: budama

Damıtma ayrı ve küçük bir model eğitir, öğretmene dokunmaz. **Budama** (pruning) ise eldeki modelden parça atar ve kalan ağırlıkları saklar. 27\. makaledeki kuantizasyon her ağırlığı daha kaba bir ızgaraya yuvarlıyordu; budama bazılarını tümüyle siler.

Eğitilmiş bir ağda ağırlıkların büyük bölümünün çıktıyı az etkilediği 1990'dan beri biliniyor: siler, ağı biraz daha eğitir, başarıyı geri alırsın. Jonathan Frankle ve Michael Carbin ICLR 2019'da daha iddialı bir hipotez öne sürdü. Geriye kalan seyrek ağ, kendi başlangıç değerleriyle en baştan da eğitilebilirdi; bunu küçük görüntü ağlarında gösterdiler.

Büyük dil modellerinde yeniden eğitmeden budayan yöntemler var. Elias Frantar ve Dan Alistarh'ın ICML 2023'teki yöntemi bunlardan biri. Mingjie Sun ve arkadaşlarının ICLR 2024'teki çok daha basit ölçütü, ağırlığın büyüklüğünü ona gelen girdinin büyüklüğüyle çarpar; küçük bir ağırlık sürekli büyük bir sayıyla çarpılıyorsa önemsiz değildir. İkisi de tek tek ağırlıkları sıfırlar. Sıfır da matriste yer tutar ve çarpılır, bu yüzden model seyrekleşir ama küçülmez; hız kazanmak için özel bir düzen ve onu destekleyen donanım gerekir.

Modeli gerçekten küçülten, bütün başları, katmanları ve boyutları çıkarmaktır. Mengzhou Xia ve arkadaşlarının ICLR 2024'teki çalışması 7 milyarlık bir modeli böyle 1,3 ve 2,7 milyara indirip kısa bir devam eğitimi yapıyor. Aynı boydaki modelleri sıfırdan eğitmenin **%3'ü** kadar hesapla o modellerin önüne geçiyor; budanan büyük modelin eğitimi bu orana dahil değil.

Budama öğrenciye iyi bir başlangıç, damıtma iyi bir hedef verir. Saurav Muralidharan ve arkadaşlarının NeurIPS 2024'teki çalışması ikisini birleştirip 15 milyarlık bir modelden 8 ve 4 milyarlık sürümler çıkarıyor. Eşit hesapla eğitilen 4 milyarlık modellerde iki pay ayrı ölçütlerde görünüyor. Bir metnin olağan devamını seçtiren HellaSwag'de rastgele başlangıç 46,2, budanmış başlangıç 50,9 veriyor; öğretmenin çıktısı hedef olunca sonuç 51,0, yani kazanç başlangıçtan geliyor. Dört şıklı bilgi sorularından oluşan MMLU'da ise 24,4 ve 24,6 ile iki başlangıç da rastgele işaretleme düzeyinde kalıyor; budanmış modele öğretmenin hedefi verilince sonuç 37,8. Aynı ölçütte 8 milyarlık sürüm, sıfırdan eğitilmiş eşinin 54,7'sine karşı 63,8 alıyor. Model başına 40 kata kadar az token yetiyor ve üç modelli ailenin toplam eğitim maliyeti 1,8 kat düşüyor.

Kuantizasyon, budama ve damıtma birbirini dışlamaz: budanıp damıtılan bir model ayrıca kuantize edilebilir.

## Neyi devralamaz

Güçlü, kapalı bir modele sorular sorup cevaplarını toplamak ve açık bir temel modeli bu cevaplarla eğitmek 2023'ten beri yaygın. Üretim hattı 12\. makaledeki Self-Instruct'tan geliyor. Orada model kendi verisini üretiyordu; burada aynı hat başka ve daha güçlü bir modelle çalışıyor. Ucuz ve yalnız çıktıya erişim yetiyor.

Arnav Gudibande ve arkadaşlarının ICLR 2024'teki çalışması bunun ne kazandırdığını ölçüyor. 1,5 ile 13 milyar arasında temel modeller, ChatGPT ile yapılmış yaklaşık 87.000 genel sohbetle eğitiliyor. İnsanlar 13 milyarlık taklidin çıktılarını yaklaşık %70 oranında öğretmeninkine eşit ya da ondan iyi buluyor. Aynı modellere olgu soruları sorulunca sonuç değişiyor (Şekil 3).

![İki bölmeli şekil. Üstte olgu sorularında doğruluk; yüksek olan iyi. 7 milyarlık temel model 17, geniş kapsamlı sohbetle eğitilmiş taklidi 10, hedefli veriyle eğitilmiş taklidi 22. 13 milyarlık temel model 20, geniş kapsamlı taklit 15, hedefli taklit 27. Öğretmen modelin kendisi 31. Altta geniş kapsamlı taklidin insan değerlendirmesi: olgu doğruluğu 20'den 15'e düşen 13 milyarlık modelin çıktılarının yaklaşık yüzde 70'i öğretmeninkine eşit ya da daha iyi bulunuyor. Alt not: geniş veri 87.000 sohbet, hedefli veri 6.000 soru-cevap; hedefli taklit insanlara gösterilmedi.](assets/taklidin-iki-bicimi.svg "Şekil 3 — Aynı temel model, iki ayrı taklit")

Geniş kapsamlı sohbetle eğitilen 7 milyarlık modelin doğruluğu 17'den **10'a düşüyor**, 13 milyarlığınki 20'den 15'e. Aynı öğretmenden, yalnız bu tür sorular için üretilmiş veriyle eğitilenler ise 22 ve 27'ye çıkıyor; öğretmenin kendisi 31.

Fark veri miktarından gelmiyor: 6.000 hedefli örnek, 87.000 genel sohbeti geçti. Taklit modeli öğretmenin **biçimini** alıyor, olgularını almıyor, çünkü ikisi veride başka türlü bulunur. Biçim her cevapta yinelenir. On binlerce örneğin hepsi aynı akıcı, emin, düzgün maddelenmiş kalıbı gösterir. Bir olgu ise yalnız sorulduğu örnekte geçer ve sorulmamış olgular hakkında veri hiçbir şey söylemez. Doğruluğun temel modelin bile altına inmesi 17\. makaledeki bulguyla uyumlu: ince ayar bilgi yüklemekten çok davranış öğretir ve bilmediği konularda emin cevap vermeye alıştırılan model daha çok uydurur.

Hedefli veri bu yüzden işe yarıyor: örnekler, öğrencinin sınanacağı soru türünün içinden alınmış. Miktar da büsbütün önemsiz değil. Yazarlara göre genel açık, ancak kullanışsız ölçüde çok taklit verisiyle ya da daha yetenekli bir temel modelle kapanır.

İnsanların düşüşü fark etmemesi ayrı bir uyarı. 16\. makalede insan tercihinin de bir ölçü olduğunu, neyi ödüllendirdiğinin ayrıca sorulması gerektiğini görmüştün; 73\. makalede ise emin üslubun olgu algısını çarpıttığı ölçülmüştü. Taklit modeli bu yüzden olduğundan iyi görünür.

## 34'ün sorusu: sınır aşılabilir mi?

Üretilen metinle eğitmek yalnız üslup taşısaydı 34\. makaledeki bir ölçüm açıklanamazdı. Orada bir modelin **sınırını** ilk denemedeki başarısından ayırmıştık: soru kendisine çok kez sorulduğunda en az bir kez çözebildiklerinin kümesi. Doğrulanabilir ödülle pekiştirmeli öğrenme, temel modelin zaten iyi olduğu matematikte bu kümeyi genişletmemiş, hatta daraltmıştı; başka koşullarda genişlediği de ölçülmüştü.

Aynı çalışmada, Yang Yue ve arkadaşlarının makalesinde, 7 milyarlık bir model daha güçlü bir akıl yürütme modelinin çözümleriyle eğitiliyor. Eğrisi tek denemeden 128 denemeye kadar temel modelinkinin belirgin biçimde üstünde kalıyor. Yani damıtılan model, temel modelin 128 denemede bile çözemediği bazı soruları çözüyor. Yazarlar bunu öğretmenden gelen yeni akıl yürütme kalıplarına bağlıyor. Demek ki sınır aşılabiliyor, ama öğrencinin kendi keşfiyle değil, öğretmenden gelen yolla.

Bir önceki bölümde de öğretmenin ürettiği metin kullanılmıştı ve olgular geçmemişti. Burada ne farklı? DeepSeek-AI ekibinin Nature'da 2025'te yayımladığı çalışmanın ek bilgisi veriyi ayrıntısıyla anlatıyor. 800 bin örneğin yaklaşık 600 bini akıl yürütme çözümü. Her soru için birkaç çözüm üretilmiş, yalnız doğru olanlar tutulmuş, ara adımlar metnin içinde bırakılmış. Aktarılan şey tek tek olgular değil, adım adım yazılmış bir çözüm yolu ve bu yol örnekten örneğe yineleniyor. İki çalışmayı birlikte okuyunca şu kural çıkıyor: üretilen veri, örneklerde yinelenen şeyi taşır. Yinelenen üslupsa üslubu, çalışma biçimiyse çalışma biçimini. Bu bizim okumamız; ikisini aynı deneyde sınayan bir ölçüm değil.

Aynı ek bilgi pratik bir soruya da cevap veriyor: küçük bir temel modeli geliştirmek için onu damıtmak mı, kendi başına pekiştirmeli öğrenmeden geçirmek mi iyi? İki kol da Qwen2.5-32B'den başlıyor; ikinci kol 10 binin üzerinde adım eğitiliyor. Sayılar ilk denemedeki başarı, yüzde olarak. AIME lise düzeyinde bir matematik yarışması, GPQA uzmanlık düzeyinde bilim soruları, LiveCodeBench programlama soruları.

| Model | AIME 2024 | MATH-500 | GPQA | LiveCodeBench |
|---|---|---|---|---|
| öğretmen, DeepSeek-R1 | 79,8 | 97,3 | 71,5 | 65,9 |
| damıtılan 32 milyarlık | 72,6 | 94,3 | 62,1 | 57,2 |
| yalnız pekiştirmeli öğrenme, 32 milyarlık | 47,0 | 91,6 | 55,0 | 40,2 |

Damıtılan model öğretmenini geçmiyor ama aynı temel modelin tek başına vardığı yerden dört ölçütte de ileride. İki yol birbirini dışlamıyor: yazarlar damıtılan modellere pekiştirmeli öğrenme eklemeyi bilerek başkalarına bıraktıklarını yazıyor.

Boyun etkisi aynı çalışmanın en küçük öğrencisinde görünüyor. 1,5 milyarlık model AIME'de %28,9 ile, uzun düşünmeden cevap veren iki büyük ticari modelin, GPT-4o'nun 9,3'ünün ve Claude 3.5 Sonnet'in 16,0'ının önüne geçiyor. GPQA'da ise 33,8'de kalıyor, onlar 49,9 ve 65,0.

Böylece iki ayrı sınır beliriyor. Ulaşılabilecek en iyi noktayı öğrencinin boyu belirler; iyi bir öğretmen oraya daha az veriyle yaklaştırır. Öğretmenin yazdığını taklit eden öğrenci ise, öğretmenin örneklerde göstermediğini ondan öğrenemez.

## Damıtmanın disiplini

**Önce öğretmenin bedelini sor.** Öğretmen elinde yoksa ve tek bir küçük model istiyorsan doğrudan eğitim daha iyi seçimdir. Yeterli veri ve hesapla doğrudan eğitim damıtmayı her durumda yakalar.

**Öğretmeni, öğrencinin izleyebileceği güçte seç.** Elindeki en güçlü model yerine birkaç aday dene ve öğrencinin kendi kaybına bak.

**Veriyi, öğrencinin yapacağı işten topla ve o işte sına.** Genel sohbetten olgu bekleme. Üslup iyileşirken doğruluk düşebilir; bunu insan beğenisi değil, cevabı bilinen sorular gösterir.

### Sırada ne var

Küçük model artık elimizde. Onu bir veri merkezinden çıkarıp cebindeki telefona koyduğunda hangi kısıtlar bağlar ve hangi iş orada çalışabilir?

## Kaynakça

- Hinton, G., Vinyals, O. & Dean, J. (2015). *Distilling the Knowledge in a Neural Network*. Hakemli bir konferans bildirisi değil; NIPS 2014 Derin Öğrenme Çalıştayı'nda sunulan çalışma, okunan sürüm arXiv:1503.02531. [Bağlantı](https://arxiv.org/abs/1503.02531)
- Kim, Y. & Rush, A. M. (2016). *Sequence-Level Knowledge Distillation*. EMNLP 2016. [Bağlantı](https://aclanthology.org/D16-1139/)
- Busbridge, D., Shidani, A., Weers, F., Ramapuram, J., Littwin, E. & Webb, R. (2025). *Distillation Scaling Laws*. ICML 2025. [Bağlantı](https://proceedings.mlr.press/v267/busbridge25a.html)
- Buciluă, C., Caruana, R. & Niculescu-Mizil, A. (2006). *Model Compression*. KDD 2006. [Bağlantı](https://doi.org/10.1145/1150402.1150464)
- Romero, A., Ballas, N., Kahou, S. E., Chassang, A., Gatta, C. & Bengio, Y. (2015). *FitNets: Hints for Thin Deep Nets*. ICLR 2015. [Bağlantı](https://arxiv.org/abs/1412.6550)
- Jiao, X., Yin, Y., Shang, L., Jiang, X., Chen, X., Li, L., Wang, F. & Liu, Q. (2020). *TinyBERT: Distilling BERT for Natural Language Understanding*. EMNLP 2020 Findings. [Bağlantı](https://aclanthology.org/2020.findings-emnlp.372/)
- Anthropic. *Commercial Terms of Service*, D.4. 23 Aralık 2026'da okundu. [Bağlantı](https://www.anthropic.com/legal/commercial-terms)
- Google. *Gemini API Additional Terms of Service*. 23 Aralık 2026'da okundu. [Bağlantı](https://ai.google.dev/gemini-api/terms)
- Agarwal, R., Vieillard, N., Zhou, Y., Stanczyk, P., Ramos, S., Geist, M. & Bachem, O. (2024). *On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes*. ICLR 2024. [Bağlantı](https://arxiv.org/abs/2306.13649)
- Gemma Ekibi (2024). *Gemma 2: Improving Open Language Models at a Practical Size*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2408.00118. [Bağlantı](https://arxiv.org/abs/2408.00118)
- Ba, J. & Caruana, R. (2014). *Do Deep Nets Really Need to be Deep?*. NeurIPS 2014. [Bağlantı](https://papers.nips.cc/paper_files/paper/2014/hash/b0c355a9dedccb50e5537e8f2e3f0810-Abstract.html)
- Urban, G., Geras, K. J., Kahou, S. E., Aslan, O., Wang, S., Mohamed, A., Philipose, M., Richardson, M. & Caruana, R. (2017). *Do Deep Convolutional Nets Really Need to be Deep and Convolutional?*. ICLR 2017. [Bağlantı](https://arxiv.org/abs/1603.05691)
- Beyer, L., Zhai, X., Royer, A., Markeeva, L., Anil, R. & Kolesnikov, A. (2022). *Knowledge Distillation: A Good Teacher Is Patient and Consistent*. CVPR 2022. [Bağlantı](https://openaccess.thecvf.com/content/CVPR2022/html/Beyer_Knowledge_Distillation_A_Good_Teacher_Is_Patient_and_Consistent_CVPR_2022_paper.html)
- Furlanello, T., Lipton, Z. C., Tschannen, M., Itti, L. & Anandkumar, A. (2018). *Born-Again Neural Networks*. ICML 2018. [Bağlantı](https://proceedings.mlr.press/v80/furlanello18a.html)
- Stanton, S., Izmailov, P., Kirichenko, P., Alemi, A. A. & Wilson, A. G. (2021). *Does Knowledge Distillation Really Work?*. NeurIPS 2021. [Bağlantı](https://papers.nips.cc/paper_files/paper/2021/hash/376c6b9ff3bedbbea56751a84fffc10c-Abstract.html)
- Sardana, N., Portes, J., Doubov, S. & Frankle, J. (2024). *Beyond Chinchilla-Optimal: Accounting for Inference in Language Model Scaling Laws*. ICML 2024. [Bağlantı](https://proceedings.mlr.press/v235/sardana24a.html)
- Cho, J. H. & Hariharan, B. (2019). *On the Efficacy of Knowledge Distillation*. ICCV 2019. [Bağlantı](https://openaccess.thecvf.com/content_ICCV_2019/html/Cho_On_the_Efficacy_of_Knowledge_Distillation_ICCV_2019_paper.html)
- Mirzadeh, S. I., Farajtabar, M., Li, A., Levine, N., Matsukawa, A. & Ghasemzadeh, H. (2020). *Improved Knowledge Distillation via Teacher Assistant*. AAAI 2020. [Bağlantı](https://ojs.aaai.org/index.php/AAAI/article/view/5963)
- Frankle, J. & Carbin, M. (2019). *The Lottery Ticket Hypothesis: Finding Sparse, Trainable Neural Networks*. ICLR 2019. [Bağlantı](https://arxiv.org/abs/1803.03635)
- Frantar, E. & Alistarh, D. (2023). *SparseGPT: Massive Language Models Can Be Accurately Pruned in One-Shot*. ICML 2023. [Bağlantı](https://proceedings.mlr.press/v202/frantar23a.html)
- Sun, M., Liu, Z., Bair, A. & Kolter, J. Z. (2024). *A Simple and Effective Pruning Approach for Large Language Models*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/14c856c7a41297804de4c4890e846b25-Abstract-Conference.html)
- Xia, M., Gao, T., Zeng, Z. & Chen, D. (2024). *Sheared LLaMA: Accelerating Language Model Pre-training via Structured Pruning*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/160adf2dc118a920e7858484b92a37d8-Abstract-Conference.html)
- Muralidharan, S., Turuvekere Sreenivas, S., Joshi, R., Chochowski, M., Patwary, M., Shoeybi, M., Catanzaro, B., Kautz, J. & Molchanov, P. (2024). *Compact Language Models via Pruning and Knowledge Distillation*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/4822991365c962105b1b95b1107d30e5-Abstract-Conference.html)
- Wang, Y., Kordi, Y., Mishra, S., Liu, A., Smith, N. A., Khashabi, D. & Hajishirzi, H. (2023). *Self-Instruct: Aligning Language Models with Self-Generated Instructions*. ACL 2023. [Bağlantı](https://aclanthology.org/2023.acl-long.754/)
- Gudibande, A., Wallace, E., Snell, C., Geng, X., Liu, H., Abbeel, P., Levine, S. & Song, D. (2024). *The False Promise of Imitating Proprietary Language Models*. ICLR 2024. Okunan sürüm, aynı çalışmanın ön baskısı olan arXiv:2305.15717'dir ve başlığı "…Proprietary LLMs"tir. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/4db16435e3a5a2ef3fc39b8f0d12498d-Abstract-Conference.html)
- Yue, Y., Chen, Z., Lu, R., Zhao, A., Wang, Z., Yue, Y., Song, S. & Huang, G. (2025). *Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model?*. NeurIPS 2025. [Bağlantı](http://papers.nips.cc/paper_files/paper/2025/hash/537d5aa768c2d534016a4d06f87bc8fb-Abstract-Conference.html)
- DeepSeek-AI, Guo, D., Yang, D. ve ark. (2025). *DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning*. Nature 645, s. 633–638. [Bağlantı](https://www.nature.com/articles/s41586-025-09422-z)
