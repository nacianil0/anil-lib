---
article_id: article_431a796e-732b-4c24-98e9-4c4a966ca75f
title: "Asimptotik Analiz: Tanımlar ve İspatlı Karşılaştırma"
slug: asimptotik-analiz-tanimlar-ve-ispatli-karsilastirma
category: algorithms
level: advanced
reading_order: 17
summary: "3n² + 100n + 10 neden n² gibi büyür de n² neden n gibi büyümez? Büyüme iddialarını ispatlamaya ve çürütmeye yarayan tanımı kurar, aynı tanımın küçük girdilerde neden sustuğunu gösterir."
tags:
  - asimptotik-analiz
  - big-o
  - theta
  - omega
  - alt-sinir
  - karar-agaci
content_hash: sha256:caa88e39ac5bd0131f2c3ad5679cdba6dcc81ca35b10f7009c06556f533c3f49
classification_version: 1
classification_batch: 5
revised_at: "2026-12-24"
revision_note: "n tane O(1)'in toplanamayacağı ve O'nun hep sağda durduğu söyleniyordu; ikisi de yanlıştı. Tanımdaki eşiğin nedeni ve log₂ n ile n^0,1'in kesiştiği yer de düzeldi."
---
## Sezgiden tanıma

Bir algoritma n boyutlu girdide 3n² + 100n + 10 adım atıyor olsun. Buna "n² gibi büyür" deriz. Oysa n = 10'da atılan 1.310 adımın 1.000'i 100n teriminden gelir; 3n² yalnızca 300 adımdır. n² sözünü haklı kılan her neyse, küçük girdide görünmüyor.

Karmaşıklık yazısında Big-O'yu "yeterince büyük n'den sonra f, g'nin sabit bir katını aşmaz" diye tarif etmiştik. Bu tarif iki yeri açık bırakıyor: n ne zaman yeterince büyüktür ve o sabit ne zaman seçilir?

Tanım iki boşluğu da kapatır ve "hangisi hızlı büyür" tartışmasını bir eşitsizliğe çevirir. Göz kararı verilen cevabı denetleyemezsin; eşitsizlik ise ya tutar ya tutmaz.

## Big-O'nun formal tanımı

f ve g, girdi boyutu n = 1, 2, 3, … için birer sayı veren iki fonksiyon olsun. g negatif değer almasın; sıfır olabilir, örneğin n · log₂ n, n = 1'de sıfırdır.

**Tanım.** f(n) = O(g(n)) demek, **öyle bir c > 0 sabiti ve öyle bir n₀ eşiği vardır ki**, her n ≥ n₀ için |f(n)| ≤ c · g(n) demektir.

Yani O bir **üst sınırdır (upper bound)**: eşikten sonra f, g'nin c katını aşamaz. **c sabiti**, sabit çarpanları (constant factor) görmezden gelmeyi sağlar. 100n² her n'de n²/2'nin 200 katıdır; c = 200 bu katı karşılar ve 100n² = O(n²/2) olur. Sabiti bilerek bırakırız: aynı algoritma iki kat hızlı bir makinede çalışınca süresi bir sabitle çarpılır, bunun sınıfı değiştirmesini istemeyiz. **n₀ eşiği (threshold)** pozitif bir tam sayıdır ve ondan önceki girdileri iddianın dışında bırakır. **Mutlak değer**, f'nin negatif değer aldığı durumları kapsar; adım sayıları negatif olmadığı için maliyetlerde fark etmez.

Tanımın en kolay atlanan parçası niceleyicilerin sırasıdır ve **bu sıra değiştirilemez.** Tanım "**bir c vardır ki her n için**" der. Sırayı ters çevirip "**her n için bir c vardır ki**" dersen her n'ye ayrı bir c seçme hakkın olur. O zaman n² = O(n) de tutardı: c = n alırsın ve n² ≤ c · n her n'de doğru çıkar. g(n) pozitif olduğu sürece aynı oyun her fonksiyon çiftinde işler, çünkü c yerine |f(n)|/g(n) oranından büyük bir sayı koyman yeter. Hiçbir çifti dışarıda bırakmayan bir iddia da hiçbir bilgi taşımaz.

