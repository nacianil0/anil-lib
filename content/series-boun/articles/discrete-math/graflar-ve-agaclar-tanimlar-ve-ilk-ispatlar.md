---
article_id: article_13f4a74b-8d5b-4363-a38d-2db536b3cd53
title: "Graflar ve Ağaçlar: Tanımlar ve İlk İspatlar"
slug: graflar-ve-agaclar-tanimlar-ve-ilk-ispatlar
category: discrete-math
level: intermediate
reading_order: 7
summary: "Dört bilgisayarı birbirine bağlamak için en az kaç kablo gerekir? Grafın temel tanımlarını kurar, ilk teoremleri uçları sayarak ve grafı küçülterek ispatlar, elindeki grafın ağaç olduğunu hangi yollarla gösterebileceğini açıklar."
revised_at: "2026-12-24"
revision_note: "Kenar saymanın ya da her düğüme bir yol bulmanın ağaç olduğunu göstermeye yettiği izlenimi düzeltildi; ikisinin de yanıldığı örnekler eklendi. Birbirini bekleyen iki iş de döngü sayılır."
tags:
  - graf
  - agac
  - derece
  - el-sikisma-lemmasi
  - kapsayan-agac
content_hash: sha256:1ada316dc87e4a1f4a6d0265479fd788e4c2e7ae61caf5f43a223b2d99d45623
classification_version: 1
classification_batch: 2
---
## Neden graf dili?

Dört bilgisayarı üç kabloyla birbirine bağlayabilirsin: birinciyi ikinciye, ikinciyi üçüncüye, üçüncüyü dördüncüye. Aynı üç kabloyu ilk üç bilgisayar arasında bir üçgen kurmaya harcarsan dördüncü dışarıda kalır. Kablo sayısı aynı, sonuç farklı. Bu farkı on bin bilgisayarda, düzenleri tek tek çizmeden de söyleyebilmek için bağlantının kendisinden söz eden bir dil gerekir.

O dil **graftır (graph)**. Graf yalnız iki şeyi tutar: hangi nesneler var ve hangi ikililer birbirine bağlı. Kablonun uzunluğunu, makinenin yerini, çizimin biçimini atar.

Bir problemi grafa çevirmek, neyin düğüm neyin kenar olduğuna karar vermektir. Bir paket yöneticisinde paketler düğüm, "şuna ihtiyaç duyar" ilişkisi kenardır. Bu çeviriden sonra "paketleri hangi sırayla kurayım?" sorusu grafın biçimine dair bir soruya döner: iki paket birbirine ihtiyaç duyuyorsa geçerli bir sıra yoktur.

## Düğüm, kenar, derece

Bir **basit graf (simple graph)** iki şeyden oluşur: boş olmayan sonlu bir **düğüm (vertex, eş anlamlısı node)** kümesi V ve bir **kenar (edge)** kümesi E. Her kenar iki farklı düğümden oluşan bir kümedir. Bu iki düğüme kenarın uçları (endpoint) denir; aynı kenarla bağlanan iki düğüm **komşudur (adjacent)**. |E|, kenar sayısını gösterir. Aynı grafı kâğıda çok farklı biçimlerde çizebilirsin; grafı belirleyen, hangi ikililerin bağlı olduğudur.

Tanımdan iki sonuç çıkar. Kenar iki *farklı* düğümün kümesi olduğu için bir düğümden kendine giden kenar, yani **ilmek (self-loop)**, basit grafta yoktur. Kenarlar bir *küme* oluşturduğu için aynı iki düğüm arasında iki kenar da yoktur; buna izin veren yapıya **çoklu graf (multigraph)** denir. Bu yazıda "graf" dediğimizde basit grafı kastediyoruz.

Bir düğümün **derecesi (degree)**, ona değen kenarların sayısıdır ve derece(v) diye yazılır. Basit grafta bu, düğümün komşu sayısıdır. Derece sıfır olabilir: hiçbir kenara değmeyen düğüm yalıtıktır (isolated).

