---
article_id: article_af059184-faf5-4f7e-a38f-72e361d05f4a
title: "Cebirsel Yapılar ve Boolean Cebiri"
slug: cebirsel-yapilar-ve-boolean-cebiri
category: discrete-math
level: intermediate
reading_order: 8
summary: "Bir işlemin hangi kurallara uyduğunu bilmek sana onunla ne yapma izni verir? Uzun bir hesabı bölmekten kayıp bir veri bloğunu geri bulmaya, bir mantık ifadesini kısaltmaya kadar her iznin hangi kuraldan geldiğini ve nerede kalktığını gösterir."
tags:
  - cebirsel-yapilar
  - grup
  - monoid
  - kafes
  - boolean-cebiri
content_hash: sha256:765583b7719438c8511e70fc7c737ec3b4b3c0132cd48a43efb3faee4c56200f
classification_version: 1
classification_batch: 2
revised_at: "2026-12-24"
revision_note: "Birleşmeli olmayan işlemin paralel hesaplanamayacağı, üç Boolean sisteminin izomorf olduğu ve eşliğin yedek sayıldığı yanlışlar düzeltildi."
---
## Aynı kuralları paylaşan yapılar

Bir sayıya 7 ekledin, sonra vazgeçtin: −7 eklersen baştaki sayıya dönersin. Bir kümeyi {a, b} ile birleştirip {a, b, c} bulduysan geri dönüş yoktur, çünkü birleşim eleman silmez. Üstelik baştaki küme {c} de olabilir, {a, c}, {b, c} ya da {a, b, c} de; dördü de aynı sonucu verir.

Fark, iki işlemin uyduğu kurallardadır: toplamada her sayının etkisini silen bir sayı vardır, birleşimde böyle bir küme yoktur. Önermelerin "veya"sına, fonksiyonların bileşkesine, bit dizilerine uygulanan işlemlere de hangi kurallara uyduklarını sorabilirsin. Yanıtlar yapıdan yapıya değişir ve sağlanan her kural bir izin verir. Birleşme varsa uzun bir hesabı bölebilirsin. Birim eleman varsa boş girdinin de cevabı bellidir. Bu ikisine her elemanın tersi de eklenirse her adımı geri alabilirsin.

## İkili işlem ve dört soru

Bir S kümesinin iki elemanını alıp yine S'den tek bir sonuç veren kurala S üzerinde **ikili işlem (binary operation)** denir. Elindeki kuralı tanımak için dört soruyu sırayla sorarsın.

**Kapalılık (closure).** Sonuç yine S'de mi? Doğal sayılarda çıkarma kapalı değildir: 3 − 5 doğal sayı değildir. Kapalılık sağlanmıyorsa geri kalan soruların anlamı yoktur, çünkü elindeki şey S üzerinde bir işlem değildir.

**Birleşme (associativity).** (a ∗ b) ∗ c ile a ∗ (b ∗ c) her zaman eşit mi? Toplama ve çarpma birleşmelidir; çıkarma değildir, çünkü (8 − 3) − 2 = 3 ama 8 − (3 − 2) = 7. Kural parantezin yeriyle ilgilidir; iki şeyi birleştirmekle karıştırma.

**Birim eleman (identity element).** Her a için a ∗ e = e ∗ a = a olan bir e var mı? Toplamada 0, çarpmada 1, dizileri uç uca eklemede boş dizi, küme birleşiminde boş kümedir.

**Ters eleman (inverse element).** Her a için a ∗ b = b ∗ a = e olan bir b var mı? Tam sayılarda a'nın toplamaya göre tersi −a'dır; çarpmaya göre tersi olanlar yalnız 1 ile −1'dir: 2'nin tersi olacak 1/2 tam sayı değildir. Tanım e'yi kullandığı için bu soru birim elemandan sonra gelir. Birleşmeli bir işlemde ters tektir: b ile c ikisi de a'nın tersiyse b = b ∗ (a ∗ c) = (b ∗ a) ∗ c = c.

