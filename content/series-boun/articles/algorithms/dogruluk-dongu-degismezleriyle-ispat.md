---
article_id: article_5720977d-9343-4f86-bee7-b4d9bfc0a034
title: "Doğruluk: Döngü Değişmezleriyle İspat"
slug: dogruluk-dongu-degismezleriyle-ispat
category: algorithms
level: advanced
reading_order: 19
summary: "Bir döngü denemediğin milyonlarca girdide de çalışacak; hepsinde doğru sonuç vereceğini nereden bilirsin? Eklemeli sıralama, ikili arama ve hızlı üs alma üzerinde bir ispat yolu ve bu yolun tek başına göremediği bir hata."
tags:
  - dogruluk
  - dongu-degismezi
  - ispat
  - sonlanma
  - eklemeli-siralama
content_hash: sha256:3268f705114597cfba0ffa7792d4d2b5ed2b42beb5fa70ad152a7ed4e8001927
classification_version: 1
classification_batch: 6
revised_at: "2026-12-24"
revision_note: "Başlatma adımının çoğu zaman boş doğrulukla bedava geldiği söylenmişti; üç örnekte de öyle değil. İkili aramada 'yok' sonucunu boş doğruluk değil karşıt ters verir."
---
## Hızlı ama yanlış

Sıralı bir dizide ikili arama yazdın ve 2, 5, 8, 12, 16, 23, 38, 56, 72, 91 dizisinde deniyorsun. 5'i, 8'i, 16'yı, 56'yı ve 72'yi arıyorsun, beşini de buluyor. Kodda lo ile hi, aranan sayının hâlâ bulunabileceği aralığın iki ucu, mid de ortası. Şu iki hatadan birini yapmış olabilirsin ve beş denemen ikisini de göstermez:

- Döngü koşuluna `lo <= hi` yerine `lo < hi` yazmışsındır. Program, dizide duran 2, 12, 38 ve 91 için "yok" der.
- Aralığı sağa daraltırken `lo = mid + 1` yerine `lo = mid` yazmışsındır. Program 12, 23 ve 91 aranırken hiç durmaz.

İki sürüm de hızlı ve yanlıştır. "Denedim, çalışıyor" demek bu yüzden yetmez: bin örnek bir iddiayı ispatlamaz, tek bir karşı örnek onu yıkar. Geriye şu soru kalır: **doğru sonucu verdiğini nereden biliyorsun?**

Döngüyü zorlaştıran, her girdide başka sayıda dönmesidir; bütün çalışmalarını tek tek izleyemezsin. Ama tek bir dönüşünü inceleyebilirsin. Genişlik öncelikli aramayı savunurken "önceki katmanlar doğru hesaplandı" cümlesine dayanmıştık. O cümle, arama kaç katman ilerlerse ilerlesin doğru kalıyordu. Bir döngüyü de böyle bir cümle bularak ispatlarsın.

## Doğruluk ikiye bölünür

"Doğru" sözü, neye göre doğru olduğu yazılmadan bir şey söylemez. İspata başlamadan önce girdi hakkında ne varsaydığını (önkoşul, precondition) ve çıktıdan ne istediğini (sonkoşul, postcondition) yazarsın. Bu yazıdaki üç algoritma için:

- **Eklemeli sıralama.** Girdi en az bir elemanlı bir dizidir. Çıktı, girdinin sıralı bir permütasyonudur: aynı elemanlar, sıralı dizilişte.
- **İkili arama.** Girdi sıralı bir dizi ile bir x'tir. Çıktı x'in bulunduğu bir indistir; x dizide yoksa "yok".
- **Hızlı üs alma.** Girdi bir a sayısı ile bir b doğal sayısıdır. Çıktı aᵇ'dir.

Sonra iki ayrı şey ispatlarsın:

**Kısmi doğruluk (partial correctness):** süreç bir sonuç ürettiğinde, ürettiği sonuç doğrudur. "Kısmi" kelimesi sonucun yarım doğru olduğu anlamına gelmez; sürecin belki hiç sonuç üretmeyeceği, bir döngüde takılıp kalabileceği anlamına gelir.

**Sonlanma (termination):** süreç her zaman bir sonuç üretir, yani durur.

