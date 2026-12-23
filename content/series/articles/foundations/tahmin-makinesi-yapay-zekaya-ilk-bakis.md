---
article_id: article_0d9a4d5a-7ca8-4d11-b60a-74f25dce3f86
title: "Tahmin Makinesi: Yapay Zekâya İlk Bakış"
slug: tahmin-makinesi-yapay-zekaya-ilk-bakis
category: foundations
level: beginner
reading_order: 1
summary: "Bir işin ne olduğunu bilip kuralını yazamadığında bilgisayara nasıl yaptırırsın? Kural yazmak ile örneklerden öğrenmek arasındaki farkı, üç düğmeli küçük bir spam kutusunu elle ayarlayarak gösterir."
tags:
  - yapay-zeka
  - makine-ogrenmesi
  - model
  - tahmin
  - temeller
content_hash: sha256:57f22d1295a05e873a0b78805ca6caf4da6def6907d178a81ad7f36ec7ab20fd
classification_version: 1
classification_batch: 0
revised_at: "2026-12-23"
revision_note: "Tahminin tanımı düzeldi: görülmemiş girdi şartı kalktı. Wolpert'in sonucu koşuluyla, saat okuma sayısı tarihiyle veriliyor. Düğmeli kutu artık dört e-postayla çalıştırılıyor."
---
## Kuralları yazmayı bir dene

Senden bir program yazman isteniyor: gelen her e-postayı "spam" ya da "spam değil" diye ayıracak. Kod yazmayı bilmesen de olur; kuralları düz Türkçe söylemen yeterli, çünkü bilgisayar verdiğin kuralları harfiyen uygulayan bir makinedir.

İlk kural kendiliğinden gelir: iletide "bedava" kelimesi geçiyorsa spam. Birkaç saat içinde bu kural sana ihanet eder. Bir iş arkadaşın "yarınki eğitim bedava mı?" diye yazar ve iletisi çöp kutusuna düşer. Kuralı daraltırsın: "bedava" ve "hemen tıkla" birlikte geçiyorsa spam. Bu sefer karşı taraf uyum sağlar ve "b3dava" yazar, "BEDAVA!!!" yazar, bir harfi Kiril alfabesinden alınmış "bedаva" yazar. Harfi harfine arama yapan kural üçünü de kaçırır. Her kaçamak için yeni bir kural eklersin. Sonra ünlem işaretlerini saymaya başlarsın, ama sevincini paylaşan bir arkadaşın da üç ünlem kullanır. Gönderen adresi tanıdık değilse şüphelen dersin, bu kez bankanın yeni bir adresten yolladığı gerçek uyarı da spam olur. Altı ay sonra elinde binlerce kural, birbirini iptal eden yüzlerce istisna ve her hafta yeniden yazılması gereken bir liste kalır.

Buradaki başarısızlık senin beceriksizliğin değil. "Spam" diye bir şeyin ne olduğunu biliyorsun ama tarifini yazamıyorsun. Tarifi belli bir işte böyle bir dert olmaz: faturaya KDV eklemek için kuralı bir kez yazarsın, her seferinde doğru sonucu verir. Zorluk, tarifin bulanıklaştığı ya da istisnalarla uzayıp gittiği işlerde başlar.

O işler için ikinci bir yol var. Kural yazmak yerine, spam olduğunu ve olmadığını bildiğin binlerce e-postayı verirsin; ayrımı sistem bu örneklerden çıkarır. Buna makine öğrenmesi (machine learning) denir.

Bu yol kuralı bilinen işlerde de kullanılır. Google'ın başlangıç dersi hava tahminini örnek verir. Yağmurun fiziği bellidir; zor olan, bütün atmosfer için çok sayıda akışkanlar dinamiği denklemini çözmektir. Makine öğrenmesi denklemleri çözmez, geçmiş yılların verisinde neyin ardından yağmur geldiğini arar. Avrupa'nın hava tahmin merkezi ECMWF, Şubat 2025'te öğrenen bir modeli fizik modelinin yanında düzenli kullanıma aldı. İki yol arasında bir takas var: fizik modeli *neden* yağdığını bilir, makine öğrenmesi modeli yalnızca genelde neyin neyi izlediğini bilir.

