---
article_id: article_494762df-8293-487d-863a-ba2be95c1913
title: "Parçalama, Yeniden Sıralama ve RAG Hattının İncelikleri"
slug: parcalama-yeniden-siralama-ve-rag-hattinin-incelikleri
category: agents-and-retrieval
level: intermediate
reading_order: 44
summary: "Vektör modeli hiç değişmezken bir getirme hattının öteki kararları cevabı ne kadar değiştirir ve hangisi bedeline değer? Metnin kesilmesinden adayların sıralanmasına ve sıkıştırmaya kadar her kararı puanı ve süresiyle birlikte tartar."
tags:
  - parcalama
  - sorgu-yeniden-yazma
  - yeniden-siralama
  - baglam-yerlesimi
  - rag-hatti
content_hash: sha256:ef13a49edf7e44f1061104172ce00fe4548a95d3e7ae42a5596b5198a525942a
classification_version: 1
classification_batch: 10
revised_at: "2026-12-24"
revision_note: "Düzeldi: en ilgili parçayı sona koymak genel kural değil; sıkıştırma her hattı hızlandırmıyor; güçlü modelde metnin tamamını vermek getirmeyi geçebiliyor."
---
## Görünmez kararlar

Bir getirme hattına "Pisa Kulesi bugün kaç derece eğik?" diye soruyorsun. Cevabı taşıyan paragraf derlemde duruyor, ama vektör modeline hiç dokunmadan onu kaybetmenin birkaç yolu var. Paragraf cümlelere bölünürken hangi kuleden söz edildiği kaybolabilir. Kısa soru cümlesi, uzun paragrafa yeterince benzemeyebilir. Doğru paragraf aday listesinin otuz sekizinci sırasında kalabilir. Başka bir eğik kulenin derecesini veren paragraf istemde onun yanına düşebilir. Metni kısaltan son adım, onarımdan önceki 5,5 dereceyi tutup bugünkü 3,99'u atabilir.

41, 42 ve 43\. makaleler bu beş kararı hazır kabul etmişti: metin nereden kesilecek, sorgu hangi biçimde aranacak, adaylar nasıl yeniden sıralanacak, kaçı hangi sırayla isteme girecek, getirilen metin sıkıştırılacak mı? Xiaohua Wang ve arkadaşları bunların çoğunu aynı yöntemle taradı: hattı sabit tut, tek bir modülü değiştir, puanı ve süreyi ölç. Getirmesiz bir modelin beş görevdeki ortalama puanı 0,351, en iyi hattınki 0,446 çıktı. Fark kararlara eşit dağılmıyor ve en pahalı adım en güvenilir kazancı vermiyor.

## Dizine ne konur

Belgeyi dizine koymadan önce kesmenin adı **parçalama** (chunking), çıkan birimin adı **parça** (chunk). 41\. makaledeki mimari Wikipedia'yı yüz kelimelik parçalara bölmüştü. Yüz kelime 2019'daki bir ölçümden geliyor. Tek cümlelik, 50, 100 ve 200 kelimelik parçalar denendi, 100 az farkla öne geçti: tam eşleşme 35,7, ötekilerde 34,8 ile 35,5 arası. Tam eşleşme, cevabın beklenen yazımla birebir tuttuğu soruların yüzdesidir; doğru ama başka sözle yazılmış cevap sayılmaz.

Aynı deney bir ayar daha buldu. Yüz kelimelik pencere her adımda elli kelime ilerletilirse ardışık parçalar yarı yarıya örtüşür ve birinin sınırında bölünen cevap ötekinde bütün kalır. Bu düzenin adı **kayan pencere** (sliding window) ve o hatta tam eşleşmeyi 35,7'den 40,4'e çıkardı. 41\. makaledeki mimarinin getiricisi yüz kelimeyi bu çalışmadan aldı, örtüşmeyi de denedi ve hiçbir kazanç görmedi.

Parçanın boyu neden önemli? İkili kodlayıcı parçayı, soruyu görmeden tek bir vektöre çevirir. İçinde birbirinden bağımsız beş konu varsa vektör kabaca beşinin ortasına düşer. Bunu kâğıt üstünde sade bir modelle hesaplayabiliriz: konular birbirine dik beş yön, parçanın vektörü de onların ortalaması olsun. Her konunun payı 1/5, vektörün uzunluğu 1/√5 eder. Yalnız birini soran sorguyla kosinüs benzerliği (1/5) ÷ (1/√5) = 1/√5, yani yaklaşık 0,45 olur. Tek konulu bir parçada aynı benzerlik 1'dir. Gerçek vektörler bu kadar düzgün davranmaz, ama yön aynıdır: parçaya konu eklendikçe her birine benzerliği seyrelir.

39\. makaledeki ayrımla söylersek parça hem **anahtardır**, onunla aranır; hem **değerdir**, modele o okutulur. İyi bir anahtar küçük ve odaklıdır; iyi bir değer ise cevabı taşıyacak kadar geniş. Pisa paragrafından yalnız "kule şu anda yaklaşık 3,99 derece eğik" cümlesini kesip dizine koyarsan tek konulu, keskin bir anahtar elde edersin. Ama hangi kule olduğu kesilen sınırın dışında kalır: "Pisa" diye arayan onu kolay bulamaz, bulan model de hangi kuleyi okuduğunu bilemez.

Bu çelişkiyi yumuşatmanın üç yolu var, ucuzdan pahalıya:

