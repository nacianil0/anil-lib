---
article_id: article_e0871ce4-0b1a-4b5c-9d72-b713ba8c6cf1
title: "Dili Sayılara Çevirmek: Token ve Embedding"
slug: dili-sayilara-cevirmek-token-ve-embedding
category: foundations
level: beginner
reading_order: 4
summary: "Yalnız sayıyla çalışan bir ağa metin nasıl verilir? Yazı kelimelerin neden parçalara bölündüğünü, her parçanın neden bir sayı listesi aldığını ve kimsenin yazmadığı bu sayıların anlamla nasıl ilişkilendiğini elde yapılabilir örneklerle kurar."
tags:
  - token
  - tokenizasyon
  - embedding
  - bpe
  - dagilimsal-hipotez
content_hash: sha256:860d814f0400169296a3dc45ddc65a08992588753d66efabe0d2fb23dcb23c28
classification_version: 1
classification_batch: 0
revised_at: "2026-12-23"
revision_note: "Birleştirme örneği elde izlenince artık tutuyor ve ekleri 'keşfettiği' sözü düzeldi. Türkçeyi pahalı yapan ekleri değil, sözlüğün az Türkçe görmesi."
---
## Ağın kapısında bekleyen dil

Bir sinir ağına (neural network) "merhaba" yazamazsın. 3\. makalede kurduğumuz ağ, girdisini ağırlıklarla çarpıp toplar; bunu bir evin metrekaresiyle yapabilir, bir kelimeyle yapamaz. "Bugün hava çok ___" cümlesinin devamını tahmin eden model de böyle bir ağdır, üstelik önüne hep metin gelir. Demek ki metin ağa ulaşmadan önce sayıya dönüşüyor. Zor olan, hangi sayılara dönüşeceği.

İlk bakışta iş kolay görünür. Bilgisayar zaten her harfi bir sayıyla saklar: "a" için 97, "b" için 98. Aynı sayıları ağa verelim. Ne var ki ağ bir sayıyı ağırlığıyla çarparken onu miktar yerine koyar. "z"nin kodu 122'dir ama "z", "a"dan daha çok bir şey değildir; 97, 98 ve 122 yalnızca alfabedeki sırayı anlatır. Kodların benzemesi anlamca yakınlık da göstermez: "kedi" ile "keder" aynı üç sayıyla başlar. Ağ böyle bir girdiyle çalışmaya, önce sayıların söylediği yanlış şeyleri unutarak başlamak zorunda kalır.

İkinci fikir bu yanlış büyüklükleri ortadan kaldırır. Kelimeleri bir sözlüğe (vocabulary) diz ve her kelimeye sözlük uzunluğunda bir vektör, yani sıralı bir sayı listesi ver. Liste baştan sona sıfırdır, yalnızca o kelimenin kendi yerinde 1 yazar. Buna one-hot kodlama denir. Yüz bin kelimelik bir sözlükte "kedi", yüz bin sayıdan oluşan ve tek bir yeri 1 olan bir listedir.

Bu listeler arasında uzaklık ölçebiliriz. 3\. makalede iki sayılık girdileri bir karenin köşelerine koymuştuk; uzun bir liste de aynı biçimde bir noktadır, her sayı bir yönde ne kadar gidildiğini söyler. İki noktanın uzaklığı için aynı sıradaki sayıların farkını alır, karelerini toplar, karekökünü bulursun. One-hot'ta hangi iki kelimeyi seçersen seç, vektörleri tam olarak iki yerde ayrılır ve iki fark da 1'dir. Uzaklık her zaman √(1 + 1) ≈ 1,41 çıkar: kedi köpeğe ne kadar uzaksa buzdolabına da o kadar uzaktır. Yanlış yakınlıklardan kurtulduk, ama doğru olanlar da gitti. Ağ kediler hakkında bir şey öğrendiğinde bunun köpekler için de geçerli olabileceğine dair elinde hiçbir ipucu yok.

Yoshua Bengio ve arkadaşları 2003'te çıkış yolunu gösterdi: çoğu sıfır olan uzun liste yerine her kelimeye kısa ve her yeri dolu bir liste ver, içindeki sayıları da elle yazma, ağ öğrensin. Benzer kelimeler benzer listeler alırsa "Kedi odada yürüyor" cümlesinden öğrenilen, hiç görülmemiş "Köpek odada koşuyordu" cümlesinde de işe yarar.

