---
article_id: article_cfd02c46-3bbc-4e8b-a354-8015844789a5
title: "Böl ve Yönet: Kazanç Nereden Gelir?"
slug: bol-ve-yonet-kazanc-nereden-gelir
category: algorithms
level: advanced
reading_order: 20
summary: "Bir problemi parçalara bölmek neden kimi zaman hiçbir şey kazandırmaz, kimi zaman hesabı kat kat ucuzlatır? Büyük sayıların çarpımı, noktaları saran en küçük çokgen ve medyan üzerinden kazancın kaynağını ve desenin nerede bozulduğunu gösterir."
tags:
  - bol-ve-yonet
  - tasarim-deseni
  - karatsuba
  - medyan-bulma
  - ozyineleme-agaci
content_hash: sha256:43800bea5a95361b09ba1210855216e802c81323791d19552b49a7f7d7d35d03
classification_version: 1
classification_batch: 6
revised_at: "2026-12-24"
revision_note: "Kazancın yalnız iki yoldan geldiği, küçük dizide eklemeli sıralamanın daha az karşılaştırma yaptığı ve Strassen'in 32 boyutta öne geçtiği düzeltildi; üçüncü yol eklendi."
---
## Analizden tasarıma

1.000 basamaklı iki sayıyı okuldaki yöntemle çarparsan her basamağı her basamakla çarparsın: 1.000.000 tek basamaklı çarpım. İki sayıyı da ortadan bölüp 500 basamaklı parçaları çarpmak daha az iş gibi görünür. Oysa dört parça çarpımı çıkar, her biri 500 × 500 = 250.000 tek basamaklı çarpım ister ve toplam yine 1.000.000 olur. Birleştirmeli sıralamada ise diziyi ortadan bölmek işi n² mertebesinden n log n'ye indirmişti. Aynı hamle birinde boşa gidiyor, ötekinde kazandırıyor.

**Böl ve yönet (divide and conquer)** üç adımdır. Boyutu n olan problemi boyutu n/b olan a alt probleme **böl**; her alt problemi özyinelemeli olarak **çöz**; alt çözümleri **birleştir**. Parça yeterince küçükse artık bölmez, doğrudan çözersin. Maliyeti bir yineleme bağıntısıyla yazılır:

T(n) = a · T(n/b) + [bölme ve birleştirme işi]

Köşeli parantezdeki işe g(n) diyelim.

## Bölmek tek başına hiçbir şey kazandırmaz

Açılıştaki hesabı her n için yapalım. n basamaklı iki sayıyı ortadan ikiye ayır. Sayı tabanı r olmak üzere (onluk yazımda 10) x = x₁·r^(n/2) + x₀ ve y = y₁·r^(n/2) + y₀ yazarsak

x · y = x₁y₁ · rⁿ + (x₀y₁ + x₁y₀) · r^(n/2) + x₀y₀

elde ederiz. Dört tane yarım boyutlu çarpım var: x₁y₁, x₀y₁, x₁y₀ ve x₀y₀. Kaydırmalar ve toplamalar doğrusal zamanda yapılır. Yineleme:

T(n) = 4·T(n/2) + Θ(n)

Master Teoremini uygula: n^(log₂4) = n² ve g(n) = Θ(n), yaprak sayısından polinomsal olarak küçük, yani Durum 1. Sonuç **Θ(n²)**, okuldaki yöntemle aynı sınıf.

Sebebi tek satırlık bir hesap. Çarpmanın işi n² ile büyüdüğü için boyu yarıya inen bir çarpım işin yarısını değil dörtte birini ister. Böyle dört parça çıkınca 4 × 1/4 = 1 eder, bütünün işi olduğu gibi geri gelir. Alt seviyelerde de aynı hesap yinelenir.

Aynı hesap başka problemlerde de ölçü olur. Doğrudan yöntem n^k iş istiyorsa boyu n/b olan bir parça bunun 1/b^k'ini, a parça birlikte **a/b^k**'ini ister. Bu oran 1 ise bölmenin kendisi kazandırmaz. 1'den küçükse parçaların işi bütününkinden az kalır; birleştirme aradaki farkı yemiyorsa kazanırsın. Her parça da aynı biçimde bölündüğü için fark katlanır: oran 3/4 ise on seviye sonra parçaların toplam işi (3/4)¹⁰'a, yani yaklaşık 1/18'e iner.