1. **Başlığı parçaya yaz.** Parçanın başına geldiği belgenin ve bölümün adını eklersin. 41\. makaledeki mimarinin getiricisi de her parçaya madde başlığını ekliyordu. "Pisa Kulesi" iki sözcük tutar ve cümleyi hem bulunur hem anlaşılır yapar.
2. **Küçükle ara, büyüğü döndür** (small-to-big). Dizine cümleler konur, eşleşen cümlenin içinde durduğu paragraf isteme verilir. Anahtar küçük kalır, değer genişler; bedeli isteme daha çok token girmesidir.
3. **Metni yeniden yazdır.** Bir dil modeli paragrafı **önermelere** (proposition) ayırır: her biri tek bir olgu taşıyan ve tek başına anlaşılan en kısa cümleler. Yukarıdaki cümlenin önermesi "Pisa Kulesi şu anda yaklaşık 3,99 derece eğik" olur. 17\. makaledeki atomik olgu orada denetlemek içindi, burada aramak için.

Tong Chen ve arkadaşları küçük anahtarın ne kazandırdığını ölçtü. Aynı Wikipedia üç biçimde dizinlendi: 41 milyon parça (ortalama 58,5 kelime), 114 milyon cümle (21,0 kelime) ve 257 milyon önerme (11,2 kelime). Karşılaştırma adil olsun diye, hangi birimle aranırsa aransın bulunan birim geldiği parçaya çevrildi ve ilk beş farklı parçada cevabın geçip geçmediğine bakıldı. Okunan metin aynı boyda; değişen yalnız arama anahtarı. Dört getiriciden ikisi (Contriever ve SimCSE) soru–metin çiftleriyle eğitilmemiş, ikisi (DPR ve GTR) eğitilmiş.

![Dört getiricinin yatay çubukları iki öbekte durur. Üstte "soru–metin çiftleriyle eğitilmemiş" başlığı altında Contriever: parça 43,0, cümle 47,3, önerme 52,7; SimCSE: parça 34,3, cümle 40,9, önerme 46,3. Altta "soru–metin çiftleriyle eğitilmiş" başlığı altında DPR: parça 57,3, cümle 59,2, önerme 59,9; GTR: parça 65,2, cümle 66,7, önerme 68,0. Sağdaki gösterge birimlerin ortalama boyunu verir: parça 58,5, cümle 21,0, önerme 11,2 kelime. Alttaki notta bulunan birimin geldiği parçaya çevrildiği ve ilk beş farklı parçanın sayıldığı; birim küçüldükçe bulma oranının arttığı, eğitilmiş getiricide farkın daraldığı yazılıdır.](assets/uc-birim-uc-bulma-orani.svg "Şekil 1 — Aynı getirici, üç arama birimi")

Şekil 1'de önerme, eğitilmemiş getiricilerde parçaya göre 12,0 ve 9,7 puan kazandırıyor. Çiftlerle eğitilmiş getiricilerde kazanç üç puanın altına iniyor, çünkü onlar soruyu parçayla eşleştirmeyi zaten öğrenmiş. Bu alışkanlık eğitim alanıyla sınırlı: DPR'ın eğitimde görmediği varlık sorularında önerme bulma oranını 47,5'ten 59,4'e çıkarıyor.

Doğru parçayı bulmak ile doğru cevabı yazmak ayrı işler. Okuyucu modele her seferinde bulunan ilk beş parça verildi. Contriever parçayla aradığında tam eşleşme 24,9, cümleyle aradığında 27,6, önermeyle aradığında 31,1 oldu. Modelin okuduğu parçaların boyu değişmediğine göre bu artış aramadan geliyor; küçükle ara, büyüğü döndür fikrinin en güçlü kanıtı da bu. Önermenin faturası yazdırırken çıkıyor: Wikipedia'yı çevirmek yaklaşık 500 GPU saati sürdü ve dizindeki vektör sayısı altı katına çıktı.

Wang ve arkadaşları parça boyunu da taradı. Ölçtükleri şey sadakat, yani cevabın getirilen metinle çelişmemesi; getirilen metin yanlışsa cevap sadık kalıp yine yanlış olabilir. 2.048 token'lık parçalarda sadakat 80,4, 512 token'da 97,6, 128 token'da 95,7. Bu sayılar tek bir belge ve model eliyle üretilmiş yaklaşık 170 soru üzerinden, bir dil modelinin puanlamasıyla ölçüldü. O ölçekte 2 puan yaklaşık üç soru demek: çok büyük parçanın zararı belli, 512 ile 128 arasındaki sıra değil.

Geriye kesim yerini neye göre seçeceğin kalıyor. En kabası, nereye denk geldiğine bakmadan her N token'da kesmek. İkincisi belgenin kendi sınırına, yani cümleye, paragrafa, başlığa uyup boyu sınırlamak. Üçüncüsü cümleleri vektöre çevirip art arda gelen iki cümlenin birbirinden uzaklaştığı yerde konunun değiştiğini varsaymak; bunun adı **anlamsal parçalama** (semantic chunking).

