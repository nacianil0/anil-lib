---
article_id: article_2a73f0c5-9b41-4e8e-b6d2-5c1e4a8f7d20
title: "Robotik ve Somutlaşmış Yapay Zekâ"
slug: robotik-ve-somutlasmis-yapay-zeka
category: multimodal-and-future
level: advanced
reading_order: 111
summary: "Metin ve görüntüyle eğitilmiş bir model bir robot kolunu sürmeye başlayınca bildiklerinin hangi kısmı işe yarar? Eylemin sayıya nasıl döküldüğünü, neyin aktarılıp neyin aktarılmadığını ve robot verisinin neden kıt olduğunu anlatır."
tags:
  - robotik
  - somutlasmis-yapay-zeka
  - eylem-arayuzu
  - veri-kitligi
  - benzetim
content_hash: sha256:b5557a76f2352702f863be7d3821d0109ced55d103185b38e76084cee1487a9b
classification_version: 1
classification_batch: 27
revised_at: "2026-12-24"
revision_note: "Saniyede 50'nin bakış değil komut sıklığı olduğu, görülmüş görevlerdeki eşitliğin \"katkı yok\" demek olmadığı ve hareketin yalnız gerçek robottan öğrenilmediği düzeltildi."
---
## Kavşaktan konuma

Bir robot koluna "kırmızı kalemi oyun kumandasına it" deniyor. Bu robotun kayıtlarında ne kalem var ne kumanda, yalnız küçük bloklar. Kol yine de doğru kaleme gidiyor ve itiyor. Kalem yuvarlanıp masadan düşüyor.

Sahne, birazdan ayrıntısına gireceğimiz RT-2 adlı modelin kendi başarısızlık örneklerinden. 110\. makalenin sınavlarında yanlış bir adımın bedeli bir ölçüt puanıydı; bardak devrilmiyordu, model bir sonraki örneğe temiz bir sayfayla başlıyordu. Burada durum bir kavşak değil bir konum, eylem de kolun ucunun birkaç santim kayması. Düşen kalemi biri yerden almadan sıradaki deneme başlamıyor.

Bir bedeni gerçek zamanda süren, eylemi dünyayı değiştiren sistemlere **somutlaşmış yapay zekâ** (embodied AI) deniyor. Metin ve görüntüyle eğitilmiş bir model böyle bir bedeni sürmeye başladığında bildiklerinin hangi kısmı işe yarar, ve eksik kalanı öğretecek veri neden bu kadar az? Kalem sahnesi iki cevabın da taslağını veriyor. Model neye uzanacağını internetten öğrenmişti. İtilen bir kalemin ne yapacağını ona kimse göstermemişti.

## Eylem arayüzü gövdeye takılınca

51\. makaledeki ev ortamında model dokuz komut şablonundan birini seçiyordu. "Isıt" dediğinde altta birkaç fiziksel hareket birden çalışıyor, model onları hiç görmüyordu. Gerçek bir kolda o hareketleri de modelin yazması gerekiyor.

2023'te yayımlanan RT-2 bunu şöyle yapıyor. Modele o anki kamera görüntüsü ve bir yönerge girer. Masada üstünde 3 yazan bir kâğıt vardır, yönerge de "elmayı 3'e götür"dür. Model sekiz sayı yazar. Üçü kolun ucunun üç yönde ne kadar kayacağını, üçü üç eksende ne kadar döneceğini, biri uçtaki tutucunun ne kadar açılacağını, biri de işin bitip bitmediğini söyler. Kol kıpırdar, kamera yeni görüntüyü yollar, model sekiz sayı daha yazar.

Bitirme komutu dışındaki yedi sayının her biri 256 eşit **kutuya ayrılıyor**, model de kutunun numarasını yazıyor. Bu işleme ayrıklaştırma (discretization) deniyor. Bir numaranın ne dediğini görmek için bir aralık varsayalım: kol bir adımda en çok 10 santim sağa ya da sola gidebiliyor olsun. Aralık 20 santimdir ve 128 yerinde durmak demektir. Üç santim sola kaymak (−3 + 10) ÷ 20 × 256 ≈ 89,6, yani 89 numaralı kutudur. Bir kutu 20 ÷ 256 ≈ 0,08 santim, yani 0,8 milimetre eder.