Beşinci bir soru daha vardır ama aşağıdaki tanımların hiçbirinde zorunlu değildir: **değişme (commutativity)**, yani a ∗ b = b ∗ a. Uç uca eklemede "ab" ile "ba" farklıdır. Bileşkede de sıra önemlidir: f(x) = x + 1 ve g(x) = 2x için f(g(3)) = 7, g(f(3)) = 8.

## Yarıgrup, monoid, grup

Bu dört sorunun cevabı bir merdiven oluşturur ve her basamak bir isim taşır. Şekil 1'de üst üç basamağın işlemi hep toplamadır, yalnız küme büyür.

![Dört basamaklı merdiven. En altta kapalı ikili işlem var, örneği tam sayılarda çıkarma ve birleşmeli değil. Birleşme eklenince yarıgruba çıkılıyor, örneği 1, 2, 3 diye giden sayılarda toplama. Birim eleman eklenince monoid geliyor, aynı sayılara 0 katılmış. Ters eleman eklenince en üstteki gruba varılıyor, örneği tam sayılarda toplama, 3'ün tersi −3. Alttaki not değişmenin hiçbir basamakta zorunlu olmadığını söylüyor.](assets/cebirsel-yapi-merdiveni.svg "Şekil 1 — Yarıgruptan gruba: her basamakta eklenen tek aksiyom")

**Yarıgrup (semigroup)**, üzerinde birleşmeli bir ikili işlem tanımlı kümedir; işlem kapalı olduktan sonra tek koşul birleşmedir. Boş olmayan diziler, uç uca ekleme altında yarıgruptur.

**Monoid**, birim elemanı da olan yarıgruptur. Bütün diziler (boş dizi dâhil) uç uca ekleme altında monoiddir; boş dizi birim elemandır. Doğal sayılar (0 dâhil sayıldığında) toplama altında monoiddir; birim eleman 0'dır. 0'ı dışarıda bırakırsan elinde yalnızca bir yarıgrup kalır.

**Grup (group)**, her elemanın tersi de olan monoiddir. Tam sayılar toplama altında gruptur. Doğal sayılar toplama altında grup **değildir**, çünkü 3'ün toplamaya göre tersi olan −3 kümede yoktur. Tam sayılar çarpma altında da grup değildir: birim eleman 1 vardır ama 2'nin tersi yoktur. Bir kümeden kendisine giden fonksiyonlar bileşke altında monoiddir; yalnız birebir ve örten olanları alırsan grup elde edersin, çünkü geri götüren fonksiyon ancak onlarda vardır.

**Problem.** Beş elemanlı Z₅ kümesi, yani {0, 1, 2, 3, 4}, mod 5 toplama altında grup mudur?

**Strateji.** Dört soruyu sırayla sor; her birine tek cümlelik gerekçe ver.

**Adımlar.** Kapalılık: mod 5 toplamanın sonucu her zaman 0–4 aralığındadır. Birleşme: mod alma işlemi toplamanın birleşme özelliğini bozmaz, çünkü kalan almak sayıdan yalnız 5'in bir katını atar; kalanı en sonda almakla her adımda almak aynı sonucu verir. Birim eleman: 0. Ters: a'nın tersi 5 − a'dır (0'ın tersi 0'dır); örneğin 3 + 2 = 5 ≡ 0. Dördü de sağlandı, Z₅ bir gruptur. Gerekçelerin hiçbiri 5'e özgü değildir; mod n toplama her pozitif n için gruptur.

**Savunma.** Aynı soruyu mod 5 **çarpma** için sorsaydık cevap hayır olurdu: 0 ile her çarpım 0'dır, 1 hiç çıkmaz, yani 0'ın çarpmaya göre tersi yoktur. Sıfırı dışarıda bırakıp {1, 2, 3, 4} kümesine bakarsak cevap tekrar evet olur ve bunu 5'in asal olması sağlar. a bu kümeden, x ile y Z₅'ten olsun; a·x ile a·y aynı kalanı versin. O zaman 5, a·(x − y) çarpımını böler. Asal bir sayı bir çarpımı bölüyorsa çarpanlardan en az birini böler; a'yı bölmediğine göre x − y'yi böler, demek ki x ile y aynı elemandır. Öyleyse a ile çarpmak farklı elemanları farklı yerlere götürür. 0 zaten 0'a gittiği için dört eleman, sıfırdan farklı dört yeri doldurur. Sonucun 0 olmaması kapalılığı, dolan yerlerden birinin 1 olması tersi verir. Birleşme toplamadaki gerekçeyle tam sayı çarpmasından gelir, birim eleman 1'dir; dört soru da tamam. Örneğin 2 ile çarpmak 1, 2, 3, 4'ü sırayla 2, 4, 1, 3'e götürür; 1'i veren 3, 2'nin tersidir.

Asal olmayan bir modda, diyelim 6'da, {1, 2, 3, 4, 5} daha ilk soruda düşer: 2 · 3 = 6 ≡ 0 ve 0 kümede yoktur. Tersler de eksiktir: 2 · x yalnız 0, 2 ve 4 kalanını verdiği için 2 · x ≡ 1 (mod 6) denkleminin çözümü yoktur. Yapının adını söylemek yetmez; hangi aksiyomun nerede kırıldığını göstermek gerekir.

Aynı kümede iki işlemi birlikte tutan yapının da adı vardır: **halka (ring)**. Toplama değişmeli bir gruptur, çarpma birleşmelidir ve toplamaya dağılır: a·(b + c) = a·b + a·c, iki yandan da. Çarpma için ters istenmez; tam sayılar da mod 6 da bu yüzden halkadır.

## Birleşme neden mühendislik sorusudur

Birleşme, uzun bir hesabı bölmene izin veren kuraldır. Bir listeyi tek bir değere indirgediğini düşün: tam sayıları toplama, en büyüğü bulma, dizileri uç uca ekleme. Kural üç eleman için yazılmıştı, ama dört elemana tek adımda taşınır: ((a ∗ b) ∗ c) ∗ d = (a ∗ b) ∗ (c ∗ d), çünkü a ∗ b'yi tek bir eleman sayıp kuralı bir kez uygularsın. Aynı adım tümevarımla her uzunluğa gider. Demek ki işlem birleşmeliyse listeyi istediğin yerden parçalara böler, her parçayı ayrı bir iş parçacığına (thread) verir ve sonuçları listedeki sırayla bir araya getirirsin; sonuç değişmez. Sıra koşulunu ancak değişme kaldırır: toplamada hangi parçanın önce bittiği önemsizdir, ama "kar" ile "adeniz" ters eklenirse "adenizkar" çıkar.

İşlem birleşmeli değilse parçaları aynı işlemle bir araya getiremezsin. 100 − 1 − 2 − 3 − 4 − 5 − 6 − 7 = 72'dir. Ortadan bölüp iki yarıyı birbirinden çıkarırsan (100 − 1 − 2 − 3) − (4 − 5 − 6 − 7) = 94 + 14 = 108 bulursun. Hesap yine de paralel yapılabilir, çünkü a − b, a + (−b) demektir ve toplama birleşmelidir. Bir iş parçacığı 1 + 2 + 3 = 6'yı, öbürü 4 + 5 + 6 + 7 = 22'yi bulur, sonra 100 − (6 + 22) = 72.

Kural, kümeyle işleme birlikte aittir. Tam sayılarda birleşmeli olan toplama, bilgisayarın ondalık sayılarında (kayan noktalı, floating-point) birleşmeli değildir, çünkü her ara sonuç yuvarlanır: `(0.1 + 0.2) + 0.3` hesabı `0.6000000000000001`, `0.1 + (0.2 + 0.3)` hesabı `0.6` verir. Böyle bir toplamı kaç parçaya böldüğün son basamakları değiştirebilir.

Birim eleman burada boş parçanın sonucudur: bir iş parçacığına boş bir dilim düşerse onu döndürür ve öbür sonuçlar değişmez. Boş dilimlere de bir cevap vermek gerekiyorsa soru "bu işlem bir monoid mi kuruyor?" sorusuna dönüşür. Tam sayılarda en büyüğü bulmanın birim elemanı yoktur, çünkü en küçük tam sayı yoktur; ama boş olmayan parçalara bölünerek yine paralel yürür.

Ters eleman da kaybolan veriyi geri getirir. İki bit dizisini alt alta yazıp her sütunda 1'lerin sayısı tekse 1, çiftse 0 yazan işleme **XOR** denir, işareti ⊕'tur; bit bit mod 2 toplamadır. n bitlik diziler XOR altında gruptur: birim eleman sıfır dizisi (üç bitte 000), her elemanın tersi ise kendisidir. A = 101, B = 110 ve C = 100 bloklarının yanında P = A ⊕ B ⊕ C = 111 özetini de sakla. B kaybolursa kalanları özete ekle: P ⊕ A ⊕ C = 111 ⊕ 101 ⊕ 100 = 110. P'yi açarsan ifade A ⊕ B ⊕ C ⊕ A ⊕ C olur. Değişme aynı blokları yan yana getirir, birleşme önce onları hesaplamana izin verir, her çift sıfır dizisine iner, sıfır dizisi de birim olduğu için düşer; geriye B kalır. Özeti OR'la, yani en az bir 1 bulunan sütuna 1 yazarak hesaplasaydın yine 111 bulurdun, ama 010, 011, 110 ve 111 bloklarının dördü de bu özete uyduğu için B'yi seçemezdin.

Eşlik (parity) tutan disk dizileri bozulan bir diskin bloklarını böyle hesaplar. Yöntem tek kayıp içindir: B ile C birlikte giderse elinde yalnız B ⊕ C kalır ve ikisini ayıramazsın. Yedeğin yerini de tutmaz: silinen bir dosyanın eski içeriği eşlikte durmaz.

## Kısmi sıradan kafese

Aynı dört soruyu kümelerin birleşimine sor. Kapalıdır, birleşmelidir, birimi boş kümedir. Dördüncü soruda kalır: içinde eleman olan bir A'ya ne eklersen ekle boş kümeye dönemezsin, ters yoktur. Kesişimde (birimi, üzerinde çalıştığın bütün elemanların kümesi olan **evrensel küme**), önermelerin "ve"si ile "veya"sında, AND ile OR'da da sonuç aynıdır. Bu yapılarda işi, birbirine bağlı iki işlem görür; ikisi de A ⊆ B gibi bir sıradan doğar.

Kümeler yazısında tanımlanan **kısmi sıra (partial order)** yansımalı, ters simetrik ve geçişli bir bağıntıydı. Kısmi sıralı bir kümeyi çizmenin standart yolu **Hasse diyagramıdır**: elemanlar düğüm, "hemen üstünde" ilişkisi ise yukarı doğru çizilen kenardır; yansımalılık ve geçişlilikten gelen kenarlar okunabilirlik için çizilmez, çünkü zaten tanımdan bilinirler.

İki elemanın ikisinin de üstünde duran her elemana onların üst sınırı denir. Üst sınırlardan biri öbürlerinin hepsinin altındaysa ona **en küçük üst sınır (least upper bound, join)** denir ve a ∨ b yazılır. Aynı tanımı aşağı doğru kurarsan **en büyük alt sınır (greatest lower bound, meet)** çıkar ve a ∧ b yazılır.

**Kafes (lattice)**, her eleman ikilisinin hem en küçük üst sınırı hem en büyük alt sınırı bulunan kısmi sıralı kümedir. Her kısmi sıra böyle değildir. {1, 2, 3, 12, 18, 36} sayılarını "böler" bağıntısıyla sırala: 2 ile 3'ün üst sınırları 12, 18 ve 36'dır. 12 ile 18 birbirini bölmediği için hiçbiri öbür ikisinin altında kalmaz; 2 ∨ 3 yoktur. Kümeye 6'yı eklersen 2 ∨ 3 = 6 olur ve küme kafese dönüşür.

![Solda a, b, c elemanlı kümenin sekiz alt kümesinin Hasse diyagramı: altta boş küme, üstünde tek elemanlılar, sonra iki elemanlılar, en üstte kümenin kendisi. {a} ile {b} işaretli; onlardan çıkan vurgulu kenarlar yukarıda {a, b} kümesinde, aşağıda boş kümede buluşuyor. {b, c} kesik çizgiyle çevrili. Sağdaki yazılar üst sınırın birleşim, alt sınırın kesişim olduğunu ve kesik çizgili {b, c} kümesinin {a} kümesinin tümleyeni olduğunu söylüyor: ikisinin üst sınırı en üstteki, alt sınırı en alttaki eleman.](assets/altkume-kafesi.svg "Şekil 2 — Güç kümesi kafesi: en küçük üst sınır birleşim, en büyük alt sınır kesişimdir")

**Güç kümesi kafesi.** Bir kümenin bütün alt kümeleri, kapsama (⊆) ile kısmi sıralanır. İki alt kümenin en küçük üst sınırı birleşimleri, en büyük alt sınırı ise kesişimleridir. Nedeni kısa: A ile B'yi içeren her küme ikisinin bütün elemanlarını, yani A ∪ B'yi de içerir; birleşim bu yüzden bütün üst sınırların altındadır. Şekil 2 üç elemanlı kümede bunu gösteriyor; en altta boş küme, en üstte kümenin kendisi durur.

**Bölen kafesi.** Pozitif bir tam sayının pozitif bölenleri, "böler" bağıntısıyla kısmi sıralanır. İki bölenin en küçük üst sınırı en küçük ortak katları (ekok), en büyük alt sınırı en büyük ortak bölenleridir (ebob); çünkü iki sayının her ortak katı ekok'larının da katıdır, her ortak böleni de ebob'larını böler. 12'nin bölenleri {1, 2, 3, 4, 6, 12} böyle bir kafestir.

Bir kafeste bazı ek özellikler olabilir ya da olmayabilir. Kafes **sınırlıysa** en küçük bir eleman (0 diyelim) ve en büyük bir eleman (1 diyelim) vardır. **Dağılmalıysa (distributive)** iki işlem birbirine dağılır: a ∧ (b ∨ c) = (a ∧ b) ∨ (a ∧ c) ve a ∨ (b ∧ c) = (a ∨ b) ∧ (a ∨ c). **Tümleyenliyse (complemented)** her a için, a ∨ b = 1 ve a ∧ b = 0 olan bir b vardır.

Tümleyeni ters elemanla karıştırma. Ters, seni işlemin birimine döndürür: a + (−a) = 0. ∨ işleminin birimi 0'dır, ama a ile tümleyeninin ∨'si öbür uca, 1'e gider. Tümleyen bir birleşimi geri almaz, ifadeleri kısaltmaya yarar.

## Boolean cebiri

**Boolean cebiri**, en küçük ve en büyük elemanı olan, hem dağılmalı hem tümleyenli bir kafestir.

Dağılma burada tümleyenin tek olmasını sağlar. b ile c ikisi de a'nın tümleyeniyse b = b ∧ (a ∨ c) = (b ∧ a) ∨ (b ∧ c) = b ∧ c olur; aynı yolla c = b ∧ c, demek ki b = c. a′ yazımı bu sayede tek bir elemanı gösterir. {1, 2, 3, 5, 30} sayılarının "böler" sırasıyla kurduğu kafes dağılmalı değildir ve orada 2'nin iki tümleyeni vardır, 3 ile 5.

Alt kümeler bu tanımı sağlar. Önermelerde sıra şudur: p ≤ q, "p → q her zaman doğru" demektir. Denk önermeler tek eleman sayılır, yoksa ters simetri bozulur. "p veya q" hem p'den hem q'dan çıkan en güçlü sonuçtur, yani en küçük üst sınırdır. Devrelerde elemanlar, girişlere bakıp 0 ya da 1 veren fonksiyonlardır. **Kapı (gate)**, bir ya da birkaç bitten tek bit üreten küçük devredir; ∨ yerine +, ∧ yerine · yazılır, tümleyen yine üs işaretiyle gösterilir: x′. Aşağıdaki tablo karşılıkları satır satır eşliyor.

| Boolean cebiri | Küme cebiri | Önerme mantığı | Devre |
|---|---|---|---|
| a ∨ b | A ∪ B | p veya q | OR: x + y |
| a ∧ b | A ∩ B | p ve q | AND: x · y |
| a′ (tümleyen) | A′ (tümleyen) | ¬p | NOT: x′ |
| 1 (en büyük) | evrensel küme | totoloji | sabit 1 |
| 0 (en küçük) | boş küme | çelişki | sabit 0 |
| a ∨ a′ = 1 | A ∪ A′ = evrensel küme | p ∨ ¬p totolojidir | x + x′ = 1 |
| a ∧ a′ = 0 | A ∩ A′ = boş küme | p ∧ ¬p çelişkidir | x · x′ = 0 |
| a ∧ (b ∨ c) = (a ∧ b) ∨ (a ∧ c) | A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) | x·(y + z) = x·y + x·z |
| a ∨ (b ∧ c) = (a ∨ b) ∧ (a ∨ c) | A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) | p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) | x + y·z = (x + y)·(x + z) |
| (a ∨ b)′ = a′ ∧ b′ | (A ∪ B)′ = A′ ∩ B′ | ¬(p ∨ q) ≡ ¬p ∧ ¬q | (x + y)′ = x′ · y′ |