Sıralamada oran baştan 1'in altındadır. 1.000 elemanı, her turda kalanların en küçüğünü arayan seçmeli sıralamayla dizmek 499.500 karşılaştırma ister. Diziyi bir kez bölüp yarıları yine aynı yöntemle sıralarsan 2 × 124.750, birleştirirken de en çok 999 karşılaştırma yaparsın; toplam 250.499'u geçmez. Çarpmadan dört parça çıkıyordu, sıralamadan iki parça çıkıyor ve 2 × 1/4 = 1/2 ediyor.

Demek ki elinde üç kaldıraç var: parçaların **sayısı** (a), parçaların **boyu** ve **birleştirmenin işi** (g(n)). Çarpmada boyu küçültmek tek başına yetmez: sayıları ortadan değil b eşit parçaya bölersen b² çarpım çıkar ve b² × 1/b² yine 1 eder. Orada parça sayısını düşürmek gerekir.

## Birinci kaldıraç: alt problem sayısını düşürmek

Dört çarpımdan üçe inebilir miyiz? Açılıma dönersen ortadaki x₀y₁ ile x₁y₀ çarpımlarının ayrı ayrı değerine ihtiyaç olmadığını görürsün; yalnız toplamları gerekiyor. Karatsuba'nın bulduğu numara bu toplamı tek çarpımla elde eder. Üç çarpım tanımla,

z₀ = x₀ · y₀,  z₂ = x₁ · y₁,  z₁ = (x₀ + x₁) · (y₀ + y₁) − z₀ − z₂

ve z₁'in açılımına bak: (x₀y₀ + x₀y₁ + x₁y₀ + x₁y₁) − x₀y₀ − x₁y₁ = x₀y₁ + x₁y₀. Yani ortadaki katsayı, kendisini oluşturan iki çarpım ayrı ayrı hesaplanmadan elde edildi. Sonuç z = z₂·rⁿ + z₁·r^(n/2) + z₀ biçiminde toplanır.

Sayıyla görelim. x = 1.234 ve y = 5.678 olsun; x₁ = 12, x₀ = 34, y₁ = 56, y₀ = 78. z₂ = 12 · 56 = 672, z₀ = 34 · 78 = 2.652 ve z₁ = 46 · 134 − 2.652 − 672 = 6.164 − 3.324 = 2.840. Gerçekten de x₀y₁ + x₁y₀ = 1.904 + 936 = 2.840. Toplarsak 672 · 10⁴ + 2.840 · 10² + 2.652 = 7.006.652 ve bu, 1.234 · 5.678'in tam değeridir.

Örnekteki 134 iki basamağa sığmadı. Yarım boylu iki sayının toplamı bir basamak taşabilir, ama taşan basamak en çok 1'dir. 46 · 134'ü 46 · 34 + 46 · 100 diye ayırırsan ikinci terim bir kaydırma ve toplamadan ibaret kalır. Taşmanın bedeli doğrusal işe katılır, çarpımın kendisi yarım boyda kalır.

Yeni yineleme yalnızca tek bir yerde farklı:

T(n) = 3·T(n/2) + Θ(n)

Master Teoremi yine Durum 1 verir ama üs değişmiştir: **Θ(n^(log₂3)) ≈ Θ(n^1,585).** Oran artık 3 × 1/4 = 3/4'tür. Açılıştaki 1.000 basamakta tek bir seviye 1.000.000 çarpımı 750.000'e indirir, alttaki seviyeler aynı oranla sürer.

Farkın ne kadar büyüdüğü özyineleme ağacından okunur. Ağacın yaprak sayısı a^(log₂ n)'dir: dört alt problemle 4^(log₂ n) = n², üç alt problemle 3^(log₂ n) = n^(log₂3). n = 1.024 basamakta tek basamaklı çarpım sayısı 1.048.576'dan 59.049'a, yaklaşık 18'de birine iner. n = 2²⁰ basamakta oran 315'e çıkar. Şekil 1 iki ağacı yan yana koyuyor.

![Kesikli dikey çizgiyle ayrılmış iki özyineleme ağacı. Solda naif bölme, 4 alt problem, T(n) = 4T(n/2) + Θ(n): kök n, altında dört n/2 kutusu, onların altında her biri n/4 olan 16 düğüm. Bir seviyede çarpım işi 4 × 1/4 = 1 kat, derinlik log₂ n, yaprak n², sonuç Θ(n²), okul yöntemiyle aynı sınıf. Sağda Karatsuba, 3 alt problem, T(n) = 3T(n/2) + Θ(n): kök n, üç n/2 kutusu, 9 düğüm. Bir seviyede çarpım işi 3 × 1/4 = 3/4 kat, derinlik yine log₂ n, yaprak n^(log₂ 3), sonuç yaklaşık Θ(n^1,585). Alttaki not: birleştirme iki yanda da Θ(n), Karatsuba'da sabiti daha büyük; 1.024 basamakta yaprak sayısı 1.048.576'ya karşı 59.049](assets/karatsuba-dallanma-carpani.svg "Şekil 1 — Alt problem sayısını dörtten üçe indirmek: aynı derinlik, daha az dal")

