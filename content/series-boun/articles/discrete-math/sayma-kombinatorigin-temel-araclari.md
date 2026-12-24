---
article_id: article_c9cea4e9-3a25-4cc5-a6a0-4c830ee5fc7c
title: "Sayma: Kombinatoriğin Temel Araçları"
slug: sayma-kombinatorigin-temel-araclari
category: discrete-math
level: intermediate
reading_order: 6
summary: "Tek tek yazamayacağın kadar çok şeyi nasıl sayarsın ve doğru saydığını nasıl gösterirsin? Çarpma, toplama, bölme ve eşlemenin hangi koşulda geçtiğini, güvercin yuvası ilkesinin neyi zorunlu kıldığını, neyi kılmadığını örneklerle kurar."
tags:
  - sayma
  - permutasyon
  - kombinasyon
  - binom-katsayisi
  - guvercin-yuvasi
content_hash: sha256:eeebe8f4bc60a8d6fdabc1859c6de558b539968f9aaf0179a4b96d50a08ebc9d
classification_version: 1
classification_batch: 1
revised_at: "2026-12-24"
revision_note: "Çarpma kuralının koşulu düzeldi: adımların bağımsız olması gerekmez, seçenek sayısı sabit kalmalı. Aynı doğum günü 366 değil 367 kişide kesin; az anahtarlı hash tablosunda çakışma kesin değil."
---
## Neden saymayı hatırlaman gerekiyor

Sekiz karakterlik bir parola yalnız küçük harf ve rakamdan kuruluyorsa 2.821.109.907.456 aday vardır. Bu sayıya adayları yazarak varamazsın; bir karakterin kaç farklı değer alabildiğini bilmen yeter.

Bir algoritmanın maliyetini bulmak da çoğu zaman saymaktır. "Kaç adımda biter?" sorusu "kaç karşılaştırma yapılıyor?" sorusudur; "kaba kuvvet ne kadar sürer?" sorusu "kaç aday var?" sorusudur; "hash tablosunda çakışma ne zaman kaçınılmaz olur?" sorusu "kaç anahtar, kaç kova?" sorusudur.

## İki temel kural

**Çarpma kuralı (product rule).** Bir seçim art arda adımlarla yapılıyor ve her adımda, önceki adımlarda ne seçilmiş olursa olsun aynı sayıda seçenek kalıyorsa, toplam bu sayıların çarpımıdır. İlk adımın a seçeneğinden her biri b farklı biçimde sürüyorsa elinde b'şer elemanlı a grup, yani a · b sonuç olur. Paroladaki her karakter için 26 harf ve 10 rakam, toplam 36 seçenek vardır; girişteki sayı 36⁸'dir.

Seçeneklerin kendisi değişebilir, sayıları değişmemelidir. Sekiz koşucudan ilk üçü sırayla yazarken ikinciliğe kimin gelebileceği birincinin kim olduğuna bağlıdır. Ama birinci kim olursa olsun geriye 7 koşucu kalır: 8 · 7 · 6 = 336. Buna karşılık iki rakamlı bir dizide ikinci rakamın birinciden büyük olmasını istersen, ilk rakam 0 iken 9, 1 iken 8, 9 iken 0 seçenek kalır. Çarpacak tek bir sayı yoktur; ilk rakama göre ayırıp toplarsın: 9 + 8 + ⋯ + 0 = 45.

**Toplama kuralı (sum rule).** Bir seçim, birbiriyle **kesişmeyen** durumlardan birinde yapılıyorsa toplam seçenek sayısı, durumların seçenek sayılarının toplamıdır. 45 böyle çıktı: bir dizi iki farklı rakamla başlayamaz. Durumlar örtüşüyorsa toplam, ortak olanları birden çok kez sayar.

"En az bir" diyen sorularda örtüşmeye düşmek kolaydır. Sekiz karakterlik parolada en az bir rakam bulunsun. "Rakam birinci yerde", "rakam ikinci yerde" diye bölersen, içinde iki rakam olan bir parolayı iki durumda birden sayarsın. İstenmeyenleri sayıp bütünden çıkarmak tek adımdır: hiç rakam içermeyen 26⁸ parola vardır, geriye 36⁸ − 26⁸ = 2.612.282.842.880 kalır.

## Eşleyerek sayma

n elemanlı bir kümenin alt kümelerini saymak için her elemanı sırayla ele al ve "içeride mi, dışarıda mı?" diye sor: n adımın her birinde iki seçenek vardır, çarpma kuralıyla toplam 2ⁿ.

