---
article_id: article_cca9681e-46dc-4113-8aea-5deeffcab68b
title: "Bilgi Parametrelerde Nasıl Durur? Model Hafızası"
slug: bilgi-parametrelerde-nasil-durur-model-hafizasi
category: models-and-training
level: intermediate
reading_order: 18
summary: "Bir model bildiği bir olguyu nerede tutar, ne kadarını sığdırır ve neden bazen yalnız bir yönden söyleyebilir? Olgunun geçtiği yeri bulmanın onu düzeltmeye neden yetmediğini ve yer dolunca ezbere ne olduğunu da gösteriyor."
tags:
  - model-hafizasi
  - ezber
  - genelleme
  - bilgi-kapasitesi
  - model-duzenleme
content_hash: sha256:6e8e6450875b8cab8026da0120d64eda503824f392604bb5d9521e7ac5b3b913
classification_version: 1
classification_batch: 3
revised_at: "2026-12-24"
revision_note: "Üç yanlış düzeldi: olgu tek bir anahtar-değer çiftinde durmaz, birçok katmanın toplamıdır; 3,6 bit küçük modellerde ölçüldü; yer darlığı genellemenin tek nedeni değildir."
---
## Defterden ağırlığa

"Türkiye'nin başkenti" yazıp bıraktığında model "Ankara" diye sürdürür. 17\. makalede modellerin olgusal bilgiyi ağırlıklı olarak ön eğitimde edindiğini, bilmediği bir şeyi sonradan ince ayarla öğretmenin ise uydurmayı artırabildiğini gördük. O hâlde "Ankara", ön eğitim sırasında ağırlıkların bir yerine yazıldı. Nereye?

İlk aday, 4\. makaledeki embedding defteri. Orada her token'ın eğitimle yazılmış bir satırı var; kral ile kraliçe arasındaki ilişki bile iki satırın farkında görünebiliyordu. Yani defter olgulardan büsbütün boş değil, ama bildiklerinin çoğu oraya sığmaz. "Türkiye" satırı, kelimenin hangi sözlerle yan yana geldiğinden yazımına kadar her şeyi aynı sınırlı sayıda rakamla taşır. Birkaç token'a bölünen adların, örneğin çoğu kişi adının, kendine ait bir satırı da yoktur. Üstelik satır, ne sorulursa sorulsun aynıdır: "Türkiye'nin başkenti" ile "Türkiye'nin nüfusu" aynı satırdan yola çıkar, cevapları birbirinden ayıran sonraki hesaptır.

O hesabın ağırlıkları Transformer bloklarında durur. 7\. makalede saydığımız blokta ağırlıkların üçte biri dikkatte, üçte ikisi ileri beslemeli katmandaydı. O üçte iki ne yapıyor?

## İleri beslemeli katman bir bellektir

Mor Geva ve arkadaşları 2021'de bu katmanı bir **anahtar-değer belleği** (key-value memory) olarak okumayı önerdi. Katmanın iki matrisi var. Birincisinin her satırı bir **anahtar** gibi davranır: gelen vektörle nokta çarpımı alınır, sonuç eşiği aşmıyorsa tepki sıfırdır. İkinci matristeki eş satır ise bir **değerdir**: anahtar ne kadar tepki verdiyse, o ölçüde vektöre eklenir.

Küçük sayılarla kuralım. Vektörün yalnız iki sayısı olsun; ilki "Türkiye'ye özgü", ikincisi "ülke" anlamını taşısın. Anahtar satırı (1; 1), eşik 1 olsun. "Türkiye" vektörü (1; 1) gelince tepki 1 × 1 + 1 × 1 − 1 = 1 çıkar. "Almanya" vektörü (0; 1) gelince 0 × 1 + 1 × 1 − 1 = 0, satır susar. Bu anahtarın eşi olan değer satırı "Ankara" yönünü gösteriyorsa, Türkiye'nin vektörüne Ankara bilgisi eklenir, Almanya'nınkine hiçbir şey eklenmez. Gelen vektörde Ankara yoktu; satırın ağırlığından geldi. Sayıları örnek için biz seçtik. 7\. makaledeki blokta böyle 2.048 satır çifti yan yana çalışır.

