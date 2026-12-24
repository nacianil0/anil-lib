---
article_id: article_6a50cd2b-b728-4b06-9589-c3b1b0338783
title: "Graf Algoritmaları: MST ve En Kısa Yollar"
slug: graf-algoritmalari-mst-ve-en-kisa-yollar
category: algorithms
level: advanced
reading_order: 23
summary: "Beş noktayı en ucuza birbirine bağlamak ile bir noktadan ötekilere en ucuza gitmek neden aynı şey değil? Aynı graf üzerinde iki sorunun ağaçlarını kuruyor, en ucuz adayı hemen kesinleştirmenin ne zaman güvenli olduğunu ve negatif kenarın neyi bozduğunu izliyoruz."
tags:
  - minimum-kapsayan-agac
  - en-kisa-yollar
  - dijkstra
  - bellman-ford
  - azalt-anahtar
content_hash: sha256:b47795f1dcb5165e1886fb80e93d50c97b95977b67d83c8f6b434bebac34f31e
classification_version: 1
classification_batch: 7
revised_at: "2026-12-24"
revision_note: "Negatif kenarda Dijkstra'nın sonucu sürümüne bağlıdır; BFS eşit ve pozitif ağırlık ister; üçgen eşitsizliği tek kenarı anlatmaz; yönsüz grafta negatif kenar negatif çevrimdir."
---
## İki soru, iki farklı ağaç

Beş noktayı kabloyla birbirine bağlayacaksın. Çekilebilecek hatlar ve ücretleri şöyle: A–B 4, A–C 3, A–E 7, B–C 2, B–D 5, C–E 6, D–E 1. Kenarlarında böyle sayılar taşıyan grafa ağırlıklı graf denir; sayı ücret, mesafe ya da gecikme olabilir. Bu grafa iki ayrı soru sorulabilir.

**Birinci soru:** bütün düğümleri birbirine bağlayan ağaçların en hafifi hangisidir? Bu, **minimum kapsayan ağaç (minimum spanning tree, MST)** problemidir ve bağlı, yönsüz bir graf ister. Ağırlıklar pozitifken en ucuz bağlantı kendiliğinden ağaç çıkar: içinde bir döngü kalsaydı, döngüden bir kenar atmak bağlılığı bozmadan toplamı düşürürdü. Negatif ağırlıklı bir kenarı atmak ise toplamı artırır; o durumda da ağaç aradığımızı soruya biz yazarız.

**İkinci soru:** bir kaynak düğümden bütün ötekilere giden en ucuz yollar hangileridir? Bu, **tek kaynaklı en kısa yollar (single-source shortest paths, SSSP)** problemidir. Ağırlıklar pozitifken her düğüme, en ucuz yolunda kendinden bir önce gelen düğümü yazarsan bu bağlar da bir ağaç kurar: **en kısa yollar ağacı (shortest paths tree)**.

MST'nin kenarları A–C 3, B–C 2, B–D 5, D–E 1'dir ve toplam ağırlığı **11**'dir. A'dan başlayan en kısa yollar ağacının kenarları ise A–B 4, A–C 3, A–E 7, E–D 1'dir; toplamları **15** eder. Şekil 1 iki ağacı aynı graf üzerinde yan yana koyuyor.

