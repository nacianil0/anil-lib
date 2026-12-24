---
article_id: article_83074b17-3164-47fc-9bac-0073f002be24
title: "Tümevarım ve Özyineleme: Aynı Fikrin İki Yüzü"
slug: tumevarim-ve-ozyineleme-ayni-fikrin-iki-yuzu
category: discrete-math
level: intermediate
reading_order: 4
summary: "Sonsuz sayıda durumdan söz eden bir iddia sonlu bir argümanla nasıl ispatlanır? Yazı tümevarımı, güçlü biçimini ve iyi sıralama ilkesini küçük örneklerle kurar, sonra aynı düşünceyle kendini çağıran bir fonksiyonun doğruluğunu ispatlar."
tags:
  - tumevarim
  - guclu-tumevarim
  - iyi-siralama
  - ozyineleme
  - yapisal-tumevarim
content_hash: sha256:28da8b4f1d4f4da1f62ff5916ccc3f35ea3c6cc037ba96d966ac70842b7d9b17
classification_version: 1
classification_batch: 1
revised_at: "2026-12-24"
revision_note: "Güçlü tümevarımın ne zaman gerektiği, kopuk halkanın nerede aranacağı ve özyinelemenin ne zaman durduğu düzeltildi; bir fonksiyonun doğruluk ispatı eklendi."
---
## Sonsuz aileler hakkındaki iddialar

n² + n sayısı her n tam sayısı için çifttir. İddia sonsuz sayıda n'den söz eder, ama ispatına tek argüman yeter: rastgele bir n alırsın, n² + n'yi n(n + 1) diye yazarsın, ardışık iki sayıdan biri çift olduğu için çarpım da çifttir. Öteki n'ler hakkında hiçbir şey bilmen gerekmez.

Aynı yol şu fonksiyonda tıkanır: topla(1) = 1 ve n ≥ 2 için topla(n) = topla(n − 1) + n. Fonksiyon 1'den n'ye kadar olan sayıları, kendini bir küçük girdiyle çağırıp dönen cevaba n ekleyerek toplar. Bir sorunun cevabını böyle, aynı sorunun daha küçük hâlinin cevabından kurmaya **özyineleme (recursion)** denir. İddia, topla(n)'in her n ≥ 1 için n(n + 1) / 2 döndürdüğü olsun. Rastgele bir n aldığında topla(n) hakkında konuşmak için topla(n − 1)'i bilmen gerekir, o da topla(n − 2)'ye dayanır. Söyleyebildiğin şey koşulludur: topla(n − 1) formüle uyuyorsa topla(n) de uyar. Bir de en alttan eminsin: topla(1) formüle uyar.

**Tümevarım (mathematical induction)**, bu iki bilginin bütün aileyi ispatladığını söyler. Ne zaman gerektiği de buradan çıkar. Rastgele bir n'den tanımlarla sonuca varabiliyorsan tümevarıma ihtiyacın yoktur. n hakkındaki bilgi ancak daha küçük durumlardan geliyorsa tümevarım kurarsın.

## Tümevarımın anatomisi

Elinde her n doğal sayısı için tanımlı bir yüklem olsun: P(n). Tümevarım ilkesi şunu söyler:

Eğer **(a)** P(0) doğruysa ve **(b)** her n için "P(n) doğruysa P(n + 1) de doğrudur" önermesi doğruysa, o hâlde P(n) her doğal sayı için doğrudur.

Mantık makalesinin diliyle yazarsak ispatlaman gereken iki şey vardır: P(0) ve ∀n (P(n) → P(n + 1)). Bunların birincisine **taban durumu (base case)**, ikincisine **tümevarım adımı (inductive step)** denir. Adımın içinde doğru varsaydığın P(n) önermesi ise **tümevarım hipotezi (induction hypothesis)** adını alır.

Klasik sezgi merdivendir: taban durumu ilk basamağa çıkabildiğini, tümevarım adımı ise herhangi bir basamaktan bir sonrakine geçebildiğini gösterir. İkisi birlikte bütün basamaklara çıkabildiğin anlamına gelir.

Taban her zaman sıfır olmak zorunda değildir. Tabanı bir k tam sayısında kurup adımı n ≥ k için ispatlarsan, elde ettiğin sonuç "her n ≥ k için P(n)" olur. topla örneğinde k = 1'dir.

