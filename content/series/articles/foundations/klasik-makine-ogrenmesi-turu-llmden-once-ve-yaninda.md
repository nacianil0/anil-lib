---
article_id: article_5d9c2ab7-64f1-4e83-8b70-2c1fa9d6e05a
title: "Klasik Makine Öğrenmesi Turu: LLM'den Önce ve Yanında"
slug: klasik-makine-ogrenmesi-turu-llmden-once-ve-yaninda
category: foundations
level: advanced
reading_order: 97
summary: "Birkaç yüz karar ağacı sinir ağlarını hangi tablolarda ve neden geçer, bu üstünlük ne zaman biter? Dört klasik yöntem, veri hakkında yaptıkları varsayım ve o varsayımın bozulduğu yer üzerinden okunuyor."
tags:
  - klasik-ml
  - karar-agaclari
  - destek-vektor-makineleri
  - kumeleme
  - taban-cizgisi
content_hash: sha256:7b0cb69931d5d2d644e4c85fc3e973ec5ffc0c2a2b7345a72b1875598a082d2b
classification_version: 1
classification_batch: 23
revised_at: "2026-12-24"
revision_note: "Düzeldi: k ayarı toplam hatayı da değiştirir; döndürünce ağlar iyileşmez, ağaçlar düşer; yüzlerce ağacın toplamı okunmaz. Ağaçların üstünlüğü 2022 tarihiyle, 2026'daki durumla yazıldı."
---
## Aynı muhasebe, farklı varsayım

2022'de Léo Grinsztajn ve iki arkadaşı, tablo verisinde yüzlerce karar ağacından kurulu toplulukları sinir ağlarıyla karşılaştırdı ve ağaçların önde olduğunu gördü. Sonra bu tablolardan, bütün sütunları sayı olan bir grubu rastgele döndürdüler: her yeni sütun eskilerin geri çevrilebilir bir karışımı oldu, yani bilgi eksilmedi. Sıralama tersine döndü.

Döndürmenin bozduğu şey, ağaçların veri hakkındaki varsayımıydı: her sütun tek başına bir şey anlatır. **Her yöntemin kimliği, verinin biçimi hakkında yaptığı varsayımdır.** Tutmayan varsayımın bedeli çoğu zaman örnekle ödenir. 96\. makaledeki muhasebe, yani yanlılık ile oynaklığın dengesi, bütün yöntemlerde geçerlidir; yöntemden yönteme değişen, bu varsayımdır.

## Hiç eğitilmeyen yöntem

Yeni bir örneği sınıflandırmak için eğitim kümesindeki en yakın örneği bul ve onun etiketini ver. Eğitim yok; bütün maliyet sorgu anında. Hiçbir parametre ayarlanmadığı için işin tamamını varsayım üstlenir: **yakındaki noktalar aynı etikete sahiptir**.

Bu kadar basit bir kural ne kadar iyi olabilir? Thomas Cover ve Peter Hart 1967'de onu **Bayes hatası** ile karşılaştırdı: dağılımı tam olarak bilen, dolayısıyla yapılabilecek en iyi kararı veren bir kuralın hata oranı. O kural da yanılır, çünkü aynı girdi her zaman aynı etiketi taşımaz. Bütün ölçümleri aynı olan 100 kişi düşün; 95'i A, 5'i B sınıfından olsun. Dağılımı bilen kural hepsine A der ve yüzde 5 yanılır. Bu, 2\. makaledeki indirgenemez hatadır.

En yakın komşu bu oranı bilmez. Örnek sayısı sonsuza giderken en yakın komşu sorgunun tam üstüne gelir; kural da bu 100 kişiden rastgele birinin etiketini söylemiş olur. Hata, iki bağımsız çekilişin farklı çıkmasıdır: sorgu A, komşu B (0,95 × 0,05) ya da sorgu B, komşu A (0,05 × 0,95). Toplam yüzde 9,5. İki kat, iki çekilişten gelir. İki çekiliş birden B çıktığında hata olmadığı için de tam iki kata ulaşılmaz.

En iyi hata yüzde 10 ise aynı hesap yüzde 18, yüzde 25 ise yüzde 37,5 verir. Cover ve Hart'ın kanıtladığı sınır bunu genelleştirir: sonsuz örnekte en yakın komşunun hatası Bayes hatasının **iki katını** aşmaz. Tersinden okursan, sonsuz veriye bakan hiçbir kural, tek bir komşuya bakanın hatasını yarıdan fazla azaltamaz.

