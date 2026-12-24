---
article_id: article_732fb7f6-659a-4863-b98b-eb0dd05dcef0
title: "Süreçler ve İş Parçacıkları"
slug: surecler-ve-is-parcaciklari
category: operating-systems
level: advanced
reading_order: 27
summary: "Çekirdek çalışan bir programı istediği anda durdurup sonra sürdürürken neyi saklar? Yazı süreci oluşturan parçaları ve durumlarını, geçişin bedelini, aynı belleği paylaşan iş parçacıklarının neden birbirinin işini bozabildiğini gösterir."
tags:
  - surec
  - is-parcacigi
  - baglam-anahtari
  - yaris-kosulu
  - kritik-kesim
content_hash: sha256:32863bfbd2f2de0f39c7d4a427387e89428b784f63dcd3291e76cffab4c0a966
classification_version: 1
classification_batch: 8
revised_at: "2026-12-24"
revision_note: "Program yazmaçlarının hepsini donanımın kaydettiği ve tek komuta sığan artırmanın güvenli olduğu izlenimi düzeldi; geçiş maliyeti ölçülmüş değerlerle yeniden yazıldı."
---
## Çekirdek neyi kaydediyor

Bir program döngü içinde milyonlarca sayıyı topluyor. Toplamın ortasında zamanlayıcı kesmesi geliyor; çekirdek işlemciyi geri alıp başka bir programı çalıştırıyor, bir süre sonra ilkine dönüyor. Döngü kaldığı adımdan sürüyor ve toplam doğru çıkıyor. Program durdurulduğunu fark etmedi bile. Çekirdek bunun için neyi saklamış olmalı? Programın bütün belleğini kopyalamak, saniyede yüz kez yapılabilecek bir iş için fazla yavaştır.

Cevap, durdurulan şeyin nelerden oluştuğunu bilmeyi gerektirir. Çalışan programa **süreç (process)** denir.

## Süreç: makine durumunun envanteri

Program diskteki dosyadır, süreç onun çalışan hâlidir ve aynı programdan pek çok süreç yaratılabilir. Bu tanım bir süreci durdurup sonra sürdürmeye yetmez; onu oluşturan parçaları saymak gerekir. Parçaların tamamına sürecin **makine durumu (machine state)** denir ve hepsi tek bir soruyla bulunur: program çalışırken **neyi okuyabilir ve neyi değiştirebilir?**

Üç kalem vardır.

**Bellek.** Komutlar bellektedir, okunan ve yazılan veri de bellektedir. Sürecin adresleyebildiği belleğe **adres uzayı (address space)** denir. Her sürecin adres uzayı ayrıdır: iki süreç aynı adresi kullandığında, bellekte iki farklı yere giderler.

**Yazmaçlar.** Yazmaç (register), işlemcinin içinde, komutların doğrudan okuyup yazdığı az sayıda saklama yeridir. İkisi burada özellikle önemlidir. **Program sayacı (program counter)** sıradaki komutun adresini tutar. **Yığın işaretçisi (stack pointer)** yığının ucunu gösterir; fonksiyon parametreleri, yerel değişkenler ve dönüş adresleri yığında durur. Çağrı yığını böylece somutlaşır: adres uzayında bir bölge ve onun ucunu gösteren bir yazmaç.

**Giriş/çıkış bilgisi.** Sürecin açık dosyalarının listesi de durumun parçasıdır.

Süreç durdurulunca bu üç kalemden yalnız biri tehlikededir. Bellek yerinde kalır, çünkü öteki süreç kendi adres uzayında çalışır ve buraya dokunamaz. Açık dosyaların listesi zaten çekirdeğin tuttuğu bir kayıttadır. Yazmaçlardan ise işlemcide tek takım vardır: sıradaki süreç aynı yerlere kendi değerlerini yazar. Saklanması gereken onlardır. Program sayacı da geri konduğu için süreç, kesildiği komuttan sürer.

Bir program sürece aynı kalemler doldurularak dönüşür. İşletim sistemi önce kodu ve statik veriyi (program boyunca yaşayan global değişkenleri) diskteki çalıştırılabilir dosyadan adres uzayına yükler. Erken sistemler programın tamamını çalışma başlamadan yüklerdi (eager); bugünküler bir parçayı ancak gerekince yükler (lazy). Ardından işletim sistemi programın **yığınını** ayırır ve `main` fonksiyonunun parametrelerini oraya koyar. **Heap** için de yer ayırır: program çalışırken istenen bellek bu bölgeden verilir. Öncelik kuyruğunu kuran heap ile yalnız adı ortaktır. Son olarak giriş/çıkış kurulur. Program açık dosyalarına küçük numaralarla ulaşır; bu numaraya **dosya tanıtıcısı (file descriptor)** denir. Unix türevi sistemlerde üçü baştan açıktır: standart girdi, standart çıktı ve standart hata.

