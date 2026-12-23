---
article_id: article_a22c61d9-5173-4fba-9d99-5cb178d0129e
title: "Verimli Mimariler: Uzman Karışımları (MoE)"
slug: verimli-mimariler-uzman-karisimlari-moe
category: multimodal-and-future
level: intermediate
reading_order: 85
summary: "Bir dil modeli, parametrelerinin çoğunu her token'da boşta bırakarak nasıl iyi iş görür? Her token'ı birkaç uzmana gönderen uzmanlar karışımının nasıl kurulduğunu ve eğitildiğini, hesapta kazanılanın nerede geri ödendiğini gösterir."
tags:
  - uzmanlar-karisimi
  - kosullu-hesaplama
  - yonlendirme
  - yuk-dengeleme
  - olcek-yasalari
content_hash: sha256:e3b3e90beb3b430bdf379f82f868ca349fc61644a90b82fb2c7ce9a0460914eb
classification_version: 1
classification_batch: 20
revised_at: "2026-12-24"
revision_note: "Üç yanlış düzeldi: tek kartta kazandırmadığı doğru değil, yirmi kat tasarruf ölçüm değil öngörü, yığın büyüyünce de hesap kazancı sürüyor."
---
## 20'de bırakılan borç

DeepSeek-V3 (2024) 671 milyar parametre taşıyor, ama tek bir token'ı işlerken bunların yalnız 37 milyarını çalıştırıyor. 20\. makalede bu modelin eğitim maliyetini küçük sayıyla hesaplamış, büyük sayının ne işe yaradığını açık bırakmıştık.

9\. makaledeki hesapta bir token'ın eğitim maliyeti parametre sayısıyla doğru orantılıydı. Bu orantı, her parametrenin her token için çalıştığı modellerde geçerlidir. DeepSeek-V3 öyle çalışmayan bir mimariyle kurulu: **uzmanlar karışımı** (mixture of experts, MoE).

## Parametre ile hesabı ayırmak

Yoğun bir Transformer'da her token aynı dikkat matrisleriyle ve aynı ileri beslemeli ağırlıklarla çarpılır; hiçbiri atlanmaz. Dolayısıyla parametre sayısını iki katına çıkarmak, token başına hesabı da iki katına çıkarır. Tek istisnayı 4\. makalede gördün: embedding tablosunda token yalnız kendi satırını okur, tabloya yeni satırlar eklemek bu okumayı uzatmaz. Uzmanlar karışımı aynı ayrımı ileri beslemeli katmana taşır.

O katman buna iki nedenle uygun. Birincisi, parametrelerin çoğu orada. 7\. makalede blok içindeki parametreleri saymıştık: dikkat alt-katmanı dört kare matris, ileri beslemeli alt-katman iki dikdörtgen matris, oran tam olarak iki. Yani bloğun parametrelerinin üçte ikisi ileri beslemeli katmandadır. İkincisi, bu katman her token'a ayrı ayrı uygulanır, komşulara bakmaz. Bir token'ı başka bir ağa göndermek, ötekilerin o katmandaki hesabını bozmaz.

Bölmenin neden işe yarayabileceğini de 18\. makaledeki okuma açıklar. Orada bu katmanı bir bellek gibi okumuştuk: satırları belli örüntülere tepki veriyordu. Bir token bu örüntülerin yalnız bir kısmına uyar, ama katman her token için hepsini hesaplar. Belleği parçalara ayırıp token'ı yalnız ona uyan parçalara gönderirsen, saklanan örüntüler çoğalırken token başına iş küçük kalır. Bunun iki koşulu var: token doğru parçaya gitmeli, her parça da kendi örüntülerini öğrenecek kadar token görmüş olmalı.

Kurulum şöyle: tek bir ileri beslemeli katmanın yerine, aynı biçimde ama her biri kendi ağırlıklarını öğrenen `E` ayrı ağ konur; bunlara **uzman** denir. Yanlarına küçük bir **kapı ağı** (gating network) eklenir. Kapı ağı her token için uzmanlara birer puan verir, en yüksek puanlı `k` tanesi çalıştırılır. Dört uzmanın ham puanları 2,0, 1,0, 0,1 ve −1,0 olsun. Softmax bunları 0,64, 0,23, 0,10 ve 0,03'e çevirir. `k` = 2 ise ilk iki uzman çalışır, ağırlıkları da toplamı 1 olacak biçimde 0,73 ve 0,27'ye ölçeklenir. Katmanın çıktısı, bu iki uzmanın çıktılarının 0,73 ve 0,27 ile tartılmış toplamıdır.

