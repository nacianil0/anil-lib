---
article_id: article_71e9e26c-46c7-4b5d-a23c-49c74dd0323c
title: "İşletim Sistemi Nedir? Çekirdek, Sistem Çağrısı, Evrim"
slug: isletim-sistemi-nedir-cekirdek-sistem-cagrisi-evrim
category: operating-systems
level: advanced
reading_order: 26
summary: "Bir program işlemcide doğrudan koşarken işletim sistemi o işlemcide çalışmıyordur; makineyi yine de elinde nasıl tutar? Kullanıcı ve çekirdek kipi, sistem çağrısı ve zamanlayıcı kesmesi bu sorudan yola çıkarak, hangi ihtiyaçtan doğduklarıyla birlikte anlatılıyor."
revised_at: "2026-12-24"
revision_note: "x86-64 ve RISC-V'de programın genel yazmaçlarını donanım değil çekirdek kodu saklar. Çoklu programlama da ucuzlayan makineden değil, aygıt beklerken boş duran pahalı işlemciden doğdu."
tags:
  - isletim-sistemi
  - cekirdek
  - sistem-cagrisi
  - kullanici-modu
  - zaman-paylasimi
content_hash: sha256:8497833f55ea55db7360690520a11a36c3facf7e74d68008d587b66942e1e1ea
classification_version: 1
classification_batch: 8
---
## Makine artık senin değil

Tek işlemcili bir makinede bir program sonsuz döngüye girsin. Kimseye sıra vermiyor, hiçbir şey istemiyor; işlemci yalnız onun komutlarını yürütüyor. Sen yine de fareyi oynatıyor ve o programı kapatıyorsun. Demek ki biri onu durdurdu. Oysa program işlemcideyken işletim sistemi koşmuyordu.

RAM modelinde böyle bir durum yoktur, çünkü model araya kimsenin girmediği tek bir programı sayar. Gerçek bir bilgisayarda aynı anda onlarca program çalışır, bir kısmı hatalıdır ve hiçbirinin diske ya da ağa doğrudan dokunmasına izin verilemez. Burada sorulacak soru da değişir: **bu makine kime ait ve paylaşımın kuralları nasıl uygulanıyor?**

## Sanallaştırma ve kaynak yöneticisi

İşletim sisteminin yaptığı işi tek bir kelimeyle söylemek gerekirse: **sanallaştırma (virtualization)**. İşletim sistemi fiziksel bir kaynağı (işlemciyi, belleği, diski) alır ve onu daha genel, kullanması daha kolay bir **sanal** biçime dönüştürür. Tek işlemciyi, her **sürece (process)**, yani çalışmakta olan her programa kendi işlemcisi varmış gibi gösterir. Tek fiziksel belleği de süreçlere bölüştürür; her süreç kendi **adres uzayını (address space)**, yani görebildiği bellek adreslerinin bütününü, yalnız kendisinin sanır.

İş bununla bitmez. OSTEP ders kitabı işletim sisteminin işini üçe böler:

- **Sanallaştırma:** işlemciyi ve belleği her programa kendininmiş gibi göstermek.
- **Eşzamanlılık (concurrency):** aynı anda yürüyen işler ortak veriye dokunduğunda sonucu doğru tutmak.
- **Kalıcılık (persistence):** makine kapandıktan sonra da veriyi korumak.

Pek çok program işlemciyi, belleği ve aygıtları paylaştığı için işletim sistemine bir ad daha verilir: **kaynak yöneticisi (resource manager)**. Paylaştırmak iki ayrı karar ister. İşlemci bir süreçten ötekine nasıl geçecek? Bu "nasıl" sorusunun cevabına **düzenek (mechanism)** denir. Sıra hangi sürece gelecek? Bu "hangisi" sorusunun cevabına da **ilke (policy)** denir; paylaşımın verimli mi, adil mi, başka bir ölçüte göre mi olacağını ilke belirler. İkisini ayrı tutmaya **ilke ile düzeneğin ayrılması (separating policy and mechanism)** adı verilir. Ayrı durdukları sürece süreci değiştiren kodu yeniden yazmadan sırayı belirleyen kuralı değiştirebilirsin.

Yöntem, veri yapılarındaki **arayüz ile temsil ayrımına** benzer: ayrı değişebilecek iki kararı ayırırsın. Sonuç ise farklıdır. Temsili değiştirirsen aynı cevabı başka bir maliyetle alırsın. İlkeyi değiştirirsen başka bir süreç koşar, başka bir kullanıcı bekler.

## Güçlü yalıtım ve donanım desteği

İşletim sistemini bir kütüphane olarak yazmak neden yetmez? Bütün hizmetleri sıradan fonksiyonlar hâlinde bir kütüphaneye koyup uygulamalara bağlasak, her uygulama donanımla doğrudan konuşurdu ve kendi ihtiyacına göre en iyi kullanımı seçebilirdi. Bazı gömülü ve gerçek zamanlı sistemler böyle kurulur.