Her numara, modelin sözlüğünden ayrılan 256 token'dan biri. Eylem böylece metin gibi yazılıyor ve eğitim yine sonraki token'ı tahmin etmek oluyor. 81\. makalenin görüntü-dil modeli, çıktı tarafına eylemi de ekleyince **görme-dil-eylem modeli** (vision-language-action model) adını alıyor. Modelin yazdığı bir hedeftir; o hedefi eklem açılarına ve motor kuvvetine çeviren ayrı bir denetleyici vardır. Bir dil modelinin robota bağlanabilmesini kolaylaştıran da bu ara katman.

Kutulara bölmenin ikinci bir nedeni daha var. Önünde bir bardak varsa solundan da sağından da geçebilirsin. Ortalama hatasını küçültmek için tek bir sayı tahmin eden model bu iki doğru yolun ortasını seçer ve bardağa çarpar. Kutulara olasılık veren model iki yolu da yüksek tutar, sonra birini seçer. RT-2'nin öncülü RT-1'de kutuların yerine tek tepeli sürekli bir çıktı konunca, eğitimde görülmüş görevlerde başarı yüzde 97'den 68'e indi.

Geriye modelin dünyaya ne sıklıkta baktığı kalıyor. RT-2 büyüdükçe görülmemiş nesne ve ortamlarda daha iyi iş görüyor, ama her karar uzuyor: 5 milyar parametreli sürüm saniyede beş dolayında, 55 milyarlık sürüm saniyede bir ile üç karar verebiliyor. Saniyede üç kararda iki bakış arasında 333 milisaniye vardır ve o aralıkta olan biten ne görülür ne düzeltilir.

Kolun yavaş düşünen modeli beklememesi için hareket önceden yazılabilir. İlk sürümü Ekim 2024'te çıkan π₀ (pi sıfır) her bakışta tek adım değil bir **eylem öbeği** (action chunk) üretiyor: sonraki bir saniyenin 50 komutu birden. Robot ilk 25'ini yeni görüntü almadan uyguluyor, sonra model yeniden bakıyor. Yani robota saniyede 50 komut gidiyor, model ise saniyede iki kez bakıyor. Bu iki sıklığı karıştırmak kolay. Öbek sürerken masadaki tabak kayarsa robot eski planı bitirir ve serbest düşen bir cisim o yarım saniyede ½ × 9,81 × 0,5² ≈ 1,2 metre yol alır. Öbek uzadıkça hareket akar, tepki gecikir.

π₀ da hazır bir görüntü-dil modelinin üstüne kurulu. Farkı, hareketi token'larla değil, "eylem uzmanı" denen ayrı bir parçayla sürekli sayılar olarak üretmesi. Bu parça tek bir ortalama tahmin etmez. 83\. makaledeki resim üreticisi gibi gürültüden başlar, onu adım adım olası hareketlerden birine çevirir; böylece bardağın ya solundan ya sağından geçebilir. Bu seçimden token'ın ince işe yetmediği sonucu çıkmıyor. Saniyede 50 komut art arda yazılınca komşu komutlar neredeyse aynıdır; adımları tek tek kutulayan model bir öncekini kopyalayarak düşük kayba ulaşır ve bir şey öğrenmez. Aynı ekip hareketi önce sıkıştırıp sonra token'a çevirince (FAST, 2025) token yazan sürüm π₀'ın başarısına yetişti.

Demek ki arayüz üç seçimden oluşuyor: sayının neyi anlattığı, kaç basamağa bölündüğü ve modelin ne sıklıkta yeniden baktığı. Aynı 89, başka bir robotta bir eklem açısı olabilir. Üçü de dünyanın değil, tasarımın özelliğidir. Şekil 1'in son satırı, her seçimin hangi hareketi baştan kapattığını gösteriyor.

