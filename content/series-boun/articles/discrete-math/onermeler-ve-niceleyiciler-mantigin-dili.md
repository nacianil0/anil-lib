---
article_id: article_8aee91f6-deeb-4218-a4fd-09f6f31c60b0
title: "Önermeler ve Niceleyiciler: Mantığın Dili"
slug: onermeler-ve-niceleyiciler-mantigin-dili
category: discrete-math
level: beginner
reading_order: 2
summary: "Bir iddiaya doğru ya da yanlış diyebilmek için cümlede nelerin yazılmış olması gerektiğini sorar. Bağlaçları, koşullu cümlenin yönünü ve niceleyicilerin sırasını küçük örneklerle kurar; bir iddiayı neyin doğrulayacağını, neyin yıkacağını bulmayı gösterir."
tags:
  - mantik
  - onerme
  - dogruluk-tablosu
  - niceleyici
  - cikarim-kurallari
content_hash: sha256:5ac90220f51bf8a11fa67f1cb8240440e011c682d5ecf2540038b5ae5d8e8e3e
classification_version: 1
classification_batch: 0
revised_at: "2026-12-23"
revision_note: "Yanlış iki örnek (herkesin annesi, “her öğrenci bir dil biliyor”) çıktı; niceleyici sırası anlamı tersine çevirmez, iddianın gücünü değiştirir. Koşullu tablosunun nedeni eklendi."
---
## Neden mantıkla başlıyoruz

"Bu yöntem genelde çalışır" yazan birine itiraz edemezsin: neyin geneli olduğunu, hangi durumda çalışmadığını söylememiştir. Aynı nedenle ona güvenemezsin de. "Bazen bozulur" bir adım öndedir, çünkü bozulduğu tek bir girdiyi göstermek bu cümleyi doğrular. Yine de hangi girdi olduğunu söylemediği sürece onunla ne yapacağını bilemezsin.

Mantık, bir cümleye doğru ya da yanlış diyebilmek için içinde nelerin yazılmış olması gerektiğini gösterir. Bunlar yazılınca cümleyi neyin doğrulayacağı, neyin yıkacağı da belli olur. Yazılı sınavın konu listesinde "Discrete Computational Structures" başlığı var; aynı adlı CMPE220 dersinin katalog tanımı da önerme mantığı ve ispatlarla başlar.

## Önerme: doğruluk değeri olan cümle

**Önerme (proposition)**, doğru ya da yanlış olan, ikisi birden olmayan bir bildirim cümlesidir. "İstanbul Türkiye'dedir" bir önermedir ve doğrudur. "2 + 2 = 5" de bir önermedir ve yanlıştır. "Bu diziyi sırala" bir önerme değildir, çünkü emir cümlesine doğru ya da yanlış diyemezsin. "Saat kaç?" da değildir.

Önerme olmak için cevabın bilinmesi gerekmez. "2'den büyük her çift sayı iki asal sayının toplamıdır" bir önermedir. Goldbach sanısı denen bu cümleyi Aralık 2026 itibarıyla kimse ispatlayamadı, çürüten de çıkmadı; ama ya doğrudur ya yanlış.

"x, 3'ten büyüktür" ise bir önerme **değildir**. Burada eksik olan, cümlenin hangi sayıdan söz ettiğidir. x yerine 5 koyarsan doğru, 2 koyarsan yanlış bir önerme çıkar. Değişken içeren ve değişkenlerine değer verildiğinde önermeye dönüşen böyle ifadelere **yüklem (predicate)** denir.

Yazılımcının sık kurduğu "bu algoritma hızlıdır" cümlesi de aslında bir yüklemdir: hangi girdi, hangi ölçü, hangi karşılaştırma, üçü de açıkta durur. "Bu sıralama işlevi 1.000 elemanlı her listede en çok 10.000 karşılaştırma yapar" yazdığında boşluklar dolar ve elinde bir önerme olur. Doğru olup olmadığı ayrı soru, ama artık sorulabilir.

## Bağlaçlar ve doğruluk tabloları

Önermeleri **bağlaç (connective)** denen işleçlerle birleştiririz. Temel olanlar beş tanedir.

