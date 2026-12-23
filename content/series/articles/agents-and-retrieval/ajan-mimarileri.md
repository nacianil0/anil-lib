---
article_id: article_b16b4d33-25fb-4f40-a5b9-8f86caa89da5
title: "Ajan Mimarileri"
slug: ajan-mimarileri
category: agents-and-retrieval
level: intermediate
reading_order: 52
summary: "Bir ajan sıradaki eylemi her adımda mı seçmeli, baştan mı planlamalı; başaramayınca işi bölmeli mi, ders mi çıkarmalı, geri dönüp başka yol mu denemeli? Yazı bu düzenlerin her birinin hangi koşulda kazandırdığını, hangisinde boşa çalıştığını ölçümlerle gösterir."
tags:
  - ajan-mimarisi
  - plan-ve-yurutme
  - oz-yansima
  - eylem-agaci
  - hata-dongusu
content_hash: sha256:8f380fd006f1e639259e74fe66456a7caf81ed7c1d0197266d05773b33783f7d
classification_version: 1
classification_batch: 12
revised_at: "2026-12-24"
revision_note: "Üç yargı düzeltildi: ağaç araması ince ayarlı ajanı geçmiyor, takılma eğilimi modele göre değişiyor, ders yazan düzende çalışan kodu bozan hata testin haksız yere 'kaldı' demesi."
---
## Karar kutusunun içi

Bir ajana tek cümlelik bir iş ver: "Temiz bir kupayı masaya koy." Ajan çekmeceyi açar, boşsa dolaba bakar, her seferinde yalnız sıradaki hareketi seçerek ilerleyebilir. Daha hiçbir yere bakmadan "kupayı bul, yıka, masaya koy" diye bir liste yazıp onu izleyebilir. Kupayı bulamayınca işi daha küçük parçalara bölebilir, denemeyi kaybedince neyi yanlış yaptığını bir sonraki denemesine not edebilir ya da son ayrıma dönüp öbür kapağı açabilir. Model de araçlar da aynı kalır; değişen, sıradaki eylemin nasıl seçildiğidir.

51\. makaledeki kontrol döngüsünde bu seçim tek bir kutuydu: pencere modele giriyor, modelden bir çağrı, bir mesaj ya da dur çıkıyordu. O kutunun içine konabilecek düzenlerin hiçbiri her işte kazanmaz. Her biri belli bir koşula yaslanır; koşul yoksa aynı düzen boşa, bazen de zarara çalışır.

## Her adımda karar vermek, önce plan yazmak

İki uç var. Birincisi 46\. makaledeki düşün–eyle–gözle düzeni (ReAct): model her turda o ana kadarki her şeye bakıp sıradaki tek eylemi yazar. Ayrı bir plan yoktur; varsa düşünce satırlarının içindedir. Öbürü **önce plan, sonra yürütme** (plan-and-execute): model işi baştan alt adımlara böler ve adımları sırayla yürütür. Her adımı yürütürken yine çevreye bakar, kupayı ararken çekmeceleri tek tek açar. Değişmeyen, adımların listesidir.

Archiki Prasad ve arkadaşlarının NAACL 2024 bulguları programında sunduğu çalışma iki ucu üç ortamda ölçtü; her ortamın içinde bütün düzenler aynı modelle, GPT-3.5 ailesinden bir sürümle çalıştı. Ev işlerinde ikisi başa baş: ikisi de 134 görevin 58'ini, yani %43,3'ünü çözüyor. Alışverişte her adımda karar veren düzen %32, önce plan yazan %17 alıyor. Yazarların kurduğu üçüncü ortamda ajan bir sanal dünyada tarif izleyerek eşya yapıyor ve her eşya başka eşyalar gerektiriyor; burada sıra tersine dönüyor, 19'a karşı 27. Alışverişte 100, tariflerde 200 görev var ve her düzen bir kez koşulmuş. Bu yazıdaki birkaç puanlık farkları kesin sıralama sayma.

Farkı, planın ihtiyaç duyduğu bilginin eyleme geçmeden önce görünüp görünmemesi açıklıyor. Tarif ağacı baştan bilinir: "önce tahta, sonra çubuk, sonra tahta kılıç" diye yazarsın ve plan doğru çıkar. Her adımda karar veren ajan ise iç içe geçmiş tarifin neresinde olduğunu her turda yeniden çıkarmak zorundadır; yazılı liste bu yükü kaldırır. Alışverişte hangi ürünlerin çıkacağı aranmadan bilinmez. Baştan yazılan plan henüz görülmemiş bir liste hakkında karar verir ve 51'in kısmi gözlenebilirliğine, yani ajanın dünyanın yalnız bir parçasını görmesine çarpar. Ölçüm yalnız sonuçları veriyor; bu açıklama bizim yorumumuz.

