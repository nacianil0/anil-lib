---
article_id: article_1f6a3c94-7d2e-4b18-9c05-6a4e2d8b31f7
title: "Optimizasyonun Kuramı: Gradyanın Matematiği"
slug: optimizasyonun-kurami-gradyanin-matematigi
category: foundations
level: advanced
reading_order: 95
summary: "Gradyanın tersine gitmek neden doğru, adımı ne kadar büyütebilirsin ve düz gradyan inişi dar bir vadide neden sürünür? Son iki soru aynı büyüklükte, eğrilikte buluşuyor. Momentum, Adam ve AdamW'nin neyi düzelttiği de hesabıyla burada."
tags:
  - optimizasyon
  - gradyan
  - adam
  - momentum
  - ogrenme-orani
content_hash: sha256:b811366cc4e268a526a6ace9ab56b43a8cb7f63c0bb752b816f5a7096daca720
classification_version: 1
classification_batch: 23
revised_at: "2026-12-24"
revision_note: "Üç yanlış düzeldi: 2/λ sinir ağında kesin patlama sınırı değildir, en büyük eğrilik ölçülebilir ve Adam'ı yanıltan örnek alışılmış ayarlarla değil, çok kısa bellekle kurulmuştur."
---
## Yönü kim seçiyor

2\. makalede ayarlanacak tek bir sayı vardı, w. Onu ya artıracak ya azaltacaktık; hangisi olduğunu eğimin işareti söylüyordu. İkinci bir sayı eklediğin anda seçenekler sonsuza çıkar: yalnız birini oynatabilir, ikisini birden değiştirebilir, birini çok ötekini az çevirebilirsin. Büyük modellerde böyle milyarlarca parametre var, kural ise aynı kaldı: eğimi ölç, ters yönüne küçük bir adım at, tekrarla. Bunca yönün arasından neden o?

Adımın boyu da zorlaşıyor. 2\. makalede tek parametre için bir tavan hesaplamıştık; çok parametrede her yönün kendi tavanı var, öğrenme oranı ise tek. Adımın yönünü ve boyunu belirleyen yönteme **eniyileyici** (optimizer) denir; 8\. makalede aynı şeye optimizatör demiştik.

## Gradyan bir sayı değil, bir yön

İki parametreli bir kayıp alalım: f(w) = ½(w₁² + 20w₂²). (2; 1) noktasında kayıp 12. w₂'ye dokunmadan w₁'i 0,01 artırırsan kayıp 0,02 artar, yani oynattığın miktarın 2 katı. w₁'e dokunmadan w₂'yi 0,01 artırırsan 0,2 artar, 20 katı. Bu iki sayının her birine **kısmi türev** denir: ötekiler yerinde dururken tek bir parametrenin eğimi. İkisini yan yana yazınca (2; 20) vektörü çıkar ve adı **gradyan**dır (gradient).

İkisini birden oynattığında, adım küçükse, katkılar toplanır: w₁'deki oynama çarpı 2, artı w₂'deki oynama çarpı 20. Bileşenleri eşleştir, çarp, topla; 91\. makaledeki **nokta çarpım** budur. Oynamayı boyu 1 olan bir okla, bir birim yönle yazarsan çıkan sayı o yöndeki eğimdir ve **yönlü türev** (directional derivative) adını alır. Artı çıkarsa o yönde kayıp büyür, eksi çıkarsa küçülür.

İki parametreyi eşit miktarda azaltan köşegen yönü dene: 2 × (−0,7071) + 20 × (−0,7071) = **−15,5563**. Yalnız w₂'yi azaltmak ise −20 verir. İki koordinatta birden ilerlemek daha hızlı görünür, ama adımın boyu sabitken w₁'e ayrılan pay, kaybı on kat az etkileyen yere gider.

Daha iyisi var mı? 91\. makalede nokta çarpımı, iki uzunluk ile aradaki açının kosinüsünün çarpımı diye yazmıştık. Birim yönün uzunluğu 1, gradyanınki √404 = **20,0998**; seçebildiğin tek şey açı. Kosinüs −1'in altına inemez ve −1'e yalnız iki ok tam ters yönlere bakınca varır. Bu yüzden en hızlı azalma −20,0998'dir ve onu veren tek yön gradyanın tersidir.

![Uzun ve dar bir vadinin eşyükselti çizgileri. (2; 1) noktasından aynı boyda dört ok çıkıyor. Yukarı bakan ok gradyandır, kaybı birim başına 20,1 artırır. Aşağı bakan ok ters gradyandır, kaybı 20,1 azaltır ve içinden geçtiği eşyükselti çizgisine diktir. Köşegen ok 15,6 azaltır. Sola, dibe bakan ok yalnız 10,7 azaltır; ucundan (0; 0) dibine kesikli bir çizgi gider. Ters gradyan ile dibe giden yön arasındaki açı 57,7 derece.](assets/gradyan-bir-yondur.svg "Şekil 1 — En hızlı azalma dibi göstermiyor")