Özyinelemede de aynı zincir vardır, ama iki kez geçilir (Şekil 1). Önce çağrılar aşağı iner: topla(4), topla(3)'ü çağırır, o topla(2)'yi, o da topla(1)'i. Bu inişte hiçbir toplama yapılmaz. topla(1)'in cevabı bellidir ve cevaplar oradan yukarı çıkar: 1, sonra 1 + 2 = 3, sonra 3 + 3 = 6, sonra 6 + 4 = 10. Tümevarım bu dönüş yolunu izler. Tabandaki cevap doğrudur; doğru bir cevaptan kurulan bir sonraki cevap da doğrudur.

![İki sütun. Solda çağrılar topla(4), topla(3), topla(2), topla(1) diye aşağı iner. En altta taban etiketli ok sağ sütuna geçer. Sağda cevaplar aşağıdan yukarı çıkar: 1 = 1 · 2 / 2, sonra + 2 ile 3 = 2 · 3 / 2, + 3 ile 6 = 3 · 4 / 2, + 4 ile 10 = 4 · 5 / 2. Sağ sütunun başlığı her satırda n(n + 1) / 2 formülünün tuttuğunu söyler](assets/tumevarim-merdiveni-ozyineleme-acilimi.svg "Şekil 1 — topla fonksiyonunda çağrılar tabana iner, cevaplar tabandan yukarı kurulur")

Tümevarım hipotezinin kafa karıştıran yanı şudur: P(n)'i "doğru varsaymak", ispatlamak istediğin şeyi varsaymak gibi görünür. Değildir. İspatladığın şey P(n)'in kendisi değil, P(n) → P(n + 1) **koşullu önermesidir**. Mantık makalesindeki doğruluk tablosuna göre P(n) yanlışsa bu önerme zaten doğrudur. Onu bozabilecek tek durum P(n)'in doğru, P(n + 1)'in yanlış olmasıdır. Bu yüzden P(n)'i doğru sayıp P(n + 1)'e yürümek yeter; bu, önceki makaledeki doğrudan ispattır.

Varsayımın kapsamına da dikkat et. P(n)'i seçilmiş **tek bir** n için varsayıyorsun. "Her n için P(n)" diye varsaysaydın itiraz haklı olurdu: ispatlanacak şeyi baştan kabul etmiş olurdun ve taban durumuna da hiç ihtiyacın kalmazdı.

## Çalışılmış örnek: ilk n sayının toplamı

**İddia.** Her n ≥ 1 tam sayısı için 1 + 2 + ⋯ + n = n(n + 1) / 2.

**Strateji.** Önce P(n)'i açıkça yaz: P(n), "1 + 2 + ⋯ + n = n(n + 1) / 2" **cümlesidir**. "P(n) = n(n + 1) / 2" yazarsan P(n) bir sayı olur; sayı doğru ya da yanlış olamaz, "P(n) doğruysa" demenin de anlamı kalmaz. Sonra n = 1'de doğrula, n + 1 durumunda toplamın son terimini ayır ve tümevarım hipotezini yerine koy.

**Taban durumu.** n = 1 için sol taraf 1, sağ taraf 1 · 2 / 2 = 1. Eşitlik sağlanıyor.

**Tümevarım adımı.** Bir n ≥ 1 için P(n)'in doğru olduğunu varsayalım; yani 1 + 2 + ⋯ + n = n(n + 1) / 2 olsun. n + 1 durumunu yazalım:

1 + 2 + ⋯ + n + (n + 1) = [n(n + 1) / 2] + (n + 1).

Sağ tarafta (n + 1) parantezine ayıralım:

[n(n + 1) / 2] + (n + 1) = (n + 1) · [n / 2 + 1] = (n + 1)(n + 2) / 2.

Bu tam olarak P(n + 1)'in sağ tarafıdır. Adım tamamlandı, dolayısıyla iddia her n ≥ 1 için doğrudur.

**Savunma.** İspatın kritik yeri hipotezin **kullanıldığı** satırdır: köşeli parantezli ifadeyi yazdığın an. Bir tümevarım ispatını okurken ilk aranacak şey budur; hipotez hiç kullanılmamışsa ya ispat yanlıştır ya da iddia tümevarım gerektirmiyordur.