Elindeki veri sonlu olunca "en yakın"ın hangi cetvelle ölçüldüğü belirleyici olur. Üç kişi al: A 30 yaşında ve 50.000 lira kazanıyor; B 60 yaşında, 50.100 lira; C 31 yaşında, 52.000 lira. Geliri lirayla yazarsan A'nın en yakını B'dir (uzaklık 104'e karşı 2.000). Bin lirayla yazarsan C olur (30,0'a karşı 2,2). Veri aynı, yalnız birim değişti ve cevap da değişti.

Boyut arttıkça varsayım zayıflar. Her eksen ayrı bilgi taşıyorsa, en yakın komşuyla en uzak komşu arasındaki fark uzaklıkların kendisine göre küçülür. Birim küpe attığım 1.000 rastgele noktada fark, en yakın uzaklığın 2,9 katından (10 boyut) yüzde 12'sine (1.000 boyut) indi. 43\. makaledeki 768 boyutlu arama yine de çalışır, çünkü o vektörlerin eksenleri birbirinden bağımsız değildir.

Yöntemin tek ayarı k, yani kaç komşuya bakılacağıdır. k = 1'de karar tek bir örneğe bağlıdır: yanlılık düşük, oynaklık yüksek, gürültülü tek bir etiket doğrudan yanlış cevaba çevrilir. k büyüdükçe karar bir bölgenin çoğunluğuna dayanır: oynaklık düşer, ama sınıf sınırı bulanıklaştığı için yanlılık artar. Toplam hata bu yüzden önce azalır, sonra büyür. Kendi denememde 200 örnek tek bir eksene yayılıyor, sınıf eksen boyunca dört eşit şeritte değişiyor, etiketlerin yüzde 10'u bozuk. Hata k = 1'de yüzde 18, k = 9'da yüzde 12, k = 121'de yüzde 49 çıktı: 121 komşu birkaç şeride birden yayılır ve çoğunluk artık sorgunun şeridini göstermez. Aranan k en küçük toplamı verendir ve yöntemin görmediği örneklerde seçilir.

## Marj: hangi çizgi

İkinci aile, iki sınıfı ayıran bir yüzey arar. Örnekler hatasız ayrılabiliyorsa böyle sonsuz sayıda yüzey vardır; hangisi seçilmeli? 1960'lardan beri bilinen cevap, iki sınıfa olan en küçük uzaklığı en büyükleyen yüzeydir, yani **marj**ı en geniş olanı. Yeni örnekler eskilerin yakınına düşer; yüzey iki sınıfa da uzaksa küçük bir kayma etiketi değiştirmez.

96\. makaledeki gradyan inişi, doğrusal ayrılabilen veride ve çapraz entropi gibi üstel biçimli bir kayıpla kendiliğinden aynı ayırıcıya yaklaşıyordu. Aynı çözüm, biri açık bir eniyileme hedefi olarak, öbürü bir yordamın örtük tercihi olarak.

Gerçek veride sınıflar iç içe geçer ve hatasız ayıran bir yüzey bulunmaz. Corinna Cortes ile Vladimir Vapnik'in 1995'teki katkısı buradadır. **Yumuşak marj**da bazı örneklerin marjı aşmasına bir bedel karşılığında izin verilir; bedeli C adlı bir ayar belirler. C, en yakın komşudaki k gibi yanlılıkla oynaklığı dengeler, ama ters yönde: büyükse yüzey tek tek örneklere yapışır, küçükse kabalaşır.

Çözüm yalnızca marjın kenarındaki ve onu aşan örneklere bağlıdır; geri kalan bütün veri silinse aynı yüzey çıkar. Bu örneklere destek vektörü, yönteme de destek vektör makinesi (SVM) denir. Sınıflar iyi ayrılıyorsa destek vektörleri birkaç tanedir, iç içe geçtikçe çoğalır. Hatasız ayrılan veride beklenen test hatası, beklenen destek vektörü sayısının örnek sayısına oranını aşmaz. Bu sınırda sütun sayısı hiç geçmez; yöntemin çok sütunlu veride kullanılabilmesinin gerekçesi budur.

Bazı sınıfları ise hiçbir düz yüzey ayıramaz. (1; 1) ile (−1; −1) bir sınıf, (1; −1) ile (−1; 1) öbür sınıf olsun: düzlemde bunları ayıran bir doğru yoktur. Her noktayı (x₁²; √2·x₁x₂; x₂²) ile üç boyuta taşı. Ortadaki sayı ilk sınıfta 1,41, ötekinde −1,41 olur ve tek bir düzlem yeter.

Büyük bir uzaya taşımak pahalıdır, ama gerekmez. Eniyileme problemi noktaların yalnızca ikili **nokta çarpımlarını** kullanır (91\. makalenin işlemi) ve bu sayı kısa yoldan bulunabilir. (1; 2) ile (3; 4)'ün nokta çarpımı 11'dir, karesi 121. Aynı iki noktayı üç boyuta taşıyıp orada çarparsan 9 + 48 + 64 = 121, yine aynı sayı çıkar. O çarpımı yeni uzaya gitmeden hesaplayan bir fonksiyon yazmak yeterlidir; adı **çekirdek** (kernel).