Şekil 1'de ters gradyan dibe bakmıyor, dibe giden yönle arasında 57,7 derece var. Dip, w₁ yönünde 2, w₂ yönünde 1 birim ötede. Gradyan ise w₂'deki uzaklığı 20 ile çarpar ve ok neredeyse bütünüyle dik yamaca döner. İki yön eşit dik olsaydı ters gradyan tam dibi gösterirdi. Ters gradyan yönünde atılabilecek en iyi boydaki tek adım kaybı 12'den 1,8'e indirir, dibe uzaklığı ise 2,24'ten ancak 1,90'a. Vadinin yamacından inersin, vadi boyunca neredeyse hiç yol almazsın.

Üstelik bu sonuç yalnız o noktada, sonsuz küçük bir adım için geçerlidir. Sonlu bir adım attığın anda garanti biter ve mesele adımın uzunluğuna geçer.

## Adımın tavanı eğrilikten geliyor

Adım uzadıkça bozulan şey, eğimin yolda değişmesidir. Bir yönde ilerlerken eğimin ne hızla değiştiğine **eğrilik** diyeceğiz ve λ ile göstereceğiz. Türevin değişme hızı olduğu için matematikteki adı ikinci türevdir. 2\. makaledeki kayıp L(w) = ⅓ × [(w−2)² + (2w−4)² + (3w−7)²] idi; ikinci türevi (2/3) × (1 + 4 + 9) = **28/3 ≈ 9,333**. Orada "çanağın dikliği" dediğimiz sayı buydu.

O çanakta w = 0'dan ilk adımı atalım. Eğim −20,667, kayıp 23. Eğim yol boyunca aynı kalsaydı α × 20,667² kadar kayıp silerdik; buna adımın kazancı diyelim. Oysa dibe yaklaştıkça eğim söner, dibi geçince ters döner. Adımın sonunda eğim λ × adım boyu kadar değişmiştir, yol boyunca ortalama değişim bunun yarısıdır. Kazançtan geri verilen bedel bu yüzden ½ × λ × (adım boyu)² olur.

α = 0,05 iken adım 1,033, kazanç 21,36, bedel 4,98. Kayıp 23'ten 6,63'e iner; 2\. makalenin tablosundaki sayı. Şimdi α'yı büyüt. İki katına çıkarınca kazanç iki, bedel dört katına çıkar, çünkü bedel adımın karesiyle büyür. Bir yerde ona yetişmesi kaçınılmazdır.

![Yatay ekseni öğrenme oranı, düşey ekseni kayıptaki değişim olan iki eğri. Kazanç düz bir çizgi, bedel yukarı kıvrılan bir eğri. Oran 0,05 iken kazanç 21,4, bedel 5,0. İki eğri 3/14, yani 2/λ oranında 91,5 yüksekliğinde kesişiyor. Kesişmenin solunda kazanç bedelden büyük ve kayıp düşüyor; sağında bedel büyük ve kayıp artıyor. Çanak 2. makalenin çanağı: w = 0, eğrilik 9,333.](assets/esik-nereden-cikiyor.svg "Şekil 2 — Bedel kazanca yetişince tavan gelir")

Şekil 2'de kazanç ile bedel α = 3/14'te eşitleniyor, ikisi de 91,5. Orada adım seni karşı yamacın aynı yüksekliğine bırakır, kayıp yine 23'tür. Daha uzunu yukarı çıkarır.

Aynı sınır uzaklıktan da okunur. Eğrilik λ ise, güncelleme her adımda en iyi noktaya olan uzaklığı (1 − αλ) çarpanıyla çarpar. Nedeni kısa: böyle bir çanakta eğim, en iyi noktaya olan uzaklığın λ katıdır; α ile çarpılmış bir adım uzaklıktan αλ kadar payı çıkarır ve geriye (1 − αλ) kat uzaklık kalır. Uzaklığın küçülmesi için bu çarpanın mutlak değeri 1'den küçük olmalı, yani **α < 2/λ**. 2\. makalenin sayılarıyla 2 ÷ (28/3) = 6/28 = **3/14**. Orada tek bir problem için bulduğumuz eşik, düz gradyan inişinin, eğriliği her yerinde aynı olan her çanakta uyduğu kuralın bir örneğiymiş.

Eğrilik yarıya inerse tavan iki katına çıkar. Girdileri ölçeklemek ya da katman çıktılarını normalleştirmek eğrilikleri değiştirdiği için kullanılabilir öğrenme oranını da değiştirir.

## Aynı eğrilik ikinci faturayı da kesiyor

