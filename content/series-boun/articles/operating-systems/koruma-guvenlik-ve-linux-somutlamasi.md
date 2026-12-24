---
article_id: article_bddae659-cf24-4e95-8ee4-bb58bd68f65c
title: "Koruma, Güvenlik ve Linux Somutlaması"
slug: koruma-guvenlik-ve-linux-somutlamasi
category: operating-systems
level: advanced
reading_order: 35
summary: "Bir dosyayı kimin okuyabileceği bilgisayarda nerede yazılıdır ve çekirdek buna ne zaman bakar? Yazı, üç kişilik küçük bir izin tablosunu Linux'un dokuz izin bitine ve open() çağrısına kadar izliyor; kolaylıkların bedelini de gösteriyor."
tags:
  - koruma
  - guvenlik
  - erisim-matrisi
  - yetenekler
  - linux
content_hash: sha256:8b94ff9a3f0852e880a1962a4e7af1d5f540fbc4a68eac24c70c61e29c863d0a
classification_version: 1
classification_batch: 11
revised_at: "2026-12-24"
revision_note: "Dokuz bitin sınırı için verilen örnek yanlıştı, değişti. Açık dosyada kaydın hangi iş için açıldığına da bakılır; tuz tek kullanıcının zayıf parolasını korumaz."
---
## İki farklı "güvenlik"

Ayşe `rapor` dosyasını Barış'la paylaşıyor. Barış saat 10.00'da dosyayı okumak için açıyor. Ayşe 10.05'te fikrini değiştirip Barış'ın iznini kaldırıyor, ama Barış'ın programı okumayı sürdürüyor. Linux'ta bu bir arıza sayılmaz, beklenen davranıştır. Nedenini görmek için iznin nerede yazılı durduğunu ve çekirdeğin ona ne zaman baktığını bilmek gerekiyor.

Önce sözcük. Klasik eşzamanlılık problemleri yazısındaki **güvenlik özelliği (safety property)** "kötü bir şey asla olmaz" diyordu; bankacının güvenli durumu da aynı ailedendi. Orada karşımızda yalnız talihsiz bir çizelge vardı. Buradaki **güvenlik (security)**, sistemi kasten bozmaya çalışan bir **saldırgan** varken de sistemin verdiği sözleri tutmasıdır.

Saldırganın varlığı hesabı değiştirir. Milyonda bir olasılıkla kötü biten bir yarış düşün. Günde bir kez denk geliyorsa bir yılda bozulma olasılığı %0,04'tür. Aynı yarışı saniyede bin kez deneyen saldırgan ise bir saat içinde %97 olasılıkla başarır (kendi hesabım; denemeler birbirinden bağımsız sayıldı). "Nadiren olur" bir arızaya karşı yetebilir. Saldırıya karşı değişmezin, saldırganın seçebileceği her çizelgede ve her girdide tutması gerekir.

İkinci bir ayrım da korumayla güvenlik arasında. **Koruma (protection)** sistemin içindeki bir sorudur: hangi özne hangi nesneye hangi kipte erişebilir? Güvenlik dışarı bakar: saldırgan kim, neyi deneyebilir? Bu ikinci sorunun cevabına **tehdit modeli (threat model)** denir. Koruma, güvenliği sağlayan düzeneklerden biridir ve tek başına yetmez. Kusursuz kurulmuş izinler, çalınmış bir parolayla Ayşe'nin adına giren kişiyi durdurmaz.

Güvenliğin üç klasik hedefi vardır. **Gizlilik (confidentiality)**: gizli kalması gereken bilgi öğrenilemesin. **Bütünlük (integrity)**: belirli bir durumda olması gereken şey izinsiz değiştirilemesin. **Kullanılabilirlik (availability)**: kullanıma açık olması gereken hizmet engellenemesin. Bu üçüncüsünü başka Türkçe kaynaklarda "erişilebilirlik" diye de görürsün; bu seride o sözcük graflardaki *reachability* için ayrıldı.

## Koruma alanı: ayrıcalık düzeyinin genelleşmesi

İşletim sistemi yazısında iki ayrıcalık düzeyi vardı: kullanıcı kipi ve çekirdek kipi. Bu ikili, Ayşe'nin süreciyle Barış'ınkini ayıramaz; ikisi de kullanıcı kipindedir ama aynı dosyalara dokunamamaları gerekir. Genel hâli **koruma alanıdır (protection domain)**: bir alan, (nesne, o nesne üzerindeki haklar) çiftlerinden oluşan bir kümedir ve her süreç bir alanda çalışır. İki kip, bu düzenin yalnız iki alanı olan hâlidir.