**Değilleme (negation)** ¬p: "p değil". p yanlışken doğru, p doğruyken yanlıştır.

**Ve (conjunction)** p ∧ q: yalnızca ikisi de doğruysa doğrudur.

**Veya (disjunction)** p ∨ q: en az biri doğruysa doğrudur. Buradaki "veya" **kapsayıcıdır**; ikisi birden doğru olduğunda da doğrudur. Günlük dilde "veya" bazen "ikisinden yalnız biri" diye anlaşılır: çay veya kahve. O anlam için ayrı bir işleç vardır: dışlayıcı veya (exclusive or) p ⊕ q, ikisinden tam olarak biri doğruyken doğrudur.

**Koşullu (conditional/implication)** p → q: "eğer p ise q". p'ye **hipotez (hypothesis)**, q'ya **sonuç (conclusion)** denir.

**Çift koşullu (biconditional)** p ↔ q: "p ancak ve ancak q". İkisinin doğruluk değeri aynıysa doğrudur.

Doğruluk tablosu (truth table), parçaların alabileceği bütün değerleri satır satır sayar ve bileşik cümlenin her satırdaki değerini yazar. Doğru için D, yanlış için Y kullanıyoruz:

| p | q | p ∧ q | p ∨ q | p → q | p ↔ q |
|---|---|-------|-------|-------|-------|
| D | D | D | D | D | D |
| D | Y | Y | D | Y | Y |
| Y | D | Y | D | D | Y |
| Y | Y | Y | Y | D | D |

Bu tablonun en çok itiraz çeken satırları son ikisidir: p yanlışken p → q, q ne olursa olsun doğru sayılıyor. Keyfî görünen bu kararın gerekçesi, doğruluğundan kimsenin kuşku duymadığı bir cümlede ortaya çıkar: "4'e bölünen her sayı çifttir". Cümle her sayı için aynı koşulluyu söyler: sayı 4'e bölünüyorsa çifttir. Üç sayıyla dene.

- 8, 4'e bölünür ve çifttir: p doğru, q doğru.
- 6, 4'e bölünmez ama çifttir: p yanlış, q doğru.
- 3, 4'e bölünmez, çift de değildir: p yanlış, q yanlış.

Cümle doğru olduğuna göre bu sayıların hiçbiri onu bozmamalı. Oysa tablonun üçüncü satırına "yanlış" yazsaydın cümleyi 6, dördüncü satırına yazsaydın 3 yıkardı. İki satırın da doğru olması bu yüzden zorunlu. Cümleyi yalnız ikinci satıra düşen bir sayı bozabilir: 4'e bölünen ama çift olmayan bir sayı. Öyle bir sayı da yok.

Buradan ispatlarda sürekli kullanacağın bir kolaylık çıkar. p → q'yu göstermek için p'nin yanlış olduğu durumlarla uğraşman gerekmez, çünkü onlarda koşullu zaten doğrudur. p'yi doğru kabul edip q'ya varman yeter.

Bir koşullunun yalnızca hipotezi yanlış olduğu için doğru sayılmasına **boş doğruluk (vacuous truth)** denir. "Bu listedeki bütün elemanlar çifttir" ifadesi boş liste için bu yüzden doğrudur. Cümle her x için "x bu listedeyse çifttir" der; liste boşken "x bu listede" hep yanlıştır, dolayısıyla cümleyi ihlal eden bir eleman yoktur.

Boş doğruluk kodda da karşına çıkar. Bir listenin en büyüğünü arayan döngü daha başlamadan "şu ana kadar baktığım her eleman elimdeki değerden küçük ya da ona eşit" cümlesi doğrudur, çünkü bakılmış eleman yoktur. Bu, sonucun doğru olduğu anlamına gelmez. Liste boşsa aynı cümle sonda da doğru kalır, ama eldeki değer yine de listenin en büyüğü değildir; boş listenin en büyüğü yoktur.

