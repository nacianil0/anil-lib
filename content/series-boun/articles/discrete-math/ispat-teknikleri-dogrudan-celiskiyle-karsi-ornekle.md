---
article_id: article_402c5768-db61-4d1a-a76c-17cc4aeaa531
title: "İspat Teknikleri: Doğrudan, Çelişkiyle, Karşı Örnekle"
slug: ispat-teknikleri-dogrudan-celiskiyle-karsi-ornekle
category: discrete-math
level: intermediate
reading_order: 3
summary: "n² çiftse n de çift midir? Aynı iddiaya doğrudan, karşıt tersinden, durumlara bölerek ya da çelişkiyle yaklaşmanın ne zaman işe yaradığını, çözülmüş örnekler ve bozulan ispatlar üzerinden gösterir."
tags:
  - ispat
  - dogrudan-ispat
  - celiskiyle-ispat
  - karsi-ornek
  - kok-iki
content_hash: sha256:bf076b9c0a1eca7706b55d3830dcff1fbacd1878536c709cba5256c0b2915bc6
classification_version: 1
classification_batch: 0
revised_at: "2026-12-24"
revision_note: "Düzeldi: durumlar örtüşebilir; kesrin sadeliği varsayım değildir; n² çiftse n çift iddiasının doğrudan ispatı da vardır; sonsuz sayıda durum için tümevarım şart değildir."
---
## Mantıktan ispata

n² çift olsun; n'nin de çift olduğunu göstermen isteniyor. n² = 2m yazıp kök alınca elinde n = ±√(2m) kalıyor ve bundan n'nin çift olup olmadığı okunmuyor. Tıkanacağını ilk satırı yazmadan nasıl görürdün?

Koşuldan başlamak zorunda da değilsin: bir iddiayı, ona denk olan başka bir cümleyi göstererek de ispatlayabilirsin. **Karşıt tersiyle ispat (proof by contrapositive)** p → q ≡ ¬q → ¬p denkliğini kullanır. **Karşı örnekle (counterexample)** çürütme de ¬∀x P(x) ≡ ∃x ¬P(x) denkliğinin uygulamasıdır: "her" diyen iddiayı yıkmak için onu bozan bir x göstermek yeter.

## İspat nedir, ne değildir

**İspat (proof)**, kabul edilmiş tanım ve sonuçlardan başlayan, her adımı öncekilerden geçerli bir çıkarımla gelen ve iddiada biten sonlu bir akıl yürütmedir. İspatlamadan kabul edilen temel cümlelere aksiyom (axiom) denir. Neyi ispatsız kullandığını yazarsan okuyan, gerekçenin nerede başladığını görür.

Durumları tek tek denemek, geride denenmemiş durum kalmıyorsa ispattır. Karşıt tersin denkliğini dört satırlık doğruluk tablosuyla göstermek bu yüzden geçerlidir: p ile q'nun alabileceği başka değer yoktur. Tam sayılarda ise yüz değer de denesen bir milyon değer de denesen, geride denenmemiş sonsuz tanesi kalır.

Sonsuz durumu birden kapsamak için hangisi olduğunu söylemediğin, rastgele (arbitrary) bir n alırsın ve onun hakkında yalnız iddianın verdiği bilgiyi kullanırsın. O n'nin başka hiçbir özelliğine dayanmadıysan, akıl yürütme aynı koşulu sağlayan her n için kelimesi kelimesine geçer.

Kitaplarda ve soru metinlerinde ispatın çevresinde dört ad görürsün; aralarındaki çizgi kesin değildir. **Teorem (theorem)** ispatlanmış önemli bir iddiadır. **Lemma** başka bir ispatta kullanılmak üzere ispatlanmış yardımcı iddiadır. **Sonuç (corollary)** bir teoremden hemen çıkan iddiadır; p → q'daki sonuçla karıştırma. **Sanı (conjecture)** ise doğru olduğu düşünülen, ama ne ispatı ne karşı örneği bulunmuş iddiadır. Bazı kitaplar buna varsayım da der; burada "varsayım", ispatın içinde doğru sayıp yola çıktığın cümledir.

