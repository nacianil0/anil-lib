---
article_id: article_325cc537-6231-4bb1-9cc0-8bae9daabe8c
title: "Olasılık ve İstatistik: Sınav İçin Çekirdek"
slug: olasilik-ve-istatistik-mulakat-icin-cekirdek
category: supporting-fundamentals
level: advanced
reading_order: 36
summary: "Bir algoritmaya 'ortalamada hızlı', bir teste 'yüzde 99 doğru' dendiğinde bu iki sayı sana neyi söyler, neyi saklar? Yazı cevabı küçük, elle yapılabilen hesaplarla arar ve tek bir denemenin ortalamaya ne kadar yakın düşeceğini de sorar."
tags:
  - olasilik
  - beklenen-deger
  - bayes
  - chebyshev
  - istatistik
content_hash: sha256:eb76e577437b1bd8ef33820760ab4de3c8dee77a9a08e83a105cd30c3a1972b2
classification_version: 1
classification_batch: 11
revised_at: "2026-12-24"
revision_note: "Hastalık testinde sonucu yaygınlığın yanlış alarm oranına bölümü belirler. Rastgele seçimin sözü eşit öğelerde tutmayabilir, maliyeti de ortalamasının çevresinde yoğunlaşmaz."
---
## Ertelenen koşul

İlk öğeyi eksen seçen hızlı sıralama (quicksort), benim hesabımla 1.000 farklı öğeyi ortalama yaklaşık 11.000 karşılaştırmayla sıralar. Zaten sıralı bir dizide ise her turda yalnız ekseni ayırır ve 499.500 karşılaştırma yapar. Ortalama yanlış değildir, her dizilişin eşit sıklıkta geldiğini varsayar. Sana gelen diziler çoğunlukla sıralıysa o ortalama senin bekleyeceğin süreyi vermez.

"Ortalama durumda hızlı" diyen her cümle böyle bir sıklık varsayar. Girdiler varsayıma uysa bile bir soru açık kalır: tek bir çalıştırma bu ortalamaya ne kadar yakın düşer?

## Olasılık uzayı ve dört adımlı yöntem

Bir olasılık sorusu dört adımda çözülür. Bu sıranın yararı, nereden başlayacağını bilmediğin soruda da ilk satırı yazdırmasıdır.

1. **Örneklem uzayını yaz.** Deneyin her olası bitişine **sonuç (outcome)** denir ve `ω` ile gösterilir. Hepsinin kümesi **örneklem uzayıdır (sample space)**, `S`.
2. **Olayı tanımla.** **Olay (event)**, örneklem uzayının bir alt kümesidir.
3. **Her sonuca bir olasılık ver.** Olasılıklar negatif olamaz ve toplamları 1 etmelidir. Örneklem uzayı ile bu olasılıklar birlikte **olasılık uzayını (probability space)** oluşturur.
4. **Olayın içindeki sonuçların olasılıklarını topla.**

Bütün sonuçlar eşit olasılıklıysa dördüncü adım saymaya iner: `P(A) = |A| / |S|`. İki zarda 36 sonuç var, altısının toplamı 7; olasılık `6/36 = 1/6`. Sayma makalesindeki çarpma kuralı ve kombinasyon burada doğrudan işe yarar.