Şekil 1 bugünkü modellerin izlediği yolun tamamını gösteriyor. Metin token denen parçalara bölünür, her token bir kimlik numarası alır, numara da bir tablodan öğrenilmiş bir vektör açar. Şekil sadelik için her kelimeyi tek parça sayıyor; gerçek sistemler Türkçe kelimeleri çoğu zaman birkaç parçaya böler.

![Yukarıdan aşağıya beş basamak. Metin: "Kediler süt içer". Token: Kediler, süt, içer. Kimlik: 1042, 873, 2911. Embedding tablosu: 873, 1042 ve 2911 numaralı satırlar renkli, her birinde −0,44 ya da 0,21 gibi dört sayı ve devam ettiğini gösteren üç nokta var; aradaki satırlar üç noktayla geçilmiş, yanında "her satırda yüzlerce, binlerce sayı" yazıyor. Ağa giren: önce 1042., sonra 873., sonra 2911. satır.](assets/cumleden-vektore.svg "Şekil 1 — Metinden vektöre giden hat")

## Kelime mi, harf mi? Token uzlaşısı

Metni parçalara bölmenin iki uç yolu var ve ikisinin de bedeli ağır. Kelime düzeyinde bölersen sözlük patlar: Türkçede "kitap", "kitaplar", "kitaplarımdan" ayrı ayrı kelime sayılır ve ek alan her biçim sözlükte ayrı bir yer ister. Daha kötüsü, sözlükte olmayan bir kelimeyle karşılaşan model çaresiz kalır; eski sistemler böyle kelimelerin yerine "bilinmeyen" etiketi koyar, kelimenin ne olduğu kaybolurdu. Harf düzeyinde bölersen sözlük yüzden az işarete iner, ama metin upuzun olur. 21 kelimelik bir metin boşluklarıyla 160 karakter tutar ve sıradaki parçayı tahmin eden model 21 yerine 160 tahmin yapar. Üstelik "k" harfi tek başına hiçbir şey söylemez; model anlamı, birbirinden uzağa düşmüş bir sürü harfi bir araya getirerek toplamak zorunda kalır.

Modern çözüm bir uzlaşıdır: alt-kelime (subword). Sık geçen kelimeler bütün kalır; seyrek kelimeler, sık geçen parçalara bölünür. Bu parçaların adı token, bölme işininki tokenizasyon (tokenization). Dikkat: token kelime değildir. Derlemde, yani örnek olarak toplanmış büyük metin yığınında, sık geçen bir metin parçasıdır. Bazen bir kelimeye, bazen bir eke, bazen anlamla hiç örtüşmeyen bir kırpıntıya denk gelir.

Parçaları bulmanın en yaygın yolu bayt çifti kodlamasıdır (byte pair encoding, BPE). Yaptığı iş saymak ve birleştirmektir: metinde yan yana en sık geçen ikiliyi bul, onu tek bir yeni parça yap, istediğin sayıda parçaya ulaşana kadar tekrarla. Philip Gage bunu 1994'te veri sıkıştırmak için yayımlamıştı; sık tekrar eden bir ikiliye tek bir kısa ad vermek yer kazandırır. Rico Sennrich, Barry Haddow ve Alexandra Birch 2016'da yöntemi makine çevirisindeki nadir kelimeler için dile uyarladı. Aralık 2026 itibarıyla büyük dil modellerinde standart yol budur.

Küçük bir örnekle elde yapalım. Derlemimiz altı kelime olsun: okul, okulda, okullar, okullarda, kitaplar, masada. Kelimeleri harflerine ayırıp sayıyoruz.

1. En sık ikililerden biri "o–k": dört kelimede var. "k–u" ve "u–l" de dört kez geçiyor; eşitlikte önce rastladığımızı, yani soldakini alıyoruz. "ok" artık tek parça.
2. Sonra "ok–u" ve "oku–l" geliyor, ikisi de dört kez geçiyor. Üç adımda "okul" tek parça oldu.
3. Şimdi en sık ikililer üç kez geçenler: "d–a" (okulda, okullarda, masada) ile "l–a" ve "a–r" (okullar, okullarda, kitaplar). Yine soldan başlayınca önce "da", sonra "la", sonra "la–r" birleşip "lar" oluyor. "okul–l" yalnız iki kez geçtiği için sıra ona gelmiyor ve "l" köke yapışmıyor.

Altı birleştirmenin ardından "okul" tek token, "okulda" iki token (okul–da), "okullarda" üç token (okul–lar–da). Şekil 2 sonuncusunu adım adım gösteriyor.

