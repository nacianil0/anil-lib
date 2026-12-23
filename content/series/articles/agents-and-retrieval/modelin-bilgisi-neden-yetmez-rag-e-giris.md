---
article_id: article_39c655d4-ade1-4cfc-ba06-2ca83b09109a
title: "Modelin Bilgisi Neden Yetmez? RAG'e Giriş"
slug: modelin-bilgisi-neden-yetmez-rag-e-giris
category: agents-and-retrieval
level: intermediate
reading_order: 41
summary: "Dil modeli bazı soruları neden rahatça bilir, bazılarında uydurur? Cevabı modelin içinde aramak yerine ilgili metni soru anında önüne koymanın ne kazandırdığını, ne zaman zarar verdiğini ve neyi çözmediğini ölçümlerle gösterir."
tags:
  - rag
  - parametrik-bilgi
  - baglamsal-bilgi
  - uzun-kuyruk
  - bilgi-catismasi
content_hash: sha256:63aa4fe69ff305e7f3c06f91698069e6e0267cb110efc3a06074df48778533ee
classification_version: 1
classification_batch: 9
revised_at: "2026-12-24"
revision_note: "Parçaların tek isteme konduğu yaygın RAG düzeni anlatıldı; doğum tarihi sonucu, daha çok verinin neden az kazandırdığı ve ezber sayılarının hangi sorularda ölçüldüğü düzeltildi."
---
## Ağırlıklardaki kütüphane

Bir dil modeline Fransa'nın başkentini sor, doğru söyler. Az tanınan bir yazarın doğum tarihini sor, aynı akıcılıkla bir tarih yazar ve büyük olasılıkla yanılır. 17\. makalede modelin bilmediği yerde susmak yerine uydurduğunu görmüştük. Burada soru bir adım geride: model neyi biliyor, neyi bilmiyor ve ikisini ayıran ne? Bunu bilmeden eksiği daha çok metinle mi, daha büyük bir modelle mi, yoksa cevabı modelin önüne koyarak mı kapatacağına karar veremezsin.

## Bilinen ile bilinmeyeni ayıran şey

Fabio Petroni ve arkadaşlarının EMNLP 2019'da sunduğu çalışma, dil modellerine olguları boşluk doldurma sorusu olarak sordu: "Dante [boşluk] şehrinde doğdu." Modeller bu iş için ayrıca eğitilmedi; ölçülen, metinleri okurken ağırlıklarda kalmış olandı.

Sonucun iki yanı vardı. En iyi modele, BERT-large'a, on tahmin hakkı verildiğinde herhangi bir konudan gelebilen (açık alan) soruların yüzde 57,1'inde doğru cevap listeye giriyordu. Aynı soruları ilgili belgeyi bulup okuyarak cevaplayan DrQA sisteminde bu oran yüzde 63,5'ti. Tek tahmin istendiğinde ise fark açılıyordu: yüzde 17,4'e karşı 37,5. Model cevabın izini taşıyor ama çoğu kez onu ilk sıraya koyamıyor.

İlk tahminler ilişki türüne göre ayrıldığında asıl fark ortaya çıkıyor. Son sütun, model yerine her soruya o türün en sık cevabını yazan birinin alacağı puan:

| ilişki türü | ilk tahminde doğruluk | hep en sık cevap |
|---|---|---|
| bire bir (ülke ↔ başkent) | %74,5 | %1,8 |
| çoktan bire (ör. kişi → doğum yeri) | %34,2 | %23,9 |
| çoktan çoka (ör. ülke → komşusu) | %24,3 | %22,0 |
| doğum tarihi | %1,4 | %1,9 |

Aynı model başkentlerde dört soruda üçünü doğru cevaplarken, doğum tarihlerinde yüz sorudan yalnızca birini ya da ikisini biliyor; hep aynı tarihi yazsaydı daha iyi puan alırdı. Ağırlıklardaki bilgi düzgün dağılmış bir kütüphane değil; bazı raflar dolu, bazıları neredeyse boş.

## Doğruluk, kaç kez gördüğünün fonksiyonu

Peki hangi rafın dolu olacağını ne belirliyor? Bir ülkenin adı başkentiyle binlerce metinde yan yana geçer, çoğu insanın doğum tarihi ise birkaç metinde. Nikhil Kandpal ve arkadaşlarının ICML 2023'te sunduğu çalışma bu sezgiyi ölçtü ve en güçlü ipucunu orada buldu: **ön eğitim verisinde o olguyla ilgili kaç belge geçtiği**.

