---
article_id: article_63de9671-33cd-403a-92e7-746b16585236
title: "Dinamik Programlama: Alt Problemi Bulmak"
slug: dinamik-programlama-alt-problemi-bulmak
category: algorithms
level: advanced
reading_order: 22
summary: "Çakışan toplantılardan en değerli programı seçerken açgözlü kural yanılıyor, bütün seçenekleri denemek de aynı küçük soruları defalarca çözüyor. Hangi alt problemleri seçersen her birini bir kez çözmek doğru cevaba yeter ve bu ne zaman işe yaramaz?"
tags:
  - dinamik-programlama
  - bellekleme
  - ortusen-alt-problemler
  - sirt-cantasi
  - optimal-altyapi
content_hash: sha256:b29103c5204402cb6abc88df23009ada47bba2adad4a62bc1e9eb246f297156d
classification_version: 1
classification_batch: 7
revised_at: "2026-12-24"
revision_note: "Radix sıralamasının sözde polinom olduğu ve açgözlü tutmayınca DP'nin yeteceği iddiaları düzeltildi; aralık bağıntısının neden bitiş sırasına dayandığı gösterildi."
---
## İki çöküşün tek nedeni

Tek bir salon ve beş toplantı isteği düşün; her isteğin bir değeri var ve çakışmayan isteklerden toplamı en büyük programı kurmak istiyorsun. Aşağıda tablosunu göreceğin örnekte en erken biteni seçerek ilerleyen açgözlü kural, sonrasını hesaplamadan karar verdiği için 17'de kalır. Her istek için "al" ve "alma" seçeneklerinin ikisini de sonuna kadar denersen en iyi programı, 22'yi bulursun, ama 6 farklı soru için 27 çağrı yaparsın. Naif Fibonacci özyinelemesi de böyle, aynı küçük soruları yeniden çözerek çöker; `fib(5)` hesaplanırken F(3) iki kez, F(2) üç kez baştan bulunur.

İki çöküşte eksik olan aynıdır: küçük soruların elde hazır duran cevapları. Açgözlü kural o cevaplara bakmadan seçer, naif özyineleme ise bulduğu cevabı unutur. Çözüm, **her alt problemi bir kez çözüp cevabı saklamak** ve aynı alt problem yeniden karşına çıktığında hesaplamak yerine sakladığına bakmaktır. Alt problem (subproblem), aynı sorunun daha küçük bir girdi için sorulmuş hâlidir. Desenin adı **dinamik programlamadır (dynamic programming, DP)**; buradaki "programlama" kod yazmayı değil, plan yapmayı ve çizelge doldurmayı anlatır.

Alt problemleri düğüm olarak çiz ve küçük bir alt problemin cevabını, onu kullanan her büyüğe bir okla taşı. Özyineleme sonlanıyorsa hiçbir alt problem dolaylı yoldan kendi cevabını bekleyemez, yani bu graf yönlü ve döngüsüzdür (directed acyclic graph, DAG). Desenleri bu grafın şekli ayırır. Birleştirmeli sıralamada her parçanın cevabını tek bir üst çağrı ister, paylaşım yoktur. Dinamik programlamada aynı cevabı birden çok yer ister: F(3) hem F(4)'e hem F(5)'e gider. **Örtüşen alt problemler (overlapping subproblems)** denince anlatılan bu paylaşımdır.

## Örtüşmeyi teşhis etmek

`fib(n)` doğrudan `fib(n−1) + fib(n−2)` diye yazılırsa kaç çağrı yapılır? Ç(0) = Ç(1) = 1 ve Ç(n) = 1 + Ç(n−1) + Ç(n−2). İki yana 1 ekle: Ç(n) + 1 = (Ç(n−1) + 1) + (Ç(n−2) + 1). Demek ki Ç(n) + 1 de Fibonacci gibi toplanır, yalnız 2 ve 2 ile başlar: 2, 2, 4, 6, 10, 16, 26… Bu dizi Fibonacci'nin iki katıdır, yani Ç(n) = 2·F(n+1) − 1. n = 6 için 25, n = 10 için 177, n = 30 için **2.692.537** çağrı eder. Oysa **farklı** alt problem sayısı n + 1'dir: F(0), F(1), …, F(n). n = 30'da 31 farklı alt probleme 2,7 milyon çağrı düşer; F(15) tek başına **987 kez** hesaplanır.