Yöntemin varsayımı da çekirdekte yazılıdır: onun tanımladığı uzayda örneklerin çoğu geniş bir marjla ayrılır. Yaygın Gauss çekirdeği, en yakın komşu gibi, yakın olanı benzer sayar; ne kadar yakın olduğunu veriden ayarlanan bir genişlik belirler.

Eğitim problemi dışbükeydir, yani küçültülen sayının yüzeyinde tek bir çukur vardır. Çözücü yakınsadığı sürece nereden başlarsa başlasın aynı yüzeye varır.

## Eksene paralel dilimler

Karar ağacı veriyi sorularla böler: "Gelir 40 binden az mı?" Her düğümde tek bir **özniteliğe**, yani tablonun tek bir sütununa (yaş, gelir, gün sayısı) bir eşik koyar, veriyi ikiye böler, her parçada tekrarlar. Varsayımı da budur: hedef, **eksene paralel dilimlerde parçalı sabittir**. Tablo, tek tek sütunlara konan eşiklerle, içinde cevabın değişmediği kutulara ayrılabilir.

Hangi eşiğin seçileceğini Ross Quinlan 1986'da 94\. makaledeki entropiye bağladı: karışıklığı en çok azaltan. Elinde 5 A ve 5 B varsa entropi 1 bittir. Bir eşik bunları 4 A ile 1 A + 5 B diye ayırırsa geriye ortalama 0,4 × 0 + 0,6 × 0,65 = 0,39 bit kalır; kazanç 0,61. Başka bir sütundaki eşik 3 A + 2 B ile 2 A + 3 B verirse kazanç yalnızca 0,03. Ağaç ilkini seçer. Bilgi taşımayan bir sütun pek kazanç getirmediği için çoğunlukla hiç seçilmez.

Ağaç bir sütunun yalnız sırasına bakar. Geliri lirayla ya da bin lirayla yazman bölmeyi değiştirmez; 1.000.000'luk tek bir gelir de "en sağdaki" olmaktan öteye geçmez. Bu dayanıklılık girdi içindir. Tahmin edilecek fiyatlardan biri çok yanlış yazılmışsa düştüğü yaprağın ortalaması da kayar.

Tek ağaç oynaktır. Kökte iki sütun başa başsa birkaç örneğin değişmesi öbürünü seçtirir ve alttaki her bölme başka bir veri parçasında kurulur. Yanlılığı düşük, oynaklığı yüksektir. İki farklı çare var.

Leo Breiman'ın 1996'da kurduğu **torbalama** (bagging) oynaklığa saldırır: veriden yerine koyarak birçok örneklem çek, her birinde ayrı ağaç yetiştir, tahminleri ortala. Ortalama almak oynaklığı düşürür, yanlılığa dokunmaz. Ama ağaçların ortak yanılgısı ortalamada birbirini götürmez. İkişer ikişer korelasyonları 0,5 ise bin ağaç bile oynaklığı tek ağacınkinin yarısının altına indiremez; 0,1 ise onda birine kadar iner. Breiman'ın 2001'de yayımladığı rastgele orman bu tabanı düşürür: her bölmede yalnızca rastgele seçilmiş birkaç öznitelik denenir, böylece ağaçlar birbirine daha az benzer ve ortalamanın kazancı büyür.

Jerome Friedman'ın 2001'de yayımladığı **gradyan artırma** (gradient boosting) ise yanlılığa saldırır: ağaçlar sırayla yetiştirilir ve her yeni ağaç, o ana kadarki topluluğun **kalan hatasına** uydurulur. Hedefler 10, 20 ve 60, ilk tahmin üçü için de 30 olsun. Kalan hatalar −20, −10 ve 30'dur; sıradaki ağaç bu üç sayıyı tahmin etmeyi öğrenir ve sonucu toplama eklenir.

Adındaki gradyan da bu sayılardır. Karesel kaybın yarısının tahmine göre türevini alıp işaretini çevirirsen hedef eksi tahmin, yani kalan hata çıkar. 95\. makalede adım atan ağırlıklardı, burada her örneğin tahmininin kendisi. Tianqi Chen ve Carlos Guestrin'in 2016'da sunduğu XGBoost bu fikri ölçeklenebilir bir sisteme çevirdi.

