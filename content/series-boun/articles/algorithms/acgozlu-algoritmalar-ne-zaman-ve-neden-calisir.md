---
article_id: article_95fcd2e4-41da-4870-958a-7e1886a9a5e3
title: "Açgözlü Algoritmalar: Ne Zaman ve Neden Çalışır?"
slug: acgozlu-algoritmalar-ne-zaman-ve-neden-calisir
category: algorithms
level: advanced
reading_order: 21
summary: "Tek bir odaya en çok toplantıyı yerleştirmek için dört makul kural, üç yanlış cevap. Her adımda o an en iyi görüneni seçip geri dönmeyen bir kuralın doğru olduğu nasıl ispatlanır, yanlış olduğu nasıl gösterilir? Aralık çizelgeleme, para üstü, sırt çantası ve Huffman kodları üzerinde."
revised_at: "2026-12-24"
revision_note: "Açgözlünün doğruluğu yalnız probleme bağlanıyordu; kural ile problemin uyuşmasına bağlı. Huffman ispatındaki yanlış adım (en derin iki yaprak hep kardeştir) düzeldi."
tags:
  - acgozlu
  - degisim-argumani
  - huffman
  - aralik-cizelgeleme
  - karsi-ornek
content_hash: sha256:bf2ffbfccc5cdc21bf5a75532739977da1799e2d22cb7672569167401b728508
classification_version: 1
classification_batch: 6
---
## İleriye bakmayan algoritma

Tek bir toplantı odasına, birbiriyle çakışmayan en çok toplantıyı yerleştireceksin. En erken başlayanı almak, en kısa süreni almak, en az toplantıyla çakışanı almak, en erken biteni almak: dört kural da makul görünüyor. Oysa üçü yanlış. Yanlış olanı ele vermeye tek bir örnek yeter, doğru olanı kabul etmek için ispat gerekir.

Dört kural da aynı biçimde çalışır. Kurala göre bir seçim yaparsın, problemi o seçimin bıraktığı kadar küçültürsün, kalanla aynı şeyi tekrarlarsın. Seçtiğine bir daha dönmezsin. O an en iyi görüneni alıp sonrasını hesaba katmayan bu desenin adı **açgözlü (greedy)** algoritmadır. Küçülme her problemde başka görünür: oda örneğinde çakışan istekler elenir, para üstü verirken kalan tutar azalır, aşağıdaki Huffman kodunda iki simgenin yerine tek bir simge gelir.

Böl ve yönet problemi birkaç parçaya ayırıp hepsini çözer, sonra sonuçları birleştirir. Açgözlü önce karar verir; kararı geriye aynı türden tek ve daha küçük bir problem bırakır.

## Aralık çizelgeleme: dört kural, üç yanlış

Klasik adı aralık çizelgeleme (interval scheduling) olan problem şu: elinde tek bir kaynak var, örneğin bir oda, bir laboratuvar cihazı ya da bir makine, ve n istek geliyor. i isteğinin başlangıç zamanı s(i), bitiş zamanı f(i) ve s(i) her zaman f(i)'den küçük. İki istek **bağdaşır (compatible)** demek, örtüşmemeleri demektir: ya f(i) ≤ s(j) ya da f(j) ≤ s(i). Uç uca değen iki istek de bağdaşır. Amaç, birbiriyle bağdaşan **en büyük** istek altkümesini seçmek. Geriye tek soru kalıyor: hangi kuralla seçelim?

**En erken başlayanı seç.** İstekler [0, 10], [1, 2], [3, 4], [5, 6] olsun. Kural en erken başlayan [0, 10] isteğini alır, kalan üçü de onunla çakıştığı için eler ve **1** istek çizelgeler. Oysa [1, 2], [3, 4], [5, 6] birlikte alınabilirdi: alınabilecek en çok istek, yani **optimal**, 3.

**En kısa süreni seç.** Uzunluk sorunsa süreyi ölçüt yapalım. [0, 5], [4, 6], [5, 10] örneğinde kural iki birimlik [4, 6] isteğini seçer, o da hem [0, 5] hem [5, 10] ile çakıştığı için ikisini birden eler ve **1** istek kalır. Oysa [0, 5] ile [5, 10] birlikte alınabilirdi: optimal **2**.

