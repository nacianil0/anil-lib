---
article_id: article_52181264-3d26-49d0-9ec1-389114608a81
title: "Beliren Yetenekler Tartışması: Aniden mi Geliyor?"
slug: beliren-yetenekler-tartismasi-aniden-mi-geliyor
category: safety-and-evaluation
level: intermediate
reading_order: 78
summary: "Model büyürken bir yetenek gerçekten aniden mi ortaya çıkıyor, yoksa ani görünen şey onu ölçme biçimimiz mi? Aynı cevapları başka bir kuralla, daha çok soruyla ve başka bir eksende yeniden okuyunca sıçramadan neyin kaybolduğuna, neyin kaldığına bakıyoruz."
tags:
  - beliren-yetenekler
  - olcek-yasalari
  - metrik-secimi
  - faz-gecisi
  - ongorulebilirlik
content_hash: sha256:c98955155e6dd48db6855fbcaf2839c951c4d0525920220cd3b39021f8ba5a9d
classification_version: 1
classification_batch: 18
revised_at: "2026-12-24"
revision_note: "Her sıçramanın altında önceden görülen sürekli bir ilerleme yok; bazen içteki yapı da ani kuruluyor. Belirme tahminindeki sapma %0,05 değil, göreve göre %0,05 ile %19 arasında."
---
## Beşinci makalenin açık bıraktığı soru

GPT-3 ailesinde üç basamaklı toplamayı 6,7 milyar parametreli model %0,9, 13 milyarlığı %8,4, 175 milyarlığı %80,4 doğrulukla yapıyordu. 5\. makalede bu sayılara bakıp bir soruyu açık bırakmıştık: yetenek gerçekten aniden mi geldi, yoksa ani görünen şey onu puanlama biçimimiz mi?

Cevap pratikte bir şey değiştirir. Deep Ganguli ve arkadaşları 2022'de, genel başarı ölçekle düzenli artsa bile tek bir yeteneğin öngörülemeden gelebileceğini yazdı. Öyleyse bir modelin ne yapabildiğini ancak onu eğittikten sonra öğrenirsin. 70\. makaledeki güvenlik çerçeveleri de modeli aralıklarla ölçer; bu düzen, bir yeteneğin iki ölçüm arasında habersizce sıçramayacağını varsayar.

## İddia ve itiraz

**Beliren yetenek** (emergent ability) adını Jason Wei ve arkadaşları 2022'de yerleştirdi: küçük modellerde bulunmayan, büyük modellerde bulunan bir yetenek. Öngörülemezlik bunun sonucudur; küçük modellerin puanı yerinde sayıyorsa o puanlara bakıp büyüğünkini kestiremezsin. Kanıt, her noktası ayrı bir model olan eğrilerdi. Yatay eksende eğitim hesabı ya da model boyu, dikey eksende görev puanı vardı. Puan bir yere kadar rastgele düzeyinde kalıyor, sonra hızla yükseliyordu. Örneklerin önemli bir bölümü, iki yüzden fazla görevi toplayan BIG-Bench'ten ve az örnekle istem düzeninden geliyordu.

Rylan Schaeffer, Brando Miranda ve Sanmi Koyejo 2023'te bu görüntünün modelden gelmeyebileceğini savundu. Üç neden saydılar: eşikli puanlama, az soru ve eğride az model.

**Eşikli puanlama.** Tam eşleşme ölçüsü, cevabın bütünü doğruysa 1, tek token'ı bile yanlışsa 0 verir. Token başına doğruluk p ise ve token'ları birbirinden bağımsız sayarsak, n token'lık cevabın tamamının doğru olma olasılığı p'nin n'inci kuvvetidir. 9\. makalede yirmi token için iki noktaya bakmıştık. Yolun bütünü şöyle (kendi hesabımız):

| Token başına doğruluk | 3 token'lık cevabın tamamı doğru | 20 token'lık cevabın tamamı doğru |
|---|---|---|
| 0,50 | 0,13 | 0,000001 |
| 0,70 | 0,34 | 0,0008 |
| 0,80 | 0,51 | 0,01 |
| 0,90 | 0,73 | 0,12 |
| 0,95 | 0,86 | 0,36 |
| 0,99 | 0,97 | 0,82 |

Token başına doğruluk 0,50'den 0,80'e çıkarken yirmi token'lık cevap neredeyse hep sıfır alır. 0,90'dan 0,99'a giderken puan 0,12'den 0,82'ye fırlar. Alttaki iyileşme düzgündür; uçurumu, küçük bir iyileşmenin yirmi kez üst üste çarpılması kurar. Üç token'lık cevapta aynı modeller uçurum çizmez, demek ki etki cevabın uzunluğuna bağlıdır.