İki çare ağaç sayısını ayarlarken ayrışır. Torbalamada ağaçlar birbirinden habersiz yetişir; sayıyı artırmak genellikle zarar vermez, yalnız bir yerden sonra kazandırmaz. Artırmada her ağaç öncekilerin hatasına bakar; gerçek örüntü bitince sıra etiketteki gürültüye gelir ve fazladan ağaç aşırı öğrenmeye götürebilir.

Ailenin en somut sınırı da varsayımından çıkar. Ağaç, çıktı olarak yapraklarına düşen eğitim örneklerinin ortalamasını verir; eğitimde görülen aralığın dışındaki bir girdi için en yakın yaprağın sabitini söyler. En büyüğü 100 metrekare olan evlerle eğitilmiş bir ağaç, 500 metrekarelik eve gördüğü en büyük evlerin ortalama fiyatını biçer. Yani ağaçlar **dışarı doğru uzatamaz**. Doğrusal bir model eğimi izler; ilişki orada da doğrusalsa doğru cevabı verebilir.

## Etiketsiz veri: k-ortalamalar

Dördüncü aile etiket kullanmıyor, veride yapı arıyor. Stuart Lloyd'un 1957'de yazıp 1982'de yayımladığı yordam şöyle: k merkezi başlat, her noktayı en yakın merkeze ata, merkezleri kendi noktalarının ortalamasına taşı, tekrarla. Buradaki k küme sayısıdır ve onu sen verirsin. 43\. makalede bu yordam vektörleri bölüp yalnızca yakın kümelere bakmaya yarıyordu.

Küçültülen sayı, noktaların merkezlerine olan karesel uzaklıklarının toplamıdır. Hiçbir adım bu toplamı büyütmez, ama yordam en küçüğüne varmadan durabilir. Örnek olarak eni 10, boyu 1 olan bir dikdörtgenin dört köşesini iki kümeye ayır. Merkezleri sol kenarın iki ucundan başlatırsan yordam alt ve üst kenarı küme yapar ve toplam 100'de takılır. Birini sol, birini sağ kenardan başlatırsan sol ve sağ kenarı bulur; toplam 1'dir. Problem iki kümede bile NP-zordur: en iyi kümelemeyi her durumda makul sürede bulan bir yöntem bilinmiyor.

David Arthur ve Sergei Vassilvitskii'nin 2007'de sunduğu k-ortalamalar++ yalnızca **başlangıcı** değiştiriyor. İlk merkez rastgele seçilir, sonrakiler mevcut merkezlere uzaklığın karesiyle orantılı olasılıkla. Dikdörtgende ilk merkez bir köşeyse öbür köşelerin karesel uzaklıkları 1, 100 ve 101'dir; kötü başlangıcı seçme olasılığı üçte birden 202'de bire iner. Bir güvence de gelir: beklenen toplam, en iyi kümelemenin logaritma k mertebesinde bir katını aşmaz. Düz yordamda böyle bir tavan yoktur.

Varsayım atama adımında gizlidir. Her nokta en yakın merkeze gidince iki küme arasındaki sınır, merkezlerin tam ortasından geçen düz bir çizgi olur. Kümeler merkez çevresinde, yaklaşık küresel ve benzer yayılımda topaklar sayılır. Uzun ve ince kümeler ya da iç içe geçmiş halkalar bu ölçüte göre "kötü" görünür; yöntem onları bulamaz, çünkü aradığı şey onlar değil.

Etiketsiz verinin ikinci klasik aracı, 92\. makaledeki özvektörlerle verinin en çok yayıldığı birkaç yönü tutup gerisini atar. Temel bileşen çözümlemesi (PCA) denen bu yöntem **eksenleri** değiştirir, k-ortalamalar **noktaları** gruplar. İkisi sık sık art arda kullanılır, ama eksen atmak uzaklığı ancak küçültebilir. İki kümeyi ayıran tek eksen atılırsa kümeler üst üste düşer; verinin en çok yayıldığı yön de kümeleri ayıran yön olmak zorunda değildir.

| Yöntem | Varsayımı | Bozulduğu yer |
|---|---|---|
| En yakın komşu | Yakın olan aynı etikettedir | Ölçü anlamsızsa, bağımsız boyut çoksa |
| Destek vektör makinesi | Çekirdeğin uzayında örneklerin çoğu geniş marjla ayrılır | Çekirdek ya da genişliği veriye uymuyorsa |
| Ağaç toplulukları | Cevap tek tek sütunlardaki eşiklerle bölünür | Sütunlar tek başına anlam taşımıyorsa, eğitim aralığının dışında |
| k-ortalamalar | Kümeler merkez çevresinde topaktır | Uzun, ince ya da iç içe kümelerde |

## Tablo verisinde ağaçlar neden öne geçti