**En az çakışanı seç.** Bu kural her adımda, kalan isteklerin her biri için kaç istekle çakıştığını sayar ve en az çakışanı alır. Birkaç istekle uydurduğun örnekler onu bozmaz; körlemesine aramak yerine önceki iki kuralın nerede bozulduğuna bak: [0, 10] en iyi çözümden üç isteği, [4, 6] iki isteği birden çıkarıyordu. Bir istek koyup bir istek çıkarmak sayıyı düşürmez; bir koyup iki çıkarmak düşürür. Demek ki kurala, iki iyi isteği birden kesen ama yine de en az çakışan bir istek seçtirmeliyiz.

Birbiriyle bağdaşan dört istekle başla: [0, 4], [6, 10], [12, 16], [18, 22]. Tam ortaya, ikinciyle üçüncüyü kesen [9, 13]'ü koy. Kuralın onu seçmesi için ötekilerin çakışma sayısı yükselmeli. Bunun için sola, ilk ikisini kesen üç istek ekle: [2, 7], [3, 8], [1, 9]. Sağa da son ikisini kesen üç istek: [14, 19], [15, 20], [13, 21]. Bu on bir istekte ortadakinin yalnız **2** çakışması var, geri kalan her birinin 3 ya da 4. Kural ortadakini seçer, [6, 10] ile [12, 16] birden elenir. Solda kalan dört istek kendi aralarında çakışıyor, sağdaki dört de öyle; her yandan bir tane alınır ve toplam **3**'te kalır. Oysa baştaki dördü birlikte alınabilirdi: optimal **4**.

**En erken biteni seç.** Bu kural doğrudur. Kaynağı en erken serbest bırakan isteği almak, geriye kalan zamanı en büyük tutar. Bir koyup iki çıkarma tehlikesi de burada yoktur: en erken bitenle çakışan her istek, onun bittiği andan hemen önce sürüyor olmalıdır. Aynı anda süren istekler birbiriyle de çakışır, yani bağdaşan bir kümede bunlardan en fazla biri bulunur. Şekil 1'in ilk ve son paneli aynı dört istek üzerinde çalışıyor; yalnız kural değişince sonuç 1'den 3'e çıkıyor.

![Dört panelli şema; her panelde adları üstünde ya da yanında yazan istek çubukları ve altta sayılı zaman ekseni var. Panel 1, en erken başlayan, yanlış: 0–10 seçilmiş; 1–2, 3–4, 5–6 dışarıda; açgözlü 1, optimal 3. Panel 2, en kısa süren, yanlış: 4–6 seçilmiş; 0–5 ile 5–10 dışarıda; açgözlü 1, optimal 2. Panel 3, en az çakışan, yanlış: on bir istekten 9–13, 2 çakışmayla seçilmiş; 9 ile 13'teki kılavuz çizgileri 6–10 ve 12–16'yı kestiğini gösteriyor; 0–4 ve 18–22 de seçili; açgözlü 3, optimal 4. Panel 4, en erken biten, doğru: ilk örnekte üç kısa istek seçilmiş; açgözlü 3, optimal 3.](assets/aralik-cizelgeleme-dort-kural.svg "Şekil 1 — Aynı iskelet, dört farklı seçim kuralı: üçü karşı örnekle çöküyor")

Bir açgözlü kural aklına geldiğinde ilk iş, ispat teknikleri makalesindeki karşı örnek disipliniyle onu **kırmayı denemektir**. Küçük girdiler ucuz bir elemedir: kuralı kırarlarsa iş biter, kırmazlarsa hiçbir şey ispatlanmış olmaz. En az çakışanı seçen kuralı, sekiz isteğe kadar kurulabilecek bütün aralık düzenlerinde bir programla denedim; eşitlikler nasıl bozulursa bozulsun hiç yanılmadı. On bir istekte yanıldığını az önce gördük. Küçük girdiler kuralı kırmıyorsa şu soruya geç: kuralın ilk seçimi, en iyi çözümden kaç isteği çıkarıyor? Yanıt hep "en fazla bir" ise ispatın çekirdeği elindedir. İki çıkarabiliyorsa karşı örneği, on bir istekte yaptığımız gibi oradan kurarsın.