Kenarların yönü olduğunda yapı **yönlü graf (directed graph, digraph)** olur ve kenarlar sıralı ikililere döner. Bu, kümeler makalesindeki bağıntı tanımının aynısıdır: bir kümedeki ikili bağıntı ile yönlü graf aynı nesnenin iki adıdır. Basit grafa karşılık gelen bağıntı hem simetrik hem yansımasızdır: a b'ye bağlıysa b de a'ya bağlıdır ve hiçbir eleman kendisine bağlı değildir. Bağımlılıkta ise ilişki yönlüdür. Orada hiçbir iş, dolaylı yoldan bile, kendisini bekleyemez; iki işin birbirini beklemesi de döngüdür. Bu yazıdaki tanımlar ve teoremler yönsüz graf içindir, yönlü grafa aynen taşınmaz.

İki graf ailesi sık sık isimleriyle anılır. **Tam graf (complete graph)** Kₙ, n düğümün her ikilisi arasında kenar taşır; kenar sayısı, sayma makalesindeki ikili seçimin sayısıdır: C(n, 2) = n(n − 1) / 2. Beş düğümlü K₅'in on kenarı vardır. **Döngü grafı (cycle graph)** Cₙ ise n ≥ 3 düğümü tek bir halka hâlinde dizer ve n kenarı vardır.

## El sıkışma lemması

**El sıkışma lemması (handshaking lemma).** Bir grafta bütün düğümlerin derecelerinin toplamı, kenar sayısının iki katıdır.

**İspat.** Aynı koleksiyonu iki farklı yoldan sayıyoruz: "uç" koleksiyonunu, yani (düğüm, o düğüme değen kenar) çiftlerini. Düğümler üzerinden saydığımızda her düğüm kendi derecesi kadar çift üretir; toplam, derecelerin toplamıdır. Kenarlar üzerinden saydığımızda her kenarın iki ucu olduğu için her kenar tam iki çift üretir; toplam 2·|E| olur. Aynı koleksiyonun iki sayımı eşit olmak zorundadır.

Adı buradan gelir: bir partide herkesin kaç kişiyle tokalaştığını toplarsan, sonuç gerçekleşen tokalaşma sayısının iki katıdır; çünkü her tokalaşma iki kişi tarafından sayılır. Şekil 1 bunu küçük bir graf üzerinde gösteriyor.

