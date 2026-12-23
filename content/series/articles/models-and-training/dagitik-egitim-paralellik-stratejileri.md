---
article_id: article_51248140-9e07-4248-b881-712d00715fe4
title: "Dağıtık Eğitim: Paralellik Stratejileri"
slug: dagitik-egitim-paralellik-stratejileri
category: models-and-training
level: advanced
reading_order: 107
summary: "Tek karta sığmayan bir eğitim adımını, yapılan hesabı değiştirmeden kartlara paylaştırmanın yolları: örnekleri, matrisleri, katmanları ya da diziyi bölmek. Her bölmenin hangi yükü azalttığını ve karşılığında kartları nerede beklettiğini küçük örneklerle kurar."
tags:
  - dagitik-egitim
  - paralellik
  - iletisim-maliyeti
  - bellek-bolusturme
  - egitim-sistemleri
content_hash: sha256:c938040f41f7585f54a505fc15a6b6c24f5c03ae129fd5b59f7eb17c0587431c
classification_version: 1
classification_batch: 26
revised_at: "2026-12-24"
revision_note: "Veri eksenindeki kartlarda ara değerlerin çoğaldığı, kart eklemenin verimi artırdığı ve kaybın yalnız kart içinde olduğu yazıyordu; düzeltildi. Boru hattının ara değeri küçültmediği eklendi."
---
## Kapanmayan defter

Bir eğitim adımının bellek defterinde, 80 GB'lık bir kartı tek başına aşan iki kalem var. Birincisi eğitim durumu. 106\. makaledeki karma hassasiyetli düzende her parametre 16 bayt ister: 2 bayt 16 bitlik ağırlık, 2 bayt gradyan, 12 bayt eniyileyici durumu. 8 milyar parametre 128 GB, GPT-3 boyunda 175 milyar parametre 2.800 GB eder. İkinci kalem ara değerler, yani geri geçişte kullanılmak üzere ileri geçişten saklanan aktivasyonlar. GPT-3'ün ölçüleriyle bunlar tek bir örnek, 2.048 token'lık tek bir dizi için 275 GB tutar.

İşi kartlara bölmek gerekiyor, ama bir bölme bu iki kalemden birini küçültüp öbürüne hiç dokunmayabilir. Bölünebilecek dört şey var: yığın, ağırlık matrisleri, katmanlar ve dizinin kendisi. 8\. makalede model paralelliği dediğimiz şey bunlardan ikisini, matrisleri ve katmanları bölmeyi kapsıyordu.

Bölünmüş koşu **aynı hesabı** yapmalı: yığındaki her örnek aynı ağırlığı görür, gradyanların hepsi toplanır, ağırlık adımda bir kez değişir. Deepak Narayanan ve arkadaşlarının SC 2021'de sunduğu çalışma buna "katı eniyileyici anlambilimi" diyor. Toplama sırası değiştiği için sonuçlar son basamaklarda ayrılabilir; bu bir hata değildir.

Bu kural bir yığını parça parça işlemeye izin verir. Yığını **mikro yığınlara** (microbatch) ayırır, sırayla işler, gradyanlarını bir kenarda toplar, ağırlığı hepsi bitince bir kez değiştirirsin. Toplam, yığını tek seferde işlemekle aynıdır; bellekte bekleyen ara değer ise tek bir mikro yığınınkidir. GPT-3'ün 275 GB'ı, mikro yığının bir örneğe indiği en küçük durumdur.

## Birinci eksen: yığını bölmek

En basit bölme biçimi **veri paralelliği** (data parallelism). Her kart modelin tam bir kopyasını tutar, yığının farklı bir parçasını işler ve kendi gradyanını hesaplar. Adımın sonunda bütün gradyanlar toplanıp herkese dağıtılır. Her kartın kendi vektörünü verip hepsinin toplamını aldığı bu işleme **hepsi-indirge** (all-reduce) denir. Adım bu eşitlemeyle bittiği için hızını en yavaş kart belirler.

Herkes gradyanını tek bir karta yollasaydı o kartın yükü kart sayısıyla büyürdü. Toplamanın kendisi de bölüşülebilir. Dört kartta dörder sayı olsun (sayılar bizim): (1; 2; 3; 4), (10; 20; 30; 40), (100; 200; 300; 400) ve (1.000; 2.000; 3.000; 4.000). Önce **indirge-dağıt** (reduce-scatter) yapılır: her kart tek bir sütunun toplamından sorumludur, biri 1.111'i, öteki 2.222'yi, üçüncüsü 3.333'ü, dördüncüsü 4.444'ü bulur. Sonra **hepsi-topla** (all-gather) gelir: dört toplam dolaşır ve herkeste dördü birden olur. Her kart iki aşamada üçer sayı gönderir. Kart sayısı arttıkça bu pay aşama başına vektörün boyuna yaklaşır ama onu geçmez. Parametre sayısına Ψ dersek gradyanı toplamak, küme ne kadar büyük olursa olsun, kart başına en çok 2Ψ sayı taşır. Pitch Patarasuk ve Xin Yuan 2009'da, veri sıkıştırılmadıkça bundan daha az taşıyan bir düzen kurulamayacağını gösterdi.

