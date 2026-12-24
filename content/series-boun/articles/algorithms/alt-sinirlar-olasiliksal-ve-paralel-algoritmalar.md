---
article_id: article_247248d5-746a-42d4-9fd7-e01241810ac1
title: "Alt Sınırlar, Olasılıksal ve Paralel Algoritmalar"
slug: alt-sinirlar-olasiliksal-ve-paralel-algoritmalar
category: algorithms
level: advanced
reading_order: 24
summary: "Bir işi daha hızlı yapmanın imkânsız olduğu, bütün yöntemler denenmeden nasıl gösterilir? Kart sıralamaktan yola çıkıp karşılaştırma sayısının tabanını kuruyor, yazı tura atmanın ve işlemci eklemenin bu tabana ne yaptığını inceliyoruz."
tags:
  - alt-sinir
  - karar-agaci
  - rastgelelestirme
  - paralel-algoritmalar
  - is-ve-derinlik
content_hash: sha256:66e921c7aa797de3fec71965e8303d6a57fcd4151a5d43c6fb6ef7d36677d019
classification_version: 1
classification_batch: 7
revised_at: "2026-12-24"
revision_note: "Rastgele hızlı sıralamanın her girdide n log n sürmesi, farklı anahtar ya da eşitleri ayıran bölme ister. Seri ayırmayla bir milyon öğede paralel hızlanma tavanı 20 değil, yaklaşık 6'dır."
---
## Üç yeni soru

Birleştirmeli sıralama, üzerinde farklı sayılar yazan sekiz kartı en çok 17 karşılaştırmayla dizer. Biri sana 15 karşılaştırmanın her desteye yettiği bir yöntem bulduğunu söylerse, yöntemi görmeden yanıldığını bilebilirsin. İlk cümleyi göstermek için birleştirmeli sıralamanın adımlarını saymak yeter. İkincisi için ne yapman gerekir?

Bir üst sınır bir algoritma göstererek ispatlanır. Bir **alt sınır (lower bound)** ise izin verilen hamlelerle yazılabilecek bütün algoritmalar hakkında bir iddiadır, henüz kimsenin yazmadıkları da içinde. Onları tek tek deneyemezsin; hepsinde ortak olan bir şey bulman gerekir. O ortak yapı elindeyken iki soru daha sorabilirsin: algoritma yazı tura atarsa ya da birden çok işlemci kullanırsa bu taban yerinden oynar mı?

## Karar ağacı kuramı

Önce **model**. Algoritmanın girdiye yalnızca **ikili karşılaştırmalarla** eriştiğini varsayalım: iki öğeyi karşılaştırır, cevaba göre dallanır, öğelerin içine bakamaz. Bu, **karşılaştırma modelidir (comparison model)**. Sabit bir girdi boyutu n için böyle bir algoritma bir ikili ağaca, **karar ağacına (decision tree)** dönüşür: her iç düğüm bir karşılaştırma, her dal bir cevap, her yaprak bir çıktı. Bir çalıştırma kökten bir yaprağa giden bir yoldur ve maliyeti o yolun uzunluğudur. Dolayısıyla **en kötü durum maliyeti = ağacın yüksekliği**. Öğeleri taşımak ya da sayaç artırmak gibi öteki işleri bedava sayıyoruz. Buna rağmen bulacağımız taban gerçek süre için de tabandır, çünkü hiçbir algoritma yaptığı karşılaştırmalardan daha az işlem yapmış olamaz.

Şekil 1'in solunda üç öğeyi sıralayan bir ağaç var. Girdide b < a < c olsun. Kökteki a : b sorusunun cevabı seni sağa, ardından gelen a : c sorusunun cevabı sola götürür; iki soruda bac yaprağına varırsın. b ile c'yi sormaya gerek kalmaz, çünkü b < a ve a < c bunu zaten söyler.

![Solda üç öğeyi sıralayan karar ağacı: kökte a : b, iç düğümlerde b : c ve a : c, dallar küçük ve büyük-eşit, vurgulu altı yaprak abc, acb, cab, bac, bca, cba. Altında: 6 yaprak, yükseklik 3, lg 6 ≈ 2,58, en az 3 karşılaştırma. Sağda çıktıyı sayıp logaritmasını alma yöntemi: L ≥ olası çıktı sayısı, L ≤ 2ʰ, dolayısıyla h ≥ lg L. Tabloda n = 3, 10, 20 için n!, lg n! ve en az: 6, 2,58, 3; 3.628.800, 21,79, 22; yaklaşık 2,4 · 10¹⁸, 61,08, 62. Altında sıralamada h = Ω(n log n), aramada n + 1 cevapla h ≥ lg(n + 1). Not: alt sınır modele aittir; küçük aralıktaki tam sayılarda sayma sıralaması altına iner](assets/karar-agaci-alt-sinir.svg "Şekil 1 — Çıktı sayısını say, logaritmasını al")