Çok parametrede tek bir eğrilik yoktur. Kısmi türevlerin her parametreye göre nasıl değiştiğini tutan tabloya **Hessian** matrisi denir. Bizim iki parametreli çanağımızda bu matris [[1, 0], [0, 20]]: eğrilik w₁ yönünde 1, w₂ yönünde 20. Vadi eksenlere eğik dursa da bu yönler bulunur: Hessian simetriktir ve 92\. makalede simetrik matrislerin özvektörlerinin birbirine dik olduğunu görmüştük. O yönlerin her biri kendi başına bir çanak gibi davranır, eğriliği de özdeğeridir.

Demek ki her yönün kendi (1 − αλ) çarpanı var, α ise ortak. Tavanı en dik yön koyar: 2/20 = 0,1. Biraz aşalım. (20; 1) noktasından α = 0,11 ile başlayınca w₁'in çarpanı 0,89, w₂'ninki −1,2 olur. Kayıp ilk dört adımda 210'dan 121,7'ye iner, beşincide 124,3'e döner, onuncuda 403'tür. Yatık yöndeki kazanç, dik yönde büyüyen salınımı birkaç adım boyunca örtmüştür.

İlerleme hızını ise en yatık yön belirler. α büyüdükçe w₁ hızlanır (çarpanı 1 − α), w₂'nin salınımı ise tavana yaklaştıkça daha zor söner (çarpanının büyüklüğü 20α − 1). En iyi sabit adım ikisini eşitleyendir: α = 2/(1 + 20) = 0,09524. İki eksen de her adımda 0,90476 katına iner ve uzaklık 47 adımda başlangıçtakinin yüzde birinin altına düşer. α = 0,05 ile aynı iş 90 adım, tavana iyice yanaşan 0,099 ile 80 adım sürer; 0,1'de w₂ hiç küçülmez.

En büyük özdeğerin en küçüğe oranına **koşul sayısı** (condition number) denir ve κ ile gösterilir; burada 20. Koşul sayısı 1 ise çanak küreseldir, büyükse uzun ve dar bir vadidir: dik yamaç seni oraya buraya savurur, uzun eksen boyunca ancak sürünürsün. En iyi sabit adımla bile her adım uzaklığı (κ−1)/(κ+1) katına indirir; κ 100 olunca 47 adım 231'e çıkar.

**Momentum** bu sürünmeyi önceki adımı hatırlayarak azaltır: yeni adım = −α × gradyan + β × önceki adım. Boris Polyak'ın 1964'te kurduğu bu yönteme ağır top da denir. Vadi boyunca eğim hep aynı yönü gösterdiği için katkılar birikir ve adım α/(1 − β) × eğime doğru büyür. Bizim çanağın en iyi ayarında, α = 0,1336 ve β = 0,4026 iken, bu 0,2236 × eğim demektir; düz inişteki 0,0952'nin iki katından fazla. Dik yönde ise önceki adım hep ters taraftadır ve ondan eklenen pay yenisini kısaltır. Momentum bu sayede düz inişin 0,1'lik tavanını aşan bir öğrenme oranını taşıyabilir; bu β ile tavan 2(1 + β)/20 ≈ 0,14 olur.

![Uzun ve dar bir vadinin eşyükselti çizgileri üzerinde iki yol. Sağda (20; 1) başlangıcı, solda en iyi nokta var. Gradyan inişinin yolu dar eksende her adımda karşı yamaca atlar, uzun eksende gittikçe kısalan adımlarla sürünür. Momentumun yolu başta daha geniş salınır, uzun eksende daha büyük adımlar atar. Onuncu adımlar işaretli: momentum en iyi noktanın yakınında, gradyan inişi yolun üçte birinden fazlası kalmış durumda. Altta gradyan inişinin 47, momentumun 15 adımda başlangıç uzaklığının yüzde birine indiği yazılı. Gradyan inişi 0,0952, momentum 0,1336 öğrenme oranıyla ve β = 0,4026 ile hesaplanmış.](assets/kosul-sayisi-vergisi.svg "Şekil 3 — Aynı vadide iki yol")

Şekil 3 aynı çanakta iki gerçek koşuyu çiziyor. Onuncu adımda momentumun önünde başlangıç uzaklığının yüzde 5'i, gradyan inişinin önünde yüzde 37'si kalmış. Tavanı en büyük eğrilik, hızı en küçük eğrilik belirlediği için gradyan inişi ikisinin arasında sıkışmış durumda.