Seçimi baştan yapmak zorunda da değilsin. Aynı çalışmanın önerdiği **gerektiğinde ayrıştırma** (as-needed decomposition, ADaPT) görevi önce olduğu gibi, her adımda karar veren ajana verir. Ajan başaramazsa bir planlayıcı görevi alt görevlere böler ve her alt görev aynı yoldan geçer: önce denenir, olmazsa bölünür. Kupayı bulamayan ajanda "kupayı bul" adımı "tezgâhta ara, yoksa dolapta ara" diye ikiye ayrılır. Bir görev art arda en çok iki, tarif ortamında üç kez bölünür (Şekil 1). Bu düzen ev işlerinin %71,6'sını, alışverişin %44'ünü, tariflerin %52'sini çözüyor. Bedeli, işe yaramayan ilk denemenin çağrılarıdır. Planlayan ile yürüten ayrı modeller de olabilir.

Bir görevin kaç kez bölüneceğini, o görevin o yürütücü için ne kadar zor olduğu belirler. Aynı yürütücü iki katlı tarifleri ortalama 1,9, üç katlıları 2,8 düzeyde çözüyor; düzey 1, hiç bölmemek demek. Yürütücü zayıfken de düzen çok şey kazandırabiliyor: yalnız temel becerilerle istemlenmiş bir yürütücünün ev işlerindeki başarısı %3,3'ten 41,7'ye çıkıyor.

Ajanın başaramadığını kim söylüyor? Yürüten modelin kendisi: denemenin sonunda "tamamlandı" ya da "başaramadım" yazıyor. Ev işlerinde bu hüküm gerçeğe yakın, yalnız biraz iyimser: kupa ya eldedir ya değildir, ajan bunda ara sıra yanılır. Alışverişte bir ürün isteğe yarım da uyabilir ve model kendi başarısını çevrenin verdiği puana göre otuz puandan fazla abartıyor. Başardığını sanınca duruyor, bölünmesi gereken iş bölünmeden kalıyor.

![Üç bölmeli şema. Sol bölme, her adımda karar: gözlem kutusundan modele, modelden tek eyleme, oradan çevreye inen oklar; çevreden yeni gözlemle başa dönen bir ok. Altında plan yok, düşünce satırlarında örtük yazar. Orta bölme, önce plan sonra yürütme: üstte 1, 2, 3 yazan plan kutusu, altında sırayla üç adım; her adımla çevre arasında gidiş ve dönüş oku vardır, plana dönen ok yoktur. Altında adımlar çevreye bakar, liste değişmez yazar. Sağ bölme, gerektiğinde ayrıştırma: görev kutusundan dene kutusuna, olursa bitti kutusuna, olmazsa böl kutusuna gidilir; böl kutusundan çıkan iki alt görevin her biri ayrı bir okla dene kutusuna döner. Altında önce dene, başaramazsan böl; en çok 2–3 kez bölünür yazar.](assets/uc-dongu-bicimi.svg "Şekil 1 — Aynı döngü, üç karar biçimi")

Şekil 2'de ayrıştırma üç ortamda da en üstte; öbür düzenlerin sırası ortama göre değişiyor. Yansımalı yeniden deneme, bir sonraki bölümün konusu olan düzendir.

![Üç gruplu yatay çubuk şeması; gruplar ev işleri (134 görev), alışveriş (100 görev) ve tarif ortamıdır (200 görev). Her grupta beş satır vardır: her adımda karar, önce plan sonra yürütme, yeniden deneme, yansımalı yeniden deneme, gerektiğinde ayrıştırma. Başarı yüzdeleri sırasıyla ev işlerinde 43,3, 43,3, 47,8, 57,5 ve 71,6; alışverişte 32, 17, 30, yıldızlı 35 ve 44; tarif ortamında 19, 27, 15, 32 ve 52. Ayrıştırma çubukları vurgulu renktedir. Altta her ortamın içinde beş düzenin aynı modelle çalıştığı, yıldızlı değerin başka bir çalışmanın 50 görevlik, 30 denemeli ölçümü olduğu yazar.](assets/gerektiginde-ayristirma.svg "Şekil 2 — Beş düzen, üç ortam")