Sayısal bir kontrol de yapalım. 1'den 100'e kadar olan sayıları uçlardan eşleştirirsen (1 ile 100, 2 ile 99, …) her biri 101 eden 50 çift çıkar; toplam 5.050'dir. Formül de 100 · 101 / 2 = 5.050 verir. Kontrol ispatın parçası değildir, hata avıdır.

İkinci bir örnek, bölünebilirlik tarafından: her n ≥ 1 için n³ − n ifadesi 3'e bölünür. Taban durumda 1³ − 1 = 0 ve sıfır 3'e bölünür. Adımda (n + 1)³ − (n + 1) ifadesini açarsan n³ + 3n² + 3n + 1 − n − 1 = (n³ − n) + 3(n² + n) elde edersin; ilk parantez hipotez gereği 3'e bölünür, ikinci terim zaten 3'ün katıdır, toplam da 3'e bölünür. Kalıp aynı: **n + 1 durumunu, içinde n durumu görünecek biçimde yeniden yaz.**

Bu ikinci iddia tümevarım gerektirmez: n³ − n = (n − 1) · n · (n + 1) ardışık üç sayının çarpımıdır ve ardışık üç sayıdan biri 3'ün katıdır. Rastgele bir n'den doğrudan sonuca varmış olursun.

## Nerede kırılır: eksik taban, kopuk halka

Birinci hata **taban durumunu atlamaktır** ve klasik gösterimi şudur: P(n) yüklemi "n = n + 1" olsun. Tümevarım adımı kusursuz yürür: n = n + 1 varsayıp iki tarafa 1 eklersen n + 1 = n + 2 elde edersin, yani P(n + 1). İddia ise hiçbir n'de doğru değildir. Basamaklar birbirine bağlıdır, ama ilk basamağa çıkamadığın için bu bağ seni hiçbir yere götürmez.

İkinci hata daha sinsidir: adımın **bazı n değerleri için geçerli olmaması**. MIT'nin *Mathematics for Computer Science* ders notlarında bunun klasik örneği verilir (5.1.6, "A Faulty Induction Proof"): "her n atlık kümede bütün atlar aynı renktedir" iddiası tümevarımla "ispatlanır". Taban durumu doğrudur; tek atlık bir kümede bütün atlar aynı renktedir. Adımda n + 1 atlık kümenin ilk n atı ve son n atı ayrı ayrı ele alınır; her iki alt küme hipotez gereği tek renktir ve **ortak atlar üzerinden** birleştirilir.

Argüman n = 1 için çöker: iki atlık bir kümede "ilk 1 at" ile "son 1 at" kümelerinin ortak elemanı yoktur, dolayısıyla renkleri birbirine bağlayacak köprü de yoktur. P(1) → P(2) halkası kopuktur. Sonraki bütün halkalar sağlamdır, ama taban onlara ulaşamaz.

Buradaki hata hipotezi varsaymak değildi; onu varsaymak her adımda serbesttir. Yanlış olan, adımın içindeki "iki alt kümenin ortak atı vardır" cümlesiydi. O cümle n ≥ 2 iken doğru, n = 1'de yanlıştır. Pratik kural da bundan çıkar: adımdaki her cümle için **hangi n'lerde doğru olduğunu** sor. En küçük değerle başlamak iyidir, çünkü ortak eleman ya da önceki parça çoğu zaman orada eksik kalır. Yalnız orada aramak yetmez. Önceki makaledeki n² + n + 41 sayısı n = 0'dan 39'a kadar her değerde asaldır, 40'ta 41 · 41 olur. "Biri asalsa sonraki de asaldır" diyen bir adımın ilk kopuk halkası 39'dan 40'a geçiştedir; n = 0, 1 ve 2'yi denemek onu göstermez.

## Güçlü tümevarım

Bazen n + 1 durumu hemen önceki n durumundan çıkmaz, daha gerideki bir duruma yaslanır. **Güçlü tümevarım (strong induction)** buna izin verir: adımda yalnızca P(n)'i değil, "n + 1'den küçük bütün değerler için, yani tabandan n'ye kadar P doğrudur" ifadesini varsayarsın. Şimdiye kadar kullandığımız, yalnız bir önceki duruma yaslanan biçime de **zayıf** ya da sıradan tümevarım (weak, ordinary induction) denir.