Günlük dildeki "eğer" mantıktakinden fazlasını söyleyebilir. "Sınavı geçersen sana kitap alacağım" sözünü ne zaman bozmuş olurum? Yalnızca sen geçtiğinde ve ben kitabı almadığımda. Buraya kadar tabloyla aynı. Ama bu sözden "geçmezsen almam"ı da çıkaran olur. p → q bunu söylemez; onu da kastediyorsan p ↔ q yazman gerekir.

## Koşullunun dört akrabası

4'e bölünen her sayı çifttir. Çift olan her sayı da 4'e bölünür mü? 6 bölünmez. İki cümle aynı parçalardan kurulu, yalnız yönleri farklı; yön değişince ortaya ayrı bir iddia çıkıyor. Bir p → q cümlesi ile ondan türeyen üç cümle, dört üyeli bir aile kurar:

- **Karşıt (converse)**: q → p
- **Ters (inverse)**: ¬p → ¬q
- **Karşıt ters (contrapositive)**: ¬q → ¬p

Günlük dilde "tersi de doğru mu?" diye soran biri karşıtı kastediyor olabilir. Burada "ters" yalnız ikinci maddenin adıdır.

Şekil 1 dördünü bir kare üzerinde gösteriyor: aynı satırda duran çiftler birbirine denktir, yani her durumda aynı değeri alır; alt alta duranlar denk değildir.

![Dört cümle bir kare üzerinde. Üst satırda solda koşullu, p → q; sağda karşıt ters, ¬q → ¬p. Alt satırda solda karşıt, q → p; sağda ters, ¬p → ¬q. Yan yana duranlar çift yönlü okla bağlı ve "denk" diye işaretli. Alt alta duranlar kesikli çizgiyle bağlı ve "denk değil" diye işaretli.](assets/kosullu-onermenin-akrabalari.svg "Şekil 1 — Koşullu ve ondan türeyen üç cümle: aynı satırdakiler denktir")

Denkliği doğruluk tablosuyla görelim. p → q ile ¬q → ¬p aynı sütunu üretir:

| p | q | p → q | ¬q | ¬p | ¬q → ¬p |
|---|---|-------|----|----|---------|
| D | D | D | Y | Y | D |
| D | Y | Y | D | Y | Y |
| Y | D | D | Y | D | D |
| Y | Y | D | D | D | D |

Bunun nedeni, ikisini aynı durumun bozmasıdır. ¬q → ¬p'nin yanlış olması için ¬q doğru, ¬p yanlış olmalı; bu da p doğru, q yanlış demektir. Şeklin alt satırı için yeni hesap gerekmez: karşıtın parçalarını değilleyip yerlerini değiştirirsen elinde ters kalır, yani ters, karşıtın karşıt tersidir.

Karşıtın denk olmadığını görmek için tek bir satır yeter: p yanlış, q doğru olduğunda p → q doğrudur ama q → p yanlıştır. 6 bu satırdadır.

Karşıt ters aynı örnekte "bir sayı çift değilse 4'e bölünmez" olur. Doğrudur ve "bir sayı 4'e bölünüyorsa çifttir" ile aynı şeyi söyler.

Denk olmamak, karşıtın hep yanlış olduğu anlamına gelmez. "n çiftse n² çifttir" doğrudur, karşıtı "n² çiftse n çifttir" de doğrudur. Ama ikincisini birincisinden çıkaramazsın; ayrıca göstermen gerekir. İki yön birden doğruysa p ↔ q yazabilirsin, çünkü p ↔ q ile (p → q) ∧ (q → p) aynı sütunu üretir. "Ancak ve ancak" bu yüzden iki ayrı iş ister.

Karşıt terste ek iş yoktur: onu göstermek, cümlenin kendisini göstermektir ve bazen daha kolaydır.

## Denklik, totoloji ve iki yararlı kural

Bir bileşik önerme, bileşenlerinin bütün doğruluk değerleri için doğruysa **totoloji (tautology)**, hepsi için yanlışsa **çelişki (contradiction)** adını alır. p ∨ ¬p bir totolojidir; p ∧ ¬p bir çelişkidir. p → q ikisi de değildir, tablosunda hem D hem Y var; böylesine olumsal önerme (contingency) denir.

