---
article_id: article_80837c80-ea35-42cd-a1e0-a350f0c7aad9
title: "Kilitlenme: Koşullar ve Stratejiler"
slug: kilitlenme-kosullar-ve-stratejiler
category: operating-systems
level: advanced
reading_order: 31
summary: "İki iş parçacığı birbirinin kilidini bekleyip sonsuza kadar durabilir. Bekleme halkasının neden kapandığını, onu baştan önlemenin, ondan uzak durmanın ve kapandıktan sonra çözmenin bedellerini küçük örneklerle kuruyoruz."
tags:
  - kilitlenme
  - dort-kosul
  - bankaci-algoritmasi
  - kilit-sirasi
  - livelock
content_hash: sha256:c7b4718c3013c3df7fb283717af09a64e6c3e2a286bc168dd8e4d02247f466a8
classification_version: 1
classification_batch: 10
revised_at: "2026-12-24"
revision_note: "Rastgele gecikme, ilk kilit bırakıldıktan sonra konur; önce değil. Kilitlenme bütün sistemi durdurmak zorunda değildir ve kilitlenmesizlik bir güvenlik özelliğidir."
---
## Döngüyü kırdık, ama neden yeterliydi?

Beş filozoftan yalnız birinin çatalları ters sırada alması, bütün masanın donmasını olanaksız kılıyor. Klasik problemler makalesinde nedeni masaya bakarak bulduk: iki komşu ilk olarak aynı çatala uzanır, biri eli boş kalır ve beşi birden çatal tutamaz. Bu gerekçe masanın biçimine dayanıyor. Kilitleri daire olup dizilmemiş, yüz kilitli bir programda aynı güvence nasıl kurulur?

Kilitlenme, eşzamanlılık hatalarının en ünlüsüdür ama incelenen örneklerde en sık görüleni değildi. Lu ve arkadaşları 2008'de C ve C++ ile yazılmış dört büyük açık kaynak projeden (MySQL, Apache, Mozilla, OpenOffice) rastgele seçtikleri **105 düzeltilmiş hatayı** inceledi; bunların **74'ü kilitlenme dışı**, **31'i kilitlenmeydi**. Kilitlenme dışı hataların yüzde 97'si iki sınıfa girer: **atomiklik ihlali (atomicity violation)**, yani birlikte yürümesi gereken bir komut dizisinin araya girilerek bölünmesi, ve **sıra ihlali (order violation)**, yani iki iş parçacığı arasında gereken sıranın zorlanmamış olması. Birincisinde akla gelen ilk çare yeni bir kilittir ve her yeni kilit, beklenebilecek yeni bir şey demektir.

## Kilitlenmenin dört koşulu

İki iş parçacığı yalnız kilit bekleyerek birbirini kilitleyecekse en az iki kilit gerekir. T1 önce L1'i sonra L2'yi alır; T2 önce L2'yi sonra L1'i alır. Kod tek başına bakıldığında masumdur ve çoğu koşuda **hiçbir şey olmaz**. Ama birinin iki alışı arasına öteki girerse T1 L1'i, T2 L2'yi tutar ve ikisi de ötekinin tuttuğunu ister. Tek işlemcide bunu bir bağlam anahtarı yapar; çok çekirdekli makinede ikisinin aynı anda koşması yeter.

**Kilitlenme (deadlock)**, bir kümedeki her iş parçacığının yalnız o kümeden birinin yapabileceği bir şeyi beklemesidir. T1'i ancak T2 kurtarabilir, T2'yi ancak T1; dışarıdan biri karışmadıkça ne kadar beklense çözülmez. Küme tek kişilik de olabilir: tuttuğu kilidi bırakmadan aynı kilidi ikinci kez isteyen iş parçacığı kendini bekler. Yukarıdaki 31 kilitlenme hatasının 7'si böyle, tek iş parçacığıyla oluşuyordu.

İki kilitli bu kurulumun ve iki iş parçacığının da önce L1'i aldığı düzgün hâlinin bütün erişilebilir durumlarını taradım. Ters sırada **19 erişilebilir durum** var ve içlerinden **yalnızca biri** kilitlenmedir; aynı sırada **16 durumun hiçbiri** kilitlenme değil. Modelde her iş parçacığı bir kez çalışır (al, al, bırak, bırak; ikinci alınan kilit önce bırakılır) ve durum, bitmiş hâl dahil iki program sayacı ile iki kilidin sahibidir.

İki kurulum arasında değişen tek şey koddaki alış sırasıdır. Demek ki kilitlenebilir olmak **kodun** özelliğidir; belirli bir koşuda kilitlenip kilitlenmeyeceğini **zamanlama** belirler. 19'da 1 bir olasılık da değildir. Her adımda kimin koşacağını yazı turayla seçersen ters sıralı kod iki koşudan birinde kilitlenir: ilk alıştan sonra sıra yarı olasılıkla ötekine geçer. İki alış arasında neredeyse hiç zaman geçmiyorsa binlerce koşuda bir kez bile kilitlenmeyebilir. Bu yüzden testte hiç görmemek güvence vermez; kodun, elinde kilit varken hangi kilitleri istediğine bakmak gerekir.