Aynı adımı bir kaydırarak da yazabilirsin: n'den küçük bütün durumları varsay, n'yi göster. Aşağıdaki iki ispat böyle yazıldı. Şekil 2'nin ilk iki panelinde kesik çerçeve, adımda neyi varsayabildiğini gösterir; üçüncü panel bir sonraki bölümün konusudur.

![Üç panel. Zayıf tümevarımda kesik çerçeve yalnız P(n)'i içine alır ve adım oku P(n + 1)'e gider. Güçlü tümevarımda kesik çerçeve P(1), P(2), …, P(n) durumlarının hepsini alır, adım oku yine P(n + 1)'e gider. İyi sıralama ilkesinde karşı örneklerin boş olmayan kümesi C'den en küçük eleman c seçilir; c'nin karşı örnek olmadığı ya da daha küçüğünün bulunduğu görülür ve çelişkiyle C'nin boş olduğu sonucuna varılır](assets/zayif-guclu-tumevarim-iyi-siralama.svg "Şekil 2 — Adımda neyi varsayabilirsin: yalnız bir önceki durum, bütün küçük durumlar, en küçük karşı örnek")

**İddia.** 1'den büyük her tam sayı, asal sayıların çarpımı olarak yazılabilir.

**Strateji.** n'nin asal olup olmamasına göre durum ayrımı yap; asal değilse onu iki **daha küçük** çarpana böl ve her ikisine hipotezi uygula.

**Taban durumu.** n = 2 asaldır; tek terimli bir çarpım olarak kendisi bir asal çarpanlara ayrılıştır.

**Tümevarım adımı.** n > 2 olsun ve 2 ile n − 1 arasındaki bütün sayıların asal çarpanlara ayrılabildiğini varsayalım. İki durum var. n asalsa iş bitmiştir. n asal değilse, tanım gereği n = a · b olacak biçimde 1 < a ve 1 < b koşullarını sağlayan tam sayılar vardır. a en az 2 olduğundan b = n / a en çok n / 2'dir; aynısı a için de geçerlidir, yani ikisi de n'den küçüktür. Hipotez a ve b için geçerlidir, yani ikisi de asal çarpımı olarak yazılabilir. Bu iki çarpımı yan yana koymak n'nin asal çarpanlara ayrılışını verir.

**Savunma.** n − 1'in asal çarpanlarını bilmek burada işe yaramaz: a ile b en çok n / 2'dir, n − 1 hiçbir zaman onlardan biri olmaz. Hangi sayılar oldukları da n'ye göre değişir. Bu yüzden n'den küçük **her** değeri varsaydık. Seçim ölçütü şudur: adım yalnız hemen önceki duruma yaslanıyorsa zayıf tümevarım yeter. Daha geriye yaslanıyorsa, kaç adım geri gittiğini tam olarak bilsen de güçlü tümevarımı kur.

İkinci örnekte bu uzaklık bellidir: 8'den büyük veya eşit her tam sayı, 3'lerin ve 5'lerin toplamı olarak yazılabilir. Taban durumları üç tanedir: 8 = 3 + 5, 9 = 3 + 3 + 3, 10 = 5 + 5. Adımda n ≥ 11 için n − 3 sayısına bakılır; bu sayı 8'den büyük veya eşittir, hipotez gereği yazılabilir, üzerine bir 3 eklemek n'yi verir.

Üç taban gerekmesinin nedeni adımın üç geriye bakmasıdır. 9 ve 10 için üç geri gidince 6 ve 7'ye, yani ailenin dışına düşersin. 10'u elle göstermeyi unutursan 10, 13, 16, 19 diye giden sayılar ispatlanmamış kalır, ötekiler ispatlanır. Kural genelleşir: **adım hangi n'lerde tabanın altındaki bir duruma bakıyorsa, o n'leri elle göstermen gerekir.**

Adı yanıltmasın: zayıf ve güçlü tümevarım **güç bakımından denktir**, biriyle ispatlanabilen her şey diğeriyle de ispatlanabilir. Nedenini görmek için iddiayı büyüt. Q(n), "tabandan n'ye kadar P'nin hepsi doğrudur" demek olsun. P üzerinde güçlü tümevarım yaptığında Q(n)'den P(n + 1)'i çıkarırsın; Q(n) ile P(n + 1) birlikte Q(n + 1)'dir. Demek ki yaptığın iş, Q üzerinde sıradan tümevarımdır. Q daha büyük bir iddiadır ama ispatı daha kolaydır, çünkü adımda varsayabildiğin şey de onunla büyür. Bir tümevarım adımı tıkandığında daha güçlü bir iddia seçmek bu yüzden işe yarayabilir.