## Strateji seçimi

Başlayacağın cümleyi tanımlar ele verir. p'yi, ¬q'yu ve iddianın değillemesini birer satır aç. Hangisi eline, üstünde işlem yaparak hedefe yürüyebileceğin bir eşitlik ya da nesne veriyorsa oradan başla.

Girişteki örnekte p, yani "n² çift", sana n² = 2m verir; ¬q, yani "n tek", n = 2k + 1 verir. İlkinden n'ye inmek için kök, ikincisinden n²'ye çıkmak için kare alman gerekir. (2k + 1)² açılıp düzenlenir ve tam sayı kalır; √(2m) açılmaz.

Şekil 1 bu ölçütü sıraya koyuyor. En başta birkaç değer denemek var, çünkü ucuzdur ve yanlış bir iddiayı ispatlamaya uğraşmaktan kurtarır.

![Üç soruluk bir akış. Küçük ve sınır değerler iddiayı bozuyorsa karşı örnek bulunmuştur, iddia yanlıştır. Bozmuyorsa p'nin tanımı açılır; q'ya götüren bir eşitlik varsa doğrudan ispat yapılır, örneği n tekse n² tek. Yoksa ¬q'nun tanımı açılır; ¬p'ye götüren bir eşitlik varsa karşıt tersiyle ispat yapılır, örneği n² çiftse n çift. O da yoksa iddianın değillemesi varsayılır, p → q için p ve ¬q birlikte alınır ve çelişkiyle ispat yapılır, örneği √2 rasyonel değil.](assets/ispat-strateji-akisi.svg "Şekil 1 — Strateji seçimi: hangi tekniği ne zaman denemeli")

Üç teknik de aynı iddiayı ispatlar, aralarındaki fark yalnızca **kolaylıktır**. Bir başlangıç tıkanırsa öbürüne geçersin; tıkanman iddianın yanlış olduğunu göstermez. Açtığın cümlelerin hiçbiri yetmiyorsa evreni durumlara bölersin, her durum sana ayrı bir eşitlik verir.

İddia p ↔ q biçimindeyse, yani "p ancak ve ancak q ise" (if and only if, kısaca iff) diyorsa, akış iki kez çalıştırılır. Çift koşullu önerme (p → q) ∧ (q → p) ile denktir: ikisi de tam olarak p ile q aynı değeri aldığında doğrudur. Bu yüzden iki yönün **ayrı ayrı** ispatlanması gerekir ve iki yön farklı teknik isteyebilir. "n çifttir, ancak ve ancak n² çiftse" iddiasında bir yön tek satırlık hesaptır: (2k)² = 2(2k²). Öbür yön girişteki iddiadır ve karşıt tersiyle gider. Soruda "ancak ve ancak" görünce kâğıda (⇒) ve (⇐) diye iki başlık aç. Tek yönü gösterirsen iddianın yalnız yarısını ispatlamış olursun.

"Gerek" ve "yeter" sözcükleri de yön bildirir. p, q için yeter koşulsa (sufficient) p → q, gerek koşulsa (necessary) q → p doğrudur. 4'e bölünmek çift olmak için yeter ama gerek değildir: 6 çifttir, 4'e bölünmez. "Gerek ve yeter koşul" ise iki yönü birden ister.

## Doğrudan ispat

**Doğrudan ispatta (direct proof)** p → q iddiası için p'nin doğru olduğunu varsayarsın ve tanımları kullanarak q'ya yürürsün. Bunu yaparken p'nin gerçekten doğru olduğunu öne sürmüş olmazsın. p yanlışsa koşullu zaten doğrudur; onu bozabilecek tek durum, p doğruyken q'nun yanlış olmasıdır. p'nin doğru olduğu yerde q'nun da doğru çıktığını gösterdiğinde o tek durum ortadan kalkar.