![Aynı graf iki panelde. Beş düğüm, yedi kenar: A–B 4, A–C 3, A–E 7, B–C 2, B–D 5, C–E 6, D–E 1. Sol panel minimum kapsayan ağaç, toplam 11: A–C, B–C, B–D ve D–E kalın; altında ağacın içinde A'ya uzaklıklar A 0, C 3, B 5, D 10, E 11. Sağ panel A kaynaklı en kısa yollar ağacı, kenar toplamı 15: A–B, A–C, A–E ve D–E kalın; altında A'ya uzaklıklar A 0, C 3, B 4, E 7, D 8. Alttaki not: kalın kenarlar seçilenler; soldaki ağacın toplamı, sağdakinin A'ya uzaklıkları en küçük](assets/mst-ile-en-kisa-yollar-agaci.svg "Şekil 1 — Aynı graf, iki farklı soru, iki farklı ağaç")

Her ağaç ötekinin ölçüsünde geride kalır. MST'nin içinde A'dan E'ye C, B ve D üzerinden 3 + 2 + 5 + 1 = 11 birim gidersin; doğrudan kenar 7'dir. En kısa yollar ağacı E'ye 7 ile ulaşır, ama toplam 15 birim kenar kullanır. MST yalnız **toplamı** küçültür, kimin kaynağa ne kadar uzak kaldığını hesaba katmaz. Öteki ağaç **her düğümün uzaklığını ayrı ayrı** küçültür, toplamı hesaba katmaz. Bazı graflarda ikisi aynı ağaç çıkar; bu tek örnek, birini ötekinin yerine hesaplayamayacağını göstermeye yeter.

## Minimum kapsayan ağaç ve kesit teoremi

Aşağıdaki iki algoritma, Prim ile Kruskal, aynı teoreme dayanır. Bir **kesit (cut)**, düğümlerin boş olmayan iki parçaya bölünmesidir. Uçları farklı parçalarda duran kenar o kesiti **keser (crossing edge)**.

> **Kesit teoremi (cut property).** Bir kesit verilsin. O kesiti kesen kenarların **en hafifi** minimum kapsayan ağaçtadır. (Ağırlıkların tümü farklıysa MST tektir ve iddia bu hâliyle geçerlidir; eşit ağırlıklar varsa "bir MST'dedir" demek gerekir.)

İspat bir **değişim argümanıdır**: en iyi çözümü alır, açgözlü seçimi içerecek biçimde değiştiririz. Kesitin en hafif kesen kenarı (u, v) olsun ve bir MST olan T'de bulunmadığını varsayalım. T'de u'dan v'ye bir yol vardır. Bu yol kesitin bir yanından ötekine geçtiği için üzerinde kesiti kesen en az bir kenar bulunur; ona e diyelim. (u, v)'yi T'ye eklersen bu yolla birlikte bir döngü kapanır ve e o döngünün üzerindedir. Şimdi e'yi çıkar. Döngüden kenar silmek bağlılığı bozmaz, kenar sayısı da yine n − 1'dir; demek ki sonuç bir kapsayan ağaçtır. Ağırlıklar farklıysa (u, v) e'den hafiftir, yeni ağaç T'den hafif çıkar ve bu, T'nin minimum olmasıyla çelişir. İki kenar eşit ağırlıktaysa çelişki çıkmaz, ama (u, v)'yi içeren aynı ağırlıkta bir MST bulmuş oluruz.

Bir algoritma kenarları art arda seçer ve seçtiklerinin **hepsinin aynı MST'de** olmasını ister. Eşit ağırlıkta bu kendiliğinden gelmez: üç kenarı da 1 olan üçgende her kenar bir MST'dedir, üçü birlikte ise döngüdür. Aynı ispat gerekeni de verir. Şimdiye kadar seçtiklerin bir MST'nin içindeyse ve hiçbiri kesiti kesmiyorsa, çıkardığımız e onlardan biri olamaz. En hafif kesen kenarı eklediğinde yine bir MST'nin içinde kalırsın.

MST'nin **optimal altyapısı** da vardır: T'den bir kenar çıkarınca kalan iki parçanın her biri, kendi düğümlerinin ve bunlar arasındaki bütün kenarların oluşturduğu alt grafın MST'sidir. Gerekçe kes ve yapıştırdır; daha hafif bir parça olsaydı onu yerine koyup bütünü hafifletirdik. Yani dinamik programlama da yazılabilirdi. Ama burada alt problemler düğüm kümeleridir ve yirmi düğümlü tam grafta bir milyondan fazla (2²⁰ − 1) küme vardır. Kesit teoremi sıradaki kenarı bunların hiçbirini çözmeden seçtirir.

**Prim algoritması** tek bir parçayı büyütür. S, ağaca katılmış düğümlerin kümesi olsun; başta yalnız A'yı içersin. Her adımda S ile dışarıda kalanlar arasındaki kesitin en hafif kenarını al, karşı ucunu S'ye kat. Dışarıdaki düğümleri bir **öncelik kuyruğunda** tutarız; her birinin anahtarı, onu S'ye bağlayan en hafif kenarın ağırlığıdır. Beş düğümlü grafta başlangıç anahtarları B = 4, C = 3, E = 7'dir. C çıkar (3) ve B'nin anahtarı 2'ye, E'ninki 6'ya **düşer**; B çıkar (2) ve D'nin anahtarı 5 olur; D çıkar (5) ve E'nin anahtarı 1'e düşer; son olarak E çıkar (1). Toplam 3 + 2 + 5 + 1 = 11.

**Kruskal algoritması** aynı ağaca parçaları birleştirerek varır. Kenarları küçükten büyüğe sırala, baştan başlayarak al, iki ucu zaten bağlı olanı atla. Aynı grafta D–E 1, B–C 2 ve A–C 3 alınır; A–B 4 atlanır, çünkü A ile B artık C üzerinden bağlıdır; B–D 5 alınınca dört kenar tamamlanır ve toplam yine 11'dir.

B–D neden güvenliydi? Ona sıra geldiğinde parçalar {A, B, C} ile {D, E} idi ve aralarındaki kenarlar 5, 6 ve 7 ağırlığındaydı; en hafifi B–D'dir. Genelde de sıradaki (u, v) için kesit, u'nun bulunduğu parça ile geri kalan bütün düğümlerdir. Bu kesiti daha hafif bir kenar geçseydi ona daha önce bakmış olurduk. O sırada da iki ucu ayrı parçalardaydı, çünkü parçalar yalnız büyür; onu alırdık ve iki ucu bugün aynı parçada olurdu.

"İki uç aynı parçada mı?" sorusunu **ayrık küme (union-find)** yapısı cevaplar. Her parçayı bir ağaç olarak tutar; iki düğümden köke çıkarsın, kökler aynıysa düğümler aynı parçadadır. Birleştirirken az düğümlü ağacın kökünü ötekinin altına bağlarsan, bir düğüm her derine indiğinde içinde bulunduğu parça en az iki katına çıkar; kök en çok log₂|V| adım uzakta kalır. Geriye sıralamanın O(|E| log |E|) maliyeti kalır. İki düğüm arasında en çok bir kenar varsa |E| < |V|², yani log |E| < 2 log |V| olduğu için bu, **O(|E| log |V|)** diye yazılır.

Bu ispatlar ağırlıkların yalnız sırasını kullandı, işaretine hiç bakmadı. Prim ile Kruskal bu yüzden negatif ağırlıkta da doğru çalışır.

## Ödenmemiş borç: `azalt_anahtar`

Prim'in izinde C çıkınca B'nin anahtarı 4'ten 2'ye indi. Heap makalesindeki dört işlemin içinde bunun karşılığı yok: ekleyebiliyor ve en küçüğü alabiliyoruz, içeride duran bir öğenin anahtarını küçültemiyoruz. Eksik işlemin adı **`azalt_anahtar` (decrease-key)**; Dijkstra da ona ihtiyaç duyar.

Zorluk şurada: heap, bir öğenin **nerede** durduğunu bilmez. Anahtarı düşürmek için önce öğeyi heap dizisinde bulman gerekir ve arama Θ(n) sürebilir; bu, log n'lik kazancı yok eder. Çözüm, öncelik kuyruğunu bir sözlükle **çapraz bağlamaktır**: her öğeye bir kimlik ver ve kimlikten heap dizisindeki indise giden bir eşleme tut. Düğüm kimlikleri 0'dan |V| − 1'e tam sayılarsa bu eşleme bir **doğrudan erişim dizisi** olabilir ve arama O(1)'e iner. İki öğe yer değiştirdiğinde eşlemede ikisinin de yeni indisini yazar, kuyruktan çıkanın kaydını silersin.

İndis bulunduktan sonra iş kolaydır. Anahtar yalnızca **azaldığı** için heap özelliği yalnızca yukarı doğru bozulabilir; öğeyi **yukarı sızdırmak** yeter ve maliyet O(log n) olur. Bu yapının İngilizce adı *indexed priority queue* ya da *changeable priority queue*'dur.

İkinci yol, öğeyi hiç aramamaktır. Yeni anahtarı ayrı bir kayıt olarak ekler, eskisini yerinde bırakırsın; bir düğüm kuyruktan ikinci kez çıkarsa o kayıt eskidir, atlarsın. Kuyruk |V| yerine |E| kayda kadar büyüyebilir, ama logaritma en çok iki katına çıktığı için sınır değişmez. Python'un `heapq` modülü gibi anahtar düşürmesi olmayan bir heap'le böyle yazılır.

Prim'in de Dijkstra'nın da maliyetini bu iki işlemin sayısı belirler ve muhasebe ikisinde de aynıdır:

**En kötü durumda maliyet = Θ(|V|) × T(en_küçüğü_al) + Θ(|E|) × T(azalt_anahtar)**

Her düğüm kuyruktan bir kez çıkar. Çıkarken bütün komşularına bakılır; el sıkışma lemmasına göre komşuluk listelerinin toplam uzunluğu 2|E|'dir. Her bakış bir çağrı değildir, çünkü bir kenar **en çok bir kez** anahtar düşürür: iki ucundan önce çıkan, ötekinin anahtarını düşürebilir; öteki çıkarken ilki artık kuyrukta değildir. Prim'in izinde yedi kenarın yedisi de bir anahtar düşürdü, yani sınıra varıldı. Dijkstra aynı grafta beş çağrıyla bitecek.

| Kuyruk temsili | en_küçüğü_al | azalt_anahtar | Toplam |
|---|---|---|---|
| Sırasız dizi | O(\|V\|) | O(1) | O(\|V\|²) |
| İkili heap | O(log \|V\|) | O(log \|V\|) | O(\|E\| log \|V\|) |
| Fibonacci heap | O(log \|V\|) amortize | O(1) amortize | O(\|E\| + \|V\| log \|V\|) |

Son sütun grafın bağlı olduğunu varsayar: |E| en az |V| − 1 olduğundan, çıkarmaların |V| log |V| payı ikinci satırda |E| log |V|'nin içinde kalır.

Seçim yoğunluğa bağlıdır. |V| = 10⁵ ve |E| = 10⁶ olan seyrek bir grafta |E| log |V| ≈ 1,7 × 10⁷, |V|² = 10¹⁰'dur; en kötü durumda heap yaklaşık altı yüz kat az adım atar. |V| = 10⁴ olan tam bir grafta |E| ≈ 5 × 10⁷ ve |E| log |V| ≈ 6,6 × 10⁸ iken |V|² = 10⁸'dir; bu kez **sırasız dizinin** garantisi daha iyidir. Fibonacci heap, düzeltme işini erteleyerek anahtar düşürmeyi amortize sabit maliyete indiren daha karmaşık bir heap'tir. Kuramda her durumda iyidir ama sabitleri büyüktür ve pratikte pek kullanılmaz.

## En kısa yollar: tanımlar ve gevşetme

Bir yolun ağırlığı, üzerindeki kenarların ağırlıkları toplamıdır. δ(s, t), s'ten t'ye giden yolların **en küçük** ağırlığıdır; hiç yol yoksa δ(s, t) = ∞ yazarız. Burada "yol", düğümlerini yineleyebilen yürüyüşü de kapsıyor; hiçbir düğümü yinelemeyene **basit yol** diyeceğiz.

**Optimal altyapı.** Bir en kısa yolun her alt yolu da bir en kısa yoldur. İspat kes ve yapıştır: alt yol daha kısayla değiştirilebilseydi bütün yol kısalırdı.

**Üçgen eşitsizliği (triangle inequality).** Her u, v, x için δ(u, v) ≤ δ(u, x) + δ(x, v). Sol taraf bütün yolların en ucuzudur; önce x'e, oradan v'ye giden yol da o yollardan yalnız biridir. Beş düğümlü grafta A'dan D'ye en ucuz yol 8 tutar, B'ye uğrayan 4 + 5 = 9. Eşitsizlik iki en ucuz yolu karşılaştırır, tek bir kenar hakkında söz vermez: u → v kenarının kendisi, x'ten dolaşan yoldan pahalı olabilir.

**Negatif çevrim (negative-weight cycle).** Başladığı düğüme dönen yürüyüşe çevrim diyelim. Toplam ağırlığı negatifse her dolaşma toplamı biraz daha düşürür. s'ten çıkıp böyle bir çevrime uğrayarak ulaşabildiğin düğümler için en ucuz yol diye bir son yoktur; δ(s, v) = −∞ yazarız. Bu düğümlerde soru **iyi tanımlı değildir (not well-defined)**; sayı yazmaz, çevrimin kendisini raporlarsın. Çevrimin ulaşamadığı düğümlerin uzaklığı ise değişmez.

Yönsüz grafta tek bir negatif kenar bile negatif çevrimdir, çünkü o kenarda gidip dönebilirsin. D–E'nin ağırlığı 1 yerine −1 olsaydı her gidiş dönüş toplamı 2 düşürürdü ve A'dan hiçbir düğüme en ucuz yol kalmazdı. Negatif ağırlığı bu yüzden yalnız yönlü graflarda konuşacağız.

En kısa yol algoritmalarının hepsi tek bir işlemi yineler: **gevşetme (relaxation)**. Her v için bir tahmin d(s, v) tut; başta d(s, s) = 0, ötekiler ∞. Bir u → v kenarı daha iyisini gösteriyorsa, yani d(s, u) + w(u, v) < d(s, v) ise, tahmini bu toplama düşür ve kimden düştüğünü yaz: ebeveyn[v] = u. Yönsüz kenar iki yönde de gevşetilir.

Gevşetme **güvenlidir**: d(s, v) her zaman s'ten v'ye giden gerçek bir yolun ağırlığıdır (ya da ∞), çünkü onu u üzerinden geçen bir yolun ağırlığına eşitliyoruz. Dolayısıyla d(s, v) hiçbir zaman δ(s, v)'nin altına inemez. Hiçbir kenar artık bir tahmin düşüremiyorsa iş bitmiştir: bir en ucuz yolu s'ten başlayıp kenar kenar izlersen, üzerindeki her tahmin gerçek uzaklığa inmiş olur. Algoritmaları ayıran, kenarları **hangi sırada ve kaç kez** gevşettikleridir.

## Dört algoritma

**BFS.** Bütün ağırlıklar aynı pozitif sayıysa en az kenarlı yol aynı zamanda en ucuz yoldur. Graf makalesindeki sıradan kuyruk yeter ve maliyet O(|V| + |E|)'dir.

**DAG gevşetmesi.** Graf yönlü ve döngüsüzse (directed acyclic graph, DAG) düğümleri **topolojik sırada** işlemek ve her düğümün çıkan kenarlarını bir kez gevşetmek yeter. Doğruluk, sıra üzerinde tümevarımla gelir: v işlendiğinde, ona giden en kısa yoldaki bir önceki düğüm u zaten işlenmiştir, dolayısıyla d(s, u) = δ(s, u)'dur ve (u, v) gevşetildiğinde d(s, v) doğru değere inmiştir. İspat ağırlığın işaretine bakmadı; sırayı ağırlıklar değil oklar belirledi. Bu yüzden **negatif ağırlıklar sorun değildir**. Çevrim olmadığından negatif çevrim de olamaz. Maliyet Θ(|V| + |E|)'dir. Bir önceki makalenin diliyle bu doğrudan bir dinamik programdır: alt problem δ(s, v), bağıntı v'ye gelen bütün u → v kenarları üzerinden δ(s, v) = min{δ(s, u) + w(u, v)}, sıra grafın kendi topolojik sırası.

**Dijkstra.** Grafta çevrim varsa hazır bir sıra yoktur. Ağırlıklar negatif değilse sırayı uzaklıklar verir: bir öncelik kuyruğundan her adımda en küçük tahminli düğümü çıkar, **kesinleştir** ve çıkan kenarlarını gevşet. Düşen her tahmin bir `azalt_anahtar` çağrısıdır.

Beş düğümlü grafta A çıkar (0): B = 4, C = 3, E = 7. Sonra C çıkar (3). Bu 3 neden artık değişmez? A'dan C'ye başka bir yoldan gelmek, önce kuyrukta bekleyen B'ye ya da E'ye uğramayı gerektirir. Oraya varmak bile en az 4 tutar ve kalan kenarlar negatif olmadığı için toplam bir daha inemez. C üzerinden B 5, E 9 ederdi; ikisi de eldekinden iyi değil, hiçbir şey değişmez. B çıkar (4): D = 9 olur, ebeveyni B'dir. E çıkar (7): D **9'dan 8'e düşer** ve ebeveyni E'ye geçer. D çıkar (8). Sonuç: A 0, C 3, B 4, E 7, D 8. Ebeveynleri D'den geriye okursan yol çıkar: D ← E ← A. Şekil 2 izi satır satır gösteriyor.

![Dijkstra izleme tablosu, kaynak A; sütunlar kuyruktan çıkan, A, B, C, D, E. Başlangıçta A 0, ötekiler ∞. A çıkıyor (0): B ∞ → 4, C ∞ → 3, E ∞ → 7. C çıkıyor (3): değişen yok. B çıkıyor (4): D ∞ → 9. E çıkıyor (7): D 9 → 8. D çıkıyor (8): değişen yok. Her satırda çıkan düğümün hücresi kutulu, düşen tahminler renkli ve oklu. Alt notlar: C çıkarken hiçbir tahmin düşmez, çünkü C üzerinden B 5, E 9 ederdi; kutu kesinleşen uzaklık, ok o adımda düşen tahmindir ve beş okun her biri bir azalt_anahtar çağrısıdır](assets/dijkstra-izleme-tablosu.svg "Şekil 2 — Dijkstra'nın öncelik kuyruğu adımları: D'nin tahmini iki kez düşüyor")

Prim ile Dijkstra'nın **tek farkı kuyruğa konan anahtardır**. Prim'de anahtar, düğümü ağaca bağlayan tek kenarın ağırlığıdır: w(u, v). Dijkstra'da kaynaktan o düğüme gelen bütün yolun ağırlığıdır: d(s, u) + w(u, v). Eski kayıtları atlayan sürümle ikisi tek bir kodda yazılabilir; `yol=True` Dijkstra'dır, `yol=False` Prim:

```python
import heapq

def buyut(komsu, s, yol):
    anahtar = {v: float("inf") for v in komsu}
    anahtar[s] = 0
    ebeveyn, bitti, kuyruk = {}, set(), [(0, s)]
    while kuyruk:
        _, u = heapq.heappop(kuyruk)
        if u in bitti:
            continue                             # eski kayıt
        bitti.add(u)
        for v, w in komsu[u]:
            aday = anahtar[u] + w if yol else w  # iki algoritmanın farkı
            if v not in bitti and aday < anahtar[v]:
                anahtar[v], ebeveyn[v] = aday, u
                heapq.heappush(kuyruk, (aday, v))
    return anahtar, ebeveyn
```

`komsu`, her düğümü (komşu, ağırlık) çiftlerinin listesine götürür. Beş düğümlü grafta `yol=True` uzaklıkları B 4, C 3, D 8, E 7 verir; `yol=False` kenar ağırlıklarını B 2, C 3, D 5, E 1, toplam 11.

C için kurduğumuz gerekçenin genel hâli, Dijkstra'nın doğruluk ispatıdır. İlk çıkan düğüm s'tir ve 0 doğrudur. Sıra v'ye gelsin ve daha önce çıkan her düğüm doğru değerle çıkmış olsun. v'ye hiç yol yoksa tahmini ∞'da kalır, o da doğrudur. Yol varsa bir en kısa yol al: y, bu yolda henüz çıkmamış ilk düğüm (v'nin kendisi de olabilir), x ondan önceki düğüm olsun.