Süreci başka bir süreç yaratır; yaratana ebeveyn, yaratılana çocuk denir. Unix'te bunu yapan `fork`, `exec` ve `wait` çağrıları C ve bellek makalesinin konusudur.

## Süreç bir durum makinesidir

Bir süreç her an üç durumdan birindedir:

- **Çalışan (running):** süreç bir işlemcide komut yürütüyor.
- **Hazır (ready):** süreç çalışmaya hazır ama işletim sistemi şu an onu seçmedi.
- **Engellenmiş (blocked):** süreç öyle bir işlem yaptı ki, başka bir olay gerçekleşmeden ilerleyemez. En bilinen örnek, diske giriş/çıkış isteği göndermektir.

Hazır ile engellenmişin farkı, işlemciyi verdiğinde ortaya çıkar: hazır süreç hemen ilerler, engellenmiş süreç işlemci verilse bile çalışamaz.

Hazırdan çalışana geçmeye **çizelgelenmek (scheduled)** denir. Ters yöndeki geçişi çoğu zaman zamanlayıcı kesmesi başlatır: çekirdek sırayı başkasına verir ve süreç hiçbir şey beklemediği hâlde hazıra döner. Bunun adı **çizelgeden çıkarılmaktır (descheduled)**. Çalışandan engellenmişe geçiş giriş/çıkış başlatmakla, engellenmişten hazıra dönüş giriş/çıkışın tamamlanmasıyla olur. Engellenmişten doğrudan çalışana ok yoktur; olay geldiğinde işlemcide başkası çalışıyor olabilir, bu yüzden uyandırılan süreç önce hazıra döner ve sırasını bekler.

Tek işlemcide korunan değişmez şudur: **her an en fazla bir süreç çalışan durumdadır**. Engellenmiş süreç için de olağan akışta bir kural vardır: beklediği olay gelmeden hazır kümesine dönmez. (Süreç öldürülürse çekirdek onu beklediği olay olmadan da uyandırır, ama işine dönsün diye değil, çıksın diye.) Kilitlenme makalesindeki sorun bu kuraldan doğar: beklenen olay hiç gerçekleşmezse süreç engellenmiş durumda kalır.

Üç durumun kazancı küçük bir hesapla görünür. Süreç 0 üç birim hesap yapıyor, üç birim diski bekliyor, sonra iki birim daha hesap yapıyor. Süreç 1'in beş birimlik hesabı var. Geçişin kendisini bedava say.

| Zaman birimi | 1–3 | 4–6 | 7–8 | 9–10 | 11–13 |
|---|---|---|---|---|---|
| Beklerken geçiş yok | Süreç 0 | işlemci boş | Süreç 0 | Süreç 1 | Süreç 1 |
| Beklerken geçiş var | Süreç 0 | Süreç 1 | Süreç 1 | Süreç 0 | bitti |

İlk satırda iş 3 + 3 + 2 + 5 = 13 birimde biter ve işlemci üç birim boş durur. İkincisinde Süreç 0 engellenmiş sayılır, yerine Süreç 1 çalışır ve iş 10 birimde biter: toplam hesap da 10 birim olduğundan işlemci hiç boş kalmaz. Süreç 0'ın diski 6. birimin sonunda hazırdır, ama süreç 7. ve 8. birimlerde hazır durumda sırasını bekler. **Çoklu programlamanın** "yavaş aygıtı beklerken işlemciyi boş tutma" gerekçesi bu üç birimdir.

Gerçek sistemlerde iki uç durum daha vardır: süreç yaratılırken bulunduğu bir **başlangıç durumu** ve çıkmış ama henüz temizlenmemiş olduğu bir **son durum**. İkincisinin Unix türevi sistemlerde adı **zombi**dir (zombie). Son durum işe yarar: ebeveyn süreç, çocuğun dönüş kodunu okuyup başarıyla bitip bitmediğini görebilsin diye kayıt bir süre daha tutulur. Ebeveyn `wait` ile bu kodu aldığında çekirdek kaydı temizler.