Léon Bottou, Frank Curtis ve Jorge Nocedal'in SIAM Review'da 2018'de yayımladığı derleme, en iyi ayarlı momentumun uzaklığı uzun vadede adım başına (√κ−1)/(√κ+1) katına indirdiğini veriyor. Karekökün nereden geldiğini burada kanıtlamayacağız. κ 20 iken formül 11 adım diyor, şekildeki koşu 15 sürüyor; formül başlangıçtaki geniş salınımları saymaz. κ 100 iken formül 23, (20; 1)'den başlayan koşumuz 34 adım, düz iniş 231. Kazanç koşul sayısıyla birlikte büyüyor, çünkü gereken adım sayısı gradyan inişinde κ ile, momentumda yalnızca √κ ile orantılı artıyor. Bu α ve β'yı seçmek ise en büyük ve en küçük eğriliği bilmeyi ister; çoğu zaman bilinmezler ve ayar denenerek bulunur.

Bu bölümdeki sayılar, eğriliği her yerinde aynı olan bir çanak için. Çanak gibi yüzeylere **dışbükey** (convex) denir: üstündeki iki noktayı birleştiren doğru parçası hiçbir yerde yüzeyin altına inmez. Böyle bir yüzeyde inilecek tek bir dip düzeyi vardır; nereden başladığın varacağın kaybı değiştirmez. Sinir ağının kaybı böyle değildir. En küçük örneği arka arkaya iki ağırlık: çıktı a × b, istenen 1, kayıp ½(ab − 1)². (2; 0,5) de (0,5; 2) de diptir, kayıp sıfır. İkisinin tam ortasında, (1,25; 1,25)'te ise kayıp 0,158.

Burada eğrilik de yerden yere değişir (dışbükey bir yüzeyde de değişebilir), bu yüzden 2/λ sert bir duvar olmaktan çıkar. (5; 0,21)'de en büyük eğrilik 25, tavan 0,08. α = 0,1 ile başlayan koşuda kayıp önce 0,001'den 8,4'e fırlıyor, sonra koşu (3,57; 0,28)'e kayıp sıfıra iniyor; orada tavan 0,156. Tavanı 0,02 olan (10; 0,11)'den α = 0,05 ile başlayan koşu ise on adıma varmadan patlıyor. Kayıtta NaN görünce ilk öğrenme oranından bu yüzden şüphelenirsin; tek şüpheli o değildir, sıfırın logaritması da aynı satırı yazdırır.

Büyük bir ağda Hessian'ın tamamı yazılamaz. En büyük özdeğeri ise matris hiç kurulmadan, gradyanın küçük oynatmalarla nasıl değiştiğine tekrar tekrar bakılarak kestirilebilir. Jeremy Cohen ve arkadaşlarının ICLR 2021'de sunduğu çalışma bunu eğitim boyunca ölçtü. Bütün veriyle yapılan gradyan inişinde en büyük eğrilik 2/α'ya kadar yükseliyor, hemen üstünde dolanıyor ve kayıp kısa vadede inip çıksa da uzun vadede düşmeyi sürdürüyor.

## Her yöne kendi adımı

Tek öğrenme oranı yatık yönü süründürüyorsa her parametreye kendi adımını vermek akla yakın. Eğriliği ölçmeden bunun için kullanılabilecek ipucu, eşit uzaklıkta dik yönün gradyanının daha büyük olmasıdır. John Duchi, Elad Hazan ve Yoram Singer'ın JMLR'de 2011'de yayımladığı AdaGrad her parametrenin adımını, o parametrenin geçmiş gradyanlarının karelerinin toplamının kareköküne böler. Eğimi büyük olan yavaşlar, küçük olan hızlanır.

Vadi eksenlere paralelse bu bölme eğriliği siler. (20; 1)'den öğrenme oranı 5 ile yaptığımız koşularda AdaGrad uzaklığın yüzde birine κ 20 iken de 1.000 iken de 27 adımda indi. Aynı vadiyi 45 derece çevirince sayılar 65 ve 4.058 oldu. Eğik vadide dik yön iki parametrenin karışımıdır ve tek tek bakan yöntem onu göremez.

AdaGrad'ın kusuru, toplamın hiç azalmaması ve adımların zamanla sıfıra sürünmesiydi. Çözüm toplam yerine üstel ortalama almak oldu: her adımda eski değerin örneğin 0,9'u kalır, yeni değerin 0,1'i eklenir, eskiler giderek unutulur. Diederik Kingma ve Jimmy Ba'nın ICLR 2015'te sunduğu **Adam** her parametre için böyle iki ortalama tutar. Gradyanın ortalaması momentumdur, yönü verir. Gradyanın karesinin ortalaması yayılımı, yani tipik büyüklüğü verir. Kural şu: adım = öğrenme oranı × (gradyanın ortalaması ÷ karesinin ortalamasının karekökü). Bu bölene **uyarlamalı payda** diyeceğiz.

Çalışmanın önerdiği değerler öğrenme oranı için 0,001, iki ortalama için 0,9 ve 0,999. Büyük dil modellerinde ikinci katsayı daha küçük olabiliyor: GPT-3'teki 0,95, ölçeği kabaca son bin adım yerine son yirmi adıma göre ayarlar.