Bu 18 kat, hızlanmanın kendisi değildir; yalnız yaprakları sayar. Karatsuba'nın fazladan toplamaları üst seviyelerde durur. Her düğümde birleştirme için dört yarımlı bölmede n, Karatsuba'da 4n basamak toplaması yazıp hepsini saydığımda 1.024 basamakta 2.096.128 işleme karşı 523.249 işlem çıkıyor: fark 4 kat. Aynı sayımda iki yöntem 32 basamak dolayında başa baş gelir, 16 basamakta Karatsuba geride kalır. n büyüdükçe fark açılır.

Aynı fikir matris çarpımında da geçer. İki n × n matrisi çarpmanın doğrudan böl-yönet hâli, her matrisi dört bloğa ayırıp sekiz blok çarpımı yapar: T(n) = 8·T(n/2) + Θ(n²) ve n^(log₂8) = n³ olduğu için sonuç Θ(n³). Sıradan çarpımın işi n³ olduğundan oran 8 × 1/8 = 1'dir, kazanç yoktur. Strassen sekiz çarpımı yediye indirir: T(n) = 7·T(n/2) + Θ(n²) ve sonuç **Θ(n^(log₂7)) ≈ Θ(n^2,81)**. Karşılığında dört blok toplaması on sekiz toplama ve çıkarmaya çıkar. Yedi çarpımın formüllerini burada vermiyorum.

İki örnekte de takas aynıdır: **çarpma sayısını azaltmak için toplama sayısını artırmak.** Fazladan toplamalar g(n) içinde yaşar ve g(n), yaprak sayısı n^(log_b a)'nın polinomsal olarak altında kaldığı sürece (Karatsuba'da doğrusal, Strassen'de karesel) asimptotik sınıfı belirlemez; belirleyen a'dır.

## İkinci kaldıraç: birleştirmeyi ucuzlatmak

Düzlemde n nokta verilsin. Bir çokgenin içindeki herhangi iki noktayı birleştiren parça dışarı taşmıyorsa çokgen **dışbükeydir**. **Konveks kabuk (convex hull)**, bütün noktaları içeren en küçük dışbükey çokgendir; noktalar tahtaya çakılmış çiviler olsa, çevrelerine gerilen lastiğin aldığı biçimdir. Çıktısı sınırdaki noktaların saat yönündeki sırasıdır. Kolaylık için aynı x'te iki nokta, aynı doğruda üç nokta olmadığını varsayalım. Kaba kuvvet çözüm her nokta çiftinin oluşturduğu doğru parçasını dener ve geri kalan bütün noktaların aynı tarafta kalıp kalmadığına bakar: Θ(n²) parça, her biri için Θ(n) denetim, toplam Θ(n³).

Böl ve yönet için noktaları bir kez x koordinatına göre sırala; bu Θ(n log n) ve yalnızca bir kez ödenir. Sonra sol yarı A ile sağ yarı B'yi ayır ve ikisinin kabuklarını özyinelemeyle bul. Kaba kuvvete göre iki yarının işi 2 × 1/8 = 1/4'tür, yani bölme burada kazanca elverişli. Birleştirmek için iki kabuğu bağlayan iki doğru parçası gerekir: bütün noktaları altında bırakan **üst teğet** ile hepsini üstünde bırakan **alt teğet**. Aralarında kalan kenarlar atılır.

Teğeti tanımanın kolay bir yolu var. A ile B'yi ayıran dikey doğruya L, A'nın aᵢ noktasını B'nin bⱼ noktasına bağlayan parçanın L'yi kestiği yüksekliğe y(i, j) diyelim. Üst teğet, y(i, j)'yi **en büyük** yapan çifttir. O doğrunun üstünde bir nokta kalsaydı, bu noktayı karşı kabuktaki uca bağlayan parça L'yi daha da yukarıda keserdi. Alt teğet için aynı cümleyi "en küçük" ve "altında" diye okursun.