![Üç sütunlu tablo, altında iki kutu. Sütunlar metin ortamının şablonları, RT-2 ve π₀. Modelin yazdığı: dokuz şablondan biri; sekiz sayı; 50 adımlık öbek. Sayının anlamı: sayı yok; ucun kayması ve dönüşü; eklem ve tutucu hedefi. Çözünürlük: şablon içi ya da dışı; sayı başına 256 kutu; sürekli değer. Giden komut: adım adım; saniyede 1–3 ya da 5; saniyede 50. Yeniden bakma: her komuttan sonra; saniyede 1–3 ya da 5; saniyede 2. Arayüzün yasakladığı: şablon dışı hareket; iki bakış arasında düzeltme; öbek içinde düzeltme. Birinci kutu bakmadan geçen süreyi hesaplıyor: RT-2'de 333, π₀'da 500 milisaniye. İkinci kutu, biçimi kusursuz sekiz sayının bardağı devirebileceğini söylüyor.](assets/uc-eylem-arayuzu.svg "Şekil 1 — Arayüz dünyanın değil, tasarımın özelliği")

Arayüz modelin yazabileceğini de kilitliyor. RT-2 kolu sürerken yalnız eylem token'larından seçebilir, bu yüzden bozuk bir dize yazamaz. Alttaki denetleyici eklemin dayanacağı açıyı ve kolun kendine çarpıp çarpmayacağını da bilir. Bardağın orada durduğunu ikisi de bilmez. 47\. makalede şema, konum alanının bir dize olmasını zorluyor, o dizenin var olan bir şehir olmasını zorlamıyordu. Orada bedel boşa giden bir istekti; burada biçimi kusursuz sekiz sayı bardağı devirir.

## İnternetin verdiği ve vermediği

Bu arayüzün arkasına internetten öğrenmiş bir model koymak ne kazandırıyor? RT-2'nin yazarları bunu gerçek robotta, yönergelerin yüzde kaçının tamamlandığını sayarak ölçtü. Karşılaştırılan küçük model, 35 milyon parametreli RT-1. Görme parçası etiketli internet fotoğraflarıyla, yönergeyi okuyan parçası metinle önceden eğitilmişti; kolu sürmeyi yalnız robot kayıtlarından öğrendi. 12 ve 55 milyar parametreli iki RT-2 sürümü ise bütünüyle hazır bir görüntü-dil modelinden başladı. Aynı robot kayıtlarını öğrenirken internet verisiyle çalışmayı da sürdürdüler, ön eğitimde öğrendiklerini unutmasınlar diye. Yalnız robot kayıtlarıyla devam eden 55 milyarlık sürüm, görülmemiş işlerin ayrı bir ölçümünde on bir puan geride kaldı.

Eğitimde görülmüş görevlerde RT-1 yüzde 92, RT-2 sürümleri 91 ve 93 alıyor. Üçü de tavana yakın ve bu sınav aralarını ayıramıyor. İki yüz kadar yönerge var; her biri bir kez denendiyse 101\. makalenin ölçüsüyle 2,80 × √(2 × 0,92 × 0,08 ÷ 208) ≈ 0,07, yani yedi puandan küçük fark gürültüye karışır (hesap bizim). Buradan ön eğitimin görülmüş işe bir şey katmadığı sonucu çıkmaz. Fark varsa bile bu sınav onu gösteremez.

Görülmemiş nesne, arka plan ve ortamlarda tablo değişiyor: RT-1 32, RT-2'nin iki sürümü de 62. Robot verisinde hiç bulunmayan talimatlarda, örneğin "elmayı 3'e götür" ya da "muzu ikiyle birin toplamının yanına koy" dendiğinde, RT-1 ortalama 17, RT-2 sürüme göre 40 ve 60 alıyor.

Fark, Şekil 2'deki tablonun yalnız son iki satırında açılıyor. Neden? "Kalem" sözcüğü ile kalemin görüntüsü internette sayısız kez yan yana geldi; eşleşme robota gelmeden kurulmuştu. Robot kayıtlarından öğrenilen "oraya git, it" hareketi bu hazır eşleşmeye bağlanıyor ve hiç görülmemiş nesneye de uygulanabiliyor. Kalem itilince ne olacağı ise hiçbir altyazıda komut olarak yazmıyor. Yazarların sayı vermeden, gözlem olarak sıraladığı öteki başarısızlıkların çoğu da bu tarafta: nesneyi sapından tutmak, bezle silmek gibi robot verisinde olmayan hareketler, havlu katlamak gibi ince işler. Listenin son maddesi, birkaç katmanlı dolaylı akıl yürütme, anlam tarafının da sınırsız olmadığını hatırlatıyor. Yani internet modele **hangi** nesneye gidileceğini öğretiyor, o nesneye **nasıl** dokunulacağını öğretmiyor.