![İki panelli şema. Solda süreç durum makinesi: ÇALIŞAN, HAZIR ve ENGELLENMİŞ. Çalışandan hazıra zamanlayıcı kesmesiyle çizelgeden çıkar, hazırdan çalışana çizelgele okları; çalışandan engellenmişe giriş/çıkış başlat, engellenmişten hazıra giriş/çıkış bitti. Soluk oklar başlangıçtan hazıra ve çalışandan zombiye gider. Notlar: tek işlemcide her an en çok bir çalışan süreç; engellenmiş süreç olayı gelince önce hazır olur. Sağda süreç denetim bloğu: kimlik, durum, ebeveyn işaretçisi, bellek ve çekirdek yığınının yeri, açık dosyalar, çalışma dizini. Yan yana iki vurgulu kutu: tuzak çerçevesi, programın yazmaçları, çekirdeğe girerken; yazmaç bağlamı, çekirdeğin yazmaçları, süreç değişirken. Not: bütün kayıtlar süreç listesindedir](assets/surec-durum-makinesi.svg "Şekil 1 — Sürecin üç durumu ve çekirdeğin her süreç için tuttuğu kayıt")

## Süreç denetim bloğu

Çekirdeğin bir süreç hakkında bildiği her şey tek bir yapıda durur: **süreç denetim bloğu (Process Control Block, PCB)**. Alanları üç soruyu yanıtlar.

- **Hangi süreç ve ne durumda?** Süreç kimliği, ebeveyni, durumu, engellenmişse neyi beklediği.
- **Nerede kalmıştı?** Saklanan yazmaçları ve çekirdek yığınının yeri.
- **Nelere ulaşabiliyor?** Belleği, açık dosyaları, çalışma dizini.

**Çekirdek yığını (kernel stack)**, çekirdeğin o süreç adına çalışırken kullandığı ayrı yığındır. Programınkini kullanamaz, çünkü program kendi yığınını bozmuş olabilir.

"Nerede kalmıştı?" sorusunun cevabında iki yazmaç takımı vardır. **Tuzak çerçevesi (trap frame)**, çekirdeğe girildiği andaki program yazmaçlarını tutar; programın kaldığı yerden sürmesini bu sağlar. **Yazmaç bağlamı (context)**, çekirdeğin o süreç adına yaptığı işi nerede bıraktığını tutar. Şekil 1'in sağ paneli ikisini öğretim çekirdeği xv6'daki gibi yan yana gösteriyor. Linux, macOS ya da Windows'un kayıtları çok daha karmaşıktır ama iskelet aynıdır.

Çekirdek bütün süreçlerin kaydını **süreç listesinde (process list)** tutar; bazı sistemler buna görev listesi der. Engellenmiş süreçler de oradadır, ki bir giriş/çıkış tamamlandığında doğru süreç bulunup hazır yapılabilsin. Sıradaki süreç ise yalnız hazır olanlar arasından seçilir. Birçok sistem onları her seferinde listede aramamak için ayrı bir **hazır kuyruğu (ready queue)** tutar.

## Bağlam anahtarı ve gerçek maliyeti

**Bağlam anahtarı (context switch)**, çekirdeğin bir süreci durdurup ötekini sürdürmesidir: birinin yazmaçlarını saklar, ötekininkileri geri koyar ve öteki sürecin adres uzayına geçer.

Buna iki yoldan gelinir. Süreç diski beklemek zorundaysa işlemciyi kendi sistem çağrısının içinde bırakır ve engellenir. Hiç beklemeden hesap yapıyorsa zamanlayıcı kesmesi çekirdeğe sırayı değiştirme fırsatı verir ve süreç hazıra döner. Sonrası aynıdır.

Yazmaçlar bu yolda iki kez saklanır, çünkü **çekirdek de aynı yazmaçlarla çalışır**.

**İlk kayıt, çekirdeğe her girişte yapılır.** Çekirdek kendi işine başlamadan önce programın değerleri tuzak çerçevesine yazılmalıdır; yoksa çekirdeğin ilk hesapları onları ezer. Bir kısmını donanım, gerisini çekirdeğin ilk komutları yazar ve pay mimariye göre değişir. RISC-V işlemcisi yalnız program sayacını saklar. x86'da program sayacı, yığın işaretçisi ve bayraklar gibi birkaç değeri donanım, genel amaçlı yazmaçları yazılım kaydeder.

**İkinci kayıt, yalnız başka sürece geçilecekse yapılır.** Çekirdek A'dan B'ye geçmeye karar verdiğinde yazmaçlarda artık programın değil çekirdeğin değerleri vardır. A'ya bir daha döndüğünde yarım kalan işini bitirebilmek için bunları da A'nın yazmaç bağlamına koyar, B'ninkileri geri yükler.