Teşhis için iki sayıyı yan yana koy: **kaç farklı alt problem var** ve **kaç çağrı yapılıyor?** Aradaki uçurum, saklamanın sileceği iştir. Uçurum yoksa saklamak bir şey kazandırmaz: 16 elemanlı birleştirmeli sıralamada 31 çağrının 31'i de farklı bir parça üzerinde çalışır. Kâğıt üzerinde çağrıları saymana gerek yok. İki farklı karar dizisinin aynı alt probleme varıp varmadığına bak: F(5)'ten F(3)'e hem doğrudan hem F(4) üzerinden iniliyor. Şekil 1, ağaçta ayrı duran bu kopyaları tek düğümde birleştiriyor.

![İki panelli bir şema. Üst panel naif özyineleme ağacı: F(5) için 15 çağrı, aynı alt problem defalarca. Kök F5'in altında F4 ve F3 var; F3 iki kez, F2 üç kez, F1 beş kez hesaplanıyor, yapraklar F1 ile F0. Yanında n = 30 için 2.692.537 çağrı, 31 alt problem yazıyor. Alt panel bellekleme sonrası: aynı hesap 6 düğümlü bir DAG, alt problem başına sabit iş. F0'dan F5'e soldan sağa dizilen düğümlerde oklar küçükten büyüğe gidiyor; F2'den F5'e her düğüme önceki iki düğümden birer ok geliyor. F1, F2 ve F3'ten ikişer ok çıkıyor: cevaplarını iki yer kullanıyor. Topolojik sıra: artan i](assets/fibonacci-agactan-daga.svg "Şekil 1 — Aynı hesap, iki şekil: tekrar eden düğümler birleşince 15 çağrı 6 düğüme iniyor")

Bellekleyen sürümde asıl fark 5. satırdadır: hesaplamadan önce hafızaya bakılır.

```
1  fib(n)
2      memo = boş sözlük
3      F(i)
4          if i < 2 then return i              # taban durum
5          if i not in memo then               # bellekleme denetimi
6              memo[i] = F(i - 1) + F(i - 2)   # bağıntı
7          return memo[i]
8      return F(n)                             # özgün problem
```

n = 30'da 2.692.537 çağrı 59'a, toplama sayısı 29'a iner. Her alt problem bir kez çözüldüğü için toplam maliyet Θ(n) toplamadır.

Bu, Θ(n) adım demek değildir, çünkü toplanan sayılar uzar: F(n) yaklaşık n ile orantılı sayıda bit tutar. 64 bitlik bir makinede F(93)'e kadar her toplama tek adımdır; F(94) tek sözcüğe sığmaz ve sayılar uzadıkça toplama da pahalılaşır. Makinenin tek adımda topladığı bit sayısına w dersek bir toplama O(⌈n/w⌉), hepsi O(n + n²/w) sürer.

## Bellekleme ile tablolama

Aynı bağıntı iki yönden çalıştırılabilir: sorudan tabana inerek ya da tabandan soruya çıkarak.

**Yukarıdan aşağı bellekleme (top-down, memoization).** Özyinelemeyi olduğu gibi bırak, üstüne bir hafıza koy. Yukarıdaki kod budur.

**Aşağıdan yukarı tablolama (bottom-up, tabulation).** Özyinelemeyi at, alt problemleri **topolojik sırada (topological order)** bir döngüyle doldur: her alt problem, cevabını kullanacak olanlardan önce gelsin.

```
1  fib(n)
2      F[0] = 0;  F[1] = 1                     # taban durumlar
3      for i = 2 to n                          # topolojik sıra
4          F[i] = F[i - 1] + F[i - 2]          # bağıntı
5      return F[n]                             # özgün problem
```

Hangisi ne zaman? Ayrım dört noktada belirir.

