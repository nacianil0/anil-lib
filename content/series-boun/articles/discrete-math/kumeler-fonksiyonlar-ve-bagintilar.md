---
article_id: article_e191a849-82e5-42ea-9ea6-9d15a88398fe
title: "Kümeler, Fonksiyonlar ve Bağıntılar"
slug: kumeler-fonksiyonlar-ve-bagintilar
category: discrete-math
level: intermediate
reading_order: 5
summary: "Aynı formül bir yerde geri çevrilir, başka bir yerde çevrilmez. Küme, fonksiyon ve bağıntı tanımlarındaki koşulları tek tek bozarak bir eşlemenin ne zaman geri döndüğünü, bir ilişkinin nesneleri ne zaman sınıflara ayırdığını, ne zaman sıraya dizdiğini araştırır."
tags:
  - kume
  - fonksiyon
  - birebir-orten
  - baginti
  - denklik-baginti
  - kismi-sira
content_hash: sha256:b895fcf7fe4032e58e63269919d71e069238d3a6cba529c65f78a2333d5b40a8
classification_version: 1
classification_batch: 1
revised_at: "2026-12-24"
revision_note: "Doğrudan bağımlılık listesi tek başına kısmi sıra değildir; zincirle ulaşılanlar da sayılmalı. Boş bağıntı üç denklik koşulundan yalnız yansımalılığın gerekli olduğunu gösterir."
---
## Mülakatın nesne dili

3x − 7 = 0 denkleminin çözümü var mı? Gerçel sayılarda var: 7/3. Yalnız tam sayılarla çalışıyorsan yok. Denklem iki durumda da aynı; değişen, çözümü hangi sayılar arasında aradığın.

Bir eşlemeyi geri çevirip çeviremeyeceğin, nesneleri örtüşmeyen gruplara bölüp bölemeyeceğin ya da sıraya dizip dizemeyeceğin hep buna benzer biçimde belirlenir. Önce hangi **küme (set)** üzerinde konuştuğunu, sonra elindeki **fonksiyonun (function)** ya da **bağıntının (relation)** hangi koşulları sağladığını söylemen gerekir.

## Kümeler ve iki tuzak

Sezgisel tanım: küme, sırasız ve tekrarsız bir nesne topluluğudur. {1, 2, 3} ile {3, 1, 2, 2} aynı kümedir.

Birinci tuzak **üyelik ile alt küme farkıdır**. x ∈ A ifadesi x'in A'nın bir **elemanı** olduğunu, B ⊆ A ifadesi B'nin her elemanının aynı zamanda A'nın elemanı olduğunu söyler. A = {1, {2, 3}} kümesini düşün. İki elemanı var: 1 sayısı ve {2, 3} kümesi. Burada {2, 3} ∈ A doğrudur ama 2 ∈ A yanlıştır. Bu yüzden {2, 3} ⊆ A da yanlıştır: ⊆ sorulunca soldaki kümenin içini açar, çıkan her şeyi sağda eleman olarak ararsın ve 2 orada yok. {{2, 3}} ⊆ A ise doğrudur, çünkü içi açılınca çıkan tek şey {2, 3}'tür.

Boş küme her kümenin alt kümesidir (∅ ⊆ A her zaman), çünkü bunu bozmak için ∅'de olup A'da olmayan bir eleman göstermen gerekir. Mantık makalesindeki boş doğruluk burada işler. ∅ ∈ A ise yalnızca boş küme açıkça A'nın içinde listelenmişse doğrudur.

İkinci tuzak **güç kümesidir (power set)**: A'nın bütün alt kümelerinin kümesi. A = {1, 2} için güç kümesi {∅, {1}, {2}, {1, 2}} olur. Alt kümeler burada eleman olmuştur: {1} güç kümesinin elemanıdır, 1 değildir. n elemanlı bir kümenin güç kümesinin 2ⁿ elemanı vardır, çünkü her eleman için bağımsız olarak "içeride" veya "dışarıda" kararı verilir.