İletişim kart sayısıyla büyümüyor ve iş kartlara eşit dağılıyor. Model ise hiç küçülmüyor: 16 baytlık eğitim durumu **her kartta ayrı ayrı** duruyor. Bin kart varsa aynı 128 GB bin kez tekrarlanmıştır.

Samyam Rajbhandari ve arkadaşlarının SC 2020'de sunduğu ZeRO çalışması bu tekrarı kaldırıyor: eğitim durumu veri ekseni boyunca paylara bölünür, her kart yalnız kendi payından sorumlu olur. Üç kademesi var. `N` kart üzerinde:

| Kademe | Kartta kalan | 7,5 milyar parametre, 64 kart |
|---|---|---|
| Bölme yok | 16Ψ | 120 GB |
| Eniyileyici durumu bölünür | 4Ψ + 12Ψ/N | 31,4 GB |
| Gradyan da bölünür | 2Ψ + 14Ψ/N | 16,6 GB |
| Ağırlık da bölünür | 16Ψ/N | 1,88 GB |

Sayılar çalışmanın kendi örneğinden; formüller 106'nın hesabıyla örtüşüyor, çünkü 4 = 2 + 2 (16 bitlik ağırlık artı gradyan) ve 12 eniyileyicinin payıdır. Birinci kademede bu 4Ψ her kartta kalır, bu yüzden kart sayısı ne kadar artarsa artsın kazanç 16 ÷ 4 = 4 katı geçemez. 64 kartta eniyileyici payından da 1,4 GB durduğu için oran 120 ÷ 31,4 = 3,8. Üçüncü kademede böyle bir tavan yok: 64 kartta 64 kat.

İlk iki kademe 2Ψ'lik iletişime hiçbir şey eklemiyor. İndirge-dağıt bittiğinde her kartın elinde zaten toplam gradyanın bir dilimi vardır; ZeRO araya burada girer. Kart o dilimle kendi ağırlık payını günceller ve hepsi-toplada gradyanı değil, güncellenmiş ağırlığı yayar. Üçüncü kademede ağırlıklar da bölünmüştür, hem ileri hem geri geçişten önce toplanmaları gerekir: iki hepsi-topla ve bir indirge-dağıt, 3Ψ. Gradyanın bölündüğü iki kademede bu sayılar, adımda tek mikro yığın varken geçerli. Üçüncü kademede her yeni mikro yığın için ağırlıklar yeniden toplanır, bölünmüş gradyana da yeni bir pay eklenir; dört mikro yığında bir adım 4 × 3Ψ = 12Ψ'ye varır (kendi hesabımız). Yanli Zhao ve arkadaşlarının VLDB 2023 çalışması, üçüncü kademenin, birazdan kuracağımız boru hattıyla bu yüzden kötü birleştiğini yazıyor.

ZeRO modeli kart sayısı kadar küçültebiliyorsa başka bölmelere neden ihtiyaç var? Bir neden bellek. Veri ekseni yığını böler, örneği bölemez: her karta en az bir örnek düşer ve GPT-3 boyunda o tek örneğin ara değerleri 275 GB tutar. Hepsini silip geri geçişte yeniden hesaplamak bunu 4,8 GB'a indirir, ama 106'daki ölçümde her adımı yüzde 39 uzatıyordu.

Öteki neden süre. Yığın sabitken kart ekledikçe kart başına düşen hesap azalır, taşınan sayı azalmaz. Narayanan ve arkadaşları 175 milyar parametreli bir modeli 1.536 örneklik yığınla ölçmüş. Kart sayısı 384'ten 1.536'ya çıkarken yalnız ZeRO'nun üçüncü kademesiyle kart başına verim 144'ten 44 teraFLOP/s'ye düşüyor; kartları matrislere ve katmanlara da dağıtan düzende 153'ten 141'e. 1.536 kartta her karta bir örnek kalır ve eksen orada biter.

## İkinci eksen: ağırlık matrislerini bölmek

Tek bir örneğin hesabını bölmenin bir yolu matrisleri bölmek. **Tensör paralelliğinde** (tensor parallelism) her katmanın ağırlık matrisi kartlara paylaştırılır, her kart yalnız kendi parçasıyla çarpar, parça sonuçlar birleştirilir. Dikkat bloğunda bölme çizgisi hazırdır: başlar birbirinden bağımsızdır, her kart bir baş kümesini alır. İleri beslemeli katmanda ise ilk matris sütunlara, ikincisi satırlara bölünür.