## İyi sıralama ilkesi

Merdiven bir benzetmeydi. Taban ile adımın neden bütün aileye yettiğini gösteren gerekçe şu ilkeye dayanır: doğal sayıların boş olmayan her alt kümesinin bir **en küçük elemanı vardır**. Buna **iyi sıralama ilkesi (well ordering principle)** denir.

Tabanı ve adımı gösterdin, yine de P bir yerde yanlış olsun. Yanlış olduğu en küçük değere c diyelim. c taban olamaz, çünkü tabanı gösterdin. Öyleyse c − 1 de ailenin içindedir ve P(c − 1) doğrudur; c'den küçük bir karşı örnek yoktur. Adım P(c − 1)'den P(c)'yi verir. P(c) hem yanlış hem doğru olamaz, demek ki P hiçbir yerde yanlış değildir. Tersine, ilkenin kendisi de tümevarımla ispatlanabilir; ikisi bu yüzden denktir.

Aynı düşünce doğrudan bir ispat kalıbı olarak da kullanılır. İddianın yanlış olduğunu varsay ve **en küçük karşı örneği (smallest counterexample)** al. Sonra ya daha küçük bir karşı örnek bul ya da elindekinin karşı örnek olmadığını göster. MIT ders notları asal çarpanlara ayırma teoremini (Teorem 2.3.1) ikinci yolla ispatlar. Asal çarpımı olarak yazılamayan en küçük sayı n olsun. n asal olamaz, asal olsaydı kendisi tek terimli bir çarpım olurdu. Öyleyse n = a · b'dir. a ile b, n'den küçük oldukları için karşı örnek değildir, ikisi de asal çarpımı olarak yazılır. Yan yana koyunca n de yazılmış olur, oysa yazılamayan sayı oydu.

**Tümevarım, güçlü tümevarım ve iyi sıralama aynı gerçeğin üç sunumudur**: doğal sayılarda sonsuza kadar geriye gidilemez. Her sayı kümesi böyle değildir. Negatif tam sayılarda her sayının bir küçüğü vardır; pozitif bir kesri sonsuza kadar ikiye bölebilirsin. Böyle bir ailede karşı örneklerin bir en küçüğü olacağına güvenemezsin, tümevarım da bu biçimiyle kurulamaz.

## Özyineleme: aynı fikrin ikinci yüzü

**Özyinelemeli tanım (recursive definition)** iki parçadan oluşur: bir veya birkaç **taban durumu** ve daha küçük durumlara başvuran bir **özyineleme kuralı**. Faktöriyel bunun en sade örneğidir: 0! = 1 ve n ≥ 1 için n! = n · (n − 1)!. Fibonacci sayıları iki taban durumu ister: F(0) = 0, F(1) = 1 ve n ≥ 2 için F(n) = F(n − 1) + F(n − 2). Kural iki geriye baktığı için F(1)'e uygulanamaz, F(−1)'i isterdi. 3'ler ve 5'ler örneğindeki üç tabanın nedeni de buydu.

Tanımın iki parçası ispatın iki parçasına malzeme olur, ama onların yerini tutmaz. Kural, bir cevabı daha küçük cevaplardan hesaplar. Tümevarım adımı, o küçük cevaplar doğruysa hesaplananın da doğru olduğunu gösterir. Yanlış bir kural da sorunsuz çalışıp yanlış cevap döndürebilir; bunu, adımın ispatlanamaması ortaya çıkarır. Nesne kendi küçük hâllerinden kurulduğu için, hakkındaki bir iddiada ilk denenecek araç tümevarımdır.

Hanoi kuleleri (Towers of Hanoi) probleminde üç çubuk ve bir çubukta üst üste duran, yukarı çıktıkça küçülen n disk vardır. Her hamlede bir çubuğun en üstündeki diski alırsın ve büyük bir diski küçüğün üstüne koyamazsın. Kuleyi başka bir çubuğa taşıyan özyinelemeli çözüm şudur: üstteki n − 1 diski ara çubuğa taşı, en büyük diski hedefe koy, n − 1 diski onun üstüne taşı. Harcanan hamle sayısı T(1) = 1 ve T(n) = 2 · T(n − 1) + 1 eşitliklerini sağlar. Bir dizinin terimini önceki terimleriyle veren böyle bir eşitliğe yineleme bağıntısı (recurrence) denir.