Her küme işleminin mantıkta bir karşılığı vardır. x ∈ A ∪ B (birleşim, *union*) "x ∈ A veya x ∈ B", x ∈ A ∩ B (kesişim, *intersection*) "x ∈ A ve x ∈ B" demektir. A'nın tümleyeni (*complement*) A′, konuştuğumuz evrende A'da **olmayanların** kümesidir. Mantık makalesindeki De Morgan kuralları bu yüzden kümelerde de aynen geçerlidir: x, A ∪ B'de değilse ne A'dadır ne B'de, yani (A ∪ B)′ = A′ ∩ B′. Aynı yoldan (A ∩ B)′ = A′ ∪ B′ çıkar.

## Küme eşitliğinin ispat kalıbı

İki kümenin eşit olduğunu göstermenin standart yolu **çift kapsamadır (double inclusion)**: A ⊆ B ve B ⊆ A gösterilir. Her yönde soldaki kümeden bir eleman alır, sağdakinde de bulunduğunu gösterirsin. Bu, ispat teknikleri makalesindeki "ancak ve ancak" kuralının küme dilindeki hâlidir. Tek yön yetmez: {1} ⊆ {1, 2} doğrudur ama iki küme eşit değildir.

**İddia.** A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).

**Strateji.** Herhangi bir eleman al, üyeliği mantıksal bir önermeye çevir, önermeyi dağılma kuralıyla dönüştür, sonucu tekrar küme diline çevir. Elemanın hangisi olduğunu bilmediğin için gösterdiğin şey hepsi için geçerli olur. Dağılma kuralı p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) der. Doğru olduğunu iki durumda görürsün: p yanlışsa iki taraf da yanlıştır, p doğruysa iki taraf da q ∨ r'ye iner.

**Birinci yön.** x ∈ A ∩ (B ∪ C) olsun. Tanım gereği x ∈ A **ve** (x ∈ B veya x ∈ C). Dağılma kuralıyla bu, (x ∈ A ve x ∈ B) **veya** (x ∈ A ve x ∈ C) önermesine denktir. Küme diline dönersek x ∈ (A ∩ B) ∪ (A ∩ C).

**İkinci yön.** Bütün adımlar denklik olduğu için ters yönde de aynı zincir yürür: x ∈ (A ∩ B) ∪ (A ∩ C) alındığında aynı dönüşümler geriye doğru uygulanır. Adımlardan biri yalnız soldan sağa geçerli olsaydı ikinci yön ayrı bir ispat isterdi.

**Savunma.** Yeni bir özdeşlikle karşılaştığında ezberlemen gerekmez; üyeliği önermeye çevirip bir mantıksal denklik uygularsın. Venn şeması bir sezgi aracıdır. İspat, çizdiğin bölgeye değil herhangi bir elemana baktığı için her kümede geçer.

## Fonksiyonlar

Formal tanım: f: A → B fonksiyonu, A'nın **her** elemanına B'de **tam olarak bir** eleman atayan bir kuraldır. A tanım kümesi (domain), B değer kümesidir (codomain). f'nin gerçekten ürettiği değerlerin kümesine görüntü kümesi (range) denir ve değer kümesinin bir alt kümesidir.

Tanımın iki yarısı iki ayrı şeyi yasaklar. f(x) = 1 / x kuralı ℝ üzerinde bir fonksiyon **değildir**, çünkü x = 0'a bir değer atamaz: "her" bozulur. Aynı kural ℝ \ {0} üzerinde pekâlâ bir fonksiyondur. [0, ∞)'dan ℝ'ye "x'e, karesi x olan sayıyı ata" kuralı da fonksiyon değildir, çünkü 4 için 2 ile −2 arasında karar vermez: "tam olarak bir" bozulur. "Negatif olmayan karekökü ata" dersen fonksiyon olur.