En büyüğü bulmanın bariz yolu bütün (aᵢ, bⱼ) çiftlerini denemektir: Θ(n²) iş. Bağıntı T(n) = 2·T(n/2) + Θ(n²) olur. Kökte n², bir altta 2 · (n/2)² = n²/2, sonra n²/4 iş vardır ve toplam 2n²'yi geçmez; Master Teoreminin üçüncü durumudur, sonuç **Θ(n²)** çıkar. Kaba kuvvetten iyidir, ama işin yaklaşık yarısı kökteki tek birleştirmeye gider.

Daha ucuzu iki parmakla yürümektir. Sol parmağını A'nın en sağdaki, sağ parmağını B'nin en soldaki noktasına koy. Sağ parmağı saat yönünde bir nokta ilerlet; kesişim L üzerinde yükseliyorsa orada kal ve yeniden dene. Yükselmiyorsa geri al ve sol parmağı saat yönünün tersine ilerletmeyi dene. İkisi de yükseltmiyorsa dur: üst teğettesin.

Yürüyüşün ara bir tepede takılmaması kabukların dışbükey olmasındandır. Karşı uç sabitken bir kabuğun çevresinde yürürsen kesişim bir kez yükselir, bir kez alçalır; tek bir tepe vardır. İki parmak da tepesini geçmeden başlar ve karşı parmak ilerlediğinde bu taraftaki tepe geriye değil ileriye kayar. Bunun ispatını vermiyorum, sonucu şudur: parmaklar tepeyi hiç geçmez, bırakılan noktaya dönülmez. Bu yüzden ikisinin de bir sonraki adımı alçaltıyorsa ikisi de tepededir ve hiçbir kabukta doğrunun üstünde nokta kalmamıştır. Her ilerleyiş bir noktayı temelli geride bıraktığı için yürüyüş Θ(n) sürer. Alt teğet ters yönlerde aynı biçimde bulunur, iki kabuğun çevresini bir kez dolaşıp aradaki kenarları atmak da doğrusaldır.

Şekil 2 yürüyüşü üç karede gösteriyor. Dördüncü kare, akla ilk gelen kestirmenin neden çalışmadığını gösteriyor: iki kabuğun en yüksek noktalarını birleştirmek bir noktayı dışarıda bırakabilir.

![Dört karede iki dışbükey çokgen: solda beş noktalı A, sağda dört noktalı B, aralarında kesikli dikey doğru L. Birinci kare, başlangıç: kalın parça A'nın en sağdaki noktasını B'nin en soldaki noktasına bağlıyor ve L'yi alçakta kesiyor. İkinci kare, sağ parmak ilerledi: parça B'nin tepesine gidiyor, kesişim biraz yükseliyor. Üçüncü kare, sol parmak ilerledi, üst teğet: parça A'nın sağ üst noktasına geçiyor, kesişim iyice yükseliyor ve bütün noktalar doğrunun altında kalıyor. Dördüncü kare, en yüksek iki nokta teğet değil: A'nın en yüksek noktası olan sol üst köşeyi B'nin tepesine bağlayan kesikli parça, A'nın sağ üst noktasını üstünde bırakıyor](assets/konveks-kabuk-birlestirme.svg "Şekil 2 — Üst teğete iki parmakla yürümek: her adımda L üzerindeki kesişim yükseliyor")

Yeni bağıntı T(n) = 2·T(n/2) + Θ(n) ve sonuç **Θ(n log n)**. n = 10⁶ nokta için üç yöntemin adım sayıları kabaca 10¹⁸, 10¹² ve 2 × 10⁷'dir. İki böl-yönet çözümünde a ve b aynıydı, değişen yalnızca g(n) oldu. Karatsuba'daki gibi bir takas da yok: kazanç, sonucu değiştiremeyecek çiftlere hiç bakmamaktan geliyor.

## Doğruluk: özyinelemeye güvenmek

Böl-yönet bir algoritmanın doğruluğu **güçlü tümevarımla** savunulur. Taban durumu: küçük girdilerde doğrudan doğrula. Tümevarım adımı: özyinelemeli çağrıların **doğru cevabı verdiğini varsay** ve bütünün cevabının bu doğru alt cevaplardan kurulduğunu göster. Bir de her çağrının kesin olarak daha küçük bir girdiyle yapıldığını söyle; özyinelemenin bitmesi buna bağlıdır.