Neden ilki sütunlara, ikincisi satırlara? Küçük bir örnekle görelim; sayılar bizim. Girdi `x = (1; 2)`, ilk matris `A` iki satır dört sütunlu, ikinci matris `B` dört satır iki sütunlu, iki kart var. Kart 1, `A`'nın ilk iki sütununu ve `B`'nin ilk iki satırını, kart 2 kalanları alıyor. `x·A`'nın her sütunu yalnız `x`'e ve `A`'nın o sütununa bağlı olduğu için iki kart kendi yarılarını birbirine hiç sormadan hesaplar: `A`'nın sütunları `(1; 0)`, `(0; 1)`, `(2; 1)` ve `(1; −1)` ise kart 1 `(1; 2)`, kart 2 `(4; −1)` bulur. 3\. makaledeki aktivasyon fonksiyonu, burada negatifleri sıfırlayan ReLU, sayı sayı uygulandığı için yine iletişim gerekmez; kart 2'nin yarısı `(4; 0)` olur. Şimdi her kart kendi yarısını `B`'nin kendi satırlarıyla çarpıyor. `B`'nin satırları `(1; 0)`, `(0; 1)`, `(1; 1)` ve `(2; −1)` ise kart 1 `1·(1; 0) + 2·(0; 1) = (1; 2)`, kart 2 `4·(1; 1) + 0·(2; −1) = (4; 4)` üretir. Bunların hiçbiri tek başına cevap değil; gerçek çıktı ikisinin **toplamıdır**: `(5; 6)`, tek kartta hesaplanacak sonucun aynısı. İletişim blokta bir kez, bu toplamada giriyor.

`A`'yı da satırlara bölseydin kartlar `(1; 0; 2; 1)` ve `(0; 2; 2; −2)` bulurdu. Bunlar yarım kalmış toplamlardır ve ReLU'dan önce birleştirilmeleri gerekir. Kartlar kendi eksilerini toplamadan önce sıfırlarsa son sayı 0 yerine 1 olur, çıktı da `(7; 5)` çıkar. Sütun bölmesi bu ara toplamayı gereksiz kılıyor.

Geri geçişte toplama öbür uçtadır. `x` iki karta da girdiği için kaybın `x`'e göre gradyanı, iki kartın katkısının toplamıdır; çıktının iki sayısının toplamını kayıp sayarsan `(1; 1) + (4; 2) = (5; 3)`. Bir Transformer katmanında böyle iki blok var, dikkat ve ileri besleme. Her biri bir ileri, bir geri toplama ister: Narayanan ve arkadaşlarının katman başına saydığı **dört hepsi-indirge**. Taşınan, ağırlıkların gradyanı değil, token'lara ait bir dizilimdir. Boyu parametre sayısıyla değil `b·s·h` ile büyür: mikro yığın çarpı dizi uzunluğu çarpı vektör boyu.

GPT-3'ün ölçüleriyle, mikro yığın bir iken bu 25,2 milyon sayı eder ve doksan altı katmanda mikro yığın başına 4 × 96 = **384 hepsi-indirge** yapılır. Veri ekseninin adımda bir kez topladığı 175 milyar sayının yanında az görünebilir. Ama bu toplama her mikro yığında yinelenir ve bir adımda yüzlerce mikro yığın olabilir. Üstelik ertelenemez: sıradaki çarpım onun sonucunu ister, kart bekler.

Bu yüzden tensör paralelliği **hızlı bağın bağladığı kartların içinde** kalmalı. Narayanan ve arkadaşlarının 2021'deki kümesinde bu, sekiz kartlık bir sunucuydu. Aralık 2026 itibarıyla 72 kartı aynı hızlı bağla bağlayan raflar satılıyor (örneğin NVIDIA'nın GB200 NVL72'si). Buradan matrisi 72'ye bölmenin iyi olacağı çıkmaz: matris inceldikçe her kartın çarpımı kısalır, toplanan dizilim ise küçülmez.

## Üçüncü eksen: katman yığınını bölmek

**Boru hattı paralelliğinde** (pipeline parallelism) her kart ardışık birkaç katman alır, bitirince çıktısını komşusuna gönderir. Hattın her bölümüne aşama denir. Aşama sınırında taşınan yine `b·s·h` boyunda bir dizilim, ama bu bütün kartların katıldığı bir toplama değil, **noktadan noktaya** bir gönderim. Narayanan ve arkadaşlarının trilyon parametrelik kurulumunda 128 katman 64 aşamaya bölünüyor ve her aşamayı sekiz kart tensör bölmesiyle paylaşıyor. Bir kart her mikro yığında kendi iki katmanı için 8 hepsi-indirge yapıyor. Sekiz kartta her biri dizilimin 2 × 7/8 = 1,75 katını göndermek demek: toplam 14 dizilim. Aşama sınırında ise biri ileri, biri geri iki dizilim gönderiyor, yani yedide biri (kendi hesabımız).

Bedeli başka yerde. Yanping Huang ve arkadaşlarının NeurIPS 2019'da sunduğu GPipe çalışması bunu adıyla koyuyor: ilk mikro yığın hattı doldururken son aşamadaki kartlar boş bekler, son mikro yığın hattı boşaltırken ilk aşamadakiler boş bekler. Bu boş zamana **kabarcık** (bubble) deniyor. Hat her adımın sonunda boşalmak zorundadır, çünkü sonraki yığın yeni ağırlığı bekler.

Kabarcığın ne kadar büyük olduğunu görmek için küçük bir hat çizelim. `p` aşama sayısı, `m` bir hattın adımda işlediği mikro yığın sayısı olsun. Şekil 1'de dört aşama sekiz mikro yığını işliyor; her kutu bir aşamanın bir mikro yığın için yaptığı ileri ya da geri geçiş. İlk mikro yığın aşama 1'den çıkıp aşama 4'e ulaşana kadar aşama 4 üç dilim bekliyor; geri geçiş hattı ters yönde boşaltırken bu kez aşama 1 bekliyor. Kutuları say: her aşama 16 dilim çalışıyor, 6 dilim boş kalıyor.

