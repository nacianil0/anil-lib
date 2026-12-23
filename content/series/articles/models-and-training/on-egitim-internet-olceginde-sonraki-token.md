---
article_id: article_6938db00-d07b-4b21-82ea-31f95a10d443
title: "Ön Eğitim: İnternet Ölçeğinde Sonraki Token"
slug: on-egitim-internet-olceginde-sonraki-token
category: models-and-training
level: beginner
reading_order: 8
summary: "Kimse tek bir etiket yazmadan bir modelin internet ölçeğindeki metinden nasıl öğrendiğini gösterir: cevap anahtarının nereden geldiği, ham web verisinin nasıl eğitim metnine dönüştüğü ve bir eğitim koşusunun bedelinin nasıl hesaplandığı."
tags:
  - on-egitim
  - oz-denetimli-ogrenme
  - egitim-verisi
  - hesap-butcesi
  - tekillestirme
revised_at: "2026-12-23"
revision_note: "Model her token'dan sonra değil, milyonlarca tahminden sonra bir kez güncellenir; aynı metni yeniden okumak da öğretir; web metninin en büyük payı çöp diye değil, İngilizce sayılmadığı için atılır."
content_hash: sha256:4f5d133b746a58767deb2ec343c1c83fa891031082ab48b6d5fc32a05b41e70a
classification_version: 1
classification_batch: 1
---
## Aynı döngü, başka ölçek

Meta'nın 2024'te yayımladığı Llama 3 ailesinin en büyük modeli eğitimi boyunca yaklaşık 15,6 trilyon tahmin yaptı ve her tahminin bir doğru cevabı vardı. 2\. makalede üç evin fiyatını biz yazmıştık. Bu cevapların ise hiçbirini insan yazmadı.

Bu aşamanın adı ön eğitim (pre-training): 7\. makalede kurduğumuz mimarinin rastgele başlayan parametreleri ilk anlamlı değerlerini burada alır. Kullanılan döngü 2\. makaledekinin aynısıdır. Model tahmin eder, kayıp yanlışlığı tek bir sayıya indirir, güncelleme adımı parametreleri o sayıyı azaltacak yönde oynatır, sonra baştan. Döngünün şekli değişmez, kutuların içeriği değişir: üç evin yerini trilyonlarca token, tek çarpanın yerini yüz milyarlarca parametre, fiyat hatasının yerini sıradaki token'ın tahminindeki hata alır.

## Cevap anahtarını metin yazıyor

Her düzgün metin kendi cevap anahtarını taşır. Diziyi soldan sağa okursun; her konumda o ana kadarki parçayı girdi, hemen sıradaki token'ı doğru cevap sayarsın. 5\. makaledeki cümleyi uzatıp deneyelim: "Bugün hava çok güzel olduğu için parka gittik." Burada her kelimeyi tek token sayıyoruz. Gerçek bir tokenizer kelimeleri bölebilir; GPT-4o'nunkiyle ölçtüğümüzde "Bugün", "parka" ve "gittik" ikişer parçaya ayrılıyor (sonuncusu "gitt" ve "ik" diye), cümle noktasıyla birlikte on iki token tutuyor. Mekanizmayı görmek için basitleştirme yeterli.

| Adım | Bağlam (girdi) | Hedef |
|---|---|---|
| 1 | metin başı | Bugün |
| 2 | Bugün | hava |
| 3 | Bugün hava | çok |
| 4 | Bugün hava çok | güzel |
| 5 | Bugün hava çok güzel | olduğu |
| 6 | Bugün hava çok güzel olduğu | için |
| 7 | Bugün hava çok güzel olduğu için | parka |
| 8 | Bugün hava çok güzel olduğu için parka | gittik |

Sekiz token, sekiz hedef. Hiçbirini insan yazmadı.

