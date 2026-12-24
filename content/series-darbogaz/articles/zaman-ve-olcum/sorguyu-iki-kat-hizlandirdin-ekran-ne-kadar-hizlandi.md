---
article_id: article_d2fe8db7-5599-43d0-940c-c05b1b25b313
title: "Sorguyu İki Kat Hızlandırdın, Ekran Ne Kadar Hızlandı?"
slug: sorguyu-iki-kat-hizlandirdin-ekran-ne-kadar-hizlandi
category: zaman-ve-olcum
level: intermediate
reading_order: 1
summary: "Sipariş ekranındaki bir sorguyu indeksle iki kat hızlandırdın. Ekranın kaç kat hızlandığını ölçmeden söyleyebilir misin? Aynı soruyu işler iki kola ayrıldığında, sonra da kendi ekranında yeniden soracaksın."
tags:
  - performans
  - ekran-suresi
  - sql-sorgusu
  - indeks
  - olcum
content_hash: sha256:be8632110dd2e5d346fbe1949bab28b088f5a4251f2143800c5691d007487b34
classification_version: 1
classification_batch: 0
---
## Beş iş, 2.000 milisaniye

"Sipariş ekranı yavaş" başlıklı iş kaydı sende. Ölçtün: ekran ortalama 2.000 ms'de açılıyor. Her açılışta beş iş sırayla yapılıyor ve biri bitmeden öteki başlamıyor: yetki denetimi 200 ms, sipariş sorgusu 300 ms, stok bilgisi 450 ms, kargo ücreti 1.000 ms, çizim 50 ms. Beşi de bir açılışta bir kez çalışıyor; süreleri, ekranı senden başka kullanan yokken aynı açılışlarda ölçtün.