![Dört satırlı bir zaman çizelgesi: aşama 1'den aşama 4'e, yatayda 22 zaman dilimi. Solda ileri geçiş: 1'den 8'e numaralı mikro yığınlar her aşamada bir dilim kayarak ilerler. Sağda geri geçiş: aynı mikro yığınlar aşama 4'ten aşama 1'e doğru kayar. Kesikli çizgili dilimler boştur; aşama 4 başta üç, aşama 1 ortada altı dilim bekler. Altta hesap: her aşama 2m = 16 dilim çalışır, 2(p − 1) = 6 dilim bekler; boş bölü dolu 6 ÷ 16 = 3 ÷ 8 = (p − 1) ÷ m. m = 32 olsaydı oran 3 ÷ 32, yaklaşık yüzde 9 olurdu. Not: ileri ve geri geçiş eşit süreli çizildi, oran bu varsayıma bağlı değildir.](assets/boru-hattinin-zaman-cizelgesi.svg "Şekil 1 — Hat dolarken ve boşalırken kartlar bekler")

Bu sayım genelleşiyor. `t_f` ve `t_b` bir mikro yığının ileri ve geri geçiş süresi olsun. Hat dolarken `p − 1` ileri geçişlik, boşalırken `p − 1` geri geçişlik süre boşa gider: `(p − 1)·(t_f + t_b)`. Bir aşamanın çalıştığı süre ise `m·(t_f + t_b)`. Aşamalar eşit sürüyor ve geri geçiş tek parça hâlinde sıraya konuyorsa süreler sadeleşir:

**kabarcık oranı = (p − 1) / m**

Bu, boş sürenin **çalışılan** süreye oranı. Toplam sürenin ne kadarının boş geçtiğini sorarsan `(p − 1)/(m + p − 1)`; Şekil 1'de 6 ÷ 22, yüzde 27.

Trilyon parametrelik kurulumda 3.072 kart, sekiz yollu tensör ve altmış dört yollu boru hattı bölmesiyle kullanılıyor; geriye 3.072 ÷ (8 × 64) = 6 yollu veri paralelliği kalıyor ve 3.072'lik yığın buna bölününce hat başına 512 mikro yığın düşüyor. Kabarcık oranı 63 ÷ 512 = yüzde 12,3. Bu son iki adım bizim hesabımız; mikro yığın bir alındı.

Kabarcığı küçültmenin en düz yolu `m`'i büyütmek, yani mikro yığını küçültmek. Bedeli ölçülmüş: tek kartta daha büyük mikro yığın verimi 1,3 kata kadar artırıyor, küçültürken bunu geri verirsin. Trilyonluk örnekte mikro yığın zaten tek örnek, bu yol orada tükenmiş.

İkinci yol Narayanan ve arkadaşlarının **iç içe geçmiş çizelgesi**: her karta bitişik bir katman bloğu yerine `v` ayrı blok verilir ve her mikro yığın hattı `v` kez dolaşır. Şekil 1'in hattında `v` = 2 olsun. Katmanlar sekiz parçaya ayrılır; kart 1 birinci ve beşinci, kart 2 ikinci ve altıncı parçayı alır. Hat artık yarım boy dilimlerle dolup boşaldığı için altı boş dilim üç dilimlik süreye iner, oran 6 ÷ 16 yerine 3 ÷ 16 olur. Genel hâli `(1/v)·(p − 1)/m`.

Vijay Korthikanti ve arkadaşları GPT-3 boyunda bir modeli 8 yollu tensör ve 8 aşamayla 64 karta bölmüş, yığını 64 almış. Oran 7 ÷ 64 = yüzde 10,9; kullandıkları `v` = 3 bunu yüzde 3,6'ya indiriyor (yüzdeler kendi hesabımız). Blok sayısı karttaki katman sayısını geçemez. Burada kart başına 12 katman var; trilyonluk kurulumda 2 katman olduğu için oran 12,3'ten ancak 6,2'ye iner. Karşılığında gönderim `v` katına çıkar, bekletilen ara değer de artar: 64 kartlık kurulumda yüzde 29 (çalışmanın formülüyle kendi hesabımız). Ölçülen kazanç yüzde 10'u bulabiliyor, yığın büyüdükçe kapanıyor, çünkü o zaman kabarcık zaten küçüktür.

Üçüncü yolu 2023'te Penghui Qi ve arkadaşları gösterdi. Komşu aşamanın beklediği yalnız girdiye göre gradyandır; ağırlıklara göre gradyan sonraya bırakılıp boş dilimlere konabilir. Geri geçiş böyle ikiye ayrılınca `(p − 1)/m` geçerliliğini yitirir: daha çok ara değer bekletmeyi göze alan sürümde boşluk, denemelerin çoğunda yüzde 1'in altına inmiş. DeepSeek-V3 de aynı ayrımı kullanan bir çizelgeyle eğitildi.

