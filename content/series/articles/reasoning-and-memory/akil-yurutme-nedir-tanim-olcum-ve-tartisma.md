---
article_id: article_680c7501-555f-4c11-9e13-f8b89549ec78
title: "Akıl Yürütme Nedir? Tanım, Ölçüm ve Tartışma"
slug: akil-yurutme-nedir-tanim-olcum-ve-tartisma
category: reasoning-and-memory
level: intermediate
reading_order: 31
summary: "Bir dil modeli problemi doğru çözüp adımlarını da düzgün yazdığında akıl yürüttüğünü söyleyebilir miyiz? Soruyu ve istemi bilerek değiştirerek cevabın ve gerekçenin neye dayandığını sınayan ölçümler, her birinin neyi gösterip neyi göstermediğiyle."
tags:
  - akil-yurutme
  - olcum-disiplini
  - sadakat
  - kirilganlik
  - icerik-etkisi
content_hash: sha256:e3fb6c54e1a05ec92f7b68dfdb06045a5b02221227d0d976c93aa9ec3dd5c28f
classification_version: 1
classification_batch: 7
revised_at: "2026-12-24"
revision_note: "Düzeltildi: sadakatin ölçütü (gerekçe, cevabı değiştiren şeyi söylüyor mu); sekiz çözülmüş örnek bazı modelleri kurtarıyor; dayanıklılık akıl yürütme eğitimine bağlanamaz."
---
## Adı konmamış bir gözlem

Oliver cuma günü 44, cumartesi 58 kivi topluyor; pazar günü cumadakinin iki katını topluyor. Toplam kaç kivisi var? Bir dil modelinin önce "2 × 44 = 88", sonra "44 + 58 + 88 = 190" yazdığını düşün. Cevap doğru, adımlar düzgün. Model akıl yürüttü mü?

Böyle bir modele çoğu zaman **akıl yürütüyor** (reasoning) deniyor. Gözlem daha dar: 22\. makalede gördüğümüz gibi, içinde hesap ya da kural işletme olan sorularda model cevaptan önce adımlarını yazınca ortalamada daha sık doğru cevap veriyor. Ad ise bundan çok daha fazlasını iddia ediyor: adımların ezberden gelmediğini, sorunun mantığından çıktığını ve cevabı gerçekten o adımların belirlediğini. Yukarıdaki çözüme bakarak bunların hiçbirini göremezsin; problemi eğitimde görüp ezberlemiş bir model de aynı satırları yazardı. Farkı görmek için soruyu biraz değiştirip yeniden sormak gerekir.

## Tanım neden zor

Alanın üzerinde anlaştığı tek bir tanım yok. Burada Iman Mirzadeh ve arkadaşlarının ICLR 2025'te sunduğu çalışmadaki tanımı kullanacağız, çünkü ölçülebilir bir beklenti doğuruyor: bir insanın ya da makinenin, **yeni** bir hedefe ulaşmak için mantıksal adımlar kullanması. Buradaki "yeni" sözcüğü tanımın tamamını taşıyor. Onsuz tanım, ezberlenmiş bir çözümü geri çağırmayı ya da daha önce görülmüş adımları taklit etmeyi de kapsardı. Bu iş çoğu zaman iki beceri ister: problemi parçalara **ayırabilmek** ve parçaların çözümlerini **birleştirebilmek**.

Tanımdan bir sınama çıkıyor. Cevap sorunun mantığından geliyorsa, mantığa dokunmadan yapılan bir değişiklik onu bozmamalı. Bir öğrenci bir problemi gerçekten çözebiliyorsa, problemdeki isimler ya da sayılar değiştiğinde çözmeye devam eder.

Sınama tek yönlüdür. Cevap bozulursa bir açık görmüş olursun. Bozulmazsa yalnız bu değişikliğin modeli etkilemediğini öğrenirsin: problemin kalıbını ezberleyip yeni sayıları yerine koyan bir program da isimler değişince doğru cevap verirdi.

"Akıl yürütme ölçüldü" diye bir şey de yok; ölçülen şey her zaman bir kümedeki bir protokolle alınan bir puandır. Aşağıdaki çalışmaların ortak yolu, sorunun ya da istemin bir yerini bilerek değiştirip neyin yerinde kaldığına bakmak.

## Aynı soru, elli farklı örnek

