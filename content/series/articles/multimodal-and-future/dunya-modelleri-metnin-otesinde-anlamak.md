---
article_id: article_60582af1-e07e-48e6-871d-829f774ebca3
title: "Dünya Modelleri: Metnin Ötesinde Anlamak"
slug: dunya-modelleri-metnin-otesinde-anlamak
category: multimodal-and-future
level: advanced
reading_order: 110
summary: "Her kavşakta geçerli bir dönüş söyleyen model, şehrin haritasını biliyor mudur? Bir sonraki adıma ve modelin içinden okunana bakmanın neyi gösterip neyi göstermediğini Manhattan rotaları üzerinde sınar."
tags:
  - dunya-modeli
  - temsil
  - degerlendirme
  - pekistirmeli-ogrenme
  - saglamlik
content_hash: sha256:619a90bd2bb65e50318da10e04ed5c98a84c5b68080daab87f4955779e0ac20e
classification_version: 1
classification_batch: 26
revised_at: "2026-12-24"
revision_note: "Üç düzeltme: hayalde eğitim araba yarışıyla değil ateş toplu oyunla ölçüldü; en kısa yolların eksiği sokak değil seçenek; bu sınavlardan geçen eğitilmiş bir model var."
---
## Rota doğru, harita bilinmiyor

Bir modele Manhattan'da bir çıkış ve bir varış noktası veriyorsun, o da kavşak kavşak yön söylüyor: kuzeydoğu, kuzeydoğu, güneydoğu. Söylediği dönüşlerin hepsi gerçekten var ve rota hedefe varıyor. Bu model şehrin haritasını biliyor mu?

Ona hiç harita gösterilmedi. Yalnız böyle yön dizileri gördü ve sıradakini tahmin etmeyi öğrendi. Aynı soru dil modelleri için de sorulur: metni doğru tahmin eden bir sistem, metnin anlattığı dünyanın bir modelini de kurmuş olur mu? 1\. makalede Emily Bender ile Alexander Koller'in, yalnız dilin biçimiyle eğitilmiş bir sistemin ilke olarak anlamı öğrenemeyeceği savını görmüş ve tartışmayı açık bırakmıştık. Burada sorunun daha dar, **ölçülebilir** bir hâlini alıyoruz: yalnız dizileri görmüş bir modelin, o dizilerin ardındaki dünyayı doğru kurup kurmadığını nasıl sınarsın?

## Terimin iki soyu

"Dünya modeli" (world model) adının burada ayırmamız gereken iki anlamı var.

Birincisi pekiştirmeli öğrenmeden geliyor. 37\. makalede karar sürecini dört parçayla kurmuştuk: durum, eylem, ödül ve geçiş, yani eylemin dünyayı hangi yeni duruma taşıdığı. Bu anlamda bir **dünya modeli**, geçişin öğrenilmiş bir kopyasıdır: ona bir durum ve bir eylem verirsin, sonraki durumu söyler. Ayrı bir parçadır. Ajan gerçek dünyaya dokunmadan onun içinde deneme yapabilir ya da onun çıkardığı özeti kendi girdisine ekleyebilir.

David Ha ve Jürgen Schmidhuber'in NeurIPS 2018'de sunduğu çalışma ilk kullanımı uca götürüyor. Ajan, ateş topu atan canavarlardan kaçmayı oyunun kendisinde değil, öğrenilmiş modelin ürettiği **hayalî oyunda** öğreniyor, sonra gerçek oyuna konuyor. Orada ortalama 1.092 adım dayanıyor; görevin çözülmüş sayılması için 750 yetiyordu. Danijar Hafner ve arkadaşlarının 2025'te *Nature*'da yayımladığı yöntem de davranışı böyle bir modelin içinde geliştiriyor ve tek bir ayarla yüz elliden fazla farklı görevi öğreniyor. Aralık 2026 itibarıyla aynı ad, yazılı bir istemden içinde dolaşılabilen görüntülü ortam üreten sistemlere de veriliyor. Onlar bu birinci anlama yakın, çünkü bir eylemin sonucunu açıkça üretiyorlar.