Fonksiyonu belirleyen, hangi girdinin hangi çıktıya gittiği ile bu iki kümedir. Formül, eşlemeyi yazmanın yollarından biridir: {0, 1} kümesinden kendisine x ile x² iki ayrı formül ama tek bir fonksiyondur.

Bir eşlemeyi geri çevirip çeviremeyeceğini iki soru belirler. İki girdi aynı çıktıya düşüyor mu? Hiç üretilmeyen çıktı kalıyor mu? Birebirlik birinciye, örtenlik ikinciye "hayır" demektir.

**Birebir (injective):** farklı girdiler farklı çıktılara gider. İspat kalıbı sabittir: f(a₁) = f(a₂) varsay, a₁ = a₂ sonucuna yürü. Bu, tanımın karşıt tersidir: çıktılar aynıysa girdiler de aynı olmalıdır. Eşitlikten başlamak işini kolaylaştırır, çünkü iki yana aynı işlemi uygulayabilirsin.

Hash fonksiyonunun birebir olması beklenmez. Anahtarı bir kova numarasına götürür ve iki farklı anahtarı aynı kovaya düşürebilir; o durumda kova numarasına bakıp anahtarı geri bulamazsın.

**Örten (surjective):** değer kümesinde karşılıksız eleman kalmaz. İspat kalıbı: herhangi bir b ∈ B al, f(a) = b sağlayan bir a **inşa et**. Bu, ispat teknikleri makalesindeki yapıcı ispatın tipik bir örneğidir.

**Birebir örten (bijective):** ikisi birden. Bir fonksiyonun **tersinin (inverse) var olması, birebir örten olmasıyla aynı şeydir**.

Bunun nedenini Şekil 1'de B'deki noktalara gelen okları sayarak görebilirsin.

![Üç panelde A'dan B'ye giden oklar. Solda birebir, örten değil: her b'ye en fazla bir ok gelir, B'nin altındaki boş daireye hiç gelmez. Ortada örten, birebir değil: her b'ye en az bir ok gelir, en üsttekine iki ok gelir. Sağda birebir örten: her b'ye tam bir ok gelir. Altta, okları ters çevirince yalnız sağdakinin yine fonksiyon olduğu yazar.](assets/fonksiyon-turleri.svg "Şekil 1 — Birebir, örten ve birebir örten: B'deki noktalara gelen okları say")

Şimdi okları ters çevir. Solda boş daireden ok çıkmaz, yani ters kural bir elemana değer atamaz. Ortada üstteki noktadan iki ok çıkar, yani ters kural tek sonuç vermez. Sağda her noktadan tam bir ok çıkar ve bu, fonksiyon tanımının kendisidir. Örtenlik tersin kimseyi boşta bırakmamasını, birebirlik tek sonuç vermesini sağlar; biri eksikse ters kural fonksiyon olmaz.

**Çalışılmış örnek.** f: ℝ → ℝ, f(x) = 3x − 7 birebir örtendir. Birebirlik için 3a − 7 = 3b − 7 varsayalım; her iki tarafa 7 ekleyip 3'e bölünce a = b çıkar. Örtenlik için herhangi bir y alalım ve x = (y + 7) / 3 seçelim; bu bir gerçel sayıdır ve f(x) = 3 · (y + 7) / 3 − 7 = y verir. Ters fonksiyon böylece elimizde: f⁻¹(y) = (y + 7) / 3. Aynı kuralı tam sayılardan tam sayılara tanımlarsan birebirlik kalır, örtenlik gider: 3x − 7 = 0'ın tek çözümü olan 7/3 bir tam sayı değildir, yani 0 hiç üretilmez.