Bu tasarımın bedeli şudur: birden çok uygulama çalışıyorsa **hepsinin uslu olması** gerekir. Her uygulama işlemciyi kendi isteğiyle bırakmalı, kimse başkasının belleğini okumamalıdır. Uygulamaların birbirine güvendiği ve hatasız olduğu bir dünyada bu işe yarar; gerçek dünyada yaramaz. Bu yüzden daha güçlüsü istenir: **güçlü yalıtım (strong isolation)**. Bir uygulama hata yaptığında ne işletim sistemi çökmeli ne de diğer uygulamalar etkilenmelidir; işletim sistemi hatalı uygulamayı temizleyip devam edebilmelidir. Bunun için uygulamaların işletim sisteminin verisini ve kodunu değiştirmesi, hatta okuması ve başka süreçlerin belleğine erişmesi engellenmelidir.

Yasağı kim uygulayacak? Program işlemcide doğrudan koşarken işletim sistemi o işlemcide koşmuyordur; her komuttan önce araya girip bakacak bir yazılım yoktur. Bu yüzden yasağı, komutu yürüten **donanım** uygulamak zorundadır. Zorunluluk, denetlenmemiş kodu doğrudan koşturmaktan gelir. Programı bir yorumlayıcı satır satır yürütüyorsa ya da kodu yüklenmeden önce doğrulanıyorsa yalıtımı yazılım da kurabilir. Linux'un eBPF programları ikinci yolla çekirdeğin içinde koşar: çekirdek programın bütün yollarını önceden izler, güvenli bulmadığını geri çevirir. Denetimin bedelini bu kez yazılım öder ve her program o incelemeden geçemez.

Donanımın verdiği destek, işlemcinin en az iki yürütme kipi olmasıdır. **Kullanıcı kipinde (user mode)** çalışan kod kısıtlıdır: diske giriş/çıkış isteği başlatamaz, ağa kendisi paket gönderemez. Denerse işlemci komutu yürütmez, bir **istisna (exception)** doğurur ve denetimi işletim sistemine verir; işletim sistemi de büyük olasılıkla o programı sonlandırır. **Çekirdek kipinde (kernel mode)** çalışan kod ise **ayrıcalıklı komutları (privileged instruction)** da yürütebilir. Bir komutun bu listeye girmesi gerektiğini şöyle anlarsın: onu yürütebilen bir program, başkalarına karşı kurulan korumayı kaldırabiliyor mu?

- Diske doğrudan yazabilen program başkasının dosyasını bozar.
- Bellek izinlerini değiştirebilen program başkasının verisini okur.
- Kesmeleri kapatabilen program işlemciyi bir daha bırakmayabilir. **Kesme (interrupt)**, bir aygıtın işlemciyi elindeki işten alıp çekirdeğin koduna yönelten işaretidir.

Bellek bu listede dolaylı duruyor, çünkü sıradan okuma ve yazma komutları ayrıcalıklı değildir; program kendi belleğini onlarla kullanır. Başkasının belleğini iki parça birlikte korur. Donanım her erişimde adresi, çekirdeğin kurduğu bir izin düzenine göre denetler. Kip de o düzeni yalnız çekirdeğin değiştirebilmesini sağlar. Yalnız kip olsaydı, sıradan bir okuma komutu makinedeki her adrese gidebilirdi.

Çekirdek kipinde çalışan yazılıma **çekirdek (kernel)** denir; kullanıcı kipinde çalışan yazılım kullanıcı alanındadır. Bir yazılımı çekirdek yapan, adı ya da dosyası değil, bu kipte çalışmasıdır. İşlemcinin içindeki çekirdek (core) başka bir şeydir, Türkçede aynı sözcüğe denk gelmiştir.

![İki panelli şema. Solda iki kip ve aralarındaki geçişler: kısıtlı KULLANICI KİPİ ve tam yetkili ÇEKİRDEK KİPİ. Kullanıcıdan çekirdeğe giden okun üstünde tuzak, istisna ve kesme, dönen okun altında tuzaktan dönüş yazar. Notlar: tuzağı uygulama gönüllü olarak çağırır; kesme dışarıdan, istem dışı gelir; istisna yasak komuttan ya da izinsiz adresten doğar; giriş noktasını çekirdek belirler. Sağda kullanıcı kipinde serbest olanlar: aritmetik ve mantık, kendi belleğini okuma ve yazma, fonksiyon çağrısı ve dönüş. Yalnızca çekirdek kipinde olanlar: giriş ve çıkış isteği başlatma, bellek izinlerini değiştirme, kesmeleri açma ve kapatma, tuzak tablosunun yerini bildirme, zamanlayıcıyı başlatma ve durdurma. Kullanıcı kipinde denenirse istisna doğar. En altta: çekirdek, çekirdek kipinde çalışan yazılımdır.](assets/kullanici-cekirdek-kipi.svg "Şekil 1 — Çekirdeğe üç kapıdan girilir, tek kapıdan çıkılır; her geçiş ayrıcalık düzeyini de değiştirir")

