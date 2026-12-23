---
article_id: article_23ea987c-09e7-424a-bab6-2ad1dcb328b6
title: "Eğitim Verisi: Toplama, Temizlik, Karışım ve Tekrar"
slug: egitim-verisi-toplama-temizlik-karisim-ve-tekrar
category: models-and-training
level: intermediate
reading_order: 14
summary: "Bir eğitim derlemine neyin gireceğine ve aynı metnin kaç kez okunacağına hangi ölçüyle karar verilir? Filtre, tekilleştirme, karışım ve tekrar kararlarının neyi atıp neyi çoğalttığını, ölçümleriyle birlikte izler."
tags:
  - egitim-verisi
  - veri-temizligi
  - tekillestirme
  - sentetik-veri
  - model-cokusu
content_hash: sha256:a477988dceb67f2d3f34f863fa9f7716594e713f2399eeafb242a7a8828514f6
classification_version: 1
classification_batch: 2
revised_at: "2026-12-23"
revision_note: "Üç yanlış düzeldi: DoReMi kaybın yüksekliğine değil referansa göre fazlasına bakar; tekilleştirme sayfayı silmez, ağırlığını düşürür; aşırı tekrarda kayıp geri yükselir."
---
## Üç makale, tek darboğaz

Web'in aynı 96 taramasından 4 trilyon token'lık bir derlem de çıkar, 20 trilyon token'lık bir derlem de. Farkı tek bir seçim yaratır: kopyaları nerede aradığın. Üstelik ikisinden eşit miktarda metin alıp birer model eğitirsen aynı sonuca varmazsın.

Ham web'den metin çıkarıldıktan sonra böyle dört karar kalır: neyi atacaksın, kopyalardan kaçını tutacaksın, hangi kaynağa ne kadar yer vereceksin ve eldekini kaç kez okutacaksın? Dördü de hangi metnin kaç kez okunacağını ayarlar. 11\., 12\. ve 13\. makalelerin üçü de aynı darboğaza, veriye çıkmıştı: modelin neye dönüştüğünü, ona ne okutulduğu belirliyordu. Bir kuralın makul görünmesi iyi seçtiğini göstermez; bunu attığı metin ve aynı bütçeyle eğitilen modeller gösterir.

## Filtre nötr değildir

8\. makalede T5 ekibinin C4 için yazdığı kuralları görmüştük. Biri, müstehcen ya da saldırgan sayılan sözcüklerden oluşan hazır bir listeyi kullanıyor ve listeden tek bir sözcük geçen sayfayı bütünüyle atıyordu. Sayfanın ne anlattığı sorulmadığı için cinsel sağlığı anlatan bir tıp sayfası da böyle gider. Bu tür listelere engel listesi (blocklist) denir. Jesse Dodge ve arkadaşları EMNLP 2021'de yayımlanan çalışmalarında bu kuralın ne attığını ölçtü: listeyle ve listesiz kurulan iki derlemin farkına baktılar.

Liste aslında bir arama motoru otomatik tamamlamada uygunsuz sözcük önermesin diye yazılmıştı. Ekip, attığı belgelerden 100.000'ini konularına göre 50 kümeye ayırdı. Büyük ölçüde cinsel içerikli olan yalnız 16 küme çıktı; bunlar belgelerin yüzde 31'iydi. Kalanların arasında bilim, tıp, sağlık, hukuk ve siyaset metinleri vardı.

Bir topluluğun kendi içinde hakaret saymadığı bir sözcük, listeyi yazan için hakaret olabilir. Bu yüzden ekip atılanları lehçelere göre de saydı. Sayfayı kimin yazdığı bilinmediği için lehçeyi, tweet'lerle kurulmuş bir sınıflandırıcı tahmin etti; oranları kesin bir sayım gibi okuma.

| Metnin lehçesi (sınıflandırıcıya göre) | Engel listesinin çıkardığı belge oranı |
|---|---|
| Afrikalı Amerikalı İngilizcesi | %42 |
| Hispaniklerde yaygın İngilizce | %32 |
| Beyazlarda yaygın İngilizce | %6,2 |
| Diğer İngilizce | %7,2 |