Örnekler iki tanıma dayanıyor. k bir tam sayı olmak üzere, n = 2k diye yazılabilen tam sayı çift, n = 2k + 1 diye yazılabilen tam sayı tektir. 2'ye bölünce kalan ya 0 ya 1 olduğundan her tam sayı bu ikisinden tam olarak biridir.

**İddia.** n bir tam sayı ve n tekse, n² de tektir.

**İspat.** n tek olsun. Tanım gereği n = 2k + 1 olacak biçimde bir k tam sayısı vardır. O hâlde

n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1.

2k² + 2k bir tam sayı olduğundan n², "2 çarpı bir tam sayı artı 1" biçimindedir; yani tektir.

**Savunma.** İspatın her adımı tanımdan çıkıyor ve hiçbir yerde n hakkında ek bir varsayım yapılmadı; dolayısıyla iddia bütün tek tam sayılar için geçerlidir. Sayısal bir kontrol de yapalım: n = 7 için k = 3, n² = 49 = 2·24 + 1. Uyuyor. Ama unutma, bu kontrol ispatın parçası değil, yalnızca hata avıdır.

Doğrudan ispatın anahtarı neredeyse her zaman **tanımı açmaktır**. "n tektir" cümlesinin karesini alamazsın; "n = 2k + 1 olacak biçimde bir k tam sayısı vardır" yazınca alabilirsin.

## Karşıt tersiyle ispat

Bazen p'den q'ya yürümek zordur ama ¬q'dan ¬p'ye yürümek kolaydır. Mantık makalesindeki denklik sayesinde ikisi aynı şeydir.

**İddia (Lemma).** n bir tam sayı ve n² çiftse, n de çifttir.

n² = 2m'den kök almak seni girişteki yere getirir. Doğrudan bir yol yine de var, sonraki bölümün sonunda; onu bulmak bir fikir ister. Karşıt ters ise yalnız tanımı açmayı ister.

**Karşıt ters.** n çift değilse, n² de çift değildir. Çift olmayan her tam sayı tek olduğuna göre bu şu demektir: n tekse n² tektir.

Bu, az önce ispatladığımız iddianın ta kendisi. Dolayısıyla lemma ispatlanmıştır. "Çift değil" sözüyle hesap yapamazdın; onun yerine "tek" deyip n = 2k + 1 yazabildin.

**Savunma.** p → q ile ¬q → ¬p bütün doğruluk değerlerinde aynı sütunu üretir, bu yüzden birini ispatlamak diğerini ispatlamaktır. İkisini de aynı tek durum, p'nin doğru ve q'nun yanlış olması bozar. Karşıtı olan "n çiftse n² çifttir" de doğrudur, ama ayrı bir iddiadır ve onu ispatlamak lemmayı ispatlamaz. Karşıtı bozan durum başkadır: q doğru, p yanlış. 4'e bölünme örneğinde bir yönün doğru, öbürünün yanlış çıkması bundandı.

## Durum ayrımıyla ispat

**Durum ayrımı (proof by cases)**, evreni birlikte kapsayan durumlara bölüp her birinde aynı sonuca varmaktır. Dayandığı denklik şudur: (p₁ ∨ p₂) → q ≡ (p₁ → q) ∧ (p₂ → q). İki seçenekten hangisinin tuttuğunu bilmesen de, ikisi de q'ya götürüyorsa bilmen gerekmez.

**Problem.** Her n tam sayısı için n² + n ifadesinin çift olduğunu göster.

**Strateji.** İddia n hakkında hiç bilgi vermiyor, açacak bir tanım yok. Bölmek bilgi üretir: n çiftse n = 2k, tekse n = 2k + 1 yazabilirsin. Her durumda ifadeyi "2 çarpı bir tam sayı" biçimine sokmayı hedefle.

**Adımlar.** Birinci durumda n çift olsun: n = 2k. O hâlde n² + n = 4k² + 2k = 2(2k² + k) ve parantez içi tam sayıdır, yani ifade çifttir. İkinci durumda n tek olsun: n = 2k + 1. O hâlde