Doğru sırada c ve n₀, **n'den bağımsız** olarak, en baştan bir kez seçilir ve eşikten sonrasının tamamı için çalışmak zorundadır. Tanımı yazarken bu bağımsızlığı açıkça söyle; "sabit bir kat" demek, sabitin n'den önce seçildiğini söylemez.

## Tanımdan yürüyen iki ispat

**Olumlu ispat.** İddia: 3n² + 100n + 10 = O(n²).

Tanım senden iki sayı istiyor: iddianın **tanığı (witness)** olacak bir c ve bir n₀. En kısa yol, her terimi en büyük kuvvete büyütmektir. n ≥ 1 iken n ≤ n² ve 1 ≤ n² olduğundan 100n ≤ 100n² ve 10 ≤ 10n²'dir. Toplarsak:

3n² + 100n + 10 ≤ 3n² + 100n² + 10n² = 113n².

c = 113 ve n₀ = 1 iddiayı ispatladı. Daha küçük bir c istersen küçük terimlerin ezilmesini beklemen gerekir. n ≥ 10 alalım. O bölgede 100n ≤ 10n² olur, çünkü iki tarafı n'ye bölünce 100 ≤ 10n kalır. Yine n ≥ 10 için 10 ≤ n²'dir:

3n² + 100n + 10 ≤ 3n² + 10n² + n² = 14n².

c = 14 ve n₀ = 10 da bir tanıktır. Sayıyla denetleyelim. n = 10'da sol taraf 1.310, sağ taraf 1.400; eşitsizlik tutuyor. n = 9'da sol taraf 1.153, sağ taraf 1.134; tutmuyor. Yani c = 14 ile eşik 10'dan öne çekilemez.

c küçüldükçe eşik uzaklaşır: c = 4 için n₀ = 101, c = 3,1 için 1.001 gerekir. c = 3'te ise hiçbir eşik yetmez, çünkü 3n²'nin üstünde her zaman 100n + 10 kalır. Tanım "vardır" dediği için bu ikililerden tek birini bulmak yeterlidir; en iyi tanığı aramak gerekmez.

Burada c = 113 alınca eşiğe gerek kalmadı, iddia n = 1'den başladı. Eşikten her zaman böyle vazgeçemezsin. n · log₂ n + 5 = O(n · log₂ n) iddiasında n = 1 yaz: sol taraf 5, sağ taraf c · 0 = 0. Hangi c'yi alırsan al bu kapanmaz. n ≥ 2'de ise c = 3,5 yeter. Tanımdaki eşik, hiçbir sabitin kurtaramadığı baştaki girdiler içindir.

3n² + 100n + 10 gibi, n'nin kuvvetlerinin sabit katlarından oluşan toplamlara polinom (polynomial) denir. Terimleri büyütme yolu hepsinde işler: bir polinom, en büyük kuvvetinin O'sudur.

**Olumsuz ispat.** İddia: n² = O(n) **değildir**.

Önce neyi göstermen gerektiğini yaz. Tanım "öyle bir c ve n₀ vardır ki her n ≥ n₀ için" diyordu. Değili iki niceleyiciyi de çevirir: **hangi c'yi ve hangi n₀'ı verirsen ver, öyle bir n ≥ n₀ vardır ki** n² > c · n olur. Karşındaki kişi c ile n₀'ı söyler, sen onları bozan bir n bulursun.

n pozitif olduğu için n² ≤ c · n eşitsizliğinin iki tarafını n'ye bölebilirsin; geriye n ≤ c kalır. Demek ki aradığın n'nin iki işi var: n₀'dan küçük olmamak ve c'yi aşmak. n = maks(n₀, ⌈c⌉ + 1) ikisini birden yapar; ⌈c⌉, c'den küçük olmayan en küçük tam sayıdır. Biri sana c = 100, n₀ = 3 verirse n = 101 seçersin: 10.201 > 10.100. Verilen her ikili için böyle bir n bulunduğuna göre hiçbir ikili tanık olamaz.

