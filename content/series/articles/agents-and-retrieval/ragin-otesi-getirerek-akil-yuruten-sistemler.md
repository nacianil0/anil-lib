---
article_id: article_301158b1-5b41-4304-a4f7-182c1171eb37
title: "RAG'in Ötesi: Getirerek Akıl Yürüten Sistemler"
slug: ragin-otesi-getirerek-akil-yuruten-sistemler
category: agents-and-retrieval
level: intermediate
reading_order: 46
summary: "Bir kez arayıp cevap yazan bir sistemin bazı sorularda neden takıldığını araştırır. Getirmeyi modelin düşünme adımlarına ören döngünün bu soruları nasıl çözdüğünü, ne zaman arayacağına nasıl karar verdiğini ve hangi yeni hataları getirdiğini gösterir."
tags:
  - cok-adimli-soru
  - yinelemeli-getirme
  - dusun-eyle-gozle
  - etkin-getirme
  - yansima-tokenlari
content_hash: sha256:d3047ecb32d2ba0a088d8c17d4373ca2916a91fd28a539aa6a157880b826ff17
classification_version: 1
classification_batch: 10
revised_at: "2026-12-24"
revision_note: "Arama motorunun sıfıra yakın puanının nedeni, döngünün uydurmayı bütünüyle silmediği ve yansıma token'larının atıf kazancının nereden geldiği düzeltildi."
---
## Tek getirmenin yetmediği soru

"Justin Bieber'ın doğduğu yıl Masters golf turnuvasını kim kazandı?" Cevap iki olgudan çıkar: Bieber 1994'te doğdu, 1994 Masters'ını José María Olazábal kazandı. İkisi de ansiklopedide yazar. Soruyu dizine bir kez gönderip gelen parçalarla cevap üreten RAG hattı yine de burada takılır.

Olazábal'ın galibiyetini anlatan parçayı bulduracak sözcük "1994"tür ve soruda geçmez. Şansın yine de tutabilir: bütün şampiyonları yıl yıl sıralayan bir parça gelirse tek arama yeter. İyi bir getirici bu şansı artırır, ama öyle bir liste yoksa ikinci bir sorgu gerekir ve o sorgu, ilk aramanın sonucu okunmadan yazılamaz. 44\. makaledeki tabloda bununla uyuşan bir sonuç vardı: cevabı iki belgeye dayanan sorulardan kurulu HotpotQA kümesinde soruyu olduğu gibi aratmak, tam eşleşmeyi getirmesiz 32,4'ten 30,5'e düşürmüştü.

Cevabı birden çok belgeden toplanan sorulara **çok adımlı soru** (multi-hop question) denir. Zor olanları bizimki gibi olanlardır: ikinci adımda ne aranacağını birinci adımın cevabı belirler.

## Bileşim açığı

Belki aramaya hiç gerek yoktur. Model iki olguyu da ağırlıklarında taşıyorsa birleştirmesi kolay görünür. Ofir Press ve arkadaşlarının EMNLP 2023 bulguları programında sunduğu çalışma bunu ölçtü. Ünlü kişilerin doğum yılı ve doğum yeri gibi olgularından iki adımlı sorular kurdular; modele hem bileşik soruyu hem iki alt soruyu ayrı ayrı sordular. GPT-3'ün davinci-002 sürümü bileşik soruların yüzde 45,4'ünü bildi. En zor türlerden birinde, bir ünlünün doğduğu yıl Nobel Edebiyat Ödülü'nü kimin aldığı sorulduğunda, alt soruların yüzde 80'ini, bileşik soruların yalnızca yüzde 1,2'sini doğru cevapladı.

Yazarların **bileşim açığı** (compositionality gap) dediği oran şudur: modelin iki alt sorusunu da bildiği soruların ne kadarında bileşik soru yanlış? İki alt sorusu da bilinen yüz sorunun kırkında bileşik cevap yanlışsa açık yüzde 40'tır. Ölçülen modellerde değer bu civardaydı ve 1 milyardan 175 milyar parametreye çıkınca küçülmedi. Büyük model daha çok olgu biliyor, ama bildiği olguları birleştirmesi aynı hızla iyileşmiyor. Ölçüm 2022'nin GPT-3 ailesinde ve cevap hemen istenerek yapıldı; daha büyük ya da daha yeni modeller için bir şey söylemez.