Bu seri ikinci yolu izliyor ve altında hep aynı fikir yatıyor: **öğrenen sistem, örneklerden ayarlanan bir fonksiyondur.** Burada fikri küçük bir örnekle kuruyoruz. İleride aynı kavramları matematiğiyle yeniden kuracak, alanın birincil çalışmalarını okuyup değerlendirmeyi, bir deneyi tasarlayıp ölçmeyi ve sonunda küçük bir dil modelini elle kurup eğitimin gerçek maliyetini hesaplamayı öğreneceğiz.

## İki ok, iki yön

François Chollet, *Deep Learning with Python* kitabının ilk bölümünde iki yolun farkını iki basit şemaya indirger. Klasik programlamada kuralları insan yazar, bilgisayar onları veriye uygular ve cevapları üretir: kurallar + veri → cevaplar. Makine öğrenmesinde insan veriyi cevaplarıyla birlikte verir, sistem kuralları bulur: veri + cevaplar → kurallar. Şekil 1'de "Kurallar" kutusunun yerine bak: üstte işe girenler arasında, altta işten çıkan şey.

![İki yarımlı akış şeması. Üstte klasik programlama: Kurallar ve Veri, Çalıştırma kutusuna girer, Cevaplar çıkar. Altta makine öğrenmesinin iki satırı var. Eğitim satırında Veri ve Cevaplar, Öğrenme kutusuna girer, Kurallar (model) çıkar. Kesikli bir ok bu modeli alttaki çıkarım satırına taşır; orada Yeni girdi modele girer, Tahmin çıkar. Kurallar kutusu üstte ve altta aynı renktedir: üstte girdi tarafında, altta çıktı tarafında durur.](assets/kural-vs-ogrenme.svg "Şekil 1 — İki ok: kural yazmak ve veriden öğrenmek")

İnsanların "spam" ya da "spam değil" diye işaretlediği 20.000 e-postan olduğunu ve tek bir kural yazmadığını düşün. Şeklin alt yarısındasın. E-postalar ile işaretler birlikte öğrenme adımına girer. Bu adımın çıktısı bir cevap değil, bir kuraldır, daha doğrusu kuralı taşıyan bir nesne; ona **model** denir. Cevaplar ancak ikinci adımda, model yeni bir e-postayla karşılaştığında üretilir.

Her örneğin doğru cevabının elde olduğu bu düzene denetimli öğrenme (supervised learning), o doğru cevaba da **etiket** (label) denir. Doğru cevabın baştan elde olmadığı öğrenme türleri de vardır; bu yazı denetimli olanla yetiniyor.

Bir sistemin gerçekten öğrenip öğrenmediği nasıl anlaşılır? Tom Mitchell 1997 tarihli ders kitabında bunu üç harfe bağlar: bir program, T türü işlerde, P ile ölçülen başarısını E deneyimiyle artırıyorsa E'den öğreniyordur. Spam filtresinde T iletiyi ayırmak, E insanların etiketlediği geçmiş e-postalar, P ise filtrenin daha önce görmediği iletilerin kaçını doğru ayırdığıdır. "Görmediği" koşulu önemli, çünkü etiketli iletileri olduğu gibi ezberleyen bir program da onlarda tam puan alır. T, P ve E söylenmemişse "bu sistem öğreniyor" sözü sınanamaz.

## "Tahmin" derken neyi kastediyoruz

Tahmin denince akla gelecek gelir: yarın yağmur yağacak mı, maçı kim kazanacak? Makine öğrenmesinde kelimenin anlamı daha geniştir. **Tahmin, modelin önüne konan girdi için verdiği çıktıdır.** Model, eldeki bilgiden bilinmeyeni kestirir: evin metrekaresinden fiyatını, e-postanın metninden spam olup olmadığını, yarım kalmış cümleden sıradaki kelimeyi. Bilinmeyen şey yarınki yağmur gibi gelecekte de olabilir, çoktan olup bitmiş de. Bir fotoğrafa bakıp "bu bir kedi" demek tahmindir; fotoğraf dün de çekilmiş olabilir, elli yıl önce de.