Peki hangi koşullarda mümkün oluyor? Takılmış bir iş parçacığından başla ve kimi beklediğini izle. Beklediği kilidi biri tutuyor. Tutan beklemiyor olsaydı çalışır, işini bitirip kilidi bırakırdı; demek ki o da birini bekliyor. Onun beklediği de öyle. İş parçacığı sayısı sonlu olduğu için bu zincir bir yerde daha önce uğradığın birine döner ve halka kapanır.

Coffman, Elphick ve Shoshani'nin 1971'de derlediği dört koşul (çoğu yerde Coffman koşulları diye geçer) bu zincirin ayakta kalması için gereken parçalardır:

- **Karşılıklı dışlama (mutual exclusion):** kaynağı aynı anda yalnız biri kullanabilir; bir kilidi almak budur. Kaynak paylaşılabilseydi bekleyen olmazdı.
- **Elde tutup bekleme (hold-and-wait):** iş parçacığı kendine ayrılmış kaynakları **tutmaya devam ederken** bir başkasını bekler. Beklemeden önce elindekini bıraksaydı onu bekleyen de olmazdı, zincir orada kopardı.
- **Önkesmesizlik (no preemption):** kaynak, onu tutan iş parçacığından zorla alınamaz. Alınabilseydi bekleyen istediğini alıp yoluna giderdi.
- **Döngüsel bekleme (circular wait):** bekleme zinciri kapalı bir halkadır; her iş parçacığı bir sonrakinin tuttuğu kaynağı, sonuncu da ilkinin tuttuğunu bekler. Halka kapanmasaydı sondaki işini bitirip kilidini bırakır, arkasındakiler sırayla çözülürdü.

Üçüncü madde, önkesmeli bir çizelgeleyicinin bizi kurtaracağı anlamına gelmez. Çizelgeleyici senden işlemciyi alır, kilidi almaz; kilit sen koşmazken de sende kalır. İşlemcinin durumu yazmaçlarla birlikte kaydedilip sonra geri yüklenebilir. Kilidin koruduğu yarım kalmış bir güncelleme ise başkasına devredilemez.

Bu dört koşuldan **herhangi biri sağlanmazsa kilitlenme olamaz.** Cümlenin yönüne dikkat: koşullar **gereklidir**. Kod dördüne birden izin veriyorsa kilitlenme *mümkün* olur, *zorunlu* olmaz; taramada halka yalnızca o tek durumda gerçekten kapandı. Tek örnekli kaynaklarda dört koşulun bir durumda birlikte sağlanması o durumun kilitlenme olması demektir; çok örnekli kaynaklarda ise dördü birden sağlansa bile kilitlenme olmayabilir (tespit bölümündeki örnek). Bu, doğrudan bir tasarım reçetesi verir: kilitlenmeyi önlemek istiyorsan dört koşuldan **birini** ortadan kaldır. Şekil 1 halkayı ve her koşulu kaldırmanın yolunu yan yana gösteriyor.

