---
article_id: article_5316c1ca-05cf-4852-82ac-504f751fdbe4
title: "Graf Temsilleri, BFS ve DFS"
slug: graf-temsilleri-bfs-ve-dfs
category: data-structures
level: advanced
reading_order: 16
summary: "Büyük bir arkadaşlık ağını bellekte nasıl tutarsın ve herkese bir kez uğrayarak nasıl gezersin? İki dolaşma sırası iki ayrı soruya yarar: birine en az kaç adımda varılır, hangi iş hangisinden önce yapılmalıdır?"
tags:
  - graf
  - bfs
  - dfs
  - topolojik-siralama
  - bagli-bilesen
content_hash: sha256:17ff284e5572e6316222c218d0c38538889643700946aab324dbb62ff8df27fb
classification_version: 1
classification_batch: 5
revised_at: "2026-12-24"
revision_note: "Üç kural düzeldi: kuyruğu yığınla değiştirmek DFS vermez; yönsüz kenarı silmek iki listeyi de tarar; bileşenler ve döngü tespiti için DFS şart değildir."
---
## Grafı bir veri yapısı olarak görmek

Bir milyon kişilik bir ağda on milyon arkadaşlık olsun. Her satırı ve her sütunu bir kişiye ayrılmış bir tablo, "Bu iki kişi arkadaş mı?" sorusunu tek adımda cevaplar, ama hücre başına 1 bitle bile 125 GB tutar. Herkesin yanına yalnız kendi arkadaşlarını yazarsan aynı bilgi 84 MB'a iner. Graflar makalesinde graf bir tanımdı; burada bellekte yer tutan ve üzerinde yürünen bir yapı.

Bütün makale boyunca grafı (bazı Türkçe ders metinlerinde *çizge*) G = (V, E) diye yazacağız: V düğüm kümesi, E kenar kümesi. Maliyetleri |V| ve |E| cinsinden konuşuyoruz, çünkü graf problemlerinde tek bir "n" yoktur. Aynı bir milyon düğümün arasında hiç kenar olmayabilir, yaklaşık yarım trilyon kenar da olabilir. Karmaşıklık makalesinde "n nedir?" sorusunun her zaman cevaplanması gerektiğini söylemiştik; burada cevap iki sayıdır.

## İki temsil: komşuluk listesi ve komşuluk matrisi

Bu makaledeki algoritmalar graftan tek bir şey ister: **bana u düğümünün komşularını ver.** Başka işlerde ikinci bir soru öne çıkar: u ile v arasında kenar var mı? İki temsil burada ayrılır, çünkü her biri bu sorulardan birini ucuzlatır.

**Komşuluk matrisi (adjacency matrix).** |V| × |V| boyutunda bir tablo tut; A[u][v] hücresi, u ile v arasında kenar varsa 1, yoksa 0 olsun. Yönsüz grafta matris simetriktir. "u ile v arasında kenar var mı?" tek bir hücre okumasıdır, yani sabit zamanlıdır. Karşılığında iki bedel öder. Yer her zaman |V|² hücredir, grafın kaç kenarı olduğu fark etmez. "u'nun komşularını gez" işlemi de, u'nun kaç komşusu olursa olsun, bütün satırı taramayı gerektirir: Θ(|V|). Θ (teta), işin bununla aynı hızda büyüdüğünü söyler; O ise yalnız daha hızlı büyümediğini.

**Komşuluk listesi (adjacency list).** Her düğüm için komşularının listesini tut. Düğümler 0'dan |V| − 1'e numaralıysa bu listeleri bir dizide tutabilirsin; numaralı değillerse hash tablosu kullanırsın. "u'nun komşularını gez" işlemi u'nun derecesi kadar sürer, yani Θ(deg(u)); olmayan kenara hiç bakılmaz. Buna karşılık "u ile v arasında kenar var mı?" diye sorduğunda u'nun listesini tararsın ve en kötü durumda deg(u) girdiye bakarsın.

Toplam yer iki parçadan oluşur. Birincisi listelerin içi: yönsüz grafta uzunlukların toplamı derecelerin toplamıdır, el sıkışma lemması da bunun tam olarak 2·|E| olduğunu söylüyordu. İkincisi liste başları: boş bile olsa her düğümün bir listesi vardır, bu da |V| eder. Hiç kenarı olmayan bir milyon düğüm yine bir milyon liste başı ister. Toplam Θ(|V| + |E|)'dir. Grafın kendisi bu kadar yer tuttuğu için graf algoritmalarında "doğrusal zaman" Θ(|V| + |E|) demektir.