Model, eğitim sırasında cevabı bilinen örneklerde de tahmin yapar. Tahmini doğru cevapla karşılaştırılır, ayarı bu farka göre değişir. Ama cevabını zaten bildiğin sorular için modele ihtiyacın yoktur. Modelin asıl işi, görülmemiş bir girdiye çıktı üretmektir: eğitim örneklerine benzeyen ama aralarında bulunmayan bir e-postaya, bir eve, bir fotoğrafa. İyi olup olmadığı da orada anlaşılır.

## Model dediğimiz şey: düğmeli bir kutu

Üstünde ayar düğmeleri olan bir kutu düşün. Soldan bir girdi giriyor, sağdan bir çıktı çıkıyor. Çıktının ne olacağını, kutunun içindeki devreyle birlikte düğmelerin konumu belirliyor. Düğmeleri çevirdikçe aynı girdi farklı çıktılar verir. Bunu girişteki spam işinde, üç düğmeyle çalıştıralım.

Kutu her iletide üç ipucuna bakar: "bedava" geçiyor mu, "hemen tıkla" geçiyor mu, gönderen tanıdık mı? Cevap evetse ipucu 1, hayırsa 0 olur. Her ipucu kendi düğmesindeki sayıyla çarpılır, üç sonuç toplanır. Çıkan puan 0'dan büyükse kutu "spam" der. Elimizde etiketi bilinen dört ileti olsun. Tablonun son üç sütunu, aynı iletilerin üç ayrı düğme ayarında aldığı puanı gösteriyor.

| ileti | ipuçları | etiket | ayar (1, 0, 0) | ayar (1, 0, −2) | ayar (1, 2, −2) |
|---|---|---|---|---|---|
| İş arkadaşından: "Yarınki eğitim bedava mı?" | 1, 0, 1 | spam değil | 1, yanlış | −1 | −1 |
| Yabancıdan: "Bedava telefon kazandın, hemen tıkla" | 1, 1, 0 | spam | 1 | 1 | 3 |
| Yabancıdan: "Hesabın askıya alındı, hemen tıkla" | 0, 1, 0 | spam | 0, yanlış | 0, yanlış | 2 |
| İş arkadaşından: "Toplantı yarına kaldı" | 0, 0, 1 | spam değil | 0 | −2 | −2 |
| **Doğru cevap** | | | **4'te 2** | **4'te 3** | **4'te 4** |

İlk ayarda yalnız "bedava" düğmesi açık. Bu, girişte yazdığın ilk kuralın aynısıdır ve aynı yerde yanılır: iş arkadaşının puanı 1×1 + 0×0 + 1×0 = 1 çıkar, iletisi çöpe gider. Tanıdık gönderen düğmesini −2'ye çevirince puan 1 − 2 = −1'e iner ve ileti kurtulur. "Hemen tıkla" düğmesini 2'ye çevirince üçüncü ileti de yakalanır.

Öğrenilen kural artık okunacak bir cümle değil, üç sayıdır: 1, 2 ve −2. İpuçları birlikte tartılır; "bedava" 1 puan ekler, tanıdık bir gönderen onu dengeler. Elle yazarken bu istisna için ayrı bir kural gerekiyordu, burada bir düğmenin konumuna sığdı. İnsanın payı ise bitmedi. Üç ipucunu, çarpıp toplamayı ve 0 sınırını biz seçtik. Devreyi, yani fonksiyonun biçimini sen seçersin; düğmelerin konumunu örnekler belirler.

