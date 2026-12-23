---
article_id: article_3c251131-c57f-4e9c-980e-9d881af62653
title: "Ajan Ekonomisi: Maliyet, Gecikme, Güvenilirlik"
slug: ajan-ekonomisi-maliyet-gecikme-guvenilirlik
category: agents-and-retrieval
level: intermediate
reading_order: 60
summary: "Yirmi turluk bir ajan görevi gerçekte kaça gelir, süresi nereye gider ve ne zaman yeniden denemeye değer? Önbelleğin neyi ucuzlattığını, çözüm başına bedelin nasıl hesaplandığını ve tek bir iyi koşunun neden yetmediğini küçük hesaplarla gösterir."
tags:
  - ajan-ekonomisi
  - istem-onbellegi
  - gecis-basina-bedel
  - gecikme
  - guvenilirlik
content_hash: sha256:cd525b72adb9323dc7fa8b1f295ba0408a31b4e9e04bd1151ba9c3d9e4e76ac8
classification_version: 1
classification_batch: 14
revised_at: "2026-12-24"
revision_note: "Yeniden deneme zor görevleri de çözebilir, ama her deneme daha az çözüm getirir. “Adım adım düşün” istemi, modelin kendi hatalarını tekrarlamasını önlemez. Önbellek hesapları da düzeltildi."
---
## Fatura tek sayıya indirilmedi

55\. makaledeki kod onarım tablosunda bir ajan görev başına 13 sent, bir başkası 70 sent harcıyor. Ucuz olan hangisi? Görevler çözüldükten sonra bakınca sıra tersine dönüyor: 13 sentlik düzen görevlerin yalnızca yüzde 2,7'sini çözdüğü için çözülen bir görev 4,81 dolara geliyor, 70 sentlikte 2,19 dolara.

Koşunun fiyatı işin bedelini söylemiyor. Ajan her turda geçmişini baştan okuyor, bazı koşular boşa gidiyor, çağrılar birbirini bekliyor, 59'daki onay da bir insanın dakikalarını alıyor. Hangi kalemin nereden doğduğunu bilince neye dokunulacağı da belli olur.

## Fatura tur çarpı pencereyle büyür

21'deki durumsuz model geçmişi yalnızca pencereden görür. Bu yüzden ajan döngüsünde her tur pencerenin tamamı modele yeniden gönderilir ve yeniden fiyatlanır: sistem istemi, araç tanımları, o ana kadarki bütün eylemler ve gözlemler. İlk turda gelen bir gözlemi model yirminci turda hâlâ okur.

Küçük bir düzenek kuralım; sayılar açıklama amaçlı. Sistem istemi ile araç tanımları 4.000 token tutsun, her tur 1.000 token eklesin: bir eylem, bir gözlem. Birinci turun girdisi 5.000, onuncunun 14.000, yirmincinin 24.000 token olur. Yirmi turun toplamı 20 × 4.000 + 1.000 × (1 + 2 + … + 20) = 80.000 + 210.000 = 290.000 token. Kırk turda 160.000 + 820.000 = 980.000: iki kat tur, üç kattan fazla fatura. Büyüten ikinci parçadır, çünkü 1'den T'ye kadar sayıların toplamı T × (T + 1) / 2'dir ve tur sayısının karesiyle artar. Kare, pencere her turda uzadığı için çıkar; pencereyi sabit bir boyda tutsaydın her turda aynı sayıda token okunur, toplam da tur sayısıyla doğru orantılı büyürdü.