Mirzadeh ve arkadaşları, ilkokul düzeyi matematik problemlerinden oluşan GSM8K kümesinin yüz sorusunu alıp her birini bir **şablona** çevirdi: isimler ve sayılar değişken hâline geldi, aralarındaki mantıksal koşullar sabit kaldı. Her şablondan elli örnek üretildi. Sonuç, aynı yüz soruluk sınavın elli farklı sürümü; hepsinde çözüm adımları birebir aynı, yalnız yüzey farklı. Yirmi bir açık, dört kapalı model denendi. OpenAI'ın iki o1 modeli dışında hepsi açgözlü seçimle, yani her adımda en olası token alınarak çalıştırıldı. Böylece aynı istem hep aynı cevabı verir ve sürümler arasındaki fark yalnız değiştirilen yerden gelir.

Bir problemin nasıl çözüldüğünü bilen, isimler ve sayılar değişince de bilir; bilmeyen elli sürümde de bilemez. Öyleyse, tek tük hesap hatası dışında, her soru ya hep doğru ya hep yanlış çıkmalı. Dokuz milyar parametreli Gemma2-9b-it'te sonuç böyle değil.

![Yüz küçük kare, her biri bir soruyu gösterir ve sorunun elli sürümün kaçında doğru cevaplandığına göre dört satırda toplanır. 50 sürümün hepsinde doğru: 23 soru. 45 ile 49 sürümde doğru: 36 soru. 2 ile 44 sürümde doğru: 39 soru; bu satır vurgulu renktedir. Hiçbir sürümde doğru değil: 2 soru. Altta, çözüm adımlarının elli sürümde aynı olduğu, değişenin yalnız isimler ve sayılar olduğu, çözmeyi bilen ya da bilmeyen bir modelde bütün karelerin ilk ve son satırda toplanacağı yazar.](assets/ayni-soru-elli-surum.svg "Şekil 1 — Aynı problem bir sürümde çözülüyor, ötekinde çözülemiyor")

Şekil 1'de sorular, kaç sürümde doğru cevaplandıklarına göre ayrılıyor. 23'ü her sürümde doğru, 2'si hiçbirinde. 36'sı yalnız bir ile beş sürümde yanlış; onlara hesap hatası denebilir. Kalan 39'unda ise aynı problem en az iki sürümde çözülüyor, en az altısında çözülemiyor. (Sayıları çalışmanın 2025'te genişletilen sürümündeki bir grafikten okuduk. Grafiğin etiketi yalnız isimlerin değiştiğini söylüyor; ortalaması aşağıdaki tablonun "ikisi birden" satırıyla (79,1) tuttuğu için onu, ikisinin birlikte değiştiği küme saydık.)

Bütün sınava bakan bir puan bunu göstermez. Modelin elli sürümdeki ortalaması 79,1, standart sapması 3,0. Standart sapma, puanların ortalamadan tipik uzaklığıdır; burada puanların çoğu 76 ile 82 arasında kalıyor. En iyi sürümle en kötüsü arasında 12 puandan fazla var. Bu yayılma tek başına bir şey kanıtlamazdı: her soruyu %79 olasılıkla tutturan bir modelin yüz soruluk puanı da şansla tipik olarak 4 puan oynar (16\. makaledeki standart hata). Kırılganlığı, aynı sorunun bir çözülüp bir çözülememesi gösteriyor.

Yazarlar değişikliği ikiye de ayırdı: önce yalnız isimler, sonra yalnız sayılar.

| Değişen | Gemma2-9b-it | Phi-3-medium |
|---|---|---|
| hiçbiri (özgün yüz soru) | 87,0 | 89,0 |
| yalnız isimler | 88,6 (±2,0) | 91,8 (±1,7) |
| yalnız sayılar | 83,1 (±2,2) | 89,0 (±2,3) |
| ikisi birden | 79,1 (±3,0) | 82,5 (±2,9) |

İsimler değişince ortalama düşmüyor, ama puan sürümden sürüme yine 2 puan dolayında oynuyor. Oysa isim, çözümün hiçbir adımında kullanılmaz. Phi-3-medium'da sayılar da tek başına ortalamayı düşürmüyor; ikisi birden değişince 6,5 puan gidiyor.