Çağrıları varsayınca ispatlanacak tek şey bölme ile birleştirme kalır. Birleştirmeli sıralamada yük birleştirmededir ve o adım bir **döngüdür**, yani döngü değişmezi gerekir: iki sıralı yarıdan tek bir sıralı dizi üretiyor. Değişmezi şudur: **çıktının ilk k hücresi, iki girdinin birleşimindeki en küçük k elemanı sıralı olarak tutar ve iki girdi işaretçisi henüz yazılmamış elemanların başında durur.** Başlatma k = 0 iken boş doğrulukla gelir. Koruma adımında özyinelemeye güvenirsin: iki yarı sıralı olduğu için her birinin kalan en küçüğü başındadır, bu iki adayın küçüğü de bütün kalanların en küçüğüdür. Yarılardan biri bitince ötekinin kalanı olduğu gibi eklenir. Sonuçlanma, k iki yarının toplam uzunluğuna eşit olduğunda bütün dizinin sıralı olduğunu verir. Dışta güçlü tümevarım parçaları, içte döngü değişmezi birleştirmeyi savunur.

## Eşit olmayan alt problemler: doğrusal medyan bulma

Üçüncü yol parçaları küçültmektir. Birleştirmeli sıralamada iki yarının boyu toplandığında yine n eder, bu yüzden her seviye bir öncekiyle aynı doğrusal işi yapar ve log n seviye birikir. Parçaların boyları toplamı bütünden küçük kalırsa her seviyenin işi bir öncekinden az olur. Medyan aramak buna elverişlidir, çünkü atılabilecek bir parça vardır.

Birbirinden farklı n elemanın **i'inci en küçüğünü** bulmak istiyoruz; i = ⌊(n + 1)/2⌋ seçilirse buna medyan denir. Sıralayıp bakmak Θ(n log n) verir. Hızlı sıralamanın ayırma fikrini ödünç alalım: bir x elemanı seç, ötekileri x'ten küçükler (B) ve büyükler (C) diye ayır. B'de k − 1 eleman varsa x'in sırası k'dir.

- i = k ise cevap x'tir.
- i < k ise B'de yine i'inciyi ararsın.
- i > k ise C'de (i − k)'ıncıyı ararsın, çünkü B'dekiler ve x aranandan küçüktür, sıradan düşülür.

30 elemanın 20'ncisini ararken x 12'nci çıkarsa büyükler arasında 8'inciyi ararsın. İki değil **tek** tarafa inilir ve doğruluk da buradan gelir: aranan eleman atılan parçada olamaz, kalan parça daha küçük olduğu için tümevarım işler. Birleştirecek bir şey yoktur, ispat yükü ayırmadadır. Dizide eşit elemanlar varsa x'e eşit olanları üçüncü bir grup olarak ortada tutmak gerekir; yoksa hepsi bir tarafa yığılabilir.

Bütün mesele x'i seçmektir. Rastgele seçmek ortalamada iyidir ama en kötü durumda her seferinde uç bir eleman gelebilir ve Θ(n²)'ye düşeriz. Garanti isteniyorsa x'in "yeterince ortada" olduğu ispatlanabilmelidir. Yöntem şudur: elemanları **beşerli gruplara** ayır, her grubu sırala ve grup medyanlarını al; sonra bu medyanların medyanını **aynı algoritmayla özyinelemeli olarak** bul ve onu x seç.

Kazanç sayılabilir. Grupların yaklaşık yarısının medyanı x'ten büyüktür ve her böyle grup, kendi medyanıyla birlikte en az üç eleman katkı verir; x'in kendi grubu ile eksik kalan son grup düşüldüğünde x'ten büyük eleman sayısı en az 3(⌈n/10⌉ − 2) olur. Simetrik olarak küçükler için de aynı sayı geçerlidir. n = 1.000 için bu en az 294 eleman demektir; yani özyinelemeye giden taraf en fazla 706 elemandır, girdinin yaklaşık %70,6'sı.

Ortaya çıkan bağıntının iki alt problemi var, biri x'i bulmak, öteki kalan tarafa inmek için:

T(n) ≤ T(⌈n/5⌉) + T(7n/10 + 6) + Θ(n)

Küçük n'de bu sınır işe yaramaz: n = 20 iken 7n/10 + 6 = 20'dir, yani parçanın küçüldüğünü göstermez ve aşağıdaki tümevarım yürümez. Özyinelemenin bir de tabanı olmalı: tek elemanda ⌈1/5⌉ = 1'dir, x'i bulma çağrısı aynı boyla kendini yineler ve durmaz. İkisini birden çözmek için belli bir boyun, örneğin 140'ın altında diziyi doğrudan sıralarsın; o boyda bu sabit iştir.