**Karşı örnek.** Bir özelliğin bulunmadığını göstermek için tek bir örnek yeter. g: ℝ → ℝ, g(x) = x² ne birebirdir ne örten. Birebir değildir, çünkü g(2) = g(−2) = 4. Örten değildir, çünkü −1 sayısının ön görüntüsü (*preimage*), yani onu üreten bir girdi yoktur. İki kusuru ayrı ayrı giderebilirsin. Tanım kümesini [0, ∞) yaparsan −2 gider, birebirlik gelir. Değer kümesini [0, ∞) yaparsan hiç üretilmeyen negatif sayılar gider, örtenlik gelir. İkisini birden yaparsan **aynı formül** birebir örten olur ve tersi kareköktür. Birebirlik ve örtenlik formülden okunamaz; hangi kümeden hangi kümeye gittiğini söylemen gerekir.

**Bileşke (composition)** iki fonksiyonu art arda uygular: (g ∘ f)(x) = g(f(x)). f ve g birebirse bileşkeleri de birebirdir, çünkü f farklı girdileri ayrı tutar, g de ayrı gelenleri ayrı tutmayı sürdürür. İkisi de örtense bileşke de örtendir: istenen çıktı için g'nin bir girdisi, o girdi için de f'nin bir girdisi bulunur.

Ters yönde dikkatli olmak gerekir. g ∘ f birebirse f birebir olmak **zorundadır**, çünkü f(a) = f(b) eşitliği bileşkede de aynı çıktıyı verir. Ama g birebir olmak zorunda değildir. En küçük örnekte f, {1}'den {1, 2}'ye gitsin ve f(1) = 1 olsun; g de {1, 2}'nin iki elemanını birden 1'e götürsün. Bileşke {1}'den {1}'e birebir örtendir. Oysa g, 1 ile 2'yi çakıştırır; f 2'ye hiç uğramadığı için bu görünmez.

Kodda bunu bir nesneyi metne yazıp geri okurken görürsün. oku(yaz(x)) = x istiyorsan yaz birebir olmalıdır. Python'un json modülü sözlük anahtarlarını metne çevirdiği için {1: "x"} ile {"1": "x"} aynı metne yazılır ve birincisi geri gelmez. oku birebir olmak zorunda değildir: yalnız boşlukları farklı iki JSON metni aynı nesneyi verir.

## Bağıntılar ve dört özellik

Kartezyen çarpım (*Cartesian product*) A × B, birinci bileşeni A'dan, ikincisi B'den gelen bütün (a, b) ikililerinin kümesidir. İkilide sıra önemlidir: (1, 3) ile (3, 1) farklıdır. Sonlu kümelerde |A × B| = |A| · |B| olur.

A'dan B'ye bir **ikili bağıntı (binary relation)**, A × B'nin bir alt kümesidir. "Hangi eleman hangisiyle ilişkilidir?" sorusunun cevabını bir küme olarak verir. (x, y) bağıntıdaysa x R y yazılır; 2 ≤ 5 yazmak, (2, 5) ikilisinin ≤ bağıntısında bulunduğunu söylemektir. Fonksiyon da özel bir bağıntıdır: A'nın her elemanı tam olarak bir ikilinin birinci bileşenidir. Veri tabanı tablosu aynı fikri ikiden çok kümeye taşır; satırları ikili yerine üçlü ya da beşlidir.

Aşağıdaki dört özellik iki kümenin aynı olmasını ister. O zaman bağıntı A × A'nın alt kümesidir ve "A üzerinde" denir. Her tanımın yanında onu sağlamayan bir örnek de duruyor, çünkü tanımın neyi yasakladığı orada görülür.

| Özellik | Tanım | Örnek | Sağlamayan örnek |
|---|---|---|---|
| Yansımalı (reflexive) | her x için x R x | tam sayılarda ≤ | tam sayılarda küçüktür |
| Simetrik (symmetric) | x R y ise y R x | eşitlik | tam sayılarda ≤ |
| Ters simetrik (antisymmetric) | x R y ve y R x ise x = y | tam sayılarda ≤ | tam sayılarda "aynı mutlak değere sahip" |
| Geçişli (transitive) | x R y ve y R z ise x R z | tam sayılarda ≤ | tam sayılarda eşit değildir |