![Birleştirme adımları "okullarda" kelimesi üzerinde. Üstte dokuz ayrı harf: o, k, u, l, l, a, r, d, a. "Birleştir: o–k, ok–u, oku–l" yazan oktan sonra okul tek parça olmuş, l, a, r, d, a hâlâ ayrı. "Birleştir: d–a, l–a, la–r" yazan oktan sonra üç parça kalmış: okul (kök), lar (çoğul eki), da (bulunma eki).](assets/bpe-adimlari.svg "Şekil 2 — BPE'nin birleştirme adımları")

Algoritmaya Türkçe dilbilgisi öğretmedik, o da öğrenmedi. "lar" ile "da" ayrı parça oldu, çünkü ikisi de birden çok kelimenin sonunda geçiyor. Bu, ek bilgisi olmadan yapılmış bir sayımdır ve yanıldığı yer hemen bulunur: aynı birleştirmeler "okuldan" kelimesini okul–da–n diye böler, "-dan" ekini ortasından keser.

"okuldan" derlemde yoktu, yine de bölebildik. Yeni bir metin gelince yeniden sayım yapılmaz. Metin harflerine ayrılır, öğrenilmiş birleştirmeler aynı sırayla uygulanır; "yollarda" böylece y–o–l–lar–da olur. Sözlük dil modelinin eğitiminden önce, ayrı bir işte kurulur ve sonra değişmez. Çıkarıldığı metin, modelin okuyacağı metinle aynı olmak zorunda da değildir.

Nerede duracağını sen seçersin. Bir adım daha atsaydık iki kez geçen "okul–lar" birleşecekti; durmadan sürdürseydik altı kelime de bütün hâlde sözlüğe girecek, baştaki soruna dönecektik. Az birleştirirsen parçalar harfe yakın kalır ve metin uzar, çok birleştirirsen kelimeye yaklaşır ve sözlük büyür.

Metni token'lara bölüp numaralandıran araca tokenizer denir. OpenAI'ın GPT-2 için kurduğu tokenizer işe harflerle değil baytlarla başlar. Bayt, bilgisayarın yazıyı saklarken kullandığı birimdir ve yalnızca 256 değişik değer alır: "a" bir bayt, "ş" iki bayt tutar. Hangi dilde olursa olsun her yazı bu 256 değerle saklandığı için, sözlüğün tabanına onları koyan tokenizer hiçbir metinde çaresiz kalmaz; en kötüsü metni baytlarına kadar böler. 256 değerin üzerine 50.000 birleştirme ve "belge burada bitti" anlamına gelen bir özel işaret eklenince 50.257 token'lık bir sözlük çıkar. Bu liste modelin yazabileceklerini de belirler: sıradaki parçayı bu 50.257 seçenek arasından seçer. Sonraki nesillerde sözlükler büyüdü: GPT-4'ünki yaklaşık 100 bin, GPT-4o'nunki yaklaşık 200 bin token içerir.

Bu sözlüklerin Türkçe konuşana bir bedeli var. İnsan Hakları Evrensel Bildirgesi'nin 1. maddesini OpenAI'ın yayımladığı tiktoken sözlükleriyle böldük. İngilizcesi 33 token, Türkçesi GPT-4'ün tokenizer'ında 60 token tuttu, yani 1,8 katı. GPT-4o'nun iki kat büyük sözlüğünde Türkçesi 46'ya, 1,4 katına iniyor; ilerleme gerçek ama eşitlik değil. Üstelik Türkçe metin daha kısa: boşluklarıyla 160 karakter, İngilizcesi 170. Fark parçaların boyundan geliyor. İngilizcede bir token ortalama 5 karakter taşırken Türkçede GPT-4'te 3'ün altında kalıyor.

Parçalar kısa, çünkü sözlük İngilizcenin ağır bastığı metinlerden çıkarılınca yerlerin çoğu İngilizce parçalara gider. OpenAI, GPT-4'ün sözlüğünü hangi metinden kurduğunu açıklamadı, ama iz görünüyor: cümle içinde "tea" ve "coffee" birer token, "çay" iki, "kahve" üç. Aynı şey bölünme yerlerinde de belli olur. "kitaplarımda" kelimesinin ekleri kitap–lar–ım–da diye ayrılır; tokenizer'lar yine cümle içinde şöyle bölüyor:

- GPT-4: kit–ap–ları–md–a
- GPT-4o: kitap–lar–ım–da

İlkinde model, "bu kelimede benim kitaplarımdan söz ediliyor" bilgisini kırpıntılardan yeniden kurmak zorundadır. İkincisi eklerle örtüşüyor, ama bunun güvencesi yok: aynı GPT-4o "okullarda" kelimesini ok–ull–arda diye bölüyor.

