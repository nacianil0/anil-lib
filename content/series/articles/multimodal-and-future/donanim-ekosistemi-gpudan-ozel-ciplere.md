---
article_id: article_74090ee6-e644-4abf-87cb-cf7434e9b8ef
title: "Donanım Ekosistemi: GPU'dan Özel Çiplere"
slug: donanim-ekosistemi-gpudan-ozel-ciplere
category: multimodal-and-future
level: intermediate
reading_order: 89
summary: "Kataloğunda çok yüksek bir hız yazan çip, dil modeli çalıştırırken neden çoğu zaman bekler? Bir işi ve bir çipi aynı düzleme koyan çatı çizgisini kuruyor, grafik işlemcilerinin ve özel çiplerin yerlerini neye harcadığını onunla okuyoruz."
tags:
  - donanim
  - cati-cizgisi
  - bellek-duvari
  - alana-ozel-mimari
  - hassasiyet
content_hash: sha256:a6cab333935a478279d743d121547a950bdb1b65f919f6403e710ec55d73d2a0
classification_version: 1
classification_batch: 21
revised_at: "2026-12-24"
revision_note: "Üç yargı düzeldi: 229 istek tam hıza yetmez, önbellek de okunur; dar sayı, çarpma birimi olmasa da taşımayı hızlandırır; özel çipe hızını, çıkarılanların yerine konanlar verir."
---
## Bayt başına 229 işlem neydi

Kataloğunda saniyede 275 trilyon işlem yazan bir çip, tek bir kişiye cevap üreten bir dil modelini çalıştırırken en çok 1,2 trilyona çıkabilir. Kapasitesinin 229'da birini kullanır, kalan sürede bekler.

Bunun hesabını 26\. makalede yapmıştık. O çip, yani Google'ın TPU v4'ü, hemen yanındaki bellekten saniyede 1,2 trilyon bayt okuyabiliyor; beklememesi için okuduğu her bayta karşılık 229 işlem yapması gerekiyor. Aynı karşılaştırma her çip ve her iş için kurulabilir. Kurulunca kataloğun cevaplamadığı bir soruyu cevaplar: bu iş bu çipte neyi bekleyecek, hızlandırmak için neyi değiştirmek gerekir?

## Çatı çizgisi

Bir hızlandırıcının iki belleği var. Biri çipin içinde, küçük ve hızlı; öbürü çipin hemen dışında, büyük ve yavaş (kartın belleği). 2020'nin yaygın bir kartında, NVIDIA A100'de, içerideki 20 MB saniyede yaklaşık 19 TB, dışarıdaki 40 GB saniyede 1,5 TB hızla okunur. Bir dil modelinin ağırlıkları içeriye sığmaz, her adımda dışarıdan taşınır.

Bu yüzden bir hesap iki şeyi bekler: çarpılacak sayıların bellekten gelmesini ve çarpmanın kendisini. Çip eldeki sayıları çarparken sıradakileri getirtebildiği için iki iş üst üste biner ve süre, ikisinden uzun olanı kadardır.

Sözle kuralım. Taşıma süresi, taşınan bayt bölü bant genişliğidir; hesap süresi, işlem sayısı bölü tepe hızdır. İşlem sayısını süreye bölünce hız çıkar ve iki durum kalır. Hangisinde olduğumuzu tek bir oran belirler: **işlem yoğunluğu** (operational intensity), yani bir hesabın çipin dışındaki bellekle taşıdığı, okuduğu ve yazdığı, her bayt için yaptığı işlem sayısı. Çipin içinde kalıp yeniden kullanılan sayı bir daha sayılmaz. Taşıma uzun sürüyorsa hız, bant genişliği çarpı işlem yoğunluğudur; yoğunluk iki katına çıkınca hız da iki katına çıkar. Hesap uzun sürüyorsa hız, tepe hızın kendisidir ve yoğunluğu artırmak artık bir şey kazandırmaz. Kısaca:

`ulaşılabilir hız = en küçüğü(tepe hız, bant genişliği × işlem yoğunluğu)`

İki ekseni de logaritmik çizersen birinci terim yatay bir çizgi, ikincisi eğik bir doğru olur ve grafik bir çatıya benzer. Samuel Williams, Andrew Waterman ve David Patterson'ın 2009'da kurduğu bu modele **çatı çizgisi** (roofline) deniyor. İki çizginin kesiştiği yer **sırt noktası** (ridge point): tepe hıza ulaşmak için gereken en küçük işlem yoğunluğu, yani tepe hız bölü bant genişliği. 26\. makaledeki çipte bu, saniyede 275 trilyon işlemin saniyede 1,2 trilyon bayta bölümü: yaklaşık 229.