![İki panelli şema. Solda iki kilitli kilitlenme var: T1'den L2'ye bekliyor, L2'den T2'ye sahibi, T2'den L1'e bekliyor, L1'den T1'e sahibi okları kapalı bir döngü oluşturur. Sağda dört koşul ve kaldırma yolları sıralanır: karşılıklı dışlama, kilitsiz veri yapısı; elde tutup bekleme, hepsini baştan al ya da önce bırak; önkesmesizlik, deneme kilidiyle geri çekil; vurgulu döngüsel bekleme, küresel kilit sırası koy. Not: yeni kodda en yaygın yol dördüncüsüdür. Alt satırlar: dördünden biri sağlanmazsa kilitlenme olamaz, dördüne izin veren kodda bile zorunlu değildir; ters sırada 19 erişilebilir durumun yalnızca 1'i kilitlenme, aynı sırada 16 durumun hiçbiri değil.](assets/dort-kosul.svg "Şekil 1 — Dört koşul aynı anda sağlanmalı; her önleme tekniği bir koşulu hedefler")

## Önleme: dört koşuldan birini kaldırmak

**Önleme (deadlock prevention)** için dört koşul eşit derecede elverişli değildir. Dışlamak ve zorla alınamamak, kilidin yaptığı işin kendisidir. Elde tutup bekleme de iki veriye birden dokunan bir işte çoğu zaman kaçınılmazdır. Kodu yazanın elinde en rahat kalan, kilitleri hangi sırayla aldığıdır; yeni kod yazarken en yaygın yol bu yüzden **döngüsel beklemeyi** hedefler.

Kilitlere numara ver ve her kod yolu küçük numaradan büyüğe doğru alsın. Buna **kilit sırası (lock ordering)** denir. Şimdi bir halkanın kapandığını varsay. T1'in beklediği kilidin numarası, T1'in elindekilerin hepsinden büyüktür. O kilidi tutan T2 daha da büyük numaralı bir kilidi bekler. Zincirde ilerledikçe beklenen numara her adımda büyür. Halkayı kapatacak son iş parçacığı ise T1'in elindeki bir kilidi beklemek zorundadır, yani T1'in beklediğinden küçük bir numarayı. Hep büyüyen numara oraya dönemez, dolayısıyla halka kapanamaz.

Filozofların masası bu kuralın bir örneğidir. Çatalları 0'dan 4'e numarala; Pi'nin solunda i, sağında i + 1 dursun, P4'ün sağında ise 0. "Önce küçük numaralı çatalı al" kuralı ilk dört filozofun sırasına dokunmaz, çünkü onlar için soldaki zaten küçüktür. Yalnız P4'ün iki çatalı 4 ve 0'dır ve o, önce sağındaki 0'ı alır. Klasik problemler makalesinde P4'ün sırasını ters çevirirken bütün masayı bu numara sırasına sokmuştuk.

Büyük sistemlerde bütün kilitleri tek sıraya dizmek ağırdır, **kısmi sıra** yeter. Koşulu şudur: aynı anda tutulabilen her iki kilidin sırası belli olmalı ve "önce alınır" okları halka yapmamalı. İkişer ikişer anlaşmak yetmez. T1 L1'den sonra L2'yi, T2 L2'den sonra L3'ü, T3 L3'ten sonra L1'i alırsa her çiftin tek bir sırası vardır, ama üçü yine halka kurar. Linux'un dosya önbelleği kodunun (`mm/filemap.c`) başındaki yorum böyle bir sıradır; hangi kilidin hangisinden önce alındığını grup grup yazar.

Sıranın koda nasıl geçtiğini küçük bir numara gösteriyor. İki kilidi parametre olarak alan bir fonksiyon düşün; çağıranlardan biri ikisini bir sırayla, öteki ters sırayla verirse fonksiyon "hep önce birinciyi al" kuralını uygulasa bile kilitlenebilir. Çözüm, sırayı parametrelerin verilişinden değil **kilidin adresinden** türetmektir:

```
if (m1 == m2) {         /* aynı kilit: bir kez al, bir kez bırak */
    kilitle(m1);
} else if (m1 > m2) {   /* yüksekten alçağa adres sırası */
    kilitle(m1);
    kilitle(m2);
} else {
    kilitle(m2);
    kilitle(m1);
}
```

İlk dal olmasaydı, aynı kilidi iki kez veren bir çağrı kendi kendini kilitlerdi.

Bir çekirdekte sıra, her fonksiyonun uyduğu bir kuraldır. xv6'da konsol kesme yordamı, satır sonu geldiğinde bekleyen süreci uyandırmak için konsol kilidini tutarken sürecin kilidini de alır; bu yüzden küresel sırada konsol kilidi süreç kilitlerinden önce gelir. En uzun zincir dosya yaratırken kurulur: dizinin, yeni dosyanın kimlik kaydının (inode), diskten okunan bir bloğun bellekteki kopyasının, disk sürücüsünün ve çağıran sürecin kilitleri aynı anda tutulur ve her zaman bu sırayla alınır.

Bedel, sıranın kod tabanının tamamını bağlamasıdır; onu bozan tek bir yol güvenceyi kaldırır. Uymak da her zaman kolay değildir: çağırdığın modül kendi kilidini ters sırada isteyebilir, bazen de hangi kilidi alacağını ancak birini tuttuktan sonra öğrenirsin. Senkronizasyon makalesindeki ince taneli kilitlemenin bedeli buradan gelir. Kilitler çoğaldıkça iç içe alınan çiftler, onlarla birlikte ters sıra olasılığı da çoğu zaman artar; hiç birlikte tutulmayan yüz kilit ise halka kuramaz. Tek kilitle başla, çekişme ölçersen böl, böldüğün anda birlikte tutulan kilitlerin sırasını yaz. Linux'un lockdep denetleyicisi bu sırayı çalışırken sınar: her yolun kilitleri hangi sırayla iç içe aldığını kaydeder ve ters bir çift görünce, kilitlenme hiç yaşanmamış olsa bile uyarır.

**Elde tutup bekleme** iki yoldan kaldırılır. Birincisi bütün kilitleri tek bir atomik adımda almaktır; filozofların iki çatalı bölünmez tek işlemle alması buydu. Kodda önce küresel bir "hazırlık" kilidi alınır, kilitler onun altında alınır, sonra hazırlık kilidi bırakılır. Koşulu iki parçalıdır: her kilit hazırlık kilidinin altında alınır ve elinde kilit olan bir daha kilit istemez. İkincisi unutulursa, L1'i tutarken hazırlık kilidine dönen biri ile hazırlık kilidini tutarken L1'i bekleyen öteki yeni bir halka kurar. İkisi de sağlanınca iki kilit alma dizisi iç içe geçemez ve sıra bile önemsizleşir. Bedeli şudur: hangi kilitlere ihtiyaç duyacağını **önceden** bilmen gerekir, oysa çağırdığın bir kütüphane fonksiyonunun içeride kilit aldığı imzasından görünmez. Üstelik kilitler gerçekten gerektiği anda değil, en başta alındığı için eşzamanlılık düşer; hazırlık kilidini tutan beklerken ilgisiz kilitleri isteyenler de durur.

İkinci yol, yenisini istemeden önce elindekini bırakmaktır. Böyle davranan bir iş parçacığı, beklerken elinde kilit olmadığı için kimseyi bekletmez. Hesaplar arası aktarımda bu, birinci hesaptan parayı düşüp kilidini bırakmak, sonra ikincinin kilidini alıp parayı eklemek demektir. Bedeli aradaki andır: o sırada toplamı okuyan biri parayı eksik görür, bıraktığın hesapta okuduğun değer de eskiyebilir. Girişteki atomiklik ihlali buradan girer.

**Önkesmesizlik** koşulu, bloke eden `kilitle` yerine **deneme kilidi (trylock)** kullanılarak gevşetilir: ikinci kilidi almayı dene, olmazsa birinciyi bırak ve baştan başla. İki iş parçacığı kilitleri farklı sıralarda alsa bile kilitlenme olmaz. Ama yeni bir sorun doğar: ikisi de sürekli deneyip sürekli başarısız olabilir. Bu duruma **livelock** denir. Türkçeye "canlı kilitlenme" diye çevrilir ama bu seride "canlılık" başka bir şeyi, Lamport'un özellik sınıfını adlandırdığı için terimi İngilizce bırakıyorum. Livelock kilitlenme değildir, çünkü iş parçacıkları koşmaya devam eder; işleri bitmediği için yine bir canlılık ihlalidir ve üstelik işlemciyi yakar.

Çaresi, ilk kilidi **bıraktıktan sonra** rastgele bir süre bekleyip baştan denemektir. İki taraf farklı süreler beklediği için aynı anda geri dönüp yeniden çarpışma olasılığı düşer, sıfırlanmaz. Bırakmadan önce beklemek durumu kötüleştirir: beklediğin sürece kilit sende durur ve karşıdakinin denemesi yine boşa çıkar. İki uyarı daha: bu yöntem gerçek bir önkesme kurmaz, kaynağı bir başkasından zorla almaz; iş parçacığının **kendi sahipliğinden** düzgünce geri çekilmesini sağlar. Geri çekilirken yol boyunca ayrılmış öteki kaynakların da bırakılması gerekir.

**Karşılıklı dışlama** her kaynakta kaldırılamaz. Kaynak paylaşılabiliyorsa dışlama zaten gerekmez; yalnız okuyan iş parçacıkları aynı veriye birlikte bakabilir. Güncellenen bir dosyada ya da tek işin kullanabildiği bir aygıtta ise koşul kalır. Arada kalan, bazı veri yapılarını kilitsiz (lock-free) yazmaktır. Senkronizasyon makalesinde tanıştığımız karşılaştır-ve-değiştir komutu bunu mümkün kılar: bir değeri atomik olarak artırmak için değeri oku, yenisini hesapla ve karşılaştır-ve-değiştir ile yerleştirmeyi dene; araya biri girdiyse başarısız olur ve döngü tekrar dener. Aynı desenle bir listenin başına kilitsiz ekleme yapılabilir.

Bu döngüde kilit olmadığı için kilitlenme olamaz. Livelock da olmaz: senin denemen tutmadıysa araya giren başkasınınki tutmuştur, hep birlikte yerinizde sayamazsınız. Ama şanssız bir iş parçacığı tekrar tekrar kaybedip aç kalabilir. Silme, arama gibi işlemleri de kapsayan gerçek bir kilitsiz veri yapısı yazmak da kilidi doğru kullanmaktan çoğu zaman daha zordur.

Kilit sırasının bir sınırı kaldı: yalnız kilit beklemelerini kapsar. Klasik problemler makalesinde kilidi semaforun dışına koyduğumuz üretici-tüketici çözümünü hatırla. Tüketici kilidi tutarken `hazır_öğe` işaretini bekliyor, o işareti verecek üretici de aynı kilidi bekliyordu. Ortada tek kilit vardı, uyulacak bir sıra yoktu, yine de ikisi kilitlendi. Kilit tutarken, gelmesi o kilide bağlı bir işareti bekleme; koşul değişkeni bu yüzden uyurken kilidi bırakır.

## Kaçınma: bankacı algoritması

Önleme, bir koşulu yapısal olarak imkânsız kılar. **Kaçınma (deadlock avoidance)** ise daha yumuşaktır: koşullar sağlanabilir durumda kalır, ama sistem her tahsis isteğinde "bunu verirsem başım derde girer mi?" diye sorar ve girecekse isteği erteler.

Bunun için sistemin gelecek hakkında bir şey bilmesi gerekir. Dijkstra'nın 1965 tarihli ders notlarındaki **bankacı algoritması (banker's algorithm)**, belleği eşit boy parçalar, yani sayfalar hâlinde ödünç alan süreçleri düşünür ve üç şey varsayar. Her süreç **en fazla** ne kadar isteyeceğini önceden bildirir ve bu üst sınır toplamı aşmaz. İstediği verilen süreç sonunda biter. Biten süreç aldığı her şeyi geri verir. Süreç müşteri, sayfa para, dağıtılmamış sayfalar da kasadır.