Şekil 1'de çekirdeğe üç yoldan girilir: çekirdekten iş isteyen uygulamanın bilerek yürüttüğü tuzak komutu, dışarıdan gelen kesme ve yasak bir işlemin doğurduğu istisna. Kullanıcı kipine yalnızca tuzaktan dönüş komutuyla çıkılır; çekirdek bir süreci sonlandırdığında bile bu komutla, başka bir sürece dönerek iner.

Kullanıcı kodunun hiçbir zaman çekirdek yetkisiyle koşmadığını, doğruluk yazısındaki **korunan değişmezle** ispatlayabilirsin. Durum üç bilgiden oluşsun: kip, sıradaki komutun kimin kodunda olduğu ve donanımda yazılı giriş adresi. Başlangıç durumu, çekirdeğin giriş adresini yazdığı ve henüz hiçbir programı başlatmadığı an olsun. Değişmez: **giriş adresi çekirdeğin yazdığı adrestir ve kip çekirdek kipiyse sıradaki komut çekirdeğin kodundadır.**

1. Başlangıçta ikisi de doğrudur; koşan, çekirdeğin kendisidir.
2. Kullanıcı kipindeki sıradan bir komut ne kipi ne giriş adresini değiştirebilir.
3. Tuzak, istisna ve kesme kipi yükseltir, ama aynı adımda çekirdeğin yazdığı adrese gider.
4. Çekirdek ya kendi kodunda ilerler ya da tuzaktan dönüş komutuyla kipi indirerek programa geçer.

Hiçbir geçiş değişmezi bozmadığı için erişilebilen her durumda doğrudur. İspatın iki dayanağı var: programın çekirdeğin kodunu ve verisini değiştirememesi ve çekirdeğin kendi hatasıyla kullanıcı koduna atlamaması. İlkini bellek denetimi sağlar. İkincisini donanım sağlamaz; çekirdeği doğru yazmak gerekir.

## Sistem çağrısı: fonksiyon çağrısı gibi görünen şey

Bir uygulama diskten okumak istediğinde ne yapar? Çekirdek fonksiyonunu doğrudan çağıramaz, çünkü sıradan çağrı kipi yükseltmez. Bunun yerine özel bir donanım komutu, **tuzak (trap)** yürütür. Bu komut aynı anda iki iş yapar: ayrıcalık düzeyini çekirdek kipine yükseltir **ve** çekirdeğin önceden bildirdiği adrese atlar. Çekirdekten bu yolla hizmet istemeye **sistem çağrısı (system call)** denir.

İki iş ayrı komutlara bölünemez. Kipi yükselten komut ayrı olsaydı, ondan sonraki komut hâlâ programın kendi komutu olur, ama çekirdek yetkisiyle çalışırdı. Atlanacak adresi program seçebilseydi, örneğin izin denetiminin hemen sonrasına atlar ve bütün korumayı atlatırdı. Dönüş de bu yüzden tek komuttur: iş bitince çekirdek **tuzaktan dönüş (return-from-trap)** komutunu yürütür, bu komut aynı anda kullanıcı kipine iner ve uygulamanın kaldığı yere döner. Kip inmeden dönülseydi program çekirdek yetkisiyle sürerdi.

Tuzak sözcüğünü iki genişlikte göreceksin. Dar anlamı, programın bilerek yürüttüğü bu komuttur; burada böyle kullanıyorum. Geniş anlamı denetimi çekirdeğe geçiren her olaydır: sistem çağrısı, istisna ve kesme. "Geçersiz adres tuzak doğurur" diyen bir kaynak geniş anlamı kullanıyordur; tuzaktan dönüş ve tuzak tablosu adları da üçünü birden kapsar.

C'de `open()` çağrısının sıradan bir fonksiyon çağrısına benzemesi bir yanılsama değildir. Gerçekten bir fonksiyon çağrısıdır, ama içinde tuzak komutu saklıdır. Kütüphane, çekirdekle önceden kararlaştırılmış bir düzene göre argümanları bilinen yerlere koyar: yığına ya da belirli **yazmaçlara (register)**, yani işlemcinin içindeki küçük saklama gözlerine. **Sistem çağrısı numarasını** da bilinen bir yere yazar ve tuzağı yürütür. Dönüşte kütüphane kodu dönüş değerlerini açar ve programa verir. C kütüphanesinin bu parçaları bu yüzden elle, işlemcinin kendi komutlarıyla (assembly) yazılmıştır.

