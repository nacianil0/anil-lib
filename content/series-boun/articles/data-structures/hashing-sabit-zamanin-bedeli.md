---
article_id: article_62b07642-f73f-403f-bf5e-c24609bac6e1
title: "Hashing: Sabit Zamanın Bedeli"
slug: hashing-sabit-zamanin-bedeli
category: data-structures
level: advanced
reading_order: 14
summary: "Bir anahtarı ötekilerle kıyaslamadan bulmak mümkün mü, karşılığında ne ödenir? Yazı, karşılaştırarak aramanın sınırından başlayıp hash tablosunun çakışmayı nasıl yönettiğini ve “sabit zaman” sözünün hangi koşullarda tuttuğunu gösterir."
tags:
  - hashing
  - hash-tablosu
  - cakisma
  - yuk-faktoru
  - evrensel-hash
content_hash: sha256:a72af7b510ad989d6e541f545390a2d43b49c3d72a9dec4cdd48fde56daa11de
classification_version: 1
classification_batch: 4
revised_at: "2026-12-24"
revision_note: "Rastgele seçilen evrensel hash fonksiyonunun beklenen süreyi yalnız zincirlemede sabit tuttuğu, doğrusal denemede yetmediği düzeltildi. Zincirleme de doldukça yavaşlar."
---
## Çakışma olunca ne yapıyoruz?

Bir milyon kullanıcı arasından birini bulmak için dengeli bir arama ağacı yirmi kadar kayda bakar. Hash tablosu ise kullanıcının anahtarından bir hücre numarası hesaplar, o hücreye gider ve çoğu zaman bir iki kayda bakıp bitirir. Kullanıcı sayısı bin katına çıksa da, tablo onunla birlikte büyütüldüğü sürece, bu sayı değişmez.

Pürüz, iki farklı anahtarın aynı numarayı alabilmesidir. Numarayı hesaplayan işleve hash fonksiyonu, tablonun her hücresine de kova (bucket) denir. Olası anahtarların sayısı hücre sayısından büyük olduğu sürece hiçbir hash fonksiyonu birebir olamaz. Bu yüzden sorulacak doğru soru "çakışma olur mu?" değil, **"çakışma olunca ne yapıyoruz ve maliyeti ne?"** sorusudur.

Ondan önce bir soru daha var: ağaç neden yirminin altına inemiyor? Cevabı, hash tablosunun neyi değiştirdiğini gösterir. Tablo daha hızlı karşılaştırmaz; gideceği yeri karşılaştırarak bulmayı bırakır ve anahtarın kendisinden bir **adres hesaplar**.

## Karşılaştırma modelinin duvarı

**Karşılaştırma modelinde (comparison model)** algoritmanın öğeler hakkında öğrenebileceği tek şey, iki öğe hakkında sorduğu bir karşılaştırma sorusunun ("k < x mi?", "k = x mi?") evet ya da hayır cevabıdır. Öğeler kara kutudur; içlerine bakılmaz, üzerlerinde aritmetik yapılmaz. Sıralı dizide ikili arama, ikili arama ağacı ve dengeli arama ağacı bu modelde çalışır.

Bu modeldeki **her** algoritmayı tek bir nesneyle temsil edebiliriz: **karar ağacı (decision tree)**. İç düğümler yapılan bir karşılaştırmayı, iki dal karşılaştırmanın iki olası sonucunu, yapraklar ise algoritmanın verebileceği çıktıları gösterir. Kökten bir yaprağa giden yol, algoritmanın belirli bir girdideki çalışmasıdır ve o yolun uzunluğu yapılan karşılaştırma sayısıdır.

Alt sınır üç adımda çıkar. **Birinci adım:** n öğe saklıyorsak arama işleminin en az n + 1 farklı çıktısı vardır (n öğeden her biri ya da "yok") ve her çıktı için en az bir yaprak gerekir. **İkinci adım:** karşılaştırmanın iki sonucu olduğu için ağaç ikilidir. Her yeni soru yolların sayısını en çok ikiye katlar; yüksekliği h olan ağacın en fazla 2^h yaprağı olur. En az n + 1 yaprak için h ≥ log₂(n + 1) olmalıdır. İkili arama ağaçları makalesinde kurduğumuz ⌈log₂(n + 1)⌉ − 1 sınırı aynı fikrin düğüm sayısıyla yazılmış hâlidir; eksi bir, yaprak yerine düğüm saymaktan gelir. **Üçüncü adım:** en kötü durumdaki karşılaştırma sayısı en uzun kök–yaprak yolunun uzunluğudur, yani yükseklik.

