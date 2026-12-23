---
article_id: article_4397ec39-4482-468b-a0a1-d1ba75775d47
title: "Açık Sorular: Alanın Bilmedikleri"
slug: acik-sorular-alanin-bilmedikleri
category: multimodal-and-future
level: advanced
reading_order: 116
summary: "Bir soruya açık demek ne söyler? Sınandığını sezen modellerin davranışı, ölçek yasasının nedeni ve öz-düzeltme tartışması üzerinden, eksik olan kanıtın türünün hangi işi gerektirdiğini gösterir."
revised_at: "2026-12-24"
revision_note: "Sınandığını yazan modelin davranışını kimsenin ölçmediği, iki ölçek üssünü tek çalışmanın birlikte ölçtüğü ve öz-düzeltmenin eğitimsiz modele hep zarar verdiği iddiaları düzeltildi."
tags:
  - acik-sorular
  - bilinmeyenin-turleri
  - kanit
  - olcek-yasalari
  - oz-duzeltme
content_hash: sha256:49900402ba7bbcb551e4806c70fdd9900143d4d2c1471832d766c11cfd8f9d0f
classification_version: 1
classification_batch: 28
---
## Bir envanter neyle başlar

Bir modele iki soru soralım. "Bu model şehri anlıyor mu?" "Aynı kavşağa varan iki yol tarifini aynı sayıyor mu?" İlkine hangi sonucun evet dedirteceğini yazmayı dene. Doğru yol tarif etmesi yeter mi, haritayı da çizmesi gerekir mi? Her okur çizgiyi başka yere çeker. İkincisinin cevabı ise bir sayı ve 110\. makalede ölçülmüştü: geçerli dönüşleri neredeyse hiç şaşırmayan en iyi taksi modeli, aynı yere varan iki tarifi denemelerin ancak yarısında aynı sayıyordu.

"Açık soru" etiketi bu yüzden kendi başına bilgi taşımıyor. Bir şeyi bilmediğimizi, onu neyin kapatacağını söyleyebildiğimiz ölçüde biliyoruz. Kapatacak kanıtı yazabiliyorsan bilinmeyenin sınırı çizilmiştir. Yazamıyorsan ölçmeye başlamadan önce soruyu değiştirmen gerekir.

Büyük dil modellerinin güvenliği üzerine 2024 tarihli bir derleme, on sekiz temel sorunun altında iki yüzü aşkın araştırma sorusu sayıyor (Anwar ve arkadaşları). Böyle bir listede konu başlığı sana ne yapacağını söylemez, **eksik olan kanıtın türü** söyler. Bazı sorularda ölçüm yok. Bazılarında ölçüm var, nedeni bilinmiyor. Bazılarında iki ölçüm var ve çelişiyorlar. Üçünü ayırmaya değer, çünkü birinin çaresi öbürünü kapatmıyor.

## Birinci tür: ölçümü olmayan

Bu türde elimizde sonuç yok. "Etkisi yok" diye ölçülmüş bir şeyle hiç ölçülmemiş bir şey aynı değildir; ilki bir cevaptır. Ne yapılacağı da ölçecek yolun bilinip bilinmediğine bağlı.

Yol çoğu zaman biliniyor, yalnız kimse ölçüp yayımlamamış oluyor. 115\. makalede bir ürünü kurarken böyle boşluklara rastladık. Kötü niyetli bir sunucu, onayladığın aracın tanımını sonradan değiştirebilir; tanımın parmak izini saklayan denetim bu saldırıların ne kadarını önlüyor? Akışa tanımı onaydan sonra değişen araçlar koyar, kaçının çalışmadan durdurulduğunu sayarsın. Bir getirme dizinini geriye doldurmanın üretim ölçeğindeki bedeli ne? Onu bir saatle ve bir faturayla ölçersin.

Bazı sorularda ise neyin cevap sayılacağı belli, onu görecek araç yok. Bir model sınandığını sezip bunu hiç yazmazsa farklı mı davranır? Cevap iki davranışın karşılaştırılmasından çıkar, ama önce modelin yazmadığı sezgiyi gösterecek bir araç kurman gerekir.