![Dört yatay çubuk, engel listesinin her lehçedeki belgelerin yüzde kaçını attığını gösterir: Afrikalı Amerikalı İngilizcesinde 42, Hispaniklerde yaygın İngilizcede 32, beyazlarda yaygın İngilizcede 6,2, diğer İngilizcede 7,2. Altta lehçenin bir sınıflandırıcının tahmini olduğu ve kural setinde hiçbir lehçenin adının geçmediği yazar.](assets/filtre-kimin-metnini-atiyor.svg "Şekil 1 — Aynı engel listesi, çok farklı sonuçlar")

Şekil 1'de ilk çubukla üçüncü çubuk arasında yaklaşık yedi kat fark var. Kimse "şu lehçeyi at" diye kural yazmadı; kelime listesi yazıldı ve kelimelerin farklı topluluklarda farklı sıklıkta ve farklı anlamlarda kullanılması sonucu belirledi. Her filtre bir kalite tanımıdır ve o tanımı birileri yazar. Tanımın kime ne yaptığını kuralı okuyarak göremezsin, attığı metne bakman gerekir. Bedelini de model öder: derlemde az gördüğü bir dili daha az tanır.

Tamamlanmış C4'te belgelerin yalnız yüzde 0,07'si Afrikalı Amerikalı İngilizcesi sayılıyor, ama bunun asıl nedeni liste değil. Liste 395 milyon belgeyi 365 milyona indirmişti. 365 milyonun yüzde 0,07'si yaklaşık 255.000 belge eder; bu, atılmadan önceki belgelerin yüzde 58'iyse başta yaklaşık 440.000 belge vardı, yani 395 milyonun yüzde 0,11'i. Çalışmanın sayılarıyla yaptığımız bu hesaba göre pay, daha liste çalışmadan binde bir dolayındaydı. Onu önceki adımlar belirledi: hangi sitelerin tarandığı, hangi metnin İngilizce sayıldığı.

Aynı çalışma derlemde kalan metne de baktı. En çok token veren kaynakların arasında patent siteleri ve resmî kurum sayfaları vardı; içeride makine çevirisi çıktıları da bulundu. Değerlendirme kümelerinin test örnekleri de derleme sızmıştı: büyük harf ve noktalama farkı sayılmazsa bir özetleme kümesinin (XSum) hedef özetlerinin yüzde 15,49'u, bir başkasının (TIFU) kısa özetlerinin yüzde 24,88'i C4'ün içinde birebir geçiyordu. Sınavın cevabının eğitim derlemine karışmasına kirlilik (contamination) denir. Kirlilik, bir değerlendirme sorunu olmadan önce bir **veri** sorunudur.

## Kaliteyi bir modele sordurmak

Elle yazılmış kural sözcüğe ve noktalamaya bakar; sayfanın bir şey öğretip öğretmediğini göremez. FineWeb ekibi bunu bir modele sordu ve 15 trilyon token'lık FineWeb'den, FineWeb-Edu adını verdiği eğitici alt kümeyi ayırdı.

Önce Llama 3'ün talimat ince ayarından geçmiş 70 milyar parametreli sürümüne 460.000 web sayfası verildi ve her birine 0 ile 5 arasında bir eğitim değeri puanı istendi. Sonra bu puanlarla, bütün derlemi taramaya yetecek kadar ucuz bir puanlayıcı eğitildi: hazır bir model bütün sayfayı tek bir vektöre, yani 4\. makaledeki token vektörlerinin sayfa boyundaki karşılığına çeviriyor, üstündeki tek katman da bu vektörden puan çıkarıyor. Puanlayıcı 15 trilyon token'ı 6.000 H100 saatinde taradı ve puanı 3'ün altında kalan her şey atıldı.

Geriye 1,3 trilyon token kaldı. Oran 1,3 ÷ 15 = 0,087; derlemin yüzde doksan birden fazlası atıldı. Aynı boyda iki model aynı miktarda veriyle eğitilince FineWeb-Edu'yla eğitilen, FineWeb'le eğitilene göre belirgin biçimde öne geçti: MMLU adlı çok konulu bilgi sınavında doğruluk yüzde 33'ten 37'ye, ARC adlı fen sorusu kümesinde yüzde 46'dan 57'ye çıktı.