Alt sınır iki adımda çıkar.

**Adım 1: yaprak sayısı çıktı sayısından az olamaz.** Algoritma iki girdi için farklı çıktı vermek zorundaysa, o iki girdi ağaçta farklı yapraklara düşmelidir; aksi hâlde aynı yaprağa düşen iki girdiye aynı cevabı verirdi ve en az birinde yanılırdı.

**Adım 2: yükseklik, yaprak sayısının logaritmasından küçük olamaz.** Her soru, ayırt edilebilen durum sayısını en çok ikiye katlar. Bu yüzden yüksekliği h olan bir ikili ağacın en fazla 2ʰ yaprağı vardır; asimptotik analiz makalesinde bunu tümevarımla ispatlamıştık. L yaprak gerekiyorsa L ≤ 2ʰ, yani **h ≥ lg L**. Burada lg, 2 tabanında logaritmadır.

**Sıralama.** Öğelerin hepsi farklı olsun. Sınırı bu girdilerde bulmak yeter, çünkü doğru bir algoritma onları da sıralamak zorundadır. n farklı öğe n! değişik sırada gelebilir ve her biri başka bir düzeltme ister, öyleyse h ≥ lg(n!). n! çarpımının en büyük n/2 çarpanının her biri en az n/2 olduğundan n! ≥ (n/2)^(n/2), dolayısıyla lg(n!) ≥ (n/2)·lg(n/2). Sonuç **h = Ω(n log n)**.

n = 3 için 6 yaprak gerekir. İki soru 4 durum ayırır, demek ki en az **3** karşılaştırma. n = 10 için 10! = 3.628.800; 21 soru en çok 2.097.152 sırayı ayırır ve yetmez, 22 soru 4.194.304'e kadar çıkar: **en az 22**. n = 20 için lg(20!) ≈ 61,08, yani **en az 62**. Baştaki sekiz kartta 15 sorunun ayırdığı 2¹⁵ = 32.768 durum da 8! = 40.320 dizilişe yetmez. Birleştirmeli sıralama 10 öğede en çok 25 karşılaştırma yapar. Tabana sayı olarak değmez ama aynı hızda büyür; bu yüzden karşılaştırma modelinde **asimptotik olarak optimaldir**.

**Arama.** n öğelik sıralı bir dizide bir değer ararken cevap ya bir konumdur ya da "yok"tur: n + 1 olasılık. Demek ki h ≥ lg(n + 1). İkili aramanın karşılaştırma sayısı da lg n mertebesindedir, yani sınıra büyüme hızı bakımından ulaşır. Değer yokken nereye ekleneceğini de sorarsan n konuma n + 1 boşluk eklenir ve 2n + 1 cevap olur. Bir milyon öğede taban 20'den 21'e çıkar. Yaprakları saymadan önce sorunun tam olarak ne istediğini yazmak bu yüzden gerekir.

Aynı sayımı n öğenin en büyüğünü bulmaya uygula. Kaç der, sence o kadarı yeter mi?

n olası cevap olduğu için lg n der, bir milyon öğede 20. Oysa en büyük olmayan her öğe en az bir karşılaştırmada kaybetmelidir, yoksa onun en büyük olmadığını bilemezsin. Bir karşılaştırma tek kaybeden çıkardığından **n − 1** karşılaştırma, yani 999.999 gerekir. Yaprak saymak doğru bir taban verir ama o tabana ulaşılabileceğine söz vermez. Ulaşıldığını göstermek için ayrıca bir algoritma gerekir.