"Anahtar" ve "değer" adları 6\. makaledekilerle karışmasın. Orada ikisi de cümledeki token'lardan o anda hesaplanıyordu. Burada ikisi de eğitimde yazılmış ağırlık satırlarıdır ve hangi cümle gelirse gelsin aynı kalır. Dikkat bağlamdan okur, bu katman ağırlıktan.

Çalışma, 16 katmanlı bir modelde 160 anahtarın neye tepki verdiğini elle inceledi. Alt katmanlardaki anahtarlar çoğunlukla yüzeysel örüntülere (girdinin belirli bir sözcükle bitmesi gibi), üst katmanlardakiler anlamsal örüntülere (televizyon dizileri gibi) tepki veriyordu. Üst katmanlarda değer satırları da o örüntünün ardından gelmesi muhtemel token'ları öne çıkarma eğilimindeydi.

![Soldan sağa akış. "Türkiye, isim okundu" kutusundan üç anahtar satırına ok gider. "Türkiye" anahtarının tepkisi 1, "televizyon dizileri" anahtarınınki 0, "Karadeniz'e kıyısı olan ülke" anahtarınınki 0,5. Her anahtarın karşısında değer satırı durur: Ankara; dizi, sezon; Karadeniz. Tepkisi sıfır olan orta satır soluk çizilmiştir. Sağdaki kutuda vektöre eklenen toplam yazar: 1 × Ankara artı 0,5 × Karadeniz. Alt not: katmanın eklediği şey, tepki veren satırların toplamıdır; sayılar örnek için seçildi.](assets/anahtar-deger-bellegi.svg "Şekil 1 — Anahtar tepki verir, değer eklenir")

Bir ileri beslemeli katmanın çıktısı tek bir anahtar-değer çiftinin cevabı değil, tetiklenen belleklerin **bileşimidir**; Şekil 1'de iki satır birden katkı veriyor. Bileşim katmanlar boyunca da sürer: 7\. makalede tanıştığımız artık bağlantılar sayesinde her katmanın çıktısı bir öncekinin üstüne eklenir. Yani bir olgu tek bir yerde "yazılı" durmaz, birden çok katmanın katkısının toplamında oluşur.

"Türkiye'nin başkenti" istemine dönelim. Model ismi okuduğunda birçok katmanda bazı satırlar tepki verir ve vektöre Türkiye hakkında bilinenleri ekler: Ankara, lira, Karadeniz. Ardından gelen "başkenti" sözü, bunlardan hangisinin sıradaki tahmine taşınacağını belirler; taşımanın çoğunu dikkat yapar. Bu sırayı Geva ve arkadaşlarının 2023 tarihli başka bir çalışması ölçtü. GPT-2'de alt katmanlardaki ileri beslemeli hesap susturulunca, isim vektörünün öne çıkardığı token'lar arasında o isimle ilgili olanların payı ortalama yüzde 88 azaldı. Demek ki eklenenlerin çoğu bu katmanlardan geliyor. Hepsi değil: embedding satırları ile dikkat ağırlıkları da pay taşır. Birazdan göreceğimiz kapasite deneyinde, ileri beslemeli katmanı hiç olmayan modeller bile bolca tekrar edilen olguları saklayabildi.

## Bir olgunun yerini bulmak

Belirli bir olgu modelin neresinden geçiyor? Kevin Meng ve arkadaşları 2022'de bunu ölçen bir deney kurdu; adı nedensel izleme (causal tracing). İstem, "Türkiye'nin başkenti ___" gibi cevabı sonda bekleyen bir cümledir ve üç kez çalıştırılır.