## Bölüm bitince ders çıkarmak

Ajan kupayı masaya koyamadan eylem hakkını bitirdi. Onu yeniden başlatırsan aynı yere takılabilir, çünkü ilk denemeden geriye hiçbir şey kalmadı. Noah Shinn ve arkadaşlarının NeurIPS 2023'te sunduğu düzen (Reflexion) iki deneme arasına bir not koyuyor.

Düzen üç parçalı. Bir **eyleyen** (actor), 46'daki döngüyle bölümü, yani işin baştan sona tek bir denemesini oynar. Bir **değerlendirici** (evaluator) bölümün başarılı olup olmadığını söyler. Ev işlerinde bu basit bir kuraldır: aynı eylem aynı cevabı üçten fazla kez aldıysa ya da eylem sayısı 30'u geçtiyse bölüm başarısızdır. Başka işlerde bir test ya da bir dil modeli olabilir. Bölüm başarısızsa üçüncü parça, **öz-yansıma** (self-reflection) modeli, bölümün izini, yani bütün gözlemlerin, düşüncelerin ve eylemlerin kaydını okuyup birkaç cümlelik bir ders yazar. Örneğin şöyle bir ders: "Kupayı aldığımı sandım ama almamıştım; bir dahaki sefere yıkamaya gitmeden elimde olduğunu doğrula." Dersler saklanır, ev işlerinde en çok son üçü tutulur ve sonraki denemede istemin başına konur. Ağırlıklara dokunulmaz. Değerlendiriciden gelen hüküm tek bir bittir: başardı ya da başaramadı. Öz-yansıma o biti, sonraki denemenin kullanabileceği birkaç cümleye açar.

Ev işlerinde, GPT-3 ve göreve özel örneklerle, 134 görevin 130'u on iki denemenin sonunda çözülüyor. Dersi olmadan yeniden deneyen ajan altıncı denemeden sonra ilerlemiyor ve görevlerin %22'sinde aynı eylemi aynı cevapla yineleyip duruyor; bunun sık bir nedeni, bir nesneyi aldığını sanıp almamış olması. Prasad ve arkadaşları aynı karşılaştırmayı üç denemeyle ve daha genel bir istemle yaptığında derssiz yeniden deneme %47,8, dersli yeniden deneme %57,5 aldı. Dersin kazancı, deneme hakkı ve istemle birlikte okunur. Dersi yazan modelin de bunu yapabilmesi gerekir: küçük bir açık modelde aynı düzen kod sorularındaki başarıyı hiç artırmadı, %26'da bıraktı.

Dersin neye yaslandığını en açık gösteren deney kod yazdırılarak yapıldı. Orada değerlendirici, modelin kendi yazdığı birim testlerdir: kodu bir örnek girdiyle çalıştırıp doğru çıktıyı verip vermediğine bakan küçük programlar. Yazarlar GPT-4'e 50 zor Rust sorusu verip iki parçayı teker teker çıkardı:

| Düzen | Çözülen soru |
|---|---|
| ne test ne yansıma | %60 |
| yalnız yansıma | %52 |
| yalnız test | %60 |
| test ve yansıma | %68 |

Basamaklar dörder soruluk, o yüzden sayıları kesin sayma. Yönün nedeni ise açık: testsiz yansıma, kodun bozuk olup olmadığını bilmeden değişiklik yapar ve çalışanı da bozar. Ders ancak bir hükümle birlikte işe yarıyor.

O hüküm yanlış olduğunda ne olduğu, iki Python kümesinin karşılaştırmasında görünüyor. Aynı düzen birinde (HumanEval) başarıyı 80,1'den 91,0'a çıkarıyor, öbüründe (MBPP) 80,1'den 77,1'e **düşürüyor**. Test iki türlü yanılabilir; adlarını 35\. makalede koymuştuk. Yanlış ret, çalışan koda "kaldı" demesidir. Ajan o zaman sağlam kodu düzeltmeye girişir ve bozabilir. Yanlış kabul, bozuk koda "geçti" demesidir. Ajan orada durur; hata düzelmez, ama kod da daha kötü olmaz. Yani puanı ilk denemenin altına indirebilen yalnız birincisidir.

| Testin yanılması | HumanEval | MBPP |
|---|---|---|
| "kaldı" denenlerin aslında doğru olan payı | %40 | %59 |
| "geçti" denenlerin aslında yanlış olan payı | %1,4 | %16,3 |