Üçüncü yol kulağa en akıllısı gibi gelir. Renyi Qu ve arkadaşları onu, her parçaya eşit sayıda bütün cümle koyan ucuz bir kesimle, **sabit boyutlu parçalamayla** (fixed-size chunking) karşılaştırdı. İlgisiz kısa metinler yapay olarak uç uca yapıştırılınca anlamsal kesim kazandırdı, ama kazanç kümeye ve vektör modeline göre sıfır ile yirmi puan arasında oynadı; en iyi örnekte belge bulma başarısı 43,8'den 63,9'a çıktı. Gerçek belgelerde sıra döndü: çok adımlı soruların kümesinde ucuz kesim 90,6, anlamsal kesim 87,4 aldı ve denenen üç vektör modelinin üçünde de ucuz kesim öndeydi. Konusu zaten derli toplu bir belgede bulunacak keskin bir sınır yok, geriye ek hesap kalıyor.

Bu sonuç "nereden kesersen kes" demek değil. Otuz altı kesim yöntemini altı alanda karşılaştıran, Aralık 2026 itibarıyla ön baskı olan bir çalışmada en iyi ortalamayı birkaç paragrafı bir öbekte toplayan yöntem aldı (nDCG@5 0,459); her parçayı sabit sayıda karakterde kesen taban çizgisi 0,244'te kaldı. İlk denenecek sınır, yazarın metne zaten koyduğu sınırdır.

## Sorguyu dizine göndermeden önce

Kullanıcının yazdığı cümle, dizindeki belgelere benzemez: kısa, soru biçiminde ve belgelerin dilinden uzaktır. Vektör araması ikisini aynı uzayda yan yana düşürmek zorundadır, ama biri soru biri cevap.

Luyu Gao ve arkadaşları bu gerilimi tuhaf bir hamleyle çözüyor. Sorguyu dizine göndermek yerine önce bir dil modeline "bu soruyu cevaplayan bir paragraf yaz" deniyor. Çıkan **varsayımsal belge** (hypothetical document) gerçek değildir, olgusal hatalar içerebilir; ama ilgili bir belgeye *benzer*. Dizinde onun vektörüyle aranır.

Kurmaca bir örnekle: model "Pisa Kulesi, yumuşak zemin yüzünden yaklaşık 5,5 derece eğiktir" diye yazsın. Sayı eski, yani bugün için yanlış. Yine de bu cümle, içinde kule, eğiklik ve derece geçen gerçek paragrafa soru cümlesinden daha yakın durur ve arama 3,99'u taşıyan paragrafı bulur. Uydurma metin burada atılır; cevap, bulunan gerçek paragraftan okunur. Yazarların yorumu, kodlayıcının dar boğazının uydurulmuş ayrıntıları süzen kayıplı bir sıkıştırıcı gibi çalıştığı yönünde.

Aşağıdaki DL19 ve DL20, 43\. makalede geçen TREC değerlendirmesinin 2019 ve 2020 sorguları; nDCG burada 100 üzerinden yazılı.

| yöntem | DL19 nDCG@10 | DL20 nDCG@10 |
|---|---|---|
| BM25 | 50,6 | 48,0 |
| Contriever (çiftlerle eğitilmemiş) | 44,5 | 42,1 |
| varsayımsal belgeyle Contriever | 61,3 | 57,9 |
| Contriever (etiketle ince ayarlı) | 62,1 | 63,2 |

Hiçbir ilgililik etiketi kullanılmadan, eğitilmemiş getirici BM25'i geçiyor ve ince ayarlı hâline yaklaşıyor; geride kalan fark 0,8 ve 5,3 puan. Bedel, her sorguda bir dil modeli çağrısı.

Kazancın büyüklüğü çoğunlukla getiricinin eksiğinden geliyor. Soruyu cevaba yaklaştırmayı eğitimde öğrenmiş bir getiriciye uydurma belge daha az şey katar, eklediği yabancı ayrıntılar ise gürültü olarak kalır. İnce ayarlı Contriever'da aynı yöntem DL19'da 5 puan kazandırıyor, DL20'de sıfıra yakın. On bir genişletme yöntemini 24 getiricide deneyen bir çalışma, zayıf getiricilerin kazandığını, güçlülerin genellikle zarar gördüğünü buldu.

Daha hafif bir hamle, yeni bir belge uydurmak yerine soruyu arama için yeniden yazdırmaktır: **sorgu yeniden yazma** (query rewriting). Xinbei Ma ve arkadaşları bunu hazır bir dil modeliyle denedi, bir de bu iş için küçük bir model eğitti; ödül, sonunda çıkan cevabın doğruluğuydu. Bu deneyde getirici bir vektör dizini değil, Bing web aramasıydı. HotpotQA iki belgenin birleştirilmesini isteyen çok adımlı sorulardan, AmbigNQ birden çok anlama gelebilen sorulardan, PopQA varlıklar hakkında kısa olgu sorularından oluşuyor. Sayılar tam eşleşme:

| küme | getirmesiz | getir-oku | dil modeli yeniden yazar | eğitilmiş yeniden yazar |
|---|---|---|---|---|
| HotpotQA | 32,4 | 30,5 | 32,8 | 34,4 |
| AmbigNQ | 42,1 | 45,8 | 46,4 | 47,8 |
| PopQA | 41,9 | 43,2 | 46,0 | 45,7 |

İlk satırda çok adımlı soruyu olduğu gibi aratmak, hiç aratmamaktan iki puan kötü: iki konuyu birden soran cümle, ikisine de tam uymayan sayfalar getiriyor ve bunlar modelin bildiğini de bozuyor. Yeniden yazma kaybı kapatıyor.