Önce istem olduğu gibi verilir ve bütün ara hesaplar kaydedilir. Sonra aynı istem, ismin token'ları bozularak verilir: "Türkiye"nin vektörüne gürültü eklenir, "başkenti" yerinde durur. Model neyin sorulduğunu görür ama kimin sorulduğunu göremez, doğru cevabın olasılığı düşer. Üçüncü koşuda gürültü yerinde kalır, bu kez birinci koşudan **tek bir ara hesap** geri konur. Doğru cevabın olasılığı ne kadar geri dönüyorsa, o noktadaki bilgi cevap için o kadar yeterlidir. Dönmemesi ise noktanın önemsiz olduğunu göstermez; bilgi birkaç noktaya bölünmüş olabilir. İşlem bütün katmanlar ve konumlar için yinelenince bir harita çıkar. Bu sırada ağırlıklara hiç dokunulmaz. Ölçülen, bilginin bu cümle okunurken nereden geçtiğidir.

1,5 milyar parametreli GPT-2 XL'de doğru cevabın olasılığı ortalama yüzde 27'ydi, isim bozulunca yüzde 8,5'e indi. İsmin son token'ında, on beşinci katman dolayındaki vektör tek başına geri konunca yüzde 15'e çıktı. O vektör, kendisinden önceki bütün katmanların eklediklerini taşır. Tek bir ileri beslemeli katmanın çıktısı geri konduğunda ise çoğu zaman neredeyse hiçbir şey değişmedi; art arda on katmanınki birlikte konunca olasılık yine yüzde 15'e ulaştı. Harita ismin son token'ını ve **orta katmanlardaki ileri beslemeli modülleri** gösteriyordu, ama tek bir modülü değil: her biri azar azar ekliyordu.

Yazarlar bir de müdahale denedi. Anahtar-değer okuması doğruysa, ismi tanıyan anahtara bağlı değeri değiştirmek cevabı da değiştirmeli. Orta katmanlardan birinin ikinci matrisine, tek bir yön boyunca küçük bir düzeltme (rank-bir güncelleme) eklediler. Bir olguyu böyle, modeli baştan eğitmeden değiştirmeye **model düzenleme** (model editing) denir. Yeni cevap, soru başka sözcüklerle sorulduğunda da denemelerin yüzde 96'sında eskisinin önüne geçti; benzer isimlerin cevabı büyük ölçüde yerinde kaldı.

Buradan makul görünen bir beklenti doğdu: olgunun geçtiği yeri bulursan, onu nereden düzelteceğini de bulmuş olursun.

## Yeri bilmek düzenlemeyi bilmek değildir

Beklenti tutmadı. Peter Hase ve arkadaşları 2023'te GPT-J modelinde 652 olguyu tek tek izledi, sonra her birini farklı katmanlardan düzeltmeyi denedi. Orta katmandan düzeltme çalışıyordu, ama denenen dokuz katmanın sekizinden de neredeyse aynı başarıyla çalışıyordu. İzlemenin sonucu hangisinin daha iyi olduğunu söylemiyordu: düzeltmenin ne kadar tuttuğundaki farkların yüzde 94,7'sini katmanın hangisi olduğu tek başına açıklıyor, izleme sonucunu eklemek bunu yalnız 94,8'e çıkarıyordu.

Bu nasıl olabilir? Cevap bir toplamsa, toplamı herhangi bir teriminden değiştirebilirsin. Uydurma sayılarla: "Ankara"nın puanına üç katman sırayla 2, 3 ve 1 eklesin; toplam 6, en yakın rakip 4 olsun. En çok ekleyen ortadaki katmandır, izleme de onu gösterir. Şimdi ortadakine hiç dokunmadan birinci katmanın katkısını 2'den −1'e çek. Toplam −1 + 3 + 1 = 3 olur ve rakip öne geçer. Yazarların önerdiği açıklama da bu yönde: bilgi katmanlar boyunca birikir, bir katmandaki değişiklik ötekilerin eklediğini bastırabilir. Bunu ayrıca sınamış değiller.

Nedensel izleme yanlış değil, bir olgunun **akışını** doğru ölçüyor. Tutmayan, bu ölçümden "öyleyse müdahale de oraya yapılmalı" sonucunu çıkarmak. Yazarların kendi ifadesiyle bu, sezgiye aykırı bir sonuç: bir modelin nasıl çalıştığını daha iyi anlamak, onu nasıl değiştireceğini bilmek anlamına her zaman gelmiyor.