Birincisi **erişilebilirlik**: bellekleme yalnız gereken alt problemleri çözer, tablolama hepsini. A = (3, 4, 3, 1) sayılarından bazılarını toplayıp 6 elde edilip edilemeyeceğini soran küçük bir **altküme toplamı (subset sum)** problemi al. Alt problem iki şeyle belirlenir: kaçıncı sayıdasın ve hedefe ne kaldı. Konum 0'dan 4'e, kalan 0'dan 6'ya gider; tablo 5 × 7 = 35 hücrenin tamamını doldurur. Bellekleme ise baştan ulaşılabilen kalanlara uğrar. Hiç sayıya bakmadan kalan 6'dır; 3'e karar verince 6 ya da 3; 4'e karar verince 6, 3 ya da 2. Kendi sayımımla konumlara sırayla 1, 2, 3, 4 ve 5 farklı kalan düşer, toplam **15** durum (kalan 0 olunca orada durulur).

İkincisi **yığın derinliği**: bellekleme özyinelemedir ve çağrı yığını, birbirini bekleyen en uzun zincir kadar derinleşir. Fibonacci'de bu zincir n uzunluğundadır; n büyükse yığın taşar.

Üçüncüsü **sabitler**: tablolama bir dizi üzerinde döngüdür, sözlük araması ve çağrı yükü taşımaz; iki yöntem aynı sayıda alt problem çözüyorsa genellikle daha hızlıdır.

Dördüncüsü **bellek**. Saklamak, yeniden hesaplamaktan kurtulmak için yer harcamaktır. Tablolamada sırayı sen belirlediğin için işi biten hücreyi atabilirsin: Fibonacci'de bütün dizi yerine son iki değer yeter. Bedeli, attığın hücrelere geri dönememektir; sonucun hangi seçimlerle elde edildiğini de istiyorsan o seçimleri tutman gerekir.

Tablolamanın doğruluğu döngünün sırasına bağlıdır ve bu, döngü değişmeziyle gösterilir. Döngünün değişmezi şudur: *"i'inci yinelemenin başında, topolojik sırada i'den önce gelen bütün alt problemler doğru çözülmüştür."* Başlatma adımı taban durumlarla gelir; koruma adımı, bağıntının **yalnızca daha önce çözülmüş** alt problemlere baktığını kullanır; sonuçlanma adımı, döngü bittiğinde özgün problemin de çözülmüş olduğunu verir. Koruma adımının çalışması için döngü sırasının bir **topolojik sıra** olması zorunludur. Sıra yanlışsa bağıntı bir noktada henüz doldurulmamış bir hücreyi okur ve değişmez o adımda kırılır.

## Altı adımlık reçete

Bağıntı elindeyse kodu yazmak kolaydır; zor olan **alt problemi bulmaktır**. 6.006 dersinin bu iş için altı adımlık bir çerçevesi var. Yazılı bir cevapta bu altı satırı sırayla yazarsan okuyan hiçbir adımı tahmin etmek zorunda kalmaz.

1. **Alt problem tanımı.** Alt problemin ne anlama geldiğini **kelimelerle**, parametreleri üzerinden yaz. Sık kullanılan kalıplar: bir dizinin önekleri, son ekleri, bitişik alt dizileri; iki girdi varsa her birinden bir indis; kararların değiştirdiği bir sayı, örneğin çantada kalan kapasite.
2. **Bağıntı.** Alt problem çözümünü daha küçük alt problem çözümleri cinsinden yaz. Bunun için alt problem hakkında **bir soru** sor. Cevabını bilseydin problem küçülürdü; bilmediğin için bütün olası cevapları dene ve en iyisini al.
3. **Topolojik sıra.** Bağıntının döngüsüz olduğunu ve alt problemlerin bir DAG oluşturduğunu gerekçelendir.
4. **Taban durumlar (base cases).** Bağıntının uygulanamadığı en küçük alt problemlerin cevabını doğrudan ver.
5. **Özgün problem.** Aranan cevabın hangi alt problemden ya da hangi alt problemlerin birleşiminden okunacağını göster. Yalnızca sayıyı değil çözümün kendisini de istiyorsan her hücrede hangi seçeneğin kazandığını, yani hangi hücreden gelindiğini tut (**ebeveyn işaretçisi, parent pointer**).
6. **Süre analizi.** Alt problem sayısı × alt problem başına **özyinelemesiz** iş. Özyinelemeli çağrılar sabit sayılır; onların maliyeti kendi alt problemlerinin satırında zaten sayılmıştır.

