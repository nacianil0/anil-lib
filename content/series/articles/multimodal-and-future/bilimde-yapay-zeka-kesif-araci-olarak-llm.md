---
article_id: article_4e58c1b7-62da-4a39-b0f1-8c37e29d5a61
title: "Bilimde Yapay Zekâ: Keşif Aracı Olarak LLM"
slug: bilimde-yapay-zeka-kesif-araci-olarak-llm
category: multimodal-and-future
level: advanced
reading_order: 113
summary: "Bir yapay zekâ modeli yeni bir protein yapısı, bir kristal ya da bir matematik sonucu önerdiğinde ona ne zaman güvenebilirsin? Protein, matematik ve malzeme araştırmalarından örnekler, sınavı geçen bir öneri ile sonradan tartışma çıkaran bir öneriyi neyin ayırdığını gösteriyor."
tags:
  - bilimde-yapay-zeka
  - dogrulama
  - tekrarlanabilirlik
  - malzeme-kesfi
  - hipotez-uretimi
content_hash: sha256:fd5753033b22b288ca8a2909e6b7c0d8ccf3d74a92dbeee6ca80c1b594d20da5
classification_version: 1
classification_batch: 27
revised_at: "2026-12-24"
revision_note: "Eskiden sonucu modelin gücünün değil maliyet oranının belirlediği yazıyordu. Güç adayı iyileştirir; güven, iddiayı yanlış çıkarabilen sınama ister. Düğüm ve robotik laboratuvar örnekleri düzeldi."
---
## Bilgi eskimiyor, henüz yok

2023'ün sonunda bir robotik laboratuvar, hesapla öngörülmüş yeni maddeleri kendi başına yaptığını bildirdi. Üç ay sonra bir grup kimyacı aynı ölçümlere baktı ve aralarında yeni bir madde bulunmadığını yazdı. Ayrıldıkları yer, veriye sordukları soruydu.

Yeni bir iddiada açıp bakacağın bir kaynak yoktur, çünkü bilgi henüz yoktur. Bir yapay zekâ modeli bir protein yapısı, bir kristal, bir matematik sonucu ya da bir araştırma fikri önerdiğinde elindeki şey bir **adaydır**. Aşağıdaki örneklerin ikisinde, matematikteki program aramasında ve araştırma fikirlerinde, adayı bir dil modeli üretiyor; ötekilerde o alan için kurulmuş başka ağlar var. Soru hepsinde aynı: bunun doğru olduğunu nereden bileceğiz?

Modelin gücü, adayların ne kadar iyi olduğunu belirler. Hangisine güvenebileceğini iki başka şey belirler: **adayı yanlış çıkarabilecek, modelden bağımsız bir sınama var mı ve bu sınama adayların sayısına yetişiyor mu?** İkincisi bir maliyet karşılaştırması. Üretmek ucuz, sınamak pahalıysa aday sayısı büyürken sınanmış aday sayısı yerinde sayar.

## Doğrulama kör ve deneysel olduğunda

Protein yapısı tahmininin 1994'ten beri iki yılda bir yapılan bir yarışması var. Deneyle çözülmüş ama **henüz yayımlanmamış** yapılar seçiliyor; katılımcılara yalnızca amino asit dizisi veriliyor; tahminler gönderiliyor; sonra gerçek yapılar açıklanıp karşılaştırma yapılıyor. Tahmin, cevap açıklanmadan gönderildiği için sonradan değiştirilemiyor. 99\. makaledeki ön kaydın koruduğu şey de buydu: kimse kararını sonuca göre düzeltemiyor.

John Jumper ve arkadaşlarının *Nature*'da anlattığı ağ, on dördüncü turda 87 protein alanında (proteinin kendi başına katlanan parçalarında) sınandı. Ortanca omurga hatası, yani zincirin ana atomlarının deneydeki yerlerine tipik uzaklığı, 0,96 ångström çıktı; ikinci en iyi yöntemde 2,8 (%95 güven aralıkları 0,85–1,16 ve 2,7–4,0; ölçü, en kötü uyan yüzde 5'i dışarıda bırakıyor). Bir karbon atomunun eni yaklaşık 1,4 ångström, yani hata bir atomdan küçük. Sınav bütün katılımcılar için aynıydı. Aradaki yaklaşık üç kat farkı modelin gücü yarattı; kör sınav bu farkın gerçek olduğunu gösterdi.