İlk adımı gradyanı 10 olan bir parametrede izleyelim. Ortalamalar sıfırdan başlar: gradyanın ortalaması 0,1 × 10 = 1, karesininki 0,001 × 100 = 0,1. İkisi de düşük çıktığı için Adam birinciyi 0,1'e, ikinciyi 0,001'e bölerek düzeltir ve 10 ile 100 bulur. Adım 0,001 × 10 ÷ √100 = 0,001. Gradyan 0,001 olsaydı bölüm yine 1 çıkardı. **İlk adımda gradyanı sıfır olmayan hemen her parametre öğrenme oranı kadar oynar**, 0,001 olan da 10 olan da.

![İki panel. Solda Adam'ın ilk adımı, öğrenme oranı 0,001 iken: gradyan 0,001 için gradyan inişi 0,00000100, Adam 0,00099999 oynatır; gradyan 10 için gradyan inişi 0,01000000, Adam 0,00100000. Gradyan inişinde 10.000 kat fark var, Adam'da yok. Sağda değeri 1,0 olan iki ağırlığın bir adımda ne kadar küçüldüğü, öğrenme oranı 0,001 ve sönüm katsayısı 0,01 iken: payda 10 ise kayba ceza yolunda 1,0 × 10⁻⁶, payda 0,1 ise 1,0 × 10⁻⁴; ayrık sönümde ikisi de 1,0 × 10⁻⁵. Altta, kayba yazılan cezanın paydadan geçtiği, ayrık sönümün paydanın dışında kaldığı yazılı.](assets/adamin-iki-duzeltmesi.svg "Şekil 4 — Adam ne yapıyor, AdamW neyi ayırıyor")

Şekil 4'ün sol panelinde gradyan inişinin iki adımı arasında on bin kat fark varken Adam'da fark yok; 0,00099999'daki eksik, payda sıfır olmasın diye eklenen 10⁻⁸'den geliyor. Sonraki adımlarda ortalamalar birden çok gradyan görür ve sonuç değişir. Gradyanı her adımda +1, −1 diye dönen parametrenin ortalaması sıfıra yaklaşır, karelerinin ortalaması 1'de kalır ve adımı 0,001'den 0,00005'e iner. Gradyanı küçük ama hep aynı işaretli olan ise tam adım atar. Adam'ın adımını eğimin büyüklüğünden çok tutarlılığı belirler.

Bu, ters gradyanın en hızlı yön oluşuyla çelişmez. Orada adımın boyunu alışılmış uzunlukla ölçmüştük. "Hiçbir parametre şu kadardan çok oynamasın" diye ölçersen en hızlı yön, her parametreyi eğiminin işaretine göre sınıra kadar itmektir. (2; 1) noktasında, sınır 1 iken bu adım −22 verir; ters gradyanın aynı sınıra sığan hâli −20,2'de kalır. Stephen Boyd ve Lieven Vandenberghe'nin kitabı en dik inişi bu yüzden seçilen ölçüye göre tanımlar. Adam'ın ilk adımı bu ikinci ölçünün en hızlı yönüdür.

Adam'ın dil modellerinde gradyan inişini neden geçtiği, sık öne sürülen bir açıklamada gradyan gürültüsüne, arada gelen çok büyük sapmalara bağlanıyordu. Frederik Kunstner ve arkadaşları ICLR 2023'te bunu sınadı: her adımda bütün veri kümesini kullanıp gürültüyü ortadan kaldırdılar ve fark **kapanmadı**, hatta açıldı. Aynı ekibin NeurIPS 2024 çalışması dilin kendisine baktı. Metinde örneklerin çoğu seyrek geçen kelimelerden gelir; gradyan inişi sık kelimelerin kaybını düşürürken seyreklerinkini çok yavaş indiriyor, Adam ikisinde de ilerliyor. Yazarlar bunun tek neden olduğunu öne sürmüyor.

Uyarlamalı paydanın kendi tuzağı da var. Sashank Reddi, Satyen Kale ve Sanjiv Kumar ICLR 2018'de, Adam'ı öneren 2015 çalışmasının yakınsama kanıtındaki hatayı gösterdi ve tek parametreli bir karşı örnek verdi. Gradyan her üç adımda bir +3, öbür iki adımda −1 olsun. Toplam +1'dir, yani parametre azalmalıdır. Kare ortalamasının belleği çok kısa tutulursa (ikinci katsayı 0,1, momentum kapalı) +3 kendi büyüklüğüne bölünür ve doğru yönde, öğrenme oranının 1,05 katı bir adım verir; iki −1'in ters yöndeki adımları toplam 1,73 katıdır. Adam yanlış uca yürür. Olağan 0,9 ve 0,999 bu problemi doğru çözüyor, denedik. Ama çalışma, uygulamada kullanılan türden her sabit katsayı çifti için onu yanıltan başka bir problem kurulabileceğini kanıtlıyor.