İkinci adımdaki sorunun **az sayıda** olası cevabı olmalıdır. "Hangi istekler seçilmeli?" de problemi bitiren bir sorudur, ama n istek için 2ⁿ cevabı vardır ve seni kaba kuvvete geri götürür. "Son istek seçilmeli mi?" sorusunun iki cevabı vardır.

Az cevaplı bir soru bulmak da yetmez. Her cevaptan sonra geriye kalan, birinci adımda tanımladığın türden bir alt problem olmalıdır. Kalan bu aileye uymuyorsa soruyu, girdinin sırasını ya da alt problemde taşıdığın bilgiyi değiştirirsin. Aralık problemi bunun bir örneğidir.

## Ağırlıklı aralık çizelgeleme

Tek bir kaynak ve n istek var; her isteğin başlangıç zamanı s(i), bitiş zamanı f(i) ve **w(i) ağırlığı**, yani değeri belli. Çakışmayan isteklerden toplam ağırlığı en büyük kümeyi arıyoruz (weighted interval scheduling). Biri biterken öteki başlıyorsa çakışmazlar.

| İstek | Saat | Değer |
|---|---|---|
| A | 09–11 | 4 |
| B | 11–13 | 8 |
| C | 12–15 | 11 |
| D | 13–15 | 5 |
| E | 13–17 | 10 |

Açgözlü makalesinde ağırlıksız problem için **ispatladığımız** kural "en erken biteni seç"ti. Burada A, B, D seçilir ve toplam **17** eder. En büyük değerliden başlayan kural C'yi alır, sonra yalnızca A sığar: **15**. Saat başına en çok değer veren kural önce B'yi (saatte 4) alır, sonra C'yi eler; ama D ile E aynı orana (saatte 2,5) sahiptir ve sonuç eşitliğin nasıl bozulduğuna kalır: D seçilirse A, B, D ile **17**, E seçilirse şans eseri **22**. En kısa süreni seçen kural A, B, D'yi verir: **17**. Optimal ise **22**'dir ve A + B + E'dir; bütün altkümeleri deneyince başka 22 çıkmıyor.

Açgözlü neden çöktü? Çünkü **açgözlü seçim özelliği** kayboldu: en erken biten isteği içeren bir optimal çözümün var olduğu artık garanti değil. Bu örnekte ilk seçim A optimal çözümün içindedir; kural, A ile B'den sonra kalan alt problemde kırılır: orada en erken biten D'dir, ama o alt problemin optimali E'dir (10 > 5). Buna karşılık **optimal altyapı (optimal substructure)** duruyor: en iyi çözümün içindeki parça, kendi alt probleminin de en iyisidir. Açgözlünün iki koşulundan dinamik programlama yalnızca bunu ister, çünkü seçimini alt problemlerin cevabını gördükten sonra yapar.

Şimdi alt problemi arayalım. Soru az cevaplı olsun: *listedeki son istek çözümde var mı?* Yoksa geriye ondan öncekiler kalır. Varsa geriye, ondan öncekilerin onunla çakışmayanları kalır. Bunları her seferinde "listenin ilk şu kadarı" diye anlatabilirsek tek parametre yeter. Rastgele bir sırada anlatamayız. İstekleri A, C, B, D, E diye diz. E'yi alınca, en geç E başlarken biten son istek üçüncü sıradaki B'dir; "geriye ilk üç istek kaldı" dersen onların en iyisi A + C = 15 olur ve toplam 10 + 15 = 25 çıkar. Oysa ilk üçün içindeki C, 15'te biter ve 13'te başlayan E ile çakışır. Tablo hata vermez, yalnız olanaksız bir program önerir.

İstekleri **bitiş zamanına göre** sıralamak bunu düzeltir. **p(j)**, bu sırada j'den önce gelen ve en geç j başlarken biten (f(i) ≤ s(j)) isteklerin sonuncusu olsun; böyle bir istek yoksa 0 yazalım.

- p(j)'ye kadar olan her istek p(j)'den geç bitmez, dolayısıyla en geç j başlarken biter ve j ile bağdaşır.
- p(j) ile j arasındaki her istek j başladıktan sonra, ama en geç j ile birlikte biter; yani hepsi j ile çakışır.