Görüntüde tek bir piksel pek bir şey söylemez; anlam, komşu piksellerin birlikte oluşturduğu desendedir. Orada doğru varsayımı, komşu pikselleri birlikte okuyan bir sinir ağı yapar; tek piksele eşik koyan ağaç yapmaz. Tabloda ise satırlar kayıt, sütunlar özniteliktir ve "gelir" tek başına bir şey söyler.

Girişteki çalışmada Grinsztajn, Edouard Oyallon ve Gaël Varoquaux, tablo verisinin belirgin özelliklerini taşıyan 45 küme seçti. Ağaç topluluklarını ve her tabloda sıfırdan eğitilen sinir ağlarını aynı hiperparametre arama bütçesiyle karşılaştırdılar; hiperparametre, ağaç sayısı ya da öğrenme oranı gibi eğitimden önce seçilen ayardır. Orta ölçekli, yani yaklaşık 10 bin satırlık bu tablolarda ağaç toplulukları önde kaldı. Sonra veriyi bilerek bozup farkın nereden geldiğini aradılar. Bu parçada yalnız sayısal öznitelikli 16 sınıflandırma kümesine baktılar ve bulgularının farkı kısmen açıkladığını yazıyorlar.

Birinci bulgu hedefin biçimiyle ilgili. Her örneğin etiketini yakınlarının ağırlıklı ortalamasına çekip hedefi yumuşattıklarında ağaçların doğruluğu belirgin biçimde düştü, sinir ağlarınınki neredeyse etkilenmedi. 49.900 lirada ret, 50.100 lirada onay gibi keskin bir eşik ağaç için tek bölmedir; yumuşak geçişlere yatkın bir ağ onu zor kurar. Keskinlik silinince ağacın üstünlüğü de azalır.

Öbür iki bulgu aynı nedene çıkıyor. Özniteliklerin yarısına kadarı en önemsizinden başlanarak atıldığında ağaçlar pek etkilenmedi, ama düz ağlarla (çok katmanlı ağ ve ResNet) aradaki fark daraldı: boş, yani bilgi taşımayan sütunlar o ağları daha çok yoruyordu. Veri rastgele döndürüldüğünde ise sıralama tersine döndü. ResNet'in doğruluğu yerinde kaldı, ağaçlarınki düştü.

Bir öğrenme yordamı **döndürmeye göre değişmez** ise, özniteliklere bir döndürme uygulanıp aynı eğitim tekrarlandığında sonuç değişmez. Düz ağlar böyledir, çünkü ilk katman girdiyi ağırlıklarla çarpar ve ikisi birlikte dönünce çarpım aynı kalır. (3; 1) ile (1; 0)'ın nokta çarpımı 3'tür; ikisini de 45 derece döndür, (1,41; 2,83) ile (0,71; 0,71) yine 3 verir. Döndürülmüş veride aynı işi görecek ağırlıklar hep vardır ve rastgele başlangıç hiçbir yönü yeğlemez. (Adam ve sütunları ayrı ayrı ölçeklemek bu eşitliği biraz bozar.)

Kulağa üstünlük gibi gelen bu özellik tabloda bir eksiktir. Değişmez bir ağ hangi yönlerin sütun olduğunu bilmez; boş bir sütunu yok sayabilmek için önce onu örneklerden bulmak zorundadır. Ağaç her bölmede tek bir özniteliğe baktığı için bu bilgiyi hazır getirir.

İkisini birlikte görmek için küçük bir deneme yaptım. 100 satırlık bir tabloda sınıfı tek bir sütundaki eşik belirliyor, yanında 100 boş sütun duruyor. 20 tekrarın ortalamasında tek ağaç yüzde 99,5 doğruluğa ulaştı, küçük bir sinir ağı yüzde 74,1'de kaldı. Aynı tabloyu rastgele döndürünce ağaç yüzde 55,4'e düştü, ağ yüzde 74,0'da kaldı.

![İki panelde aynı on iki kurgusal nokta: dolu daireler bir sınıf, boş daireler öbür sınıf. Solda sınıflar dikey bir sınırın iki yanında altı çift hâlinde durur ve tek dikey çizgi onları ayırır; altında “1 bölme yeter” yazar. Sağda noktalar 45 derece döndürülmüştür, gerçek sınır kesikli bir köşegendir. Ağacın yatay ve dikey bölmeleri köşegeni izleyemediği için araya altı ayrı çizgi girer; altında “en az 6 bölme gerekir” yazar.](assets/uc-bulgu-ve-donme.svg "Şekil 1 — Döndürme, tek bölmeyi merdivene çevirir")

