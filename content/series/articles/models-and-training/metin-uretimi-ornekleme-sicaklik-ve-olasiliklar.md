---
article_id: article_ffb7fe2e-37b4-4cbd-a1de-01044c11886e
title: "Metin Üretimi: Örnekleme, Sıcaklık ve Olasılıklar"
slug: metin-uretimi-ornekleme-sicaklik-ve-olasiliklar
category: models-and-training
level: beginner
reading_order: 10
summary: "Dil modeli metin yazmaz, sıradaki her token için bir pay verir. Bu paylardan metnin nasıl çıktığını, en olası kelimeyi seçmenin metne ne yaptığını, sıcaklığın ve kesme kurallarının neyi değiştirebildiğini elle yapılan hesaplarla gösterir."
tags:
  - metin-uretimi
  - ornekleme
  - sicaklik
  - cekirdek-ornekleme
  - acgozlu-secim
content_hash: sha256:1f66fa14f5e2e38f627ffcf4e442b04622ff88c3bb32685827fdecbe842b10e4
classification_version: 1
classification_batch: 1
revised_at: "2026-12-23"
revision_note: "Dört düzeltme: yüksek sıcaklıkta metni kuyruğun toplamı bozar; en olasıyı seçmek kısa ve belirli işlerde iyi çalışır; kesme sonucu iyileştirebilir; min-p'nin üstünlüğü gösterilmiş değil."
---
## Dağılım var, metin yok

"Bugün hava çok ___" yazıp modele verdiğinde model tek bir kelime söylemez, sözlüğündeki her token'a bir pay verir. Örneğimizde "güzel" 0,31, "sıcak" 0,22, "soğuk" 0,18, "yağmurlu" 0,09, "mikroskop" 0,001 alıyor. Beşinin toplamı 0,801. Kalan 0,199, listede görünmeyen on binlerce token'a dağılmış durumda. Tek tek payları çok küçük, sayıları çok fazla olan bu adaylara dağılımın kuyruğu denir. İçinde saçma kelimeler de var, "nemli" gibi pekâlâ gelebilecek olanlar da.

Elindeki şey bir cevap değil, bir dağılım. Ondan tek bir metin nasıl çıkar ve çıkarma biçimi metnin neyini değiştirir? Bu işi yapan kurallara kod çözme (decoding) denir. 7\. makaledeki kod çözücü mimarinin bir parçasıydı; kod çözme ise modelin verdiği dağılımdan token seçmenin adıdır.

## Seç, ekle, baştan çalıştır

Model metin üretmez. Metni üreten şey bir döngüdür.

Modele başlangıçta verdiğin metne istem (prompt) denir ve döngüdeki bağlamın ilk hâli budur. Bağlamı modele verirsin, model sonraki token üzerinde bir dağılım döndürür, bir kural o dağılımdan tek bir token seçer. Seçilen token bağlamın sonuna eklenir ve model baştan çalıştırılır. Buna otoregresif (autoregressive) üretim denir: modelin bir sonraki girdisi, kendi çıktısı da eklenmiş bağlamın tamamıdır. Şekil 1 bu döngünün bir turunu gösteriyor.

![Üstte soldan sağa oklarla bağlı dört kutu: "Bugün hava çok" yazılı bağlam, model, en uzun çubuğu "güzel 0,31" olan sonraki token dağılımı ve açgözlü / örnekleme yazılı çekiliş kuralı. Kuraldan aşağı inen "seçilen token: güzel" oku ikiye ayrılır. Biri "Bugün hava çok güzel" yazılı genişlemiş bağlama gider, oradan "baştan çalıştır" okuyla ilk kutuya döner. Öteki "bitiş işareti geldi ya da uzunluk sınırı doldu: dur" kutusuna iner.](assets/uretim-dongusu.svg "Şekil 1 — Üretim döngüsünün bir turu")

Döngüde kendiliğinden duran bir şey yoktur. Ya dışarıdan bir uzunluk sınırı koyarsın ya da seçilen token özel bir "metin bitti" işareti olduğunda durursun. Yüz token'lık bir cevap modelin yüz kez çalıştırılması demektir, bitiş işareti de üretiliyorsa yüz bir. 7\. makalede eğitimi hızlandıran paralellik burada işe yaramaz, çünkü sonraki adımın girdisi henüz üretilmemiştir.

Döngüde geri alma da yok. "güzel" bir kez seçildiğinde bağlam "Bugün hava çok güzel" olur ve bundan sonraki bütün tahminler bu seçimi verilmiş kabul eder. Buna o seçime koşullanmak denir. Model "keşke sıcak deseydim" diye geri dönemez.