Yüklenenlerin arasında B'nin yığın işaretçisi ve dönüş adresi de vardır. Dönüş adresi, B'nin bu geçiş yordamını daha önce çağırdığı yeri gösterir. Bu yüzden yordamı A çağırır ama yordam B'ye döner. Çekirdek B'nin yarım kalan işini tamamlar, tuzaktan dönüş B'nin program yazmaçlarını tuzak çerçevesinden geri koyar ve B, kesildiği komuttan sürer.

Bunun ne kadar sürdüğü ölçülmüştür. 1996'da yayımlanan bir ölçümde, 200 MHz'lik bir işlemcide Linux 1.3.37 ile bir bağlam anahtarı yaklaşık **6 mikrosaniye** sürüyordu. Bu, neredeyse hiç belleğe dokunmayan iki süreç arasındaki en ucuz geçiştir. Aynı makinede her biri 32 KB veriyle çalışan sekiz süreç olunca geçiş **101 mikrosaniyeye** çıktı. Yazmaçları taşımanın bedeli değişmemişti; süreçlerin verisi işlemcinin yanındaki küçük ve hızlı belleğe (önbellek, cache) birlikte sığmıyordu ve sıradaki süreç kendi verisini yeniden getirtmek zorunda kalıyordu.

Saat hızının artması bu bedeli her zaman aynı oranda düşürmez. 200 MHz'de 6 mikrosaniye 1.200 çevrim eder. 2007'de 2 GHz'lik bir işlemcide en ucuz geçiş 3,8 mikrosaniye ölçüldü, bu da 7.600 çevrimdir. Saat on kat hızlanırken geçiş yaklaşık 1,6 kat hızlanmış. (Çevrim hesabı benim; makineler ve ölçüm programları farklı olduğu için karşılaştırma kabadır.) OSTEP adlı işletim sistemleri kitabı ise, makine adı ve ölçüm ayrıntısı vermeden, 2–3 GHz'lik işlemcilerde geçişin 1 mikrosaniyenin altına indiğini ve sürenin kabaca işlemciyle birlikte kısaldığını yazar. Oranın makineye ve iş yüküne göre değişmesinin bir nedeni bellektir: birçok işletim sistemi işlemi zamanının büyük kısmını belleği okuyup yazarak geçirir, bellek ise işlemci kadar hızlanmadı. Belleğin neden geride kaldığını bilgisayar organizasyonu makalesi ele alacak.

Geçiş ucuz değildir ama seyrek yapılınca küçük kalır. 10 ms'lik zaman dilimlerinde, yani saniyede 100 anahtarda, 6 mikrosaniyelik geçişin ek yükü 100 × 6 = 600 mikrosaniye, %0,06'dır; 101 mikrosaniyelik geçişinki %1 kadardır. Dilimi on kat küçültürsen ikisi de yaklaşık on katına çıkar.

## İş parçacığı: aynı adres uzayı, ayrı yığın

Klasik süreçte tek bir yürütme noktası vardır: komutların çekildiği tek bir program sayacı. **İş parçacığı (thread)**, aynı sürecin içindeki ayrı bir yürütme noktasıdır. Çok iş parçacıklı bir süreçte bunlardan birden fazlası, aynı programın farklı yerlerinde ilerler.

Süreçten asıl farkı şudur: **aynı sürecin iş parçacıkları tek bir adres uzayını paylaşır**. Biri belleğe ne yazarsa öteki onu görür. Ayrı olanlar, bir akışın nerede kaldığını söyleyen kalemlerdir:

| Hepsi için ortak | Her iş parçacığında ayrı |
|---|---|
| kod | program sayacı ve öteki yazmaçlar |
| global ve statik veri | yığın |
| heap | durum: çalışan, hazır, engellenmiş |
| açık dosyalar | |

Bir iş parçacığının yazmaçları, durumu ve yığınının yeri **iş parçacığı denetim bloğunda (Thread Control Block, TCB)** tutulur. Adres uzayının ve açık dosyaların kaydı PCB'de, hepsi için tek kalır. Bu bloklar yalnız kayıttır; kodun, heap'in ve yığınların kendisi adres uzayında durur. Üç durum artık iş parçacığı başınadır: biri diski beklerken öteki çalışabilir.

İki iş parçacığı arasında geçilirken de bağlam anahtarı olur ve yazmaçlar saklanıp geri konur. Farkı adres uzayındadır. Sürecin kullandığı adresleri fiziksel bellekteki yerlerine **sayfa tablosu (page table)** çevirir ve her sürecin kendi tablosu vardır. Aynı sürecin iki iş parçacığı arasında geçilirken tablo değişmez; farklı süreçlerin iş parçacıkları arasında değişir. Değişmemesinin geçişi neden ucuzlattığını bellek yönetimi makalesi gösterecek.

