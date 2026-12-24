---
article_id: article_83b44d0c-556d-42ed-8dd4-3bafbefa52a3
title: "Heap ve Öncelik Kuyruğu"
slug: heap-ve-oncelik-kuyrugu
category: data-structures
level: advanced
reading_order: 13
summary: "Durmadan en küçüğü isteyen bir iş için öğeleri ne kadar sıralı tutmak gerekir? Öncelik kuyruğu arayüzünü ve onu işaretçisiz bir dizide taşıyan heap'i kuruyor, ispatını, onarımını, kurma maliyetini ve yapamadıklarını tek bir örnek üzerinde izliyoruz."
tags:
  - heap
  - oncelik-kuyrugu
  - heapsort
  - build-heap
  - tam-ikili-agac
content_hash: sha256:a3c35bcb1abaae779c3b14577e082cd5df7fe452fa5f76a56a3dc895f89543d8
classification_version: 1
classification_batch: 4
revised_at: "2026-12-24"
revision_note: "Arama ağacında zorlanan, ağacın şekli değildir: şekil seçilince anahtarların yeridir. İki kurma yolu arasındaki on sekiz kat fark da her girdide değil, yalnız en kötü girdide çıkar."
---
## Tam sıralamaya ihtiyacın olmadığı zaman

Bir işletim sistemi, bekleyen süreçler arasından sırası en önde olanı seçer ve çalıştırır. Bu arada yeni süreçler gelir, sistem aynı soruyu yeniden sorar: **"şu anda en küçüğü ver; onu çıkar; sonra tekrar en küçüğü ver."**

Bu soruyu cevaplamak için öğelerin tamamının sırasını bilmen gerekmez. En küçüğün nerede olduğunu bilmen ve o çıkınca yerine kimin geçeceğini ucuza bulman yeter. Hepsi birden istenmiyorsa tam sıralamayı korumak **gereğinden fazla iştir**: kimsenin henüz sormadığı öğelerin kendi aralarındaki sırası için de bedel ödersin.

Yapının adında bir karışıklık var. Türkçede *yığın* hem *stack* hem *heap* için kullanılır; bölümün CMPE250 izlencesi de bu yazının konusuna "yığın (heap)" diyor. Bu seride *yığın* yalnız **stack**'tir, buradaki ağaç yapısının adı **heap** olarak kalır. *Stack* son gireni ilk çıkarır, *heap* en öncelikliyi çıkarır. Çalışan bir programın bellek aldığı bölgeye de heap denir; onunla bu yapının yalnız adı aynıdır.

## Arayüz: öncelik kuyruğu

Önce ne istediğimizi (**arayüz, interface**), sonra onu bellekte nasıl tutacağımızı (**temsil, representation**) belirleyelim. İstediğimiz arayüzün adı **öncelik kuyruğudur (priority queue)** ve bize dört işlem yeter:

| İşlem | Anlamı |
|---|---|
| `kur(X)` | verilen koleksiyondan yapıyı oluştur |
| `ekle(x)` | yeni öğeyi yapıya koy |
| `en_küçük()` | en küçük anahtarlı öğeyi döndür (çıkarmadan) |
| `en_küçüğü_al()` | en küçük anahtarlı öğeyi çıkar ve döndür |

Bir işlemi bilerek dışarıda bırakıyorum: içerideki bir öğenin anahtarını küçültmek (`azalt_anahtar`, *decrease-key*). Onun zor yanı, öğenin o anda nerede durduğunu bilmektir ve bu arayüz bunu söylemez.

Dikkat edilecek iki nokta var. Birincisi, bu bir **kuyruk değildir**: sıradaki öğe geliş sırasına göre değil, anahtarına göre seçilir. İsimdeki "kuyruk" yalnızca "sırada bekleyenler" çağrışımından gelir. İkincisi, yapı genellikle ya en küçük ya en büyük için kurulur, ikisi için birden değil. Biz en küçük üzerinden gideceğiz. En büyük için bütün karşılaştırmaların yönünü çevirirsin; ispat, indisler ve maliyetler aynı kalır.