Kenarların yönü varsa u'nun listesine yalnız u'dan çıkan oklar girer; toplam 2|E| yerine |E| olur. Matriste A[u][v] yalnız u'dan v'ye ok varsa 1'dir ve simetri kaybolur. Bir düğüme *giren* okları sormak istersen ters yönlü listeleri de tutman ya da bütün listeleri taraman gerekir.

Şekil 1'de d'nin komşularını iki temsilden de oku: listede üç kutuya, matriste altı hücreye bakarsın.

![Solda altı düğümlü bir graf çizimi: a, b, c üstte, d, e, f altta; kenarlar a-b, a-c, b-c, b-d, c-e, d-e, d-f, e-f. Ortada aynı grafın komşuluk listeleri, her satırda bir düğüm ve ondan çıkan oklarla komşularının listesi: a için b ve c, b için a, c, d, c için a, b, e, d için b, e, f, e için c, d, f, f için d ve e; listelerin altında toplam uzunluğun on altı olduğu ve bunun iki çarpı sekiz kenar ettiği not düşülmüş. Sağda altıya altı komşuluk matrisi: satır ve sütun başlıkları a'dan f'ye, kenar olan hücrelerde bir, olmayanlarda sıfır; köşegen sıfırlarla dolu ve matrisin köşegene göre simetrik olduğu vurgulanmış; altında otuz altı hücreden on altısının dolu olduğu yazıyor](assets/graf-iki-temsil.svg "Şekil 1 — Aynı graf, iki temsil: komşuluk listesi ve komşuluk matrisi")

Yönsüz graf için maliyetler şöyledir.

| İşlem | Komşuluk matrisi | Komşuluk listesi |
|---|---|---|
| Yer | \|V\|² | \|V\| + \|E\| |
| u ile v arasında kenar var mı? | sabit | deg(u) |
| u'nun komşularını gez | \|V\| | deg(u) |
| Kenar ekle / sil | sabit | ekleme sabit, silme deg(u) + deg(v) |
| Bütün grafı dolaş (BFS/DFS) | \|V\|² | \|V\| + \|E\| |

Silmede iki derece var, çünkü yönsüz kenar iki listede birden durur ve ikisi de taranır. Ekleme de ancak kenarın zaten var olup olmadığına bakmıyorsan sabittir.

Seçimi iki şey belirler: grafın **yoğunluğu** ve en sık sorduğun soru. Basit yönsüz bir grafta kenar sayısı en fazla C(|V|, 2) = |V|(|V| − 1)/2'dir. |E| bu üst sınıra yakınsa graf **yoğundur (dense)** ve matris yerini hak eder, üstelik sabit zamanlı kenar sorgusu verir. |E| kabaca |V| mertebesindeyse graf **seyrektir (sparse)** ve matris neredeyse tamamen sıfır saklar.

Baştaki ağla hesaplayalım: |V| = 10⁶, |E| = 10⁷, ortalama derece 20. Matris 10¹² hücre ister; hücre başına yalnızca 1 bit saysan bile 1,25 × 10¹¹ bayt, yani 125 GB eder; simetriden yararlanıp yarısını saklasan da 62,5 GB kalır. Komşuluk listeleri 10⁶ + 2 × 10⁷ = 2,1 × 10⁷ girdi tutar; girdi başına 4 baytla 84 MB, tam matrisin yaklaşık 1.500'de biri. Olası kenarların yalnız 10⁷ / (≈5 × 10¹¹) = 2 × 10⁻⁵'i, yani yüz binde ikisi vardır. Aynı fark dolaşmada da görünür: matriste her düğüm için bütün satır taranır ve toplam 10¹² adıma çıkar; listelerle her düğüme bir kez, her liste girdisine bir kez bakılır ve yaklaşık 2,1 × 10⁷ adım yeter.

Büyük ağlar seyrek olma eğilimindedir, çünkü ağ bin katına çıkınca senin arkadaş sayın bin katına çıkmaz. Bu ağın yarı dolu olması için herkesin yaklaşık 500.000 arkadaşı olması gerekirdi. O yüzden varsayılan seçim listedir. Graf seyrek ama kenar sorgusu sıksa üçüncü bir yol var: her düğümün komşularını bir hash kümesinde tut. Yer yine Θ(|V| + |E|) kalır, sorgu da beklenen sabit zamana iner; "beklenen" sözü hash tablosundaki çakışmalardan gelir.