Suç Türkçenin eklerinde değil. Aleksandar Petrov ve arkadaşları 2023'te aynı cümleleri iki yüz kadar dilde saydı. GPT-4'ün sözlüğünde Türkçe, İngilizcenin 1,91 katı tutuyor; kelimeleri neredeyse hiç ek almayan Vietnamca ise 2,45 katı. Türkçe metinle de kurulmuş çok dilli bir sözlükte (XLM-RoBERTa) aynı Türkçe cümleler İngilizceden yalnızca yüzde 4 uzun. Uç örneklerde fark 15 kata varıyor ve üç bedele dönüşüyor: token başına ödenen ücret, işlem süresi ve modelin bir seferde görebileceği metin miktarı. Oreva Ahia ve arkadaşları da aynı yıl 22 dilde benzer sonuca vardı: birçok dilin konuşuru aynı hizmet için hem daha çok ödüyor hem daha kötü sonuç alıyor.

## Sıra numarasından anlama: embedding

Tokenizasyon bitince elimizde sayılar var. "Kediler süt içer", Şekil 1'deki gibi 1042–873–2911 oldu diyelim. Bunları olduğu gibi ağa verirsek harf kodlarında düştüğümüz yere düşeriz: 2911, 873'ten üç kat güçlü bir girdi olur, 1042 ile 1043 numaralı token'lar neredeyse aynı kelime gibi işlenir. Oysa numara, parçanın sözlüğe kaçıncı sırada girdiğini söyler. İki numaranın art arda gelmesi, otelde 104 ile 105 numaralı odaların yan yana olması gibidir; konukların benzediğini göstermez. Numara yalnızca adres olarak işe yarar.

O adreste duran şeyin adı embedding: her token kimliğine karşılık gelen, öğrenilen bir vektör. Şöyle hayal et: yüz bin satırlık dev bir defter, her satırında yüzlerce sayı. Tokenizasyon sana hangi satırın açılacağını söyler; embedding katmanının yaptığı iş, o satırı açıp içindeki sayıları ağa vermekten ibarettir.

Bu defteri kimse yazmadı. Eğitim başlarken her satır rastgele sayılarla doludur. Sonra 2\. makalede kurduğumuz döngü işler: model tahmin eder, kayıp fonksiyonu (loss function) hatayı ölçer, gradyan inişi her parametreyi hatayı azaltacak yönde iter. Satırlardaki sayılar da ağın ağırlıkları gibi birer parametredir ve aynı döngüde, milyonlarca tahmin hatasıyla yeniden yazılır. Bengio ve arkadaşlarının modelinin özü buydu: kelime vektörleri ile tahmini yapan ağ ayrı ayrı değil, birlikte öğrenilir. Defter benzetmesi de burada bozulur. Gerçek bir defterin satırları birbirinden habersiz yazılır; embedding satırları ise hep birlikte, aynı ağın hatasını azaltmaya çalışırken biçimlenir.

Defter az yer kaplamaz. GPT-2'nin küçük sürümünde her satır 768 sayıdır; 50.257 satır × 768 sayı ≈ 38,6 milyon parametre eder ve bu, 124 milyon parametrelik modelin yaklaşık üçte biridir. GPT-3'ün en büyük sürümünde bir satır 12.288 sayıya çıkar.

Bir satırı işe yarar kılan, kendi parçasının eğitim metninde geçmesidir. Geçmezse ne olduğunu 2023'te Jessica Rumbelow ile Matthew Watkins'in bulduğu tuhaf token'lar gösterdi. " SolidGoldMagikarp" gibi parçaların GPT modellerinin sözlüğünde yeri vardı, ama model onları görünce saçmalıyor, başka bir kelime duymuş gibi cevap veriyordu. İkisinin önerdiği açıklama, bu parçaların modelin eğitiminde neredeyse hiç yer almamış olmasıydı. Sözlük ile model ayrı işlerde kurulduğu için bu mümkündür: parça, sözlüğün çıkarıldığı metinde sık, modelin okuduğu metinde seyrek geçmiş olabilir. Sander Land ile Max Bartolo 2024'te aynı türden, az eğitilmiş token'ları birçok başka modelde de buldu.

Peki eğitim bu satırlara ne yazıyor da vektörler "anlam" taşır hâle geliyor?

## Bir kelimeyi arkadaşlarından tanımak

