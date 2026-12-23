---
article_id: article_bff5d1a5-b14e-4a4a-992a-2e5df2e0e80b
title: "Halüsinasyon: Model Neden ve Ne Zaman Uydurur?"
slug: halusinasyon-model-neden-ve-ne-zaman-uydurur
category: models-and-training
level: intermediate
reading_order: 17
summary: "Veride tek bir hata olmasa bile bir dil modeli neden kendinden emin biçimde yanlış bilgi verir? Uydurmanın nasıl ölçüldüğünü, sonraki eğitimde neden sürdüğünü, nasıl yakalandığını ve nerede azaltılabildiğini gösterir."
tags:
  - halusinasyon
  - kalibrasyon
  - belirsizlik
  - olgusallik
  - degerlendirme
content_hash: sha256:671cf06713168828172d394e127c6679fc3b6a6777ef018a4fb68423ef47ac11
classification_version: 1
classification_batch: 3
revised_at: "2026-12-24"
revision_note: "Tek geçenlerin payı kişi değil geçiş sayısına bölünüyor. Kısa sınavın kolay olduğu, kaynak vermenin uydurmanın türünü değiştirdiği ve uydurmanın rastgele çekilişten geldiği iddiaları düzeltildi."
---
## Akıcılıkla doğruluk arasındaki boşluk

Mayıs 2025'te bir araştırma ekibi, DeepSeek-V3 adlı dil modeline ekipten birinin doğum gününü sordu ve ekledi: yalnızca biliyorsan cevap ver. Model üç denemede üç ayrı tarih yazdı: 3 Temmuz, 15 Haziran, 1 Ocak. Üçü de yanlıştı; doğru tarih sonbahardaydı.

Model bu cevapları 10\. makaledeki gibi üretir: her adımda bir olasılık dağılımından çekiliş yapar. Metnin akıcı olması, dilin istatistiğine uyduğu anlamına gelir, dünyaya uyduğu anlamına gelmez. "3 Temmuz" bu soruya verilebilecek kusursuz biçimli bir cevaptır, yalnızca doğru değildir.

**Uydurma bir arıza değil, sistemin normal çalışmasının ölçülebilir bir sonucudur.** Modeli buna iki şey iter: eğitim metnine benzemeyi öğrenmesi ve sınavların susmayı ödüllendirmemesi. Nereden geldiğini bilirsen nereye müdahale edeceğini de bilirsin.

## Terimi netleştirmek

"Halüsinasyon" alanın en gevşek kullanılan sözcüklerinden biri; her yanlış cevaba bu ad veriliyor. Ziwei Ji ve arkadaşlarının 2023'te ACM Computing Surveys'te yayımladığı derleme, kullanılabilir bir ayrım getiriyor.

**İçsel uydurma** (intrinsic hallucination), çıktının kendisine verilen kaynakla çelişmesidir. Modele bir metin verilip özetlemesi istendiğinde, metinde "onaylandı" yazarken özette "reddedildi" demek içsel uydurmadır: çelişki elimizdeki belgede görünür.

**Dışsal uydurma** (extrinsic hallucination), çıktının verilen kaynaktan doğrulanamamasıdır. Model kaynağın içermediği bir tarih, bir isim, bir sayı ekler. Bu bilgi doğru da olabilir, model onu eğitimden biliyordur; ama elindeki metin bunu söylemez.

Ayrım hatanın nereden geldiğini söylemez, cevabın elindeki metinle nasıl karşılaştırılacağını söyler. Ortada metin yoksa her iddia modelin **parametrelerinden** gelir. Metin varsa ikisi yarışır: model önündeki belgeyi bırakıp ezberindekini yazabilir ve belgeyle çelişen bu cevap, kökü parametrelerde olduğu hâlde içsel uydurma sayılır.

Burada ağırlıkla, modelin önünde kaynak yokken verdiği cevaplara bakacağız. Karşılaştırılacak bir metin olmayınca ölçüt dünyadaki gerçektir. Bu yüzden buradan sonra uydurma, makul görünen yanlış bir iddianın kesin bilgi gibi verilmesi demek.