n² + n = (4k² + 4k + 1) + (2k + 1) = 4k² + 6k + 2 = 2(2k² + 3k + 1),

ve yine parantez içi tam sayıdır.

**Savunma.** Her tam sayı ya çift ya tek olduğundan iki durum birlikte bütün tam sayıları kapsar; iddia her n için gösterilmiştir. Şart yalnız kapsamaktır. Durumlar örtüşürse ispat bozulmaz, iki duruma birden düşen n iki kez ispatlanmış olur: a ≥ b ve b ≥ a diye bölersen a = b ikisine de düşer ve bunun bir zararı yoktur. Dışarıda tek bir n kalırsa ispat eksiktir. İspatı bitirince dışarıda kalan bir n var mı diye bak.

Bu ispatın daha kısa bir yolu da vardır: n² + n = n(n + 1) çarpanlarına ayrılır; ardışık iki tam sayıdan biri mutlaka çifttir, dolayısıyla çarpım çifttir. Çiftlik lemmasının doğrudan ispatı da buradan gelir. n² çiftse n = (n² + n) − n² iki çift sayının farkıdır, yani çifttir. Kısa, ama n² + n'yi araya sokmayı akıl etmen gerekiyordu.

## Çelişkiyle ispat

**Çelişkiyle ispatta (proof by contradiction)** ispatlamak istediğin iddianın **değillemesini** varsayarsın ve oradan imkânsız bir sonuca, örneğin hem doğru hem yanlış olması gereken bir cümleye varırsın. Attığın her adım geçerliyse gösterdiğin şey şudur: iddia yanlış olsaydı imkânsız bir şey doğru olurdu. Bu olamayacağına göre iddia yanlış olamaz. Bunun için zincirde değillemeden başka dayanaksız cümle kalmamalıdır; kalırsa çelişkinin suçlusu o da olabilir.

**İddia.** √2 rasyonel bir sayı değildir.

**Strateji.** Rasyonel (rational) olmak, a ve b tam sayı, b sıfırdan farklı olmak üzere a / b diye yazılabilmektir. İddia bir şeyin olmadığını söylüyor: hiçbir kesir √2'ye eşit değil. Olmayan bir kesirle işlem yapamazsın. Değillemesi ise eline bir kesir verir, √2 = a / b. Bir şeyin var olmadığını söyleyen iddialarda çoğu zaman çelişkiyle başlamanın nedeni budur.

İspat, önceden bildiğimiz iki şeyi kullanacak. Biri çiftlik lemması. Öbürü her kesrin sadeleştiği: payı ve paydayı en büyük ortak bölenlerine bölersen, 1'den büyük ortak böleni kalmayan eşit bir kesir elde edersin. Bu √2 hakkında bir varsayım değildir, bütün kesirler için doğrudur. Şekil 2'de ikisi zincire yandan bağlanıyor; çelişkiden çıkan ok ise tek dayanaksız cümleye dönüyor.

