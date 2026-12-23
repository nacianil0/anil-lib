---
article_id: article_ad607086-8637-40fd-a240-bd9d5c23aba1
title: "Sonraki Kelimeyi Tahmin Etmek: Dil Modelinin Doğuşu"
slug: sonraki-kelimeyi-tahmin-etmek-dil-modelinin-dogusu
category: foundations
level: beginner
reading_order: 5
summary: "Yalnız son kelimeye bakan bir model \"hava çok\" ile \"çorba çok\" arasındaki farkı göremez. Yazı bu örnekten yola çıkarak bir dil modelinin tam olarak neyi tahmin ettiğini, sinir ağının saymaya ne kattığını ve tahminlerin nasıl ölçüldüğünü anlatır."
tags:
  - dil-modeli
  - n-gram
  - perplexity
  - sonraki-token
  - shannon
content_hash: sha256:0f73f399e9635d18d5bbd476b61928630c40aa858937c7ba2a7b97fff2f08ecf
classification_version: 1
classification_batch: 0
revised_at: "2026-12-23"
revision_note: "Dört düzeltme: n-gram cümlenin tamamını değil, son birkaç kelimeyi arar; perplexity kararsızlığı ölçmez; GPT-3'ü bigram'dan yalnız ölçek ayırmaz; Bengio'nun ağı perplexity'yi %24 değil, %19 düşürdü."
---
## Harf tahmin oyunundan dev modellere

Bir kelimenin ilk üç harfini görüyorsun: K, E, D. Dördüncüyü tahmin et. Büyük olasılıkla aklına *kedi* geldi ve İ dedin. Yanlış çıktı diyelim. İkinci hakkında E dersin ve tutar, çünkü kelime *keder*. İki tahmin arasında, İ'nin tutmadığından başka bir şey öğrenmedin. Kafanda baştan beri bir sıralama vardı: en önde İ, arkasından E, çok daha geride öteki harfler.

Claude Shannon 1951'de İngilizcenin ne kadar öngörülebilir olduğunu bu oyunla ölçtü. Şekil 1'deki gibi, oyuncu metnin o ana kadarki kısmını görüyor, sıradaki harfi bulana kadar tahmin ediyor, kaçıncı tahminde bulduğu yazılıyordu. Shannon'ın örnek verdiği parçada boşluklarla birlikte 102 simge var ve oyuncu bunların 79'unu ilk tahminde bulmuş. En çok kelime başlarında takılmış. Orada cümle birçok yöne gidebilir; kelimenin başı görününce seçenekler hızla azalır.

![Shannon'ın tahmin oyunu. Görünen kısım üç kutuda K, E ve D; dördüncü kutuda soru işareti var. Sağda iki tahmin: birincisi İ, yanlış (kedi); ikincisi E, doğru (keder). Bu harf için yazılan sayı 2. Altta, Shannon'ın 1951'deki örneğinde 102 simgenin 79'unun ilk tahminde bulunduğu yazıyor.](assets/shannon-oyunu.svg "Şekil 1 — Shannon'ın harf tahmin oyunu")

Shannon belirsizliği **bit** ile ölçtü. Bir bit, eşit olasılıklı iki seçeneği ayıran tek bir evet–hayır sorusudur. Her soru seçenekleri yarıya indirir, bu yüzden 16 seçenek 4 soruyla, 32 seçenek 5 soruyla biter. İngilizcenin 26 harfi ile boşluk eşit olasılıklı olsaydı her simge bu ikisinin arasında, yaklaşık 4,75 bitlik bir belirsizlik taşırdı. Oyuncu önceki 100 harfi gördüğünde ise bu, 1 bit dolayına iniyordu. Shannon bunu oyunun kaydından, doğru harfin kaç kez birinci, kaç kez ikinci ya da daha sonraki tahminde bulunduğundan hesapladı. Harf çoğu kez ilk tahminde geliyorsa geriye az belirsizlik kalmıştır. Aradaki fark, yani 4,75'in yaklaşık dörtte üçü, dilin kendi düzeninden gelir; Shannon ona fazlalık (redundancy) dedi. 1 biti bir doğa sabiti gibi okuma. Shannon'ın yöntemi tek bir değer yerine iki sınır veriyordu: altta 0,6, üstte 1,3 bit. İkisi de yalnız yüz örnekten hesaplanmıştı, başka yüz örnekle sınırlar da kayardı.

Dil modelleri aynı oyunu token'larla, yani 4\. makaledeki kelime ve kelime parçalarıyla oynar. Bir fark daha var. Sen her seferinde tek bir harf söyledin; model ise sıralamanın tamamını baştan ortaya koyar ve her adaya bir pay biçer.

## Dil modeli tam olarak nedir?

**Dil modeli (language model)**, verilen bir bağlamdan sonra gelebilecek her olası token'a bir olasılık veren modeldir. Bağlam, o ana kadar yazılmış metindir. Jurafsky ve Martin'in ders kitabı *Speech and Language Processing* de tanımı böyle yapar. Bu göreve **sonraki token tahmini (next-token prediction)** denir.