Tuzağın hangi kodu çalıştıracağı nasıl belirlenir? Makine açıldığında ayrıcalıklı kipte başlar, dolayısıyla çekirdek donanımı yapılandırmakta serbesttir. Yaptığı ilk işlerden biri, hangi olağandışı olayda hangi kodun çalışacağını donanıma bildirmektir: disk kesmesi, klavye kesmesi, sistem çağrısı. Bu bilgiye **tuzak tablosu (trap table)**, çalışacak kod parçalarına **tuzak işleyicisi (trap handler)** denir. Biçimi işlemciye göre değişir; kiminde olay başına bir satır, kiminde bütün olaylar için tek bir adres vardır. Donanım bunu bir sonraki yeniden başlatmaya kadar hatırlar. Tablonun yerini bildiren komut da ayrıcalıklıdır.

Tuzakta donanım en azından programın nerede kaldığını saklar ki geri dönülebilsin. Programın kullandığı yazmaçları korumak çoğunlukla çekirdeğin giriş kodunun işidir; donanımın bunun ne kadarını üstlendiği işlemciden işlemciye değişir.

Sistem çağrısı numarasının kendisi bir koruma katmanıdır. Kullanıcı kodu atlanacak adresi veremez, yalnızca **numarayla bir hizmet ister**. Donanım çekirdeğin bildirdiği adrese gider; orada çalışan kod numarayı çekirdeğin **sistem çağrısı tablosunda** arar. Karşılığı varsa o kodu çalıştırır, yoksa hata döndürür.

Argümanların denetimi de çekirdeğin işidir. Dosyaya yazma çağrısında program bir bellek adresi verir; o adresteki baytları dosyaya çekirdek, kendi yetkisiyle kopyalar. Program çekirdeğin belleğini kendisi okuyamaz. Ama çağrıya o bellekten bir adres verir ve çekirdek bakmazsa, oradaki baytlar programın dosyasına yazılır. Program sonra dosyasını açıp okur. Çoğu sistemde çekirdeğin adres uzayı bütün fiziksel belleği de içerdiği için bu yolla her sürecin verisine ulaşılır. Çekirdek bu yüzden kopyalamadan önce adresin gerçekten çağıran sürecin belleğinde olduğunu doğrular. "Kullanıcı girdisine güvenme" kuralının işletim sistemindeki hâli budur.

1971 tarihli ilk Unix kılavuzunda 34 sistem çağrısı vardı. Aralık 2026 itibarıyla Linux'un 64 bit x86 tablosunda, kendi sayımımla, 386 numara ayrılmış; 17'sinin arkasında çalışan bir kod yok. Çağrı sayısı on katı aştı, giriş değişmedi: hepsine aynı tuzakla, numarayla girilir. Yine de her yeni çağrı, argümanları denetlenecek bir yer daha demektir.

![Yan yana iki akış; ikisi de yukarıdan aşağı program, donanım, çekirdek, donanım, program kutularından geçer. Solda sistem çağrısı: program 1 open() fonksiyonunu çağırır, 2 argümanları ve numarayı koyar, 3 tuzak komutunu yürütür. Donanım 4 kipi yükseltir, kalınan yeri saklar, çekirdeğin bildirdiği adrese gider. Çekirdek 5 yazmaçları korur, 6 numarayı ve argümanları denetler, 7 işi yapar, 8 yazmaçları geri koyar ve tuzaktan dönüşü yürütür. Donanım 9 kipi indirir, kalınan yere gider; program 10 sonraki komutla sürer. Sağda zamanlayıcı kesmesi: program sonsuz döngüdedir, çekirdekten hiçbir şey istemez. Donanımda süre dolar, kesme gelir, kip yükselir. Çekirdek sıranın kimde olduğuna karar verir; sırası gelen program sürer. En altta: fark, geçişi kimin başlattığıdır.](assets/sistem-cagrisi-yasam-dongusu.svg "Şekil 2 — Denetimin çekirdeğe geçtiği iki yol: gönüllü tuzak ve zorunlu kesme")

Şekil 2'nin sol akışını izlerken her adımı kimin yaptığına bak: kipi iki yönde de donanım değiştirir, denetimlerin hepsini çekirdek yapar. İki çağrının farkı da burada görünür. Sıradan bir çağrıda hedef adresi çağıran seçer ve yetki değişmez. Sistem çağrısında çağıran yalnız bir numara verir, hedefi çekirdek belirler ve yetki ancak o hedefe varırken yükselir.

## Denetimi geri almak

Buraya kadar anlattığım düzenin bir adı var: **sınırlı doğrudan yürütme (limited direct execution)**. "Doğrudan", çünkü program işlemcide aracısız, tam hızla koşar. "Sınırlı", çünkü kısıtlı işlemleri ancak çekirdekten isteyebilir ve işlemciyi ancak belli bir süre elinde tutabilir. İlk sınırı sistem çağrısı kurdu. İkincisi daha inceliklidir. Bir süreç bir işlemcide çalışıyorsa, **işletim sistemi o işlemcide çalışmıyordur**. Çalışmayan bir program hiçbir şey yapamaz. Öyleyse işletim sistemi denetimi nasıl geri alır?