Bu argümanın gizli adımı önemlidir: alt kümeleri, n bitlik ikili dizilerle eşledik. Her alt kümeye, i'inci biti "i'inci eleman içeride mi?" sorusunun cevabı olan bir dizi karşılık gelir ve bu eşleme birebir örtendir. İki küme arasında birebir örten bir fonksiyon varsa boyutları eşittir; dolayısıyla alt kümeleri saymak, dizileri saymaya indirgenir. Buna **eşleme kuralı (bijection rule)** denir. Bir sayma sorusunda tıkandığında şunu sor: "Bu nesneleri, saymayı bildiğim hangi nesnelerle birebir eşleyebilirim?"

Üç çeşit çörekten beş tane alacaksın. Hangi çeşitten kaç tane aldığın önemli, alma sırası önemsiz. Çörekleri yıldızla, çeşitlerin arasındaki sınırı çubukla göster. ★★|★|★★ dizisi "birinciden iki, ikinciden bir, üçüncüden iki" der; ★★★||★★ dizisinde ikinci çeşitten hiç yoktur. Her alım beş yıldız ve iki çubuktan oluşan yedi yerlik bir dizidir ve her dizi bir alımdır. Geriye iki çubuğun yerini seçmek kalır. İlk çubuğa 7, ikinciye 6 yer vardır; çubuklar birbirinin aynı olduğu için her yerleşim iki kez sayılmıştır. Sonuç 7 · 6 / 2 = 21.

## İçerme-dışarma

Durumlar örtüştüğünde toplamı düzeltmek gerekir. Bu düzeltmeye **içerme-dışarma (inclusion–exclusion)** denir. İki kümenin birleşimi için |A ∪ B| = |A| + |B| − |A ∩ B|. İki kez sayılan kesişim bir kez geri çıkarılır.

Üç kümede tekli toplamlardan ikili kesişimler çıkarılır ve üçlü kesişim geri eklenir: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. Son işaretin artı olmasının nedeni, her elemanın sonuçta tam bir kez sayılması gerektiğidir. Üç kümede birden olan bir eleman tekli toplamda üç kez sayılır, üç ikili kesişimin her biriyle bir kez çıkarılır ve sıfıra iner. Üçlü kesişim onu bir kez geri koyar.

**Problem.** 1 ile 100 arasındaki tam sayılardan kaç tanesi 2'ye veya 3'e bölünür?

**Strateji.** İki kümeyi ayrı say, kesişimi bul, içerme-dışarma uygula. Kesişim, hem 2'ye hem 3'e bölünenler, yani 6'ya bölünenlerdir.

**Adımlar.** 2'ye bölünenler: 100 / 2 = 50 tane. 3'e bölünenler: ⌊100 / 3⌋ = 33 tane; ⌊x⌋, x'i aşmayan en büyük tam sayıdır. 6'ya bölünenler: ⌊100 / 6⌋ = 16 tane. Sonuç 50 + 33 − 16 = 67.

**Savunma.** Kesişimi çıkarmasaydık 6'nın katlarını iki kez sayardık; sonuç 83 çıkardı ve 16 fazla olurdu. İki sayıya birden bölünenler, onların en küçük ortak katının katlarıdır. 2 ile 3'ün 1'den başka ortak böleni olmadığı için bu kat 2 · 3 = 6'dır. 2 ile 4'te ise çarpım olan 8 değil, 4'tür; 8'i kullansaydın kesişimi 25 yerine 12 bulurdun.

5'e bölünenleri de istersen 6'nın, 10'un ve 15'in katlarını çıkarır, 30'un katlarını geri eklersin: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74.

## Permütasyon ve kombinasyon

**Permütasyon (permutation)** sıralı ve tekrarsız seçimdir. n nesneden r tanesini sıralı seçmenin yolu, çarpma kuralıyla n · (n − 1) ⋯ (n − r + 1) çarpımıdır ve bu, faktöriyel diliyle n! / (n − r)! olarak yazılır. Sekiz koşucudan ilk üçü böyle saydık. Hepsini dizersen, yani r = n ise, sayı n! olur; sıralama algoritmalarında "permütasyon" tek başına bunu anlatır.