Modele "Bugün hava çok ___" yazdığında model tek bir kelime söylemez; sözlüğündeki *her* token için bir sayı üretir. Şekil 2'de "güzel" 0,31 alıyor, "sıcak" ve "soğuk" onu izliyor, "yağmurlu" daha geriden geliyor. "Mikroskop"un payı da sıfır değil, ama çok küçük: 0,001. Bu sayıları örnek olsun diye biz seçtik. Gerçek bir sözlükte on binlerce aday daha vardır; şekildeki son çubuk, onların hepsine birden düşen 0,199'dur.

!["Bugün hava çok" bağlamı için temsilî olasılıklar, yatay çubuklarla: güzel 0,31; sıcak 0,22; soğuk 0,18; yağmurlu 0,09; mikroskop 0,001. Kesikli çizgili son çubuk, on binlerce öteki token'ın birlikte aldığı 0,199'u gösteriyor. Altı payın toplamı 1.](assets/sonraki-token-dagilimi.svg "Şekil 2 — Sonraki token üzerinde olasılık dağılımı")

Çıktı bir cevap değil, bir *dağılımdır*. Payların toplamı her zaman 1'dir; bu yüzden bir adayın payı ancak ötekilerden alınarak büyür. Model her adaya birden "çok olası" diyemez.

Modelin ürettiği metin, bu dağılımdan yapılan bir çekiliştir. Bir token çekilir ve metnin sonuna eklenir. "Güzel" çekildiyse yeni bağlam "Bugün hava çok güzel" olur ve bütün paylar bu bağlama göre baştan hesaplanır. Paragraf yazan bir model bunu her token'da yineler. Çekilişin nasıl yapıldığı (10\. makalenin konusu) çıktının karakterini kökten değiştirir.

Aynı paylar bir cümlenin bütününe de olasılık verir. "Bugün hava çok güzel" dört adımda yazılır. Cümlenin olasılığı, her adımda gerçekten yazılan token'a düşen payların çarpımıdır:

P(bugün) × P(hava | bugün) × P(çok | bugün hava) × P(güzel | bugün hava çok)

Dikey çizgiyi "verildiğinde" diye oku: P(hava | bugün), "bugün" yazılmışken sıradakinin "hava" olma olasılığıdır. Neden çarpıyoruz? Cümlelerin %30'u "bugün" diye başlasın, onların da beşte biri "hava" diye sürsün. "Bugün hava" diye başlayanlar %30'un beşte biri, yani %6'dır: 0,30 × 0,20 = 0,06. Her adım, kalanın bir bölümünü alır. Bu eşitliğe olasılığın **zincir kuralı (chain rule)** denir; 3\. makalede türevleri zincirleyen kuralla yalnız adı ortaktır. Kural bir yaklaştırma değildir, her dizi için tam olarak geçerlidir. Bu yüzden bir cümleye olasılık vermekle sıradaki token'ı tahmin etmek aynı işin iki yüzüdür.

Eğitim de bu paylar üzerinden yürür. Gerçek bir metnin bir yerinde durur, modele oraya kadarki kısmı verir ve metinde gerçekten gelen token'a ne kadar olasılık verdiğine bakarsın. Olasılık düşükse kayıp yüksektir. Gradyan inişi parametreleri, o bağlamda o token'a bir dahaki sefere daha çok olasılık verecek yönde iter; toplam 1 kaldığı için öteki adaylara kalan pay azalır. 2\. makaledeki kayıp, tahminle gerçek arasındaki farkın karesiydi. Buradaki, gerçekten gelen token'ın payı küçüldükçe büyüyen bir cezadır.

Bu hedef etiketli veri gerektirmez. Yeryüzündeki her düzgün metin kendi kendinin cevap anahtarıdır: her kelime, kendinden öncekiler için "doğru cevap" görevi görür. "Bugün hava çok güzel" tek başına üç soruyu cevabıyla birlikte verir. "Bugün"den sonra "hava", "bugün hava"dan sonra "çok", "bugün hava çok"tan sonra "güzel" gelmiştir.

## İlk yaklaşım: saymak

Bir token'ın payını bulmanın en yalın yolu, geçmişte o bağlamdan sonra ne geldiğini saymaktır. Rus matematikçi Andrey Markov bunu 1913'te Puşkin'in *Yevgeni Onegin*'inde harflerle yaptı. Eserin ilk 20.000 harfini sesli ve sessiz diye ayırıp kâğıt kalemle saydı. Harflerin 8.638'i, yani %43'ü sesliydi. Harfler birbirinden bağımsız olsaydı, bir seslinin ardından gelen harf de %43 olasılıkla sesli çıkardı. Oysa bu 8.638 seslinin yalnız 1.104'ünü, yani %13'ünü yeni bir sesli izliyordu (sayımları Brian Hayes aktarıyor, yüzdeler bizim hesabımız). Bir önceki harfi bilmek, sıradakinin tahminini değiştiriyordu. Her adımı bir öncekine bağlı böyle dizilere bugün Markov zinciri deniyor.

Aynı sayımı kelimelerle yapınca bir **n-gram** modeli kurmuş olursun. N-gram, sıradaki token'ın olasılığını bütün geçmişe değil son n−1 token'a bakarak kestirir; n, tahmin edilenle birlikte bakılan dizinin boyudur. Sayımları derlem (corpus) denen büyük bir metin yığınından alır. n = 2 ise adı bigram'dır ve yalnızca bir önceki token'a bakar. Zincir kuralı kesindi; asıl yaklaştırma, geçmişi son birkaç token'a *budamaktır*.