**Bu bir model sonucudur.** Bir milyon kişiyi yaşa göre sıralarken 0'dan 120'ye 121 kutu açar, herkesi yaşının kutusuna atarsın; iki kişiyi hiç karşılaştırmadın. Sayma sıralaması budur: anahtarı karşılaştırmaz, dizi indisi olarak kullanır ve tek adımda iki yola değil, kutu sayısı kadar yola ayrılır. u kutuyla n + u mertebesinde iş yapar, bu yüzden u, n'den çok büyük değilse n log n'in altına iner. Anahtarlar 64 bitlik rastgele sayılar olsaydı her değere bir kutu açmak 1,8 · 10¹⁹ kutu isterdi. Sıralama makalesindeki radix sıralaması bunu anahtarı basamaklara bölerek aşar: 64 bit, on altışar bitlik dört basamak eder ve 65.536 kutuyla dört geçiş yeter. Anahtar uzadıkça geçiş sayısı artar, kazanç da azalır. B-ağacı ise bu duvarı hiç aşmaz: bir düğümde yüz çocuktan birini seçmek yine yaklaşık yedi karşılaştırmadır, azalan yalnız diskten okunan blok sayısıdır. Bir alt sınır söylediğinde **hangi modelde** olduğunu da söyle; aynı problem başka bir modelde o sınırın altına inebilir.

## Rastgeleleştirilmiş algoritmalar

**Rastgeleleştirilmiş bir algoritma (randomized algorithm)**, çalışırken yazı tura atar ve kararlarını sonuca göre verir. Aynı girdide iki çalıştırma farklı sayıda adım atabilir, hatta farklı çıktı verebilir.

Yazı tura karşılaştırma duvarını yıkmaz. Paranın bütün sonuçlarını önceden bir kâğıda yazsan geriye sıradan bir karar ağacı kalır. Bu ağaçta yalnız en uzun yol değil, yaprakların ortalama derinliği de lg(n!)'den küçük olamaz. Sezgisi şu: yapraklar aynı hizadayken birini köke yaklaştırmak en az ikisini aşağı iter, ortalama büyür. Her ağaç için geçerli ispatın adımları, kaynakçadaki Cormen ve arkadaşlarının kitabında Problem 8-1'dedir. Şekil 1'de altı yaprağın derinlikleri 2, 3, 3, 2, 3, 3; ortalama 2,67, lg 6 ise 2,58. Hangi kâğıdı yazarsan yaz bu geçerli olduğundan, kâğıtların ortalamasında da geçerlidir. Demek ki rastgele bir sıralama da, n! dizilişin ortalamasında lg(n!)'den az karşılaştırmayla yetinemez.

Yazı turanın kazandırdığı şey başka. İki ana tür vardır: biri süreyi baştan bilir, cevabı şansa bırakır; öteki cevabı garanti eder, süreyi şansa bırakır.

| | Monte Carlo | Las Vegas |
|---|---|---|
| Süre | her zaman polinom | beklenen polinom |
| Çıktı | yüksek olasılıkla doğru | her zaman doğru |

**Monte Carlo örneği: çarpım denetleyicisi.** Elimizde n × n boyutlu A, B, C matrisleri var ve A × B = C olup olmadığını denetlemek istiyoruz. n = 1.000 için çarpımı bildik yolla yeniden yapmak 10⁹ sayı çarpımı ister. Freivalds'ın algoritması bunun yerine 0 ve 1'lerden oluşan rastgele bir r vektörü seçer ve A(Br) = Cr olup olmadığına bakar. Bu üç matris-vektör çarpımıdır, toplam 3n² = 3 · 10⁶ sayı çarpımı.

Çarpım doğruysa eşitlik her r için sağlanır ve cevap hep "evet"tir. Bu yüzden tek bir "hayır", çarpımın yanlış olduğunu kesin gösterir; yanılabilen yalnız "evet"tir. Ne sıklıkla yanılır? A × B ≠ C ise D = AB − C matrisinin sıfırdan farklı bir hücresi vardır; j'inci sütunda olsun. Hatayı kaçıran, yani Dr = 0 veren bir r al ve j'inci bitini çevir. Sonuca D'nin j'inci sütunu eklenir ya da ondan çıkarılır. O sütunda sıfırdan farklı bir sayı durduğu için sıfır olan sonuç artık sıfır kalamaz: yeni vektör hatayı yakalar. Aynı biti bir daha çevirirsen eski r'ye dönersin. Demek ki hatayı kaçıran her r'nin, onu yakalayan ayrı bir eşi vardır ve **yanlış "evet" olasılığı en fazla 1/2**'dir. Bağımsız k denemede hepsinin birden kaçırma olasılığı en çok 2⁻ᵏ'dir. Yirmi deneme 6 · 10⁷ çarpımla biter ve yanılma payını milyonda birin altına indirir.