İkinci kümede "kaldı" denen her on çözümden altısı zaten çalışıyordu. Yazarlar farkı ikinci satırla açıklıyor; o satır düzelmeyen hataları açıklar, düşüşün kendisi için birinci satır gerekir. Bu bizim okumamız. İki kümenin soruları da farklı olduğundan elimizde sınanmış bir neden yok, bir açıklama var. Uygulamaya dönük sonuç yine de sağlam: ders, hakem kadar iyidir, yansımadan önce hakemi ölç. Doğru olduğunu bildiğin birkaç çözümü testlerine ver ve kaçına "kaldı" dediğine bak.

Hüküm doğruyken de ders boşa çıkabilir. Alışverişte otuz denemelik dersli düzen %35, aynı ajanın derssiz otuz denemesinin en iyisi %32 alıyor; 50 görevde bu fark en çok iki görev. Ev işlerinde yapılabilecek eylemler gözlemde yazılıdır, "çekmecede yoktu, dolaba bak" denebilir. Alışverişte denenecek arama sözcüklerinin listesi yoktur, mağazanın araması da çok kesin bir sorgu ister; ders "daha iyi ara"dan öteye geçemez. Ansiklopedide arama yaparken de hazır liste yoktur, ama orada yaklaşık bir sorgu bile işe yarayan sayfayı getirebilir ve ders kazandırır; ölçümü bir sonraki bölümde. Aranan koşul, dersin bir sonraki denemede neyin başka yapılacağını somut söyleyebilmesidir.

## Eylemleri ağaç gibi aramak

47\. makalede aynı çağrı bütçesiyle düz döngüyü tekrar tekrar koşmak geçme oranını 35,3'ten 44,5'e, çıkmazda başka dala geçen bir ağaç ise 63,8'e çıkarmıştı. Andy Zhou ve arkadaşlarının ICML 2024'te sunduğu çalışma (LATS) ağacı ajan döngüsünün bütününe kuruyor. Her düğüm çevrenin bir durumu, her kenar bir eylemdir. Dolap boş çıkınca ajan mutfağın girişindeki duruma döner ve çekmeceyi dener.

36\. makaledeki ağaç her düzeyde en iyi birkaç dalı tutup kalanını kesiyordu. Burada bir yol sonuna kadar oynanır ve sonucu, geçtiği her düğüme yazılır; sıradaki deneme hem iyi sonuç vermiş hem az denenmiş dallara gider. Bir düğümde model beş aday eylem önerir, her aday çevrede çalıştırılır, ardından model varılan duruma "buradan sonrası ne kadar iyi" diye bir değer yazar. Bu, 37'deki değer işlevinin dil modeliyle kestirilmiş hâlidir. Yol başarısız biterse bir önceki bölümdeki gibi bir ders yazılır ve sonraki yollara taşınır.

Çok adımlı 100 soruda, GPT-3.5 ile, düz döngü soruların %32'sini, elli denemenin en iyisi %38'ini, dersli yeniden deneme %51'ini, ağaç %63'ünü doğru cevaplıyor. Bu ölçümde ajan her cevabından sonra doğru olup olmadığını öğreniyor ve doğruyu bulunca duruyor; kendi işinde böyle bir hakem yoksa bu sayıları bekleme. Ağaç her adımda beş aday denediği için düz döngüden çok daha fazla örnek de alıyor. Hak eşitlenince fark yine kapanmıyor: 250 denemenin en iyisi %42'de kalıyor. Kazancın nereden geldiği, parçalar çıkarılınca görünüyor. Ders çıkarılınca %58, sonucu düğümlere yazıp dal seçmek yerine 36'daki gibi budayarak ilerleyince %42, modelin yazdığı değer çıkarılınca %37. Demek ki kazanç iki şeye birden dayanıyor: modelin yarım kalmış bir yolu iyi değerlendirebilmesine ve her denemenin sonucunun sıradaki seçilirken kullanılmasına. Modelin değerlendirmesi olmadan ağaç, düz döngünün elli denemesini bile geçemiyor.

Bu üstünlük her işte aynı büyüklükte değil. Alışverişte 50 görev ve otuzar denemeyle ağaç tam başarıda %38, dersli düzen %35 alıyor. Ağaç, 51'deki taklit ve pekiştirmeli öğrenmeyle eğitilmiş ajanı (28,7) geçiyor, ama aynı tablodaki ince ayarlı bir model %45,0 ile onun önünde. Arama, eğitim yapmadan ve çok deneme pahasına bir şey kazandırıyor; eğitimin yerini tutmuyor.