Demek ki j'yi alınca geriye tam olarak ilk p(j) istek kalır. Alt problem tanımı da buradan çıkar: **OPT(j) = ilk j istek arasından seçilebilecek en büyük toplam ağırlık.** n istek için, boş liste dahil, n + 1 alt problem vardır. Bağıntı, *j'inci istek çözümde var mı?* sorusunun iki cevabını dener:

- Varsa: w(j) kazanılır ve j ile çakışan bütün istekler elenir, geriye OPT(p(j)) kalır.
- Yoksa: geriye OPT(j − 1) kalır.

Birinci maddede neden ilk p(j) isteğin *en iyisi* yetiyor? Kalan kısım en iyisi olmasaydı onu kesip yerine en iyisini koyardık. İlk p(j) isteğin hepsi j ile bağdaştığı için küme geçerli kalır, toplam artardı; o zaman baştaki küme optimal olamazdı. E alındığında geriye A ile B kalır ve en iyileri 12'dir; 12'den az eden bir seçim toplamı 22'nin altına düşürür. Bu kes-yapıştır (cut-and-paste) argümanı, optimal altyapının bu problemdeki ispatıdır.

Yani **OPT(j) = max{ w(j) + OPT(p(j)), OPT(j − 1) }**, taban durum OPT(0) = 0. Topolojik sıra artan j'dir, çünkü hem p(j) hem j − 1 kesin olarak j'den küçüktür. Özgün problem OPT(n)'dir.

Tabloyu elle dolduralım. p değerleri sırasıyla p(A) = 0, p(B) = A, p(C) = A, p(D) = B, p(E) = B'dir; örneğin C 12'de başlar, A 11'de bittiği için bağdaşır, B 13'te bittiği için bağdaşmaz.

- OPT(A) = max(4 + 0, 0) = **4**
- OPT(B) = max(8 + OPT(A) = 12, 4) = **12**
- OPT(C) = max(11 + OPT(A) = 15, 12) = **15**
- OPT(D) = max(5 + OPT(B) = 17, 15) = **17**
- OPT(E) = max(10 + OPT(B) = 22, 17) = **22**

Sonuç 22'dir. Hangi isteklerin seçildiğini sondan geriye, Şekil 2'deki kalın okları tersinden izleyerek okursun. E satırında "al" kazandı: E'yi yaz, p(E) = B satırına atla. Orada da "al" kazandı: B'yi yaz, p(B) = A satırına atla. A'yı yaz, 0'a gel. Çözüm kümesi {A, B, E}'dir; C ve D satırlarına hiç uğramadın. C satırında "al"ın kazanması, C'nin ilk üç isteğin en iyisinde olduğunu söyler, son çözümde olduğunu söylemez.

Bu örnekte "alma" hiç kazanmadı. D'nin değeri 5 yerine 2 olsaydı kazanırdı: D satırında al 2 + 12 = 14, alma 15 eder, sütun 4, 12, 15, 15, 22 olur. Yürüyüş yine E, B, A'dır. Dikkat: D ile E'nin **aynı** p değeri var (ikisi de B'den sonra başlıyor) ama E daha ağır; açgözlünün göremediği şey buydu.

![Üstte 9'dan 17'ye saat ekseninde beş istek: A · 4, B · 8, C · 11, D · 5, E · 10; vurgulu A, B, E optimaldir, A + B + E = 22. Altında en erken biteni seç: A + B + D = 17, en değerliyi seç: A + C = 15. Altta OPT(j) = max{ w(j) + OPT(p(j)), OPT(j−1) } bağıntılı tablo: 0. satır boş liste, OPT 0; A'dan E'ye p(j) 0, A, A, B, B ve OPT 4, 12, 15, 17, 22. Oklar p(j) satırının cevabını j satırına taşır; 0'dan A'ya, A'dan B'ye, B'den E'ye giden kalın oklar çözümün yoludur, C ve D'ye ince oklar gider. "Alma" değeri hep bir üst satırın OPT'udur](assets/agirlikli-aralik-dp-tablosu.svg "Şekil 2 — Ağırlıklı aralık çizelgeleme: her satır tek bir sorunun iki cevabını karşılaştırıyor")

