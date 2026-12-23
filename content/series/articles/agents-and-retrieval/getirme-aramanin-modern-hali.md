---
article_id: article_fc782600-a7e3-4584-ab7f-db480d1a46ab
title: "Getirme: Aramanın Modern Hali"
slug: getirme-aramanin-modern-hali
category: agents-and-retrieval
level: intermediate
reading_order: 42
summary: "Bir arama motoru, sorudaki kelimeleri taşıyan belgeleri neye göre sıraya dizer? Hiç eğitilmemiş bu puanlamanın içini küçük bir örnekle açar; yabancı bir alanda onu geçmenin yollarını ve iki aramanın sonuçlarını birleştirmenin tuzaklarını gösterir."
tags:
  - getirme
  - bm25
  - ogrenilmis-seyrek
  - gec-etkilesim
  - siralamayla-birlestirme
content_hash: sha256:a8b3d5f186e98d1939ba6e75a752c9c7461c6e95ba7ba7530afc9bb4b7f01e24
classification_version: 1
classification_batch: 9
revised_at: "2026-12-24"
revision_note: "BM25'in kelime doldurmaya karşı koruması ve birleştirmenin her zaman kazandırdığı iddiası düzeltildi; yeniden sıralamanın, ilk aramanın kaçırdığı belgeyi getiremediği eklendi."
---
## Kara kutunun öbür yarısı

"Kuokka uysal mı?" diye soruyorsun ve önünde bir milyon belge var. Hiç eğitilmemiş, yalnız kelime sayan bir yöntem bu belgeleri milisaniyeler içinde sıraya dizebiliyor. Üstelik soru-cevap örnekleriyle eğitilmiş modeller, kendi alanlarının dışına çıktıklarında onu geçmekte zorlanabiliyor. Bu kadar basit bir sayım neden bu kadar dayanıklı?

Bir soruya karşılık derlemden ilgili belgeleri bulup sıraya koyma işine **getirme** (retrieval), bunu yapan parçaya getirici deniyor. 29\. makale anlamsal aramanın içini açmıştı: sorgu ve belge aynı uzaya yerleştirilir, yakınlık nokta çarpımla ölçülür. Sözcük eşleşmesinin ve onun en yaygın puanlaması olan BM25'in ise yalnızca sonuçlarını kullanmış, nasıl çalıştığını söylememiştik.

## Ters dizin: aramanın ucuz olmasının sebebi

Sözcük eşleşmesinin hızı tek bir veri yapısından geliyor. **Ters dizin** (inverted index), her terim için o terimin geçtiği belgelerin listesini tutar ve her belgenin yanına terimin orada kaç kez geçtiğini yazar. "kuokka" satırı şöyle görünür: 12. belgede 4 kez, 907. belgede 1 kez. Belgelerin kaç kelime uzunluğunda olduğu ayrı bir listede durur.

Sorgu geldiğinde yalnızca sorgudaki terimlerin satırları okunur, belgelere tek tek bakılmaz. Sorgudaki kelimeler nadirse milyonlarca belgeden belki birkaç binine dokunulur. Satırları hazırlamak da ucuzdur, çünkü bunun için belgeyi bir sinir ağına okutmak gerekmez. 29\. makaledeki ölçümde ters dizin yaklaşık yarım saatte kuruluyordu; yirmi bir milyon parçanın vektörünü hesaplamak ise sekiz kartta neredeyse dokuz saat sürüyordu.

Terim, metinden kesilen kelimenin kendisidir ve eşleşme harfi harfinedir. Ekler kesilmezse "kuokkanın" geçen belge "kuokka" satırına girmez. Türkçe gibi ek alan dillerde bu yüzden hem belgedeki hem sorgudaki kelimeler çoğu kez köklerine indirilir; yalnız biri indirilseydi yine eşleşmezlerdi. Kelimelerin sırasına da bakılmaz: ekler kesilince "köpek adamı ısırdı" ile "adam köpeği ısırdı" aynı belgedir.

Geriye tek soru kalıyor: listedeki belgeler nasıl puanlanacak?

## BM25'in üç bileşeni

Stephen Robertson ve Hugo Zaragoza'nın 2009 tarihli derlemesindeki biçimiyle BM25 üç fikirden oluşuyor.