Bu yazıdaki örneklerde her kelimeyi tek token sayıyoruz. Gerçekte "yağmurlu" gibi bir kelime birkaç adımda üretilebilir.

## En olasıyı kovalamanın bedeli

En sade kural akla ilk geleni yapar: her adımda en yüksek olasılıklı token'ı al. Buna açgözlü seçim (greedy decoding) denir. Burada çekiliş yoktur; hava durumu örneğinde her seferinde "güzel" çıkar.

Karşı kutupta örnekleme (sampling) durur: dağılımı bir zar gibi kullanıp payları oranında çekiliş yapmak. Bunun için 0 ile 1 arası, payların büyüklüğünde dilimlere bölünür. "güzel" 0'dan 0,31'e, "sıcak" 0,31'den 0,53'e, "soğuk" 0,53'ten 0,71'e, "yağmurlu" 0,71'den 0,80'e kadar uzanır. Bilgisayar bu aralıktan rastgele bir sayı çeker ve sayı hangi dilime düşerse o token seçilir: 0,45 gelirse "sıcak", 0,60 gelirse "soğuk", 0,85 gelirse kuyruktan biri. Payları hiç değiştirmeden yapılan bu çekilişe saf örnekleme diyeceğiz. 2\. makaledeki "rastgele seçilmiş küçük bir parça" ile karıştırma: orada rastgelelik verinin seçimindeydi, burada çıktının seçiminde.

Açgözlü seçim daha güvenli görünür, her adımda modelin en çok güvendiği kelimeyi alıyorsun. Oysa model insanların bu cümleyi nasıl sürdürdüğünü kusursuz öğrenmiş olsun. Yüz kişiden 31'i "güzel" yazar, 69'u başka bir şey. Açgözlü seçim ise yüz seferin yüzünde "güzel" yazar. Payı 0,31 olan adaya 1 vermek dağılıma uymak değil, onu yok saymaktır. Bu her adımda yinelenir ve uzun metin, insanların yazdığından adım adım uzaklaşır.

Ari Holtzman, Jan Buys, Li Du, Maxwell Forbes ve Yejin Choi, 2020'de ICLR'de yayımlanan çalışmalarında farkı ölçtü. GPT-2'nin 774 milyon parametreli "Large" sürümüne web metinlerinin ilk paragrafını verip devamını yazdırdılar. Her kuralla en çok iki yüz token'lık beş bin metin ürettiler ve yalnızca üretim kuralını değiştirdiler. En az iki token'lık bir ifade metnin sonunda üst üste en az üç kez yineleniyorsa o metni tekrara saplanmış saydılar.

| Üretim kuralı | Tekrar % | Perplexity |
|---|---|---|
| İnsan metni | 0,28 | 12,38 |
| Açgözlü seçim | 73,66 | 1,50 |
| Saf örnekleme | 0,22 | 22,73 |

Açgözlü seçimle üretilen metinlerin yüzde 73,66'sı tekrara saplanmış; insan metninde bu oran yüzde 0,28. Perplexity sütununun ilk satırı 5\. makaledeki ölçüdür: modelin insan yazısındaki token'lara verdiği tipik payın tersi. 12,38, token başına yaklaşık yüzde 8 demek. Öteki satırlarda aynı cetvel modelin kendi yazdıklarına tutuluyor. Orada aranan düşük sayı değil, ilk satıra yakın sayı. Açgözlü metinde tipik pay yüzde 67; model kendi yazdığı token'lara, insan yazısındakilerin sekiz katı pay veriyor. Saf örneklemede ise yüzde 4, yani metin insanların yazdığından daha tuhaf.

Açgözlü metnin tekrarı bir kısır döngüdür. Bir ifade üretildiğinde bağlama girer, bağlamda göründüğü için olasılığı yükselir ve yeniden seçilir. Holtzman ve arkadaşları bu artışı denedikleri ifadelerin büyük çoğunluğunda gözlemledi. Modelin gördüğünü yeniden beklemesinin güçlü bir açıklaması eğitim verisinde: Huayang Li ve arkadaşları, eğitim metinlerindeki tekrar ile üretimdeki tekrar arasında güçlü bir ilişki buldu. Bir kez geçen ad ya da kalıp çoğu metinde az sonra yine geçer, model de bunu öğrenir. Tek nedenin bu olduğu gösterilmiş değil. Yalnız hep en olasıyı alan kuralın elinde bu döngüden çıkaracak bir şey yoktur; çekiliş ise arada bir başka yola sapar.