İki önerme bütün satırlarda aynı değeri alıyorsa **mantıksal olarak denktir (logically equivalent)** deriz ve p ≡ q yazarız. ≡ ile ↔ aynı işi yapmaz. p ↔ q yeni bir önermedir ve satırına göre yanlış çıkabilir. p ≡ q ise p ↔ q'nun hiçbir satırda yanlış çıkmadığını, yani bir totoloji olduğunu söyler. Denk iki ifadeyi birbirinin yerine koyabildiğin için karmaşık bir cümleyi adım adım sadeleştirebilirsin. Bunun için iki kural çok iş görür.

**Koşullunun açılımı:** p → q ≡ ¬p ∨ q. Bir "veya" ancak iki parçası da yanlışken yanlıştır. ¬p ∨ q için bu, p'nin doğru ve q'nun yanlış olması demektir; ok'un yanlış olduğu tek satır da budur. Bu kural ok'u "değil" ve "veya" ile yazmanı sağlar.

**De Morgan kuralları:** ¬(p ∧ q) ≡ ¬p ∨ ¬q ve ¬(p ∨ q) ≡ ¬p ∧ ¬q. "İkisi birden doğru" sözü bozulduysa en az biri yanlıştır. "En az biri doğru" sözü bozulduysa ikisi de yanlıştır. Değilleme içeri girerken bağlacı bu yüzden çevirir. Kodda aynı kuralı dizi sınırında kullanırsın: i'nin n elemanlı dizinin içinde olması 0 ≤ i ve i < n demektir, dışında olması ise i < 0 veya i ≥ n. Buraya "ve" yazarsan koşul hiçbir i için doğru olmaz, çünkü bir sayı hem 0'dan küçük hem n'den büyük ya da ona eşit olamaz.

**Koşullunun değillemesi:** ¬(p → q) ≡ p ∧ ¬q. Bu, ilk iki kuraldan çıkar. p → q ≡ ¬p ∨ q olduğundan ¬(p → q) ≡ ¬(¬p ∨ q). De Morgan'ı uygula: ≡ ¬(¬p) ∧ ¬q. Çift değillemeyi sadeleştir: ≡ p ∧ ¬q. Sözle: bir koşullunun bozulması, hipotezin sağlanıp sonucun sağlanmamasıdır.

Bir koşullunun değillemesi yeni bir koşullu değildir. "4'e bölünüyorsa çifttir"i yalanlayan cümle "4'e bölünüyorsa çift değildir" olamaz: 3 için ikisi de doğru çıkar, oysa bir önerme ile değillemesi aynı anda doğru olamaz.

## Çıkarım kuralları: geçerli ile geçerli olmayan

Bir **çıkarım kuralı (rule of inference)**, doğru kabul edilen öncüllerden (premise) hangi sonuca geçebileceğini söyler. Kural geçerliyse (valid), öncüller doğru olduğunda sonuç zorunlu olarak doğrudur. Bunu tablodan denetleyebilirsin: öncüllerin hepsinin doğru olduğu satırlara bak. Sonuç o satırların hepsinde doğruysa kural geçerlidir.

Şekil 2 iki geçerli kuralı ve onlara çok benzeyen bir geçersiz akıl yürütmeyi yan yana koyuyor.

![Üç akıl yürütme kalıbı yan yana. Hepsinin ilk öncülü p → q. Modus ponens'te ikinci öncül p, çizginin altındaki sonuç q; geçerli diye işaretli. Modus tollens'te ikinci öncül ¬q, sonuç ¬p; geçerli diye işaretli. Sonucu doğrulamada ikinci öncül q, sonuç p; geçersiz diye işaretli, sonucu garanti etmez.](assets/cikarim-kurallari.svg "Şekil 2 — İki geçerli kural ve onlara benzeyen bir geçersiz akıl yürütme")

**Modus ponens.** Öncüller: p → q ve p. Sonuç: q. Öncüllerin ikisi birden yalnız p'nin de q'nun da doğru olduğu satırda doğrudur; orada q doğru. "Kod derlenmiyorsa test çalışmaz; kod derlenmiyor; öyleyse test çalışmıyor."

