---
article_id: article_a37e544d-fb75-401b-891b-ae6b095f6b35
title: "Yapılandırılmış Çıktı: JSON, Kod ve Kısıtlı Üretim"
slug: yapilandirilmis-cikti-json-kod-ve-kisitli-uretim
category: reasoning-and-memory
level: intermediate
reading_order: 30
summary: "Cevabı bir program okuyacaksa biçimi rica etmek yetmez. Biçimi zorlamanın neyi garanti ettiğini, modelin cevabını nerede bozabildiğini ve gerekçenin neden cevaptan önce yazıldığını örnekler ve ölçümlerle gösterir."
tags:
  - kisitli-uretim
  - yapilandirilmis-cikti
  - dilbilgisi
  - sema-tasarimi
  - kod-cozme
content_hash: sha256:1c8887e905361da0667a2d2648f783ae14a6c429c818a484177c299b8f2349c1
classification_version: 1
classification_batch: 6
revised_at: "2026-12-24"
revision_note: "Maske örneğinin sayıları düzeldi (iki dal eşit: 0,45). Şemalı düşüşün iki modelde çoğu okunamayan JSON'muş; “ara adım isteyen işte kısıtı gevşet” öğüdü kalktı."
---
## Cevabı bir program okuyacaksa

Bir lokantanın rezervasyon programı modele soruyor: 3 masada dörder kişi varsa toplam kaç kişi eder? Model "Elbette! Cevap 12." yazıyor. Bunu bir insan okusa sorun yok. Program ise "cevap" adlı bir alan arıyor, bulamıyor ve duruyor. Çıktıyı bir program okuyacaksa doğru olması yetmez, **ayrıştırılabilir** de olması gerekir.

Programların en çok beklediği biçimlerden biri JSON'dur, birbirlerine veri verirken kullandıkları bir yazım:

`{"gerekce": "3 masa, her masada 4 kişi: 3 × 4 = 12", "cevap": 12}`

Süslü ayraçların arası bir **nesne**dir. Tırnak içindeki ad anahtar, iki noktadan sonraki kısım değerdir; bir anahtarla değeri birlikte bir **alan** eder. Program "cevap" alanını adıyla bulur ve 12'yi alır. Ayrıştırmak bu okuma işidir ve hoşgörüsü yoktur: iki alanın arasındaki virgül eksikse program hiçbir alanı okuyamaz.

Modelden bir biçim **istemek**, o biçimi almayı garanti etmiyor. Garanti veren bir yol var, ama o yol cevabın içeriğine de dokunabiliyor.

## Üç sertlik derecesi

Aynı amaca giden üç yol var ve aralarındaki fark, kısıtın nerede uygulandığı.

**Talimatla istemek.** Sistem istemine "cevabını şu şemaya uyan bir JSON olarak ver" yazarsın. En esnek yol ve hiçbir garantisi yok; model şemayı ihlal edebilir, açıklama ekleyebilir, alan adını değiştirebilir.

**İki aşamalı çevirme.** Önce modelden serbest metinle cevap istersin, sonra ikinci bir çağrıda o cevabı hedef biçime çevirtirsin. İçerik üretimiyle biçime uymayı birbirinden ayırır.

**Kısıtlı üretim** (constrained decoding). Kısıtı isteme değil, **kod çözme katmanına**, yani her token'ın seçildiği adıma koyarsın. 10\. makalede her adımda sözlüğün tamamı üzerinde bir dağılım vardı ve ondan bir token çekiyorduk. Kısıtlı üretimde çekilişten hemen önce, o an biçimi bozacak bütün token'ların olasılığı sıfırlanır; bu işleme **maske** deniyor. Uygulamada yasak token'ların softmax'a giren skoru (logit) eksi sonsuz yapılır, 6\. makalede dikkatin yasak konumlarına yapılanın aynısı. Kalanların payları böylece kendiliğinden bire tamamlanır.

Garantinin bir koşulu var. Maske, şu ana kadar yazılanın geçerli bir metnin başlangıcı olmasını sağlar. Üretim kendiliğinden biterse çıktı biçime uyar; uzunluk sınırında kesilirse elinde kapanmamış bir ayraç kalır ve program onu okuyamaz.