**Las Vegas örneği: rastgeleleştirilmiş hızlı sıralama.** İlk öğeyi eksen seçen hızlı sıralama, zaten sıralı bir dizide her adımda tek öğe ayırır ve Θ(n²) sürer. Ekseni rastgele seçmenin bunu nasıl değiştirdiğini önce kolay çözümlenen bir sürümde görelim. **Beklenen süre (expected time)**, aynı girdiyi çok kez çalıştırsan yazı turalar üzerinden tutacağın ortalamadır.

İkiye ayırdığı parçaların ikisi de en fazla 3n/4 büyüklüğünde kalan eksene **iyi** diyelim. Öğeler farklıysa 100 öğenin 25'inci ile 76'ncı sırası arasındaki 52 eksenden her biri iki yana da en çok 75 öğe bırakır. n ne olursa olsun iyi eksenler yarıdan biraz fazladır, yani rastgele bir eksenin iyi olma olasılığı p > 1/2'dir.

"Paranoyak" sürüm **iyi bir eksen bulana kadar rastgele eksen seçip ayırmayı tekrarlar, sonra özyineler.** Beklenen deneme sayısı E olsun. İlk deneme her durumda yapılır; 1 − p olasılıkla başarısız olur ve başa dönersin. E = 1 + (1 − p)E, buradan E = 1/p < 2. Bir ayırmanın bedeli c·n ise bir düğümde beklenen iş 2cn'yi geçmez.

T(n) beklenen süre olsun. Hangi iyi eksen çıkarsa çıksın iki parçanın toplamı n'yi aşmaz ve hiçbiri 3n/4'ten büyük olmaz. En dengesiz bölmeyi yazalım:

**T(n) ≤ T(n/4) + T(3n/4) + 2cn**

Yinelemeler makalesindeki özyineleme ağacıyla oku: her seviyede toplam iş en çok 2cn'dir ve en uzun kol her adımda 3/4'e indiği için yükseklik 4/3 tabanında log n'i geçmez. Daha dengeli bölmeler bu iki tavanı aşmaz. Bir milyon öğede bu 48 seviyedir, hep ortadan bölebilseydin 20 olurdu. İkisi de lg n ile orantılı olduğundan beklenen süre **Θ(n log n)** çıkar.

Gerçekte kullanılan düz sürüm ilk çektiği ekseni beğenmese de onunla devam eder. Kötü eksen bu kez bir denemeyi değil, bir seviyeyi harcar. Bir öğe inerken iki iyi eksen arasında beklenen seviye sayısı yine 2'den azdır, yani öğenin beklenen derinliği yukarıdaki yükseklik tavanının iki katını aşmaz ve öğe her seviyede eksenle bir kez karşılaştırılır. n öğe için toplam yine n log n mertebesindedir. Tam hesap, sıralama makalesindeki 1,39 · n log₂ n değerini verir.

İki sürümün kötü şansı farklıdır. Düz sürüm her adımda en küçüğü ya da en büyüğü çekerse **Θ(n²)** sürer; bu mümkündür ama 20 farklı öğede olasılığı yaklaşık 4,6 trilyonda birdir (2¹⁹/20!). Paranoyak sürümün derinliği hiçbir zaman 4/3 tabanında log n'i aşmaz; orada kötü şans, iyi ekseni beklerken uzayan bir deneme dizisidir.

Peki bunun, "ortalama durumda n log n" demekten farkı ne? Sekiz kartta say. İlk kartı eksen seçen hızlı sıralama, 40.320 dizilişin ortalamasında 16,9 karşılaştırma yapar; ama zaten sıralı destede her seferinde 7 + 6 + … + 1 = 28 yapar. Rastgele eksen de ortalama 16,9 karşılaştırma yapar, üstelik sıralı deste dahil her destede. Sayı aynı, ortalamanın alındığı yer farklı: beklenti artık **girdiden değil, madenî paradan** gelir. Ortalama durum analizi girdinin bir dağılımdan geldiğini varsayar ve o varsayım tutmazsa çöker. Beklenen süre girdi hakkında böyle bir varsayım yapmaz. Hashing makalesindeki evrensel hash ailesi de aynı fikirdir: bir düşman girdiyi seçebilir ama algoritmanın atacağı yazı turayı göremez.