Kaynağın kendi örneği şudur. Toplam 100 sayfalık bir bellek var. P1'in en fazla ihtiyacı 80, şu anki borcu 40; P2'nin ihtiyacı 60, borcu 20. Kasada 40 sayfa duruyor. Kalan istek, üst sınırdan borç çıkınca kalandır: P1 için 80 − 40 = 40, P2 için 60 − 20 = 40.

Önce P1 bir sayfa daha istesin. Bankacı isteği verilmiş gibi yapar ve sonucu en kötü ihtimale karşı sınar. Kasa 39'a, P1'in kalan isteği de 39'a iner. P1 kalanın hepsini isterse kasa sıfırlanır, ama P1 bitince 80 sayfanın tamamını geri verir. Kasa böylece 39'dan 80'e, yani tam P1'in borcu olan 41 kadar büyür ve P2'nin isteyebileceği 40'a yeter. İkisi de bitebiliyor, istek karşılanır.

Ardından P2 de bir sayfa istesin. Verilirse borçlar 41 ve 21 olur, kasa 38'e düşer, kalan istekler 39 ve 39'dur. Bu **güvensiz durumdur (unsafe state)**, çünkü iki süreç de tek bir sayfa geri vermeden kalan isteğinin tamamını isteyebilir ve her biri 39 sayfa isterken kasada 38 vardır. Bankacı P2'yi bekletir; P1 bitip kasa 80 olunca istediğini verir. Şekil 2 başlangıçla bu reddedilen durumu karşılaştırıyor.