## Neden çalışır: iki özellik ve bir değişim

En erken biten kuralının ispatı iki parçadan oluşur.

**Açgözlü seçim özelliği (greedy-choice property):** kuralın yaptığı ilk seçimi içeren **bir** optimal çözüm vardır. En iyi çözüm birden çok olabilir; seçimin bunlardan birinde bulunması yeter. İlk adımın seni en iyiden uzaklaştırmadığını bu özellik güvenceye alır.

**Optimal altyapı (optimal substructure):** bir optimal çözümün içindeki alt problem çözümleri de kendi alt problemleri için optimaldir. Aynı akıl yürütmeyi kalan problemde yinelemene bu özellik izin verir.

Açgözlüyü ayıran birincisidir ve onu ispatlamanın en yaygın yolu **değişim argümanıdır (exchange argument)**: bir optimal çözüm al, içindeki bir öğeyi kuralın seçimiyle değiştir ve çözümün kötüleşmediğini göster.

Önce kolay kısım: algoritmanın çıktısı bağdaşan bir kümedir, çünkü seçtiği her isteğin ardından onunla çakışan bütün istekleri eler. Asıl iddia optimalliktir ve en büyük bağdaşan kümenin büyüklüğü k üzerinden tümevarımla ispatlanır. k = 1 ise hangi isteği seçsen en iyisidir; açgözlü de bir tane seçer. Şimdi iddianın k için doğru olduğunu varsayalım ve en büyük bağdaşan kümesi k + 1 istekli bir liste alalım. Bu optimal çözüm, zaman sırasına dizilmiş j₁, j₂, …, j_{k+1} istekleri olsun.

Açgözlünün ilk seçtiği istek i₁ olsun. En erken biteni seçtiği için f(i₁) ≤ f(j₁)'dir. Şimdi **değiştir**: optimal çözümde j₁ yerine i₁ koy. j₂, j₁ bitmeden başlamadığına göre f(i₁) ≤ f(j₁) ≤ s(j₂) olur; i₁ en geç j₂ başlarken bitmiştir ve sonraki hiçbir istekle çakışmaz. Yeni küme bağdaşır, büyüklüğü de yine k + 1'dir, yani **hâlâ optimaldir.** Açgözlü seçim özelliği böylece kanıtlandı.

Geriye optimal altyapı kalıyor. i₁ seçildikten sonra elde kalan alt problem, başlangıcı f(i₁)'den erken olmayan isteklerdir; hiçbir istek i₁'den önce bitmediği için onunla bağdaşanların hepsi ondan sonra başlar. Değiştirilmiş çözümün geri kalan k isteği bu alt problemdedir. Daha iyisi olamaz: kalanlar arasında k + 1 bağdaşan istek bulunsaydı başına i₁'i koyup k + 2 istek elde ederdik, oysa en büyüğü k + 1'di. Bu akıl yürütmenin adı **kes ve yapıştır (cut and paste)**. Demek ki alt problemin en iyisi k isteklidir ve tümevarım hipotezine göre açgözlü orada k istek seçer. i₁ ile birlikte k + 1 eder.

Kod, eleme için ayrı bir iş yapmaz:

```
1  istekleri bitiş zamanına göre sırala
2  seçilenler = boş liste;  son = −∞
3  for her i isteği, bu sırayla
4      if s(i) >= son then
5          i'yi seçilenlere ekle
6          son = f(i)
7  return seçilenler
```

Seçilenlerin en geç biteni sonuncusu olduğu için yalnız ona bakmak yeter; çakışan bir istek sırası gelince dördüncü satırda kendiliğinden atlanır. Tarama O(n) sürer, sıralamayla birlikte toplam O(n log n) olur.