Eşiğin 3 olması da bir tercih. Ekip farklı eşikleri denedi ve 3'ü, bilgi sınavlarındaki kazançla başka türden sınavların sonucu arasında en iyi dengeyi verdiği için seçti. Elemenin götürdüğü de ölçüldü. FineWeb-Edu ile eğitilen model Wikipedia'da, akademik metinde ve kodda daha düşük perplexity veriyor, yani bu metinlere daha az şaşırıyor. Genel web metninde, Reddit'te ve Twitter'daki Afrikalı Amerikalı İngilizcesinde ise FineWeb'le eğitilen model daha iyi. Eğitici metin arayan puanlayıcı ansiklopedi dilini tutmuş, konuşma dilini elemiş; engel listesinin sert davrandığı lehçe burada da geride kalmış.

Bir sonraki modelin ne öğreneceğine, bir önceki model karar veriyor. Yöntem işe yarıyor, ama 13\. makaledeki uyarı burada aynen geçerli: puanlayan bir vekildir. Vekilin "eğitici" saydığı şey, onu yönlendiren talimatın ve o talimatı yazan ekibin tanımıdır. Bu ekip ilkokul ve ortaokul düzeyinde eğitici içerik istemişti. Kaliteyi modele sormak tanımı ortadan kaldırmaz, bir listeden bir talimata taşır.

## Tekilleştirmenin ters yüzü

Katherine Lee ve arkadaşlarının ACL 2022 çalışmasında C4'ün içinde 61 kelimelik tek bir cümle altmış binden fazla kez geçiyordu ve tekilleştirilmemiş veriyle eğitilen modeller eğitim metnini birebir üretmeye çok daha yatkındı. Tekilleştirme (deduplication) bunu önler: birbirinin kopyası ya da neredeyse kopyası olan belgeleri bir kümede toplar ve kümeden tek belge bırakır. Hangisinin kalacağı kurala bağlıdır; ilk gelen ya da rastgele biri olabilir.

Kopyaların nerede arandığı sonucu değiştirir. FineWeb'in kaynağı, web'in farklı tarihlerde alınmış 96 anlık görüntüsüydü. Ekip kopyaları 96 görüntünün tamamı arasında arayınca elde 4 trilyon token kaldı. Her görüntüyü yalnız kendi içinde tekilleştirince 20 trilyon kaldı; sonraki filtreler bunu 15 trilyona indirecekti. Sonra iki yöntemi eşit miktarda veriyle, 350'şer milyar token'lık rastgele örneklerle sınadılar. Küresel tekilleştirmenin modeli, hiç tekilleştirilmemiş veriyle eğitilene göre neredeyse hiç iyileşmedi; görüntü başına tekilleştirmeninki belirgin biçimde iyileşti. İki model de aynı miktarda veri okuduğuna göre fark, verinin çokluğundan gelmiyor. Bileşimi değişmişti.

Nasıl değiştiğini küçük sayılarla kuralım. Yirmi görüntün olsun. Yüz sayfa hepsinde duruyor; her görüntüde ayrıca yalnız o gün bulunan yüz sayfa var. Kopyaları her görüntünün kendi içinde ararsan görüntüler arasındaki tekrarlar kalır: 20 × 100 = 2.000 kalıcı sayfa kopyası ve 20 × 100 = 2.000 geçici sayfa. Derlemin yarısı kalıcı sayfalardan oluşur. Şekil 2'nin sağ kolu budur. Sol koldaki gibi kopyaları yirmi görüntünün tamamında ararsan kalıcı sayfaların her biri bir kez kalır: 100 kalıcı, 2.000 geçici sayfa. Kalıcıların payı 100 ÷ 2.100 = yüzde 4,8'e iner. Hiçbir sayfa yok olmadı, ama kalıcı olanların ağırlığı yirmide birine düştü ve derleme yalnızca bir kez görünmüş sayfalar egemen oldu.