Peki hangisini seçmeli? Robin Schmidt, Frank Schneider ve Philipp Hennig'in ICML 2021'deki karşılaştırması on beş yaygın eniyileyiciyi 50.000'den fazla koşuyla sınadı. Hiçbiri bütün görevlerde açık ara önde değildi; sonraki yöntemler Adam'ı tutarlı biçimde geçemiyordu. Birkaç eniyileyiciyi varsayılan ayarlarıyla denemek, birinin ayarlarını uzun uzun aramakla aşağı yukarı aynı sonucu verdi. Aralık 2026 itibarıyla bu tabloyu zorlayanlar, parametrelere tek tek bakmak yerine bir ağırlık matrisini bütün olarak ele alan Shampoo ve Muon gibi yöntemler. AlgoPerf yarışmasında Shampoo, sekiz görevin ortalamasında Adam türü bir yöntemden yaklaşık yüzde 28 daha hızlı eğitti; bir trilyon parametreli Kimi K2 de Muon'un bir sürümüyle ön eğitildi.

## Kayba yazılan ceza ile sönüm aynı şey değil

Ağırlıkları küçük tutmak için ya kayba ağırlığın karesiyle orantılı bir ceza eklersin ya da her adımda ağırlığı doğrudan biraz küçültürsün. 8\. makalede bu iki yolun Adam'da ayrıldığını söylemiştik; hesabı şöyle.

Ceza ½ × 0,01 × w² ise eğimi 0,01 × w olur. Ağırlık 1, kaybın kendi gradyanı 0,3, öğrenme oranı 0,1 olsun. Sıradan gradyan inişinde cezalı yol 1 − 0,1 × (0,3 + 0,01) = 0,969 verir. Ağırlığı önce 1 − 0,1 × 0,01 = 0,999 ile çarpıp sonra 0,1 × 0,3 çıkarmak da 0,969 verir. İki yol aynıdır. Uyarlamalı bir eniyileyicide ayrılırlar, çünkü **cezanın gradyanı da uyarlamalı paydadan geçer**.

Şekil 4'ün sağ paneli iki ağırlığı karşılaştırıyor. İkisinin de değeri 1,0, öğrenme oranı 0,001, sönüm katsayısı 0,01; birinin gradyanları büyük ve paydası 10, öbürününki 0,1. Kayba ceza yazınca birinci ağırlık bir adımda 0,001 × 0,01 ÷ 10 = 10⁻⁶ küçülür, ikincisi 0,001 × 0,01 ÷ 0,1 = 10⁻⁴. Arada yüz kat var: gradyanı büyük olan ağırlık cezadan kaçıyor. AdamW küçültmeyi bölmenin dışında yapar ve ikisi de 10⁻⁵ küçülür; bu yola ayrık sönüm denir.

Ilya Loshchilov ve Frank Hutter'ın ICLR 2019'da sunduğu çalışma bu ayrımı yaptı ve iki sonuç bildirdi. Sönüm katsayısı ile öğrenme oranı birbirinden çok daha bağımsız ayarlanabiliyor; Adam da görüntü görevlerinde, o güne dek gerisinde kaldığı momentumlu gradyan inişiyle yarışır hâle geliyor.

## Çizelgelerin gerekçesi

8\. makalede öğrenme oranının kısa bir ısınmayla yükselip uzun bir sönümle indiğini gördük. Sönümün nedeni gürültüdür. 2\. makalede her adımda rastgele tek bir eve baktığımızda w 2,00 ile 2,33 arasında oynayıp duruyordu, çünkü ilk iki ev onu 2'ye, üçüncüsü 7/3'e çekiyordu. O koşuyu uzattık: α = 0,05 ile dipten tipik sapma 0,10, α dörtte birine inince 0,04. Örnekler çelişmiyorsa bu sorun doğmaz; üçüncü evin fiyatı 7 yerine 6 olsaydı üç ev de w = 2 isterdi ve sabit adım tam oraya otururdu. Bu gerekçe oranın küçülmesini açıklar, eğrinin neden kosinüs seçildiğini açıklamaz.

Isınmanın iki dayanağı var. Birincisi payda: ilk adımda tek bir gürültülü gradyan bile tam adım attırır. Liyuan Liu ve arkadaşları ICLR 2020'de paydanın başta, az örnek yüzünden, sorun yaratacak kadar oynak olduğunu gösterdi. İkincisi eğrilik: ağ eğitime dik bir yerde başlamış olabilir, orada tavan alçaktır. Justin Gilmer ve arkadaşlarının 2021 tarihli ön çalışması, başarılı ısınma ayarlarının koşuyu yüksek eğrilikli bölgeden daha yatık, daha büyük adım kaldıran bir bölgeye geçirdiğini ölçtü.