Elle bir bigram modeli kuralım. Derlemimiz şu beş cümle olsun, her kelimeyi de bir token sayalım:

1. bugün hava çok güzel
2. bugün hava çok sıcak
3. hava çok güzel
4. çorba çok sıcak
5. bugün deniz çok güzel

Hangi token'dan sonra hangisi kaç kez gelmiş?

| Önceki token | Sıradaki | Sayım | Olasılık |
|---|---|---|---|
| bugün | hava | 2 | 2/3 ≈ 0,67 |
| bugün | deniz | 1 | 1/3 ≈ 0,33 |
| hava | çok | 3 | 3/3 = 1,00 |
| çorba | çok | 1 | 1/1 = 1,00 |
| deniz | çok | 1 | 1/1 = 1,00 |
| çok | güzel | 3 | 3/5 = 0,60 |
| çok | sıcak | 2 | 2/5 = 0,40 |

"Bugün" diye başlayan bir cümlenin "bugün hava çok güzel" diye sürme olasılığı, tablodaki üç satırın çarpımıdır: 2/3 × 1 × 3/5 = 0,40. Gerçek n-gram'lar cümlenin başını ve sonunu da birer token sayar; böylece ilk kelimenin de, cümlenin nerede bittiğinin de bir olasılığı olur.

Model "çok"tan sonra neden hep daha sık gelen "güzel"i seçmiyor da payı 0,60'a 0,40 bölüyor? Derlemde "çok"un ardından üç kez "güzel", iki kez "sıcak" geldi. "Güzel"in payına p dersek modelin bu beş olaya birden verdiği olasılık p³ × (1 − p)² olur. p = 0,5 için 0,031, p = 0,6 için 0,035, p = 0,9 için 0,007 çıkar; p = 1 ise iki "sıcak" yüzünden sıfırdır. En yüksek değer tam sayımdaki oranda, 0,6'da çıkar. Eğitimdeki kayıp da bu çarpımı izler: çarpım büyüdükçe kayıp küçülür. İyi eğitilmiş bir model bu yüzden payını metindeki sıklıklara göre bölüştürür. Kayıp bunun yerine payların toplamını izleseydi sonuç değişirdi. 3p + 2(1 − p), yani 2 + p, p büyüdükçe arttığı için model bütün payı "güzel"e verirdi.

Bigram'ın nasıl yazdığını görmek için bilgisayar gerekmez. Shannon 1948'de bir kitabı rastgele açıyor, bir kelime seçiyor, kitabı başka bir yerinden açıp o kelimeye rastlayana kadar okuyor ve ardından gelen kelimeyi not ediyordu; sonra aynı şeyi yeni kelimeyle yineliyordu. Kitap, onun sayım tablosuydu. Çıkan metin "THE HEAD AND IN FRONTAL ATTACK ON AN ENGLISH WRITER" diye başlar. Yan yana duran her iki kelime İngilizcede doğaldır. Bütünü bir şey anlatmaz, çünkü her kelime seçilirken yalnız bir öncekine bakılmıştır.

N-gram'lar 1970'lerde konuşma tanımada işe koşuldu. IBM'deki ve Carnegie Mellon'daki ekipler, mikrofondan gelen belirsiz sesin hangi kelimeler olduğuna karar verirken "bu dizi ne kadar olası?" sorusunu sayımlarla cevapladı. "Dil modeli" adını ve birazdan tanışacağın perplexity ölçüsünü bu alana IBM ekibi getirdi.

Şimdi bigram'ımıza "çorba çok ___" diye sor. "Hava çok ___" için verdiği cevabın aynısını verir: %60 "güzel", %40 "sıcak". Yalnızca "çok"u görür, çorbadan haberi yoktur. Akla gelen ilk çare, bir kelime daha geriye bakmaktır.

## Seyreklik duvarı: saymanın bittiği yer

Son iki kelimeye bakan modele trigram denir. Beş cümlemizde çorbayı kurtarır: "çorba çok"tan sonra bir kez "sıcak" gelmişti, model artık yalnız onu bekler. Ama bu kararı tek bir örneğe dayandırıyor. "Deniz çok" da bir kez geçmiş, ardından "güzel" gelmişti. Aynı model bu yüzden "deniz çok sıcak" cümlesine sıfır olasılık verir. Oysa "hiç görmedim" ile "imkânsız" aynı şey değildir. Zarar tek kelimede de kalmaz: cümlenin olasılığı bir çarpım olduğu için, içindeki tek bir sıfır bütün cümleyi sıfırlar.