Son satır, mantık yazısında denklik olarak gördüğün De Morgan kuralıdır; tanımda yoktur, üstündeki satırlardan çıkar. a ∨ b'nin tek bir tümleyeni olduğuna göre, a′ ∧ b′ ifadesinin o işi gördüğünü göstermek yeter:

- (a ∨ b) ∨ (a′ ∧ b′) = (a ∨ b ∨ a′) ∧ (a ∨ b ∨ b′) = 1 ∧ 1 = 1
- (a ∨ b) ∧ (a′ ∧ b′) = (a ∧ a′ ∧ b′) ∨ (b ∧ a′ ∧ b′) = 0 ∨ 0 = 0

Bu iki satırda harflerin küme mi, önerme mi, devre işareti mi olduğuna hiç bakmadık. Bu yasalardan bir kez türettiğin her özdeşlik, o yüzden üç sütunda birden geçerlidir.

Her kafes bu tanımı sağlamaz. 12'nin bölen kafesinde en küçük eleman 1, en büyük eleman 12'dir; tanımdaki 0'ın yerinde 1 sayısı, 1'in yerinde 12 durur. Kafes dağılmalıdır; bütün bölen kafesleri öyledir, çünkü ekok her asalın büyük kuvvetini, ebob küçük kuvvetini alır ve sayılarda büyüğü alma ile küçüğü alma birbirine dağılır. Yine de Boolean cebiri **değildir**: 2'nin tümleyeni olması için ebob(2, b) = 1 ve ekok(2, b) = 12 olan bir b gerekir; ebob koşulunu sağlayan bölenler yalnızca 1 ve 3'tür, ama ekok(2, 1) = 2 ve ekok(2, 3) = 6, ikisi de 12 değildir. Engel, 12 = 2 · 2 · 3'te 2'nin iki kez geçmesidir: ekok'un 12 olması için b iki tane 2 taşımalıdır, o zaman da ebob(2, b) en az 2 olur.