Son satır sezgiyi yanıltır: 1 ile 2 eşit değildir, 2 ile 1 eşit değildir, ama 1 ile 1 eşittir; dolayısıyla "eşit değildir" bağıntısı geçişli değildir. Simetrik olmak ile ters simetrik olmak da **birbirinin zıddı değildir**. Eşitlik bağıntısı ikisini birden sağlar; bütün tam sayılar üzerindeki bölünebilirlik ise ikisini de sağlamaz. 2 sayısı 4'ü böler ama 4, 2'yi bölmez (simetrik değil), buna karşılık 2 ile −2 birbirini böler ve eşit değildirler (ters simetrik değil).

## Denklik bağıntıları ve parçalanış

Yansımalı, simetrik ve geçişli bir bağıntıya **denklik bağıntısı (equivalence relation)** denir. Sezgi şudur: denklik bağıntısı, eşitliğin gevşetilmiş hâlidir; "tamamen aynı" yerine "bizim umursadığımız açıdan aynı" der. O açıyı bir fonksiyonla yazabilirsin: f(x) = f(y) olanları aynı say. f kova numarasıysa bağıntı "aynı kovaya düşüyor" olur. Üç koşulu ayrıca denetlemen gerekmez, çünkü hepsi kova numaralarının eşitliğinden gelir.

Kanonik örnek modüler denkliktir: n pozitif bir tam sayı olmak üzere, a ile b arasındaki fark n'nin katıysa a ≡ b (mod n) yazılır. Üç koşul da doğrudan doğrulanır. a − a = 0, n'nin katıdır (yansımalı). a − b katsa b − a = −(a − b) de kattır (simetrik). a − c, (a − b) ile (b − c)'nin toplamıdır; ikisi de n'nin katıysa toplam da katıdır (geçişli).

a ile ilişkili olanların hepsine a'nın **denklik sınıfı (equivalence class)** denir ve [a] yazılır. Mod 5'te [7] = {…, −3, 2, 7, 12, …} olur. [12] de aynı kümedir; bir sınıfı hangi elemanıyla andığın fark etmez. Asıl teorem bunun her denklik bağıntısında böyle olduğunu söyler: **bir denklik bağıntısının denklik sınıfları, kümenin bir parçalanışını (partition) oluşturur.** Yani sınıflar boş değildir, ikişer ikişer ayrıktır ve birleşimleri bütün kümeyi verir. MIT'in Bahar 2015 ders notları bunu Teorem 9.10.4 olarak verip ispatı okura bırakır. İspat üç adımdır ve her koşulun ne işe yaradığını gösterir:

1. **Kimse dışarıda kalmaz.** Yansımalılıkla a R a, yani a kendi sınıfındadır. Hiçbir sınıf boş değildir ve her eleman en az bir sınıftadır.
2. **Ortak eleman varsa ilişki vardır.** x hem [a]'da hem [b]'de olsun: a R x ve b R x. Simetriyle x R b, geçişlilikle a R b çıkar.
3. **İlişki varsa sınıflar aynıdır.** a R b olsun ve [b]'den herhangi bir y al. b R y olduğundan geçişlilikle a R y; demek ki [b] ⊆ [a]. Simetriyle b R a da doğru olduğundan aynı adım [a] ⊆ [b] verir ve çift kapsama tamamlanır.

Böylece iki sınıf ya aynıdır ya da hiç ortak elemanı yoktur; kısmen örtüşemezler. Ters yön de doğrudur: her elemanı tam bir parçaya koyarsan "aynı parçada olmak" bir denklik bağıntısıdır.

Kova örneğinde sınıflar dolu kovalardır. Mod 5'te ise tam sayılar, kalanına göre tam beş sınıfa ayrılır. Kalanı burada hep 0 ile 4 arasından seçersin: −1, 4 ile aynı sınıftadır, çünkü farkları −5'tir. JavaScript'te −1 % 5 işleminin sonucu −1 olduğu için kova numarasını yalnız % ile hesaplayan kod, negatif anahtarda tablonun dışına düşer.