Bağıntının ilk değerleri 1, 3, 7, 15, 31'dir; hepsi 2'nin bir kuvvetinin bir eksiğidir. Bu bir tahmindir. Tümevarım tahmini bulmaz, eldekini doğrular.

**İddia.** Her n ≥ 1 için T(n) = 2ⁿ − 1.

**Taban durumu.** T(1) = 1 ve 2¹ − 1 = 1.

**Tümevarım adımı.** T(n) = 2ⁿ − 1 varsayalım. O hâlde

T(n + 1) = 2 · T(n) + 1 = 2 · (2ⁿ − 1) + 1 = 2ⁿ⁺¹ − 2 + 1 = 2ⁿ⁺¹ − 1.

Adım kapandı. İlk eşitlik bağıntının kuralı, ikincisi hipotezdir.

Bundan daha az hamleyle taşınamayacağı da tümevarımla görülür. n diski taşımanın en az hamle sayısına M(n) diyelim; M(1) = T(1) = 1. En büyük disk **ilk kez** oynamadan önce üstü ve gideceği çubuk boşalmış, yani diğer n − 1 disk üçüncü çubukta toplanmış olmalıdır: en az M(n − 1) hamle. Disk en az bir hamle yapar. **Son kez** oynadıktan sonra da öteki n − 1 disk yeniden onun üstüne taşınır: en az M(n − 1) hamle daha. Hipotez M(n − 1) ≥ T(n − 1) der, buradan M(n) ≥ 2 · T(n − 1) + 1 = T(n) çıkar. Çözümümüz T(n) hamleyle bitirdiğine göre M(n) = T(n).

Buraya kadar hamleleri saydık. Bir fonksiyonun **doğru cevap döndürdüğünü** ispatlamak için P(n)'i cevap hakkında yazarsın. Üs alan şu fonksiyonu alalım: us(a, 0) = 1. n ≥ 1 ise n / 2'yi aşağı yuvarla, buna m de, y = us(a, m) değerini hesapla; n çiftse y · y, tekse a · y · y döndür. us(3, 5) çağrısı 5, 2, 1, 0 diye iner, cevaplar 1, 3, 9, 243 diye çıkar ve 3⁵ = 243'tür.

**İddia.** P(n): "us(a, n) çağrısı aⁿ döndürür." Her n ≥ 0 için doğrudur.

**Taban durumu.** n = 0 için 1 döner ve a⁰ = 1'dir.

**Küçülme.** n ≥ 1 iken 0 ≤ m < n. Her çağrıda ikinci girdi küçülür ve hiçbir zaman 0'ın altına inmez; çağrılar tabana varır.

**Tümevarım adımı.** m, n'den küçük olduğu için hipotez y = aᵐ der. O hâlde y · y = a²ᵐ olur. n çiftse 2m = n'dir ve dönen değer aⁿ'dir. n tekse 2m + 1 = n'dir; bir a çarpanı daha eklenince yine aⁿ çıkar.

Adım n − 1'e değil m'ye yaslandığı için bu, güçlü tümevarımdır. Tek n'lerdeki a çarpanını unutsaydın fonksiyon us(2, 5) için 32 yerine 1 döndürürdü. Taban doğru, küçülme sağlam kalırdı; ispat adımın tek n satırında takılır ve hatanın yerini gösterirdi.

Aynı üç iş her özyinelemeli fonksiyonda yapılır:

1. Taban durumunun doğru cevabı verdiğini göster.
2. Her çağrıda, değeri doğal sayı olan bir büyüklüğün küçüldüğünü ve çağrının tabanı atlayıp tanımın dışına çıkmadığını göster. Sonlanmayı bu verir, çünkü doğal sayılarda sonsuza kadar geriye gidilemez.
3. Küçük çağrıların doğru cevap verdiğini varsayıp birleştirme adımının bütünü doğru kurduğunu göster.