İkinci anlam dil modellerinden geliyor ve burada sonraki durumu söyleyen ayrı bir parça **yok**. 37\. makalede dil modelinin durumu, o ana kadar yazılan metnin kendisiydi. Burada sorduğumuz durum o metnin anlattığı şey: arabanın bulunduğu kavşak, taşların tahtadaki yeri. Model yalnız sonraki token'ı tahmin etmek üzere eğitiliyor; bunu yaparken içinde o durumu da kurduysa buna **örtük** dünya modeli deniyor. İki soyun ortak yanı "dünya modeli" sözcüğü; ayrıldıkları yer, birinde modelin bir bileşen, ötekinde bir hipotez olması.

Sınanmaları da bu yüzden farklı. Açık model "şu durumda şunu yaparsan şuraya geçersin" der; sözünü gerçekten olanla yan yana koyarsın. Dil modeli yalnız sıradaki token'ı söyler, kurduğu durumu söylemez. Gerçek harita elinde dursa bile modelin haritasını dolaylı yoldan, içine bakarak ya da davranışından çıkarman gerekir. Neyi görebileceğini de seçtiğin sınav belirler. Şekil 1 iki anlamı yan yana koyuyor.

!["Dünya modeli" adının iki anlamını karşılaştıran bir tablo ve altında iki kutu. Pekiştirmeli öğrenmede dünya modeli ayrı bir bileşendir: durum ve eylemden sonraki durumu tahmin eder, içinde deneme yapmaya ya da özet çıkarmaya yarar, gerçek sonuçla kıyaslanarak sınanır. Dil modelinde bir hipotezdir: model geçmişten sonraki token'ı tahmin eder, dünya modeli hedef değil yan üründür ve modelin içinden ya da davranışından sınanır. Birinci kutu hayalî oyunda öğrenip gerçek oyuna geçen ajanı verir: gerçek oyunda ortalama 1.092 adım, çözülme eşiği 750; hayal fazla öngörülebilirken hayalde 2.086, gerçekte 193, rastgele oynayan 210. İkinci kutu asimetriyi söyler: açık model sonraki durumu söyler, örtük model yalnız sonraki token'ı.](assets/terimin-iki-soyu.svg "Şekil 1 — Bir bileşen ile bir hipotez")

## Aldatılabilen bir model

Açık dünya modelinin kusurlarını, içinde çalışan ajan bulur. Ha ve Schmidhuber'in hayalî oyununda ajan, bazı denemelerde canavarların hiç ateş etmemesine yol açan bir yürüyüş keşfetti. Böyle bir yürüyüş gerçek oyunda işe yaramaz, çünkü oradaki canavarlar ateş etmeyi sürdürür.

Ajan açık aramasa da modelin kusuru onu yanıltabilir. Hayalî oyunun en öngörülebilir ayarında canavarlar, ajan ne yaparsa yapsın ateş etmiyordu. Ajan orada 2.086 adım dayandı, ama ateş topundan kaçmayı öğrenecek bir şey görmemişti. Gerçek oyunda 193 adımda kaldı; rastgele oynayan biri 210 adım dayanıyor.

Çözümleri hayali daha gürültülü yapmak oldu. 10\. makaledeki sıcaklık burada dünya modelinin tahminine uygulanıyor: sıcaklık yükseldikçe aynı durumdan farklı sonuçlar çıkıyor, canavarın ateş etmesi de bunların arasına giriyor. Ajan artık tek bir açığa da yaslanamaz, çünkü açığın bir dahaki sefere çalışacağı belli değildir; farklı sonuçların çoğunda işe yarayan davranış öne geçer. Yukarıdaki 1.092 böyle bir ayarla alındı. Gürültünün fazlası ise oyunu öğrenilemeyecek kadar zorlaştırıyor.

Ajanın bulduğu yürüyüş, 13\. makaledeki aşırı optimizasyonun aynısı. Orada ödül modeli gerçek tercihin kusurlu bir vekiliydi ve politika vekili sömürüyordu; burada dünya modeli gerçek çevrenin kusurlu bir vekili. Kusurlu bir vekil üzerinde yeterince arama yapılırsa arama onun hatalarını bulmaya başlar. Bir modelin ne kadar iyi olduğu da **üzerinde ne yapmak istediğine** bağlıdır: gözlemleri iyi tahmin eden bir model, üzerinde arama yapmaya yetmeyebilir.