Şekil 1 ağacın neden düştüğünü iki sütunla gösteriyor. Solda iki sınıf tek bir özniteliğin eşiğiyle ayrılıyor. Sağda aynı veri 45 derece döndürülmüş: sınır artık köşegen ve eksene paralel bölmelerle ancak basamak basamak izlenebiliyor. Her bölme eldeki verinin daha küçük bir parçasına baktığı için sonlu veride merdiven hem kaba hem oynak olur. Bedel yine örnektir: tek eşikli böyle bir veride ağaç 200 örnekle yüzde 99,7'yi bulurken, 45 derece döndürülmüş hâlinde 20.000 örnekle ancak yüzde 99,6'ya vardı (kendi denemem).

Tablo verisinde sütunların **kendisi** anlamlıdır: "yaş", "gelir", "gün sayısı" ayrı ayrı şeylerdir ve karışımları çoğu zaman anlamsızdır. Döndürmeye göre değişmeyen bir yordam bu bilgiyi baştan atar; eksene paralel bölen bir yordam onu kullanır.

## Tek cümlelik cevap yok

Buradan "tablo verisinde ağaç kullan" kuralı çıkmıyor. Ravid Shwartz-Ziv ile Amitai Armon 2022'de tablo için önerilmiş dört derin modeli 11 kümede XGBoost'la karşılaştırdı. Kümelerin 9'u bu modellerden üçünün makalelerinden, üçer üçer alınmıştı. Modeller kendi getirdikleri kümelerde 9'da 6 kez XGBoost'u geçiyor, dışına çıkınca geriliyor. Yazarların sayımıyla 11 kümenin 8'inde XGBoost, o kümeyi kendi makalesinde kullanmamış derin modellerin hepsinden iyi. Kümeleri yöntemin sahibi seçtiyse sonuç biraz da o seçimi ölçer. Yine 11 kümenin 8'inde, derin modellerle XGBoost'un **birlikte** kullanıldığı topluluk yalnız XGBoost'tan iyi. Yani iki aile aynı hataları yapmıyor.

Duncan McElfresh ve arkadaşları 2023'te 19 algoritmayı 176 kümede karşılaştırdı ve tartışmanın kendisine itiraz etti: kümelerin şaşırtıcı biçimde büyük bir kısmında ya iki aile arasındaki fark önemsiz ya da gradyan artırmanın hiperparametrelerini hafifçe ayarlamak aile seçiminden daha çok fark ettiriyor. Ağaçların belirgin biçimde öne çıktığı yer düzensiz sütunlar. Çoğu gelirin 30–60 bin, birkaçının milyon olduğu bir sütun düşün: ağaç için milyon yalnız en sağdaki değerdir, ağda ise o birkaç sayı çarpımları ve gradyanı ele geçirebilir.

Aynı soruya üç çalışma üç farklı cevap veriyor gibi görünüyor. Oysa üçü aynı soruyu sormuyor. Grinsztajn yaklaşık 10 bin satırda iki aileyi eşit bütçeyle yarıştırıyor: ağaçlar önde. Shwartz-Ziv ile Armon önerilmiş modelleri kendi kümelerinin dışında sınıyor: üstünlükleri taşınmıyor. McElfresh 176 kümede farkın büyüklüğüne bakıyor: sık sık önemsiz ya da ayarın kazandırdığından küçük. Cevaplar çelişmiyor; kapsamları farklı. Hangisinin senin tablona uyduğunu ölçümün koşulu söyler.

Varsayım başka yoldan da edinilebilir. Noah Hollmann ve arkadaşlarının 2023'te sunduğu TabPFN, sentetik tablolar üzerinde bir kez eğitilmiş bir transformer'dır. Yeni bir tablo, etiketli satırlarıyla girdiye konur ve cevap tek ileri geçişte çıkar. 23\. makaledeki örnekle öğrenmenin düzeni burada da var: örnekler girdide durur, ağırlıklar değişmez. Fark, modelin yalnız bu iş için eğitilmiş olması. Sentetik tablolar, az sayıda nedenin sütunları doğurduğu basit yapılardan üretiliyor ve yazarlar başarının bu seçime sıkı sıkıya bağlı olduğunu söylüyor. Yani model bir tablonun neye benzediğini senin satırlarından değil, daha önce gördüğü tablolardan biliyor. 2023 sürümü pratikte üç bin satırla sınırlıydı. Ekibin 2025'te yayımladığı sürüm 10.000 satıra ve 500 sütuna çıktı.