Boyları farklı olduğu için tek bir a ve b çifti yazılamaz, Master Teoremi uygulanmaz. Sezgi payların toplamındadır: 1/5 + 7/10 = 9/10. Her seviye bir öncekinin en çok onda dokuzu kadar iş yaptığından toplam, geometrik bir toplam gibi sınırlı kalır. Bunu tümevarımla doğrulamak için T(n) ≤ c·n tahmin edilir. Tavanı ve +6'yı bir kenara bırakıp Θ(n) terimini bir s·n ile sınırlarsak (burada s yalnızca bir sabittir, alt problem sayısı a ile karıştırma) c·n/5 + 7c·n/10 + s·n = 9c·n/10 + s·n ≤ c·n eşitsizliği c ≥ 10s seçildiğinde sağlanır. Tavan ve +6 hesaba katılınca sol taraf en fazla 9c·n/10 + 7c + s·n olur, yani c(n/10 − 7) ≥ s·n gerekir. n = 140'ta bu 7c ≥ 140s, yani c ≥ 20s demektir; daha büyük n'de koşul gevşer. Sonuç **Θ(n)**, sıralamadan ucuz.

Garantinin bedeli daha büyük bir sabittir. 100.000 rastgele elemanda medyan ararken, 20 elemana inen parçayı eklemeli sıralamayla bitirerek saydığım karşılaştırma eleman başına medyanların medyanıyla 8,3, rastgele x ile 1.000 denemenin ortalamasında 3,4 çıktı.

Grup boyutunun neden beş olduğu da aynı toplamdan çıkar: grup medyanlarının payı ile kalan büyük tarafın payı birlikte 1'in altında olmalı. Üçerli gruplarla n/3 grubun yarısı ikişer eleman verir. Garanti edilen eleme oranı 3/10'dan 1/3'e yükselir, ama medyanların medyanını bulan özyineleme n/5 yerine n/3 elemanla çalışır ve bağıntı T(n) ≤ T(n/3) + T(2n/3) + Θ(n) olur; payların toplamı **tam olarak 1** eder ve geometrik azalma kaybolur. Bu bağıntıdan çıkan sınır Θ(n log n)'dir, yani sıralamanınki kadar.

Farkı sayıyla görmek için iki bağıntıyı eşitlik sayıp kendi kodumla çözdüm; Θ(n) terimini tam n aldım, n'yi gerçel sayı gibi böldüm ve taban olarak n < 2 iken T(n) = n koydum. Üçerli grupla T(n)/n oranı 1.000, 10⁴, 10⁵, 10⁶ ve 10⁷ için 11,4 → 15,0 → 18,7 → 22,3 → 25,9 diye her onlukta yaklaşık 3,6 artar; logaritmik büyüme budur. Beşerli grupla aynı oranlar 6,9 → 7,9 → 8,5 → 9,0 → 9,3 diye artar ve 1/(1 − 0,9) = 10 sınırını geçmez. Bunlar bağıntıların çözümüdür, algoritmaların ölçümü değil. Bağıntı da bir üst sınırdır: üçerli gruplu özgün algoritmanın gerçekten doğrusal olup olmadığı, 2019 tarihli bir çalışmaya göre açık bir soruydu. Bilinen, bu hesabın üçerli grup için doğrusal garanti vermediğidir.

Dörtlü grupta da toplam 1 çıkar; beş, toplamı 1'in altına indiren ilk sayıdır. Yedili ve dokuzlu gruplar da doğrusal kalır, ama her grubu sıralamak pahalanır.

## Küçük girdilerde tabana devretmek

Parça belli bir boyun altına inince özyinelemeyi bırakıp basit yönteme geçmek çoğu zaman işi hızlandırır; bu boya **eşik (cutoff)** denir. Çağrıların neredeyse hepsi en alttadır. 1.024 elemanı sonuna kadar bölen birleştirmeli sıralama 2.047 çağrı yapar ve bunların 1.920'si 16'dan kısa parçalar içindir. 16'da kesersen 127 çağrı kalır.

Basit yöntemin küçük parçada öne geçmesi daha az karşılaştırma yapmasından gelmez. 16 rastgele elemanda eklemeli sıralama ortalama 73, birleştirmeli sıralama 46 karşılaştırma yapar. Yine de JavaScript'te yaptığım ölçümde eklemeli olan iki kattan daha hızlıydı: çağrı açmaz, elemanları ikinci bir diziye taşımaz, iç döngüsü birkaç işlemdir. Asimptotik sınıf bu sabitleri gizler; n küçükken sonucu onlar belirler.