![Dayanağı olmayan tek cümle diye işaretlenmiş √2 = a / b varsayımından aşağı inen zincir: a² = 2b², yani a² çift; a çift, a = 2k; b² = 2k², b de çift; çelişki, a / b sade değil; √2 rasyonel değildir. Yandan iki dayanak bağlanıyor: ispatlı lemma, n² çiftse n çift, a ve b'nin çift olduğu adımlara; her kesrin sadeleştiği olgusu çelişkiye. Çelişkiden çıkan bir ok baştaki varsayıma geri dönüyor.](assets/kok-iki-celiski-zinciri.svg "Şekil 2 — Çelişkiyle ispatın iskeleti: kök 2 örneği")

**İspat.** √2 rasyonel olsun. O hâlde √2 = a / b olacak biçimde, b sıfırdan farklı ve 1'den büyük ortak böleni olmayan a ve b tam sayıları vardır; kesri baştan sade seçtik.

İki tarafın karesini al: 2 = a² / b², yani a² = 2b².

Sağ taraf 2'nin katı olduğundan a² çifttir. Lemma gereği a çifttir; yani a = 2k olacak biçimde bir k tam sayısı vardır.

Bunu yerine koy: (2k)² = 2b², yani 4k² = 2b², yani b² = 2k².

Aynı gerekçeyle b² çifttir, dolayısıyla b de çifttir.

Şimdi 2, a'yı da b'yi de bölüyor. Oysa a ile b'nin 1'den büyük ortak böleni yoktu. Çelişki.

Suçlu sadelik olamaz, çünkü her kesir sadeleşir. Lemma da olamaz, onu ispatladık. Geriye dayanağı olmayan tek cümle kalıyor: "√2 bir kesre eşittir." Düşen odur; √2 rasyonel değildir. Rasyonel olmayan gerçel sayılara irrasyonel (irrational) denir.

**Savunma.** İspatı taşıyan, çiftlik lemmasının iki kez kullanılmasıdır; lemma olmadan "a² çift, öyleyse a çift" adımı boşlukta kalır. Kâğıda ya iki satırlık ispatını ya da "karşıt tersi: tek sayının karesi tektir" notunu ekle, yoksa ispat yarım kalır.

Bir iddiayı daha sade ispatlayabiliyorken çelişkiye sarmak, ispatı okunması zor hâle getirir. p → q'yu çelişkiyle ispatlarken p ile ¬q'yu birlikte varsayarsın; bitirince ikisini de gerçekten kullandın mı diye bak. ¬q'yu hiç kullanmadan q'ya vardıysan elindeki doğrudan ispattır. p'yi yalnız son satırda "çelişki" diyebilmek için andıysan karşıt tersiyle ispattır: "n² çift, n tek olsun; n = 2k + 1 ise n² tektir, çelişki" diyen kişi, lemmanın yukarıdaki ispatını yazmış olur. İkisini de sade hâliyle yaz.

## Karşı örnek disiplini

**İddia (yanlış).** Her n doğal sayısı için n² + n + 41 asaldır.

Asal (prime) sayı, 1'den büyük olan ve 1 ile kendisinden başka pozitif böleni bulunmayan tam sayıdır. Bu ifade n = 0, 1, 2, …, 39 için gerçekten asal üretir. Kırk ardışık doğrulama, insanı ikna etmeye fazlasıyla yeter, ama n = 40 için:

40² + 40 + 41 = 1600 + 81 = 1681 = 41².

1681 asal değildir; iddia yıkılmıştır. Aynı kırk hesap "0 ≤ n ≤ 39 için n² + n + 41 asaldır" iddiasının ise eksiksiz ispatıdır.

**Bir örnek ispat değildir, ama bir karşı örnek çürütmedir.** Asimetri niceleyicilerden gelir. "Her" diyen bir iddianın değillemesi "vardır" diyen bir iddiadır, onu göstermeye de tek bir tanık yeter.

**Karşı örnek ararken sınırlara git.** Sıfır, bir, boş küme, tek elemanlı küme, negatif değerler, eşitlik hâlleri. Denemesi ucuzdur ve genel durumu düşünürken gözden kaçan yerler buralardır: "her n doğal sayısı için n² > n" iddiası daha n = 0'da düşer, n = 1'de de.

**Sınırlarda bozulmuyorsa ifadenin yapısına bak.** 41'li iddia küçük sayılarda ayakta kalır. Ama ifadeyi n(n + 1) + 41 diye yaz: n = 40 ya da n = 41 olduğunda n(n + 1) çarpımı 41'in katıdır, dolayısıyla bütün ifade 41'in katı olur ve 41'den büyük olduğu için asal olamaz. İfadenin hangi n'de bölünebilir hâle geleceğini sormak, kırk değeri denemeden karşı örneği verir.

**Karşı örnek bulamamak, iddianın doğru olduğunu göstermez.** Aramayı bıraktığında elinde ya bir karşı örnek ya da bir ispat olmalı; ikisi de yoksa elindeki hâlâ bir sanıdır. Kâğıda nereye kadar gösterdiğini yaz, "her n için" diye bitirme.

## Varlık ispatları: tanık göstermek ya da göstermemek

∃x P(x) biçimindeki bir iddiayı ispatlamanın iki yolu vardır.

**Yapıcı (constructive) ispat**, tanığı açıkça üretir. "Toplamı çift olan iki asal vardır" iddiası için 3 ile 5'i göstermek yeter.

**Yapıcı olmayan (nonconstructive) ispat**, tanığın var olduğunu gösterir ama hangisi olduğunu söylemez. Klasik örnek: irrasyonel a ve b sayıları için a^b'nin rasyonel olabileceğini göstermek. √2'nin irrasyonel olduğunu az önce gösterdik; şimdi √2^√2 sayısını düşün. Bu sayı ya rasyoneldir ya da değildir. Rasyonelse a = b = √2 seçimi iddiayı verir. Rasyonel değilse a = √2^√2 ve b = √2 al; o zaman a^b = (√2^√2)^√2 = √2^2 = 2 olur ve 2 rasyoneldir. Her iki durumda da böyle bir çift vardır, ama hangisi olduğunu bu argüman söylemez.

Bu ayrım bilgisayar mühendisliğinde önemlidir, çünkü yapıcı bir ispat çoğu zaman doğrudan bir algoritma verir; yapıcı olmayan ispat vermez. "1'den büyük her n tam sayısının asal bir böleni vardır" iddiasını al. 2'den başlayıp n'yi bölen ilk sayıyı bul; n kendisini böldüğü için arama en geç n'de biter. Bulduğun sayı asaldır: asal olmasaydı 1'den büyük, kendisinden küçük bir böleni olurdu, o da n'yi böleceği için ona daha önce rastlardın. İspatın kendisi bir döngüdür.

Hesaplamanın sınırlarını anlatan makalede iki tür yan yana gelir: çözülemeyen problemlerin var olduğunu gösteren sayma argümanı yapıcı değildir, adıyla anabileceğin bir örneği ise ikinci bir ispat verir.

## Sık yapılan dört hata

**Döngüsel akıl yürütme (circular reasoning).** İspatlanacak şeyi bir adımda varsaymak. "n² çiftse n çifttir, çünkü n tek olsaydı n² çift olmazdı" cümlesinin ikinci yarısı iddianın karşıt tersidir; tek sayının karesinin tek olduğunu ayrıca göstermediysen aynı şeyi iki kez söylemiş olursun. Yakın bir hata, ispatlanacak cümleden başlayıp doğru bir şeye varmaktır. −1 = 1 cümlesinin iki tarafının karesini alınca 1 = 1 çıkar, ama başlangıç yine yanlıştır.

**Örnekle ispat.** Birkaç değerde doğrulayıp genellemek. n² + n + 41 kırk değerde tuttu, kırk birincide bozuldu.

**Gizli varsayım.** "n / 2 bir tam sayıdır" demek, n'nin çift olduğunu varsaymaktır; söylenmediyse ispat kırıktır. Bölenin sıfır olmadığını, kümenin boş olmadığını ya da kökün gerçel olduğunu söylemeden kullanmak aynı aileden.

**"Açıkça görülüyor ki".** Bu sözü yazdığın yerde dur. Gerekçe tek cümleyse onu yaz, söz gereksizleşir. Gerekçeyi bulamıyorsan ispatın eksik yeri orasıdır.

Dördünün de ortak paydası şu: ispatın bir yerinde, gerekçesi söylenmeyen bir adım vardır. Bunu yakalamanın pratik yolu, ispatı bitirdikten sonra geriye doğru okuyup her cümle için "bu hangi tanımdan ya da hangi önceki adımdan çıkıyor?" diye sormaktır. Cevap veremediğin ilk cümle, ispatının eksik yeridir.

## Mülakatta nasıl görünür

Yazılı sınavda okuyanın aklına gelecek soruyu ispatın kâğıtta cevaplaması gerekir; doktora adayına aynı soruyu sözlüde biri sorabilir. √2 ispatında şu üçüne hazır ol: neden çelişkiyle ispatladın, "kare çiftse sayının kendisi çift" adımını nereden biliyorsun, 2'nin yerine başka bir sayı koyarsan ispat yine yürür mü? İlk ikisini cevapladık: değilleme eline bir kesir veriyordu, ara adım da çiftlik lemmasıydı. Üçüncüsünü okumadan önce √3, √4 ve √8 için kendin dene; her birinde lemmayı "a² 2'nin katıysa a da 2'nin katıdır" diye oku, 2'nin yerine o sayıyı yaz ve cümlenin hâlâ doğru olup olmadığına bak.

**√3.** Lemmanın yerine "a² 3'ün katıysa a da 3'ün katıdır" gerekir. Karşıt tersini iki durumda gösterirsin, çünkü 3'ün katı olmayan a ya 3k + 1 ya 3k + 2'dir. Kareleri 3(3k² + 2k) + 1 ve 3(3k² + 4k + 1) + 1'dir; ikisi de 3'ün katı değildir. Lemma tutar. a² = 3b² eşitliğinde a = 3k yazınca b² = 3k² kalır, 3 ikisini de böler ve çelişki yine gelir. √3 irrasyoneldir.

**√4.** İspat yürümez, zaten yürümemeli, çünkü √4 = 2 rasyoneldir. Kırılan halka lemmadır. a² = 4b² eşitliğinden "a² 4'ün katı" çıkar, ama "a² 4'ün katıysa a da 4'ün katıdır" önermesi yanlıştır: a = 2 için a² = 4 dörde bölünür, a bölünmez.

**√8.** 2'nin yerine 8 yazılan lemma burada da kırılır: a = 4 için a² = 16 sekize bölünür, a bölünmez. Ama √8 = 2√2 irrasyoneldir; 2√2 = a / b olsaydı √2 = a / (2b) de bir kesir olurdu. Çiftlik lemmasını olduğu gibi kullansaydın ispat da yürürdü: a² = 8b² eşitliğinde a = 2k yazınca k² = 2b² kalır, bu da √2'nin eşitliğidir. Çöken bir ispat iddiayı çürütmez, yalnız o yolun kapalı olduğunu söyler. √4'ün rasyonel olduğunu gösteren şey lemmanın kırılması değil, √4 = 2 eşitliğidir.

### Sırada ne var

Buradaki ispatlarda rastgele bir n almak yetti, çünkü n'nin tanımından başka bir şeye ihtiyacımız olmadı. Bazı iddialarda ise n'inci durum bir öncekine dayanır: 1'den n'ye kadar olan toplam, n − 1'e kadar olan toplamın üstüne kurulur. Sıradaki makale böyle iddiaların ispatını anlatıyor.

## Kaynakça

- Rosen, K. H. *Discrete Mathematics and Its Applications*, 1. bölüm: "Introduction to Proofs" ve "Proof Methods and Strategy" (7. baskıda 1.7 ve 1.8). McGraw Hill. [Bağlantı](https://www.mheducation.com/highered/product/Discrete-Mathematics-and-Its-Applications-Rosen.html)
- Lehman, E., Leighton, F. T. & Meyer, A. R. (2015). *Mathematics for Computer Science* (ders notları), 1. bölüm: ispat, durum ayrımı, çelişki ve n² + n + 41 örneği; 2.1: her kesrin sadeleşmesi. MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *M.Sc. in Computer Engineering*: yazılı bilim sınavı ve konuları. Erişim: 24 Aralık 2026. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *Ph.D. in Computer Engineering*: yazılıyı geçenlerin girdiği sözlü sınav. Erişim: 24 Aralık 2026. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/phd-program/)