Modelin yanlış ya da eskimiş bir olgusunu baştan eğitmeden düzeltmek isteyen, düzeltmenin **nereye** uygulanacağını izleme haritasından okuyamaz; katmanları deneyip ölçerek seçer. Modelin içine bakma araçlarının neyi söyleyip neyi söyleyemediği 74–77\. makalelerin konusu. Onların bulguları da kendiliğinden bir mühendislik reçetesine dönüşmüyor.

## Kaç bit sığar?

Bir modelin ağırlıkları ne kadar bilgi tutabilir? Saymak için birim gerek. Bir **bit**, bir evet/hayır sorusunun cevabıdır. Yaklaşık 200 ülke başkentinden doğru olanı bulmak için adayları her soruda yarıya indirirsen yedi sekiz soru yeter; yani bu cevap yedi sekiz bittir.

Zeyuan Allen-Zhu ve Yuanzhi Li'nin ICLR 2025'te sunduğu çalışma, modelleri içeriği baştan sona bilinen uydurma bilgilerle eğitti. Bilgi, (ABD, başkent, Washington D.C.) gibi üçlülerden oluşuyordu. Modelin doğru değerlere verdiği olasılıktan, ağırlıklarda en az kaç bit durduğunu hesapladılar. Her bilgi parçası eğitimde yaklaşık 1000 kez görüldüğünde sonuç **parametre başına 2 bit** çıktı. 100 kez görüldüğünde 1 bite indi: seyrek geçen olgu, yer olsa da zayıf yazılıyor. 2 bitlik tavan, her ağırlık yalnız 8 bitle yazıldığında (int8) bile korunuyor. Bu ölçüyle başkent cevabı kabaca dört parametrelik yer tutar.

Ölçülen modellerin en büyüğü yarım milyar parametreliydi. Oran daha büyüklerde de tutarsa, 7 milyar parametreli bir model 7×10⁹ × 2 = 14 milyar bit saklayabilir. Bayta çevirelim: 14×10⁹ ÷ 8 = 1,75×10⁹ bayt, kabaca 1,75 gigabayt. Çalışmadaki uydurma biyografilerin her biri yaklaşık 47,6 bit tuttuğuna göre, bizim hesabımızla 14 milyar ÷ 47,6 ≈ 294 milyon biyografi eder. Yazarların tahminine göre bu, İngilizce Wikipedia ile ders kitaplarının toplamındaki bilgiyi aşıyor.

John Morris ve arkadaşlarının ICML 2026'da sunduğu çalışma aynı soruyu olgularla değil, ezberle sordu. Bir modelin veriden aldığı bilgi iki türlüdür: tek tek örneklere özgü olan (ezber) ve veriyi üreten genel örüntüye ait olan (genelleme). İkisini ayırmak için modele rastgele dizilmiş token'lar verdiler. Rastgele dizide öğrenilecek ortak örüntü yoktur; modelin o diziler hakkında bildiği her şey ezberdir. Diziler çoğaldıkça bu bilgi bir noktada artmayı bıraktı ve tavan ortaya çıktı: en çok 20 milyon parametreli küçük modellerde parametre başına yaklaşık 3,6 bit. 2 ile 3,6 çelişmiyor, biri olguları, öbürü rastgele dizileri sayıyor. İkisi de kontrollü deney koşullarına bağlı, evrensel bir sabit değil. Ortak dersleri şu: kapasite sonludur ve ölçülen aralıkta parametre sayısıyla kabaca doğru orantılı büyür.

Bu sayılar, modelin eğitim verisini olduğu gibi saklayamayacağını göstermeye yeter. 9\. makaledeki Llama 3 modeli 405 milyar parametre taşıyor ve 15,6 trilyon token gördü. Parametre başına 2 bitle kapasitesi 4,05×10¹¹ × 2 ÷ 8 ≈ 1,01×10¹¹ bayt, kabaca 101 gigabayt eder. Her token en az bir bayt tutar, dolayısıyla eğitim verisi en az 15,6 terabayttır. Oran 15.600 ÷ 101 ≈ 154; 3,6 bitle hesaplarsan 86. Karşılaştırma kaba, çünkü metin sıkıştırılabilir ve olgu bitiyle metin baytı aynı birim değildir. Yine de yüz kat dolayındaki fark, verinin büyük kısmının ya atıldığını ya da örüntüye dönüştüğünü söylüyor.