Dilbilimciler cevabın yarısını sinir ağlarından çok önce vermişti. Zellig Harris 1954'te, iki kelimenin anlamı ne kadar farklıysa geçtikleri çevrelerin de aşağı yukarı o kadar farklı olduğunu savundu. John Rupert Firth 1957'de aynı düşünceyi ünlü sözüne döktü: "You shall know a word by the company it keeps", yani bir kelimeyi yanında gezen kelimelerden tanırsın. Bu ilkeye dağılımsal hipotez (distributional hypothesis) denir. "Çay" ile "kahve"yi düşün: ikisi de "içmek", "bardak", "sıcak", "sabah" gibi kelimelerin yanında gezer. Milyonlarca cümlede bu ortaklık sayılabilir hâle gelir.

Cevabın öbür yarısı, bu ortaklığın satırlara nasıl geçtiği. Bunu elde izleyebiliriz. Her kelimeyi tek parça sayalım ve satırlar ikişer sayı olsun: ilki modelin ardından "içtim" gelmesine, ikincisi "sürdüm" gelmesine verdiği puan. Satırlar rastgele başlıyor: çay (0,2; 0,4), kahve (−0,6; 0,8), araba (0,4; 0,2). Çay başlangıçta arabaya daha yakın.

Metinde "bir bardak çay"ın da "bir bardak kahve"nin de ardından "içtim" geliyor, arabanın ardından "sürdüm". Demek ki çay ile kahve için doğru cevap (1; 0), araba için (0; 1). Model her yanıldığında, önündeki kelimenin satırı doğru cevaba giden yolun yarısı kadar kaydırılsın. Gerçek eğitimde adımlar çok daha küçüktür, yönü aynıdır. İlk düzeltmede çay (0,2; 0,4)'ten (0,6; 0,2)'ye, kahve (−0,6; 0,8)'den (0,2; 0,4)'e gider. Uzaklıkları baştaki yöntemle hesaplayınca şu çıkıyor:

| Düzeltme | çay–kahve uzaklığı | çay–araba uzaklığı |
|---|---|---|
| başlangıç | 0,89 | 0,28 |
| 1 | 0,45 | 0,57 |
| 2 | 0,22 | 0,99 |
| 3 | 0,11 | 1,20 |

"Çay" ile "kahve" hiç aynı cümlede geçmedi. Yaklaştılar, çünkü ikisi de aynı cevaba doğru çekildi. Kimse modele "bu iki kelime benzerdir" demedi; benzerlik, tahmin hatasını azaltmanın yan ürünü olarak satırlara işledi. Gerçek modelde satırdaki sayılar tek tek kelimelerin puanı değildir, araya ağın ağırlıkları girer. Çekişin mantığı değişmez: aynı devamları isteyen satırlar aynı yöne itilir.

Yaklaşmanın modele kazandırdığı da var. Ağ satırı çarpıp topladığı için, birbirine yakın iki satır birbirine yakın tahminler verir. "Kahve"nin ardından "soğudu" gelebileceği öğrenildiğinde, "çay" için de bu tahmin güçlenir. One-hot'ta kedi ile köpek arasında kuramadığımız bağ budur.

Uzaklığın ölçtüğü şey benzer yerlerde geçmektir, eş anlam değil. "Sıcak" ile "soğuk" da aynı kelimelerin yanında dolaşır ve satırları yakın düşer, oysa anlamları karşıttır.

## word2vec: küçük ağ, dev derlem

Dil modelleri bu tabloyu hazır almaz; kendi token'ları için, modelle birlikte baştan öğrenir. Ama benzer yerlerde geçen kelimelerin yaklaştığı en açık biçimde 2013'te, yalnızca vektör üretmek için kurulmuş küçücük bir ağda görüldü. Tomáš Mikolov ve Google'daki ekibinin word2vec'i kelimelerle çalışıyordu ve iki biçimi vardı: CBOW, çevredeki kelimelerden ortadakini tahmin eder; Skip-gram, ortadaki kelimeden çevresindekileri. Ağ küçük olduğu için çok metin okuyabiliyordu: 1,6 milyar kelimeden bir günden kısa sürede kaliteli vektörler çıkıyordu.

Her tahminde bütün sözlüğe olasılık dağıtmak pahalıdır. word2vec'in ilk makalesi bu hesabı, kelimeleri ikili bir ağaca dizerek kısaltıyordu. Aynı yılki ikinci makale daha basit bir yol önerdi: modele birkaç evet–hayır sorusu sormak. Metinde gerçekten yan yana geçen çift için doğru cevap evettir, sözlükten rastgele çekilen birkaç kelime için hayır. Bu yönteme negatif örnekleme (negative sampling) denir. "Hayır" örnekleri gereklidir; yalnızca "evet" ile eğitilen model, her çifte "evet" diyerek de hatasını sıfıra yaklaştırabilirdi; o zaman satırlar kelimeleri birbirinden ayırmazdı.