"Her deste" sözünün bir koşulu var: öğeler farklı olmalı ya da ayırma, eksene eşit olanları ayrı bir parçada toplamalıdır. Eşitleri tek yana yığan bir ayırmaya 2.000 eşit öğe verirsen, hangi ekseni çekersen çek yalnız bir öğe eksilir ve 2.000 · 1.999 / 2 = 1.999.000 karşılaştırma yaparsın. Paranoyak sürüm orada iyi eksen bulamaz ve hiç bitmez.

## Paralel algoritmalar

Karar ağacı yapılması gereken karşılaştırmaları sayar, aynı anda yapılıp yapılamayacaklarına karışmaz. Bir milyon öğeyi sıralamak en az 18,5 milyon karşılaştırma ister; yüz işlemci bunu en iyi olasılıkla yüze böler. Bir iş her zaman yüze bölünebilir mi?

Sekiz sayıyı topla. Sırayla eklersen 7 toplama yaparsın ve her biri bir öncekinin sonucunu bekler: kaç yardımcın olursa olsun 7 adım. İkişer ikişer toplarsan yine 7 toplama yaparsın, ama dördü birinci, ikisi ikinci, sonuncusu üçüncü adımda biter: 3 adım. İş aynı, bekleme farklı. Paralel bir hesabın maliyeti bu yüzden iki sayıyla ölçülür.

Hesabı yönlü döngüsüz bir graf (DAG) olarak düşün: her düğüm bir birim süren bir iş, her kenar bir bağımlılık. Uzun bir iş, art arda dizilmiş birim işler zinciridir.

- **İş (work) T₁:** bütün düğümlerin toplam süresi, yani hesabın tek işlemcide alacağı zaman.
- **Açıklık ya da derinlik (span, depth) T∞:** DAG'ın en uzun yolunun süresi, yani sonsuz işlemcide bile geçmesi gereken zaman.

P işlemcideki süreye T_P dersek iki yasa doğrudan tanımdan çıkar. **İş yasası:** T_P ≥ T₁/P, çünkü P işlemci adım başına en fazla P birim iş bitirir. **Açıklık yasası:** T_P ≥ T∞, çünkü bağımlılık zincirini işlemci ekleyerek kısaltamazsın.

**Hızlanma (speedup)**, tek işlemcideki sürenin P işlemcideki süreye oranıdır: T₁/T_P. Süre T₁/P'nin altına inemediği için hızlanma P'yi, T∞'un altına inemediği için T₁/T∞'u geçemez. Bu ikinci orana **paralellik (parallelism)** denir. Sekiz sayılık ağaçta paralellik 7/3 ≈ 2,3'tür; dört işlemci de versen yüz işlemci de, toplama bundan fazla hızlanmaz.

P işlemciyle P katından fazla, yani süper-doğrusal bir hızlanma bu modelde olamaz. Gerçek makinede ölçersen saydığın iş değişmiş demektir. Daha çok çekirdek daha çok önbellek getirir ve bellek beklemesi azalır. Ya da program erken biter: aradığın öğe dizinin ikinci yarısının başındaysa tek işlemci n/2 + 1 öğeye bakar, iki yarıyı aynı anda tarayan iki işlemci ilk adımda bulur.

n sayıyı ağaçla toplamanın işi n − 1, açıklığı ağacın derinliği olan ⌈lg n⌉'dir. n = 10⁶ için iş 999.999, açıklık 20, paralellik **50.000**. Toplama birleşmeli olduğu için parantezleri ağaç biçiminde yerleştirebiliyorsun; cebirsel yapılar makalesinde listeyi parçalara bölmeyi sağlayan koşul da buydu. 50.000'i bir tavan olarak oku: model, işi dağıtmanın ve veriyi taşımanın bedelini saymaz, oysa tek bir toplamayı başka bir çekirdeğe göndermek toplamanın kendisinden pahalıdır.

