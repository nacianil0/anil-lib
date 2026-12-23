---
article_id: article_8733b936-e571-41fa-bead-9f8d1274d9eb
title: "Arama ve Planlama: Öz-Tutarlılık ve Ağaçlar"
slug: arama-ve-planlama-oz-tutarlilik-ve-agaclar
category: reasoning-and-memory
level: intermediate
reading_order: 36
summary: "Aynı soruya verilen çok sayıda cevabı saymak doğruyu ne zaman bulur, ne zaman yanlışı pekiştirir? Dört sayıdan 24 yapma oyununda sayımı, ara adımları puanlayan bir ağaçla yan yana izler."
tags:
  - oz-tutarlilik
  - cogunluk-oyu
  - arama
  - planlama
  - cikarim-aninda-hesap
content_hash: sha256:2e9271e1b7fa43177fe54a20056118a5015421a044327459c89d90cf24942b42
classification_version: 1
classification_batch: 8
revised_at: "2026-12-24"
revision_note: "Sayımın kazandırması için doğru cevabın adaylar arasında bulunması yetmez, her yanlıştan daha sık gelmesi gerekir. Ağaç da aynı bütçeyle kazanmıyor: yüz zincirden yaklaşık 1,6 kat pahalı."
---
## Doğrulayıcısız seçmek

Bir modele aynı ilkokul matematiği sorusunu kırk kez sor, cevapları say, en çok geleni al. 2022'nin büyük bir modelinde bu, doğru oranını yüzde 56,5'ten 74,4'e çıkardı. Aynı sayımı dört sayıdan 24 elde etme oyununda yap: yüz denemenin oyu yüzde 9'da kalıyor. Birinde kazandıran sayım öbüründe neden çöküyor?

33\. makalede bu sayıma **çoğunluk oyu** demiştik. Çekici yanı, 35\. makaledeki doğrulayıcının tersine, ayrıca eğitilecek bir bileşen istememesi: elde yalnız modelin kendi cevapları var. Zayıflığı da buradan geliyor. Sayım doğruyu tanımaz, neyin sık geldiğini görür.

## Aynı sorudan çıkan farklı yollar

Üretim bir çekiliştir (10\. makale). Sıcaklık sıfırın üstündeyse aynı istem her seferinde başka bir zincir üretebilir, zincir değişince cevap da değişebilir. Xuezhi Wang, Jason Wei ve arkadaşlarının ICLR 2023'te sunduğu çalışma bu oynaklığı kullanıyor: soruya birbirini görmeyen birçok zincir üretilir, ara adımlar bir kenara bırakılır ve yalnız varılan cevaplar sayılır. Oylanan şey zincirler değil **cevaplardır**.

Yöntemin adı **öz-tutarlılık** (self-consistency). "Öz" sözcüğü, uzlaşmanın dışarıdan bir hakemle değil modelin kendi üretimleri arasında aranmasını anlatıyor.

Sayımın ölçtüğü şey, modelin bir cevaba verdiği toplam olasılıktır. Bir soruda 18 cevabına üç ayrı düşünme yolu çıksın ve model bunları 0,15, 0,15 ve 0,10 olasılıkla yazsın. 22 cevabına tek bir yol, 0,25 olasılıkla çıksın. Kalan 0,35, yedi başka cevaba 0,05'er dağılsın. Yüz zincir çekersen 18'i kırk kadarının, 22'yi yirmi beş kadarının sonunda görürsün. Çekiliş arttıkça bir cevabın görülme sıklığı bu toplama yaklaşır. En çok oyu alan cevap bu yüzden modelin en olası cevabıdır; en olası tek yol başka bir cevaba gitse bile.

