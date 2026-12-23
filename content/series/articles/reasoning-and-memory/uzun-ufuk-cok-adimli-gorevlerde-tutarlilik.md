---
article_id: article_d123c019-045a-4053-b5c1-c49c59d03304
title: "Uzun Ufuk: Çok Adımlı Görevlerde Tutarlılık"
slug: uzun-ufuk-cok-adimli-gorevlerde-tutarlilik
category: reasoning-and-memory
level: intermediate
reading_order: 40
summary: "Adımlarının çoğunu doğru yapan bir model uzun bir işi neden çoğu zaman bitiremez? Adım sayısı ile başarı arasındaki bağı hesaplar, bozulan bir işi neyin kurtarabildiğini ve bir modelin bitirebildiği işin uzunluğunun nasıl ölçüldüğünü gösterir."
tags:
  - uzun-ufuk
  - hata-birikmesi
  - gorev-ufku
  - guvenilirlik
  - toparlanma
content_hash: sha256:0d5f3b41be9d060984f30a88c88499ac94467712d715c4cd831e9be396260612
classification_version: 1
classification_batch: 9
revised_at: "2026-12-24"
revision_note: "İşi parçalara bölmek tek başına başarıyı artırmaz, parça sonunda denetim gerekir. Düzeltmenin modelin içinden hiç gelemeyeceği yargısı kalktı. Ufkun artış hızı 2026 ölçümüyle güncellendi."
---
## Yirmi adımlık bir iş

Yirmi satırlık bir hesap yapıyorsun. Her satır bir öncekinin sonucunu alıp ona tek bir işlem uyguluyor. Beşinci satırda 12 yerine 13 yazarsan altıncı satır 13'ten başlar, yedinci de onun sonucundan. Kalan on beş satırdaki işlemlerin hepsini kusursuz yapsan bile en sondaki sayı yanlış çıkar.

Uzun işlerin çoğu böyledir. Program yazarken, kaynaklardan rapor derlerken ya da bir siteden bilet alırken her adım öncekinin bıraktığı yerden devam eder. Bu yüzden adımların çoğunu doğru yapan bir model, işin bütününü çoğu zaman yanlış bitirebilir. Burada "adım" zincirin tek bir halkası, modelin bir seferde yaptığı işlem. "Ufuk" da modelin baştan sona götürebildiği işin uzunluğu.

## Çarpım kuralı

Diyelim bir iş `n` adım gerektiriyor ve model her adımda `ε` olasılıkla yanılıyor; adımı doğru yapma olasılığı `1 − ε`. İşin doğru bitmesi için adımların **hepsinin** doğru olması gerekir. Adım başına doğruluk 0,95 ise işlerin yüzde 95'i birinci adımı sağlam geçer, onların da yüzde 95'i ikinciyi: 0,95 × 0,95 ≈ 0,90. Her yeni adım aynı çarpanı bir kez daha ekler:

başarı = (1 − ε)ⁿ

Bu hesap üç şey varsayıyor: her adım sonucu belirliyor, bütün adımların hata oranı aynı, hatalar birbirinden bağımsız. Gerçek işlerde üçü de tam tutmaz. Yanlış yazılmış bir açıklama satırı programı bozmaz, zor adım da kolay adımdan daha çok yanıltır. Kural yine de uzunluğun tek başına ne yaptığını gösterir.

Aşağıdaki tablo üç farklı adım başına doğruluk için işin tamamını doğru bitirme olasılığını veriyor; sayıları formülden biz hesapladık. Gerçek bir modelin hangi sütuna yakın olduğu işe göre değişir.

| adım sayısı | %99 doğrulukla | %95 doğrulukla | %90 doğrulukla |
|---|---|---|---|
| 10 | 0,904 | 0,599 | 0,349 |
| 20 | 0,818 | 0,358 | 0,122 |
| 50 | 0,605 | 0,077 | 0,005 |
| 100 | 0,366 | 0,006 | 0,001'den küçük |