Mikolov ve arkadaşlarının aynı yıl gösterdiği ünlü bir hesap var: kral − erkek + kadın, "kraliçe"ye yakın bir noktaya düşer. "Kuzey" nasıl bir yer değil de bir yönse, kral − erkek farkı da uzayda bir yön, bir tür "kraliyet yönü" tarif eder; kadından o yönde yürüyünce kraliçenin yakınına varılır.

Hesabın gösterilmeyen bir yanı var. Cevap aranırken soruda geçen kelimeler (kral, erkek, kadın) baştan elenir; kural ilk word2vec makalesinde yazılıdır, gösteri anlatılırken çoğu kez atlanır. Elenmezse ne olacağını uydurma sayılarla görelim: erkek (1; 1), kadın (1,5; 2), kral (6; 1), kraliçe (7,5; 3,5). kral − erkek + kadın = (6 − 1 + 1,5; 1 − 1 + 2) = (6,5; 2). Bu nokta krala 1,12, kraliçeye 1,80 uzaklıkta, yani en yakın kelime kralın kendisi. Erkek ile kadın arasındaki fark kısa bir adımdır ve kraldan o kadar gidince hâlâ kralın yanındasındır. Malvina Nissim, Rik van Noord ve Rob van der Goot 2020'de kuralı gerçek vektörlerde kaldırdı: standart testteki doğruluk 0,71'den 0,21'e düştü.

Eleme yapılsa bile her ilişki bir yöne dizilmez. Tal Linzen'in 2016'daki ölçümünde aynı hesap, bilinen ülkelerin başkentlerinde yüzde 90, para birimlerinde yüzde 13 doğru sonuç verdi. Yönler kısmen gerçektir ve kaynağı sinir ağı değildir: Omer Levy ile Yoav Goldberg 2014'te benzer örüntüleri, yalnızca kelimelerin birlikte geçişini sayan eski usul vektörlerde de buldu. Aynı yıl Stanford'dan Pennington, Socher ve Manning'in GloVe'u bu sayımlardan word2vec ayarında vektörler çıkardı. Düzen, dilin kendi dağılımından geliyor.

## Anlamın geometrisi

Embedding, anlamı geometriye çevirir. Benzer bağlamlarda geçen kelimeler yakın noktalara düşer, bazı anlam farkları da aşağı yukarı aynı yönü gösterir. Şekil 3 bunu bir haritaya döküyor: hayvan adları bir bölgede, taşıt adları başka bir bölgede; erkekten krala ve kadından kraliçeye giden kesikli oklar paralel.

![Elle çizilmiş anlam haritası. Sol üstte hayvanlar öbeği: kedi, köpek, kuş. Sağ altta taşıtlar öbeği: araba, otobüs, tren. Ortada dört nokta bir paralelkenar kuruyor: düz oklar erkekten kadına ve kraldan kraliçeye, "kraliyet yönü" yazan kesikli oklar erkekten krala ve kadından kraliçeye gidiyor. Köşe notu: elle çizilmiş bir temsil; gerçek satırlarda yüzlerce, büyük modellerde binlerce sayı var.](assets/anlam-haritasi.svg "Şekil 3 — Anlam haritası, temsilî çizim")

Resmi olduğundan fazla ciddiye alma. Bir satırdaki sayı adedine boyut denir; yüzlerce boyutlu noktaları kâğıda dökmek için iki boyuta indirmek (izdüşüm) gerekir ve bu sırada uzaklıkların çoğu bozulur. Kâğıtta yan yana duran iki kelime gerçekte uzak olabilir. Paralel oklar da kanıt sayılmaz: Natalie Schluter 2018'de, yalnız karşılaştırılan iki kelime grubu iki boyuta indirilirse ve bu gruplar kendi içinde kümeleniyorsa böyle bir resmin kolayca çıktığını yazdı. Şekil 3'ün kusursuz paralelliği ise zaten çizenin elinden çıktı. Kavramların büyük dil modellerinin içinde de birer yön olarak durup durmadığı 75\. makalenin konusu.

## Statik vektörün duvarı