Boru hattının küçültmediği bir şey var: bir örneğin ara değerleri. Ağırlıklar `p`'ye bölünür, ama hat dolu kalsın diye ilk aşama, birinci mikro yığının gradyanı geri dönene kadar `p` mikro yığını birden bekletir. Her biri için katmanların `1/p`'sini tutar; çarpım yine bütün katmanlardır. GPT-3 boyunda bir örneğin 275 GB'ı, hattı kaça bölersen böl ilk aşamada durur. Üstelik bu, geri geçişi olabildiğince erken başlatan çizelgenin hesabı; Şekil 1'deki gibi önce bütün ileri geçişleri bitirirsen `p` yerine `m` mikro yığın birden bekler.

Yığını sabit tutup kart sayısını iki katına çıkarırsan kabarcığa ne olur? Tensör derecesi hızlı bağın sınırına dayandıysa yaklaşık iki katına çıkar ve fazladan kartları kalan iki eksenden hangisine koyduğun bunu değiştirmez. Boru hattını uzatırsan `p − 1` neredeyse iki katına çıkar. Veri eksenini genişletirsen yığın iki kat fazla hatta paylaşılır ve hat başına düşen mikro yığın sayısı `m` yarıya iner. Trilyonluk örnekte veri eksenini 6'dan 12'ye çıkarmak `m`'i 512'den 256'ya indirir ve oran yüzde 12,3'ten yüzde 24,6'ya çıkar. Bu yüzden ölçek büyürken yığın da büyütülür. Bunun da bir sınırı var: yığın büyüdükçe gradyanın gürültüsü azalır, ama bir noktadan sonra fazladan örnek adımı daha iyi yapmaz ve aynı veriyle yalnız daha az adım atmış olursun. ZeRO'nun yazarları bu eşiğin modele ve veriye göre değiştiğini hatırlatıyor.

### İleri okuma notu: kabarcığı kart sayısına bağlamak

Yukarıdaki sonucu tek bir kesirle de yazmak mümkün. Kart sayısı `n`, tensör derecesi `t`, veri derecesi `d`, genel yığın `B` ve mikro yığın `b` olsun; o zaman `p = n/(t·d)` ve `m = B/(d·b)`. Bunlar `(p − 1)/m` içine konunca `d` sadeleşiyor ve oran `(n/t − d) ÷ (B/b)` oluyor. Boru hattı ile veri derecesini birbirine karşı oynatmanın kabarcığı neden pek değiştirmediği buradan görünüyor: `d`, `n/t`'nin yanında küçük kaldıkça pay neredeyse sabit. Tensör derecesi büyürse oran düşer. Narayanan ve arkadaşlarının `t` = 1 için verdiği `(n − d)/b′` biçimi bunun özel hâli.

## Dördüncü eksen: dizinin kendisini bölmek

Tensör paralelliği ara değerlerin hepsini küçültmez. 106'nın formülüne göre bir katman `s·b·h·(34 + 5as/h)` bayt tutar; `a` baş sayısı, ikinci terim dikkat skorlarının payıdır. Korthikanti ve arkadaşlarının MLSys 2023'te sunduğu çalışma, matrisler `t` karta bölününce her kartta kalanı şöyle yazıyor:

`s·b·h·(10 + 24/t + 5as/(ht))`

Yani 34'ün yalnız 24'ü `t`'ye bölünüyor; 10'u bölünmeden kalıyor. Hangi 10 olduğu 106'daki sayımdan okunur. Orada 34, dikkat bloğundan 11, ileri beslemeli bloktan 19 ve iki katman normalleştirmesinden 4 olarak toplanmıştı. Tensör paralelliği yalnız blokların **içindeki** ara değerleri böler, çünkü yukarıdaki örnekte olduğu gibi her kart yalnız kendi sütunlarının sonucunu tutar. Bloklara giren ve çıkan değerler ise her kartta tam durur: iki normalleştirmenin girdileri 4, dikkat ve ileri besleme bloklarının ilk çarpımına giren ortak girdi 2 + 2, iki bloğun çıkışındaki seyreltme maskeleri 1 + 1. Toplam 10.

Bu 10'un 6'sının durduğu yerlerde yalnız normalleştirme ile seyreltme (dropout, eğitim sırasında bazı değerleri rastgele sıfırlama) çalışır. İkisi de her token'ın vektörünü tek başına işler: beşinci token'ın sonucu altıncıya bakmaz. Öyleyse bu bölgelerde her kartta bütün bir kopya durmak yerine token'lar kartlara dağıtılabilir. **Dizi paralelliği** (sequence parallelism) bunu yapar. Bölünmüş matrislere girmeden önce token'lar bir hepsi-toplayla bir araya gelir, çıkışta indirge-dağıt parça sonuçları toplarken token'ları yeniden dağıtır. Bu ikisi, tensör paralelliğinin zaten yaptığı hepsi-indirgenin iki yarısıdır; araya normalleştirme girmiş olur. Bu toplamalarda taşınan sayı o yüzden artmaz.

