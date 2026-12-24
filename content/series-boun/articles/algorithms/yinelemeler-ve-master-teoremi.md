---
article_id: article_b66ec8dc-ab87-4a3e-a513-10b6e7835522
title: "Yinelemeler ve Master Teoremi"
slug: yinelemeler-ve-master-teoremi
category: algorithms
level: advanced
reading_order: 18
summary: "Kendini çağıran bir algoritmanın maliyeti yine kendi cinsinden yazılır. Yazı, böyle bir bağıntının büyüme hızını çağrı ağacından nasıl okuyacağını ve Master Teoreminin hangi bağıntılarda bu işi kısalttığını, hangilerinde cevap vermediğini gösterir."
tags:
  - yineleme
  - master-teoremi
  - ozyineleme-agaci
  - bol-ve-yonet
  - analiz
content_hash: sha256:3353df4914d38deee63cfe54cc144d35feff57da289840db4468e498ed0a2de8
classification_version: 1
classification_batch: 5
revised_at: "2026-12-24"
revision_note: "“Maliyeti çağrı başına iş belirlemez” ve “n − 1'e inen bağıntı genellikle üsteldir” kuralları düzeltildi: kökteki iş sonucu belirleyebilir, üstel büyüme için her adımda en az iki çağrı gerekir."
---
## Özyinelemenin faturası

İki algoritmanın maliyeti kâğıtta neredeyse aynı görünür. Hanoi kulelerinde n diski taşımak T(n) = 2T(n − 1) + 1 hamle ister. Birleştirmeli sıralama n elemanı en çok T(n) = 2T(n/2) + n − 1 karşılaştırmayla sıralar. İkisi de kendini iki kez çağırır, üstelik ikincisi her çağrıda daha çok iş yapar. Yine de n = 64 için birincisi yaklaşık 1,8 × 10¹⁹ hamle, ikincisi en çok 321 karşılaştırma tutar.

Maliyeti daha küçük girdilerin maliyeti cinsinden yazan böyle bir eşitliğe **yineleme bağıntısı (recurrence)** denir. Bağıntı koddan okunur. Şu iki işlev n ikinin kuvvetiyken aynı değeri, n'i döndürür:

```python
def f(n):
    if n == 1:
        return 1
    return f(n // 2) + f(n // 2)

def h(n):
    if n == 1:
        return 1
    y = h(n // 2)
    return y + y
```

Bakacağın dört şey var: gövde bir kez çalışınca kaç özyinelemeli çağrı yapılıyor, her çağrıya ne boyda bir alt problem gidiyor, çağrıların dışında ne kadar iş kalıyor ve özyineleme durduğunda maliyet ne. `f` aynı yarıyı iki kez çağırır: T(n) = 2T(n/2) + 1. `h` bir kez çağırıp sonucu saklar: T(n) = T(n/2) + 1. İkisinde de T(1) = 1'dir. n = 1024 için `f` 2.047 çağrı yapar, `h` 11.

Durma değeriyle birlikte bağıntı bir sayı dizisini eksiksiz tanımlar, ama dizinin ne hızla büyüdüğünü göstermez. Bir yinelemeyi **çözmek**, onu kapalı bir ifadeye (closed form), yani önceki terimleri hesaplamadan doğrudan n'den bulunan bir formüle dönüştürmektir. Algoritma analizinde çoğu zaman formülün Θ sınıfı yeter.

## Tahmin et ve tümevarımla doğrula

En doğrudan yol, ilk birkaç terimi hesaplayıp bir desen yakalamak ve tahmini tümevarımla ispatlamaktır. İngilizce kaynaklarda adı *substitution method*'dur, çünkü adımda bağıntının sağındaki T'nin yerine tahminini koyarsın.

Hanoi'de T(1) = 1'dir, sonraki terimler 3, 7, 15, 31, 63 diye gider ve tahmin **T(n) = 2ⁿ − 1** olur. Taban tutar: 2¹ − 1 = 1. Adımda T(n − 1) = 2ⁿ⁻¹ − 1 varsayılır:

T(n) = 2T(n − 1) + 1 = 2(2ⁿ⁻¹ − 1) + 1 = 2ⁿ − 1.

64 disk için bu 18.446.744.073.709.551.615 hamledir.