![Yatay ekseni 0'dan 100'e adım sayısı, dikey ekseni görevin tamamını doğru bitirme olasılığı olan bir eğri grafiği. Üç eğri 1,0'dan başlayıp sağa doğru düşer. Adım başına yüzde 99 doğruluğun eğrisi yavaş iner, yüz adımda bile sıfırdan uzaktır. Yüzde 95'in eğrisi elli adımda 0,1'in altına iner. Yüzde 90'ın kesikli eğrisi yirmi adımda hâlâ sıfırın belirgin biçimde üstündedir, elli adımda sıfıra yapışır. Eğrilerin 0,5 çizgisini kestiği yerler dolu noktalarla işaretli: 69, 13,5 ve 6,6 adım. 0,8 çizgisini kestikleri yerler boş noktalarla işaretli ve hepsi daha soldadır: 22, 4,4 ve 2,1 adım. Alttaki satır, adım başına doğrulukta küçük bir farkın görev düzeyinde büyük bir fark olduğunu söyler.](assets/carpimsal-dusus.svg "Şekil 1 — Adım sayısı arttıkça başarı çarpımsal düşüyor")

Adım başına doğruluğun yüzde 99'dan 95'e inmesi kulağa küçük bir bozulma gibi gelir. Elli adımlık bir işte başarı 0,605'ten 0,077'ye, yaklaşık sekizde birine iner. Aradaki 4 puan her adımda yeniden çarpıma girdiği için bu kat iş uzadıkça büyür; yüz adımda altmışı geçer.

Soruyu tersinden de sorabilirsin: bir model, adım başına bu doğrulukla, hangi uzunluktaki işleri yarı yarıya başarır? 0,99'u kendisiyle 69 kez çarparsan 0,50 çıkar. 0,95'i 14 kez çarparsan 0,49, 0,90'ı 7 kez çarparsan 0,48. Şekil 1'deki dolu noktalar bunlar; kesin kesişimler 69, 13,5 ve 6,6 adımda. Hata oranı yüzde 1'den 5'e, yani beş katına çıkınca uzunluk da yaklaşık beşte bire iniyor. Küçük hata oranlarında bu uzunluk kabaca 0,69 ÷ ε'dir (0,69, 2'nin doğal logaritması). Demek ki modelin yarı yarıya başardığı işi iki kat uzatmak için adım başına hatayı yarıya indirmek gerekir.

Bu, 33\. makaledeki kapsama eğrisinin aynadaki görüntüsü. Orada deneme sayısı arttıkça `1 − (1 − p)ᵏ` yükseliyordu; burada adım sayısı arttıkça `(1 − ε)ⁿ` düşüyor. Aynı çarpım, iki farklı yönde. Orada denemelerden birinin tutması yetiyordu, burada adımların hepsi tutmak zorunda.

## Varsayımı yıkalım: adımlar bağımsız değil

Adımlar birbirine iki yoldan bağlanır: bozulan sonuç sonraki adıma taşınır, zor bir iş de her adımda zorlar. Önce taşınan sonuca bakalım. Çarpım kuralı, bir kez yanlışa düşen işin yanlışta kaldığını varsayar. Bu her zaman doğru değil. Yirmi satırlık hesabın bir satırı "7 ekle" diyorsa 12 yerine 13'le gelen kişi 19 yerine 20 bulur ve hata yaşar. Satır "en yakın onluğa yuvarla" diyorsa 12 de 13 de 10 olur ve hata kaybolur.

Nouha Dziri ve arkadaşlarının NeurIPS 2023'te sunduğu çalışma (31\. makaledeki hesap grafiği de oradan gelmişti) bu olayı hesaba katıyor. Yanlış bir ara sonuçla çalışan model, rastlantı eseri doğru çıktıyı üretebilir. Yanlış yoldaki işin bir adımda doğruya dönme olasılığına toparlanma olasılığı diyelim ve `c` ile gösterelim.