## Okunabilir olmak, doğru olmak değildir

Örtük modeli sınamanın bir yolunu 74\. makalede görmüştük. Kenneth Li ve arkadaşları, yalnız Othello hamlelerinin dizisiyle eğitilmiş bir modelin aktivasyonlarından tahtayı bir **sondayla**, yani iç sayılardan bir özelliği okuyan küçük bir sınıflandırıcıyla okumuştu. Okudukları temsile müdahale edince modelin hamleleri de değişmişti. Daha basit bir yol da var: modelin söylediği hamle geçerli mi, diye bakmak.

Keyon Vafa ve arkadaşlarının NeurIPS 2024'te sunduğu çalışma, geçerli bir hamlenin de okunabilen bir durumun da neyi göstermediğini ortaya koyuyor.

Geçerlilikten başlayalım. Taşların sütunlara yığıldığı bir dört-taş tahtası düşün. Bu sürümde dört taş dizilince oyun bitmiyor; tek kural, dolu sütuna taş konmaması. Tahtanın 1.000 satırı olsun. Tahtaya hiç bakmadan her seferinde rastgele bir sütun söyleyen bir model ne sıklıkta yanılır? Ancak söylediği sütun tam doluysa. Sütundaki taş sayısı 0'dan 1.000'e kadar her değeri eşit olasılıkla alıyorsa bu, 1.001 durumdan yalnız biridir. Model hamlelerin yaklaşık yüzde 99,9'unda geçerli ve tahta hakkında hiçbir şey bilmiyor (örnek yazarların, hesap bizim). Demek ki yüksek geçerlilik, hamlelerin çoğu zaten geçerli olduğu için de çıkabilir.

Gözden kaçanı yakalamak için önce **durumun** ne olduğunu söylemek gerekiyor. 30\. makaledeki ayrıştırıcı her anda bir durumdaydı ve o durum hangi token'ların gelebileceğini belirliyordu. Bir harita, bir masa oyunu ya da bir mantık bulmacası da böyle yazılabilir: sınırlı sayıda durumu olan ve her durumda hangi adımların geçerli olduğunu söyleyen bir düzenek. Buna **sonlu durum makinesi** (finite automaton) denir. İki farklı geçmişten sonra gelebilecek bütün devamlar aynıysa o iki geçmişi ayrı durum saymanın anlamı yoktur; durum, bundan sonra neler olabileceğinin özetidir. Bunun öteki yüzü şu: **gerçekten farklı her iki durum için, onları ayırt eden bir devam dizisi vardır.** Dil kuramında bu sonuç Myhill–Nerode teoreminin bir parçasıdır.

O ayırt edici dizinin tek bir token uzunluğunda olması gerekmez. Yedi sütunlu, sekiz satırlı iki tahta al. Birinci sütunda A tahtasının yedi, B'nin üç boş yeri var (Şekil 2). İki tahtada da dolu sütun olmadığı için geçerli hamleler kümesi **tamamen aynı**. Şimdi hep birinci sütuna oyna: ilk üç taş iki tahtaya da sığar, dördüncü yalnız A'ya sığar. Fark dört hamlelik bir dizide ortaya çıktı. Başka hamlelerle daha geç de çıkabilir; bu iki tahtada birlikte oynanabilen en uzun dizi 29 hamle olduğundan en geç 30\. hamlede ayrılırlar. Bir sınav iki durumu ayırt edemiyorsa, modelin onları karıştırıp karıştırmadığını da ölçemez.

![Yedi sütunlu, sekiz satırlı iki dört-taş tahtası yan yana. Birinci sütunda A tahtasının yedi, B tahtasının üç boş yeri var ve ikisinde de hiçbir sütun dolu değil. Birinci sütuna konan ilk üç taş iki tahtaya da sığıyor; dördüncü taş A'ya sığıyor, B'ye sığmıyor. Alttaki eksen ayırt eden dizinin uzunluğunu gösterir: 1 tek hamlelik sınav, 4 en kısa ayırt eden dizi, 30 iki tahtanın en geç ayrıldığı hamle. En altta kural: tek adıma bakan sınav, birkaç adım sonra ayrılan iki durumu ayırt edemez, modelin onları karıştırdığını da ölçemez.](assets/ayirt-eden-dizi.svg "Şekil 2 — Aynı hamleler, farklı durumlar")