- d(s, v) ≤ d(s, y), çünkü kuyruktan en küçük tahminli olarak v çıktı.
- d(s, y) ≤ δ(s, x) + w(x, y), çünkü x doğru değerle çıktı ve bu kenarı gevşetti.
- δ(s, x) + w(x, y) = δ(s, y), çünkü en kısa yolun baş parçası da en kısadır.
- **δ(s, y) ≤ δ(s, v)**, çünkü yolun y'den sonraki kısmı **negatif değildir**.
- δ(s, v) ≤ d(s, v), çünkü tahmin gerçek uzaklığın altına inmez.

Zincir d(s, v) ile başlayıp d(s, v) ile bitiyor; aradaki her şey eşit olmak zorundadır, yani d(s, v) = δ(s, v).

Negatif bir kenar dördüncü satırı düşürür. En küçük karşı örnek üç düğümlüdür: s → a 1, s → b 2, b → a −2. Dijkstra a'yı 1 ile kesinleştirir; oysa s → b → a yolu 2 − 2 = **0** tutar. Örneğe a → c 1 kenarını da ekle; doğru uzaklıklar a 0, b 2, c 1 olur. Ne kadar yanılacağın, kesinleşmiş düğüme sonradan ne yaptığına bağlıdır:

| Kesinleşmiş düğümün daha iyi bir yolu çıkınca | a | c |
|---|---|---|
| dokunmaz (yukarıdaki kod) | 1 | 2 |
| değerini düşürür, düğümü yeniden işlemez | 0 | 2 |
| değerini düşürür, düğümü yeniden kuyruğa alır | 0 | 1 |