İşi her adımda iki hâlden birinde düşün: doğru yolda ya da yanlış yolda. Doğru yoldayken her adımda `ε` olasılıkla yanlışa düşer, yanlış yoldayken her adımda `c` olasılıkla doğruya döner. Aynı işi çok kez yaptırdığını varsay. Başta hepsi doğru yoldadır, bu yüzden düşen çok, dönen azdır. Yanlış yolda birikenler çoğaldıkça dönenler artar ve sonunda iki akış eşitlenir. Bu dengede doğru yolda bulunma olasılığına p dersek, doğru yoldan yanlışa düşen pay p × ε, yanlış yoldan doğruya dönen pay (1 − p) × c olur. İkisini eşitleyip p'yi çekince:

tavan = c ⁄ (c + ε)

Kısa işlerde başarı bu değerin üstündedir ve iş uzadıkça ona doğru iner. Tavan demenin nedeni, çok uzun bir işte bundan iyisinin beklenememesi. Başarı sıfıra gitmek zorunda değil, ama bu düzeyin üstünde de duramaz.

Tavanın ne kadar yüksek olduğunu `c` belirler, `c`'yi de adımın türü. "7 ekle" gibi farklı girdileri farklı sonuçlara götüren adımlarda yanlış girdiden doğru çıktıya varmak rastlantıya kalır ve `c`, `ε`'den çok küçük olur; çalışmanın ele aldığı durum bu. Adım başına hata 0,05 ve toparlanma 0,005 ise tavan 0,005 ⁄ 0,055 ≈ 0,091'dir.

Tavana ne hızla inildiğini aynı varsayımla kendimiz hesapladık. Başlangıçta doğru yoldaysan n adım sonraki başarı, tavan + (1 − tavan) × (1 − ε − c)ⁿ olur. Okunuşu şöyle: iş başta tavandan 1 − 0,091 = 0,909 yukarıdadır ve her adım bu uzaklığı 1 − 0,05 − 0,005 = 0,945 ile çarpar. Çarpanı görmek için sağlam işlerin payını 1 puan artır. Bir adım sonra bu puanın 0,95'i sağlam kalır; ama bozuk işler 1 puan azaldığı için doğruya dönenler de 0,005 puan eksilir. Farktan geriye 0,945 puan kalır. On adım sonra 0,909 × 0,945¹⁰ ≈ 0,516 kalır; 0,091'i ekleyince 0,607. `c` sıfırken ifade çarpım kuralına döner. Tablonun son sütununda `c`'yi 0,2 aldık: bozulan iş her adımda beşte bir olasılıkla fark edilip düzeltiliyor.

| adım sayısı | toparlanma yok (c = 0) | rastlantıyla (c = 0,005) | fark edilip düzeltiliyor (c = 0,2) |
|---|---|---|---|
| 10 | 0,599 | 0,607 | 0,811 |
| 50 | 0,077 | 0,145 | 0,800 |
| 100 | 0,006 | 0,094 | 0,800 |

Rastlantıya kalan toparlanma kısa işte neredeyse görünmüyor. İş uzadıkça başarı yüzde 9'a iniyor ve orada kalıyor. Beşte bir olasılıkla düzeltilen iş ise yüzde 80'de duruyor ve oradan sonra uzunluk onu etkilemiyor. Dengeyi yüz işle sınayabilirsin: 80 sağlam işin yüzde 5'i, yani 4'ü bozulurken 20 bozuk işin beşte biri, yine 4'ü düzelir. Yüzde 80'in üstüne çıkamamasının nedeni de bu 20 iş: bitiş anında bozulmuş ve henüz yakalanmamış olanlar.