Hangi token'ın yasak olduğunu bir **ayrıştırıcı** (parser) söyler. Şimdiye kadar üretilmiş metni izler ve her adımda "hangi token'lar geçerli bir devam başlatabilir" sorusunu cevaplar. JSON üretiyorsan ve son yazılan karakter `{` ise sırada üç tür karakter olabilir: boşluk, tırnak ya da `}`. Token olarak seçenek daha çoktur, çünkü bir token birkaç karakter taşıyabilir; karakterleri sırayla okunduğunda ayrıştırıcıyı hiçbir yerde takmayan her token geçerlidir. Bu yazı için GPT-4o'nun sözlüğünde saydık: yaklaşık 200.000 token'ın 743'ü bu noktada geçerli, binde dördü bile değil.

Adım adım izleyelim. Model `{` yazmış olsun; ayrıştırıcının durumu "nesne açıldı, ilk anahtar bekleniyor"dur. Model tırnağı seçtiğinde durum "anahtar yazılıyor"a geçer ve geçerli küme genişler, çünkü anahtar her adı alabilir. Beklenen alan adlarını, türlerini ve hangilerinin zorunlu olduğunu tanımlayan bir **şema** (schema) da dayatılmışsa küme yeniden daralır: anahtar yalnızca şemadaki adlardan biri olabilir, hatta ilk harf seçildiği anda geri kalanı tek bir olasılığa inebilir. Kapanış tırnağından sonra, boşluk dışında geçerli tek karakter iki noktadır; ondan sonra değerin türü şemadan okunur.

Değer bir metinse durum tersine döner. Tırnak açıldıktan sonra aynı sözlüğün yaklaşık yüzde 98'i geçerlidir. Demek ki şema iskeleti belirler, gerekçe alanının içinde ne yazıldığına neredeyse hiç karışmaz. Gerekçeyi etkileyişi başka yoldandır: ona yer açar ya da açmaz, o yeri cevabın önüne ya da arkasına koyar.

"Geçerli JSON döndür" garantisi ile "şu şemaya uy" garantisi de aynı şey değil. Birincisi ayraçların dengeli, tırnakların kapalı olmasını sağlar; alan adlarına karışmaz. İkincisi adları, türleri ve zorunlu alanların, yani atlanamayacak olanların bulunmasını dayatır. Alanların sırasını dayatıp dayatmadığı ise araca bağlıdır, çünkü JSON'un tanımında bir nesnenin alanları sırasızdır. Anthropic'in belgesine göre (Aralık 2026) Claude zorunlu alanları şemadaki sırayla yazar, zorunlu olmayanlar araya herhangi bir yerden girebilir.