Sayım için metinlerde adı geçen kişi, yer ve kurumlar bir programla işaretleniyor (varlık bağlama, entity linking), sonra sorudaki ad ile cevaptaki adın **birlikte** geçtiği belgeler sayılıyor. Örneğin "Şair Dante hangi şehirde doğdu?" sorusu için Dante ile Floransa'nın birlikte geçtiği belgeler. Bu kaba bir gösterge: elle bakılan belgelerin beşte üçü soruyla gerçekten ilgiliydi, üçte biri tek başına cevaplamaya yetiyordu.

Kaba göstergeye karşın eğri net. 176 milyar parametreli bir modelin doğruluğu, ilgili belge sayısı 10'dan 10.000'e çıktığında yüzde 25'ten yüzde 55'in üzerine tırmanıyor. Bin kat belge, iki katın biraz üstünde doğruluk: kazanç her eklenen belgeyle değil, belge sayısı katlandıkça geliyor, kabaca her on katta on puan. Sıklık doğruluğa yalnız eşlik de etmiyor. 4,8 milyar parametreli bir model, seçilen soruların belgeleri silinip baştan eğitildiğinde bu soruların doğruluğu düştü.

Olguları kaç belgede geçtiklerine göre dizersen başta herkesin yazdığı az sayıda olgu, ardında her biri birkaç belgede geçen upuzun bir liste görürsün. Bu listeye **uzun kuyruk** (long tail) denir: tek tek nadir, toplamda çok. Şekil 1'in sol ucu orası.

![Yatay ekseni ön eğitim verisindeki ilgili belge sayısı, dikey ekseni doğruluk olan şematik bir grafik. Yatay eksen logaritmiktir; 1'den 1.000.000'a kadar her on katta bir etiket vardır. Küçük, orta ve büyük model için üç eğri soldan sağa yükselir; büyük model en üstte, küçük model en alttadır. Büyük model eğrisinde iki nokta işaretli: 10 belgede yüzde 25, 10.000 belgede yüzde 55. Noktalardan eksene kesikli kılavuzlar iner. 1 ile 100 belge arası uzun kuyruk diye gölgelenmiştir. Alttaki yazılar: modeli büyütmek eğriyi yukarı kaydırır ama sol uçtaki açığı kapatmaz; eğrilerin biçimi şematiktir, ölçülmüş olan iki işaretli değerdir.](assets/uzun-kuyruk-egrisi.svg "Şekil 1 — Doğruluk, olgunun kaç belgede geçtiğine bağlı")

Sol ucu yükseltmek için iki doğal çözüm akla geliyor ve ikisi de yavaş ilerliyor.

Birincisi daha çok veri. Derlemi beş katına çıkarırsan iki belgede geçen olgu on belgede geçer; yani nadir olan da artar. Ama eğri katlandıkça yükseldiği için beş kat, bir on katın ancak onda yedisidir (log₁₀ 5 ≈ 0,7). Yayındaki eğriden hesaplarsak bu ortalama 7, en nadir uçta yaklaşık 4 puan eder. Metni başka yerden toplamak da dengeyi değiştirmiyor. Farklı yöntemlerle toplanmış beş derlemde soruları belge sayısına göre dizince sıralamalar neredeyse aynı çıkıyor (sıra ilişkisi 0,87 ile 0,97 arasında; 1, tıpatıp aynı sıra demek). Bir derlemde az geçen olgu öbürlerinde de az geçiyor.

İkincisi daha büyük model. İlgili belgesi yüzden az olan sorularda, Şekil 1'dekinden başka bir soru kümesinde, modeli on kat büyütmek yaklaşık 5 puan getiriyor; 176 milyar parametreli model hâlâ yüzde 12 dolayında. Bu artış aynen sürseydi, cevabın geçtiği paragrafı okuyan bir insanın düzeyine gelmek için 10¹⁸'den, yani bir kentilyondan fazla parametre gerekirdi. O aralıkta kimse ölçüm yapmadı; sayı yalnız yolun uzunluğunu gösteriyor.