Klasik bir sürecin adres uzayında tek bir yığın vardır ve genellikle en yüksek adreslerde durur; Şekil 2'de adresler yukarıdan aşağıya arttığı için şeridin en altındadır. Çok iş parçacıklı bir süreçte **her iş parçacığı için bir yığın** olmalıdır, çünkü her biri bağımsız çalışır ve kendi fonksiyon çağrılarını yapar. Tek yığın olsaydı birinin çağrısı, ötekinin dönüş adresinin üstüne yazardı.

Yığının ayrı olması korunduğu anlamına gelmez. Yığınların hepsi aynı adres uzayındadır: bir yerel değişkenin adresini ötekine verirsen o da okuyup yazabilir. Süreçler arasında bu olmaz, çünkü öteki süreç aynı adresi kullandığında kendi belleğine gider.

Terime dikkat: OSTEP, iş parçacığının yığınındaki verinin durduğu yere **iş parçacığına özel depolama (thread-local storage)** der. C ve C++ pratiğinde aynı ad daha çok `_Thread_local` (C23'te `thread_local`) ile tanımlanan, her iş parçacığında ayrı bir kopyası olan global değişkenleri anlatır. Yazarken hangisini kastettiğini belirt.

Birden çok yığının bir bedeli var: yığın ile heap'in birbirinden bağımsız büyüyebildiği düzgün yerleşim bozulur. İkinci yığın adres uzayının ortasına bir yere konur ve heap'in büyüme alanını sınırlar. Pratikte çoğu zaman sorun olmaz, çünkü yığınların çok büyük olması gerekmez. İstisna, ağır özyineleme kullanan programlardır; derinliğin bellek maliyeti burada iş parçacığı başına ödenir.

![İki panelli şema; ikisinde de adresleri yukarıdan aşağı artan dikey bir bellek şeridi var. Solda tek iş parçacıklı adres uzayı: 0 KB'de kod, 1 KB'de global veri, 2 KB'de heap, 3 KB'den başlayan boş alan ve 15 ile 16 KB arasında vurgulu tek yığın; heap aşağı, yığın yukarı, boş alana doğru büyür. Not: tek yürütme noktası, tek program sayacı. Sağda çok iş parçacıklı adres uzayı: kod, global veri ve heap aynı yerde, ama iki vurgulu yığın var, yığın 2 ortada, yığın 1 en altta. Yan notlar: kod, veri ve heap paylaşılır; her iş parçacığı kendi yığınını kullanır. Alt notlar: süreç içi geçişte sayfa tablosu değişmez; her iş parçacığı için ayrı bir TCB tutulur](assets/surec-ve-is-parcacigi-bellek.svg "Şekil 2 — Kod, global veri ve heap ortak, yığın iş parçacığı başına; adresler örnek için küçültüldü")

Bir program neden birden çok akışa bölünür? **İki gerekçe** vardır.

**Birincisi paralellik.** Çok büyük diziler üzerinde işlem yapan bir programı, birden çok işlemci varsa işi bölerek hızlandırabilirsin; işlemci başına bir iş parçacığı doğal yoldur. Alt sınırlar makalesinde kurduğumuz **iş ile açıklık** ayrımı buranın analiz aracıdır: iş toplam komut sayısıdır, açıklık bağımlılık zincirinin uzunluğudur ve hızlanma ikisinin oranını geçemez. İş yasası gereği P işlemcide P'yi de geçemez. İşletim sistemi tarafında buna bir kısıt daha eklenir: iş parçacığı yaratmanın ve aralarında geçişin maliyeti gerçek hızlanmayı bu tavanın altına çeker.

**İkincisi yavaş giriş/çıkış nedeniyle tıkanmamak.** Bir iş parçacığı diski ya da ağı beklerken engellenirse çizelgeleyici (scheduler), yani çekirdeğin sıradakini seçen parçası, aynı sürecin çalışmaya hazır başka bir iş parçacığına geçebilir. Bu, çoklu programlamanın süreçler için yaptığı şeyin **tek bir programın içinde** yapılmış hâlidir ve birçok web sunucusu ile veritabanı iş parçacıklarını bunun için kullanır. Çalışmasının koşulu, çekirdeğin her iş parçacığını ayrı ayrı çizelgelemesidir (kernel-level threads); Linux'ta böyledir. İş parçacıklarını yalnız bir kütüphane yönetiyorsa (user-level threads) çekirdek tek akış görür ve biri engellenen bir çağrı yaptığında ötekiler de durur.

Her iki durumda da iş parçacığı yerine ayrı süreçler kullanılabilirdi. Seçimi paylaşım ihtiyacı belirler. İş parçacıklarında veri paylaşmak kolaydır, ama biri yanlış bir adrese yazarsa ötekinin verisini bozabilir, çökerse bütün süreci götürür. Mantıksal olarak ayrı ve ortak belleğe pek ihtiyaç duymayan işler için **süreç daha sağlam bir seçimdir**: biri çökünce öteki sürer, bedeli veriyi paylaşmak için ayrıca bir yol kurmaktır. PostgreSQL her bağlantıya ayrı bir süreç verir ve bu süreçleri, ayrıca kurduğu paylaşılan bellek (shared memory) üzerinden haberleştirir.

## Paylaşılan verinin bedeli

`sayac` global bir değişken olsun ve iki iş parçacığının her biri onu on milyon kez birer artırsın. Beklenen sonuç 20.000.000'dur ve bazen o çıkar. Ama iki farklı çalıştırma **19.345.221** ve **19.221.041** üretmiştir; birincisinde 654.779 (%3,27), ikincisinde 778.959 (%3,89) artırma kaybolmuştur. Sonuç her seferinde **farklı biçimde** yanlıştır.

Artırma, belleği okumak ve yeni değeri belleğe yazmak diye iki ayrı bellek işi içerir. Derleyici bunu çoğu zaman üç komuta çevirir: değeri bellekten bir yazmaca **yükle**, yazmaca bir **ekle**, yazmacı belleğe **geri yaz**. Zamanlayıcı kesmesi bir komutun ortasına giremez ama herhangi iki komutun arasına girebilir.

Sayaç 50 olsun. İş parçacığı 1 ilk iki komutu yürütsün: yazmaç 51 oldu ama bellek hâlâ 50. Tam bu anda zamanlayıcı kesmesi gelsin; çekirdek İş parçacığı 1'in yazmaçlarını kaydedip İş parçacığı 2'ye geçsin. İş parçacığı 2 üç komutu da yürütsün: belleği 50 okur, 51 yapar, 51 yazar. Sonra denetim İş parçacığı 1'e dönsün; onun kaydedilmiş yazmacında hâlâ 51 vardır ve son komutunu yürütüp **51'i tekrar yazar**. Artırma iki kez çalıştı, sayaç 50'den yalnızca 51'e çıktı. Doğru sonuç 52 olmalıydı.

Çekirdek burada hata yapmadı: yazmaçları kusursuz geri koydu. Bozulan, envanterdeki "bellek yerinde kalır, öteki ona dokunamaz" varsayımıdır. İş parçacıkları belleği paylaştığı için bellek arada değişti ve geri konan yazmaç eskimiş bir değer taşıyordu.

Kayıp tek artırmayla da sınırlı değildir. İş parçacığı 2 durdurulana kadar bir milyon artırma yapsaydı bellek 1.000.050 olurdu; İş parçacığı 1 dönünce yine 51 yazar ve bir milyon artırmayı birden silerdi. Yüz binlerce kayıp için yüz binlerce kötü kesme gerekmez, yanlış yere düşen birkaçı yeter.

İki işlemcide kesme bile gerekmez: iki iş parçacığı aynı anda 50'yi okur, ikisi de 51 yazar. Artırmayı tek komuta sığdırmak da kurtarmaz. x86'da belleği tek komutla artıran kod, tek işlemcide kesmeyle bölünmez; ama o komut da içinde okuyup yazar ve iki işlemcinin okuma ile yazmaları iç içe geçebilir. Komutun öteki işlemcilere karşı da bölünmez olması için özel bir önekle (`lock`) istenmesi gerekir.

Sonucun, kodun yürütülme **zamanlamasına** bağlı olmasına **yarış koşulu (race condition)** denir. Sonucu her çalıştırmada değişebilen programa **belirsiz (indeterminate)** denir. **Veri yarışı (data race)** daha dar bir addır: iki iş parçacığının aynı bellek yerine, en az biri yazarak ve aralarında bir düzen kurulmadan erişmesi. Bu sayaçta ikisi birden var. İki akış aynı veriyi yalnız okuyorsa ya da her biri kendi verisine yazıyorsa veri yarışı doğmaz.

Yarış koşuluna yol açabilen kod parçasına **kritik kesim (critical section)** denir: paylaşılan bir değişkene, daha genel olarak paylaşılan bir kaynağa erişen ve **birden fazla iş parçacığı tarafından eşzamanlı yürütülmemesi gereken** kod parçası. İstenen özelliğin adı **karşılıklı dışlamadır (mutual exclusion)**: bir iş parçacığı kritik kesimin içindeyken diğerlerinin girmesi engellenir.

Bununla elde edilmek istenen, üç komutluk dizinin **atomik (atomic)** görünmesidir: ya hepsi olmuş ya hiçbiri, arada görünür bir durum yok. Atomiklik, kesim sırasında kesme gelmeyeceği anlamına gelmez. Kesimdeki iş parçacığı yine durdurulabilir; ama sayaca dokunan herkes aynı kurala uyup dışarıda beklediği için yarım kalan işi kimse görmez. Donanım bu güvenceyi yalnız birkaç özel komut için verir, çünkü her olası dizi için ayrı komut tasarlanamaz. Uzun kesimleri koruyan araçlar o özel komutların üstüne kurulur.

## Mülakatta nasıl görünür

"Yarış var, sonuç belirsiz" demek başlangıçtır; hangi sonuçların mümkün olduğunu göstermek konuyu bildiğini gösterir.

**Problem.** Ortak bir sayaç 0'dan başlıyor. İki iş parçacığının her biri onu ikişer kez artırıyor ve her artırma yükle, ekle, geri yaz olarak yürüyor. Tek tek yüklemeler ve yazmalar bölünmez, her iş parçacığı kendi komutlarını sırayla yürütür. Son değer neler olabilir?

**Olabilenleri göster.** Her değer için bir sıralama vermek yeter.

- **4:** biri iki artırmasını bitirir, sonra öteki başlar.
- **3:** ikisi de 0 okur ve 1 yazar; kalan iki artırma sırayla yapılır, 2 ve 3 yazılır.
- **2:** ikisi de 0 okur ve 1 yazar; sonra ikisi de 1 okur ve 2 yazar.

**Ötekilerin olamayacağını ispatla.** Üst sınır için yazmaları zaman sırasına diz: k'inci yazma en çok k yazar. İlk yazma 0 okumuştur ve 1 yazar. Sonrakiler ya 0'ı ya da kendilerinden önceki bir yazmanın değerini okur; tümevarımla bu değer en çok k − 1'dir, yazılan da en çok k olur. Dört yazma olduğuna göre sonuç 4'ü geçemez.

Alt sınır için en son yazmaya bak. Bu yazma, onu yapan iş parçacığının ikinci artırmasına aittir. Aynı iş parçacığı bu artırmanın yüklemesinden önce ilk artırmasını yazmıştır; o andan sonra bellekteki değer en az 1'dir, çünkü her yazma en az 1 yazar. Son yazma demek ki en az 1 okumuş ve en az 2 yazmıştır. Mümkün değerler 2, 3 ve 4'tür.

Alt sınırın ispatı artırma sayısına hiç bakmadı, yalnız birden fazla olmasını kullandı. İki iş parçacığı on milyonar artırma yapsa da son değer 2 olabilir: A 0 okur ve durur; B, sonuncusu dışında bütün artırmalarını yapar; A 1 yazar; B son artırması için 1'i okur ve durur; A kalan artırmalarını bitirir; B 2 yazar. Böyle bir sıralama çok düşük olasılıklıdır, ama programın doğruluğu olasılığa değil bütün sıralamalara dayanmak zorundadır.

### Sırada ne var

Hazır kümesinde birden çok süreç varken hangisinin çalışacağı ayrı bir sorudur; onu CPU zamanlama makalesi ele alıyor. Kritik kesimin nasıl korunacağı senkronizasyon makalesinin konusudur.

## Kaynakça

- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 4: The Abstraction: The Process — sürecin tanımı ve **makine durumu** üçlüsü (adres uzayı, yazmaçlar, açık dosyalar); programdan sürece geçiş adımları, tembel yükleme ve üç varsayılan dosya tanıtıcısı; üç süreç durumu ile geçiş adları; biri giriş/çıkış yapan iki sürecin 10 birimlik izi (beklerken geçiş yapılmayan 13 birimlik iz benim hesabımdır); süreç listesi, PCB ve **zombi** durumu. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/)
- Cox, R., Kaashoek, F. & Morris, R. *xv6: a simple, Unix-like teaching operating system* (RISC-V sürümü) — çekirdek yığınının neden ayrı olduğu (2.5); RISC-V işlemcisinin tuzakta program sayacı dışında yazmaç saklamadığı (4.1: "doesn't save any registers other than the pc"); geçişin gönüllü ve gönülsüz iki yolu ile geçiş yordamının başka bir akışa dönmesi (7.1, 7.2); öldürülen sürecin uyandırılması (7.8). MIT 6.1810 / 6.828, 2024. [Bağlantı](https://pdos.csail.mit.edu/6.828/2024/xv6/book-riscv-rev4.pdf)
- MIT PDOS. *xv6 kaynak kodu* — tuzak çerçevesi ile yazmaç bağlamının ayrı kayıtlar olduğu (RISC-V sürümü, `kernel/proc.h`). x86'da genel amaçlı yazmaçları çekirdek kodunun kaydettiği, eski x86 sürümünün [`trapasm.S`](https://github.com/mit-pdos/xv6-public/blob/master/trapasm.S) dosyasındadır. [Bağlantı](https://github.com/mit-pdos/xv6-riscv)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 6: Mechanism: Limited Direct Execution — bağlam anahtarının tanımı ve iki ayrı kayıt; işletim sistemi işlemlerinin birçoğunun bellek yoğun olduğu gözlemi; 2–3 GHz'lik işlemcilerde geçişin 1 mikrosaniyenin altına indiği (kitap makine adı vermez). Kitap ilk kaydı kısaca "donanım yapar" diye anlatır; donanımın payını yukarıdaki iki xv6 kaynağı ayırır. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/)
- McVoy, L. & Staelin, C. *lmbench: Portable Tools for Performance Analysis*, USENIX 1996 — Tablo 10, Linux/i686 satırı: iki süreç ve 0 KB için 6, sekiz süreç ve 32 KB için 101 mikrosaniye. Yazarlar yalnız en küçük durumu ölçmeyi yanıltıcı bulur. Ek yük yüzdeleri benim hesabımdır. [Bağlantı](https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/mcvoy.pdf)
- Li, C., Ding, C. & Shen, K. *Quantifying The Cost of Context Switch*, ExpCS 2007 — 2,0 GHz'lik Intel Xeon üzerinde Linux 2.6.17 ile ortalama doğrudan geçiş bedeli 3,8 mikrosaniye. Çevrim sayıları benim hesabımdır. [Bağlantı](https://www.usenix.org/legacy/events/expcs07/papers/2-li.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 26: Concurrency: An Introduction — iş parçacığı ve TCB; aynı sürecin iş parçacıkları arasında sayfa tablosunun değişmemesi; iş parçacığı başına yığın ve yerleşimin bozulması; iki kullanım gerekçesi ve sürecin ne zaman daha sağlam olduğu; sayaç örneği, gözlenen 19345221 ve 19221041 çıktıları, 50'den 51'e giden iz; yarış koşulu, belirsizlik, kritik kesim, karşılıklı dışlama ve atomiklik tanımları. Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/)
- *pthreads(7)*, Linux man-pages — iş parçacıklarının veri ve heap bölgelerini ve açık dosya tanıtıcılarını paylaştığı, her birinin kendi yığını olduğu; Linux'ta her iş parçacığının çekirdeğin çizelgelediği ayrı bir birime karşılık geldiği. [Bağlantı](https://man7.org/linux/man-pages/man7/pthreads.7.html)
- cppreference.com. *Memory model and data races* (C) — bir iş parçacığının ötekinin yerel nesnesine işaretçiyle erişebilmesi ve veri yarışının tanımı. [Bağlantı](https://en.cppreference.com/c/language/memory_model)
- PostgreSQL Belgeleri. *How Connections Are Established* — her istemci bağlantısına ayrı bir sunucu süreci ("process per user") ve bu süreçlerin paylaşılan bellekle haberleşmesi. [Bağlantı](https://www.postgresql.org/docs/current/connect-estab.html)
- Cloutier, F. *x86 and amd64 instruction reference: ADD* (Intel kılavuzundan) — belleğe yazan komutun atomik yürütülmesinin `LOCK` önekine bağlı olması. [Bağlantı](https://www.felixcloutier.com/x86/add)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts*, onuncu baskı — ders kitabı karşılıkları 3.1 Process Concept, 3.2 Process Scheduling (bağlam anahtarı), 4.1 Overview ve 4.3 Multithreading Models. Süreç yaratma (3.3) ve süreçler arası iletişim (3.4) bu makalede işlenmez. Başlıklar resmî içindekiler tablosundan doğrulanmıştır. John Wiley & Sons. [Bağlantı](https://www.os-book.com/OS10/index.html)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *CMPE322 — Operating Systems* — konunun resmî dayanağı katalog tanımının şu ifadeleridir: "Concurrent processes, CPU scheduling, process synchronization, critical section problem." Bu makale ilkini ve sonuncusunun problem tanımını kurar. Sayfa 23 Aralık 2026'da yeniden doğrulandı. Boğaziçi Üniversitesi. [Bağlantı](https://cmpe.bogazici.edu.tr/courses/cmpe322/)