Donanım ikiden çok düzey de sunabilir. Bunlar **koruma halkaları (protection rings)** diye iç içe dizilir: içteki halka dıştakinin yapabildiği her şeyi yapar, içeri yalnız belirli kapılardan girilir. Sistem çağrısını başlatan tuzak böyle bir kapıdır. Fazladan düzeyi isteyen örnek, tek makinede birkaç işletim sistemini birden çalıştıran hipervizördür (hypervisor); çalıştırdığı çekirdeklerden daha yetkili olması gerekir.

Bir alana hangi haklar konmalı? Saltzer ve Schroeder 1975'te sekiz tasarım ilkesi sıraladı; bu yazı dördüne dayanıyor.

- **En az ayrıcalık (least privilege)**: her özneye işini görecek en küçük yetki verilir. Böylece ele geçirilen bir program ancak kendi yetkisi kadar zarar verebilir.
- **Güvenli varsayılan (fail-safe defaults)**: izin yazılmamışsa cevap hayırdır. Unutulan bir izin birini dışarıda bırakır ve çabuk fark edilir; yasaklar yazılsaydı unutulan bir yasak sessizce açık kalırdı.
- **Tam aracılık (complete mediation)**: her nesneye her erişim denetlenir.
- **Düzenek ekonomisi (economy of mechanism)**: korumayı taşıyan kod küçük ve basit tutulur. Monolitik çekirdekte yüklenen sürücüler çekirdek ayrıcalığıyla çalışır ve birindeki hata bütün denetimleri aşabilir. 2001 tarihli bir araştırma, sürücülerdeki hata oranını bazı hata türlerinde çekirdeğin geri kalanının üç ila yedi katı buldu. Mikroçekirdeğin sürücüleri dışarı taşıma isteğinin güvenlik tarafı budur.

Kalan dördü şöyle: saldırganın tasarımı bildiğini varsay (açık tasarım), kritik işte birden çok kanıt iste (ayrıcalık ayrımı), özneler ortak yapı paylaşmasın (en az ortak düzenek; her sürecin kendi sayfa tablosu buna örnektir), düzenek kolay kullanılsın ki insanlar çevresinden dolaşmasın (kabul edilebilirlik).

Süreç bazen başka bir alana geçmek zorundadır. Barış parolasını değiştirirken çalıştırdığı program, Barış'ın yazamadığı bir dosyaya yazmalıdır. UNIX bunu **setuid** bitiyle çözer: biti açık bir program çalıştırılınca süreç, program dosyasının sahibinin haklarını alır. Parola programının sahibi, süper kullanıcı `root`tur. Barış'ın başlattığı süreç bu yüzden dosya açarken `root` gibi denetlenir ve program bitince bu hak da biter. Sürecin artık iki kimliği vardır: onu başlatan ve haklarını kullandığı. Denetimde sayılan ikincisine **etkin kimlik (effective user ID)** denir. Biti yalnız dosyanın sahibi ya da `root` koyabildiği için kimse elinde olmayan bir hakkı dağıtamaz.

Yetkinin böyle artmasına **ayrıcalık yükseltme (privilege escalation)** denir. Saldırgan da aynı yolu arar: sınırlı bir hesabı ele geçirince ilk işi yetkisini büyütmektir. Setuid'li bir programdaki hata, `root` adına çalışan bir hatadır.

Tam aracılık pahalı bir ilkedir. Her bellek erişiminde işletim sisteminin kodu çalışsaydı makine kullanılamaz hâle gelirdi. Sanal bellek bu işi donanıma devreder: işletim sistemi sayfa tablosunu kurar, adres çevirisini yapan donanım (MMU) her erişimde tablodaki koruma bitlerine kendisi bakar. İlke "her erişimde denetle" der, düzenek onu ucuza yürütür. Dosya izinlerinde böyle bir donanım yoktur ve orada ilkeden ödün verilir.

## Erişim matrisi

Kimin neye ne yapabildiği tek bir tabloya yazılabilir. Satırlar **özneler (subjects)**, yani kullanıcılar ya da onların süreçleri; sütunlar **nesneler (objects)**; hücreler hak kümeleridir. Buna **erişim matrisi (access matrix)** denir. Bir satırın tamamı o öznenin koruma alanıdır: aşağıdaki şekilde Barış'ın alanı, rapor için oku ve yazıcı için yazdır. Setuid'li bir program çalışırken süreç başka bir satırın haklarını kullanır.

Tablo zamanla değişir. Ayşe `rapor`un sahibidir ve sahiplik, o sütunu değiştirme hakkıdır. İzinleri değiştiren `chmod` komutu bu hakkın kullanımıdır; Barış'ın aynı dosyada `chmod` denemesi reddedilir.