30 = 2 · 3 · 5'te hiçbir asal iki kez geçmez; böyle sayılara karesiz denir. Bir bölenin dışında kalan asalların çarpımı onun tümleyenidir. 2'nin tümleyeni 15'tir, çünkü ebob(2, 15) = 1 ve ekok(2, 15) = 30. 30'un bölen kafesi hem dağılmalı hem tümleyenlidir, yani Boolean cebiridir. Sekiz elemanı vardır ve {2, 3, 5} kümesinin alt kümeleriyle birebir eşleşir. 10'u {2, 5}'e, 15'i {3, 5}'e gönder: ekok(10, 15) = 30 birleşime, ebob(10, 15) = 5 kesişime karşılık gelir. İşlemleri böyle koruyan eşlemeye **homomorfizma (homomorphism)**, birebir ve örten olanına **izomorfizma (isomorphism)** denir. Aynı yasalara uymak izomorf olmaya yetmez: {0, 1} de Boolean cebiridir, ama iki elemanı sekiz elemanla birebir eşleyemezsin.

## Devre sadeleştirme

Boolean cebirinin en görünür karşılığı devre tasarımıdır. Bir Boolean fonksiyonunu daha az kapıyla gerçekleştirmek, daha ucuz ve daha küçük donanım demektir; hız ise devrenin derinliğine, yani girişten çıkışa giden en uzun yoldaki kapı sayısına bağlıdır.