Girdiye bakıp ağın yalnız bir bölümünü çalıştırmaya **koşullu hesaplama** (conditional computation) denir. Uzmanlar karışımının 1991'deki ilk hâlinde bu yoktu: kapı ağı sonuçları tartıyor, ama bütün uzmanlar her girdide çalışıyor, hesap azalmıyordu. Noam Shazeer ve arkadaşları 2017'de yüksek puanlı birkaç uzman dışındakileri hiç çalıştırmadı ve bu seçimi her token için ayrı yaptı. Böyle modellere **seyrek**, her token'ın bütün parametreleri kullandığı modellere **yoğun** denir; 42\. makaledeki seyrek aramayla ilgisi yok.

Mistral 7B yoğun, 7,2 milyar parametreli bir model. Aynı boyutlarla kurulan Mixtral'da ileri beslemeli katmanın yerinde, her biri eski katman kadar geniş sekiz uzman var ve her token ikisine gidiyor. O katmanın parametresi sekiz katına, token başına hesabı iki katına çıkıyor. Dikkat katmanları ise çoğalmıyor, bu yüzden modelin bütününde oranlar daha küçük. Yayımlanan boyutlardan saydığımızda toplam 46,7 milyar (6,5 kat), token başına çalışan 12,9 milyar (1,8 kat) çıkıyor. Modelin adındaki 8x7B bu nedenle 56 milyar etmez.

Hesabı hiç artırmamak da mümkün: uzmanları küçültüp seçilenlerin toplam genişliğini eski katmana eşitlersin. DeepSeek-V3 böyle kurulu. Bir katmanında 256 uzman ve her token'ın uğradığı bir ortak uzman var; token başına ortak uzmanla birlikte dokuz uzman çalışıyor. Dokuzunun genişliği, modelin yoğun katmanlarının genişliğine eşit. Katman 257 ÷ 9 ≈ 29 kat parametre taşıyor, token başına aynı işi yapıyor.