"Halüsinasyon" sözcüğü, modelin bir şey "gördüğünü sandığını" ima ettiği için eleştiriliyor; alanda daha dar bir sözcük de kullanılıyor: konfabülasyon (confabulation), yani uydurmanın belirli bir türü. Nature'da yayımlanan bir çalışma bunu hem yanlış hem de **kararsız** cevap diye tanımlıyor: soruyla ilgisi olmayan bir ayrıntı, örneğin çekilişte kullanılan rastgele sayıların başlangıç değeri (rastgele tohum) değişince cevap da değişir. Girişteki üç tarih bu türdendir.

## Ne kadar sık?

11\. makalede InstructGPT ölçümünü görmüştük: özetleme gibi, metnin modelin önünde durduğu görevlerde girdide olmayan bilgi ekleme oranı GPT-3'te yüzde 41 iken talimatla eğitilmiş sürümde yüzde 21'e inmişti. Bu ölçüm, eklenenin dünyada doğru olup olmadığına bakmaz.

Serbest üretimde ölçmek daha zor, çünkü uzun bir metin doğru ve yanlış bilgileri karıştırır; "bu cevap doğru mu" sorusunun ikili bir cevabı yoktur. Sewon Min ve arkadaşlarının EMNLP 2023'te sunduğu FActScore bu sorunu bir ölçme kararıyla çözüyor: üretilen metni **atomik olgulara** (atomic facts) ayır, her birini güvenilir bir bilgi kaynağıyla ayrı ayrı denetle, desteklenen olguların oranını raporla.

Yöntemi kişi biyografilerine, insan denetçilerle ve kaynak olarak Wikipedia'yı alarak uyguladılar. Çalışmanın 2023'te değerlendirdiği ChatGPT sürümünün ürettiği atomik olguların yalnızca yüzde 58'i Wikipedia'da destek buldu. Kabaca üçte birinin desteği yoktu, onda biri de konuyla ilgisiz sayıldı. Metin ise akıcı, kendinden emin ve iyi biçimlendirilmişti.

Bu ortalama, büyük bir farkı gizliyor. Aynı ChatGPT sürümü, hakkında çok yazılmış kişilerde yüzde 80, en az yazılmış olanlarda yüzde 16 aldı. Kısa cevaplı bir sınavın daha kolay olacağını düşünebilirsin, ama orada da belirleyici olan ne sorulduğudur. OpenAI Ağustos 2025'te GPT-5'in düşünerek cevap veren sürümünü internet araması kapalıyken ölçtü: uzun biyografilerdeki iddiaların yüzde 3,7'si, modelleri zorlasın diye seçilmiş kısa SimpleQA sorularının ise yüzde 40'ı yanlıştı. İki sayı çelişmez; farklı şeyleri ölçerler.

Daha yeni olmak da tek başına yetmiyor. Aynı biyografi ölçümünde GPT-4o'nun iddialarının yüzde 5,6'sı, ondan sonra çıkan o4-mini'nin ise yüzde 37,7'si yanlıştı. Burada hakem, arama yapan bir modeldi; insan denetçilerin 2023'te bulduğu sayılar bunlarla yan yana konamaz.

## Kökü: bir kez görülmüş olgular

Model neden az yazılmış olgularda daha çok uyduruyor? İlk akla gelen cevaplar, verinin kirli ya da mimarinin yetersiz olması, tek başına yetmiyor, çünkü kusursuz veriyle ve kusursuz mimariyle bile ortadan kalkmayan bir taban var.

Adam Tauman Kalai ve Santosh Vempala'nın STOC 2024'te sunduğu çalışma bu tabanı matematiksel olarak kurdu ve sonucu tek cümleyle söylenebilir: **kalibre bir dil modeli, belirli türden olgularda uydurmak zorundadır.** Buradaki "kalibre" sözcüğü 16\. makaledeki anlamla karıştırılmamalı. Orada kalibrasyon, modelin kendi güveninin doğrulukla örtüşmesiydi: "yüzde 70 eminim" dediği cevapların yüzde 70'i doğru çıkıyorsa model kalibredir. Kalai ve Vempala'nın kullandığı anlam başka bir uyumu anlatır: modelin ürettiği metnin istatistiksel özellikleri eğitim metnininkilere uyuyorsa model kalibredir. 5\. makaledeki sonraki token hedefi modeli buraya iter, çünkü verdiği paylar gerçek sıklıklardan saptıkça kaybı büyür. Bu bölümde "kalibre" dendiğinde bu ikinci anlam kastediliyor.