Nerede karşına çıkar? Sınırlı bant genişliğine sahip bir yönlendiricinin hangi paketi önce göndereceğine karar vermesinde, işletim sistemi çekirdeğinin süreç zamanlamasında, kesikli olay benzetiminde ("sıradaki olay ne zaman?") ve en kısa yol gibi graf algoritmalarında. Dördü de aynı deseni paylaşır: öğe akışı sürüyor, her an bir "en önemli" isteniyor, ama kimse tam sıralı liste istemiyor.

## Elimizdeki yapılarla ne kadar iyi yapabiliriz?

Yeni bir yapı kurmadan önce eldekilerin bu işi kaça yaptığına bakalım.

**Sırasız dinamik dizi.** Eklemek sona koymaktır: amortize sabit. En küçüğü almak bütün diziyi taramaktır: doğrusal. Ekleme ucuz, alma pahalı.

**Sıralı dizi.** Eklemek doğru yere sokmaktır: doğrusal. Diziyi büyükten küçüğe tutarsan en küçük sondadır ve sondan almak sabittir. (Küçükten büyüğe tutsaydın baştan almak ötekilerin hepsini kaydırırdı.) Bu sefer tam tersi: alma ucuz, ekleme pahalı.

**Dengeli arama ağacı.** Her ikisi de logaritmik. İyi görünüyor ama iki itirazı var: yapı, ihtiyacımızdan çok daha fazlasını sunuyor (arama, ardıl, sıralı dolaşma) ve bu fazlalığın bedelini düğüm başına işaretçilerle ödüyoruz.

Bir öncelik kuyruğu, her seferinde en küçüğü çekerek **sıralama algoritmasına dönüşür**: önce hepsini ekle, sonra hepsini sırayla al. Bu kalıba **öncelik kuyruğu sıralaması** denir. Sırasız diziyle yaparsan her turda kalanların en küçüğünü arayıp yerine koyarsın; bunun adı **seçmeli sıralamadır (selection sort)**. Sıralı diziyle yaparsan her yeni öğeyi sıralı kısımdaki yerine sokarsın; bunun adı **eklemeli sıralamadır (insertion sort)**. Seçmeli sıralama her turda kalanların hepsine bakar: n, n − 1, …, 1. Eklemeli sıralama en kötü durumda her yeni öğe için o ana kadar sıralananların hepsini kaydırır: 1, 2, …, n − 1. İki toplam da yaklaşık n²/2 eder; ikisi de en kötü durumda kareseldir.

Aynı gözlem ne umabileceğimizi de sınırlar. İki işlem birden sabit süreli olsaydı n öğeyi doğrusal sürede sıralardık. Oysa yalnız karşılaştırma yapan hiçbir sıralama en kötü durumda n log n mertebesinin altına inemez; bunu burada ispatlamadan kullanıyorum. Demek ki ekleme ile almadan en az biri logaritmik ya da daha pahalı olmak zorundadır. Biz ikisini de logaritmik tutan, ama arama ağacından daha basit olan ve daha az bellek isteyen bir temsil arıyoruz. Tablonun son satırı o temsil:

| Temsil | Kur | Ekle | En küçüğü al |
|---|---|---|---|
| Sırasız dinamik dizi | n | 1 (amortize) | n |
| Büyükten küçüğe sıralı dizi | n log n | n | 1 |
| Dengeli arama ağacı | n log n | log n | log n |
| Heap | n | log n (amortize) | log n |

## Değişmezi zayıflatmak: heap özelliği

Sıralı bir dizi, hangi iki öğeyi seçersen seç, hangisinin önce geldiğini söyler. Heap bu tam sıradan vazgeçer. **Min-heap özelliği (min-heap property)** yalnızca ebeveyn ile çocuk arasında konuşur:

> Her düğüm için: düğümün anahtarı, varsa çocuklarının anahtarlarından küçük ya da eşittir.

Sol ile sağ çocuk arasında **hiçbir şey söylenmez**. Kardeşler arasında sıra yoktur, alt ağaçlar arasında sıra yoktur.

Bu kuralı arama ağacı kuralının gevşek bir hâli sanma; ikisi ayrı kurallardır. Kökü 2, sol çocuğu 1, sağ çocuğu 3 olan ağaç arama ağacıdır ama heap değildir. Kökü 1, çocukları 2 ve 3 olan ağaç heap'tir ama arama ağacı değildir.