İnternetten herhangi bir parça almak da yetmiyor. Aynı sınavda, hazır bir görme parçasının üstüne kurulan iki model görülmemiş işlerde 12 ve 10'da kaldı. Onlarda dışarıdan gelen bilgi ağırlıkla gözdeydi. RT-2'de yönergeyi okuyan, görüntüyü tanıyan ve eylemi yazan aynı ağ.

RT-1 ile RT-2 boyca da ayrılıyor, o yüzden 32 ile 62 arasındaki fark yalnız ön eğitime yazılamaz. O'Neill ve arkadaşlarının ortak çalışması başlangıcı tek başına değiştirdi: 5 milyar parametreli aynı modeli aynı robot verisiyle ve aynı sayıda önceki kareyi göstererek iki kez eğitti. İnternet verisi bu eğitimlerin ikisine de katılmadı; daha çeşitli olan bu robot verisinde onu katmayı sürdürmek belirgin bir yarar getirmemişti. Görüntü-dil ön eğitiminden başlatılan sürüm, görülmemiş nesne, arka plan ve ortam sınavında yüzde 47, Google robotunun kendi verisinde olmayıp başka bir robotun verisinde bulunan becerilerde yüzde 48,7 aldı. Sıfırdan başlatılan sürüm yüzde 1 ve yüzde 0. Küçük RT-1 böyle bir sınavda 32 alabildiğine göre bu, "ön eğitim yoksa hiçbir şey öğrenilmez" demek değil. Beş milyar parametre, yalnız robot kayıtlarıyla doldurulamayacak kadar çok.

![Üstte üç satırlı bir tablo: fotoğrafla ön eğitimli küçük RT-1 ile görüntü-dil modelinden kurulup internet verisini görmeyi sürdüren RT-2, yüzde olarak. Eğitimde görülmüş görevler: 92; 91 ve 93. Görülmemiş nesne, arka plan, ortam: 32; iki sürümde de 62. Robot verisinde olmayan talimatlar: 17; 40 ve 60. Ortadaki kutu aynı 5 milyar parametreli modeli karşılaştırıyor: ön eğitimden başlatılınca başka robottan gelen beceride yüzde 48,7, genellemede yüzde 47; sıfırdan başlatılınca 0 ve 1. Alttaki sol kutu, internetin verdiği: hangisi kalem hangisi kumanda, hangi sembol, hangi sayı, hangi dil, hangi kişi. Sağ kutu, internetin vermediği: itilen kalemin yuvarlanması, nesneyi sapından tutmak, verisinde olmayan hareket, havlu katlamak.](assets/internetin-iki-yarisi.svg "Şekil 2 — Anlam aktarılıyor, hareket aktarılmıyor")

Eksik kalan yarı metinden ve fotoğraftan gelmiyor. Onu ancak hareketin kendisini içeren bir veri öğretebilir: robotun kendi denemeleri, başka bir robotunkiler, bir fizik simülasyonu ya da hareketi ölçülen bir insan eli.

## Verinin neden bu kadar az olduğu

RT-1'in veri kümesi on üç robotla, on yedi ay boyunca toplandı: yaklaşık 130 bin **gösterim**. 23\. makalede gösterim, isteme konan çözülmüş bir örnekti; burada bir insanın robotu uzaktan sürerek baştan sona yaptırdığı bir görevin kaydıdır. Birinin maliyeti birkaç yüz token, ötekinin maliyeti bir insanın gerçek zamanda harcadığı süredir.

Kendi hesabımız: 130.000 ÷ (13 × 17) ≈ **robot başına ayda 588 gösterim**, yani günde yirmi civarı. Çalışma bir kaydın kaç saniye sürdüğünü yazmıyor. DROID adlı açık kümede 76 bin kayıt 350 saat ediyor, kayıt başına yaklaşık 17 saniye. Aynı süreyi varsayarsak bir robot günde beş altı dakikalık hareket biriktirmiş. Günün geri kalanı veriye yansımıyor; her denemeden sonra nesneleri yerine birinin koyması gerekir.