Saf örneklemenin sorunu ters yönde. Metin modelin kendi dağılımından çekildiyse neden tuhaf çıksın? Çünkü beş çekilişten yaklaşık biri, payı 0,199 olan o görünmeyen kalabalığa düşer. Oradan gelen aykırı bir kelime bağlama girer ve sonraki adımlar artık tuhaf bir cümleyi sürdürmeye çalışır. Tekrar etmemek ile tutarlı olmak aynı şey değildir.

İnsan metni ikisinin arasında durur: token başına olasılık sürekli dalgalanır, uzun süre yüksekte kalmaz. Yazarların tahminine göre bunun nedeni iletişimin kendisi: apaçık olanı söylemek bilgi taşımaz.

Buradan "yüksek olasılık kötüdür" sonucu çıkmaz. Ölçüm uzun ve açık uçlu metinlerden geliyor. Chufan Shi ve arkadaşlarının 2024'teki karşılaştırmasında cevabı belirli işlerde çekilişsiz kurallar, açık uçlu işlerde çekilişli kurallar önde çıktı; asistan olmak için ayrıca eğitilmiş modellerde fark daraldı. Bir başkenti sorarken, bir metne etiket verirken ya da içinden tarih çıkarırken tek aday açık ara öndedir ve onu almak iyi bir karardır. Hikâye ya da öneri listesi gibi birçok iyi devamı olan bir metinde çekilişe ihtiyacın var.

### İleri okuma notu: ışın arama

Açgözlü seçimin daha titiz kardeşi ışın arama (beam search), her adımda tek bir yol yerine olası birkaç yolu birden canlı tutar ve sonunda bütün dizinin olasılığı, yani adımların çarpımı, en yüksek olanı seçer. Çeviri gibi çıktısı girdiyle büyük ölçüde belirlenmiş işlerde uzun süre standarttı; Transformer'ın 2017'deki çeviri sonuçları da dört yollu bir ışınla üretilmişti. Açık uçlu metinde açgözlü seçimin derdini paylaşır, çünkü o da en olasıyı arar. Holtzman ve arkadaşlarının ölçümünde on altı yollu ışının tekrar oranı yüzde 28,94. Açgözlü seçiminkinden düşük olması iyileşme sayılmaz: ışın genişledikçe metinler kısalıyor, düşüşün büyük bölümü de bundan geliyor.

## Zarın ağırlığını değiştirmek

Sıcaklık (temperature), çekilişten önce payların arasını açan ya da kapatan tek bir sayıdır. Onu hileli bir zarın ağırlığı gibi düşünebilirsin: düşürmek ağır yüzü daha da ağırlaştırmak, yükseltmek zarı dengeye yaklaştırmaktır. T = 1'de paylar olduğu gibi kalır, bu saf örneklemedir. T sıfıra yaklaştıkça en olası aday bütün payı alır ve açgözlü seçime varırsın. T büyüdükçe adaylar eşitliğe yaklaşır.

Kural şu: her adayın olasılığını sıcaklığın tersi kuvvetine yükselt, sonra çıkan sayıları toplamları 1 olacak biçimde yeniden ölçekle. Sembolle, p bir adayın başlangıç olasılığı ve T sıcaklık olmak üzere, adayın yeni payı p^(1/T) bölü bütün adayların p^(1/T) değerlerinin toplamıdır.

Kuvvet almanın ne yaptığı oranlarda görünür. "güzel", "sıcak"ın 0,31 / 0,22 = 1,41 katı. T = 0,5 iken karesini alırsın ve fark 1,99 kata açılır. T = 1,5 iken 2/3 kuvvetini alırsın ve 1,26 kata iner. 1'den büyük bir oranın her pozitif kuvveti yine 1'den büyüktür, bu yüzden sıcaklık adayların sırasını hiç değiştirmez.

Sıcaklık aslında softmax'a giren ham skorlar üzerinde tanımlıdır. 7\. makalede bunlara logit demiştik; sıcaklık her logit'i T'ye böler. İki işlem aynı sonucu verir. Softmax bir adayın olasılığını, e üzeri logit'i bütün adaylar için ortak bir toplama bölerek bulur. Bunun 1/T kuvvetini alınca e üzeri (logit / T) çıkar, o da yine herkes için aynı olan bir sayıya bölünmüştür. Ortak sayı, paylar yeniden 1'e ölçeklenirken sadeleşir.

Hesabı elle yapabilmek için sözlüğü beş adaya indirelim. Her birini 0,801'e bölünce T = 1'deki çalışma dağılımımız çıkar: güzel 0,387, sıcak 0,275, soğuk 0,225, yağmurlu 0,112, mikroskop 0,001. Ortak çarpan sonucu değiştirmediği için aşağıda 0,31, 0,22 gibi ham değerlerle çalışabiliriz.