Girişteki iki hata bu ayrımın iki yanına düşer. `lo < hi` yazılmış arama durur, ama yanlış cevap verir. `lo = mid` yazılmış arama hiç yanlış cevap vermez, bazı girdilerde cevap da vermez; yani kısmen doğrudur. Uç durumu düşün: hiç durmayan bir program her işin kısmen doğru programıdır, çünkü yanlış sonuç ürettiği tek bir çalışma gösteremezsin. İkinci yarıyı bu yüzden ayrıca ispatlamak gerekir. Kısmi doğruluk için bir değişmez, sonlanma için azalan bir ölçü bulacaksın.

## Değişmez ilkesi

Bir programı **durum makinesi (state machine)** olarak düşün. Her an bir durumdasın: değişkenlerin o andaki değerleri ve programın hangi satırda olduğu. Bir **başlangıç durumu** var, **geçişler** seni bir durumdan ötekine taşıyor. Başlangıçtan geçişlerle varılabilen durumlara **erişilebilir durum (reachable state)** denir.

**Korunan değişmez (preserved invariant):** durumlar üzerinde tanımlı bir P özelliğidir; P bir q durumunda doğruysa ve q durumundan r durumuna bir geçiş varsa, P r durumunda da doğrudur.

**Değişmez İlkesi.** Korunan bir değişmez başlangıç durumunda doğruysa, erişilebilen bütün durumlarda doğrudur.

Nedeni tümevarımdır. "P, n geçiş sonra varılan her durumda doğrudur" cümlesini al. n = 0 iken varılan tek durum başlangıçtır ve P orada doğrudur. n geçiş sonra doğruysa bir geçiş daha onu bozmaz, çünkü P korunur. Tek bir geçişi incelemek bu yüzden hepsine yeter.

Programlardan bağımsız bir örnek: sonsuz bir tam sayı ızgarasında, başlangıçta orijinde duran ve her adımda (m, n) konumundan çaprazlardan birine, (m ± 1, n ± 1) konumuna sıçrayan bir robot düşün. Robot (1, 0) noktasına ulaşabilir mi? Her geçişte koordinatların toplamı 0, +2 ya da −2 değişir; yani **toplamın çiftliği korunur**. Başlangıçta 0 + 0 = 0 çifttir, dolayısıyla erişilebilen her konumda koordinat toplamı çifttir. 1 + 0 = 1 tek olduğu için (1, 0) erişilemez. Tek satırlık bir değişmez, sonsuz bir olasılık kümesi hakkında kesin bir imkânsızlık sonucu verdi.

## Döngü değişmezinin üç adımı

Döngünün bir dönüşüne **yineleme (iteration)** denir; önceki yazıda aynı sözcük T(n) bağıntısının adıydı. Bir döngüyü durum makinesi gibi okurken her satırla ilgilenmezsin, yalnız döngü koşulunun sınandığı anlara bakarsın. **Döngü değişmezi (loop invariant)**, koşul her sınandığında doğru olan bir cümledir. Her yinelemenin başı böyle bir andır, koşulun tutmayıp döngüden çıkıldığı son sınama da öyle. Cümle gövdenin ortasında bozulabilir; yeter ki gövde bitince yeniden doğru olsun.

İspat üç adımda yapılır. Adları CLRS diye anılan algoritma kitabının ikinci bölümünden gelir:

**Başlatma (initialization).** Değişmez, ilk yineleme başlamadan önce doğrudur. İlk değerleri cümleye koyup bakarsın.

**Koruma (maintenance).** Değişmez doğruysa ve döngü koşulu da sağlanıyorsa, gövde çalıştıktan sonra değişmez yine doğrudur. Elinde bu iki bilgiden başkası yoktur; koşul sağlanmasaydı gövde zaten çalışmazdı.