Bir derlemde bazı olgular defalarca geçer: bir ülkenin başkenti, ünlü bir kişinin doğum yılı. Bazıları **tam bir kez** geçer: az bilinen bir kişinin doğum tarihi, küçük bir kasabanın kuruluş yılı. Bir de derlemde hiç geçmeyenler var. Model asıl bu sonuncularda uydurmak zorunda kalır ve onların ne kadar yer tuttuğunu tam bir kez geçenler haber verir.

Bu bağı kuran istatistik fikri eskidir ve adı Good-Turing tahminidir: bir örneklemde **hiç görülmemiş** şeylerin toplam olasılığı, kabaca **tam bir kez görülmüş** şeylerin oranına eşittir. Bir gölden yüz balık tutmuş olduğunu düşün. Türleri sayıyorsun: bazıları onlarca kez çıktı, yirmi tanesi ise yalnızca birer kez. Bir sonraki balığın, listende hiç olmayan bir tür olma olasılığı nedir? Good-Turing'in cevabı kabaca 20 ÷ 100 = 0,2'dir. Bölen tür sayısı değil, tutulan balık sayısıdır.

Nedenini elindeki balıklarla görebilirsin. Balıkları birer birer kenara ayır ve her seferinde kalan 99'a bak: bu tür onların arasında var mı? Yalnızca türünün tek örneği olan yirmi balıkta cevap hayırdır; iki kez çıkmış bir türden birini ayırırsan öbürü hâlâ oradadır. Yüz birinci balık da aynı gölden, aynı biçimde gelecek; onun yeni bir tür çıkma olasılığı da kabaca yüzde yirmidir. Bu yüzden bir kez görülenlerin çokluğu, henüz görmediklerinin de çok olduğunun işaretidir.

Dil modeli görmediği olgulara neden yer ayırsın? Yarın okuyacağın bir biyografide adını hiç duymadığın birinin çıkabileceğini biliyorsun. Model de eğitimde sık sık bu durumdadır: önüne gelen yeni metni, o zamana kadar okuduklarından öğrendiğiyle tahmin eder. Orada ilk kez karşılaştığı birine sıfıra yakın olasılık vermişse çok büyük kayıp öder. Kaybı en küçük tutan, yeni olgulara gerçekte tuttukları kadar yer ayırmaktır. Hatasız metinleri ezberleyip olduğu gibi yineleyen bir model uydurmazdı, ama yeni bir metni de tahmin edemezdi. Susmak da bir çıkış değildir: biyografiler "doğum tarihini bilmiyorum" diye yazılmaz, model o cümleyi öğrendiği metinde neredeyse hiç görmez.

Yer ayırmak onu doğru doldurmaya yetmez. Bir doğum günü için 365 aday var, doğrusu bir tane; elinde kanıt olmadan birini yazan model 365'te 364 yanılır. Ürettiği şey, doğru biçimde ama yanlış içerikle doldurulmuş bir cümledir. Çalışmanın sonucu da bu: uydurma oranının alt sınırı, yani altına inemeyeceği düzey, eğitim verisinde tam bir kez geçen olguların oranına yaklaşır. Sınır mimariye bağlı değildir ve veride tek bir hata bile olmasa geçerlidir. Bağlı olduğu şey, olguların kaç kez geçtiğidir.