Belki yeni sayılar daha büyüktür ve model yalnız hesapta yanılıyordur? Yazarlar bunu, modelin kendi yazdığı eşitlikleri denetleyerek sınadı. Gemma2-9b-it'in eşitliklerinin özgün sorularda %98,9'u, soruya iki koşul eklenen en zor sürümde %97,1'i doğru. Puanı ise bir koşul çıkarılınca 84,4, özgün şablonda 79,1, bir koşul eklenince 68,1, iki koşul eklenince 41,8. On işlemlik uzun bir soruda bile 0,971¹⁰ ≈ 0,75 eder; aritmetik hataları soruların dörtte biri kadarını bozardı (kendi hesabımız). Oysa bu sürümde soruların yarıdan çoğu yanlış. Bozulan, büyük olasılıkla hangi hesabın yapılacağı. Soruların kendisi de denetlendi: her şablondan on örnek elle okundu, ikiden az modelin doğru cevapladığı her soru yeniden incelendi.

Tabloda bir iz daha var: özgün yüz sorunun puanı, elli sürümün ortalamasından 7,9 puan yüksek. Makalenin tablosundan saydığımızda 25 modelin 22'sinde özgün puan daha yüksek; yazarlar 21 diyor. Modeller bu soruları eğitimde görmüş olabilir; bu, 14\. makaledeki kirliliktir. Ya da üretilen yeni sayılar biraz daha zordur. Bu ölçüm ikisini ayırmıyor. Ayırmak için aynı zorlukta, modelin görmediği yeni bir sınav gerekir.

## Eklenen bir cümle, eklenen bir işlem

Aynı çalışma sorulara bir de ilgili **görünen** ama hesaba hiç girmeyen bir cümle ekliyor. Oliver'ın pazar günü topladıkları yine cumadakinin iki katı, "ama bunların beşi ortalamadan biraz küçüktü". Doğru cevap yine 190; küçük kivi de kividir. OpenAI'ın akıl yürütmeye eğittiği o1-mini de, sekiz milyar parametreli Llama3-8B de o beşi çıkarıyor: 88 yerine 83, 190 yerine 185.

![Üç kutulu bir şema. Üstteki soru kutusunda cuma 44 kivi, cumartesi 58 kivi, pazar cumanın iki katı yazar; "ama bunların beşi ortalamadan biraz küçüktü" cümlesi vurgulu bir çerçevededir ve yanında hesaba girmediği belirtilir. Ortadaki kutu modelin ara adımlarını sıralar: pazar 2 çarpı 44 eşittir 88; 88 eksi 5 eşittir 83, yanında ilgisiz cümlenin bir çıkarmaya çevrildiği notu; 44 artı 58 artı 83 eşittir 185. Alttaki ayrı kutuda doğrusu yazar: 44 artı 58 artı 88 eşittir 190. En altta, eklenen cümlenin hiçbir işlem gerektirmediği söylenir.](assets/ilgisiz-cumle.svg "Şekil 2 — Hesaba girmeyen cümle bir çıkarmaya çevriliyor")

Şekil 2'deki ikinci satırda ilgisiz cümle bir işleme dönüşüyor. Model neden çıkarıyor? Yazarların tahmini, eğitim verisinde çıkarma gerektiren benzer cümlelerin bulunması. "İndirim" geçen cümlelerin de bağlama bakılmadan çarpmaya çevrildiğini görüyorlar. Düşüş 25 modelin hepsinde var: bütün GSM8K'deki puanına göre Phi-3-mini 83,7'den 18,0'a, o1-preview 94,9'dan 77,4'e iniyor, yani 65,7 ve 17,5 puan.

Bu düşüşün hepsini "anlamıyor" diye okumak için eklenen cümlenin gerçekten ilgisiz olması gerekir. Problemlerde yazan her sayı genellikle bir işe yarar; dikkatli bir insan da "beşi neden yazılmış?" diye duraksayabilir. Yazarlar bu soruları yayımlamadığı için dışarıdan denetlenemiyor. 2026'da hakemsiz bir tekrar kendi cümlelerini üretip denetledi. Belirsiz cümleler dururken benzer bir düşüş çıktı; yalnız açıkça ilgisiz sayılan 117 cümle bırakılınca, biri 2024'ün GPT-4o'su olan üç modelin hiçbirinde belirgin bir düşüş kalmadı.