Bu tabloyu bütün hâlinde saklamak kötü bir fikirdir. Bin kullanıcı ve bir milyon dosyada 10⁹ hücre vardır. Hücre başına üç bit (oku, yaz, çalıştır) 3 × 10⁹ bit, yani 375.000.000 bayt eder; 1 MB'yi 2²⁰ bayt sayarsan 357,6 MB. Diske sığar, ama her yeni kullanıcı bir milyon hücre daha ekler ve aranan hücre dosyadan uzakta durduğu için her denetim ayrı bir okuma ister.

Hücrelerin çoğunu yazmak da gerekmez. Birkaç kişiye açık bir dosyanın sütununda yalnız dolu hücreleri yazarsın; güvenli varsayılan gereği yazılmayan hak yoktur. Herkese açık bir dosyada ise sütun baştan sona doludur, ama bin ad yerine "geri kalan herkes" diye tek satır yeter.

Dolu hücreleri (özne, nesne, hak) üçlülerinden oluşan tek bir listede tutmak da mümkündür; liste büyür ve her denetimde aranır. Bu yüzden yaygın çözüm tabloyu parçalamaktır, ya sütun sütun ya satır satır. Şekil 1'deki `yedek`, yedekleme programının hesabıdır.

![Solda erişim matrisi. Satırlar Ayşe, Barış ve yedek; sütunlar rapor, günlük ve yazıcı. Ayşe: rapor oku ve yaz, günlük oku, yazıcı yaz. Barış: rapor oku, günlük boş, yazıcı yaz. yedek: rapor oku, günlük oku, yazıcı boş. Sağ üstte rapor sütunundan çıkan erişim denetim listesi: Ayşe oku ve yaz, Barış oku, yedek oku; altında "bir sütun: nesnenin yanındaki liste" yazar. Sağ altta Barış satırından çıkan yetenek listesi: rapor oku, yazıcı yaz; altında "bir satır: öznenin taşıdığı anahtarlık" yazar. En alttaki not: bu nesneye kim erişebilir sorusunu liste ucuza, anahtarlık pahalıya cevaplar; bu özne neye erişebilir sorusunda sıra tersine döner.](assets/erisim-matrisi.svg "Şekil 1 — Aynı matris, iki saklama biçimi: sütunu saklarsan liste, satırı saklarsan anahtarlık")

## İki uygulama: liste mi, anahtar mı

Matrisin bir **sütununu** saklarsan elinde o nesneye erişebilecek öznelerin listesi kalır: **erişim denetim listesi (access control list, ACL)**. OSTEP kitabı bunu kulüp kapısındaki fedaiye benzetir. Fedainin elinde üyelerin listesi vardır; gelen kimliğini kanıtlar, fedai listeye bakar.

Matrisin bir **satırını** saklarsan elinde o öznenin erişebileceği nesnelerin listesi kalır: **yetenek listesi (capability list)**. Listedeki her kayıt, yani her **yetenek (capability)**, bir anahtar gibidir. Kapıya iyi bir kilit takılır ve üyelere anahtar dağıtılır; kapıda kimlik sorulmaz, anahtarın olması yeter.

Fark, yapmak istediğin işe göre ortaya çıkar:

- *Bu nesneye kim erişebilir?* ACL bunu tek listeye bakarak cevaplar. Yetenek sisteminde bütün öznelerin anahtarlıklarını taramak gerekir.
- *Bu özne neye erişebilir?* Yetenek listesi bunu tek bakışta verir. ACL'lerde sistemdeki her listeyi taramak gerekir.
- *Bir hakkı geri almak (iptal, revocation).* ACL'de hak tek yerde durur, listeden silersin; sonraki denetimler hayır der. Yetenekte hak onu alan herkesin yanındadır; yalnız birininkini almak için ondaki anahtarın bütün kopyalarını bulman gerekir. Anahtarları çekirdek tutuyorsa bu bir arama işidir. Süreçler kendi belleğinde tutuyorsa kopyaların nerede olduğunu kimse bilemez. Geriye kilidi değiştirmek kalır: kopyaları aramazsın, ama herkesin anahtarı birden geçersiz olur.
- *Ayrıcalığı kısıtlanmış bir çocuk süreç yaratmak.* Yetenekte kolaydır: ebeveyn X, Y, Z yeteneklerinden yalnız X ve Y'yi devreder. ACL'de zordur, çünkü listeler kimliğe bakar, çocuk da ebeveynin kimliğini miras alır ve kimlik bölünmez. Çare, kısıtlı iş için ayrı bir kullanıcı kimliği açmaktır. Android bunu yapar, her uygulamaya ayrı bir kimlik verir.