Fatura da büyük: çözülen her çok adımlı soru yaklaşık 173 bin token. Kodda yazarlar GPT-4 ile ağaca %92,7, dersli düzene 91,0 ölçmüştü. Sayash Kapoor ve arkadaşları 2024'te aynı kodları o yılın GPT-4 Turbo'suyla 164 kısa soruda yeniden koştu:

| Düzen | Çözülen | Toplam maliyet |
|---|---|---|
| tek deneme | %89,6 | 1,93 dolar |
| dersli yeniden deneme | %87,8 | 3,90 dolar |
| ağaç araması | %88,0 | 134,50 dolar |
| sorudaki örnek testi geçene kadar en çok beş kez sormak | %92,0 | 2,51 dolar |

Model soruların çoğunu ilk denemede çözdüğünde ağacın bulacağı pek bir şey kalmıyor. Kısa ve testi belli işte önce yeniden sormayı dene.

Ağacın ajanlara özgü bir şartı daha var: bir düğüme geri dönebilmek. Bunun için iki şeyi geri sarman gerekir. Modelin gördüğü metni geri sarmak kolaydır, o ana kadarki metni yeniden verirsin. Zor olan dünyadır. Bir arama sorgusu iz bırakmaz. Alışveriş ortamı bir benzetim olduğu için ajan otuz kez satın alıp her seferinde puanını görebilir; gerçek mağazada bunu yapamaz. Gönderilmiş bir e-posta, çalıştırılmış bir ödeme, silinmiş bir dosya geri alınamaz; dosyayı ancak önceden kopyasını aldıysan kurtarırsın. Program çalıştırmak da bu yüzden kendiliğinden güvenli sayılmaz: dosya silen ya da istek gönderen kod dünyada iz bırakır. Dünyayı değiştiren eylemlerde ağaç ancak bir **kum havuzunda** (sandbox), yani eylemlerin gerçeğe değil bir kopyaya dokunduğu kapalı ortamda kurulabilir. Aramanın kazancı, dünyanın geri alınabilirliğiyle sınırlıdır.

> **Kendini yokla:** Takvime etkinlik ekleyen bir araç, hangi koşulda ağaç aramasında kullanılabilir?

Eklenen etkinlik silinince geride iz kalmıyorsa. Etkinlik başkalarına davet gönderiyorsa davet geri gelmez; o zaman ajan yolları takvimin bir kopyasında dener, gerçeğine yalnız seçtiği yolu uygular. Belirleyici olan eylemin adı değil, dünyada bıraktığı izdir.

## Hata döngüsünün anatomisi

Takılmış bir ajanın kaydında üst üste aynı iki satırı görürsün. Eylem: "kupayı lavaboda yıka." Gözlem: "Hiçbir şey olmadı." Kupa elinde değildir ama ajan elinde sanır ve yeniden yıkamaya kalkar. Yeni bilgi üretmeden aynı adımı yinelemeye **hata döngüsü** (error loop) denir. 51'de tur sınırına takılan bölümlerin %90'ından fazlasında, son on turun içinde birbirine çok benzeyen en az iki cevap vardı.

Pencere bu sırada her turda uzar, ama yeni bir şey söylemez: aynı eylem ve aynı hata bir kez daha eklenir. Dil modelleri de pencerede bir cümleyi ne kadar çok yinelenmiş görürse onu yeniden yazmaya o kadar yatkın olur. Bu ölçüm düz metin üreten küçük modellerden; ajana taşıyan biziz. Eğilim modele göre çok değişiyor. 40\. makaledeki incelemede GPT-4'ün 2023 sonu sürümü 31 başarısız koşusunun 12'sinde işe yaramayan eylemi yineliyordu, akıl yürütmeye eğitilmiş o1 32'nin yalnız 2'sinde.

Döngüye takılan ajan için dört çıkış var ve dördü ayrı iş görür (Şekil 3).