Sonuç: **karşılaştırma modelinde hiçbir arama algoritması en kötü durumda logaritmadan hızlı olamaz.** Bir milyon öğe için bu en az 20 karşılaştırma demektir, çünkü 2¹⁹ = 524.288 yaprak bir milyon bir çıktıya yetmez. Sıralı dizide ikili arama ve dengeli arama ağacı bu sınırla aynı mertebede çalışıyordu; daha akıllı bir ağaç bulmak mertebeyi değiştirmez.

Ortalamaya sığınmak da kurtarmaz. Bir milyon anahtarın her biri eşit sıklıkta aranıyor olsun. 20 soru derinliğinde 2²⁰ = 1.048.576 yer vardır, 48.576'sı fazladır. En iyi ağaç bu fazlalık sayesinde 48.576 anahtarı 19 soruda bulur, kalan 951.424'ü 20 soru ister. Kendi hesabımla ortalama 19,95 eder.

Duvarı aşmanın yolu ispatın içinde yazılı. Yükseklik logaritmik çıktı, çünkü her adım yalnız iki yöne ayrılıyordu. Bir adımda ayrılabildiğin yön sayısına **dallanma çarpanı (branching factor)** denir; onu sabit olmaktan çıkarabilirsek sınır düşer. B-ağacı bunu yapmamıştı: bir blok okuyunca yüz yöne ayrılıyordu, ama hangi yöne gideceğini bloğun içinde yine karşılaştırarak buluyordu. Azalan, okunan blok sayısıydı. Gerçekten kırmak için tek adımda n yönden birine gidebilen bir işlem gerekiyor ve karmaşıklık makalesindeki RAM modeli böyle bir işlem veriyor: **diziye indisle erişim sabit zamanlıdır.**

Şekil 1'de iki tarafta bir adımın kaç yöne ayrıldığına bak.

![Dikey çizgiyle ayrılmış iki yarı. Solda karar ağacı: kökte "k küçüktür x₁?" sorusu, evet ve hayır dalları; altında "k eşittir x₂?" ve "k küçüktür x₃?" soruları, en altta olası çıktıları gösteren dört yaprak. Notta dallanma çarpanı 2 iken yüksekliğin en az log₂(n+1) olduğu yazıyor. Sağda doğrudan erişim dizisi: "anahtar k" kutusundan çıkan "indis = k" oku, 0'dan u − 1'e numaralı hücrelerden k numaralı olana iniyor; şeridin altındaki ölçü çizgisi u hücreyi gösteriyor. Notlarda dallanma çarpanının u olduğu, erişimin sabit zamanlı ve karşılaştırmasız olduğu, bedelinin u hücrelik yer olduğu, on harfli isimlerde isim başına 1 bitle yaklaşık 17,6 TB ettiği yazıyor. En altta: karşılaştırma yalnızca yön seçer, adres hesabı hedefi doğrudan bulur.](assets/karsilastirma-duvari.svg "Şekil 1 — Karar ağacı ile doğrudan erişim dizisi: dallanma çarpanı neyi değiştirir")

## Doğrudan erişim dizisi ve alan sorunu

En kaba çözüm, her öğeye {0, …, u − 1} aralığında benzersiz bir tam sayı anahtar verip öğeyi bir dizinin k numaralı hücresinde saklamaktır. Anahtar tek bir makine sözcüğüne sığıyorsa aramak, eklemek ve silmek tek indisleme işlemidir: en kötü durumda sabit zaman. Karşılaştırma yapılmadığı için alt sınır ihlal edilmiş olmaz; **model değişmiştir.** Bu yapının adı **doğrudan erişim dizisidir (direct access array)**.

Bedeli yerdir: dizi, saklanan öğe sayısı n kadar değil, u hücre kadardır ve başta hepsinin boşaltılması gerekir. Anahtarların on harfli isimler olduğunu düşün: 26¹⁰ = 141.167.095.653.376 olası isim var ve her isim için tek bir bit ayırsan bile yaklaşık 17,6 terabayt yer gerekir. Oysa uygulamanda belki birkaç bin isim vardır.