![Aynı havuzdan, 96 anlık görüntüden, iki kol ayrılır. Solda küresel tekilleştirme: kopyalar 96 görüntünün tamamı arasında aranır, 4 trilyon token kalır, 350 milyar token'lık örnekle eğitilen modelde neredeyse hiç kazanç yoktur. Sağda görüntü başına tekilleştirme: kopyalar her görüntünün kendi içinde aranır, 20 trilyon token kalır, aynı miktarda örnekle belirgin kazanç vardır. Altta algoritmanın iki kolda da aynı olduğu, yalnız kopyaların arandığı kapsamın değiştiği yazar.](assets/tekillestirmenin-iki-kolu.svg "Şekil 2 — Aynı işlem, iki farklı kapsam")

Ağırlığı düşen sayfalar gerçekten daha mı iyiydi? Ekip bunu 2013 sonundan kalma tek bir görüntüde sınadı. Küresel tekilleştirme en yeni görüntüden eskiye doğru yürüdüğü için o eski görüntüde duran sayfaların yaklaşık yüzde 90'ı, kopyaları yeni görüntülerde tutulduğundan silinmişti. Ekip silinenle kalanı ayrı ayrı alıp iki model eğitti. **Hayatta kalan yüzde 10 ile eğitilen model, atılan yüzde 90 ile eğitilenden daha kötü çıktı.** Elle bakınca kalanlarda daha çok reklam, anlamsız anahtar kelime listesi ve bozuk biçimlendirilmiş metin görüldü.

Ölçülen bu. Nedeni için ekibin bir tahmini var: asıl kazanç, yüz binlerce belgelik dev kopya kümelerini kaldırmaktan geliyor; görüntü sayısını, yani yaklaşık yüzü geçmeyen küçük kümeleri de eritmek ise zarar verebilir. Bize göre en makul okuma, yıllar boyunca her taramada bulunan bir sayfanın ayakta kalmış gerçek bir içerik olma olasılığının daha yüksek olduğudur.

Demek ki doğru soru "tekilleştirsem mi" değil, "hangi pencerede tekilleştireyim".

## Karışım: hangi kaynaktan ne kadar

Elde artık birden çok kaynak var: web metni, kitaplar, ansiklopedi, kod, akademik makale. Eğitim akışının yüzde kaçının hangisinden geleceği, yani veri karışımı, seçilen bir ayardır. 8\. makaledeki GPT-3 örneğinde Wikipedia üç kez baştan sona okunurken Common Crawl'ın yarısı bile okunmamıştı. Bu ağırlıklar elle verilmişti ve derlem boyuyla orantılı olmamaları bilinçli bir tercihti. Tercihin doğru olup olmadığını görmek ise pahalıdır: her farklı karışım ayrı bir eğitim koşusu ister.

Sang Michael Xie ve arkadaşlarının NeurIPS 2023'te yayımlanan DoReMi çalışması ağırlıkları küçük modellerle bulur. İlk akla gelen kural, kaybı en yüksek kalan kaynağa daha çok yer vermektir; model orada zorlanıyor demektir. Bu kural gürültüye kanar. Rastgele karakterlerden oluşan bir kaynağın kaybı da hep yüksek kalır, çünkü sıradaki karakteri hiçbir model tahmin edemez. Bütçe, öğrenilecek bir şeyin olmadığı kaynağa akar.

DoReMi gürültüyü ayırmak için iki küçük model kullanır. Önce elde bulunan karışımla bir referans model eğitilir. Sonra aynı boyda bir vekil model eğitilirken her kaynakta onun kaybı referansınkiyle karşılaştırılır ve ağırlık, vekilin referansın en çok gerisinde kaldığı kaynağa kayar. Büyük fark, o kaynağın öğrenilebildiğini (referans başardı) ama henüz öğrenilmediğini (vekil başaramadı) söyler. Gürültüde iki kayıp da yüksektir, fark küçük kalır. Çok kolay kaynakta ikisi de düşüktür, fark yine küçüktür. Yazarlar yalnız yüksek kayba bakan kuralı da denedi: 22 kaynaklı derlemde, hiçbir kaynakta başlangıçtaki karışımı geçemedi. Farka bakan kural 22'sinde de geçti.

280 milyon parametreli modellerle çıkarılan ağırlıklar, otuz kat büyük 8 milyar parametreli bir modelin eğitiminde kullanıldı. Çoğu bilgi sorusu olan beş görevde ortalama doğruluk 6,5 puan arttı; model, eski karışımla eğitilenin doğruluğuna 2,6 kat daha az adımda ulaştı.

## Aynı veriyi kaç kez okumalı?

Eğitim bütçen 178 milyar token okumaya yetiyor, elinde ise 44 milyar token'lık bir derlem var. Derlemi dört kez okutmak, dört kat büyük bir derlemi bir kez okutmanın yerini ne kadar tutar?

Niklas Muennighoff ve arkadaşlarının NeurIPS 2023'te yayımlanan çalışması bunu ölçtü. 8,7 milyar parametreli modelde, 44 milyar token'ı dört epok, yani baştan sona dört kez okumanın doğrulama kaybı 178 milyar taze token'ı bir kez okumanınkinden yalnız yüzde 0,5 yüksek çıktı. Dört epoka kadar tekrarın farkına "ihmal edilebilir" demelerinin dayanağı bu. Çalışmanın bütünü dört yüzden fazla eğitim koşusuna dayanıyor.

Fark neden bu kadar küçük? İki soruyu ayır: tekrarlanan bir token **o an** ne kadar öğretiyor ve bütün okumalar **toplamda** kaç taze epok ediyor? Yazarlar ölçümlerine, tek sabiti yaklaşık 15,4 olan bir formül uydurdu. Bir token'ın değeri her tekrarda aynı oranda azalır ve taze token'ın e^(−tekrar ÷ 15,4) katına iner. Bu değerler baştan sona birikince toplam şöyle olur:

toplam taze epok = 1 + 15,4 × (1 − e^(−tekrar ÷ 15,4))

Dört epok üç tekrar demektir. 3 ÷ 15,4 = 0,195 ve e^(−0,195) = 0,823. Dördüncü epokta okunan token hâlâ taze bir token'ın 0,82'si değerinde. Toplam da 1 + 15,4 × 0,177 = 3,7 taze epok. Buradaki sayılar, çalışmanın sabitiyle yaptığımız kendi hesabımız.

3,7 epok, dört taze epoktan yüzde 7 eksik veri demek. Kayıp bundan çok daha az etkilenir, çünkü veri miktarına küçük bir üsle bağlıdır. 9\. makaledeki kayıp formülünde verinin üssü 0,28'di: veri yüzde 7 azalınca verinin payına düşen kayıp yüzde 2, toplam kayıp ise bu model ve veri boyunda yalnız yüzde 0,3 büyür. Bu da bizim hesabımız ve ölçülen yüzde 0,5 ile aynı mertebede.

Tekrar sürdükçe iki sayı birbirinden uzaklaşır. On altıncı epokta toplam 10,6'ya çıkmıştır, ama o an okunan token artık 0,38 değerindedir. Yazarlar da anlamlı kazancın kabaca burada bittiğini yazıyor. Kırkıncı epokta tek bir okumanın değeri 0,08'dir. Toplamın bir tavanı da var: tekrar ne kadar uzarsa uzasın e'li terim sıfıra gider ve derlem 1 + 15,4 = 16,4 taze epoktan fazlasına denk gelmez.

![Azalan tek bir eğri: yatay eksen 1'den 40'a epok, dikey eksen o epokta okunan token'ın taze token'a göre değeri. Üç nokta işaretlidir: 4. epokta 0,82 ve birikimli 3,7 taze epok, 16. epokta 0,38 ve birikimli 10,6, 40. epokta 0,08 ve birikimli 15,2. Üstte sonsuz tekrarın bile toplamda 16,4 taze epoku geçemeyeceği yazar. Altta eğrinin 15,4 tekrarlık sabitle formülden hesaplandığı, ölçüm noktası olmadığı ve kaybın aşırı tekrarda yeniden yükselmesini göstermediği belirtilir.](assets/tekrarin-getirisi.svg "Şekil 3 — Tekrarın değeri basamakla değil, üstel sönümle düşer")

Şekil 3'te bir basamak ya da kesin bir eşik yok, düzgün bir sönüm var. "Dört" ve "on altı" eğrinin üzerindeki doğal duraklar değil, çalışmanın sonucu özetlemek için seçtiği işaretler.

Eğriye bakıp "fazla tekrar en kötü ihtimalle boşa gider" deme. Kazancın sönmesi ile zararın başlaması iki ayrı olaydır ve formül yalnız birincisini anlatır. Aynı çalışmada parametre ve epok eklendikçe doğrulama kaybı önce düştü, sonra yeniden yükseldi; yazarlar bu olasılığı formüle katmadıklarını açıkça yazıyor. 2\. makaledeki aşırı öğrenme budur ve yeterince tekrarda burada da olur. Zararın nerede başlayacağı modelin boyuna ve eldeki farklı metnin miktarına bağlıdır: 2026'da yayımlanan bir çalışma (Lovelace ve arkadaşları), model büyüdükçe ve farklı metin azaldıkça tekrarın bedelinin arttığını ölçtü. 15,4 de Muennighoff ve arkadaşlarının derlemlerine ve model boylarına uyan bir sayıdır, başka yere kendiliğinden taşınmaz.

Dört epok sonucu, derlemin tamamı eşit tekrarlandığında geçerlidir. Bir kitabı dört kez okumak başka, içindeki tek cümleyi altmış bin kez okumak başka. Danny Hernandez ve arkadaşları eğitim verisinin yalnız binde birini yüz kez tekrarladı; bu, akışın yaklaşık onda birini aynı parçaya ayırmak demek. 800 milyon parametreli model, 400 milyon parametreli bir modelin düzeyine kadar gerileyebildi. Tekilleştirme bu ikinci türden tekrarı önler, bu yüzden "tekrar neredeyse bedava" sonucuyla çelişmez.

Bir derlemi ikinci kez tekilleştirmenin sonucu ise önceden ne kadar temizlendiğine bağlı çıktı. Muennighoff ve arkadaşlarının 2,8 milyar parametreli modelinde, 19 görevin ortalama puanı kopyaları daha gevşek ayıklanmış OSCAR derleminde 19,4'ten 21,2'ye yükseldi, daha kurulurken temizlenip tekilleştirilmiş C4'te 20,9'dan 19,1'e düştü. FineWeb'in küresel denemesiyle birlikte okuyunca bizce ortak yan şu: ilk geçiş dev kopya kümelerini alır, sonraki geçişler iyi metnin ağırlığını düşürmeye başlayabilir. Bu puanlar tekilleştirmenin ezberi azaltma yararını ölçmüyor.

Veri azsa akla gelen bir başka yol, metnin yanına Python kodu koymak. C4'te token'ların yarısına kadar kod eklemek doğal dil görevlerinde puanı düşürmedi, yani aynı metin iki kat uzun bir eğitime yetti; yarı geçilince başarı hızla azaldı.

## Post-training verisi: az, pahalı ve kırılgan

Ön eğitimde milyarlarca sayfayı eleyip azaltırsın. Post-training verisinde huni ters çalışır: hiçbir şeyden başlayıp binlerce örneği tek tek kurarsın. 12\. makaledeki LIMA'nın bütün eğitim kümesi yaklaşık 750.000 token'dı; aynı modelin ön eğitimi 1,4 trilyon token gördü.

Küme küçülünce hatanın payı büyür. On üç bin örneğin içindeki iki yüz kötü örnek yüzde 1,5 eder; trilyonlarca token'lık bir derlemde birbirinden bağımsız iki yüz bozuk sayfa ise kaybolur. Aynı şeyi öğreten kötü örneklerde bu rahatlık yoktur. Alexandra Souly ve arkadaşları 2025'te, bir tetikleyici sözcüğün ardına anlamsız metin koyan 250 belgenin, denedikleri her boyda modele o sözcüğü görünce saçmalamayı öğretmeye yettiğini gösterdi. En büyükleri 13 milyar parametreliydi ve 250 belge, eğitim token'larının yüzde 0,00016'sıydı.

Örnekleri modele yazdırmak kümeyi ucuza büyütür. 12\. makaledeki Self-Instruct denetiminde üretilen talimatların yüzde 92'si geçerli bir görev tarif ediyordu, ama bütün alanları doğru olan örneklerin oranı yüzde 54'tü. Ölçek ucuz, doğruluk değil.

Peki modellerin ürettiği metinle, yani sentetik veriyle, kuşaktan kuşağa eğitim sürerse ne olur? Ilia Shumailov ve arkadaşlarının 2024'te Nature'da yayımlanan çalışmasında her model bir öncekinin çıktısıyla eğitildi. Birkaç kuşakta dağılımın kuyrukları, yani seyrek görülen metinler kayboldu ve model geri dönülemez biçimde bozuldu. Buna model çöküşü (model collapse) adını verdiler ve aynı olguyu başka üretken model ailelerinde de gösterdiler.

Neden önce seyrek olan gidiyor? Bin cümlede bir geçen bir olgu düşün. Model bin cümle üretirse bu olgunun hiç geçmeme olasılığı 0,999^1000 = 0,37'dir. Geçmediyse sonraki modelin onu öğreneceği bir yer kalmaz ve olgu bir daha dönmez. Geçtiyse aynı çekiliş bir sonraki kuşakta yeniden yapılır. Beş kuşak sonra yitmiş olma olasılığı 0,73'e çıkar. Her kuşakta verinin yarısını gerçek metinden alırsan olasılık 0,42'de durur, çünkü yiten olgu gerçek metinden geri gelebilir. Son iki sayı kendi küçük benzetimimizden.

Çöküş deneyinde her kuşağın sentetik verisi, eskisinin **yerine** geçiyordu. Matthias Gerstgrasser ve arkadaşları aynı yıl bu varsayımı değiştirdi. Onlara göre web'de olan birikmedir: eski gerçek metin durur, üretilen metin **yanına** eklenir. Deneyi böyle tekrarladıklarında çöküş görülmedi; hata sınırlı kaldı. Arada kalan bir düzen daha var. Veri birikse bile her kuşak sabit boyda bir örnekle eğitilirse gerçek metnin örnekteki payı kuşaktan kuşağa küçülür; Joshua Kazdan ve arkadaşları bu düzende patlayan değil, yavaş ve kademeli bir bozulma gördü.

Deneylerin ölçeği küçük ve sonuç koşullu: gerçek metin eğitimde yerini korudukça çöküş görülmedi, payı eridikçe bozulma geri geldi.

## Verinin sahibi kim?

9\. makaledeki tahmine göre mevcut eğilimler sürerse eğitim kümelerinin boyu 2026 ile 2032 arasında kamuya açık insan metninin tamamına yaklaşacak. Tahmin 2024'te yapıldı ve metnin var olduğunu hesaba katıyor, okunmasına izin verilip verilmediğini değil. O izin daralıyor.

Site sahibi bunu robots.txt ile bildirir: sitenin kökünde duran ve hangi botun nereye girmemesini istediğini yazan bir metin dosyası. Kapıyı kilitlemez, kapıya levha asar; uyup uymamak bota kalır. Shayne Longpre ve arkadaşlarının NeurIPS 2024'te yayımlanan çalışması, eğitim derlemlerinin altında yatan 14.000 web alan adında bu dosyaları ve kullanım koşullarını Nisan 2023 ile Nisan 2024 arasında izledi. Bir yıl içinde C4'teki token'ların yüzde 5'inden fazlası, büyük yapay zekâ kuruluşlarından en az birinin botuna "hiç girme" diyen sitelerden gelir oldu. En aktif biçimde bakımı yapılan kritik kaynaklarda bu oran yüzde 28'in üzerine çıktı. Kullanım koşullarında taramayı kısıtlayan sitelerin payı ayrı bir ölçü ve C4'ün yüzde 45'ini buluyor.

Bu istekler rastgele dağılmıyor. Çalışmanın incelediği derlemlerin en çok token veren sitelerinde, tümüyle kısıtlanmış haber token'larının payı bir yılda yüzde 3'ten yaklaşık yüzde 45'e çıktı. İsteklere uyan bir derlemin boyu küçülmekle kalmaz, bileşimi de kayar.

Başlıktaki sorunun tek bir cevabı yok, çünkü siteyi işleten, metni yazan ve derlemi dağıtan ayrı taraflardır. Bir forumun robots.txt dosyasını site yazar, iletileri kullanıcılar. Sitenin bota kapıyı açması yazanın telif hakkını devretmez, derlemin üzerindeki lisans da. Bu yüzden web'den kurulan bir derlemde metinlerin çoğunun telif durumu belirsiz, lisansları karışıktır; derlemi yeniden dağıtmanın sonucu da ülkeye ve davaya göre değişir.

### Sırada ne var

Bütün hesapları token'la yaptık, ama aynı metnin kaç token ettiği tokenizer'ın kararına bağlı. 4\. makalede ölçtüğümüz kısa metin Türkçede, tokenizer'ına göre, İngilizcesinin 1,4 ile 1,8 katı token tutuyordu. Bir modelin kelimelerin harflerini sayamaması, aritmetikte tökezlemesi ya da bir dilde diğerinden pahalı çalışması: bunların ne kadarı gerçekten tokenizer'ın işi?

## Kaynakça

- Raffel, C., Shazeer, N., Roberts, A., Lee, K., Narang, S., Matena, M., Zhou, Y., Li, W. & Liu, P. J. (2020). *Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer*. Journal of Machine Learning Research, 21(140), 1–67. [Bağlantı](https://www.jmlr.org/papers/v21/20-074.html)
- Dodge, J., Sap, M., Marasović, A., Agnew, W., Ilharco, G., Groeneveld, D., Mitchell, M. & Gardner, M. (2021). *Documenting Large Webtext Corpora: A Case Study on the Colossal Clean Crawled Corpus*. Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing (EMNLP 2021), s. 1286–1305. [Bağlantı](https://aclanthology.org/2021.emnlp-main.98/)
- Penedo, G., Kydlíček, H., Ben Allal, L., Lozhkov, A., Mitchell, M., Raffel, C., Von Werra, L. & Wolf, T. (2024). *The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale*. NeurIPS 2024, Datasets and Benchmarks Track. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2024/hash/370df50ccfdf8bde18f8f9c2d9151bda-Abstract-Datasets_and_Benchmarks_Track.html)
- Lee, K., Ippolito, D., Nystrom, A., Zhang, C., Eck, D., Callison-Burch, C. & Carlini, N. (2022). *Deduplicating Training Data Makes Language Models Better*. ACL 2022, s. 8424–8445. [Bağlantı](https://aclanthology.org/2022.acl-long.577/)
- Xie, S. M., Pham, H., Dong, X., Du, N., Liu, H., Lu, Y., Liang, P., Le, Q. V., Ma, T. & Yu, A. W. (2023). *DoReMi: Optimizing Data Mixtures Speeds Up Language Model Pretraining*. Advances in Neural Information Processing Systems 36 (NeurIPS 2023). [Bağlantı](https://arxiv.org/abs/2305.10429)
- Muennighoff, N., Rush, A. M., Barak, B., Le Scao, T., Tazi, N., Piktus, A., Pyysalo, S., Wolf, T. & Raffel, C. (2023). *Scaling Data-Constrained Language Models*. Advances in Neural Information Processing Systems 36 (NeurIPS 2023). [Bağlantı](https://arxiv.org/abs/2305.16264)
- Lovelace, J., Belardi, C., Kundurthy, S., Sudhakar, S. & Weinberger, K. Q. (2026). *Prescriptive Scaling Laws for Data Constrained Training*. Conference on Language Modeling (COLM 2026). [Bağlantı](https://arxiv.org/abs/2605.01640)
- Hernandez, D., Brown, T., Conerly, T. ve ark. (2022). *Scaling Laws and Interpretability of Learning from Repeated Data*. arXiv:2205.10487. [Bağlantı](https://arxiv.org/abs/2205.10487)
- Souly, A., Rando, J., Chapman, E. ve ark. (2025). *Poisoning Attacks on LLMs Require a Near-constant Number of Poison Samples*. arXiv:2510.07192. [Bağlantı](https://arxiv.org/abs/2510.07192)
- Wang, Y., Kordi, Y., Mishra, S., Liu, A., Smith, N. A., Khashabi, D. & Hajishirzi, H. (2023). *Self-Instruct: Aligning Language Models with Self-Generated Instructions*. ACL 2023, s. 13484–13508. [Bağlantı](https://aclanthology.org/2023.acl-long.754/)
- Shumailov, I., Shumaylov, Z., Zhao, Y., Papernot, N., Anderson, R. & Gal, Y. (2024). *AI models collapse when trained on recursively generated data*. Nature, 631, 755–759. [Bağlantı](https://doi.org/10.1038/s41586-024-07566-y)
- Gerstgrasser, M., Schaeffer, R., Dey, A. ve ark. (2024). *Is Model Collapse Inevitable? Breaking the Curse of Recursion by Accumulating Real and Synthetic Data*. Conference on Language Modeling (COLM 2024). [Bağlantı](https://arxiv.org/abs/2404.01413)
- Kazdan, J., Schaeffer, R., Dey, A., Gerstgrasser, M., Rafailov, R., Donoho, D. L. & Koyejo, S. (2024). *Collapse or Thrive? Perils and Promises of Synthetic Data in a Self-Generating World*. arXiv:2410.16713. [Bağlantı](https://arxiv.org/abs/2410.16713)
- Longpre, S. ve ark. (2024). *Consent in Crisis: The Rapid Decline of the AI Data Commons*. NeurIPS 2024, Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/c3738949a80306cc48a8ea8ba0560f9d-Abstract-Datasets_and_Benchmarks_Track.html)
