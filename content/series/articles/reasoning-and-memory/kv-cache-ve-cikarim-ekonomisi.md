---
article_id: article_963a38f0-e30b-40ce-8bf4-a90226c8b4dc
title: "KV Cache ve Çıkarım Ekonomisi"
slug: kv-cache-ve-cikarim-ekonomisi
category: reasoning-and-memory
level: intermediate
reading_order: 26
summary: "Model binlerce token'lık bir istemi bir solukta okur, cevabı ise token token yazar; sohbet uzadıkça da pahalanır. Bu yazı iki farkın kaynağını bellekte arar: anahtar-değer önbelleğinde ne durduğunu, ne kadar yer tuttuğunu ve bu yükün nasıl hafiflediğini hesaplayarak gösterir."
tags:
  - anahtar-deger-onbellegi
  - on-dolum
  - bellek-bant-genisligi
  - gruplandirilmis-sorgu-dikkati
  - sayfali-dikkat
content_hash: sha256:e5f2a82233019f494b4af6ddcb3e1aefb6751f767282e355f9c6c12bf92aaf9e
classification_version: 1
classification_batch: 5
revised_at: "2026-12-24"
revision_note: "Üç yanlış düzeldi: önbelleğin asıl kazancı aynı cevabın içindedir; uzun istem de belleği uzun sohbet kadar doldurur; küçük model yalnız akışı değil, ilk token'ı da hızlandırır."
---
## Sohbetin faturası

Bir sohbetin onuncu turunda tek bir soru yazıyorsun. Modelin önüne o soruyla birlikte önceki dokuz tur da gelir, çünkü model turlar arasında hiçbir şey hatırlamaz. 21\. makaledeki gibi her tur yaklaşık 500 token tutuyorsa onuncu turda model 5.000 token okur. Sohbet boyunca okuduklarının toplamı 500 × (1 + 2 + … + 10) = 27.500 token eder; tur sayısı iki katına çıkınca bu toplam yaklaşık dört katına çıkar.

Yine de binlerce token'lık bu geçmişi neredeyse anında okuyor, birkaç yüz token'lık cevabı ise gözünün önünde parça parça yazıyor. Okumak neden yazmaktan bu kadar hızlı, ve sorduğun şey kısa kalsa bile uzun sohbet neden pahalıya geliyor? İkisini de modelin geçmişten neyi sakladığı ve her adımda bellekten kaç bayt okuduğu açıklar.

## Önbellekte ne var

6\. ve 7\. makalede kurduğumuz hattı hatırla. Her token, her katmanda ve her dikkat başında üç vektöre dönüşür: sorgu, anahtar ve değer. Dikkat, güncel token'ın sorgusunu önceki bütün token'ların anahtarlarıyla karşılaştırır ve değerleri o ağırlıklarla toplar.

7\. makaledeki nedensel maske yüzünden bir token'ın anahtarı ve değeri, kendisinden **sonra** gelen token'lardan etkilenmez. Yani ilk token'ın anahtarı, dizinin onuncu adımında da beşinci adımdakiyle birebir aynıdır. Aynı hesabı her adımda yeniden yapmak israftır.

Eski token'ları modelden bir daha geçirmeye de gerek kalmaz. Bir blokta token'ların birbirine baktığı tek yer dikkattir; ileri beslemeli katman her token'ı tek başına işler. Dikkat de eski token'lardan yalnız anahtarlarını ve değerlerini ister. O hâlde bu iki vektörü ilk hesaplandıklarında saklamak yeter. Sonraki adımda modelden yalnız yeni token geçer: her katmanda kendi sorgusuyla saklananlara bakar, kendi anahtarını ve değerini de saklananların sonuna ekler. Eski sorgular saklanmaz, çünkü bir sorgu yalnız kendi token'ının hesabında işe yarar ve o hesap bitmiştir. Bu depoya **anahtar-değer önbelleği** (KV cache) denir.