Bunlar 2023'ün modelleri. 2026'da yayımlanan bir ölçüm, en büyük modellerde açığın yer değiştirdiğini buldu. Gemini-3-Pro, Wikipedia'nın en az okunan beşte birlik dilimindeki maddelerden alınan olguların yüzde 94,5'ini ağırlıklarında taşıyor: olgunun geçtiği türden bir metni verince devamını doğru getiriyor. Olguyu biliyor sayılması içinse dört sorunun dördünü de doğru cevaplaması gerekiyor: iki ayrı sözle düz ("Bu kitabı kim yazdı?"), iki ayrı sözle tersinden ("Bu yazarın o yıl çıkan kitabı hangisi?"). Bunu, taşıdığı olguların yüzde 63,3'ünde başarıyor, en çok okunan dilimde 84,6'sında. Raf dolu, ama kitap her zaman bulunamıyor. Cevaptan önce adım adım düşünmek kaybın bir kısmını geri getiriyor, hepsini değil. Wikipedia'da maddesi bile olmayan olgular için bu ölçüm bir şey söylemiyor.

Büyütmenin hiç kapatamayacağı iki boşluk daha var: modelin hiç görmediği ve gördükten sonra değişen bilgi. Eğitim bitince ağırlıklar o günkü hâliyle donar. Senin sözleşmen eğitim metninde yoksa ilgili belge sayısı sıfırdır ve model ne kadar büyürse büyüsün sıfır kalır. Geçen ay değişen bir fiyatta durum daha aldatıcı: model eskisini defalarca okumuştur ve onu kendinden emin söyler. Yeni olguyu sonradan ağırlıklara yazmak da az kazandırıyor. 19\. makalede, eğitimden sonraki olayları soran bir kümede ince ayar doğruluğu 0,481'den 0,504'e çıkarmıştı; metni modelin önüne koymak 0,875'e.

Kandpal'ın çalışması aynı yolu nadir olgularda deniyor. Cevabın bulunduğu Wikipedia paragrafı elle seçilip modele verildiğinde eğri yukarı kaymakla kalmıyor, **yön değiştiriyor**: en yüksek doğruluk artık nadir sorularda. Paragrafları insan yerine sıradan bir sözcük araması bulduğunda da en çok nadir sorular kazanıyor. 20 milyar parametreli bir modele aramanın ilk üç paragrafı verilince en nadir sorularda doğruluk yüzde 4'ten yaklaşık 29'a çıkıyor, en sık sorularda 20 dolayında kalıyor (yayındaki grafikten okunan değerler). Modelin artık olguyu defalarca görmüş olması gerekmiyor, önündeki paragrafta bulması yetiyor.

## Bilgiyi dışarıda tutmak

Buradan çıkan fikir basit: bilgiyi ağırlıklara yazmak yerine dışarıda bir **dizinde** (index) tut. Dizin, metin parçalarını vektörleriyle birlikte saklayan ve soruya en yakın olanları hızla bulan bir depodur. Soru geldiğinde ilgili parçaları bul, modelin önüne koy, cevabı öyle yazdır.

Patrick Lewis ve arkadaşlarının NeurIPS 2020'de sunduğu çalışma bu düzene adını verdi: **getirmeyle güçlendirilmiş üretim** (retrieval-augmented generation, RAG). Çalışmanın kurduğu ayrım seri boyunca işimize yarayacak: **parametrik bellek** ağırlıklarda duran bilgidir, **parametrik olmayan bellek** ise dışarıdaki dizindir.

Düzenin üç parçası var. **Getirici**, 29\. makaledeki ikili kodlayıcıdır: soruyu bir vektöre çevirir ve önceden hesaplanmış vektörler arasında en yakın birkaç tanesini bulur. **Dizin**, bu çalışmada Aralık 2018 tarihli Wikipedia'dan kesilmiş yirmi bir milyon parçayı ve vektörlerini tutar. Parçalar yüz kelimeliktir ve birbiriyle örtüşmez; getirilen, belgenin bütünü değil bu parçalardır. **Üretici**, soruyu ve parçaları birlikte okuyup cevabı yazan dil modelidir.

Bugünün yaygın biçiminde bulunan parçalar soruyla aynı isteme konur ve model cevabı bir kez yazar. Kurulmuş bir örnek:

```
Soruyu yalnız aşağıdaki parçalara dayanarak cevapla.

[1] 1 Kasım'dan itibaren standart paketin aylık ücreti 480 liradır.
[2] Paket değişikliği bir sonraki fatura döneminde geçerli olur.
[3] Öğrenci indirimi standart pakette yüzde 20'dir.

Soru: Standart paketin aylık ücreti ne kadar?
```