Kutunun matematikteki adı ayarlanabilir bir fonksiyondur: her girdiye bir çıktı verir, hangisini vereceğini düğmelerin konumu belirler. Düğmelerdeki sayıların adı parametredir; onları 2\. makalede ayrıntısıyla ele alacağız. Örneklerdeki doğru cevapları tutturan konumları arama işine **eğitim (training)**, ayarı bitmiş modeli yeni bir girdide çalıştırmaya **çıkarım (inference)** denir. Şekil 1'in alt yarısındaki iki satır bunlardır.

Çıkarım sırasında düğmeler kıpırdamaz. Karşı taraf hilesini değiştirirse kutu kendiliğinden düzelmez; yeni iletileri etiketler, düğmeleri yeniden ayarlarsın, gerekirse yeni bir ipucu eklersin. Kazancın, binlerce kuralı tek tek düzeltmekten kurtulmaktır.

Bizim kutuda her düğmenin anlamı belliydi ve üçünü elle çevirdik. Büyük modellerde düğme sayısı milyonları, milyarları bulur. Orada düğmeler elle çevrilmez, tek bir düğmenin "kediliği" ayarladığı da yoktur.

Düğmeleri makineye çevirten ilk programlardan biri dama oynuyordu. IBM'de çalışan Arthur Samuel'in öğrenen programı 1955'te tamamlandı, 1956'da televizyonda gösterildi, makalesi 1959'da yayımlandı. Samuel, bir konumun iyi olup olmadığını gösterebilecek 38 ölçüt listelemişti; taşların hareket serbestliği bunlardan biriydi. Program aynı anda 16 ölçüt kullanıyor, her birinin ağırlığını, yani düğmesinin konumunu kendisi buluyordu. Etiket koyan bir insan da yoktu: program bir konuma verdiği puanı, birkaç hamle ilerisini hesaplayınca bulduğu puana yaklaştırıyordu. Mitchell'in harfleriyle T dama oynamak, P kazanılan oyunların oranı, E kendi kendine oynanan oyunlardır. Makaleye göre sekiz-on saatlik makine oyun süresi, programın kendisini yazan kişiden daha iyi oynamasına yetiyordu.

"Makine öğrenmesi" adını da Samuel'in bu çalışması koydu. Ona sık sık atfedilen "bilgisayarlara açıkça programlanmadan öğrenme yeteneği kazandıran çalışma alanı" cümlesi ise, iki metni tarayan hakemsiz bir incelemeye göre 1959 tarihli makalede de 1967'deki devamında da geçmiyor. Makalede yazan şey daha yalın: bilgisayarları deneyimden öğrenecek biçimde programlamak, ayrıntılı programlama çabasının büyük bölümünü sonunda gereksiz kılmalı.

Dört örneğin dördünü bilmek kutunun iyi olduğunu göstermez. Google'ın dersindeki benzetmeyle, model eski sınav sorularıyla çalışan bir öğrenciye benzer. Öğrenci geçmiş yılların sorularını ve cevaplarını çalışır, ama gireceği sınavda o sorular çıkmayacaktır. Çalışmanın bütün amacı, hiç görmediği sorulara cevap verebilmektir. Eski sorular eğitim verisi, gerçek sınav görülmemiş girdi, alınan not da Mitchell'in P'sidir. Benzetme bir yerde biter: öğrenci bir cevabın *neden* doğru olduğunu da çalışabilir, model yalnız örüntü ile cevap arasındaki ilişkiyi düğmelerine işler. Cevap anahtarını ezberleyip sınavda çuvallayan öğrenci ise, 2\. makalede adını koyacağımız bir hastalığın tam karşılığıdır.

## Aynı çerçeve, çok farklı çıktılar

Girdiyi çıktıya bağlayan ayarlanabilir fonksiyon, birbirine hiç benzemeyen işleri aynı kalıba sokar. Çıktı sonlu bir etiket kümesinden seçiliyorsa buna sınıflandırma (classification) denir: e-posta → {spam, spam değil}; fotoğraf → {kedi, köpek, kuş, …}; röntgen filmi → {bulgu var, bulgu yok}. Çıktı bir sayıysa buna regresyon (regression) denir: ev özellikleri → fiyat; hasta verileri → risk puanı. Burada cevap bir listeden seçilmez, bir ölçeğin üstünde bir yere konur.

