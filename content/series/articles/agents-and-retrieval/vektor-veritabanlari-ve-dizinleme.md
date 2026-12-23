---
article_id: article_609bf004-a126-4a8c-8658-beea8f2a33f5
title: "Vektör Veritabanları ve Dizinleme"
slug: vektor-veritabanlari-ve-dizinleme
category: agents-and-retrieval
level: intermediate
reading_order: 43
summary: "Bir soruya en yakın metinleri bulmak için milyonlarca vektörün hepsine bakmak gerekir mi? Kümelemenin, sıkıştırmanın ve komşudan komşuya yürümenin aramayı nasıl ucuzlattığını, karşılığında neyi kaçırdığını ve bu kaybın cevaba yansıyıp yansımadığının nasıl ölçüldüğünü gösterir."
tags:
  - vektor-dizini
  - yaklasik-arama
  - hnsw
  - urun-kuantizasyonu
  - vektor-veritabani
content_hash: sha256:ad964fa397623f541bd394b5859f13287e1f9339ebf69347962cdb38378e3afa
classification_version: 1
classification_batch: 10
revised_at: "2026-12-24"
revision_note: "Üç yanlış düzeltildi: kümeleme yüksek boyutta her zaman taramaya dönüşmez, DiskANN'in çizgesi bellekte değil diskte durur, dizin ilgili komşuları da kaçırır."
---
## Sormadığımız soru

Bir soruya en yakın on metni bulmak için yirmi bir milyon metnin hepsine bakmak gerekir mi? 29\. makaledeki sistem bakmıyordu. Her parçası 768 boyutlu bir vektör olan, toplam 65 gigabaytlık bir derlemi 8,5 saatte bir dizine yerleştirmiş, sonra saniyede 995 soruya yetişmişti. Orada vektörlerin kümelere ya da bir komşuluk grafiğine dizildiğini, sorgunun yalnızca yakın bölgeye baktığını ve sonucun bu yüzden **yaklaşık** olduğunu söyledik. Yakın bölgenin nereden bilindiğini ve bakılmayan yerde neyin kaldığını söylemedik.

## Tam taramanın faturası

Bir sorgu vektörü geldi. En yakın `k` belgeyi bulmanın en doğrudan yolu, sorguyu bütün belge vektörleriyle karşılaştırmaktır: 21.015.324 belge, her biri için 768 boyutlu bir nokta çarpım. Bu, sorgu başına 21.015.324 × 768 ≈ **16,1 milyar** çarpma-toplama demek. Alandaki adıyla **tam tarama** (brute-force search).

Asıl fatura hesapta değil bellekte. Nokta çarpım için her vektörün her sayısı bir kez okunmalı; yani sorgu başına 65 gigabaytın tamamı bellekten hesap çekirdeklerine taşınacak. 26\. makaledeki çip bellekten saniyede 1.200 gigabayt okuyor, 275 trilyon işlem yapıyordu. Kendi hesabımızla, derlem o belleğe sığsa bile okuma hızı saniyede yaklaşık 19 tam taramaya izin verir (1.200 ÷ 64,6). İşlem gücü ise 8.500'üne yeterdi; çarpma ile toplamayı ayrı sayarsan tarama başına 32,3 milyar işlem gerekiyor. Yüzlerce sorgu birlikte taranırsa aynı okuma paylaşılır ve bu fark kapanır. Sorular tek tek geliyorsa tavanı bellek koyar. 42\. makaledeki ters dizin bu faturayı ödemiyordu: sorgudaki terimlerin satırları okunuyor, belgelere tek tek bakılmıyordu. Vektörlerde "terim" yok; her vektör her sorguya aday.

Küçük derlemde bu fatura önemsizdir. Yüz bin parça 0,3 gigabayt tutar; aynı çip onu saniyede 3.900 kez okur. Jimmy Lin'in 2025 tarihli ölçümünde de yüz binden az belgede tam tarama ile dizin arasında kayda değer bir hız farkı çıkmıyor, 2–5 milyon belgede ise tam tarama on kata kadar yavaş kalıyor. Toplam birkaç bin soru sorulacaksa dizini kurmak, kazandıracağından uzun sürebilir. Böyle durumlarda tam tarama hem yeter hem de hiçbir komşuyu kaçırmaz.

Derlem milyonlara çıktığında ya da sorular hızlı geldiğinde devreye **vektör dizini** (vector index) girer: her sorguda çok daha az veri okumayı sağlayan yapı. 42\. makaledeki ters dizinin vektör dünyasındaki karşılığıdır; yapıyı kurma işine dizinleme denir. Daha az okumanın üç yolu var: daha az vektöre bakmak, vektör başına daha az bayt okumak, hedefe az adımda yürümek. Bugünkü dizinler bunun karşılığında gerçekten en yakın belgeyi **kaçırma** ihtimalini kabul eder. Bu yöntemlerin toplu adı **yaklaşık en yakın komşu araması** (approximate nearest neighbor search): en yakın `k` komşunun çoğunu bulmayı hedefler, hepsini bulma sözü vermez. Bu sözden neden vazgeçildiğini, söz veren bir yapı kurmaya çalışınca görürüz.

## Ağaçlar neden işe yaramıyor

Akla ilk gelen fikir, uzayı bölmektir. Vektörleri bir ağaçla bölgelere ayır ve sorgunun düştüğü bölgeden başla. Öteki bölgeler için kural şu: elindeki en iyi komşu, bir bölgenin sana en yakın noktasından daha yakınsa o bölgede daha iyisi olamaz, atla. Düşük boyutta bu mükemmel çalışır. Haritada en yakın şehri ararken uzak ülkelerin hiçbirini açmazsın, yine de hiçbir şey kaçırmazsın.