İkinci işte yalnız "girdi küçülüyor" demek yetmez. g(0) = 0 ve öteki her n için g(n) = 1 + g(n − 2) tanımında g(6) düzgünce 3 döndürür. g(7) ise 5, 3, 1 diye iner, 0'ı atlayıp −1'e geçer ve hiç durmaz. İki geriye bakan kural burada da iki taban ister.

## Yapısal tümevarım

Tümevarım yalnızca sayılar üzerinde çalışmaz. Bir küme özyinelemeli olarak tanımlanmışsa, o kümenin bütün elemanları hakkında **yapısal tümevarım (structural induction)** yapılabilir: taban elemanlarında iddiayı göster, sonra kurma kurallarının iddiayı koruduğunu göster.

Örnek olarak dengeli parantez dizilerini alalım. Küme şöyle tanımlansın: boş dizi dengelidir; s dengeliyse "(" s ")" dizisi de dengelidir; s ve t dengeliyse s ile t'nin yan yana yazılışı da dengelidir; başka hiçbir dizi dengeli değildir. Bu kümedeki her dizide açılan ve kapanan parantez sayısının eşit olduğunu göstermek üç satırlık bir yapısal tümevarımdır: boş dizide ikisi de sıfırdır; birinci kural her iki sayıyı bir artırır; ikinci kural iki eşit çifti toplar.

İspat tanımın sonundaki "başka hiçbir dizi dengeli değildir" sözüne dayanır. O söz sayesinde her dengeli dizi boş diziden başlar ve sonlu sayıda kuralla kurulur; başlangıçta doğru olan ve her kuralın koruduğu bir özellik de hepsinde doğru kalır. O söz olmasaydı "((" dizisini de içeren bir küme, boş diziyi içerme koşuluna ve iki kurala uyabilirdi. Doğal sayılar da böyle kurulur: 0'dan başlar, tek kural "bir ekle"dir. Sayılar üzerindeki tümevarım, yapısal tümevarımın bu özel hâlidir.

Listeler, ikili ağaçlar ve dilbilgisi kuralları da çoğu zaman özyinelemeli tanımlanır. Onlar hakkındaki ispatlarda aynı kalıbı kurarsın: nesneyi kendinden küçük, aynı türden parçalara ayır, hipotezi parçalara uygula, bütünü geri kurarken özelliğin korunduğunu göster.

## Mülakatta nasıl görünür

Tümevarım ispatını okuyan kişi, ister yazılı kâğıdını değerlendirsin ister doktora sözlüsünde karşında otursun, adımda neyi varsaydığını, tabanın neden yettiğini ve hangi biçimi neden seçtiğini görmek ister. İspatını bitirince bunlara ondan önce sen bak:

1. **P(n) bir cümle mi?** "Tümevarımla ispatlarım" henüz cevap değildir. Neyin doğru olduğunu söyleyen cümleyi, n'nin hangi değerlerden başladığıyla birlikte yaz.
2. **Adım hangi duruma yaslanıyor?** Hemen önceki duruma yaslanıyorsa zayıf tümevarım yeter; us fonksiyonundaki gibi daha geriye yaslanıyorsa bütün küçük durumları varsaydığını yaz.
3. **Taban yetiyor mu?** Adımı tabandan sonraki ilk birkaç n için elle izle. Baktığı durum tabanın altında kalıyorsa o n'yi de tabana ekle.
4. **Hipotez hangi satırda giriyor?** O satırın yanına "hipotez gereği" yaz. Böyle bir satır bulamıyorsan ispatı baştan düşün.
5. **Adımdaki her cümle bütün n'lerde doğru mu?** Atlardaki "ortak at vardır" gibi, yalnız bazı değerlerde tutan bir cümle ara.

## Kaynakça

- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (ders notları), 2. bölüm (The Well Ordering Principle), 5. bölüm (Induction) ve 6. bölüm (Recursive Data Types). MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Rosen, K. H. *Discrete Mathematics and Its Applications*. McGraw Hill. 7. baskıda 5.1–5.3, 6. baskıda 4.1–4.3 (Mathematical Induction; Strong Induction and Well-Ordering; Recursive Definitions and Structural Induction); özyinelemeli fonksiyonların doğruluğu için 6. baskıda 4.4 (Recursive Algorithms). [Bağlantı](https://www.mheducation.com/highered/product/Discrete-Mathematics-and-Its-Applications-Rosen.html)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE220 — Discrete Computational Structures*. Boğaziçi Üniversitesi. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe220/)