Sekiz koşucudan üçünü takıma seçerken ise kimin önce seçildiği önemsizdir. Aynı takım sıralı listede birkaç kez geçer ve **bölme kuralı (division rule)** gerekir: saydığın listede her nesne tam k kez geçiyorsa, nesne sayısı listenin k'ye bölümüdür. **Kombinasyon (combination)**, yani sırasız ve tekrarsız seçim, bu kuralla elde edilir. Aynı r elemanlı alt kümeyi veren r! farklı sıralama vardır, dolayısıyla sıralı sayımı r!'e bölersin: C(n, r) = n! / (r! (n − r)!). Üç kişilik her takım listede 3! = 6 kez geçtiği için 336 / 6 = 56 takım vardır.

Nesneler listede farklı sayıda geçiyorsa bölemezsin. Üç çeşit çörekten ikisini sırayla alırsan 3 · 3 = 9 liste çıkar, ama sırasız sayı 9 / 2 = 4,5 olamaz. Farklı iki çörek iki sıradan, aynı çeşitten iki çörek tek sıradan gelir; doğru sayı 6'dır. Tekrar serbestken yıldız ve çubuklara dön: n çeşidi n − 1 çubuk ayırır, r yıldızla birlikte n + r − 1 yer olur ve yıldızların yerini C(n + r − 1, r) yoldan seçersin.

n nesneden r tanesini tek hamlede seçiyorsan cevabı iki soru belirler: **sıra önemli mi?** ve **tekrar var mı?**

| Sıra önemli mi | Tekrar var mı | Sayı | Örnek |
|---|---|---|---|
| Evet | Evet | nʳ | dört haneli PIN: 10⁴ = 10.000 |
| Evet | Hayır | P(n, r) = n! / (n − r)! | sekiz koşucudan ilk üçü: 336 |
| Hayır | Hayır | C(n, r) = n! / (r! (n − r)!) | 52 karttan beşli el: 2.598.960 |
| Hayır | Evet | C(n + r − 1, r) | üç çeşitten beş çörek: 21 |

Bir soru bu satırların hiçbirine uymuyorsa onu önce adımlara ya da durumlara böl; tablo o parçaları saymaya yarar. Aşağıdaki problem böyledir.

**Problem.** On kişilik bir gruptan üç kişilik bir çalışma ekibi seçilecek ve ekipten biri sorumlu olarak atanacak. Kaç farklı sonuç vardır?

**Strateji.** Seçimi iki farklı sırayla adımlara böl ve iki sonucun aynı çıkmasını bir doğrulama olarak kullan.

**Birinci yol.** Önce ekibi seç, sonra sorumluyu ata: C(10, 3) = 720 / 6 = 120 ekip, her ekipte 3 sorumlu adayı, toplam 120 · 3 = 360.

**İkinci yol.** Önce sorumluyu seç, sonra ekibin kalan iki üyesini kalan dokuz kişiden seç: 10 · C(9, 2) = 10 · 36 = 360.

**Savunma.** İki sayının eşit çıkması tesadüf değildir; ikisi de bir ekip ile onun içinden bir sorumludan oluşan ikilileri sayar. Buna **iki yoldan sayma (double counting)** denir ve cevabını denetlemenin ucuz bir yoludur. Sayılar yerine harf koyarsan aynı akıl yürütme bir eşitlik ispatlar: r · C(n, r) = n · C(n − 1, r − 1). Bir eşitliği iki tarafın aynı kümeyi saydığını göstererek kurmaya **kombinatoryal ispat (combinatorial proof)** denir.

## Binom katsayıları ve Pascal özdeşliği

Seçilen sayıya burada k diyelim. C(n, k) sayısına **binom katsayısı (binomial coefficient)** denir, çünkü (x + y)ⁿ açılımında xⁿ⁻ᵏ yᵏ teriminin katsayısıdır. Sebep saymadır: çarpımdaki n parantezin k tanesinden y seçersin, geri kalanından x; bu seçim C(n, k) yoldan yapılır.

C(5, 2)'yi faktöriyel açmadan, daha küçük iki binom katsayısını toplayarak da bulabilirsin. Bunu sağlayan **Pascal özdeşliğidir (Pascal's identity)**; 1 ≤ k ≤ n − 1 için geçerlidir:

C(n, k) = C(n − 1, k − 1) + C(n − 1, k).

Başlangıç değerleri C(n, 0) = C(n, n) = 1'dir, çünkü hiçbirini seçmemenin de hepsini seçmenin de tek yolu vardır. Şekil 1'deki üçgenin kenarlarında bu 1'ler durur; öteki her sayı, üstündeki iki sayının toplamıdır. Satırlar n = 0'dan, satırdaki sayılar k = 0'dan sayılır. C(5, 2) bu yüzden altıncı satırın üçüncü sayısıdır: 4 + 6 = 10.