Alanın ortak havuzu Open X-Embodiment, 34 laboratuvarın 60 ayrı veri kümesini tek biçime çeviriyor: 22 farklı gövde, 527 beceri ve bir milyondan fazla gerçek robot yörüngesi. **Yörünge**, bir denemenin adım adım kaydıdır: her an kameranın gördüğü ve robota giden komut. Gösterim, insanın sürerek ürettiği yörüngedir.

| | Ne kadar | Nasıl üretildi |
|---|---|---|
| Bir modelin ön eğitim metni (Llama 3, 2024) | 15,6 trilyon token | İnsanlar kendi sebepleriyle zaten yazmıştı |
| Alanın ortak açık robot havuzu | 1 milyondan fazla yörünge | 34 laboratuvar, 60 küme |
| Tek bir laboratuvarın kendi hattı | 130 bin gösterim | 13 robot × 17 ay |

Aradaki mesafeyi hesaplayabiliriz. Saniyede üç karar veren bir robot bir saatte 3 × 3.600 = 10.800 adım üretir; her adımda RT-2 gibi sekiz sayı yazıyorsa saat başına 86.400 sayı. 8\. makaledeki 15,6 trilyon token'ı bu birimle doldurmak 15,6×10¹² ÷ 86.400 ≈ 1,8×10⁸ robot-saati, yani gece gündüz çalışan bir robotla yaklaşık **20.600 yıl** isterdi. Bir milyon yörünge ise DROID'in kayıt süresiyle 4.600 saat eder: aynı robotun yarım yılı. Birimler birebir aynı şey değil, bir eylem sayısı bir sözcük parçası değildir ve ikisinin taşıdığı bilgi karşılaştırılamaz. Hesap yalnız büyüklük mertebesini gösteriyor.

Asıl fark tablonun sağ sütununda. Metin bir **yan üründür**: insanlar zaten yazıyordu, yazdıkları duruyordu, model sonradan geldi ve okudu. Bir yörünge yan ürün değildir. Bir insanın bir robotu, gerçek zamanda, o veri için sürmesi gerekir. Robot eklemek takvimi kısaltır ama bu bedeli düşürmez; her saatlik kayıt bir insanın bir saatini yeniden ister.

Bu bedeli ödeyenler var. π₀'ın ekibi 2024'te kendi topladığı yaklaşık 10 bin saatlik gösterimi, bildikleri en büyük robot öğrenme deneyi olarak sunuyordu. Kasım 2025'te Generalist AI, robotlarla ve ayrı veri toplama aygıtlarıyla 270 bin saate ulaştığını duyurdu. Az önceki birimle bu bile 15,6 trilyonun yaklaşık 670'te biri.

81, 82 ve 84\. makalelerde görüntü ve sesin bolluğundan yararlanıldığını gördük. Robot verisindeki kıtlık orada yok, çünkü görüntü ve ses de yan üründür. İnsanlar fotoğraf çekip altyazı yazıyor, video yükleyip konuşuyor; o eşleşmiş çiftler kimse istemeden birikiyor. Eylem böyle birikmiyor: kimse kendi eklem açılarını ya da elinin kapanma anını kaydedip yayımlamıyor.

"Ama internet havlu katlayan ellerle dolu" diyebilirsin. O videolarda hareketin görüntüsü var, komutu yok. Elin kaç santim kaydığı, hangi açıyla döndüğü, ne kadar sıktığı yazmıyor. Bu eksiği robotsuz kapatmanın iki yolu denendi. UMI'de (2024) insan, robotunkine benzer bir tutucuyu elinde taşıyor ve hareketi kaydediliyor; kaydı yine biri bu iş için üretiyor. EgoScale'de (2026) ise 20.854 saatlik insan videosunun büyük bölümünde elin ve parmakların yolunu hazır programlar görüntüden kestirdi. Kestirim gürültülüydü, ama bu videolarla ön eğitim robot elin başarısını yine de yükseltti.

## İki ucuz kaynak ve ikisinin de faturası

Bir insanı saat saat robotun başına oturtmadan hareket verisi bulmanın iki yolu daha var ve ikisi de bedava değil.

Birincisi simülasyon. Fizik kurallarını hesaplayan bir programda sanal bir robot çalıştırırsın ve binlerce kopyası aynı anda deneme yapar. Ama programdaki sürtünme, ağırlık ve ışık gerçeğini tam tutmaz. Sanal dünyanın bir açığına yaslanan politika orada puan toplar, gerçekte işe yaramaz; 13\. makaledeki vekili fazla kovalama sorununun aynısı.