Bu kadar az sözden şu çıkar:

**İddia.** Bir min-heap'te her düğümün anahtarı, kendi alt ağacındaki bütün düğümlerin anahtarlarından küçük ya da eşittir.

**İspat (tümevarım).** Tümevarımı, alt ağaçtaki düğümün ata düğümden kaç seviye aşağıda olduğuna, yani d = derinlik(j) − derinlik(i) farkına uygulayalım. **Taban:** d = 0 ise j düğümü i'nin kendisidir ve anahtar kendisine eşittir. **Adım:** d > 0 olsun. j'nin ebeveyni de i'nin alt ağacındadır ve i'ye uzaklığı d − 1'dir; tümevarım hipotezine göre anahtar(i) ≤ anahtar(ebeveyn(j)). Öte yandan heap özelliği doğrudan ebeveyn(j) düğümünde uygulanınca anahtar(ebeveyn(j)) ≤ anahtar(j) verir. İki eşitsizliği birleştirince anahtar(i) ≤ anahtar(j) çıkar. ∎

Sonucun özel hâli tam aradığımız şeydir: **köke uygulandığında, en küçük anahtar köktedir.** Yani `en_küçük()` sabit zamanlıdır; tek bir hücreye bakarsın.

Yerel bir kural (ebeveyn ≤ çocuk) küresel bir sonuç (kök ≤ hepsi) üretti ve köprüyü, derinlik farkı üzerinde yürüyen sıradan bir tümevarım kurdu. "Kök neden en küçüktür?" sorusuna "çünkü öyle tanımlı" demek yetmez: tanım kökten hiç söz etmez, yalnız ebeveyn ile çocuğu bağlar.

## Tam ikili ağaç ve dizinin geri dönüşü

Gevşek kuralın ikinci kazancı bellektedir: heap **hiç işaretçi kullanmaz.**

Bunu, ağaca en derli toplu şekli vererek yapar: **tam ikili ağaç (complete binary tree)**. Son seviye dışındaki bütün seviyeler doludur, son seviye ise soldan sağa doğru boşluksuz doldurulmuştur. Arama ağacına da bu şekli verebilirsin, ama şekil seçilince her anahtarın yeri belli olur. 1'den 7'ye kadar sayılar bu şekle arama ağacı olarak tek biçimde yerleşir: kökte 4, altında 2 ve 6, en altta 1, 3, 5, 7. 8'i eklediğinde kök 5 olmak zorundadır ve yedi sayının yedisi de yer değiştirir. Heap kuralı aynı şekle aynı yedi sayının 80 ayrı yerleşimini kabul eder (kendi sayımım). Kural yalnız ebeveyn ile çocuğu bağladığı için yeni öğeyi sıradaki boş yere koyup oradan köke giden tek yolu düzeltmek yeter.

Tam ikili ağaçlar ile diziler arasında birebir eşleme vardır: ağacı okuma sırasında, yani kökten yapraklara ve her seviyede soldan sağa gezip düğümleri sırayla dizi hücrelerine yazarsın. Kök 0. hücrededir ve komşuları **hesaplanır**, saklanmaz:

- `sol(i) = 2i + 1`
- `sağ(i) = 2i + 2`
- `ebeveyn(i) = ⌊(i − 1) / 2⌋`

Sol çocuk neden 2i + 1'de? i numaralı düğümden önce i düğüm yazılmıştır ve onların 2i çocuğu, i'nin çocuklarından önce gelir. Bir de kimsenin çocuğu olmayan kök var. Sol çocuğun önünde 2i + 1 düğüm durur; 0'dan saydığın için indisi de budur. Hesaplanan indis n'ye ulaşıyor ya da onu aşıyorsa o çocuk yoktur. ⌊x⌋, x'i aşmayan en büyük tam sayıdır; aşağı yuvarlamak iki kardeşi aynı ebeveyne götürür: 5 için ⌊4/2⌋ = 2, 6 için ⌊5/2⌋ = 2.

CMPE250 izlencesindeki kitabın yazarı Weiss kökü 1. hücreye koyar. O düzende çocuklar 2i ve 2i + 1'de, ebeveyn ⌊i/2⌋'dedir. Bir soruda önce kökün hangi hücrede durduğuna bak.