Aynı ispatı döngü değişmezleri makalesinin diliyle de okuyabilirsin. O zaman her adımda tek bir cümlenin doğru kaldığını denetlersin: "şu ana kadar seçilen küme, bir optimal çözümün alt kümesidir." Başlatmada boş küme bunu kendiliğinden sağlar. Koruma için aynı değiş tokuşu, optimal çözümün henüz seçilmemiş isteklerinin ilkine uygularsın. Böyle bir istek kalmadıysa kural da yeni istek seçemez; seçebilseydi optimalden büyük bir bağdaşan küme çıkardı. Sonuçlanmada her istek ya seçilmiş ya da seçilenlerden biriyle çakıştığı için atlanmıştır. Değişmezdeki optimal çözümde seçmediğimiz bir istek daha olsaydı seçtiklerimizin hepsiyle bağdaşırdı ve atlanmış olamazdı. Demek ki ikisi aynı kümedir.

## Nerede yanılır

Açgözlünün doğru olduğu problemle yanlış olduğu problem birbirine çok benzeyebilir. Aşağıdaki üç örnekte kural aynı kalıyor, problemin tek bir koşulu değişiyor ve değiş tokuş kayıplı hâle geliyor.

**Ağırlıklı aralık çizelgeleme.** Her isteğin bir w(i) ağırlığı, yani değeri olsun ve toplam ağırlığı en büyük yapan bağdaşan altkümeyi isteyelim. İki istek kuralı bozmaya yeter: ağırlığı 1 olan [0, 2] ile ağırlığı 10 olan [1, 5]. En erken biten kuralı ilkini alır, ikincisini eler ve toplam 1'de kalır; optimal 10. Bütün istekler eşit değerdeyken bir koyup bir çıkarmak sayıyı düşürmüyordu. Şimdi çıkan istek, girenden on kat değerli olabiliyor.

Kuralı değiştirmek de kurtarmaz. En değerliyi seçen kural, ağırlığı 10 olan [0, 6]'yı alırken ağırlıkları 6'şar olan [0, 2], [2, 4], [4, 6]'yı dışarıda bırakır: 18 yerine 10. Borodin, Nielsen ve Rackoff bunu genel hâliyle ispatladı. İstekleri bir öncelik sırasıyla ele alıp kararını geri almayan her kural için, optimalin istendiği kadar gerisinde kaldığı bir girdi vardır.

**Para üstü.** Verilen bir tutarı en az sayıda madenî parayla ödemek istiyoruz. Açgözlü kural "sığan en büyük parayı ver" olur ve 1, 5, 10, 25, 50 kuruşluk paralarda her tutarda doğrudur. Nedeni yine değiş tokuş. Beş tane 1'in yerini bir 5, iki 5'in yerini bir 10 tutar. Üç 10 yerine 25 ile 5, iki 10 ile bir 5 yerine bir 25, iki 25 yerine bir 50 verebilirsin. Her seferinde para sayısı azaldığı için en iyi ödemede bu öbeklerin hiçbiri bulunmaz. Öyleyse en iyi ödemede 5'ten küçük paraların toplamı en çok 4, 10'dan küçüklerinki 9, 25'ten küçüklerinki 24, 50'den küçüklerinki 49'dur. Her sınır bir sonraki paranın bir eksiği. Demek ki tutara sığan en büyük paradan küçükler o tutara hiçbir zaman yetmez; o para en iyi ödemede bulunmak zorundadır, kural da onu verir. 30 kuruşta bu para 25'liktir, kalan 5 kuruşta 5'lik.

Açgözlünün her tutarda doğru çalıştığı böyle sistemlere **kanonik (canonical)** para sistemi denir. Paralar 1, 3 ve 4 birim olsaydı aynı engel kurulamazdı: 3 + 3, 4'ü geçer ama aynı tutarı daha az parayla ödeyemezsin. 6 birim için açgözlü 4 + 1 + 1, yani üç para verir; oysa 3 + 3 iki parayla ödüyor. Yeni bir sistemi sonlu bir denetimle de sınayabilirsin. Kozen ve Zaks, kuralı bozan bir tutar varsa en küçüğünün en büyük iki paranın toplamından küçük olduğunu ispatladı; 1, 3 ve 4 için 7'nin altındaki tutarlara bakmak yeter.