Çıktı, bir metnin sıradaki parçası da olabilir. "Bugün hava çok ___" cümlesinin devamını tahmin etmek bir sınıflandırma problemidir; etiket kümesi, modelin dağarcığındaki sonlu sayıda metin parçasıdır. Parça her zaman tam bir kelime değildir, kelimenin bir bölümü de olabilir; nasıl belirlendiğini 4\. makalede göreceğiz. Bu işte etiketi insanın koyması gerekmez, çünkü yazılmış bir metinde sıradaki parça zaten bellidir. Tahmini cümleye ekler, uzayan cümleyi yeniden girdi olarak verirsen, sistem yazmaya başlar. ChatGPT gibi sistemlerin ilk ve en büyük eğitim aşamasının hedefi budur: sıradaki parçayı tahmin etmek. Ham bir tahminciyi yardımcı bir asistana çeviren ek aşamalar 11\. makalenin konusu.

Bu fikir yeni değil. Claude Shannon, 1951'de yayımlanan çalışmasında İngilizcenin ne kadar öngörülebilir olduğunu ölçmek için insanlara bu oyunu oynattı: önündeki metne bak, bir sonraki harfi tahmin et. Hedefin büyük ölçekte ne ürettiğini ise Tom Brown ve arkadaşlarının 2020'de yayımladığı GPT-3 çalışması gösterdi. 175 milyar düğmeli model, önüne verilen metne birkaç çözülmüş örnek yazıldığında, o iş için ayrıca eğitilmeden çeviri yapabiliyor, soru cevaplayabiliyor, küçük sayıları toplayabiliyordu; sayılar uzayınca yanılıyordu. Sıradaki parçayı tahmin etmenin bu becerileri nasıl doğurduğunu 5\. makalede kuracağız.

## Kim kimin içinde

Yapay zekâ (artificial intelligence, AI), makine öğrenmesi ve derin öğrenme (deep learning) günlük dilde birbirinin yerine kullanılıyor. Oysa her biri bir öncekinin içindedir. İlk halkaları ayıran soru şudur: neyi insan veriyor, neyi sistem örneklerden buluyor? Şekil 2, Ian Goodfellow, Yoshua Bengio ve Aaron Courville'in 2016 tarihli *Deep Learning* kitabındaki halkaların uyarlaması. En içteki halkayı biz ekledik.

![İç içe geçmiş beş halka, dıştan içe. Yapay zekâ: örneği, kurallarını insanın yazdığı satranç programı. Makine öğrenmesi: örneği, üç düğmeli spam kutusu. Temsil öğrenimi: ipuçlarını da örneklerden bulur. Derin öğrenme: ipuçlarını katman katman kurar. Büyük dil modelleri: sıradaki metin parçasını tahmin eder. Her halka bir öncekinin alt kümesidir.](assets/ai-ml-dl-llm.svg "Şekil 2 — Yapay zekâdan büyük dil modellerine iç içe halkalar")

En dıştaki halka **yapay zekâdır**: makinelerin, insanda zekâ saydığımız işleri yapmasını hedefleyen bütün çalışmalar. **Her yapay zekâ makine öğrenmesi değildir.** Bütün hamleleri insanların yazdığı kurallara ve aramaya dayanan bir satranç programı bu halkanın içindedir, ikincinin dışındadır. Ölçüt performansı değil, kuralların nereden geldiğidir. Cyc projesi bu yolu dünya bilgisinin bütününe uygulamayı denedi: bir ekip, bildiğimiz sıradan şeyleri biçimsel bir dille tek tek yazdı. *Deep Learning* kitabı, insanların dünyayı doğru tarif edecek kadar karmaşık kurallar bulmakta zorlandığını aktarır. Girişteki spam listesi aynı zorluğun küçüğüydü.