Diyelim ki kapalı ifadeyi bulmakla uğraşmayıp daha "temiz" bir üst sınır ispatlamak istiyorsun: T(n) ≤ 2ⁿ. Taban yine tutar, 1 ≤ 2. Adımda T(n − 1) ≤ 2ⁿ⁻¹ varsayımıyla

T(n) = 2T(n − 1) + 1 ≤ 2 · 2ⁿ⁻¹ + 1 = 2ⁿ + 1

çıkar. İstediğin 2ⁿ'di, elindeki 2ⁿ + 1. İddia **doğrudur** (T(n) = 2ⁿ − 1 ≤ 2ⁿ), ama tümevarım geçmez.

Çözüm, hipotezi **güçlendirmektir**: T(n) ≤ 2ⁿ − 1 iddiasını dene.

T(n) ≤ 2(2ⁿ⁻¹ − 1) + 1 = 2ⁿ − 2 + 1 = 2ⁿ − 1.

Hipotezden çıkardığın 1, iki alt problemde iki kez çıkar. Bu −2, bağıntının eklediği +1'i öder ve geriye yine −1 kalır. Daha güçlü iddianın daha kolay ispatlanması buradan gelir: adımda ispatlayacağın şey büyüdüğü gibi, kullanabileceğin varsayım da büyür. Aynı düzenek T(n) = 2T(n/2) + 1'de de çalışır. T(n) ≤ c·n denersen +1 artar; T(n) ≤ c·n − 1 denersen 2(c·n/2 − 1) + 1 = c·n − 1 olur ve adım kapanır.

Bunu güçlü tümevarımla karıştırma. Orada iddia aynı kalır, daha çok önceki hâlini varsayarsın. Burada iddianın kendisini sıkılaştırırsın.

Adım, iddia yanlış olduğu için de tıkanabilir. T(n) = 2T(n/2) + n için T(n) ≤ c·n iddiasını dene: 2 · c·n/2 + n = c·n + n. Buna "hâlâ O(n)" deyip geçmek yaygın bir ispat hatasıdır. Adım c ile başlayıp c + 1 ile bitti; her seviyede 1 büyüyen bir şey sabit değildir. Gerçekten de T(1) = 1 ile T(n)/n, n = 1024'te 11, n = 2²⁰'de 21'dir.

Demek ki tümevarım tıkandığında önce iddianın doğru olup olmadığına bak: birkaç değeri hesapla. Doğruysa artan terimi iddiayla karşılaştır. Artan, 2ⁿ'in yanındaki 1 gibi çok daha küçük bir terimse hipotezden küçük bir terim çıkar. İddiayla aynı mertebedeyse ve c'yi büyütmek onu yutmuyorsa tahminin büyük olasılıkla küçük kalmıştır.

## Açarak çözmek: deseni yakala

Bazı bağıntılarda ilk terimler hiçbir desen göstermez. O zaman bağıntıyı açarsın: T(n)'in içindeki küçük terimin yerine kendi bağıntısını yazar, bunu birkaç kez yineler ve deseni sayılarda değil **ifadelerde** ararsın.

Birleştirmeli sıralamada T(n), n elemanlı en kötü girdideki karşılaştırma sayısı olsun. T(1) = 0'dır ve n ikinin bir kuvvetiyken T(n) = 2T(n/2) + n − 1. Buradaki n − 1, iki sıralı yarıyı birleştirirken yapılan en fazla karşılaştırma sayısıdır: her karşılaştırma çıktıya bir eleman yazdırır, son eleman ise karşılaştırmasız yazılır.

İlk terimler 0, 1, 5, 17, 49 diye gider ve pek bir şey söylemez. Açalım:

T(n) = 2T(n/2) + n − 1
= 4T(n/4) + (n − 2) + (n − 1)
= 8T(n/8) + (n − 4) + (n − 2) + (n − 1)
= 16T(n/16) + (n − 8) + (n − 4) + (n − 2) + (n − 1)

k kez açınca elde k tane n kalır, onlardan da 1 + 2 + 4 + ⋯ + 2ᵏ⁻¹ = 2ᵏ − 1 çıkar:

T(n) = 2ᵏ · T(n/2ᵏ) + k·n − (2ᵏ − 1).

Dört satırdan okunan desen henüz bir tahmindir. Doğrulamak için genel ifadeyi bir kez daha aç, T(n/2ᵏ) yerine 2T(n/2ᵏ⁺¹) + n/2ᵏ − 1 yaz:

2ᵏ · [2T(n/2ᵏ⁺¹) + n/2ᵏ − 1] + k·n − (2ᵏ − 1) = 2ᵏ⁺¹ · T(n/2ᵏ⁺¹) + (k + 1)·n − (2ᵏ⁺¹ − 1).

Aynı biçim k + 1 ile geri geldi. Bu, k üzerinde bir tümevarım adımıdır ve deseni her k için kurar. Şimdi k'yı tabana varacak kadar büyüt: k = log₂ n iken n/2ᵏ = 1 olur, T(1) = 0 devreye girer ve

**T(n) = n · log₂ n − n + 1**

kalır. Hesap hatası aramak için birkaç değer dene: n = 4 için 8 − 4 + 1 = 5, n = 8 için 24 − 8 + 1 = 17, n = 1024 için 10.240 − 1.024 + 1 = 9.217. İlk ikisi yukarıdaki terimlerle aynı.

Baskın terim n log₂ n olduğu için sonuç Θ(n log n)'dir. İspat n ikinin kuvvetiyken yapıldı. Eleman sayısı artınca T azalmaz, bu yüzden aradaki n'lerde T iki komşu kuvvetteki değerlerin arasında kalır. O iki değer aynı mertebede olduğu için sınıf değişmez.

Kapalı ifade sınıftan fazlasını söyler. −n + 1 terimi yüzünden birleştirmeli sıralama en kötü girdide bile n log₂ n'den **daha az** karşılaştırma yapar: n = 64 için en çok 384 − 64 + 1 = 321. Θ bu bilgiyi atar.

## Özyineleme ağacı: seviye seviye topla

Üçüncü yol aynı açılımı bir ağaç olarak çizer ve hesabı seviye seviye kâğıda döker. Adı özyineleme ağacıdır (recursion tree).

Genel bir böl-yönet (divide and conquer) yinelemesi düşün: T(n) = a·T(n/b) + g(n). Burada a alt problem sayısı, b küçülme çarpanı, g(n) bölme ve birleştirme için harcanan iştir. Kök n boyundadır, her düğümün a çocuğu vardır ve her çocuk b kat küçüktür.

**Seviye i'de** aⁱ düğüm bulunur, her biri n/bⁱ boyundadır, dolayısıyla o seviyenin toplam işi aⁱ · g(n/bⁱ)'dir. **Derinlik** log_b n'dir, çünkü boy her seviyede b'ye bölünür ve 1'e inince durur. **Yaprak sayısı** a^(log_b n) olur: log_b n seviye boyunca düğüm sayısı her seferinde a ile çarpılmıştır.

Yaprak sayısını n'in kuvveti olarak yazmak daha kullanışlıdır: a^(log_b n) = n^(log_b a). İki yanın b tabanındaki logaritması aynı çarpımdır, log_b n · log_b a. Her düğümü üçe ayrılan, boyu her seviyede yarılanan bir ağaçta n = 1024 için 3¹⁰ = 59.049 yaprak vardır; bu, n^(log₂ 3), yani yaklaşık n^1,585'tir.

Birleştirmeli sıralamayı ağaçta kabaca sayalım: n elemanı birleştirmek n birim, tek elemanlık alt problem 1 birim iş olsun. a = 2, b = 2, g(n) = n. Seviye i'deki iş 2ⁱ · (n/2ⁱ) = n çıkar, çünkü düğüm sayısının ikiye katlanması boyun yarıya inmesini götürür (Şekil 1). Seviye sayısı log₂ n + 1 olduğundan toplam n log₂ n + n, yani Θ(n log n)'dir. Kaba saymanın bedeli küçüktür: 64 eleman için 321 yerine 448 çıkar, sınıf aynı kalır.