Yüksek boyutta aynı kural hiçbir bölgeyi atlayamaz. Bunu görmek için her sayısı 0 ile 1 arasına düzgün dağılmış yirmi bin vektör ürettik. İki boyutta en yakın komşu sorgudan 0,004 uzaktaydı, en uzak nokta bunun 300 katı uzakta. 768 boyutta en yakın komşu 10,4 uzaktaydı, en uzak nokta bunun yalnızca 1,2 katı uzakta. Bölge sınırları ise sorgunun dibinde kalır. Yirmi bin noktayı ikiye böle böle giden bir ağaç en çok 14 kez bölebilir (2¹⁴ = 16.384), yani 768 boyutun en çok 14'ünü kullanır. Ortadan yapılan bir bölmede öteki yarı en çok 0,5 uzakta başlar. Her bölme ayrı bir boyutta yapılırsa, 14'ünün de ters tarafında kalan bölge bile en çok √14 × 0,5 ≈ 1,9 uzakta. Elindeki en iyi komşu 10,4 uzaktayken 1,9 uzakta başlayan bir bölgeyi atlayamazsın. 5\. makaledeki boyutluluk laneti burada geometrik yüzünü gösteriyor: verinin dolduramadığı uzayda en yakın komşu bile uzaktadır.

Roger Weber, Hans-Jörg Schek ve Stephen Blott bunu 1998'de hem ölçtü hem çözümledi. Denedikleri iki ağaç, 45 boyutlu gerçek görüntü verisinde de basit bir sıralı taramanın gerisine düştü; çözümlemeleri eşiği **10 boyut civarına** koyuyor. Boyut arttıkça her bölmeleme, kümeleme de dahil, sonunda bütün bloklara dokunuyor. Zarar daha önce başlıyor, çünkü blokların beşte birinden fazlasını tek tek açmak hepsini sırayla okumaktan pahalı; yazarların modelinde en iyi kümeleme bile bu çizgiyi 610 boyutta geçiyor, gerçekte çok daha erken. Kanıtın iki koşulu var: vektörler uzaya düzgün ve bağımsız dağılmış, arama da bulduğundan daha yakını olmadığından **emin** olmak zorunda.

768 boyutta çalışan dizinler bu iki koşulun dışına çıkabildikleri için iş görüyor. Anlamca yakın metinlerin vektörleri uzaya düzgün yayılmaz, öbeklenir. Emin olma şartından ise bilerek vazgeçilir. Farkı küçük bir deneyle ölçtük: 64 boyutlu yirmi bin vektörü 141 kümeye ayırdık ve her sorgunun en yakın on komşusunu aradık. Vektörler yalnızca altı bağımsız yönden üretilmişse, on komşunun hepsi ortalama 5 küme açılınca bulunuyor; bu, vektörlerin yüzde 4'ü. Onlardan daha yakını olmadığını garantilemek içinse, uzak kümeleri sınırlarına bakarak eledikten sonra bile yaklaşık 15 küme, yani vektörlerin yüzde 12 kadarı gerekiyor. Vektörler yapısızsa bulmak bile 82 küme istiyor, garantilemek 141'in hepsini. Dizin, bulmakla emin olmak arasındaki bu boşluktan kazanır; veride yapı yoksa kazanacak pek yer kalmaz.

Weber ve arkadaşlarının önerdiği çıkış yolu kesinlikten vazgeçmiyordu. Madem tarama kaçınılmaz, taramayı ucuzlatalım: her vektörün boyut başına birkaç bitlik kaba bir yaklaşığını da sakla, önce yaklaşıkları tara, yalnızca umut vaat eden adayların tam vektörünü oku ve kalanların hiçbiri daha yakın olamayacaksa dur. 27\. makaledeki fikir, yani sayıları daha kaba bir ızgaraya yuvarlayarak bellekten kazanmak, burada aramaya uygulanıyor. Bugünkü dizinler yaklaşıkların hepsini okumaktan da kaçınıyor, ama kaba kodla eleyip tam vektörle kesinleştirme adımı onlarda da var.

## Üç dizin ailesi

Bugünkü vektör dizinleri üç fikrin üstüne kurulu ve üçü birleştirilebiliyor: kümele, sıkıştır, çizge kur.

**Birincisi: kümele ve yalnızca yakın kümelere bak.** Vektörler önceden `K` kümeye ayrılır; her kümenin bir **küme merkezi** (centroid) vardır ve her vektör en yakın merkezin listesine yazılır. Kümeleme için alandaki standart yöntem **k-ortalamalar** (k-means): merkezleri rastgele başlat, her vektörü en yakın merkeze ata, merkezleri atanan vektörlerin ortalamasına taşı, tekrarla. Sorgu geldiğinde önce `K` merkezle karşılaştırılır, en yakın birkaç kümenin listesi taranır, gerisine dokunulmaz. Bu yapıya **ters dosya** (inverted file, IVF) denir; adı 42\. makaledeki ters dizinle akrabadır: ters dizin terim başına belge listesi tutuyordu, ters dosya küme başına vektör listesi tutar.

Komşunun nasıl kaçtığı sayı doğrusunda görünür. Küme merkezleri 0 ve 10, vektörler 1, 3, 5,1, 8 ve 11, sorgu 4,9 olsun. Sorgu 0'a daha yakın; o kümenin listesinde 1 ile 3 var ve en yakın diye 3'ü buluruz, 1,9 uzakta. Oysa 5,1 yalnızca 0,2 uzakta, ama sınırın öte yanında, 10'un listesinde. İkinci kümeyi de açarsan onu bulursun, karşılığında iki liste okursun.

Küme sayısı iki işi dengeler: az küme listeleri uzatır, çok küme merkez karşılaştırmasını pahalı yapar. Jeff Johnson, Matthijs Douze ve Hervé Jégou'nun 2021 tarihli çalışması `K` için vektör sayısının karekökünü kullanıyor. Yirmi bir milyon vektör için bu yaklaşık 4.600 küme demek; 4.096 alalım. Küme başına ortalama 5.131 vektör düşer. Sorguda 32 küme açılırsa taranan vektör sayısı 32 × 5.131 ≈ 164 bin, üstüne 4.096 merkez karşılaştırması gelir: toplam 168 bin civarı uzaklık hesabı, yani tam taramanın **yüzde 0,8'i**. Karekök bir başlangıç noktasıdır. Aynı araştırmacıların açık kaynak kitaplığı FAISS'in kılavuzu, Aralık 2026 itibarıyla 10–100 milyon vektör için 262.144 küme öneriyor. Listeler böylece çok kısalıyor, merkezlerin en yakınları da ayrı bir küçük dizinle arandığı için merkez sayısı yük olmuyor.