Yığını büyütmek gürültüyü azaltıp daha büyük bir adıma yer açar, ama eğriliğin tavanını yükseltmez. Priya Goyal ve arkadaşları 2017 tarihli, hakemli olmayan çalışmalarında öğrenme oranını yığınla doğru orantılı büyüttü ve büyük yığınlı koşuları kademeli bir ısınmayla başlattı. ImageNet'te hata 256 örneklik yığınla yüzde 23,60, 8.192 ile 23,74 (ısınmasız 24,84), 65.536 ile 33,96 oldu.

**Gradyan kırpma** (gradient clipping) da tavanla ilgilidir. Gradyanın uzunluğu bir eşiği aşarsa yönü korunur, boyu eşiğe indirilir: (2; 20) gradyanı 1 eşiğiyle (0,0995; 0,9950) olur ve α = 0,1 ile atılan adımın boyu 2,01'den 0,1'e düşer. Jingzhao Zhang ve arkadaşlarının ICLR 2020 çalışması bunun neden işe yaradığına bir açıklama getiriyor. Dil modeli eğitiminde gradyan büyüdükçe eğrilik de büyüyor, yani uzun gradyan geldiği anda tavan alçalmış oluyor. Adımı o anda kısaltmak tavanın altında kalmaya yardım eder. Aynı ilişki bir görüntü sınıflandırma ağının olağan eğitiminde görülmedi.

## Yüzeyin biçimini hangi cetvel ölçüyor

Eğriliğin genellemeyle de ilgisi olabilir mi? Nitish Shirish Keskar ve arkadaşları ICLR 2017'de, büyük yığınla eğitilen modellerin test başarısının küçük yığınla eğitilenlerden yüzde 5'e varan ölçüde düştüğünü ölçtü ve bunu inilen dibin **keskinliğine** bağladı: büyük yığın keskin, küçük yığın düz bir dibe iniyordu. Sezgi şöyle: yeni verinin kayıp yüzeyi eğitiminkine benzer ama tam üstüne oturmaz. Dip 0,1 kaymışsa kayıp ½ × λ × 0,01 artar; λ = 1 iken 0,005, λ = 100 iken 0,5.

Laurent Dinh ve arkadaşları ICML 2017'de bu sezginin dayandığı ölçüyü sarstı. ReLU artı bir çarpanı olduğu gibi geçirir; bir katmanı 10 ile çarpıp sonrakini 10'a bölersen ağın çıktısı hiçbir girdide değişmez. Arka arkaya iki ağırlıkta bu, (1; 1) yerine (10; 0,1) yazmaktır. Çarpım ikisinde de 1, fonksiyon aynı, görülmemiş veride verilecek cevaplar da aynı. Ama ½(ab − 1)² kaybının en büyük eğriliği birincide 2, ikincide 100. Aynı fonksiyonu bu yolla istediğin kadar keskin bir dibe taşıyabilirsin.

O yazımda yürüyen eniyileyici için eğrilik yine gerçektir: (1; 1)'de tavan 1, (10; 0,1)'de 0,02, yani ellide biri. Farklı yazılmış iki ağdan hangisinin daha iyi genelleyeceğini ise ham keskinlik söylemez. "Bu model daha düz bir dibe indi" cümlesi, düzlüğün ağırlıkların ölçeğinden nasıl arındırıldığı söylenmeden bilgi taşımaz.

Hao Li ve arkadaşlarının NeurIPS 2018 çalışması arındırmanın işe yaradığını gösteriyor. Dibin çevresini rastgele yönlerde yoklayıp çizdiler. Yönler ağırlıkların kendi boyuna göre ölçeklenmediğinde düzlük ile genelleme arasında tutarlı bir ilişki çıkmadı; ölçeklendiğinde keskinlik genelleme hatasıyla iyi örtüştü.

### Sırada ne var

Azalttığımız şey hep eldeki örneklerin kaybıydı. 94\. makalede bunun gerçek dağılımın değil, ampirik dağılımın kaybı olduğunu görmüştük. Bir sonraki makale bu iki kaybın neden ayrıldığını ve modelin büyüklüğünün aradaki açığı neden tek başına açıklayamadığını soruyor.

## Kaynakça