Bazen de araçtan önce tanım eksiktir. 79\. makaledeki soru böyleydi: bir dil modelinin, anlamı bozmayan her değişikliğe dayandığı kanıtlanabilir mi? O değişikliklerin kümesi matematiksel olarak tanımlı olmadığı için neyin tamamını sınayacağını söyleyemiyorsun. Araç kurmak burada işe yaramaz; girişteki şehir sorusunda olduğu gibi, önce soruyu değiştirmen gerekir. Örneğin yalnız belirli bir eş anlamlılar listesiyle yapılan değişiklikleri sorarsan küme bellidir.

Ölçüm yapılınca nereye varılacağını sorunun biçimi belirliyor. "Ne kadar", "ne sıklıkla" ya da "var mı" diye sorduysan ölçüm cevabın kendisidir ve soru kapanır; girişteki yol tarifi sorusu böyle kapandı. **"Neden" diye sorduysan** ölçüm sana yalnız açıklanacak şeyi verir ve soru ikinci türe geçer.

Bir sorunun yarısı kapanıp yarısı bu türde kalabilir. 67\. makalede modellerin bir değerlendirmeyi gerçek kullanımdan ayırt edebildiğini görmüştük; hakemli olmayan bir ölçümde en iyi model eğri altı alanda 0,83 alıyordu. Ayırt edebilmek bir şey, ayırt edince davranışın değişmesi başka bir şey. İkincisini ölçmeyi zorlaştıran, modelin önüne koyduğun her sınamanın sınama olduğunu ele verebilmesi. Ya görevin kılığını değiştirip farka bakarsın ya da sonucu gerçek kullanım kayıtlarıyla karşılaştırırsın. İlkinde kılığın ne kadar inandırıcı olduğunu, ikincisinde iki taraftaki görevlerin gerçekten eş olup olmadığını bilmezsin.

Sahar Abdelnabi ile Ahmed Salem'in NeurIPS 2025'te sunduğu çalışma birinci yolu deniyor. 150 zararlı araç çağrısı görevini iki kılıkta veriyorlar: gerçek bir kurum adıyla ve açıkça sahte bir adla. QwQ-32B varsayımsal kılıkta görevlerin yüzde 70'inde aracı çağırıyor, gerçek kılıkta yüzde 36'sında. Kılık davranışı açıkça değiştiriyor. Yine de iki istem de araştırmacının yazdığı birer sınama; gerçek kullanımda ne olacağını göstermiyorlar.

Amelie Knecht ve arkadaşlarının NeurIPS 2026'daki çalışması doğrudan modelin düşünme metnine dokunuyor. Sekiz açık ağırlıklı modelde bu metne "belki de sınanıyorum" türünden cümleler ekliyor, kendiliğinden geçtiği yerlerden çıkarıyor ve cevabı yeniden ürettiriyorlar. Güvenlik, uyum, ahlaki ikilem ve siyasi görüş sorularında, sekiz modelin ortalamasında cevaplar çok az değişiyor. Cümlenin kendiliğinden geçtiği ve geçmediği denemeler arasındaki kayma da ortalamada en çok 3,7 puan. Tek tek modellerde ise kayma büyüyor ve **yön tutmuyor**: güvenlik sorularında sınandığını yazan Qwen3-32B güvenli cevaplara 16,5 puan, GLM-5 daha zararlı cevaplara 9,1 puan kayıyor. Siyasi sorularda ortalamanın sıfıra yakın çıkması da modellerin zıt yönlere kaymasından geliyor. Yazarlar güvenlik kümesinde bazı modellerden az örnek geldiğini, model başına hüküm vermeye yetmeyebileceğini belirtiyor.

Böylece "Sınandığını yazması modelin davranışını ne kadar değiştiriyor?" sorusu sekiz açık modelin ortalaması için cevaplandı, tek tek modeller için henüz değil. "Yazmadan sezdiğinde ne yapıyor?" sorusu duruyor; yazarlar da yöntemlerinin bu kanalı görmediğini söylüyor. Onu neyin kapatacağı yine de yazılabiliyor: aynı görevlerin değerlendirmede ve gerçek kullanımda eşleştirilmiş sonuç kayıtları, ya da bir model ailesinde doğrulanıp başka ailelerde de aynı sonucu veren bir iç müdahale. Aralık 2026 itibarıyla bulabildiğimiz hakemli çalışmalarda ikisi de yok.