Denetimin geneli bu adımın tekrarıdır: kasadaki miktarın **en az bir sürecin** kalan isteğini karşılayıp karşılamadığına bak. Karşılıyorsa o süreç işini bitirebilir demektir; onu bitmiş say, borcunu kasaya geri ekle ve kalan süreçlerle aynı soruyu tekrarla. Sonunda bütün süreçler bitmiş sayılabiliyorsa, yani bankacı bütün parasını geri alabiliyorsa, durum **güvenlidir (safe state)**.

```
serbest := kasa;
her süreç için  kuşkulu[i] := doğru;
tekrar:
    öyle bir i ara ki kuşkulu[i] ve kalan_istek[i] ≤ serbest
    bulunursa:  kuşkulu[i] := yanlış; serbest := serbest + borç[i]; tekrar
    bulunmazsa: dur
güvenli ancak ve ancak serbest = toplam
```

Birden çok uygun süreç varsa hangisini önce seçtiğin sonucu değiştirmez. Bitmiş sayılan her süreç kasayı büyütür, hiç küçültmez; şimdi bitebilen, sonra da bitebilir. Yordam "güvensiz" dediğinde denenmemiş başka bir sıra bu yüzden kalmamıştır. Yordamın **neden durduğu** ise doğruluk makalesinde kurduğumuz azalan ölçü fikrinin uygulamasıdır: her turda ya tam bir süreç kuşkulu olmaktan çıkar ya da yordam durur. Kuşkulu süreç sayısı negatif olamayacağına göre n süreçte en çok n tur başarılı olur.

![İki panelli, tablo biçimli şema; sütunlar süreç, ihtiyaç, borç ve kalan istek. Sol panel Dijkstra'nın örneği, toplam sermaye 100 sayfa: P1 80, 40, 40; P2 60, 20, 40; kasa 100 − 60 = 40, vurgulu kutuda GÜVENLİ. Sağ panelde ikisine de birer sayfa daha verilmiş: P1 80, 41, 39; P2 60, 21, 39; kasa 100 − 62 = 38, soluk kutuda GÜVENSİZ. Alt satırlar güvenlik denetimini anlatır: 38 iki kalan isteğe de yetmez; yalnız birine verilseydi kasa 39 olur, o süreç biter, kasa en az 60'a çıkar, öteki de biterdi. Vurgulu satır: güvensiz durumda herkesi bitirecek sıranın güvencesi yoktur; kilitlenme olabilir, olmayabilir.](assets/bankaci-guvenli-durum.svg "Şekil 2 — İkisine birden verilir ve ikisi de kalan isteğinin tamamını isterse herkesi bitirecek bir sıra kalmaz")

**Güvensiz durum kilitlenmiş durum değildir.** Güvensiz bir durumda süreçler pekâlâ ilerleyip sorunsuz bitebilir; P1 ile P2 üst sınırlarına hiç varmayabilir. Algoritma yalnızca en kötü ihtimalin artık kapatılamadığını söyler. Güvenli durum da ancak bankacı denetlemeyi sürdürdükçe güvence verir; güvenli başlangıçtan güvensize geçmeye iki sayfa yetti. Bankacı bu yüzden **muhafazakârdır** ve bedeli budur: belki hiç yaşanmayacak bir felaketi önlemek için bekletme yapar.

Kaynak türü birden çok olunca sayıların yerini satırlar alır; karşılaştırma bütün türlerde aynı anda yapılır, geri ekleme de öyle. Kendi kurduğum küçük bir örnekte A ve B türlerinden dörder tane olsun, kasada 1 A ve 2 B dursun:

| Süreç | Üst sınır (A, B) | Elinde (A, B) | Kalan istek (A, B) |
|---|---|---|---|
| P1 | (3, 2) | (1, 1) | (2, 1) |
| P2 | (2, 3) | (2, 1) | (0, 2) |

Durum güvenlidir: P2'nin (0, 2) isteği kasadaki (1, 2)'ye sığar, P2 bitince kasa (3, 3) olur ve P1 de biter. Şimdi P1 bir B istesin. Verilirse P1'in elinde (1, 2), kalan isteğinde (2, 0), kasada (1, 1) olur. Yalnız A'ya bakarsan sorun yok: P2 hiç A istemiyor, bitip iki A bırakır ve P1'e yeter. Yalnız B'ye bakarsan da sorun yok: P1 artık B istemiyor, bitip iki B bırakır ve P2'ye yeter. Ama P1 bitmek için A'yı, P2 bitmek için B'yi beklediğinden ikisi de ilk adımı atamaz. Durum güvensizdir, istek bekletilir.

Üst sınırlar ancak görevleri baştan belli sistemlerde, örneğin gömülü sistemlerde bilinir. Orada aynı bilgi çizelgeleyiciye de verilebilir: iki kilidi de isteyen işler aynı anda çalıştırılmaz, bedel yine beklemedir. Genel amaçlı bir işletim sisteminde bir sürecin en fazla ne isteyeceğini kimse bildirmez; kaçınma orada bu yüzden yaygın değildir.