**Sırt çantası (knapsack).** Kapasitesi 50 olan bir çantaya, ağırlık ve değerleri (10, 60), (20, 100) ve (30, 120) olan üç eşya koyacağız. Değer/ağırlık oranları sırasıyla 6, 5 ve 4. Eşyaları **bölebiliyorsan**, yani problem kesirli sırt çantasıysa (fractional knapsack), açgözlü oran sırasıyla doldurur: ilk iki eşya 30 birim yer tutar, kalan 20 birime üçüncünün üçte ikisi girer ve 20 · 4 = 80 getirir. Toplam 60 + 100 + 80 = 240 optimaldir, çünkü çantadaki bir birim düşük oranlı yükü bir birim yüksek oranlıyla değiştirmek hiçbir zaman kaybettirmez.

Eşyaları bölemiyorsan, yani problem 0/1 sırt çantasıysa, aynı kural ilk iki eşyayı alır, kalan 20 birime üçüncü sığmaz ve 160'ta kalır. Oysa ikinci ile üçüncü eşyayı almak tam 50 ağırlık ve **220** değer verir. Artık bir birimi bir birimle değiştiremezsin; ilk eşyayı 220'lik çözüme sokmak için bütün bir eşyayı çıkarman gerekir ve elinde 180 ya da 160 kalır. Kural hiç değişmedi, yalnız eşyaların bölünebilmesi ortadan kalktı.

Odada problem aynı kalırken kuralı değiştirmek sonucu bozmuştu; burada kural aynı kalırken problemi değiştirmek bozdu. Doğruluk **kural ile problemin birbirine uymasındadır**: bu kuralın ilk seçimi, bu problemin bir optimal çözümüne kayıpsız sokulabiliyor mu?

## Huffman kodları

Bir metni ikili olarak kodlayacağız. İki bitle dört, üç bitle sekiz farklı sözcük yazılır; altı simgelik bir alfabeye sabit uzunluklu kodla simge başına üç bit gerekir. Genel olarak R simge için bu sayı, log₂ R'nin yukarı yuvarlanmışı olan ⌈log₂ R⌉'dir. Sabit uzunluk, simgelerin farklı sıklıkta geçmesinden yararlanmaz. Sık simgeye kısa, seyrek simgeye uzun kod verirsek toplam kısalır, ama bir sorun çıkar: ayırıcı işaret koymadan çözebilmeliyiz.

Çözüm **önek-serbest (prefix-free)** kodlardır: hiçbir kod sözcüğü bir başkasının öneki, yani başlangıcı olmayacak. Örneğin {01, 10, 0010, 1111} önek-serbesttir, {01, 10, 0010, 1010} değildir çünkü 10, 1010'un önekidir. İkinci kümeyle 1010 geldiğinde bunun iki tane 10 mu yoksa tek bir 1010 mu olduğunu bilemezsin. Önek-serbest kodda bir sözcük tamamlandığı anda bittiği bellidir.

Böyle bir kodu, yaprakları simgeler olan bir ikili ağaç olarak çizebilirsin: sola inmek 0, sağa inmek 1 demektir ve bir simgenin kod uzunluğu derinliğidir. Simgeler yalnız yapraklarda durur, çünkü iç düğümdeki bir simgenin kodu altındakilerin öneki olurdu. Çözerken kökten inersin, yaprağa varınca simgeyi yazıp köke dönersin. Amaç, frekanslar verildiğinde **toplam bit sayısını en küçük** yapan ağacı bulmaktır.

Huffman'ın açgözlü kuralı şöyle: **en seyrek iki simgeyi al, birleştir ve frekansları toplamı olan tek bir simge gibi davran; tekrarla.** Her adımda en küçük iki frekansı çekmek gerektiği için doğal veri yapısı, heap makalesinde kurduğumuz öncelik kuyruğudur. R simge R − 1 birleştirme ister, her biri birkaç kuyruk işlemidir; toplam O(R log R) sürer.

Yüz simgelik bir metinde frekanslar A: 34, E: 25, N: 15, R: 12, I: 9, S: 5 olsun. Önce S (5) ile I (9) birleşir ve 14 olur; sonra R (12) ile bu 14 birleşir ve 26 olur; sonra N (15) ile E (25) birleşip 40 olur; sonra 26 ile A (34) birleşip 60 olur; en son 40 ile 60 birleşip kök 100 olur. Ortaya çıkan kodlar N = 00, E = 01, A = 11, R = 100, S = 1010, I = 1011'dir.