Kazanç bellektedir: arama ağacının düğümü en az iki çocuk işaretçisi taşır, heap'inki hiç taşımaz. Bellekte bitişik durmak ise burada erişimi pek hızlandırmaz. Kökten aşağı inerken indis her adımda ikiye katlanır (0, 1, 3, 7, 15, …); büyük bir heap'te adımların çoğu birbirinden uzak hücrelere düşer.

Şekil 1 aynı heap'i iki gösterimde yan yana koyuyor.

![Üstte yedi hücreli bir dizi: hücrelerde sırayla 1, 3, 2, 7, 4, 9, 5 değerleri ve altlarında 0'dan 6'ya indisler. Üst sağda çerçeveli bir kutuda indis aritmetiği: sol çocuk 2i artı 1, sağ çocuk 2i artı 2, ebeveyn i eksi 1 bölü 2'nin alt tam sayısı. Altta aynı verinin tam ikili ağaç hâli: kök 1, çocukları 3 ve 2, 3'ün çocukları 7 ve 4, 2'nin çocukları 9 ve 5; her düğümün yanında dizideki indisi yazılı. Sağ altta notlar: heap özelliği ebeveyn küçük eşit çocuktur, kardeşler arasında sıra yoktur, dizinin kendisi sıralı değildir, yükseklik log iki n'nin alt tam sayısıdır](assets/heap-dizi-temsili.svg "Şekil 1 — Aynı heap, iki gösterim: dizi hücreleri ve tam ikili ağaç")

Şekildeki dizinin **sıralı olmadığına** dikkat et: 1, 3, 2, 7, 4, 9, 5. Artan sıralı her dizi bir min-heap'tir, çünkü ebeveynin indisi hep çocuğununkinden küçüktür; tersi doğru değildir. Ağacı arama ağacındaki gibi sol, kök, sağ sırasıyla dolaşmak da artan bir liste vermez: sol çocuğu, ondan büyük olmayan kökten önce okursun. Bu heap'te sonuç 7, 3, 4, 1, 9, 2, 5 olur.

Yüksekliği de şekilden okuruz. Yükseklik h ise son seviyenin üstü doludur ve orada 2^h − 1 düğüm vardır; son seviye en az bir, en çok 2^h düğüm ekler. Demek ki n, 2^h ile 2^(h+1) − 1 arasındadır ve h tam olarak ⌊log₂ n⌋'dir. Bir milyon öğe için bu 19, bir milyar için 29 eder. Heap **her zaman** dengelidir ve bunun için hiçbir dengeleme işi yapılmaz; denge, temsilin yan ürünüdür. Dengeli arama ağacında dönüşlerle satın aldığımız garantiyi burada tanım gereği alıyoruz.

Ağacın alçak olması aramayı hızlandırmaz. Aradığın anahtar düğümdekinden büyükse iki alt ağaçta da olabilir, çünkü kural sol ile sağ arasında bir şey söylemez. Şekil 1'de 6'yı ararsan yedi düğümün yedisine bakarsın. Aynı yedi sayının tam ikili arama ağacında üç düğüm yeter: 4, 7, 5. Heap'te verilen bir anahtarı aramak bu yüzden en kötü durumda doğrusaldır. Bir anahtarın ardılını bulmak, bütün anahtarları sırayla gezmek ve iki değer arasındaki bütün anahtarları listelemek (aralık sorgusu, *range query*) de aynı nedenle ucuzlamaz; bunlar isteniyorsa dengeli arama ağacı gerekir.

En büyüğü istemek de pahalıdır. Min-heap'te en büyük anahtar bir yaprakta bulunur, ama yaprakların kendi arasında sırası yoktur ve düğümlerin yarısı yapraktır; bir milyon öğede 500.000 hücreye bakarsın. En küçük ile en büyük sürekli birlikte isteniyorsa dengeli arama ağacı ikisini de logaritmik sürede verir.

## İki onarım yordamı

Değişmez bozulduğunda onarmanın iki yönü vardır ve ikisi de tek bir yol boyunca yürür.