Aynı hamle başka bir hatta ters tepti. Wang ve arkadaşlarının soru–metin çiftleriyle eğitilmiş vektör getiricisinde yeniden yazılan sorgu DL19 puanını 70,2'den 67,9'a indirdi. Aynı getiricide varsayımsal belgeyi soruya ekleyerek aramak ise puanı 75,4'e çıkardı; DL20'de de biri yaklaşık 3 puan kaybettirdi, öteki 5 puan kazandırdı. Getiricinin eğitilmiş olması hangi hamlenin işe yarayacağını tek başına söylemiyor, bunu kendi sorularınla ölçmen gerekir.

## Adayları yeniden sıralamak

Ucuz getirici yüzlerce aday çıkarır, sorguyla belgeyi birlikte okuyan pahalı bir model yalnız onları yeniden sıralar. 42\. makalede bu düzenin çapraz kodlayıcıyla, eğitim alanının dışında BM25'i yüzde 11 geçtiğini görmüştük. O pahalı model artık bir dil modeli olabiliyor.

En sade biçimde modele sorgu ve belge verilir, "doğru" ya da "yanlış" sözcüğünü üretmesi istenir. Belgenin puanı, bu iki sözcük arasında "doğru"nun aldığı olasılık payıdır. Paya çevirmek gerekli, çünkü 7\. makaledeki logit tek başına bir belgeden ötekine karşılaştırılamıyor. MS MARCO'da BM25'in 0,184 olan ortalama karşılıklı sırası, 220 milyon parametreli modelle 0,381'e, 3 milyar parametreliyle 0,398'e çıkıyor.

Adaylar tek tek değil, **liste hâlinde** de verilebilir. Weiwei Sun ve arkadaşları adaylara [1], [2], [3] diye numara verip modelden numaraları en ilgiliden en ilgisize dizmesini istiyor; çıktı [2] > [3] > [1] gibi tek bir satır. Böylece model belgeleri birbiriyle karşılaştırabiliyor. Yüz aday bir isteme sığmadığı için yirmilik bir pencere, listenin sonundan başına doğru onar adım kaydırılıyor.

Yönün nedenini kırk adayla izle; doğru belge 38\. sırada olsun. Model önce 21–40 arasını dizer ve belgeyi o yirminin ilk yarısına, 21–30 arasına çıkarır. Sonra 11–30 dizilir, belge 11–20 arasına gelir. En son 1–20 dizilir ve belge ilk ona girer. Pencereler yarı yarıya örtüştüğü için her adımın kazananları bir sonraki adıma da girer. Baştan sona gidilseydi 38\. sıradaki belge yalnız son pencerede okunur ve en çok 21\. sıraya çıkabilirdi.

Sekiz BEIR kümesinin ortalama nDCG@10 değeri BM25'te 43,4, 3 milyar parametreli ince ayarlı modelde 51,4. GPT-4, ChatGPT'nin önceden dizdiği listenin yalnız ilk otuzunu yeniden dizince 53,7. Yöntem başlangıç listesine bağımlı: aynı adaylar ChatGPT'ye BM25 sırasıyla değil karışık verilince DL19 puanı 65,8'den 25,2'ye düşüyor. Tek geçiş, bozuk bir listeyi toparlayamıyor.

Bedel her sorguda ve aday başına ödenir. Wang ve arkadaşlarının ölçümünde bin adayı yeniden sıralamak 220 milyonluk modelle 4,5 saniye, 7 milyarlık modelle 82,4 saniye sürüyor. Süre aday sayısıyla orantılı olduğundan elli adayda bizim hesabımızla yaklaşık 0,2 ve 4 saniye eder. On sekiz kat uzun sürenin karşılığı, ortalama karşılıklı sırada 0,318'den 0,324'e çıkmak. (220 milyonluk model yukarıda 0,381 almıştı; iki çalışmanın başlangıç listeleri farklı, sayılar yalnız kendi ölçümünün içinde karşılaştırılır.)

Listeyi kısaltmak ucuzlatır, ama listeye girememiş belgeyi hiçbir sıralayıcı geri getiremez. 43\. makaledeki ölçümde aday sayısı binlerden 200'e inince ilgili belgeleri bulma oranı 0,77'den 0,59'a düşmüştü. Pahalı olanın kaç aday göreceği, bu iki kayıp arasında verilen bir bütçe kararıdır.

## Kaç parça, nereye

Adaylar sıralandı; kaçı isteme girecek? Parça ekledikçe doğru belgenin listede olma olasılığı önce hızla, sonra yavaşça artar. Dikkat dağıtıcıların, yani 41\. makaledeki ilgili görünüp cevabı taşımayan belgelerin sayısı ise artmayı sürdürür. Bir noktadan sonra eklenen parça faydadan çok zarar getirir.

O noktanın yeri modelin nasıl okuduğuna bağlı. Parçaları ayrı ayrı kodlayıp sonunda birleştiren 2021 tarihli bir model, parça sayısı 10'dan 100'e çıkınca iki kümede yüzde 6 ve 3,5 kazanıyordu. Hepsini tek bir pencereye alan modellerde kazanç erken tükeniyor: Nelson Liu ve arkadaşlarının deneyinde 20 belgeden sonra eklenenler GPT-3.5-Turbo'ya yaklaşık 1,5 puan kattı, oysa doğru belgeyi bulma oranı artmayı sürdürüyordu. Kendi sorularınla 1, 3, 5, 10 ve 20 parçayı dene, doğruluğun düzleştiği yerde dur.