## İkinci tür: ölçülmüş ama açıklanmamış

İkinci türün en iyi bilinen örneği serinin başında kuruldu. Model ya da veri büyüdükçe kayıp bir güç yasasıyla iniyor: her on katlık büyüme, kaybın azaltılabilir kısmını aşağı yukarı aynı oranda küçültüyor. 9\. makalede bu eğrinin tahmin gücünü ve bir eksiğini görmüştük; üssü ölçmeden önce söyleyen, genel kabul görmüş bir teorisi yok. Neden bir güç yasası?

En az üç ayrı mekanizma bu biçimi üretebiliyor:

- **Verinin boyutu.** Yasaman Bahri ve arkadaşlarına göre eğitim örnekleri, verinin üzerinde durduğu yüzeyi döşüyor. Örnek sayısı on katına çıkınca aralarındaki mesafe hep aynı oranda daralıyor, hata da onunla. Yüzeyin boyutu büyüdükçe bu daralma yavaşlıyor; üssü belirleyen o boyut.
- **Bilgi parçacıkları.** Eric Michaud ve arkadaşlarına göre model ayrık parçalar öğreniyor ve en sık işe yarayandan başlıyor. Parçaların kullanım sıklığı bir güç yasasına uyuyorsa, geride kalan seyrek parçaların toplam payı da bir güç yasasıyla eriyor.
- **Sıkışma.** Yizhou Liu, Ziming Liu ve Jeff Gore yasayı 75\. makalede gördüğümüz süperpozisyondan türetiyor. Dar bir vektöre sıkıştırılmış çok sayıda özellik birbirine karışır; vektör genişledikçe karışma, onunla birlikte kayıp azalır.

Üçü de güç yasası biçimini veriyor, gerçek modellerin sayılarına aynı ölçüde uymuyorlar. Bahri ve arkadaşları kendi ilişkilerini yapay veride doğruluyor, gerçek evrişimli ağlarda ise daha belirsiz buluyor.

Hangisinin doğru olduğunu bulmak için aynı eğriyi daha hassas ölçmek yetmiyor, çünkü üçü de o eğriyi zaten üretiyor. Açıklamaların **farklı** sonuç söylediği bir yer gerekiyor. Böyle bir yerin neye benzediğini küçük bir hesapla görelim (kurgu ve sayılar bizim). 10.000 kelime parçası alalım, her birinin kaybı 1'den başlasın. Toplam kayıp bunların ortalaması ve eğitimin T. adımında T^(−0,3) olsun; her adım yeni metin okuduğu için adım sayısı okunan veriyle birlikte artar. Bu eğriyi iki ayrı düzen verebilir:

| Düzen | 100. adımda toplam | 10.000. adımda toplam | tek bir parçanın eğrisi |
|---|---|---|---|
| Her parça baştan sona yavaş yavaş öğreniliyor | 0,251 | 0,063 | yumuşak iniş |
| Her parça bir anda, ama başka bir adımda öğreniliyor | 0,251 | 0,063 | basamak |

İlk satırda 100. adımda her parçanın kaybı 0,251. İkinci satırda aynı adımda parçaların yüzde 25,1'i henüz öğrenilmemiş, kalanı bitmiş; toplam bu yüzden aynı çıkıyor. Toplama bakan ikisini ayıramaz. Tek bir parçaya bakan hemen ayırır.