![Sipariş ekranının 2.000 ms'lik açılışı, basamak basamak dizilmiş beş çubukla. Her çubuk bir öncekinin bittiği yerde başlıyor: yetki denetimi 200, sipariş sorgusu 300, stok bilgisi 450, kargo ücreti 1.000, çizim 50 ms. Sipariş sorgusu ayrı bir renkle işaretli.](assets/siparis-ekraninin-bes-isi.svg "Şekil 1 — Sipariş ekranının beş işi")

Siparişler tablosuna bir indeks ekledin. Şekil 1'de işaretli olan sorgunun ekran içindeki süresi 300 ms'den 150 ms'ye indi, öteki dört işin süresi değişmedi. Kayda "sipariş sorgusu iki kat hızlandı" yazıp kapatacakken ekip liderinden iki soru geldi: ekran kaç kat hızlandı, sorgu hiç olmasaydı kaç kat hızlanırdı?

Ekranı yeniden açıp ölçmeden önce ikisi için de aklından birer sayı geçir. Kat derken eski süreyi yenisine bölüyoruz; 2.000 ms yerine 500 ms'de açılan bir ekran dört kat hızlanmış olurdu.

Kaydı kapatıp kapatmayacağın ilk sayıya bağlı. Ekran da iki kata yakın hızlandıysa iş bitmiştir; ne de olsa siparişleri getiren adım gerçekten iki kat hızlandı. Bire yakın bir sayı çıkarsa indeks yerinde kalır, "ekran yavaş" kaydı da açık kalır. Bir buçuk dolayındaysa lidere bir şey sorman gerekir: bu kadarı yeter mi? İkinci sayı sıradaki işi seçtirir. Sorgusuz ekran çok daha hızlı açılacaksa sonucu saklayıp sorguyu hiç çalıştırmamanın yolunu ararsın, açılmayacaksa sorguyla uğraşmayı bırakırsın.

## Ekran yeniden açılıyor

Ekran 1.850 ms'de açılıyor. 2.000 / 1.850, yaklaşık 1,08 kat eder. Sorguyu tümüyle kaldırsan 1.700 ms'de açılırdı, o da yaklaşık 1,18 kat.

İşler sırayla yürüdüğü için ekranın süresi beş sürenin toplamıdır. Toplanan sayılardan biri 150 küçülünce toplam da 150 küçülür; öteki dört işin 1.700 ms'si olduğu yerde durur. Kayda yazdığın "iki kat" doğru, ama 300 ms'lik bir parçanın ölçümü. Ekran için de "iki kat" dersen, dokunmadığın 1.700 ms'yi de ikiye bölünmüş sayarsın. Ekrana yalnız kesilen süre geçer: 150 ms sorgunun yarısı, ekranın %7,5'i.

Hesabı başka sayılarla da yapabilmek için sorgunun toplam süredeki **payına** (fraction) bak. Değişiklikten önce 300 / 2.000 = 0,15, yani %15. Eski süreye 1 dersen kalan %85 indeksten etkilenmez ve 0,85 olarak durur; 0,15 ise sorgunun hızlandığı kata bölünür:

| Sorgu | Yeni süre / eski süre | Ekran | Ekranın hızlanması |
|---|---|---|---|
| 2 kat hızlanırsa | 0,85 + 0,15 / 2 = 0,925 | 1.850 ms | 1,08 kat |
| 10 kat hızlanırsa | 0,85 + 0,15 / 10 = 0,865 | 1.730 ms | 1,16 kat |
| hiç çalışmazsa | 0,85 | 1.700 ms | 1,18 kat |

Sorguyu iki kat yerine on kat hızlandırmak ekrana 120 ms daha kazandırır. Oradan sonra alınabilecek 30 ms kalmıştır. 0,15'i böldüğün kat ne kadar büyürse büyüsün 0,85 yerinde durur, bu yüzden ekran 1 / (1 − pay) kattan fazla hızlanamaz: burada 1 / 0,85, yaklaşık 1,18. Bu **üst sınırı** (upper bound) indeksi yazmadan önce, yalnız paya bakarak bulabilirsin. Kuralın bilinen adı Amdahl yasası; tablodaki hesap onun bugünkü genel biçimidir (Amdahl, 1967; Hill ve Marty, 2008).

Gerçek bir sorgu da böyle davranıyor mu diye aynı beş işi yapan bir ekran kurduk. Sorgu ve indeks gerçekti; yetki, stok ve kargo adımlarının süresini biz sabitledik. Yedişer açılışın ortancasında sorgu 299 ms'den 147 ms'ye, ekran 2.018 ms'den 1.865 ms'ye indi: biri 152, öteki 153 ms kısaldı. Sorguyu atlayıp sabit veri döndürünce ekran 1.718 ms'de açıldı. Ölçümü dokuzar açılışla iki kez daha yaptık. Makinede başka işler de çalışıyordu; sorgunun indekssiz süresi üç koşuda 231 ile 355 ms arasında değişti, ekranın kazancı ise sorgudan kesilen süreden en çok 10 ms ayrıldı.

Bu sınır, sorguya bir gün daha ayırıp ayırmayacağına karar verirken işe yarar. İndeksten sonra sorgudan alabileceğin en çok 150 ms daha var. Kargo ücretini 1.000 ms'den 850 ms'ye indirmek de aynı 150 ms'yi verir, üstelik orada kısaltılabilecek 850 ms daha kalır.

## Aynı işler, iki kol

Ekip bu arada ekranın akışını değiştirdi. Yetki denetimi bitince iki kol aynı anda başlıyor. Birinde sipariş sorgusu ve ardından, gelen siparişler için stok bilgisi var; ötekinde kargo ücreti. İki kol da bitince ekran çiziliyor. Süreler baştaki gibi, indeks de henüz yok.

![Bağımlılık çizimi. Yetki denetimi (200 ms) bitince iki kol birden başlıyor: birinde sipariş sorgusu (300 ms) ve ardından stok bilgisi (450 ms), ötekinde kargo ücreti (1.000 ms). Çizim (50 ms) iki kolun da bitmesini bekliyor. Kutuların boyu süreyi göstermiyor.](assets/iki-kollu-duzen.svg "Şekil 2 — Aynı beş işin yeni düzeni")

Şekil 2'deki ekran kaç ms'de açılır, aynı indeks ona kaç ms kazandırır? Birincisini bulduğunda ikincisi için de aklında bir sayı olsun.

Az önce sorgudan kesilen 150 ms olduğu gibi ekrana geçmişti. Sorgu da indeks de aynı, bu yüzden aynı sayıyı söyleyebilirsin. Öte yandan sorgunun yanında artık onunla aynı anda yürüyen bir iş var. Kazancın tamamı öteki kolu beklerken eriyorsa indeks ekranda hiç görünmez, bir bölümü eriyorsa sıfır ile 150 ms arasında bir sayı çıkar.

İndeks bu ekrana hiçbir şey kazandırmaz; ekran iki durumda da 1.250 ms'de açılır. Sorgu ile stok bilgisinin kolu 300 + 450 = 750 ms sürer, kargo ücretinin kolu 1.000 ms. Çizim ikisini de beklediği için aradaki süreyi uzun olan belirler: 200 + 1.000 + 50. Birbirini bekleyen işlerin en uzun süren zincirine **kritik yol** (critical path) denir (Yang ve Miller, 1988; Zhang vd., 2022); burada yetki denetimi, kargo ücreti ve çizimden oluşuyor. Her iş, önündekiler biter bitmez başlayabiliyorsa ekranın süresi bu zincirin uzunluğudur.

İndeks kısa kolu 600 ms'ye indirir. Kısa kol eskiden uzun kolun bitmesini 250 ms bekliyordu, şimdi 400 ms bekler. Şekil 3'te sorgunun kısaldığı, çizimin yerinden oynamadığı görülüyor.

![Aynı ekranın iki zaman çizelgesi. İndeks yokken üst kolda sorgu 300, stok 450 ve 250 ms boşluk, alt kolda kargo 1.000 var. İndeksle sorgu 150'ye iniyor, boşluk 400'e çıkıyor. Yetki 200 ve çizim 50 iki çizelgede de aynı yerde; kritik yol ikisinde de 200 + 1.000 + 50 = 1.250 ms.](assets/iki-kolun-zaman-cizelgesi.svg "Şekil 3 — İki kolun zaman çizelgesi, indeks yokken ve indeksle")

150 ms cevabı ilk ekranın sırasına dayanıyordu: sorgu ne kadar erken biterse ondan sonraki bütün işler o kadar erken başlıyordu. Yeni düzende yalnız stok bilgisi erken başlıyor, çizim yine kargo ücretini bekliyor. Sorgunun payını 300 / 1.250 diye hesaplarsan %24 çıkar, ama sorgu kritik yolun üstünde olmadığı için o %24'ten ekrana bir şey geçmez. Bu düzende indeksi bir kenara bırakır, kargo ücretiyle başlarsın.

Kurduğumuz ekranı bu düzene çevirdiğimizde dokuzar açılışın ortancası indekssiz 1.248, indeksli 1.246, sorgusuz 1.244 ms çıktı.

## Bu kez kargo

Sen de öyle yaptın. İndeks yok, kargo ücreti 1.000 ms'den 500 ms'ye indi. Ekran kaç ms kısalır? Üstüne aynı indeksi eklersen ne olur?

Bunu Şekil 3'ün üst yarısında kâğıt üzerinde deneyebilirsin. Kargo çubuğunu ortadan kes, çizim kutusunu gelebildiği yere kadar öne çek. Sonra sorgu çubuğunu da yarıya indir ve kutunun yerini yeniden bul.

Çizim 950. milisaniyeye kadar gelebiliyor, çünkü stok bilgisi orada bitiyor. Ekran 1.000 ms'de açılır; kestiğin 500 ms'nin 250'si ekrana geçer. Kargo ücreti kritik yolun üstünde olduğu için 500 ms beklediysen, kritik yolun yerinde kalacağını varsaydın. Oysa kargo kolu 750 ms'ye indiği anda iki kol eşitlendi, daha da kısalınca kritik yol sorgu ile stok bilgisinin koluna geçti. Şimdi indeksi ekle: o kol 750 ms'den 600 ms'ye iner, hâlâ iki kolun uzunudur ve ekran 850 ms'de açılır. Kargo ücreti uzunken boşa giden indeks bu kez 150 ms'sinin tamamını kazandırdı. "Denedik, fark etmedi" diye rafa kalkmış bir iyileştirmeyi, kritik yoldaki iş kısaldıktan sonra yeniden hesapla.

## Aynı sorgu gece işinde

Aynı sorguyu bu kez geceleri çalışan bir aktarım işinde düşün. Aktarım, kayıtları tek tek geziyor; her birinde 300 ms'lik sorguyu çalıştırıyor, ardından sonucu 15 ms'de yazıyor. Sorgunun payı 300 / 315, yaklaşık %95. İndeks kayıt başına süreyi 165 ms'ye indirir ve iş 1,9 kat hızlanır. İki kollu ekranda sırasını kargo ücretine bırakan indeks, burada ilk yapılacak iş.

Buradaki farkı sorgunun gecede binlerce kez çalışması yaratmıyor. Yirmi bin kayıtta indeks 20.000 × 150 ms, yani 50 dakika kazandırır ve iş 105 dakikadan 55 dakikaya iner. Kayıt başına öteki işler 15 ms yerine 1.700 ms sürseydi kazanç yine 50 dakika olurdu, ama iş 11,1 saatten 10,3 saate iner, hızlanma 1,08 katta kalırdı.

Buraya kadarki bütün hesaplar iki şeyi sabit sayıyor: yapılan işin boyunu ve dokunmadığın işlerin süresini. John Gustafson 1988'de Amdahl yasasına birincisinden itiraz etti: ona göre daha güçlü makine bulanlar genellikle aynı problemi daha çabuk bitirmek yerine daha büyüğünü çözüyordu. Sen de ekran hızlandı diye 50 yerine 500 sipariş göstermeye başlarsan sorgu da stok bilgisi de başka bir iş yapmaya başlar, eski paylar geçersiz kalır. Değişiklikten sonra ekranı yeniden ölç. Sonuç hesaptan ayrılıyorsa ilk bakacağın yer, değişmediğini sandığın işler olsun.

## Kendi ekranında yarım saat

Aynı hesabı kendi ekranında aşağıdaki gibi bir tabloyla yapabilirsin. Her satırda tek bir işi sıfıra indirip ekranı baştan hesaplıyorsun:

| Sıfıra inen iş | Sırayla, 2.000 ms'den | İki kolda, 1.250 ms'den |
|---|---|---|
| yetki denetimi, 200 ms | 1.800 ms | 1.050 ms |
| sipariş sorgusu, 300 ms | 1.700 ms | 1.250 ms |
| stok bilgisi, 450 ms | 1.550 ms | 1.250 ms |
| kargo ücreti, 1.000 ms | 1.000 ms | 1.000 ms |
| çizim, 50 ms | 1.950 ms | 1.200 ms |

İşler sıradaysa her satır bir çıkarma işlemidir. İki kolda ise en uzun zinciri her satırda yeniden bulursun. Kargo ücretinin payı orada %80 olduğu için 1 / (1 − pay) sana 5 kat derdi; oysa kargo sıfıra indiğinde ekranı 750 ms'lik öteki kol tutar, kazanç 1,25 katta kalır.

Ekranı adres çubuğundan sıfırdan aç. Veri göründüğünde şu parçayı tarayıcının konsoluna yapıştır ve çıkan satırlardan, o veriyi getiren isteği bul. Ekranın süresi olarak o satırın `bitti` değerini al: sayfa açılmaya başladığından verinin geldiği ana kadar geçen süre, sondaki çizim bunun dışında. Ekran birden çok isteği bekliyorsa en geç bitene bak; `başladı` ile `bitti`, üst üste binenleri de gösterir.

```js
// Edge ya da Chrome, F12 > Console
console.table([...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]
  .filter((r) => r.entryType === 'navigation' || /fetch|xmlhttp/.test(r.initiatorType))
  .map((r) => ({ ne: r.entryType === 'navigation' ? 'sayfa' : new URL(r.name).pathname,
    başladı: Math.round(r.startTime), bitti: Math.round(r.responseEnd), ms: Math.round(r.responseEnd - r.startTime) }))
  .sort((a, b) => b.ms - a.ms).slice(0, 8));
```

1. Sunucu o isteği işlemeye başlarken bir `Stopwatch` çalıştır. En uzun üç dört adımın her birinin başladığı ve bittiği anı bu saatten okuyup günlüğe yaz; sorguda `ToListAsync` da bu iki anın arasında kalsın. Süreyi EF Core günlüğündeki `Executed DbCommand` satırından okuma, çünkü o sayı satırların okunmasını kapsamaz. Denemede 142.466 satır döndüren bir sorgu için günlük 0,8 ms yazdı, gerçekte 207 ms geçti (aynı makine, EF Core 10.0.9).
2. Uygulama açıldıktan sonraki ilk ölçümü at, sonra başlangıç ve bitişlere bak. Biri bitmeden öteki başlıyorsa işler üst üste biniyordur; tabloyu doldurmadan önce Şekil 2 gibi bir çizim yap. Sürelerin toplamı bunu tek başına göstermez: yalnız birkaç adımı ölçtüğün için toplam, üst üste binen işlerde de ekranın süresinden küçük çıkabilir. İşler sıradaysa ölçtüğün adımların toplamını ekranın süresinden çıkar, kalanı tek bir "geri kalan" satırına yaz.
3. Bir satır seç ve tahminini yaz. Geliştirme ortamında o adımın yerine sabit veri döndür, ekranı sekiz kez aç, her açılışta konsol parçasını yeniden yapıştır, ilkini at, kalanların ortancasını tahmininle karşılaştır. Ekran beklediğinden az kısaldıysa o iş kritik yolda değildir, kritik yol başka bir kola geçmiştir ya da öteki işlerden biri uzamıştır. Makine doluysa ölçüm de oynar: bütün işlemciler doluyken, süresi ayarlanmış bir sorguyla yaptığımız dokuzar açılışta 150 ms'lik kısalma ekranın ortancasında 87 ms göründü. Tek koşuyla karar verme.

Tablo hangi işten başlayacağını gösterir, o işin içinde ne olup bittiğini göstermez. Beş işin sırayla yürüdüğü ilk ekrana dön. Sorguyu tümüyle kaldırdın, ekran hâlâ 1,7 saniyede açılıyor; bu kez yanında sunucunun işlemci grafiği de açık. Ekranın kalan 1,7 saniyesinde işlemci neredeyse boş; kimse çalışmıyorsa zaman nereye gidiyor?

## Kaynakça

- Amdahl, G. M. (1967). *Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities*. AFIPS Spring Joint Computer Conference, s. 483-485. [doi:10.1145/1465482.1465560](https://doi.org/10.1145/1465482.1465560). Okunan kopya: IEEE Solid-State Circuits Society Newsletter 12(3), 2007, s. 19-20, editör notuyla, [doi:10.1109/N-SSC.2007.4785615](https://doi.org/10.1109/N-SSC.2007.4785615).
- Gustafson, J. L. (1988). *Reevaluating Amdahl's Law*. Communications of the ACM 31(5), s. 532-533. [doi:10.1145/42411.42415](https://doi.org/10.1145/42411.42415). Okunan kopya: [yazarın sayfası](http://www.johngustafson.net/pubs/pub13/amdahl.htm).
- Hill, M. D. & Marty, M. R. (2008). *Amdahl's Law in the Multicore Era*. Computer 41(7), s. 33-38. [doi:10.1109/MC.2008.209](https://doi.org/10.1109/MC.2008.209). Okunan kopya: [PDF](https://research.cs.wisc.edu/multifacet/papers/ieeecomputer08_amdahl_multicore.pdf).
- Yang, C.-Q. & Miller, B. P. (1988). *Critical Path Analysis for the Execution of Parallel and Distributed Programs*. 8th International Conference on Distributed Computing Systems, s. 366-373. [doi:10.1109/DCS.1988.12538](https://doi.org/10.1109/DCS.1988.12538). Okunan kopya: [PDF](https://ftp1.cs.wisc.edu/par-distr-sys/papers/CritPath-ICDCS1988.pdf).
- Zhang, Z., Ramanathan, M. K., Raj, P., Parwal, A., Sherwood, T. & Chabbi, M. (2022). *CRISP: Critical Path Analysis of Large-Scale Microservice Architectures*. USENIX ATC 2022, s. 655-672. [Bağlantı](https://www.usenix.org/conference/atc22/presentation/zhang-zhizhou).
- .NET ekibi. *EF Core kaynak kodu*, `RelationalCommand.cs`, `v11.0.1` etiketi, 8 Aralık 2026. Bu dosya 10.0.1, 10.0.16, 11.0.0 ve 11.0.1 sürümlerinde aynıdır. [Bağlantı](https://github.com/dotnet/efcore/blob/v11.0.1/src/EFCore.Relational/Storage/RelationalCommand.cs).
- *Kendi ölçümlerimiz.* 23 Aralık 2026. Intel Core i7-11800H, 16 mantıksal işlemci, Windows 11; .NET 10.0.13, EF Core 10.0.9, SQL Server 2025 LocalDB, başsız Edge 159. Makinede başka işler de çalışıyordu; yük, yani bütün işlemcilerin ölçüm sırasındaki ortalama doluluğu, her koşunun yanında. Beş işli ekran: `node 03-olc.mjs gercek 7`, %77; yinelemeleri %39 ve %100. İki kollu düzen: `node 03-olc.mjs ustuste 9`, %62. Dolu makine: `node 03-olc.mjs kontrollu 9`, %100.