T = 0,5 için üs 1/T = 2, yani her olasılığın karesi: 0,31² = 0,0961; 0,22² = 0,0484; 0,18² = 0,0324; 0,09² = 0,0081; 0,001² = 0,000001. Toplam 0,185001. Her satırı bu toplama bölünce sırasıyla 0,519 / 0,262 / 0,175 / 0,044 çıkar; "mikroskop" ise milyonda beşe iner.

T = 1,5 için üs 2/3'tür: 0,31^(2/3) = 0,458; 0,22^(2/3) = 0,364; 0,18^(2/3) = 0,319; 0,09^(2/3) = 0,201. Mikroskop satırı elle en kolayı: 0,001 = 10⁻³ olduğundan (10⁻³)^(2/3) = 10⁻² = 0,010. Toplam 1,352. Bölünce: 0,339 / 0,270 / 0,236 / 0,149 / 0,007.

| Aday | T = 0,5 | T = 1 | T = 1,5 |
|---|---|---|---|
| güzel | 0,519 | 0,387 | 0,339 |
| sıcak | 0,262 | 0,275 | 0,270 |
| soğuk | 0,175 | 0,225 | 0,236 |
| yağmurlu | 0,044 | 0,112 | 0,149 |
| mikroskop | 0,000 | 0,001 | 0,007 |

Yuvarlama yüzünden bazı sütunların toplamı 1,001 görünür. Aynı hesap T = 10'da "güzel"i 0,229'a indirir, "mikroskop"u 0,129'a çıkarır: beş aday eşitliğe, yani 0,2'ye doğru gidiyor.

Yüksek sıcaklığın metni neden saçmalattığını bu tablo göstermez. T = 1,5'te "mikroskop" altı katına çıkar ama hâlâ binde yedide kalır. Bu beş sayı kapalı bir dünyanın sayılarıdır; asıl değişim dışarıda bıraktığımız kuyruktadır.

Kuyruğu geri koyalım ve 0,199'un 50.000 token'a eşit dağıldığını varsayalım. Her birinin payı 0,000004 olur, 2/3 kuvveti yaklaşık 0,00025. Tek başına hâlâ önemsiz, ama 50.000 tanesi 12,6 eder; listedeki beş adayın toplamı ise 1,35'ti. Yeniden ölçekleyince kuyruk payın yüzde 90'ını alır, "güzel" yüzde 3'e düşer. 2/3 kuvveti oransal olarak en çok en küçük payları büyütür, kuyrukta da onlardan on binlerce vardır. Eşit dağılım hesabı kolaylaştıran bir varsayım, ölçüm değil. Payları hızla azalan bir kuyrukta artış daha küçük olur, yönü değişmez. T = 0,5'te ise eşit paylı kuyruk neredeyse sıfıra iner. Şekil 2'nin alt satırı bu hesabı gösteriyor.

![T = 0,5, T = 1 ve T = 1,5 için yan yana üç panel. "güzel" 0,519'dan 0,387'ye ve 0,339'a iner, "yağmurlu" 0,044'ten 0,112'ye ve 0,149'a çıkar; sıra her panelde aynıdır. "mikroskop" çubuksuz yazılmıştır: milyonda 5, binde 1, binde 7. Altta, kuyruk 50.000 eşit paylı aday sayılarak bütün sözlük tek çubukta gösterilir: kuyruğun payı soldan sağa yaklaşık %0, %20 ve %90.](assets/sicaklik-uc-panel.svg "Şekil 2 — Aynı dağılım, üç ayrı sıcaklık")

Düşük sıcaklığın da bedeli var. Holtzman ve arkadaşlarının uzun devam metinlerinde sıcaklığı 0,9'un altına indirmek tekrarı ciddi biçimde artırdı, çünkü çekiliş açgözlü seçime yaklaştı.

Sıcaklık modelin bildiğine dokunmaz. Parametreler de modelin verdiği dağılım da aynı kalır; değişen, çekilişin yapıldığı dağılımdır. Listeye yeni bir aday da eklemez. Softmax hiçbir token'a tam sıfır vermediği için sözlüğün tamamı zaten listededir, sıcaklık yalnız payları değiştirir.

Adını fizikten alır. David Ackley, Geoffrey Hinton ve Terrence Sejnowski'nin 1985 tarihli Boltzmann makineleri çalışmasında T, istatistiksel mekanikteki sıcaklık gibi davranan bir parametreydi. Dil modelinde ısı yoktur, ortak olan formüldür.

## Bu bir yaratıcılık düğmesi mi?