## Kapasite dolunca ne oluyor

Yer bu kadar darsa, bir model eğitim metnini nasıl kelimesi kelimesine üretebiliyor? 8\. makalede modelin eğitim verisini bir veritabanı gibi saklamadığını, ama "hiçbir şey ezberlemez" demenin de yanlış olduğunu görmüştük: Nicholas Carlini ve arkadaşları, 6 milyar parametreli GPT-J'nin eğitim derlemi The Pile'ın en az yüzde 1'ini birebir üretebildiğini ölçmüştü. İkisini bağdaştıran, yerin neye harcandığıdır.

2\. makaledeki on katsayılı eğriyi hatırla. On noktayla eğitildiğinde hepsinden geçiyor, gürültüyü de kopyalıyordu; eğitim hatası sıfırdı. Kendi denememizde aynı eğriye bin nokta verdik. Artık her noktaya ayıracak katsayısı yok: eğitim hatası sıfırdan gürültünün düzeyine, 0,25'e çıktı, test hatası da yaklaşık 0,25'e indi. Katsayı sayısı aynı kaldı, ama eğri tek tek noktaları tutmak yerine hepsinin ortak biçimini izledi.

Dil modelinde de aynı değiş tokuş işler. Aynı bitler ya tek bir örneği ya da pek çok örnekte işe yarayan bir örüntüyü tutar. Veri azken ikisine de yer vardır. Veri, ağırlıklardaki yere sığmayacak kadar çoğalınca bitleri ortak örüntüye ayırmak toplam kaybı daha çok düşürür ve eğitim ağırlıkları oraya kaydırır. Ezber bu yüzden tavanda kalmaz, geriler (Şekil 2). Morris ve arkadaşları bunu gerçek metinle de gördü: veri büyüdükçe toplam ezber önce arttı, kapasite aşılınca azaldı. Bu deneydeki en büyük model yaklaşık 19 milyon parametreliydi.

![Yatay eksen eğitim verisi miktarı, dikey eksen ezberin bit olarak büyüklüğü. Kesikli yatay çizgi kapasite tavanıdır: parametre sayısı çarpı parametre başına bit. Ezber eğrisi tavana doğru yükselir, "kapasite dolar" yazan dikey çizgide en yüksek noktasına varır, sonra sürekli iner. Çizginin solundaki bölgede "her örneği ayrı tutar", sağındaki bölgede "ortak örüntüyü kullanır" yazar. Alt notlar: eğrinin biçimi şematiktir; geçiş en çok yaklaşık 19 milyon parametreli modellerde ölçüldü.](assets/kapasite-ve-genelleme.svg "Şekil 2 — Kapasite dolunca ezber geriler")

Aynı hesap, hangi metnin yine de birebir kalabildiğini anlatır. 8\. makaledeki 61 kelimelik cümle, C4 derleminde 60.000'den fazla kez geçiyordu. Onu bir kez saklamak 60.000 yerde kaybı düşürür; tek kez geçen bir paragrafı saklamak bir yerde. Bu çıkarımın ölçülmüş karşılığı da var. Johnny Wei ve arkadaşlarının 2025 tarihli Hubble çalışması, 1 ve 8 milyar parametreli modellerin eğitim verisine 256 keze kadar yinelenen metinler ekledi. Yineleme arttıkça ezber arttı; derlem 100 milyar token'dan 500 milyara çıkınca, aynı sayıda yinelenen metin daha zayıf ezberlendi. Aynı bütçeyle daha çok veri okutmanın bir yan etkisi de budur: her bir metnin payı küçülür.

Carlini ve arkadaşları ezberi artıran üç etken ölçtü: modelin **boyu**, bir metnin veride kaç kez **tekrarlandığı** ve modele o metnin başından ne kadarının verildiği, yani **bağlamın uzunluğu**. Üçünde de ilişki log-doğrusal: etken on katına çıktıkça birebir çıkan pay yaklaşık aynı miktarda artıyor. On kat büyük model, sınanan dizilerin 19 puan fazlasını aynen sürdürdü. İki kat büyük model iki kat ezberlemez.