![Yan yana iki çubuk grafiği, aynı ölçekte. Solda bütün adaylar ve olasılıkları: tırnak 0,22, ad 0,31, kapanış ayracı 0,05, boşluk 0,12, köşeli ayraç 0,18, 5 rakamı 0,08, x 0,03, iki nokta 0,01. Geçerli üç aday, yani tırnak, kapanış ayracı ve boşluk dolu; ötekilerin üzeri çizili. Sağda maskeden sonra yalnız bu üçü kalmış ve büyümüş: tırnak 0,56, boşluk 0,31, kapanış ayracı 0,13. Altta geçerlilerin toplamının 0,39 olduğu ve her birinin 0,39'a bölündüğü, geçerliliğe üretilen metni izleyen bir ayrıştırıcının karar verdiği, sayıların örnek olduğu yazar.](assets/uretim-maskesi.svg "Şekil 1 — Çekilişten önce daraltılan dağılım")

Maskenin 10\. makaledeki kesme kurallarından önce mi sonra mı uygulandığı da sonucu değiştirir. Şekil 1'in sayılarıyla p = 0,9 çekirdek örneklemeyi düşün: en olası adaylar, toplamları 0,9'a varana kadar tutulur. Önce kesersen `ad`, tırnak, `[`, boşluk ve `5` birlikte 0,91 eder ve `}` dışarıda kalır; maske ardından gelince model bu adımda nesneyi kapatamaz. Önce maskelersen tırnakla boşluk 0,87'de kalır, `}` de içeri girer ve yüzde 13 pay alır. Sıcaklıkta böyle bir fark çıkmaz, çünkü bütün skorları aynı sayıya böler. Aynı istem ve aynı şemayla iki kütüphanenin farklı çıktı vermesinin bir nedeni bu sıralamadır.

## Maskenin ilk sessiz bedeli: yerel karar

Maske yalnızca geçersiz token'ları eliyorsa, geriye kalan seçim modelin kendi tercihi olmaz mı? Yani kısıt, modeli yalnızca hatalardan mı koruyor? Hayır. Kanghee Park ve arkadaşlarının NeurIPS 2024'te sunduğu çalışma nedenini küçük ve elle izlenebilir bir örnekle gösteriyor.

Modelden "1 ile biten bir ikili dizi üret" diye istiyorlar. Serbest bırakılan model (Mixtral 8x7B) bunu yaklaşık yüzde 90 oranında doğru yapıyor. Sonra bir **dilbilgisi** (grammar), yani hangi dizilerin geçerli olduğunu söyleyen kurallar dayatıyorlar: geçerli diziler ya tam olarak `00000` ya da 1 ile başlayan beş hanelilerdir.

Çalışmanın mekanizmayı göstermek için çizdiği örnek dağılımda model ilk token'da 0'a da 1'e de 0,45 olasılık veriyor; kalan 0,10 başka token'ların. İkisi de geçerli bir sona açıktır: 0 ile yalnızca `00000`'a, 1 ile on altı ayrı diziye gidilebilir. Dolayısıyla maske ikisini de bırakır, gerisini atar ve payları yeniden ölçekler: 0,45 ÷ (0,45 + 0,45) = 0,5. Model on seferin beşinde 0'ı seçer ve seçtiği anda tuzağa düşer, çünkü o daldaki tek geçerli dizi 1 ile bitmez.

Öteki dal da güvenli değildir. On altı dizinin sekizi 1 ile biter; örnekte model bu dalda 0 ile 1'e eşit olasılık verdiği için, oraya giren üretimlerin ancak yarısı 1 ile biter. Küçük örnek demek ki 0,5 × 0,5 = 0,25'lik bir başarı öngörüyor. Gerçek modelde ölçülen de buna yakın: oran yüzde 90'dan **yüzde 30'a** düşüyor. Dilbilgisi kusursuz biçimde uygulanmıştır; istem ise çiğnenmiştir.

![Başlangıçtan iki dal çıkan bir ağaç. Sol dal 0, sağ dal 1; ikisinin de olasılığı 0,45. Sol dal tek kutuya, 00000 dizisine iner: tek tamamlama, 1 ile bitmiyor. Sağ dal dört kutuya açılır; ikisi 1, ikisi 0 ile biter: on altı tamamlama, yarısı 1 ile bitiyor. Dalların altında buradan geçerli bir sona varma olasılığı yazar: solda on milyarda 4, sağda yüzde 2. En altta maskenin iki dalı da açık bulduğu ve 0,45 ÷ 0,90 = 0,5 ile eşit pay verdiği, varma olasılıklarını görmediği, dal olasılıklarının çalışmanın örnek dağılımı olduğu belirtilir.](assets/yerel-karar-kuresel-sonuc.svg "Şekil 2 — Maskenin göremediği şey")

Şekil 2 hatanın nerede olduğunu gösteriyor. Maske "bu token geçerli bir yere varabilir mi" sorusunu cevaplar. Cevaplamadığı soru şudur: "ne kadar olası bir yere varır?" Sol dalda beş tane 0,45'in çarpımı yaklaşık 0,018'dir; dalı imkânsız kılan bu değil. Model beş sıfırdan sonra durmaya yalnız yüz milyonda bir olasılık veriyor, çünkü 0 ile başlasa da 1'i yazana kadar sürdürmek istiyor. Dilbilgisi ise onu beşinci sıfırda durmaya zorluyor. Bütün dizinin olasılığı böylece on milyarda ikiye iniyor. Yerel olarak yüksek olasılıklı bir token, küresel olarak neredeyse imkânsız bir dala açılabilir.

Aradığımız doğru dağılım, modele serbestçe yazdırıp geçersiz çıktıları çöpe atsaydık elimizde kalandır. Geçerli çıktı seyrekse bu yol binlerce boşa deneme ister. Aynı dağılımı adım adım kurmak için her adayı, kendi olasılığı ile oradan geçerli bir sona varma olasılığının çarpımıyla tartmak gerekir. Örnekte birinci çarpanlar eşit. İkincisi 0'dan sonra dört tane 0,45 ile yüz milyonda birin çarpımıdır, on milyarda dört eder. 1 dalında ise model 0'a, 1'e ve 1'den sonra durmaya 0,3'er veriyor. Ortadaki üç hane serbest olduğu için her biri 0,6, son hanenin 1 olması 0,3, orada durmak 0,3: çarpımları yaklaşık yüzde iki. Arada milyonlarca kat vardır. Maske bu ikinci çarpana yalnız "sıfır mı, değil mi" diye bakar. Aynı çalışma, dalların gerçekte ne kadar olasılık taşıdığını önceki örneklerden öğrenen bir yöntem öneriyor; amaç, kısıtı korurken doğru dağılıma yaklaşmak.

Aynı kalıp gerçek bir şemada da kurulabilir. Kurgu bir örnek: şema ya `{"hata": metin}` ya da `{"sonuc": sayı}` istiyor, model ise iki alanı birden yazmaya alışık: `{"hata": null, "sonuc": 12}`; buradaki `null` "boş" demek. "hata" geçerli bir başlangıç olduğu için maske onu bırakır. Ardından gelecek `null` yasaktır, orada bir metin olmak zorundadır; model olmayan bir hatayı uydurur. "hata"nın yüksek olasılığı, şemanın az sonra yasaklayacağı bir devamdan geliyordu. Kaymayı seçenek sayısı değil bu pay büyütür: her dalda devamların aynı oranı geçerli kalıyorsa maske hiçbir şeyi kaydırmaz.

## İkinci sessiz bedel: token ızgarası

İkinci sorun 15\. makaleden tanıdık. Dilbilgisi karakterlerle konuşur; model token'larla. İkisi hizalı değildir.

Model bir nesneye başlarken ayraçla tırnağı birlikte yazabilir; `{"` GPT-4o'nun sözlüğünde tek bir token'dır. Naif bir maske ise dilbilgisinin birimlerini teker teker bekler: önce `{`, sonra tırnak. İkisini birlikte taşıyan parçayı listesinde bulamaz ve eler. Birden çok birime yayılan bu parçalara **köprü token'ı** (bridge token) deniyor. Onlar elenince model aynı JSON'u kendi seçmeyeceği, ona düşük olasılıklı gelen bir bölmeyle yazmak zorunda kalır. Token hizalı bir maske parçayı karakter karakter ayrıştırıcıya okutur, takılmadığını görür ve bırakır.

Luca Beurer-Kellner ve arkadaşlarının ICML 2024'te sunduğu çalışma bunun bedelini ölçtü. Mistral 7B modeline GSM8K sorularını, yani ilkokul düzeyinde, birkaç işlem isteyen sözlü problemleri JSON biçiminde cevaplatıyorlar:

| Düzen | Doğruluk |
|---|---|
| kısıtsız üretim | 0,415 |
| hizalamayı gözetmeyen sabit şablon (Guidance) | 0,345 |
| aynı şablon, boşluklar modele bırakılmış | 0,403 |
| üretim sırasında ayrıştırıcı çalıştıran dilbilgisi maskesi (llama.cpp) | 0,375 |
| token hizalı maske (DOMINO) | 0,418 |

Doğruluklar oran olarak verilmiş: 0,415, soruların yüzde 41,5'i demek. Araçların 2024'teki sürümleri ölçüldü. Sabit şablonda iskeleti insan yazar, model yalnız değerleri doldurur; boşlukları modele bırakmak kaybın çoğunu geri getiriyor. Oysa çıktının iyi biçimli olma oranı beş düzende de birbirine yakın, 0,95 ile 0,98 arası; eksik kalan birkaç puan, modelin penceresine sığmayıp yarım kalan cevaplar. Fark biçimde değil, hangi token yolundan geçildiğinde. Yalnız llama.cpp'nin 4 puanlık kaybında yazarlar nedeni ayırmıyor.

Aynı çalışma, tek bir token'ın sıradaki birimin ötesinde kaç birim daha kapsayabileceğini de değiştiriyor. Hiç izin vermeyen maske doğruluğu 0,308'e, bir birime izin veren 0,100'e düşürüyor; sınır koymayan maske kısıtsız üretimle aynı düzeyde. Sıranın düz olmaması öğretici: belirleyici olan, izin verilen uzunluktan çok hangi köprü token'larının yasak kaldığı. Yazarların incelemesi aradaki halkayı da gösteriyor. Cevap biçimi ara adımları bir listeye yazdırıyor. Bir adımı kapatıp yenisine geçiren `},` parçası yasaklanınca Llama-2 birden uzun liste yazamıyor, yani ikinci ara adıma geçemiyor.

Bu ölçümdeki kaybın kaynağı kısıtın kendisi değil, **kötü uygulanmış** kısıt. Hizayı düzeltmek ise birinci bedeli gidermez: `00000` örneğinde yasaklanan bir köprü token'ı yoktu, oran yine çöktü. O bedel seçimin adım adım yapılmasından gelir.

Kısıt üretimi yavaşlatmak zorunda da değil. İskelette sıradaki karakterler çoğu zaman bellidir: alan adının kalanı, iki nokta, tırnak. Token hizalı yöntem bunları önceden tahmin edip modele tek geçişte doğrulatıyor, 28\. makaledeki spekülatif üretimin taslak modelsiz hâli gibi. Matematik şemasında böylece kısıtsız üretimden 1,77 kat **hızlı** çalışıyor. Lianmin Zheng ve arkadaşlarının NeurIPS 2024'te sunduğu çalışma da tek devamlı zincirleri tek geçişte yazıyor; sonra metni yeniden token'lara bölüyor, çünkü karakterler belli olsa da modelin onları hangi parçalarla yazacağı belli değildir. Kazanç iskeletin payına bağlı. Şemasız JSON'da hız kısıtsız üretimin 0,96 ile 1,12 katı arasında, C kodunda ise 0,78 ile 0,85 katı: orada kısıt yavaşlatıyor.

## Neyi zorlayabilirsin, neyi zorlayamazsın

Maskeye çevrilecek kuralları yazmanın iki yaygın yolu var. **Düzenli ifade** (regular expression) sırayı ve tekrarı tanımlar: `\d{4}-\d{2}-\d{2}` dört rakam, tire, iki rakam, tire, iki rakam demektir ve bir tarihin yazılışını zorlar. Yapamadığı şey, kaç ayracın açık kaldığını saymaktır. JSON'da bir nesnenin içinde başka nesneler olabildiği için saymak gerekir; bunu **bağlamdan bağımsız dilbilgisi** (context-free grammar) yapar. Bir şema da önce böyle kurallara, sonra maskeye çevrilir.

Asıl sınır, bu kuralların neyi görebildiğinde. Bir satır kod al: `tutar = topla(fiyat, kargo)`. Burada `topla` bir **işlev**, yani bir programın çağrılabilir parçası. Ayraç içinde ona verilen değerler **argümanlar**, `tutar`, `fiyat` ve `kargo` ise bir değere takılmış adlar, yani **değişkenler**. Satırda yanlış gidebilecek şeyler üç basamağa ayrılır:

- **Biçim.** Ayraç kapanmış mı, virgül yerinde mi? Dilbilgisinden kurulan maske bunu garanti eder.
- **İç tutarlılık.** `topla(fiyat)` bir argüman eksik, `toplaa(fiyat, kargo)` var olmayan bir işlevi çağırıyor, `kargo` ise hiç tanımlanmamış olabilir. Üçü de dilbilgisine uyar, üçü de çalışmaz. Bunu kodu çalıştırmayı denemek yakalar ya da hangi adın tanımlı, hangi türün uygun olduğunu da izleyen daha güçlü bir maske: Niels Mündler ve arkadaşlarının 2025'teki ölçümünde tür bilgisi taşıyan maske derleme hatalarını yarıdan fazla azalttı.
- **Doğruluk.** Kargo gerçekten 40 lira mı? Bunu hiçbir maske bilemez. JSON'da da aynısı geçerli: şema "yaş" alanının bir sayı olmasını zorlar, o sayının doğru olmasını değil.

Kısıt bu yüzden bir doğrulama katmanının yerine geçmez. Tamamlanmış çıktıda hataların bir sınıfını, ayrıştırılamayan metni, ortadan kaldırır ve içerik denetimini geriye bırakır.

## Şemanın kendisi bir müdahaledir

Maske kusursuz olsa da JSON istemek cevabı değiştirir mi? Önceki bölümün ölçümü bunu söylemez: orada kısıtsız düzen de JSON yazıyordu, karşılaştırılan yalnız maskeydi. Zhi Rui Tam ve arkadaşlarının EMNLP 2024 endüstri programında sunduğu çalışma tabana serbest metni koyuyor ve üç sertlik derecesini yan yana ölçüyor: biçimi yalnızca talimatla istemek, çıktının geçerli JSON olmasını sağlayan JSON kipi (çalışma bunun kısıtlı üretimle yapıldığını varsayıyor) ve önce serbest metinle cevaplatıp sonra çevirtmek.

İlk bulgu talimat düzeyinde: aşağıdaki tabloda hiçbir maske yok. Aynı GSM8K sorularında istemde ya yalnızca "cevabını JSON olarak ver" deniyor ya da buna uyulacak şema da veriliyor, alanlar gerekçe önce, cevap sonra gelecek biçimde. Her sayı dokuz farklı istem ifadesinin ortalama doğruluğu (yüzde). Ayraç içindeki standart sapma, tek tek sonuçların bu ortalamadan tipik uzaklığı. Son sütun, şemalı düzende programın okuyamadığı cevapların yüzdesi.

| Model | serbest metin | JSON istemi, şemasız | JSON istemi, şemalı | okunamayan |
|---|---|---|---|---|
| claude-3-haiku | 86,51 (0,8) | 86,99 (0,2) | 23,44 (22,9) | 60,07 |
| gpt-3.5-turbo | 75,99 (3,1) | 74,70 (1,1) | 49,25 (12,0) | 0,13 |
| LLaMA-3-8B | 75,13 (0,9) | 64,67 (2,2) | 48,90 (6,7) | 22,75 |
| gemini-1.5-flash | 89,33 (0,8) | 89,66 (0,3) | 89,21 (1,5) | 0,03 |

İlk satır tek başına bir uyarı: JSON istemek zararsızken, istemde bir şema da vermek aynı modeli ortalamada 86,99'dan 23,44'e düşürüyor. Standart sapma neredeyse ortalamanın kendisi kadar; hangi ifadeyi kullandığın sonucu baştan sona değiştiriyor. Son satır ise etkinin evrensel olmadığını gösteriyor.

Bu düşüşü "şema modelin akıl yürütmesini bozdu" diye okumak kolay, ama tabloda iki ayrı kayıp var. Claude'un şemalı cevaplarının yüzde 60'ı bozuk JSON'du. Yalnız sözdizimini onaran ikinci bir çağrı 44,8 puanı geri getirdi; 63,55 puanlık düşüşün yüzde 70'i cevapta değil, yazılışındaydı. Aynı onarım LLaMA'da 15,77 puanlık düşüşün 14,5'ini geri verdi. Bu, biçim kaybıdır ve maske onu önler. GPT-3.5'te ise okunamayan cevap yok denecek kadar az, doğruluk yine de 25 puan düşmüş. Bu, içerik kaybıdır ve maske onu geri getirmez. Şemada gerekçe zaten önde olduğu için bu düşüşü alan sırasıyla da açıklayamayız; çalışma nedenini ayırmıyor.

Alan sırasının etkisi ikinci bir bulguda, bu kez JSON kipinde görünüyor. Görev harf birleştirme: verilen adların son harflerini sırayla yazmak, "Ada Can Mert" için "ant". GPT-3.5 Turbo'nun doğruluğu serbest metinde yüzde 56,7, JSON kipinde yüzde 1,78. JSON kipindeki cevapların **tamamı**, "cevap" alanını "gerekçe" alanından önce koymuş. Kip alanların sırasına karışmaz; sırayı model kendisi seçmiş ve ara adımları hiç üretmeden karar vermiş. 22\. makalede ölçtüğümüz ara adım kazancı sessizce silinmiş oluyor.

![Yan yana iki JSON nesnesi. Solda, "cevap önce" başlığı altında "cevap": 12 satırı üstte, "gerekce": "3 × 4 = 12" satırı alttadır; altında cevap yazılırken ortada hesap olmadığı ve matematik sorularında doğruluğun yüzde 31 olduğu yazar. Sağda, "gerekçe önce" başlığı altında gerekçe üstte, cevap alttadır; altında cevabın yazılmış hesaba bakarak üretildiği ve doğruluğun yüzde 80 olduğu yazar. En altta ikisinin de geçerli JSON olduğu, sayıların Llama-3.1-8B'nin GSM8K sonucu olduğu ve farkın modele ve göreve göre değiştiği belirtilir.](assets/sema-sirasi.svg "Şekil 3 — Aynı alanlar, iki farklı sıra")

Şekil 3'teki iki nesne arasındaki tek fark iki satırın yeri. Model her adımda kendi ürettiği metne koşullanarak devam ettiği için (10\. makaledeki otoregresif döngü) cevap alanı önce geldiğinde koşullanacak bir ara adım yoktur. Sırayı sabitleyen bir şema bu yüzden iki yöne de işler: cevabı öne koyan şema bu hatayı garanti eder, gerekçeyi öne koyan şema ara adımlara yer açar. Yer açmak da tek başına yetmez. Gerekçe alanına "kişi sayısını hesaplayacağım" yazan model cevabı yine tek sıçrayışta verir; alanda işlemin kendisi, 3 × 4 = 12 olmalıdır.

Vineet Kumar ve arkadaşlarının AACL 2026'da yayımlanan çalışması yalnız bu iki alanın yerini değiştiriyor; biçim istemle isteniyor, maske yok. GSM8K'de GPT-4o'nun JSON'daki doğruluğu cevap önceyken yüzde 55,3, gerekçe önceyken 95,6; serbest metinde 88,8. Llama-3.1-8B'de aynı üç sayı 31,0, 80,2 ve 80,0. Beş modelin dördünde yön bu. Claude Sonnet 4.5 ise tersini verdi: cevap önceyken 96,1, gerekçe önceyken 87,8. Çoktan seçmeli bilgi sorularında ve veritabanı sorgusu yazmada fark çok daha küçüktü. "Biçim kısıtı akıl yürütmeyi bozar" bu yüzden genel bir yasa değil: gerekçe önde olunca JSON, bu matematik görevinde beş modelin hiçbirinde serbest metnin gerisinde kalmadı. Her göreve de taşınmaz: mantık sorularında öteki dört model aynı düzende serbest metni geçerken Claude Sonnet 4.5 yüzde 87,6'dan 75,0'a indi.

Kapalı bir listeden seçim yapılan işlerde biçim kısıtı doğruluğu **yükseltebiliyor** da. Tam ve arkadaşlarının ölçümünde, hasta bilgilerinden hastalık seçen Gemini 1.5 Flash serbest metinde yüzde 41,6, JSON kipinde 84,9 aldı. Yazarlar bunu seçeneklerin daralmasına bağlıyor, ama sınamıyorlar.

Aynı çalışmada üçüncü düzen, önce serbest metinle cevaplatıp sonra biçime çevirtmek, serbest metinle neredeyse aynı doğruluğu koruyor. Bedeli ikinci bir çağrı ve ikinci bir ön dolum, yani yazılmış cevabın baştan okunması. Ne kadar tuttuğu ikinci çağrının ne yazdığına bağlı. İstem 100, cevap 300 token olsun, bir çıktı token'ı da girdinin beş katına mal olsun: ilk çağrı 100 + 5 × 300 = 1.600 birim. İkinci çağrı 400 token okuyup yalnız 20 token'lık sonucu yazarsa 500 birim ekler, yani üçte bir. Gerekçeyi baştan yazarsa maliyet iki katı geçer.

## Yapılandırılmış çıktının disiplini

**Önce yolu seç.** Çıktıyı bir insan okuyacaksa biçimi rica etmek yeter. Program okuyacaksa ve aracın şemayı dayatabiliyorsa dayat. Dayatamıyorsa iste, ayrıştır, okunamazsa hatayı gösterip bir kez düzelttir.

**Şemanın alan sırası bir performans kararıdır.** Ara adımların yazılacağı alan, cevap alanından **önce** gelmelidir. İki alanı da zorunlu yap ve gelen ilk ham cevaplarda sıraya gözle bak; sabitlenmemişse model cevabı öne koyabilir. Model ara adımlarını cevaptan ayrı bir düşünme bölümünde yazıyorsa bu alana gerek kalmayabilir: Claude'da şema o bölüme uygulanmıyor.

**Şemayı isteme yazmak onu dayatmak değildir.** Yukarıdaki tabloda şema yalnız istemdeydi ve bir modelde cevapların yüzde 60'ı okunamadı. Aynı çalışmada gpt-4o-mini, GSM8K'de biçim yalnız istemle istenince yüzde 87,17, şema dayatılınca 91,71 aldı; serbest metinde 94,57 alıyordu. Şema istemde kalacaksa birden çok ifadeyle ölç. Kullanmayacağın alanı da koyma; her alan modelin yazmak zorunda kaldığı metindir.

**Seçim işinde seçenekleri hem şemaya hem isteme yaz.** Modelin yazmak istediği etiket listede yoksa maske onu, ilk harfleri tutan başka bir etikete itebilir.

**Kısıtın uygulanışını sor.** Token hizalı maske, ölçüldüğü görevde kısıtsız üretimin doğruluğunu korudu; köprü token'larını bütünüyle ya da kısmen yasaklayan maske 11 ile 32 puan arasında kaybettirdi.

**Geçerlilik doğruluk değildir.** `"cevap": 13` de geçerli JSON'dur. 17\. makaledeki uyarı burada da geçerlidir: kusursuz biçimlenmiş bir cevap, kusursuz biçimlenmiş bir uydurma olabilir.

**Denetimi sırayla yap.** Önce üretimin neden bittiğine bak: kendiliğinden mi durdu, uzunluk sınırına mı dayandı, model reddetti mi? Sonra ayrıştır, sonra içeriği denetle. Kalemlerin toplamının yazılan toplama eşit olup olmadığını ya da bir siparişin gerçekten var olup olmadığını şema bilemez. Sayı aralığı gibi kuralları kimi araç şemada dayatır, kimi kabul etmez; onları kendi kodunda da denetle.

### Sırada ne var

Cevaptan önce yazılan metin, matematikte cevabı ölçülebilir biçimde iyileştiriyor. Peki modelin ürettiği o cümleler bir düşünme süreci mi, yoksa doğru cevabı daha olası kılan bir istem devamı mı?

## Kaynakça

- Bray, T. (ed.) (2017). *The JavaScript Object Notation (JSON) Data Interchange Format*. RFC 8259. [Bağlantı](https://www.rfc-editor.org/rfc/rfc8259)
- Anthropic (2026). *Structured outputs*. Claude belgeleri, 23 Aralık 2026'da okundu. [Bağlantı](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- Park, K., Wang, J., Berg-Kirkpatrick, T., Polikarpova, N. & D'Antoni, L. (2024). *Grammar-Aligned Decoding*. NeurIPS 2024. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2024/hash/2bdc2267c3d7d01523e2e17ac0a754f3-Abstract-Conference.html)
- Beurer-Kellner, L., Fischer, M. & Vechev, M. (2024). *Guiding LLMs The Right Way: Fast, Non-Invasive Constrained Generation*. ICML 2024, PMLR 235, s. 3658–3673. [Bağlantı](https://proceedings.mlr.press/v235/beurer-kellner24a.html)
- Zheng, L., Yin, L., Xie, Z., Sun, C., Huang, J., Yu, C. H., Cao, S., Kozyrakis, C., Stoica, I., Gonzalez, J. E., Barrett, C. & Sheng, Y. (2024). *SGLang: Efficient Execution of Structured Language Model Programs*. NeurIPS 2024. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2024/hash/724be4472168f31ba1c9ac630f15dec8-Abstract-Conference.html)
- Mündler, N., He, J., Wang, H., Sen, K., Song, D. & Vechev, M. (2025). *Type-Constrained Code Generation with Language Models*. arXiv:2504.09246. [Bağlantı](https://arxiv.org/abs/2504.09246)
- Tam, Z. R., Wu, C.-K., Tsai, Y.-L., Lin, C.-Y., Lee, H. & Chen, Y.-N. (2024). *Let Me Speak Freely? A Study On The Impact Of Format Restrictions On Large Language Model Performance*. EMNLP 2024 Industry Track. [Bağlantı](https://aclanthology.org/2024.emnlp-industry.91/)
- Kumar, V., Kanishka & Mandora, B. (2026). *Structure Tax: How Structured Output affects LLMs Performance*. AACL 2026, s. 4620–4644. [Bağlantı](https://aclanthology.org/2026.aacl-long.209/)