**Yukarı sızdırma (sift-up / swim).** Bir düğümün anahtarı ebeveynininkinden küçükse ikisinin yerini değiştir ve aynı denetimi ebeveynin yerinde tekrarla; ebeveyn küçük ya da eşit çıkana kadar veya köke varana kadar sürer. Kardeşe bakman gerekmez: eski ebeveyn kardeşten büyük değildi, yukarı çıkan anahtar ise eski ebeveynden de küçüktür. Aşağı inen eski ebeveyn de yeni altındakilerin zaten atasıydı, onlardan büyük olamaz. Kural bozuksa artık yalnız yukarı çıkan ile onun yeni ebeveyni arasında bozuktur. Yürünen yol kökten o düğüme giden yoldur, dolayısıyla en fazla yükseklik kadar adım atılır.

**Aşağı sızdırma (sift-down / sink).** Bir düğümün anahtarı çocuklarından birinden büyükse, **iki çocuğun küçük olanıyla** yer değiştir ve aynı denetimi o çocuğun yerinde tekrarla. Küçük olanla yer değiştirmek zorunludur: büyük olanla yer değiştirirsen yeni ebeveyn, diğer kardeşten büyük kalır ve değişmez onarılmaz. Yine en fazla yükseklik kadar adım atılır.

İki işlem bu iki yordamla yazılır:

**Ekleme.** Yeni öğeyi dizinin sonuna koy (okuma sırasında sıradaki yaprak orasıdır) ve yukarı sızdır. Sızdırma logaritmiktir. Dinamik dizi büyüdüğünde bütün öğeler kopyalandığı için toplam sınır amortizedir; yeri baştan ayrılmış bir dizide her ekleme için geçerlidir.

**En küçüğü alma.** En küçük dizinin başındadır. Onu silip kalanları sola kaydırmak hem doğrusaldır hem ağacı bozar: Şekil 1'den [3, 2, 7, 4, 9, 5] kalır ve 3'ün çocuğu 2 olur. Ucuz olan sondan silmektir. O yüzden kökle son öğenin yerini değiştir, sonuncuyu (artık eski kök) çıkar ve yeni kökü aşağı sızdır. Yine logaritmik.

Python'da, `a` heap'i tutan liste ve `n` heap'in kaç hücre kapladığı olsun:

```python
def yukarı_sızdır(a, i):
    while i > 0 and a[i] < a[(i - 1) // 2]:
        e = (i - 1) // 2
        a[i], a[e] = a[e], a[i]
        i = e

def aşağı_sızdır(a, i, n):
    while 2 * i + 1 < n:                    # sol çocuk var mı?
        k = 2 * i + 1
        if k + 1 < n and a[k + 1] < a[k]:   # sağ çocuk var ve daha küçük mü?
            k = k + 1
        if a[i] <= a[k]:
            return
        a[i], a[k] = a[k], a[i]
        i = k

def ekle(a, x):
    a.append(x)
    yukarı_sızdır(a, len(a) - 1)

def en_küçüğü_al(a):
    a[0], a[-1] = a[-1], a[0]
    sonuç = a.pop()
    aşağı_sızdır(a, 0, len(a))
    return sonuç
```

Sınır denetimlerini atlamak kolaydır. `i > 0` olmazsa Python hata bile vermez: kökün ebeveyni −1 çıkar, bu indis son hücreyi gösterir ve [1, 2] heap'ine 0 eklemek [1, 2, 0] bırakır.

Şimdi elle bir iz sürelim. Şekil 1'deki [1, 3, 2, 7, 4, 9, 5] heap'ine 0 ekleyelim. 0, 7. hücreye yazılır; ebeveyni ⌊6/2⌋ = 3. hücredeki 7'dir, 0 < 7 olduğu için yer değiştirirler. Şimdi 0, 3. hücrededir; ebeveyni ⌊2/2⌋ = 1. hücredeki 3'tür, yer değiştirirler. Şimdi 0, 1. hücrededir; ebeveyni kökteki 1'dir, yer değiştirirler. Sonuç [0, 1, 2, 3, 4, 9, 5, 7]: üç yer değiştirme, ağacın yüksekliği ⌊log₂ 8⌋ = 3.