**Sayaç durdurur.** Shinn ve arkadaşlarının "üçten fazla tekrar ya da 30'dan fazla eylem" kuralı böyle bir sayaçtır, 51'deki tur sınırı da onun kaba hâli. Sayaç döngüyü fark eder ama nedenini söylemez; ajan ders almadan yeniden başlatılırsa yalnız zarı yeniden atar. Sınırı bire indirmek de doğru değil: 48'deki kod onarım ajanı, ilk düzenlemesi reddedildikten sonra bile %57,2 olasılıkla sonunda kabul edilen bir düzenlemeye varıyordu. Retler biriktikçe bu olasılık düşer; sayaç birkaç başarısız denemeye izin verip sonra durdurmalıdır.

**Dış gözlem yeni bilgi getirir.** Kupayı elinde sanan ajanı bu inançtan çıkaracak olan, "elinde ne var" diye bakıp boş olduğunu görmesidir. Zhibin Gou ve arkadaşlarının ICLR 2024'te sunduğu çalışma (CRITIC) dış bilginin payını tek bir cevabın düzeltilmesinde ölçtü. text-davinci-003, çok adımlı sorularda cevabını arama motoruyla sınayıp düzeltince %33,7'den 38,7'ye çıkıyor; kendi cevabını yalnız kendisi okuyup düzeltince 34,9'da kalıyor. Okul matematiğinde kod yorumlayıcısıyla 70,1'den 72,2'ye çıkıyor, yorumlayıcısız 68,3'e **düşüyor**. Daha yeni gpt-3.5-turbo ise matematikte yorumlayıcısız da 72,5'ten 77,0'a, yorumlayıcıyla 78,2'ye çıkıyor. Kendi cevabını yeniden okuyan model yeni bilgi görmez. Bu bazen yine de düzeltmeye yeter, bazen doğruyu bozar; hangisi olacağını önceden bilemezsin.

**Ders sonraki denemeyi değiştirir.** Onu modelin kendisi yazar; dışarıdan gelen yalnız "geçti" ya da "kaldı" hükmüdür. Hüküm yanlışsa ders de ajanı yanlış yere götürür.

**İlerleme ölçüsü takıldığını gösterir.** Chang Ma ve arkadaşlarının NeurIPS 2024 veri kümeleri ve ölçütler programında sunduğu çalışma (AgentBoard) **ilerleme oranını** (progress rate) kullanıyor: görevin insanlarca önceden yazılmış alt hedeflerinden o ana kadar karşılananların payı. GPT-4'ün 2023 sürümü görevlerin %47,9'unu bitiriyor, ortalama ilerlemesi ise %70,0. Biten görevde ilerleme 1 olduğuna göre kalan 22,1 puan, bitmeyen %52,1'den geliyor; 22,1 / 52,1 ≈ 0,42. Yani ajan bitiremediği görevlerde de alt hedeflerin ortalama %42'sine ulaşmış (hesap bizim). Başarı oranı bu yarım işleri sıfır sayar. Aynı ölçü takılma anını da gösteriyor: açık ağırlıklı modellerin çoğu altıncı adım dolayında ilerlemeyi bırakıyor. Tur sınırı otuzsa geri kalan yirmi küsur tur boşa harcanıyor demektir.

![Ortada dört oklu kapalı bir halka: uzayan pencere, aynı düşünce, aynı eylem, aynı gözlem ve yeniden uzayan pencere; halkanın içinde yeni bilgi yok yazar. Halkadan dört kesikli ok çıkar ve her biri, üstünde çıkışın adı, altında yaptığı iş yazan bir kutuya varır: sol üstte tekrar sayacı ya da tur sınırı, durdurur; sağ üstte dış gözlem, yeni bilgi getirir; sol altta bölüm sonu dersi, sonraki denemeyi değiştirir; sağ altta ilerleme ölçüsü, takıldığını gösterir. En altta, dünyadan yeni bilgi getiren çıkışın dış gözlem olduğu yazar.](assets/hata-dongusunun-cikislari.svg "Şekil 3 — Takılan döngünün dört çıkışı ve her birinin işi")

Görevi bölmek ve ağaçta başka dala geçmek de ajanı takıldığı noktadan uzaklaştırır. Bölme bunun için başaramadığını kabul eden bir hükme, ağaç geri dönülebilen bir dünyaya muhtaçtır.

## Döngüyü ağırlıklara yazmak

Buraya kadar model hiç değişmedi; bir denemeden öbürüne en çok birkaç cümlelik ders taşındı. Üç çalışma öğrenileni daha kalıcı bir yere koyuyor: bir kod kütüphanesine, küçük bir yardımcı modele ve ajanın kendi ağırlıklarına.