**Modus tollens.** Öncüller: p → q ve ¬q. Sonuç: ¬p. Öncüllerin ikisi birden yalnız p'nin de q'nun da yanlış olduğu satırda doğrudur; orada ¬p doğru. Karşıt terse modus ponens uygulamakla aynı şeydir. "Kod derlenmiyorsa test çalışmaz; test çalışıyor; öyleyse kod derleniyor."

**Sonucu doğrulama (affirming the consequent).** Öncüller: p → q ve q. Sonuç diye öne sürülen: p. Bu **geçersizdir**, çünkü öncüller iki satırda doğrudur ve birinde p yanlıştır. "Bellek sızıntısı varsa bellek kullanımı artar; bellek kullanımı arttı; öyleyse sızıntı var." Hayır: önbellek ısınması da kullanımı artırır. Tablodaki karşılığı p yanlış, q doğru satırıdır: sızıntı yok ama bellek arttı.

Bellek artışı sızıntıyı kanıtlamaz, yine de onu araştırmaya değer bir aday yapar. "Sızıntı yok, öyleyse bellek artmaz" çıkarımı da aynı satırda yıkılır. İlk öncül doğruysa güvenle kullanabileceğin yön modus tollens'tir: bellek artmadıysa sızıntı yoktur.

Geçerli bir kural, öncüllerin doğru olup olmadığına bakmaz. Klasörde dünden kalan bir derleme varsa test, bugünkü kod derlenmese de çalışabilir. O zaman yukarıdaki modus tollens biçimce kusursuzdur ama "kod derleniyor" sonucu yanlış çıkar. Bozuk olan ilk öncüldür: "kod derlenmiyorsa test çalışmaz" bu klasörde doğru değildir.

**Problem.** Şu üç öncül veriliyor: (1) Servis yavaşsa kuyruk büyür. (2) Kuyruk büyümedi. (3) Servis yavaş değilse dağıtım geri alınmaz. Dağıtım geri alındı mı?

**Strateji.** Öncülleri sembolleştir, sonra geçerli kuralları sırayla uygula.

**Adımlar.** y: servis yavaş, k: kuyruk büyür, g: dağıtım geri alınır. Öncüller: y → k, ¬k, ¬y → ¬g. Birinci ve ikinciye modus tollens uygula: ¬y. Şimdi ¬y ile üçüncü öncüle modus ponens uygula: ¬g.

**Cevap ve savunma.** Üç öncül de doğruysa dağıtım geri alınmadı. Her adımda geçerli bir kural kullandık; hiçbir yerde karşıtı ya da tersi kullanmadık. İkinci öncül "kuyruk büyüdü" olsaydı buradan "servis yavaş" sonucunu çıkaramazdık, çünkü kuyruk hızlı bir serviste de başka bir nedenle büyüyebilir; o adım sonucu doğrulama hatası olurdu. Dağıtım için de bir şey söyleyemezdik: servis yavaş da olabilir ve üçüncü öncül yavaş bir servis hakkında hiçbir şey söylemez.

## Yüklemler, evren ve niceleyiciler

"x, 3'ten büyüktür" yüklemine P(x) diyelim. Onu önermeye çevirmenin iki yolu var. Birincisi değişkene değer vermektir: P(5) doğru, P(2) yanlıştır. İkincisi, yüklemin kaç x için tuttuğunu bir **niceleyici (quantifier)** ile söylemektir.

**Evrensel niceleyici (universal quantifier)** ∀x P(x): "evrendeki her x için P(x) doğrudur". Yanlış olması için tek bir **karşı örnek (counterexample)** yeter: P(x)'i sağlamayan bir eleman.

**Varlıksal niceleyici (existential quantifier)** ∃x P(x): "evrende P(x)'i doğru kılan en az bir x vardır". Doğru olması için tek bir **tanık (witness)** yeter: P(x)'i sağlayan bir eleman.