İkinci halka **makine öğrenmesidir** ve üç düğmeli kutumuz buradadır: hangi ipuçlarına bakılacağını biz seçtik, düğmeleri örnekler ayarladı. Bu seçimin bir bedeli var. "B3dava telefon kazandın" iletisi yabancı birinden gelirse üç ipucu da 0 olur; düğmeleri nasıl çevirirsen çevir puan 0 kalır ve ileti geçer. Onu yakalamak için yeni bir ayar yetmez, yeni bir ipucu gerekir.

Üçüncü halkadaki **temsil öğrenimi (representation learning)**, ipuçlarını da örneklerden bulan yaklaşımdır. "Temsil", bir iletinin ya da fotoğrafın modele hangi ipuçlarıyla anlatıldığıdır. Onun içindeki **derin öğrenme** bunu üst üste binen katmanlarla yapar: bir katmanın bulduğu basit ipuçlarından sonraki katman daha karmaşık olanları kurar. "Derin" kelimesi burada çok katmanlı demektir. Yann LeCun, Yoshua Bengio ve Geoffrey Hinton 2015'te *Nature*'da yayımladıkları derlemede, konuşma ve görüntü tanımadaki sıçramayı bu yönteme bağlar. Katmanların ipuçlarını nasıl kurduğunu 3\. makalede göreceğiz.

En içteki halka **büyük dil modelleridir (large language model)**: sıradaki metin parçasını tahmin etmeyi, milyarlarca düğmeyle ve dev bir metin yığınından öğrenen derin öğrenme modelleri.

## Fikrin kısa tarihi

Kuralı yazmak yerine makineyi eğitme fikri, "yapay zekâ" adından eskidir. Alan Turing 1950'de *Mind* dergisinde yayımladığı makalede "makineler düşünebilir mi?" sorusunu cevaplanamayacak kadar bulanık buldu ve yerine davranışa dayalı bir sınama koydu. Taklit oyunu denen bu sınamada sorgucu, yazışarak konuştuğu iki taraftan hangisinin makine olduğunu bulmaya çalışır; makine de insan sanılmaya. Makalenin daha az bilinen son bölümü bu yazının fikrini taşır: Turing, yetişkin bir zihni programlamak yerine basit bir "çocuk-makine" yapıp onu eğitmeyi öneriyordu.

Alanın adı beş yıl sonra geldi. John McCarthy, Marvin Minsky, Nathaniel Rochester ve Claude Shannon, 31 Ağustos 1955 tarihli bir metinle, 1956 yazında Dartmouth College'da iki ay sürecek on kişilik bir çalışma önerdiler. Metin şu varsayımla yola çıkıyordu: öğrenmenin her yönü ve zekânın her özelliği, ilke olarak bir makinenin benzetebileceği kadar kesin biçimde tarif edilebilir. Bu varsayım yetmiş yılı aşkın süredir kanıtlanmadı. Spam'i tarif etmeye çalışırken çarptığın duvar, onun neden zor olduğunu gösteriyor.

Beklentiler de çoğu zaman gerçeğin önünden gitti. Turing 1950'de, elli yıl kadar sonra, yani 2000'e gelindiğinde, ortalama bir sorgucunun beş dakikalık sorgudan sonra doğru teşhis şansının yüzde 70'i geçmeyeceğini öngörmüştü. *Stanford Felsefe Ansiklopedisi*'ne göre yorumcuların çoğu bu öngörüyü tutmamış sayıyor.

İlginin düştüğü, paranın kesildiği dönemlere yapay zekâ kışı deniyor. Stanford'un AI100 raporu 1980'lerin ortasındaki kışın nedenleri arasında, kesin doğru/yanlış mantığına fazla yaslanıp belirsizliği hesaba katmamayı ve sistemlerin gerçek dünyanın verisinden kopuk kalmasını sayar. Spam listesinin derdi de buydu. Alan sonunda Turing'in önerdiği yola, kuralı yazmak yerine eğitmeye ağırlık verdi; 2015'teki *Nature* derlemesinin anlattığı sıçrama bu yoldan, çok katmanlı ağlarla geldi.

