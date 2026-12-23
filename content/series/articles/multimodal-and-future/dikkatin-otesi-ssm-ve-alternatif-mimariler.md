---
article_id: article_369f2a20-9858-4b6f-8478-ca0972833d43
title: "Dikkatin Ötesi: SSM ve Alternatif Mimariler"
slug: dikkatin-otesi-ssm-ve-alternatif-mimariler
category: multimodal-and-future
level: intermediate
reading_order: 86
summary: "Dikkat okuduğu her şeyi saklar ve metin uzadıkça pahalanır. Geçmişin tamamını saklamadan çalışan bir dil modeli kurulabilir mi, kurulursa uzun bir telefon rehberinde neyi kaçırır? Üç alternatif aile ve bugünkü karışımları."
tags:
  - durum-uzayi-modelleri
  - dogrusal-dikkat
  - seyrek-dikkat
  - melez-mimariler
  - karesel-maliyet
content_hash: sha256:61b7a376634ce50d5e2d591630f74b6bbbc468aa08f311b26a58f3814e13608f
classification_version: 1
classification_batch: 20
revised_at: "2026-12-24"
revision_note: "Düzeltildi: durum uzayı eğitimi de ucuzlatır; melezde önbellek küçülür ama büyümeyi sürdürür; 4.000 kat hız önbelleksiz tabana karşıydı; durum takibi sınırı ailenin değil, iki modelin."
---
## 7'de açık bırakılan kapı

Yetmiş kayıtlık bir telefon rehberini iki modele okutup içinden bir kişinin numarasını sor. Birinci model 2,8 milyar parametreli Mamba. Aynı boydaki Pythia adlı Transformer'dan daha iyi bir dil modeli: ortak bir ölçüt metninde perplexity'si 6,22, Pythia'nınki 6,73. İkinci model Pythia'nın 410 milyon parametreli, yani yaklaşık yedi kat küçük sürümü. Rehber yetmiş kaydı geçince numarayı bulmada küçük olan öne geçiyor.

Mamba'da dikkat katmanı yok. 7\. makale, dikkatin dizideki uzak bağlantıları kurmanın tek yolu olmadığını söyleyip bir kapı açık bırakmıştı; Mamba o kapıdan giren modellerden biri. Okuduklarının tamamını saklamıyor, boyu hiç değişmeyen bir özete yazıyor. Bu özet uzun metinde büyük bir kazanç, rehberde ise yenilginin nedeni.

## "Karesel" olan tam olarak ne

6\. makaledeki dikkatte her konum, bakabildiği bütün konumlar için bir puan hesaplar. Dil modelinde yalnız geriye bakıldığından birinci token bir puan ister, ikincisi iki, bininci bin. 1.000 token'da toplam 1 + 2 + … + 1.000 = 500.500, 2.000 token'da 2.001.000 puan eder. Uzunluk iki katına çıkınca iş dört katına çıkar; "karesel" denen budur.