Aynı ispat çelişkiyle de yazılır: bir tanık olsaydı her n ≥ n₀ için n ≤ c olurdu, seçtiğimiz n bunu bozar.

"O değildir" iddialarının hepsi bu yolla kapanır: verilen her c ve n₀'a karşı, eşikten sonra c katını aşan en az bir n göster. f/g oranının sürekli büyümesi gerekmez, sınırsız olması yeter. Çift n'lerde n², tek n'lerde 0 olan fonksiyon da bu yüzden O(n) değildir.

## Ω ve Θ: alt sınır ve sıkı sınır

Big-O yalnızca yukarıdan sınırlar. n = O(n²) doğrudur, ama n karesel büyümez. Aşağıdan tutan bir gösterim de gerekir.

**Tanım.** f(n) = Ω(g(n)) demek, öyle bir c > 0 ve n₀ vardır ki her n ≥ n₀ için f(n) ≥ c · g(n) demektir. Yani Ω bir **alt sınırdır (lower bound)**.

**Tanım.** f(n) = Θ(g(n)) demek, hem f = O(g) hem de f = Ω(g) demektir. Açık yazılışıyla: öyle c₁, c₂ > 0 sabitleri ve öyle bir n₀ vardır ki her n ≥ n₀ için c₁ · g(n) ≤ f(n) ≤ c₂ · g(n). Yani Θ, f'yi g'nin iki sabit katı arasına **sıkıştırır**; adı bu yüzden **sıkı sınırdır (tight bound)**.

Ana örneğin alt sınırı tek satırdır: 3n² + 100n + 10 ≥ 3n², çünkü attığımız terimler pozitif. Alttan 3, üstten 113, ikisi de n = 1'den başlıyor; demek ki fonksiyon Θ(n²)'dir. İki eşik farklı olsaydı n₀ olarak büyüğünü alırdın. 2n ile n + log₂ n de bu kadar kolay yerleşir: her n ≥ 1 için ikisi de n ile 2n arasındadır, yani Θ(n)'dir.

n² − 1000n'de atılan terim negatif olduğu için alt sınır kendiliğinden gelmez. Fonksiyon n = 1000'e kadar pozitif bile değildir. Ama n ≥ 2000 iken 1000n ≤ n²/2 olur ve geriye en az n²/2 kalır. Üstten de n²'yi aşmaz: c₁ = 1/2, c₂ = 1, n₀ = 2000 ile Θ(n²).

Şekil 1'de kesikli çizginin soluna bak.

![Yatay eksende n, dikey eksende maliyet olan bir grafik. Başlıkta f(n) eşittir Θ(g(n)) ve iki sabit, bir eşik, eşiğin solunda hiçbir iddia yazıyor. Orijinden iki doğru çıkıyor: daha dik olanı c₂ · g(n), daha yatık olanı c₁ · g(n) etiketli. Koyu f(n) eğrisi ikisinin arasından yükseliyor. Eksende n₀ etiketli dikey kesikli bir çizgi var; çizginin sağında iki doğrunun arasındaki bant renkli, solundaki bölge soluk. Çizginin solunda f eğrisi bir süre c₂ · g(n) doğrusunun üstüne çıkıyor. Altta iki not: eşiğin solunda f üst sınırın üstüne çıkabilir, tanım orayı kapsamaz; üst eğri tek başına O, alt eğri tek başına Ω, ikisi birden Θ](assets/o-omega-theta.svg "Şekil 1 — O, Ω ve Θ: iki sabit, bir eşik ve eşiğin solunda hiçbir iddia")

Orada f, üst sınırın üstüne çıkıyor ve bu tanımı bozmuyor; çünkü tanım yalnızca n ≥ n₀ için konuşur. Asimptotik gösterim (asymptotic notation) küçük girdiler hakkında **hiçbir şey söylemez**.

## Limit testi ve küçük harfli akrabalar

Tanık aramanın kısa bir yolu, iki fonksiyonun oranına bakmaktır. n büyüdükçe f(n)/g(n) bir sayıya istediğin kadar yaklaşıp orada kalıyorsa o sayıya oranın **limiti (limit)** denir.