Sıcaklık sık sık böyle tanıtılır. Önce düğmenin yeri: sıcaklık, modele kendi programından, sağlayıcının bu iş için açtığı arayüzle (API) bağlanırken ya da modeli kendi makinende çalıştırırken verdiğin bir ayardır. Aralık 2026 itibarıyla Anthropic'in yeni API sürümü bu ayarı reddediyor, Google'ın yeni Gemini modelleri izin verilen aralıktaki değeri uyarı vermeden yok sayıyor. İndirip kendin çalıştırdığın modellerde ayar elindedir.

Max Peeperkorn, Tom Kouwenhoven, Dan Brown ve Anna Jordanous 2024'te iddiayı iki deneyle sınadı. Tek bir modele tek bir hikâye yazma istemi verip yedi sıcaklıkta yüzer hikâye ürettiler ve her birinin, açgözlü seçimle yazılmış tek bir örnek hikâyeden ne kadar uzaklaştığını bilgisayarla ölçtüler. Kelime düzeyinde uzaklaşma daha 1'in altındaki sıcaklıklarda başlıyordu; sıcaklığı 1'in üstüne çıkarmak ise ne kelimede ne anlamda belirgin bir çeşitlilik ekledi. Sonra 36 kişiye 31 hikâye puanlattılar. Sıcaklık arttıkça hikâyeler biraz daha yeni bulundu; izlenmelerinin zorlaşması daha belirgindi. Tek model, tek istem ve 31 hikâye küçük bir kanıt; sonucu başka işlere taşırken bunu hesaba kat.

Bu sonuç mekanizmayla uyumlu. Sıcaklık tek bir adımdaki çekilişin ne kadar dağılacağını ayarlar: beş adaylı örnekte "güzel" dışında bir kelime gelme olasılığı T = 0,5'te 0,48, T = 1,5'te 0,66. Bunun metne farklı bir hikâye olarak yansıması garanti değildir. Sıcaklığı yükseltmek modele yeni bir fikir vermez, zaten dağılımda payı olan ama arkalarda kalmış adayların şansını artırır.

## Kuyruğu kesmenin iki yolu

Her adımda binde bir payı olan "mikroskop" önemsiz görünür. Payı hep binde bir kalsa, iki yüz adımlık bir metinde en az bir kez gelme olasılığı 1 − 0,999^200, yani yüzde 18 olurdu. Payı 0,199 olan kuyruğun tamamı için aynı hesap on adımda yüzde 89 verir.

Seyrek bir kelimenin gelmesi kusur değildir, insanlar da seyrek kelimeler kullanır. Kusur, modelin kuyruktaki payları iyi bilmemesidir. O devamları eğitimde neredeyse hiç görmemiştir, ama softmax hepsine sıfırdan büyük bir pay verir. Bu bağlamda hiç gelmeyecek bir kelimenin payı ancak fazla olabilir, eksik olamaz. Bu küçük fazlalıklar on binlerce adayda toplanınca kuyruk hak ettiğinden büyük bir pay alır.

Sıcaklık 1'in altında kuyruğu inceltir, üstünde kalınlaştırır; iki yönde de silmez. Kesme yöntemleri siler: adayların bir kısmını tamamen atıp kalanları yeniden normalleştirir.

Birincisi top-k örnekleme: en olası k aday tutulur, gerisi atılır. Angela Fan, Mike Lewis ve Yann Dauphin 2018'de hikâye üretiminde k = 10 ile kullandı ve gerekçelerini açıkça yazdılar: ışın arama genelgeçer ve tekrarlı cümleler üretiyordu, tamamen rastgele örnekleme ise çok olasılıksız kelimeler sokuyordu. Model eğitim sırasında böyle hatalarla dolu bir bağlamı hiç görmediği için üretim oradan sonra bozuluyordu.

k = 3 dediğimizde hava durumu örneğinde güzel, sıcak ve soğuk kalır; ham toplamları 0,31 + 0,22 + 0,18 = 0,71. Her birini bu toplama bölünce 0,437 / 0,310 / 0,254 çıkar. "yağmurlu" ve "mikroskop" artık seçilemez, olasılıkları sıfırlanmıştır.

İkincisi çekirdek örnekleme (nucleus sampling, top-p). Adaylar olasılığa göre sıralanır ve kümülatif toplam p eşiğine ulaşana kadar aday alınır; çekirdek, eşiğe ulaşmaya yeten en küçük aday kümesidir. p = 0,7 için çalışma dağılımımızda kümülatif toplam önce 0,387, sonra 0,662, sonra 0,886 olur; eşik üçüncü adayda aşılır. Çekirdek {güzel, sıcak, soğuk} olur ve yeniden normalleştirince yine 0,437 / 0,310 / 0,254 çıkar.