**Birincisi: nadir terim daha çok bilgi taşır.** "ve" kelimesi neredeyse her belgede geçer, dolayısıyla bir belgeyi ayırt etmez. "kuokka" (Avustralya'da yaşayan küçük bir keseli hayvan) az belgede geçer, dolayısıyla geçtiği belge hakkında çok şey söyler. Her terime, derlemde ne kadar nadir olduğuna göre bir ağırlık verilir; bu nadirlik ağırlığı **ters belge sıklığı** (inverse document frequency) olarak bilinir.

Ağırlık kabaca ln(N ⁄ n) kadardır: `N` derlemdeki belge sayısı, `n` terimi içeren belge sayısı. Bir milyon belgelik bir derlemde "kuokka" 50 belgede geçiyorsa ağırlığı ln(1.000.000 ⁄ 50) ≈ 9,9; "ve" 900.000 belgede geçiyorsa ln(1.000.000 ⁄ 900.000) ≈ 0,1.

Nadirlik için N ⁄ n oranının kendisi de kullanılabilirdi. Logaritmayı gerektiren, kelimelerin puanlarını toplayacak olmamız. "kuokka" 20.000 belgenin birinde, "uysal" 100 belgenin birinde geçsin. Birbirlerinden bağımsız dağılıyorlarsa ikisini birden taşıyan belge 20.000 × 100, yani iki milyonda birdir: nadirlikler çarpılarak büyür. Logaritma çarpmayı toplamaya çevirir: ln 2.000.000 ≈ 14,5 ve bu, 9,9 ile 4,6'nın toplamıdır. Bağımsızlık bir varsayımdır. "Los" ile "Angeles" gibi hep yan yana gezen iki kelimede aynı kanıt iki kez sayılır.

Robertson ve Zaragoza'nın yazdığı kesin biçim pay ve paydaya 0,5'lik düzeltmeler ekler; o biçimde belgelerin yarısından fazlasında geçen bir terimin ağırlığı sıfırın altına indiği için uygulamalar formülü negatif çıkmayacak biçimde değiştirir. Sezgi aynı kalır.

**İkincisi: terim sıklığı doyuma ulaşır.** "kuokka" bir belgede yirmi kez geçiyorsa o belge yirmi kat daha fazla kuokka hakkında değildir. Aradığımız şey bir miktar değil, evet-hayır türünden bir sorunun cevabı: bu belge kuokka hakkında mı? İlk geçiş en çok şeyi söyler, çünkü "hiç sözü edilmiyor"dan "ediliyor"a götürür. Sonraki her geçiş "evet"e biraz daha kanıt ekler, ama cevap "kesin evet"ten öteye gidemez. Bu yüzden bir terimin getirebileceği puanın tavanı vardır: belgenin kuokka hakkında olduğunu kesin bilseydin vereceğin puan. Derleme bu tavanı bir olasılık modelinden çıkarıyor, sonra o şekle uyan basit bir eğri seçiyor:

doyumlu sıklık = tf ⁄ (k₁ + tf)

Burada `tf` terimin belgede kaç kez geçtiğidir. Sonuç sıfırdan başlar ve bire yaklaşır, ama ona ulaşmaz. `k₁` doyumun ne kadar hızlı geldiğini ayarlar: terim `k₁` kez geçtiğinde yolun yarısına gelinir. `k₁` sıfırsa yalnız terimin geçip geçmediğine bakılır; büyüdükçe düz sayıma yaklaşılır.

![Yatay ekseni bir terimin belgede kaç kez geçtiği, dikey ekseni doyumlu sıklık olan bir grafik. Dikey eksende 0, 0,5 ve 1 yazılıdır; 1 hizasında tavanı gösteren kesikli yatay bir çizgi vardır. Sürekli eğri doyumlu sıklıktır: hızla yükselir, giderek yavaşlar ve tavana değmeden ona yaklaşır. Üzerinde iki nokta işaretlidir; sağdaki sütunda bir geçişin 0,45, dört geçişin 0,77 verdiği ve k₁'in 1,2 olduğu yazılıdır. Kesikli doğru düz sayımdır: ilk noktada eğriyle kesişir, üçüncü geçişten önce tavanı aşıp grafiğin üstünden çıkar ve ucunda "yirmi geçişte 9,1" yazar. Altta ilk geçişin en çok bilgiyi taşıdığı, sonrakilerin giderek daha az eklediği belirtilir.](assets/terim-sikligi-doyumu.svg "Şekil 1 — Terim sıklığı doyuma ulaşır")

Şekil 1'de `k₁` 1,2. Tek geçiş tavanın 0,45'ini, dört geçiş 0,77'sini alıyor. Her geçişi ilki kadar sayan düz sayım ise yirminci geçişte 9,1'e varırdı.

**Üçüncüsü: uzun belgeler haksız avantaj kazanmamalı.** Uzun bir belgede her terim doğal olarak daha çok geçer. İki sebep olabilir: yazar aynı şeyi daha çok kelimeyle anlatmıştır (o zaman uzunluğa bölmek doğrudur), ya da belge gerçekten daha çok konu kapsamaktadır (o zaman bölmek yanlıştır). Gerçek derlemlerde ikisi karışık olduğu için yumuşak bir normalleştirme uygulanır:

uzunluk katsayısı = (1 − b) + b × (belge uzunluğu ⁄ ortalama uzunluk)

`b = 0` normalleştirmeyi tamamen kapatır, `b = 1` tam uygular. Terim sıklığı doyum işlevine girmeden önce bu katsayıya bölünür.

Şimdi üçünü birleştirip sayı koyalım. `k₁ = 1,2` ve `b = 0,75`, yaygın arama kütüphanesi Lucene'in varsayılanıdır. Model bu iki sayıyı kendisi vermez; derlemenin aktardığı deneylerde `k₁` için 1,2 ile 2, `b` için 0,5 ile 0,8 arası çoğu durumda iyi çalışıyor. Varsayılanla başla, cevabını bildiğin sorular varsa ayarla.

Ortalama belge uzunluğu 200 kelime olsun. İki belge karşılaştıralım:

| belge | "kuokka" sayısı | uzunluk | uzunluk katsayısı | düzeltilmiş sıklık | doyumlu sıklık |
|---|---|---|---|---|---|
| kısa | 1 | 100 | 0,625 | 1,600 | 0,571 |
| uzun | 4 | 400 | 1,750 | 2,286 | 0,656 |

Uzun belgede terim dört kat fazla geçiyor ama doyumlu sıklığı yalnızca yaklaşık yüzde 15 daha yüksek. Doyum ikinci, üçüncü ve dördüncü geçişin katkısını kırptı; uzunluk normalleştirmesi de belgenin dört kat uzun olmasını hesaba kattı.

Bir belgenin bir sorguya aldığı BM25 puanı, sorgudaki her terim için iki sayının çarpımının toplamıdır: terimin ne kadar nadir olduğu ve belgede ne kadar geçtiği.

puan(sorgu, belge) = Σ ters belge sıklığı(terim) × doyumlu sıklık(terim, belge)

Sorgu yalnızca "kuokka" olsaydı kısa belgenin puanı 9,9 × 0,571 ≈ 5,65, uzununki 9,9 × 0,656 ≈ 6,49 olurdu. Sorguya "ve" eklemek, belge onu yüz kez de geçirse, en fazla 0,1 katkı yapar: sıralamayı nadir terim taşır. Kaynaklarda doyumlu sıklık çoğu zaman bir de `(k₁ + 1)` ile çarpılmış görünür; bu çarpan bütün belgeleri aynı oranda büyüttüğü için sıralamayı değiştirmez.

Terim sıklığını doyuma sokmasak ne olurdu? Farkı birden çok nadir kelimesi olan bir sorgu gösterir. Bir sayfa düşün: 100 kelimesinin hepsi "kuokka". Yanına yine 100 kelimelik, "kuokka"yı ve sorgudaki aynı derecede nadir ikinci kelimeyi birer kez geçiren gerçek bir belge koy. Geçişleri düz saysaydık sayfa 100 × 9,9 = 990, belge 2 × 9,9 = 19,8 alırdı. Doyumla sayfa 9,8'de kalır ve belge 5,65 + 5,65 = 11,3 ile onu geçer.

Bu savunma tek kelimelik sorguda işlemez. Sorgu yalnızca "kuokka" olsaydı aynı sayfa 9,8 ile tablodaki iki belgeyi de geçerdi. Uzunluk düzeltmesi de onu durdurmaz, çünkü terimin belgedeki yoğunluğuna bakar ve burada yoğunluk yüzde yüzdür.

## Alan içindeki üstünlük, alan dışında silinebiliyor

BM25 **seyrek** (sparse) bir getiricidir: her kelimenin kendi hanesi vardır, belgede geçmeyenlerin hanesi sıfırdır ve sıfır olmayanlar ters dizine yazılır. **Yoğun** (dense) getirici 29\. makaledeki vektörleri kullanır. Orada birkaç yüz sayının hepsi doludur, hiçbirinin tek başına bir adı yoktur ve ters dizin kurulamaz; sorgu gelince yapılacak iş "en yakın `k` vektörü bul"dur.

29\. makalede de geçen BEIR adlı ölçüt takımı (Nandan Thakur ve arkadaşları, NeurIPS 2021) on getirme sistemini on sekiz derlem üzerinde, eğitildikleri alanın **dışında** karşılaştırdı. Kullanılan ölçü **nDCG@10**: ilk on sonucun ilgililik derecelerini, üst sıralardakine daha çok ağırlık verecek biçimde toplayan ve kusursuz sıralamaya bölerek sıfır ile bir arasına getiren bir sıralama kalitesi ölçüsü. Modellerin çoğunun eğitim alanı MS MARCO: bir arama motoruna gerçekten yazılmış sorular ve 8,8 milyon pasaj. Orada sıralama nettir. BM25 0,228 alırken TAS-B adlı yoğun model 0,408 alıyor, yaklaşık 1,8 katı.

![Dokuz satırlı yatay çubuk grafik; başlığı 2021'de denenen sistemleri gösterir. Ortadaki dikey çizgi BM25'tir. Solunda, gerisinde kalan altı model: yoğun DPR eksi yüzde 47,7; terim ağırlığı öğrenen DeepCT eksi 27,9 ve SPARTA eksi 20,3; yoğun ANCE eksi 7,4, GenQ eksi 3,6 ve TAS-B eksi 2,8. Sağında, önünde olan üç düzen: belge genişleten docT5query artı 1,6, on sekiz kümenin 11'inde önde; geç etkileşimli ColBERT artı 2,5, 9'unda önde; BM25 ile çapraz kodlayıcı artı 11, 16'sında önde. Altta DPR'ın soru-cevap kümeleriyle, ötekilerin MS MARCO ile, GenQ'nun ayrıca hedef derlemden üretilen yapay sorularla eğitildiği yazılıdır.](assets/alan-disi-tersine-donus.svg "Şekil 2 — Alan dışına çıkınca sıralama değişiyor")

Şekil 2'de bu üstünlük siliniyor: TAS-B ortalamada BM25'in yüzde 2,8 gerisinde ve on sekiz kümenin sekizinde önde, yani kabaca onun dengi. Başka soru-cevap kümeleriyle eğitilmiş DPR ise yüzde 47,7 geride. Sağdaki üç farktan da yalnız biri açık: BM25'in bulduğu adayları çapraz kodlayıcıyla yeniden sıralamak on altı kümede kazandırıyor. Öteki ikisi on bir ve dokuz kümede önde; onlar da ortalamada BM25'in dengi.

Bunun bir nedeni BM25'te eğitilen bir parça olmaması. Kuokka, yoğun modelin eğitimde hiç görmediği bir ad olsun. BM25 için fark etmez: aradığın derlemde kaç belgede geçtiğini sayar, azsa ağırlığını yükseltir ve bu sayımı her derlemde baştan yapar. Yoğun modelin kuokkayı haritada nereye koyacağı ise eğitimde gördüklerine bağlıdır. Christopher Sciavolino ve arkadaşları bunu "Arve Furset nerede doğdu?" gibi, tek bir adı soran basit sorularla ölçtü. Doğru pasajı ilk yirmide bulma oranı BM25'te yüzde 72,0, Natural Questions kümesiyle eğitilmiş DPR'da 49,7. Kendi kümesinde ise aynı DPR yüzde 80,1'e 64,4 önde. Çalışmaya göre DPR, soru kalıbını eğitimde görmediyse yalnız yaygın adlarda işe yarıyor.

Bu, 2021'in tablosu. Çok daha fazla veriyle eğitilen sonraki tek vektörlü modeller bu ortalamada BM25'i geçebiliyor: BEIR'in herkese açık on beş kümesinde BM25 0,417 aldı; E5'in büyük modeli 2022'de etiketli veri görmeden 0,442, aralarında bu kümelerin ikisi de olan etiketli verilerle ince ayarlanınca 0,500. Ama Touché-2020 kümesinde BM25 0,367 ile iki hâlinin de (0,198 ve 0,272) önündeydi. Ne bir alandaki sıra ne de bir ortalama, senin belgelerinde ne olacağını söyler.

## Birinci yol: terimleri genişletmek

Sözcük eşleşmesinin kör noktası bellidir: sorguda geçmeyen bir kelimeyle yazılmış belge hiç görülmez. Bunu gidermek için ters dizini terk etmek gerekmiyor. Belge dizine girerken, içinde geçmeyen ama onu tanımlayan terimleri de **ekleyebiliriz**.

En basit hâli Şekil 2'deki docT5query. Bir dil modeli belgeyi okuyup onun cevaplayabileceği kırk soru yazar, sorular belgenin sonuna eklenir, sonrası bildiğimiz BM25'tir. "Kuokka insandan kaçmaz" yazan belgeye "kuokka uysal mı?" sorusu eklenince "uysal" diye arayan da onu bulur. Bedel dizinleme anında her belge için soru yazdırmaktır; bir milyon belgelik ölçümde sorgu da 20 milisaniyeden 30'a çıkıyor. Şekil 2'de yüzde 27,9 geride kalan DeepCT ise belgeye kelime eklemez, var olan kelimelerin ağırlığını yeniden öğrenir. Ağırlık değiştirmek kör noktayı olduğu gibi bırakır; onu daraltan, eksik kelimeyi eklemektir.

Thibault Formal, Benjamin Piwowarski ve Stéphane Clinchant'ın SIGIR 2021'de sunduğu SPLADE iki işi birden öğreniyor. Model, her belge için sözlükteki her terime bir ağırlık verir; belgede hiç geçmeyen bir terim de sıfırdan büyük ağırlık alabilir. Ama hanelerin çoğu dolarsa ters dizinin avantajı kalmaz. Bu yüzden eğitim hedefine, sorgu ile belgenin ortalama kaç terimde çakıştığını cezalandıran bir terim eklenir. Ağırlıklar ayrıca logaritmayla bastırılır, böylece tek bir terim baskın çıkamaz. Sonuç öğrenilmiş ama hâlâ seyrek bir gösterimdir. BEIR'in ilk on sistemi arasında yoktu; sonradan ölçülen ikinci sürümü on sekiz kümenin ortalamasında 0,470 aldı, BM25 0,429.

Aşağıdaki ilk sütunun ölçüsü **ortalama karşılıklı sıra** (mean reciprocal rank, MRR): her sorgu için ilk doğru sonucun sırasının tersi alınır ve sorgular üzerinden ortalanır; ilk onda hiç doğru sonuç yoksa katkı sıfırdır. İlk doğru sonucu hep beşinci sırada bulan bir sistem 0,2 alır. Bulma oranıyla farkı şurada: bulma oranı doğru belgenin listede olup olmadığını sorar, bu ölçü **kaçıncı sırada** olduğunu da hesaba katar.

| yöntem | MRR@10 (MS MARCO) | ilk binde bulma oranı (MS MARCO) | ilk binde bulma oranı (TREC DL) | sorgu–belge başına beklenen ortak terim |
|---|---|---|---|---|
| BM25 | 0,184 | 0,853 | 0,745 | 0,13 |
| öğrenilmiş seyrek (SPLADE) | 0,322 | 0,955 | 0,813 | 0,73 |
| belge genişleten (docT5query) | 0,277 | 0,947 | 0,827 | 0,81 |
| yoğun (en iyi) | 0,335 | 0,964 | 0,720 | — |

TREC DL, bir arama yarışmasının sınama kümesi: aynı pasajları kullanır, aynı soru havuzundan seçilmiş 43 soruyu ise çok daha derin etiketler. Orada BM25 ilk bin sonuca doğru pasajları sokmakta yoğun modelin biraz önünde, 0,745'e 0,720. İlk onu sıralamakta ise açık farkla geride: nDCG@10'da 0,506'ya 0,670. Terim genişleten iki yöntem aynı kümenin ilk binde bulma oranında ikisini de geçiyor ve bunu ters dizinle yapıyor. docT5query bu oranda SPLADE'in biraz önünde; SPLADE'in farkı ilk onu sıralamakta, MS MARCO'da 0,322'ye 0,277. Bedel son sütunda. SPLADE'de rastgele bir belge sorguyla ortalama 0,13 yerine 0,73 terim paylaşıyor, yani okunacak kayıt yaklaşık beş buçuk katına çıkıyor (0,73 ⁄ 0,13). Üstelik docT5query'den farklı olarak her sorgunun da bir sinir ağından geçmesi gerekiyor.

## İkinci yol: etkileşimi geciktirmek

29\. makalede iki uç görmüştük: çapraz kodlayıcı doğru ama pahalı, ikili kodlayıcı ucuz ama belgeyi tek bir noktaya sıkıştırıyor. Aradaki yolu Omar Khattab ve Matei Zaharia'nın SIGIR 2020'de sunduğu, ColBERT adlı **geç etkileşimli** model açtı.

Belge tek bir vektöre değil, her token'ı için bir vektöre kodlanır ve bunlar önceden hesaplanıp saklanır. Sorgu geldiğinde onun her token'ı da bir vektöre çevrilir. Puan, sorgunun her token'ı için belgedeki **en benzer** token vektörünün bulunup bu en büyük benzerliklerin toplanmasıyla hesaplanır. "Kuokka tehlikeli" sorgusunu "kuokkalar insana zarar vermez" belgesiyle karşılaştıralım; sayılar örnek için uyduruldu. "Kuokka" en çok "kuokkalar"a benzer, 0,9. "Tehlikeli" en çok "zarar"a benzer, 0,6. Belgenin puanı 1,5 olur.

Belge tek noktaya ezilmediği için sorgunun her kelimesi belgede kendi karşılığını bulabilir. 29\. makaledeki "kuokkaları kim sever?" sınavında bu düzen doğru belgelerin yüzde 83,5'ini ilk iki sıraya sokmuştu, en iyi tek vektörlü model yüzde 54,3'ünü.

Tasarım pahalı işi ucuz olduğu yere taşıyor. Belgeyi okumak, yani onu vektörlere çevirmek, dizinleme anında bir kez yapılır. Sorguyla belge arasındaki ince etkileşim ise ucuz bir en-büyüğü-al işlemine iner:

| yöntem | MRR@10 (MS MARCO) | 1.000 adayı yeniden sıralama, tek kart | sorgu başına işlem |
|---|---|---|---|
| BM25 | 0,167 | — | — |
| çapraz kodlayıcı (temel) | 0,347 | 10.700 ms | 97 trilyon |
| çapraz kodlayıcı (büyük) | 0,365 | 32.900 ms | 340 trilyon |
| geç etkileşimli | 0,349 | 61 ms | 7 milyar |

BM25'in önceki tablodaki 0,184'ü başka bir kurulumdan geliyor. Geç etkileşimli düzen temel çapraz kodlayıcının doğruluğunu koruyup gecikmeyi yüz yetmiş kattan fazla düşürüyor.

Karşılığı yer. BEIR'in bir milyon belgelik ölçümünde BM25'in dizini 0,4 gigabayt, geç etkileşimli modelinki 20 gigabayt. 8,8 milyon pasajın tamamını bu yolla aramak da mümkün, ama 458 milisaniye sürüyor; BM25 aynı işi 62 milisaniyede yapıyor.

## Üçüncü yol: ikinci aşamayı ödemek

29\. makaledeki iki aşamalı sıralama: ucuz getirici yüz civarı aday çıkarır, pahalı çapraz kodlayıcı yalnızca onları yeniden sıralar. Şekil 2'de BM25'i alan dışında en açık farkla geçen düzen buydu: yüzde 11.

İlk sınırı süredir ve **her sorguda** ödenir. BEIR'de küçük bir çapraz kodlayıcının yüz adayı sıralaması grafik kartında 450 milisaniye, işlemcide 6,1 saniye sürüyor; BM25'in kendisi 20 milisaniye. Süre aday sayısıyla doğru orantılı büyüdüğü için kaç aday göstereceğin bir bütçe kararıdır.

İkinci sınırı daha hızlı bir kart kaldırmaz: ikinci aşama yalnız önüne geleni sıralar. ColBERT, BM25'in getirdiği bin adayı sıraladığında doğru pasajların en çok yüzde 81,4'ünü görebiliyor, çünkü kalan yüzde 18,6 aday listesine hiç girmemiş. Aynı model derlemin tamamını kendisi aradığında oran yüzde 96,8'e çıkıyor. İkinci aşamayı iyileştirmeden önce doğru belgenin adayların içinde olup olmadığına bak.

## Puanları nasıl toplayacağız

Sözcük eşleşmesi, sorudaki adı harfi harfine taşıyan belgeyi bulur ama başka kelimelerle yazılanı göremez. Yoğun getirici başka kelimelerle yazılanı bulabilir ama az gördüğü bir adda yanılabilir. Farklı yerlerde hata yaptıkları için ikisini birlikte çalıştırmak isteriz. Akla ilk gelen, bir belgenin iki puanını toplamaktır.

Bu işe yaramaz, çünkü iki puanın ölçeği farklı. BM25 puanının tavanı sorgudaki kelimelerin nadirliklerinin toplamıdır: tek kelimelik "ve" sorgusunda 0,1, "kuokka" sorgusunda 9,9. Boyu bire getirilmiş vektörlerin nokta çarpımı olan kosinüs benzerliği ise hep eksi bir ile bir arasındadır. Sırayı ise belgeler arasındaki fark belirler. BM25 bir belgeye 18,4, başka bir belgeye 9,1 vermiş olsun; aradaki fark 9,3'tür. Yoğun getiricide birinci belge 0,84, otuzuncu 0,29 almışsa oradaki fark yalnız 0,55'tir. İki puanı toplarsan sırayı BM25 belirler; ikinci arama yalnız onda neredeyse berabere kalmış belgelerin yerini değiştirebilir. Sabit bir katsayı da yetmez, çünkü BM25'in ölçeği her sorguda değişir.

İki çıkış var. Birincisi puanları önce aynı aralığa getirmek: her listede en düşük puanı 0, en yükseğini 1 yap, sonra bir ağırlıkla topla. Birinci ile ikinci arasındaki farkın büyüklüğü korunur, ama ağırlığı seçmek için cevabını bildiğin birkaç soru gerekir.

İkincisi, Gordon Cormack, Charles Clarke ve Stefan Büttcher'in SIGIR 2009'da sunduğu yöntem: puanları at, yalnızca **sıralara** bak. Her belgenin puanı, bulunduğu her listedeki sırasının tersleri toplanarak hesaplanır:

puan(belge) = Σ 1 ⁄ (k + sıra)

Bir belge birinci listede 1., ikincide 30. sırada olsun; başka bir belge iki listede de 8. sırada olsun. Yaygın değer olan `k = 60` ile birincinin puanı 1/61 + 1/90 ≈ 0,0275, ikincininki 1/68 + 1/68 ≈ 0,0294. İki listede de 8. olan belge öne geçiyor.

`k` ilk sıraların payını kısar. Aynı iki belgeyi `k = 10` ile puanla: 1/11 + 1/40 ≈ 0,116'ya karşı 1/18 + 1/18 ≈ 0,111. Bu kez bir listede birinci olan kazanıyor. Küçük `k` birinci sırayı, büyük `k` iki listede birden bulunmayı ödüllendirir.

![Üç sütunlu bir şema. Sol sütun sözcük eşleşmesinin sıralamasıdır: birinci sırada A belgesi 18,4, sekizinci sırada B belgesi 9,1 puanla. Orta sütun anlamsal aramanınkidir: birinci sırada C belgesi 0,84, sekizinci sırada B 0,61, otuzuncu sırada A 0,29 puanla. İki sütunun altında ham toplamın neden işlemediği yazılıdır: sözcük eşleşmesinde A ile B arası 9,3, anlamsal aramada C ile A arası 0,55. Sağ sütun k 60 iken birleştirilmiş sıralamadır: vurgulanmış B 0,0294 ile üstte, A 0,0275 ile ortada, yalnız bir listede bulunan C 1/61, yani 0,0164 ile altta. Altta yöntemin ham puanlara bakmadığı ve tek listede birinci olanın geride kalabildiği belirtilir.](assets/sirayla-birlestirme.svg "Şekil 3 — Puanları değil, sıraları birleştirmek")

Uzlaşmayı ödüllendirmenin bir bedeli var; Şekil 3'teki C onu gösteriyor. Başka kelimelerle yazılmış doğru belgeyi yalnız yoğun getirici bulmuş ve birinci sıraya koymuş olsun. Puanı 1/61 ≈ 0,0164'tür. İki listede de 50. olan bir belge 2/110 ≈ 0,0182 ile onu geçer. Oysa ikinci aramayı böyle belgeler için eklemiştik.

Hangisi seçilmeli? Cormack ve arkadaşları otuz ayrı arama ayarının sonuçlarını sırayla birleştirdiğinde ortalama kesinlik (ilgili belgeler listenin ne kadar üstünde toplanmışsa o kadar yüksek çıkan bir puan) 0,2016'dan 0,2145'e çıkıyor ve `k` 10 ile 100 arasında değişirken sonuç neredeyse oynamıyor. Ama o otuz ayar aynı arama motorundandı. Sebastian Bruch, Siyu Gai ve Amir Ingber sözcük eşleşmesiyle yoğun getiriciyi birleştirdiklerinde sonucun `k`'ya duyarlı olduğunu buldu. Ana yoğun modelleriyle, aynı aralığa getirilmiş puanların ağırlıklı toplamı dokuz kümenin dokuzunda sırayla birleştirmeyi geçti; üstelik ağırlık yalnız üç kümede ayarlanmış, öteki altısına olduğu gibi taşınmıştı. TAS-B ile ise iki kümede sıra yöntemi az farkla öndeydi. Sırayla birleştirmek ağırlık istemediği için kolay bir başlangıçtır; cevabını bildiğin birkaç soru bulunca ağırlıklı toplamı da dene.

Birleştirmenin kendisi de her zaman kazandırmaz. 29\. makaledeki tabloda birleşim, yoğun getiricinin bulma oranını TREC sorularında yüzde 79,8'den 85,2'ye çıkarıyor, Natural Questions'ta 78,4'ten 76,6'ya indiriyordu. Sözcük eşleşmesi ilkinde 70,9, ikincisinde 59,1 almıştı (kurulum yukarıdaki 80,1 ve 64,4'ünkinden farklı). İki sistem yakın güçteyse ve farklı belgeleri kaçırıyorsa kazanç beklenir. Biri açıkça zayıfsa iyi olanı aşağı çekebilir.

## Ölçtüğümüz şey gerçekten kalite mi

Bütün bu sayılar, hangi belgenin hangi soruya uyduğunu insanların etiketlediği kümelerden geliyor. Bütün derlemi etiketlemek imkânsız olduğu için, etiketlenecek adaylar mevcut sistemlerin getirdikleri arasından seçilir. O sistemler ağırlıklı olarak sözcük eşleşmesine dayanıyorsa, sonuç öngörülebilir: yoğun bir getiricinin bulduğu ama hiçbir klasik sistemin bulmadığı bir belge **hiç etiketlenmez** ve otomatik olarak ilgisiz sayılır.

BEIR bunu TREC-COVID adlı kümede ölçtü. İlk on sonucu içinde hiç etiketlenmemiş belge oranı BM25'te yüzde 6,4, docT5query'de yüzde 2,8, buna karşılık üç yoğun modelde yüzde 14,4 ile 31,8 arasında. Sonra eksik etiketler, 980 sorgu-belge çifti, özgün etiketleme yönergesine göre, belgeyi hangi sistemin getirdiği bilinmeden elle tamamlandı. nDCG@10 şöyle değişti:

| sistem | eksik etiketlerle | tamamlandıktan sonra |
|---|---|---|
| BM25 | 0,656 | 0,668 |
| belge genişletmeli (docT5query) | 0,713 | 0,714 |
| yoğun (ANCE) | 0,654 | 0,735 |
| yoğun (TAS-B) | 0,481 | 0,555 |
| yoğun (DPR) | 0,332 | 0,445 |
| geç etkileşimli (ColBERT) | 0,677 | 0,735 |

Sözcük eşleşmesinin puanı neredeyse hiç değişmiyor; yoğun modellerinki 7 ile 11 puan arası yükseliyor ve ANCE, BM25'in gerisinden önüne geçiyor. Tek kümede görülen bu değişim yoğun modellerin daha iyi olduğunu kanıtlamıyor. Ama Şekil 2'deki farkların bir kısmının yöntemden değil **ölçme düzeninden** gelebildiğini gösteriyor: eksik etiket, puanla birlikte sırayı da değiştirebiliyor.

## Getirmenin disiplini

Yeni bir derlemde BM25 ile başla. Eğitim istemez, nadirliği o derlemin kendisinden sayar ve geçmen gereken çizgiyi verir. Sonra cevabının hangi belgede olduğunu bildiğin sorular topla; her seferinde tek şeyi değiştirip aynı sorularda ölç. Bu soruların etiketlerini tek bir getiricinin bulduklarından toplama, yoksa ölçüm o getiriciyi kayırır.

Ne ekleyeceğini hatanın türü söyler. Doğru belge adaylara hiç girmiyorsa ilk aşamayı değiştirmek gerekir: terimleri genişletmek dizinleme emeği, etkileşimi geciktirmek depolama, yanına yoğun bir getirici koymak ikinci bir dizin ister. Doğru belge adayların içinde ama altlarda kalıyorsa yeniden sıralama onu yukarı taşıyabilir; bedeli her sorguda ödenen gecikmedir.

### Sırada ne var

Bu makalede bir işi bilerek görmezden geldik. Yoğun getiricide "en yakın `k` vektörü bul" dedik ve o işin nasıl yapıldığını hiç sormadık. Yirmi bir milyon vektörü her soruda tek tek taramak, cevabı bekleyen biri için fazla yavaş. Sıradaki makale, hepsine bakmadan en yakınların nasıl bulunduğunu ve bu sırada neyin kaçtığını açıyor.

## Kaynakça

- Robertson, S. & Zaragoza, H. (2009). *The Probabilistic Relevance Framework: BM25 and Beyond*. Foundations and Trends in Information Retrieval 3(4), s. 333–389. [Bağlantı](https://doi.org/10.1561/1500000019)
- Apache Lucene. *BM25Similarity (Lucene 10.0.0 API)*. [Bağlantı](https://lucene.apache.org/core/10_0_0/core/org/apache/lucene/search/similarities/BM25Similarity.html)
- Thakur, N., Reimers, N., Rücklé, A., Srivastava, A. & Gurevych, I. (2021). *BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*. NeurIPS 2021 Datasets and Benchmarks. [Bağlantı](https://datasets-benchmarks-proceedings.neurips.cc/paper/2021/hash/65b9eea6e1cc6bb9f0cd2a47751a186f-Abstract-round2.html)
- Sciavolino, C., Zhong, Z., Lee, J. & Chen, D. (2021). *Simple Entity-Centric Questions Challenge Dense Retrievers*. EMNLP 2021, s. 6138–6148. [Bağlantı](https://arxiv.org/abs/2109.08535)
- Wang, L., Yang, N., Huang, X., Jiao, B., Yang, L., Jiang, D., Majumder, R. & Wei, F. (2022). *Text Embeddings by Weakly-Supervised Contrastive Pre-training*. arXiv:2212.03533. [Bağlantı](https://arxiv.org/abs/2212.03533)
- Formal, T., Piwowarski, B. & Clinchant, S. (2021). *SPLADE: Sparse Lexical and Expansion Model for First Stage Ranking*. SIGIR 2021, s. 2288–2292. [Bağlantı](https://dl.acm.org/doi/10.1145/3404835.3463098)
- Thakur, N., Wang, K., Gurevych, I. & Lin, J. (2023). *SPRINT: A Unified Toolkit for Evaluating and Demystifying Zero-shot Neural Sparse Retrieval*. SIGIR 2023, s. 2964–2974. [Bağlantı](https://arxiv.org/abs/2307.10488)
- Craswell, N., Mitra, B., Yilmaz, E., Campos, D. & Voorhees, E. M. (2020). *Overview of the TREC 2019 Deep Learning Track*. arXiv:2003.07820. [Bağlantı](https://arxiv.org/abs/2003.07820)
- Khattab, O. & Zaharia, M. (2020). *ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT*. SIGIR 2020, s. 39–48. [Bağlantı](https://dl.acm.org/doi/10.1145/3397271.3401075)
- Cormack, G. V., Clarke, C. L. A. & Büttcher, S. (2009). *Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods*. SIGIR 2009, s. 758–759. [Bağlantı](https://dl.acm.org/doi/10.1145/1571941.1572114)
- Bruch, S., Gai, S. & Ingber, A. (2023). *An Analysis of Fusion Functions for Hybrid Retrieval*. ACM Transactions on Information Systems 42(1). [Bağlantı](https://arxiv.org/abs/2210.11934)