İki olguyu da bilen model neden takılır? Cevap hemen istendiğinde ara sonuç, yani 1994, hiçbir yere yazılmaz. Model onu daha ilk cevap token'ını seçerken kendi içinde bulmak ve ikinci olguyu onunla hatırlamak zorundadır. Bu açıklama bizim yorumumuz; çalışma nedeni doğrudan ölçmüyor. İki bulgusu ise onunla uyuşuyor. Birincisi, birleştirme olguların ne kadar sağlam bilindiğine bağlı. Alt cevaplardan daha az emin olunanın perplexity'si 1,000 ile 1,002 arasındaysa (model neredeyse kesin emin) bileşik soruların yüzde 81,1'i doğru çıkıyor; 1,232 ile 6,738 arasındaysa yüzde 42,6'sı. Tek başına sorulunca zar zor hatırlanan olgu, başka bir işin ortasında gerekince gelmiyor. İkincisi, ara adımları yazdırmak açığı daraltıyor, bazı modellerde kapatıyor.

Çalışmanın önerdiği yazdırma biçimi, 32\. makaledeki düşünce zincirinin özel bir hâli olan **kendine sorma** (self-ask). Model önce bir takip sorusu yazar: "Justin Bieber ne zaman doğdu?" Cevabını da yazar: 1994. Sonra ikinci takip sorusunu yazar: "1994 Masters'ını kim kazandı?" İkinci olgu artık tek başına sorulmuş gibidir. Bir kazanç daha var: takip sorusu kendi başına bir sorgudur ve **bir arama motoruna gönderilebilir**. O zaman isteme modelin kendi cevabı yerine aramanın sonucu konur ve zincir oradan sürer.

![Yatay çubuk grafiği: aynı modelin dört düzende doğruluğu, üç soru kümesinde. Sırayla doğrudan cevap, düşünce zinciri, kendine sorma, kendine sorma artı arama. Bamboogle'da 17,6, 46,4, 57,6 ve 60,0. 2WikiMultiHopQA'da 25,4, 29,8, 30,0 ve 40,1. MuSiQue'de 5,6, 12,6, 13,8 ve 15,2. Sağda soruyu bir kez aramanın puanları yazılı: arama motorunun cevabı 0,0, 2,2 ve 1,5; cevabı sonuçtan model ayıklayınca Bamboogle ölçülmemiş, öbürlerinde 26,3 ve 6,5. Altta ara adımların üç kümede de kazandırdığı, aramanın payının kümeye göre değiştiği ve Bamboogle'a arama motorunun yanlış cevapladığı soruların seçildiği belirtiliyor.](assets/bilesim-acigi-ve-arama.svg "Şekil 1 — Ara adımlar ve arama: her biri ayrı bir kazanç")