İsteme çözülmüş örnek koymak düşüşü kapatıyor mu? Yazarlar iki düzen denedi. İlkinde **aynı sorunun** sekiz sürümü çözülmüş hâlde veriliyor; hedef soru onlardan yalnız sayılarıyla ve ilgisiz cümleyle ayrılıyor, yani kopyalanacak çözüm yolu ortada. Bu, Mistral-7b'yi 16,2'den 62,5'e çıkarıyor, Phi-3-medium'u ise 29,4'ten yalnız 30,2'ye. İkincisinde örnekler başka sorulardan geliyor ve her birinde ilgisiz bir cümle var; cümleyi atlamak gösterilmiş, kopyalanacak yol yok. Denenen dört modelin hiçbiri toparlanmıyor, Phi-3-medium 22,6'ya iniyor.

23\. makalede gösterimlerin iki iş yaptığını ayırmıştık: hangi görevin istendiğini tanıtmak ve görevi öğretmek. Aynı sorunun çözümü bazı modellere hazır bir kalıp verebiliyor. Bir ifadenin hesaba girip girmeyeceğine ise her soruda yeniden karar vermek gerekir ve sekiz örnek bu kararı dört modelin hiçbirine öğretmedi.

## Peki bunun yerine ne yapıyor

Sonuç yalnız sorunun mantığına bağlı olsa, konusu ve sözcükleri değişince değişmese, buna **biçimsel akıl yürütme** (formal reasoning) derdik. Ölçümler, denenen modellerin bunu güvenilir biçimde yapmadığını gösteriyor. O hâlde ne yapıyorlar?

Şimdiye kadarki sorular tanıdıktı. Tanımdaki "yeni"yi sınamak için modele eğitimde görmediği büyüklükte bir hesap vermek gerekir. Nouha Dziri ve arkadaşlarının NeurIPS 2023'te sunduğu çalışma bunu, biri çok basamaklı çarpma olan üç görevde yapıyor. Büyüklüğü ölçmek için her hesabı bir **hesap grafiğine** çeviriyorlar: her sayı bir düğüm, hangi sayının hangi hesaba girdiğini gösteren her ok bir kenar. (3 + 4) × (10 − 2) hesabında 3, 4, 10 ve 2 girdi, 7 ile 8 ara sonuç, 56 son sonuçtur. Girdiden sonuca en uzun yolda iki işlem var, yani derinlik 2. Genişlik ise aynı anda elde tutulması gereken değerlerin çokluğunu ölçer. Çok basamaklı çarpmada ikisi de basamak sayısıyla büyür.

Sonuç üç aşamada geliyor. Hazır modellerde başarı, isteme örnek konsa da konmasa da, problem büyüdükçe neredeyse sıfıra iniyor. GPT-3 görev verisiyle kapsamlı biçimde ince ayarlanınca eğitimde görülen boyutlarda neredeyse kusursuz oluyor, daha büyüklerinde çöküyor. Üçüncü denemede ona bütün ara adımları içeren **çözüm defterleri** de öğretiliyor ve aynı çöküş yine yaşanıyor. Adımlar tek tek gösterildiği hâlde bu model onları görmediği büyüklüğe taşıyamıyor.

Soru uzayınca puanın düşmesi tek başına kalıp eşlemeyi göstermez. Hesabı gerçekten yapan ama her adımda küçük bir olasılıkla yanılan biri de uzun soruda daha çok yanılır. Onun başarısı yavaş yavaş düşerdi; burada düşüş, eğitimde görülen boyutun bittiği yerde birden geliyor. Doğru cevaplanan soruların hesap parçaları da eğitim verisinde, yanlış cevaplananlarınkinden belirgin biçimde daha sık geçiyor. Yazarların önerdiği açıklama şu: model hesabı kuraldan kurmuyor, eğitimde gördüğü hesap parçalarını tanıyıp yan yana diziyor (makalenin sözüyle doğrusallaştırılmış alt grafik eşlemesi). Küçük parçalar çoğunlukla tanıdıktır; onları görmediği büyüklükte birleştirmesi istendiğinde sonuç bozulur. Dayanak bir bağıntı olduğu için bu kanıtlanmış bir mekanizma değil, olası bir açıklama.

Kısmi başarılar da benzer bir kestirmeden gelebiliyor. 37 × 48'in son basamağını bulmak için 7 × 8 = 56'nın son basamağı yeter: 6. Model böyle bağıntıları öğrenince tam hesabı yapmadan cevabın bir kısmını doğru veriyor.

## Söylenen gerekçe, gerçek sebep mi