**Problem.** F(x, y) = x·y + x·y′ + x′·y fonksiyonunu sadeleştir ve kazancı say.

**Strateji.** Ortak çarpanı dışarı al, tümleyen kuralını uygula, sonra toplamayı çarpmanın üzerine dağıt.

**Adımlar.** İlk iki terimde x ortaktır: x·y + x·y′ = x·(y + y′). Tümleyen kuralına göre y + y′ = 1 ve x·1 = x. Geriye F = x + x′·y kaldı. Şimdi Boolean cebirinde toplamanın çarpma üzerine dağıldığını kullanıyoruz: x + x′·y = (x + x′)·(x + y) = 1·(x + y) = x + y.

**Savunma.** Sonucu doğruluk tablosuyla denetleyelim. x = 0, y = 0 için üç terim de 0 verir, x + y de 0'dır. (0, 1), (1, 0) ve (1, 1) satırlarında sırasıyla üçüncü, ikinci ve birinci terim 1'dir; toplam da x + y de 1 olur. Dört satır da tutuyor. Kapı sayısına gelince: iki girişli kapılarla ilk ifade iki NOT, üç AND ve iki OR, yani yedi kapı ister; sadeleşmiş hâli tek bir OR kapısıdır.

Aynı adımları harf değiştirerek yazarsan kümelerde (A ∩ B) ∪ (A ∩ B′) ∪ (A′ ∩ B) = A ∪ B çıkar; yeni bir ispat gerekmez.