İşlem yoğunluğu işin, sırt noktası çipin özelliğidir. Birimleri aynı olduğu için yan yana konabilirler: iş bayt başına çipin istediğinden az işlem veriyorsa çip bekler.

![Çatı çizgisi grafiği, iki eksen logaritmik. Yatay eksen işlem yoğunluğu: dış bellekle taşınan bayt başına işlem, 1'den 1.000'e. Dikey eksen ulaşılabilir en yüksek hız, saniyede trilyon işlem. Eğik doğru bellek sınırı: hız eşittir 1,2 çarpı yoğunluk. Yoğunluk 229'da, sırt noktasında, 275'lik yatay işlem tavanına ulaşır. Eğik doğru üzerinde iki nokta: tek istek, yığın 1, en çok 1,2; üretim, yığın 32, en çok 38,4. Tavanda üçüncü nokta: 2.000 token'lık istemin ön dolumu, en çok 275. Altta kayıt: noktalar yalnız ağırlıkları sayan kendi hesabımız ve üst sınırdır; aynı çipin 64'üyle PaLM 540B'de ölçülen kullanım ön dolumda tepenin yüzde 43 ile 76'sı, üretimde yüzde 14 ile 33'ü.](assets/cati-cizgisi-ve-iki-asama.svg "Şekil 1 — Aynı çipte üç ayrı konum: yoğunluk, çıkılabilecek en yüksek hızı belirliyor")

Şekil 1'deki noktalar 26'nın muhasebesinden geliyor; hesap bizim, girdiler çipin iki katalog sayısı. N parametreli bir modelin ağırlıkları 16 bitteyse her üretim adımında 2N bayt okunur. Aynı okumayla yığındaki B isteğin her biri için birer token üretilir ve istek başına yaklaşık 2N işlem yapılır: her parametre için bir çarpma, bir toplama. Bölünce `2N × B ÷ 2N = B` kalır. Yalnız ağırlıkları sayarsak yoğunluk, yığın büyüklüğüne eşittir.

Yığın 1 ise hız `1,2 × 1 = 1,2` trilyon işlem, yani tepenin iki yüz yirmi dokuzda biri. Yığın 32 ise `1,2 × 32 = 38,4` trilyon, yaklaşık yedide biri. Ön dolumda ağırlıklar bir kez okunur ve istemin her token'ı için işlem yapılır; 2.000 token'lık bir istemde yoğunluk kabaca 2.000'dir, sırt noktasının çok sağındadır ve sınırı tavan koyar. 28'deki sürekli yığınlama da burada okunabilir: boşalan yerleri hemen doldurarak üretim noktasını sağda tutar. 88'deki telefonda yığın hep 1'di; telefonun çatısı başkadır, ama o iş onun da solundadır.

Bir hesabın nerede durduğu, hangi eniyilemenin işe yarayacağını da söyler. Diyelim yeni bir mimari aynı kaliteyi yarı işlemle veriyor; çalışma süresi de yarıya iner mi? Aynı çip bellekten 1 TB taşıyorsa bu iş `1 ÷ 1,2 ≈ 0,83` saniye sürer. Yoğunluk 32 iken hesap `32 ÷ 275 ≈ 0,12` saniyede biter; işlemi yarılamak 0,12'yi 0,06 yapar, süre 0,83'te kalır. Yoğunluk 2.000 iken hesap `2.000 ÷ 275 ≈ 7,3` saniyedir ve yarı işlem süreyi gerçekten 3,6'ya indirir. Solda süreyi bayt belirler: ya taşınan baytı azaltırsın ya da okunan her bayta daha çok iş düşürürsün. Sağda süreyi işlem belirler.

86\. makaledeki tam dikkat algoritması (FlashAttention) sol tarafın ölçülmüş örneği. Puan tablosunu kartın belleğine hiç yazmayıp işi çip içi belleğe sığacak parçalara böldü. Bir GPT-2 modelinde işlem sayısı yüzde 13 arttı, taşınan bayt 9,2 kat azaldı, süre 5,7 kat kısaldı.

Şimdi hesaba katmadığımız baytları ekleyelim. Yukarıdaki eşitliğe bakınca yığında **229 istek** toplamak çipi tam hıza ulaştırır gibi görünüyor. Ulaştırmaz, çünkü her istek kendi anahtar–değer önbelleğini de okutur ve bu okuma paylaşılmaz. 26'da Llama 3'ün 70 milyar parametreli sürümünde önbelleği token başına 327.680 bayt bulmuştuk; 8.000 token'lık bir konuşmada her adımda istek başına yaklaşık 2,62 milyar bayt eder. Aynı adımda istek başına 140 milyar işlem ağırlıklarla, yaklaşık 21 milyar işlem önbellekle yapılır (bu modelde sekiz sorgu başı aynı anahtar ve değeri kullandığı için okunan bayt başına 8 işlem). Yığın çok büyüyüp ağırlık okumasının istek başına payı sıfıra inse bile yoğunluk `161 ÷ 2,62 ≈ 61`'de durur. Bu konuşma uzunluğunda çip, tepe hızının yüzde 27'sini hiçbir yığınla geçemez. (Model tek çipe sığmaz; çiplere bölününce işlem de bayt da aynı oranda bölünür, yoğunluk değişmez.)

Formülün verdiği, çıkılabilecek en yüksek hızdır; ölçülen hep altında kalır. Aynı çipten 64 tanesiyle, 540 milyar parametreli PaLM üzerinde ön dolum tepe hızın yüzde 43'üne (tek istem) ve 76'sına (512 istem), üretim yüzde 14'üne (64 istek) ve 33'üne (512 istek) çıkabildi. Verinin tamamı çipin içindeki bellekte duruyorsa eğik doğru o belleğin bandıyla çizilir: A100'de yaklaşık 200 olan sırt noktası 16'ya iner. Düzlem gecikmeyi ise hiç göstermez. Yığın dolsun diye bekletilen ilk kullanıcının ne kadar beklediği, 28'deki gibi ayrıca hesaplanır.

## Üç ıraksayan üstel

Çip ile belleği arasındaki bu fark neden kapanmıyor? Transistörler küçüldükçe aynı yüzeye her kuşakta daha çok çarpma birimi sığdı. Bellekteki sayı ise çipin kenarındaki bağlantılardan geçmek zorunda ve o bağlantılar transistörler kadar hızlı çoğalmadı; Doug Burger ve arkadaşları daha 1990'ların ortasında bunun nedenini güvenilirlik, güç ve maliyet diye sayıyordu. Bugünün hızlandırıcıları belleği üst üste dizip çiple aynı pakete koyar (HBM). Bu, bağlantıları çoğaltıp arayı daraltır, kapatmaz.

Farkın boyunu Amir Gholami ve arkadaşlarının 2024'te yayımladığı çalışma ölçtü. 2023'e uzanan yirmi yılda donanımın tepe işlem kapasitesi yaklaşık 60.000 kat (iki yılda 3), kartın belleği gibi DRAM türü belleklerin bant genişliği 100 kat (iki yılda 1,6), kartlar arası iletişim bandı 30 kat (iki yılda 1,4) arttı. Hesabın bellekten hızlı büyüyüp çipleri bekletmesine **bellek duvarı** (memory wall) deniyor. 26'da üretimin belleği beklemesi ve 86'da daha az işlemin süreyi kısaltmaması bu duvarın sonuçları.

Bunun çatı çizgisindeki anlamı doğrudan hesaplanabilir. Sırt noktası tepe hız bölü bant genişliği olduğuna göre, pay 60.000 kat, payda 100 kat büyüdüyse sırt noktası yirmi yılda yaklaşık 600 kat sağa kaymıştır. Bu bizim hesabımız, girdileri yukarıdaki iki sayı. Yirmi yıl önce çipi dolduran bir iş, aynı yoğunlukla bugün onu bekletebilir. Şekil 2'de üçü de düz doğru; aralarındaki dikey aralık oranın kendisidir ve her yıl aynı miktarda uzar: onuncu yılda yaklaşık 25 kat, yirminci yılda 600.

![Logaritmik dikey eksenli bir büyüme grafiği. Yatay eksen yıl, 0'dan 20'ye; dikey eksen başlangıca göre büyüme katı, 1'den 100.000'e. Üç doğru aynı noktadan başlar: hesap yirmi yılda 60.000 kata, bellek bandı 100 kata, kartlar arası bant 30 kata çıkar. Yirminci yılda hesap ile bellek bandı arasındaki dikey aralık parantezle işaretli: aradaki oran 600 kat, sırt noktası sağa kaydı. Altta kayıt: uç noktalar kaynaktan, aradaki doğrular sabit hızlı üstel büyüme varsayımı (iki yılda 3,0; 1,6 ve 1,4 kat); 600 eşittir 60.000 bölü 100, kendi hesabımız.](assets/uc-iraksayan-ustel.svg "Şekil 2 — Hepsi büyüdü, ama farklı hızlarda: açılan aralık sırt noktasını sağa itiyor")

Bu bir eğilim; tek tek kuşaklarda üretici belleği hızlandırıp noktayı geri çekebilir. NVIDIA'nın kendi sayılarıyla H100, 16 bitlik işlemde saniyede yaklaşık 990 trilyon işlem yapar ve 3,35 TB okur: bayt başına 295 işlem ister. (Katalogda 1.979 yazar; o değer çarpılacak sayıların yarısının sıfır olduğunu varsayar.) H200'de hesap gücü aynıdır, bellek 4,8 TB'a çıkar ve istek 206'ya iner. Token üreten bir iş için H200, tepe hızı hiç artmadığı hâlde daha hızlı bir çiptir.

Aynı çalışmanın bir ölçümü daha işi kartların arasına taşıyor. 2018–2022 arasında büyük Transformer modellerinin parametre sayısı iki yılda 410 kat, tek bir hızlandırıcının belleği 2 kat büyüdü. Ölçüm 2022'de bitiyor ve sonrasının hızını söylemiyor, ama açtığı ara duruyor: 1 trilyon parametreli bir model 16 bitte 2 TB tutar, Google'ın Nisan 2026'da duyurduğu üretim çipinin belleği 288 GB. Böyle bir model birden çok karta bölünür ve yükün bir kısmı en yavaş büyüyen eğriye, kartlar arası banda biner.

## Hızlandırıcı ne çıkarır

Bir çipi bu iş için "hızlı" yapan nedir?

Genel amaçlı işlemci sıradaki işi bilmez. Bir koşula gelince programın hangi yola sapacağını (dal öngörüsü), birazdan hangi sayının isteneceğini (işlemci önbelleği) ve hangi komutun öne alınabileceğini (sıra dışı yürütme) kestirmeye çalışır; yanılınca yaptığını atar. Buradaki önbellek, son kullanılan verinin çip içindeki kopyasıdır; 26'daki anahtar–değer önbelleğiyle yalnız adı ortak. Bu donanım yer ve enerji harcar, karşılığında her türlü programı makul hızda yürütür.

Matris çarpımında hangi sayının hangisiyle, hangi sırayla çarpılacağı baştan bellidir. Tahmin edilecek bir şey yoktur, dolayısıyla tahmin donanımının yeri başka işe verilebilir. Grafik işlemcisi (GPU, grafik kartının çipi) bu yolda bir ara duraktır: oyun görüntüsü için tasarlandı, aynı işi binlerce sayıya birden yaptırır; NVIDIA'nınkiler 2017'den beri yalnız matris çarpan ayrı birimler de taşıyor. Özel çip yolun sonuna gider. Google'ın 2015'ten beri veri merkezlerinde eğitilmiş ağları çalıştırdığı ilk TPU'da işlemci önbelleği, dal öngörüsü ve sıra dışı yürütme hiç yok. Yerlerinde 65.536 adet 8 bitlik çarpma-toplama biriminden oluşan bir ızgara ve 28 MB çip içi bellek duruyor; alanın yalnız yüzde 2'si denetime ayrılmış.

Izgaranın bir işi daha var. Büyük bir belleği okumak, çarpmanın kendisinden çok daha fazla enerji harcar. Bu yüzden bir kez okunan sayı ızgarada komşudan komşuya geçer ve her durakta yeni bir çarpmaya girer; çip onu yüzlerce kez kullanır, yeniden okumaz.

Demek ki çıkarmak tek başına hız vermez, yer ve enerji açar. Hızı, açılan yere konan çarpma birimleri, dar sayılar ve çip içi bellek verir. Norman Jouppi ve arkadaşlarının ölçümünde sonuç, aynı dönemin işlemcisine ve grafik kartına göre çıkarımda 15 ile 30 kat hız, vat başına işlemde 30 ile 80 kat iyileşmeydi. Aynı ders TPU v4'te küçük ölçekte yineleniyor: ürün ya da video öneren modellerin dev tablolarını okuyan ayrı bir birim, çip alanının ve gücünün yüzde 5'iyle bu modelleri, tabloları sunucunun belleğinde tutmaya göre 5–7 kat hızlandırıyor.

Özel çipe yönelmenin arkasında genel amaçlı yolun tıkanması var. Transistör küçüldükçe harcadığı güç de düşerdi; bu düşüş 2007'de belirgin biçimde yavaşladı, 2012'de neredeyse bitti. O günden beri saati yükseltmek çipi ısıtıyor. John Hennessy ve David Patterson'ın 2019 tarihli derlemesine göre tek bir programın yıllık hızlanması yüzde 52'den yüzde 3'e indi. Yazarların gösterdiği başlıca çıkış, bir iş sınıfına göre yapılan çiplerdir: **alana özel mimariler**.

![Üç sütunlu tablo: genel amaçlı işlemci, grafik işlemcisi (GPU), ilk TPU. Yerini neye ayırır: işlemci sonraki adımı tahmin eden birimlere, yani dal öngörüsü, önbellek ve sıra dışı yürütmeye; GPU aynı işi yapan binlerce birime, 2017'den beri bir de matris birimlerine; TPU 65.536 çarpma birimine ve 28 MB çip içi belleğe, tahmin birimi yok. Bellek bandı saniyede 51, 160 ve 34 GB. Sırt noktası bayt başına 13, 9 ve 1.350 işlem. Yaklaşık 7 milisaniyelik sınır altında yığın 16, 16 ve 200; saniyede 5.482, 13.461 ve 225.000 istek. Altta: çıkarılanlar yer ve enerji açar, hızı yerlerine konanlar verir; çarpma-toplama tek işlem sayılmıştır; ölçülen işlemci Haswell, grafik kartı K80.](assets/genel-amacli-ve-alana-ozel.svg "Şekil 3 — Çıkarılanlar yer açar, yerlerine konanlar hız verir")

Şekil 3'teki istek sayıları, hızın neyle ölçüldüğünü gösteriyor. Google'ın uygulamalarından birinde yüz istekten doksan dokuzunun yaklaşık 7 milisaniye içinde cevaplanması isteniyordu, çünkü kullanıcı ortalamayı değil kendi beklediği süreyi yaşar. İşlemci bu sınır için yığınını 64'ten 16'ya indirip saniyede 5.482 isteği, grafik kartı aynı yığınla 13.461 isteği, TPU ise 200'lük yığınla 225.000 isteği cevapladı. Sınır yokken aradaki fark 21 ve 8 kattı; sınır konunca 41 ve 17 kata çıktı. Yani "daha hızlı" olmak, bir gecikme sınırının altında ne kadar iş çıkarabildiğinle ölçülüyor.

Aynı çip, özelleşmenin neyi çözmediğini de gösteriyor. İşlemci bayt başına 13, grafik kartı 9 işlem isterken TPU 1.350 istiyordu: çarpma birimi çok, belleği yavaştı (grafik kartının saniyede 160 GB'ına karşı 34 GB). İncelenen altı uygulamanın dördü bu yüzden belleği bekliyordu. Yazarların hesabına göre belleği grafik kartınınkiyle değiştirmek, tek bir çarpma birimi eklemeden sırt noktasını 250'ye indirecek ve altı uygulamayı ortalama 2,6 kat hızlandıracaktı. (Makale bir çarpma-toplamayı tek işlem sayıyor; bu 250, ikisini ayrı sayan 229'la karşılaştırılmaz.)

Özelleşmek bir bahistir de. O yıllarda mimarların büyük bölümü evrişimli ağları hızlandırmaya çalışıyordu; Google'ın veri merkezlerindeki işin ise yalnız yüzde 5'i evrişimli ağdı. Bir çipin tasarımı yıllar sürer ve iş bu arada değişir: 2016'da ilk TPU'nun işleri arasında hiç Transformer yoktu, 2022'de TPU v4'teki eğitim işinin yüzde 57'si Transformer'dı. Yazarlar ilk TPU'nun başarısını, yeni çıkan ağları da çalıştıracak kadar esnek bırakılmasına da bağlıyor.

## Hassasiyet bir donanım sözleşmesidir

Sayıyı daraltmak iki ayrı yerden kazandırır. Taşıma her durumda ucuzlar: 4 bitlik ağırlık, 16 bitliğin dörtte biri kadar sürede gelir. Çarpmanın da ucuzlaması için çipte o genişlikte çarpma birimi bulunması gerekir. Sözleşme bu ikinci kazançtadır: program bir sayı biçimi seçer, çip karşılığını taşıyorsa tepe hız yükselir.

Çatı çizgisinde birinci kazanç soldaki işi, ikincisi sağdakini hızlandırır. 27\. makaledeki üretim soldaydı. Ağırlıklar 3 bitle taşındı, çipte 16 bite açılıp öyle çarpıldı; çarpma hiç ucuzlamadığı hâlde token başına süre 230 milisaniyeden 71'e indi. İkincinin örneği ilk TPU: birimleri 8 bit için yapılmıştı, çarpılan iki sayıdan biri 16 bit olunca yarı hızda, ikisi de 16 bit olunca çeyrek hızda çalışıyordu.

Eğitimde daralmanın ek bir derdi var: güncellemeler ağırlığın kendisine göre çok küçüktür ve 16 bitlik toplamada yuvarlanıp kaybolabilir. Paulius Micikevicius ve arkadaşlarının 2018'de sunduğu **karma hassasiyetli eğitim** (mixed precision training) bu yüzden ikili çalışır. Ağırlıklar, aktivasyonlar ve gradyanlar 16 bitte hesaplanır; güncellemeler ağırlıkların 32 bitlik bir ana kopyasında biriktirilir. Kopya ağırlık başına 4 bayt ekler, ama eğitimde belleğin çoğunu aktivasyonlar tuttuğu için toplam yine yarıya yaklaşır. Çok küçük gradyanlar 16 bitte sıfıra yuvarlanmasın diye de kayıp bir çarpanla büyütülür, güncellemeden önce gradyanlar aynı çarpana bölünür. Her ağ bu iki önleme gerek duymaz; duyanlarda onlarsız eğitim bozulur, onlarla doğruluk korunur.

## Üçüncü eksen: kartlar arası

Tek çipin hesabı ve belleği iki eksendi. Model birden çok karta bölününce üçüncüsü eklenir: kartlar arasındaki bağ, Şekil 2'nin en yavaş büyüyen doğrusu.

Çatı çizgisinin hesabı burada da kurulur. TPU v4 öbür çiplerle saniyede 270 GB alışveriş yapabilir. `275 ÷ 0,27 ≈ 1.019`: çip komşusunu beklemesin diye bağdan geçen her bayta yaklaşık bin işlem düşmesi gerekir; kendi belleğinden okuduğu bayta 229 yetiyordu. Samyam Rajbhandari ve arkadaşları bunun bedelini ölçtü. 40 milyar parametreli bir modelin her katmanını iki makinenin kartlarına birden bölünce kartlar tepe hızlarının yüzde 5'ine bile çıkamadı.

Çare, çok bayt taşıtan bölmeyi bağın hızlı olduğu yerde tutmak. O sistemde aynı makinedeki kartların bağı saniyede 300 GB, makineler arasındaki bağ 12,5 GB taşıyordu. Aynı ekip katmanları yalnız tek makinenin kartlarına böldü, makineler arasında ise gradyanları ve optimizatörün yardımcı sayılarını paylaştırdı. Böylece 400 karta 100 milyar parametreli modeller sığdı ve sistem saniyede 15 katrilyon işleme ulaştı. Deepak Narayanan ve arkadaşları 2021'de üç bölme biçimini birleştirip 3.072 kartta 1 trilyon parametreli bir modeli saniyede 502 katrilyon işlemle çalıştırdı. Kart başına bu, tepe hızın **yüzde 52'si**.

Kalanın tek bir adresi yok. Çalışma üç kalem sayıyor ama açığı aralarında paylaştırmıyor: kartlar arası iletişimi beklemek, boru hattı biçiminde bölünmüş modelde bazı kartların sırasını beklerken boşta kalması ve büyük matris çarpımlarının yanındaki, belleği bekleyen küçük işlemler. Kayıp, modeli bölmekten ibaret de değil: aynı tabloda modelin hiç bölünmediği, 32 kartın yalnız gradyanlarını topladığı en küçük koşu yüzde 44'te.

2024'te yayımlanan iki eğitim sistemi tepe hızın yüzde 38'i ile 65'ini kullandı: Llama 3'te 38–43, MegaScale'de 256 kartta 65, 12.288 kartta 55. Hepsi aynı işlemleri saymadığı için bu sayılar birbiriyle yarıştırılmaz, ama iyi ayarlanmış bir eğitim için kaba bir hesapta tepe hızın yarısı mertebesini almak makuldür.

Bağın ne kadar zorlandığı, içinden ne geçtiğine de bağlı. Eğitimde her kart, geriye yayılımla kendi örneklerinden bulduğu gradyanı verir, toplam herkese döner. Halka biçiminde dizilmiş kartlarda herkes komşusuna yalnız o ana kadarki toplamı geçirir; kart sayısı artsa da bir bağdan geçen veri aynı kalır. 85\. makaledeki uzmanlar karışımı ise her katmanda hepsi-hepsiye iletişim doğuruyordu: her kartın her karta ayrı verisi vardır ve ortadaki bağlardan geçen veri kart sayısıyla büyür. Aynı halkada, kart başına 1 GB'la hesaplayalım. Toplamada bir bağdan 64 kartta da 512 kartta da yaklaşık 2 GB geçer: 1'i toplanırken, 1'i sonuç dağıtılırken. Hepsi-hepsiyede her kart 1 GB'ını bütün kartlara eşit dağıtır. N kartın bir yarısı, elindeki `N ÷ 2` GB'ın yarısını öbür yarıya yollar; bu `N ÷ 4` GB, iki yarıyı bağlayan iki bağa bölünür. Bağ başına 64 kartta 8, 512 kartta 64 GB eder. Zorlanan şey, ağı ikiye böldüğünde iki yarı arasından geçebilen toplam banttır: **kesim bandı** (bisection bandwidth).

Çözüm donanım tarafında da aranıyor. Çatısını çizdiğimiz çipten 4.096'sını bağlayan sistem, kartlar arası düzeni kablo sökmeden, optik anahtarlarla her eğitim işine göre yeniden kurabiliyor; bozulan parça atlanıyor, işe uyan düzen seçiliyor. Bedeli sistem maliyetinin yüzde 5'inden, gücünün yüzde 3'ünden az. Büyük bir dil modeli bu sistemde tepe hızın ortalama yaklaşık yüzde 60'ında eğitildi.

## Donanım piyangosu

2012'de 1.000 makinede, 16.000 işlemci çekirdeğiyle yapılan bir sinir ağı çalışmasının deneylerinden bir bölümü, ertesi yıl toplam on iki grafik kartı taşıyan üç makinede yinelendi. Grafik kartları yapay zekâ için tasarlanmamıştı; matris çarpımında iyi oldukları için derin ağların önünü açtılar.

Sara Hooker buna **donanım piyangosu** (hardware lottery) adını veriyor: bir araştırma fikri, alternatiflerinden üstün olduğu için değil, o gün var olan donanım ve yazılıma uyduğu için kazanabilir. Tersi de olur. Hooker'ın aktardığı bir ölçümde, nöronları küçük gruplar hâlinde çalıştıran kapsül ağları işlemcide makul hızdayken hızlandırıcıda uçurumdan düşüyor, çünkü işlemleri matris biriminin kalıbına uymuyor. Yazılım arayı bir ölçüde kapatabilir. 86'daki Mamba'da seçicilik eklenince eğitimi paralel yürüten evrişim kaybolmuş, yerine tarama geçmişti. Yazarları taramayı grafik işlemcisine göre yazdı: büyük ara sonuçlar kartın belleğine hiç gitmeden çip içi bellekte hesaplanıyor.

> **Kendini yokla:** Yeni bir mimari fikri, mevcut hızlandırıcılarda yavaş çalışıyor. Bu, fikrin kötü olduğunu mu gösterir?

Tek başına göstermez. İki ayrı iddia karışıyor: "bu fikir daha az iş yaptırıyor" ile "bu fikir bugünkü çiplerde daha hızlı çalışıyor". Birincisi mimarinin özelliği, ikincisi mimari ile donanımın birlikte özelliği. Bir sonucu okurken önce hangisinin, hangi çipte ve hangi programla ölçüldüğüne bak. Fikir gerçekten kötü de olabilir; yavaşlık bunu ayırt etmez.

## Donanımı okumanın disiplini

Google Nisan 2026'da aynı kuşaktan iki çip duyurdu. Üreticinin sayılarıyla, 4 bitlik işlemde: TPU 8t saniyede 12.600 trilyon işlem yapıyor, belleğinden 6,5 TB okuyor, içinde 128 MB bellek taşıyor. TPU 8i'de aynı üç sayı 10.100 trilyon, 8,6 TB ve 384 MB. Biri eğitim, öbürü token üretimi için; hangisi hangisi?

Sırt noktaları kabaca 1.930 ve 1.170. İkinci çipin tepe hızı düşük, ama bayt başına daha az işlem istiyor; içindeki üç kat bellek de anahtar–değer önbelleğinin daha büyük bir bölümünü dışarı çıkmadan tutuyor. Üretim çipi 8i'dir. 8t'nin fazladan hızı, okuduğu her bayta çok işlem düşen işe yarar; eğitim böyle bir iştir, tek tek token üretmek değildir. Bu iki sayı 4 bitlik işlemle hesaplandığı için 16 bitteki 229'la karşılaştırılmaz.

Başka bir çipin duyurusunu okurken sıra aynı kalır: iş bayt başına kaç işlem veriyor, çip kaç istiyor, ikisi aynı sayı biçiminde mi, iş kaç karta bölünmüş ve verilen hız tepe mi, ölçüm mü? Sonuncusunu atlamak pahalıya gelir. A100'ün tepe hızı TPU v4'ün 1,13 katıdır; aynı büyüklükteki sistemlerde yapılan iki eğitim testinde ise TPU v4 1,15 ve 1,67 kat hızlı çıktı.

### Sırada ne var

Aynı düzlemi Faz 13'te eğitim sistemleri için yeniden açacağız. Ondan önce, işlem, bayt ve saniyenin altında duran bir birim daha var: vat. Bir sonraki makale, bir eğitim koşusunun harcadığı elektriğin ve karbonun nasıl hesaplandığını, aynı koşunun neden dört ayrı sayıyla bildirilebildiğini soruyor.

## Kaynakça

- Pope, R., Douglas, S., Chowdhery, A., Devlin, J., Bradbury, J., Levskaya, A., Heek, J., Xiao, K., Agrawal, S. & Dean, J. (2023). *Efficiently Scaling Transformer Inference*. MLSys 2023. [Bağlantı](https://arxiv.org/abs/2211.05102)
- Dao, T., Fu, D. Y., Ermon, S., Rudra, A. & Ré, C. (2022). *FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness*. NeurIPS 2022. [Bağlantı](https://arxiv.org/abs/2205.14135)
- Williams, S., Waterman, A. & Patterson, D. (2009). *Roofline: An Insightful Visual Performance Model for Multicore Architectures*. Communications of the ACM 52(4), s. 65–76. [Bağlantı](https://doi.org/10.1145/1498765.1498785)
- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
- Burger, D. C., Goodman, J. R. & Kägi, A. (1995). *The Declining Effectiveness of Dynamic Caching for General-Purpose Microprocessors*. Wisconsin-Madison Üniversitesi, Bilgisayar Bilimleri Bölümü teknik raporu 1261. [Bağlantı](https://www.cs.utexas.edu/ftp/dburger/papers/TR_1261.pdf)
- Gholami, A., Yao, Z., Kim, S., Hooper, C., Mahoney, M. W. & Keutzer, K. (2024). *AI and Memory Wall*. IEEE Micro 44(3), s. 33–39. [Bağlantı](https://arxiv.org/abs/2403.14123)
- NVIDIA. *H100 GPU*. Ürün sayfası, üreticinin kendi sayıları. Erişim: Aralık 2026. [Bağlantı](https://www.nvidia.com/en-us/data-center/h100/)
- NVIDIA. *H200 GPU*. Ürün sayfası, üreticinin kendi sayıları. Erişim: Aralık 2026. [Bağlantı](https://www.nvidia.com/en-us/data-center/h200/)
- Gupta, D. & Mugazambi, S. (2026). *Inside the eighth-generation TPU: An architecture deep dive*. Google Cloud Blog, 22 Nisan 2026, üreticinin kendi sayıları. [Bağlantı](https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive)
- NVIDIA (2017). *NVIDIA Tesla V100 GPU Architecture*. Üretici teknik belgesi. [Bağlantı](https://images.nvidia.com/content/volta-architecture/pdf/volta-architecture-whitepaper.pdf)
- Jouppi, N. P., Young, C., Patil, N., Patterson, D. ve ark. (2017). *In-Datacenter Performance Analysis of a Tensor Processing Unit*. ISCA 2017. [Bağlantı](https://doi.org/10.1145/3079856.3080246)
- Jouppi, N., Kurian, G., Li, S., Ma, P., Nagarajan, R., Nai, L., Patil, N., Subramanian, S., Swing, A., Towles, B., Young, C., Zhou, X., Zhou, Z. & Patterson, D. (2023). *TPU v4: An Optically Reconfigurable Supercomputer for Machine Learning with Hardware Support for Embeddings*. ISCA 2023. [Bağlantı](https://doi.org/10.1145/3579371.3589350)
- Hennessy, J. L. & Patterson, D. A. (2019). *A New Golden Age for Computer Architecture*. Communications of the ACM 62(2), s. 48–60. [Bağlantı](https://doi.org/10.1145/3282307)
- Micikevicius, P., Narang, S., Alben, J., Diamos, G., Elsen, E., Garcia, D., Ginsburg, B., Houston, M., Kuchaiev, O., Venkatesh, G. & Wu, H. (2018). *Mixed Precision Training*. ICLR 2018. [Bağlantı](https://arxiv.org/abs/1710.03740)
- Rajbhandari, S., Rasley, J., Ruwase, O. & He, Y. (2020). *ZeRO: Memory Optimizations Toward Training Trillion Parameter Models*. SC 2020. [Bağlantı](https://doi.org/10.1109/SC41405.2020.00024)
- Narayanan, D., Shoeybi, M., Casper, J., LeGresley, P., Patwary, M., Korthikanti, V., Vainbrand, D., Kashinkunti, P., Bernauer, J., Catanzaro, B., Phanishayee, A. & Zaharia, M. (2021). *Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM*. SC 2021. [Bağlantı](https://doi.org/10.1145/3458817.3476209)
- Jiang, Z., Lin, H., Zhong, Y., Huang, Q., Chen, Y., Zhang, Z., Peng, Y., Li, X., Xie, C., Nong, S. ve ark. (2024). *MegaScale: Scaling Large Language Model Training to More Than 10,000 GPUs*. NSDI 2024. [Bağlantı](https://arxiv.org/abs/2402.15627)
- Coates, A., Huval, B., Wang, T., Wu, D. J., Catanzaro, B. & Ng, A. (2013). *Deep Learning with COTS HPC Systems*. ICML 2013, PMLR 28(3), s. 1337–1345. [Bağlantı](https://proceedings.mlr.press/v28/coates13.html)
- Hooker, S. (2021). *The Hardware Lottery*. Communications of the ACM 64(12), s. 58–65. [Bağlantı](https://doi.org/10.1145/3467017)
- Gu, A. & Dao, T. (2024). *Mamba: Linear-Time Sequence Modeling with Selective State Spaces*. Conference on Language Modeling (COLM) 2024. [Bağlantı](https://arxiv.org/abs/2312.00752)