Çoktan seçmeli soruda çarpılacak uzun bir dizi yoktur, sıçramanın nedeni başkadır. Not, doğru şık en yüksek olasılığı aldığı anda 0'dan 1'e geçer. En güçlü yanlış şıkkın olasılığı 0,29'da dursun, doğru şıkkınki büyüyen üç modelde 0,24, 0,27 ve 0,31 olsun. Olasılık adım adım artar, not 0, 0, 1 olur. Bir sınavın eğrisi yüzlerce böyle sorunun toplamıdır. Sorular farklı boylarda dönüyorsa toplam yumuşar, çoğu yakın boylarda dönüyorsa eğri sıçrar. 71\. makaledeki güçlük de buradan doğuyordu: çoktan seçmeli doğruluğu öngörmek için yanlış şıkların olasılığının ölçekle nasıl oynadığını da bilmek gerekir.

![İki panel; ikisinde de modeller soldan sağa büyüyor. Solda tam eşleşme: altı modelin token başına doğruluğu 0,50'den 0,99'a düzgün artıyor. Aynı modellerde yirmi token'lık cevabın tamamının doğru olma olasılığı ilk üç modelde sıfıra yapışık, sonra 0,12, 0,36 ve 0,82 ile dik yükseliyor. Sağda çoktan seçmeli soru: doğru şıkkın olasılığı üç modelde 0,24, 0,27 ve 0,31; en güçlü yanlış şık kesikli çizgiyle hep 0,29. Altta verilen not 0, 0, 1; not, doğru şık yanlış şıkkı geçince değişiyor. Değerler örnek olarak seçilmiş, eğriler hesapla çizilmiştir.](assets/ayni-cikti-iki-puanlama.svg "Şekil 1 — Aynı çıktılar, iki puanlama kuralı: uçurum ile rampa")

En güçlü sınama en sade olanıydı: ekip aynı modellerin aynı cevaplarını başka bir kuralla yeniden puanladı. GPT-3 ailesinin çarpma ve toplama cevaplarında tam eşleşmenin yerine, doğru cevaba varmak için kaç düzeltme gerektiğini sayan düzenleme uzaklığını koydular. LaMDA ailesinin çoktan seçmeli sorularında notun yerine, şıklara dağıtılan olasılığın doğru cevaptan ne kadar uzak olduğunu ölçen Brier puanını koydular. İki yerde de sıçrama kayboldu. Değişen tek şey kural olduğuna göre o uçurumları kural kurmuştu.

Çalışmanın çok anılan öbür sayısı daha zayıf bir kanıttır. BIG-Bench'te bildirilen beliren yeteneklerin yüzde 92'sinden fazlası iki eşikli ölçüde, çoktan seçmeli notta ve tam eşleşmede görülüyor. Ama takımın görevlerinin kabaca dörtte üçü zaten bu iki ölçüyle puanlanıyor (kendi sayımımız), yani sıçramalar rastgele dağılsaydı da çoğu burada toplanırdı. Yazarlar eşikli bir ölçü seçerek görüntü ağlarında da sıçrama ürettiler; bu, etkinin mümkün olduğunu gösterir, her sıçramanın böyle doğduğunu göstermez.

**Az soru.** Bir modelin başarı olasılığı binde birse, yüz denemede yüzde 90 olasılıkla hiç başarı görmezsin (0,999¹⁰⁰ ≈ 0,90) ve hanesine sıfır yazarsın. En az bir başarıyı yüzde 95 olasılıkla görmek için yaklaşık 3.000 deneme gerekir. Schaeffer ve arkadaşları iki aritmetik görevinde ölçüyü hiç değiştirmeden yalnız soru sayısını artırdığında, GPT-3 ailesinin bütün modelleri rastgele cevabın üstüne çıktı. Çoktan seçmeli soruda taban sıfır değildir: dört şıktan rastgele seçen de yüzde 25 alır. Orada aranan, tabandan sapmayı gürültüden ayıracak kadar sorudur; yüz soruda yüzde 25'in standart hatası 4,3 puandır.

**Az model.** Wei ve arkadaşlarının beliren saydığı dört BIG-Bench görevini (sözcük çözme, Farsça soru-cevap, üç basamaklı çıkarma, iki basamaklı çarpma) Yangjun Ruan ve arkadaşları 2024'te çok daha fazla modelle çizdi. Modelleri, öbür ölçütlerden çıkardıkları ortak bir yetenek ölçüsüne göre dizince dik ama düzgün bir S eğrisi çıktı. Büyüklükleri birbirinden çok farklı yalnız beş modelle bakan biri aynı eğriyi kopuk görebilir.

Bunların hiçbiri modelin ölçekle bir şey kazanmadığını söylemez. Şekil 1'de iki eğri de aynı cevaplardan çıkıyor ve alttaki doğruluk gerçekten artıyor. İtiraz kazancın biçimine yönelik: süreksiz ve öngörülemez olduğu iddiasına.

Hangi ölçünün doğru olduğu ise sorduğun soruya bağlıdır. Modelin ne öğrendiğini merak ediyorsan kısmi puan veren ölçüye bakarsın. İşine yarayıp yaramayacağını merak ediyorsan ya hep ya hiç puanlama doğrudur, çünkü derlenmeyen kod yarım yarar sağlamaz. Bazen çarpımı puanlayan kişi değil görevin kendisi koyar. Maya Okawa ve arkadaşları görüntü üreten bir modelden belli biçimde, renkte ve büyüklükte nesneler istedi; üç özelliğin bir arada tutması, tek tek öğrenilmelerinden sonra ve birdenbire geldi. Büyük kırmızı kare isteyen için rengi doğru, biçimi yanlış bir resim başarısızdır. Böyle görevlerde sıçrama kullanıcı için gerçektir, ama modelin içinde ani bir şey olduğunu kanıtlamaz.

## İtiraza gelen iki karşı ölçüm

İddianın sahipleri bu etkinin bir kısmını görmüştü. İnceledikleri altı görevde puan yerinde sayarken modelin doğru cevaptaki kaybı düşüyordu; bu, itirazı destekler. Üç üretim görevinde ise sıçrama, yarım doğru cevaba da puan veren ölçülerle bakıldığında yerinde kaldı; bu da iddiayı destekler. Sonraki iki ölçüm, puanlama kuralının açıklayamadığı parçayı daha yakından gösterdi.

Zhengxiao Du ve arkadaşları 2024'te yatay eksene model boyu yerine **ön eğitim kaybını** koydu. Aynı kayba iki yoldan inebilirsin: büyük bir modeli az metinle ya da küçük bir modeli çok metinle eğiterek. Veri derlemesi, tokenizer ve mimari aynı kaldığında, kaybı eşit olan modeller boyları farklı olsa da görevlerde aynı puanı alıyordu. Böylece boy ile eğitim süresi tek bir eksende birleşti. On iki görevin sekizinde puan baştan beri artıyordu. Öbür dördünde (İngilizce ve Çince birer konu sınavı, ilkokul matematiği ve onun Çincesi) kayıp yaklaşık 2,2'ye inene kadar rastgele düzeyinde kaldı, sonra yükseldi.

Bu eşiği puanlama kuralının kurmadığını görmek için notu bırakıp doğru şıkka verilen olasılığa bak. Bu ölçüde eşik yoktur. Dört şıklı soruda hiçbir şey bilmeyen model doğru şıkka ortalama 0,25 verir. İngilizce konu sınavında kayıp 2,4'ten 2,1'e inerken ortalama 0,25'te durdu; kaybın sonraki her 0,1'lik inişinde 0,30, 0,38 ve 0,50 oldu (değerleri çalışmanın grafiğindeki noktalardan okuduk). İtirazın anlattığı durumda bu sayının baştan beri yavaş yavaş artması, yalnız notun geç uyanması gerekirdi. Burada model metni gitgide daha iyi tahmin ederken bu sorularda ortalama hiçbir şey kazanmıyor. Eşikten sonrası da uçurum değil, kademeli bir yükseliş; ani olan, yükselişin başlaması. Sürekli ölçüyle denetim yalnız iki konu sınavında yapıldı ve eşiğin neden orada olduğu açık bir soru.

Kayıp ekseni ancak kendi koşulları içinde geçer. Farklı derlemelerden ya da tokenizer'lardan gelen iki modelin kaybı karşılaştırılamaz. Eşit kayıp eşit beceri de demek olmayabilir: Ahmed Elhady ve arkadaşları 2025'te modelleri yeni bir dile uyarlarken eğitim karışımına İngilizce metin katılan ve katılmayan iki sürümü izledi. O dildeki doğrulama perplexity'leri neredeyse aynıydı. Görevlerde İngilizce katılan sürümün puanı 2.000 ile 4.000. adım arasında 8 puan sıçradı, katılmayanınki hiç kalkmadı.

İkinci ölçüm küçük modellerin sıfırına yakından baktı. Shengding Hu ve arkadaşları 2024'te modele aynı soruyu doğru cevap gelene kadar, yüz bine varan sayıda sordurdu. Küçük modellerin çoğunda ufak ama ölçülebilir bir başarı çıktı; bu, itirazın az soru ayağını güçlendirir. Aynı veride itirazın açıklamadığı bir şey de vardı. Olağan görevde, uygun logaritmik eksenlerde başarı model boyuna karşı bir doğru çizer. Alışılmış kuralları bilerek bozulmuş sekiz örnekle öğrenme görevinin beşinde ise kazanç model büyüdükçe hızlanıyordu; yazarlar buna hızlanan belirme diyor. Öbür üçünde en küçük modeller yüz bin denemede de sıfırda kaldığı için eğrinin biçimi belirlenemedi. Hızlanan eğri düzgündür, sıçrama yoktur; yine de küçük modellerden cetvelle uzatılan doğru, büyüğün başarısını hafife alır. Çok adımlı bir işin çarpımı bu hızlanmayı vermez. Aynı hızda iyileşen yirmi token'ın çarpımı düz eksende uçurum çizer, ama bu eksenlerde doğruyu yalnız kaydırır, bükmez. Adımlar farklı hızda iyileşiyorsa, yazarların ispatına göre, kolay olanların kazancı önce biter, iş en zor adıma kalır ve büyüme yavaşlar.

Bu ölçümlerin çoğunda eğrideki her nokta tek bir eğitim koşusudur. Rosie Zhao ve arkadaşları aynı ayarı yalnız rastgele başlangıcını, yani tohumunu değiştirerek onlarca kez eğitti (Şubat 2026 sürümlü ön baskı). Büyük modellerde bu çok pahalı olduğundan, sayma ve toplama gibi işlerde küçük ağları baştan eğittiler; 0,5 ve 1,5 milyar parametreli hazır dil modellerinin de son katmanlarını sıfırlayıp eğitimi sürdürdüler. Geçiş bölgesindeki koşular ortalama bir puanın çevresinde toplanmadı; bir bölümü görevi öğrendi, bir bölümü öğrenemedi. Sürekli kayıp ölçüsüyle bakınca da iki küme duruyordu. Ölçekle düzgün değişen şey, öğrenme olasılığıydı. 71\. makalede aynı tarifi başka bir rastgele başlangıçla yinelemek puanı biraz oynatıyordu; geçiş bölgesindeki bu küçük modellerde yeteneğin gelip gelmeyeceğini belirliyor. Her boydan tek model eğiten biri, düzgün artan bu olasılığı bir sıçrama olarak görebilir.

Model boyu ekseninde bir eşiğin nasıl doğabileceğini gösteren denetimli bir deney de var. Xinran Gu ve arkadaşları 2025'te web metnine, uydurma kişilerin yaşam öykülerinden oluşan küçük bir pay kattı. 14 ile 410 milyon parametre arasında, kritik bir boyun altındaki modeller öyküleri neredeyse hiç ezberlemedi; üstündekilerde doğruluk hızla yüzde 60'ı geçti. Sürekli bir ölçü olan doğrulama kaybında da eşik duruyordu. Yazarlar bunu yer paylaşımıyla açıklıyor. Kapasitesi sınırlı model, yerini kaybı en çok düşüren örüntülere ayırır. Web metnindeki sık örüntülerin getirisi yüksekken seyrek bilgiye yer kalmaz; model büyüyüp sık olanlardan gelecek kazanç küçülünce seyrek bilgi birden öğrenmeye değer olur.

İki çalışma da sıçrayanın gerçekten yeni bir yetenek olup olmadığını sınıyor. Sheng Lu ve arkadaşları 2024'te istemden örnekleri çıkardı ve talimat ayarı görmemiş 175 milyar parametreli modele baktı. Daha önce beliren sayılmış 14 görevin on birinde belirme kayboldu. İkisinde rastgele düzeyi yüzde 5'ten az aşan bir kazanç kaldı; belirgin kalan tek görev Hindu mitolojisi üstüne bir bilgi sorusuydu. Demek ki yüz görevde görülen sıçrama yüz yeni yetenek demek değildir. 23\. makaledeki örnekle öğrenme, hatırlama ve dil bilgisi gibi birkaç genel becerinin o görevlere yansıması olabilir.

Öbürü 72\. makaledeki **test görevine eğitim**. Ricardo Dominguez-Olmedo ve arkadaşları 2025'te bütün modelleri ölçüt görevine benzer veriyle eğitince küçükler de görevi yapmaya başladı. Dört şıklı konu sınavı MMLU'da yükselişin başladığı yer yaklaşık 10²² işlemden 6 × 10²⁰ işleme kaydı ve sıçramanın yerini hesapla kademeli artan bir çizgi aldı. Demek ki küçük modelin başarısızlığının bir kısmı, o tür görevle az karşılaşmış olmasından gelebilir.

## Sıçramanın altında ne var

Ölçü, soru sayısı ve karıştırıcılar gözetildiğinde de bazı görevlerde eşik kalıyor. İçeride ne olduğunu görmek için ekseni değiştirelim. Buraya kadar eğrinin her noktası çoğunlukla ayrı bir modeldi; şimdi tek bir modelin eğitimini adım adım izliyoruz.

İki eksen birbirine bağlı. Vatsal Baherwani ve arkadaşlarının Haziran 2026 tarihli ön baskısı, 14 ile 410 milyon parametre arasında beş boyda onar tohum eğitilmiş modellere baktı. Büyük modeller aynı beceriyi ortalamada eğitimin daha erken bir anında kazanıyordu; küçüklerin bir kısmı eğitim bitene kadar hiç kazanamadı. Modelleri eğitim bittiğinde karşılaştırırsan bu fark, bir boyda olmayan yeteneğin sonraki boyda belirmesi gibi görünür.

Eğitim sırasındaki sıçramalarda iki ayrı durum gözlendi. Üçüncüsü bir varsayım: ani öğrenilen parçalardan düzgün bir toplamın nasıl çıkabileceğini açıklıyor. Şekil 2 üçünü yan yana koyuyor.

![Üç bölümlü tablo; sütunlar içeride ne oluyor ve davranışta ne görülüyor. Birinci durum, içeride sürekli, davranış ani: seyrek eşlikte ağırlıklar doğru bitlere kayarken doğruluk yüzde 50'den sıçrıyor; geç genellemede kilit frekans ölçüsü iyileşirken doğrulama doğruluğu sıçrıyor. İkinci durum, içeride de ani: indüksiyon başları dar bir pencerede kurulurken örnekle öğrenme skoru aynı pencerede sıçrıyor; sözdizimi dikkati kısa bir aralıkta kurulurken dil bilgisi başarısı hemen ardından geliyor. Üçüncü durum, parçalar ani, toplam düzgün: her beceri parçası ya öğrenilmiş ya öğrenilmemiş; tek görev sıçrıyor, toplam kayıp düzgün iniyor. Altta not: ilk iki durumda yatay eksen tek bir modelin eğitim süresidir.](assets/sicramanin-altindaki-surekli-surec.svg "Şekil 2 — Sıçramanın altında üç durum")

**İçeride ilerleme sürekli, davranış ani.** Ağa elli bit gösterildiğini düşün. Doğru cevap, yerleri söylenmeyen üç bitteki birlerin sayısının tek mi çift mi olduğu. Buna seyrek eşlik problemi denir. Üç bitten ikisini bulan ağ hâlâ yazı tura atar, çünkü bilmediği üçüncü bit cevabı yarı yarıya çevirir. Doğruluk bu yüzden uzun süre yüzde 50'de durur. Boaz Barak ve arkadaşları 2022'de, o sırada ağırlıkların doğru bitlere doğru düzenli olarak kaydığını ölçtü. 74\. makalede Neel Nanda ve arkadaşlarından okuduğumuz geç genelleme de böyleydi: doğrulama doğruluğu sıçramadan çok önce, modüler toplamayı yapan devrenin kilit frekanslarına bakan ölçü iyileşmeye başlamıştı.

**İçerideki yapı da ani kuruluyor.** Yine 74\. makaledeki indüksiyon başları, örnekle öğrenme skoruyla aynı anda, eğitimin erken ve dar bir penceresinde beliriyordu. Angelica Chen ve arkadaşları 2024'te, 7\. makaledeki gibi boşluk doldurarak eğitilen modellerde benzer bir şey buldu. Sözcükler arasındaki sözdizimi bağlarını izleyen dikkat yapısı kısa bir aralıkta kuruluyor, kayıp orada sert düşüyor, dil bilgisi başarısı hemen ardından geliyordu. Burada davranış yapıyla birlikte sıçrıyor; çok önceden büyüyen bir iç ölçü gösterilmedi.

**Parçalar ani, toplam düzgün.** Eric Michaud ve arkadaşları 2023'te ağın bilgi ve becerilerinin ayrık parçalara bölündüğünü ve bunların kullanım sıklığına göre sırayla öğrenildiğini varsaydı. Bir parça ya öğrenilmiştir ya öğrenilmemiştir; öğrenildiği an ona bağlı görevin puanı fırlar. Kayıp ise binlerce parçanın ortalamasıdır. Sıklıklar bir güç yasası izliyorsa, yani az sayıda parça çok, çok sayıda parça seyrek gerekiyorsa, küçük sıçramalar üst üste binip 9\. makaledeki düzgün eğriyi verir. Aynı model hem düzgün bir toplam kayıp hem ani görev sıçramaları üretebilir, ikisi çelişmez.

Demek ki "aniden mi" sorusunun cevabı hangi büyüklüğe baktığına göre değişir. Davranışta ani olan, mekanizmada sürekli olabilir; ama her sıçramanın altında önceden büyüyen bir şey bulacağının güvencesi yok.

## Öngörülebilir mi

Küçük modellere bakıp büyüğün ne yapabileceğini söyleyebilir misin? Adı konmuş bir görev için kısmen. Şekil 3 dört yolu ve ne kadar ileriyi gösterdiklerini topluyor.

![Dört satırlı tablo; sütunlar yaklaşım, nasıl çalıştığı ve ölçülen. Çok örnekleme: sıfır görünen başarıyı ölçüp eğriyi uzatır; 1,6 kat büyük modelde sapma yüzde 0,05 ile 19 arasında. İnce ayarla erkene çekme: ince ayar belirmeyi küçük modellere kaydırır, kaymaya eğri uydurulur; iki ölçütte dört kat, ikisinde iki kat hesaba kadar. Gözlemsel yasa: yüz kadar açık modelin puanından ortak yetenek ölçüsü çıkarılır; beliren sayılan dört görev S eğrisi izliyor. Kayıp ekseni: yatay eksene ön eğitim kaybı konur; eşit kayıp yaklaşık eşit puan, yalnız aynı veri, tokenizer ve mimaride. Altta ortak sınır: hepsi puanı ölçülmüş görevlere dayanır, hangi yeni yeteneğin geleceğini söylemez.](assets/belirme-ongorulebilir-mi.svg "Şekil 3 — Belirmeyi öngörmenin dört yolu ve ortak sınırı")

Hu ve arkadaşları, en çok 1,5 milyar parametreli modellere uydurdukları eğriyi 2,4 milyarlık bir modele, yani yalnız 1,6 kat ileriye uzattı. Dört tahminin sapması yüzde 0,05, 1,7, 2,9 ve 19 oldu. En iyisi kod yazmada, en kötüsü emojilerden film bulmadaydı; yalnız ilkini duyan biri yönteme gereğinden çok güvenir.

Charlie Snell ve arkadaşları 2024'te ince ayardan yararlandı. Göreve ince ayar yapınca yetenek daha küçük modellerde görünmeye başlıyor ve ince ayar verisi arttıkça belirme noktası daha da geriye kayıyor. Bu kaymaya bir eğri uydurup eğriyi çok az veriye doğru geri uzatınca, yalnız istemle kullanılacak büyük modelin nerede yeteneği kazanacağı kestiriliyor. Dört ölçütün ikisinde (MMLU ve GSM8K) dört kat, öbür ikisinde iki kat fazla hesaba kadar tuttu.

Ruan ve arkadaşları hiç model eğitmedi. Yüz kadar açık modelin yayımlanmış puanlarından ortak yetenek ölçüsünü çıkardılar ve model ailelerini, hesabı bu yeteneğe ne kadar verimli çevirdikleriyle ayırdılar. Küçük modellerden kestirilen S eğrileri buradan geldi; aynı ölçü, ajan olmayan sınavlardan ajan başarısını da öngörebildi. Dördüncü yol Du ve arkadaşlarının kayıp ekseni: eşiği bir kez bulduysan, aynı veri ve mimariyle eğitilen yeni bir modelin oraya ne zaman ineceğini 9\. makaledeki ölçek yasasıyla hesaplarsın.

Dördü de bir görevin ya da ona benzer görevlerin puanlarına eğri uydurur. Ölçülmemiş bir görevin eğrisi yoktur; bu yüzden hiçbiri **hangi yeni yeteneğin** geleceğini söylemez. Adı konmuş görevde bile hata az değildir. 71\. makalede andığımız David Owen, hesap on kat büyüdüğünde toplam puanı ortalama 6, tek bir görevi 18 puan hatayla öngörebildi. 70\. makaledeki "şu ölçülürse şu önlem" düzeni bu sınırla yaşar: ancak ölçülecek yetenek önceden adlandırılmışsa çalışır.

Eğri ters yöne de gidebilir. Ian McKenzie ve arkadaşları 2023'te, model büyüdükçe başarının düştüğü on bir görev topladı. Dördünde model ezberlediği diziyi istemdeki talimata yeğliyor, dördünde asıl görev yerine kolay bir çeldiriciyi çözüyordu. Wei ve arkadaşları aynı on bir göreve daha büyük modellerle bakınca altısında eğrinin yeniden yükseldiğini, dördünde dönmediğini gördü.

## Belirmenin disiplini

**"Beliren yetenek" bir gözlemin adıdır, bir mekanizmanın değil.** İki yarısı da ölçmeye bağlıdır. "Küçük modelde yok" sözü puanlama kuralına ve soru sayısına, "öngörülemez" sözü eğriyi hangi eksende uzattığına dayanır. "Model şu boyda aniden X yapmaya başladı" cümlesiyle karşılaşınca üç şey sor.

1. **Nasıl puanlandı, kaç denemeyle?** Puan eşikliyse aynı cevapların kısmi puanını iste. Tabanı sıfır olan görevde (kod, serbest cevap) daha çok deneme yaptır. Şıklı görevde daha çok soru sor ve sonucu rastgele tabanla karşılaştır.
2. **Eğride ne var?** Yatay eksen model boyu mu, hesap mı, kayıp mı? Kaç model, her boydan kaç koşu?
3. **Hangi görev, hangi aralıkta?** Modeller o göreve benzer veriyle eğitilmiş mi? Eğri ölçülen aralığın dışında dönebilir mi?

Üçü de gözetildiğinde yükseliş hâlâ belli bir noktada başlıyorsa, açıklamayı ölçme biçiminde değil modelde ararsın.

### Sırada ne var

Bir modelin bir sınavda başarılı olması, koşullar değişince de başarılı kalacağı anlamına gelir mi? Sıradaki makale buna bakıyor.

## Kaynakça

- Brown, T. B. ve ark. (2020). *Language Models are Few-Shot Learners*. NeurIPS 2020; okunan sürüm arXiv:2005.14165. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html)
- Ganguli, D., Hernandez, D., Lovitt, L., Askell, A., Bai, Y., Chen, A., Conerly, T., Dassarma, N., Drain, D., Elhage, N., El Showk, S., Fort, S., Hatfield-Dodds, Z., Henighan, T., Johnston, S., Jones, A., Joseph, N., Kernian, J., Kravec, S., Mann, B., Nanda, N., Ndousse, K., Olsson, C., Amodei, D., Brown, T., Kaplan, J., McCandlish, S., Olah, C., Amodei, D. & Clark, J. (2022). *Predictability and Surprise in Large Generative Models*. ACM FAccT 2022. [Bağlantı](https://doi.org/10.1145/3531146.3533229)
- Wei, J., Tay, Y., Bommasani, R., Raffel, C., Zoph, B., Borgeaud, S., Yogatama, D., Bosma, M., Zhou, D., Metzler, D., Chi, E. H., Hashimoto, T., Vinyals, O., Liang, P., Dean, J. & Fedus, W. (2022). *Emergent Abilities of Large Language Models*. Transactions on Machine Learning Research (2022). [Bağlantı](https://openreview.net/forum?id=yzkSU5zdwD)
- Schaeffer, R., Miranda, B. & Koyejo, S. (2023). *Are Emergent Abilities of Large Language Models a Mirage?*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/adc98a266f45005c403b8311ca7e8bd7-Abstract-Conference.html)
- Schaeffer, R., Schoelkopf, H., Miranda, B., Mukobi, G., Madan, V., Ibrahim, A., Bradley, H., Biderman, S. & Koyejo, S. (2025). *Why Has Predicting Downstream Capabilities of Frontier AI Models with Scale Remained Elusive?*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/schaeffer25b.html)
- Ruan, Y., Maddison, C. J. & Hashimoto, T. (2024). *Observational Scaling Laws and the Predictability of Language Model Performance*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/1cded4f97cf5f01a284c574110b7e3b9-Abstract-Conference.html)
- Okawa, M., Lubana, E. S., Dick, R. P. & Tanaka, H. (2023). *Compositional Abilities Emerge Multiplicatively: Exploring Diffusion Models on a Synthetic Task*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/9d0f188c7947eacb0c07f709576824f6-Abstract-Conference.html)
- Du, Z., Zeng, A., Dong, Y. & Tang, J. (2024). *Understanding Emergent Abilities of Language Models from the Loss Perspective*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/5f1eee2509599faeeb3570a887016a64-Abstract-Conference.html)
- Elhady, A., Agirre, E. & Artetxe, M. (2025). *Emergent Abilities of Large Language Models under Continued Pretraining for Language Adaptation*. ACL 2025; okunan sürüm arXiv:2506.00288. [Bağlantı](https://arxiv.org/abs/2506.00288)
- Hu, S., Liu, X., Han, X., Zhang, X., He, C., Zhao, W., Lin, Y., Ding, N., Ou, Z., Zeng, G., Liu, Z. & Sun, M. (2024). *Predicting Emergent Abilities with Infinite Resolution Evaluation*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=lDbjooxLkD)
- Zhao, R., Qin, T., Alvarez-Melis, D., Kakade, S. & Saphra, N. (2026). *Random Scaling of Emergent Capabilities*. arXiv:2502.17356, v5, 18 Şubat 2026 (hakem sürecinden geçmemiş ön baskı). [Bağlantı](https://arxiv.org/abs/2502.17356)
- Gu, X., Lyu, K., Li, J. & Zhang, J. (2025). *Data Mixing Can Induce Phase Transitions in Knowledge Acquisition*. NeurIPS 2025; okunan sürüm arXiv:2505.18091. [Bağlantı](https://arxiv.org/abs/2505.18091)
- Lu, S., Bigoulaeva, I., Sachdeva, R., Tayyar Madabushi, H. & Gurevych, I. (2024). *Are Emergent Abilities in Large Language Models just In-Context Learning?*. ACL 2024. [Bağlantı](https://doi.org/10.18653/v1/2024.acl-long.279)
- Dominguez-Olmedo, R., Dorner, F. E. & Hardt, M. (2025). *Training on the Test Task Confounds Evaluation and Emergence*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=jOmk0uS1hl)
- Baherwani, V., Chen, Z., Qiu, S., Wilson, A. G. & Izmailov, P. (2026). *Emergent Capabilities Arise Randomly from Learning Sparse Attention Patterns*. arXiv:2606.25010, 23 Haziran 2026 (hakem sürecinden geçmemiş ön baskı). [Bağlantı](https://arxiv.org/abs/2606.25010)
- Barak, B., Edelman, B. L., Goel, S., Kakade, S., Malach, E. & Zhang, C. (2022). *Hidden Progress in Deep Learning: SGD Learns Parities Near the Computational Limit*. NeurIPS 2022. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/884baf65392170763b27c914087bde01-Abstract-Conference.html)
- Nanda, N., Chan, L., Lieberum, T., Smith, J. & Steinhardt, J. (2023). *Progress measures for grokking via mechanistic interpretability*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=9XFSbDPmdW)
- Olsson, C., Elhage, N., Nanda, N., Joseph, N., DasSarma, N., Henighan, T., Mann, B., Askell, A., Bai, Y., Chen, A., Conerly, T., Drain, D., Ganguli, D., Hatfield-Dodds, Z., Hernandez, D., Johnston, S., Jones, A., Kernion, J., Lovitt, L., Ndousse, K., Amodei, D., Brown, T., Clark, J., Kaplan, J., McCandlish, S. & Olah, C. (2022). *In-context Learning and Induction Heads*. Transformer Circuits Thread (hakemli değildir). [Bağlantı](https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html)
- Chen, A., Shwartz-Ziv, R., Cho, K., Leavitt, M. L. & Saphra, N. (2024). *Sudden Drops in the Loss: Syntax Acquisition, Phase Transitions, and Simplicity Bias in MLMs*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=MO5PiKHELW)
- Michaud, E. J., Liu, Z., Girit, U. & Tegmark, M. (2023). *The Quantization Model of Neural Scaling*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/5b6346a05a537d4cdb2f50323452a9fe-Abstract-Conference.html)
- Snell, C., Wallace, E., Klein, D. & Levine, S. (2024). *Predicting Emergent Capabilities by Finetuning*. Conference on Language Modeling (COLM 2024); okunan sürüm, erken sürümünün COLM 2024'te yer aldığını belirten genişletilmiş arXiv:2411.16035. [Bağlantı](https://arxiv.org/abs/2411.16035)
- Owen, D. (2024). *How predictable is language model benchmark performance?*. Epoch AI, hakemli olmayan çalışma (arXiv:2401.04757). [Bağlantı](https://arxiv.org/abs/2401.04757)
- McKenzie, I. R., Lyzhov, A., Pieler, M., Parrish, A., Mueller, A., Prabhu, A., McLean, E., Kirtland, A., Ross, A., Liu, A., Gritsevskiy, A., Wurgaft, D., Kauffman, D., Recchia, G., Liu, J., Cavanagh, J., Weiss, M., Huang, S., The Floating Droid, Tseng, T., Korbak, T., Shen, X., Zhang, Y., Zhou, Z., Kim, N., Bowman, S. R. & Perez, E. (2023). *Inverse Scaling: When Bigger Isn't Better*. Transactions on Machine Learning Research (2023). [Bağlantı](https://openreview.net/forum?id=DwgRm72GQF)
- Wei, J., Kim, N., Tay, Y. & Le, Q. V. (2023). *Inverse scaling can become U-shaped*. EMNLP 2023. [Bağlantı](https://doi.org/10.18653/v1/2023.emnlp-main.963)
