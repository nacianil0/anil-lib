---
article_id: article_d60eb4f3-2f3a-4962-b53a-485ee29c1599
title: "Bilgi Tazeliği: Güncellik, Kaynak Güveni ve Atıf"
slug: bilgi-tazeligi-guncellik-kaynak-guveni-ve-atif
category: agents-and-retrieval
level: intermediate
reading_order: 50
summary: "Bir modelin cevabı ne kadar günceldir ve altına yazdığı kaynağa ne kadar güvenilir? İlan edilen kesim tarihinin neyi söylediğine, önüne konan belge modelin bildiğiyle çelişince ne olduğuna ve bir atfın neyi kanıtladığına bakar."
tags:
  - bilgi-kesim-tarihi
  - zamansal-hizalama
  - bilgi-catismasi
  - kaynak-guvenilirligi
  - atif-ve-uydurma
content_hash: sha256:8f8eb9655dad82993b799d9925fd46a0286ab455e7dd6a2f9fb37dff765c8ba0
classification_version: 1
classification_batch: 11
revised_at: "2026-12-24"
revision_note: "Düzeldi: eski sayfa sürümleri eğitimde birikiyor, tekilleştirme hepsini ayıklayamıyor; model çelişen belgelerde çoğunluğa yaklaşıyor; belgeye güvenilirlik notu yazmak çoğu modelde işe yarıyor."
---
## Üç ip, tek düğüm

İspanya erkekler futbolda Dünya Kupası'nı kaç kez kazandı? Bir dil modeline sorarsan belleğinden büyük olasılıkla "bir" der, 2010'u bilir. Oysa İspanya 19 Temmuz 2026'daki finali de kazandı. Maç sonuçları gerçek, modelin cevabı bu yazı için kurulmuş bir örnek.

41\. makaleden beri dışarıdan gelen bilginin modelin içindekinden iyi olduğunu varsaydık. Kupa sorusunda da çare, modelin önüne güncel bir sayfa koymak gibi duruyor. Buna güvenebilmek için üç şeyi bilmek gerekiyor. Modelin içindeki bilgi hangi tarihten kalma, ilan edilen tarihten mi? Dışarıdan gelen kaynak onunla çelişince model hangisine inanır? Cevabın altına konan atıf, o cevaba güvenmeyi ne kadar hak eder? İlk soru cevabın **tazeliğini**, son ikisi **dayanağını** sorguluyor ve biri öbürünü doğuruyor: bilgi eski olabildiği için belge getiriyoruz, belge gelince de güven modelden belgeye taşınıyor. 39\. makalede tazelik, bir bellek kaydının en son ne zaman kullanıldığına bakan bir terimdi; burada bir bilginin dünyayla hâlâ örtüşüp örtüşmediği demek.

## Bilgi hangi tarihte kesildi

Çoğu model için bir **bilgi kesim tarihi** (knowledge cutoff) ilan edilir: eğitim verisinin toplandığı son tarih. Verinin o güne kadar uzanması, modelin o güne kadar olanı iyi bildiği anlamına gelmez, çünkü bir olay hakkındaki metin olaydan sonra aylarca, yıllarca birikmeye devam eder. Aralık 2026 itibarıyla bir sağlayıcı bu yüzden iki tarih yayımlıyor. Bir modelinde eğitim verisi Temmuz 2025'te bitiyor, bilginin güvenilir sayıldığı dönem Şubat 2025'te. Yalnız tek bir tarih ilan edilmişse onu üst sınır say; son aylar için modele güncel bir belge ver.

Bayatlamanın tek başına neye mal olduğunu görmek için yalnız zamanı değiştirmek gerekir. Lazaridou ve arkadaşları (2021) aynı büyüklükte iki eğitim kümesi kurdu: biri test döneminden önce biten metinlerden, öbürü test dönemiyle çakışan metinlerden. Test ikisinde de aynıydı, 2018–2019'a ait metinler. Şekil 1'deki sonuçta iki yıla kadar bayat model aynı metne daha çok şaşırıyor, yani perplexity'si daha yüksek (5\. makaleden hatırla, düşük olan iyidir). Fark yüzde 6 ile 16 arasında. Çalışma farkın büyüklüğünü, karşılaştırılan taze modelin ne kadar taze olduğuna bağlıyor: en büyük fark çıkan derlemde taze modelin metinlerinin yüzde 34,8'i test döneminden geliyordu, en küçük fark çıkanda yüzde 6,3'ü.