Aynı bağıntı saklamadan çalıştırılsa kaç çağrı yapılırdı? Her istek için 1 çağrı ile baktığı iki alt problemin çağrılarını topla: OPT(0)'dan OPT(E)'ye 1, 3, 7, 11, 19, 27. Cevap yine 22 çıkar, ama 6 alt problem için 27 çağrı harcanır. Örtüşme elle de görünür: "E'yi al" da, "E'yi alma, D'yi al" da ilk iki isteğe iner.

Maliyet: n alt problem, alt problem başına sabit iş; ama p(j) değerlerini de hesaplamak gerekiyor. Naif olarak her j için geriye bakmak Θ(n²) verir; bitiş zamanları zaten sıralı olduğu için her p(j) ikili aramayla bulunabilir ve toplam **O(n log n)**'e iner. Sıralama da zaten O(n log n)'dir.

## İki klasik: LCS ve 0/1 sırt çantası

**En uzun ortak alt dizi (longest common subsequence, LCS).** İki dizgi verilir; ikisinin de alt dizisi olan (bitişik olmak zorunda değil) en uzun diziyi arıyoruz. Karakterleri 0'dan sayalım. Alt problem: x(i, j) = A'nın i'inci karakterinden itibaren gelen son ek ile B'nin j'inci karakterinden itibaren gelen son ekin en uzun ortak alt dizisinin uzunluğu. Sorulacak soru: *ilk karakterler eşleşiyor mu?*

- Eşleşiyorsa, o çifti kullanan bir en uzun ortak alt dizi vardır: x(i, j) = x(i+1, j+1) + 1.
- Eşleşmiyorsa ikisi birden içeride olamaz; hangisinin dışarıda kaldığını kaba kuvvetle dene: x(i, j) = max{ x(i+1, j), x(i, j+1) }.

Birinci madde bir açgözlü seçim iddiasıdır ve değişim argümanıyla gösterilir. İki ilk karakteri birbirine bağlamayan bir en uzun ortak alt dizi al. İkisi de boştaysa bu çifti eklemek diziyi uzatırdı, ki en uzunu almıştık. Biri başka bir karaktere bağlıysa bağını öteki dizginin ilk karakterine kaydır: uzunluk değişmez, sıra bozulmaz. İkisi birden başka karakterlere bağlı olamaz, çünkü o bağlar kesişir ve sıra bozulurdu. İkinci maddede de bu yüzden ikisinden en az biri dışarıda kalır. Böylece eşleşmede tek seçenek yeter; eşleşme yoksa iki seçeneğin de sonucunu hesaplamak gerekir.

Dizgilerden biri bittiğinde değer 0'dır, cevap x(0, 0)'dadır ve topolojik sıra azalan i + j'dir. Aralık probleminde baştan sona, burada sondan başa dolduruyoruz; yön serbesttir, bağıntının baktığı hücreler önce dolsun yeter. Taban hücreleriyle (|A| + 1)·(|B| + 1) alt problem ve sabit iş, **Θ(|A|·|B|)** eder. Ders notlarının örneğini kendi kodumla doğruladım: `hieroglyphology` ile `michaelangelo` dizgilerinin en uzun ortak alt dizisi **5** uzunluğundadır ve `hello`, `heglo`, `iello`, `ieglo` dördü de geçerli çözümdür. Tablo 16 × 14 = 224 hücredir. Optimal çözüm tek değildir; DP onlardan birini bulur.

**0/1 sırt çantası (0/1 knapsack).** Eşyalar bölünmez; her biri ya bütünüyle alınır ya bırakılır. Kapasitesi 50 olan çantaya, (ağırlık, değer) değerleri (10, 60), (20, 100) ve (30, 120) olan üç eşyadan seçim yapıyoruz. Değer/ağırlık oranı sırasıyla dolduran açgözlü kural ilk ikisini alıp 160'ta kalır; en iyisi son ikisiyle 220'dir. Eşyalar 0, 1, 2 diye numaralı, w(i) ağırlık, v(i) değer olsun. Alt problem: x(i, c) = i'inci eşyadan itibaren kalanlarla ve c kapasiteyle elde edilebilecek en büyük değer. Soru: *i'inci eşyayı alıyor muyum?*