Buraya kadar kurduğumuz tablonun bir duvarı var ve Türkçe bu duvarı tek kelimeyle gösterir: "yüz". Üç cümle düşün: "Yüzüme baktı." — "Yüz lira verdim." — "Denizde yüz!" Aynı yazılış, üç ayrı anlam. Oysa "yüz" token'ının defterde tek bir satırı var: hangi cümlede geçerse geçsin, ağa aynı vektör gider. (Kelimeyi yine tek parça sayıyorum. Gerçek bir tokenizer büyük harfi ve ekleri ayırabilir, ama GPT-4o'da "Bana yüz lira ver" ile "Bu havuzda yüz" cümlelerinde "yüz" aynı numarayı alır, yani aynı satırı açar.) Böyle bağlamdan bağımsız vektöre statik embedding denir. Eğitimde para cümleleri satırı bir yana, deniz cümleleri başka yana çeker; tek satır üç anlamın ortalamasında bir yerde kalır. Sanjeev Arora ve arkadaşlarının 2018'deki incelemesine göre bu, ağırlıklı bir ortalamadır; metinde sık geçen anlamın payı büyüktür.

Matthew Peters ve arkadaşları 2018'de ELMo modelinde kelimenin vektörünü bu yüzden cümlenin tamamına baktıktan sonra üretti. Kawin Ethayarajh 2019'da böyle modellerin içine bakıp farkı ölçtü: bir kelimenin temsili cümleden cümleye oynar ve bu oynamanın yüzde 5'inden azını tek bir sabit vektör açıklayabilir. Satır yine de boş değildir; bir kelimenin farklı cümlelerdeki hâlleri, iki ayrı kelimeninkinden daha çok birbirine benzer. Demek ki defterden çektiğimiz satır, kelimenin cümleye girmeden önceki hâlidir. Onu o cümledeki anlamına dönüştürmek için komşu kelimelere bakıp her birini uygun ağırlıkla hesaba katan bir mekanizma gerekir. Adı dikkat mekanizması (attention), 6\. makalenin konusu.

### Sırada ne var

Metin artık ağın alabildiği sayılara döndü. Satırları düzelten şeyin tahmin hataları olduğunu söyledik, ama modelin tam olarak neyi tahmin ettiğini ve bir tahminin nasıl puanlandığını açık bıraktık. 5\. makale oradan başlıyor.

## Kaynakça