**Alan rastgeleleştirmesi** (domain randomization) simülasyonu gerçeğe benzetmeye çalışmak yerine, onu o kadar çok rastgele biçimde çeşitlendirir ki gerçek dünya da o çeşitliliğin içinde bir örnek gibi görünür. Tobin ve arkadaşları fikri 2017'de görüntüde denedi: ışığı ve dokuları rastgele değişen sahnelerde eğitilen ağ, gerçek kamerada da nesnenin yerini buldu. OpenAI'daki bir ekip bunu fiziğe taşıdı. Avucunda küp döndüren beş parmaklı bir robot elin simülasyonunda, küp her denemede biraz daha ağır ya da hafif, parmaklar biraz daha kaygan ya da tutucuydu. Tek bir ayarın kestirmesini ezberleyen politika sıradaki denemede küpü düşürür. Ayakta kalan, ilk dokunuşlardan küpün nasıl davrandığını çıkarıp tutuşunu değiştirendir.

Her dünyada iş gören bir davranışı bulmak uzun sürüyor. Aynı performansa rastgeleleştirmesiz simülasyonda yaklaşık **üç yıllık**, tam rastgeleleştirilmiş simülasyonda yaklaşık **yüz yıllık** deneyimle ulaşıldı; otuz kattan fazla. Saatle bu bir buçuğa karşı elli saat, çünkü altı binden çok işlemci çekirdeği aynı anda deneme üretiyordu.

Karşılığı gerçek elde ölçüldü: küp düşmeden arka arkaya kaç kez istenen konuma döndürüldü? On denemenin ortancası, yani sıraya dizilince ortada kalan değer, tam rastgeleleştirmeyle 13, hiç rastgeleleştirmeden 0, fizik parametreleri sabit tutulunca 2. Arada kapanmayan bir fark da duruyor: 13'e ulaşan politikanın simülasyondaki ortancası 50. Simülasyon insan saatini hesap gücüyle değiştiriyor, gerçeğin tamamını vermiyor.

Gerçeği biraz ölçebiliyorsan başka bir yol var. Kaufmann ve arkadaşlarının yarış dronu simülasyonda 50 dakika eğitildi, sonra gerçek pistte yaklaşık 50 saniye uçtu. Algının ve uçuş dinamiğinin simülasyondan nerede ayrıldığı bu uçuştan ölçülüp simülasyona geri yazıldı, politika düzeltilmiş simülasyonda son hâlini aldı. Dron üç insan şampiyona karşı 25 yarışın 15'ini kazandı ve en kısa yarış süresini yaptı. Kaybettiği on yarışın dördünde rakibine, dördünde kapıya çarptı. Yazarlar sınırlarını da sayıyor: sistem çarpışmadan sonra toparlanmak üzere eğitilmedi, algısı da pistin görünüşünün eğitimdeki gibi kalacağını varsayıyor. Işık belirgin biçimde değişirse sistem başarısız olabilir; bunu denemediler.

İkinci ucuz kaynak başka robotların verisi. Burada dünya gerçek ama el başka: aynı sayı her robotta başka bir hareket demek. Open X-Embodiment bu yüzden bütün kayıtları ortak bir eylem biçimine çevirdi ve sonuç iki yönlü çıktı. Verisi az olan laboratuvarlarda, karışımla eğitilen RT-1, laboratuvarların kendi yöntemlerinin ortalama başarısını yüzde elli oranında aşıyor. Verisi bol olan robotta ise geriliyor: yalnız o robotun verisiyle 92 alan mimari, dokuz gövdelik karışımla 73'e düşüyor. Yazarların tanısı kapasite; küçük model karışımın tamamını öğrenemiyor. 55 milyar parametreli RT-2 mimarisine geçilince puan 91'e dönüyor; bu adımda yalnızca boy değil mimari de değişiyor.