**İkincisi: sıkıştır.** Ters dosya hesabı azaltıyor ama 65 gigabaytı küçültmüyor; her vektör hâlâ 768 tane 32 bitlik sayı. İlk akla gelen sıkıştırma, birinci ailenin aracını yeniden kullanmaktır: k-ortalamalarla bir **kod defteri** (codebook) kur, her vektörü en yakın merkezin numarasıyla sakla. Ama numara 64 bayt, yani 512 bit tutacaksa defterde 2⁵¹² merkez gerekir; böyle bir defter ne öğrenilebilir ne saklanabilir. Tek büyük defterle yetinirsen de vektörü ancak kaba bir merkeze yuvarlayabilirsin.

Jégou, Douze ve Cordelia Schmid'in 2011 tarihli çalışmasının getirdiği **ürün kuantizasyonu** (product quantization) bu engeli vektörü bölerek aşıyor. Vektör `b` alt vektöre bölünür; her alt vektör kendi kod defterindeki 256 merkezden en yakınına yuvarlanır ve yalnızca o merkezin numarası saklanır. 256 seçenek bir bayta sığdığı için vektör `b` bayta iner. 768 boyutlu vektörü 64 alt vektöre bölersen 3.072 bayt yerine 64 bayt saklarsın: 48 kat küçük bir dizin, yirmi bir milyon vektör için 65 gigabayt yerine 1,3 gigabayt. Saklanan merkezler yalnızca 64 × 256 tanedir, ama her defterden birer seçim yapılabildiği için birlikte 256⁶⁴ = 2⁵¹² farklı yeniden kurulumu temsil ederler. Tek defterin imkânsız boyu, küçük defterlerin çarpımıyla elde ediliyor; İngilizce addaki "product" bu çarpımdır, Türkçeye "ürün" diye geçmiş.

27\. makaledeki kuantizasyonda tek tek sayılar, ölçeği bir sabitle verilen bir ızgaraya yuvarlanıyordu. Burada küçük vektör parçaları bir kod defterine yuvarlanıyor ve defterin kendisi veriden k-ortalamalarla öğreniliyor.

Uzaklık hesaplanırken belge sıkıştırılmış, sorgu ise tam hâliyle kalır; bu yüzden yöntemin adı **asimetrik uzaklık hesabı** (asymmetric distance computation). Sorgu geldiğinde her alt vektör için sorgunun o parçasıyla 256 merkezin uzaklıkları bir kez hesaplanıp küçük bir tabloya yazılır; sonra herhangi bir belgenin uzaklığı, kodundaki `b` numarayla bu tablolardan `b` sayı okuyup toplamaktan ibarettir.

Küçük bir örnekle kuralım. Yakınlığı burada **karesel uzaklıkla** ölçelim: iki vektörün karşılıklı sayılarının farkını al, karelerini topla. Nokta çarpımda büyük olan yakındı, burada küçük olan yakın. Vektörlerin boyları önceden eşitlenirse (normalleştirme) iki ölçü aynı sıralamayı verir; vektörleri dizine koymadan önce normalleştirmenin sebebi budur.

Dört boyutlu bir belge vektörü alalım: (0,20, 0,95, 0,80, 0,10). İkişer boyutluk iki alt vektöre bölelim ve her yarı için dört merkezlik bir kod defteri olsun, yani alt vektör başına iki bit. İlk yarının defteri (0,2, 0,8), (0,8, 0,2), (0,5, 0,5), (0,1, 0,1); ikinci yarının defteri (0,9, 0,1), (0,1, 0,9), (0,5, 0,5), (0,2, 0,2). Belgenin ilk yarısı (0,20, 0,95) birinci defterin ilk merkezine, ikinci yarısı (0,80, 0,10) ikinci defterin ilk merkezine en yakındır; belgenin kodu (1, 1) olur ve 128 bit yerine **4 bitle** saklanır.

Şimdi (0,30, 0,70, 0,70, 0,30) sorgusu gelsin. İlk yarısı (0,30, 0,70) için birinci defterin dört merkezine karesel uzaklıklar 0,02, 0,50, 0,08 ve 0,40. İlki şöyle çıkıyor: (0,30 − 0,20)² + (0,70 − 0,80)² = 0,01 + 0,01. İkinci yarıda (0,70, 0,30) için uzaklıklar 0,08, 0,72, 0,08 ve 0,26. Belgenin kodu (1, 1) olduğuna göre tahmini uzaklık iki tablonun ilk hücrelerinin toplamı: 0,02 + 0,08 = **0,10**. Gerçek karesel uzaklık ise 0,1225. Aradaki fark iki yuvarlamanın izi: ilk yarıda 0,95'in 0,8'e yuvarlanması o yarının uzaklığını 0,0725 yerine 0,02 gösteriyor, ikinci yarıda 0,80'in 0,9'a yuvarlanması 0,05 yerine 0,08. İki hata ters yönde olduğu için kısmen birbirini götürüyor ve toplamda 0,0225'lik fark kalıyor; tahmin, belgeyi olduğundan biraz yakın gösteriyor. Tablo bir kez kuruluyor; yirmi bir milyon belgenin her biri için yapılan iş iki tablo okuması ve bir toplama. Şekil 1 hesabın tamamını bir arada gösteriyor.

![Üç satırlı bir şema. Üst satırda belge vektörünün dört sayısı (0,20, 0,95, 0,80, 0,10) bir çizgiyle kod: (1, 1) · 4 bit kutusuna bağlanır; yanında her yarının en yakın merkeze yuvarlandığı, yalnızca merkez numarasının saklandığı yazılıdır. Orta satırda sorgu vektörü 0,30, 0,70, 0,70, 0,30 ve yanında 1'den 4'e merkez numaralarıyla başlıklandırılmış iki uzaklık tablosu vardır: tablo 1'de 0,02, 0,50, 0,08, 0,40; tablo 2'de 0,08, 0,72, 0,08, 0,26. Kodun gösterdiği 1 numaralı hücreler vurgulanmıştır. Alt satırda tahmin: 0,02 + 0,08 = 0,10 kutusu, yanında gerçek karesel uzaklığın 0,1225 olduğu ve farkın iki yuvarlamadan (0,95'ten 0,8'e, 0,80'den 0,9'a) geldiği yazılıdır. En altta tabloların sorgu başına bir kez kurulduğu, belge başına iki okuma ve bir toplama yapıldığı belirtilir.](assets/urun-kuantizasyonu.svg "Şekil 1 — Sıkıştırılmış belgeyle uzaklık: tablo oku, topla")