Yetenek de sonuçta bir bit dizisidir ve bundan iki ayrı sorun doğar: biri onu uydurabilir, biri onu kopyalayabilir. Çekirdek yetenekleri kendi belleğinde tutarsa ikisi de denetim altına girer. Süreç bitlere dokunamaz, bir kopya da ancak çekirdeğin gördüğü bir sistem çağrısıyla çıkar. İkinci yol yeteneği uzun ve rastgele bir sayı yapmaktır, ama bu yalnız uydurmayı engeller. "Bağlantıyı bilen herkes açabilir" diye paylaştığın bir belge böyle çalışır. Adresteki 128 rastgele biti saniyede bir milyar tahminle bir yıl arayan biri 10⁻²²'den küçük bir olasılıkla tutturur (kendi hesabım); bağlantıyı alan arkadaşın ise onu bir saniyede başkasına iletir. Bağlantıyı yenilersen arkadaşın da ilettiği kişi de dışarıda kalır.

## Dokuz bit: bilinçli bir sıkıştırma

UNIX dosyanın sütununu ad ad yazmaz, sabit boyda bir özetini yazar. Haklar üçe iner: oku, yaz, çalıştır (`r`, `w`, `x`). Özneler üç sınıfa ayrılır: dosyanın sahibi, dosyanın grubu ve diğerleri. Üç sınıfın her birine üç bit düşer, toplam dokuz bit eder. Sahibin ve grubun kimliği inode'da ayrıca yazılıdır. "Diğerleri" sınıfının kim olduğunu yazmaya gerek yoktur, ilk ikisine girmeyen herkestir.

Grup, bir kez yazılan ve adı olan bir kullanıcı listesidir. `proje` grubu {Barış, yedek} ise bin dosya bu listenin yalnız numarasını taşır ve gruba birini eklemek bin dosyayı birden günceller. Kişi listesi böylece dosyadan çıkıp ortak bir yere taşınmış olur. Bir kullanıcı birden çok grupta olabilir, bir dosyanın ise tek grubu vardır.

Her sınıfın üç biti sekizlik tek bir rakamla yazılır: oku 4, yaz 2, çalıştır 1, olanlar toplanır. `rapor`un kipi (mode) 640 ise sahip 4 + 2 = 6, yani `rw-`; grup 4, yani `r--`; diğerleri 0, yani `---`. Grubu `proje` olan bu dosya, Şekil 1'deki rapor sütununu eksiksiz yazar. Aynı kuralla 600 `rw-------`, 644 `rw-r--r--`, 755 `rwxr-xr-x` demektir. Kip alanında bu dokuzun yanında birkaç özel bit daha durur; setuid onlardan biridir.

Asıl kazanç boyun sabit olmasıdır. Ad listesi uzayıp kısalır; dokuz bit her zaman inode'un içine sığar. Dosya açılırken inode zaten okunduğu için denetim ek bir disk erişimi istemez, taranacak bir liste de kalmaz. Dosya sistemleri yazısında `/foo/bar` dosyasını açmak beş okuma ediyordu. İzinler ayrı bloklarda dursaydı `/`, `foo` ve `bar` için üç okuma daha gerekirdi.

Kaybı, yazılamayan bir istekle görürsün. Ayşe `rapor` için şunu istesin: Barış okuyup yazsın, Cem yalnız okusun, Deniz hiç erişmesin. Sahip dışındaki herkes ya grup sınıfına ya diğerlerine düşer. Üç kişi iki sınıfa dağılınca güvercin yuvası ilkesi gereği ikisi aynı sınıfa girer ve aynı hakları alır; oysa üçünün hakları ayrı olmalıydı. "Üç kişi okusun, dördüncüsü okumasın" isteği ise yazılabilir: üçünü bir gruba koyar, kipi 640 yaparsın. Dokuz bitin yetmediği yerde genişletilmiş ACL devreye girer ve kişi adına satır ekler: `setfacl -m u:cem:r rapor`.

Dizinlerde çalıştırma biti başka bir iş görür: dizinin **içinden geçme** iznidir. Ayşe'nin dizini 700, içindeki `rapor` 644 olsun. Dosyanın bitleri herkese okuma verse de Barış onu açamaz, çünkü yolu o dizinde kesilir.

Klasik UNIX'te **süper kullanıcı (superuser, root)** dokuz bite takılmaz. Bakım işleri için pratiktir, ama en az ayrıcalık ilkesine aykırıdır: `root` olan saldırgan her dosyayı okur, her programı değiştirir. Linux bu yüzden `root`un yetkisini parçalara böler ve bir programa yalnız gereken parçanın verilmesine izin verir. Linux belgeleri bu parçalara da "capabilities" der. Bu yazıdaki yetenek, yani tek bir nesneye verilmiş anahtar, onlarla aynı şey değildir.