"4'e bölünen her sayı çifttir" artık simgeyle yazılabilir: ∀x (x 4'e bölünür → x çift). "4'e bölünen bir çift sayı vardır" ise ∃x (x 4'e bölünür ∧ x çift) olur; 8 tanığıdır. Birinde ok, öbüründe "ve" var, çünkü iki cümle farklı şeyler ister. "Her" cümlesi 4'e bölünmeyen sayılara dokunmaz, ok da onları serbest bırakır. Oraya "ve" yazsaydın 3'ün de 4'e bölündüğünü iddia etmiş olurdun. "En az bir" cümlesine ok yazarsan bu kez iddia boşalır. "4'e bölünen ve tek olan bir sayı vardır" yanlıştır, ama ∃x (x 4'e bölünür → x tek) doğru çıkar, çünkü 4'e bölünmeyen 6 koşulluyu boş yere sağlar.

Üzerinde konuştuğun liste boşsa iki niceleyici ayrılır. "Bütün elemanları çift" doğrudur, çünkü ihlal edecek eleman yoktur; "içinde çift bir eleman var" yanlıştır, çünkü tanıklık edecek eleman da yoktur. Bu asimetri ilk bakışta tuhaf görünür, ama iki niceleyicinin yaptığı işten doğrudan çıkar: biri karşı örnek arar, diğeri tanık arar. Python da böyle davranır: `all([])` True, `any([])` False döndürür.

Niceleyicinin üzerinde dolaştığı kümeye **söylem evreni (domain of discourse)** denir ve aynı cümle, evrenine göre doğru ya da yanlış olabilir. ∀x (x² ≥ x) ifadesi tam sayılar üzerinde doğrudur, ama gerçel sayılar üzerinde yanlıştır; x = 0,5 için 0,25 ≥ 0,5 sağlanmaz. x² − x = x(x − 1) olduğundan eşitsizliği yalnız 0 ile 1 arasındaki sayılar bozar. Tam sayılarda böyle bir sayı yoktur, gerçel sayılarda vardır. Evreni belli olmayan bir "her" cümlesine bu yüzden doğru ya da yanlış denemez. Kâğıtta bunun karşılığı, cevaba "n bir tam sayı olsun" diye başlamaktır.

Girişteki "genelde çalışır" ise iki niceleyiciyle de yazılamaz. "Her" fazla, "en az bir" az şey söyler. Böyle bir cümleyi sınanabilir kılmak için bir sayı gerekir: hangi girdiler arasında, yüzde kaçında?

İki niceleyici iç içe girdiğinde günlük dil hangisinin önce geldiğini her zaman belli etmez. İngilizce "Every American has a dream" cümlesi, herkesin kendine ait bir hayali olduğunu da söyleyebilir, bütün Amerikalıların paylaştığı tek bir hayal olduğunu da. Türkçede farkı ek ve söz sırası kurar: "her öğrenci bir dil biliyor" dilin öğrenciden öğrenciye değişmesine izin verir, "bir dili her öğrenci biliyor" ise tek bir dilden söz eder. Karşılıklı konuşurken "aynı dil mi?" diye sorabilirsin. Yazılı bir cevapta okuyan soramaz; bu yüzden niceleyici sırası yazılır.

## Sıra her şeyi değiştirir

Farklı türden iki niceleyicinin sırası, iddianın ne kadar güçlü olduğunu değiştirir. Evren tam sayılar, B(x, y) ise "y, x'ten büyüktür" olsun.

∀x ∃y B(x, y): "her tam sayıdan büyük bir tam sayı vardır." Doğru: x ne olursa olsun y = x + 1 iş görür.

∃y ∀x B(x, y): "öyle bir tam sayı vardır ki, bütün tam sayılardan büyüktür." Yanlış: o sayının kendisinden de büyük olması gerekirdi.

Aradaki fark şudur: birinci ifadede y, x'e bağlı olarak seçilebilir; ikincisinde önce y sabitlenir ve sonra bütün x'ler için çalışmak zorundadır. İkinci biçim bu yüzden daha güçlü bir iddiadır ve birinciyi gerektirir: hepsi için iş gören tek bir y bulduysan her x'e o y'yi verirsin. Geri yol yoktur. Her tam sayının bir büyüğü var, ama bu sana hepsinden büyüğünü vermez.