Tek belgede 0,0225'lik hata zararsız görünür. İkinci bir belge koyunca sıralama bozuluyor. B = (0,40, 0,60, 0,60, 0,40) olsun. İki yarısı da üçüncü merkeze, yani (0,5, 0,5)'e yuvarlanır; kodu (3, 3), tahmini uzaklığı 0,08 + 0,08 = 0,16. Gerçek uzaklığı ise 0,04. Tahmin ilk belgeyi 0,10 ile öne koyuyor, oysa B gerçekte üç kat yakın. Sıkıştırılmış hâlde yakın görünmek, gerçekte yakın olmak değildir. Bu yüzden kısa kod adayları elemek için kullanılır; son sıra, ilk adayların tam vektörleri okunarak verilir.

Kümeleme ile sıkıştırma birleştirilebilir: yalnızca açılan kümelerin kodları okunur. Koda çevrilen, vektörün küme merkezinden farkıdır; fark küçük olduğu için aynı sayıda bitle daha ince yuvarlanır. Tek sayıyla görelim: 0,93'ü iki bitle saklayacaksın. 0 ile 1 arasına eşit aralıklı dört değer (0,125, 0,375, 0,625, 0,875) koyarsan 0,875'e yuvarlanır, hata 0,055 olur. Kümenin merkezi 0,9 zaten biliniyorsa saklanacak fark 0,03'tür. Aynı dört değer bu kez −0,1 ile 0,1 arasını böler, fark 0,025'e yuvarlanır ve hata 0,005'e iner.

Yirmi bir milyon vektörde sorgu başına okunan veri, kendi hesabımızla ve kümeli satırlarda merkezler dahil, şöyle değişiyor:

| Düzen | Sorgu başına okunan |
|---|---|
| Tam tarama | 64,6 GB |
| 64 baytlık kodların hepsi | 1,3 GB |
| 4.096 kümenin 32'si, tam vektörler | 517 MB |
| 4.096 kümenin 32'si, 64 baytlık kodlar | 23 MB |

Johnson ve arkadaşları birleşik düzeni bir milyar 128 boyutlu vektörde ölçtü. Vektör başına 8 baytlık kodla, on bin sorgu tek bir kartta birlikte işlendiğinde sorgu başına ortalama 17,7 mikrosaniye düşüyor. Bedeli doğruluktan ödeniyor: gerçek en yakın komşu, ilk on sonuca yalnızca 0,376 oranında giriyor. Kod uzadıkça kayıp azalıyor. Birazdan döneceğimiz bir başka çalışmada, yine bir milyar 128 boyutlu vektörde ve daha zor bir ölçüyle, gerçek en yakın komşu **birinci sıraya** 16 baytlık kodla yüzde 37, 32 baytlık kodla yüzde 63 oranında yerleşiyor.

**Üçüncüsü: çizge kur.** 4.096 kümeli ters dosya hâlâ sorgu başına 168 bin uzaklık hesaplıyor. Tam vektörler belleğe sığıyorsa, komşudan komşuya geçerek çok daha azıyla arayabilirsin. Lin'in çalışmasının yerleşik öneri diye andığı yapı, Yury Malkov ve Dmitry Yashunin'in 2020'de yayımladığı **hiyerarşik gezilebilir küçük dünya** çizgesidir (Hierarchical Navigable Small World, HNSW). Fikir üç parçadan oluşuyor.

Birincisi **yakınlık çizgesi** (proximity graph): her vektör bir düğümdür ve en basit hâliyle en yakın `M` komşusuna bağlanır. Arama bir düğümden başlar, her adımda sorguya en yakın komşuya atlar; hiçbir komşu sorguya şu anki düğümden daha yakın değilse durur.

Bu yürüyüş takılabilir. Düzlemde altı düğüm düşün: giriş (2, 0), A (8, 0), B (3, 2), C (5, 6), D (7, 6), E (4, 8). Bağlantılar giriş–A, giriş–B, A–B, B–C, C–D, C–E ve D–E. Sorgu (10, 7) noktasında; karesel uzaklıklar sırasıyla 113, 53, 74, 26, 10 ve 37. Yürüyüş girişten A'ya atlar ve orada durur, çünkü A'nın komşuları giriş ile B sorguya daha uzak. En yakın düğüm D hiç görülmez. Çare, yalnızca en iyi düğümü değil en iyi birkaç düğümü tutan bir **aday listesidir**. Listede iki yer varsa B yedekte kalır; A tıkanınca arama B'den C'ye, oradan D'ye varır. Altı düğümde bu, hepsine bakmak demek; kazanç milyonlarca düğümde ortaya çıkar. Liste uzadıkça yedekte daha çok yol kalır: daha az kaçırırsın, daha çok uzaklık hesaplarsın.

İkincisi hiyerarşi. Çizge tek katman olsa uzaktaki bir başlangıçtan hedefe ulaşmak çok adım alırdı. Bu yüzden her vektör alt katmanda bulunur, her üst katmanda ise bir alttakinin düğümlerinin yaklaşık `M`'de biri kalır; yirmi bir milyon vektör ve 16 komşuyla bu altı kat kadar eder. En üstte birkaç düğüm ve uzun bağlantılar, aşağı indikçe daha çok düğüm ve daha kısa bağlantılar vardır. Arama en üstten başlar, orada en yakın düğümü bulur, bir alt katmana iner ve oradan devam eder.

Üçüncüsü ilk parçayı düzeltir: bir düğüm en yakın `M` vektöre değil, farklı yönlerdeki komşulara bağlanır. Sayı doğrusunda yeni düğüm 0, adaylar 1, 1,1 ve −2, bağlantı hakkı iki olsun. En yakın ikisi 1 ile 1,1'dir ve ikisi de sağdadır. Kural 1,1'i eler: 1'e uzaklığı 0,1, yeni düğüme uzaklığı 1,1'dir, yani ona 1 üzerinden zaten ulaşılır; ikinci bağlantı −2'ye gider. Yalnızca en yakınlara bağlanan bir çizge kümeler arasında kopabilir ve arama yanlış kümede sıkışıp kalır.