![Solda önceki beş token'ın sütunları durur; her sütunda önbellekte saklanan bir anahtar ve bir değer kutusu vardır. Sağdaki yeni token'ın üç kutusu vardır: anahtar, değer ve sorgu. Anahtar ile değerin yanında önbelleğe eklendikleri, sorgunun yanında saklanmadığı yazar. Sorgudan çıkan çizgi, oklarla önceki token'ların saklanan kutularına ulaşır; altındaki yazı sorgunun saklanan bütün anahtarlarla karşılaştırıldığını söyler. En altta bir token için saklanan baytın formülü yer alır: iki çarpı katman sayısı çarpı anahtar-değer başı sayısı çarpı baş boyutu çarpı sayı başına bayt.](assets/onbellekte-ne-saklanir.svg "Şekil 1 — Saklanan şey anahtarlar ve değerler")

Şekil 1'deki formülün her çarpanı bir sorunun cevabı. Bir token için kaç vektör saklanıyor? Her katmanda bir anahtar ve bir değer; o hâlde **2 × katman sayısı** vektör. Her vektör kaç sayıdan oluşuyor? Her anahtar-değer başı kendi parçasını tuttuğu için **anahtar-değer başı sayısı × baş boyutu** sayı. Her sayı kaç bayt? 16 bitlik sayılarla **2 bayt**. Hepsini çarpınca bir token için saklanan bayt sayısı çıkar: 2 × katman sayısı × anahtar-değer başı sayısı × baş boyutu × sayı başına bayt.

Somut bir örnek yapalım; sayılar, Kwon ve arkadaşlarının ileride döneceğimiz çalışmasında kullanılan 13 milyar parametreli modelden. Başların hepsi kendi anahtar-değer çiftini tutuyorsa, baş sayısı ile baş boyutunun çarpımı doğrudan modelin genişliğidir; bu modelde 5.120. Model 40 katmanlı. Bir token'ın maliyeti o hâlde 2 (anahtar ve değer) × 40 (katman) × 5.120 (baş sayısı × baş boyutu) × 2 (bayt) = 819.200 bayt, yani yaklaşık 820 kilobayt. 2.048 token'lık bir dizide önbellek 819.200 × 2.048 ≈ **1,7 gigabayt** tutar. Bu, tek bir isteğin payıdır.

Şimdi bunu ağırlıkların yanına koy. Aynı modeli 40 gigabaytlık bir kartta çalıştırırken ağırlıklar belleğin yaklaşık yüzde 65'ini, yani 26 gigabaytını kaplar. Ağırlıklar kaç isteğe hizmet verirsen ver karta bir kez yüklenir. Önbellek ise **istek başınadır**: aynı kullanıcının iki ayrı isteği bile iki önbellek ister. Kalan 14 gigabaytın tamamını önbelleğe ayırsan 14 ÷ 1,7 ≈ 8 böyle istek sığar. Bölme bizim, ama sonucu genel: aynı anda kaç isteğe hizmet verilebileceğini, ağırlıklardan sonra kalan bellek belirler.

## Önbellek neyi çözüyor, neyi çözmüyor

Önbelleğin ilk işi tek bir cevabın içindedir. 500 token'lık bir isteme 500 token'lık bir cevap yazıldığını düşün. Hiçbir şey saklanmasaydı, her yeni token için o ana kadarki dizinin tamamı modelden baştan geçerdi: 500 + 501 + … + 999 = 374.750 token'lık iş. Önbellekle istem bir kez geçer, ardından her adımda yalnız son yazılan token işlenir; toplam 999. Fark 375 kat, ve cevap uzadıkça açılır.

İkinci işi turlar arasındadır. Girişteki on turluk sohbette her turun yarısının soru, yarısının cevap olduğunu varsayalım ve modelden geçen token'ları sayalım. Hesap bizim.

- **Hiç önbellek yok:** yaklaşık 6,6 milyon. Cevapların her token'ı bütün sohbeti baştan işletir.
- **Önbellek var, ama tur bitince atılıyor:** yaklaşık 27.500. Onuncu turda 5.000 token'ın tamamı bir kez yeniden işlenir.
- **Önbellek turlar arasında da duruyor:** yaklaşık 5.000. Onuncu turda yalnız **yeni** eklenen 500 token için anahtar ve değer hesaplanır, önceki 4.500 token'ınki hazırdır.

Son satırda modelden geçen token sayısı artık sohbetin uzunluğuyla karesel değil, doğrusal büyür.

Ama bu kazanç, dikkatin kendisini ucuzlatmıyor. Her yeni token hâlâ önündeki **bütün** anahtarlarla karşılaştırılır; dizi uzadıkça tek bir token'ın geriye bakma işi de doğrusal artar ve sohbet boyunca toplanınca yine karesel bir toplam verir. Bu kalem baştan küçüktür. Hesabımıza göre 70 milyar parametreli, 80 katmanlı, 8.192 genişliğinde bir modelde, 5.000 token'lık geçmişe bakmak yeni token'ın öteki işinin yüzde 9'u kadardır; 53.000 token dolayında ona eşitlenir, sonra onu geçer. Önbelleğin sildiği şey **yeniden hesaplama**; taşımaya devam ettiği şey dikkatin kendi maliyeti.

Bir de saklama koşulu var. Önbellek bir turdan diğerine ancak sunucu onu bellekte tutuyorsa işe yarar, ve tutmanın bedeli vardır: sen bir sonraki soruyu düşünürken o yer dolu kalır. Kwon ve arkadaşları sohbet deneylerinde önbelleği turlar arasında bu nedenle saklamamış, yeri başka isteklere bırakmış. Önbellek atıldığında bir sonraki tur bütün geçmişi yeniden işler.

## Aynı çağrının iki bambaşka aşaması

Kalan işin ne kadar süreceği, çağrının hangi aşamasında olduğuna bağlı. Reiner Pope ve arkadaşlarının MLSys 2023'te sunduğu çalışma birbirine hiç benzemeyen iki aşamayı ayırıp adlandırıyor.

**Ön dolum** (prefill): istemin tamamı bir kerede işlenir. Bütün token'lar aynı anda mevcut olduğu için model tek bir ileri geçişte hepsini paralel işler ve önbelleği doldurur. İstemin son konumu, cevabın ilk token'ının olasılıklarını da vermiş olur.

**Adım adım üretim** (decode): cevap token token üretilir ve her adım bir öncekinin çıktısına bağlıdır. Bu, 10\. makaledeki otoregresif döngüdür. Bir not: orada "kod çözme" dediğimiz şey her adımda dağılımdan token seçen kuraldı; burada aynı İngilizce sözcük aşamanın kendisini adlandırıyor.

İki aşama aynı ağırlıklarla aynı çarpmaları yapar; fark, ağırlıkları kaç token için okuduklarındadır. Her token'ın bütün parametrelerden geçtiği N parametreli bir modelde bir token için yapılan iş yaklaşık 2N işlemdir; 8\. makaledeki 6ND kuralının ileri geçişe düşen payı budur. O işi yapabilmek için ağırlıkların tamamının yavaş bellekten hesap çekirdeklerine, yani çarpmaları yapan birimlere taşınması gerekir; 16 bitlik sayılarla bu 2N bayttır.

Ağırlıkların karta bir kez yüklendiğini söylemiştik; buradaki taşıma ondan ayrı ve sürekli tekrarlanıyor. Yüklenen ağırlıklar kartın büyük ama yavaş belleğinde durur. Çekirdeklerin yanındaki hızlı bellek ise çok küçüktür: birazdan hesabını yapacağımız çipte yaklaşık 180 megabayt. 26 gigabaytlık ağırlıklar bunun yaklaşık 150 katı. Bir katmanın ağırlıkları işi bitince yerini sonrakine bırakır ve bir sonraki adımda hepsi baştan çekilir.

Ön dolumda bu taşıma bir kez yapılır ve yüzlerce, binlerce token için kullanılır. Adım adım üretimde ise bir sonraki token'ı işlemek için önce bir öncekinin yazılması gerekir; tek bir istek varken ağırlıkların tamamı her adımda **bir** token'lık iş için yeniden okunur.

![İki aşama yan yana. Solda ön dolum: istemin bütün token'ları tek bir geniş blokta aynı anda işlenir; altında bu aşamayı hesap gücünün sınırladığı ve önbelleğin burada doldurulduğu yazar. Sağda adım adım üretim: birden beşe numaralı kutular oklarla birbirine bağlıdır, her adım bir öncekini bekler; altında bu aşamayı bellek bant genişliğinin sınırladığı ve her adımda önbelleğin okunup büyütüldüğü yazar. En alttaki iki satıra göre ön dolumda ağırlıklar bir kez okunup bütün istem için kullanılır, üretimde ise ağırlıkların tamamı her adımda yeniden okunur.](assets/on-dolum-ve-uretim.svg "Şekil 2 — Aynı model, iki farklı darboğaz")

Şekil 2'deki ayrımı sayıyla görelim. Çalışmanın kullandığı hızlandırıcı, matris çarpımı için yapılmış bir çip olan Google'ın TPU v4'ü. Saniyede 275 trilyon işlem yapabiliyor ve yavaş belleğinden saniyede 1.200 gigabayt okuyabiliyor; bu ikinci sayıya **bellek bant genişliği** denir. Oranları, çipin bir bayt okuduğu sürede kaç işlem yapabileceğini söyler: 275 ÷ 1,2 ≈ **229 işlem**.

Oranı zamana çevirelim; ölçüm değil, bu iki sayıdan kendi hesabımız. 13 milyar parametreli modelin 26 gigabaytlık ağırlıklarını bir kez okumak yaklaşık 22 milisaniye, bir token'ın 26 milyar işlemi 0,1 milisaniye sürer. 2.048 token'lık bir istemde ağırlıklar bir kez okunur, hesap 2.048 kez yapılır: toplam 0,2 saniye kadar. Aynı uzunlukta bir cevabı tek başına yazmak ise 2.048 kez 22 milisaniye, yani 45 saniye ister ve bu sürenin neredeyse tamamı bellek beklemektir. Okumak ile yazmak arasındaki farkın kaynağı bu.

Boş kalan hesabı doldurmanın yolu, bir okumayı birden çok isteğe bölmek. Aynı anda kaç isteğe hizmet verdiğine yığın büyüklüğü diyelim. Ağırlıklar bir kez okunur ve yığındaki her istek için birer token üretilir. Yani okunan her 2 bayt karşılığında 2 × yığın büyüklüğü kadar işlem yapılır: bayt başına tam olarak yığın büyüklüğü kadar.

Tek bir isteğe hizmet verilirken çip kapasitesinin 229'da birini kullanır. Doluluk yığınla orantılı artar; 115 istekte çip yarı yarıya, 229 istekte tümüyle doludur. Ön dolumda aynı okumayı istemin token'ları paylaştığı için çip zaten hesapla meşguldür. Aynı çalışma, 540 milyar parametreli bir modelde 512 isteklik yığınlarla ön dolumda yüzde 76, üretimde yüzde 33 kullanım bildiriyor. Modeli orada 64 çip paylaşıyor ve çiplerin birbirine veri taşıması da zaman alıyor; ön dolumun üstünlüğünü çalışma, bu taşımayı azaltan bir iş bölümüne bağlıyor.

229 hesabının ayrıca bir eksiği var: yalnız ağırlık okumasını sayar. Her istek kendi önbelleğini de getirir ve o da her adımda baştan sona okunur; yığın bu okumayı bölüştürmez. 13 milyarlık modelde 2.048 token'a ulaşmış bir isteğin önbelleğini okumak 1,4 milisaniye, o isteğin hesabı ise 0,1 milisaniyedir. Böyle isteklerle yığın ne kadar büyürse büyüsün doluluk yüzde 7 dolayında takılır. 229 kuralı bu yüzden sohbetler kısayken geçerlidir.

Bir de yer sorunu var. Bu çipin yavaş belleği yaklaşık 34 gigabayt; 26'sını ağırlıklar alınca kalan 8 gigabayta 1,7 gigabaytlık önbelleklerden ancak dördü sığar. Hesap gücü boşta dursa da yer bittiğinde yığın büyütülemez.

Demek ki bellek iki ayrı sınır koyuyor. **Bant genişliği** cevabın ne hızla aktığını, **kapasite** aynı anda kaç sohbete yer olduğunu belirler. Yığını büyütmek aynı okumadan daha çok token çıkarır, ama tek bir cevabı hızlandırmaz ve kapasiteyi doldurur. Adım adım üretimde darboğaz hesap değil, bellek; çıkarım ekonomisi de büyük ölçüde bu iki sınır arasındaki pazarlıktır.

## Önbelleğin ağırlıkları geçtiği yer

Bu gerilimin ne kadar sertleşebileceğini aynı çalışmadan bir sayı gösteriyor. 500 milyardan büyük, her dikkat başının kendi anahtar ve değerini tuttuğu bir modelde, 512'lik bir yığın ve 2.048 token'lık bağlamla anahtar-değer önbelleği **3 terabayt** tutuyor. İstek başına 6 gigabayt eder; toplamı modelin parametrelerinin üç katıdır. Her adımda ağırlıklarla birlikte bu önbelleğin tamamı da okunduğundan taşınan bayt dört katına çıkar. 512 istek, bayt başına 512 yerine 512 ÷ 4 = 128 işlem demektir; bu, çipi dolduran 229'un altındadır.

Formülde bu yükü küçültecek çarpan, anahtar-değer başı sayısıdır. Her sorgu başının kendi anahtar ve değer başı olmak zorunda değil; birden çok sorgu başı aynı anahtar-değer çiftini paylaşabilir. Buna **gruplandırılmış sorgu dikkati** (grouped-query attention, GQA) deniyor. Aralık 2026 itibarıyla en yaygın düzen bu aile: Sebastian Raschka'nın dil modeli mimarilerini sınıflayan listesindeki 147 kaydın yaklaşık yüzde 70'i başları paylaşıyor. Dörtte biri, saklanan anahtar ve değeri ayrıca sıkıştıran başka bir düzen kullanıyor.

Llama 3'ün 70 milyar parametreli sürümünün resmî teknik raporundaki sayılarla hesaplayalım — rapor hakemli bir yayın değil, mimari değerleri oradan alıyoruz. Model 80 katmanlı, genişliği 8.192. 64 sorgu başı var, yani baş boyutu 8.192 ÷ 64 = 128; ama yalnızca **8** anahtar-değer başı bulunuyor. Formülü uygulayalım: 2 × 80 × 8 × 128 × 2 = 327.680 bayt, yani token başına yaklaşık 328 kilobayt. 128.000 token'lık bir sohbette bu, 327.680 × 128.000 ≈ 42 milyar bayt, yani yaklaşık 42 gigabayt eder. Bu sayı raporda yok; girdileri raporun mimari değerleri olan kendi hesabımız.

![Üç çubuklu bir karşılaştırma. Birinci çubuk 70 milyar parametreli bir modelin 16 bitlik ağırlıklarını 140 gigabayt olarak gösterir. İkinci çubuk aynı model için 128.000 token'lık tek bir sohbetin anahtar-değer önbelleğini gruplandırılmış sorgu dikkatiyle yaklaşık 42 gigabayt olarak gösterir. Üçüncü çubuk aynı önbelleğin, her sorgu başının kendi anahtar-değer çiftini tutması hâlinde yaklaşık 336 gigabayta çıkacağını gösterir; bu çubuk ağırlıklar çubuğundan belirgin biçimde uzundur.](assets/onbellegin-bellek-yuku.svg "Şekil 3 — Tek bir uzun sohbetin bellek yükü")

Şekil 3 bu sayıyı ağırlıkların yanına koyuyor. Modelin ağırlıkları 16 bitlik sayılarla 140 gigabayt. 128.000 token'lık **tek** bir sohbetin önbelleği bunun neredeyse üçte biri. Aynı model anahtar-değer başlarını paylaşmasaydı, yani 8 yerine 64 başı olsaydı, formüldeki tek çarpan sekiz katına çıkar ve aynı sohbet yaklaşık 42 × 8 = 336 gigabayt tutardı: ağırlıkların iki katından fazla.

25\. makalede pencereyi esnetmenin eğitim tarafındaki bedelini görmüştük; çalışma anındaki bedeli bu. Kullanıcılar pencereyi gerçekten dolduruyorsa, pencereyi sekiz kat büyütmek aynı donanıma sığan eşzamanlı istek sayısını kabaca sekizde birine indirir.

## Önbelleği küçültmek ve israf etmemek

Anahtar-değer başlarını paylaşma fikri iki uçlu bir eksen. Bir uçta her sorgu başının kendi çifti var; 7\. makalede kurduğumuz çok başlı dikkat böyleydi. Öbür uçta bütün sorgu başları tek bir anahtar-değer çiftini paylaşır (çok sorgulu dikkat, multi-query attention). Bu uç önbelleği baş sayısı kadar, yani onlarca kat küçültür ama kaliteyi düşürür. Paylaşmak hem kapladığı yeri hem her adımda okunan baytı azalttığı için iki sınırı birden gevşetir.

Joshua Ainslie ve arkadaşlarının EMNLP 2023'te sunduğu çalışma takası ölçtü. T5-XXL modelinde, özetleme, çeviri ve soru cevaplama görevlerinin ortalamasında her başa kendi çiftini veren düzen 47,2 puan alıyor. Tek çift 46,6'ya iniyor ve 6,3 kat hızlanıyor. Sekiz çift 47,1'de kalıyor ve yine 5,4 kat hızlanıyor.

Kayıp neden bu kadar küçük? Sorgular ortaklaşmadığı için her baş neyi aradığını kendi belirlemeye devam eder; ortak olan yalnız aradığı malzemedir. Sekiz çiftin tek çiftten iyi olması da bizce darlıkla ilgili: tek çiftte onlarca başın aradığı her şey, token başına aynı kısa anahtara sığmak zorundadır.

Çalışmanın ikinci katkısı, bu düzene geçmek için modeli sıfırdan eğitmenin gerekmemesi. Aynı gruba giren başların anahtar ve değer matrisleri ortalanıyor, sonra model orijinal ön eğitim hesabının **yüzde 5'i** kadar ek eğitimle yeni düzene alışıyor. Llama 3 de 64 sorgu başını 8 anahtar-değer başına bağlayarak bu aradaki noktayı seçiyor.

İkinci kaldıraç, önbelleği küçültmek değil **israf etmemek**. Woosuk Kwon ve arkadaşlarının SOSP 2023'te sunduğu çalışma, o dönemin yer ayırma biçimlerini taklit eden üç sürümü ölçtü. Önbellek için ayrılan alanın yalnızca yüzde 20,4 ile 38,2 arasındaki kısmı gerçekten token durumlarını tutuyordu. Yüzde 20,4, her istek için izin verilen en uzun diziyi ayıran sürümün sayısı. Yüzde 38,2 ise cevabın uzunluğunu önceden bildiği varsayılan, gerçekte kurulamayacak sürümün.

Uzunluk bilindiğinde bile yerin çoğu boşa gidiyorsa sorun yalnız kötü tahmin olamaz. Hesap kütüphaneleri bir vektör dizisinin bellekte tek parça durmasını istediği için, önbelleğin yeri baştan ve bütün olarak ayrılıyordu. Cevap ise o yeri token token doldurur: iş sürerken henüz gelmemiş token'ların yeri boş bekler. İsteklerin parçaları ayrı boylarda olduğu için aralarında yeni bir isteğe yetmeyen boşluklar da kalır; uzunluğu bilen sürümde en büyük kayıp buydu.

Çözüm, işletim sistemlerinin onlarca yıldır kullandığı fikirden geliyor: belleği küçük ve eşit **sayfalar** hâlinde, token geldikçe dağıtmak. Boşalan her sayfa herhangi bir isteğin işini görür, çünkü bir dizinin önbelleği bellekte dağınık durabilir; bir tablo hangi sayfanın nereye ait olduğunu tutar. Yönteme **sayfalı dikkat** (PagedAttention) deniyor. Aynı ölçümde kullanım oranı yüzde 96,3'e çıkıyor. Bir istek aynı sürede yanıtlanırken (gecikme) aynı donanım 2 ile 4 kat fazla isteğe yetişiyor (iş hacmi). Sayfalama yeri kurtarır; her adımda okunan önbellek aynı kalır.

Sayfalı düzenin bir yan kazancı daha var. Sayfalar paylaşılabildiği için, birden çok isteğin ortak bir başlangıcı varsa, örneğin hepsinde aynı sistem istemi duruyorsa, o kısmın anahtar ve değerleri bir kez hesaplanıp bütün isteklerde yeniden kullanılabilir. Sistem istemine yazdığın kurallar her turda yeniden **gönderilir**, ama her turda yeniden **hesaplanmak** zorunda değildir.

> **Kendini yokla:** Sistem isteminin ortasındaki tek bir kelimeyi kullanıcıya göre değiştirirsen ne kaybedersin?

O kelimeden sonrasının paylaşılabilirliğini. Anahtar ve değerler bir token'ın önündeki bütün metne koşullanarak hesaplanır: ilk katmandan sonra her vektör, önündekilerden dikkatle bilgi toplamış hâldedir ve baştaki değişiklik bu yolla sonrakilerin hepsine taşınır. Önek bir noktada ayrıştığında, o noktadan sonrası yeniden hesaplanır. Sabit kısmı başa, değişken kısmı sona koymak bu yüzden bir maliyet kararıdır.

## Bunun kullanıcıya yansıması

**Girdi ve çıktı token'ları aynı şey değil.** Girdi token'ları bir okumayı paylaşır; çıktının her adımı ağırlıkların tamamının yeniden okunmasını ister. Aynı sayıda token için çıktı bu yüzden daha pahalıdır. Kalabalık yığın farkı daraltır ama kapatmaz: yüzde 76'ya karşı yüzde 33.

**İlk kelimenin gelmesi ile akışın hızı ayrı ölçülerdir.** İlk token'ı beklerken ön dolum çalışıyordur ve süresi istemin uzunluğuyla artar. Sonrasındaki parça parça akış bir görsel efekt değildir; her parça bir üretim adımıdır ve hızını bellek bant genişliği belirler. Bağlam uzadıkça her adımda okunacak önbellek de büyüdüğü için akış yavaşlar.

**Uzun sohbet, uzun istemden farklı bir maliyet.** Bir token istemden de sohbetten de gelse önbellekte aynı yeri kaplar; uzun bir belge yapıştırmak belleği o uzunlukta bir sohbet kadar doldurur. Fark tekrardadır. Tek seferlik istem ön dolumunu bir kez öder ve önbelleği çağrı bitince silinebilir. Sohbette ise sunucu her tur arasında seçim yapar: önbelleği atarsa bütün geçmişin ön dolumunu yeniden öder, tutarsa kimse yazmazken bile yeri dolu bırakır.

**Değişmeyen başlangıç daha ucuzdur, bedava değildir.** Sistem isteminin ve sabit örneklerin dizinin başında ve değişmeden durması, o kısmın hesabının yeniden kullanılabilmesini sağlar. 23\. makaledeki yaklaşık 85.000 token'lık, 997 örnekli istem bu yüzden göründüğü kadar korkutucu değil: ön dolum hesabı değişmeyen bir önek olarak bir kez ödenebilir. Ödenmeye devam eden iki kalem kalır: o 85.000 token'ın önbelleği bellekte yer tutar ve üretilen her yeni token dikkat hesabında o önbelleğin tamamını okur.

## Çıkarım ekonomisinin disiplini

**Önce hangi tarafın uzun olduğuna bak.** İstem kısaysa bekleme süresinin de bedelin de ana kaldıracı cevabın uzunluğudur. İstem cevaptan çok uzunsa durum tersine döner: örnekteki çipte tek başına bir üretim adımı, önbellek küçük kaldıkça yaklaşık 229 istem token'ının hesabı kadar sürer. 8.000 token'lık bir istem kabaca 35 adıma denktir. Orada 10 token'lık cevabı kısaltmak az şey kazandırır; istemi kısaltmak ya da değişmeyen kısmını sabitlemek gerekir.

**Uzun bağlamı bellek bütçesi olarak düşün.** İlan edilen pencere yalnız üst sınırdır. Sayfalı bir düzende içine koyduğun token kadar bellek harcarsın: 128.000 token'lık pencerede 5.000 token'lık bir sohbet, Llama 3 örneğinde 42 değil 1,6 gigabayt tutar.

**Ölçerken iki sayıyı ayrı tut.** İlk token'a kadar geçen süre ile saniyedeki token sayısı farklı darboğazları ölçer; birini iyileştiren değişiklik öbürünü iyileştirmeyebilir. İstemi kısaltmak en çok birinciyi düzeltir, ikinciye yalnızca okunacak önbelleği küçülttüğü kadar dokunur. Daha küçük bir model ise, önbellek ağırlıkların yanında küçük kaldıkça, ikisini aynı oranda iyileştirir, çünkü parametre sayısı hem token başına işi hem adım başına okunan ağırlığı belirler.

Bu hesapların 16\. makaledeki ölçme disiplinine eklediği şey şu: bir modelin "hızlı" ya da "ucuz" olması tek başına bir özelliği değildir; hangi yığın büyüklüğünde, hangi bağlam uzunluğunda ve hangi donanımda ölçüldüğüne bağlıdır. Aynı model, tek kullanıcıya hizmet verirken çipin hesap gücünün küçük bir kısmını kullanır ve token başına pahalıdır; kalabalık bir yığında aynı çip verimli çalışır ve token başına maliyet düşer. Bir sağlayıcının fiyatı bu tercihlerin toplamıdır, modelin bir sabiti değil.

### Sırada ne var

Cevabın her adımında iki yük taşınıyor: ağırlıklar ve önbellek. Başları paylaşmak ve sayfalamak ikincisini hafifletti; ağırlıklara hiç dokunmadık. Aynı ağırlıkları daha az baytla taşımak mümkün mü, ve mümkünse model bunun karşılığında ne kaybeder? 19\. makalede adı geçen kuantizasyon bu soruyla uğraşıyor.

## Kaynakça

- Kwon, W., Li, Z., Zhuang, S., Sheng, Y., Zheng, L., Yu, C. H., Gonzalez, J. E., Zhang, H. & Stoica, I. (2023). *Efficient Memory Management for Large Language Model Serving with PagedAttention*. SOSP 2023. [Bağlantı](https://dl.acm.org/doi/10.1145/3600006.3613165)
- Pope, R., Douglas, S., Chowdhery, A., Devlin, J., Bradbury, J., Levskaya, A., Heek, J., Xiao, K., Agrawal, S. & Dean, J. (2023). *Efficiently Scaling Transformer Inference*. MLSys 2023. [Bağlantı](https://proceedings.mlsys.org/paper_files/paper/2023/hash/c4be71ab8d24cdfb45e3d06dbfca2780-Abstract-mlsys2023.html)
- Jouppi, N. P., Kurian, G., Li, S. ve diğerleri (2023). *TPU v4: An Optically Reconfigurable Supercomputer for Machine Learning with Hardware Support for Embeddings*. ISCA 2023; çipin bellek boyutları Tablo 4 (arXiv:2304.01433). [Bağlantı](https://arxiv.org/abs/2304.01433)
- Raschka, S. (2026). *LLM Architecture Gallery: Attention Mechanism Distribution*. Kişisel derleme, 23 Aralık 2026 sürümü. [Bağlantı](https://sebastianraschka.com/llm-architecture-gallery/attention-mechanism-distribution/)
- Meta (2024). *The Llama 3 Herd of Models*. Teknik rapor, hakemli olmayan ön çalışma (arXiv:2407.21783). [Bağlantı](https://arxiv.org/abs/2407.21783)
- Ainslie, J., Lee-Thorp, J., de Jong, M., Zemlyanskiy, Y., Lebrón, F. & Sanghai, S. (2023). *GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints*. EMNLP 2023, s. 4895–4901. [Bağlantı](https://aclanthology.org/2023.emnlp-main.298/)