Sütunu kimin değiştirebildiği de iki model doğurur. Dokuz bit **isteğe bağlı erişim denetimidir (discretionary access control)**: sahibi izni istediği gibi açar ve kapar. **Zorunlu erişim denetiminde (mandatory access control)** sınırı bir otorite koyar; sahip onu daraltabilir, gevşetemez. Android'de ikisi aynı dosyada buluşur. Uygulama kendi dosyasının sahibidir ve izin bitlerini herkese açabilir. Android 9 ve üstünü hedefleyen uygulamalarda sistemin politikası öteki uygulamaları yine de durdurur.

## Linux somutlaması: `open()` çağrısında ne oluyor

Her izin denetimi, sürecin kimin adına çalıştığının bilinmesine dayanır. **Kimlik doğrulama (authentication)** kim olduğunu, **yetkilendirme (authorization)** ne yapabileceğini belirler. Linux'ta giriş programı ayrıcalıklı bir kimlikle çalışır, kullanıcı adını ve parolayı alır, doğruysa bir süreç çatallar, o sürece kullanıcının kimliğini ve gruplarını yazar ve kabuğu başlatır. Kabuktan başlayan her süreç bu kimliği miras alır. Kimlik burada yanlış yazılırsa sonraki denetimlerin hepsi doğru çalışır ve yanlış kişiye izin verir.

Kullanıcının numarası, grubu ve ev dizini `/etc/passwd` dosyasındadır; `ls` gibi programlar numaraları ada çevirebilsin diye onu herkes okuyabilir. Parola bilgisi ise `/etc/shadow` dosyasındadır ve sıradan kullanıcılar orayı ne okur ne yazar. Parola değiştiren programın setuid'e muhtaç olması bundandır.

O dosyada bile parolanın kendisi durmaz, çünkü dosya bir gün çalınabilir. Saklanan, parolanın kriptografik **hash**'idir. Hash tablosundaki k mod 7'de 3 veren bir anahtar bulmak kolaydı; kriptografik hash'te sonuçtan geri dönmenin uygulanabilir bir yolu yoktur. Saldırgana parola tahmin edip aynı fonksiyondan geçirmek kalır. Sık kullanılan bir milyon parolayı böyle denemesine **sözlük saldırısı (dictionary attack)** denir. Buna karşı her kullanıcı için rastgele bir sayı, **tuz (salt)** seçilir ve parolayla birlikte hash'lenir. Dosyada 1.000 kullanıcı varsa hesap şöyle değişir:

- **Tuz yoksa** liste bir kez hash'lenir ve sonuç bütün kullanıcılarda aranır: 10⁶ işlem. Üstelik tablo dosya çalınmadan önce hazırlanabilir.
- **Tuz varsa** aynı parola her kullanıcıda başka bir hash verir ve liste her kullanıcı için baştan hash'lenir: 1.000 × 10⁶ = 10⁹ işlem. 32 bitlik tuz için tabloyu önceden kurmak 2³² × 10⁶ ≈ 4,3 × 10¹⁵ işlem isterdi.
- **Hedef tek bir kullanıcıysa** tuz onu korumaz. Tuz hash'in yanında durur, dosyayı çalan onu da okur ve parola listedeyse en çok 10⁶ denemede bulur.

Tuz, emeğin kullanıcılar arasında paylaşılmasını engeller; zayıf parolayı güçlendirmez. Tek kullanıcı için işe yarayan, bilerek yavaş seçilmiş bir hash'tir. Bir deneme 70 milisaniye sürerse bir milyon deneme yaklaşık 19 saat alır. Giriş programı da saldırgana ipucu vermez: başarısız girişte adın mı parolanın mı yanlış olduğunu söylemez, söyleseydi geçerli adlar tek tek öğrenilebilirdi.

Artık sürecin kimliği belli. `rapor`un kipi 640, grubu `proje` olsun ve Barış'ın programı `open("rapor", O_RDWR)` çağırsın; `O_RDWR` "okumak ve yazmak için aç" demektir. Süreç tuzakla çekirdeğe girer. İzin kararını veren koda **referans monitörü (reference monitor)** denir ve burada sırayla üç iş yapar:

1. **Yolu yürür.** Geçtiği her dizinde geçiş iznini arar. Biri eksikse çağrı orada biter.
2. **Tek bir üçlü seçer.** Sürecin etkin kimliği dosyanın sahibiyse birinci üçlüyü alır. Sahip değilse ama süreç dosyanın grubundaysa ikinciyi, ikisi de değilse üçüncüyü alır.
3. **İstenen hakları yalnız o üçlüde arar.** Bir tanesi bile eksikse çağrıyı reddeder.

Barış sahip değil, grupta; üçlüsü 4. `O_RDWR` ise 4 + 2 = 6 istiyor. Yazma eksik olduğu için çağrı `EACCES`, yani "izin yok" hatasıyla döner. Yalnız okumak isteyen `O_RDONLY` ile çağırsaydı dosya açılırdı. Üçlülerin birleştirilmediğini görmek için 604 kipine bak: yabancılar dosyayı okur, grubun üyeleri okuyamaz. Üyeler için ikinci üçlü seçilmiştir, orada 0 vardır ve üçüncüye geçilmez.

Barış bu kez `O_RDONLY` ile denesin. İzin çıkınca çekirdek bir açılış kaydı kurar: hangi dosya, hangi iş için açıldı. Programa da küçük bir sayı döndürür, örneğin 3. Bu sayı **dosya tanıtıcısıdır (file descriptor)**, yani sürecin çekirdekteki açık dosya tablosunda bir satır numarası. Sonraki `read()` ve `write()` çağrılarında çekirdek izin bitlerine dönmez, iki şeye bakar: bu satırda bir kayıt var mı, kayıt bu iş için mi açılmış? Barış 3 numaraya yazmayı denerse reddedilir. Ayşe bu arada kipi 660 yapıp gruba yazma izni vermiş olsa bile sonuç değişmez, çünkü kayıt okumak için açılmıştır.

Bu kayıt bir **yetenektir**: belirli bir nesneye belirli bir kipte erişim veren, çekirdeğin koruduğu bir anahtar. 3 sayısını her süreç yazabilir, ama her sürecin sayısı yalnız kendi tablosunda aranır. Yetki sayıda durmaz, süreçlerin dokunamadığı kayıtta durur. Kayıt devredilebilir de. Çocuk süreç ebeveyninin tanıtıcılarının kopyasını alır; kayıt, onu gösteren son tanıtıcı kapanınca silinir. Şekil 2'de Barış'ın hangi üçlüye düştüğünü ve izin bitlerinin yolun neresinde kaldığını izle.

![Üstte rapor dosyasının 640 kipi dokuz kutuyla gösterilir: sahip r, w, tire ve altında 6; grup r, tire, tire ve altında 4; diğerleri üç tire ve altında 0. Grup üçlüsü çerçevelidir, üstünde "grup (Barış)" yazar; Barış için yalnız bu üçlü kullanılır. Altta open() akışı: "süreç: etkin kimlik, gruplar", sonra "yol: her dizinde geçiş izni", sonra "hangi üçlü? yalnız biri", sonra "istenen kip bu üçlüde var mı?". Hayır oku "EACCES: izin yok" kutusuna gider. Evet oku "açılış kaydı kur, 3 döndür" kutusuna iner; yanında yetenek yazar. Son kutu: "read/write: kayıt var mı, bu iş için mi açılmış?". En altta: açılışta izin bitlerine, sonra yalnız açılış kaydına bakılır.](assets/open-cagrisinda-koruma.svg "Şekil 2 — Aynı çağrıda iki düzenek: açılışta liste, sonrasında anahtar")

Bu düzen neyi kazandırıyor? Açılışın pahalı kısmı yolu yürümektir, `/foo/bar` için beş okuma; kayıt bunu bir kereye indirir. Süreç, erişebileceği dosyaların çok azını açtığı için tablosu da kısa kalır. Yetkinin dosyanın adında değil kayıtta durması ayrı bir olanak verir: bir program açtığı dosyayı, onu kendisi açamayacak bir sürece verebilir.

Karşılığında tam aracılıktan ödün verilir. Bellekte MMU koruma bitlerine her erişimde bakar; açık dosyada ise açılıştaki karar hatırlanır. Girişteki olayın açıklaması budur. Barış 10.00'da 3 numarayı aldı. Ayşe 10.05'te `chmod 600 rapor` dedi ve grup üçlüsü 0 oldu. Barış'ın kaydı bundan etkilenmedi, program okumayı sürdürdü. Dosyayı kapatıp yeniden açmak isterse `EACCES` alır. İzni o anda kesmek isteyen, açık kaydı kapattırmak zorundadır, örneğin süreci sonlandırarak. Saltzer ve Schroeder de hatırlanan denetim sonuçlarına kuşkuyla bakılmasını, yetki değişince onların da güncellenmesini istemişti.