Nereye sorusunun cevabı da aynı çalışmadan. Cevabı içeren tek bir belge, 10, 20 ya da 30 belgelik bir istemin farklı yerlerine konuyor. 21\. makalede gördüğümüz U biçimli eğri çıkıyor: doğruluk belge baştayken ya da sondayken yüksek, ortadayken düşük. Alandaki adı **ortada kaybolma** (lost in the middle). En kötü durumda sonuç, hiç belge verilmeden alınan yüzde 56,1'in de altına iniyor.

Florin Cuconasu ve arkadaşları konumu ve dikkat dağıtıcıyı birlikte ölçtü; sonuçlar Şekil 2'de. Soru istemin sonunda duruyor; doğru belge ya sorudan en uzak uca, ya ortaya, ya sorunun hemen yanına konuyor. Buradaki doğruluk, beklenen cevabın üretilen metinde geçmesi; tam eşleşmeden daha gevşek bir ölçü.

![Yatay çubuklar üç öbekte durur; her çubuğun yanında doğru belgenin yeri ve doğruluk yazılıdır. Dikkat dağıtıcı yokken üç yerde de 0,564. Dört dikkat dağıtıcıyla sorudan uzakta 0,275, ortada 0,286, sorunun yanında 0,380. Sekiz dikkat dağıtıcıyla uzakta 0,264, ortada 0,227, sorunun yanında 0,375. Bütün çubukları kesen kesikli bir çizgi getirmesiz doğruluğu, 0,112'yi gösterir. Sağdaki notta modelin Llama-2-7B, yılın 2024 olduğu ve sorunun istemin sonunda durduğu yazılıdır. Alttaki notta uzak ve orta yerin kötü, sorunun yanının en iyi olduğu, ama en iyi yerde bile doğruluğun 0,564'ün çok altında kaldığı yazılıdır.](assets/dogru-belge-nerede.svg "Şekil 2 — Doğru belge istemin neresinde duruyor")

Sekiz dikkat dağıtıcı, doğru belge ortadayken doğruluğu 0,564'ten 0,227'ye düşürüyor. Aynı belgeyi sorunun yanına koymak 0,375'e çıkarıyor. Toplam kayıp 0,337, yer değiştirmenin geri aldığı 0,148; yani kaybın yarısından çoğu en iyi yerde de sürüyor. Tek bir dikkat dağıtıcı bile, doğru belge sorunun yanındayken doğruluğu 0,428'e indiriyor. En kötü düzen getirmesiz modelin yine iki katı, dolayısıyla getirmek işe yarıyor. Asıl kazanç, dikkat dağıtıcıyı listeden çıkarmakta.

Hangi ucun iyi olduğu ise modele göre değişiyor. 7 milyar parametreli Llama-2'de son iyi; GPT-3.5-Turbo'da baş, 21\. makaledeki sayılarla başta 75,8, ortada 53,8, sonda 63,2. Wang ve arkadaşları da Llama-2 kuşağından bir modelle, **yeniden paketleme** (repacking) dedikleri bu ayarda en ilgiliyi sona koyunca 0,446, başa koyunca 0,437 aldı. "En ilgiliyi sona koy" genel bir kural sayılmaz; ortak olan, ortanın kötü olması.

Bu deneylerde doğru belgenin yerini araştırmacı elle seçiyor. Gerçek bir getirici ise doğru belgeyle onu andıran dikkat dağıtıcıyı üst sıralara birlikte taşır ve modelin en iyi okuduğu yere çoğu kez ikisi birden gider. 2025'te aynı yazarlardan bir grup bunu gerçek hatlarda ölçtü. İlk beş parçanın beş ayrı dizilişi dört modelin hiçbirinde doğruluğu 3,2 puandan çok oynatmadı ve hiçbiri rastgele dizmekten anlamlı biçimde ayrılmadı. Aynı deneyde BM25 hattına yeniden sıralayıcı eklemek, rastgele dizilişte bile doğruluğu 51,0'dan 59,8'e çıkardı. Hangi belgelerin girdiği, girenlerin sırasından çok daha fazla iş görüyor.

## Getirileni sıkıştırmak

Seçilen parçalar isteme olduğu gibi girmek zorunda değil. Fangyuan Xu, Weijia Shi ve Eunsol Choi iki sıkıştırıcı kuruyor. Çıkarımcı olan, getirilen belgelerden işe yarayacak cümleleri seçiyor; özetleyici olan, soruya odaklı kısa bir özet yazıyor. İkisi de sonunda çıkan cevabın başarısına göre eğitiliyor ve ikisinin de dikkat çekici bir yetkisi var: hiçbir belge yardımcı değilse **boş** dönmek.

Aşağıda NQ, Google'a gerçekten sorulmuş sorulardan, TriviaQA bilgi yarışması sorularından oluşuyor. Token sayısı NQ için, öteki sütunlar tam eşleşme.

| istemdeki kanıt | token | NQ | TriviaQA | HotpotQA |
|---|---|---|---|---|
| getirmesiz | 0 | 22,0 | 49,3 | 17,8 |
| ilk 1 belge | 132 | 33,1 | 57,8 | 28,8 |
| ilk 5 belge | 660 | 39,4 | 62,4 | 32,8 |
| çıkarımcı sıkıştırıcı | 37 | 36,6 | 59,0 | 30,4 |
| özetleyici sıkıştırıcı | 36 | 37,0 | 58,7 | 28,2 |