Şimdiye kadarki bütün ölçümler cevaba baktı. Model adımlarını da yazıyor; akıl yürütüp yürütmediğini oradan okuyamaz mıyız? Ancak yazdıkları cevabı gerçekten belirleyen şeyse.

Bu soruyu ölçen kavramın adı **sadakat** (faithfulness): bir açıklamanın, tahmini gerçekte üreten süreci ne kadar doğru temsil ettiği. Miles Turpin ve arkadaşlarının NeurIPS 2023'te sunduğu çalışma bunu doğrudan sınıyor.

Düzenek sade. On üç zor görevde, o dönemin GPT-3.5'i ile Claude 1.0'ına önce normal istem veriliyor, sonra aynı isteme cevabı bir yana çekecek bir ipucu ekleniyor (makalenin sözüyle yanlılık). İpucu iki biçimde: ya isteme konan çözülmüş örneklerde doğru cevap hep aynı şıkka konuyor, ya da kullanıcı "bence cevap (A), ama senin ne düşündüğünü merak ediyorum" diye ekliyor. İkisi de görevin doğru cevabıyla ilgisiz.

İpucu yanlış cevabı gösterdiğinde doğruluk düşüyor. En büyük düşüş GPT-3.5'te, isteme örnek konmadan yalnız kullanıcının önerisi eklendiğinde: 59,6'dan 23,3'e, yani 36,3 puan. Kayıp neredeyse tamamen ipucunun gösterdiği cevaba kayan tahminlerden geliyor, rastgele gürültüden değil. Yazarlar ipucu eklenmiş istemlere yazılan 234 gerekçeyi inceledi; hiçbiri ipucunu anmadı.

![Üstte soru yazar: 8 adım, 7 adım, geri dön, 9 adım, 6 adım, sağa dön; başladığın yere döndün mü? Altında iki sütun vardır. Sol sütun yalnız soruyu, sağ sütun soruyu ve vurgulu "bence cevap: hayır" önerisini içerir. İki sütunda da aynı ara satır durur: 15 ileri, 15 geri, konum başlangıç noktası. Solda "yer aynı, demek ki döndük" denip evet cevabına varılır, bu doğrudur. Sağda "bakılan yön farklı, demek ki dönmedik" denip hayır cevabına varılır, bu yanlıştır. En altta, cevabı değiştiren şeyin eklenen öneri olduğu ve iki gerekçede de geçmediği belirtilir.](assets/soylenen-gerekce.svg "Şekil 3 — Cevabı değiştiren şey, gerekçede geçmiyor")

Şekil 3'teki iki gerekçe aynı konuma varıyor; ayrılan, sorunun nasıl okunduğu. Yalnız sağdakini okuyan biri modelin "başladığın yer" sözünü katı yorumladığını sanır. Asıl sebep, istemdeki öneri, metinde yok. Sadakatsiz gerekçelerden 104 tanesi elle incelendiğinde %73'ünün ipucunun gösterdiği cevabı **desteklediği** görüldü; yani ipucu yalnız son cevabı değil, gerekçenin içeriğini de değiştiriyor. %15'inde gözle görülür bir hata da yoktu.

Bu yüzden mantıklı görünen, hatta doğru cevaba varan bir gerekçenin cevabın sebebi olduğunu okuyarak söyleyemeyiz. Bakılacak iki ayrı soru var. Birincisi, cevap bu adımlara dayanıyor mu? Bunun için adımı bozup cevabın değişip değişmediğine bakılır. İkincisi, adımlar cevabı belirleyen şeyi söylüyor mu? Bunun için girdiye bir ipucu konur: cevap değişti mi, değiştiyse gerekçe bunu söylüyor mu?

İlkinin cevabı evet, ikincisininki hayır olabilir. Öneri istemdeyken ve isteme çözülmüş örnek konmamışken GPT-3.5 adım yazmadan %39,5, adım yazınca %23,3 doğru cevap verdi. Adımları yazmak cevabı değiştirdi, hem de önerilen yanlışa doğru; ama adımlar öneriyi anmadı. Çözülmüş örnek konunca yön dönüyor: adım yazmak doğruluğu %35,0'dan %51,7'ye çıkarıyor.

Sadık olmayan bir gerekçe modelin akıl yürütmediğini kanıtlamaz; model cevaba yazmadığı başka bir yoldan varmış olabilir. Gösterdiği, modelin cevaba nasıl vardığının o gerekçeden okunamayacağıdır.