Model bu fiyatı eğitimde hiç görmedi; birinci parçadan okuyor. 2020'deki ilk kurulum daha dolambaçlıydı. Her parçayla ayrı bir cevap üretiliyor, cevaplar getiricinin parçaya verdiği olasılıkla ağırlıklandırılıp toplanıyordu. Amaç eğitimdi: hangi parçanın doğru olduğu önceden bilinmediği için, doğru cevabı olası kılan parçanın puanı bu toplam üzerinden yükseltiliyor, getirici böyle öğreniyordu.

![Soldan sağa akan bir şema. Soru kutusundan çıkan ok soru kodlayıcısına, oradan 21 milyon parça vektörü tutan dizine gider. Dizinden çıkan üç ok parça 1, parça 2 ve parça 3 kutularına, onlardan çıkan üç ok tek bir istem kutusuna girer; kutuda "3 parça + soru" yazar. Soru kutusundan alttan dolanan ikinci bir ok da isteme bağlanır; üzerinde "sorunun kendisi de isteme girer" yazılıdır. İstemden modele, modelden cevaba birer ok gider. Alttaki iki satır: model istemi bir kez okur ve tek cevap yazar; dizin ağırlıklara dokunmadan değiştirilebilir, yeni metin aynı kodlayıcıdan geçer.](assets/rag-mimarisi.svg "Şekil 2 — Getirici, dizin ve üretici")

Şekil 2'de ortadaki kutunun ayrı bir özelliği var: ağırlıklar donduktan sonra da değiştirilebilir. Koşulu, yeni metinlerin aynı kodlayıcıdan geçmesi; yoksa vektörleri sorunun vektörüyle aynı uzayda durmaz ve yakınlık bir şey söylemez.

Bilgiyi dışarı taşımanın ne kazandırdığı, büyüklükler yan yana gelince görülüyor. Natural Questions kümesinde belge verilmeden (kapalı kitap) cevaplayan 11 milyar parametreli model yüzde 36,6 tam eşleşme alıyor; tam eşleşme, cevabın beklenen yazımla birebir aynı olması demek. Dizine bağlı 626 milyon parametreli düzen yüzde 44,5'e çıkıyor. Ona yakın boyda, belgesiz bir model 28,9'da. Yani bilgiyi dışarıda tutan küçük model, içinde tutan büyük modeli geçiyor. Bilgi yok olmadı, yer değiştirdi: 29\. makalede hesapladığımız 65 gigabaytlık vektörler artık ağırlıkların dışında duruyor.

Cevabı kendisi yazmayıp parçadan kesip alan (extractive) bir sistem aynı kümede yüzde 41,5'te kalıyor. Kendi yazan modelin bir üstünlüğü şurada görülüyor: getirilen parçaların **hiçbirinde** cevap birebir geçmediğinde de soruların yüzde 11,8'ini biliyor, kesip alan sistem ise orada sıfır alır. Bir kısmını parçalardaki ipuçlarından çıkarıyor, bir kısmını zaten ağırlıklarında taşıyor olabilir; ölçüm ikisini ayırmıyor.

Getiricinin seçimi de sonucu değiştiriyor. Ayrı bir deneme kümesinde öğrenilen getirici yerine sözcük eşleşmesi konduğunda tam eşleşme yüzde 44,0'dan 31,8'e düşüyor. Bir iddianın doğru olup olmadığına karar verilen başka bir görevde ise ikisi neredeyse eşit, sözcük eşleşmesi bir puan kadar önde. Yazarlar bunu iddiaların kişi ve yer adlarıyla dolu olmasına bağlıyor. Hangi getiricinin uyduğu, göreve bağlı bir ölçüm sorusudur.

## Dizini değiştirmek

Parametrik olmayan belleğin iddiası, bilginin dizinle birlikte değişebileceğiydi. Aynı çalışma bunu doğrudan sınıyor. Araştırmacılar iki ayrı dizin kuruyor: biri 2016 tarihli Wikipedia'dan, öbürü 2018 tarihli olandan. Sonra bu iki tarih arasında görevi değişmiş **82 dünya lideri** seçip her birini "şu makamdaki kişi kimdir" biçiminde soruyorlar. Model aynı model; değişen tek şey hangi dizine bağlandığı.

| soru dönemi | 2016 dizini | 2018 dizini |
|---|---|---|
| 2016 liderleri | %70 | %12 |
| 2018 liderleri | %4 | %68 |