u, n'den pek büyük değilse burada durabilirsin. Çalışan numaraların 1 ile 50.000 arasındaysa, hücre başına 8 baytlık bir işaretçiyle dizi 400 kilobayt tutar. Anahtar zaten bir indise benziyordur ve hash'e gerek yoktur. Hash, n küçükken u devasa olduğunda gerekir; yapacağı iş **u'yu n mertebesine indirgemektir.**

## Hash fonksiyonu ve kaçınılmaz çakışma

**Hash fonksiyonu (hash function)** h, {0, …, u − 1} anahtar uzayını {0, …, m − 1} indis uzayına götürür ve aynı anahtara hep aynı sayıyı verir; vermeseydi eklediğin anahtarı bir daha bulamazdın. m, saklanan öğe sayısı n ile aynı mertebede seçilir. Elde edilen küçük diziye **hash tablosu (hash table)**, h(k) değerine de k anahtarının **hash'i** denir.

Anahtar tam sayı değilse önce tam sayıya çevrilir. Dizgilerde yaygın yol, karakterleri bir tabanın basamakları gibi okumaktır. Java 31 tabanını kullanır: "Aa" için karakter kodlarıyla 65 · 31 + 97 = 2.112 bulur. Bu hesap her karakteri okur, yani anahtar uzadıkça süre de uzar. "Sabit zaman" sözü yalnız sürenin kayıt sayısıyla büyümediğini söyler.

m < u olduğu sürece h birebir **olamaz**: daha büyük sonlu bir kümeden daha küçüğüne birebir fonksiyon yoktur. Yani olası anahtarlar arasında h(a) = h(b) olan a ≠ b her zaman vardır. İki farklı anahtarın aynı hücreye gitmesine **çakışma (collision)** denir. Kaynağı kötü seçilmiş bir fonksiyon değil, güvercin yuvası ilkesidir.

Bu yargı olası bütün anahtarlar içindir. Tabloya koyduğun altı anahtar yedi hücreye çakışmadan sığabilir: 10, 22, 4, 28, 5, 6 anahtarlarının 7'ye bölümünden kalanlar 3, 1, 4, 0, 5, 6'dır. Ama hangi anahtarların geleceğini bilmiyorsan buna güvenemezsin, çünkü çakışma sandığından erken gelir. Sayma makalesindeki doğum günü hesabını 365 gün yerine 1.000 hücreyle yaparsan, rastgele düşen 38 anahtarda en az bir çakışma olasılığı yarıyı geçer; tablonun yüzde 96'sı o sırada boştur. Tasarım kararı bu yüzden **çakışma çözümünü ve maliyetini seçmektir.**

## İki çakışma çözümü

**Zincirleme (chaining).** Her hücrede, oraya düşen öğelerin tümünü tutan bir yapı sakla; tipik olarak bir bağlı liste. Arama iki adımdır: hash'i hesapla, sonra o zincirdeki anahtarları aradığınla tek tek karşılaştır. İkinci adım atlanamaz, çünkü aynı hash aynı anahtar demek değildir. Eklerken de önce zincire bakar, anahtar yoksa ucuna bağlarsın. Asıl iş bakmaktır; süresi zincirin uzunluğuna bağlıdır.

**Açık adresleme (open addressing).** Ayrı bir yapı hiç kullanma; öğeleri tablonun kendi hücrelerinde tut ve hücre doluysa belirli bir kurala göre başka bir hücreye bak. En basit kuralın adı **doğrusal denemedir (linear probing)**: bir sonraki hücreye, sonra bir sonrakine bak, sona gelince 0'dan sürdür. Her deneme üç sonuçtan birini verir: aranan anahtar bulunur (arama biter), boş bir hücreye rastlanır (öğe yok, arama biter) ya da farklı bir anahtar görülür ve denemeye devam edilir.

Anahtarlar sırayla 10, 22, 31, 4, 15, 28, tablo boyutu m = 7 ve hash fonksiyonu h(k) = k mod 7 olsun. Hash değerleri sırasıyla 3, 1, 3, 4, 1, 0'dır: 10 ile 31 çakışıyor, 22 ile 15 çakışıyor. Şekil 2'de 4 anahtarını iki tabloda da bul; yalnız birinde kendi hücresinde duruyor.