## Öğrenilen şey bir kuraldır, gerçeğin kendisi değil

Kutu her girdiye bir çıktı verir, daha önce benzerini görmediği bir girdiye bile. "B3dava telefon kazandın"a 0 puan verip geçirirken seni uyarmaz; sonuç, temiz bir iletininkinden farksızdır. Model, yeni girdi eğitim örneklerine benzediği ölçüde işe yarar. Google'ın dersindeki örnekte elde yüz yıllık hava verisi vardır ama hepsi temmuz ayındandır; bu veriyle ocak yağmuru kötü tahmin edilir. Örneklerin çok olması yetmez, modeli kullanacağın durumları kapsamaları gerekir. Etiketleri de doğru olmalıdır, çünkü kutu yanlış etiketi de aynı sadakatle tutturmaya çalışır.

Örnekler doğru ve yerinde olsa bile kuralı tek başlarına belirlemez. Kutunun tanıdık gönderen düğmesini −2 yerine −4'e çevir. (1, 2, −4) ayarı da dört iletinin dördünü biliyor. Şimdi tanıdığın birinin adresinden "bedava kupon, hemen tıkla" gelsin; üç ipucu da 1 olur. İlk ayar 1 + 2 − 2 = 1 bulup spam der, ikincisi 1 + 2 − 4 = −1 bulup iletiyi geçirir. Belki tanıdığının hesabı çalınmıştır, belki gerçekten kupon yolluyordur. Hangi ayarın haklı olduğunu elindeki dört örnek söylemez.

Bu boşluğu bir varsayım doldurur: hangi ipuçlarına baktığın, onları nasıl topladığın, tanıdık bir gönderene ne kadar güvendiğin. David Wolpert 1996'da bunun genel olduğunu gösterdi. Kabaca söylersek, akla gelebilecek bütün kuralları eşit sayıp eğitimde görülmemiş girdilerdeki hataya bakarsan, hiçbir öğrenme yöntemi ötekinden üstün çıkmaz. Öğrenme gerçek hayatta işe yarıyorsa, yöntemin varsayımı dünyaya uyduğu içindir.

Bir işteki başarı başka bir işe taşınmak zorunda da değildir. Stanford HAI'nin 2026 tarihli AI Index raporuna göre (kurumsal bir rapor, hakemli değil) bir model 2025'te matematik olimpiyatında altın madalya düzeyine çıktı. Aynı raporda analog saat okuma sınavının Mart 2026'daki birincisi, ki o başka bir modeldi, saatlerin yalnız yüzde 50,6'sını doğru okuyor; insanlarda bu oran yüzde 90,1. Sınavın sıralamasında Aralık 2026 itibarıyla en iyi model yüzde 87,8'de. İnsana kolay gelen iş modele zor gelebilir ve bu zayıf noktalar zamanla yer değiştirir. Bu yüzden bir başarı haberinden, haberin sınamadığı bir iş için sonuç çıkarma.

Son sınır açık bir soru. Modelin yaptığı işin tahmin olması, buna *anlama* denip denemeyeceğini çözmez. Emily Bender ve Alexander Koller'in 2020'de ACL konferansında ödül alan bildirisi, yalnızca dilin biçimiyle eğitilmiş bir sistemin ilke olarak anlamı öğrenemeyeceğini savunur. Melanie Mitchell ve David Krakauer'in 2023'te *PNAS*'ta yayımladığı derleme bu görüşü, büyük modellerin anlamın önemli yönlerini yakaladığını düşünenlerinkiyle yan yana koyar ve tartışmanın sürdüğünü anlatır. Bu makalenin tutumu şudur: *mekanik olarak* bu sistemler tahmin üretir; bunun anlama sayılıp sayılmayacağı açık bir sorudur. Sorunun ölçülebilir bir hâline 110\. makalede döneceğiz.

### Sırada ne var