**İşbirliğine dayalı yaklaşım** işlemcinin gönüllü bırakılmasına güvenir. Süreçlerin çoğu zaten sık sık sistem çağrısı yapar ve o anda denetim çekirdeğe geçer; bazı sistemler ayrıca hiçbir iş yapmayıp yalnızca denetimi devreden bir çağrı sunar. Uygulama yasak bir şey yaptığında da, örneğin izinsiz bir adrese eriştiğinde, denetim çekirdeğe geçer. Erken Macintosh sürümleri ve Xerox Alto böyle çalışıyordu.

Bu şemanın açığı ortadadır: sonsuz döngüye girmiş ve hiç sistem çağrısı yapmayan bir sürece karşı tek çare **makineyi yeniden başlatmaktır**.

**İşbirliğine dayanmayan yaklaşım** donanımdan yardım alır: **zamanlayıcı kesmesi (timer interrupt)**. Buradaki zamanlayıcı, belirli aralıklarla kesme üretecek biçimde kurulan bir saattir; sıranın kime geleceğini seçen yazılımla karıştırma. Fare ya da disk kesmesi de çekirdeği çalıştırır, ama ne zaman geleceği, gelip gelmeyeceği belli değildir; güvenceyi ancak saat verir. Zamanlayıcı kesmesi geldiğinde çalışan süreç durdurulur ve çekirdeğin önceden bildirdiği işleyici çalışır. O anda işletim sistemi işlemciyi geri almıştır; isterse aynı süreci sürdürür, isterse başkasına geçer. Birden çok işlemci çekirdeği olan makinede her birine ayrı zamanlayıcı kesmesi gelir.

Güvence üç yasağa birden dayanır: program zamanlayıcıyı durduramaz, kesmeleri kapatamaz, tuzak tablosunu değiştiremez. Yasaklardan biri kalkarsa güvence çöker. Zamanlayıcıyı durduran ya da kesmeleri kapatan program döngüye girince işlemciyi bir daha vermez; tabloyu değiştiren program kesmeyi kendi koduna yönlendirir. Çekirdek bu güvencenin dışındadır. Kesmeleri kapatmışken takılan bir çekirdeği zamanlayıcı da geri alamaz, makine çoğunlukla donar.

Kesme, tuzaktan bir noktada daha zordur. Tuzağı yürüten program duracağını bilir. Kesme ise iki sıradan komutun arasına girer; program döndüğünde bütün yazmaçlarını bıraktığı gibi bulmazsa yanlış hesap yapar ve bunun nedenini kendi kodunda bulamazsın. Donanım ile çekirdek bu yüzden kesilen programın durumunu eksiksiz geri vermek zorundadır.

Bunun maliyeti kaba bir hesapla görünür: ek yük = işleyicinin süresi / kesme aralığı. İşleyicinin 1 mikrosaniye sürdüğünü varsayalım.

- 10 ms'de bir kesme: saniyede 100 kesme, 100 µs iş, **%0,01** ek yük.
- 1 ms'de bir kesme: saniyede 1000 kesme, 1 ms iş, **%0,1** ek yük.
- 10 µs'de bir kesme: saniyede 100.000 kesme, 100 ms iş, **%10** ek yük.

Bedel ilk iki satırda küçük, çünkü aralık işleyicinin en az bin katı. Aralığı kısalttıkça bir program işlemciyi daha kısa süre alıkoyabilir, ama işlemci daha çok zamanını kesmelere verir. İlke ile düzenek ayrımı burada somutlaşır. Zamanlayıcı kesmesi düzenektir, aralığın uzunluğu ilkedir. Linux'ta kesmeyi karşılayan kod aynı kalır, sıklığı bir ayardır; sunucular için saniyede 100, masaüstü için 1000 önerilir.

## Evrim: toplu işten zaman paylaşımına

**İlk kayıp, makine hazırlanırken geçen zamandı.** İlk yıllarda programcı makinenin başına oturur, aygıtları kendi hazırlardı. 1954'te bir IBM 701 kurulumunda kullanıcıya en az 15 dakika ayrılıyor, bunun yaklaşık 10 dakikası hazırlığa gidiyordu; makine zamanının üçte ikisi boşa geçiyordu. **Toplu iş (batch processing)** programcıyı makinenin başından kaldırdı: işler biriktirildi, bir operatör onları art arda çalıştırdı. Aynı anda yine tek bir program koşuyordu. İşletim sistemi de ortak giriş/çıkış kodunu bir araya toplayan bir kütüphaneydi, korunan bir sınırı yoktu.

**İkinci kayıp, aygıtı beklerken boş duran işlemciydi.** Giriş/çıkış aygıtları işlemcinin yanında çok yavaştır; bellekte tek iş varsa o diskini beklerken pahalı işlemci de bekler. **Çoklu programlama (multiprogramming)** belleğe birkaç iş birden koyar ve çalışan iş beklemeye girince ötekine geçer. Bunu mümkün kılan, büyüyen bellek ile aygıtın işini bitirdiğini haber veren kesmelerdi.