Ama sınanan, yöntemin kendisiydi. Tek bir yapıyı deneyle çözmek aylar, bazen yıllar alıyor; eğitilmiş ağ ise 384 amino asitlik bir zincir için yaklaşık bir dakika harcıyor. Aralık 2026 itibarıyla açık veri tabanında 260 milyondan fazla tahmin var, deneyle belirlenmiş yapıların sayısı 265 bin dolayında: her birine karşı yaklaşık 980 tahmin (bölme bizim). Kör sınav bu tahminlerin genellikle ne kadar şaştığını söylüyor, önündekinin doğru olduğunu söylemiyor. Thomas Terwilliger ve arkadaşları, modelin çok emin olduğu amino asitlerin bile yaklaşık yüzde 10'unu deneysel yapıdaki yerinden 2 ångströmden fazla uzakta buldu. Önemli bir karar tek bir tahmine dayanıyorsa o tahmin yine deney ister.

Bu düzen kendiliğinden oluşmadı. Eğitim verisi, onlarca yılda çözülüp açık bir veri tabanına konmuş yapılardan geliyor. Cevap anahtarı ise o tabana henüz girmemiş yapılardan seçiliyor; girmiş olsalardı yüksek puan ezberden de gelebilirdi. Veriyi de sınavı da alan yıllarca, bilerek kendisi kurdu.

## Doğrulayıcı bir program olduğunda

Bir kart oyunu düşün. 81 kart var; her kartta dört özellik, her özellikte üç değer. Üç kart, her özellikte ya hep aynı ya hep farklıysa bir "set" oluşturuyor. İçinde hiç set bulunmayan en çok kaç kart seçebilirsin? Cevap 20. Biri sana 21 kart önerirse ona inanman ya da inanmaman gerekmez. İki kart, kendilerini sete tamamlayacak üçüncüyü tek başına belirler. Küçük bir program 210 çiftin her biri için o üçüncü kart da seçilmiş mi diye bakar; bulduğu anda öneri düşer.

Matematikçiler aynı soruyu sekiz özellikle de soruyor. Kart sayısı 3⁸ = 6.561'e çıkıyor ve en büyük seçimin kaç kart olduğu bilinmiyor. Bütün seçimleri denemek de mümkün değil: her kart ya seçilir ya seçilmez, bu da 2⁶⁵⁶¹ olasılık eder, yani 1'in ardından yaklaşık 1.975 sıfır (hesap bizim).

Bernardino Romera-Paredes ve arkadaşlarının *Nature*'da yayımladığı çalışma, bu aramada bir dil modelini bir **değerlendiriciyle** eşleştirdi. Model kart listesini değil, o listeyi **üreten programı** yazıyor. Program çalıştırılıyor; çıkan seçimin içinde set olup olmadığına ve seçimin büyüklüğüne bakılarak puan veriliyor; yüksek puan alan programlar bir sonraki turda modele örnek olarak geri veriliyor. Önceden bilinen en büyük seçim 496 karttı. Arama 512 kartlık bir seçim buldu.

17\. makalede gördüğün gibi dil modeli makul görünen yanlışlar üretebiliyor. Bu düzende yanlış, sonuca karışmıyor: uydurma bir cevap yerine bir aday üretiyor ve adayı bir program eliyor. 35\. makalede öğrenilmiş bir doğrulayıcının, aday sayısı çok artınca kandırılabildiğini görmüştük; kendi hataları vardı ve aday çoğaldıkça onlara denk gelen biri çıkıyordu. Buradaki denetleyici ise tanımı kontrol eden sabit bir kod. Kod hatalı yazılmışsa arama o hatayı da bulup sömürebilir, bu yüzden güvenin yükü değerlendiricinin doğruluğuna taşınıyor.