Ana örneği n²'ye böl: 3 + 100/n + 10/n². n büyüdükçe son iki terim erir ve oran 3'e iner. 3'e yaklaşan bir oran bir yerden sonra 1,5 ile 6 arasından çıkmaz; burada bu yer n = 34'tür. Bu iki sayı aradığın c₁ ile c₂, 34 de eşiktir. Limit **pozitif ve sonlu** bir L olduğunda aynı şey L/2 ile 2L için geçerlidir, dolayısıyla f = Θ(g)'dir.

Limit **0** ise f'nin büyüme mertebesi (order of growth) g'ninkinden düşüktür; buna **f(n) = o(g(n))** denir ve "küçük o" (little-o) diye okunur. Oran her sayıyı aşıp bir daha altına inmiyorsa limit **sonsuzdur** ve f daha yüksek mertebedendir: **f(n) = ω(g(n))**, "küçük omega" (little-omega).

Büyük O ile küçük o'nun farkı yine niceleyicidedir. O, **öyle bir c vardır ki** der. o ise **hangi c > 0 verilirse verilsin** eşitsizliğin tuttuğu bir eşik ister. 1000n ile n²'yi dene: c = 1 için eşik 1.000, c = 0,01 için 100.000'dir. c küçüldükçe eşik uzaklaşır ama hep vardır, demek ki 1000n = o(n²). 3n² için c = 2 dersen hiçbir eşik bulunmaz; 3n², O(n²)'dir ama o(n²) değildir. Bu yüzden o(g), O(g)'nin içindedir ama Θ(g) ile kesişmez: Θ, f'nin bir yerden sonra c₁ · g'nin altına inmemesini ister, o ise c₁/2 katın bile altına inmesini.

Karşılaştırmaların çoğu şu üç sonuca iner:

- **Kuvvet ile kuvvet.** 0 ≤ a < b iken nᵃ = o(nᵇ). Oran 1/n^(b−a)'dır ve paydası sınırsız büyür.
- **Kuvvet ile üstel.** a > 1 iken her b için nᵇ = o(aⁿ). n¹⁰ ile 2ⁿ'yi al ve n'yi bir artır. 2ⁿ iki katına çıkar; n¹⁰ ise (1 + 1/n)¹⁰ katına çıkar ve bu çarpan 1'e iner, n = 25'te 1,48'dir. Yani n = 25'ten sonra n¹⁰/2ⁿ oranı her adımda en az dörtte bir küçülür ve 0'a gider. Başka bir a ile b'de adım çarpanı (1 + 1/n)^b / a'dır ve 1/a'ya yaklaşır. a > 1 olduğu için bu çarpan bir yerden sonra 1'den küçük sabit bir sayının altında kalır ve oran yine 0'a gider. a 1'e yakınsa küçülme daha geç başlar ve daha yavaş ilerler.
- **Logaritma ile kuvvet.** Her ε > 0 için log n = o(nᵋ), yani logaritma her kuvvetten yavaş büyür. n = 2ᵐ yaz: log₂ n = m, n^ε = (2^ε)ᵐ olur. Soru bir öncekine döndü: m'nin birinci kuvveti ile tabanı 1'den büyük bir üstel. 2'nin iki kuvveti arasında kalan n'lerde logaritma m'yi en çok 1 aşar, n^ε de (2^ε)ᵐ'nin altına inmez; sonuç değişmez.

Testin bir sınırı var: oran bir sayıya yaklaşmak zorunda değildir. f(n) = n · (2 + (−1)ⁿ) fonksiyonu tek n'lerde n, çift n'lerde 3n değerini alır. f(n)/n oranı 1 ile 3 arasında gidip gelir ve limiti yoktur. Yine de f = Θ(n)'dir: c₁ = 1, c₂ = 3 ve n₀ = 1 tanımı doğrudan sağlar. Θ, oranın iki sabit arasında kaldığını söyler; tek bir sayıya yaklaşması gerekmez. Limit testi **yeterli** bir koşuldur, gerekli değildir. Limit yoksa tanıma dönersin.

## Bir borcu kapatalım: log₂(n!) neden Ω(n log n)?