Büyük modelin asıl kazancı başka yerde. Google robotunun kendi verisinde olmayan becerilerde, yalnız o robotun verisiyle eğitilen 55 milyarlık model yüzde 27,3, karışımla eğitilen 75,8 alıyor. O becerilerin geldiği robotun kayıtları karışımdan çıkarılınca oran 42,8'e iniyor. Hareket, onu yapmış başka bir robotun kaydından bir ölçüde öğrenilebiliyor. İki kaynağın hesabı Şekil 3'te yan yana.

![Simülasyon ile başka robotların verisini beş soruyla karşılaştıran tablo. Neyi ucuzlatıyor: insan saati yerine hesap gücü; kendi robotunu meşgul etmiyor. Bedeli: 3 yıl yerine 100 yıllık deneyim; karışımı taşıyacak büyük model. Ödenince: gerçek elde ortanca 13 döndürme; başka robotun işinde yüzde 27'den 76'ya. Ödenmezse: ortanca 0, fizik sabitse 2; verisi bol robotta 92'den 73'e. Kalan fark: simülasyonda 50, gerçekte 13; aynı sayı her robotta başka hareket. Alttaki kutu yüz yılın takvimde ne kadar sürdüğünü yazıyor: yüz yıllık deneyim 50 saatte, üç yıllık deneyim 1,5 saatte, 6.144 işlemci çekirdeğinin aynı anda deneme üretmesiyle.](assets/iki-ucuz-kaynak.svg "Şekil 3 — İki kaynağın bedeli, karşılığı ve kapatamadığı fark")

## Geri alınamayan hata

Kod yazan bir ajan yanlışını hata mesajından öğrenir, sonra son çalışan sürüme döner. 40\. makalede uzun bir işi kurtarmak için bu ikisinin ayrı ayrı gerektiğini görmüştük: hatayı fark ettiren bir sinyal ve dönülecek sağlam bir yer. Robotta birincisi var, kamera bardağın devrildiğini gösterir. İkincisi yok. Kırılan bardak geri kurulmaz ve sahneyi bir insan yeniden dizer.

Aynı eksik ölçmeyi de pahalı yapıyor. Metin ölçütlerinde bir modeli bin kez sınamak bir hesap sorusudur; robotta her deneme gerçek zamanda geçer ve sahnenin elle sıfırlanmasını gerektirir. RT-2'nin yazarları yaklaşık altı bin deneme yaptı. Bu sayı altı modele ve birkaç görev grubuna bölününce koşul başına en çok birkaç yüz deneme kalıyor. 32 ile 62'yi ayırmaya yetiyor, 91 ile 93'ü ayırmaya yetmiyor.

110\. makalede rotaya sapmayı araştırmacılar ekliyordu. Robotta eklemek gerekmez: tutucu kayar, nesne yuvarlanır, ışık değişir, sahne her seferinde biraz başka dizilir. Ama bardak düştüğünde nedenin modelin dünya bilgisi mi, kayan tutucu mu, seyrek bakış mı olduğunu dünya söylemez. Onu ayırmak için yine bir deney kurmak gerekir.

## Şu an dürüstçe söylenebilecekler

Dil ön eğitimiyle ilgili sayıların çoğu aynı şirketin mutfakta dolaşan robotundan ve tutup taşıma ağırlıklı işlerden geliyor. 32'den 62'ye çıkışın yürüyen bir robotta ya da insanların arasında dolaşan bir makinede yineleneceğini bu ölçümler söylemez.

Kaynaklar da birbirinden bağımsız değil: RT-1, RT-2, Open X-Embodiment ve π₀'ın yazar listeleri örtüşüyor. Ön eğitimin yeni bir ortama katkısını ayrı bir ekip de gördü, ama simülasyonda. Üç ortamda eğitilip dördüncüsünde sınanan iki model, art arda verilen beş işten ön eğitimsiz ortalama 0,56 ve 0,65, ön eğitimli 4,25 ve 2,70 tanesini tamamladı.

"Nasıl dokunulacağını öğretmiyor" hükmü internetin bugünkü içeriği için geçerli, robotun kendisi için değil. Eksik olan, hareketin komutuyla birlikte tutulmuş kaydı. Fizik iyi hesaplanabiliyorsa bu kayıt simülasyondan gelebiliyor; dron bunu dar bir işte gösterdi. EgoScale'deki gürültülü kestirim güvenilir hâle gelirse el videoları da böyle bir kayda dönüşür ve darboğaz yer değiştirir.

### Sırada ne var