Uydurma yine de bedava değil. 140 denemenin yalnız dördü 512'ye ulaştı; ötekilerin hesabı boşa gitti. Program da yalnız ona yazılan soruyu denetler: sadece "içinde set var mı" diye baksaydı, boş bir el de sınavı geçerdi. Büyüklüğün puana girmesi bu yüzden şart. Yazarlar yöntemin, adayı hızla sınayan ve ne kadar iyi olduğunu dereceli puanlayan bir kod yazılabildiğinde en iyi çalıştığını söylüyor. "Doğru" ya da "yanlış"tan başka bir şey söylenemeyen bir soruda model hangi yanlışın doğruya yaklaştığını öğrenemez.

Bulunan şeyin okunabilir bir program olmasının da getirisi var. Araştırmacılar aynı sorunun başka bir adımında, bulunan programı okurken bir simetri fark etti. Aramayı yalnız o simetriyi taşıyan çözümlere daraltıp yeniden çalıştırdılar ve daha iyi bir sonuç çıktı. Bir liste onlara bunu söylemezdi.

## Doğrulayan bir insan olduğunda

Alex Davies ve arkadaşlarının *Nature*'da yayımladığı çalışma, makine öğrenmesini bir **sezgi aracı** olarak kullanıyor: model bir iddia üretmiyor, nereye bakılacağını gösteriyor.

Matematikte düğüm, iki ucu birleştirilmiş bir iptir. Düğümleri ayırt etmek için onlardan sayılar hesaplanır; bir kısmı cebirle, bir kısmı ipin çevresindeki uzayın biçiminden, yani geometriden gelir. Matematikçiler cebirsel bir sayının geometrik olanlara bağlı olabileceğinden kuşkulandı. Bir ağı, geometrik sayılardan cebirsel olanı tahmin etmek üzere eğittiler. Ağ, eğitimde görmediği düğümlerde rastlantıdan belirgin biçimde iyi tahmin ediyorsa arada aranmaya değer bir ilişki olabilir. Tahmin iyiydi. 77\. makaledeki gradyan tabanlı atıf, ağın üç geometrik büyüklüğe yaslandığını gösterdi; yalnız o üçüyle eğitilen ikinci bir ağ neredeyse aynı doğruluğu verdi.

Matematikçiler buradan bir sanı kurdu. Sanı, farklı yollardan toplanmış birkaç büyük düğüm kümesine uyuyordu. Sonra özel biçimde örülmüş düğümlerle karşı örnekler kurdular ve sanı düştü. Eksik kalan bir geometrik büyüklüğü ekleyip ifadeyi düzelttiler; kanıtlanan, bu ikinci ifade. Çok sayıda örneğe uymak bir ilişkiyi akla yakın yapar, ama tek bir karşı örnek onu düşürmeye yeter.

Çalışmanın matematiğin başka bir dalındaki ikinci örneğinde de bir teorem kanıtlandı, yanında daha geniş bir ifade açık kaldı. Bu ifade bilgisayarda denenen yaklaşık üç milyon durumun hepsinde tuttu; yazarlar ona yine de teorem demedi, sanı dedi. Bir aracın çıktısının teorem mi, sanı mı, aday mı olduğu yazıldığı sürece sorun yok. Sorun, üçünün aynı ağırlıkla sunulması.

Üç vakanın ortak yanı, yanlış bir adayın yakalanabilmesi: birinde saklı cevapla, birinde kodla, birinde karşı örnekle ya da kanıtla. Aday sayısına yetişme biçimleri ise farklı. Kod her adayı eksiksiz sınadığı için üretimi istediğin kadar büyütebilirsin. Proteinde sınanan yöntemdi; tahmin arttıkça tek tek sınanmamış iddia da artıyor. Düğümde sınamayı insan yapıyordu ve pahalıydı, ama aday da azdı: matematikçinin önüne milyonlarca sanı yerine üzerinde çalışılacak tek bir ilişki geldi. Buradan iki yol çıkıyor. Ya sınamayı ucuzlatırsın ya da aday sayısını sınayabileceğin kadar tutarsın. Şekil 1 bu üç vakanın yanına, sınamanın yetmediği bir dördüncüyü koyuyor.