Aralık 2026 itibarıyla ağaçların 2022'deki üstünlüğü genel bir kural olarak geçerli değil. 142 kümelik BeyondArena karşılaştırmasında (yazarları arasında TabPFN'i ve RealMLP'yi geliştirenler de var) önceden eğitilmiş tablo modelleri yüz bin satıra kadar yarışıyor ya da öne geçiyor. Daha büyük ya da satırları birbirine bağlı tablolarda ağaçlar ve sıfırdan eğitilen ağlar önde. Bütün kümeler birlikte sıralanınca birinci, ölçüye göre değişiyor. İkili karşılaştırmaları kimin kazandığına bakan Elo puanında ayarlanmış bir ağ topluluğu, RealMLP önde; en iyi sonuca ortalama uzaklıkta önceden eğitilmiş modeller. RealMLP ilk katmandan önce her sütunu öğrenilen ayrı bir çarpandan geçiriyor; boş bir sütunu tek sayıyla kısabiliyor. Sütunların ayrı ayrı anlamlı olduğu bilgisi artık yalnız ağaçlarda değil.

## Taban çizgisi kültürü

Dört nokta düşün; ikisinin etiketini gördün. Görmediğin ikisi için dört olası etiketleme var. Dördü de eşit olasılıklıysa gördüklerin onlar hakkında hiçbir şey söylemez: hangi kuralı kullanırsan kullan, ortalamada yarı yarıya yanılırsın. David Wolpert'in 1996'da yayımladığı sonuç bunu genelleştiriyor: bütün olası hedef fonksiyonlar üzerinde ortalandığında, eğitimde görülmeyen noktalarda hiçbir öğrenme algoritması bir diğerinden iyi değildir. Sonucun pratikteki okuması "her yöntem eşittir" değil; bir yöntemi diğerine tercih etmenin **her zaman** veri hakkında bir varsayıma dayandığıdır.

Varsayımın tuttuğunu da ancak karşılaştırarak görürsün. Yeni bir yöntemin değeri, **iyi ayarlanmış** bir klasik taban çizgisine, yani karşılaştırma için konan bilinen bir yönteme göre ölçülür. Ayarlanmamış bir taban çizgisini geçmek bir sonuç değildir.

Manuel Fernández-Delgado ve arkadaşlarının 2014'te yayımladığı tarama, 17 aileden 179 sınıflandırıcıyı 121 veri kümesinde çalıştırdı ve rastgele ormanı ilk sıraya koydu: en iyi sürümü, her kümede ulaşılabilen en yüksek doğruluğun ortalama yüzde 94,1'ini alıyor. İkinci sıradaki Gauss çekirdekli destek vektör makinesi yüzde 92,3 alıyor ve aradaki 1,8 puanlık fark istatistiksel olarak anlamlı değil. Michael Wainberg ve iki arkadaşı 2016'da birinciliğin kendisine itiraz etti: ayrı bir sınama kümesi tutulmamış, hata veren denemeler de dışarıda bırakılmıştı.

Doğruluğun yanında üç soru daha seçimi belirler. İlki, kaç örneğin olduğu. Birkaç bin satırda sıfırdan eğitilen esnek bir ağın sorunu parametre sayısı değil, tablonun sütun düzenini o kadar az örnekten çıkarmak zorunda kalmasıdır. Ağaç bu düzeni hazır getirir, önceden eğitilmiş model başka tablolardan. Elinde yalnız onlarca etiketli satır varsa bir dil modeli bile aday olur. 2023'teki TabLLM çalışması her satırı bir cümleye çevirip dil modelini az sayıda örnekle ayarladı; kümelerin çoğunda 256 örneğe kadar ağaç topluluklarıyla başa baş ya da onlardan iyiydi. Buradaki varsayım sütunun adındadır: model "yaş"ın ve "gelir"in ne demek olduğunu okuduğu metinlerden bilir.

İkincisi, tahminin ne kadar ucuz olması gerektiği. BeyondArena'da tahmin süresi ile doğruluk arasındaki en iyi dengeyi CatBoost adlı bir gradyan artırma kitaplığı kuruyor. Önceden eğitilmiş tablo modelleri belirgin biçimde daha yavaş; en yakın komşu gibi, eğitim örneklerini tahmin anında işliyorlar. Üçüncüsü, kararın nasıl açıklanacağı. Tek sığ bir ağaç okunur: bir kredi kararının hangi eşikten geçtiğini gösterir, ama oynaktır. Yüzlerce ağacın toplamı genellikle daha doğrudur ve okunmaz. Gerekçe göstermek zorundaysan sığ ağacı seçip doğruluktan ödemen gerekebilir.

## Kaynakça