Dünya yalnızca robotun önünde hareket etmiyor. Bir ürün içinde çalışan modelin bilgisi eskiyor, kullanıcısı değişiyor, doğru cevap dün doğruyken bugün yanlış oluyor. Bir modeli güncel tutmanın kaç yolu var, ve her yol modelde neyi bozuyor?

## Kaynakça

- Zitkovich, B., Yu, T., Xu, S., Xu, P., Xiao, T., Xia, F. ve ark. (2023). *RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control*. Proceedings of the 7th Conference on Robot Learning, PMLR 229, s. 2165–2183. [Bağlantı](https://proceedings.mlr.press/v229/zitkovich23a.html)
- Brohan, A., Brown, N., Carbajal, J., Chebotar, Y., Dabis, J., Finn, C. ve ark. (2023). *RT-1: Robotics Transformer for Real-World Control at Scale*. Robotics: Science and Systems XIX. [Bağlantı](https://www.roboticsproceedings.org/rss19/p025.html)
- Black, K., Brown, N., Driess, D., Esmail, A., Equi, M. R., Finn, C. ve ark. (2025). *π₀: A Vision-Language-Action Flow Model for General Robot Control*. Robotics: Science and Systems XXI. [Bağlantı](https://www.roboticsproceedings.org/rss21/p010.html)
- Pertsch, K., Stachowicz, K., Ichter, B., Driess, D., Nair, S., Vuong, Q. ve ark. (2025). *FAST: Efficient Action Tokenization for Vision-Language-Action Models*. Robotics: Science and Systems XXI. [Bağlantı](https://www.roboticsproceedings.org/rss21/p012.html)
- O'Neill, A., Rehman, A., Maddukuri, A., Gupta, A., Padalkar, A., Lee, A. ve ark. (2024). *Open X-Embodiment: Robotic Learning Datasets and RT-X Models*. 2024 IEEE International Conference on Robotics and Automation (ICRA), s. 6892–6903. [Bağlantı](https://doi.org/10.1109/ICRA57147.2024.10611477)
- Khazatsky, A., Pertsch, K., Nair, S., Balakrishna, A., Dasari, S., Karamcheti, S. ve ark. (2024). *DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset*. Robotics: Science and Systems XX. [Bağlantı](https://www.roboticsproceedings.org/rss20/p120.html)
- Generalist AI (2025). *GEN-0: Embodied Foundation Models That Scale with Physical Interaction*. Şirket duyurusu, Kasım 2025. [Bağlantı](https://generalistai.com/blog/gen-0)
- Chi, C., Xu, Z., Pan, C., Cousineau, E., Burchfiel, B., Feng, S. ve ark. (2024). *Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots*. arXiv:2402.10329. [Bağlantı](https://arxiv.org/abs/2402.10329)
- Zheng, R., Niu, D., Xie, Y., Wang, J., Xu, M., Jiang, Y. ve ark. (2026). *EgoScale: Scaling Dexterous Manipulation with Diverse Egocentric Human Data*. arXiv:2602.16710. [Bağlantı](https://arxiv.org/abs/2602.16710)
- Tobin, J., Fong, R., Ray, A., Schneider, J., Zaremba, W. & Abbeel, P. (2017). *Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World*. 2017 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), s. 23–30. [Bağlantı](https://doi.org/10.1109/IROS.2017.8202133)
- OpenAI: Andrychowicz, M., Baker, B., Chociej, M., Józefowicz, R., McGrew, B. ve ark. (2020). *Learning Dexterous In-Hand Manipulation*. The International Journal of Robotics Research, 39(1), s. 3–20. [Bağlantı](https://doi.org/10.1177/0278364919887447)
- Kaufmann, E., Bauersfeld, L., Loquercio, A., Müller, M., Koltun, V. & Scaramuzza, D. (2023). *Champion-level drone racing using deep reinforcement learning*. Nature, 620(7976), s. 982–987. [Bağlantı](https://doi.org/10.1038/s41586-023-06419-4)
- Li, X., Li, P., Qian, L., Liu, M., Wang, D., Liu, J. ve ark. (2024). *What Matters in Building Vision-Language-Action Models for Generalist Robots*. arXiv:2412.14058. [Bağlantı](https://arxiv.org/abs/2412.14058)