![İki sütunlu tablo: yoğun katman ve uzmanlar karışımı. Token başına çalışan parametre: toplamın tamamı; yalnızca seçilen k uzman. Toplam parametre: katmanın kendi boyu; uzman sayısıyla çarpılır. Token başına hesap: parametreyle orantılı; yalnızca seçilenlere göre. Bellekte tutulan: çalışanla aynı; toplamın tamamı. Cihazlar arası iletişim: model bölünürse var; uzmanlar dağıtılırsa hepsi-hepsiye. Altta iki model. Mixtral: 8 uzmandan 2'si çalışıyor, 47 milyar toplam, 13 milyar çalışan. DeepSeek-V3: 257 uzmandan 9'u çalışıyor, 671 milyar toplam, 37 milyar çalışan. En altta: sekiz uzmandan ikisini seçince katmanın parametresi sekiz, hesabı iki kat büyür; dikkat çoğalmadığı için Mixtral'ın bütününde oranlar 6,5 ve 1,8 kat.](assets/yogun-katman-ile-uzman-karisimi.svg "Şekil 1 — Yoğun katman ile uzmanlar karışımı: neyin çarpıldığı, neyin sabit kaldığı")

Şekil 1'de iki büyüklük iki ayrı sayıyı izliyor: hesap seçilen uzman sayısıyla, bellek toplam uzman sayısıyla büyüyor. Uzmanlar karışımı ucuz bir büyütme yöntemi değil; **hangi maliyetin büyüyeceğini seçme** yöntemi.

## Yönlendirme bir eğitim problemidir

"En yüksek puanlı ikiyi seç" adımından türev geçmez: puanı azıcık oynatmak çoğu zaman seçimi değiştirmez. Kapı ağı yine de modelin geri kalanıyla birlikte öğrenir, çünkü çıktı kapı ağırlıklarıyla çarpılıyor. Örnekteki birinci uzman bu token'da işe yaradıysa, onun 0,73'ünü büyütmek kaybı düşürür ve gradyan bu çarpımdan kapı ağına ulaşır. Seçilmeyen iki uzman ise çıktıya hiç girmez; ağırlıkları bu token'dan gradyan almaz.

Bu düzen kendi hâline bırakılırsa dengesizliği besler. Kapı birkaç uzmanı biraz daha sık seçer, o uzmanlar daha çok eğitilir, daha iyi olurlar, daha çok seçilirler (Şekil 2). Sonuç, parametrelerin çoğunun ölü kalması: bellekte yer tutarlar ama bir şey öğrenmezler.

Yükü dağıtmanın iki yaygın yolu var. İlki, eğitim kaybına bir **yük dengeleme kaybı** (load balancing loss) ekler. Her uzmanın aldığı token payı, kapının ona verdiği ortalama ağırlıkla çarpılır; çarpımlar toplanıp uzman sayısıyla çarpılır. Sekiz uzman eşit yük alırsa sonuç 1, bütün token'lar tam ağırlıkla tek uzmana giderse 8 çıkar. Bedeli, modelin bir yandan iyi tahmine, bir yandan eşit dağıtıma çekilmesidir. DeepSeek-V3 bu cezayı çok küçük tutar ve ikinci yola yaslanır: her eğitim adımından sonra kalabalık uzmanın puanından küçük bir miktar düşer, boş kalanınkine ekler. Bu düzeltme yalnız seçimde kullanılır, çıktının ağırlıklarına girmez; bu yüzden tahmin hedefiyle daha az çatışır.

Dağılım yine de her yığında tam eşit çıkmaz ve bu, donanım için ayrı bir sorundur. Kart, hesaba başlamadan her uzmana kaç token'lık yer ayıracağını bilmek ister; hangi token'ın nereye gideceği ise ancak hesap sırasında belli olur. Bu yüzden uzman başına bir sınır konur, adı **kapasite**. Yığında 1.024 token ve 8 uzman olsun, her token tek uzman seçsin. Uzman başına ortalama 128 token düşer; yüzde 25 pay bırakıp 160 yer ayırırsın. Bir uzmana 400 token yönelirse 240'ı **düşen token** olur: o katmanda işlenmez, vektörü artık bağlantıyla olduğu gibi bir sonraki katmana geçer. Payı genişletirsen düşen token azalır, boş yerler için yapılan hesap artar. Trevor Gale ve arkadaşları sınırı gereksiz kılan blok-seyrek çekirdekler yazdı; çekirdek (kernel) burada karta gönderilen tek bir hesap programı. Bu programlar her uzmana farklı sayıda token düştüğünde de hızlı çalıştığı için ne token düşüyor ne boş yere hesap yapılıyor.

Yanqi Zhou ve arkadaşları ise problemi baştan kurdu: token'lar uzman seçeceğine, **uzmanlar token seçsin**. Her uzman kendi kapasitesi kadar en yüksek puanlı token'ı alır, yük de kendiliğinden eşitlenir. Bedel başka yerde çıkar. Uzman, seçimini yapmak için metnin bütün token'larına bakar; metni sırayla yazan bir modelde sonraki token'lar henüz yoktur. Ayrıca bazı token'ları hiçbir uzman seçmeyebilir. DeepSeek-V3 ve 2026'daki ardılı V4 bu yolu kullanmıyor.

![Üstte yönlendirme akışı: token vektörü kapı ağına girer. Dört uzmandan ikisi çalışır, ağırlıkları 0,73 ve 0,27; ikisi boşta. Çıktı, uzman 1'in çıktısının 0,73 katı ile uzman 2'nin çıktısının 0,27 katının toplamı. Ortada dengesizlik döngüsü: birkaç uzman sürekli seçilir, daha çok eğitilir, daha iyi olur, daha çok seçilir; kalan uzmanlar ölü kalır. Altta üç önlem ve bedeli. Yük dengeleme kaybı: ek terim, asıl hedefle yarışır. Kapasite sınırı: aşan token katmanı atlar, bedel düşen token'dır. Atamayı tersine çevirmek: denge garanti; bedeli, sonraki token'lara bakması ve bazı token'ları hiçbir uzmanın seçmemesi.](assets/yonlendirme-ve-yuk-dengesi.svg "Şekil 2 — Yönlendirme, dengesizlik ve üç önlemin bedeli")

Dengeden ayrı bir sorun daha var: seyrek modeller eğitimde yoğunlardan kolay ıraksıyor. Kapı ağının, öbür adıyla yönlendiricinin (router), ham puanları büyüdükçe düşük hassasiyetli sayılarda daha kaba yuvarlanır ve softmax bu hatayı büyütür. Puanların büyüklüğünü cezalandıran ek bir terim eğitimi belirgin biçimde kararlı kılıyor.

GShard adlı 600 milyar parametreli çeviri modeli 2.048 hızlandırıcıda dört günde eğitildi. Aynı ekibin 2,3 milyar parametreli en iyi yoğun modeli aynı donanımda altı hafta sürmüş ve daha kötü çevirmişti. Token başına tek uzman seçen 64 uzmanlı Switch, token başına aynı işlemi yapan yoğun modelin başarısına yedide bir sürede ulaştı.

1,2 trilyon parametreli GLaM ise GPT-3'ten yaklaşık yedi kat büyük, ama token başına 97 milyar parametre çalıştırıyor. Çıkarımda **yarı** işlem harcıyor, 29 dil görevinin ortalamasında daha iyi sonuç veriyor ve eğitimi, 8\. makalede gördüğün 1.287 MWh'nin yaklaşık **üçte biriyle** bitti. Yarı işlem doğrudan mimariden gelir. Üçte bir enerji ise yalnız mimarinin kazancı sayılmaz: çalışan parametre 1,8 kat az, geri kalan fark yeni kuşak çiplerden ve daha iyi yazılımdan geliyor.

## Ölçek yasası değişiyor mu? İki taraf

Model büyüdükçe bu kazanç büyür mü, küçülür mü? Cevap, bir uzmanın kendi boyuna göre kaç token gördüğüne bağlı. Sekiz uzmandan ikisi seçiliyorsa bir uzman, token'ların ortalama dörtte birini görür. Token sayısı sabitken uzman eklersen her birinin payı daha da küçülür ve eklenen parametre öğrenecek örnek bulamaz. Uzman sayısını değiştirmeyip modeli büyütmek de aynı yere çıkar: uzmanların payı değişmez ama boyu büyür, parametre başına düşen token azalır.

Shazeer ve arkadaşlarının 2017'deki tablosu ilk durumu, uzman eklemeyi gösteriyor. Modelleri Transformer değil, metni sırayla işleyen daha eski bir türden (LSTM); çalışan parametreyi hemen hemen sabit tutup uzman ekliyorlar. Toplamı 17 milyardan 69 milyara çıkarmak, 10 milyar kelimeyle eğitildiğinde hiç işe yaramadı: perplexity 38,2'de kaldı. 100 milyar kelimeyle eğitildiğinde 29,7'den 28,9'a indi. 138 milyara çıkmak iki durumda da tahmini kötüleştirdi.

İki büyük çalışma, iki ayrı soru sorduğu için zıt görünen sonuçlar bildirdi (Şekil 3). Aidan Clark ve arkadaşlarının 2022'deki sorusu şuydu: çalışan boyu aynı olan ve aynı süre eğitilen iki modelden hangisi iyi? Bütün modellerine 130 milyar token gösterdiler. Seyrek modeller denenen her boyutta daha iyi çıktı, ama kazanç model büyüdükçe azaldı. Eğriyi uzattıklarında kazanç, en iyi yönlendirme tekniğinde 937 milyar, öbür ikisinde 85 ve 83 milyar çalışan parametrede sıfıra iniyor. Bunlar öngörü; yasanın uydurulduğu en büyük taban 1,3 milyar parametreliydi. 937 milyarlık bir modelde 130 milyar token, parametre başına 0,14 token eder, yani 9\. makaledeki 20'nin yaklaşık 140'ta biri. Yazarlar da token arttıkça bu sınırın yükseleceğini yazıyor. DeepSeek-V3'ün gördüğü 14,8 trilyon token, çalışan parametre başına 400 ediyor.

Jan Ludziejewski, Jakub Krajewski ve arkadaşları 2024'te başka bir soru sordu: aynı işlem bütçesini model boyuna ve token'a istediğin gibi dağıtabilsen hangisi iyi? Seyrek model bu serbestlikten yararlanır; çalışan boyunu küçük tutup artan işlemi daha çok token'a harcar, uzmanlar da aradıkları örnekleri bulur. Ekip uzman boyunu da serbest bıraktı ve **tanecik** (granularity) adlı bir ölçü tanımladı. Tanecik 4 demek, her uzmanı dörtte bire küçültüp dört kat çok uzman seçmek demek: 8 uzmandan 1'i yerine 32 uzmandan 4'ü. Hesap aynı kalır, bir token'ın gidebileceği farklı birleşim sayısı 8'den 35.960'a çıkar.

Uydurdukları yasaya göre seyrek model bu koşullarda her işlem bütçesinde öne geçiyor; 10²⁰ işlemde, yani GPT-3'ün eğitim bütçesinin yaklaşık üç binde birinde, tasarruf yirmi kat. Bunların ikisi de ölçüm değil, öngörü: deneyler 10²⁰ işlemin altındaydı, hesaba da yalnız işlem girdi, bellek ve iletişim girmedi.

![İki ölçek çalışmasını karşılaştıran tablo. Ne sabit tutuldu: birincide eğitim süresi (130 milyar token) ve uzman boyu; ikincide işlem bütçesi ve toplam uzman parametresinin çalışana oranı (64). Ne değiştirildi: birincide model boyu ve uzman sayısı; ikincide model boyu, eğitim token'ı ve tanecik. Kurulan ölçü: birincide etkin parametre sayısı; ikincide üç değişkenli hesap-optimal yapılandırma. Sonuç: birincide kazanç boyla azalıyor, 937, 85 ve 83 milyar çalışan parametrede bitmesi öngörülüyor; ikincide eğitim uzayabildiğinde kazanç sürüyor, 10 üzeri 20 işlemde 20 kat tasarruf öngörülüyor. Altta: biri eğitim uzunluğunu sabitliyor, öteki serbest bırakıyor.](assets/olcek-iddiasinin-iki-tarafi.svg "Şekil 3 — Aynı mimari, iki ölçek yasası: neyin sabit tutulduğu")

Bir ölçek yasası tek bir modelin değil, bir **model ailesinin** iddiasıdır ve aileyi tanımlayan şey neyin sabit tutulduğudur. 9\. makalede Kaplan ile Chinchilla'nın reçeteleri de deneylerin kuruluşu farklı olduğu için ayrılmıştı. Ölçek yasası okurken sorulacak ilk soru "hangi eğri" değil, "hangi aile".

Clark ve arkadaşları yararlı bir ölçü de bıraktı: **etkin parametre sayısı** (effective parameter count). Seyrek modeli sınarsın, aynı başarıyı veren yoğun modelin boyunu bulursun; o boy, seyrek modelin etkin parametre sayısıdır. 110 milyon çalışan parametreli, 32 uzmanlı modelleri bir sınavda 370 milyonluk, başka birinde 284 milyonluk yoğun modele denk çıktı.

Böylece bir seyrek modelde "kaç parametre" sorusunun üç cevabı olur. Toplam parametre ne kadar bellek gerektiğini, çalışan parametre token başına ne kadar iş yapılacağını söyler. DeepSeek-V3 için bunlar 671 ve 37 milyar. Etkin parametre sayısı ise modelin üzerinde yazmaz; ölçülür ve sınava göre değişir. "671 milyar parametreli" sözü, hangisinin kastedildiği söylenmeden modelin ne kadar iyi olduğunu da ne kadar pahalı çalıştığını da göstermez.

## Bedel bellekte ve iletişimde ödenir

Niklas Muennighoff ve arkadaşları, OLMoE adlı seyrek modellerini kurarken çalışan boyu aynı olan iki modeli yan yana eğitti. Seyrek olan, yoğunun başarısına üçte bir token'la, yani üçte bir işlemle ulaştı. Süre ise ancak yarıya indi: fazladan parametrenin bellek yükü yüzünden seyrek model kart başına saniyede 23.600 token işliyordu, yoğun model 37.500. Yavaşlama 1,6 kat, 3 ÷ 1,6 ≈ 1,9. Uzmanlar karışımı maliyeti yok etmiyor, bir kısmını 27\. makalede hesabını kurduğumuz bellek ve taşıma yüküne **taşıyor**.

Bellek yükünün nedeni basit: hangi token'ın hangi uzmana gideceği önceden bilinmediği için **bütün** uzmanların hazır olması gerekir. 16 bitlik ağırlıklarla Mixtral yaklaşık 93 GB, DeepSeek-V3 yaklaşık 1,3 TB yer tutar. Uzmanların bir kısmı kart yerine bilgisayarın ana belleğinde bekletilebilir; bedeli hızdır.

Model tek karta sığmadığında uzmanlar kartlara dağıtılır. O zaman her uzmanlar karışımı katmanında her kart ötekilerin hepsine token gönderir ve sonuçları geri toplar. Bu, her katmanda bir **hepsi-hepsiye iletişim** (all-to-all communication) demektir. Yoğun model de bölününce iletişim öder, ama bu deseni gerektirmez.

En az fark edilen bedel yığınlamayla ilgili. Seyreklik **token başınadır, yığın başına değil**. Yığın büyüdükçe farklı token'lar farklı uzmanlara gider ve bir adımda bütün uzmanlar bellekten okunur. Hesap yine azdır: Mixtral'da 32 token için 32 × 13 = 416 milyar parametre çalışır, aynı toplam boydaki yoğun modelde 32 × 47 = 1.504 milyar çalışırdı. Değişen, okumanın nasıl paylaşıldığıdır. 28\. makalede bir okumanın maliyeti yığındaki bütün isteklere bölünüyordu; burada bir uzmanı okumanın maliyeti yalnız ona düşen token'lara bölünür. O makaledeki çip, yığın 229'a ulaşana kadar hesap yapmaktan çok bekliyordu. Sekiz uzmandan ikisinin seçildiği dengeli bir düzende her uzmana 229 token düşmesi için yığının 916 token olması gerekir.

Bu yüzden çıkarımdaki kazanç kendiliğinden gelmez. Samyam Rajbhandari ve arkadaşlarının ölçümünde seyrek model, olağan yazılımla çalıştırıldığında eşdeğer sayılan yoğun modelden yavaş ve pahalıydı. Uzmanları kartlara bölen özel bir sistem ve damıtmayla küçültülmüş bir modelle bunu tersine çevirdiler; en iyi durumda 4,5 kat hız ve 9 kat ucuzluk bildiriyorlar.

## Uzmanlar gerçekten uzmanlaşıyor mu?

Adın çağrıştırdığı resim şu: bir uzman matematiğe, bir başkası koda, bir başkası biyolojiye bakar. Bu resim iki modelde sınandı, iki farklı sonuç çıktı.

Mixtral'da konuya göre bir uzmanlaşma **görünmüyor**. Uzman atamalarının dağılımı LaTeX ile yazılmış makalelerde, biyoloji özetlerinde ve felsefe metinlerinde birbirine çok benziyor; yalnız yapay üretilmiş bir matematik kümesinde biraz ayrılıyor. Görünen, metnin biçimine verilen bir tepki. Kodda girinti boşlukları, en belirgin olarak ilk ve son katmanlarda, hep aynı uzmanlara gidiyor. Ortadaki 15. katmanda ardışık iki token'ın birinci tercihinin aynı çıkma oranı yüzde 23,6 ile 28,4 arasında, oysa rastgele atamada beklenen oran yüzde 12,5.

OLMoE'de ise uzmanlaşma ölçülüyor. 64 uzmandan sekizini seçen bu modelde bazı uzmanlar belli alanların metinlerinde, bazıları belli token'larda rastgele seçimdekinden çok daha sık çalışıyor. Seçim de erken yerleşiyor. Ekip eğitimin ara kayıtlarını sakladığı için şunu görebildi: ön eğitimin daha yüzde biri bittiğinde, bir token'ın seçtiği uzmanların yüzde 60'a varanı eğitim sonunda da seçeceği uzmanlardı. Rastgele seçimde bu oran yine yüzde 12,5 olurdu.

Aynı ölçüm Mixtral'a uygulandığında alan uzmanlaşması yine çok zayıf çıktı. Farkın nedeni ayrıştırılmış değil; üç aday var.

İlki uzmanların boyu. Az sayıda büyük uzman, birbiriyle ilgisiz örüntüleri aynı ağırlıklarda taşımak zorunda kalır. DeepSeekMoE çalışmasında uzmanları incelten ve yanlarına ortak uzman ekleyen model, eski düzenin ancak bir buçuk kat uzman parametresiyle ulaştığı başarıyı verdi. Kazanç azalarak geliyor: OLMoE denemelerinde 8 uzmandan 32'ye geçmek iki sınavda yaklaşık yüzde 10, 64'e geçmek yalnız yüzde 1–2 ekledi.

İkincisi başlangıç noktası. Uzmanlar her zaman sıfırdan eğitilmez; eğitilmiş bir yoğun modelin ileri beslemeli katmanı kopyalanıp uzmanlara çoğaltılabilir. Kopyalar aynı başlar, kapı onlara farklı token'lar gönderdikçe ayrışır. Aran Komatsuzaki ve arkadaşları, ek eğitim bütçesi ilk eğitimin yüzde 10–60'ı kadarken bu yolun yoğun modeli eğitmeyi sürdürmekten iyi sonuç verdiğini ölçtü. Eğitim uzadığında sıfırdan başlayan model yetişebiliyor. OLMoE ekibine göre Mixtral da böyle çoğaltılmış olabilir ve aynı noktadan başlayan uzmanlar benzer kalmıştır; bu bir varsayım.

Üçüncüsü dengeleme. Yükü her metin parçasının içinde eşitlemeye zorlayan bir ceza, bir uzmanın tek bir alana yoğunlaşmasını zorlaştırır. DeepSeek ekibi aynı boydaki iki deney modelinde, bu cezayı bırakanın daha çok uzmanlaştığını gördü.

## Uzmanlar karışımının disiplini

Bir seyrek modeli yoğun modelle karşılaştırmadan önce neyi eşit tuttuğunu söyle; cevap ona göre değişir.

**Çalışan boy eşitse** ve eğitim çok kısa değilse seyrek model daha iyi tahmin eder, karşılığında birkaç kat bellek ister.

**Toplam boy, yani bellek eşitse** seyrek model token başına daha az iş yapar. Tek kullanıcıya adım adım yazarken yalnız seçilen uzmanları okuduğu için daha hızlı da olabilir; 26\. makalede o aşamanın hızını okunan bayt belirliyordu. Yoğun modele yetişmesi için daha çok token görmesi gerekir. Ludziejewski ve arkadaşları 2025'te 280'den çok deneyden kaba bir kural çıkardı. Kural, her token'ı tek uzmana gönderen modeller için: en çok sekiz uzmanlı böyle bir model, uzman sayısı kadar kat token'la eğitildiğinde aynı toplam boydaki hesap-optimal yoğun modeli geçer.

**Bellek sabit, eğitim bütçesi ona göre çok büyükse** yoğun model öne geçer. Token bollaştıkça fazladan token'ın getirisi azalır; belleğin izin verdiği boyda her token için bütün parametreleri çalıştırmak daha değerli olur. Aynı ekibin hesabında 24 GB'lık bir kart için en iyi düzen, yine token başına tek uzman çalışırken, 10²¹ işlemde 16 uzman, 10²² işlemde 4 uzman, 10²³ işlemde yoğun model.

Sunucuda bir soru daha eklenir: her uzmana yeterince token düşürecek kadar istek var mı? Varsa az hesap doğrudan kazançtır. Yoksa kart, birkaç token için okunan uzmanları bekler.

### Sırada ne var

Bu yazı bloğun işleyen yarısına dokundu. Bakan yarısının karesel maliyetiyle 21, 25 ve 26\. makalelerde karşılaştık, ama dikkatin yerine başka bir şey koymadık. Sıradaki yazı bunu deneyen mimarilere bakıyor: ne kazanıyorlar, neyi feda ediyorlar?

## Kaynakça

- DeepSeek-AI (2024). *DeepSeek-V3 Technical Report*. arXiv ön çalışması (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2412.19437)
- Jacobs, R. A., Jordan, M. I., Nowlan, S. J. & Hinton, G. E. (1991). *Adaptive Mixtures of Local Experts*. Neural Computation 3(1), s. 79–87. [Bağlantı](https://doi.org/10.1162/neco.1991.3.1.79)
- Eigen, D., Ranzato, M. & Sutskever, I. (2013). *Learning Factored Representations in a Deep Mixture of Experts*. arXiv ön çalışması. [Bağlantı](https://arxiv.org/abs/1312.4314)
- Shazeer, N., Mirhoseini, A., Maziarz, K., Davis, A., Le, Q., Hinton, G. & Dean, J. (2017). *Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer*. ICLR 2017. [Bağlantı](https://arxiv.org/abs/1701.06538)
- Jiang, A. Q., Sablayrolles, A., Mensch, A., Bamford, C., Chaplot, D. S., de las Casas, D., Bressand, F., Lengyel, G., Lample, G., Saulnier, L., Renard Lavaud, L., Lachaux, M.-A., Stock, P., Le Scao, T., Lavril, T., Wang, T., Lacroix, T. & El Sayed, W. (2023). *Mistral 7B*. arXiv ön çalışması. [Bağlantı](https://arxiv.org/abs/2310.06825)
- Jiang, A. Q., Sablayrolles, A., Roux, A., Mensch, A., Savary, B., Bamford, C., Chaplot, D. S., de las Casas, D., Bou Hanna, E., Bressand, F., Lengyel, G., Bour, G., Lample, G., Renard Lavaud, L., Saulnier, L., Lachaux, M.-A., Stock, P., Subramanian, S., Yang, S., Antoniak, S., Le Scao, T., Gervet, T., Lavril, T., Wang, T., Lacroix, T. & El Sayed, W. (2024). *Mixtral of Experts*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2401.04088. [Bağlantı](https://arxiv.org/abs/2401.04088)
- Gale, T., Narayanan, D., Young, C. & Zaharia, M. (2023). *MegaBlocks: Efficient Sparse Training with Mixture-of-Experts*. MLSys 2023. [Bağlantı](https://proceedings.mlsys.org/paper_files/paper/2023/hash/5a54f79333768effe7e8927bcccffe40-Abstract-mlsys2023.html)
- Zhou, Y., Lei, T., Liu, H., Du, N., Huang, Y., Zhao, V., Dai, A., Chen, Z., Le, Q. & Laudon, J. (2022). *Mixture-of-Experts with Expert Choice Routing*. NeurIPS 2022. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/2f00ecd787b432c1d36f3de9800728eb-Abstract-Conference.html)
- DeepSeek-AI (2026). *DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence*. arXiv ön çalışması. [Bağlantı](https://arxiv.org/abs/2606.19348)
- Zoph, B., Bello, I., Kumar, S., Du, N., Huang, Y., Dean, J., Shazeer, N. & Fedus, W. (2022). *ST-MoE: Designing Stable and Transferable Sparse Expert Models*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2202.08906. [Bağlantı](https://arxiv.org/abs/2202.08906)
- Lepikhin, D., Lee, H., Xu, Y., Chen, D., Firat, O., Huang, Y., Krikun, M., Shazeer, N. & Chen, Z. (2021). *GShard: Scaling Giant Models with Conditional Computation and Automatic Sharding*. ICLR 2021. [Bağlantı](https://arxiv.org/abs/2006.16668)
- Fedus, W., Zoph, B. & Shazeer, N. (2022). *Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity*. Journal of Machine Learning Research 23(120). [Bağlantı](https://www.jmlr.org/papers/v23/21-0998.html)
- Du, N., Huang, Y., Dai, A. M., Tong, S., Lepikhin, D., Xu, Y., Krikun, M., Zhou, Y., Yu, A. W., Firat, O., Zoph, B., Fedus, L., Bosma, M., Zhou, Z., Wang, T., Wang, Y. E., Webster, K., Pellat, M., Robinson, K., Meier-Hellstern, K., Duke, T., Dixon, L., Zhang, K., Le, Q. V., Wu, Y., Chen, Z. & Cui, C. (2022). *GLaM: Efficient Scaling of Language Models with Mixture-of-Experts*. ICML 2022. [Bağlantı](https://proceedings.mlr.press/v162/du22c.html)
- Clark, A., de las Casas, D., Guy, A., Mensch, A., Paganini, M., Hoffmann, J., Damoc, B., Hechtman, B., Cai, T., Borgeaud, S., van den Driessche, G., Rutherford, E., Hennigan, T., Johnson, M., Millican, K., Cassirer, A., Jones, C., Buchatskaya, E., Budden, D., Sifre, L., Osindero, S., Vinyals, O., Rae, J., Elsen, E., Kavukcuoglu, K. & Simonyan, K. (2022). *Unified Scaling Laws for Routed Language Models*. ICML 2022. [Bağlantı](https://proceedings.mlr.press/v162/clark22a.html)
- Ludziejewski, J., Krajewski, J., Adamczewski, K., Pióro, M., Krutul, M., Antoniak, S., Ciebiera, K., Król, K., Odrzygóźdź, T., Sankowski, P., Cygan, M. & Jaszczur, S. (2024). *Scaling Laws for Fine-Grained Mixture of Experts*. ICML 2024. [Bağlantı](https://proceedings.mlr.press/v235/ludziejewski24a.html)
- Muennighoff, N., Soldaini, L., Groeneveld, D., Lo, K., Morrison, J., Min, S., Shi, W., Walsh, P., Tafjord, O., Lambert, N., Gu, Y., Arora, S., Bhagia, A., Schwenk, D., Wadden, D., Wettig, A., Hui, B., Dettmers, T., Kiela, D., Farhadi, A., Smith, N. A., Koh, P. W., Singh, A. & Hajishirzi, H. (2025). *OLMoE: Open Mixture-of-Experts Language Models*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/9b224ace8963c9385ad5e2b5c9039b97-Abstract-Conference.html)
- Rajbhandari, S., Li, C., Yao, Z., Zhang, M., Aminabadi, R. Y., Awan, A. A., Rasley, J. & He, Y. (2022). *DeepSpeed-MoE: Advancing Mixture-of-Experts Inference and Training to Power Next-Generation AI Scale*. ICML 2022. [Bağlantı](https://proceedings.mlr.press/v162/rajbhandari22a.html)
- Dai, D., Deng, C., Zhao, C., Xu, R. X., Gao, H., Chen, D., Li, J., Zeng, W., Yu, X., Wu, Y., Xie, Z., Li, Y. K., Huang, P., Luo, F., Ruan, C., Sui, Z. & Liang, W. (2024). *DeepSeekMoE: Towards Ultimate Expert Specialization in Mixture-of-Experts Language Models*. ACL 2024. [Bağlantı](https://aclanthology.org/2024.acl-long.70/)
- Komatsuzaki, A., Puigcerver, J., Lee-Thorp, J., Ruiz, C. R., Mustafa, B., Ainslie, J., Tay, Y., Dehghani, M. & Houlsby, N. (2023). *Sparse Upcycling: Training Mixture-of-Experts from Dense Checkpoints*. ICLR 2023. [Bağlantı](https://arxiv.org/abs/2212.05055)
- Ludziejewski, J., Pióro, M., Krajewski, J., Stefaniak, M., Krutul, M., Małaśnicki, J., Cygan, M., Sankowski, P., Adamczewski, K., Miłoś, P. & Jaszczur, S. (2025). *Joint MoE Scaling Laws: Mixture of Experts Can Be Memory Efficient*. ICML 2025. [Bağlantı](https://proceedings.mlr.press/v267/ludziejewski25a.html)