![Yatay ekseni 0'dan 100'e adım sayısı, dikey ekseni işin doğru yolda olma olasılığı olan bir eğri grafiği; adım başına hata 0,05'tir. Üç eğri de 1,0'dan başlar. Toparlanmanın olmadığı kesikli eğri yüz adımda sıfıra yaklaşır. Toparlanma olasılığı 0,005 olan eğri başta ona çok yakın gider, sonra 0,09 düzeyindeki ince çizgiye oturur. Toparlanma olasılığı 0,2 olan eğri ilk on beş adımda 0,80 düzeyindeki ince çizgiye iner ve orada yatay sürer. Alttaki satır, toparlanma olasılığını büyütenin hatayı fark ettiren bir sinyal olduğunu söyler.](assets/toparlanma-tavani.svg "Şekil 2 — Uzun işin nerede durduğunu toparlanma olasılığı belirliyor")

Uzun bir işi kurtaran, Şekil 2'de alttaki eğriden üsttekine geçmektir. Onu rastlantı sağlamaz. Hatayı oluştuğu yerde fark ettiren bir sinyal ile dönülecek sağlam bir yer gerekir ve bunlar iki ayrı iştir. Bir test her adımda bozuk işlerin yarısını yakalıyor, model de yakalananların yüzde 40'ını onarabiliyorsa c = 0,5 × 0,4 = 0,2 olur. Çarpanlardan biri sıfırsa kazanç da sıfırdır: işin sağlam bir kaydını saklamak, bozulduğunu fark etmeyen birinin işine yaramaz.

Bozulanın bozuk kaldığı ölçümde de görülüyor. Aynı çalışma GPT-4'ün ve ince ayarlı GPT-3'ün çözümlerini ara sonuçlarına ayırıp sırayla inceledi. İlk ara sonuçların neredeyse hepsi doğruydu; ilerledikçe tamamen doğru kalanların oranı hızla sıfıra indi. Yanlışların arasında önceki adımdan devralınanlar, adımın kendi hatasından genellikle fazlaydı.

İkinci bağ işin zorluğudur. Bir işin ilk adımlarında zorlanan model, büyük olasılıkla sonrakilerde de zorlanır. Hatalar bu yüzden bağımsız değildir, belirli işlerde toplanır: kimi iş baştan sona tutar, kimi birkaç yerinden birden bozulur.

## Adım sayısı zorluğun tanımı olduğunda

Buraya kadarki hesap iki şey bekletiyor: adım sayısı arttıkça başarı düşmeli, yanlışını fark edip düzeltebilen ise daha az kayıp vermeli. İnsan da her adımda yanılabilir, ama yaptığına dönüp bakar ve yanlışının bir kısmını onarır.

Grégoire Mialon ve arkadaşlarının ICLR 2024'te sunduğu GAIA adlı küme bunu yaklaşık olarak sınıyor, çünkü zorluk düzeylerini **adım sayısıyla** tanımlıyor. Birinci düzey en fazla beş adım ve en çok bir araç ister; araç, modelin çalıştırmasına izin verilen arama motoru ya da hesaplayıcı gibi bir programdır. İkinci düzey kabaca beş ile on adım ve birden çok araç, üçüncü düzey ise keyfî uzunlukta eylem dizileri ister. 466 sorunun her biri insan için kavramsal olarak basit.

İnsanların başarısı düzeylere göre yüzde 94, 92 ve 87. 2023 sonunda GPT-4, kullanacağı araçları her soruda insanlar seçtiği hâlde, yüzde 30, 10 ve **0** aldı. Düzeyler adım sayısıyla birlikte araç sayısını da artırdığı için bu, adım sayısının saf etkisi değil; ama düşüşün yönü çarpım kuralının beklediği yön.

Shuyan Zhou ve arkadaşlarının aynı yıl ICLR'de sunduğu WebArena, gerçeğine benzetilmiş sitelerde uzun görevler veriyor. O çalışmada GPT-4'le kurulan en iyi düzen görevlerin yüzde 14,41'ini, insanlar kendilerine verilen örneklerin yüzde 78,24'ünü baştan sona bitirdi. Çalışma farkı adım sayısının etkisi olarak ayrıca ayrıştırmıyor, ama yazarlar eksik gördükleri yetenekler arasında başarısızlıktan toparlanmayı sayıyor. 2026'da yayımlanan OpAgent aynı ortamda yüzde 71,6 bildirdi. Yazarları bu sonuçta, işi planlayan, uygulayan ve denetleyen parçaların birlikte hatadan dönebilmesini öne çıkarıyor. Aradaki yıllarda modeller de güçlendiği için artışın tamamı buna yazılamaz.