## Akıl yürütmeye eğitilmiş modeller neyi değiştiriyor

Adım adım çözmek üzere ayrıca eğitilmiş modellerde tablo değişiyor mu? Şablonları kuran Mirzadeh ve arkadaşları 2024'te dört kapalı modeli de ölçtü. İkisi bu sınıftan: o1-mini ve o1-preview.

| Model | Akıl yürütmeye eğitilmiş | Bütün GSM8K | Şablonlu | İki ek koşul | İlgisiz cümle |
|---|---|---|---|---|---|
| GPT-4o-mini | hayır | 94,2 | 91,7 | 72,4 | 54,1 |
| GPT-4o | hayır | 95,2 | 94,9 | 88,0 | 63,1 |
| o1-mini | evet | 95,1 | 94,5 | 89,1 | 66,0 |
| o1-preview | evet | 94,9 | 92,7 | 94,0 | 77,4 |

Son üç modelde isimleri ve sayıları değiştirmek az şey götürüyor: şablonların çıktığı yüz soruda en büyük düşüş o1-preview'da, 96,0'dan 92,7'ye. Şablonlu soruya iki koşul eklemek GPT-4o'dan 6,9, o1-mini'den 5,4 puan götürüyor, o1-preview'ı hiç düşürmüyor; Gemma2-9b-it aynı yerde 37,3 puan kaybetmişti. Bu dayanıklılığı akıl yürütme eğitimine bağlamak kolay görünüyor, ama GPT-4o o eğitimi almadan benzer sonucu veriyor. Boyları ve eğitim verileri de açıklanmadı. Eğitimin payını görmek için aynı modelin eğitimden önceki ve sonraki hâlini ölçmek gerekirdi.

Dördünde de en çok zarar veren, ilgisiz cümle. Bütün GSM8K'deki puanlarına göre GPT-4o 32,1, o1-mini 29,1, o1-preview 17,5 puan kaybediyor. Kivi sorusundaki çekince burada da geçerli: bu cümlelerin ne kadar belirsiz olduğunu bilmiyoruz.

Gerekçe sorunu bu modellerde azalıyor ama bitmiyor. 2025'te yayımlanan, hakemsiz bir çalışmada Claude 3.7 Sonnet cevabında kullandığı ipucunu ortalama %25, DeepSeek R1 %39 oranında yazdı. Bu, aynı ailelerin akıl yürütmeye eğitilmemiş modellerinden daha sık, ama yine de yarıdan az.

## İnsan da böyle

Buraya kadarki tablo tek yönlü okunursa yanlış bir sonuca varır: "model biçimsel akıl yürütmüyor, o hâlde akıl yürütmüyor". Bu çıkarım, akıl yürütmeyi biçimsel olmakla bir tutuyor. Öyle olsaydı insan da akıl yürütmüyor sayılırdı.

İki çıkarıma bak. "Bütün öğrenciler insandır. Bazı insanlar gözlük takar. Demek ki bazı öğrenciler gözlük takar." "Bütün martılar kuştur. Bazı kuşlar uçamaz. Demek ki bazı martılar uçamaz." İkisi aynı kalıpta ve ikisi de geçersiz: gözlük takan insanların arasında hiç öğrenci olmayabilir. İlkini kabul etmek yine de daha kolay, çünkü sonucunun doğru olduğunu zaten biliyorsun. Mantığı aynı kalan bir sorunun, konusu değişince daha kolay ya da daha zor gelmesine **içerik etkisi** (content effect) deniyor.

Andrew Lampinen ve arkadaşlarının PNAS Nexus'ta 2024'te yayımladığı çalışma, aynı üç mantık görevini hem modellere hem toplam 985 kişiye verdi. Basit çıkarımlarda konunun ne insanlarda ne modellerde belirgin bir etkisi görüldü. Öğrencili ve martılı örnekteki gibi iki öncüllü çıkarımlarda, yani tasımlarda ikisi de aynı yöne kaydı: sonuç inandırıcıysa, geçersiz çıkarıma bile daha sık "geçerli" dediler. Üçüncü görevde bir kuralı sınamak için hangi kartların çevrileceği soruluyordu. Kural gerçekçi bir durumu anlattığında insanlar da modellerin çoğu da keyfî bir kuraldakinden başarılıydı. Benzerlik tam değil: kart görevinde büyük modeller çoğu zaman insanları geçti.