Kalan 4, blokların ilk çarpımının bütün token'larla istediği girdidir. Her kart onun da yalnız kendi token'larına düşen parçasını saklar, geri geçişte bir hepsi-toplayla daha tamamlar; bu ek taşıma, o sırada süren gradyan hesabıyla üst üste bindirilir. Süre uzamaz: 22 milyar parametreli bir modelin tek katmanında ileri ve geri geçiş 19,6 milisaniyeden 19,0'a inmiş, çünkü her kart normalleştirme ile seyreltmeyi token'ların yalnız `t`'de biri için yapar.

Sonucu biz hesaplayalım. GPT-3'ün ölçüleriyle parantez içi bölmesiz 34 + 80 = 114'tü. Sekiz yollu tensör paralelliğiyle 10 + 3 + 10 = 23; tensör artı dizi paralelliğiyle 34/8 + 80/8 = 14,25. Son sayı tam olarak 114 ÷ 8'dir. Gigabayta çevirelim: 275 GB, tensör paralelliğiyle 55,5 GB'a, dizi paralelliği eklenince 34,4 GB'a iniyor.

![Tablo: aynı aktivasyon formülü beş düzende, GPT-3 ölçüleri, mikro yığın 1, t = 8. Bölme yok: 34 + 5as/h, 114, 275 GB. Tensör paralelliği: 10 + 24/t + 5as/ht, 23, 55,5 GB. Vurgulu satır, tensör ve dizi: 34/t + 5as/ht, 14,25, 34,4 GB. Bunlara seçici yeniden hesap eklenince: 34/t, 4,25, 10,3 GB. Tam yeniden hesap: 2, 4,8 GB. Birinci kutu: 14,25 tam olarak 114 ÷ 8'dir; dizi paralelliği, tensörün bölmediği 10'u da böler. İkinci kutu: tam yeniden hesabın süre bedeli %36, dördüncü satırdaki düzenin %2; 530 milyar parametre ve 2.240 kartta kullanım oranı %42,1'den %54,2'ye çıkar.](assets/ayni-formul-dort-duzen.svg "Şekil 2 — Neredeyse bölmek ile tam bölmek arasındaki fark")

Şekil 2'nin dördüncü satırında 106'daki seçici yeniden hesaplama ekleniyor: dikkat skorları saklanmaz, geri geçişte yeniden üretilir, onların 10'luk payı da gider. Geriye 4,25 kalır, yani tensör paralelliğinin 23'ünün beşte birinden azı. Çalışmanın bildirdiği 5 katlık kazanç bu ikilinindir, dizi paralelliğinin tek başına payı 1,6 kattır. Ölçümler de ikiliye ait. 530 milyar ve 1 trilyon parametreli kurulumlarda tam yeniden hesaplamanın yüzde 36'lık bedeli yüzde 2'ye iniyor, uçtan uca iş hacmi yüzde 29 ile 32 arasında artıyor. 2.240 kartta 530 milyar parametreli modelin kullanım oranı yüzde 42,1'den yüzde 54,2'ye çıkıyor.

Bu biçim dikkatin içine girmez; orada her kart, kendi başları için dizinin bütün token'larını görür. Dizi çok uzayınca dikkatin kendisini de bölmek gerekir. **Bağlam paralelliğinde** (context parallelism) her kart dizinin bir parçasının sorgularını tutar, ötekilerin anahtar ve değerlerini toplar, yalnız kendi parçasının çıktısını hesaplar. Bu, ayrı kartlar isteyen ayrı bir bölmedir. 8'de Llama 3'ün dördüncü ekseni diye andığımız şey buydu: 8.192 token'lık dizilerle eğitilirken bu eksen kullanılmıyordu, 131.072 token'a geçince 16.384 kart 8 yollu tensör, 16 yollu bağlam, 16 aşama ve 8 yollu veri olarak paylaştırıldı.

## Dördünü çarpmak

Bu bölmeler birbirinin yerine geçmez, çarpılır. Kart sayısı `n`, tensör derecesi `t`, boru hattı derecesi `p` ve veri derecesi `d` olmak üzere `n = t · p · d`. Dizi paralelliği tensörün kartlarını kullandığı için çarpana girmez; bağlam paralelliği kullanılıyorsa kendi çarpanıyla girer. Şekil 3 dört bölmeyi aynı dört kartta yan yana koyuyor.