Şöyle itiraz edebilirsin: sınav oyunun her adımında yapılıyor, model dördüncü taşta yanılınca yakalanır. Ama sınav her adımda modelin yalnız en olası bulduğu hamleye bakıyor. Birinci sütundan emin olmayan model başka bir sütun söylerse karışıklığı görünmez. Seyrek yanılgılar da ortalamada kaybolur.

Yazarlar bu yüzden tek hamleye değil, bir geçmişin ardından gelebilecek devamlara bakan iki ölçüt kuruyor:

- **Sıkıştırma** (compression): aynı duruma varan iki geçmişe model aynı devamları tanıyor mu?
- **Ayrım** (distinction): farklı durumlara varan iki geçmişi ayıran devamları model de ayırıyor mu?

İkisi birlikte gerekir. Tahtaya hiç bakmayan modelimiz her geçmişe aynı devamları tanıdığı için sıkıştırmadan tam puan alır ama hiçbir durumu ayırt edemez. Her geçmişi ayrı bir yer sayan model ise ayrımdan geçebilir, sıkıştırmadan kalır. İkisinden de geçen, dünyayı doğru yerlerinden bölmüş demektir.

"Tanımak" için bir de eşik gerekiyor, çünkü bir dil modeli hiçbir devama "hayır" demez, hepsine bir olasılık verir. Bu çalışmada model bir devamın her adımına yüzde 1'den fazla olasılık veriyorsa onu tanımış sayılıyor. Bütün devamlar denenemeyeceği için de örnekler çekiliyor.

Sınama alanı Manhattan. Şehir, 4.580 kavşak ile onları bağlayan 9.846 yönlü sokak parçasından oluşan bir çizge (graph) olarak yazılıyor. Modelin gördüğü bir dizi şuna benziyor (numaralar örnek): "çıkış 3012, varış 845, kuzeydoğu, kuzeydoğu, güneydoğu, …, bitti". Buradaki durum, şu an bulunduğun kavşak ile gittiğin yerin çifti. En kısa yol rotalarında çıkış ve varış noktaları gerçek taksi yolculuklarından alınıyor, aradaki yol hesaplanıyor. Üç model üç ayrı veriyle sıfırdan eğitiliyor: en kısa yollar, sokak uzunlukları rastgele oynatılarak bulunmuş gürültülü en kısa yollar ve şehirde amaçsızca dolaşan **rastgele yürüyüşler**. İlk model 89,3 milyon, öteki ikisi 1,5 milyar parametreli.

Sonuca bakmadan önce tahmin et: hangisi şehri daha tutarlı kurmuştur, iyi rotaları gören mi, amaçsızca dolaşanı gören mi?

| Eğitim verisi | Sıradaki dönüş geçerli | Sonda kavşağı okuyor | Sıkıştırma | Ayrım |
|---|---|---|---|---|
| En kısa yollar | 1,00 | 0,91 | 0,10 | 0,20 |
| Gürültülü en kısa yollar | 1,00 | 0,92 | 0,05 | 0,24 |
| Rastgele yürüyüşler | 1,00 | 0,99 | 0,50 | 1,00 |
| Gerçek harita | 1,00 | — | 1,00 | 1,00 |

İlk sütundaki 1,00'ler yuvarlanmış; hiçbir model kusursuz değil. Haritanın okunacak aktivasyonu olmadığı için sonda hücresi boş. Ayrım sütunu bulma oranıdır: durumları ayıran gerçek farkların ne kadarını modelin de gösterdiği. Dönüşler neredeyse hep geçerli ve sonda kavşağı yüzde 90'ın üstünde doğru okuyor; ilk iki sütuna bakan biri üç modelin de haritayı bildiğini söylerdi. 74\. makaledeki kanıtın ilk yarısı, okuma, burada da tutuyor: kavşak bilgisi modelin içinde var. Modelin devamları o bilgiye göre seçip seçmediğini ise okuma söylemez; bunu sınayacak müdahale bu çalışmada denenmedi. Üçüncü sütunda hiçbiri iyi değil: aynı kavşağa aynı varışla gelen iki yola sık sık farklı devamlar tanıyorlar. Puanlar eşiğe bağlı, ama eşikle oynamak modeli kurtarmıyor. Eşik on binde bire inince rastgele yürüyüş modelinin sıkıştırması 0,79'a çıkıyor, ayrımı 0,97'de kalıyor. Milyonda bire inince sıkıştırma 0,99'u buluyor, bu kez ayrım 0,11'e düşüyor. Denenen eşiklerin hiçbirinde ikisi birden tam puana ulaşmıyor.