x(i, c) = max{ x(i+1, c), v(i) + x(i+1, c − w(i)) }; ikinci seçenek yalnızca c ≥ w(i) ise vardır. Taban durum x(n, c) = 0'dır: burada n = 3, eşya kalmadığını söyler. Topolojik sıra azalan i, cevap x(0, 50)'dir. Alt problem sayısı (n + 1)(C + 1) = 4 × 51 = 204, alt problem başına sabit iş. Tabloyu doldurunca 220 çıkar ve geri yürüyüş 1 ile 2 numaralı eşyaları verir. Eşyaları 1'den sayıp tabanı yine x(3, c) = 0 yazarsan tablo üçüncü eşyayı hiç görmez ve 160 verir; bir kayma hata üretmez, yanlış sayı üretir.

**O(nC) polinom zaman mıdır?** Girdi 2n + 1 sayıdan oluşur (n ağırlık, n değer ve C); C sayısı girdide **bir sayı** olarak durur ve yaklaşık log₂ C bitle yazılır. Kapasiteyi 50'den 500'e çıkarmak girdiyi bir basamak uzatır, tabloyu 204 hücreden 2.004 hücreye büyütür. C = 2⁶⁴ ise tablo yaklaşık 2⁶⁴ sütunludur. Yani O(nC), girdi **boyutunda** değil, girdi **değerlerinde** polinomdur; bunun adı **sözde polinom (pseudopolynomial)** zamandır.

Olası her değer için bir sayaç ayıran sayma sıralaması da böyledir. Fibonacci tablosu da: girdisi yaklaşık log₂ n bitlik tek bir sayıdır, işi ise n toplama. Radix sıralaması bu gruba girmez, çünkü sayının değeri kadar değil, basamak sayısı kadar geçiş yapar: 2⁶⁴'e kadar 1.000 sayıyı 1.000 tabanında 7 geçişte sıralar, sayma sıralaması aynı girdide 2⁶⁴ sayaç isterdi. Sırt çantası için böyle bir kaçış bilinmiyor. Gerçek polinom zamanda çözülüp çözülemeyeceği Aralık 2026 itibarıyla açık bir sorudur.

## Mülakatta nasıl görünür

