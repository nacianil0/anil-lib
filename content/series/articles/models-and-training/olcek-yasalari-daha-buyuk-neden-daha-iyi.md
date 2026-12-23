---
article_id: article_adf92e93-e5fe-4f69-8b2f-f621b3d8c083
title: "Ölçek Yasaları: Neden \"Daha Büyük\" Çoğu Zaman \"Daha İyi\"?"
slug: olcek-yasalari-daha-buyuk-neden-daha-iyi
category: models-and-training
level: beginner
reading_order: 9
summary: "Eğitim hesabı sabitken modeli büyütmekle veriyi çoğaltmak arasında nasıl seçim yapılır? Kaplan ile Chinchilla reçetelerinin neden ayrıldığını, en iyi bölüşümün nasıl bulunduğunu ve bu eğrilerin nereye kadar güvenilir olduğunu gösterir."
tags:
  - olcek-yasalari
  - guc-yasasi
  - hesap-optimal-egitim
  - chinchilla
  - beliren-yetenekler
content_hash: sha256:9fc57772f29e087886f3c9ecb240a52bf40e690a3d5c395712934cc40966fbd5
classification_version: 1
classification_batch: 1
revised_at: "2026-12-23"
revision_note: "2020 ve 2022 reçetelerinin neden ayrıldığı yeni deneylerle düzeltildi; Llama 3 405B uzun eğitimin örneği olmaktan çıktı; en düşük kaybın neden arada bir yerde olduğu hesapla gösterildi."
---
## Aynı bütçe, iki ayrı kalem

DeepMind 2021'de Gopher adlı bir dil modelini tanıttı: 280 milyar parametre, 300 milyar token'lık eğitim metni. Ertesi yıl aynı miktarda hesapla ikinci bir model eğitti. Chinchilla'nın parametreleri Gopher'ınkinin dörtte biri, okuduğu metin neredeyse beş katıydı. Elli yedi konuluk aynı sınavda küçük olan büyüğü geçti.

Eğitim hesabı iki kaleme birden gider. 8\. makaledeki kuralla toplam işlem kabaca 6 × parametre × token'dır; aynı bütçeyi ya modeli büyütmeye ya veriyi çoğaltmaya harcayabilirsin. Kayıp ikisiyle de düşer. Öyleyse elinde sabit sayıda işlem varken en düşük kaybı hangi paylaşım verir? O paylaşımla eğitmeye hesap-optimal eğitim (compute-optimal training) denir. Cevap, çok sayıda modelin kaybını ölçüp düzenliliği bir formüle dökmekten geliyor. Kaybı hesaba, model boyuna ya da veriye bağlayan böyle bir formülün adı ölçek yasasıdır (scaling law).

## Düz bir çizgi çizen düşüş

Paylaşımı şimdilik bırak, yalnız toplam hesaba bak. Harcadığın hesabı her on katına çıkardığında kayıp sabit bir *miktarla* değil, sabit bir *çarpanla* düşer. Farkı bir örnekle düşün: 2,658'lik bir kayıp "her on katta 0,3" düşseydi dokuzuncu on katta sıfırın altına inerdi; "her on katta yüzde 11 düşer" demek ise kaybın hep küçüldüğünü ama hiç bitmediğini söyler. Böyle bir ilişkiye güç yasası (power law) denir. Jared Kaplan ve arkadaşlarının 2020'de ölçtüğü düşüş bu türdendir.