Anlatılan, yerel dosya sistemi ve izin bitleri için geçerlidir. Ağ dosya sisteminde (NFS) denetimi sunucu yapar ve izin daralınca açık dosyadan okuma da reddedilebilir. SELinux gibi zorunlu denetim düzenekleri de etiket ya da politika değişmişse açık dosyayı yeniden denetler.

## Faz D sentezi

İşletim sistemi yazıları üç işi izledi: sanallaştırma, eşzamanlılık, kalıcılık. Koruma üçünün de içinde durur. Sanallaştırmada adres uzayı her süreci kendi belleğiyle sınırlar ve denetimi donanım yapar. Kalıcılıkta izin bitleri inode'la birlikte diske yazılır, makine kapanıp açılınca da geçerlidir; açılış kayıtları ise bellektedir ve makineyle birlikte gider.

Eşzamanlılıkta iki ayrı bozulma iki ayrı hedefe dokunur. Değişmezi bozan bir yarış bütünlüğü bozar. Bakiyesi 100 olan hesaptan iki iş parçacığı kilitsiz 80'er çekerse ikisi de 100 okur, toplam 160 ödenir ve bakiye 20 görünür; hizmet ayaktadır, kayıt yanlıştır. Kilitlenme ve açlık ise kullanılabilirliği bozar: kayıtlar doğru kalır, hizmet durur. Saldırgan bunlardan birini istediği zaman doğurabiliyorsa eşzamanlılık hatası bir güvenlik açığına dönüşür.

## Mülakatta nasıl görünür

Bu konunun bütün malzemesi üç kişilik küçük bir tabloda duruyor. Şekil 1'i al ve üç işi sırayla dene.

**Açıkla: aynı tablodan neden iki yapı çıkar?** Tablo bütün saklanmaz. Sütunu saklayan "buna kim erişir" sorusunu ve iptali kolaylaştırır, satırı saklayan "bu özne neye erişir" sorusunu ve kısıtlı devri. Cevabı tamamlayan, Linux'un ikisini nerede kullandığını ve bunun bedelini söylemektir: açılışta liste, sonra kayıt; değişen izin açık dosyaya ulaşmaz.

**Çöz: üç sütunu dokuz bite çevir.** Üç dosyanın da sahibi Ayşe olsun. Rapor için Ayşe 6, Barış ve `yedek` 4 ister: grup {Barış, yedek}, kip 640. Günlük için Ayşe ve `yedek` 4, Barış 0: grup {yedek}, kip 440. Yazıcı için Ayşe ve Barış 2, `yedek` 0: grup {Barış}, kip 220. Sonucu bir erişimle sına: Barış günlüğü okumak isterse sahip değil, grupta değil; üçüncü üçlüye düşer, orada 0 var, reddedilir.

**İspatla: gerekli grubu kurabiliyorsan bir istek dokuz bitle ancak ve ancak sahip dışındakiler en çok iki farklı hak kümesi istiyorsa yazılabilir.** Bir yön: istek yazılabiliyorsa sahip dışındaki herkes ya ikinci ya üçüncü üçlüden hak alır, demek ki en çok iki farklı hak kümesi vardır. Öteki yön: en çok iki küme H₁ ve H₂ ise H₁ isteyenleri gruba koy, ikinci üçlüye H₁'i, üçüncüye H₂'yi yaz; tek küme varsa iki üçlüye de aynısını yaz. Sahibin üçlüsü ayrı olduğu için onun hakkı bu seçimi etkilemez.

## Kaynakça