Şekil 1'de iki kümede kazanç farklı yerden geliyor. Bamboogle'da neredeyse tamamı ara adımların: 17,6'dan düşünce zinciriyle 46,4'e, takip sorularıyla 57,6'ya. Aramanın eklediği 2,4 puan, 125 soruluk kümede üç sorudur. 2WikiMultiHopQA'da ise takip sorusu yazmak düşünce zincirine neredeyse hiçbir şey katmıyor (29,8'e karşı 30,0), arama 40,1'e çıkarıyor. Ara adım bildiğini birleştirmene yarar, arama bilmediğini getirir. Hangisinin kazandıracağı modelin neyinin eksik olduğuna bağlıdır.

Şeklin sağındaki sıfıra yakın puanlardan "arama motoru bu soruları cevaplayamaz" sonucunu çıkarma. Bamboogle'a yalnızca arama motorunun yanlış cevapladığı sorular alınmıştı, 0,0 oradan geliyor. Öbür iki kümede motor kısa cevap yerine cümle döndürdüğü için tam eşleşmeyi kaçırıyor. Aynı sonuçtan cevabı modele ayıklatınca 2,2 puan 26,3'e, 1,5 puan 6,5'e çıkıyor. Aynı motoru takip sorularıyla kullanmanın 40,1'ini bu yüzden 2,2 ile değil 26,3 ile karşılaştırmalısın. O farkın da tamamı sırayla aramaktan gelmiyor: takip soruları hiç arama olmadan 30,0 getiriyor.

## Getirmeyi zincire örmek

Kendine sormada model ayrı bir takip sorusu yazıyordu. Harsh Trivedi ve arkadaşlarının ACL 2023'te sunduğu çalışma bunu da gereksiz kılıyor: **getirmeyi düşünce zinciriyle iç içe örmek** (interleaving retrieval with chain-of-thought). İlk arama soruyla yapılır. Model gelen parçalara bakıp zincirin bir cümlesini yazar. O cümle olduğu gibi yeni sorgu olur, gelen parçalar öncekilerin yanına eklenir ve model sıradaki cümleyi bu genişlemiş istemle yazar. Zincir cevaba ya da adım sınırına varınca döngü durur. Cümlenin işe yarayan bir sorgu olması rastlantı değil: çoğu zaman soruda hiç geçmeyen bir adı ya da yılı taşır, sıradaki belgeyi bulduran da odur.

Kazanç hem getirmede hem cevapta ölçüldü. GPT-3 ile dört çok adımlı soru kümesinde, cevap için gereken paragrafların bulunma oranı tek getirmeye göre 11,3, 22,6, 12,5 ve 21,2 puan arttı. Cevabın F1 puanı ilk üç kümede 7,1, 13,2 ve 7,1 yükseldi. Dördüncüde paragraflar 21 puan daha çok bulunduğu hâlde cevap değişmedi. Model o soruları getirmesiz de aynı oranda biliyordu; yazarlar gereken bilginin zaten ağırlıklarda olduğunu düşünüyor. 41\. makaledeki sonucun aynısı: model biliyorsa getirme kazandırmaz.

Döngü model boyunun yerini de bir ölçüde tutabiliyor. 3 milyar parametreli bir model bu düzenle, tek getirme yapan 58 kat büyük GPT-3'ü üç kümede de geçti. Yazarlar her kümeden kırk sorunun zincirini elle inceledi. En az bir olgu hatası taşıyan zincirler, tek getirmeye göre HotpotQA'da yüzde 50, 2WikiMultiHopQA'da yüzde 40 daha azdı.

Zhihong Shao ve arkadaşlarının EMNLP 2023 bulguları programında sunduğu çalışma aynı fikri cümle cümle değil, cevap cevap uyguluyor. Model gelen parçalarla bütün bir cevap yazar; bu cevap soruya eklenip yeniden aranır; yeni parçalarla cevap baştan yazılır. HotpotQA'da birinci tur, yani tek getirmeli düşünce zinciri, 39,2 tam eşleşme alıyor. İkinci tur 44,1, üçüncü 45,2, yedinci 45,1. Kazancın çoğu ikinci turda geliyor ve sonra doyuyor. Bunu bekleyebilirdin: HotpotQA soruları iki paragrafa dayanır, ikinci tur eksik olanı getirince sonrakilere az iş kalır.

![İki akış şeması yan yana. Solda tek getirme: soru, dizin, parçalar, model ve cevap kutuları tek yönlü oklarla bağlı; getirme bir kez, cevaptan önce yapılıyor. Sağda döngü: ilk arama soruyla yapılıyor, dizinden gelen parçalar modele gidiyor, model zincirin bir cümlesini yazıyor ve cümle yeni sorgu olarak dizine dönüyor. Cümle kutusundan çıkan ikinci bir ok cevaba varıyor. Sağdaki not her cümlenin hem akıl yürütme adımı hem bir sonraki aramanın sorgusu olduğunu söylüyor. Alttaki not ikinci sorgunun ancak birinci cevaptan sonra yazılabildiğini, tek getirmede o sorgunun hiç oluşmadığını belirtiyor.](assets/tek-getirme-ve-dongu.svg "Şekil 2 — Bir kez getirmek ile döngüde getirmek")

Bundan sonraki üç düzen, Şekil 2'nin sağındaki çevrimin birer parçasını değiştiriyor: modelin ne arayacağını nasıl seçtiğini, ne zaman aradığını ve yazdığını nasıl denetlediğini.

## Düşün, eyle, gözle

Örülmüş zincirde her cümle kendiliğinden aranıyordu; model ne arayacağına ayrıca karar vermiyordu. Shunyu Yao ve arkadaşlarının ICLR 2023'te sunduğu ReAct bu kararı modele bırakıyor. Modelin yazdığı metin üç tür satırdan oluşur: ne yapacağını planladığı **düşünce** (thought), dışarıya verdiği komut olan **eylem** (action) ve eylemin geri getirdiği **gözlem** (observation). Gözlemi model yazmaz, arama aracı döndürür. Baştaki sorumuzda kayıt şöyle görünürdü (kısaltılmış, bizim kurduğumuz bir örnek):

```
Düşünce: Önce Bieber'ın doğum yılını bulmalıyım.
Eylem:   ara[Justin Bieber]
Gözlem:  Justin Bieber, 1994 doğumlu Kanadalı şarkıcı...
Düşünce: 1994 Masters'ının şampiyonuna bakmalıyım.
Eylem:   ara[1994 Masters]
Gözlem:  Turnuvayı José María Olazábal kazandı...
Eylem:   bitir[José María Olazábal]
```

Model her satırı o ana kadarki bütün kaydı görerek yazar. Bu yüzden "şu sayfada şu terimi bul" gibi başka bir eylem de seçebilir, boş dönen aramayı başka sözcüklerle yineleyebilir. Çalışma düzeni 540 milyar parametreli bir modelde (PaLM), iki kümede denedi. Fever'da modele bir iddia verilir ve doğrulanıp doğrulanmadığı sorulur:

| yöntem | HotpotQA (tam eşleşme) | Fever (doğruluk) |
|---|---|---|
| doğrudan cevap | 28,7 | 57,1 |
| düşünce zinciri | 29,4 | 56,3 |
| öz-tutarlılık (21 zincir) | 33,4 | 60,4 |
| yalnızca eylem | 25,7 | 58,9 |
| düşün–eyle–gözle | 27,4 | 60,9 |
| düşün–eyle–gözle, sonra öz-tutarlılık | 35,1 | 62,0 |
| öz-tutarlılık, sonra düşün–eyle–gözle | 34,2 | 64,6 |

Döngü tek başına parlak değil: Fever'da düşünce zincirinin önünde, HotpotQA'da gerisinde. Farkın nedeni, yazarların HotpotQA'da her yöntemin ellişer doğru ve ellişer yanlış cevabını elle incelemesinde görünüyor. Düşünce zincirinin yanlışlarının yüzde 56'sı uydurma olgudan geliyor, döngününkilerde uydurma hiç yok. Doğru çıkan cevapların bile zincirde yüzde 14'ü, döngüde yüzde 6'sı uydurulmuş bir dayanağa yaslanıyor. Demek ki döngü uydurmayı çok azaltıyor, bütünüyle silmiyor.

Bedel öbür satırlarda. Döngünün yanlışlarının yüzde 47'si akıl yürütme hatası; zincirde bu pay 16. Aynı düşünceyi ve aynı eylemi yineleyip çıkamamak da buna giriyor. Yüzde 23'ü ise aramanın boş ya da işe yaramaz dönmesinden. Zincir bilmediği yerde bir şey yazıp geçer. Döngü bakabilir, ama baktığı yer boşsa yoluna o boşlukla devam eder.

Tablonun son iki satırı bu farkı kullanıyor. Birinde döngü yedi adımda (Fever'da beş) cevaba varamazsa iş öz-tutarlılığa geçiyor. Öbüründe önce 21 zincir çekiliyor; en sık cevap zincirlerin yarısını bile toplayamazsa model konuyu bilmiyor sayılıyor ve döngü başlıyor. İki birleşim de parçalarından iyi, çünkü biri modelin ezberine, öbürü dışarıdaki metne dayanıyor ve farklı sorularda yanılıyorlar.

## Ne zaman getirmeli: model emin değilken

Her cümlede aramak, modelin bildiği yerde de aratır; gereksiz parça hem para harcar hem doğru cevabı bozabilir. Zhengbao Jiang ve arkadaşlarının EMNLP 2023'te sunduğu **etkin getirme** (active retrieval) kararı modelin kendi olasılıklarına bağlıyor. Model sıradaki cümlenin bir taslağını yazar. Taslaktaki bütün token'ların olasılığı bir eşiğin üstündeyse cümle olduğu gibi kalır ve arama yapılmaz. Biri bile altındaysa arama yapılır, cümle gelen parçalarla yeniden yazılır.

Aramanın neden taslakla yapıldığını sorumuzda görebilirsin. Model "Justin Bieber 1994'te doğdu" yazmış olsun; sırada şampiyonu söyleyen cümle var. Yazılmış cümleyle ararsan yine Bieber'ı anlatan parçalar gelir. Taslak diyelim "1994 Masters'ını Tiger Woods kazandı" çıktı. Cevap yanlış, ama konu doğru ve aranması gereken de bu. Yanlış ad aramayı Woods'a çekebileceği için olasılığı düşük token'lar sorgudan çıkarılır. Geriye "1994 Masters'ını … kazandı" kalır. Yöntem bunun yerine boşluğu soruya da çevirebilir: "1994 Masters'ını kim kazandı?"

Aynı model ve aynı getiriciyle, 2WikiMultiHopQA'daki sonuçlar:

| ne zaman aranıyor | sorgu | tam eşleşme |
|---|---|---|
| hiç | – | 28,2 |
| bir kez, başta | soru | 39,4 |
| her cümlede | bir önceki cümle | 39,0 |
| her 16 token'da | son 16 token | 43,2 |
| her alt soruda | alt soru | 47,8 |
| taslakta emin değilken | taslak | 51,0 |

Burada yalnız ne zaman ve neyle arandığı değişiyor. Bu yüzden döngünün payı Şekil 1'dekinden daha temiz görünüyor: başta bir kez aramak 39,4, her alt soruda aramak 47,8. Bir önceki cümleyle tekrar tekrar aramak ise başta bir kez aramanın üstüne hiçbir şey eklemiyor. Oysa getirmeyi zincire ören Trivedi düzeni de son yazılan cümleyle arıyor ve kazanıyordu. İki ölçümün kurulumu farklı: orada parçalar turdan tura birikiyordu, burada her yeni aramada öncekiler atılıyor. Zayıf bir sorgunun getirdiği tek küme kalınca bedeli de büyüyor olabilir.

Düzen bir varsayıma dayanır: model bilmediğinde bunu olasılıkları gösterir. Yanlış bildiği bir tarihi yüksek olasılıkla yazan modelde eşik hiç aşılmaz ve arama yapılmaz.

## Hakemi döngünün içine almak

45\. makalede hakem hattın dışındaydı: cevap bitince puan veriyordu. Akari Asai ve arkadaşlarının ICLR 2024'te sunduğu Self-RAG hakemi üretimin içine alıyor ve bunu 24\. makaledeki özel token'larla yapıyor.

Model sıradan sözcüklerin yanında dört tür **yansıma token'ı** (reflection token) yazmayı öğreniyor. Birincisi getirme kararı: getir, getirme ya da eldeki parçayla sürdür. İkincisi, gelen parçanın soruyla ilgili olup olmadığı. Üçüncüsü destek: yazılan bölümü parça tamamen mi, kısmen mi destekliyor, yoksa hiç mi? Dördüncüsü, bölümün soruya ne kadar yararlı bir cevap olduğu. Son üçü, 45\. makaledeki bağlam ilgililiği, kaynak sadakati ve cevap ilgililiğinin üretim anındaki karşılığı.

![Yukarıdan aşağıya akan karar şeması. Soru ve o ana kadar yazılan metin birinci karara gider: getir mi? Hayır dalında parçasız bir bölüm üretilir ve yalnız dördüncü karar verilir: yararlı mı. Evet dalı getirilen parçalara iner. İkinci karar her parça için ilgili mi diye sorar; ilgisize düşük puan verilir. Sonra her parçayla ayrı bir bölüm üretilir ve üçüncü karar destekleniyor mu, dördüncüsü yararlı mı diye sorar. İki dal en iyi bölümün seçildiği kutuda birleşir, ok bir sonraki bölüm için başa döner. Üstteki not kararların hepsinin modelin ürettiği özel token'lar olduğunu, eleştirmenin yalnızca eğitimde gerektiğini söyler. Alttaki not 2, 3 ve 4'ü bağlam ilgililiği, kaynak sadakati ve cevap ilgililiğiyle eşler.](assets/yansima-tokenlari.svg "Şekil 3 — Dört karar, dört yansıma token'ı")

Şekil 3'teki kararların her biri, sıradan token'larla aynı dağılımdan seçilir; modelin "getir" demesiyle "Paris" demesi arasında işlem farkı yoktur. Bu davranış eğitimden gelir. Önce GPT-4'e yazdırılan yansıma etiketleriyle ayrı bir **eleştirmen model** (critic model) eğitilir. Eleştirmen 150 bin talimat-cevap çiftinin arasına token'ları önceden yerleştirir. Asıl model bu işaretli metinde, bildiğin sonraki token kaybıyla eğitilir. Kullanımda eleştirmene gerek kalmaz.

Üretim sırasında model, gelen parçaların her biriyle ayrı bir aday bölüm yazar. Adayın puanı iki parçadan toplanır: modelin o bölüme verdiği olasılık ve ilgililik, destek, yarar token'larından gelen ağırlıklı puan. En yüksek puanlı aday metne girer ve döngü sıradaki bölüme geçer. Dışarıdaki hakem cevabı ölçüyordu, içerideki **değiştiriyor**. Bedeli, her bölüm için birkaç aday yazmak. Sınırı da açık: seçim adaylar arasındadır. Hepsi desteksizse en iyisi de desteksizdir; puanı veren de metni yazan modelin kendisidir.

Sonuçlarda PopQA az bilinen olguları sorar. ASQA uzun ve atıflı cevap ister: atıf kesinliği verilen atıfların ne kadarının cümleyi gerçekten desteklediğini, bulma oranı cümlelerin ne kadarının atıflarıyla tam desteklendiğini ölçer.

| düzen (hepsi getirmeli) | PopQA doğruluk | ASQA atıf kesinliği | ASQA atıf bulma oranı |
|---|---|---|---|
| Llama-2 7B | 38,2 | 2,9 | 4,0 |
| Llama-2 7B, aynı örneklerle ince ayarlı, yansıma token'sız | 48,7 | 5,0 | 7,5 |
| ChatGPT | 50,8 | 65,1 | 76,6 |
| yansımalı model, 7B | 54,9 | 66,9 | 67,8 |
| yansımalı model, 13B | 55,8 | 70,3 | 71,3 |

Kazancın nereden geldiğini ikinci satır söylüyor. Aynı boyda bir modeli aynı örneklerle, ama yansıma token'ları ve parçalar olmadan eğitmek atıf kesinliğini 5,0'da bırakıyor. Demek ki atıftaki farkı ne model boyu ne fazladan eğitim verisi açıklıyor. Ne zaman arayacağını seçmek de açıklamıyor, çünkü ASQA ölçümünde eşik sıfıra çekilmiş, yani her bölümde arama yaptırılmıştı. Geriye, parçayla yazmayı eğitimde görmüş olmak ve adayları desteklerine göre seçmek kalıyor. Yansımalı 7B, atıf kesinliğinde ChatGPT'yi geçiyor, bulma oranında ise gerisinde.

Destek puanının ağırlığı yeniden eğitmeden değiştirilebiliyor. Artırınca atıf kesinliği yükseliyor, metnin akıcılığı düşüyor.

## Adımlar çoğalınca

Döngü eksik sorguyu yazdırır, ama her adım kendi getirme hatasını da ekler. Küçük bir hesap yapalım; sayılar bizim. Birinci adım gereken parçayı 0,9 olasılıkla bulsun, ikinci adım, birincisi doğruysa, 0,8 olasılıkla. İkisinin de gelme olasılığı 0,9 × 0,8 = 0,72'dir. Üçüncü adım da 0,8 ise 0,72 × 0,8 ≈ 0,58. Bu, 40\. makaledeki çarpımın aynısı. Üstelik burada hata yalnızca o adımda kalmaz: Bieber'ın doğum yılı 1993 diye gelirse ikinci arama kusursuz çalışır ve yanlış yılın şampiyonunu getirir.

Wenhan Xiong ve arkadaşlarının ICLR 2021'de sunduğu çalışma bunun getirme tarafını ölçtü. İlk parça soruyla, ikinci parça soruya ilk parçanın eklenmesiyle aranıyor. HotpotQA'da gereken iki parçanın ikisi birden ilk iki sonuçta yüzde 65,9 oranında bulunuyor. Soruyu sözcük eşleşmesiyle bir kez arayan yöntemde bu oran yüzde 10,3. İlk yirmi sonuca bakıldığında bile oran yüzde 80,2, yani beş sorudan birinde zincirin en az bir halkası eksik.

Döngünün kazandırdığını göstermek de göründüğünden zor. HotpotQA'yı kuran Zhilin Yang ve arkadaşları (EMNLP 2018) 113 bin sorunun bir kısmını, ikinci belgeye ancak birincide geçen bir **köprü varlık** (bridge entity) üzerinden gidilecek biçimde yazdırdı; bizim sorumuzda köprü 1994'tür. Bir kısmı ise iki varlığı **karşılaştıran** sorular. Her soruda cevabı destekleyen cümleler de işaretli. Yine de köprü üzerinden geçmeden cevap bulunabiliyor. "Bieber'ın doğduğu yıl Masters'ı kazanan İspanyol golfçü kim?" diye sorulsa ve verilen paragraflarda tek bir İspanyol golfçü olsa, yılı hiç bulmadan doğru cevabı verirdin.

Harsh Trivedi ve arkadaşlarının Transactions of the Association for Computational Linguistics'te 2022'de yayımlanan çalışması bu kısayolu ölçtü. Modele gereken paragraflar bir arada gösterilmiyor; zinciri kuramadığı hâlde aldığı cevap puanına (F1) bakılıyor. Buna **bağlantısız akıl yürütme** (disconnected reasoning) puanı deniyor. HotpotQA'da 68,8, 2WikiMultiHopQA'da 63,4 çıktı. Yazarların tek adımlı soruları kısayolu kapatacak biçimde birleştirerek kurduğu MuSiQue'de 37,8. Kısayolu açık bir kümede puanı yükselen sistem, zinciri kurmayı öğrenmemiş olabilir.

Son kalem maliyet. Shao ve arkadaşlarının HotpotQA ölçümünde düşün–eyle–gözle soru başına ortalama 2,9 model çağrısı yapıp 14,3 paragraf getiriyor, kendine sorma 3,2 çağrı ve 16,0 paragraf. Tek getirmeli hat aynı kurulumda bir çağrı ve beş paragrafla bitiyor. Çağrılar birbirini beklediği için gecikme de toplanıyor.

Döngüyü kurmadan önce sorularından birini elle çöz ve şunu yokla: ikinci aramada ne yazacağını, birincinin sonucunu görmeden biliyor musun? "Olazábal mı daha yaşlı, Tiger Woods mu?" sorusunda biliyorsun; iki adı aynı anda ararsın, beklemene gerek yok. Tek belgeyle cevaplanan soruda ikinci arama yalnızca masraf ve yeni bir hata fırsatıdır. Döngü, ikinci sorgunun birinci cevaba muhtaç olduğu sorular içindir.

Buraya kadar modelin dışarıya verdiği tek komut aramaktı, ama eylem satırı başka bir şey de isteyebilir. Timo Schick ve arkadaşlarının NeurIPS 2023'te sunduğu Toolformer'da 6,7 milyar parametreli bir model, hesap makinesi, soru-cevap sistemi, arama motoru, çevirmen ve takvim çağrılarını ne zaman yazacağını kendi ürettiği örneklerden öğrendi. Olgu tamamlama ve aritmetik testlerinde 25 kattan büyük GPT-3'ü geçti; soru-cevap kümelerinde ise gerisinde kaldı.

## Kaynakça

- Press, O., Zhang, M., Min, S., Schmidt, L., Smith, N. A. & Lewis, M. (2023). *Measuring and Narrowing the Compositionality Gap in Language Models*. Findings of EMNLP 2023, s. 5687–5711. [Bağlantı](https://aclanthology.org/2023.findings-emnlp.378/)
- Trivedi, H., Balasubramanian, N., Khot, T. & Sabharwal, A. (2023). *Interleaving Retrieval with Chain-of-Thought Reasoning for Knowledge-Intensive Multi-Step Questions*. ACL 2023, s. 10014–10037. [Bağlantı](https://aclanthology.org/2023.acl-long.557/)
- Shao, Z., Gong, Y., Shen, Y., Huang, M., Duan, N. & Chen, W. (2023). *Enhancing Retrieval-Augmented Large Language Models with Iterative Retrieval-Generation Synergy*. Findings of EMNLP 2023, s. 9248–9274. [Bağlantı](https://aclanthology.org/2023.findings-emnlp.620/)
- Yao, S., Zhao, J., Yu, D., Du, N., Shafran, I., Narasimhan, K. & Cao, Y. (2023). *ReAct: Synergizing Reasoning and Acting in Language Models*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=WE_vluYUL-X)
- Jiang, Z., Xu, F. F., Gao, L., Sun, Z., Liu, Q., Dwivedi-Yu, J., Yang, Y., Callan, J. & Neubig, G. (2023). *Active Retrieval Augmented Generation*. EMNLP 2023, s. 7969–7992. [Bağlantı](https://aclanthology.org/2023.emnlp-main.495/)
- Asai, A., Wu, Z., Wang, Y., Sil, A. & Hajishirzi, H. (2024). *Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=hSyW5go0v8)
- Xiong, W., Li, X. L., Iyer, S., Du, J., Lewis, P., Wang, W. Y., Mehdad, Y., Yih, W., Riedel, S., Kiela, D. & Oğuz, B. (2021). *Answering Complex Open-Domain Questions with Multi-Hop Dense Retrieval*. ICLR 2021. [Bağlantı](https://openreview.net/forum?id=EMHoBG0avc1)
- Yang, Z., Qi, P., Zhang, S., Bengio, Y., Cohen, W. W., Salakhutdinov, R. & Manning, C. D. (2018). *HotpotQA: A Dataset for Diverse, Explainable Multi-hop Question Answering*. EMNLP 2018, s. 2369–2380. [Bağlantı](https://aclanthology.org/D18-1259/)
- Trivedi, H., Balasubramanian, N., Khot, T. & Sabharwal, A. (2022). *MuSiQue: Multihop Questions via Single-hop Question Composition*. Transactions of the Association for Computational Linguistics 10, s. 539–554. [Bağlantı](https://doi.org/10.1162/tacl_a_00475)
- Schick, T., Dwivedi-Yu, J., Dessì, R., Raileanu, R., Lomeli, M., Hambro, E., Zettlemoyer, L., Cancedda, N. & Scialom, T. (2023). *Toolformer: Language Models Can Teach Themselves to Use Tools*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/d842425e4bf79ba039352da0f658a906-Abstract-Conference.html)