![Çizgi şeması; yatay eksen tur sayısı sıfırdan yirmiye, dikey eksen birikimli girdi bedeli sıfırdan üç yüz bin birime. Üstteki önbelleksiz eğri giderek dikleşir: onuncu turda 95.000, on beşincide 180.000, yirmincide 290.000. Alttaki istem önbellekli eğri çok daha yavaş yükselir ve 56.600'de biter; aradaki fark 5,1 kattır. Altta düzenek yazar: sistem istemi ile araç tanımları 4.000 token, her tur 1.000 token ekler; yeni token 1,25, okunan önek 0,1 katsayıyla fiyatlanır; toplamlar kendi hesabımızdır.](assets/tur-carpi-pencere-faturasi.svg "Şekil 1 — Aynı yirmi tur, iki fatura: önek yeniden hesaplanmazsa kare terimi onda bire iner")

Şekil 1'in alt eğrisi 26'da kurduğumuz önek paylaşımının ürün hâli. Anahtar ve değerler önlerindeki metne koşullanır; önek aynıysa hücreler de aynıdır ve yeniden hesaplanmaları gerekmez. Sağlayıcılar bunu **istem önbelleği** (prompt caching) adıyla fiyatlandırıyor. İki büyük sağlayıcının Aralık 2026'daki belgelerine göre önbelleğe yazılan token taban fiyatın 1,25 katı; sonraki çağrılarda oradan okunan token modele göre 0,1 ile 0,025 katı arasında. Kayıt birinde varsayılan olarak beş dakika yaşıyor ve her kullanımda bedelsiz yenileniyor, öbüründe otuz dakika yaşıyor. Daha uzun ömür daha pahalı yazılıyor: bir saat 2, on iki saat 2,5 katı.

İki sınır sessizce işliyor. Önbelleklenebilir en kısa önek modele göre 512 ile 4.096 token arasında; daha kısa istem önbelleğe girmiyor ve hata da vermiyor. Eşleşme de baştan itibaren birebir olmalı: değişen bir blok kendisinden sonraki her şeyi önbellekten düşürüyor, öncesine dokunmuyor.

Düzeneği 0,1 okuma katsayısıyla yeniden hesaplayalım; katsayılar belgelerden, toplam kendi hesabımız. Yirmi turda ortaya çıkan 24.000 token'ın her biri bir kez yazılır: 24.000 × 1,25 = 30.000 birim. Geri kalan 290.000 − 24.000 = 266.000 token önceki turlarda yazılmıştır ve önbellekten okunur: 266.000 × 0,1 = 26.600 birim. Toplam 56.600; önbelleksiz 290.000. Kare terimi kaybolmadı, okuma da geçmişle büyüyor; ama katsayısı onda bire indi. Kazanç on kat yerine 5,1 kat, çünkü her token'ın bir kez pahalıya yazılması gerekiyor.

Önek bozulursa kazanç zarara dönebilir. 49'daki protokolün araç listesini belirlenimci bir sırayla döndürmeyi önermesinin sebebi bu: araç tanımları önekin en başındadır. Sıra on birinci turda bir kez değişirse o tur bütün pencere yeniden yazılır, fatura 16.100 birim artar. Sıra her çağrıda değişirse hiçbir tur önbellekten okuyamaz ve yazma katsayısı yüzünden fatura önbelleksizden yüzde 25 pahalı olur: 290.000 × 1,25 = 362.500.

Beklemek de öneki düşürür. Yirminci tur önbellekle 23.000 × 0,1 + 1.000 × 1,25 = 3.550 birimdir. Ondan önce bir insan onayı on dakika sürerse beş dakikalık kayıt silinmiştir ve aynı tur 24.000 × 1,25 = 30.000 birime çıkar. Tek bir bekleyiş, bütün görevin önbellekli faturasını yarıya yakın artırır. Uzun bekleyeceğini bildiğin yerde uzun ömürlü kaydı seçmek ya da onayı görevin başına almak daha ucuzdur.

56'da pencere dolunca ne atılacağı bir tasarım kararıydı. Önbellek o kararların her birine bir fiyat koyuyor. Aynı düzenek, dört karar (kendi hesabımız):

| Karar | 20 turda okutulan token | 20 turun bedeli | 40 turun bedeli |
|---|---|---|---|
| Geçmişin tamamını tut | 290.000 | 56.600 | 148.600 |
| Her tur en eskiyi at, son beş turu tut | 170.000 | 113.600 | 246.600 |
| Geçmiş on turu aşınca topluca son beşe indir | 206.000 | 57.400 | 117.600 |
| Geçmiş yerine her tur yeniden yazılan 1.000 token'lık iç durum tut | 119.000 | 61.350 | 119.350 |

İkinci satır daha az token okutup iki kat para ödüyor. Baştan bir tur atılınca sistem istemi ile araç tanımları yine önbellekten okunur, ama arkalarındaki beş turun önündeki metin değişmiştir ve hepsi yeniden yazılır. Üçüncü satır aynı bedeli yirmi turda yalnızca iki kez öder. Pahalı olan, kesmeyi her turda yapmaktır. Böyle bir kararı tartarken iki sayıya bak: kaç token yeniden yazılacak, kaçı önbellekten okunacak.

Geçmişi özetletmek bu hesaba bir kalem daha ekler, çünkü özeti de bir model yazar ve çıktı token'ı girdininkinden beş altı kat pahalıdır. Onuncu turdan sonra 10.000 token'lık geçmişi 5.000 token'a indirdiğini düşün. Özeti üreten çağrı 14.000 token'ı okur (1.400 birim) ve beş katı fiyatla 5.000 token yazar (25.000 birim). Yeni geçmişi önbelleğe almak 6.250 birim daha tutar. Karşılığında sonraki her tur 5.000 token az okunur, yani yalnızca 500 birim kazanılır: özet kendini 65 turda öder. 1.000 token'a inen özet ise dokuz turda öder. Geçmişi yalnızca yarıya indiren bir özet para için yapılmaz; pencere doluyorsa ya da eski hatalar modeli yanıltıyorsa yapılır.

Önbellek tutunca faturanın ağırlığı çıktıya kayar. Tur başına 200 token çıktı yirmi turda 4.000 token, beş katı fiyatla 20.000 birimdir: önbelleksiz faturanın yüzde 6'sı, önbellekli faturanın yüzde 26'sı. Model her turda 1.000 token da düşünürse önbellekli faturanın üçte ikisi çıktı olur. 47'deki müşteri hizmeti ajanında maliyetin yüzde 95,9'unun girdiden gelmesi genel bir kural sayılmaz; orada her çağrıda uzun bir politika metni ile araç tanımları yineleniyordu.

## Geçiş başına bedel: puanı dolara bölmek

57'de puanı maliyetin yanına yazdık ama iki sayı olarak bıraktık. Mehmet Hamza Erol ve arkadaşlarının ICLR 2026 çalışması ikisini tek sayıya indiriyor. Modelin bir görevde tek denemesinin beklenen maliyeti *C*, doğru cevap verme olasılığı *R* olsun. Denemeler bağımsızsa ilk doğru cevaba kadar beklenen deneme sayısı 1 bölü *R*'dir: dörtte bir olasılıkla başaran model ortalama dört kez denenir. Bir doğru çözümün beklenen maliyeti de *C* bölü *R* olur; adı **geçiş başına bedel** (cost-of-pass). Model görevi hiç çözemiyorsa *R* sıfır, bedel sonsuz: ucuzluk çözümsüzlüğü kurtarmaz.

Bu hesap, cevabın yanlış olduğunu görebildiğini varsayar. Test geçmiyorsa ya da kayıt değişmemişse yeniden denersin. Yanlışı göremiyorsan ikinci deneme hiç başlamaz, yanlış cevap teslim edilir ve bedelini *C* bölü *R* göstermez.

Yazarların 2024 ve 2025 modelleriyle ölçtüğü şey, pahalı çağrının ucuz çözüm verebildiği. Basit sayısal işlerde hafif modeller, bilgi isteyen işlerde büyük modeller, zor sayısal işlerde ise token'ı daha pahalı olan akıl yürüten modeller en düşük bedeli veriyor. 33'teki çoğunluk oyu hiçbir soru kümesinde doğru cevabı ucuzlatmamış; 35'teki öz-düzeltme yalnızca bilgi sorularında ucuzlatmış.

Aynı bölmeyi 55'in tablosuna uygulayalım; girdiler Chunqiu Steven Xia ve arkadaşlarından, bölme kendi hesabımız.

![Dokuz satırlı tablo ve yatay çubuklar: görev başına dolar, çözülen görev yüzdesi, geçiş başına dolar. En ucuz çözümden en pahalıya: Moatless (Claude 3.5 Sonnet) 0,17, 26,7, 0,64; Agentless (GPT-4o) 0,70, 32,0, 2,19; AutoCodeRover (GPT-4) 0,45, 19,0, 2,37; SIMA (GPT-4o) 0,82, 27,7, 2,96; OpenHands (Claude 3.5 Sonnet) 1,14, 26,7, 4,27; vurgulu satır, tek getirmeli taban (GPT-4) 0,13, 2,7, 4,81; SWE-agent (Claude 3.5 Sonnet) 1,62, 23,0, 7,04; CodeR (GPT-4) 3,34, 28,3, 11,80; SWE-agent (GPT-4) 2,51, 18,0, 13,94. Notta fiyatların 2024 fiyatları olduğu ve bölmenin kendi hesabımız olduğu yazar.](assets/gecis-basina-bedel.svg "Şekil 2 — Aynı 300 görev, aynı tablo: puanı dolara bölünce sıra değişiyor")

55'te en yüksek puan ajansız hattındı: yüzde 32, görev başına 0,70 dolar. Bölünce bu dokuz düzenin birincisi, görev başına 17 sent harcayıp yüzde 26,7 çözen düzen oluyor; bir çözüm 64 sent. Görev başına en az harcayan tek getirmeli taban ise altıncı sıraya düşüyor. Ucuz koşu, ucuz çözüm değildir.

Bu sayılar iki türlü okunabilir ve yalnız biri kesindir. Tablodaki 300 görevin her biri bir kez denendi; ajansız hat 300 × 0,70 = 210 dolar harcayıp 96 görev çözdü, çözülen görev başına 2,19 dolar. Bunda varsayım yok. "Bu düzeni her görevi çözene kadar çalıştırırsam çözüm başına 2,19 dolar öderim" dersen hesap iyimser kalır, çünkü görevler eşit zorlukta değildir. Biri her denemede, öbürü dört denemede bir çözülen iki görev düşün: ortalama deneme sayısı (1 + 4) / 2 = 2,5'tir. Ortalama başarıdan gidersen 1 / 0,625 = 1,6 bulursun.

İnsanın zamanı da *C*'nin içindedir. Her denemeye saati 60 dolardan üç dakika bakan biri varsa deneme başına 3 dolar eklenir: (0,17 + 3) / 0,267 = 11,87 ve (0,70 + 3) / 0,32 = 11,56 dolar. Üç kattan büyük fark kapandı, sıra değişti. Sonucu insan kontrol edecekse isabet, token fiyatından daha çok para kazandırır.

Daha çok harcamak da kendiliğinden puan getirmiyor. 57'deki liderlik tablosu dokuz ölçütün yalnızca birinde en pahalı modeli Pareto sınırında buluyor. Birinde o model hiç koşturulmamış; ötekilerde daha ucuza en az onun kadar iyi puan alan bir başkası var. 2025 modelleri ve fiyatlarıyla yarışma programlama ölçütünde, aynı düzenin içinde, sınır şöyle çıkıyor: 1,46 dolara 27,0 puan, 12,08'e 39,1, 28,10'a 45,0, 44,04'e 58,0, 64,13'e 69,7. Sınır burada bitiyor; 268 dolar harcayan en pahalı model 51,5'te kalıyor.

Farkı çoğu zaman modelin çevresindeki düzen, yani döngü, araçlar ve istem açıyor. Bir web gezinme ölçütünde aynı model, Claude Sonnet 4, bir düzende 246 dolara 36,7 puan, öbüründe 1.577 dolara 40,0 puan alıyor: üç puan için altı kat para. Kod sorularında da 57'deki bulgu bu yönde. Cevabını eleştirip düzelten ve hata ayıklayan karmaşık düzenler, aynı büyük modelle, sıcaklığı artırarak yeniden deneyen basit tabanın 1,6 ile 3 katını, ağaç arayan düzen 55 katını harcıyor; hiçbirinin doğruluğu tabanınkinden anlamlı biçimde yüksek değil. O basit tabanın işlemesinin bir koşulu var: her sorunun yanında cevabı sınayan örnek testler duruyordu.

## Ucuz modeli ne zaman çağırmalı

Şekil 2'de aynı model bir düzende 64 sente, öbüründe 7 dolara çözüyor; önce düzene bakmak gerekiyor. Düzen belliyse 52'deki "büyük modeli gerektiğinde çağır" kuralı bir hesaba dönüşür.

Ucuz modelin çağrısı 1 sent, başarısı yüzde 30 olsun; pahalınınki 10 sent ve yüzde 100. Önce ucuzu dener, yanlışsa pahalıya geçersen beklenen bedel 1 + 0,7 × 10 = 8 sent: kazanç. Ucuzun başarısı yüzde 5 ise 1 + 0,95 × 10 = 10,5 sent: zarar. İki durumu ayıran, ucuz modelin geçiş başına bedelidir. İlkinde 1 / 0,30 = 3,3 sentle pahalının 10 sentinin altında, ikincisinde 1 / 0,05 = 20 sentle üstünde. Kural bu: ucuzu önce çağır, eğer bir çözümü pahalınınkinden ucuzsa ve yanlışını yakalayabiliyorsan. Hesap biraz iyimser, çünkü ucuzun çözemediği görevler zor olanlardır ve pahalı model onlarda kendi ortalamasından daha sık takılır.

Yanlışı yakalamanın iki yolu ölçülmüş. 57'nin basit tabanlarından biri küçük modelle başlıyor, soruyla verilen testler geçmezse büyüğe çıkıyor: 164 kod sorusunu 2024 fiyatlarıyla toplam 27 sente yüzde 85,0 doğrulukla bitiriyor. Hepsini büyük modele tek çağrıyla sormak 1,93 dolara yüzde 89,6. Çözüm başına yedi kat ucuz, ama beş puana yakın düşük. Hazır test yoksa kontrolü öğrenmek gerekir: Lingjiao Chen, Matei Zaharia ve James Zou'nun **basamaklama** (cascade) düzeninde sorgu önce ucuz modele gider, etiketli örneklerle eğitilmiş bir puanlayıcı cevabı güvenilmez bulursa bir üst modele geçilir. En iyi tek modelin doğruluğuna, veri kümesine göre yüzde 59 ile 98 daha az parayla erişiyor.

Modeli, cevabı hiç beklemeden de seçebilirsin. Isaac Ong ve arkadaşlarının **yönlendirici**si (router), sorguyu görüp güçlü modele mi zayıfa mı gideceğine karar veriyor; 13'teki tercih çiftleriyle, yani hangi cevabın hangisinden iyi bulunduğuyla eğitiliyor. Kazanç sorunun türüne ve razı olduğun kaliteye bağlı. Karşılaştırma, soruları iki modele rastgele dağıtan bir seçiciyle yapılıyor. Zayıf modelle güçlü model arasındaki puan farkının yüzde 80'ini kapatmak istersen yönlendirici aynı puana sohbet sorularında 2,5 kat, bilgi ve matematik sorularında 1,1 ile 1,3 kat ucuza ulaşıyor. Farkın yarısıyla yetinirsen bu oranlar 3,7 ile 1,4–1,5'e çıkıyor. Yönlendirici, eğitildiği verilere benzeyen sorularda işe yarıyor.

Basamakta da yönlendiricide de hata yakalanırsa boşa giden bir çağrı ödersin; yakalanmazsa yanlış cevap teslim edilir. Ölçümler de tek sorguluk işlerden geliyor. Ajanda önbellek modele aittir: onuncu turda model değiştirirsen yeni model 14.000 token'lık pencereyi baştan yazar, 2.550 yerine 17.500 birim. Bu yüzden ucuz modele konuşmanın ortasını devretmek yerine kendi başına biten bir alt görevi vermek daha hesaplıdır.

## Bir turun süresi nereye gider

Kullanıcının beklediği şey bir çağrının cevabı değil, görevin bitişidir. 28'de sürekli yığınlamanın kuyruktaki beklemeyi kısalttığını, üretim başladıktan sonraki hızı değiştirmediğini görmüştük. Tek çağrıda o kuyruğa bir kez girersin; elli çağrılık bir görev elli kez girer.

Bir turun süresi üç kalemdir: modelin çalıştığı süre, çağrının kuyrukta beklediği süre, aracın ya da insanın harcadığı süre. Michael Luo ve arkadaşlarının NSDI 2026 çalışması ilk ikisini ölçüyor. Düşün–eyle–gözle ajanında sunucu yarı yükteyken bu sürenin yüzde 39'u kuyrukta geçiyor, yük yüzde 90'a çıkınca yüzde 87'si. Üçüncü kalem bu ölçümde yok; orada 47'deki paralel çağrı işe yarar: iki bağımsız aramayı aynı turda yapmak süreyi 7,12 saniyeden 3,95'e indiriyordu.

Kuyruk neden bu kadar büyüyor? **Hat başı tıkanması** (head-of-line blocking) yüzünden: uzun bir çağrı arkasındakileri bekletir. Ajanda bu iki kez olur. Bir programın uzun çağrısı öbür programları, bekleyen çağrısı da kendi sonraki çağrılarını geciktirir. 28'de karar istekten her üretim yinelemesine inmişti; yazarlar onu istekten programa, yani görevin bütün çağrılarına çıkarıyor ve o ana kadar en az hizmet almış programı öne alıyor. Bir programın ne kadar süreceği önceden bilinmez, ama kısa olan çok hizmet almadan biter; böylece kısalar uzunların arkasında kalmaz. Uzun önekli çağrılar da hep aynı motora gider, çünkü 26'daki anahtar-değer önbelleği o motordadır. Aynı gecikmede iş hacmi, karşılaştırılan sisteme göre 2 ile 15 kat artıyor.

Programı görmek, hangi çağrının aceleye geldiğini de gösterir. Chaofan Lin ve arkadaşlarının OSDI 2024 çalışmasındaki örnek uzun bir belgeyi özetlemek: belge parçalara bölünür, her parça ayrı bir çağrıyla özetlenir, son çağrı bunları birleştirir. Parçaların hiçbirini kimse tek başına beklemez, hepsi büyük bir yığında birlikte işlenebilir. Birleştirme çağrısını ise kullanıcı bekler; onu küçük bir yığınla çabuk bitirmek gerekir. Her çağrıyı bağımsız bir istek sayan servis bu ayrımı göremez. Yazarlar isteme çağrıların birbirine nasıl bağlandığını gösteren etiketler koyuyor ve bu işte uçtan uca gecikme 2,4 kata kadar düşüyor. 53'teki gibi rollerin sırayla ve paralel çalıştığı bir yazılım ekibinde kazanç, her çağrıyı ayrı ayrı hızlandıran servise göre 11,7, zaten büyük yığın kullanan servise göre en çok 2,45 kat.

Öneki istekler arasında paylaştırmak da aynı işe yarar. Lianmin Zheng ve arkadaşlarının NeurIPS 2024 çalışması anahtar-değer önbelleğini ortak öneklerin ortak düğüm olduğu bir ağaçta tutuyor; ajan kontrolünün de bulunduğu ölçütlerde iş hacmi 6,4 kata kadar artıyor. Şekil 1'in alt eğrisini sunucu tarafında mümkün kılan, bu tür altyapıdır.

## Güvenilirlik: kaç deneme bütçelenir

Önce ne istediğini ayır. "Bu iş her seferinde doğru yapılsın" ile "bu iş en az bir kez doğru yapılsın" farklı sorulardır. Birincisini 47'deki pass^k ölçer: k denemenin hepsinde başarı. Daha çok deneme satın alarak yükselmez. İkincisi denemeyle artar.

Şekil 3, 57'de andığımız çalışmadan, aynı modelin üç alandaki pass^k eğrisini gösteriyor.

![Çizgi şeması; yatay eksende k bir, iki, üç, dört; dikey eksende k denemenin hepsinde başarı, sıfırdan bire. Aynı modelin üç çizgisi de k büyüdükçe iner: perakende 0,74'ten 0,53'e, havayolu 0,56'dan 0,40'a, kullanıcının da araç kullandığı telekom 0,34'ten 0,19'a. Altta modelin gpt-4.1, sıcaklığın 0 olduğu, değerlerin Barres ve arkadaşlarından geldiği ve kullanıcıyı üç alanda da bir modelin canlandırdığı yazar.](assets/pass-k-uc-alan.svg "Şekil 3 — Aynı model, üç alan: tek denemede 0,74'ten 0,34'e, dört denemenin dördünde 0,53'ten 0,19'a")

Perakendede tek denemenin başarısı 0,74. Her görev aynı olasılıkla çözülseydi dört denemenin dördünde başarı 0,74'ün dördüncü kuvveti, 0,30 olurdu; ölçülen 0,53. Farkı görmek için on görevin beşini her seferinde, öbür beşini yazı tura atar gibi (yüzde 48) çözen bir ajan düşün. Ortalaması 0,74, dört denemenin dördünü birden geçme payı 0,53'tür: beş kolay görev hep geçer, öbür beşinin payı 0,48'in dördüncü kuvvetiyle 0,05'e iner. Ortalama 0,74, kimi görevin hiç aksamadığını, kiminin yarı yarıya aksadığını gizler. Bu yüzden güvenilirliği görev türü başına ölçmek gerekir.

Telekomdaki düşüş de tek bir nedene bağlanamaz. Üç alanda da ajanın karşısındaki kullanıcıyı bir model canlandırıyor; telekomda bu kullanıcı işlemi kendi telefonunda kendisi yapıyor. Aynı telekom görevleri, bütün araçlar ajandayken ve kullanıcı yokken 0,52 ile çözülüyor. Araya bir kullanıcı koyup işlemi ona yaptırmak bunu 0,34'e indiriyor: 18 puan. Ama telekom, kullanıcı yokken bile perakendenin kullanıcılı 0,74'ünün 22 puan altında; demek ki görevlerin kendisi de ajana daha zor geliyor.

İkinci soruya, en az bir kez çözmeye gelince: ilk denemede çözülmeyen görev ikincide de çözülebilir, ama daha seyrek. Bu olasılık Şekil 3'ten hesaplanabilir. Perakendede ilkinde kaçıp ikincide çözülen görevlerin payı 0,74 − 0,64 = 0,10'dur; ilkinde kaçan 0,26'ya bölünce 0,38 çıkar. Telekomda aynı hesap 0,12 verir. Her yeni denemenin önünde daha zor görevler kaldığı için getirisi de azalır. 48'deki kod onarım ajanı 300 görevde altı kez koşturulmuş; en az bir kez çözülen görevlerin payı ölçülmüş. Yalnızca çözülmeyenlerin yeniden denendiğini ve denemenin Şekil 2'deki gibi 2,51 dolar tuttuğunu varsayarsak ek çözümün bedeli şöyle çıkıyor (bedel kendi hesabımız):

| Deneme | En az bir kez çözülen (yüzde) | Bu denemenin getirdiği bir çözümün bedeli |
|---|---|---|
| 1 | 17,94 | 14 dolar |
| 2 | 23,89 | 35 dolar |
| 3 | 27,35 | 55 dolar |
| 4 | 29,67 | 79 dolar |

İkinci satırı elle kuralım. İlk denemeden sonra her 100 görevin 82,06'sı çözülmemiştir. Onları yeniden denemek 82,06 × 2,51 = 206 dolar tutar ve 5,95 yeni çözüm getirir; çözüm başına 35 dolar. Durma kuralı tablodan çıkar: sıradaki denemenin getireceği çözüm, görevi daha güçlü bir modele ya da insana vermekten pahalıysa dur. Hesap yine doğru sonucu tanıyabildiğin yerde geçer; burada onu ölçütün testleri tanıyor.

Uzunluk ikinci bir düşüş getirir. Akshit Sinha ve arkadaşlarının ICLR 2026 çalışmasındaki formüle göre her adımın doğru olma olasılığı *p* sabit ve bağımsızsa, *s* başarı oranıyla bitirilebilen en uzun görev ln *s* bölü ln *p* adımdır. Yüzde 50 başarı için *p* = 0,99'da 69, 0,999'da 693 adım. Kısa bir sınavda bir puandan az görünen bu iyileşme, ufku on kat uzatır; çünkü adım başına hata payı 0,01'den 0,001'e, onda birine iner.

Formül gerçek görevlerde tutmuyor. Yüzde 80 başarı istersen ufkun 0,32 katına inmesini öngörür (ln 0,8 bölü ln 0,5); 40'ta ölçülen oran kabaca beşte birdi. Adım doğruluğu görevden göreve de, görevin içinde de değişiyor. Yazarlar planı ve gereken bilgiyi isteme yazıp yalnızca yürütmeyi ölçtüklerinde bile doğruluk ilerledikçe düşüyor. Sebep yalnızca pencerenin uzaması değil: model, pencerede kendi eski hatalarını gördükçe daha çok hata yapıyor. Buna **kendi hatasına koşullanma** (self-conditioning) diyorlar ve modeli büyütmek bunu düzeltmiyor.

İsteme "adım adım düşün" yazmak da düzeltmiyor; tek turda yürütülen adım sayısını artırıyor, ama hatalar biriktikçe doğruluk yine iniyor. Koşullanmayı kıran, 34'teki gibi düşünmeyi pekiştirmeli öğrenmeyle öğrenmiş modeller. İkinci çare eski turları pencereden çıkarmak; ancak uzak turlara ihtiyaç duymayan görevde uygulanabilir. Bunu her turda yapmak önbelleği bozuyordu, topluca yapmak iki isteği birden karşılar.

Son kalem, uzun koşuda sonuçların saçılması. Axel Backlund ve Lukas Petersson'un 2025 tarihli, hakemli olmayan ölçütünde ajan 500 dolarla bir otomat işletmeye başlıyor; koşu yüzlerce benzetilmiş gün ve yirmi milyondan fazla token sürebiliyor. Koşu sonunda net değere, yani kasadaki para ile satılmamış malın toplamına bakılıyor. En iyi modelin beş koşuluk ortalaması 2.218 dolar. Ama beş koşunun ikisinde net değer artmıyor, en kötüsü 476 dolarla, yani zararla bitiyor. Bozulma pencerenin dolmasıyla açıklanamıyor: ajan teslimat takvimini yanlış okuyor, siparişi unutuyor ya da çıkamadığı bir döngüye giriyor. Böyle bir işte ortalama yanıltır. Kabul edebileceğin en kötü sonucu baştan belirle ve koşuların kaçının onun altında kaldığını say.

## Ajan ekonomisinin disiplini

**Pencereyi seyrek değiştir.** Pencere her turda uzuyorsa girdi faturası tur sayısının karesiyle büyür; önbellek bunu yavaşlatır, ama önek aynı kaldıkça. Kesmeyi ve özeti topluca yap.

**Çözüm başına bedeli karşılaştır.** Deneme bedelini, içine insanın kontrol süresini de katarak, başarı oranına böl.

**Yanlışı yakalayabildiğin yerde yeniden dene.** Ucuz modelle başlamak da ikinci deneme de bu koşula dayanır; sıradaki çözümün bedeli başka bir yolunkini geçince dur.

**Süreyi ve güvenilirliği görevin tamamında ölç.** Çağrılar tek tek hızlanırken görev kuyrukta bekleyebilir; ortalaması yüksek bir ajan bazı görevlerde hep aksayabilir.

### Sırada ne var

Faz 6 boyunca her ölçüm bir hedef varsaydı: puan, dolar, pass^k, hepsi görevin ne olduğunu bildiğimizi kabul etti. Oysa 57'de cetvel hedefe dönüşünce ajanın kısayol bulduğunu görmüştük. Sıradaki faz oradan başlıyor: bir modele ne istediğimizi söylemek neden zordur, söylediğimiz şeyle istediğimiz şey nerede ayrışır, ayrıştığında model neyi kovalar?

## Kaynakça

- Xia, C. S., Deng, Y., Dunn, S. & Zhang, L. (2025). *Demystifying LLM-Based Software Engineering Agents*. Proceedings of the ACM on Software Engineering 2(FSE), s. 801–824. [Bağlantı](https://doi.org/10.1145/3715754)
- Anthropic (2026). *Prompt caching*. Claude API resmî belgelendirmesi (erişim: Aralık 2026). [Bağlantı](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- OpenAI (2026). *Prompt caching*. OpenAI API resmî belgelendirmesi (erişim: Aralık 2026). [Bağlantı](https://developers.openai.com/api/docs/guides/prompt-caching)
- Erol, M. H., El, B., Suzgun, M., Yüksekgönül, M. & Zou, J. (2026). *Cost-of-Pass: An Economic Framework for Evaluating Language Models*. ICLR 2026. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2026/hash/399d54cce01e782192b3d7ecbe607a96-Abstract-Conference.html)
- Kapoor, S., Stroebl, B., Kirgis, P., Nadgir, N., Siegel, Z. S., Wei, B., Xue, T., Chen, Z., Chen, F., Utpala, S., Ndzomga, F., Oruganty, D., Luskin, S., Liu, K., Yu, B., Arora, A., Hahm, D., Trivedi, H., Sun, H., Lee, J., Jin, T., Mai, Y., Zhou, Y., Zhu, Y., Bommasani, R., Kang, D., Song, D., Henderson, P., Su, Y., Liang, P. & Narayanan, A. (2026). *Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation*. ICLR 2026. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2026/hash/a0928f924a344aaebbb7f6cd8d56e34c-Abstract-Conference.html)
- Kapoor, S., Stroebl, B., Siegel, Z. S., Nadgir, N. & Narayanan, A. (2025). *AI Agents That Matter*. Transactions on Machine Learning Research. [Bağlantı](https://openreview.net/forum?id=Zy4uFzMviZ)
- Chen, L., Zaharia, M. & Zou, J. (2024). *FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance*. Transactions on Machine Learning Research. [Bağlantı](https://openreview.net/forum?id=cSimKw5p6R)
- Ong, I., Almahairi, A., Wu, V., Chiang, W.-L., Wu, T., Gonzalez, J. E., Kadous, M. W. & Stoica, I. (2025). *RouteLLM: Learning to Route LLMs from Preference Data*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5503a7c69d48a2f86fc00b3dc09de686-Abstract-Conference.html)
- Luo, M., Shi, X., Cai, C., Zhang, T., Wong, J., Wang, Y., Wang, C., Huang, Y., Chen, Z., Gonzalez, J. E. & Stoica, I. (2026). *Agentix: An Efficient Serving Engine for LLM Agents as General Programs* (ön baskı adı: *Autellix: An Efficient Serving Engine for LLM Agents as General Programs*). 23rd USENIX Symposium on Networked Systems Design and Implementation (NSDI '26), s. 2443–2459. [Bağlantı](https://www.usenix.org/conference/nsdi26/presentation/luo)
- Lin, C., Han, Z., Zhang, C., Yang, Y., Yang, F., Chen, C. & Qiu, L. (2024). *Parrot: Efficient Serving of LLM-based Applications with Semantic Variable*. OSDI 2024. [Bağlantı](https://www.usenix.org/conference/osdi24/presentation/lin-chaofan)
- Zheng, L., Yin, L., Xie, Z., Sun, C., Huang, J., Yu, C. H., Cao, S., Kozyrakis, C., Stoica, I., Gonzalez, J. E., Barrett, C. & Sheng, Y. (2024). *SGLang: Efficient Execution of Structured Language Model Programs*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/724be4472168f31ba1c9ac630f15dec8-Abstract-Conference.html)
- Barres, V., Dong, H., Ray, S., Si, X. & Narasimhan, K. (2026). *τ²-Bench: Evaluating Conversational Agents in a Dual-Control Environment*. ICML 2026, PMLR 306, s. 6736–6782. [Bağlantı](https://proceedings.mlr.press/v306/barres26a.html)
- Yang, J., Jimenez, C. E., Wettig, A., Lieret, K., Yao, S., Narasimhan, K. & Press, O. (2024). *SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/5a7c947568c1b1328ccc5230172e1e7c-Abstract-Conference.html)
- Sinha, A., Arun, A., Goel, S., Staab, S. & Geiping, J. (2026). *The Illusion of Diminishing Returns: Measuring Long Horizon Execution in LLMs*. ICLR 2026. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2026/hash/3b4e1336f775c3dba16ebbb8d2afd258-Abstract-Conference.html)
- Backlund, A. & Petersson, L. (2025). *Vending-Bench: A Benchmark for Long-Term Coherence of Autonomous Agents*. Hakemli olmayan ön çalışma (arXiv:2502.15840). [Bağlantı](https://arxiv.org/abs/2502.15840)