**Eğitimde ve ön dolumda** dizinin tamamı eldedir ve o 500.500 puan tek seferde, paralel hesaplanır. İleri beslemeli katman da bütün diziyi bir kerede işler, ama her token'a tek başına baktığı için onun yükü yalnız uzunlukla orantılı büyür. Bu yüzden kare, hesabın çoğunu ancak uzun dizide tutar: vektör boyu 4.096 olan bir modelde iki yük, kendi kaba hesabımla, 8 × 4.096, yani yaklaşık 33 bin token'da eşitlenir. (Token başına ileri beslemeli katman, iç boyu dört kat olan iki matrisle 8 × 4.096² çarpma yapar; dikkat ise `L` token'lık dizide ortalama `L` / 2 konuma, her birinde iki kez 4.096 çarpmayla bakar, yani `L` × 4.096.) Daha kısa dizide karesel dikkat o kadar da pahalı değildir.

**Üretim sırasında** aynı 500.500 karşılaştırma zamana yayılır: her yeni token, önbellekteki bütün anahtar ve değerleri okur. Token başına maliyet uzunlukla doğrusal büyür, toplam yine karesel çıkar. Üstüne bir de yığın biner, çünkü geçmişin anahtar ve değerleri üretim boyunca bellekte durur ve her token'la çoğalır.

Bir alternatifi tanımak için bu yüzden iki soru yeter: geçmişten ne saklıyor, her yeni token için saklananın ne kadarına bakıyor? İkinci cevap küçülünce yalnız üretim değil, eğitimde hesaplanan puan sayısı da küçülür. Şekil 1'in alt yarısı aileleri bu iki soruya göre diziyor; oradaki `w`, pencerenin boyu.

![Üstte iki bölme. Eğitim ve ön dolum: 1.000 token için 500.500 puan, hepsi tek seferde ve paralel; puan tablosu ana belleğe yazılmadan da tam sonuç hesaplanabilir. Üretim: aynı 500.500 karşılaştırma token token yapılır; okunan geçmiş bellekte durur ve her token'la büyür. Altta üç sütunlu tablo: yöntem, ne saklanır, her yeni token neye bakar. Tam dikkat: hepsi, hepsi. Seyrek dikkat, pencere: son w token, son w token. Seyrek dikkat, içeriğe göre: hepsi, hepsine ucuzca ve seçilene tam. Doğrusal dikkat ve durum uzayı: boyu sabit durum, yalnız o durum. En altta uyarı: kısa dizide işlem sayısını azaltmak süreyi azaltmaya yetmez; darboğaz çoğu zaman bellek erişimidir.](assets/iki-ayri-karesel-maliyet.svg "Şekil 1 — Aynı karenin iki ödeme biçimi ve ailelerin saklayıp baktığı şey")

İşlem sayısını azaltmak süreyi kendiliğinden azaltmaz. Bunun en açık örneği 25\. makaledeki FlashAttention. Dikkati yaklaştırmaz, tam hesaplar; puan tablosunu büyük ve yavaş ana belleğe hiç yazmadan işi hızlı belleğe sığan parçalara böler. GPT-2'nin orta boyunda, 1.024 token'lık dizilerle ölçülen ileri ve geri geçişte yaptığı işlem %13 daha *fazladır* (66,6 yerine 75,2 milyar), çünkü geri geçişte lazım olan tabloyu saklamak yerine yeniden hesaplar. Buna karşılık ana bellekle alışverişi 40,3 GB'den 4,4 GB'ye, süresi 41,7 milisaniyeden 7,3'e iner. Darboğaz aritmetik değil, bellek erişimiydi.

Dikkati yaklaşık hesaplayan yöntemler de aynı nedenle birkaç yüz token'lık dizilerde işlem sayısını düşürdükleri hâlde süreyi kısaltamıyordu. Bütün modelin işine değil yalnız dikkatin süresine bakılırsa, dizi 1.000 token'ı geçince bu yöntemlerin bir bölümü öne geçmeye başlar. Alternatif mimarilerin vaadi de uzun diziler içindir.

## Üç aile

**Birinci aile seyrek dikkat** (sparse attention): dikkat puanlarının bir bölümü hiç hesaplanmaz. Bakılacak yer iki yolla seçilebilir.

Birinci yolda yer baştan bellidir. Longformer'da (2020) her token çevresindeki bir pencereye bakar, az sayıda özel token da bütün diziyi görür; Big Bird (2020) bunlara rastgele bağlar ekler. Birbirinin penceresinde olmayan iki token doğrudan bağlanamaz, aralarındaki bilgi üst üste katmanlardan ya da her yeri gören o birkaç token'dan geçer. Yeterince katmanla tam dikkatin kurabildiği işlevler böyle de kurulur, ama tam dikkatin tek katmanda gördüğü bir iş çok daha fazla katman isteyebilir.

İkinci yolda yeri içerik seçer. DeepSeek-V3.2'de (2025) küçük ve ucuz bir dizinleyici, geçmişi tarayıp her sorgu için en ilgili 2.048 konumu bulur, asıl dikkat yalnız onlara bakar. Geçmişin tamamı yine saklanır ve dizinleyici hepsine puan verir; kare kalkmaz, çok daha ucuz bir puana taşınır. Telefon rehberinde fark açıktır: pencere eski bir kaydı kaçırır, içeriğe göre seçen düzen doğru satırı bulabilir.

**İkinci aile doğrusal dikkat** (linear attention): geçmişi her sorguda yeniden okumak yerine bir kez toplar. Bunun için sorguyu toplamın dışına çıkarabilmek gerekir. Softmax buna izin vermez; `exp(q · k)`, sorguya ait bir sayı ile anahtara ait bir sayının çarpımına ayrılamaz. Angelos Katharopoulos ve arkadaşları (2020) benzerliği ayrılabilen bir biçimde yazdı: sorguyla anahtar ayrı ayrı dönüştürülür, sonra çarpılır, `φ(q) · φ(k)`. Dönüşüm, sayıları artıda tutan basit bir işlevdir.

Küçük sayılarla, kendi örneğimle: sorgunun dönüşmüş hâli 3; geçmişteki iki anahtarınki 2 ve 4, değerleri 5 ve 1. Geçmişi tek tek okursan (3 × 2) × 5 + (3 × 4) × 1 = 42 bulursun. Sorguyu dışarı alırsan 3 × (2 × 5 + 4 × 1) = 3 × 14, yine 42. Parantezin içindeki 14, sorgu daha ortada yokken birikebilir. Ağırlıkların toplamını 1 yapan bölen de aynı yolla birikir: 3 × (2 + 4) = 18. Çıktı 42 / 18 = 2,33.

Sayıların yerine vektörler geçince biriken şey bir matris olur: `S_t = S_(t−1) + φ(k_t) v_tᵀ`. Boyu dizinin uzunluğuna bağlı değildir. Her token onu bir kez günceller, sorgu yalnız onu ve bölenin toplamını okur; geçmişe dönülmez.

Hız kazancı neye karşı ölçüldüğüne göre değişiyor. Makalenin duyurduğu 4.000 katı aşan fark, önbelleği olmayan ve her adımda diziyi baştan hesaplayan bir Transformer'a karşı. Önbellek kullanan Transformer'a karşı, görüntüler toplu üretilirken fark 56 kat (saniyede 0,32 yerine 17,85 görüntü), tek görüntüde yaklaşık %15. Aradaki uçurum durumun küçüklüğünden geliyor: önbellek yer tutmayınca aynı karta çok daha fazla iş sığar.

**Üçüncü aile durum uzayı modelleri** (state space model, SSM): geçmişi, her token'la doğrusal biçimde güncellenen sabit boylu bir durumda taşır. Eski yinelemeli ağlar da geçmişi sabit boylu bir durumda taşıyordu; 7'de gördüğümüz gibi, eğitimde her adım bir öncekini beklediği için terk edildiler. S4 (Gu, Goel ve Ré, 2022) güncellemeyi doğrusal tutarak bu beklemeyi kaldırdı. Sınandığı görevlerden birinde 128 × 128'lik bir görüntü piksel piksel 16.384 adımlık bir diziye serilir ve iki işaretin aynı çizgiyle bağlı olup olmadığı sorulur. Önceki modeller %50'de, yazı turada kalmıştı; S4 %88'e çıktı.

### Tek sayılık bir durumla iki görünüş

Beklemenin nasıl kalktığı en küçük modelde görülür. Durum tek bir sayı olsun, `h`. Her adımda eski durum bir `a` katsayısıyla küçülür, yeni girdi `b` katsayısıyla eklenir, çıktı durumun `c` katıdır:

`h_t = a · h_(t−1) + b · x_t`, `y_t = c · h_t`

Sözle: durum, geçmişin sönümlenen bir özetidir; `a` bire yakınsa geçmiş uzun süre hatırlanır, sıfıra yakınsa çabuk unutulur. Gerçek modellerde durum tek bir sayı değil çok boyutlu bir vektördür ve `a` bir matristir, ama mantık aynıdır.

Sayılarla, kendi seçimimle: `a = 0,5`, `b = 1`, `c = 1`, girdi dizisi `1, 0, 2`. Yineleme olarak adım adım: `h_1 = 1`, `h_2 = 0,5 × 1 + 0 = 0,5`, `h_3 = 0,5 × 0,5 + 2 = 2,25`. Her adımda yalnızca bir önceki durum gerekir; bellek sabittir ama adımlar birbirini bekler.

Şimdi aynı hesabı açalım. `h_3`'te `h_2`'yi, onda da `h_1`'i yerine koyarsak `y_3 = 1 × x_3 + 0,5 × x_2 + 0,25 × x_1 = 2 + 0 + 0,25 = 2,25` çıkar. Üç çıktıyı alt alta yazınca düzen görünür:

```
y_1 = 1    × x_1
y_2 = 0,5  × x_1 + 1   × x_2
y_3 = 0,25 × x_1 + 0,5 × x_2 + 1 × x_3
```

Her satır aynı ağırlık listesinin, `1; 0,5; 0,25; …`, bir konum kaymış hâli. Bir listenin dizi boyunca kaydırılarak uygulanmasına evrişim (convolution) denir. `y_3`'ü bulmak için artık `y_2` gerekmez, bütün çıktılar aynı anda hesaplanabilir. Açılımı mümkün kılan, güncellemenin doğrusal olması; eski yinelemeli ağlarda her adımda araya doğrusal olmayan bir fonksiyon girdiği için bu yapılamıyordu. Şekil 2 iki hesabı alt alta gösteriyor.

![İki bölmeli şema; aynı tek sayılık durum uzayı hesabı iki biçimde. Üst bölme yineleme: girdiler 1, 0 ve 2 sırayla üç kutuya girer; kutular h1 eşittir 1, h2 eşittir 0,5 ve h3 eşittir 2,25; kutular arasındaki oklar çarpı 0,5 ile etiketli, yani eski durum her adımda yarıya iner ve yeni girdi eklenir; bellek sabittir ama adımlar birbirini bekler. Alt bölme evrişim: girdi satırı 1, 0, 2 ve altında ağırlık satırı 0,25, 0,5, 1; sonuç y3 eşittir 0,25 çarpı 1 artı 0,5 çarpı 0 artı 1 çarpı 2, yani 2,25, yinelemeyle aynı. En altta kayıt: iki görünüş ancak a, b ve c her adımda aynıysa eşdeğerdir; seçicilik a'yı girdiye bağlayınca tek bir ağırlık listesi kalmaz ve yerine paralel tarama geçer.](assets/ayni-hesabin-iki-gorunusu.svg "Şekil 2 — Aynı hesap, iki görünüş: adım adım yineleme ve tek seferde evrişim")

Paralel olmak tek başına ucuz olmak değildir. 16.384 satırın hepsini tek tek toplarsan yaklaşık 134 milyon çarpma yaparsın, yine karesel. Ama bütün satırlar aynı listeden geldiği için, hızlı Fourier dönüşümü denen yöntem ortak çarpımları tekrar etmeden sonuca varır ve iş `L × log₂L` mertebesine, burada yaklaşık 229 bine iner. Dikkatin puan tablosu da aynı üçgen biçimindedir, fakat her satırı o satırın sorgusundan doğar; yinelenen bir liste olmadığı için bu kısayol da yoktur. Mamba-2 (2024) iki ailenin bu ortak tablosunu genel hâliyle kuruyor.

Kısayolun bir koşulu var: `a`, `b` ve `c` her adımda **aynı** kalmalı. Aynı koşul modelin zayıf yanıdır. Sabit bir liste, bir token'ı ne söylediğine göre değil, yalnız ne kadar geride kaldığına göre tartar; rehberde aranan satırı ötekilerden ayıramaz. Zoology çalışması (Arora ve arkadaşları, 2024) bunu ölçtü. Metindeki token'ların yalnız %6,4'ü, daha önce geçmiş bir eşleşmeyi geri çağırmayı gerektiriyordu. Ağırlıkları girdiye bakmadan belirlenen, 160 milyon parametre dolayındaki dört modelde, dikkate karşı perplexity açığının ortalama %82'si bu küçük dilimden geliyordu.

Mamba (Gu ve Dao, 2024) aileye **seçicilik** (selectivity) ekledi: katsayılar girdiye bağlı hâle gelir, model neyi hatırlayıp neyi unutacağına içeriğe bakarak karar verir. Kabaca, yukarıdaki `a` ile `b` her token'da yeniden ayarlanır. Önemsiz bir token'da `a` bire yakın kalır, durum korunur ve girdi neredeyse hiç yazılmaz; önemli bir token'da eski durum hızla sönümlenir ve yeni girdi yazılır.

`a` her adımda değişince tek bir ağırlık listesi kalmaz, evrişim kaybolur. Eğitim yine de paralel yürür, çünkü art arda iki doğrusal adım yine tek bir doğrusal adımdır. Örneğimizde ikinci adım "0,5 ile çarp, 0 ekle", üçüncü adım "0,5 ile çarp, 2 ekle" demek. İkisi birleşince "0,25 ile çarp, 2 ekle" olur ve bunu ilk adımın sonucunu bilmeden yazabilirsin; `h_1 = 1` gelince 2,25 çıkar. Katsayılar adımdan adıma değişse de birleşme bozulmaz. **Tarama** (scan) denen algoritma adımları böyle ikişer ikişer birleştirip ağaç biçiminde toplar.

Mamba'nın Transformer'a göre 5 kata varan üretim verimi de doğrusal dikkattekiyle aynı yerden geliyor: bir token beş kat hızlı üretilmiyor, önbellek olmayınca karta daha çok istek sığıyor ve 28\. makaledeki yığın büyüyor. Eğitimdeki engel böylece kalktı. Geriye saklamamanın bedeli kalıyor.

## Sabit durum bir seçimdir, ve bedeli ölçülmüştür

Dikkat geçmişin **tamamını** saklar, durum uzayı modeli sabit boyutlu bir **özet** tutar. Yukarıdaki tek sayılık modele bu kez `5, 0, 1` dizisini ver. Durum 5; 2,5; 2,25 olur. `1, 0, 2` dizisi de 2,25'te bitmişti. "İlk sayı neydi?" diye sorulduğunda modelin elinde 1 ile 5'i ayıracak bir şey yoktur. Dikkat iki diziyi de sakladığı için açıp bakar.

Durumu büyütmek bu çakışmaları seyreltir ama bitirmez: 4 bitlik bir durum en çok 16 geçmişi ayırt eder, iki haneli tek bir sayının bile 100 hâli vardır. Asıl güçlük zamanlamada. Dikkat neyi arayacağına soruyu görünce karar verir; sabit durum neyi atacağına soru gelmeden karar vermek zorundadır. Roger Waleffe ve arkadaşları (2024) bunu sınadı: aranacak ismi rehberden *önce* söyleyince sabit durumlu modeller belirgin biçimde iyileşti. Yine de rehber uzadıkça düştüler. Hangi satırın isteneceğini bilmek yardım ediyor, o satırı birebir korumayı öğrenmiş olmanın yerini tutmuyor.

Girişteki rehber deneyi (Jelassi ve arkadaşları, 2024) bu bedelin ölçülmüş hâli. Transformer'ın işi kolay: 74\. makaledeki indüksiyon başı ismin önceki geçtiği yeri bulur, ardındakini kopyalar. Mamba ise yer kalmadığı için kaybetmiyor. Yetmiş adet on haneli numara 2.325 bit tutar; 2,8 milyarlık modelin durumu, kendi hesabımla, 16 bitlik sayılarla yaklaşık 84 milyon bittir. Olan şey dolma değil, bulanıklaşma: Waleffe'nin modelleri yanlış ama doğruya benzeyen numaralar veriyordu. Bir telefon numarasında benzerlik işe yaramaz. Her haneyi birbirinden bağımsız olarak %95 doğru bilen bir model, on hanenin hepsini ancak %60 doğru bilir (0,95¹⁰ = 0,60).

Perplexity bu yenilgiyi neden göstermedi? 5\. makalede onun bütün token'lar üzerinden bir geometrik ortalama olduğunu görmüştük, ve metnin çoğunda sıradaki token'ı kestirmeye yakın bağlam yeter. Geri çağırma isteyen dilim %6,4 olsun ve bir model yalnız orada doğru cevaba on kat düşük olasılık versin. Perplexity'si 10 üzeri 0,064, yani 1,16 katına çıkar. Bir işte on kat kötüleşmek ortalamada %16 görünür; model öbür token'larda biraz daha iyiyse hiç görünmez.

Bedelin ya da kazancın olmadığı yerler de var. Durum, baştan ayrılan sabit bir yerdir. 2,8 milyarlık Mamba'nın durumu yaklaşık 5,2 milyon sayı tutar, aynı boydaki Pythia önbelleğe token başına 163.840 sayı yazar; ikisi, yayımlanan yapılandırmalardan kendi hesabımla, 32 token dolayında eşitlenir. Birkaç cümlelik istemde sabit durum yer kazandırmaz. 100.000 token'da ise önbellek yaklaşık 3.000 kat büyüktür. İş geçmişten birebir ayrıntı istemiyorsa da özetin attığı şeyi kimse aramaz. Şekil 3 takasın iki yakasını topluyor.

![İki sütunlu karşılaştırma tablosu; sütunlar dikkat ve sabit durumlu model. Geçmiş nasıl tutulur: tamamı önbellekte; sabit boyutlu özet. Token başına maliyet: uzunlukla doğrusal; uzunluktan bağımsız. Bellek: uzunlukla büyür; sabit. Neyi kolay yapar: bağlamdan geri çağırma; uzun dizide ucuz üretim. Neyi zor yapar: uzun bağlamda önbellek; geri çağırma. Altta "ölçülen bedel": 2,8 milyarlık iki modelden durum uzayı olanı perplexity'de önde, 6,22'ye 6,73; rehber 70 kaydı geçince 410 milyonluk Transformer'ın gerisinde. Altta "neden ortalamada görünmüyor": geri çağırma isteyen token'lar metnin yaklaşık yüzde 6,4'ü; orada on kat kötüleşmek perplexity'yi yalnız 1,16 katına çıkarır.](assets/buyuyen-onbellek-ile-sabit-durum.svg "Şekil 3 — Büyüyen önbellek ile sabit durum: ne kazanılıyor, ne kaybediliyor")

Her adımda güncellenen bir durum, değişen bir şeyi izlemekte dikkatten iyi olmalı gibi görünür. Beş bardaktan birinin altında top var ve bardaklar art arda yer değiştiriyor; top şimdi nerede? Hiçbir hamleyi atlayamazsın. 32\. makalede, ara adım yazmayan modelin bu türden bir görevde rastgele seçim düzeyinde kaldığını görmüştük. William Merrill ve arkadaşları (2024), S4 ile Mamba'nın da bunu istenen her uzunlukta tek geçişte yapamayacağını gösterdi; sonuç, kanıtlanmamış ama yaygın kabul gören bir varsayıma dayanıyor.

Engel yinelemenin kendisi değil, izin verilen güncelleme. S4'te `a` girdiye bakmaz, durum hamleye göre çevrilemez. Mamba'da `a` girdiye bakar, fakat 0 ile 1 arasında kaldığından iki farklı durum birbirine yaklaşabilir, yer değiştiremez. Oysa bir dizideki 1'lerin sayısı tek mi çift mi diye izlemek bile yer değiştirme ister: her 1 gelişinde "çift" "tek"e, "tek" "çift"e döner. `a`'nın eksi olmasına izin verip 1 gelince `a = −1`, 0 gelince `a = 1` dersen, 1'den başlayan tek sayılık durum her 1'de işaret değiştirir ve takip tamamdır. Riccardo Grazzi ve arkadaşları (2025) bu değişikliğin eğitilen modellerde de işe yaradığını, daha zengin güncellemelerin daha zor takiplerin önünü açtığını gösterdi. Sınır, 2024'teki o iki modelin biçimine ait; ailenin yasası değil.

Şekil 4, üç ailenin neyi verip neyi kaybettiğini yan yana koyuyor. Doğrusal dikkat ile durum uzayının bedeli aynı hücrede, çünkü ikisi de sabit bir durum tutar; ayrıldıkları yer durumun biçimi ve nasıl güncellendiği.

![Üç sütunlu tablo: aile, dikkatte neyi değiştirir, neyi kaybeder. Seyrek dikkat, yeri baştan belli olan: her token bir pencereye ve bütün diziyi gören birkaç token'a bakar; pencerenin dışına doğrudan erişimi kaybeder. Seyrek dikkat, yeri içeriğe göre seçen: geçmişin tamamı saklanır, en ilgili konumlar okunur; seçilmeyen konumları kaybeder. Doğrusal dikkat: softmax yerine ayrılabilen bir benzerlik, geçmiş bir matriste birikir. Durum uzayı modelleri: dikkat yerine doğrusal güncellenen bir durum. Son iki satırın kaybı ortak bir hücrede: geçmişin birebir kopyası; soru gelmeden neyin atılacağına karar verilir. En altta: Aralık 2026 itibarıyla büyük dil modellerinde sabit durumlu katmanlar dikkatle birlikte kullanılıyor; seyrek dikkat tek başına da kullanılıyor.](assets/uc-ailenin-takasi.svg "Şekil 4 — Üç aile: neyin yerine geçiyor, ne feda ediliyor")

## Bu yüzden melez

Kaybedilen, eski bir kaydı bulup kopyalama becerisidir. Bir dikkat katmanı aranan satırı bulup token'ın vektörüne yazınca sonraki katmanlar onu oradan okur, geçmişe yeniden bakmaları gerekmez. Az sayıda dikkat katmanı bu yüzden yetebilir. Waleffe ve arkadaşlarının karşılaştırması bunu temiz biçimde sınıyor, çünkü 8 milyar parametreli modeller **aynı veriyle**, 3,5 trilyon token'a kadar eğitildi. On iki standart görevdeki ortalama puanlar şöyle: Transformer 53,17, hiç dikkat katmanı olmayan Mamba-2 54,69, melez 55,82. Melezin Transformer'a attığı 2,65 puanlık farkın yarıdan fazlası dikkat eklenmeden geliyor.

Dikkatin eklediği, geri çağırmanın gerektiği yerlerde toplanıyor: bir metinden soru cevaplamada yaklaşık 7 puan, beş örnekli sınavda 5 puan. Rehberde saf model yaklaşık 1.000 token'dan sonra şaşırıyor, melez 5.500 token'a kadar hatasız. İşin çoğunu sabit durum görüyor, birkaç dikkat katmanı birebir geri çağırmayı ekliyor.

Oran da küçük. Melezin 56 katmanının yarısı ileri beslemeli ve token'lar arasında bilgi taşımaz. Taşıyan 28 katmanın 24'ü Mamba-2, 4'ü dikkat: yedide bir. Aynı ekip küçük melezlerde payı değiştirerek denediğinde doğrulama kaybı, bütün katmanların %8 kadarı dikkatken en düşüktü; daha fazlası yardım etmedi.

Melez, önbelleğin büyümesini durdurmaz, yavaşlatır. Kalan dikkat katmanları geçmişin tamamını saklamayı sürdürür. Jamba'da (2025) her sekiz katmandan biri dikkat, yedisi Mamba. 256 bin token'da Jamba-1.5-Mini'nin önbelleği 4 GB, Llama 3.1 8B'ninki 32 GB; dizi uzadıkça ikisi de aynı oranda büyür. Jamba önceki makaledeki uzmanlar karışımını da kullanıyor. İki yöntem çakışmaz, çünkü biri token başına çalışan ağırlığı, öteki saklanan geçmişi azaltır.

Griffin (2024) büyümeyi gerçekten durduruyor: sabit durumlu katmanlarının yanındaki dikkati 1.024 token'lık bir pencereye kapatıyor. Aynı veriyle eğitilen yakın boydaki Transformer'a karşı standart görevlerde 64,2'ye 65,8 önde. Rehberi de pencere boyuna kadar kusursuz çözüyor, rehber pencereye sığmayınca düşmeye başlıyor. Büyümeyi durduran düzen, geçmişi birebir saklamayı da orada bırakmış oluyor.

Aralık 2026 itibarıyla büyük dil modellerindeki yaygın kullanım bu takasın ortasında duruyor. Eylül 2026'ya ait bir taramanın öne çıkardığı on bir açık modelin beşinde sabit durumlu katman var ve beşinde de dikkatle dönüşümlü, çoğu zaman üçe bir. O katmanların hepsi girdiye göre güncellenen doğrusal dikkat; yani ikinci ve üçüncü aile seçicilikte buluşmuş. On bir modelin hepsinde geçmişe doğrudan bakan bir yol duruyor.

## Aynı bedelin öbür ucu: diziyi kısaltmak

Maliyet dizinin uzunluğuna bağlıysa mimariye dokunmadan diziyi kısaltmak da işe yarar. Tokenizer zaten bunu yapar: Llama 3'ün bir token'ı ortalama 4,4 bayt tutar. Sabit sözlüğü atıp metni bayt bayt okuyan model, diziyi 4,4 katına çıkarmış olur. 15\. makalede tanıştığımız Byte Latent Transformer (BLT) bu uzamayı, baytları **yama** denen değişken boylu öbeklerde toplayarak geri alıyor.

Yamanın nerede biteceğini küçük bir bayt modeli belirler. Her baytta sıradakinin ne kadar belirsiz olduğunu, yani tahmin dağılımının **entropisini** hesaplar; belirsizlik bir eşiği aşınca yeni yama başlar. "Cumhurbaşk" yazılmışsa gerisi bellidir ve yama uzar; kelime bittiğinde ne geleceği belirsizleşir ve yeni bir yama açılır. Ağır ana model yama başına bir kez çalışır, baytlarla yamalar arasındaki geliş gidişi hafif bir kodlayıcı ve çözücü üstlenir. Hesap böylece metnin zorlandığı yerlere gider.

BLT, 8 milyar parametreye kadar, eşit eğitim işlemiyle Llama 3'ün token'lı düzenine yetişti. Yamalar ortalama 8 bayta uzatılırsa ana modelin adım sayısı token'lı düzenin 4,4 / 8 = 0,55'ine iner ve çıkarımdaki işlem yarıya yaklaşır. Karşılığında ölçütlerde küçük kayıplar var. Kazanılan da işlem, süre değil; yazarlar gerçek sürede token'lı modellere henüz eşit olmayabileceklerini not ediyor.

## Ne ölçüyoruz

Verimli mimarileri karşılaştırmak için kurulan Long Range Arena, 1.000 ile 16.000 token arası görevlerden oluşur; S4'ün çözdüğü çizgi görevi de onun parçası. Orada parlayan durum uzayı modelleri metinde, seçicilik gelene kadar dikkatin gerisinde kaldı. Çizgi görevi bilgiyi uzağa taşımayı sınar. Metinde ise uzaktaki binlerce ayrıntıdan doğru olanı bulmak gerekir ve birincisini yapabilmek ikincisini göstermez.

Karşılaştırılan taban da yerinde durmuyor. Doğrusal dikkatin 4.000 katını 56'ya indiren, tabana eklenen önbellekti. 26\. makaledeki gruplandırılmış sorgu dikkati de başlara anahtar ve değerleri paylaştırarak önbelleği aile değiştirmeden birkaç kat küçültüyor. Yeni bir mimarinin hız iddiası, en iyi hâliyle kurulmuş bir dikkate karşı ölçülmemişse kazancın ne kadarının mimariden geldiğini söylemez.

### Sırada ne var

Buradaki yolların hepsi modelin geçmişi nasıl tuttuğuna ya da diziyi nasıl böldüğüne dokundu. Küçük bir model, kendisinden kat kat büyük bir modelden neyi devralabilir, neyi devralamaz? Sıradaki makale bunu soruyor.

## Kaynakça

- Gu, A. & Dao, T. (2024). *Mamba: Linear-Time Sequence Modeling with Selective State Spaces*. Conference on Language Modeling (COLM) 2024. [Bağlantı](https://arxiv.org/abs/2312.00752)
- Jelassi, S., Brandfonbrener, D., Kakade, S. M. & Malach, E. (2024). *Repeat After Me: Transformers are Better than State Space Models at Copying*. ICML 2024. [Bağlantı](https://proceedings.mlr.press/v235/jelassi24a.html)
- Dao, T., Fu, D. Y., Ermon, S., Rudra, A. & Ré, C. (2022). *FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness*. NeurIPS 2022. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/67d57c32e20fd0a7a302cb81d36e40d5-Abstract-Conference.html)
- Beltagy, I., Peters, M. E. & Cohan, A. (2020). *Longformer: The Long-Document Transformer*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2004.05150. [Bağlantı](https://arxiv.org/abs/2004.05150)
- Zaheer, M., Guruganesh, G., Dubey, A., Ainslie, J., Alberti, C., Ontañón, S., Pham, P., Ravula, A., Wang, Q., Yang, L. & Ahmed, A. (2020). *Big Bird: Transformers for Longer Sequences*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/c8512d142a2d849725f31a9a7a361ab9-Abstract.html)
- DeepSeek-AI (2025). *DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models*. Teknik rapor, arXiv:2512.02556. [Bağlantı](https://arxiv.org/abs/2512.02556)
- Katharopoulos, A., Vyas, A., Pappas, N. & Fleuret, F. (2020). *Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention*. ICML 2020. [Bağlantı](https://proceedings.mlr.press/v119/katharopoulos20a.html)
- Gu, A., Goel, K. & Ré, C. (2022). *Efficiently Modeling Long Sequences with Structured State Spaces*. ICLR 2022. [Bağlantı](https://arxiv.org/abs/2111.00396)
- Dao, T. & Gu, A. (2024). *Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality*. ICML 2024. [Bağlantı](https://proceedings.mlr.press/v235/dao24a.html)
- Arora, S., Eyuboglu, S., Timalsina, A., Johnson, I., Poli, M., Zou, J., Rudra, A. & Ré, C. (2024). *Zoology: Measuring and Improving Recall in Efficient Language Models*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/448fc91f669c15d10364ee01d512cc10-Abstract-Conference.html)
- Waleffe, R., Byeon, W., Riach, D., Norick, B., Korthikanti, V., Dao, T., Gu, A., Hatamizadeh, A., Singh, S., Narayanan, D., Kulshreshtha, G., Singh, V., Casper, J., Kautz, J., Shoeybi, M. & Catanzaro, B. (2024). *An Empirical Study of Mamba-based Language Models*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2406.07887. [Bağlantı](https://arxiv.org/abs/2406.07887)
- Merrill, W., Petty, J. & Sabharwal, A. (2024). *The Illusion of State in State-Space Models*. ICML 2024. [Bağlantı](https://proceedings.mlr.press/v235/merrill24a.html)
- Grazzi, R., Siems, J., Zela, A., Franke, J. K. H., Hutter, F. & Pontil, M. (2025). *Unlocking State-Tracking in Linear RNNs Through Negative Eigenvalues*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2411.12537)
- Jamba Ekibi: Lenz, B., Lieber, O., Arazi, A., Bergman, A., Manevich, A. ve ark. (2025). *Jamba: Hybrid Transformer-Mamba Language Models*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/a9ed43fa31dc8b4a7d7a673d713dcb5f-Abstract-Conference.html)
- De, S., Smith, S. L., Fernando, A., Botev, A., Cristian-Muraru, G., Gu, A., Haroun, R., Berrada, L., Chen, Y., Srinivasan, S., Desjardins, G., Doucet, A., Budden, D., Teh, Y. W., Pascanu, R., De Freitas, N. & Gulcehre, C. (2024). *Griffin: Mixing Gated Linear Recurrences with Local Attention for Efficient Language Models*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2402.19427. [Bağlantı](https://arxiv.org/abs/2402.19427)
- Tan, Z., Shen, J., Li, Y., Liu, Y., Wu, Y. & Ye, J. (2026). *The Evolution of Attention in Large Language Models: Mechanisms, Trade-offs, and Emerging Trends*. Hakemli olmayan ön baskı, arXiv:2609.39661. [Bağlantı](https://arxiv.org/abs/2609.39661)
- Pagnoni, A., Pasunuru, R., Rodriguez, P., Nguyen, J., Muller, B., Li, M., Zhou, C., Yu, L., Weston, J., Zettlemoyer, L., Ghosh, G., Lewis, M., Holtzman, A. & Iyer, S. (2025). *Byte Latent Transformer: Patches Scale Better Than Tokens*. ACL 2025. [Bağlantı](https://aclanthology.org/2025.acl-long.453/)
- Tay, Y., Dehghani, M., Abnar, S., Shen, Y., Bahri, D., Pham, P., Rao, J., Yang, L., Ruder, S. & Metzler, D. (2021). *Long Range Arena: A Benchmark for Efficient Transformers*. ICLR 2021. [Bağlantı](https://arxiv.org/abs/2011.04006)
- Ainslie, J., Lee-Thorp, J., de Jong, M., Zemlyanskiy, Y., Lebrón, F. & Sanghai, S. (2023). *GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints*. EMNLP 2023. [Bağlantı](https://aclanthology.org/2023.emnlp-main.298/)