Bu yüzden eşik formülden okunmaz, ölçülür. GNU C++ kütüphanesinin sıralaması özyinelemeyi 16 elemanda bırakır, kalanı eklemeli sıralama toplar. CPython büyük tam sayıları çarparken Karatsuba'ya ancak iki sayı da 30 bitlik 70 basamağı (yaklaşık 630 ondalık basamağı) aşınca geçer. Strassen'de geçiş noktası daha yukarıdadır: 2016 tarihli bir çalışma, önceki uygulamaların tek çekirdekte çoğu zaman 2.000 boyutlu matrislere kadar sıradan çarpımda kaldığını, kendi uygulamalarından birinin bunu 500'e indirdiğini bildiriyor.

Özyinelemenin bir de **bellek maliyeti** var. Her açık çağrı yığında yer tutar ve aynı anda açık olan çağrı sayısı ağacın derinliği kadardır. Derinlik log n mertebesindeyse sorun olmaz, ama hep çok dengesiz bölünen bir özyinelemede derinlik n'ye çıkabilir.

## Desenin çöktüğü yer

Böl ve yönetin işlemesi için aynı alt problem ağaçta tekrar tekrar çıkmamalı ve birleştirme, problemi baştan çözmekten ucuz olmalı. İkisinden biri bozulduğunda bölmek kazandırmaz.

Birincinin örneği Fibonacci sayılarıdır. F(n) = F(n − 1) + F(n − 2) tanımından doğrudan hesaplayan özyinelemeli program ilk bakışta böl ve yönete benzer: iki alt problem ve bir toplama. Ama boylar yarılanmaz, birer ikişer azalır ve özyineleme ağacındaki düğümler tekrar eder: F(30)'u hesaplarken F(15) tam **987 kez** hesaplanır. Toplam çağrı sayısı 2·F(n + 1) − 1'dir; F(40) için bu 331.160.281 çağrı eder, oysa aynı sonucu bir döngüyle 40 adımda bulursun, arada kabaca sekiz milyon kat fark vardır. Her alt problem doğru çözülüyor, ama aynısı defalarca çözülüyor. Böyle alt problemlere **örtüşen (overlapping)** denir.

Maliyeti okumak için çizdiğin özyineleme ağacı burada teşhis aracı olur: ağaçta aynı alt problem birden çok kez beliriyorsa böl-yönet yanlış desendir ve her alt problemi bir kez çözüp saklamak gerekir. O desenin adı dinamik programlamadır.

İkinci bozulma birleştirmenin pahalı olmasıdır. Medyanı, diziyi rastgele ikiye bölüp yarıların medyanlarını bularak aramayı dene. {1, 2, 9} ile {3, 4, 5}'in medyanları 2 ve 4, bütünün medyanı 3'tür. {0, 2, 3} ile {1, 4, 9}'un medyanları yine 2 ve 4'tür, ama bütünün medyanı 2 çıkar. İki alt cevap aynıyken bütünün cevabı değiştiğine göre alt cevaplar yetmiyor; birleştirme elemanlara yeniden bakmak zorunda. Yarılar sıralı olmadığından bu, n ile büyüyen bir iştir. Medyanı hiç böyle bölmeden bulmak da n ile büyüyordu; demek ki kökteki birleştirme tek başına bütün problem kadar pahalıdır, yarılara harcanan iş bunun üstüne eklenir. Kabukta teğetleri bütün çiftlerle aramak bu kadar kötü değildi: Θ(n³)'ten Θ(n²)'ye inmiştik, pahalı birleştirme yalnız Θ(n log n)'e inmeyi engelledi.

## Mülakatta nasıl görünür

"İkiye bölerim" demek çözümün yalnız başıdır; bölmenin işi neden azalttığını göstermeden cevap tamamlanmaz. Şu sıra işe yarar:

1. Neyi böldüğünü, kaç parça çıktığını ve boylarını, birleştirmenin ne yaptığını yaz.
2. Taban durumunu ve bağıntıyı yaz; a, b ve g(n)'i işaret et.
3. Master Teoreminin hangi durumunda olduğunu ve **neden** o durumda olduğunu belirt. Parçalar eşit boyda değilse payların toplamına bak, tümevarımla doğrula.
4. Doğruluğu güçlü tümevarımla savun: her çağrı daha küçük bir girdiyle yapılıyor, alt cevaplar doğruysa bütün de doğru. Birleştirme bir döngüyse değişmezini yaz.