![Üstte aynı soru kutusundan beş yol dallanır. Birinci yolun payı 0,15, ikincinin 0,15, üçüncünün 0,10; üçü kalın çizgilerle cevap 18 kutusunda birleşir ve kutuda toplam 0,40 yazar. Dördüncü yol 0,25 payla tek başına cevap 22'ye gider. Öbür yolların 0,35'i yedi başka cevaba, her birine 0,05 düşecek biçimde dağılır. Altta en olası tek yolun 22'ye gittiği, sayımın 18'in yollarını topladığı için 18'i seçtiği, en büyük pay yanlış bir cevabınsa sayımın yanlışı seçeceği ve payların örnek için seçildiği yazar.](assets/yollar-ve-bulusma.svg "Şekil 1 — Sayım, yolların payını cevapta toplar")

Sayım en olası cevabı bulur; o cevabın doğru olması ayrı bir koşula bağlıdır. Doğru cevap, yanlışların her birinden tek tek daha sık gelmelidir. Çok adımlı hesap sorularında bu çoğu zaman sağlanır, çünkü doğruya götüren farklı yollar aynı sayıda buluşur, yanlış yollar ise genellikle farklı sayılara dağılır. Yanlışlar dağıldıkça doğru cevabın yarıyı geçmesi bile gerekmez: Şekil 1'de 18'in payı 0,40.

Dağılmanın kazancını elle hesaplayabilirsin. Modelin bir soruyu tek denemede doğru çözme olasılığı 0,4 olsun ve yanlış gittiğinde her seferinde **başka bir** yanlış cevaba varsın. Beş zincirde doğru cevabın en az iki kez gelme olasılığı 1 − 0,6⁵ − 5 × 0,4 × 0,6⁴, yani yaklaşık 0,663. Hiçbir yanlış yinelenmediği için iki kez gelen cevap sayımı kazanır. Beş cevabın beşinin de farklı olduğu beraberlikleri kaybedilmiş saysak bile yüzde 40, en az yüzde 66'ya çıkar.

Şimdi varsayımı ters çevir: bütün yanlışlar tek bir cevapta toplansın. Aynı beş zincir başarıyı yüzde 32'ye düşürür, kırk zincir yüzde 10'a. Evet/hayır sorusunda durum budur. Tek bir yanlış cevap vardır, doğru cevap ancak yarıyı geçiyorsa kazanır.

Saymak için cevapların karşılaştırılabilmesi de gerekir: bir sayı, bir şık, kısa bir dize. İki uzun metnin aynı şeyi söyleyip söylemediğine birinin karar vermesi gerekir. Bu kararı bir modele verdirebilirsin, ama o zaman seçimi yine bir model yapar ve 35\. makaledeki yanılma payı geri gelir.

## Ölçülen kazanç ve doyma

Aşağıdaki sayılar 2022'nin 540 milyar parametreli modeli PaLM'den. Karşılaştırma noktası açgözlü, yani her adımda en olası token'ı seçen tek zincir:

| Küme | açgözlü tek zincir | kırk zincirin oyu |
|---|---|---|
| ilkokul matematiği | 56,5 | 74,4 |
| çoktan seçmeli cebir | 35,8 | 48,3 |
| değiştirilmiş kelime problemleri | 79,0 | 86,6 |
| çok adımlı sağduyu | 75,3 | 81,6 |
| fen soruları (zor küme) | 85,2 | 88,7 |

Bu ortalamaların içinde sayım her soruyu iki uçtan birine iter. Doğru cevap en sıksa kırk oy onu çoğu zaman bulur, değilse çoğu zaman kaçırır. 74,4'ü kabaca şöyle okuyabilirsin: soruların dörtte üçünde doğru cevap, modelin en sık verdiği cevap.

Kazanç bu yüzden ortada büyük, uçlarda küçük olur. Aynı ilkokul kümesinde 20 milyar parametreli bir model 4,1'den ancak 7,3'e çıkıyor: doğru cevap çok seyrek geliyorsa sayım onu öne geçiremez. 137 milyarlık bir modelde sıçrama 17,1'den 27,7'ye. Fen kümesinde ise tek zincir zaten 85,2 aldığı için kazanılacak yer az. 34\. makaledeki akıl yürütmeye eğitilmiş model de zor bir yarışma sınavında ortadaydı: tek denemede yüzde 77,9, çoğunluk oyuyla 86,7.

Kazanç erken de doyar. İlkokul matematiğinde, çalışmanın grafiğinden okuduğumuz değerler şöyle:

| Oylanan zincir | 1 | 5 | 10 | 20 | 40 |
|---|---|---|---|---|---|
| doğru oranı | 50 | 64 | 69 | 72,5 | 74 |

Çoğu soruda en sık cevap birkaç çekilişte belli olur; sonraki çekilişler yalnız başa baş sorularda sonucu değiştirir. 33\. makaledeki sınır da burada: sonsuz örnek bile modelin en olası cevabından ötesini bulamaz. Rastgele çekilen tek zincir 50 alıyor, açgözlü zincir 56,5 almıştı; sayım önce bu kaybı kapatır, sonra öne geçer.

Çalışma başlangıç için beş ya da on yol öneriyor. İstem ortak olduğu için ön dolum bir kez ödenir, ama kırk zincir kırk kat üretilen token demektir.

## En olası zincir değil, en olası cevap

Model her zincire bir olasılık veriyor: token olasılıklarının çarpımı. Öyleyse saymak yerine en olası zinciri alamaz mıyız? Aynı çalışma bunu eski bir GPT-3 sürümünde kırk adayla denedi. İlkokul matematiğinde açgözlü zincir 14,6, kırk adayın en olasısı 17,4, sayım 23,4 aldı. Tek zincirin olasılığı bir cevabı yalnız bir yoluyla yargılar. Sıklık aynı bilgiyi cevabın bütün yollarından toplar.

Daha titiz bir aramayla en olası zincire iyice yaklaşmak da kurtarmıyor. 10\. makaledeki **ışın arama** her adımda en olası birkaç devamı canlı tutar ve sonunda en olası diziyi seçer. 20 milyar parametreli bir modelde, çoktan seçmeli cebir kümesinde, aynı sayıda yolla:

| Işın / yol sayısı | 1 | 5 | 10 | 20 | 40 |
|---|---|---|---|---|---|
| ışın aramanın en iyi ışını | 23,6 | 19,3 | 16,1 | 15,0 | 10,2 |
| örneklenmiş zincirlerin oyu | 19,7 | 24,9 | 25,3 | 26,7 | 26,9 |

Örnekleme burada da geriden başlıyor, beş yolda öne geçiyor. Işın sayısı arttıkça üst satır **düşüyor**. Her kümede bu kadar sert değil: aynı modelin başka bir matematik kümesinde ışın arama 10,5 ile 12,0 arasında yerinde sayıyor. İkisinde de aramayı genişletmek belirgin bir kazanç getirmiyor, çünkü aranan şey yanlış. En yüksek olasılıklı dizi, en yüksek olasılıklı **cevaba** gitmek zorunda değil. Bir cevaba yüzlerce farklı ifadeyle varılabiliyorsa, toplamı yüksek olsa bile zincirlerinin her biri tek tek düşük olasılıklı kalır. Işın arama zincirleri tek tek yarıştırır, sayım aynı cevaba varanları toplar. Aranan şey cevapsa, ikincisi doğru muhasebedir.

Çeşitlilik bu düzende bir kusur değil, **kaynaktır**. PaLM'de sıcaklık 0,3 iken rastgele tek zincir ilkokul matematiğinde 56,5, sıcaklık 0,7 iken 50 alıyor. Kırk zincirin oyunda sıra tersine dönüyor: 67'ye karşı 74. Düşük sıcaklık tek denemeyi iyileştirir ama adayları birbirine benzetir. Sıcaklık sıfıra inince adaylar neredeyse aynı zincir olur ve sayacak bir şey kalmaz. Kuyruğu top-k ile mi top-p ile mi kestiğin ise burada pek fark etmiyor.

Sayımın bir yan ürünü var: kazanan cevabın oyların ne kadarını aldığı. Aynı çalışmada, ilkokul matematiğinde bu anlaşma oranı yükseldikçe doğruluk da yükseliyor; 16\. makaledeki kalibrasyon sorusuna, yani modelin güveninin ne kadar yerinde olduğuna ucuz bir yaklaşık. Yalnız ölçtüğü şey, modelin o cevabı ne sıklıkta verdiğidir. Doğruluğun işareti sayılması, modelin o tür soruda çoğunlukla haklı olmasına bağlı. 24 oyununda 2, 5, 10 ve 10 gelince yüz zincirin ellisi (10 ÷ 2) × 5 − 10 cevabında anlaştı. O ifade 15 eder.

## Oy vermenin çalışmadığı yer

Sayımın kazandırması tek bir karşılaştırmaya bağlı: doğru cevap, en sık gelen yanlıştan daha sık mı? Şekil 1'deki paylarla (doğru 0,40, en sık yanlış 0,25) kırk oy doğruyu yüzde 88 olasılıkla seçer. İki payı yer değiştir. Tek denemede yüzde 25 olan başarı kırk oyda yüzde 12'ye iner (hesaplar bizim). Doğru cevap o kırk adayın içinde neredeyse kesin vardır, sayım onu yine seçmez. Her yeni örnek yanlışı biraz daha kesinleştirir.

24 oyununda dört sayı verilir, dört işlemle 24 elde edilecektir. Oyunların çoğu bu ikinci durumdadır: doğru cevap ya hiç gelmez ya da bir yanlıştan seyrek gelir. Shunyu Yao ve arkadaşlarının NeurIPS 2023'te sunduğu çalışmada GPT-4'ün yüz zor oyundaki sonuçları:

| Düzen | başarı |
|---|---|
| doğrudan cevap | %7,3 |
| ara adımlı cevap | %4,0 |
| yüz zincirin oyu | %9,0 |
| yüz zincirin en iyisi (cevap anahtarıyla) | %49 |
| ağaç araması, her düzeyde 1 dal sürdürülür | %45 |
| ağaç araması, her düzeyde 5 dal sürdürülür | %74 |

Oy, tek zincirin yüzde 4'ünü 9'a çıkarıyor, çünkü az sayıda oyunda doğru cevap en sık cevap. Dördüncü satır, kaçan cevapları gösteriyor: yüz zincir oyunların yarısında doğru cevabı **buluyor**, sayım çoğunda onu seçmiyor. Aradaki kırk puan, 33\. makaledeki kapsama ile seçim arasındaki açık. Yazarların yayımladığı kayıtlardan saydık: doğru cevap yüz zincirin ortalama dördünde geliyor. Yanlışlar elli kadar farklı cevaba dağılsa bile en sık yanlış, çoğu oyunda bu dördü geçiyor.

1, 11, 11 ve 13 oyununa yakından bak. Zincirlerin 42'si "(13 − 11) × (11 − 1) = 24" cevabında buluşuyor. Oysa bu 2 × 10, yani 20 eder; 41'i son adımda "2 × 10 = 24" yazıp geçmiş. Doğru cevap olan (13 − 11) × (11 + 1) yalnız 2 zincirde var. Sayım 42'yi seçer.

Cevap bir kez bulunmuşsa eksik olan, onu tanıyan bir denetimdir. Bu oyunda denetim kolay: ifadeyi hesaplayan bir program. Kaya Stechly ve arkadaşlarının çalışmasında GPT-4, ara adımsız 15 denemeden sayımla yüzde 6, böyle bir programla yüzde 28 aldı. 150 denemede program yüzde 70'e vardı.

Bulamamanın nedeni ise daha başta. Dört sayıyla yapılabilecek ilk işlemlerin ortalama beşte birinden 24'e varılabiliyor (hesap bizim). Zincir bunlardan birini, sonunu yoklamadan yazıyor. Yao ve arkadaşları, zincirlerin yaklaşık yüzde 60'ının daha **ilk adımda** çıkmaza girdiğini buluyor. Yazılan adım silinmez; zincirin kurtulması için modelin "bu olmadı" deyip yeni bir açılış denemesi gerekir. Bu deneyin istemi üç işlem ve bir cevap istediği için buna yer yoktu. 34\. makaledeki akıl yürüten modeller geri dönüp denemeyi zincirin içinde yapabiliyor. Ağaç araması aynı şeyi dışarıdan kurar.

## Ağaç ne yapıyor

Ağaç araması, tek açılışa bağlı kalmamak için hesabı ara adımlara böler. Üç parçası var.

**Düşünceyi parçalara böl.** Cevabın tamamı yerine bir **ara adım** üretilir. 24 oyununda bu, tek bir işlem ve geriye kalan sayılardır.

**Her parçayı puanla.** Modele, kalan sayılarla hedefe hâlâ varılıp varılamayacağı sorulur. Cevap üç dereceden biridir: kesin, belki, imkânsız. Aynı soru üç kez sorulur ve cevaplar tek bir puanda toplanır.

**Umutsuz dalları kes, umutluları büyüt.** Her düzeyde en yüksek puanlı birkaç dal sürdürülür, ötekilerin devamı yazılmaz. Sürdürülen dal sayısına genişlik denir.

İskelet ışın aramanınkine benziyor: birkaç adayı canlı tut, gerisini bırak. İki şey değişti. Sıralanan birim token yerine anlamlı bir adım, sıralayan ölçü de metnin olasılığı yerine hedefe varma umudu.

Sayımın kaybettiği 1, 11, 11, 13 oyununu ağaç kazanıyor (Şekil 2). Model sekiz açılış öneriyor, hiçbirine "kesin" demiyor, en iyi beşi sürdürülüyor. Bunlardan biri 13 − 11 = 2; elde 1, 2 ve 11 kalıyor. İkinci adımda bu daldan çıkan iki devam yan yana puanlanıyor. 11 − 1 = 10 yazılırsa elde 2 ve 10 kalır; 42 zincirin yanlışı buydu. 11 + 1 = 12 yazılırsa elde 2 ve 12 kalır, model üç soruşta da "kesin" diyor ve sonraki adımda 24'e varıyor. Öbür dal bu kez "2 × 10 = 20" diye bitiyor ve geride kalıyor.

![İki bölmeli şema, ikisinde de 1, 11, 11, 13 oyunu. Solda yüz bağımsız zincir üç kutuya ayrılır: 42 zincir (13−11)×(11−1) için "= 24" yazar, sayım bunu seçer, oysa ifade 20 eder; 2 zincir (13−11)×(11+1) yazar, 24 eder; 56 zincir başka cevaplar verir. Sağda ağaç aramasının sekiz açılışından ikisi görünür. 11 + 1 = 12 imkânsız diye etiketlenir ve devamı yazılmaz. 13 − 11 = 2 belki etiketiyle sürer; altında 11 − 1 = 10 belki alıp 20'ye, 11 + 1 = 12 kesin alıp 2 × 12 = 24'e varır. Altta etiketleri aynı modelin verdiği ve imkânsız denen açılışın da aslında 24'e vardığı yazar.](assets/agac-ve-bagimsiz-ornekleme.svg "Şekil 2 — Sayımın kaybettiği oyunu ağaç nasıl kazanıyor")

Puanı yine aynı model veriyor. Oysa 35\. makalede GPT-4 aynı oyunda kendi bitmiş cevabını yargılayınca başarı artmamıştı. Fark, sorunun her adımda küçülmesinde. "1, 11, 11 ve 13'ten 24 çıkar mı" zor, "2 ve 12'den 24 çıkar mı" kolay bir sorudur. Kayıtlardaki etiketleri, her durumu bütün işlemlerle çözmeyi deneyen bir programla karşılaştırdık. İki sayı kaldığında çözülebilir durumların hepsine "kesin" denmiş ve bu etiket hiç yanılmamış. Üç sayı kaldığında çözülebilir durumların ancak yarısı bir kez olsun "kesin" almış.

Erken puan bu kadar güvenilir olmadığı için genişlik gerekiyor. Aynı oyunda model 11 + 1 = 12 açılışına üç kez "imkânsız" dedi; oysa kalan 11, 12 ve 13'ten (13 − 11) × 12 = 24 çıkar. Ağaç yanında başka dallar tuttuğu için kurtuldu. Tabloda 45'i 74'e çıkaran, sürdürülen bu ek dallar. Genişlik 1 de tek adaya bakmak demek değil: model ilk adımda dokuz kadar açılış önerir, hepsini puanlar, birini sürdürür. Yüzde 4 alan düz zincir ise bunlardan birini bakmadan yazar.

Ağacın iki bedeli var. İlki para: oyun başına 0,74 dolar, yüz zincir 0,47 dolar, yani ağaç yaklaşık 1,6 kat pahalı. Ürettiği token daha az (5.500'e karşı 6.700), ama her adayı puanlatmak için modele ayrı bir istem okutuyor ve her birinin ön dolumunu ödüyor. Kesilen dal da bedava değil; oyun başına üretilip puanlanan 84 kadar adaydan 20'si sürdürülüyor. İkincisi gecikme. Sayımda adaylar yan yana üretilir ve iş tek turda biter. Ağaçta bir düzeyin puanları gelmeden sonraki açılamaz: dört düzey, her birinde öner ve puanla, en az sekiz tur birbirini bekler.

74'ü okurken ölçüye de dikkat et. Sayım tek cevap verir; ağaç satırında ise beş son adaydan biri doğruysa oyun kazanılmış sayılıyor. Yanına konacak sayı 9'dan çok, cevap anahtarıyla seçilen 49'dur. Yazarların kayıtlarını yayımladığı ikinci koşuda beş adaydan biri 69, ilk sıradaki aday 62 oyunda doğruydu.

Buradaki düzen birkaç dalı yan yana sürdürür ve bıraktığına dönmez. Ağacın bir de geri dönen biçimi var: tek dalda derine iner, çıkmaza girince son ayrıma dönüp başka bir devam dener. Aynı çalışmanın küçük çapraz bulmacalarında bu biçim sözcüklerin yüzde 60'ını buldu; geri dönüş kapatılınca yüzde 20'sini.

Ağaç her işe değmez. GPT-4'te ilkokul matematiğini 86'dan 90'a, evet/hayır sorularını 82'den 83'e çıkardı. Karşılığını verdiği yerde iki şey bir arada bulunur: erken bir seçim sonucu belirler ve ara durumun umut verip vermediği anlaşılabilir. Bitmiş cevabı sınayan ucuz bir program varsa önce çok deneme üretip programla seçmeyi dene; ağaç, doğru cevap o denemelerde de çıkmıyorsa gerekir. 24 oyununda programla yüzde 70 alan 150 deneme ara adımsız, kısa cevaplardı; Yao'nun fiyatlarıyla ağacın yaklaşık dörtte birine gelir (hesap bizim). Ama Yao'nun kendi koşusunda yüz kısa cevap doğruyu oyunların ancak yüzde 33'ünde bulmuştu; ucuz yolun ağaca yetişeceği kesin değil.

## Arama başka yerde neden bu kadar iyi çalıştı

David Silver ve arkadaşlarının 2016'da Nature'da anlattığı AlphaGo, Go oyununda aramayı iki ağla yönetiyordu: biri hamle öneriyor, öbürü konumu puanlıyordu. Adları politika ağı ve değer ağı; buradaki "değer"in 6\. makaledeki dikkat üçlüsünün değeriyle ilgisi yok. AlphaGo'nun ağacı daha ağır bir biçimdi: bazı dalları oyunun sonuna kadar oynatıp sonucu geriye, o dala götüren hamlelere işliyordu. Yine de Avrupa şampiyonuyla maçında, satranç programı Deep Blue'nun Kasparov'a karşı incelediğinden **binlerce kat az** konum değerlendirdi. Farkı, konumları daha akıllıca seçerek ve daha isabetli puanlayarak kapattı.

Aramanın değeri, değerlendiricinin kalitesi kadardır. Go'da değer ağı milyonlarca konumdan, kazanma ve kaybetme gibi kesin bir sinyalle eğitilmişti. Dil modelinde ara adımı çoğu zaman modelin kendisi puanlıyor. Ziru Chen ve arkadaşlarının ACL 2024'teki çalışması bunun eşiğini matematik ve veritabanı sorgusu yazma işlerinde ölçtü: puanlayıcı yaklaşık yüzde 90 isabetli değilse ağaç, birkaç tam cevap üretip en iyisini aynı puanlayıcıya seçtirmekten kayda değer biçimde iyi çıkmıyor, üstelik en az 10–20 kat yavaş. 24 oyununda bu eşiği aşan, iki sayı kaldığında sorulan kolay soruydu.

## Planlama neden ayrı bir başlık

Planlama, verilen bir başlangıçtan hedefe götüren ve her adımı kurallara uyan bir eylem sırası bulmaktır; arama onu bulmanın yollarından biri. En küçük örnek blok dünyasında: A bloğu B'nin üstünde, hedef B'nin A'nın üstünde olması. Üstü dolu blok kaldırılamadığı için önce A masaya konur, sonra B, A'nın üstüne. "B'yi kaldır" diye başlayan plan geçersizdir.

Karthik Valmeekam ve arkadaşlarının NeurIPS 2023'te sunduğu ölçüm takımı, bu dünyadan 600 görevle dört beceriyi ayrı ayrı sınıyor. 2023'ün GPT-4'ü:

| Beceri | başarı |
|---|---|
| geçerli bir plan üretme | %34,3 |
| bir planın geçerli olup olmadığını söyleme | %58,6 |
| beklenmedik bir değişiklikten sonra yeniden planlama | %48,1 |
| eylemlerin sonunda blokların nerede olacağını söyleme | %31,8 |

Arama ikinci ve dördüncü beceriye dayanır: her adımdan sonra durumu bilmek ve adayı denetlemek zorundadır. Durumu üç seferde iki kez yanlış söyleyen bir model, dalları var olmayan bir dünyada puanlar. Bu iki işi bir program üstlenebilir: durumu izler, kurala uymayan adımı reddeder; model yalnız önerir.

Bir yıl sonra uzun düşünmeye eğitilen o1-preview aynı 600 görevin yüzde 97,8'ini çözdü. Blokların ve eylemlerin adları ilgisiz sözcüklerle değiştirilince oran 52,8'e, 20–40 adımlık planlarda 23,6'ya indi (hakem değerlendirmesinden geçmemiş bir ön baskı). Aramanın bir kısmı zincirin içine taşınmış görünüyor. Plan uzadığında ya da tanıdık adlar kalktığında zayıflık geri geliyor.

## Aramanın disiplini

Elindeki işin saymayı mı, denetimi mi, ağacı mı istediğini küçük bir denemeyle görebilirsin. Cevabını bildiğin elli yüz soru al, her birine yirmi zincir çektir ve iki orana bak: doğru cevabın en az bir kez geldiği sorular ve en sık cevabın doğru olduğu sorular.

**İki oran da yüksekse** say. Beş on zincir çoğu zaman yeter.

**Doğru geliyor ama en sık değilse** sorun bulmakta değil seçmekte. Daha çok örnek yanlışı kesinleştirir. Gereken, doğruyu tanıyan bir denetim: varsa bir program, yoksa 35\. makaledeki gibi bir doğrulayıcı.

**Doğru neredeyse hiç gelmiyorsa** önce bulmak gerekir. Daha çok deneme kapsamayı büyütür. Zincirler erken bir adımda kayboluyorsa hesabı ara adımları puanlayan bir ağaca vermek daha iyi olabilir.

**Ağacı kurmadan önce puanını sına.** Sonucunu bildiğin ara durumlarda modele "hedefe hâlâ varılır mı" diye sor. Cevapları güvenilmezse ağaç, umut veren dalları da keser.

### Sırada ne var

Burada her ara adıma, hedefe hâlâ varılıp varılamayacağına bakarak bir puan verebildik. Puan yalnız en sonda gelirse, yazılmış binlerce token'dan hangilerinin işe yaradığı nasıl bulunur?

## Kaynakça

- Wang, X., Wei, J., Schuurmans, D., Le, Q. V., Chi, E. H., Narang, S., Chowdhery, A. & Zhou, D. (2023). *Self-Consistency Improves Chain of Thought Reasoning in Language Models*. ICLR 2023. [Bağlantı](https://arxiv.org/abs/2203.11171)
- Yao, S., Yu, D., Zhao, J., Shafran, I., Griffiths, T. L., Cao, Y. & Narasimhan, K. (2023). *Tree of Thoughts: Deliberate Problem Solving with Large Language Models*. NeurIPS 2023. [Bağlantı](http://papers.nips.cc/paper_files/paper/2023/hash/271db9922b8d1f4dd7aaef84ed5ac703-Abstract-Conference.html) · 24 oyununun yayımlanan kayıtları: [Bağlantı](https://github.com/princeton-nlp/tree-of-thought-llm/tree/master/logs/game24)
- Stechly, K., Valmeekam, K. & Kambhampati, S. (2025). *On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2402.08115)
- Silver, D., Huang, A., Maddison, C. J., Guez, A., Sifre, L., van den Driessche, G., Schrittwieser, J., Antonoglou, I., Panneershelvam, V., Lanctot, M., Dieleman, S., Grewe, D., Nham, J., Kalchbrenner, N., Sutskever, I., Lillicrap, T., Leach, M., Kavukcuoglu, K., Graepel, T. & Hassabis, D. (2016). *Mastering the game of Go with deep neural networks and tree search*. Nature, 529, s. 484–489. [Bağlantı](https://www.nature.com/articles/nature16961)
- Chen, Z., White, M., Mooney, R., Payani, A., Su, Y. & Sun, H. (2024). *When is Tree Search Useful for LLM Planning? It Depends on the Discriminator*. ACL 2024. [Bağlantı](https://arxiv.org/abs/2402.10890)
- Valmeekam, K., Marquez, M., Olmo, A., Sreedharan, S. & Kambhampati, S. (2023). *PlanBench: An Extensible Benchmark for Evaluating Large Language Models on Planning and Reasoning about Change*. NeurIPS 2023 Datasets and Benchmarks. [Bağlantı](http://papers.nips.cc/paper_files/paper/2023/hash/7a92bcdede88c7afd108072faf5485c8-Abstract-Datasets_and_Benchmarks.html)
- Valmeekam, K., Stechly, K. & Kambhampati, S. (2024). *LLMs Still Can't Plan; Can LRMs? A Preliminary Evaluation of OpenAI's o1 on PlanBench*. arXiv ön baskısı. [Bağlantı](https://arxiv.org/abs/2409.13373)