## Tespit ve kurtarma

Üçüncü yol kilitlenmenin olmasına izin verir, olduğunda fark eder ve toparlar: **tespit (deadlock detection)** ve **kurtarma (recovery)**. Sistem **kaynak atama grafını (resource-allocation graph)** kurar, yani süreçlerden kaynaklara "istiyor" okları, kaynaklardan süreçlere "sahibi" okları çizer ve döngü arar. Bunu graf temsilleri makalesinde derinlik öncelikli aramayla yapmıştık. Her kilit tekse kaynak düğümünü atlayıp T1 → L2 → T2 yolunu T1 → T2 diye kısaltabilirsin; filozoflarda çizdiğimiz beklenenler grafı (wait-for graph) budur. Kaynak düğümleri, bir türün birden çok örneği olunca gerekir.

Silberschatz ve arkadaşlarının kitabındaki şu kurulumda bir döngü var; sistem kilitli mi, okurken tahmin et. İki kaynak türü olsun, A ve B, her birinin ikişer örneği var. P1 bir B örneği tutuyor ve bir A istiyor; P3 bir A örneği tutuyor ve bir B istiyor. P1, A, P3, B üzerinden bir döngü kapanıyor. A'nın ikinci örneğini P2, B'nin ikinci örneğini P4 tutuyor ve bu ikisi başka hiçbir şey istemiyor.

Kilitli değil. P2 ile P4 işlerini bitirip örneklerini bırakır, P1 ile P3 istediklerini alır ve **dördü de biter**. Fark, ihtiyaç duyulan kaynağın döngü dışındaki bir süreçten gelebilmesidir. Demek ki **döngü her zaman kilitlenme demek değildir.** Her kaynak türünden yalnızca bir örnek varsa döngü bulmak kilitlenme bulmaktır, çünkü o tek örneği halkadaki biri tutuyordur ve onu verebilecek başka kimse yoktur. Bir türün birden çok örneği varsa döngü yalnızca **gerekli** koşuldur, yeterli değil.

Çok örnekli durumda bu yüzden döngü yerine bitebilecek süreç aranır. İsteği boştaki kaynaklarla karşılanabilen birini bul, bitmiş say, elindekini geri ekle, tekrarla; sonunda bitmiş sayılamayanlar kilitlidir. Örnekte P2 hiçbir şey istemediği için hemen biter ve bir A bırakır, onunla P1 biter, onun bıraktığı B ile P3, sonra P4. P2 de bir B, P4 de bir A isteseydi ilk adımda kimse bulunamazdı ve aynı döngü kilitlenme olurdu.

Bu, bankacının iskeletidir ama girdisi farklıdır. Bankacı süreçlerin ileride isteyebileceği en fazlaya bakar, tespit şu anda istediklerine. Borçların 41 ve 21, kasanın 38 olduğu durumda o an kimse bir şey istemiyorsa tespit "kilitlenme yok" der; bankacı aynı duruma "güvensiz" der, çünkü 39 ve 39'a bakar.

Veritabanı sistemleri bu yolu kullanır. Bir bekleyiş uzayınca ya da belirli aralıklarla döngü ararlar. Bulunca transaction'lardan birini (ya tamamı olan ya hiç olmayan iş birimi) geri alır ve ona hata döndürürler. Kurbanın bıraktığı kilitler ötekileri çözer; geri alınan transaction'ı yeniden denemek ise uygulamana kalır.

Kurban olarak geri alması ucuz olan seçilir. Hep en ucuzu seçmek aynı işin her seferinde kaybetmesine yol açabilir, bu yüzden kaç kez geri alındığı da hesaba katılabilir. Veritabanında kurtarma kolaydır, çünkü işlem baştan geri alınabilecek biçimde kurulmuştur. Sıradan bir sürecin gönderdiği ileti geri alınamaz; işletim sistemi tarafında kurtarma bu yüzden çoğu zaman daha kabadır ve süreci sonlandırmaya varır.

Dördüncü yol, sorunu yok saymaktır. Yılda bir donan bir sistemi yeniden başlatmak, nadir bir olay için karmaşık bir düzenek yazmaktan ucuzdur. Bir kötülük nadirse ve bedeli küçükse, onu önlemeye harcanacak emek başka yerde daha çok kazandırır.

## Kilitlenme, açlık, livelock: aynı şey değiller

Üç kavram sık karıştırılır. "Sistem ilerliyor mu?" sorusu onları ayırmaz: bir sunucuda iki istek birbirini kilitlemişken ötekiler yanıtlanmayı sürdürebilir ve bu yine kilitlenmedir. Ayıran soru, **beklenen şeyi kimin yapabileceğidir.**

| Durum | Kendiliğinden çözülebilir mi? | Kim ilerliyor? | İşlemci yanar mı? |
|---|---|---|---|
| Kilitlenme | Hayır; bekleneni yalnız kümedekiler yapabilir, onlar da bekliyor | Kümeden hiç kimse; dışarıdakiler ilerleyebilir | Uyuyan kilitlerde hayır, dönen kilitlerde evet |
| Açlık (starvation) | Evet; kaynak tekrar tekrar boşalır, bir sonraki seçim sırayı ona verebilir | Kaynağı alan başkaları | Nasıl beklediğine bağlı |
| Livelock | Evet, ama güvencesi yok; zamanlama kayınca biri geçebilir | Hepsi koşar, hiçbirinin işi bitmez | Evet (sürekli deneme) |