**Bellekte yan yana duran işler koruma istedi.** Biri ötekinin verisini ezebilir. Diskte de aynı sorun vardır: her program diskin istediği yerini okuyabiliyorsa kimsenin dosyası kendine ait değildir, dosya sistemini kütüphane olarak yazmak bu yüzden yetmez. Diske dokunma yetkisi programlardan alındı, yerine istekte bulunma yolu verildi. Sistem çağrısının öncüsü, 1960'ların başında çoklu programlamayı da kullanan Atlas'tır. Kesmeler bir de eşzamanlılık sorununu getirdi: çekirdek bir listeyi güncellerken kesme gelirse, kesmeyi karşılayan kod listeyi yarım hâlde görebilir.

**Üçüncü kayıp, bekleyen insandı.** Bir program 60 saniye hiç beklemeden hesap yapsın. Sen bir tuşa bas; cevabı hazırlamak 1 ms sürsün. Geçiş yalnız çalışan iş beklemeye girince yapılıyorsa cevabı 60 saniyeye kadar beklersin. İşlemci bu sırada hiç boş kalmaz, boş kalan sensin. Çekirdek hesap yapan programı 10 ms'de bir durduruyor ve sırayı sana veriyorsa cevap en geç 10 + 1 = 11 ms'de gelir. (Kendi hesabım; geçişin süresini ve sırada bekleyebilecek başka programları saymıyor.)

Bu ikinci düzenin adı **zaman paylaşımıdır (time-sharing)**. Corbató ve Vyssotsky'nin 1965 tarihli Multics bildirisi onu, merkezî işlemci biriminin birden çok kullanıcının işleri arasında **hızlı zaman-bölmeli çoğullanması** diye tanımlar; her kullanıcı bir konsolun başında çevrimiçidir. Bildiriye göre bu hızlı geçiş "elbette çoklu programlamanın belirli bir biçiminden başka bir şey değildir". Fark amaçtadır. Çoklu programlama **işlemci kullanımını yükseltmek** ister, bu yüzden iş beklemeye girince geçmesi yeter. Zaman paylaşımı **her kullanıcıya makinenin tamamı ondaymış yanılsamasını vermek** ister, bu yüzden süre dolunca da geçer ve zamanlayıcıya ihtiyaç duyar.

Programlar birbirine güveniyorsa işlemciyi sırayla bırakarak da paylaşabilirler. Kullanıcılar birbirini tanımıyorsa iki güvence gerekir: zamanlayıcı kesmesi kimsenin işlemciyi alıkoymamasını, iki kip ile bellek denetimi kimsenin başkasının verisine dokunmamasını sağlar. Zaman paylaşımının ilk örneklerinden CTSS'in 1962 tarihli bildirisi, IBM 7090'a takılan ekleri sayarken bunları adıyla verir: kesme üreten bir saat, bellek koruması ve kullanıcı programının giriş/çıkış girişimlerini yakalayan bir kip.

## Çekirdek nasıl örgütlenir

Son bir tasarım sorusu: işletim sisteminin **hangi kısmı** çekirdek kipinde çalışmalı?

**Monolitik çekirdekte (monolithic kernel)** işletim sisteminin tamamı çekirdektedir; bütün sistem çağrılarının gerçekleştirimi ayrıcalıklı kipte çalışır. Avantajı, hangi parçanın tam ayrıcalığa ihtiyacı olduğuna karar vermek zorunda kalmamak ve parçaların kolayca işbirliği yapabilmesidir; örneğin dosya sistemi ile bellek yönetimi, diskten okunan blokları tutan aynı önbelleği paylaşabilir. Dezavantajı, parçalar arası etkileşimin karmaşık olması ve ayrıcalıklı kipteki bir hatanın **ölümcül** olmasıdır: çekirdek çökerse makine durur ve bütün uygulamalar birlikte gider.

**Mikroçekirdekte (microkernel)** ayrıcalıklı kipte çalışan kod en aza indirilir; işletim sisteminin gövdesi kullanıcı kipinde **sunucu** süreçler olarak çalışır. Uygulama dosya sistemiyle konuşmak için çekirdeğin süreçler arasında mesaj taşıyan düzeneğini kullanır.

Aynı isteği iki düzende yürüt: bir dosyadan, bellekte hazır duran bir bloğu okuyorsun. Monolitik çekirdekte bir kez girer, bir kez dönersin; dosya kodu çekirdeğin içindedir. Mikroçekirdekte isteğin çekirdeğe girer, çekirdek dosya sunucusuna geçer, sunucu cevabını yine çekirdek üzerinden yollar. En az iki giriş, iki dönüş ve iki süreç değişimi eder. Karşılığında dosya kodundaki bir hata yalnız o sunucuyu düşürür; çekirdek ve dosyalarla işi olmayan programlar ayakta kalır.