## Ufku süreyle ölçmek

"Adım" görevden göreve farklı anlamlara gelir: bir çarpma işlemi de olabilir, bir dosya düzenlemesi de. Farklı işleri karşılaştırmak için ortak bir birim gerekiyor.

Thomas Kwa, Ben West ve METR adlı araştırma kuruluşundaki arkadaşlarının NeurIPS 2025'te sunduğu çalışma bu birimi **insan süresinden** alıyor. Bir modelin **yüzde 50 görev tamamlama ufku**, yarı yarıya başardığı görevlerin uzunluğudur. Uzunluk da o görevi alanında uzman bir insanın ne kadar sürede bitirdiğiyle ölçülür. Şekil 1'deki "yarı yarıya başarılan uzunluk" burada adım yerine dakikayla sayılıyor.

Sayı iki biçimde yanlış okunur. İki saatlik ufuk, modelin iki saat çalıştığını söylemez; iki saat, uzman insanın o işe harcadığı süredir. Yüzde 50 de elindeki tek iş için yazı tura demek değildir. METR'nin GPT-5 ölçümünde model, insan için 90 dakika ile 3 saat arasında süren görevlerin yaklaşık üçte birini her seferinde çözdü, üçte birini hiçbir seferinde çözemedi, sonuç yalnız kalan üçte birinde denemeden denemeye değişti.

Ölçüm için 170 görevlik bir küme kuruluyor: yazılım mühendisliği görevleri, makine öğrenmesi araştırma görevleri ve kısa yazılım işleri. Uzman insanlardan süre, modellerden başarı oranı toplanıyor. Her modelin başarı oranı görev süresine bağlanıp yüzde 50'ye denk gelen süre bulunuyor. İnsan süresi zorluğu gerçekten izliyor: süre her katlandığında modellerin ortalama başarısı kabaca aynı miktarda düşüyor ve süre tek başına, görevler arasındaki başarı farkının yaklaşık beşte dördünü açıklıyor (R² ≈ 0,80).

2019'dan 2025'e on iki sınır modeli, yani her biri çıktığı dönemin en yeteneklileri arasında olan model, bu cetvele konuyor. GPT-2'nin yüzde 50 ufku **2 saniye**. Nisan 2025'te çıkan o3'ünki **110 dakika**; aynı model, insan için dört saatten uzun süren birkaç görevi de bitirebilmiş. Bu dönemde ufuk **207 günde**, yani yaklaşık yedi ayda bir ikiye katlanmış. Yüzde 95 güven aralığı 166–240 gün: ölçüm başka görevlerle yinelense sayının oynamasını bekledikleri aralık. Cetvel ortak olsa da sayı ortak değil. 110 dakika yazılım ağırlıklı görevlerin sonucu, aynı modelin başka bir alandaki ufku ayrıca ölçülmek zorunda.

İnsan tarafı da bu kadar temiz değil. Çalışmanın iki uzun görev kümesinde toplanan 558 insan denemesinden yalnızca 286'sı başarıyla sonuçlanmış; "insan süresi" dediğimiz sayı, **başaran** insanların süresi. Yarım kalanlar sayılmadığı için uzun görevler olduğundan kısa, modellerin ufku da olduğundan biraz kısa görünüyor. 21 görevde süre hiç ölçülmemiş, araştırmacılar tahmin etmiş.