Baştaki heap'ten bu kez en küçüğü alalım. Kökteki 1 ile son hücredeki 5 yer değiştirir, 1 çıkarılır ve dizi [5, 3, 2, 7, 4, 9] olur. Kökteki 5 aşağı sızar: çocukları 3 ve 2, küçüğü 2'dir ve 2 < 5, yer değiştirme → [2, 3, 5, 7, 4, 9]. Yeni konumunda 5'in tek çocuğu 9'dur (sağ çocuk 6. hücrede olurdu, dizi 5. hücrede bitiyor) ve 9 > 5, durulur. İki karşılaştırma turu, bir yer değiştirme.

Şekil 2 iki yordamı yan yana gösteriyor.

![Solda yukarı sızdırma (ekleme): yedi düğümlü heap'in en soluna yeni yaprak olarak eklenen 0, kesik çizgili okla 7, 3 ve 1'in yerinden geçip köke çıkıyor; yoldaki dört düğüm vurgulu. Altında 0'ın üç adımda köke çıktığı ve sonucun 0, 1, 2, 3, 4, 9, 5, 7 olduğu yazıyor. Sağda aşağı sızdırma (en küçüğü alma): 1 çıkmış, sondaki 5 köke taşınmış; ok 5'ten iki çocuğun küçüğü olan 2'ye iniyor. Orada tek çocuk 9 olduğu için 5 duruyor. Altında küçük çocukla yer değiştirmenin zorunlu olduğu ve sonucun 2, 3, 5, 7, 4, 9 olduğu yazıyor. En altta iki yordamın da tek bir kök–yaprak yolunda yürüdüğü belirtiliyor](assets/heap-sizdirma.svg "Şekil 2 — Yukarı ve aşağı sızdırma: onarım tek bir yol boyunca yürür")

Karşılaştırma sayısını sıkı biçimde de verebiliriz: n öğeli bir heap'te ekleme en fazla 1 + log₂ n karşılaştırma, en küçüğü alma en fazla 2 log₂ n karşılaştırma yapar. Alma işleminin katsayısının iki olmasının nedeni her seviyede iki karşılaştırma yapılmasıdır: önce hangi çocuğun küçük olduğu, sonra o çocuğun ebeveynden küçük olup olmadığı.

Bu iki sayı bir takas da gösterir, çünkü heap'in ikili olması zorunlu değildir. **d-yollu heap'te (d-ary heap)** her düğümün d çocuğu olur. Yükseklik log_d n'ye iner ve yukarı sızdırma kısalır, ama aşağı inerken her adımda d çocuğun en küçüğünü bulmak gerekir. Eklemenin çok, almanın seyrek olduğu bir işte bu kârlı olabilir. B-ağacında çocuk sayısını blok boyutu belirliyordu; burada ekleme ile almanın oranı belirler.

## Heap kurmak: n log n mi, n mi?

Elinde n öğelik bir dizi var ve bunu bir heap hâline getirmek istiyorsun (*build-heap*). İlk akla gelen yol tek tek eklemektir: n kez ekleme, her biri logaritmik, toplam O(n log n).

Daha iyisi var. Diziyi baştan **zaten bir tam ikili ağaç** olarak kabul et: şekil olarak öyle, yalnızca heap özelliği bozuk. Yaprakların inecek yeri yoktur; ⌊n/2⌋ − 1 numaralı hücreden, yani çocuğu olan son düğümden başla ve köke kadar geri giderek her düğümü aşağı sızdır. Bir düğüme sıra geldiğinde iki çocuğunun alt ağaçları zaten birer heap'tir, dolayısıyla tek bir aşağı sızdırma o alt ağacı heap yapmaya yeter.

En kötü girdiyle, [7, 6, 5, 4, 3, 2, 1] ile deneyelim. İzi okumadan önce kâğıtta kendin sürebilirsin; ilk hücre ⌊7/2⌋ − 1 = 2.

- 2\. hücre: 5, küçük çocuğu 1 ile yer değiştirir → [7, 6, 1, 4, 3, 2, 5]
- 1\. hücre: 6, küçük çocuğu 3 ile yer değiştirir → [7, 3, 1, 4, 6, 2, 5]
- 0\. hücre: 7 önce 1, sonra 2 ile yer değiştirir → [1, 3, 2, 4, 6, 7, 5]

Toplam dört yer değiştirme. Aynı yedi sayıyı boş bir heap'e bu sırayla tek tek eklersen on yer değiştirme yapar ve [1, 4, 2, 7, 5, 6, 3] bulursun. İki heap farklıdır ve ikisi de geçerlidir.

Farkın nedeni, iki yolun düğüm başına farklı bir uzunluk ödemesidir. Tek tek eklemede bir öğe en çok köke kadar çıkar, yani **derinliği** kadar yol yürür; düğümlerin çoğu köke uzaktır. Sondan başa kurmada en çok yaprağa kadar iner, yani **yüksekliği** kadar yol yürür; düğümlerin çoğu yaprağa yakındır.

Toplam inişi sayalım. i numaralı düğümün bir adım inebilmesi için 2i + 1 numaralı hücrenin dizide bulunması gerekir; bunu düğümlerin en çok yarısı sağlar. Her yeni adım indisi yine ikiye katladığı için en az iki adım inebilenler n/4'ü, en az üç adım inebilenler n/8'i geçmez. Üç adım inebilen bir düğüm bu üç grubun üçünde de sayılır, yani grupların toplamı tam olarak atılabilecek adımların sayısıdır:

n/2 + n/4 + n/8 + ⋯ < n

1000 öğede bu toplam 500 + 250 + 125 + 62 + 31 + 15 + 7 + 3 + 1 = 994'tür. Aynı ağaçta derinliklerin toplamı 7.987 eder.

Bir milyon öğeyi büyükten küçüğe sıralı verip iki yolu da çalıştırdım. Tek tek ekleme 17.951.445, sondan başa kurma 999.988 yer değiştirdi: on sekiz kat. Bu oran en kötü girdinin oranıdır. Rastgele karılmış bir milyon öğede, üç denemede de fark yaklaşık 1,7 kata indi, çünkü eklenen öğe köke kadar çıkmaz, ortalamada bir iki basamakta durur. Değişmeyen, en kötü durumdaki büyümedir: biri n log n, öteki n.

Bu **amortize bir sonuç değildir.** Amortize sınır bir işlem dizisine söz verir: dinamik dizide tek bir ekleme pahalı olabilir, n eklemenin toplamı olmaz. Burada işlem tektir. Diziyi bir kez kurarsın ve bu tek işlem, hangi girdi gelirse gelsin, n'den az yer değiştirir.

## Heapsort

Heap sıralama işini yok etmez, erteler; yalnız çektiğin kadarını ödersin. Bir milyon öğeden en küçük onunu istiyorsan kurma en çok iki milyon, on alma en çok 10 · 2 · 19 = 380 karşılaştırma tutar. Hepsini çekersen öğeleri sıralamış olursun. Öncelik kuyruğu sıralamasının heap'le yapılan bu hâline **heapsort** denir ve maliyeti O(n log n)'dir. Doğrusal kurma bu sonucu değiştirmez, çünkü ikinci aşama n logaritmik işlem yapar.

Heapsort'u ayıran, en kötü durumda n log n garantisini sabit ek bellekle birlikte vermesidir; yani **yerinde (in-place)** çalışır. Alma işlemi en uçtakini zaten dizinin sonuna taşıyordu. Onu silmek yerine heap'in sınırını bir azaltırsan çıkan öğeler dizinin arkasında birikir. Şekil 1'deki heap'le başlayalım; çubuk, heap'in bittiği yeri gösteriyor:

- 1 alındı: [2, 3, 5, 7, 4, 9 | 1]
- 2 alındı: [3, 4, 5, 7, 9 | 2, 1]
- hepsi alındı: [9, 7, 5, 4, 3, 2, 1]

Min-heap diziyi azalan bitirir, çünkü ilk çıkan en sona yazılır. Artan bitsin istiyorsan sona önce en büyük gelmelidir; bunun için **max-heap** kurarsın, yani her ebeveynin çocuklarından büyük ya da eşit olduğu heap'i. Karşılaştırma sayısı da yer değiştirme sayısı da 2n log₂ n'nin altında kalır.

Bir sıralama, eşit anahtarlı öğeleri geldikleri sırada bırakıyorsa **kararlıdır (stable)**. Heapsort kararlı değildir. Eşit anahtarlı iki öğeyi geliş sırasıyla 2a ve 2b diye yazalım: [2a, 2b] zaten bir heap'tir, kök sona gider ve sonuç [2b, 2a] olur.

## Mülakatta nasıl görünür

Bir heap sorusu senden iki ayrı şey isteyebilir: verilen bir diziyi elle işlemeni ya da anlatılan bir iş için yapıyı seçip savunmanı. İkisinde de sonucun kendisi yetmez.

Elle işliyorsan kökün 0. hücrede mi 1. hücrede mi olduğunu yaz, her yer değiştirmeden sonra diziyi göster ve hangi yolla kurduğunu belirt. Aynı girdiden iki geçerli heap çıkabildiği için yöntemi yazılmamış bir cevap yanlış görünebilir.

Yapı seçiyorsan üç cümle kur. Hangi işlemler isteniyor? Tam sıra neden gerekmiyor? Heap bu işte neyi yapamaz? Örneğin olay benzetiminde yalnız sıradaki olay istenir; olaylar arasında tam sıra tutmak gerekmez, heap yeter. "Şu saatle bu saat arasındaki olayları listele" de istenirse seçim değişir: heap bütün öğelere bakmak zorunda kalabilir, dengeli arama ağacı gerekir.

En kolay düşülen yanlış, "ağacın yüksekliği logaritmik, o hâlde arama da logaritmik" demektir. Logaritmik olan, tek bir yolu yürüyen işlerdir. Ekleme ve en küçüğü alma hangi yolda yürüyeceğini bilir; arama bilmez.

## Kaynakça

- Demaine, E., Ku, J. & Solomon, J. *6.006 Introduction to Algorithms*, Lecture 8: Binary Heaps — öncelik kuyruğu arayüzü ve kullanım örnekleri (yönlendirici, çekirdek zamanlaması, kesikli olay benzetimi, graf algoritmaları); öncelik kuyruğu sıralamasının sırasız diziyle seçmeli, sıralı diziyle eklemeli sıralamaya dönüşmesi; dizinin tam ikili ağaç olarak yorumlanması ve indis aritmetiği; kökün en uçtaki anahtarı taşıdığının derinlik farkı üzerinden tümevarımla ispatı; iki sızdırmanın doğruluğu; derinlikler toplamı ile yükseklikler toplamının karşılaştırılması. MIT OpenCourseWare, Bahar 2020. [Bağlantı](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/40d4851e550507ca14dc778b9b2266cc_MIT6_006S20_lec8.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE250 — Data Structures and Algorithms* — katalog tanımında "Heap Structures" yer alır; izlencenin Türkçe tanımı yapıya "yığın (heap)" der ve ders kitabı olarak Weiss'i verir (erişim: 23 Aralık 2026). [Katalog](https://cmpe.bogazici.edu.tr/courses/cmpe250/) · [İzlence](https://registration.bogazici.edu.tr/ais/course/1336)
- Weiss, M. A. *Data Structures and Algorithm Analysis in Java*, üçüncü baskının kodu, `BinaryHeap.java` — kökün 1. hücrede durduğu düzen: çocuk 2i ve 2i + 1, ebeveyn ⌊i/2⌋. [Bağlantı](https://users.cs.fiu.edu/~weiss/dsaajava3/code/BinaryHeap.java)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 6. bölüm (Heapsort), yayınevinin seçilmiş çözümleri — n öğeli heap'in yüksekliğinin ⌊log₂ n⌋ olması; tek tek ekleme ile sondan başa kurmanın farklı heap'ler verebilmesi ve ilkinin en kötü durumda n log n mertebesinde olması. MIT Press, 2022. [Bağlantı](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/selected-solutions.pdf)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 2.4 (Priority Queues) — eklemenin en fazla 1 + log₂ n, en uçtakini almanın en fazla 2 log₂ n karşılaştırma yapması ve dizi yeniden boyutlandırılıyorsa sınırların amortize olması; sondan başa kurmanın en çok 2n karşılaştırma ve n yer değiştirme istemesi; heapsort'un ek bellek istememesi ve 2n log₂ n'den az karşılaştırma ve yer değiştirme yapması; çok yollu heap'lerdeki takas. Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/24pq/)