Üç koşuldan birini atarsan ne bozulur? Her birinin kendi karşı örneği var:

- **Geçişlilik yoksa** ilişkili olanların kümeleri kısmen örtüşür. Tam sayılarda "farkı en çok 1" bağıntısı yansımalı ve simetriktir, ama 0–1 ve 1–2 ilişkiliyken 0–2 değildir. 1'in ilişkili oldukları {0, 1, 2}, 2'ninkiler {1, 2, 3}: ortak elemanları var, yine de aynı değiller.
- **Simetri yoksa** "aynı sınıfta olmak" tek yönlü kalır. ≤ yansımalı ve geçişlidir; 1 ≤ 2 doğru, 2 ≤ 1 yanlıştır.
- **Yansımalılık yoksa** bir eleman sınıfsız kalabilir. Boş bağıntı, boş olmayan bir küme üzerinde simetrik ve geçişlidir, çünkü bu koşulları bozacak bir ikilisi yoktur; ama yansımalı değildir.

Üçüncü madde şu akıl yürütmeyi de çürütür: "simetrik ve geçişli olmak yansımalılığı gerektirmez mi? x R y ise y R x, geçişlilikle x R x çıkar." Argüman, x'in **hiçbir** elemanla ilişkili olmadığı durumda çöker, çünkü zinciri başlatacak bir y yoktur.

## Kısmi sıralar

Yansımalı, **ters simetrik** ve geçişli bir bağıntıya **kısmi sıra (partial order)** denir. Tek bir koşul değişti, simetriğin yerine ters simetrik geldi. Denklik bağıntısı eşitliği gevşetir, kısmi sıra sıralamayı gevşetir. Şekil 2'nin sağ yarısında 2 ile 3'ün arasına bak.

![Üstte iki sonucun ortak koşulları: yansımalı ve geçişli. Simetri eklenince sola, denkliğe inilir: 0–9 sayıları mod 5 ile beş ayrı sınıfa bölünmüştür, {0, 5}, {1, 6}, {2, 7}, {3, 8}, {4, 9}; her sayı tam bir sınıftadır. Ters simetri eklenince sağa, kısmi sıraya inilir: bölünebilirlikte 2'den 6'ya ve 3'ten 6'ya birer ok gider, 2 ile 3 arasında ok yoktur; bu ikisi karşılaştırılamaz.](assets/bagintidan-denklige-ve-siraya.svg "Şekil 2 — Aynı iki koşula simetri eklenirse sınıflar, ters simetri eklenirse sıra çıkar; sayıların kendileriyle ilişkisi çizilmedi")

"Kısmi" sözcüğü kritik bilgiyi taşır: iki eleman **karşılaştırılamaz (incomparable)** olabilir. Pozitif tam sayılarda bölünebilirlik bağıntısını al: 2 ile 3 arasında hiçbir yönde ilişki yoktur, ama ikisi de 6'yı böler. En az iki elemanlı bir kümenin alt kümeleri üzerindeki kapsama bağıntısı da böyledir: {1} ile {2} birbirini kapsamaz. Her eleman çiftinin karşılaştırılabildiği özel duruma **tam sıra (total order, linear order)** denir; gerçel sayılarda ≤ bunun örneğidir.

Mühendislikteki en yakın karşılığı bağımlılık grafıdır. Derleme dosyası yalnız doğrudan bağımlılıkları yazar: b, a'yı kullanır; c, b'yi kullanır. Bu liste kendi başına bir sıra değildir, çünkü geçişli değildir; "c, a'yı kullanır" diye bir satır yoktur. "Önce derlenmelidir" ilişkisi listedeki zincirleri izleyince çıkar ve geçişliliği oradan alır: a, c'den de önce gelir. Döngü bulunmaması ayrı bir şey sağlar. Hiçbir iş kendisinden önce gelmez, yani ilişki yansımasızdır (*irreflexive*).