Daha çok metin toplamak bu boşluğu kapatır gibi görünür. Kapatmadığını görmek için sayımları bir tabloya yaz: her satır bir geçmiş, her sütun sıradaki kelime. Yedi kelimelik sözlüğümüzde bigram'ın tablosu 7 × 7 = 49 hücredir. Geçmişe eklenen her kelime satırları yediye katlar ve hücreler 343'e, sonra 2.401'e çıkar. Aynı beş cümlenin doldurduğu hücreler ise 7'den 6'ya, oradan 3'e iner. Tablonun böyle boş kalmasına seyreklik (sparsity) denir. Şekil 3 satırları yedişer yedişer bloklara ayırıyor. Blok içindeki satır geçmişin son kelimesidir; ondan önceki kelimeler değişince başka bir bloğa geçersin. "Hava çok sıcak"ın sayısını "hava" bloğunun "çok" satırında, "sıcak" sütununda bulursun.

![Aynı beş cümleden çıkarılmış üç sayım tablosu; hücreler aynı boyda. Blok içinde satır geçmişin son kelimesi, sütun sıradaki kelime; son kelimeden öncekiler değiştikçe blok değişiyor. 1 kelimelik geçmiş tek blok: 49 hücre, 7'si dolu; "çok sıcak" 2. 2 kelimelik geçmiş alt alta yedi blok: 343 hücre, 6'sı dolu; "hava çok sıcak" 1, "çorba çok sıcak" 1, "deniz çok sıcak" 0. 3 kelimelik geçmiş kırk dokuz blok: 2.401 hücre, 3'ü dolu. Altta, 100.000 kelimelik sözlükte her adımın tabloyu 100.000 kat büyüteceği yazıyor.](assets/seyreklik-duvari.svg "Şekil 3 — Geçmiş uzadıkça tablo büyür, dolu hücre azalır")

Gerçek bir sözlükte her adım tabloyu yedi yerine yüz bin kat büyütür. 100.000 kelimeden 10¹⁰ ikili, 10¹⁵ üçlü kurulabilir. 5 trilyon token'lık dev bir derlemde ikili başına ortalama 500 örnek düşer, üçlü başına 0,005; en iyi durumda bile iki yüz üçlüden ancak biri, o da bir kez görülmüş olur. Bengio ve arkadaşlarının 2003'te verdiği örnekte dizi on kelimedir ve olası dizilerin sayısı 100.000¹⁰ = 10⁵⁰'yi bulur. Dizideki her kelime yeni bir boyuttur. Boyut arttıkça uzay o kadar hızlı büyür ki eldeki veri onu dolduramaz; buna **boyutluluk laneti (curse of dimensionality)** denir.

Boş hücrelerin çoğu "çorba deniz bugün" gibi anlamsız dizilerdir ve kimse onları aramaz. Sorun, sıradan dizilerin de boşluğa düşmesidir. Bunu bu yazının kendisinde ölçtük. Okuduğun metindeki kelime ikililerinin yaklaşık beşte ikisi, serinin öteki 117 yazısında (toplam 350 bin kelime kadar) en az bir kez geçiyor. Üçlülerde bu oran onda bire, dörtlülerde %3'e iniyor. Aynı konuları anlatan 117 yazı bile, buradaki dört kelimelik dizilerin %97'sini hiç içermiyor.

Derlem büyüyünce duvar yıkılmıyor, biraz öteye gidiyor. Liu ve arkadaşları 2024'te, Infini-gram adını verdikleri çalışmada, 360 milyar token'lık bir derlem kullandı. Her adımda metnin sonundan geriye doğru, derlemde aynısı bulunan en uzun parçaya baktılar. Bizimkinden yaklaşık bir milyon kat büyük bu derlemde bile parça, adımların yarısında 6 token'ı geçmiyordu. Model, adımların %47'sinde gerçekten gelen token'a yarıdan çok pay verdi; parça 15 token ya da daha uzun olduğunda bu oran %75'i aştı. Dizinin aynısı bulunabildiğinde saymak çok iyi çalışır.

N-gram sistemleri bulunamayan diziler için iki yama kullanır. İlki **yumuşatma (smoothing)**, görülmüş devamların payından biraz kesip görülmemişlere dağıtmaktır. En basit biçimi her sayıma 1 ekler. "Deniz çok"tan sonra "güzel"in payı o zaman 1'den 2/8'e iner, sözlükteki öteki altı kelimenin her birine 1/8 düşer. Sıfır kalktı, ama "deniz çok sıcak" ile "deniz çok bugün" eşit derecede olası oldu. İkinci yama, uzun dizi bulunamayınca kısa geçmişe dönmektir; o zaman model yine yalnız "çok"u görür. Gerçek sistemler payı çok daha ustaca dağıtır, yine de ellerindeki kanıt hangi dizinin kaç kez geçtiğidir.

Geriye iki ayrı sorun kalıyor. Kısa geçmiş çorbayı görmüyor. Uzun geçmiş ise benzer dizilerden bir şey öğrenemiyor, çünkü tabloda her satır yalnız kendi sayımını bilir. 2003'te ikincisine bir çözüm geldi.

## Bengio'nun köprüsü: saymak yerine öğrenmek

Derlemde "kedi minderde uyuyor" geçsin, "köpek minderde uyuyor" hiç geçmesin. Sayım tablosunda bunlar birbirinden habersiz iki satırdır. Sen ise ikincisini ilk duyuşta olağan bulursun, çünkü kediyle köpeğin benzer yerlerde geçtiğini başka cümlelerden biliyorsun. Yoshua Bengio, Réjean Ducharme, Pascal Vincent ve Christian Jauvin'in 2003'teki modeli bu bilgiyi metinden kendisi çıkarıyordu.

Modelde her kelimenin öğrenilen bir vektörü, yani 4\. makaledeki **embedding**'i var. Son birkaç kelimenin vektörleri yan yana konup bir sinir ağına giriyor, ağ da sözlükteki her kelimeye bir pay veriyor. Vektörlerle ağ **aynı anda, aynı kayıpla** eğitiliyor.

Kediden öğrenilen köpeğe iki adımda geçiyor. Önce iki vektör aynı bölgeye yerleşiyor. Başta bütün vektörlerde küçük, rastgele sayılar vardır; kelimeler birbirine yakın durur, hangisinin hangisine daha yakın olduğu bir şey anlatmaz. Eğitim, kötü bir tahminden sonra ağın ağırlıklarıyla birlikte girdideki kelimenin vektörünü de düzeltir. Kedi de köpek de koltukta uyuyor, bahçede koşuyorsa düzeltmeler ikisini de bu devamların yüksek pay aldığı yere taşır. Yolda giden, garajda duran araba ise başka bir yere gider. Sonra yakın girdiler yakın cevaplar alıyor. Girdideki sayılar azıcık değişince ağın çıktısı da azıcık değişir. Bu yüzden "kedi"den sonra "minderde"nin payını artıran bir düzeltme, "köpek"ten sonraki payını da artırır. Tabloda bir hücreye eklenen 1 ise komşu hücreye hiçbir şey katmaz.

Beş cümlemizde sıfır alan "deniz çok sıcak" da bu yoldan kurtulur. Ağ son iki kelimeye birden bakar; hava ile deniz başka cümlelerde benzer yerlerde geçiyorsa, "hava çok"tan sonra öğrendiğini "deniz çok"a da taşır.

Bunu küçük bir ağda denedik. On üç kısa cümle yazdık ve her kelimeye yalnız iki sayılık bir vektör verdik. "Minderde" bu cümlelerde tek bir kez, "kedi"den sonra geçiyor. Köpek kediyle koltuğu, bahçeyi ve su içmeyi paylaşıyor, araba hiçbirini paylaşmıyor. Sayım, köpek için de araba için de "minderde"ye sıfır verir. Şekil 4'teki ağ ise "köpek"ten sonra 0,08, "araba"dan sonra 0,005 verdi; köpeğin cümlelerde gerçekten gördüğü "koltukta" 0,25 almıştı. Bu ağda eğitimden önce araba kediye köpekten daha yakındı; eğitim bitince kediye uzaklığı köpeğinkinin beş katıydı. Ağı otuz ayrı rastgele başlangıçtan eğittik. Köpek her seferinde kediye arabadan yakın durdu, payı da arabanınkinden büyük çıktı.

![Kelimelerin iki sayılık vektörleri bir düzlemde. Sağda, "minderde"nin payının yüksek olduğu renkli bölgede kedi (ağ 0,12, sayım 0,20) ile köpek (ağ 0,08, sayım 0) birbirine yakın duruyor. Solda, renksiz bölgede araba (ağ 0,005, sayım 0) ve otobüs (ağ 0,006, sayım 0) var. Derlemde hiç geçmeyen tavşan ikisinin arasında, rastgele bir yerde. Üç eğri, payın 0,03, 0,06 ve 0,09 olduğu yerleri gösteriyor.](assets/kopek-kedinin-yaninda.svg "Şekil 4 — Köpek, kediden öğrenilenden pay alır")

Şekildeki tavşan bu taşımanın sınırını gösteriyor. Kelime sözlükte var, ama on üç cümlenin hiçbirinde geçmiyor. Ağa hiç girmediği için vektörü hiç düzeltilmedi ve başladığı rastgele yerde kaldı. Ondan sonra "minderde"ye düşen pay da otuz başlangıçta 0,002 ile 0,17 arasında değişti. Ağın genelleyebildiği, tanıdığı kelimelerden kurulmuş yeni dizilerdir. Eğitimi uzatmak da her zaman işe yaramaz. Sekiz kat uzun eğitilen ağ derlemi ezberlemeye başladı; köpeğin otuz başlangıçtaki ortanca payı 0,11'den 0,01'e indi.

Yöntem tablonun büyüklük sorununu da çözer. Tablo her dizi için ayrı bir hücre ister, ağ ise bütün diziler için aynı ağırlıkları kullanır. Bengio ve arkadaşlarının formülüne 100.000 kelimelik bir sözlük, 60 sayılık vektörler ve 100 gizli nöron koyunca on kelimelik diziler için yaklaşık 70 milyon, yirmi kelimelikler için 130 milyon parametre çıkıyor (kendi hesabımız). Tabloda aynı adım 10⁵⁰ hücreyi 10¹⁰⁰'e çıkarır.

Kelimelere vektör vermek ya da kelimeleri kümelemek daha önce denenmişti, yazarlar da öncüllerini sayar. Asıl yenilik, vektörleri sıradaki kelimeyi tahmin eden ağla birlikte ve büyük bir derlemde öğrenmekti. Bunun bedeli ağır bir hesaptı. 14 milyon kelimelik bir haber ajansı derleminde eğitim 40 işlemciyle üç hafta sürdü.

Öteki sorun, kısa geçmiş, yerinde duruyordu. Bu ağ da yalnız son birkaç kelimeyi görüyordu. Mikolov ve arkadaşlarının 2010'daki **yinelemeli (recurrent)** dil modeli bu pencereyi kaldırdı. Metni sırayla okur, o ana kadar okuduklarının özetini bir vektörde tutar, her yeni kelimeyle özeti günceller ve bir sonraki adıma devreder. İlke olarak geçmişin tamamı o özete ulaşabilir; uygulamada çok geride kalanı taşımayı öğrenmek zordur, bunu yazarlar da not eder. Geniş bir pencerenin her yerine tek adımda bakabilen yapının adı Transformer; o 7\. makalenin konusu.

## Şaşkınlığı ölçmek: perplexity

Sayan modelle öğrenen modelden hangisi daha iyi tahmin ediyor? İkisine de eğitimde görmedikleri aynı metni verir, her adımda gerçekten gelen token'a ne kadar olasılık verdiklerine bakarsın. Bu payların çarpımı metnin olasılığıdır, ama metin uzadıkça küçüldüğü için tek başına okunmaz. Adım başına düşen payı bulmak gerekir.

Küçük bir örnek kuralım. Sözlükte dört kelime var ve model her adımda onlara 0,5, 0,25, 0,125 ve 0,125 veriyor. Sekiz token'lık bir metinde birinci kelime dört kez, ikincisi iki kez, öteki ikisi birer kez geçsin. Gerçekten gelen token'lara düşen payların çarpımı 0,5⁴ × 0,25² × 0,125² ≈ 0,00006 eder. Bunun sekizinci kökü 0,297'dir: her adımda 0,297 veren bir model de metne aynı olasılığı verirdi. Çarpılan sayıların bu yolla bulunan ortalamasına geometrik ortalama denir. Tersi, 1 ÷ 0,297 ≈ 3,4, modelin **perplexity**'sidir. Yani perplexity, modelin gerçekleşen token'lara verdiği olasılıkların geometrik ortalamasının tersidir. Bir şaşkınlık ölçüsüdür ve düşük olan iyidir.

Sayı, bir yol ayrımı sayısı gibi okunur. Aynı sözlükte her kelimeye hep 0,25 veren modelin perplexity'si 1 ÷ 0,25 = 4'tür; dört yollu bir kavşakta, yollar hakkında hiçbir şey bilmeden durur. Perplexity'si 20 olan model de gerçek metin karşısında, her adımda 20 eşit olasılıklı yol arasında kalmış kadar şaşırır. Bu bir ortalamadır. Metinde her kavşakta tam 20 yol yoktur; kimi yerde devam neredeyse bellidir, kimi yerde yüzlerce kelime uyar. Ortalama azınlığı gizler: nadir ama önemli yerlerdeki büyük hatalar bu tek sayıda kaybolabilir.

Perplexity'yi modelin kararsızlığı sanma. Dört kelimeden birine 0,97, öteki üçüne 0,01'er veren model kendinden çok emindir. Metinde hep o üçünden biri geliyorsa perplexity'si 100 olur, payları eşit bölen modelinki ise 4'te kalır. İlk örnekteki model 3,4'ü, metin gerçekten o oranlarla aktığı için aldı. Dört kelimenin eşit sıklıkta geldiği bir metinde aynı paylar 4,76 eder. Perplexity yalnız bir yolla düşer: gerçekten gelen token'lara daha yüksek olasılık vererek. Sonraki token kaybı da aynı şeyi ölçer. Perplexity onun okunur biçimidir; aradaki formülü 94\. makalede kuracağız.

Geçmişe bakmanın ne kazandırdığı bu ölçüyle görülür. Jurafsky ve Martin, 38 milyon kelimelik *Wall Street Journal* metniyle eğitilmiş üç modeli, aynı gazeteden eğitime katılmamış 1,5 milyon kelime üzerinde karşılaştırır. İlki olan unigram bağlama hiç bakmaz, yalnız her kelimenin genel sıklığını bilir:

| Model | Baktığı bağlam | Perplexity |
|---|---|---|
| Unigram | hiç | 962 |
| Bigram | 1 token | 170 |
| Trigram | 2 token | 109 |

Tek bir kelimelik geçmiş 962'yi 170'e indiriyor, ikincisi 109'a. Gerçekten gelen kelimenin tipik payı binde birden binde dokuza çıkmış. Buradan trigram'ın bu metni daha iyi tahmin ettiğini söyleyebilirsin; her işte daha iyi olduğunu söyleyemezsin. Perplexity içsel bir ölçüdür, yalnız tahminin kendisine bakar. Düşmesi, çeviri ya da soru cevaplama gibi dış görevlerde iyileşme *garanti etmez*. Test metninde çeviri az yer tutuyorsa oradaki zayıflık ortalamada kaybolur, hiç yoksa sayıya hiç yansımaz.

İki modelin perplexity'si ancak üç koşulda karşılaştırılabilir. Test metni aynı olmalıdır, çünkü sayı metnin ne kadar öngörülebilir olduğuna da bağlıdır. Modeller o metni eğitimde görmemiş olmalıdır, yoksa sayı yapay olarak düşer. İkisi de aynı sözlüğü, bugünkü karşılığıyla aynı tokenizer'ı, yani metni token'lara bölen aynı aracı kullanmalıdır. Son koşulun nedeni köktedir. İki model bir cümleye aynı olasılığı versin, biri onu 10, öteki 20 parçaya bölsün. Birincinin perplexity'si 25 ise ikincininki 5 çıkar, çünkü aynı sayının bir durumda onuncu, öbüründe yirminci kökü alınır. Ölçmenin bu tuzaklarını 16\. makalede ele alacağız.

Sonuçlar da bu kuralla okunur. Bengio'nun ağı Brown adlı İngilizce derlemde, trigramla karıştırıldığında 252 aldı; en iyi n-gram 312'deydi. Düşüş %19'dur; makale aynı farkı 252'ye oranladığı için %24 yazar. Mikolov'un tek yinelemeli ağı başka bir derlemde n-gram'ın 221'ini 171'e indirdi; bir bölümü test sırasında da öğrenmeyi sürdüren birkaç ağın karışımı 112'ye kadar indi. 2020'de GPT-3, Penn Treebank denen klasik test metninde, o metinle hiç eğitilmeden 20,5 aldı; aynı koşuldaki önceki en iyi sonuç 35,8'di. Her sonuç kendi rakibinin yanında anlamlıdır. 252, 112 ve 20,5 ayrı metinlerde, ayrı sözlüklerle ölçüldüğü için tek bir sıraya dizilemez.

## Bu kadar basit bir hedef, bunca şeyi nasıl yapıyor?

Şu üç satırı tamamla:

- Türkiye'nin başkenti ___
- 17 + 25 = ___
- Kedi uyuyor. İngilizcesi: The cat is ___

Üçü de yalnız sıradakini soruyor. Yine de birincisi bilgi, ikincisi hesap, üçüncüsü çeviri ister. İnsanların yazdığı metinler böyle yerlerle doludur. Sıradaki token'a iyi olasılık vermeye çalışan bir model, bu işleri yapabildiği ölçüde daha az kayıp öder. Bu bir akıl yürütmedir, kanıt değil. GPT-2'nin yazarları da 2019'da, yeterli kapasitesi olan bir modelin metinlerde geçen görevleri sırf metni daha iyi tahmin etmek için öğrenmeye başlayacağını bir varsayım olarak yazdı. Eğitim metinlerinde kendiliğinden geçen İngilizce–Fransızca çeviri örneklerini de gösterdiler.

Hedef tek başına yetmez. Bigram da aynı hedefle kurulur, ama "17 + 25 =" satırında yalnız "=" işaretini görür; dünyanın bütün metnini versen de 17'den haberi olmaz. Tom Brown ve arkadaşlarının 2020'de yayımladığı GPT-3'ün eğitim hedefi bigram'ınkiyle *aynıdır*: sonraki token tahmini. Farklı olan, bu hedefin peşindeki makinedir. GPT-3 2.048 token'lık bir bağlamı birlikte görür, yani 17'yi de 25'i de. Kelimeleri öğrenilmiş vektörlerle temsil ettiği için bir örnekten öğrendiğini benzerine taşıyabilir. 175 milyar parametresi de 300 milyar token'la eğitilmiştir.

Böyle bir modele yeni bir işi, metnin içine birkaç örnek yazarak gösterebilirsin. İki üç toplamayı cevabıyla yazar, sonuncunun cevabını boş bırakırsın; model aynı düzeni sürdürmeye çalışır. Parametrelerinde tek bir gradyan güncellemesi yapılmaz, değişen yalnız bağlamdır. GPT-3 çalışması buna few-shot öğrenme dedi; mekanizmasını 23\. makalede ayrıntısıyla inceleyeceğiz.

Toplama denemesi bunun nereye kadar gittiğini gösteriyor. Her sorunun önüne 50 çözülmüş örnek yazıldı. Model iki basamaklı toplamada %100, üç basamaklıda %80,4 doğru cevap verdi. Dört basamakta oran %25,5'e, beş basamakta %9,3'e düştü. Cevapları ezberlemiş olabilir mi? Yazarlar 2.000 üç basamaklı toplamadan yalnız 17'sini eğitim metninde bulabildi ve yanlış cevaplarda sık sık elde 1'i unutmak gibi hatalar gördü. Ezber bu başarıyı açıklamaya yetmiyor. Dört ve beş basamaktaki sonuçları ise yazarlar, modelin daha uzun sayılara bir ölçüde genelleyebildiğinin işareti sayıyor. Bizim yorumumuz daha temkinli: başarı her yeni basamakta bu kadar düşüyorsa, modelin her uzunlukta işleyen bir toplama yöntemi öğrendiği söylenemez. Aynı modelin yazdığı kısa haber metinlerini insanlar gerçeklerinden ancak %52 isabetle ayırabildi; yazı tura %50 verirdi.

2020'nin GPT-3'ü bir sohbet asistanı değildi; ham bir sonraki token tahmincisiydi. Modeli asistana dönüştüren ayrı eğitim aşamalarını 11–13\. makalelerde göreceğiz.

Bu yetenekler ölçek büyürken *aniden mi* beliriyor? Üç basamaklı toplamada aynı ailenin 6,7 milyar parametreli modeli %0,9, 13 milyarlığı %8,4, 175 milyarlığı %80,4 almıştı; bu sayılara bakan bir sıçrama görür. Wei ve arkadaşları 2022'de böyle örüntülere "beliren yetenekler" (emergent abilities) adını verdi: küçük modellerde görünmeyen, büyüklerinde ortaya çıkan ve küçüklerin gidişatından öngörülemeyen beceriler.

Sıçramanın bir bölümü puanlama kuralından gelebilir. Toplamanın cevabı ancak bütün basamakları doğruysa puan alıyor. Dört basamaklı bir cevabın her basamağını 0,5 olasılıkla bilen model, dördünü birden 0,5⁴ ≈ 0,06 olasılıkla bilir. Basamak başına olasılık 0,7'ye çıkınca bu 0,24, 0,9'a çıkınca 0,66 olur (kendi hesabımız; basamakları birbirinden bağımsız sayıyoruz). Altta eşit adımlarla ilerleyen beceri, puanda gitgide dikleşen bir tırmanış gibi görünür. Schaeffer, Miranda ve Koyejo 2023'te GPT-3 ailesinin toplama ve çarpma cevaplarını kısmî ilerlemeyi gören bir ölçüyle yeniden puanladı; uçurum gibi görünen eğri düzgün bir rampaya dönüştü.

Bu, tartışmayı kapatmaz. Wei ve arkadaşlarının çalışmasındaki bir ek, iki tarafa da veri sağlıyor. İnceledikleri altı görevde puan yerinde sayarken modelin kaybı düşmeyi sürdürüyordu. Demek ki küçük modeller de ilerliyor, puan bunu göstermiyordu. Metin üretmek gereken üç görevde ise becerinin göründüğü noktada kayıp eğrisi de kırılıyordu ve bunu puanlama kuralı açıklamaz. Eldeki kanıta göre ölçekle birlikte gerçek bir şeyler değişiyor; bunun uçurum mu rampa mı göründüğü ise bir ölçüde neyi ölçtüğüne bağlı. Ölçeğin ne satın aldığını 9\. makalede, bu tartışmanın bugünkü hâlini 78\. makalede derinlemesine ele alacağız.

### Sırada ne var

Bu yazıdaki ağda her kelimenin tek bir vektörü var. Oysa "yüz", "yüzüme baktı" derken başka, "yüz lira verdim" derken başka bir şeydir ve ardından beklenen token'lar da değişir. Vektörü cümleye göre değiştiren mekanizmayı, dikkati (attention), 6\. makalede kuracağız.

## Kaynakça

- Shannon, C. E. (1951). *Prediction and Entropy of Printed English*. Bell System Technical Journal. [Bağlantı](https://www.princeton.edu/~wbialek/rome/refs/shannon_51.pdf)
- Jurafsky, D. & Martin, J. H. (2026). *Speech and Language Processing* (3. baskı taslağı, Bölüm 3: N-gram Language Models). Stanford University. [Bağlantı](https://web.stanford.edu/~jurafsky/slp3/3.pdf)
- Hayes, B. (2013). *First Links in the Markov Chain*. American Scientist, 101(2). [Bağlantı](https://www.americanscientist.org/article/first-links-in-the-markov-chain)
- Shannon, C. E. (1948). *A Mathematical Theory of Communication*. Bell System Technical Journal. [Bağlantı](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)
- Bengio, Y., Ducharme, R., Vincent, P. & Jauvin, C. (2003). *A Neural Probabilistic Language Model*. Journal of Machine Learning Research, 3:1137–1155. [Bağlantı](https://www.jmlr.org/papers/v3/bengio03a.html)
- Liu, J., Min, S., Zettlemoyer, L., Choi, Y. & Hajishirzi, H. (2024). *Infini-gram: Scaling Unbounded n-gram Language Models to a Trillion Tokens*. COLM 2024. [Bağlantı](https://arxiv.org/abs/2401.17377)
- Mikolov, T., Karafiát, M., Burget, L., Černocký, J. & Khudanpur, S. (2010). *Recurrent neural network based language model*. INTERSPEECH 2010. [Bağlantı](https://www.isca-archive.org/interspeech_2010/mikolov10_interspeech.html)
- Brown, T. B. ve ark. (2020). *Language Models are Few-Shot Learners*. NeurIPS 2020; okunan sürüm arXiv:2005.14165. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html)
- Radford, A., Wu, J., Child, R., Luan, D., Amodei, D. & Sutskever, I. (2019). *Language Models are Unsupervised Multitask Learners*. OpenAI teknik raporu. [Bağlantı](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
- Wei, J. ve ark. (2022). *Emergent Abilities of Large Language Models*. Transactions on Machine Learning Research. [Bağlantı](https://openreview.net/forum?id=yzkSU5zdwD)
- Schaeffer, R., Miranda, B. & Koyejo, S. (2023). *Are Emergent Abilities of Large Language Models a Mirage?* NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/adc98a266f45005c403b8311ca7e8bd7-Abstract-Conference.html)