Sıralama yazısındaki **karar ağacı (decision tree)** argümanı, karşılaştırarak çalışan bir algoritmayı ikili ağaç olarak görüyordu. Her iç düğüm bir karşılaştırma, her yaprak bir olası çıktıdır. Bir girdide yapılan karşılaştırmalar kökten yaprağa inen bir yoldur; ağacın yüksekliği de en kötü girdideki karşılaştırma sayısıdır. n öğe n! farklı sırada gelebilir ve her sıra ayrı bir yeniden dizme ister; bu yüzden ağacın en az n! yaprağı olur. O yazı buradan sonra iki adımı hızlı geçmişti: "en az L yapraklı bir ikili ağacın yüksekliği en az log₂ L'dir" ve "log₂(n!) en az n log n mertebesindedir".

**Birinci parça bir sayma lemmasıdır.** Yüksekliği h olan bir ikili ağacın en fazla 2ʰ yaprağı vardır. İspat, ağaçlar yazısındaki yapısal tümevarımdır (structural induction). h = 0 ise ağaç tek düğümdür ve 1 = 2⁰ yaprağı vardır. h > 0 ise kökün iki alt ağacının yüksekliği en fazla h − 1'dir, dolayısıyla her biri en fazla 2ʰ⁻¹ yaprak taşır ve toplam 2ʰ'yi aşmaz. Alt ağaçlardan biri boşsa yaprağı yoktur; h − 1'den kısaysa sınırı daha da küçüktür. Logaritma artan bir fonksiyon olduğu için L ≤ 2ʰ eşitsizliğinin iki tarafına uygulanabilir: log₂ L ≤ h. Yani L yaprak gereken yerde **yükseklik en az log₂ L'dir**.

**İkinci parça asimptotiktir.** Sıralama yazısı log₂(n!) ≥ (n/2) · log₂(n/2) bulmuş ve buna Ω(n log n) demişti. Eşitsizlik, n! çarpımının **en büyük yarısını** almaktan gelir: n, n − 1, …, ⌈n/2⌉ çarpanlarının her biri en az n/2'dir ve bunlardan en az n/2 tane vardır, dolayısıyla n! ≥ (n/2)^(n/2). Yarıyı almak çarpanların sayısını da büyüklüğünü de n ile orantılı bırakır. Logaritma, çarpanlardaki ikiye bölmeyi yalnızca −1'e indirir: log₂(n!) ≥ (n/2) · (log₂ n − 1).

Geriye bu −1 ile baştaki 1/2'nin sınıfı bozmadığını göstermek kalıyor; bunu tanık yapar. n ≥ 4 iken log₂ n ≥ 2'dir, dolayısıyla log₂ n − 1 ≥ (log₂ n)/2 olur ve log₂(n!) ≥ (n/4) · log₂ n çıkar. c = 1/4 ve n₀ = 4 ile **log₂(n!) = Ω(n log n)**.

Üst sınır daha kolaydır: n! çarpımının her çarpanı en fazla n olduğu için n! ≤ nⁿ ve log₂(n!) ≤ n · log₂ n. İkisi birlikte **log₂(n!) = Θ(n log n)** verir.

Sayılar tanıklarla uyuşuyor. n = 10⁶ için alt sınır (n/4) · log₂ n = 4.982.892, log₂(n!) = 18.488.885, üst sınır n · log₂ n = 19.931.569. Bu hesap benim; n!'i kurmadım, 1'den bir milyona kadar sayıların logaritmalarını topladım.

İki parçayı birleştir: yalnız karşılaştırarak sıralayan hiçbir algoritma bütün girdilerde n log n mertebesinin altında kalamaz, çünkü n ≥ 4 iken en kötü girdide en az (n/4) · log₂ n karşılaştırma yapar. Sayma sıralaması öğeleri birbiriyle karşılaştırmadığı için bu sınıra girmez.

## Sabitler ne zaman yalan söyler

O(n²) yazdığında maliyetin kendi sabitleri görünmez olur; n² de 1000n² de aynı sınıftadır. Oysa hangi algoritmanın hangi girdide daha az iş yaptığını o sabitler belirler.