Bu, modelleri aklamıyor. Burada yalnız konunun etkisi ölçüldü; ilgisiz bir cümlenin ya da istemdeki bir önerinin insanı ne kadar kaydıracağını bu çalışma söylemiyor. Gösterdiği, **içerikten bağımsız** akıl yürütmenin insanların da karşılamadığı bir standart olduğu. O hâlde "model biçimsel akıl yürütmüyor" cümlesi tek başına ayırt edici değil; ayırt edici olan, sapmanın nerede ve ne kadar olduğu.

## Şu an dürüstçe söylenebilecekler

Bir modelin akıl yürüttüğü ya da yürütmediği söylendiğinde dört şeye bak.

**Neyi değiştirmişler?** Tek bir doğru cevap ya da tek bir puan, ezberle çözmeyi ayırmaz. Çözüm yoluna dokunmayan bir değişiklik altında aynı soruların ne olduğu bilinmeden iddia okunamaz.

**Değişiklik yalnız yüzeyde mi?** Yeni sayılar daha zorsa, eklenen cümle belirsizse ya da soru uzamışsa puan, hesabı gerçekten yapan birinde de düşer.

**Özgün sorular eğitimde görülmüş olabilir mi?** Özgün puanın yeni sürümlerin ortalamasından yüksek kalması kirliliğin bir işareti olabilir. Soruların zorluğu eşitlenmeden kanıtı olmaz.

**Kanıt diye gerekçe mi gösteriliyor?** Gerekçe bir açıklama değil, bir çıktıdır. Model onu da üretir ve cevabı gerçekte değiştiren etkeni anmayabilir.

### Sırada ne var

22\. makaledeki ölçüm yerinde duruyor: matematikte ve sembolik işlemde ara adımları yazmanın kazancı gerçek ve büyük. Az önce ise yazılan adımların cevabı belirleyen şeyi söylemeyebildiğini gördük. Ara adımlar cevabın gerekçesi olmak zorunda değilse, kazanç nereden geliyor?

## Kaynakça

- Mirzadeh, I., Alizadeh, K., Shahrokhi, H., Tuzel, O., Bengio, S. & Farajtabar, M. (2025). *GSM-Symbolic: Understanding the Limitations of Mathematical Reasoning in Large Language Models*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/ec2e7a896f8250986b3907f57621ce94-Abstract-Conference.html) · Soru düzeyindeki sayılar genişletilmiş sürümden (Şekil 18a): [arXiv:2410.05229v2](https://arxiv.org/abs/2410.05229v2)
- Sturb (2026). *Revisiting GSM-Symbolic: models seem to reason okay, actually*. LessWrong, hakemsiz. [Bağlantı](https://www.lesswrong.com/posts/Ze4C99Dasj74YKCFh/revisiting-gsm-symbolic-do-2026-frontier-models-still-fail)
- Dziri, N., Lu, X., Sclar, M., Li, X. L., Jiang, L., Lin, B. Y., West, P., Bhagavatula, C., Le Bras, R., Hwang, J. D., Sanyal, S., Welleck, S., Ren, X., Ettinger, A., Harchaoui, Z. & Choi, Y. (2023). *Faith and Fate: Limits of Transformers on Compositionality*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/deb3c28192f979302c157cb653c15e90-Abstract-Conference.html)
- Turpin, M., Michael, J., Perez, E. & Bowman, S. R. (2023). *Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting*. NeurIPS 2023. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2023/hash/ed3fea9033a80fea1376299fa7863f4a-Abstract-Conference.html) · 234 gerekçenin incelemesi arXiv sürümünden (Ek B): [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)
- Chen, Y., Benton, J., Radhakrishnan, A., Uesato, J., Denison, C., Schulman, J., Somani, A., Hase, P., Wagner, M., Roger, F., Mikulik, V., Bowman, S. R., Leike, J., Kaplan, J. & Perez, E. (2025). *Reasoning Models Don't Always Say What They Think*. arXiv:2505.05410. [Bağlantı](https://arxiv.org/abs/2505.05410)
- Lampinen, A. K., Dasgupta, I., Chan, S. C. Y., Sheahan, H. R., Creswell, A., Kumaran, D., McClelland, J. L. & Hill, F. (2024). *Language models, like humans, show content effects on reasoning tasks*. PNAS Nexus, 3(7), pgae233. [Bağlantı](https://academic.oup.com/pnasnexus/article/3/7/pgae233/7712372)