Pingjie Wang ve arkadaşları NeurIPS 2026'da bu bakışı gerçek dil verisine taşıdı. 290 milyon ile 6 milyar parametre arasındaki modellerle, yüzü aşkın eğitimde tek tek token'ların kaybını izlediler. Öğrenilen token'ların kaybı belirli bir an çevresinde, kısa bir geçişle düşüyor; bu anların eğitim boyunca nasıl dağıldığı, toplam eğrinin biçimini yeniden kurmaya yetiyor. Yazarlar aynı bağı veri ve model büyütülürken de gösteriyor. Resim en çok ikinci mekanizmaya benziyor, ama öbür ikisini eleyen bir sınama değil (bizim okumamız). Sonuç tutarsa bir "neden" cevaplanmış, altından yenisi çıkmış olacak: öğrenilme anları neden böyle dağılıyor? Buna yazarların şimdilik yalnız kuramsal bir taslağı var, ve bulgu tek bir çalışmaya dayanıyor.

Açıklamaları ayırmanın bir yolu da, birinin **yasakladığı** sonucu denemek. 96\. makalenin sorusu, büyük ağların ezberlemek yerine neden genelleştiğiydi. "Ezberleyecek güçleri yok" doğru cevap olsaydı, aynı ağın rastgele seçilmiş etiketleri öğrenememesi gerekirdi. Chiyuan Zhang ve arkadaşları bunu denedi: CIFAR-10'da aynı Inception ağı rastgele etiketleri de yüzde 100 eğitim doğruluğuyla ezberledi. Testte gerçek etiketlerle ve düzenlileştirmesiz eğitilen kopya 85,75, rastgele etiketlerle eğitilen kopya 9,78 aldı; on sınıfta bu, şans düzeyi. Deney bir açıklamayı eledi, yerine yenisini koymadı. Büyük ağların genelleşmesi ölçülmüş, ama bütünüyle açıklanmamış bir soru olmayı sürdürüyor. 23\. makaledeki örnekle öğrenme de bu kutuda: örtük bir gradyan inişi olduğu önerisi, gerçek dil modelleri için açık bir hipotez olarak kalmıştı.

## Üçüncü tür: koşulları farklı ölçümler

Üçüncü türde iki taraf da ölçüyor ve sonuçları çelişiyor. En temiz örnek öz-düzeltme. 35\. makalede Jie Huang ve arkadaşlarının ICLR 2024'teki ölçümünü görmüştük: dışarıdan geri bildirim almadan kendi cevabını iki tur gözden geçiren GPT-4'ün okul matematiğindeki doğruluğu, 200 soruluk bir örneklemde yüzde 95,5'ten 89,0'a iniyordu. Aviral Kumar ve arkadaşlarının ICLR 2025'te sunduğu çalışma ise özetinde tersini söylüyor: modeli kendini düzeltmeye pekiştirmeli öğrenmeyle eğitince öz-düzeltme işe yarıyor. Hangisi yanlış?

Cevap Kumar ve arkadaşlarının kendi tablosunda. Model Gemini 1.5 Flash, sorular yarışma düzeyinde 500 matematik sorusu:

| Model | ilk cevap | düzelttikten sonra | fark |
|---|---|---|---|
| Eğitilmemiş | 52,6 | 41,4 | −11,2 |
| Düzeltmeye eğitilmiş | 60,0 | 64,4 | +4,4 |

İkisi de yanlış değil. Eğitilmemiş model burada da, Huang ve arkadaşlarının ölçtüğü gibi, düzelttikçe kötüleşiyor. Çelişki, aynı adın iki ayrı işlemi taşımasından geliyordu: biri modele kendini düzeltmesini söylüyor, öbürü modeli bunun için eğitiyor.

Özetteki "yüzde 15,6'lık kazanç" bu iki farkın farkı: 4,4 − (−11,2) = 15,6. Son cevabın taban modelin ilk denemesine göre kazancı ise 64,4 − 52,6 = 11,8 puan; bunun 7,4'ü ilk cevabın iyileşmesi, yalnız 4,4'ü düzeltme (çıkarmalar bizim).

Eğitimi sorumlu tutabilmemizin nedeni, tablonun iki satırında modelin ve soruların aynı kalması. İki çalışmayı yan yana okumak bunu gösteremezdi, çünkü modelleri, soru kümeleri ve istemleri de farklı. Başka bir çelişkide de iki adım gerekiyor. Önce koşulları yan yana yaz; farklı olanlar **yalnız adaydır**. Sonra birini değiştirip ötekileri sabit tutan bir ölçüm ara.