![Dört satır, her satırda dört kart; her kartta tuttuğu katmanlar, matris payı ve yığın ya da dizi payı yazılı, bölünen şey vurgulu. Veri: bütün katmanlar, tam matrisler, yığının 1/4'ü; gradyanlar adım sonunda tek bir hepsi-indirgeyle toplanır (2Ψ). Tensör: matrisin 1/4'ü, bütün yığın; her katmanda dört hepsi-indirge, hızlı bağın içinde. Boru hattı: katman 1–24, 25–48, 49–72 ve 73–96; oklar komşu karta gider, bedeli kabarcık. Dizi: matrisin 1/4'ü ve dizinin 1/4'ü; dizi yalnız normalleştirme ve seyreltmede bölünür, hepsi-indirge ikiye ayrılır. Altta not: dört kart örnektir, 96 katman GPT-3'ün ölçüsüdür.](assets/dort-bolme-ekseni.svg "Şekil 3 — Her eksen kartlara başka bir şeyi bölüyor")

Hangi bölmenin hangi kalemi küçülttüğü, girişteki iki sayıya dönünce görülür. GPT-3 boyundaki model 8 yollu tensör ve 8 aşamayla 64 karta bölünsün. Eğitim durumu ikisine de bölünür, 2.800 GB'tan kart başına 43,8 GB'a iner. Bir örneğin ara değerlerini tensör bölmesi 275 GB'tan 55,5'e, dizi bölmesi 34,4'e indirir; boru hattı bunu değiştirmez. Toplam 78,2 GB, 80 GB'lık kartta pay kalmaz. Seçici yeniden hesaplama ara değerleri 10,3 GB'a indirince 54 GB ile sığar. Kurulum Korthikanti ve arkadaşlarının; gigabaytlar bizim hesabımız ve iç içe geçmiş çizelgenin kullanılmadığı durum için.

Burada iki ayrı karar var. Modelin kaç karta bölüneceğini **modelin boyu** belirler: tensör ve boru hattı dereceleri eğitim durumu ile ara değerler sığana kadar büyütülür, artan kartlar veri eksenine verilir. Hangi bölmenin nereye konacağını ise **kümenin şekli** belirler. Bir sunucunun içindeki kartlar birbirine çok hızlı bir bağla, sunucular ise görece yavaş bir ağla bağlı. Trilyonluk kurulumda bir kart bir adımda tensör toplamaları için 752 GB, boru hattı için 107 GB, veri toplaması için 6,6 GB taşıyor (kendi hesabımız, sayı başına 2 bayt). En çok taşıyan en hızlı bağa konur: tensör sunucunun içine, boru hattı sunucular arasına, veri en dışa. Bağların hepsi aynı hızda olsaydı bu sıranın bir gerekçesi kalmazdı. Narayanan ve arkadaşlarının ölçümünde aynı kart sayısında kötü seçilmiş bir bileşim iki kata kadar düşük iş hacmi veriyor.

Aynı çalışma sunucular arası ağın yükünü de ölçmüş ve sıra ters görünüyor. Ölçülen, kesim bandı: ağı ikiye böldüğünde iki yarı arasından saniyede geçen veri (89). Veri kopyaları arasındaki hepsi-indirgeler saniyede 12,9 TB, boru hattı 892 GB kullanıyor. Çalışma nedenini yazmıyor; bizim açıklamamız zamanlama. Veri ekseni az taşır ama hepsini adımın sonunda, bütün kartlar birden taşır. Boru hattı daha çok taşır, ama adıma yayarak ve yalnız komşusuna.

![Üç bölme. Üstte 3.072 kart = 8 × 64 × 6 ve bir kartın bir adımda taşıdığı: 8 yollu tensör, sunucu içinde, 752 GB; 64 yollu boru hattı, sunucular arasında, 107 GB; 6 yollu veri, en dışta, 6,6 GB. Ortada sunucular arası ağın kullandığı kesim bandı: hepsi-indirge 12,9 TB/s, boru hattı 892 GB/s. Altta tablo; model, t × p, kart, yığın, TFLOP/s, tepenin yüzdesi. 1,7 milyar: 1 × 1, 32, 512, 137, 44. 18,4 milyar: 8 × 1, 256, 1.024, 135, 43. 145,6 milyar: 8 × 8, 1.536, 2.304, 148, 47. 529,6 milyar: 8 × 35, 2.520, 2.520, 163, 52. 1.008 milyar: 8 × 64, 3.072, 3.072, 163, 52.](assets/uc-eksenin-carpimi.svg "Şekil 4 — Model, yığın ve kart birlikte büyürken verim korunuyor")

Şekil 4'ün tablosu bu yerleşimle on model boyunda yapılan ölçümlerden beşi. Kart başına verim 137'den 163 teraFLOP/s'ye, tepe hızın yüzde 44'ünden 52'sine çıkıyor; arada, 18,4 milyarlık modelde yüzde 43'e iniyor. Artış kart sayısından gelmiyor. Tabloda model, yığın ve kart birlikte büyüyor ve büyüyen matrisler kartı daha iyi dolduruyor. Modeli ve yığını sabit tutup yalnız kart eklediğinde verim düşer; yukarıda 153'ten 141'e inmişti. Bu yüzdeler yeniden hesaplanan ileri geçişi de sayıyor. 106'nın onu saymayan ölçüsüyle yüzde 52 yaklaşık 39 eder (kendi hesabımız), o yüzden 54,2 ile yan yana okunmaz.

İletişimin bir kısmı hesabın **altına saklanabilir**. Ölçüt, sonucunu kimin beklediğidir. Bir katmanın gradyanını adımın sonuna kadar kimse beklemez; toplaması, öteki katmanların geri geçişi sürerken akabilir. Zhao ve arkadaşlarının çalışması bunu yapıyor, bölünmüş ağırlıkları da bir sonraki katman hesaplanırken önceden topluyor. Tensör toplamasının sonucunu ise hemen sıradaki çarpım ister. Taşınan hacim iki durumda da değişmez; değişen, o hacmin adımı uzatıp uzatmadığıdır.

Uzmanlar karışımında bir bölme daha var: uzmanlar kartlara dağıtılır ve her katmanda her karttan her karta trafik doğar (85). Yoğun modelde bu bölme yoktur. DeepSeek-V3 16 aşama ve 64 yollu uzman bölmesiyle eğitildi, tensör bölmesi hiç kullanılmadı.

## Bölmenin disiplini

Bir modeli bölerken sırayla üç soru sor.

1. **Hangi kalem sığmıyor?** Eğitim durumu, tek bir örneğin ara değerleri ya da süre olabilir. İlk ikisi tek karta sığıyor ve süre de yetiyorsa bölmek yalnız iletişim ekler.
2. **Onu hangi bölme küçültür?** Eğitim durumunu ZeRO, tensör ve boru hattı küçültür. Bir örneğin ara değerlerini tensör, dizi ve bağlam bölmesi küçültür; veri ve boru hattı dokunmaz. Süre için kart ekleyeceksen yığın da büyümelidir, yoksa ya kabarcık büyür ya da kart başına iş azalır.
3. **İstediği iletişim hangi bağdan geçer ve saklanabilir mi?** Sonucu hemen beklenen ve sık yinelenen toplama en hızlı bağın içinde kalır. Adımın sonuna kadar beklenmeyen, hesabın altına saklanabilir.

Bölmek hız kaybının bir kısmına hiç dokunmaz. Kabarcık ve kartı bekleten toplamalar kartlar arasındadır. Ama Şekil 4'ün ilk satırında model hiç bölünmemişti, kartlar yalnız adımın sonunda bir kez gradyan topluyordu ve verim yine tepe hızın yüzde 44'ündeydi. Kaybın büyük bir payı kartın içinde oluşuyor.

### Sırada ne var

Tepe hızın yarısında çalışan bir kart, zamanın yarısında boş duruyor demek değildir; sürekli meşgul olup yine de az işlem çıkarabilir. Sıradaki makale tek bir kartın içine bakıyor: meşgul bir kartı yavaşlatan nedir ve aynı matematik aynı kartta nasıl hızlanır?

## Kaynakça

- Narayanan, D., Shoeybi, M., Casper, J., LeGresley, P., Patwary, M., Korthikanti, V., Vainbrand, D., Kashinkunti, P., Bernauer, J., Catanzaro, B., Phanishayee, A. & Zaharia, M. (2021). *Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM*. SC 2021, s. 1–15. [Bağlantı](https://doi.org/10.1145/3458817.3476209)
- Patarasuk, P. & Yuan, X. (2009). *Bandwidth Optimal All-reduce Algorithms for Clusters of Workstations*. Journal of Parallel and Distributed Computing, 69(2), s. 117–124. [Bağlantı](https://doi.org/10.1016/j.jpdc.2008.09.002)
- Rajbhandari, S., Rasley, J., Ruwase, O. & He, Y. (2020). *ZeRO: Memory Optimizations Toward Training Trillion Parameter Models*. SC 2020. [Bağlantı](https://doi.org/10.1109/SC41405.2020.00024)
- Zhao, Y., Gu, A., Varma, R., Luo, L., Huang, C.-C., Xu, M., Wright, L., Shojanazeri, H., Ott, M., Shleifer, S., Desmaison, A., Balioglu, C., Damania, P., Nguyen, B., Chauhan, G., Hao, Y., Mathews, A. & Li, S. (2023). *PyTorch FSDP: Experiences on Scaling Fully Sharded Data Parallel*. Proceedings of the VLDB Endowment, 16(12), s. 3848–3860. [Bağlantı](https://doi.org/10.14778/3611540.3611569)
- NVIDIA. *NVIDIA GB200 NVL72*. Üretici ürün sayfası (erişim: 23 Aralık 2026). [Bağlantı](https://www.nvidia.com/en-us/data-center/gb200-nvl72/)
- Huang, Y., Cheng, Y., Bapna, A., Firat, O., Chen, M. X., Chen, D., Lee, H., Ngiam, J., Le, Q. V., Wu, Y. & Chen, Z. (2019). *GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism*. NeurIPS 2019. [Bağlantı](https://papers.nips.cc/paper_files/paper/2019/hash/093f65e080a295f8076b1c5722a46aa2-Abstract.html)
- Korthikanti, V. A., Casper, J., Lym, S., McAfee, L., Andersch, M., Shoeybi, M. & Catanzaro, B. (2023). *Reducing Activation Recomputation in Large Transformer Models*. MLSys 2023. [Bağlantı](https://proceedings.mlsys.org/paper_files/paper/2023/hash/80083951326cf5b35e5100260d64ed81-Abstract-mlsys2023.html)
- Qi, P., Wan, X., Huang, G. & Lin, M. (2023). *Zero Bubble Pipeline Parallelism*. arXiv ön çalışması. [Bağlantı](https://arxiv.org/abs/2401.10241)
- DeepSeek-AI (2024). *DeepSeek-V3 Technical Report*. arXiv ön çalışması (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2412.19437)
- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