Bir problemi dinamik programlamayla çözdüğünü söylediğinde iki ayrı şeyi gerekçelendirmen gerekir: bağıntının neden doğru cevap verdiğini ve saklamanın neden kazandırdığını. Birincisini optimal altyapı sağlar; aralık problemindeki kes-yapıştırla gösterirsin. (Fibonacci'de "en iyi" diye bir şey yoktur; değerin küçük alt problemlerden hesaplanabilmesi yeter.) İkincisini örtüşme sağlar; farklı alt problem sayısını çağrı sayısıyla karşılaştırırsın. Örtüşme yoksa tablo doğru çalışır ama bir şey kazandırmaz. Optimal altyapı yoksa tablo yanlış cevap verir.

Beş tipik hata var. **Alt problemi parametresiz tanımlamak**: "alt problem, dizinin geri kalanı" bir tanım değildir; hangi parametrenin hangi aralıkta değiştiğini söylemek gerekir. **Topolojik sırayı savunmamak**: sıra bir DAG sırası değilse tablolama boş hücre okur. **Alt problem sayısını yanlış saymak**: iki parametreli bir alt problem uzayında maliyet çarpımdır, toplam değil. **Bellekleme denetimini unutmak**: hafızaya yazıp okumayı unutan kod hâlâ üsteldir ve cevabı yine doğru verdiği için bu hata sessiz kalır. **Sözde polinomu polinom sanmak**: O(nC) girdi boyutunda polinom değildir.

"Bunu açgözlüyle çözemez miydin?" sorusu karşı örnek ister ve yukarıdaki tablo onu verir: en erken biten kural 17'de kalır. E'nin değerini 10'dan 5'e indir; aynı kural bu kez en iyi toplamı, 17'yi bulur. Kuralın bir girdide tutması doğruluğunu göstermez, tutmadığı tek girdi ise onu çürütür.

İki yöntemi ayıran, seçimin ne zaman yapıldığıdır. **Açgözlü önce seçer, sonra kalanı çözer; DP önce kalanları çözer, sonra seçer.** Açgözlü geri dönmediği için açgözlü seçim özelliğine de ihtiyaç duyar; DP yalnızca optimal altyapıya dayanır ama karşılığında daha çok iş yapar. Bütün ağırlıklar eşitse açgözlü kural sıralamadan sonra tek geçişte biter, DP ayrıca p değerlerini ve tabloyu hesaplar.

Açgözlünün çalışmaması DP'nin çalışacağı anlamına gelmez. Köşeleri sırayla q, r, t, s olan bir kare düşün ve q'dan t'ye, hiçbir köşeden iki kez geçmeyen en uzun yolu ara. Cevap 2 kenardır, örneğin q, r, t. Bu yolun ilk parçası q'dan r'ye 1 kenardır, oysa q'dan r'ye en uzun yol öteki taraftan dolaşır: q, s, t, r, 3 kenar. r'den t'ye en uzun yol da 3 kenardır. En uzun iki parçayı birleştirirsen aynı köşelerden iki kez geçersin, yani "parçaların en iyisini birleştir" bağıntısı burada yanlıştır. Alt probleme "hangi köşeler kullanıldı" bilgisini eklersen bağıntı doğru olur, ama n köşede 2ⁿ'e kadar farklı küme çıkabilir ve tablo da üstel büyür. DP'yi denerken iki şeyi sına: parçanın en iyisi bütünün en iyisine yarıyor mu, farklı alt problem sayısı makul mü?

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 15: Recursive Algorithms. Özyinelemeli çağrıların bağımlılık grafı, bu grafın sonlanan bir algoritmada döngüsüz olması ve desenlerin graf şekline göre ayrılması; belleklemeli ve tablolamalı Fibonacci kodları; O(n + n²/w) düzeltmesi; altı adımlı çerçeve ve "bir soru sor, cevaplarını dene" yöntemi. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/9eb3e9a51a7b5b60b0f67c2277f8b0ee_MIT6_006S20_lec15.pdf)
- Demaine, E. & Leiserson, C. *6.046J Introduction to Algorithms*, Lecture 15 (ders dökümü). "Programlama" sözcüğünün burada çizelgeyle çalışmak anlamına gelmesi; optimal altyapı ile örtüşen alt problemlerin iki ayrı özellik olarak verilmesi. MIT OpenCourseWare, Güz 2005. [Bağlantı](https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-sma-5503-fall-2005/ae6c770414c9808ae610c582918d14c2_V5hZoJ6uK-s.pdf)
- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 18: Pseudopolynomial. Altküme toplamı örneği (tablolama 35 alt problem; notlar erişilebilenleri 14 diye verir ve nasıl saydığını yazmaz, bu yazıdaki 15 kendi sayımımdır); sözde polinom zamanın tanımı ve radix sıralamasının neden bu gruba girmediği; sırt çantası. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/f62798df9d8020e1c92130bd76a26f20_MIT6_006S20_lec18.pdf)
- Kleinberg, J. & Tardos, É. *Algorithm Design*, 6. bölüm için Kevin Wayne'in ders slaytları: Dynamic Programming I. Ağırlıklı aralık çizelgelemenin bitiş zamanına göre sıralı kuruluşu, p(j) ile OPT(j) tanımları ve bağıntı. Princeton Üniversitesi. [Bağlantı](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pdf/06DynamicProgrammingI.pdf)
- Demaine, E., Devadas, S. & Lynch, N. *6.046J Design and Analysis of Algorithms*, Lecture 1: Introduction. Ağırlıklar gelince açgözlü kuralın çalışmaması; aynı problemin başlangıç zamanına göre kurulan başka bir dinamik programı ve sürenin O(n²)'den O(n log n)'e inmesi. MIT OpenCourseWare, Bahar 2015. [Bağlantı](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/ff2a7015ff913fc01f0381d8f5126a9a_MIT6_046JS15_lec01.pdf)
- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 16: Dynamic Programming Subproblems. LCS'in son ekler üzerinde çözümü, eşleşen ilk karakterler için değişim gerekçesi ve `hieroglyphology`/`michaelangelo` örneği. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/28461a74f81101874a13d9679a40584d_MIT6_006S20_lec16.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE300: Analysis of Algorithms*. Dinamik programlama bu dersin çıktılarında geçer. Yazılı sınavın konu listesi Veri Yapıları ve Algoritmalar başlığını verir, alt konuları saymaz (23 Aralık 2026). [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe300/)