**Sonuçlanma (CLRS'teki adıyla *termination*).** Döngü bittiğinde, değişmez ile döngünün çıkış koşulu **birlikte** istediğimiz sonucu verir.

Başlatma tümevarımın taban durumu, koruma tümevarım adımıdır; ikisi birlikte değişmezin son sınamada da doğru olduğunu söyler. Üçüncü adımda yeni bir bilgi gelir: döngü koşulu artık yanlıştır. Bir döngünün sonucunu değişmez tek başına vermez, bu bilgiyle birleşince verir. Robotta çıkış koşuluna gerek kalmamıştı, çünkü orada sorulan bir sonuç değil bir durumun hiç oluşup oluşmayacağıydı.

Değişmez "şimdiye kadar baktıklarım" hakkındaysa başlatma bedavaya gelir. Bir diziyi soldan sağa tarayıp x'i arayan döngüyü al; değişmezi "A[1..i − 1] içinde x yok" olsun. A[p..r], p'den r'ye, iki uç da dahil hücrelerdir; p > r ise boştur. i = 1 iken bakılan bölüm A[1..0]'dır ve boştur. "Her elemanı x'ten farklıdır" cümlesi, onu bozacak bir eleman bulunmadığı için doğrudur. Önermeler yazısındaki **boş doğruluk (vacuous truth)** budur.

Her döngü boş bir aralıkla başlamaz. İkili arama dizinin tamamıyla başlar ve orada başlatma gerçek bir denetimdir: hi'yi n yerine n − 1 yaparsan "x dizideyse indisi lo ile hi arasındadır" cümlesi 91 için daha ilk anda yanlıştır.

Üç adım, döngü bittiyse ne bildiğini söyler; bittiğini ayrıca göstermen gerekir. Türkçede iki ad birbirine benzer: **sonuçlanma** değişmez ispatının üçüncü adımı, **sonlanma** ise döngünün gerçekten durduğu iddiasıdır. İngilizcede ikisine de *termination* denir, bu yüzden okuduğun ispatta hangisinin kastedildiğine bak. `for` döngüsünde durma kendiliğinden gelir, sayaç sınırına varır; yeter ki gövde sayacı değiştirmesin. `while` döngüsünde onu ispatlamak sana düşer.

"Dizinin başı sıralı" bir değişmez değildir; "her i için, i'inci yinelemenin başında A[1..i − 1] alt dizisi sıralıdır" bir değişmezdir. Neyin, ne zaman, hangi aralıkta doğru olduğu yazılmalıdır.

## Eklemeli sıralamanın doğruluğu

Sıralama yazısındaki sürüm yeni elemanı komşusuyla takas ede ede yerine taşıyordu. Buradaki sürüm onu `key` değişkenine alır, büyükleri birer hücre sağa kaydırır ve açılan yere yazar. Dizi 1 tabanlı, en az bir elemanlı:

```
1  for i = 2 to n
2      key = A[i]
3      j = i - 1
4      while j >= 1 and A[j] > key
5          A[j + 1] = A[j]
6          j = j - 1
7      A[j + 1] = key
```

Birinci satırı şöyle oku: i = 2 ile başla, i ≤ n oldukça gövdeyi çalıştır, gövdenin sonunda i'yi bir artır. Döngüden i = n + 1 iken çıkılır. Dördüncü satırdaki iki sınama soldan sağa yapılır; j = 0 olunca ikincisine geçilmez, böylece olmayan A[0]'a bakılmaz.

Dizinin baştaki bölümüne önek (prefix) denir. İlk akla gelen değişmez "A[1..i − 1] öneki sıralıdır" olur ve üç adımı da geçer. Ama bu cümle, ilk i − 1 hücreyi sıfırlayan bir programı da onaylar. Sıfırlarla dolu bir dizi de sıralıdır. Eksik olan, elemanların **kaybolmadığıdır**. Bizden sıralı bir permütasyon isteniyordu, cümle istenenin yarısını söylüyor. Öyleyse öbür yarıyı da değişmeze katarız: A[1..i − 1], başlangıçtaki A[1..i − 1] elemanlarının sıralı bir permütasyonudur.

Bu cümle doğrudur, ama koruma adımını taşımaz. Başlangıç dizisi [1, 2, 3] olsun, elinde de i = 2 iken [1, 1, 1] bulunsun. Önek [1] cümleyi sağlar; bir yineleme sonra ise A[1..2] = [1, 1] olur ve 2 kaybolmuştur. Program böyle bir duruma hiç düşmez, fakat koruma adımında dayanağın yalnız değişmezdir ve değişmez A[i]'nin hâlâ baştaki değerini taşıdığını söylemiyor. Tam hâli şudur:

**Her i için, dış döngünün i'inci yinelemesi başlarken A[1..i − 1] alt dizisi, dizinin başlangıçtaki A[1..i − 1] elemanlarının sıralı bir permütasyonudur; A[i..n] ise başlangıçtaki hâliyle durur.**

Cümle iki ayrı nedenle büyüdü. Permütasyonu, sondaki bilgi istenen sonuca yetmediği için ekledik. Dokunulmamış bölümü, adım tıkandığı için ekledik; önceki yazıda bağıntı çözerken hipotezi güçlendirmemizin nedeni de buydu.

**Başlatma.** i = 2 iken A[1..1] tek elemanlıdır. Tek elemanlı bir dizi hem sıralıdır hem de kendisinin permütasyonudur; dizinin kalanına da dokunulmamıştır. Döngü i = 1'den başlasaydı önek boş olurdu ve bu adımı boş doğruluk verirdi.

**Koruma.** key, başlangıçtaki A[i]'dir, çünkü değişmeze göre o hücreye dokunulmadı. İçteki `while` döngüsü key'den büyük elemanları birer hücre sağa kaydırır; bu döngünün koşulu her sınandığında A[j + 1], içindeki eski değere aldırmadığımız boş yerdir. İç döngünün kendi değişmezi de yazılabilir: **A[j + 2..i] hücreleri, dış yinelemenin başındaki A[j + 1..i − 1] elemanlarını taşır, hepsi key'den büyüktür ve aralarında sıralıdır; A[1..j]'ye hiç dokunulmamıştır.**

- Başta j = i − 1'dir, A[i + 1..i] boştur. Kayan blok hakkında söylenenler boş doğrulukla doğrudur.
- Her dönüşte A[j] boş yere, yani bloğun soluna kopyalanır. Döngü koşulu sağlandığı için key'den büyüktür. Önek sıralı olduğu için bloktakilerden büyük değildir. Blok sıralı kalır, boş yer bir sola geçer.
- Döngü ya j = 0 olduğu için ya da A[j] ≤ key olduğu için durur.

İkinci durumda yalnız tek bir elemanı, A[j]'yi key ile karşılaştırdın. A[1..j]'nin tamamının key'den büyük olmadığını, önekin sıralı olmasından çıkarırsın. **Dış değişmezi burada kullandık.** Önek [3, 1] gibi sırasız olsaydı key = 2 için döngü 1'i görüp dururdu, soldaki 3 fark edilmezdi. Önekimiz sıralı olduğu için yedinci satır key'i doğru yere koyar: solunda kalan her şey key'den küçük ya da ona eşit, sağında kalan her şey key'den büyüktür ve ikisi de kendi içinde sıralıdır.

Elemanlar da kaybolmaz, ama bunu görmek için boş yeri hesaba katmak gerekir. i = 5, key = 1 iken ilk kaydırmadan sonra dizi [2, 4, 5, 6, 6, 3] olur: 6 iki kez görünür, 1 hiçbir hücrede yoktur. Takaslı sürümde dizi her an girdinin permütasyonuydu, burada ara durumlarda değildir. Bozulmayan şudur: A[1..j], key ve A[j + 2..i] birlikte, başlangıçtaki A[1..i]'nin elemanlarını birer kez taşır. Yedinci satır key'i boş yere yazınca A[1..i] sıralı bir permütasyon olur. A[i + 1..n]'e dokunulmadı; i bir artınca değişmez yeniden doğrudur.

**Sonuçlanma.** Döngü i = n + 1 olunca biter ve değişmez bu son sınamada da doğrudur. Cümlede i yerine n + 1 koy: A[1..n] alt dizisi, başlangıçtaki A[1..n] elemanlarının sıralı bir permütasyonudur. A[1..n] bütün dizidir; yani dizi sıralanmıştır ve içindeki elemanlar aynı elemanlardır. Şekil 1 üç adımı [5, 2, 4, 6, 1, 3] dizisi üzerinde gösteriyor.

![Üç satırlı şema, dizi: 5, 2, 4, 6, 1, 3. Başlatma satırında i = 2; yalnız ilk hücre, 5, sıralı önek olarak işaretli, yanında "tek eleman: sıralı ve permütasyon" yazıyor. Koruma satırında i = 6 ve key = 3; solda, key'den büyük olmayan 1 ve 2 yerinde kalmış, sağda, key'den büyük 4, 5 ve 6 birer hücre sağa kaymış, aradaki üçüncü hücre boş. Key kutusundan bu hücreye "boş yere yazılır" notuyla bir ok çıkıyor. Sonuçlanma satırında i = 7 = n + 1; önek bütün diziyi kaplıyor: 1, 2, 3, 4, 5, 6. En altta değişmez yazılı: i'inci yinelemenin başında ilk i − 1 hücre, başlangıçtaki aynı hücrelerin sıralı bir permütasyonudur; i'den n'ye kadar olanlar başlangıçtaki hâliyle durur.](assets/eklemeli-siralama-degismezi.svg "Şekil 1 — Eklemeli sıralamanın döngü değişmezi: başlatma, koruma, sonuçlanma")

## İkili aramanın doğruluğu

Sıralı bir A[1..n] dizisinde x arıyoruz. Kodda `=` atama, `==` eşitlik sınamasıdır:

```
1  lo = 1;  hi = n
2  while lo <= hi
3      mid = ⌊(lo + hi) / 2⌋
4      if A[mid] == x then return mid
5      if A[mid] < x then lo = mid + 1
6      else hi = mid - 1
7  return "yok"
```

Değişmez tek cümledir ve algoritmanın bütün fikri odur: **her yinelemenin başında, x dizide bulunuyorsa indisi lo ile hi arasındadır.** Yanında iki sınır taşır: 1 ≤ lo ve hi ≤ n.

**Başlatma.** lo = 1 ve hi = n iken aralık bütün dizidir; x dizideyse indisi elbette bu aralıktadır.

**Koruma.** Döngü koşulu lo ≤ hi olduğu için lo ≤ mid ≤ hi'dir; iki sınırla birlikte A[mid]'in gerçekten var olan bir hücre olduğunu buradan biliriz. **Dizinin sıralı olduğu varsayımı da tam burada kullanılır.** A[mid] değeri x'ten küçükse, sıralılık nedeniyle A[1..mid] hücrelerinin hepsi x'ten küçüktür; dolayısıyla x bu bölgede olamaz ve lo'yu mid + 1 yapmak hiçbir olasılığı elemez. Simetrik olarak A[mid] değeri x'ten büyükse x, mid ve sağındaki hücrelerde olamaz; hi = mid − 1 güvenlidir. lo yalnız büyür, hi yalnız küçülür, iki sınır da bozulmaz.

**Sonuçlanma.** Dördüncü satırdan dönülürse A[mid] = x zaten görülmüştür. Öbür çıkışta lo > hi'dir ve [lo, hi] aralığı **boştur**. x dizide olsaydı indisi bu aralıkta olurdu; aralıkta hiç indis yok, demek ki x dizide yok. Önermeler yazısındaki karşıt terstir bu: p, q'yu gerektiriyorsa ve q olamıyorsa p de olamaz.

A = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91] dizisinde 40 aranırken aralıklar sırasıyla [1, 10], [6, 10], [6, 7], [7, 7] olur ve dördüncü yinelemeden sonra lo = 8 > hi = 7 ile döngü biter. Aralık uzunlukları 10, 5, 2, 1, 0 diye iner. 40 dizide olmadığı için değişmez baştan beri doğruydu; "yok" cevabını veren, aralığın boşalmasıdır. Şekil 2 aramanın aralığını ve yanında azalan uzunluğu gösteriyor.

![İki sütunlu şema; dizi 2, 5, 8, 12, 16, 23, 38, 56, 72, 91, aranan 40. Solda değişmez yazılı: 40 dizideyse indisi lo ile hi arasındadır. Sağda ölçü: hi − lo + 1. Adım 1: aralık 1–10, ortadaki eleman 16, uzunluk 10. Adım 2: aralık 6–10, ortadaki 56, uzunluk 5. Adım 3: aralık 6–7, ortadaki 23, uzunluk 2. Adım 4: aralık 7–7, ortadaki 38, uzunluk 1. Çıkış: lo = 8 > hi = 7, aralık boş, uzunluk 0. Altta iki not: sıralılık yalnızca korumada kullanılır; aralık boşalınca değişmez "40 dizide yok" der ve ölçü her adımda en az yarılanır.](assets/ikili-arama-degismezi.svg "Şekil 2 — İkili aramanın değişmezi ve sonlanmayı veren azalan ölçü")

Girişteki ilk hatayı artık yerinde yakalayabilirsin. Koşul `lo < hi` olunca döngüden çıkarken yalnız lo ≥ hi olduğunu bilirsin. 38 aranırken aralık [7, 7]'ye iner, koşul tutmaz ve program "yok" der. Değişmez hâlâ doğrudur, 38 gerçekten yedinci hücrededir; ama aralık boş olmadığı için sonuçlanma adımı yürümez. Sınırı bir kaydıran bu tür hatalara *off-by-one error* denir.

İspat, dayandığı varsayımlar kadar geçer. Dizi sıralı değilse koruma çöker: [5, 1, 9] içinde 5 aranınca program ortadaki 1'i görüp sola bir daha bakmaz ve "yok" der. İkinci varsayım kodda hiç görünmüyor: lo + hi toplamının hep doğru hesaplandığını kabul ettik. 32 bitlik işaretli tam sayı en çok 2³¹ − 1 tutar; bir milyardan fazla elemanlı bir dizide toplam bunu aşıp negatife dönebilir. Java'nın kütüphanesindeki ikili aramada bu hata dokuz yıl kadar fark edilmeden kaldı. mid = lo + ⌊(hi − lo) / 2⌋ aynı sayıyı taşmadan verir. İspat, yazdığın model hakkındadır; makine modele uymuyorsa program için bir şey söylemez.

## Sonlanma ayrı bir ispattır

Girişteki ikinci hatada beşinci satır `lo = mid` olmuştu. Üç adımdan hangisi bozulur? Hiçbiri. A[mid] < x ise x, mid'in sağındadır; [mid, hi] aralığı onu yine içerir, yalnızca bir hücre fazladan taşır. Değişmez korunur, aralık boşalırsa verilen cevap doğrudur. Ama aralık boşalmayabilir. İçinde bir ya da iki eleman kalınca mid = lo çıkar ve A[lo] < x ise `lo = mid` hiçbir şeyi değiştirmez. 91 aranırken aralıklar [1, 10], [5, 10], [7, 10], [8, 10], [9, 10] diye iner, sonra hep [9, 10] kalır. Değişmez ihlal edilmemiştir, algoritma yine de asla cevap vermez.

Bir döngünün durduğunu göstermenin standart yolu, duruma bir **ölçü** atamaktır: durumları doğal sayılara götüren bir f fonksiyonu bul, her geçişte f'in **kesin olarak azaldığını** göster. İngilizcede bu azalan ölçüye *loop variant* denir. Doğal sayılar iyi sıralı olduğu için (tümevarım yazısındaki iyi sıralama ilkesi, *well ordering principle*) azalan bir doğal sayı dizisi sonsuza kadar sürmez. Üstelik adım sayısını da sınırlar: her adım ölçüyü en az 1 düşürdüğünden, bir q durumundan başlayan yürütme en fazla f(q) adım sürer.

İki koşul da gerekir. "Azalır ya da aynı kalır" yetmez; `lo = mid` hatasında aralık uzunluğu hiç artmaz, ama 2'de takılır. Doğal sayı olmayan bir ölçü de yetmez: 1, 1/2, 1/4, … her adımda kesin azalır ve hiç bitmez. Ölçünün eksiye düşmeyen bir tam sayı kaldığını çoğu zaman değişmezden okursun; iki ispat burada birbirine dokunur.

Eklemeli sıralamanın dış döngüsünde n + 1 − i azalır ve n − 1 adımda 0'a iner; iç döngüde j azalır ve en fazla i − 1 adımda 0'a iner. İkili aramada ölçü aralık uzunluğu hi − lo + 1'dir. L elemanlı aralıkta mid de atılan yarıyla birlikte gider: sağa geçersen ⌊L / 2⌋, sola geçersen ⌊(L − 1) / 2⌋ eleman kalır. Demek ki k yinelemeden sonra en çok ⌊n / 2ᵏ⌋ eleman vardır. 2ᵏ, n'yi geçince bu sayı 0'dır; döngü en fazla ⌊log₂ n⌋ + 1 kez döner: 10 elemanda 4, bir milyonda 20. Sedgewick ve Wayne'in kitabı aynı sınırı lg N + 1 karşılaştırma diye verir; "küçük, eşit ya da büyük" diyen tek bakışı bir karşılaştırma sayar.

## Değişmez okunmaz, bulunur

Şimdiye kadarki iki değişmez, algoritmaya bakınca görülebilecek türdendi. Her zaman böyle olmaz; doğru değişmezi keşfetmek çoğu zaman ispatın **asıl zor kısmıdır**. Hızlı üs alma bunu gösterir. 13 = 8 + 4 + 1 olduğu için a¹³ = a⁸ · a⁴ · a'dır. Program a'nın karesini ala ala a², a⁴, a⁸'i üretir, üssün ikili yazılışında (13 için 1101) 1 gördüğü yerlerde o kuvveti sonuca çarpar:

```
x = a;  y = 1;  z = b
while z ≠ 0
    r = z mod 2;  z = ⌊z / 2⌋
    if r == 1 then y = x · y
    x = x · x
return y
```

Kodda y'nin ne olduğunu söyleyen bir satır yok. Onu bulmak için döngüyü yarıda kestiğini düşün. a = 3, b = 13 ile iki yinelemeden sonra elinde y = 3, x = 81, z = 3 var: y'de birikmiş bir parça ve henüz yapılmamış bir iş, 81³. İkisinin çarpımı hedefi vermeli. Bütün satırlara bakalım:

| Yineleme | x | y | z | y · xᶻ |
|---|---|---|---|---|
| başta | 3 | 1 | 13 | 1 · 3¹³ = 1.594.323 |
| 1 | 9 | 3 | 6 | 3 · 9⁶ = 1.594.323 |
| 2 | 81 | 3 | 3 | 3 · 81³ = 1.594.323 |
| 3 | 6.561 | 243 | 1 | 243 · 6.561 = 1.594.323 |
| 4 | 43.046.721 | 1.594.323 | 0 | 1.594.323 · 1 = 1.594.323 |

Üç sütun da değişirken sonuncusu yerinde duruyor. Değişmez budur: **z bir doğal sayıdır ve y · xᶻ = aᵇ eşitliği her yinelemenin başında geçerlidir.**

Üç örnekte de aynı yoldan geçtik. İstediğin sonucu yaz, sonra onu iş yarımken de doğru olacak biçimde gevşet. Sıralamada "bütün dizi sıralı" sözündeki n'nin yerine i − 1 geldi. Aramada "x yok" sözünün yerine "varsa kalan aralıkta" geçti. Üs almada "y = aᵇ" yerine "yapılmış iş çarpı kalan iş = aᵇ" yazdık. Bulduğun cümleyi önce birkaç gerçek satırda dene, sonra üç adımdan geçir. Bir adım tıkanırsa hata programda olabilir: aramada `lo < hi` sonuçlanmayı, hi = n − 1 başlatmayı bozmuştu; ikisinde de düzeltilecek yer koddu. Program doğruysa cümleyi değiştirmen gerekir: sonuç çıkmıyorsa cümle az söylüyordur, başlatma tutmuyorsa fazla söylüyordur, koruma yürümüyorsa ya bir bilgi eksiktir ya da iddia yanlıştır.

**Başlatma.** Başlangıçta (x, y, z) = (a, 1, b) ve 1 · aᵇ = aᵇ. b doğal sayı olduğu için z de öyledir.

**Koruma.** z ≠ 0 iken iki durum var. z çiftse yeni değerler (x², y, z/2) olur ve y · (x²)^(z/2) = y · xᶻ değişmedi. z tekse yeni değerler (x², x·y, (z − 1)/2) olur ve (x·y) · (x²)^((z − 1)/2) = y · x^(1 + z − 1) = y · xᶻ; yine değişmedi. İki durumda da yeni z bir doğal sayıdır. Eşitlik gövdenin ortasında bozulur: ilk yinelemede z yarılanınca çarpım 1.594.323'ten 729'a düşer, y güncellenince 2.187 olur, x'in karesi alınınca 1.594.323'e döner. Cümleyi yalnız koşul sınanırken istediğimiz için ispat bundan etkilenmez.

**Sonuçlanma.** Döngü yalnızca z = 0 olduğunda biter. Değişmezde z = 0 koy: y · x⁰ = y = aᵇ. Döndürülen değer istenen değerdir.

**Sonlanma.** Ölçü z'dir. Değişmez onun doğal sayı kaldığını söylüyor, z ≠ 0 iken yarılamak da onu kesin azaltır. k yinelemeden sonra z = ⌊b / 2ᵏ⌋ olduğundan, b ≥ 1 için döngü ⌊log₂ b⌋ + 1 kez döner. Yineleme başına en çok iki çarpma vardır. 13 için 4 yinelemede 4 kare ve y'ye 3 çarpma, toplam 7 çarpma yapılır; 3'ü tek tek çarpmak 12 isterdi.

b'nin doğal sayı olması eşitlik için değil, durmak için gerekiyor. b = −1 verirsen ⌊−1 / 2⌋ = −1 olduğu için z hep −1 kalır. y · xᶻ = aᵇ koşul her sınandığında doğrudur, ama döngü hiç bitmez.

## Mülakatta nasıl görünür

Program doğruluğu, bölümün CMPE160 dersinin katalog tanımında adıyla geçer. Bir döngüyü savunmanın sırası hep aynıdır. Neyi varsaydığını ve ne istediğini yaz. Değişmezi **tek cümlede ve tam** kur: hangi büyüklük, hangi aralıkta, ne zaman. Üç adımı sırayla geç. Durduğunu ayrı bir satırda, ölçünü adıyla vererek göster.

Yazdığın ispatı dört soruyla denetle:

- **Cümlen yeterince söylüyor mu?** Onu sağlayan saçma bir program ara. Eklemeli sıralamada permütasyon şartını unutursan sıfırlayan program geçer.
- **Çıkış koşuluyla birleştirdin mi?** "Değişmez doğru, demek ki algoritma doğru" eksiktir. `lo < hi` yazılmış aramada da değişmez doğruydu.
- **Varsayımını hangi adımda kullandın?** İkili aramada sıralılık tam olarak koruma adımında devreye girer, başka hiçbir yerde değil. Hiçbir adımda görünmeyen bir önkoşul ya gereksizdir ya da ispat onu söylemeden kullanıyordur.
- **Döngünün durduğunu gösteren satır var mı?** Yoksa ispatladığın şey yalnız kısmi doğruluktur.

## Kaynakça

- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science* (ders notları), 5.4 (State Machines): durum makinesi, erişilebilir durum ve korunan değişmez tanımları, Değişmez İlkesi ve çapraz sıçrayan robot; kısmi doğruluk ile sonlanma ayrımı; hızlı üs almanın y·xᶻ = aᵇ değişmezi ve çarpma sayısının sınırı; kesin azalan, doğal sayı değerli bir ölçünün yürütme uzunluğunu sınırlaması (Teorem 5.4.7). MIT OpenCourseWare 6.042J. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook/)
- Cornell Üniversitesi, CS 2112. *Loop Invariants* (ders notu): korumanın değişmez ile döngü koşuluna birlikte dayanması, gövde içinde geçici bozulma, az ya da fazla söyleyen değişmezin hangi adımda takıldığı ve azalan ölçü (loop variant). [Bağlantı](https://www.cs.cornell.edu/courses/cs2112/2022fa/lectures/loopinv/)
- Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. *Introduction to Algorithms*, dördüncü baskı, 2. bölüm (Getting Started): üç adımın adları ve eklemeli sıralamanın döngü değişmeziyle ispatı. MIT Press, 2022. [Bağlantı](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- Bloch, J. *Extra, Extra - Read All About It: Nearly All Binary Searches and Mergesorts are Broken*. Google Research, 2 Haziran 2006: lo + hi taşması, 2³⁰ ve üstü elemanda ortaya çıkması ve Java kütüphanesinde dokuz yıl kadar fark edilmemesi. [Bağlantı](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/)
- Sedgewick, R. & Wayne, K. *Algorithms*, dördüncü baskı, 3.1 (Elementary Symbol Tables), Önerme B: N anahtarlı sıralı bir dizide ikili arama en kötü durumda lg N + 1'den fazla karşılaştırma yapmaz. Addison-Wesley. [Bağlantı](https://algs4.cs.princeton.edu/31elementary/)
- Furia, C. A., Meyer, B. & Velder, S. *Loop Invariants: Analysis, Classification, and Examples*. ACM Computing Surveys, 2014: değişmezin istenen sonucun gevşetilmiş hâli olarak kurulması. [Bağlantı](https://arxiv.org/abs/1211.4470)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE160* ders sayfası: katalog tanımında program doğruluğu (program correctness). [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe160/)
