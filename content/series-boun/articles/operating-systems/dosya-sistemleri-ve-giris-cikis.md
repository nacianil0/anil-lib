---
article_id: article_933ab15e-ae4b-455d-b3fb-fc44aef9a46d
title: "Dosya Sistemleri ve Giriş/Çıkış"
slug: dosya-sistemleri-ve-giris-cikis
category: operating-systems
level: advanced
reading_order: 34
summary: "Diskte yalnız numaralı bloklar var. Adı olan, büyüyen, silinen bir dosya bunlardan nasıl kurulur? Yazı bir disk erişiminin süresinden yola çıkıyor, blokların nasıl izlendiğini gösteriyor ve bir dosyayı açıp yazmanın kaç erişim istediğini sayıyor."
tags:
  - dosya-sistemi
  - inode
  - ayirma-yontemleri
  - disk
  - giris-cikis
content_hash: sha256:72b9d4de87092ec45badff7b2fe887013ba0891a9cf2756e3c19287db6eab1b0
classification_version: 1
classification_batch: 11
revised_at: "2026-12-24"
revision_note: "İndeksli ayırma küçük dosyada bitişikten yavaş değildir. FAT diskte durur. FFS diskteki düzeni de değiştirdi. fsync yarım kalan işi önlemez. Verilen disk süreleri SSD için geçmez."
---
## Diskin asıl işi

`bar` adında 12 KB'lık bir dosya yaratıp yazıyorsun. Diske üç blokluk veri gidecek. Okunan bloklar her sistem çağrısından sonra unutulsaydı diske kaç kez gidilirdi? Üç diyen, "bu üç blok artık `bar` adlı dosyanın" bilgisini unutmuş olur. O bilgi de bir yere yazılacak, yazılacağı yer de önce bulunacak.

Diskten yalnız "17. bloğu oku", "40. bloğu yaz" diye iş isteyebilirsin; 17. bloğun hangi dosyaya ait olduğunu **dosya sistemi (file system)** izler. Bu kayıtları yine diskte tutar, çünkü burada istenen **kalıcılıktır (persistence)**: makine kapansa da veri yerinde kalmalı, kime ait olduğu da bilinmelidir. Bunun, bellekteki veri yapılarında karşılaşmadığın bir sonucu var. Makine tam yazarken de kapanabilir ve diskte yarım kalmış bir kayıt bırakabilir.

Hangi kayıtlar diskte durur ve bir sistem çağrısı bu kayıtlara hangi sırayla iner?

## İki soyutlama: dosya ve dizin

**Dosya (file)** basitçe bir bayt dizisidir; okursun, yazarsın. İşletim sistemi içindekinin resim mi C kodu mu olduğunu bilmez ve bilmek istemez; sözü şudur: ne koyduysan onu geri alırsın. Her dosyanın bir de **düşük düzey adı** vardır, tarihsel nedenlerle **inode numarası (inode number, i-number)** denir ve kullanıcı bunu genellikle hiç görmez.

**Dizin (directory)** ayrı bir tür nesne sayılmaz; o da numarası olan bir dosyadır. Farkı, içeriğinin biçimli olmasıdır: (okunabilir ad, i-numarası) çiftlerinden oluşan bir listedir. Dizinleri dizinlerin içine koyarak bir ağaç kurulur; kökü UNIX'te `/`'dır ve `/foo/bar.txt` gibi bir mutlak yol adı bu ağaçta bir yürüyüştür. (Bellek yönetimindeki sayfa diziniyle yalnız adaştır.)

Demek ki bir dosyaya ait bilgi üç ayrı yerde durur. Adı, onu içeren dizindedir. Verisi, diskin veri bloklarındadır. Geri kalan her şey **inode** denen küçük bir kayıttadır: boyutu, sahibi, izinleri, zamanları, kaç adı olduğu ve bloklarının diskteki adresleri. Verinin kendisi değil de veri hakkındaki bilgi olduğu için bunlara **meta veri (metadata)** denir. inode'da bulunmayan şey dosyanın adıdır.

Numaradan inode'a gitmek bir çarpma işlemidir, çünkü disk baştan bölünmüştür. Ders kitabının 64 bloklu küçük örneğinde ilk blok **süper bloktur (superblock)**: dosya sisteminin tamamını tanıtır, inode tablosunun nerede başladığını da söyler. Sonraki iki blok hangi inode'ların ve hangi veri bloklarının dolu olduğunu tutan iki ayrı işaret tablosudur. Ardından beş blokluk **inode tablosu** gelir; eşit boylu inode'lar burada yan yana dizilidir. Kalan 56 blok veridir. Bloklar 4 KB, inode'lar 256 bayt olsun. Tablo 12 KB'ta başlar, 32 numaralı inode oradan 32 × 256 bayt = 8 KB ileridedir, yani diskin 20 KB'ında. Dizinin bir adın karşısına yalnız küçük bir sayı yazması bu yüzden yeter.

Kümeler makalesinin diliyle bir dizin bir fonksiyondur: ad → i-numarası. Ve bu fonksiyonun **birebir olması gerekmez.** `link()` sistem çağrısı var olan bir i-numarasına yeni bir ad bağlar; iki ad artık aynı dosyadır, kopya çıkarılmaz. Böyle eklenen ada **sabit bağlantı (hard link)** denir. Numara yalnız kendi dosya sisteminde anlamlı olduğu için sabit bağlantı başka bir dosya sistemine uzanamaz.