Köşegendeki yüksek sayılarla köşegen dışındaki düşük sayılar aynı şeyi söylüyor: aynı ağırlıklar, iki ayrı dizinle iki ayrı yılın cevabını veriyor. Bunun için tek bir eğitim adımı atılmadı. Doğru dizinle bile on liderden üçü yanlış; dizin bilgiyi ulaşılır kılar, bulunup okunacağını garanti etmez.

18\. makalede tek bir olguyu ağırlıkların içinde düzeltmenin ne kadar belirsiz bir iş olduğunu görmüştük: olgunun yerini bulmak bile nereye yazılacağını söylemiyordu. Burada dizindeki metni değiştirip yeni vektörünü hesaplamak yetiyor. Kodlayıcının kendisini değiştirirsen iş büyür, bütün vektörler baştan hesaplanır; 29\. makaledeki yirmi bir milyon parçada bu, sekiz kartla yaklaşık 8,8 saatti. Parametrik olmayan belleğin doğruluktan sonraki ikinci kazancı bu **düzenlenebilirliktir**.

## Ne zaman zarar veriyor

Buraya kadarki ölçümler getirmenin her zaman kazandırdığını düşündürebilir; öyle değil.

Alex Mallen ve arkadaşlarının ACL 2023'te sunduğu çalışma, az tanınandan çok tanınana uzanan kişi, yer ve eserler üzerine 14 bin soruluk bir küme kurup her soruyu iki kez soruyor: getirme ile ve getirme olmadan. Sonra soruları en büyük modelin, GPT-3 davinci-003'ün, iki cevabına göre dört öbeğe ayırıyor ve her öbekte getirilen ilk parçanın cevabı içerme oranına, yani **bulma** oranına bakıyor.

![Dört gözlü bir tablo. Satırlar modelin tek başına doğru ya da yanlış cevap verdiği soruları, sütunlar getirmeli düzenin doğru ya da yanlış cevap verdiklerini gösterir. Üst satır: ikisi de doğru, yüzde 24, bulma 0,83; getirmeli yanlış, yüzde 10, bulma 0,14, vurgulu, "getirme zarar verdi". Alt satır: getirmeli doğru, yüzde 17, bulma 0,88, vurgulu, "getirme kazandırdı"; ikisi de yanlış, yüzde 49, bulma 0,11. Kenar toplamları: tek başına doğru yüzde 34, yanlış yüzde 66; getirmeli doğru yüzde 41, yanlış yüzde 59. Altta: iki vurgulu gözün farkı yöntemde değil, getirmenin o soruda tutup tutmamasında; genel ortalama bulma oranı 0,42.](assets/getirme-fayda-zarar.svg "Şekil 3 — Getirmenin kazandırdığı ve kaybettirdiği sorular")

Toplamda getirme kazandırıyor: doğru cevaplar yüzde 34'ten 41'e çıkıyor. Ama Şekil 3'ün sağ üst gözünde, soruların yüzde 10'unda, modelin zaten doğru bildiği bir cevabı bozuyor. O gözde bulma oranı 0,14, kazanç gözünde 0,88.

Zararın nereden geldiğini görmek için yalnız modelin tek başına bildiği soruları, yani üst satırı al ve getirilen parçaya göre ikiye ayır. Parça cevabı taşımıyorsa korunan doğru 24 × 0,17 ≈ 4,1 puan, bozulan 10 × 0,86 = 8,6 puandır: doğruların yaklaşık üçte ikisi gidiyor. Parça cevabı taşıyorsa korunan 24 × 0,83 ≈ 19,9, bozulan 10 × 0,14 = 1,4 puandır: on beşte biri gidiyor. Hesap bizim, tablodaki yuvarlanmış sayılardan.

Bildiği bir cevabı model neden bırakıyor? 21\. makalede kurduğumuz gibi getirilen metin soruyla aynı dizide durur; modele "bunu yok say" diyecek ayrı bir kanal yoktur, bu yüzden parça cevabı etkiler. Ne kadar etkileyeceği ise belli değildir ve model iki yönde yanılabilir. Cevabı taşımayan parçaya uyup bildiğini bozabilir; ya da doğru parça önündeyken ezberine dönebilir.