Geçişli ve yansımasız bir bağıntıya **kesin kısmi sıra (strict partial order)** denir. Ters simetriyi ayrıca istemek gerekmez: x ile y birbirinden önce gelseydi geçişlilik x'i kendisinden önceye koyardı. Her iş kendisiyle de ilişkili sayılınca yukarıdaki anlamda bir kısmi sıra elde edilir.

Karşılaştırılamaz çiftler birbirini beklemeyen işlerdir ve paralel çalıştırılabilirler. Topolojik sıralama, bu kısmi sırayı onunla uyumlu bir tam sıraya genişletme işlemidir; tek bir doğru sıralama olmaması bir hata değil, kısmi sıranın doğal sonucudur.

Kısmi sırayı olduğu gibi bir sıralama fonksiyonuna vermek ise işe yaramaz. Tek kuralın "a, c'den önce" olduğunu ve karşılaştırıcının (*comparator*) öteki çiftlere "eşit" dediğini düşün. [c, b, a] listesinde c ile b eşit, b ile a eşit çıkar, ama c ile a eşit değildir; "eşit" burada geçişli değildir. Kendi denememde Node 24 ve Python 3.14 listeyi hata vermeden olduğu gibi bıraktı ve a, c'nin arkasında kaldı. JavaScript belirtimi tutarlı bir karşılaştırıcının öğeleri denklik sınıflarına bölmesini ve bu sınıfların tam sıralı olmasını ister.

## Sayılabilirlik: küçük ama önemli bir bakış

Sonsuz kümelerin "boyutu" da fonksiyonlarla tanımlanır: iki küme arasında birebir örten bir fonksiyon varsa aynı boyuttadırlar. Sonlu olan ya da doğal sayılarla birebir örten biçimde eşlenebilen kümelere **sayılabilir (countable)** denir; ikinci türe sayılabilir sonsuz (countably infinite) denir. Böyle bir kümeyi, her elemanına sonlu adımda sıra gelen tek bir listeye dizebilirsin.

Tam sayılar sayılabilirdir: 0, 1, −1, 2, −2 sırasıyla numaralandırılırlar. Yani doğal sayılar, yalnız bir parçası oldukları tam sayılarla aynı boyuttadır. Rasyonel sayılar da sayılabilirdir. İki kesrin arasında hep bir başkası bulunduğu için büyüklüğe göre dizilemezler, ama pay ile paydanın toplamına göre dizilirler: her toplamda sonlu sayıda pozitif kesir vardır (1, 2, 1/2, 3, 1/3, …). 0 ile negatifleri tam sayılardaki gibi yerleştirirsin.

Her küme böyle dizilemez. Doğal sayılardan {0, 1} kümesine giden fonksiyonları al ve hepsini f₀, f₁, f₂, … diye listelediğini varsay. Satırlara bu fonksiyonların 0, 1, 2, 3, … girdilerindeki değerlerini yaz:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| f₀ | **0** | 1 | 0 | 1 |
| f₁ | 1 | **1** | 0 | 0 |
| f₂ | 0 | 0 | **0** | 1 |
| f₃ | 1 | 0 | 1 | **1** |
| g | 1 | 0 | 1 | 0 |

g'yi köşegendeki değerleri çevirerek kur: g(n) = 1 − fₙ(n). g, f₀'dan 0'da, f₁'den 1'de, her fₙ'den n'de ayrılır. Demek ki g listede yok, oysa listede bütün fonksiyonlar olacaktı. Hangi listeyle başlarsan başla aynı çelişki çıkar; bu fonksiyonların kümesi **sayılamaz (uncountable)**. Köşegen argümanı (*diagonal argument*) denen bu kurulum gerçel sayılarda da işler: listedeki n'inci sayının n'inci ondalık basamağı 4 ise yeni sayınınkini 5, değilse 4 yaparsın. 0 ile 9'u kullanmamanın nedeni, 0,4999… ile 0,5'in aynı sayının iki yazılışı olmasıdır.