Silme çağrısının adı da bu yüzden `unlink()`'tir: silmek, adı i-numarasından koparmaktır. inode içinde bir **bağlantı sayacı (link count)** durur ve her koparmada bir azalır. inode ile veri bloklarının boş diye işaretlenmesi için iki koşul birden gerekir: sayaç sıfıra inmiş olmalı ve dosyayı açık tutan bir program kalmamalı. Bir program dosyayı okurken adını silersen program okumaya devam eder. Boş diye işaretlemek baytları silmek de değildir; blok başka bir dosyaya verilip üzerine yazılana kadar eski içerik orada durabilir. Silinmiş bir dosyanın bazen geri getirilebilmesi bundandır.

## Diskin fiziği: bir oran her şeyi yönetir

Dönen bir diskte veri, durmadan dönen bir plakanın üstündeki iç içe halkalarda durur. Halkaya **iz (track)**, izin eşit parçalarına **sektör (sector)** denir. Okuyup yazan **kafa (head)** bir kolun ucundadır. İki ayrı bekleme buradan doğar: önce kol doğru ize gider, sonra aradığın sektörün dönerek kafanın altına gelmesi beklenir. En son veri aktarılır.

```
T_G/Ç = T_iz + T_dönme + T_aktarım
```

İlk bileşenin İngilizce adı *seek time*'dır; bu seride "arama" ikili aramadan beri başka bir şey demek olduğu için ona **iz değiştirme süresi** diyorum. İkincisi **dönme gecikmesi (rotational delay)**, üçüncüsü **aktarım süresidir (transfer time)**.

Sayı koyalım. Dakikada 15.000 devir yapan bir sürücü bir turu 60.000 / 15.000 = 4 ms'de tamamlar. Aradığın sektör bazen hemen gelir, bazen neredeyse bütün bir tur beklersin; ortalaması yarım tur, 2 ms'dir. Bu sürücünün ortalama iz değiştirmesi de 4 ms, tepe aktarım hızı 125 MB/s'dir. Rastgele bir yerden 4 KB okumak: 4 + 2 + 0,03 = **6,03 ms**. Aynı sürücüden 100 MB'ı ardışık okumak: 4 + 2 + 800 = **806 ms**. Tabloda onun yanında, kapasite için yapılmış ikinci bir sürücü var: 7.200 devir, 9 ms iz değiştirme, 105 MB/s. Sürücülerin künyesi ders kitabından, süreler benim hesabım.

| Sürücü | Dönme gecikmesi | Rastgele 4 KB | Ardışık 100 MB | Hız oranı |
| --- | --- | --- | --- | --- |
| 15.000 devir | 2 ms | 6,03 ms, 0,65 MB/s | 806 ms, 124 MB/s | **192 kat** |
| 7.200 devir | 4,17 ms | 13,2 ms, 0,30 MB/s | 966 ms, 104 MB/s | **350 kat** |

192 nereden geliyor? Kol ve plaka yerine varana kadar geçen 6 ms'de birinci sürücü 0,75 MB aktarabilirdi; sen 4 KB aldın. Oran bu yüzden diskin bir sabiti değildir, her gidişte ne kadar okuduğuna bağlıdır. 64 KB'lık parçalarla okursan bir gidiş 6,5 ms sürer, hız 9,6 MB/s olur ve fark 13 kata iner. 1 MB'lık parçada gidiş 14 ms, hız 71 MB/s, fark 1,7 kattır. Yerine gitmenin bedelini ne kadar çok bayta bölersen bayt başına o kadar az ödersin.

Bundan sonraki kararların çoğu iki hedefe hizmet eder: diske daha az kez gitmek ve her gidişte daha çok bayt almak. Dengeli arama makalesinde RAM modelini bilinçli olarak terk edip **dış bellek modeline** geçmiştik: maliyet birimi komut değil, bloktur. Dönen disk bunu bir adım ileri götürür; bloklar arasında da fark vardır, **komşu bloklar ucuz, uzak bloklar pahalıdır.**

Bunun ilk sonucu işletim sisteminin isteklerin sırasına karışmasıdır. **Disk zamanlaması (disk scheduling)**, CPU zamanlama makalesindeki en kısa iş önce kuralının disk hâlidir. İşletim sistemi kafanın tam yerini görmez, ama blok numaralarına bakarak hangi isteğin yakında olduğunu kestirebilir. Saf "en yakın izi önce" kuralı (shortest seek time first, SSTF) aynı hastalığa yakalanır: kafanın bulunduğu bölgeye sürekli istek gelirse uzaktaki istekler **aç kalır.** Çözüm **asansör algoritmasıdır (elevator, SCAN)**: kafa diskin bir ucundan öbürüne süpürür ve yolda denk gelen isteği karşılar; bu turda geçilmiş bir ize gelen istek sıradaki tura kalır. Yeni gelenler kolun yönünü değiştiremediği için her istek en geç bir sonraki süpürmede karşılanır, açlık biter.

**En kısa konumlanma süresi önce (shortest positioning time first, SPTF)** kuralı iz değiştirmenin yanına dönmeyi de katar. Plakanın o anki açısını yalnız sürücü bildiği için bu kural sürücünün içinde çalışır. Her adımda en ucuz isteği seçtiğinden o da uzaktakini aç bırakabilir; iz değiştirme dönmeden çok uzunsa SSTF'ye göre kazancı da azdır.