Aynı sonuç, ama bu bir tesadüf: bu tek dağılımda iki kural aynı kümeyi seçti. Farkı görmek için ikinci bir bağlam gerekiyor. Kendi kurduğumuz küçük bir örnek olsun: "Türkiye'nin başkenti ___" için Ankara 0,92, İstanbul 0,03, Konya 0,02, İzmir 0,015, Bursa 0,015.

k = 3 kuralı burada Ankara, İstanbul ve Konya'yı tutar; ham toplam 0,97 ve yeniden normalleştirilmiş paylar 0,948 / 0,031 / 0,021. Hiç kesmesen yüzde 8 olan yanlış şehir payı ancak yüzde 5'e iner. p = 0,9 kuralında ise kümülatif toplam daha ilk adayda 0,92 olur, eşik hemen aşılır ve çekirdek tek adaydan ibaret kalır: Ankara, olasılık 1. Aynı p = 0,9'u hava durumu bağlamına uygularsak kümülatif toplam 0,387, 0,662, 0,886, 0,999 diye ilerler; eşik ancak dördüncü adayda aşılır. Beş kelimelik dünyamızda bu dört aday demek. Gerçek sözlükte Holtzman ve arkadaşları çekirdeğin çoğunlukla bir ile bin aday arasında değiştiğini yazıyor.

![İki sütun, iki satır; hepsi aynı ölçekte. Üst satır düz dağılım: güzel 0,387, sıcak 0,275, soğuk 0,225, yağmurlu 0,112, mikroskop 0,001. Alt satır sivri dağılım: Ankara 0,92, İstanbul 0,03, Konya 0,02, İzmir 0,015, Bursa 0,015. Solda top-k, k = 3: kesik çizgi iki satırda da "3 aday kalır" der. Sağda çekirdek örnekleme, p = 0,9: çizgi üst satırda "4 aday kalır", alt satırda "1 aday kalır" der.](assets/kesme-iki-baglam.svg "Şekil 3 — Aynı iki kural, iki ayrı dağılım")

Şekil 3'teki farkın nedeni kuralların neyi sabitlediği. k aday sayısını sabitler, p ise tutulan adayların paylarının toplamını, yani olasılık kütlesini. Sabit k, sivri bağlamda gereğinden çok aday tutar, düz bağlamda gereğinden az: k = 3 pekâlâ gelebilecek "yağmurlu"yu da attı. Çekirdeğin büyüklüğü dağılıma uyar, ama bunun da bedeli var. Payı 0,92 olan bir devam p = 0,9 ile kesinleşir. Ankara'da istediğin budur; metin tekrara girmiş ve yinelenen ifadenin payı eşiği aşmışsa aynı kural seni tekrarın içinde tutar.

p = 0,9, "model yüzde 90 doğru" demek değildir. Ölçülen şey doğruluk değil, modelin kendi dağılımının kütlesidir; model bütünüyle yanılıyorsa çekirdek de bütünüyle yanlış adaylardan oluşur.

Kesmenin işe yaradığını Holtzman ve arkadaşlarının ölçümü gösteriyor. Çekirdek örneklemeyle, p = 0,95 ile üretilen metinlerin perplexity'si 13,13, insan metninin 12,38, kesmeden çekilenlerin 22,73. Tekrar oranı da yüzde 0,36'da kalıyor. Model kuyruğu doğru bilseydi, onu kesmek metni insan metnine yaklaştırmaz, ondan uzaklaştırırdı.

Üçüncü bir kural olan min-p, eşiği en olası adayın payına oranlar: oran 0,1 ise Ankara örneğinde eşik 0,092 olur ve tek aday kalır, hava örneğinde 0,039 olur ve dört aday kalır. Minh Nhat Nguyen ve arkadaşları onu ICLR 2025'te öteki kurallardan üstün diye sundu. Rylan Schaeffer ve arkadaşlarının 2026'da TMLR'de hakemli yayımlanan yeniden analizi aynı kanıtlara bakıp bu üstünlüğü bulmadı. Kural çalışıyor, daha iyi olduğu gösterilmiş değil.

Bu kurallar birlikte de kullanılır ve sıraları sonucu değiştirir. Beş adayımıza T = 0,5 ve p = 0,9 uygula. Önce sıcaklık gelirse paylar sivrilir, ilk üç adayın toplamı 0,956 olur ve üç aday kalır. Önce kesme gelirse dört aday kalır, sonra sivrilir. Yaygın iki açık kaynak araçtan Hugging Face transformers sıcaklığı başta, llama.cpp varsayılan olarak sonda uyguluyor. Aynı ayarlar iki araçta aynı sonucu vermeyebilir.