Seçimi koşuluyla yaz: "Graf seyrek olduğu için komşuluk listesi kullanırım. Sık sık kenar sorsaydım komşuları hash kümesinde tutardım; graf yoğun olsaydı matrisi seçerdim."

## Genişlik öncelikli arama: kuyrukla katman katman

Elimizde temsil var; şimdi grafın üzerinde yürüyelim. İlk soru şu: bir s düğümünden başlayarak her düğüme olan **uzaklığı (distance)**, yani oraya en az kaç kenarla varıldığını nasıl hesaplarız?

Düğümleri uzaklık sırasına göre keşfet. L₀ = {s} olsun; L₁, s'ye bir kenarla bağlı olup L₀'da olmayan düğümler; L₂, L₁'deki bir düğüme komşu olup daha önce hiç görülmemiş düğümler; ve böyle devam. Bu kümelere **katman (level set)** diyoruz. **Genişlik öncelikli arama (breadth-first search, BFS)** bu katmanları sırayla üretir.

Katmanları ayrı ayrı saklaman gerekmez, tek bir kuyruk onları karıştırmadan tutar. s açıldığında, yani komşularına bakıldığında, L₁'in tamamı kuyruğa girer. L₂'nin bir düğümü ancak L₁'den biri açılırken girebilir; o sırada L₁'in kalanı zaten önündedir. Kuyrukta öne geçmek olmadığı için L₁ bitmeden L₂ başlamaz. L₁ bittiğinde de kuyrukta yalnız L₂ kalır ve aynı gerekçe bir sonraki katman için yinelenir. Yığın kullansaydın son giren öne geçer, bu düzen bozulurdu.

Algoritma her düğüm için iki şey saklar: s'ye uzaklığı ve **ebeveyni**, yani s'den oraya giden en kısa yollardan birinde ondan bir önceki düğüm.

```text
BFS(s):
  her v için: uzaklık[v] = ∞, ebeveyn[v] = yok
  uzaklık[s] = 0
  kuyruk = [s]
  kuyruk boş değilken:
    u = kuyruğun başındakini al
    u'nun her v komşusu için:
      uzaklık[v] = ∞ ise:
        uzaklık[v] = uzaklık[u] + 1
        ebeveyn[v] = u
        v'yi kuyruğun sonuna ekle
```

Şekil 1'deki grafta a'dan başlayınca kuyruk şöyle ilerler. Parantezdeki sayı uzaklıktır.

| Açılan | Kuyruğa giren | Kalan kuyruk |
|---|---|---|
| a (0) | b, c | b (1), c (1) |
| b (1) | d | c (1), d (2) |
| c (1) | e | d (2), e (2) |
| d (2) | f | e (2), f (3) |
| e (2) | yok | f (3) |
| f (3) | yok | boş |

Hiçbir satırda ikiden fazla katman yok ve uzaklıklar hep küçükten büyüğe duruyor. f'ye giden en kısa yolu ebeveynlerden geriye yürüyerek okursun: f'yi d, d'yi b, b'yi a buldu.

Bu kodda sonsuzdan küçük bir uzaklık, "bu düğümü gördüm" işaretidir ve düğüm kuyruğa *girerken* konur. İşareti kuyruktan çıkarken koysaydın aynı düğüm, onu gören her komşu için yeniden sıraya girerdi: bu grafta 6 yerine 9 ekleme, her ikilisi bağlı 1.000 düğümde 1.000 yerine 499.501 ekleme (kendi hesabım). İşareti hiç koymazsan yönsüz grafta tek bir kenar bile sonsuz döngüye yeter, çünkü iki uç birbirini çağırıp durur.

Ebeveynler topluca bir ağaç kurar: **en kısa yollar ağacı (shortest paths tree)**. Bu ağaç neden değerli? Çünkü her düğüme giden yolu ayrı ayrı saklamak Θ(|V|²) yer isteyebilir; ebeveyn işaretçileri aynı bilgiyi Θ(|V|) yerde tutar ve istediğin yolu geriye doğru yürüyerek verir.

**Doğruluğu** katman üzerinde güçlü tümevarımla gelir: adım yalnız bir önceki katmana değil, öncekilerin hepsine yaslanır. Gerçek uzaklığa δ(s, v), algoritmanın yazdığı sayıya etiket diyelim. Hipotez şu: her j < i için j etiketini alanlar, uzaklığı j olan düğümlerin ta kendisidir. Taban i = 0'dır ve orada yalnız s vardır. Adımın iki yönü var.