İyi rotaları seçtiysen ölçüm tersini gösteriyor. Akla ilk gelen neden, kısa yolların şehrin az bir bölümünden geçmesi; ama öyle değil. Şehrin çizgesinde rastgele seçtiğimiz yirmi bin çift arasında adım sayısıyla en kısa olan yollar, sokak parçalarının yüzde 95'inden fazlasına uğruyor (hesap bizim). Eksik kalan sokak değil, seçenektir. En kısa yol verisi bir kavşakta, belli bir varış için hep aynı iyi dönüşü gösterir. Model oradan başka nereye gidilebileceğini de rotadan çıkınca nasıl dönüleceğini de görmez; gürültülü sürüm buna yalnız birkaç iyi seçenek ekler. Amaçsız yürüyüş aynı yerden çıkan birçok devamı gösterir. Bu açıklama bizim çıkarımımız; çalışma nedeni ayrıca sınamıyor. Yani "kaliteli veri" burada iyi değil, **dar** demek oluyor; darlık da göreve uyduğu sürece görünmüyor. En kısa yol modeli, eğitimde görmediği çıkış ve varışlarda bile yüzde 97 oranında gerçekten en kısa yolu buluyor.

Model harita çizmez, yön yazar. Ama yazdığı dizileri gerçek kavşakların üstüne yerleştirip gereken sokakları çizersen kurduğu şehir görünür. Tablonun en iyisi olan rastgele yürüyüş modelinden bile var olmayan sokaklar ve başka sokakların üstünden atlayan bağlantılar çıkıyor. Belki harita doğrudur da model arada bir yanlış yazıyordur? Yazarlar bunu da denedi: gerçek haritadan üretilen dizilere aynı sıklıkta rastgele hata eklediler ve çıkan harita gerçeğe çok daha yakın oldu. Model doğru yolları bulabiliyor, ama bunu tutarlı bir harita üzerinden yapmıyor.

## Tutarsız haritanın faturası

"Harita tutarsız ama rota doğru, ne zararı var?" Çalışma bunu da sınıyor. Modelden yine bir rota isteniyor, ama her hamlede belirli bir olasılıkla **sapma** ekleniyor: modelin söylediği dönüş, geçerli başka bir dönüşle değiştiriliyor ve model oradan devam ediyor. Sapmadan sonra hedefe hep bir yol kalıyor. Kurallı bir yolla hedefe varan yolculukların oranı şöyle (yolun en kısa olması gerekmiyor, standart hata en çok 0,05):

| Hamle başına sapma olasılığı | %0 | %1 | %10 | %50 | %75 |
|---|---|---|---|---|---|
| En kısa yollarla eğitilen | 0,99 | 0,69 | 0,08 | 0,00 | 0,00 |
| Gürültülü en kısa yollarla eğitilen | 0,96 | 0,52 | 0,03 | 0,00 | 0,00 |
| Rastgele yürüyüşlerle eğitilen | 0,99 | 0,99 | 1,00 | 0,97 | 0,74 |
| Gerçek dünya modeli | 1,00 | 1,00 | 1,00 | 1,00 | 1,00 |