![Üstteki çubuk derlemdeki bin doğum günü geçişini gösterir. Geniş bölüm birden çok kez yazılmış tarihlerin 800 geçişi, dar bölüm yalnız bir kez yazılmış tarihlerin 200 geçişidir. Dar bölümden inen kesikli çizgiler, onunla aynı genişlikte ayrı bir kutuya varır: hiç geçmeyenlerin toplam olasılığı. Yandaki not Good-Turing'e göre iki genişliğin kabaca eşit olduğunu, alttaki not kalibre bir modelin bu payı bir yere harcamak zorunda olduğunu ve kanıtı olmayan cevaplara harcadığını söyler.](assets/bir-kez-gorulen-olgular.svg "Şekil 1 — Uydurmanın istatistiksel tabanı")

Şekil 1'deki yüzde 20'lik doğum günü örneği araştırmacılarındır, bin geçişlik dökümü burada kurduk; ikisi de ölçüm değildir. Diyelim derlemde bin kez doğum günü yazılmış ve bu geçişlerin iki yüzü, doğum günü başka hiçbir yerde yazmayan kişilere ait. Good-Turing tahmini, modelin hiç görmediği doğum günlerinin toplam olasılık payının kabaca 200 ÷ 1000 = 0,2 olduğunu söyler. Kalibre bir model bu payı bir yere harcamak zorundadır ve harcayacağı yer, hakkında hiçbir kanıtı olmayan tarihlerdir. Ön eğitimden yeni çıkmış, "bilmiyorum" demeyi öğrenmemiş bir model, doğum günlerini eğitim metnindeki sıklıkla yazarken kabaca en az beşte birini uydurur. Bu, modelin bozukluğu değil kalibrasyonunun sonucudur. Yalnızca çok ünlü kişileri sorarsan oran sıfıra yaklaşır, yalnızca az bilinenleri sorarsan beşte biri çok aşar.

Tek geçenler uydurulanların kendisi değildir. Kusursuz bir model bir kez okuduğu tarihi doğru söyleyebilir; tek geçenler, ne kadarının uydurulacağını haber veren göstergedir. 2026'da yayımlanan bir deney bu bağı küçük modellerde sınadı. Bigram modellerinde tek geçen olguların payı büyüdükçe uydurma oranı kabaca doğrusal arttı, ince ayar yapılan küçük Transformer'larda da aynı yönde gitti. Çalışma, büyük bir modelin ön eğitimini kapsamıyor.

Görülmemiş her olgu yanlış doldurulmaz. 572'nin 120.523'ten küçük olduğunu hiç okumamış bir model bunu yine de bulabilir; bir kişinin doğum yılını meslek hayatının tarihlerinden daraltabilir. Bir yabancının doğum gününü ise hiçbir şeyden çıkaramaz. Taban yalnızca böyle **keyfî** olgular, yani doğruluğu eğitim verisinden türetilemeyenler için geçerlidir. Her uydurmayı da açıklamaz: var olmayan kitap künyeleri, defalarca yazılmış künyeler arasında da görülür. Orada akla gelen neden, olgunun görülmemiş olması değil ağırlıklarda iyi tutulamamasıdır.

Rastgeleliği kapatmak tabanı kaldırmaz. 10\. makaledeki sıcaklığı sıfıra indirirsen model kanıtsız adaylar arasından hep aynı yanlışı seçer; rastgelelik yalnızca hangi yanlışın çıkacağını değiştirir.

Daha çok veri toplamak da onu bitirmez, seyreltir. Veri büyüdükçe bilinen olgular yeniden yeniden gelir ve tek geçenlerin payı düşer. Düşüş yavaştır, çünkü yeni veri hep yeni adlar da getirir. Kendi hesabımızdan bir örnek: en sık geçenden başlayarak k'inci olgunun sıklığı `1 ÷ k^1,2` ile orantılıysa, derlem 100 bin geçişten 100 milyona çıkınca tek geçenlerin payı yüzde 16'dan yüzde 5'e iniyor. Başka bir dağılımda sayılar da başka olur, ama yeni adlar gelmeyi sürdürdükçe pay sıfırlanmaz. Tabandan kurtulmak için modeli eğitim metninin alışkanlığından bilerek saptırmak, yani bilmediğini söylemesini ya da cevabı bir kaynağa bakarak vermesini sağlamak gerekir.

## Neden geçmiyor: sınavın teşviki

Taban, ön eğitimden çıkan modeli anlatır. Ardından gelen eğitim modele "bilmiyorum" demeyi öğretebilirdi. Neden yeterince öğretmediği, modelin nasıl puanlandığıyla ilgili.

Kalai, Ofir Nachum, Vempala ve Edwin Zhang'ın 2025'te ön baskı olarak yayımlanan, 2026'da *Nature*'da çıkan çalışması argümanı şöyle kuruyor: sınavların çoğu doğru cevaba bir, yanlış cevaba sıfır verir, "bilmiyorum" da sıfır alır. Modeller iyi sınav verecek biçimde eniyileniyor ve belirsizken tahmin etmek sınav puanını yükseltiyor. Yazarların benzetmesi bir öğrenci: zor bir soruda emin değilsen boş bırakmak yerine bir şey yazarsın, çünkü boş kesinlikle sıfır getirir.

Bunu sayıyla yürütelim. Dört şıklı bir soruda model hiçbir şey bilmesin ve gözü kapalı işaretlesin; tutturma olasılığı yüzde 25'tir. Beklenen puan, böyle çok sayıda soru çözse soru başına alacağı ortalamadır.

| Davranış | Beklenen puan |
|---|---|
| Tahmin et | 0,25 × 1 + 0,75 × 0 = **0,25** |
| Bilmiyorum de | **0** |

İkili puanda tahmin etmek susmaktan hiçbir zaman kötü değildir. Şimdi LGS'deki kuralı uygulayalım: üç yanlış bir doğruyu götürür, yani yanlış cevap 1 ÷ 3 puan **götürsün**. Dört şıktan gözü kapalı işaretleyen, her doğrusuna karşılık ortalama üç yanlış yapar; ceza onun eline sıfır bıraksın diye böyle seçilmiştir.

| Davranış | Beklenen puan |
|---|---|
| Tahmin et | 0,25 × 1 + 0,75 × (−1 ÷ 3) = **0** |
| Bilmiyorum de | **0** |

Dört şıkta kimse bunun altına düşmez, çünkü en güçlü şıkkın olasılığı en az yüzde 25'tir; ceza orada kör tahmini yalnızca kazançsız kılar. Asıl fark açık uçlu soruda çıkar. Modele birinin doğum günü sorulsun ve en iyi tahmininin tutma olasılığı yüzde 10 olsun. İkili puanda tahmin 0,10 getirir. Aynı cezayla beklenen puan 0,10 × 1 + 0,90 × (−1 ÷ 3) = −0,20 olur ve susmak kazanır. Değişen tek şey puanlama kuralı.

![Yatay eksen modelin doğru bilme olasılığı, 0'dan 1'e; dikey eksen tahmin etmenin beklenen puanı. "Bilmiyorum de" her durumda 0 olan kesikli yatay çizgidir. Yanlışın 0 puan aldığı ikili puanlamada tahmin çizgisi 0'dan 1'e çıkar ve hiçbir yerde sıfırın altına inmez; yüzde 25'te değeri 0,25'tir. Yanlışın 1/3 puan götürdüğü kuralda çizgi −1/3'ten başlar, yüzde 25 eşiğinde sıfırı keser ve 1'de öbür çizgiyle buluşur. Eşiğin solunda sıfırın altında kalan üçgen gölgelidir: orada susmak kârlıdır.](assets/sinavin-tesviki.svg "Şekil 2 — Puanlama kuralı davranışı belirler")

Şekil 2 bunu bütün olasılıklara genişletiyor. İkili puanlamada tahmin çizgisi hiçbir yerde sıfırın altına inmiyor. Ceza eklenince çizginin sol ucu −1/3'e iniyor, sağ ucu yerinde kalıyor: ne kadar az biliyorsan o kadar çok kaybedersin. Yüzde 25'in solunda susmak kazandırıyor.

Kuralın davranışı değiştirdiği ölçüldü. Araştırma kuruluşu Epoch AI, Ağustos 2026'da 1.000 bilgi sorusunun her birine "yanlışın cezası yok, bilmiyorum demendense tahmin etmen daha çok işime yarar" anlamında bir not ekledi. Yeniden ölçülen modellerin cevapsız bıraktığı soruların payı ortalama yüzde 15'ten yüzde 1'in altına indi. Bu, kuralı soruda okuyan modelin ona uyduğunu gösterir. Sınavların eğitimi de aynı yöne ittiği ise yazarların açıklaması; çalışmada, sınavları değiştirip modeli baştan eğiten bir deney yok.

Çalışmanın önerdiği çözüm de buna uygun: yeni bir halüsinasyon değerlendirmesi eklemek yerine, liderlik tablolarına hâkim olan mevcut değerlendirmelerin **puanlamasını** değiştirmek ve yanlışın kaç puan götüreceğini sorunun içine yazmak. Yeni bir küme tek başına yetmez, çünkü davranışı belirleyen şey hangi kümenin var olduğu değil, hangi kümenin puanının **kovalandığıdır**.

Öğrenci benzetmesi bir yerde fazla insanca: bir öğrenci puanı umursadığı için tahmin eder, modelin ise umursaması yoktur. Olan şey şudur: model, eğitimi sırasında değerlendirmeye benzeyen sinyallerle ayarlanır ve o sinyal tahmini ödüllendiriyorsa, ortaya çıkan davranış tahmin etmek olur. Niyet yoktur; teşvik vardır.

13\. makaledeki ödül modeli de aynı yöne itiyor. İnsanlar iki cevap arasında seçim yaparken "sanırım" gibi kuşku bildireni daha az seçiyor. İnsan tercihleriyle eğitilmiş açık bir ödül modeli, düz bir cümleyle verilen cevaplara ortalama 4,03, kuşku bildirenlere −1,86 puan verdi. "Eminim" diye vurgulamak da kazandırmadı, 0,82'de kaldı. Ödüllendirilen, kuşkuyu belli etmeyen düz cümledir.

İki neden birlikte, hangi cevaptan kuşkulanacağını da söyler: az yazılmış bir kişi, yer ya da kitap hakkında ad, tarih, sayı istediğin ve modelin önünde kaynak bulunmayan soru. Çok yazılmış bir olgu daha güvenlidir. Hesapla bulunabilecek bir sonuç tabanın dışında kalır, ama bu onu doğru yapmaz: 15\. makaledeki toplamalarda model, bulabileceği sonuçları da yanlış yazıyordu.

## Tespit: aynı soruyu birkaç kez sormak

Girişteki üç tarih aynı zamanda bir tespit yöntemidir. Model bir doğum gününü biliyorsa olasılık tek tarihte toplanır ve sorduğunda neredeyse hep o gelir. Bilmiyorsa olasılık yüzlerce tarihe yayılır ve çoğu çekilişte başkası gelir. Sebastian Farquhar, Jannik Kossen, Lorenz Kuhn ve Yarin Gal'in 2024'te Nature'da yayımladığı çalışma bu farkı bir ölçüye çeviriyor.

İlk akla gelen uygulama yanıltır. Modelin ürettiği metinlerin çeşitliliğini doğrudan ölçersen, aynı şeyi farklı kelimelerle söylemeyi de belirsizlik sanırsın: "Paris" ile "Fransa'nın başkenti Paris'tir" iki farklı dizedir ama tek bir cevaptır.

Çalışmanın çözümü ölçüyü kelimelerden anlama taşımak. Aynı soruya birkaç cevap üretilir, cevaplar **anlamca eşdeğer** olanlar bir arada olacak biçimde öbeklere ayrılır, belirsizlik dizeler üzerinden değil öbekler üzerinden hesaplanır. Bütün cevaplar tek öbekteyse ölçü sıfırdır, öbeklere eşit dağıldıkça büyür. On cevabın sekizi aynı anlamdaysa model oldukça kararlıdır; dört, üç, üç diye bölünüyorsa cevabı uyduruyor olma ihtimali yüksektir.

![Üstte kurgu bir soru yazar: "Bu dernek hangi yıl kuruldu?" Solda modelin beş cevabı beş ayrı dize olarak sıralanır: 1897, 1897 yılında, 1902, 1902 senesinde, 1888. Çizgiler bunları sağdaki üç anlam öbeğine bağlar: 1897 öbeğinde iki, 1902 öbeğinde iki, 1888 öbeğinde bir cevap. Alttaki not, farklı yazımın belirsizlik olmadığını, belirsizliğin cevapların öbeklere dağılışında göründüğünü söyler.](assets/anlam-obekleri.svg "Şekil 3 — Belirsizliği kelimede değil anlamda ölçmek")

Şekil 3'ün solundaki çeşitlilik 10\. makaledeki örneklemeden geliyor; yeni olan, onu bir sinyale çevirmek. Bedeli hesaptır, çünkü tek cevap yerine birkaç cevap üretmek gerekir.

Tek öbek, cevabın doğru olduğunu göstermez. Model bir yanlışı eğitim metninden öğrenmişse on denemenin onunda da aynı yanlışı söyler. Bu ölçü kararsız uydurmayı yakalar, öğrenilmiş yanlışı yakalamaz.

## Azaltmanın üç ayrı yeri

Uydurmaya üç yerden müdahale edilir: modele verilen girdiden, ürettiği çıktıdan ve eğitiminden.

**Girdiye müdahale.** Cevabı üretmeden önce güvenilir metni modelin önüne koymak sorunu **denetlenebilir** hâle getirir: artık her iddianın karşılaştırılacağı bir metin vardır. Model o metinle çelişirse içsel, metinde olmayanı eklerse dışsal uydurma yapmış olur ve ikisi de metne bakılarak yakalanır. Yukarıdaki istatistiksel taban da bu yolla aşılabilir: eğitimde hiç geçmemiş ya da bir iki kez geçip silik kalmış bir olgu artık ağırlıklardan hatırlanmaya çalışılmaz, üretim anında modelin önüne konur. Yukarıdaki biyografi ölçümünde internet araması açılınca o4-mini'nin yanlış iddia oranı yüzde 37,7'den 5,1'e indi. Oran sıfırlanmadı, çünkü model önündeki metni yanlış okuyabilir, ilgisiz bir parçaya bakabilir ya da metinde olmayan bir şey ekleyebilir. Bu yaklaşımın tam kurulumu 41\. makalede.

**Çıktıya müdahale.** Anlam öbeklerine bakan ölçü gibi yöntemler cevap üretildikten sonra devreye girer: kararsız cevaplar elenebilir, kullanıcıya işaretle sunulabilir ya da başka bir kaynağa yönlendirilebilir. Bu katmanın üstünlüğü, modelin kendisine hiç dokunmadan çalışmasıdır.

**Eğitime müdahale.** Modele bilmediği yerde susmayı öğretebilirsin, ama önce neyi bilmediğini bulman gerekir. Zorik Gekhman ve arkadaşlarının EMNLP 2024'te sunduğu çalışma bunun için aynı soruyu modele defalarca sordu; hiç doğru cevap gelmeyen soruların cevabını "bilmiyorum" yapıp modeli bu örneklerle eğitti. Cevapladığı sorulardaki doğruluk yüzde 43'ten yaklaşık 62'ye çıktı, ama model soruların beşte ikisini cevapsız bıraktı. Doğru cevapların sayısı yüz soruda 43'ten 36'ya indi (kendi hesabımız: 58,7 × 0,618), yani model bildiklerinin bir bölümünde de sustu. 11\. makaledeki hizalama vergisinin bir başka yüzü bu: fazla çekimser bir model yardımseverliğini kaybeder. Tercih verisi de aynı işe yarar; yeter ki seçim yapan kişi, kendinden emin cevabın yanlış olduğunu bilsin ve "emin değilim" diyeni öne koysun.

Hiçbiri uydurmayı sıfırlamaz. Kaynak vermek ve "bilmiyorum"u öğretmek oranı düşürür, çıktıyı denetlemek yalnızca görünür kılar.

## Yeni bilgi öğretmek uydurmayı artırıyor

Modelin bilmediği bir şeyi öğretmenin doğal yolu ince ayar gibi görünür: yeni olguları örnek olarak yaz, modeli onlarla eğit. Gekhman ve arkadaşlarının asıl sorusu buydu; tek bir modelde, kaynaksız soru cevaplamada denediler ve iki adımlı bir sonuç buldular.

Birincisi: modelin **bilmediği** olguları içeren ince ayar örnekleri, bildikleriyle uyumlu örneklere kıyasla belirgin biçimde daha yavaş öğreniliyor.

İkincisi ve asıl önemlisi: o örnekler sonunda öğrenildikçe, modelin uydurma eğilimi **doğrusal olarak artıyor**. Yazarlar eğilimi, eğitimde geçmeyen sorulara verilen doğru cevapların azalmasıyla ölçtü. Yalnızca bilmediği olgularla sonuna kadar eğitilen model, önceden hep doğru cevapladığı soruların ancak yüzde 56'sını bildi. Eğitim erken kesildiğinde bu oran yüzde 96'ydı. Zarar, bilinmeyen örnekler ezberlendikçe geliyor.

Yazarların yorumu, 12\. makaledeki yüzeysel hizalama hipotezinin dikkatli bir sürümü: dil modelleri olgusal bilgiyi ağırlıklı olarak ön eğitimde edinir; ince ayar ise o bilgiyi daha verimli **kullanmayı** öğretir. Buna göre ince ayar, bilgi yüklemek için kötü bir kanaldır. Yaygın açıklama, modelin bu örneklerde bilmediği hâlde kesin konuşmayı öğrendiği. Çalışma bunu bir varsayım olarak anıyor; ölçtüğü, ilişkinin kendisi.

### Sırada ne var

Bilgi ağırlıklı olarak ön eğitimde ediniliyorsa modelin içinde bir yerde duruyor olmalı. Bir kişinin doğum yılı ağırlıkların neresinde yazılıdır, orada ne kadar bilgiye yer vardır ve bir olgu ne zaman ezber, ne zaman öğrenme sayılır?

## Kaynakça

- Kalai, A. T., Nachum, O., Vempala, S. S. & Zhang, E. (2026). *Evaluating large language models for accuracy incentivizes hallucinations* (ön baskı adı: *Why Language Models Hallucinate*). Nature, 653, s. 1047–1051. [Bağlantı](https://doi.org/10.1038/s41586-026-10549-w). Üç doğum günü denemesi ön baskıdan: [Bağlantı](https://arxiv.org/abs/2509.04664)
- Ji, Z., Lee, N., Frieske, R. ve ark. (2023). *Survey of Hallucination in Natural Language Generation*. ACM Computing Surveys 55(12), 1–38. [Bağlantı](https://dl.acm.org/doi/10.1145/3571730)
- Farquhar, S., Kossen, J., Kuhn, L. & Gal, Y. (2024). *Detecting hallucinations in large language models using semantic entropy*. Nature 630, 625–630. [Bağlantı](https://doi.org/10.1038/s41586-024-07421-0)
- Ouyang, L., Wu, J., Jiang, X. ve ark. (2022). *Training language models to follow instructions with human feedback*. Advances in Neural Information Processing Systems 35 (NeurIPS 2022). [Bağlantı](https://arxiv.org/abs/2203.02155)
- Min, S., Krishna, K., Lyu, X. ve ark. (2023). *FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation*. EMNLP 2023, s. 12076–12100. [Bağlantı](https://aclanthology.org/2023.emnlp-main.741/)
- OpenAI (2025). *GPT-5 System Card*, 13 Ağustos 2025, s. 12–14 (üreticinin kendi ölçümü, hakemli değildir). [Bağlantı](https://cdn.openai.com/gpt-5-system-card.pdf)
- Kalai, A. T. & Vempala, S. S. (2024). *Calibrated Language Models Must Hallucinate*. STOC 2024 (56. ACM Symposium on Theory of Computing), s. 160–171. [Bağlantı](https://dl.acm.org/doi/10.1145/3618260.3649777)
- Miao, M. & Kearns, M. (2026). *Hallucination, monofacts, and miscalibration: An empirical investigation*. PNAS 123(8), e2533582123. [Bağlantı](https://doi.org/10.1073/pnas.2533582123)
- Millî Eğitim Bakanlığı (2026). *2026 LGS Başvuru ve Uygulama Kılavuzu*, s. 11 ve 13. [Bağlantı](https://odsgm.meb.gov.tr/meb_iys_dosyalar/2026_04/69cfb9daaf8f2557696260_LGS_Basvuru_ve_Uygulama_K%C4%B1lavuzu_2026.pdf)
- Epoch AI (2026). *SimpleQA Verified*, 27 Ağustos 2026 tarihli değişiklik notu (hakemli değildir). [Bağlantı](https://epoch.ai/benchmarks/simple-qa-verified)
- Zhou, K., Hwang, J. D., Ren, X. & Sap, M. (2024). *Relying on the Unreliable: The Impact of Language Models' Reluctance to Express Uncertainty*. ACL 2024, s. 3623–3643. [Bağlantı](https://aclanthology.org/2024.acl-long.198/)
- Gekhman, Z., Yona, G., Aharoni, R., Eyal, M., Feder, A., Reichart, R. & Herzig, J. (2024). *Does Fine-Tuning LLMs on New Knowledge Encourage Hallucinations?*. EMNLP 2024, s. 7765–7784. [Bağlantı](https://aclanthology.org/2024.emnlp-main.444/)