- **Uzaklığı i olan her v, i etiketini alır.** s'den v'ye i kenarlı bir en kısa yol vardır. O yolda v'den hemen önce gelen u, s'ye tam i − 1 uzaklıktadır; daha yakın olsaydı bir kenar ekleyip v'ye i'den kısa bir yolla varırdık. Hipotez gereği u'nun etiketi i − 1'dir ve u açılınca v görülür. v daha önce i'den küçük bir etiket almış olamaz, çünkü hipoteze göre o zaman uzaklığı da i'den küçük olurdu. Kuyruk düğümleri etiket sırasıyla açtığı için v'yi ilk gören, i − 1 etiketli bir düğümdür.
- **i etiketini alan her v, i uzaklıktadır.** Ebeveynleri izleyince s'ye i kenarlı bir yol çıkar, demek ki uzaklık i'yi aşmaz. Daha kısa bir yol olsaydı v, hipotez gereği daha küçük bir etiketi çoktan almış olurdu.

İlk yöndeki "en kısa" sözü atılamaz. Aynı grafta a, b, c, e, d, f yolu 5 kenarlıdır, ama f'den hemen önceki d, a'ya 4 değil 2 uzaklıktadır.

**Maliyeti** yine el sıkışma lemmasından çıkar. Ulaşılan her düğüm kuyruğa bir kez girer ve bir kez çıkar; çıktığında komşularına bakılır, bu da deg(u) adımdır. Toplam en çok Σ deg(u) = 2|E| olur. Buna dizileri baştan doldurmanın Θ(|V|) işi eklenir. Toplam: **O(|V| + |E|)**, yani graf boyutunda doğrusal. Burada O yazıyoruz, çünkü tek kaynaktan başlayan arama grafın küçük bir parçasında kalıp kenarların çoğuna hiç bakmayabilir.

BFS'in en kısa yol vermesi, kenarların **ağırlıksız** olmasına, yani hepsinin aynı maliyette sayılmasına bağlıdır. Her kenar bir birim sayıldığı için "en az kenar" ile "en kısa" aynı şeydir. s ile a arasında 10 dakikalık doğrudan bir yol, bir de b üzerinden 1 + 1 dakikalık bir yol olsun. BFS az kenarlı olanı, 10 dakikalık yolu seçer; kuyruk kenar sayar, dakikadan haberi yoktur. Ağırlıklar eşit değilse kuyruk yetmez, o durum ağırlıklı en kısa yollar makalesinin konusudur.

## Derinlik öncelikli arama: yığınla derine

İkinci yürüme biçimi bir yolu tıkanana kadar sürdürür, tıkanınca geri çekilir ve henüz denemediği ilk sapağa girer. Bu, **derinlik öncelikli aramadır (depth-first search, DFS)**. Özyinelemeyle çok kısa yazılır:

```text
DFS(u):
  görüldü[u] = evet
  u'nun her v komşusu için:
    görüldü[v] = hayır ise:
      ebeveyn[v] = u
      DFS(v)
  u'yu bitiş listesine yaz
```

Son satır düğümün "bittiği" andır: u'dan girilebilecek bütün sapaklar denenmiştir.

Özyineleme yerine kendi yığınını da tutabilirsin, ama yığına yalnız düğümü koyman yetmez. Çağrı yığını, yarıda kalan her düğümün hangi komşusunda kaldığını da saklar. Kendi yığınına (düğüm, sıradaki komşu) çiftini koyarsan özyinelemenin aynısını elde edersin.

BFS'teki kuyruğu yığınla değiştirip düğümü yine görür görmez işaretlemek ise başka bir dolaşma verir. Şekil 1'in grafında a açılınca b ile c birlikte işaretlenir; sonra c, e ve f açılır, f'ye 3 adımda varılır. Asıl DFS aynı listelerle f'ye 5 adımda varır, çünkü b'nin içindeyken c'yi hâlâ görülmemiş bulur ve oradan iner. Kaybolan yalnız derinlik değildir: bu sahte sürümde "u'dan gidilen her şey bitti" denebilecek bir an da yoktur.

**Maliyeti** BFS'inkiyle aynı hesaptan çıkar: her düğüm en fazla bir kez açılır ve açıldığında komşularına bakılır. İşaretleri |V| hücreli bir dizide tutarsan ikisi de O(|V| + |E|) sürer. Yalnız gördüklerini bir hash kümesinde tutarsan |V|'lik hazırlık düşer ve iş, kaynaktan ulaştığın parçayla sınırlı kalır; bu da ikisi için geçerlidir. DFS, BFS'ten ucuz değildir.