Sonuçlar eşit olasılıklı değilse asıl iş üçüncü adımdadır. Üç maçlık bir seri düşün (örnek MIT'nin ders kitabından). Takım ilk maçı 1/2 olasılıkla kazanıyor. Sonraki maçları, bir öncekini kazandıysa 2/3, kaybettiyse 1/3 olasılıkla kazanıyor. İki maç alan seriyi alıyor. Kazanılan maça K, kaybedilene M dersen altı sonuç vardır. Maçları kökten yaprağa dallanan bir ağaç gibi çiz; bir sonucun olasılığı, ona giden yoldaki olasılıkların çarpımıdır:

```
KK  : 1/2 · 2/3        = 1/3   (6/18)
KMK : 1/2 · 1/3 · 1/3  = 1/18
KMM : 1/2 · 1/3 · 2/3  = 1/9   (2/18)
MKK : 1/2 · 1/3 · 2/3  = 1/9   (2/18)
MKM : 1/2 · 1/3 · 1/3  = 1/18
MM  : 1/2 · 2/3        = 1/3   (6/18)
```

`KMK` satırını okuyalım: takım ilk maçı 1/2 ile kazanır, kazandıktan sonra ikinciyi 1/3 ile kaybeder, kaybettikten sonra üçüncüyü 1/3 ile kazanır. Altı satırın toplamı 18/18, yani 1; üçüncü adım tutuyor. "Seriyi kazan" olayı `{KK, KMK, MKK}`'dır ve olasılığı 6/18 + 1/18 + 2/18 = **1/2** çıkar. Kurulum iki takıma da aynı davrandığı için beklenen cevap buydu, hesabı bununla sağlayabilirsin.

## Koşullu olasılık ve Bayes

Takımın ilk maçı kazandığını öğrendin. M ile başlayan üç satırı sil, çünkü artık olamazlar. Kalan 6/18, 1/18 ve 2/18'in toplamı 1/2 eder. Toplam yeniden 1 olsun diye her birini 2 ile çarp: 12/18, 2/18, 4/18. Seriyi aldıran `KK` ile `KMK`'nın payı 14/18 = 7/9 ≈ 0,778. Tek bir maçlık bilgi, olasılığı 1/2'den 7/9'a çıkardı.

Koşullamak, örneklem uzayını `B`'ye daraltıp olasılıkları yeniden toplamı 1 edecek biçimde ölçeklemektir. `B` bilindiğinde `A`'nın **koşullu olasılığını (conditional probability)** veren formüldeki bölme bu ölçeklemedir:

```
P(A | B) = P(A ∩ B) / P(B),     P(B) > 0 olmak üzere
```

Burada `(7/18) / (1/2) = 7/9`. `B`'nin içindeki toplam 0 olsaydı onu büyüterek 1'e getiremezdin; `P(B) > 0` bu yüzden istenir.

Tanımı çevirirsen `P(A ∩ B) = P(B) · P(A | B)` olur. Ağaçta yol boyunca çarpmanın nedeni budur: `1/2 · 2/3`, ilk maçı kazanma olasılığı ile ilk maçı kazanmış takımın ikinciyi de kazanma olasılığının çarpımıdır. Dallardaki sayılar zaten koşullu olduğu için maçların birbirinden bağımsız olması gerekmez.

**Bağımsızlık (independence)**, `P(A ∩ B) = P(A) · P(B)` eşitliğidir. `P(B) > 0` ise bu, `P(A | B) = P(A)` demektir; `B`'yi öğrenmek `A`'nın olasılığını değiştirmez. Model kurarken bağımsızlığı varsayarsın: iki sunucunun arızası birbirini etkilemiyor dersin, ikisi aynı elektrik hattındaysa yanılırsın. Olasılıklar yazıldıktan sonra ise onu denetlersin. İki zarda "ilk zar 6" ile "toplam 7" bağımsızdır, `1/36 = 1/6 · 1/6`; ilk zar ne gelirse gelsin 7'yi ikinci zarın tek bir değeri tamamlar. "İlk zar 6" ile "toplam 8" bağımsız değildir. Toplamın 8 olma olasılığı 5/36'dır, ama ilk zarın 6 geldiğini öğrenince 1/6'ya yükselir, çünkü 8'i imkânsız kılan "ilk zar 1" elenmiştir.

Seri örneğinde `P(A | B)` ile `P(B | A)` aynı çıkar, çünkü iki olayın da olasılığı 1/2'dir. İki yönün ayrıldığı bir örnek alalım. Bir hastalık her bin kişiden birinde var. Test, hasta birinde yüzde 99 olasılıkla pozitif çıkıyor (**duyarlılık, sensitivity**), sağlıklı birinde yüzde 99 olasılıkla negatif çıkıyor (**özgüllük, specificity**). Şikâyetin yok, taramada rastgele seçildin ve testin pozitif çıktı. Hasta olma olasılığın nedir?

Yüz bin kişi üzerinden say. Hasta olanlar 100 kişidir ve bunların 99'u pozitif çıkar. Sağlıklı olanlar 99.900 kişidir ve bunların yüzde 1'i, yani **999 kişi** yanlışlıkla pozitif çıkar. Pozitif çıkanların toplamı 1.098, gerçekten hasta olanlar 99:

```
P(hasta | pozitif) = 99 / 1.098 ≈ 0,0902 → yüzde 9,02
```

Şekil 1'de vurgulu iki yaprağa bak: 99 ve 999. Soru, ikisinin toplamı içinde 99'un payını soruyor.

![Üstte bir ağaç, altta bir hesap kutusu var. Kökte yüz bin kişi yazıyor; iki dal hasta 100 ve sağlıklı 99.900 kutularına gidiyor. Hasta kutusundan pozitif 99 ve negatif 1, sağlıklı kutusundan pozitif 999 ve negatif 98.901 yaprakları çıkıyor. İki pozitif yaprak vurgulu, 999'un yanında yanlış pozitif yazıyor. Kutuda üç satır var: pozitif çıkanlar 99 + 999 = 1.098; P(hasta | pozitif) = 99 / 1.098 = %9,02; aynı test yaygınlık %1 olsaydı %50, özgüllük %99,9 olsaydı %49,8 verirdi. En altta: pozitif çıkanların çoğu sağlıklı, 999'a karşı 99; sonucu belirleyen oran, yaygınlık / yanlış alarm oranı = %0,1 / %1 = 1/10](assets/bayes-nadir-hastalik.svg "Şekil 1 — Aynı test, iki farklı soru: hastaya pozitif deme olasılığı %99, pozitif olanın hasta olma olasılığı %9")

Pozitif sonuç boş bir bilgi değildir, olasılığı binde birden yüzde 9'a, yaklaşık 90 kat yükseltti. Yine de pozitiflerin çoğu sağlıklı. Bunu iki sayının oranı belirler. Biri teste bakmadan önceki olasılık, yani hastalığın toplumdaki yaygınlığıdır (**taban oranı, base rate**). Öteki, testin sağlıklı birinde yanlış alarm verme olasılığıdır. Burada binde 1'e karşı yüzde 1 var ve her gerçek pozitife yaklaşık on yanlış alarm düşüyor. Yaygınlık yüzde 1 olsaydı cevap yüzde 50 olurdu; yaygınlık aynı kalıp özgüllük yüzde 99,9'a çıksaydı yüzde 49,8. İki değişiklik de oranı bire getirir. Duyarlılığı yüzde 100 yapmak ise yüzde 9,02'yi ancak 9,10'a taşır, çünkü testin kaçırdığı hasta zaten yüz binde bir kişiydi.

Yüzde 9, rastgele taranan birinin cevabıdır. Belirtilerin olduğu için test yaptırdıysan başlangıç olasılığın binde bir değildir. Yüzde 10 ise yüz binde 9.900 gerçek pozitife 900 yanlış alarm düşer ve aynı sonuç seni yüzde 91,7'ye götürür.

Bu sayımın formülle yazılışına **Bayes kuralı (Bayes' rule)** denir. `P(hasta ∩ pozitif)`'i öteki yönden, `P(pozitif | hasta) · P(hasta)` diye yaz ve koşullu olasılığın tanımına koy:

```
P(hasta | pozitif) = P(pozitif | hasta) · P(hasta) / P(pozitif)
```

Pay `0,99 · 0,001 = 0,00099`'dur. Paydayı **toplam olasılık yasası (law of total probability)** verir: pozitif çıkan ya hastadır ya sağlıklı, iki parçayı toplarsın.

```
P(pozitif) = P(pozitif | hasta) · P(hasta) + P(pozitif | sağlıklı) · P(sağlıklı)
           = 0,99 · 0,001 + 0,01 · 0,999 = 0,01098
```

Yüz binle çarpınca 99 + 999 = 1.098 geri gelir. Önce kişileri sayıp formülü o sayımın kısaltması olarak yazarsan hangi terimin nereye gittiğini karıştırmazsın.

## Rastgele değişken ve beklenen değer

**Rastgele değişken (random variable)**, adının aksine ne rastgeledir ne değişkendir: örneklem uzayından sayılara giden bir **fonksiyondur**. Bir parayı üç kez at. "Tura sayısı", sekiz sonucun her birine bir sayı verir. Bir rastgele değişkenin alabileceği değerlerin ve her birinin olasılığının listesine **dağılımı (distribution)** denir. Burada 0, 1, 2 ve 3 değerleri 1/8, 3/8, 3/8 ve 1/8 olasılıkla gelir.

**Beklenen değer (expected value)**, değerlerin olasılıklarıyla ağırlıklandırılmış ortalamasıdır:

```
E[R] = Σ R(ω) · P(ω)   (bütün sonuçlar üzerinden)
     = Σ x · P(R = x)  (bütün değerler üzerinden)
```

İki satır aynı toplamdır; ikincisi, aynı değeri veren sonuçları bir araya getirir. Üç atışta sekiz sonucu tek tek toplarsan 12/8, değerler üzerinden gidersen `0 · 1/8 + 1 · 3/8 + 2 · 3/8 + 3 · 1/8`, ikisi de 1,5. Hiçbir denemede 1,5 tura gelmez. Beklenti, deneyi çok yinelediğinde ortalamanın yaklaşacağı sayıdır.

Dağılım değişirse beklenti de değişir. 100 öğelik bir listede baştan sona ara. Aradığın öğe her konumda eşit olasılıkla duruyorsa bakacağın öğe sayısının beklentisi 50,5'tir. Şimdi aramaların yüzde 90'ı ilk on öğeye gelsin; ilk onun içinde de kalan doksanın içinde de her öğe eşit sıklıkta aransın. İlk onda ortalama 5,5, kalanda 55,5 öğeye bakılır ve beklenti `0,9 · 5,5 + 0,1 · 55,5 = 10,5`'e iner. Kod da liste de aynıdır.

Bir olay gerçekleştiğinde 1, gerçekleşmediğinde 0 değerini alan değişkene **gösterge rastgele değişkeni (indicator random variable)** denir. Beklentisi olayın olasılığıdır: `E[I_A] = 1 · P(A) + 0 · (1 − P(A)) = P(A)`. Zor bir sayıyı böyle göstergelere bölebilirsin, çünkü beklentiler toplanır:

```
E[R₁ + R₂] = Σ (R₁(ω) + R₂(ω)) · P(ω)
           = Σ R₁(ω) · P(ω) + Σ R₂(ω) · P(ω)
           = E[R₁] + E[R₂]
```

Yaptığın, parantezi açıp toplamı ikiye ayırmaktan ibaret. Hiçbir satırda iki değişkenin birbirini nasıl etkilediğini sormadın; **bu eşitlik bağımsızlık gerektirmez.** Adı **beklentinin doğrusallığıdır (linearity of expectation)**. Çarpımda aynısı olmaz. Tek bir atışta tura göstergesi ile yazı göstergesinin çarpımı hep 0'dır, beklentilerinin çarpımı ise `1/2 · 1/2 = 1/4`.

Doğrusallığın ne kazandırdığını şapka problemi gösterir. Bir davette `n` kişi şapkasını vestiyere bırakıyor, çıkışta şapkalar karışıyor ve herkese rastgele bir şapka veriliyor. Ortalama kaç kişi kendi şapkasını alır? Dağılımı yazmak zordur, çünkü olaylar birbirine bağlıdır: `n − 1` kişi kendi şapkasını aldıysa sonuncusu da kesinlikle kendininkini alır. Göstergelerle bu zorluğa hiç girmezsin. `i`'inci kişiye `n` şapkadan her biri eşit olasılıkla düşer, yani kendi şapkasını alma göstergesinin beklentisi `1/n`'dir. `n` tanesini topla: `n` ne olursa olsun sonuç **tam olarak 1**.

## Üç eski borç

**Hash zinciri.** Hash makalesinde beklenen zincir uzunluğunu, anahtarların olasılıklarını toplayarak bulmuştuk. Toplamanın neden geçerli olduğu şimdi belli. `m` hücreli (kovalı) bir tabloda bir `j` hücresini sabitle ve `i`'inci anahtar o hücreye düşerse 1 olan `I_i` göstergesini tanımla. Her anahtar her hücreye `1/m` olasılıkla düşüyorsa `E[I_i] = 1/m`'dir ve hücrenin zinciri `L_j = I_1 + … + I_n` olduğu için `E[L_j] = n/m`, yani yük faktörü `α` çıkar. Anahtarların birbirinden bağımsız olması gerekmedi.

Aramanın kısa sürmesi için ise bu yetmez. Bütün anahtarları birlikte rastgele bir hücreye atan bir fonksiyon düşün. Her anahtar her hücreye `1/m` olasılıkla düşer, her hücrenin beklenen uzunluğu yine `n/m`'dir, ama kayıtlı bir anahtarı ararken hep `n` öğelik zincirle karşılaşırsın. Arama herhangi bir hücreye değil, aradığın anahtarın hücresine gider; orada bulacağın kalabalığı, iki farklı anahtarın aynı hücreye düşme olasılığı belirler. Bu olasılık en çok `1/m` ise kayıtlı bir anahtarın zinciri ortalama en çok `1 + (n − 1)/m` öğe tutar. Düzgün ve bağımsız dağılım bu koşulu sağlar. Fonksiyonu bilip anahtarları ona göre seçen biri koşulu bozar.

**Doğum günü.** 367 kişide en az iki kişinin aynı gün doğmuş olması kesindir, çünkü 29 Şubat'la birlikte 366 gün var. Bunun yarı yarıya olması için kaç kişi yeter? Çoğu kişinin tahmininden azı, çünkü çakışmayı kişiler değil **çiftler** üretir. İki varsayım yapalım: 29 Şubat'ı dışarıda bırakınca kalan `d` = 365 gün eşit olasılıklı, kimsenin doğum günü de ötekini etkilemiyor. (Gerçekte yılın bazı dönemlerinde daha çok doğum olur; bu, çakışmayı kolaylaştırır.) `n` kişide `n(n − 1)/2` çift vardır ve her çift `1/d` olasılıkla aynı gün doğmuştur. Göstergeleri toplarsan beklenen çakışan çift sayısı `n(n − 1)/(2d)` olur. 23 kişi yılın küçük bir kesridir, ama 253 çift eder ve 253/365 ≈ 0,69 bulursun. Çiftler ikişerli bağımsızdır (pairwise independent), yani bir çiftin aynı gün doğduğunu öğrenmek başka bir çiftin olasılığını değiştirmez. Hepsi birlikte bağımsız değildir: 1 ile 2 ve 1 ile 3 aynı gündeyse 2 ile 3 de aynı gündedir. Doğrusallık bunu sormaz.

0,69 bir olasılık değil, ortalama çift sayısıdır. Bazı gruplarda iki üç çift birden çakışır ve hepsi sayılır; "en az bir çakışma" olasılığı bu yüzden daha küçüktür. Onu tümleyenden hesaplarsın: birinci kişi serbesttir, ikincinin önünde 364 boş gün, üçüncünün önünde 363 boş gün kalır. Hepsinin farklı günde doğma olasılığı `365/365 · 364/365 · … · 343/365 ≈ 0,4927`, çakışma olasılığı **0,5073**. 22 kişide 0,4757 olduğu için yarıyı geçen en küçük sayı 23'tür.

İki hesap birbirine bağlıdır. Çarpanlar `1 − 1/d`, `1 − 2/d` diye gider. `e^(−x)` eğrisi, sıfırdaki teğeti olan `1 − x` doğrusunun altına hiç inmez ve `x` küçükken ona çok yakındır. Her çarpanı bununla değiştirirsen üsler toplanır: `1/d + 2/d + … + (n − 1)/d = n(n − 1)/(2d)`. Demek ki hiç çakışma olmaması olasılığı en çok `e^(−n(n − 1)/(2d))`'dir ve üsteki sayı, beklenen çakışan çift sayısının kendisidir. Bu sayı 1'e vardığında, yani yaklaşık `√(2d)` kişide, çakışma olasılığı kabaca `1 − 1/e ≈ 0,632` olur. 365 gün için `√730 ≈ 27` kişi eder, gerçek değer 0,627'dir. Aynı hesap bir milyon hücreli hash tablosunda yaklaşık 1.414 anahtar verir; tablonun binde biri dolmuşken çakışma beklemen gerekir.

**Rastgeleleştirilmiş seçim.** `n` öğenin içinden sırası verilen birini, örneğin medyanı, bütün diziyi sıralamadan bulmak istiyorsun. Rastgele bir eksen seç, ötekileri eksenden küçükler ve büyükler diye ayır, aradığın hangi yandaysa yalnız orada sürdür. Böl ve yönet makalesinde rastgele eksenin ortalamada iyi olduğunu söylemiştik; nedeni birkaç satır tutar.

Öğeler birbirinden farklı olsun. İki yanda da `3n/4`'ten az öğe bırakan eksene **iyi** diyelim. 8 öğede sıralamadaki 3., 4., 5. ve 6. öğe iyidir. Her `n` için sıraların en az yarısı böyledir, yani rastgele çekilen eksende `P(iyi) ≥ 1/2`. Önce kötü ekseni atıp yeniden çeken sürümü çözelim. İyi eksen gelene kadar ortalama kaç deneme gerekir? İlk denemeyi her durumda yaparsın; `1 − p` olasılıkla tutmaz ve yeniden baştasındır. `E = 1 + (1 − p)E`, buradan `E = 1/p ≤ 2`. Bir deneme en çok `c·n` iş yaptığına göre

```
E[T(n)] ≤ E[T(3n/4)] + 2cn ≤ 2cn · (1 + 3/4 + (3/4)² + …) = 2cn · 4 = 8cn
```

İlk ayırma `n` öğenin hepsine baktığı için maliyet `n`'den az da olamaz; beklenen süre **Θ(n)**'dir. Sıralamadaki logaritma çarpanı burada yoktur, çünkü her turda yalnızca **bir** parçaya inersin ve işler hızla küçülür.

Kötü ekseni atmayan düz sürüm de aynı sınıra uyar. Kötü eksenle ayırmak parçayı büyütmez; parça `3n/4`'ün altına inene kadar her turda iyi eksen gelme olasılığı en az 1/2 olduğundan yine ortalama en çok iki tur geçer. Düz sürümü 100'den 1.000.000'a kadar öğeyle çalıştırdım. Rastgele bir sıra ararken incelenen öğe sayısı ortalama 2,8n ile 3,0n, medyan ararken 3,1n ile 3,4n arasında kaldı. 8cn gevşek bir sınır, büyüme sınıfı doğru.

Bu beklenti girdinin dağılımı hakkında **hiçbir şey** varsaymaz. Rastgelelik algoritmanın kendi yazı turasındadır; diziyi sana düşman biri seçse bile atacağın yazı turayı göremez. Ortalama durum çözümlemesinden farkı budur, onda rastgele olan girdidir. Söz, öğeler farklıysa ya da ayırma eksene eşit olanları ayrı bir parçada topluyorsa geçerlidir. 2.000 eşit öğede en küçüğü ararken eşitlerin hepsini eksenin soluna yığarsan hangi ekseni çekersen çek her turda yalnız bir öğe eksilir ve 1.999.000 karşılaştırma yaparsın.

## Beklenti yetmez: ortalamadan sapma

Bir parayı 100 kez at ve turaları say: ortalama 50. Şimdi parayı bir kez at ve sonucunu 100 kez say. Ortalama yine 50. Oysa ilk deneyde sonuç yüzde 99,8 olasılıkla 35 ile 65 arasındadır, ikincide elindeki sayı hep 0 ya da 100. Beklenti bu iki deneyi ayırt edemez. Ortalamadan ne sıklıkla ne kadar saparsın sorusu başka bir bilgi ister.

En az şey isteyen araç **Markov eşitsizliğidir (Markov's inequality)**. Negatif olmayan bir `R` ve her `a > 0` için

```
P(R ≥ a) ≤ E[R] / a
```

Yalnızca beklentiyi bilmek yeter. `R ≥ a` olan sonuçların toplam olasılığı `P(R ≥ a)`'dır ve her birinde değer en az `a` olduğu için bu sonuçlar beklentiye en az `a · P(R ≥ a)` katkı verir. `R` negatif olmadığı için geri kalan sonuçlar bu katkıyı azaltamaz, yani `a · P(R ≥ a) ≤ E[R]`. Doğum gününe dönersen, çakışan çift sayısı için `a = 1` al: 23 kişide en az bir çakışma olasılığı 0,69'u geçemez. Gerçek değer 0,51'di.

Daha iyisi için ikinci bir sayı gerekir. **Varyans (variance)**, `Var[R] = E[(R − E[R])²]`, değişkenin kendi ortalamasından uzaklığının karesinin ortalamasıdır. Karekökü olan **standart sapma (standard deviation)**, `σ`, değişkenle aynı birimdedir. İki para deneyini bu sayı ayırır. Tek bir atış, yani 1 ya da 0 veren tek bir evet/hayır denemesi, ortalaması olan 1/2'den hep 1/2 uzaktadır; varyansı 1/4. Tek atışı 100 kez sayarsan sonuç 50'den hep 50 uzaktadır: varyans 2.500, `σ = 50`. Ayrı ayrı 100 atışta ise varyanslar toplanır: `100 · 1/4 = 25`, `σ = 5`.

Varyanslar her zaman toplanmaz. Kareyi açınca fazladan bir terim çıkar:

```
Var[X + Y] = Var[X] + Var[Y] + 2 · (E[XY] − E[X] · E[Y])
```

`X` ile `Y` bağımsızsa çarpımın beklentisi beklentilerin çarpımıdır ve son terim 0 olur. Bağlı değişkenlerde genellikle kalır; tek atışı yüz kez saymanın varyansını 25'ten 2.500'e çıkaran odur.

Varyansı bilirsen her `a > 0` için **Chebyshev eşitsizliği (Chebyshev's inequality)** çalışır:

```
P(|R − E[R]| ≥ a) ≤ Var[R] / a²
```

Bu, negatif olmayan `(R − E[R])²` değişkenine uygulanmış Markov'dur. `|R − E[R]| ≥ a` olayı `(R − E[R])² ≥ a²` olayıyla aynıdır ve Markov bu olay için `E[(R − E[R])²] / a² = Var[R] / a²` sınırını verir.

100 ayrı atışta 75 ya da daha çok tura gelme olasılığını üç yoldan hesapla. Markov `50/75` = **0,667** der, yani neredeyse hiçbir şey söylemez. `X ≥ 75` olayı `|X − 50| ≥ 25` olayının içinde kaldığı için Chebyshev `25/25²` = **0,04** verir, yaklaşık on yedi kat daha iyi. Gerçek değer için sayarsın: tam `k` tura içeren `C(100, k)` ayrı dizi vardır ve her birinin olasılığı `1/2¹⁰⁰`'dür. 75'ten 100'e kadar toplayınca **2,8 × 10⁻⁷** çıkar, yaklaşık üç buçuk milyonda bir. Şekil 2'de her aralık yüz kat; Chebyshev ile gerçek değer arasındaki boşluk yaklaşık yüz kırk bin kattır.

![Logaritmik olasılık ekseninde üç işaret. Üstte 100 adil para atışında tura sayısı X; beklentisi 50, σ = 5; sorulan P(X ≥ 75). Eksen soldan sağa 1, 10⁻², 10⁻⁴, 10⁻⁶ ve 10⁻⁸ diye etiketli; sağa doğru olasılık küçülür, her aralık yüz kat. Markov ≤ 0,667 en solda, Chebyshev ≤ 0,04 biraz sağında, başka renkteki gerçek 2,8 × 10⁻⁷ ise 10⁻⁶ ile 10⁻⁸ arasında. Alttaki kutu: Markov yalnızca X ≥ 0 olduğunu ve beklentiyi varsayar; Chebyshev ayrıca varyansı bilir; gerçek değer dağılımın tamamını bilir (binom). Son satır: ne kadar çok varsayarsan sınır o kadar sıkı olur; varsayımın yanlışsa sınır da yanlıştır](assets/markov-chebyshev.svg "Şekil 2 — Aynı olasılık, üç cevap: sınırın sıkılığı varsayımın fiyatıdır")

Chebyshev gevşektir, çünkü beklentisi 50 ve varyansı 25 olan her değişken için geçerli olmak zorundadır. Zamanın yüzde 96'sında 50, kalanında eşit olasılıkla 25 ya da 75 veren bir değişken de bunlardan biridir ve 50'den en az 25 uzağa düşme olasılığı tam 0,04'tür. 100 atış uçlara çok daha az olasılık bırakır, ama bunu görmek için varyanstan fazlasını, atışların bağımsız olduğunu kullandın. Varsayımın yanlışsa sonuç da yanlıştır: tek atışı 100 kez saydıysan binom hesabı 2,8 × 10⁻⁷ derken gerçek olasılık 1/2'dir.

Çok sayıda, birbirinden bağımsız ve tek başına küçük katkının toplamı ortalamasının çevresinde **yoğunlaşır (concentration)**. 100 atışta standart sapma 5, ortalamanın yüzde 10'u; 10.000 atışta 50, yüzde 1'i. Her beklenen maliyet böyle davranmaz. Rastgele seçimde maliyetin çoğu ilk birkaç turdan gelir, bu yüzden dizi büyüyünce oran küçülmez: rastgele bir sıra aradığım denemelerde 1.000 öğede de 1.000.000 öğede de çalıştırmaların yaklaşık yüzde 8'i ortalamanın bir buçuk katını aştı. Beklenen süresi doğrusal olan bir algoritma, ara sıra belirgin biçimde yavaş kalabilir.

Rastgeleliğin süreye mi cevaba mı dokunduğu da ayrı bir sorudur. Las Vegas algoritmasında rastgele olan süredir, cevap hep doğrudur. Monte Carlo algoritmasında süre sınırlıdır, rastgele olan **cevaptır**. Bağımsız koşuları yineleyince yanılma olasılığı hızla küçülür, yeter ki her koşu yalnız tek yönde yanılabilsin ya da yarıdan az yanılsın ve çoğunluğa bakılsın. Her cevabında yarı yarıya yanılan bir yöntemi yüz kez çalıştırmak bir şey kazandırmaz.

## Dağılımların adını bilmek

Bir dağılımın adını koyabilirsen olasılık formülünü, beklentisini ve varyansını yeniden türetmezsin. Adı seçtiren, neyi saydığındır.

| Dağılım | Ne sayar | Olasılığı | Beklenti | Varyans |
|---|---|---|---|---|
| **Bernoulli(p)** | tek bir evet/hayır denemesi | 1 için `p` | `p` | `p(1 − p)` |
| **Binom(n, p)** (binomial) | `n` bağımsız denemede başarı | `C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ` | `np` | `np(1 − p)` |
| **Geometrik(p)** (geometric) | ilk başarıya kadar deneme | `(1 − p)ᵏ⁻¹ · p` | `1/p` | `(1 − p)/p²` |
| **Düzgün** (uniform), 1…n | eşit olasılıklı `n` değer | `1/n` | `(n + 1)/2` | `(n² − 1)/12` |
| **Poisson(λ)** | sabit bir aralıktaki olay | `e^(−λ) · λᵏ / k!` | `λ` | `λ` |
| **Üstel(λ)** (exponential) | sonraki olaya kadar süre | `P(T > t) = e^(−λt)` | `1/λ` | `1/λ²` |
| **Normal(μ, σ²)** (Gaussian) | çok sayıda küçük katkının toplamı | eğrinin altındaki alan | `μ` | `σ²` |

Liste aramasındaki 50,5 düzgün dağılımın, seçimdeki `1/p` geometrik dağılımın beklentisidir.

Üstel ve normal ötekilerden ayrılır. Süre ya da boy gibi bir ölçüm bir aralıktaki her değeri alabilir ve tek bir değerin olasılığı 0'dır. Olasılığı bu yüzden aralıklara verirsin: bir **yoğunluk (density)** eğrisi çizer, aralığın üstünde kalan alana bakarsın. Toplamların yerini integral alır; beklentinin ve varyansın kuralları aynı kalır.

Tabloyu bir soruda kullan. Bir hizmete dakikada ortalama 3 istek geliyor; hız sabit, istekler birbirinden bağımsız. Bir dakika boyunca hiç istek gelmeme olasılığı nedir? Sayılan, sabit bir aralıktaki olaylar: Poisson(3), `k = 0`, olasılık `e⁻³ ≈ 0,05`. Aynı soruyu "sonraki istek bir dakikadan geç gelir" diye sorarsan ölçülen bir bekleme süresidir ve üstel dağılım da `P(T > 1) = e⁻³` verir.

Normal dağılımın sık görülmesinin bir nedeni **merkezî limit teoremidir (central limit theorem)**. Aynı dağılımdan gelen, bağımsız ve varyansı sonlu katkıları toplar, toplamdan ortalamasını çıkarıp standart sapmasına bölersen, katkı sayısı arttıkça dağılım normale yaklaşır. Normal dağılımda ortalamanın 1, 2 ve 3 standart sapma yakınına düşme olasılıkları yaklaşık yüzde 68, 95 ve 99,7'dir.

## İstatistik: örnekten sonuca

Olasılık, dağılımı bilip sonucu tahmin etmektir. **İstatistik** ters yöndedir: sonuçları görüp dağılım hakkında konuşmaktır.

**Örneklem (sample)**, ilgilendiğin bütün topluluktan (**popülasyon, population**) çektiğin gözlemlerdir; deneyin bütün sonuçlarını içeren örneklem uzayıyla karıştırma. Örneklemden hesaplanan her sayı, örneğin ortalama, bir **örneklem istatistiğidir (sample statistic)**. Başka bir örneklem başka bir sayı vereceği için kendisi de rastgele değişkendir. Bilinmeyen bir parametre için tek sayı vermeye **nokta kestirimi (point estimation)**, bir aralık ve güven düzeyi vermeye **aralık kestirimi (interval estimation)** denir.

`n` bağımsız gözlemin ortalamasını al. Doğrusallık gereği beklentisi popülasyon ortalaması `μ`'dür. Toplamın varyansı `nσ²`'dir; toplamı `n`'ye bölünce uzaklıklar `n`'de bire, kareleri `n²`'de bire iner ve geriye `σ²/n` kalır. Standart sapma `σ/√n` olduğundan belirsizliği yarıya indirmek dört kat gözlem ister.

Kaç gözlem yeter? Bir "evet" oranını en çok 0,04 yanılmayla ve yüzde 95 güvenle kestirmek istiyorsun. Tek bir evet/hayır cevabının varyansı `p(1 − p)` en çok 1/4'tür, `n` cevabın ortalamasınınki en çok `1/(4n)`. Chebyshev `1/(4n · 0,04²) ≤ 0,05` ister, yani `n ≥ 3.125`. Popülasyonun büyüklüğü hesaba hiç girmedi. Ortalamanın yaklaşık normal dağıldığını da kullanırsan yüzde 95 için 1,96 standart sapma yeter (önceki bölümdeki 2'nin daha kesin hâli). Benim hesabımla `1,96 · √(1/(4n)) ≤ 0,04` eşitsizliğinden yaklaşık 600 gözlem çıkar.

**Güven, olasılık değildir.** "Yüzde 95 güven aralığı (confidence interval)", gerçek parametrenin elindeki aralıkta olma olasılığının yüzde 95 olduğu anlamına gelmez; parametre sabittir, rastgele olan aralıktır. Yüz ekip aynı ölçümü yapsa yaklaşık 95'inin aralığı gerçek oranı içerir. Yüzde 95 yöntemin başarı oranıdır, senin aralığının doğru olanlardan biri olup olmadığını söylemez.

**Hipotez testi (hypothesis testing)** bir varsayımla başlar ve verinin o varsayım altında ne kadar az beklenir olduğuna bakar. Para adil mi? Adil olduğunu varsay (**sıfır hipotezi, null hypothesis**). 100 atışta 75 tura gördüysen, en az bu kadar tura gelme olasılığı üç buçuk milyonda birdir. Bu olasılığa **p-değeri (p-value)** denir. Baştan bir eşik seçersin (**anlamlılık düzeyi, significance level**), çoğu zaman 0,05. p-değeri bunun altındaysa sıfır hipotezini reddedersin; 75 turada olan budur. 60 turada p-değeri yaklaşık 0,028'dir; 40 ya da daha az turayı da aynı ölçüde uç sayarsan 0,057. Tek yöne bakan test reddeder, iki yöne bakan reddetmez; yönü bu yüzden veriyi görmeden seçmek gerekir. p-değeri `P(en az bu kadar uç veri | para adil)`'dir. `P(para adil | veri)` değildir ve ikisini karıştırmak, hastalık testinde yüzde 99 ile yüzde 9'u karıştırmaktır.

## Mülakatta nasıl görünür

Yüksek lisansın yazılı sınavında olasılık ve istatistik, mühendislik matematiği sorularının iki konusundan biridir; doktorada yazılıyı geçen aynı çözümü sözlüde de savunur. İkisinde de dört adım kâğıtta görünmelidir. Bir soruyu öyle yazalım: rastgele sıralanmış `n` farklı sayıda ortalama kaç ters çift vardır? Ters çift, büyüğü önde duran iki sayıdır.

- **Uzay:** `n!` sıralama, hepsi eşit olasılıklı.
- **Olay ve gösterge:** Seçtiğin iki konumdaki sayılar ters duruyorsa 1, değilse 0.
- **Olasılık:** 1/2. O iki sayının yerini değiştirmek, ters duran her sıralamayı düz duran bir sıralamayla eşler; iki tür eşit sayıdadır.
- **Toplam:** `n(n − 1)/2` çift var, doğrusallıkla beklenti `n(n − 1)/4`.
- **Sağlama:** `n = 3` için altı sıralamada 0, 1, 1, 2, 2, 3 ters çift var; ortalama 9/6 = 1,5 ve formül `3 · 2/4 = 1,5`.

Eklemeli sıralama her yer değiştirmede bir ters çift düzelttiği için bu, onun ortalama yer değiştirme sayısıdır. Cevabın yanına varsayımı da yaz: her sıralama eşit olasılıklı. Neredeyse sıralı diziler geliyorsa `n(n − 1)/4` yanlış ortalamadır. Diziyi başta kendin karıştırırsan aynı sayı, hangi dizi gelirse gelsin geçerli bir beklentiye dönüşür.

Bu yazı dersin olasılık omurgasını kurdu. Moment üreten fonksiyonlar (moment generating functions), gama dağılımı, regresyon ve rastgele değişken üretmenin sayısal yönleri dışarıda kaldı; bölümün olasılık ve istatistik dersi bunları da sayıyor.

## Kaynakça

- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (MIT 6.042J, Bahar 2015 baskısı), Bölüm 16: Events and Probability Spaces — dört adımlı yöntem (§16.2); doğum günü ilkesi, günlerin eşit olasılıklı ve kişilerin bağımsız olduğu varsayımı, çakışmama olasılığının `e^(−n(n−1)/(2d))` üst sınırı ve `√(2d)` kişide yaklaşık `1 − 1/e` kuralı (§16.4). MIT OpenCourseWare. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (MIT 6.042J, Bahar 2015 baskısı), Bölüm 17: Conditional Probability ve Bölüm 18: Random Variables — koşullu olasılığın tanımı (§17.2), üç maçlık seri örneği (§17.3), ağaçta çarpmanın gerekçesi ve Bayes kuralı (§17.4), toplam olasılık yasası (§17.5), bağımsızlık (§17.7); dağılım ve binom (§18.3), beklenen değer, gösterge ve ilk başarıya kadar bekleme (§18.4), beklentinin doğrusallığının ispatı ve şapka problemi (§18.5). MIT OpenCourseWare. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Demaine, E., Devadas, S. & Lynch, N. *Design and Analysis of Algorithms* (MIT 6.046J, Bahar 2015), Lecture 6: Randomization — iyi eksen tanımı, beklenen deneme sayısının en çok 2 olması, eksene eşit öğelerin ayrı parçada toplanması, Monte Carlo ile Las Vegas ayrımı. Tek parçaya inen seçim için 8cn sınırı bu tanımdan kendi türetmemdir. MIT OpenCourseWare. [Bağlantı](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/resources/lecture-6-notes/)
- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (MIT 6.042J, Bahar 2015 baskısı), Bölüm 19: Deviation from the Mean — Markov (§19.1) ve Chebyshev (§19.2) teoremleri, varyansın özellikleri (§19.3), anket örneği ve 3.125 kişi (§19.4), güven ile olasılığın ayrımı (§19.5), bağımsız toplamların yoğunlaşması ve yalnız ortalama ile varyans biliniyorsa Chebyshev'den iyisinin yapılamayacağı (§19.6). MIT OpenCourseWare. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Orloff, J. & Bloom, J. *Introduction to Probability and Statistics* (MIT 18.05, Bahar 2022) — sürekli değişkenler ve yoğunluk ([Ders 5b](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class05-prep-b.pdf)), merkezî limit teoremi ve yüzde 68, 95, 99,7 kuralı ([Ders 6b](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class06-prep-b.pdf)), p-değerinin tanımı ve anlamlılık düzeyi ([Ders 17b](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class17-prep-b.pdf)). MIT OpenCourseWare.
- NIST/SEMATECH. *e-Handbook of Statistical Methods* — [Poisson dağılımı](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm) ve [üstel dağılım](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3667.htm): ne modelledikleri, ortalamaları ve standart sapmaları.
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *M.S. Program* — yazılı bilimsel sınavın bölümleri ve konuları. 23 Aralık 2026'da doğrulandı. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *Ph.D. Program* — yazılı sınavı geçen adayların sözlü sınava girmesi. 23 Aralık 2026'da doğrulandı. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/phd-program/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE343 — Introduction to Probability and Statistics for Computer Engineers* — dersin konu listesi; moment üreten fonksiyonlar, gama dağılımı, regresyon ve rastgele değişken üretmenin sayısal yönleri de bu listededir. 23 Aralık 2026'da doğrulandı. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe343/)