Bu süreler dönen disk içindir. **SSD**'de (flaş bellekten yapılmış sürücü) kol da plaka da yoktur; tek bir küçük okuma onlarca mikrosaniye sürer. Ders kitabının ölçüm tablosunda dönen disk rastgele okumada 2 MB/s, ardışık okumada 223 MB/s verirken bir SSD 103 ve 421 MB/s veriyor: fark 110 kattan 4 kata iniyor. İstekler birlikte verilince rastgele okuma daha da hızlanır: 2022 tarihli bir SSD'nin veri sayfasında istekler tek tek verilince saniyede 22.000, yüzlercesi birlikte verilince 1,2 milyon rastgele okuma yazıyor. SSD'de blokları yan yana koymanın ve asansörün değeri büyük ölçüde düşer. inode, dizin ve boş yer kayıtları ise aynen gerekir.

## Ayırma yöntemleri: bir dosyanın blokları nerede?

Bir dosyaya disk bloğu vermeye **ayırma (allocation)** denir. Asıl tasarım sorusu, verilen blokların sonra nasıl bulunacağıdır. Üç klasik cevap var ve üçü de bağlı listeler makalesindeki takasın disk ölçeğindeki hâlidir: yan yana koyarsan her elemana doğrudan gidersin, zincirlersen kolayca büyürsün. Karşılaştırma adil olsun diye hepsinde dosyanın açık, inode'un bellekte olduğunu varsayalım; sayılan, ondan sonraki disk okumalarıdır.

**Bitişik ayırma (contiguous allocation)** dosyayı ardışık bloklara koyar. inode'da yalnızca başlangıç bloğu ve uzunluk durur. İstenen bloğun adresi bir toplamadır, rastgele erişim tek okumadır ve ardışık okuma diskin tepe hızına çıkar. Bedeli yerleştirmede ödenir: arkasındaki bloklar doluysa dosya yerinde büyüyemez, bütünüyle taşınması gerekir. Farklı boyda dosyalar gelip gittikçe disk **dış parçalanmaya** da uğrar: bellekteki bölütlerde olduğu gibi toplam boş yer yeter ama bir arada değildir.

**Bağlı ayırma (linked allocation)** her bloğun sonuna bir sonrakinin adresini koyar. Dosya serbestçe büyür ve dış parçalanma olmaz, çünkü nerede olursa olsun her boş blok iş görür. Buna karşılık dosyanın kendi blokları diske saçılabilir ve `k`'ıncı bloğu okumak için `k` bloğu okumak gerekir: 256 bloklu bir dosyada rastgele erişim ortalama (256 + 1) / 2 = **128,5** okuma eder.

Klasik çözüm işaretçileri veri bloklarından çıkarıp tek bir tabloda toplamaktır; adı **dosya ayırma tablosudur (file allocation table, FAT)**. Tablo diskte durur, kullanılan bölümü belleğe alınır. Zincir yine adım adım izlenir, ama her adım artık bir bellek okumasıdır; gereken girdiler bellekteyse rastgele erişim tek disk okumasına iner. Bedeli tablonun boyudur: 1 TB'lık diskte 4 KB'lık bloklar ve 4 baytlık girdilerle 1 GB eder. Bellekte bulunmayan bölümü yeni disk okuması demektir.

**İndeksli ayırma (indexed allocation)** blok adreslerini tek bir yerde, inode'da toplar. Adres inode'un içindeyse rastgele erişim bitişik ayırmadaki gibi tek okumadır. Büyük dosyanın adresleri inode'a sığmaz, bir kısmı ayrı bloklara yazılır ve araya giren her böyle blok bir okuma daha ekler. Dosya büyüyebilir, dış parçalanma yoktur. Şekil 1 üçünü aynı dosya üzerinde karşılaştırıyor.