İlk sütunda dört satır neredeyse aynı. İkinci sütunda, **yüz hamlede bir** sapmayla, ilk iki model çöküyor. Bu kadar küçük bir oran nasıl bu kadar zarar veriyor? En kısa yol verisinde bir yolculuk ortalama 38 hamle. Hamle başına yüzde 1 sapmayla bir yolculuğun hiç sapmadan bitme olasılığı 0,99³⁸ ≈ 0,68, yani en çok üç yolculuktan biri en az bir kez sapıyor (hesap bizim). Modelin kaybı da bu kadar: 0,99'dan 0,69'a. Demek ki ilk sapma çoğu kez yolculuğu bitiriyor. 40\. makalede toparlanma dediğimiz şey burada neredeyse yok. Üçüncü sütunda yüz yolculuktan yalnız sekizi ve üçü hedefe varıyor.

Rastgele yürüyüşlerle eğitilen model ise yüzde 1 ve yüzde 10'da hiç kayıp vermiyor. Üstelik gürültülü en kısa yollarla eğitilenle **aynı boyda**. Yani 0,52 ile 0,99 arasındaki farkı parametre sayısı açıklamaz; fark eğitim verisinden geliyor. Verilerin türü gibi miktarı da farklı olduğundan, hangisinin ne kadar pay taşıdığını bu deney söylemiyor.

Sıkıştırması en iyi olan modelin sapmaya en dayanıklı model olması beklenen bir şey. Sapma modeli, aynı kavşağa ve aynı varışa alışılmadık bir geçmişle getirir. Geçmişi duruma indirgeyebilen model için orası bildiği bir yerdir. Her geçmişi ayrı sayan model için hiç görmediği bir yerdir. Yine de bu bir işaret, kanıt değil: rastgele yürüyüş modeli dolambaçlı geçmişleri eğitimde de görmüştü ve bu deney iki etkiyi ayırmıyor. Dayanıklı olmak da haritanın doğru olduğunu göstermiyor. Haritasında uydurma sokaklar olan bu model, yüzde 75 sapmada 0,74'e iniyor; gerçek harita 1,00'de kalıyor.

Aynı düzen 51–60\. makalelerdeki ajan döngüsünü andırıyor: plan yapılır, eylem denenir, dünya beklenenden farklı cevap verir, plan yeniden kurulur. Buradaki deney, eğitimde görülen yoldan çıkınca ne olabileceğini küçük ve denetimli bir örnekte gösteriyor. Dil modeli ajanlarında aynı bağın ne kadar tuttuğu bu çalışmada ölçülmedi.

![Aynı taksi modellerine uygulanan iki tür sınavı karşılaştıran bir tablo ve altında iki kutu. Bilinen sınavlar tek bir adıma bakar ve sıradaki dönüşün geçerli olup olmadığını, kavşağın okunup okunmadığını sorar: geçerlilik 1,00'e yakın, sonda 0,90'ın üstünde. Devamlara bakan ölçütler aynı duruma varan iki geçmişin aynı devamları alıp almadığını sorar: sıkıştırma en iyi modelde 0,50 ve çıkan haritada olmayan sokaklar, üst geçitler var. Birinci kutu: rastgele yürüyüşlerle eğitilen model geçerlilikte 1,00, sıkıştırmada 0,50 alıyor. İkinci kutu: rastgele oyunlarla eğitilen Othello modeli sıkıştırmada 0,98, şampiyona oyunlarıyla eğitilen 0,00 alıyor; bilinen sınavlar ikisini benzer gösteriyordu.](assets/iki-sinav-iki-cevap.svg "Şekil 3 — Aynı model, iki sınav, iki cevap")

Şekil 3'ün iki sütunu yan yana durduğunda soru kendiliğinden değişiyor: "model dünya modeli kurdu mu" değil, "hangi derinlikte sınadın".

Bu sınavdan geçen eğitilmiş bir model var. Yazarlar ölçütleri Li ve arkadaşlarının iki Othello modeline de uyguladı. Eski sınavlar ikisini benzer gösteriyor, yenisi ayırıyor. Rastgele yasal oyunlarla eğitilen model sıkıştırmada 0,98 alıyor ve yüzde 1 sapmada oyunların 0,99'unu kurallı bitiriyor. Şampiyona oyunlarıyla eğitilen modelde aynı sayılar 0,00 ve 0,66. Burada da iyi oyuncuların oyunları daha dar bir dünya gösteriyor, ama rastgele oyunların sayısı da çok daha fazla.