İkisi de gerçek dünyada yaygındır. Linux monolitik bir çekirdeğe sahiptir, ancak bazı işlevler kullanıcı düzeyinde sunucu olarak çalışır. Minix, L4 ve QNX mikroçekirdek olarak örgütlenmiştir ve gömülü ortamlarda geniş kullanım bulmuştur. L4'ün seL4 türevi o kadar küçüktür ki bellek güvenliği ve başka güvenlik özellikleri biçimsel olarak doğrulanmıştır. Hangisinin daha iyi olduğu, "daha iyi"nin ne demek olduğuna bağlıdır: hız mı, kod boyutu mu, çekirdeğin güvenilirliği mi, bütün sistemin güvenilirliği mi? Takasın adı bellidir: mikroçekirdek hata yalıtımını satın alır, bedelini mesajlaşma maliyetiyle öder.

## Mülakatta nasıl görünür

Zamanlayıcı kesmesini anlatmak üç soruyu cevaplamaktır: hangi sorunu çözüyor, nasıl çözüyor, donanımdan ne istiyor?

- **Sorun:** Çekirdekten hiçbir şey istemeyen program işlemciyi bırakmaz ve o sırada çekirdek koşmuyordur.
- **Çözüm:** Bir saat belirli aralıklarla kesme üretir, her kesmede çekirdeğin işleyicisi çalışır.
- **Donanımdan istediği:** Kesme üreten saat; onu durdurmanın, kesmeleri kapatmanın ve işleyicinin adresini değiştirmenin yalnız çekirdek kipinde mümkün olması.

Aynı üç soruyu sistem çağrısına ve iki kipe de sorabilirsin. Kendini denemek için iki soru (bunlar sınav sorusu tahmini değildir):

**1. Bir işlemcide tuzak komutu kipi yükseltiyor ve bir yazmaçta yazılı adrese atlıyor. Kullanıcı programı bu yazmaca yazabiliyor. Yalıtım nerede bozulur?** Yukarıdaki ispat 2. adımda bozulur. Program yazmaca kendi kodunun adresini koyduğu anda, sıradan bir kullanıcı komutu giriş adresini değiştirmiş olur. Zararı bir sonraki komutta görürsün: program tuzağı yürütür, kip çekirdek kipine yükselir ve sıradaki komut programındır. Yazmaca yazmayı ayrıcalıklı yapar ve adresi açılışta çekirdeğe yazdırırsan 2. adım yeniden geçer.

**2. İşleyici 2 µs sürüyor ve ek yük %1'i geçmesin isteniyor. Zamanlayıcı en sık kaç mikrosaniyede bir kesebilir?** 2 / aralık ≤ 0,01 ise aralık en az 2 / 0,01 = 200 µs'dir; saniyede en çok 1.000.000 / 200 = 5000 kesme eder. İşbirliği yapmayan bir program da kesmeler açıkken işlemciyi en çok yaklaşık 200 µs kesintisiz tutabilir.

Cevabında iki karıştırmaya dikkat et. Tuzakta da kesmede de nereye gidileceğini çekirdek önceden bildirmiştir; ikisini ayıran, geçişi kimin istediğidir. Kip de bellek korumasının kendisi sayılmaz: adresi ayrı bir denetim sınar, kip o denetimin ayarını korur.

### Sırada ne var

Çekirdek işlemciyi geri aldı, çalışan programı durdurdu ve yerine başkasını koydu. İlk program bir süre sonra, hiç durdurulmamış gibi sürecek. Çekirdek bunun için onun **neyini** saklamalı, neyi olduğu yerde bırakabilir?

## Kaynakça

- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 2: Introduction to Operating Systems — sanallaştırma tanımı, işletim sisteminin kaynak yöneticisi olarak okunması, sanallaştırma/eşzamanlılık/kalıcılık üçlüsü; tarih bölümünden kütüphane dönemi, toplu iş ve operatör, diskin korunması gerekçesi, sistem çağrısının Atlas'taki öncüsü. Bölümdeki "saatte yüz binlerce dolar" sayısını kullanmadım, dayandığı kaynak başka bir sayı veriyor (aşağıda Brinch Hansen). Arpaci-Dusseau Books, Sürüm 1.10. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 4: The Abstraction: The Process — ilke ile düzeneğin ayrılması: düzenek "nasıl", ilke "hangisi" sorusunun cevabıdır. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf)
- Cox, R., Kaashoek, F. & Morris, R. *xv6: a simple, Unix-like teaching operating system* (RISC-V sürümü, rev4) — kütüphane yaklaşımının açığı ve güçlü yalıtım gerekçesi; çekirdeğin tanımı; giriş noktasını neden çekirdeğin belirlediği; tuzağın geniş anlamı; RISC-V işlemcisinin tuzakta program sayacı dışında yazmaç saklamadığı ve kalanın çekirdek yazılımına düştüğü; monolitik çekirdek ile mikroçekirdek karşılaştırması ve seL4. Mikroçekirdekteki giriş, dönüş ve süreç değişimi sayımı bana ait. MIT 6.1810 / 6.828, 2024. [Bağlantı](https://pdos.csail.mit.edu/6.828/2024/xv6/book-riscv-rev4.pdf)
- Linux çekirdek belgeleri. *eBPF verifier* — programın yüklenmeden önce bütün yollarının izlenmesi ve güvenli bulunmayanın geri çevrilmesi. Erişim: Aralık 2026. [Bağlantı](https://docs.kernel.org/bpf/verifier.html)
- Arpaci-Dusseau, R. H. & Arpaci-Dusseau, A. C. *Operating Systems: Three Easy Pieces*, Chapter 6: Mechanism: Limited Direct Execution — kullanıcı ve çekirdek kipi, tuzak ve tuzaktan dönüş, tuzak tablosu, numaranın koruma katmanı olması, denetlenmeyen adresin sonucu, işbirliğine dayalı yaklaşım ve zamanlayıcı kesmesi. Zamanlayıcı ek yükü yüzdeleri bu kaynaktan değil, verilen büyüklüklerden kendi hesabımdır. [Bağlantı](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf)
- *UNIX Programmer's Manual*, birinci baskı, 1971, bölüm 2 — 34 sistem çağrısı. The Unix Heritage Society arşivi. [Bağlantı](https://minnie.tuhs.org/cgi-bin/utree.pl?file=V1/man/man2)
- Linux çekirdeği kaynak kodu. *syscall_64.tbl* — 64 bit programa ayrılmış çağrı numaralarının listesi: 339 ortak, 47 yalnız 64 bit; toplam 386. 17 satırda çalışan bir fonksiyon gösterilmiyor. Sayım bana ait. Erişim: 24 Aralık 2026. [Bağlantı](https://raw.githubusercontent.com/torvalds/linux/master/arch/x86/entry/syscalls/syscall_64.tbl)
- Linux çekirdeği kaynak kodu. *Kconfig.hz* — zamanlayıcı kesmesinin sıklık seçenekleri ve hangi kullanım için önerildikleri; kesmenin her işlemcide ayrı gelmesi. Erişim: 24 Aralık 2026. [Bağlantı](https://raw.githubusercontent.com/torvalds/linux/master/kernel/Kconfig.hz)
- Brinch Hansen, P. *The Evolution of Operating Systems*, 2001 — makinenin elle kullanıldığı ilk dönem ve IBM 701'de 15 dakikanın yaklaşık 10'unun hazırlığa gitmesi; boşa giden makine zamanının bedeli 1954'te ayda 146.000 dolar; toplu iş, çoklu programlama ve Atlas. [Bağlantı](http://brinch-hansen.net/papers/2001b.pdf)
- Corbató, F. J. & Vyssotsky, V. A. *Introduction and Overview of the Multics System*, 1965 Fall Joint Computer Conference — zaman paylaşımının birincil kaynaktan tanımı, onu çoklu programlamanın bir biçimi sayması ve kullanıcıya verilen "makinenin tamamı" yanılsaması. [Bağlantı](https://multicians.org/fjcc1.html)
- Corbató, F. J., Merwin-Daggett, M. & Daley, R. C. *An Experimental Time-Sharing System*, 1962 Spring Joint Computer Conference — CTSS; IBM 7090'a eklenen kesme saati, bellek koruması ve giriş/çıkış girişimlerini yakalayan kip. [Bağlantı](http://larch-www.lcs.mit.edu:8001/~corbato/sjcc62/)
- Silberschatz, A., Galvin, P. B. & Gagne, G. *Operating System Concepts* — bu konunun ders kitabı karşılığı. Dokuzuncu baskıda 1.1, 1.4, 1.5, 2.1, 2.3 ve 2.7; onuncu baskıda 1.1, 1.4, 1.5, 1.6, 2.1, 2.3 ve 2.8 numaralı bölümler. John Wiley & Sons. [Bağlantı](https://www.os-book.com/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. Yazılı sınavın işletim sistemleri başlığı, [bölüm sayfasından](https://cmpe.bogazici.edu.tr/graduate/ms-program/) [CMPE322 ders kaydına](https://registration.bogazici.edu.tr/ais/course/7558) bağlanır. 23 Aralık 2026'da taslak durumundaki bu izlence işletim sisteminin işlevlerini, çoklu programlama ile zaman paylaşımını, koruma ve güvenliği sayar ve Silberschatz'ın dokuzuncu baskısını verir. Bölümün [ders sayfası](https://cmpe.bogazici.edu.tr/courses/cmpe322/) işletim sistemlerinin evrimini de adıyla anar.