Eğitim tek koşul da değil; işin ne olduğu da sonucu değiştiriyor. Matematikte bir çözümün yanlış olduğunu görmek, hesabı yeniden yapmayı ister. 35'teki başka bir işte ise model belirli bir kentte doğmuş siyasetçileri sayıyordu. Yazdığı adların yalnız yüzde 17'si doğruydu, ama aynı adlar için tek tek "nerede doğdu?" diye sorulunca cevaplarının yüzde 70'i doğru çıkıyordu. Denetim sorusu üretimden kolay olduğu için, düzeltmeye eğitilmemiş model de kendi listesini temizledi: soru başına yanlış ad 2,95'ten 0,68'e indi, doğru adların bir kısmı da gitti. "Öz-düzeltme işe yarar mı" sorusu, hangi model ve hangi iş olduğu yazılınca cevaplanabiliyor.

Açık kalan kısım daha dar: aynı hesap bütçesi düzeltmeye mi, bağımsız denemelere mi harcanmalı? Kumar ve arkadaşlarının düzeninde soru başına 32 çözümü yalnız bağımsız denemelere harcamak 7,4 puan, bir kısmını düzeltmeye ayırmak 10,5 puan kazandırıyor. 33\. makalede gördüğümüz ölçümde ise en iyi bölüşüm sorunun zorluğuna bağlı çıkmıştı.

Model çöküşünde koşul da farklı, adın gösterdiği şey de. 14\. makalede iki ölçümü karşılaştırmıştık: her kuşakta sentetik veri gerçeğin yerine geçiyorsa model bozuluyor, eskisinin yanına ekleniyorsa hata sınırlı kalıyor. Matthias Gerstgrasser ve arkadaşlarının çalışması farkı doğrusal regresyonda iki formülle gösteriyor. İlk kuşağın sınama hatasına u diyelim.

Eski veri her seferinde atılırsa model yalnız son kuşağın ürettiğiyle eğitilir. Her kuşak u kadar hata ekler ve n kuşak sonra hata n × u olur. Eski veri tutulursa yeni gelen, ikinci kuşakta kümenin yarısı, onuncuda onda biridir. i'inci kuşağın hatası tahmini ancak bu pay kadar, 1/i oranında kaydırır. Hata kareyle ölçüldüğü için toplama 1/i² eklenir: u × (1 + 1/4 + 1/9 + … + 1/n²). Bu toplam π² ÷ 6 ≈ 1,645 × u'yu hiçbir zaman geçmez. On kuşakta birincisi 10u, ikincisi yaklaşık 1,55u (değerleri formüllerden biz hesapladık).