Ayrıldıkları yer ağaçtır: DFS ağacı **en kısa yolları garanti etmez**. Şekil 2 aynı graf üzerinde iki ağacı yan yana koyuyor. Komşuluk listeleri şu sırada duruyor: a → b, c; b → a, c, d; c → a, b, e; d → b, e, f; e → c, d, f; f → d, e.

![Aynı altı düğümlü grafın iki dolaşma ağacı. Kesikli çizgiler ağaca girmeyen kenarlardır. Solda genişlik öncelikli aramanın ağacı katmanlar hâlinde: L₀'da a, L₁'de b ve c, L₂'de d ve e, L₃'te f; ağaç kenarları a-b, a-c, b-d, c-e, d-f. Kesikli b-c ve d-e aynı katmanda, e-f komşu iki katman arasında. Altında kuyruk kullanıldığı ve derinliğin 3 olduğu yazıyor. Sağda derinlik öncelikli aramanın ağacı tek bir zincir: a, b, c, e, d, f, derinlikler 0'dan 5'e. Kesikli a-c, b-d ve e-f, düğümleri iki ya da üç seviye yukarıdaki atalarına bağlıyor. Altında derinliğin 5 olduğu yazıyor. En altta f'nin gerçek uzaklığının 3, DFS ağacındaki seviyesinin 5 olduğu ve DFS'in en kısa yolu garanti etmediği belirtiliyor.](assets/bfs-dfs-agaclari.svg "Şekil 2 — Aynı graf, iki dolaşma: BFS ağacı ve DFS ağacı")

BFS a'dan başlayınca katmanlar L₀ = {a}, L₁ = {b, c}, L₂ = {d, e}, L₃ = {f} çıkar; uzaklıklar sırasıyla 0, 1, 1, 2, 2, 3'tür. DFS aynı listelerle a → b → c → e → d → f zincirini kurar ve ağaç tek bir yola dönüşür. Nedenini d'de gör. d, a'dan b üzerinden iki adımdır. Ama DFS, b'nin listesinde d'den önce duran c'ye sapar, oradan e'ye iner ve d'ye e'den varır; d'nin derinliği 4, f'ninki 5 olur. Kesikli b–d çizgisi, DFS'in kullanmadan geçtiği kestirmedir. BFS ağacındaki derinlik uzaklıktır, DFS ağacındaki derinlik ise yalnız izlediğin yolun boyudur. Bazı düğümlerde ikisi tutabilir, ama buna güvenemezsin.

DFS'in ürettiği ağaç komşuluk listelerinin sırasına da bağlıdır; b'nin listesinde d, c'den önce dursaydı ağaç değişirdi. BFS'in ürettiği **uzaklıklar** sıradan bağımsızdır; yalnızca ebeveyn seçimi değişebilir, çünkü aynı uzaklıkta birden çok ebeveyn adayı olabilir. Bu grafta f'nin ebeveyni d de olabilir, e de.

Hangisini seçeceğini soru söyler. Uzaklık ya da en az adım soruluyorsa BFS. Cevap, bir düğümden gidilen her şeyin bitmiş olmasına dayanıyorsa DFS; birazdan işleri sıraya dizerken bunu kullanacağız. Yalnız "oraya gidilebiliyor mu?" ya da "graf kaç parça?" diye soruluyorsa ikisi de olur.