Beş belgenin 660 token'ı 36 token'a, yaklaşık on sekizde birine iniyor ve doğruluğun büyük kısmı korunuyor. Ama hiçbir sütunda beş belgenin tamamı kadar iyi değil: özetleyicinin kaybı iki ile beş puan arasında ve en büyüğü, cevabın iki belgeden toplandığı HotpotQA'da. Sıkıştırıcı fazlalıkla birlikte cevabın bir parçasını da atabilir. Pisa paragrafından 5,5'i tutup 3,99'u atan bir özetten sonra, okuyucu modelin doğru sayıyı bulma yolu kalmaz.

Sıkıştırmanın doğruluğu artırdığı ölçümler de var ve neyle karşılaştırıldıklarına bakmak gerekiyor. Huiqiang Jiang ve arkadaşları belgeleri soruyla ilgililiğine göre baştan sona dizip sonra gereksiz token'ları atıyor. Yirmi belgelik istemde doğru belge ortadayken GPT-3.5-Turbo'nun doğruluğu 54,1; istem dörtte birine indirilince 75,5. Bu 21,4 puanlık artışın 17,1'i, belgelerin yeri hiç değişmeden fazla metni atmaktan geliyor (71,2); en ilgiliyi başa dizmek 4,3 puan daha ekliyor. Doğru belge zaten baştayken ise sıkıştırmanın kazancı yok: istemin tamamı 75,7, sıkıştırılmışı 75,0 alıyor.

Sıkıştırmanın süreye etkisi ise hatta göre değişiyor. O deneyde istem dörtte bire inince toplam süre, sıkıştırmanın kendisi dahil, 4,1 saniyeden 2,1'e düştü. Aynı yöntem Wang ve arkadaşlarının hattında süreyi 11,0 saniyeden 16,2'ye çıkardı, puanı da 0,441'den 0,426'ya indirdi. Bu ikinci hatta en iyi çıkan sıkıştırıcı puanı 0,446'ya taşıdı, bedeli 0,7 saniye oldu. Kısalan istem büyük modelin işini azaltır, ama sıkıştırıcı da bir modeldir ve kendi süresini ekler; hangisinin ağır bastığını kendi hattında ölç. Parçalar pencereye sığmıyorsa ya da token başına ödediğin pahalı bir modelin önüne ucuz bir sıkıştırıcı koyuyorsan denemeye değer.

## Uzun pencere getirmeyi gereksiz kılar mı

Bütün bu incelikleri gereksiz kılacak bir itiraz var: pencere yeterince büyükse belgelerin tamamını koy, hattı unut. Ölçümler modele göre ikiye ayrılıyor.

Peng Xu ve arkadaşları aynı modelleri yedi uzun bağlam görevinde getirmeli ve getirmesiz denedi. 70 milyar parametreli Llama-2'de, 32K pencereyle, getirme puanı 37,4'ten 39,6'ya çıkardı. Ama 7 milyarlık sürümde aynı ekleme 28,2'yi 27,6'ya indirdi. Daha güçlü modellerle yapılan bir karşılaştırmada ise metnin tamamını vermek öne geçti: dokuz görevin ortalamasında Gemini 1.5 Pro tamamıyla 49,7, getirmeyle 37,3 aldı; GPT-4o 48,7 ve 32,6. Olası neden şu: pencereyi iyi okuyan bir modelde, seçerken gereken cümleyi dışarıda bırakmanın zararı dikkat dağıtıcının zararını aşabiliyor.

Karar üç soruya bağlı.

**Metin sığıyor mu?** 41\. makaledeki dizin 21 milyon parça, yani iki milyar kelimeyi aşkın metindi. Böyle bir derlemi hiçbir pencere almıyor ve uzun pencere getirmeyi emekliye ayırmıyor.

**Kaç kez sorulacak?** Sığan bir metni her soruda yeniden okutmak, 25\. makaledeki bedeli her seferinde ödemektir. Ara yol, önce getirip model "bu parçalarla cevaplanmaz" derse tamamını okutmak. Aynı karşılaştırmada GPT-4o böyle, tamamını okutmaya yakın bir puanı token'ların yüzde 61'iyle aldı.

**Soru metnin bütününü mü istiyor?** Bir romanı özetlemek, bir sözün kaç kez geçtiğini saymak ya da iki raporu baştan sona karşılaştırmak için en iyi beş parça bile yetmez, çünkü cevap hiçbir parçada durmuyor. Burada getirme değil, okuma gerekir.

## Hattın bütünü

Wang ve arkadaşlarının taraması, her kararın ortalama puana ne kattığını ve soru başına kaç saniyeye mal olduğunu yan yana koymaya izin veriyor. Şekil 3'ün alt yarısı o tablodan bizim çıkardığımız farklar. Parça boyu tabloda yok, çünkü yukarıda gördüğün ayrı deneyde, sadakat puanıyla ölçüldü.