- Grinsztajn, L., Oyallon, E. & Varoquaux, G. (2022). *Why do tree-based models still outperform deep learning on typical tabular data?* NeurIPS 2022, Datasets and Benchmarks Track. [Bağlantı](https://openreview.net/forum?id=Fp7__phQszn)
- Cover, T. M. & Hart, P. E. (1967). *Nearest neighbor pattern classification*. IEEE Transactions on Information Theory 13(1), 21–27. [Bağlantı](https://doi.org/10.1109/TIT.1967.1053964)
- Cortes, C. & Vapnik, V. (1995). *Support-vector networks*. Machine Learning 20(3), 273–297. [Bağlantı](https://doi.org/10.1007/BF00994018)
- Quinlan, J. R. (1986). *Induction of decision trees*. Machine Learning 1(1), 81–106. [Bağlantı](https://doi.org/10.1007/BF00116251)
- Breiman, L. (1996). *Bagging predictors*. Machine Learning 24(2), 123–140. [Bağlantı](https://doi.org/10.1007/BF00058655)
- Breiman, L. (2001). *Random Forests*. Machine Learning 45(1), 5–32. [Bağlantı](https://doi.org/10.1023/A:1010933404324)
- Friedman, J. H. (2001). *Greedy function approximation: A gradient boosting machine*. The Annals of Statistics 29(5), 1189–1232. [Bağlantı](https://doi.org/10.1214/aos/1013203451)
- Chen, T. & Guestrin, C. (2016). *XGBoost: A Scalable Tree Boosting System*. KDD 2016, 785–794. [Bağlantı](https://doi.org/10.1145/2939672.2939785)
- Lloyd, S. P. (1982). *Least squares quantization in PCM*. IEEE Transactions on Information Theory 28(2), 129–137. [Bağlantı](https://doi.org/10.1109/TIT.1982.1056489)
- Aloise, D., Deshpande, A., Hansen, P. & Popat, P. (2009). *NP-hardness of Euclidean sum-of-squares clustering*. Machine Learning 75(2), 245–248. [Bağlantı](https://doi.org/10.1007/s10994-009-5103-0)
- Arthur, D. & Vassilvitskii, S. (2007). *k-means++: The Advantages of Careful Seeding*. SODA 2007, 1027–1035. [Bağlantı](https://theory.stanford.edu/~sergei/papers/kMeansPP-soda.pdf)
- Shwartz-Ziv, R. & Armon, A. (2022). *Tabular data: Deep learning is not all you need*. Information Fusion 81, 84–90. [Bağlantı](https://doi.org/10.1016/j.inffus.2021.11.011)
- McElfresh, D., Khandagale, S., Valverde, J., Prasad C, V., Ramakrishnan, G., Goldblum, M. & White, C. (2023). *When Do Neural Nets Outperform Boosted Trees on Tabular Data?* NeurIPS 2023, Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/f06d5ebd4ff40b40dd97e30cee632123-Abstract-Datasets_and_Benchmarks.html)
- Hollmann, N., Müller, S., Eggensperger, K. & Hutter, F. (2023). *TabPFN: A Transformer That Solves Small Tabular Classification Problems in a Second*. ICLR 2023. [Bağlantı](https://arxiv.org/abs/2207.01848)
- Hollmann, N., Müller, S., Purucker, L., Krishnakumar, A., Körfer, M., Hoo, S. B., Schirrmeister, R. T. & Hutter, F. (2025). *Accurate predictions on small data with a tabular foundation model*. Nature 637(8045), 319–326. [Bağlantı](https://doi.org/10.1038/s41586-024-08328-6)
- Purucker, L., Tschalzev, A., Erickson, N., Blayer, G., Holzmüller, D., Arazi, A. ve ark. (2026). *Beyond IID: How General Are Tabular Foundation Models, Really?* [Bağlantı](https://arxiv.org/abs/2606.30410)
- Holzmüller, D., Grinsztajn, L. & Steinwart, I. (2024). *Better by Default: Strong Pre-Tuned MLPs and Boosted Trees on Tabular Data*. [Bağlantı](https://arxiv.org/abs/2407.04491)
- Wolpert, D. H. (1996). *The Lack of A Priori Distinctions Between Learning Algorithms*. Neural Computation 8(7), 1341–1390. [Bağlantı](https://doi.org/10.1162/neco.1996.8.7.1341)
- Fernández-Delgado, M., Cernadas, E., Barro, S. & Amorim, D. (2014). *Do we Need Hundreds of Classifiers to Solve Real World Classification Problems?* Journal of Machine Learning Research 15(90), 3133–3181. [Bağlantı](https://jmlr.org/papers/v15/delgado14a.html)
- Wainberg, M., Alipanahi, B. & Frey, B. J. (2016). *Are Random Forests Truly the Best Classifiers?* Journal of Machine Learning Research 17(110), 1–5. [Bağlantı](https://jmlr.org/papers/v17/15-374.html)
- Hegselmann, S., Buendia, A., Lang, H., Agrawal, M., Jiang, X. & Sontag, D. (2023). *TabLLM: Few-shot Classification of Tabular Data with Large Language Models*. AISTATS 2023. [Bağlantı](https://arxiv.org/abs/2210.10723)