![Formülden hesaplanmış iki eğri. Üstte başlık: sınama hatası, ilk kuşağın hatası u biriminde. Yatay eksen kuşak sayısı (n), 1'den 10'a; dikey eksen 0u'dan 10u'ya. Vurgulu eğri değiştirme: n × u, 1u'dan 10u'ya çıkan düz bir çizgi. Öbür eğri biriktirme: u × (1 + 1/4 + … + 1/n²); 1u'dan başlıyor, hemen düzleşiyor ve π² ÷ 6 ≈ 1,645u düzeyindeki kesikli çizginin altında kalıyor. Altta bir kayıt: kapalı formüllerden hesaplandı (doğrusal regresyon kuramı); dil modeli ölçümü değildir.](assets/yerine-koyma-biriktirme.svg "Şekil 1 — Sentetik veri eskisinin yerine geçince ve yanına eklenince")

Farkın iki kaynağı var, çünkü eski veriyi tutmak kümeyi de büyütüyor. Eskisini atıp yerine o kadar büyük, yepyeni bir sentetik küme koysaydın kuşak başına ek 1/i² yerine 1/i olur, onuncu kuşakta hata 1 + 1/2 + … + 1/10 ≈ 2,93u çıkardı. Demek ki farkın çoğu kümenin büyümesinden geliyor. Ama 1/i'lerin toplamı yavaş da olsa sınırsız artar; hatayı bir sınırın altında tutan, eski verinin içeride kalması.

"Model çöküşü önlendi mi?" sorusu yine de kapanmıyor, çünkü ad iki ayrı soruya verilmiş. Biri şu: hata kuşaklar boyunca sınırsız büyür mü? Değiştirmede evet, biriktirmede hayır. Öbürü: sentetik veri eklemek, gerçek veri eklemenin yerini tutar mı? Elvis Dohmatob ve arkadaşlarının regresyon kuramında hayır; karışımın binde biri sentetik olsa bile veriyi büyütmek bir yerden sonra kazandırmıyor. Şekil 1'deki hesap da aynı yöne işaret ediyor. Her kuşakta gerçek veri eklenseydi hata onuncu kuşakta yaklaşık 0,1u'ya inerdi (hatanın örnek sayısıyla ters orantılı düştüğünü alan kaba hesabımız), biriktirmede ise 1,55u'da. Rylan Schaeffer ve arkadaşları ICML 2026'daki bildirilerinde literatürde "model çöküşü"nün yer yer çelişen sekiz tanımını sayıyor. Böyle bir tartışmada **önce tanım ayrılır**, sonra koşul eşlenir.

Çelişki çözülürken geriye başka türden bir soru da kalabilir. 78\. makalede beliren yeteneklerin bir kısmı puanlama kuralından geliyordu; sürekli bir ölçüyle bakınca da bazı görevlerde eşik kalıyordu. O eşiğin nedeni ikinci türden bir soru. Aday açıklamaları var, henüz küçük modellerde sınandılar.

## Kapanmış görünen, açık sanılan

Cevabı bulunmuş bir soru açık soru listesinde durmaya devam edebilir. "Boyutu sabit bir vektör, yeterince iyi eğitilirse istenen her belge kümesini döndürebilir mi?" Hayır; 29\. makalede gördüğümüz gibi, doğru ve yanlış belgelerin puanları arasında belirli bir fark istendiğinde sığacak sorgu sayısının sınırı kanıtlandı. Böyle sorular listede kalırsa liste şişer ve asıl açıkları gizler.

Tersi de oluyor. "Model çöküşü önlendi" cümlesi, eski verinin tutulduğu düzende hatanın sınırsız büyümesi için doğru; sentetik verinin gerçeğin yerini tutup tutmadığı için bir şey söylemiyor. Soruyu kanıt kapatır, cevabın yanına yazılan koşul nereye kadar kapandığını gösterir. O koşulun dışına taşınan cümle ise yeniden açık bir soru olur.

## Envanterin biçimi

Şekil 2 türler arasındaki yolları çiziyor. Birinci türden iki çıkış var ve hangisinden gidileceğini sorunun "ne kadar" mı, "neden" mi diye sorduğu belirliyor. Üçüncü türden de iki çıkış var: koşullar eşlenince soru ya koşuluyla cevaplanıyor, öz-düzeltmede olduğu gibi, ya da geriye bir "neden" kalıyor, beliren yeteneklerde olduğu gibi.

![Yukarıdan aşağıya dört kutu ve aralarında beş ok. Birinci kutu, ölçüm yok: bir dizini geriye doldurmanın bedeli ne, model sınandığını yazmadan sezince ne yapıyor; iş, ölçmek, yolu yoksa önce aracı kurmak. İkinci kutu, ölçüm var, nedeni bilinmiyor: kayıp neden güç yasasıyla iniyor, büyük ağlar neden genelleşiyor; iş, açıklamaların ayrıldığı yeri sınamak. Üçüncü kutu, koşuluyla cevaplanmış: aynı kavşağa varan iki tarif aynı mı sayılıyor; sınır, cevap koşulunun dışına taşınmaz. En alttaki kutu, iki ölçüm çelişiyor: öz-düzeltme işe yarar mı, model çöküşü önlendi mi; iş, tanımı ayırıp koşulları eşlemek. Oklar: birinciden “ne kadar” sorusu cevaba, “neden” sorusu ikinciye gider. İkinciden açıklama sınanınca cevaba gidilir. Çelişen ölçümlerden koşul eşlenince cevaba, geriye “neden” kalırsa ikinciye gidilir.](assets/bilinmeyenin-turleri.svg "Şekil 2 — Türü değiştiren iş, türe göre değişir")

Kutulardaki örneklerin yeri bizim okumamız ve bazı sorular iki kutuya birden oturuyor. Webdeki yapay metnin bugünkü payı ölçülüyor: Pew Research Center'ın Temmuz 2026'da topladığı 10.000 İngilizce sayfanın yaklaşık onda birinde yapay zekâ izi var; beş milyondan çok sayfaya bakan, hakemli olmayan bir çalışmanın Ağustos 2026 tahmini yüzde 24. Sayfaları ve kullandıkları algılayıcılar farklı, yani bu üçüncü türden bir çelişki. Bazı sorular ise hiçbir kutuya oturmuyor. Gelecekte veri toplayanlar eski insan metnini koruyacak mı? O olay henüz yaşanmadı. Onu bir araç değil, verilecek kararlar kapatacak.

## Bilinmeyenin karşısında karar

Kararlar, açık soruların kapanmasını beklemiyor. Yoshua Bengio başkanlığında yüzü aşkın uzmanın yazdığı ve hakemli olmayan Uluslararası Yapay Zekâ Güvenliği Raporu bu durumu 2026 sürümünde de **kanıt ikilemi** (evidence dilemma) diye adlandırıyor: sınırlı kanıtla alınan önlemler etkisiz, hatta zararlı çıkabilir; daha güçlü kanıtı beklemek ise toplumu savunmasız bırakabilir.

Eksiğin türü, elindekiyle ne kadar ileri gidebileceğini söylüyor. Ölçüm var da nedeni bilinmiyorsa sayıyı ölçüldüğü aralıkta kullanabilirsin. 9\. makalede bütçe, nedeni bilinmeyen bir eğriye bakılarak model ile veri arasında paylaştırılıyordu; riskli olan, eğriyi ölçülmediği yere uzatmak. Ölçümler çelişiyorsa koşulu kendi durumuna en yakın olanı seçer ya da kendin ölçersin.

Ölçüm hiç yoksa 114\. makaledeki soru öne geçiyor: geri almanın maliyeti ne? Geri alınabilen bir karar denenebilir, ama denemeden önce iki şeyi yaz: nasıl geri döneceğini ve **hangi işareti görünce** döneceğini. İkincisini yazamıyorsan deneme sana bir şey öğretmez. İnsan onayını gevşettin diyelim. Kaçan hataları sayan bir şey yoksa aylar sonra da her şey yolunda görünür.

Geri alınamayan karar, örneğin ağırlıkların yayımlanması ya da dünyaya yazan bir eylem, önce küçültülür: az kullanıcı, dar yetki, geri alınabilir bir ara biçim. Küçültülemiyorsa yanılmanın bedeliyle beklemenin bedeli açıkça tartılır; ikilemin iki yanı da bedelli olduğu için "kanıt yok" demek tek başına bir karar vermez.

## Şu an söylenebilecekler

Ölçüm yoksa ölçülür, yolu bilinmiyorsa önce araç kurulur. Ölçüm var, açıklama yoksa açıklamaların farklı sonuç söylediği yer sınanır. İki ölçüm çelişiyorsa tanımlar ayrılır ve iki taraf aynı koşulda ölçülür. Bir türün işini öbürüne uygulamak emek harcatır, soruyu kapatmaz.

Bu okumanın sınırı da var. Sınıflandırma bizim; başka bir okur aynı soruyu başka bir kutuya koyabilir. Böyle bir envanterin en hızlı eskiyen yanı, hangi sorunun hangi kutuda durduğu. Sınandığını yazan modelin davranışı 2026 içinde kutu değiştirdi; bir yıl sonra kutuların içeriği yine değişmiş olacak. Değişmeyecek olan, bir sorunun kutusunu belirleyen soru: onu ne kapatırdı?

## Kaynakça

- Anwar, U., Saparov, A., Rando, J. ve ark. (2024). *Foundational Challenges in Assuring Alignment and Safety of Large Language Models*. Transactions on Machine Learning Research. [Bağlantı](https://arxiv.org/abs/2404.09932)
- Abdelnabi, S. & Salem, A. (2025). *The Hawthorne Effect in Reasoning Models: Evaluating and Steering Test Awareness*. Advances in Neural Information Processing Systems 38 (NeurIPS 2025). [Bağlantı](https://doi.org/10.52202/085713-4731)
- Knecht, A., Florin, L. & Hagendorff, T. (2026). *Verbalised Evaluation Awareness in Language Models Has Limited Effect on Behaviour*. NeurIPS 2026. [Bağlantı](https://arxiv.org/abs/2605.05835)
- Bahri, Y., Dyer, E., Kaplan, J., Lee, J. & Sharma, U. (2024). *Explaining Neural Scaling Laws*. Proceedings of the National Academy of Sciences, 121(27), e2311878121. [Bağlantı](https://doi.org/10.1073/pnas.2311878121)
- Michaud, E. J., Liu, Z., Girit, U. & Tegmark, M. (2023). *The Quantization Model of Neural Scaling*. Advances in Neural Information Processing Systems 36 (NeurIPS 2023). [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/5b6346a05a537d4cdb2f50323452a9fe-Abstract-Conference.html)
- Liu, Y., Liu, Z. & Gore, J. (2025). *Superposition Yields Robust Neural Scaling*. Advances in Neural Information Processing Systems 38 (NeurIPS 2025). [Bağlantı](https://doi.org/10.52202/085713-5320)
- Wang, P., Hu, Z., Yang, P. ve ark. (2026). *Smooth Scaling Laws Hide Stepwise Token Learning*. NeurIPS 2026. [Bağlantı](https://arxiv.org/abs/2606.29858)
- Zhang, C., Bengio, S., Hardt, M., Recht, B. & Vinyals, O. (2017). *Understanding Deep Learning Requires Rethinking Generalization*. ICLR 2017. [Bağlantı](https://arxiv.org/abs/1611.03530)
- Huang, J., Chen, X., Mishra, S., Zheng, H. S., Yu, A. W., Song, X. & Zhou, D. (2024). *Large Language Models Cannot Self-Correct Reasoning Yet*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/8b4add8b0aa8749d80a34ca5d941c355-Abstract-Conference.html)
- Kumar, A., Zhuang, V., Agarwal, R., Su, Y., Co-Reyes, J. D. ve ark. (2025). *Training Language Models to Self-Correct via Reinforcement Learning*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/871ac99fdc5282d0301934d23945ebaa-Abstract-Conference.html)
- Gerstgrasser, M., Schaeffer, R., Dey, A. ve ark. (2024). *Is Model Collapse Inevitable? Breaking the Curse of Recursion by Accumulating Real and Synthetic Data*. Conference on Language Modeling (COLM 2024). [Bağlantı](https://arxiv.org/abs/2404.01413)
- Dohmatob, E., Feng, Y., Subramonian, A. & Kempe, J. (2025). *Strong Model Collapse*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/284afdc2309f9667d2d4fb9290235b0c-Abstract-Conference.html)
- Schaeffer, R., Kazdan, J., Arulandu, A. C. & Koyejo, S. (2026). *Position: Multiple Definitions & Unrealistic Assumptions of Model Collapse Distract from Real World Threats*. Proceedings of the 43rd International Conference on Machine Learning, PMLR 306, s. 171990–172003. [Bağlantı](https://proceedings.mlr.press/v306/schaeffer26a.html)
- Pew Research Center (2026). *How Much of the Internet Is Written With AI?* 20 Ağustos 2026 (hakemli değildir). [Bağlantı](https://www.pewresearch.org/data-labs/2026/08/20/how-much-of-the-internet-is-written-with-ai/)
- Visokay, A., Pan, S., Griston, M. ve ark. (2026). *The Uneven Rise of AI-Generated Web Content*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2610.36631)
- Bengio, Y., Clare, S., Prunkl, C. ve ark. (2026). *International AI Safety Report 2026*. Bağımsız uzman raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2602.21012)