Buradan "genellesin istiyorsan modeli küçük tut" sonucu çıkmaz. Yer darlığı genellemeye zorlayan nedenlerden biridir, tek neden değil; büyük ağlar yer varken de ortak örüntüyü öğreniyor. 96\. makaledeki deneyde, rastgele etiketleri bile eksiksiz ezberleyebilen bir ağ, gerçek etiketlerle eğitildiğinde hiç görmediği görüntülerin yüzde 85,75'ini doğru bildi. Ezberin değerlendirmeye etkisi, yani modelin bir sınav sorusunu bildiği için değil gördüğü için doğru cevaplaması, 72\. makalenin konusu.

## Geri çağırmanın kırılganlığı

2023'teki GPT-4, ünlülerin anne babasını soran soruların yüzde 79'unu doğru cevapladı. Lukas Berglund ve arkadaşları modelin doğru bildiği bu 1573 çifti alıp soruyu çevirdi: şu kişinin çocuğu kim? Başarı yüzde 33'e düştü. Model, bir yönden bildiği her üç çiftin ikisine öbür yönden ulaşamadı.

GPT-4'ün eğitim verisi bilinmediği için yazarlar asıl sınamayı uydurma olgularla yaptı. "Uriah Hawthorne, Abyssal Melodies'in bestecisidir" gibi "A, B'dir" biçimindeki cümlelerle eğitilen model, "B, A'dır" yönünü kendiliğinden öğrenmedi: ters sorulduğunda doğru ismin olasılığı, rastgele bir ismin olasılığından yüksek bile çıkmadı. Bilgi ince ayarla verilmişti, ama sorun kanal değildi. Aynı modeller düz yönü cevaplayabiliyordu ve etki farklı model boylarında ve ailelerinde tekrarlandı. Allen-Zhu ile Li de aynı günlerde, uydurma biyografilerle sıfırdan eğittikleri modellerde aynı sınırı buldu: bilgi ters sırayla da yazılmadıkça ters soru cevapsız kaldı.

Oysa Berglund ve arkadaşları aynı ilişkiyi **bağlamda** verince model ters soruyu neredeyse her seferinde doğru cevapladı. Demek ki eksik olan akıl yürütme değil. Bağlamdan okumak ile ağırlıktan çağırmak iki ayrı mekanizma. Bağlamdaki bilgi dikkat yoluyla erişilebilir durumdadır: model her iki ismi de önünde görür ve aralarındaki ilişkiyi okuyabilir. Ağırlıklardaki bilgi ise gelen vektöre tepki veren anahtarlarda durur ve o anahtarlar eğitim sırasında hangi yönde tetiklendiyse o yönde çalışır. Ön eğitim hedefi soldan sağa çalıştığı için "A, B'dir" cümlesi yalnızca A'dan B'yi tahmin etmeyi ödüllendirir; ters yön bu cümleden kayba katkı vermez ve kendiliğinden öğrenilmez. Yazarlar nedeni kanıtlamıyor, ama aynı yönde bir açıklama taslağı veriyor.

Bu yüzden aynı olguyu otuz farklı cümleyle yazmak da yetmedi, çünkü hepsinde sıra aynıydı. Ters yön için o olgunun ters sırayla da yazılmış olması gerekir. "Türkiye'nin başkenti Ankara'dır" da "Ankara, Türkiye'nin başkentidir" de internette bolca geçtiğinden, bu olguda sınırı fark etmezsin; az yazılmış olgularda karşına çıkar.

Bir modelin bir soruya doğru cevap verememesinin üç ayrı sebebi olabilir ve üçü farklı şeylerdir:

- **Yazılmamıştır.** Olgu eğitim verisinde yoktur ya da çok seyrek geçtiği için zayıf yazılmıştır. Hangi yönden sorsan gelmez. Modeli eğiten için çare daha çok veri ve tekrar.
- **Sorulan yönden çağrılamıyordur.** Soruyu çevirince doğru cevap gelir. Modeli eğiten için çare, olguyu öbür sırayla da yazmak.
- **Yanlış ya da eski hâliyle yazılmıştır.** Sıcaklık sıfırın üstündeyken bile model hep aynı yanlışı söyler. Sıfırdaysa bu işaret bir şey göstermez, çünkü model bilmediğinde de hep aynı tahmini seçer. Çare o olguyu düzeltmek ya da güncel veriyle yeniden eğitmek.

17\. makaledeki tahmin eğilimi ilk ikisinin üstüne biner: model susmak yerine bir şey uydurur. Cevap her sorduğunda değişiyorsa bundan kuşkulan. Modeli eğiten sen değilsen üçünde de elindeki çare aynı, doğru metni modelin önüne koymak; bağlamdaki bilgi yön sınırına takılmaz. Bunun düzeneği 41\. makalede. "Model bunu bilmiyor" cümlesi bu üçünü birbirine karıştırdığı için çoğu zaman yanlış çözüme götürür.

### Sırada ne var

Buraya kadar ağırlıkları ön eğitimden çıktığı gibi inceledik. Oysa pratikte insanlar hazır bir modeli alıp kendi işlerine uyarlıyor. 17\. makale ince ayarın yeni bilgi yüklemek için kötü bir kanal olduğunu göstermişti. O hâlde ince ayar tam olarak neyi değiştiriyor ve milyarlarca parametreli bir modeli, hepsini yeniden yazmadan uyarlamak nasıl mümkün oluyor?

## Kaynakça

- Geva, M., Schuster, R., Berant, J. & Levy, O. (2021). *Transformer Feed-Forward Layers Are Key-Value Memories*. EMNLP 2021, s. 5484–5495. [Bağlantı](https://aclanthology.org/2021.emnlp-main.446/)
- Geva, M., Bastings, J., Filippova, K. & Globerson, A. (2023). *Dissecting Recall of Factual Associations in Auto-Regressive Language Models*. EMNLP 2023. [Bağlantı](https://aclanthology.org/2023.emnlp-main.751/)
- Meng, K., Bau, D., Andonian, A. & Belinkov, Y. (2022). *Locating and Editing Factual Associations in GPT*. NeurIPS 2022. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/6f1d43d5a82a37e89b0665b33bf3a182-Abstract-Conference.html)
- Hase, P., Bansal, M., Kim, B. & Ghandeharioun, A. (2023). *Does Localization Inform Editing? Surprising Differences in Causality-Based Localization vs. Knowledge Editing in Language Models*. NeurIPS 2023. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2023/hash/3927bbdcf0e8d1fa8aa23c26f358a281-Abstract-Conference.html)
- Allen-Zhu, Z. & Li, Y. (2025). *Physics of Language Models: Part 3.3, Knowledge Capacity Scaling Laws*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2404.05405)
- Morris, J. X., Sitawarin, C., Guo, C. ve ark. (2026). *How much can language models memorize?* (ön baskı adı: *How much do language models memorize?*). ICML 2026, PMLR 306, s. 90392–90411. [Bağlantı](https://proceedings.mlr.press/v306/morris26a.html)
- Carlini, N., Ippolito, D., Jagielski, M., Lee, K., Tramèr, F. & Zhang, C. (2023). *Quantifying Memorization Across Neural Language Models*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=TatRHT_1cK)
- Wei, J. T.-Z., Godbole, A., Khan, M. A. ve ark. (2025). *Hubble: a Model Suite to Advance the Study of LLM Memorization*. arXiv:2510.19811. [Bağlantı](https://arxiv.org/abs/2510.19811)
- Berglund, L., Tong, M., Kaufmann, M., Balesni, M., Stickland, A. C., Korbak, T. & Evans, O. (2024). *The Reversal Curse: LLMs trained on "A is B" fail to learn "B is A"*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=GPKTIktA0k)
- Allen-Zhu, Z. & Li, Y. (2023). *Physics of Language Models: Part 3.2, Knowledge Manipulation*. arXiv:2309.14402. [Bağlantı](https://arxiv.org/abs/2309.14402)