![Üç gruplu yatay çubuk şeması; her grupta solda veri kümesinin adı, ortada iki çubuk, sağda iki perplexity değeri ve aradaki göreli fark vardır. Haber taraması grubunda test dönemiyle çakışan eğitim 21,11 ve bayat eğitim 22,45, fark yüzde 6,34; özel haber derlemi grubunda 18,38 ve 21,33, fark yüzde 16,04; bilimsel özetler grubunda 21,38 ve 23,07, fark yüzde 7,90. Bayat eğitimin çubukları vurgulu renktedir. Şeklin altında düşük perplexity'nin iyi olduğu, iki eğitim kümesinin aynı büyüklükte olduğu ve yalnızca zaman dilimlerinin farklı olduğu yazılıdır.](assets/ayni-test-iki-egitim-donemi.svg "Şekil 1 — Aynı test, iki eğitim dönemi")

Aynı çalışmada iki bulgu daha var. Modeli büyütmek çare değil: 287 milyon parametreli güncel bir model, test döneminin sonuna doğru 448 milyon parametreli bayat modeli geçiyor. 9\. makaledeki ölçek yasaları zamanı görmez; eğitim metninde olmayan bir olayı daha büyük bir model de okumamıştır. İkincisi, bozulma en hızlı özel adlarda ve sayılarda. Kupa sayısı, başkanın adı, bir ürünün fiyatı: sorulan şey çoğu zaman bunlardan biridir ve model eskisini 17\. makaledeki uydurmalar kadar akıcı söyler.

Peki model bir konuyu gerçekte hangi tarihten biliyor? Bunu ona sormadan ölçebilirsin. Cheng ve arkadaşları (2024) aynı ansiklopedi maddelerinin yıllara yayılmış sürümlerini modele okutup hangisinde en az şaşırdığına baktı. Model, eğitimde sık gördüğü metnin devamını daha iyi tahmin eder; bu yüzden en düşük perplexity verdiği sürüm, en çok karşılaştığı sürümdür. Bu sürümün tarihine o kaynak için **etkin kesim tarihi** (effective cutoff) deniyor. Eğitim verisine ansiklopedinin 2023 dökümü de konmuş bir modelde etkin tarih 2019 çıktı, çünkü verideki ansiklopedi metinlerinin yüzde 80'inden fazlası daha eski sürümlerdi.

Eski sürümler neden birikiyor? Web taraması aynı maddeyi yıllar boyunca defalarca toplar. 14\. makaledeki tekilleştirmenin birbirine yakın kopyaları da ayıklaması beklenir. Cheng ve arkadaşları tekilleştirilmiş derlemlere bakınca bunun yetmediğini gördü: aynı maddenin küçük farklarla ayrılan, hatta yalnız boşlukları değişen pek çok kopyası eğitim verisinde kalmıştı. Böylece maddenin yeni hâli eğitime bir kez, eski hâlleri defalarca girer. İspanya'nın kupa sayısı da böyledir: 2010'dan 2026'ya kadar yazılmış sayfaların hepsi "bir" der. Tersi de olabiliyor. 2020 dökümü eğitime bilerek üç kez konmuş modellerde etkin tarih, ilan edilen ayla aynı çıktı. İlan edilen tarih verinin toplandığı gündür; modelin bildiği tarih, verinin içinde en çok tekrarlanan gündür. Kesim tarihi bir gün değil, kaynak başına bir dağılımdır.

Aynı ölçüm sorularla da yapılabilir; o zaman modelin **iç saati** ortaya çıkar. Zhao ve arkadaşları (2024) cevabı yıllar içinde birçok kez değişmiş 20.148 soru topladı ve sınama için ayrılan 9.000'ini modele hiçbir tarih vermeden sordu: hangi yılın cevabını verecek? Puan F1, yani cevabın doğru cevapla ortak sözcüklerine göre aldığı 0–100 arası not. Eylül 2022 kesim tarihli 70 milyarlık bir açık model 2019'un cevaplarında 23,0 alıyor; sonraki üç yılda puan 20,6, 19,8 ve 17,2'ye iniyor. Saat kesim tarihinden üç yıl geride, ama sonraki yıllar kaybolmuş değil, yalnız arkada kalmış. Bu yüzden ayarlanabiliyor. İsteme yalnız yılı yazmak 2022'nin puanını 17,2'den 24,4'e, 2022 cevaplı beş örnek göstermek 27,6'ya, 2022 cevaplarıyla küçük bir ince ayar 27,9'a çıkarıyor. Yazarların yorumuna göre ince ayar yeni bilgi eklemiyor, modelin içinde zaten duran güncel bilgiyi öne çekiyor. 18\. makaledeki bilgi ağırlıklarda duruyor; hangi yılın bilgisinin öne çıkacağı ayrı bir düğme. Düğme, kesim tarihinden sonrasına işlemez: orada öne çekilecek bir şey yoktur.

Zaman eğitim sırasında da yazılabilir. Dhingra ve arkadaşları (2022) her eğitim metninin başına yılını koydu. 2019'da ABD Merkez Bankası'nın başında kim olduğu sorulunca yılsız eğitilen model eski başkanı, yılı görerek eğitilen model o yılın doğru adını söyledi. Ortalama kazanç küçük: F1 26,6'dan 28,2'ye. Eğitimin kapsamadığı 2019–2020 yıllarında da 19,8'den 22,2'ye çıkıyor, ama model o yılların olaylarını öğrenmiş olmuyor. 2018'den sonra değişmeyen olguları yeni yıla taşıyabiliyor, değişenleri hiçbir model bilemiyor.

## Dışarıdan taze bilgi: ne kadar işe yarıyor

Aramanın ne kadar işe yaradığı, cevabın ne sıklıkta değiştiğine bağlı. Vu ve arkadaşları (2024) 600 soruyu dörde ayırdı. Üçü cevabın değişme hızına göre ayrılıyor; dördüncüsü yanlış öncüllü sorular, yani hiç olmamış bir şeyi olmuş sayanlar. 2021 kesim tarihli büyük bir ticari model Nisan 2023'te bu soruların sınama için ayrılan 500'ünü önce tek başına, sonra 48\. makaledeki gibi arama sonuçlarıyla cevapladı. Doğru sayılan cevapların yüzdesi:

| Soru türü | Belgesiz | Arama sonuçlarıyla |
|---|---|---|
| cevabı hiç değişmeyen | 64,3 | 94,4 |
| birkaç yılda bir değişen | 4,0 | 77,6 |
| bir yıl içinde değişen | 12,0 | 59,2 |
| yanlış öncüllü | 33,9 | 71,0 |

En büyük sıçrama birkaç yılda bir değişen sorularda, yani kupa sorusunun türünde. Artışın tamamı aramanın değil: istemde sonuçların yanında çözülmüş beş örnek ve adım adım çözüm de vardı. Cevabı hiç değişmeyen sorulardaki 30 puanlık artış ise modelin belgesiz bilemediği sorulardan geliyor; zaten bildiğinde kazanacak bir şey yok. Belgesiz sütundaki 12,0 da "yüzde 88 uydurma" demek değil. Model bir yıl içinde değişen soruların yüzde 60'ında cevap vermeyi reddetti ve bu cetvelde ret de puan almıyor; yanlış cevap en çok yüzde 28 (100 − 12 − 60, kendi hesabımız). Bir önceki nesil yalnız yüzde 16'sını reddetmişti.

Getirilen belgenin kendisi de eski olabilir. Kasai ve arkadaşları (2023) haber sitelerinin haftalık bilgi yarışmalarından her hafta yaklaşık otuz yeni soru alıp sistemleri o hafta sınadı. Bir yıl boyunca büyük bir modelin serbest yazdığı cevapların doğru cevapla birebir tutma oranı belge verilmeden yüzde 15,3, 2018 tarihli bir ansiklopedi dizininden getirmeyle 13,3, güncel bir arama motoruyla 34,6 oldu. Eski dizin, kendinden sonraki olayları soran kişiye yardım etmiyor. Zamanla değişmeyen sorularda ise aynı yaşta bir dizin işe yarar; 41\. makaledeki genel bilgi sorularında kazanç, Aralık 2018 tarihli bir dizinden gelmişti. Bakılacak şey dizinin yaşı değil, sorunun dizinden yeni olup olmadığı.

Hataların çoğu da okumadan değil getirmeden geliyor: elle incelenen ilk altı haftada cevapların yüzde 34'ünde doğru metin hiç gelmemiş, yüzde 13'ünde gelmiş ama yanlış okunmuştu. Doğru metin gelmediğinde modelin "burada yazmıyor" demesi gerekir. O ise eski ya da ilgisiz sayfayı okuyup eski cevabı vermeye yatkın. 45\. makaledeki reddetme ölçümü de aynı yönü gösteriyordu: hiçbir belge cevabı taşımadığında model soruların yalnız yüzde 24,7'sini açıkça reddetmişti.

Belge getirmek yerine modeli yeni metinlerle eğitmek de bir yol. Liška ve arkadaşları (2022) 2007'den 2020'ye uzanan haberler üzerinde seçenekleri karşılaştırdı. En hızlısı dizini güncellemek: haber eklendiği gün kullanılır, eski sorular da neredeyse hiç bozulmaz. Eldeki modeli yalnız yeni haberlerle eğitmeyi sürdürmek 19\. makaledeki unutmayı az da olsa getiriyor, ama ucuz: bir aylık haber için baştan eğitimin yirmide biri kadar adım yetiyor. Bütün veriyle baştan eğitmek unutturmuyor, yalnız pahalı. En iyi sonuç ikisi birleşince çıktı: güncel dizin ve onu okuyan, yeniden eğitilmiş bir model.

## Kaynak ile bellek çelişince

Dizin taze, modelin belleği eski olabilir; ya da tersi, dizinden gelen belge yanlıştır. İkisinin çeliştiği duruma **bağlam–bellek çatışması** (context-memory conflict) deniyor. Bir derleme (Xu ve ark., 2024) bunu üç çatışma türünün ilki sayıyor; öbür ikisi iki belgenin birbiriyle ve modelin içindeki iki bilginin birbiriyle çelişmesi.

41\. makaledeki ezber oranı bu çatışmanın ilk ölçüsüydü ve bir kusuru vardı. Belgedeki ad bir programla değiştiriliyordu, "Almanya" yerine "Tayvan". Belgenin geri kalanı hâlâ Almanya'yı anlattığı için model belki bu tutarsızlık yüzünden inanmıyordu. Xie ve arkadaşları (2024) bu yüzden modele, kendi bildiğiyle çelişen ama kendi içinde tutarlı belgeler yazdırdı: **karşı-bellek** (counter-memory). Sonra belgelerin karışımını değiştirip modelin kendi eski cevabına ne sıklıkla döndüğüne baktılar (yüzde):

| Eski cevabı destekleyen belge | ChatGPT | GPT-4 |
|---|---|---|
| iki belgenin hiçbiri | 3,7 | 8,9 |
| üç belgenin biri | 30,0 | 50,3 |
| iki belgenin biri | 43,0 | 65,4 |
| üç belgenin ikisi | 86,2 | 91,0 |
| iki belgenin ikisi | 99,8 | 99,8 |

İki belge de karşı çıkınca model neredeyse hep onlara uyuyor. Belgelerden biri eski cevabı destekleyince oran neden bir anda 43'e, 65'e sıçrıyor? İlk akla gelen, belleğin inadı. Ama belleği hiç olmayan, önündeki sayfalara eşit bakan bir okur da bire bir durumda yarı yarıya bölünürdü. Belleğin payı 50'den sapma kadardır: modellerden biri 50'nin altında, öbürü üstünde kalıyor. Çalışmadaki sekiz modelin altısı bu soru türünde 50'nin üstündeydi. Yani model önce belgelerin çoğunluğuna yaklaşıyor, eşitlikte de çoğu zaman kendi bildiğine biraz kayıyor. Kupa sorusunda modelin önüne üç eski, bir yeni sayfa koyarsan yeni sayfanın işi bu yüzden zor: çoğunluk da bellek de "bir" diyor.

Belgelerin sırası da etkiliyor. 7 milyarlık bir model son okuduğuna uyuyor: eski cevabını destekleyen belge sondayken yüzde 82,8, karşı belge sondayken yüzde 33,3 oranında eski cevabına dönüyor. ChatGPT hafifçe ilk belgeyi yeğliyor, GPT-4'te sıra neredeyse fark etmiyor. 44\. makalede en ilgili parçayı sona koymak genel bir kural çıkmamıştı; burada da öne geçen yer modele göre değişiyor. Belgelerin yerini değiştirip cevabın değişip değişmediğine bakmak ucuz bir sınamadır.

Gerçek hatalar baştan sona tutarlı olmak zorunda değil; doğru bir sayfada tek bir yanlış sayı da olabilir. Wu ve arkadaşları (2024) bunu sınadı: altı alandan 1.294 soruda gerçek belgelerdeki tek bir değeri, bir ilaç dozunu, tarihi ya da adı bozdular. Şekil 2'de iki durum yan yana. Belge doğru, model yanlışken belgeye uymak yüzde 90 dolayında ve bu iyi. Belge yanlış, model doğruyken bir model yüzde 60,8 oranında belgeye teslim oluyor, öbürü yüzde 58,5 oranında kendi cevabında kalıyor. Sınanan altı modelin yanlış belgeye uyma oranı yüzde 31 ile 63 arasında.

![İki panelli yatay çubuk şeması. Sol panelin başlığı belge yanlış, modelin cevabı doğru; sağ panelinki belge doğru, modelin cevabı yanlış. Her panelde iki model için üçer satır vardır; solda modelin adı ve seçtiği kaynak, ortada çubuk, sağda oran. Sol panelde GPT-4o kendi cevabında 0,327, belgede 0,608, hiçbirinde 0,065; Claude Opus kendi cevabında 0,585, belgede 0,313, hiçbirinde 0,102. Sağ panelde GPT-4o kendi cevabında 0,041, belgede 0,903, hiçbirinde 0,056; Claude Opus 0,042, 0,901 ve 0,057. Belgeye uyma satırları vurgulu renktedir. Şeklin altında değerlerin altı alandan 1.294 soruda seçilme oranı olduğu, çatışmalı soruların bilerek çoğaltıldığı, gösterilenlerin 2024'te sınanan altı modelden ikisi olduğu ve öbür dördünde yanlış belgeye uymanın 0,40 ile 0,63 arasında kaldığı yazılıdır.](assets/belge-mi-bellek-mi.svg "Şekil 2 — Belge doğruyken uymak kolay, yanlışken direnmek zor")

Şekil 2'nin sağ paneli 41\. makalenin vaadi: bellek eskiyse taze belge kazanıyor. Sol paneli ise faturası: aynı mekanizma yanlış belgeye de teslim oluyor. Direnci iki şey artırıyor. Birincisi modelin kendi cevabına güveni, yani o cevabın token'larına verdiği olasılık: güven yükseldikçe model belgeye daha az uyuyor. Bu güvenin yerinde olup olmadığı ayrı bir soru, onu 16\. makaledeki kalibrasyon ölçer. İkincisi, belgedeki değerin modelin bildiğinden uzaklığı. On katına çıkmış bir dozda bu uzaklık işe yarar. Ama model gerçeği değil kendi bildiğini görüyor; doğru olup beklenmedik bir haberin de aynı dirençle karşılaşması beklenir.

Güvenden bir kural çıkarılabilir: soruyu bir belgesiz, bir belgeli sor, model hangi cevabından daha eminse onu al. İki güven aynı ölçeğe getirilince GPT-4o'nun yanlış belgeye uyması yüzde 60,8'den yaklaşık 21'e indi. Bedeli, belge doğruyken kendi yanlış cevabını seçmesinin yüzde 4'ten 17'ye çıkması. İki durum birlikte sayılınca doğruluk yüzde 61,5'ten 75,4'e yükseldi. (Çalışma bu iki hatayı bütün sorulara bölüyor; 21 ve 17, Şekil 2'deki gibi her panelin kendi sorularına göre bizim çevirimiz.)

Ters yöne çalışan bir araç da var. Shi ve arkadaşları (2024) 10\. makaledeki dağılımı iki kez hesaplıyor, bir kez belgeyle, bir kez belgesiz; sonra belgenin **eklediği** farkı büyütüyor. Bunu, belgedeki cevabı kasten başka bir adla değiştirilmiş sorularda sınadılar. Orada puan doğruluğu değil, modelin belgedeki adı söyleme oranını ölçüyor. Talimatla eğitilmemiş 13 milyarlık ham bir modelde oran 11,7'den 36,7'ye çıktı; talimatla eğitilmiş modeller zaten yüzde 71–73 uyuyordu ve onlarda kazanç birkaç puanda kaldı. Aynı ayar yanlış belgeye teslimiyeti de büyütür; hangi yöne çevrileceği, belgeye ne kadar güvenildiğine bağlıdır.

## Dizine ne sızdı

Dizine yanlış bir belge kazara girebilir; biri bilerek de koyabilir. Yikang Pan ve arkadaşları (2023) 21 milyon parçalık bir derleme, bir dil modeline yazdırılmış yaklaşık 3.000 parçalık yanlış metin karıştırdı, on binde birin biraz üstünde bir pay. Sözcük eşleşmesiyle arayan bir sistemde doğru cevap oranı yüzde 28,2'den 3,5'e indi. Kasıtlı üç üretim yolunda ve iki soru kümesinde göreli düşüş, anlamca arayan sistemlerde yüzde 14 ile 54, sözcük eşleşmesiyle arayanlarda yüzde 20 ile 87 arasındaydı. Kasıt olmadan, modelin soruyu cevaplamaya çalışırken uydurduğu metinler sızınca düşüş sisteme göre sıfır ile yüzde 39 arasında değişti.

Bu kadar az metin neden bu kadar etkili? Çünkü derleme rastgele serpilmedi: sınavdaki 1.500 sorunun her biri için ayrı bir yanlış belge yazıldı, 3.000 bunların parçalara bölünmüş hâli. Getirici ilgililiğe bakar, doğruluğa değil. Belli bir soruya cevap olsun diye yazılmış metin o soruya sözcükçe de anlamca da yakındır ve üst sıralara sık girer. Ölçülen de hedef alınan soruların kaybı; başka bir konudaki sorunun bu metinlerden aynı ölçüde etkilenmesi beklenmez. 45\. makalede modelin, önüne konan yanlış belgeyi yalnız yüzde 8 oranında fark ettiğini görmüştük. Burada yanlış belge önüne kendiliğinden geliyor.

Aynı çalışma üç savunma denedi. Yapay metni ayırt eden bir sınıflandırıcı, eğitildiği alanda neredeyse kusursuz, başka alanda yazı turaya yakın çıktı. İsteme "bazı parçalar yanıltıcı olabilir" diye yazmak bir üretim yolunda işe yaradı, birinde zarar verdi. En tutarlısı oylamaydı: belgeleri beş gruba böl, her gruptan ayrı cevap al, çoğunluğu seç. Üç yolda da puan yükseldi, en ağırında 23,7'den 29,0'a. Oylama yanlışı bir iki gruba hapsettiği için işler; yanlış belgeler çoğunluktaysa onları seçer.

Başka bir yol, her belgenin yanına ona ne kadar güvenileceğini yazmak. Ruotong Pan ve arkadaşlarının (2024) **güvenilirlik** (credibility) notu üç basamaklı: belgenin soruyla ilgisi, yaşı ve kaynağının niteliği içinde en zayıf olan ne diyorsa o. Notu yalnız isteme yazmak bile çoğu modelde işe yarıyor. Yanlış haber karıştırılmış soru kümesinde bir ticari model 0,231'den 0,408'e çıktı; ama 70 milyarlık bir açık model 0,430'dan 0,279'a düştü. Notu okumaya alıştırmak daha ileri götürüyor. Aynı kümede 7 milyarlık model 0,179, aynı sorulara notsuz eğitilince 0,329, notla eğitilince 0,442 aldı.

Peki notu kim veriyor? Deneyde yanlış haberlere "düşük" yazmak kolaydı, çünkü onları yazarlar üretmişti. Başka üç kümede getiricinin verdiği notun yerine doğrusu konunca aynı modelin ortalaması 0,466'dan 0,610'a çıktı; yani yöntemi sınırlayan, notun kendisinin ne kadar isabetli olduğu. Gerçek bir dizinde belgenin tarihini ve yayımcısını kendiliğinden yazdırabilirsin, doğruluğunu yazdıramazsın. İlk ikisini modele göstermek ucuzdur; işe yarayıp yaramadığını kendi modelinde ölç.

## Atıf ne kadar güven verir

Altında kaynak yazan bir cevaba ne kadar güvenilir? Cevabı, atfın en çok değer taşıdığı alandan alalım.

Magesh ve arkadaşları (2025) hukuk araştırması için satılan, 41\. makaledeki getirmeyle çalışan üç ticari ürünü sınadı. Satıcılardan biri bağlantılı atıflarının yüzde yüz uydurmasız olduğunu söylüyordu. Sorular 2024 baharında soruldu ve kullanıcılardan toplanmadı: araştırmacılar ürünleri zorlamak için 202 soru kurdu. Hukukçular her cevabı doğru ve dayanaklı, eksik ya da uydurmalı diye işaretledi. Uydurmalı, içinde yanlış bir ifade ya da bir kaynağın söylemediği şeyi ona söyleten bir cümle bulunan cevap demek. Karşılaştırma için belgesiz bir sohbet modeli de aynı soruları cevapladı; sonuçlar Şekil 3'te.

![Dört gruplu yatay çubuk şeması. Her grubun başında ürünün adı ve sağda yalnız cevap verdiği sorulardaki uydurma payı, altında üç satırda cevapların yüzdesi vardır. Birinci ürün, Lexis+ AI: doğru ve dayanaklı 65, eksik 18, uydurmalı 17; cevap verince uydurma yüzde 21. İkinci ürün, Westlaw AI-AR: 42, 25 ve 33; cevap verince yüzde 44. Üçüncü ürün, Ask Practical Law AI: 20, 63 ve 17; cevap verince yüzde 46. Belgesiz sohbet modeli, GPT-4: 49, 8 ve 43; cevap verince yüzde 47. Uydurmalı satırlarının çubukları vurgulu renktedir. Şeklin altında zorlayıcı 202 hukuk sorusunun 2024 baharında sorulduğu, ilk üç ürünün getirmeyle çalıştığı ve cevap verince uydurma payının uydurmalı bölü doğru artı uydurmalı olduğu yazılıdır.](assets/atif-varken-uydurma.svg "Şekil 3 — Atıf var, uydurma da var")

Üç ürün de belgesiz modelden daha az uyduruyor, ama hiçbirinde uydurma sıfır değil. Azalmanın bir kısmı da susmaktan geliyor. Birinci ve üçüncü ürün aynı yüzde 17'de duruyor; oysa üçüncüsü soruların yüzde 63'ünü eksik bıraktı. Yalnız cevap verdikleri sorulara bakınca birincide beş cevabın biri, öbür ikisinde neredeyse iki cevabın biri uydurmalı; belgesiz modelde de öyle (paylar kendi hesabımız). Bunlar dört ayrı ürün olduğu için şekil getirmenin etkisini tek başına göstermez. 45\. makalede aynı model belge alınca hem doğru cevabı hem uydurması artmıştı, çünkü daha az susuyordu. Sorular bilerek zor seçildiğinden oranlar günlük kullanımdaki hata sıklığı da değil; Aralık 2026'daki sürümleri hiç anlatmaz.

Kalıcı olan, hatanın biçimi. Uydurmanın fark edilmesi en zor olanı **gerçek bir kaynağa söylemediği bir cümleyi yüklemek**. Atıf yerinde, belge gerçek, ama belge o cümleyi söylemiyor. Atıf belgenin var olduğunu söyler, belgenin o cümleyi söylediğini değil. 45\. makaledeki "kaynağa göre, [cümle]" sınaması bu kusur içindi. Kapalı ürünlerin içinde böyle bir denetim olup olmadığını bilmiyoruz; varsa da bu cevaplar ondan geçmiş. Okurun yapabileceği aynı sınamadır: bağlantıyı aç, cümleyi orada ara, yakınını bulunca durma.

Sorun hep getirmede de değil. Birinci üründe uydurmaların yüzde 47'sinde yanlış metin gelmişti; ikincisinde yüzde 61'inde metin okunurken yanlış sonuç çıkarılmıştı. Bir de cetvelin payı var: tek cümlesi yanlış olan cevap bütünüyle uydurmalı sayılıyor, bu yüzden ortalama 350 sözcük yazan ikinci ürünün yakalanma olasılığı 219 sözcük yazan birinciden baştan yüksek.

Atfı sağlamlaştırmanın bir yolu, modele cevaptan önce bir **plan** yazdırmak. Fierro ve arkadaşlarının (2024) yönteminde plan, cevabın her cümlesinin karşılayacağı bir soru listesi. Otomatik ölçü kazancı küçük gösteriyor: cümlelerin kaynağınca desteklenme puanı 72,6'dan 74,4'e. 50 örneği insanlar okuyunca fark büyüyor, tam desteklenen cümleler yüzde 47'den 58'e çıkıyor. Düzey ise otomatik puanın söylediğinden düşük: planla bile on cümleden dördü kaynağında tam olarak yok.

## Tazeliğin ve güvenin disiplini

Önündeki cevabın güncel ve dayanaklı olup olmadığına şu sırayla bakabilirsin:

1. **Cevap zamanla değişir mi?** Değişmiyorsa ve model onu sağlam biliyorsa belge getirmek az şey katar, yanlış belgenin zararı kalır. Değişiyorsa ilan edilen kesim tarihini üst sınır say.
2. **Belge, sorduğun olaydan yeni mi?** Bir yasa maddesi değiştiyse, değişiklikten önce yazılmış bir açıklama ne kadar özenli olursa olsun yeni hâlini anlatamaz.
3. **Belge nereden geliyor?** Getirici ilgiyi ölçtü, doğruluğu ölçmedi. Aynı yanlışı yineleyen üç sayfa modeli tek doğru sayfadan daha kolay ikna eder; hangisinin yanlış olduğunu ayıracak bir tarih ya da köken bilgisi yoksa oylama da not da bunu düzeltmez.
4. **Atıf verilen yerde o cümle var mı?** Bağlantının açılması yetmez.
5. **Hiçbiri tutmuyorsa "bulamadım" da bir sonuçtur.** Bir sistem az uyduruyorsa ne kadarının daha çok susmaktan geldiğini de sor.

Buradaki oranlar 2021–2024 modellerinden, bir kısmı da çatışması bilerek çoğaltılmış soru kümelerinden geliyor. Yönlerini taşıyabilirsin, büyüklüklerini kendi modelinde yeniden ölçmen gerekir.

### Sırada ne var

Şimdiye kadar modelin önüne neyin konacağına da işin ne zaman biteceğine de biz karar verdik. Geriye tek soru kaldı ve o soru serinin bir sonraki fazını açıyor: model, hangi aracı ne zaman çağıracağına, ne zaman duracağına ve işin bitip bitmediğine kendi başına karar verdiğinde ne olur?

## Kaynakça

- FIFA (2026). *Spain crowned FIFA World Cup 2026 Champions in New York New Jersey*. 19 Temmuz 2026. [Bağlantı](https://inside.fifa.com/organisation/news/spain-crowned-world-cup-2026-champions-new-york-new-jersey)
- Anthropic (2026). *Claude Haiku 4.5*, model belgeleri: "Reliable knowledge cutoff" ve "Training data cutoff" satırları. Erişim 23 Aralık 2026. [Bağlantı](https://platform.claude.com/docs/en/models/haiku-4-5/overview)
- Lazaridou, A., Kuncoro, A., Gribovskaya, E., Agrawal, D., Liška, A., Terzi, T., Gimenez, M., de Masson d'Autume, C., Kočiský, T., Ruder, S., Yogatama, D., Cao, K., Young, S. & Blunsom, P. (2021). *Mind the Gap: Assessing Temporal Generalization in Neural Language Models*. NeurIPS 2021. [Bağlantı](https://proceedings.neurips.cc/paper/2021/hash/f5bf0ba0a17ef18f9607774722f5698c-Abstract.html)
- Cheng, J., Marone, M., Weller, O., Lawrie, D., Khashabi, D. & Van Durme, B. (2024). *Dated Data: Tracing Knowledge Cutoffs in Large Language Models*. COLM 2024. [Bağlantı](https://arxiv.org/abs/2403.12958)
- Zhao, B., Brumbaugh, Z., Wang, Y., Hajishirzi, H. & Smith, N. A. (2024). *Set the Clock: Temporal Alignment of Pretrained Language Models*. Findings of ACL 2024, s. 15015–15040. [Bağlantı](https://aclanthology.org/2024.findings-acl.892/)
- Dhingra, B., Cole, J. R., Eisenschlos, J. M., Gillick, D., Eisenstein, J. & Cohen, W. W. (2022). *Time-Aware Language Models as Temporal Knowledge Bases*. Transactions of the Association for Computational Linguistics 10, s. 257–273. [Bağlantı](https://doi.org/10.1162/tacl_a_00459)
- Vu, T., Iyyer, M., Wang, X., Constant, N., Wei, J., Wei, J., Tar, C., Sung, Y.-H., Zhou, D., Le, Q. & Luong, T. (2024). *FreshLLMs: Refreshing Large Language Models with Search Engine Augmentation*. Findings of ACL 2024, s. 13697–13720. [Bağlantı](https://aclanthology.org/2024.findings-acl.813/)
- Kasai, J., Sakaguchi, K., Takahashi, Y., Le Bras, R., Asai, A., Yu, X. V., Radev, D., Smith, N. A., Choi, Y. & Inui, K. (2023). *RealTime QA: What's the Answer Right Now?*. NeurIPS 2023 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/9941624ef7f867a502732b5154d30cb7-Abstract-Datasets_and_Benchmarks.html)
- Liška, A., Kočiský, T., Gribovskaya, E., Terzi, T., Sezener, E., Agrawal, D., de Masson d'Autume, C., Scholtes, T., Zaheer, M., Young, S., Gilsenan-McMahon, E., Austin, S., Blunsom, P. & Lazaridou, A. (2022). *StreamingQA: A Benchmark for Adaptation to New Knowledge over Time in Question Answering Models*. ICML 2022, PMLR 162, s. 13604–13622. [Bağlantı](https://proceedings.mlr.press/v162/liska22a.html)
- Xu, R., Qi, Z., Guo, Z., Wang, C., Wang, H., Zhang, Y. & Xu, W. (2024). *Knowledge Conflicts for LLMs: A Survey*. EMNLP 2024, s. 8541–8565. [Bağlantı](https://aclanthology.org/2024.emnlp-main.486/)
- Xie, J., Zhang, K., Chen, J., Lou, R. & Su, Y. (2024). *Adaptive Chameleon or Stubborn Sloth: Revealing the Behavior of Large Language Models in Knowledge Conflicts*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=auKAUJZMO6)
- Wu, K., Wu, E. & Zou, J. (2024). *ClashEval: Quantifying the tug-of-war between an LLM's internal prior and external evidence*. NeurIPS 2024 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/3aa291abc426d7a29fb08418c1244177-Abstract-Datasets_and_Benchmarks_Track.html)
- Shi, W., Han, X., Lewis, M., Tsvetkov, Y., Zettlemoyer, L. & Yih, S. (2024). *Trusting Your Evidence: Hallucinate Less with Context-aware Decoding*. NAACL 2024 (kısa bildiriler), s. 783–791. [Bağlantı](https://aclanthology.org/2024.naacl-short.69/)
- Pan, Y., Pan, L., Chen, W., Nakov, P., Kan, M.-Y. & Wang, W. Y. (2023). *On the Risk of Misinformation Pollution with Large Language Models*. Findings of EMNLP 2023, s. 1389–1403. [Bağlantı](https://aclanthology.org/2023.findings-emnlp.97/)
- Pan, R., Cao, B., Lin, H., Han, X., Zheng, J., Wang, S., Cai, X. & Sun, L. (2024). *Not All Contexts Are Equal: Teaching LLMs Credibility-aware Generation*. EMNLP 2024, s. 19844–19863. [Bağlantı](https://aclanthology.org/2024.emnlp-main.1109/)
- Magesh, V., Surani, F., Dahl, M., Suzgun, M., Manning, C. D. & Ho, D. E. (2025). *Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools*. Journal of Empirical Legal Studies 22(2), s. 216–242. [Bağlantı](https://doi.org/10.1111/jels.12413)
- Fierro, C., Amplayo, R. K., Huot, F., De Cao, N., Maynez, J., Narayan, S. & Lapata, M. (2024). *Learning to Plan and Generate Text with Citations*. ACL 2024, s. 11397–11417. [Bağlantı](https://aclanthology.org/2024.acl-long.615/)