![Solda 8 sayının paralel toplanması: en altta sekiz kutu, üstünde dört, iki ve bir toplama düğümü. En soldaki kutudan köke giden koyu yol açıklıktır, en uzun bağımlılık zinciri. Altında iş T₁ = 7, açıklık T∞ = 3, paralellik ≈ 2,3; n = 10⁶ için iş ≈ 10⁶, açıklık 20, paralellik 50.000. Sağda üç kutu: iş yasası T_P ≥ T₁/P, açıklık yasası T_P ≥ T∞, vurgulu kutuda açgözlü çizelgeleyici T_P ≤ T₁/P + T∞, optimalin en fazla 2 katı. Altında hızlanma = T₁/T_P; iki yasadan hızlanma ≤ P ve hızlanma ≤ T₁/T∞; 8 sayıda en çok 7/3 ≈ 2,3 kat. Not: hızlanmanın tavanı T₁/T∞ oranıdır](assets/is-ve-aciklik.svg "Şekil 2 — İş ve açıklık sürenin tabanını, ikisinin oranı hızlanmanın tavanını belirler")

Şekil 2'nin sağındaki iki yasa sürenin tabanını verir. İşleri işlemcilere dağıtan program bu tabana ne kadar yaklaşır? Bir **açgözlü çizelgeleyici (greedy scheduler)** her adımda yapabildiği kadar çok iş yapar: hazır olan düğüm sayısı en az P ise P tanesini çalıştırır (tam adım), P'den azsa hepsini çalıştırır (eksik adım).

> **Açgözlü çizelgeleyici teoremi.** Her açgözlü çizelgeleyici T_P ≤ T₁/P + T∞ süresini sağlar.

Tam adımların sayısı en fazla T₁/P'dir, çünkü her tam adım P birim iş bitirir ve toplam iş T₁'dir. Eksik adımda hazır olan ne varsa çalışır. Kalan DAG'ın en uzun zincirinin ilk halkası da hazırdır, yoksa ondan önce bir halka daha olurdu. Demek ki her eksik adım en uzun zinciri bir halka kısaltır ve eksik adımların sayısı T∞'u geçemez.

Teoremden bir garanti çıkar. En iyi çizelgenin süresi iki yasadan dolayı en az max{T₁/P, T∞} olduğuna göre, T₁/P + T∞ ≤ 2·max{T₁/P, T∞} eşitsizliğiyle **açgözlü çizelgeleyici optimalin en fazla iki katıdır**. Fark çoğu zaman çok daha küçüktür. Bir milyon sayıyı 100 işlemciyle toplarken açgözlü süre en çok 10.000 + 20 adımdır, hiçbir çizelge de 10.000'in altına inemez: fark binde iki. Paralellik işlemci sayısının ne kadar üstündeyse hızlanma P'ye o kadar yaklaşır; T₁/(P·T∞) oranına bu yüzden **paralel gevşeklik (parallel slackness)** denir. Gevşeklik 10 ise süre, kusursuz bölünmenin en çok %10 üstünde kalır.