Adımlardaki tek "tuhaf" hamle, toplamanın çarpma üzerine dağılmasıydı. Sayılarda yalnız çarpma toplamaya dağılır: 2 + (3 · 4) = 14 iken (2 + 3) · (2 + 4) = 30'dur. Boolean cebirinde iki dağılma da geçerlidir.

Yukarıdaki ilk adım, x·y + x·y′ = x, yalnız bir harfte ayrılan iki terimi teke indiriyordu. Karnaugh haritası doğruluk tablosunu böyle terimler yan yana gelecek biçimde dizer ve dört beş değişkene kadar elle kullanılır. Değişken çoğalınca aynı birleştirmeyi Quine-McCluskey yöntemi tablolarla, elle ya da bir programla yapar. İkisi de "çarpımların toplamı" biçimindeki en kısa ifadeyi arar. En az kapılı devre başka bir sorudur: a·b + a·c bu biçimde daha kısalmaz ve üç kapı ister, aynı işlev a·(b + c) olarak iki kapıyla kurulur. Sınavda sayısal tasarım sorusu seçeceksen haritayı ayrıca çalış; burada yalnız dayandığı cebir var.

## Mülakatta nasıl görünür

Bu konudan gelen bir soruda, kâğıt başında da doktoranın sözlüsünde de senden bir yapıyı adım adım sınaman beklenir. Şunu dene: tam sayılarda a ∗ b = a + b + 1 işlemi grup kurar mı? Sonuç tam sayıdır, işlem kapalıdır. (a ∗ b) ∗ c de a ∗ (b ∗ c) de a + b + c + 2 verir, birleşmelidir. Birim eleman 0 değildir: a + e + 1 = a olması için e = −1 gerekir. Tersi de bu birime göre ararsın: a + b + 1 = −1, yani b = −a − 2. Dördü de sağlandı, gruptur.