Dizini kurarken `M`'yi ve kurulumdaki aday listesinin genişliğini seçersin; ikincisi bağlantıların kalitesini ve kurulum süresini belirler. Makalede aynı iki yüz milyon vektör, genişlik 500 iken 5,6 saatte, 40 iken 42 dakikada kuruluyor. `M` bağlantıların kapladığı yeri belirler. Kendi hesabımızla, 16 komşuda vektör başına 768 × 4 = 3.072 bayt sayılara, 16 × 2 × 4 = 128 bayt bağlantılara gider (alt katmanda iki kat bağlantıya izin verilir, her numara 4 bayt). Yirmi bir milyon vektörde toplam 67 gigabayt eder ve bunun yüzde 96'sı vektörlerin kendisidir; 64 baytlık kodlar 1,3 gigabayt tutuyordu. Çizge az hesapla az kaçırır, karşılığında tam vektörleri bellekte ister.

29\. makalenin sayıları da bir HNSW'den geliyordu: düğüm başına 512 komşu, kurulum genişliği 200, sorgu genişliği 128. Saniyede 995 sorgu da 8,5 saatlik kurulum da bu ayarların sonucuydu. 512 komşuda bağlantılar vektörleri geçer: aynı hesapla vektör başına 7.168 bayt, 65 gigabaytlık derlem için 151 gigabayt.

## Bulma oranı ile hız arasındaki eğri

Açılan küme sayısı ya da aday listesi her sorguda değiştirilebilir ve her değer farklı bir hız–kalite çifti üretir. Bu yüzden bir dizinin kalitesi tek sayıyla verilemez. Martin Aumüller, Erik Bernhardsson ve Alexander Faithfull'un 2020'de yayımlanan karşılaştırma çerçevesi dizinleri bu çiftlerle ölçüyor.

Çerçevede bulma oranı, dizinin döndürdüğü `k` sonuç içinde **tam taramanın bulacağı** `k` gerçek en yakın komşudan kaçının bulunduğudur. Dikkat: burada ilgililik etiketi yok. Ölçüt, sorguya gerçekten en yakın vektörlerle örtüşme; 29 ve 42\. makalelerdeki bulma oranı ise doğru **belgenin** bulunup bulunmadığına bakıyordu. Bu ikisini ayırt etmek için buradakine **dizin bulma oranı** diyeceğiz.

Hız ile bulma oranı arasındaki eğrinin biçimini az önceki yapay veriyle görebiliriz: altı bağımsız yönden üretilmiş yirmi bin vektör, 141 küme, iki yüz sorgu, ilk on komşu.

| Açılan küme | Okunan vektörler | Dizin bulma oranı |
|---|---|---|
| 1 | %0,7 | 0,527 |
| 2 | %1,5 | 0,734 |
| 4 | %3,0 | 0,908 |
| 8 | %6,2 | 0,992 |
| 16 | %12,4 | 1,000 |

Her satırda iş iki katına çıkıyor, kazanç ise 21, 17, 8 ve 1 puan. Kolay komşular ilk açılan kümelerdedir. Sona kalanlar tek tek uzak kümelere dağılmıştır ve her biri için koca bir liste okunur. Eğrinin sağ ucu bu yüzden diktir: son birkaç puan en pahalısıdır.

Hangi dizinin iyi olduğu ise veriye bağlı. Çerçevenin kelime vektörlerinden oluşan kümesinde HNSW bütün bulma oranlarında en hızlısı; ters dosya üçüncü, çok yüksek oranlarda öteki çizgeler de onu geçiyor. Yazarların ürettiği yapay bir kümede ise her sorgunun komşuları, geri kalanı yapısız noktaların ortasına gömülü. Orada HNSW denenen hiçbir ayarda 0,86'yı geçemiyor. Aynı kümeyi başka çizge dizinleri de ters dosya da kolayca çözüyor; yazarlar nedeni HNSW'nin küçük dünya yapısına bağlıyor. Başka bir kümede de ters dosya denenen ayarlarda 0,7'yi geçemiyor. Bu, yöntemin tavanı değildir; bütün kümeleri açsan tam taramaya dönüşür ve hiçbir şey kaçırmaz.

Harsha Vardhan Simhadri ve arkadaşlarının NeurIPS 2021 yarışmasından derlediği sonuçlar, aynı takası bir milyar vektörde ve iki donanım bütçesinde gösteriyor. Birinci parkurda dizinin tamamı 64 gigabayt belleğe sığmak zorunda; bir milyar vektör sıkıştırılmadan sığmadığı için yarış, sıkıştırma kalitesinin yarışına dönüşüyor. İkinci parkurda ucuz bir katı hâl diski ekleniyor ve tam vektörler diskte tutulabiliyor. Eşikler de farklı: birinci parkur saniyede on bin, ikincisi bin beş yüz sorguda ölçülüyor. Şekil 2 dört veri kümesinde iki parkurun taban çizgilerini, ilk on sonuçtaki dizin bulma oranıyla gösteriyor: bellekte FAISS'in sıkıştırılmış ters dosyası, diskte birazdan açacağımız DiskANN.