Aynı fark bir programın neyi başardığını da belirler. Cevabı evet ya da hayır olan bir soru düşün. "Her girdi için onu doğru çözen bir algoritma vardır" cümlesi neredeyse hiçbir şey söylemez: biri hep "evet", öbürü hep "hayır" yazan iki programdan biri o girdide haklıdır. "Bütün girdileri doğru çözen bir algoritma vardır" ise tek bir programın her girdide haklı olmasını ister. Bir soruyu programla çözmekten kastettiğimiz ikincisidir.

Bir algoritmanın maliyetinin nasıl büyüdüğünü anlatan Big-O tanımı da bu sıraya dayanır: f(n) = O(g(n)) demek, "öyle bir c sabiti ve n₀ eşiği vardır ki her n ≥ n₀ için f(n) ≤ c · g(n)" demektir. c ve n₀ önce, n'den bağımsız seçilir. n'ye göre değişebilselerdi c = n alırdın, n² ≤ c · n her n için doğru çıkardı ve tanım n² ile n'yi birbirinden ayıramazdı.

Sıra yalnızca **farklı** türden niceleyiciler arasında önemlidir. İki "her" ya da iki "en az bir" yan yanaysa yerlerini değiştirebilirsin: ∀x ∀y P(x, y) ile ∀y ∀x P(x, y) denktir; ∃x ∃y için de öyle.

Bir niceleyicinin değillemesi ise türünü değiştirir:

¬∀x P(x) ≡ ∃x ¬P(x)

¬∃x P(x) ≡ ∀x ¬P(x)

Sözle: "hepsi öyle değil" demek, "öyle olmayan en az biri var" demektir; "hiçbiri öyle değil" demek ise "her biri için öyle değildir" demektir. Bu iki denklik, De Morgan kurallarının niceleyicili hâlidir. Yalnız 1 ve 2'den söz ediyorsan ∀x P(x), P(1) ∧ P(2) demektir. De Morgan'a göre bunun değillemesi ¬P(1) ∨ ¬P(2) olur: ya 1 bozmuştur ya 2 (belki ikisi de). Evren sonsuz olunca "ve"leri tek tek yazamazsın, ama düşünce aynı kalır: hepsi sağlamıyorsa sağlamayan en az biri vardır.

Niceleyiciler iç içeyse değilleme içeri doğru ilerler, geçtiği her niceleyicinin türünü çevirir, sıralarına dokunmaz: ¬∀x ∃y P(x, y) ≡ ∃x ∀y ¬P(x, y). "Her tam sayıdan büyük bir tam sayı vardır"ın değillemesi böylece "öyle bir tam sayı vardır ki, hiçbir tam sayı ondan büyük değildir" olur.

Bu kural koşullunun değillemesiyle birleşince karşı örneğin biçimi ortaya çıkar:

¬∀x (P(x) → Q(x)) ≡ ∃x (P(x) ∧ ¬Q(x))

Evrensel bir iddiayı yıkmak için tek bir eleman yeterlidir, ama o elemanın koşulu sağlayıp sonucu bozması gerekir. "Çift olan her sayı 4'e bölünür"ü 6 yıkar. 3 yıkmaz: o da 4'e bölünmez, ama cümle zaten ondan söz etmiyordu.

Bir adayı denetlemek kolaydır, adayı bulmak ayrı bir iştir. Euler 18. yüzyılda a⁴ + b⁴ + c⁴ = d⁴ eşitliğini sağlayan pozitif tam sayılar bulunmadığını öne sürdü. Noam Elkies ilk karşı örneği iki yüzyıldan uzun süre sonra, 1986'da buldu. En küçüğünü 1988'de Roger Frye buldu: 95800⁴ + 217519⁴ + 414560⁴ = 422481⁴. Arayıp bulamamış olman, iddianın doğru olduğunu göstermez.

## Mülakatta nasıl görünür

Yazılı sınavda kâğıda geçirdiğin, doktoranın sözlüsünde sesli kurduğun cümle için aynı alışkanlık işe yarar: bir iddia söylerken hipotezini, evrenini ve niceleyicisini de söyle.