- Polyak, B. T. (1964). *Some methods of speeding up the convergence of iteration methods*. USSR Computational Mathematics and Mathematical Physics 4(5), 1–17. [Bağlantı](https://doi.org/10.1016/0041-5553%2864%2990137-5)
- Bottou, L., Curtis, F. E. & Nocedal, J. (2018). *Optimization Methods for Large-Scale Machine Learning*. SIAM Review 60(2), 223–311. [Bağlantı](https://arxiv.org/abs/1606.04838)
- Cohen, J. M., Kaur, S., Li, Y., Kolter, J. Z. & Talwalkar, A. (2021). *Gradient Descent on Neural Networks Typically Occurs at the Edge of Stability*. ICLR 2021. [Bağlantı](https://arxiv.org/abs/2103.00065)
- Duchi, J., Hazan, E. & Singer, Y. (2011). *Adaptive Subgradient Methods for Online Learning and Stochastic Optimization*. Journal of Machine Learning Research 12, 2121–2159. [Bağlantı](https://www.jmlr.org/papers/v12/duchi11a.html)
- Kingma, D. P. & Ba, J. (2015). *Adam: A Method for Stochastic Optimization*. ICLR 2015. [Bağlantı](https://arxiv.org/abs/1412.6980)
- Brown, T. B. ve ark. (2020). *Language Models are Few-Shot Learners*, Ek B. NeurIPS 2020. [Bağlantı](https://arxiv.org/abs/2005.14165)
- Boyd, S. & Vandenberghe, L. (2004). *Convex Optimization*, §9.3–9.4, s. 466–484. Cambridge University Press. [Bağlantı](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf)
- Kunstner, F., Chen, J., Lavington, J. W. & Schmidt, M. (2023). *Noise Is Not the Main Factor Behind the Gap Between SGD and Adam on Transformers, but Sign Descent Might Be*. ICLR 2023. [Bağlantı](https://openreview.net/forum?id=a65YK0cqH8g)
- Kunstner, F., Yadav, R., Milligan, A., Schmidt, M. & Bietti, A. (2024). *Heavy-Tailed Class Imbalance and Why Adam Outperforms Gradient Descent on Language Models*. NeurIPS 2024. [Bağlantı](https://arxiv.org/abs/2402.19449)
- Reddi, S. J., Kale, S. & Kumar, S. (2018). *On the Convergence of Adam and Beyond*. ICLR 2018. [Bağlantı](https://openreview.net/forum?id=ryQu7f-RZ)
- Schmidt, R. M., Schneider, F. & Hennig, P. (2021). *Descending through a Crowded Valley — Benchmarking Deep Learning Optimizers*. ICML 2021, PMLR 139, 9367–9376. [Bağlantı](https://proceedings.mlr.press/v139/schmidt21a.html)
- Kasimbeg, P. ve ark. (2025). *Accelerating Neural Network Training: An Analysis of the AlgoPerf Competition*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2502.15015)
- Kimi Team (2025). *Kimi K2: Open Agentic Intelligence*. Hakemli olmayan teknik rapor. [Bağlantı](https://arxiv.org/abs/2507.20534)
- Loshchilov, I. & Hutter, F. (2019). *Decoupled Weight Decay Regularization*. ICLR 2019. [Bağlantı](https://openreview.net/forum?id=Bkg6RiCqY7)
- Liu, L., Jiang, H., He, P., Chen, W., Liu, X., Gao, J. & Han, J. (2020). *On the Variance of the Adaptive Learning Rate and Beyond*. ICLR 2020. [Bağlantı](https://arxiv.org/abs/1908.03265)
- Gilmer, J. ve ark. (2021). *A Loss Curvature Perspective on Training Instability in Deep Learning*. Ön çalışma (arXiv:2110.04369). [Bağlantı](https://arxiv.org/abs/2110.04369)
- Goyal, P., Dollár, P., Girshick, R., Noordhuis, P., Wesolowski, L., Kyrola, A., Tulloch, A., Jia, Y. & He, K. (2017). *Accurate, Large Minibatch SGD: Training ImageNet in 1 Hour*. Hakemli olmayan ön çalışma (arXiv:1706.02677). [Bağlantı](https://arxiv.org/abs/1706.02677)
- Zhang, J., He, T., Sra, S. & Jadbabaie, A. (2020). *Why Gradient Clipping Accelerates Training: A Theoretical Justification for Adaptivity*. ICLR 2020. [Bağlantı](https://openreview.net/forum?id=BJgnXpVYwS)
- Keskar, N. S., Mudigere, D., Nocedal, J., Smelyanskiy, M. & Tang, P. T. P. (2017). *On Large-Batch Training for Deep Learning: Generalization Gap and Sharp Minima*. ICLR 2017. [Bağlantı](https://openreview.net/forum?id=H1oyRlYgg)
- Dinh, L., Pascanu, R., Bengio, S. & Bengio, Y. (2017). *Sharp Minima Can Generalize For Deep Nets*. ICML 2017, PMLR 70, 1019–1028. [Bağlantı](https://proceedings.mlr.press/v70/dinh17b.html)
- Li, H., Xu, Z., Taylor, G., Studer, C. & Goldstein, T. (2018). *Visualizing the Loss Landscape of Neural Nets*. NeurIPS 2018. [Bağlantı](https://papers.nips.cc/paper_files/paper/2018/hash/a41b3bb3e6b050b6c9067c67f663b915-Abstract.html)