1000n ile n²'yi karşılaştır. Asimptotik olarak 1000n daha yavaş büyür, çünkü 1000n = o(n²). Ama iki fonksiyon n = 1000'de kesişir; n = 100 iken 1000n = 100.000 ve n² = 10.000, yani n² on kat küçüktür. Girdilerin hep 1000'in altında olduğu bir uygulamada asimptotik olarak daha iyi olan algoritma her seferinde daha çok iş yapar. Genel hâliyle c · n ile n², n = c'de kesişir: sabitler büyüyünce kesişim noktası kayar.

Kesişim noktası tanımdaki n₀ ile aynı şey değildir. n₀'ı ispatı yazan seçer ve c'yi büyütünce küçülür: c = 1000 alırsan 1000n = O(n²) iddiası n = 1'den başlar. Kesişim ise iki maliyetin gerçekten eşitlendiği girdidir. "Biri O(n), öteki O(n²)" bilgisinden okunmaz; iki maliyetin sabitlerini bilmen ya da ölçmen gerekir.

Kesişim çok uzakta da olabilir. log₂ n = o(n^0,1) doğrudur, ama n = 10¹⁵'te log₂ n ≈ 49,8 iken n^0,1 ≈ 31,6'dır. Kuvvet logaritmayı kalıcı olarak ancak n ≈ 5 × 10¹⁷'de geçer (kendi hesabım); 10²⁰'ye gelindiğinde fark açılmıştır: 66,4'e karşı 100. 5 × 10¹⁷ öğe, öğe başına tek bayt saysan bile yaklaşık 500 petabayt eder. Google'ın petabayt ölçekli sıralama denemelerinin en büyüğü (2012) 50 petabayttı. Asimptotik sıralama doğru kalır, ama karşılaşacağın girdilerin hiçbirinde görünmeyebilir.

Şekil 2'nin solunda, kesişimden önce altta kalan eğri n²'dir. Sağdaki merdivenin tepesinde n! durur, çünkü n bir artınca 2ⁿ hep 2 ile, n! ise yeni n ile çarpılır.