![Solda a, b, c, e, d düğümleri bir beşgenin köşelerinde; beş kenar çevrede, altıncısı a ile c arasında. a ve c'nin derecesi 3, öbür üçünün 2; derecesi tek olan a ve c renkli. Sağda aynı uçlar iki yoldan sayılıyor: düğümlerden 3 + 2 + 3 + 2 + 2 = 12, kenarlardan 6 kenar × 2 uç = 12. Kutuda "derece toplamı = 2 × kenar sayısı" yazıyor. Altında tek dereceli düğümlerin sayısının 2, yani çift olduğu ve nedeni: toplam çift, çift derecelilerin katkısı çift, öyleyse tek terimlerin sayısı da çift](assets/el-sikisma-lemmasi.svg "Şekil 1 — El sıkışma lemması ve tek dereceli düğüm sonucu")

**Sonuç (corollary).** Her grafta derecesi tek olan düğümlerin sayısı çifttir.

**İspat.** Düğümleri iki gruba ayır: derecesi çift olanlar ve tek olanlar. Bütün derecelerin toplamı 2·|E| olduğuna göre çift bir sayıdır. Çift dereceli düğümlerin katkısı da çifttir. Dolayısıyla tek dereceli düğümlerin dereceleri toplamı çift olmak zorundadır. Bu tek sayıları ikişer ikişer topla: her ikilinin toplamı çifttir. Eşsiz bir tek sayı kalsaydı toplam tek olurdu; demek ki kalmaz, tek dereceli düğümlerin sayısı çifttir.

**Problem.** Yedi kişilik bir grupta herkesin tam olarak üç arkadaşı olabilir mi? (Arkadaşlık karşılıklıdır.)

**Strateji.** Grubu grafa çevir: kişiler düğüm, arkadaşlıklar kenar. İddia, her düğümün derecesinin 3 olmasıdır. Derece toplamına bak.

**Adımlar.** Yedi düğümün her birinin derecesi 3 ise derecelerin toplamı 21'dir. El sıkışma lemmasına göre bu toplam 2·|E| olmalı, yani çift olmalıdır. 21 tektir. Böyle bir graf yoktur.

**Savunma.** İmkânsızlığı göstermek çoğu zaman zordur, çünkü bütün olasılıkları dışlaman gerekir. Burada yedi kişilik arkadaşlık düzenlerinin hiçbirini denemedik. Her grafın uymak zorunda olduğu bir kural vardı, istenen düzen onu bozuyordu. Kural toplamın yalnız tek mi çift mi olduğuna (parity) bakar.

Kural ters yönde çalışmaz. On kişide herkesin üç arkadaşı olsun istersen toplam 30, kenar sayısı 15 çıkar ve böyle bir graf vardır: beşer kişilik iki halka kur, karşılıklı duranları birbirine bağla. Herkesin kendi halkasında iki, karşı halkada bir arkadaşı olur. Grafın var olduğunu kanıtlayan bu çizimdir; toplamın çift çıkması buna yetmezdi. Üç kişide dereceler 2, 2, 0 olsun: toplam 4, yine çift. Ama iki arkadaşı olan biri öteki iki kişiyle de arkadaştır, o zaman kimse arkadaşsız kalamaz. Toplam tekse graf yoktur; toplam çiftse henüz bir şey bilmiyorsun.

## Yürüyüş, yol, döngü, bağlılık

**Yürüyüş (walk)**, ardışık her iki düğümü bir kenarla bağlı olan bir düğüm dizisidir; düğümler ve kenarlar tekrarlanabilir. Uzunluğu, attığın adım sayısıdır: a, b, a yürüyüşü tek bir kenar kullanır ama uzunluğu 2'dir. **Yol (path)**, bütün düğümleri farklı olan bir yürüyüştür. **Döngü (cycle; bazı metinlerde çevrim)** ise en az üç farklı düğümden geçip başladığı düğümde biten ve bunun dışında düğüm tekrarı olmayan bir yürüyüştür.

"En az üç" koşulu, bir kenarda gidip gelmeyi dışarıda bırakır. Koşul olmasaydı u, v, u yürüyüşü de döngü sayılırdı. O zaman bir kenarı bile olan her graf döngülü olur, "döngüsüz" sözü yalnız kenarsız grafları anlatırdı.

Bir yürüyüş varsa aynı iki uç arasında bir yol da vardır. Aynı düğüme ikinci kez uğradığında iki uğrayışın arasını atarsın: u, x, y, x, w yürüyüşünden geriye u, x, w kalır. Yürüyüş her kesişte kısaldığı için işlem biter ve hiçbir düğümü tekrar etmeyen bir dizi kalır.

İki düğüm, aralarında bir yol varsa **bağlıdır (connected)**; her düğüm kendine sıfır uzunluklu yolla bağlıdır. Grafın kendisi, düğümlerinin her ikilisi bağlıysa bağlıdır. Bağlı olmayan bir graf, kendi içinde bağlı parçalara ayrılır; bunlara **bağlı bileşen (connected component)** denir. Bir graf, tam olarak bir bağlı bileşeni varsa bağlıdır.

Bir bilgisayar ağının bağlı olması "her makineden her makineye ulaşılır" demektir; bileşen sayısı, ağın kaç adaya bölündüğünü söyler.

Bağlılık bir **denklik bağıntısıdır**. Her düğüm kendine bağlıdır (yansımalı). Kenarların yönü olmadığı için u'dan v'ye giden yol tersinden de yürünür (simetrik). u'dan v'ye ve v'den w'ye yol varsa ikisini uç uca ekleyip bir yürüyüş elde eder, onu az önceki gibi keserek yola çevirirsin (geçişli). Kümeler makalesinde gördüğümüz teorem de şunu söylüyordu: bir denklik bağıntısı kümeyi parçalara ayırır. Bağlı bileşenler o parçalardır; bu yüzden her düğüm tam olarak bir bileşendedir. Yönlü grafta simetri kaybolur: u'dan v'ye gidebilmek, geri dönebilmek demek değildir.

## Ağaçlar ve yapraklar

Döngüsü olmayan graf **orman (forest)**, bağlı ve döngüsüz graf ise **ağaç (tree)** diye adlandırılır. Bir ormanın her bağlı bileşeni bir ağaçtır. Bağlılık koşulunu unutmak kolaydır: aralarında kablo olmayan iki ayrı zincirde döngü yoktur, ama ikisi birlikte ağaç değil ormandır.

Ağaç iki şeyi aynı anda verir: her düğüme erişilebilir (bağlı) ve fazlalık yoktur (döngüsüz).

Ağaçta derecesi 1 olan düğüme **yaprak (leaf)** denir. Klasör ağacı gibi köklü ağaçlarda yaprak "çocuğu olmayan düğüm" demektir ve iki tanım her zaman aynı düğümleri seçmez. Kök klasörde yalnız src, onun içinde de iki dosya varsa derecesi 1 olan üç düğüm vardır: kök ve iki dosya. Çocuğu olmayan ise yalnız iki dosyadır. Bu yazıdaki ağaçların kökü yok, yaprak derece 1 demek.

Dört bilgisayara yeten üç kablo, genel bir kuralın örneğidir: n düğümlü her ağacın n − 1 kenarı vardır. Bunu düğüm sayısı üzerinden tümevarımla ispatlayacağız ve ispatın yönü önemli. Büyük ağaçtan bir yaprak silip küçüğe ineceğiz. Küçük ağaca düğüm ekleyip büyütmek de aynı kapıya çıkar gibi durur, ama her büyük ağacın bu yolla elde edildiğini göstermez.

Bu boşluğun nasıl yanılttığını yanlış bir iddiada görebilirsin: "Her düğümünün derecesi en az 1 olan graf bağlıdır." İddianın n düğüm için doğru olduğunu varsay, böyle bir grafa yeni bir düğüm ekle ve onu en az bir kenarla bağla. Graf bağlı kalır, ispat bitmiş gibi görünür. Oysa a–b ve c–d kenarlarından oluşan dört düğümlü grafta bütün dereceler 1'dir ve graf bağlı değildir. Ekleyerek bu grafa hiç varamazdın: hangi düğümünü silsen eşi yalnız kalır, yani onun üç düğümlü geçerli bir öncülü yoktur. Ekleyerek yürüyen ispat bu grafı hiç hesaba katmamıştı. İşe herhangi bir büyük grafı alıp küçülterek başlasaydın onunla karşılaşırdın.

Yaprak silerek inmek, tümevarım makalesindeki yapısal tümevarımın yakın akrabasıdır. Ağaçları "tek düğüm bir ağaçtır; bir ağaca yeni bir düğümü tek kenarla eklemek yine ağaç verir" diye özyinelemeli tanımlasaydık, aynı ispat o tanım üzerinde yapısal tümevarım olurdu. Ama bizim tanımımız "bağlı ve döngüsüz"; bu yüzden her ağacın bir yaprağı olduğunu, yani küçültmenin her zaman mümkün olduğunu ayrıca göstermemiz gerekiyor.

**Lemma.** En az iki düğümü olan her ağacın en az iki yaprağı vardır.

**İspat (en uzun yol argümanı).** Bir yol düğüm tekrarlamadığı için n düğümlü grafta en çok n − 1 kenar taşır; demek ki yolların en uzunu vardır. (Yürüyüşler için bunu söyleyemezdik: u, v, u, v diye istediğin kadar uzatabilirsin.) En uzun yola v₀, v₁, …, v_k diyelim. Ağaç bağlı ve en az iki düğümlü olduğundan en az bir kenarı vardır, yani k ≥ 1. Uçtaki v₀'ın derecesinin 1 olduğunu gösterelim. Diyelim ki v₀'ın v₁ dışında bir komşusu u var. İki durum mümkündür. u yol üzerinde değilse, u'yu başa ekleyerek daha uzun bir yol elde ederiz; bu, yolun en uzun olmasıyla çelişir. u yol üzerindeyse, diyelim u = v_i (i ≥ 2), o zaman v₀'dan v_i'ye giden yol parçası ile v_i'den v₀'a giden kenar bir döngü kapatır; bu da ağacın döngüsüz olmasıyla çelişir. Demek ki v₀'ın tek komşusu vardır ve yapraktır. Aynı argüman v_k için de geçerlidir; iki uç farklı düğüm olduğuna göre en az iki yaprak vardır.

Bu ispatın adı **ekstremal argümandır (extremal argument)**: "en uzun", "en küçük", "en ağır" olan nesneyi seç ve onun uç olmasından çelişki türet. Tümevarım makalesinde en küçük karşı örneği seçip ondan daha küçüğünü üretmek de aynı hamleydi.

## Ağacın kenar sayısı: yapısal tümevarım

**Teorem.** n düğümlü her ağacın tam olarak n − 1 kenarı vardır.

**İspat (düğüm sayısı üzerinden tümevarım; adım yapısaldır).** Sayaç düğüm sayısıdır, küçülen şey ağacın kendisidir. İddiamız P(n): "n düğümlü her ağacın n − 1 kenarı vardır."

**Taban durumu.** n = 1 için ağaç tek bir düğümdür, kenarı yoktur ve 1 − 1 = 0.

**Tümevarım adımı.** P(n)'in doğru olduğunu varsayalım ve n + 1 düğümlü bir T ağacı alalım. n + 1 ≥ 2 olduğu için yukarıdaki lemma gereği T'nin bir yaprağı vardır; ona v diyelim. v'yi ve ona değen tek kenarı silelim.

Kalan grafın hâlâ bir ağaç olduğunu göstermemiz gerekiyor. Elimizdeki, T'nin bir alt grafıdır. **Alt graf (subgraph)**, bir grafın düğümlerinin ve kenarlarının bir kısmını alarak elde edilir; alınan her kenarın iki ucu da alınmış olmalıdır. Hiç kenar eklemediğimiz için yeni döngü doğmaz. Bağlılık için, kalan iki düğüm arasında T'deki yola bakalım. Bir yol düğüm tekrarlamaz; v'den geçseydi ona bir kenardan girer, başka bir kenardan çıkardı ve v'nin derecesi en az 2 olurdu. Oysa v bir yapraktır. Demek ki kalan düğümler arasındaki yollar v'yi hiç kullanmıyordu ve silmek onları bozmaz.

Kalan ağacın n düğümü vardır, dolayısıyla tümevarım hipotezine göre n − 1 kenarı vardır. v'yi ve kenarını geri koyduğumuzda T'nin kenar sayısı n olur ve n = (n + 1) − 1. P(n + 1) doğrudur.

Silme işleminden sonra elinde hâlâ bir ağaç olduğunu göstermeyi atlarsan ispat yarım kalır: hipotez yalnız ağaçlar için bir şey söylüyor, ağaç olduğunu bilmediğin bir grafa onu uygulayamazsın.

n − 1 sayısını bilince yaprak lemmasını sayarak da görebilirsin. n ≥ 2 düğümlü bir ağaçta derecelerin toplamı, el sıkışma lemmasına göre 2(n − 1) = 2n − 2'dir. Ağaç bağlı olduğu için hiçbir derece sıfır değildir. En fazla bir yaprak olsaydı geri kalan n − 1 düğümün her biri en az 2 katkı verirdi; toplam en az 1 + 2(n − 1) = 2n − 1 olurdu ve bu 2n − 2'den büyüktür. Çelişki. Yalnız sıraya dikkat et: n − 1'i yukarıda yaprak lemmasına dayanarak bulduk. Lemmayı bu hesapla, n − 1'i de yaprak silerek ispatlarsan ikisi birbirine yaslanır ve hiçbiri ispatlanmış olmaz.

## Kapsayan ağaç

Bir grafın **kapsayan ağacı (spanning tree)**, grafın bütün düğümlerini içeren ve ağaç olan bir alt grafıdır.

**Teorem.** Bağlı her grafın bir kapsayan ağacı vardır.

**İspat (kenar silerek).** Bağlı G grafında bir döngü varsa, o döngü üzerindeki herhangi bir kenarı sil. Graf bağlı kalır: silinen kenarı kullanan her yürüyüş, döngünün geri kalanını dolaşarak aynı iki ucu birleştirebilir. Kenar sayısı her adımda bir azaldığı için bu işlem sonludur ve döngü kalmayınca durur. Kalan graf bağlıdır, döngüsüzdür ve bütün düğümleri taşır: kapsayan ağaç.

Şekil 1'deki grafta dene. Beş düğümü, altı kenarı var. a, b, c döngüsünden a–b kenarını sil; a, c, e, d döngüsünden de d–e kenarını sil. Kalan dört kenar a–c, a–d, b–c ve c–e bütün düğümleri döngüsüz bağlar; yaprakları b, d ve e'dir.

Teoremin bir sonucu şudur: **n düğümlü bağlı bir grafın en az n − 1 kenarı vardır.** Çünkü kapsayan ağacı n − 1 kenar taşır ve o ağaç grafın alt grafıdır.

Bu alt sınırın nereden geldiğini kabloları tek tek takarak da görebilirsin. Dört bilgisayar kablosuzken dört adadır. Bir kablo en çok iki adayı birleştirir, yani ada sayısını en çok bir azaltır; dört adadan bire inmek en az üç kablo ister. İki ucu zaten aynı adada olan kablo hiçbir şeyi birleştirmez, yalnız bir döngü kapatır. Girişteki üçgenin üçüncü kablosu böyle harcanmıştı. Aynı sayım n düğümde de geçer: tek parça en az n − 1 kenar ister. Döngüsüz bir grafta hiçbir kenar boşa gitmediği için parça sayısı tam olarak n eksi kenar sayısıdır; ağaç tek parça olduğuna göre n − 1 kenarı vardır. Bu yol yaprak lemmasını kullanmaz, yani n − 1'in ondan bağımsız ikinci bir ispatıdır.

Ağaç, bağlılığı mümkün olan en az kenarla sağlar. Bedeli dayanıksızlıktır: hangi kenar koparsa kopsun graf ikiye ayrılır. Kopan kenarın iki ucu arasında başka bir yol olsaydı, o yol kenarla birlikte bir döngü kapatırdı. İki parçayı birleştiren herhangi bir yeni kenar ise yeniden ağaç kurar, çünkü iki parça arasındaki tek kenar bir döngünün içinde olamaz.

Kenarların maliyeti farklıysa hangi kapsayan ağacın en ucuz olduğu ayrı bir problemdir; adı **minimum kapsayan ağaç (minimum spanning tree)** problemidir.

## Üç denk karakterizasyon

Bir grafın ağaç olduğunu göstermek için her seferinde "bağlı ve döngüsüz" tanımına dönmen gerekmez.

**Teorem.** n düğümlü bir G grafı için aşağıdaki üç ifade denktir:

1. G bağlıdır ve döngüsüzdür (yani ağaçtır).
2. G bağlıdır ve tam olarak n − 1 kenarı vardır.
3. G'nin her düğüm ikilisi arasında tam olarak bir yol vardır.

Üç ifadenin her birinden ötekilere geçmek altı ayrı ispat isterdi. Şekil 2'deki gibi bir halka kurarsan üç geçiş yeter: halkayı izleyerek herhangi birinden ötekilere varırsın.

![Üç kutu bir halka hâlinde oklarla bağlı. Üstte 1, "bağlı ve döngüsüz", yani tanım gereği ağaç; sağ altta 2, "bağlı ve tam olarak n − 1 kenarlı"; sol altta 3, "her düğüm ikilisi arasında tam bir yol". 1'den 2'ye giden okta "yaprak silen tümevarım", 2'den 3'e giden okta "iki yol döngü verir; bir kenarını silsen n − 2 kenar kalırdı", 3'ten 1'e giden okta "döngü olsaydı iki farklı yol verirdi" yazıyor. Altta halka kapandığı için herhangi bir ifadeden ötekilere geçilebildiği yazılı](assets/agac-karakterizasyonlari.svg "Şekil 2 — Ağaç karakterizasyonlarının denklik halkası")

**(1) ⇒ (2).** Bu, yukarıda tümevarımla ispatladığımız teoremdir.

**(2) ⇒ (3).** G bağlı olduğu için her ikili arasında en az bir yol vardır; göstermemiz gereken, iki farklı yolun olamayacağıdır. Diyelim ki bir yerlerde iki farklı yol var. Yine ekstremal argüman kullanalım: böyle çiftlerin içinden uzunlukları toplamı en küçük olanı seç, u ile v arasındaki p ve q. Bu ikisi uçlar dışında ortak bir w düğümünde buluşamaz. Buluşsalardı ya w'ye kadarki ya da w'den sonraki parçaları birbirinden farklı olurdu (ikisi de aynı olsa p ile q aynı yol olurdu) ve o parçalar daha küçük toplam uzunlukta iki farklı yol verirdi. Uçlar dışında kesişmeyen iki farklı yol ise birleşince bir döngü kapatır. Döngünün gerektirdiği üç düğüm de vardır: aynı ikili arasında yalnız bir kenar bulunduğundan p ile q'nun ikisi birden tek kenar olamaz, birinin en az bir ara düğümü vardır. O döngü üzerindeki bir kenarı silelim: kapsayan ağaç ispatındaki gibi graf bağlı kalır, ama artık n − 2 kenarı vardır. Bu, bağlı bir grafın en az n − 1 kenarı olması gerektiğiyle çelişir. Demek ki yol tektir.

**(3) ⇒ (1).** Her ikili arasında bir yol varsa graf bağlıdır. Döngüsüz olduğunu görmek için: bir döngü olsaydı, döngü üzerindeki iki düğüm arasında döngünün iki yayı iki farklı yol verirdi ve "tam olarak bir yol" koşulu bozulurdu.

Bağlı, döngüsüz, n − 1 kenarlı: bu üç özellikten herhangi ikisi üçüncüyü getirir. Halkada görünmeyen çift "döngüsüz ve n − 1 kenarlı"dır. Onu ada sayımı verir: döngüsüz grafta parça sayısı n − (n − 1) = 1'dir, yani graf bağlıdır.

Kenar saymak ucuz bir ön elemedir. Sayı n − 1 değilse graf ağaç değildir. n − 1 ise iş bitmez; bir düğümden başlayıp ötekilerin hepsine ulaşılabildiğini de göstermen gerekir. Girişteki üçgen ile dışarıda kalan bilgisayar 4 düğüm ve 3 kenardır, ama ağaç değildir.

(3) ise çoğu zaman bir denetim değil, kazançtır: grafın ağaç olduğunu öğrenince u'dan v'ye tek yol bulunduğunu da bilirsin. Her düğüme bir yol bulmuş olmak bunun tersini göstermez. Üçgende de a'dan b'ye ve c'ye birer kenarla gidersin; ama bu iki yol, b ile c arasında bir kenar daha bulunduğunu sana söylemez.

## Mülakatta nasıl görünür

"n düğümlü bir ağacın kaç kenarı var, neden?" sorusunun ağırlığı ikinci yarısındadır; kâğıda yazarken de doktoranın sözlüsünde anlatırken de seçtiğin yolun dayandığı adımı göstermen gerekir. Ada sayımını seçersen o adım, döngüsüz grafta her kenarın iki ayrı adayı birleştirmesidir. Yaprak silmeyi seçersen iki adım vardır: her ağacın bir yaprağı bulunduğu ve silmeden sonra kalanın hâlâ ağaç olduğu.

**Problem.** Bir tabloda n kategori var. Birinin parent_id alanı boş, bu kök; ötekilerin her biri tam bir üst kategori gösteriyor. Bu tablo her zaman bir ağaç mıdır?

**Çözüm.** Kategoriler düğüm, üst gösterimleri kenar olsun; şimdilik yönü unut. Kök dışındaki n − 1 satır en çok n − 1 kenar verir; a'nın üstü b, b'nin üstü a ise iki satır aynı kenara düşer. Sayı ağacınkini tutsa bile bağlılık eksik kalabilir: k kökken a'nın üstü b, b'nin üstü c, c'nin üstü a olsun. Dört satır, üç kenar var; a, b, c kendi aralarında döner ve k'ye hiç ulaşmaz. Tabloya şu koşulu ekle: her kategoriden üste doğru gidince köke varılsın. O zaman her düğüm köke, kök üzerinden de birbirine bağlıdır. Bağlı bir graf en az n − 1 kenar ister, tablo da en çok n − 1 kenar veriyordu; demek ki tam n − 1 kenar vardır ve (2) gereği graf ağaçtır.

## Kaynakça

- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (ders notları), 11. bölüm (Simple Graphs): 11.1 düğüm komşuluğu ve dereceler, Lemma 11.2.1 el sıkışma lemması, 11.8 yürüyüş, yol, döngü ve alt graf, 11.9 bağlılık (Teorem 11.9.7 ve Sonuç 11.9.8 parça sayımı ve n − 1 alt sınırı; s. 424 ve Problem 11.48 düğüm ekleyerek ispatlama hatası), 11.10 ormanlar ve ağaçlar (Teorem 11.10.3 ağaç özellikleri, Lemma 11.10.4, Teorem 11.10.6 kapsayan ağaç). MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Rosen, K. H. *Discrete Mathematics and Its Applications*, 10. bölüm (Graphs): 10.1 graf modelleri, 10.2 graf terminolojisi ve özel graflar, 10.4 bağlılık; 11. bölüm (Trees): 11.1 ağaçlara giriş, 11.4 kapsayan ağaçlar, 11.5 minimum kapsayan ağaçlar. McGraw Hill. [Bağlantı](https://www.mheducation.com/highered/product/Discrete-Mathematics-and-Its-Applications-Rosen.html)