Cevap hayırsa kırılan kuralı bir sayıyla göster ve orada dur: mod 6 çarpmada {1, …, 5} için ters aramaya geçmeden 2 · 3 ≡ 0 yeter. Çarpmada birim eleman 1'dir; 0 ise her şeyi 0 yapan yutan elemandır ve tersi yoktur. İfade kısaltırken her adımın yanına kullandığın yasanın adını ekle, sonucu doğruluk tablosuyla denetle.

İngilizceleri: *binary operation*, *closure*, *associativity*, *identity element*, *inverse*, *commutativity*, *semigroup*, *monoid*, *group*, *ring*, *Hasse diagram*, *least upper bound (join)*, *greatest lower bound (meet)*, *lattice*, *distributive*, *complement*, *Boolean algebra*, *homomorphism*, *isomorphism*.

### Sırada ne var

Birleşme bir hesabı bölmene, Boolean yasaları bir ifadeyi kısaltmana izin verdi; ikisi de sonucun değişmediğini söyledi, işin ne kadar tuttuğunu söylemedi. Karmaşıklık yazısı bu ikinci soruyu alıyor: bir çözümün pahalı olup olmadığını makineden bağımsız nasıl söylersin?

## Kaynakça

- Doerr, A. & Levasseur, K. *Applied Discrete Structures*. İkili işlem ve kapalılık: [11.1](https://discretemath.org/ads/s-Operations.html); monoid ve grup: [11.2](https://discretemath.org/ads/s-algebraic-systems.html); tersin tekliği: [11.3](https://discretemath.org/ads/s-general-properties-of-groups.html); izomorfizma: [11.7](https://discretemath.org/ads/s-isomorphisms.html); üst ve alt sınırlar: [13.1](https://discretemath.org/ads/s-posets-revisited.html); kafes: [13.2](https://discretemath.org/ads/s-lattices.html); Boolean cebiri (Tanım 13.3.8, 3-14 sürümü): [13.3](https://discretemath.org/ads/s-boolean-algebras.html). Creative Commons BY-NC-SA lisanslı açık ders kitabı.
- Encyclopedia of Mathematics. *Semi-group* ("A set with one binary operation satisfying the law of associativity"). Springer ve Avrupa Matematik Derneği. [Bağlantı](https://encyclopediaofmath.org/wiki/Semi-group)
- Oracle. *Java SE 21, java.util.stream paket belgesi*: birleşmeli işlemle paralel indirgeme, boş girdide birim eleman. [Bağlantı](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html). Kayan noktalı toplamın sıraya bağlı olması: [DoubleStream](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/DoubleStream.html)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, "Redundant Arrays of Inexpensive Disks (RAIDs)" bölümü: XOR eşliğiyle kayıp bloğu hesaplama ve tek disk sınırı. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-raid.pdf)
- Rosen, K. H. *Discrete Mathematics and Its Applications*, 9.6 (Partial Orderings; kafesler), 12. bölüm (Boolean Algebra): 12.1 Boolean fonksiyonları, 12.2 Boolean fonksiyonlarının gösterimi, 12.3 mantık kapıları, 12.4 devrelerin minimizasyonu. McGraw Hill. [Bağlantı](https://www.mheducation.com/highered/product/Discrete-Mathematics-and-Its-Applications-Rosen.html)
- University of Cambridge. *Digital Electronics: Combinational Logic, Logic Minimisation* ders slaytları: Karnaugh haritasının kullanışlı olduğu değişken sayısı ve Quine-McCluskey yöntemi. [Bağlantı](https://www.cl.cam.ac.uk/teaching/2122/DigElec/slides/comb_log_min_20.pdf)
- McCluskey, E. J. "Minimization of Boolean Functions". *Bell System Technical Journal*, 1956: en kısa çarpımlar toplamı ve bunun en ucuz devre olmayabileceği. [Bağlantı](https://archive.org/stream/bstj35-6-1417/bstj35-6-1417_djvu.txt)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE220 — Discrete Computational Structures* (katalog tanımı: "Algebraic structures. Groups and semi-groups. Graphs, lattices and Boolean algebra"). [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe220/). Yüksek lisans yazılı sınavının konu başlıkları: [bölüm sayfası](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