Maliyeti hesaplayalım: 34·2 + 25·2 + 15·2 + 12·3 + 9·4 + 5·4 = 68 + 50 + 30 + 36 + 36 + 20 = **240 bit**. Sabit üç bitle 300 bit giderdi. Kazanç **%20** ve simge başına ortalama uzunluk 2,40 bittir. Alıcıya ağacı da göndermek gerekir: 11 düğüme birer, altı yaprağın simgesine üçer bit, toplam 29 bit. Bu bedel burada kazancı yaklaşık %10'a indirir, metin uzadıkça önemsizleşir.

![Solda bir Huffman ağacı, sağda kod tablosu. Kök 100'ün çocukları 40 ve 60; 40'ın yaprakları N · 15 ve E · 25; 60'ın çocukları 26 ve A · 34; 26'nın çocukları R · 12 ve 14; 14'ün yaprakları S · 5 ve I · 9. Sol dallar 0, sağ dallar 1. Tabloda kodlar A 11, E 01, N 00, R 100, I 1011, S 1010; bitler 68, 50, 30, 36, 36, 20, toplam 100 simge ve 240 bit. Sabit 3 bit/simge 300 bit eder, kazanç %20, ortalama 2,40 bit. Alttaki not: birleştirme sırası S + I, R + 14, N + E, 26 + A, 40 + 60; S ve I en derin seviyede kardeştir](assets/huffman-agaci.svg "Şekil 2 — Huffman ağacı: en seyrek iki simgeyi birleştirmek 300 biti 240 bite indiriyor")

Bu kural, simge başına tam sayıda bit harcayan önek-serbest kodlar içinde en iyisini verir. İspat aralık çizelgelemedekiyle aynı iki parçadan oluşur. Açgözlü seçim özelliği burada şu biçimi alır: en seyrek iki simgenin ağacın **en derin seviyesinde kardeş** olduğu bir optimal ağaç vardır.

Bunu görmek için bir optimal ağaç al. İçinde tek çocuklu düğüm olmaz; olsaydı onu atlayıp altındaki bütün kodları bir bit kısaltırdık. Bu yüzden en derindeki bir yaprağın kardeşi de yapraktır, yani en derinde en az bir kardeş çift vardır. En seyrek iki simgeyi o çiftin yerine taşı, oradakileri boşalan yerlere koy. Sık simge yukarı, seyrek simge aşağı gittiği için toplam artmaz. Şekil 2'de tersini yapıp S ile A'yı değiştirseydin toplam (34 − 5) · 2 = 58 bit büyürdü.

Optimal altyapı ise şudur: en seyrek iki simgeyi tek bir birleşik simgeyle değiştirdiğinde, küçülmüş alfabe için optimal olan ağaç, geri açıldığında özgün alfabe için de optimaldir. Birleştirmek ikisinin kodunu birer bit kısaltır. Toplam, bu ikisinin kardeş olduğu her ağaçta aynı miktarda, frekanslarının toplamı kadar düşer. Fark ağaca bağlı olmadığından küçük alfabenin en iyi ağacı, açılınca bu ağaçların en iyisi olur; aralarında bir optimal ağaç bulunduğunu az önce gördüğümüz için hepsinin de en iyisidir. Şekil 2'de bütün birleştirmeleri toplarsan yine aynı sayıya varırsın: 14 + 26 + 40 + 60 + 100 = 240.

Ters yön doğru değildir: **her optimal önek-serbest kod bir Huffman kodu değildir.** Frekanslar A: 26, B: 24, C: 14, D: 13, E: 12, F: 11 olsun. Huffman 250 bitlik bir kod üretir. A = 00, B = 01, C = 100, D = 101, E = 110, F = 111 kodu da tam 250 bit harcar, yani o da optimaldir. Ama bu kodda A ile B **aynı bitle başlar**. Huffman'ın birleştirme sırası burada zorunludur (önce E + F = 23, sonra C + D = 27, sonra 23 + B = 47, sonra 27 + A = 53); A ile B kökün iki ayrı alt ağacına düşer ve hiçbir Huffman ağacında aynı bitle başlayamaz. Açgözlü seçim özelliğinin "bir optimal çözüm vardır" demesi bu yüzdendir: kural, optimal çözümlerden **birini** bulur.

Aynı problemi yukarıdan aşağıya, simgeleri sıklığa göre dizip frekansları olabildiğince eşit iki gruba bölerek çözmek de makul görünür. Shannon–Fano adıyla bilinen bu yöntem **optimal değildir.** 15, 7, 6, 6, 5 frekanslarında eşit bölme 89, Huffman 87 bit verir: bölme, yarıları eşitlemek için 15'i 7 ile aynı yana koyar ve en sık simgeye bir yerine iki bit harcar.

## Üç ispat kalıbı

Değişim argümanı ile kes ve yapıştır, yukarıda aynı ispatın iki yarısıydı. "Açgözlü önde kalır" ise onların yerine geçebilen ikinci bir ispat yoludur.

**Değişim argümanı.** Açgözlü seçim özelliğini gösterir. Graf ve ağaç makalesinde tanıştığımız ekstremal argümanın algoritmik yüzüdür. "En erken biten", "en seyrek iki simge" gibi uç bir eleman seçilir ve değiş tokuşun kaybettirmemesi o elemanın uçta olmasından gelir.

**Kes ve yapıştır.** Optimal altyapıyı gösterir: bir optimal çözümün içindeki alt çözüm optimal olmasaydı, onu daha iyisiyle değiştirip bütünü iyileştirirdin. Bu da bütünün optimal olduğu varsayımıyla çelişir.

**Açgözlü önde kalır (greedy stays ahead).** Değiş tokuş yapmadan, açgözlüyü herhangi bir çözümle adım adım yarıştırırsın. Aralık çizelgelemede iki çözümü de zaman sırasına dizersin. İddia şudur: açgözlünün r'inci isteği, öteki çözümün r'inci isteğinden geç bitmez. İlk istekte bu, kuralın kendisidir. r'incide doğru olduğunu varsay. Ötekinin sıradaki isteği, kendi r'incisi bitmeden başlamaz; açgözlünün r'incisi ondan geç bitmediği için bu istek açgözlünün de elindedir. Açgözlü elindekilerin en erken bitenini aldığından sıradaki seçimi yine geride kalmaz. Buradan sonuca geçmek için bir adım daha gerekir. Öteki çözümde bir istek fazla olsaydı o istek açgözlünün son isteğinden sonra başlardı ve açgözlü durmaz, onu da alırdı. Demek ki açgözlü en az öteki kadar istek seçmiştir.

## Mülakatta nasıl görünür

"Bu açgözlü çözülür" cümlesini okuyan, arkasından bir gerekçe bekler. Kuralı tek cümleyle yaz, sonra ya değişim argümanı ve kes ve yapıştırla ispatla ya da onu bozan girdiyi, kuralın verdiği sonucu ve optimali yan yana koy. İspatsız iddia cevap sayılmaz.

Aynı sorunun devamı ispatın hangi adımının açgözlü seçim özelliği olduğunu soruyorsa cevap f(i₁) ≤ f(j₁) ≤ s(j₂) satırıdır. İsteklere ağırlık eklenince ne olacağını soruyorsa cevap iki isteklik karşı örnektir: [0, 2] ağırlık 1, [1, 5] ağırlık 10; kural 1'de kalır, optimal 10.

Dört tipik hata var. Kuralı ispatlamadan "açgözlü çalışır" demek. Problemin küçük bir varyantının kuralı bozduğunu fark etmemek: ağırlık eklemek, bölünebilirliği kaldırmak, para sistemini değiştirmek. Optimal altyapıyı açgözlü seçim özelliğiyle karıştırmak; ikisi ayrı iddialardır ve dinamik programlama bu ikisinden yalnızca optimal altyapıyı ister. Ve açgözlünün "yaklaşık" bir yöntem olduğunu sanmak; uyduğu problemde açgözlü tam olarak optimaldir.

### Sırada ne var

Ağırlıklı aralık çizelgelemede bir isteği almak ile almamak arasındaki karar, ancak ikisinin de sonuçları hesaplandıktan sonra verilebilir. Bütün seçenekleri denemek ise her yeni istekte olasılık sayısını ikiye katlar. Sıradaki makalenin konusu olan **dinamik programlama**, denemeyi bırakmadan bu patlamadan kaçınmanın yoludur.

## Kaynakça

- Demaine, E., Devadas, S. & Lynch, N. *6.046J Design and Analysis of Algorithms*, Lecture 1: Introduction — aralık çizelgeleme probleminin tanımı ve bağdaşma koşulu; dört seçim kuralının denenmesi (ilk üçü "Bad" olarak işaretli); en erken biten kuralının optimalliğinin tümevarımla ve f(i₁) ≤ f(j₁) değişimiyle ispatı; ağırlıklı hâlde açgözlünün artık çalışmadığı tespiti. MIT OpenCourseWare, Bahar 2015. [Bağlantı](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/ff2a7015ff913fc01f0381d8f5126a9a_MIT6_046JS15_lec01.pdf)
- Leiserson, C. E. *6.046J Introduction to Algorithms (SMA 5503)*, Lecture 16: Greedy Algorithms, Minimum Spanning Trees — açgözlü seçim özelliğinin açgözlü algoritmaların ayırt edici işareti olarak adlandırılması; optimal altyapının kes ve yapıştır argümanıyla ispatı. MIT OpenCourseWare, Güz 2005. [Bağlantı](https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-sma-5503-fall-2005/resources/lecture-16-greedy-algorithms-minimum-spanning-trees/)
- Borodin, A., Nielsen, M. N. & Rackoff, C. *(Incremental) Priority Algorithms*, Algorithmica, cilt 37, sayı 4, 2003, s. 295–326 — ağırlıklı aralık çizelgelemede, girdileri bir öncelik sırasıyla işleyip kararını geri almayan hiçbir algoritmanın sabit bir yaklaşıklık oranı tutturamadığı sonucu. [Bağlantı](https://www.cs.toronto.edu/~bor/Papers/priority-final.pdf)
- Kozen, D. & Zaks, S. *Optimal Bounds for the Change-Making Problem*, Theoretical Computer Science, cilt 123, sayı 2, 1994, s. 377–388 — kanonik para sisteminin tanımı (açgözlü her tutarda optimal) ve açgözlüyü bozan bir tutar varsa en küçüğünün c₃ + 1 < x < c_m + c_(m−1) aralığında olduğu sıkı sınır. [Bağlantı](https://doi.org/10.1016/0304-3975%2894%2990134-1)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 15. bölüm (Greedy Algorithms) — açgözlü seçim özelliği ile optimal altyapının tanımları, kesirli ve 0/1 sırt çantası karşılaştırması ve Huffman kodları. MIT Press, 2022. [Bağlantı](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 5.5 (Data Compression) — önek-serbest kodların tanımı ve örnek kümeler; hiçbir önek-serbest kodun Huffman'dan az bit kullanmadığı (Önerme A); alıştırmalarda her optimal önek-serbest kodun Huffman kodu olmadığı (A 26, B 24, C 14, D 13, E 12, F 11 örneği), Shannon–Fano yönteminin optimal olmadığı ve N simgelik ağacın 2N − 1 + N⌈log₂ N⌉ bitle gönderilebildiği. Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/55compression/)
- Cornell Üniversitesi, *CS 482: Proof Techniques: Greedy Stays Ahead*, Yaz 2005 ders notu — "açgözlü önde kalır" kalıbının adımları ve aralık çizelgelemeye uygulanışı. [Bağlantı](https://www.cs.cornell.edu/courses/cs482/2005su/handouts/greedy_ahead.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. Yüksek lisans yazılı sınavının konu başlıkları "Data Structures and Algorithms"ı içerir ve [bölüm sayfasında](https://cmpe.bogazici.edu.tr/graduate/ms-program/) [CMPE250 ders kaydına](https://registration.bogazici.edu.tr/ais/course/1336) bağlanır; kaydın içeriğinde algoritma tasarım teknikleri vardır. Açgözlü algoritmaların adıyla geçtiği ders [CMPE300 — Analysis of Algorithms](https://cmpe.bogazici.edu.tr/courses/cmpe300/)'tır.