![İki bölümlü bir şema. Solda 1000n ile n² nerede kesişir başlıklı, dikey ekseni adım sayısı, yatay ekseni n olan bir grafik: 1000n doğrusu ile n² eğrisi, n eşittir 1000 etiketli kesikli çizgide kesişiyor; kesişimin solunda n², sağında 1000n altta. Sağda büyüme sınıfları merdiveni: aşağıdan yukarıya sabit, log n, kök n, n, n log n, n², n³, 2ⁿ ve n!; yanında yukarı bakan bir ok ve yukarı çıktıkça daha hızlı büyür yazısı. Altta üç satır: kuvvet, logaritma ve üstel için küçük o sonuçları; n eşittir 100 iken 1000n yüz bin, n² on bin; n üzeri 0,1'in log₂ n'yi son kez n yaklaşık 5 çarpı 10 üzeri 17'de geçtiği](assets/buyume-siniflari-ve-kesisim.svg "Şekil 2 — Sabitlerin gizlediği kesişimler ve büyüme sınıflarının merdiveni")

Asimptotik sınıf, algoritma seçiminin **birinci** kriteridir ama tek kriteri değildir. Sıralama yazısındaki kütüphanelerin küçük parçalarda eklemeli sıralamaya geçmesi bundandır: karesel ama sabiti küçük olan yöntem orada kesişimin solundadır.

## Beş klasik hata

Bu beş hatanın her biri tanımın bir parçasını unutmaktan çıkar: sınırın yönünü, sabitin n'den bağımsız olmasını, ilişkinin tek yönlü olduğunu ya da hangi fonksiyondan söz edildiğini.

**"En az O(n²)" demek.** O(n²)'nin içinde n² de var, n de, 1 de; hepsi en çok n² gibi büyür. "En az O(n²)" bu yüzden "en az bunlardan biri kadar" demektir ve adım atan her algoritma için doğrudur. Hiçbir şeyi dışlamadığı için bir şey de söylemez. Alt sınır söylemek istiyorsan Ω(n²) yaz.

**4ⁿ = O(2ⁿ) sanmak.** 4, 2'nin iki katı olduğu için fark sabit bir çarpan gibi görünür. Oysa 4ⁿ / 2ⁿ = 2ⁿ'dir ve hiçbir c bunu örtemez; n = 20'de oran 1.048.576 olur. 2ⁿ⁺¹ ise 2 · 2ⁿ'ye eşittir, yani O(2ⁿ)'dir. Üsse eklenen sabit bir çarpana iner; üssü çarpan sabit tabanı değiştirir, 2²ⁿ = 4ⁿ gibi.

**Ortak sabiti olmayan O(1)'leri toplamak.** Şöyle bir "ispat" kurulabilir: 1 + 2 + ⋯ + n toplamında her terim bir sayıdır, her sayı O(1)'dir, n tane O(1) de O(n) eder. Sonuç yanlıştır; toplam n(n + 1)/2 = Θ(n²)'dir, n = 100 için 5.050. Suç n tane terim toplamakta değil. Her turda en çok beş işlem yapan bir döngü n turda en çok 5n işlem yapar ve gerçekten O(n)'dir, çünkü tek bir c = 5 bütün turları örter. Buradaki i'inci terim ise i'nin kendisidir: hangi c'yi seçersen seç, ondan büyük ilk i onu aşar. "Bir c vardır ki her i için" yerine "her i için bir c vardır" denmiş, tanımdaki sıra bozulmuştur.

**Eşitlik işaretini ciddiye almak.** f = O(g) yazımında "=" bir denklik değildir. O(g) bir fonksiyon **sınıfıdır** ve söylenen f ∈ O(g)'dir. Simetrik sanırsan 2n = O(n) ile n = O(n)'den n = 2n'ye varırsın. Eşitlik yalnız soldan sağa okunur: 2n = O(n) yazılır, O(n) = 2n yazılmaz. Gösterim bir toplamın içindeyse "o sınıftan bir fonksiyon" diye oku. Birleştirmeli sıralamanın T(n) = 2T(n/2) + Θ(n) bağıntısı, birleştirmenin n mertebesinde bir iş tuttuğunu söyler. n² + O(n) = O(n²) de aynı biçimde okunur: soldaki O(n) yerine o sınıftan hangi fonksiyonu koyarsan koy, toplam O(n²)'dir.

**O ile en kötü durumu karıştırmak.** Bir algoritmanın adım sayısı n'nin tek bir fonksiyonu değildir; aynı n'de girdiden girdiye değişir. En iyi, en kötü ya da ortalama durumu seçmek bu sayılardan bir fonksiyon yapar; O, Ω ve Θ o fonksiyona konan sınırın türünü söyler. Eklemeli sıralama bin öğeyi sıralı bulursa 999, ters sıralı bulursa 499.500 karşılaştırma yapar (kendi hesabım). En iyi durumu Θ(n), en kötü durumu Θ(n²)'dir; ikisi de sıkı sınırdır. Durumu söylemezsen bütün girdiler için ancak O(n²) ve Ω(n) diyebilirsin. Ortalama durumun da kendi sınırı olur: hızlı sıralamada en kötü durum Θ(n²), ortalama Θ(n log n)'dir. Eksiksiz cümle iki bilgiyi birden taşır: "bu algoritmanın en kötü durum maliyeti Θ(n log n)'dir."

## Mülakatta nasıl görünür

Big-O'yu tanımlayan bir cevap üç şeyi göstermelidir: iki tanık (c ve n₀), eşitsizliğin yönü ve niceleyicilerin sırası. Yazılı sınavın konu listesinde veri yapıları ve algoritmalar başlığı CMPE250 dersine bağlanır; Aralık 2026 itibarıyla o dersin izlencesinde ikinci hafta algoritma analizine ayrılmıştır.

İki fonksiyonu karşılaştırırken önce oranın limitini dene, limit yoksa tanıma dön. Soru "hangisini kullanayım" ise kesişimi de yaz: 1000n ancak n 1000'i geçince kazanır. Kâğıtta deneyebileceğin üç iş:

- **Açıkla.** O(n²) olan bir algoritma neden n² adım atmak zorunda değildir? O bir üst sınırdır; hep n adım atan bir algoritma da O(n²)'dir. n²'ye alttan da bağlamak için Ω(n²) gerekir.
- **Çöz.** n · log₂ n mi daha hızlı büyür, n^1,5 mi? Oran log₂ n / n^0,5'tir. Logaritma her kuvvetten yavaş büyüdüğü için oran 0'a iner ve n · log₂ n = o(n^1,5) çıkar.
- **İspatla.** 5n² + 3n = O(n²)'dir, n³ = O(n²) değildir. İlkinde n ≥ 1 iken 3n ≤ 3n² olur; c = 8 ve n₀ = 1 yeter. İkincisinde n³ ≤ c · n² eşitsizliği n ≤ c'ye iner ve verilen her ikiliyi n = maks(n₀, ⌈c⌉ + 1) bozar.

### Sırada ne var

Bu yazıda maliyet elimizde açık bir formüldü. Kendini çağıran bir algoritmada böyle bir formülle başlamazsın: T(n) = 2T(n/2) + Θ(n) bağıntısı maliyeti yine maliyetin kendisiyle anlatır. Sıradaki yazı bu tür bağıntılardan bir Θ sınıfı çıkarmayı ele alıyor.

## Kaynakça

- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (ders notları), 13.7 (Asymptotic Notation) — Tanım 13.7.9 Big-O'nun sabit ve eşikle verilen standart tanımı; Tanım 13.7.13 Theta ve Tanım 13.7.15 Omega; Tanım 13.7.1 küçük o'nun limitle tanımı ve Tanım 13.7.16 küçük omega; Lemma 13.7.2 (a < b iken xᵃ = o(xᵇ)), Lemma 13.7.3 (log x = o(xᵋ)) ve Sonuç 13.7.4 (a > 1 iken xᵇ = o(aˣ)); limitin var olmadığı, oranın salındığı örnek; 13.7.4 Pitfalls with Asymptotic Notation — 4ˣ = O(2ˣ) sanmak, Σi = O(n) yanlış teoremi ve eşitlik yanılgısı; 13.7.5 Omega — "en az O(n²)" ifadesinin neden hatalı olduğu. MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Demaine, E. & Leiserson, C. E. *Asymptotic Notation and Recurrences* (6.046J, Ders 2 slaytları) — küçük o'nun "her c > 0 için bir n₀" tanımı; O(g)'nin fonksiyon kümesi olarak yazılması; eşitliğin tek yönlü okunması ve n² + O(n) = O(n²) yazımının anlamı. [Bağlantı](https://www.cs.virginia.edu/~robins/cs6161/slides/Cormen%20et%20al%20Slides/PDF/02-Asymptotic-Notation-and-Recurrences.pdf)
- Google Cloud. *History of massive-scale sorting experiments at Google* — 2012'deki 50 petabaytlık sıralama. [Bağlantı](https://cloud.google.com/blog/products/gcp/history-of-massive-scale-sorting-experiments-at-google)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 3. bölüm (Characterizing Running Times), yayınevinin açtığı çözümler — alıştırma 3.2-2 "en az O(n²)" cümlesinin neden boş olduğu; alıştırma 3.2-3 2ⁿ⁺¹ = O(2ⁿ) iken 2²ⁿ'nin neden O(2ⁿ) olmadığı. MIT Press, 2022. [Bağlantı](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/selected-solutions.pdf)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 2.3 (Quicksort) — hızlı sıralamanın en kötü durumda yaklaşık N²/2, ortalamada yaklaşık 2N ln N karşılaştırma yapması. Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/23quicksort/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *MS Program* — yazılı bilim sınavı ve konu listesi; veri yapıları ve algoritmalar başlığı CMPE250 izlencesine bağlanır. Erişim: 23 Aralık 2026. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
- Boğaziçi Üniversitesi. *CMPE250 — Data Structures and Algorithms* (ders izlencesi) — ikinci hafta "Algorithm Analysis". Erişim: 23 Aralık 2026. [Bağlantı](https://registration.bogazici.edu.tr/ais/course/1336)