![Üstte soldan sağa oklarla bağlı yedi kutu: parçala, getirmek gerekli mi, sorguyu yeniden yaz, hibrit arama, yeniden sırala, seç ve diz, sıkıştır. Altta her kararın ortalama puana katkısı ve soru başına süreye etkisi çubuklarla verilir: sözcük aramasını ekle +0,046 ve +0,01 saniye; gereksizse getirmeyi atla +0,021 ve −4,87 saniye; varsayımsal belge +0,014 ve +10,26 saniye; yeniden sırala +0,013 ve +1,40 saniye; en ilgiliyi sona koy +0,009 ve yaklaşık 0 saniye; sıkıştır +0,005 ve +0,73 saniye. Varsayımsal belgenin puan çubuğu kesik çizgilidir. Alttaki notta bu payın belirsiz olduğu ve çalışmanın ilk sürümünde +0,001 çıktığı; tıp soruları çıkarılınca sözcük aramasının da varsayımsal belgenin de +0,02 ile +0,03 arasında kattığı; 0,01'den küçük farkların ölçüm gürültüsü kadar olduğu ve payların toplanmadığı yazılıdır.](assets/getirme-hatti.svg "Şekil 3 — Hattın kararları: puana katkı ve soru başına süre")

En üstteki satır, vektör aramasına BM25'i eklemek: puanı 0,383'ten 0,429'a çıkarıyor ve ölçülen süre 1,44 saniyeden 1,45'e geliyor. Kazancın kaynağı 29\. makaledeki **hibrit arama** fikri, iki yöntemin farklı sorularda yanılması. Bu hatta listeler 42\. makaledeki gibi sıraya göre birleştirilmiyor; iki puan aynı ölçeğe çekilip toplanıyor, sözcük puanının ağırlığı 0,3.

İkinci satır süreyi kısaltan tek adım. Küçük bir sınıflandırıcı, modelin belgesiz cevaplayabileceği soruyu hattı hiç çalıştırmadan cevaplatıyor. Ortalama süre 16,6 saniyeden 11,7'ye iniyor, puan da yükseliyor.

Üçüncü satır varsayımsal belge. Bedeli kesin: soru başına on saniye, yani 1,45 yerine 11,7 saniye. Kazancı ise belirsiz. Aynı çalışmanın ilk sürümü bu payı 0,014 değil 0,001 yazıyor. Tabloda şüpheli bir hücre de var: tıp sorularında varsayımsal belgesiz hibrit hat 0,750 alıyor, bütün öteki satırlar 0,36 ile 0,53 arasında. O sütunu çıkarıp ortalamayı kendimiz hesaplayınca, hangi puanları kattığımıza göre, hibrit aramanın payı da varsayımsal belgeninki de 0,02 ile 0,03 arasında kalıyor. Kazançlar eşitlense bile biri bedava, öteki on saniye. Yazarların hızla doğruluğu dengeleyen tarifinde bu adım yok.

Sayıların taşınabildiği yerin sınırı dar. Tarama belirli bir model ailesiyle, kısa cevaplı İngilizce kümelerle yapıldı ve küme başına en çok 500 soru soruldu. Beş görevin ortalamasında kaba standart hata yaklaşık 0,01 eder, bu yüzden alt sıradaki farklar gürültüden ayrılmıyor. Modüllerin tek tek ölçülen süreleri bütün hattın süresiyle de tam tutmuyor. Kararlar birer birer değiştirildiği için paylar da toplanmaz. Alınacak ders sıralama değil yöntem: her düğme ölçülebilir ve ölçülmelidir.

## Hattın disiplini

Cevabını bildiğin bir soru kümesi hazırla, hattı sabit tut, her seferinde tek bir şeyi değiştir ve puanı süreyle birlikte yaz. Deneme sırası için bu ölçümler bir başlangıç veriyor.

1. **Ucuzdan başla.** Metni kendi sınırlarından kes, parçaya başlığını ekle, vektör aramasının yanına sözcük aramasını koy. Üçü de soru başına ek bir dil modeli çağrısı istemez.
2. **Listeyi temizle.** Yeniden sıralayıcı ekle, sonra parça sayısını doğruluğun düzleştiği yere kadar indir. En ilgili parçayı ortada bırakma; hangi uca konacağını iki yolu da deneyerek seç.
3. **Her soruda metin ürettiren adımı sona bırak.** Varsayımsal belge ve sıkıştırma, kendi sorularında kazancını görmediğin sürece bekleyebilir.
4. **Uzun pencereyi rakip değil seçenek say.** Belgeler sığıyorsa getirmesiz yolu da aynı sorularla ölç.

### Sırada ne var

Bu makalede her düğmeyi "puan"la ölçtük ve puanın ne olduğunu sormadık. Oysa bir getirme hattı üç ayrı yerde yanlış yapabilir: yanlış belgeyi getirebilir, doğru belgeyi getirip cevabı yine ezberinden verebilir, ya da doğru belgeyi okuyup belgede olmayan bir şey ekleyebilir. Tek bir doğruluk sayısı bu üçünü birbirinden ayırmaz.

## Kaynakça

- Wang, X., Wang, Z., Gao, X., Zhang, F., Wu, Y., Xu, Z., Shi, T., Wang, Z., Li, S., Qian, Q., Yin, R., Lv, C., Zheng, X. & Huang, X. (2024). *Searching for Best Practices in Retrieval-Augmented Generation*. EMNLP 2024, s. 17716–17736. [Bağlantı](https://aclanthology.org/2024.emnlp-main.981/) İlk sürüm: [arXiv:2407.01219v1](https://arxiv.org/abs/2407.01219v1)
- Wang, Z., Ng, P., Ma, X., Nallapati, R. & Xiang, B. (2019). *Multi-passage BERT: A Globally Normalized BERT Model for Open-domain Question Answering*. EMNLP-IJCNLP 2019, s. 5878–5882. [Bağlantı](https://aclanthology.org/D19-1599/)
- Karpukhin, V., Oguz, B., Min, S., Lewis, P., Wu, L., Edunov, S., Chen, D. & Yih, W. (2020). *Dense Passage Retrieval for Open-Domain Question Answering*. EMNLP 2020, s. 6769–6781. [Bağlantı](https://aclanthology.org/2020.emnlp-main.550/)
- Chen, T., Wang, H., Chen, S., Yu, W., Ma, K., Zhao, X., Zhang, H. & Yu, D. (2024). *Dense X Retrieval: What Retrieval Granularity Should We Use?*. EMNLP 2024, s. 15159–15177. [Bağlantı](https://aclanthology.org/2024.emnlp-main.845/)
- Qu, R., Tu, R. & Bao, F. (2025). *Is Semantic Chunking Worth the Computational Cost?*. Findings of NAACL 2025, s. 2155–2177. [Bağlantı](https://aclanthology.org/2025.findings-naacl.114/)
- Shaukat, M. A., Adnan, M. & Kuhn, C. C. N. (2026). *A Systematic Investigation of Document Chunking Strategies and Embedding Sensitivity*. Ön baskı. [arXiv:2603.06976](https://arxiv.org/abs/2603.06976)
- Gao, L., Ma, X., Lin, J. & Callan, J. (2023). *Precise Zero-Shot Dense Retrieval without Relevance Labels*. ACL 2023, s. 1762–1777. [Bağlantı](https://aclanthology.org/2023.acl-long.99/)
- Weller, O., Lo, K., Wadden, D., Lawrie, D., Van Durme, B., Cohan, A. & Soldaini, L. (2024). *When do Generative Query and Document Expansions Fail? A Comprehensive Study Across Methods, Retrievers, and Datasets*. Findings of EACL 2024, s. 1987–2003. [Bağlantı](https://aclanthology.org/2024.findings-eacl.134/)
- Ma, X., Gong, Y., He, P., Zhao, H. & Duan, N. (2023). *Query Rewriting in Retrieval-Augmented Large Language Models*. EMNLP 2023, s. 5303–5315. [Bağlantı](https://aclanthology.org/2023.emnlp-main.322/)
- Nogueira, R., Jiang, Z., Pradeep, R. & Lin, J. (2020). *Document Ranking with a Pretrained Sequence-to-Sequence Model*. Findings of EMNLP 2020, s. 708–718. [Bağlantı](https://aclanthology.org/2020.findings-emnlp.63/)
- Sun, W., Yan, L., Ma, X., Wang, S., Ren, P., Chen, Z., Yin, D. & Ren, Z. (2023). *Is ChatGPT Good at Search? Investigating Large Language Models as Re-Ranking Agents*. EMNLP 2023, s. 14918–14937. [Bağlantı](https://aclanthology.org/2023.emnlp-main.923/)
- Izacard, G. & Grave, E. (2021). *Leveraging Passage Retrieval with Generative Models for Open Domain Question Answering*. EACL 2021, s. 874–880. [Bağlantı](https://aclanthology.org/2021.eacl-main.74/)
- Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F. & Liang, P. (2024). *Lost in the Middle: How Language Models Use Long Contexts*. Transactions of the Association for Computational Linguistics 12, s. 157–173. [Bağlantı](https://doi.org/10.1162/tacl_a_00638)
- Cuconasu, F., Trappolini, G., Siciliano, F., Filice, S., Campagnano, C., Maarek, Y., Tonellotto, N. & Silvestri, F. (2024). *The Power of Noise: Redefining Retrieval for RAG Systems*. SIGIR 2024, s. 719–729. [Bağlantı](https://dl.acm.org/doi/10.1145/3626772.3657834)
- Cuconasu, F., Filice, S., Horowitz, G., Maarek, Y. & Silvestri, F. (2025). *Do RAG Systems Really Suffer From Positional Bias?*. EMNLP 2025, s. 28022–28036. [Bağlantı](https://aclanthology.org/2025.emnlp-main.1422/)
- Xu, F., Shi, W. & Choi, E. (2023). *RECOMP: Improving Retrieval-Augmented LMs with Compression and Selective Augmentation*. [arXiv:2310.04408](https://arxiv.org/abs/2310.04408)
- Jiang, H., Wu, Q., Luo, X., Li, D., Lin, C.-Y., Yang, Y. & Qiu, L. (2024). *LongLLMLingua: Accelerating and Enhancing LLMs in Long Context Scenarios via Prompt Compression*. ACL 2024, s. 1658–1677. [Bağlantı](https://aclanthology.org/2024.acl-long.91/)
- Xu, P., Ping, W., Wu, X., McAfee, L., Zhu, C., Liu, Z., Subramanian, S., Bakhturina, E., Shoeybi, M. & Catanzaro, B. (2024). *Retrieval meets Long Context Large Language Models*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=xw5nxFWMlo)
- Li, Z., Li, C., Zhang, M., Mei, Q. & Bendersky, M. (2024). *Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach*. EMNLP 2024 Industry Track, s. 881–893. [Bağlantı](https://aclanthology.org/2024.emnlp-industry.66/)