Bazı sistemler ayrıca tekrarı doğrudan cezalandırır: üretilmiş token'ların skorunu softmax'tan önce düşürür. Nitish Shirish Keskar ve arkadaşlarının 2019 tarihli, hakem sürecinden geçmemiş CTRL çalışması bunun için skoru yaklaşık 1,2'ye böler; bölme, skor pozitifse onu düşürür. Bu da eğitimi değiştirmez, yalnız üretim anında uygulanır.

## Aynı soru, başka cevap

Aynı soruyu bir modele iki kez sorduğunda iki farklı cevap alabiliyorsun. Bir sohbet uygulamasında önce girdiye bak: önceki konuşma ya da günün tarihi de bağlama girebilir, yani soru aynı olsa da bağlam aynı olmayabilir. Model, bağlam ve ayarlar birebir aynıyken geriye iki kaynak kalır.

Baskın olanı çekiliştir. Aynı bağlama model aynı dağılımı verir; farkı çekiliş başlatır, döngü büyütür. Birinci denemede "güzel", ikincide "soğuk" çekilirse ikinci adımın bağlamları artık ayrıdır, dağılımları da. Rastgele sayıları üreten programa aynı başlangıç değerini (tohum, seed) verirsen aynı sayılar gelir ve çekiliş tekrarlanır. Açgözlü seçimde ise bu kaynak bütünüyle kapanır. Araçlardaki "sıcaklık sıfır" da bunun kısa yoludur: 1/T, T = 0'da hesaplanamaz, ayar "en olasıyı al" diye okunur.

İkinci kaynak hesabın kendisidir ve sıcaklık sıfırda bile kaybolmayabilir. Bilgisayar her ara toplamı sınırlı sayıda basamağa yuvarlar, bu yüzden toplama sırası sonucu etkiler: (0,1 + 0,2) + 0,3 işlemi 0,6000000000000001 verir, 0,1 + (0,2 + 0,3) ise 0,6. Bir sunucu senin isteğini o an gelen başka isteklerle birlikte, tek bir yığın hâlinde işler. Yığının büyüklüğü değişince toplamaların sırası da değişebilir. İki aday birbirine çok yakınsa son basamaktaki oynama, en olası adayın hangisi olduğunu değiştirir ve otoregresif döngü bu tek farkı sonraki bütün adımlara taşır. Donanım, yazılım sürümü, ayarlar ve birlikte işlenen istekler aynı kaldığında sonucun da aynı kalmasını beklersin.

Horace He ve Thinking Machines Lab bunu hakem sürecinden geçmemiş bir blog yazısında ölçtü. Qwen3-235B modeline sıcaklık sıfırda bin kez "Bana Richard Feynman'ı anlat" anlamına gelen aynı İngilizce istemi verdiler ve seksen farklı metin aldılar. İlk yüz iki token bütün denemelerde aynıydı. Yüz üçüncüde 992 deneme Feynman'ın doğum yerini "Queens, New York", sekizi "New York City" diye sürdürdü; gerisini döngü büyüttü. "Eşzamanlılık yüzünden sonuçlar rastgele" biçimindeki yaygın açıklama eksiktir: asıl neden, hesabın yığın büyüklüğüne duyarlı olmasıdır. Hesabı yığından etkilenmeyecek biçimde yeniden yazdıklarında bin metnin hepsi birebir aynı çıktı. Bedeli hız oldu: başka bir model üzerindeki denemelerinde 26 saniyelik iş 42 saniyeye çıktı.

## Akıcılık, doğruluk değildir

Üretim bir çekiliştir ve çekilişin kuralı, dağılımın gürültülü kısmını ayıklayabilir. Kuyruğu kesmek bunu yaptı. Modelin bilmediğini ise ekleyemez.

Bir soruda model yanlış cevaba 0,55, doğru cevaba 0,35, üçüncü bir adaya 0,10 vermiş olsun. T = 0,5'te bunlar 0,70 / 0,28 / 0,02 olur, T = 0,1'de yanlış cevabın payı 0,99'a çıkar. Sıcaklık sırayı değiştirmediği için doğru cevap hiçbir ayarda öne geçmez. Sıcaklığı sıfıra çekmek o yanlışı seçer, üstelik her seferinde ve en kararlı biçimde.

Model emin olmadığında neden "bilmiyorum" demiyor? Adam Tauman Kalai ve arkadaşlarının 2026'da *Nature*'da yayımlanan çalışması nedenlerden birini değerlendirmede buluyor. Yaygın değerlendirmelerin çoğu cevabı ya doğru ya yanlış sayıyor ve "bilmiyorum"a hiç puan vermiyor. Böyle bir sınavda iyi puan alacak biçimde ayarlanan sistem emin olmadığında susmaz, tahmin eder.