![Dört kart, her kartta üç satır: bir adayı üretmek, bir adayı sınamak, sonuç. Protein yapısı: üretmek yaklaşık bir dakika; sınamak deneyle aylar, bazen yıllar; 87 saklı örnekte yöntem sınandı, her tahmin tek tek sınanmadı. Program araması: üretmek bir model çağrısı; sınamak kodu çalıştırmak; her aday sınanıyor. Düğüm sanısı: üretmek birkaç saatlik eğitimle tek bir ilişki; sınamak insan eliyle kanıt, süresi verilmemiş; ilk sanı karşı örnekle düştü. Yeni malzeme: üretmek hesapla, 381 bin yeni kayıt; sınamak robotla hedef başına yaklaşık 7 saat; bilinen maddelerle karşılaştırma eksikti, 2026'da elle eklendi. Altta: sınama iddiayı yanlış çıkarabilmeli ve aday sayısına yetişmeli.](assets/dogrulamanin-dort-maliyeti.svg "Şekil 1 — Bir adayı üretmek ve sınamak")

## Doğrulama pahalı olduğunda

Amil Merchant ve arkadaşlarının *Nature*'da yayımladığı çalışma, aday üretimini malzemede çok büyüttü. Bilinen kristallerde elementler değiştirilerek bir milyardan çok aday türetildi. Atomları nokta, komşulukları çizgi sayan bir ağ umut verenleri seçti, bir fizik hesabı da seçilenlerin enerjisini denetledi. Bir bileşiğin atomları daha düşük enerjili başka bileşiklere dağılabiliyorsa o bileşik kararlı sayılmaz. Bilinen en düşük enerjili bileşikler böylece bir sınır çizer; alandaki adı **dışbükey zarf** (convex hull). 2,2 milyon yapı eski sınıra göre kararlı çıktı. Yeni bulunanlar birbiriyle de yarışıp sınırı aşağı çekince ayakta kalan yeni kayıt sayısı 381 bin oldu.

Yani burada da hızlı çalışan bir program denetleyicisi var. Ama onun cevapladığı soru "enerjisi yeterince düşük mü", bilmek istediğin ise "yapılabilir mi ve bilinenlerden farklı mı". Bunun için laboratuvar ve kimyayı bilen biri gerekiyor. Malzemede de dolu veri tabanları vardı; olmayan, proteindeki gibi bir kör sınavdı. Öngörülen maddelerden hangilerinin yapılabildiğini önceden bilip saklayan kimse yoktu. Yazarlar 736 yapının başkalarınca deneyle de elde edildiğini bildiriyor. Bunların 184'ü proje başladıktan sonra bulundu ve öngörünün işe yaradığını asıl bunlar gösteriyor. Listenin yüzde kaçının tutacağını ise göstermiyorlar, çünkü geri kalanda tutmayanların kaydı yok.

Girişteki robotik laboratuvar, Nathan Szymanski ve arkadaşlarının sentez tarafını otomatikleştirme denemesiydi. Robot tozları karıştırıp pişiriyor, çıkan ürünü ölçüyor, tutmayan denemeden sonra yeni tarifi kendisi seçiyor. Ölçümü şöyle yapıyor: toza X ışını tutuluyor, atomların dizilişi ışını belli açılarda yansıtıyor ve tepelerden oluşan bir desen çıkıyor. Öngörülen yapının vereceği deseni hesaplayıp ölçülene yaklaştırmaya Rietveld uyarlaması deniyor. Robot bu işi de yazılıma bıraktı ve desen yeterince uyduğunda maddeyi elde edilmiş saydı. On yedi günde 58 hedeften 41'i böyle geçti ve yeni bileşik diye bildirildi.

Josh Leeman ve arkadaşları, insan yardımıyla elde edilen ikisiyle birlikte 43 ürünün hepsini *PRX Energy*'deki yazılarında tek tek inceledi ve **hiçbir yeni malzeme keşfedilmediği** sonucuna vardı. Onlara göre yeni bir madde iddiası yalnız doğrulayan kanıtla sınanamaz. Eksik kalan soru şuydu: aynı desen, zaten bilinen bir maddeye de uyuyor mu? Çinko, nikel, antimon ve oksijenden oluşan bir üründe öngörü, nikel ile antimonu ayrı yerlere koyuyordu. Öyle olsaydı desende güçlü bir tepe çıkacaktı. O tepe yok. Ölçüm, iki elementin aynı yerleri paylaştığı ve 2003'ten beri bilinen maddeye uyuyor.

Robotun denetimi hızlıydı ve hayır da diyebiliyordu: 58 hedefin 17'si geçemedi. Ama bu hayır yalnızca "öngörülen madde oluşmadı" demekti. "Bu madde yeni" iddiasını yanlış çıkarabilecek bir soru sorulmuyordu. Bir sınama iddianın bir parçasını hiç sorgulamıyorsa, hızlanması o parçayı daha güvenilir yapmaz; yalnız daha çok sayıda sınanmamış "keşif" üretir.

Aynı hata neden bu kadar çok üründe çıktı? Robotun hedeflerini aldığı hesap veri tabanı her elementi kendi ayrı yerine koyuyor, yani **düzenli** bir yapı yazıyor; enerji hesabı bir yeri iki elementin paylaştığını gösteremiyor. Gerçek katılarda birbirine benzeyen elementler aynı yerleri paylaşabilir. Buna bileşimsel **düzensizlik** deniyor ve ortaya çok sık olarak bilinen bir alaşım ya da katı çözelti, yani elementlerin tek bir kristalde karıştığı bir madde çıkıyor. Hesap, yazabildiği yapılar arasından en düşük enerjilisini doğru bulmuş olabilir; tozda oluşan katı o seçenekler arasında hiç yoktu. Robot hedefin desenini bu düzenli yapıdan hesaplıyordu ve uyumsuzluk bazı ürünlerde görüldü. Araştırmacılar bu ürünlerde yapının düzensiz hâlini koyup uyarlamayı yineledi, sonucu da yine başarı saydı. Eleştirmenlere göre bu, öngörüyü ölçüme göre değiştirmekti; üstelik düzensiz hâl çoğu kez zaten bilinen bir maddeydi. Sınamanın modelden bağımsız olması bu yüzden gerekiyor: neyin "uydu" sayılacağı öneriyi kurtaracak biçimde sonradan genişletilirse yanlış öneri de sınavı geçer.

Eleştirmenlerin sayımında 43 ürünün 7'sinde istenen madde tozun yarısından azdı. Başarılı sayılan öteki 36 üründen 24'ü muhtemelen bu düzensizlik grubuna giriyor; 8'inde öngörülen yapı sonradan düzensiz hâliyle değiştirilmişti. Kalan kusurların bir kısmı daha sıradan: 18 üründe uyarlama ölçüme zaten uymuyordu, 3 üründe de madde doğru tanınmıştı ama önceden biliniyordu (bir üründe birden çok kusur olabiliyor). Vardıkları sonuçlardan biri, uzman denetimi olmadan yapılan Rietveld uyarlamasının henüz güvenilir olmadığı.

Robotun yazarları Ocak 2026'da bir düzeltme yayımladı. "Yeni" ile kastettikleri, maddenin robotun sistemi için yeni olmasıydı; bilim için yeni olması gerekmiyordu. Desenleri bu kez elle çözümlediler ve bilinen maddelerle karışıp karışmadığına baktılar. Sistemin eğitim verisinde bulunduğu anlaşılan bir madde listeden çıktı; kalan 40 üründen 36'sı doğrulandı, dördünde karar verilemedi (eleştirideki 36 başka bir sayımdı). Makalenin özeti artık 57 hedeften 36 bileşik diyor, başlığında da "yeni" yerine "inorganik" yazıyor. Güncel metin, hedefin kısmen düzensiz hâlini başarı saymayı sürdürüyor. Bizim okumamızla geriye şu kalıyor: robotun istenen maddeyi çoğu kez yapabildiği gösterildi, yeni bir malzeme bulduğu gösterilmedi. Şekil 2 üç okumayı sırasıyla veriyor.

![Yukarıdan aşağıya üç kutuluk bir zaman sırası. Kasım 2023, iddia: robot 17 günde 58 hedef denedi, 41 yeni bileşik bildirdi. Mart 2024, itiraz: 43 ürünün hiçbiri yeni değil; başarılı sayılanların üçte ikisi muhtemelen zaten bilinen, düzensiz bir madde. Ocak 2026, düzeltme: 40 üründen 36'sı doğrulandı, 4'ü belirsiz kaldı; yeni sözü robotun sistemi için yeni demekti. En altta iki soru yan yana durur. Sorulan: desen öngörülen maddeye uyuyor mu? Eksik kalan: desen bilinen bir maddeye de uyuyor mu?](assets/iddia-ve-hakemli-itiraz.svg "Şekil 2 — Aynı ölçümler, üç yılda üç okuma")

Merchant'ın 381 bin kaydında da yapılar düzenli yazılmış, yani aynı soru onlar için de duruyor. Hepsini tek tek denemek yol değil. Laboratuvar 17 günde 57 hedef denedi, günde yaklaşık 3,4. Bu hızla listenin tamamı 381.000 ÷ 3,4 ≈ 112 bin gün, yani yaklaşık 300 yıl sürer. Hesap bizim ve iyimser: robotun hedefleri, havada bozulmayacağı hesaplananlar arasından seçilmişti.

Bir listeye ne kadar güveneceğini öğrenmek için hepsini denemen gerekmez, rastgele bir örneklem yeter. Anthony Cheetham ile Ram Seshadri *Chemistry of Materials*'taki değerlendirmelerinde, öngörülerin toplandığı veri tabanının 384.870 kaydından rastgele 10'unu seçti ve 10'unun da atom dizilişini bilinen maddelerin veri tabanında buldu. Bu, on kaydın da bilinen madde olduğu anlamına gelmiyor: aynı dizilişi başka elementler de kurabilir. Bilinen yapı çoğunda daha simetrikti; düzensizliğin bıraktığı iz de bu. Dizilişi bilinen hiçbir maddede bulunmayan kayıtların payı yüzde 26'yı aşsaydı, onda on bulma olasılığı yüzde 5'in altında kalırdı (0,74¹⁰ ≈ 0,05; hesap bizim). Yazarlar yeniliği, inandırıcılığı ve kullanışlılığı birden taşıyan bileşikler için çok az kanıt gördüklerini söylüyor. Yaklaşımı umut verici bulduklarını ve listede gerçekten yeni maddeler olmasını beklediklerini de ekliyorlar.

Laboratuvarda da aynı yol açık. Rastgele 100 kaydı yapmayı denemek bu hızla bir ay sürer. Yarısı tutarsa, listenin tamamında tutanların payı kabaca yüzde 40 ile 60 arasındadır. Örneklem listenin isabet oranını söyler, elindeki tek kaydın doğru olup olmadığını söylemez; o kayıt kendi sınamasını bekler. İki itiraz da öngörüyü değersiz saymıyor. "Kararlı olduğu öngörüldü" ile "yeni bir malzeme keşfedildi" arasında bir mesafe olduğunu söylüyor ve o mesafeyi yalnız sınama kapatıyor.

## Üretim ucuzlayınca ne oluyor

Pahalı sınamanın önüne ucuz bir ön eleme koymak akla yakın. Bunun nereye kadar işe yaradığı araştırma fikirlerinde ölçüldü.

Chenglei Si, Diyi Yang ve Tatsunori Hashimoto'nun ICLR 2025'te sunduğu çalışmada 49 uzman kendi araştırma fikrini yazdı, bir dil modeli de aynı konularda fikir üretti. Biçimleri birbirine benzetilen fikirleri 79 hakem, kimin yazdığını bilmeden okuyup puanladı. On üzerinden yenilikte model fikirleri 5,64, insanlarınki 4,84 aldı ve bu fark anlamlı (p < 0,05). Uygulanabilirlikte 6,34'e karşı 6,61 çıktı; bu kadar fark rastlantıyla da oluşabilirdi. Fikirlerin hepsi dil modellerine nasıl istem yazılacağıyla ilgiliydi ve onları 2024'ün bir modeli üretti. Başka bilimlerde ya da daha yeni modellerle ne çıkacağını bu deney göstermiyor.

Çok üretmek, çeşitli üretmek demek de olmadı. Model her konu için 4.000 aday yazdı; birbirine çok benzeyenler ayıklanınca geriye yaklaşık yüzde 5'i, iki yüz kadar fikir kaldı. Bunları okuyarak ayıklamak da zayıf bir sınama. Hakemleri ikiye ayırıp bir yarının en iyi ve en kötü bulduklarını öteki yarıya sorunca yüzde 56 uyuştular; yazı tura 50 verirdi. En iyi model hakem yüzde 53'te kaldı.

Aynı ekip sonra 43 uzmana birer fikir uygulattı; her biri ortalama 103 saat sürdü. Yalnız okunduğunda model fikirleri etkililikte 6,00, insanlarınki 4,83 almıştı. Uygulanınca puanlar 4,13 ve 4,78 oldu (Şekil 3). Son iki puanın farkı 43 fikirle anlamlı değil, yani insan fikirlerinin daha iyi olduğu söylenemez. Model fikirlerinin daha çok düştüğü ise anlamlı: okurken görülen üstünlük, fikir gerçek verinin ve kodun kısıtlarına çarpınca kayboldu. Ucuz eleme hangi adayı önce sınayacağını seçmene yardım edebilir, sınamanın yerini tutmaz.

![İki çizgili bir grafik. Dikey eksen, hakemlerin 10 üzerinden verdiği etkililik puanı; 4'ten başlıyor. Solda fikirler yalnız okununca, sağda uygulanınca verilen puanlar var. Model fikirlerinin çizgisi 6,00'dan 4,13'e dik biçimde iniyor. İnsan fikirlerinin çizgisi 4,83'ten 4,78'e neredeyse düz gidiyor ve iki çizgi kesişiyor. Altta koşul yazıyor: 43 fikir uygulandı; sağdaki fark anlamlı değil, model fikirlerinin daha çok düştüğü anlamlı.](assets/uretim-ucuzlayinca.svg "Şekil 3 — Okununca ve uygulanınca verilen puanlar")

Sınamanın çözmediği bir risk de var: bir sonuç eksiksiz sınanmış ve yine de hiç anlaşılmamış olabilir. Lisa Messeri ile M. J. Crockett *Nature*'daki değerlendirmelerinde, yapay zekâ araçlarının bizi dünyayı anladığımızdan daha çok anladığımıza inandırabileceğini yazıyor ve buna **anlama yanılsaması** diyor. Onlara göre bu yanılsama, bilimin birkaç yönteme ve soruya daraldığını fark etmeyi de zorlaştırıyor. Bu bir ölçüm çalışması değil, bir çerçeve önerisi.

## Şu an dürüstçe söylenebilecekler

Buradaki vakalar birbirinin kontrollü karşılaştırması değil: farklı alanlar, farklı yöntemler, farklı yıllar. "Bir alanda ne kadar yol alınacağını, üretmenin ve doğrulamanın maliyetleri arasındaki oran belirler" cümlesi bu vakalardan **çıkarılmış** bir okuma, ölçülmüş bir yasa değil. İki yerde yetersiz kaldığını da gördük. Herkesin aynı hazır sınavdan geçtiği protein yarışmasında farkı modelin gücü yarattı. Robotik laboratuvarda ise sınama hızlıydı, ama iddianın "yeni" kısmını hiç sınamıyordu.

Malzeme tarafında sentez tartışmasına yazarlardan cevap geldi. 381 bin öngörünün ne kadarının hem yeni hem yapılabilir olduğunu rastgele bir örneklemle laboratuvarda ölçen bir çalışmayı ise Aralık 2026'da bulamadık.

## Kaynakça

- Jumper, J., Evans, R., Pritzel, A., Green, T., Figurnov, M., Ronneberger, O. ve ark. (2021). *Highly accurate protein structure prediction with AlphaFold*. Nature, 596(7873), s. 583–589. [Bağlantı](https://doi.org/10.1038/s41586-021-03819-2)
- AlphaFold Protein Structure Database (2026). *Açık tahmin veri tabanı; tahmin sayısı, 23 Aralık 2026 görünümü*. [Bağlantı](https://alphafold.ebi.ac.uk)
- RCSB Protein Data Bank (2026). *Deneyle belirlenmiş yapıların güncel kayıt listesi, 23 Aralık 2026 görünümü*. [Bağlantı](https://data.rcsb.org/rest/v1/holdings/current/entry_ids)
- Terwilliger, T. C., Liebschner, D., Croll, T. I., Williams, C. J., McCoy, A. J., Poon, B. K. ve ark. (2024). *AlphaFold predictions are valuable hypotheses and accelerate but do not replace experimental structure determination*. Nature Methods, 21(1), s. 110–116. [Bağlantı](https://doi.org/10.1038/s41592-023-02087-4)
- Romera-Paredes, B., Barekatain, M., Novikov, A., Balog, M., Kumar, M. P., Dupont, E. ve ark. (2024). *Mathematical discoveries from program search with large language models*. Nature, 625(7995), s. 468–475. [Bağlantı](https://doi.org/10.1038/s41586-023-06924-6)
- Zhai, Y., Wei, Z., Li, R., Pan, K., Liu, S., Zhang, L. ve ark. (2025). *X-evolve: Solution space evolution powered by large language models*. arXiv ön baskısı 2508.07932; Tablo 2, 496 kartlık önceki en iyi seçim. [Bağlantı](https://arxiv.org/abs/2508.07932)
- Davies, A., Veličković, P., Buesing, L., Blackwell, S., Zheng, D., Tomašev, N. ve ark. (2021). *Advancing mathematics by guiding human intuition with AI*. Nature, 600(7887), s. 70–74. [Bağlantı](https://doi.org/10.1038/s41586-021-04086-x)
- Merchant, A., Batzner, S., Schoenholz, S. S., Aykol, M., Cheon, G. & Cubuk, E. D. (2023). *Scaling deep learning for materials discovery*. Nature, 624(7990), s. 80–85. [Bağlantı](https://doi.org/10.1038/s41586-023-06735-9)
- Szymanski, N. J., Rendy, B., Fei, Y., Kumar, R. E., He, T., Milsted, D. ve ark. (2023). *An autonomous laboratory for the accelerated synthesis of inorganic materials*. Nature, 624(7990), s. 86–91. [Bağlantı](https://doi.org/10.1038/s41586-023-06734-w)
- Leeman, J., Liu, Y., Stiles, J., Lee, S. B., Bhatt, P., Schoop, L. M. & Palgrave, R. G. (2024). *Challenges in High-Throughput Inorganic Materials Prediction and Autonomous Synthesis*. PRX Energy, 3(1), 011002. [Bağlantı](https://doi.org/10.1103/PRXEnergy.3.011002)
- Szymanski, N. J., Rendy, B., Fei, Y., Kumar, R. E., He, T. ve ark. (2026). *Author Correction: An autonomous laboratory for the accelerated synthesis of inorganic materials*. Nature, 650(8100), s. E1. [Bağlantı](https://doi.org/10.1038/s41586-025-09992-y)
- Cheetham, A. K. & Seshadri, R. (2024). *Artificial Intelligence Driving Materials Discovery? Perspective on the Article: Scaling Deep Learning for Materials Discovery*. Chemistry of Materials, 36(8), s. 3490–3495. [Bağlantı](https://doi.org/10.1021/acs.chemmater.4c00643)
- Si, C., Yang, D. & Hashimoto, T. (2025). *Can LLMs Generate Novel Research Ideas? A Large-Scale Human Study with 100+ NLP Researchers*. International Conference on Learning Representations 2025. [Bağlantı](https://arxiv.org/abs/2409.04109)
- Si, C., Hashimoto, T. & Yang, D. (2026). *The Ideation–Execution Gap: Execution Outcomes of LLM-Generated versus Human Research Ideas*. International Conference on Learning Representations 2026. [Bağlantı](https://arxiv.org/abs/2506.20803)
- Messeri, L. & Crockett, M. J. (2024). *Artificial intelligence and illusions of understanding in scientific research*. Nature, 627(8002), s. 49–58. [Bağlantı](https://doi.org/10.1038/s41586-024-07146-0)