Klasik problemler makalesindeki güvenlik ve canlılık ayrımı burada iki ayrı söz verdirir. "Kilitli duruma hiç girilmez" bir güvenlik özelliğidir: kötü olay bellidir ve yukarıdaki gibi erişilebilir durumlar taranarak sınanır. Bankacının yalnız güvenli durumlarda kalması da bu türdendir. "Kilidi bekleyen sonunda alır" ise canlılık özelliğidir; kilitlenme, açlık ve livelock üçü de onu bozar. İlkini göstermek ikincisine yetmez: hiç kilitlenmeyen bir programda da bir iş parçacığı sonsuza kadar sıra bekleyebilir.

## Mülakatta nasıl görünür

Kilitlenme bilgisi iki kısa işle sınanabilir.

**Bir kodun kilitlenebileceğini görmek.** `aktar` önce hesap, sonra günlük kilidini alıyor; `raporla` önce günlüğü, sonra hesabı. Elinde kilit varken istenen her kilit için bir ok çiz: hesap → günlük ve günlük → hesap. Oklar halka yapıyor; ikisi aynı anda koşabiliyorsa takılan izi yaz: biri hesabı, öteki günlüğü alır, ikisi de ötekininkini ister. Sonra `raporla`yı da önce hesabı alacak biçimde değiştir ve neden yettiğini göster: artık günlüğü tutan hiç kimse hesabı beklemez, zincir başa dönemez.

**Bir tahsis tablosunu yürütmek.** "Güvenli" demek cevabın yarısıdır; bitiş sırasını, kasanın her adımdaki değeriyle yaz. "Güvensiz" diyorsan hiçbir kalan isteğin kasaya sığmadığı adımı göster. Başlamadan önce neyin sorulduğuna bak: "Kilitli mi?" sorusu şu anki istekleri, "Güvenli mi?" sorusu üst sınırdan kalanı kullanır.

## Kaynakça