- Reiher, P. *Introduction to Operating System Security*, OSTEP 53. bölüm. Güvenliğin üç hedefi ve sekiz tasarım ilkesi; tam aracılığın pratikte başarım uğruna sık sık gevşetildiği notu. Arpaci-Dusseau Books. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/security-intro.pdf)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts*, onuncu baskı, 17. bölümün resmî slaytları (Protection). Koruma alanı, halkalar ve kapılar, matrisin satırlarının alanlar olması, sütunu nesnenin sahibinin belirlemesi, matrisi saklama yolları ve iptal. [Bağlantı](https://www.os-book.com/OS10/slide-dir/PPTX-dir/ch17.pptx)
- Saltzer, J. H. & Schroeder, M. D. *The Protection of Information in Computer Systems*, 1975. Sekiz ilkenin özgün metni; iznin varsayılan olarak yokluğunun neden daha güvenli olduğu ve hatırlanan denetim sonuçlarına kuşkuyla bakılması. [Bağlantı](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html)
- Chou, A., Yang, J., Chelf, B., Hallem, S. & Engler, D. *An Empirical Study of Operating Systems Errors*, SOSP 2001. Linux ve OpenBSD çekirdeklerinde otomatik taramayla bulunan hatalar; aygıt sürücülerindeki hata oranının bazı hata türlerinde çekirdeğin geri kalanının üç ila yedi katına çıkması. [Bağlantı](https://pdos.csail.mit.edu/archive/6.097/readings/osbugs.pdf)
- *execve(2)*, Linux man-pages. Setuid biti açık programda etkin kullanıcı kimliğinin program dosyasının sahibininki olması. [Bağlantı](https://man7.org/linux/man-pages/man2/execve.2.html)
- Reiher, P. *Access Control*, OSTEP 55. bölüm. Referans monitörü, fedai ve anahtar benzetmeleri, ACL ile yeteneğin karşılaştırılması, isteğe bağlı ve zorunlu denetim, denetimin sanal bellekte donanıma bırakılması, Linux'ta `open()` sonrası kurulan yetenek benzeri kayıt. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/security-access.pdf)
- *Application Sandbox*, Android Open Source Project. Her uygulamaya ayrı kullanıcı kimliği verilmesi; Android 9'dan beri uygulama başına zorunlu denetim. [Bağlantı](https://source.android.com/docs/security/app-sandbox)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Files and Directories*, OSTEP 39. bölüm. Dokuz izin biti ve sekizlik yazımı, dizinlerde çalıştırma biti, dosya tanıtıcısının sürece özel bir sayı ve bir yetenek olması. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf)
- *setfacl(1)*, Linux man-pages. Dosyaya tek bir kullanıcı için izin satırı eklemek. [Bağlantı](https://man7.org/linux/man-pages/man1/setfacl.1.html)
- *capabilities(7)*, Linux man-pages. Süper kullanıcı yetkisinin Linux'ta parçalara bölünmesi. [Bağlantı](https://man7.org/linux/man-pages/man7/capabilities.7.html)
- *Behavior changes: apps targeting API level 28+*, Android Developers. Android 9 ve üstünü hedefleyen uygulamaların, herkese açık izin bitleriyle öteki uygulamalara veri açamaması. [Bağlantı](https://developer.android.com/about/versions/pie/android-9.0-changes-28)
- Reiher, P. *Authentication*, OSTEP 54. bölüm. Giriş sürecinin adımları, parolanın hash olarak saklanması, sözlük saldırısı, tuzun hash'in yanında durması ve başarısız girişte ayrıntı verilmemesi. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/security-authentication.pdf)
- *passwd(5)* ve *shadow(5)*, Linux man-pages. Herkesin okuyabildiği hesap bilgisi ile sıradan kullanıcıya kapalı parola hash'lerinin ayrı dosyalarda durması. [Bağlantı](https://man7.org/linux/man-pages/man5/shadow.5.html)
- *path_resolution(7)*, Linux man-pages. Yoldaki dizinlerde geçiş izni ve üç üçlüden yalnız birinin kullanılması. [Bağlantı](https://man7.org/linux/man-pages/man7/path_resolution.7.html)
- *open(2)*, Linux man-pages. Dosya tanıtıcısının sürecin açık dosya tablosunda bir sıra numarası olması, çocuk sürecin tanıtıcıların kopyasını alması ve NFS'te sonraki okumaların reddedilebilmesi. [Bağlantı](https://man7.org/linux/man-pages/man2/open.2.html)
- Linux 7.4 kaynak kodu, `fs/read_write.c`. Okuma çağrısında izin bitlerine değil, kaydın okumak için açılıp açılmadığına bakılması. [Bağlantı](https://github.com/torvalds/linux/blob/v7.4/fs/read_write.c)
- *unix(7)*, Linux man-pages. Açık bir tanıtıcının başka bir sürece verilmesi (`SCM_RIGHTS`). [Bağlantı](https://man7.org/linux/man-pages/man7/unix.7.html)
- *chmod(2)*, Linux man-pages. İzni yalnız sahibin ya da yetkili sürecin değiştirebilmesi; NFS'te izin daraltmanın açık dosyaları da etkilemesi. [Bağlantı](https://man7.org/linux/man-pages/man2/chmod.2.html)
- Linux 7.4 kaynak kodu, `security/selinux/hooks.c`. Açılıştan sonra etiket ya da politika değişmişse açık dosyanın yeniden denetlenmesi. [Bağlantı](https://github.com/torvalds/linux/blob/v7.4/security/selinux/hooks.c)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE322: Operating Systems*. Ders tanımındaki koruma ve güvenlik konuları: erişim matrisi ve haklar, yetenekler, Linux örneği. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe322/)