![Dört satırlı, üç sütunlu yatay bir çubuk şeması. Her satırda solda bir veri kümesinin adı, ortada iki üst üste çubuk, sağda iki değer vardır. Her satırdaki üstteki kısa çubuk yalnızca belleğe sığan sıkıştırılmış dizinin saniyede on bin sorgudaki dizin bulma oranını, alttaki uzun çubuk diske de yazılan dizinin saniyede bin beş yüz sorgudaki dizin bulma oranını gösterir. Değerler yukarıdan aşağıya 0,635 ve 0,949; 0,650 ve 0,937; 0,729 ve 0,901; 0,704 ve 0,936 olarak yazılıdır. Şeklin sağında iki satırlık bir gösterge, kısa çubuğun bellek bütçesine, uzun çubuğun disk bütçesine karşılık geldiğini açıklar. Şeklin altında aynı milyar vektör için iki bütçenin iki farklı bulma oranı verdiği ve iki parkurun taban çizgilerinin, bellekte FAISS'in ters dosya ile ürün kuantizasyonu, diskte DiskANN olduğu yazılıdır.](assets/iki-butce-iki-bulma-orani.svg "Şekil 2 — Aynı milyar vektör, iki bütçe, iki bulma oranı")

Sıkıştırılmış taban çizgisi ilk onda gerçek komşuların üçte ikisini, o parkurdaki en iyi yarışmacı dörtte üçe yakınını buluyor; diski kullanabilen dizin yüzde 90'ın üstünü. İkinci parkur daha yavaş koştuğu için farkın bir kısmı oradan gelebilir. Ama çalışmaya göre ilk parkurda sıkıştırma kaybı bu hızda zaten doymuş, büyük iyileşme beklenmiyor. Bizim okumamızla farkı asıl kapatan, tam vektörlere erişim.

Tam vektörlere erişmek de her zaman yetmiyor. Sorguların metinden, belgelerin görüntüden geldiği kümede ilk parkurun taban çizgisi 0,07'ye, diskteki dizin 0,49'a düşüyor. Dizin belgelerin dağılımına göre kuruldu, sorgular ise uzayın başka bir yerinden geliyor; 42\. makalede embedding modeli eğitildiği alanın dışında zorlanıyordu, burada da dizin zorlanıyor.

Bir milyar vektör 64 gigabayt bellekle nasıl aranıyor? Suhas Jayaram Subramanya ve arkadaşlarının 2019 tarihli DiskANN'inde çizgenin kendisi diskte durur. Bellekte yalnızca kısa kodlar vardır: vektör başına 32 baytla bir milyar vektör 32 gigabayt. Diskte her düğümün komşu listesi ile tam vektörü yan yana yazılıdır. Arama hangi düğüme gideceğini kodlarla seçer; diskten bir düğümün komşularını okurken tam vektörünü de aynı okumayla alır ve son sırayı gerçek uzaklıklarla verir. B belgesindeki yanlış sıra böyle düzelir. Bir milyar görüntü özniteliğinde, on altı çekirdekle, saniyede beş binden fazla sorgu ortalama üç milisaniyenin altında cevaplanıyor ve gerçek en yakın komşu yüzde 95'in üstünde birinci sırada çıkıyor. Yalnızca kısa kodlarla kalan dizinlerin yüzde 37 ve 63'ü aynı çalışmanın ölçümüydü.

## Kaçırılan komşu kimdir

Dizin bulma oranı 0,90 olan bir sistem, ortalamada gerçek en yakın on komşudan birini kaçırır. Bu, getirme kalitesinden yüzde 10 kaybettiğimiz anlamına mı geliyor?

Jimmy Lin bunu aynı embedding modeliyle ölçtü: her derlemi bir kez tam taramayla, bir kez aynı ayarlı HNSW ile aradı ve 42\. makaledeki sıralama ölçüsü nDCG@10'a baktı. Yarım milyon soruluk bir derlemde kayıp sıfır. 2,7 milyon parçalık bir Vikipedi derleminde puan 0,541'den 0,002, yani yüzde 0,4 düşüyor. Neredeyse aynı boydaki, 2,9 milyon belgelik bir haber derleminde ise, yalnızca 97 soruyla, 0,289'dan 0,010, yani yüzde 3,5. Demek ki tek bir dönüşüm oranı yok; kayıp derleme göre değişiyor.

Kaybı görmek için kaç soruyla ölçtüğün de önemli. Craig Macdonald ve Nicola Tonellotto, geç etkileşimli bir getiricide aynı dizinden gelen yaklaşık 7.100 adayın yalnızca 200'ünü kesin puanlamaya yolladı. Cevap süresi 406 milisaniyeden 202'ye, ilgili belgelerin bulma oranı 0,77'den 0,59'a indi. TREC 2019'un 43 sorgusunda ise, nDCG@10 dahil üç sıralama ölçüsünde istatistiksel olarak anlamlı hiçbir fark çıkmadı. Arama motoru sorularından kurulu 6.980 sorguluk MS MARCO kümesinde, 1.000 aday bırakıldığında bile küçük MRR@10 düşüşü anlamlıydı. Kırk üç sorguda görünmeyen küçük bir kayıp, binlerce sorguda görünebiliyor.

Kaçan komşunun neden bazen önemsiz olduğunu Leonardo Kuffo ve arkadaşlarının 2026 tarihli çalışması açıklıyor. Bir sorgunun en yakın yüz komşusunun hepsi ilgili değildir; bir kısmı yalnızca geometrik olarak yakındır. Yazarlar bu komşuları bir dil modeline etiketletip ilgili olanların ne kadarının bulunduğunu ayrıca ölçtü. Bir web arama kümesinde, yirmiden az ilgili komşusu olan sorgularda dizin bütün komşuların yüzde 24'ünü, ilgililerin ise yüzde 10'unu kaçırıyor (bulma oranları 0,762 ve 0,903). Sebep puanların aralığı: ilgisiz komşular sorguya neredeyse aynı uzaklıkta durduğu için aralarına giren küçük bir hata sırayı değiştiriyor, ilgililerin puanları ise birbirinden daha ayrık. İlgili komşusu sekseni aşan sorgularda bu ayrım kayboluyor: 0,976 ve 0,978. Cevabı birkaç belgede olan soruda kaçanların çoğu ilgisizdir; komşularının neredeyse hepsi ilgili olan soruda çoğu ilgili.

Bunun bir bütçe sonucu var. Dizin, bütün komşuların yerine ilgili komşuların bulma oranı sabit tutularak ayarlandığında aynı düzeye yüzde 14 daha az hesapla ulaşıyor. İlgililik etiketi yoksa yazarların önerdiği vekil ölçü **hoşgörülü bulma oranıdır** (tolerant recall): dönen bir sonucu, uzaklığı gerçek komşununkine belirli bir tolerans içinde yakınsa isabet sayar. Bu oran aynı düzeyde tutulduğunda kazanç yüzde 5. Yüzde 95'lik hedef geleneksel orandan hoşgörülü orana çevrildiğinde ise kümeye göre yüzde 5 ile 35 arasında; ama hoşgörülü oran hep daha yüksek çıktığı için bunun çoğu hedefin gevşemesinden geliyor.

Kaçırılan sonuç hâlâ sessizdir: hat hata vermez, eksik belgeyi bildirmez. Zararlı olup olmadığı soruya ve derleme bağlıdır. Bunu görmenin yolu dizini ayrıca ölçmektir: aynı değerlendirme kümesinde önce tam taramayla, sonra dizinle ölç. Aradaki fark dizinin payıdır, gerisi embedding modelinin. 42\. makaledeki etiket yanlılığı uyarısı burada da geçerli: dizinin kaçırdığı belge etiketlenmemişse kayıp görünmez.

## Vektör veritabanı neyi ekliyor

Şimdiye kadar anlattığımız her şey bir dizindi: bir kütüphane, bir veri yapısı. Piyasadaki "vektör veritabanı" ürünleri bunun üstüne ne koyuyor?

James Jie Pan, Jianguo Wang ve Guoliang Li'nin 2024 tarihli derlemesi soruyu sistem tasarımı açısından cevaplıyor. Beş yıl içinde yirmiden fazla ticari **vektör veritabanı yönetim sistemi** (vector database management system) ortaya çıkmış. Yazarların saydığı güçlüklerin üçünü gördük: vektörlerin büyüklüğü, karşılaştırmanın pahası, doğal bir bölümlemenin olmayışı. Dizinin tek başına çözmediği güçlük ise hem öznitelik hem vektör içeren **melez sorgular** (hybrid query).

Gerçek bir sorgu nadiren yalnızca "en yakın on belge"dir. "2024'ten sonraki belgeler arasından en yakın on tanesi", "yalnızca bu kullanıcının erişebildiği belgeler arasından", "fiyatı şu aralıkta olan ürünler arasından". Vektörün yanında bir de etiket vardır ve sonuç, etikete uyan belgeler içinde vektörü en yakın olanlardan oluşmalıdır.

Doğru yol, etiketi taşıyan vektörlerin payına bağlı. Pay büyükse sonradan süzersin: dizini normal sorgula, etikete uymayanları at. Pay binde birse bu çöker; etiket vektörün yerinden bağımsızsa, uyan on sonuç için ortalama on bin komşu getirmen gerekir. O zaman sırayı çevirirsin: önce etikete uyanları süz, sonra kalanları tam tara. Binde bir, yirmi bir milyonda yalnızca 21 bin vektördür. Zor olan ikisinin arasıdır: kalanlar taramak için çok, sonradan süzmek için azdır. Çizgede yürürken etikete uymayan düğümleri atlamak da yolları koparabilir. Her etikete ayrı bir dizin kurmak ise ancak etiket sayısı azken mümkündür.

Siddharth Gollapudi ve arkadaşlarının 2023 tarihli çalışması, çizgeyi kurarken bağlantıları hem geometriye hem etiketlere göre seçerek bu zor bölgeyi hedefliyor. Ölçtükleri üç gerçek kümenin birinde, etiketin payı milyonda bire kadar inerken bulma oranı yüzde 90'ın üstünde kalıyor ve en dar etiketlerde öteki yaklaşımlardan bin kata yakın hızlı çalışıyor. Öteki iki kümede fark 2,5–7,5 kat.

Sistemin üstlendiği başka işler de var. Vektörler eklenir, güncellenir ve silinir. Ters dosyada silmek, bir listeden bir satır çıkarmaktır; çizgede ise başka aramaların yolu o düğümden geçtiği için bağlantıları onarmak gerekir. FAISS'in çizge dizini silmeyi hiç desteklemez. Dizin birden çok makineye bölünür. Sözcük eşleşmesi 42\. makaledeki gibi vektör aramasıyla birleştirilir; buna hibrit arama denir ve etiketle süzen melez sorgudan ayrı bir iştir. 41\. makaledeki dizin değiştirme fikri de burada somutlaşıyor: bilgiyi güncellemek, ağırlıklara değil bu sisteme yazmak demek. Şekil 3, dizinin ve sistemin işlerini ayrı katmanlarda topluyor.

![Üç katmanlı bir kutu şeması. En alttaki dizin yapısı katmanında yan yana üç kutu durur: ters dosya, ürün kuantizasyonu ve yakınlık çizgesi. Altlarında sırasıyla açılan küme sayısı, kod uzunluğu ve aday listesi yazılıdır. Ortadaki veritabanı işleri katmanında etiketle süzme, ekleme ve silme, makinelere bölme ve sözcükle birleştirme kutuları vardır. En üstteki uygulama katmanında getirme hattı yer alır. Oklar alttan üste doğrudur. Sağdaki notlara göre küme sayısı ile aday listesi sorguda, kod uzunluğu kurulurken seçilir; orta katmanın işleri sonucun doğruluğunu ve tazeliğini belirler; hat iki katmanı birden kullanır. Altta bir vektör veritabanının, bir dizin artı orta katmanın işleri olduğu yazılıdır.](assets/dizinden-veritabanina.svg "Şekil 3 — Dizin, veritabanı ve uygulama: hangi düğme neyi değiştirir")

Bir vektör veritabanı, alt katmandaki yapılardan birini ya da birkaçını orta katmanın işleriyle sarmalayan sistemdir. Hangi ürünün hangi dizini kullandığı değişir; hangi katmanın hangi kararı belirlediği değişmez.

## Geç etkileşim için dizin

42\. makaledeki geç etkileşimli düzen belgeyi tek vektör yerine token başına bir vektörle saklıyordu; bu da depolamayı artırıyordu. Keshav Santhanam ve arkadaşlarının 2022 tarihli çalışması faturayı bu makalenin araçlarıyla küçültüyor. Token vektörlerini k-ortalamalarla bulunan merkezlere atıyor ve merkezden farkı boyut başına bir ya da iki bitle saklıyor. 0,93 örneğindeki gibi, fark küçük olduğu için bu kadar az bit yetiyor: vektör başına 256 bayt yerine 20 ya da 36 bayt, toplam depolamada kaliteyi koruyarak 6–10 kat düşüş. Aynı ekibin devam çalışması, düşük puanlı belgeleri merkezlerden çıkan kaba puanla erkenden eliyor ve gecikmeyi kartta 7, işlemcide 45 kata kadar azaltıyor. Kümeleme ile sıkıştırma, burada Weber'in kaba elemesiyle birleşiyor.

## Dizinlemenin disiplini

**Önce dizine ihtiyacın var mı, ona bak.** On binlerce parçada ya da az sayıda soruda tam tarama yeter ve hiçbir şey kaçırmaz.

**Kurarken belleği ve doğruluğun tavanını seçersin.** Küme sayısı, kod uzunluğu ve düğüm başına komşu sayısı dizinin içine yazılır; değiştirmek için yeniden kurarsın. Kısa kod kullanıyorsan ilk adayları tam vektörle yeniden sırala.

**Sorguda hızı ve kaçırmayı seçersin.** Açılan küme sayısı ve aday listesi her sorguda değişebilir. Son birkaç puanlık dizin bulma oranı en pahalısıdır ve çoğu zaman ilgisiz komşulara gider.

**Dizin bulma oranı, getirme bulma oranı değildir.** Birincisi tam taramayla örtüşmeyi ölçer, ikincisi doğru belgeyi. Biri düşünce ötekinin ne kadar düşeceğini ancak kendi sorularınla, dizinli ve dizinsiz ölçerek bilirsin.

**Dar süzgeci ayrıca sına.** Süzgeçsiz sorguda iyi çalışan bir dizin, yalnızca birkaç bin belgenin geçtiği bir yetki süzgecinde boş dönebilir.

### Sırada ne var

Bu makale boyunca vektörler hazırdı; dizine konan şeyin ne olduğunu sormadık. Oysa 29\. makale metnin nereden kesileceğini "başlı başına bir tasarım kararı" diye sonraya bırakmıştı. Dizine yüz kelimelik parçalar mı konacak, tek cümleler mi? Gelen adaylar istemin neresine, kaç tane ve hangi sırayla girecek? Sıradaki makalenin konusu, getirme hattının bu görünmez kararları.

## Kaynakça

- Lin, J. (2025). *Operational Advice for Dense and Sparse Retrievers: HNSW, Flat, or Inverted Indexes?*. ACL 2025 Industry Track, s. 865–872. [Bağlantı](https://doi.org/10.18653/v1/2025.acl-industry.61)
- FAISS (2026). *Guidelines to choose an index*. Kitaplığın belgeleri. [Bağlantı](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- Weber, R., Schek, H.-J. & Blott, S. (1998). *A Quantitative Analysis and Performance Study for Similarity-Search Methods in High-Dimensional Spaces*. VLDB 1998, s. 194–205. [Bağlantı](https://www.vldb.org/conf/1998/p194.pdf)
- Johnson, J., Douze, M. & Jégou, H. (2021). *Billion-Scale Similarity Search with GPUs*. IEEE Transactions on Big Data 7(3), s. 535–547. [Bağlantı](https://doi.org/10.1109/TBDATA.2019.2921572)
- Jégou, H., Douze, M. & Schmid, C. (2011). *Product Quantization for Nearest Neighbor Search*. IEEE Transactions on Pattern Analysis and Machine Intelligence 33(1), s. 117–128. [Bağlantı](https://doi.org/10.1109/TPAMI.2010.57)
- Subramanya, S. J., Devvrit, Kadekodi, R., Krishnaswamy, R. & Simhadri, H. V. (2019). *DiskANN: Fast Accurate Billion-point Nearest Neighbor Search on a Single Node*. NeurIPS 2019. [Bağlantı](https://proceedings.neurips.cc/paper/2019/hash/09853c7fb1d3f8ee67a61b6bf4a7f8e6-Abstract.html)
- Malkov, Y. A. & Yashunin, D. A. (2020). *Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs*. IEEE Transactions on Pattern Analysis and Machine Intelligence 42(4), s. 824–836. [Bağlantı](https://doi.org/10.1109/TPAMI.2018.2889473)
- Karpukhin, V., Oğuz, B., Min, S., Lewis, P., Wu, L., Edunov, S., Chen, D. & Yih, W. (2020). *Dense Passage Retrieval for Open-Domain Question Answering*. EMNLP 2020, s. 6769–6781. [Bağlantı](https://aclanthology.org/2020.emnlp-main.550/)
- Aumüller, M., Bernhardsson, E. & Faithfull, A. (2020). *ANN-Benchmarks: A benchmarking tool for approximate nearest neighbor algorithms*. Information Systems 87, 101374. [Bağlantı](https://doi.org/10.1016/j.is.2019.02.006)
- Simhadri, H. V., Williams, G., Aumüller, M., Douze, M., Babenko, A., Baranchuk, D., Chen, Q., Hosseini, L., Krishnaswamy, R., Srinivasa, G., Subramanya, S. J. & Wang, J. (2022). *Results of the NeurIPS'21 Challenge on Billion-Scale Approximate Nearest Neighbor Search*. Proceedings of the NeurIPS 2021 Competitions and Demonstrations Track, PMLR 176, s. 177–189. [Bağlantı](https://proceedings.mlr.press/v176/simhadri22a.html)
- Macdonald, C. & Tonellotto, N. (2021). *On Approximate Nearest Neighbour Selection for Multi-Stage Dense Retrieval*. CIKM 2021, s. 3318–3322. [Bağlantı](https://doi.org/10.1145/3459637.3482156)
- Kuffo, L., Tsakalidou, I., De Viti, R., Angel, A., Iša, J. & Lenhardt, R. (2026). *Semantic Recall for Vector Search*. SIGIR 2026, s. 3907–3912. [Bağlantı](https://doi.org/10.1145/3805712.3809894)
- Pan, J. J., Wang, J. & Li, G. (2024). *Survey of vector database management systems*. The VLDB Journal 33(5), s. 1591–1615. [Bağlantı](https://doi.org/10.1007/s00778-024-00864-x)
- Gollapudi, S., Karia, N., Sivashankar, V., Krishnaswamy, R., Begwani, N., Raz, S., Lin, Y., Zhang, Y., Mahapatro, N., Srinivasan, P., Singh, A. & Simhadri, H. V. (2023). *Filtered-DiskANN: Graph Algorithms for Approximate Nearest Neighbor Search with Filters*. The ACM Web Conference 2023, s. 3406–3416. [Bağlantı](https://doi.org/10.1145/3543507.3583552)
- FAISS (2026). *Faiss indexes*. Kitaplığın belgeleri. [Bağlantı](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
- Santhanam, K., Khattab, O., Saad-Falcon, J., Potts, C. & Zaharia, M. (2022). *ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction*. NAACL 2022, s. 3715–3734. [Bağlantı](https://aclanthology.org/2022.naacl-main.272/)
- Santhanam, K., Khattab, O., Potts, C. & Zaharia, M. (2022). *PLAID: An Efficient Engine for Late Interaction Retrieval*. CIKM 2022, s. 1747–1756. [Bağlantı](https://doi.org/10.1145/3511808.3557325)