Sembolle: L = (C_c / C)^α. C harcanan hesaptır. Birimi PF-gün, yani saniyede bir katrilyon işlem yapan bir makinenin bir günlük çalışması; 8,64×10¹⁹ işlem eder. Üs α, her on katta ne kadar kazanacağını söyler; Kaplan ve arkadaşları 0,050 buldu. C_c çizginin yüksekliğini ayarlar: 3,1×10⁸ PF-gün, formülün kaybı 1 nat'a indirdiği hesaptır ve Kaplan'ın ölçtüğü aralığın milyonlarca kat ötesindedir. (Bu eğride C, aynı kayba yığın çok küçük tutularak varılsaydı yetecek en az hesaptır; gerçekten harcanan hesapla çizilen eğride üs 0,057'dir.)

Kaybın birimi nat/token. 5\. makaledeki perplexity ile aynı bilgiyi taşır: perplexity, e ≈ 2,718 sayısının kayıp kadarıncı kuvvetidir. Kaybı 2,658 olan model her adımda yaklaşık 14 eşit olasılıklı seçenek arasında kalmış kadar şaşırır, 1,677 olan yaklaşık 5. Küçük farklarda 0,01 nat, perplexity'de yaklaşık yüzde 1 eder.

Şimdi küçük sayılarla. On katına çıkarmanın çarpanı 10^(−0,050) = 0,8913; yani her on kat hesap, kaybı önceki değerinin yüzde 89,1'ine indiriyor. Formül 1 PF-gün için 2,658 veriyor (hesap makinesinde (3,1×10⁸)^0,05); sonra her satırda 0,8913 ile çarpıyoruz. Son iki sütunda sayıların logaritması var. log₁₀ C, C'ye ulaşmak için 1'i kaç kez 10 ile çarpacağını söyler: 1.000 için 3.

| Hesap C (PF-gün) | Kayıp L (nat/token) | log₁₀ C | log₁₀ L |
|---|---|---|---|
| 1 | 2,658 | 0 | 0,4246 |
| 10 | 2,369 | 1 | 0,3746 |
| 100 | 2,111 | 2 | 0,3246 |
| 1.000 | 1,882 | 3 | 0,2746 |
| 10.000 | 1,677 | 4 | 0,2246 |

Sağdaki iki sütuna dikkat et. log₁₀ C her satırda 1 artarken log₁₀ L her satırda 0,0500 azalıyor ve bu sayı denklemdeki üssün kendisidir. Logaritma çarpmayı toplamaya çevirir: kaybı her seferinde aynı sayıyla çarpmak, logaritmasından her seferinde aynı miktarı çıkarmaktır. Eşit adımla inen şey de düz çizgidir.

![Yan yana iki panel, formülün verdiği aynı beş kayıp değerini gösterir. Solda doğrusal eksende eğri 2,658'den 1,677'ye hızla düşüp yatay bir kuyruğa dönüşür, ilk dört değer sola sıkışır; dikey eksen 1,6'dan başlar. Sağda log-log eksende aynı noktalar eğimi −0,050 olan tek bir doğru üzerindedir; doğrunun ölçülen aralıkta kalan başı düz, uzatılan bölümü kesiklidir.](assets/guc-yasasi-iki-eksen.svg "Şekil 1 — Aynı beş değer, iki ayrı eksen")

Şekil 1'de soldaki doğrusal eksende eğri hızla düşüp yatay bir kuyruğa dönüşüyor ve "iş burada bitti" izlenimi veriyor. Sağdaki log-log eksende aynı değerler bir doğru çiziyor ve düşüşün sürdüğü görülüyor. Bu beş değer formülden geliyor, doğruya oturmaları kaçınılmaz. Kaplan'ın bulgusu, eğitilmiş modellerin ölçülen kayıplarının da böyle bir doğru boyunca dizilmesiydi. O ölçümler, bizim hesabımızla, yaklaşık 14 PF-gün'lük en büyük koşuda biter; tablonun son üç satırı çizginin uzatılmış hâlidir.

Çizgi sonsuza kadar da uzamaz. Formülde toplanan sabit bir terim yoktur, hesap büyüdükçe kayıp sıfıra gider. Oysa dilin kendi belirsizliği vardır; 2\. makaledeki indirgenemez hata buradadır. Kaplan ve arkadaşları eğrinin bir yerde düzleşmek zorunda olduğunu kendileri yazar ve yasanın en geç 10.000 PF-gün, 1,7 nat dolayında kırılacağını kestirir; sayıların bir büyüklük mertebesi oynayabileceğini de ekler. Tablonun son satırı o noktada durur.

Aynı düzenlilik diğer iki eksende de ölçüldü, her biri kendi kaydıyla. Embedding tablosu dışındaki parametre sayısını on katına çıkarmak, veri darboğaz olmadığı sürece, kaybı yaklaşık yüzde 16 düşürüyor. Veriyi on katına çıkarmak, model yeterince büyük olduğu sürece, yüzde 19,6 düşürüyor.

## 2020'nin reçetesi: model veriden hızlı büyüsün

Kaplan, Sam McCandlish ve arkadaşlarının 2020 tarihli incelemesi hakem sürecinden geçmedi, ama alanın yönünü değiştirdi. Düzenliliğin kendisi yeni değildi: Joel Hestness ve arkadaşları 2017'de makine çevirisi, dil modelleme, görüntü işleme ve konuşma tanımada hatanın güç yasasıyla düştüğünü ölçmüştü. Kaplan'ın getirdiği, parametre, veri ve hesabı tek bir tahsis sorusunda birleştirmesiydi. Bazı eğilimler yedi büyüklük mertebesinden fazlasını kapsıyordu. Bu kadar uzun süre düz kalan bir çizgi, milyonlarca dolarlık bir koşunun kaybını çok daha küçük koşulardan önceden kestirme umudu verir.

Çalışma bir de reçete verdi. Sabit bir hesap bütçesinde kaybı en küçük yapan tahsis, parametre sayısı N ve token sayısı D için N ∝ C^0,73 ve D ∝ C^0,27 idi. Üsler bütçenin payları değil, büyüme hızlarıdır: bütçe on katına çıktığında modeli 10^0,73 ≈ 5,4 kat, veriyi 10^0,27 ≈ 1,9 kat büyüt. İki üssün toplamı 1; olması da gerekiyor, çünkü hesap ikisinin çarpımıyla artar ve 5,4 × 1,9 ≈ 10. Pratikteki sonucu açıkça yazılıdır: çok büyük modelleri görece mütevazı miktarda veriyle eğit ve kaybın düşmesi bitmeden çok önce dur.

Çalışmada bundan ayrı, sık alıntılanan ikinci bir ilişki daha vardır: model boyutunu sekiz kat artırdığında aşırı öğrenme cezasından kaçınmak için veriyi kabaca beş kat artırman gerekir. İkisi aynı soruya cevap vermez ve birbiriyle de tutmaz; tahsis üsleriyle sekiz kat model ancak iki kat civarı veri ister. Çalışma bu gerilimi kendi metninde not eder.

## Aynı fatura, dört kat küçük model

İki yıl sonra DeepMind'dan Jordan Hoffmann ve arkadaşları aynı soruyu yeniden sordu ve başka bir cevap aldı. 70 milyon ile 16 milyardan fazla parametre arasında, 5 milyar ile 500 milyar token arasında dört yüzden fazla model eğittiler. Kullandıkları üç yoldan biri soruyu olduğu gibi deneye çeviriyordu: dokuz ayrı bütçe seç, her bütçede farklı boylarda modeller eğit, kaybı model boyuna karşı çiz. Her bütçede bir vadi çıktı; çok küçük modeller de çok büyükler de ortadakilerden kötüydü. Vadilerin dipleri birleştirilince reçete göründü: model boyutu her iki katına çıktığında token sayısı da iki katına çıkmalı.

Ekip öngörüsünü sınadı. Ölçümler, Gopher'ın bütçesi için 40 ile 70 milyar parametre arasında bir modeli gösteriyordu. O bütçeyle 70 milyar parametreli bir modeli 1,4 trilyon token üzerinde eğittiler ve adını Chinchilla koydular. Elli yedi ayrı konudan çoktan seçmeli soru soran MMLU değerlendirmesinde Chinchilla yüzde 67,6 ile Gopher'ın yüzde 60,0'ının 7,6 puan önüne geçti. (Değerler çalışmanın arXiv sürümündeki Tablo 6'dan; özet bölümü 67,5 yazar.) Böyle değerlendirme kümelerinin neyi ölçtüğünü ve neyi ölçemediğini 16\. makalede ele alacağız.

Reçeteyi kendin uygulayabilirsin. Chinchilla'nın tahsisi parametre başına 20 token'a karşılık gelir. Bu oranı kural sayıp D = 20N yazınca toplam hesap C = 6 × N × 20N = 120N² olur. Gopher'ın bütçesi 5,76×10²³ FLOP: N = √(C / 120) = √(4,8×10²¹) ≈ 6,93×10¹⁰, yani yaklaşık 69 milyar parametre; D = 20 × 6,93×10¹⁰ = 1,39×10¹², yani yaklaşık 1,4 trilyon token. Bütçe ile oran verildiğinde model boyu tek bir değere çakılır.

Aynı iki adımı 8\. makaledeki GPT-3'ün 3,14×10²³ FLOP'luk hesabına uygula: 51 milyar parametre ve yaklaşık 1 trilyon token çıkar. Gerçekte GPT-3 175 milyar parametreyle 300 milyar token görmüştü, parametre başına 1,7. Gopher'ınki daha da düşük: 300 ÷ 280 = 1,07. Bu ölçüyle o günün büyük modelleri veri tarafında eksik kalmıştı.

Yaygın bir aktarım hatasını da düzeltelim. Chinchilla makalesi "parametre başına 20 token" diye bir kural yazmaz; kurduğu cümle "model boyutu her iki katına çıktığında token sayısı da iki katına çıkmalı"dır ve 20 sayısı, makalenin kendi tahsisinden ve tablosundan okunur. O tablo Gopher'ın bütçesi için 67 milyar parametre ve 1,5 trilyon token verir (arXiv sürümü, Tablo 3).

![Log-log eksende sabit hesap koşulunu gösteren, sağa doğru alçalan düz bir doğru; yatay eksen parametre sayısı, dikey eksen token sayısı. Solda yukarıda Chinchilla (70 milyar / 1,4 trilyon), sağa doğru Gopher (280 milyar / 300 milyar), en sağda aşağıda Kaplan'ın tahsisi (800 milyar / 120 milyar). Gopher noktası 6ND kestiriminden gelen sapma yüzünden doğrunun biraz altında durur.](assets/sabit-butce-tahsisleri.svg "Şekil 2 — Tek bütçe, üç ayrı tahsis")

Şekil 2 aynı faturanın üç ayrı modelini gösteriyor. Sabit hesap koşulu N ile D'yi çarpımları sabit kalacak biçimde bağlar, bu da log-log eksende düz bir doğrudur. Sağa gittikçe model büyür, veri azalır: Gopher doğrunun veri bakımından yoksul ucuna yakındır, Kaplan'ın reçetesinin önereceği model daha da ötede.

Gopher'ın doğrunun biraz altında durması 6ND'nin kaba bir kestirim olmasındandır. 6 × 280×10⁹ × 300×10⁹ = 5,04×10²³ çıkıyor, oysa makalenin verdiği bütçe 5,76×10²³; yüzde 12,5 fark. Aynı büyüklük mertebesinde, birebir değil.

İki ekip neden farklı cevap aldı? Kaplan bütün modeller için sabit sayıda token ve sabit bir öğrenme oranı çizelgesi kullanmıştı; Hoffmann ve arkadaşları farkı buna bağladı. Tomer Porian ve arkadaşları NeurIPS 2024'teki çalışmalarında Kaplan'ın deneyini yeniden kurup parçalarını tek tek değiştirdi. Çizelgeyi eğitimin uzunluğuna uydurmak pek bir şey değiştirmedi. Fark başka üç ayrıntıdan geliyordu: Kaplan modelin son katmanındaki işlemleri hesaba katmamış, öğrenme oranını sıfırdan yükselten ısınma evresini küçük modellere uzun gelecek biçimde sabit tutmuş, eğitim ayarlarını da model boyuna göre seçmemişti. Bunlar düzeltilince, bütçe büyürken model boyunun büyüme üssü 0,84'ten 0,50'ye indi. 0,50, model ile verinin aynı hızda büyümesi demektir. Soruyu hangi kurulumla sorduğun cevabı değiştirdi.

## Kaybın ikinci ondalık basamağı

Vadinin neden oluştuğunu görmek için kaybı parçalarına ayırmak gerekiyor. Hoffmann ve arkadaşlarının üçüncü yolu ölçümlere bir formül uydurmaktı (istatistikte buna eğri uydurma, curve fitting, denir). Formül kaybı üçe böler: bir taban, modelin küçüklüğünden gelen bir ceza ve verinin azlığından gelen bir ceza. Taban, o metinlerde ve o tokenizer'la, ne kadar büyütürsen büyüt altına inilemeyeceği kestirilen değerdir; Kaplan'ın formülünde eksik olan terim budur. İki ceza da kendi kalemi büyüdükçe küçülür, ama her katlama bir öncekinden az kazandırır.

Şimdi bütçeyi sabit tut ve modeli ikiye katla. Veri yarıya iner, çünkü hesap ikisinin çarpımıdır. Bunu un ile şeker arasında bölünen bir bütçe gibi düşünmek cazip, ama un ile şeker toplanır, model boyu ile token sayısı çarpılır. Model cezası azalır, veri cezası artar; sonucu hangisinin daha çok değiştiği belirler. Gopher'ın bütçesinde hesap şöyle:

| Model (parametre) | Token/parametre | Model cezası | Veri cezası | Kayıp (nat/token) |
|---|---|---|---|---|
| 35 milyar | 78 | 0,104 | 0,059 | 1,980 |
| 70 milyar | 20 | 0,081 | 0,076 | 1,974 |
| 140 milyar | 4,9 | 0,064 | 0,098 | 1,979 |
| 280 milyar | 1,2 | 0,050 | 0,126 | 1,993 |
| 560 milyar | 0,3 | 0,040 | 0,162 | 2,019 |

Bu sayılar ölçüm değil; formülün, sonraki bölümde anlatacağımız yeniden uydurmadan gelen katsayılarıyla yaptığımız hesap (taban 1,817); farkları yuvarlanmamış değerlerden aldık. 35 milyardan 70 milyara çıkarken model cezası 0,022 azalıyor, veri cezası 0,017 artıyor: katlamak kazandırıyor. 140 milyardan 280 milyara çıkarken kazanç 0,014'e inmiş, bedel 0,028'e çıkmış: katlamak kaybettiriyor. Dip bu ikisinin arasında, 70 milyar dolayında ve yassı. Modeli iki kat küçük ya da büyük seçmek 0,005 nat kadar, sekiz kat büyük seçmek 0,044 nat kadar kaybettirir. (280 milyar satırındaki 1,2, 6ND'den geliyor; Gopher'ın gerçek oranı 1,07 idi.)

"Daha büyük" ne zaman "daha iyi"dir, buradan okunuyor. Bütçeyi on katına çıkarırsan aynı formülün dibi yaklaşık 235 milyar parametre ve 4 trilyon token'a kayar. İki ceza kendi kalemi büyürken yaklaşık aynı hızda küçüldüğü için (üsler 0,348 ve 0,366) dengeyi korumak, ikisini aynı oranda büyütmek demektir: model de veri de üç kattan biraz fazla. İki ceza birden küçülür ve kayıp 1,974'ten 1,921'e iner. Bütçesiyle birlikte büyüyen model daha iyidir. Aynı bütçede büyüyen model ise kendi verisinden çalar. Kazanç da giderek pahalılaşır: tabanın üstünde kalan kısmı yarıya indirmek yaklaşık elli kat hesap ister.

Kaplan'ın reçetesi bu vadinin neresinde durur? Gopher'ın bütçesini ona ve Chinchilla'nın oranına ayrı ayrı verdiğimizde şu iki tahsis çıkıyor:

| Kalem | Kaplan (2020) | Chinchilla (2022) |
|---|---|---|
| Bütçe | 5,76×10²³ FLOP | 5,76×10²³ FLOP |
| Model | 800 milyar parametre | 69 milyar parametre |
| Veri | 120 milyar token | 1,39 trilyon token |
| Token/parametre | 0,15 | 20 |

Aynı elektrik faturası, yaklaşık 12 kat farklı model, yaklaşık 12 kat farklı veri. Formülün 2022'de yayımlanan ilk katsayılarıyla Kaplan'ın tahsisi 2,051, Chinchilla'nınki 1,937 nat/token veriyor. Fark 0,114, yani perplexity'de yaklaşık yüzde 12. Bu katsayılarda taban 1,69'dur. Kaplan'ın tahsisinde tabanın üstünde kalan 0,361'in onda dokuzu veri cezasından geliyor: 120 milyar token, 800 milyarlık bir modeli beslemeye yetmiyor.

Aynı ilk katsayılar Gopher ile Chinchilla arasında daha da küçük bir fark öngörüyor: 1,993'e karşı 1,937, yani 0,056. Ölçülen fark da küçük; WikiText-103 adlı test metninde Gopher'ın perplexity'si 7,75, Chinchilla'nınki 7,16, bu da yaklaşık 0,08 nat eder. MMLU'da ise aralarında 7,6 puan vardı. İki model eniyileme yöntemi gibi birkaç ayrıntıda da ayrıldığından puanın tamamı paylaşıma yazılamaz. Yine de kaybın ikinci ondalık basamağında kalan bir fark, bir sınavda puanlarca görünebilir; ne kadar görüneceği göreve ve cetvele bağlıdır.

### İleri okuma notu: iki tahsisin aritmetiği

Kaplan'ın reçetesi yalnızca üsler değil, mutlak bir sayı da verir: en iyi model boyu N = 1,3×10⁹ × C^0,73, burada C PF-gün cinsinden hesaptır. Bütçemiz 5,76×10²³ ÷ 8,64×10¹⁹ = 6.667 PF-gün eder; 6.667^0,73 = 619 ve N = 1,3×10⁹ × 619 ≈ 8,0×10¹¹. Token sayısını hesabın kendisinden çıkarıyoruz: D = C / (6N) = 5,76×10²³ ÷ (6 × 8,0×10¹¹) ≈ 1,2×10¹¹.

Burada bir varsayım var. Kaplan'ın formülündeki C, yığının çok küçük tutulduğu ideal durumda yetecek en az hesaptır; biz bütçenin tamamını o hesap saydık. Çalışmanın veri formülünü kurduğu büyük ve verimli yığınlarla eğitince gerçek fatura bunun iki katıdır. O okumayla aynı bütçe 485 milyar parametre ve 198 milyar token verir. Sonucun yönü değişmez, fark küçülür.

Kayıp formülünün sembolik hâli L(N, D) = 1,69 + 406,4/N^0,34 + 410,7/D^0,28. Kaplan tahsisi için model cezası 406,4 ÷ 11.144 = 0,036, veri cezası 410,7 ÷ 1.265 = 0,325, toplam 1,690 + 0,036 + 0,325 = 2,051. Chinchilla tahsisi için 406,4 ÷ 4.851 = 0,084 ve 410,7 ÷ 2.512 = 0,163, toplam 1,937. Gopher için aynı hesap 1,690 + 0,052 + 0,251 = 1,993 verir. Vadi tablosundaki yeniden uydurulmuş hâli ise 1,8172 + 482,01/N^0,3478 + 2085,43/D^0,3658.

## Yasa mı, en iyi uyan çizgi mi?

Adı "yasa" ama elimizde birkaç yüz noktalı bir saçılım grafiği ve içinden geçirilmiş bir çizgi var. Bu, çizgiyi değersizleştirmez; fizik yasaları da veriye uydurulur. Fizikle koşutluk burada biter. Yerçekimi yasasının altında, ölçülmemiş bölgelerde ne olacağını söyleyen türetilmiş bir teori vardır. Ölçek yasasının ise üssü ölçmeden önce söyleyen, genel kabul görmüş bir teorisi yok; önerilen adaylara 116\. makalede bakacağız. Ölçek yasasının biçimsel statüsü şudur: belirli bir mimari, tokenizer, veri karışımı ve öğrenme oranı çizelgesi kümesi üzerinde tahmin gücü kanıtlanmış ampirik bir regresyondur.

Uydurmanın ne kadar kırılgan olabileceğini Chinchilla'nın kayıp formülü gösterdi. Tamay Besiroglu, Ege Erdil, Matthew Barnett ve Josh You 2024'te bu üçüncü yöntemi, grafiklerden yeniden oluşturdukları veriyle, yeniden üretmeye (replication), yani başka bir ekibin sonucunu bağımsız olarak elde etmeye çalıştı. Yayımlanan katsayılar çıkarılan veriye uymuyor, parametre başına yaklaşık 70 token öneriyor ve çalışmanın kendi ilk iki yöntemiyle çelişiyordu. Yeniden uydurma 20 dolayına döndü.

Nedeni sıradan bir hesap ayrıntısıydı ve özgün çalışmanın yazarlarından biri bunu doğruladı. Uyum hatası veri noktaları üzerinde toplanmak yerine ortalandığı için sayılar çok küçük kalmış, eniyileme programı işin bittiğini sanıp erken durmuştu. Yayımlanan katsayılar ayrıca yuvarlanmıştı. Yeniden uydurulan katsayılarla Kaplan ile Chinchilla tahsisleri arasındaki fark 0,114 yerine 0,063, Gopher ile Chinchilla arasındaki 0,056 yerine 0,026 çıkıyor (bizim hesabımız). Yön aynı kalıyor, büyüklük kabaca yarıya iniyor. Yeniden üretme çalışması hakem sürecinden geçmedi, ama hatanın kaynağı doğrulandığı için sayı gerektiğinde onun katsayılarını kullanmak daha doğru; vadi tablosunu bu yüzden onlarla kurduk.

Peki çizgi ölçülen aralığın dışına uzatılabilir mi? Mimariyi, veriyi ve eğitim tarifini aynı tutarak uzatmanın işe yaradığı örnekler var. OpenAI, GPT-4'ün eğitimde görmediği şirket içi kod üzerindeki son kaybını, koşunun başında, yaklaşık on binde bir ya da daha az hesapla eğitilmiş modellere uydurduğu bir eğriden yüksek doğrulukla kestirdiğini bildirdi. On yıl sonrasını okumak başka bir iş. O zamana mimari, veri ve tarif değişir, elindeki eğri artık başka bir kurulumun eğrisi olur. Kalemlerden biri, veri, ayrıca tükenebilir bir kaynaktır ve eğri onun tükenmesini hesaba katmaz.

### İleri okuma notu: veri duvarı

Chinchilla'nın reçetesi veriyi model boyuyla birlikte büyütmeni istiyor; peki veri biterse? Pablo Villalobos ve arkadaşlarının 2024'te ICML'de yayımlanan konum bildirisi, insanların yazıp herkese açık bıraktığı metnin stokunu katman katman kestiriyor: ham hâliyle yaklaşık 510 trilyon token, niteliklisi yaklaşık 100 trilyon, aynı metni birden çok kez okumanın kazancı da sayılınca yaklaşık 320 trilyon. Llama 3'ün gördüğü 15,6 trilyon bunun yaklaşık yüzde 5'i. Mevcut eğilimler sürerse eğitim kümeleri 2026 ile 2032 arasında, medyan tahminle 2028'de, stokun tamamına yaklaşır. Söylenen şey "veri bitecek" değil, veri kümelerinin stok büyüklüğüne yaklaşacağıdır; güven aralıkları da çok geniştir.

Tekrar okumanın değerini Niklas Muennighoff ve arkadaşlarının NeurIPS 2023'te sunduğu çalışma ölçtü: sabit bütçede aynı veriyi dört epoka kadar tekrar etmek, taze veriye kıyasla kayıpta ihmal edilebilir bir fark yaratıyor. Dördüncüden sonrası değer kaybediyor.

## Amaç değişince reçete de değişir

Chinchilla'nın cevabı belirli bir soruya aittir: verilen eğitim hesabıyla en düşük kayba in. Aynı şeyin öteki yüzü, belirli bir kaliteye en az eğitim hesabıyla varmaktır. Ama model bir kez eğitilir, milyarlarca kez çalıştırılabilir ve her çalıştırmanın maliyeti parametre sayısıyla artar.

Nikhil Sardana ve arkadaşları 2024'te ICML'de bu ikinci faturayı da hesaba ekledi. Sonuç tersine dönüyor: ciddi bir çıkarım talebi bekleyen ekipler modellerini Chinchilla-optimalden daha küçük seçip daha uzun eğitmeli. Örnekleri, 30 milyar parametrelik bir Chinchilla modelinin kalitesini ve ömür boyu 17,5 milyar isteği varsayıyor. Maliyet işlem sayısıyla ölçülünce formül 16 milyar parametre öneriyor ve toplam yüzde 16 düşüyor. Dolarla ölçülünce öneri 8,58 milyar parametre ile 12,1 trilyon token'a, tasarruf yüzde 58'e gidiyor, çünkü cevap yazılırken donanımın çoğu boş bekler ve çıkarımdaki her işlem eğitimdekinden pahalıya gelir. Talep küçülünce kazanç da küçülüyor: 1,5 milyar istekte tasarruf yüzde 17'ye iniyor. Hangi faturayı küçülttüğünü söylemeden "optimal" demenin anlamı yok.

Bu sayılar eğitilmiş bir modelin sonucu değil, formülün öngörüsü ve az önce sorunlu çıkan 2022 katsayılarına dayanıyor. Çalışmanın kendi deneylerinde ölçtüğü şu: kayıp, parametre başına binlerce token'da bile düşmeyi sürdürüyor, ama formülün beklediğinden yavaş.

Llama 3 ailesi iki tercihi yan yana gösterir. 8 milyar parametreli sürüm en az 15 trilyon token gördü, parametre başına yaklaşık 1.900; Meta küçük modellerini bilerek hesap-optimalden çok daha uzun eğittiğini, çünkü böylesinin aynı çıkarım bütçesinde daha iyi sonuç verdiğini yazıyor. 405 milyar parametreli amiral model ise 15,6 trilyon token gördü, parametre başına 38,5, ve hesap-optimale yakın olsun diye bu boyda seçildi. Meta kendi verisinde dibi parametre başına 20 değil, yaklaşık 41 token'da bulmuştu: oran bir sabit değil, veriye ve tarife göre yer değiştiriyor. (Sayılar Meta'nın hakemli olmayan teknik raporundan ve model kartından.) Genel eğilim de uzun eğitim yönünde. Epoch AI'nin hakemli olmayan derlemesine göre, ağırlıkları herkese açık yayımlanan modellerde parametre başına token ortalaması 2022'de on civarındayken 2025'te yaklaşık üç yüze çıktı. Bu derleme yalnız her token'da gerçekten çalışan parametreleri sayıyor; bazı mimarilerde bu, toplamdan çok azdır.

Hesap-optimalin ötesinde eğitmeye aşırı eğitim (overtraining) denir ve bu, 2\. makaledeki aşırı öğrenmeyle aynı şey değildir. Aşırı öğrenmede model eğitim verisini ezberler ve test hatası yükselir; aşırı eğitimde model daha fazla taze veri görür ve kayıp düşmeye devam eder, yalnızca giderek daha yavaş.

2\. makalede kapasite arttıkça test hatasının önce düşüp sonra yükseldiği U biçimli eğriyi görmüştük. Bu makalenin eğrileri neden U çizmiyor? Bütçe eğrilerinin ölçüldüğü koşularda veri boldur, model aynı token'ı ezberleyecek kadar çok görmez ve kayıp baştan sona iner. Veri ekseni ayrıca, bilerek azaltılmış metinle ölçüldü; orada büyük modeller ezberlemeye başladı ve kayıp, yükselmeden önceki en düşük noktasında okundu. U eğrisi kırılmıyor; o eğrinin geçerli olduğu rejimin dışında duruyoruz.

U'nun sağında da bir sürpriz var. Mikhail Belkin ve arkadaşlarının PNAS'ta yayımlanan 2019 tarihli çalışmasında, kapasite modelin eğitim verisini tam ezberlediği noktanın ötesine taşınınca test hatası yeniden düşebiliyordu; desenin adı çift iniş. Alicia Curth ve arkadaşlarının 2023'teki NeurIPS çalışması ise klasik yöntemlerdeki bu görüntünün büyük ölçüde yatay eksende neyin sayıldığına bağlı olduğunu savunuyor; tartışma açık.

Hesap yalnız eğitimde de harcanmaz. Charlie Snell ve arkadaşlarının ICLR 2025'te sözlü sunuma seçilen çalışması, çıkarım anında hesap harcayarak da kazanç sağlanabildiğini ölçtü; bu ekseni 33\. makalede açacağız.

## Aynı eğri, iki cetvel

Ölçek yasası kayıp hakkında konuşur. Kaybın düşmesi, modelin her işte düzgün biçimde iyileştiği anlamına gelir mi? 5\. makalede beliren yetenekleri görmüştük: küçük modellerde hiç görünmeyen, belli bir ölçekten sonra birden ortaya çıkan beceriler. O sıçramaların bir bölümü modelde değil, ölçüm cetvelinde olabilir.

Bir hastayı iki cetvelle ölçtüğünü düşün. Biri derece derece sıcaklık veriyor: 37,2 sonra 37,6 sonra 38,1, pürüzsüz bir tırmanış. Diğeri yalnızca "ateşi var" ya da "yok" diyor ve eşiği 38,0. İkinci cetvele bakan biri ateşin bir anda ortaya çıktığını söyler. Ama bazı görevlerde kullanıcının umursadığı şey gerçekten de eşiğin kendisidir: kod ya derlenir ya derlenmez. Cetvelin keyfî olması, eşikli çıktıyı önemsiz yapmaz.

Dil modelinde eşiğin nereden geldiği hesaplanabilir. Bir görevde token başına kayıp 0,105 nat'tan 0,051 nat'a insin; grafikte gözden kaçacak kadar küçük bir iniş. Kayıp, doğru token'a verilen olasılığın doğal logaritmasının eksi işaretlisidir, yani model doğru token'a ortalama 0,90 yerine 0,95 olasılık vermeye başlamıştır. Cevap yirmi token uzunluğundaysa ve ancak hepsi doğruysa puan alıyorsa bu yirmi olasılık çarpılır: p²⁰ 0,12'den 0,36'ya, yani üç katına çıkar. Sıçrama gerçek; kaynağı, token başına küçük bir iyileşmenin yirmi kez üst üste çarpılmasıdır. Rylan Schaeffer, Brando Miranda ve Sanmi Koyejo'nun 2023'te NeurIPS'te ödül alan çalışmasının çekirdeği bu.

![Yan yana iki panel, aynı altı değeri iki cetvelle okur. Solda sürekli metrik: token başına doğruluk p, ölçek büyüdükçe rampa gibi düzgün yükselir; 0,90 ve 0,95 işaretli. Ortada "yirminci kuvvet" yazılı bir ok sağa gider. Sağda ya-hep-ya-hiç metrik: aynı altı değerin yirminci kuvveti p²⁰ uzun süre sıfıra yapışık kalır, sonra 0,12 ve 0,36'dan geçerek dik yükselir. Değerler örnek olarak seçilmiştir.](assets/ayni-egri-iki-cetvel.svg "Şekil 3 — Aynı altı değer, iki farklı cetvel")

Şekil 3 bunu örnek olarak seçilmiş altı p değeriyle çiziyor; sağ panel soldaki değerlerin yirminci kuvvetidir. Schaeffer ve arkadaşları, BIG-Bench adlı geniş görev kümesinde bildirilen beliren yeteneklerin yüzde 92'sinden fazlasının yalnızca iki metrik altında ortaya çıktığını ve sürekli metriklere geçilince aynı eğrilerin pürüzsüzleştiğini gösterdi.

Cetvel her şeyi açıklamıyor. "Beliren yetenekler" adını ortaya atan Wei ve arkadaşlarının çalışmasının ekinde kayıp, puan yerinde sayarken de düşüyordu; ama üç görevde, puanın fırladığı noktada kayıp eğrisi de kırılıp daha dik inmeye başlıyordu. Bir başka ek, bu üç görevde beliren yeteneklerin hangi değerlendirme metriği kullanılırsa kullanılsın göründüğünü raporluyor. Zhengxiao Du ve arkadaşlarının NeurIPS 2024'teki çalışması ise üçüncü bir çerçeve öneriyor: belirleyici olan model boyutu değil, ön eğitim kaybının belirli bir eşiğin altına inmesi. Tartışmanın nereye kadar açık olduğunu 78\. makalede ele alacağız.

Ölçek yasasından okuyabileceğin şey bu yüzden sınırlıdır. Eğri kaybı öngörür; bir görevdeki başarı, kaybın üstüne konan bir cetvelle okunur.

### Sırada ne var

Ölçek yasaları eğitimin ekonomisini anlatır: bütçe büyüdüğünde modelin ve verinin birlikte büyümesi gerektiğini ve karşılığında kaybın ne kadar düşeceğini. Artık elinde eğitilmiş bir model var, ama bu makale boyunca ondan tek bir kelime bile çıkmadı. Model her adımda 5\. makaledeki gibi bir dağılım üretiyor: "Bugün hava çok ___" için "güzel" önde, "sıcak" ve "soğuk" hemen peşinde. O dağılımdan bir metin nasıl çıkar ve aynı soruya iki kez farklı cevap vermesinin sebebi nedir?

## Kaynakça

- Kaplan, J., McCandlish, S., Henighan, T., Brown, T. B., Chess, B., Child, R., Gray, S., Radford, A., Wu, J. & Amodei, D. (2020). *Scaling Laws for Neural Language Models*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2001.08361)
- Hestness, J., Narang, S., Ardalani, N., Diamos, G., Jun, H., Kianinejad, H., Patwary, M., Yang, Y. & Zhou, Y. (2017). *Deep Learning Scaling is Predictable, Empirically*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/1712.00409)
- Hoffmann, J., Borgeaud, S., Mensch, A., Buchatskaya, E., Cai, T., Rutherford, E., de Las Casas, D., Hendricks, L. A., Welbl, J., Clark, A. ve ark. (2022). *An empirical analysis of compute-optimal large language model training*. Advances in Neural Information Processing Systems 35 (NeurIPS 2022). [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/c1e2faff6f588870935f114ebe04a3e5-Abstract-Conference.html) · arXiv sürümü: [Bağlantı](https://arxiv.org/abs/2203.15556)
- Porian, T., Wortsman, M., Jitsev, J., Schmidt, L. & Carmon, Y. (2024). *Resolving Discrepancies in Compute-Optimal Scaling of Language Models*. NeurIPS 2024. [Bağlantı](https://arxiv.org/abs/2406.19146)
- Besiroglu, T., Erdil, E., Barnett, M. & You, J. (2024). *Chinchilla Scaling: A Replication Attempt*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2404.10102)
- OpenAI (2023). *GPT-4 Technical Report*. Sağlayıcı teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2303.08774)
- Villalobos, P., Ho, A., Sevilla, J., Besiroglu, T., Heim, L. & Hobbhahn, M. (2024). *Position: Will We Run Out of Data? Limits of LLM Scaling Based on Human-Generated Data*. ICML 2024 konum bildirisi, PMLR 235, s. 49523–49544. [Bağlantı](https://proceedings.mlr.press/v235/villalobos24a.html)
- Muennighoff, N., Rush, A. M., Barak, B., Le Scao, T., Tazi, N., Piktus, A., Pyysalo, S., Wolf, T. & Raffel, C. (2023). *Scaling Data-Constrained Language Models*. NeurIPS 2023 (sözlü sunum). [Bağlantı](https://arxiv.org/abs/2305.16264)
- Sardana, N., Portes, J., Doubov, S. & Frankle, J. (2024). *Beyond Chinchilla-Optimal: Accounting for Inference in Language Model Scaling Laws*. ICML 2024. [Bağlantı](https://proceedings.mlr.press/v235/sardana24a.html)
- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783) · Model kartı: [Bağlantı](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md)
- Epoch AI (2025). *Training open-weight models is becoming more data intensive*. Epoch AI veri notu (hakemli değildir; araştırma kuruluşu derlemesi). [Bağlantı](https://epoch.ai/data-insights/training-tokens-per-parameter)
- Belkin, M., Hsu, D., Ma, S. & Mandal, S. (2019). *Reconciling Modern Machine-Learning Practice and the Classical Bias–Variance Trade-off*. PNAS. [Bağlantı](https://www.pnas.org/doi/10.1073/pnas.1903070116)
- Curth, A., Jeffares, A. & van der Schaar, M. (2023). *A U-turn on Double Descent: Rethinking Parameter Counting in Statistical Learning*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/aec5e2847c5ae90f939ab786774856cc-Abstract-Conference.html)
- Snell, C., Lee, J., Xu, K. & Kumar, A. (2025). *Scaling LLM Test-Time Compute Optimally Can be More Effective than Scaling Parameters for Reasoning*. ICLR 2025 (sözlü sunum). [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1b623663fd9b874366f3ce019fdfdd44-Abstract-Conference.html)
- Schaeffer, R., Miranda, B. & Koyejo, S. (2023). *Are Emergent Abilities of Large Language Models a Mirage?* NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/adc98a266f45005c403b8311ca7e8bd7-Abstract-Conference.html)
- Wei, J. ve ark. (2022). *Emergent Abilities of Large Language Models*. Transactions on Machine Learning Research. [Bağlantı](https://openreview.net/forum?id=yzkSU5zdwD)
- Du, Z., Zeng, A., Dong, Y. & Tang, J. (2024). *Understanding Emergent Abilities of Language Models from the Loss Perspective*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/5f1eee2509599faeeb3570a887016a64-Abstract-Conference.html)