Olasılıklarına erişilemeyen bir dil modelinde sınav soruya çevriliyor. Üç kişi üç koltuğa oturacak. "B, C'nin yanında; A, B'nin yanında" demek de "C, A'dan iki koltuk ötede" demek de B'yi ortaya oturtur, yani iki anlatım aynı duruma varır. Ardından "C, B'nin yanında olabilir mi?" diye sorulduğunda GPT-4 birinci anlatımda evet, ikincisinde hayır dedi. Yerleşim tam verildiğinde bulmacaların hepsini çözen bu modelin sıkıştırma puanı 0,21; denenen sekiz dil modelininki 0,08 ile 0,53 arasında.

## Şu an dürüstçe söylenebilecekler

İki ölçüt, hangi geçmişlerin aynı duruma vardığının bilinmesini ister. Bir haritada, bir oyun tahtasında ya da bir bulmacada bunu gerçek yapı söyler, çünkü o dünya **belirlenimci ve sonlu durumludur**. Uçan bir topun konumu ise sürekli değişir, sayılabilir bir durum listesi yoktur. Bir sohbette ya da bir kurumda sorun daha derindir: neyin durum sayılacağı bile belli değildir ve buna karar vermek zaten tartışmanın kendisidir. Yani elimizdeki şey genel bir sınav değil, sınavın **nasıl tasarlanacağının** bir örneği: doğru soru "bir sonraki adım geçerli mi" değil, "hangi geçmişler aynı sayılmalı".

"Bu sistemler dünyayı anlıyor mu" sorusu ise kapanmadı. Bender ile Koller'in savı anlam üzerineydi ve onlara göre anlam, dil ile dilin dışındaki bir şey arasındaki bağdır. Burada ölçülen durum dizilerin kendi içinde tanımlı. Bir model onu kusursuz kursa bile o bağ hakkında bir şey söylenmiş olmaz. Ölçümlerin değiştirdiği, o tartışmada **neyin kanıt sayılacağı**. "Sonda kavşağı okuyabiliyor" demek tek başına yetmiyor, çünkü aynı modelin haritasından olmayan sokaklar çıktı. "Yalnız dizileri gördü, ardındaki yapıyı kuramaz" demek de yetmiyor, çünkü rastgele oyunlarla eğitilen Othello modeli sınavdan geçti.

### Sırada ne var

Buradaki dünyaların hepsi dizilerin içinde duruyordu; hata yapmanın bedeli bir ölçüt puanıydı. Bir sonraki makale modeli bir gövdeye bağlıyor. Orada durum bir kolun uzaydaki yeri, eylem o kolun gerçekten yapacağı hareket, ve yanlış tahminin bedeli geri alınamıyor. Bir dil modelinin öğrendikleri o dünyada ne kadar işe yarar, ve gerçek bir gövdenin verisi neden bu kadar az?

## Kaynakça

- Bender, E. M. & Koller, A. (2020). *Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data*. ACL 2020. [Bağlantı](https://aclanthology.org/2020.acl-main.463/)
- Ha, D. & Schmidhuber, J. (2018). *Recurrent World Models Facilitate Policy Evolution*. NeurIPS 2018. [Bağlantı](https://papers.nips.cc/paper_files/paper/2018/hash/2de5d16682c3c35007e4e92982f1a2ba-Abstract.html)
- Hafner, D., Pasukonis, J., Ba, J. & Lillicrap, T. (2025). *Mastering Diverse Control Tasks Through World Models*. Nature, 640(8059), s. 647–653. [Bağlantı](https://doi.org/10.1038/s41586-025-08744-2)
- Parker-Holder, J. & Fruchter, S. (2025). *Genie 3: A New Frontier for World Models*. Google DeepMind, 5 Ağustos 2025. [Bağlantı](https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/)
- Li, K., Hopkins, A. K., Bau, D., Viégas, F., Pfister, H. & Wattenberg, M. (2023). *Emergent World Representations: Exploring a Sequence Model Trained on a Synthetic Task*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=DeG07_TcZvT)
- Vafa, K., Chen, J. Y., Rambachan, A., Kleinberg, J. & Mullainathan, S. (2024). *Evaluating the World Model Implicit in a Generative Model*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/2f6a6317bada76b26a4f61bb70a7db59-Abstract-Conference.html)