İkinci sürüm a'yı düzeltse de c yanlış kalır, çünkü a'nın çıkan kenarına bir daha bakılmaz. Üçüncü sürüm negatif çevrim yoksa doğru cevabı bulur, ama bir düğümü defalarca işleyebilir ve süresi en kötü durumda üstel büyür. Yani negatif kenarda Dijkstra'nın ya doğruluk ya da hız güvencesi gider.

**Bellman-Ford.** Çevrim de negatif kenar da varsa ne topolojik sıra kalır ne uzaklık sırası; o hâlde sırayı **kenar sayısı** üzerinden kuralım. δ_k(s, v), en fazla k kenar kullanan yolların en küçük ağırlığı olsun. v'ye ya en çok k − 1 kenarla gelirsin ya da son kenarı u → v olan bir yolla:

δ_k(s, v) = min{ δ_{k−1}(s, v), v'ye gelen kenarlar üzerinden en küçük δ_{k−1}(s, u) + w(u, v) }

Taban δ₀(s, s) = 0, ötekiler ∞. Bu bir **dinamik programdır**: alt problem (v, k) çifti, topolojik sıra artan k. Her turda bütün kenarlar bir önceki turun değerlerinden gevşetilir. Kaç tur yeter? Negatif çevrim yoksa her ulaşılan düğümün **basit** bir en kısa yolu vardır: çevrimin ağırlığı negatif olmadığı için onu atmak yolu uzatmaz. Basit yol en fazla |V| − 1 kenar taşır, dolayısıyla δ(s, v) = δ_{|V|−1}(s, v). Maliyet |V| − 1 tur × |E| kenar = **O(|V| · |E|)**.

Dört düğümlü örneğe a → b 3 kenarını ekle. Artık a → b → a çevrimi var, ağırlığı 3 − 2 = 1:

| k | a | b | c |
|---|---|---|---|
| 0 | ∞ | ∞ | ∞ |
| 1 | 1 | 2 | ∞ |
| 2 | 0 | 2 | 2 |
| 3 | 0 | 2 | 1 |

c'nin en ucuz yolu s → b → a → c üç kenarlıdır; |V| − 1 = 3 turun üçü de gerekti.

Şimdi a → b'nin ağırlığını 1 yap; çevrim −1 olur. Üçüncü tur a 0, b 1, c 1 verir, dördüncü turda a −1'e iner. |V|. turda hâlâ düşen düğüme **tanık (witness)** denir. Bu düşüş |V| kenarlı bir yoldan gelir; o yol |V| + 1 düğüme uğradığı için birini yineler. Aradaki çevrimi atsan en çok |V| − 1 kenarlı bir yol kalırdı; uzun yol ondan ucuzsa atılan çevrim negatiftir. Tanığın yolunu turlar boyunca geriye izle: a ← b ← a ← b ← s. Yinelenen düğümün iki geçişi arasında çevrim durur. Tanıktan ulaşılan her düğümün uzaklığı −∞'dur. Tersi de doğrudur: |V|. turda hiçbir değer düşmezse sonraki turlar aynı tabloyu verir, oysa kaynaktan ulaşılan bir negatif çevrim değerleri sonsuza kadar düşürürdü. s'ten ulaşılamayan bir negatif çevrim ise bu denetimde görünmez.

Yaygın gerçekleştirim düğüm başına tek değer tutup yerinde günceller. Onun k turdan sonraki tahmini δ_k'nin altına da inebilir: ağırlıkları 1 olan s → a → b → c zincirinde kenarlar bu sırayla gevşetilirse tek turda d(s, c) = 3 olur, oysa δ₁(s, c) = ∞. Bunun zararı yoktur; tahmin δ_k'nin üstüne çıkmaz, güvenli olduğu için δ'nın altına da inmez, negatif çevrim yoksa |V| − 1. turda iki sınır çakışır. Bir turda hiçbir değer düşmediyse erken durabilirsin.

| Algoritma | Kısıt | Maliyet |
|---|---|---|
| BFS | ağırlıksız (ya da hepsi eşit ve pozitif) | O(\|V\| + \|E\|) |
| DAG gevşetmesi | yönlü ve döngüsüz, ağırlık serbest | Θ(\|V\| + \|E\|) |
| Dijkstra | ağırlıklar negatif değil | O(\|E\| log \|V\|) ya da O(\|V\|²) |
| Bellman-Ford | yönlü, ağırlık serbest, çevrim tespiti dahil | O(\|V\| · \|E\|) |

Her satır hızını bir bilgiden alır: BFS bütün kenarların aynı olmasından, DAG gevşetmesi hazır bir sıradan, Dijkstra hiçbir kenarın negatif olmamasından. Bir graf sorusunda önce bunlara bak: ağırlıklar eşit mi, negatif olan var mı, kenarlar yönlü mü, çevrim var mı? Beş düğümlü yönsüz graf Dijkstra'ya düşer. Dört düğümlü karşı örnek çevrimsiz olduğu için tek geçişlik DAG gevşetmesiyle çözülür. a → b 3 eklenince Bellman-Ford gerekir.

## Mülakatta nasıl görünür

Bir algoritmayı seçmek ile seçimi savunmak ayrı işlerdir; savunma, ispatın hangi satırının hangi koşula dayandığını göstermektir. Şu öneri bunu sınar: "Negatif kenardan kurtulmak için bütün ağırlıklara aynı sayıyı ekleyip Dijkstra çalıştıralım."

En kısa yolda öneri yanlıştır ve tek bir karşı örnek yeter. s → a 1, s → b 2, b → a −2 grafında her kenara 2 ekle: ağırlıklar 3, 4 ve 0 olur. a'ya doğrudan yol 3, b'den geçen yol 4 tutar ve Dijkstra doğrudan yolu seçer. Özgün grafta aynı yollar 1 ve 0'dı. Ekleme her yolu kenar sayısı kadar cezalandırır, yolların kenar sayısı ise farklıdır.

MST'de aynı ekleme hiçbir şeyi bozmaz. Burada örnek yetmez, ispat gerekir: n düğümlü grafın her kapsayan ağacında tam n − 1 kenar vardır, dolayısıyla her kenara c eklemek bütün ağaçları aynı (n − 1)·c kadar ağırlaştırır ve hangisinin en hafif olduğu değişmez.

Dijkstra'dan vazgeçmenin gerekçesi de zincirin dördüncü satırıdır: yolun kalanı negatif olabiliyorsa bekleyen bir düğüm kesinleşmiş olandan ucuza çıkabilir. Bellman-Ford'u seçerken bu satırı göster, ardından negatif çevrim olup olmadığını denetle; varsa ondan etkilenen düğümler için sayı verme, çevrimi yaz.

## Kaynakça

- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 4.3 (Minimum Spanning Trees) — pozitif ağırlıkta en hafif bağlayan alt grafın MST olması, kesit özelliği, Prim'in eski kayıtları atlayan ve indeksli kuyruk kullanan iki gerçekleştirimi, Kruskal ile union-find, sabit eklemenin MST'yi değiştirmemesi. [Bağlantı](https://algs4.cs.princeton.edu/43mst/)
- Leiserson, C. E. *6.046J Introduction to Algorithms (SMA 5503)*, Lecture 16: Greedy Algorithms, Minimum Spanning Trees — optimal altyapı ve kesit teoreminin ispatları, Prim'in maliyet formülü ve kuyruk temsili tablosu. MIT OpenCourseWare, Güz 2005. [Bağlantı](https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-sma-5503-fall-2005/resources/lecture-16-greedy-algorithms-minimum-spanning-trees/)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, resmî seçilmiş çözümler: 21.1-4 (eşit ağırlıklı üçgen), 22.1-3 (Bellman-Ford'da erken durma), Problem 22-3 (negatif çevrimi geriye izleyerek bulma). MIT Press, 2022. [Bağlantı](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/selected-solutions.pdf)
- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 11–13 — δ tanımı ve −∞, gevşetmenin güvenliği, DAG gevşetmesi; δ_k, tanık ve negatif çevrimde yönlü grafla sınırlanma; değiştirilebilir öncelik kuyruğu, Dijkstra'nın doğruluk zinciri ve Fibonacci heap notu. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- Demaine, E. *6.046J Introduction to Algorithms (SMA 5503)*, Lecture 17: Shortest Paths I — üçgen eşitsizliğinin gerekçesi, Dijkstra ve maliyetinin Prim'inkiyle aynı olması. MIT OpenCourseWare, Güz 2005. [Bağlantı](https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-sma-5503-fall-2005/resources/lecture-17-shortest-paths-i-properties-dijkstras-algorithm-breadth-first-search/)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 4.4 (Shortest Paths) — negatif kenarda Dijkstra'nın iki sürümü: düğümü yeniden kuyruğa alan doğru ama en kötü durumda üstel, almayan hızlı ama yanlış olabilir; sabit eklemenin en kısa yolları değiştirebilmesi. [Bağlantı](https://algs4.cs.princeton.edu/44sp/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *M.Sc. in Computer Engineering*: yazılı bilim sınavı ve konuları. Sayfanın bağladığı CMPE250 izlencesinde (Aralık 2026 itibarıyla taslak) 12. hafta kapsayan ağaç, 13. hafta en kısa yol algoritmalarıdır. Erişim: 23 Aralık 2026. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