![Sekiz satırlık merdiven: her satırda soldaki bağlam kutusu bir önceki satıra göre bir token uzar, sağdaki hedef kutusu dizinin sıradaki token'ıdır ve hedefler cümlenin kendisinden kesilir.](assets/oz-denetimli-hedef.svg "Şekil 1 — Tek cümleden sekiz eğitim hedefi")

Şekil 1'deki merdivende bağlam her satırda bir token uzuyor, hedef bir token kayıyor. Basamaklar ayrı ayrı çalıştırılmaz. 6\. makaledeki maske her konumun yalnız kendinden öncekileri görmesini sağladığı için model cümleyi bir kez okur ve sekiz tahmini birden çıkarır. Dizi uzadıkça kazanç büyür: 8.192 token'lık bir dizide her basamak ayrı okunsaydı 1 + 2 + … + 8.192, yani yaklaşık 33,6 milyon token işlenirdi; tek geçişte 8.192 token yeter.

Döngünün bir basamakta nasıl döndüğüne bakalım. Dördüncü satırda model "Bugün hava çok" bağlamını görür ve sözlükteki her token'a bir olasılık verir. "güzel"e yüzde 20 vermiş olsun (sayıyı örnek için uydurduk). Metinde "güzel" yazıyordu; kayıp bu paya bakılarak ölçülür, pay ne kadar küçükse kayıp o kadar büyüktür. Gradyan inişi de parametreleri aynı bağlamda "güzel"in payını artıracak yönde oynatır. Olasılıkların toplamı 1 olduğu için artış öteki token'ların payından gelir.

2\. makaledeki döngüden tek fark, doğru cevabı kimin yazdığıdır: burada kimse yazmaz, cevap metnin kendisinden kesilir. Bu yüzden buna öz-denetimli öğrenme (self-supervised learning) denir. Hiç hedefi olmayan, verideki yapıyı kendiliğinden arayan denetimsiz öğrenmeyle (unsupervised learning) karıştırma; burada hedef gayet bellidir, yalnızca onu yazan insan yoktur. Üçüncü bir öğrenme türü icat etmiyoruz: bu, 1\. makalede kurulan denetimli öğrenmenin etiket maliyeti sıfıra inmiş hâlidir. Eski kaynaklarda aynı iş "denetimsiz" diye geçebilir; OpenAI'ın 2019 tarihli GPT-2 raporu (hakemli değil) bu sözcüğü başlığında taşır.

Llama 3 raporuna göre ön eğitimin son evresinde tek adımda işlenen yığın (batch) 16 milyon token'dı; ikinin kuvvetleriyle okursak 16.777.216. Dizi uzunluğu 8.192 token olduğuna göre 16.777.216 ÷ 8.192 = 2.048 dizi eder. Her konum bir hedef olduğundan tek bir güncelleme adımında 16 milyondan fazla "sonraki token" tahmini yapılıyor, hepsinin kaybı ortalanıyor ve ortaya tek bir gradyan çıkıyor. Parametreler her tahminden sonra değil, bu ortalama çıktığında bir kez oynar. Ortalamada tek bir cümlenin rastlantısı silikleşir, çok sayıda cümlenin paylaştığı düzen kalır.

Etiketleme maliyeti sıfıra inince sınır yer değiştirir: artık kıt olan, işe yarar metin ve onu okutacak hesaptır.

## Ham cevherden derleme

Açık derlemlerde, yani eğitim için hazırlanıp yayımlanan metin koleksiyonlarında, metnin çoğu tek bir yerden gelir: Common Crawl, 2008'den beri düzenli toplanan ücretsiz ve açık bir web arşivi. Yalnız Ekim 2025 dökümü 2,61 milyar sayfa ve sıkıştırılmamış hâlde 515 TB (468 TiB) içerik taşıyor. Bu arşiv olduğu gibi kullanılamaz. T5 modelini kuran ekip, dökümden çıkarılan metnin çoğunun doğal dil bile olmadığını yazıyor: menüler, hata iletileri, yinelenen kalıplar.

Neyin atılacağına karar vermek kolay değildir, çünkü metinde "kalite"nin nesnel bir ölçüsü yoktur ve her ekip kendi kurallarını yazar. T5 ekibinin C4 adlı derlemi süslü parantez içeren her sayfayı kod diye atarken Dolma ve The Pile derlemleri kodu kasten içerir. Filtreleme hattı bir dizi sezgisel kuraldan ve eğitilmiş sınıflandırıcıdan ibarettir; "iyi veri"nin tanımı ampiriktir ve ancak deneyle sınanır.

Colin Raffel ve arkadaşlarının 2020'de yayımladığı T5 çalışması C4'ün kurallarını tek tek yazar. Başlıcaları şunlar: yalnızca nokta, ünlem, soru işareti ya da kapanış tırnağıyla biten ve en az üç kelimelik satırları tut; beş cümleden az içeren sayfaları at; "lorem ipsum" ya da süslü parantez geçen sayfaları at; kötü sözcükler listesinden bir sözcük geçen sayfaları at; İngilizce olma olasılığı 0,99'un altındaki sayfaları çıkar. Aylık yaklaşık 20 TB metinden geriye yaklaşık 750 GB kaldı: 750 ÷ 20.000 = 0,0375, yani yüzde 3,75. Dolma ekibi 2024'te başka bir reçeteyle yaklaşık 200 TB'tan 11,5 TB, yani yüzde 5,75 bıraktı.

Buradan webin yüzde 95'inin çöp olduğu sonucu çıkmaz. İki ekip de yalnız İngilizce derlem kuruyordu ve en büyük kesintiyi dil elemesi yaptı. C4'te 20 TB'ın 6,1 TB'ı dil süzgecini geçti; metnin kabaca üçte ikisi İngilizce sayılmadığı için gitti. Bu payın içinde dil tanıyıcının İngilizceye benzetemediği bozuk metin de var, iyi yazılmış Türkçe sayfalar da. Kalan 6,1 TB'ın yaklaşık yüzde 88'ini öteki kurallar attı.

Bu kuralların işe yaradığı deneyle görüldü. Aynı ekip, aynı sayıda eğitim adımıyla bir modeli süzülmüş 745 GB'lık kümede, bir başkasını yalnız dil süzgecinden geçmiş 6,1 TB'lık kümede eğitti. Sekiz kat küçük olan küme, çalışmanın bütün sınavlarında önde çıktı.

![Yukarıdan aşağıya daralan altı kutu. Common Crawl aylık dökümü: 2,61 milyar sayfa, 515 TB, Ekim 2025. Metin çıkarma: aylık yaklaşık 20 TB metin, T5'in 2019 ölçümü. Dil seçimi: C4'te yaklaşık 20 TB'tan 6,1 TB'a. Kalite filtreleri ve tekilleştirme: C4'te 6,1 TB'tan 745 GB'a. Bu iki kutunun yanında, ikisinin birlikte yaklaşık yüzde 96'yı attığı yazıyor. Ardından veri karışımı, yani hangi kaynaktan kaç kez okunacağı ve en altta eğitim token akışı geliyor.](assets/veri-hunisi.svg "Şekil 2 — Ham web verisinden eğitim token'larına")

Şekil 2'deki ölçüler farklı yıllara ait olduğu için şekil tek bir koşuyu değil, hattın tipik daralmasını anlatır. Hattın çıktısı olan açık derlemlerin boyları birbirinden çok farklıdır: C4 yaklaşık 750 GB; The Pile (hakemli olmayan ön baskı) 22 alt kümeden oluşan 886 GB'lık (825 GiB) bir karışım; Dolma 3.059 milyar token; 2024'teki ilk yayımıyla FineWeb ise 96 Common Crawl anlık görüntüsünden (döküm) süzülmüş 15 trilyon token.

Hattın göze az çarpan bir adımı tekilleştirmedir (deduplication). C4 kurulurken yinelenen üç cümlelik parçalar ayıklanmıştı. Katherine Lee ve arkadaşlarının 2022'deki çalışması buna rağmen 61 kelimelik tek bir cümlenin C4'te 60.000'den fazla kez geçtiğini buldu: 61 × 60.000 = 3.660.000 kelime, yani yüz bin kelimelik kitap ölçüsüyle yaklaşık 37 kitap dolusu aynı cümle. Model o cümleyi her gördüğünde aynı devamın payını biraz daha büyütür ve sonunda onu ezberden yazabilir. Çalışmada, tekilleştirilmemiş veriyle eğitilen modellerin hiç başlangıç metni verilmeden ürettikleri metnin yüzde 1'inden fazlası eğitim verisinden birebir kopyaydı. Tekilleştirilmiş veriyle eğitilenler ezberlenmiş metni on kat daha seyrek üretti.

Daha çok atmak da her zaman daha iyi değildir. FineWeb ekibi 96 anlık görüntünün hepsini birbiriyle karşılaştırıp küresel tekilleştirme yapınca elde 4 trilyon token kaldı, ama bu veriyle eğitilen model tekilleştirilmemiş veriyle eğitilene göre çok az iyileşti. Ekip eski bir anlık görüntüde geriye kalan yüzde 10'a baktı ve onu atılan yüzde 90'dan kötü buldu; kalanlarda reklam ve bozuk metin daha çoktu. Atılan sayfaların birer kopyası başka dökümlerde duruyordu. Ama iyi sayfalar tek kopyaya inerken yalnız bir kez geçen kötü sayfalar olduğu gibi kalmış, payları büyümüştü. Her anlık görüntüyü ayrı ayrı tekilleştirip 20 trilyon token bırakmak, modeller eşit miktarda veriyle eğitildiğinde daha iyi sonuç verdi. Temizlik hattının ayrıntısı 14\. makalenin konusu.

## Aynı veriyi kaç kez okumalı?

Derlemin büyüklüğü ile modelin eğitimde okuduğu token sayısı iki ayrı sayıdır ve sık karıştırılır.

Tom Brown ve arkadaşlarının 2020 tarihli GPT-3 çalışması ayrımı açıkça gösteriyor. Havuz, yani derlemin tamamı, beş kaynaktan oluşuyordu ve toplamı 499 milyar token'dı; eğitim bütçesi ise 300 milyar token'dı. Model havuzun tamamını bir kez bile okumadı, ama bazı kaynakları defalarca okudu. İki kaynağı karşılaştır. Bütçenin yüzde 60'ı Common Crawl'dan geldi: 180 milyar token, oysa havuzda 410 milyar vardı; devasa ve gürültülü kaynağın yarısı bile okunmadı. Bütçenin yüzde 3'ü Wikipedia'dan geldi: 9 milyar token, oysa Wikipedia havuzunda yalnızca 3 milyar token vardı; yani Wikipedia kabaca üç kez baştan sona okundu. (Bu iki çarpma bizim. Çalışmanın tablosu Wikipedia için 3,4 yazar; tablodaki yüzdeler ve milyarlar yuvarlanmış olduğundan bizim sonucumuz biraz sapıyor.)

Verinin üzerinden bir tam geçişe epok (epoch) denir. Bu ölçekte bir koşu tam sayılı epoklarla ölçülmez: aynı koşuda Wikipedia üç kez okunurken Common Crawl'ın yarısı bile okunmamıştır. Hangi kaynaktan kaç kez okunacağı, veri karışımı (data mixture) denen ve elle verilen bir tasarım kararıdır; çalışmanın kendi metni bu ağırlıkları bilerek derlem boyutuyla orantılı tutmadığını, daha kaliteli saydığı kümeleri daha sık örneklediğini yazar. Karışım, "hangi metne ne kadar güveniyoruz" sorusunun sayıya dökülmüş hâlidir.

Wikipedia'yı üç kez okutmak ne kazandırır? Tek bir güncelleme parametreleri çok az oynatır; bu yüzden model bir metinden öğrenebileceğini ilk okuyuşta bitirmez, ikincisi de öğretir. Ama her turda öğrenilecek daha az şey kalır ve modelin örüntü yerine o metnin kendisini yeniden üretmeye yaklaşma payı büyür. 2\. makaledeki aşırı öğrenme budur. Farklı metin ise yeni örüntüler getirir. GPT-3 ekibi bu ikisi arasında bilerek bir takas yaptığını yazar: küçük bir aşırı öğrenme payını, daha kaliteli metin karşılığında kabul etmişler. Kaçıncı tekrarın hâlâ işe yaradığı 14\. makalenin konusu.

## Doksan bin yıllık okuma

Bir insan bu kadar metni kaç yılda okurdu? Hesap üç varsayıma dayanıyor.

Birincisi veri: Llama 3'ün en büyük modeli eğitimde 15,6 trilyon token okudu; yuvarlak hesap için 15 trilyon alıyoruz. İkincisi token'dan kelimeye geçiş: Dolma'nın kendi tablosunda 3.059 milyar token'a 2.318 milyar kelime düşüyor, yani token başına yaklaşık 0,76 kelime. Bu oran ağırlıkla İngilizce metinden geliyor; Llama 3'ün okuduğunun ise kabaca dörtte biri kod ve başka dillerdendi. Dil oranı değiştirir: 4\. makalede ölçtüğümüz bildirge maddesi Türkçede, tokenizer'a göre İngilizcesinin 1,4 ile 1,8 katı token tutuyordu. Bu farkın yeteneklere yansıması 15\. makalenin konusu. Üçüncüsü okuma hızı: Marc Brysbaert'in 190 çalışmayı ve 18.573 katılımcıyı birleştiren 2019 tarihli meta-analizine göre yetişkinler İngilizce kurgu dışı metni sessiz okurken dakikada ortalama 238 kelime ilerliyor.

15 trilyon token, token başına 0,76 kelimeyle yaklaşık 11,4 trilyon kelime eder. Dakikada 238 kelimeyle bu yaklaşık 48 milyar dakika, yani 800 milyon saat okuma demektir. Hiç durmadan, uyumadan, günde yirmi dört saat okuyan bir insan için bu yaklaşık **doksan bin yıl** eder; günde sekiz saat okursa üç katı, yaklaşık 270 bin yıl. Varsayımları oynatmak sonucu değiştirir ama mertebesini değiştirmez: kelime/token oranını 0,65 alsak yaklaşık 78 bin, 0,80 alsak yaklaşık 96 bin yıl çıkar. Aynı zincir 2020'nin GPT-3'ü için, 300 milyar token'la, yaklaşık bin sekiz yüz yıl verir. Dört yılda elli kat.

Model bu metni insan gibi okumaz. İnsan okurken değişir, okuduğu cümleden aklında bir şey kalır. Modelde bir dizinin önceki cümleleri sonraki tahmini bağlam olarak etkiler, ama dizi bittiğinde geriye bir şey kalması için parametrelerin oynaması gerekir. Bu da seyrek olur: 15,6 trilyon tahmine karşılık parametreler yalnızca bir milyondan biraz fazla kez değişir ve her değişiklik milyonlarca tahminin ortalamasından çıkar. Dakikada 238 kelime burada büyüklüğü hissettiren bir cetvelden ibarettir.

## Bir koşunun anatomisi

Tek bir adımda bir yığın token işlenir, kayıp ortalanır, gradyan hesaplanır ve parametreler oynatılır; 2\. makaledeki mini yığın fikrinin dev hâli. Llama 3 bunu kaç kez yaptı? 15,6 trilyonu 16 milyona bölmek yetmez, çünkü yığın büyüklüğü koşu boyunca sabit değildi. 4 milyon token'la başladı, 252 milyon token işlendikten sonra 8 milyona, 2,87 trilyon token'dan sonra 16 milyona çıktı. Her evreyi kendi yığınına bölünce 63 + 358.719 + 795.625, yani yaklaşık 1,15 milyon adım çıkıyor (hesap bizim). Ekibin öğrenme oranı için önceden kurduğu plan da 1.200.000 adımlıktı.

O planın adı öğrenme oranı çizelgesidir. Adım boyu koşu boyunca sabit kalmaz, önceden yazılmış bir eğriyi izler. GPT-3'te ilk 375 milyon token boyunca oran sıfırdan tepe değerine doğrusal olarak çıkar; buna ısınma (warmup) denir. Sonra 260 milyar token boyunca kosinüs eğrisiyle tepe değerinin yüzde 10'una iner ve orada kalır; bu uzun inişin adı da kosinüs sönümüdür (cosine decay).

Isınmanın nedeni ilk adımların belirsizliğidir. Kullanılan güncelleme yöntemi her parametrenin adımını geçmiş gradyanlara bakarak ayarlar, başlangıçta ise elinde yalnızca birkaç gradyan vardır. Bu kestirim oturmadan atılan büyük bir adım koşuyu devirebilir. İnişin nedenini 2\. makalede görmüştük: adım büyük kaldıkça parametreler dibin çevresinde zıplar, küçüldükçe oturur. Düşüncenin kökeni olan Robbins ve Monro koşulu, adımın sıfıra doğru küçülmesini ama bunu çok hızlı yapmamasını ister. Ön eğitim buna harfiyen uymaz; GPT-3'ün oranı yüzde 10'da durur. İniş, koşunun planlanan uzunluğuna göre kurulur. Aynı modeli daha çok token'la eğiteceksen eğriyi de uzatman gerekir, yoksa oran koşunun ortasında tabana iner.

![Yatay eksende işlenen token, dikey eksende öğrenme oranı var. Eğri sıfırdan başlar, Isınma yazılı kısa ve düz bir çizgiyle 375 milyon token'da tepe değerine çıkar. Ardından Kosinüs sönümü yazılı uzun eğri önce yavaş, ortada hızlı, sonda yine yavaş iner ve 260 milyar token işaretinde tepe değerinin yüzde 10'u olan tabana yatarak oturur; sonra düz gider. Altta, GPT-3'ün ön eğitim çizelgesi olduğu ve yatay eksenin ölçekli olmadığı yazıyor.](assets/ogrenme-orani-cizelgesi.svg "Şekil 3 — Isınma ve kosinüs sönümü")

Şekil 3'te ısınma okunabilsin diye büyütüldü; gerçek oranda 375 milyon token'lık ısınma, 260 milyar token'lık sönümün yalnızca yaklaşık 1/700'üdür.

Bir koşu tek bir makineye de sığmaz. Llama 3, on altı bin grafik işlemcisine (GPU, kısaca kart) kadar çıkan bir kümede eğitildi. 405 milyar parametre, her biri 2 baytlık sayılarla 810 GB tutar (çarpma bizim); bir kartın belleği ise 80 GB'tır. Gradyanlar ve ara değerler de bellek istediği için modelin tek bir kopyası 128 karta yayıldı. Buna model paralelliği (model parallelism) denir: ağırlık matrisleri ve katmanlar kartlara bölünür. 16.384 kart böyle 128 kopyayı yan yana çalıştırdı. Bu da veri paralelliğidir (data parallelism): her kopya aynı ağırlıklarla yığının başka bir parçası üzerinde gradyan hesaplar, sonra gradyanlar toplanır. Böylece iş veri, ağırlık matrisleri ve katmanlar olmak üzere üç eksende bölünmüş olur. Çok uzun dizilerle eğitirken dördüncü bir eksen daha devreye girdi: dizinin kendisi. Bölüşmenin nasıl kurulduğu 107\. makalenin konusu.

Kartların tepe hızının ancak yüzde 38 ile 43'ü fiilen kullanılabildi. Bunun tamamı bölüşmenin bedeli değil: kart sayısı 8.192'den 16.384'e çıkınca oran yalnızca 43'ten 41'e indi. Kaybın bir bölümü kartlar arası iletişimden, bir bölümü kartın kendi içinde boş geçen zamandan gelir; ayrıntısı 106\. makalede.

### İleri okuma notu: optimizatörün adı

Gradyanı alıp parametrenin ne kadar oynayacağına karar veren yönteme optimizatör denir. En yaygını Adam'dır: her parametre için geçmiş gradyanların ve onların karelerinin ortalamasını tutar, adımı bunlara göre ölçekler. Fikir yine 2\. makaledeki gradyan inişidir, adım boyunu geçmişe bakarak ayarlayan bir sürümü.

Büyük modellerde genellikle onun AdamW adlı sürümü kullanılır. Fark, ağırlıkların şişmesini önleme biçimindedir. 2\. makalede şişen katsayıları kayba eklenen küçük bir cezayla frenlemiştik. Ağırlık sönümü (weight decay) aynı işi, her adımda ağırlığı doğrudan biraz küçülterek yapar. İki yol eşdeğer sanılıyordu; Ilya Loshchilov ve Frank Hutter bunun sıradan gradyan inişinde doğru, Adam gibi uyarlamalı optimizatörlerde yanlış olduğunu gösterdi. Çünkü Adam kayba eklenen cezanın gradyanını da geçmişe göre ölçekler ve her ağırlık farklı güçte frenlenir. AdamW sönümü gradyan adımından ayırır.

## Faturayı kaba hesapla

Bir koşunun bedeli, yaptığı işlem sayısıyla ölçülür; ayrılan işlem miktarına hesap bütçesi (compute budget) denir. Birimi FLOP: ondalıklı iki sayının bir kez toplanması ya da çarpılması.

Modelin girdiden çıktıya bir kez çalıştırılmasına ileri geçiş, 3\. makaledeki geriye yayılımın kaybı geriye taşıyıp her ağırlığın payını hesaplamasına geri geçiş diyelim. İleri geçişte her parametre, her token için yaklaşık iki işlem yapar: girdiyle bir çarpma, sonucu toplama katmak için bir toplama. Geri geçişte iki ayrı türev hesaplanır, biri parametrelere biri ara değerlere göre, ve her biri kabaca ileri geçiş kadar iş tutar; yani geri geçiş ileri geçişin iki katıdır. Toplam: parametre başına, token başına altı işlem, ileri geçişin üç katı.

Sembolle, N parametre sayısı ve D token sayısı olmak üzere toplam hesap ≈ 6 × N × D. GPT-3 için 6 × 1,746×10¹¹ × 3×10¹¹ = 3,14×10²³ FLOP (175 milyar, çalışmanın kendi hesabında kullandığı 174,6 milyarın yuvarlanmış hâlidir); çalışmanın tablosunda yazan değer de 3,14×10²³. Llama 3 için 6 × 4,05×10¹¹ × 1,56×10¹³ = 6 × 6,318×10²⁴ = 3,79×10²⁵; raporun verdiği değer 3,8×10²⁵.

Bu kaba bir kestirimdir. Yalnız parametrelerle yapılan işlemleri sayar, dikkat skorlarının hesabını dışarıda bırakır; GPT-3 ekibi bu payın toplamın yüzde onundan az tuttuğunu söyler. Yayımlanan FLOP değerleriyle yüzde on mertebesinde sapmalar bu yüzden olağandır. Diziler çok uzarsa ya da yer açmak için atılan ara değerler yeniden hesaplanırsa fark büyür.

| Model | Yıl | Parametre | Eğitim token'ı | Toplam hesap (FLOP) |
|---|---|---|---|---|
| GPT-3 | 2020 | 175 milyar | 300 milyar | 3,14×10²³ |
| Llama 3 405B | 2024 | 405 milyar | 15,6 trilyon | 3,8×10²⁵ |

İki koşu arasındaki oran 3,8×10²⁵ ÷ 3,14×10²³ = 121. Dört yılda tek bir eğitim koşusunun hesabı 121 katına çıkmış. Parametre sayısı yaklaşık 2,3 katına, okunan token 52 katına çıktı; artışın asıl kaynağı token.

FLOP sayısı tek başına süreyi ya da elektriği vermez; kartın gerçekte saniyede kaç işlem yaptığını ve ne kadar güç çektiğini de bilmek gerekir. David Patterson ve arkadaşları (hakemli olmayan ön baskı) bu iki ölçümden yola çıkarak GPT-3'ün eğitimi için 1.287 MWh elektrik ve 552,1 ton karbondioksit eşdeğeri hesapladı. Bu bir tahmindir. Çalışma onu 10.000 çipin 14,8 gün çalışması diye ifade eder, ama çip sayısı bir varsayımdır ve gün sayısı toplam işlem ona bölünerek bulunmuştur; koşunun kaydı değildir.

"GPT-3, 45 TB veriyle eğitildi" cümlesine sık rastlarsın. 45 TB, yalnız Common Crawl payının filtrelemeden **önceki** sıkıştırılmış düz metnidir. Filtrelemeden sonra 570 GB, yani yukarıdaki 410 milyar token'lık pay kaldı ve model bunun yarısını bile okumadı. Doğru cümle şu: model toplam 300 milyar token işledi ve interneti okumadı.

## Eğitim bozulur

Llama 3 raporu 54 günlük bir kesitte 466 iş kesintisi bildiriyor; bunların 47'si planlıydı, kalan 419'u beklenmedik. Gradyanlar toplanana kadar bütün kartlar birbirini beklediği için tek bir kartın arızası işin tamamını yeniden başlatmayı gerektirebilir. Beklenmedik kesintilerin yaklaşık yüzde 78'i donanım kaynaklıdır ya da donanım kaynaklı olduğundan şüphelenilir. Kök neden tablosunun tepesinde 148 arızalı grafik işlemcisi (yüzde 35; raporun tablosu bu satıra 30,1 yazar, oysa 148 ÷ 419 = 0,353) ve 72 bellek arızası (yüzde 17) duruyor. Listede 54 yazılım hatası (yüzde 13) ve 35 ağ sorunu (yüzde 8) gibi donanım dışı kalemler de var. Aynı ekip buna rağmen bu dönemde yalnızca üç kez elle müdahale gerektiğini ve etkin eğitim süresinin yüzde 90'ın üzerinde kaldığını yazıyor.

Koşunun baştan başlamamasını sağlayan şey kontrol noktasıdır (checkpoint): ağırlıkların ve optimizatör durumunun belirli aralıklarla diske yazılan kopyası. Optimizatörün tuttuğu gradyan ortalamaları kaybolursa ağırlıklar sağlam kalsa bile koşu aynı yerden sürmez. Meta'nın 2022'de yayımladığı, GPT-3 boyundaki OPT-175B modelinin raporu ve ekibin eğitim boyunca tuttuğu günlük bunun ne işe yaradığını gösteriyor. Rapora göre kayıp ıraksadığında, yani düşmek yerine büyümeye başladığında, ekip öğrenme oranını düşürüp daha eski bir kontrol noktasından yeniden başlatmış. Donanım tarafı ayrı bir kalem: arızalar yüzünden iki ay içinde en az 35 kez elle yeniden başlatma yapılmış ve yüzden fazla makine devre dışı bırakılmış. Günlüğün en sert kaydı ise 21 Aralık 2021'e ait: bulut sağlayıcının destek ekibi kümenin tamamını yanlışlıkla silmiş.

Bazı hatalar ise koşuyu durdurmaz, sonradan fark edilir. GPT-3 ekibi, modeli sınayacağı soruları eğitim metninden ayıklayan süzgeçte bir hata buldu; model o soruların bir bölümünü eğitimde görmüş olabilirdi. 2\. makaledeki test kümesi görülmemiş kalmalıydı, ama baştan eğitmek çok pahalıydı. Ekip modeli olduğu gibi bıraktı ve kalan örtüşmenin puanları ne kadar etkilediğini ayrıca inceledi.

Bu bölümdeki arıza ve yeniden başlatma sayıları şirketlerin kendi teknik raporlarından ve günlüklerinden geliyor; Llama 3 raporu da içinde, hiçbiri hakemli yayın değil.

## Elde edilen şey bir metin tamamlayıcı

Koşunun sonunda kalan şeyin adı temel modeldir (base model). Yaptığı iş, verilen bağlamdan sonra gelebilecek her token'a bir olasılık vermektir; metin bu olasılıklardan çekilerek uzar. Bu kadar dar bir hedef yine de çok şey öğretti. Kimse modele "çay" ile "kahve"nin benzer kelimeler olduğunu söylemedi. Ama benzer bağlamlarda geçen kelimelere benzer temsil vermek kaybı düşürmenin en ucuz yoluydu ve 4\. makaledeki dağılımsal hipotez böylece parametrelere yazıldı. "Türkiye'nin başkenti" sözünün ardından "Ankara"ya yüksek olasılık vermek de kaybı düşürür; olgular aynı yoldan girer.

Hedefin sınırı da buradadır. Eğitim, metinde hangi token'ın geldiğini gösterir; onun doğru, güvenli ya da istenen devam olup olmadığını göstermez. Webde sık yinelenen yanlış bir bilgiyi sürdürmek de kaybı düşürür. "Soruyu cevapla", "talimatı yerine getir", "kibar ol" gibi davranışlar bu yüzden kendiliğinden gelmez. GPT-1'in özeti (2018, hakemli olmayan rapor) bunu zaten iki aşamalı bir yapı olarak kurmuştu: önce üretici ön eğitim, sonra göreve özgü ikinci bir aşama. O ikinci yarı 11–13. makalelerin konusu.

Model eğitim verisini bir veritabanı gibi saklamaz; sakladığı şey parametrelerdir. Ama "hiçbir şey ezberlemez" iddiası da yanlış: Nicholas Carlini ve arkadaşlarının 2023 tarihli hakemli çalışması, 6 milyar parametreli GPT-J modelinin eğitim derlemi The Pile'ın en az yüzde 1'ini birebir üretebilecek biçimde ezberlediğini ölçtü. İkisi birden doğrudur; bu gerilim 18. ve 72. makalelerin konusu.

Ön eğitim bittiğinde elinde iki şey kalıyor: bir kayıp değeri ve bir fatura. Fatura 6 × N × D ile büyüdüğü için aynı parayı iki farklı şekilde harcayabilirsin: ya daha büyük bir model eğitirsin ya da aynı modele daha çok token okutursun.

## Kaynakça

- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
- Radford, A., Wu, J., Child, R., Luan, D., Amodei, D. & Sutskever, I. (2019). *Language Models are Unsupervised Multitask Learners*. OpenAI teknik raporu (hakemli değildir). [Bağlantı](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
- Common Crawl. *Overview*. commoncrawl.org (kurumsal birincil kayıt). [Bağlantı](https://commoncrawl.org/overview)
- Common Crawl (2025). *October 2025 Crawl Archive Now Available*. commoncrawl.org blog (kurumsal birincil kayıt). [Bağlantı](https://commoncrawl.org/blog/october-2025-crawl-archive-now-available)
- Raffel, C., Shazeer, N., Roberts, A., Lee, K., Narang, S., Matena, M., Zhou, Y., Li, W. & Liu, P. J. (2020). *Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer*. Journal of Machine Learning Research, 21(140), 1–67. [Bağlantı](https://www.jmlr.org/papers/v21/20-074.html)
- Soldaini, L. ve ark. (2024). *Dolma: an Open Corpus of Three Trillion Tokens for Language Model Pretraining Research*. ACL 2024. [Bağlantı](https://arxiv.org/abs/2402.00159)
- Gao, L. ve ark. (2020). *The Pile: An 800GB Dataset of Diverse Text for Language Modeling*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2101.00027)
- Penedo, G., Kydlíček, H., Ben Allal, L., Lozhkov, A., Mitchell, M., Raffel, C., Von Werra, L. & Wolf, T. (2024). *The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale*. NeurIPS 2024, Datasets and Benchmarks Track. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2024/hash/370df50ccfdf8bde18f8f9c2d9151bda-Abstract-Datasets_and_Benchmarks_Track.html)
- Lee, K., Ippolito, D., Nystrom, A., Zhang, C., Eck, D., Callison-Burch, C. & Carlini, N. (2022). *Deduplicating Training Data Makes Language Models Better*. ACL 2022, s. 8424–8445. [Bağlantı](https://aclanthology.org/2022.acl-long.577/)
- Brown, T. B. ve ark. (2020). *Language Models are Few-Shot Learners*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html)
- Brysbaert, M. (2019). *How many words do we read per minute? A review and meta-analysis of reading rate*. Journal of Memory and Language, 109, 104047. [Bağlantı](https://doi.org/10.1016/j.jml.2019.104047)
- Loshchilov, I. & Hutter, F. (2019). *Decoupled Weight Decay Regularization*. ICLR 2019. [Bağlantı](https://openreview.net/forum?id=Bkg6RiCqY7)
- Patterson, D., Gonzalez, J., Le, Q., Liang, C., Munguia, L.-M., Rothchild, D., So, D., Texier, M. & Dean, J. (2021). *Carbon Emissions and Large Neural Network Training*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2104.10350)
- Zhang, S. ve ark. (2022). *OPT: Open Pre-trained Transformer Language Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2205.01068)
- Meta AI (2022). *OPT-175B Chronicles (eğitim günlüğü)*. metaseq deposu (hakemlenmemiş birincil kayıt). [Bağlantı](https://github.com/facebookresearch/metaseq/tree/main/projects/OPT/chronicles)
- Radford, A., Narasimhan, K., Salimans, T. & Sutskever, I. (2018). *Improving Language Understanding by Generative Pre-Training*. OpenAI teknik raporu (hakemli değildir). [Bağlantı](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)
- Carlini, N., Ippolito, D., Jagielski, M., Lee, K., Tramèr, F. & Zhang, C. (2023). *Quantifying Memorization Across Neural Language Models*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=TatRHT_1cK)