Tek tek modellerin ufuk tahminleri geniş bir belirsizlik taşıyor, çünkü aynı insan süresine sahip görevler modeller için çok farklı zorlukta. Kümeye rastlantıyla kolay görevler düştüyse bütün modellerin ufku birlikte uzar, zor görevler düştüyse birlikte kısalır. Noktalar birlikte kaydığı için aralarındaki artış hızı pek değişmez. Yazarlar bu yüzden **eğime** tek tek noktalardan daha çok güveniyor.

## Güvenilirliğin bedeli

Aynı çalışma yüzde **80** ufkunu da ölçüyor: modelin beşte dört oranında başardığı görevlerin uzunluğu. Eğilim benzer, ama bu ufuk yüzde 50 ufkunun kabaca beşte biri; yazarlar modeller genelinde dörtte bir ile altıda bir arasını veriyor. Şekil 3'teki o3'te 110 dakika yaklaşık 30 dakikaya iniyor. İkinci sayı METR'nin sonradan yayımladığı sonuç dosyalarından; o dosyaların iki sürümünde o3'ün yüzde 50 ufku 91 ve 120 dakika, yüzde 80 ufku 27 ve 30 dakika.

![Aynı modelin, o3'ün iki ufkunu karşılaştıran iki yatay çubuk. Çubuk uzunluğu, o oranda başarılan görevlerin insan süresidir. Üstteki uzun çubuk yüzde 50 çıtasıdır, görevlerin yarısı tutar ve üstünde 110 dakika yazar. Alttaki kısa çubuk yüzde 80 çıtasıdır, görevlerin beşte dördü tutar, üstünde yaklaşık 30 dakika yazar ve üsttekinin dörtte birinden biraz uzundur. Alttaki iki satır, modelin aynı olduğunu, değişenin istenen güvenilirlik olduğunu ve bütün modellere bakınca oranın kabaca dörtte bir ile altıda bir arasında kaldığını söyler.](assets/guvenilirlik-ufku.svg "Şekil 3 — Aynı model, iki farklı güvenilirlik çıtası")

Çarpım kuralı bu kısalmanın yönünü önceden söylüyordu: Şekil 1'de her eğri 0,8 çizgisini 0,5 çizgisinden önce keser. Büyüklüğünü ise tutturamıyor. Bütün adımların hata oranı aynı olsaydı yüzde 80 uzunluğu yaklaşık üçte bire inerdi (yüzde 95'lik eğride 13,5 adımdan 4,4'e). Ölçülen ufuk çoğu modelde daha çok kısalıyor, çünkü görevlerin zorluğu birbirinden çok farklı. Kısa görevlerin arasında da modelin hiç çözemediği işler bulunduğundan, çıtayı yükseltmek işi çok daha fazla kısaltmayı gerektiriyor.

Ufuk bu yüzden seçtiğin güvenilirlik çıtasına göre tanımlıdır. Bir işin "yapılabilir" sayılması için hangi başarı oranını kabul ettiğin, o işin ne kadar uzun olabileceğini doğrudan belirler.

Yüksek bir çıta gerekince uzun işi parçalara bölmek akla gelir. Bölmek tek başına kazandırmaz. İki saatlik bir işi dört yarım saatlik parçaya ayır ve her parça yüzde 80 ile tutsun. Parçalar yine çarpılır: 0,8⁴ ≈ 0,41, işi bölmeden önceki yarı yarıya şansın bile altında. Kazanç, her parçanın sonunda sonucu denetleyip bozulanı yeniden yapınca gelir. Parça başına bir yeniden deneme hakkı varsa iki denemenin ikisi birden 0,2 × 0,2 = 0,04 olasılıkla bozulur, parça 0,96 ile tutar ve iş 0,96⁴ ≈ 0,85'e çıkar. Bu sayılar bizim hesabımız ve iyimser, çünkü yeniden denemeyi bağımsız sayıyor. Model bir parçada her seferinde aynı biçimde takılıyorsa ikinci deneme bir şey değiştirmez.

Ölçülen görevlerin hedefi açık, sonucu da kendiliğinden puanlanabiliyor. Ortamın dağınık, geri bildirimin belirsiz olduğu işlerde yazarlar mutlak başarıyı belirgin biçimde düşük, eğilimi ise benzer buluyor.

Çalışma eğilimi ileri de uzatmıştı: hız aynen sürerse bir aylık (167 iş saatlik) ufka 2028 ortası ile 2031 ortası arasında ulaşılacaktı. Eğilimi uzatmak (ekstrapolasyon) bir ölçüm değildir, hızın değişmeyeceği varsayımını ekler. Yazarlar bu çekinceyi kendileri koymuştu ve yerinde çıktı. Aynı ekip Kasım 2026'da, 2024'ten bu yana çıkan modellerle ve daha zor görevlerin de eklendiği bir kümeyle, ikiye katlanma süresini yedi ay yerine yaklaşık 3,6 ay ölçtü (yüzde 95 aralık 2,1–4,9 ay).

## Ufku uzatan şey ne

Çalışma ilerlemenin arkasında üç etken sayıyor: daha iyi mantıksal akıl yürütme, daha iyi araç kullanımı ve görevi yürütürken daha yüksek **güvenilirlik ve kendi durumunun farkında olma**. Sonuncusu, başarısız koşulardan rastgele seçilip elle incelenen bir örneklemde görülüyor. GPT-4'ün 2023 sonu sürümü 31 başarısızlığının 12'sinde işe yaramayan eylemi tekrar ederken, akıl yürütmeye eğitilmiş o1'de bu 32 başarısızlığın yalnızca 2'sinde oluyor. Öte yandan o1'in başarısızlıklarının yarısı işi yarıda bırakmaktan ya da çözümü denetlemeden teslim etmekten geliyor; GPT-4'te bu pay dörtte birdi. Yeni model aynı yanlışı daha az yineliyor, ama işini sınamadan bitmiş sayabiliyor. (o1 daha çok görev çözdüğü için geriye kalan başarısızlıkları daha zor görevlere ait.)

Formüldeki üç harf ufku uzatmanın üç yolunu verir. Adımı daha güvenilir yapmak `ε`'yi küçültür. Aynı işi daha az adımda bitirmek, örneğin on ayrı düzenleme yerine tek bir betik yazmak, `n`'yi küçültür. Hatayı fark edip geri dönmek `c`'yi büyütür. Rastlantıya kalan toparlanma sıfıra yakın olduğundan, araya konan bir denetim `c`'yi kat kat artırabilir; Şekil 2'de yüz adımlık işi yüzde 9'dan 80'e çıkaran buydu. Önceki yazılardaki üç yöntem bu son yola girer.

**Doğrulayıcı** hatayı fark ettirir. En güvenilir sinyal modelin dışından gelir: bir test, bir derleyici, bir kural. Model kendi işine dönüp bakabilir, ama iki biçimde yanılır. Kendi yanlışını yakalaması zordur, çünkü yanlış adımı ona doğru gösteren neyse denetlerken de çoğu zaman aynı şey yanıltır. Sağlam olanı da bozabilir: 35\. makalede GPT-4, dış geri bildirim olmadan iki tur düzeltmede 3 yanlışı düzeltirken 16 doğruyu bozmuş, ilkokul matematiğindeki başarısı yüzde 95,5'ten 89,0'a inmişti. Bu sınır eğitimle esneyebiliyor; aynı yazıda, kendini düzeltmek üzere ayrıca eğitilen bir model gözden geçirmeden kazançlı çıkıyordu.

**Süreç denetimi** hatayı sonunda değil oluştuğu yerde görünür kılar. 38\. makaledeki gibi adımları ayrı ayrı puanlayan bir denetçi, yirmi satırlık hesapta yanlışı beşinci satırda söyler. Yalnız sonuca bakan kişi onu yirminci satırda öğrenir ve hangi satırdan başladığını bilmez.

**Arama** geri döndürür. 36\. makaledeki ağaç araması hatalı bir dalı terk edip başka bir daldan devam eder; yanlış girdiyle sürdürmek zorunda kalmazsın. Denetimden geçen her ara sonucu saklamak da aynı işi daha ucuza görür: her beş satırda bir denetleyen kişi, bozulan son beş satırı yeniden yapar, işin tamamını değil.

Hepsinin bir bedeli var. Doğrulayıcı çalıştırmak ek hesap ister, arama maliyeti aday sayısıyla çarpar, geri dönmek harcanmış adımları çöpe atar. Süre de uzar, çünkü adımlar sırayla beklenir: her adım kendi ön dolumunu ve kendi üretimini getirir. Biriken geçmiş her adımda büyür ve önbellekten gelmediği yerde baştan işlenir. Ufku uzatmak, güvenilirliği hesapla satın almaktır.

### Sırada ne var

Faz 4 burada kapanıyor. Ara adımlar, doğrulayıcı, arama, adım ödülü ve bellek, modelin elindeki bilgiyi daha iyi kullanmasını sağladı. Hepsi, gerekli bilginin modelin ağırlıklarında zaten bulunduğunu varsayıyordu. Bir işin yirmi adımını kusursuz zincirleyen model bile, altıncı adımda gereken olguyu hiç öğrenmemişse orada durur ya da uydurur. Sıradaki yazı modelin neyi, neden bilemediğini soruyor.

## Kaynakça

- Dziri, N., Lu, X., Sclar, M., Li, X. L., Jiang, L., Lin, B. Y., West, P., Bhagavatula, C., Le Bras, R., Hwang, J. D., Sanyal, S., Welleck, S., Ren, X., Ettinger, A., Harchaoui, Z. & Choi, Y. (2023). *Faith and Fate: Limits of Transformers on Compositionality*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/deb3c28192f979302c157cb653c15e90-Abstract-Conference.html)
- Mialon, G., Fourrier, C., Swift, C., Wolf, T., LeCun, Y. & Scialom, T. (2024). *GAIA: a benchmark for General AI Assistants*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=fibxvahvs3)
- Zhou, S., Xu, F. F., Zhu, H., Zhou, X., Lo, R., Sridhar, A., Cheng, X., Ou, T., Bisk, Y., Fried, D., Alon, U. & Neubig, G. (2024). *WebArena: A Realistic Web Environment for Building Autonomous Agents*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=oKn9c6ytLx)
- Guo, Y., Yang, W., Yang, S., Liu, Z., Chen, C., Wei, Y., Hu, Y., Huang, Y., Hao, G., Yuan, D., Wang, J., Chen, X., Yu, H., Lei, L. & Di, P. (2026). *OpAgent: Operator Agent for Web Navigation*. arXiv:2602.13559. [Bağlantı](https://arxiv.org/abs/2602.13559)
- Kwa, T., West, B., Becker, J., Deng, A., Garcia, K., Hasin, M., Jawhar, S., Kinniment, M., Rush, N., Von Arx, S., Bloom, R., Broadley, T., Du, H., Goodrich, B., Jurkovic, N., Miles, L. H., Nix, S., Lin, T., Painter, C., Parikh, N., Rein, D., Sato, L. J. K., Wijk, H., Ziegler, D. M., Barnes, E. & Chan, L. (2025). *Measuring AI Ability to Complete Long Software Tasks*. NeurIPS 2025. [Bağlantı](https://papers.nips.cc/paper_files/paper/2025/hash/85069585133c4c168c865e65d72e9775-Abstract-Conference.html)
- METR (2026). *Task-Completion Time Horizons of Frontier AI Models*. Sık sorulan sorular ve sonuç dosyaları. [Bağlantı](https://metr.org/time-horizons/)
- Kinniment, M., Shetty, M., Goodrich, B., Putz, M., Bondera, S., Huang, R., Jurkovic, N., Gabor, J., Sykes, O., Saurous, R. A. & Barnes, E. (2026). *AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure*. METR. [Bağlantı](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