Birincisinde ders, çağrılabilir bir programdır. Guanzhi Wang ve arkadaşlarının Transactions on Machine Learning Research'te 2024'te yayımlanan ajanı (Voyager) açık dünyalı bir oyunda her hedef için kod yazar ve kodu çevrenin cevabıyla, çalışma hatalarıyla ve kendi denetimiyle düzeltir. Çalışan her program bir **beceri kütüphanesine** (skill library) girer; sonraki hedeflerde 29'daki anlamsal aramayla bulunur. Kazma yapmayı bir kez çözen ajan, kazma gerektiren sonraki işte o programı çağırır. Yeni bir dünyada, daha önce verilmemiş dört işte bunun karşılığı ölçülmüş: kütüphaneyle işler ortalama 18–21 istem turunda bitiyor, kütüphanesiz 26–36 turda ve birinde üç denemenin biri hiç bitmiyor.

İkincisi sıradan adımları ucuz bir modele verir. Bill Yuchen Lin ve arkadaşlarının NeurIPS 2023'te sunduğu düzende (SwiftSage) hızlı modül, 770 milyon parametreli küçük bir modeldir ve 12'deki denetimli ince ayarla, benzetimin iç durumunu bilen bir programın bulduğu çözümlerden eğitilmiştir. Yavaş modül olan büyük model dört durumda çağrılır: beş adım üst üste puan gelmeyince, önerilen eylem geçersiz olunca, sonuç bildirmek gibi kritik bir adımda ve gözlem beklenmedik çıkınca. Bir fen deneyleri ortamında büyük modelin düz döngüsü 36,4, küçük model tek başına 49,2, ikisi birlikte 84,7 puan alıyor. Fatura da düşüyor: düz döngüde büyük model eylem başına 1.971 token harcarken burada 757 harcıyor, çünkü yalnız gerektiğinde çağrılıyor. Düzeni kendi işine taşırken ilk koşula dikkat et: beş adımın puansız geçtiğini bilmek için her adımda puan veren bir ortam gerekir.

Üçüncüsü başarısızlıkları eğitim verisine çevirir. Yifan Song ve arkadaşlarının ACL 2024'te sunduğu yöntem (ETO) 7 milyarlık bir modeli önce uzman izleriyle ince ayarlar, sonra çevrede koşturup başarısız izlerini toplar. Her başarısız iz, aynı görevin uzman iziyle eşleştirilir ve model 13'teki doğrudan tercih optimizasyonuyla eğitilir: uzmanın izi tercih edilen, ajanınki edilmeyen. Ortalama ödül alışverişte 63,1'den 67,4'e, fen ortamının görülmemiş görevlerinde 53,0'dan 65,0'a çıkıyor. Yöntem her görev için bir uzman izi istiyor, ince ayar atlanınca tek başına kazandırmıyor. Yineledikçe kazanç da sürmüyor: alışverişte ve fen ortamında ikinci yinelemeden, ev işlerinde birinciden sonra artış duruyor. Aynı ince ayarlı modeli tercih çiftleri yerine doğrudan görev ödülüyle, 37'deki yakınsal politika optimizasyonuyla eğitmek ev işlerinde 60,0'dan 22,1'e çökertiyor; yazarlar bunu ödülün yalnız sonda ve tek bit olarak gelmesine bağlıyor.

Döngü ağırlıklara bu anlamda yazılabilir. Ajan yine her adımda karar verir; "bunu denedim, olmadı" bilgisi ise istemdeki bir nottan çıkıp modelin hangi eylemi seçeceğine yerleşir.

## Mimarinin disiplini

En yalın düzenle, her adımda karar veren döngüyle başla. Üstüne bir şey eklemeden önce onun yaslandığı koşulu kendi işinde ara:

| Eklenen düzen | Şart koştuğu | Şart yoksa |
|---|---|---|
| önce plan | gereken bilgi eylemden önce görünür | plan görülmemiş şey hakkında karar verir |
| gerektiğinde bölme | "başaramadım" hükmü doğrudur | bölme hiç başlamaz |
| bölüm sonu dersi | hüküm doğrudur, ders sonraki adımı somut söyleyebilir | ders çalışanı bozar ya da genel kalır |
| eylem ağacı | dünya geri alınabilir, her yolun sonucu ölçülür | denemek iz bırakır |