![Aynı dosyanın dört bloğunu on blokluk disk şeridinde gösteren üç panel; inode bellekte, sayılan disk okumasıdır. Bitişik ayırmada inode baş 3, boy 4 der; D1–D4 yan yana. E başka dosyaların bloklarıdır: ikisi D4'ün hemen ardında, dosya yerinde büyüyemez; tek tek kalan boşluklar dış parçalanmadır. Rastgele: 1 okuma. Bağlı ayırmada ilk blok 1; D1 →4, D2 →7, D3 →9, D4 son. Rastgele: ortalama 2,5 okuma; FAT işaretçileri tek tabloda toplar, tablo bellekteyse 1 okuma. İndeksli ayırmada inode'daki dört işaretçi dağınık D1–D4'e iner. Rastgele: 1 okuma; büyük dosyada her dolaylı düzey bir okuma daha ekler.](assets/ayirma-yontemleri.svg "Şekil 1 — Aynı dosya, üç ayırma yöntemi: rastgele bir bloğa kaç disk okumasıyla varılır")

Yalnız rastgele erişime bakarsan indeksli ayırma bedelsiz görünür. Aynı dosyayı baştan sona okumak farkı ortaya çıkarır. 1 MB'lık dosya 256 bloktur. Birinci sürücüde bloklar yan yanaysa bir kez yerine gidilir ve iş 14 ms sürer. Dağınıksa her blok ayrı bir gidiştir: 256 × 6,03 ms = 1,54 s, yani 110 kat. Bloğun adresini hemen bilmek, kolu oraya gitmekten kurtarmaz.

| Yöntem | Rastgele bir blok (n bloklu dosya) | Baştan sona 1 MB | Dosya büyürken |
| --- | --- | --- | --- |
| Bitişik | 1 okuma | 14 ms | arkası doluysa taşınır |
| Bağlı | ortalama (n + 1) / 2 okuma | dağınıksa 1,54 s | her boş blok yeter |
| FAT (tablo bellekte) | 1 okuma | dağınıksa 1,54 s | her boş blok yeter |
| İndeksli | 1 okuma, her dolaylı düzeyde bir fazla | dağınıksa 1,55 s | her boş blok yeter |

Seçim bu yüzden iş yüküne bağlıdır. Boyu baştan belli olan dosyada bitişik ayırma en az disk işini ister; dosya baştan sona da ortasından da okunsa bu değişmez. Yalnız büyüyen ve hep baştan sona okunan dosyaya bağlı ayırma da yeter. Dosya hem büyüyor hem ortasından okunuyorsa adreslerin tek yerde toplanması gerekir. Genel amaçlı bir dosya sistemi hangisiyle karşılaşacağını bilemez ve ikisini birleştirir: adresleri inode'da tutar, blokları da olabildiğince yan yana koyar.

## inode: dengesiz bir ağaç ve azami dosya boyutu

inode'un tamamı sabit boyutludur, tipik olarak 128 ya da 256 bayttır; numaradan adrese tek çarpmayla gidebilmek bunu gerektirir. O hâlde içine sığacak adres sayısı da bellidir. Büyük dosya nasıl yazılır?

Cevap **dolaylı işaretçidir (indirect pointer)**: veri bloğunu değil, işaretçi dolu bir bloğu gösterir. 4 KB'lık blok ve 4 baytlık adresle bir dolaylı blok **1024** işaretçi taşır. 12 doğrudan işaretçi **48 KB**'a yeter; bir tekli dolaylı blok eklenince (12 + 1024) × 4 KB = **4.144 KB**; çiftli dolaylı blok 1024² blok daha getirir ve tavan **4,004 GB** olur; üçlü dolaylı blokla yaklaşık **4 TB**'a çıkar. Bu düzene **çok düzeyli indeks (multi-level index)** denir. 4 TB, adres sayısının izin verdiği tavandır; gerçek bir dosya sistemi başka bir alanı dar olduğu için daha erken durabilir. Şekil 2 dallanmayı ve toplamları gösteriyor.

![Üstte inode'un adres alanları, altta hesap kutusu. 12 doğrudan adres veri bloğuna gider: 12 veri bloğu. Tekli dolaylı, içinde 1024 adres olan bir bloğa, oradan veri bloklarına dallanır: 1024 veri bloğu. Çiftli dolaylıda araya bir dallanma daha girer: 1024 × 1024 veri bloğu. Üçlü dolaylı aynı yapının bir düzey daha derinidir: 1024 × 1024 × 1024 veri bloğu. Çizilen üç ok, 1024 oku temsil eder. Kutudaki toplamlar: 48 KB, 4.144 KB, 4,004 GB, yaklaşık 4 TB. Altta: ağaç bilerek dengesizdir, dosyaların çoğu doğrudan adreslere sığar; 1 GB'lık dosyada dolaylı blokların maliyeti 257 blok, veri hacminin yaklaşık %0,1'i.](assets/inode-dolayli-blok.svg "Şekil 2 — inode bilerek dengesiz bir ağaçtır: küçük dosya ucuz, büyük dosya mümkün")

Neden dengesiz bir ağaç? Çünkü **çoğu dosya küçüktür**, ama baytların çoğu birkaç büyük dosyadadır. Microsoft'taki 857 masaüstü dosya sisteminde 2009'da yapılan ölçümde ortanca dosya 4 KB'dı ve yazarlar bu değerin 1981'den beri pek değişmediğini söylüyor. Ortanca dosya 48 KB'lık doğrudan adreslere rahatça sığar.

Küçük dosya hiç dolaylı blok ödemez; büyük dosya öder, ama oranı küçüktür. 1 GB'lık bir dosyada 262.144 veri bloğu için 256 tekli dolaylı blok artı bir çiftli dolaylı blok, yani **257 blok** gerekir: veri hacminin yaklaşık **yüzde 0,1**'i. Bu büyük dosyada dengeli iki düzeyli bir ağaç da aynı bedeli öderdi (256 yaprak dolaylı blok + 1 kök = 257 blok). Dengesizliğin kazancı küçük dosyadadır: sabit derinlikli dengeli bir ağaç 2 KB'lık bir dosyaya da iki dolaylı blok ve iki ek okuma ödetirdi.

Yan yana duran bloklar için her bloğun adresini ayrı ayrı yazmak israftır. **Uzam (extent)** bunun yerine "şu adresten başlayarak şu kadar blok" der. XFS ile ext4 bunu kullanır. ext4'te bir uzam en çok 32.768 blok, yani 4 KB'lık bloklarla 128 MB anlatır; 1 GB'lık dosya yan yana duruyorsa 257 dolaylı blok yerine 8 kayıt yeter. Kazanç bitişikliğe bağlıdır. Disk dolup boş alan ufalandığında her küçük parça ayrı bir uzam ister ve kayıt sayısı yeniden büyür; işaretçi ise her bloğu istediği yere koyabilir.

## Dizinler, boş alan ve yerellik

Dizin diskte nasıl durur? Basit dosya sistemlerinde bir dizin **özel bir dosyadır**: kendi inode'u vardır, tür alanı "dizin" der ve veri blokları girdi listesini taşır. Her girdide i-numarası, kayıt uzunluğu, ad uzunluğu ve adın kendisi vardır; ayrıca her dizinde kendisini gösteren `.` ve üst dizini gösteren `..` girdileri durur. Bir dosya silindiğinde ortada boşluk kalır ve kayıt uzunluğu alanı bu yüzden vardır: sonraki bir girdi eski, daha büyük bir kaydın yerine oturabilir.

Doğrusal liste küçük dizinlerde iyidir ve ölçümlere göre dizinlerin çoğu gerçekten küçüktür. On binlerce girdili bir dizinde ise her dosya yaratma işlemi, adın daha önce kullanılmadığını doğrulamak için dizinin bütün bloklarını okur. XFS dizinleri bu yüzden diskte **B-ağacı** biçiminde tutar: kökten yaprağa giden birkaç blok yeter. Dengeli arama makalesinde B-ağacını disk için kuran hesap burada da aynen geçerlidir.

Boş alan iki klasik yapıdan biriyle izlenir. **Boş liste (free list)**, ilk boş bloğu gösterir, o blok bir sonrakini gösterir. **Bit eşlemi (bitmap)** her blok için bir bit tutar: 0 boş, 1 dolu. inode'lar için de ayrı bir bit eşlemi vardır; disk düzenindeki iki işaret tablosu bunlardır. 4 KB'lık tek bir bit eşlemi 32.768 nesneyi izler ve 1 TB'lık bir diskin bütün 4 KB'lık blokları için gereken bit eşlemi 32 MB, yani diskin **yüzde 0,003**'ü. Ucuz olmasının yanında bir üstünlüğü daha vardır: bir sıra hâlinde duran boş bloklar bit eşleminde **görünür.** ext2 ve ext3 gibi dosya sistemleri yeni bir dosyaya yer ayırırken ardışık boş bloklar, söz gelimi sekiz tane, arar; böylece dosyanın bir kısmı diskte bitişik olur.

Aynı düşüncenin büyük ölçekli hâli Berkeley'in hızlı dosya sistemidir (Fast File System, FFS). Eski UNIX dosya sistemi diski rastgele erişimli bir bellek gibi kullanıyordu ve dosyaların blokları zamanla saçılıyordu. FFS'in 1984 tarihli makalesine göre eski sistem disk bant genişliğinin yalnızca **yüzde 2**'sini verebiliyordu. FFS'te programların gördüğü arayüz aynı kaldı, diskteki düzen değişti. Disk, kolun az oynayarak ulaştığı komşu iz kümelerine, yani **silindir gruplarına (cylinder group)** bölündü ve her grup kendi inode'larını ve bit eşlemini aldı. Bir dizindeki dosyaların inode'ları ile blokları olabildiğince aynı gruba kondu; yalnız çok büyük dosyalar, bir grubu tek başına doldurmasın diye gruplara bölündü. Bloklar da en az 4 KB'a büyütüldü. Makaledeki ölçümlerin en iyisinde okuma hızı bant genişliğinin yüzde 47'sine çıktı.

## Erişim yolu: bir dosyayı açmak gerçekte kaça mal olur

Şimdi düzeneği çalıştıralım. Saymayı kolaylaştıran bir model kuralım: bir sistem çağrısı okuduğu bloğu kendi işi bitene kadar elinde tutuyor, çağrı bitince süper blok dışında her şey unutuluyor. Her dizin tek bloğa sığıyor, dosyanın blok adresleri inode'un içinde, program da dosyayı çağrı başına bir blok okuyup yazıyor.

`/foo/bar` dosyası açılırken dosya sisteminin elinde yalnızca yol adı vardır ve i-numarasını bulması gerekir. Kök dizini gösteren bir üst dizin olmadığı için onun i-numarası baştan bilinmelidir; çoğu UNIX dosya sisteminde 2'dir. Dosya sistemi kökün inode'unu okur, veri bloğundan `foo`'nun i-numarasını bulur, `foo`'nun inode'unu okur, veri bloğundan `bar`'ın i-numarasını bulur, `bar`'ın inode'unu okur. **Beş okuma**, ve yol adına bir dizin eklemek maliyeti iki okuma artırır.

Sonra her blok okuması üç erişim eder: inode'u oku, veriyi oku, erişim zamanını yaz. inode'un her blokta yeniden okunması modelin sonucudur: her blok ayrı bir çağrıyla okunuyor ve arada hiçbir şey tutulmuyor. (Linux erişim zamanını varsayılan ayarda her okumada yazmaz, çok daha seyrek yazar.) 12 KB'lık bir dosyayı açıp okumak böylece 5 + 3 × 3 = **14 erişim** tutar. Bit eşlemine hiç bakılmaz, çünkü okuma yer ayırmaz.

Yazma tarafını pahalı yapan da yer ayırmaktır. `/foo/bar`'ı sıfırdan yaratıp 12 KB yazalım:

- **Yolu yürümek:** kökün inode'u ve verisi, `foo`'nun inode'u ve verisi. 4 okuma.
- **Dosyayı yaratmak:** inode bit eşlemini oku ve yaz (boş bir numara bul, dolu işaretle), `foo`'nun verisine yeni girdiyi yaz, `bar`'ın inode'unu oku ve yaz, `foo`'nun inode'unu yaz. 6 erişim. inode bir bloktan küçük olduğu için içinde durduğu blok önce okunur, sonra geri yazılır. `foo`'nun verisi ile inode'unu aynı çağrı yolu yürürken okumuştu, onlar yalnız yazılır.
- **Her yeni blok:** veri bit eşlemini oku ve yaz, `bar`'ın inode'unu oku ve yaz, veriyi yaz. 5 erişim, üç blok için 15.

Toplam 4 + 6 + 15 = **25 disk erişimi.** Yalnız üçü verinin kendisidir. Birinci sürücüde her biri yaklaşık 6 ms'dir, yani 12 KB için 0,15 saniye; bu hızla saniyede altı yedi dosya yaratabilirsin. Aynı 12 KB tek parça hâlinde 6,1 ms'de yazılırdı. `/1/2/.../100/file.txt` gibi bir yolu yalnız açmak ise 203 okuma, 1,2 saniyedir.

## Önbellek, tampon ve dayanıklılık

Okunan blok bellekte kalırsa bu sayılar çöker. 12 KB'lık dosyayı açıp okumak 14 erişim yerine 8 okuma olur (beşi yol, üçü veri) ve aynı dosyanın ikinci açılışı çoğunlukla diske hiç gitmez.

Erken dosya sistemleri bunun için sabit boyutlu bir blok önbelleği ayırıyordu, genellikle belleğin yüzde 10'unu. Sorun açıktır: dosya sistemi o belleğe ihtiyaç duymadığında boşa gider. Modern sistemler **birleşik sayfa önbelleğini (unified page cache)** kullanır; sanal bellek sayfalarıyla dosya sistemi sayfaları aynı tampon havuzundadır ve bölüşüm devingen yapılır. Yer dolunca kimin çıkacağı sorusu, sanal bellek makalesinde LRU ve akrabalarıyla tartıştığımız sorunun aynısıdır.

Yazma tarafı simetrik değildir. Bir kez okunan blok bellekte kaldıkça diske yeniden gidilmez; kaçınılmaz olan yalnız ilk okumadır. Yazmanın ise kalıcı olabilmesi için er geç diske gitmesi gerekir. Yine de **yazma tamponlamanın (write buffering)**, yani yazmaları bir süre bellekte bekletmenin üç kazancı vardır. Birden çok güncelleme tek erişimde birleşir: 25 erişimin 13'ü yazmaydı, ama en çok 8 ayrı bloğa gidiyordu; `bar`'ın inode'u tek başına dört kez yazılıyordu. Bekleyen istek çoğaldıkça disk zamanlaması yakın olanları arka arkaya koyabilir ve kol daha az dolaşır. Bazı yazmalar da hiç yapılmaz: bir program dosya yaratıp hemen siliyorsa diske hiçbir şey gitmez. Çoğu sistem yazmaları **beş ile otuz saniye** arasında bekletir.

Bu bir takastır ve adı **dayanıklılık/başarım takasıdır (durability/performance trade-off)**: bekletilen yazma, çökme anında kaybolur. Tarayıcının indirdiği son birkaç görüntüyü kaybetmek katlanılabilir, müşteriye "yatırıldı" denmiş parayı kaybetmek değildir. Veritabanları bu takası reddedip `fsync()` çağırır ya da önbelleği atlayan doğrudan bir arayüz kullanır. `fsync()`, bir dosyanın bekleyen yazmalarını diske gönderir ve aygıt tamamlandığını bildirene kadar programı bekletir. Ad dosyada değil dizinde durduğu için, yeni yaratılmış bir dosyanın adını güvenceye almak dizine de ayrıca `fsync()` ister.

`fsync()` yazılanın indiğini garanti eder, işin yarıda kalmayacağını etmez. `/foo/bar`'a bir blok eklemek üç ayrı bloğa yazar: inode, bit eşlemi, veri. inode yazılıp bit eşlemi yazılmadan elektrik giderse `bar`'ın gösterdiği blok boş görünür ve başka bir dosyaya da verilebilir. Yalnız bit eşlemi yazılmışsa blok dolu görünür ama kimsenin değildir. Eski çare, açılışta bütün diski tarayıp kayıtları birbiriyle uzlaştırmaktır (*fsck*); disk büyüdükçe tarama da uzar. Yaygın çare **günlüklemedir (journaling)**: yapılacak değişiklik önce diskteki ayrı bir günlüğe yazılır ve sonuna bir bitiş işareti konur. Çökmeden sonra bütün diske değil yalnız günlüğe bakılır: işareti olan kayıt yeniden uygulanır, işareti olmayan atılır.

## Aygıttan sürücüye: giriş/çıkış

Bütün bunların altında donanımla konuşan bir katman var. Soyut bir aygıtın arayüzü üç yazmaçtır: **durum**, **komut** ve **veri**. Klasik protokol dört adımdır: aygıt meşgul olmayana kadar durum yazmacını oku, veriyi yaz, komutu yaz, bitene kadar durumu yine oku. Bu bekleme biçiminin adı **yoklamadır (polling)** ve israfı açıktır: işlemci, yavaş bir aygıtı beklerken hiçbir şey yapmaz.

Beklemenin çözümü tanıdık: **kesme.** İstek verilir, süreç uyutulur, işlemci başka bir sürece geçer; aygıt işini bitirince kesme doğurur ve **kesme işleyicisi** bekleyen süreci uyandırır. Böylece hesaplama ile giriş/çıkış örtüşür. Ama kesme her zaman daha iyi değildir. Aygıt çok hızlıysa ilk yoklamada zaten bitmiş olur ve iki bağlam anahtarı ödemek zarardır. Ağ kartından gelen her paket ayrı bir kesme doğuruyorsa ve kesmeleri işlemek işlemcinin bütün zamanını alıyorsa kullanıcı koduna hiç sıra gelmez. Bu çöküşün adı kilitlenme makalesinde tanıştığımız *livelock*'tur ve çaresi bir süre yoklamaya dönmektir.

Kesme beklemeyi kaldırır, taşımayı kaldırmaz. "Veriyi yaz" adımında 4 KB'lık bloğu aygıta yine işlemci kopyalar; 4 baytlık sözcüklerle 1.024 ayrı kopya eder. Bu işi **doğrudan bellek erişimi (direct memory access, DMA)** denetleyicisi üstlenir: işletim sistemi ona verinin nerede olduğunu, ne kadar olduğunu ve hangi aygıta gideceğini söyler, denetleyici kopyayı kendi yapar ve bitince kesme doğurur.

Son katman bir soyutlamadır. Dosya sistemi SCSI mi SATA mı bilmek zorunda kalmasın diye aygıta özgü her ayrıntı bir **aygıt sürücüsüne (device driver)** kapatılır ve üstündeki **genel blok katmanı** herkese aynı "şu bloğu oku/yaz" arayüzünü sunar. Bağlı listeler makalesindeki arayüz/temsil ayrımının çok daha büyük ölçekli bir örneğidir. Bedeli de vardır: SCSI'nin zengin hata bilgisi genel arayüzden geçemez ve üst katmanlar tek bir genel hata kodu görür. Aygıt çeşidi çok olduğu için bu katman büyüktür: 2001'de yapılan bir ölçümde Linux çekirdeğinin kaynak kodunun yaklaşık **yüzde 70**'i aygıt sürücüsüydü.

## Mülakatta nasıl görünür

Dosya sistemi sorusu çoğu zaman bir sayım ister: kaç blok, kaç erişim, hangi tavan. Sayıyı ezberden değil üç soruyla çıkar. Diskte hangi yapılar var (süper blok, bit eşlemleri, inode tablosu, veri bölgesi)? İşlem bunlara hangi sırayla iniyor? Hangileri zaten bellekte?

**Erişim saymak.** `/a/b/c.txt` dosyasının sonuna yeni bir blok ekleniyor. Yukarıdaki modelle, yani çağrılar arasında hiçbir blok tutulmadan, yolu yürümek kök, `a` ve `b` için ikişer okuma, `c.txt`'nin inode'u için bir okuma eder: 7. Yeni bloğun adresi inode'a sığıyorsa eklemek beş erişim ister, toplam 12. Önbellek boş başlayıp okuduğunu tutuyorsa inode ikinci kez okunmaz: 11. Dosya zaten açık ve inode'un bulunduğu blok bellekteyse yol da inode okuması da düşer. Geriye bit eşlemini oku, bit eşlemini yaz, inode'u yaz, veriyi yaz kalır: 4. Aynı sorunun birden çok doğru cevabı olduğu için kâğıda önce varsayımını yaz.

**Tavanı bulmak ve sınamak.** Blok 8 KB'a çıksın, adres 4 bayt kalsın, inode'da yine 12 doğrudan ve birer tekli, çiftli, üçlü dolaylı işaretçi olsun. Bir dolaylı blok artık 8.192 / 4 = 2.048 adres taşır. Doğrudan adresler 96 KB, tekli 16 MB, çiftli 32 GB, üçlü 64 TB getirir. Blok iki katına çıkınca üçlü dolaylının payı 2⁴ = 16 kat büyüdü, çünkü üç düzeyin her biri ve bloğun kendisi ikiye katlandı. Ama cevap 64 TB değildir: 4 baytlık bir adres en çok 2³² bloğu ayırt eder, bu da 2³² × 8 KB = 32 TB'tır. Sınırı ağaç değil adresin genişliği koyar. 4 KB'lık blokta aynı denetim 16 TB verir ve 4 TB'lık tavana dokunmaz.

### Sırada ne var

inode'un içinde izinlerin de durduğunu söyledik, ama onlara kimin, ne zaman baktığını söylemedik: bu dosyayı kim okuyabilir, kim yazabilir, kim çalıştırabilir? Sıradaki makale koruma ve güvenliğe bu soruyla giriyor.

## Kaynakça

- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 39: Interlude: Files and Directories — dosyanın bir bayt dizisi olması; inode numarası; dizinin (okunabilir ad, düşük düzey ad) çiftleri ve dizin ağacı; `link()`, `unlink()` ve bağlantı sayacı; i-numarasının yalnız kendi dosya sisteminde tekil olması. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 40: File System Implementation — 64 blokluk örnek disk düzeni ve i-numarasından adres hesabı; inode'un boyu ve alanları; dolaylı işaretçiler ve dengesiz ağaç; uzam karşılaştırması; dizin girdisinin biçimi; bit eşlemi, boş liste ve ardışık blok araması; açma, okuma, yazma ve yaratma erişimlerinin sayımı; sabit önbellekten birleşik sayfa önbelleğine geçiş, yazma tamponlama ve dayanıklılık takası. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf)
- The Open Group. *POSIX.1-2024: unlink* — dosyanın yerinin, bağlantı sayısı sıfıra inince ve dosyayı açık tutan süreç kalmayınca serbest bırakılması. [Bağlantı](https://pubs.opengroup.org/onlinepubs/9799919799/functions/unlink.html)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 37: Hard Disk Drives — plaka, iz ve kol; süre eşitliği; iki sürücünün künyesi (15.000 devir, 4 ms, 125 MB/s; 7.200 devir, 9 ms, 105 MB/s) ve rastgele/ardışık farkının "neredeyse 200 kat" ile "300 kattan fazla" olması; SSTF, asansör ve SPTF, SPTF'nin sürücünün içinde çalışması. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 44: Flash-based SSDs — flaş okumasının konumdan bağımsız olarak onlarca mikrosaniye sürmesi; Şekil 44.4'te Samsung 840 Pro (103 ve 421 MB/s) ile Savvio 15K.3 diskinin (2 ve 223 MB/s) rastgele ve ardışık okuma hızları. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf)
- Samsung. *NVMe SSD 990 PRO Data Sheet*, Ekim 2022 — 1 TB'lık modelde kuyruk derinliği 1 iken saniyede 22.000, derinlik 32 ve 16 iş parçacığıyla 1.200.000 rastgele okuma (en çok değerleri). [Bağlantı](https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_NVMe_SSD_990_PRO_Datasheet_Rev.1.0.pdf)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts*, onuncu baskı — konunun ders kitabı karşılığı: 11.1–11.3 disk yapısı ve zamanlaması, Chapter 12 I/O Systems, Chapter 13 File-System Interface, Chapter 14 File-System Implementation. Bitişik, bağlı ve indeksli ayırma adlandırması 14.4'ün konusudur. John Wiley & Sons. [Bağlantı](https://www.os-book.com/OS10/index.html)
- Microsoft. *FAT32 File System Specification*, Sürüm 1.03 — FAT'in diskteki dört bölgeden biri olması. [Bağlantı](https://download.microsoft.com/download/1/6/1/161ba512-40e2-4cc9-843a-923143f3456c/fatgen103.doc)
- Meyer, D. T. & Bolosky, W. J. "A Study of Practical Deduplication." *FAST 2011* — 857 masaüstü dosya sisteminde ortanca dosya boyunun 4 KB olması ve 1981'den beri tutarlı kalması. USENIX. [Bağlantı](https://www.usenix.org/legacy/event/fast11/tech/full_papers/Meyer.pdf)
- The Linux Kernel documentation. *ext4 Data Structures: The Contents of inode.i_block* — bir uzamın en çok 32.768 blok anlatması. [Bağlantı](https://docs.kernel.org/filesystems/ext4/ifork.html)
- Sweeney, A. ve diğerleri. "Scalability in the XFS File System." *USENIX 1996* — dizinlerin diskte B+ ağacıyla tutulması. USENIX. [Bağlantı](https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/sweeney.txt)
- McKusick, M. K., Joy, W. N., Leffler, S. J. & Fabry, R. S. "A Fast File System for UNIX." *ACM Transactions on Computer Systems* 2(3), 1984 — eski sistemin bant genişliğinin yüzde 2'sini vermesi; silindir grupları, grup başına bit eşlemi, 4096 baytlık blok; yeni sistemde yüzde 47'ye varan okuma. [Bağlantı](https://dsf.berkeley.edu/cs262/FFS.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 41: Locality and The Fast File System — eski sistemin diski rastgele erişimli bellek gibi kullanması; diskteki yapıların değişip arayüzün aynı kalması. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-ffs.pdf)
- Linux man-pages. *mount(8)* — `relatime` varsayılanıyla erişim zamanının ne zaman yazıldığı. [Bağlantı](https://man7.org/linux/man-pages/man8/mount.8.html)
- Linux man-pages. *fsync(2)* — çağrının aygıt aktarımın bittiğini bildirene kadar beklemesi ve dizin girdisi için ayrıca çağrılması gereği. [Bağlantı](https://man7.org/linux/man-pages/man2/fsync.2.html)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 42: Crash Consistency: FSCK and Journaling — bir blok eklerken inode, bit eşlemi ve veriden yalnız bir kısmının yazılmasının sonuçları; *fsck* ve günlükleme. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-journaling.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 36: I/O Devices — durum/komut/veri yazmaçları ve dört adımlı protokol; yoklama, kesme ve *livelock*; DMA; aygıt sürücüsü, genel blok katmanı ve kaybolan hata bilgisi. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf)
- Chou, A. ve diğerleri. "An Empirical Study of Operating Systems Errors." *SOSP 2001* — Linux çekirdek kodunun yaklaşık yüzde 70'inin sürücü olması. ACM. [Bağlantı](https://pdos.csail.mit.edu/archive/6.097/readings/osbugs.pdf)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE322 — Operating Systems* — katalog tanımındaki "File system structures, allocation methods, directory implementation. I/O interfaces, secondary storage structure" ifadesi. Boğaziçi Üniversitesi. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe322/)