Akıcı bir cümle, doğru bir cümle demek değildir; ikisini üreten mekanizma aynıdır. Akıcı ama yanlış ya da dayanaksız çıktıya halüsinasyon (hallucination) denir, onu 17\. makalede ele alacağız.

### Sırada ne var

Elimizdeki şey hâlâ bir metin tamamlayıcı: ona bir soru sorduğunda en olası devam bir cevap değil, benzer başka sorulardan oluşan bir liste olabilir, çünkü bu model soru cevaplamayı değil, metin devam ettirmeyi öğrendi. Sonraki token tahmincisi ile karşındaki asistan arasındaki fark tam olarak nedir ve o fark hangi ek eğitimden geliyor?

## Kaynakça

- Holtzman, A., Buys, J., Du, L., Forbes, M. & Choi, Y. (2020). *The Curious Case of Neural Text Degeneration*. ICLR 2020. [Bağlantı](https://openreview.net/forum?id=rygGQyrFvH)
- Li, H., Lan, T., Fu, Z., Cai, D., Liu, L., Collier, N., Watanabe, T. & Su, Y. (2023). *Repetition In Repetition Out: Towards Understanding Neural Text Degeneration from the Data Perspective*. NeurIPS 2023. [Bağlantı](https://arxiv.org/abs/2310.10226)
- Shi, C., Yang, H., Cai, D., Zhang, Z., Wang, Y., Yang, Y. & Lam, W. (2024). *A Thorough Examination of Decoding Methods in the Era of LLMs*. EMNLP 2024. [Bağlantı](https://arxiv.org/abs/2402.06925)
- Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł. & Polosukhin, I. (2017). *Attention Is All You Need*. Advances in Neural Information Processing Systems 30 (NIPS 2017). [Bağlantı](https://arxiv.org/abs/1706.03762)
- Ackley, D. H., Hinton, G. E. & Sejnowski, T. J. (1985). *A Learning Algorithm for Boltzmann Machines*. Cognitive Science, 9(1), 147–169. [Bağlantı](https://www.cs.toronto.edu/~fritz/absps/cogscibm.pdf)
- Anthropic (2026). *Migrating to API version 2026-10-21*. Resmî belge. [Bağlantı](https://platform.claude.com/docs/en/api/migration-2026-10-21)
- Google (2026). *What's new in Gemini 3.6 Flash and 3.5 Flash-Lite*. Resmî belge. [Bağlantı](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6)
- Peeperkorn, M., Kouwenhoven, T., Brown, D. & Jordanous, A. (2024). *Is Temperature the Creativity Parameter of Large Language Models?* Proceedings of the 15th International Conference on Computational Creativity (ICCC'24). [Bağlantı](https://arxiv.org/abs/2405.00492)
- Fan, A., Lewis, M. & Dauphin, Y. (2018). *Hierarchical Neural Story Generation*. Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (ACL 2018), s. 889–898. [Bağlantı](https://aclanthology.org/P18-1082/)
- Nguyen, M. N., Baker, A., Neo, C., Roush, A., Kirsch, A. & Shwartz-Ziv, R. (2025). *Turning Up the Heat: Min-p Sampling for Creative and Coherent LLM Outputs*. ICLR 2025 (sözlü sunum). [Bağlantı](https://arxiv.org/abs/2407.01082)
- Schaeffer, R., Kazdan, J. & Denisov-Blanch, Y. (2026). *Min-p, Max Exaggeration: A Critical Analysis of Min-p Sampling in Language Models*. Transactions on Machine Learning Research. [Bağlantı](https://arxiv.org/abs/2506.13681)
- Hugging Face. *transformers*: üretim kodu (`generation/utils.py`). [Bağlantı](https://github.com/huggingface/transformers/blob/main/src/transformers/generation/utils.py)
- ggml-org. *llama.cpp*: sunucu belgesi. [Bağlantı](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)
- Keskar, N. S., McCann, B., Varshney, L. R., Xiong, C. & Socher, R. (2019). *CTRL: A Conditional Transformer Language Model for Controllable Generation*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/1909.05858)
- He, H. & Thinking Machines Lab (2025). *Defeating Nondeterminism in LLM Inference*. Thinking Machines Lab blog yazısı (hakemli değildir). [Bağlantı](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)
- Kalai, A. T., Nachum, O., Vempala, S. S. & Zhang, E. (2026). *Evaluating large language models for accuracy incentivizes hallucinations* (ön baskı adı: *Why Language Models Hallucinate*). Nature, 653, s. 1047–1051. [Bağlantı](https://doi.org/10.1038/s41586-026-10549-w)