Bilgisayar mühendisliği için sonucu şudur: programlar sonlu alfabede sonlu dizilerdir, dolayısıyla **program kümesi sayılabilirdir**. Her uzunlukta sonlu sayıda dizi vardır; önce kısaları, aynı uzunluktakileri de alfabetik dizersen her programın bir sıra numarası olur.

Bu listeden, 0/1 değerli bir fonksiyon hesaplayan programları tut, ötekileri ve tekrarları at. (Hangilerinin tutulacağını bir programın bulabilmesi gerekmez; böyle bir alt listenin var olması yeter.) Her fonksiyonun bir programı olsaydı elinde bütün fonksiyonların listesi olurdu. Az önce böyle bir listenin olamayacağını gördük. Dolayısıyla **hiçbir programın hesaplayamadığı fonksiyonlar vardır**.

0/1 değerli bir fonksiyon, her girdiye evet ya da hayır diyen bir sorudur. Demek ki hiçbir programın bütün girdilerde doğru yanıtlayamadığı evet/hayır soruları vardır. Sayma bunların var olduğunu gösterir, hangileri olduğunu söylemez; somut bir örnek için ayrı bir argüman gerekir.

## Mülakatta nasıl görünür

Bu tanımlarla kurulmuş bir soruyu kâğıtta çözerken de doktoradaki sözlüde anlatırken de ilk iş kümeyi yazmaktır. Sonra tanımı o küme için açarsın. "Evet" diyeceksen koşulların her birini herhangi bir eleman için gösterirsin; "hayır" diyeceksen bozulan koşulun adı ve onu bozan tek bir örnek yeter.

Kendin dene: pozitif tam sayılarda "x · y bir tam karedir" bağıntısı bir denklik bağıntısı mıdır? x · x karedir ve x · y = y · x olduğundan ilk iki koşul hemen gelir. Geçişlilik için x · y = k² ve y · z = m² olsun. Çarpınca x · z · y² = (k · m)², yani x · z = (k · m / y)² çıkar. Karesi tam sayı olan bir rasyonel sayının kendisi de tam sayıdır; demek ki x · z tam karedir. 2'nin sınıfı 2, 8, 18, 32, … diye gider.

Şimdi kümeye 0'ı ekle. 2 · 0 ve 0 · 3 sıfırdır, yani tam karedir, ama 2 · 3 = 6 değildir. Tarif aynı kaldı, küme değişince geçişlilik bozuldu; ispat y'ye böldüğü için 0'da geçmiyordu.

İngilizce kaynak okurken adlara dikkat et: *one-to-one function* yalnız birebir, *onto* örten, *one-to-one correspondence* ise birebir örten demektir. Her tanımın yanına bir sağlayan ve bir sağlamayan örnek koymadan çalışmayı bitmiş sayma.

## Kaynakça

- Rosen, K. H. *Discrete Mathematics and Its Applications*, 8. baskı, 2.1–2.3 ve 2.5 bölümleri (Sets; Set Operations; Functions; Cardinality of Sets) ile 9.1, 9.5 ve 9.6 bölümleri (Relations and Their Properties; Equivalence Relations; Partial Orderings). McGraw Hill. [Bağlantı](https://www.mheducation.com/highered/product/Discrete-Mathematics-and-Its-Applications-Rosen.html)
- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (ders notları, Bahar 2015), 4. bölüm (Mathematical Data Types), 7. bölüm (Infinite Sets) ve 9. bölümün kısmi sıra ile denklik bağıntısı kesitleri. MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Python Software Foundation. *json — JSON encoder and decoder*. Python belgeleri. [Bağlantı](https://docs.python.org/3/library/json.html)
- Ecma International. *ECMAScript Language Specification*, "Indexed Collections" bölümü, tutarlı karşılaştırıcı koşulları. [Bağlantı](https://tc39.es/ecma262/multipage/indexed-collections.html)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE220 — Discrete Computational Structures*. Boğaziçi Üniversitesi. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe220/)