Bellekte de farklı yerlerde zorlanırlar. BFS'in kuyruğu iki komşu katmanın açılmamış düğümlerini tutar, geniş grafta büyür. DFS indiği derinlik kadar yarım kalmış çağrı tutar, uzun zincirde büyür. Python'da varsayılan özyineleme sınırı 1.000 olduğu için (3.14'te denedim) 900 düğümlü bir zincir geziliyor, 1.000 düğümlüsü `RecursionError` veriyor. Böyle graflarda kendi yığınını tutarsın.

## Bağlı bileşenler: eski teoremin algoritmik karşılığı

u'dan v'ye giden bir yol varsa v, u'dan **erişilebilirdir (reachable)**; özelliğin adı erişilebilirliktir (reachability). BFS de DFS de kaynaktan erişilebilen düğümleri bulur. Bütün grafı görmek istiyorsan basit bir sarmalayıcı yeter: ziyaret edilmemiş bir düğüm kaldığı sürece, ondan yeni bir arama başlat. Buna **tam dolaşma** diyelim. İşaret dizisini bir kez kurarsın ve bütün aramalar onu paylaşır; böylece her düğüm bir kez açılır ve maliyet Θ(|V| + |E|) olur. Diziyi her aramada baştan sıfırlarsan bu hesap çöker: birbirine bağlı olmayan 100.000 düğümde 100.000 × 100.000, yani on milyar hücre yazarsın.

Yönsüz grafta her arama tam bir **bağlı bileşen (connected component)** bulur. Arama bileşenin dışına çıkamaz, çünkü yalnız kenar boyunca yürür. İçeride de kimseyi atlayamaz. Bileşendeki bir x görülmemiş kalsaydı, başlangıçtan x'e giden yoldaki ilk görülmemiş düğüme bakardık. Ondan hemen önceki düğüm görülmüştür; görülen her düğümün bütün komşularına bakıldığı için o da görülmüş olurdu, bu bir çelişkidir.

Eski teoremin payı başkadır. Graflar makalesinde bağlılığın bir **denklik bağıntısı** olduğunu, kümeler makalesinde her denklik bağıntısının kümeyi örtüşmeyen parçalara ayırdığını ispatlamıştık. Parçalar örtüşmediği için hangi düğümden başladığın sonucu değiştirmez ve her düğüm tek bir numara alır. Teorem parçaların var olduğunu söyler; aramanın bir parçayı eksiksiz gezdiğini ise üstteki ispat gösterir.

Ön işleme Θ(|V| + |E|) sürer; sonrasında "u ile v aynı bileşende mi?" sorusu iki bileşen numarasını karşılaştırmaktır, yani sabit zamanlıdır.

Yönlü graflarda erişilebilirlik tek taraflı olabilir: u'dan v'ye gidebilmen, v'den u'ya dönebileceğin anlamına gelmez. Orada **güçlü bağlı bileşenler (strongly connected components)** aranır: u'dan v'ye ve v'den u'ya yol varsa ikisi aynı bileşendedir. Karşılıklı erişilebilirlik yine bir denklik bağıntısıdır, ama tek bir tam dolaşma bu parçaları ayırmaya yetmez. Yalnız x → y oku varken x'ten başlayan arama ikisini birden toplar, oysa y'den x'e dönüş yoktur. Onları bulan algoritma bu makalenin dışında kalıyor.

## Topolojik sıralama: kısmi sıranın algoritması

Kümeler makalesinde **kısmi sırayı (partial order)** tanımlamış ve bağımlılık grafını örnek vermiştik: bazı işler diğerlerinden önce yapılmak zorundadır, ama her iş ikilisi karşılaştırılabilir olmak zorunda değildir. Böyle bir bağımlılık kümesini gerçekten yapılabilir bir **sıraya** nasıl dizeriz?

**Yönlü döngü (directed cycle)**, okları izleyerek başladığın düğüme döndüğün, en az bir ok içeren bir yürüyüştür. Yönsüz graftaki en az üç düğüm koşulu burada yoktur: birbirini bekleyen iki iş, a → b → a, döngüdür. **Yönlü döngüsüz graf (directed acyclic graph, DAG)**, hiçbir yönlü döngüsü olmayan yönlü graftır. Bir grafın **topolojik sıralaması (topological order)**, düğümlerin öyle bir sıralanışıdır ki her (u, v) kenarı için u, v'den önce gelir.

İlk soru varlıktır: hangi graflar topolojik olarak sıralanabilir? Cevap tam olarak DAG'lardır. Bir yönü kolay: sıralama varsa döngü olamaz, çünkü döngüdeki her düğüm kendinden önce gelmek zorunda kalırdı. Diğer yönü, her DAG için bir sıra üreten algoritma ispatlar.

Şu bağımlılık grafını alalım; ok, önce yapılacak işten onu bekleyene gider: a → c, a → d, b → d, c → e, d → e, d → f, e → g, f → g. Düğümleri a'dan g'ye alfabetik sırayla deneyerek tam DFS çalıştır. İlk akla gelen, işleri uğradığın sırayla yazmaktır: a, c, e, g, d, f, b. Olmaz, çünkü e, beklediği d'den önce duruyor. DFS e'ye c üzerinden vardığında d'nin de onu beklettiğini henüz görmemiştir.

Döngüsüz grafta bir düğüm *bittiğinde* ise ondan gidilebilen her şey bitmiştir. Öyleyse biten iş, onu bekleyenlerin hepsinin önüne yazılabilir. Düğümlerin **bitiş sırasını (finishing order)** kaydet ve tersten oku: **bitiş sırasının tersi, DAG'da bir topolojik sıralamadır.**

İspat, her (u, v) kenarı için v'nin u'dan önce bittiğini göstermekten ibarettir ve iki duruma ayrılır. **Durum 1: u, v'den önce ziyaret edildi.** u'nun çağrısı bütün komşularına baktığı için, o çağrı kapanmadan v de ziyaret edilir. v'nin çağrısı u'nunkinin içinde açılmıştır; içteki çağrı dıştakinden önce kapanır, dolayısıyla v önce biter. **Durum 2: v, u'dan önce ziyaret edildi.** v'den u'ya bir yol olsaydı (u, v) oku onu kapatıp döngü yapardı. Graf döngüsüz olduğuna göre böyle bir yol yoktur; v'nin ziyareti u'yu hiç görmeden biter. Her iki durumda da ters bitiş sırasında u önde olur.

Örnekte bitiş sırası g, e, c, f, d, a, b çıkar. Tersi: **b, a, d, f, c, e, g.** Sekiz okun hepsini tek tek denetle; hepsinde kaynak, hedeften önce geliyor. b'nin en son ziyaret edilmesine rağmen sırada başa geçmesi, "en son biten en başa gelir" kuralının sonucudur. Maliyet tam dolaşmanınkidir: Θ(|V| + |E|).

Elle yaparken başka bir yol daha kolaydır. Her düğüme kaç ok girdiğini say; buna **giriş derecesi (indegree)** denir. Sıfır olanları kuyruğa koy. Baştakini sıraya yaz, ondan çıkan okları sil, giriş derecesi yeni sıfırlananları kuyruğa ekle. Örnekte dereceler a 0, b 0, c 1, d 2, e 2, f 1, g 2'dir. a yazılınca c sıfırlanır, b yazılınca d; sıra a, b, c, d, e, f, g çıkar. Önünde bekleyen iş kalmayan yazıldığı için hiçbir ok geriye gidemez. Her düğüme ve her oka bir kez dokunulur, maliyet yine Θ(|V| + |E|)'dir.

Kuyruk boşaldığında elinde yazılmamış düğüm kaldıysa graf döngülüdür. Kalan her düğümün giriş derecesi sıfırdan büyüktür, yani ona yine kalanlardan bir ok girer. O oku geriye izle, vardığın düğümde aynısını yap; düğüm sayısı sonlu olduğu için sonunda daha önce geçtiğin birine dönersin ve bu bir döngüdür. Demek ki döngüsüz grafta kuyruk erken boşalamaz, bütün düğümler yazılır.

DFS de **döngü tespiti (cycle detection)** verir. Az önce gösterdik: döngüsüz grafta ters bitiş sırası hiçbir oku bozmaz. Öyleyse geriye giden tek bir ok bile döngünün kanıtıdır. Döngü varsa geçerli bir sıra zaten yoktur, bu yüzden denetim mutlaka bir okta takılır. Her düğümün sıradaki yerini bir dizide tutarsan ok başına iş sabittir ve denetim Θ(|E|) sürer. Yukarıdaki grafa g → a okunu eklersek ters bitiş sırası aynı kalır ama o ok kuralı ihlal eder ve döngü yakalanır.

Döngünün hangi düğümlerden geçtiğini de istiyorsan DFS sırasında bak: bir ok, çağrısı henüz bitmemiş bir düğüme gidiyorsa döngü oradadır. g → a okuna gelindiğinde açık çağrılar a, c, e, g'dir; döngü de budur. Yalnız "görülmüş düğüme geldim" demek yetmez. Örnekte d → e okuna gelindiğinde e görülmüş ve bitmiştir, ortada döngü yoktur.

Birden çok geçerli sıra olabilir. Yukarıda iki yöntem iki ayrı sıra verdi; a ile b arasında hiçbir bağımlılık olmadığı için ikisinin sırası serbesttir. Sıra ancak ardışık her iki iş arasında bir ok varsa tektir, a → b → c zincirindeki gibi. Kısmi sıra tam sıra değildir; algoritmanın yaptığı şey, kısmi sırayı bozmadan onu bir tam sıraya **genişletmektir**. Graf yalnız doğrudan bağımlılıkları yazar, ama her ok ileri gittiği için oklardan kurulan her yol da ileri gider; e'nin a'yı dolaylı beklemesi de böyle korunur.

## Mülakatta nasıl görünür

Graf sorusu "graf" demeden gelebilir. "Şu bağımlılıkları hangi sırayla çalıştırırsın?", "İki kişi arasındaki en kısa tanışıklık zinciri kaç adım?", "Bu yapılandırmada döngüsel bağımlılık var mı?" Üçü de graf sorusudur ve ilk iş problemi grafa çevirmektir: düğümler ne, kenarlar ne, graf yönlü mü, ağırlıklı mı?

Ardından üç karar gelir: temsil, algoritma ve maliyet, her biri nedeniyle. Tanışıklık sorusunun yazılı cevabı şöyle kurulabilir: "Kişiler düğüm, tanışıklıklar yönsüz ve ağırlıksız kenar olsun. Kişi başına tanıdık sayısı ağın boyuna göre küçük olduğu için komşuluk listesi kullanırım. En az adım sorulduğu ve bütün kenarlar eşit sayıldığı için BFS çalıştırırım; ikinci kişinin etiketi cevaptır, etiket ∞ kaldıysa aralarında zincir yoktur. Her düğüm bir kez açılır, listelerin toplamı 2|E| olduğu için süre O(|V| + |E|)'dir." İspat istenirse BFS için katman tümevarımının iki yönünü, ters bitiş sırası için iki durumu yazarsın.

Kâğıdı bırakmadan şu dört yere bak:

- DFS'in bulduğu yola en kısa yol dedin mi?
- Ziyaret işaretini koydun mu? Yönsüz grafta yokluğu sonsuz döngüdür. Döngüsüz yönlü grafta program biter, ama ortak alt işleri her yol için yeniden gezer; uç uca 18 eşkenar dörtgenden kurulan 55 düğümlü bir grafta bir milyonu aşkın ziyaret yapar (kendi hesabım).
- Listeyle gezerken maliyette iki sayıyı da yazdın mı? |V| + |E|.
- Temsili söyledin mi? Aynı algoritma matriste Θ(|V|²) sürer; orada tek sayı yeter, çünkü her satır baştan sona okunur.

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 9 (Breadth-First Search), Lecture 10 (Depth-First Search) ve aynı numaralı alıştırma notları. Komşuluk listelerinin yeri ve doğrusal zamanın anlamı; komşuları hash tablosunda tutmak; yönlü grafta yalnız çıkan okların saklanması; BFS'in katman üzerinde tümevarımla doğruluğu; DFS'in maliyeti; tam dolaşma ve bağlı bileşenler; ters bitiş sırasının iki durumlu ispatı ve döngü tespiti. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- Erickson, J. *Algorithms*, 5. bölüm (Basic Graph Algorithms). Temsillerin işlem maliyetlerini karşılaştıran tablo; yönsüz kenarı silmenin iki listeye birden dokunması; dolaşma ağacının komşuların sırasına bağlı olması. 2019. [Bağlantı](https://jeffe.cs.illinois.edu/teaching/algorithms/book/05-graphs.pdf)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, [4.1 Undirected Graphs](https://algs4.cs.princeton.edu/41graph/) ve [4.2 Directed Graphs](https://algs4.cs.princeton.edu/42digraph/). Büyük ağların seyrek olma eğilimi; kuyruğu yığınla değiştirip görünce işaretlemenin DFS olmaması; sabit zamanlı bağlılık sorgusu; topolojik sıralamanın ancak DAG'da var olması, ters bitiş sırası (reverse postorder), kuyrukla topolojik sıralama ve sıranın ne zaman tek olduğu. Addison-Wesley.
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 20. bölüm (Elementary Graph Algorithms). Yayınevinin seçilmiş çözümlerinde Alıştırma 20.3-12, her DFS ağacının tam bir bağlı bileşen olduğunu iki yönüyle ispatlar. MIT Press, 2022. [Bağlantı](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/selected-solutions.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *MS Program*: yazılı bilimsel sınavın biçimi ve konuları; "Data Structures and Algorithms" başlığı CMPE250 izlencesine bağlanır. Taslak durumundaki 2026/2027-1 izlencesinde 11. haftanın konusu "Çizge Gösterimi, Topolojik Sıralama"dır. 23 Aralık 2026'da bakıldı. [Sınav sayfası](https://cmpe.bogazici.edu.tr/graduate/ms-program/), [izlence](https://registration.bogazici.edu.tr/ais/course/1336)