- Lu, S., Park, S., Seo, E. & Zhou, Y. *Learning from Mistakes: A Comprehensive Study on Real World Concurrency Bug Characteristics*, ASPLOS 2008. MySQL, Apache, Mozilla ve OpenOffice'ten rastgele seçilmiş 105 düzeltilmiş hata; 74'ü kilitlenme dışı, 31'i kilitlenme; kilitlenme dışı olanların yüzde 97'sinin atomiklik ya da sıra ihlali olması; 31 kilitlenmenin yüzde 22'sinde tek iş parçacığının kendi tuttuğu kaynağı istemesi. Yazarlar sonuçları bütün eşzamanlı programlara genellemiyor. [Bağlantı](https://people.cs.uchicago.edu/~shanlu/preprint/asplos122-lu.pdf)
- Coffman, E. G., Elphick, M. J. & Shoshani, A. *System Deadlocks*, ACM Computing Surveys, cilt 3, sayı 2, Haziran 1971, s. 67–78 — dört koşulun derlendiği çalışma. 2. bölüm ("Characterizations of Deadlocks", basılı s. 70) dördünü sırasıyla şöyle verir: "Tasks claim exclusive control of the resources they require (\"mutual exclusion\" condition)", "Tasks hold resources already allocated to them while waiting for additional resources (\"wait for\" condition)", "Resources cannot be forcibly removed from the tasks holding them until the resources are used to completion (\"no preemption\" condition)", "A circular chain of tasks exists, such that each task holds one or more resources that are being requested by the next task in the chain (\"circular wait\" condition)" ve hemen ardından "The existence of these conditions effectively defines a state of deadlock." **Ad farkı:** özgün metinde ikinci koşulun adı **"wait for"**dur; gövdede kullanılan *hold-and-wait* adı OSTEP'in ve güncel ders kitaplarının adlandırmasıdır — "hold-and-wait" ifadesi Coffman, Elphick ve Shoshani'nin makalesinin hiçbir yerinde geçmez. **Nitelik farkı:** "necessary and sufficient" ifadesi özgün metinde dört koşul için değil, istek grafındaki çevrim için kullanılır: "a circuit (directed loop) in the request graph is a necessary and sufficient condition for a deadlock, assuming the first three conditions given above are operative." ACM Digital Library kopyası bot filtresi arkasında olduğu için tam metin bir üniversite ders kopyasından okunmuştur. [Bağlantı](https://uobdv.github.io/Design-Verification/Supplementary/System_Deadlocks-Four_necessary_and_sufficient_conditions_for_deadlock.pdf)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts*, onuncu baskı, **Chapter 8 Deadlocks**, John Wiley & Sons. Kitabın resmî slaytlarından okunmuştur: dört koşulun her birinin nasıl kaldırılacağı ve döngüsel beklemeyi bozmanın en yaygın yol sayılması; önle ya da kaçın, tespit edip kurtar, yok say ayrımı; döngü olup kilitlenme olmayan iki kaynak türlü örnek; çok örnekli tespit yordamı; kurban seçimi, geri sarma ve aynı kurbanın hep seçilmesinden doğan açlık. [Slaytlar](https://www.os-book.com/OS10/slide-dir/PPTX-dir/ch8.pptx) · [Kitabın sayfası](https://www.os-book.com/OS10/index.html)
- Torvalds, L. ve diğerleri. *Linux çekirdeği*, `mm/filemap.c`, sürüm 6.6: dosyanın başındaki kilit sırası yorumu. [Bağlantı](https://raw.githubusercontent.com/torvalds/linux/v6.6/mm/filemap.c)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 32: Common Concurrency Problems, Sürüm 1.20. İki kilitli en küçük örnek; tam ve kısmi sıra; kilidin adresine göre sıralama; hazırlık kilidiyle hepsini birden alma ve kapsüllemenin gizlediği kilitler; `trylock` ile geri çekilme, livelock ve ilk kilit bırakıldıktan sonra konan rastgele gecikme; karşılaştır-ve-değiştir ile kilitsiz artırma ve liste başına ekleme; çizelgelemeyle kaçınma, bedeli ve neden yaygın olmadığı; belirli aralıklarla çalışan kilitlenme dedektörü; nadir ve ucuz bir kilitlenmede yeniden başlatmanın makul olabilmesi. Kitap kilitsiz artırmada livelock olabileceğini de söyler; gövdedeki döngüde her başarısız deneme bir başkasının başarısına karşılık geldiği için o uyarı burada kullanılmadı. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf)
- Cox, R., Kaashoek, F. & Morris, R. *xv6: a simple, Unix-like teaching operating system* (RISC-V sürümü), Chapter 6: Locking, 6.4 "Deadlock and lock ordering" — çekirdek içindeki **küresel kilit alma sırası** zorunluluğu ve iki kod yolunun A–B ile B–A sırasında kilitlenmesi; konsol kesme yordamının `cons.lock` tutarken bekleyen sürecin kilidini alması ve bundan doğan "konsol kilidi süreç kilitlerinden önce" kuralı; çekirdeğin en uzun zinciri olarak dosya yaratma yolunun beş kilidi (dizin kilidi, yeni dosyanın inode kilidi, disk bloğu tamponu, `vdisk_lock`, çağıranın `p->lock`) aynı sırayla alması; küresel sıranın program yapısıyla çelişebilmesi ve kilit kimliklerinin önceden bilinemediği durumlar; birebir saptama: "the danger of deadlock is often a constraint on how fine-grained one can make a locking scheme, since more locks often means more opportunity for deadlock". MIT 6.1810 / 6.828, 2024. [Bağlantı](https://pdos.csail.mit.edu/6.828/2024/xv6/book-riscv-rev4.pdf)
- *Runtime locking correctness validator*, Linux çekirdek belgeleri. lockdep'in kilit sınıfları arasındaki sırayı kaydetmesi ve ters sırayı, kilitlenme gerçekten yaşanmadan bildirmesi. [Bağlantı](https://docs.kernel.org/locking/lockdep-design.html)
- Michael, M. M. & Scott, M. L. *Simple, Fast, and Practical Non-Blocking and Blocking Concurrent Queue Algorithms*, PODC 1996. Kilitsiz algoritmada, tek tek iş parçacıkları gecikse bile sonlu adımda bir işlemin mutlaka tamamlanması. [Bağlantı](https://www.cs.rochester.edu/u/scott/papers/1996_PODC_queues.pdf)
- Dijkstra, E. W. *Cooperating Sequential Processes* (EWD 123), Technological University Eindhoven, 1965, 6. bölüm "The Problem of the Deadly Embrace" ve 6.1 "The Banker's Algorithm". Problemin bellek sayfaları üzerinden kuruluşu; en fazla ihtiyacın önceden bilinmesi, toplamı aşmaması ve istediği verilen sürecin sona ermesi varsayımları; 100 sayfalık, iki süreçli sayısal örnek; isteğin verilmiş gibi yapılıp sınanması; güvenlik denetiminin özgün yordamı. Metin, yazarın arşivindeki transkripsiyondan okunmuştur. [Bağlantı](https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123-2.html)
- PostgreSQL belgeleri: *Explicit Locking* (kilitlenmenin, işlemlerden biri sonlandırılarak çözülmesi) ve *Lock Management* (denetimin, bekleyiş `deadlock_timeout` süresini aşınca yapılması). [Kilitler](https://www.postgresql.org/docs/current/explicit-locking.html) · [Ayarlar](https://www.postgresql.org/docs/current/runtime-config-locks.html)
- MySQL 8.4 başvuru kılavuzu: *Deadlock Detection* (InnoDB'nin geri almak için küçük işlemi seçmeye çalışması) ve *How to Minimize and Handle Deadlocks* (uygulamanın geri alınan işlemi yeniden göndermeye hazır olması). [Tespit](https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlock-detection.html) · [Ele alma](https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks-handling.html)
- Alpern, B. & Schneider, F. B. *Defining Liveness*, Information Processing Letters 21, 1985, s. 181–185. Kilitlenmesizliğin güvenlik özelliklerine örnek verilmesi. [Bağlantı](https://www.cs.cornell.edu/fbs/publications/DefLiveness.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE322 — Operating Systems*: katalog tanımındaki "deadlock prevention, avoidance, detection and recovery" ifadesi, bu yazının dört yolunu seçen kapsamdır. Sayfa 23 Aralık 2026'da görülmüştür. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe322/)