![Solda satırları n = 0'dan 5'e numaralanmış Pascal üçgeni; son satırın altında k = 0'dan 5'e sıra numaraları var. n = 5, k = 2 yerindeki 10, onu üreten 4 ve 6 ile birlikte vurgulanmış. Sağda özdeşliğin formülü, C(5, 2) = C(4, 1) + C(4, 2), yani 10 = 4 + 6 örneği ve ispatın fikri: bir elemanı sabitle, k elemanlı alt kümeler onu ya içerir ya içermez. Altta, kenardaki 1'ler dışında her sayının üstündeki iki sayının toplamı olduğu ve satır toplamının 2 üzeri n olduğu yazıyor.](assets/pascal-ucgeni-ve-ozdeslik.svg "Şekil 1 — Pascal üçgeni ve özdeşliğin kombinatoryal ispatı")

Faktöriyelleri açmak eşitliğin tuttuğunu gösterir, **kombinatoryal ispat** ise neden tuttuğunu da söyler. Her iki taraf da aynı şeyi sayar: n elemanlı bir kümenin k elemanlı alt kümelerini. Kümedeki bir elemanı sabitle. Bir alt küme o elemanı içeriyorsa geri kalan k − 1 eleman diğer n − 1 arasından seçilir: C(n − 1, k − 1) yol. İçermiyorsa k elemanın hepsi diğer n − 1 arasından seçilir: C(n − 1, k) yol. İki durum ayrıktır ve hepsini kapsar; toplama kuralı sonucu verir.

Aynı teknik satır toplamlarını da verir: k sıfırdan n'ye kadar C(n, k) toplamı 2ⁿ'dir, çünkü sol taraf alt kümeleri boyutlarına göre gruplayarak, sağ taraf ise "her eleman için içeride mi dışarıda mı" diyerek **aynı** alt küme koleksiyonunu sayar.

## Güvercin yuvası ilkesi

**Güvercin yuvası ilkesi (pigeonhole principle)** şunu söyler: nesne sayısı kutu sayısından fazlaysa, en az bir kutuda birden fazla nesne vardır. Tersini varsay: her kutuda en çok bir nesne olsaydı nesne sayısı kutu sayısını geçemezdi. Kümeler makalesinin diliyle, sonlu bir A kümesinden, |B| < |A| olan sonlu bir B kümesine giden hiçbir fonksiyon birebir olamaz.

Şekil 2'de beş nesne ve dört kutu var. Nasıl dağıtırsan dağıt, bir kutuya en az iki nesne düşer.

![Beş nesne oklarla dört kutuya dağıtılmış. Kutu 1, 2 ve 4'e birer nesne, vurgulanan kutu 3'e iki nesne, 3 ile 4 numaralılar, düşüyor; altında “en az iki nesne” yazıyor. En altta genel biçim, N nesne k kutuya konursa bir kutuda en az N/k'nin üst tam sayısı kadar nesne olacağı, ve örneği var: 100 kişi ve 12 ay, en az dokuz kişi aynı ayda doğmuştur.](assets/guvercin-yuvasi-ilkesi.svg "Şekil 2 — Güvercin yuvası ilkesi ve genelleştirilmiş biçimi")

**Genelleştirilmiş biçim (generalized pigeonhole principle).** Yüz kişilik bir grupta her ayda en çok sekiz kişi doğmuş olsaydı grupta en çok 12 · 8 = 96 kişi bulunurdu. Yüz kişi var, demek ki bir ayda en az dokuz kişi doğmuş. Genel hâlinde k bu kez kutu sayısıdır: N nesne k kutuya dağıtılırsa en az bir kutuda **en az** ⌈N / k⌉ nesne vardır. ⌈x⌉, x'ten küçük olmayan en küçük tam sayıdır, yani bir eksiği x'ten küçüktür; 100 / 12 ≈ 8,33 için 9'dur. İspat aylardaki gibi yürür: her kutuda en çok ⌈N / k⌉ − 1 nesne olsaydı, bu sayı N / k'den küçük olduğu için toplam k · (N / k) = N'den küçük kalırdı.

Dokuz kişiyi garanti etmek için 97 kişi yeter, 96 yetmez: 96 kişi aylara sekizer sekizer dağılabilir. İlke böyle bir ay olduğunu söyler, hangi ay olduğunu söylemez.

29 Şubat'la birlikte 366 olası doğum günü vardır; bu yüzden 367 kişilik bir grupta en az iki kişinin doğum günü aynı olmak **zorundadır**. Bir şeyin zorunlu olması ile olası olması farklıdır. Güvercin yuvası 27 kişi için hiçbir şey söylemez, ama yine sayabilirsin. Yılı 365 gün kabul edersen 27 kişinin 365²⁷ olası doğum günü listesi vardır; bunların 365 · 364 ⋯ 339 tanesinde hiçbir gün yinelenmez. Listelerin hepsi eşit olasıysa hiç yinelenme olmama olasılığı bu iki sayının oranıdır. Kendi hesabımla yaklaşık 0,373 çıkıyor; en az bir ortak doğum günü olasılığı da 1 − 0,373 ≈ 0,627. Bu kadar az kişinin neden yettiği olasılık makalesinin konusudur.

İlkeyi kullanırken asıl iş, neyi nesne neyi kutu sayacağını seçmektir.

**Problem.** 1'den 8'e kadar sayılardan beşini seç. Toplamı 9 olan iki sayı mutlaka bulunur mu?

**Strateji.** Nesneler seçtiğin beş sayı. Kutuları öyle kur ki aynı kutuya düşen iki sayının toplamı 9 olsun: {1, 8}, {2, 7}, {3, 6}, {4, 5}.

**Savunma.** Beş sayı dört kutuya dağılıyor, demek ki ikisi aynı kutuda ve toplamları 9. Dört sayı yetmez: 1, 2, 3 ve 4 dört ayrı kutuya düşer.

**Olası anahtar sayısı kova sayısını aşıyorsa çakışan bir çift vardır.** Hash fonksiyonu her anahtarı bir kovaya gönderir; nesneler olası anahtarlar, kutular kovalardır. Anahtar uzayı kova sayısından büyük olduğu sürece hiçbir hash fonksiyonu birebir olamaz: aynı kovaya düşen, yani çakışan iki anahtar mutlaka vardır. Bu, kötü bir hash fonksiyonu seçmiş olmanın cezası değildir: iyi bir fonksiyon çakışan çiftleri azaltabilir, ama hepsini yok edemez.

Buradan senin tablonda çakışma olacağı sonucu çıkmaz. Bin kovaya üç anahtar koyduğunda hiçbiri çakışmayabilir. Kovadan çok anahtar sakladığında çakışma kesindir. Daha az sakladığında da, hangi anahtarların geleceğini önceden bilmiyorsan onu dışlayamazsın. Dolayısıyla bir hash tablosu tasarımında sorulacak doğru soru "çakışma olur mu?" değil, "çakışma olunca ne yapıyoruz ve maliyeti ne?" sorusudur.

**Kayıpsız sıkıştırma (lossless compression) her girdiyi kısaltamaz.** Üç bitlik 8 dizi vardır, üç bitten kısa dizi ise boş dizi dahil 1 + 2 + 4 = 7 tanedir. Sıkıştırılmış hâlden aslına dönebilmek için farklı girdiler farklı çıktılara gitmelidir; sekiz girdiyi yedi çıktıya birebir yerleştiremezsin. n bitte de aynı şey olur: 2ⁿ girdiye karşılık 1 + 2 + 4 + ⋯ + 2ⁿ⁻¹ = 2ⁿ − 1 kısa çıktı vardır. En az bir girdi kısalmaz ve "her dosyayı küçülten sıkıştırıcı" imkânsızdır. Sıkıştırıcılar yine de işe yarar, çünkü sakladığımız dosyaların çoğu rastgele değildir. Düzenli dosyaları kısaltır, karşılığında başka bazılarını uzatırlar. Kendi denememde zlib 100.000 rastgele baytı 100.041 bayta çıkardı.

## Sayma refleksi: analizde nerede işe yarar

Bütün ikilileri, bütün alt kümeleri ya da bütün sıralamaları denersen kaç aday çıkar?

| Denediğin | Sayı | n = 10 | n = 20 | n = 30 |
|---|---|---|---|---|
| bütün ikililer | C(n, 2) = n(n − 1) / 2 | 45 | 190 | 435 |
| bütün alt kümeler | 2ⁿ | 1.024 | 1.048.576 | 1.073.741.824 |
| bütün sıralamalar | n! | 3.628.800 | ≈ 2,4 × 10¹⁸ | ≈ 2,7 × 10³² |

Kaba kuvveti durduran, bu sayıların nasıl büyüdüğüdür. n elemana bir tane daha eklediğinde ikililere yalnız n tane eklenir, alt kümelerin sayısı ikiye, sıralamalarınki n + 1'e katlanır. Saniyede bir milyar aday denersen 2³⁰ alt küme bir saniye kadar, 2⁶⁰ alt küme 36 yıldan uzun sürer. Dört elemandan itibaren üçünün en büyüğü hep n!'dir.

İlk satır, bütün çiftleri karşılaştıran bir algoritmanın adım sayısıdır; bin elemanlı bir dizide 499.500 karşılaştırma eder. Kabaca n²/2 olduğu için "iç içe iki döngü kare zamandır" sezgisinin kaynağıdır.

n!, bir problemin ne kadar zor olduğunu değil, bütün sıralamaları tek tek denemenin bedelini ölçer. Bir listeyi sıralamanın da n! olası sonucu vardır, ama doğru sıraya ulaşmak için hepsine bakmazsın. O sayı yine de bir **alt sınır**, yani aynı yoldan çalışan hiçbir yöntemin altına inemeyeceği bir maliyet bulmaya yarar. Karşılaştırmalı sıralama elemanların sırasını yalnız ikişer ikişer karşılaştırarak öğrenir; n! olası çıktı sıralamasını ayırt etmek zorunda olması, alt sınır ispatının çekirdeğidir.

## Mülakatta nasıl görünür

Kâğıtta bir sayma sorusunun cevabı, sonucun yanında ona neden güvenildiğini gösteren birkaç satır ister; doktora sözlüsünde aynı satırları sesli kurarsın. Ekip ve sorumlu problemi şöyle yazılabilir:

1. **Neyi sayıyorum:** Ekipte sıra yok, tekrar yok; üyelerden biri sorumlu.
2. **Nasıl böldüm:** Önce sorumlu, 10 yol. Kim seçilirse seçilsin kalan dokuz kişiden iki üye, C(9, 2) = 36 yol.
3. **Hesap:** Her adımda seçenek sayısı sabit olduğu için çarpıyorum, 10 · 36 = 360.
4. **Denetim:** Önce ekip, sonra sorumlu: 120 · 3 = 360.

Üç hata, yanlış ama makul görünen bir sayı verir. Birincisi **fazla sayma (overcounting)**: örtüşen durumları toplamak. İkincisi **sıra karışıklığı**: sırasız bir seçimi permütasyonla saymak, yani sonucu r! kat fazla bulmak. Üçüncüsü **değişen seçenek sayısı**: ikinci adımda kaç seçenek kaldığı birinciye bağlıyken çarpmak.

Bunları yakalamak için küçük bir değerde bütün durumları listele. n = 4 ve r = 2 iyi bir seçimdir: tablodaki dört satır sırayla 16, 12, 6 ve 10 verir. Hepsi farklı olduğu için tablonun yanlış satırını kullandığını sayıdan anlarsın. n = 3 ve r = 2'de ise sıralı tekrarsız seçim de sırasız tekrarlı seçim de 6 çıkar.

Eksiksiz bir liste formülle uyuşmuyorsa kullandığın formül yanlıştır. Uyuşuyorsa yalnız şüphen azalır, çünkü birkaç değerde tutmak ispat değildir. İki yoldan saymanın da benzer bir sınırı vardır: soruyu iki yolda da aynı yanlış anladıysan sonuçlar yine uyuşur.

## Kaynakça

- Rosen, K. H. *Discrete Mathematics and Its Applications*. McGraw Hill. 8. baskıda 6.1–6.5 (sayma) ve 8.5 (içerme-dışarma); CMPE220 izlencesindeki 6. baskıda (2007) aynı konular 5.1–5.5 ve 7.5. [Bağlantı](https://www.mheducation.com/highered/product/Discrete-Mathematics-and-Its-Applications-Rosen.html)
- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (ders notları), 14. bölüm (Cardinality Rules; güvercin yuvası 14.8, içerme-dışarma 14.9) ve 16.4 (The Birthday Principle). MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Boğaziçi Üniversitesi. *CMPE220 — Discrete Computational Structures*, ders izlencesi, 2026/2027 güz dönemi; sayma yedinci haftada. İzlencenin durumu 23 Aralık 2026'da taslaktı. [Bağlantı](https://registration.bogazici.edu.tr/ais/course/1172)