**Amdahl yasası (Amdahl's law)** aynı tavanı daha az bilgiyle hesaplar: işin α kesri baştan sona seriyse o kesir hiç bölünmez, hızlanma en fazla 1/α olur. Doğrudur ama çoğu zaman **fazla iyimserdir**. 18 birimlik bir işin 3 birimi seri olsun. Amdahl geri kalan 15 birimin dilediğin kadar bölüneceğini varsayar ve 18/3 = 6 kat der. O 15 birimin içinde birbirini bekleyen 6 halkalık bir zincir varsa süre 3 + 6 = 9'un altına inemez ve hızlanma 18/9 = **2**'de kalır. İş ile açıklık bağımlılıkların tamamını görür, Amdahl tek bir orana bakar.

Özyinelemeli iki çağrıyı aynı anda çalıştırmak bir sıralamayı ne kadar hızlandırır? Paralel yapılan iki hesabın işleri toplanır, açıklıkları toplanmaz: uzun olan beklenir. Art arda yapılanların açıklıkları da toplanır. Sekiz kartın birleştirmeli sıralamasında dört ikili birleştirme birer, iki dörtlü birleştirme en çok üçer, sonuncusu en çok yedi karşılaştırma ister: 4 + 6 + 7 = 17. Hepsinin tavana vurduğu bir deste al. Aynı düzeydeki birleştirmeler aynı anda yürür, düzeyler birbirini bekler: 1 + 3 + 7 = 11. Bu destede kaç arkadaşın yardım ederse etsin en çok 17/11 ≈ 1,55 kat hızlanırsın.

Zinciri uzatan, tek kişinin yaptığı birleştirmedir. n öğede n + n/2 + n/4 + … < 2n sürer, yani açıklık Θ(n), paralellik yalnız Θ(lg n) olur. Birleştirmenin kendisi de paralelleştirilirse (açıklığı Θ(lg² n) olan bir yöntemle) toplam açıklık Θ(lg³ n)'e iner ve paralellik Θ(n / lg² n)'e çıkar, n ile birlikte büyür. Hızlı sıralamada aynı rolü ayırma oynar. Ayırma seri kaldığında bir milyon farklı sayıda beklenen iş yaklaşık 25 milyon karşılaştırmadır; büyük parça ortalama dörtte üç kaldığından art arda gelen ayırmaların zinciri n + 3n/4 + 9n/16 + … = 4n, yani yaklaşık 4 milyon sürer. Oran 6: yüz çekirdek de koysan hızlanma bunun çevresinde durur. Çekirdek eklemeden önce en uzun seri adımı ara.

## Mülakatta nasıl görünür

"Daha hızlısı yok" diyen bir cevap üç parçayla ayakta durur: hangi hamlelere izin verdiğin, neden daha azının yetmeyeceği (çoğu zaman ayırman gereken cevap sayısı) ve tabana ulaşan bir yöntem. Bunu yeni bir soruda dene. Dokuz bilyeden biri ötekilerden ağır; eşit kollu teraziyle en az kaç tartıda bulursun?

İzin verilen hamle tartmak ve bir tartının üç sonucu var: sol ağır, sağ ağır, denge. Demek ki her tartı, ayırt edebildiğin durum sayısını iki değil en çok üç katına çıkarır. Dokuz cevabı ayırman gerekiyor; bir tartı 3 cevap ayırır ve yetmez, iki tartı 3² = 9 cevap ayırabilir. En az 2 tartı gerekir. Tabana ulaşıldığını yöntem gösterir: üçe üç tart, ağır üçlüyü bul (denge varsa tartılmayan üçlüdür), sonra o üçlüden birer bilye tart. Aynı dokuz cevabı evet/hayır sorularıyla ayırsaydın 4 soru gerekirdi. Problem aynı kaldı, izin verilen hamle değişti ve sınır da onunla değişti.

Beklenen süre söylüyorsan ortalamayı neyin üzerinden aldığını, paralel bir süre söylüyorsan hangi adımı seri bıraktığını da yaz. İkisi de modelin parçasıdır; onlar değişince sayı da değişir.

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 5: Linear Sorting — karşılaştırmalı sıralamanın alt sınırı; sayma ve radix sıralamalarının maliyeti ve doğrusal kaldıkları anahtar aralığı. Aramanın alt sınırı aynı dersin 4. notundadır. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec5/)
- Erickson, J. *Algorithms*, Lower Bounds ders notları — hesaplama modeli, karar ağaçları ve en büyüğü bulmanın n − 1 karşılaştırma istemesi. University of Illinois. [Bağlantı](https://jeffe.cs.illinois.edu/teaching/algorithms/notes/12-lowerbounds.pdf)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 7. bölüm (Quicksort) ve 8. bölüm (Sorting in Linear Time) — rastgele hızlı sıralamanın beklenen süresi; Problem 8-1, alt sınırın ortalama durumda ve rastgele sıralamada da geçtiğini gösterir. MIT Press, 2022. [Bağlantı](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- Demaine, E., Devadas, S. & Lynch, N. *6.046J Design and Analysis of Algorithms*, Lecture 6: Randomization — Monte Carlo ile Las Vegas tablosu, Freivalds'ın denetleyicisi ve paranoyak hızlı sıralama. MIT OpenCourseWare, Bahar 2015. [Bağlantı](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/resources/lecture-6-notes/)
- Shun, J. & Leiserson, C. E. *6.172 Performance Engineering of Software Systems*, Lecture 7: Races and Parallelism — iş ve açıklık yasaları, açgözlü çizelgeleyici teoremi, paralel gevşeklik ve Amdahl karşılaştırmasındaki 18 birimlik örnek. MIT OpenCourseWare, Güz 2018. [Bağlantı](https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/resources/mit6_172f18_lec7/)
- *6.172 Performance Engineering of Software Systems*, Lecture 8 — birleştirmeli sıralamanın seri ve paralel birleştirmeyle açıklığı. MIT OpenCourseWare, Güz 2018. [Bağlantı](https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/resources/mit6_172f18_lec8/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE300 — Analysis of Algorithms* — alt sınır kuramı, paralel ve olasılıksal algoritmalar bu dersin konuları arasındadır. Erişim: 23 Aralık 2026. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe300/)