![Yukarıdan aşağıya bir özyineleme ağacı, başlığı T(n) = 2T(n/2) + n, T(1) = 1, her seviyede aynı iş. Seviye 0'da n yazan tek geniş kutu, seviye 1'de yarı genişlikte iki n/2 kutusu, seviye 2'de çeyrek genişlikte dört n/4 kutusu var. Üç noktadan sonra en altta küçük kutulardan bir yaprak sırası geliyor: n yaprak, her biri 1 birim. Kutu satırlarının toplam genişliği hep aynı. Sağda seviyelerin işi yazıyor: 1 · n = n, 2 · (n/2) = n, 4 · (n/4) = n, yapraklarda n · T(1) = n. Altta toplam (log₂ n + 1) · n = Θ(n log n). En altta genel ağacın derinliği log_b n, yaprak sayısı a^(log_b n) = n^(log_b a).](assets/ozyineleme-agaci.svg "Şekil 1 — Özyineleme ağacı: seviye başına iş, derinlik ve yaprak sayısı")

Seviyeler her zaman eşit olmaz ve sonucu, toplamların **hangi yönde gittiği** belirler. g(n) = nᵈ biçimindeyse bir seviyenin toplamı bir üsttekinin a/bᵈ katıdır: düğüm sayısı a katına çıkar, düğüm başına iş bᵈ kat azalır. Bu oran bütün ağaçta aynıdır.

**Oran 1'den küçükse iş kökte birikir.** T(n) = 2T(n/2) + n² bağıntısında oran 1/2'dir. n = 8 ve T(1) = 1 için seviyeler 64, 32, 16, 8 diye iner, toplam 120'dir. Her seviye 128'e kalan uzaklığın yarısını kapatır; kaç seviye eklersen ekle 128 aşılmaz. Genel olarak her seviye bir üsttekinin r katıysa toplam, kökün en çok 1/(1 − r) katıdır. r sabit olduğu için bu çarpan n'e bağlı değildir ve seviye sayısının artması sınıfı değiştirmez: sonuç kökteki iş kadar, Θ(n²).

**Oran 1'den büyükse iş yapraklarda birikir.** T(n) = 4T(n/2) + n bağıntısında oran 2'dir ve seviyeler 8, 16, 32, 64 olur. Aynı toplamı aşağıdan yukarı okursun: 64'ten başlayıp yarılanarak iner, yine 120 eder. Sonuç yaprak sayısı kadardır, 4^(log₂ n) = n², yani Θ(n²). n ikinin kuvvetiyken iki bağıntının toplamı da 2n² − n'dir, ama birinde bu işin yarısı kökte, ötekinde yapraklardadır.

**Oran 1'e eşitse iş eşit dağılır** ve toplam, bir seviyenin işi çarpı seviye sayısıdır. Logaritma cevaba buradan girer.

## Master Teoremi

Bu üç sonucu tek bir karşılaştırmaya indiren kurala Master Teoremi (master theorem) denir.

**Master Teoremi.** T(n) = a·T(n/b) + g(n) bağıntısında a ≥ 1 ve b > 1, n'e bağlı olmayan sabitler, g(n) de büyük n için negatif olmayan bir fonksiyon olsun. n^(log_b a) ile g(n) karşılaştırılır:

- **Durum 1.** Bir ε > 0 için g(n) = O(n^(log_b a − ε)) ise, T(n) = Θ(n^(log_b a)).
- **Durum 2.** Bir k ≥ 0 için g(n) = Θ(n^(log_b a) · logᵏ n) ise, T(n) = Θ(n^(log_b a) · logᵏ⁺¹ n).
- **Durum 3.** Bir ε > 0 için g(n) = Ω(n^(log_b a + ε)) **ve** yeterince büyük n için bir c < 1 sabitiyle a · g(n/b) ≤ c · g(n) ise, T(n) = Θ(g(n)).

Teoremi ezberlemek yerine ağaçla eşleştir: n^(log_b a) yaprak sayısıdır, g(n) kökteki iştir. Şekil 2'de en üstteki çubuk g(n), en alttaki çubuk yaprak sayısıdır; teorem yalnız bu iki ucu karşılaştırıp aradaki seviyelerin toplamını söyler. a ile b'nin sabit olması bu yüzden gerekir. Seviyeden seviyeye değişselerdi iki uca bakıp aradaki oranı bilemezdin.

![Yan yana üç çubuk grafik; n = 8 ve T(1) = 1 için her çubuk bir seviyenin toplam işini gösteriyor. Durum 1, 4T(n/2) + n: kök 8, seviye 1'de 16, seviye 2'de 32, yapraklar 64; toplam 120, sonuç Θ(n²), iş yapraklarda. Durum 2, 2T(n/2) + n: dört seviye de 8; toplam 32, sonuç Θ(n log n), iş her seviyede eşit. Durum 3, 2T(n/2) + n²: kök 64, seviye 1'de 32, seviye 2'de 16, yapraklar 8; toplam 120, sonuç Θ(n²), iş kökte. En altta kök çubuğunun g(n), yaprak çubuğunun n^(log_b a) kadar olduğu yazıyor.](assets/master-teoremi-uc-durum.svg "Şekil 2 — Master Teoreminin üç durumu: iş nerede birikiyor?")

**ε neyi güvenceye alır?** g(n)'in yaprak sayısından küçük olması yetmez, n'in bir kuvveti kadar küçük olması gerekir; buna **polinomsal olarak küçük** denir. g(n) = n^(log_b a − ε) ise ardışık seviyelerin oranı b^ε'dir, yani 1'den büyük bir sabit, ve toplamı yapraklar belirler. Fark yalnız logaritma kadarsa kök yakınındaki seviyeler neredeyse eşit kalır, sabit bir oran yoktur ve bu gerekçe kurulamaz. Durum 3'teki "polinomsal olarak büyük" koşulu aynı şeyi ters yönde ister.

**Durum 2'de log'un üssü neden bir artar?** k = 0 iken seviyeler eşittir ve log n tane seviye vardır. k = 1 için T(n) = 2T(n/2) + n log₂ n bağıntısına bak: n = 1024 iken seviyeler n'in 10, 9, 8, …, 1 katı diye iner. Azalma geometrik değil, birer birerdir. Toplam, en büyük seviye çarpı seviye sayısının yaklaşık yarısında kalır ve Θ(n log² n) çıkar.

**Düzenlilik koşulu** (regularity condition), durum 3'teki eşitsizliktir. a · g(n/b), birinci seviyenin toplam işidir; koşul, boylar yeterince büyükken her seviyenin bir üsttekinin en çok c katı olduğunu söyler. O seviyelerin toplamı g(n)/(1 − c)'yi aşmaz. Dipte, koşulun bağlamadığı küçük boyların işi ise yaprak sayısı mertebesindedir ve durum 3'ün ilk koşulu onu g(n)'in altında tutar. Kök bu yüzden kazanır.

Teoremi tanıdık yinelemelere uygulayalım.

| Yineleme | n^(log_b a) | g(n) | Durum | Çözüm |
|---|---|---|---|---|
| T(n) = T(n/2) + Θ(1), ikili arama | n⁰ = 1 | Θ(1) | 2 (k = 0) | Θ(log n) |
| T(n) = 2T(n/2) + Θ(n), birleştirmeli sıralama | n | Θ(n) | 2 (k = 0) | Θ(n log n) |
| T(n) = 2T(n/2) + Θ(n²) | n | Θ(n²) | 3 | Θ(n²) |
| T(n) = 4T(n/2) + Θ(n) | n² | Θ(n) | 1 | Θ(n²) |
| T(n) = 3T(n/2) + Θ(n) | n^1,585 | Θ(n) | 1 | Θ(n^log₂3) |

Üçüncü satırda düzenliliği g(n) = n² ile denetleyelim: 2 · (n/2)² = n²/2, c = 1/2 yeter. Ek iş tam n² değil de n²'nin iki sabit katı arasındaysa T de o iki bağıntının çözümleri arasında kalır, sınıf değişmez.

**g bir polinomsa düzenlilik kendiliğinden sağlanır.** g(n) = nᵈ için a · g(n/b) = (a/bᵈ) · g(n) olur. Durum 3'ün ilk koşulu d > log_b a demektir, bu da a/bᵈ < 1 demektir. Koşul, büyümesi düzensiz fonksiyonları eler. T(n) = T(n/2) + g(n) bağıntısını n ikinin kuvvetleri için al; n = 4, 16, 64 gibi üssü çift olanlarda g(n) = n², n = 2, 8, 32 gibi üssü tek olanlarda g(n) = n olsun. Yaprak sayısı 1, g(n) ise hep en az n, yani ilk koşul ε = 1 ile sağlanır. Ama n = 32'de kök 32 birim iş yaparken hemen altındaki seviye 16² = 256 birim yapar ve T(1) = 1 ile toplam 315 çıkar. n = 2048'de kök 2.048, toplam 1.121.211'dir. Θ(g(n)) cevabı burada yanlış olurdu. Sayılar kendi hesabım.

Bazı kitaplarda durum 2 daha dardır. CLRS'in üçüncü baskısı yalnız k = 0'a izin verir, bu yüzden T(n) = 2T(n/2) + n log n için teorem uygulanmaz der. Dördüncü baskıdaki ve yukarıdaki biçimde aynı bağıntı k = 1 ile durum 2'dir. Cevabında logaritma çarpanlı genel biçimi kullandığını yaz.

Tablonun ikinci ve üçüncü satırında a = 2 ve b = 2 aynıdır; yalnız birleştirme maliyeti değişir ve sonuç Θ(n log n)'den Θ(n²)'ye çıkar. Aynı fark gerçek bir algoritmada da görülür. İki sıralı yarıyı iki parmakla birleştirmek en çok n − 1 karşılaştırma ister. Bunun yerine sağ yarının elemanlarını birer birer sola kaydırıp yerine yerleştirseydin, sağdakilerin hepsi soldakilerden küçükse her eleman n/2 elemanı geçerdi: en az (n/2)² = n²/4 karşılaştırma, 64 elemanda 63'e karşı 1.024. Bu iki satırda iyileştirmenin tamamı **birleştirme adımındadır**. Tablonun son iki satırı ise aynı birleştirme maliyetiyle alt problem sayısını dörtten üçe indirmenin de sınıfı değiştirdiğini gösterir.

## Teoremin uygulanmadığı yerler

Teorem üç tipik yerde susar. Orada geriye ilk üç yöntem kalır.

**Bağıntı doğru biçimde değilse.** T(n) = T(n − 1) + n bağıntısında alt problem bir çarpanla değil, sabit bir miktarla küçülür. Açarsın: 1 + 2 + ⋯ + n, T(1) = 1 ile n(n + 1)/2, yani Θ(n²). Seçmeli sıralama her girdide, eklemeli sıralama en kötü durumda bu yüzden karesel çıkar. T(n) = n · T(n/2) + n ise doğru biçimde görünür, ama a yerinde n vardır ve n sabit değildir. Formüle a yerine n koyan n^(log₂ n) yazar ve n = 1024 için 2¹⁰⁰ bulur; T(1) = 1 ile gerçek değer 2⁵⁶ civarındadır, çünkü alt problem küçüldükçe çağrı sayısı da azalır.

**Alt problemler eşit boyda değilse.** Bir dizinin sıralandığında ortaya düşecek değerini, yani medyanını doğrusal sürede bulan bir algoritma kabaca T(n) = T(n/5) + T(7n/10) + Θ(n) bağıntısını verir. İki farklı boy olduğu için tek bir b yazılamaz. Ağaç yine de yol gösterir: birinci seviyedeki boyların toplamı n/5 + 7n/10 = 9n/10, yani her seviyenin işi bir üsttekinin en çok 9/10'udur ve toplam, kökün 1/(1 − 9/10) = 10 katını aşmaz. Bu, T(n) ≤ c·n tahminini verir. Ek işi s·n ile sınırlarsak tümevarım adımında c·n/5 + 7c·n/10 + s·n = 9c·n/10 + s·n çıkar ve c ≥ 10s seçilirse bu, c·n'i aşmaz. Kök tek başına Θ(n) iş yaptığı için alt sınır da hazırdır: T(n) = Θ(n).

**İki durum arasındaki boşluğa düşüyorsa.** T(n) = 2T(n/2) + n/log₂ n bağıntısında yaprak sayısı n'dir. n/log n bundan küçüktür ama polinomsal olarak küçük değildir: önceki yazıdaki log n = o(nᵋ) sonucu, logaritmanın her kuvvetten yavaş büyüdüğünü söyler, bu yüzden hiçbir ε > 0 için n/log n = O(n^(1 − ε)) olmaz. Durum 2 için k = −1 gerekirdi, oysa k ≥ 0 istenir. Durum 3 zaten söz konusu değildir.

Cevabı ağaç verir. Seviye i'de 2ⁱ düğüm vardır ve her birinin işi (n/2ⁱ)/(log₂ n − i)'dir, seviye toplamı n/(log₂ n − i) eder. n = 2²⁰ iken kökte n/20, altında n/19, sonra n/18, yaprakların hemen üstünde n birim iş vardır. Toplam n · (1 + 1/2 + 1/3 + ⋯ + 1/20) ve yaprakların n birimidir.

Parantezdeki toplamı 1/3 + 1/4, sonra 1/5 + ⋯ + 1/8 diye, her biri öncekinin iki katı uzunlukta öbeklere ayır. İlk öbekte iki terim 1/4 ile 1/2, ikincisinde dört terim 1/8 ile 1/4 arasındadır, bu yüzden her öbeğin toplamı 1/2 ile 1 arasında kalır. Terim sayısı her ikiye katlandığında toplam en az 1/2, en çok 1 artar; bu yüzden terim sayısının logaritması gibi büyür. Terim sayısı log₂ n olduğundan sonuç Θ(n log log n)'dir. Boyları farklı alt problemleri ve bu boşluğu birlikte kapsayan daha genel araç Akra-Bazzi formülüdür.

Teoremde T(1)'in değeri hiç geçmez. T(1)'i 0'dan 1'e çıkarmak yaprak başına bir birim ekler; yaprakların hemen üstündeki seviye zaten aynı mertebede iş yaptığı için sınıf değişmez. 2T(n/2) + n, n = 64 için T(1) = 0 ile 384, T(1) = 1 ile 448 verir. İstisna, çağrıların dışında hiç iş yapmayan T(n) = 2T(n/2) bağıntısıdır: T(1) = 0 ise sonuç hep 0, T(1) = 1 ise n'dir.

Gerçek kodda alt problemler ⌈n/2⌉ ve ⌊n/2⌋ boyundadır. Yuvarlamalar büyüme sınıfını değiştirmez, yalnız tam sayıyı kaydırır: 1000 elemanı birleştirmeli sıralama en çok 8.977 karşılaştırmayla sıralar, n log₂ n − n + 1 ise yaklaşık 8.967 der (kendi hesabım).

## Yineleme sezgisi: neyin önemli olduğu

Hanoi ile birleştirmeli sıralamayı ayıran, derinliktir. İki ağaçta da düğüm sayısı her seviyede ikiye katlanır. Hanoi'de boy 64, 63, 62 diye iner, katlanma 63 kez olur ve 2⁶⁴ − 1 düğüm çıkar. Birleştirmeli sıralamada boy 64, 32, 16 diye iner, katlanma 6 kez olur ve 127 düğüm çıkar. Çağrı başına yapılan n − 1 karşılaştırma bu farkı kapatamaz.

Üstel büyümenin nedeni n − 1'e inmek değildir. Boy her adımda sabit bir miktar küçülüyorsa ağaç n mertebesinde derin olur. Tek çağrı varsa ağaç bir zincirdir ve seviyeleri toplarsın: n = 64 ve T(1) = 1 için T(n − 1) + n yalnızca 2.080 eder. İki çağrı varsa düğüm sayısı o derinlik boyunca katlanır ve sonuç üstel olur. Boy bir çarpanla küçülüyorsa derinlik logaritmiktir; çağrı sayısı sabit kaldıkça yaprak sayısı n'in bir kuvvetini aşmaz.

Çağrı başına iş ise ağacın biçimi aynı kaldığında sonucu değiştirebilir. a = b = 2 ve T(1) = 1 ile n = 1024 için ek iş 1 ise toplam 2.047, n ise 11.264, n² ise 2.096.128'dir. O hâlde bir yinelemeye bakarken önce kaç alt problem doğduğunu ve ne kadar küçüldüklerini oku, derinlik ile yaprak sayısı buradan çıkar. Sonra kökteki işi yaprak sayısıyla karşılaştır. Çözmeden önce bu kestirimi yap; bulduğun sonuç onunla tutmuyorsa hatayı aramaya oradan başla.

Alt problem **sayısını** bir artırmanın etkisi T(n) = a·T(n/2) + n − 1 bağıntısında görünür: a = 1 için Θ(n), a = 2 için Θ(n log n), a = 3 için Θ(n^1,585). n = 2²⁰'den iki katına çıkınca maliyet sırasıyla yaklaşık 2, 2,1 ve 3 katına çıkar (kendi hesabım, T(1) = 0). Ortadaki oran 40/19'dur ve n büyüdükçe 2'ye yaklaşır; n log n'deki logaritma, girdiyi ikiye katlarken yalnız bu kadar görünür.

## Mülakatta nasıl görünür

Tek başına duran bir "Θ(n log n)" denetlenemez. Okuyan, hangi bağıntıdan ve hangi koşulla çıktığını görmek ister. T(n) = 3T(n/4) + n log₂ n için tam bir cevap şöyle yazılır:

1. a = 3, b = 4, g(n) = n log₂ n. Yaprak sayısı n^(log₄ 3), yaklaşık n^0,79.
2. n ≥ 2 için g(n) ≥ n'dir ve 0,79 + 0,2 < 1 olduğundan g(n) = Ω(n^(log₄ 3 + 0,2)). Bu, durum 3'ün ilk koşuludur.
3. Düzenlilik: 3 · (n/4) · log₂(n/4) ≤ (3/4) · n log₂ n. c = 3/4 < 1 olduğu için sağlanır.
4. Sonuç: T(n) = Θ(n log n), iş kökte birikir.

Bağıntı bir eşitlikse ve ek işi Θ ile biliyorsan sonucu Θ ile ver. Elindeki yalnız bir üst sınırsa, örneğin ek iş O(n) diye verilmişse, sonuç da O ile yazılır.

Benzer görünen üç bağıntı ayrı yollar ister ve kendini denemek için iyidir: T(n − 1) + n açılarak, 2T(n/2) + n log n genişletilmiş durum 2 ile, 2T(n/2) + n/log n ağaçla çözülür.

Sık yapılan dört hata:

- Teoremi biçime uymayan bir bağıntıya, özellikle T(n) = T(n − 1) + … türüne uygulamak.
- Durum 1'deki "polinomsal olarak küçük" koşulunu atlamak.
- Derinlikle yaprak sayısını karıştırmak. n = 2²⁰ iken ikili ağacın derinliği 20, yaprağı 1.048.576'dır. İlki kaç seviye toplayacağını, ikincisi en altta kaç birim iş olduğunu söyler.
- Tümevarım adımında c·n + n'e varıp "yine O(n)" demek ya da yanlış bir iddiayı güçlendirmeye çalışmak.

## Kaynakça

- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (ders notları), 21. bölüm (Recurrences) — 21.1 Hanoi bağıntısının tahmin-ve-doğrula ile çözülmesi ve 21.1.1 "The Upper Bound Trap": T(n) ≤ 2ⁿ hipotezinin tümevarımda tıkanması; 21.1.2 açarak çözmenin üç adımı (desen bulmak, bir kez daha açarak doğrulamak, ilk değerlere inmek); 21.2 birleştirmeli sıralamanın T(1) = 0, T(n) = 2T(n/2) + n − 1 bağıntısı ve n log n − n + 1 kapalı ifadesi; 21.4.1 Akra-Bazzi formülü; 21.4.2 taban değerinin ve yuvarlamaların asimptotik çözümü değiştirmemesi, T(n) = 2T(n/2) istisnası; 21.4.4 Teorem 21.4.2, Master Teoreminin üç durumu; 21.5 Hanoi ile birleştirmeli sıralamanın karşılaştırılması ve T(n) = aT(n/2) + n − 1 bağıntısının a'ya göre üç ayrı biçimi. MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 3: Sorting — birleştirmeli sıralamanın özyineleme ağacı: derinlik log₂ n, n yaprak, seviye i'de 2ⁱ düğüm ve düğüm başına O(n/2ⁱ) iş, toplam Θ(n log n). MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Recitation 3 — Master Teoreminin koşulları (a ≥ 1, b > 1, büyük n için negatif olmayan ek iş), n^(log_b a)'nın yaprak sayısı olarak okunması ve T(n − 1) + O(1) bağıntısının n uzunluğunda bir zincir olması. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/1869dbf640ded6b31f1bd369d2001ef5_MIT6_006S20_r03.pdf)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, üçüncü baskı, 4.5 (The master method for solving recurrences) — durum 2'nin yalnız k = 0 için verildiği biçim ve T(n) = 2T(n/2) + n lg n yinelemesine yöntemin uygulanmadığı örneği. MIT Press, 2009. [Bağlantı](https://mitpress.mit.edu/9780262033848/introduction-to-algorithms/)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 4. bölüm (Divide-and-Conquer) — Teorem 4.1'in durum 2'si lgᵏ n çarpanına, k ≥ 0, izin verir. MIT Press, 2022. [Bağlantı](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- Demaine, E., Devadas, S. & Lynch, N. *6.046J Design and Analysis of Algorithms*, Lecture 2: Divide and Conquer — medyan bulmada eşit olmayan alt problemli bağıntı, ona Master Teoreminin uygulanmaması, n/5 + 7n/10 < n sezgisi ve T(n) ≤ c·n tahmininin tümevarımla ispatı. MIT OpenCourseWare, Bahar 2015. [Bağlantı](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/)