Bulduğun çözümü iyileştirmen isteniyorsa sırayla sor: parçaları azaltabilir miyim, küçültebilir miyim, birleştirmeyi ucuzlatabilir miyim?

Üç hata sık yapılır. İlki bölmenin kendisini kazanç sanmaktır; dört alt problemli çarpma buna karşı örnektir. İkincisi, aynı alt problemin ağaçta tekrar çıkıp çıkmadığına bakmadan desene girmektir. Üçüncüsü taban durumunu ve eşiği atlamaktır; medyan aramada tabanı yazmazsan özyineleme tek elemanda kendini çağırıp durur.

İngilizce karşılıklar hazır olmalıdır: *divide and conquer*, *subproblem*, *merge step*, *combine*, *branching factor*, *convex hull*, *upper tangent*, *median of medians*, *selection problem*, *base case cutoff*, *overlapping subproblems*.

## Kaynakça

- Demaine, E. & Leiserson, C. E. *6.046J Introduction to Algorithms (SMA 5503)*, Lecture 3: Divide and Conquer. Desenin üç adımı; blok matris çarpımında sekiz çarpım ve dört toplama ile Θ(n³); Strassen'in yedi çarpım ve on sekiz toplama ya da çıkarma ile Θ(n^(lg 7)) ≈ Θ(n^2,81) vermesi. MIT OpenCourseWare, Güz 2005. [Bağlantı](https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-sma-5503-fall-2005/resources/lecture-3/)
- Demaine, E. & Devadas, S. *6.006 Introduction to Algorithms*, Lecture 11: Numerics I. İki sayının ortadan bölünmesi ve dört yarım çarpımın karesel kalması; Karatsuba'nın üç çarpımı, dallanma karşılaştırması ve T(n) = 3T(n/2) + Θ(n) = Θ(n^(log₂3)) sonucu. MIT OpenCourseWare, Güz 2011. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/pages/lecture-notes/)
- Demaine, E., Devadas, S. & Lynch, N. *6.046J Design and Analysis of Algorithms*, Lecture 2: Divide and Conquer. Konveks kabuğun tanımı, Θ(n³) kaba kuvvet, y(i, j) ile üst teğet, bütün çiftleri deneyen ve iki parmakla yürüyen birleştirme; medyanların medyanı, 3(⌈n/10⌉ − 2) sınırı, T(n) = T(⌈n/5⌉) + T(7n/10 + 6) + Θ(n) bağıntısı, n ≤ 140 tabanı ve tümevarım ispatı. MIT OpenCourseWare, Bahar 2015. [Bağlantı](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/)
- Chen, K. & Dumitrescu, A. *Selection Algorithms with Small Groups*. Üçerli gruplu özgün seçim algoritmasının doğrusal olup olmadığının açık soru olduğu kaydı. arXiv:1409.3600, 2019 sürümü. [Bağlantı](https://arxiv.org/abs/1409.3600)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 9. bölüm (Medians and Order Statistics), alıştırma 9.3-1'in yayımlanmış çözümü: yedili grupların ve beşten büyük tek grup boylarının doğrusal kalması. MIT Press, 2022. [Bağlantı](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/selected_solutions.pdf)
- GNU libstdc++, *stl_algo.h*. Sıralamadaki eşik sabiti (`_S_threshold = 16`). Erişim: Aralık 2026. [Bağlantı](https://github.com/gcc-mirror/gcc/blob/master/libstdc%2B%2B-v3/include/bits/stl_algo.h)
- CPython, *Objects/longobject.c*. Büyük tam sayı çarpımındaki Karatsuba eşiği (`KARATSUBA_CUTOFF 70`). Erişim: Aralık 2026. [Bağlantı](https://github.com/python/cpython/blob/main/Objects/longobject.c)
- Huang, J., Smith, T. M., Henry, G. M. & van de Geijn, R. A. *Implementing Strassen's Algorithm with BLIS*. Çift duyarlıklı kare matrislerde, tek x86 çekirdeğinde Strassen'in bırakılıp sıradan çarpıma geçilen boy. arXiv:1605.01078, 2016. [Bağlantı](https://arxiv.org/abs/1605.01078)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE300 — Analysis of Algorithms*. Ders çıktıları böl ve yöneti temel algoritma sınıfları arasında sayar. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe300/)