"Hash tablosunda arama sabit zamandadır" cümlesi, hipotezi ve evreni gizlediği için savunulamaz. Hash tablosu her anahtarı bir hesapla bir kovaya yerleştirir ve ararken yalnız o kovaya bakar. Aynı iddianın savunulabilir hâli şöyledir: "Aynı kovaya düşen anahtarları o kovada bir listede tutan bir tabloda, her anahtar ötekilerden bağımsız olarak ve her kovaya eşit olasılıkla düşüyor, anahtar sayısının kova sayısına oranı da bir sabitin altında kalıyorsa, bir aramanın ortalama maliyeti sabittir. Her aramanınki değildir: şans eseri bütün anahtarlar aynı kovaya düşmüşse hepsine tek tek bakmak gerekebilir."

Evren, aynı kovadaki anahtarları listede tutan tablolardır. Onu yazman gerekir, çünkü en kötü durumda da sabit zamanda arama yapan hash tabloları vardır (cuckoo hashing bunlardan biri) ve son cümle onlar için yanlış olurdu. Hipotez, "kalıyorsa" sözüne kadar sayılan iki koşuldur. Niceleyici de "ortalama" ile "her arama" arasındaki ayrımda durur. Mantık sana bu üç yerin boş olup olmadığını gösterir. Boşluğa ne yazılacağını ise konu söyler; hash tablosunu bilmeyen biri doğru koşulu bu yazıdan çıkaramaz.

Kâğıdı vermeden önce kendi cümlelerine üç soru sor. "Her zaman mı?" niceleyicini ve evrenini yoklar. "Hangi durumda bozulur?" değillemeni ister: hipotezi sağlayıp sonucu bozan bir örnek düşünmeye çalış. "Karşıtını mı kullandım?" yönü denetler: elindeki cümle p → q iken q'dan p'ye geçtiysen o adımın ayrı bir gerekçesi olmalı.

### Sırada ne var

Bir iddiayı kesin biçimde yazmak, doğru olduğunu göstermek demek değil. Sıradaki yazı ispata geçiyor. Oradaki tekniklerin ikisi doğrudan buradaki denkliklerden çıkar: karşıt tersiyle ispat ve karşı örnekle çürütme.

## Kaynakça

- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *M.Sc. in Computer Engineering*: yazılı bilim sınavı ve konuları. Erişim: 23 Aralık 2026. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE220 — Discrete Computational Structures*. Erişim: 23 Aralık 2026. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe220/)
- Lehman, E., Leighton, F. T. & Meyer, A. R. (2015). *Mathematics for Computer Science* (ders notları), 1. ve 3. bölümler: önerme ve yüklem, koşullu, denklik, niceleyici sırası, Euler'in sanısı. MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Wikipedia. *Goldbach's conjecture*: sanının ispatlanmamış durumu. Erişim: 23 Aralık 2026. [Bağlantı](https://en.wikipedia.org/wiki/Goldbach%27s_conjecture)
- Python Software Foundation. *Built-in Functions*: `all` ve `any`. Erişim: 23 Aralık 2026. [Bağlantı](https://docs.python.org/3/library/functions.html)
- Baykuş, E. (2022). *Turkish indefinites: scope and specificity*. Yüksek lisans tezi, Boğaziçi Üniversitesi. [Bağlantı](https://digitalarchive.library.bogazici.edu.tr/items/4c1ccf53-8c31-4def-b7fc-63d77292c38c/full)
- Wikipedia. *Euler's sum of powers conjecture*: Elkies'in ve Frye'ın karşı örnekleri. Erişim: 23 Aralık 2026. [Bağlantı](https://en.wikipedia.org/wiki/Euler%27s_sum_of_powers_conjecture)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *PhD in Computer Engineering*: doktorada yazılı ve sözlü bilim sınavı. Erişim: 23 Aralık 2026. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/phd-program/)
- Pagh, R. & Rodler, F. F. (2001). *Cuckoo Hashing*. BRICS Report Series, RS-01-32. [Bağlantı](https://www.brics.dk/RS/01/32/index.html)