İlk tehlikeye karşı çalışmanın önerisi **uyarlanabilir getirme**: soruda adı geçen kişi ya da yer yeterince tanınıyorsa (ölçü, Wikipedia sayfasının görüntülenme sayısı) modelin kendi cevabına güven, değilse dizine başvur. En iyi kurulum, tanınan adlarda modele önce kendi bildiğini kısa bir metin olarak yazdırıp cevabı ondan istiyor, ötekilerde dizine gidiyor. Doğruluk böyle yüzde 46,5'e, her soruya aynı davranan en iyi yöntemin 5,3 puan üstüne çıkıyor. Hazır bir düğme değil bu: popülerlik eşiği her ilişki türü için ayrıca ayarlanıyor. 10 milyar parametrenin altındaki modellerde kazanç da küçük, çünkü güvenilecek bilgileri az ve neredeyse her soruda aramak zorundalar.

## Neyi çözmüyor

Getirme uydurmayı bitirmiyor, denetlenebilir kılıyor: artık cevabın karşılaştırılacağı bir metin var. Denetlenebilir olmak, çözülmüş olmak değil.

**Model getirileni okumayabilir.** Shayne Longpre ve arkadaşlarının EMNLP 2021'de sunduğu çalışma bunu ölçmek için basit bir düzenek kuruyor: modelin doğru cevapladığı soruları alıp metindeki cevabı aynı türden başka bir adla değiştiriyor ve modelin hangisini söylediğine bakıyor. "ABD Birinci Dünya Savaşı'nda kiminle savaştı?" sorusunun metnindeki "Almanya" ifadesi "Tayvan" ile değiştirildiğinde model hâlâ "Almanya" diyorsa, önündeki metni değil ezberini okuyor demektir.

Soru-cevap eğitiminde gördüğü sorularda model eski cevaba sık dönüyor: Natural Questions ile eğitilen yüzde 20, NewsQA ile eğitilen yüzde 75 oranında. Cevabı eğitimde hiç geçmemiş yeni sorularda bu pay yüzde 1'e ve 17'ye iniyor. Bir cevap ne kadar iyi ezberlenmişse belge onu o kadar zor değiştiriyor.

Modelin parçaya ne kadar bakacağını da eğitim belirliyor. Yazarlar bunu **ezber oranıyla** ölçüyor: eski cevabın, eski ve yeni cevapların toplamı içindeki payı. Yüz soruda 20 kez eski, 47 kez metindeki yeni cevabı, 33 kez başka bir şey söyleyen modelin ezber oranı 20 ÷ 67, yaklaşık yüzde 30'dur. Eğitimde hep cevabı kesin taşıyan parçayı (altın belge) gören modelde bu oran yüzde 4. Getiricinin birinci sıradaki parçasıyla eğitilende 20. Yüzüncü sıradakiyle eğitilende 77, çünkü o parçaların yalnız yirmide birinde cevap var; model parçaya bakmanın boşuna olduğunu öğreniyor.

Aynı modellerde ezber oranı boyla da artıyordu. Bunu bugünün büyük modellerine taşıma: ICLR 2024'te sunulan bir çalışma, ezberle çelişen metin tutarlı yazıldığında ChatGPT ve GPT-4 gibi modellerin çoğunlukla metne uyduğunu buldu. Senin sisteminde hangisinin geçerli olduğunu ölçmen gerekir.

**Getirilen her belge yardımcı değil.** Getirici benzerliğe bakar, doğruluğa bakmaz. Florin Cuconasu ve arkadaşlarının SIGIR 2024'te sunduğu çalışma getirilen parçaları dört türe ayırıyor: altın belge, cevabı içeren başka belgeler, soruyla ilgili görünen ama cevabı taşımayan **dikkat dağıtıcı** belgeler ve tamamen ilgisiz rastgele belgeler. Çalışmanın örneği açıklayıcı: Napolyon'un atının rengi soruluyorsa, eşinin atının rengini anlatan parça doğru bir bilgidir ve soruya çok benzer, yalnız bu sorunun cevabı değildir.

Etkisi büyük. Altın belge tek başına verildiğinde Llama 2'nin 7 milyar parametreli modeli soruların yüzde 56'sını biliyor. Altın belge sorunun hemen yanında dururken önüne dört dikkat dağıtıcı konunca yüzde 38'ini, dört rastgele belge konunca yüzde 52'sini. Altın belge sorudan en uzağa alınınca bu sayılar 27'ye ve 31'e iniyor; orada rastgele belgeler de neredeyse aynı kadar bozuyor. Bir getirme hattını değerlendirirken doğru parçanın gelip gelmediğine bakmak yetmez; yanında neyin geldiğine ve istemin neresinde durduğuna da bak.