![Üstte h(k) = k mod 7 ve ekleme sırası yazıyor: 10, 22, 31, 4, 15, 28. Solda zincirleme: 0 numaralı hücrede 28; 1'de 22 ve ona bağlı 15; 3'te 10 ve ona bağlı 31; 4'te 4; 2, 5 ve 6 boş. Sağda doğrusal deneme: 0'dan 5'e kadar hücrelerde sırayla 28, 22, 15, 10, 31, 4 var, 6 boş. Üç kesikli ok, dolu hücreye düşen anahtarın sonraki boş hücreye kaydığını gösteriyor; 0–5 arası kesintisiz dolu bölge öbeklenme diye etiketli. Alt satırlar: zincirlemede ek işaretçi maliyeti var, silme kolay; doğrusal denemede işaretçi yok, silme yolu koparabilir. Maliyeti belirleyen tek sayı yük faktörü, alfa = n / m.](assets/cakisma-cozumu.svg "Şekil 2 — Aynı anahtarlar, iki çakışma çözümü: zincirleme ve doğrusal deneme")

Zincirlemede her anahtar kendi hash'inin gösterdiği hücrede kalır. Doğrusal denemede ise ekleme sırası önemlidir: 10, 3 numaralı hücreye, 22, 1 numaralı hücreye girer. 31'in yeri olan 3 dolu olduğu için 4'e, 4'ün yeri olan 4 de dolu olduğu için 5'e kayar. 15, dolu 1'den 2'ye kayar, 28 ise 0'a girer. Sonuçta 4 anahtarı, hash'i kimseyle çakışmadığı hâlde yerinden olmuştur, çünkü 31 oraya kaymıştı.

Yan yana dolu hücreler bir öbek (cluster) oluşturur, bu birikmeye de **öbeklenme (clustering)** denir. Öbek kendini büyütür. Yalnız 10 ve 22 varken 1 ve 3 doludur; rastgele düşen yeni bir anahtar 4 numaralı hücreye 2/7 olasılıkla yerleşir (hash'i 3 ya da 4 ise), 5 numaralı hücreye ise 1/7 olasılıkla. Öbek uzadıkça sıradaki anahtarın ona rastlama olasılığı artar ve rastlayan her anahtar onu bir hücre daha uzatır.

Bu tabloda 21'i arayan 21 mod 7 = 0'dan başlar, yedi hücrenin hepsini gezer ve yalnız 6 numaralı hücre boş olduğu için durur. Olmayan bir anahtarı arayan ancak boş hücrede durabildiğinden, tablo boyutu saklanan öğe sayısından **büyük olmak zorundadır**.

Aynı kural silmeyi tehlikeli yapar. 10'u silip 3 numaralı hücreyi boşalttın; şimdi 31'i ara. Arama 3'ten başlar, daha ilk adımda boş hücre görür ve "yok" der. Oysa 31, 4 numaralı hücrede duruyor. Bunun iki çaresi var. Silinen hücreye "burada bir şey vardı" işareti (tombstone) koyabilirsin; silme ucuz olur, ama işaretli hücre aramayı durdurmadığı için işaretler biriktikçe arama uzar ve tablonun arada bir yeniden kurulması gerekir. Ya da öbeğin geri kalanını yeniden yerleştirirsin: 31 3'e, 4 de 4'e döner. Tablo temiz kalır, silme pahalılaşır.

Zincirlemede silmek için düğümü zincirden çıkarman yeter. Buna karşılık her düğüm bir işaretçilik ek bellek ister. Tablo doldukça zincirler yükle orantılı uzar; yavaşlar ama birden patlamaz. Doğrusal deneme işaretçi ödemez ve yan yana hücrelere baktığı için önbelleği iyi kullanır, fakat bu üstünlük tablo yeterince boş kaldıkça sürer.

## Yük faktörü: maliyeti belirleyen tek sayı

Önce bir varsayım koyalım: her anahtar, ötekilerden bağımsız olarak, m hücrenin her birine eşit olasılıkla düşsün. Buna **düzgün hash varsayımı (uniform hashing assumption)** denir. Her hücreye bir anahtar düşeceğini söylemez: 1.000 anahtarı 1.000 hücreye böyle atarsan ortalama 368 hücre boş kalır, bazılarında ikişer üçer anahtar birikir.

Bu varsayım altında maliyeti belirleyen tek büyüklük vardır: **yük faktörü (load factor)** α = n / m. Ama iki yöntemde farklı okunur.

**Zincirlemede** α, zincir başına ortalama öğe sayısıdır ve 1'den büyük olabilir. Tabloda olmayan bir anahtarı aradığında rastgele bir hücreye düşersin; oradaki zincirin beklenen (expected) uzunluğu, yani aynı deney çok kez yapılsa çıkacak ortalaması, α = n/m'dir. Kayıtlı bir k anahtarının zinciri ise daha uzundur: k'nin kendisi bir öğedir, diğer n − 1 anahtarın her biri de 1/m olasılıkla aynı hücreye düşer. Beklenen uzunluk 1 + (n − 1)/m olur. Fark örnekte de görünür: hücre başına 6/7 ≈ 0,86 anahtar varken, altı anahtarın kendi zincirleri 2, 2, 2, 1, 2, 1 uzunluktadır ve ortalamaları 1,67'dir.

n = m seçersen kayıtlı anahtarın zinciri 2 − 1/n, yani neredeyse 2 öğe uzunluktadır. Aradığın her zaman zincirin sonunda durmadığı için ortalama bakılan öğe daha azdır, yaklaşık 1,5. m'yi n ile aynı mertebede tuttuğun sürece α sabit kalır ve işlemler sabit mertebede biter.

**Açık adreslemede** α, tablonun doluluk oranıdır ve 1'den **küçük olmak zorundadır**. Her deneme rastgele bir hücreye gitseydi boş hücreye 1 − α olasılıkla rastlardın ve ortalama 1/(1 − α) deneme yeterdi. Doğrusal denemede öbekler bunu bozar: uzun öbeğe hem daha sık düşersin hem de düşünce daha uzun yürürsün. İsabetsiz aramanın formülündeki kareyi bu çifte cezanın izi olarak okuyabilirsin: ½(1 + 1/(1 − α)²). İsabetli aramada formül ½(1 + 1/(1 − α)) olur; bir anahtarı bulmak onu eklerken attığın adımları yineler ve o sırada tablo daha boştu. İki formül Knuth'un sonucudur, burada ispatlamıyoruz; tablo büyüdükçe yaklaşılan ortalamaları verirler.

| α | isabetli arama | isabetsiz arama / ekleme | öbeklenme olmasaydı isabetsiz arama |
|---|---|---|---|
| 0,25 | 1,17 | 1,39 | 1,33 |
| 0,50 | 1,50 | 2,50 | 2,00 |
| 0,75 | 2,50 | 8,50 | 4,00 |
| 0,90 | 5,50 | 50,50 | 10,00 |
| 0,95 | 10,50 | 200,50 | 20,00 |
| 0,99 | 50,50 | 5.000,50 | 100,00 |

**Açık adreslemede maliyet doluluğa doğrusal değil, patlayarak bağlıdır.** Yarıya kadar dolu bir tabloda ekleme ortalama 2,5 denemedir, yüzde 90 dolulukta yaklaşık 50. Yüzde 99 dolulukta bu sayı, kendi hesabımla, 1.000 hücrelik tabloda bile 350'yi geçer; çok büyük tabloda beş bine yaklaşır. "Belleği tam kullanalım" içgüdüsü burada tam olarak yanlıştır.

Bu yüzden α'yı bir bandın içinde tutar, n büyüdükçe m'yi büyütürsün. Sedgewick ve Wayne'in doğrusal deneme kodu tabloyu yarı dolulukta ikiye katlar; Java'nın zincirleme kullanan HashMap'i, Aralık 2026'daki koduna göre, ayar değiştirmezsen 0,75'te büyür. Büyütmek hücreleri kopyalamak değildir, çünkü hücre numarası m'ye bağlıdır: 10'un yeri 7 hücrede 3'tü, 14 hücrede 10'dur. Her anahtarın yerini yeniden hesaplarsın.

Muhasebesi dinamik dizideki gibidir: yeniden kurma pahalıdır ama seyrek yapılır ve maliyeti aradaki bütün işlemlere yayılır. Tek bir ekleme bütün tabloyu taşıyabilir; sabit kalan, işlem başına beklenen amortize (amortized) maliyettir. Küçültme eşiğini büyütme eşiğinden ayırmak burada da zorunludur, yoksa eşiğin iki yanında gidip gelen bir işlem dizisi garantiyi bozar. Sedgewick ve Wayne'in kodu bu yüzden ancak doluluk sekizde bire inince küçültür.

## Ortalama sabit zaman hangi varsayıma dayanır?

"Hash tablosunda arama sabit zamanlıdır" cümlesi eksiktir. Yukarıdaki hesapların hepsi düzgün hash varsayımına dayandı ve o varsayım bir teorem değil, bir modeldir. Anahtarların kendi düzeni onu bozabilir, anahtarları bilerek seçen biri de.

Tam sayılar için en bilinen fonksiyon **bölme yöntemidir (division method)**: h(k) = k mod m. 8'er 8'er artan 100 anahtarı 128 hücreye koyarsan yalnız 16 hücre dolar, çünkü 8 ile 128'in ortak böleni kalanları da 8'in katı yapar. 127 hücren olsaydı aynı anahtarlar 100 ayrı hücreye giderdi. m'nin anahtarların adımıyla ortak böleni olmamalı; asal m bunu neredeyse her adım için sağlar. 2'nin kuvveti olan m ise ikilik yazımın yalnız son bitlerini, 10'un kuvveti olan m yalnız son basamaklarını okur. Onun için anahtarı olduğu gibi kullanıyorsan m genellikle bu kuvvetlerden uzak bir asal seçilir.

İyi seçilmiş m de anahtarları seçen birine karşı korumaz. k mod 7 kullandığını bilen biri 3, 10, 17, 24, 31 gönderir; beşi de 3 numaralı hücreye düşer. Fonksiyonu değiştirmek yetmez, çünkü **sabit** her h için böyle bir küme vardır: u olası anahtar m hücreye dağılınca güvercin yuvası ilkesine göre bir hücreye en az u/m tanesi düşer. 32 bitlik anahtarlar ve 1.000 hücreyle bu, tek hücre için dört milyondan çok aday demektir. Karmaşıklık makalesinde ortalama durumun bir dağılım varsayımı taşıdığını görmüştük; girdiyi sen seçmiyorsan o varsayımı savunamazsın.

Bu saldırı gerçek kitaplıklara da yapılabilir. Java'da "BB" dizgisi 66 · 31 + 66 = 2.112 eder, yani "Aa" ile aynı değeri alır; bu iki parçayı art arda dizerek hash'i aynı olan binlerce dizgi üretebilirsin. Java, Java 8'den beri kalabalıklaşan hücreyi dengeli ağaca çevirip en kötü durumu doğrusaldan logaritmiğe indiriyor. Python ise dizgi hash'ini her çalıştırmada değişen, önceden bilinemeyen bir değerle karıştırıyor.

Python'ın yaptığı, kuramın önerdiği çarenin bir akrabasıdır: **hash fonksiyonunu önceden belli etme, tabloyu kurarken rastgele seç.** Seçim bir kez yapılır, sonra hep o h kullanılır; aynı anahtar yine her seferinde aynı hücreye gider. İçinden rastgele seçtiğin h, iki farklı anahtarı en çok 1/m olasılıkla çakıştırıyorsa bu fonksiyon ailesine **evrensel (universal)** denir. Bilinen bir örneği, u'dan büyük bir p asalı için h_{a,b}(k) = ((a·k + b) mod p) mod m biçimindeki fonksiyonlardır; a ve b {0, …, p − 1} aralığından seçilir ve a sıfır olamaz.

Neden 1/m? k ile j iki farklı anahtar olsun; mod m alınmadan önce k'nin sayısına r, j'ninkine s diyelim. p asal ve u'dan büyük, a da sıfırdan farklı olduğu için r ile s farklıdır. Bu iki sayıdan a ile b tek biçimde geri bulunur: mod p'de a = (r − s)/(k − j), b = r − a·k. Demek ki p(p − 1) tane (a, b) seçimi, p(p − 1) tane farklı (r, s) çiftine bire bir karşılık gelir ve her çift eşit olasılıkla çıkar.

Çakışma ancak sondaki mod m adımında doğabilir. r ne olursa olsun, s'nin alabileceği p − 1 değerden en çok (p − 1)/m tanesi r ile aynı hücreye düşer, çünkü aynı hücrenin sayıları m'er m'er aralıklıdır.

Küçük bir sayımla da görebilirsin: 10 ile 31, k mod 7'de her zaman çakışır. p = 37 ve m = 7 alıp a ile b'nin 36 · 37 = 1.332 seçimini tek tek denediğimde yalnız 160'ında, yani yüzde 12'sinde çakıştılar; sınır 1/7, yaklaşık yüzde 14'tür. Rastgele b'yi atıp yalnız a'yı seçersen eşit olasılık bozulur: 29 ile 36, a'nın 36 değerinin 8'inde, yani yüzde 22'sinde çakışır.

Öteki her anahtar zincire en çok 1/m olasılıkla katıldığı için, kayıtlı bir anahtarın zinciri için bulduğumuz 1 + (n − 1)/m, düzgün hash varsayımına gerek kalmadan bir üst sınır olur. Aynı p ve m ile yukarıdaki kötü niyetli 3, 10, 17, 24, 31 kümesinde bir anahtarın beklenen zinciri 5'ten 1,48'e iner.

**Beklenti artık girdiler üzerinden değil, hash fonksiyonu seçimi üzerinden alınıyor.** Yani garanti girdinin "tipik" olmasına bağlı değildir. Zincirlemede, düşman anahtarları seçse bile, senin hangi h'yi seçtiğini bilmediği sürece beklenen maliyet sabittir.

Doğrusal denemede bu aile tek başına yetmez. Orada yolunu yalnız seninle aynı hücreye düşenler değil, komşu hücrelere düşenler de uzatır; iki anahtarın çakışma olasılığını sınırlamak öbekleri sınırlamaz. Pagh, Pagh ve Ružić, bu aileyle bile eklemelerin ortalama maliyetini log n ile büyüten anahtar kümeleri olduğunu ispatladı. Orada daha güçlü bir rastgelelik gerekir: aynı makaleye göre herhangi beş anahtarın hash'i düzgün ve birbirinden bağımsızsa beklenen maliyet yine sabittir.

En kötü durum ise iki yöntemde de değişmedi: kötü şansla bütün anahtarlar aynı hücreye düşebilir ve arama doğrusal olur. Baştaki duvara dönersek, doğrudan erişim dizisi onu en kötü durumda da aşar. Hash tablosu ortalamada aşar, en kötü durumda dengeli ağacın gerisine düşer.

## Hash tablosunun pahalıya cevapladığı sorular

Hash tablosu **sırayı yok eder**: yakın anahtarları tablonun uzak hücrelerine dağıtır. "Fiyatı tam 150 lira olan ürünler" sorusu bir hücreye gider. "Fiyatı 100 ile 200 lira arasında olanlar" (aralık sorgusu, range query), "bu fiyattan sonraki en ucuz ürün" (ardıl) ya da "en ucuz ürün" soruları ise bütün tabloyu taratır, çünkü cevabın hangi hücrede olduğunu söyleyen bir hesap yoktur. Bütün anahtarları küçükten büyüğe dökmek için onları ayrıca sıralaman gerekir.

Dengeli arama ağacı en küçük, en büyük, ardıl ve öncülü logaritmik zamanda bulur. Aralık sorgusu buna yalnızca aralıktaki öğe sayısı kadar iş ekler, sıralı dolaşmanın tamamı doğrusal zaman alır. Üstelik ağaç bu süreleri en kötü durumda da tutar. Seçimi iki soru belirler: sıralı işlemlere ihtiyacın var mı, tek tek her işlemde en kötü durum garantisine ihtiyacın var mı?

## Mülakatta nasıl görünür

"Hash tablosunda arama ne kadar sürer?" sorusuna tek başına "O(1)" yazmak, bu yazının bütün koşullarını atlamaktır. Zincirleme için tam cevap şudur: anahtarlar düzgün ve bağımsız dağılıyorsa beklenen süre O(1 + α)'dır; n/m sabit tutulursa O(1) olur. En kötü durumda bütün anahtarlar aynı hücrededir ve süre Θ(n)'dir.

**Çözerken** hash değerlerini ayrı bir satıra yaz, sonra anahtarları verilen sırayla yerleştir. Şekil 2'deki altı anahtarı ters sırayla eklersen doğrusal denemede 28, 15, 22, 31, 4, 10 dizilişi çıkar; o da doğrudur, bu yüzden kullandığın sırayı belirt.

**İspatlarken** evrensel ailedeki zincir sonucunu gösterge rastgele değişkenleriyle (indicator random variable) kur. k'den farklı her kayıtlı anahtar j için Xⱼ, j ile k çakışıyorsa 1, çakışmıyorsa 0 olsun. Zincirin uzunluğu 1 + ΣXⱼ'dir. Her Xⱼ'nin beklenen değeri çakışma olasılığıdır, yani en çok 1/m. Toplamın beklenen değeri beklenen değerlerin toplamı olduğundan sonuç en çok 1 + (n − 1)/m çıkar. Bu son adım Xⱼ'lerin bağımsız olmasını gerektirmez; kâğıtta bunu belirt, çünkü evrensellik bağımsızlık sözü vermez.

### Sırada ne var

Karar ağacını "bu anahtar nerede?" sorusu için kurduk ve n + 1 yaprak saydık. Aynı ağaca "bu n öğenin sırası ne?" diye sorarsan kaç yaprak gerekir?

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 4: Hashing — karşılaştırma modeli ve karar ağacı kurulumu; aramanın en az n + 1 yaprak gerektirmesi ve yüksekliğin ⌈lg(n + 1)⌉ − 1 ile alttan sınırlanması; sabitten büyük dallanma çarpanı ihtiyacı; doğrudan erişim dizisi, O(u) alan maliyeti ve on harfli isimler için 26¹⁰ ≈ 17,6 TB örneği; m < u olduğunda güvercin yuvası ilkesiyle hiçbir hash fonksiyonunun birebir olamayacağı; zincirleme ile açık adresleme ayrımı; bölme yönteminin sezgisel oluşu ve m'nin 2'nin ve 10'un kuvvetlerinden uzak asal seçilmesi; u ≫ n iken her sabit hash fonksiyonunun O(n) uzunlukta zincir üreten bir girdi kümesi bulunması; evrensel aile h_{a,b}(k) = ((ak + b) mod p) mod m, çakışma olasılığının 1/m ile sınırlı olması ve kayıtlı bir kᵢ anahtarının h(kᵢ) hücresindeki zincirin beklenen uzunluğunun en fazla 1 + (n − 1)/m çıkması; düzgün hash varsayımı; yük faktörü sabit tutulduğunda beklenen ve amortize sabit zaman. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 3.4 (Hash Tables) — hash aramanın iki parçası (hash fonksiyonu ve çakışma çözümü); tam sayılar için modüler hashing ve M'nin asal seçilmesi; dizgilerin bir tabana göre sayı gibi okunması; iyi bir hash fonksiyonunun üç gereği (belirlenimci, ucuz, düzgün dağıtan); düzgün hashing varsayımı (Varsayım J); ayrık zincirlemede zincir uzunluğunun N/M ile orantılı olması (Önerme K ve Özellik L); doğrusal denemenin tanımı ve üç olası sonucu; yük faktörünün α = N/M olarak tanımı ve açık adreslemede birden küçük olma zorunluluğu; N = αM için ortalama deneme sayısının isabetli aramada ≈ ½(1 + 1/(1 − α)), isabetsiz arama ve eklemede ≈ ½(1 + 1/(1 − α)²) olması (Önerme M); sabit ve bilinen bir hash fonksiyonu için aynı hash değerini veren anahtarların toplu hâlde üretilebilmesi; doğrusal deneme kodunda silinen hücreden sonraki öbeğin yeniden yerleştirilmesi, tablonun yarı dolulukta ikiye katlanması ve sekizde bir dolulukta yarıya indirilmesi. Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/34hash/)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 11. bölüm (Hash Tables — doğrudan erişim tabloları, zincirlemeli hash tabloları ve 11.2'deki analiz, hash fonksiyonları, açık adresleme). MIT Press, 2022. [Bağlantı](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- OpenJDK. *java.util.HashMap* kaynak kodu — varsayılan yük faktörü 0,75 (Aralık 2026'da okundu). [Bağlantı](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/HashMap.java)
- OpenJDK. *JEP 180: Handle Frequent HashMap Collisions with Balanced Trees* — çok çakışmalı hücrede bağlı liste yerine dengeli ağaç kullanılması ve en kötü durumun O(n)'den O(log n)'e inmesi. [Bağlantı](https://openjdk.org/jeps/180)
- Python Software Foundation. *The Python Language Reference*, "Data model", `__hash__` — dizgi hash değerlerinin her çalıştırmada değişen, tahmin edilemeyen bir değerle karıştırılması ve bunun kötü niyetli girdilere karşı yapılması. [Bağlantı](https://docs.python.org/3/reference/datamodel.html)
- Pagh, A., Pagh, R. & Ružić, M. *Linear Probing with Constant Independence* — ((ax + b) mod p) mod r ailesiyle doğrusal denemede eklemelerin beklenen toplam maliyetini n log n mertebesine çıkaran anahtar kümeleri (Teorem 1); beşli bağımsızlığın sabit beklenen maliyete yetmesi. [Bağlantı](https://arxiv.org/abs/cs/0612055)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE250 — Data Structures and Algorithms* (katalog tanımı "Hashing" başlığını içerir). Boğaziçi Üniversitesi. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe250/)