- Bengio, Y., Ducharme, R., Vincent, P. & Jauvin, C. (2003). *A Neural Probabilistic Language Model*. Journal of Machine Learning Research 3, 1137–1155. [Bağlantı](https://www.jmlr.org/papers/v3/bengio03a.html)
- Gage, P. (1994). *A New Algorithm for Data Compression*. The C Users Journal, Şubat 1994. [Bağlantı](https://web.archive.org/web/20261021171202/https://www.derczynski.com/papers/archive/BPE_Gage.pdf)
- Sennrich, R., Haddow, B. & Birch, A. (2016). *Neural Machine Translation of Rare Words with Subword Units*. ACL 2016. [Bağlantı](https://aclanthology.org/P16-1162/)
- Jurafsky, D. & Martin, J. H. (2026). *Speech and Language Processing*, 3. baskı taslağı, 2. bölüm (Ağustos 2026). BPE'nin yaygınlığı ve İngilizce ağırlıklı sözlükler için. [Bağlantı](https://web.stanford.edu/~jurafsky/slp3/2.pdf)
- Radford, A., Wu, J., Child, R., Luan, D., Amodei, D. & Sutskever, I. (2019). *Language Models are Unsupervised Multitask Learners*. OpenAI teknik raporu. [Bağlantı](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
- *İnsan Hakları Evrensel Bildirisi*, 1. madde. Ölçülen Türkçe metin. Vikikaynak. [Bağlantı](https://tr.wikisource.org/wiki/%C4%B0nsan_Haklar%C4%B1_Evrensel_Bildirisi)
- OpenAI. *tiktoken: BPE tokenizer kütüphanesi*. Ölçümde cl100k_base (GPT-4) ve o200k_base (GPT-4o) sözlükleri kullanıldı, Aralık 2026'da yinelendi. GitHub. [Bağlantı](https://github.com/openai/tiktoken)
- Petrov, A., La Malfa, E., Torr, P. & Bibi, A. (2023). *Language Model Tokenizers Introduce Unfairness Between Languages*. NeurIPS 2023. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2023/hash/74bb24dca8334adce292883b4b651eda-Abstract-Conference.html)
- Ahia, O., Kumar, S., Gonen, H., Kasai, J., Mortensen, D., Smith, N. & Tsvetkov, Y. (2023). *Do All Languages Cost the Same? Tokenization in the Era of Commercial Language Models*. EMNLP 2023. [Bağlantı](https://aclanthology.org/2023.emnlp-main.614/)
- OpenAI. *gpt-2* deposu. Teknik rapor küçük sürüm için 117 milyon parametre der; depo bu sayıyı 124 milyon diye düzeltir. GitHub. [Bağlantı](https://github.com/openai/gpt-2)
- Brown, T. B. ve ark. (2020). *Language Models are Few-Shot Learners*. NeurIPS 2020. [Bağlantı](https://arxiv.org/abs/2005.14165)
- Rumbelow, J. & Watkins, M. (2023). *SolidGoldMagikarp (plus, prompt generation)*. LessWrong / AI Alignment Forum (hakemli olmayan araştırma notu). [Bağlantı](https://www.lesswrong.com/posts/aPeJE8bSo6rAFoLqg/solidgoldmagikarp-plus-prompt-generation)
- Land, S. & Bartolo, M. (2024). *Fishing for Magikarp: Automatically Detecting Under-trained Tokens in Large Language Models*. EMNLP 2024. [Bağlantı](https://aclanthology.org/2024.emnlp-main.649/)
- Harris, Z. S. (1954). *Distributional Structure*. WORD 10(2–3), 146–162. [Bağlantı](https://www.tandfonline.com/doi/pdf/10.1080/00437956.1954.11659520)
- Jurafsky, D. & Martin, J. H. (2026). *Speech and Language Processing*, 3. baskı taslağı, 5. bölüm. Harris'in görüşü buradaki alıntıdan aktarıldı. [Bağlantı](https://web.stanford.edu/~jurafsky/slp3/5.pdf)
- Firth, J. R. (1957). *A Synopsis of Linguistic Theory, 1930–1955*. Studies in Linguistic Analysis, Blackwell, Oxford. Atıf tarihçesi için: [Bağlantı](https://quoteinvestigator.com/2022/09/18/word-company/)
- Mikolov, T., Chen, K., Corrado, G. & Dean, J. (2013). *Efficient Estimation of Word Representations in Vector Space*. ICLR 2013 çalıştay kolu (ana konferans bildirisi değildir). [Bağlantı](https://arxiv.org/abs/1301.3781)
- Mikolov, T., Sutskever, I., Chen, K., Corrado, G. & Dean, J. (2013). *Distributed Representations of Words and Phrases and their Compositionality*. NeurIPS 2013. [Bağlantı](https://papers.nips.cc/paper_files/paper/2013/hash/9aa42b31882ec039965f3c4923ce901b-Abstract.html)
- Mikolov, T., Yih, W. & Zweig, G. (2013). *Linguistic Regularities in Continuous Space Word Representations*. NAACL-HLT 2013. [Bağlantı](https://aclanthology.org/N13-1090/)
- Nissim, M., van Noord, R. & van der Goot, R. (2020). *Fair Is Better than Sensational: Man Is to Doctor as Woman Is to Doctor*. Computational Linguistics 46(2), 487–497. [Bağlantı](https://aclanthology.org/2020.cl-2.7/)
- Linzen, T. (2016). *Issues in Evaluating Semantic Spaces Using Word Analogies*. RepEval 2016. [Bağlantı](https://aclanthology.org/W16-2503/)
- Levy, O. & Goldberg, Y. (2014). *Linguistic Regularities in Sparse and Explicit Word Representations*. CoNLL 2014. [Bağlantı](https://aclanthology.org/W14-1618/)
- Pennington, J., Socher, R. & Manning, C. D. (2014). *GloVe: Global Vectors for Word Representation*. EMNLP 2014. [Bağlantı](https://aclanthology.org/D14-1162/)
- Schluter, N. (2018). *The Word Analogy Testing Caveat*. NAACL-HLT 2018. [Bağlantı](https://aclanthology.org/N18-2039/)
- Arora, S., Li, Y., Liang, Y., Ma, T. & Risteski, A. (2018). *Linear Algebraic Structure of Word Senses, with Applications to Polysemy*. TACL 6, 483–495. [Bağlantı](https://aclanthology.org/Q18-1034/)
- Peters, M. E., Neumann, M., Iyyer, M., Gardner, M., Clark, C., Lee, K. & Zettlemoyer, L. (2018). *Deep Contextualized Word Representations*. NAACL 2018. [Bağlantı](https://aclanthology.org/N18-1202/)
- Ethayarajh, K. (2019). *How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings*. EMNLP-IJCNLP 2019. [Bağlantı](https://aclanthology.org/D19-1006/)