Aynı çalışmanın çok konuşulan bir bulgusu daha var: istemin başını rastgele metinle doldurmak, bir düzende doğruluğu yüzde 18,7'den 25,3'e çıkardı. Yazarlar nedenini kesin olarak açıklayamadı, aynı yıl başka bir ekip de rastgele belgelerden bir kazanç bulamadı. "İsteme gürültü ekle" diye bir tavsiye buradan çıkmaz.

## Getirmenin disiplini

**Önce soruyu tart.** Cevap herkesin yazdığı bir olguysa model onu büyük olasılıkla biliyordur ve gereksiz bir parça yalnız risk ekler. Az tanınan, sonradan değişen ya da yalnız senin dosyalarında bulunan bilgide dizine git.

**Değişen bilgiyi dizinde güncelle.** Yeni metni eklerken eskisini de kaldır. İkisi soruya aynı ölçüde benzer ve getirici hangisinin güncel olduğunu bilmez.

**Yanlış cevapta iki ayrı yere bak.** Cevabı taşıyan parça geldi mi? Gelmediyse sorun getiricide ya da dizindedir. Geldiyse model onu okumamış ya da yanındaki parçaya kapılmıştır. İlkini daha iyi bir model çözmez, ikincisini daha iyi bir arama tek başına çözmez.

### Sırada ne var

Soruya benzeyen ama cevabı taşımayan bir parça listenin başına nasıl çıkıyor? Bunu anlamak için getiricinin puanı nasıl verdiğine bakmak gerekiyor; sıradaki yazı 29\. makalede yalnız adını andığımız sözcük eşleşmesinin içini açıyor.

## Kaynakça

- Petroni, F., Rocktäschel, T., Riedel, S., Lewis, P., Bakhtin, A., Wu, Y. & Miller, A. (2019). *Language Models as Knowledge Bases?*. EMNLP-IJCNLP 2019, s. 2463–2473. [Bağlantı](https://aclanthology.org/D19-1250/)
- Kandpal, N., Deng, H., Roberts, A., Wallace, E. & Raffel, C. (2023). *Large Language Models Struggle to Learn Long-Tail Knowledge*. ICML 2023, PMLR 202, s. 15696–15707. [Bağlantı](https://proceedings.mlr.press/v202/kandpal23a.html)
- Calderon, N., Ben-David, E., Gekhman, Z., Ofek, E. & Yona, G. (2026). *Empty Shelves or Lost Keys? Recall Is the Bottleneck for Parametric Factuality*. ICML 2026. [Bağlantı](https://arxiv.org/abs/2602.14080)
- Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., Küttler, H., Lewis, M., Yih, W., Rocktäschel, T., Riedel, S. & Kiela, D. (2020). *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html)
- Mallen, A., Asai, A., Zhong, V., Das, R., Khashabi, D. & Hajishirzi, H. (2023). *When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories*. ACL 2023, s. 9802–9822. [Bağlantı](https://aclanthology.org/2023.acl-long.546/)
- Longpre, S., Perisetla, K., Chen, A., Ramesh, N., DuBois, C. & Singh, S. (2021). *Entity-Based Knowledge Conflicts in Question Answering*. EMNLP 2021, s. 7052–7063. [Bağlantı](https://aclanthology.org/2021.emnlp-main.565/)
- Xie, J., Zhang, K., Chen, J., Lou, R. & Su, Y. (2024). *Adaptive Chameleon or Stubborn Sloth: Revealing the Behavior of Large Language Models in Knowledge Conflicts*. ICLR 2024. [Bağlantı](https://arxiv.org/abs/2305.13300)
- Cuconasu, F., Trappolini, G., Siciliano, F., Filice, S., Campagnano, C., Maarek, Y., Tonellotto, N. & Silvestri, F. (2024). *The Power of Noise: Redefining Retrieval for RAG Systems*. SIGIR 2024, s. 719–729. [Bağlantı](https://dl.acm.org/doi/10.1145/3626772.3657834)
- Leto, A., Aguerrebere, C., Bhati, I., Willke, T., Tepper, M. & Vo, V. A. (2024). *Toward Optimal Search and Retrieval for RAG*. NeurIPS 2024 ATTRIB Çalıştayı. [Bağlantı](https://arxiv.org/abs/2411.07396)