Model işi ilk denemede zaten çözüyorsa koşullar sağlansa bile bu eklerin kazandıracağı bir şey yoktur; baştan yazılan plan, aday eylemler ve hüküm için yazdırılan testler yine çağrı harcar. Gerektiğinde bölme burada en ucuzudur, çünkü ilk deneme tutarsa hiç devreye girmez. Yukarıdaki kazançlar da 2022–2024 modelleriyle ölçüldü; yeni bir modelde yeniden ölçmeden taşıma. Yalın döngü yerini koruyor: Nisan 2026 tarihli, hakemden geçmemiş bir ön baskı 13 açık kaynak kod ajanının kaynak kodunu incelemiş. 7'sinin ana yapısı düşün–eyle–gözle, 11'i birden çok düzeni birleştiriyor, eylem ağacı kuran yalnız 2.

### Sırada ne var

Bu düzenlerin hepsinde tek bir karar verici vardı. İkinci bir model girdiğinde bile, dersi yazan yansıma modelinde ya da hızlı modülün yanındaki yavaş modülde, iş bölümü sabitti. Bir sonraki makale döngüye birden çok ajan koyuyor: bunun ne kazandırdığını ve faturasını ölçüyor.

## Kaynakça

- Prasad, A., Koller, A., Hartmann, M., Clark, P., Sabharwal, A., Bansal, M. & Khot, T. (2024). *ADaPT: As-Needed Decomposition and Planning with Language Models*. Findings of NAACL 2024. [Bağlantı](https://aclanthology.org/2024.findings-naacl.264/)
- Shinn, N., Cassano, F., Gopinath, A., Narasimhan, K. & Yao, S. (2023). *Reflexion: Language Agents with Verbal Reinforcement Learning*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/1b44b878bb782e6954cd888628510e90-Abstract-Conference.html)
- Zhou, A., Yan, K., Shlapentokh-Rothman, M., Wang, H. & Wang, Y.-X. (2024). *Language Agent Tree Search Unifies Reasoning, Acting, and Planning in Language Models*. ICML 2024, PMLR 235. [Bağlantı](https://proceedings.mlr.press/v235/zhou24r.html)
- Kapoor, S., Stroebl, B., Siegel, Z. S., Nadgir, N. & Narayanan, A. (2025). *AI Agents That Matter*. Transactions on Machine Learning Research. [Bağlantı](https://arxiv.org/abs/2407.01502)
- Xu, J., Liu, X., Yan, J., Cai, D., Li, H. & Li, J. (2022). *Learning to Break the Loop: Analyzing and Mitigating Repetitions for Neural Text Generation*. NeurIPS 2022. [Bağlantı](https://arxiv.org/abs/2206.02369)
- Gou, Z., Shao, Z., Gong, Y., Shen, Y., Yang, Y., Duan, N. & Chen, W. (2024). *CRITIC: Large Language Models Can Self-Correct with Tool-Interactive Critiquing*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=Sx038qxjek)
- Ma, C., Zhang, J., Zhu, Z., Yang, C., Yang, Y., Jin, Y., Lan, Z., Kong, L. & He, J. (2024). *AgentBoard: An Analytical Evaluation Board of Multi-turn LLM Agents*. NeurIPS 2024 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/877b40688e330a0e2a3fc24084208dfa-Abstract-Datasets_and_Benchmarks_Track.html)
- Wang, G., Xie, Y., Jiang, Y., Mandlekar, A., Xiao, C., Zhu, Y., Fan, L. & Anandkumar, A. (2024). *Voyager: An Open-Ended Embodied Agent with Large Language Models*. Transactions on Machine Learning Research. [Bağlantı](https://openreview.net/forum?id=ehfRiF0R3a)
- Lin, B. Y., Fu, Y., Yang, K., Brahman, F., Huang, S., Bhagavatula, C., Ammanabrolu, P., Choi, Y. & Ren, X. (2023). *SwiftSage: A Generative Agent with Fast and Slow Thinking for Complex Interactive Tasks*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/4b0eea69deea512c9e2c469187643dc2-Abstract-Conference.html)
- Song, Y., Yin, D., Yue, X., Huang, J., Li, S. & Lin, B. Y. (2024). *Trial and Error: Exploration-Based Trajectory Optimization of LLM Agents*. ACL 2024. [Bağlantı](https://aclanthology.org/2024.acl-long.409/)
- Rombaut, B. (2026). *Inside the Scaffold: A Source-Code Taxonomy of Coding Agent Architectures*. arXiv ön baskısı, v2. [Bağlantı](https://arxiv.org/abs/2604.03515)