Üç düğmeyi tabloya bakarak, elle çevirdik. Milyonlarca düğmeyi hangi yöne, ne kadar çevireceğini makine nereden biliyor?

## Kaynakça

- Google for Developers. *Introduction to Machine Learning — What is Machine Learning?*. Google. [Bağlantı](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml)
- ECMWF (2025). *ECMWF's AI forecasts become operational*. 25 Şubat 2025. [Bağlantı](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational)
- Chollet, F. & Watson, M. *Deep Learning with Python*, 3. baskı, 1. bölüm. Manning. [Bağlantı](https://deeplearningwithpython.io/chapters/chapter01_what-is-deep-learning/)
- Mitchell, T. M. (1997). *Machine Learning*. McGraw Hill. [Bağlantı](http://www.cs.cmu.edu/~tom/mlbook.html)
- Samuel, A. L. (1959). *Some Studies in Machine Learning Using the Game of Checkers*. IBM Journal of Research and Development, 3(3), s. 210–229. [Bağlantı](https://doi.org/10.1147/rd.33.0210)
- "Source of Arthur Samuel's definition of machine learning" (2019). Data Science Stack Exchange'de 2018'de sorulan bir soru ve 2019'da kabul edilen cevabı (hakemli değil). [Bağlantı](https://datascience.stackexchange.com/questions/37078/source-of-arthur-samuels-definition-of-machine-learning)
- Shannon, C. E. (1951). *Prediction and Entropy of Printed English*. Bell System Technical Journal. [Bağlantı](https://www.princeton.edu/~wbialek/rome/refs/shannon_51.pdf)
- Brown, T. B., Mann, B., Ryder, N., Subbiah, M., Kaplan, J., Dhariwal, P. ve ark. (2020). *Language Models are Few-Shot Learners*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html)
- Goodfellow, I., Bengio, Y. & Courville, A. (2016). *Deep Learning*, 1. bölüm. MIT Press. [Bağlantı](https://www.deeplearningbook.org/contents/intro.html)
- LeCun, Y., Bengio, Y. & Hinton, G. (2015). *Deep Learning*. Nature. [Bağlantı](https://www.nature.com/articles/nature14539)
- Turing, A. M. (1950). *Computing Machinery and Intelligence*. Mind, 59(236), s. 433–460. [Bağlantı](https://courses.cs.umbc.edu/471/papers/turing.pdf)
- McCarthy, J., Minsky, M. L., Rochester, N. & Shannon, C. E. (1955). *A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence*. [Bağlantı](http://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html)
- Stanford Encyclopedia of Philosophy. *The Turing Test*. Stanford University. [Bağlantı](https://plato.stanford.edu/entries/turing-test/)
- Stanford AI100 (2016). *Artificial Intelligence and Life in 2030*, Ek I: A Short History of AI. Stanford University. [Bağlantı](https://ai100.stanford.edu/reports/2016-report/appendix-i-short-history-ai)
- Google for Developers. *Introduction to Machine Learning — Supervised Learning*. Google. [Bağlantı](https://developers.google.com/machine-learning/intro-to-ml/supervised)
- Wolpert, D. H. (1996). *The Lack of A Priori Distinctions Between Learning Algorithms*. Neural Computation. [Bağlantı](https://direct.mit.edu/neco/article/8/7/1341/6016/)
- Stanford HAI (2026). *The 2026 AI Index Report*. Stanford University. [Bağlantı](https://hai.stanford.edu/ai-index/2026-ai-index-report)
- ClockBench. *Leaderboard*. Aralık 2026'da bakıldı. [Bağlantı](https://clockbench.ai/)
- Bender, E. M. & Koller, A. (2020). *Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data*. ACL. [Bağlantı](https://aclanthology.org/2020.acl-main.463/)
- Mitchell, M. & Krakauer, D. C. (2023). *The Debate Over Understanding in AI's Large Language Models*. PNAS. [Bağlantı](https://doi.org/10.1073/pnas.2215907120)
